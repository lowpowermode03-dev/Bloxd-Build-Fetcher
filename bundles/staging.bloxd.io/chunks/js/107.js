export const id = 107;
export const ids = [107, 286, 287];
export const modules = {
  40013: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      h: () => Dm,
      k: () => Bm,
      l: () => Am
    });
    var dm = Um(151),
      xm = Um(40021);

    function Am(mm) {
      return Object.entries(mm).sort(((mm, Hm) => Hm[1] - mm[1]))
    }

    function Dm(mm, Hm) {
      var Um, dm;
      return null !== (Um = null === Hm || void 0 === Hm || null === (dm = Hm[mm]) || void 0 === dm ? void 0 : dm.icon) && void 0 !== Um ? Um : `${mm} Enchantment`
    }

    function Bm(mm, Hm) {
      var Um;
      return `${mm}\xa0${null!==(Um=(0,dm.x)(Hm))&&void 0!==Um?Um:Hm}`
    }

    function Pm(mm, Hm, Um) {
      const Pm = Am(Hm),
        Lm = (0, dm.gb)(mm);
      Lm.push(mm ? "\n\n" : "\n");
      for (const [dm, xm] of Pm) Lm.push({
        icon: Dm(dm, Um),
        style: {
          fontSize: "1.5rem"
        }
      }), Lm.push({
        str: `${Bm(dm,xm)}\n`
      });
      Lm.push({
        str: "\n"
      });
      for (const [dm, Am] of Pm) {
        var Fm, hm;
        const mm = Dm(dm, Um),
          Hm = null !== (Fm = null === Um || void 0 === Um || null === (hm = Um[dm]) || void 0 === hm ? void 0 : hm.description) && void 0 !== Fm ? Fm : (0, xm.h)(dm);
        Lm.push({
          icon: mm,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Lm.push({
          str: Hm,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Lm.push({
          str: "\n"
        })
      }
      return Lm
    }
  },
  40092: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      d: () => hm,
      g: () => bm,
      h: () => Fm,
      l: () => Im,
      n: () => km,
      r: () => am,
      v: () => lm,
      w: () => Nm
    });
    var dm = Um(456),
      xm = Um(793),
      Am = Um(3741),
      Dm = Um(5675),
      Bm = Um(40100),
      Pm = Um(7091);
    const Lm = 420,
      Fm = 200,
      hm = .146,
      bm = 16;

    function am(mm, Hm) {
      const Um = (mm - 2 * bm) / Pm.b,
        dm = Math.floor(Math.min(Hm, Lm, Um));
      return dm >= Fm ? dm : 0
    }

    function km(mm, Hm) {
      const Um = mm.slice(-dm.c.length),
        xm = new Uint32Array(dm.c.length);
      for (let Dm = 0; Dm < dm.c.length; Dm++) {
        var Am;
        const mm = null !== (Am = Um[Dm]) && void 0 !== Am ? Am : null,
          dm = null === mm ? void 0 : Hm(mm.name);
        void 0 !== dm && (xm[Dm] = dm | sm(mm) << 16)
      }
      return xm
    }
    const Rm = 15;

    function lm(mm, Hm, Um) {
      return Um || !mm && !Hm ? "still" : mm && Hm ? "glint_animated" : mm ? "glint" : "animated"
    }

    function Im(mm) {
      return mm.some((mm => mm >>> 16 > 0))
    }

    function Nm(mm) {
      const Hm = void 0 !== mm.pet && null !== (0, Bm.k)(mm.pet),
        Um = void 0 !== mm.aura && null !== (0, Bm.g)(mm.aura);
      return !(!Hm && !Um) || xm.q.some((Hm => {
        var Um, dm;
        const xm = mm[Hm],
          Bm = void 0 === xm || null === (Um = (0, Am.i)(Hm, xm)) || void 0 === Um ? void 0 : Um.attachments;
        return null !== (dm = null === Bm || void 0 === Bm ? void 0 : Bm.some((mm => {
          var Hm;
          return void 0 !== mm.animation || void 0 !== (0, Dm.d)(null !== (Hm = mm.texture) && void 0 !== Hm ? Hm : mm.modelGlb)
        }))) && void 0 !== dm && dm
      }))
    }

    function sm(mm) {
      var Hm, Um;
      const dm = null === mm || void 0 === mm || null === (Hm = mm.attributes) || void 0 === Hm || null === (Um = Hm.customAttributes) || void 0 === Um ? void 0 : Um.enchantmentTier,
        xm = "string" === typeof dm ? /^Tier ([1-5])$/.exec(dm) : null;
      return null === xm ? 0 : Number(xm[1])
    }
  },
  40030: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => am,
      C: () => lm,
      d: () => km,
      e: () => Qm,
      h: () => Mm,
      k: () => hm,
      n: () => bm,
      p: () => Km,
      s: () => Rm,
      u: () => Im,
      y: () => pm
    });
    var dm = Um(456),
      xm = Um(483),
      Am = Um(469),
      Dm = Um(151),
      Bm = Um(4704),
      Pm = Um(40038),
      Lm = Um(5212),
      Fm = Um(40013);

    function hm(mm, Hm) {
      var Um;
      let {
        player: dm,
        chestOrCreative: xm
      } = mm;
      var Am;
      return Hm < dm.length ? null !== (Am = dm[Hm]) && void 0 !== Am ? Am : null : null !== (Um = xm[Hm - dm.length]) && void 0 !== Um ? Um : null
    }

    function bm(mm, Hm) {
      return mm.creative && !mm.chest && Hm >= mm.player.length
    }

    function am(mm, Hm) {
      var Um, xm;
      const Am = mm.player.length;
      if (Hm >= Am || !mm.chest) return [0, Am - dm.c.length];
      const [Dm, Bm] = null !== (Um = null === (xm = (0, Pm.d)(mm.chest.type)) || void 0 === xm ? void 0 : xm.quickMoveRange) && void 0 !== Um ? Um : [0, mm.chest.numSlots];
      return [Am + Dm, Am + Bm]
    }

    function km(mm) {
      var Hm;
      return null !== (Hm = mm.amount) && void 0 !== Hm ? Hm : 0
    }

    function Rm(mm) {
      return 0 === mm.button || void 0 === mm.button
    }

    function lm(mm) {
      return !!mm.shiftKey
    }

    function Im(mm) {
      return "touches" in mm || "touch" === mm.pointerType || "pen" === mm.pointerType
    }
    const Nm = new Set,
      sm = 50;

    function pm(mm, Hm) {
      var Um;
      const dm = null === (Um = mm[Hm]) || void 0 === Um ? void 0 : Um.displayName;
      return (0, Am.L)(dm) ? "string" !== typeof Hm ? "" : (!Nm.has(Hm) && Nm.size < sm && (Nm.add(Hm), console.warn(`No item called "${Hm}", so its hover shows the name as given`)), Hm) : dm
    }

    function Mm(mm, Hm, Um) {
      var dm, Pm, hm, bm, am, km, Rm, lm, Im, Nm, sm, Mm, Km, Qm;
      const qm = mm.attributes,
        cm = null !== (dm = null === (Pm = Hm[mm.name]) || void 0 === Pm ? void 0 : Pm.rootName) && void 0 !== dm ? dm : mm.name,
        Xm = null !== (hm = null !== (bm = qm.customDisplayName) && void 0 !== bm ? bm : null === (am = Hm[mm.name]) || void 0 === am ? void 0 : am.displayName) && void 0 !== hm ? hm : pm(Hm, cm);
      let tm = Xm;
      const jm = null === (km = qm.customAttributes) || void 0 === km ? void 0 : km.enchantmentTier;
      jm && (tm = (0, Dm.gb)(Xm, {
        colour: Dm.Y[jm]
      }));
      const Zm = null !== (Rm = null !== (lm = null !== (Im = function(mm, Hm) {
        var Um;
        if (void 0 === mm || null !== (Um = Hm.customAttributes) && void 0 !== Um && Um.author) return mm;
        const dm = (0, xm.Jc)(mm);
        return dm.every((mm => "string" === typeof mm)) ? mm : dm.map((mm => "string" === typeof mm ? mm : {
          icon: mm.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(qm.customDescription, qm)) && void 0 !== Im ? Im : null === (Nm = Hm[mm.name]) || void 0 === Nm ? void 0 : Nm.description) && void 0 !== lm ? lm : null === (sm = Hm[cm]) || void 0 === sm ? void 0 : sm.description) && void 0 !== Rm ? Rm : "";
      let Cm = Zm;
      if (null !== (Mm = qm.customAttributes) && void 0 !== Mm && Mm.enchantments) Cm = (0, Fm.e)(Zm, qm.customAttributes.enchantments, qm.customAttributes.enchantmentData);
      else if (Um[cm]) Cm = (0, Dm.gb)(Zm), Cm.push({
        str: "\n"
      }), Cm.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Km = qm.customAttributes) && void 0 !== Km && Km.mobSettings) {
        var nm, om;
        const mm = qm.customAttributes.mobSettings;
        var zm, Jm;
        if (Cm = [], (0, Am.L)(qm.customAttributes.health) || (Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Cm.push({
            str: " "
          }), Cm.push({
            str: qm.customAttributes.health.toString()
          }), (0, Am.L)(mm.maxHealth) || (Cm.push({
            str: "/"
          }), Cm.push({
            str: mm.maxHealth.toString()
          }))), !(0, Am.L)(mm.attackDamage) && mm.attackDamage > 0 && (Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Cm.push({
            str: " "
          }), Cm.push({
            str: mm.attackDamage.toString()
          })), !(0, Am.L)(mm.secondaryAttackDamage) && mm.secondaryAttackDamage > 0 && (Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Cm.push({
            str: " "
          }), Cm.push({
            str: mm.secondaryAttackDamage.toString()
          })), (0, Am.L)(mm.baseRunningSpeed) || (Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Cm.push({
            str: " "
          }), Cm.push({
            str: mm.baseRunningSpeed.toFixed(2)
          })), "Saddled" === mm.metaInfo) Cm.push({
          str: "\n"
        }), Cm.push({
          str: {
            translationKey: "general:has"
          }
        }), Cm.push({
          str: " "
        }), Cm.push({
          icon: null !== (zm = null === (Jm = mm.tameInfo) || void 0 === Jm ? void 0 : Jm.saddleItemName) && void 0 !== zm ? zm : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Cm.push({
            str: "\n"
          }), Cm.push({
            str: "\n"
          }), mm.petInfo && null !== (nm = mm.tameInfo) && void 0 !== nm && nm.supportsFriendship) {
          const Hm = Bm.c.getIconsFromFriendshipPoints(mm.petInfo.friendshipPoints);
          for (const mm of Hm) Cm.push({
            icon: mm,
            style: {
              fontSize: "1.5em"
            }
          });
          Cm.push({
            str: "\n"
          });
          const Um = Bm.c.getMobHungerLevel(mm.petInfo.lastFedAt, (0, Lm.L)());
          for (const mm of Bm.c.hungerLevelIcons[Um]) Cm.push({
            icon: mm,
            style: {
              fontSize: "1.5em"
            }
          });
          Cm.push({
            str: " "
          }), Cm.push({
            str: Bm.c.hungerLevelTranslations[Um],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (mm.tameInfo && null !== (om = mm.tameInfo) && void 0 !== om && om.supportsFriendship) {
          var um, Tm;
          let Hm = null !== (um = mm.tameInfo.likedFoods) && void 0 !== um ? um : [];
          Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bm.c.feedTextColours[Bm.c.MobFoodType.Superliked]
            }
          }), Cm.push({
            str: " "
          }), null !== (Tm = mm.petInfo) && void 0 !== Tm && Tm.superlikedFoodKnown ? (Cm.push({
            icon: mm.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), Hm = Hm.filter((Hm => Hm !== mm.petInfo.superlikedFood))) : Cm.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bm.c.feedTextColours[Bm.c.MobFoodType.Liked]
            }
          }), Cm.push({
            str: " "
          });
          for (const mm of Hm) Cm.push({
            icon: mm,
            style: {
              fontSize: "1.5em"
            }
          });
          Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bm.c.feedTextColours[Bm.c.MobFoodType.Neutral]
            }
          }), Cm.push({
            str: " "
          });
          for (const Um of null !== (em = mm.tameInfo.neutralFoods) && void 0 !== em ? em : []) {
            var em;
            Cm.push({
              icon: Um,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Cm.push({
            str: "\n"
          }), Cm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Bm.c.feedTextColours[Bm.c.MobFoodType.Disliked]
            }
          }), Cm.push({
            str: " "
          });
          for (const Um of null !== (Sm = mm.tameInfo.dislikedFoods) && void 0 !== Sm ? Sm : []) {
            var Sm;
            Cm.push({
              icon: Um,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Cm.length > 0 ? (Cm.shift(), Cm.unshift(...(0, Dm.gb)(Zm))) : Cm = (0, Dm.gb)(Zm)
      }
      return {
        name: tm,
        desc: Cm,
        fontStyle: null !== (Qm = qm.customAttributes) && void 0 !== Qm && Qm.author ? "italic" : "normal"
      }
    }

    function Km(mm, Hm, Um, dm) {
      const xm = hm(mm, Um),
        Am = hm(mm, dm);
      if (!xm) return !1;
      const Dm = Hm[xm.name].armourReduction,
        Bm = Hm[Am.name].armourReduction;
      if (Bm === Dm) {
        var Pm, Lm, Fm, bm;
        const mm = null !== (Pm = null === (Lm = xm.attributes.customAttributes) || void 0 === Lm ? void 0 : Lm.enchantmentTier) && void 0 !== Pm ? Pm : "Tier 0",
          Hm = null !== (Fm = null === (bm = Am.attributes.customAttributes) || void 0 === bm ? void 0 : bm.enchantmentTier) && void 0 !== Fm ? Fm : "Tier 0";
        return parseInt(mm.replace("Tier ", "")) >= parseInt(Hm.replace("Tier ", ""))
      }
      return Dm > Bm
    }

    function Qm(mm) {
      let Hm;
      if ("number" === typeof mm) {
        const Um = document.querySelector(`[data-inven-idx="${mm}"]`);
        if (!Um) return null;
        Hm = Um.getBoundingClientRect()
      } else Hm = mm.getBoundingClientRect();
      return {
        x: Hm.left + Hm.width / 2,
        y: Hm.top + Hm.height / 2
      }
    }
  },
  39895: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => am,
      i: () => km,
      j: () => Rm
    });
    var dm = Um(1544),
      xm = Um(50),
      Am = Um(39901),
      Dm = Um(1748),
      Bm = Um(7639),
      Pm = Um(3423),
      Lm = Um(92),
      Fm = Um(2755),
      hm = Um(1957),
      bm = Um(1361);

    function am(mm) {
      let {
        show: Hm,
        onClose: Um
      } = mm;
      const {
        requestedGameNameWithVariation: xm,
        lobbyName: Am,
        shownLobbyName: Dm
      } = (0, Fm.h)("connectedGame"), am = (0, Pm.e)(xm, Am, !1);
      return Lm.featureFlags.canUseInviteLinks && (0, bm.jsx)(Bm.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: Hm,
        close: Um,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, bm.jsxs)(dm.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, bm.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, bm.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, bm.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === am ? (0, bm.jsx)(hm.e, {}) : am, (0, bm.jsx)("br", {}), "Lobby Name: ", Dm, (0, bm.jsx)("br", {}), (0, bm.jsx)("br", {}), (0, bm.jsx)("br", {}), (0, bm.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, bm.jsx)(km, {})]
        })
      })
    }

    function km() {
      var mm;
      const Hm = null !== (mm = Rm(Lm.featureFlags.canUseInviteLinks)) && void 0 !== mm ? mm : "Loading Link...";
      return Lm.featureFlags.canUseInviteLinks && (0, bm.jsx)(Am.d, {
        text: Hm
      })
    }

    function Rm(mm) {
      const [Hm, Um] = (0, xm.useState)(null);
      return (0, xm.useEffect)((() => {
        if (!mm) return;
        let Hm = !0;
        return (0, Dm.C)().then((mm => {
          Hm && Um(mm)
        })).catch((mm => {
          console.error("Failed to get invite link:", mm)
        })), () => {
          Hm = !1
        }
      }), [mm]), Hm
    }
  },
  39830: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Im
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(65),
      Bm = Um(39833),
      Pm = Um(39822),
      Lm = Um(11155),
      Fm = Um(5958),
      hm = Um(5755),
      bm = Um(1373),
      am = Um(39837),
      km = Um(1140),
      Rm = Um(5969),
      lm = Um(1361);

    function Im(mm) {
      let {
        tabs: Hm,
        value: Um,
        onChange: dm,
        ariaLabel: Im,
        reselectable: Nm,
        rowRef: sm,
        swipeable: pm = !1,
        dropdown: Mm = !1
      } = mm;
      const Km = (0, Am.useRef)(null),
        Qm = null !== sm && void 0 !== sm ? sm : Km,
        {
          tabs: qm,
          body: cm,
          pageTabs: Xm
        } = (0, Am.useContext)(Pm.f);
      (0, Lm.h)(cm, pm && null !== qm, (mm => {
        const xm = Hm.findIndex((mm => mm.value === Um)),
          Am = Hm[xm + mm];
        void 0 !== Am && dm(Am.value)
      }));
      const tm = (0, km.l)(bm.t),
        jm = Hm.length > 1 && (tm || Mm || Xm),
        Zm = Xm && Hm.length < 2;
      if ((0, am.b)(Qm, {
          attached: null !== qm && !Zm
        }), (0, Am.useLayoutEffect)((() => {
          const mm = Qm.current,
            Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SegmentedToggleOptionSelected");
          mm && Hm && (0, Rm.d)(mm, Hm, "x")
        }), [Um, qm, Qm, jm]), null === qm || Zm) return null;
      const Cm = Hm.map((mm => ({
        value: mm.value,
        label: (0, lm.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": mm.value,
          children: [(0, lm.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, lm.jsx)(Bm.d, {
              icon: mm.icon
            })
          }), (0, lm.jsx)("span", {
            className: "MenuBarTabLabel",
            children: mm.label
          })]
        }),
        ariaLabel: mm.label
      })));
      return (0, Dm.createPortal)((0, lm.jsxs)("div", {
        ref: Qm,
        className: xm()({
          MenuBarTabsDropdown: jm,
          MenuBarTabs: !jm
        }),
        children: [jm && (0, lm.jsx)(Fm.d, {
          options: Cm,
          value: Um,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: mm => {
            dm(mm.value)
          }
        }), !jm && (0, lm.jsx)(hm.e, {
          options: Cm,
          value: Um,
          padTabs: "2",
          ariaLabel: Im,
          reselectable: Nm,
          onChange: dm
        })]
      }), qm)
    }
  },
  39828: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => km,
      h: () => Rm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(39822),
      Bm = Um(39830),
      Pm = Um(39845),
      Lm = Um(39852),
      Fm = Um(1373),
      hm = Um(1140),
      bm = Um(5969),
      am = Um(1361);
    const km = (0, Am.forwardRef)((function(mm, Hm) {
      let {
        className: Um,
        bleed: dm = !1,
        clearFoot: Am = !1,
        ...Dm
      } = mm;
      return (0, am.jsx)("div", {
        ref: Hm,
        className: xm()("FullScreenMenu", {
          FullScreenMenuBleed: dm,
          FullScreenMenuClearFoot: Am
        }, Um),
        ...Dm
      })
    }));

    function Rm(mm) {
      let {
        tabs: Hm,
        value: Um,
        onChange: dm,
        ariaLabel: km,
        reselectable: Rm = !1,
        swipeable: lm = !1,
        tabsRef: Im,
        tallTabs: Nm = !1,
        children: sm
      } = mm;
      const pm = (0, hm.l)(Fm.i),
        {
          pageTabs: Mm
        } = (0, Am.useContext)(Dm.f);
      (0, Dm.j)(!pm && !Mm);
      const Km = (0, Am.useRef)(null),
        Qm = (0, Am.useCallback)((mm => {
          Km.current = mm, null === Im || void 0 === Im || Im(mm)
        }), [Im]);
      return (0, Am.useLayoutEffect)((() => {
        const mm = Km.current,
          Hm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".ActiveMenuSideBarBodyTab");
        mm && Hm && (0, bm.d)(mm, Hm, "y")
      }), [Um, pm]), (0, am.jsxs)("div", {
        className: xm()("TabbedMenu", {
          TabbedMenuTabsInBar: pm,
          TabbedMenuUnderBar: Mm && !pm
        }),
        children: [pm && (0, am.jsx)(Bm.c, {
          tabs: Hm,
          value: Um,
          onChange: dm,
          ariaLabel: km,
          reselectable: Rm,
          swipeable: lm,
          dropdown: !0
        }), !pm && (0, am.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Mm && (0, am.jsx)(Pm.i, {
            place: "tabs"
          }), (0, am.jsx)("div", {
            ref: Qm,
            className: "TabbedMenuTabs",
            children: (0, am.jsx)(Lm.c, {
              items: Hm.map((mm => ({
                id: mm.value,
                title: mm.label,
                icon: mm.icon,
                redDot: !1
              }))),
              selectedItemId: Um,
              ariaLabel: km,
              onClick: mm => {
                (mm !== Um || Rm) && dm(mm)
              },
              tall: Nm
            })
          })]
        }), (0, am.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: sm
        })]
      })
    }
  },
  39845: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Rm,
      i: () => lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(14),
      Bm = Um(13751),
      Pm = Um(1321),
      Lm = Um(1344),
      Fm = Um(1336),
      hm = Um(1471),
      bm = Um(1844),
      am = Um(1946),
      km = Um(1361);

    function Rm(mm) {
      let {
        className: Hm,
        labelClassName: Um,
        quiet: dm,
        titled: xm,
        analyticsClick: Am
      } = mm;
      const {
        t: Dm
      } = (0, hm.I)(), Pm = Dm("settingsMenu:exitGame");
      return (0, km.jsx)(am.N, {
        quiet: dm,
        className: Hm,
        analyticsClick: Am,
        title: xm ? Pm : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, Bm.d)()
        },
        children: (0, km.jsxs)("span", {
          className: Um,
          children: [(0, km.jsx)(bm.d, {
            name: "right-from-bracket"
          }), (0, km.jsx)("span", {
            className: "LeaveLobbyText",
            children: Pm
          })]
        })
      })
    }
    const lm = (0, dm.memo)((function(mm) {
      let {
        place: Hm
      } = mm;
      const {
        gameState: Um
      } = (0, Dm.l)(["gameState"]), dm = (0, Fm.T)((0, Lm.d)((0, Pm.n)()));
      return "inGame" !== Um || "page" !== (null === dm || void 0 === dm ? void 0 : dm.kind) ? null : (0, km.jsx)(Rm, {
        quiet: !0,
        className: Am()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === Hm,
          MenuPageLeaveOnTabs: "tabs" === Hm
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === Hm,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Fm.w)(dm)
        }
      })
    }))
  },
  40264: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => lm,
      d: () => Im,
      f: () => Pm,
      h: () => Fm,
      l: () => bm,
      m: () => Rm
    });
    var dm = Um(50),
      xm = Um(1597),
      Am = Um(14);
    let Dm = !1;
    const Bm = new xm.d;

    function Pm() {
      const [mm, Hm] = (0, dm.useState)(Dm);
      return (0, dm.useEffect)((() => (Hm(Dm), Bm.add(Hm))), []), mm
    }
    const Lm = 800;

    function Fm(mm) {
      return sm(mm + Lm)
    }
    const hm = 600;

    function bm(mm) {
      return sm(mm + hm)
    }
    let am = 0,
      km = 0;

    function Rm(mm) {
      (0, dm.useEffect)((() => {
        if (mm) return Nm(am + 1, km), () => {
          Nm(am - 1, km)
        }
      }), [mm])
    }

    function lm(mm) {
      (0, dm.useEffect)((() => {
        if (mm) return Am.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Am.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [mm])
    }

    function Im(mm) {
      (0, dm.useEffect)((() => {
        if (mm) return Nm(am, km + 1), () => {
          Nm(am, km - 1)
        }
      }), [mm])
    }

    function Nm(mm, Hm) {
      am = mm, km = Hm, Am.d.set({
        isUiHiddenByPostMatch: mm > 0
      });
      const Um = mm + Hm > 0;
      Um !== Dm && (Dm = Um, Bm.forEach((mm => {
        mm(Um)
      })))
    }

    function sm(mm) {
      const [Hm, Um] = (0, dm.useState)(null);
      return (0, dm.useEffect)((() => {
        const Hm = mm - performance.now();
        if (Hm <= 0) return void Um(mm);
        const dm = window.setTimeout((() => {
          Um(mm)
        }), Hm);
        return () => {
          window.clearTimeout(dm)
        }
      }), [mm]), Hm === mm || performance.now() >= mm
    }
  },
  39982: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(2755),
      Bm = Um(1361);

    function Pm(mm) {
      const Hm = Math.floor(mm / 3600),
        Um = Math.floor(mm % 3600 / 60),
        dm = Math.floor(mm % 60),
        xm = `${Um.toString().padStart(2,"0")}:${dm.toString().padStart(2,"0")}`;
      return Hm > 0 ? `${Hm}:${xm}` : xm
    }
    const Lm = (0, dm.memo)((function(mm) {
      let {
        className: Hm
      } = mm;
      const {
        recording: Um,
        seconds: dm
      } = (0, Dm.h)("replayRecorder");
      return Um ? (0, Bm.jsxs)("div", {
        className: Am()("RecordingIndicator", Hm),
        "data-camera-keeper": "",
        children: [(0, Bm.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Bm.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Bm.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Pm(dm)
        })]
      }) : null
    }))
  },
  40261: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      i: () => Bm,
      j: () => Dm
    });
    var dm = Um(1814),
      xm = Um(10885);
    const Am = "Failed to load recording";

    function Dm(mm, Hm, Um) {
      var Am;
      console.error(Hm), dm.NotificationProvider.showAlertPopup({
        title: mm,
        subtitle: null !== (Am = (0, xm.l)(Hm)) && void 0 !== Am ? Am : Um,
        confirmText: "OK"
      })
    }

    function Bm(mm) {
      Dm(Am, mm, xm.c.cantOpen.text)
    }
  },
  40258: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    var dm = Um(2755),
      xm = Um(7214);

    function Am() {
      const mm = (0, xm.i)(),
        Hm = (0, dm.g)("replay", (mm => null !== mm));
      return mm || Hm
    }
  },
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40222: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1361);
    const Dm = 21,
      Bm = 2 * Math.PI * Dm;

    function Pm(mm) {
      let {
        tier: Hm,
        state: Um,
        progress: dm,
        size: Pm = "large"
      } = mm;
      const Lm = xm()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Pm,
        SeasonPassTierNodeLarge: "large" === Pm,
        SeasonPassTierNodeReached: "reached" === Um,
        SeasonPassTierNodeEarning: "earning" === Um
      });
      if ("earning" !== Um || "large" === Pm) return (0, Am.jsx)("span", {
        className: Lm,
        children: (0, Am.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Hm
        })
      });
      const Fm = Math.max(0, Math.min(1, dm));
      return (0, Am.jsxs)("span", {
        className: Lm,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Fm),
        children: [(0, Am.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Am.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Am.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Dm
          }), (0, Am.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Dm,
            strokeDasharray: `${Fm*Bm} ${Bm}`,
            transform: "rotate(-90 28 28)"
          }), (0, Am.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Am.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: Hm
        })]
      })
    }
  },
  8806: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(8769),
      Bm = Um(1957),
      Pm = Um(1471),
      Lm = Um(6750),
      Fm = Um(6910),
      hm = Um(1844),
      bm = Um(6756),
      am = Um(8809),
      km = Um(8822),
      Rm = Um(1361);

    function lm(mm) {
      let {
        folderName: Hm,
        onTexturePackUpdated: xm,
        disabled: lm = !1,
        maxFileSizeMb: Im,
        packOwner: Nm
      } = mm;
      const {
        t: sm
      } = (0, Pm.I)(), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)([]), Xm = (0, dm.useRef)(null);
      async function tm(mm) {
        Mm(!0), cm([]), Xm.current = null;
        try {
          const {
            texturePackJson: Hm,
            warnings: dm
          } = await (0, Lm.p)(mm);
          if ("customGame" === Nm && (0, Fm.k)(Hm)) return void Qm(sm(Fm.b));
          if (void 0 !== Im) {
            const mm = JSON.stringify(Hm).length / 1048576;
            if (mm > Im) return void Qm(sm("customTexturePack:packTooBig", {
              size: mm.toFixed(1),
              max: Im
            }))
          }
          Qm(null);
          const Am = dm.map((mm => {
            let {
              translationKey: Hm,
              params: Um
            } = mm;
            return (0, am.i)(sm, Hm, Um)
          }));
          cm(Am), xm(Hm), Xm.current = Hm,
            function(mm, Hm) {
              const dm = mm.modelOverrides;
              dm && Um.e(301).then((() => Um(40295))).then((Um => {
                let {
                  packDisplayName: xm,
                  refusedPackModels: Am,
                  packModelSummary: Dm
                } = Um;
                const Bm = xm(mm.metaData),
                  Pm = Dm(Bm, Am(Bm, dm, !1));
                Pm && Hm(Pm)
              })).catch((mm => {
                console.error("Checking the texture pack's models failed:", mm)
              }))
            }(Hm, (mm => {
              Xm.current === Hm && cm([...Am, mm])
            }))
        } catch (Hm) {
          if (Hm instanceof bm.b) {
            const mm = "customTexturePack:invalidPack" !== Hm.translationKey || (0, km.g)() ? Hm.translationKey : "customTexturePack:invalidPackZip";
            Qm((0, am.i)(sm, mm, Hm.params))
          } else console.error("Couldn't read the texture pack", Hm), Qm(sm("customTexturePack:errorTitle"))
        } finally {
          Mm(!1)
        }
      }
      const {
        getRootProps: jm,
        getInputProps: Zm,
        isDragActive: Cm,
        open: nm
      } = (0, Dm.b)({
        onDrop: tm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: lm
      });
      return (0, Rm.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Rm.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [sm("settingsMenu:customTextureWarning"), ".", (0, Rm.jsx)("br", {}), sm("settingsMenu:viewDocumentation"), ":", " ", (0, Rm.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Km && (0, Rm.jsxs)("div", {
          className: "CustomTextureError",
          children: [sm("general:error"), ": ", Km]
        }), qm.length > 0 && (0, Rm.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Rm.jsx)("div", {
            children: sm("customTexturePack:loadedWithSkips")
          }), qm.map((mm => (0, Rm.jsx)("div", {
            children: mm
          }, mm)))]
        }), (0, Rm.jsxs)("div", {
          ...jm({
            className: Am()("CustomTextureFolderUpload", {
              ActiveDrag: Cm,
              Disabled: lm
            })
          }),
          children: [(0, Rm.jsx)("input", {
            ...Zm({
              webkitdirectory: "true"
            })
          }), pm && (0, Rm.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Rm.jsx)(Bm.e, {})
          }), !pm && !Cm && Hm && (0, Rm.jsxs)(Rm.Fragment, {
            children: [(0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Rm.jsx)(hm.d, {
                name: "folder-image"
              })
            }), (0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Hm
            })]
          }), !pm && (Cm || !Hm) && (0, Rm.jsxs)(Rm.Fragment, {
            children: [(0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Rm.jsx)(hm.d, {
                name: "up-from-bracket"
              })
            }), (0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: sm((0, km.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !pm && (0, Rm.jsx)(km.d, {
            disabled: lm,
            openFolderPicker: nm,
            onFiles: mm => {
              tm(mm)
            }
          })]
        })]
      })
    }
  },
  8822: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      g: () => Lm
    });
    var dm = Um(50),
      xm = Um(1946),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(6691),
      Pm = Um(1361);

    function Lm() {
      return !(0, Dm.isMobile)()
    }

    function Fm(mm) {
      let {
        disabled: Hm,
        openFolderPicker: Um,
        onFiles: Dm
      } = mm;
      const {
        t: Fm
      } = (0, Am.I)(), hm = (0, dm.useRef)(null);
      return (0, Pm.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Pm.jsx)("input", {
          ref: hm,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const Hm = Array.from(mm.target.files);
            mm.target.value = "", Dm(Hm)
          }
        }), Lm() && (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: Um,
          children: Fm("general:chooseFolder")
        }), (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: () => {
            (0, Bm.g)(hm.current)
          },
          children: Fm("general:chooseZip")
        })]
      })
    }
  },
  8803: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      d: () => lm
    });
    var dm = Um(6750),
      xm = Um(3181),
      Am = Um(50),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(1544),
      Lm = Um(1957),
      Fm = Um(6745),
      hm = Um(1814),
      bm = Um(8806),
      am = Um(8826),
      km = Um(1361);

    function Rm() {
      var mm;
      const [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);

      function Um(mm) {
        Fm.e.setFromJson(mm, "player");
        const Um = Fm.e.saveTexturePack(),
          dm = Fm.e.toJson();
        Um.then((mm => {
          mm && (0, am.d)(dm)
        })), Hm()
      }
      async function Dm(mm) {
        if (Fm.e.getId() !== mm.metaData.id) {
          if (Fm.e.getId() === xm.n.CUSTOM && Fm.e.getFromFolderName()) {
            const mm = hm.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await mm.getResult()) return
          }
          Um(mm)
        }
      }
      const Bm = dm.c,
        Pm = [Bm, ...Object.values(xm.n).filter((mm => mm !== Bm))];
      return (0, km.jsx)(km.Fragment, {
        children: (0, km.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, km.jsx)("div", {
            className: "TexturePackList",
            children: Pm.map((mm => (0, km.jsx)(lm, {
              id: mm,
              isSelected: mm === Fm.e.getId(),
              setSelected: Dm
            }, mm)))
          }), Fm.e.getId() === xm.n.CUSTOM && (0, km.jsx)(bm.e, {
            folderName: null !== (mm = Fm.e.getFromFolderName()) && void 0 !== mm ? mm : null,
            onTexturePackUpdated: function(mm) {
              Um(mm)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function lm(mm) {
      let {
        id: Hm,
        isSelected: Um,
        setSelected: Dm,
        disabled: Fm = !1
      } = mm;
      const [hm, bm] = (0, Am.useState)(!0), [am, Rm] = (0, Am.useState)(""), [lm, Im] = (0, Am.useState)(""), [Nm, sm] = (0, Am.useState)(""), pm = (0, Am.useRef)({});
      return (0, Am.useEffect)((() => {
        (0, dm.l)(Hm).then((mm => {
          var Hm;
          mm && (pm.current = mm, bm(!1), Rm(pm.current.metaData.name), Im(pm.current.metaData.author), sm(null !== (Hm = pm.current.metaData.previewImage) && void 0 !== Hm ? Hm : ""))
        })).catch((mm => {
          console.warn(`Failed to fetch texture pack ${Hm}`, mm)
        }))
      }), [Hm]), (0, km.jsxs)(Pm.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Fm || void 0,
        className: Bm()("TexturePack", {
          Selected: Um,
          Custom: Hm === xm.n.CUSTOM,
          Disabled: Fm
        }),
        onClick: () => {
          hm || Fm || Dm(pm.current)
        },
        children: [(0, km.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Nm ? `url(${Nm})` : void 0
          }
        }), hm && (0, km.jsx)("div", {
          className: "TexturePackName",
          children: (0, km.jsx)(Lm.e, {})
        }), !hm && am && (0, km.jsx)("div", {
          className: "TexturePackName",
          children: am
        }), !hm && lm && (0, km.jsx)("div", {
          className: "TexturePackAuthor",
          children: lm
        })]
      })
    }
  },
  8809: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Dm,
      i: () => Am
    });
    var dm = Um(8811);
    const xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Am(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dm = {};
      for (const xm in Um) dm[xm] = `\0${xm}\0`;
      return mm(Hm, dm).replace(/\0(\w+)\0/g, ((mm, Hm) => Um[Hm]))
    }

    function Dm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function Bm(mm) {
      const Hm = new Map(mm.map((mm => [Pm(mm).join("."), mm])));
      if (0 === Hm.size) return [];
      const Um = Fm([...Hm.values()]);
      return 0 === Um[0].length ? [] : Um
    }

    function Pm(mm) {
      return xm.map((Hm => Hm(mm)))
    }
    const Lm = xm.map((mm => new Set(dm.g.map(mm)).size));

    function Fm(mm) {
      const Hm = xm.map((Hm => new Set(mm.map(Hm)))),
        Um = Hm.reduce(((mm, Hm) => mm * Hm.size), 1),
        dm = Hm.every(((mm, Hm) => 1 === mm.size || mm.size === Lm[Hm]));
      if (Um === mm.length && dm) return [xm.filter(((mm, Um) => 1 === Hm[Um].size)).map((Hm => Hm(mm[0])))];
      let Am = null;
      for (let Dm = 0; Dm < xm.length; Dm++) {
        if (1 === Hm[Dm].size) continue;
        const Um = hm(mm, xm[Dm]).flatMap(Fm);
        (null === Am || Um.length < Am.length) && (Am = Um)
      }
      return Am
    }

    function hm(mm, Hm) {
      const Um = new Map;
      for (const xm of mm) {
        var dm;
        const mm = Hm(xm);
        Um.set(mm, [...null !== (dm = Um.get(mm)) && void 0 !== dm ? dm : [], xm])
      }
      return [...Um.values()]
    }
  },
  39901: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(6100),
      xm = Um(1471),
      Am = Um(6127),
      Dm = Um(1946),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        text: Hm,
        shareLabel: Um
      } = mm;
      const {
        t: Pm
      } = (0, xm.I)(), [Lm, Fm] = (0, Am.k)(), hm = void 0 !== Um && (0, Am.e)();
      return (0, Bm.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Bm.jsx)("div", {
          className: "CopyTextRowText",
          children: Hm
        }), (0, Bm.jsx)(Dm.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            hm ? (0, Am.g)(Hm, {
              useShareSheet: !0,
              onOutcome: mm => {
                "copied" === mm && Fm()
              }
            }) : (0, dm.g)(Hm).then(Fm, (mm => {
              console.error("Failed to copy text:", mm)
            }))
          },
          disabled: Lm,
          children: Lm ? Pm("general:copied") : hm ? Um : Pm("general:copy")
        })]
      })
    }
  },
  40010: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Am
    });
    var dm = Um(7644),
      xm = Um(7636);

    function Am(mm) {
      let {
        children: Hm,
        showing: Um,
        globallyUniqueKey: Am,
        alwaysMountChildren: Dm = !1,
        doGameplayStartStopOnShow: Bm = !0,
        keepsMovement: Pm = !1
      } = mm;
      return (0, xm.c)(!0, Um, Am, Pm), (0, dm.e)(Bm, Um), Um || Dm ? Hm : null
    }
  },
  39852: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(3008),
      Bm = Um(1946),
      Pm = Um(39833),
      Lm = Um(1361);

    function Fm(mm) {
      let {
        items: Hm,
        link: Um,
        onClick: dm,
        selectedItemId: Fm,
        padStartsOnTab: hm = !0,
        ariaLabel: bm,
        tall: am = !1
      } = mm;
      return (0, Lm.jsxs)("div", {
        className: xm()("MenuSideBarBody", {
          MenuSideBarBodyTall: am
        }),
        "data-pad-tabs": "2",
        children: [(0, Lm.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": bm,
          children: Hm.map((mm => (0, Lm.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": mm.id,
            "data-pad-selected": Fm === mm.id ? "true" : void 0,
            "data-pad-default-focus": hm && Fm === mm.id || void 0,
            "aria-pressed": Fm === mm.id,
            className: xm()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Fm === mm.id
            }),
            onMouseDown: Bm.eb,
            onClick: () => {
              dm(mm.id)
            },
            children: [void 0 !== mm.icon && (0, Lm.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Lm.jsx)(Pm.d, {
                icon: mm.icon
              })
            }), (0, Lm.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: mm.title
            }), mm.redDot && (0, Lm.jsx)(Dm.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, mm.id)))
        }), Um && (0, Lm.jsxs)("div", {
          ...(0, Bm.gb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Um.onClick,
          children: [(0, Lm.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Lm.jsx)(Am.d, {
              name: Um.faIcon
            })
          }), (0, Lm.jsx)("div", {
            children: Um.title
          }), (0, Lm.jsx)(Am.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  40104: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(144),
      xm = Um(2755),
      Am = Um(4965),
      Dm = Um(3423);

    function Bm() {
      const {
        requestedGameNameWithVariation: mm,
        gameNameWithVariation: Hm,
        lobbyName: Um
      } = (0, xm.h)("connectedGame"), Bm = (0, Dm.e)(mm, Um, !1), Pm = (0, Am.n)("customVariationTitle") || (0, dm.q)(Hm || mm || "");
      return null !== Bm && Pm ? `${Bm} ${Pm}` : Bm
    }
  },
  40236: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(50),
      xm = Um(14),
      Am = Um(1934);

    function Dm(mm) {
      const [Hm, Um] = (0, dm.useState)((() => xm.d.get("clientEscMenuOptions")[mm]));
      return (0, Am.e)("appManagerUpdated|clientEscMenuOptions", (Hm => {
        Um(Hm[mm])
      })), Hm
    }
  },
  11022: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am
    });
    var dm = Um(50),
      xm = Um(25);

    function Am(mm, Hm) {
      var Um;
      const [Am, Dm] = (0, dm.useState)(null !== (Um = xm.f.getItem(mm)) && void 0 !== Um ? Um : Hm);
      return [Am, Hm => {
        xm.f.setItem(mm, Hm), Dm(Hm)
      }]
    }
  },
  40110: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm
    });
    var dm = Um(50),
      xm = Um(930);
    const Am = 2e3,
      Dm = 1e3;

    function Bm(mm) {
      let {
        idleOnly: Hm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Um, Bm] = (0, dm.useState)(mm);
      return mm && !Um && Bm(!0), (0, dm.useEffect)((() => {
        if (Um) return;
        if (Hm) return (0, xm.c)() ? (0, xm.e)((() => {
          Bm(!0)
        })) : void 0;
        let mm = !0;
        const dm = () => {
            mm && (mm = !1, Bm(!0))
          },
          Pm = "function" === typeof window.requestIdleCallback,
          Lm = Pm ? window.requestIdleCallback(dm, {
            timeout: Am
          }) : void 0,
          Fm = setTimeout(dm, Pm ? Am : Dm);
        return () => {
          mm = !1, clearTimeout(Fm), void 0 !== Lm && window.cancelIdleCallback(Lm)
        }
      }), [Um, Hm]), Um
    }
  },
  40253: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(50);

    function xm(mm, Hm) {
      (0, dm.useLayoutEffect)((() => {
        if (!Hm) return;
        const Um = document.documentElement.classList;
        return Um.add(mm), () => {
          Um.remove(mm)
        }
      }), [mm, Hm])
    }
  },
  39837: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    var dm = Um(50);

    function xm(mm) {
      let {
        attached: Hm = !0,
        onWheel: Um
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xm = (0, dm.useRef)(Um);
      xm.current = Um, (0, dm.useEffect)((() => {
        if (!Hm) return;
        const Um = mm.current;

        function dm(mm) {
          var Hm;
          null === (Hm = xm.current) || void 0 === Hm || Hm.call(xm), Math.abs(mm.deltaY) <= Math.abs(mm.deltaX) || Um.scrollWidth <= Um.clientWidth || (mm.preventDefault(), Um.scrollLeft += mm.deltaY)
        }
        return Um.addEventListener("wheel", dm, {
          passive: !1
        }), () => {
          Um.removeEventListener("wheel", dm)
        }
      }), [mm, Hm])
    }
  },
  40069: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      f: () => hm
    });
    var dm = Um(13645),
      xm = Um(17),
      Am = Um(1934),
      Dm = Um(40045),
      Bm = Um(40059);
    const Pm = "bedwarsShopKey";
    let Lm = null;

    function Fm(mm, Hm) {
      const Um = (0, Bm.F)(mm, (mm => (0, Dm.d)(Hm, mm, (0, dm.e)(mm, null))));
      JSON.stringify(Um) !== JSON.stringify(Lm) && (Lm = Um, xm.l.Oh(Pm, Um, !0))
    }

    function hm() {
      return (0, Am.h)(Pm, Lm)
    }
  },
  40059: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Im,
      F: () => Cm,
      J: () => qm,
      N: () => Qm,
      P: () => Mm,
      Q: () => sm,
      d: () => lm,
      e: () => Pm,
      i: () => bm,
      j: () => cm,
      l: () => am,
      n: () => Km,
      q: () => hm,
      r: () => Lm,
      u: () => Fm,
      x: () => tm
    });
    var dm = Um(40065),
      xm = Um(40045),
      Am = Um(1373);
    const Dm = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      Bm = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Pm(mm, Hm) {
      return (0, Am.t)(mm, Hm) ? "upright" : (0, Am.k)(mm, Hm) ? "phone" : "wide"
    }

    function Lm(mm) {
      return null === mm || "recycle" === mm
    }

    function Fm(mm) {
      return "done" === mm || "lost" === mm
    }

    function hm(mm) {
      return Object.keys(mm).some((Hm => !!mm[Hm].bedwars))
    }

    function bm(mm) {
      const Hm = [],
        Um = [];
      for (const dm of (0, xm.l)(mm)) {
        const xm = mm[dm].bedwars;
        xm ? Hm.push({
          categoryKey: dm,
          tab: xm.tab
        }) : Um.push({
          categoryKey: dm,
          tab: null
        })
      }
      return [...Hm, ...Um]
    }

    function am(mm) {
      return bm(mm).map((mm => {
        let {
          categoryKey: Hm
        } = mm;
        return Hm
      }))
    }

    function km(mm, Hm) {
      var Um, dm;
      return null !== (Um = null === (dm = bm(mm).find((mm => {
        let {
          tab: Um
        } = mm;
        return Hm(Um)
      }))) || void 0 === dm ? void 0 : dm.categoryKey) && void 0 !== Um ? Um : null
    }

    function Rm(mm) {
      for (const Um in mm) {
        var Hm;
        const dm = null === (Hm = mm[Um].bedwars) || void 0 === Hm ? void 0 : Hm.grid;
        if (dm) return dm
      }
      return null
    }

    function lm(mm, Hm) {
      const Um = Rm(mm);
      return Um ? "upright" === Hm ? {
        ...Bm,
        columns: Um.uprightColumns,
        fullTiles: !0
      } : "phone" === Hm ? {
        columns: Um.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...Dm,
        columns: Um.columns
      } : "upright" === Hm ? Bm : Dm
    }

    function Im(mm, Hm) {
      return Rm(mm) ? Hm.maxRows : Math.min(Hm.maxRows, function(mm, Hm) {
        let {
          columns: Um
        } = Hm, dm = 1;
        for (const {
            categoryKey: xm,
            tab: Am
          }
          of bm(mm)) Lm(Am) || (dm = Math.max(dm, pm(mm[xm].items, Um)));
        return dm
      }(mm, Hm))
    }

    function Nm(mm, Hm, Um) {
      const dm = new Map;
      for (const {
          categoryKey: xm,
          tab: Am
        }
        of bm(mm)) {
        if (Lm(Am)) continue;
        const Dm = mm[xm].items,
          Bm = Math.max(1, pm(Dm, Hm.columns, Mm(mm, xm, Um))),
          Pm = Km(Dm) ? Bm : 0;
        dm.set(`${Bm}:${Pm}`, {
          rows: Bm,
          chipRows: Pm
        })
      }
      return [...dm.values()]
    }

    function sm(mm, Hm, Um) {
      return `max(${[{rows:Im(mm,Hm),chipRows:0},...Nm(mm,Hm,Um)].map((mm=>{let{rows:Hm,chipRows:Um}=mm;return`
      $ {
        Hm
      }*
      var (--bwTileH) + $ {
        Um
      }*
      var (--bwChipH) + $ {
        Hm - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function pm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dm = null !== Um && void 0 !== Um ? Um : Math.ceil(qm(mm).length / Hm);
      return cm(mm).length > 0 ? dm + 1 : dm
    }

    function Mm(mm, Hm, Um) {
      var dm;
      const xm = Rm(mm);
      return "upright" === Um && xm && null !== (dm = mm[Hm].bedwars) && void 0 !== dm && dm.transposeUpright ? xm.columns : null
    }

    function Km(mm) {
      return Object.values(mm).some((mm => {
        var Hm;
        return void 0 !== (null === (Hm = mm.bedwars) || void 0 === Hm ? void 0 : Hm.chipIn)
      }))
    }

    function Qm(mm, Hm) {
      const Um = mm.bedwars;
      return null !== Um && void 0 !== Um && Um.lost ? "lost" : !1 === mm.canBuy || null !== Um && void 0 !== Um && Um.tiers && Um.tiers.owned >= Um.tiers.total ? "done" : Hm ? "buy" : "short"
    }

    function qm(mm) {
      return (0, xm.l)(mm).filter((Hm => {
        var Um;
        return !(null !== (Um = mm[Hm].bedwars) && void 0 !== Um && Um.board)
      }))
    }

    function cm(mm) {
      const Hm = [];
      for (const xm of dm.h)
        for (const dm in mm) {
          var Um;
          (null === (Um = mm[dm].bedwars) || void 0 === Um ? void 0 : Um.board) === xm && Hm.push({
            stat: xm,
            itemKey: dm
          })
        }
      return Hm
    }
    const Xm = ["quickBuy", "luckyBlocks"];

    function tm(mm) {
      return null !== mm && Xm.includes(mm)
    }

    function jm(mm) {
      var Hm;
      return null !== (Hm = km(mm, tm)) && void 0 !== Hm ? Hm : km(mm, (mm => "upgrades" === mm))
    }

    function Zm(mm, Hm) {
      const Um = km(mm, tm);
      return null !== Um && Object.values(mm[Um].items).some(Hm)
    }

    function Cm(mm, Hm) {
      return hm(mm) ? {
        opens: jm(mm),
        goldDot: Zm(mm, Hm)
      } : null
    }
  },
  39961: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Im
    });
    Um(39966);
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(39959);

    function Bm(mm, Hm) {
      return Math.max(1, Math.round(mm * Hm))
    }

    function Pm(mm, Hm) {
      const Um = Hm * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        dm = function(mm, Hm) {
          if (mm.lines) return Bm(mm.lineThickness, Hm) % 2;
          if (mm.dot) return Bm(mm.dotSize, Hm) % 2;
          return Lm(mm, Hm) % 2
        }(mm, Hm),
        xm = Fm(mm.lineThickness * Um, dm),
        Am = Bm(mm.lineLength, Um),
        Dm = Math.round(mm.gap * Um),
        Pm = mm.outline > 0 ? Bm(mm.outline, Um) : 0,
        bm = [];
      if (mm.lines && (bm.push({
          x: xm + Dm,
          y: 0,
          w: Am,
          h: xm,
          arm: "right"
        }), bm.push({
          x: -Dm - Am,
          y: 0,
          w: Am,
          h: xm,
          arm: "left"
        }), bm.push({
          x: 0,
          y: xm + Dm,
          w: xm,
          h: Am,
          arm: "down"
        }), mm.tStyle || bm.push({
          x: 0,
          y: -Dm - Am,
          w: xm,
          h: Am,
          arm: "up"
        }), 0 === Dm && bm.push({
          x: 0,
          y: 0,
          w: xm,
          h: xm
        })), mm.dot) {
        const Hm = Fm(mm.dotSize * Um, dm),
          Am = mm.lines && 0 === Dm && mm.dotSize > mm.lineThickness ? Math.max(Hm, xm + 2) : Hm,
          Bm = (xm - Am) / 2;
        bm.push({
          x: Bm,
          y: Bm,
          w: Am,
          h: Am
        })
      }
      const am = bm.map((mm => ({
        ...mm,
        x: mm.x - Pm,
        y: mm.y - Pm,
        w: mm.w + 2 * Pm,
        h: mm.h + 2 * Pm
      })));
      let km = null,
        Rm = null;
      if (mm.circle) {
        const Hm = Bm(mm.circleThickness, Um),
          Am = function(mm, Hm) {
            return mm + (mm % 2 === Hm ? 0 : 1)
          }(Lm(mm, Um), dm),
          Dm = (xm - Am) / 2;
        km = hm(Dm, Am, Hm), Pm > 0 && (Rm = hm(Dm - Pm, Am + 2 * Pm, Hm + 2 * Pm))
      }
      return {
        cell: xm,
        fills: bm,
        outlines: Pm > 0 ? am : [],
        ring: km,
        ringOutline: Rm
      }
    }

    function Lm(mm, Hm) {
      return Math.round(mm.circleRadius * Hm * 2 + Bm(mm.circleThickness, Hm))
    }

    function Fm(mm, Hm) {
      return Math.max(2 - Hm, 2 * Math.round((mm - Hm) / 2) + Hm)
    }

    function hm(mm, Hm, Um) {
      const dm = 2 * Um >= Hm - 1;
      return {
        x: mm,
        y: mm,
        size: Hm,
        border: Math.min(Um, Math.floor(Hm / 2)),
        filled: dm
      }
    }
    var bm = Um(1361);
    const am = 1.4,
      km = .999,
      Rm = .001;

    function lm(mm) {
      return String(mm ? km : Rm)
    }

    function Im(mm) {
      return "classic" === mm.settings.style ? (0, bm.jsx)(pm, {
        ...mm
      }) : (0, bm.jsx)(tm, {
        ...mm
      })
    }
    const Nm = .125;

    function sm(mm, Hm) {
      const Um = {};
      if (mm.color !== Dm.c.color && (Um.color = (0, Dm.h)(mm.color)), mm.opacity !== Dm.c.opacity && (Um.opacity = mm.opacity / 100), mm.outline !== Dm.c.outline || mm.outlineColor !== Dm.c.outlineColor) {
        const Hm = mm.outline,
          dm = (0, Dm.h)(mm.outlineColor);
        Um.textShadow = Hm > 0 ? `-${Hm}px 0 ${dm}, 0 ${Hm}px ${dm}, ${Hm}px 0 ${dm}, 0 -${Hm}px ${dm}` : "none"
      }
      if (mm.size !== Dm.c.size) {
        const dm = mm.size / 100;
        Um.fontSize = Hm ? `calc(max(1.3rem, 18px) * ${dm})` : `calc(1.3rem * ${dm})`, Um.marginTop = `-${Nm}em`, Um.transformOrigin = `50% calc(50% + ${Nm}em)`
      }
      return Um
    }

    function pm(mm) {
      let {
        settings: Hm,
        touch: Um,
        inPreview: dm,
        inEditor: Dm,
        pressed: Bm = !1,
        pressRef: Pm
      } = mm;
      const Lm = (0, Am.useRef)(null),
        Fm = (0, Am.useRef)(null),
        hm = void 0 !== Pm && Hm.growOnClick;
      (0, Am.useLayoutEffect)((() => {
        if (Pm && hm) return Pm.current = mm => {
          Lm.current && Fm.current && (Lm.current.style.opacity = lm(!mm), Fm.current.style.opacity = lm(mm))
        }, () => {
          Pm.current = null
        }
      }), [Pm, hm]);
      const km = mm => (0, bm.jsx)("div", {
        className: xm()("Crosshair", {
          Touch: Um,
          CrosshairInPreview: dm,
          CrosshairInEditor: Dm || dm
        }),
        style: {
          transform: mm ? `scale(${am})` : "scale(1)",
          ...sm(Hm, Um)
        },
        children: "+"
      });
      return hm ? (0, bm.jsxs)(bm.Fragment, {
        children: [(0, bm.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Lm,
          style: {
            opacity: lm(!Bm)
          },
          children: km(!1)
        }), (0, bm.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Fm,
          style: {
            opacity: lm(Bm)
          },
          children: km(!0)
        })]
      }) : km(Bm && Hm.growOnClick)
    }

    function Mm(mm, Hm) {
      return mm / Hm + "px"
    }

    function Km(mm, Hm, Um, dm) {
      return {
        ...cm(mm, Hm, Um),
        width: Mm(mm.w, Um),
        height: Mm(mm.h, Um),
        background: dm
      }
    }

    function Qm(mm, Hm, Um) {
      return {
        left: Mm(mm.x, Hm),
        top: Mm(mm.y, Hm),
        width: Mm(mm.size, Hm),
        height: Mm(mm.size, Hm),
        borderWidth: Mm(mm.border, Hm),
        borderColor: Um,
        background: mm.filled ? Um : void 0
      }
    }
    const qm = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function cm(mm, Hm, Um) {
      const [dm, xm] = mm.arm ? qm[mm.arm] : [0, 0], Am = Math.round(Hm * Um);
      return {
        left: Mm(mm.x + dm * Am, Um),
        top: Mm(mm.y + xm * Am, Um)
      }
    }

    function Xm(mm) {
      return mm.arm ? {
        "data-arm": mm.arm,
        "data-x": mm.x,
        "data-y": mm.y
      } : {}
    }

    function tm(mm) {
      let {
        settings: Hm,
        inPreview: Um,
        inEditor: dm,
        pressed: Bm = !1,
        spread: Lm,
        spreadRef: Fm
      } = mm;
      const hm = (0, Am.useRef)(null),
        {
          box: km,
          dpr: Rm
        } = function(mm) {
          const [Hm, Um] = (0, Am.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Am.useLayoutEffect)((() => {
            const Hm = mm.current;
            if (!Hm) return;
            const dm = () => {
              const mm = Hm.getBoundingClientRect(),
                dm = window.devicePixelRatio || 1;
              Um((Hm => Hm.dpr === dm && Hm.box.left === mm.left && Hm.box.top === mm.top && Hm.box.width === mm.width && Hm.box.height === mm.height ? Hm : {
                box: {
                  left: mm.left,
                  top: mm.top,
                  width: mm.width,
                  height: mm.height
                },
                dpr: dm
              }))
            };
            dm();
            const xm = new ResizeObserver(dm);
            return xm.observe(Hm), window.addEventListener("resize", dm), window.addEventListener("scroll", dm, !0), () => {
              xm.disconnect(), window.removeEventListener("resize", dm), window.removeEventListener("scroll", dm, !0)
            }
          }), [mm]), Hm
        }(hm),
        lm = (0, Am.useRef)(Rm);
      lm.current = Rm;
      const Im = Pm(Hm, Rm, Bm && Hm.growOnClick ? am : 1),
        Nm = function(mm, Hm, Um) {
          const dm = Math.round((mm.left + mm.width / 2) * Um - Hm / 2),
            xm = Math.round((mm.top + mm.height / 2) * Um - Hm / 2);
          return {
            x: dm / Um - mm.left,
            y: xm / Um - mm.top
          }
        }(km, Im.cell, Rm),
        sm = (0, Dm.h)(Hm.color),
        pm = (0, Dm.h)(Hm.outlineColor),
        Mm = (0, Am.useRef)(0);
      (0, Am.useLayoutEffect)((() => {
        if (Fm) return Fm.current = mm => {
          var Hm;
          Mm.current = mm, null === (Hm = hm.current) || void 0 === Hm || Hm.querySelectorAll("[data-arm]").forEach((Hm => {
            Object.assign(Hm.style, cm(function(mm) {
              return {
                x: Number(mm.dataset.x),
                y: Number(mm.dataset.y),
                arm: mm.dataset.arm
              }
            }(Hm), mm, lm.current))
          }))
        }, () => {
          Fm.current = null
        }
      }), [Fm]);
      const qm = null !== Lm && void 0 !== Lm ? Lm : Mm.current;
      return (0, bm.jsx)("div", {
        ref: hm,
        className: xm()("CrosshairShapes", {
          CrosshairInPreview: Um,
          CrosshairInEditor: dm || Um,
          CrosshairSpreads: void 0 !== Fm
        }),
        children: (0, bm.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Nm.x,
            top: Nm.y,
            opacity: Hm.opacity / 100
          },
          children: (0, bm.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Im.ringOutline && (0, bm.jsx)("div", {
              className: "CrosshairRing",
              style: Qm(Im.ringOutline, Rm, pm)
            }), Im.outlines.map(((mm, Hm) => (0, bm.jsx)("div", {
              className: "CrosshairPart",
              ...Xm(mm),
              style: Km(mm, qm, Rm, pm)
            }, `o${Hm}`))), Im.ring && (0, bm.jsx)("div", {
              className: "CrosshairRing",
              style: Qm(Im.ring, Rm, sm)
            }), Im.fills.map(((mm, Hm) => (0, bm.jsx)("div", {
              className: "CrosshairPart",
              ...Xm(mm),
              style: Km(mm, qm, Rm, sm)
            }, `f${Hm}`)))]
          })
        })
      })
    }
  },
  39970: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      e: () => lm,
      g: () => Rm
    });
    var dm = Um(39959);
    const xm = "XH1-",
      Am = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Dm = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Bm = ["color", "outlineColor"],
      Pm = 1 + 3 * Bm.length + Dm.length + 1,
      Lm = Math.ceil(8 * Pm / Math.log2(62)),
      Fm = xm.length + Lm;

    function hm(mm) {
      let Hm = 90;
      for (const Um of mm) Hm = 31 * Hm + Um & 255;
      return Hm
    }
    const bm = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      am = BigInt(bm.length);

    function km(mm, Hm) {
      let Um = 0n;
      for (const xm of mm) {
        const mm = bm.indexOf(xm);
        if (mm < 0) return null;
        Um = Um * am + BigInt(mm)
      }
      if (Um >> BigInt(8 * Hm) !== 0n) return null;
      const dm = [];
      for (let xm = 0; xm < Hm; xm++) dm.unshift(Number(0xffn & Um)), Um >>= 8n;
      return dm
    }

    function Rm(mm) {
      let Hm = "shapes" === mm.style ? 1 : 0;
      Am.forEach(((Um, dm) => {
        mm[Um] && (Hm |= 1 << dm + 1)
      }));
      const Um = [Hm];
      for (const xm of Bm) {
        const Hm = (0, dm.g)(xm, mm[xm]);
        Um.push(Hm >> 16 & 255, Hm >> 8 & 255, 255 & Hm)
      }
      for (const xm of Dm) {
        const {
          min: Hm,
          step: Am
        } = dm.b[xm];
        Um.push(Math.round(((0, dm.g)(xm, mm[xm]) - Hm) / Am))
      }
      return Um.push(hm(Um)), xm + function(mm, Hm) {
        let Um = 0n;
        for (const xm of mm) Um = Um << 8n | BigInt(xm);
        let dm = "";
        for (let xm = 0; xm < Hm; xm++) dm = bm[Number(Um % am)] + dm, Um /= am;
        return dm
      }(Um, Lm)
    }

    function lm(mm) {
      for (const Hm of mm.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Lm}})`, "gi"))) {
        const mm = Im(km(Hm[1], Pm));
        if (mm) return mm
      }
      return null
    }

    function Im(mm) {
      if (!mm || mm.length !== Pm || hm(mm.slice(0, -1)) !== mm[mm.length - 1]) return null;
      const Hm = mm[0],
        Um = {
          ...dm.c,
          style: 1 & Hm ? "shapes" : "classic"
        };
      Am.forEach(((mm, dm) => {
        Um[mm] = 0 !== (Hm & 1 << dm + 1)
      }));
      let xm = 1;
      for (const dm of Bm) Um[dm] = mm[xm] << 16 | mm[xm + 1] << 8 | mm[xm + 2], xm += 3;
      for (const Am of Dm) {
        const {
          min: Hm,
          step: Dm
        } = dm.b[Am];
        Um[Am] = (0, dm.g)(Am, Hm + mm[xm] * Dm), xm++
      }
      return Um
    }
  },
  39959: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      c: () => xm,
      g: () => Am,
      h: () => Lm,
      i: () => Pm,
      m: () => Fm,
      n: () => Bm,
      o: () => Dm
    });
    const dm = {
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
      xm = Object.freeze({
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

    function Am(mm, Hm) {
      var Um;
      const {
        min: Am,
        max: Dm,
        step: Bm
      } = dm[mm];
      if (!Number.isFinite(Hm)) return xm[mm];
      const Pm = (null !== (Um = String(Bm).split(".")[1]) && void 0 !== Um ? Um : "").length,
        Lm = Number((Math.round(Hm / Bm) * Bm).toFixed(Pm));
      return Math.min(Dm, Math.max(Am, Lm))
    }

    function Dm(mm, Hm, Um) {
      const dm = "number" === typeof Um ? Am(Hm, Um) : Um;
      return {
        ...mm,
        [Hm]: dm
      }
    }

    function Bm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(xm).every((dm => Um.includes(dm) || mm[dm] === Hm[dm]))
    }

    function Pm(mm) {
      return Bm(mm, xm)
    }

    function Lm(mm) {
      return `#${mm.toString(16).padStart(6,"0")}`
    }

    function Fm(mm) {
      const Hm = /^#?([0-9a-f]{6})$/i.exec(mm.trim());
      return Hm ? parseInt(Hm[1], 16) : null
    }
  },
  39979: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      g: () => hm,
      j: () => bm,
      l: () => am
    });
    var dm = Um(50),
      xm = Um(25),
      Am = Um(39970),
      Dm = Um(39959);
    const Bm = "crosshairCode";
    let Pm = null;
    const Lm = new Set;

    function Fm() {
      if (null === Pm) {
        var mm;
        const Hm = xm.f.getItem(Bm);
        Pm = null !== (mm = "string" === typeof Hm ? (0, Am.e)(Hm) : null) && void 0 !== mm ? mm : Dm.c
      }
      return Pm
    }

    function hm(mm) {
      Pm = mm, (0, Dm.i)(mm) ? xm.f.removeItem(Bm) : xm.f.setItem(Bm, (0, Am.g)(mm));
      for (const Hm of Lm) Hm()
    }

    function bm(mm) {
      return Lm.add(mm), () => {
        Lm.delete(mm)
      }
    }

    function am() {
      const [mm, Hm] = (0, dm.useState)(Fm);
      return (0, dm.useEffect)((() => {
        const mm = () => {
          Hm(Fm())
        };
        return mm(), bm(mm)
      }), []), mm
    }
  },
  39920: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return Hm || "hotbar" !== mm
    }

    function xm(mm, Hm) {
      const Um = mm.hudInfoPosition;
      return null !== Um && dm(Um, Hm) ? Um : "bottomLeft"
    }
    Um.d(Hm, {
      e: () => dm,
      i: () => xm
    })
  },
  39822: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Bm,
      f: () => Am,
      j: () => Pm
    });
    var dm = Um(50),
      xm = Um(65);
    const Am = (0, dm.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      Dm = (0, dm.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Bm(mm) {
      let {
        children: Hm
      } = mm;
      const Um = (0, dm.useContext)(Am).page;
      return null === Um ? null : (0, xm.createPortal)(Hm, Um)
    }

    function Pm(mm) {
      const Hm = (0, dm.useContext)(Dm);
      (0, dm.useLayoutEffect)((() => {
        if (mm) return Hm((mm => mm + 1)), () => {
          Hm((mm => mm - 1))
        }
      }), [mm, Hm])
    }
  },
  39833: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Am
    });
    var dm = Um(1844),
      xm = Um(1361);

    function Am(mm) {
      let {
        icon: Hm
      } = mm;
      return "string" === typeof Hm ? (0, xm.jsx)(dm.d, {
        name: Hm
      }) : (0, xm.jsx)(Hm, {})
    }
  },
  11155: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => hm
    });
    var dm = Um(50);
    const xm = "data-tab-swipe-ignore",
      Am = {
        [xm]: ""
      },
      Dm = 60,
      Bm = 2.5,
      Pm = 700,
      Lm = 24,
      Fm = `input, textarea, select, [contenteditable], [${xm}]`;

    function hm(mm, Hm, Um) {
      const xm = (0, dm.useRef)(Um);
      xm.current = Um, (0, dm.useEffect)((() => {
        const Um = mm.current;
        if (!Hm || null === Um) return;
        let dm = null;
        const Am = mm => {
            dm = null;
            const Hm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || Hm.clientX < Lm || Hm.clientX > window.innerWidth - Lm || null !== mm.target.closest(Fm) || (dm = {
              x: Hm.clientX,
              y: Hm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          hm = mm => {
            const Hm = dm;
            if (dm = null, null === Hm || mm.touches.length > 0 || mm.timeStamp - Hm.time > Pm) return;
            const Am = mm.changedTouches[0],
              Lm = Am.clientX - Hm.x,
              Fm = Am.clientY - Hm.y;
            Math.abs(Lm) >= Dm && Math.abs(Lm) >= Bm * Math.abs(Fm) && ! function(mm, Hm) {
              for (let Um = mm; null !== Um && Um !== Hm; Um = Um.parentElement)
                if (Um.scrollWidth > Um.clientWidth + 1) {
                  const mm = getComputedStyle(Um).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(Hm.target, Um) && xm.current(Lm < 0 ? 1 : -1)
          },
          bm = () => {
            dm = null
          };
        return Um.addEventListener("touchstart", Am, {
          passive: !0
        }), Um.addEventListener("touchend", hm, {
          passive: !0
        }), Um.addEventListener("touchcancel", bm, {
          passive: !0
        }), () => {
          Um.removeEventListener("touchstart", Am), Um.removeEventListener("touchend", hm), Um.removeEventListener("touchcancel", bm)
        }
      }), [mm, Hm])
    }
  },
  39910: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      g: () => dm
    });
    const dm = "image/jpeg",
      xm = "jpg"
  },
  39913: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      d: () => Lm,
      f: () => Fm
    });
    var dm = Um(2347),
      xm = Um(6815),
      Am = Um(92),
      Dm = Um(2446),
      Bm = Um(39910);

    function Pm() {
      return !(0, Am.isMobileApp)() || dm.appBridge.supports("photos")
    }
    async function Lm(mm) {
      var Hm, Um;
      if ((0, Am.isMobileApp)()) {
        const {
          saved: Hm
        } = await dm.appBridge.request("photos.save", {
          data: await (0, xm.f)(mm),
          mimeType: Bm.g
        });
        return Hm ? "saved" : "denied"
      }
      return (0, Am.isIOS)() && null !== (Hm = (Um = navigator).canShare) && void 0 !== Hm && Hm.call(Um, {
        files: [mm]
      }) ? Fm(mm) : ((0, Dm.b)(mm, mm.name), "saved")
    }
    async function Fm(mm) {
      try {
        return await navigator.share({
          files: [mm]
        }), "shared"
      } catch (Hm) {
        if (Hm instanceof DOMException && "AbortError" === Hm.name) return "Pm";
        if (Hm instanceof DOMException && "NotAllowedError" === Hm.name) return "needsTap";
        throw Hm
      }
    }
  },
  39908: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => km,
      f: () => Rm,
      h: () => lm,
      l: () => Im
    });
    var dm = Um(14),
      xm = Um(39861),
      Am = Um(2179),
      Dm = Um(13717);
    const Bm = 64,
      Pm = 8;
    async function Lm(mm) {
      try {
        const Hm = await createImageBitmap(mm, {
          resizeWidth: Bm,
          resizeHeight: Bm,
          resizeQuality: "high"
        });
        try {
          const mm = document.createElement("canvas");
          mm.width = Bm, mm.height = Bm;
          const Um = mm.getContext("2d", {
            willReadFrequently: !0
          });
          return Um.drawImage(Hm, 0, 0, Bm, Bm),
            function(mm) {
              for (let Hm = 0; Hm < mm.length; Hm += 4)
                if (mm[Hm] > Pm || mm[Hm + 1] > Pm || mm[Hm + 2] > Pm) return !1;
              return !0
            }(Um.getImageData(0, 0, Bm, Bm).data)
        } finally {
          Hm.close()
        }
      } catch (Hm) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", Hm), !1
      }
    }
    var Fm = Um(39910);
    const hm = 8294400,
      bm = .92,
      am = 3;
    class km extends Error {
      constructor(mm) {
        super(`The photo came out blank ${mm} times`), this.name = "BlankPhotoError"
      }
    }

    function Rm() {
      (0, Am.d)(), dm.d.set({
        screenshotMode: !0
      })
    }

    function lm() {
      dm.d.set({
        screenshotMode: !1
      })
    }
    async function Im() {
      const mm = performance.now(),
        Hm = await async function(mm, Hm) {
          let Um = 0;
          for (; Um < am;) {
            let xm;
            try {
              xm = await mm()
            } catch (dm) {
              if (0 === Um) throw dm;
              return {
                outcome: "failed",
                error: dm,
                blanks: Um
              }
            }
            if (!await Hm(xm)) return {
              outcome: "saved",
              blob: xm,
              blanks: Um
            };
            Um++
          }
          return {
            outcome: "refused",
            blanks: Um
          }
        }((async () => {
          const {
            width: mm,
            height: Hm,
            scale: Um
          } = function(mm, Hm, Um) {
            const dm = Math.max(1, mm),
              xm = Math.max(1, Hm),
              Am = Math.min(Math.max(1, Um), Math.sqrt(hm / (dm * xm)));
            return {
              width: Math.round(dm * Am),
              height: Math.round(xm * Am),
              scale: Am
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await xm.devTools.capturePhoto(mm, Hm, {
            scale: Um,
            type: Fm.g,
            quality: bm
          })).blob
        }), Lm);
      if (Hm.blanks > 0) {
        const dm = (0, Dm.e)();
        Um.e(355).then((() => Um(45389))).then((Um => {
          let {
            reportBlankPhoto: xm
          } = Um;
          xm(Hm.blanks, Hm.outcome, mm, dm)
        })).catch((mm => {
          console.warn("Screenshot mode: couldn't report a blank photo", mm)
        }))
      }
      switch (Hm.outcome) {
        case "saved":
          return new File([Hm.blob], function(mm) {
            const Hm = mm => String(mm).padStart(2, "0"),
              Um = `${mm.getFullYear()}${Hm(mm.getMonth()+1)}${Hm(mm.getDate())}`,
              dm = `${Hm(mm.getHours())}${Hm(mm.getMinutes())}${Hm(mm.getSeconds())}`;
            return `bloxd-${Um}-${dm}.${Fm.d}`
          }(new Date), {
            type: Fm.g
          });
        case "refused":
          throw new km(Hm.blanks);
        case "failed":
          throw Hm.error
      }
    }
  },
  40045: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      d: () => Am,
      g: () => xm,
      j: () => Pm,
      l: () => Dm
    });
    var dm = Um(469);

    function xm(mm, Hm) {
      return !(0, dm.L)(Hm) && !(0, dm.L)(mm) && Hm in mm
    }

    function Am(mm, Hm, Um) {
      var xm, Am;
      return (isNaN(Um) || (0, dm.L)(Hm.currency) || !(0, dm.L)(mm) && Hm.currency in mm && Um <= mm[Hm.currency].amount) && (null === (xm = Hm.canBuy) || void 0 === xm || xm) && !(null !== (Am = Hm.hidden) && void 0 !== Am && Am)
    }

    function Dm(mm) {
      return mm ? Object.keys(mm).sort(((Hm, Um) => {
        var dm, xm, Am, Dm;
        const Bm = (null !== (dm = null === (xm = mm[Um]) || void 0 === xm ? void 0 : xm.sortPriority) && void 0 !== dm ? dm : 0) - (null !== (Am = null === (Dm = mm[Hm]) || void 0 === Dm ? void 0 : Dm.sortPriority) && void 0 !== Am ? Am : 0);
        return 0 !== Bm ? Bm : Hm.localeCompare(Um)
      })) : []
    }
    const Bm = 3e3,
      Pm = "openShopOnCategory"
  },
  40244: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      g: () => Bm
    });
    var dm = Um(50),
      xm = Um(8296),
      Am = Um(92),
      Dm = Um(2755);

    function Bm(mm, Hm, Um, Dm) {
      (0, dm.useEffect)((() => {
        var dm;
        const Bm = (0, xm.e)();
        if (!Hm || null === Bm || (0, Am.isMobileApp)()) return;
        const Pm = null === (dm = mm.current) || void 0 === dm ? void 0 : dm.querySelector(Um);
        return Pm ? Bm(Pm, Dm) : void 0
      }), [mm, Hm, Um, Dm])
    }

    function Pm(mm) {
      const Hm = (0, dm.useRef)(null);
      return Bm(Hm, mm, ".InvenBody", (0, Dm.g)("inventory", (mm => null !== mm.chest)) ? "chest" : "inventory"), Hm
    }
  },
  13534: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      e: () => dm
    });
    const dm = "controllerOpenKeyboard",
      xm = "controllerKeyboardVisible"
  },
  13653: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Im,
      f: () => Mm,
      i: () => pm,
      j: () => sm,
      k: () => Km,
      o: () => Qm
    });
    var dm = Um(151),
      xm = Um(50),
      Am = Um(1934),
      Dm = Um(1471),
      Bm = Um(17),
      Pm = Um(25),
      Lm = Um(13651);
    const Fm = "quickChatPhrases",
      hm = "quickChatCustomPhrasesChanged",
      bm = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      am = mm => {
        if ("string" !== typeof mm) return null;
        const Hm = mm.trim().slice(0, dm.Dc).trim();
        return "" === Hm || Hm.startsWith("/") ? null : Hm
      },
      km = mm => {
        const Hm = {};
        if (!Array.isArray(mm)) return Hm;
        for (const Um of mm) {
          if (!Array.isArray(Um)) continue;
          const mm = Lm.f.find((mm => bm[mm] === Um[0])),
            dm = am(Um[1]);
          void 0 !== mm && null !== dm && (Hm[mm] = dm)
        }
        return Hm
      };
    let Rm = km(Pm.f.getItem(Fm));
    const lm = () => {
      Rm = km(Pm.f.getItem(Fm))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (mm => {
      mm.key !== Pm.f.userKeyToStorageKey(Fm) && null !== mm.key || (lm(), Bm.l.Oh(hm, Rm))
    }));
    const Im = () => Rm,
      Nm = mm => {
        Rm = mm;
        const Hm = (mm => Lm.f.flatMap((Hm => {
          const Um = mm[Hm];
          return void 0 === Um ? [] : [
            [bm[Hm], Um]
          ]
        })))(mm);
        0 === Hm.length ? Pm.f.removeItem(Fm) : Pm.f.setItem(Fm, Hm), Bm.l.Oh(hm, mm)
      },
      sm = (mm, Hm, Um) => {
        const dm = am(Hm),
          xm = {
            ...Rm
          };
        null === dm || dm === Um ? delete xm[mm] : xm[mm] = dm, xm[mm] !== Rm[mm] && Nm(xm)
      },
      pm = mm => {
        if (void 0 !== Rm[mm]) {
          const Hm = {
            ...Rm
          };
          delete Hm[mm], Nm(Hm)
        }
      },
      Mm = () => {
        Object.keys(Rm).length > 0 && Nm({})
      },
      Km = () => (0, Am.h)(hm, Rm),
      Qm = () => {
        const {
          t: mm
        } = (0, Dm.I)(), Hm = Km();
        return (0, xm.useMemo)((() => Lm.f.map((Um => {
          var dm;
          return null !== (dm = Hm[Um]) && void 0 !== dm ? dm : mm(Um)
        }))), [mm, Hm])
      }
  },
  13651: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      f: () => dm,
      j: () => xm
    });
    const dm = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const xm = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(mm) {
          return !(mm - this.lastSendMs < 2e3) && (this.lastSendMs = mm, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Am = (mm, Hm, Um) => {
        if (!mm.startsWith("/")) return [];
        const dm = [];
        for (let xm = Hm.length - 1; xm >= 0 && dm.length < Um; xm--) {
          const Um = Hm[xm].trim();
          Um.startsWith(mm) && Um !== mm && !dm.includes(Um) && dm.push(Um)
        }
        return dm
      }
  },
  13751: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(14),
      xm = Um(3158),
      Am = Um(1814),
      Dm = Um(1867),
      Bm = Um(7312);
    const Pm = async () => {
      if ((0, Dm.n)()) {
        if (!0 !== await Am.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== dm.d.get("gameState")) return
      }
      const mm = await (0, Bm.c)();
      "stay" !== mm && "inGame" === dm.d.get("gameState") && ("save" === mm && (0, Bm.j)(), (0, xm.g)())
    }
  },
  8296: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    let dm = null;

    function xm(mm) {
      dm = mm
    }

    function Am() {
      return dm
    }
  },
  39866: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = new Set(["chunkBorders"])
  },
  39861: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      coreDevTools: () => xm,
      devTools: () => Am
    });
    var dm = Um(1603);
    const xm = {
      tools: Um(39866).b,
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
    const Am = new class {
      constructor() {
        this.host = xm
      }
      setHost(mm) {
        this.host = null !== mm && void 0 !== mm ? mm : xm
      }
      supports(mm) {
        return this.host.tools.has(mm)
      }
      downloadScene(mm, Hm) {
        return this.host.downloadScene(mm, Hm)
      }
      setAmbientLightIntensity(mm) {
        return this.host.setAmbientLightIntensity(mm)
      }
      capturePhoto(mm, Hm, Um) {
        return this.host.capturePhoto(mm, Hm, Um)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, dm.nb)((() => {
      Am.setHost(xm)
    }))
  },
  40132: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => Lm
    });
    var dm = Um(2061),
      xm = Um(3784);

    function Am(mm) {
      var Hm;
      return {
        ...xm.c.store,
        yaw: xm.c.store.yaw + (null !== (Hm = dm.c[mm].previewYaw) && void 0 !== Hm ? Hm : 0)
      }
    }

    function Dm(mm, Hm) {
      mm instanceof Promise ? mm.then(Hm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : Hm(mm)
    }
    class Bm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Dm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var Hm;
        this.view = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.show(mm)
      }
      resize(mm, Hm) {
        var Um;
        this.size = {
          width: mm,
          height: Hm
        }, null === (Um = this.opened) || void 0 === Um || Um.resize(mm, Hm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Pm {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), Dm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [Hm, Um] of this.cosmetics) mm.setCosmetic(Hm, Um);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, Hm) {
        var Um;
        this.cosmetics.set(mm, Hm), null === (Um = this.opened) || void 0 === Um || Um.setCosmetic(mm, Hm)
      }
      setNametag(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setNametag(mm)
      }
      playEmote(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.playEmote(mm)
      }
      setArmour(mm) {
        var Hm;
        this.armour = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setArmour(mm)
      }
      showScene(mm) {
        var Hm;
        this.sceneShown = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.showScene(mm)
      }
      setParked(mm) {
        var Hm;
        this.parked = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setParked(mm)
      }
      setStill(mm) {
        var Hm;
        this.still = mm, null === (Hm = this.opened) || void 0 === Hm || Hm.setStill(mm)
      }
      setOrbit(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var Hm;
        null === (Hm = this.opened) || void 0 === Hm || Hm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var Hm;
        await this.ready, await (null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, Hm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (Hm = mm.untilShown) || void 0 === Hm ? void 0 : Hm.call(mm))
      }
      lastShown() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm ? void 0 : Hm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, Hm, Um;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (Hm = (Um = this.opened).drawWaitState) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, Hm, Um;
        return null !== (mm = null === (Hm = this.opened) || void 0 === Hm || null === (Um = Hm.cantDraw) || void 0 === Um ? void 0 : Um.call(Hm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
        this.size = Um, null === (mm = this.opened) || void 0 === mm || mm.resize(...Um)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const Lm = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(mm) {
        this.host = mm
      }
      setDefaultHost(mm) {
        this.makeDefault = mm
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
      openMob(mm) {
        return new Bm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new Bm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new Bm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, Hm) {
        return new Pm(this.current().openCharacter(mm, Hm))
      }
    }
  },
  40125: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm.e,
      e: () => Am,
      h: () => dm.h
    });
    var dm = Um(40132);
    class xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Um.e(234).then((() => Um(13842))).then((mm => mm.loadWasmPreviews())).then((() => {
          const Hm = dm.h.hostNow();
          if (Hm === this) throw new Error("the wasm client's previews set no host");
          return mm(Hm)
        }))
      }
      openMob(mm) {
        return this.open((Hm => Hm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((Hm => Hm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((Hm => Hm.openMobLineup(mm)))
      }
      openCharacter(mm, Hm) {
        return this.open((Um => Um.openCharacter(mm, Hm)))
      }
    }

    function Am(mm) {
      return dm.h.openMobLineup(mm)
    }
    dm.h.setDefaultHost((() => new xm))
  },
  40038: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      f: () => Am
    });
    const dm = new Map;

    function xm(mm) {
      var Hm;
      return null === mm ? null : null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : null
    }

    function Am(mm, Hm) {
      return dm.set(mm, Hm), () => {
        dm.get(mm) === Hm && dm.delete(mm)
      }
    }
  },
  13804: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      g: () => Pm
    });
    var dm = Um(14),
      xm = Um(1762),
      Am = Um(92);
    const Dm = {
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

    function Bm() {
      return (0, Am.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Pm = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, Hm) {
        var Um;
        if (!this.deps.enabled()) return;
        const dm = Dm[mm],
          xm = null !== Hm && void 0 !== Hm ? Hm : dm.pattern;
        if (null === xm) return void console.warn("No vibration pattern for", mm);
        const Am = this.deps.now();
        Am - this.lastAnyAt < 40 && dm.priority < this.playingPriority || Am - (null !== (Um = this.lastAt.get(mm)) && void 0 !== Um ? Um : -1 / 0) < dm.minGapMs || Am < this.playingUntil && dm.priority < this.playingPriority || (this.lastAt.set(mm, Am), this.lastAnyAt = Am, this.playingUntil = Am + xm.reduce(((mm, Hm) => mm + Hm), 0), this.playingPriority = dm.priority, this.deps.vibrate(xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => Bm() && dm.d.get("isTouchScreen") && dm.d.get("clientEscMenuOptions").vibration && !(0, xm.d)()
    })
  },
  8830: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return Dm(mm, Hm)
    }

    function xm(mm, Hm) {
      return Dm(Am(mm), Am(Hm))
    }

    function Am(mm) {
      var Hm, Um, dm, xm, Am;
      return {
        textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
        modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
        skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
        customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
      }
    }

    function Dm(mm, Hm) {
      if (mm === Hm) return !0;
      if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
      const Um = mm,
        dm = Hm,
        xm = Object.keys(Um);
      return xm.length === Object.keys(dm).length && xm.every((mm => Object.prototype.hasOwnProperty.call(dm, mm) && Dm(Um[mm], dm[mm])))
    }
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    })
  },
  8826: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Bm
    });
    var dm = Um(3181),
      xm = Um(8830);
    let Am = null;

    function Dm(mm) {
      Am = {
        pack: mm.metaData.id === dm.e ? null : mm
      }
    }

    function Bm(mm) {
      return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
    }
  },
  13645: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return !mm.hidden && (Hm || !mm.isRewardedAd)
    }

    function xm(mm) {
      return "object" === typeof mm ? mm.option : mm
    }

    function Am(mm, Hm) {
      var Um;
      if ("dropdown" === (null === (Um = mm.userInput) || void 0 === Um ? void 0 : Um.type) && "object" === typeof mm.userInput.dropdownOptions[0]) {
        for (const Um of mm.userInput.dropdownOptions)
          if (xm(Um) === Hm) return "object" === typeof Um ? Um.cost : mm.cost;
        console.error("Didn't find matching option for dropdown item. Item:", mm, "input:", Hm)
      }
      return mm.cost
    }

    function Dm(mm, Hm, Um) {
      var dm;
      const xm = null !== (dm = Um.excludedPlayers) && void 0 !== dm ? dm : [Hm];
      return mm.filter((mm => !xm.includes(mm)))
    }
    Um.d(Hm, {
      e: () => Am,
      f: () => xm,
      i: () => Dm,
      k: () => dm
    })
  },
  40065: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      h: () => xm
    });
    const dm = "bedwarsQuickBuy",
      xm = ["damage", "protection", "generator"]
  },
  39966: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);