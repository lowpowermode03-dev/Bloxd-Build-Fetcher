export const id = 106;
export const ids = [106, 284, 285];
export const modules = {
  39800: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      g: () => pZ,
      i: () => yZ,
      j: () => GZ
    });
    var aZ = QZ(167),
      sZ = QZ(39803);

    function GZ(ZZ) {
      return Object.entries(ZZ).sort(((ZZ, fZ) => fZ[1] - ZZ[1]))
    }

    function pZ(ZZ, fZ) {
      var QZ, aZ;
      return null !== (QZ = null === fZ || void 0 === fZ || null === (aZ = fZ[ZZ]) || void 0 === aZ ? void 0 : aZ.icon) && void 0 !== QZ ? QZ : `${ZZ} Enchantment`
    }

    function yZ(ZZ, fZ) {
      var QZ;
      return `${ZZ}\xa0${null!==(QZ=(0,aZ.E)(fZ))&&void 0!==QZ?QZ:fZ}`
    }

    function rZ(ZZ, fZ, QZ) {
      const rZ = GZ(fZ),
        NZ = (0, aZ.qb)(ZZ);
      NZ.push(ZZ ? "\n\n" : "\n");
      for (const [aZ, sZ] of rZ) NZ.push({
        icon: pZ(aZ, QZ),
        style: {
          fontSize: "1.5rem"
        }
      }), NZ.push({
        str: `${yZ(aZ,sZ)}\n`
      });
      NZ.push({
        str: "\n"
      });
      for (const [aZ, GZ] of rZ) {
        var gZ, IZ;
        const ZZ = pZ(aZ, QZ),
          fZ = null !== (gZ = null === QZ || void 0 === QZ || null === (IZ = QZ[aZ]) || void 0 === IZ ? void 0 : IZ.description) && void 0 !== gZ ? gZ : (0, sZ.g)(aZ);
        NZ.push({
          icon: ZZ,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), NZ.push({
          str: fZ,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), NZ.push({
          str: "\n"
        })
      }
      return NZ
    }
  },
  39868: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => hZ,
      b: () => uZ,
      f: () => IZ,
      j: () => CZ,
      m: () => gZ,
      n: () => zZ,
      p: () => vZ,
      s: () => KZ,
      w: () => qZ
    });
    var aZ = QZ(461),
      sZ = QZ(764),
      GZ = QZ(3348),
      pZ = QZ(5389),
      yZ = QZ(39872),
      rZ = QZ(6883);
    const NZ = 420,
      gZ = 200,
      IZ = .146,
      CZ = 16;

    function KZ(ZZ, fZ) {
      const QZ = (ZZ - 2 * CZ) / rZ.d,
        aZ = Math.floor(Math.min(fZ, NZ, QZ));
      return aZ >= gZ ? aZ : 0
    }

    function vZ(ZZ, fZ) {
      const QZ = ZZ.slice(-aZ.b.length),
        sZ = new Uint32Array(aZ.b.length);
      for (let pZ = 0; pZ < aZ.b.length; pZ++) {
        var GZ;
        const ZZ = null !== (GZ = QZ[pZ]) && void 0 !== GZ ? GZ : null,
          aZ = null === ZZ ? void 0 : fZ(ZZ.name);
        void 0 !== aZ && (sZ[pZ] = aZ | oZ(ZZ) << 16)
      }
      return sZ
    }
    const uZ = 15;

    function qZ(ZZ, fZ, QZ) {
      return QZ || !ZZ && !fZ ? "still" : ZZ && fZ ? "glint_animated" : ZZ ? "glint" : "animated"
    }

    function zZ(ZZ) {
      return ZZ.some((ZZ => ZZ >>> 16 > 0))
    }

    function hZ(ZZ) {
      const fZ = void 0 !== ZZ.pet && null !== (0, yZ.i)(ZZ.pet),
        QZ = void 0 !== ZZ.aura && null !== (0, yZ.f)(ZZ.aura);
      return !(!fZ && !QZ) || sZ.p.some((fZ => {
        var QZ, aZ;
        const sZ = ZZ[fZ],
          yZ = void 0 === sZ || null === (QZ = (0, GZ.i)(fZ, sZ)) || void 0 === QZ ? void 0 : QZ.attachments;
        return null !== (aZ = null === yZ || void 0 === yZ ? void 0 : yZ.some((ZZ => {
          var fZ;
          return void 0 !== ZZ.animation || void 0 !== (0, pZ.c)(null !== (fZ = ZZ.texture) && void 0 !== fZ ? fZ : ZZ.modelGlb)
        }))) && void 0 !== aZ && aZ
      }))
    }

    function oZ(ZZ) {
      var fZ, QZ;
      const aZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.attributes) || void 0 === fZ || null === (QZ = fZ.customAttributes) || void 0 === QZ ? void 0 : QZ.enchantmentTier,
        sZ = "string" === typeof aZ ? /^Tier ([1-5])$/.exec(aZ) : null;
      return null === sZ ? 0 : Number(sZ[1])
    }
  },
  39809: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => vZ,
      d: () => bZ,
      h: () => JZ,
      l: () => IZ,
      m: () => CZ,
      n: () => cZ,
      p: () => uZ,
      r: () => zZ,
      s: () => nZ,
      v: () => KZ,
      x: () => qZ
    });
    var aZ = QZ(461),
      sZ = QZ(481),
      GZ = QZ(472),
      pZ = QZ(167),
      yZ = QZ(3974),
      rZ = QZ(39818),
      NZ = QZ(5046),
      gZ = QZ(39800);

    function IZ(ZZ, fZ) {
      var QZ;
      let {
        player: aZ,
        chestOrCreative: sZ
      } = ZZ;
      var GZ;
      return fZ < aZ.length ? null !== (GZ = aZ[fZ]) && void 0 !== GZ ? GZ : null : null !== (QZ = sZ[fZ - aZ.length]) && void 0 !== QZ ? QZ : null
    }

    function CZ(ZZ, fZ) {
      return ZZ.creative && !ZZ.chest && fZ >= ZZ.player.length
    }

    function KZ(ZZ, fZ) {
      var QZ, sZ;
      const GZ = ZZ.player.length;
      if (fZ >= GZ || !ZZ.chest) return [0, GZ - aZ.b.length];
      const [pZ, yZ] = null !== (QZ = null === (sZ = (0, rZ.c)(ZZ.chest.type)) || void 0 === sZ ? void 0 : sZ.quickMoveRange) && void 0 !== QZ ? QZ : [0, ZZ.chest.numSlots];
      return [GZ + pZ, GZ + yZ]
    }

    function vZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.amount) && void 0 !== fZ ? fZ : 0
    }

    function uZ(ZZ) {
      return 0 === ZZ.button || void 0 === ZZ.button
    }

    function qZ(ZZ) {
      return !!ZZ.shiftKey
    }

    function zZ(ZZ) {
      return "touches" in ZZ || "touch" === ZZ.pointerType || "pen" === ZZ.pointerType
    }
    const hZ = new Set,
      oZ = 50;

    function nZ(ZZ, fZ) {
      var QZ;
      const aZ = null === (QZ = ZZ[fZ]) || void 0 === QZ ? void 0 : QZ.displayName;
      return (0, GZ.I)(aZ) ? "string" !== typeof fZ ? "" : (!hZ.has(fZ) && hZ.size < oZ && (hZ.add(fZ), console.warn(`No item called "${fZ}", so its hover shows the name as given`)), fZ) : aZ
    }

    function JZ(ZZ, fZ, QZ) {
      var aZ, rZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, JZ, cZ, bZ;
      const AZ = ZZ.attributes,
        WZ = null !== (aZ = null === (rZ = fZ[ZZ.name]) || void 0 === rZ ? void 0 : rZ.rootName) && void 0 !== aZ ? aZ : ZZ.name,
        SZ = null !== (IZ = null !== (CZ = AZ.customDisplayName) && void 0 !== CZ ? CZ : null === (KZ = fZ[ZZ.name]) || void 0 === KZ ? void 0 : KZ.displayName) && void 0 !== IZ ? IZ : nZ(fZ, WZ);
      let LZ = SZ;
      const eZ = null === (vZ = AZ.customAttributes) || void 0 === vZ ? void 0 : vZ.enchantmentTier;
      eZ && (LZ = (0, pZ.qb)(SZ, {
        colour: pZ.ib[eZ]
      }));
      const MZ = null !== (uZ = null !== (qZ = null !== (zZ = function(ZZ, fZ) {
        var QZ;
        if (void 0 === ZZ || null !== (QZ = fZ.customAttributes) && void 0 !== QZ && QZ.author) return ZZ;
        const aZ = (0, sZ.Bc)(ZZ);
        return aZ.every((ZZ => "string" === typeof ZZ)) ? ZZ : aZ.map((ZZ => "string" === typeof ZZ ? ZZ : {
          icon: ZZ.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(AZ.customDescription, AZ)) && void 0 !== zZ ? zZ : null === (hZ = fZ[ZZ.name]) || void 0 === hZ ? void 0 : hZ.description) && void 0 !== qZ ? qZ : null === (oZ = fZ[WZ]) || void 0 === oZ ? void 0 : oZ.description) && void 0 !== uZ ? uZ : "";
      let XZ = MZ;
      if (null !== (JZ = AZ.customAttributes) && void 0 !== JZ && JZ.enchantments) XZ = (0, gZ.e)(MZ, AZ.customAttributes.enchantments, AZ.customAttributes.enchantmentData);
      else if (QZ[WZ]) XZ = (0, pZ.qb)(MZ), XZ.push({
        str: "\n"
      }), XZ.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (cZ = AZ.customAttributes) && void 0 !== cZ && cZ.mobSettings) {
        var dZ, EZ;
        const ZZ = AZ.customAttributes.mobSettings;
        var tZ, iZ;
        if (XZ = [], (0, GZ.I)(AZ.customAttributes.health) || (XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), XZ.push({
            str: " "
          }), XZ.push({
            str: AZ.customAttributes.health.toString()
          }), (0, GZ.I)(ZZ.maxHealth) || (XZ.push({
            str: "/"
          }), XZ.push({
            str: ZZ.maxHealth.toString()
          }))), !(0, GZ.I)(ZZ.attackDamage) && ZZ.attackDamage > 0 && (XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), XZ.push({
            str: " "
          }), XZ.push({
            str: ZZ.attackDamage.toString()
          })), !(0, GZ.I)(ZZ.secondaryAttackDamage) && ZZ.secondaryAttackDamage > 0 && (XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), XZ.push({
            str: " "
          }), XZ.push({
            str: ZZ.secondaryAttackDamage.toString()
          })), (0, GZ.I)(ZZ.baseRunningSpeed) || (XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), XZ.push({
            str: " "
          }), XZ.push({
            str: ZZ.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ZZ.metaInfo) XZ.push({
          str: "\n"
        }), XZ.push({
          str: {
            translationKey: "general:has"
          }
        }), XZ.push({
          str: " "
        }), XZ.push({
          icon: null !== (tZ = null === (iZ = ZZ.tameInfo) || void 0 === iZ ? void 0 : iZ.saddleItemName) && void 0 !== tZ ? tZ : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (XZ.push({
            str: "\n"
          }), XZ.push({
            str: "\n"
          }), ZZ.petInfo && null !== (dZ = ZZ.tameInfo) && void 0 !== dZ && dZ.supportsFriendship) {
          const fZ = yZ.c.getIconsFromFriendshipPoints(ZZ.petInfo.friendshipPoints);
          for (const ZZ of fZ) XZ.push({
            icon: ZZ,
            style: {
              fontSize: "1.5em"
            }
          });
          XZ.push({
            str: "\n"
          });
          const QZ = yZ.c.getMobHungerLevel(ZZ.petInfo.lastFedAt, (0, NZ.x)());
          for (const ZZ of yZ.c.hungerLevelIcons[QZ]) XZ.push({
            icon: ZZ,
            style: {
              fontSize: "1.5em"
            }
          });
          XZ.push({
            str: " "
          }), XZ.push({
            str: yZ.c.hungerLevelTranslations[QZ],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ZZ.tameInfo && null !== (EZ = ZZ.tameInfo) && void 0 !== EZ && EZ.supportsFriendship) {
          var HZ, PZ;
          let fZ = null !== (HZ = ZZ.tameInfo.likedFoods) && void 0 !== HZ ? HZ : [];
          XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yZ.c.feedTextColours[yZ.c.MobFoodType.Superliked]
            }
          }), XZ.push({
            str: " "
          }), null !== (PZ = ZZ.petInfo) && void 0 !== PZ && PZ.superlikedFoodKnown ? (XZ.push({
            icon: ZZ.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), fZ = fZ.filter((fZ => fZ !== ZZ.petInfo.superlikedFood))) : XZ.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yZ.c.feedTextColours[yZ.c.MobFoodType.Liked]
            }
          }), XZ.push({
            str: " "
          });
          for (const ZZ of fZ) XZ.push({
            icon: ZZ,
            style: {
              fontSize: "1.5em"
            }
          });
          XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yZ.c.feedTextColours[yZ.c.MobFoodType.Neutral]
            }
          }), XZ.push({
            str: " "
          });
          for (const QZ of null !== (UZ = ZZ.tameInfo.neutralFoods) && void 0 !== UZ ? UZ : []) {
            var UZ;
            XZ.push({
              icon: QZ,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          XZ.push({
            str: "\n"
          }), XZ.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: yZ.c.feedTextColours[yZ.c.MobFoodType.Disliked]
            }
          }), XZ.push({
            str: " "
          });
          for (const QZ of null !== (kZ = ZZ.tameInfo.dislikedFoods) && void 0 !== kZ ? kZ : []) {
            var kZ;
            XZ.push({
              icon: QZ,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        XZ.length > 0 ? (XZ.shift(), XZ.unshift(...(0, pZ.qb)(MZ))) : XZ = (0, pZ.qb)(MZ)
      }
      return {
        name: LZ,
        desc: XZ,
        fontStyle: null !== (bZ = AZ.customAttributes) && void 0 !== bZ && bZ.author ? "italic" : "normal"
      }
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      const sZ = IZ(ZZ, QZ),
        GZ = IZ(ZZ, aZ);
      if (!sZ) return !1;
      const pZ = fZ[sZ.name].armourReduction,
        yZ = fZ[GZ.name].armourReduction;
      if (yZ === pZ) {
        var rZ, NZ, gZ, CZ;
        const ZZ = null !== (rZ = null === (NZ = sZ.attributes.customAttributes) || void 0 === NZ ? void 0 : NZ.enchantmentTier) && void 0 !== rZ ? rZ : "Tier 0",
          fZ = null !== (gZ = null === (CZ = GZ.attributes.customAttributes) || void 0 === CZ ? void 0 : CZ.enchantmentTier) && void 0 !== gZ ? gZ : "Tier 0";
        return parseInt(ZZ.replace("Tier ", "")) >= parseInt(fZ.replace("Tier ", ""))
      }
      return pZ > yZ
    }

    function bZ(ZZ) {
      let fZ;
      if ("number" === typeof ZZ) {
        const QZ = document.querySelector(`[data-inven-idx="${ZZ}"]`);
        if (!QZ) return null;
        fZ = QZ.getBoundingClientRect()
      } else fZ = ZZ.getBoundingClientRect();
      return {
        x: fZ.left + fZ.width / 2,
        y: fZ.top + fZ.height / 2
      }
    }
  },
  39692: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => KZ,
      f: () => vZ,
      i: () => uZ
    });
    var aZ = QZ(1581),
      sZ = QZ(74),
      GZ = QZ(39697),
      pZ = QZ(1743),
      yZ = QZ(7453),
      rZ = QZ(4493),
      NZ = QZ(116),
      gZ = QZ(2696),
      IZ = QZ(1923),
      CZ = QZ(1395);

    function KZ(ZZ) {
      let {
        show: fZ,
        onClose: QZ
      } = ZZ;
      const {
        requestedGameNameWithVariation: sZ,
        lobbyName: GZ,
        shownLobbyName: pZ
      } = (0, gZ.i)("connectedGame"), KZ = (0, rZ.b)(sZ, GZ, !1);
      return NZ.featureFlags.canUseInviteLinks && (0, CZ.jsx)(yZ.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: fZ,
        close: QZ,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, CZ.jsxs)(aZ.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, CZ.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, CZ.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, CZ.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === KZ ? (0, CZ.jsx)(IZ.d, {}) : KZ, (0, CZ.jsx)("br", {}), "Lobby Name: ", pZ, (0, CZ.jsx)("br", {}), (0, CZ.jsx)("br", {}), (0, CZ.jsx)("br", {}), (0, CZ.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, CZ.jsx)(vZ, {})]
        })
      })
    }

    function vZ() {
      var ZZ;
      const fZ = null !== (ZZ = uZ(NZ.featureFlags.canUseInviteLinks)) && void 0 !== ZZ ? ZZ : "Loading Link...";
      return NZ.featureFlags.canUseInviteLinks && (0, CZ.jsx)(GZ.d, {
        text: fZ
      })
    }

    function uZ(ZZ) {
      const [fZ, QZ] = (0, sZ.useState)(null);
      return (0, sZ.useEffect)((() => {
        if (!ZZ) return;
        let fZ = !0;
        return (0, pZ.y)().then((ZZ => {
          fZ && QZ(ZZ)
        })).catch((ZZ => {
          console.error("Failed to get invite link:", ZZ)
        })), () => {
          fZ = !1
        }
      }), [ZZ]), fZ
    }
  },
  39628: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => zZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(92),
      yZ = QZ(39633),
      rZ = QZ(39617),
      NZ = QZ(10958),
      gZ = QZ(5697),
      IZ = QZ(5467),
      CZ = QZ(1415),
      KZ = QZ(39635),
      vZ = QZ(1167),
      uZ = QZ(5703),
      qZ = QZ(1395);

    function zZ(ZZ) {
      let {
        tabs: fZ,
        value: QZ,
        onChange: aZ,
        ariaLabel: zZ,
        reselectable: hZ,
        rowRef: oZ,
        swipeable: nZ = !1,
        dropdown: JZ = !1
      } = ZZ;
      const cZ = (0, GZ.useRef)(null),
        bZ = null !== oZ && void 0 !== oZ ? oZ : cZ,
        {
          tabs: AZ,
          body: WZ,
          pageTabs: SZ
        } = (0, GZ.useContext)(rZ.f);
      (0, NZ.h)(WZ, nZ && null !== AZ, (ZZ => {
        const sZ = fZ.findIndex((ZZ => ZZ.value === QZ)),
          GZ = fZ[sZ + ZZ];
        void 0 !== GZ && aZ(GZ.value)
      }));
      const LZ = (0, vZ.o)(CZ.r),
        eZ = fZ.length > 1 && (LZ || JZ || SZ),
        MZ = SZ && fZ.length < 2;
      if ((0, KZ.d)(bZ, {
          attached: null !== AZ && !MZ
        }), (0, GZ.useLayoutEffect)((() => {
          const ZZ = bZ.current,
            fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".SegmentedToggleOptionSelected");
          ZZ && fZ && (0, uZ.c)(ZZ, fZ, "x")
        }), [QZ, AZ, bZ, eZ]), null === AZ || MZ) return null;
      const XZ = fZ.map((ZZ => ({
        value: ZZ.value,
        label: (0, qZ.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ZZ.value,
          children: [(0, qZ.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, qZ.jsx)(yZ.d, {
              icon: ZZ.icon
            })
          }), (0, qZ.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ZZ.label
          })]
        }),
        ariaLabel: ZZ.label
      })));
      return (0, pZ.createPortal)((0, qZ.jsxs)("div", {
        ref: bZ,
        className: sZ()({
          MenuBarTabsDropdown: eZ,
          MenuBarTabs: !eZ
        }),
        children: [eZ && (0, qZ.jsx)(gZ.c, {
          options: XZ,
          value: QZ,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ZZ => {
            aZ(ZZ.value)
          }
        }), !eZ && (0, qZ.jsx)(IZ.d, {
          options: XZ,
          value: QZ,
          padTabs: "2",
          ariaLabel: zZ,
          reselectable: hZ,
          onChange: aZ
        })]
      }), AZ)
    }
  },
  39620: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => vZ,
      h: () => uZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(39617),
      yZ = QZ(39628),
      rZ = QZ(39644),
      NZ = QZ(39647),
      gZ = QZ(1415),
      IZ = QZ(1167),
      CZ = QZ(5703),
      KZ = QZ(1395);
    const vZ = (0, GZ.forwardRef)((function(ZZ, fZ) {
      let {
        className: QZ,
        bleed: aZ = !1,
        clearFoot: GZ = !1,
        ...pZ
      } = ZZ;
      return (0, KZ.jsx)("div", {
        ref: fZ,
        className: sZ()("FullScreenMenu", {
          FullScreenMenuBleed: aZ,
          FullScreenMenuClearFoot: GZ
        }, QZ),
        ...pZ
      })
    }));

    function uZ(ZZ) {
      let {
        tabs: fZ,
        value: QZ,
        onChange: aZ,
        ariaLabel: vZ,
        reselectable: uZ = !1,
        swipeable: qZ = !1,
        tabsRef: zZ,
        tallTabs: hZ = !1,
        children: oZ
      } = ZZ;
      const nZ = (0, IZ.o)(gZ.i),
        {
          pageTabs: JZ
        } = (0, GZ.useContext)(pZ.f);
      (0, pZ.j)(!nZ && !JZ);
      const cZ = (0, GZ.useRef)(null),
        bZ = (0, GZ.useCallback)((ZZ => {
          cZ.current = ZZ, null === zZ || void 0 === zZ || zZ(ZZ)
        }), [zZ]);
      return (0, GZ.useLayoutEffect)((() => {
        const ZZ = cZ.current,
          fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.querySelector(".ActiveMenuSideBarBodyTab");
        ZZ && fZ && (0, CZ.c)(ZZ, fZ, "y")
      }), [QZ, nZ]), (0, KZ.jsxs)("div", {
        className: sZ()("TabbedMenu", {
          TabbedMenuTabsInBar: nZ,
          TabbedMenuUnderBar: JZ && !nZ
        }),
        children: [nZ && (0, KZ.jsx)(yZ.d, {
          tabs: fZ,
          value: QZ,
          onChange: aZ,
          ariaLabel: vZ,
          reselectable: uZ,
          swipeable: qZ,
          dropdown: !0
        }), !nZ && (0, KZ.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!JZ && (0, KZ.jsx)(rZ.f, {
            place: "tabs"
          }), (0, KZ.jsx)("div", {
            ref: bZ,
            className: "TabbedMenuTabs",
            children: (0, KZ.jsx)(NZ.b, {
              items: fZ.map((ZZ => ({
                id: ZZ.value,
                title: ZZ.label,
                icon: ZZ.icon,
                redDot: !1
              }))),
              selectedItemId: QZ,
              ariaLabel: vZ,
              onClick: ZZ => {
                (ZZ !== QZ || uZ) && aZ(ZZ)
              },
              tall: hZ
            })
          })]
        }), (0, KZ.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: oZ
        })]
      })
    }
  },
  39644: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => uZ,
      f: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(20),
      yZ = QZ(13498),
      rZ = QZ(1364),
      NZ = QZ(1383),
      gZ = QZ(1381),
      IZ = QZ(1509),
      CZ = QZ(1829),
      KZ = QZ(1909),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        className: fZ,
        labelClassName: QZ,
        quiet: aZ,
        titled: sZ,
        analyticsClick: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, IZ.J)(), rZ = pZ("settingsMenu:exitGame");
      return (0, vZ.jsx)(KZ.M, {
        quiet: aZ,
        className: fZ,
        analyticsClick: GZ,
        title: sZ ? rZ : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, yZ.e)()
        },
        children: (0, vZ.jsxs)("span", {
          className: QZ,
          children: [(0, vZ.jsx)(CZ.d, {
            name: "right-from-bracket"
          }), (0, vZ.jsx)("span", {
            className: "LeaveLobbyText",
            children: rZ
          })]
        })
      })
    }
    const qZ = (0, aZ.memo)((function(ZZ) {
      let {
        place: fZ
      } = ZZ;
      const {
        gameState: QZ
      } = (0, pZ.p)(["gameState"]), aZ = (0, gZ.L)((0, NZ.d)((0, rZ.p)()));
      return "inGame" !== QZ || "page" !== (null === aZ || void 0 === aZ ? void 0 : aZ.kind) ? null : (0, vZ.jsx)(uZ, {
        quiet: !0,
        className: GZ()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === fZ,
          MenuPageLeaveOnTabs: "tabs" === fZ
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === fZ,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, gZ.s)(aZ)
        }
      })
    }))
  },
  40045: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qZ,
      h: () => zZ,
      l: () => rZ,
      o: () => gZ,
      p: () => CZ,
      s: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(1610),
      GZ = QZ(20);
    let pZ = !1;
    const yZ = new sZ.b;

    function rZ() {
      const [ZZ, fZ] = (0, aZ.useState)(pZ);
      return (0, aZ.useEffect)((() => (fZ(pZ), yZ.add(fZ))), []), ZZ
    }
    const NZ = 800;

    function gZ(ZZ) {
      return oZ(ZZ + NZ)
    }
    const IZ = 600;

    function CZ(ZZ) {
      return oZ(ZZ + IZ)
    }
    let KZ = 0,
      vZ = 0;

    function uZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (ZZ) return hZ(KZ + 1, vZ), () => {
          hZ(KZ - 1, vZ)
        }
      }), [ZZ])
    }

    function qZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (ZZ) return GZ.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          GZ.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ZZ])
    }

    function zZ(ZZ) {
      (0, aZ.useEffect)((() => {
        if (ZZ) return hZ(KZ, vZ + 1), () => {
          hZ(KZ, vZ - 1)
        }
      }), [ZZ])
    }

    function hZ(ZZ, fZ) {
      KZ = ZZ, vZ = fZ, GZ.e.set({
        isUiHiddenByPostMatch: ZZ > 0
      });
      const QZ = ZZ + fZ > 0;
      QZ !== pZ && (pZ = QZ, yZ.forEach((ZZ => {
        ZZ(QZ)
      })))
    }

    function oZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        const fZ = ZZ - performance.now();
        if (fZ <= 0) return void QZ(ZZ);
        const aZ = window.setTimeout((() => {
          QZ(ZZ)
        }), fZ);
        return () => {
          window.clearTimeout(aZ)
        }
      }), [ZZ]), fZ === ZZ || performance.now() >= ZZ
    }
  },
  39782: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(2696),
      yZ = QZ(1395);

    function rZ(ZZ) {
      const fZ = Math.floor(ZZ / 3600),
        QZ = Math.floor(ZZ % 3600 / 60),
        aZ = Math.floor(ZZ % 60),
        sZ = `${QZ.toString().padStart(2,"0")}:${aZ.toString().padStart(2,"0")}`;
      return fZ > 0 ? `${fZ}:${sZ}` : sZ
    }
    const NZ = (0, aZ.memo)((function(ZZ) {
      let {
        className: fZ
      } = ZZ;
      const {
        recording: QZ,
        seconds: aZ
      } = (0, pZ.i)("replayRecorder");
      return QZ ? (0, yZ.jsxs)("div", {
        className: GZ()("RecordingIndicator", fZ),
        "data-camera-keeper": "",
        children: [(0, yZ.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, yZ.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, yZ.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: rZ(aZ)
        })]
      }) : null
    }))
  },
  40040: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      g: () => yZ,
      h: () => pZ
    });
    var aZ = QZ(1782),
      sZ = QZ(10648);
    const GZ = "Failed to load recording";

    function pZ(ZZ, fZ, QZ) {
      var GZ;
      console.error(fZ), aZ.NotificationProvider.showAlertPopup({
        title: ZZ,
        subtitle: null !== (GZ = (0, sZ.n)(fZ)) && void 0 !== GZ ? GZ : QZ,
        confirmText: "OK"
      })
    }

    function yZ(ZZ) {
      pZ(GZ, ZZ, sZ.e.cantOpen.text)
    }
  },
  40033: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(2696),
      sZ = QZ(7055);

    function GZ() {
      const ZZ = (0, sZ.m)(),
        fZ = (0, aZ.f)("replay", (ZZ => null !== ZZ));
      return ZZ || fZ
    }
  },
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39988: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1395);
    const pZ = 21,
      yZ = 2 * Math.PI * pZ;

    function rZ(ZZ) {
      let {
        tier: fZ,
        state: QZ,
        progress: aZ,
        size: rZ = "large"
      } = ZZ;
      const NZ = sZ()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === rZ,
        SeasonPassTierNodeLarge: "large" === rZ,
        SeasonPassTierNodeReached: "reached" === QZ,
        SeasonPassTierNodeEarning: "earning" === QZ
      });
      if ("earning" !== QZ || "large" === rZ) return (0, GZ.jsx)("span", {
        className: NZ,
        children: (0, GZ.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: fZ
        })
      });
      const gZ = Math.max(0, Math.min(1, aZ));
      return (0, GZ.jsxs)("span", {
        className: NZ,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * gZ),
        children: [(0, GZ.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, GZ.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, GZ.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: pZ
          }), (0, GZ.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: pZ,
            strokeDasharray: `${gZ*yZ} ${yZ}`,
            transform: "rotate(-90 28 28)"
          }), (0, GZ.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, GZ.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: fZ
        })]
      })
    }
  },
  8587: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(8552),
      yZ = QZ(1923),
      rZ = QZ(1509),
      NZ = QZ(6565),
      gZ = QZ(6719),
      IZ = QZ(1829),
      CZ = QZ(6574),
      KZ = QZ(8596),
      vZ = QZ(8610),
      uZ = QZ(1395);

    function qZ(ZZ) {
      let {
        folderName: fZ,
        onTexturePackUpdated: sZ,
        disabled: qZ = !1,
        maxFileSizeMb: zZ,
        packOwner: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
      async function LZ(ZZ) {
        JZ(!0), WZ([]), SZ.current = null;
        try {
          const {
            texturePackJson: fZ,
            warnings: aZ
          } = await (0, NZ.n)(ZZ);
          if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
          if (void 0 !== zZ) {
            const ZZ = JSON.stringify(fZ).length / 1048576;
            if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
              size: ZZ.toFixed(1),
              max: zZ
            }))
          }
          bZ(null);
          const GZ = aZ.map((ZZ => {
            let {
              translationKey: fZ,
              params: QZ
            } = ZZ;
            return (0, KZ.h)(oZ, fZ, QZ)
          }));
          WZ(GZ), sZ(fZ), SZ.current = fZ,
            function(ZZ, fZ) {
              const aZ = ZZ.modelOverrides;
              aZ && QZ.e(299).then((() => QZ(40076))).then((QZ => {
                let {
                  packDisplayName: sZ,
                  refusedPackModels: GZ,
                  packModelSummary: pZ
                } = QZ;
                const yZ = sZ(ZZ.metaData),
                  rZ = pZ(yZ, GZ(yZ, aZ, !1));
                rZ && fZ(rZ)
              })).catch((ZZ => {
                console.error("Checking the texture pack's models failed:", ZZ)
              }))
            }(fZ, (ZZ => {
              SZ.current === fZ && WZ([...GZ, ZZ])
            }))
        } catch (fZ) {
          if (fZ instanceof CZ.e) {
            const ZZ = "customTexturePack:invalidPack" !== fZ.translationKey || (0, vZ.e)() ? fZ.translationKey : "customTexturePack:invalidPackZip";
            bZ((0, KZ.h)(oZ, ZZ, fZ.params))
          } else console.error("Couldn't read the texture pack", fZ), bZ(oZ("customTexturePack:errorTitle"))
        } finally {
          JZ(!1)
        }
      }
      const {
        getRootProps: eZ,
        getInputProps: MZ,
        isDragActive: XZ,
        open: dZ
      } = (0, pZ.c)({
        onDrop: LZ,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: qZ
      });
      return (0, uZ.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, uZ.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [oZ("settingsMenu:customTextureWarning"), ".", (0, uZ.jsx)("br", {}), oZ("settingsMenu:viewDocumentation"), ":", " ", (0, uZ.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), cZ && (0, uZ.jsxs)("div", {
          className: "CustomTextureError",
          children: [oZ("general:error"), ": ", cZ]
        }), AZ.length > 0 && (0, uZ.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, uZ.jsx)("div", {
            children: oZ("customTexturePack:loadedWithSkips")
          }), AZ.map((ZZ => (0, uZ.jsx)("div", {
            children: ZZ
          }, ZZ)))]
        }), (0, uZ.jsxs)("div", {
          ...eZ({
            className: GZ()("CustomTextureFolderUpload", {
              ActiveDrag: XZ,
              Disabled: qZ
            })
          }),
          children: [(0, uZ.jsx)("input", {
            ...MZ({
              webkitdirectory: "true"
            })
          }), nZ && (0, uZ.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, uZ.jsx)(yZ.d, {})
          }), !nZ && !XZ && fZ && (0, uZ.jsxs)(uZ.Fragment, {
            children: [(0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, uZ.jsx)(IZ.d, {
                name: "folder-image"
              })
            }), (0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: fZ
            })]
          }), !nZ && (XZ || !fZ) && (0, uZ.jsxs)(uZ.Fragment, {
            children: [(0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, uZ.jsx)(IZ.d, {
                name: "up-from-bracket"
              })
            }), (0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: oZ((0, vZ.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !nZ && (0, uZ.jsx)(vZ.c, {
            disabled: qZ,
            openFolderPicker: dZ,
            onFiles: ZZ => {
              LZ(ZZ)
            }
          })]
        })]
      })
    }
  },
  8610: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      e: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1909),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(6489),
      rZ = QZ(1395);

    function NZ() {
      return !(0, pZ.isMobile)()
    }

    function gZ(ZZ) {
      let {
        disabled: fZ,
        openFolderPicker: QZ,
        onFiles: pZ
      } = ZZ;
      const {
        t: gZ
      } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
      return (0, rZ.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rZ.jsx)("input", {
          ref: IZ,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ZZ) {
            const fZ = Array.from(ZZ.target.files);
            ZZ.target.value = "", pZ(fZ)
          }
        }), NZ() && (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: QZ,
          children: gZ("general:chooseFolder")
        }), (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: () => {
            (0, yZ.d)(IZ.current)
          },
          children: gZ("general:chooseZip")
        })]
      })
    }
  },
  8585: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      c: () => qZ
    });
    var aZ = QZ(6565),
      sZ = QZ(3085),
      GZ = QZ(74),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(1581),
      NZ = QZ(1923),
      gZ = QZ(6557),
      IZ = QZ(1782),
      CZ = QZ(8587),
      KZ = QZ(8618),
      vZ = QZ(1395);

    function uZ() {
      var ZZ;
      const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);

      function QZ(ZZ) {
        gZ.e.setFromJson(ZZ, "player");
        const QZ = gZ.e.saveTexturePack(),
          aZ = gZ.e.toJson();
        QZ.then((ZZ => {
          ZZ && (0, KZ.d)(aZ)
        })), fZ()
      }
      async function pZ(ZZ) {
        if (gZ.e.getId() !== ZZ.metaData.id) {
          if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
            const ZZ = IZ.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ZZ.getResult()) return
          }
          QZ(ZZ)
        }
      }
      const yZ = aZ.e,
        rZ = [yZ, ...Object.values(sZ.r).filter((ZZ => ZZ !== yZ))];
      return (0, vZ.jsx)(vZ.Fragment, {
        children: (0, vZ.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, vZ.jsx)("div", {
            className: "TexturePackList",
            children: rZ.map((ZZ => (0, vZ.jsx)(qZ, {
              id: ZZ,
              isSelected: ZZ === gZ.e.getId(),
              setSelected: pZ
            }, ZZ)))
          }), gZ.e.getId() === sZ.r.CUSTOM && (0, vZ.jsx)(CZ.b, {
            folderName: null !== (ZZ = gZ.e.getFromFolderName()) && void 0 !== ZZ ? ZZ : null,
            onTexturePackUpdated: function(ZZ) {
              QZ(ZZ)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function qZ(ZZ) {
      let {
        id: fZ,
        isSelected: QZ,
        setSelected: pZ,
        disabled: gZ = !1
      } = ZZ;
      const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
      return (0, GZ.useEffect)((() => {
        (0, aZ.k)(fZ).then((ZZ => {
          var fZ;
          ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
        })).catch((ZZ => {
          console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
        }))
      }), [fZ]), (0, vZ.jsxs)(rZ.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": gZ || void 0,
        className: yZ()("TexturePack", {
          Selected: QZ,
          Custom: fZ === sZ.r.CUSTOM,
          Disabled: gZ
        }),
        onClick: () => {
          IZ || gZ || pZ(nZ.current)
        },
        children: [(0, vZ.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: hZ ? `url(${hZ})` : void 0
          }
        }), IZ && (0, vZ.jsx)("div", {
          className: "TexturePackName",
          children: (0, vZ.jsx)(NZ.d, {})
        }), !IZ && KZ && (0, vZ.jsx)("div", {
          className: "TexturePackName",
          children: KZ
        }), !IZ && qZ && (0, vZ.jsx)("div", {
          className: "TexturePackAuthor",
          children: qZ
        })]
      })
    }
  },
  8596: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => GZ
    });
    var aZ = QZ(8598);
    const sZ = [ZZ => ZZ.strict ? "strict" : "nonStrict", ZZ => ZZ.program];

    function GZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aZ = {};
      for (const sZ in QZ) aZ[sZ] = `\0${sZ}\0`;
      return ZZ(fZ, aZ).replace(/\0(\w+)\0/g, ((ZZ, fZ) => QZ[fZ]))
    }

    function pZ(ZZ) {
      return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
    }

    function yZ(ZZ) {
      const fZ = new Map(ZZ.map((ZZ => [rZ(ZZ).join("."), ZZ])));
      if (0 === fZ.size) return [];
      const QZ = gZ([...fZ.values()]);
      return 0 === QZ[0].length ? [] : QZ
    }

    function rZ(ZZ) {
      return sZ.map((fZ => fZ(ZZ)))
    }
    const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));

    function gZ(ZZ) {
      const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
        QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
        aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
      if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
      let GZ = null;
      for (let pZ = 0; pZ < sZ.length; pZ++) {
        if (1 === fZ[pZ].size) continue;
        const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
        (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
      }
      return GZ
    }

    function IZ(ZZ, fZ) {
      const QZ = new Map;
      for (const sZ of ZZ) {
        var aZ;
        const ZZ = fZ(sZ);
        QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
      }
      return [...QZ.values()]
    }
  },
  39697: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(5822),
      sZ = QZ(1509),
      GZ = QZ(5876),
      pZ = QZ(1909),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        text: fZ,
        shareLabel: QZ
      } = ZZ;
      const {
        t: rZ
      } = (0, sZ.J)(), [NZ, gZ] = (0, GZ.l)(), IZ = void 0 !== QZ && (0, GZ.e)();
      return (0, yZ.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, yZ.jsx)("div", {
          className: "CopyTextRowText",
          children: fZ
        }), (0, yZ.jsx)(pZ.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            IZ ? (0, GZ.h)(fZ, {
              useShareSheet: !0,
              onOutcome: ZZ => {
                "copied" === ZZ && gZ()
              }
            }) : (0, aZ.h)(fZ).then(gZ, (ZZ => {
              console.error("Failed to copy text:", ZZ)
            }))
          },
          disabled: NZ,
          children: NZ ? rZ("general:copied") : IZ ? QZ : rZ("general:copy")
        })]
      })
    }
  },
  39794: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ
    });
    var aZ = QZ(7458),
      sZ = QZ(7450);

    function GZ(ZZ) {
      let {
        children: fZ,
        showing: QZ,
        globallyUniqueKey: GZ,
        alwaysMountChildren: pZ = !1,
        doGameplayStartStopOnShow: yZ = !0,
        keepsMovement: rZ = !1
      } = ZZ;
      return (0, sZ.b)(!0, QZ, GZ, rZ), (0, aZ.c)(yZ, QZ), QZ || pZ ? fZ : null
    }
  },
  39647: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(2913),
      yZ = QZ(1909),
      rZ = QZ(39633),
      NZ = QZ(1395);

    function gZ(ZZ) {
      let {
        items: fZ,
        link: QZ,
        onClick: aZ,
        selectedItemId: gZ,
        padStartsOnTab: IZ = !0,
        ariaLabel: CZ,
        tall: KZ = !1
      } = ZZ;
      return (0, NZ.jsxs)("div", {
        className: sZ()("MenuSideBarBody", {
          MenuSideBarBodyTall: KZ
        }),
        "data-pad-tabs": "2",
        children: [(0, NZ.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": CZ,
          children: fZ.map((ZZ => (0, NZ.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": ZZ.id,
            "data-pad-selected": gZ === ZZ.id ? "true" : void 0,
            "data-pad-default-focus": IZ && gZ === ZZ.id || void 0,
            "aria-pressed": gZ === ZZ.id,
            className: sZ()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: gZ === ZZ.id
            }),
            onMouseDown: yZ.bb,
            onClick: () => {
              aZ(ZZ.id)
            },
            children: [void 0 !== ZZ.icon && (0, NZ.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, NZ.jsx)(rZ.d, {
                icon: ZZ.icon
              })
            }), (0, NZ.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: ZZ.title
            }), ZZ.redDot && (0, NZ.jsx)(pZ.e, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, ZZ.id)))
        }), QZ && (0, NZ.jsxs)("div", {
          ...(0, yZ.db)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: QZ.onClick,
          children: [(0, NZ.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, NZ.jsx)(GZ.d, {
              name: QZ.faIcon
            })
          }), (0, NZ.jsx)("div", {
            children: QZ.title
          }), (0, NZ.jsx)(GZ.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39875: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    var aZ = QZ(164),
      sZ = QZ(2696),
      GZ = QZ(4573),
      pZ = QZ(4493);

    function yZ() {
      const {
        requestedGameNameWithVariation: ZZ,
        gameNameWithVariation: fZ,
        lobbyName: QZ
      } = (0, sZ.i)("connectedGame"), yZ = (0, pZ.b)(ZZ, QZ, !1), rZ = (0, GZ.i)("customVariationTitle") || (0, aZ.t)(fZ || ZZ || "");
      return null !== yZ && rZ ? `${yZ} ${rZ}` : yZ
    }
  },
  40005: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(74),
      sZ = QZ(20),
      GZ = QZ(1900);

    function pZ(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)((() => sZ.e.get("clientEscMenuOptions")[ZZ]));
      return (0, GZ.i)("appManagerUpdated|clientEscMenuOptions", (fZ => {
        QZ(fZ[ZZ])
      })), fZ
    }
  },
  10808: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(74),
      sZ = QZ(34);

    function GZ(ZZ, fZ) {
      var QZ;
      const [GZ, pZ] = (0, aZ.useState)(null !== (QZ = sZ.j.getItem(ZZ)) && void 0 !== QZ ? QZ : fZ);
      return [GZ, fZ => {
        sZ.j.setItem(ZZ, fZ), pZ(fZ)
      }]
    }
  },
  39883: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(944);
    const GZ = 2e3,
      pZ = 1e3;

    function yZ(ZZ) {
      let {
        idleOnly: fZ = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [QZ, yZ] = (0, aZ.useState)(ZZ);
      return ZZ && !QZ && yZ(!0), (0, aZ.useEffect)((() => {
        if (QZ) return;
        if (fZ) return (0, sZ.e)() ? (0, sZ.i)((() => {
          yZ(!0)
        })) : void 0;
        let ZZ = !0;
        const aZ = () => {
            ZZ && (ZZ = !1, yZ(!0))
          },
          rZ = "function" === typeof window.requestIdleCallback,
          NZ = rZ ? window.requestIdleCallback(aZ, {
            timeout: GZ
          }) : void 0,
          gZ = setTimeout(aZ, rZ ? GZ : pZ);
        return () => {
          ZZ = !1, clearTimeout(gZ), void 0 !== NZ && window.cancelIdleCallback(NZ)
        }
      }), [QZ, fZ]), QZ
    }
  },
  40020: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ, fZ) {
      (0, aZ.useLayoutEffect)((() => {
        if (!fZ) return;
        const QZ = document.documentElement.classList;
        return QZ.add(ZZ), () => {
          QZ.remove(ZZ)
        }
      }), [ZZ, fZ])
    }
  },
  39635: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(74);

    function sZ(ZZ) {
      let {
        attached: fZ = !0,
        onWheel: QZ
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ, (0, aZ.useEffect)((() => {
        if (!fZ) return;
        const QZ = ZZ.current;

        function aZ(ZZ) {
          var fZ;
          null === (fZ = sZ.current) || void 0 === fZ || fZ.call(sZ), Math.abs(ZZ.deltaY) <= Math.abs(ZZ.deltaX) || QZ.scrollWidth <= QZ.clientWidth || (ZZ.preventDefault(), QZ.scrollLeft += ZZ.deltaY)
        }
        return QZ.addEventListener("wheel", aZ, {
          passive: !1
        }), () => {
          QZ.removeEventListener("wheel", aZ)
        }
      }), [ZZ, fZ])
    }
  },
  39851: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      g: () => IZ
    });
    var aZ = QZ(13401),
      sZ = QZ(23),
      GZ = QZ(1900),
      pZ = QZ(39829),
      yZ = QZ(39841);
    const rZ = "bedwarsShopKey";
    let NZ = null;

    function gZ(ZZ, fZ) {
      const QZ = (0, yZ.I)(ZZ, (ZZ => (0, pZ.f)(fZ, ZZ, (0, aZ.b)(ZZ, null))));
      JSON.stringify(QZ) !== JSON.stringify(NZ) && (NZ = QZ, sZ.l.jI(rZ, QZ, !0))
    }

    function IZ() {
      return (0, GZ.k)(rZ, NZ)
    }
  },
  39841: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => gZ,
      B: () => LZ,
      F: () => zZ,
      I: () => XZ,
      K: () => AZ,
      N: () => bZ,
      R: () => JZ,
      T: () => oZ,
      e: () => qZ,
      i: () => rZ,
      j: () => CZ,
      l: () => WZ,
      p: () => KZ,
      r: () => cZ,
      s: () => IZ,
      w: () => NZ
    });
    var aZ = QZ(39848),
      sZ = QZ(39829),
      GZ = QZ(1415);
    const pZ = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      yZ = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function rZ(ZZ, fZ) {
      return (0, GZ.r)(ZZ, fZ) ? "upright" : (0, GZ.k)(ZZ, fZ) ? "phone" : "wide"
    }

    function NZ(ZZ) {
      return null === ZZ || "recycle" === ZZ
    }

    function gZ(ZZ) {
      return "done" === ZZ || "lost" === ZZ
    }

    function IZ(ZZ) {
      return Object.keys(ZZ).some((fZ => !!ZZ[fZ].bedwars))
    }

    function CZ(ZZ) {
      const fZ = [],
        QZ = [];
      for (const aZ of (0, sZ.m)(ZZ)) {
        const sZ = ZZ[aZ].bedwars;
        sZ ? fZ.push({
          categoryKey: aZ,
          tab: sZ.tab
        }) : QZ.push({
          categoryKey: aZ,
          tab: null
        })
      }
      return [...fZ, ...QZ]
    }

    function KZ(ZZ) {
      return CZ(ZZ).map((ZZ => {
        let {
          categoryKey: fZ
        } = ZZ;
        return fZ
      }))
    }

    function vZ(ZZ, fZ) {
      var QZ, aZ;
      return null !== (QZ = null === (aZ = CZ(ZZ).find((ZZ => {
        let {
          tab: QZ
        } = ZZ;
        return fZ(QZ)
      }))) || void 0 === aZ ? void 0 : aZ.categoryKey) && void 0 !== QZ ? QZ : null
    }

    function uZ(ZZ) {
      for (const QZ in ZZ) {
        var fZ;
        const aZ = null === (fZ = ZZ[QZ].bedwars) || void 0 === fZ ? void 0 : fZ.grid;
        if (aZ) return aZ
      }
      return null
    }

    function qZ(ZZ, fZ) {
      const QZ = uZ(ZZ);
      return QZ ? "upright" === fZ ? {
        ...yZ,
        columns: QZ.uprightColumns,
        fullTiles: !0
      } : "phone" === fZ ? {
        columns: QZ.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...pZ,
        columns: QZ.columns
      } : "upright" === fZ ? yZ : pZ
    }

    function zZ(ZZ, fZ) {
      return uZ(ZZ) ? fZ.maxRows : Math.min(fZ.maxRows, function(ZZ, fZ) {
        let {
          columns: QZ
        } = fZ, aZ = 1;
        for (const {
            categoryKey: sZ,
            tab: GZ
          }
          of CZ(ZZ)) NZ(GZ) || (aZ = Math.max(aZ, nZ(ZZ[sZ].items, QZ)));
        return aZ
      }(ZZ, fZ))
    }

    function hZ(ZZ, fZ, QZ) {
      const aZ = new Map;
      for (const {
          categoryKey: sZ,
          tab: GZ
        }
        of CZ(ZZ)) {
        if (NZ(GZ)) continue;
        const pZ = ZZ[sZ].items,
          yZ = Math.max(1, nZ(pZ, fZ.columns, JZ(ZZ, sZ, QZ))),
          rZ = cZ(pZ) ? yZ : 0;
        aZ.set(`${yZ}:${rZ}`, {
          rows: yZ,
          chipRows: rZ
        })
      }
      return [...aZ.values()]
    }

    function oZ(ZZ, fZ, QZ) {
      return `max(${[{rows:zZ(ZZ,fZ),chipRows:0},...hZ(ZZ,fZ,QZ)].map((ZZ=>{let{rows:fZ,chipRows:QZ}=ZZ;return`
      $ {
        fZ
      }*
      var (--bwTileH) + $ {
        QZ
      }*
      var (--bwChipH) + $ {
        fZ - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function nZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const aZ = null !== QZ && void 0 !== QZ ? QZ : Math.ceil(AZ(ZZ).length / fZ);
      return WZ(ZZ).length > 0 ? aZ + 1 : aZ
    }

    function JZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = uZ(ZZ);
      return "upright" === QZ && sZ && null !== (aZ = ZZ[fZ].bedwars) && void 0 !== aZ && aZ.transposeUpright ? sZ.columns : null
    }

    function cZ(ZZ) {
      return Object.values(ZZ).some((ZZ => {
        var fZ;
        return void 0 !== (null === (fZ = ZZ.bedwars) || void 0 === fZ ? void 0 : fZ.chipIn)
      }))
    }

    function bZ(ZZ, fZ) {
      const QZ = ZZ.bedwars;
      return null !== QZ && void 0 !== QZ && QZ.lost ? "lost" : !1 === ZZ.canBuy || null !== QZ && void 0 !== QZ && QZ.tiers && QZ.tiers.owned >= QZ.tiers.total ? "done" : fZ ? "buy" : "short"
    }

    function AZ(ZZ) {
      return (0, sZ.m)(ZZ).filter((fZ => {
        var QZ;
        return !(null !== (QZ = ZZ[fZ].bedwars) && void 0 !== QZ && QZ.board)
      }))
    }

    function WZ(ZZ) {
      const fZ = [];
      for (const sZ of aZ.f)
        for (const aZ in ZZ) {
          var QZ;
          (null === (QZ = ZZ[aZ].bedwars) || void 0 === QZ ? void 0 : QZ.board) === sZ && fZ.push({
            stat: sZ,
            itemKey: aZ
          })
        }
      return fZ
    }
    const SZ = ["quickBuy", "luckyBlocks"];

    function LZ(ZZ) {
      return null !== ZZ && SZ.includes(ZZ)
    }

    function eZ(ZZ) {
      var fZ;
      return null !== (fZ = vZ(ZZ, LZ)) && void 0 !== fZ ? fZ : vZ(ZZ, (ZZ => "upgrades" === ZZ))
    }

    function MZ(ZZ, fZ) {
      const QZ = vZ(ZZ, LZ);
      return null !== QZ && Object.values(ZZ[QZ].items).some(fZ)
    }

    function XZ(ZZ, fZ) {
      return IZ(ZZ) ? {
        opens: eZ(ZZ),
        goldDot: MZ(ZZ, fZ)
      } : null
    }
  },
  39762: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zZ
    });
    QZ(39768);
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(74),
      pZ = QZ(39756);

    function yZ(ZZ, fZ) {
      return Math.max(1, Math.round(ZZ * fZ))
    }

    function rZ(ZZ, fZ) {
      const QZ = fZ * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        aZ = function(ZZ, fZ) {
          if (ZZ.lines) return yZ(ZZ.lineThickness, fZ) % 2;
          if (ZZ.dot) return yZ(ZZ.dotSize, fZ) % 2;
          return NZ(ZZ, fZ) % 2
        }(ZZ, fZ),
        sZ = gZ(ZZ.lineThickness * QZ, aZ),
        GZ = yZ(ZZ.lineLength, QZ),
        pZ = Math.round(ZZ.gap * QZ),
        rZ = ZZ.outline > 0 ? yZ(ZZ.outline, QZ) : 0,
        CZ = [];
      if (ZZ.lines && (CZ.push({
          x: sZ + pZ,
          y: 0,
          w: GZ,
          h: sZ,
          arm: "right"
        }), CZ.push({
          x: -pZ - GZ,
          y: 0,
          w: GZ,
          h: sZ,
          arm: "left"
        }), CZ.push({
          x: 0,
          y: sZ + pZ,
          w: sZ,
          h: GZ,
          arm: "down"
        }), ZZ.tStyle || CZ.push({
          x: 0,
          y: -pZ - GZ,
          w: sZ,
          h: GZ,
          arm: "up"
        }), 0 === pZ && CZ.push({
          x: 0,
          y: 0,
          w: sZ,
          h: sZ
        })), ZZ.dot) {
        const fZ = gZ(ZZ.dotSize * QZ, aZ),
          GZ = ZZ.lines && 0 === pZ && ZZ.dotSize > ZZ.lineThickness ? Math.max(fZ, sZ + 2) : fZ,
          yZ = (sZ - GZ) / 2;
        CZ.push({
          x: yZ,
          y: yZ,
          w: GZ,
          h: GZ
        })
      }
      const KZ = CZ.map((ZZ => ({
        ...ZZ,
        x: ZZ.x - rZ,
        y: ZZ.y - rZ,
        w: ZZ.w + 2 * rZ,
        h: ZZ.h + 2 * rZ
      })));
      let vZ = null,
        uZ = null;
      if (ZZ.circle) {
        const fZ = yZ(ZZ.circleThickness, QZ),
          GZ = function(ZZ, fZ) {
            return ZZ + (ZZ % 2 === fZ ? 0 : 1)
          }(NZ(ZZ, QZ), aZ),
          pZ = (sZ - GZ) / 2;
        vZ = IZ(pZ, GZ, fZ), rZ > 0 && (uZ = IZ(pZ - rZ, GZ + 2 * rZ, fZ + 2 * rZ))
      }
      return {
        cell: sZ,
        fills: CZ,
        outlines: rZ > 0 ? KZ : [],
        ring: vZ,
        ringOutline: uZ
      }
    }

    function NZ(ZZ, fZ) {
      return Math.round(ZZ.circleRadius * fZ * 2 + yZ(ZZ.circleThickness, fZ))
    }

    function gZ(ZZ, fZ) {
      return Math.max(2 - fZ, 2 * Math.round((ZZ - fZ) / 2) + fZ)
    }

    function IZ(ZZ, fZ, QZ) {
      const aZ = 2 * QZ >= fZ - 1;
      return {
        x: ZZ,
        y: ZZ,
        size: fZ,
        border: Math.min(QZ, Math.floor(fZ / 2)),
        filled: aZ
      }
    }
    var CZ = QZ(1395);
    const KZ = 1.4,
      vZ = .999,
      uZ = .001;

    function qZ(ZZ) {
      return String(ZZ ? vZ : uZ)
    }

    function zZ(ZZ) {
      return "classic" === ZZ.settings.style ? (0, CZ.jsx)(nZ, {
        ...ZZ
      }) : (0, CZ.jsx)(LZ, {
        ...ZZ
      })
    }
    const hZ = .125;

    function oZ(ZZ, fZ) {
      const QZ = {};
      if (ZZ.color !== pZ.g.color && (QZ.color = (0, pZ.l)(ZZ.color)), ZZ.opacity !== pZ.g.opacity && (QZ.opacity = ZZ.opacity / 100), ZZ.outline !== pZ.g.outline || ZZ.outlineColor !== pZ.g.outlineColor) {
        const fZ = ZZ.outline,
          aZ = (0, pZ.l)(ZZ.outlineColor);
        QZ.textShadow = fZ > 0 ? `-${fZ}px 0 ${aZ}, 0 ${fZ}px ${aZ}, ${fZ}px 0 ${aZ}, 0 -${fZ}px ${aZ}` : "none"
      }
      if (ZZ.size !== pZ.g.size) {
        const aZ = ZZ.size / 100;
        QZ.fontSize = fZ ? `calc(max(1.3rem, 18px) * ${aZ})` : `calc(1.3rem * ${aZ})`, QZ.marginTop = `-${hZ}em`, QZ.transformOrigin = `50% calc(50% + ${hZ}em)`
      }
      return QZ
    }

    function nZ(ZZ) {
      let {
        settings: fZ,
        touch: QZ,
        inPreview: aZ,
        inEditor: pZ,
        pressed: yZ = !1,
        pressRef: rZ
      } = ZZ;
      const NZ = (0, GZ.useRef)(null),
        gZ = (0, GZ.useRef)(null),
        IZ = void 0 !== rZ && fZ.growOnClick;
      (0, GZ.useLayoutEffect)((() => {
        if (rZ && IZ) return rZ.current = ZZ => {
          NZ.current && gZ.current && (NZ.current.style.opacity = qZ(!ZZ), gZ.current.style.opacity = qZ(ZZ))
        }, () => {
          rZ.current = null
        }
      }), [rZ, IZ]);
      const vZ = ZZ => (0, CZ.jsx)("div", {
        className: sZ()("Crosshair", {
          Touch: QZ,
          CrosshairInPreview: aZ,
          CrosshairInEditor: pZ || aZ
        }),
        style: {
          transform: ZZ ? `scale(${KZ})` : "scale(1)",
          ...oZ(fZ, QZ)
        },
        children: "+"
      });
      return IZ ? (0, CZ.jsxs)(CZ.Fragment, {
        children: [(0, CZ.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: NZ,
          style: {
            opacity: qZ(!yZ)
          },
          children: vZ(!1)
        }), (0, CZ.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: gZ,
          style: {
            opacity: qZ(yZ)
          },
          children: vZ(!0)
        })]
      }) : vZ(yZ && fZ.growOnClick)
    }

    function JZ(ZZ, fZ) {
      return ZZ / fZ + "px"
    }

    function cZ(ZZ, fZ, QZ, aZ) {
      return {
        ...WZ(ZZ, fZ, QZ),
        width: JZ(ZZ.w, QZ),
        height: JZ(ZZ.h, QZ),
        background: aZ
      }
    }

    function bZ(ZZ, fZ, QZ) {
      return {
        left: JZ(ZZ.x, fZ),
        top: JZ(ZZ.y, fZ),
        width: JZ(ZZ.size, fZ),
        height: JZ(ZZ.size, fZ),
        borderWidth: JZ(ZZ.border, fZ),
        borderColor: QZ,
        background: ZZ.filled ? QZ : void 0
      }
    }
    const AZ = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function WZ(ZZ, fZ, QZ) {
      const [aZ, sZ] = ZZ.arm ? AZ[ZZ.arm] : [0, 0], GZ = Math.round(fZ * QZ);
      return {
        left: JZ(ZZ.x + aZ * GZ, QZ),
        top: JZ(ZZ.y + sZ * GZ, QZ)
      }
    }

    function SZ(ZZ) {
      return ZZ.arm ? {
        "data-arm": ZZ.arm,
        "data-x": ZZ.x,
        "data-y": ZZ.y
      } : {}
    }

    function LZ(ZZ) {
      let {
        settings: fZ,
        inPreview: QZ,
        inEditor: aZ,
        pressed: yZ = !1,
        spread: NZ,
        spreadRef: gZ
      } = ZZ;
      const IZ = (0, GZ.useRef)(null),
        {
          box: vZ,
          dpr: uZ
        } = function(ZZ) {
          const [fZ, QZ] = (0, GZ.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, GZ.useLayoutEffect)((() => {
            const fZ = ZZ.current;
            if (!fZ) return;
            const aZ = () => {
              const ZZ = fZ.getBoundingClientRect(),
                aZ = window.devicePixelRatio || 1;
              QZ((fZ => fZ.dpr === aZ && fZ.box.left === ZZ.left && fZ.box.top === ZZ.top && fZ.box.width === ZZ.width && fZ.box.height === ZZ.height ? fZ : {
                box: {
                  left: ZZ.left,
                  top: ZZ.top,
                  width: ZZ.width,
                  height: ZZ.height
                },
                dpr: aZ
              }))
            };
            aZ();
            const sZ = new ResizeObserver(aZ);
            return sZ.observe(fZ), window.addEventListener("resize", aZ), window.addEventListener("scroll", aZ, !0), () => {
              sZ.disconnect(), window.removeEventListener("resize", aZ), window.removeEventListener("scroll", aZ, !0)
            }
          }), [ZZ]), fZ
        }(IZ),
        qZ = (0, GZ.useRef)(uZ);
      qZ.current = uZ;
      const zZ = rZ(fZ, uZ, yZ && fZ.growOnClick ? KZ : 1),
        hZ = function(ZZ, fZ, QZ) {
          const aZ = Math.round((ZZ.left + ZZ.width / 2) * QZ - fZ / 2),
            sZ = Math.round((ZZ.top + ZZ.height / 2) * QZ - fZ / 2);
          return {
            x: aZ / QZ - ZZ.left,
            y: sZ / QZ - ZZ.top
          }
        }(vZ, zZ.cell, uZ),
        oZ = (0, pZ.l)(fZ.color),
        nZ = (0, pZ.l)(fZ.outlineColor),
        JZ = (0, GZ.useRef)(0);
      (0, GZ.useLayoutEffect)((() => {
        if (gZ) return gZ.current = ZZ => {
          var fZ;
          JZ.current = ZZ, null === (fZ = IZ.current) || void 0 === fZ || fZ.querySelectorAll("[data-arm]").forEach((fZ => {
            Object.assign(fZ.style, WZ(function(ZZ) {
              return {
                x: Number(ZZ.dataset.x),
                y: Number(ZZ.dataset.y),
                arm: ZZ.dataset.arm
              }
            }(fZ), ZZ, qZ.current))
          }))
        }, () => {
          gZ.current = null
        }
      }), [gZ]);
      const AZ = null !== NZ && void 0 !== NZ ? NZ : JZ.current;
      return (0, CZ.jsx)("div", {
        ref: IZ,
        className: sZ()("CrosshairShapes", {
          CrosshairInPreview: QZ,
          CrosshairInEditor: aZ || QZ,
          CrosshairSpreads: void 0 !== gZ
        }),
        children: (0, CZ.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: hZ.x,
            top: hZ.y,
            opacity: fZ.opacity / 100
          },
          children: (0, CZ.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [zZ.ringOutline && (0, CZ.jsx)("div", {
              className: "CrosshairRing",
              style: bZ(zZ.ringOutline, uZ, nZ)
            }), zZ.outlines.map(((ZZ, fZ) => (0, CZ.jsx)("div", {
              className: "CrosshairPart",
              ...SZ(ZZ),
              style: cZ(ZZ, AZ, uZ, nZ)
            }, `o${fZ}`))), zZ.ring && (0, CZ.jsx)("div", {
              className: "CrosshairRing",
              style: bZ(zZ.ring, uZ, oZ)
            }), zZ.fills.map(((ZZ, fZ) => (0, CZ.jsx)("div", {
              className: "CrosshairPart",
              ...SZ(ZZ),
              style: cZ(ZZ, AZ, uZ, oZ)
            }, `f${fZ}`)))]
          })
        })
      })
    }
  },
  39774: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => gZ,
      g: () => qZ,
      i: () => uZ
    });
    var aZ = QZ(39756);
    const sZ = "XH1-",
      GZ = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      pZ = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      yZ = ["color", "outlineColor"],
      rZ = 1 + 3 * yZ.length + pZ.length + 1,
      NZ = Math.ceil(8 * rZ / Math.log2(62)),
      gZ = sZ.length + NZ;

    function IZ(ZZ) {
      let fZ = 90;
      for (const QZ of ZZ) fZ = 31 * fZ + QZ & 255;
      return fZ
    }
    const CZ = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      KZ = BigInt(CZ.length);

    function vZ(ZZ, fZ) {
      let QZ = 0n;
      for (const sZ of ZZ) {
        const ZZ = CZ.indexOf(sZ);
        if (ZZ < 0) return null;
        QZ = QZ * KZ + BigInt(ZZ)
      }
      if (QZ >> BigInt(8 * fZ) !== 0n) return null;
      const aZ = [];
      for (let sZ = 0; sZ < fZ; sZ++) aZ.unshift(Number(0xffn & QZ)), QZ >>= 8n;
      return aZ
    }

    function uZ(ZZ) {
      let fZ = "shapes" === ZZ.style ? 1 : 0;
      GZ.forEach(((QZ, aZ) => {
        ZZ[QZ] && (fZ |= 1 << aZ + 1)
      }));
      const QZ = [fZ];
      for (const sZ of yZ) {
        const fZ = (0, aZ.i)(sZ, ZZ[sZ]);
        QZ.push(fZ >> 16 & 255, fZ >> 8 & 255, 255 & fZ)
      }
      for (const sZ of pZ) {
        const {
          min: fZ,
          step: GZ
        } = aZ.d[sZ];
        QZ.push(Math.round(((0, aZ.i)(sZ, ZZ[sZ]) - fZ) / GZ))
      }
      return QZ.push(IZ(QZ)), sZ + function(ZZ, fZ) {
        let QZ = 0n;
        for (const sZ of ZZ) QZ = QZ << 8n | BigInt(sZ);
        let aZ = "";
        for (let sZ = 0; sZ < fZ; sZ++) aZ = CZ[Number(QZ % KZ)] + aZ, QZ /= KZ;
        return aZ
      }(QZ, NZ)
    }

    function qZ(ZZ) {
      for (const fZ of ZZ.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${NZ}})`, "gi"))) {
        const ZZ = zZ(vZ(fZ[1], rZ));
        if (ZZ) return ZZ
      }
      return null
    }

    function zZ(ZZ) {
      if (!ZZ || ZZ.length !== rZ || IZ(ZZ.slice(0, -1)) !== ZZ[ZZ.length - 1]) return null;
      const fZ = ZZ[0],
        QZ = {
          ...aZ.g,
          style: 1 & fZ ? "shapes" : "classic"
        };
      GZ.forEach(((ZZ, aZ) => {
        QZ[ZZ] = 0 !== (fZ & 1 << aZ + 1)
      }));
      let sZ = 1;
      for (const aZ of yZ) QZ[aZ] = ZZ[sZ] << 16 | ZZ[sZ + 1] << 8 | ZZ[sZ + 2], sZ += 3;
      for (const GZ of pZ) {
        const {
          min: fZ,
          step: pZ
        } = aZ.d[GZ];
        QZ[GZ] = (0, aZ.i)(GZ, fZ + ZZ[sZ] * pZ), sZ++
      }
      return QZ
    }
  },
  39756: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      g: () => sZ,
      i: () => GZ,
      l: () => NZ,
      n: () => rZ,
      r: () => gZ,
      s: () => yZ,
      u: () => pZ
    });
    const aZ = {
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
      sZ = Object.freeze({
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

    function GZ(ZZ, fZ) {
      var QZ;
      const {
        min: GZ,
        max: pZ,
        step: yZ
      } = aZ[ZZ];
      if (!Number.isFinite(fZ)) return sZ[ZZ];
      const rZ = (null !== (QZ = String(yZ).split(".")[1]) && void 0 !== QZ ? QZ : "").length,
        NZ = Number((Math.round(fZ / yZ) * yZ).toFixed(rZ));
      return Math.min(pZ, Math.max(GZ, NZ))
    }

    function pZ(ZZ, fZ, QZ) {
      const aZ = "number" === typeof QZ ? GZ(fZ, QZ) : QZ;
      return {
        ...ZZ,
        [fZ]: aZ
      }
    }

    function yZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(sZ).every((aZ => QZ.includes(aZ) || ZZ[aZ] === fZ[aZ]))
    }

    function rZ(ZZ) {
      return yZ(ZZ, sZ)
    }

    function NZ(ZZ) {
      return `#${ZZ.toString(16).padStart(6,"0")}`
    }

    function gZ(ZZ) {
      const fZ = /^#?([0-9a-f]{6})$/i.exec(ZZ.trim());
      return fZ ? parseInt(fZ[1], 16) : null
    }
  },
  39779: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => gZ,
      g: () => IZ,
      k: () => CZ,
      n: () => KZ
    });
    var aZ = QZ(74),
      sZ = QZ(34),
      GZ = QZ(39774),
      pZ = QZ(39756);
    const yZ = "crosshairCode";
    let rZ = null;
    const NZ = new Set;

    function gZ() {
      if (null === rZ) {
        var ZZ;
        const fZ = sZ.j.getItem(yZ);
        rZ = null !== (ZZ = "string" === typeof fZ ? (0, GZ.g)(fZ) : null) && void 0 !== ZZ ? ZZ : pZ.g
      }
      return rZ
    }

    function IZ(ZZ) {
      rZ = ZZ, (0, pZ.n)(ZZ) ? sZ.j.removeItem(yZ) : sZ.j.setItem(yZ, (0, GZ.i)(ZZ));
      for (const fZ of NZ) fZ()
    }

    function CZ(ZZ) {
      return NZ.add(ZZ), () => {
        NZ.delete(ZZ)
      }
    }

    function KZ() {
      const [ZZ, fZ] = (0, aZ.useState)(gZ);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          fZ(gZ())
        };
        return ZZ(), CZ(ZZ)
      }), []), ZZ
    }
  },
  39716: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return fZ || "hotbar" !== ZZ
    }

    function sZ(ZZ, fZ) {
      const QZ = ZZ.hudInfoPosition;
      return null !== QZ && aZ(QZ, fZ) ? QZ : "bottomLeft"
    }
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ
    })
  },
  39617: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      e: () => yZ,
      f: () => GZ,
      j: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(92);
    const GZ = (0, aZ.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      pZ = (0, aZ.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function yZ(ZZ) {
      let {
        children: fZ
      } = ZZ;
      const QZ = (0, aZ.useContext)(GZ).page;
      return null === QZ ? null : (0, sZ.createPortal)(fZ, QZ)
    }

    function rZ(ZZ) {
      const fZ = (0, aZ.useContext)(pZ);
      (0, aZ.useLayoutEffect)((() => {
        if (ZZ) return fZ((ZZ => ZZ + 1)), () => {
          fZ((ZZ => ZZ - 1))
        }
      }), [ZZ, fZ])
    }
  },
  39633: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ
    });
    var aZ = QZ(1829),
      sZ = QZ(1395);

    function GZ(ZZ) {
      let {
        icon: fZ
      } = ZZ;
      return "string" === typeof fZ ? (0, sZ.jsx)(aZ.d, {
        name: fZ
      }) : (0, sZ.jsx)(fZ, {})
    }
  },
  10958: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => IZ
    });
    var aZ = QZ(74);
    const sZ = "data-tab-swipe-ignore",
      GZ = {
        [sZ]: ""
      },
      pZ = 60,
      yZ = 2.5,
      rZ = 700,
      NZ = 24,
      gZ = `input, textarea, select, [contenteditable], [${sZ}]`;

    function IZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ, (0, aZ.useEffect)((() => {
        const QZ = ZZ.current;
        if (!fZ || null === QZ) return;
        let aZ = null;
        const GZ = ZZ => {
            aZ = null;
            const fZ = ZZ.touches[0];
            1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
              x: fZ.clientX,
              y: fZ.clientY,
              time: ZZ.timeStamp,
              target: ZZ.target
            })
          },
          IZ = ZZ => {
            const fZ = aZ;
            if (aZ = null, null === fZ || ZZ.touches.length > 0 || ZZ.timeStamp - fZ.time > rZ) return;
            const GZ = ZZ.changedTouches[0],
              NZ = GZ.clientX - fZ.x,
              gZ = GZ.clientY - fZ.y;
            Math.abs(NZ) >= pZ && Math.abs(NZ) >= yZ * Math.abs(gZ) && ! function(ZZ, fZ) {
              for (let QZ = ZZ; null !== QZ && QZ !== fZ; QZ = QZ.parentElement)
                if (QZ.scrollWidth > QZ.clientWidth + 1) {
                  const ZZ = getComputedStyle(QZ).overflowX;
                  if ("auto" === ZZ || "scroll" === ZZ) return !0
                } return !1
            }(fZ.target, QZ) && sZ.current(NZ < 0 ? 1 : -1)
          },
          CZ = () => {
            aZ = null
          };
        return QZ.addEventListener("touchstart", GZ, {
          passive: !0
        }), QZ.addEventListener("touchend", IZ, {
          passive: !0
        }), QZ.addEventListener("touchcancel", CZ, {
          passive: !0
        }), () => {
          QZ.removeEventListener("touchstart", GZ), QZ.removeEventListener("touchend", IZ), QZ.removeEventListener("touchcancel", CZ)
        }
      }), [ZZ, fZ])
    }
  },
  39703: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      e: () => aZ
    });
    const aZ = "image/jpeg",
      sZ = "jpg"
  },
  39711: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      f: () => NZ,
      i: () => gZ
    });
    var aZ = QZ(2282),
      sZ = QZ(6634),
      GZ = QZ(116),
      pZ = QZ(2341),
      yZ = QZ(39703);

    function rZ() {
      return !(0, GZ.isMobileApp)() || aZ.appBridge.supports("photos")
    }
    async function NZ(ZZ) {
      var fZ, QZ;
      if ((0, GZ.isMobileApp)()) {
        const {
          saved: fZ
        } = await aZ.appBridge.request("photos.save", {
          data: await (0, sZ.e)(ZZ),
          mimeType: yZ.e
        });
        return fZ ? "saved" : "denied"
      }
      return (0, GZ.isIOS)() && null !== (fZ = (QZ = navigator).canShare) && void 0 !== fZ && fZ.call(QZ, {
        files: [ZZ]
      }) ? gZ(ZZ) : ((0, pZ.c)(ZZ, ZZ.name), "saved")
    }
    async function gZ(ZZ) {
      try {
        return await navigator.share({
          files: [ZZ]
        }), "shared"
      } catch (fZ) {
        if (fZ instanceof DOMException && "AbortError" === fZ.name) return "GZ";
        if (fZ instanceof DOMException && "NotAllowedError" === fZ.name) return "needsTap";
        throw fZ
      }
    }
  },
  39701: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => vZ,
      e: () => uZ,
      h: () => qZ,
      i: () => zZ
    });
    var aZ = QZ(20),
      sZ = QZ(39653),
      GZ = QZ(2126),
      pZ = QZ(13466);
    const yZ = 64,
      rZ = 8;
    async function NZ(ZZ) {
      try {
        const fZ = await createImageBitmap(ZZ, {
          resizeWidth: yZ,
          resizeHeight: yZ,
          resizeQuality: "high"
        });
        try {
          const ZZ = document.createElement("canvas");
          ZZ.width = yZ, ZZ.height = yZ;
          const QZ = ZZ.getContext("2d", {
            willReadFrequently: !0
          });
          return QZ.drawImage(fZ, 0, 0, yZ, yZ),
            function(ZZ) {
              for (let fZ = 0; fZ < ZZ.length; fZ += 4)
                if (ZZ[fZ] > rZ || ZZ[fZ + 1] > rZ || ZZ[fZ + 2] > rZ) return !1;
              return !0
            }(QZ.getImageData(0, 0, yZ, yZ).data)
        } finally {
          fZ.close()
        }
      } catch (fZ) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", fZ), !1
      }
    }
    var gZ = QZ(39703);
    const IZ = 8294400,
      CZ = .92,
      KZ = 3;
    class vZ extends Error {
      constructor(ZZ) {
        super(`The photo came out blank ${ZZ} times`), this.name = "BlankPhotoError"
      }
    }

    function uZ() {
      (0, GZ.g)(), aZ.e.set({
        screenshotMode: !0
      })
    }

    function qZ() {
      aZ.e.set({
        screenshotMode: !1
      })
    }
    async function zZ() {
      const ZZ = performance.now(),
        fZ = await async function(ZZ, fZ) {
          let QZ = 0;
          for (; QZ < KZ;) {
            let sZ;
            try {
              sZ = await ZZ()
            } catch (aZ) {
              if (0 === QZ) throw aZ;
              return {
                outcome: "failed",
                error: aZ,
                blanks: QZ
              }
            }
            if (!await fZ(sZ)) return {
              outcome: "saved",
              blob: sZ,
              blanks: QZ
            };
            QZ++
          }
          return {
            outcome: "refused",
            blanks: QZ
          }
        }((async () => {
          const {
            width: ZZ,
            height: fZ,
            scale: QZ
          } = function(ZZ, fZ, QZ) {
            const aZ = Math.max(1, ZZ),
              sZ = Math.max(1, fZ),
              GZ = Math.min(Math.max(1, QZ), Math.sqrt(IZ / (aZ * sZ)));
            return {
              width: Math.round(aZ * GZ),
              height: Math.round(sZ * GZ),
              scale: GZ
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await sZ.devTools.capturePhoto(ZZ, fZ, {
            scale: QZ,
            type: gZ.e,
            quality: CZ
          })).blob
        }), NZ);
      if (fZ.blanks > 0) {
        const aZ = (0, pZ.b)();
        QZ.e(352).then((() => QZ(45128))).then((QZ => {
          let {
            reportBlankPhoto: sZ
          } = QZ;
          sZ(fZ.blanks, fZ.outcome, ZZ, aZ)
        })).catch((ZZ => {
          console.warn("Screenshot mode: couldn't report a blank photo", ZZ)
        }))
      }
      switch (fZ.outcome) {
        case "saved":
          return new File([fZ.blob], function(ZZ) {
            const fZ = ZZ => String(ZZ).padStart(2, "0"),
              QZ = `${ZZ.getFullYear()}${fZ(ZZ.getMonth()+1)}${fZ(ZZ.getDate())}`,
              aZ = `${fZ(ZZ.getHours())}${fZ(ZZ.getMinutes())}${fZ(ZZ.getSeconds())}`;
            return `bloxd-${QZ}-${aZ}.${gZ.c}`
          }(new Date), {
            type: gZ.e
          });
        case "refused":
          throw new vZ(fZ.blanks);
        case "failed":
          throw fZ.error
      }
    }
  },
  39829: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      f: () => GZ,
      i: () => sZ,
      j: () => rZ,
      m: () => pZ
    });
    var aZ = QZ(472);

    function sZ(ZZ, fZ) {
      return !(0, aZ.I)(fZ) && !(0, aZ.I)(ZZ) && fZ in ZZ
    }

    function GZ(ZZ, fZ, QZ) {
      var sZ, GZ;
      return (isNaN(QZ) || (0, aZ.I)(fZ.currency) || !(0, aZ.I)(ZZ) && fZ.currency in ZZ && QZ <= ZZ[fZ.currency].amount) && (null === (sZ = fZ.canBuy) || void 0 === sZ || sZ) && !(null !== (GZ = fZ.hidden) && void 0 !== GZ && GZ)
    }

    function pZ(ZZ) {
      return ZZ ? Object.keys(ZZ).sort(((fZ, QZ) => {
        var aZ, sZ, GZ, pZ;
        const yZ = (null !== (aZ = null === (sZ = ZZ[QZ]) || void 0 === sZ ? void 0 : sZ.sortPriority) && void 0 !== aZ ? aZ : 0) - (null !== (GZ = null === (pZ = ZZ[fZ]) || void 0 === pZ ? void 0 : pZ.sortPriority) && void 0 !== GZ ? GZ : 0);
        return 0 !== yZ ? yZ : fZ.localeCompare(QZ)
      })) : []
    }
    const yZ = 3e3,
      rZ = "openShopOnCategory"
  },
  39699: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => IZ,
      e: () => CZ,
      h: () => gZ,
      j: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(6058),
      GZ = QZ(20),
      pZ = QZ(2637),
      yZ = QZ(1743),
      rZ = QZ(1768),
      NZ = QZ(1900);

    function gZ() {
      const [ZZ, fZ] = (0, aZ.useState)(yZ.w);
      return (0, aZ.useEffect)((() => {
        const ZZ = () => {
          fZ((0, yZ.w)())
        };
        return ZZ(), (0, rZ.f)(ZZ)
      }), []), ZZ
    }

    function IZ() {
      return null === (0, yZ.w)() && GZ.e.get("clientEscMenuOptions").showChat
    }

    function CZ() {
      return (0, GZ.p)(["clientEscMenuOptions"]), gZ(), IZ()
    }

    function KZ(ZZ) {
      pZ.gameBridge.send("setServerCookie", {
        key: sZ.c,
        value: String(ZZ)
      })
    }

    function vZ() {
      const ZZ = !CZ();
      (0, aZ.useEffect)((() => {
        KZ(ZZ)
      }), [ZZ]), (0, NZ.i)("gameConnectionResumed", (() => {
        KZ(ZZ)
      }))
    }
  },
  40012: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      f: () => yZ
    });
    var aZ = QZ(74),
      sZ = QZ(8123),
      GZ = QZ(116),
      pZ = QZ(2696);

    function yZ(ZZ, fZ, QZ, pZ) {
      (0, aZ.useEffect)((() => {
        var aZ;
        const yZ = (0, sZ.b)();
        if (!fZ || null === yZ || (0, GZ.isMobileApp)()) return;
        const rZ = null === (aZ = ZZ.current) || void 0 === aZ ? void 0 : aZ.querySelector(QZ);
        return rZ ? yZ(rZ, pZ) : void 0
      }), [ZZ, fZ, QZ, pZ])
    }

    function rZ(ZZ) {
      const fZ = (0, aZ.useRef)(null);
      return yZ(fZ, ZZ, ".InvenBody", (0, pZ.f)("inventory", (ZZ => null !== ZZ.chest)) ? "chest" : "inventory"), fZ
    }
  },
  13274: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      h: () => aZ
    });
    const aZ = "controllerOpenKeyboard",
      sZ = "controllerKeyboardVisible"
  },
  13411: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => zZ,
      f: () => JZ,
      j: () => nZ,
      l: () => oZ,
      n: () => cZ,
      r: () => bZ
    });
    var aZ = QZ(167),
      sZ = QZ(74),
      GZ = QZ(1900),
      pZ = QZ(1509),
      yZ = QZ(23),
      rZ = QZ(34),
      NZ = QZ(13408);
    const gZ = "quickChatPhrases",
      IZ = "quickChatCustomPhrasesChanged",
      CZ = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      KZ = ZZ => {
        if ("string" !== typeof ZZ) return null;
        const fZ = ZZ.trim().slice(0, aZ.Jc).trim();
        return "" === fZ || fZ.startsWith("/") ? null : fZ
      },
      vZ = ZZ => {
        const fZ = {};
        if (!Array.isArray(ZZ)) return fZ;
        for (const QZ of ZZ) {
          if (!Array.isArray(QZ)) continue;
          const ZZ = NZ.g.find((ZZ => CZ[ZZ] === QZ[0])),
            aZ = KZ(QZ[1]);
          void 0 !== ZZ && null !== aZ && (fZ[ZZ] = aZ)
        }
        return fZ
      };
    let uZ = vZ(rZ.j.getItem(gZ));
    const qZ = () => {
      uZ = vZ(rZ.j.getItem(gZ))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ZZ => {
      ZZ.key !== rZ.j.userKeyToStorageKey(gZ) && null !== ZZ.key || (qZ(), yZ.l.jI(IZ, uZ))
    }));
    const zZ = () => uZ,
      hZ = ZZ => {
        uZ = ZZ;
        const fZ = (ZZ => NZ.g.flatMap((fZ => {
          const QZ = ZZ[fZ];
          return void 0 === QZ ? [] : [
            [CZ[fZ], QZ]
          ]
        })))(ZZ);
        0 === fZ.length ? rZ.j.removeItem(gZ) : rZ.j.setItem(gZ, fZ), yZ.l.jI(IZ, ZZ)
      },
      oZ = (ZZ, fZ, QZ) => {
        const aZ = KZ(fZ),
          sZ = {
            ...uZ
          };
        null === aZ || aZ === QZ ? delete sZ[ZZ] : sZ[ZZ] = aZ, sZ[ZZ] !== uZ[ZZ] && hZ(sZ)
      },
      nZ = ZZ => {
        if (void 0 !== uZ[ZZ]) {
          const fZ = {
            ...uZ
          };
          delete fZ[ZZ], hZ(fZ)
        }
      },
      JZ = () => {
        Object.keys(uZ).length > 0 && hZ({})
      },
      cZ = () => (0, GZ.k)(IZ, uZ),
      bZ = () => {
        const {
          t: ZZ
        } = (0, pZ.J)(), fZ = cZ();
        return (0, sZ.useMemo)((() => NZ.g.map((QZ => {
          var aZ;
          return null !== (aZ = fZ[QZ]) && void 0 !== aZ ? aZ : ZZ(QZ)
        }))), [ZZ, fZ])
      }
  },
  13408: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      g: () => aZ,
      i: () => sZ
    });
    const aZ = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const sZ = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ZZ) {
          return !(ZZ - this.lastSendMs < 2e3) && (this.lastSendMs = ZZ, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      GZ = (ZZ, fZ, QZ) => {
        if (!ZZ.startsWith("/")) return [];
        const aZ = [];
        for (let sZ = fZ.length - 1; sZ >= 0 && aZ.length < QZ; sZ--) {
          const QZ = fZ[sZ].trim();
          QZ.startsWith(ZZ) && QZ !== ZZ && !aZ.includes(QZ) && aZ.push(QZ)
        }
        return aZ
      }
  },
  13498: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(3058),
      GZ = QZ(1782),
      pZ = QZ(1845),
      yZ = QZ(7125);
    const rZ = async () => {
      if ((0, pZ.k)()) {
        if (!0 !== await GZ.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== aZ.e.get("gameState")) return
      }
      const ZZ = await (0, yZ.c)();
      "stay" !== ZZ && "inGame" === aZ.e.get("gameState") && ("save" === ZZ && (0, yZ.h)(), (0, sZ.h)())
    }
  },
  8123: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => GZ,
      d: () => sZ
    });
    let aZ = null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ() {
      return aZ
    }
  },
  39658: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = new Set(["chunkBorders"])
  },
  39653: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      coreDevTools: () => sZ,
      devTools: () => GZ
    });
    var aZ = QZ(1614);
    const sZ = {
      tools: QZ(39658).c,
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
    const GZ = new class {
      constructor() {
        this.host = sZ
      }
      setHost(ZZ) {
        this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
      }
      supports(ZZ) {
        return this.host.tools.has(ZZ)
      }
      downloadScene(ZZ, fZ) {
        return this.host.downloadScene(ZZ, fZ)
      }
      setAmbientLightIntensity(ZZ) {
        return this.host.setAmbientLightIntensity(ZZ)
      }
      capturePhoto(ZZ, fZ, QZ) {
        return this.host.capturePhoto(ZZ, fZ, QZ)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, aZ.ib)((() => {
      GZ.setHost(sZ)
    }))
  },
  39902: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => NZ
    });
    var aZ = QZ(2017),
      sZ = QZ(4822);

    function GZ(ZZ) {
      var fZ;
      return {
        ...sZ.c.store,
        yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
      }
    }

    function pZ(ZZ, fZ) {
      ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
        console.error("Couldn't open the preview", ZZ)
      })) : fZ(ZZ)
    }
    class yZ {
      constructor(ZZ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
          this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
        }))
      }
      show(ZZ) {
        var fZ;
        this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
      }
      resize(ZZ, fZ) {
        var QZ;
        this.size = {
          width: ZZ,
          height: fZ
        }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    class rZ {
      constructor(ZZ) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
          if (this.closed) ZZ.close();
          else {
            this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
            for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
            null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
      }
      setCosmetic(ZZ, fZ) {
        var QZ;
        this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
      }
      setNametag(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
      }
      playEmote(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
      }
      setArmour(ZZ) {
        var fZ;
        this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
      }
      showScene(ZZ) {
        var fZ;
        this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
      }
      setParked(ZZ) {
        var fZ;
        this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
      }
      setStill(ZZ) {
        var fZ;
        this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
      }
      setOrbit(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
      }
      resetCamera() {
        var ZZ;
        null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
      }
      setZoom(ZZ) {
        var fZ;
        null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
      }
      async untilDrawn(ZZ) {
        var fZ;
        await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
      }
      async untilShown() {
        var ZZ, fZ;
        await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
      }
      lastShown() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
      }
      drawWaitState() {
        var ZZ, fZ, QZ;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
      }
      cantDraw() {
        var ZZ, fZ, QZ;
        return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
      }
      resize() {
        for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
      }
      close() {
        var ZZ;
        this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
      }
    }
    const NZ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ZZ) {
        this.host = ZZ
      }
      setDefaultHost(ZZ) {
        this.makeDefault = ZZ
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
      openMob(ZZ) {
        return new yZ(this.current().openMob(ZZ))
      }
      openPet(ZZ) {
        return new yZ(this.current().openPet(ZZ))
      }
      openMobLineup(ZZ) {
        return new yZ(this.current().openMobLineup(ZZ))
      }
      client() {
        return this.current().client
      }
      openCharacter(ZZ, fZ) {
        return new rZ(this.current().openCharacter(ZZ, fZ))
      }
    }
  },
  39895: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.d,
      g: () => GZ,
      j: () => aZ.h
    });
    var aZ = QZ(39902);
    class sZ {
      constructor() {
        this.client = "wasm"
      }
      open(ZZ) {
        return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
          const fZ = aZ.h.hostNow();
          if (fZ === this) throw new Error("the wasm client's previews set no host");
          return ZZ(fZ)
        }))
      }
      openMob(ZZ) {
        return this.open((fZ => fZ.openMob(ZZ)))
      }
      openPet(ZZ) {
        return this.open((fZ => fZ.openPet(ZZ)))
      }
      openMobLineup(ZZ) {
        return this.open((fZ => fZ.openMobLineup(ZZ)))
      }
      openCharacter(ZZ, fZ) {
        return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
      }
    }

    function GZ(ZZ) {
      return aZ.h.openMobLineup(ZZ)
    }
    aZ.h.setDefaultHost((() => new sZ))
  },
  39818: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => GZ
    });
    const aZ = new Map;

    function sZ(ZZ) {
      var fZ;
      return null === ZZ ? null : null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
    }

    function GZ(ZZ, fZ) {
      return aZ.set(ZZ, fZ), () => {
        aZ.get(ZZ) === fZ && aZ.delete(ZZ)
      }
    }
  },
  13541: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(1756),
      GZ = QZ(116);
    const pZ = {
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

    function yZ() {
      return (0, GZ.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ZZ, fZ) {
        var QZ;
        if (!this.deps.enabled()) return;
        const aZ = pZ[ZZ],
          sZ = null !== fZ && void 0 !== fZ ? fZ : aZ.pattern;
        if (null === sZ) return void console.warn("No vibration pattern for", ZZ);
        const GZ = this.deps.now();
        GZ - this.lastAnyAt < 40 && aZ.priority < this.playingPriority || GZ - (null !== (QZ = this.lastAt.get(ZZ)) && void 0 !== QZ ? QZ : -1 / 0) < aZ.minGapMs || GZ < this.playingUntil && aZ.priority < this.playingPriority || (this.lastAt.set(ZZ, GZ), this.lastAnyAt = GZ, this.playingUntil = GZ + sZ.reduce(((ZZ, fZ) => ZZ + fZ), 0), this.playingPriority = aZ.priority, this.deps.vibrate(sZ))
      }
    }({
      vibrate: ZZ => {
        navigator.vibrate([...ZZ])
      },
      now: () => performance.now(),
      enabled: () => yZ() && aZ.e.get("isTouchScreen") && aZ.e.get("clientEscMenuOptions").vibration && !(0, sZ.f)()
    })
  },
  8626: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return pZ(ZZ, fZ)
    }

    function sZ(ZZ, fZ) {
      return pZ(GZ(ZZ), GZ(fZ))
    }

    function GZ(ZZ) {
      var fZ, QZ, aZ, sZ, GZ;
      return {
        textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
        modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
        skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
        customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
      }
    }

    function pZ(ZZ, fZ) {
      if (ZZ === fZ) return !0;
      if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
      const QZ = ZZ,
        aZ = fZ,
        sZ = Object.keys(QZ);
      return sZ.length === Object.keys(aZ).length && sZ.every((ZZ => Object.prototype.hasOwnProperty.call(aZ, ZZ) && pZ(QZ[ZZ], aZ[ZZ])))
    }
    QZ.d(fZ, {
      d: () => sZ,
      e: () => aZ
    })
  },
  8618: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(3085),
      sZ = QZ(8626);
    let GZ = null;

    function pZ(ZZ) {
      GZ = {
        pack: ZZ.metaData.id === aZ.e ? null : ZZ
      }
    }

    function yZ(ZZ) {
      return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
    }
  },
  13401: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return !ZZ.hidden && (fZ || !ZZ.isRewardedAd)
    }

    function sZ(ZZ) {
      return "object" === typeof ZZ ? ZZ.option : ZZ
    }

    function GZ(ZZ, fZ) {
      var QZ;
      if ("dropdown" === (null === (QZ = ZZ.userInput) || void 0 === QZ ? void 0 : QZ.type) && "object" === typeof ZZ.userInput.dropdownOptions[0]) {
        for (const QZ of ZZ.userInput.dropdownOptions)
          if (sZ(QZ) === fZ) return "object" === typeof QZ ? QZ.cost : ZZ.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ZZ, "input:", fZ)
      }
      return ZZ.cost
    }

    function pZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = null !== (aZ = QZ.excludedPlayers) && void 0 !== aZ ? aZ : [fZ];
      return ZZ.filter((ZZ => !sZ.includes(ZZ)))
    }
    QZ.d(fZ, {
      b: () => GZ,
      d: () => sZ,
      f: () => pZ,
      g: () => aZ
    })
  },
  39848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ
    });
    const aZ = "bedwarsQuickBuy",
      sZ = ["damage", "protection", "generator"]
  },
  39768: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);