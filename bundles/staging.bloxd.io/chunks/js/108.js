export const id = 108;
export const ids = [108, 288, 289];
export const modules = {
  40064: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      h: () => TD,
      i: () => vD,
      m: () => kD
    });
    var cD = aD(148),
      mD = aD(40067);

    function kD(DD) {
      return Object.entries(DD).sort(((DD, ED) => ED[1] - DD[1]))
    }

    function TD(DD, ED) {
      var aD, cD;
      return null !== (aD = null === ED || void 0 === ED || null === (cD = ED[DD]) || void 0 === cD ? void 0 : cD.icon) && void 0 !== aD ? aD : `${DD} Enchantment`
    }

    function vD(DD, ED) {
      var aD;
      return `${DD}\xa0${null!==(aD=(0,cD.F)(ED))&&void 0!==aD?aD:ED}`
    }

    function nD(DD, ED, aD) {
      const nD = kD(ED),
        sD = (0, cD.jb)(DD);
      sD.push(DD ? "\n\n" : "\n");
      for (const [cD, mD] of nD) sD.push({
        icon: TD(cD, aD),
        style: {
          fontSize: "1.5rem"
        }
      }), sD.push({
        str: `${vD(cD,mD)}\n`
      });
      sD.push({
        str: "\n"
      });
      for (const [cD, kD] of nD) {
        var ID, uD;
        const DD = TD(cD, aD),
          ED = null !== (ID = null === aD || void 0 === aD || null === (uD = aD[cD]) || void 0 === uD ? void 0 : uD.description) && void 0 !== ID ? ID : (0, mD.e)(cD);
        sD.push({
          icon: DD,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), sD.push({
          str: ED,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), sD.push({
          str: "\n"
        })
      }
      return sD
    }
  },
  40133: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD,
      d: () => uD,
      e: () => yD,
      g: () => ID,
      h: () => VD,
      j: () => CD,
      l: () => SD,
      n: () => jD,
      q: () => eD
    });
    var cD = aD(421),
      mD = aD(727),
      kD = aD(3777),
      TD = aD(5799),
      vD = aD(40138),
      nD = aD(7178);
    const sD = 420,
      ID = 200,
      uD = .146,
      yD = 16;

    function SD(DD, ED) {
      const aD = (DD - 2 * yD) / nD.d,
        cD = Math.floor(Math.min(ED, sD, aD));
      return cD >= ID ? cD : 0
    }

    function CD(DD, ED) {
      const aD = DD.slice(-cD.e.length),
        mD = new Uint32Array(cD.e.length);
      for (let TD = 0; TD < cD.e.length; TD++) {
        var kD;
        const DD = null !== (kD = aD[TD]) && void 0 !== kD ? kD : null,
          cD = null === DD ? void 0 : ED(DD.name);
        void 0 !== cD && (mD[TD] = cD | bD(DD) << 16)
      }
      return mD
    }
    const FD = 15;

    function jD(DD, ED, aD) {
      return aD || !DD && !ED ? "still" : DD && ED ? "glint_animated" : DD ? "glint" : "animated"
    }

    function VD(DD) {
      return DD.some((DD => DD >>> 16 > 0))
    }

    function eD(DD) {
      const ED = void 0 !== DD.pet && null !== (0, vD.g)(DD.pet),
        aD = void 0 !== DD.aura && null !== (0, vD.f)(DD.aura);
      return !(!ED && !aD) || mD.t.some((ED => {
        var aD, cD;
        const mD = DD[ED],
          vD = void 0 === mD || null === (aD = (0, kD.i)(ED, mD)) || void 0 === aD ? void 0 : aD.attachments;
        return null !== (cD = null === vD || void 0 === vD ? void 0 : vD.some((DD => {
          var ED;
          return void 0 !== DD.animation || void 0 !== (0, TD.c)(null !== (ED = DD.texture) && void 0 !== ED ? ED : DD.modelGlb)
        }))) && void 0 !== cD && cD
      }))
    }

    function bD(DD) {
      var ED, aD;
      const cD = null === DD || void 0 === DD || null === (ED = DD.attributes) || void 0 === ED || null === (aD = ED.customAttributes) || void 0 === aD ? void 0 : aD.enchantmentTier,
        mD = "string" === typeof cD ? /^Tier ([1-5])$/.exec(cD) : null;
      return null === mD ? 0 : Number(mD[1])
    }
  },
  40076: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => SD,
      E: () => jD,
      d: () => CD,
      f: () => AD,
      j: () => wD,
      k: () => uD,
      o: () => yD,
      p: () => MD,
      t: () => FD,
      x: () => VD,
      y: () => WD
    });
    var cD = aD(421),
      mD = aD(442),
      kD = aD(433),
      TD = aD(148),
      vD = aD(4687),
      nD = aD(40080),
      sD = aD(5279),
      ID = aD(40064);

    function uD(DD, ED) {
      var aD;
      let {
        player: cD,
        chestOrCreative: mD
      } = DD;
      var kD;
      return ED < cD.length ? null !== (kD = cD[ED]) && void 0 !== kD ? kD : null : null !== (aD = mD[ED - cD.length]) && void 0 !== aD ? aD : null
    }

    function yD(DD, ED) {
      return DD.creative && !DD.chest && ED >= DD.player.length
    }

    function SD(DD, ED) {
      var aD, mD;
      const kD = DD.player.length;
      if (ED >= kD || !DD.chest) return [0, kD - cD.e.length];
      const [TD, vD] = null !== (aD = null === (mD = (0, nD.b)(DD.chest.type)) || void 0 === mD ? void 0 : mD.quickMoveRange) && void 0 !== aD ? aD : [0, DD.chest.numSlots];
      return [kD + TD, kD + vD]
    }

    function CD(DD) {
      var ED;
      return null !== (ED = DD.amount) && void 0 !== ED ? ED : 0
    }

    function FD(DD) {
      return 0 === DD.button || void 0 === DD.button
    }

    function jD(DD) {
      return !!DD.shiftKey
    }

    function VD(DD) {
      return "touches" in DD || "touch" === DD.pointerType || "pen" === DD.pointerType
    }
    const eD = new Set,
      bD = 50;

    function WD(DD, ED) {
      var aD;
      const cD = null === (aD = DD[ED]) || void 0 === aD ? void 0 : aD.displayName;
      return (0, kD.L)(cD) ? "string" !== typeof ED ? "" : (!eD.has(ED) && eD.size < bD && (eD.add(ED), console.warn(`No item called "${ED}", so its hover shows the name as given`)), ED) : cD
    }

    function wD(DD, ED, aD) {
      var cD, nD, uD, yD, SD, CD, FD, jD, VD, eD, bD, wD, MD, AD;
      const PD = DD.attributes,
        ND = null !== (cD = null === (nD = ED[DD.name]) || void 0 === nD ? void 0 : nD.rootName) && void 0 !== cD ? cD : DD.name,
        GD = null !== (uD = null !== (yD = PD.customDisplayName) && void 0 !== yD ? yD : null === (SD = ED[DD.name]) || void 0 === SD ? void 0 : SD.displayName) && void 0 !== uD ? uD : WD(ED, ND);
      let tD = GD;
      const KD = null === (CD = PD.customAttributes) || void 0 === CD ? void 0 : CD.enchantmentTier;
      KD && (tD = (0, TD.jb)(GD, {
        colour: TD.eb[KD]
      }));
      const HD = null !== (FD = null !== (jD = null !== (VD = function(DD, ED) {
        var aD;
        if (void 0 === DD || null !== (aD = ED.customAttributes) && void 0 !== aD && aD.author) return DD;
        const cD = (0, mD.wc)(DD);
        return cD.every((DD => "string" === typeof DD)) ? DD : cD.map((DD => "string" === typeof DD ? DD : {
          icon: DD.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(PD.customDescription, PD)) && void 0 !== VD ? VD : null === (eD = ED[DD.name]) || void 0 === eD ? void 0 : eD.description) && void 0 !== jD ? jD : null === (bD = ED[ND]) || void 0 === bD ? void 0 : bD.description) && void 0 !== FD ? FD : "";
      let QD = HD;
      if (null !== (wD = PD.customAttributes) && void 0 !== wD && wD.enchantments) QD = (0, ID.d)(HD, PD.customAttributes.enchantments, PD.customAttributes.enchantmentData);
      else if (aD[ND]) QD = (0, TD.jb)(HD), QD.push({
        str: "\n"
      }), QD.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (MD = PD.customAttributes) && void 0 !== MD && MD.mobSettings) {
        var rD, qD;
        const DD = PD.customAttributes.mobSettings;
        var BD, JD;
        if (QD = [], (0, kD.L)(PD.customAttributes.health) || (QD.push({
            str: "\n"
          }), QD.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), QD.push({
            str: " "
          }), QD.push({
            str: PD.customAttributes.health.toString()
          }), (0, kD.L)(DD.maxHealth) || (QD.push({
            str: "/"
          }), QD.push({
            str: DD.maxHealth.toString()
          }))), !(0, kD.L)(DD.attackDamage) && DD.attackDamage > 0 && (QD.push({
            str: "\n"
          }), QD.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), QD.push({
            str: " "
          }), QD.push({
            str: DD.attackDamage.toString()
          })), !(0, kD.L)(DD.secondaryAttackDamage) && DD.secondaryAttackDamage > 0 && (QD.push({
            str: "\n"
          }), QD.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), QD.push({
            str: " "
          }), QD.push({
            str: DD.secondaryAttackDamage.toString()
          })), (0, kD.L)(DD.baseRunningSpeed) || (QD.push({
            str: "\n"
          }), QD.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), QD.push({
            str: " "
          }), QD.push({
            str: DD.baseRunningSpeed.toFixed(2)
          })), "Saddled" === DD.metaInfo) QD.push({
          str: "\n"
        }), QD.push({
          str: {
            translationKey: "general:has"
          }
        }), QD.push({
          str: " "
        }), QD.push({
          icon: null !== (BD = null === (JD = DD.tameInfo) || void 0 === JD ? void 0 : JD.saddleItemName) && void 0 !== BD ? BD : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (QD.push({
            str: "\n"
          }), QD.push({
            str: "\n"
          }), DD.petInfo && null !== (rD = DD.tameInfo) && void 0 !== rD && rD.supportsFriendship) {
          const ED = vD.c.getIconsFromFriendshipPoints(DD.petInfo.friendshipPoints);
          for (const DD of ED) QD.push({
            icon: DD,
            style: {
              fontSize: "1.5em"
            }
          });
          QD.push({
            str: "\n"
          });
          const aD = vD.c.getMobHungerLevel(DD.petInfo.lastFedAt, (0, sD.A)());
          for (const DD of vD.c.hungerLevelIcons[aD]) QD.push({
            icon: DD,
            style: {
              fontSize: "1.5em"
            }
          });
          QD.push({
            str: " "
          }), QD.push({
            str: vD.c.hungerLevelTranslations[aD],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (DD.tameInfo && null !== (qD = DD.tameInfo) && void 0 !== qD && qD.supportsFriendship) {
          var RD, XD;
          let ED = null !== (RD = DD.tameInfo.likedFoods) && void 0 !== RD ? RD : [];
          QD.push({
            str: "\n"
          }), QD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vD.c.feedTextColours[vD.c.MobFoodType.Superliked]
            }
          }), QD.push({
            str: " "
          }), null !== (XD = DD.petInfo) && void 0 !== XD && XD.superlikedFoodKnown ? (QD.push({
            icon: DD.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), ED = ED.filter((ED => ED !== DD.petInfo.superlikedFood))) : QD.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), QD.push({
            str: "\n"
          }), QD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vD.c.feedTextColours[vD.c.MobFoodType.Liked]
            }
          }), QD.push({
            str: " "
          });
          for (const DD of ED) QD.push({
            icon: DD,
            style: {
              fontSize: "1.5em"
            }
          });
          QD.push({
            str: "\n"
          }), QD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vD.c.feedTextColours[vD.c.MobFoodType.Neutral]
            }
          }), QD.push({
            str: " "
          });
          for (const aD of null !== (oD = DD.tameInfo.neutralFoods) && void 0 !== oD ? oD : []) {
            var oD;
            QD.push({
              icon: aD,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          QD.push({
            str: "\n"
          }), QD.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vD.c.feedTextColours[vD.c.MobFoodType.Disliked]
            }
          }), QD.push({
            str: " "
          });
          for (const aD of null !== (LD = DD.tameInfo.dislikedFoods) && void 0 !== LD ? LD : []) {
            var LD;
            QD.push({
              icon: aD,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        QD.length > 0 ? (QD.shift(), QD.unshift(...(0, TD.jb)(HD))) : QD = (0, TD.jb)(HD)
      }
      return {
        name: tD,
        desc: QD,
        fontStyle: null !== (AD = PD.customAttributes) && void 0 !== AD && AD.author ? "italic" : "normal"
      }
    }

    function MD(DD, ED, aD, cD) {
      const mD = uD(DD, aD),
        kD = uD(DD, cD);
      if (!mD) return !1;
      const TD = ED[mD.name].armourReduction,
        vD = ED[kD.name].armourReduction;
      if (vD === TD) {
        var nD, sD, ID, yD;
        const DD = null !== (nD = null === (sD = mD.attributes.customAttributes) || void 0 === sD ? void 0 : sD.enchantmentTier) && void 0 !== nD ? nD : "Tier 0",
          ED = null !== (ID = null === (yD = kD.attributes.customAttributes) || void 0 === yD ? void 0 : yD.enchantmentTier) && void 0 !== ID ? ID : "Tier 0";
        return parseInt(DD.replace("Tier ", "")) >= parseInt(ED.replace("Tier ", ""))
      }
      return TD > vD
    }

    function AD(DD) {
      let ED;
      if ("number" === typeof DD) {
        const aD = document.querySelector(`[data-inven-idx="${DD}"]`);
        if (!aD) return null;
        ED = aD.getBoundingClientRect()
      } else ED = DD.getBoundingClientRect();
      return {
        x: ED.left + ED.width / 2,
        y: ED.top + ED.height / 2
      }
    }
  },
  39923: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => FD,
      e: () => jD,
      f: () => VD
    });
    var cD = aD(1583),
      mD = aD(70),
      kD = aD(1803),
      TD = aD(7696),
      vD = aD(1642),
      nD = aD(3404),
      sD = aD(1522),
      ID = aD(5006),
      uD = aD(2820),
      yD = aD(39928),
      SD = aD(2025),
      CD = aD(1435);

    function FD(DD) {
      let {
        show: ED,
        onClose: aD
      } = DD;
      const {
        t: mD
      } = (0, sD.H)(), {
        requestedGameNameWithVariation: kD,
        lobbyName: yD,
        shownLobbyName: FD
      } = (0, uD.j)("connectedGame"), VD = (0, nD.b)(kD, yD, !1);
      return (0, ID.e)() && (0, CD.jsx)(TD.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: ED,
        close: aD,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, CD.jsxs)(cD.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, CD.jsx)(vD.e, {
            children: mD("worldSocial:title")
          }), (0, CD.jsxs)("div", {
            className: "InviteLinkBoxGame",
            children: [(0, CD.jsx)("div", {
              className: "SmallTextBold",
              children: null === VD ? (0, CD.jsx)(SD.c, {}) : VD
            }), (0, CD.jsxs)("div", {
              className: "InviteLinkBoxLobby",
              children: [mD("homePage:lobbyName"), ": ", FD]
            })]
          }), (0, CD.jsx)(jD, {})]
        })
      })
    }

    function jD() {
      const {
        t: DD
      } = (0, sD.H)(), ED = VD(!0);
      return (0, CD.jsx)(yD.b, {
        kind: "link",
        text: ED,
        label: DD("settingsMenu:inviteLink"),
        clickId: "invite_link.copy_link"
      })
    }

    function VD(DD) {
      const [ED, aD] = (0, mD.useState)(null);
      return (0, mD.useEffect)((() => {
        if (!DD) return;
        let ED = !0;
        return (0, kD.C)().then((DD => {
          ED && aD(DD)
        })).catch((DD => {
          console.error("Failed to get invite link:", DD)
        })), () => {
          ED = !1
        }
      }), [DD]), ED
    }
  },
  39928: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(2255),
      nD = aD(25),
      sD = aD(2040),
      ID = aD(5020),
      uD = aD(2012),
      yD = aD(1911),
      SD = aD(1583),
      CD = aD(1435);

    function FD(DD) {
      let {
        kind: ED,
        text: aD,
        label: mD,
        clickId: FD,
        pending: jD = !1,
        extraButton: VD
      } = DD;
      const {
        t: eD
      } = (0, TD.H)(), {
        isTouchScreen: bD
      } = (0, nD.n)(["isTouchScreen"]), [WD] = (0, cD.useState)(bD), [wD, MD] = (0, ID.l)(), AD = (0, cD.useRef)(null), PD = WD && "link" === ED && (0, ID.f)(), ND = DD => {
        null !== aD && (0, ID.i)(aD, {
          useShareSheet: DD,
          shareText: eD("socialBar:worldLinkShareText"),
          onOutcome: DD => {
            if ((0, sD.reportAnalyticsClick)({
                id: FD,
                value: "copied" === DD && "code" === ED ? "code" : DD
              }), "copied" === DD) MD();
            else if ("failed" === DD) {
              var aD;
              null === (aD = AD.current) || void 0 === aD || aD.focus(), vD.h.showMessage({
                translationKey: "partyBar:copyFailed"
              })
            }
          }
        })
      };
      return (0, CD.jsxs)("div", {
        className: kD()("InviteLinkRow", {
          InviteLinkRowShares: PD
        }),
        children: ["code" === ED && (0, CD.jsx)("span", {
          className: "InviteLinkRowCodeLabel",
          children: mD
        }), (0, CD.jsx)(SD.c, {
          as: "input",
          level: 2,
          surface: "input",
          ref: AD,
          className: "InviteLinkRowLink",
          readOnly: !0,
          value: null !== aD && void 0 !== aD ? aD : "",
          "aria-label": mD,
          onFocus: DD => {
            DD.currentTarget.select()
          }
        }), (0, CD.jsxs)(uD.h, {
          className: "InviteLinkRowCopy",
          disabled: jD || null === aD,
          onClick: () => {
            ND(!1)
          },
          children: [(0, CD.jsx)(yD.e, {
            name: wD ? "check" : "copy"
          }), " ", eD(wD ? "general:copied" : "general:copy")]
        }), VD, PD && (0, CD.jsxs)(uD.h, {
          className: "InviteLinkRowShare",
          disabled: jD || null === aD,
          onClick: () => {
            ND(!0)
          },
          children: [(0, CD.jsx)(yD.e, {
            name: "up-from-bracket"
          }), " ", eD("worldSocial:share")]
        })]
      })
    }
  },
  39860: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => VD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(85),
      vD = aD(39866),
      nD = aD(39844),
      sD = aD(11187),
      ID = aD(6082),
      uD = aD(5867),
      yD = aD(1450),
      SD = aD(39868),
      CD = aD(1170),
      FD = aD(6087),
      jD = aD(1435);

    function VD(DD) {
      let {
        tabs: ED,
        value: aD,
        onChange: cD,
        ariaLabel: VD,
        reselectable: eD,
        rowRef: bD,
        swipeable: WD = !1,
        dropdown: wD = !1
      } = DD;
      const MD = (0, kD.useRef)(null),
        AD = null !== bD && void 0 !== bD ? bD : MD,
        {
          tabs: PD,
          body: ND,
          pageTabs: GD
        } = (0, kD.useContext)(nD.m);
      (0, sD.i)(ND, WD && null !== PD, (DD => {
        const mD = ED.findIndex((DD => DD.value === aD)),
          kD = ED[mD + DD];
        void 0 !== kD && cD(kD.value)
      }));
      const tD = (0, CD.k)(yD.o),
        KD = ED.length > 1 && (tD || wD || GD),
        HD = GD && ED.length < 2;
      if ((0, SD.b)(AD, {
          attached: null !== PD && !HD
        }), (0, kD.useLayoutEffect)((() => {
          const DD = AD.current,
            ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
          DD && ED && (0, FD.b)(DD, ED, "x")
        }), [aD, PD, AD, KD]), null === PD || HD) return null;
      const QD = ED.map((DD => ({
        value: DD.value,
        label: (0, jD.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": DD.value,
          children: [(0, jD.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, jD.jsx)(vD.e, {
              icon: DD.icon
            })
          }), (0, jD.jsx)("span", {
            className: "MenuBarTabLabel",
            children: DD.label
          })]
        }),
        ariaLabel: DD.label
      })));
      return (0, TD.createPortal)((0, jD.jsxs)("div", {
        ref: AD,
        className: mD()({
          MenuBarTabsDropdown: KD,
          MenuBarTabs: !KD
        }),
        children: [KD && (0, jD.jsx)(ID.c, {
          options: QD,
          value: aD,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: DD => {
            cD(DD.value)
          }
        }), !KD && (0, jD.jsx)(uD.c, {
          options: QD,
          value: aD,
          padTabs: "2",
          ariaLabel: VD,
          reselectable: eD,
          onChange: cD
        })]
      }), PD)
    }
  },
  39851: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => CD,
      g: () => FD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(39844),
      vD = aD(39860),
      nD = aD(39874),
      sD = aD(39882),
      ID = aD(1450),
      uD = aD(1170),
      yD = aD(6087),
      SD = aD(1435);
    const CD = (0, kD.forwardRef)((function(DD, ED) {
      let {
        className: aD,
        bleed: cD = !1,
        clearFoot: kD = !1,
        ...TD
      } = DD;
      return (0, SD.jsx)("div", {
        ref: ED,
        className: mD()("FullScreenMenu", {
          FullScreenMenuBleed: cD,
          FullScreenMenuClearFoot: kD
        }, aD),
        ...TD
      })
    }));

    function FD(DD) {
      let {
        tabs: ED,
        value: aD,
        onChange: cD,
        ariaLabel: CD,
        reselectable: FD = !1,
        swipeable: jD = !1,
        tabsRef: VD,
        tallTabs: eD = !1,
        children: bD
      } = DD;
      const WD = (0, uD.k)(ID.f),
        {
          pageTabs: wD
        } = (0, kD.useContext)(TD.m);
      (0, TD.p)(!WD && !wD);
      const MD = (0, kD.useRef)(null),
        AD = (0, kD.useCallback)((DD => {
          MD.current = DD, null === VD || void 0 === VD || VD(DD)
        }), [VD]);
      return (0, kD.useLayoutEffect)((() => {
        const DD = MD.current,
          ED = null === DD || void 0 === DD ? void 0 : DD.querySelector(".ActiveMenuSideBarBodyTab");
        DD && ED && (0, yD.b)(DD, ED, "y")
      }), [aD, WD]), (0, SD.jsxs)("div", {
        className: mD()("TabbedMenu", {
          TabbedMenuTabsInBar: WD,
          TabbedMenuUnderBar: wD && !WD
        }),
        children: [WD && (0, SD.jsx)(vD.b, {
          tabs: ED,
          value: aD,
          onChange: cD,
          ariaLabel: CD,
          reselectable: FD,
          swipeable: jD,
          dropdown: !0
        }), !WD && (0, SD.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!wD && (0, SD.jsx)(nD.g, {
            place: "tabs"
          }), (0, SD.jsx)("div", {
            ref: AD,
            className: "TabbedMenuTabs",
            children: (0, SD.jsx)(sD.e, {
              items: ED.map((DD => ({
                id: DD.value,
                title: DD.label,
                icon: DD.icon,
                redDot: !1
              }))),
              selectedItemId: aD,
              ariaLabel: CD,
              onClick: DD => {
                (DD !== aD || FD) && cD(DD)
              },
              tall: eD
            })
          })]
        }), (0, SD.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: bD
        })]
      })
    }
  },
  39874: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      g: () => jD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(25),
      vD = aD(13779),
      nD = aD(1407),
      sD = aD(1424),
      ID = aD(1415),
      uD = aD(1522),
      yD = aD(1911),
      SD = aD(2012),
      CD = aD(1435);

    function FD(DD) {
      let {
        className: ED,
        labelClassName: aD,
        quiet: cD,
        titled: mD,
        analyticsClick: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)(), nD = TD("settingsMenu:exitGame");
      return (0, CD.jsx)(SD.R, {
        quiet: cD,
        className: ED,
        analyticsClick: kD,
        title: mD ? nD : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, vD.b)()
        },
        children: (0, CD.jsxs)("span", {
          className: aD,
          children: [(0, CD.jsx)(yD.e, {
            name: "right-from-bracket"
          }), (0, CD.jsx)("span", {
            className: "LeaveLobbyText",
            children: nD
          })]
        })
      })
    }
    const jD = (0, cD.memo)((function(DD) {
      let {
        place: ED
      } = DD;
      const {
        gameState: aD
      } = (0, TD.n)(["gameState"]), cD = (0, ID.O)((0, sD.e)((0, nD.p)()));
      return "inGame" !== aD || "page" !== (null === cD || void 0 === cD ? void 0 : cD.kind) ? null : (0, CD.jsx)(FD, {
        quiet: !0,
        className: kD()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === ED,
          MenuPageLeaveOnTabs: "tabs" === ED
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === ED,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, ID.n)(cD)
        }
      })
    }))
  },
  40306: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      d: () => VD,
      e: () => nD,
      g: () => ID,
      k: () => yD,
      o: () => FD
    });
    var cD = aD(70),
      mD = aD(1647),
      kD = aD(25);
    let TD = !1;
    const vD = new mD.b;

    function nD() {
      const [DD, ED] = (0, cD.useState)(TD);
      return (0, cD.useEffect)((() => (ED(TD), vD.add(ED))), []), DD
    }
    const sD = 800;

    function ID(DD) {
      return bD(DD + sD)
    }
    const uD = 600;

    function yD(DD) {
      return bD(DD + uD)
    }
    let SD = 0,
      CD = 0;

    function FD(DD) {
      (0, cD.useEffect)((() => {
        if (DD) return eD(SD + 1, CD), () => {
          eD(SD - 1, CD)
        }
      }), [DD])
    }

    function jD(DD) {
      (0, cD.useEffect)((() => {
        if (DD) return kD.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          kD.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [DD])
    }

    function VD(DD) {
      (0, cD.useEffect)((() => {
        if (DD) return eD(SD, CD + 1), () => {
          eD(SD, CD - 1)
        }
      }), [DD])
    }

    function eD(DD, ED) {
      SD = DD, CD = ED, kD.d.set({
        isUiHiddenByPostMatch: DD > 0
      });
      const aD = DD + ED > 0;
      aD !== TD && (TD = aD, vD.forEach((DD => {
        DD(aD)
      })))
    }

    function bD(DD) {
      const [ED, aD] = (0, cD.useState)(null);
      return (0, cD.useEffect)((() => {
        const ED = DD - performance.now();
        if (ED <= 0) return void aD(DD);
        const cD = window.setTimeout((() => {
          aD(DD)
        }), ED);
        return () => {
          window.clearTimeout(cD)
        }
      }), [DD]), ED === DD || performance.now() >= DD
    }
  },
  40025: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2820),
      vD = aD(1435);

    function nD(DD) {
      const ED = Math.floor(DD / 3600),
        aD = Math.floor(DD % 3600 / 60),
        cD = Math.floor(DD % 60),
        mD = `${aD.toString().padStart(2,"0")}:${cD.toString().padStart(2,"0")}`;
      return ED > 0 ? `${ED}:${mD}` : mD
    }
    const sD = (0, cD.memo)((function(DD) {
      let {
        className: ED
      } = DD;
      const {
        recording: aD,
        seconds: cD
      } = (0, TD.j)("replayRecorder");
      return aD ? (0, vD.jsxs)("div", {
        className: kD()("RecordingIndicator", ED),
        "data-camera-keeper": "",
        children: [(0, vD.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, vD.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, vD.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: nD(cD)
        })]
      }) : null
    }))
  },
  40297: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      g: () => vD,
      h: () => TD
    });
    var cD = aD(1870),
      mD = aD(10903);
    const kD = "Failed to load recording";

    function TD(DD, ED, aD) {
      var kD;
      console.error(ED), cD.NotificationProvider.showAlertPopup({
        title: DD,
        subtitle: null !== (kD = (0, mD.j)(ED)) && void 0 !== kD ? kD : aD,
        confirmText: "OK"
      })
    }

    function vD(DD) {
      TD(kD, DD, mD.b.cantOpen.text)
    }
  },
  40291: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => TD
    });
    var cD = aD(2820),
      mD = aD(7321),
      kD = aD(7316);

    function TD() {
      const DD = (0, kD.q)(),
        ED = (0, cD.h)("replay", (DD => null !== DD));
      return DD || ED
    }

    function vD() {
      const DD = TD(),
        ED = (0, mD.i)(kD.i),
        aD = (0, cD.h)("connectedGame", (DD => DD.replay));
      return DD || ED || aD
    }
  },
  8683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(2025),
      vD = aD(6015),
      nD = aD(806),
      sD = aD(5988),
      ID = aD(7240),
      uD = aD(1435);

    function yD(DD) {
      let {
        game: ED,
        defer: aD = !1
      } = DD;
      const cD = (0, nD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        yD = (0, sD.f)(ED, cD),
        SD = (0, vD.h)(yD, {
          defer: aD
        }),
        CD = void 0 !== SD.blurhash;
      return (0, uD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SD.isLoading && !CD && (0, uD.jsx)(TD.c, {
          loaderType: "Secondary"
        }), !SD.failed && (null !== SD.src || CD) && (0, uD.jsx)("div", {
          className: mD()("SchematicImage", ID.m, {
            SchematicImageFadeIn: SD.fadeIn && !CD
          }),
          style: (0, ID.i)(SD),
          children: (0, uD.jsx)(ID.e, {
            image: SD
          })
        }), SD.failed && (0, uD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uD.jsx)(kD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40252: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1435);
    const TD = 21,
      vD = 2 * Math.PI * TD;

    function nD(DD) {
      let {
        tier: ED,
        state: aD,
        progress: cD,
        size: nD = "large"
      } = DD;
      const sD = mD()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === nD,
        SeasonPassTierNodeLarge: "large" === nD,
        SeasonPassTierNodeReached: "reached" === aD,
        SeasonPassTierNodeEarning: "earning" === aD
      });
      if ("earning" !== aD || "large" === nD) return (0, kD.jsx)("span", {
        className: sD,
        children: (0, kD.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ED
        })
      });
      const ID = Math.max(0, Math.min(1, cD));
      return (0, kD.jsxs)("span", {
        className: sD,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * ID),
        children: [(0, kD.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, kD.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, kD.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: TD
          }), (0, kD.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: TD,
            strokeDasharray: `${ID*vD} ${vD}`,
            transform: "rotate(-90 28 28)"
          }), (0, kD.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, kD.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ED
        })]
      })
    }
  },
  8800: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(8762),
      vD = aD(2025),
      nD = aD(1522),
      sD = aD(6824),
      ID = aD(6987),
      uD = aD(1911),
      yD = aD(6827),
      SD = aD(8808),
      CD = aD(8825),
      FD = aD(1435);

    function jD(DD) {
      let {
        folderName: ED,
        onTexturePackUpdated: mD,
        disabled: jD = !1,
        maxFileSizeMb: VD,
        packOwner: eD
      } = DD;
      const {
        t: bD
      } = (0, nD.H)(), [WD, wD] = (0, cD.useState)(!1), [MD, AD] = (0, cD.useState)(null), [PD, ND] = (0, cD.useState)([]), GD = (0, cD.useRef)(null);
      async function tD(DD) {
        wD(!0), ND([]), GD.current = null;
        try {
          const {
            texturePackJson: ED,
            warnings: cD
          } = await (0, sD.l)(DD);
          if ("customGame" === eD && (0, ID.n)(ED)) return void AD(bD(ID.d));
          if (void 0 !== VD) {
            const DD = JSON.stringify(ED).length / 1048576;
            if (DD > VD) return void AD(bD("customTexturePack:packTooBig", {
              size: DD.toFixed(1),
              max: VD
            }))
          }
          AD(null);
          const kD = cD.map((DD => {
            let {
              translationKey: ED,
              params: aD
            } = DD;
            return (0, SD.h)(bD, ED, aD)
          }));
          ND(kD), mD(ED), GD.current = ED,
            function(DD, ED) {
              const cD = DD.modelOverrides;
              cD && aD.e(303).then((() => aD(40327))).then((aD => {
                let {
                  packDisplayName: mD,
                  refusedPackModels: kD,
                  packModelSummary: TD
                } = aD;
                const vD = mD(DD.metaData),
                  nD = TD(vD, kD(vD, cD, !1));
                nD && ED(nD)
              })).catch((DD => {
                console.error("Checking the texture pack's models failed:", DD)
              }))
            }(ED, (DD => {
              GD.current === ED && ND([...kD, DD])
            }))
        } catch (ED) {
          if (ED instanceof yD.d) {
            const DD = "customTexturePack:invalidPack" !== ED.translationKey || (0, CD.h)() ? ED.translationKey : "customTexturePack:invalidPackZip";
            AD((0, SD.h)(bD, DD, ED.params))
          } else console.error("Couldn't read the texture pack", ED), AD(bD("customTexturePack:errorTitle"))
        } finally {
          wD(!1)
        }
      }
      const {
        getRootProps: KD,
        getInputProps: HD,
        isDragActive: QD,
        open: rD
      } = (0, TD.b)({
        onDrop: tD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: jD
      });
      return (0, FD.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FD.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [bD("settingsMenu:customTextureWarning"), ".", (0, FD.jsx)("br", {}), bD("settingsMenu:viewDocumentation"), ":", " ", (0, FD.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), MD && (0, FD.jsxs)("div", {
          className: "CustomTextureError",
          children: [bD("general:error"), ": ", MD]
        }), PD.length > 0 && (0, FD.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, FD.jsx)("div", {
            children: bD("customTexturePack:loadedWithSkips")
          }), PD.map((DD => (0, FD.jsx)("div", {
            children: DD
          }, DD)))]
        }), (0, FD.jsxs)("div", {
          ...KD({
            className: kD()("CustomTextureFolderUpload", {
              ActiveDrag: QD,
              Disabled: jD
            })
          }),
          children: [(0, FD.jsx)("input", {
            ...HD({
              webkitdirectory: "true"
            })
          }), WD && (0, FD.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FD.jsx)(vD.c, {})
          }), !WD && !QD && ED && (0, FD.jsxs)(FD.Fragment, {
            children: [(0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FD.jsx)(uD.e, {
                name: "folder-image"
              })
            }), (0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ED
            })]
          }), !WD && (QD || !ED) && (0, FD.jsxs)(FD.Fragment, {
            children: [(0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FD.jsx)(uD.e, {
                name: "up-from-bracket"
              })
            }), (0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: bD((0, CD.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !WD && (0, FD.jsx)(CD.e, {
            disabled: jD,
            openFolderPicker: rD,
            onFiles: DD => {
              tD(DD)
            }
          })]
        })]
      })
    }
  },
  8825: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      h: () => sD
    });
    var cD = aD(70),
      mD = aD(2012),
      kD = aD(1522),
      TD = aD(104),
      vD = aD(6761),
      nD = aD(1435);

    function sD() {
      return !(0, TD.isMobile)()
    }

    function ID(DD) {
      let {
        disabled: ED,
        openFolderPicker: aD,
        onFiles: TD
      } = DD;
      const {
        t: ID
      } = (0, kD.H)(), uD = (0, cD.useRef)(null);
      return (0, nD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, nD.jsx)("input", {
          ref: uD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const ED = Array.from(DD.target.files);
            DD.target.value = "", TD(ED)
          }
        }), sD() && (0, nD.jsx)(mD.h, {
          disabled: ED,
          onClick: aD,
          children: ID("general:chooseFolder")
        }), (0, nD.jsx)(mD.h, {
          disabled: ED,
          onClick: () => {
            (0, vD.f)(uD.current)
          },
          children: ID("general:chooseZip")
        })]
      })
    }
  },
  8791: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      g: () => jD
    });
    var cD = aD(6824),
      mD = aD(3196),
      kD = aD(70),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(1583),
      sD = aD(2025),
      ID = aD(6820),
      uD = aD(1870),
      yD = aD(8800),
      SD = aD(8829),
      CD = aD(1435);

    function FD() {
      var DD;
      const [, ED] = (0, kD.useReducer)((DD => DD + 1), 0);

      function aD(DD) {
        ID.b.setFromJson(DD, "player");
        const aD = ID.b.saveTexturePack(),
          cD = ID.b.toJson();
        aD.then((DD => {
          DD && (0, SD.e)(cD)
        })), ED()
      }
      async function TD(DD) {
        if (ID.b.getId() !== DD.metaData.id) {
          if (ID.b.getId() === mD.q.CUSTOM && ID.b.getFromFolderName()) {
            const DD = uD.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await DD.getResult()) return
          }
          aD(DD)
        }
      }
      const vD = cD.d,
        nD = [vD, ...Object.values(mD.q).filter((DD => DD !== vD))];
      return (0, CD.jsx)(CD.Fragment, {
        children: (0, CD.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, CD.jsx)("div", {
            className: "TexturePackList",
            children: nD.map((DD => (0, CD.jsx)(jD, {
              id: DD,
              isSelected: DD === ID.b.getId(),
              setSelected: TD
            }, DD)))
          }), ID.b.getId() === mD.q.CUSTOM && (0, CD.jsx)(yD.b, {
            folderName: null !== (DD = ID.b.getFromFolderName()) && void 0 !== DD ? DD : null,
            onTexturePackUpdated: function(DD) {
              aD(DD)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function jD(DD) {
      let {
        id: ED,
        isSelected: aD,
        setSelected: TD,
        disabled: ID = !1
      } = DD;
      const [uD, yD] = (0, kD.useState)(!0), [SD, FD] = (0, kD.useState)(""), [jD, VD] = (0, kD.useState)(""), [eD, bD] = (0, kD.useState)(""), WD = (0, kD.useRef)({});
      return (0, kD.useEffect)((() => {
        (0, cD.k)(ED).then((DD => {
          var ED;
          DD && (WD.current = DD, yD(!1), FD(WD.current.metaData.name), VD(WD.current.metaData.author), bD(null !== (ED = WD.current.metaData.previewImage) && void 0 !== ED ? ED : ""))
        })).catch((DD => {
          console.warn(`Failed to fetch texture pack ${ED}`, DD)
        }))
      }), [ED]), (0, CD.jsxs)(nD.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": ID || void 0,
        className: vD()("TexturePack", {
          Selected: aD,
          Custom: ED === mD.q.CUSTOM,
          Disabled: ID
        }),
        onClick: () => {
          uD || ID || TD(WD.current)
        },
        children: [(0, CD.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: eD ? `url(${eD})` : void 0
          }
        }), uD && (0, CD.jsx)("div", {
          className: "TexturePackName",
          children: (0, CD.jsx)(sD.c, {})
        }), !uD && SD && (0, CD.jsx)("div", {
          className: "TexturePackName",
          children: SD
        }), !uD && jD && (0, CD.jsx)("div", {
          className: "TexturePackAuthor",
          children: jD
        })]
      })
    }
  },
  8808: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      f: () => TD,
      h: () => kD
    });
    var cD = aD(8816);
    const mD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function kD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cD = {};
      for (const mD in aD) cD[mD] = `\0${mD}\0`;
      return DD(ED, cD).replace(/\0(\w+)\0/g, ((DD, ED) => aD[ED]))
    }

    function TD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function vD(DD) {
      const ED = new Map(DD.map((DD => [nD(DD).join("."), DD])));
      if (0 === ED.size) return [];
      const aD = ID([...ED.values()]);
      return 0 === aD[0].length ? [] : aD
    }

    function nD(DD) {
      return mD.map((ED => ED(DD)))
    }
    const sD = mD.map((DD => new Set(cD.e.map(DD)).size));

    function ID(DD) {
      const ED = mD.map((ED => new Set(DD.map(ED)))),
        aD = ED.reduce(((DD, ED) => DD * ED.size), 1),
        cD = ED.every(((DD, ED) => 1 === DD.size || DD.size === sD[ED]));
      if (aD === DD.length && cD) return [mD.filter(((DD, aD) => 1 === ED[aD].size)).map((ED => ED(DD[0])))];
      let kD = null;
      for (let TD = 0; TD < mD.length; TD++) {
        if (1 === ED[TD].size) continue;
        const aD = uD(DD, mD[TD]).flatMap(ID);
        (null === kD || aD.length < kD.length) && (kD = aD)
      }
      return kD
    }

    function uD(DD, ED) {
      const aD = new Map;
      for (const mD of DD) {
        var cD;
        const DD = ED(mD);
        aD.set(DD, [...null !== (cD = aD.get(DD)) && void 0 !== cD ? cD : [], mD])
      }
      return [...aD.values()]
    }
  },
  40062: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(7705),
      mD = aD(7689);

    function kD(DD) {
      let {
        children: ED,
        showing: aD,
        globallyUniqueKey: kD,
        alwaysMountChildren: TD = !1,
        doGameplayStartStopOnShow: vD = !0,
        keepsMovement: nD = !1
      } = DD;
      return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
    }
  },
  39882: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(3016),
      vD = aD(2012),
      nD = aD(39866),
      sD = aD(1435);

    function ID(DD) {
      let {
        items: ED,
        link: aD,
        onClick: cD,
        selectedItemId: ID,
        padStartsOnTab: uD = !0,
        ariaLabel: yD,
        tall: SD = !1
      } = DD;
      return (0, sD.jsxs)("div", {
        className: mD()("MenuSideBarBody", {
          MenuSideBarBodyTall: SD
        }),
        "data-pad-tabs": "2",
        children: [(0, sD.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": yD,
          children: ED.map((DD => (0, sD.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": DD.id,
            "data-pad-selected": ID === DD.id ? "true" : void 0,
            "data-pad-default-focus": uD && ID === DD.id || void 0,
            "aria-pressed": ID === DD.id,
            className: mD()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: ID === DD.id
            }),
            onMouseDown: vD.bb,
            onClick: () => {
              cD(DD.id)
            },
            children: [void 0 !== DD.icon && (0, sD.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, sD.jsx)(nD.e, {
                icon: DD.icon
              })
            }), (0, sD.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: DD.title
            }), DD.redDot && (0, sD.jsx)(TD.e, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, DD.id)))
        }), aD && (0, sD.jsxs)("div", {
          ...(0, vD.cb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: aD.onClick,
          children: [(0, sD.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, sD.jsx)(kD.e, {
              name: aD.faIcon
            })
          }), (0, sD.jsx)("div", {
            children: aD.title
          }), (0, sD.jsx)(kD.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  40144: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(144),
      mD = aD(2820),
      kD = aD(4967),
      TD = aD(3404);

    function vD() {
      const {
        requestedGameNameWithVariation: DD,
        gameNameWithVariation: ED,
        lobbyName: aD
      } = (0, mD.j)("connectedGame"), vD = (0, TD.b)(DD, aD, !1), nD = (0, kD.l)("customVariationTitle") || (0, cD.q)(ED || DD || "");
      return null !== vD && nD ? `${vD} ${nD}` : vD
    }
  },
  40272: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD
    });
    var cD = aD(70),
      mD = aD(25),
      kD = aD(2e3);

    function TD(DD) {
      const [ED, aD] = (0, cD.useState)((() => mD.d.get("clientEscMenuOptions")[DD]));
      return (0, kD.e)("appManagerUpdated|clientEscMenuOptions", (ED => {
        aD(ED[DD])
      })), ED
    }
  },
  11044: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(70),
      mD = aD(44);

    function kD(DD, ED) {
      var aD;
      const [kD, TD] = (0, cD.useState)(null !== (aD = mD.h.getItem(DD)) && void 0 !== aD ? aD : ED);
      return [kD, ED => {
        mD.h.setItem(DD, ED), TD(ED)
      }]
    }
  },
  40146: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(70),
      mD = aD(905);
    const kD = 2e3,
      TD = 1e3;

    function vD(DD) {
      let {
        idleOnly: ED = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [aD, vD] = (0, cD.useState)(DD);
      return DD && !aD && vD(!0), (0, cD.useEffect)((() => {
        if (aD) return;
        if (ED) return (0, mD.b)() ? (0, mD.f)((() => {
          vD(!0)
        })) : void 0;
        let DD = !0;
        const cD = () => {
            DD && (DD = !1, vD(!0))
          },
          nD = "function" === typeof window.requestIdleCallback,
          sD = nD ? window.requestIdleCallback(cD, {
            timeout: kD
          }) : void 0,
          ID = setTimeout(cD, nD ? kD : TD);
        return () => {
          DD = !1, clearTimeout(ID), void 0 !== sD && window.cancelIdleCallback(sD)
        }
      }), [aD, ED]), aD
    }
  },
  40280: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(70);

    function mD(DD, ED) {
      (0, cD.useLayoutEffect)((() => {
        if (!ED) return;
        const aD = document.documentElement.classList;
        return aD.add(DD), () => {
          aD.remove(DD)
        }
      }), [DD, ED])
    }
  },
  39868: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD
    });
    var cD = aD(70);

    function mD(DD) {
      let {
        attached: ED = !0,
        onWheel: aD
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const mD = (0, cD.useRef)(aD);
      mD.current = aD, (0, cD.useEffect)((() => {
        if (!ED) return;
        const aD = DD.current;

        function cD(DD) {
          var ED;
          null === (ED = mD.current) || void 0 === ED || ED.call(mD), Math.abs(DD.deltaY) <= Math.abs(DD.deltaX) || aD.scrollWidth <= aD.clientWidth || (DD.preventDefault(), aD.scrollLeft += DD.deltaY)
        }
        return aD.addEventListener("wheel", cD, {
          passive: !1
        }), () => {
          aD.removeEventListener("wheel", cD)
        }
      }), [DD, ED])
    }
  },
  40121: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      f: () => uD
    });
    var cD = aD(13670),
      mD = aD(28),
      kD = aD(2e3),
      TD = aD(40094),
      vD = aD(40110);
    const nD = "bedwarsShopKey";
    let sD = null;

    function ID(DD, ED) {
      const aD = (0, vD.H)(DD, (DD => (0, TD.g)(ED, DD, (0, cD.d)(DD, null))));
      JSON.stringify(aD) !== JSON.stringify(sD) && (sD = aD, mD.l.Ou(nD, aD, !0))
    }

    function uD() {
      return (0, kD.i)(nD, sD)
    }
  },
  40110: (DD, ED, aD) => {
    aD.d(ED, {
      D: () => VD,
      H: () => QD,
      K: () => PD,
      N: () => AD,
      Q: () => wD,
      T: () => bD,
      e: () => jD,
      g: () => nD,
      j: () => yD,
      k: () => ND,
      n: () => SD,
      r: () => MD,
      u: () => uD,
      v: () => sD,
      w: () => ID,
      z: () => tD
    });
    var cD = aD(40113),
      mD = aD(40094),
      kD = aD(1450);
    const TD = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      vD = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function nD(DD, ED) {
      return (0, kD.o)(DD, ED) ? "upright" : (0, kD.h)(DD, ED) ? "phone" : "wide"
    }

    function sD(DD) {
      return null === DD || "recycle" === DD
    }

    function ID(DD) {
      return "done" === DD || "lost" === DD
    }

    function uD(DD) {
      return Object.keys(DD).some((ED => !!DD[ED].bedwars))
    }

    function yD(DD) {
      const ED = [],
        aD = [];
      for (const cD of (0, mD.o)(DD)) {
        const mD = DD[cD].bedwars;
        mD ? ED.push({
          categoryKey: cD,
          tab: mD.tab
        }) : aD.push({
          categoryKey: cD,
          tab: null
        })
      }
      return [...ED, ...aD]
    }

    function SD(DD) {
      return yD(DD).map((DD => {
        let {
          categoryKey: ED
        } = DD;
        return ED
      }))
    }

    function CD(DD, ED) {
      var aD, cD;
      return null !== (aD = null === (cD = yD(DD).find((DD => {
        let {
          tab: aD
        } = DD;
        return ED(aD)
      }))) || void 0 === cD ? void 0 : cD.categoryKey) && void 0 !== aD ? aD : null
    }

    function FD(DD) {
      for (const aD in DD) {
        var ED;
        const cD = null === (ED = DD[aD].bedwars) || void 0 === ED ? void 0 : ED.grid;
        if (cD) return cD
      }
      return null
    }

    function jD(DD, ED) {
      const aD = FD(DD);
      return aD ? "upright" === ED ? {
        ...vD,
        columns: aD.uprightColumns,
        fullTiles: !0
      } : "phone" === ED ? {
        columns: aD.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...TD,
        columns: aD.columns
      } : "upright" === ED ? vD : TD
    }

    function VD(DD, ED) {
      return FD(DD) ? ED.maxRows : Math.min(ED.maxRows, function(DD, ED) {
        let {
          columns: aD
        } = ED, cD = 1;
        for (const {
            categoryKey: mD,
            tab: kD
          }
          of yD(DD)) sD(kD) || (cD = Math.max(cD, WD(DD[mD].items, aD)));
        return cD
      }(DD, ED))
    }

    function eD(DD, ED, aD) {
      const cD = new Map;
      for (const {
          categoryKey: mD,
          tab: kD
        }
        of yD(DD)) {
        if (sD(kD)) continue;
        const TD = DD[mD].items,
          vD = Math.max(1, WD(TD, ED.columns, wD(DD, mD, aD))),
          nD = MD(TD) ? vD : 0;
        cD.set(`${vD}:${nD}`, {
          rows: vD,
          chipRows: nD
        })
      }
      return [...cD.values()]
    }

    function bD(DD, ED, aD) {
      return `max(${[{rows:VD(DD,ED),chipRows:0},...eD(DD,ED,aD)].map((DD=>{let{rows:ED,chipRows:aD}=DD;return`
      $ {
        ED
      }*
      var (--bwTileH) + $ {
        aD
      }*
      var (--bwChipH) + $ {
        ED - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function WD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const cD = null !== aD && void 0 !== aD ? aD : Math.ceil(PD(DD).length / ED);
      return ND(DD).length > 0 ? cD + 1 : cD
    }

    function wD(DD, ED, aD) {
      var cD;
      const mD = FD(DD);
      return "upright" === aD && mD && null !== (cD = DD[ED].bedwars) && void 0 !== cD && cD.transposeUpright ? mD.columns : null
    }

    function MD(DD) {
      return Object.values(DD).some((DD => {
        var ED;
        return void 0 !== (null === (ED = DD.bedwars) || void 0 === ED ? void 0 : ED.chipIn)
      }))
    }

    function AD(DD, ED) {
      const aD = DD.bedwars;
      return null !== aD && void 0 !== aD && aD.lost ? "lost" : !1 === DD.canBuy || null !== aD && void 0 !== aD && aD.tiers && aD.tiers.owned >= aD.tiers.total ? "done" : ED ? "buy" : "short"
    }

    function PD(DD) {
      return (0, mD.o)(DD).filter((ED => {
        var aD;
        return !(null !== (aD = DD[ED].bedwars) && void 0 !== aD && aD.board)
      }))
    }

    function ND(DD) {
      const ED = [];
      for (const mD of cD.g)
        for (const cD in DD) {
          var aD;
          (null === (aD = DD[cD].bedwars) || void 0 === aD ? void 0 : aD.board) === mD && ED.push({
            stat: mD,
            itemKey: cD
          })
        }
      return ED
    }
    const GD = ["quickBuy", "luckyBlocks"];

    function tD(DD) {
      return null !== DD && GD.includes(DD)
    }

    function KD(DD) {
      var ED;
      return null !== (ED = CD(DD, tD)) && void 0 !== ED ? ED : CD(DD, (DD => "upgrades" === DD))
    }

    function HD(DD, ED) {
      const aD = CD(DD, tD);
      return null !== aD && Object.values(DD[aD].items).some(ED)
    }

    function QD(DD, ED) {
      return uD(DD) ? {
        opens: KD(DD),
        goldDot: HD(DD, ED)
      } : null
    }
  },
  40007: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => VD
    });
    aD(40016);
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(4e4);

    function vD(DD, ED) {
      return Math.max(1, Math.round(DD * ED))
    }

    function nD(DD, ED) {
      const aD = ED * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        cD = function(DD, ED) {
          if (DD.lines) return vD(DD.lineThickness, ED) % 2;
          if (DD.dot) return vD(DD.dotSize, ED) % 2;
          return sD(DD, ED) % 2
        }(DD, ED),
        mD = ID(DD.lineThickness * aD, cD),
        kD = vD(DD.lineLength, aD),
        TD = Math.round(DD.gap * aD),
        nD = DD.outline > 0 ? vD(DD.outline, aD) : 0,
        yD = [];
      if (DD.lines && (yD.push({
          x: mD + TD,
          y: 0,
          w: kD,
          h: mD,
          arm: "right"
        }), yD.push({
          x: -TD - kD,
          y: 0,
          w: kD,
          h: mD,
          arm: "left"
        }), yD.push({
          x: 0,
          y: mD + TD,
          w: mD,
          h: kD,
          arm: "down"
        }), DD.tStyle || yD.push({
          x: 0,
          y: -TD - kD,
          w: mD,
          h: kD,
          arm: "up"
        }), 0 === TD && yD.push({
          x: 0,
          y: 0,
          w: mD,
          h: mD
        })), DD.dot) {
        const ED = ID(DD.dotSize * aD, cD),
          kD = DD.lines && 0 === TD && DD.dotSize > DD.lineThickness ? Math.max(ED, mD + 2) : ED,
          vD = (mD - kD) / 2;
        yD.push({
          x: vD,
          y: vD,
          w: kD,
          h: kD
        })
      }
      const SD = yD.map((DD => ({
        ...DD,
        x: DD.x - nD,
        y: DD.y - nD,
        w: DD.w + 2 * nD,
        h: DD.h + 2 * nD
      })));
      let CD = null,
        FD = null;
      if (DD.circle) {
        const ED = vD(DD.circleThickness, aD),
          kD = function(DD, ED) {
            return DD + (DD % 2 === ED ? 0 : 1)
          }(sD(DD, aD), cD),
          TD = (mD - kD) / 2;
        CD = uD(TD, kD, ED), nD > 0 && (FD = uD(TD - nD, kD + 2 * nD, ED + 2 * nD))
      }
      return {
        cell: mD,
        fills: yD,
        outlines: nD > 0 ? SD : [],
        ring: CD,
        ringOutline: FD
      }
    }

    function sD(DD, ED) {
      return Math.round(DD.circleRadius * ED * 2 + vD(DD.circleThickness, ED))
    }

    function ID(DD, ED) {
      return Math.max(2 - ED, 2 * Math.round((DD - ED) / 2) + ED)
    }

    function uD(DD, ED, aD) {
      const cD = 2 * aD >= ED - 1;
      return {
        x: DD,
        y: DD,
        size: ED,
        border: Math.min(aD, Math.floor(ED / 2)),
        filled: cD
      }
    }
    var yD = aD(1435);
    const SD = 1.4,
      CD = .999,
      FD = .001;

    function jD(DD) {
      return String(DD ? CD : FD)
    }

    function VD(DD) {
      return "classic" === DD.settings.style ? (0, yD.jsx)(WD, {
        ...DD
      }) : (0, yD.jsx)(tD, {
        ...DD
      })
    }
    const eD = .125;

    function bD(DD, ED) {
      const aD = {};
      if (DD.color !== TD.h.color && (aD.color = (0, TD.l)(DD.color)), DD.opacity !== TD.h.opacity && (aD.opacity = DD.opacity / 100), DD.outline !== TD.h.outline || DD.outlineColor !== TD.h.outlineColor) {
        const ED = DD.outline,
          cD = (0, TD.l)(DD.outlineColor);
        aD.textShadow = ED > 0 ? `-${ED}px 0 ${cD}, 0 ${ED}px ${cD}, ${ED}px 0 ${cD}, 0 -${ED}px ${cD}` : "none"
      }
      if (DD.size !== TD.h.size) {
        const cD = DD.size / 100;
        aD.fontSize = ED ? `calc(max(1.3rem, 18px) * ${cD})` : `calc(1.3rem * ${cD})`, aD.marginTop = `-${eD}em`, aD.transformOrigin = `50% calc(50% + ${eD}em)`
      }
      return aD
    }

    function WD(DD) {
      let {
        settings: ED,
        touch: aD,
        inPreview: cD,
        inEditor: TD,
        pressed: vD = !1,
        pressRef: nD
      } = DD;
      const sD = (0, kD.useRef)(null),
        ID = (0, kD.useRef)(null),
        uD = void 0 !== nD && ED.growOnClick;
      (0, kD.useLayoutEffect)((() => {
        if (nD && uD) return nD.current = DD => {
          sD.current && ID.current && (sD.current.style.opacity = jD(!DD), ID.current.style.opacity = jD(DD))
        }, () => {
          nD.current = null
        }
      }), [nD, uD]);
      const CD = DD => (0, yD.jsx)("div", {
        className: mD()("Crosshair", {
          Touch: aD,
          CrosshairInPreview: cD,
          CrosshairInEditor: TD || cD
        }),
        style: {
          transform: DD ? `scale(${SD})` : "scale(1)",
          ...bD(ED, aD)
        },
        children: "+"
      });
      return uD ? (0, yD.jsxs)(yD.Fragment, {
        children: [(0, yD.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: sD,
          style: {
            opacity: jD(!vD)
          },
          children: CD(!1)
        }), (0, yD.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: ID,
          style: {
            opacity: jD(vD)
          },
          children: CD(!0)
        })]
      }) : CD(vD && ED.growOnClick)
    }

    function wD(DD, ED) {
      return DD / ED + "px"
    }

    function MD(DD, ED, aD, cD) {
      return {
        ...ND(DD, ED, aD),
        width: wD(DD.w, aD),
        height: wD(DD.h, aD),
        background: cD
      }
    }

    function AD(DD, ED, aD) {
      return {
        left: wD(DD.x, ED),
        top: wD(DD.y, ED),
        width: wD(DD.size, ED),
        height: wD(DD.size, ED),
        borderWidth: wD(DD.border, ED),
        borderColor: aD,
        background: DD.filled ? aD : void 0
      }
    }
    const PD = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function ND(DD, ED, aD) {
      const [cD, mD] = DD.arm ? PD[DD.arm] : [0, 0], kD = Math.round(ED * aD);
      return {
        left: wD(DD.x + cD * kD, aD),
        top: wD(DD.y + mD * kD, aD)
      }
    }

    function GD(DD) {
      return DD.arm ? {
        "data-arm": DD.arm,
        "data-x": DD.x,
        "data-y": DD.y
      } : {}
    }

    function tD(DD) {
      let {
        settings: ED,
        inPreview: aD,
        inEditor: cD,
        pressed: vD = !1,
        spread: sD,
        spreadRef: ID
      } = DD;
      const uD = (0, kD.useRef)(null),
        {
          box: CD,
          dpr: FD
        } = function(DD) {
          const [ED, aD] = (0, kD.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, kD.useLayoutEffect)((() => {
            const ED = DD.current;
            if (!ED) return;
            const cD = () => {
              const DD = ED.getBoundingClientRect(),
                cD = window.devicePixelRatio || 1;
              aD((ED => ED.dpr === cD && ED.box.left === DD.left && ED.box.top === DD.top && ED.box.width === DD.width && ED.box.height === DD.height ? ED : {
                box: {
                  left: DD.left,
                  top: DD.top,
                  width: DD.width,
                  height: DD.height
                },
                dpr: cD
              }))
            };
            cD();
            const mD = new ResizeObserver(cD);
            return mD.observe(ED), window.addEventListener("resize", cD), window.addEventListener("scroll", cD, !0), () => {
              mD.disconnect(), window.removeEventListener("resize", cD), window.removeEventListener("scroll", cD, !0)
            }
          }), [DD]), ED
        }(uD),
        jD = (0, kD.useRef)(FD);
      jD.current = FD;
      const VD = nD(ED, FD, vD && ED.growOnClick ? SD : 1),
        eD = function(DD, ED, aD) {
          const cD = Math.round((DD.left + DD.width / 2) * aD - ED / 2),
            mD = Math.round((DD.top + DD.height / 2) * aD - ED / 2);
          return {
            x: cD / aD - DD.left,
            y: mD / aD - DD.top
          }
        }(CD, VD.cell, FD),
        bD = (0, TD.l)(ED.color),
        WD = (0, TD.l)(ED.outlineColor),
        wD = (0, kD.useRef)(0);
      (0, kD.useLayoutEffect)((() => {
        if (ID) return ID.current = DD => {
          var ED;
          wD.current = DD, null === (ED = uD.current) || void 0 === ED || ED.querySelectorAll("[data-arm]").forEach((ED => {
            Object.assign(ED.style, ND(function(DD) {
              return {
                x: Number(DD.dataset.x),
                y: Number(DD.dataset.y),
                arm: DD.dataset.arm
              }
            }(ED), DD, jD.current))
          }))
        }, () => {
          ID.current = null
        }
      }), [ID]);
      const PD = null !== sD && void 0 !== sD ? sD : wD.current;
      return (0, yD.jsx)("div", {
        ref: uD,
        className: mD()("CrosshairShapes", {
          CrosshairInPreview: aD,
          CrosshairInEditor: cD || aD,
          CrosshairSpreads: void 0 !== ID
        }),
        children: (0, yD.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: eD.x,
            top: eD.y,
            opacity: ED.opacity / 100
          },
          children: (0, yD.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [VD.ringOutline && (0, yD.jsx)("div", {
              className: "CrosshairRing",
              style: AD(VD.ringOutline, FD, WD)
            }), VD.outlines.map(((DD, ED) => (0, yD.jsx)("div", {
              className: "CrosshairPart",
              ...GD(DD),
              style: MD(DD, PD, FD, WD)
            }, `o${ED}`))), VD.ring && (0, yD.jsx)("div", {
              className: "CrosshairRing",
              style: AD(VD.ring, FD, bD)
            }), VD.fills.map(((DD, ED) => (0, yD.jsx)("div", {
              className: "CrosshairPart",
              ...GD(DD),
              style: MD(DD, PD, FD, bD)
            }, `f${ED}`)))]
          })
        })
      })
    }
  },
  40019: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      h: () => jD,
      j: () => FD
    });
    var cD = aD(4e4);
    const mD = "XH1-",
      kD = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      TD = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      vD = ["color", "outlineColor"],
      nD = 1 + 3 * vD.length + TD.length + 1,
      sD = Math.ceil(8 * nD / Math.log2(62)),
      ID = mD.length + sD;

    function uD(DD) {
      let ED = 90;
      for (const aD of DD) ED = 31 * ED + aD & 255;
      return ED
    }
    const yD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      SD = BigInt(yD.length);

    function CD(DD, ED) {
      let aD = 0n;
      for (const mD of DD) {
        const DD = yD.indexOf(mD);
        if (DD < 0) return null;
        aD = aD * SD + BigInt(DD)
      }
      if (aD >> BigInt(8 * ED) !== 0n) return null;
      const cD = [];
      for (let mD = 0; mD < ED; mD++) cD.unshift(Number(0xffn & aD)), aD >>= 8n;
      return cD
    }

    function FD(DD) {
      let ED = "shapes" === DD.style ? 1 : 0;
      kD.forEach(((aD, cD) => {
        DD[aD] && (ED |= 1 << cD + 1)
      }));
      const aD = [ED];
      for (const mD of vD) {
        const ED = (0, cD.k)(mD, DD[mD]);
        aD.push(ED >> 16 & 255, ED >> 8 & 255, 255 & ED)
      }
      for (const mD of TD) {
        const {
          min: ED,
          step: kD
        } = cD.d[mD];
        aD.push(Math.round(((0, cD.k)(mD, DD[mD]) - ED) / kD))
      }
      return aD.push(uD(aD)), mD + function(DD, ED) {
        let aD = 0n;
        for (const mD of DD) aD = aD << 8n | BigInt(mD);
        let cD = "";
        for (let mD = 0; mD < ED; mD++) cD = yD[Number(aD % SD)] + cD, aD /= SD;
        return cD
      }(aD, sD)
    }

    function jD(DD) {
      for (const ED of DD.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${sD}})`, "gi"))) {
        const DD = VD(CD(ED[1], nD));
        if (DD) return DD
      }
      return null
    }

    function VD(DD) {
      if (!DD || DD.length !== nD || uD(DD.slice(0, -1)) !== DD[DD.length - 1]) return null;
      const ED = DD[0],
        aD = {
          ...cD.h,
          style: 1 & ED ? "shapes" : "classic"
        };
      kD.forEach(((DD, cD) => {
        aD[DD] = 0 !== (ED & 1 << cD + 1)
      }));
      let mD = 1;
      for (const cD of vD) aD[cD] = DD[mD] << 16 | DD[mD + 1] << 8 | DD[mD + 2], mD += 3;
      for (const kD of TD) {
        const {
          min: ED,
          step: TD
        } = cD.d[kD];
        aD[kD] = (0, cD.k)(kD, ED + DD[mD] * TD), mD++
      }
      return aD
    }
  },
  4e4: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      h: () => mD,
      k: () => kD,
      l: () => sD,
      m: () => nD,
      q: () => ID,
      u: () => vD,
      v: () => TD
    });
    const cD = {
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
      mD = Object.freeze({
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

    function kD(DD, ED) {
      var aD;
      const {
        min: kD,
        max: TD,
        step: vD
      } = cD[DD];
      if (!Number.isFinite(ED)) return mD[DD];
      const nD = (null !== (aD = String(vD).split(".")[1]) && void 0 !== aD ? aD : "").length,
        sD = Number((Math.round(ED / vD) * vD).toFixed(nD));
      return Math.min(TD, Math.max(kD, sD))
    }

    function TD(DD, ED, aD) {
      const cD = "number" === typeof aD ? kD(ED, aD) : aD;
      return {
        ...DD,
        [ED]: cD
      }
    }

    function vD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(mD).every((cD => aD.includes(cD) || DD[cD] === ED[cD]))
    }

    function nD(DD) {
      return vD(DD, mD)
    }

    function sD(DD) {
      return `#${DD.toString(16).padStart(6,"0")}`
    }

    function ID(DD) {
      const ED = /^#?([0-9a-f]{6})$/i.exec(DD.trim());
      return ED ? parseInt(ED[1], 16) : null
    }
  },
  40021: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      g: () => uD,
      k: () => yD,
      m: () => SD
    });
    var cD = aD(70),
      mD = aD(44),
      kD = aD(40019),
      TD = aD(4e4);
    const vD = "crosshairCode";
    let nD = null;
    const sD = new Set;

    function ID() {
      if (null === nD) {
        var DD;
        const ED = mD.h.getItem(vD);
        nD = null !== (DD = "string" === typeof ED ? (0, kD.h)(ED) : null) && void 0 !== DD ? DD : TD.h
      }
      return nD
    }

    function uD(DD) {
      nD = DD, (0, TD.m)(DD) ? mD.h.removeItem(vD) : mD.h.setItem(vD, (0, kD.j)(DD));
      for (const ED of sD) ED()
    }

    function yD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }

    function SD() {
      const [DD, ED] = (0, cD.useState)(ID);
      return (0, cD.useEffect)((() => {
        const DD = () => {
          ED(ID())
        };
        return DD(), yD(DD)
      }), []), DD
    }
  },
  39949: (DD, ED, aD) => {
    function cD(DD, ED) {
      return ED || "hotbar" !== DD
    }

    function mD(DD, ED) {
      const aD = DD.hudInfoPosition;
      return null !== aD && cD(aD, ED) ? aD : "bottomLeft"
    }
    aD.d(ED, {
      e: () => cD,
      g: () => mD
    })
  },
  39844: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => vD,
      m: () => kD,
      p: () => nD
    });
    var cD = aD(70),
      mD = aD(85);
    const kD = (0, cD.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      TD = (0, cD.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function vD(DD) {
      let {
        children: ED
      } = DD;
      const aD = (0, cD.useContext)(kD).page;
      return null === aD ? null : (0, mD.createPortal)(ED, aD)
    }

    function nD(DD) {
      const ED = (0, cD.useContext)(TD);
      (0, cD.useLayoutEffect)((() => {
        if (DD) return ED((DD => DD + 1)), () => {
          ED((DD => DD - 1))
        }
      }), [DD, ED])
    }
  },
  39866: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD
    });
    var cD = aD(1911),
      mD = aD(1435);

    function kD(DD) {
      let {
        icon: ED
      } = DD;
      return "string" === typeof ED ? (0, mD.jsx)(cD.e, {
        name: ED
      }) : (0, mD.jsx)(ED, {})
    }
  },
  11187: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => uD
    });
    var cD = aD(70);
    const mD = "data-tab-swipe-ignore",
      kD = {
        [mD]: ""
      },
      TD = 60,
      vD = 2.5,
      nD = 700,
      sD = 24,
      ID = `input, textarea, select, [contenteditable], [${mD}]`;

    function uD(DD, ED, aD) {
      const mD = (0, cD.useRef)(aD);
      mD.current = aD, (0, cD.useEffect)((() => {
        const aD = DD.current;
        if (!ED || null === aD) return;
        let cD = null;
        const kD = DD => {
            cD = null;
            const ED = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || ED.clientX < sD || ED.clientX > window.innerWidth - sD || null !== DD.target.closest(ID) || (cD = {
              x: ED.clientX,
              y: ED.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          uD = DD => {
            const ED = cD;
            if (cD = null, null === ED || DD.touches.length > 0 || DD.timeStamp - ED.time > nD) return;
            const kD = DD.changedTouches[0],
              sD = kD.clientX - ED.x,
              ID = kD.clientY - ED.y;
            Math.abs(sD) >= TD && Math.abs(sD) >= vD * Math.abs(ID) && ! function(DD, ED) {
              for (let aD = DD; null !== aD && aD !== ED; aD = aD.parentElement)
                if (aD.scrollWidth > aD.clientWidth + 1) {
                  const DD = getComputedStyle(aD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(ED.target, aD) && mD.current(sD < 0 ? 1 : -1)
          },
          yD = () => {
            cD = null
          };
        return aD.addEventListener("touchstart", kD, {
          passive: !0
        }), aD.addEventListener("touchend", uD, {
          passive: !0
        }), aD.addEventListener("touchcancel", yD, {
          passive: !0
        }), () => {
          aD.removeEventListener("touchstart", kD), aD.removeEventListener("touchend", uD), aD.removeEventListener("touchcancel", yD)
        }
      }), [DD, ED])
    }
  },
  39939: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => cD
    });
    const cD = "image/jpeg",
      mD = "jpg"
  },
  39943: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      f: () => sD,
      g: () => ID
    });
    var cD = aD(2388),
      mD = aD(6888),
      kD = aD(104),
      TD = aD(2487),
      vD = aD(39939);

    function nD() {
      return !(0, kD.isMobileApp)() || cD.appBridge.supports("photos")
    }
    async function sD(DD) {
      var ED, aD;
      if ((0, kD.isMobileApp)()) {
        const {
          saved: ED
        } = await cD.appBridge.request("photos.save", {
          data: await (0, mD.e)(DD),
          mimeType: vD.f
        });
        return ED ? "saved" : "denied"
      }
      return (0, kD.isIOS)() && null !== (ED = (aD = navigator).canShare) && void 0 !== ED && ED.call(aD, {
        files: [DD]
      }) ? ID(DD) : ((0, TD.d)(DD, DD.name), "saved")
    }
    async function ID(DD) {
      try {
        return await navigator.share({
          files: [DD]
        }), "shared"
      } catch (ED) {
        if (ED instanceof DOMException && "AbortError" === ED.name) return "ka";
        if (ED instanceof DOMException && "NotAllowedError" === ED.name) return "needsTap";
        throw ED
      }
    }
  },
  39934: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => CD,
      e: () => FD,
      i: () => jD,
      l: () => VD
    });
    var cD = aD(25),
      mD = aD(39889),
      kD = aD(2238),
      TD = aD(13744);
    const vD = 64,
      nD = 8;
    async function sD(DD) {
      try {
        const ED = await createImageBitmap(DD, {
          resizeWidth: vD,
          resizeHeight: vD,
          resizeQuality: "high"
        });
        try {
          const DD = document.createElement("canvas");
          DD.width = vD, DD.height = vD;
          const aD = DD.getContext("2d", {
            willReadFrequently: !0
          });
          return aD.drawImage(ED, 0, 0, vD, vD),
            function(DD) {
              for (let ED = 0; ED < DD.length; ED += 4)
                if (DD[ED] > nD || DD[ED + 1] > nD || DD[ED + 2] > nD) return !1;
              return !0
            }(aD.getImageData(0, 0, vD, vD).data)
        } finally {
          ED.close()
        }
      } catch (ED) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", ED), !1
      }
    }
    var ID = aD(39939);
    const uD = 8294400,
      yD = .92,
      SD = 3;
    class CD extends Error {
      constructor(DD) {
        super(`The photo came out blank ${DD} times`), this.name = "BlankPhotoError"
      }
    }

    function FD() {
      (0, kD.k)(), cD.d.set({
        screenshotMode: !0
      })
    }

    function jD() {
      cD.d.set({
        screenshotMode: !1
      })
    }
    async function VD() {
      const DD = performance.now(),
        ED = await async function(DD, ED) {
          let aD = 0;
          for (; aD < SD;) {
            let mD;
            try {
              mD = await DD()
            } catch (cD) {
              if (0 === aD) throw cD;
              return {
                outcome: "failed",
                error: cD,
                blanks: aD
              }
            }
            if (!await ED(mD)) return {
              outcome: "saved",
              blob: mD,
              blanks: aD
            };
            aD++
          }
          return {
            outcome: "refused",
            blanks: aD
          }
        }((async () => {
          const {
            width: DD,
            height: ED,
            scale: aD
          } = function(DD, ED, aD) {
            const cD = Math.max(1, DD),
              mD = Math.max(1, ED),
              kD = Math.min(Math.max(1, aD), Math.sqrt(uD / (cD * mD)));
            return {
              width: Math.round(cD * kD),
              height: Math.round(mD * kD),
              scale: kD
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await mD.devTools.capturePhoto(DD, ED, {
            scale: aD,
            type: ID.f,
            quality: yD
          })).blob
        }), sD);
      if (ED.blanks > 0) {
        const cD = (0, TD.d)();
        aD.e(357).then((() => aD(45405))).then((aD => {
          let {
            reportBlankPhoto: mD
          } = aD;
          mD(ED.blanks, ED.outcome, DD, cD)
        })).catch((DD => {
          console.warn("Screenshot mode: couldn't report a blank photo", DD)
        }))
      }
      switch (ED.outcome) {
        case "saved":
          return new File([ED.blob], function(DD) {
            const ED = DD => String(DD).padStart(2, "0"),
              aD = `${DD.getFullYear()}${ED(DD.getMonth()+1)}${ED(DD.getDate())}`,
              cD = `${ED(DD.getHours())}${ED(DD.getMinutes())}${ED(DD.getSeconds())}`;
            return `bloxd-${aD}-${cD}.${ID.c}`
          }(new Date), {
            type: ID.f
          });
        case "refused":
          throw new CD(ED.blanks);
        case "failed":
          throw ED.error
      }
    }
  },
  40094: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      g: () => kD,
      k: () => mD,
      m: () => nD,
      o: () => TD
    });
    var cD = aD(433);

    function mD(DD, ED) {
      return !(0, cD.L)(ED) && !(0, cD.L)(DD) && ED in DD
    }

    function kD(DD, ED, aD) {
      var mD, kD;
      return (isNaN(aD) || (0, cD.L)(ED.currency) || !(0, cD.L)(DD) && ED.currency in DD && aD <= DD[ED.currency].amount) && (null === (mD = ED.canBuy) || void 0 === mD || mD) && !(null !== (kD = ED.hidden) && void 0 !== kD && kD)
    }

    function TD(DD) {
      return DD ? Object.keys(DD).sort(((ED, aD) => {
        var cD, mD, kD, TD;
        const vD = (null !== (cD = null === (mD = DD[aD]) || void 0 === mD ? void 0 : mD.sortPriority) && void 0 !== cD ? cD : 0) - (null !== (kD = null === (TD = DD[ED]) || void 0 === TD ? void 0 : TD.sortPriority) && void 0 !== kD ? kD : 0);
        return 0 !== vD ? vD : ED.localeCompare(aD)
      })) : []
    }
    const vD = 3e3,
      nD = "openShopOnCategory"
  },
  40275: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD,
      c: () => vD
    });
    var cD = aD(70),
      mD = aD(8304),
      kD = aD(104),
      TD = aD(2820);

    function vD(DD, ED, aD, TD) {
      (0, cD.useEffect)((() => {
        var cD;
        const vD = (0, mD.c)();
        if (!ED || null === vD || (0, kD.isMobileApp)()) return;
        const nD = null === (cD = DD.current) || void 0 === cD ? void 0 : cD.querySelector(aD);
        return nD ? vD(nD, TD) : void 0
      }), [DD, ED, aD, TD])
    }

    function nD(DD) {
      const ED = (0, cD.useRef)(null);
      return vD(ED, DD, ".InvenBody", (0, TD.h)("inventory", (DD => null !== DD.chest)) ? "chest" : "inventory"), ED
    }
  },
  13573: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      e: () => cD
    });
    const cD = "controllerOpenKeyboard",
      mD = "controllerKeyboardVisible"
  },
  13678: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => VD,
      e: () => wD,
      f: () => WD,
      j: () => bD,
      k: () => MD,
      n: () => AD
    });
    var cD = aD(148),
      mD = aD(70),
      kD = aD(2e3),
      TD = aD(1522),
      vD = aD(28),
      nD = aD(44),
      sD = aD(13674);
    const ID = "quickChatPhrases",
      uD = "quickChatCustomPhrasesChanged",
      yD = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      SD = DD => {
        if ("string" !== typeof DD) return null;
        const ED = DD.trim().slice(0, cD.Hc).trim();
        return "" === ED || ED.startsWith("/") ? null : ED
      },
      CD = DD => {
        const ED = {};
        if (!Array.isArray(DD)) return ED;
        for (const aD of DD) {
          if (!Array.isArray(aD)) continue;
          const DD = sD.d.find((DD => yD[DD] === aD[0])),
            cD = SD(aD[1]);
          void 0 !== DD && null !== cD && (ED[DD] = cD)
        }
        return ED
      };
    let FD = CD(nD.h.getItem(ID));
    const jD = () => {
      FD = CD(nD.h.getItem(ID))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (DD => {
      DD.key !== nD.h.userKeyToStorageKey(ID) && null !== DD.key || (jD(), vD.l.Ou(uD, FD))
    }));
    const VD = () => FD,
      eD = DD => {
        FD = DD;
        const ED = (DD => sD.d.flatMap((ED => {
          const aD = DD[ED];
          return void 0 === aD ? [] : [
            [yD[ED], aD]
          ]
        })))(DD);
        0 === ED.length ? nD.h.removeItem(ID) : nD.h.setItem(ID, ED), vD.l.Ou(uD, DD)
      },
      bD = (DD, ED, aD) => {
        const cD = SD(ED),
          mD = {
            ...FD
          };
        null === cD || cD === aD ? delete mD[DD] : mD[DD] = cD, mD[DD] !== FD[DD] && eD(mD)
      },
      WD = DD => {
        if (void 0 !== FD[DD]) {
          const ED = {
            ...FD
          };
          delete ED[DD], eD(ED)
        }
      },
      wD = () => {
        Object.keys(FD).length > 0 && eD({})
      },
      MD = () => (0, kD.i)(uD, FD),
      AD = () => {
        const {
          t: DD
        } = (0, TD.H)(), ED = MD();
        return (0, mD.useMemo)((() => sD.d.map((aD => {
          var cD;
          return null !== (cD = ED[aD]) && void 0 !== cD ? cD : DD(aD)
        }))), [DD, ED])
      }
  },
  13674: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => cD,
      f: () => mD
    });
    const cD = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const mD = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(DD) {
          return !(DD - this.lastSendMs < 2e3) && (this.lastSendMs = DD, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      kD = (DD, ED, aD) => {
        if (!DD.startsWith("/")) return [];
        const cD = [];
        for (let mD = ED.length - 1; mD >= 0 && cD.length < aD; mD--) {
          const aD = ED[mD].trim();
          aD.startsWith(DD) && aD !== DD && !cD.includes(aD) && cD.push(aD)
        }
        return cD
      }
  },
  13779: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    var cD = aD(25),
      mD = aD(3178),
      kD = aD(1870),
      TD = aD(1934);
    const vD = async () => {
      if ((0, TD.j)()) {
        if (!0 !== await kD.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== cD.d.get("gameState")) return
      }(0, mD.d)()
    }
  },
  8304: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD,
      g: () => mD
    });
    let cD = null;

    function mD(DD) {
      cD = DD
    }

    function kD() {
      return cD
    }
  },
  39893: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = new Set(["chunkBorders"])
  },
  39889: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      coreDevTools: () => mD,
      devTools: () => kD
    });
    var cD = aD(1656);
    const mD = {
      tools: aD(39893).b,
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
    const kD = new class {
      constructor() {
        this.host = mD
      }
      setHost(DD) {
        this.host = null !== DD && void 0 !== DD ? DD : mD
      }
      supports(DD) {
        return this.host.tools.has(DD)
      }
      downloadScene(DD, ED) {
        return this.host.downloadScene(DD, ED)
      }
      setAmbientLightIntensity(DD) {
        return this.host.setAmbientLightIntensity(DD)
      }
      capturePhoto(DD, ED, aD) {
        return this.host.capturePhoto(DD, ED, aD)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, cD.tb)((() => {
      kD.setHost(mD)
    }))
  },
  40160: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD,
      f: () => sD
    });
    var cD = aD(2134),
      mD = aD(3814);

    function kD(DD) {
      var ED;
      return {
        ...mD.d.store,
        yaw: mD.d.store.yaw + (null !== (ED = cD.d[DD].previewYaw) && void 0 !== ED ? ED : 0)
      }
    }

    function TD(DD, ED) {
      DD instanceof Promise ? DD.then(ED).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : ED(DD)
    }
    class vD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, TD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var ED;
        this.view = DD, null === (ED = this.opened) || void 0 === ED || ED.show(DD)
      }
      resize(DD, ED) {
        var aD;
        this.size = {
          width: DD,
          height: ED
        }, null === (aD = this.opened) || void 0 === aD || aD.resize(DD, ED)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class nD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), TD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [ED, aD] of this.cosmetics) DD.setCosmetic(ED, aD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.sceneShown && DD.showScene(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, ED) {
        var aD;
        this.cosmetics.set(DD, ED), null === (aD = this.opened) || void 0 === aD || aD.setCosmetic(DD, ED)
      }
      setNametag(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setNametag(DD)
      }
      playEmote(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.playEmote(DD)
      }
      setArmour(DD) {
        var ED;
        this.armour = DD, null === (ED = this.opened) || void 0 === ED || ED.setArmour(DD)
      }
      showScene(DD) {
        var ED;
        this.sceneShown = DD, null === (ED = this.opened) || void 0 === ED || ED.showScene(DD)
      }
      setParked(DD) {
        var ED;
        this.parked = DD, null === (ED = this.opened) || void 0 === ED || ED.setParked(DD)
      }
      setStill(DD) {
        var ED;
        this.still = DD, null === (ED = this.opened) || void 0 === ED || ED.setStill(DD)
      }
      setOrbit(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var ED;
        null === (ED = this.opened) || void 0 === ED || ED.setZoom(DD)
      }
      async untilDrawn(DD) {
        var ED;
        await this.ready, await (null === (ED = this.opened) || void 0 === ED ? void 0 : ED.untilDrawn(DD))
      }
      async untilShown() {
        var DD, ED;
        await this.ready, await (null === (DD = this.opened) || void 0 === DD || null === (ED = DD.untilShown) || void 0 === ED ? void 0 : ED.call(DD))
      }
      lastShown() {
        var DD, ED;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED ? void 0 : ED.lastShown()) && void 0 !== DD ? DD : null
      }
      drawWaitState() {
        var DD, ED, aD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (ED = (aD = this.opened).drawWaitState) || void 0 === ED ? void 0 : ED.call(aD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, ED, aD;
        return null !== (DD = null === (ED = this.opened) || void 0 === ED || null === (aD = ED.cantDraw) || void 0 === aD ? void 0 : aD.call(ED)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
        this.size = aD, null === (DD = this.opened) || void 0 === DD || DD.resize(...aD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const sD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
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
      openMob(DD) {
        return new vD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new vD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new vD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      openCharacter(DD, ED) {
        return new nD(this.current().openCharacter(DD, ED))
      }
    }
  },
  40156: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD.d,
      h: () => kD,
      j: () => cD.f
    });
    var cD = aD(40160);
    class mD {
      constructor() {
        this.client = "wasm"
      }
      open(DD) {
        return aD.e(235).then((() => aD(13866))).then((DD => DD.loadWasmPreviews())).then((() => {
          const ED = cD.f.hostNow();
          if (ED === this) throw new Error("the wasm client's previews set no host");
          return DD(ED)
        }))
      }
      openMob(DD) {
        return this.open((ED => ED.openMob(DD)))
      }
      openPet(DD) {
        return this.open((ED => ED.openPet(DD)))
      }
      openMobLineup(DD) {
        return this.open((ED => ED.openMobLineup(DD)))
      }
      openCharacter(DD, ED) {
        return this.open((aD => aD.openCharacter(DD, ED)))
      }
    }

    function kD(DD) {
      return cD.f.openMobLineup(DD)
    }
    cD.f.setDefaultHost((() => new mD))
  },
  40080: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      e: () => kD
    });
    const cD = new Map;

    function mD(DD) {
      var ED;
      return null === DD ? null : null !== (ED = cD.get(DD)) && void 0 !== ED ? ED : null
    }

    function kD(DD, ED) {
      return cD.set(DD, ED), () => {
        cD.get(DD) === ED && cD.delete(DD)
      }
    }
  },
  13822: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(25),
      mD = aD(1815),
      kD = aD(104);
    const TD = {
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

    function vD() {
      return (0, kD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const nD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, ED) {
        var aD;
        if (!this.deps.enabled()) return;
        const cD = TD[DD],
          mD = null !== ED && void 0 !== ED ? ED : cD.pattern;
        if (null === mD) return void console.warn("No vibration pattern for", DD);
        const kD = this.deps.now();
        kD - this.lastAnyAt < 40 && cD.priority < this.playingPriority || kD - (null !== (aD = this.lastAt.get(DD)) && void 0 !== aD ? aD : -1 / 0) < cD.minGapMs || kD < this.playingUntil && cD.priority < this.playingPriority || (this.lastAt.set(DD, kD), this.lastAnyAt = kD, this.playingUntil = kD + mD.reduce(((DD, ED) => DD + ED), 0), this.playingPriority = cD.priority, this.deps.vibrate(mD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => vD() && cD.d.get("isTouchScreen") && cD.d.get("clientEscMenuOptions").vibration && !(0, mD.f)()
    })
  },
  8836: (DD, ED, aD) => {
    function cD(DD, ED) {
      return TD(DD, ED)
    }

    function mD(DD, ED) {
      return TD(kD(DD), kD(ED))
    }

    function kD(DD) {
      var ED, aD, cD, mD, kD;
      return {
        textureOverrides: null !== (ED = DD.textureOverrides) && void 0 !== ED ? ED : {},
        modelOverrides: null !== (aD = DD.modelOverrides) && void 0 !== aD ? aD : {},
        skyBoxes: null !== (cD = DD.skyBoxes) && void 0 !== cD ? cD : {},
        customCss: null !== (mD = DD.customCss) && void 0 !== mD ? mD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kD = DD.animations) && void 0 !== kD ? kD : {}
      }
    }

    function TD(DD, ED) {
      if (DD === ED) return !0;
      if ("object" !== typeof DD || "object" !== typeof ED || null === DD || null === ED || Array.isArray(DD) !== Array.isArray(ED)) return !1;
      const aD = DD,
        cD = ED,
        mD = Object.keys(aD);
      return mD.length === Object.keys(cD).length && mD.every((DD => Object.prototype.hasOwnProperty.call(cD, DD) && TD(aD[DD], cD[DD])))
    }
    aD.d(ED, {
      e: () => mD,
      h: () => cD
    })
  },
  8829: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => vD
    });
    var cD = aD(3196),
      mD = aD(8836);
    let kD = null;

    function TD(DD) {
      kD = {
        pack: DD.metaData.id === cD.d ? null : DD
      }
    }

    function vD(DD) {
      return !(null === kD || !(0, mD.h)(kD.pack, DD)) && (kD = null, !0)
    }
  },
  13670: (DD, ED, aD) => {
    function cD(DD, ED) {
      return !DD.hidden && (ED || !DD.isRewardedAd)
    }

    function mD(DD) {
      return "object" === typeof DD ? DD.option : DD
    }

    function kD(DD, ED) {
      var aD;
      if ("dropdown" === (null === (aD = DD.userInput) || void 0 === aD ? void 0 : aD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
        for (const aD of DD.userInput.dropdownOptions)
          if (mD(aD) === ED) return "object" === typeof aD ? aD.cost : DD.cost;
        console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", ED)
      }
      return DD.cost
    }

    function TD(DD, ED, aD) {
      var cD;
      const mD = null !== (cD = aD.excludedPlayers) && void 0 !== cD ? cD : [ED];
      return DD.filter((DD => !mD.includes(DD)))
    }
    aD.d(ED, {
      d: () => kD,
      e: () => mD,
      i: () => TD,
      m: () => cD
    })
  },
  40113: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      g: () => mD
    });
    const cD = "bedwarsQuickBuy",
      mD = ["damage", "protection", "generator"]
  },
  40016: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);