export const id = 105;
export const ids = [105, 275, 276];
export const modules = {
  38817: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      d: () => lE,
      g: () => UE,
      j: () => pE
    });
    var uE = XE(460),
      OE = XE(38819);

    function pE(EE) {
      return Object.entries(EE).sort(((EE, mE) => mE[1] - EE[1]))
    }

    function lE(EE, mE) {
      var XE, uE;
      return null !== (XE = null === mE || void 0 === mE || null === (uE = mE[EE]) || void 0 === uE ? void 0 : uE.icon) && void 0 !== XE ? XE : `${EE} Enchantment`
    }

    function UE(EE, mE) {
      var XE;
      return `${EE}\xa0${null!==(XE=(0,uE.v)(mE))&&void 0!==XE?XE:mE}`
    }

    function DE(EE, mE, XE) {
      const DE = pE(mE),
        qE = (0, uE.gb)(EE);
      qE.push(EE ? "\n\n" : "\n");
      for (const [uE, OE] of DE) qE.push({
        icon: lE(uE, XE),
        style: {
          fontSize: "1.5rem"
        }
      }), qE.push({
        str: `${UE(uE,OE)}\n`
      });
      qE.push({
        str: "\n"
      });
      for (const [uE, pE] of DE) {
        var CE, IE;
        const EE = lE(uE, XE),
          mE = null !== (CE = null === XE || void 0 === XE || null === (IE = XE[uE]) || void 0 === IE ? void 0 : IE.description) && void 0 !== CE ? CE : (0, OE.e)(uE);
        qE.push({
          icon: EE,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), qE.push({
          str: mE,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), qE.push({
          str: "\n"
        })
      }
      return qE
    }
  },
  38883: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => AE,
      d: () => cE,
      f: () => LE,
      j: () => IE,
      n: () => oE,
      r: () => eE,
      v: () => ME,
      y: () => PE,
      A: () => JE
    });
    var uE = XE(743),
      OE = XE(787),
      pE = XE(3285),
      lE = XE(170);
    const UE = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');
    var DE = XE(38891),
      qE = XE(6498);
    const CE = 420,
      IE = 200,
      cE = .146,
      LE = 16;

    function ME(EE, mE) {
      const XE = (EE - 2 * LE) / qE.d,
        uE = Math.floor(Math.min(mE, CE, XE));
      return uE >= IE ? uE : 0
    }

    function eE(EE, mE) {
      const XE = EE.slice(-uE.e.length),
        OE = new Uint32Array(uE.e.length);
      for (let lE = 0; lE < uE.e.length; lE++) {
        var pE;
        const EE = null !== (pE = XE[lE]) && void 0 !== pE ? pE : null,
          uE = null === EE ? void 0 : mE(EE.name);
        void 0 !== uE && (OE[lE] = uE | TE(EE) << 16)
      }
      return OE
    }
    const AE = 15;

    function PE(EE, mE, XE) {
      return XE || !EE && !mE ? "still" : EE && mE ? "glint_animated" : EE ? "glint" : "animated"
    }

    function oE(EE) {
      return EE.some((EE => EE >>> 16 > 0))
    }

    function JE(EE) {
      const mE = void 0 !== EE.pet && null !== (0, DE.k)(EE.pet),
        XE = void 0 !== EE.aura && null !== (0, DE.g)(EE.aura);
      return !(!mE && !XE) || OE.y.some((mE => {
        var XE, uE;
        const OE = EE[mE],
          DE = void 0 === OE || null === (XE = (0, pE.i)(mE, OE)) || void 0 === XE ? void 0 : XE.attachments;
        return null !== (uE = null === DE || void 0 === DE ? void 0 : DE.some((EE => {
          var mE, XE;
          return void 0 !== EE.animation || void 0 !== (XE = null !== (mE = EE.texture) && void 0 !== mE ? mE : EE.modelGlb, (0, lE.e)(UE, XE))
        }))) && void 0 !== uE && uE
      }))
    }

    function TE(EE) {
      var mE, XE;
      const uE = null === EE || void 0 === EE || null === (mE = EE.attributes) || void 0 === mE || null === (XE = mE.customAttributes) || void 0 === XE ? void 0 : XE.enchantmentTier,
        OE = "string" === typeof uE ? /^Tier ([1-5])$/.exec(uE) : null;
      return null === OE ? 0 : Number(OE[1])
    }
  },
  38823: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => cE,
      e: () => yE,
      g: () => JE,
      k: () => CE,
      n: () => TE,
      o: () => LE,
      p: () => eE,
      r: () => oE,
      v: () => IE,
      w: () => ME
    });
    var uE = XE(743),
      OE = XE(452),
      pE = XE(756),
      lE = XE(460),
      UE = XE(3917),
      DE = XE(38831),
      qE = XE(38817);

    function CE(EE, mE) {
      var XE;
      let {
        player: uE,
        chestOrCreative: OE
      } = EE;
      var pE;
      return mE < uE.length ? null !== (pE = uE[mE]) && void 0 !== pE ? pE : null : null !== (XE = OE[mE - uE.length]) && void 0 !== XE ? XE : null
    }

    function IE(EE, mE) {
      var XE, OE;
      const pE = EE.player.length;
      if (mE >= pE || !EE.chest) return [0, pE - uE.e.length];
      const [lE, UE] = null !== (XE = null === (OE = (0, DE.d)(EE.chest.type)) || void 0 === OE ? void 0 : OE.quickMoveRange) && void 0 !== XE ? XE : [0, EE.chest.numSlots];
      return [pE + lE, pE + UE]
    }

    function cE(EE) {
      var mE;
      return null !== (mE = EE.amount) && void 0 !== mE ? mE : 0
    }

    function LE(EE) {
      return 0 === EE.button || void 0 === EE.button
    }

    function ME(EE) {
      return !!EE.shiftKey
    }

    function eE(EE) {
      return "touches" in EE || "touch" === EE.pointerType || "pen" === EE.pointerType
    }
    const AE = new Set,
      PE = 50;

    function oE(EE, mE) {
      var XE;
      const uE = null === (XE = EE[mE]) || void 0 === XE ? void 0 : XE.displayName;
      return (0, pE.H)(uE) ? "string" !== typeof mE ? "" : (!AE.has(mE) && AE.size < PE && (AE.add(mE), console.warn(`No item called "${mE}", so its hover shows the name as given`)), mE) : uE
    }

    function JE(EE, mE, XE) {
      var uE, DE, CE, IE, cE, LE, ME, eE, AE, PE, JE, TE, yE, bE;
      const HE = EE.attributes,
        hE = null !== (uE = null === (DE = mE[EE.name]) || void 0 === DE ? void 0 : DE.rootName) && void 0 !== uE ? uE : EE.name,
        jE = null !== (CE = null !== (IE = HE.customDisplayName) && void 0 !== IE ? IE : null === (cE = mE[EE.name]) || void 0 === cE ? void 0 : cE.displayName) && void 0 !== CE ? CE : oE(mE, hE);
      let zE = jE;
      const QE = null === (LE = HE.customAttributes) || void 0 === LE ? void 0 : LE.enchantmentTier;
      QE && (zE = (0, lE.gb)(jE, {
        colour: lE.Y[QE]
      }));
      const SE = null !== (ME = null !== (eE = null !== (AE = function(EE, mE) {
        var XE;
        if (void 0 === EE || null !== (XE = mE.customAttributes) && void 0 !== XE && XE.author) return EE;
        const uE = (0, OE.Jc)(EE);
        return uE.every((EE => "string" === typeof EE)) ? EE : uE.map((EE => "string" === typeof EE ? EE : {
          icon: EE.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(HE.customDescription, HE)) && void 0 !== AE ? AE : null === (PE = mE[EE.name]) || void 0 === PE ? void 0 : PE.description) && void 0 !== eE ? eE : null === (JE = mE[hE]) || void 0 === JE ? void 0 : JE.description) && void 0 !== ME ? ME : "";
      let iE = SE;
      if (null !== (TE = HE.customAttributes) && void 0 !== TE && TE.enchantments) iE = (0, qE.b)(SE, HE.customAttributes.enchantments, HE.customAttributes.enchantmentData);
      else if (XE[hE]) iE = (0, lE.gb)(SE), iE.push({
        str: "\n"
      }), iE.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (yE = HE.customAttributes) && void 0 !== yE && yE.mobSettings) {
        var sE, RE;
        const EE = HE.customAttributes.mobSettings;
        var BE, fE;
        if (iE = [], (0, pE.H)(HE.customAttributes.health) || (iE.push({
            str: "\n"
          }), iE.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), iE.push({
            str: " "
          }), iE.push({
            str: HE.customAttributes.health.toString()
          }), (0, pE.H)(EE.maxHealth) || (iE.push({
            str: "/"
          }), iE.push({
            str: EE.maxHealth.toString()
          }))), !(0, pE.H)(EE.attackDamage) && EE.attackDamage > 0 && (iE.push({
            str: "\n"
          }), iE.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), iE.push({
            str: " "
          }), iE.push({
            str: EE.attackDamage.toString()
          })), !(0, pE.H)(EE.secondaryAttackDamage) && EE.secondaryAttackDamage > 0 && (iE.push({
            str: "\n"
          }), iE.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), iE.push({
            str: " "
          }), iE.push({
            str: EE.secondaryAttackDamage.toString()
          })), (0, pE.H)(EE.baseRunningSpeed) || (iE.push({
            str: "\n"
          }), iE.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), iE.push({
            str: " "
          }), iE.push({
            str: EE.baseRunningSpeed.toFixed(2)
          })), "Saddled" === EE.metaInfo) iE.push({
          str: "\n"
        }), iE.push({
          str: {
            translationKey: "general:has"
          }
        }), iE.push({
          str: " "
        }), iE.push({
          icon: null !== (BE = null === (fE = EE.tameInfo) || void 0 === fE ? void 0 : fE.saddleItemName) && void 0 !== BE ? BE : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (iE.push({
            str: "\n"
          }), iE.push({
            str: "\n"
          }), EE.petInfo && null !== (sE = EE.tameInfo) && void 0 !== sE && sE.supportsFriendship) {
          const mE = UE.c.getIconsFromFriendshipPoints(EE.petInfo.friendshipPoints);
          for (const EE of mE) iE.push({
            icon: EE,
            style: {
              fontSize: "1.5em"
            }
          });
          iE.push({
            str: "\n"
          });
          const XE = UE.c.getMobHungerLevel(EE.petInfo.lastFedAt);
          for (const EE of UE.c.hungerLevelIcons[XE]) iE.push({
            icon: EE,
            style: {
              fontSize: "1.5em"
            }
          });
          iE.push({
            str: " "
          }), iE.push({
            str: UE.c.hungerLevelTranslations[XE],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (EE.tameInfo && null !== (RE = EE.tameInfo) && void 0 !== RE && RE.supportsFriendship) {
          var KE, gE;
          let mE = null !== (KE = EE.tameInfo.likedFoods) && void 0 !== KE ? KE : [];
          iE.push({
            str: "\n"
          }), iE.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: UE.c.feedTextColours[UE.c.MobFoodType.Superliked]
            }
          }), iE.push({
            str: " "
          }), null !== (gE = EE.petInfo) && void 0 !== gE && gE.superlikedFoodKnown ? (iE.push({
            icon: EE.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), mE = mE.filter((mE => mE !== EE.petInfo.superlikedFood))) : iE.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), iE.push({
            str: "\n"
          }), iE.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: UE.c.feedTextColours[UE.c.MobFoodType.Liked]
            }
          }), iE.push({
            str: " "
          });
          for (const EE of mE) iE.push({
            icon: EE,
            style: {
              fontSize: "1.5em"
            }
          });
          iE.push({
            str: "\n"
          }), iE.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: UE.c.feedTextColours[UE.c.MobFoodType.Neutral]
            }
          }), iE.push({
            str: " "
          });
          for (const XE of null !== (WE = EE.tameInfo.neutralFoods) && void 0 !== WE ? WE : []) {
            var WE;
            iE.push({
              icon: XE,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          iE.push({
            str: "\n"
          }), iE.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: UE.c.feedTextColours[UE.c.MobFoodType.Disliked]
            }
          }), iE.push({
            str: " "
          });
          for (const XE of null !== (xE = EE.tameInfo.dislikedFoods) && void 0 !== xE ? xE : []) {
            var xE;
            iE.push({
              icon: XE,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        iE.length > 0 ? (iE.shift(), iE.unshift(...(0, lE.gb)(SE))) : iE = (0, lE.gb)(SE)
      }
      return {
        name: zE,
        desc: iE,
        fontStyle: null !== (bE = HE.customAttributes) && void 0 !== bE && bE.author ? "italic" : "normal"
      }
    }

    function TE(EE, mE, XE, uE) {
      const OE = CE(EE, XE),
        pE = CE(EE, uE);
      if (!OE) return !1;
      const lE = mE[OE.name].armourReduction,
        UE = mE[pE.name].armourReduction;
      if (UE === lE) {
        var DE, qE, IE, cE;
        const EE = null !== (DE = null === (qE = OE.attributes.customAttributes) || void 0 === qE ? void 0 : qE.enchantmentTier) && void 0 !== DE ? DE : "Tier 0",
          mE = null !== (IE = null === (cE = pE.attributes.customAttributes) || void 0 === cE ? void 0 : cE.enchantmentTier) && void 0 !== IE ? IE : "Tier 0";
        return parseInt(EE.replace("Tier ", "")) >= parseInt(mE.replace("Tier ", ""))
      }
      return lE > UE
    }

    function yE(EE) {
      let mE;
      if ("number" === typeof EE) {
        const XE = document.querySelector(`[data-inven-idx="${EE}"]`);
        if (!XE) return null;
        mE = XE.getBoundingClientRect()
      } else mE = EE.getBoundingClientRect();
      return {
        x: mE.left + mE.width / 2,
        y: mE.top + mE.height / 2
      }
    }
  },
  38673: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => LE,
      d: () => ME,
      f: () => eE
    });
    var uE = XE(1607),
      OE = XE(86),
      pE = XE(38681),
      lE = XE(1806),
      UE = XE(7006),
      DE = XE(4198),
      qE = XE(129),
      CE = XE(2682),
      IE = XE(2001),
      cE = XE(1412);

    function LE(EE) {
      let {
        show: mE,
        onClose: XE
      } = EE;
      const {
        requestedGameNameWithVariation: OE,
        lobbyName: pE,
        shownLobbyName: lE
      } = (0, CE.k)("connectedGame"), LE = (0, DE.c)(OE, pE, !1);
      return qE.featureFlags.canUseInviteLinks && (0, cE.jsx)(UE.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: mE,
        close: XE,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, cE.jsxs)(uE.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, cE.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, cE.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, cE.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === LE ? (0, cE.jsx)(IE.b, {}) : LE, (0, cE.jsx)("br", {}), "Lobby Name: ", lE, (0, cE.jsx)("br", {}), (0, cE.jsx)("br", {}), (0, cE.jsx)("br", {}), (0, cE.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, cE.jsx)(ME, {})]
        })
      })
    }

    function ME() {
      var EE;
      const mE = null !== (EE = eE(qE.featureFlags.canUseInviteLinks)) && void 0 !== EE ? EE : "Loading Link...";
      return qE.featureFlags.canUseInviteLinks && (0, cE.jsx)(pE.c, {
        text: mE
      })
    }

    function eE(EE) {
      const [mE, XE] = (0, OE.useState)(null);
      return (0, OE.useEffect)((() => {
        if (!EE) return;
        let mE = !0;
        return (0, lE.D)().then((EE => {
          mE && XE(EE)
        })).catch((EE => {
          console.error("Failed to get invite link:", EE)
        })), () => {
          mE = !1
        }
      }), [EE]), mE
    }
  },
  38594: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => PE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(105),
      UE = XE(38596),
      DE = XE(38587),
      qE = XE(10185),
      CE = XE(5262),
      IE = XE(5044),
      cE = XE(1433),
      LE = XE(38600),
      ME = XE(1184),
      eE = XE(5268),
      AE = XE(1412);

    function PE(EE) {
      let {
        tabs: mE,
        value: XE,
        onChange: uE,
        ariaLabel: PE,
        reselectable: oE,
        rowRef: JE,
        swipeable: TE = !1,
        dropdown: yE = !1
      } = EE;
      const bE = (0, pE.useRef)(null),
        HE = null !== JE && void 0 !== JE ? JE : bE,
        {
          tabs: hE,
          body: jE,
          pageTabs: zE
        } = (0, pE.useContext)(DE.f);
      (0, qE.f)(jE, TE && null !== hE, (EE => {
        const OE = mE.findIndex((EE => EE.value === XE)),
          pE = mE[OE + EE];
        void 0 !== pE && uE(pE.value)
      }));
      const QE = (0, ME.q)(cE.r) || yE || zE,
        SE = zE && mE.length < 2;
      if ((0, LE.d)(HE, {
          attached: null !== hE && !SE
        }), (0, pE.useLayoutEffect)((() => {
          const EE = HE.current,
            mE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".SegmentedToggleOptionSelected");
          EE && mE && (0, eE.c)(EE, mE, "x")
        }), [XE, hE, HE, QE]), null === hE || SE) return null;
      const iE = mE.map((EE => ({
        value: EE.value,
        label: (0, AE.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": EE.value,
          children: [(0, AE.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, AE.jsx)(UE.b, {
              icon: EE.icon
            })
          }), (0, AE.jsx)("span", {
            className: "MenuBarTabLabel",
            children: EE.label
          })]
        }),
        ariaLabel: EE.label
      })));
      return (0, lE.createPortal)((0, AE.jsxs)("div", {
        ref: HE,
        className: OE()({
          MenuBarTabsDropdown: QE,
          MenuBarTabs: !QE
        }),
        children: [QE && (0, AE.jsx)(CE.e, {
          options: iE,
          value: XE,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: EE => {
            uE(EE.value)
          }
        }), !QE && (0, AE.jsx)(IE.c, {
          options: iE,
          value: XE,
          padTabs: "2",
          ariaLabel: PE,
          reselectable: oE,
          onChange: uE
        })]
      }), hE)
    }
  },
  38592: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME,
      e: () => eE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(38587),
      UE = XE(38594),
      DE = XE(38608),
      qE = XE(38613),
      CE = XE(1433),
      IE = XE(1184),
      cE = XE(5268),
      LE = XE(1412);
    const ME = (0, pE.forwardRef)((function(EE, mE) {
      let {
        className: XE,
        bleed: uE = !1,
        clearFoot: pE = !1,
        ...lE
      } = EE;
      return (0, LE.jsx)("div", {
        ref: mE,
        className: OE()("FullScreenMenu", {
          FullScreenMenuBleed: uE,
          FullScreenMenuClearFoot: pE
        }, XE),
        ...lE
      })
    }));

    function eE(EE) {
      let {
        tabs: mE,
        value: XE,
        onChange: uE,
        ariaLabel: ME,
        reselectable: eE = !1,
        swipeable: AE = !1,
        tabsRef: PE,
        tallTabs: oE = !1,
        children: JE
      } = EE;
      const TE = (0, IE.q)(CE.f),
        {
          pageTabs: yE
        } = (0, pE.useContext)(lE.f);
      (0, lE.j)(!TE && !yE);
      const bE = (0, pE.useRef)(null),
        HE = (0, pE.useCallback)((EE => {
          bE.current = EE, null === PE || void 0 === PE || PE(EE)
        }), [PE]);
      return (0, pE.useLayoutEffect)((() => {
        const EE = bE.current,
          mE = null === EE || void 0 === EE ? void 0 : EE.querySelector(".ActiveMenuSideBarBodyTab");
        EE && mE && (0, cE.c)(EE, mE, "y")
      }), [XE, TE]), (0, LE.jsxs)("div", {
        className: OE()("TabbedMenu", {
          TabbedMenuTabsInBar: TE,
          TabbedMenuUnderBar: yE && !TE
        }),
        children: [TE && (0, LE.jsx)(UE.d, {
          tabs: mE,
          value: XE,
          onChange: uE,
          ariaLabel: ME,
          reselectable: eE,
          swipeable: AE,
          dropdown: !0
        }), !TE && (0, LE.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!yE && (0, LE.jsx)(DE.d, {
            place: "tabs"
          }), (0, LE.jsx)("div", {
            ref: HE,
            className: "TabbedMenuTabs",
            children: (0, LE.jsx)(qE.d, {
              items: mE.map((EE => ({
                id: EE.value,
                title: EE.label,
                icon: EE.icon,
                redDot: !1
              }))),
              selectedItemId: XE,
              ariaLabel: ME,
              onClick: EE => {
                (EE !== XE || eE) && uE(EE)
              },
              tall: oE
            })
          })]
        }), (0, LE.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: JE
        })]
      })
    }
  },
  38608: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => eE,
      d: () => AE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(25),
      UE = XE(12735),
      DE = XE(1394),
      qE = XE(1403),
      CE = XE(1401),
      IE = XE(1530),
      cE = XE(1897),
      LE = XE(1991),
      ME = XE(1412);

    function eE(EE) {
      let {
        className: mE,
        labelClassName: XE,
        quiet: uE,
        titled: OE,
        analyticsClick: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)(), DE = lE("settingsMenu:exitGame");
      return (0, ME.jsx)(LE.P, {
        quiet: uE,
        className: mE,
        analyticsClick: pE,
        title: OE ? DE : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, UE.d)()
        },
        children: (0, ME.jsxs)("span", {
          className: XE,
          children: [(0, ME.jsx)(cE.d, {
            name: "right-from-bracket"
          }), (0, ME.jsx)("span", {
            className: "LeaveLobbyText",
            children: DE
          })]
        })
      })
    }
    const AE = (0, uE.memo)((function(EE) {
      let {
        place: mE
      } = EE;
      const {
        gameState: XE
      } = (0, lE.m)(["gameState"]), uE = (0, CE.N)((0, qE.c)((0, DE.j)()));
      return "inGame" !== XE || "page" !== (null === uE || void 0 === uE ? void 0 : uE.kind) ? null : (0, ME.jsx)(eE, {
        quiet: !0,
        className: pE()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === mE,
          MenuPageLeaveOnTabs: "tabs" === mE
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === mE,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, CE.q)(uE)
        }
      })
    }))
  },
  38798: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => qE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(2682),
      UE = XE(1412);

    function DE(EE) {
      const mE = Math.floor(EE / 3600),
        XE = Math.floor(EE % 3600 / 60),
        uE = Math.floor(EE % 60),
        OE = `${XE.toString().padStart(2,"0")}:${uE.toString().padStart(2,"0")}`;
      return mE > 0 ? `${mE}:${OE}` : OE
    }
    const qE = (0, uE.memo)((function(EE) {
      let {
        className: mE
      } = EE;
      const {
        recording: XE,
        seconds: uE
      } = (0, lE.k)("replayRecorder");
      return XE ? (0, UE.jsxs)("div", {
        className: pE()("RecordingIndicator", mE),
        "data-camera-keeper": "",
        children: [(0, UE.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, UE.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, UE.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: DE(uE)
        })]
      }) : null
    }))
  },
  38992: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1412);
    const lE = 21,
      UE = 2 * Math.PI * lE;

    function DE(EE) {
      let {
        tier: mE,
        state: XE,
        progress: uE,
        size: DE = "large"
      } = EE;
      const qE = OE()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === DE,
        SeasonPassTierNodeLarge: "large" === DE,
        SeasonPassTierNodeReached: "reached" === XE,
        SeasonPassTierNodeEarning: "earning" === XE
      });
      if ("earning" !== XE || "large" === DE) return (0, pE.jsx)("span", {
        className: qE,
        children: (0, pE.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: mE
        })
      });
      const CE = Math.max(0, Math.min(1, uE));
      return (0, pE.jsxs)("span", {
        className: qE,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * CE),
        children: [(0, pE.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, pE.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, pE.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: lE
          }), (0, pE.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: lE,
            strokeDasharray: `${CE*UE} ${UE}`,
            transform: "rotate(-90 28 28)"
          }), (0, pE.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, pE.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: mE
        })]
      })
    }
  },
  8082: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(8038),
      UE = XE(2001),
      DE = XE(1530),
      qE = XE(6188),
      CE = XE(6346),
      IE = XE(1897),
      cE = XE(6197),
      LE = XE(8089),
      ME = XE(8091),
      eE = XE(1412);

    function AE(EE) {
      let {
        folderName: mE,
        onTexturePackUpdated: OE,
        disabled: AE = !1,
        maxFileSizeMb: PE,
        packOwner: oE
      } = EE;
      const {
        t: JE
      } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
      async function QE(EE) {
        yE(!0);
        try {
          const mE = await (0, qE.m)(EE);
          if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
          if (void 0 !== PE) {
            const EE = JSON.stringify(mE).length / 1048576;
            if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
              size: EE.toFixed(1),
              max: PE
            }))
          }
          HE(null), jE(null), OE(mE), zE.current = mE,
            function(EE, mE) {
              const uE = EE.modelOverrides;
              uE && XE.e(292).then((() => XE(39104))).then((XE => {
                let {
                  packDisplayName: OE,
                  refusedPackModels: pE,
                  packModelSummary: lE
                } = XE;
                const UE = OE(EE.metaData);
                mE(lE(UE, pE(UE, uE, !1)))
              })).catch((EE => {
                console.error("Checking the texture pack's models failed:", EE)
              }))
            }(mE, (EE => {
              zE.current === mE && jE(EE)
            }))
        } catch (mE) {
          if (mE instanceof cE.e) {
            const EE = "customTexturePack:invalidPack" !== mE.translationKey || (0, ME.h)() ? mE.translationKey : "customTexturePack:invalidPackZip";
            HE((0, LE.h)(JE, EE, mE.params))
          } else console.error("Couldn't read the texture pack", mE), HE(JE("customTexturePack:errorTitle"))
        } finally {
          yE(!1)
        }
      }
      const {
        getRootProps: SE,
        getInputProps: iE,
        isDragActive: sE,
        open: RE
      } = (0, lE.d)({
        onDrop: QE,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: AE
      });
      return (0, eE.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, eE.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), bE && (0, eE.jsxs)("div", {
          className: "CustomTextureError",
          children: [JE("general:error"), ": ", bE]
        }), hE && (0, eE.jsx)("div", {
          className: "CustomTextureError",
          children: hE
        }), (0, eE.jsxs)("div", {
          ...SE({
            className: pE()("CustomTextureFolderUpload", {
              ActiveDrag: sE,
              Disabled: AE
            })
          }),
          children: [(0, eE.jsx)("input", {
            ...iE({
              webkitdirectory: "true"
            })
          }), TE && (0, eE.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, eE.jsx)(UE.b, {})
          }), !TE && !sE && mE && (0, eE.jsxs)(eE.Fragment, {
            children: [(0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, eE.jsx)(IE.d, {
                name: "folder-image"
              })
            }), (0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: mE
            })]
          }), !TE && (sE || !mE) && (0, eE.jsxs)(eE.Fragment, {
            children: [(0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, eE.jsx)(IE.d, {
                name: "up-from-bracket"
              })
            }), (0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: JE((0, ME.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !TE && (0, eE.jsx)(ME.d, {
            disabled: AE,
            openFolderPicker: RE,
            onFiles: EE => {
              QE(EE)
            }
          })]
        })]
      })
    }
  },
  8091: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      h: () => qE
    });
    var uE = XE(86),
      OE = XE(1991),
      pE = XE(1530),
      lE = XE(129),
      UE = XE(6125),
      DE = XE(1412);

    function qE() {
      return !(0, lE.isMobile)()
    }

    function CE(EE) {
      let {
        disabled: mE,
        openFolderPicker: XE,
        onFiles: lE
      } = EE;
      const {
        t: CE
      } = (0, pE.F)(), IE = (0, uE.useRef)(null);
      return (0, DE.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, DE.jsx)("input", {
          ref: IE,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(EE) {
            const mE = Array.from(EE.target.files);
            EE.target.value = "", lE(mE)
          }
        }), qE() && (0, DE.jsx)(OE.f, {
          disabled: mE,
          onClick: XE,
          children: CE("general:chooseFolder")
        }), (0, DE.jsx)(OE.f, {
          disabled: mE,
          onClick: () => {
            (0, UE.h)(IE.current)
          },
          children: CE("general:chooseZip")
        })]
      })
    }
  },
  8077: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => eE,
      f: () => AE
    });
    var uE = XE(6188),
      OE = XE(3007),
      pE = XE(86),
      lE = XE(1392),
      UE = XE.n(lE),
      DE = XE(1607),
      qE = XE(2001),
      CE = XE(6181),
      IE = XE(1850),
      cE = XE(8082),
      LE = XE(8100),
      ME = XE(1412);

    function eE() {
      var EE;
      const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);

      function XE(EE) {
        CE.c.setFromJson(EE, "player");
        const XE = CE.c.saveTexturePack(),
          uE = CE.c.toJson();
        XE.then((EE => {
          EE && (0, LE.e)(uE)
        })), mE()
      }
      async function lE(EE) {
        if (CE.c.getId() !== EE.metaData.id) {
          if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
            const EE = IE.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await EE.getResult()) return
          }
          XE(EE)
        }
      }
      const UE = uE.d,
        DE = [UE, ...Object.values(OE.q).filter((EE => EE !== UE))];
      return (0, ME.jsx)(ME.Fragment, {
        children: (0, ME.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ME.jsx)("div", {
            className: "TexturePackList",
            children: DE.map((EE => (0, ME.jsx)(AE, {
              id: EE,
              isSelected: EE === CE.c.getId(),
              setSelected: lE
            }, EE)))
          }), CE.c.getId() === OE.q.CUSTOM && (0, ME.jsx)(cE.e, {
            folderName: null !== (EE = CE.c.getFromFolderName()) && void 0 !== EE ? EE : null,
            onTexturePackUpdated: function(EE) {
              XE(EE)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function AE(EE) {
      let {
        id: mE,
        isSelected: XE,
        setSelected: lE,
        disabled: CE = !1
      } = EE;
      const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
      return (0, pE.useEffect)((() => {
        (0, uE.k)(mE).then((EE => {
          var mE;
          EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
        })).catch((EE => {
          console.warn(`Failed to fetch texture pack ${mE}`, EE)
        }))
      }), [mE]), (0, ME.jsxs)(DE.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": CE || void 0,
        className: UE()("TexturePack", {
          Selected: XE,
          Custom: mE === OE.q.CUSTOM,
          Disabled: CE
        }),
        onClick: () => {
          IE || CE || lE(TE.current)
        },
        children: [(0, ME.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: oE ? `url(${oE})` : void 0
          }
        }), IE && (0, ME.jsx)("div", {
          className: "TexturePackName",
          children: (0, ME.jsx)(qE.b, {})
        }), !IE && LE && (0, ME.jsx)("div", {
          className: "TexturePackName",
          children: LE
        }), !IE && AE && (0, ME.jsx)("div", {
          className: "TexturePackAuthor",
          children: AE
        })]
      })
    }
  },
  8089: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      f: () => lE,
      h: () => pE
    });
    var uE = XE(5766);
    const OE = [EE => EE.strict ? "strict" : "nonStrict", EE => EE.program];

    function pE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uE = {};
      for (const OE in XE) uE[OE] = `\0${OE}\0`;
      return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
    }

    function lE(EE) {
      return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
    }

    function UE(EE) {
      const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
      if (0 === mE.size) return [];
      const XE = CE([...mE.values()]);
      return 0 === XE[0].length ? [] : XE
    }

    function DE(EE) {
      return OE.map((mE => mE(EE)))
    }
    const qE = OE.map((EE => new Set(uE.e.map(EE)).size));

    function CE(EE) {
      const mE = OE.map((mE => new Set(EE.map(mE)))),
        XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
        uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
      if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
      let pE = null;
      for (let lE = 0; lE < OE.length; lE++) {
        if (1 === mE[lE].size) continue;
        const XE = IE(EE, OE[lE]).flatMap(CE);
        (null === pE || XE.length < pE.length) && (pE = XE)
      }
      return pE
    }

    function IE(EE, mE) {
      const XE = new Map;
      for (const OE of EE) {
        var uE;
        const EE = mE(OE);
        XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
      }
      return [...XE.values()]
    }
  },
  38681: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(5388),
      OE = XE(1530),
      pE = XE(5421),
      lE = XE(1991),
      UE = XE(1412);

    function DE(EE) {
      let {
        text: mE,
        shareLabel: XE
      } = EE;
      const {
        t: DE
      } = (0, OE.F)(), [qE, CE] = (0, pE.k)(), IE = void 0 !== XE && (0, pE.e)();
      return (0, UE.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, UE.jsx)("div", {
          className: "CopyTextRowText",
          children: mE
        }), (0, UE.jsx)(lE.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            IE ? (0, pE.g)(mE, {
              useShareSheet: !0,
              onOutcome: EE => {
                "copied" === EE && CE()
              }
            }) : ((0, uE.e)(mE).catch((EE => {
              console.error("Failed to copy text:", EE)
            })), CE())
          },
          disabled: qE,
          children: qE ? DE("general:copied") : IE ? XE : DE("general:copy")
        })]
      })
    }
  },
  38613: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2860),
      UE = XE(1991),
      DE = XE(38596),
      qE = XE(1412);

    function CE(EE) {
      let {
        items: mE,
        link: XE,
        onClick: uE,
        selectedItemId: CE,
        padStartsOnTab: IE = !0,
        ariaLabel: cE,
        tall: LE = !1
      } = EE;
      return (0, qE.jsxs)("div", {
        className: OE()("MenuSideBarBody", {
          MenuSideBarBodyTall: LE
        }),
        "data-pad-tabs": "2",
        children: [(0, qE.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": cE,
          children: mE.map((EE => (0, qE.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": EE.id,
            "data-pad-selected": CE === EE.id ? "true" : void 0,
            "data-pad-default-focus": IE && CE === EE.id || void 0,
            "aria-pressed": CE === EE.id,
            className: OE()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: CE === EE.id
            }),
            onMouseDown: UE.cb,
            onClick: () => {
              uE(EE.id)
            },
            children: [void 0 !== EE.icon && (0, qE.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, qE.jsx)(DE.b, {
                icon: EE.icon
              })
            }), (0, qE.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: EE.title
            }), EE.redDot && (0, qE.jsx)(lE.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, EE.id)))
        }), XE && (0, qE.jsxs)("div", {
          ...(0, UE.db)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: XE.onClick,
          children: [(0, qE.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, qE.jsx)(pE.d, {
              name: XE.faIcon
            })
          }), (0, qE.jsx)("div", {
            children: XE.title
          }), (0, qE.jsx)(pE.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  38896: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE
    });
    var uE = XE(769),
      OE = XE(2682),
      pE = XE(4247),
      lE = XE(4198);

    function UE() {
      const {
        requestedGameNameWithVariation: EE,
        gameNameWithVariation: mE,
        lobbyName: XE
      } = (0, OE.k)("connectedGame"), UE = (0, lE.c)(EE, XE, !1), DE = (0, pE.l)("customVariationTitle") || (0, uE.s)(mE || EE || "");
      return null !== UE && DE ? `${UE} ${DE}` : UE
    }
  },
  39006: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(86),
      OE = XE(25),
      pE = XE(1979);

    function lE(EE) {
      const [mE, XE] = (0, uE.useState)((() => OE.e.get("clientEscMenuOptions")[EE]));
      return (0, pE.c)("appManagerUpdated|clientEscMenuOptions", (mE => {
        XE(mE[EE])
      })), mE
    }
  },
  10063: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    var uE = XE(86),
      OE = XE(51);

    function pE(EE, mE) {
      var XE;
      const [pE, lE] = (0, uE.useState)(null !== (XE = OE.f.getItem(EE)) && void 0 !== XE ? XE : mE);
      return [pE, mE => {
        OE.f.setItem(EE, mE), lE(mE)
      }]
    }
  },
  38901: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE
    });
    var uE = XE(86),
      OE = XE(962);
    const pE = 2e3,
      lE = 1e3;

    function UE(EE) {
      let {
        idleOnly: mE = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [XE, UE] = (0, uE.useState)(EE);
      return EE && !XE && UE(!0), (0, uE.useEffect)((() => {
        if (XE) return;
        if (mE) return (0, OE.e)() ? (0, OE.g)((() => {
          UE(!0)
        })) : void 0;
        let EE = !0;
        const uE = () => {
            EE && (EE = !1, UE(!0))
          },
          DE = "function" === typeof window.requestIdleCallback,
          qE = DE ? window.requestIdleCallback(uE, {
            timeout: pE
          }) : void 0,
          CE = setTimeout(uE, DE ? pE : lE);
        return () => {
          EE = !1, clearTimeout(CE), void 0 !== qE && window.cancelIdleCallback(qE)
        }
      }), [XE, mE]), XE
    }
  },
  39014: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    var uE = XE(86);

    function OE(EE, mE) {
      (0, uE.useLayoutEffect)((() => {
        if (!mE) return;
        const XE = document.documentElement.classList;
        return XE.add(EE), () => {
          XE.remove(EE)
        }
      }), [EE, mE])
    }
  },
  38600: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(86);

    function OE(EE) {
      let {
        attached: mE = !0,
        onWheel: XE
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const OE = (0, uE.useRef)(XE);
      OE.current = XE, (0, uE.useEffect)((() => {
        if (!mE) return;
        const XE = EE.current;

        function uE(EE) {
          var mE;
          null === (mE = OE.current) || void 0 === mE || mE.call(OE), Math.abs(EE.deltaY) <= Math.abs(EE.deltaX) || XE.scrollWidth <= XE.clientWidth || (EE.preventDefault(), XE.scrollLeft += EE.deltaY)
        }
        return XE.addEventListener("wheel", uE, {
          passive: !1
        }), () => {
          XE.removeEventListener("wheel", uE)
        }
      }), [EE, mE])
    }
  },
  38858: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      f: () => IE
    });
    var uE = XE(12613),
      OE = XE(33),
      pE = XE(1979),
      lE = XE(38844),
      UE = XE(38850);
    const DE = "bedwarsShopKey";
    let qE = null;

    function CE(EE, mE) {
      const XE = (0, UE.K)(EE, (EE => (0, lE.h)(mE, EE, (0, uE.d)(EE, null))));
      JSON.stringify(XE) !== JSON.stringify(qE) && (qE = XE, OE.n.DI(DE, XE, !0))
    }

    function IE() {
      return (0, pE.f)(DE, qE)
    }
  },
  38850: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => qE,
      C: () => CE,
      F: () => QE,
      J: () => PE,
      K: () => sE,
      O: () => hE,
      R: () => HE,
      T: () => yE,
      W: () => JE,
      d: () => AE,
      g: () => DE,
      k: () => cE,
      n: () => jE,
      r: () => LE,
      v: () => bE,
      z: () => IE
    });
    var uE = XE(38853),
      OE = XE(38844),
      pE = XE(1433);
    const lE = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      UE = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function DE(EE, mE) {
      return (0, pE.r)(EE, mE) ? "upright" : (0, pE.h)(EE, mE) ? "phone" : "wide"
    }

    function qE(EE) {
      return null === EE || "recycle" === EE
    }

    function CE(EE) {
      return "done" === EE || "lost" === EE
    }

    function IE(EE) {
      return Object.keys(EE).some((mE => !!EE[mE].bedwars))
    }

    function cE(EE) {
      const mE = [],
        XE = [];
      for (const uE of (0, OE.o)(EE)) {
        const OE = EE[uE].bedwars;
        OE ? mE.push({
          categoryKey: uE,
          tab: OE.tab
        }) : XE.push({
          categoryKey: uE,
          tab: null
        })
      }
      return [...mE, ...XE]
    }

    function LE(EE) {
      return cE(EE).map((EE => {
        let {
          categoryKey: mE
        } = EE;
        return mE
      }))
    }

    function ME(EE, mE) {
      var XE, uE;
      return null !== (XE = null === (uE = cE(EE).find((EE => {
        let {
          tab: XE
        } = EE;
        return mE(XE)
      }))) || void 0 === uE ? void 0 : uE.categoryKey) && void 0 !== XE ? XE : null
    }

    function eE(EE) {
      for (const XE in EE) {
        var mE;
        const uE = null === (mE = EE[XE].bedwars) || void 0 === mE ? void 0 : mE.grid;
        if (uE) return uE
      }
      return null
    }

    function AE(EE, mE) {
      const XE = eE(EE);
      return XE ? "upright" === mE ? {
        ...UE,
        columns: XE.uprightColumns,
        fullTiles: !0
      } : "phone" === mE ? {
        columns: XE.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...lE,
        columns: XE.columns
      } : "upright" === mE ? UE : lE
    }

    function PE(EE, mE) {
      return eE(EE) ? mE.maxRows : Math.min(mE.maxRows, function(EE, mE) {
        let {
          columns: XE
        } = mE, uE = 1;
        for (const {
            categoryKey: OE,
            tab: pE
          }
          of cE(EE)) qE(pE) || (uE = Math.max(uE, TE(EE[OE].items, XE)));
        return uE
      }(EE, mE))
    }

    function oE(EE, mE, XE) {
      const uE = new Map;
      for (const {
          categoryKey: OE,
          tab: pE
        }
        of cE(EE)) {
        if (qE(pE)) continue;
        const lE = EE[OE].items,
          UE = Math.max(1, TE(lE, mE.columns, yE(EE, OE, XE))),
          DE = bE(lE) ? UE : 0;
        uE.set(`${UE}:${DE}`, {
          rows: UE,
          chipRows: DE
        })
      }
      return [...uE.values()]
    }

    function JE(EE, mE, XE) {
      return `max(${[{rows:PE(EE,mE),chipRows:0},...oE(EE,mE,XE)].map((EE=>{let{rows:mE,chipRows:XE}=EE;return`
      $ {
        mE
      }*
      var (--bwTileH) + $ {
        XE
      }*
      var (--bwChipH) + $ {
        mE - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function TE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const uE = null !== XE && void 0 !== XE ? XE : Math.ceil(hE(EE).length / mE);
      return jE(EE).length > 0 ? uE + 1 : uE
    }

    function yE(EE, mE, XE) {
      var uE;
      const OE = eE(EE);
      return "upright" === XE && OE && null !== (uE = EE[mE].bedwars) && void 0 !== uE && uE.transposeUpright ? OE.columns : null
    }

    function bE(EE) {
      return Object.values(EE).some((EE => {
        var mE;
        return void 0 !== (null === (mE = EE.bedwars) || void 0 === mE ? void 0 : mE.chipIn)
      }))
    }

    function HE(EE, mE) {
      const XE = EE.bedwars;
      return null !== XE && void 0 !== XE && XE.lost ? "lost" : !1 === EE.canBuy || null !== XE && void 0 !== XE && XE.tiers && XE.tiers.owned >= XE.tiers.total ? "done" : mE ? "buy" : "short"
    }

    function hE(EE) {
      return (0, OE.o)(EE).filter((mE => {
        var XE;
        return !(null !== (XE = EE[mE].bedwars) && void 0 !== XE && XE.board)
      }))
    }

    function jE(EE) {
      const mE = [];
      for (const OE of uE.g)
        for (const uE in EE) {
          var XE;
          (null === (XE = EE[uE].bedwars) || void 0 === XE ? void 0 : XE.board) === OE && mE.push({
            stat: OE,
            itemKey: uE
          })
        }
      return mE
    }
    const zE = ["quickBuy", "luckyBlocks"];

    function QE(EE) {
      return null !== EE && zE.includes(EE)
    }

    function SE(EE) {
      var mE;
      return null !== (mE = ME(EE, QE)) && void 0 !== mE ? mE : ME(EE, (EE => "upgrades" === EE))
    }

    function iE(EE, mE) {
      const XE = ME(EE, QE);
      return null !== XE && Object.values(EE[XE].items).some(mE)
    }

    function sE(EE, mE) {
      return IE(EE) ? {
        opens: SE(EE),
        goldDot: iE(EE, mE)
      } : null
    }
  },
  38776: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => PE
    });
    XE(38783);
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(38767);

    function UE(EE, mE) {
      return Math.max(1, Math.round(EE * mE))
    }

    function DE(EE, mE) {
      const XE = mE * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        uE = function(EE, mE) {
          if (EE.lines) return UE(EE.lineThickness, mE) % 2;
          if (EE.dot) return UE(EE.dotSize, mE) % 2;
          return qE(EE, mE) % 2
        }(EE, mE),
        OE = CE(EE.lineThickness * XE, uE),
        pE = UE(EE.lineLength, XE),
        lE = Math.round(EE.gap * XE),
        DE = EE.outline > 0 ? UE(EE.outline, XE) : 0,
        cE = [];
      if (EE.lines && (cE.push({
          x: OE + lE,
          y: 0,
          w: pE,
          h: OE,
          arm: "right"
        }), cE.push({
          x: -lE - pE,
          y: 0,
          w: pE,
          h: OE,
          arm: "left"
        }), cE.push({
          x: 0,
          y: OE + lE,
          w: OE,
          h: pE,
          arm: "down"
        }), EE.tStyle || cE.push({
          x: 0,
          y: -lE - pE,
          w: OE,
          h: pE,
          arm: "up"
        }), 0 === lE && cE.push({
          x: 0,
          y: 0,
          w: OE,
          h: OE
        })), EE.dot) {
        const mE = CE(EE.dotSize * XE, uE),
          pE = EE.lines && 0 === lE && EE.dotSize > EE.lineThickness ? Math.max(mE, OE + 2) : mE,
          UE = (OE - pE) / 2;
        cE.push({
          x: UE,
          y: UE,
          w: pE,
          h: pE
        })
      }
      const LE = cE.map((EE => ({
        ...EE,
        x: EE.x - DE,
        y: EE.y - DE,
        w: EE.w + 2 * DE,
        h: EE.h + 2 * DE
      })));
      let ME = null,
        eE = null;
      if (EE.circle) {
        const mE = UE(EE.circleThickness, XE),
          pE = function(EE, mE) {
            return EE + (EE % 2 === mE ? 0 : 1)
          }(qE(EE, XE), uE),
          lE = (OE - pE) / 2;
        ME = IE(lE, pE, mE), DE > 0 && (eE = IE(lE - DE, pE + 2 * DE, mE + 2 * DE))
      }
      return {
        cell: OE,
        fills: cE,
        outlines: DE > 0 ? LE : [],
        ring: ME,
        ringOutline: eE
      }
    }

    function qE(EE, mE) {
      return Math.round(EE.circleRadius * mE * 2 + UE(EE.circleThickness, mE))
    }

    function CE(EE, mE) {
      return Math.max(2 - mE, 2 * Math.round((EE - mE) / 2) + mE)
    }

    function IE(EE, mE, XE) {
      const uE = 2 * XE >= mE - 1;
      return {
        x: EE,
        y: EE,
        size: mE,
        border: Math.min(XE, Math.floor(mE / 2)),
        filled: uE
      }
    }
    var cE = XE(1412);
    const LE = 1.4,
      ME = .999,
      eE = .001;

    function AE(EE) {
      return String(EE ? ME : eE)
    }

    function PE(EE) {
      return "classic" === EE.settings.style ? (0, cE.jsx)(TE, {
        ...EE
      }) : (0, cE.jsx)(QE, {
        ...EE
      })
    }
    const oE = .125;

    function JE(EE, mE) {
      const XE = {};
      if (EE.color !== lE.c.color && (XE.color = (0, lE.g)(EE.color)), EE.opacity !== lE.c.opacity && (XE.opacity = EE.opacity / 100), EE.outline !== lE.c.outline || EE.outlineColor !== lE.c.outlineColor) {
        const mE = EE.outline,
          uE = (0, lE.g)(EE.outlineColor);
        XE.textShadow = mE > 0 ? `-${mE}px 0 ${uE}, 0 ${mE}px ${uE}, ${mE}px 0 ${uE}, 0 -${mE}px ${uE}` : "none"
      }
      if (EE.size !== lE.c.size) {
        const uE = EE.size / 100;
        XE.fontSize = mE ? `calc(max(1.3rem, 18px) * ${uE})` : `calc(1.3rem * ${uE})`, XE.marginTop = `-${oE}em`, XE.transformOrigin = `50% calc(50% + ${oE}em)`
      }
      return XE
    }

    function TE(EE) {
      let {
        settings: mE,
        touch: XE,
        inPreview: uE,
        inEditor: lE,
        pressed: UE = !1,
        pressRef: DE
      } = EE;
      const qE = (0, pE.useRef)(null),
        CE = (0, pE.useRef)(null),
        IE = void 0 !== DE && mE.growOnClick;
      (0, pE.useLayoutEffect)((() => {
        if (DE && IE) return DE.current = EE => {
          qE.current && CE.current && (qE.current.style.opacity = AE(!EE), CE.current.style.opacity = AE(EE))
        }, () => {
          DE.current = null
        }
      }), [DE, IE]);
      const ME = EE => (0, cE.jsx)("div", {
        className: OE()("Crosshair", {
          Touch: XE,
          CrosshairInPreview: uE,
          CrosshairInEditor: lE || uE
        }),
        style: {
          transform: EE ? `scale(${LE})` : "scale(1)",
          ...JE(mE, XE)
        },
        children: "+"
      });
      return IE ? (0, cE.jsxs)(cE.Fragment, {
        children: [(0, cE.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: qE,
          style: {
            opacity: AE(!UE)
          },
          children: ME(!1)
        }), (0, cE.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: CE,
          style: {
            opacity: AE(UE)
          },
          children: ME(!0)
        })]
      }) : ME(UE && mE.growOnClick)
    }

    function yE(EE, mE) {
      return EE / mE + "px"
    }

    function bE(EE, mE, XE, uE) {
      return {
        ...jE(EE, mE, XE),
        width: yE(EE.w, XE),
        height: yE(EE.h, XE),
        background: uE
      }
    }

    function HE(EE, mE, XE) {
      return {
        left: yE(EE.x, mE),
        top: yE(EE.y, mE),
        width: yE(EE.size, mE),
        height: yE(EE.size, mE),
        borderWidth: yE(EE.border, mE),
        borderColor: XE,
        background: EE.filled ? XE : void 0
      }
    }
    const hE = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function jE(EE, mE, XE) {
      const [uE, OE] = EE.arm ? hE[EE.arm] : [0, 0], pE = Math.round(mE * XE);
      return {
        left: yE(EE.x + uE * pE, XE),
        top: yE(EE.y + OE * pE, XE)
      }
    }

    function zE(EE) {
      return EE.arm ? {
        "data-arm": EE.arm,
        "data-x": EE.x,
        "data-y": EE.y
      } : {}
    }

    function QE(EE) {
      let {
        settings: mE,
        inPreview: XE,
        inEditor: uE,
        pressed: UE = !1,
        spread: qE,
        spreadRef: CE
      } = EE;
      const IE = (0, pE.useRef)(null),
        {
          box: ME,
          dpr: eE
        } = function(EE) {
          const [mE, XE] = (0, pE.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, pE.useLayoutEffect)((() => {
            const mE = EE.current;
            if (!mE) return;
            const uE = () => {
              const EE = mE.getBoundingClientRect(),
                uE = window.devicePixelRatio || 1;
              XE((mE => mE.dpr === uE && mE.box.left === EE.left && mE.box.top === EE.top && mE.box.width === EE.width && mE.box.height === EE.height ? mE : {
                box: {
                  left: EE.left,
                  top: EE.top,
                  width: EE.width,
                  height: EE.height
                },
                dpr: uE
              }))
            };
            uE();
            const OE = new ResizeObserver(uE);
            return OE.observe(mE), window.addEventListener("resize", uE), window.addEventListener("scroll", uE, !0), () => {
              OE.disconnect(), window.removeEventListener("resize", uE), window.removeEventListener("scroll", uE, !0)
            }
          }), [EE]), mE
        }(IE),
        AE = (0, pE.useRef)(eE);
      AE.current = eE;
      const PE = DE(mE, eE, UE && mE.growOnClick ? LE : 1),
        oE = function(EE, mE, XE) {
          const uE = Math.round((EE.left + EE.width / 2) * XE - mE / 2),
            OE = Math.round((EE.top + EE.height / 2) * XE - mE / 2);
          return {
            x: uE / XE - EE.left,
            y: OE / XE - EE.top
          }
        }(ME, PE.cell, eE),
        JE = (0, lE.g)(mE.color),
        TE = (0, lE.g)(mE.outlineColor),
        yE = (0, pE.useRef)(0);
      (0, pE.useLayoutEffect)((() => {
        if (CE) return CE.current = EE => {
          var mE;
          yE.current = EE, null === (mE = IE.current) || void 0 === mE || mE.querySelectorAll("[data-arm]").forEach((mE => {
            Object.assign(mE.style, jE(function(EE) {
              return {
                x: Number(EE.dataset.x),
                y: Number(EE.dataset.y),
                arm: EE.dataset.arm
              }
            }(mE), EE, AE.current))
          }))
        }, () => {
          CE.current = null
        }
      }), [CE]);
      const hE = null !== qE && void 0 !== qE ? qE : yE.current;
      return (0, cE.jsx)("div", {
        ref: IE,
        className: OE()("CrosshairShapes", {
          CrosshairInPreview: XE,
          CrosshairInEditor: uE || XE,
          CrosshairSpreads: void 0 !== CE
        }),
        children: (0, cE.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: oE.x,
            top: oE.y,
            opacity: mE.opacity / 100
          },
          children: (0, cE.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [PE.ringOutline && (0, cE.jsx)("div", {
              className: "CrosshairRing",
              style: HE(PE.ringOutline, eE, TE)
            }), PE.outlines.map(((EE, mE) => (0, cE.jsx)("div", {
              className: "CrosshairPart",
              ...zE(EE),
              style: bE(EE, hE, eE, TE)
            }, `o${mE}`))), PE.ring && (0, cE.jsx)("div", {
              className: "CrosshairRing",
              style: HE(PE.ring, eE, JE)
            }), PE.fills.map(((EE, mE) => (0, cE.jsx)("div", {
              className: "CrosshairPart",
              ...zE(EE),
              style: bE(EE, hE, eE, JE)
            }, `f${mE}`)))]
          })
        })
      })
    }
  },
  38792: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      h: () => AE,
      j: () => eE
    });
    var uE = XE(38767);
    const OE = "XH1-",
      pE = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      lE = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      UE = ["color", "outlineColor"],
      DE = 1 + 3 * UE.length + lE.length + 1,
      qE = Math.ceil(8 * DE / Math.log2(62)),
      CE = OE.length + qE;

    function IE(EE) {
      let mE = 90;
      for (const XE of EE) mE = 31 * mE + XE & 255;
      return mE
    }
    const cE = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      LE = BigInt(cE.length);

    function ME(EE, mE) {
      let XE = 0n;
      for (const OE of EE) {
        const EE = cE.indexOf(OE);
        if (EE < 0) return null;
        XE = XE * LE + BigInt(EE)
      }
      if (XE >> BigInt(8 * mE) !== 0n) return null;
      const uE = [];
      for (let OE = 0; OE < mE; OE++) uE.unshift(Number(0xffn & XE)), XE >>= 8n;
      return uE
    }

    function eE(EE) {
      let mE = "shapes" === EE.style ? 1 : 0;
      pE.forEach(((XE, uE) => {
        EE[XE] && (mE |= 1 << uE + 1)
      }));
      const XE = [mE];
      for (const OE of UE) {
        const mE = (0, uE.e)(OE, EE[OE]);
        XE.push(mE >> 16 & 255, mE >> 8 & 255, 255 & mE)
      }
      for (const OE of lE) {
        const {
          min: mE,
          step: pE
        } = uE.b[OE];
        XE.push(Math.round(((0, uE.e)(OE, EE[OE]) - mE) / pE))
      }
      return XE.push(IE(XE)), OE + function(EE, mE) {
        let XE = 0n;
        for (const OE of EE) XE = XE << 8n | BigInt(OE);
        let uE = "";
        for (let OE = 0; OE < mE; OE++) uE = cE[Number(XE % LE)] + uE, XE /= LE;
        return uE
      }(XE, qE)
    }

    function AE(EE) {
      for (const mE of EE.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${qE}})`, "gi"))) {
        const EE = PE(ME(mE[1], DE));
        if (EE) return EE
      }
      return null
    }

    function PE(EE) {
      if (!EE || EE.length !== DE || IE(EE.slice(0, -1)) !== EE[EE.length - 1]) return null;
      const mE = EE[0],
        XE = {
          ...uE.c,
          style: 1 & mE ? "shapes" : "classic"
        };
      pE.forEach(((EE, uE) => {
        XE[EE] = 0 !== (mE & 1 << uE + 1)
      }));
      let OE = 1;
      for (const uE of UE) XE[uE] = EE[OE] << 16 | EE[OE + 1] << 8 | EE[OE + 2], OE += 3;
      for (const pE of lE) {
        const {
          min: mE,
          step: lE
        } = uE.b[pE];
        XE[pE] = (0, uE.e)(pE, mE + EE[OE] * lE), OE++
      }
      return XE
    }
  },
  38767: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      c: () => OE,
      e: () => pE,
      g: () => qE,
      h: () => DE,
      l: () => CE,
      m: () => UE,
      q: () => lE
    });
    const uE = {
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
      OE = Object.freeze({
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

    function pE(EE, mE) {
      var XE;
      const {
        min: pE,
        max: lE,
        step: UE
      } = uE[EE];
      if (!Number.isFinite(mE)) return OE[EE];
      const DE = (null !== (XE = String(UE).split(".")[1]) && void 0 !== XE ? XE : "").length,
        qE = Number((Math.round(mE / UE) * UE).toFixed(DE));
      return Math.min(lE, Math.max(pE, qE))
    }

    function lE(EE, mE, XE) {
      const uE = "number" === typeof XE ? pE(mE, XE) : XE;
      return {
        ...EE,
        [mE]: uE
      }
    }

    function UE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(OE).every((uE => XE.includes(uE) || EE[uE] === mE[uE]))
    }

    function DE(EE) {
      return UE(EE, OE)
    }

    function qE(EE) {
      return `#${EE.toString(16).padStart(6,"0")}`
    }

    function CE(EE) {
      const mE = /^#?([0-9a-f]{6})$/i.exec(EE.trim());
      return mE ? parseInt(mE[1], 16) : null
    }
  },
  38795: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      e: () => IE,
      i: () => cE,
      k: () => LE
    });
    var uE = XE(86),
      OE = XE(51),
      pE = XE(38792),
      lE = XE(38767);
    const UE = "crosshairCode";
    let DE = null;
    const qE = new Set;

    function CE() {
      if (null === DE) {
        var EE;
        const mE = OE.f.getItem(UE);
        DE = null !== (EE = "string" === typeof mE ? (0, pE.h)(mE) : null) && void 0 !== EE ? EE : lE.c
      }
      return DE
    }

    function IE(EE) {
      DE = EE, (0, lE.h)(EE) ? OE.f.removeItem(UE) : OE.f.setItem(UE, (0, pE.j)(EE));
      for (const mE of qE) mE()
    }

    function cE(EE) {
      return qE.add(EE), () => {
        qE.delete(EE)
      }
    }

    function LE() {
      const [EE, mE] = (0, uE.useState)(CE);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          mE(CE())
        };
        return EE(), cE(EE)
      }), []), EE
    }
  },
  38714: (EE, mE, XE) => {
    function uE(EE, mE) {
      return mE || "hotbar" !== EE
    }

    function OE(EE, mE) {
      const XE = EE.hudInfoPosition;
      return null !== XE && uE(XE, mE) ? XE : mE ? "bottomLeft" : "topLeft"
    }
    XE.d(mE, {
      c: () => uE,
      f: () => OE
    })
  },
  38587: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => UE,
      f: () => pE,
      j: () => DE
    });
    var uE = XE(86),
      OE = XE(105);
    const pE = (0, uE.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      lE = (0, uE.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function UE(EE) {
      let {
        children: mE
      } = EE;
      const XE = (0, uE.useContext)(pE).page;
      return null === XE ? null : (0, OE.createPortal)(mE, XE)
    }

    function DE(EE) {
      const mE = (0, uE.useContext)(lE);
      (0, uE.useLayoutEffect)((() => {
        if (EE) return mE((EE => EE + 1)), () => {
          mE((EE => EE - 1))
        }
      }), [EE, mE])
    }
  },
  38596: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    var uE = XE(1897),
      OE = XE(1412);

    function pE(EE) {
      let {
        icon: mE
      } = EE;
      return "string" === typeof mE ? (0, OE.jsx)(uE.d, {
        name: mE
      }) : (0, OE.jsx)(mE, {})
    }
  },
  38699: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      f: () => uE
    });
    const uE = "image/jpeg",
      OE = "jpg"
  },
  38705: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      f: () => qE,
      i: () => CE
    });
    var uE = XE(2322),
      OE = XE(6256),
      pE = XE(129),
      lE = XE(2401),
      UE = XE(38699);

    function DE() {
      return !(0, pE.isMobileApp)() || uE.appBridge.supports("photos")
    }
    async function qE(EE) {
      var mE, XE;
      if ((0, pE.isMobileApp)()) {
        const {
          saved: mE
        } = await uE.appBridge.request("photos.save", {
          data: await (0, OE.e)(EE),
          mimeType: UE.f
        });
        return mE ? "saved" : "denied"
      }
      return (0, pE.isIOS)() && null !== (mE = (XE = navigator).canShare) && void 0 !== mE && mE.call(XE, {
        files: [EE]
      }) ? CE(EE) : ((0, lE.b)(EE, EE.name), "saved")
    }
    async function CE(EE) {
      try {
        return await navigator.share({
          files: [EE]
        }), "shared"
      } catch (mE) {
        if (mE instanceof DOMException && "AbortError" === mE.name) return "zu";
        if (mE instanceof DOMException && "NotAllowedError" === mE.name) return "needsTap";
        throw mE
      }
    }
  },
  38691: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME,
      f: () => eE,
      j: () => AE,
      m: () => PE
    });
    var uE = XE(25),
      OE = XE(38621),
      pE = XE(2200),
      lE = XE(12698);
    const UE = 64,
      DE = 8;
    async function qE(EE) {
      try {
        const mE = await createImageBitmap(EE, {
          resizeWidth: UE,
          resizeHeight: UE,
          resizeQuality: "high"
        });
        try {
          const EE = document.createElement("canvas");
          EE.width = UE, EE.height = UE;
          const XE = EE.getContext("2d", {
            willReadFrequently: !0
          });
          return XE.drawImage(mE, 0, 0, UE, UE),
            function(EE) {
              for (let mE = 0; mE < EE.length; mE += 4)
                if (EE[mE] > DE || EE[mE + 1] > DE || EE[mE + 2] > DE) return !1;
              return !0
            }(XE.getImageData(0, 0, UE, UE).data)
        } finally {
          mE.close()
        }
      } catch (mE) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", mE), !1
      }
    }
    var CE = XE(38699);
    const IE = 8294400,
      cE = .92,
      LE = 3;
    class ME extends Error {
      constructor(EE) {
        super(`The photo came out blank ${EE} times`), this.name = "BlankPhotoError"
      }
    }

    function eE() {
      (0, pE.k)(), uE.e.set({
        screenshotMode: !0
      })
    }

    function AE() {
      uE.e.set({
        screenshotMode: !1
      })
    }
    async function PE() {
      const EE = performance.now(),
        mE = await async function(EE, mE) {
          let XE = 0;
          for (; XE < LE;) {
            let OE;
            try {
              OE = await EE()
            } catch (uE) {
              if (0 === XE) throw uE;
              return {
                outcome: "failed",
                error: uE,
                blanks: XE
              }
            }
            if (!await mE(OE)) return {
              outcome: "saved",
              blob: OE,
              blanks: XE
            };
            XE++
          }
          return {
            outcome: "refused",
            blanks: XE
          }
        }((async () => {
          const {
            width: EE,
            height: mE,
            scale: XE
          } = function(EE, mE, XE) {
            const uE = Math.max(1, EE),
              OE = Math.max(1, mE),
              pE = Math.min(Math.max(1, XE), Math.sqrt(IE / (uE * OE)));
            return {
              width: Math.round(uE * pE),
              height: Math.round(OE * pE),
              scale: pE
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await OE.devTools.capturePhoto(EE, mE, {
            scale: XE,
            type: CE.f,
            quality: cE
          })).blob
        }), qE);
      if (mE.blanks > 0) {
        const uE = (0, lE.c)();
        XE.e(347).then((() => XE(44107))).then((XE => {
          let {
            reportBlankPhoto: OE
          } = XE;
          OE(mE.blanks, mE.outcome, EE, uE)
        })).catch((EE => {
          console.warn("Screenshot mode: couldn't report a blank photo", EE)
        }))
      }
      switch (mE.outcome) {
        case "saved":
          return new File([mE.blob], function(EE) {
            const mE = EE => String(EE).padStart(2, "0"),
              XE = `${EE.getFullYear()}${mE(EE.getMonth()+1)}${mE(EE.getDate())}`,
              uE = `${mE(EE.getHours())}${mE(EE.getMinutes())}${mE(EE.getSeconds())}`;
            return `bloxd-${XE}-${uE}.${CE.c}`
          }(new Date), {
            type: CE.f
          });
        case "refused":
          throw new ME(mE.blanks);
        case "failed":
          throw mE.error
      }
    }
  },
  38844: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      h: () => pE,
      j: () => OE,
      m: () => DE,
      o: () => lE
    });
    var uE = XE(756);

    function OE(EE, mE) {
      return !(0, uE.H)(mE) && !(0, uE.H)(EE) && mE in EE
    }

    function pE(EE, mE, XE) {
      var OE, pE;
      return (isNaN(XE) || (0, uE.H)(mE.currency) || !(0, uE.H)(EE) && mE.currency in EE && XE <= EE[mE.currency].amount) && (null === (OE = mE.canBuy) || void 0 === OE || OE) && !(null !== (pE = mE.hidden) && void 0 !== pE && pE)
    }

    function lE(EE) {
      return EE ? Object.keys(EE).sort(((mE, XE) => {
        var uE, OE, pE, lE;
        const UE = (null !== (uE = null === (OE = EE[XE]) || void 0 === OE ? void 0 : OE.sortPriority) && void 0 !== uE ? uE : 0) - (null !== (pE = null === (lE = EE[mE]) || void 0 === lE ? void 0 : lE.sortPriority) && void 0 !== pE ? pE : 0);
        return 0 !== UE ? UE : mE.localeCompare(XE)
      })) : []
    }
    const UE = 3e3,
      DE = "openShopOnCategory"
  },
  38685: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      f: () => cE,
      h: () => CE,
      k: () => ME
    });
    var uE = XE(86),
      OE = XE(5584),
      pE = XE(25),
      lE = XE(2630),
      UE = XE(1806),
      DE = XE(1844),
      qE = XE(1979);

    function CE() {
      const [EE, mE] = (0, uE.useState)(UE.B);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          mE((0, UE.B)())
        };
        return EE(), (0, DE.f)(EE)
      }), []), EE
    }

    function IE() {
      return null === (0, UE.B)() && pE.e.get("clientEscMenuOptions").showChat
    }

    function cE() {
      return (0, pE.m)(["clientEscMenuOptions"]), CE(), IE()
    }

    function LE(EE) {
      lE.gameBridge.send("setServerCookie", {
        key: OE.b,
        value: String(EE)
      })
    }

    function ME() {
      const EE = !cE();
      (0, uE.useEffect)((() => {
        LE(EE)
      }), [EE]), (0, qE.c)("gameConnectionResumed", (() => {
        LE(EE)
      }))
    }
  },
  39010: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      h: () => UE
    });
    var uE = XE(86),
      OE = XE(7650),
      pE = XE(129),
      lE = XE(2682);

    function UE(EE, mE, XE, lE) {
      (0, uE.useEffect)((() => {
        var uE;
        const UE = (0, OE.c)();
        if (!mE || null === UE || (0, pE.isMobileApp)()) return;
        const DE = null === (uE = EE.current) || void 0 === uE ? void 0 : uE.querySelector(XE);
        return DE ? UE(DE, lE) : void 0
      }), [EE, mE, XE, lE])
    }

    function DE(EE) {
      const mE = (0, uE.useRef)(null);
      return UE(mE, EE, ".InvenBody", (0, lE.j)("inventory", (EE => null !== EE.chest)) ? "chest" : "inventory"), mE
    }
  },
  7650: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      e: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE() {
      return uE
    }
  },
  38627: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = new Set(["chunkBorders"])
  },
  38621: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      coreDevTools: () => OE,
      devTools: () => pE
    });
    var uE = XE(1661);
    const OE = {
      tools: XE(38627).c,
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
    const pE = new class {
      constructor() {
        this.host = OE
      }
      setHost(EE) {
        this.host = null !== EE && void 0 !== EE ? EE : OE
      }
      supports(EE) {
        return this.host.tools.has(EE)
      }
      downloadScene(EE, mE) {
        return this.host.downloadScene(EE, mE)
      }
      setAmbientLightIntensity(EE) {
        return this.host.setAmbientLightIntensity(EE)
      }
      capturePhoto(EE, mE, XE) {
        return this.host.capturePhoto(EE, mE, XE)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, uE._)((() => {
      pE.setHost(OE)
    }))
  },
  38919: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => qE
    });
    var uE = XE(2093),
      OE = XE(4493);

    function pE(EE) {
      var mE;
      return {
        ...OE.c.store,
        yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
      }
    }

    function lE(EE, mE) {
      EE instanceof Promise ? EE.then(mE).catch((EE => {
        console.error("Couldn't open the preview", EE)
      })) : mE(EE)
    }
    class UE {
      constructor(EE) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, lE(EE, (EE => {
          this.closed ? EE.close() : (this.opened = EE, null !== this.size && EE.resize(this.size.width, this.size.height), null !== this.view && EE.show(this.view))
        }))
      }
      show(EE) {
        var mE;
        this.view = EE, null === (mE = this.opened) || void 0 === mE || mE.show(EE)
      }
      resize(EE, mE) {
        var XE;
        this.size = {
          width: EE,
          height: mE
        }, null === (XE = this.opened) || void 0 === XE || XE.resize(EE, mE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    class DE {
      constructor(EE) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(EE).then((EE => EE.ready)), lE(EE, (EE => {
          if (this.closed) EE.close();
          else {
            this.opened = EE, null !== this.size && EE.resize(...this.size);
            for (const [mE, XE] of this.cosmetics) EE.setCosmetic(mE, XE);
            null !== this.armour && EE.setArmour(this.armour), this.still && EE.setStill(!0), this.sceneShown && EE.showScene(!0), this.parked && EE.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var EE, mE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE ? void 0 : mE.isReady()) && void 0 !== EE && EE
      }
      setCosmetic(EE, mE) {
        var XE;
        this.cosmetics.set(EE, mE), null === (XE = this.opened) || void 0 === XE || XE.setCosmetic(EE, mE)
      }
      setNametag(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setNametag(EE)
      }
      playEmote(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.playEmote(EE)
      }
      setArmour(EE) {
        var mE;
        this.armour = EE, null === (mE = this.opened) || void 0 === mE || mE.setArmour(EE)
      }
      showScene(EE) {
        var mE;
        this.sceneShown = EE, null === (mE = this.opened) || void 0 === mE || mE.showScene(EE)
      }
      setParked(EE) {
        var mE;
        this.parked = EE, null === (mE = this.opened) || void 0 === mE || mE.setParked(EE)
      }
      setStill(EE) {
        var mE;
        this.still = EE, null === (mE = this.opened) || void 0 === mE || mE.setStill(EE)
      }
      setOrbit(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setOrbit(EE)
      }
      resetCamera() {
        var EE;
        null === (EE = this.opened) || void 0 === EE || EE.resetCamera()
      }
      setZoom(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setZoom(EE)
      }
      async untilDrawn(EE) {
        var mE;
        await this.ready, await (null === (mE = this.opened) || void 0 === mE ? void 0 : mE.untilDrawn(EE))
      }
      async untilShown() {
        var EE, mE;
        await this.ready, await (null === (EE = this.opened) || void 0 === EE || null === (mE = EE.untilShown) || void 0 === mE ? void 0 : mE.call(EE))
      }
      drawWaitState() {
        var EE, mE, XE;
        return null === this.opened ? {
          opened: "false"
        } : null !== (EE = null === (mE = (XE = this.opened).drawWaitState) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : {}
      }
      cantDraw() {
        var EE, mE, XE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE || null === (XE = mE.cantDraw) || void 0 === XE ? void 0 : XE.call(mE)) && void 0 !== EE && EE
      }
      resize() {
        for (var EE, mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        this.size = XE, null === (EE = this.opened) || void 0 === EE || EE.resize(...XE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    const qE = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(EE) {
        this.host = EE
      }
      setDefaultHost(EE) {
        this.makeDefault = EE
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
      openMob(EE) {
        return new UE(this.current().openMob(EE))
      }
      openPet(EE) {
        return new UE(this.current().openPet(EE))
      }
      openMobLineup(EE) {
        return new UE(this.current().openMobLineup(EE))
      }
      client() {
        return this.current().client
      }
      openCharacter(EE, mE) {
        return new DE(this.current().openCharacter(EE, mE))
      }
    }
  },
  38912: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE.d,
      g: () => pE,
      h: () => uE.e
    });
    var uE = XE(38919);
    class OE {
      constructor() {
        this.client = "wasm"
      }
      open(EE) {
        return XE.e(218).then((() => XE(12882))).then((EE => EE.loadWasmPreviews())).then((() => {
          const mE = uE.e.hostNow();
          if (mE === this) throw new Error("the wasm client's previews set no host");
          return EE(mE)
        }))
      }
      openMob(EE) {
        return this.open((mE => mE.openMob(EE)))
      }
      openPet(EE) {
        return this.open((mE => mE.openPet(EE)))
      }
      openMobLineup(EE) {
        return this.open((mE => mE.openMobLineup(EE)))
      }
      openCharacter(EE, mE) {
        return this.open((XE => XE.openCharacter(EE, mE)))
      }
    }

    function pE(EE) {
      return uE.e.openMobLineup(EE)
    }
    uE.e.setDefaultHost((() => new OE))
  },
  38831: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      f: () => pE
    });
    const uE = new Map;

    function OE(EE) {
      var mE;
      return null === EE ? null : null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : null
    }

    function pE(EE, mE) {
      return uE.set(EE, mE), () => {
        uE.get(EE) === mE && uE.delete(EE)
      }
    }
  },
  8105: (EE, mE, XE) => {
    function uE(EE, mE) {
      return lE(EE, mE)
    }

    function OE(EE, mE) {
      return lE(pE(EE), pE(mE))
    }

    function pE(EE) {
      var mE, XE, uE, OE, pE;
      return {
        textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
        modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
        skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
        customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
      }
    }

    function lE(EE, mE) {
      if (EE === mE) return !0;
      if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
      const XE = EE,
        uE = mE,
        OE = Object.keys(XE);
      return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
    }
    XE.d(mE, {
      c: () => OE,
      g: () => uE
    })
  },
  8100: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => UE
    });
    var uE = XE(3007),
      OE = XE(8105);
    let pE = null;

    function lE(EE) {
      pE = {
        pack: EE.metaData.id === uE.e ? null : EE
      }
    }

    function UE(EE) {
      return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
    }
  },
  38853: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      g: () => OE
    });
    const uE = "bedwarsQuickBuy",
      OE = ["damage", "protection", "generator"]
  },
  38783: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);