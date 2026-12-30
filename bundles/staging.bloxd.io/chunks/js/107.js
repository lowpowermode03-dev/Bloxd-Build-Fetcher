export const id = 107;
export const ids = [107, 286, 287];
export const modules = {
  39795: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      d: () => XK,
      e: () => VK,
      f: () => AK
    });
    var pK = iK(146),
      aK = iK(39802);

    function AK(KK) {
      return Object.entries(KK).sort(((KK, wK) => wK[1] - KK[1]))
    }

    function XK(KK, wK) {
      var iK, pK;
      return null !== (iK = null === wK || void 0 === wK || null === (pK = wK[KK]) || void 0 === pK ? void 0 : pK.icon) && void 0 !== iK ? iK : `${KK} Enchantment`
    }

    function VK(KK, wK) {
      var iK;
      return `${KK}\xa0${null!==(iK=(0,pK.A)(wK))&&void 0!==iK?iK:wK}`
    }

    function rK(KK, wK, iK) {
      const rK = AK(wK),
        QK = (0, pK.ib)(KK);
      QK.push(KK ? "\n\n" : "\n");
      for (const [pK, aK] of rK) QK.push({
        icon: XK(pK, iK),
        style: {
          fontSize: "1.5rem"
        }
      }), QK.push({
        str: `${VK(pK,aK)}\n`
      });
      QK.push({
        str: "\n"
      });
      for (const [pK, AK] of rK) {
        var WK, UK;
        const KK = XK(pK, iK),
          wK = null !== (WK = null === iK || void 0 === iK || null === (UK = iK[pK]) || void 0 === UK ? void 0 : UK.description) && void 0 !== WK ? WK : (0, aK.f)(pK);
        QK.push({
          icon: KK,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), QK.push({
          str: wK,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), QK.push({
          str: "\n"
        })
      }
      return QK
    }
  },
  39858: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      f: () => UK,
      j: () => vK,
      k: () => WK,
      o: () => cK,
      p: () => jK,
      t: () => sK,
      u: () => RK,
      y: () => PK
    });
    var pK = iK(420),
      aK = iK(722),
      AK = iK(3748),
      XK = iK(5763),
      VK = iK(39863),
      rK = iK(7109);
    const QK = 420,
      WK = 200,
      UK = .146,
      vK = 16;

    function sK(KK, wK) {
      const iK = (KK - 2 * vK) / rK.c,
        pK = Math.floor(Math.min(wK, QK, iK));
      return pK >= WK ? pK : 0
    }

    function jK(KK, wK) {
      const iK = KK.slice(-pK.e.length),
        aK = new Uint32Array(pK.e.length);
      for (let XK = 0; XK < pK.e.length; XK++) {
        var AK;
        const KK = null !== (AK = iK[XK]) && void 0 !== AK ? AK : null,
          pK = null === KK ? void 0 : wK(KK.name);
        void 0 !== pK && (aK[XK] = pK | uK(KK) << 16)
      }
      return aK
    }
    const tK = 15;

    function RK(KK, wK, iK) {
      return iK || !KK && !wK ? "still" : KK && wK ? "glint_animated" : KK ? "glint" : "animated"
    }

    function cK(KK) {
      return KK.some((KK => KK >>> 16 > 0))
    }

    function PK(KK) {
      const wK = void 0 !== KK.pet && null !== (0, VK.g)(KK.pet),
        iK = void 0 !== KK.aura && null !== (0, VK.e)(KK.aura);
      return !(!wK && !iK) || aK.t.some((wK => {
        var iK, pK;
        const aK = KK[wK],
          VK = void 0 === aK || null === (iK = (0, AK.i)(wK, aK)) || void 0 === iK ? void 0 : iK.attachments;
        return null !== (pK = null === VK || void 0 === VK ? void 0 : VK.some((KK => {
          var wK;
          return void 0 !== KK.animation || void 0 !== (0, XK.b)(null !== (wK = KK.texture) && void 0 !== wK ? wK : KK.modelGlb)
        }))) && void 0 !== pK && pK
      }))
    }

    function uK(KK) {
      var wK, iK;
      const pK = null === KK || void 0 === KK || null === (wK = KK.attributes) || void 0 === wK || null === (iK = wK.customAttributes) || void 0 === iK ? void 0 : iK.enchantmentTier,
        aK = "string" === typeof pK ? /^Tier ([1-5])$/.exec(pK) : null;
      return null === aK ? 0 : Number(aK[1])
    }
  },
  39805: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => RK,
      d: () => jK,
      e: () => IK,
      h: () => qK,
      j: () => UK,
      m: () => vK,
      o: () => gK,
      r: () => tK,
      v: () => cK,
      w: () => YK,
      x: () => sK
    });
    var pK = iK(420),
      aK = iK(438),
      AK = iK(430),
      XK = iK(146),
      VK = iK(4725),
      rK = iK(39809),
      QK = iK(5300),
      WK = iK(39795);

    function UK(KK, wK) {
      var iK;
      let {
        player: pK,
        chestOrCreative: aK
      } = KK;
      var AK;
      return wK < pK.length ? null !== (AK = pK[wK]) && void 0 !== AK ? AK : null : null !== (iK = aK[wK - pK.length]) && void 0 !== iK ? iK : null
    }

    function vK(KK, wK) {
      return KK.creative && !KK.chest && wK >= KK.player.length
    }

    function sK(KK, wK) {
      var iK, aK;
      const AK = KK.player.length;
      if (wK >= AK || !KK.chest) return [0, AK - pK.e.length];
      const [XK, VK] = null !== (iK = null === (aK = (0, rK.b)(KK.chest.type)) || void 0 === aK ? void 0 : aK.quickMoveRange) && void 0 !== iK ? iK : [0, KK.chest.numSlots];
      return [AK + XK, AK + VK]
    }

    function jK(KK) {
      var wK;
      return null !== (wK = KK.amount) && void 0 !== wK ? wK : 0
    }

    function tK(KK) {
      return 0 === KK.button || void 0 === KK.button
    }

    function RK(KK) {
      return !!KK.shiftKey
    }

    function cK(KK) {
      return "touches" in KK || "touch" === KK.pointerType || "pen" === KK.pointerType
    }
    const PK = new Set,
      uK = 50;

    function YK(KK, wK) {
      var iK;
      const pK = null === (iK = KK[wK]) || void 0 === iK ? void 0 : iK.displayName;
      return (0, AK.K)(pK) ? "string" !== typeof wK ? "" : (!PK.has(wK) && PK.size < uK && (PK.add(wK), console.warn(`No item called "${wK}", so its hover shows the name as given`)), wK) : pK
    }

    function qK(KK, wK, iK) {
      var pK, rK, UK, vK, sK, jK, tK, RK, cK, PK, uK, qK, gK, IK;
      const LK = KK.attributes,
        HK = null !== (pK = null === (rK = wK[KK.name]) || void 0 === rK ? void 0 : rK.rootName) && void 0 !== pK ? pK : KK.name,
        hK = null !== (UK = null !== (vK = LK.customDisplayName) && void 0 !== vK ? vK : null === (sK = wK[KK.name]) || void 0 === sK ? void 0 : sK.displayName) && void 0 !== UK ? UK : YK(wK, HK);
      let NK = hK;
      const bK = null === (jK = LK.customAttributes) || void 0 === jK ? void 0 : jK.enchantmentTier;
      bK && (NK = (0, XK.ib)(hK, {
        colour: XK.bb[bK]
      }));
      const CK = null !== (tK = null !== (RK = null !== (cK = function(KK, wK) {
        var iK;
        if (void 0 === KK || null !== (iK = wK.customAttributes) && void 0 !== iK && iK.author) return KK;
        const pK = (0, aK.Nc)(KK);
        return pK.every((KK => "string" === typeof KK)) ? KK : pK.map((KK => "string" === typeof KK ? KK : {
          icon: KK.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(LK.customDescription, LK)) && void 0 !== cK ? cK : null === (PK = wK[KK.name]) || void 0 === PK ? void 0 : PK.description) && void 0 !== RK ? RK : null === (uK = wK[HK]) || void 0 === uK ? void 0 : uK.description) && void 0 !== tK ? tK : "";
      let DK = CK;
      if (null !== (qK = LK.customAttributes) && void 0 !== qK && qK.enchantments) DK = (0, WK.b)(CK, LK.customAttributes.enchantments, LK.customAttributes.enchantmentData);
      else if (iK[HK]) DK = (0, XK.ib)(CK), DK.push({
        str: "\n"
      }), DK.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (gK = LK.customAttributes) && void 0 !== gK && gK.mobSettings) {
        var JK, MK;
        const KK = LK.customAttributes.mobSettings;
        var OK, dK;
        if (DK = [], (0, AK.K)(LK.customAttributes.health) || (DK.push({
            str: "\n"
          }), DK.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), DK.push({
            str: " "
          }), DK.push({
            str: LK.customAttributes.health.toString()
          }), (0, AK.K)(KK.maxHealth) || (DK.push({
            str: "/"
          }), DK.push({
            str: KK.maxHealth.toString()
          }))), !(0, AK.K)(KK.attackDamage) && KK.attackDamage > 0 && (DK.push({
            str: "\n"
          }), DK.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), DK.push({
            str: " "
          }), DK.push({
            str: KK.attackDamage.toString()
          })), !(0, AK.K)(KK.secondaryAttackDamage) && KK.secondaryAttackDamage > 0 && (DK.push({
            str: "\n"
          }), DK.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), DK.push({
            str: " "
          }), DK.push({
            str: KK.secondaryAttackDamage.toString()
          })), (0, AK.K)(KK.baseRunningSpeed) || (DK.push({
            str: "\n"
          }), DK.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), DK.push({
            str: " "
          }), DK.push({
            str: KK.baseRunningSpeed.toFixed(2)
          })), "Saddled" === KK.metaInfo) DK.push({
          str: "\n"
        }), DK.push({
          str: {
            translationKey: "general:has"
          }
        }), DK.push({
          str: " "
        }), DK.push({
          icon: null !== (OK = null === (dK = KK.tameInfo) || void 0 === dK ? void 0 : dK.saddleItemName) && void 0 !== OK ? OK : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (DK.push({
            str: "\n"
          }), DK.push({
            str: "\n"
          }), KK.petInfo && null !== (JK = KK.tameInfo) && void 0 !== JK && JK.supportsFriendship) {
          const wK = VK.d.getIconsFromFriendshipPoints(KK.petInfo.friendshipPoints);
          for (const KK of wK) DK.push({
            icon: KK,
            style: {
              fontSize: "1.5em"
            }
          });
          DK.push({
            str: "\n"
          });
          const iK = VK.d.getMobHungerLevel(KK.petInfo.lastFedAt, (0, QK.B)());
          for (const KK of VK.d.hungerLevelIcons[iK]) DK.push({
            icon: KK,
            style: {
              fontSize: "1.5em"
            }
          });
          DK.push({
            str: " "
          }), DK.push({
            str: VK.d.hungerLevelTranslations[iK],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (KK.tameInfo && null !== (MK = KK.tameInfo) && void 0 !== MK && MK.supportsFriendship) {
          var fK, eK;
          let wK = null !== (fK = KK.tameInfo.likedFoods) && void 0 !== fK ? fK : [];
          DK.push({
            str: "\n"
          }), DK.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: VK.d.feedTextColours[VK.d.MobFoodType.Superliked]
            }
          }), DK.push({
            str: " "
          }), null !== (eK = KK.petInfo) && void 0 !== eK && eK.superlikedFoodKnown ? (DK.push({
            icon: KK.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), wK = wK.filter((wK => wK !== KK.petInfo.superlikedFood))) : DK.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), DK.push({
            str: "\n"
          }), DK.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: VK.d.feedTextColours[VK.d.MobFoodType.Liked]
            }
          }), DK.push({
            str: " "
          });
          for (const KK of wK) DK.push({
            icon: KK,
            style: {
              fontSize: "1.5em"
            }
          });
          DK.push({
            str: "\n"
          }), DK.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: VK.d.feedTextColours[VK.d.MobFoodType.Neutral]
            }
          }), DK.push({
            str: " "
          });
          for (const iK of null !== (oK = KK.tameInfo.neutralFoods) && void 0 !== oK ? oK : []) {
            var oK;
            DK.push({
              icon: iK,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          DK.push({
            str: "\n"
          }), DK.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: VK.d.feedTextColours[VK.d.MobFoodType.Disliked]
            }
          }), DK.push({
            str: " "
          });
          for (const iK of null !== (FK = KK.tameInfo.dislikedFoods) && void 0 !== FK ? FK : []) {
            var FK;
            DK.push({
              icon: iK,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        DK.length > 0 ? (DK.shift(), DK.unshift(...(0, XK.ib)(CK))) : DK = (0, XK.ib)(CK)
      }
      return {
        name: NK,
        desc: DK,
        fontStyle: null !== (IK = LK.customAttributes) && void 0 !== IK && IK.author ? "italic" : "normal"
      }
    }

    function gK(KK, wK, iK, pK) {
      const aK = UK(KK, iK),
        AK = UK(KK, pK);
      if (!aK) return !1;
      const XK = wK[aK.name].armourReduction,
        VK = wK[AK.name].armourReduction;
      if (VK === XK) {
        var rK, QK, WK, vK;
        const KK = null !== (rK = null === (QK = aK.attributes.customAttributes) || void 0 === QK ? void 0 : QK.enchantmentTier) && void 0 !== rK ? rK : "Tier 0",
          wK = null !== (WK = null === (vK = AK.attributes.customAttributes) || void 0 === vK ? void 0 : vK.enchantmentTier) && void 0 !== WK ? WK : "Tier 0";
        return parseInt(KK.replace("Tier ", "")) >= parseInt(wK.replace("Tier ", ""))
      }
      return XK > VK
    }

    function IK(KK) {
      let wK;
      if ("number" === typeof KK) {
        const iK = document.querySelector(`[data-inven-idx="${KK}"]`);
        if (!iK) return null;
        wK = iK.getBoundingClientRect()
      } else wK = KK.getBoundingClientRect();
      return {
        x: wK.left + wK.width / 2,
        y: wK.top + wK.height / 2
      }
    }
  },
  39660: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => sK,
      e: () => jK,
      h: () => tK
    });
    var pK = iK(1574),
      aK = iK(59),
      AK = iK(39662),
      XK = iK(1777),
      VK = iK(7700),
      rK = iK(3415),
      QK = iK(96),
      WK = iK(2796),
      UK = iK(1988),
      vK = iK(1368);

    function sK(KK) {
      let {
        show: wK,
        onClose: iK
      } = KK;
      const {
        requestedGameNameWithVariation: aK,
        lobbyName: AK,
        shownLobbyName: XK
      } = (0, WK.k)("connectedGame"), sK = (0, rK.b)(aK, AK, !1);
      return QK.featureFlags.canUseInviteLinks && (0, vK.jsx)(VK.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: wK,
        close: iK,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, vK.jsxs)(pK.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, vK.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, vK.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, vK.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === sK ? (0, vK.jsx)(UK.e, {}) : sK, (0, vK.jsx)("br", {}), "Lobby Name: ", XK, (0, vK.jsx)("br", {}), (0, vK.jsx)("br", {}), (0, vK.jsx)("br", {}), (0, vK.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, vK.jsx)(jK, {})]
        })
      })
    }

    function jK() {
      var KK;
      const wK = null !== (KK = tK(QK.featureFlags.canUseInviteLinks)) && void 0 !== KK ? KK : "Loading Link...";
      return QK.featureFlags.canUseInviteLinks && (0, vK.jsx)(AK.d, {
        text: wK
      })
    }

    function tK(KK) {
      const [wK, iK] = (0, aK.useState)(null);
      return (0, aK.useEffect)((() => {
        if (!KK) return;
        let wK = !0;
        return (0, XK.z)().then((KK => {
          wK && iK(KK)
        })).catch((KK => {
          console.error("Failed to get invite link:", KK)
        })), () => {
          wK = !1
        }
      }), [KK]), wK
    }
  },
  39597: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(78),
      VK = iK(39602),
      rK = iK(39588),
      QK = iK(11284),
      WK = iK(6021),
      UK = iK(5819),
      vK = iK(1388),
      sK = iK(39604),
      jK = iK(1135),
      tK = iK(6033),
      RK = iK(1368);

    function cK(KK) {
      let {
        tabs: wK,
        value: iK,
        onChange: pK,
        ariaLabel: cK,
        reselectable: PK,
        rowRef: uK,
        swipeable: YK = !1,
        dropdown: qK = !1
      } = KK;
      const gK = (0, AK.useRef)(null),
        IK = null !== uK && void 0 !== uK ? uK : gK,
        {
          tabs: LK,
          body: HK,
          pageTabs: hK
        } = (0, AK.useContext)(rK.j);
      (0, QK.e)(HK, YK && null !== LK, (KK => {
        const aK = wK.findIndex((KK => KK.value === iK)),
          AK = wK[aK + KK];
        void 0 !== AK && pK(AK.value)
      }));
      const NK = (0, jK.l)(vK.s),
        bK = wK.length > 1 && (NK || qK || hK),
        CK = hK && wK.length < 2;
      if ((0, sK.b)(IK, {
          attached: null !== LK && !CK
        }), (0, AK.useLayoutEffect)((() => {
          const KK = IK.current,
            wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".SegmentedToggleOptionSelected");
          KK && wK && (0, tK.c)(KK, wK, "x")
        }), [iK, LK, IK, bK]), null === LK || CK) return null;
      const DK = wK.map((KK => ({
        value: KK.value,
        label: (0, RK.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": KK.value,
          children: [(0, RK.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, RK.jsx)(VK.b, {
              icon: KK.icon
            })
          }), (0, RK.jsx)("span", {
            className: "MenuBarTabLabel",
            children: KK.label
          })]
        }),
        ariaLabel: KK.label
      })));
      return (0, XK.createPortal)((0, RK.jsxs)("div", {
        ref: IK,
        className: aK()({
          MenuBarTabsDropdown: bK,
          MenuBarTabs: !bK
        }),
        children: [bK && (0, RK.jsx)(WK.d, {
          options: DK,
          value: iK,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: KK => {
            pK(KK.value)
          }
        }), !bK && (0, RK.jsx)(UK.e, {
          options: DK,
          value: iK,
          padTabs: "2",
          ariaLabel: cK,
          reselectable: PK,
          onChange: pK
        })]
      }), LK)
    }
  },
  39595: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => jK,
      h: () => tK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(39588),
      VK = iK(39597),
      rK = iK(39608),
      QK = iK(39612),
      WK = iK(1388),
      UK = iK(1135),
      vK = iK(6033),
      sK = iK(1368);
    const jK = (0, AK.forwardRef)((function(KK, wK) {
      let {
        className: iK,
        bleed: pK = !1,
        clearFoot: AK = !1,
        ...XK
      } = KK;
      return (0, sK.jsx)("div", {
        ref: wK,
        className: aK()("FullScreenMenu", {
          FullScreenMenuBleed: pK,
          FullScreenMenuClearFoot: AK
        }, iK),
        ...XK
      })
    }));

    function tK(KK) {
      let {
        tabs: wK,
        value: iK,
        onChange: pK,
        ariaLabel: jK,
        reselectable: tK = !1,
        swipeable: RK = !1,
        tabsRef: cK,
        tallTabs: PK = !1,
        children: uK
      } = KK;
      const YK = (0, UK.l)(WK.h),
        {
          pageTabs: qK
        } = (0, AK.useContext)(XK.j);
      (0, XK.n)(!YK && !qK);
      const gK = (0, AK.useRef)(null),
        IK = (0, AK.useCallback)((KK => {
          gK.current = KK, null === cK || void 0 === cK || cK(KK)
        }), [cK]);
      return (0, AK.useLayoutEffect)((() => {
        const KK = gK.current,
          wK = null === KK || void 0 === KK ? void 0 : KK.querySelector(".ActiveMenuSideBarBodyTab");
        KK && wK && (0, vK.c)(KK, wK, "y")
      }), [iK, YK]), (0, sK.jsxs)("div", {
        className: aK()("TabbedMenu", {
          TabbedMenuTabsInBar: YK,
          TabbedMenuUnderBar: qK && !YK
        }),
        children: [YK && (0, sK.jsx)(VK.c, {
          tabs: wK,
          value: iK,
          onChange: pK,
          ariaLabel: jK,
          reselectable: tK,
          swipeable: RK,
          dropdown: !0
        }), !YK && (0, sK.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!qK && (0, sK.jsx)(rK.f, {
            place: "tabs"
          }), (0, sK.jsx)("div", {
            ref: IK,
            className: "TabbedMenuTabs",
            children: (0, sK.jsx)(QK.e, {
              items: wK.map((KK => ({
                id: KK.value,
                title: KK.label,
                icon: KK.icon,
                redDot: !1
              }))),
              selectedItemId: iK,
              ariaLabel: jK,
              onClick: KK => {
                (KK !== iK || tK) && pK(KK)
              },
              tall: PK
            })
          })]
        }), (0, sK.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: uK
        })]
      })
    }
  },
  39608: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      f: () => RK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(26),
      VK = iK(13881),
      rK = iK(1342),
      QK = iK(1355),
      WK = iK(1353),
      UK = iK(1496),
      vK = iK(1884),
      sK = iK(1974),
      jK = iK(1368);

    function tK(KK) {
      let {
        className: wK,
        labelClassName: iK,
        quiet: pK,
        titled: aK,
        analyticsClick: AK
      } = KK;
      const {
        t: XK
      } = (0, UK.C)(), rK = XK("settingsMenu:exitGame");
      return (0, jK.jsx)(sK.R, {
        quiet: pK,
        className: wK,
        analyticsClick: AK,
        title: aK ? rK : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, VK.d)()
        },
        children: (0, jK.jsxs)("span", {
          className: iK,
          children: [(0, jK.jsx)(vK.b, {
            name: "right-from-bracket"
          }), (0, jK.jsx)("span", {
            className: "LeaveLobbyText",
            children: rK
          })]
        })
      })
    }
    const RK = (0, pK.memo)((function(KK) {
      let {
        place: wK
      } = KK;
      const {
        gameState: iK
      } = (0, XK.t)(["gameState"]), pK = (0, WK.P)((0, QK.b)((0, rK.o)()));
      return "inGame" !== iK || "page" !== (null === pK || void 0 === pK ? void 0 : pK.kind) ? null : (0, jK.jsx)(tK, {
        quiet: !0,
        className: AK()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === wK,
          MenuPageLeaveOnTabs: "tabs" === wK
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === wK,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, WK.r)(pK)
        }
      })
    }))
  },
  40032: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => RK,
      i: () => cK,
      k: () => rK,
      l: () => WK,
      m: () => vK,
      o: () => tK
    });
    var pK = iK(59),
      aK = iK(1612),
      AK = iK(26);
    let XK = !1;
    const VK = new aK.b;

    function rK() {
      const [KK, wK] = (0, pK.useState)(XK);
      return (0, pK.useEffect)((() => (wK(XK), VK.add(wK))), []), KK
    }
    const QK = 800;

    function WK(KK) {
      return uK(KK + QK)
    }
    const UK = 600;

    function vK(KK) {
      return uK(KK + UK)
    }
    let sK = 0,
      jK = 0;

    function tK(KK) {
      (0, pK.useEffect)((() => {
        if (KK) return PK(sK + 1, jK), () => {
          PK(sK - 1, jK)
        }
      }), [KK])
    }

    function RK(KK) {
      (0, pK.useEffect)((() => {
        if (KK) return AK.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          AK.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [KK])
    }

    function cK(KK) {
      (0, pK.useEffect)((() => {
        if (KK) return PK(sK, jK + 1), () => {
          PK(sK, jK - 1)
        }
      }), [KK])
    }

    function PK(KK, wK) {
      sK = KK, jK = wK, AK.e.set({
        isUiHiddenByPostMatch: KK > 0
      });
      const iK = KK + wK > 0;
      iK !== XK && (XK = iK, VK.forEach((KK => {
        KK(iK)
      })))
    }

    function uK(KK) {
      const [wK, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        const wK = KK - performance.now();
        if (wK <= 0) return void iK(KK);
        const pK = window.setTimeout((() => {
          iK(KK)
        }), wK);
        return () => {
          window.clearTimeout(pK)
        }
      }), [KK]), wK === KK || performance.now() >= KK
    }
  },
  39752: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2796),
      VK = iK(1368);

    function rK(KK) {
      const wK = Math.floor(KK / 3600),
        iK = Math.floor(KK % 3600 / 60),
        pK = Math.floor(KK % 60),
        aK = `${iK.toString().padStart(2,"0")}:${pK.toString().padStart(2,"0")}`;
      return wK > 0 ? `${wK}:${aK}` : aK
    }
    const QK = (0, pK.memo)((function(KK) {
      let {
        className: wK
      } = KK;
      const {
        recording: iK,
        seconds: pK
      } = (0, XK.k)("replayRecorder");
      return iK ? (0, VK.jsxs)("div", {
        className: AK()("RecordingIndicator", wK),
        "data-camera-keeper": "",
        children: [(0, VK.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, VK.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, VK.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: rK(pK)
        })]
      }) : null
    }))
  },
  40027: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      d: () => VK,
      f: () => XK
    });
    var pK = iK(1854),
      aK = iK(11001);
    const AK = "Failed to load recording";

    function XK(KK, wK, iK) {
      var AK;
      console.error(wK), pK.NotificationProvider.showAlertPopup({
        title: KK,
        subtitle: null !== (AK = (0, aK.j)(wK)) && void 0 !== AK ? AK : iK,
        confirmText: "OK"
      })
    }

    function VK(KK) {
      XK(AK, KK, aK.d.cantOpen.text)
    }
  },
  40025: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(2796),
      aK = iK(7251);

    function AK() {
      const KK = (0, aK.l)(),
        wK = (0, pK.h)("replay", (KK => null !== KK));
      return KK || wK
    }
  },
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39992: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => rK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1368);
    const XK = 21,
      VK = 2 * Math.PI * XK;

    function rK(KK) {
      let {
        tier: wK,
        state: iK,
        progress: pK,
        size: rK = "large"
      } = KK;
      const QK = aK()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === rK,
        SeasonPassTierNodeLarge: "large" === rK,
        SeasonPassTierNodeReached: "reached" === iK,
        SeasonPassTierNodeEarning: "earning" === iK
      });
      if ("earning" !== iK || "large" === rK) return (0, AK.jsx)("span", {
        className: QK,
        children: (0, AK.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: wK
        })
      });
      const WK = Math.max(0, Math.min(1, pK));
      return (0, AK.jsxs)("span", {
        className: QK,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * WK),
        children: [(0, AK.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, AK.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, AK.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: XK
          }), (0, AK.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: XK,
            strokeDasharray: `${WK*VK} ${VK}`,
            transform: "rotate(-90 28 28)"
          }), (0, AK.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, AK.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: wK
        })]
      })
    }
  },
  8860: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => RK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(8810),
      VK = iK(1988),
      rK = iK(1496),
      QK = iK(6783),
      WK = iK(6931),
      UK = iK(1884),
      vK = iK(6786),
      sK = iK(8867),
      jK = iK(8883),
      tK = iK(1368);

    function RK(KK) {
      let {
        folderName: wK,
        onTexturePackUpdated: aK,
        disabled: RK = !1,
        maxFileSizeMb: cK,
        packOwner: PK
      } = KK;
      const {
        t: uK
      } = (0, rK.C)(), [YK, qK] = (0, pK.useState)(!1), [gK, IK] = (0, pK.useState)(null), [LK, HK] = (0, pK.useState)([]), hK = (0, pK.useRef)(null);
      async function NK(KK) {
        qK(!0), HK([]), hK.current = null;
        try {
          const {
            texturePackJson: wK,
            warnings: pK
          } = await (0, QK.o)(KK);
          if ("customGame" === PK && (0, WK.l)(wK)) return void IK(uK(WK.d));
          if (void 0 !== cK) {
            const KK = JSON.stringify(wK).length / 1048576;
            if (KK > cK) return void IK(uK("customTexturePack:packTooBig", {
              size: KK.toFixed(1),
              max: cK
            }))
          }
          IK(null);
          const AK = pK.map((KK => {
            let {
              translationKey: wK,
              params: iK
            } = KK;
            return (0, sK.f)(uK, wK, iK)
          }));
          HK(AK), aK(wK), hK.current = wK,
            function(KK, wK) {
              const pK = KK.modelOverrides;
              pK && iK.e(301).then((() => iK(40066))).then((iK => {
                let {
                  packDisplayName: aK,
                  refusedPackModels: AK,
                  packModelSummary: XK
                } = iK;
                const VK = aK(KK.metaData),
                  rK = XK(VK, AK(VK, pK, !1));
                rK && wK(rK)
              })).catch((KK => {
                console.error("Checking the texture pack's models failed:", KK)
              }))
            }(wK, (KK => {
              hK.current === wK && HK([...AK, KK])
            }))
        } catch (wK) {
          if (wK instanceof vK.c) {
            const KK = "customTexturePack:invalidPack" !== wK.translationKey || (0, jK.g)() ? wK.translationKey : "customTexturePack:invalidPackZip";
            IK((0, sK.f)(uK, KK, wK.params))
          } else console.error("Couldn't read the texture pack", wK), IK(uK("customTexturePack:errorTitle"))
        } finally {
          qK(!1)
        }
      }
      const {
        getRootProps: bK,
        getInputProps: CK,
        isDragActive: DK,
        open: JK
      } = (0, XK.d)({
        onDrop: NK,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RK
      });
      return (0, tK.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, tK.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [uK("settingsMenu:customTextureWarning"), ".", (0, tK.jsx)("br", {}), uK("settingsMenu:viewDocumentation"), ":", " ", (0, tK.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), gK && (0, tK.jsxs)("div", {
          className: "CustomTextureError",
          children: [uK("general:error"), ": ", gK]
        }), LK.length > 0 && (0, tK.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, tK.jsx)("div", {
            children: uK("customTexturePack:loadedWithSkips")
          }), LK.map((KK => (0, tK.jsx)("div", {
            children: KK
          }, KK)))]
        }), (0, tK.jsxs)("div", {
          ...bK({
            className: AK()("CustomTextureFolderUpload", {
              ActiveDrag: DK,
              Disabled: RK
            })
          }),
          children: [(0, tK.jsx)("input", {
            ...CK({
              webkitdirectory: "true"
            })
          }), YK && (0, tK.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, tK.jsx)(VK.e, {})
          }), !YK && !DK && wK && (0, tK.jsxs)(tK.Fragment, {
            children: [(0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, tK.jsx)(UK.b, {
                name: "folder-image"
              })
            }), (0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: wK
            })]
          }), !YK && (DK || !wK) && (0, tK.jsxs)(tK.Fragment, {
            children: [(0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, tK.jsx)(UK.b, {
                name: "up-from-bracket"
              })
            }), (0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: uK((0, jK.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !YK && (0, tK.jsx)(jK.d, {
            disabled: RK,
            openFolderPicker: JK,
            onFiles: KK => {
              NK(KK)
            }
          })]
        })]
      })
    }
  },
  8883: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => QK
    });
    var pK = iK(59),
      aK = iK(1974),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(6709),
      rK = iK(1368);

    function QK() {
      return !(0, XK.isMobile)()
    }

    function WK(KK) {
      let {
        disabled: wK,
        openFolderPicker: iK,
        onFiles: XK
      } = KK;
      const {
        t: WK
      } = (0, AK.C)(), UK = (0, pK.useRef)(null);
      return (0, rK.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rK.jsx)("input", {
          ref: UK,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(KK) {
            const wK = Array.from(KK.target.files);
            KK.target.value = "", XK(wK)
          }
        }), QK() && (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: iK,
          children: WK("general:chooseFolder")
        }), (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: () => {
            (0, VK.c)(UK.current)
          },
          children: WK("general:chooseZip")
        })]
      })
    }
  },
  8851: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      h: () => RK
    });
    var pK = iK(6783),
      aK = iK(3196),
      AK = iK(59),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(1574),
      QK = iK(1988),
      WK = iK(6776),
      UK = iK(1854),
      vK = iK(8860),
      sK = iK(8888),
      jK = iK(1368);

    function tK() {
      var KK;
      const [, wK] = (0, AK.useReducer)((KK => KK + 1), 0);

      function iK(KK) {
        WK.c.setFromJson(KK, "player");
        const iK = WK.c.saveTexturePack(),
          pK = WK.c.toJson();
        iK.then((KK => {
          KK && (0, sK.b)(pK)
        })), wK()
      }
      async function XK(KK) {
        if (WK.c.getId() !== KK.metaData.id) {
          if (WK.c.getId() === aK.n.CUSTOM && WK.c.getFromFolderName()) {
            const KK = UK.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await KK.getResult()) return
          }
          iK(KK)
        }
      }
      const VK = pK.e,
        rK = [VK, ...Object.values(aK.n).filter((KK => KK !== VK))];
      return (0, jK.jsx)(jK.Fragment, {
        children: (0, jK.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jK.jsx)("div", {
            className: "TexturePackList",
            children: rK.map((KK => (0, jK.jsx)(RK, {
              id: KK,
              isSelected: KK === WK.c.getId(),
              setSelected: XK
            }, KK)))
          }), WK.c.getId() === aK.n.CUSTOM && (0, jK.jsx)(vK.e, {
            folderName: null !== (KK = WK.c.getFromFolderName()) && void 0 !== KK ? KK : null,
            onTexturePackUpdated: function(KK) {
              iK(KK)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function RK(KK) {
      let {
        id: wK,
        isSelected: iK,
        setSelected: XK,
        disabled: WK = !1
      } = KK;
      const [UK, vK] = (0, AK.useState)(!0), [sK, tK] = (0, AK.useState)(""), [RK, cK] = (0, AK.useState)(""), [PK, uK] = (0, AK.useState)(""), YK = (0, AK.useRef)({});
      return (0, AK.useEffect)((() => {
        (0, pK.n)(wK).then((KK => {
          var wK;
          KK && (YK.current = KK, vK(!1), tK(YK.current.metaData.name), cK(YK.current.metaData.author), uK(null !== (wK = YK.current.metaData.previewImage) && void 0 !== wK ? wK : ""))
        })).catch((KK => {
          console.warn(`Failed to fetch texture pack ${wK}`, KK)
        }))
      }), [wK]), (0, jK.jsxs)(rK.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": WK || void 0,
        className: VK()("TexturePack", {
          Selected: iK,
          Custom: wK === aK.n.CUSTOM,
          Disabled: WK
        }),
        onClick: () => {
          UK || WK || XK(YK.current)
        },
        children: [(0, jK.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: PK ? `url(${PK})` : void 0
          }
        }), UK && (0, jK.jsx)("div", {
          className: "TexturePackName",
          children: (0, jK.jsx)(QK.e, {})
        }), !UK && sK && (0, jK.jsx)("div", {
          className: "TexturePackName",
          children: sK
        }), !UK && RK && (0, jK.jsx)("div", {
          className: "TexturePackAuthor",
          children: RK
        })]
      })
    }
  },
  8867: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => XK,
      f: () => AK
    });
    var pK = iK(8871);
    const aK = [KK => KK.strict ? "strict" : "nonStrict", KK => KK.program];

    function AK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pK = {};
      for (const aK in iK) pK[aK] = `\0${aK}\0`;
      return KK(wK, pK).replace(/\0(\w+)\0/g, ((KK, wK) => iK[wK]))
    }

    function XK(KK) {
      return null === KK.file ? null : KK.line > 0 ? `${KK.file}:${KK.line}` : KK.file
    }

    function VK(KK) {
      const wK = new Map(KK.map((KK => [rK(KK).join("."), KK])));
      if (0 === wK.size) return [];
      const iK = WK([...wK.values()]);
      return 0 === iK[0].length ? [] : iK
    }

    function rK(KK) {
      return aK.map((wK => wK(KK)))
    }
    const QK = aK.map((KK => new Set(pK.e.map(KK)).size));

    function WK(KK) {
      const wK = aK.map((wK => new Set(KK.map(wK)))),
        iK = wK.reduce(((KK, wK) => KK * wK.size), 1),
        pK = wK.every(((KK, wK) => 1 === KK.size || KK.size === QK[wK]));
      if (iK === KK.length && pK) return [aK.filter(((KK, iK) => 1 === wK[iK].size)).map((wK => wK(KK[0])))];
      let AK = null;
      for (let XK = 0; XK < aK.length; XK++) {
        if (1 === wK[XK].size) continue;
        const iK = UK(KK, aK[XK]).flatMap(WK);
        (null === AK || iK.length < AK.length) && (AK = iK)
      }
      return AK
    }

    function UK(KK, wK) {
      const iK = new Map;
      for (const aK of KK) {
        var pK;
        const KK = wK(aK);
        iK.set(KK, [...null !== (pK = iK.get(KK)) && void 0 !== pK ? pK : [], aK])
      }
      return [...iK.values()]
    }
  },
  39662: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(6135),
      aK = iK(1496),
      AK = iK(6171),
      XK = iK(1974),
      VK = iK(1368);

    function rK(KK) {
      let {
        text: wK,
        shareLabel: iK
      } = KK;
      const {
        t: rK
      } = (0, aK.C)(), [QK, WK] = (0, AK.n)(), UK = void 0 !== iK && (0, AK.f)();
      return (0, VK.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, VK.jsx)("div", {
          className: "CopyTextRowText",
          children: wK
        }), (0, VK.jsx)(XK.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            UK ? (0, AK.j)(wK, {
              useShareSheet: !0,
              onOutcome: KK => {
                "copied" === KK && WK()
              }
            }) : (0, pK.h)(wK).then(WK, (KK => {
              console.error("Failed to copy text:", KK)
            }))
          },
          disabled: QK,
          children: QK ? rK("general:copied") : UK ? iK : rK("general:copy")
        })]
      })
    }
  },
  39786: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK
    });
    var pK = iK(7706),
      aK = iK(7692);

    function AK(KK) {
      let {
        children: wK,
        showing: iK,
        globallyUniqueKey: AK,
        alwaysMountChildren: XK = !1,
        doGameplayStartStopOnShow: VK = !0,
        keepsMovement: rK = !1
      } = KK;
      return (0, aK.b)(!0, iK, AK, rK), (0, pK.d)(VK, iK), iK || XK ? wK : null
    }
  },
  39612: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(3014),
      VK = iK(1974),
      rK = iK(39602),
      QK = iK(1368);

    function WK(KK) {
      let {
        items: wK,
        link: iK,
        onClick: pK,
        selectedItemId: WK,
        padStartsOnTab: UK = !0,
        ariaLabel: vK,
        tall: sK = !1
      } = KK;
      return (0, QK.jsxs)("div", {
        className: aK()("MenuSideBarBody", {
          MenuSideBarBodyTall: sK
        }),
        "data-pad-tabs": "2",
        children: [(0, QK.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": vK,
          children: wK.map((KK => (0, QK.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": KK.id,
            "data-pad-selected": WK === KK.id ? "true" : void 0,
            "data-pad-default-focus": UK && WK === KK.id || void 0,
            "aria-pressed": WK === KK.id,
            className: aK()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: WK === KK.id
            }),
            onMouseDown: VK.gb,
            onClick: () => {
              pK(KK.id)
            },
            children: [void 0 !== KK.icon && (0, QK.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, QK.jsx)(rK.b, {
                icon: KK.icon
              })
            }), (0, QK.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: KK.title
            }), KK.redDot && (0, QK.jsx)(XK.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, KK.id)))
        }), iK && (0, QK.jsxs)("div", {
          ...(0, VK.kb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: iK.onClick,
          children: [(0, QK.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, QK.jsx)(AK.b, {
              name: iK.faIcon
            })
          }), (0, QK.jsx)("div", {
            children: iK.title
          }), (0, QK.jsx)(AK.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39872: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK
    });
    var pK = iK(140),
      aK = iK(2796),
      AK = iK(4996),
      XK = iK(3415);

    function VK() {
      const {
        requestedGameNameWithVariation: KK,
        gameNameWithVariation: wK,
        lobbyName: iK
      } = (0, aK.k)("connectedGame"), VK = (0, XK.b)(KK, iK, !1), rK = (0, AK.h)("customVariationTitle") || (0, pK.v)(wK || KK || "");
      return null !== VK && rK ? `${VK} ${rK}` : VK
    }
  },
  40001: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(59),
      aK = iK(26),
      AK = iK(1966);

    function XK(KK) {
      const [wK, iK] = (0, pK.useState)((() => aK.e.get("clientEscMenuOptions")[KK]));
      return (0, AK.f)("appManagerUpdated|clientEscMenuOptions", (wK => {
        iK(wK[KK])
      })), wK
    }
  },
  11174: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    var pK = iK(59),
      aK = iK(36);

    function AK(KK, wK) {
      var iK;
      const [AK, XK] = (0, pK.useState)(null !== (iK = aK.f.getItem(KK)) && void 0 !== iK ? iK : wK);
      return [AK, wK => {
        aK.f.setItem(KK, wK), XK(wK)
      }]
    }
  },
  39880: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK
    });
    var pK = iK(59),
      aK = iK(896);
    const AK = 2e3,
      XK = 1e3;

    function VK(KK) {
      let {
        idleOnly: wK = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [iK, VK] = (0, pK.useState)(KK);
      return KK && !iK && VK(!0), (0, pK.useEffect)((() => {
        if (iK) return;
        if (wK) return (0, aK.d)() ? (0, aK.f)((() => {
          VK(!0)
        })) : void 0;
        let KK = !0;
        const pK = () => {
            KK && (KK = !1, VK(!0))
          },
          rK = "function" === typeof window.requestIdleCallback,
          QK = rK ? window.requestIdleCallback(pK, {
            timeout: AK
          }) : void 0,
          WK = setTimeout(pK, rK ? AK : XK);
        return () => {
          KK = !1, clearTimeout(WK), void 0 !== QK && window.cancelIdleCallback(QK)
        }
      }), [iK, wK]), iK
    }
  },
  40011: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(59);

    function aK(KK, wK) {
      (0, pK.useLayoutEffect)((() => {
        if (!wK) return;
        const iK = document.documentElement.classList;
        return iK.add(KK), () => {
          iK.remove(KK)
        }
      }), [KK, wK])
    }
  },
  39604: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(59);

    function aK(KK) {
      let {
        attached: wK = !0,
        onWheel: iK
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aK = (0, pK.useRef)(iK);
      aK.current = iK, (0, pK.useEffect)((() => {
        if (!wK) return;
        const iK = KK.current;

        function pK(KK) {
          var wK;
          null === (wK = aK.current) || void 0 === wK || wK.call(aK), Math.abs(KK.deltaY) <= Math.abs(KK.deltaX) || iK.scrollWidth <= iK.clientWidth || (KK.preventDefault(), iK.scrollLeft += KK.deltaY)
        }
        return iK.addEventListener("wheel", pK, {
          passive: !1
        }), () => {
          iK.removeEventListener("wheel", pK)
        }
      }), [KK, wK])
    }
  },
  39835: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      c: () => UK
    });
    var pK = iK(13782),
      aK = iK(29),
      AK = iK(1966),
      XK = iK(39816),
      VK = iK(39824);
    const rK = "bedwarsShopKey";
    let QK = null;

    function WK(KK, wK) {
      const iK = (0, VK.P)(KK, (KK => (0, XK.i)(wK, KK, (0, pK.b)(KK, null))));
      JSON.stringify(iK) !== JSON.stringify(QK) && (QK = iK, aK.m.OU(rK, iK, !0))
    }

    function UK() {
      return (0, AK.i)(rK, QK)
    }
  },
  39824: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => QK,
      F: () => WK,
      J: () => NK,
      N: () => cK,
      P: () => DK,
      S: () => LK,
      V: () => IK,
      Z: () => qK,
      bb: () => uK,
      e: () => RK,
      i: () => rK,
      m: () => vK,
      o: () => HK,
      r: () => sK,
      v: () => gK,
      z: () => UK
    });
    var pK = iK(39829),
      aK = iK(39816),
      AK = iK(1388);
    const XK = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      VK = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function rK(KK, wK) {
      return (0, AK.s)(KK, wK) ? "upright" : (0, AK.j)(KK, wK) ? "phone" : "wide"
    }

    function QK(KK) {
      return null === KK || "recycle" === KK
    }

    function WK(KK) {
      return "done" === KK || "lost" === KK
    }

    function UK(KK) {
      return Object.keys(KK).some((wK => !!KK[wK].bedwars))
    }

    function vK(KK) {
      const wK = [],
        iK = [];
      for (const pK of (0, aK.p)(KK)) {
        const aK = KK[pK].bedwars;
        aK ? wK.push({
          categoryKey: pK,
          tab: aK.tab
        }) : iK.push({
          categoryKey: pK,
          tab: null
        })
      }
      return [...wK, ...iK]
    }

    function sK(KK) {
      return vK(KK).map((KK => {
        let {
          categoryKey: wK
        } = KK;
        return wK
      }))
    }

    function jK(KK, wK) {
      var iK, pK;
      return null !== (iK = null === (pK = vK(KK).find((KK => {
        let {
          tab: iK
        } = KK;
        return wK(iK)
      }))) || void 0 === pK ? void 0 : pK.categoryKey) && void 0 !== iK ? iK : null
    }

    function tK(KK) {
      for (const iK in KK) {
        var wK;
        const pK = null === (wK = KK[iK].bedwars) || void 0 === wK ? void 0 : wK.grid;
        if (pK) return pK
      }
      return null
    }

    function RK(KK, wK) {
      const iK = tK(KK);
      return iK ? "upright" === wK ? {
        ...VK,
        columns: iK.uprightColumns,
        fullTiles: !0
      } : "phone" === wK ? {
        columns: iK.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...XK,
        columns: iK.columns
      } : "upright" === wK ? VK : XK
    }

    function cK(KK, wK) {
      return tK(KK) ? wK.maxRows : Math.min(wK.maxRows, function(KK, wK) {
        let {
          columns: iK
        } = wK, pK = 1;
        for (const {
            categoryKey: aK,
            tab: AK
          }
          of vK(KK)) QK(AK) || (pK = Math.max(pK, YK(KK[aK].items, iK)));
        return pK
      }(KK, wK))
    }

    function PK(KK, wK, iK) {
      const pK = new Map;
      for (const {
          categoryKey: aK,
          tab: AK
        }
        of vK(KK)) {
        if (QK(AK)) continue;
        const XK = KK[aK].items,
          VK = Math.max(1, YK(XK, wK.columns, qK(KK, aK, iK))),
          rK = gK(XK) ? VK : 0;
        pK.set(`${VK}:${rK}`, {
          rows: VK,
          chipRows: rK
        })
      }
      return [...pK.values()]
    }

    function uK(KK, wK, iK) {
      return `max(${[{rows:cK(KK,wK),chipRows:0},...PK(KK,wK,iK)].map((KK=>{let{rows:wK,chipRows:iK}=KK;return`
      $ {
        wK
      }*
      var (--bwTileH) + $ {
        iK
      }*
      var (--bwChipH) + $ {
        wK - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function YK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pK = null !== iK && void 0 !== iK ? iK : Math.ceil(LK(KK).length / wK);
      return HK(KK).length > 0 ? pK + 1 : pK
    }

    function qK(KK, wK, iK) {
      var pK;
      const aK = tK(KK);
      return "upright" === iK && aK && null !== (pK = KK[wK].bedwars) && void 0 !== pK && pK.transposeUpright ? aK.columns : null
    }

    function gK(KK) {
      return Object.values(KK).some((KK => {
        var wK;
        return void 0 !== (null === (wK = KK.bedwars) || void 0 === wK ? void 0 : wK.chipIn)
      }))
    }

    function IK(KK, wK) {
      const iK = KK.bedwars;
      return null !== iK && void 0 !== iK && iK.lost ? "lost" : !1 === KK.canBuy || null !== iK && void 0 !== iK && iK.tiers && iK.tiers.owned >= iK.tiers.total ? "done" : wK ? "buy" : "short"
    }

    function LK(KK) {
      return (0, aK.p)(KK).filter((wK => {
        var iK;
        return !(null !== (iK = KK[wK].bedwars) && void 0 !== iK && iK.board)
      }))
    }

    function HK(KK) {
      const wK = [];
      for (const aK of pK.g)
        for (const pK in KK) {
          var iK;
          (null === (iK = KK[pK].bedwars) || void 0 === iK ? void 0 : iK.board) === aK && wK.push({
            stat: aK,
            itemKey: pK
          })
        }
      return wK
    }
    const hK = ["quickBuy", "luckyBlocks"];

    function NK(KK) {
      return null !== KK && hK.includes(KK)
    }

    function bK(KK) {
      var wK;
      return null !== (wK = jK(KK, NK)) && void 0 !== wK ? wK : jK(KK, (KK => "upgrades" === KK))
    }

    function CK(KK, wK) {
      const iK = jK(KK, NK);
      return null !== iK && Object.values(KK[iK].items).some(wK)
    }

    function DK(KK, wK) {
      return UK(KK) ? {
        opens: bK(KK),
        goldDot: CK(KK, wK)
      } : null
    }
  },
  39729: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK
    });
    iK(39733);
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(39720);

    function VK(KK, wK) {
      return Math.max(1, Math.round(KK * wK))
    }

    function rK(KK, wK) {
      const iK = wK * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        pK = function(KK, wK) {
          if (KK.lines) return VK(KK.lineThickness, wK) % 2;
          if (KK.dot) return VK(KK.dotSize, wK) % 2;
          return QK(KK, wK) % 2
        }(KK, wK),
        aK = WK(KK.lineThickness * iK, pK),
        AK = VK(KK.lineLength, iK),
        XK = Math.round(KK.gap * iK),
        rK = KK.outline > 0 ? VK(KK.outline, iK) : 0,
        vK = [];
      if (KK.lines && (vK.push({
          x: aK + XK,
          y: 0,
          w: AK,
          h: aK,
          arm: "right"
        }), vK.push({
          x: -XK - AK,
          y: 0,
          w: AK,
          h: aK,
          arm: "left"
        }), vK.push({
          x: 0,
          y: aK + XK,
          w: aK,
          h: AK,
          arm: "down"
        }), KK.tStyle || vK.push({
          x: 0,
          y: -XK - AK,
          w: aK,
          h: AK,
          arm: "up"
        }), 0 === XK && vK.push({
          x: 0,
          y: 0,
          w: aK,
          h: aK
        })), KK.dot) {
        const wK = WK(KK.dotSize * iK, pK),
          AK = KK.lines && 0 === XK && KK.dotSize > KK.lineThickness ? Math.max(wK, aK + 2) : wK,
          VK = (aK - AK) / 2;
        vK.push({
          x: VK,
          y: VK,
          w: AK,
          h: AK
        })
      }
      const sK = vK.map((KK => ({
        ...KK,
        x: KK.x - rK,
        y: KK.y - rK,
        w: KK.w + 2 * rK,
        h: KK.h + 2 * rK
      })));
      let jK = null,
        tK = null;
      if (KK.circle) {
        const wK = VK(KK.circleThickness, iK),
          AK = function(KK, wK) {
            return KK + (KK % 2 === wK ? 0 : 1)
          }(QK(KK, iK), pK),
          XK = (aK - AK) / 2;
        jK = UK(XK, AK, wK), rK > 0 && (tK = UK(XK - rK, AK + 2 * rK, wK + 2 * rK))
      }
      return {
        cell: aK,
        fills: vK,
        outlines: rK > 0 ? sK : [],
        ring: jK,
        ringOutline: tK
      }
    }

    function QK(KK, wK) {
      return Math.round(KK.circleRadius * wK * 2 + VK(KK.circleThickness, wK))
    }

    function WK(KK, wK) {
      return Math.max(2 - wK, 2 * Math.round((KK - wK) / 2) + wK)
    }

    function UK(KK, wK, iK) {
      const pK = 2 * iK >= wK - 1;
      return {
        x: KK,
        y: KK,
        size: wK,
        border: Math.min(iK, Math.floor(wK / 2)),
        filled: pK
      }
    }
    var vK = iK(1368);
    const sK = 1.4,
      jK = .999,
      tK = .001;

    function RK(KK) {
      return String(KK ? jK : tK)
    }

    function cK(KK) {
      return "classic" === KK.settings.style ? (0, vK.jsx)(YK, {
        ...KK
      }) : (0, vK.jsx)(NK, {
        ...KK
      })
    }
    const PK = .125;

    function uK(KK, wK) {
      const iK = {};
      if (KK.color !== XK.f.color && (iK.color = (0, XK.m)(KK.color)), KK.opacity !== XK.f.opacity && (iK.opacity = KK.opacity / 100), KK.outline !== XK.f.outline || KK.outlineColor !== XK.f.outlineColor) {
        const wK = KK.outline,
          pK = (0, XK.m)(KK.outlineColor);
        iK.textShadow = wK > 0 ? `-${wK}px 0 ${pK}, 0 ${wK}px ${pK}, ${wK}px 0 ${pK}, 0 -${wK}px ${pK}` : "none"
      }
      if (KK.size !== XK.f.size) {
        const pK = KK.size / 100;
        iK.fontSize = wK ? `calc(max(1.3rem, 18px) * ${pK})` : `calc(1.3rem * ${pK})`, iK.marginTop = `-${PK}em`, iK.transformOrigin = `50% calc(50% + ${PK}em)`
      }
      return iK
    }

    function YK(KK) {
      let {
        settings: wK,
        touch: iK,
        inPreview: pK,
        inEditor: XK,
        pressed: VK = !1,
        pressRef: rK
      } = KK;
      const QK = (0, AK.useRef)(null),
        WK = (0, AK.useRef)(null),
        UK = void 0 !== rK && wK.growOnClick;
      (0, AK.useLayoutEffect)((() => {
        if (rK && UK) return rK.current = KK => {
          QK.current && WK.current && (QK.current.style.opacity = RK(!KK), WK.current.style.opacity = RK(KK))
        }, () => {
          rK.current = null
        }
      }), [rK, UK]);
      const jK = KK => (0, vK.jsx)("div", {
        className: aK()("Crosshair", {
          Touch: iK,
          CrosshairInPreview: pK,
          CrosshairInEditor: XK || pK
        }),
        style: {
          transform: KK ? `scale(${sK})` : "scale(1)",
          ...uK(wK, iK)
        },
        children: "+"
      });
      return UK ? (0, vK.jsxs)(vK.Fragment, {
        children: [(0, vK.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: QK,
          style: {
            opacity: RK(!VK)
          },
          children: jK(!1)
        }), (0, vK.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: WK,
          style: {
            opacity: RK(VK)
          },
          children: jK(!0)
        })]
      }) : jK(VK && wK.growOnClick)
    }

    function qK(KK, wK) {
      return KK / wK + "px"
    }

    function gK(KK, wK, iK, pK) {
      return {
        ...HK(KK, wK, iK),
        width: qK(KK.w, iK),
        height: qK(KK.h, iK),
        background: pK
      }
    }

    function IK(KK, wK, iK) {
      return {
        left: qK(KK.x, wK),
        top: qK(KK.y, wK),
        width: qK(KK.size, wK),
        height: qK(KK.size, wK),
        borderWidth: qK(KK.border, wK),
        borderColor: iK,
        background: KK.filled ? iK : void 0
      }
    }
    const LK = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function HK(KK, wK, iK) {
      const [pK, aK] = KK.arm ? LK[KK.arm] : [0, 0], AK = Math.round(wK * iK);
      return {
        left: qK(KK.x + pK * AK, iK),
        top: qK(KK.y + aK * AK, iK)
      }
    }

    function hK(KK) {
      return KK.arm ? {
        "data-arm": KK.arm,
        "data-x": KK.x,
        "data-y": KK.y
      } : {}
    }

    function NK(KK) {
      let {
        settings: wK,
        inPreview: iK,
        inEditor: pK,
        pressed: VK = !1,
        spread: QK,
        spreadRef: WK
      } = KK;
      const UK = (0, AK.useRef)(null),
        {
          box: jK,
          dpr: tK
        } = function(KK) {
          const [wK, iK] = (0, AK.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, AK.useLayoutEffect)((() => {
            const wK = KK.current;
            if (!wK) return;
            const pK = () => {
              const KK = wK.getBoundingClientRect(),
                pK = window.devicePixelRatio || 1;
              iK((wK => wK.dpr === pK && wK.box.left === KK.left && wK.box.top === KK.top && wK.box.width === KK.width && wK.box.height === KK.height ? wK : {
                box: {
                  left: KK.left,
                  top: KK.top,
                  width: KK.width,
                  height: KK.height
                },
                dpr: pK
              }))
            };
            pK();
            const aK = new ResizeObserver(pK);
            return aK.observe(wK), window.addEventListener("resize", pK), window.addEventListener("scroll", pK, !0), () => {
              aK.disconnect(), window.removeEventListener("resize", pK), window.removeEventListener("scroll", pK, !0)
            }
          }), [KK]), wK
        }(UK),
        RK = (0, AK.useRef)(tK);
      RK.current = tK;
      const cK = rK(wK, tK, VK && wK.growOnClick ? sK : 1),
        PK = function(KK, wK, iK) {
          const pK = Math.round((KK.left + KK.width / 2) * iK - wK / 2),
            aK = Math.round((KK.top + KK.height / 2) * iK - wK / 2);
          return {
            x: pK / iK - KK.left,
            y: aK / iK - KK.top
          }
        }(jK, cK.cell, tK),
        uK = (0, XK.m)(wK.color),
        YK = (0, XK.m)(wK.outlineColor),
        qK = (0, AK.useRef)(0);
      (0, AK.useLayoutEffect)((() => {
        if (WK) return WK.current = KK => {
          var wK;
          qK.current = KK, null === (wK = UK.current) || void 0 === wK || wK.querySelectorAll("[data-arm]").forEach((wK => {
            Object.assign(wK.style, HK(function(KK) {
              return {
                x: Number(KK.dataset.x),
                y: Number(KK.dataset.y),
                arm: KK.dataset.arm
              }
            }(wK), KK, RK.current))
          }))
        }, () => {
          WK.current = null
        }
      }), [WK]);
      const LK = null !== QK && void 0 !== QK ? QK : qK.current;
      return (0, vK.jsx)("div", {
        ref: UK,
        className: aK()("CrosshairShapes", {
          CrosshairInPreview: iK,
          CrosshairInEditor: pK || iK,
          CrosshairSpreads: void 0 !== WK
        }),
        children: (0, vK.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: PK.x,
            top: PK.y,
            opacity: wK.opacity / 100
          },
          children: (0, vK.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [cK.ringOutline && (0, vK.jsx)("div", {
              className: "CrosshairRing",
              style: IK(cK.ringOutline, tK, YK)
            }), cK.outlines.map(((KK, wK) => (0, vK.jsx)("div", {
              className: "CrosshairPart",
              ...hK(KK),
              style: gK(KK, LK, tK, YK)
            }, `o${wK}`))), cK.ring && (0, vK.jsx)("div", {
              className: "CrosshairRing",
              style: IK(cK.ring, tK, uK)
            }), cK.fills.map(((KK, wK) => (0, vK.jsx)("div", {
              className: "CrosshairPart",
              ...hK(KK),
              style: gK(KK, LK, tK, uK)
            }, `f${wK}`)))]
          })
        })
      })
    }
  },
  39736: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      e: () => RK,
      f: () => tK
    });
    var pK = iK(39720);
    const aK = "XH1-",
      AK = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      XK = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      VK = ["color", "outlineColor"],
      rK = 1 + 3 * VK.length + XK.length + 1,
      QK = Math.ceil(8 * rK / Math.log2(62)),
      WK = aK.length + QK;

    function UK(KK) {
      let wK = 90;
      for (const iK of KK) wK = 31 * wK + iK & 255;
      return wK
    }
    const vK = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      sK = BigInt(vK.length);

    function jK(KK, wK) {
      let iK = 0n;
      for (const aK of KK) {
        const KK = vK.indexOf(aK);
        if (KK < 0) return null;
        iK = iK * sK + BigInt(KK)
      }
      if (iK >> BigInt(8 * wK) !== 0n) return null;
      const pK = [];
      for (let aK = 0; aK < wK; aK++) pK.unshift(Number(0xffn & iK)), iK >>= 8n;
      return pK
    }

    function tK(KK) {
      let wK = "shapes" === KK.style ? 1 : 0;
      AK.forEach(((iK, pK) => {
        KK[iK] && (wK |= 1 << pK + 1)
      }));
      const iK = [wK];
      for (const aK of VK) {
        const wK = (0, pK.j)(aK, KK[aK]);
        iK.push(wK >> 16 & 255, wK >> 8 & 255, 255 & wK)
      }
      for (const aK of XK) {
        const {
          min: wK,
          step: AK
        } = pK.c[aK];
        iK.push(Math.round(((0, pK.j)(aK, KK[aK]) - wK) / AK))
      }
      return iK.push(UK(iK)), aK + function(KK, wK) {
        let iK = 0n;
        for (const aK of KK) iK = iK << 8n | BigInt(aK);
        let pK = "";
        for (let aK = 0; aK < wK; aK++) pK = vK[Number(iK % sK)] + pK, iK /= sK;
        return pK
      }(iK, QK)
    }

    function RK(KK) {
      for (const wK of KK.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${QK}})`, "gi"))) {
        const KK = cK(jK(wK[1], rK));
        if (KK) return KK
      }
      return null
    }

    function cK(KK) {
      if (!KK || KK.length !== rK || UK(KK.slice(0, -1)) !== KK[KK.length - 1]) return null;
      const wK = KK[0],
        iK = {
          ...pK.f,
          style: 1 & wK ? "shapes" : "classic"
        };
      AK.forEach(((KK, pK) => {
        iK[KK] = 0 !== (wK & 1 << pK + 1)
      }));
      let aK = 1;
      for (const pK of VK) iK[pK] = KK[aK] << 16 | KK[aK + 1] << 8 | KK[aK + 2], aK += 3;
      for (const AK of XK) {
        const {
          min: wK,
          step: XK
        } = pK.c[AK];
        iK[AK] = (0, pK.j)(AK, wK + KK[aK] * XK), aK++
      }
      return iK
    }
  },
  39720: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK,
      f: () => aK,
      j: () => AK,
      m: () => QK,
      n: () => rK,
      r: () => WK,
      t: () => VK,
      w: () => XK
    });
    const pK = {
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
      aK = Object.freeze({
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

    function AK(KK, wK) {
      var iK;
      const {
        min: AK,
        max: XK,
        step: VK
      } = pK[KK];
      if (!Number.isFinite(wK)) return aK[KK];
      const rK = (null !== (iK = String(VK).split(".")[1]) && void 0 !== iK ? iK : "").length,
        QK = Number((Math.round(wK / VK) * VK).toFixed(rK));
      return Math.min(XK, Math.max(AK, QK))
    }

    function XK(KK, wK, iK) {
      const pK = "number" === typeof iK ? AK(wK, iK) : iK;
      return {
        ...KK,
        [wK]: pK
      }
    }

    function VK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(aK).every((pK => iK.includes(pK) || KK[pK] === wK[pK]))
    }

    function rK(KK) {
      return VK(KK, aK)
    }

    function QK(KK) {
      return `#${KK.toString(16).padStart(6,"0")}`
    }

    function WK(KK) {
      const wK = /^#?([0-9a-f]{6})$/i.exec(KK.trim());
      return wK ? parseInt(wK[1], 16) : null
    }
  },
  39744: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      e: () => UK,
      i: () => vK,
      j: () => sK
    });
    var pK = iK(59),
      aK = iK(36),
      AK = iK(39736),
      XK = iK(39720);
    const VK = "crosshairCode";
    let rK = null;
    const QK = new Set;

    function WK() {
      if (null === rK) {
        var KK;
        const wK = aK.f.getItem(VK);
        rK = null !== (KK = "string" === typeof wK ? (0, AK.e)(wK) : null) && void 0 !== KK ? KK : XK.f
      }
      return rK
    }

    function UK(KK) {
      rK = KK, (0, XK.n)(KK) ? aK.f.removeItem(VK) : aK.f.setItem(VK, (0, AK.f)(KK));
      for (const wK of QK) wK()
    }

    function vK(KK) {
      return QK.add(KK), () => {
        QK.delete(KK)
      }
    }

    function sK() {
      const [KK, wK] = (0, pK.useState)(WK);
      return (0, pK.useEffect)((() => {
        const KK = () => {
          wK(WK())
        };
        return KK(), vK(KK)
      }), []), KK
    }
  },
  39686: (KK, wK, iK) => {
    function pK(KK, wK) {
      return wK || "hotbar" !== KK
    }

    function aK(KK, wK) {
      const iK = KK.hudInfoPosition;
      return null !== iK && pK(iK, wK) ? iK : "bottomLeft"
    }
    iK.d(wK, {
      d: () => pK,
      h: () => aK
    })
  },
  39588: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => VK,
      j: () => AK,
      n: () => rK
    });
    var pK = iK(59),
      aK = iK(78);
    const AK = (0, pK.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      XK = (0, pK.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function VK(KK) {
      let {
        children: wK
      } = KK;
      const iK = (0, pK.useContext)(AK).page;
      return null === iK ? null : (0, aK.createPortal)(wK, iK)
    }

    function rK(KK) {
      const wK = (0, pK.useContext)(XK);
      (0, pK.useLayoutEffect)((() => {
        if (KK) return wK((KK => KK + 1)), () => {
          wK((KK => KK - 1))
        }
      }), [KK, wK])
    }
  },
  39602: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK
    });
    var pK = iK(1884),
      aK = iK(1368);

    function AK(KK) {
      let {
        icon: wK
      } = KK;
      return "string" === typeof wK ? (0, aK.jsx)(pK.b, {
        name: wK
      }) : (0, aK.jsx)(wK, {})
    }
  },
  11284: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => UK
    });
    var pK = iK(59);
    const aK = "data-tab-swipe-ignore",
      AK = {
        [aK]: ""
      },
      XK = 60,
      VK = 2.5,
      rK = 700,
      QK = 24,
      WK = `input, textarea, select, [contenteditable], [${aK}]`;

    function UK(KK, wK, iK) {
      const aK = (0, pK.useRef)(iK);
      aK.current = iK, (0, pK.useEffect)((() => {
        const iK = KK.current;
        if (!wK || null === iK) return;
        let pK = null;
        const AK = KK => {
            pK = null;
            const wK = KK.touches[0];
            1 !== KK.touches.length || !(KK.target instanceof Element) || wK.clientX < QK || wK.clientX > window.innerWidth - QK || null !== KK.target.closest(WK) || (pK = {
              x: wK.clientX,
              y: wK.clientY,
              time: KK.timeStamp,
              target: KK.target
            })
          },
          UK = KK => {
            const wK = pK;
            if (pK = null, null === wK || KK.touches.length > 0 || KK.timeStamp - wK.time > rK) return;
            const AK = KK.changedTouches[0],
              QK = AK.clientX - wK.x,
              WK = AK.clientY - wK.y;
            Math.abs(QK) >= XK && Math.abs(QK) >= VK * Math.abs(WK) && ! function(KK, wK) {
              for (let iK = KK; null !== iK && iK !== wK; iK = iK.parentElement)
                if (iK.scrollWidth > iK.clientWidth + 1) {
                  const KK = getComputedStyle(iK).overflowX;
                  if ("auto" === KK || "scroll" === KK) return !0
                } return !1
            }(wK.target, iK) && aK.current(QK < 0 ? 1 : -1)
          },
          vK = () => {
            pK = null
          };
        return iK.addEventListener("touchstart", AK, {
          passive: !0
        }), iK.addEventListener("touchend", UK, {
          passive: !0
        }), iK.addEventListener("touchcancel", vK, {
          passive: !0
        }), () => {
          iK.removeEventListener("touchstart", AK), iK.removeEventListener("touchend", UK), iK.removeEventListener("touchcancel", vK)
        }
      }), [KK, wK])
    }
  },
  39672: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      f: () => pK
    });
    const pK = "image/jpeg",
      aK = "jpg"
  },
  39677: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      g: () => QK,
      h: () => WK
    });
    var pK = iK(2380),
      aK = iK(6843),
      AK = iK(96),
      XK = iK(2480),
      VK = iK(39672);

    function rK() {
      return !(0, AK.isMobileApp)() || pK.appBridge.supports("photos")
    }
    async function QK(KK) {
      var wK, iK;
      if ((0, AK.isMobileApp)()) {
        const {
          saved: wK
        } = await pK.appBridge.request("photos.save", {
          data: await (0, aK.f)(KK),
          mimeType: VK.f
        });
        return wK ? "saved" : "denied"
      }
      return (0, AK.isIOS)() && null !== (wK = (iK = navigator).canShare) && void 0 !== wK && wK.call(iK, {
        files: [KK]
      }) ? WK(KK) : ((0, XK.d)(KK, KK.name), "saved")
    }
    async function WK(KK) {
      try {
        return await navigator.share({
          files: [KK]
        }), "shared"
      } catch (wK) {
        if (wK instanceof DOMException && "AbortError" === wK.name) return "VK";
        if (wK instanceof DOMException && "NotAllowedError" === wK.name) return "needsTap";
        throw wK
      }
    }
  },
  39664: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => jK,
      d: () => tK,
      g: () => RK,
      j: () => cK
    });
    var pK = iK(26),
      aK = iK(39616),
      AK = iK(2190),
      XK = iK(13849);
    const VK = 64,
      rK = 8;
    async function QK(KK) {
      try {
        const wK = await createImageBitmap(KK, {
          resizeWidth: VK,
          resizeHeight: VK,
          resizeQuality: "high"
        });
        try {
          const KK = document.createElement("canvas");
          KK.width = VK, KK.height = VK;
          const iK = KK.getContext("2d", {
            willReadFrequently: !0
          });
          return iK.drawImage(wK, 0, 0, VK, VK),
            function(KK) {
              for (let wK = 0; wK < KK.length; wK += 4)
                if (KK[wK] > rK || KK[wK + 1] > rK || KK[wK + 2] > rK) return !1;
              return !0
            }(iK.getImageData(0, 0, VK, VK).data)
        } finally {
          wK.close()
        }
      } catch (wK) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", wK), !1
      }
    }
    var WK = iK(39672);
    const UK = 8294400,
      vK = .92,
      sK = 3;
    class jK extends Error {
      constructor(KK) {
        super(`The photo came out blank ${KK} times`), this.name = "BlankPhotoError"
      }
    }

    function tK() {
      (0, AK.g)(), pK.e.set({
        screenshotMode: !0
      })
    }

    function RK() {
      pK.e.set({
        screenshotMode: !1
      })
    }
    async function cK() {
      const KK = performance.now(),
        wK = await async function(KK, wK) {
          let iK = 0;
          for (; iK < sK;) {
            let aK;
            try {
              aK = await KK()
            } catch (pK) {
              if (0 === iK) throw pK;
              return {
                outcome: "failed",
                error: pK,
                blanks: iK
              }
            }
            if (!await wK(aK)) return {
              outcome: "saved",
              blob: aK,
              blanks: iK
            };
            iK++
          }
          return {
            outcome: "refused",
            blanks: iK
          }
        }((async () => {
          const {
            width: KK,
            height: wK,
            scale: iK
          } = function(KK, wK, iK) {
            const pK = Math.max(1, KK),
              aK = Math.max(1, wK),
              AK = Math.min(Math.max(1, iK), Math.sqrt(UK / (pK * aK)));
            return {
              width: Math.round(pK * AK),
              height: Math.round(aK * AK),
              scale: AK
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await aK.devTools.capturePhoto(KK, wK, {
            scale: iK,
            type: WK.f,
            quality: vK
          })).blob
        }), QK);
      if (wK.blanks > 0) {
        const pK = (0, XK.c)();
        iK.e(355).then((() => iK(45050))).then((iK => {
          let {
            reportBlankPhoto: aK
          } = iK;
          aK(wK.blanks, wK.outcome, KK, pK)
        })).catch((KK => {
          console.warn("Screenshot mode: couldn't report a blank photo", KK)
        }))
      }
      switch (wK.outcome) {
        case "saved":
          return new File([wK.blob], function(KK) {
            const wK = KK => String(KK).padStart(2, "0"),
              iK = `${KK.getFullYear()}${wK(KK.getMonth()+1)}${wK(KK.getDate())}`,
              pK = `${wK(KK.getHours())}${wK(KK.getMinutes())}${wK(KK.getSeconds())}`;
            return `bloxd-${iK}-${pK}.${WK.e}`
          }(new Date), {
            type: WK.f
          });
        case "refused":
          throw new jK(wK.blanks);
        case "failed":
          throw wK.error
      }
    }
  },
  39816: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => AK,
      j: () => aK,
      n: () => rK,
      p: () => XK
    });
    var pK = iK(430);

    function aK(KK, wK) {
      return !(0, pK.K)(wK) && !(0, pK.K)(KK) && wK in KK
    }

    function AK(KK, wK, iK) {
      var aK, AK;
      return (isNaN(iK) || (0, pK.K)(wK.currency) || !(0, pK.K)(KK) && wK.currency in KK && iK <= KK[wK.currency].amount) && (null === (aK = wK.canBuy) || void 0 === aK || aK) && !(null !== (AK = wK.hidden) && void 0 !== AK && AK)
    }

    function XK(KK) {
      return KK ? Object.keys(KK).sort(((wK, iK) => {
        var pK, aK, AK, XK;
        const VK = (null !== (pK = null === (aK = KK[iK]) || void 0 === aK ? void 0 : aK.sortPriority) && void 0 !== pK ? pK : 0) - (null !== (AK = null === (XK = KK[wK]) || void 0 === XK ? void 0 : XK.sortPriority) && void 0 !== AK ? AK : 0);
        return 0 !== VK ? VK : wK.localeCompare(iK)
      })) : []
    }
    const VK = 3e3,
      rK = "openShopOnCategory"
  },
  40007: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      f: () => VK
    });
    var pK = iK(59),
      aK = iK(8362),
      AK = iK(96),
      XK = iK(2796);

    function VK(KK, wK, iK, XK) {
      (0, pK.useEffect)((() => {
        var pK;
        const VK = (0, aK.d)();
        if (!wK || null === VK || (0, AK.isMobileApp)()) return;
        const rK = null === (pK = KK.current) || void 0 === pK ? void 0 : pK.querySelector(iK);
        return rK ? VK(rK, XK) : void 0
      }), [KK, wK, iK, XK])
    }

    function rK(KK) {
      const wK = (0, pK.useRef)(null);
      return VK(wK, KK, ".InvenBody", (0, XK.h)("inventory", (KK => null !== KK.chest)) ? "chest" : "inventory"), wK
    }
  },
  13673: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => pK
    });
    const pK = "controllerOpenKeyboard",
      aK = "controllerKeyboardVisible"
  },
  13793: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK,
      f: () => qK,
      j: () => YK,
      n: () => uK,
      p: () => gK,
      t: () => IK
    });
    var pK = iK(146),
      aK = iK(59),
      AK = iK(1966),
      XK = iK(1496),
      VK = iK(29),
      rK = iK(36),
      QK = iK(13785);
    const WK = "quickChatPhrases",
      UK = "quickChatCustomPhrasesChanged",
      vK = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      sK = KK => {
        if ("string" !== typeof KK) return null;
        const wK = KK.trim().slice(0, pK.tc).trim();
        return "" === wK || wK.startsWith("/") ? null : wK
      },
      jK = KK => {
        const wK = {};
        if (!Array.isArray(KK)) return wK;
        for (const iK of KK) {
          if (!Array.isArray(iK)) continue;
          const KK = QK.i.find((KK => vK[KK] === iK[0])),
            pK = sK(iK[1]);
          void 0 !== KK && null !== pK && (wK[KK] = pK)
        }
        return wK
      };
    let tK = jK(rK.f.getItem(WK));
    const RK = () => {
      tK = jK(rK.f.getItem(WK))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (KK => {
      KK.key !== rK.f.userKeyToStorageKey(WK) && null !== KK.key || (RK(), VK.m.OU(UK, tK))
    }));
    const cK = () => tK,
      PK = KK => {
        tK = KK;
        const wK = (KK => QK.i.flatMap((wK => {
          const iK = KK[wK];
          return void 0 === iK ? [] : [
            [vK[wK], iK]
          ]
        })))(KK);
        0 === wK.length ? rK.f.removeItem(WK) : rK.f.setItem(WK, wK), VK.m.OU(UK, KK)
      },
      uK = (KK, wK, iK) => {
        const pK = sK(wK),
          aK = {
            ...tK
          };
        null === pK || pK === iK ? delete aK[KK] : aK[KK] = pK, aK[KK] !== tK[KK] && PK(aK)
      },
      YK = KK => {
        if (void 0 !== tK[KK]) {
          const wK = {
            ...tK
          };
          delete wK[KK], PK(wK)
        }
      },
      qK = () => {
        Object.keys(tK).length > 0 && PK({})
      },
      gK = () => (0, AK.i)(UK, tK),
      IK = () => {
        const {
          t: KK
        } = (0, XK.C)(), wK = gK();
        return (0, aK.useMemo)((() => QK.i.map((iK => {
          var pK;
          return null !== (pK = wK[iK]) && void 0 !== pK ? pK : KK(iK)
        }))), [KK, wK])
      }
  },
  13785: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => pK,
      m: () => aK
    });
    const pK = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const aK = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(KK) {
          return !(KK - this.lastSendMs < 2e3) && (this.lastSendMs = KK, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      AK = (KK, wK, iK) => {
        if (!KK.startsWith("/")) return [];
        const pK = [];
        for (let aK = wK.length - 1; aK >= 0 && pK.length < iK; aK--) {
          const iK = wK[aK].trim();
          iK.startsWith(KK) && iK !== KK && !pK.includes(iK) && pK.push(iK)
        }
        return pK
      }
  },
  13881: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(26),
      aK = iK(3174),
      AK = iK(1854),
      XK = iK(1904),
      VK = iK(7368);
    const rK = async () => {
      if ((0, XK.p)()) {
        if (!0 !== await AK.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== pK.e.get("gameState")) return
      }
      const KK = await (0, VK.c)();
      "stay" !== KK && "inGame" === pK.e.get("gameState") && ("save" === KK && (0, VK.h)(), (0, aK.i)())
    }
  },
  8362: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      e: () => aK
    });
    let pK = null;

    function aK(KK) {
      pK = KK
    }

    function AK() {
      return pK
    }
  },
  39623: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = new Set(["chunkBorders"])
  },
  39616: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      coreDevTools: () => aK,
      devTools: () => AK
    });
    var pK = iK(1616);
    const aK = {
      tools: iK(39623).e,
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
    const AK = new class {
      constructor() {
        this.host = aK
      }
      setHost(KK) {
        this.host = null !== KK && void 0 !== KK ? KK : aK
      }
      supports(KK) {
        return this.host.tools.has(KK)
      }
      downloadScene(KK, wK) {
        return this.host.downloadScene(KK, wK)
      }
      setAmbientLightIntensity(KK) {
        return this.host.setAmbientLightIntensity(KK)
      }
      capturePhoto(KK, wK, iK) {
        return this.host.capturePhoto(KK, wK, iK)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, pK.ib)((() => {
      AK.setHost(aK)
    }))
  },
  39896: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK,
      f: () => QK
    });
    var pK = iK(2083),
      aK = iK(3794);

    function AK(KK) {
      var wK;
      return {
        ...aK.d.store,
        yaw: aK.d.store.yaw + (null !== (wK = pK.d[KK].previewYaw) && void 0 !== wK ? wK : 0)
      }
    }

    function XK(KK, wK) {
      KK instanceof Promise ? KK.then(wK).catch((KK => {
        console.error("Couldn't open the preview", KK)
      })) : wK(KK)
    }
    class VK {
      constructor(KK) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, XK(KK, (KK => {
          this.closed ? KK.close() : (this.opened = KK, null !== this.size && KK.resize(this.size.width, this.size.height), null !== this.view && KK.show(this.view))
        }))
      }
      show(KK) {
        var wK;
        this.view = KK, null === (wK = this.opened) || void 0 === wK || wK.show(KK)
      }
      resize(KK, wK) {
        var iK;
        this.size = {
          width: KK,
          height: wK
        }, null === (iK = this.opened) || void 0 === iK || iK.resize(KK, wK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    class rK {
      constructor(KK) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(KK).then((KK => KK.ready)), XK(KK, (KK => {
          if (this.closed) KK.close();
          else {
            this.opened = KK, null !== this.size && KK.resize(...this.size);
            for (const [wK, iK] of this.cosmetics) KK.setCosmetic(wK, iK);
            null !== this.armour && KK.setArmour(this.armour), this.still && KK.setStill(!0), this.sceneShown && KK.showScene(!0), this.parked && KK.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.isReady()) && void 0 !== KK && KK
      }
      setCosmetic(KK, wK) {
        var iK;
        this.cosmetics.set(KK, wK), null === (iK = this.opened) || void 0 === iK || iK.setCosmetic(KK, wK)
      }
      setNametag(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setNametag(KK)
      }
      playEmote(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.playEmote(KK)
      }
      setArmour(KK) {
        var wK;
        this.armour = KK, null === (wK = this.opened) || void 0 === wK || wK.setArmour(KK)
      }
      showScene(KK) {
        var wK;
        this.sceneShown = KK, null === (wK = this.opened) || void 0 === wK || wK.showScene(KK)
      }
      setParked(KK) {
        var wK;
        this.parked = KK, null === (wK = this.opened) || void 0 === wK || wK.setParked(KK)
      }
      setStill(KK) {
        var wK;
        this.still = KK, null === (wK = this.opened) || void 0 === wK || wK.setStill(KK)
      }
      setOrbit(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setOrbit(KK)
      }
      resetCamera() {
        var KK;
        null === (KK = this.opened) || void 0 === KK || KK.resetCamera()
      }
      setZoom(KK) {
        var wK;
        null === (wK = this.opened) || void 0 === wK || wK.setZoom(KK)
      }
      async untilDrawn(KK) {
        var wK;
        await this.ready, await (null === (wK = this.opened) || void 0 === wK ? void 0 : wK.untilDrawn(KK))
      }
      async untilShown() {
        var KK, wK;
        await this.ready, await (null === (KK = this.opened) || void 0 === KK || null === (wK = KK.untilShown) || void 0 === wK ? void 0 : wK.call(KK))
      }
      lastShown() {
        var KK, wK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK ? void 0 : wK.lastShown()) && void 0 !== KK ? KK : null
      }
      drawWaitState() {
        var KK, wK, iK;
        return null === this.opened ? {
          opened: "false"
        } : null !== (KK = null === (wK = (iK = this.opened).drawWaitState) || void 0 === wK ? void 0 : wK.call(iK)) && void 0 !== KK ? KK : {}
      }
      cantDraw() {
        var KK, wK, iK;
        return null !== (KK = null === (wK = this.opened) || void 0 === wK || null === (iK = wK.cantDraw) || void 0 === iK ? void 0 : iK.call(wK)) && void 0 !== KK && KK
      }
      resize() {
        for (var KK, wK = arguments.length, iK = new Array(wK), pK = 0; pK < wK; pK++) iK[pK] = arguments[pK];
        this.size = iK, null === (KK = this.opened) || void 0 === KK || KK.resize(...iK)
      }
      close() {
        var KK;
        this.closed = !0, null === (KK = this.opened) || void 0 === KK || KK.close(), this.opened = null
      }
    }
    const QK = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(KK) {
        this.host = KK
      }
      setDefaultHost(KK) {
        this.makeDefault = KK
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
      openMob(KK) {
        return new VK(this.current().openMob(KK))
      }
      openPet(KK) {
        return new VK(this.current().openPet(KK))
      }
      openMobLineup(KK) {
        return new VK(this.current().openMobLineup(KK))
      }
      client() {
        return this.current().client
      }
      openCharacter(KK, wK) {
        return new rK(this.current().openCharacter(KK, wK))
      }
    }
  },
  39887: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK.d,
      d: () => AK,
      g: () => pK.f
    });
    var pK = iK(39896);
    class aK {
      constructor() {
        this.client = "wasm"
      }
      open(KK) {
        return iK.e(234).then((() => iK(13959))).then((KK => KK.loadWasmPreviews())).then((() => {
          const wK = pK.f.hostNow();
          if (wK === this) throw new Error("the wasm client's previews set no host");
          return KK(wK)
        }))
      }
      openMob(KK) {
        return this.open((wK => wK.openMob(KK)))
      }
      openPet(KK) {
        return this.open((wK => wK.openPet(KK)))
      }
      openMobLineup(KK) {
        return this.open((wK => wK.openMobLineup(KK)))
      }
      openCharacter(KK, wK) {
        return this.open((iK => iK.openCharacter(KK, wK)))
      }
    }

    function AK(KK) {
      return pK.f.openMobLineup(KK)
    }
    pK.f.setDefaultHost((() => new aK))
  },
  39809: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      c: () => AK
    });
    const pK = new Map;

    function aK(KK) {
      var wK;
      return null === KK ? null : null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : null
    }

    function AK(KK, wK) {
      return pK.set(KK, wK), () => {
        pK.get(KK) === wK && pK.delete(KK)
      }
    }
  },
  13919: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => rK
    });
    var pK = iK(26),
      aK = iK(1787),
      AK = iK(96);
    const XK = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function VK() {
      return (0, AK.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rK = new class {
      constructor(KK) {
        this.deps = KK, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(KK, wK) {
        var iK;
        if (!this.deps.enabled()) return;
        const pK = XK[KK],
          aK = null !== wK && void 0 !== wK ? wK : pK.pattern;
        if (null === aK) return void console.warn("No vibration pattern for", KK);
        const AK = this.deps.now();
        AK - this.lastAnyAt < 40 && pK.priority < this.playingPriority || AK - (null !== (iK = this.lastAt.get(KK)) && void 0 !== iK ? iK : -1 / 0) < pK.minGapMs || AK < this.playingUntil && pK.priority < this.playingPriority || (this.lastAt.set(KK, AK), this.lastAnyAt = AK, this.playingUntil = AK + aK.reduce(((KK, wK) => KK + wK), 0), this.playingPriority = pK.priority, this.deps.vibrate(aK))
      }
    }({
      vibrate: KK => {
        navigator.vibrate([...KK])
      },
      now: () => performance.now(),
      enabled: () => VK() && pK.e.get("isTouchScreen") && pK.e.get("clientEscMenuOptions").vibration && !(0, aK.f)()
    })
  },
  8895: (KK, wK, iK) => {
    function pK(KK, wK) {
      return XK(KK, wK)
    }

    function aK(KK, wK) {
      return XK(AK(KK), AK(wK))
    }

    function AK(KK) {
      var wK, iK, pK, aK, AK;
      return {
        textureOverrides: null !== (wK = KK.textureOverrides) && void 0 !== wK ? wK : {},
        modelOverrides: null !== (iK = KK.modelOverrides) && void 0 !== iK ? iK : {},
        skyBoxes: null !== (pK = KK.skyBoxes) && void 0 !== pK ? pK : {},
        customCss: null !== (aK = KK.customCss) && void 0 !== aK ? aK : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AK = KK.animations) && void 0 !== AK ? AK : {}
      }
    }

    function XK(KK, wK) {
      if (KK === wK) return !0;
      if ("object" !== typeof KK || "object" !== typeof wK || null === KK || null === wK || Array.isArray(KK) !== Array.isArray(wK)) return !1;
      const iK = KK,
        pK = wK,
        aK = Object.keys(iK);
      return aK.length === Object.keys(pK).length && aK.every((KK => Object.prototype.hasOwnProperty.call(pK, KK) && XK(iK[KK], pK[KK])))
    }
    iK.d(wK, {
      b: () => aK,
      d: () => pK
    })
  },
  8888: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => VK
    });
    var pK = iK(3196),
      aK = iK(8895);
    let AK = null;

    function XK(KK) {
      AK = {
        pack: KK.metaData.id === pK.d ? null : KK
      }
    }

    function VK(KK) {
      return !(null === AK || !(0, aK.d)(AK.pack, KK)) && (AK = null, !0)
    }
  },
  13782: (KK, wK, iK) => {
    function pK(KK, wK) {
      return !KK.hidden && (wK || !KK.isRewardedAd)
    }

    function aK(KK) {
      return "object" === typeof KK ? KK.option : KK
    }

    function AK(KK, wK) {
      var iK;
      if ("dropdown" === (null === (iK = KK.userInput) || void 0 === iK ? void 0 : iK.type) && "object" === typeof KK.userInput.dropdownOptions[0]) {
        for (const iK of KK.userInput.dropdownOptions)
          if (aK(iK) === wK) return "object" === typeof iK ? iK.cost : KK.cost;
        console.error("Didn't find matching option for dropdown item. Item:", KK, "input:", wK)
      }
      return KK.cost
    }

    function XK(KK, wK, iK) {
      var pK;
      const aK = null !== (pK = iK.excludedPlayers) && void 0 !== pK ? pK : [wK];
      return KK.filter((KK => !aK.includes(KK)))
    }
    iK.d(wK, {
      b: () => AK,
      c: () => aK,
      e: () => XK,
      g: () => pK
    })
  },
  39829: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      g: () => aK
    });
    const pK = "bedwarsQuickBuy",
      aK = ["damage", "protection", "generator"]
  },
  39733: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);