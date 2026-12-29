export const id = 107;
export const ids = [107, 286, 287];
export const modules = {
  39760: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      e: () => Oh,
      h: () => vh,
      l: () => kh
    });
    var xh = Bh(133),
      Vh = Bh(39766);

    function kh(hh) {
      return Object.entries(hh).sort(((hh, bh) => bh[1] - hh[1]))
    }

    function Oh(hh, bh) {
      var Bh, xh;
      return null !== (Bh = null === bh || void 0 === bh || null === (xh = bh[hh]) || void 0 === xh ? void 0 : xh.icon) && void 0 !== Bh ? Bh : `${hh} Enchantment`
    }

    function vh(hh, bh) {
      var Bh;
      return `${hh}\xa0${null!==(Bh=(0,xh.A)(bh))&&void 0!==Bh?Bh:bh}`
    }

    function Zh(hh, bh, Bh) {
      const Zh = kh(bh),
        Rh = (0, xh.gb)(hh);
      Rh.push(hh ? "\n\n" : "\n");
      for (const [xh, Vh] of Zh) Rh.push({
        icon: Oh(xh, Bh),
        style: {
          fontSize: "1.5rem"
        }
      }), Rh.push({
        str: `${vh(xh,Vh)}\n`
      });
      Rh.push({
        str: "\n"
      });
      for (const [xh, kh] of Zh) {
        var nh, oh;
        const hh = Oh(xh, Bh),
          bh = null !== (nh = null === Bh || void 0 === Bh || null === (oh = Bh[xh]) || void 0 === oh ? void 0 : oh.description) && void 0 !== nh ? nh : (0, Vh.g)(xh);
        Rh.push({
          icon: hh,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Rh.push({
          str: bh,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Rh.push({
          str: "\n"
        })
      }
      return Rh
    }
  },
  39829: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th,
      f: () => oh,
      i: () => Wh,
      j: () => nh,
      k: () => Xh,
      l: () => Hh,
      m: () => Th,
      q: () => fh,
      t: () => Kh
    });
    var xh = Bh(402),
      Vh = Bh(747),
      kh = Bh(3643),
      Oh = Bh(5590),
      vh = Bh(39837),
      Zh = Bh(6950);
    const Rh = 420,
      nh = 200,
      oh = .146,
      Wh = 16;

    function Th(hh, bh) {
      const Bh = (hh - 2 * Wh) / Zh.c,
        xh = Math.floor(Math.min(bh, Rh, Bh));
      return xh >= nh ? xh : 0
    }

    function Hh(hh, bh) {
      const Bh = hh.slice(-xh.d.length),
        Vh = new Uint32Array(xh.d.length);
      for (let Oh = 0; Oh < xh.d.length; Oh++) {
        var kh;
        const hh = null !== (kh = Bh[Oh]) && void 0 !== kh ? kh : null,
          xh = null === hh ? void 0 : bh(hh.name);
        void 0 !== xh && (Vh[Oh] = xh | mh(hh) << 16)
      }
      return Vh
    }
    const th = 15;

    function fh(hh, bh, Bh) {
      return Bh || !hh && !bh ? "still" : hh && bh ? "glint_animated" : hh ? "glint" : "animated"
    }

    function Xh(hh) {
      return hh.some((hh => hh >>> 16 > 0))
    }

    function Kh(hh) {
      const bh = void 0 !== hh.pet && null !== (0, vh.h)(hh.pet),
        Bh = void 0 !== hh.aura && null !== (0, vh.g)(hh.aura);
      return !(!bh && !Bh) || Vh.y.some((bh => {
        var Bh, xh;
        const Vh = hh[bh],
          vh = void 0 === Vh || null === (Bh = (0, kh.j)(bh, Vh)) || void 0 === Bh ? void 0 : Bh.attachments;
        return null !== (xh = null === vh || void 0 === vh ? void 0 : vh.some((hh => {
          var bh;
          return void 0 !== hh.animation || void 0 !== (0, Oh.d)(null !== (bh = hh.texture) && void 0 !== bh ? bh : hh.modelGlb)
        }))) && void 0 !== xh && xh
      }))
    }

    function mh(hh) {
      var bh, Bh;
      const xh = null === hh || void 0 === hh || null === (bh = hh.attributes) || void 0 === bh || null === (Bh = bh.customAttributes) || void 0 === Bh ? void 0 : Bh.enchantmentTier,
        Vh = "string" === typeof xh ? /^Tier ([1-5])$/.exec(xh) : null;
      return null === Vh ? 0 : Number(Vh[1])
    }
  },
  39773: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Hh,
      d: () => ih,
      g: () => lh,
      h: () => oh,
      i: () => Wh,
      m: () => Ch,
      n: () => th,
      p: () => Xh,
      s: () => wh,
      t: () => Th,
      u: () => fh
    });
    var xh = Bh(402),
      Vh = Bh(429),
      kh = Bh(419),
      Oh = Bh(133),
      vh = Bh(4603),
      Zh = Bh(39775),
      Rh = Bh(5157),
      nh = Bh(39760);

    function oh(hh, bh) {
      var Bh;
      let {
        player: xh,
        chestOrCreative: Vh
      } = hh;
      var kh;
      return bh < xh.length ? null !== (kh = xh[bh]) && void 0 !== kh ? kh : null : null !== (Bh = Vh[bh - xh.length]) && void 0 !== Bh ? Bh : null
    }

    function Wh(hh, bh) {
      return hh.creative && !hh.chest && bh >= hh.player.length
    }

    function Th(hh, bh) {
      var Bh, Vh;
      const kh = hh.player.length;
      if (bh >= kh || !hh.chest) return [0, kh - xh.d.length];
      const [Oh, vh] = null !== (Bh = null === (Vh = (0, Zh.b)(hh.chest.type)) || void 0 === Vh ? void 0 : Vh.quickMoveRange) && void 0 !== Bh ? Bh : [0, hh.chest.numSlots];
      return [kh + Oh, kh + vh]
    }

    function Hh(hh) {
      var bh;
      return null !== (bh = hh.amount) && void 0 !== bh ? bh : 0
    }

    function th(hh) {
      return 0 === hh.button || void 0 === hh.button
    }

    function fh(hh) {
      return !!hh.shiftKey
    }

    function Xh(hh) {
      return "touches" in hh || "touch" === hh.pointerType || "pen" === hh.pointerType
    }
    const Kh = new Set,
      mh = 50;

    function wh(hh, bh) {
      var Bh;
      const xh = null === (Bh = hh[bh]) || void 0 === Bh ? void 0 : Bh.displayName;
      return (0, kh.K)(xh) ? "string" !== typeof bh ? "" : (!Kh.has(bh) && Kh.size < mh && (Kh.add(bh), console.warn(`No item called "${bh}", so its hover shows the name as given`)), bh) : xh
    }

    function lh(hh, bh, Bh) {
      var xh, Zh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, lh, Ch, ih;
      const Yh = hh.attributes,
        Qh = null !== (xh = null === (Zh = bh[hh.name]) || void 0 === Zh ? void 0 : Zh.rootName) && void 0 !== xh ? xh : hh.name,
        Lh = null !== (oh = null !== (Wh = Yh.customDisplayName) && void 0 !== Wh ? Wh : null === (Th = bh[hh.name]) || void 0 === Th ? void 0 : Th.displayName) && void 0 !== oh ? oh : wh(bh, Qh);
      let ph = Lh;
      const dh = null === (Hh = Yh.customAttributes) || void 0 === Hh ? void 0 : Hh.enchantmentTier;
      dh && (ph = (0, Oh.gb)(Lh, {
        colour: Oh.bb[dh]
      }));
      const Ih = null !== (th = null !== (fh = null !== (Xh = function(hh, bh) {
        var Bh;
        if (void 0 === hh || null !== (Bh = bh.customAttributes) && void 0 !== Bh && Bh.author) return hh;
        const xh = (0, Vh.Hc)(hh);
        return xh.every((hh => "string" === typeof hh)) ? hh : xh.map((hh => "string" === typeof hh ? hh : {
          icon: hh.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Yh.customDescription, Yh)) && void 0 !== Xh ? Xh : null === (Kh = bh[hh.name]) || void 0 === Kh ? void 0 : Kh.description) && void 0 !== fh ? fh : null === (mh = bh[Qh]) || void 0 === mh ? void 0 : mh.description) && void 0 !== th ? th : "";
      let Jh = Ih;
      if (null !== (lh = Yh.customAttributes) && void 0 !== lh && lh.enchantments) Jh = (0, nh.d)(Ih, Yh.customAttributes.enchantments, Yh.customAttributes.enchantmentData);
      else if (Bh[Qh]) Jh = (0, Oh.gb)(Ih), Jh.push({
        str: "\n"
      }), Jh.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Ch = Yh.customAttributes) && void 0 !== Ch && Ch.mobSettings) {
        var Sh, ah;
        const hh = Yh.customAttributes.mobSettings;
        var Nh, gh;
        if (Jh = [], (0, kh.K)(Yh.customAttributes.health) || (Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Jh.push({
            str: " "
          }), Jh.push({
            str: Yh.customAttributes.health.toString()
          }), (0, kh.K)(hh.maxHealth) || (Jh.push({
            str: "/"
          }), Jh.push({
            str: hh.maxHealth.toString()
          }))), !(0, kh.K)(hh.attackDamage) && hh.attackDamage > 0 && (Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Jh.push({
            str: " "
          }), Jh.push({
            str: hh.attackDamage.toString()
          })), !(0, kh.K)(hh.secondaryAttackDamage) && hh.secondaryAttackDamage > 0 && (Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Jh.push({
            str: " "
          }), Jh.push({
            str: hh.secondaryAttackDamage.toString()
          })), (0, kh.K)(hh.baseRunningSpeed) || (Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Jh.push({
            str: " "
          }), Jh.push({
            str: hh.baseRunningSpeed.toFixed(2)
          })), "Saddled" === hh.metaInfo) Jh.push({
          str: "\n"
        }), Jh.push({
          str: {
            translationKey: "general:has"
          }
        }), Jh.push({
          str: " "
        }), Jh.push({
          icon: null !== (Nh = null === (gh = hh.tameInfo) || void 0 === gh ? void 0 : gh.saddleItemName) && void 0 !== Nh ? Nh : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Jh.push({
            str: "\n"
          }), Jh.push({
            str: "\n"
          }), hh.petInfo && null !== (Sh = hh.tameInfo) && void 0 !== Sh && Sh.supportsFriendship) {
          const bh = vh.c.getIconsFromFriendshipPoints(hh.petInfo.friendshipPoints);
          for (const hh of bh) Jh.push({
            icon: hh,
            style: {
              fontSize: "1.5em"
            }
          });
          Jh.push({
            str: "\n"
          });
          const Bh = vh.c.getMobHungerLevel(hh.petInfo.lastFedAt, (0, Rh.C)());
          for (const hh of vh.c.hungerLevelIcons[Bh]) Jh.push({
            icon: hh,
            style: {
              fontSize: "1.5em"
            }
          });
          Jh.push({
            str: " "
          }), Jh.push({
            str: vh.c.hungerLevelTranslations[Bh],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (hh.tameInfo && null !== (ah = hh.tameInfo) && void 0 !== ah && ah.supportsFriendship) {
          var Fh, sh;
          let bh = null !== (Fh = hh.tameInfo.likedFoods) && void 0 !== Fh ? Fh : [];
          Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vh.c.feedTextColours[vh.c.MobFoodType.Superliked]
            }
          }), Jh.push({
            str: " "
          }), null !== (sh = hh.petInfo) && void 0 !== sh && sh.superlikedFoodKnown ? (Jh.push({
            icon: hh.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), bh = bh.filter((bh => bh !== hh.petInfo.superlikedFood))) : Jh.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vh.c.feedTextColours[vh.c.MobFoodType.Liked]
            }
          }), Jh.push({
            str: " "
          });
          for (const hh of bh) Jh.push({
            icon: hh,
            style: {
              fontSize: "1.5em"
            }
          });
          Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vh.c.feedTextColours[vh.c.MobFoodType.Neutral]
            }
          }), Jh.push({
            str: " "
          });
          for (const Bh of null !== (qh = hh.tameInfo.neutralFoods) && void 0 !== qh ? qh : []) {
            var qh;
            Jh.push({
              icon: Bh,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Jh.push({
            str: "\n"
          }), Jh.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: vh.c.feedTextColours[vh.c.MobFoodType.Disliked]
            }
          }), Jh.push({
            str: " "
          });
          for (const Bh of null !== (zh = hh.tameInfo.dislikedFoods) && void 0 !== zh ? zh : []) {
            var zh;
            Jh.push({
              icon: Bh,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Jh.length > 0 ? (Jh.shift(), Jh.unshift(...(0, Oh.gb)(Ih))) : Jh = (0, Oh.gb)(Ih)
      }
      return {
        name: ph,
        desc: Jh,
        fontStyle: null !== (ih = Yh.customAttributes) && void 0 !== ih && ih.author ? "italic" : "normal"
      }
    }

    function Ch(hh, bh, Bh, xh) {
      const Vh = oh(hh, Bh),
        kh = oh(hh, xh);
      if (!Vh) return !1;
      const Oh = bh[Vh.name].armourReduction,
        vh = bh[kh.name].armourReduction;
      if (vh === Oh) {
        var Zh, Rh, nh, Wh;
        const hh = null !== (Zh = null === (Rh = Vh.attributes.customAttributes) || void 0 === Rh ? void 0 : Rh.enchantmentTier) && void 0 !== Zh ? Zh : "Tier 0",
          bh = null !== (nh = null === (Wh = kh.attributes.customAttributes) || void 0 === Wh ? void 0 : Wh.enchantmentTier) && void 0 !== nh ? nh : "Tier 0";
        return parseInt(hh.replace("Tier ", "")) >= parseInt(bh.replace("Tier ", ""))
      }
      return Oh > vh
    }

    function ih(hh) {
      let bh;
      if ("number" === typeof hh) {
        const Bh = document.querySelector(`[data-inven-idx="${hh}"]`);
        if (!Bh) return null;
        bh = Bh.getBoundingClientRect()
      } else bh = hh.getBoundingClientRect();
      return {
        x: bh.left + bh.width / 2,
        y: bh.top + bh.height / 2
      }
    }
  },
  39615: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Th,
      g: () => Hh,
      j: () => th
    });
    var xh = Bh(1546),
      Vh = Bh(52),
      kh = Bh(39618),
      Oh = Bh(1738),
      vh = Bh(7498),
      Zh = Bh(3311),
      Rh = Bh(87),
      nh = Bh(2706),
      oh = Bh(1937),
      Wh = Bh(1364);

    function Th(hh) {
      let {
        show: bh,
        onClose: Bh
      } = hh;
      const {
        requestedGameNameWithVariation: Vh,
        lobbyName: kh,
        shownLobbyName: Oh
      } = (0, nh.m)("connectedGame"), Th = (0, Zh.b)(Vh, kh, !1);
      return Rh.featureFlags.canUseInviteLinks && (0, Wh.jsx)(vh.c, {
        className: "InviteLinkBoxBackgroundScreen",
        show: bh,
        close: Bh,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Wh.jsxs)(xh.c, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Wh.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Wh.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Wh.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Th ? (0, Wh.jsx)(oh.c, {}) : Th, (0, Wh.jsx)("br", {}), "Lobby Name: ", Oh, (0, Wh.jsx)("br", {}), (0, Wh.jsx)("br", {}), (0, Wh.jsx)("br", {}), (0, Wh.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Wh.jsx)(Hh, {})]
        })
      })
    }

    function Hh() {
      var hh;
      const bh = null !== (hh = th(Rh.featureFlags.canUseInviteLinks)) && void 0 !== hh ? hh : "Loading Link...";
      return Rh.featureFlags.canUseInviteLinks && (0, Wh.jsx)(kh.e, {
        text: bh
      })
    }

    function th(hh) {
      const [bh, Bh] = (0, Vh.useState)(null);
      return (0, Vh.useEffect)((() => {
        if (!hh) return;
        let bh = !0;
        return (0, Oh.u)().then((hh => {
          bh && Bh(hh)
        })).catch((hh => {
          console.error("Failed to get invite link:", hh)
        })), () => {
          bh = !1
        }
      }), [hh]), bh
    }
  },
  39557: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(66),
      vh = Bh(39561),
      Zh = Bh(39551),
      Rh = Bh(10981),
      nh = Bh(5858),
      oh = Bh(5662),
      Wh = Bh(1384),
      Th = Bh(39563),
      Hh = Bh(1114),
      th = Bh(5869),
      fh = Bh(1364);

    function Xh(hh) {
      let {
        tabs: bh,
        value: Bh,
        onChange: xh,
        ariaLabel: Xh,
        reselectable: Kh,
        rowRef: mh,
        swipeable: wh = !1,
        dropdown: lh = !1
      } = hh;
      const Ch = (0, kh.useRef)(null),
        ih = null !== mh && void 0 !== mh ? mh : Ch,
        {
          tabs: Yh,
          body: Qh,
          pageTabs: Lh
        } = (0, kh.useContext)(Zh.f);
      (0, Rh.f)(Qh, wh && null !== Yh, (hh => {
        const Vh = bh.findIndex((hh => hh.value === Bh)),
          kh = bh[Vh + hh];
        void 0 !== kh && xh(kh.value)
      }));
      const ph = (0, Hh.k)(Wh.s),
        dh = bh.length > 1 && (ph || lh || Lh),
        Ih = Lh && bh.length < 2;
      if ((0, Th.e)(ih, {
          attached: null !== Yh && !Ih
        }), (0, kh.useLayoutEffect)((() => {
          const hh = ih.current,
            bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".SegmentedToggleOptionSelected");
          hh && bh && (0, th.c)(hh, bh, "x")
        }), [Bh, Yh, ih, dh]), null === Yh || Ih) return null;
      const Jh = bh.map((hh => ({
        value: hh.value,
        label: (0, fh.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": hh.value,
          children: [(0, fh.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, fh.jsx)(vh.c, {
              icon: hh.icon
            })
          }), (0, fh.jsx)("span", {
            className: "MenuBarTabLabel",
            children: hh.label
          })]
        }),
        ariaLabel: hh.label
      })));
      return (0, Oh.createPortal)((0, fh.jsxs)("div", {
        ref: ih,
        className: Vh()({
          MenuBarTabsDropdown: dh,
          MenuBarTabs: !dh
        }),
        children: [dh && (0, fh.jsx)(nh.e, {
          options: Jh,
          value: Bh,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: hh => {
            xh(hh.value)
          }
        }), !dh && (0, fh.jsx)(oh.d, {
          options: Jh,
          value: Bh,
          padTabs: "2",
          ariaLabel: Xh,
          reselectable: Kh,
          onChange: xh
        })]
      }), Yh)
    }
  },
  39554: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Hh,
      h: () => th
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(39551),
      vh = Bh(39557),
      Zh = Bh(39569),
      Rh = Bh(39573),
      nh = Bh(1384),
      oh = Bh(1114),
      Wh = Bh(5869),
      Th = Bh(1364);
    const Hh = (0, kh.forwardRef)((function(hh, bh) {
      let {
        className: Bh,
        bleed: xh = !1,
        clearFoot: kh = !1,
        ...Oh
      } = hh;
      return (0, Th.jsx)("div", {
        ref: bh,
        className: Vh()("FullScreenMenu", {
          FullScreenMenuBleed: xh,
          FullScreenMenuClearFoot: kh
        }, Bh),
        ...Oh
      })
    }));

    function th(hh) {
      let {
        tabs: bh,
        value: Bh,
        onChange: xh,
        ariaLabel: Hh,
        reselectable: th = !1,
        swipeable: fh = !1,
        tabsRef: Xh,
        tallTabs: Kh = !1,
        children: mh
      } = hh;
      const wh = (0, oh.k)(nh.i),
        {
          pageTabs: lh
        } = (0, kh.useContext)(Oh.f);
      (0, Oh.j)(!wh && !lh);
      const Ch = (0, kh.useRef)(null),
        ih = (0, kh.useCallback)((hh => {
          Ch.current = hh, null === Xh || void 0 === Xh || Xh(hh)
        }), [Xh]);
      return (0, kh.useLayoutEffect)((() => {
        const hh = Ch.current,
          bh = null === hh || void 0 === hh ? void 0 : hh.querySelector(".ActiveMenuSideBarBodyTab");
        hh && bh && (0, Wh.c)(hh, bh, "y")
      }), [Bh, wh]), (0, Th.jsxs)("div", {
        className: Vh()("TabbedMenu", {
          TabbedMenuTabsInBar: wh,
          TabbedMenuUnderBar: lh && !wh
        }),
        children: [wh && (0, Th.jsx)(vh.d, {
          tabs: bh,
          value: Bh,
          onChange: xh,
          ariaLabel: Hh,
          reselectable: th,
          swipeable: fh,
          dropdown: !0
        }), !wh && (0, Th.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!lh && (0, Th.jsx)(Zh.f, {
            place: "tabs"
          }), (0, Th.jsx)("div", {
            ref: ih,
            className: "TabbedMenuTabs",
            children: (0, Th.jsx)(Rh.d, {
              items: bh.map((hh => ({
                id: hh.value,
                title: hh.label,
                icon: hh.icon,
                redDot: !1
              }))),
              selectedItemId: Bh,
              ariaLabel: Hh,
              onClick: hh => {
                (hh !== Bh || th) && xh(hh)
              },
              tall: Kh
            })
          })]
        }), (0, Th.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: mh
        })]
      })
    }
  },
  39569: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => th,
      f: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(19),
      vh = Bh(13616),
      Zh = Bh(1334),
      Rh = Bh(1349),
      nh = Bh(1342),
      oh = Bh(1467),
      Wh = Bh(1835),
      Th = Bh(1924),
      Hh = Bh(1364);

    function th(hh) {
      let {
        className: bh,
        labelClassName: Bh,
        quiet: xh,
        titled: Vh,
        analyticsClick: kh
      } = hh;
      const {
        t: Oh
      } = (0, oh.D)(), Zh = Oh("settingsMenu:exitGame");
      return (0, Hh.jsx)(Th.R, {
        quiet: xh,
        className: bh,
        analyticsClick: kh,
        title: Vh ? Zh : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, vh.d)()
        },
        children: (0, Hh.jsxs)("span", {
          className: Bh,
          children: [(0, Hh.jsx)(Wh.b, {
            name: "right-from-bracket"
          }), (0, Hh.jsx)("span", {
            className: "LeaveLobbyText",
            children: Zh
          })]
        })
      })
    }
    const fh = (0, xh.memo)((function(hh) {
      let {
        place: bh
      } = hh;
      const {
        gameState: Bh
      } = (0, Oh.m)(["gameState"]), xh = (0, nh.I)((0, Rh.d)((0, Zh.n)()));
      return "inGame" !== Bh || "page" !== (null === xh || void 0 === xh ? void 0 : xh.kind) ? null : (0, Hh.jsx)(th, {
        quiet: !0,
        className: kh()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === bh,
          MenuPageLeaveOnTabs: "tabs" === bh
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === bh,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, nh.q)(xh)
        }
      })
    }))
  },
  39995: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      e: () => Xh,
      h: () => Zh,
      k: () => nh,
      o: () => Wh,
      p: () => th
    });
    var xh = Bh(52),
      Vh = Bh(1587),
      kh = Bh(19);
    let Oh = !1;
    const vh = new Vh.b;

    function Zh() {
      const [hh, bh] = (0, xh.useState)(Oh);
      return (0, xh.useEffect)((() => (bh(Oh), vh.add(bh))), []), hh
    }
    const Rh = 800;

    function nh(hh) {
      return mh(hh + Rh)
    }
    const oh = 600;

    function Wh(hh) {
      return mh(hh + oh)
    }
    let Th = 0,
      Hh = 0;

    function th(hh) {
      (0, xh.useEffect)((() => {
        if (hh) return Kh(Th + 1, Hh), () => {
          Kh(Th - 1, Hh)
        }
      }), [hh])
    }

    function fh(hh) {
      (0, xh.useEffect)((() => {
        if (hh) return kh.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          kh.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [hh])
    }

    function Xh(hh) {
      (0, xh.useEffect)((() => {
        if (hh) return Kh(Th, Hh + 1), () => {
          Kh(Th, Hh - 1)
        }
      }), [hh])
    }

    function Kh(hh, bh) {
      Th = hh, Hh = bh, kh.d.set({
        isUiHiddenByPostMatch: hh > 0
      });
      const Bh = hh + bh > 0;
      Bh !== Oh && (Oh = Bh, vh.forEach((hh => {
        hh(Bh)
      })))
    }

    function mh(hh) {
      const [bh, Bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        const bh = hh - performance.now();
        if (bh <= 0) return void Bh(hh);
        const xh = window.setTimeout((() => {
          Bh(hh)
        }), bh);
        return () => {
          window.clearTimeout(xh)
        }
      }), [hh]), bh === hh || performance.now() >= hh
    }
  },
  39723: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(2706),
      vh = Bh(1364);

    function Zh(hh) {
      const bh = Math.floor(hh / 3600),
        Bh = Math.floor(hh % 3600 / 60),
        xh = Math.floor(hh % 60),
        Vh = `${Bh.toString().padStart(2,"0")}:${xh.toString().padStart(2,"0")}`;
      return bh > 0 ? `${bh}:${Vh}` : Vh
    }
    const Rh = (0, xh.memo)((function(hh) {
      let {
        className: bh
      } = hh;
      const {
        recording: Bh,
        seconds: xh
      } = (0, Oh.m)("replayRecorder");
      return Bh ? (0, vh.jsxs)("div", {
        className: kh()("RecordingIndicator", bh),
        "data-camera-keeper": "",
        children: [(0, vh.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, vh.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, vh.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Zh(xh)
        })]
      }) : null
    }))
  },
  39993: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      e: () => vh,
      f: () => Oh
    });
    var xh = Bh(1804),
      Vh = Bh(10688);
    const kh = "Failed to load recording";

    function Oh(hh, bh, Bh) {
      var kh;
      console.error(bh), xh.NotificationProvider.showAlertPopup({
        title: hh,
        subtitle: null !== (kh = (0, Vh.l)(bh)) && void 0 !== kh ? kh : Bh,
        confirmText: "OK"
      })
    }

    function vh(hh) {
      Oh(kh, hh, Vh.d.cantOpen.text)
    }
  },
  39988: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh
    });
    var xh = Bh(2706),
      Vh = Bh(7089);

    function kh() {
      const hh = (0, Vh.i)(),
        bh = (0, xh.j)("replay", (hh => null !== hh));
      return hh || bh
    }
  },
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39960: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1364);
    const Oh = 21,
      vh = 2 * Math.PI * Oh;

    function Zh(hh) {
      let {
        tier: bh,
        state: Bh,
        progress: xh,
        size: Zh = "large"
      } = hh;
      const Rh = Vh()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Zh,
        SeasonPassTierNodeLarge: "large" === Zh,
        SeasonPassTierNodeReached: "reached" === Bh,
        SeasonPassTierNodeEarning: "earning" === Bh
      });
      if ("earning" !== Bh || "large" === Zh) return (0, kh.jsx)("span", {
        className: Rh,
        children: (0, kh.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: bh
        })
      });
      const nh = Math.max(0, Math.min(1, xh));
      return (0, kh.jsxs)("span", {
        className: Rh,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * nh),
        children: [(0, kh.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, kh.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, kh.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: Oh
          }), (0, kh.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: Oh,
            strokeDasharray: `${nh*vh} ${vh}`,
            transform: "rotate(-90 28 28)"
          }), (0, kh.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, kh.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: bh
        })]
      })
    }
  },
  8599: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(8563),
      vh = Bh(1937),
      Zh = Bh(1467),
      Rh = Bh(6658),
      nh = Bh(6811),
      oh = Bh(1835),
      Wh = Bh(6666),
      Th = Bh(8606),
      Hh = Bh(8624),
      th = Bh(1364);

    function fh(hh) {
      let {
        folderName: bh,
        onTexturePackUpdated: Vh,
        disabled: fh = !1,
        maxFileSizeMb: Xh,
        packOwner: Kh
      } = hh;
      const {
        t: mh
      } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
      async function ph(hh) {
        lh(!0), Qh([]), Lh.current = null;
        try {
          const {
            texturePackJson: bh,
            warnings: xh
          } = await (0, Rh.r)(hh);
          if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
          if (void 0 !== Xh) {
            const hh = JSON.stringify(bh).length / 1048576;
            if (hh > Xh) return void ih(mh("customTexturePack:packTooBig", {
              size: hh.toFixed(1),
              max: Xh
            }))
          }
          ih(null);
          const kh = xh.map((hh => {
            let {
              translationKey: bh,
              params: Bh
            } = hh;
            return (0, Th.e)(mh, bh, Bh)
          }));
          Qh(kh), Vh(bh), Lh.current = bh,
            function(hh, bh) {
              const xh = hh.modelOverrides;
              xh && Bh.e(301).then((() => Bh(40019))).then((Bh => {
                let {
                  packDisplayName: Vh,
                  refusedPackModels: kh,
                  packModelSummary: Oh
                } = Bh;
                const vh = Vh(hh.metaData),
                  Zh = Oh(vh, kh(vh, xh, !1));
                Zh && bh(Zh)
              })).catch((hh => {
                console.error("Checking the texture pack's models failed:", hh)
              }))
            }(bh, (hh => {
              Lh.current === bh && Qh([...kh, hh])
            }))
        } catch (bh) {
          if (bh instanceof Wh.e) {
            const hh = "customTexturePack:invalidPack" !== bh.translationKey || (0, Hh.f)() ? bh.translationKey : "customTexturePack:invalidPackZip";
            ih((0, Th.e)(mh, hh, bh.params))
          } else console.error("Couldn't read the texture pack", bh), ih(mh("customTexturePack:errorTitle"))
        } finally {
          lh(!1)
        }
      }
      const {
        getRootProps: dh,
        getInputProps: Ih,
        isDragActive: Jh,
        open: Sh
      } = (0, Oh.b)({
        onDrop: ph,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: fh
      });
      return (0, th.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, th.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [mh("settingsMenu:customTextureWarning"), ".", (0, th.jsx)("br", {}), mh("settingsMenu:viewDocumentation"), ":", " ", (0, th.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Ch && (0, th.jsxs)("div", {
          className: "CustomTextureError",
          children: [mh("general:error"), ": ", Ch]
        }), Yh.length > 0 && (0, th.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, th.jsx)("div", {
            children: mh("customTexturePack:loadedWithSkips")
          }), Yh.map((hh => (0, th.jsx)("div", {
            children: hh
          }, hh)))]
        }), (0, th.jsxs)("div", {
          ...dh({
            className: kh()("CustomTextureFolderUpload", {
              ActiveDrag: Jh,
              Disabled: fh
            })
          }),
          children: [(0, th.jsx)("input", {
            ...Ih({
              webkitdirectory: "true"
            })
          }), wh && (0, th.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, th.jsx)(vh.c, {})
          }), !wh && !Jh && bh && (0, th.jsxs)(th.Fragment, {
            children: [(0, th.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, th.jsx)(oh.b, {
                name: "folder-image"
              })
            }), (0, th.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: bh
            })]
          }), !wh && (Jh || !bh) && (0, th.jsxs)(th.Fragment, {
            children: [(0, th.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, th.jsx)(oh.b, {
                name: "up-from-bracket"
              })
            }), (0, th.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: mh((0, Hh.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !wh && (0, th.jsx)(Hh.d, {
            disabled: fh,
            openFolderPicker: Sh,
            onFiles: hh => {
              ph(hh)
            }
          })]
        })]
      })
    }
  },
  8624: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      f: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1924),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(6586),
      Zh = Bh(1364);

    function Rh() {
      return !(0, Oh.isMobile)()
    }

    function nh(hh) {
      let {
        disabled: bh,
        openFolderPicker: Bh,
        onFiles: Oh
      } = hh;
      const {
        t: nh
      } = (0, kh.D)(), oh = (0, xh.useRef)(null);
      return (0, Zh.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Zh.jsx)("input", {
          ref: oh,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(hh) {
            const bh = Array.from(hh.target.files);
            hh.target.value = "", Oh(bh)
          }
        }), Rh() && (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: Bh,
          children: nh("general:chooseFolder")
        }), (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: () => {
            (0, vh.g)(oh.current)
          },
          children: nh("general:chooseZip")
        })]
      })
    }
  },
  8594: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      g: () => fh
    });
    var xh = Bh(6658),
      Vh = Bh(3065),
      kh = Bh(52),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(1546),
      Rh = Bh(1937),
      nh = Bh(6654),
      oh = Bh(1804),
      Wh = Bh(8599),
      Th = Bh(8630),
      Hh = Bh(1364);

    function th() {
      var hh;
      const [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);

      function Bh(hh) {
        nh.c.setFromJson(hh, "player");
        const Bh = nh.c.saveTexturePack(),
          xh = nh.c.toJson();
        Bh.then((hh => {
          hh && (0, Th.d)(xh)
        })), bh()
      }
      async function Oh(hh) {
        if (nh.c.getId() !== hh.metaData.id) {
          if (nh.c.getId() === Vh.n.CUSTOM && nh.c.getFromFolderName()) {
            const hh = oh.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await hh.getResult()) return
          }
          Bh(hh)
        }
      }
      const vh = xh.e,
        Zh = [vh, ...Object.values(Vh.n).filter((hh => hh !== vh))];
      return (0, Hh.jsx)(Hh.Fragment, {
        children: (0, Hh.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Hh.jsx)("div", {
            className: "TexturePackList",
            children: Zh.map((hh => (0, Hh.jsx)(fh, {
              id: hh,
              isSelected: hh === nh.c.getId(),
              setSelected: Oh
            }, hh)))
          }), nh.c.getId() === Vh.n.CUSTOM && (0, Hh.jsx)(Wh.e, {
            folderName: null !== (hh = nh.c.getFromFolderName()) && void 0 !== hh ? hh : null,
            onTexturePackUpdated: function(hh) {
              Bh(hh)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function fh(hh) {
      let {
        id: bh,
        isSelected: Bh,
        setSelected: Oh,
        disabled: nh = !1
      } = hh;
      const [oh, Wh] = (0, kh.useState)(!0), [Th, th] = (0, kh.useState)(""), [fh, Xh] = (0, kh.useState)(""), [Kh, mh] = (0, kh.useState)(""), wh = (0, kh.useRef)({});
      return (0, kh.useEffect)((() => {
        (0, xh.o)(bh).then((hh => {
          var bh;
          hh && (wh.current = hh, Wh(!1), th(wh.current.metaData.name), Xh(wh.current.metaData.author), mh(null !== (bh = wh.current.metaData.previewImage) && void 0 !== bh ? bh : ""))
        })).catch((hh => {
          console.warn(`Failed to fetch texture pack ${bh}`, hh)
        }))
      }), [bh]), (0, Hh.jsxs)(Zh.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": nh || void 0,
        className: vh()("TexturePack", {
          Selected: Bh,
          Custom: bh === Vh.n.CUSTOM,
          Disabled: nh
        }),
        onClick: () => {
          oh || nh || Oh(wh.current)
        },
        children: [(0, Hh.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Kh ? `url(${Kh})` : void 0
          }
        }), oh && (0, Hh.jsx)("div", {
          className: "TexturePackName",
          children: (0, Hh.jsx)(Rh.c, {})
        }), !oh && Th && (0, Hh.jsx)("div", {
          className: "TexturePackName",
          children: Th
        }), !oh && fh && (0, Hh.jsx)("div", {
          className: "TexturePackAuthor",
          children: fh
        })]
      })
    }
  },
  8606: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(8612);
    const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];

    function kh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const xh = {};
      for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
      return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
    }

    function Oh(hh) {
      return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
    }

    function vh(hh) {
      const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
      if (0 === bh.size) return [];
      const Bh = nh([...bh.values()]);
      return 0 === Bh[0].length ? [] : Bh
    }

    function Zh(hh) {
      return Vh.map((bh => bh(hh)))
    }
    const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));

    function nh(hh) {
      const bh = Vh.map((bh => new Set(hh.map(bh)))),
        Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
        xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
      if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
      let kh = null;
      for (let Oh = 0; Oh < Vh.length; Oh++) {
        if (1 === bh[Oh].size) continue;
        const Bh = oh(hh, Vh[Oh]).flatMap(nh);
        (null === kh || Bh.length < kh.length) && (kh = Bh)
      }
      return kh
    }

    function oh(hh, bh) {
      const Bh = new Map;
      for (const Vh of hh) {
        var xh;
        const hh = bh(Vh);
        Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
      }
      return [...Bh.values()]
    }
  },
  39618: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(5993),
      Vh = Bh(1467),
      kh = Bh(6017),
      Oh = Bh(1924),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        text: bh,
        shareLabel: Bh
      } = hh;
      const {
        t: Zh
      } = (0, Vh.D)(), [Rh, nh] = (0, kh.k)(), oh = void 0 !== Bh && (0, kh.d)();
      return (0, vh.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, vh.jsx)("div", {
          className: "CopyTextRowText",
          children: bh
        }), (0, vh.jsx)(Oh.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            oh ? (0, kh.g)(bh, {
              useShareSheet: !0,
              onOutcome: hh => {
                "copied" === hh && nh()
              }
            }) : (0, xh.j)(bh).then(nh, (hh => {
              console.error("Failed to copy text:", hh)
            }))
          },
          disabled: Rh,
          children: Rh ? Zh("general:copied") : oh ? Bh : Zh("general:copy")
        })]
      })
    }
  },
  39752: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(7502),
      Vh = Bh(7492);

    function kh(hh) {
      let {
        children: bh,
        showing: Bh,
        globallyUniqueKey: kh,
        alwaysMountChildren: Oh = !1,
        doGameplayStartStopOnShow: vh = !0,
        keepsMovement: Zh = !1
      } = hh;
      return (0, Vh.b)(!0, Bh, kh, Zh), (0, xh.c)(vh, Bh), Bh || Oh ? bh : null
    }
  },
  39573: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(2905),
      vh = Bh(1924),
      Zh = Bh(39561),
      Rh = Bh(1364);

    function nh(hh) {
      let {
        items: bh,
        link: Bh,
        onClick: xh,
        selectedItemId: nh,
        padStartsOnTab: oh = !0,
        ariaLabel: Wh,
        tall: Th = !1
      } = hh;
      return (0, Rh.jsxs)("div", {
        className: Vh()("MenuSideBarBody", {
          MenuSideBarBodyTall: Th
        }),
        "data-pad-tabs": "2",
        children: [(0, Rh.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": Wh,
          children: bh.map((hh => (0, Rh.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": hh.id,
            "data-pad-selected": nh === hh.id ? "true" : void 0,
            "data-pad-default-focus": oh && nh === hh.id || void 0,
            "aria-pressed": nh === hh.id,
            className: Vh()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: nh === hh.id
            }),
            onMouseDown: vh.eb,
            onClick: () => {
              xh(hh.id)
            },
            children: [void 0 !== hh.icon && (0, Rh.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Rh.jsx)(Zh.c, {
                icon: hh.icon
              })
            }), (0, Rh.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: hh.title
            }), hh.redDot && (0, Rh.jsx)(Oh.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, hh.id)))
        }), Bh && (0, Rh.jsxs)("div", {
          ...(0, vh.ib)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Bh.onClick,
          children: [(0, Rh.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Rh.jsx)(kh.b, {
              name: Bh.faIcon
            })
          }), (0, Rh.jsx)("div", {
            children: Bh.title
          }), (0, Rh.jsx)(kh.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39844: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    var xh = Bh(128),
      Vh = Bh(2706),
      kh = Bh(4869),
      Oh = Bh(3311);

    function vh() {
      const {
        requestedGameNameWithVariation: hh,
        gameNameWithVariation: bh,
        lobbyName: Bh
      } = (0, Vh.m)("connectedGame"), vh = (0, Oh.b)(hh, Bh, !1), Zh = (0, kh.h)("customVariationTitle") || (0, xh.r)(bh || hh || "");
      return null !== vh && Zh ? `${vh} ${Zh}` : vh
    }
  },
  39974: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(52),
      Vh = Bh(19),
      kh = Bh(1910);

    function Oh(hh) {
      const [bh, Bh] = (0, xh.useState)((() => Vh.d.get("clientEscMenuOptions")[hh]));
      return (0, kh.h)("appManagerUpdated|clientEscMenuOptions", (bh => {
        Bh(bh[hh])
      })), bh
    }
  },
  10838: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh
    });
    var xh = Bh(52),
      Vh = Bh(34);

    function kh(hh, bh) {
      var Bh;
      const [kh, Oh] = (0, xh.useState)(null !== (Bh = Vh.e.getItem(hh)) && void 0 !== Bh ? Bh : bh);
      return [kh, bh => {
        Vh.e.setItem(hh, bh), Oh(bh)
      }]
    }
  },
  39851: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(913);
    const kh = 2e3,
      Oh = 1e3;

    function vh(hh) {
      let {
        idleOnly: bh = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Bh, vh] = (0, xh.useState)(hh);
      return hh && !Bh && vh(!0), (0, xh.useEffect)((() => {
        if (Bh) return;
        if (bh) return (0, Vh.e)() ? (0, Vh.h)((() => {
          vh(!0)
        })) : void 0;
        let hh = !0;
        const xh = () => {
            hh && (hh = !1, vh(!0))
          },
          Zh = "function" === typeof window.requestIdleCallback,
          Rh = Zh ? window.requestIdleCallback(xh, {
            timeout: kh
          }) : void 0,
          nh = setTimeout(xh, Zh ? kh : Oh);
        return () => {
          hh = !1, clearTimeout(nh), void 0 !== Rh && window.cancelIdleCallback(Rh)
        }
      }), [Bh, bh]), Bh
    }
  },
  39978: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh, bh) {
      (0, xh.useLayoutEffect)((() => {
        if (!bh) return;
        const Bh = document.documentElement.classList;
        return Bh.add(hh), () => {
          Bh.remove(hh)
        }
      }), [hh, bh])
    }
  },
  39563: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh
    });
    var xh = Bh(52);

    function Vh(hh) {
      let {
        attached: bh = !0,
        onWheel: Bh
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh, (0, xh.useEffect)((() => {
        if (!bh) return;
        const Bh = hh.current;

        function xh(hh) {
          var bh;
          null === (bh = Vh.current) || void 0 === bh || bh.call(Vh), Math.abs(hh.deltaY) <= Math.abs(hh.deltaX) || Bh.scrollWidth <= Bh.clientWidth || (hh.preventDefault(), Bh.scrollLeft += hh.deltaY)
        }
        return Bh.addEventListener("wheel", xh, {
          passive: !1
        }), () => {
          Bh.removeEventListener("wheel", xh)
        }
      }), [hh, bh])
    }
  },
  39811: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      e: () => oh
    });
    var xh = Bh(13504),
      Vh = Bh(23),
      kh = Bh(1910),
      Oh = Bh(39786),
      vh = Bh(39796);
    const Zh = "bedwarsShopKey";
    let Rh = null;

    function nh(hh, bh) {
      const Bh = (0, vh.G)(hh, (hh => (0, Oh.f)(bh, hh, (0, xh.c)(hh, null))));
      JSON.stringify(Bh) !== JSON.stringify(Rh) && (Rh = Bh, Vh.i.OW(Zh, Bh, !0))
    }

    function oh() {
      return (0, kh.i)(Zh, Rh)
    }
  },
  39796: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => ph,
      E: () => Xh,
      G: () => Jh,
      K: () => Yh,
      N: () => ih,
      R: () => lh,
      S: () => mh,
      b: () => fh,
      e: () => Zh,
      i: () => Wh,
      l: () => Qh,
      n: () => Th,
      q: () => Ch,
      r: () => oh,
      v: () => Rh,
      w: () => nh
    });
    var xh = Bh(39803),
      Vh = Bh(39786),
      kh = Bh(1384);
    const Oh = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      vh = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Zh(hh, bh) {
      return (0, kh.s)(hh, bh) ? "upright" : (0, kh.j)(hh, bh) ? "phone" : "wide"
    }

    function Rh(hh) {
      return null === hh || "recycle" === hh
    }

    function nh(hh) {
      return "done" === hh || "lost" === hh
    }

    function oh(hh) {
      return Object.keys(hh).some((bh => !!hh[bh].bedwars))
    }

    function Wh(hh) {
      const bh = [],
        Bh = [];
      for (const xh of (0, Vh.l)(hh)) {
        const Vh = hh[xh].bedwars;
        Vh ? bh.push({
          categoryKey: xh,
          tab: Vh.tab
        }) : Bh.push({
          categoryKey: xh,
          tab: null
        })
      }
      return [...bh, ...Bh]
    }

    function Th(hh) {
      return Wh(hh).map((hh => {
        let {
          categoryKey: bh
        } = hh;
        return bh
      }))
    }

    function Hh(hh, bh) {
      var Bh, xh;
      return null !== (Bh = null === (xh = Wh(hh).find((hh => {
        let {
          tab: Bh
        } = hh;
        return bh(Bh)
      }))) || void 0 === xh ? void 0 : xh.categoryKey) && void 0 !== Bh ? Bh : null
    }

    function th(hh) {
      for (const Bh in hh) {
        var bh;
        const xh = null === (bh = hh[Bh].bedwars) || void 0 === bh ? void 0 : bh.grid;
        if (xh) return xh
      }
      return null
    }

    function fh(hh, bh) {
      const Bh = th(hh);
      return Bh ? "upright" === bh ? {
        ...vh,
        columns: Bh.uprightColumns,
        fullTiles: !0
      } : "phone" === bh ? {
        columns: Bh.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...Oh,
        columns: Bh.columns
      } : "upright" === bh ? vh : Oh
    }

    function Xh(hh, bh) {
      return th(hh) ? bh.maxRows : Math.min(bh.maxRows, function(hh, bh) {
        let {
          columns: Bh
        } = bh, xh = 1;
        for (const {
            categoryKey: Vh,
            tab: kh
          }
          of Wh(hh)) Rh(kh) || (xh = Math.max(xh, wh(hh[Vh].items, Bh)));
        return xh
      }(hh, bh))
    }

    function Kh(hh, bh, Bh) {
      const xh = new Map;
      for (const {
          categoryKey: Vh,
          tab: kh
        }
        of Wh(hh)) {
        if (Rh(kh)) continue;
        const Oh = hh[Vh].items,
          vh = Math.max(1, wh(Oh, bh.columns, lh(hh, Vh, Bh))),
          Zh = Ch(Oh) ? vh : 0;
        xh.set(`${vh}:${Zh}`, {
          rows: vh,
          chipRows: Zh
        })
      }
      return [...xh.values()]
    }

    function mh(hh, bh, Bh) {
      return `max(${[{rows:Xh(hh,bh),chipRows:0},...Kh(hh,bh,Bh)].map((hh=>{let{rows:bh,chipRows:Bh}=hh;return`
      $ {
        bh
      }*
      var (--bwTileH) + $ {
        Bh
      }*
      var (--bwChipH) + $ {
        bh - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function wh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const xh = null !== Bh && void 0 !== Bh ? Bh : Math.ceil(Yh(hh).length / bh);
      return Qh(hh).length > 0 ? xh + 1 : xh
    }

    function lh(hh, bh, Bh) {
      var xh;
      const Vh = th(hh);
      return "upright" === Bh && Vh && null !== (xh = hh[bh].bedwars) && void 0 !== xh && xh.transposeUpright ? Vh.columns : null
    }

    function Ch(hh) {
      return Object.values(hh).some((hh => {
        var bh;
        return void 0 !== (null === (bh = hh.bedwars) || void 0 === bh ? void 0 : bh.chipIn)
      }))
    }

    function ih(hh, bh) {
      const Bh = hh.bedwars;
      return null !== Bh && void 0 !== Bh && Bh.lost ? "lost" : !1 === hh.canBuy || null !== Bh && void 0 !== Bh && Bh.tiers && Bh.tiers.owned >= Bh.tiers.total ? "done" : bh ? "buy" : "short"
    }

    function Yh(hh) {
      return (0, Vh.l)(hh).filter((bh => {
        var Bh;
        return !(null !== (Bh = hh[bh].bedwars) && void 0 !== Bh && Bh.board)
      }))
    }

    function Qh(hh) {
      const bh = [];
      for (const Vh of xh.f)
        for (const xh in hh) {
          var Bh;
          (null === (Bh = hh[xh].bedwars) || void 0 === Bh ? void 0 : Bh.board) === Vh && bh.push({
            stat: Vh,
            itemKey: xh
          })
        }
      return bh
    }
    const Lh = ["quickBuy", "luckyBlocks"];

    function ph(hh) {
      return null !== hh && Lh.includes(hh)
    }

    function dh(hh) {
      var bh;
      return null !== (bh = Hh(hh, ph)) && void 0 !== bh ? bh : Hh(hh, (hh => "upgrades" === hh))
    }

    function Ih(hh, bh) {
      const Bh = Hh(hh, ph);
      return null !== Bh && Object.values(hh[Bh].items).some(bh)
    }

    function Jh(hh, bh) {
      return oh(hh) ? {
        opens: dh(hh),
        goldDot: Ih(hh, bh)
      } : null
    }
  },
  39697: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Xh
    });
    Bh(39702);
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(39688);

    function vh(hh, bh) {
      return Math.max(1, Math.round(hh * bh))
    }

    function Zh(hh, bh) {
      const Bh = bh * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        xh = function(hh, bh) {
          if (hh.lines) return vh(hh.lineThickness, bh) % 2;
          if (hh.dot) return vh(hh.dotSize, bh) % 2;
          return Rh(hh, bh) % 2
        }(hh, bh),
        Vh = nh(hh.lineThickness * Bh, xh),
        kh = vh(hh.lineLength, Bh),
        Oh = Math.round(hh.gap * Bh),
        Zh = hh.outline > 0 ? vh(hh.outline, Bh) : 0,
        Wh = [];
      if (hh.lines && (Wh.push({
          x: Vh + Oh,
          y: 0,
          w: kh,
          h: Vh,
          arm: "right"
        }), Wh.push({
          x: -Oh - kh,
          y: 0,
          w: kh,
          h: Vh,
          arm: "left"
        }), Wh.push({
          x: 0,
          y: Vh + Oh,
          w: Vh,
          h: kh,
          arm: "down"
        }), hh.tStyle || Wh.push({
          x: 0,
          y: -Oh - kh,
          w: Vh,
          h: kh,
          arm: "up"
        }), 0 === Oh && Wh.push({
          x: 0,
          y: 0,
          w: Vh,
          h: Vh
        })), hh.dot) {
        const bh = nh(hh.dotSize * Bh, xh),
          kh = hh.lines && 0 === Oh && hh.dotSize > hh.lineThickness ? Math.max(bh, Vh + 2) : bh,
          vh = (Vh - kh) / 2;
        Wh.push({
          x: vh,
          y: vh,
          w: kh,
          h: kh
        })
      }
      const Th = Wh.map((hh => ({
        ...hh,
        x: hh.x - Zh,
        y: hh.y - Zh,
        w: hh.w + 2 * Zh,
        h: hh.h + 2 * Zh
      })));
      let Hh = null,
        th = null;
      if (hh.circle) {
        const bh = vh(hh.circleThickness, Bh),
          kh = function(hh, bh) {
            return hh + (hh % 2 === bh ? 0 : 1)
          }(Rh(hh, Bh), xh),
          Oh = (Vh - kh) / 2;
        Hh = oh(Oh, kh, bh), Zh > 0 && (th = oh(Oh - Zh, kh + 2 * Zh, bh + 2 * Zh))
      }
      return {
        cell: Vh,
        fills: Wh,
        outlines: Zh > 0 ? Th : [],
        ring: Hh,
        ringOutline: th
      }
    }

    function Rh(hh, bh) {
      return Math.round(hh.circleRadius * bh * 2 + vh(hh.circleThickness, bh))
    }

    function nh(hh, bh) {
      return Math.max(2 - bh, 2 * Math.round((hh - bh) / 2) + bh)
    }

    function oh(hh, bh, Bh) {
      const xh = 2 * Bh >= bh - 1;
      return {
        x: hh,
        y: hh,
        size: bh,
        border: Math.min(Bh, Math.floor(bh / 2)),
        filled: xh
      }
    }
    var Wh = Bh(1364);
    const Th = 1.4,
      Hh = .999,
      th = .001;

    function fh(hh) {
      return String(hh ? Hh : th)
    }

    function Xh(hh) {
      return "classic" === hh.settings.style ? (0, Wh.jsx)(wh, {
        ...hh
      }) : (0, Wh.jsx)(ph, {
        ...hh
      })
    }
    const Kh = .125;

    function mh(hh, bh) {
      const Bh = {};
      if (hh.color !== Oh.c.color && (Bh.color = (0, Oh.g)(hh.color)), hh.opacity !== Oh.c.opacity && (Bh.opacity = hh.opacity / 100), hh.outline !== Oh.c.outline || hh.outlineColor !== Oh.c.outlineColor) {
        const bh = hh.outline,
          xh = (0, Oh.g)(hh.outlineColor);
        Bh.textShadow = bh > 0 ? `-${bh}px 0 ${xh}, 0 ${bh}px ${xh}, ${bh}px 0 ${xh}, 0 -${bh}px ${xh}` : "none"
      }
      if (hh.size !== Oh.c.size) {
        const xh = hh.size / 100;
        Bh.fontSize = bh ? `calc(max(1.3rem, 18px) * ${xh})` : `calc(1.3rem * ${xh})`, Bh.marginTop = `-${Kh}em`, Bh.transformOrigin = `50% calc(50% + ${Kh}em)`
      }
      return Bh
    }

    function wh(hh) {
      let {
        settings: bh,
        touch: Bh,
        inPreview: xh,
        inEditor: Oh,
        pressed: vh = !1,
        pressRef: Zh
      } = hh;
      const Rh = (0, kh.useRef)(null),
        nh = (0, kh.useRef)(null),
        oh = void 0 !== Zh && bh.growOnClick;
      (0, kh.useLayoutEffect)((() => {
        if (Zh && oh) return Zh.current = hh => {
          Rh.current && nh.current && (Rh.current.style.opacity = fh(!hh), nh.current.style.opacity = fh(hh))
        }, () => {
          Zh.current = null
        }
      }), [Zh, oh]);
      const Hh = hh => (0, Wh.jsx)("div", {
        className: Vh()("Crosshair", {
          Touch: Bh,
          CrosshairInPreview: xh,
          CrosshairInEditor: Oh || xh
        }),
        style: {
          transform: hh ? `scale(${Th})` : "scale(1)",
          ...mh(bh, Bh)
        },
        children: "+"
      });
      return oh ? (0, Wh.jsxs)(Wh.Fragment, {
        children: [(0, Wh.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Rh,
          style: {
            opacity: fh(!vh)
          },
          children: Hh(!1)
        }), (0, Wh.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: nh,
          style: {
            opacity: fh(vh)
          },
          children: Hh(!0)
        })]
      }) : Hh(vh && bh.growOnClick)
    }

    function lh(hh, bh) {
      return hh / bh + "px"
    }

    function Ch(hh, bh, Bh, xh) {
      return {
        ...Qh(hh, bh, Bh),
        width: lh(hh.w, Bh),
        height: lh(hh.h, Bh),
        background: xh
      }
    }

    function ih(hh, bh, Bh) {
      return {
        left: lh(hh.x, bh),
        top: lh(hh.y, bh),
        width: lh(hh.size, bh),
        height: lh(hh.size, bh),
        borderWidth: lh(hh.border, bh),
        borderColor: Bh,
        background: hh.filled ? Bh : void 0
      }
    }
    const Yh = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Qh(hh, bh, Bh) {
      const [xh, Vh] = hh.arm ? Yh[hh.arm] : [0, 0], kh = Math.round(bh * Bh);
      return {
        left: lh(hh.x + xh * kh, Bh),
        top: lh(hh.y + Vh * kh, Bh)
      }
    }

    function Lh(hh) {
      return hh.arm ? {
        "data-arm": hh.arm,
        "data-x": hh.x,
        "data-y": hh.y
      } : {}
    }

    function ph(hh) {
      let {
        settings: bh,
        inPreview: Bh,
        inEditor: xh,
        pressed: vh = !1,
        spread: Rh,
        spreadRef: nh
      } = hh;
      const oh = (0, kh.useRef)(null),
        {
          box: Hh,
          dpr: th
        } = function(hh) {
          const [bh, Bh] = (0, kh.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, kh.useLayoutEffect)((() => {
            const bh = hh.current;
            if (!bh) return;
            const xh = () => {
              const hh = bh.getBoundingClientRect(),
                xh = window.devicePixelRatio || 1;
              Bh((bh => bh.dpr === xh && bh.box.left === hh.left && bh.box.top === hh.top && bh.box.width === hh.width && bh.box.height === hh.height ? bh : {
                box: {
                  left: hh.left,
                  top: hh.top,
                  width: hh.width,
                  height: hh.height
                },
                dpr: xh
              }))
            };
            xh();
            const Vh = new ResizeObserver(xh);
            return Vh.observe(bh), window.addEventListener("resize", xh), window.addEventListener("scroll", xh, !0), () => {
              Vh.disconnect(), window.removeEventListener("resize", xh), window.removeEventListener("scroll", xh, !0)
            }
          }), [hh]), bh
        }(oh),
        fh = (0, kh.useRef)(th);
      fh.current = th;
      const Xh = Zh(bh, th, vh && bh.growOnClick ? Th : 1),
        Kh = function(hh, bh, Bh) {
          const xh = Math.round((hh.left + hh.width / 2) * Bh - bh / 2),
            Vh = Math.round((hh.top + hh.height / 2) * Bh - bh / 2);
          return {
            x: xh / Bh - hh.left,
            y: Vh / Bh - hh.top
          }
        }(Hh, Xh.cell, th),
        mh = (0, Oh.g)(bh.color),
        wh = (0, Oh.g)(bh.outlineColor),
        lh = (0, kh.useRef)(0);
      (0, kh.useLayoutEffect)((() => {
        if (nh) return nh.current = hh => {
          var bh;
          lh.current = hh, null === (bh = oh.current) || void 0 === bh || bh.querySelectorAll("[data-arm]").forEach((bh => {
            Object.assign(bh.style, Qh(function(hh) {
              return {
                x: Number(hh.dataset.x),
                y: Number(hh.dataset.y),
                arm: hh.dataset.arm
              }
            }(bh), hh, fh.current))
          }))
        }, () => {
          nh.current = null
        }
      }), [nh]);
      const Yh = null !== Rh && void 0 !== Rh ? Rh : lh.current;
      return (0, Wh.jsx)("div", {
        ref: oh,
        className: Vh()("CrosshairShapes", {
          CrosshairInPreview: Bh,
          CrosshairInEditor: xh || Bh,
          CrosshairSpreads: void 0 !== nh
        }),
        children: (0, Wh.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Kh.x,
            top: Kh.y,
            opacity: bh.opacity / 100
          },
          children: (0, Wh.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [Xh.ringOutline && (0, Wh.jsx)("div", {
              className: "CrosshairRing",
              style: ih(Xh.ringOutline, th, wh)
            }), Xh.outlines.map(((hh, bh) => (0, Wh.jsx)("div", {
              className: "CrosshairPart",
              ...Lh(hh),
              style: Ch(hh, Yh, th, wh)
            }, `o${bh}`))), Xh.ring && (0, Wh.jsx)("div", {
              className: "CrosshairRing",
              style: ih(Xh.ring, th, mh)
            }), Xh.fills.map(((hh, bh) => (0, Wh.jsx)("div", {
              className: "CrosshairPart",
              ...Lh(hh),
              style: Ch(hh, Yh, th, mh)
            }, `f${bh}`)))]
          })
        })
      })
    }
  },
  39710: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => nh,
      d: () => fh,
      g: () => th
    });
    var xh = Bh(39688);
    const Vh = "XH1-",
      kh = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      Oh = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      vh = ["color", "outlineColor"],
      Zh = 1 + 3 * vh.length + Oh.length + 1,
      Rh = Math.ceil(8 * Zh / Math.log2(62)),
      nh = Vh.length + Rh;

    function oh(hh) {
      let bh = 90;
      for (const Bh of hh) bh = 31 * bh + Bh & 255;
      return bh
    }
    const Wh = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Th = BigInt(Wh.length);

    function Hh(hh, bh) {
      let Bh = 0n;
      for (const Vh of hh) {
        const hh = Wh.indexOf(Vh);
        if (hh < 0) return null;
        Bh = Bh * Th + BigInt(hh)
      }
      if (Bh >> BigInt(8 * bh) !== 0n) return null;
      const xh = [];
      for (let Vh = 0; Vh < bh; Vh++) xh.unshift(Number(0xffn & Bh)), Bh >>= 8n;
      return xh
    }

    function th(hh) {
      let bh = "shapes" === hh.style ? 1 : 0;
      kh.forEach(((Bh, xh) => {
        hh[Bh] && (bh |= 1 << xh + 1)
      }));
      const Bh = [bh];
      for (const Vh of vh) {
        const bh = (0, xh.d)(Vh, hh[Vh]);
        Bh.push(bh >> 16 & 255, bh >> 8 & 255, 255 & bh)
      }
      for (const Vh of Oh) {
        const {
          min: bh,
          step: kh
        } = xh.b[Vh];
        Bh.push(Math.round(((0, xh.d)(Vh, hh[Vh]) - bh) / kh))
      }
      return Bh.push(oh(Bh)), Vh + function(hh, bh) {
        let Bh = 0n;
        for (const Vh of hh) Bh = Bh << 8n | BigInt(Vh);
        let xh = "";
        for (let Vh = 0; Vh < bh; Vh++) xh = Wh[Number(Bh % Th)] + xh, Bh /= Th;
        return xh
      }(Bh, Rh)
    }

    function fh(hh) {
      for (const bh of hh.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Rh}})`, "gi"))) {
        const hh = Xh(Hh(bh[1], Zh));
        if (hh) return hh
      }
      return null
    }

    function Xh(hh) {
      if (!hh || hh.length !== Zh || oh(hh.slice(0, -1)) !== hh[hh.length - 1]) return null;
      const bh = hh[0],
        Bh = {
          ...xh.c,
          style: 1 & bh ? "shapes" : "classic"
        };
      kh.forEach(((hh, xh) => {
        Bh[hh] = 0 !== (bh & 1 << xh + 1)
      }));
      let Vh = 1;
      for (const xh of vh) Bh[xh] = hh[Vh] << 16 | hh[Vh + 1] << 8 | hh[Vh + 2], Vh += 3;
      for (const kh of Oh) {
        const {
          min: bh,
          step: Oh
        } = xh.b[kh];
        Bh[kh] = (0, xh.d)(kh, bh + hh[Vh] * Oh), Vh++
      }
      return Bh
    }
  },
  39688: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      d: () => kh,
      g: () => Rh,
      k: () => Zh,
      m: () => nh,
      o: () => vh,
      q: () => Oh
    });
    const xh = {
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
      Vh = Object.freeze({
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

    function kh(hh, bh) {
      var Bh;
      const {
        min: kh,
        max: Oh,
        step: vh
      } = xh[hh];
      if (!Number.isFinite(bh)) return Vh[hh];
      const Zh = (null !== (Bh = String(vh).split(".")[1]) && void 0 !== Bh ? Bh : "").length,
        Rh = Number((Math.round(bh / vh) * vh).toFixed(Zh));
      return Math.min(Oh, Math.max(kh, Rh))
    }

    function Oh(hh, bh, Bh) {
      const xh = "number" === typeof Bh ? kh(bh, Bh) : Bh;
      return {
        ...hh,
        [bh]: xh
      }
    }

    function vh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Vh).every((xh => Bh.includes(xh) || hh[xh] === bh[xh]))
    }

    function Zh(hh) {
      return vh(hh, Vh)
    }

    function Rh(hh) {
      return `#${hh.toString(16).padStart(6,"0")}`
    }

    function nh(hh) {
      const bh = /^#?([0-9a-f]{6})$/i.exec(hh.trim());
      return bh ? parseInt(bh[1], 16) : null
    }
  },
  39715: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      h: () => oh,
      i: () => Wh,
      l: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(34),
      kh = Bh(39710),
      Oh = Bh(39688);
    const vh = "crosshairCode";
    let Zh = null;
    const Rh = new Set;

    function nh() {
      if (null === Zh) {
        var hh;
        const bh = Vh.e.getItem(vh);
        Zh = null !== (hh = "string" === typeof bh ? (0, kh.d)(bh) : null) && void 0 !== hh ? hh : Oh.c
      }
      return Zh
    }

    function oh(hh) {
      Zh = hh, (0, Oh.k)(hh) ? Vh.e.removeItem(vh) : Vh.e.setItem(vh, (0, kh.g)(hh));
      for (const bh of Rh) bh()
    }

    function Wh(hh) {
      return Rh.add(hh), () => {
        Rh.delete(hh)
      }
    }

    function Th() {
      const [hh, bh] = (0, xh.useState)(nh);
      return (0, xh.useEffect)((() => {
        const hh = () => {
          bh(nh())
        };
        return hh(), Wh(hh)
      }), []), hh
    }
  },
  39634: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return bh || "hotbar" !== hh
    }

    function Vh(hh, bh) {
      const Bh = hh.hudInfoPosition;
      return null !== Bh && xh(Bh, bh) ? Bh : "bottomLeft"
    }
    Bh.d(bh, {
      e: () => xh,
      i: () => Vh
    })
  },
  39551: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => vh,
      f: () => kh,
      j: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(66);
    const kh = (0, xh.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      Oh = (0, xh.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function vh(hh) {
      let {
        children: bh
      } = hh;
      const Bh = (0, xh.useContext)(kh).page;
      return null === Bh ? null : (0, Vh.createPortal)(bh, Bh)
    }

    function Zh(hh) {
      const bh = (0, xh.useContext)(Oh);
      (0, xh.useLayoutEffect)((() => {
        if (hh) return bh((hh => hh + 1)), () => {
          bh((hh => hh - 1))
        }
      }), [hh, bh])
    }
  },
  39561: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh
    });
    var xh = Bh(1835),
      Vh = Bh(1364);

    function kh(hh) {
      let {
        icon: bh
      } = hh;
      return "string" === typeof bh ? (0, Vh.jsx)(xh.b, {
        name: bh
      }) : (0, Vh.jsx)(bh, {})
    }
  },
  10981: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      f: () => oh
    });
    var xh = Bh(52);
    const Vh = "data-tab-swipe-ignore",
      kh = {
        [Vh]: ""
      },
      Oh = 60,
      vh = 2.5,
      Zh = 700,
      Rh = 24,
      nh = `input, textarea, select, [contenteditable], [${Vh}]`;

    function oh(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh, (0, xh.useEffect)((() => {
        const Bh = hh.current;
        if (!bh || null === Bh) return;
        let xh = null;
        const kh = hh => {
            xh = null;
            const bh = hh.touches[0];
            1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
              x: bh.clientX,
              y: bh.clientY,
              time: hh.timeStamp,
              target: hh.target
            })
          },
          oh = hh => {
            const bh = xh;
            if (xh = null, null === bh || hh.touches.length > 0 || hh.timeStamp - bh.time > Zh) return;
            const kh = hh.changedTouches[0],
              Rh = kh.clientX - bh.x,
              nh = kh.clientY - bh.y;
            Math.abs(Rh) >= Oh && Math.abs(Rh) >= vh * Math.abs(nh) && ! function(hh, bh) {
              for (let Bh = hh; null !== Bh && Bh !== bh; Bh = Bh.parentElement)
                if (Bh.scrollWidth > Bh.clientWidth + 1) {
                  const hh = getComputedStyle(Bh).overflowX;
                  if ("auto" === hh || "scroll" === hh) return !0
                } return !1
            }(bh.target, Bh) && Vh.current(Rh < 0 ? 1 : -1)
          },
          Wh = () => {
            xh = null
          };
        return Bh.addEventListener("touchstart", kh, {
          passive: !0
        }), Bh.addEventListener("touchend", oh, {
          passive: !0
        }), Bh.addEventListener("touchcancel", Wh, {
          passive: !0
        }), () => {
          Bh.removeEventListener("touchstart", kh), Bh.removeEventListener("touchend", oh), Bh.removeEventListener("touchcancel", Wh)
        }
      }), [hh, bh])
    }
  },
  39629: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    });
    const xh = "image/jpeg",
      Vh = "jpg"
  },
  39632: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      c: () => Rh,
      g: () => nh
    });
    var xh = Bh(2280),
      Vh = Bh(6715),
      kh = Bh(87),
      Oh = Bh(2382),
      vh = Bh(39629);

    function Zh() {
      return !(0, kh.isMobileApp)() || xh.appBridge.supports("photos")
    }
    async function Rh(hh) {
      var bh, Bh;
      if ((0, kh.isMobileApp)()) {
        const {
          saved: bh
        } = await xh.appBridge.request("photos.save", {
          data: await (0, Vh.d)(hh),
          mimeType: vh.i
        });
        return bh ? "saved" : "denied"
      }
      return (0, kh.isIOS)() && null !== (bh = (Bh = navigator).canShare) && void 0 !== bh && bh.call(Bh, {
        files: [hh]
      }) ? nh(hh) : ((0, Oh.e)(hh, hh.name), "saved")
    }
    async function nh(hh) {
      try {
        return await navigator.share({
          files: [hh]
        }), "shared"
      } catch (bh) {
        if (bh instanceof DOMException && "AbortError" === bh.name) return "Zh";
        if (bh instanceof DOMException && "NotAllowedError" === bh.name) return "needsTap";
        throw bh
      }
    }
  },
  39626: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Hh,
      c: () => th,
      d: () => fh,
      e: () => Xh
    });
    var xh = Bh(19),
      Vh = Bh(39579),
      kh = Bh(2129),
      Oh = Bh(13586);
    const vh = 64,
      Zh = 8;
    async function Rh(hh) {
      try {
        const bh = await createImageBitmap(hh, {
          resizeWidth: vh,
          resizeHeight: vh,
          resizeQuality: "high"
        });
        try {
          const hh = document.createElement("canvas");
          hh.width = vh, hh.height = vh;
          const Bh = hh.getContext("2d", {
            willReadFrequently: !0
          });
          return Bh.drawImage(bh, 0, 0, vh, vh),
            function(hh) {
              for (let bh = 0; bh < hh.length; bh += 4)
                if (hh[bh] > Zh || hh[bh + 1] > Zh || hh[bh + 2] > Zh) return !1;
              return !0
            }(Bh.getImageData(0, 0, vh, vh).data)
        } finally {
          bh.close()
        }
      } catch (bh) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", bh), !1
      }
    }
    var nh = Bh(39629);
    const oh = 8294400,
      Wh = .92,
      Th = 3;
    class Hh extends Error {
      constructor(hh) {
        super(`The photo came out blank ${hh} times`), this.name = "BlankPhotoError"
      }
    }

    function th() {
      (0, kh.k)(), xh.d.set({
        screenshotMode: !0
      })
    }

    function fh() {
      xh.d.set({
        screenshotMode: !1
      })
    }
    async function Xh() {
      const hh = performance.now(),
        bh = await async function(hh, bh) {
          let Bh = 0;
          for (; Bh < Th;) {
            let Vh;
            try {
              Vh = await hh()
            } catch (xh) {
              if (0 === Bh) throw xh;
              return {
                outcome: "failed",
                error: xh,
                blanks: Bh
              }
            }
            if (!await bh(Vh)) return {
              outcome: "saved",
              blob: Vh,
              blanks: Bh
            };
            Bh++
          }
          return {
            outcome: "refused",
            blanks: Bh
          }
        }((async () => {
          const {
            width: hh,
            height: bh,
            scale: Bh
          } = function(hh, bh, Bh) {
            const xh = Math.max(1, hh),
              Vh = Math.max(1, bh),
              kh = Math.min(Math.max(1, Bh), Math.sqrt(oh / (xh * Vh)));
            return {
              width: Math.round(xh * kh),
              height: Math.round(Vh * kh),
              scale: kh
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Vh.devTools.capturePhoto(hh, bh, {
            scale: Bh,
            type: nh.i,
            quality: Wh
          })).blob
        }), Rh);
      if (bh.blanks > 0) {
        const xh = (0, Oh.d)();
        Bh.e(355).then((() => Bh(45035))).then((Bh => {
          let {
            reportBlankPhoto: Vh
          } = Bh;
          Vh(bh.blanks, bh.outcome, hh, xh)
        })).catch((hh => {
          console.warn("Screenshot mode: couldn't report a blank photo", hh)
        }))
      }
      switch (bh.outcome) {
        case "saved":
          return new File([bh.blob], function(hh) {
            const bh = hh => String(hh).padStart(2, "0"),
              Bh = `${hh.getFullYear()}${bh(hh.getMonth()+1)}${bh(hh.getDate())}`,
              xh = `${bh(hh.getHours())}${bh(hh.getMinutes())}${bh(hh.getSeconds())}`;
            return `bloxd-${Bh}-${xh}.${nh.e}`
          }(new Date), {
            type: nh.i
          });
        case "refused":
          throw new Hh(bh.blanks);
        case "failed":
          throw bh.error
      }
    }
  },
  39786: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      f: () => kh,
      h: () => Vh,
      j: () => Zh,
      l: () => Oh
    });
    var xh = Bh(419);

    function Vh(hh, bh) {
      return !(0, xh.K)(bh) && !(0, xh.K)(hh) && bh in hh
    }

    function kh(hh, bh, Bh) {
      var Vh, kh;
      return (isNaN(Bh) || (0, xh.K)(bh.currency) || !(0, xh.K)(hh) && bh.currency in hh && Bh <= hh[bh.currency].amount) && (null === (Vh = bh.canBuy) || void 0 === Vh || Vh) && !(null !== (kh = bh.hidden) && void 0 !== kh && kh)
    }

    function Oh(hh) {
      return hh ? Object.keys(hh).sort(((bh, Bh) => {
        var xh, Vh, kh, Oh;
        const vh = (null !== (xh = null === (Vh = hh[Bh]) || void 0 === Vh ? void 0 : Vh.sortPriority) && void 0 !== xh ? xh : 0) - (null !== (kh = null === (Oh = hh[bh]) || void 0 === Oh ? void 0 : Oh.sortPriority) && void 0 !== kh ? kh : 0);
        return 0 !== vh ? vh : bh.localeCompare(Bh)
      })) : []
    }
    const vh = 3e3,
      Zh = "openShopOnCategory"
  },
  39976: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      i: () => vh
    });
    var xh = Bh(52),
      Vh = Bh(8143),
      kh = Bh(87),
      Oh = Bh(2706);

    function vh(hh, bh, Bh, Oh) {
      (0, xh.useEffect)((() => {
        var xh;
        const vh = (0, Vh.e)();
        if (!bh || null === vh || (0, kh.isMobileApp)()) return;
        const Zh = null === (xh = hh.current) || void 0 === xh ? void 0 : xh.querySelector(Bh);
        return Zh ? vh(Zh, Oh) : void 0
      }), [hh, bh, Bh, Oh])
    }

    function Zh(hh) {
      const bh = (0, xh.useRef)(null);
      return vh(bh, hh, ".InvenBody", (0, Oh.j)("inventory", (hh => null !== hh.chest)) ? "chest" : "inventory"), bh
    }
  },
  13402: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => xh
    });
    const xh = "controllerOpenKeyboard",
      Vh = "controllerKeyboardVisible"
  },
  13517: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Xh,
      h: () => lh,
      j: () => wh,
      n: () => mh,
      p: () => Ch,
      q: () => ih
    });
    var xh = Bh(133),
      Vh = Bh(52),
      kh = Bh(1910),
      Oh = Bh(1467),
      vh = Bh(23),
      Zh = Bh(34),
      Rh = Bh(13511);
    const nh = "quickChatPhrases",
      oh = "quickChatCustomPhrasesChanged",
      Wh = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Th = hh => {
        if ("string" !== typeof hh) return null;
        const bh = hh.trim().slice(0, xh.pc).trim();
        return "" === bh || bh.startsWith("/") ? null : bh
      },
      Hh = hh => {
        const bh = {};
        if (!Array.isArray(hh)) return bh;
        for (const Bh of hh) {
          if (!Array.isArray(Bh)) continue;
          const hh = Rh.i.find((hh => Wh[hh] === Bh[0])),
            xh = Th(Bh[1]);
          void 0 !== hh && null !== xh && (bh[hh] = xh)
        }
        return bh
      };
    let th = Hh(Zh.e.getItem(nh));
    const fh = () => {
      th = Hh(Zh.e.getItem(nh))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (hh => {
      hh.key !== Zh.e.userKeyToStorageKey(nh) && null !== hh.key || (fh(), vh.i.OW(oh, th))
    }));
    const Xh = () => th,
      Kh = hh => {
        th = hh;
        const bh = (hh => Rh.i.flatMap((bh => {
          const Bh = hh[bh];
          return void 0 === Bh ? [] : [
            [Wh[bh], Bh]
          ]
        })))(hh);
        0 === bh.length ? Zh.e.removeItem(nh) : Zh.e.setItem(nh, bh), vh.i.OW(oh, hh)
      },
      mh = (hh, bh, Bh) => {
        const xh = Th(bh),
          Vh = {
            ...th
          };
        null === xh || xh === Bh ? delete Vh[hh] : Vh[hh] = xh, Vh[hh] !== th[hh] && Kh(Vh)
      },
      wh = hh => {
        if (void 0 !== th[hh]) {
          const bh = {
            ...th
          };
          delete bh[hh], Kh(bh)
        }
      },
      lh = () => {
        Object.keys(th).length > 0 && Kh({})
      },
      Ch = () => (0, kh.i)(oh, th),
      ih = () => {
        const {
          t: hh
        } = (0, Oh.D)(), bh = Ch();
        return (0, Vh.useMemo)((() => Rh.i.map((Bh => {
          var xh;
          return null !== (xh = bh[Bh]) && void 0 !== xh ? xh : hh(Bh)
        }))), [hh, bh])
      }
  },
  13511: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      i: () => xh,
      j: () => Vh
    });
    const xh = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Vh = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(hh) {
          return !(hh - this.lastSendMs < 2e3) && (this.lastSendMs = hh, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      kh = (hh, bh, Bh) => {
        if (!hh.startsWith("/")) return [];
        const xh = [];
        for (let Vh = bh.length - 1; Vh >= 0 && xh.length < Bh; Vh--) {
          const Bh = bh[Vh].trim();
          Bh.startsWith(hh) && Bh !== hh && !xh.includes(Bh) && xh.push(Bh)
        }
        return xh
      }
  },
  13616: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(3046),
      kh = Bh(1804),
      Oh = Bh(1851),
      vh = Bh(7191);
    const Zh = async () => {
      if ((0, Oh.i)()) {
        if (!0 !== await kh.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== xh.d.get("gameState")) return
      }
      const hh = await (0, vh.b)();
      "stay" !== hh && "inGame" === xh.d.get("gameState") && ("save" === hh && (0, vh.g)(), (0, Vh.f)())
    }
  },
  8143: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      i: () => Vh
    });
    let xh = null;

    function Vh(hh) {
      xh = hh
    }

    function kh() {
      return xh
    }
  },
  39585: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = new Set(["chunkBorders"])
  },
  39579: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      coreDevTools: () => Vh,
      devTools: () => kh
    });
    var xh = Bh(1594);
    const Vh = {
      tools: Bh(39585).e,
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
    const kh = new class {
      constructor() {
        this.host = Vh
      }
      setHost(hh) {
        this.host = null !== hh && void 0 !== hh ? hh : Vh
      }
      supports(hh) {
        return this.host.tools.has(hh)
      }
      downloadScene(hh, bh) {
        return this.host.downloadScene(hh, bh)
      }
      setAmbientLightIntensity(hh) {
        return this.host.setAmbientLightIntensity(hh)
      }
      capturePhoto(hh, bh, Bh) {
        return this.host.capturePhoto(hh, bh, Bh)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, xh.Db)((() => {
      kh.setHost(Vh)
    }))
  },
  39872: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => Rh
    });
    var xh = Bh(2022),
      Vh = Bh(3675);

    function kh(hh) {
      var bh;
      return {
        ...Vh.e.store,
        yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
      }
    }

    function Oh(hh, bh) {
      hh instanceof Promise ? hh.then(bh).catch((hh => {
        console.error("Couldn't open the preview", hh)
      })) : bh(hh)
    }
    class vh {
      constructor(hh) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Oh(hh, (hh => {
          this.closed ? hh.close() : (this.opened = hh, null !== this.size && hh.resize(this.size.width, this.size.height), null !== this.view && hh.show(this.view))
        }))
      }
      show(hh) {
        var bh;
        this.view = hh, null === (bh = this.opened) || void 0 === bh || bh.show(hh)
      }
      resize(hh, bh) {
        var Bh;
        this.size = {
          width: hh,
          height: bh
        }, null === (Bh = this.opened) || void 0 === Bh || Bh.resize(hh, bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    class Zh {
      constructor(hh) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(hh).then((hh => hh.ready)), Oh(hh, (hh => {
          if (this.closed) hh.close();
          else {
            this.opened = hh, null !== this.size && hh.resize(...this.size);
            for (const [bh, Bh] of this.cosmetics) hh.setCosmetic(bh, Bh);
            null !== this.armour && hh.setArmour(this.armour), this.still && hh.setStill(!0), this.sceneShown && hh.showScene(!0), this.parked && hh.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
      }
      setCosmetic(hh, bh) {
        var Bh;
        this.cosmetics.set(hh, bh), null === (Bh = this.opened) || void 0 === Bh || Bh.setCosmetic(hh, bh)
      }
      setNametag(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setNametag(hh)
      }
      playEmote(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.playEmote(hh)
      }
      setArmour(hh) {
        var bh;
        this.armour = hh, null === (bh = this.opened) || void 0 === bh || bh.setArmour(hh)
      }
      showScene(hh) {
        var bh;
        this.sceneShown = hh, null === (bh = this.opened) || void 0 === bh || bh.showScene(hh)
      }
      setParked(hh) {
        var bh;
        this.parked = hh, null === (bh = this.opened) || void 0 === bh || bh.setParked(hh)
      }
      setStill(hh) {
        var bh;
        this.still = hh, null === (bh = this.opened) || void 0 === bh || bh.setStill(hh)
      }
      setOrbit(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setOrbit(hh)
      }
      resetCamera() {
        var hh;
        null === (hh = this.opened) || void 0 === hh || hh.resetCamera()
      }
      setZoom(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setZoom(hh)
      }
      async untilDrawn(hh) {
        var bh;
        await this.ready, await (null === (bh = this.opened) || void 0 === bh ? void 0 : bh.untilDrawn(hh))
      }
      async untilShown() {
        var hh, bh;
        await this.ready, await (null === (hh = this.opened) || void 0 === hh || null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh))
      }
      lastShown() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
      }
      drawWaitState() {
        var hh, bh, Bh;
        return null === this.opened ? {
          opened: "false"
        } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
      }
      cantDraw() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh || null === (Bh = bh.cantDraw) || void 0 === Bh ? void 0 : Bh.call(bh)) && void 0 !== hh && hh
      }
      resize() {
        for (var hh, bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        this.size = Bh, null === (hh = this.opened) || void 0 === hh || hh.resize(...Bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    const Rh = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(hh) {
        this.host = hh
      }
      setDefaultHost(hh) {
        this.makeDefault = hh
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
      openMob(hh) {
        return new vh(this.current().openMob(hh))
      }
      openPet(hh) {
        return new vh(this.current().openPet(hh))
      }
      openMobLineup(hh) {
        return new vh(this.current().openMobLineup(hh))
      }
      client() {
        return this.current().client
      }
      openCharacter(hh, bh) {
        return new Zh(this.current().openCharacter(hh, bh))
      }
    }
  },
  39863: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh.c,
      f: () => kh,
      i: () => xh.g
    });
    var xh = Bh(39872);
    class Vh {
      constructor() {
        this.client = "wasm"
      }
      open(hh) {
        return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
          const bh = xh.g.hostNow();
          if (bh === this) throw new Error("the wasm client's previews set no host");
          return hh(bh)
        }))
      }
      openMob(hh) {
        return this.open((bh => bh.openMob(hh)))
      }
      openPet(hh) {
        return this.open((bh => bh.openPet(hh)))
      }
      openMobLineup(hh) {
        return this.open((bh => bh.openMobLineup(hh)))
      }
      openCharacter(hh, bh) {
        return this.open((Bh => Bh.openCharacter(hh, bh)))
      }
    }

    function kh(hh) {
      return xh.g.openMobLineup(hh)
    }
    xh.g.setDefaultHost((() => new Vh))
  },
  39775: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      f: () => kh
    });
    const xh = new Map;

    function Vh(hh) {
      var bh;
      return null === hh ? null : null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
    }

    function kh(hh, bh) {
      return xh.set(hh, bh), () => {
        xh.get(hh) === bh && xh.delete(hh)
      }
    }
  },
  13667: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(1748),
      kh = Bh(87);
    const Oh = {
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

    function vh() {
      return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Zh = new class {
      constructor(hh) {
        this.deps = hh, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(hh, bh) {
        var Bh;
        if (!this.deps.enabled()) return;
        const xh = Oh[hh],
          Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
        if (null === Vh) return void console.warn("No vibration pattern for", hh);
        const kh = this.deps.now();
        kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this.playingUntil = kh + Vh.reduce(((hh, bh) => hh + bh), 0), this.playingPriority = xh.priority, this.deps.vibrate(Vh))
      }
    }({
      vibrate: hh => {
        navigator.vibrate([...hh])
      },
      now: () => performance.now(),
      enabled: () => vh() && xh.d.get("isTouchScreen") && xh.d.get("clientEscMenuOptions").vibration && !(0, Vh.e)()
    })
  },
  8634: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return Oh(hh, bh)
    }

    function Vh(hh, bh) {
      return Oh(kh(hh), kh(bh))
    }

    function kh(hh) {
      var bh, Bh, xh, Vh, kh;
      return {
        textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
        modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
        skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
        customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
      }
    }

    function Oh(hh, bh) {
      if (hh === bh) return !0;
      if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
      const Bh = hh,
        xh = bh,
        Vh = Object.keys(Bh);
      return Vh.length === Object.keys(xh).length && Vh.every((hh => Object.prototype.hasOwnProperty.call(xh, hh) && Oh(Bh[hh], xh[hh])))
    }
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    })
  },
  8630: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh
    });
    var xh = Bh(3065),
      Vh = Bh(8634);
    let kh = null;

    function Oh(hh) {
      kh = {
        pack: hh.metaData.id === xh.e ? null : hh
      }
    }

    function vh(hh) {
      return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
    }
  },
  13504: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return !hh.hidden && (bh || !hh.isRewardedAd)
    }

    function Vh(hh) {
      return "object" === typeof hh ? hh.option : hh
    }

    function kh(hh, bh) {
      var Bh;
      if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
        for (const Bh of hh.userInput.dropdownOptions)
          if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
        console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
      }
      return hh.cost
    }

    function Oh(hh, bh, Bh) {
      var xh;
      const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
      return hh.filter((hh => !Vh.includes(hh)))
    }
    Bh.d(bh, {
      c: () => kh,
      f: () => Vh,
      h: () => Oh,
      i: () => xh
    })
  },
  39803: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => Vh
    });
    const xh = "bedwarsQuickBuy",
      Vh = ["damage", "protection", "generator"]
  },
  39702: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);