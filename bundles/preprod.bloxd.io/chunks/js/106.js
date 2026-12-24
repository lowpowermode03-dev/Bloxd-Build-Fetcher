export const id = 106;
export const ids = [106, 283, 284];
export const modules = {
  39294: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      g: () => mi,
      j: () => li,
      m: () => Wi
    });
    var ei = Ui(171),
      Ri = Ui(39303);

    function Wi(ii) {
      return Object.entries(ii).sort(((ii, ui) => ui[1] - ii[1]))
    }

    function mi(ii, ui) {
      var Ui, ei;
      return null !== (Ui = null === ui || void 0 === ui || null === (ei = ui[ii]) || void 0 === ei ? void 0 : ei.icon) && void 0 !== Ui ? Ui : `${ii} Enchantment`
    }

    function li(ii, ui) {
      var Ui;
      return `${ii}\xa0${null!==(Ui=(0,ei.F)(ui))&&void 0!==Ui?Ui:ui}`
    }

    function Gi(ii, ui, Ui) {
      const Gi = Wi(ui),
        Ii = (0, ei.tb)(ii);
      Ii.push(ii ? "\n\n" : "\n");
      for (const [ei, Ri] of Gi) Ii.push({
        icon: mi(ei, Ui),
        style: {
          fontSize: "1.5rem"
        }
      }), Ii.push({
        str: `${li(ei,Ri)}\n`
      });
      Ii.push({
        str: "\n"
      });
      for (const [ei, Wi] of Gi) {
        var vi, Si;
        const ii = mi(ei, Ui),
          ui = null !== (vi = null === Ui || void 0 === Ui || null === (Si = Ui[ei]) || void 0 === Si ? void 0 : Si.description) && void 0 !== vi ? vi : (0, Ri.f)(ei);
        Ii.push({
          icon: ii,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Ii.push({
          str: ui,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Ii.push({
          str: "\n"
        })
      }
      return Ii
    }
  },
  39369: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Yi,
      e: () => Xi,
      h: () => Si,
      l: () => Pi,
      o: () => vi,
      s: () => zi,
      u: () => Zi,
      x: () => Di,
      z: () => Qi
    });
    var ei = Ui(442),
      Ri = Ui(780),
      Wi = Ui(3307),
      mi = Ui(5254),
      li = Ui(39371),
      Gi = Ui(6763);
    const Ii = 420,
      vi = 200,
      Si = .146,
      Pi = 16;

    function Di(ii, ui) {
      const Ui = (ii - 2 * Pi) / Gi.d,
        ei = Math.floor(Math.min(ui, Ii, Ui));
      return ei >= vi ? ei : 0
    }

    function Zi(ii, ui) {
      const Ui = ii.slice(-ei.b.length),
        Ri = new Uint32Array(ei.b.length);
      for (let mi = 0; mi < ei.b.length; mi++) {
        var Wi;
        const ii = null !== (Wi = Ui[mi]) && void 0 !== Wi ? Wi : null,
          ei = null === ii ? void 0 : ui(ii.name);
        void 0 !== ei && (Ri[mi] = ei | di(ii) << 16)
      }
      return Ri
    }
    const Xi = 15;

    function Qi(ii, ui, Ui) {
      return Ui || !ii && !ui ? "still" : ii && ui ? "glint_animated" : ii ? "glint" : "animated"
    }

    function zi(ii) {
      return ii.some((ii => ii >>> 16 > 0))
    }

    function Yi(ii) {
      const ui = void 0 !== ii.pet && null !== (0, li.i)(ii.pet),
        Ui = void 0 !== ii.aura && null !== (0, li.h)(ii.aura);
      return !(!ui && !Ui) || Ri.x.some((ui => {
        var Ui, ei;
        const Ri = ii[ui],
          li = void 0 === Ri || null === (Ui = (0, Wi.i)(ui, Ri)) || void 0 === Ui ? void 0 : Ui.attachments;
        return null !== (ei = null === li || void 0 === li ? void 0 : li.some((ii => {
          var ui;
          return void 0 !== ii.animation || void 0 !== (0, mi.e)(null !== (ui = ii.texture) && void 0 !== ui ? ui : ii.modelGlb)
        }))) && void 0 !== ei && ei
      }))
    }

    function di(ii) {
      var ui, Ui;
      const ei = null === ii || void 0 === ii || null === (ui = ii.attributes) || void 0 === ui || null === (Ui = ui.customAttributes) || void 0 === Ui ? void 0 : Ui.enchantmentTier,
        Ri = "string" === typeof ei ? /^Tier ([1-5])$/.exec(ei) : null;
      return null === Ri ? 0 : Number(Ri[1])
    }
  },
  39311: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Zi,
      d: () => Ti,
      e: () => Oi,
      h: () => Si,
      j: () => Pi,
      l: () => ti,
      m: () => Xi,
      n: () => zi,
      r: () => si,
      v: () => Di,
      z: () => Qi
    });
    var ei = Ui(442),
      Ri = Ui(476),
      Wi = Ui(458),
      mi = Ui(171),
      li = Ui(3968),
      Gi = Ui(39313),
      Ii = Ui(5450),
      vi = Ui(39294);

    function Si(ii, ui) {
      var Ui;
      let {
        player: ei,
        chestOrCreative: Ri
      } = ii;
      var Wi;
      return ui < ei.length ? null !== (Wi = ei[ui]) && void 0 !== Wi ? Wi : null : null !== (Ui = Ri[ui - ei.length]) && void 0 !== Ui ? Ui : null
    }

    function Pi(ii, ui) {
      return ii.creative && !ii.chest && ui >= ii.player.length
    }

    function Di(ii, ui) {
      var Ui, Ri;
      const Wi = ii.player.length;
      if (ui >= Wi || !ii.chest) return [0, Wi - ei.b.length];
      const [mi, li] = null !== (Ui = null === (Ri = (0, Gi.e)(ii.chest.type)) || void 0 === Ri ? void 0 : Ri.quickMoveRange) && void 0 !== Ui ? Ui : [0, ii.chest.numSlots];
      return [Wi + mi, Wi + li]
    }

    function Zi(ii) {
      var ui;
      return null !== (ui = ii.amount) && void 0 !== ui ? ui : 0
    }

    function Xi(ii) {
      return 0 === ii.button || void 0 === ii.button
    }

    function Qi(ii) {
      return !!ii.shiftKey
    }

    function zi(ii) {
      return "touches" in ii || "touch" === ii.pointerType || "pen" === ii.pointerType
    }
    const Yi = new Set,
      di = 50;

    function si(ii, ui) {
      var Ui;
      const ei = null === (Ui = ii[ui]) || void 0 === Ui ? void 0 : Ui.displayName;
      return (0, Wi.C)(ei) ? "string" !== typeof ui ? "" : (!Yi.has(ui) && Yi.size < di && (Yi.add(ui), console.warn(`No item called "${ui}", so its hover shows the name as given`)), ui) : ei
    }

    function Oi(ii, ui, Ui) {
      var ei, Gi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi, di, Oi, ti, Ti;
      const qi = ii.attributes,
        gi = null !== (ei = null === (Gi = ui[ii.name]) || void 0 === Gi ? void 0 : Gi.rootName) && void 0 !== ei ? ei : ii.name,
        ri = null !== (Si = null !== (Pi = qi.customDisplayName) && void 0 !== Pi ? Pi : null === (Di = ui[ii.name]) || void 0 === Di ? void 0 : Di.displayName) && void 0 !== Si ? Si : si(ui, gi);
      let ki = ri;
      const ji = null === (Zi = qi.customAttributes) || void 0 === Zi ? void 0 : Zi.enchantmentTier;
      ji && (ki = (0, mi.tb)(ri, {
        colour: mi.hb[ji]
      }));
      const ni = null !== (Xi = null !== (Qi = null !== (zi = function(ii, ui) {
        var Ui;
        if (void 0 === ii || null !== (Ui = ui.customAttributes) && void 0 !== Ui && Ui.author) return ii;
        const ei = (0, Ri.Qc)(ii);
        return ei.every((ii => "string" === typeof ii)) ? ii : ei.map((ii => "string" === typeof ii ? ii : {
          icon: ii.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(qi.customDescription, qi)) && void 0 !== zi ? zi : null === (Yi = ui[ii.name]) || void 0 === Yi ? void 0 : Yi.description) && void 0 !== Qi ? Qi : null === (di = ui[gi]) || void 0 === di ? void 0 : di.description) && void 0 !== Xi ? Xi : "";
      let Vi = ni;
      if (null !== (Oi = qi.customAttributes) && void 0 !== Oi && Oi.enchantments) Vi = (0, vi.e)(ni, qi.customAttributes.enchantments, qi.customAttributes.enchantmentData);
      else if (Ui[gi]) Vi = (0, mi.tb)(ni), Vi.push({
        str: "\n"
      }), Vi.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (ti = qi.customAttributes) && void 0 !== ti && ti.mobSettings) {
        var Hi, Ei;
        const ii = qi.customAttributes.mobSettings;
        var fi, Ni;
        if (Vi = [], (0, Wi.C)(qi.customAttributes.health) || (Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Vi.push({
            str: " "
          }), Vi.push({
            str: qi.customAttributes.health.toString()
          }), (0, Wi.C)(ii.maxHealth) || (Vi.push({
            str: "/"
          }), Vi.push({
            str: ii.maxHealth.toString()
          }))), !(0, Wi.C)(ii.attackDamage) && ii.attackDamage > 0 && (Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Vi.push({
            str: " "
          }), Vi.push({
            str: ii.attackDamage.toString()
          })), !(0, Wi.C)(ii.secondaryAttackDamage) && ii.secondaryAttackDamage > 0 && (Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Vi.push({
            str: " "
          }), Vi.push({
            str: ii.secondaryAttackDamage.toString()
          })), (0, Wi.C)(ii.baseRunningSpeed) || (Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Vi.push({
            str: " "
          }), Vi.push({
            str: ii.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ii.metaInfo) Vi.push({
          str: "\n"
        }), Vi.push({
          str: {
            translationKey: "general:has"
          }
        }), Vi.push({
          str: " "
        }), Vi.push({
          icon: null !== (fi = null === (Ni = ii.tameInfo) || void 0 === Ni ? void 0 : Ni.saddleItemName) && void 0 !== fi ? fi : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Vi.push({
            str: "\n"
          }), Vi.push({
            str: "\n"
          }), ii.petInfo && null !== (Hi = ii.tameInfo) && void 0 !== Hi && Hi.supportsFriendship) {
          const ui = li.e.getIconsFromFriendshipPoints(ii.petInfo.friendshipPoints);
          for (const ii of ui) Vi.push({
            icon: ii,
            style: {
              fontSize: "1.5em"
            }
          });
          Vi.push({
            str: "\n"
          });
          const Ui = li.e.getMobHungerLevel(ii.petInfo.lastFedAt, (0, Ii.z)());
          for (const ii of li.e.hungerLevelIcons[Ui]) Vi.push({
            icon: ii,
            style: {
              fontSize: "1.5em"
            }
          });
          Vi.push({
            str: " "
          }), Vi.push({
            str: li.e.hungerLevelTranslations[Ui],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ii.tameInfo && null !== (Ei = ii.tameInfo) && void 0 !== Ei && Ei.supportsFriendship) {
          var yi, Ki;
          let ui = null !== (yi = ii.tameInfo.likedFoods) && void 0 !== yi ? yi : [];
          Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: li.e.feedTextColours[li.e.MobFoodType.Superliked]
            }
          }), Vi.push({
            str: " "
          }), null !== (Ki = ii.petInfo) && void 0 !== Ki && Ki.superlikedFoodKnown ? (Vi.push({
            icon: ii.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), ui = ui.filter((ui => ui !== ii.petInfo.superlikedFood))) : Vi.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: li.e.feedTextColours[li.e.MobFoodType.Liked]
            }
          }), Vi.push({
            str: " "
          });
          for (const ii of ui) Vi.push({
            icon: ii,
            style: {
              fontSize: "1.5em"
            }
          });
          Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: li.e.feedTextColours[li.e.MobFoodType.Neutral]
            }
          }), Vi.push({
            str: " "
          });
          for (const Ui of null !== (ci = ii.tameInfo.neutralFoods) && void 0 !== ci ? ci : []) {
            var ci;
            Vi.push({
              icon: Ui,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Vi.push({
            str: "\n"
          }), Vi.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: li.e.feedTextColours[li.e.MobFoodType.Disliked]
            }
          }), Vi.push({
            str: " "
          });
          for (const Ui of null !== (oi = ii.tameInfo.dislikedFoods) && void 0 !== oi ? oi : []) {
            var oi;
            Vi.push({
              icon: Ui,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Vi.length > 0 ? (Vi.shift(), Vi.unshift(...(0, mi.tb)(ni))) : Vi = (0, mi.tb)(ni)
      }
      return {
        name: ki,
        desc: Vi,
        fontStyle: null !== (Ti = qi.customAttributes) && void 0 !== Ti && Ti.author ? "italic" : "normal"
      }
    }

    function ti(ii, ui, Ui, ei) {
      const Ri = Si(ii, Ui),
        Wi = Si(ii, ei);
      if (!Ri) return !1;
      const mi = ui[Ri.name].armourReduction,
        li = ui[Wi.name].armourReduction;
      if (li === mi) {
        var Gi, Ii, vi, Pi;
        const ii = null !== (Gi = null === (Ii = Ri.attributes.customAttributes) || void 0 === Ii ? void 0 : Ii.enchantmentTier) && void 0 !== Gi ? Gi : "Tier 0",
          ui = null !== (vi = null === (Pi = Wi.attributes.customAttributes) || void 0 === Pi ? void 0 : Pi.enchantmentTier) && void 0 !== vi ? vi : "Tier 0";
        return parseInt(ii.replace("Tier ", "")) >= parseInt(ui.replace("Tier ", ""))
      }
      return mi > li
    }

    function Ti(ii) {
      let ui;
      if ("number" === typeof ii) {
        const Ui = document.querySelector(`[data-inven-idx="${ii}"]`);
        if (!Ui) return null;
        ui = Ui.getBoundingClientRect()
      } else ui = ii.getBoundingClientRect();
      return {
        x: ui.left + ui.width / 2,
        y: ui.top + ui.height / 2
      }
    }
  },
  39172: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Di,
      e: () => Zi,
      f: () => Xi
    });
    var ei = Ui(1557),
      Ri = Ui(80),
      Wi = Ui(39175),
      mi = Ui(1755),
      li = Ui(7291),
      Gi = Ui(4452),
      Ii = Ui(121),
      vi = Ui(2659),
      Si = Ui(1956),
      Pi = Ui(1366);

    function Di(ii) {
      let {
        show: ui,
        onClose: Ui
      } = ii;
      const {
        requestedGameNameWithVariation: Ri,
        lobbyName: Wi,
        shownLobbyName: mi
      } = (0, vi.j)("connectedGame"), Di = (0, Gi.d)(Ri, Wi, !1);
      return Ii.featureFlags.canUseInviteLinks && (0, Pi.jsx)(li.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: ui,
        close: Ui,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Pi.jsxs)(ei.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Pi.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Pi.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Pi.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Di ? (0, Pi.jsx)(Si.e, {}) : Di, (0, Pi.jsx)("br", {}), "Lobby Name: ", mi, (0, Pi.jsx)("br", {}), (0, Pi.jsx)("br", {}), (0, Pi.jsx)("br", {}), (0, Pi.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Pi.jsx)(Zi, {})]
        })
      })
    }

    function Zi() {
      var ii;
      const ui = null !== (ii = Xi(Ii.featureFlags.canUseInviteLinks)) && void 0 !== ii ? ii : "Loading Link...";
      return Ii.featureFlags.canUseInviteLinks && (0, Pi.jsx)(Wi.c, {
        text: ui
      })
    }

    function Xi(ii) {
      const [ui, Ui] = (0, Ri.useState)(null);
      return (0, Ri.useEffect)((() => {
        if (!ii) return;
        let ui = !0;
        return (0, mi.x)().then((ii => {
          ui && Ui(ii)
        })).catch((ii => {
          console.error("Failed to get invite link:", ii)
        })), () => {
          ui = !1
        }
      }), [ii]), ui
    }
  },
  39098: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(96),
      li = Ui(39107),
      Gi = Ui(39089),
      Ii = Ui(10719),
      vi = Ui(5583),
      Si = Ui(5328),
      Pi = Ui(1390),
      Di = Ui(39110),
      Zi = Ui(1148),
      Xi = Ui(5591),
      Qi = Ui(1366);

    function zi(ii) {
      let {
        tabs: ui,
        value: Ui,
        onChange: ei,
        ariaLabel: zi,
        reselectable: Yi,
        rowRef: di,
        swipeable: si = !1,
        dropdown: Oi = !1
      } = ii;
      const ti = (0, Wi.useRef)(null),
        Ti = null !== di && void 0 !== di ? di : ti,
        {
          tabs: qi,
          body: gi,
          pageTabs: ri
        } = (0, Wi.useContext)(Gi.h);
      (0, Ii.f)(gi, si && null !== qi, (ii => {
        const Ri = ui.findIndex((ii => ii.value === Ui)),
          Wi = ui[Ri + ii];
        void 0 !== Wi && ei(Wi.value)
      }));
      const ki = (0, Zi.n)(Pi.v),
        ji = ui.length > 1 && (ki || Oi || ri),
        ni = ri && ui.length < 2;
      if ((0, Di.e)(Ti, {
          attached: null !== qi && !ni
        }), (0, Wi.useLayoutEffect)((() => {
          const ii = Ti.current,
            ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".SegmentedToggleOptionSelected");
          ii && ui && (0, Xi.c)(ii, ui, "x")
        }), [Ui, qi, Ti, ji]), null === qi || ni) return null;
      const Vi = ui.map((ii => ({
        value: ii.value,
        label: (0, Qi.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ii.value,
          children: [(0, Qi.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Qi.jsx)(li.b, {
              icon: ii.icon
            })
          }), (0, Qi.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ii.label
          })]
        }),
        ariaLabel: ii.label
      })));
      return (0, mi.createPortal)((0, Qi.jsxs)("div", {
        ref: Ti,
        className: Ri()({
          MenuBarTabsDropdown: ji,
          MenuBarTabs: !ji
        }),
        children: [ji && (0, Qi.jsx)(vi.e, {
          options: Vi,
          value: Ui,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ii => {
            ei(ii.value)
          }
        }), !ji && (0, Qi.jsx)(Si.e, {
          options: Vi,
          value: Ui,
          padTabs: "2",
          ariaLabel: zi,
          reselectable: Yi,
          onChange: ei
        })]
      }), qi)
    }
  },
  39094: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Zi,
      f: () => Xi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(39089),
      li = Ui(39098),
      Gi = Ui(39119),
      Ii = Ui(39127),
      vi = Ui(1390),
      Si = Ui(1148),
      Pi = Ui(5591),
      Di = Ui(1366);
    const Zi = (0, Wi.forwardRef)((function(ii, ui) {
      let {
        className: Ui,
        bleed: ei = !1,
        clearFoot: Wi = !1,
        ...mi
      } = ii;
      return (0, Di.jsx)("div", {
        ref: ui,
        className: Ri()("FullScreenMenu", {
          FullScreenMenuBleed: ei,
          FullScreenMenuClearFoot: Wi
        }, Ui),
        ...mi
      })
    }));

    function Xi(ii) {
      let {
        tabs: ui,
        value: Ui,
        onChange: ei,
        ariaLabel: Zi,
        reselectable: Xi = !1,
        swipeable: Qi = !1,
        tabsRef: zi,
        tallTabs: Yi = !1,
        children: di
      } = ii;
      const si = (0, Si.n)(vi.i),
        {
          pageTabs: Oi
        } = (0, Wi.useContext)(mi.h);
      (0, mi.l)(!si && !Oi);
      const ti = (0, Wi.useRef)(null),
        Ti = (0, Wi.useCallback)((ii => {
          ti.current = ii, null === zi || void 0 === zi || zi(ii)
        }), [zi]);
      return (0, Wi.useLayoutEffect)((() => {
        const ii = ti.current,
          ui = null === ii || void 0 === ii ? void 0 : ii.querySelector(".ActiveMenuSideBarBodyTab");
        ii && ui && (0, Pi.c)(ii, ui, "y")
      }), [Ui, si]), (0, Di.jsxs)("div", {
        className: Ri()("TabbedMenu", {
          TabbedMenuTabsInBar: si,
          TabbedMenuUnderBar: Oi && !si
        }),
        children: [si && (0, Di.jsx)(li.d, {
          tabs: ui,
          value: Ui,
          onChange: ei,
          ariaLabel: Zi,
          reselectable: Xi,
          swipeable: Qi,
          dropdown: !0
        }), !si && (0, Di.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Oi && (0, Di.jsx)(Gi.f, {
            place: "tabs"
          }), (0, Di.jsx)("div", {
            ref: Ti,
            className: "TabbedMenuTabs",
            children: (0, Di.jsx)(Ii.c, {
              items: ui.map((ii => ({
                id: ii.value,
                title: ii.label,
                icon: ii.icon,
                redDot: !1
              }))),
              selectedItemId: Ui,
              ariaLabel: Zi,
              onClick: ii => {
                (ii !== Ui || Xi) && ei(ii)
              },
              tall: Yi
            })
          })]
        }), (0, Di.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: di
        })]
      })
    }
  },
  39119: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      f: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(22),
      li = Ui(13363),
      Gi = Ui(1329),
      Ii = Ui(1351),
      vi = Ui(1347),
      Si = Ui(1470),
      Pi = Ui(1845),
      Di = Ui(1939),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        className: ui,
        labelClassName: Ui,
        quiet: ei,
        titled: Ri,
        analyticsClick: Wi
      } = ii;
      const {
        t: mi
      } = (0, Si.H)(), Gi = mi("settingsMenu:exitGame");
      return (0, Zi.jsx)(Di.N, {
        quiet: ei,
        className: ui,
        analyticsClick: Wi,
        title: Ri ? Gi : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, li.b)()
        },
        children: (0, Zi.jsxs)("span", {
          className: Ui,
          children: [(0, Zi.jsx)(Pi.e, {
            name: "right-from-bracket"
          }), (0, Zi.jsx)("span", {
            className: "LeaveLobbyText",
            children: Gi
          })]
        })
      })
    }
    const Qi = (0, ei.memo)((function(ii) {
      let {
        place: ui
      } = ii;
      const {
        gameState: Ui
      } = (0, mi.j)(["gameState"]), ei = (0, vi.M)((0, Ii.e)((0, Gi.l)()));
      return "inGame" !== Ui || "page" !== (null === ei || void 0 === ei ? void 0 : ei.kind) ? null : (0, Zi.jsx)(Xi, {
        quiet: !0,
        className: Wi()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === ui,
          MenuPageLeaveOnTabs: "tabs" === ui
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === ui,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, vi.r)(ei)
        }
      })
    }))
  },
  39523: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Qi,
      i: () => zi,
      j: () => Gi,
      n: () => vi,
      o: () => Pi,
      q: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(1605),
      Wi = Ui(22);
    let mi = !1;
    const li = new Ri.b;

    function Gi() {
      const [ii, ui] = (0, ei.useState)(mi);
      return (0, ei.useEffect)((() => (ui(mi), li.add(ui))), []), ii
    }
    const Ii = 800;

    function vi(ii) {
      return di(ii + Ii)
    }
    const Si = 600;

    function Pi(ii) {
      return di(ii + Si)
    }
    let Di = 0,
      Zi = 0;

    function Xi(ii) {
      (0, ei.useEffect)((() => {
        if (ii) return Yi(Di + 1, Zi), () => {
          Yi(Di - 1, Zi)
        }
      }), [ii])
    }

    function Qi(ii) {
      (0, ei.useEffect)((() => {
        if (ii) return Wi.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Wi.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ii])
    }

    function zi(ii) {
      (0, ei.useEffect)((() => {
        if (ii) return Yi(Di, Zi + 1), () => {
          Yi(Di, Zi - 1)
        }
      }), [ii])
    }

    function Yi(ii, ui) {
      Di = ii, Zi = ui, Wi.c.set({
        isUiHiddenByPostMatch: ii > 0
      });
      const Ui = ii + ui > 0;
      Ui !== mi && (mi = Ui, li.forEach((ii => {
        ii(Ui)
      })))
    }

    function di(ii) {
      const [ui, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        const ui = ii - performance.now();
        if (ui <= 0) return void Ui(ii);
        const ei = window.setTimeout((() => {
          Ui(ii)
        }), ui);
        return () => {
          window.clearTimeout(ei)
        }
      }), [ii]), ui === ii || performance.now() >= ii
    }
  },
  39273: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(2659),
      li = Ui(1366);

    function Gi(ii) {
      const ui = Math.floor(ii / 3600),
        Ui = Math.floor(ii % 3600 / 60),
        ei = Math.floor(ii % 60),
        Ri = `${Ui.toString().padStart(2,"0")}:${ei.toString().padStart(2,"0")}`;
      return ui > 0 ? `${ui}:${Ri}` : Ri
    }
    const Ii = (0, ei.memo)((function(ii) {
      let {
        className: ui
      } = ii;
      const {
        recording: Ui,
        seconds: ei
      } = (0, mi.j)("replayRecorder");
      return Ui ? (0, li.jsxs)("div", {
        className: Wi()("RecordingIndicator", ui),
        "data-camera-keeper": "",
        children: [(0, li.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, li.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, li.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Gi(ei)
        })]
      }) : null
    }))
  },
  39519: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      f: () => li,
      g: () => mi
    });
    var ei = Ui(1803),
      Ri = Ui(10435);
    const Wi = "Failed to load recording";

    function mi(ii, ui, Ui) {
      var Wi;
      console.error(ui), ei.NotificationProvider.showAlertPopup({
        title: ii,
        subtitle: null !== (Wi = (0, Ri.j)(ui)) && void 0 !== Wi ? Wi : Ui,
        confirmText: "OK"
      })
    }

    function li(ii) {
      mi(Wi, ii, Ri.c.cantOpen.text)
    }
  },
  39517: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(2659),
      Ri = Ui(6901);

    function Wi() {
      const ii = (0, Ri.k)(),
        ui = (0, ei.i)("replay", (ii => null !== ii));
      return ii || ui
    }
  },
  8251: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(1956),
      li = Ui(5526),
      Gi = Ui(829),
      Ii = Ui(5444),
      vi = Ui(6831),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        game: ui
      } = ii;
      const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ei = (0, Ii.c)(ui, Ui),
        Pi = (0, li.f)(ei),
        Di = void 0 !== Pi.blurhash;
      return (0, Si.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
          loaderType: "Secondary"
        }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
          className: Ri()("SchematicImage", vi.j, {
            SchematicImageFadeIn: Pi.fadeIn && !Di
          }),
          style: (0, vi.g)(Pi),
          children: (0, Si.jsx)(vi.d, {
            image: Pi
          })
        }), Pi.failed && (0, Si.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Si.jsx)(Wi.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39488: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1366);
    const mi = 21,
      li = 2 * Math.PI * mi;

    function Gi(ii) {
      let {
        tier: ui,
        state: Ui,
        progress: ei,
        size: Gi = "large"
      } = ii;
      const Ii = Ri()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Gi,
        SeasonPassTierNodeLarge: "large" === Gi,
        SeasonPassTierNodeReached: "reached" === Ui,
        SeasonPassTierNodeEarning: "earning" === Ui
      });
      if ("earning" !== Ui || "large" === Gi) return (0, Wi.jsx)("span", {
        className: Ii,
        children: (0, Wi.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ui
        })
      });
      const vi = Math.max(0, Math.min(1, ei));
      return (0, Wi.jsxs)("span", {
        className: Ii,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * vi),
        children: [(0, Wi.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Wi.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Wi.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: mi
          }), (0, Wi.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: mi,
            strokeDasharray: `${vi*li} ${li}`,
            transform: "rotate(-90 28 28)"
          }), (0, Wi.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Wi.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: ui
        })]
      })
    }
  },
  8360: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(8324),
      li = Ui(1956),
      Gi = Ui(1470),
      Ii = Ui(6466),
      vi = Ui(6608),
      Si = Ui(1845),
      Pi = Ui(6469),
      Di = Ui(8369),
      Zi = Ui(8386),
      Xi = Ui(1366);

    function Qi(ii) {
      let {
        folderName: ui,
        onTexturePackUpdated: Ri,
        disabled: Qi = !1,
        maxFileSizeMb: zi,
        packOwner: Yi
      } = ii;
      const {
        t: di
      } = (0, Gi.H)(), [si, Oi] = (0, ei.useState)(!1), [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)([]), ri = (0, ei.useRef)(null);
      async function ki(ii) {
        Oi(!0), gi([]), ri.current = null;
        try {
          const {
            texturePackJson: ui,
            warnings: ei
          } = await (0, Ii.l)(ii);
          if ("customGame" === Yi && (0, vi.l)(ui)) return void Ti(di(vi.e));
          if (void 0 !== zi) {
            const ii = JSON.stringify(ui).length / 1048576;
            if (ii > zi) return void Ti(di("customTexturePack:packTooBig", {
              size: ii.toFixed(1),
              max: zi
            }))
          }
          Ti(null);
          const Wi = ei.map((ii => {
            let {
              translationKey: ui,
              params: Ui
            } = ii;
            return (0, Di.i)(di, ui, Ui)
          }));
          gi(Wi), Ri(ui), ri.current = ui,
            function(ii, ui) {
              const ei = ii.modelOverrides;
              ei && Ui.e(298).then((() => Ui(39548))).then((Ui => {
                let {
                  packDisplayName: Ri,
                  refusedPackModels: Wi,
                  packModelSummary: mi
                } = Ui;
                const li = Ri(ii.metaData),
                  Gi = mi(li, Wi(li, ei, !1));
                Gi && ui(Gi)
              })).catch((ii => {
                console.error("Checking the texture pack's models failed:", ii)
              }))
            }(ui, (ii => {
              ri.current === ui && gi([...Wi, ii])
            }))
        } catch (ui) {
          if (ui instanceof Pi.e) {
            const ii = "customTexturePack:invalidPack" !== ui.translationKey || (0, Zi.h)() ? ui.translationKey : "customTexturePack:invalidPackZip";
            Ti((0, Di.i)(di, ii, ui.params))
          } else console.error("Couldn't read the texture pack", ui), Ti(di("customTexturePack:errorTitle"))
        } finally {
          Oi(!1)
        }
      }
      const {
        getRootProps: ji,
        getInputProps: ni,
        isDragActive: Vi,
        open: Hi
      } = (0, mi.b)({
        onDrop: ki,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Qi
      });
      return (0, Xi.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Xi.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [di("settingsMenu:customTextureWarning"), ".", (0, Xi.jsx)("br", {}), di("settingsMenu:viewDocumentation"), ":", " ", (0, Xi.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), ti && (0, Xi.jsxs)("div", {
          className: "CustomTextureError",
          children: [di("general:error"), ": ", ti]
        }), qi.length > 0 && (0, Xi.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Xi.jsx)("div", {
            children: di("customTexturePack:loadedWithSkips")
          }), qi.map((ii => (0, Xi.jsx)("div", {
            children: ii
          }, ii)))]
        }), (0, Xi.jsxs)("div", {
          ...ji({
            className: Wi()("CustomTextureFolderUpload", {
              ActiveDrag: Vi,
              Disabled: Qi
            })
          }),
          children: [(0, Xi.jsx)("input", {
            ...ni({
              webkitdirectory: "true"
            })
          }), si && (0, Xi.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Xi.jsx)(li.e, {})
          }), !si && !Vi && ui && (0, Xi.jsxs)(Xi.Fragment, {
            children: [(0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Xi.jsx)(Si.e, {
                name: "folder-image"
              })
            }), (0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ui
            })]
          }), !si && (Vi || !ui) && (0, Xi.jsxs)(Xi.Fragment, {
            children: [(0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Xi.jsx)(Si.e, {
                name: "up-from-bracket"
              })
            }), (0, Xi.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: di((0, Zi.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !si && (0, Xi.jsx)(Zi.e, {
            disabled: Qi,
            openFolderPicker: Hi,
            onFiles: ii => {
              ki(ii)
            }
          })]
        })]
      })
    }
  },
  8386: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      h: () => Ii
    });
    var ei = Ui(80),
      Ri = Ui(1939),
      Wi = Ui(1470),
      mi = Ui(121),
      li = Ui(6413),
      Gi = Ui(1366);

    function Ii() {
      return !(0, mi.isMobile)()
    }

    function vi(ii) {
      let {
        disabled: ui,
        openFolderPicker: Ui,
        onFiles: mi
      } = ii;
      const {
        t: vi
      } = (0, Wi.H)(), Si = (0, ei.useRef)(null);
      return (0, Gi.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Gi.jsx)("input", {
          ref: Si,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ii) {
            const ui = Array.from(ii.target.files);
            ii.target.value = "", mi(ui)
          }
        }), Ii() && (0, Gi.jsx)(Ri.e, {
          disabled: ui,
          onClick: Ui,
          children: vi("general:chooseFolder")
        }), (0, Gi.jsx)(Ri.e, {
          disabled: ui,
          onClick: () => {
            (0, li.e)(Si.current)
          },
          children: vi("general:chooseZip")
        })]
      })
    }
  },
  8357: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Xi,
      h: () => Qi
    });
    var ei = Ui(6466),
      Ri = Ui(3057),
      Wi = Ui(80),
      mi = Ui(1320),
      li = Ui.n(mi),
      Gi = Ui(1557),
      Ii = Ui(1956),
      vi = Ui(6464),
      Si = Ui(1803),
      Pi = Ui(8360),
      Di = Ui(8391),
      Zi = Ui(1366);

    function Xi() {
      var ii;
      const [, ui] = (0, Wi.useReducer)((ii => ii + 1), 0);

      function Ui(ii) {
        vi.b.setFromJson(ii, "player");
        const Ui = vi.b.saveTexturePack(),
          ei = vi.b.toJson();
        Ui.then((ii => {
          ii && (0, Di.b)(ei)
        })), ui()
      }
      async function mi(ii) {
        if (vi.b.getId() !== ii.metaData.id) {
          if (vi.b.getId() === Ri.m.CUSTOM && vi.b.getFromFolderName()) {
            const ii = Si.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ii.getResult()) return
          }
          Ui(ii)
        }
      }
      const li = ei.b,
        Gi = [li, ...Object.values(Ri.m).filter((ii => ii !== li))];
      return (0, Zi.jsx)(Zi.Fragment, {
        children: (0, Zi.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Zi.jsx)("div", {
            className: "TexturePackList",
            children: Gi.map((ii => (0, Zi.jsx)(Qi, {
              id: ii,
              isSelected: ii === vi.b.getId(),
              setSelected: mi
            }, ii)))
          }), vi.b.getId() === Ri.m.CUSTOM && (0, Zi.jsx)(Pi.c, {
            folderName: null !== (ii = vi.b.getFromFolderName()) && void 0 !== ii ? ii : null,
            onTexturePackUpdated: function(ii) {
              Ui(ii)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Qi(ii) {
      let {
        id: ui,
        isSelected: Ui,
        setSelected: mi,
        disabled: vi = !1
      } = ii;
      const [Si, Pi] = (0, Wi.useState)(!0), [Di, Xi] = (0, Wi.useState)(""), [Qi, zi] = (0, Wi.useState)(""), [Yi, di] = (0, Wi.useState)(""), si = (0, Wi.useRef)({});
      return (0, Wi.useEffect)((() => {
        (0, ei.j)(ui).then((ii => {
          var ui;
          ii && (si.current = ii, Pi(!1), Xi(si.current.metaData.name), zi(si.current.metaData.author), di(null !== (ui = si.current.metaData.previewImage) && void 0 !== ui ? ui : ""))
        })).catch((ii => {
          console.warn(`Failed to fetch texture pack ${ui}`, ii)
        }))
      }), [ui]), (0, Zi.jsxs)(Gi.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": vi || void 0,
        className: li()("TexturePack", {
          Selected: Ui,
          Custom: ui === Ri.m.CUSTOM,
          Disabled: vi
        }),
        onClick: () => {
          Si || vi || mi(si.current)
        },
        children: [(0, Zi.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Yi ? `url(${Yi})` : void 0
          }
        }), Si && (0, Zi.jsx)("div", {
          className: "TexturePackName",
          children: (0, Zi.jsx)(Ii.e, {})
        }), !Si && Di && (0, Zi.jsx)("div", {
          className: "TexturePackName",
          children: Di
        }), !Si && Qi && (0, Zi.jsx)("div", {
          className: "TexturePackAuthor",
          children: Qi
        })]
      })
    }
  },
  8369: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => mi,
      i: () => Wi
    });
    var ei = Ui(8378);
    const Ri = [ii => ii.strict ? "strict" : "nonStrict", ii => ii.program];

    function Wi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ei = {};
      for (const Ri in Ui) ei[Ri] = `\0${Ri}\0`;
      return ii(ui, ei).replace(/\0(\w+)\0/g, ((ii, ui) => Ui[ui]))
    }

    function mi(ii) {
      return null === ii.file ? null : ii.line > 0 ? `${ii.file}:${ii.line}` : ii.file
    }

    function li(ii) {
      const ui = new Map(ii.map((ii => [Gi(ii).join("."), ii])));
      if (0 === ui.size) return [];
      const Ui = vi([...ui.values()]);
      return 0 === Ui[0].length ? [] : Ui
    }

    function Gi(ii) {
      return Ri.map((ui => ui(ii)))
    }
    const Ii = Ri.map((ii => new Set(ei.e.map(ii)).size));

    function vi(ii) {
      const ui = Ri.map((ui => new Set(ii.map(ui)))),
        Ui = ui.reduce(((ii, ui) => ii * ui.size), 1),
        ei = ui.every(((ii, ui) => 1 === ii.size || ii.size === Ii[ui]));
      if (Ui === ii.length && ei) return [Ri.filter(((ii, Ui) => 1 === ui[Ui].size)).map((ui => ui(ii[0])))];
      let Wi = null;
      for (let mi = 0; mi < Ri.length; mi++) {
        if (1 === ui[mi].size) continue;
        const Ui = Si(ii, Ri[mi]).flatMap(vi);
        (null === Wi || Ui.length < Wi.length) && (Wi = Ui)
      }
      return Wi
    }

    function Si(ii, ui) {
      const Ui = new Map;
      for (const Ri of ii) {
        var ei;
        const ii = ui(Ri);
        Ui.set(ii, [...null !== (ei = Ui.get(ii)) && void 0 !== ei ? ei : [], Ri])
      }
      return [...Ui.values()]
    }
  },
  39175: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi
    });
    var ei = Ui(5711),
      Ri = Ui(1470),
      Wi = Ui(5753),
      mi = Ui(1939),
      li = Ui(1366);

    function Gi(ii) {
      let {
        text: ui,
        shareLabel: Ui
      } = ii;
      const {
        t: Gi
      } = (0, Ri.H)(), [Ii, vi] = (0, Wi.k)(), Si = void 0 !== Ui && (0, Wi.f)();
      return (0, li.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, li.jsx)("div", {
          className: "CopyTextRowText",
          children: ui
        }), (0, li.jsx)(mi.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            Si ? (0, Wi.j)(ui, {
              useShareSheet: !0,
              onOutcome: ii => {
                "copied" === ii && vi()
              }
            }) : ((0, ei.j)(ui).catch((ii => {
              console.error("Failed to copy text:", ii)
            })), vi())
          },
          disabled: Ii,
          children: Ii ? Gi("general:copied") : Si ? Ui : Gi("general:copy")
        })]
      })
    }
  },
  39285: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(7296),
      Ri = Ui(7288);

    function Wi(ii) {
      let {
        children: ui,
        showing: Ui,
        globallyUniqueKey: Wi,
        alwaysMountChildren: mi = !1,
        doGameplayStartStopOnShow: li = !0,
        keepsMovement: Gi = !1
      } = ii;
      return (0, Ri.b)(!0, Ui, Wi, Gi), (0, ei.e)(li, Ui), Ui || mi ? ui : null
    }
  },
  39127: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(1845),
      mi = Ui(2873),
      li = Ui(1939),
      Gi = Ui(39107),
      Ii = Ui(1366);

    function vi(ii) {
      let {
        items: ui,
        link: Ui,
        onClick: ei,
        selectedItemId: vi,
        padStartsOnTab: Si = !0,
        ariaLabel: Pi,
        tall: Di = !1
      } = ii;
      return (0, Ii.jsxs)("div", {
        className: Ri()("MenuSideBarBody", {
          MenuSideBarBodyTall: Di
        }),
        "data-pad-tabs": "2",
        children: [(0, Ii.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": Pi,
          children: ui.map((ii => (0, Ii.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": ii.id,
            "data-pad-selected": vi === ii.id ? "true" : void 0,
            "data-pad-default-focus": Si && vi === ii.id || void 0,
            "aria-pressed": vi === ii.id,
            className: Ri()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: vi === ii.id
            }),
            onMouseDown: li.$,
            onClick: () => {
              ei(ii.id)
            },
            children: [void 0 !== ii.icon && (0, Ii.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Ii.jsx)(Gi.b, {
                icon: ii.icon
              })
            }), (0, Ii.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: ii.title
            }), ii.redDot && (0, Ii.jsx)(mi.b, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, ii.id)))
        }), Ui && (0, Ii.jsxs)("div", {
          ...(0, li.cb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Ui.onClick,
          children: [(0, Ii.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Ii.jsx)(Wi.e, {
              name: Ui.faIcon
            })
          }), (0, Ii.jsx)("div", {
            children: Ui.title
          }), (0, Ii.jsx)(Wi.e, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39373: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li
    });
    var ei = Ui(162),
      Ri = Ui(2659),
      Wi = Ui(4538),
      mi = Ui(4452);

    function li() {
      const {
        requestedGameNameWithVariation: ii,
        gameNameWithVariation: ui,
        lobbyName: Ui
      } = (0, Ri.j)("connectedGame"), li = (0, mi.d)(ii, Ui, !1), Gi = (0, Wi.o)("customVariationTitle") || (0, ei.r)(ui || ii || "");
      return null !== li && Gi ? `${li} ${Gi}` : li
    }
  },
  39501: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(80),
      Ri = Ui(22),
      Wi = Ui(1928);

    function mi(ii) {
      const [ui, Ui] = (0, ei.useState)((() => Ri.c.get("clientEscMenuOptions")[ii]));
      return (0, Wi.h)("appManagerUpdated|clientEscMenuOptions", (ui => {
        Ui(ui[ii])
      })), ui
    }
  },
  10562: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi
    });
    var ei = Ui(80),
      Ri = Ui(45);

    function Wi(ii, ui) {
      var Ui;
      const [Wi, mi] = (0, ei.useState)(null !== (Ui = Ri.i.getItem(ii)) && void 0 !== Ui ? Ui : ui);
      return [Wi, ui => {
        Ri.i.setItem(ii, ui), mi(ui)
      }]
    }
  },
  39376: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li
    });
    var ei = Ui(80),
      Ri = Ui(952);
    const Wi = 2e3,
      mi = 1e3;

    function li(ii) {
      let {
        idleOnly: ui = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Ui, li] = (0, ei.useState)(ii);
      return ii && !Ui && li(!0), (0, ei.useEffect)((() => {
        if (Ui) return;
        if (ui) return (0, Ri.c)() ? (0, Ri.f)((() => {
          li(!0)
        })) : void 0;
        let ii = !0;
        const ei = () => {
            ii && (ii = !1, li(!0))
          },
          Gi = "function" === typeof window.requestIdleCallback,
          Ii = Gi ? window.requestIdleCallback(ei, {
            timeout: Wi
          }) : void 0,
          vi = setTimeout(ei, Gi ? Wi : mi);
        return () => {
          ii = !1, clearTimeout(vi), void 0 !== Ii && window.cancelIdleCallback(Ii)
        }
      }), [Ui, ui]), Ui
    }
  },
  39508: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii, ui) {
      (0, ei.useLayoutEffect)((() => {
        if (!ui) return;
        const Ui = document.documentElement.classList;
        return Ui.add(ii), () => {
          Ui.remove(ii)
        }
      }), [ii, ui])
    }
  },
  39110: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(80);

    function Ri(ii) {
      let {
        attached: ui = !0,
        onWheel: Ui
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui, (0, ei.useEffect)((() => {
        if (!ui) return;
        const Ui = ii.current;

        function ei(ii) {
          var ui;
          null === (ui = Ri.current) || void 0 === ui || ui.call(Ri), Math.abs(ii.deltaY) <= Math.abs(ii.deltaX) || Ui.scrollWidth <= Ui.clientWidth || (ii.preventDefault(), Ui.scrollLeft += ii.deltaY)
        }
        return Ui.addEventListener("wheel", ei, {
          passive: !1
        }), () => {
          Ui.removeEventListener("wheel", ei)
        }
      }), [ii, ui])
    }
  },
  39346: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      g: () => Si
    });
    var ei = Ui(13250),
      Ri = Ui(31),
      Wi = Ui(1928),
      mi = Ui(39322),
      li = Ui(39332);
    const Gi = "bedwarsShopKey";
    let Ii = null;

    function vi(ii, ui) {
      const Ui = (0, li.A)(ii, (ii => (0, mi.i)(ui, ii, (0, ei.c)(ii, null))));
      JSON.stringify(Ui) !== JSON.stringify(Ii) && (Ii = Ui, Ri.h.dS(Gi, Ui, !0))
    }

    function Si() {
      return (0, Wi.i)(Gi, Ii)
    }
  },
  39332: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Vi,
      B: () => qi,
      D: () => Ti,
      F: () => Oi,
      J: () => di,
      b: () => Qi,
      c: () => Gi,
      d: () => Pi,
      f: () => gi,
      i: () => Di,
      l: () => ti,
      n: () => Si,
      q: () => Ii,
      s: () => vi,
      v: () => ki,
      w: () => zi
    });
    var ei = Ui(39341),
      Ri = Ui(39322),
      Wi = Ui(1390);
    const mi = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      li = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Gi(ii, ui) {
      return (0, Wi.v)(ii, ui) ? "upright" : (0, Wi.m)(ii, ui) ? "phone" : "wide"
    }

    function Ii(ii) {
      return null === ii || "recycle" === ii
    }

    function vi(ii) {
      return "done" === ii || "lost" === ii
    }

    function Si(ii) {
      return Object.keys(ii).some((ui => !!ii[ui].bedwars))
    }

    function Pi(ii) {
      const ui = [],
        Ui = [];
      for (const ei of (0, Ri.o)(ii)) {
        const Ri = ii[ei].bedwars;
        Ri ? ui.push({
          categoryKey: ei,
          tab: Ri.tab
        }) : Ui.push({
          categoryKey: ei,
          tab: null
        })
      }
      return [...ui, ...Ui]
    }

    function Di(ii) {
      return Pi(ii).map((ii => {
        let {
          categoryKey: ui
        } = ii;
        return ui
      }))
    }

    function Zi(ii, ui) {
      var Ui, ei;
      return null !== (Ui = null === (ei = Pi(ii).find((ii => {
        let {
          tab: Ui
        } = ii;
        return ui(Ui)
      }))) || void 0 === ei ? void 0 : ei.categoryKey) && void 0 !== Ui ? Ui : null
    }

    function Xi(ii) {
      for (const Ui in ii) {
        var ui;
        const ei = null === (ui = ii[Ui].bedwars) || void 0 === ui ? void 0 : ui.grid;
        if (ei) return ei
      }
      return null
    }

    function Qi(ii, ui) {
      const Ui = Xi(ii);
      return Ui ? "upright" === ui ? {
        ...li,
        columns: Ui.uprightColumns,
        fullTiles: !0
      } : "phone" === ui ? {
        columns: Ui.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...mi,
        columns: Ui.columns
      } : "upright" === ui ? li : mi
    }

    function zi(ii, ui) {
      return Xi(ii) ? ui.maxRows : Math.min(ui.maxRows, function(ii, ui) {
        let {
          columns: Ui
        } = ui, ei = 1;
        for (const {
            categoryKey: Ri,
            tab: Wi
          }
          of Pi(ii)) Ii(Wi) || (ei = Math.max(ei, si(ii[Ri].items, Ui)));
        return ei
      }(ii, ui))
    }

    function Yi(ii, ui, Ui) {
      const ei = new Map;
      for (const {
          categoryKey: Ri,
          tab: Wi
        }
        of Pi(ii)) {
        if (Ii(Wi)) continue;
        const mi = ii[Ri].items,
          li = Math.max(1, si(mi, ui.columns, Oi(ii, Ri, Ui))),
          Gi = ti(mi) ? li : 0;
        ei.set(`${li}:${Gi}`, {
          rows: li,
          chipRows: Gi
        })
      }
      return [...ei.values()]
    }

    function di(ii, ui, Ui) {
      return `max(${[{rows:zi(ii,ui),chipRows:0},...Yi(ii,ui,Ui)].map((ii=>{let{rows:ui,chipRows:Ui}=ii;return`
      $ {
        ui
      }*
      var (--bwTileH) + $ {
        Ui
      }*
      var (--bwChipH) + $ {
        ui - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function si(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const ei = null !== Ui && void 0 !== Ui ? Ui : Math.ceil(qi(ii).length / ui);
      return gi(ii).length > 0 ? ei + 1 : ei
    }

    function Oi(ii, ui, Ui) {
      var ei;
      const Ri = Xi(ii);
      return "upright" === Ui && Ri && null !== (ei = ii[ui].bedwars) && void 0 !== ei && ei.transposeUpright ? Ri.columns : null
    }

    function ti(ii) {
      return Object.values(ii).some((ii => {
        var ui;
        return void 0 !== (null === (ui = ii.bedwars) || void 0 === ui ? void 0 : ui.chipIn)
      }))
    }

    function Ti(ii, ui) {
      const Ui = ii.bedwars;
      return null !== Ui && void 0 !== Ui && Ui.lost ? "lost" : !1 === ii.canBuy || null !== Ui && void 0 !== Ui && Ui.tiers && Ui.tiers.owned >= Ui.tiers.total ? "done" : ui ? "buy" : "short"
    }

    function qi(ii) {
      return (0, Ri.o)(ii).filter((ui => {
        var Ui;
        return !(null !== (Ui = ii[ui].bedwars) && void 0 !== Ui && Ui.board)
      }))
    }

    function gi(ii) {
      const ui = [];
      for (const Ri of ei.g)
        for (const ei in ii) {
          var Ui;
          (null === (Ui = ii[ei].bedwars) || void 0 === Ui ? void 0 : Ui.board) === Ri && ui.push({
            stat: Ri,
            itemKey: ei
          })
        }
      return ui
    }
    const ri = ["quickBuy", "luckyBlocks"];

    function ki(ii) {
      return null !== ii && ri.includes(ii)
    }

    function ji(ii) {
      var ui;
      return null !== (ui = Zi(ii, ki)) && void 0 !== ui ? ui : Zi(ii, (ii => "upgrades" === ii))
    }

    function ni(ii, ui) {
      const Ui = Zi(ii, ki);
      return null !== Ui && Object.values(ii[Ui].items).some(ui)
    }

    function Vi(ii, ui) {
      return Si(ii) ? {
        opens: ji(ii),
        goldDot: ni(ii, ui)
      } : null
    }
  },
  39246: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => zi
    });
    Ui(39252);
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(39244);

    function li(ii, ui) {
      return Math.max(1, Math.round(ii * ui))
    }

    function Gi(ii, ui) {
      const Ui = ui * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        ei = function(ii, ui) {
          if (ii.lines) return li(ii.lineThickness, ui) % 2;
          if (ii.dot) return li(ii.dotSize, ui) % 2;
          return Ii(ii, ui) % 2
        }(ii, ui),
        Ri = vi(ii.lineThickness * Ui, ei),
        Wi = li(ii.lineLength, Ui),
        mi = Math.round(ii.gap * Ui),
        Gi = ii.outline > 0 ? li(ii.outline, Ui) : 0,
        Pi = [];
      if (ii.lines && (Pi.push({
          x: Ri + mi,
          y: 0,
          w: Wi,
          h: Ri,
          arm: "right"
        }), Pi.push({
          x: -mi - Wi,
          y: 0,
          w: Wi,
          h: Ri,
          arm: "left"
        }), Pi.push({
          x: 0,
          y: Ri + mi,
          w: Ri,
          h: Wi,
          arm: "down"
        }), ii.tStyle || Pi.push({
          x: 0,
          y: -mi - Wi,
          w: Ri,
          h: Wi,
          arm: "up"
        }), 0 === mi && Pi.push({
          x: 0,
          y: 0,
          w: Ri,
          h: Ri
        })), ii.dot) {
        const ui = vi(ii.dotSize * Ui, ei),
          Wi = ii.lines && 0 === mi && ii.dotSize > ii.lineThickness ? Math.max(ui, Ri + 2) : ui,
          li = (Ri - Wi) / 2;
        Pi.push({
          x: li,
          y: li,
          w: Wi,
          h: Wi
        })
      }
      const Di = Pi.map((ii => ({
        ...ii,
        x: ii.x - Gi,
        y: ii.y - Gi,
        w: ii.w + 2 * Gi,
        h: ii.h + 2 * Gi
      })));
      let Zi = null,
        Xi = null;
      if (ii.circle) {
        const ui = li(ii.circleThickness, Ui),
          Wi = function(ii, ui) {
            return ii + (ii % 2 === ui ? 0 : 1)
          }(Ii(ii, Ui), ei),
          mi = (Ri - Wi) / 2;
        Zi = Si(mi, Wi, ui), Gi > 0 && (Xi = Si(mi - Gi, Wi + 2 * Gi, ui + 2 * Gi))
      }
      return {
        cell: Ri,
        fills: Pi,
        outlines: Gi > 0 ? Di : [],
        ring: Zi,
        ringOutline: Xi
      }
    }

    function Ii(ii, ui) {
      return Math.round(ii.circleRadius * ui * 2 + li(ii.circleThickness, ui))
    }

    function vi(ii, ui) {
      return Math.max(2 - ui, 2 * Math.round((ii - ui) / 2) + ui)
    }

    function Si(ii, ui, Ui) {
      const ei = 2 * Ui >= ui - 1;
      return {
        x: ii,
        y: ii,
        size: ui,
        border: Math.min(Ui, Math.floor(ui / 2)),
        filled: ei
      }
    }
    var Pi = Ui(1366);
    const Di = 1.4,
      Zi = .999,
      Xi = .001;

    function Qi(ii) {
      return String(ii ? Zi : Xi)
    }

    function zi(ii) {
      return "classic" === ii.settings.style ? (0, Pi.jsx)(si, {
        ...ii
      }) : (0, Pi.jsx)(ki, {
        ...ii
      })
    }
    const Yi = .125;

    function di(ii, ui) {
      const Ui = {};
      if (ii.color !== mi.g.color && (Ui.color = (0, mi.m)(ii.color)), ii.opacity !== mi.g.opacity && (Ui.opacity = ii.opacity / 100), ii.outline !== mi.g.outline || ii.outlineColor !== mi.g.outlineColor) {
        const ui = ii.outline,
          ei = (0, mi.m)(ii.outlineColor);
        Ui.textShadow = ui > 0 ? `-${ui}px 0 ${ei}, 0 ${ui}px ${ei}, ${ui}px 0 ${ei}, 0 -${ui}px ${ei}` : "none"
      }
      if (ii.size !== mi.g.size) {
        const ei = ii.size / 100;
        Ui.fontSize = ui ? `calc(max(1.3rem, 18px) * ${ei})` : `calc(1.3rem * ${ei})`, Ui.marginTop = `-${Yi}em`, Ui.transformOrigin = `50% calc(50% + ${Yi}em)`
      }
      return Ui
    }

    function si(ii) {
      let {
        settings: ui,
        touch: Ui,
        inPreview: ei,
        inEditor: mi,
        pressed: li = !1,
        pressRef: Gi
      } = ii;
      const Ii = (0, Wi.useRef)(null),
        vi = (0, Wi.useRef)(null),
        Si = void 0 !== Gi && ui.growOnClick;
      (0, Wi.useLayoutEffect)((() => {
        if (Gi && Si) return Gi.current = ii => {
          Ii.current && vi.current && (Ii.current.style.opacity = Qi(!ii), vi.current.style.opacity = Qi(ii))
        }, () => {
          Gi.current = null
        }
      }), [Gi, Si]);
      const Zi = ii => (0, Pi.jsx)("div", {
        className: Ri()("Crosshair", {
          Touch: Ui,
          CrosshairInPreview: ei,
          CrosshairInEditor: mi || ei
        }),
        style: {
          transform: ii ? `scale(${Di})` : "scale(1)",
          ...di(ui, Ui)
        },
        children: "+"
      });
      return Si ? (0, Pi.jsxs)(Pi.Fragment, {
        children: [(0, Pi.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Ii,
          style: {
            opacity: Qi(!li)
          },
          children: Zi(!1)
        }), (0, Pi.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: vi,
          style: {
            opacity: Qi(li)
          },
          children: Zi(!0)
        })]
      }) : Zi(li && ui.growOnClick)
    }

    function Oi(ii, ui) {
      return ii / ui + "px"
    }

    function ti(ii, ui, Ui, ei) {
      return {
        ...gi(ii, ui, Ui),
        width: Oi(ii.w, Ui),
        height: Oi(ii.h, Ui),
        background: ei
      }
    }

    function Ti(ii, ui, Ui) {
      return {
        left: Oi(ii.x, ui),
        top: Oi(ii.y, ui),
        width: Oi(ii.size, ui),
        height: Oi(ii.size, ui),
        borderWidth: Oi(ii.border, ui),
        borderColor: Ui,
        background: ii.filled ? Ui : void 0
      }
    }
    const qi = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function gi(ii, ui, Ui) {
      const [ei, Ri] = ii.arm ? qi[ii.arm] : [0, 0], Wi = Math.round(ui * Ui);
      return {
        left: Oi(ii.x + ei * Wi, Ui),
        top: Oi(ii.y + Ri * Wi, Ui)
      }
    }

    function ri(ii) {
      return ii.arm ? {
        "data-arm": ii.arm,
        "data-x": ii.x,
        "data-y": ii.y
      } : {}
    }

    function ki(ii) {
      let {
        settings: ui,
        inPreview: Ui,
        inEditor: ei,
        pressed: li = !1,
        spread: Ii,
        spreadRef: vi
      } = ii;
      const Si = (0, Wi.useRef)(null),
        {
          box: Zi,
          dpr: Xi
        } = function(ii) {
          const [ui, Ui] = (0, Wi.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Wi.useLayoutEffect)((() => {
            const ui = ii.current;
            if (!ui) return;
            const ei = () => {
              const ii = ui.getBoundingClientRect(),
                ei = window.devicePixelRatio || 1;
              Ui((ui => ui.dpr === ei && ui.box.left === ii.left && ui.box.top === ii.top && ui.box.width === ii.width && ui.box.height === ii.height ? ui : {
                box: {
                  left: ii.left,
                  top: ii.top,
                  width: ii.width,
                  height: ii.height
                },
                dpr: ei
              }))
            };
            ei();
            const Ri = new ResizeObserver(ei);
            return Ri.observe(ui), window.addEventListener("resize", ei), window.addEventListener("scroll", ei, !0), () => {
              Ri.disconnect(), window.removeEventListener("resize", ei), window.removeEventListener("scroll", ei, !0)
            }
          }), [ii]), ui
        }(Si),
        Qi = (0, Wi.useRef)(Xi);
      Qi.current = Xi;
      const zi = Gi(ui, Xi, li && ui.growOnClick ? Di : 1),
        Yi = function(ii, ui, Ui) {
          const ei = Math.round((ii.left + ii.width / 2) * Ui - ui / 2),
            Ri = Math.round((ii.top + ii.height / 2) * Ui - ui / 2);
          return {
            x: ei / Ui - ii.left,
            y: Ri / Ui - ii.top
          }
        }(Zi, zi.cell, Xi),
        di = (0, mi.m)(ui.color),
        si = (0, mi.m)(ui.outlineColor),
        Oi = (0, Wi.useRef)(0);
      (0, Wi.useLayoutEffect)((() => {
        if (vi) return vi.current = ii => {
          var ui;
          Oi.current = ii, null === (ui = Si.current) || void 0 === ui || ui.querySelectorAll("[data-arm]").forEach((ui => {
            Object.assign(ui.style, gi(function(ii) {
              return {
                x: Number(ii.dataset.x),
                y: Number(ii.dataset.y),
                arm: ii.dataset.arm
              }
            }(ui), ii, Qi.current))
          }))
        }, () => {
          vi.current = null
        }
      }), [vi]);
      const qi = null !== Ii && void 0 !== Ii ? Ii : Oi.current;
      return (0, Pi.jsx)("div", {
        ref: Si,
        className: Ri()("CrosshairShapes", {
          CrosshairInPreview: Ui,
          CrosshairInEditor: ei || Ui,
          CrosshairSpreads: void 0 !== vi
        }),
        children: (0, Pi.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Yi.x,
            top: Yi.y,
            opacity: ui.opacity / 100
          },
          children: (0, Pi.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [zi.ringOutline && (0, Pi.jsx)("div", {
              className: "CrosshairRing",
              style: Ti(zi.ringOutline, Xi, si)
            }), zi.outlines.map(((ii, ui) => (0, Pi.jsx)("div", {
              className: "CrosshairPart",
              ...ri(ii),
              style: ti(ii, qi, Xi, si)
            }, `o${ui}`))), zi.ring && (0, Pi.jsx)("div", {
              className: "CrosshairRing",
              style: Ti(zi.ring, Xi, di)
            }), zi.fills.map(((ii, ui) => (0, Pi.jsx)("div", {
              className: "CrosshairPart",
              ...ri(ii),
              style: ti(ii, qi, Xi, di)
            }, `f${ui}`)))]
          })
        })
      })
    }
  },
  39258: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      e: () => Qi,
      g: () => Xi
    });
    var ei = Ui(39244);
    const Ri = "XH1-",
      Wi = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      mi = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      li = ["color", "outlineColor"],
      Gi = 1 + 3 * li.length + mi.length + 1,
      Ii = Math.ceil(8 * Gi / Math.log2(62)),
      vi = Ri.length + Ii;

    function Si(ii) {
      let ui = 90;
      for (const Ui of ii) ui = 31 * ui + Ui & 255;
      return ui
    }
    const Pi = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Di = BigInt(Pi.length);

    function Zi(ii, ui) {
      let Ui = 0n;
      for (const Ri of ii) {
        const ii = Pi.indexOf(Ri);
        if (ii < 0) return null;
        Ui = Ui * Di + BigInt(ii)
      }
      if (Ui >> BigInt(8 * ui) !== 0n) return null;
      const ei = [];
      for (let Ri = 0; Ri < ui; Ri++) ei.unshift(Number(0xffn & Ui)), Ui >>= 8n;
      return ei
    }

    function Xi(ii) {
      let ui = "shapes" === ii.style ? 1 : 0;
      Wi.forEach(((Ui, ei) => {
        ii[Ui] && (ui |= 1 << ei + 1)
      }));
      const Ui = [ui];
      for (const Ri of li) {
        const ui = (0, ei.i)(Ri, ii[Ri]);
        Ui.push(ui >> 16 & 255, ui >> 8 & 255, 255 & ui)
      }
      for (const Ri of mi) {
        const {
          min: ui,
          step: Wi
        } = ei.d[Ri];
        Ui.push(Math.round(((0, ei.i)(Ri, ii[Ri]) - ui) / Wi))
      }
      return Ui.push(Si(Ui)), Ri + function(ii, ui) {
        let Ui = 0n;
        for (const Ri of ii) Ui = Ui << 8n | BigInt(Ri);
        let ei = "";
        for (let Ri = 0; Ri < ui; Ri++) ei = Pi[Number(Ui % Di)] + ei, Ui /= Di;
        return ei
      }(Ui, Ii)
    }

    function Qi(ii) {
      for (const ui of ii.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Ii}})`, "gi"))) {
        const ii = zi(Zi(ui[1], Gi));
        if (ii) return ii
      }
      return null
    }

    function zi(ii) {
      if (!ii || ii.length !== Gi || Si(ii.slice(0, -1)) !== ii[ii.length - 1]) return null;
      const ui = ii[0],
        Ui = {
          ...ei.g,
          style: 1 & ui ? "shapes" : "classic"
        };
      Wi.forEach(((ii, ei) => {
        Ui[ii] = 0 !== (ui & 1 << ei + 1)
      }));
      let Ri = 1;
      for (const ei of li) Ui[ei] = ii[Ri] << 16 | ii[Ri + 1] << 8 | ii[Ri + 2], Ri += 3;
      for (const Wi of mi) {
        const {
          min: ui,
          step: mi
        } = ei.d[Wi];
        Ui[Wi] = (0, ei.i)(Wi, ui + ii[Ri] * mi), Ri++
      }
      return Ui
    }
  },
  39244: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      g: () => Ri,
      i: () => Wi,
      m: () => Ii,
      q: () => Gi,
      s: () => vi,
      u: () => li,
      v: () => mi
    });
    const ei = {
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
      Ri = Object.freeze({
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

    function Wi(ii, ui) {
      var Ui;
      const {
        min: Wi,
        max: mi,
        step: li
      } = ei[ii];
      if (!Number.isFinite(ui)) return Ri[ii];
      const Gi = (null !== (Ui = String(li).split(".")[1]) && void 0 !== Ui ? Ui : "").length,
        Ii = Number((Math.round(ui / li) * li).toFixed(Gi));
      return Math.min(mi, Math.max(Wi, Ii))
    }

    function mi(ii, ui, Ui) {
      const ei = "number" === typeof Ui ? Wi(ui, Ui) : Ui;
      return {
        ...ii,
        [ui]: ei
      }
    }

    function li(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Ri).every((ei => Ui.includes(ei) || ii[ei] === ui[ei]))
    }

    function Gi(ii) {
      return li(ii, Ri)
    }

    function Ii(ii) {
      return `#${ii.toString(16).padStart(6,"0")}`
    }

    function vi(ii) {
      const ui = /^#?([0-9a-f]{6})$/i.exec(ii.trim());
      return ui ? parseInt(ui[1], 16) : null
    }
  },
  39267: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      f: () => Si,
      h: () => Pi,
      k: () => Di
    });
    var ei = Ui(80),
      Ri = Ui(45),
      Wi = Ui(39258),
      mi = Ui(39244);
    const li = "crosshairCode";
    let Gi = null;
    const Ii = new Set;

    function vi() {
      if (null === Gi) {
        var ii;
        const ui = Ri.i.getItem(li);
        Gi = null !== (ii = "string" === typeof ui ? (0, Wi.e)(ui) : null) && void 0 !== ii ? ii : mi.g
      }
      return Gi
    }

    function Si(ii) {
      Gi = ii, (0, mi.q)(ii) ? Ri.i.removeItem(li) : Ri.i.setItem(li, (0, Wi.g)(ii));
      for (const ui of Ii) ui()
    }

    function Pi(ii) {
      return Ii.add(ii), () => {
        Ii.delete(ii)
      }
    }

    function Di() {
      const [ii, ui] = (0, ei.useState)(vi);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          ui(vi())
        };
        return ii(), Pi(ii)
      }), []), ii
    }
  },
  39201: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return ui || "hotbar" !== ii
    }

    function Ri(ii, ui) {
      const Ui = ii.hudInfoPosition;
      return null !== Ui && ei(Ui, ui) ? Ui : "bottomLeft"
    }
    Ui.d(ui, {
      b: () => ei,
      c: () => Ri
    })
  },
  39089: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => li,
      h: () => Wi,
      l: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(96);
    const Wi = (0, ei.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      mi = (0, ei.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function li(ii) {
      let {
        children: ui
      } = ii;
      const Ui = (0, ei.useContext)(Wi).page;
      return null === Ui ? null : (0, Ri.createPortal)(ui, Ui)
    }

    function Gi(ii) {
      const ui = (0, ei.useContext)(mi);
      (0, ei.useLayoutEffect)((() => {
        if (ii) return ui((ii => ii + 1)), () => {
          ui((ii => ii - 1))
        }
      }), [ii, ui])
    }
  },
  39107: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi
    });
    var ei = Ui(1845),
      Ri = Ui(1366);

    function Wi(ii) {
      let {
        icon: ui
      } = ii;
      return "string" === typeof ui ? (0, Ri.jsx)(ei.e, {
        name: ui
      }) : (0, Ri.jsx)(ui, {})
    }
  },
  10719: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      f: () => Si
    });
    var ei = Ui(80);
    const Ri = "data-tab-swipe-ignore",
      Wi = {
        [Ri]: ""
      },
      mi = 60,
      li = 2.5,
      Gi = 700,
      Ii = 24,
      vi = `input, textarea, select, [contenteditable], [${Ri}]`;

    function Si(ii, ui, Ui) {
      const Ri = (0, ei.useRef)(Ui);
      Ri.current = Ui, (0, ei.useEffect)((() => {
        const Ui = ii.current;
        if (!ui || null === Ui) return;
        let ei = null;
        const Wi = ii => {
            ei = null;
            const ui = ii.touches[0];
            1 !== ii.touches.length || !(ii.target instanceof Element) || ui.clientX < Ii || ui.clientX > window.innerWidth - Ii || null !== ii.target.closest(vi) || (ei = {
              x: ui.clientX,
              y: ui.clientY,
              time: ii.timeStamp,
              target: ii.target
            })
          },
          Si = ii => {
            const ui = ei;
            if (ei = null, null === ui || ii.touches.length > 0 || ii.timeStamp - ui.time > Gi) return;
            const Wi = ii.changedTouches[0],
              Ii = Wi.clientX - ui.x,
              vi = Wi.clientY - ui.y;
            Math.abs(Ii) >= mi && Math.abs(Ii) >= li * Math.abs(vi) && ! function(ii, ui) {
              for (let Ui = ii; null !== Ui && Ui !== ui; Ui = Ui.parentElement)
                if (Ui.scrollWidth > Ui.clientWidth + 1) {
                  const ii = getComputedStyle(Ui).overflowX;
                  if ("auto" === ii || "scroll" === ii) return !0
                } return !1
            }(ui.target, Ui) && Ri.current(Ii < 0 ? 1 : -1)
          },
          Pi = () => {
            ei = null
          };
        return Ui.addEventListener("touchstart", Wi, {
          passive: !0
        }), Ui.addEventListener("touchend", Si, {
          passive: !0
        }), Ui.addEventListener("touchcancel", Pi, {
          passive: !0
        }), () => {
          Ui.removeEventListener("touchstart", Wi), Ui.removeEventListener("touchend", Si), Ui.removeEventListener("touchcancel", Pi)
        }
      }), [ii, ui])
    }
  },
  39190: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      g: () => ei
    });
    const ei = "image/jpeg",
      Ri = "jpg"
  },
  39196: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      e: () => Ii,
      h: () => vi
    });
    var ei = Ui(2319),
      Ri = Ui(6521),
      Wi = Ui(121),
      mi = Ui(2373),
      li = Ui(39190);

    function Gi() {
      return !(0, Wi.isMobileApp)() || ei.appBridge.supports("photos")
    }
    async function Ii(ii) {
      var ui, Ui;
      if ((0, Wi.isMobileApp)()) {
        const {
          saved: ui
        } = await ei.appBridge.request("photos.save", {
          data: await (0, Ri.f)(ii),
          mimeType: li.g
        });
        return ui ? "saved" : "denied"
      }
      return (0, Wi.isIOS)() && null !== (ui = (Ui = navigator).canShare) && void 0 !== ui && ui.call(Ui, {
        files: [ii]
      }) ? vi(ii) : ((0, mi.c)(ii, ii.name), "saved")
    }
    async function vi(ii) {
      try {
        return await navigator.share({
          files: [ii]
        }), "shared"
      } catch (ui) {
        if (ui instanceof DOMException && "AbortError" === ui.name) return "YU";
        if (ui instanceof DOMException && "NotAllowedError" === ui.name) return "needsTap";
        throw ui
      }
    }
  },
  39186: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Zi,
      e: () => Xi,
      h: () => Qi,
      l: () => zi
    });
    var ei = Ui(22),
      Ri = Ui(39134),
      Wi = Ui(2190),
      mi = Ui(13329);
    const li = 64,
      Gi = 8;
    async function Ii(ii) {
      try {
        const ui = await createImageBitmap(ii, {
          resizeWidth: li,
          resizeHeight: li,
          resizeQuality: "high"
        });
        try {
          const ii = document.createElement("canvas");
          ii.width = li, ii.height = li;
          const Ui = ii.getContext("2d", {
            willReadFrequently: !0
          });
          return Ui.drawImage(ui, 0, 0, li, li),
            function(ii) {
              for (let ui = 0; ui < ii.length; ui += 4)
                if (ii[ui] > Gi || ii[ui + 1] > Gi || ii[ui + 2] > Gi) return !1;
              return !0
            }(Ui.getImageData(0, 0, li, li).data)
        } finally {
          ui.close()
        }
      } catch (ui) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", ui), !1
      }
    }
    var vi = Ui(39190);
    const Si = 8294400,
      Pi = .92,
      Di = 3;
    class Zi extends Error {
      constructor(ii) {
        super(`The photo came out blank ${ii} times`), this.name = "BlankPhotoError"
      }
    }

    function Xi() {
      (0, Wi.e)(), ei.c.set({
        screenshotMode: !0
      })
    }

    function Qi() {
      ei.c.set({
        screenshotMode: !1
      })
    }
    async function zi() {
      const ii = performance.now(),
        ui = await async function(ii, ui) {
          let Ui = 0;
          for (; Ui < Di;) {
            let Ri;
            try {
              Ri = await ii()
            } catch (ei) {
              if (0 === Ui) throw ei;
              return {
                outcome: "failed",
                error: ei,
                blanks: Ui
              }
            }
            if (!await ui(Ri)) return {
              outcome: "saved",
              blob: Ri,
              blanks: Ui
            };
            Ui++
          }
          return {
            outcome: "refused",
            blanks: Ui
          }
        }((async () => {
          const {
            width: ii,
            height: ui,
            scale: Ui
          } = function(ii, ui, Ui) {
            const ei = Math.max(1, ii),
              Ri = Math.max(1, ui),
              Wi = Math.min(Math.max(1, Ui), Math.sqrt(Si / (ei * Ri)));
            return {
              width: Math.round(ei * Wi),
              height: Math.round(Ri * Wi),
              scale: Wi
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Ri.devTools.capturePhoto(ii, ui, {
            scale: Ui,
            type: vi.g,
            quality: Pi
          })).blob
        }), Ii);
      if (ui.blanks > 0) {
        const ei = (0, mi.d)();
        Ui.e(353).then((() => Ui(44543))).then((Ui => {
          let {
            reportBlankPhoto: Ri
          } = Ui;
          Ri(ui.blanks, ui.outcome, ii, ei)
        })).catch((ii => {
          console.warn("Screenshot mode: couldn't report a blank photo", ii)
        }))
      }
      switch (ui.outcome) {
        case "saved":
          return new File([ui.blob], function(ii) {
            const ui = ii => String(ii).padStart(2, "0"),
              Ui = `${ii.getFullYear()}${ui(ii.getMonth()+1)}${ui(ii.getDate())}`,
              ei = `${ui(ii.getHours())}${ui(ii.getMinutes())}${ui(ii.getSeconds())}`;
            return `bloxd-${Ui}-${ei}.${vi.e}`
          }(new Date), {
            type: vi.g
          });
        case "refused":
          throw new Zi(ui.blanks);
        case "failed":
          throw ui.error
      }
    }
  },
  39322: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Wi,
      l: () => Ri,
      n: () => Gi,
      o: () => mi
    });
    var ei = Ui(458);

    function Ri(ii, ui) {
      return !(0, ei.C)(ui) && !(0, ei.C)(ii) && ui in ii
    }

    function Wi(ii, ui, Ui) {
      var Ri, Wi;
      return (isNaN(Ui) || (0, ei.C)(ui.currency) || !(0, ei.C)(ii) && ui.currency in ii && Ui <= ii[ui.currency].amount) && (null === (Ri = ui.canBuy) || void 0 === Ri || Ri) && !(null !== (Wi = ui.hidden) && void 0 !== Wi && Wi)
    }

    function mi(ii) {
      return ii ? Object.keys(ii).sort(((ui, Ui) => {
        var ei, Ri, Wi, mi;
        const li = (null !== (ei = null === (Ri = ii[Ui]) || void 0 === Ri ? void 0 : Ri.sortPriority) && void 0 !== ei ? ei : 0) - (null !== (Wi = null === (mi = ii[ui]) || void 0 === mi ? void 0 : mi.sortPriority) && void 0 !== Wi ? Wi : 0);
        return 0 !== li ? li : ui.localeCompare(Ui)
      })) : []
    }
    const li = 3e3,
      Gi = "openShopOnCategory"
  },
  39181: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si,
      g: () => Pi,
      i: () => vi,
      l: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(5934),
      Wi = Ui(22),
      mi = Ui(2616),
      li = Ui(1755),
      Gi = Ui(1796),
      Ii = Ui(1928);

    function vi() {
      const [ii, ui] = (0, ei.useState)(li.v);
      return (0, ei.useEffect)((() => {
        const ii = () => {
          ui((0, li.v)())
        };
        return ii(), (0, Gi.g)(ii)
      }), []), ii
    }

    function Si() {
      return null === (0, li.v)() && Wi.c.get("clientEscMenuOptions").showChat
    }

    function Pi() {
      return (0, Wi.j)(["clientEscMenuOptions"]), vi(), Si()
    }

    function Di(ii) {
      mi.gameBridge.send("setServerCookie", {
        key: Ri.e,
        value: String(ii)
      })
    }

    function Zi() {
      const ii = !Pi();
      (0, ei.useEffect)((() => {
        Di(ii)
      }), [ii]), (0, Ii.h)("gameConnectionResumed", (() => {
        Di(ii)
      }))
    }
  },
  39503: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      f: () => li
    });
    var ei = Ui(80),
      Ri = Ui(7877),
      Wi = Ui(121),
      mi = Ui(2659);

    function li(ii, ui, Ui, mi) {
      (0, ei.useEffect)((() => {
        var ei;
        const li = (0, Ri.b)();
        if (!ui || null === li || (0, Wi.isMobileApp)()) return;
        const Gi = null === (ei = ii.current) || void 0 === ei ? void 0 : ei.querySelector(Ui);
        return Gi ? li(Gi, mi) : void 0
      }), [ii, ui, Ui, mi])
    }

    function Gi(ii) {
      const ui = (0, ei.useRef)(null);
      return li(ui, ii, ".InvenBody", (0, mi.i)("inventory", (ii => null !== ii.chest)) ? "chest" : "inventory"), ui
    }
  },
  13130: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => ei
    });
    const ei = "controllerOpenKeyboard",
      Ri = "controllerKeyboardVisible"
  },
  13265: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => zi,
      e: () => Oi,
      i: () => si,
      l: () => di,
      m: () => ti,
      n: () => Ti
    });
    var ei = Ui(171),
      Ri = Ui(80),
      Wi = Ui(1928),
      mi = Ui(1470),
      li = Ui(31),
      Gi = Ui(45),
      Ii = Ui(13258);
    const vi = "quickChatPhrases",
      Si = "quickChatCustomPhrasesChanged",
      Pi = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Di = ii => {
        if ("string" !== typeof ii) return null;
        const ui = ii.trim().slice(0, ei.Pc).trim();
        return "" === ui || ui.startsWith("/") ? null : ui
      },
      Zi = ii => {
        const ui = {};
        if (!Array.isArray(ii)) return ui;
        for (const Ui of ii) {
          if (!Array.isArray(Ui)) continue;
          const ii = Ii.g.find((ii => Pi[ii] === Ui[0])),
            ei = Di(Ui[1]);
          void 0 !== ii && null !== ei && (ui[ii] = ei)
        }
        return ui
      };
    let Xi = Zi(Gi.i.getItem(vi));
    const Qi = () => {
      Xi = Zi(Gi.i.getItem(vi))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ii => {
      ii.key !== Gi.i.userKeyToStorageKey(vi) && null !== ii.key || (Qi(), li.h.dS(Si, Xi))
    }));
    const zi = () => Xi,
      Yi = ii => {
        Xi = ii;
        const ui = (ii => Ii.g.flatMap((ui => {
          const Ui = ii[ui];
          return void 0 === Ui ? [] : [
            [Pi[ui], Ui]
          ]
        })))(ii);
        0 === ui.length ? Gi.i.removeItem(vi) : Gi.i.setItem(vi, ui), li.h.dS(Si, ii)
      },
      di = (ii, ui, Ui) => {
        const ei = Di(ui),
          Ri = {
            ...Xi
          };
        null === ei || ei === Ui ? delete Ri[ii] : Ri[ii] = ei, Ri[ii] !== Xi[ii] && Yi(Ri)
      },
      si = ii => {
        if (void 0 !== Xi[ii]) {
          const ui = {
            ...Xi
          };
          delete ui[ii], Yi(ui)
        }
      },
      Oi = () => {
        Object.keys(Xi).length > 0 && Yi({})
      },
      ti = () => (0, Wi.i)(Si, Xi),
      Ti = () => {
        const {
          t: ii
        } = (0, mi.H)(), ui = ti();
        return (0, Ri.useMemo)((() => Ii.g.map((Ui => {
          var ei;
          return null !== (ei = ui[Ui]) && void 0 !== ei ? ei : ii(Ui)
        }))), [ii, ui])
      }
  },
  13258: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      g: () => ei,
      j: () => Ri
    });
    const ei = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Ri = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ii) {
          return !(ii - this.lastSendMs < 2e3) && (this.lastSendMs = ii, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Wi = (ii, ui, Ui) => {
        if (!ii.startsWith("/")) return [];
        const ei = [];
        for (let Ri = ui.length - 1; Ri >= 0 && ei.length < Ui; Ri--) {
          const Ui = ui[Ri].trim();
          Ui.startsWith(ii) && Ui !== ii && !ei.includes(Ui) && ei.push(Ui)
        }
        return ei
      }
  },
  13363: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi
    });
    var ei = Ui(22),
      Ri = Ui(3043),
      Wi = Ui(1803),
      mi = Ui(1859),
      li = Ui(6975);
    const Gi = async () => {
      if ((0, mi.l)()) {
        if (!0 !== await Wi.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== ei.c.get("gameState")) return
      }
      const ii = await (0, li.b)();
      "stay" !== ii && "inGame" === ei.c.get("gameState") && ("save" === ii && (0, li.g)(), (0, Ri.e)())
    }
  },
  7877: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      d: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi() {
      return ei
    }
  },
  39140: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = new Set(["chunkBorders"])
  },
  39134: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      coreDevTools: () => Ri,
      devTools: () => Wi
    });
    var ei = Ui(1609);
    const Ri = {
      tools: Ui(39140).e,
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
    const Wi = new class {
      constructor() {
        this.host = Ri
      }
      setHost(ii) {
        this.host = null !== ii && void 0 !== ii ? ii : Ri
      }
      supports(ii) {
        return this.host.tools.has(ii)
      }
      downloadScene(ii, ui) {
        return this.host.downloadScene(ii, ui)
      }
      setAmbientLightIntensity(ii) {
        return this.host.setAmbientLightIntensity(ii)
      }
      capturePhoto(ii, ui, Ui) {
        return this.host.capturePhoto(ii, ui, Ui)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, ei.eb)((() => {
      Wi.setHost(Ri)
    }))
  },
  39391: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ii
    });
    var ei = Ui(2067),
      Ri = Ui(4785);

    function Wi(ii) {
      var ui;
      return {
        ...Ri.e.store,
        yaw: Ri.e.store.yaw + (null !== (ui = ei.b[ii].previewYaw) && void 0 !== ui ? ui : 0)
      }
    }

    function mi(ii, ui) {
      ii instanceof Promise ? ii.then(ui).catch((ii => {
        console.error("Couldn't open the preview", ii)
      })) : ui(ii)
    }
    class li {
      constructor(ii) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, mi(ii, (ii => {
          this.closed ? ii.close() : (this.opened = ii, null !== this.size && ii.resize(this.size.width, this.size.height), null !== this.view && ii.show(this.view))
        }))
      }
      show(ii) {
        var ui;
        this.view = ii, null === (ui = this.opened) || void 0 === ui || ui.show(ii)
      }
      resize(ii, ui) {
        var Ui;
        this.size = {
          width: ii,
          height: ui
        }, null === (Ui = this.opened) || void 0 === Ui || Ui.resize(ii, ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    class Gi {
      constructor(ii) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ii).then((ii => ii.ready)), mi(ii, (ii => {
          if (this.closed) ii.close();
          else {
            this.opened = ii, null !== this.size && ii.resize(...this.size);
            for (const [ui, Ui] of this.cosmetics) ii.setCosmetic(ui, Ui);
            null !== this.armour && ii.setArmour(this.armour), this.still && ii.setStill(!0), this.sceneShown && ii.showScene(!0), this.parked && ii.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ii, ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui ? void 0 : ui.isReady()) && void 0 !== ii && ii
      }
      setCosmetic(ii, ui) {
        var Ui;
        this.cosmetics.set(ii, ui), null === (Ui = this.opened) || void 0 === Ui || Ui.setCosmetic(ii, ui)
      }
      setNametag(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setNametag(ii)
      }
      playEmote(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.playEmote(ii)
      }
      setArmour(ii) {
        var ui;
        this.armour = ii, null === (ui = this.opened) || void 0 === ui || ui.setArmour(ii)
      }
      showScene(ii) {
        var ui;
        this.sceneShown = ii, null === (ui = this.opened) || void 0 === ui || ui.showScene(ii)
      }
      setParked(ii) {
        var ui;
        this.parked = ii, null === (ui = this.opened) || void 0 === ui || ui.setParked(ii)
      }
      setStill(ii) {
        var ui;
        this.still = ii, null === (ui = this.opened) || void 0 === ui || ui.setStill(ii)
      }
      setOrbit(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setOrbit(ii)
      }
      resetCamera() {
        var ii;
        null === (ii = this.opened) || void 0 === ii || ii.resetCamera()
      }
      setZoom(ii) {
        var ui;
        null === (ui = this.opened) || void 0 === ui || ui.setZoom(ii)
      }
      async untilDrawn(ii) {
        var ui;
        await this.ready, await (null === (ui = this.opened) || void 0 === ui ? void 0 : ui.untilDrawn(ii))
      }
      async untilShown() {
        var ii, ui;
        await this.ready, await (null === (ii = this.opened) || void 0 === ii || null === (ui = ii.untilShown) || void 0 === ui ? void 0 : ui.call(ii))
      }
      drawWaitState() {
        var ii, ui, Ui;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ii = null === (ui = (Ui = this.opened).drawWaitState) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : {}
      }
      cantDraw() {
        var ii, ui, Ui;
        return null !== (ii = null === (ui = this.opened) || void 0 === ui || null === (Ui = ui.cantDraw) || void 0 === Ui ? void 0 : Ui.call(ui)) && void 0 !== ii && ii
      }
      resize() {
        for (var ii, ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
        this.size = Ui, null === (ii = this.opened) || void 0 === ii || ii.resize(...Ui)
      }
      close() {
        var ii;
        this.closed = !0, null === (ii = this.opened) || void 0 === ii || ii.close(), this.opened = null
      }
    }
    const Ii = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ii) {
        this.host = ii
      }
      setDefaultHost(ii) {
        this.makeDefault = ii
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
      openMob(ii) {
        return new li(this.current().openMob(ii))
      }
      openPet(ii) {
        return new li(this.current().openPet(ii))
      }
      openMobLineup(ii) {
        return new li(this.current().openMobLineup(ii))
      }
      client() {
        return this.current().client
      }
      openCharacter(ii, ui) {
        return new Gi(this.current().openCharacter(ii, ui))
      }
    }
  },
  39387: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei.c,
      e: () => Wi,
      i: () => ei.e
    });
    var ei = Ui(39391);
    class Ri {
      constructor() {
        this.client = "wasm"
      }
      open(ii) {
        return Ui.e(231).then((() => Ui(13439))).then((ii => ii.loadWasmPreviews())).then((() => {
          const ui = ei.e.hostNow();
          if (ui === this) throw new Error("the wasm client's previews set no host");
          return ii(ui)
        }))
      }
      openMob(ii) {
        return this.open((ui => ui.openMob(ii)))
      }
      openPet(ii) {
        return this.open((ui => ui.openPet(ii)))
      }
      openMobLineup(ii) {
        return this.open((ui => ui.openMobLineup(ii)))
      }
      openCharacter(ii, ui) {
        return this.open((Ui => Ui.openCharacter(ii, ui)))
      }
    }

    function Wi(ii) {
      return ei.e.openMobLineup(ii)
    }
    ei.e.setDefaultHost((() => new Ri))
  },
  39313: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      f: () => Wi
    });
    const ei = new Map;

    function Ri(ii) {
      var ui;
      return null === ii ? null : null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
    }

    function Wi(ii, ui) {
      return ei.set(ii, ui), () => {
        ei.get(ii) === ui && ei.delete(ii)
      }
    }
  },
  13405: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => Gi
    });
    var ei = Ui(22),
      Ri = Ui(1771),
      Wi = Ui(121);
    const mi = {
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

    function li() {
      return (0, Wi.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gi = new class {
      constructor(ii) {
        this.deps = ii, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ii, ui) {
        var Ui;
        if (!this.deps.enabled()) return;
        const ei = mi[ii],
          Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
        if (null === Ri) return void console.warn("No vibration pattern for", ii);
        const Wi = this.deps.now();
        Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this.playingUntil = Wi + Ri.reduce(((ii, ui) => ii + ui), 0), this.playingPriority = ei.priority, this.deps.vibrate(Ri))
      }
    }({
      vibrate: ii => {
        navigator.vibrate([...ii])
      },
      now: () => performance.now(),
      enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
    })
  },
  13329: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi,
      f: () => Ri
    });
    let ei = null;

    function Ri() {
      ei = performance.now()
    }

    function Wi() {
      return ei
    }
  },
  8393: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return mi(ii, ui)
    }

    function Ri(ii, ui) {
      return mi(Wi(ii), Wi(ui))
    }

    function Wi(ii) {
      var ui, Ui, ei, Ri, Wi;
      return {
        textureOverrides: null !== (ui = ii.textureOverrides) && void 0 !== ui ? ui : {},
        modelOverrides: null !== (Ui = ii.modelOverrides) && void 0 !== Ui ? Ui : {},
        skyBoxes: null !== (ei = ii.skyBoxes) && void 0 !== ei ? ei : {},
        customCss: null !== (Ri = ii.customCss) && void 0 !== Ri ? Ri : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Wi = ii.animations) && void 0 !== Wi ? Wi : {}
      }
    }

    function mi(ii, ui) {
      if (ii === ui) return !0;
      if ("object" !== typeof ii || "object" !== typeof ui || null === ii || null === ui || Array.isArray(ii) !== Array.isArray(ui)) return !1;
      const Ui = ii,
        ei = ui,
        Ri = Object.keys(Ui);
      return Ri.length === Object.keys(ei).length && Ri.every((ii => Object.prototype.hasOwnProperty.call(ei, ii) && mi(Ui[ii], ei[ii])))
    }
    Ui.d(ui, {
      d: () => Ri,
      g: () => ei
    })
  },
  8391: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => li
    });
    var ei = Ui(3057),
      Ri = Ui(8393);
    let Wi = null;

    function mi(ii) {
      Wi = {
        pack: ii.metaData.id === ei.c ? null : ii
      }
    }

    function li(ii) {
      return !(null === Wi || !(0, Ri.g)(Wi.pack, ii)) && (Wi = null, !0)
    }
  },
  13250: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return !ii.hidden && (ui || !ii.isRewardedAd)
    }

    function Ri(ii) {
      return "object" === typeof ii ? ii.option : ii
    }

    function Wi(ii, ui) {
      var Ui;
      if ("dropdown" === (null === (Ui = ii.userInput) || void 0 === Ui ? void 0 : Ui.type) && "object" === typeof ii.userInput.dropdownOptions[0]) {
        for (const Ui of ii.userInput.dropdownOptions)
          if (Ri(Ui) === ui) return "object" === typeof Ui ? Ui.cost : ii.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ii, "input:", ui)
      }
      return ii.cost
    }

    function mi(ii, ui, Ui) {
      var ei;
      const Ri = null !== (ei = Ui.excludedPlayers) && void 0 !== ei ? ei : [ui];
      return ii.filter((ii => !Ri.includes(ii)))
    }
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ri,
      h: () => mi,
      i: () => ei
    })
  },
  39341: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei,
      g: () => Ri
    });
    const ei = "bedwarsQuickBuy",
      Ri = ["damage", "protection", "generator"]
  },
  39252: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);