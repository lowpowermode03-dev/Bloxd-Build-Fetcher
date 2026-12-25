export const id = 106;
export const ids = [106, 283, 284];
export const modules = {
  39343: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      e: () => gt,
      h: () => Lt,
      i: () => Nt
    });
    var kt = Bt(155),
      St = Bt(39348);

    function Nt(tt) {
      return Object.entries(tt).sort(((tt, rt) => rt[1] - tt[1]))
    }

    function gt(tt, rt) {
      var Bt, kt;
      return null !== (Bt = null === rt || void 0 === rt || null === (kt = rt[tt]) || void 0 === kt ? void 0 : kt.icon) && void 0 !== Bt ? Bt : `${tt} Enchantment`
    }

    function Lt(tt, rt) {
      var Bt;
      return `${tt}\xa0${null!==(Bt=(0,kt.B)(rt))&&void 0!==Bt?Bt:rt}`
    }

    function Yt(tt, rt, Bt) {
      const Yt = Nt(rt),
        Dt = (0, kt.hb)(tt);
      Dt.push(tt ? "\n\n" : "\n");
      for (const [kt, St] of Yt) Dt.push({
        icon: gt(kt, Bt),
        style: {
          fontSize: "1.5rem"
        }
      }), Dt.push({
        str: `${Lt(kt,St)}\n`
      });
      Dt.push({
        str: "\n"
      });
      for (const [kt, Nt] of Yt) {
        var dt, xt;
        const tt = gt(kt, Bt),
          rt = null !== (dt = null === Bt || void 0 === Bt || null === (xt = Bt[kt]) || void 0 === xt ? void 0 : xt.description) && void 0 !== dt ? dt : (0, St.f)(kt);
        Dt.push({
          icon: tt,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), Dt.push({
          str: rt,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), Dt.push({
          str: "\n"
        })
      }
      return Dt
    }
  },
  39402: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => it,
      e: () => xt,
      f: () => nt,
      i: () => dt,
      m: () => ft,
      q: () => Mt,
      s: () => Ut,
      v: () => Wt,
      y: () => Kt
    });
    var kt = Bt(461),
      St = Bt(799),
      Nt = Bt(3240),
      gt = Bt(5133),
      Lt = Bt(39409),
      Yt = Bt(6592);
    const Dt = 420,
      dt = 200,
      xt = .146,
      nt = 16;

    function Ut(tt, rt) {
      const Bt = (tt - 2 * nt) / Yt.e,
        kt = Math.floor(Math.min(rt, Dt, Bt));
      return kt >= dt ? kt : 0
    }

    function Mt(tt, rt) {
      const Bt = tt.slice(-kt.c.length),
        St = new Uint32Array(kt.c.length);
      for (let gt = 0; gt < kt.c.length; gt++) {
        var Nt;
        const tt = null !== (Nt = Bt[gt]) && void 0 !== Nt ? Nt : null,
          kt = null === tt ? void 0 : rt(tt.name);
        void 0 !== kt && (St[gt] = kt | Zt(tt) << 16)
      }
      return St
    }
    const it = 15;

    function Wt(tt, rt, Bt) {
      return Bt || !tt && !rt ? "still" : tt && rt ? "glint_animated" : tt ? "glint" : "animated"
    }

    function ft(tt) {
      return tt.some((tt => tt >>> 16 > 0))
    }

    function Kt(tt) {
      const rt = void 0 !== tt.pet && null !== (0, Lt.j)(tt.pet),
        Bt = void 0 !== tt.aura && null !== (0, Lt.g)(tt.aura);
      return !(!rt && !Bt) || St.s.some((rt => {
        var Bt, kt;
        const St = tt[rt],
          Lt = void 0 === St || null === (Bt = (0, Nt.j)(rt, St)) || void 0 === Bt ? void 0 : Bt.attachments;
        return null !== (kt = null === Lt || void 0 === Lt ? void 0 : Lt.some((tt => {
          var rt;
          return void 0 !== tt.animation || void 0 !== (0, gt.c)(null !== (rt = tt.texture) && void 0 !== rt ? rt : tt.modelGlb)
        }))) && void 0 !== kt && kt
      }))
    }

    function Zt(tt) {
      var rt, Bt;
      const kt = null === tt || void 0 === tt || null === (rt = tt.attributes) || void 0 === rt || null === (Bt = rt.customAttributes) || void 0 === Bt ? void 0 : Bt.enchantmentTier,
        St = "string" === typeof kt ? /^Tier ([1-5])$/.exec(kt) : null;
      return null === St ? 0 : Number(St[1])
    }
  },
  39354: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Ut,
      C: () => Wt,
      c: () => Mt,
      f: () => ht,
      j: () => Qt,
      n: () => xt,
      q: () => nt,
      t: () => wt,
      u: () => it,
      w: () => ft,
      x: () => Xt
    });
    var kt = Bt(461),
      St = Bt(471),
      Nt = Bt(467),
      gt = Bt(155),
      Lt = Bt(3840),
      Yt = Bt(39358),
      Dt = Bt(5331),
      dt = Bt(39343);

    function xt(tt, rt) {
      var Bt;
      let {
        player: kt,
        chestOrCreative: St
      } = tt;
      var Nt;
      return rt < kt.length ? null !== (Nt = kt[rt]) && void 0 !== Nt ? Nt : null : null !== (Bt = St[rt - kt.length]) && void 0 !== Bt ? Bt : null
    }

    function nt(tt, rt) {
      return tt.creative && !tt.chest && rt >= tt.player.length
    }

    function Ut(tt, rt) {
      var Bt, St;
      const Nt = tt.player.length;
      if (rt >= Nt || !tt.chest) return [0, Nt - kt.c.length];
      const [gt, Lt] = null !== (Bt = null === (St = (0, Yt.b)(tt.chest.type)) || void 0 === St ? void 0 : St.quickMoveRange) && void 0 !== Bt ? Bt : [0, tt.chest.numSlots];
      return [Nt + gt, Nt + Lt]
    }

    function Mt(tt) {
      var rt;
      return null !== (rt = tt.amount) && void 0 !== rt ? rt : 0
    }

    function it(tt) {
      return 0 === tt.button || void 0 === tt.button
    }

    function Wt(tt) {
      return !!tt.shiftKey
    }

    function ft(tt) {
      return "touches" in tt || "touch" === tt.pointerType || "pen" === tt.pointerType
    }
    const Kt = new Set,
      Zt = 50;

    function Xt(tt, rt) {
      var Bt;
      const kt = null === (Bt = tt[rt]) || void 0 === Bt ? void 0 : Bt.displayName;
      return (0, Nt.D)(kt) ? "string" !== typeof rt ? "" : (!Kt.has(rt) && Kt.size < Zt && (Kt.add(rt), console.warn(`No item called "${rt}", so its hover shows the name as given`)), rt) : kt
    }

    function Qt(tt, rt, Bt) {
      var kt, Yt, xt, nt, Ut, Mt, it, Wt, ft, Kt, Zt, Qt, wt, ht;
      const Ot = tt.attributes,
        jt = null !== (kt = null === (Yt = rt[tt.name]) || void 0 === Yt ? void 0 : Yt.rootName) && void 0 !== kt ? kt : tt.name,
        Pt = null !== (xt = null !== (nt = Ot.customDisplayName) && void 0 !== nt ? nt : null === (Ut = rt[tt.name]) || void 0 === Ut ? void 0 : Ut.displayName) && void 0 !== xt ? xt : Xt(rt, jt);
      let ct = Pt;
      const bt = null === (Mt = Ot.customAttributes) || void 0 === Mt ? void 0 : Mt.enchantmentTier;
      bt && (ct = (0, gt.hb)(Pt, {
        colour: gt.Z[bt]
      }));
      const mt = null !== (it = null !== (Wt = null !== (ft = function(tt, rt) {
        var Bt;
        if (void 0 === tt || null !== (Bt = rt.customAttributes) && void 0 !== Bt && Bt.author) return tt;
        const kt = (0, St.Lc)(tt);
        return kt.every((tt => "string" === typeof tt)) ? tt : kt.map((tt => "string" === typeof tt ? tt : {
          icon: tt.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(Ot.customDescription, Ot)) && void 0 !== ft ? ft : null === (Kt = rt[tt.name]) || void 0 === Kt ? void 0 : Kt.description) && void 0 !== Wt ? Wt : null === (Zt = rt[jt]) || void 0 === Zt ? void 0 : Zt.description) && void 0 !== it ? it : "";
      let yt = mt;
      if (null !== (Qt = Ot.customAttributes) && void 0 !== Qt && Qt.enchantments) yt = (0, dt.b)(mt, Ot.customAttributes.enchantments, Ot.customAttributes.enchantmentData);
      else if (Bt[jt]) yt = (0, gt.hb)(mt), yt.push({
        str: "\n"
      }), yt.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (wt = Ot.customAttributes) && void 0 !== wt && wt.mobSettings) {
        var Ft, pt;
        const tt = Ot.customAttributes.mobSettings;
        var st, Ct;
        if (yt = [], (0, Nt.D)(Ot.customAttributes.health) || (yt.push({
            str: "\n"
          }), yt.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), yt.push({
            str: " "
          }), yt.push({
            str: Ot.customAttributes.health.toString()
          }), (0, Nt.D)(tt.maxHealth) || (yt.push({
            str: "/"
          }), yt.push({
            str: tt.maxHealth.toString()
          }))), !(0, Nt.D)(tt.attackDamage) && tt.attackDamage > 0 && (yt.push({
            str: "\n"
          }), yt.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), yt.push({
            str: " "
          }), yt.push({
            str: tt.attackDamage.toString()
          })), !(0, Nt.D)(tt.secondaryAttackDamage) && tt.secondaryAttackDamage > 0 && (yt.push({
            str: "\n"
          }), yt.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), yt.push({
            str: " "
          }), yt.push({
            str: tt.secondaryAttackDamage.toString()
          })), (0, Nt.D)(tt.baseRunningSpeed) || (yt.push({
            str: "\n"
          }), yt.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), yt.push({
            str: " "
          }), yt.push({
            str: tt.baseRunningSpeed.toFixed(2)
          })), "Saddled" === tt.metaInfo) yt.push({
          str: "\n"
        }), yt.push({
          str: {
            translationKey: "general:has"
          }
        }), yt.push({
          str: " "
        }), yt.push({
          icon: null !== (st = null === (Ct = tt.tameInfo) || void 0 === Ct ? void 0 : Ct.saddleItemName) && void 0 !== st ? st : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (yt.push({
            str: "\n"
          }), yt.push({
            str: "\n"
          }), tt.petInfo && null !== (Ft = tt.tameInfo) && void 0 !== Ft && Ft.supportsFriendship) {
          const rt = Lt.b.getIconsFromFriendshipPoints(tt.petInfo.friendshipPoints);
          for (const tt of rt) yt.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          yt.push({
            str: "\n"
          });
          const Bt = Lt.b.getMobHungerLevel(tt.petInfo.lastFedAt, (0, Dt.w)());
          for (const tt of Lt.b.hungerLevelIcons[Bt]) yt.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          yt.push({
            str: " "
          }), yt.push({
            str: Lt.b.hungerLevelTranslations[Bt],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (tt.tameInfo && null !== (pt = tt.tameInfo) && void 0 !== pt && pt.supportsFriendship) {
          var Vt, Tt;
          let rt = null !== (Vt = tt.tameInfo.likedFoods) && void 0 !== Vt ? Vt : [];
          yt.push({
            str: "\n"
          }), yt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Lt.b.feedTextColours[Lt.b.MobFoodType.Superliked]
            }
          }), yt.push({
            str: " "
          }), null !== (Tt = tt.petInfo) && void 0 !== Tt && Tt.superlikedFoodKnown ? (yt.push({
            icon: tt.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), rt = rt.filter((rt => rt !== tt.petInfo.superlikedFood))) : yt.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), yt.push({
            str: "\n"
          }), yt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Lt.b.feedTextColours[Lt.b.MobFoodType.Liked]
            }
          }), yt.push({
            str: " "
          });
          for (const tt of rt) yt.push({
            icon: tt,
            style: {
              fontSize: "1.5em"
            }
          });
          yt.push({
            str: "\n"
          }), yt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Lt.b.feedTextColours[Lt.b.MobFoodType.Neutral]
            }
          }), yt.push({
            str: " "
          });
          for (const Bt of null !== (ut = tt.tameInfo.neutralFoods) && void 0 !== ut ? ut : []) {
            var ut;
            yt.push({
              icon: Bt,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          yt.push({
            str: "\n"
          }), yt.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: Lt.b.feedTextColours[Lt.b.MobFoodType.Disliked]
            }
          }), yt.push({
            str: " "
          });
          for (const Bt of null !== (Jt = tt.tameInfo.dislikedFoods) && void 0 !== Jt ? Jt : []) {
            var Jt;
            yt.push({
              icon: Bt,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        yt.length > 0 ? (yt.shift(), yt.unshift(...(0, gt.hb)(mt))) : yt = (0, gt.hb)(mt)
      }
      return {
        name: ct,
        desc: yt,
        fontStyle: null !== (ht = Ot.customAttributes) && void 0 !== ht && ht.author ? "italic" : "normal"
      }
    }

    function wt(tt, rt, Bt, kt) {
      const St = xt(tt, Bt),
        Nt = xt(tt, kt);
      if (!St) return !1;
      const gt = rt[St.name].armourReduction,
        Lt = rt[Nt.name].armourReduction;
      if (Lt === gt) {
        var Yt, Dt, dt, nt;
        const tt = null !== (Yt = null === (Dt = St.attributes.customAttributes) || void 0 === Dt ? void 0 : Dt.enchantmentTier) && void 0 !== Yt ? Yt : "Tier 0",
          rt = null !== (dt = null === (nt = Nt.attributes.customAttributes) || void 0 === nt ? void 0 : nt.enchantmentTier) && void 0 !== dt ? dt : "Tier 0";
        return parseInt(tt.replace("Tier ", "")) >= parseInt(rt.replace("Tier ", ""))
      }
      return gt > Lt
    }

    function ht(tt) {
      let rt;
      if ("number" === typeof tt) {
        const Bt = document.querySelector(`[data-inven-idx="${tt}"]`);
        if (!Bt) return null;
        rt = Bt.getBoundingClientRect()
      } else rt = tt.getBoundingClientRect();
      return {
        x: rt.left + rt.width / 2,
        y: rt.top + rt.height / 2
      }
    }
  },
  39230: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Ut,
      h: () => Mt,
      k: () => it
    });
    var kt = Bt(1540),
      St = Bt(69),
      Nt = Bt(39236),
      gt = Bt(1745),
      Lt = Bt(7135),
      Yt = Bt(4338),
      Dt = Bt(112),
      dt = Bt(2625),
      xt = Bt(1912),
      nt = Bt(1338);

    function Ut(tt) {
      let {
        show: rt,
        onClose: Bt
      } = tt;
      const {
        requestedGameNameWithVariation: St,
        lobbyName: Nt,
        shownLobbyName: gt
      } = (0, dt.h)("connectedGame"), Ut = (0, Yt.e)(St, Nt, !1);
      return Dt.featureFlags.canUseInviteLinks && (0, nt.jsx)(Lt.d, {
        className: "InviteLinkBoxBackgroundScreen",
        show: rt,
        close: Bt,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, nt.jsxs)(kt.d, {
          level: 3,
          surface: "page",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, nt.jsx)("div", {
            className: "InviteLinkBoxHeader SmallTextBold",
            children: "Invite Friends"
          }), (0, nt.jsxs)("div", {
            className: "InviteLinkBoxDescription SmallTextLight",
            children: [(0, nt.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: '"Join Lobby Name" Button Info'
            }), "Game: ", null === Ut ? (0, nt.jsx)(xt.c, {}) : Ut, (0, nt.jsx)("br", {}), "Lobby Name: ", gt, (0, nt.jsx)("br", {}), (0, nt.jsx)("br", {}), (0, nt.jsx)("br", {}), (0, nt.jsx)("div", {
              className: "InviteLinkBoxSubheader SmallTextBold",
              children: "Link"
            })]
          }), (0, nt.jsx)(Mt, {})]
        })
      })
    }

    function Mt() {
      var tt;
      const rt = null !== (tt = it(Dt.featureFlags.canUseInviteLinks)) && void 0 !== tt ? tt : "Loading Link...";
      return Dt.featureFlags.canUseInviteLinks && (0, nt.jsx)(Nt.c, {
        text: rt
      })
    }

    function it(tt) {
      const [rt, Bt] = (0, St.useState)(null);
      return (0, St.useEffect)((() => {
        if (!tt) return;
        let rt = !0;
        return (0, gt.I)().then((tt => {
          rt && Bt(tt)
        })).catch((tt => {
          console.error("Failed to get invite link:", tt)
        })), () => {
          rt = !1
        }
      }), [tt]), rt
    }
  },
  39160: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ft
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(91),
      Lt = Bt(39169),
      Yt = Bt(39149),
      Dt = Bt(10700),
      dt = Bt(5453),
      xt = Bt(5200),
      nt = Bt(1357),
      Ut = Bt(39177),
      Mt = Bt(1117),
      it = Bt(5468),
      Wt = Bt(1338);

    function ft(tt) {
      let {
        tabs: rt,
        value: Bt,
        onChange: kt,
        ariaLabel: ft,
        reselectable: Kt,
        rowRef: Zt,
        swipeable: Xt = !1,
        dropdown: Qt = !1
      } = tt;
      const wt = (0, Nt.useRef)(null),
        ht = null !== Zt && void 0 !== Zt ? Zt : wt,
        {
          tabs: Ot,
          body: jt,
          pageTabs: Pt
        } = (0, Nt.useContext)(Yt.k);
      (0, Dt.d)(jt, Xt && null !== Ot, (tt => {
        const St = rt.findIndex((tt => tt.value === Bt)),
          Nt = rt[St + tt];
        void 0 !== Nt && kt(Nt.value)
      }));
      const ct = (0, Mt.n)(nt.v),
        bt = rt.length > 1 && (ct || Qt || Pt),
        mt = Pt && rt.length < 2;
      if ((0, Ut.c)(ht, {
          attached: null !== Ot && !mt
        }), (0, Nt.useLayoutEffect)((() => {
          const tt = ht.current,
            rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".SegmentedToggleOptionSelected");
          tt && rt && (0, it.e)(tt, rt, "x")
        }), [Bt, Ot, ht, bt]), null === Ot || mt) return null;
      const yt = rt.map((tt => ({
        value: tt.value,
        label: (0, Wt.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": tt.value,
          children: [(0, Wt.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Wt.jsx)(Lt.b, {
              icon: tt.icon
            })
          }), (0, Wt.jsx)("span", {
            className: "MenuBarTabLabel",
            children: tt.label
          })]
        }),
        ariaLabel: tt.label
      })));
      return (0, gt.createPortal)((0, Wt.jsxs)("div", {
        ref: ht,
        className: St()({
          MenuBarTabsDropdown: bt,
          MenuBarTabs: !bt
        }),
        children: [bt && (0, Wt.jsx)(dt.e, {
          options: yt,
          value: Bt,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: tt => {
            kt(tt.value)
          }
        }), !bt && (0, Wt.jsx)(xt.c, {
          options: yt,
          value: Bt,
          padTabs: "2",
          ariaLabel: ft,
          reselectable: Kt,
          onChange: kt
        })]
      }), Ot)
    }
  },
  39155: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Mt,
      d: () => it
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(39149),
      Lt = Bt(39160),
      Yt = Bt(39185),
      Dt = Bt(39187),
      dt = Bt(1357),
      xt = Bt(1117),
      nt = Bt(5468),
      Ut = Bt(1338);
    const Mt = (0, Nt.forwardRef)((function(tt, rt) {
      let {
        className: Bt,
        bleed: kt = !1,
        clearFoot: Nt = !1,
        ...gt
      } = tt;
      return (0, Ut.jsx)("div", {
        ref: rt,
        className: St()("FullScreenMenu", {
          FullScreenMenuBleed: kt,
          FullScreenMenuClearFoot: Nt
        }, Bt),
        ...gt
      })
    }));

    function it(tt) {
      let {
        tabs: rt,
        value: Bt,
        onChange: kt,
        ariaLabel: Mt,
        reselectable: it = !1,
        swipeable: Wt = !1,
        tabsRef: ft,
        tallTabs: Kt = !1,
        children: Zt
      } = tt;
      const Xt = (0, xt.n)(dt.i),
        {
          pageTabs: Qt
        } = (0, Nt.useContext)(gt.k);
      (0, gt.o)(!Xt && !Qt);
      const wt = (0, Nt.useRef)(null),
        ht = (0, Nt.useCallback)((tt => {
          wt.current = tt, null === ft || void 0 === ft || ft(tt)
        }), [ft]);
      return (0, Nt.useLayoutEffect)((() => {
        const tt = wt.current,
          rt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".ActiveMenuSideBarBodyTab");
        tt && rt && (0, nt.e)(tt, rt, "y")
      }), [Bt, Xt]), (0, Ut.jsxs)("div", {
        className: St()("TabbedMenu", {
          TabbedMenuTabsInBar: Xt,
          TabbedMenuUnderBar: Qt && !Xt
        }),
        children: [Xt && (0, Ut.jsx)(Lt.d, {
          tabs: rt,
          value: Bt,
          onChange: kt,
          ariaLabel: Mt,
          reselectable: it,
          swipeable: Wt,
          dropdown: !0
        }), !Xt && (0, Ut.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Qt && (0, Ut.jsx)(Yt.d, {
            place: "tabs"
          }), (0, Ut.jsx)("div", {
            ref: ht,
            className: "TabbedMenuTabs",
            children: (0, Ut.jsx)(Dt.d, {
              items: rt.map((tt => ({
                id: tt.value,
                title: tt.label,
                icon: tt.icon,
                redDot: !1
              }))),
              selectedItemId: Bt,
              ariaLabel: Mt,
              onClick: tt => {
                (tt !== Bt || it) && kt(tt)
              },
              tall: Kt
            })
          })]
        }), (0, Ut.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: Zt
        })]
      })
    }
  },
  39185: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      d: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(13),
      Lt = Bt(13272),
      Yt = Bt(1316),
      Dt = Bt(1330),
      dt = Bt(1326),
      xt = Bt(1452),
      nt = Bt(1815),
      Ut = Bt(1902),
      Mt = Bt(1338);

    function it(tt) {
      let {
        className: rt,
        labelClassName: Bt,
        quiet: kt,
        titled: St,
        analyticsClick: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)(), Yt = gt("settingsMenu:exitGame");
      return (0, Mt.jsx)(Ut.R, {
        quiet: kt,
        className: rt,
        analyticsClick: Nt,
        title: St ? Yt : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, Lt.d)()
        },
        children: (0, Mt.jsxs)("span", {
          className: Bt,
          children: [(0, Mt.jsx)(nt.b, {
            name: "right-from-bracket"
          }), (0, Mt.jsx)("span", {
            className: "LeaveLobbyText",
            children: Yt
          })]
        })
      })
    }
    const Wt = (0, kt.memo)((function(tt) {
      let {
        place: rt
      } = tt;
      const {
        gameState: Bt
      } = (0, gt.j)(["gameState"]), kt = (0, dt.P)((0, Dt.b)((0, Yt.m)()));
      return "inGame" !== Bt || "page" !== (null === kt || void 0 === kt ? void 0 : kt.kind) ? null : (0, Mt.jsx)(it, {
        quiet: !0,
        className: Nt()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === rt,
          MenuPageLeaveOnTabs: "tabs" === rt
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === rt,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, dt.t)(kt)
        }
      })
    }))
  },
  39569: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Wt,
      h: () => ft,
      j: () => Yt,
      m: () => dt,
      o: () => nt,
      s: () => it
    });
    var kt = Bt(69),
      St = Bt(1588),
      Nt = Bt(13);
    let gt = !1;
    const Lt = new St.d;

    function Yt() {
      const [tt, rt] = (0, kt.useState)(gt);
      return (0, kt.useEffect)((() => (rt(gt), Lt.add(rt))), []), tt
    }
    const Dt = 800;

    function dt(tt) {
      return Zt(tt + Dt)
    }
    const xt = 600;

    function nt(tt) {
      return Zt(tt + xt)
    }
    let Ut = 0,
      Mt = 0;

    function it(tt) {
      (0, kt.useEffect)((() => {
        if (tt) return Kt(Ut + 1, Mt), () => {
          Kt(Ut - 1, Mt)
        }
      }), [tt])
    }

    function Wt(tt) {
      (0, kt.useEffect)((() => {
        if (tt) return Nt.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Nt.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [tt])
    }

    function ft(tt) {
      (0, kt.useEffect)((() => {
        if (tt) return Kt(Ut, Mt + 1), () => {
          Kt(Ut, Mt - 1)
        }
      }), [tt])
    }

    function Kt(tt, rt) {
      Ut = tt, Mt = rt, Nt.e.set({
        isUiHiddenByPostMatch: tt > 0
      });
      const Bt = tt + rt > 0;
      Bt !== gt && (gt = Bt, Lt.forEach((tt => {
        tt(Bt)
      })))
    }

    function Zt(tt) {
      const [rt, Bt] = (0, kt.useState)(null);
      return (0, kt.useEffect)((() => {
        const rt = tt - performance.now();
        if (rt <= 0) return void Bt(tt);
        const kt = window.setTimeout((() => {
          Bt(tt)
        }), rt);
        return () => {
          window.clearTimeout(kt)
        }
      }), [tt]), rt === tt || performance.now() >= tt
    }
  },
  39320: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(2625),
      Lt = Bt(1338);

    function Yt(tt) {
      const rt = Math.floor(tt / 3600),
        Bt = Math.floor(tt % 3600 / 60),
        kt = Math.floor(tt % 60),
        St = `${Bt.toString().padStart(2,"0")}:${kt.toString().padStart(2,"0")}`;
      return rt > 0 ? `${rt}:${St}` : St
    }
    const Dt = (0, kt.memo)((function(tt) {
      let {
        className: rt
      } = tt;
      const {
        recording: Bt,
        seconds: kt
      } = (0, gt.h)("replayRecorder");
      return Bt ? (0, Lt.jsxs)("div", {
        className: Nt()("RecordingIndicator", rt),
        "data-camera-keeper": "",
        children: [(0, Lt.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, Lt.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, Lt.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Yt(kt)
        })]
      }) : null
    }))
  },
  39567: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => Lt,
      f: () => gt
    });
    var kt = Bt(1781),
      St = Bt(10429);
    const Nt = "Failed to load recording";

    function gt(tt, rt, Bt) {
      var Nt;
      console.error(rt), kt.NotificationProvider.showAlertPopup({
        title: tt,
        subtitle: null !== (Nt = (0, St.i)(rt)) && void 0 !== Nt ? Nt : Bt,
        confirmText: "OK"
      })
    }

    function Lt(tt) {
      gt(Nt, tt, St.c.cantOpen.text)
    }
  },
  39561: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt
    });
    var kt = Bt(2625),
      St = Bt(6732);

    function Nt() {
      const tt = (0, St.j)(),
        rt = (0, kt.e)("replay", (tt => null !== tt));
      return tt || rt
    }
  },
  8199: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1912),
      Lt = Bt(5407),
      Yt = Bt(855),
      Dt = Bt(5314),
      dt = Bt(6635),
      xt = Bt(1338);

    function nt(tt) {
      let {
        game: rt
      } = tt;
      const Bt = (0, Yt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kt = (0, Dt.g)(rt, Bt),
        nt = (0, Lt.c)(kt),
        Ut = void 0 !== nt.blurhash;
      return (0, xt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nt.isLoading && !Ut && (0, xt.jsx)(gt.c, {
          loaderType: "Secondary"
        }), !nt.failed && (null !== nt.src || Ut) && (0, xt.jsx)("div", {
          className: St()("SchematicImage", dt.h, {
            SchematicImageFadeIn: nt.fadeIn && !Ut
          }),
          style: (0, dt.g)(nt),
          children: (0, xt.jsx)(dt.c, {
            image: nt
          })
        }), nt.failed && (0, xt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xt.jsx)(Nt.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39517: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1338);
    const gt = 21,
      Lt = 2 * Math.PI * gt;

    function Yt(tt) {
      let {
        tier: rt,
        state: Bt,
        progress: kt,
        size: Yt = "large"
      } = tt;
      const Dt = St()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Yt,
        SeasonPassTierNodeLarge: "large" === Yt,
        SeasonPassTierNodeReached: "reached" === Bt,
        SeasonPassTierNodeEarning: "earning" === Bt
      });
      if ("earning" !== Bt || "large" === Yt) return (0, Nt.jsx)("span", {
        className: Dt,
        children: (0, Nt.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: rt
        })
      });
      const dt = Math.max(0, Math.min(1, kt));
      return (0, Nt.jsxs)("span", {
        className: Dt,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * dt),
        children: [(0, Nt.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Nt.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Nt.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: gt
          }), (0, Nt.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: gt,
            strokeDasharray: `${dt*Lt} ${Lt}`,
            transform: "rotate(-90 28 28)"
          }), (0, Nt.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Nt.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: rt
        })]
      })
    }
  },
  8312: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(8263),
      Lt = Bt(1912),
      Yt = Bt(1452),
      Dt = Bt(6307),
      dt = Bt(6451),
      xt = Bt(1815),
      nt = Bt(6309),
      Ut = Bt(8321),
      Mt = Bt(8336),
      it = Bt(1338);

    function Wt(tt) {
      let {
        folderName: rt,
        onTexturePackUpdated: St,
        disabled: Wt = !1,
        maxFileSizeMb: ft,
        packOwner: Kt
      } = tt;
      const {
        t: Zt
      } = (0, Yt.B)(), [Xt, Qt] = (0, kt.useState)(!1), [wt, ht] = (0, kt.useState)(null), [Ot, jt] = (0, kt.useState)([]), Pt = (0, kt.useRef)(null);
      async function ct(tt) {
        Qt(!0), jt([]), Pt.current = null;
        try {
          const {
            texturePackJson: rt,
            warnings: kt
          } = await (0, Dt.j)(tt);
          if ("customGame" === Kt && (0, dt.o)(rt)) return void ht(Zt(dt.e));
          if (void 0 !== ft) {
            const tt = JSON.stringify(rt).length / 1048576;
            if (tt > ft) return void ht(Zt("customTexturePack:packTooBig", {
              size: tt.toFixed(1),
              max: ft
            }))
          }
          ht(null);
          const Nt = kt.map((tt => {
            let {
              translationKey: rt,
              params: Bt
            } = tt;
            return (0, Ut.l)(Zt, rt, Bt)
          }));
          jt(Nt), St(rt), Pt.current = rt,
            function(tt, rt) {
              const kt = tt.modelOverrides;
              kt && Bt.e(298).then((() => Bt(39605))).then((Bt => {
                let {
                  packDisplayName: St,
                  refusedPackModels: Nt,
                  packModelSummary: gt
                } = Bt;
                const Lt = St(tt.metaData),
                  Yt = gt(Lt, Nt(Lt, kt, !1));
                Yt && rt(Yt)
              })).catch((tt => {
                console.error("Checking the texture pack's models failed:", tt)
              }))
            }(rt, (tt => {
              Pt.current === rt && jt([...Nt, tt])
            }))
        } catch (rt) {
          if (rt instanceof nt.e) {
            const tt = "customTexturePack:invalidPack" !== rt.translationKey || (0, Mt.g)() ? rt.translationKey : "customTexturePack:invalidPackZip";
            ht((0, Ut.l)(Zt, tt, rt.params))
          } else console.error("Couldn't read the texture pack", rt), ht(Zt("customTexturePack:errorTitle"))
        } finally {
          Qt(!1)
        }
      }
      const {
        getRootProps: bt,
        getInputProps: mt,
        isDragActive: yt,
        open: Ft
      } = (0, gt.b)({
        onDrop: ct,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Wt
      });
      return (0, it.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, it.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Zt("settingsMenu:customTextureWarning"), ".", (0, it.jsx)("br", {}), Zt("settingsMenu:viewDocumentation"), ":", " ", (0, it.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), wt && (0, it.jsxs)("div", {
          className: "CustomTextureError",
          children: [Zt("general:error"), ": ", wt]
        }), Ot.length > 0 && (0, it.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, it.jsx)("div", {
            children: Zt("customTexturePack:loadedWithSkips")
          }), Ot.map((tt => (0, it.jsx)("div", {
            children: tt
          }, tt)))]
        }), (0, it.jsxs)("div", {
          ...bt({
            className: Nt()("CustomTextureFolderUpload", {
              ActiveDrag: yt,
              Disabled: Wt
            })
          }),
          children: [(0, it.jsx)("input", {
            ...mt({
              webkitdirectory: "true"
            })
          }), Xt && (0, it.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, it.jsx)(Lt.c, {})
          }), !Xt && !yt && rt && (0, it.jsxs)(it.Fragment, {
            children: [(0, it.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, it.jsx)(xt.b, {
                name: "folder-image"
              })
            }), (0, it.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: rt
            })]
          }), !Xt && (yt || !rt) && (0, it.jsxs)(it.Fragment, {
            children: [(0, it.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, it.jsx)(xt.b, {
                name: "up-from-bracket"
              })
            }), (0, it.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Zt((0, Mt.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Xt && (0, it.jsx)(Mt.c, {
            disabled: Wt,
            openFolderPicker: Ft,
            onFiles: tt => {
              ct(tt)
            }
          })]
        })]
      })
    }
  },
  8336: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      g: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1902),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(6236),
      Yt = Bt(1338);

    function Dt() {
      return !(0, gt.isMobile)()
    }

    function dt(tt) {
      let {
        disabled: rt,
        openFolderPicker: Bt,
        onFiles: gt
      } = tt;
      const {
        t: dt
      } = (0, Nt.B)(), xt = (0, kt.useRef)(null);
      return (0, Yt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Yt.jsx)("input", {
          ref: xt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const rt = Array.from(tt.target.files);
            tt.target.value = "", gt(rt)
          }
        }), Dt() && (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: Bt,
          children: dt("general:chooseFolder")
        }), (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: () => {
            (0, Lt.e)(xt.current)
          },
          children: dt("general:chooseZip")
        })]
      })
    }
  },
  8304: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => Wt
    });
    var kt = Bt(6307),
      St = Bt(3013),
      Nt = Bt(69),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(1540),
      Dt = Bt(1912),
      dt = Bt(6299),
      xt = Bt(1781),
      nt = Bt(8312),
      Ut = Bt(8341),
      Mt = Bt(1338);

    function it() {
      var tt;
      const [, rt] = (0, Nt.useReducer)((tt => tt + 1), 0);

      function Bt(tt) {
        dt.b.setFromJson(tt, "player");
        const Bt = dt.b.saveTexturePack(),
          kt = dt.b.toJson();
        Bt.then((tt => {
          tt && (0, Ut.c)(kt)
        })), rt()
      }
      async function gt(tt) {
        if (dt.b.getId() !== tt.metaData.id) {
          if (dt.b.getId() === St.t.CUSTOM && dt.b.getFromFolderName()) {
            const tt = xt.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await tt.getResult()) return
          }
          Bt(tt)
        }
      }
      const Lt = kt.b,
        Yt = [Lt, ...Object.values(St.t).filter((tt => tt !== Lt))];
      return (0, Mt.jsx)(Mt.Fragment, {
        children: (0, Mt.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Mt.jsx)("div", {
            className: "TexturePackList",
            children: Yt.map((tt => (0, Mt.jsx)(Wt, {
              id: tt,
              isSelected: tt === dt.b.getId(),
              setSelected: gt
            }, tt)))
          }), dt.b.getId() === St.t.CUSTOM && (0, Mt.jsx)(nt.c, {
            folderName: null !== (tt = dt.b.getFromFolderName()) && void 0 !== tt ? tt : null,
            onTexturePackUpdated: function(tt) {
              Bt(tt)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Wt(tt) {
      let {
        id: rt,
        isSelected: Bt,
        setSelected: gt,
        disabled: dt = !1
      } = tt;
      const [xt, nt] = (0, Nt.useState)(!0), [Ut, it] = (0, Nt.useState)(""), [Wt, ft] = (0, Nt.useState)(""), [Kt, Zt] = (0, Nt.useState)(""), Xt = (0, Nt.useRef)({});
      return (0, Nt.useEffect)((() => {
        (0, kt.g)(rt).then((tt => {
          var rt;
          tt && (Xt.current = tt, nt(!1), it(Xt.current.metaData.name), ft(Xt.current.metaData.author), Zt(null !== (rt = Xt.current.metaData.previewImage) && void 0 !== rt ? rt : ""))
        })).catch((tt => {
          console.warn(`Failed to fetch texture pack ${rt}`, tt)
        }))
      }), [rt]), (0, Mt.jsxs)(Yt.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": dt || void 0,
        className: Lt()("TexturePack", {
          Selected: Bt,
          Custom: rt === St.t.CUSTOM,
          Disabled: dt
        }),
        onClick: () => {
          xt || dt || gt(Xt.current)
        },
        children: [(0, Mt.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Kt ? `url(${Kt})` : void 0
          }
        }), xt && (0, Mt.jsx)("div", {
          className: "TexturePackName",
          children: (0, Mt.jsx)(Dt.c, {})
        }), !xt && Ut && (0, Mt.jsx)("div", {
          className: "TexturePackName",
          children: Ut
        }), !xt && Wt && (0, Mt.jsx)("div", {
          className: "TexturePackAuthor",
          children: Wt
        })]
      })
    }
  },
  8321: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => gt,
      l: () => Nt
    });
    var kt = Bt(8330);
    const St = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function Nt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kt = {};
      for (const St in Bt) kt[St] = `\0${St}\0`;
      return tt(rt, kt).replace(/\0(\w+)\0/g, ((tt, rt) => Bt[rt]))
    }

    function gt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Lt(tt) {
      const rt = new Map(tt.map((tt => [Yt(tt).join("."), tt])));
      if (0 === rt.size) return [];
      const Bt = dt([...rt.values()]);
      return 0 === Bt[0].length ? [] : Bt
    }

    function Yt(tt) {
      return St.map((rt => rt(tt)))
    }
    const Dt = St.map((tt => new Set(kt.f.map(tt)).size));

    function dt(tt) {
      const rt = St.map((rt => new Set(tt.map(rt)))),
        Bt = rt.reduce(((tt, rt) => tt * rt.size), 1),
        kt = rt.every(((tt, rt) => 1 === tt.size || tt.size === Dt[rt]));
      if (Bt === tt.length && kt) return [St.filter(((tt, Bt) => 1 === rt[Bt].size)).map((rt => rt(tt[0])))];
      let Nt = null;
      for (let gt = 0; gt < St.length; gt++) {
        if (1 === rt[gt].size) continue;
        const Bt = xt(tt, St[gt]).flatMap(dt);
        (null === Nt || Bt.length < Nt.length) && (Nt = Bt)
      }
      return Nt
    }

    function xt(tt, rt) {
      const Bt = new Map;
      for (const St of tt) {
        var kt;
        const tt = rt(St);
        Bt.set(tt, [...null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [], St])
      }
      return [...Bt.values()]
    }
  },
  39236: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt
    });
    var kt = Bt(5585),
      St = Bt(1452),
      Nt = Bt(5620),
      gt = Bt(1902),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        text: rt,
        shareLabel: Bt
      } = tt;
      const {
        t: Yt
      } = (0, St.B)(), [Dt, dt] = (0, Nt.l)(), xt = void 0 !== Bt && (0, Nt.f)();
      return (0, Lt.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Lt.jsx)("div", {
          className: "CopyTextRowText",
          children: rt
        }), (0, Lt.jsx)(gt.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            xt ? (0, Nt.h)(rt, {
              useShareSheet: !0,
              onOutcome: tt => {
                "copied" === tt && dt()
              }
            }) : ((0, kt.l)(rt).catch((tt => {
              console.error("Failed to copy text:", tt)
            })), dt())
          },
          disabled: Dt,
          children: Dt ? Yt("general:copied") : xt ? Bt : Yt("general:copy")
        })]
      })
    }
  },
  39339: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt
    });
    var kt = Bt(7143),
      St = Bt(7127);

    function Nt(tt) {
      let {
        children: rt,
        showing: Bt,
        globallyUniqueKey: Nt,
        alwaysMountChildren: gt = !1,
        doGameplayStartStopOnShow: Lt = !0,
        keepsMovement: Yt = !1
      } = tt;
      return (0, St.d)(!0, Bt, Nt, Yt), (0, kt.b)(Lt, Bt), Bt || gt ? rt : null
    }
  },
  39187: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(2841),
      Lt = Bt(1902),
      Yt = Bt(39169),
      Dt = Bt(1338);

    function dt(tt) {
      let {
        items: rt,
        link: Bt,
        onClick: kt,
        selectedItemId: dt,
        padStartsOnTab: xt = !0,
        ariaLabel: nt,
        tall: Ut = !1
      } = tt;
      return (0, Dt.jsxs)("div", {
        className: St()("MenuSideBarBody", {
          MenuSideBarBodyTall: Ut
        }),
        "data-pad-tabs": "2",
        children: [(0, Dt.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": nt,
          children: rt.map((tt => (0, Dt.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": tt.id,
            "data-pad-selected": dt === tt.id ? "true" : void 0,
            "data-pad-default-focus": xt && dt === tt.id || void 0,
            "aria-pressed": dt === tt.id,
            className: St()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: dt === tt.id
            }),
            onMouseDown: Lt.hb,
            onClick: () => {
              kt(tt.id)
            },
            children: [void 0 !== tt.icon && (0, Dt.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, Dt.jsx)(Yt.b, {
                icon: tt.icon
              })
            }), (0, Dt.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: tt.title
            }), tt.redDot && (0, Dt.jsx)(gt.d, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, tt.id)))
        }), Bt && (0, Dt.jsxs)("div", {
          ...(0, Lt.jb)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Bt.onClick,
          children: [(0, Dt.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, Dt.jsx)(Nt.b, {
              name: Bt.faIcon
            })
          }), (0, Dt.jsx)("div", {
            children: Bt.title
          }), (0, Dt.jsx)(Nt.b, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39414: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt
    });
    var kt = Bt(153),
      St = Bt(2625),
      Nt = Bt(4414),
      gt = Bt(4338);

    function Lt() {
      const {
        requestedGameNameWithVariation: tt,
        gameNameWithVariation: rt,
        lobbyName: Bt
      } = (0, St.h)("connectedGame"), Lt = (0, gt.e)(tt, Bt, !1), Yt = (0, Nt.n)("customVariationTitle") || (0, kt.s)(rt || tt || "");
      return null !== Lt && Yt ? `${Lt} ${Yt}` : Lt
    }
  },
  39536: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt
    });
    var kt = Bt(69),
      St = Bt(13),
      Nt = Bt(1895);

    function gt(tt) {
      const [rt, Bt] = (0, kt.useState)((() => St.e.get("clientEscMenuOptions")[tt]));
      return (0, Nt.e)("appManagerUpdated|clientEscMenuOptions", (rt => {
        Bt(rt[tt])
      })), rt
    }
  },
  10572: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(69),
      St = Bt(31);

    function Nt(tt, rt) {
      var Bt;
      const [Nt, gt] = (0, kt.useState)(null !== (Bt = St.i.getItem(tt)) && void 0 !== Bt ? Bt : rt);
      return [Nt, rt => {
        St.i.setItem(tt, rt), gt(rt)
      }]
    }
  },
  39419: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt
    });
    var kt = Bt(69),
      St = Bt(956);
    const Nt = 2e3,
      gt = 1e3;

    function Lt(tt) {
      let {
        idleOnly: rt = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Bt, Lt] = (0, kt.useState)(tt);
      return tt && !Bt && Lt(!0), (0, kt.useEffect)((() => {
        if (Bt) return;
        if (rt) return (0, St.b)() ? (0, St.c)((() => {
          Lt(!0)
        })) : void 0;
        let tt = !0;
        const kt = () => {
            tt && (tt = !1, Lt(!0))
          },
          Yt = "function" === typeof window.requestIdleCallback,
          Dt = Yt ? window.requestIdleCallback(kt, {
            timeout: Nt
          }) : void 0,
          dt = setTimeout(kt, Yt ? Nt : gt);
        return () => {
          tt = !1, clearTimeout(dt), void 0 !== Dt && window.cancelIdleCallback(Dt)
        }
      }), [Bt, rt]), Bt
    }
  },
  39546: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(69);

    function St(tt, rt) {
      (0, kt.useLayoutEffect)((() => {
        if (!rt) return;
        const Bt = document.documentElement.classList;
        return Bt.add(tt), () => {
          Bt.remove(tt)
        }
      }), [tt, rt])
    }
  },
  39177: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(69);

    function St(tt) {
      let {
        attached: rt = !0,
        onWheel: Bt
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const St = (0, kt.useRef)(Bt);
      St.current = Bt, (0, kt.useEffect)((() => {
        if (!rt) return;
        const Bt = tt.current;

        function kt(tt) {
          var rt;
          null === (rt = St.current) || void 0 === rt || rt.call(St), Math.abs(tt.deltaY) <= Math.abs(tt.deltaX) || Bt.scrollWidth <= Bt.clientWidth || (tt.preventDefault(), Bt.scrollLeft += tt.deltaY)
        }
        return Bt.addEventListener("wheel", kt, {
          passive: !1
        }), () => {
          Bt.removeEventListener("wheel", kt)
        }
      }), [tt, rt])
    }
  },
  39388: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt,
      d: () => xt
    });
    var kt = Bt(13146),
      St = Bt(19),
      Nt = Bt(1895),
      gt = Bt(39367),
      Lt = Bt(39377);
    const Yt = "bedwarsShopKey";
    let Dt = null;

    function dt(tt, rt) {
      const Bt = (0, Lt.I)(tt, (tt => (0, gt.c)(rt, tt, (0, kt.b)(tt, null))));
      JSON.stringify(Bt) !== JSON.stringify(Dt) && (Dt = Bt, St.g.Fx(Yt, Bt, !0))
    }

    function xt() {
      return (0, Nt.g)(Yt, Dt)
    }
  },
  39377: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => dt,
      E: () => ct,
      G: () => ft,
      I: () => yt,
      K: () => Ot,
      O: () => ht,
      P: () => Qt,
      R: () => Zt,
      d: () => Wt,
      g: () => Yt,
      k: () => nt,
      o: () => jt,
      p: () => Ut,
      q: () => wt,
      u: () => xt,
      y: () => Dt
    });
    var kt = Bt(39383),
      St = Bt(39367),
      Nt = Bt(1357);
    const gt = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      Lt = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Yt(tt, rt) {
      return (0, Nt.v)(tt, rt) ? "upright" : (0, Nt.m)(tt, rt) ? "phone" : "wide"
    }

    function Dt(tt) {
      return null === tt || "recycle" === tt
    }

    function dt(tt) {
      return "done" === tt || "lost" === tt
    }

    function xt(tt) {
      return Object.keys(tt).some((rt => !!tt[rt].bedwars))
    }

    function nt(tt) {
      const rt = [],
        Bt = [];
      for (const kt of (0, St.j)(tt)) {
        const St = tt[kt].bedwars;
        St ? rt.push({
          categoryKey: kt,
          tab: St.tab
        }) : Bt.push({
          categoryKey: kt,
          tab: null
        })
      }
      return [...rt, ...Bt]
    }

    function Ut(tt) {
      return nt(tt).map((tt => {
        let {
          categoryKey: rt
        } = tt;
        return rt
      }))
    }

    function Mt(tt, rt) {
      var Bt, kt;
      return null !== (Bt = null === (kt = nt(tt).find((tt => {
        let {
          tab: Bt
        } = tt;
        return rt(Bt)
      }))) || void 0 === kt ? void 0 : kt.categoryKey) && void 0 !== Bt ? Bt : null
    }

    function it(tt) {
      for (const Bt in tt) {
        var rt;
        const kt = null === (rt = tt[Bt].bedwars) || void 0 === rt ? void 0 : rt.grid;
        if (kt) return kt
      }
      return null
    }

    function Wt(tt, rt) {
      const Bt = it(tt);
      return Bt ? "upright" === rt ? {
        ...Lt,
        columns: Bt.uprightColumns,
        fullTiles: !0
      } : "phone" === rt ? {
        columns: Bt.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...gt,
        columns: Bt.columns
      } : "upright" === rt ? Lt : gt
    }

    function ft(tt, rt) {
      return it(tt) ? rt.maxRows : Math.min(rt.maxRows, function(tt, rt) {
        let {
          columns: Bt
        } = rt, kt = 1;
        for (const {
            categoryKey: St,
            tab: Nt
          }
          of nt(tt)) Dt(Nt) || (kt = Math.max(kt, Xt(tt[St].items, Bt)));
        return kt
      }(tt, rt))
    }

    function Kt(tt, rt, Bt) {
      const kt = new Map;
      for (const {
          categoryKey: St,
          tab: Nt
        }
        of nt(tt)) {
        if (Dt(Nt)) continue;
        const gt = tt[St].items,
          Lt = Math.max(1, Xt(gt, rt.columns, Qt(tt, St, Bt))),
          Yt = wt(gt) ? Lt : 0;
        kt.set(`${Lt}:${Yt}`, {
          rows: Lt,
          chipRows: Yt
        })
      }
      return [...kt.values()]
    }

    function Zt(tt, rt, Bt) {
      return `max(${[{rows:ft(tt,rt),chipRows:0},...Kt(tt,rt,Bt)].map((tt=>{let{rows:rt,chipRows:Bt}=tt;return`
      $ {
        rt
      }*
      var (--bwTileH) + $ {
        Bt
      }*
      var (--bwChipH) + $ {
        rt - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function Xt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kt = null !== Bt && void 0 !== Bt ? Bt : Math.ceil(Ot(tt).length / rt);
      return jt(tt).length > 0 ? kt + 1 : kt
    }

    function Qt(tt, rt, Bt) {
      var kt;
      const St = it(tt);
      return "upright" === Bt && St && null !== (kt = tt[rt].bedwars) && void 0 !== kt && kt.transposeUpright ? St.columns : null
    }

    function wt(tt) {
      return Object.values(tt).some((tt => {
        var rt;
        return void 0 !== (null === (rt = tt.bedwars) || void 0 === rt ? void 0 : rt.chipIn)
      }))
    }

    function ht(tt, rt) {
      const Bt = tt.bedwars;
      return null !== Bt && void 0 !== Bt && Bt.lost ? "lost" : !1 === tt.canBuy || null !== Bt && void 0 !== Bt && Bt.tiers && Bt.tiers.owned >= Bt.tiers.total ? "done" : rt ? "buy" : "short"
    }

    function Ot(tt) {
      return (0, St.j)(tt).filter((rt => {
        var Bt;
        return !(null !== (Bt = tt[rt].bedwars) && void 0 !== Bt && Bt.board)
      }))
    }

    function jt(tt) {
      const rt = [];
      for (const St of kt.f)
        for (const kt in tt) {
          var Bt;
          (null === (Bt = tt[kt].bedwars) || void 0 === Bt ? void 0 : Bt.board) === St && rt.push({
            stat: St,
            itemKey: kt
          })
        }
      return rt
    }
    const Pt = ["quickBuy", "luckyBlocks"];

    function ct(tt) {
      return null !== tt && Pt.includes(tt)
    }

    function bt(tt) {
      var rt;
      return null !== (rt = Mt(tt, ct)) && void 0 !== rt ? rt : Mt(tt, (tt => "upgrades" === tt))
    }

    function mt(tt, rt) {
      const Bt = Mt(tt, ct);
      return null !== Bt && Object.values(tt[Bt].items).some(rt)
    }

    function yt(tt, rt) {
      return xt(tt) ? {
        opens: bt(tt),
        goldDot: mt(tt, rt)
      } : null
    }
  },
  39306: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => ft
    });
    Bt(39308);
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(39304);

    function Lt(tt, rt) {
      return Math.max(1, Math.round(tt * rt))
    }

    function Yt(tt, rt) {
      const Bt = rt * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        kt = function(tt, rt) {
          if (tt.lines) return Lt(tt.lineThickness, rt) % 2;
          if (tt.dot) return Lt(tt.dotSize, rt) % 2;
          return Dt(tt, rt) % 2
        }(tt, rt),
        St = dt(tt.lineThickness * Bt, kt),
        Nt = Lt(tt.lineLength, Bt),
        gt = Math.round(tt.gap * Bt),
        Yt = tt.outline > 0 ? Lt(tt.outline, Bt) : 0,
        nt = [];
      if (tt.lines && (nt.push({
          x: St + gt,
          y: 0,
          w: Nt,
          h: St,
          arm: "right"
        }), nt.push({
          x: -gt - Nt,
          y: 0,
          w: Nt,
          h: St,
          arm: "left"
        }), nt.push({
          x: 0,
          y: St + gt,
          w: St,
          h: Nt,
          arm: "down"
        }), tt.tStyle || nt.push({
          x: 0,
          y: -gt - Nt,
          w: St,
          h: Nt,
          arm: "up"
        }), 0 === gt && nt.push({
          x: 0,
          y: 0,
          w: St,
          h: St
        })), tt.dot) {
        const rt = dt(tt.dotSize * Bt, kt),
          Nt = tt.lines && 0 === gt && tt.dotSize > tt.lineThickness ? Math.max(rt, St + 2) : rt,
          Lt = (St - Nt) / 2;
        nt.push({
          x: Lt,
          y: Lt,
          w: Nt,
          h: Nt
        })
      }
      const Ut = nt.map((tt => ({
        ...tt,
        x: tt.x - Yt,
        y: tt.y - Yt,
        w: tt.w + 2 * Yt,
        h: tt.h + 2 * Yt
      })));
      let Mt = null,
        it = null;
      if (tt.circle) {
        const rt = Lt(tt.circleThickness, Bt),
          Nt = function(tt, rt) {
            return tt + (tt % 2 === rt ? 0 : 1)
          }(Dt(tt, Bt), kt),
          gt = (St - Nt) / 2;
        Mt = xt(gt, Nt, rt), Yt > 0 && (it = xt(gt - Yt, Nt + 2 * Yt, rt + 2 * Yt))
      }
      return {
        cell: St,
        fills: nt,
        outlines: Yt > 0 ? Ut : [],
        ring: Mt,
        ringOutline: it
      }
    }

    function Dt(tt, rt) {
      return Math.round(tt.circleRadius * rt * 2 + Lt(tt.circleThickness, rt))
    }

    function dt(tt, rt) {
      return Math.max(2 - rt, 2 * Math.round((tt - rt) / 2) + rt)
    }

    function xt(tt, rt, Bt) {
      const kt = 2 * Bt >= rt - 1;
      return {
        x: tt,
        y: tt,
        size: rt,
        border: Math.min(Bt, Math.floor(rt / 2)),
        filled: kt
      }
    }
    var nt = Bt(1338);
    const Ut = 1.4,
      Mt = .999,
      it = .001;

    function Wt(tt) {
      return String(tt ? Mt : it)
    }

    function ft(tt) {
      return "classic" === tt.settings.style ? (0, nt.jsx)(Xt, {
        ...tt
      }) : (0, nt.jsx)(ct, {
        ...tt
      })
    }
    const Kt = .125;

    function Zt(tt, rt) {
      const Bt = {};
      if (tt.color !== gt.f.color && (Bt.color = (0, gt.i)(tt.color)), tt.opacity !== gt.f.opacity && (Bt.opacity = tt.opacity / 100), tt.outline !== gt.f.outline || tt.outlineColor !== gt.f.outlineColor) {
        const rt = tt.outline,
          kt = (0, gt.i)(tt.outlineColor);
        Bt.textShadow = rt > 0 ? `-${rt}px 0 ${kt}, 0 ${rt}px ${kt}, ${rt}px 0 ${kt}, 0 -${rt}px ${kt}` : "none"
      }
      if (tt.size !== gt.f.size) {
        const kt = tt.size / 100;
        Bt.fontSize = rt ? `calc(max(1.3rem, 18px) * ${kt})` : `calc(1.3rem * ${kt})`, Bt.marginTop = `-${Kt}em`, Bt.transformOrigin = `50% calc(50% + ${Kt}em)`
      }
      return Bt
    }

    function Xt(tt) {
      let {
        settings: rt,
        touch: Bt,
        inPreview: kt,
        inEditor: gt,
        pressed: Lt = !1,
        pressRef: Yt
      } = tt;
      const Dt = (0, Nt.useRef)(null),
        dt = (0, Nt.useRef)(null),
        xt = void 0 !== Yt && rt.growOnClick;
      (0, Nt.useLayoutEffect)((() => {
        if (Yt && xt) return Yt.current = tt => {
          Dt.current && dt.current && (Dt.current.style.opacity = Wt(!tt), dt.current.style.opacity = Wt(tt))
        }, () => {
          Yt.current = null
        }
      }), [Yt, xt]);
      const Mt = tt => (0, nt.jsx)("div", {
        className: St()("Crosshair", {
          Touch: Bt,
          CrosshairInPreview: kt,
          CrosshairInEditor: gt || kt
        }),
        style: {
          transform: tt ? `scale(${Ut})` : "scale(1)",
          ...Zt(rt, Bt)
        },
        children: "+"
      });
      return xt ? (0, nt.jsxs)(nt.Fragment, {
        children: [(0, nt.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Dt,
          style: {
            opacity: Wt(!Lt)
          },
          children: Mt(!1)
        }), (0, nt.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: dt,
          style: {
            opacity: Wt(Lt)
          },
          children: Mt(!0)
        })]
      }) : Mt(Lt && rt.growOnClick)
    }

    function Qt(tt, rt) {
      return tt / rt + "px"
    }

    function wt(tt, rt, Bt, kt) {
      return {
        ...jt(tt, rt, Bt),
        width: Qt(tt.w, Bt),
        height: Qt(tt.h, Bt),
        background: kt
      }
    }

    function ht(tt, rt, Bt) {
      return {
        left: Qt(tt.x, rt),
        top: Qt(tt.y, rt),
        width: Qt(tt.size, rt),
        height: Qt(tt.size, rt),
        borderWidth: Qt(tt.border, rt),
        borderColor: Bt,
        background: tt.filled ? Bt : void 0
      }
    }
    const Ot = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function jt(tt, rt, Bt) {
      const [kt, St] = tt.arm ? Ot[tt.arm] : [0, 0], Nt = Math.round(rt * Bt);
      return {
        left: Qt(tt.x + kt * Nt, Bt),
        top: Qt(tt.y + St * Nt, Bt)
      }
    }

    function Pt(tt) {
      return tt.arm ? {
        "data-arm": tt.arm,
        "data-x": tt.x,
        "data-y": tt.y
      } : {}
    }

    function ct(tt) {
      let {
        settings: rt,
        inPreview: Bt,
        inEditor: kt,
        pressed: Lt = !1,
        spread: Dt,
        spreadRef: dt
      } = tt;
      const xt = (0, Nt.useRef)(null),
        {
          box: Mt,
          dpr: it
        } = function(tt) {
          const [rt, Bt] = (0, Nt.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Nt.useLayoutEffect)((() => {
            const rt = tt.current;
            if (!rt) return;
            const kt = () => {
              const tt = rt.getBoundingClientRect(),
                kt = window.devicePixelRatio || 1;
              Bt((rt => rt.dpr === kt && rt.box.left === tt.left && rt.box.top === tt.top && rt.box.width === tt.width && rt.box.height === tt.height ? rt : {
                box: {
                  left: tt.left,
                  top: tt.top,
                  width: tt.width,
                  height: tt.height
                },
                dpr: kt
              }))
            };
            kt();
            const St = new ResizeObserver(kt);
            return St.observe(rt), window.addEventListener("resize", kt), window.addEventListener("scroll", kt, !0), () => {
              St.disconnect(), window.removeEventListener("resize", kt), window.removeEventListener("scroll", kt, !0)
            }
          }), [tt]), rt
        }(xt),
        Wt = (0, Nt.useRef)(it);
      Wt.current = it;
      const ft = Yt(rt, it, Lt && rt.growOnClick ? Ut : 1),
        Kt = function(tt, rt, Bt) {
          const kt = Math.round((tt.left + tt.width / 2) * Bt - rt / 2),
            St = Math.round((tt.top + tt.height / 2) * Bt - rt / 2);
          return {
            x: kt / Bt - tt.left,
            y: St / Bt - tt.top
          }
        }(Mt, ft.cell, it),
        Zt = (0, gt.i)(rt.color),
        Xt = (0, gt.i)(rt.outlineColor),
        Qt = (0, Nt.useRef)(0);
      (0, Nt.useLayoutEffect)((() => {
        if (dt) return dt.current = tt => {
          var rt;
          Qt.current = tt, null === (rt = xt.current) || void 0 === rt || rt.querySelectorAll("[data-arm]").forEach((rt => {
            Object.assign(rt.style, jt(function(tt) {
              return {
                x: Number(tt.dataset.x),
                y: Number(tt.dataset.y),
                arm: tt.dataset.arm
              }
            }(rt), tt, Wt.current))
          }))
        }, () => {
          dt.current = null
        }
      }), [dt]);
      const Ot = null !== Dt && void 0 !== Dt ? Dt : Qt.current;
      return (0, nt.jsx)("div", {
        ref: xt,
        className: St()("CrosshairShapes", {
          CrosshairInPreview: Bt,
          CrosshairInEditor: kt || Bt,
          CrosshairSpreads: void 0 !== dt
        }),
        children: (0, nt.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Kt.x,
            top: Kt.y,
            opacity: rt.opacity / 100
          },
          children: (0, nt.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [ft.ringOutline && (0, nt.jsx)("div", {
              className: "CrosshairRing",
              style: ht(ft.ringOutline, it, Xt)
            }), ft.outlines.map(((tt, rt) => (0, nt.jsx)("div", {
              className: "CrosshairPart",
              ...Pt(tt),
              style: wt(tt, Ot, it, Xt)
            }, `o${rt}`))), ft.ring && (0, nt.jsx)("div", {
              className: "CrosshairRing",
              style: ht(ft.ring, it, Zt)
            }), ft.fills.map(((tt, rt) => (0, nt.jsx)("div", {
              className: "CrosshairPart",
              ...Pt(tt),
              style: wt(tt, Ot, it, Zt)
            }, `f${rt}`)))]
          })
        })
      })
    }
  },
  39311: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      d: () => Wt,
      f: () => it
    });
    var kt = Bt(39304);
    const St = "XH1-",
      Nt = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      gt = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Lt = ["color", "outlineColor"],
      Yt = 1 + 3 * Lt.length + gt.length + 1,
      Dt = Math.ceil(8 * Yt / Math.log2(62)),
      dt = St.length + Dt;

    function xt(tt) {
      let rt = 90;
      for (const Bt of tt) rt = 31 * rt + Bt & 255;
      return rt
    }
    const nt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Ut = BigInt(nt.length);

    function Mt(tt, rt) {
      let Bt = 0n;
      for (const St of tt) {
        const tt = nt.indexOf(St);
        if (tt < 0) return null;
        Bt = Bt * Ut + BigInt(tt)
      }
      if (Bt >> BigInt(8 * rt) !== 0n) return null;
      const kt = [];
      for (let St = 0; St < rt; St++) kt.unshift(Number(0xffn & Bt)), Bt >>= 8n;
      return kt
    }

    function it(tt) {
      let rt = "shapes" === tt.style ? 1 : 0;
      Nt.forEach(((Bt, kt) => {
        tt[Bt] && (rt |= 1 << kt + 1)
      }));
      const Bt = [rt];
      for (const St of Lt) {
        const rt = (0, kt.g)(St, tt[St]);
        Bt.push(rt >> 16 & 255, rt >> 8 & 255, 255 & rt)
      }
      for (const St of gt) {
        const {
          min: rt,
          step: Nt
        } = kt.c[St];
        Bt.push(Math.round(((0, kt.g)(St, tt[St]) - rt) / Nt))
      }
      return Bt.push(xt(Bt)), St + function(tt, rt) {
        let Bt = 0n;
        for (const St of tt) Bt = Bt << 8n | BigInt(St);
        let kt = "";
        for (let St = 0; St < rt; St++) kt = nt[Number(Bt % Ut)] + kt, Bt /= Ut;
        return kt
      }(Bt, Dt)
    }

    function Wt(tt) {
      for (const rt of tt.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${Dt}})`, "gi"))) {
        const tt = ft(Mt(rt[1], Yt));
        if (tt) return tt
      }
      return null
    }

    function ft(tt) {
      if (!tt || tt.length !== Yt || xt(tt.slice(0, -1)) !== tt[tt.length - 1]) return null;
      const rt = tt[0],
        Bt = {
          ...kt.f,
          style: 1 & rt ? "shapes" : "classic"
        };
      Nt.forEach(((tt, kt) => {
        Bt[tt] = 0 !== (rt & 1 << kt + 1)
      }));
      let St = 1;
      for (const kt of Lt) Bt[kt] = tt[St] << 16 | tt[St + 1] << 8 | tt[St + 2], St += 3;
      for (const Nt of gt) {
        const {
          min: rt,
          step: gt
        } = kt.c[Nt];
        Bt[Nt] = (0, kt.g)(Nt, rt + tt[St] * gt), St++
      }
      return Bt
    }
  },
  39304: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt,
      f: () => St,
      g: () => Nt,
      i: () => Dt,
      j: () => Yt,
      l: () => dt,
      o: () => Lt,
      q: () => gt
    });
    const kt = {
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
      St = Object.freeze({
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

    function Nt(tt, rt) {
      var Bt;
      const {
        min: Nt,
        max: gt,
        step: Lt
      } = kt[tt];
      if (!Number.isFinite(rt)) return St[tt];
      const Yt = (null !== (Bt = String(Lt).split(".")[1]) && void 0 !== Bt ? Bt : "").length,
        Dt = Number((Math.round(rt / Lt) * Lt).toFixed(Yt));
      return Math.min(gt, Math.max(Nt, Dt))
    }

    function gt(tt, rt, Bt) {
      const kt = "number" === typeof Bt ? Nt(rt, Bt) : Bt;
      return {
        ...tt,
        [rt]: kt
      }
    }

    function Lt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(St).every((kt => Bt.includes(kt) || tt[kt] === rt[kt]))
    }

    function Yt(tt) {
      return Lt(tt, St)
    }

    function Dt(tt) {
      return `#${tt.toString(16).padStart(6,"0")}`
    }

    function dt(tt) {
      const rt = /^#?([0-9a-f]{6})$/i.exec(tt.trim());
      return rt ? parseInt(rt[1], 16) : null
    }
  },
  39313: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      f: () => xt,
      g: () => nt,
      i: () => Ut
    });
    var kt = Bt(69),
      St = Bt(31),
      Nt = Bt(39311),
      gt = Bt(39304);
    const Lt = "crosshairCode";
    let Yt = null;
    const Dt = new Set;

    function dt() {
      if (null === Yt) {
        var tt;
        const rt = St.i.getItem(Lt);
        Yt = null !== (tt = "string" === typeof rt ? (0, Nt.d)(rt) : null) && void 0 !== tt ? tt : gt.f
      }
      return Yt
    }

    function xt(tt) {
      Yt = tt, (0, gt.j)(tt) ? St.i.removeItem(Lt) : St.i.setItem(Lt, (0, Nt.f)(tt));
      for (const rt of Dt) rt()
    }

    function nt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }

    function Ut() {
      const [tt, rt] = (0, kt.useState)(dt);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          rt(dt())
        };
        return tt(), nt(tt)
      }), []), tt
    }
  },
  39265: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return rt || "hotbar" !== tt
    }

    function St(tt, rt) {
      const Bt = tt.hudInfoPosition;
      return null !== Bt && kt(Bt, rt) ? Bt : "bottomLeft"
    }
    Bt.d(rt, {
      c: () => kt,
      e: () => St
    })
  },
  39149: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      h: () => Lt,
      k: () => Nt,
      o: () => Yt
    });
    var kt = Bt(69),
      St = Bt(91);
    const Nt = (0, kt.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      gt = (0, kt.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function Lt(tt) {
      let {
        children: rt
      } = tt;
      const Bt = (0, kt.useContext)(Nt).page;
      return null === Bt ? null : (0, St.createPortal)(rt, Bt)
    }

    function Yt(tt) {
      const rt = (0, kt.useContext)(gt);
      (0, kt.useLayoutEffect)((() => {
        if (tt) return rt((tt => tt + 1)), () => {
          rt((tt => tt - 1))
        }
      }), [tt, rt])
    }
  },
  39169: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt
    });
    var kt = Bt(1815),
      St = Bt(1338);

    function Nt(tt) {
      let {
        icon: rt
      } = tt;
      return "string" === typeof rt ? (0, St.jsx)(kt.b, {
        name: rt
      }) : (0, St.jsx)(rt, {})
    }
  },
  10700: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => xt
    });
    var kt = Bt(69);
    const St = "data-tab-swipe-ignore",
      Nt = {
        [St]: ""
      },
      gt = 60,
      Lt = 2.5,
      Yt = 700,
      Dt = 24,
      dt = `input, textarea, select, [contenteditable], [${St}]`;

    function xt(tt, rt, Bt) {
      const St = (0, kt.useRef)(Bt);
      St.current = Bt, (0, kt.useEffect)((() => {
        const Bt = tt.current;
        if (!rt || null === Bt) return;
        let kt = null;
        const Nt = tt => {
            kt = null;
            const rt = tt.touches[0];
            1 !== tt.touches.length || !(tt.target instanceof Element) || rt.clientX < Dt || rt.clientX > window.innerWidth - Dt || null !== tt.target.closest(dt) || (kt = {
              x: rt.clientX,
              y: rt.clientY,
              time: tt.timeStamp,
              target: tt.target
            })
          },
          xt = tt => {
            const rt = kt;
            if (kt = null, null === rt || tt.touches.length > 0 || tt.timeStamp - rt.time > Yt) return;
            const Nt = tt.changedTouches[0],
              Dt = Nt.clientX - rt.x,
              dt = Nt.clientY - rt.y;
            Math.abs(Dt) >= gt && Math.abs(Dt) >= Lt * Math.abs(dt) && ! function(tt, rt) {
              for (let Bt = tt; null !== Bt && Bt !== rt; Bt = Bt.parentElement)
                if (Bt.scrollWidth > Bt.clientWidth + 1) {
                  const tt = getComputedStyle(Bt).overflowX;
                  if ("auto" === tt || "scroll" === tt) return !0
                } return !1
            }(rt.target, Bt) && St.current(Dt < 0 ? 1 : -1)
          },
          nt = () => {
            kt = null
          };
        return Bt.addEventListener("touchstart", Nt, {
          passive: !0
        }), Bt.addEventListener("touchend", xt, {
          passive: !0
        }), Bt.addEventListener("touchcancel", nt, {
          passive: !0
        }), () => {
          Bt.removeEventListener("touchstart", Nt), Bt.removeEventListener("touchend", xt), Bt.removeEventListener("touchcancel", nt)
        }
      }), [tt, rt])
    }
  },
  39254: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      d: () => kt
    });
    const kt = "image/jpeg",
      St = "jpg"
  },
  39263: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      e: () => Dt,
      i: () => dt
    });
    var kt = Bt(2256),
      St = Bt(6360),
      Nt = Bt(112),
      gt = Bt(2329),
      Lt = Bt(39254);

    function Yt() {
      return !(0, Nt.isMobileApp)() || kt.appBridge.supports("photos")
    }
    async function Dt(tt) {
      var rt, Bt;
      if ((0, Nt.isMobileApp)()) {
        const {
          saved: rt
        } = await kt.appBridge.request("photos.save", {
          data: await (0, St.i)(tt),
          mimeType: Lt.d
        });
        return rt ? "saved" : "denied"
      }
      return (0, Nt.isIOS)() && null !== (rt = (Bt = navigator).canShare) && void 0 !== rt && rt.call(Bt, {
        files: [tt]
      }) ? dt(tt) : ((0, gt.d)(tt, tt.name), "saved")
    }
    async function dt(tt) {
      try {
        return await navigator.share({
          files: [tt]
        }), "shared"
      } catch (rt) {
        if (rt instanceof DOMException && "AbortError" === rt.name) return "PB";
        if (rt instanceof DOMException && "NotAllowedError" === rt.name) return "needsTap";
        throw rt
      }
    }
  },
  39250: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Mt,
      f: () => it,
      i: () => Wt,
      m: () => ft
    });
    var kt = Bt(13),
      St = Bt(39191),
      Nt = Bt(2127),
      gt = Bt(13226);
    const Lt = 64,
      Yt = 8;
    async function Dt(tt) {
      try {
        const rt = await createImageBitmap(tt, {
          resizeWidth: Lt,
          resizeHeight: Lt,
          resizeQuality: "high"
        });
        try {
          const tt = document.createElement("canvas");
          tt.width = Lt, tt.height = Lt;
          const Bt = tt.getContext("2d", {
            willReadFrequently: !0
          });
          return Bt.drawImage(rt, 0, 0, Lt, Lt),
            function(tt) {
              for (let rt = 0; rt < tt.length; rt += 4)
                if (tt[rt] > Yt || tt[rt + 1] > Yt || tt[rt + 2] > Yt) return !1;
              return !0
            }(Bt.getImageData(0, 0, Lt, Lt).data)
        } finally {
          rt.close()
        }
      } catch (rt) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", rt), !1
      }
    }
    var dt = Bt(39254);
    const xt = 8294400,
      nt = .92,
      Ut = 3;
    class Mt extends Error {
      constructor(tt) {
        super(`The photo came out blank ${tt} times`), this.name = "BlankPhotoError"
      }
    }

    function it() {
      (0, Nt.f)(), kt.e.set({
        screenshotMode: !0
      })
    }

    function Wt() {
      kt.e.set({
        screenshotMode: !1
      })
    }
    async function ft() {
      const tt = performance.now(),
        rt = await async function(tt, rt) {
          let Bt = 0;
          for (; Bt < Ut;) {
            let St;
            try {
              St = await tt()
            } catch (kt) {
              if (0 === Bt) throw kt;
              return {
                outcome: "failed",
                error: kt,
                blanks: Bt
              }
            }
            if (!await rt(St)) return {
              outcome: "saved",
              blob: St,
              blanks: Bt
            };
            Bt++
          }
          return {
            outcome: "refused",
            blanks: Bt
          }
        }((async () => {
          const {
            width: tt,
            height: rt,
            scale: Bt
          } = function(tt, rt, Bt) {
            const kt = Math.max(1, tt),
              St = Math.max(1, rt),
              Nt = Math.min(Math.max(1, Bt), Math.sqrt(xt / (kt * St)));
            return {
              width: Math.round(kt * Nt),
              height: Math.round(St * Nt),
              scale: Nt
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await St.devTools.capturePhoto(tt, rt, {
            scale: Bt,
            type: dt.d,
            quality: nt
          })).blob
        }), Dt);
      if (rt.blanks > 0) {
        const kt = (0, gt.d)();
        Bt.e(353).then((() => Bt(44571))).then((Bt => {
          let {
            reportBlankPhoto: St
          } = Bt;
          St(rt.blanks, rt.outcome, tt, kt)
        })).catch((tt => {
          console.warn("Screenshot mode: couldn't report a blank photo", tt)
        }))
      }
      switch (rt.outcome) {
        case "saved":
          return new File([rt.blob], function(tt) {
            const rt = tt => String(tt).padStart(2, "0"),
              Bt = `${tt.getFullYear()}${rt(tt.getMonth()+1)}${rt(tt.getDate())}`,
              kt = `${rt(tt.getHours())}${rt(tt.getMinutes())}${rt(tt.getSeconds())}`;
            return `bloxd-${Bt}-${kt}.${dt.b}`
          }(new Date), {
            type: dt.d
          });
        case "refused":
          throw new Mt(rt.blanks);
        case "failed":
          throw rt.error
      }
    }
  },
  39367: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      c: () => Nt,
      d: () => St,
      f: () => Yt,
      j: () => gt
    });
    var kt = Bt(467);

    function St(tt, rt) {
      return !(0, kt.D)(rt) && !(0, kt.D)(tt) && rt in tt
    }

    function Nt(tt, rt, Bt) {
      var St, Nt;
      return (isNaN(Bt) || (0, kt.D)(rt.currency) || !(0, kt.D)(tt) && rt.currency in tt && Bt <= tt[rt.currency].amount) && (null === (St = rt.canBuy) || void 0 === St || St) && !(null !== (Nt = rt.hidden) && void 0 !== Nt && Nt)
    }

    function gt(tt) {
      return tt ? Object.keys(tt).sort(((rt, Bt) => {
        var kt, St, Nt, gt;
        const Lt = (null !== (kt = null === (St = tt[Bt]) || void 0 === St ? void 0 : St.sortPriority) && void 0 !== kt ? kt : 0) - (null !== (Nt = null === (gt = tt[rt]) || void 0 === gt ? void 0 : gt.sortPriority) && void 0 !== Nt ? Nt : 0);
        return 0 !== Lt ? Lt : rt.localeCompare(Bt)
      })) : []
    }
    const Lt = 3e3,
      Yt = "openShopOnCategory"
  },
  39244: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => xt,
      g: () => nt,
      k: () => dt,
      o: () => Mt
    });
    var kt = Bt(69),
      St = Bt(5806),
      Nt = Bt(13),
      gt = Bt(2571),
      Lt = Bt(1745),
      Yt = Bt(1776),
      Dt = Bt(1895);

    function dt() {
      const [tt, rt] = (0, kt.useState)(Lt.E);
      return (0, kt.useEffect)((() => {
        const tt = () => {
          rt((0, Lt.E)())
        };
        return tt(), (0, Yt.h)(tt)
      }), []), tt
    }

    function xt() {
      return null === (0, Lt.E)() && Nt.e.get("clientEscMenuOptions").showChat
    }

    function nt() {
      return (0, Nt.j)(["clientEscMenuOptions"]), dt(), xt()
    }

    function Ut(tt) {
      gt.gameBridge.send("setServerCookie", {
        key: St.e,
        value: String(tt)
      })
    }

    function Mt() {
      const tt = !nt();
      (0, kt.useEffect)((() => {
        Ut(tt)
      }), [tt]), (0, Dt.e)("gameConnectionResumed", (() => {
        Ut(tt)
      }))
    }
  },
  39539: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => Lt
    });
    var kt = Bt(69),
      St = Bt(7829),
      Nt = Bt(112),
      gt = Bt(2625);

    function Lt(tt, rt, Bt, gt) {
      (0, kt.useEffect)((() => {
        var kt;
        const Lt = (0, St.d)();
        if (!rt || null === Lt || (0, Nt.isMobileApp)()) return;
        const Yt = null === (kt = tt.current) || void 0 === kt ? void 0 : kt.querySelector(Bt);
        return Yt ? Lt(Yt, gt) : void 0
      }), [tt, rt, Bt, gt])
    }

    function Yt(tt) {
      const rt = (0, kt.useRef)(null);
      return Lt(rt, tt, ".InvenBody", (0, gt.e)("inventory", (tt => null !== tt.chest)) ? "chest" : "inventory"), rt
    }
  },
  13010: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      e: () => kt
    });
    const kt = "controllerOpenKeyboard",
      St = "controllerKeyboardVisible"
  },
  13164: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ft,
      c: () => Qt,
      e: () => Xt,
      i: () => Zt,
      j: () => wt,
      l: () => ht
    });
    var kt = Bt(155),
      St = Bt(69),
      Nt = Bt(1895),
      gt = Bt(1452),
      Lt = Bt(19),
      Yt = Bt(31),
      Dt = Bt(13155);
    const dt = "quickChatPhrases",
      xt = "quickChatCustomPhrasesChanged",
      nt = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Ut = tt => {
        if ("string" !== typeof tt) return null;
        const rt = tt.trim().slice(0, kt.Dc).trim();
        return "" === rt || rt.startsWith("/") ? null : rt
      },
      Mt = tt => {
        const rt = {};
        if (!Array.isArray(tt)) return rt;
        for (const Bt of tt) {
          if (!Array.isArray(Bt)) continue;
          const tt = Dt.f.find((tt => nt[tt] === Bt[0])),
            kt = Ut(Bt[1]);
          void 0 !== tt && null !== kt && (rt[tt] = kt)
        }
        return rt
      };
    let it = Mt(Yt.i.getItem(dt));
    const Wt = () => {
      it = Mt(Yt.i.getItem(dt))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (tt => {
      tt.key !== Yt.i.userKeyToStorageKey(dt) && null !== tt.key || (Wt(), Lt.g.Fx(xt, it))
    }));
    const ft = () => it,
      Kt = tt => {
        it = tt;
        const rt = (tt => Dt.f.flatMap((rt => {
          const Bt = tt[rt];
          return void 0 === Bt ? [] : [
            [nt[rt], Bt]
          ]
        })))(tt);
        0 === rt.length ? Yt.i.removeItem(dt) : Yt.i.setItem(dt, rt), Lt.g.Fx(xt, tt)
      },
      Zt = (tt, rt, Bt) => {
        const kt = Ut(rt),
          St = {
            ...it
          };
        null === kt || kt === Bt ? delete St[tt] : St[tt] = kt, St[tt] !== it[tt] && Kt(St)
      },
      Xt = tt => {
        if (void 0 !== it[tt]) {
          const rt = {
            ...it
          };
          delete rt[tt], Kt(rt)
        }
      },
      Qt = () => {
        Object.keys(it).length > 0 && Kt({})
      },
      wt = () => (0, Nt.g)(xt, it),
      ht = () => {
        const {
          t: tt
        } = (0, gt.B)(), rt = wt();
        return (0, St.useMemo)((() => Dt.f.map((Bt => {
          var kt;
          return null !== (kt = rt[Bt]) && void 0 !== kt ? kt : tt(Bt)
        }))), [tt, rt])
      }
  },
  13155: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => kt,
      h: () => St
    });
    const kt = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const St = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(tt) {
          return !(tt - this.lastSendMs < 2e3) && (this.lastSendMs = tt, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Nt = (tt, rt, Bt) => {
        if (!tt.startsWith("/")) return [];
        const kt = [];
        for (let St = rt.length - 1; St >= 0 && kt.length < Bt; St--) {
          const Bt = rt[St].trim();
          Bt.startsWith(tt) && Bt !== tt && !kt.includes(Bt) && kt.push(Bt)
        }
        return kt
      }
  },
  13272: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(13),
      St = Bt(2991),
      Nt = Bt(1781),
      gt = Bt(1825),
      Lt = Bt(6799);
    const Yt = async () => {
      if ((0, gt.j)()) {
        if (!0 !== await Nt.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== kt.e.get("gameState")) return
      }
      const tt = await (0, Lt.d)();
      "stay" !== tt && "inGame" === kt.e.get("gameState") && ("save" === tt && (0, Lt.i)(), (0, St.h)())
    }
  },
  7829: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      h: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt() {
      return kt
    }
  },
  39197: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    const kt = new Set(["chunkBorders"])
  },
  39191: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      coreDevTools: () => St,
      devTools: () => Nt
    });
    var kt = Bt(1590);
    const St = {
      tools: Bt(39197).b,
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
    const Nt = new class {
      constructor() {
        this.host = St
      }
      setHost(tt) {
        this.host = null !== tt && void 0 !== tt ? tt : St
      }
      supports(tt) {
        return this.host.tools.has(tt)
      }
      downloadScene(tt, rt) {
        return this.host.downloadScene(tt, rt)
      }
      setAmbientLightIntensity(tt) {
        return this.host.setAmbientLightIntensity(tt)
      }
      capturePhoto(tt, rt, Bt) {
        return this.host.capturePhoto(tt, rt, Bt)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, kt.jb)((() => {
      Nt.setHost(St)
    }))
  },
  39436: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      i: () => Dt
    });
    var kt = Bt(2018),
      St = Bt(4675);

    function Nt(tt) {
      var rt;
      return {
        ...St.d.store,
        yaw: St.d.store.yaw + (null !== (rt = kt.c[tt].previewYaw) && void 0 !== rt ? rt : 0)
      }
    }

    function gt(tt, rt) {
      tt instanceof Promise ? tt.then(rt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : rt(tt)
    }
    class Lt {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var rt;
        this.view = tt, null === (rt = this.opened) || void 0 === rt || rt.show(tt)
      }
      resize(tt, rt) {
        var Bt;
        this.size = {
          width: tt,
          height: rt
        }, null === (Bt = this.opened) || void 0 === Bt || Bt.resize(tt, rt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Yt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), gt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [rt, Bt] of this.cosmetics) tt.setCosmetic(rt, Bt);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.sceneShown && tt.showScene(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, rt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt ? void 0 : rt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, rt) {
        var Bt;
        this.cosmetics.set(tt, rt), null === (Bt = this.opened) || void 0 === Bt || Bt.setCosmetic(tt, rt)
      }
      setNametag(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setNametag(tt)
      }
      playEmote(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.playEmote(tt)
      }
      setArmour(tt) {
        var rt;
        this.armour = tt, null === (rt = this.opened) || void 0 === rt || rt.setArmour(tt)
      }
      showScene(tt) {
        var rt;
        this.sceneShown = tt, null === (rt = this.opened) || void 0 === rt || rt.showScene(tt)
      }
      setParked(tt) {
        var rt;
        this.parked = tt, null === (rt = this.opened) || void 0 === rt || rt.setParked(tt)
      }
      setStill(tt) {
        var rt;
        this.still = tt, null === (rt = this.opened) || void 0 === rt || rt.setStill(tt)
      }
      setOrbit(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      setZoom(tt) {
        var rt;
        null === (rt = this.opened) || void 0 === rt || rt.setZoom(tt)
      }
      async untilDrawn(tt) {
        var rt;
        await this.ready, await (null === (rt = this.opened) || void 0 === rt ? void 0 : rt.untilDrawn(tt))
      }
      async untilShown() {
        var tt, rt;
        await this.ready, await (null === (tt = this.opened) || void 0 === tt || null === (rt = tt.untilShown) || void 0 === rt ? void 0 : rt.call(tt))
      }
      drawWaitState() {
        var tt, rt, Bt;
        return null === this.opened ? {
          opened: "false"
        } : null !== (tt = null === (rt = (Bt = this.opened).drawWaitState) || void 0 === rt ? void 0 : rt.call(Bt)) && void 0 !== tt ? tt : {}
      }
      cantDraw() {
        var tt, rt, Bt;
        return null !== (tt = null === (rt = this.opened) || void 0 === rt || null === (Bt = rt.cantDraw) || void 0 === Bt ? void 0 : Bt.call(rt)) && void 0 !== tt && tt
      }
      resize() {
        for (var tt, rt = arguments.length, Bt = new Array(rt), kt = 0; kt < rt; kt++) Bt[kt] = arguments[kt];
        this.size = Bt, null === (tt = this.opened) || void 0 === tt || tt.resize(...Bt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Dt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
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
      openMob(tt) {
        return new Lt(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Lt(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Lt(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      openCharacter(tt, rt) {
        return new Yt(this.current().openCharacter(tt, rt))
      }
    }
  },
  39432: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt.e,
      e: () => Nt,
      h: () => kt.i
    });
    var kt = Bt(39436);
    class St {
      constructor() {
        this.client = "wasm"
      }
      open(tt) {
        return Bt.e(231).then((() => Bt(13360))).then((tt => tt.loadWasmPreviews())).then((() => {
          const rt = kt.i.hostNow();
          if (rt === this) throw new Error("the wasm client's previews set no host");
          return tt(rt)
        }))
      }
      openMob(tt) {
        return this.open((rt => rt.openMob(tt)))
      }
      openPet(tt) {
        return this.open((rt => rt.openPet(tt)))
      }
      openMobLineup(tt) {
        return this.open((rt => rt.openMobLineup(tt)))
      }
      openCharacter(tt, rt) {
        return this.open((Bt => Bt.openCharacter(tt, rt)))
      }
    }

    function Nt(tt) {
      return kt.i.openMobLineup(tt)
    }
    kt.i.setDefaultHost((() => new St))
  },
  39358: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      e: () => Nt
    });
    const kt = new Map;

    function St(tt) {
      var rt;
      return null === tt ? null : null !== (rt = kt.get(tt)) && void 0 !== rt ? rt : null
    }

    function Nt(tt, rt) {
      return kt.set(tt, rt), () => {
        kt.get(tt) === rt && kt.delete(tt)
      }
    }
  },
  13329: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => Yt
    });
    var kt = Bt(13),
      St = Bt(1759),
      Nt = Bt(112);
    const gt = {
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

    function Lt() {
      return (0, Nt.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Yt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, rt) {
        var Bt;
        if (!this.deps.enabled()) return;
        const kt = gt[tt],
          St = null !== rt && void 0 !== rt ? rt : kt.pattern;
        if (null === St) return void console.warn("No vibration pattern for", tt);
        const Nt = this.deps.now();
        Nt - this.lastAnyAt < 40 && kt.priority < this.playingPriority || Nt - (null !== (Bt = this.lastAt.get(tt)) && void 0 !== Bt ? Bt : -1 / 0) < kt.minGapMs || Nt < this.playingUntil && kt.priority < this.playingPriority || (this.lastAt.set(tt, Nt), this.lastAnyAt = Nt, this.playingUntil = Nt + St.reduce(((tt, rt) => tt + rt), 0), this.playingPriority = kt.priority, this.deps.vibrate(St))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Lt() && kt.e.get("isTouchScreen") && kt.e.get("clientEscMenuOptions").vibration && !(0, St.e)()
    })
  },
  13226: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => St
    });
    let kt = null;

    function St() {
      kt = performance.now()
    }

    function Nt() {
      return kt
    }
  },
  8344: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return gt(tt, rt)
    }

    function St(tt, rt) {
      return gt(Nt(tt), Nt(rt))
    }

    function Nt(tt) {
      var rt, Bt, kt, St, Nt;
      return {
        textureOverrides: null !== (rt = tt.textureOverrides) && void 0 !== rt ? rt : {},
        modelOverrides: null !== (Bt = tt.modelOverrides) && void 0 !== Bt ? Bt : {},
        skyBoxes: null !== (kt = tt.skyBoxes) && void 0 !== kt ? kt : {},
        customCss: null !== (St = tt.customCss) && void 0 !== St ? St : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Nt = tt.animations) && void 0 !== Nt ? Nt : {}
      }
    }

    function gt(tt, rt) {
      if (tt === rt) return !0;
      if ("object" !== typeof tt || "object" !== typeof rt || null === tt || null === rt || Array.isArray(tt) !== Array.isArray(rt)) return !1;
      const Bt = tt,
        kt = rt,
        St = Object.keys(Bt);
      return St.length === Object.keys(kt).length && St.every((tt => Object.prototype.hasOwnProperty.call(kt, tt) && gt(Bt[tt], kt[tt])))
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  8341: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Lt
    });
    var kt = Bt(3013),
      St = Bt(8344);
    let Nt = null;

    function gt(tt) {
      Nt = {
        pack: tt.metaData.id === kt.d ? null : tt
      }
    }

    function Lt(tt) {
      return !(null === Nt || !(0, St.f)(Nt.pack, tt)) && (Nt = null, !0)
    }
  },
  13146: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return !tt.hidden && (rt || !tt.isRewardedAd)
    }

    function St(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function Nt(tt, rt) {
      var Bt;
      if ("dropdown" === (null === (Bt = tt.userInput) || void 0 === Bt ? void 0 : Bt.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const Bt of tt.userInput.dropdownOptions)
          if (St(Bt) === rt) return "object" === typeof Bt ? Bt.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", rt)
      }
      return tt.cost
    }

    function gt(tt, rt, Bt) {
      var kt;
      const St = null !== (kt = Bt.excludedPlayers) && void 0 !== kt ? kt : [rt];
      return tt.filter((tt => !St.includes(tt)))
    }
    Bt.d(rt, {
      b: () => Nt,
      f: () => St,
      i: () => gt,
      j: () => kt
    })
  },
  39383: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      f: () => St
    });
    const kt = "bedwarsQuickBuy",
      St = ["damage", "protection", "generator"]
  },
  39308: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);