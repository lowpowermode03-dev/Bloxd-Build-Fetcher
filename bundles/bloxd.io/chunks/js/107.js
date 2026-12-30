export const id = 107;
export const ids = [107, 286, 287];
export const modules = {
  39871: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => vw,
      g: () => Ow,
      k: () => ow
    });
    var sw = xw(161),
      Kw = xw(39874);

    function ow(ww) {
      return Object.entries(ww).sort(((ww, dw) => dw[1] - ww[1]))
    }

    function vw(ww, dw) {
      var xw, sw;
      return null !== (xw = null === dw || void 0 === dw || null === (sw = dw[ww]) || void 0 === sw ? void 0 : sw.icon) && void 0 !== xw ? xw : `${ww} Enchantment`
    }

    function Ow(ww, dw) {
      var xw;
      return `${ww}\xa0${null!==(xw=(0,sw.D)(dw))&&void 0!==xw?xw:dw}`
    }

    function Ww(ww, dw, xw) {
      const Ww = ow(dw),
        Sw = (0, sw.ob)(ww);
      Sw.push(ww ? "\n\n" : "\n");
      for (const [sw, Kw] of Ww) Sw.push({
        icon: vw(sw, xw),
        style: {
          fontSize: "1.5rem"
        }
      }), Sw.push({
        str: `${Ow(sw,Kw)}\n`
      });
      Sw.push({
        str: "\n"
      });
      for (const [sw, ow] of Ww) {
        var Cw, Hw;
        const ww = vw(sw, xw),
          dw = null !== (Cw = null === xw || void 0 === xw || null === (Hw = xw[sw]) || void 0 === Hw ? void 0 : Hw.description) && void 0 !== Cw ? Cw : (0, Kw.d)(sw);
        Sw.push({
          icon: ww,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Sw.push({
          str: dw,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Sw.push({
          str: "\n"
        })
      }
      return Sw
    }
  },
  39951: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Yw,
      f: () => Hw,
      j: () => bw,
      l: () => Cw,
      p: () => Mw,
      r: () => Dw,
      t: () => mw,
      v: () => tw,
      z: () => nw
    });
    var sw = xw(460),
      Kw = xw(821),
      ow = xw(3770),
      vw = xw(5694),
      Ow = xw(39954),
      Ww = xw(7057);
    const Sw = 420,
      Cw = 200,
      Hw = .146,
      bw = 16;

    function mw(ww, dw) {
      const xw = (ww - 2 * bw) / Ww.b,
        sw = Math.floor(Math.min(dw, Sw, xw));
      return sw >= Cw ? sw : 0
    }

    function Dw(ww, dw) {
      const xw = ww.slice(-sw.d.length),
        Kw = new Uint32Array(sw.d.length);
      for (let vw = 0; vw < sw.d.length; vw++) {
        var ow;
        const ww = null !== (ow = xw[vw]) && void 0 !== ow ? ow : null,
          sw = null === ww ? void 0 : dw(ww.name);
        void 0 !== sw && (Kw[vw] = sw | Vw(ww) << 16)
      }
      return Kw
    }
    const Yw = 15;

    function tw(ww, dw, xw) {
      return xw || !ww && !dw ? "still" : ww && dw ? "glint_animated" : ww ? "glint" : "animated"
    }

    function Mw(ww) {
      return ww.some((ww => ww >>> 16 > 0))
    }

    function nw(ww) {
      const dw = void 0 !== ww.pet && null !== (0, Ow.i)(ww.pet),
        xw = void 0 !== ww.aura && null !== (0, Ow.h)(ww.aura);
      return !(!dw && !xw) || Kw.y.some((dw => {
        var xw, sw;
        const Kw = ww[dw],
          Ow = void 0 === Kw || null === (xw = (0, ow.j)(dw, Kw)) || void 0 === xw ? void 0 : xw.attachments;
        return null !== (sw = null === Ow || void 0 === Ow ? void 0 : Ow.some((ww => {
          var dw;
          return void 0 !== ww.animation || void 0 !== (0, vw.e)(null !== (dw = ww.texture) && void 0 !== dw ? dw : ww.modelGlb)
        }))) && void 0 !== sw && sw
      }))
    }

    function Vw(ww) {
      var dw, xw;
      const sw = null === ww || void 0 === ww || null === (dw = ww.attributes) || void 0 === dw || null === (xw = dw.customAttributes) || void 0 === xw ? void 0 : xw.enchantmentTier,
        Kw = "string" === typeof sw ? /^Tier ([1-5])$/.exec(sw) : null;
      return null === Kw ? 0 : Number(Kw[1])
    }
  },
  39879: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => tw,
      c: () => Dw,
      d: () => yw,
      h: () => Nw,
      l: () => Hw,
      n: () => bw,
      r: () => Pw,
      s: () => Yw,
      u: () => Mw,
      y: () => Iw,
      z: () => mw
    });
    var sw = xw(460),
      Kw = xw(486),
      ow = xw(476),
      vw = xw(161),
      Ow = xw(4758),
      Ww = xw(39885),
      Sw = xw(5266),
      Cw = xw(39871);

    function Hw(ww, dw) {
      var xw;
      let {
        player: sw,
        chestOrCreative: Kw
      } = ww;
      var ow;
      return dw < sw.length ? null !== (ow = sw[dw]) && void 0 !== ow ? ow : null : null !== (xw = Kw[dw - sw.length]) && void 0 !== xw ? xw : null
    }

    function bw(ww, dw) {
      return ww.creative && !ww.chest && dw >= ww.player.length
    }

    function mw(ww, dw) {
      var xw, Kw;
      const ow = ww.player.length;
      if (dw >= ow || !ww.chest) return [0, ow - sw.d.length];
      const [vw, Ow] = null !== (xw = null === (Kw = (0, Ww.e)(ww.chest.type)) || void 0 === Kw ? void 0 : Kw.quickMoveRange) && void 0 !== xw ? xw : [0, ww.chest.numSlots];
      return [ow + vw, ow + Ow]
    }

    function Dw(ww) {
      var dw;
      return null !== (dw = ww.amount) && void 0 !== dw ? dw : 0
    }

    function Yw(ww) {
      return 0 === ww.button || void 0 === ww.button
    }

    function tw(ww) {
      return !!ww.shiftKey
    }

    function Mw(ww) {
      return "touches" in ww || "touch" === ww.pointerType || "pen" === ww.pointerType
    }
    const nw = new Set,
      Vw = 50;

    function Iw(ww, dw) {
      var xw;
      const sw = null === (xw = ww[dw]) || void 0 === xw ? void 0 : xw.displayName;
      return (0, ow.J)(sw) ? "string" !== typeof dw ? "" : (!nw.has(dw) && nw.size < Vw && (nw.add(dw), console.warn(`No item called "${dw}", so its hover shows the name as given`)), dw) : sw
    }

    function Nw(ww, dw, xw) {
      var sw, Ww, Hw, bw, mw, Dw, Yw, tw, Mw, nw, Vw, Nw, Pw, yw;
      const Ew = ww.attributes,
        fw = null !== (sw = null === (Ww = dw[ww.name]) || void 0 === Ww ? void 0 : Ww.rootName) && void 0 !== sw ? sw : ww.name,
        Jw = null !== (Hw = null !== (bw = Ew.customDisplayName) && void 0 !== bw ? bw : null === (mw = dw[ww.name]) || void 0 === mw ? void 0 : mw.displayName) && void 0 !== Hw ? Hw : Iw(dw, fw);
      let pw = Jw;
      const Tw = null === (Dw = Ew.customAttributes) || void 0 === Dw ? void 0 : Dw.enchantmentTier;
      Tw && (pw = (0, vw.ob)(Jw, {
        colour: vw.fb[Tw]
      }));
      const Uw = null !== (Yw = null !== (tw = null !== (Mw = function(ww, dw) {
        var xw;
        if (void 0 === ww || null !== (xw = dw.customAttributes) && void 0 !== xw && xw.author) return ww;
        const sw = (0, Kw._c)(ww);
        return sw.every((ww => "string" === typeof ww)) ? ww : sw.map((ww => "string" === typeof ww ? ww : {
          icon: ww.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Ew.customDescription, Ew)) && void 0 !== Mw ? Mw : null === (nw = dw[ww.name]) || void 0 === nw ? void 0 : nw.description) && void 0 !== tw ? tw : null === (Vw = dw[fw]) || void 0 === Vw ? void 0 : Vw.description) && void 0 !== Yw ? Yw : "";
      let iw = Uw;
      if (null !== (Nw = Ew.customAttributes) && void 0 !== Nw && Nw.enchantments) iw = (0, Cw.d)(Uw, Ew.customAttributes.enchantments, Ew.customAttributes.enchantmentData);
      else if (xw[fw]) iw = (0, vw.ob)(Uw), iw.push({
        str: "\n"
      }), iw.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Pw = Ew.customAttributes) && void 0 !== Pw && Pw.mobSettings) {
        var aw, Aw;
        const ww = Ew.customAttributes.mobSettings;
        var jw, hw;
        if (iw = [], (0, ow.J)(Ew.customAttributes.health) || (iw.push({
            str: "\n"
          }), iw.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), iw.push({
            str: " "
          }), iw.push({
            str: Ew.customAttributes.health.toString()
          }), (0, ow.J)(ww.maxHealth) || (iw.push({
            str: "/"
          }), iw.push({
            str: ww.maxHealth.toString()
          }))), !(0, ow.J)(ww.attackDamage) && ww.attackDamage > 0 && (iw.push({
            str: "\n"
          }), iw.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), iw.push({
            str: " "
          }), iw.push({
            str: ww.attackDamage.toString()
          })), !(0, ow.J)(ww.secondaryAttackDamage) && ww.secondaryAttackDamage > 0 && (iw.push({
            str: "\n"
          }), iw.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), iw.push({
            str: " "
          }), iw.push({
            str: ww.secondaryAttackDamage.toString()
          })), (0, ow.J)(ww.baseRunningSpeed) || (iw.push({
            str: "\n"
          }), iw.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), iw.push({
            str: " "
          }), iw.push({
            str: ww.baseRunningSpeed.toFixed(2)
          })), "Saddled" === ww.metaInfo) iw.push({
          str: "\n"
        }), iw.push({
          str: {
            translationKey: "general:has"
          }
        }), iw.push({
          str: " "
        }), iw.push({
          icon: null !== (jw = null === (hw = ww.tameInfo) || void 0 === hw ? void 0 : hw.saddleItemName) && void 0 !== jw ? jw : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (iw.push({
            str: "\n"
          }), iw.push({
            str: "\n"
          }), ww.petInfo && null !== (aw = ww.tameInfo) && void 0 !== aw && aw.supportsFriendship) {
          const dw = Ow.b.getIconsFromFriendshipPoints(ww.petInfo.friendshipPoints);
          for (const ww of dw) iw.push({
            icon: ww,
            style: {
              fontSize: "1.5em"
            }
          });
          iw.push({
            str: "\n"
          });
          const xw = Ow.b.getMobHungerLevel(ww.petInfo.lastFedAt, (0, Sw.D)());
          for (const ww of Ow.b.hungerLevelIcons[xw]) iw.push({
            icon: ww,
            style: {
              fontSize: "1.5em"
            }
          });
          iw.push({
            str: " "
          }), iw.push({
            str: Ow.b.hungerLevelTranslations[xw],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (ww.tameInfo && null !== (Aw = ww.tameInfo) && void 0 !== Aw && Aw.supportsFriendship) {
          var qw, uw;
          let dw = null !== (qw = ww.tameInfo.likedFoods) && void 0 !== qw ? qw : [];
          iw.push({
            str: "\n"
          }), iw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ow.b.feedTextColours[Ow.b.MobFoodType.Superliked]
            }
          }), iw.push({
            str: " "
          }), null !== (uw = ww.petInfo) && void 0 !== uw && uw.superlikedFoodKnown ? (iw.push({
            icon: ww.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), dw = dw.filter((dw => dw !== ww.petInfo.superlikedFood))) : iw.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), iw.push({
            str: "\n"
          }), iw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ow.b.feedTextColours[Ow.b.MobFoodType.Liked]
            }
          }), iw.push({
            str: " "
          });
          for (const ww of dw) iw.push({
            icon: ww,
            style: {
              fontSize: "1.5em"
            }
          });
          iw.push({
            str: "\n"
          }), iw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ow.b.feedTextColours[Ow.b.MobFoodType.Neutral]
            }
          }), iw.push({
            str: " "
          });
          for (const xw of null !== (rw = ww.tameInfo.neutralFoods) && void 0 !== rw ? rw : []) {
            var rw;
            iw.push({
              icon: xw,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          iw.push({
            str: "\n"
          }), iw.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Ow.b.feedTextColours[Ow.b.MobFoodType.Disliked]
            }
          }), iw.push({
            str: " "
          });
          for (const xw of null !== (lw = ww.tameInfo.dislikedFoods) && void 0 !== lw ? lw : []) {
            var lw;
            iw.push({
              icon: xw,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        iw.length > 0 ? (iw.shift(), iw.unshift(...(0, vw.ob)(Uw))) : iw = (0, vw.ob)(Uw)
      }
      return {
        name: pw,
        desc: iw,
        fontStyle: null !== (yw = Ew.customAttributes) && void 0 !== yw && yw.author ? "italic" : "normal"
      }
    }

    function Pw(ww, dw, xw, sw) {
      const Kw = Hw(ww, xw),
        ow = Hw(ww, sw);
      if (!Kw) return !1;
      const vw = dw[Kw.name].armourReduction,
        Ow = dw[ow.name].armourReduction;
      if (Ow === vw) {
        var Ww, Sw, Cw, bw;
        const ww = null !== (Ww = null === (Sw = Kw.attributes.customAttributes) || void 0 === Sw ? void 0 : Sw.enchantmentTier) && void 0 !== Ww ? Ww : "Tier 0",
          dw = null !== (Cw = null === (bw = ow.attributes.customAttributes) || void 0 === bw ? void 0 : bw.enchantmentTier) && void 0 !== Cw ? Cw : "Tier 0";
        return parseInt(ww.replace("Tier ", "")) >= parseInt(dw.replace("Tier ", ""))
      }
      return vw > Ow
    }

    function yw(ww) {
      let dw;
      if ("number" === typeof ww) {
        const xw = document.querySelector(`[data-inven-idx="${ww}"]`);
        if (!xw) return null;
        dw = xw.getBoundingClientRect()
      } else dw = ww.getBoundingClientRect();
      return {
        x: dw.left + dw.width / 2,
        y: dw.top + dw.height / 2
      }
    }
  },
  39744: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => mw,
      i: () => Dw,
      l: () => Yw
    });
    var sw = xw(1649),
      Kw = xw(66),
      ow = xw(39749),
      vw = xw(1838),
      Ow = xw(7621),
      Ww = xw(3447),
      Sw = xw(106),
      Cw = xw(2877),
      Hw = xw(2059),
      bw = xw(1446);

    function mw(ww) {
      let {
        show: dw,
        onClose: xw
      } = ww;
      const {
        requestedGameNameWithVariation: Kw,
        lobbyName: ow,
        shownLobbyName: vw
      } = (0, Cw.k)("connectedGame"), mw = (0, Ww.d)(Kw, ow, !1);
      return Sw.featureFlags.canUseInviteLinks && (0, bw.jsx)(Ow.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: dw,
        close: xw,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, bw.jsxs)(sw.e, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, bw.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, bw.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, bw.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === mw ? (0, bw.jsx)(Hw.b, {}) : mw, (0, bw.jsx)("br", {}), "Lobby Name: ", vw, (0, bw.jsx)("br", {}), (0, bw.jsx)("br", {}), (0, bw.jsx)("br", {}), (0, bw.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, bw.jsx)(Dw, {})]
        })
      })
    }

    function Dw() {
      var ww;
      const dw = null !== (ww = Yw(Sw.featureFlags.canUseInviteLinks)) && void 0 !== ww ? ww : "Loading Link...";
      return Sw.featureFlags.canUseInviteLinks && (0, bw.jsx)(ow.c, {
        text: dw
      })
    }

    function Yw(ww) {
      const [dw, xw] = (0, Kw.useState)(null);
      return (0, Kw.useEffect)((() => {
        if (!ww) return;
        let dw = !0;
        return (0, vw.B)().then((ww => {
          dw && xw(ww)
        })).catch((ww => {
          console.error("Failed to get invite link:", ww)
        })), () => {
          dw = !1
        }
      }), [ww]), dw
    }
  },
  39674: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(77),
      Ow = xw(39680),
      Ww = xw(39662),
      Sw = xw(11070),
      Cw = xw(5981),
      Hw = xw(5756),
      bw = xw(1470),
      mw = xw(39689),
      Dw = xw(1189),
      Yw = xw(5990),
      tw = xw(1446);

    function Mw(ww) {
      let {
        tabs: dw,
        value: xw,
        onChange: sw,
        ariaLabel: Mw,
        reselectable: nw,
        rowRef: Vw,
        swipeable: Iw = !1,
        dropdown: Nw = !1
      } = ww;
      const Pw = (0, ow.useRef)(null),
        yw = null !== Vw && void 0 !== Vw ? Vw : Pw,
        {
          tabs: Ew,
          body: fw,
          pageTabs: Jw
        } = (0, ow.useContext)(Ww.k);
      (0, Sw.f)(fw, Iw && null !== Ew, (ww => {
        const Kw = dw.findIndex((ww => ww.value === xw)),
          ow = dw[Kw + ww];
        void 0 !== ow && sw(ow.value)
      }));
      const pw = (0, Dw.j)(bw.l),
        Tw = dw.length > 1 && (pw || Nw || Jw),
        Uw = Jw && dw.length < 2;
      if ((0, mw.c)(yw, {
          attached: null !== Ew && !Uw
        }), (0, ow.useLayoutEffect)((() => {
          const ww = yw.current,
            dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SegmentedToggleOptionSelected");
          ww && dw && (0, Yw.e)(ww, dw, "x")
        }), [xw, Ew, yw, Tw]), null === Ew || Uw) return null;
      const iw = dw.map((ww => ({
        value: ww.value,
        label: (0, tw.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ww.value,
          children: [(0, tw.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, tw.jsx)(Ow.d, {
              icon: ww.icon
            })
          }), (0, tw.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ww.label
          })]
        }),
        ariaLabel: ww.label
      })));
      return (0, vw.createPortal)((0, tw.jsxs)("div", {
        ref: yw,
        className: Kw()({
          MenuBarTabsDropdown: Tw,
          MenuBarTabs: !Tw
        }),
        children: [Tw && (0, tw.jsx)(Cw.c, {
          options: iw,
          value: xw,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ww => {
            sw(ww.value)
          }
        }), !Tw && (0, tw.jsx)(Hw.b, {
          options: iw,
          value: xw,
          padTabs: "2",
          ariaLabel: Mw,
          reselectable: nw,
          onChange: sw
        })]
      }), Ew)
    }
  },
  39671: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      d: () => Yw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(39662),
      Ow = xw(39674),
      Ww = xw(39698),
      Sw = xw(39701),
      Cw = xw(1470),
      Hw = xw(1189),
      bw = xw(5990),
      mw = xw(1446);
    const Dw = (0, ow.forwardRef)((function(ww, dw) {
      let {
        className: xw,
        bleed: sw = !1,
        clearFoot: ow = !1,
        ...vw
      } = ww;
      return (0, mw.jsx)("div", {
        ref: dw,
        className: Kw()("FullScreenMenu", {
          FullScreenMenuBleed: sw,
          FullScreenMenuClearFoot: ow
        }, xw),
        ...vw
      })
    }));

    function Yw(ww) {
      let {
        tabs: dw,
        value: xw,
        onChange: sw,
        ariaLabel: Dw,
        reselectable: Yw = !1,
        swipeable: tw = !1,
        tabsRef: Mw,
        tallTabs: nw = !1,
        children: Vw
      } = ww;
      const Iw = (0, Hw.j)(Cw.e),
        {
          pageTabs: Nw
        } = (0, ow.useContext)(vw.k);
      (0, vw.l)(!Iw && !Nw);
      const Pw = (0, ow.useRef)(null),
        yw = (0, ow.useCallback)((ww => {
          Pw.current = ww, null === Mw || void 0 === Mw || Mw(ww)
        }), [Mw]);
      return (0, ow.useLayoutEffect)((() => {
        const ww = Pw.current,
          dw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".ActiveMenuSideBarBodyTab");
        ww && dw && (0, bw.e)(ww, dw, "y")
      }), [xw, Iw]), (0, mw.jsxs)("div", {
        className: Kw()("TabbedMenu", {
          TabbedMenuTabsInBar: Iw,
          TabbedMenuUnderBar: Nw && !Iw
        }),
        children: [Iw && (0, mw.jsx)(Ow.d, {
          tabs: dw,
          value: xw,
          onChange: sw,
          ariaLabel: Dw,
          reselectable: Yw,
          swipeable: tw,
          dropdown: !0
        }), !Iw && (0, mw.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Nw && (0, mw.jsx)(Ww.d, {
            place: "tabs"
          }), (0, mw.jsx)("div", {
            ref: yw,
            className: "TabbedMenuTabs",
            children: (0, mw.jsx)(Sw.d, {
              items: dw.map((ww => ({
                id: ww.value,
                title: ww.label,
                icon: ww.icon,
                redDot: !1
              }))),
              selectedItemId: xw,
              ariaLabel: Dw,
              onClick: ww => {
                (ww !== xw || Yw) && sw(ww)
              },
              tall: nw
            })
          })]
        }), (0, mw.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: Vw
        })]
      })
    }
  },
  39698: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Yw,
      d: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(14),
      Ow = xw(13642),
      Ww = xw(1417),
      Sw = xw(1431),
      Cw = xw(1428),
      Hw = xw(1567),
      bw = xw(1943),
      mw = xw(2053),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        className: dw,
        labelClassName: xw,
        quiet: sw,
        titled: Kw,
        analyticsClick: ow
      } = ww;
      const {
        t: vw
      } = (0, Hw.I)(), Ww = vw("settingsMenu:exitGame");
      return (0, Dw.jsx)(mw.P, {
        quiet: sw,
        className: dw,
        analyticsClick: ow,
        title: Kw ? Ww : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, Ow.d)()
        },
        children: (0, Dw.jsxs)("span", {
          className: xw,
          children: [(0, Dw.jsx)(bw.b, {
            name: "right-from-bracket"
          }), (0, Dw.jsx)("span", {
            className: "LeaveLobbyText",
            children: Ww
          })]
        })
      })
    }
    const tw = (0, sw.memo)((function(ww) {
      let {
        place: dw
      } = ww;
      const {
        gameState: xw
      } = (0, vw.o)(["gameState"]), sw = (0, Cw.V)((0, Sw.e)((0, Ww.o)()));
      return "inGame" !== xw || "page" !== (null === sw || void 0 === sw ? void 0 : sw.kind) ? null : (0, Dw.jsx)(Yw, {
        quiet: !0,
        className: ow()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === dw,
          MenuPageLeaveOnTabs: "tabs" === dw
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === dw,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Cw.x)(sw)
        }
      })
    }))
  },
  40122: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => tw,
      e: () => Mw,
      h: () => Ww,
      l: () => Cw,
      p: () => bw,
      s: () => Yw
    });
    var sw = xw(66),
      Kw = xw(1691),
      ow = xw(14);
    let vw = !1;
    const Ow = new Kw.e;

    function Ww() {
      const [ww, dw] = (0, sw.useState)(vw);
      return (0, sw.useEffect)((() => (dw(vw), Ow.add(dw))), []), ww
    }
    const Sw = 800;

    function Cw(ww) {
      return Vw(ww + Sw)
    }
    const Hw = 600;

    function bw(ww) {
      return Vw(ww + Hw)
    }
    let mw = 0,
      Dw = 0;

    function Yw(ww) {
      (0, sw.useEffect)((() => {
        if (ww) return nw(mw + 1, Dw), () => {
          nw(mw - 1, Dw)
        }
      }), [ww])
    }

    function tw(ww) {
      (0, sw.useEffect)((() => {
        if (ww) return ow.c.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          ow.c.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ww])
    }

    function Mw(ww) {
      (0, sw.useEffect)((() => {
        if (ww) return nw(mw, Dw + 1), () => {
          nw(mw, Dw - 1)
        }
      }), [ww])
    }

    function nw(ww, dw) {
      mw = ww, Dw = dw, ow.c.set({
        isUiHiddenByPostMatch: ww > 0
      });
      const xw = ww + dw > 0;
      xw !== vw && (vw = xw, Ow.forEach((ww => {
        ww(xw)
      })))
    }

    function Vw(ww) {
      const [dw, xw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        const dw = ww - performance.now();
        if (dw <= 0) return void xw(ww);
        const sw = window.setTimeout((() => {
          xw(ww)
        }), dw);
        return () => {
          window.clearTimeout(sw)
        }
      }), [ww]), dw === ww || performance.now() >= ww
    }
  },
  39843: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2877),
      Ow = xw(1446);

    function Ww(ww) {
      const dw = Math.floor(ww / 3600),
        xw = Math.floor(ww % 3600 / 60),
        sw = Math.floor(ww % 60),
        Kw = `${xw.toString().padStart(2,"0")}:${sw.toString().padStart(2,"0")}`;
      return dw > 0 ? `${dw}:${Kw}` : Kw
    }
    const Sw = (0, sw.memo)((function(ww) {
      let {
        className: dw
      } = ww;
      const {
        recording: xw,
        seconds: sw
      } = (0, vw.k)("replayRecorder");
      return xw ? (0, Ow.jsxs)("div", {
        className: ow()("RecordingIndicator", dw),
        "data-camera-keeper": "",
        children: [(0, Ow.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Ow.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Ow.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Ww(sw)
        })]
      }) : null
    }))
  },
  40114: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      h: () => Ow,
      i: () => vw
    });
    var sw = xw(1897),
      Kw = xw(10795);
    const ow = "Failed to load recording";

    function vw(ww, dw, xw) {
      var ow;
      console.error(dw), sw.NotificationProvider.showAlertPopup({
        title: ww,
        subtitle: null !== (ow = (0, Kw.g)(dw)) && void 0 !== ow ? ow : xw,
        confirmText: "OK"
      })
    }

    function Ow(ww) {
      vw(ow, ww, Kw.c.cantOpen.text)
    }
  },
  40106: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow
    });
    var sw = xw(2877),
      Kw = xw(7196);

    function ow() {
      const ww = (0, Kw.k)(),
        dw = (0, sw.j)("replay", (ww => null !== ww));
      return ww || dw
    }
  },
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  40069: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1446);
    const vw = 21,
      Ow = 2 * Math.PI * vw;

    function Ww(ww) {
      let {
        tier: dw,
        state: xw,
        progress: sw,
        size: Ww = "large"
      } = ww;
      const Sw = Kw()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Ww,
        SeasonPassTierNodeLarge: "large" === Ww,
        SeasonPassTierNodeReached: "reached" === xw,
        SeasonPassTierNodeEarning: "earning" === xw
      });
      if ("earning" !== xw || "large" === Ww) return (0, ow.jsx)("span", {
        className: Sw,
        children: (0, ow.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: dw
        })
      });
      const Cw = Math.max(0, Math.min(1, sw));
      return (0, ow.jsxs)("span", {
        className: Sw,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Cw),
        children: [(0, ow.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, ow.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, ow.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: vw
          }), (0, ow.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: vw,
            strokeDasharray: `${Cw*Ow} ${Ow}`,
            transform: "rotate(-90 28 28)"
          }), (0, ow.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, ow.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: dw
        })]
      })
    }
  },
  8733: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(8704),
      Ow = xw(2059),
      Ww = xw(1567),
      Sw = xw(6709),
      Cw = xw(6876),
      Hw = xw(1943),
      bw = xw(6713),
      mw = xw(8739),
      Dw = xw(8755),
      Yw = xw(1446);

    function tw(ww) {
      let {
        folderName: dw,
        onTexturePackUpdated: Kw,
        disabled: tw = !1,
        maxFileSizeMb: Mw,
        packOwner: nw
      } = ww;
      const {
        t: Vw
      } = (0, Ww.I)(), [Iw, Nw] = (0, sw.useState)(!1), [Pw, yw] = (0, sw.useState)(null), [Ew, fw] = (0, sw.useState)([]), Jw = (0, sw.useRef)(null);
      async function pw(ww) {
        Nw(!0), fw([]), Jw.current = null;
        try {
          const {
            texturePackJson: dw,
            warnings: sw
          } = await (0, Sw.l)(ww);
          if ("customGame" === nw && (0, Cw.g)(dw)) return void yw(Vw(Cw.c));
          if (void 0 !== Mw) {
            const ww = JSON.stringify(dw).length / 1048576;
            if (ww > Mw) return void yw(Vw("customTexturePack:packTooBig", {
              size: ww.toFixed(1),
              max: Mw
            }))
          }
          yw(null);
          const ow = sw.map((ww => {
            let {
              translationKey: dw,
              params: xw
            } = ww;
            return (0, mw.i)(Vw, dw, xw)
          }));
          fw(ow), Kw(dw), Jw.current = dw,
            function(ww, dw) {
              const sw = ww.modelOverrides;
              sw && xw.e(301).then((() => xw(40151))).then((xw => {
                let {
                  packDisplayName: Kw,
                  refusedPackModels: ow,
                  packModelSummary: vw
                } = xw;
                const Ow = Kw(ww.metaData),
                  Ww = vw(Ow, ow(Ow, sw, !1));
                Ww && dw(Ww)
              })).catch((ww => {
                console.error("Checking the texture pack's models failed:", ww)
              }))
            }(dw, (ww => {
              Jw.current === dw && fw([...ow, ww])
            }))
        } catch (dw) {
          if (dw instanceof bw.d) {
            const ww = "customTexturePack:invalidPack" !== dw.translationKey || (0, Dw.g)() ? dw.translationKey : "customTexturePack:invalidPackZip";
            yw((0, mw.i)(Vw, ww, dw.params))
          } else console.error("Couldn't read the texture pack", dw), yw(Vw("customTexturePack:errorTitle"))
        } finally {
          Nw(!1)
        }
      }
      const {
        getRootProps: Tw,
        getInputProps: Uw,
        isDragActive: iw,
        open: aw
      } = (0, vw.c)({
        onDrop: pw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: tw
      });
      return (0, Yw.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Yw.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Vw("settingsMenu:customTextureWarning"), ".", (0, Yw.jsx)("br", {}), Vw("settingsMenu:viewDocumentation"), ":", " ", (0, Yw.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Pw && (0, Yw.jsxs)("div", {
          className: "CustomTextureError",
          children: [Vw("general:error"), ": ", Pw]
        }), Ew.length > 0 && (0, Yw.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Yw.jsx)("div", {
            children: Vw("customTexturePack:loadedWithSkips")
          }), Ew.map((ww => (0, Yw.jsx)("div", {
            children: ww
          }, ww)))]
        }), (0, Yw.jsxs)("div", {
          ...Tw({
            className: ow()("CustomTextureFolderUpload", {
              ActiveDrag: iw,
              Disabled: tw
            })
          }),
          children: [(0, Yw.jsx)("input", {
            ...Uw({
              webkitdirectory: "true"
            })
          }), Iw && (0, Yw.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Yw.jsx)(Ow.b, {})
          }), !Iw && !iw && dw && (0, Yw.jsxs)(Yw.Fragment, {
            children: [(0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Yw.jsx)(Hw.b, {
                name: "folder-image"
              })
            }), (0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: dw
            })]
          }), !Iw && (iw || !dw) && (0, Yw.jsxs)(Yw.Fragment, {
            children: [(0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Yw.jsx)(Hw.b, {
                name: "up-from-bracket"
              })
            }), (0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Vw((0, Dw.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Iw && (0, Yw.jsx)(Dw.d, {
            disabled: tw,
            openFolderPicker: aw,
            onFiles: ww => {
              pw(ww)
            }
          })]
        })]
      })
    }
  },
  8755: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2053),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(6629),
      Ww = xw(1446);

    function Sw() {
      return !(0, vw.isMobile)()
    }

    function Cw(ww) {
      let {
        disabled: dw,
        openFolderPicker: xw,
        onFiles: vw
      } = ww;
      const {
        t: Cw
      } = (0, ow.I)(), Hw = (0, sw.useRef)(null);
      return (0, Ww.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ww.jsx)("input", {
          ref: Hw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const dw = Array.from(ww.target.files);
            ww.target.value = "", vw(dw)
          }
        }), Sw() && (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: xw,
          children: Cw("general:chooseFolder")
        }), (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: () => {
            (0, Ow.g)(Hw.current)
          },
          children: Cw("general:chooseZip")
        })]
      })
    }
  },
  8729: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      h: () => tw
    });
    var sw = xw(6709),
      Kw = xw(3246),
      ow = xw(66),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(1649),
      Sw = xw(2059),
      Cw = xw(6703),
      Hw = xw(1897),
      bw = xw(8733),
      mw = xw(8761),
      Dw = xw(1446);

    function Yw() {
      var ww;
      const [, dw] = (0, ow.useReducer)((ww => ww + 1), 0);

      function xw(ww) {
        Cw.b.setFromJson(ww, "player");
        const xw = Cw.b.saveTexturePack(),
          sw = Cw.b.toJson();
        xw.then((ww => {
          ww && (0, mw.d)(sw)
        })), dw()
      }
      async function vw(ww) {
        if (Cw.b.getId() !== ww.metaData.id) {
          if (Cw.b.getId() === Kw.r.CUSTOM && Cw.b.getFromFolderName()) {
            const ww = Hw.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ww.getResult()) return
          }
          xw(ww)
        }
      }
      const Ow = sw.e,
        Ww = [Ow, ...Object.values(Kw.r).filter((ww => ww !== Ow))];
      return (0, Dw.jsx)(Dw.Fragment, {
        children: (0, Dw.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Dw.jsx)("div", {
            className: "TexturePackList",
            children: Ww.map((ww => (0, Dw.jsx)(tw, {
              id: ww,
              isSelected: ww === Cw.b.getId(),
              setSelected: vw
            }, ww)))
          }), Cw.b.getId() === Kw.r.CUSTOM && (0, Dw.jsx)(bw.e, {
            folderName: null !== (ww = Cw.b.getFromFolderName()) && void 0 !== ww ? ww : null,
            onTexturePackUpdated: function(ww) {
              xw(ww)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function tw(ww) {
      let {
        id: dw,
        isSelected: xw,
        setSelected: vw,
        disabled: Cw = !1
      } = ww;
      const [Hw, bw] = (0, ow.useState)(!0), [mw, Yw] = (0, ow.useState)(""), [tw, Mw] = (0, ow.useState)(""), [nw, Vw] = (0, ow.useState)(""), Iw = (0, ow.useRef)({});
      return (0, ow.useEffect)((() => {
        (0, sw.k)(dw).then((ww => {
          var dw;
          ww && (Iw.current = ww, bw(!1), Yw(Iw.current.metaData.name), Mw(Iw.current.metaData.author), Vw(null !== (dw = Iw.current.metaData.previewImage) && void 0 !== dw ? dw : ""))
        })).catch((ww => {
          console.warn(`Failed to fetch texture pack ${dw}`, ww)
        }))
      }), [dw]), (0, Dw.jsxs)(Ww.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Cw || void 0,
        className: Ow()("TexturePack", {
          Selected: xw,
          Custom: dw === Kw.r.CUSTOM,
          Disabled: Cw
        }),
        onClick: () => {
          Hw || Cw || vw(Iw.current)
        },
        children: [(0, Dw.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: nw ? `url(${nw})` : void 0
          }
        }), Hw && (0, Dw.jsx)("div", {
          className: "TexturePackName",
          children: (0, Dw.jsx)(Sw.b, {})
        }), !Hw && mw && (0, Dw.jsx)("div", {
          className: "TexturePackName",
          children: mw
        }), !Hw && tw && (0, Dw.jsx)("div", {
          className: "TexturePackAuthor",
          children: tw
        })]
      })
    }
  },
  8739: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      e: () => vw,
      i: () => ow
    });
    var sw = xw(8742);
    const Kw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function ow(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const sw = {};
      for (const Kw in xw) sw[Kw] = `\0${Kw}\0`;
      return ww(dw, sw).replace(/\0(\w+)\0/g, ((ww, dw) => xw[dw]))
    }

    function vw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function Ow(ww) {
      const dw = new Map(ww.map((ww => [Ww(ww).join("."), ww])));
      if (0 === dw.size) return [];
      const xw = Cw([...dw.values()]);
      return 0 === xw[0].length ? [] : xw
    }

    function Ww(ww) {
      return Kw.map((dw => dw(ww)))
    }
    const Sw = Kw.map((ww => new Set(sw.i.map(ww)).size));

    function Cw(ww) {
      const dw = Kw.map((dw => new Set(ww.map(dw)))),
        xw = dw.reduce(((ww, dw) => ww * dw.size), 1),
        sw = dw.every(((ww, dw) => 1 === ww.size || ww.size === Sw[dw]));
      if (xw === ww.length && sw) return [Kw.filter(((ww, xw) => 1 === dw[xw].size)).map((dw => dw(ww[0])))];
      let ow = null;
      for (let vw = 0; vw < Kw.length; vw++) {
        if (1 === dw[vw].size) continue;
        const xw = Hw(ww, Kw[vw]).flatMap(Cw);
        (null === ow || xw.length < ow.length) && (ow = xw)
      }
      return ow
    }

    function Hw(ww, dw) {
      const xw = new Map;
      for (const Kw of ww) {
        var sw;
        const ww = dw(Kw);
        xw.set(ww, [...null !== (sw = xw.get(ww)) && void 0 !== sw ? sw : [], Kw])
      }
      return [...xw.values()]
    }
  },
  39749: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww
    });
    var sw = xw(6096),
      Kw = xw(1567),
      ow = xw(6129),
      vw = xw(2053),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        text: dw,
        shareLabel: xw
      } = ww;
      const {
        t: Ww
      } = (0, Kw.I)(), [Sw, Cw] = (0, ow.k)(), Hw = void 0 !== xw && (0, ow.f)();
      return (0, Ow.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ow.jsx)("div", {
          className: "CopyTextRowText",
          children: dw
        }), (0, Ow.jsx)(vw.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            Hw ? (0, ow.j)(dw, {
              useShareSheet: !0,
              onOutcome: ww => {
                "copied" === ww && Cw()
              }
            }) : (0, sw.g)(dw).then(Cw, (ww => {
              console.error("Failed to copy text:", ww)
            }))
          },
          disabled: Sw,
          children: Sw ? Ww("general:copied") : Hw ? xw : Ww("general:copy")
        })]
      })
    }
  },
  39867: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(7630),
      Kw = xw(7617);

    function ow(ww) {
      let {
        children: dw,
        showing: xw,
        globallyUniqueKey: ow,
        alwaysMountChildren: vw = !1,
        doGameplayStartStopOnShow: Ow = !0,
        keepsMovement: Ww = !1
      } = ww;
      return (0, Kw.c)(!0, xw, ow, Ww), (0, sw.b)(Ow, xw), xw || vw ? dw : null
    }
  },
  39701: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(3081),
      Ow = xw(2053),
      Ww = xw(39680),
      Sw = xw(1446);

    function Cw(ww) {
      let {
        items: dw,
        link: xw,
        onClick: sw,
        selectedItemId: Cw,
        padStartsOnTab: Hw = !0,
        ariaLabel: bw,
        tall: mw = !1
      } = ww;
      return (0, Sw.jsxs)("div", {
        className: Kw()("MenuSideBarBody", {
          MenuSideBarBodyTall: mw
        }),
        "data-pad-tabs": "2",
        children: [(0, Sw.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": bw,
          children: dw.map((ww => (0, Sw.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": ww.id,
            "data-pad-selected": Cw === ww.id ? "true" : void 0,
            "data-pad-default-focus": Hw && Cw === ww.id || void 0,
            "aria-pressed": Cw === ww.id,
            className: Kw()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Cw === ww.id
            }),
            onMouseDown: Ow.eb,
            onClick: () => {
              sw(ww.id)
            },
            children: [void 0 !== ww.icon && (0, Sw.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Sw.jsx)(Ww.d, {
                icon: ww.icon
              })
            }), (0, Sw.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: ww.title
            }), ww.redDot && (0, Sw.jsx)(vw.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, ww.id)))
        }), xw && (0, Sw.jsxs)("div", {
          ...(0, Ow.hb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: xw.onClick,
          children: [(0, Sw.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Sw.jsx)(ow.b, {
              name: xw.faIcon
            })
          }), (0, Sw.jsx)("div", {
            children: xw.title
          }), (0, Sw.jsx)(ow.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39956: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow
    });
    var sw = xw(156),
      Kw = xw(2877),
      ow = xw(4993),
      vw = xw(3447);

    function Ow() {
      const {
        requestedGameNameWithVariation: ww,
        gameNameWithVariation: dw,
        lobbyName: xw
      } = (0, Kw.k)("connectedGame"), Ow = (0, vw.d)(ww, xw, !1), Ww = (0, ow.l)("customVariationTitle") || (0, sw.s)(dw || ww || "");
      return null !== Ow && Ww ? `${Ow} ${Ww}` : Ow
    }
  },
  40087: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(66),
      Kw = xw(14),
      ow = xw(2038);

    function vw(ww) {
      const [dw, xw] = (0, sw.useState)((() => Kw.c.get("clientEscMenuOptions")[ww]));
      return (0, ow.h)("appManagerUpdated|clientEscMenuOptions", (dw => {
        xw(dw[ww])
      })), dw
    }
  },
  10946: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(66),
      Kw = xw(30);

    function ow(ww, dw) {
      var xw;
      const [ow, vw] = (0, sw.useState)(null !== (xw = Kw.k.getItem(ww)) && void 0 !== xw ? xw : dw);
      return [ow, dw => {
        Kw.k.setItem(ww, dw), vw(dw)
      }]
    }
  },
  39958: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow
    });
    var sw = xw(66),
      Kw = xw(986);
    const ow = 2e3,
      vw = 1e3;

    function Ow(ww) {
      let {
        idleOnly: dw = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [xw, Ow] = (0, sw.useState)(ww);
      return ww && !xw && Ow(!0), (0, sw.useEffect)((() => {
        if (xw) return;
        if (dw) return (0, Kw.b)() ? (0, Kw.e)((() => {
          Ow(!0)
        })) : void 0;
        let ww = !0;
        const sw = () => {
            ww && (ww = !1, Ow(!0))
          },
          Ww = "function" === typeof window.requestIdleCallback,
          Sw = Ww ? window.requestIdleCallback(sw, {
            timeout: ow
          }) : void 0,
          Cw = setTimeout(sw, Ww ? ow : vw);
        return () => {
          ww = !1, clearTimeout(Cw), void 0 !== Sw && window.cancelIdleCallback(Sw)
        }
      }), [xw, dw]), xw
    }
  },
  40096: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(66);

    function Kw(ww, dw) {
      (0, sw.useLayoutEffect)((() => {
        if (!dw) return;
        const xw = document.documentElement.classList;
        return xw.add(ww), () => {
          xw.remove(ww)
        }
      }), [ww, dw])
    }
  },
  39689: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(66);

    function Kw(ww) {
      let {
        attached: dw = !0,
        onWheel: xw
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw, (0, sw.useEffect)((() => {
        if (!dw) return;
        const xw = ww.current;

        function sw(ww) {
          var dw;
          null === (dw = Kw.current) || void 0 === dw || dw.call(Kw), Math.abs(ww.deltaY) <= Math.abs(ww.deltaX) || xw.scrollWidth <= xw.clientWidth || (ww.preventDefault(), xw.scrollLeft += ww.deltaY)
        }
        return xw.addEventListener("wheel", sw, {
          passive: !1
        }), () => {
          xw.removeEventListener("wheel", sw)
        }
      }), [ww, dw])
    }
  },
  39927: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      d: () => Hw
    });
    var sw = xw(13534),
      Kw = xw(17),
      ow = xw(2038),
      vw = xw(39898),
      Ow = xw(39910);
    const Ww = "bedwarsShopKey";
    let Sw = null;

    function Cw(ww, dw) {
      const xw = (0, Ow.B)(ww, (ww => (0, vw.f)(dw, ww, (0, sw.d)(ww, null))));
      JSON.stringify(xw) !== JSON.stringify(Sw) && (Sw = xw, Kw.m.Mb(Ww, xw, !0))
    }

    function Hw() {
      return (0, ow.j)(Ww, Sw)
    }
  },
  39910: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => iw,
      D: () => Ew,
      F: () => yw,
      I: () => Nw,
      L: () => Vw,
      c: () => tw,
      f: () => Ww,
      h: () => bw,
      l: () => fw,
      m: () => mw,
      n: () => Pw,
      p: () => Hw,
      q: () => Sw,
      u: () => Cw,
      v: () => pw,
      x: () => Mw
    });
    var sw = xw(39919),
      Kw = xw(39898),
      ow = xw(1470);
    const vw = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      Ow = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Ww(ww, dw) {
      return (0, ow.l)(ww, dw) ? "upright" : (0, ow.f)(ww, dw) ? "phone" : "wide"
    }

    function Sw(ww) {
      return null === ww || "recycle" === ww
    }

    function Cw(ww) {
      return "done" === ww || "lost" === ww
    }

    function Hw(ww) {
      return Object.keys(ww).some((dw => !!ww[dw].bedwars))
    }

    function bw(ww) {
      const dw = [],
        xw = [];
      for (const sw of (0, Kw.m)(ww)) {
        const Kw = ww[sw].bedwars;
        Kw ? dw.push({
          categoryKey: sw,
          tab: Kw.tab
        }) : xw.push({
          categoryKey: sw,
          tab: null
        })
      }
      return [...dw, ...xw]
    }

    function mw(ww) {
      return bw(ww).map((ww => {
        let {
          categoryKey: dw
        } = ww;
        return dw
      }))
    }

    function Dw(ww, dw) {
      var xw, sw;
      return null !== (xw = null === (sw = bw(ww).find((ww => {
        let {
          tab: xw
        } = ww;
        return dw(xw)
      }))) || void 0 === sw ? void 0 : sw.categoryKey) && void 0 !== xw ? xw : null
    }

    function Yw(ww) {
      for (const xw in ww) {
        var dw;
        const sw = null === (dw = ww[xw].bedwars) || void 0 === dw ? void 0 : dw.grid;
        if (sw) return sw
      }
      return null
    }

    function tw(ww, dw) {
      const xw = Yw(ww);
      return xw ? "upright" === dw ? {
        ...Ow,
        columns: xw.uprightColumns,
        fullTiles: !0
      } : "phone" === dw ? {
        columns: xw.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...vw,
        columns: xw.columns
      } : "upright" === dw ? Ow : vw
    }

    function Mw(ww, dw) {
      return Yw(ww) ? dw.maxRows : Math.min(dw.maxRows, function(ww, dw) {
        let {
          columns: xw
        } = dw, sw = 1;
        for (const {
            categoryKey: Kw,
            tab: ow
          }
          of bw(ww)) Sw(ow) || (sw = Math.max(sw, Iw(ww[Kw].items, xw)));
        return sw
      }(ww, dw))
    }

    function nw(ww, dw, xw) {
      const sw = new Map;
      for (const {
          categoryKey: Kw,
          tab: ow
        }
        of bw(ww)) {
        if (Sw(ow)) continue;
        const vw = ww[Kw].items,
          Ow = Math.max(1, Iw(vw, dw.columns, Nw(ww, Kw, xw))),
          Ww = Pw(vw) ? Ow : 0;
        sw.set(`${Ow}:${Ww}`, {
          rows: Ow,
          chipRows: Ww
        })
      }
      return [...sw.values()]
    }

    function Vw(ww, dw, xw) {
      return `max(${[{rows:Mw(ww,dw),chipRows:0},...nw(ww,dw,xw)].map((ww=>{let{rows:dw,chipRows:xw}=ww;return`
      $ {
        dw
      }*
      var (--bwTileH) + $ {
        xw
      }*
      var (--bwChipH) + $ {
        dw - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function Iw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const sw = null !== xw && void 0 !== xw ? xw : Math.ceil(Ew(ww).length / dw);
      return fw(ww).length > 0 ? sw + 1 : sw
    }

    function Nw(ww, dw, xw) {
      var sw;
      const Kw = Yw(ww);
      return "upright" === xw && Kw && null !== (sw = ww[dw].bedwars) && void 0 !== sw && sw.transposeUpright ? Kw.columns : null
    }

    function Pw(ww) {
      return Object.values(ww).some((ww => {
        var dw;
        return void 0 !== (null === (dw = ww.bedwars) || void 0 === dw ? void 0 : dw.chipIn)
      }))
    }

    function yw(ww, dw) {
      const xw = ww.bedwars;
      return null !== xw && void 0 !== xw && xw.lost ? "lost" : !1 === ww.canBuy || null !== xw && void 0 !== xw && xw.tiers && xw.tiers.owned >= xw.tiers.total ? "done" : dw ? "buy" : "short"
    }

    function Ew(ww) {
      return (0, Kw.m)(ww).filter((dw => {
        var xw;
        return !(null !== (xw = ww[dw].bedwars) && void 0 !== xw && xw.board)
      }))
    }

    function fw(ww) {
      const dw = [];
      for (const Kw of sw.g)
        for (const sw in ww) {
          var xw;
          (null === (xw = ww[sw].bedwars) || void 0 === xw ? void 0 : xw.board) === Kw && dw.push({
            stat: Kw,
            itemKey: sw
          })
        }
      return dw
    }
    const Jw = ["quickBuy", "luckyBlocks"];

    function pw(ww) {
      return null !== ww && Jw.includes(ww)
    }

    function Tw(ww) {
      var dw;
      return null !== (dw = Dw(ww, pw)) && void 0 !== dw ? dw : Dw(ww, (ww => "upgrades" === ww))
    }

    function Uw(ww, dw) {
      const xw = Dw(ww, pw);
      return null !== xw && Object.values(ww[xw].items).some(dw)
    }

    function iw(ww, dw) {
      return Hw(ww) ? {
        opens: Tw(ww),
        goldDot: Uw(ww, dw)
      } : null
    }
  },
  39810: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Mw
    });
    xw(39819);
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(39808);

    function Ow(ww, dw) {
      return Math.max(1, Math.round(ww * dw))
    }

    function Ww(ww, dw) {
      const xw = dw * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        sw = function(ww, dw) {
          if (ww.lines) return Ow(ww.lineThickness, dw) % 2;
          if (ww.dot) return Ow(ww.dotSize, dw) % 2;
          return Sw(ww, dw) % 2
        }(ww, dw),
        Kw = Cw(ww.lineThickness * xw, sw),
        ow = Ow(ww.lineLength, xw),
        vw = Math.round(ww.gap * xw),
        Ww = ww.outline > 0 ? Ow(ww.outline, xw) : 0,
        bw = [];
      if (ww.lines && (bw.push({
          x: Kw + vw,
          y: 0,
          w: ow,
          h: Kw,
          arm: "right"
        }), bw.push({
          x: -vw - ow,
          y: 0,
          w: ow,
          h: Kw,
          arm: "left"
        }), bw.push({
          x: 0,
          y: Kw + vw,
          w: Kw,
          h: ow,
          arm: "down"
        }), ww.tStyle || bw.push({
          x: 0,
          y: -vw - ow,
          w: Kw,
          h: ow,
          arm: "up"
        }), 0 === vw && bw.push({
          x: 0,
          y: 0,
          w: Kw,
          h: Kw
        })), ww.dot) {
        const dw = Cw(ww.dotSize * xw, sw),
          ow = ww.lines && 0 === vw && ww.dotSize > ww.lineThickness ? Math.max(dw, Kw + 2) : dw,
          Ow = (Kw - ow) / 2;
        bw.push({
          x: Ow,
          y: Ow,
          w: ow,
          h: ow
        })
      }
      const mw = bw.map((ww => ({
        ...ww,
        x: ww.x - Ww,
        y: ww.y - Ww,
        w: ww.w + 2 * Ww,
        h: ww.h + 2 * Ww
      })));
      let Dw = null,
        Yw = null;
      if (ww.circle) {
        const dw = Ow(ww.circleThickness, xw),
          ow = function(ww, dw) {
            return ww + (ww % 2 === dw ? 0 : 1)
          }(Sw(ww, xw), sw),
          vw = (Kw - ow) / 2;
        Dw = Hw(vw, ow, dw), Ww > 0 && (Yw = Hw(vw - Ww, ow + 2 * Ww, dw + 2 * Ww))
      }
      return {
        cell: Kw,
        fills: bw,
        outlines: Ww > 0 ? mw : [],
        ring: Dw,
        ringOutline: Yw
      }
    }

    function Sw(ww, dw) {
      return Math.round(ww.circleRadius * dw * 2 + Ow(ww.circleThickness, dw))
    }

    function Cw(ww, dw) {
      return Math.max(2 - dw, 2 * Math.round((ww - dw) / 2) + dw)
    }

    function Hw(ww, dw, xw) {
      const sw = 2 * xw >= dw - 1;
      return {
        x: ww,
        y: ww,
        size: dw,
        border: Math.min(xw, Math.floor(dw / 2)),
        filled: sw
      }
    }
    var bw = xw(1446);
    const mw = 1.4,
      Dw = .999,
      Yw = .001;

    function tw(ww) {
      return String(ww ? Dw : Yw)
    }

    function Mw(ww) {
      return "classic" === ww.settings.style ? (0, bw.jsx)(Iw, {
        ...ww
      }) : (0, bw.jsx)(pw, {
        ...ww
      })
    }
    const nw = .125;

    function Vw(ww, dw) {
      const xw = {};
      if (ww.color !== vw.e.color && (xw.color = (0, vw.i)(ww.color)), ww.opacity !== vw.e.opacity && (xw.opacity = ww.opacity / 100), ww.outline !== vw.e.outline || ww.outlineColor !== vw.e.outlineColor) {
        const dw = ww.outline,
          sw = (0, vw.i)(ww.outlineColor);
        xw.textShadow = dw > 0 ? `-${dw}px 0 ${sw}, 0 ${dw}px ${sw}, ${dw}px 0 ${sw}, 0 -${dw}px ${sw}` : "none"
      }
      if (ww.size !== vw.e.size) {
        const sw = ww.size / 100;
        xw.fontSize = dw ? `calc(max(1.3rem, 18px) * ${sw})` : `calc(1.3rem * ${sw})`, xw.marginTop = `-${nw}em`, xw.transformOrigin = `50% calc(50% + ${nw}em)`
      }
      return xw
    }

    function Iw(ww) {
      let {
        settings: dw,
        touch: xw,
        inPreview: sw,
        inEditor: vw,
        pressed: Ow = !1,
        pressRef: Ww
      } = ww;
      const Sw = (0, ow.useRef)(null),
        Cw = (0, ow.useRef)(null),
        Hw = void 0 !== Ww && dw.growOnClick;
      (0, ow.useLayoutEffect)((() => {
        if (Ww && Hw) return Ww.current = ww => {
          Sw.current && Cw.current && (Sw.current.style.opacity = tw(!ww), Cw.current.style.opacity = tw(ww))
        }, () => {
          Ww.current = null
        }
      }), [Ww, Hw]);
      const Dw = ww => (0, bw.jsx)("div", {
        className: Kw()("Crosshair", {
          Touch: xw,
          CrosshairInPreview: sw,
          CrosshairInEditor: vw || sw
        }),
        style: {
          transform: ww ? `scale(${mw})` : "scale(1)",
          ...Vw(dw, xw)
        },
        children: "+"
      });
      return Hw ? (0, bw.jsxs)(bw.Fragment, {
        children: [(0, bw.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Sw,
          style: {
            opacity: tw(!Ow)
          },
          children: Dw(!1)
        }), (0, bw.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Cw,
          style: {
            opacity: tw(Ow)
          },
          children: Dw(!0)
        })]
      }) : Dw(Ow && dw.growOnClick)
    }

    function Nw(ww, dw) {
      return ww / dw + "px"
    }

    function Pw(ww, dw, xw, sw) {
      return {
        ...fw(ww, dw, xw),
        width: Nw(ww.w, xw),
        height: Nw(ww.h, xw),
        background: sw
      }
    }

    function yw(ww, dw, xw) {
      return {
        left: Nw(ww.x, dw),
        top: Nw(ww.y, dw),
        width: Nw(ww.size, dw),
        height: Nw(ww.size, dw),
        borderWidth: Nw(ww.border, dw),
        borderColor: xw,
        background: ww.filled ? xw : void 0
      }
    }
    const Ew = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function fw(ww, dw, xw) {
      const [sw, Kw] = ww.arm ? Ew[ww.arm] : [0, 0], ow = Math.round(dw * xw);
      return {
        left: Nw(ww.x + sw * ow, xw),
        top: Nw(ww.y + Kw * ow, xw)
      }
    }

    function Jw(ww) {
      return ww.arm ? {
        "data-arm": ww.arm,
        "data-x": ww.x,
        "data-y": ww.y
      } : {}
    }

    function pw(ww) {
      let {
        settings: dw,
        inPreview: xw,
        inEditor: sw,
        pressed: Ow = !1,
        spread: Sw,
        spreadRef: Cw
      } = ww;
      const Hw = (0, ow.useRef)(null),
        {
          box: Dw,
          dpr: Yw
        } = function(ww) {
          const [dw, xw] = (0, ow.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, ow.useLayoutEffect)((() => {
            const dw = ww.current;
            if (!dw) return;
            const sw = () => {
              const ww = dw.getBoundingClientRect(),
                sw = window.devicePixelRatio || 1;
              xw((dw => dw.dpr === sw && dw.box.left === ww.left && dw.box.top === ww.top && dw.box.width === ww.width && dw.box.height === ww.height ? dw : {
                box: {
                  left: ww.left,
                  top: ww.top,
                  width: ww.width,
                  height: ww.height
                },
                dpr: sw
              }))
            };
            sw();
            const Kw = new ResizeObserver(sw);
            return Kw.observe(dw), window.addEventListener("resize", sw), window.addEventListener("scroll", sw, !0), () => {
              Kw.disconnect(), window.removeEventListener("resize", sw), window.removeEventListener("scroll", sw, !0)
            }
          }), [ww]), dw
        }(Hw),
        tw = (0, ow.useRef)(Yw);
      tw.current = Yw;
      const Mw = Ww(dw, Yw, Ow && dw.growOnClick ? mw : 1),
        nw = function(ww, dw, xw) {
          const sw = Math.round((ww.left + ww.width / 2) * xw - dw / 2),
            Kw = Math.round((ww.top + ww.height / 2) * xw - dw / 2);
          return {
            x: sw / xw - ww.left,
            y: Kw / xw - ww.top
          }
        }(Dw, Mw.cell, Yw),
        Vw = (0, vw.i)(dw.color),
        Iw = (0, vw.i)(dw.outlineColor),
        Nw = (0, ow.useRef)(0);
      (0, ow.useLayoutEffect)((() => {
        if (Cw) return Cw.current = ww => {
          var dw;
          Nw.current = ww, null === (dw = Hw.current) || void 0 === dw || dw.querySelectorAll("[data-arm]").forEach((dw => {
            Object.assign(dw.style, fw(function(ww) {
              return {
                x: Number(ww.dataset.x),
                y: Number(ww.dataset.y),
                arm: ww.dataset.arm
              }
            }(dw), ww, tw.current))
          }))
        }, () => {
          Cw.current = null
        }
      }), [Cw]);
      const Ew = null !== Sw && void 0 !== Sw ? Sw : Nw.current;
      return (0, bw.jsx)("div", {
        ref: Hw,
        className: Kw()("CrosshairShapes", {
          CrosshairInPreview: xw,
          CrosshairInEditor: sw || xw,
          CrosshairSpreads: void 0 !== Cw
        }),
        children: (0, bw.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: nw.x,
            top: nw.y,
            opacity: dw.opacity / 100
          },
          children: (0, bw.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Mw.ringOutline && (0, bw.jsx)("div", {
              className: "CrosshairRing",
              style: yw(Mw.ringOutline, Yw, Iw)
            }), Mw.outlines.map(((ww, dw) => (0, bw.jsx)("div", {
              className: "CrosshairPart",
              ...Jw(ww),
              style: Pw(ww, Ew, Yw, Iw)
            }, `o${dw}`))), Mw.ring && (0, bw.jsx)("div", {
              className: "CrosshairRing",
              style: yw(Mw.ring, Yw, Vw)
            }), Mw.fills.map(((ww, dw) => (0, bw.jsx)("div", {
              className: "CrosshairPart",
              ...Jw(ww),
              style: Pw(ww, Ew, Yw, Vw)
            }, `f${dw}`)))]
          })
        })
      })
    }
  },
  39828: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      d: () => tw,
      g: () => Yw
    });
    var sw = xw(39808);
    const Kw = "XH1-",
      ow = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      vw = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Ow = ["color", "outlineColor"],
      Ww = 1 + 3 * Ow.length + vw.length + 1,
      Sw = Math.ceil(8 * Ww / Math.log2(62)),
      Cw = Kw.length + Sw;

    function Hw(ww) {
      let dw = 90;
      for (const xw of ww) dw = 31 * dw + xw & 255;
      return dw
    }
    const bw = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      mw = BigInt(bw.length);

    function Dw(ww, dw) {
      let xw = 0n;
      for (const Kw of ww) {
        const ww = bw.indexOf(Kw);
        if (ww < 0) return null;
        xw = xw * mw + BigInt(ww)
      }
      if (xw >> BigInt(8 * dw) !== 0n) return null;
      const sw = [];
      for (let Kw = 0; Kw < dw; Kw++) sw.unshift(Number(0xffn & xw)), xw >>= 8n;
      return sw
    }

    function Yw(ww) {
      let dw = "shapes" === ww.style ? 1 : 0;
      ow.forEach(((xw, sw) => {
        ww[xw] && (dw |= 1 << sw + 1)
      }));
      const xw = [dw];
      for (const Kw of Ow) {
        const dw = (0, sw.h)(Kw, ww[Kw]);
        xw.push(dw >> 16 & 255, dw >> 8 & 255, 255 & dw)
      }
      for (const Kw of vw) {
        const {
          min: dw,
          step: ow
        } = sw.b[Kw];
        xw.push(Math.round(((0, sw.h)(Kw, ww[Kw]) - dw) / ow))
      }
      return xw.push(Hw(xw)), Kw + function(ww, dw) {
        let xw = 0n;
        for (const Kw of ww) xw = xw << 8n | BigInt(Kw);
        let sw = "";
        for (let Kw = 0; Kw < dw; Kw++) sw = bw[Number(xw % mw)] + sw, xw /= mw;
        return sw
      }(xw, Sw)
    }

    function tw(ww) {
      for (const dw of ww.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Sw}})`, "gi"))) {
        const ww = Mw(Dw(dw[1], Ww));
        if (ww) return ww
      }
      return null
    }

    function Mw(ww) {
      if (!ww || ww.length !== Ww || Hw(ww.slice(0, -1)) !== ww[ww.length - 1]) return null;
      const dw = ww[0],
        xw = {
          ...sw.e,
          style: 1 & dw ? "shapes" : "classic"
        };
      ow.forEach(((ww, sw) => {
        xw[ww] = 0 !== (dw & 1 << sw + 1)
      }));
      let Kw = 1;
      for (const sw of Ow) xw[sw] = ww[Kw] << 16 | ww[Kw + 1] << 8 | ww[Kw + 2], Kw += 3;
      for (const ow of vw) {
        const {
          min: dw,
          step: vw
        } = sw.b[ow];
        xw[ow] = (0, sw.h)(ow, dw + ww[Kw] * vw), Kw++
      }
      return xw
    }
  },
  39808: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      h: () => ow,
      i: () => Sw,
      k: () => Ww,
      n: () => Cw,
      r: () => Ow,
      u: () => vw
    });
    const sw = {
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
      Kw = Object.freeze({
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

    function ow(ww, dw) {
      var xw;
      const {
        min: ow,
        max: vw,
        step: Ow
      } = sw[ww];
      if (!Number.isFinite(dw)) return Kw[ww];
      const Ww = (null !== (xw = String(Ow).split(".")[1]) && void 0 !== xw ? xw : "").length,
        Sw = Number((Math.round(dw / Ow) * Ow).toFixed(Ww));
      return Math.min(vw, Math.max(ow, Sw))
    }

    function vw(ww, dw, xw) {
      const sw = "number" === typeof xw ? ow(dw, xw) : xw;
      return {
        ...ww,
        [dw]: sw
      }
    }

    function Ow(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Kw).every((sw => xw.includes(sw) || ww[sw] === dw[sw]))
    }

    function Ww(ww) {
      return Ow(ww, Kw)
    }

    function Sw(ww) {
      return `#${ww.toString(16).padStart(6,"0")}`
    }

    function Cw(ww) {
      const dw = /^#?([0-9a-f]{6})$/i.exec(ww.trim());
      return dw ? parseInt(dw[1], 16) : null
    }
  },
  39837: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      e: () => Hw,
      i: () => bw,
      j: () => mw
    });
    var sw = xw(66),
      Kw = xw(30),
      ow = xw(39828),
      vw = xw(39808);
    const Ow = "crosshairCode";
    let Ww = null;
    const Sw = new Set;

    function Cw() {
      if (null === Ww) {
        var ww;
        const dw = Kw.k.getItem(Ow);
        Ww = null !== (ww = "string" === typeof dw ? (0, ow.d)(dw) : null) && void 0 !== ww ? ww : vw.e
      }
      return Ww
    }

    function Hw(ww) {
      Ww = ww, (0, vw.k)(ww) ? Kw.k.removeItem(Ow) : Kw.k.setItem(Ow, (0, ow.g)(ww));
      for (const dw of Sw) dw()
    }

    function bw(ww) {
      return Sw.add(ww), () => {
        Sw.delete(ww)
      }
    }

    function mw() {
      const [ww, dw] = (0, sw.useState)(Cw);
      return (0, sw.useEffect)((() => {
        const ww = () => {
          dw(Cw())
        };
        return ww(), bw(ww)
      }), []), ww
    }
  },
  39769: (ww, dw, xw) => {
    function sw(ww, dw) {
      return dw || "hotbar" !== ww
    }

    function Kw(ww, dw) {
      const xw = ww.hudInfoPosition;
      return null !== xw && sw(xw, dw) ? xw : "bottomLeft"
    }
    xw.d(dw, {
      c: () => sw,
      e: () => Kw
    })
  },
  39662: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      h: () => Ow,
      k: () => ow,
      l: () => Ww
    });
    var sw = xw(66),
      Kw = xw(77);
    const ow = (0, sw.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      vw = (0, sw.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Ow(ww) {
      let {
        children: dw
      } = ww;
      const xw = (0, sw.useContext)(ow).page;
      return null === xw ? null : (0, Kw.createPortal)(dw, xw)
    }

    function Ww(ww) {
      const dw = (0, sw.useContext)(vw);
      (0, sw.useLayoutEffect)((() => {
        if (ww) return dw((ww => ww + 1)), () => {
          dw((ww => ww - 1))
        }
      }), [ww, dw])
    }
  },
  39680: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow
    });
    var sw = xw(1943),
      Kw = xw(1446);

    function ow(ww) {
      let {
        icon: dw
      } = ww;
      return "string" === typeof dw ? (0, Kw.jsx)(sw.b, {
        name: dw
      }) : (0, Kw.jsx)(dw, {})
    }
  },
  11070: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Hw
    });
    var sw = xw(66);
    const Kw = "data-tab-swipe-ignore",
      ow = {
        [Kw]: ""
      },
      vw = 60,
      Ow = 2.5,
      Ww = 700,
      Sw = 24,
      Cw = `input, textarea, select, [contenteditable], [${Kw}]`;

    function Hw(ww, dw, xw) {
      const Kw = (0, sw.useRef)(xw);
      Kw.current = xw, (0, sw.useEffect)((() => {
        const xw = ww.current;
        if (!dw || null === xw) return;
        let sw = null;
        const ow = ww => {
            sw = null;
            const dw = ww.touches[0];
            1 !== ww.touches.length || !(ww.target instanceof Element) || dw.clientX < Sw || dw.clientX > window.innerWidth - Sw || null !== ww.target.closest(Cw) || (sw = {
              x: dw.clientX,
              y: dw.clientY,
              time: ww.timeStamp,
              target: ww.target
            })
          },
          Hw = ww => {
            const dw = sw;
            if (sw = null, null === dw || ww.touches.length > 0 || ww.timeStamp - dw.time > Ww) return;
            const ow = ww.changedTouches[0],
              Sw = ow.clientX - dw.x,
              Cw = ow.clientY - dw.y;
            Math.abs(Sw) >= vw && Math.abs(Sw) >= Ow * Math.abs(Cw) && ! function(ww, dw) {
              for (let xw = ww; null !== xw && xw !== dw; xw = xw.parentElement)
                if (xw.scrollWidth > xw.clientWidth + 1) {
                  const ww = getComputedStyle(xw).overflowX;
                  if ("auto" === ww || "scroll" === ww) return !0
                } return !1
            }(dw.target, xw) && Kw.current(Sw < 0 ? 1 : -1)
          },
          bw = () => {
            sw = null
          };
        return xw.addEventListener("touchstart", ow, {
          passive: !0
        }), xw.addEventListener("touchend", Hw, {
          passive: !0
        }), xw.addEventListener("touchcancel", bw, {
          passive: !0
        }), () => {
          xw.removeEventListener("touchstart", ow), xw.removeEventListener("touchend", Hw), xw.removeEventListener("touchcancel", bw)
        }
      }), [ww, dw])
    }
  },
  39758: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      f: () => sw
    });
    const sw = "image/jpeg",
      Kw = "jpg"
  },
  39763: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ww,
      d: () => Sw,
      h: () => Cw
    });
    var sw = xw(2488),
      Kw = xw(6768),
      ow = xw(106),
      vw = xw(2582),
      Ow = xw(39758);

    function Ww() {
      return !(0, ow.isMobileApp)() || sw.appBridge.supports("photos")
    }
    async function Sw(ww) {
      var dw, xw;
      if ((0, ow.isMobileApp)()) {
        const {
          saved: dw
        } = await sw.appBridge.request("photos.save", {
          data: await (0, Kw.d)(ww),
          mimeType: Ow.f
        });
        return dw ? "saved" : "denied"
      }
      return (0, ow.isIOS)() && null !== (dw = (xw = navigator).canShare) && void 0 !== dw && dw.call(xw, {
        files: [ww]
      }) ? Cw(ww) : ((0, vw.e)(ww, ww.name), "saved")
    }
    async function Cw(ww) {
      try {
        return await navigator.share({
          files: [ww]
        }), "shared"
      } catch (dw) {
        if (dw instanceof DOMException && "AbortError" === dw.name) return "Sw";
        if (dw instanceof DOMException && "NotAllowedError" === dw.name) return "needsTap";
        throw dw
      }
    }
  },
  39751: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Dw,
      h: () => Yw,
      j: () => tw,
      l: () => Mw
    });
    var sw = xw(14),
      Kw = xw(39709),
      ow = xw(2303),
      vw = xw(13607);
    const Ow = 64,
      Ww = 8;
    async function Sw(ww) {
      try {
        const dw = await createImageBitmap(ww, {
          resizeWidth: Ow,
          resizeHeight: Ow,
          resizeQuality: "high"
        });
        try {
          const ww = document.createElement("canvas");
          ww.width = Ow, ww.height = Ow;
          const xw = ww.getContext("2d", {
            willReadFrequently: !0
          });
          return xw.drawImage(dw, 0, 0, Ow, Ow),
            function(ww) {
              for (let dw = 0; dw < ww.length; dw += 4)
                if (ww[dw] > Ww || ww[dw + 1] > Ww || ww[dw + 2] > Ww) return !1;
              return !0
            }(xw.getImageData(0, 0, Ow, Ow).data)
        } finally {
          dw.close()
        }
      } catch (dw) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", dw), !1
      }
    }
    var Cw = xw(39758);
    const Hw = 8294400,
      bw = .92,
      mw = 3;
    class Dw extends Error {
      constructor(ww) {
        super(`The photo came out blank ${ww} times`), this.name = "BlankPhotoError"
      }
    }

    function Yw() {
      (0, ow.i)(), sw.c.set({
        screenshotMode: !0
      })
    }

    function tw() {
      sw.c.set({
        screenshotMode: !1
      })
    }
    async function Mw() {
      const ww = performance.now(),
        dw = await async function(ww, dw) {
          let xw = 0;
          for (; xw < mw;) {
            let Kw;
            try {
              Kw = await ww()
            } catch (sw) {
              if (0 === xw) throw sw;
              return {
                outcome: "failed",
                error: sw,
                blanks: xw
              }
            }
            if (!await dw(Kw)) return {
              outcome: "saved",
              blob: Kw,
              blanks: xw
            };
            xw++
          }
          return {
            outcome: "refused",
            blanks: xw
          }
        }((async () => {
          const {
            width: ww,
            height: dw,
            scale: xw
          } = function(ww, dw, xw) {
            const sw = Math.max(1, ww),
              Kw = Math.max(1, dw),
              ow = Math.min(Math.max(1, xw), Math.sqrt(Hw / (sw * Kw)));
            return {
              width: Math.round(sw * ow),
              height: Math.round(Kw * ow),
              scale: ow
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Kw.devTools.capturePhoto(ww, dw, {
            scale: xw,
            type: Cw.f,
            quality: bw
          })).blob
        }), Sw);
      if (dw.blanks > 0) {
        const sw = (0, vw.b)();
        xw.e(355).then((() => xw(45108))).then((xw => {
          let {
            reportBlankPhoto: Kw
          } = xw;
          Kw(dw.blanks, dw.outcome, ww, sw)
        })).catch((ww => {
          console.warn("Screenshot mode: couldn't report a blank photo", ww)
        }))
      }
      switch (dw.outcome) {
        case "saved":
          return new File([dw.blob], function(ww) {
            const dw = ww => String(ww).padStart(2, "0"),
              xw = `${ww.getFullYear()}${dw(ww.getMonth()+1)}${dw(ww.getDate())}`,
              sw = `${dw(ww.getHours())}${dw(ww.getMinutes())}${dw(ww.getSeconds())}`;
            return `bloxd-${xw}-${sw}.${Cw.e}`
          }(new Date), {
            type: Cw.f
          });
        case "refused":
          throw new Dw(dw.blanks);
        case "failed":
          throw dw.error
      }
    }
  },
  39898: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      f: () => ow,
      h: () => Kw,
      l: () => Ww,
      m: () => vw
    });
    var sw = xw(476);

    function Kw(ww, dw) {
      return !(0, sw.J)(dw) && !(0, sw.J)(ww) && dw in ww
    }

    function ow(ww, dw, xw) {
      var Kw, ow;
      return (isNaN(xw) || (0, sw.J)(dw.currency) || !(0, sw.J)(ww) && dw.currency in ww && xw <= ww[dw.currency].amount) && (null === (Kw = dw.canBuy) || void 0 === Kw || Kw) && !(null !== (ow = dw.hidden) && void 0 !== ow && ow)
    }

    function vw(ww) {
      return ww ? Object.keys(ww).sort(((dw, xw) => {
        var sw, Kw, ow, vw;
        const Ow = (null !== (sw = null === (Kw = ww[xw]) || void 0 === Kw ? void 0 : Kw.sortPriority) && void 0 !== sw ? sw : 0) - (null !== (ow = null === (vw = ww[dw]) || void 0 === vw ? void 0 : vw.sortPriority) && void 0 !== ow ? ow : 0);
        return 0 !== Ow ? Ow : dw.localeCompare(xw)
      })) : []
    }
    const Ow = 3e3,
      Ww = "openShopOnCategory"
  },
  40093: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      h: () => Ow
    });
    var sw = xw(66),
      Kw = xw(8261),
      ow = xw(106),
      vw = xw(2877);

    function Ow(ww, dw, xw, vw) {
      (0, sw.useEffect)((() => {
        var sw;
        const Ow = (0, Kw.c)();
        if (!dw || null === Ow || (0, ow.isMobileApp)()) return;
        const Ww = null === (sw = ww.current) || void 0 === sw ? void 0 : sw.querySelector(xw);
        return Ww ? Ow(Ww, vw) : void 0
      }), [ww, dw, xw, vw])
    }

    function Ww(ww) {
      const dw = (0, sw.useRef)(null);
      return Ow(dw, ww, ".InvenBody", (0, vw.j)("inventory", (ww => null !== ww.chest)) ? "chest" : "inventory"), dw
    }
  },
  13425: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      g: () => sw
    });
    const sw = "controllerOpenKeyboard",
      Kw = "controllerKeyboardVisible"
  },
  13539: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Mw,
      d: () => Nw,
      e: () => Iw,
      f: () => Vw,
      g: () => Pw,
      k: () => yw
    });
    var sw = xw(161),
      Kw = xw(66),
      ow = xw(2038),
      vw = xw(1567),
      Ow = xw(17),
      Ww = xw(30),
      Sw = xw(13536);
    const Cw = "quickChatPhrases",
      Hw = "quickChatCustomPhrasesChanged",
      bw = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      mw = ww => {
        if ("string" !== typeof ww) return null;
        const dw = ww.trim().slice(0, sw.zc).trim();
        return "" === dw || dw.startsWith("/") ? null : dw
      },
      Dw = ww => {
        const dw = {};
        if (!Array.isArray(ww)) return dw;
        for (const xw of ww) {
          if (!Array.isArray(xw)) continue;
          const ww = Sw.g.find((ww => bw[ww] === xw[0])),
            sw = mw(xw[1]);
          void 0 !== ww && null !== sw && (dw[ww] = sw)
        }
        return dw
      };
    let Yw = Dw(Ww.k.getItem(Cw));
    const tw = () => {
      Yw = Dw(Ww.k.getItem(Cw))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ww => {
      ww.key !== Ww.k.userKeyToStorageKey(Cw) && null !== ww.key || (tw(), Ow.m.Mb(Hw, Yw))
    }));
    const Mw = () => Yw,
      nw = ww => {
        Yw = ww;
        const dw = (ww => Sw.g.flatMap((dw => {
          const xw = ww[dw];
          return void 0 === xw ? [] : [
            [bw[dw], xw]
          ]
        })))(ww);
        0 === dw.length ? Ww.k.removeItem(Cw) : Ww.k.setItem(Cw, dw), Ow.m.Mb(Hw, ww)
      },
      Vw = (ww, dw, xw) => {
        const sw = mw(dw),
          Kw = {
            ...Yw
          };
        null === sw || sw === xw ? delete Kw[ww] : Kw[ww] = sw, Kw[ww] !== Yw[ww] && nw(Kw)
      },
      Iw = ww => {
        if (void 0 !== Yw[ww]) {
          const dw = {
            ...Yw
          };
          delete dw[ww], nw(dw)
        }
      },
      Nw = () => {
        Object.keys(Yw).length > 0 && nw({})
      },
      Pw = () => (0, ow.j)(Hw, Yw),
      yw = () => {
        const {
          t: ww
        } = (0, vw.I)(), dw = Pw();
        return (0, Kw.useMemo)((() => Sw.g.map((xw => {
          var sw;
          return null !== (sw = dw[xw]) && void 0 !== sw ? sw : ww(xw)
        }))), [ww, dw])
      }
  },
  13536: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      g: () => sw,
      j: () => Kw
    });
    const sw = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Kw = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ww) {
          return !(ww - this.lastSendMs < 2e3) && (this.lastSendMs = ww, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      ow = (ww, dw, xw) => {
        if (!ww.startsWith("/")) return [];
        const sw = [];
        for (let Kw = dw.length - 1; Kw >= 0 && sw.length < xw; Kw--) {
          const xw = dw[Kw].trim();
          xw.startsWith(ww) && xw !== ww && !sw.includes(xw) && sw.push(xw)
        }
        return sw
      }
  },
  13642: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(14),
      Kw = xw(3229),
      ow = xw(1897),
      vw = xw(1963),
      Ow = xw(7304);
    const Ww = async () => {
      if ((0, vw.i)()) {
        if (!0 !== await ow.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== sw.c.get("gameState")) return
      }
      const ww = await (0, Ow.e)();
      "stay" !== ww && "inGame" === sw.c.get("gameState") && ("save" === ww && (0, Ow.k)(), (0, Kw.f)())
    }
  },
  8261: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      d: () => Kw
    });
    let sw = null;

    function Kw(ww) {
      sw = ww
    }

    function ow() {
      return sw
    }
  },
  39716: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = new Set(["chunkBorders"])
  },
  39709: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      coreDevTools: () => Kw,
      devTools: () => ow
    });
    var sw = xw(1693);
    const Kw = {
      tools: xw(39716).e,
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
    const ow = new class {
      constructor() {
        this.host = Kw
      }
      setHost(ww) {
        this.host = null !== ww && void 0 !== ww ? ww : Kw
      }
      supports(ww) {
        return this.host.tools.has(ww)
      }
      downloadScene(ww, dw) {
        return this.host.downloadScene(ww, dw)
      }
      setAmbientLightIntensity(ww) {
        return this.host.setAmbientLightIntensity(ww)
      }
      capturePhoto(ww, dw, xw) {
        return this.host.capturePhoto(ww, dw, xw)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, sw.rb)((() => {
      ow.setHost(Kw)
    }))
  },
  39979: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Sw
    });
    var sw = xw(2185),
      Kw = xw(3805);

    function ow(ww) {
      var dw;
      return {
        ...Kw.c.store,
        yaw: Kw.c.store.yaw + (null !== (dw = sw.b[ww].previewYaw) && void 0 !== dw ? dw : 0)
      }
    }

    function vw(ww, dw) {
      ww instanceof Promise ? ww.then(dw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : dw(ww)
    }
    class Ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, vw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var dw;
        this.view = ww, null === (dw = this.opened) || void 0 === dw || dw.show(ww)
      }
      resize(ww, dw) {
        var xw;
        this.size = {
          width: ww,
          height: dw
        }, null === (xw = this.opened) || void 0 === xw || xw.resize(ww, dw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Ww {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), vw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [dw, xw] of this.cosmetics) ww.setCosmetic(dw, xw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.sceneShown && ww.showScene(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, dw) {
        var xw;
        this.cosmetics.set(ww, dw), null === (xw = this.opened) || void 0 === xw || xw.setCosmetic(ww, dw)
      }
      setNametag(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setNametag(ww)
      }
      playEmote(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.playEmote(ww)
      }
      setArmour(ww) {
        var dw;
        this.armour = ww, null === (dw = this.opened) || void 0 === dw || dw.setArmour(ww)
      }
      showScene(ww) {
        var dw;
        this.sceneShown = ww, null === (dw = this.opened) || void 0 === dw || dw.showScene(ww)
      }
      setParked(ww) {
        var dw;
        this.parked = ww, null === (dw = this.opened) || void 0 === dw || dw.setParked(ww)
      }
      setStill(ww) {
        var dw;
        this.still = ww, null === (dw = this.opened) || void 0 === dw || dw.setStill(ww)
      }
      setOrbit(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var dw;
        await this.ready, await (null === (dw = this.opened) || void 0 === dw ? void 0 : dw.untilDrawn(ww))
      }
      async untilShown() {
        var ww, dw;
        await this.ready, await (null === (ww = this.opened) || void 0 === ww || null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww))
      }
      lastShown() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.lastShown()) && void 0 !== ww ? ww : null
      }
      drawWaitState() {
        var ww, dw, xw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (dw = (xw = this.opened).drawWaitState) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw || null === (xw = dw.cantDraw) || void 0 === xw ? void 0 : xw.call(dw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        this.size = xw, null === (ww = this.opened) || void 0 === ww || ww.resize(...xw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Sw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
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
      openMob(ww) {
        return new Ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new Ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new Ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      openCharacter(ww, dw) {
        return new Ww(this.current().openCharacter(ww, dw))
      }
    }
  },
  39971: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw.b,
      h: () => ow,
      l: () => sw.e
    });
    var sw = xw(39979);
    class Kw {
      constructor() {
        this.client = "wasm"
      }
      open(ww) {
        return xw.e(234).then((() => xw(13719))).then((ww => ww.loadWasmPreviews())).then((() => {
          const dw = sw.e.hostNow();
          if (dw === this) throw new Error("the wasm client's previews set no host");
          return ww(dw)
        }))
      }
      openMob(ww) {
        return this.open((dw => dw.openMob(ww)))
      }
      openPet(ww) {
        return this.open((dw => dw.openPet(ww)))
      }
      openMobLineup(ww) {
        return this.open((dw => dw.openMobLineup(ww)))
      }
      openCharacter(ww, dw) {
        return this.open((xw => xw.openCharacter(ww, dw)))
      }
    }

    function ow(ww) {
      return sw.e.openMobLineup(ww)
    }
    sw.e.setDefaultHost((() => new Kw))
  },
  39885: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      h: () => ow
    });
    const sw = new Map;

    function Kw(ww) {
      var dw;
      return null === ww ? null : null !== (dw = sw.get(ww)) && void 0 !== dw ? dw : null
    }

    function ow(ww, dw) {
      return sw.set(ww, dw), () => {
        sw.get(ww) === dw && sw.delete(ww)
      }
    }
  },
  13685: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      h: () => Ww
    });
    var sw = xw(14),
      Kw = xw(1847),
      ow = xw(106);
    const vw = {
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

    function Ow() {
      return (0, ow.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ww = new class {
      constructor(ww) {
        this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ww, dw) {
        var xw;
        if (!this.deps.enabled()) return;
        const sw = vw[ww],
          Kw = null !== dw && void 0 !== dw ? dw : sw.pattern;
        if (null === Kw) return void console.warn("No vibration pattern for", ww);
        const ow = this.deps.now();
        ow - this.lastAnyAt < 40 && sw.priority < this.playingPriority || ow - (null !== (xw = this.lastAt.get(ww)) && void 0 !== xw ? xw : -1 / 0) < sw.minGapMs || ow < this.playingUntil && sw.priority < this.playingPriority || (this.lastAt.set(ww, ow), this.lastAnyAt = ow, this.playingUntil = ow + Kw.reduce(((ww, dw) => ww + dw), 0), this.playingPriority = sw.priority, this.deps.vibrate(Kw))
      }
    }({
      vibrate: ww => {
        navigator.vibrate([...ww])
      },
      now: () => performance.now(),
      enabled: () => Ow() && sw.c.get("isTouchScreen") && sw.c.get("clientEscMenuOptions").vibration && !(0, Kw.f)()
    })
  },
  8763: (ww, dw, xw) => {
    function sw(ww, dw) {
      return vw(ww, dw)
    }

    function Kw(ww, dw) {
      return vw(ow(ww), ow(dw))
    }

    function ow(ww) {
      var dw, xw, sw, Kw, ow;
      return {
        textureOverrides: null !== (dw = ww.textureOverrides) && void 0 !== dw ? dw : {},
        modelOverrides: null !== (xw = ww.modelOverrides) && void 0 !== xw ? xw : {},
        skyBoxes: null !== (sw = ww.skyBoxes) && void 0 !== sw ? sw : {},
        customCss: null !== (Kw = ww.customCss) && void 0 !== Kw ? Kw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ow = ww.animations) && void 0 !== ow ? ow : {}
      }
    }

    function vw(ww, dw) {
      if (ww === dw) return !0;
      if ("object" !== typeof ww || "object" !== typeof dw || null === ww || null === dw || Array.isArray(ww) !== Array.isArray(dw)) return !1;
      const xw = ww,
        sw = dw,
        Kw = Object.keys(xw);
      return Kw.length === Object.keys(sw).length && Kw.every((ww => Object.prototype.hasOwnProperty.call(sw, ww) && vw(xw[ww], sw[ww])))
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => sw
    })
  },
  8761: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      f: () => Ow
    });
    var sw = xw(3246),
      Kw = xw(8763);
    let ow = null;

    function vw(ww) {
      ow = {
        pack: ww.metaData.id === sw.c ? null : ww
      }
    }

    function Ow(ww) {
      return !(null === ow || !(0, Kw.e)(ow.pack, ww)) && (ow = null, !0)
    }
  },
  13534: (ww, dw, xw) => {
    function sw(ww, dw) {
      return !ww.hidden && (dw || !ww.isRewardedAd)
    }

    function Kw(ww) {
      return "object" === typeof ww ? ww.option : ww
    }

    function ow(ww, dw) {
      var xw;
      if ("dropdown" === (null === (xw = ww.userInput) || void 0 === xw ? void 0 : xw.type) && "object" === typeof ww.userInput.dropdownOptions[0]) {
        for (const xw of ww.userInput.dropdownOptions)
          if (Kw(xw) === dw) return "object" === typeof xw ? xw.cost : ww.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ww, "input:", dw)
      }
      return ww.cost
    }

    function vw(ww, dw, xw) {
      var sw;
      const Kw = null !== (sw = xw.excludedPlayers) && void 0 !== sw ? sw : [dw];
      return ww.filter((ww => !Kw.includes(ww)))
    }
    xw.d(dw, {
      d: () => ow,
      f: () => Kw,
      i: () => vw,
      k: () => sw
    })
  },
  39919: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw,
      g: () => Kw
    });
    const sw = "bedwarsQuickBuy",
      Kw = ["damage", "protection", "generator"]
  },
  39819: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);