export const id = 105;
export const ids = [105, 281, 282];
export const modules = {
  39115: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk,
      e: () => xk,
      f: () => Hk,
      i: () => ck
    });
    var Qk = Gk(450),
      hk = Gk(39117);

    function ck(kk) {
      return Object.entries(kk).sort(((kk, mk) => mk[1] - kk[1]))
    }

    function xk(kk, mk) {
      var Gk, Qk;
      return null !== (Gk = null === mk || void 0 === mk || null === (Qk = mk[kk]) || void 0 === Qk ? void 0 : Qk.icon) && void 0 !== Gk ? Gk : `${kk} Enchantment`
    }

    function Hk(kk, mk) {
      var Gk;
      return `${kk}\xa0${null!==(Gk=(0,Qk.D)(mk))&&void 0!==Gk?Gk:mk}`
    }

    function Jk(kk, mk, Gk) {
      const Jk = ck(mk),
        dk = (0, Qk.mb)(kk);
      dk.push(kk ? "\n\n" : "\n");
      for (const [Qk, hk] of Jk) dk.push({
        icon: xk(Qk, Gk),
        style: {
          fontSize: "1.5rem"
        }
      }), dk.push({
        str: `${Hk(Qk,hk)}\n`
      });
      dk.push({
        str: "\n"
      });
      for (const [Qk, ck] of Jk) {
        var Zk, jk;
        const kk = xk(Qk, Gk),
          mk = null !== (Zk = null === Gk || void 0 === Gk || null === (jk = Gk[Qk]) || void 0 === jk ? void 0 : jk.description) && void 0 !== Zk ? Zk : (0, hk.h)(Qk);
        dk.push({
          icon: kk,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), dk.push({
          str: mk,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), dk.push({
          str: "\n"
        })
      }
      return dk
    }
  },
  39184: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      e: () => jk,
      h: () => Mk,
      j: () => Zk,
      n: () => gk,
      q: () => ek,
      s: () => nk,
      u: () => Uk,
      x: () => lk
    });
    var Qk = Gk(732),
      hk = Gk(767),
      ck = Gk(3305),
      xk = Gk(4991),
      Hk = Gk(39186),
      Jk = Gk(6444);
    const dk = 420,
      Zk = 200,
      jk = .146,
      Mk = 16;

    function nk(kk, mk) {
      const Gk = (kk - 2 * Mk) / Jk.b,
        Qk = Math.floor(Math.min(mk, dk, Gk));
      return Qk >= Zk ? Qk : 0
    }

    function ek(kk, mk) {
      const Gk = kk.slice(-Qk.e.length),
        hk = new Uint32Array(Qk.e.length);
      for (let xk = 0; xk < Qk.e.length; xk++) {
        var ck;
        const kk = null !== (ck = Gk[xk]) && void 0 !== ck ? ck : null,
          Qk = null === kk ? void 0 : mk(kk.name);
        void 0 !== Qk && (hk[xk] = Qk | pk(kk) << 16)
      }
      return hk
    }
    const Xk = 15;

    function Uk(kk, mk, Gk) {
      return Gk || !kk && !mk ? "still" : kk && mk ? "glint_animated" : kk ? "glint" : "animated"
    }

    function gk(kk) {
      return kk.some((kk => kk >>> 16 > 0))
    }

    function lk(kk) {
      const mk = void 0 !== kk.pet && null !== (0, Hk.h)(kk.pet),
        Gk = void 0 !== kk.aura && null !== (0, Hk.d)(kk.aura);
      return !(!mk && !Gk) || hk.s.some((mk => {
        var Gk, Qk;
        const hk = kk[mk],
          Hk = void 0 === hk || null === (Gk = (0, ck.h)(mk, hk)) || void 0 === Gk ? void 0 : Gk.attachments;
        return null !== (Qk = null === Hk || void 0 === Hk ? void 0 : Hk.some((kk => {
          var mk;
          return void 0 !== kk.animation || void 0 !== (0, xk.c)(null !== (mk = kk.texture) && void 0 !== mk ? mk : kk.modelGlb)
        }))) && void 0 !== Qk && Qk
      }))
    }

    function pk(kk) {
      var mk, Gk;
      const Qk = null === kk || void 0 === kk || null === (mk = kk.attributes) || void 0 === mk || null === (Gk = mk.customAttributes) || void 0 === Gk ? void 0 : Gk.enchantmentTier,
        hk = "string" === typeof Qk ? /^Tier ([1-5])$/.exec(Qk) : null;
      return null === hk ? 0 : Number(hk[1])
    }
  },
  39125: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Mk,
      f: () => Ck,
      i: () => pk,
      k: () => Zk,
      m: () => qk,
      q: () => nk,
      s: () => Xk,
      u: () => lk,
      v: () => jk,
      w: () => ek
    });
    var Qk = Gk(732),
      hk = Gk(439),
      ck = Gk(745),
      xk = Gk(450),
      Hk = Gk(3907),
      Jk = Gk(39130),
      dk = Gk(39115);

    function Zk(kk, mk) {
      var Gk;
      let {
        player: Qk,
        chestOrCreative: hk
      } = kk;
      var ck;
      return mk < Qk.length ? null !== (ck = Qk[mk]) && void 0 !== ck ? ck : null : null !== (Gk = hk[mk - Qk.length]) && void 0 !== Gk ? Gk : null
    }

    function jk(kk, mk) {
      var Gk, hk;
      const ck = kk.player.length;
      if (mk >= ck || !kk.chest) return [0, ck - Qk.e.length];
      const [xk, Hk] = null !== (Gk = null === (hk = (0, Jk.e)(kk.chest.type)) || void 0 === hk ? void 0 : hk.quickMoveRange) && void 0 !== Gk ? Gk : [0, kk.chest.numSlots];
      return [ck + xk, ck + Hk]
    }

    function Mk(kk) {
      var mk;
      return null !== (mk = kk.amount) && void 0 !== mk ? mk : 0
    }

    function nk(kk) {
      return 0 === kk.button || void 0 === kk.button
    }

    function ek(kk) {
      return !!kk.shiftKey
    }

    function Xk(kk) {
      return "touches" in kk || "touch" === kk.pointerType || "pen" === kk.pointerType
    }
    const Uk = new Set,
      gk = 50;

    function lk(kk, mk) {
      var Gk;
      const Qk = null === (Gk = kk[mk]) || void 0 === Gk ? void 0 : Gk.displayName;
      return (0, ck.F)(Qk) ? "string" !== typeof mk ? "" : (!Uk.has(mk) && Uk.size < gk && (Uk.add(mk), console.warn(`No item called "${mk}", so its hover shows the name as given`)), mk) : Qk
    }

    function pk(kk, mk, Gk) {
      var Qk, Jk, Zk, jk, Mk, nk, ek, Xk, Uk, gk, pk, qk, Ck, Rk;
      const Pk = kk.attributes,
        Lk = null !== (Qk = null === (Jk = mk[kk.name]) || void 0 === Jk ? void 0 : Jk.rootName) && void 0 !== Qk ? Qk : kk.name,
        ik = null !== (Zk = null !== (jk = Pk.customDisplayName) && void 0 !== jk ? jk : null === (Mk = mk[kk.name]) || void 0 === Mk ? void 0 : Mk.displayName) && void 0 !== Zk ? Zk : lk(mk, Lk);
      let Ik = ik;
      const Tk = null === (nk = Pk.customAttributes) || void 0 === nk ? void 0 : nk.enchantmentTier;
      Tk && (Ik = (0, xk.mb)(ik, {
        colour: xk.cb[Tk]
      }));
      const vk = null !== (ek = null !== (Xk = null !== (Uk = function(kk, mk) {
        var Gk;
        if (void 0 === kk || null !== (Gk = mk.customAttributes) && void 0 !== Gk && Gk.author) return kk;
        const Qk = (0, hk.zc)(kk);
        return Qk.every((kk => "string" === typeof kk)) ? kk : Qk.map((kk => "string" === typeof kk ? kk : {
          icon: kk.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Pk.customDescription, Pk)) && void 0 !== Uk ? Uk : null === (gk = mk[kk.name]) || void 0 === gk ? void 0 : gk.description) && void 0 !== Xk ? Xk : null === (pk = mk[Lk]) || void 0 === pk ? void 0 : pk.description) && void 0 !== ek ? ek : "";
      let Sk = vk;
      if (null !== (qk = Pk.customAttributes) && void 0 !== qk && qk.enchantments) Sk = (0, dk.b)(vk, Pk.customAttributes.enchantments, Pk.customAttributes.enchantmentData);
      else if (Gk[Lk]) Sk = (0, xk.mb)(vk), Sk.push({
        str: "\n"
      }), Sk.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Ck = Pk.customAttributes) && void 0 !== Ck && Ck.mobSettings) {
        var uk, Dk;
        const kk = Pk.customAttributes.mobSettings;
        var ak, wk;
        if (Sk = [], (0, ck.F)(Pk.customAttributes.health) || (Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Sk.push({
            str: " "
          }), Sk.push({
            str: Pk.customAttributes.health.toString()
          }), (0, ck.F)(kk.maxHealth) || (Sk.push({
            str: "/"
          }), Sk.push({
            str: kk.maxHealth.toString()
          }))), !(0, ck.F)(kk.attackDamage) && kk.attackDamage > 0 && (Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Sk.push({
            str: " "
          }), Sk.push({
            str: kk.attackDamage.toString()
          })), !(0, ck.F)(kk.secondaryAttackDamage) && kk.secondaryAttackDamage > 0 && (Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Sk.push({
            str: " "
          }), Sk.push({
            str: kk.secondaryAttackDamage.toString()
          })), (0, ck.F)(kk.baseRunningSpeed) || (Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Sk.push({
            str: " "
          }), Sk.push({
            str: kk.baseRunningSpeed.toFixed(2)
          })), "Saddled" === kk.metaInfo) Sk.push({
          str: "\n"
        }), Sk.push({
          str: {
            translationKey: "general:has"
          }
        }), Sk.push({
          str: " "
        }), Sk.push({
          icon: null !== (ak = null === (wk = kk.tameInfo) || void 0 === wk ? void 0 : wk.saddleItemName) && void 0 !== ak ? ak : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Sk.push({
            str: "\n"
          }), Sk.push({
            str: "\n"
          }), kk.petInfo && null !== (uk = kk.tameInfo) && void 0 !== uk && uk.supportsFriendship) {
          const mk = Hk.e.getIconsFromFriendshipPoints(kk.petInfo.friendshipPoints);
          for (const kk of mk) Sk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          Sk.push({
            str: "\n"
          });
          const Gk = Hk.e.getMobHungerLevel(kk.petInfo.lastFedAt);
          for (const kk of Hk.e.hungerLevelIcons[Gk]) Sk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          Sk.push({
            str: " "
          }), Sk.push({
            str: Hk.e.hungerLevelTranslations[Gk],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (kk.tameInfo && null !== (Dk = kk.tameInfo) && void 0 !== Dk && Dk.supportsFriendship) {
          var Ek, Yk;
          let mk = null !== (Ek = kk.tameInfo.likedFoods) && void 0 !== Ek ? Ek : [];
          Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Hk.e.feedTextColours[Hk.e.MobFoodType.Superliked]
            }
          }), Sk.push({
            str: " "
          }), null !== (Yk = kk.petInfo) && void 0 !== Yk && Yk.superlikedFoodKnown ? (Sk.push({
            icon: kk.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), mk = mk.filter((mk => mk !== kk.petInfo.superlikedFood))) : Sk.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Hk.e.feedTextColours[Hk.e.MobFoodType.Liked]
            }
          }), Sk.push({
            str: " "
          });
          for (const kk of mk) Sk.push({
            icon: kk,
            style: {
              fontSize: "1.5em"
            }
          });
          Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Hk.e.feedTextColours[Hk.e.MobFoodType.Neutral]
            }
          }), Sk.push({
            str: " "
          });
          for (const Gk of null !== (Ok = kk.tameInfo.neutralFoods) && void 0 !== Ok ? Ok : []) {
            var Ok;
            Sk.push({
              icon: Gk,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Sk.push({
            str: "\n"
          }), Sk.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Hk.e.feedTextColours[Hk.e.MobFoodType.Disliked]
            }
          }), Sk.push({
            str: " "
          });
          for (const Gk of null !== (Kk = kk.tameInfo.dislikedFoods) && void 0 !== Kk ? Kk : []) {
            var Kk;
            Sk.push({
              icon: Gk,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Sk.length > 0 ? (Sk.shift(), Sk.unshift(...(0, xk.mb)(vk))) : Sk = (0, xk.mb)(vk)
      }
      return {
        name: Ik,
        desc: Sk,
        fontStyle: null !== (Rk = Pk.customAttributes) && void 0 !== Rk && Rk.author ? "italic" : "normal"
      }
    }

    function qk(kk, mk, Gk, Qk) {
      const hk = Zk(kk, Gk),
        ck = Zk(kk, Qk);
      if (!hk) return !1;
      const xk = mk[hk.name].armourReduction,
        Hk = mk[ck.name].armourReduction;
      if (Hk === xk) {
        var Jk, dk, jk, Mk;
        const kk = null !== (Jk = null === (dk = hk.attributes.customAttributes) || void 0 === dk ? void 0 : dk.enchantmentTier) && void 0 !== Jk ? Jk : "Tier 0",
          mk = null !== (jk = null === (Mk = ck.attributes.customAttributes) || void 0 === Mk ? void 0 : Mk.enchantmentTier) && void 0 !== jk ? jk : "Tier 0";
        return parseInt(kk.replace("Tier ", "")) >= parseInt(mk.replace("Tier ", ""))
      }
      return xk > Hk
    }

    function Ck(kk) {
      let mk;
      if ("number" === typeof kk) {
        const Gk = document.querySelector(`[data-inven-idx="${kk}"]`);
        if (!Gk) return null;
        mk = Gk.getBoundingClientRect()
      } else mk = kk.getBoundingClientRect();
      return {
        x: mk.left + mk.width / 2,
        y: mk.top + mk.height / 2
      }
    }
  },
  38996: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => nk,
      g: () => ek,
      h: () => Xk
    });
    var Qk = Gk(1500),
      hk = Gk(68),
      ck = Gk(39004),
      xk = Gk(1707),
      Hk = Gk(6948),
      Jk = Gk(4188),
      dk = Gk(110),
      Zk = Gk(2629),
      jk = Gk(1922),
      Mk = Gk(1322);

    function nk(kk) {
      let {
        show: mk,
        onClose: Gk
      } = kk;
      const {
        requestedGameNameWithVariation: hk,
        lobbyName: ck,
        shownLobbyName: xk
      } = (0, Zk.l)("connectedGame"), nk = (0, Jk.b)(hk, ck, !1);
      return dk.featureFlags.canUseInviteLinks && (0, Mk.jsx)(Hk.b, {
        className: "InviteLinkBoxBackgroundScreen",
        show: mk,
        close: Gk,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, Mk.jsxs)(Qk.c, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, Mk.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, Mk.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, Mk.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === nk ? (0, Mk.jsx)(jk.b, {}) : nk, (0, Mk.jsx)("br", {}), "Lobby Name: ", xk, (0, Mk.jsx)("br", {}), (0, Mk.jsx)("br", {}), (0, Mk.jsx)("br", {}), (0, Mk.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, Mk.jsx)(ek, {})]
        })
      })
    }

    function ek() {
      var kk;
      const mk = null !== (kk = Xk(dk.featureFlags.canUseInviteLinks)) && void 0 !== kk ? kk : "Loading Link...";
      return dk.featureFlags.canUseInviteLinks && (0, Mk.jsx)(ck.c, {
        text: mk
      })
    }

    function Xk(kk) {
      const [mk, Gk] = (0, hk.useState)(null);
      return (0, hk.useEffect)((() => {
        if (!kk) return;
        let mk = !0;
        return (0, xk.G)().then((kk => {
          mk && Gk(kk)
        })).catch((kk => {
          console.error("Failed to get invite link:", kk)
        })), () => {
          mk = !1
        }
      }), [kk]), mk
    }
  },
  38949: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => gk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(87),
      Hk = Gk(38952),
      Jk = Gk(38935),
      dk = Gk(10438),
      Zk = Gk(5296),
      jk = Gk(5066),
      Mk = Gk(1347),
      nk = Gk(38955),
      ek = Gk(1111),
      Xk = Gk(5306),
      Uk = Gk(1322);

    function gk(kk) {
      let {
        tabs: mk,
        value: Gk,
        onChange: Qk,
        ariaLabel: gk,
        reselectable: lk,
        rowRef: pk,
        swipeable: qk = !1,
        dropdown: Ck = !1
      } = kk;
      const Rk = (0, ck.useRef)(null),
        Pk = null !== pk && void 0 !== pk ? pk : Rk,
        {
          tabs: Lk,
          body: ik,
          pageTabs: Ik
        } = (0, ck.useContext)(Jk.h);
      (0, dk.d)(ik, qk && null !== Lk, (kk => {
        const hk = mk.findIndex((kk => kk.value === Gk)),
          ck = mk[hk + kk];
        void 0 !== ck && Qk(ck.value)
      }));
      const Tk = (0, ek.i)(Mk.s),
        vk = mk.length > 1 && (Tk || Ck || Ik),
        Sk = Ik && mk.length < 2;
      if ((0, nk.d)(Pk, {
          attached: null !== Lk && !Sk
        }), (0, ck.useLayoutEffect)((() => {
          const kk = Pk.current,
            mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".SegmentedToggleOptionSelected");
          kk && mk && (0, Xk.c)(kk, mk, "x")
        }), [Gk, Lk, Pk, vk]), null === Lk || Sk) return null;
      const uk = mk.map((kk => ({
        value: kk.value,
        label: (0, Uk.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": kk.value,
          children: [(0, Uk.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Uk.jsx)(Hk.d, {
              icon: kk.icon
            })
          }), (0, Uk.jsx)("span", {
            className: "MenuBarTabLabel",
            children: kk.label
          })]
        }),
        ariaLabel: kk.label
      })));
      return (0, xk.createPortal)((0, Uk.jsxs)("div", {
        ref: Pk,
        className: hk()({
          MenuBarTabsDropdown: vk,
          MenuBarTabs: !vk
        }),
        children: [vk && (0, Uk.jsx)(Zk.b, {
          options: uk,
          value: Gk,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: kk => {
            Qk(kk.value)
          }
        }), !vk && (0, Uk.jsx)(jk.d, {
          options: uk,
          value: Gk,
          padTabs: "2",
          ariaLabel: gk,
          reselectable: lk,
          onChange: Qk
        })]
      }), Lk)
    }
  },
  38941: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ek,
      g: () => Xk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(38935),
      Hk = Gk(38949),
      Jk = Gk(38960),
      dk = Gk(38962),
      Zk = Gk(1347),
      jk = Gk(1111),
      Mk = Gk(5306),
      nk = Gk(1322);
    const ek = (0, ck.forwardRef)((function(kk, mk) {
      let {
        className: Gk,
        bleed: Qk = !1,
        clearFoot: ck = !1,
        ...xk
      } = kk;
      return (0, nk.jsx)("div", {
        ref: mk,
        className: hk()("FullScreenMenu", {
          FullScreenMenuBleed: Qk,
          FullScreenMenuClearFoot: ck
        }, Gk),
        ...xk
      })
    }));

    function Xk(kk) {
      let {
        tabs: mk,
        value: Gk,
        onChange: Qk,
        ariaLabel: ek,
        reselectable: Xk = !1,
        swipeable: Uk = !1,
        tabsRef: gk,
        tallTabs: lk = !1,
        children: pk
      } = kk;
      const qk = (0, jk.i)(Zk.g),
        {
          pageTabs: Ck
        } = (0, ck.useContext)(xk.h);
      (0, xk.l)(!qk && !Ck);
      const Rk = (0, ck.useRef)(null),
        Pk = (0, ck.useCallback)((kk => {
          Rk.current = kk, null === gk || void 0 === gk || gk(kk)
        }), [gk]);
      return (0, ck.useLayoutEffect)((() => {
        const kk = Rk.current,
          mk = null === kk || void 0 === kk ? void 0 : kk.querySelector(".ActiveMenuSideBarBodyTab");
        kk && mk && (0, Mk.c)(kk, mk, "y")
      }), [Gk, qk]), (0, nk.jsxs)("div", {
        className: hk()("TabbedMenu", {
          TabbedMenuTabsInBar: qk,
          TabbedMenuUnderBar: Ck && !qk
        }),
        children: [qk && (0, nk.jsx)(Hk.e, {
          tabs: mk,
          value: Gk,
          onChange: Qk,
          ariaLabel: ek,
          reselectable: Xk,
          swipeable: Uk,
          dropdown: !0
        }), !qk && (0, nk.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Ck && (0, nk.jsx)(Jk.e, {
            place: "tabs"
          }), (0, nk.jsx)("div", {
            ref: Pk,
            className: "TabbedMenuTabs",
            children: (0, nk.jsx)(dk.b, {
              items: mk.map((kk => ({
                id: kk.value,
                title: kk.label,
                icon: kk.icon,
                redDot: !1
              }))),
              selectedItemId: Gk,
              ariaLabel: ek,
              onClick: kk => {
                (kk !== Gk || Xk) && Qk(kk)
              },
              tall: lk
            })
          })]
        }), (0, nk.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: pk
        })]
      })
    }
  },
  38960: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      e: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(19),
      Hk = Gk(12959),
      Jk = Gk(1298),
      dk = Gk(1311),
      Zk = Gk(1307),
      jk = Gk(1424),
      Mk = Gk(1807),
      nk = Gk(1913),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        className: mk,
        labelClassName: Gk,
        quiet: Qk,
        titled: hk,
        analyticsClick: ck
      } = kk;
      const {
        t: xk
      } = (0, jk.F)(), Jk = xk("settingsMenu:exitGame");
      return (0, ek.jsx)(nk.S, {
        quiet: Qk,
        className: mk,
        analyticsClick: ck,
        title: hk ? Jk : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, Hk.e)()
        },
        children: (0, ek.jsxs)("span", {
          className: Gk,
          children: [(0, ek.jsx)(Mk.c, {
            name: "right-from-bracket"
          }), (0, ek.jsx)("span", {
            className: "LeaveLobbyText",
            children: Jk
          })]
        })
      })
    }
    const Uk = (0, Qk.memo)((function(kk) {
      let {
        place: mk
      } = kk;
      const {
        gameState: Gk
      } = (0, xk.o)(["gameState"]), Qk = (0, Zk.G)((0, dk.d)((0, Jk.j)()));
      return "inGame" !== Gk || "page" !== (null === Qk || void 0 === Qk ? void 0 : Qk.kind) ? null : (0, ek.jsx)(Xk, {
        quiet: !0,
        className: ck()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === mk,
          MenuPageLeaveOnTabs: "tabs" === mk
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === mk,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Zk.n)(Qk)
        }
      })
    }))
  },
  39353: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Uk,
      g: () => gk,
      i: () => Jk,
      m: () => Zk,
      n: () => Mk,
      r: () => Xk
    });
    var Qk = Gk(68),
      hk = Gk(1544),
      ck = Gk(19);
    let xk = !1;
    const Hk = new hk.e;

    function Jk() {
      const [kk, mk] = (0, Qk.useState)(xk);
      return (0, Qk.useEffect)((() => (mk(xk), Hk.add(mk))), []), kk
    }
    const dk = 800;

    function Zk(kk) {
      return pk(kk + dk)
    }
    const jk = 600;

    function Mk(kk) {
      return pk(kk + jk)
    }
    let nk = 0,
      ek = 0;

    function Xk(kk) {
      (0, Qk.useEffect)((() => {
        if (kk) return lk(nk + 1, ek), () => {
          lk(nk - 1, ek)
        }
      }), [kk])
    }

    function Uk(kk) {
      (0, Qk.useEffect)((() => {
        if (kk) return ck.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          ck.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [kk])
    }

    function gk(kk) {
      (0, Qk.useEffect)((() => {
        if (kk) return lk(nk, ek + 1), () => {
          lk(nk, ek - 1)
        }
      }), [kk])
    }

    function lk(kk, mk) {
      nk = kk, ek = mk, ck.b.set({
        isUiHiddenByPostMatch: kk > 0
      });
      const Gk = kk + mk > 0;
      Gk !== xk && (xk = Gk, Hk.forEach((kk => {
        kk(Gk)
      })))
    }

    function pk(kk) {
      const [mk, Gk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        const mk = kk - performance.now();
        if (mk <= 0) return void Gk(kk);
        const Qk = window.setTimeout((() => {
          Gk(kk)
        }), mk);
        return () => {
          window.clearTimeout(Qk)
        }
      }), [kk]), mk === kk || performance.now() >= kk
    }
  },
  39094: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(2629),
      Hk = Gk(1322);

    function Jk(kk) {
      const mk = Math.floor(kk / 3600),
        Gk = Math.floor(kk % 3600 / 60),
        Qk = Math.floor(kk % 60),
        hk = `${Gk.toString().padStart(2,"0")}:${Qk.toString().padStart(2,"0")}`;
      return mk > 0 ? `${mk}:${hk}` : hk
    }
    const dk = (0, Qk.memo)((function(kk) {
      let {
        className: mk
      } = kk;
      const {
        recording: Gk,
        seconds: Qk
      } = (0, xk.l)("replayRecorder");
      return Gk ? (0, Hk.jsxs)("div", {
        className: ck()("RecordingIndicator", mk),
        "data-camera-keeper": "",
        children: [(0, Hk.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Hk.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Hk.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Jk(Qk)
        })]
      }) : null
    }))
  },
  39351: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      f: () => Hk,
      j: () => xk
    });
    var Qk = Gk(1757),
      hk = Gk(10170);
    const ck = "Failed to load recording";

    function xk(kk, mk, Gk) {
      var ck;
      console.error(mk), Qk.NotificationProvider.showAlertPopup({
        title: kk,
        subtitle: null !== (ck = (0, hk.n)(mk)) && void 0 !== ck ? ck : Gk,
        confirmText: "OK"
      })
    }

    function Hk(kk) {
      xk(ck, kk, hk.c.cantOpen.text)
    }
  },
  39345: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck
    });
    var Qk = Gk(2629),
      hk = Gk(6585);

    function ck() {
      const kk = (0, hk.i)(),
        mk = (0, Qk.j)("replay", (kk => null !== kk));
      return kk || mk
    }
  },
  39312: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1322);
    const xk = 21,
      Hk = 2 * Math.PI * xk;

    function Jk(kk) {
      let {
        tier: mk,
        state: Gk,
        progress: Qk,
        size: Jk = "large"
      } = kk;
      const dk = hk()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Jk,
        SeasonPassTierNodeLarge: "large" === Jk,
        SeasonPassTierNodeReached: "reached" === Gk,
        SeasonPassTierNodeEarning: "earning" === Gk
      });
      if ("earning" !== Gk || "large" === Jk) return (0, ck.jsx)("span", {
        className: dk,
        children: (0, ck.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: mk
        })
      });
      const Zk = Math.max(0, Math.min(1, Qk));
      return (0, ck.jsxs)("span", {
        className: dk,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Zk),
        children: [(0, ck.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, ck.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, ck.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: xk
          }), (0, ck.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: xk,
            strokeDasharray: `${Zk*Hk} ${Hk}`,
            transform: "rotate(-90 28 28)"
          }), (0, ck.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, ck.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: mk
        })]
      })
    }
  },
  8039: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(7991),
      Hk = Gk(1922),
      Jk = Gk(1424),
      dk = Gk(6147),
      Zk = Gk(6296),
      jk = Gk(1807),
      Mk = Gk(6154),
      nk = Gk(8048),
      ek = Gk(8064),
      Xk = Gk(1322);

    function Uk(kk) {
      let {
        folderName: mk,
        onTexturePackUpdated: hk,
        disabled: Uk = !1,
        maxFileSizeMb: gk,
        packOwner: lk
      } = kk;
      const {
        t: pk
      } = (0, Jk.F)(), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(null), [Lk, ik] = (0, Qk.useState)(null), Ik = (0, Qk.useRef)(null);
      async function Tk(kk) {
        Ck(!0);
        try {
          const mk = await (0, dk.o)(kk);
          if ("customGame" === lk && (0, Zk.h)(mk)) return void Pk(pk(Zk.b));
          if (void 0 !== gk) {
            const kk = JSON.stringify(mk).length / 1048576;
            if (kk > gk) return void Pk(pk("customTexturePack:packTooBig", {
              size: kk.toFixed(1),
              max: gk
            }))
          }
          Pk(null), ik(null), hk(mk), Ik.current = mk,
            function(kk, mk) {
              const Qk = kk.modelOverrides;
              Qk && Gk.e(298).then((() => Gk(39384))).then((Gk => {
                let {
                  packDisplayName: hk,
                  refusedPackModels: ck,
                  packModelSummary: xk
                } = Gk;
                const Hk = hk(kk.metaData);
                mk(xk(Hk, ck(Hk, Qk, !1)))
              })).catch((kk => {
                console.error("Checking the texture pack's models failed:", kk)
              }))
            }(mk, (kk => {
              Ik.current === mk && ik(kk)
            }))
        } catch (mk) {
          if (mk instanceof Mk.d) {
            const kk = "customTexturePack:invalidPack" !== mk.translationKey || (0, ek.d)() ? mk.translationKey : "customTexturePack:invalidPackZip";
            Pk((0, nk.i)(pk, kk, mk.params))
          } else console.error("Couldn't read the texture pack", mk), Pk(pk("customTexturePack:errorTitle"))
        } finally {
          Ck(!1)
        }
      }
      const {
        getRootProps: vk,
        getInputProps: Sk,
        isDragActive: uk,
        open: Dk
      } = (0, xk.d)({
        onDrop: Tk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Uk
      });
      return (0, Xk.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Xk.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [pk("settingsMenu:customTextureWarning"), ".", (0, Xk.jsx)("br", {}), pk("settingsMenu:viewDocumentation"), ":", " ", (0, Xk.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Rk && (0, Xk.jsxs)("div", {
          className: "CustomTextureError",
          children: [pk("general:error"), ": ", Rk]
        }), Lk && (0, Xk.jsx)("div", {
          className: "CustomTextureError",
          children: Lk
        }), (0, Xk.jsxs)("div", {
          ...vk({
            className: ck()("CustomTextureFolderUpload", {
              ActiveDrag: uk,
              Disabled: Uk
            })
          }),
          children: [(0, Xk.jsx)("input", {
            ...Sk({
              webkitdirectory: "true"
            })
          }), qk && (0, Xk.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Xk.jsx)(Hk.b, {})
          }), !qk && !uk && mk && (0, Xk.jsxs)(Xk.Fragment, {
            children: [(0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Xk.jsx)(jk.c, {
                name: "folder-image"
              })
            }), (0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: mk
            })]
          }), !qk && (uk || !mk) && (0, Xk.jsxs)(Xk.Fragment, {
            children: [(0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Xk.jsx)(jk.c, {
                name: "up-from-bracket"
              })
            }), (0, Xk.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: pk((0, ek.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !qk && (0, Xk.jsx)(ek.b, {
            disabled: Uk,
            openFolderPicker: Dk,
            onFiles: kk => {
              Tk(kk)
            }
          })]
        })]
      })
    }
  },
  8064: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      d: () => dk
    });
    var Qk = Gk(68),
      hk = Gk(1913),
      ck = Gk(1424),
      xk = Gk(110),
      Hk = Gk(6081),
      Jk = Gk(1322);

    function dk() {
      return !(0, xk.isMobile)()
    }

    function Zk(kk) {
      let {
        disabled: mk,
        openFolderPicker: Gk,
        onFiles: xk
      } = kk;
      const {
        t: Zk
      } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
      return (0, Jk.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Jk.jsx)("input", {
          ref: jk,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(kk) {
            const mk = Array.from(kk.target.files);
            kk.target.value = "", xk(mk)
          }
        }), dk() && (0, Jk.jsx)(hk.d, {
          disabled: mk,
          onClick: Gk,
          children: Zk("general:chooseFolder")
        }), (0, Jk.jsx)(hk.d, {
          disabled: mk,
          onClick: () => {
            (0, Hk.f)(jk.current)
          },
          children: Zk("general:chooseZip")
        })]
      })
    }
  },
  8032: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      g: () => Uk
    });
    var Qk = Gk(6147),
      hk = Gk(3021),
      ck = Gk(68),
      xk = Gk(1291),
      Hk = Gk.n(xk),
      Jk = Gk(1500),
      dk = Gk(1922),
      Zk = Gk(6143),
      jk = Gk(1757),
      Mk = Gk(8039),
      nk = Gk(8072),
      ek = Gk(1322);

    function Xk() {
      var kk;
      const [, mk] = (0, ck.useReducer)((kk => kk + 1), 0);

      function Gk(kk) {
        Zk.b.setFromJson(kk, "player");
        const Gk = Zk.b.saveTexturePack(),
          Qk = Zk.b.toJson();
        Gk.then((kk => {
          kk && (0, nk.d)(Qk)
        })), mk()
      }
      async function xk(kk) {
        if (Zk.b.getId() !== kk.metaData.id) {
          if (Zk.b.getId() === hk.o.CUSTOM && Zk.b.getFromFolderName()) {
            const kk = jk.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await kk.getResult()) return
          }
          Gk(kk)
        }
      }
      const Hk = Qk.e,
        Jk = [Hk, ...Object.values(hk.o).filter((kk => kk !== Hk))];
      return (0, ek.jsx)(ek.Fragment, {
        children: (0, ek.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ek.jsx)("div", {
            className: "TexturePackList",
            children: Jk.map((kk => (0, ek.jsx)(Uk, {
              id: kk,
              isSelected: kk === Zk.b.getId(),
              setSelected: xk
            }, kk)))
          }), Zk.b.getId() === hk.o.CUSTOM && (0, ek.jsx)(Mk.d, {
            folderName: null !== (kk = Zk.b.getFromFolderName()) && void 0 !== kk ? kk : null,
            onTexturePackUpdated: function(kk) {
              Gk(kk)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Uk(kk) {
      let {
        id: mk,
        isSelected: Gk,
        setSelected: xk,
        disabled: Zk = !1
      } = kk;
      const [jk, Mk] = (0, ck.useState)(!0), [nk, Xk] = (0, ck.useState)(""), [Uk, gk] = (0, ck.useState)(""), [lk, pk] = (0, ck.useState)(""), qk = (0, ck.useRef)({});
      return (0, ck.useEffect)((() => {
        (0, Qk.l)(mk).then((kk => {
          var mk;
          kk && (qk.current = kk, Mk(!1), Xk(qk.current.metaData.name), gk(qk.current.metaData.author), pk(null !== (mk = qk.current.metaData.previewImage) && void 0 !== mk ? mk : ""))
        })).catch((kk => {
          console.warn(`Failed to fetch texture pack ${mk}`, kk)
        }))
      }), [mk]), (0, ek.jsxs)(Jk.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Zk || void 0,
        className: Hk()("TexturePack", {
          Selected: Gk,
          Custom: mk === hk.o.CUSTOM,
          Disabled: Zk
        }),
        onClick: () => {
          jk || Zk || xk(qk.current)
        },
        children: [(0, ek.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: lk ? `url(${lk})` : void 0
          }
        }), jk && (0, ek.jsx)("div", {
          className: "TexturePackName",
          children: (0, ek.jsx)(dk.b, {})
        }), !jk && nk && (0, ek.jsx)("div", {
          className: "TexturePackName",
          children: nk
        }), !jk && Uk && (0, ek.jsx)("div", {
          className: "TexturePackAuthor",
          children: Uk
        })]
      })
    }
  },
  8048: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      e: () => xk,
      i: () => ck
    });
    var Qk = Gk(8050);
    const hk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];

    function ck(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qk = {};
      for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
      return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
    }

    function xk(kk) {
      return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
    }

    function Hk(kk) {
      const mk = new Map(kk.map((kk => [Jk(kk).join("."), kk])));
      if (0 === mk.size) return [];
      const Gk = Zk([...mk.values()]);
      return 0 === Gk[0].length ? [] : Gk
    }

    function Jk(kk) {
      return hk.map((mk => mk(kk)))
    }
    const dk = hk.map((kk => new Set(Qk.f.map(kk)).size));

    function Zk(kk) {
      const mk = hk.map((mk => new Set(kk.map(mk)))),
        Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
        Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
      if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
      let ck = null;
      for (let xk = 0; xk < hk.length; xk++) {
        if (1 === mk[xk].size) continue;
        const Gk = jk(kk, hk[xk]).flatMap(Zk);
        (null === ck || Gk.length < ck.length) && (ck = Gk)
      }
      return ck
    }

    function jk(kk, mk) {
      const Gk = new Map;
      for (const hk of kk) {
        var Qk;
        const kk = mk(hk);
        Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
      }
      return [...Gk.values()]
    }
  },
  39004: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk
    });
    var Qk = Gk(5436),
      hk = Gk(1424),
      ck = Gk(5482),
      xk = Gk(1913),
      Hk = Gk(1322);

    function Jk(kk) {
      let {
        text: mk,
        shareLabel: Gk
      } = kk;
      const {
        t: Jk
      } = (0, hk.F)(), [dk, Zk] = (0, ck.m)(), jk = void 0 !== Gk && (0, ck.i)();
      return (0, Hk.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Hk.jsx)("div", {
          className: "CopyTextRowText",
          children: mk
        }), (0, Hk.jsx)(xk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            jk ? (0, ck.k)(mk, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Zk()
              }
            }) : ((0, Qk.g)(mk).catch((kk => {
              console.error("Failed to copy text:", kk)
            })), Zk())
          },
          disabled: dk,
          children: dk ? Jk("general:copied") : jk ? Gk : Jk("general:copy")
        })]
      })
    }
  },
  38962: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk
    });
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(1807),
      xk = Gk(2847),
      Hk = Gk(1913),
      Jk = Gk(38952),
      dk = Gk(1322);

    function Zk(kk) {
      let {
        items: mk,
        link: Gk,
        onClick: Qk,
        selectedItemId: Zk,
        padStartsOnTab: jk = !0,
        ariaLabel: Mk,
        tall: nk = !1
      } = kk;
      return (0, dk.jsxs)("div", {
        className: hk()("MenuSideBarBody", {
          MenuSideBarBodyTall: nk
        }),
        "data-pad-tabs": "2",
        children: [(0, dk.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": Mk,
          children: mk.map((kk => (0, dk.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": kk.id,
            "data-pad-selected": Zk === kk.id ? "true" : void 0,
            "data-pad-default-focus": jk && Zk === kk.id || void 0,
            "aria-pressed": Zk === kk.id,
            className: hk()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Zk === kk.id
            }),
            onMouseDown: Hk.lb,
            onClick: () => {
              Qk(kk.id)
            },
            children: [void 0 !== kk.icon && (0, dk.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, dk.jsx)(Jk.d, {
                icon: kk.icon
              })
            }), (0, dk.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: kk.title
            }), kk.redDot && (0, dk.jsx)(xk.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, kk.id)))
        }), Gk && (0, dk.jsxs)("div", {
          ...(0, Hk.pb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Gk.onClick,
          children: [(0, dk.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, dk.jsx)(ck.c, {
              name: Gk.faIcon
            })
          }), (0, dk.jsx)("div", {
            children: Gk.title
          }), (0, dk.jsx)(ck.c, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39193: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk
    });
    var Qk = Gk(757),
      hk = Gk(2629),
      ck = Gk(4249),
      xk = Gk(4188);

    function Hk() {
      const {
        requestedGameNameWithVariation: kk,
        gameNameWithVariation: mk,
        lobbyName: Gk
      } = (0, hk.l)("connectedGame"), Hk = (0, xk.b)(kk, Gk, !1), Jk = (0, ck.n)("customVariationTitle") || (0, Qk.r)(mk || kk || "");
      return null !== Hk && Jk ? `${Hk} ${Jk}` : Hk
    }
  },
  39327: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(68),
      hk = Gk(19),
      ck = Gk(1905);

    function xk(kk) {
      const [mk, Gk] = (0, Qk.useState)((() => hk.b.get("clientEscMenuOptions")[kk]));
      return (0, ck.h)("appManagerUpdated|clientEscMenuOptions", (mk => {
        Gk(mk[kk])
      })), mk
    }
  },
  10306: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck
    });
    var Qk = Gk(68),
      hk = Gk(39);

    function ck(kk, mk) {
      var Gk;
      const [ck, xk] = (0, Qk.useState)(null !== (Gk = hk.j.getItem(kk)) && void 0 !== Gk ? Gk : mk);
      return [ck, mk => {
        hk.j.setItem(kk, mk), xk(mk)
      }]
    }
  },
  39201: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(932);
    const ck = 2e3,
      xk = 1e3;

    function Hk(kk) {
      let {
        idleOnly: mk = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Gk, Hk] = (0, Qk.useState)(kk);
      return kk && !Gk && Hk(!0), (0, Qk.useEffect)((() => {
        if (Gk) return;
        if (mk) return (0, hk.e)() ? (0, hk.h)((() => {
          Hk(!0)
        })) : void 0;
        let kk = !0;
        const Qk = () => {
            kk && (kk = !1, Hk(!0))
          },
          Jk = "function" === typeof window.requestIdleCallback,
          dk = Jk ? window.requestIdleCallback(Qk, {
            timeout: ck
          }) : void 0,
          Zk = setTimeout(Qk, Jk ? ck : xk);
        return () => {
          kk = !1, clearTimeout(Zk), void 0 !== dk && window.cancelIdleCallback(dk)
        }
      }), [Gk, mk]), Gk
    }
  },
  39338: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = Gk(68);

    function hk(kk, mk) {
      (0, Qk.useLayoutEffect)((() => {
        if (!mk) return;
        const Gk = document.documentElement.classList;
        return Gk.add(kk), () => {
          Gk.remove(kk)
        }
      }), [kk, mk])
    }
  },
  38955: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(68);

    function hk(kk) {
      let {
        attached: mk = !0,
        onWheel: Gk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const hk = (0, Qk.useRef)(Gk);
      hk.current = Gk, (0, Qk.useEffect)((() => {
        if (!mk) return;
        const Gk = kk.current;

        function Qk(kk) {
          var mk;
          null === (mk = hk.current) || void 0 === mk || mk.call(hk), Math.abs(kk.deltaY) <= Math.abs(kk.deltaX) || Gk.scrollWidth <= Gk.clientWidth || (kk.preventDefault(), Gk.scrollLeft += kk.deltaY)
        }
        return Gk.addEventListener("wheel", Qk, {
          passive: !1
        }), () => {
          Gk.removeEventListener("wheel", Qk)
        }
      }), [kk, mk])
    }
  },
  39159: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Zk,
      e: () => jk
    });
    var Qk = Gk(12840),
      hk = Gk(27),
      ck = Gk(1905),
      xk = Gk(39139),
      Hk = Gk(39151);
    const Jk = "bedwarsShopKey";
    let dk = null;

    function Zk(kk, mk) {
      const Gk = (0, Hk.C)(kk, (kk => (0, xk.f)(mk, kk, (0, Qk.d)(kk, null))));
      JSON.stringify(Gk) !== JSON.stringify(dk) && (dk = Gk, hk.l.Ij(Jk, Gk, !0))
    }

    function jk() {
      return (0, ck.k)(Jk, dk)
    }
  },
  39151: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => uk,
      E: () => Lk,
      H: () => Pk,
      K: () => Ck,
      M: () => pk,
      b: () => Uk,
      c: () => Jk,
      d: () => Mk,
      e: () => ik,
      g: () => nk,
      k: () => Rk,
      m: () => jk,
      p: () => dk,
      s: () => Zk,
      v: () => Tk,
      y: () => gk
    });
    var Qk = Gk(39155),
      hk = Gk(39139),
      ck = Gk(1347);
    const xk = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      Hk = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Jk(kk, mk) {
      return (0, ck.s)(kk, mk) ? "upright" : (0, ck.k)(kk, mk) ? "phone" : "wide"
    }

    function dk(kk) {
      return null === kk || "recycle" === kk
    }

    function Zk(kk) {
      return "done" === kk || "lost" === kk
    }

    function jk(kk) {
      return Object.keys(kk).some((mk => !!kk[mk].bedwars))
    }

    function Mk(kk) {
      const mk = [],
        Gk = [];
      for (const Qk of (0, hk.l)(kk)) {
        const hk = kk[Qk].bedwars;
        hk ? mk.push({
          categoryKey: Qk,
          tab: hk.tab
        }) : Gk.push({
          categoryKey: Qk,
          tab: null
        })
      }
      return [...mk, ...Gk]
    }

    function nk(kk) {
      return Mk(kk).map((kk => {
        let {
          categoryKey: mk
        } = kk;
        return mk
      }))
    }

    function ek(kk, mk) {
      var Gk, Qk;
      return null !== (Gk = null === (Qk = Mk(kk).find((kk => {
        let {
          tab: Gk
        } = kk;
        return mk(Gk)
      }))) || void 0 === Qk ? void 0 : Qk.categoryKey) && void 0 !== Gk ? Gk : null
    }

    function Xk(kk) {
      for (const Gk in kk) {
        var mk;
        const Qk = null === (mk = kk[Gk].bedwars) || void 0 === mk ? void 0 : mk.grid;
        if (Qk) return Qk
      }
      return null
    }

    function Uk(kk, mk) {
      const Gk = Xk(kk);
      return Gk ? "upright" === mk ? {
        ...Hk,
        columns: Gk.uprightColumns,
        fullTiles: !0
      } : "phone" === mk ? {
        columns: Gk.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...xk,
        columns: Gk.columns
      } : "upright" === mk ? Hk : xk
    }

    function gk(kk, mk) {
      return Xk(kk) ? mk.maxRows : Math.min(mk.maxRows, function(kk, mk) {
        let {
          columns: Gk
        } = mk, Qk = 1;
        for (const {
            categoryKey: hk,
            tab: ck
          }
          of Mk(kk)) dk(ck) || (Qk = Math.max(Qk, qk(kk[hk].items, Gk)));
        return Qk
      }(kk, mk))
    }

    function lk(kk, mk, Gk) {
      const Qk = new Map;
      for (const {
          categoryKey: hk,
          tab: ck
        }
        of Mk(kk)) {
        if (dk(ck)) continue;
        const xk = kk[hk].items,
          Hk = Math.max(1, qk(xk, mk.columns, Ck(kk, hk, Gk))),
          Jk = Rk(xk) ? Hk : 0;
        Qk.set(`${Hk}:${Jk}`, {
          rows: Hk,
          chipRows: Jk
        })
      }
      return [...Qk.values()]
    }

    function pk(kk, mk, Gk) {
      return `max(${[{rows:gk(kk,mk),chipRows:0},...lk(kk,mk,Gk)].map((kk=>{let{rows:mk,chipRows:Gk}=kk;return`
      $ {
        mk
      }*
      var (--bwTileH) + $ {
        Gk
      }*
      var (--bwChipH) + $ {
        mk - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function qk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Qk = null !== Gk && void 0 !== Gk ? Gk : Math.ceil(Lk(kk).length / mk);
      return ik(kk).length > 0 ? Qk + 1 : Qk
    }

    function Ck(kk, mk, Gk) {
      var Qk;
      const hk = Xk(kk);
      return "upright" === Gk && hk && null !== (Qk = kk[mk].bedwars) && void 0 !== Qk && Qk.transposeUpright ? hk.columns : null
    }

    function Rk(kk) {
      return Object.values(kk).some((kk => {
        var mk;
        return void 0 !== (null === (mk = kk.bedwars) || void 0 === mk ? void 0 : mk.chipIn)
      }))
    }

    function Pk(kk, mk) {
      const Gk = kk.bedwars;
      return null !== Gk && void 0 !== Gk && Gk.lost ? "lost" : !1 === kk.canBuy || null !== Gk && void 0 !== Gk && Gk.tiers && Gk.tiers.owned >= Gk.tiers.total ? "done" : mk ? "buy" : "short"
    }

    function Lk(kk) {
      return (0, hk.l)(kk).filter((mk => {
        var Gk;
        return !(null !== (Gk = kk[mk].bedwars) && void 0 !== Gk && Gk.board)
      }))
    }

    function ik(kk) {
      const mk = [];
      for (const hk of Qk.g)
        for (const Qk in kk) {
          var Gk;
          (null === (Gk = kk[Qk].bedwars) || void 0 === Gk ? void 0 : Gk.board) === hk && mk.push({
            stat: hk,
            itemKey: Qk
          })
        }
      return mk
    }
    const Ik = ["quickBuy", "luckyBlocks"];

    function Tk(kk) {
      return null !== kk && Ik.includes(kk)
    }

    function vk(kk) {
      var mk;
      return null !== (mk = ek(kk, Tk)) && void 0 !== mk ? mk : ek(kk, (kk => "upgrades" === kk))
    }

    function Sk(kk, mk) {
      const Gk = ek(kk, Tk);
      return null !== Gk && Object.values(kk[Gk].items).some(mk)
    }

    function uk(kk, mk) {
      return jk(kk) ? {
        opens: vk(kk),
        goldDot: Sk(kk, mk)
      } : null
    }
  },
  39075: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => gk
    });
    Gk(39081);
    var Qk = Gk(1291),
      hk = Gk.n(Qk),
      ck = Gk(68),
      xk = Gk(39066);

    function Hk(kk, mk) {
      return Math.max(1, Math.round(kk * mk))
    }

    function Jk(kk, mk) {
      const Gk = mk * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        Qk = function(kk, mk) {
          if (kk.lines) return Hk(kk.lineThickness, mk) % 2;
          if (kk.dot) return Hk(kk.dotSize, mk) % 2;
          return dk(kk, mk) % 2
        }(kk, mk),
        hk = Zk(kk.lineThickness * Gk, Qk),
        ck = Hk(kk.lineLength, Gk),
        xk = Math.round(kk.gap * Gk),
        Jk = kk.outline > 0 ? Hk(kk.outline, Gk) : 0,
        Mk = [];
      if (kk.lines && (Mk.push({
          x: hk + xk,
          y: 0,
          w: ck,
          h: hk,
          arm: "right"
        }), Mk.push({
          x: -xk - ck,
          y: 0,
          w: ck,
          h: hk,
          arm: "left"
        }), Mk.push({
          x: 0,
          y: hk + xk,
          w: hk,
          h: ck,
          arm: "down"
        }), kk.tStyle || Mk.push({
          x: 0,
          y: -xk - ck,
          w: hk,
          h: ck,
          arm: "up"
        }), 0 === xk && Mk.push({
          x: 0,
          y: 0,
          w: hk,
          h: hk
        })), kk.dot) {
        const mk = Zk(kk.dotSize * Gk, Qk),
          ck = kk.lines && 0 === xk && kk.dotSize > kk.lineThickness ? Math.max(mk, hk + 2) : mk,
          Hk = (hk - ck) / 2;
        Mk.push({
          x: Hk,
          y: Hk,
          w: ck,
          h: ck
        })
      }
      const nk = Mk.map((kk => ({
        ...kk,
        x: kk.x - Jk,
        y: kk.y - Jk,
        w: kk.w + 2 * Jk,
        h: kk.h + 2 * Jk
      })));
      let ek = null,
        Xk = null;
      if (kk.circle) {
        const mk = Hk(kk.circleThickness, Gk),
          ck = function(kk, mk) {
            return kk + (kk % 2 === mk ? 0 : 1)
          }(dk(kk, Gk), Qk),
          xk = (hk - ck) / 2;
        ek = jk(xk, ck, mk), Jk > 0 && (Xk = jk(xk - Jk, ck + 2 * Jk, mk + 2 * Jk))
      }
      return {
        cell: hk,
        fills: Mk,
        outlines: Jk > 0 ? nk : [],
        ring: ek,
        ringOutline: Xk
      }
    }

    function dk(kk, mk) {
      return Math.round(kk.circleRadius * mk * 2 + Hk(kk.circleThickness, mk))
    }

    function Zk(kk, mk) {
      return Math.max(2 - mk, 2 * Math.round((kk - mk) / 2) + mk)
    }

    function jk(kk, mk, Gk) {
      const Qk = 2 * Gk >= mk - 1;
      return {
        x: kk,
        y: kk,
        size: mk,
        border: Math.min(Gk, Math.floor(mk / 2)),
        filled: Qk
      }
    }
    var Mk = Gk(1322);
    const nk = 1.4,
      ek = .999,
      Xk = .001;

    function Uk(kk) {
      return String(kk ? ek : Xk)
    }

    function gk(kk) {
      return "classic" === kk.settings.style ? (0, Mk.jsx)(qk, {
        ...kk
      }) : (0, Mk.jsx)(Tk, {
        ...kk
      })
    }
    const lk = .125;

    function pk(kk, mk) {
      const Gk = {};
      if (kk.color !== xk.h.color && (Gk.color = (0, xk.l)(kk.color)), kk.opacity !== xk.h.opacity && (Gk.opacity = kk.opacity / 100), kk.outline !== xk.h.outline || kk.outlineColor !== xk.h.outlineColor) {
        const mk = kk.outline,
          Qk = (0, xk.l)(kk.outlineColor);
        Gk.textShadow = mk > 0 ? `-${mk}px 0 ${Qk}, 0 ${mk}px ${Qk}, ${mk}px 0 ${Qk}, 0 -${mk}px ${Qk}` : "none"
      }
      if (kk.size !== xk.h.size) {
        const Qk = kk.size / 100;
        Gk.fontSize = mk ? `calc(max(1.3rem, 18px) * ${Qk})` : `calc(1.3rem * ${Qk})`, Gk.marginTop = `-${lk}em`, Gk.transformOrigin = `50% calc(50% + ${lk}em)`
      }
      return Gk
    }

    function qk(kk) {
      let {
        settings: mk,
        touch: Gk,
        inPreview: Qk,
        inEditor: xk,
        pressed: Hk = !1,
        pressRef: Jk
      } = kk;
      const dk = (0, ck.useRef)(null),
        Zk = (0, ck.useRef)(null),
        jk = void 0 !== Jk && mk.growOnClick;
      (0, ck.useLayoutEffect)((() => {
        if (Jk && jk) return Jk.current = kk => {
          dk.current && Zk.current && (dk.current.style.opacity = Uk(!kk), Zk.current.style.opacity = Uk(kk))
        }, () => {
          Jk.current = null
        }
      }), [Jk, jk]);
      const ek = kk => (0, Mk.jsx)("div", {
        className: hk()("Crosshair", {
          Touch: Gk,
          CrosshairInPreview: Qk,
          CrosshairInEditor: xk || Qk
        }),
        style: {
          transform: kk ? `scale(${nk})` : "scale(1)",
          ...pk(mk, Gk)
        },
        children: "+"
      });
      return jk ? (0, Mk.jsxs)(Mk.Fragment, {
        children: [(0, Mk.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: dk,
          style: {
            opacity: Uk(!Hk)
          },
          children: ek(!1)
        }), (0, Mk.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Zk,
          style: {
            opacity: Uk(Hk)
          },
          children: ek(!0)
        })]
      }) : ek(Hk && mk.growOnClick)
    }

    function Ck(kk, mk) {
      return kk / mk + "px"
    }

    function Rk(kk, mk, Gk, Qk) {
      return {
        ...ik(kk, mk, Gk),
        width: Ck(kk.w, Gk),
        height: Ck(kk.h, Gk),
        background: Qk
      }
    }

    function Pk(kk, mk, Gk) {
      return {
        left: Ck(kk.x, mk),
        top: Ck(kk.y, mk),
        width: Ck(kk.size, mk),
        height: Ck(kk.size, mk),
        borderWidth: Ck(kk.border, mk),
        borderColor: Gk,
        background: kk.filled ? Gk : void 0
      }
    }
    const Lk = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function ik(kk, mk, Gk) {
      const [Qk, hk] = kk.arm ? Lk[kk.arm] : [0, 0], ck = Math.round(mk * Gk);
      return {
        left: Ck(kk.x + Qk * ck, Gk),
        top: Ck(kk.y + hk * ck, Gk)
      }
    }

    function Ik(kk) {
      return kk.arm ? {
        "data-arm": kk.arm,
        "data-x": kk.x,
        "data-y": kk.y
      } : {}
    }

    function Tk(kk) {
      let {
        settings: mk,
        inPreview: Gk,
        inEditor: Qk,
        pressed: Hk = !1,
        spread: dk,
        spreadRef: Zk
      } = kk;
      const jk = (0, ck.useRef)(null),
        {
          box: ek,
          dpr: Xk
        } = function(kk) {
          const [mk, Gk] = (0, ck.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, ck.useLayoutEffect)((() => {
            const mk = kk.current;
            if (!mk) return;
            const Qk = () => {
              const kk = mk.getBoundingClientRect(),
                Qk = window.devicePixelRatio || 1;
              Gk((mk => mk.dpr === Qk && mk.box.left === kk.left && mk.box.top === kk.top && mk.box.width === kk.width && mk.box.height === kk.height ? mk : {
                box: {
                  left: kk.left,
                  top: kk.top,
                  width: kk.width,
                  height: kk.height
                },
                dpr: Qk
              }))
            };
            Qk();
            const hk = new ResizeObserver(Qk);
            return hk.observe(mk), window.addEventListener("resize", Qk), window.addEventListener("scroll", Qk, !0), () => {
              hk.disconnect(), window.removeEventListener("resize", Qk), window.removeEventListener("scroll", Qk, !0)
            }
          }), [kk]), mk
        }(jk),
        Uk = (0, ck.useRef)(Xk);
      Uk.current = Xk;
      const gk = Jk(mk, Xk, Hk && mk.growOnClick ? nk : 1),
        lk = function(kk, mk, Gk) {
          const Qk = Math.round((kk.left + kk.width / 2) * Gk - mk / 2),
            hk = Math.round((kk.top + kk.height / 2) * Gk - mk / 2);
          return {
            x: Qk / Gk - kk.left,
            y: hk / Gk - kk.top
          }
        }(ek, gk.cell, Xk),
        pk = (0, xk.l)(mk.color),
        qk = (0, xk.l)(mk.outlineColor),
        Ck = (0, ck.useRef)(0);
      (0, ck.useLayoutEffect)((() => {
        if (Zk) return Zk.current = kk => {
          var mk;
          Ck.current = kk, null === (mk = jk.current) || void 0 === mk || mk.querySelectorAll("[data-arm]").forEach((mk => {
            Object.assign(mk.style, ik(function(kk) {
              return {
                x: Number(kk.dataset.x),
                y: Number(kk.dataset.y),
                arm: kk.dataset.arm
              }
            }(mk), kk, Uk.current))
          }))
        }, () => {
          Zk.current = null
        }
      }), [Zk]);
      const Lk = null !== dk && void 0 !== dk ? dk : Ck.current;
      return (0, Mk.jsx)("div", {
        ref: jk,
        className: hk()("CrosshairShapes", {
          CrosshairInPreview: Gk,
          CrosshairInEditor: Qk || Gk,
          CrosshairSpreads: void 0 !== Zk
        }),
        children: (0, Mk.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: lk.x,
            top: lk.y,
            opacity: mk.opacity / 100
          },
          children: (0, Mk.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [gk.ringOutline && (0, Mk.jsx)("div", {
              className: "CrosshairRing",
              style: Pk(gk.ringOutline, Xk, qk)
            }), gk.outlines.map(((kk, mk) => (0, Mk.jsx)("div", {
              className: "CrosshairPart",
              ...Ik(kk),
              style: Rk(kk, Lk, Xk, qk)
            }, `o${mk}`))), gk.ring && (0, Mk.jsx)("div", {
              className: "CrosshairRing",
              style: Pk(gk.ring, Xk, pk)
            }), gk.fills.map(((kk, mk) => (0, Mk.jsx)("div", {
              className: "CrosshairPart",
              ...Ik(kk),
              style: Rk(kk, Lk, Xk, pk)
            }, `f${mk}`)))]
          })
        })
      })
    }
  },
  39083: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Zk,
      f: () => Uk,
      h: () => Xk
    });
    var Qk = Gk(39066);
    const hk = "XH1-",
      ck = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      xk = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Hk = ["color", "outlineColor"],
      Jk = 1 + 3 * Hk.length + xk.length + 1,
      dk = Math.ceil(8 * Jk / Math.log2(62)),
      Zk = hk.length + dk;

    function jk(kk) {
      let mk = 90;
      for (const Gk of kk) mk = 31 * mk + Gk & 255;
      return mk
    }
    const Mk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      nk = BigInt(Mk.length);

    function ek(kk, mk) {
      let Gk = 0n;
      for (const hk of kk) {
        const kk = Mk.indexOf(hk);
        if (kk < 0) return null;
        Gk = Gk * nk + BigInt(kk)
      }
      if (Gk >> BigInt(8 * mk) !== 0n) return null;
      const Qk = [];
      for (let hk = 0; hk < mk; hk++) Qk.unshift(Number(0xffn & Gk)), Gk >>= 8n;
      return Qk
    }

    function Xk(kk) {
      let mk = "shapes" === kk.style ? 1 : 0;
      ck.forEach(((Gk, Qk) => {
        kk[Gk] && (mk |= 1 << Qk + 1)
      }));
      const Gk = [mk];
      for (const hk of Hk) {
        const mk = (0, Qk.i)(hk, kk[hk]);
        Gk.push(mk >> 16 & 255, mk >> 8 & 255, 255 & mk)
      }
      for (const hk of xk) {
        const {
          min: mk,
          step: ck
        } = Qk.d[hk];
        Gk.push(Math.round(((0, Qk.i)(hk, kk[hk]) - mk) / ck))
      }
      return Gk.push(jk(Gk)), hk + function(kk, mk) {
        let Gk = 0n;
        for (const hk of kk) Gk = Gk << 8n | BigInt(hk);
        let Qk = "";
        for (let hk = 0; hk < mk; hk++) Qk = Mk[Number(Gk % nk)] + Qk, Gk /= nk;
        return Qk
      }(Gk, dk)
    }

    function Uk(kk) {
      for (const mk of kk.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${dk}})`, "gi"))) {
        const kk = gk(ek(mk[1], Jk));
        if (kk) return kk
      }
      return null
    }

    function gk(kk) {
      if (!kk || kk.length !== Jk || jk(kk.slice(0, -1)) !== kk[kk.length - 1]) return null;
      const mk = kk[0],
        Gk = {
          ...Qk.h,
          style: 1 & mk ? "shapes" : "classic"
        };
      ck.forEach(((kk, Qk) => {
        Gk[kk] = 0 !== (mk & 1 << Qk + 1)
      }));
      let hk = 1;
      for (const Qk of Hk) Gk[Qk] = kk[hk] << 16 | kk[hk + 1] << 8 | kk[hk + 2], hk += 3;
      for (const ck of xk) {
        const {
          min: mk,
          step: xk
        } = Qk.d[ck];
        Gk[ck] = (0, Qk.i)(ck, mk + kk[hk] * xk), hk++
      }
      return Gk
    }
  },
  39066: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      h: () => hk,
      i: () => ck,
      l: () => dk,
      n: () => Jk,
      r: () => Zk,
      s: () => Hk,
      t: () => xk
    });
    const Qk = {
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
      hk = Object.freeze({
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

    function ck(kk, mk) {
      var Gk;
      const {
        min: ck,
        max: xk,
        step: Hk
      } = Qk[kk];
      if (!Number.isFinite(mk)) return hk[kk];
      const Jk = (null !== (Gk = String(Hk).split(".")[1]) && void 0 !== Gk ? Gk : "").length,
        dk = Number((Math.round(mk / Hk) * Hk).toFixed(Jk));
      return Math.min(xk, Math.max(ck, dk))
    }

    function xk(kk, mk, Gk) {
      const Qk = "number" === typeof Gk ? ck(mk, Gk) : Gk;
      return {
        ...kk,
        [mk]: Qk
      }
    }

    function Hk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(hk).every((Qk => Gk.includes(Qk) || kk[Qk] === mk[Qk]))
    }

    function Jk(kk) {
      return Hk(kk, hk)
    }

    function dk(kk) {
      return `#${kk.toString(16).padStart(6,"0")}`
    }

    function Zk(kk) {
      const mk = /^#?([0-9a-f]{6})$/i.exec(kk.trim());
      return mk ? parseInt(mk[1], 16) : null
    }
  },
  39090: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => jk,
      g: () => Mk,
      k: () => nk
    });
    var Qk = Gk(68),
      hk = Gk(39),
      ck = Gk(39083),
      xk = Gk(39066);
    const Hk = "crosshairCode";
    let Jk = null;
    const dk = new Set;

    function Zk() {
      if (null === Jk) {
        var kk;
        const mk = hk.j.getItem(Hk);
        Jk = null !== (kk = "string" === typeof mk ? (0, ck.f)(mk) : null) && void 0 !== kk ? kk : xk.h
      }
      return Jk
    }

    function jk(kk) {
      Jk = kk, (0, xk.n)(kk) ? hk.j.removeItem(Hk) : hk.j.setItem(Hk, (0, ck.h)(kk));
      for (const mk of dk) mk()
    }

    function Mk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }

    function nk() {
      const [kk, mk] = (0, Qk.useState)(Zk);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          mk(Zk())
        };
        return kk(), Mk(kk)
      }), []), kk
    }
  },
  39025: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return mk || "hotbar" !== kk
    }

    function hk(kk, mk) {
      const Gk = kk.hudInfoPosition;
      return null !== Gk && Qk(Gk, mk) ? Gk : mk ? "bottomLeft" : "topLeft"
    }
    Gk.d(mk, {
      e: () => Qk,
      h: () => hk
    })
  },
  38935: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => Hk,
      h: () => ck,
      l: () => Jk
    });
    var Qk = Gk(68),
      hk = Gk(87);
    const ck = (0, Qk.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      xk = (0, Qk.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Hk(kk) {
      let {
        children: mk
      } = kk;
      const Gk = (0, Qk.useContext)(ck).page;
      return null === Gk ? null : (0, hk.createPortal)(mk, Gk)
    }

    function Jk(kk) {
      const mk = (0, Qk.useContext)(xk);
      (0, Qk.useLayoutEffect)((() => {
        if (kk) return mk((kk => kk + 1)), () => {
          mk((kk => kk - 1))
        }
      }), [kk, mk])
    }
  },
  38952: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck
    });
    var Qk = Gk(1807),
      hk = Gk(1322);

    function ck(kk) {
      let {
        icon: mk
      } = kk;
      return "string" === typeof mk ? (0, hk.jsx)(Qk.c, {
        name: mk
      }) : (0, hk.jsx)(mk, {})
    }
  },
  39016: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => Qk
    });
    const Qk = "image/jpeg",
      hk = "jpg"
  },
  39021: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      f: () => dk,
      g: () => Zk
    });
    var Qk = Gk(2231),
      hk = Gk(6213),
      ck = Gk(110),
      xk = Gk(2316),
      Hk = Gk(39016);

    function Jk() {
      return !(0, ck.isMobileApp)() || Qk.appBridge.supports("photos")
    }
    async function dk(kk) {
      var mk, Gk;
      if ((0, ck.isMobileApp)()) {
        const {
          saved: mk
        } = await Qk.appBridge.request("photos.save", {
          data: await (0, hk.i)(kk),
          mimeType: Hk.d
        });
        return mk ? "saved" : "denied"
      }
      return (0, ck.isIOS)() && null !== (mk = (Gk = navigator).canShare) && void 0 !== mk && mk.call(Gk, {
        files: [kk]
      }) ? Zk(kk) : ((0, xk.c)(kk, kk.name), "saved")
    }
    async function Zk(kk) {
      try {
        return await navigator.share({
          files: [kk]
        }), "shared"
      } catch (mk) {
        if (mk instanceof DOMException && "AbortError" === mk.name) return "Nm";
        if (mk instanceof DOMException && "NotAllowedError" === mk.name) return "needsTap";
        throw mk
      }
    }
  },
  39014: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek,
      f: () => Xk,
      i: () => Uk,
      m: () => gk
    });
    var Qk = Gk(19),
      hk = Gk(38964),
      ck = Gk(2113),
      xk = Gk(12919);
    const Hk = 64,
      Jk = 8;
    async function dk(kk) {
      try {
        const mk = await createImageBitmap(kk, {
          resizeWidth: Hk,
          resizeHeight: Hk,
          resizeQuality: "high"
        });
        try {
          const kk = document.createElement("canvas");
          kk.width = Hk, kk.height = Hk;
          const Gk = kk.getContext("2d", {
            willReadFrequently: !0
          });
          return Gk.drawImage(mk, 0, 0, Hk, Hk),
            function(kk) {
              for (let mk = 0; mk < kk.length; mk += 4)
                if (kk[mk] > Jk || kk[mk + 1] > Jk || kk[mk + 2] > Jk) return !1;
              return !0
            }(Gk.getImageData(0, 0, Hk, Hk).data)
        } finally {
          mk.close()
        }
      } catch (mk) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", mk), !1
      }
    }
    var Zk = Gk(39016);
    const jk = 8294400,
      Mk = .92,
      nk = 3;
    class ek extends Error {
      constructor(kk) {
        super(`The photo came out blank ${kk} times`), this.name = "BlankPhotoError"
      }
    }

    function Xk() {
      (0, ck.h)(), Qk.b.set({
        screenshotMode: !0
      })
    }

    function Uk() {
      Qk.b.set({
        screenshotMode: !1
      })
    }
    async function gk() {
      const kk = performance.now(),
        mk = await async function(kk, mk) {
          let Gk = 0;
          for (; Gk < nk;) {
            let hk;
            try {
              hk = await kk()
            } catch (Qk) {
              if (0 === Gk) throw Qk;
              return {
                outcome: "failed",
                error: Qk,
                blanks: Gk
              }
            }
            if (!await mk(hk)) return {
              outcome: "saved",
              blob: hk,
              blanks: Gk
            };
            Gk++
          }
          return {
            outcome: "refused",
            blanks: Gk
          }
        }((async () => {
          const {
            width: kk,
            height: mk,
            scale: Gk
          } = function(kk, mk, Gk) {
            const Qk = Math.max(1, kk),
              hk = Math.max(1, mk),
              ck = Math.min(Math.max(1, Gk), Math.sqrt(jk / (Qk * hk)));
            return {
              width: Math.round(Qk * ck),
              height: Math.round(hk * ck),
              scale: ck
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await hk.devTools.capturePhoto(kk, mk, {
            scale: Gk,
            type: Zk.d,
            quality: Mk
          })).blob
        }), dk);
      if (mk.blanks > 0) {
        const Qk = (0, xk.c)();
        Gk.e(352).then((() => Gk(44558))).then((Gk => {
          let {
            reportBlankPhoto: hk
          } = Gk;
          hk(mk.blanks, mk.outcome, kk, Qk)
        })).catch((kk => {
          console.warn("Screenshot mode: couldn't report a blank photo", kk)
        }))
      }
      switch (mk.outcome) {
        case "saved":
          return new File([mk.blob], function(kk) {
            const mk = kk => String(kk).padStart(2, "0"),
              Gk = `${kk.getFullYear()}${mk(kk.getMonth()+1)}${mk(kk.getDate())}`,
              Qk = `${mk(kk.getHours())}${mk(kk.getMinutes())}${mk(kk.getSeconds())}`;
            return `bloxd-${Gk}-${Qk}.${Zk.c}`
          }(new Date), {
            type: Zk.d
          });
        case "refused":
          throw new ek(mk.blanks);
        case "failed":
          throw mk.error
      }
    }
  },
  39139: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      f: () => ck,
      i: () => hk,
      k: () => Jk,
      l: () => xk
    });
    var Qk = Gk(745);

    function hk(kk, mk) {
      return !(0, Qk.F)(mk) && !(0, Qk.F)(kk) && mk in kk
    }

    function ck(kk, mk, Gk) {
      var hk, ck;
      return (isNaN(Gk) || (0, Qk.F)(mk.currency) || !(0, Qk.F)(kk) && mk.currency in kk && Gk <= kk[mk.currency].amount) && (null === (hk = mk.canBuy) || void 0 === hk || hk) && !(null !== (ck = mk.hidden) && void 0 !== ck && ck)
    }

    function xk(kk) {
      return kk ? Object.keys(kk).sort(((mk, Gk) => {
        var Qk, hk, ck, xk;
        const Hk = (null !== (Qk = null === (hk = kk[Gk]) || void 0 === hk ? void 0 : hk.sortPriority) && void 0 !== Qk ? Qk : 0) - (null !== (ck = null === (xk = kk[mk]) || void 0 === xk ? void 0 : xk.sortPriority) && void 0 !== ck ? ck : 0);
        return 0 !== Hk ? Hk : mk.localeCompare(Gk)
      })) : []
    }
    const Hk = 3e3,
      Jk = "openShopOnCategory"
  },
  39012: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => jk,
      f: () => Mk,
      g: () => Zk,
      i: () => ek
    });
    var Qk = Gk(68),
      hk = Gk(5656),
      ck = Gk(19),
      xk = Gk(2579),
      Hk = Gk(1707),
      Jk = Gk(1754),
      dk = Gk(1905);

    function Zk() {
      const [kk, mk] = (0, Qk.useState)(Hk.E);
      return (0, Qk.useEffect)((() => {
        const kk = () => {
          mk((0, Hk.E)())
        };
        return kk(), (0, Jk.i)(kk)
      }), []), kk
    }

    function jk() {
      return null === (0, Hk.E)() && ck.b.get("clientEscMenuOptions").showChat
    }

    function Mk() {
      return (0, ck.o)(["clientEscMenuOptions"]), Zk(), jk()
    }

    function nk(kk) {
      xk.gameBridge.send("setServerCookie", {
        key: hk.c,
        value: String(kk)
      })
    }

    function ek() {
      const kk = !Mk();
      (0, Qk.useEffect)((() => {
        nk(kk)
      }), [kk]), (0, dk.h)("gameConnectionResumed", (() => {
        nk(kk)
      }))
    }
  },
  39335: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      f: () => Hk
    });
    var Qk = Gk(68),
      hk = Gk(7598),
      ck = Gk(110),
      xk = Gk(2629);

    function Hk(kk, mk, Gk, xk) {
      (0, Qk.useEffect)((() => {
        var Qk;
        const Hk = (0, hk.d)();
        if (!mk || null === Hk || (0, ck.isMobileApp)()) return;
        const Jk = null === (Qk = kk.current) || void 0 === Qk ? void 0 : Qk.querySelector(Gk);
        return Jk ? Hk(Jk, xk) : void 0
      }), [kk, mk, Gk, xk])
    }

    function Jk(kk) {
      const mk = (0, Qk.useRef)(null);
      return Hk(mk, kk, ".InvenBody", (0, xk.j)("inventory", (kk => null !== kk.chest)) ? "chest" : "inventory"), mk
    }
  },
  7598: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => ck,
      g: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck() {
      return Qk
    }
  },
  38971: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    const Qk = new Set(["chunkBorders"])
  },
  38964: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      coreDevTools: () => hk,
      devTools: () => ck
    });
    var Qk = Gk(1553);
    const hk = {
      tools: Gk(38971).d,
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
    const ck = new class {
      constructor() {
        this.host = hk
      }
      setHost(kk) {
        this.host = null !== kk && void 0 !== kk ? kk : hk
      }
      supports(kk) {
        return this.host.tools.has(kk)
      }
      downloadScene(kk, mk) {
        return this.host.downloadScene(kk, mk)
      }
      setAmbientLightIntensity(kk) {
        return this.host.setAmbientLightIntensity(kk)
      }
      capturePhoto(kk, mk, Gk) {
        return this.host.capturePhoto(kk, mk, Gk)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, Qk.T)((() => {
      ck.setHost(hk)
    }))
  },
  39223: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      d: () => dk
    });
    var Qk = Gk(2024),
      hk = Gk(4504);

    function ck(kk) {
      var mk;
      return {
        ...hk.e.store,
        yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
      }
    }

    function xk(kk, mk) {
      kk instanceof Promise ? kk.then(mk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : mk(kk)
    }
    class Hk {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var mk;
        this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
      }
      resize(kk, mk) {
        var Gk;
        this.size = {
          width: kk,
          height: mk
        }, null === (Gk = this.opened) || void 0 === Gk || Gk.resize(kk, mk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Jk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), xk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [mk, Gk] of this.cosmetics) kk.setCosmetic(mk, Gk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, mk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk ? void 0 : mk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, mk) {
        var Gk;
        this.cosmetics.set(kk, mk), null === (Gk = this.opened) || void 0 === Gk || Gk.setCosmetic(kk, mk)
      }
      setNametag(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setNametag(kk)
      }
      playEmote(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.playEmote(kk)
      }
      setArmour(kk) {
        var mk;
        this.armour = kk, null === (mk = this.opened) || void 0 === mk || mk.setArmour(kk)
      }
      showScene(kk) {
        var mk;
        this.sceneShown = kk, null === (mk = this.opened) || void 0 === mk || mk.showScene(kk)
      }
      setParked(kk) {
        var mk;
        this.parked = kk, null === (mk = this.opened) || void 0 === mk || mk.setParked(kk)
      }
      setStill(kk) {
        var mk;
        this.still = kk, null === (mk = this.opened) || void 0 === mk || mk.setStill(kk)
      }
      setOrbit(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var mk;
        null === (mk = this.opened) || void 0 === mk || mk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var mk;
        await this.ready, await (null === (mk = this.opened) || void 0 === mk ? void 0 : mk.untilDrawn(kk))
      }
      async untilShown() {
        var kk, mk;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (mk = kk.untilShown) || void 0 === mk ? void 0 : mk.call(kk))
      }
      drawWaitState() {
        var kk, mk, Gk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, mk, Gk;
        return null !== (kk = null === (mk = this.opened) || void 0 === mk || null === (Gk = mk.cantDraw) || void 0 === Gk ? void 0 : Gk.call(mk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, mk = arguments.length, Gk = new Array(mk), Qk = 0; Qk < mk; Qk++) Gk[Qk] = arguments[Qk];
        this.size = Gk, null === (kk = this.opened) || void 0 === kk || kk.resize(...Gk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const dk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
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
      openMob(kk) {
        return new Hk(this.current().openMob(kk))
      }
      openPet(kk) {
        return new Hk(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new Hk(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, mk) {
        return new Jk(this.current().openCharacter(kk, mk))
      }
    }
  },
  39215: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk.c,
      f: () => ck,
      g: () => Qk.d
    });
    var Qk = Gk(39223);
    class hk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
          const mk = Qk.d.hostNow();
          if (mk === this) throw new Error("the wasm client's previews set no host");
          return kk(mk)
        }))
      }
      openMob(kk) {
        return this.open((mk => mk.openMob(kk)))
      }
      openPet(kk) {
        return this.open((mk => mk.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((mk => mk.openMobLineup(kk)))
      }
      openCharacter(kk, mk) {
        return this.open((Gk => Gk.openCharacter(kk, mk)))
      }
    }

    function ck(kk) {
      return Qk.d.openMobLineup(kk)
    }
    Qk.d.setDefaultHost((() => new hk))
  },
  39130: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      g: () => ck
    });
    const Qk = new Map;

    function hk(kk) {
      var mk;
      return null === kk ? null : null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : null
    }

    function ck(kk, mk) {
      return Qk.set(kk, mk), () => {
        Qk.get(kk) === mk && Qk.delete(kk)
      }
    }
  },
  8079: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      return xk(kk, mk)
    }

    function hk(kk, mk) {
      return xk(ck(kk), ck(mk))
    }

    function ck(kk) {
      var mk, Gk, Qk, hk, ck;
      return {
        textureOverrides: null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {},
        modelOverrides: null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {},
        skyBoxes: null !== (Qk = kk.skyBoxes) && void 0 !== Qk ? Qk : {},
        customCss: null !== (hk = kk.customCss) && void 0 !== hk ? hk : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ck = kk.animations) && void 0 !== ck ? ck : {}
      }
    }

    function xk(kk, mk) {
      if (kk === mk) return !0;
      if ("object" !== typeof kk || "object" !== typeof mk || null === kk || null === mk || Array.isArray(kk) !== Array.isArray(mk)) return !1;
      const Gk = kk,
        Qk = mk,
        hk = Object.keys(Gk);
      return hk.length === Object.keys(Qk).length && hk.every((kk => Object.prototype.hasOwnProperty.call(Qk, kk) && xk(Gk[kk], Qk[kk])))
    }
    Gk.d(mk, {
      e: () => hk,
      f: () => Qk
    })
  },
  8072: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Hk
    });
    var Qk = Gk(3021),
      hk = Gk(8079);
    let ck = null;

    function xk(kk) {
      ck = {
        pack: kk.metaData.id === Qk.c ? null : kk
      }
    }

    function Hk(kk) {
      return !(null === ck || !(0, hk.f)(ck.pack, kk)) && (ck = null, !0)
    }
  },
  39155: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      g: () => hk
    });
    const Qk = "bedwarsQuickBuy",
      hk = ["damage", "protection", "generator"]
  },
  39081: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);