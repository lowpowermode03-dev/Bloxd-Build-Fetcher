export const id = 108;
export const ids = [108, 288, 289];
export const modules = {
  39735: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      h: () => nm,
      l: () => gm,
      o: () => Om
    });
    var am = Qm(135),
      Xm = Qm(39737);

    function Om(mm) {
      return Object.entries(mm).sort(((mm, xm) => xm[1] - mm[1]))
    }

    function nm(mm, xm) {
      var Qm, am;
      return null !== (Qm = null === xm || void 0 === xm || null === (am = xm[mm]) || void 0 === am ? void 0 : am.icon) && void 0 !== Qm ? Qm : `${mm} Enchantment`
    }

    function gm(mm, xm) {
      var Qm;
      return `${mm}\xa0${null!==(Qm=(0,am.w)(xm))&&void 0!==Qm?Qm:xm}`
    }

    function Ym(mm, xm, Qm) {
      const Ym = Om(xm),
        cm = (0, am.db)(mm);
      cm.push(mm ? "\n\n" : "\n");
      for (const [am, Xm] of Ym) cm.push({
        icon: nm(am, Qm),
        style: {
          fontSize: "1.5rem"
        }
      }), cm.push({
        str: `${gm(am,Xm)}\n`
      });
      cm.push({
        str: "\n"
      });
      for (const [am, Om] of Ym) {
        var Km, ym;
        const mm = nm(am, Qm),
          xm = null !== (Km = null === Qm || void 0 === Qm || null === (ym = Qm[am]) || void 0 === ym ? void 0 : ym.description) && void 0 !== Km ? Km : (0, Xm.f)(am);
        cm.push({
          icon: mm,
          style: {
            fontSize: "1.25rem",
            opacity: .75
          }
        }), cm.push({
          str: xm,
          style: {
            fontSize: "0.8em",
            fontWeight: "normal",
            opacity: .75
          }
        }), cm.push({
          str: "\n"
        })
      }
      return cm
    }
  },
  39809: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Vm,
      f: () => ym,
      h: () => em,
      i: () => Km,
      j: () => um,
      l: () => bm,
      n: () => Fm,
      p: () => Dm,
      r: () => Pm
    });
    var am = Qm(436),
      Xm = Qm(729),
      Om = Qm(3765),
      nm = Qm(5858),
      gm = Qm(39816),
      Ym = Qm(7114);
    const cm = 420,
      Km = 200,
      ym = .146,
      em = 16;

    function Fm(mm, xm) {
      const Qm = (mm - 2 * em) / Ym.b,
        am = Math.floor(Math.min(xm, cm, Qm));
      return am >= Km ? am : 0
    }

    function bm(mm, xm) {
      const Qm = mm.slice(-am.b.length),
        Xm = new Uint32Array(am.b.length);
      for (let nm = 0; nm < am.b.length; nm++) {
        var Om;
        const mm = null !== (Om = Qm[nm]) && void 0 !== Om ? Om : null,
          am = null === mm ? void 0 : xm(mm.name);
        void 0 !== am && (Xm[nm] = am | tm(mm) << 16)
      }
      return Xm
    }
    const Vm = 15;

    function Dm(mm, xm, Qm) {
      return Qm || !mm && !xm ? "still" : mm && xm ? "glint_animated" : mm ? "glint" : "animated"
    }

    function um(mm) {
      return mm.some((mm => mm >>> 16 > 0))
    }

    function Pm(mm) {
      const xm = void 0 !== mm.pet && null !== (0, gm.l)(mm.pet),
        Qm = void 0 !== mm.aura && null !== (0, gm.i)(mm.aura);
      return !(!xm && !Qm) || Xm.n.some((xm => {
        var Qm, am;
        const Xm = mm[xm],
          gm = void 0 === Xm || null === (Qm = (0, Om.f)(xm, Xm)) || void 0 === Qm ? void 0 : Qm.attachments;
        return null !== (am = null === gm || void 0 === gm ? void 0 : gm.some((mm => {
          var xm;
          return void 0 !== mm.animation || void 0 !== (0, nm.b)(null !== (xm = mm.texture) && void 0 !== xm ? xm : mm.modelGlb)
        }))) && void 0 !== am && am
      }))
    }

    function tm(mm) {
      var xm, Qm;
      const am = null === mm || void 0 === mm || null === (xm = mm.attributes) || void 0 === xm || null === (Qm = xm.customAttributes) || void 0 === Qm ? void 0 : Qm.enchantmentTier,
        Xm = "string" === typeof am ? /^Tier ([1-5])$/.exec(am) : null;
      return null === Xm ? 0 : Number(Xm[1])
    }
  },
  39743: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      e: () => km,
      g: () => Am,
      h: () => ym,
      i: () => em,
      j: () => Zm,
      l: () => Vm,
      o: () => um,
      r: () => Jm,
      t: () => Fm,
      u: () => Dm
    });
    var am = Qm(436),
      Xm = Qm(454),
      Om = Qm(447),
      nm = Qm(135),
      gm = Qm(4784),
      Ym = Qm(39751),
      cm = Qm(5355),
      Km = Qm(39735);

    function ym(mm, xm) {
      var Qm;
      let {
        player: am,
        chestOrCreative: Xm
      } = mm;
      var Om;
      return xm < am.length ? null !== (Om = am[xm]) && void 0 !== Om ? Om : null : null !== (Qm = Xm[xm - am.length]) && void 0 !== Qm ? Qm : null
    }

    function em(mm, xm) {
      return mm.creative && !mm.chest && xm >= mm.player.length
    }

    function Fm(mm, xm) {
      var Qm, Xm;
      const Om = mm.player.length;
      if (xm >= Om || !mm.chest) return [0, Om - am.b.length];
      const [nm, gm] = null !== (Qm = null === (Xm = (0, Ym.b)(mm.chest.type)) || void 0 === Xm ? void 0 : Xm.quickMoveRange) && void 0 !== Qm ? Qm : [0, mm.chest.numSlots];
      return [Om + nm, Om + gm]
    }

    function bm(mm) {
      var xm;
      return null !== (xm = mm.amount) && void 0 !== xm ? xm : 0
    }

    function Vm(mm) {
      return 0 === mm.button || void 0 === mm.button
    }

    function Dm(mm) {
      return !!mm.shiftKey
    }

    function um(mm) {
      return "touches" in mm || "touch" === mm.pointerType || "pen" === mm.pointerType
    }
    const Pm = new Set,
      tm = 50;

    function Jm(mm, xm) {
      var Qm;
      const am = null === (Qm = mm[xm]) || void 0 === Qm ? void 0 : Qm.displayName;
      return (0, Om.F)(am) ? "string" !== typeof xm ? "" : (!Pm.has(xm) && Pm.size < tm && (Pm.add(xm), console.warn(`No item called "${xm}", so its hover shows the name as given`)), xm) : am
    }

    function Am(mm, xm, Qm) {
      var am, Ym, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Am, Zm, km;
      const om = mm.attributes,
        Sm = null !== (am = null === (Ym = xm[mm.name]) || void 0 === Ym ? void 0 : Ym.rootName) && void 0 !== am ? am : mm.name,
        Tm = null !== (ym = null !== (em = om.customDisplayName) && void 0 !== em ? em : null === (Fm = xm[mm.name]) || void 0 === Fm ? void 0 : Fm.displayName) && void 0 !== ym ? ym : Jm(xm, Sm);
      let rm = Tm;
      const dm = null === (bm = om.customAttributes) || void 0 === bm ? void 0 : bm.enchantmentTier;
      dm && (rm = (0, nm.db)(Tm, {
        colour: nm.Y[dm]
      }));
      const sm = null !== (Vm = null !== (Dm = null !== (um = function(mm, xm) {
        var Qm;
        if (void 0 === mm || null !== (Qm = xm.customAttributes) && void 0 !== Qm && Qm.author) return mm;
        const am = (0, Xm.Nc)(mm);
        return am.every((mm => "string" === typeof mm)) ? mm : am.map((mm => "string" === typeof mm ? mm : {
          icon: mm.icon,
          style: {
            fontSize: "1.5em"
          }
        }))
      }(om.customDescription, om)) && void 0 !== um ? um : null === (Pm = xm[mm.name]) || void 0 === Pm ? void 0 : Pm.description) && void 0 !== Dm ? Dm : null === (tm = xm[Sm]) || void 0 === tm ? void 0 : tm.description) && void 0 !== Vm ? Vm : "";
      let Gm = sm;
      if (null !== (Am = om.customAttributes) && void 0 !== Am && Am.enchantments) Gm = (0, Km.d)(sm, om.customAttributes.enchantments, om.customAttributes.enchantmentData);
      else if (Qm[Sm]) Gm = (0, nm.db)(sm), Gm.push({
        str: "\n"
      }), Gm.push({
        str: "Enchantable",
        style: {
          fontSize: "0.8em",
          fontWeight: "normal",
          opacity: .75
        }
      });
      else if (null !== (Zm = om.customAttributes) && void 0 !== Zm && Zm.mobSettings) {
        var fm, hm;
        const mm = om.customAttributes.mobSettings;
        var Um, Nm;
        if (Gm = [], (0, Om.F)(om.customAttributes.health) || (Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Health",
            style: {
              fontSize: "1.5em"
            }
          }), Gm.push({
            str: " "
          }), Gm.push({
            str: om.customAttributes.health.toString()
          }), (0, Om.F)(mm.maxHealth) || (Gm.push({
            str: "/"
          }), Gm.push({
            str: mm.maxHealth.toString()
          }))), !(0, Om.F)(mm.attackDamage) && mm.attackDamage > 0 && (Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Iron Sword",
            style: {
              fontSize: "1.5em"
            }
          }), Gm.push({
            str: " "
          }), Gm.push({
            str: mm.attackDamage.toString()
          })), !(0, Om.F)(mm.secondaryAttackDamage) && mm.secondaryAttackDamage > 0 && (Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Stone Crossbow",
            style: {
              fontSize: "1.5em"
            }
          }), Gm.push({
            str: " "
          }), Gm.push({
            str: mm.secondaryAttackDamage.toString()
          })), (0, Om.F)(mm.baseRunningSpeed) || (Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Speed",
            style: {
              fontSize: "1.5em"
            }
          }), Gm.push({
            str: " "
          }), Gm.push({
            str: mm.baseRunningSpeed.toFixed(2)
          })), "Saddled" === mm.metaInfo) Gm.push({
          str: "\n"
        }), Gm.push({
          str: {
            translationKey: "general:has"
          }
        }), Gm.push({
          str: " "
        }), Gm.push({
          icon: null !== (Um = null === (Nm = mm.tameInfo) || void 0 === Nm ? void 0 : Nm.saddleItemName) && void 0 !== Um ? Um : "Saddle",
          style: {
            fontSize: "1.5em"
          }
        });
        if (Gm.push({
            str: "\n"
          }), Gm.push({
            str: "\n"
          }), mm.petInfo && null !== (fm = mm.tameInfo) && void 0 !== fm && fm.supportsFriendship) {
          const xm = gm.b.getIconsFromFriendshipPoints(mm.petInfo.friendshipPoints);
          for (const mm of xm) Gm.push({
            icon: mm,
            style: {
              fontSize: "1.5em"
            }
          });
          Gm.push({
            str: "\n"
          });
          const Qm = gm.b.getMobHungerLevel(mm.petInfo.lastFedAt, (0, cm.v)());
          for (const mm of gm.b.hungerLevelIcons[Qm]) Gm.push({
            icon: mm,
            style: {
              fontSize: "1.5em"
            }
          });
          Gm.push({
            str: " "
          }), Gm.push({
            str: gm.b.hungerLevelTranslations[Qm],
            style: {
              fontWeight: "bolder"
            }
          })
        }
        if (mm.tameInfo && null !== (hm = mm.tameInfo) && void 0 !== hm && hm.supportsFriendship) {
          var wm, Im;
          let xm = null !== (wm = mm.tameInfo.likedFoods) && void 0 !== wm ? wm : [];
          Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gm.b.feedTextColours[gm.b.MobFoodType.Superliked]
            }
          }), Gm.push({
            str: " "
          }), null !== (Im = mm.petInfo) && void 0 !== Im && Im.superlikedFoodKnown ? (Gm.push({
            icon: mm.petInfo.superlikedFood,
            style: {
              fontSize: "1.5em"
            }
          }), xm = xm.filter((xm => xm !== mm.petInfo.superlikedFood))) : Gm.push({
            icon: "Question Mark",
            style: {
              fontSize: "1.5em"
            }
          }), Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gm.b.feedTextColours[gm.b.MobFoodType.Liked]
            }
          }), Gm.push({
            str: " "
          });
          for (const mm of xm) Gm.push({
            icon: mm,
            style: {
              fontSize: "1.5em"
            }
          });
          Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gm.b.feedTextColours[gm.b.MobFoodType.Neutral]
            }
          }), Gm.push({
            str: " "
          });
          for (const Qm of null !== (Em = mm.tameInfo.neutralFoods) && void 0 !== Em ? Em : []) {
            var Em;
            Gm.push({
              icon: Qm,
              style: {
                fontSize: "1.5em"
              }
            })
          }
          Gm.push({
            str: "\n"
          }), Gm.push({
            icon: "Pixelated Heart",
            style: {
              fontSize: "1.5em",
              color: gm.b.feedTextColours[gm.b.MobFoodType.Disliked]
            }
          }), Gm.push({
            str: " "
          });
          for (const Qm of null !== (Bm = mm.tameInfo.dislikedFoods) && void 0 !== Bm ? Bm : []) {
            var Bm;
            Gm.push({
              icon: Qm,
              style: {
                fontSize: "1.5em"
              }
            })
          }
        }
        Gm.length > 0 ? (Gm.shift(), Gm.unshift(...(0, nm.db)(sm))) : Gm = (0, nm.db)(sm)
      }
      return {
        name: rm,
        desc: Gm,
        fontStyle: null !== (km = om.customAttributes) && void 0 !== km && km.author ? "italic" : "normal"
      }
    }

    function Zm(mm, xm, Qm, am) {
      const Xm = ym(mm, Qm),
        Om = ym(mm, am);
      if (!Xm) return !1;
      const nm = xm[Xm.name].armourReduction,
        gm = xm[Om.name].armourReduction;
      if (gm === nm) {
        var Ym, cm, Km, em;
        const mm = null !== (Ym = null === (cm = Xm.attributes.customAttributes) || void 0 === cm ? void 0 : cm.enchantmentTier) && void 0 !== Ym ? Ym : "Tier 0",
          xm = null !== (Km = null === (em = Om.attributes.customAttributes) || void 0 === em ? void 0 : em.enchantmentTier) && void 0 !== Km ? Km : "Tier 0";
        return parseInt(mm.replace("Tier ", "")) >= parseInt(xm.replace("Tier ", ""))
      }
      return nm > gm
    }

    function km(mm) {
      let xm;
      if ("number" === typeof mm) {
        const Qm = document.querySelector(`[data-inven-idx="${mm}"]`);
        if (!Qm) return null;
        xm = Qm.getBoundingClientRect()
      } else xm = mm.getBoundingClientRect();
      return {
        x: xm.left + xm.width / 2,
        y: xm.top + xm.height / 2
      }
    }
  },
  39607: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Vm,
      c: () => Dm,
      e: () => um
    });
    var am = Qm(1523),
      Xm = Qm(54),
      Om = Qm(1733),
      nm = Qm(7663),
      gm = Qm(1577),
      Ym = Qm(3398),
      cm = Qm(1469),
      Km = Qm(5111),
      ym = Qm(2762),
      em = Qm(39611),
      Fm = Qm(1949),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        show: xm,
        onClose: Qm
      } = mm;
      const {
        t: Xm
      } = (0, cm.A)(), {
        requestedGameNameWithVariation: Om,
        lobbyName: em,
        shownLobbyName: Vm
      } = (0, ym.k)("connectedGame"), um = (0, Ym.b)(Om, em, !1);
      return (0, Km.e)() && (0, bm.jsx)(nm.e, {
        className: "InviteLinkBoxBackgroundScreen",
        show: xm,
        close: Qm,
        padShowsHud: !0,
        togglePointerLock: !1,
        globallyUniqueKey: "InviteLinkBox",
        doGameplayStartStopOnShow: !0,
        children: (0, bm.jsxs)(am.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "InviteLinkBox AnimFadeInScaleUp",
          children: [(0, bm.jsx)(gm.c, {
            children: Xm("worldSocial:title")
          }), (0, bm.jsxs)("div", {
            className: "InviteLinkBoxGame",
            children: [(0, bm.jsx)("div", {
              className: "SmallTextBold",
              children: null === um ? (0, bm.jsx)(Fm.c, {}) : um
            }), (0, bm.jsxs)("div", {
              className: "InviteLinkBoxLobby",
              children: [Xm("homePage:lobbyName"), ": ", Vm]
            })]
          }), (0, bm.jsx)(Dm, {})]
        })
      })
    }

    function Dm() {
      const {
        t: mm
      } = (0, cm.A)(), xm = um(!0);
      return (0, bm.jsx)(em.e, {
        kind: "link",
        text: xm,
        label: mm("settingsMenu:inviteLink"),
        clickId: "invite_link.copy_link"
      })
    }

    function um(mm) {
      const [xm, Qm] = (0, Xm.useState)(null);
      return (0, Xm.useEffect)((() => {
        if (!mm) return;
        let xm = !0;
        return (0, Om.D)().then((mm => {
          xm && Qm(mm)
        })).catch((mm => {
          console.error("Failed to get invite link:", mm)
        })), () => {
          xm = !1
        }
      }), [mm]), xm
    }
  },
  39611: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1469),
      gm = Qm(2196),
      Ym = Qm(16),
      cm = Qm(1969),
      Km = Qm(5124),
      ym = Qm(1934),
      em = Qm(1835),
      Fm = Qm(1523),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        kind: xm,
        text: Qm,
        label: Xm,
        clickId: Vm,
        pending: Dm = !1,
        extraButton: um
      } = mm;
      const {
        t: Pm
      } = (0, nm.A)(), {
        isTouchScreen: tm
      } = (0, Ym.s)(["isTouchScreen"]), [Jm] = (0, am.useState)(tm), [Am, Zm] = (0, Km.m)(), km = (0, am.useRef)(null), om = Jm && "link" === xm && (0, Km.i)(), Sm = mm => {
        null !== Qm && (0, Km.l)(Qm, {
          useShareSheet: mm,
          shareText: Pm("socialBar:worldLinkShareText"),
          onOutcome: mm => {
            if ((0, cm.reportAnalyticsClick)({
                id: Vm,
                value: "copied" === mm && "code" === xm ? "code" : mm
              }), "copied" === mm) Zm();
            else if ("failed" === mm) {
              var Qm;
              null === (Qm = km.current) || void 0 === Qm || Qm.focus(), gm.i.showMessage({
                translationKey: "partyBar:copyFailed"
              })
            }
          }
        })
      };
      return (0, bm.jsxs)("div", {
        className: Om()("InviteLinkRow", {
          InviteLinkRowShares: om
        }),
        children: ["code" === xm && (0, bm.jsx)("span", {
          className: "InviteLinkRowCodeLabel",
          children: Xm
        }), (0, bm.jsx)(Fm.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: km,
          className: "InviteLinkRowLink",
          readOnly: !0,
          value: null !== Qm && void 0 !== Qm ? Qm : "",
          "aria-label": Xm,
          onFocus: mm => {
            mm.currentTarget.select()
          }
        }), (0, bm.jsxs)(ym.f, {
          className: "InviteLinkRowCopy",
          disabled: Dm || null === Qm,
          onClick: () => {
            Sm(!1)
          },
          children: [(0, bm.jsx)(em.d, {
            name: Am ? "check" : "copy"
          }), " ", Pm(Am ? "general:copied" : "general:copy")]
        }), um, om && (0, bm.jsxs)(ym.f, {
          className: "InviteLinkRowShare",
          disabled: Dm || null === Qm,
          onClick: () => {
            Sm(!0)
          },
          children: [(0, bm.jsx)(em.d, {
            name: "up-from-bracket"
          }), " ", Pm("worldSocial:share")]
        })]
      })
    }
  },
  39549: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => um
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(63),
      gm = Qm(39557),
      Ym = Qm(39539),
      cm = Qm(11161),
      Km = Qm(6111),
      ym = Qm(5911),
      em = Qm(1391),
      Fm = Qm(39562),
      bm = Qm(1136),
      Vm = Qm(6119),
      Dm = Qm(1375);

    function um(mm) {
      let {
        tabs: xm,
        value: Qm,
        onChange: am,
        ariaLabel: um,
        reselectable: Pm,
        rowRef: tm,
        swipeable: Jm = !1,
        dropdown: Am = !1
      } = mm;
      const Zm = (0, Om.useRef)(null),
        km = null !== tm && void 0 !== tm ? tm : Zm,
        {
          tabs: om,
          body: Sm,
          pageTabs: Tm
        } = (0, Om.useContext)(Ym.l);
      (0, cm.e)(Sm, Jm && null !== om, (mm => {
        const Xm = xm.findIndex((mm => mm.value === Qm)),
          Om = xm[Xm + mm];
        void 0 !== Om && am(Om.value)
      }));
      const rm = (0, bm.k)(em.v),
        dm = xm.length > 1 && (rm || Am || Tm),
        sm = Tm && xm.length < 2;
      if ((0, Fm.c)(km, {
          attached: null !== om && !sm
        }), (0, Om.useLayoutEffect)((() => {
          const mm = km.current,
            xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".SegmentedToggleOptionSelected");
          mm && xm && (0, Vm.b)(mm, xm, "x")
        }), [Qm, om, km, dm]), null === om || sm) return null;
      const Gm = xm.map((mm => ({
        value: mm.value,
        label: (0, Dm.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": mm.value,
          children: [(0, Dm.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, Dm.jsx)(gm.b, {
              icon: mm.icon
            })
          }), (0, Dm.jsx)("span", {
            className: "MenuBarTabLabel",
            children: mm.label
          })]
        }),
        ariaLabel: mm.label
      })));
      return (0, nm.createPortal)((0, Dm.jsxs)("div", {
        ref: km,
        className: Xm()({
          MenuBarTabsDropdown: dm,
          MenuBarTabs: !dm
        }),
        children: [dm && (0, Dm.jsx)(Km.c, {
          options: Gm,
          value: Qm,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: mm => {
            am(mm.value)
          }
        }), !dm && (0, Dm.jsx)(ym.d, {
          options: Gm,
          value: Qm,
          padTabs: "2",
          ariaLabel: um,
          reselectable: Pm,
          onChange: am
        })]
      }), om)
    }
  },
  39542: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => bm,
      h: () => Vm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(39539),
      gm = Qm(39549),
      Ym = Qm(39568),
      cm = Qm(39570),
      Km = Qm(1391),
      ym = Qm(1136),
      em = Qm(6119),
      Fm = Qm(1375);
    const bm = (0, Om.forwardRef)((function(mm, xm) {
      let {
        className: Qm,
        bleed: am = !1,
        clearFoot: Om = !1,
        ...nm
      } = mm;
      return (0, Fm.jsx)("div", {
        ref: xm,
        className: Xm()("FullScreenMenu", {
          FullScreenMenuBleed: am,
          FullScreenMenuClearFoot: Om
        }, Qm),
        ...nm
      })
    }));

    function Vm(mm) {
      let {
        tabs: xm,
        value: Qm,
        onChange: am,
        ariaLabel: bm,
        reselectable: Vm = !1,
        swipeable: Dm = !1,
        tabsRef: um,
        tallTabs: Pm = !1,
        children: tm
      } = mm;
      const Jm = (0, ym.k)(Km.k),
        {
          pageTabs: Am
        } = (0, Om.useContext)(nm.l);
      (0, nm.m)(!Jm && !Am);
      const Zm = (0, Om.useRef)(null),
        km = (0, Om.useCallback)((mm => {
          Zm.current = mm, null === um || void 0 === um || um(mm)
        }), [um]);
      return (0, Om.useLayoutEffect)((() => {
        const mm = Zm.current,
          xm = null === mm || void 0 === mm ? void 0 : mm.querySelector(".ActiveMenuSideBarBodyTab");
        mm && xm && (0, em.b)(mm, xm, "y")
      }), [Qm, Jm]), (0, Fm.jsxs)("div", {
        className: Xm()("TabbedMenu", {
          TabbedMenuTabsInBar: Jm,
          TabbedMenuUnderBar: Am && !Jm
        }),
        children: [Jm && (0, Fm.jsx)(gm.d, {
          tabs: xm,
          value: Qm,
          onChange: am,
          ariaLabel: bm,
          reselectable: Vm,
          swipeable: Dm,
          dropdown: !0
        }), !Jm && (0, Fm.jsxs)("div", {
          className: "TabbedMenuSide",
          children: [!Am && (0, Fm.jsx)(Ym.i, {
            place: "tabs"
          }), (0, Fm.jsx)("div", {
            ref: km,
            className: "TabbedMenuTabs",
            children: (0, Fm.jsx)(cm.c, {
              items: xm.map((mm => ({
                id: mm.value,
                title: mm.label,
                icon: mm.icon,
                redDot: !1
              }))),
              selectedItemId: Qm,
              ariaLabel: bm,
              onClick: mm => {
                (mm !== Qm || Vm) && am(mm)
              },
              tall: Pm
            })
          })]
        }), (0, Fm.jsx)("div", {
          className: "TabbedMenuContent",
          "data-pad-tab-panel": !0,
          children: tm
        })]
      })
    }
  },
  39568: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      i: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(16),
      gm = Qm(13657),
      Ym = Qm(1351),
      cm = Qm(1363),
      Km = Qm(1361),
      ym = Qm(1469),
      em = Qm(1835),
      Fm = Qm(1934),
      bm = Qm(1375);

    function Vm(mm) {
      let {
        className: xm,
        labelClassName: Qm,
        quiet: am,
        titled: Xm,
        analyticsClick: Om
      } = mm;
      const {
        t: nm
      } = (0, ym.A)(), Ym = nm("settingsMenu:exitGame");
      return (0, bm.jsx)(Fm.T, {
        quiet: am,
        className: xm,
        analyticsClick: Om,
        title: Xm ? Ym : void 0,
        touchPressOn: "pointerup",
        onClick: () => {
          (0, gm.d)()
        },
        children: (0, bm.jsxs)("span", {
          className: Qm,
          children: [(0, bm.jsx)(em.d, {
            name: "right-from-bracket"
          }), (0, bm.jsx)("span", {
            className: "LeaveLobbyText",
            children: Ym
          })]
        })
      })
    }
    const Dm = (0, am.memo)((function(mm) {
      let {
        place: xm
      } = mm;
      const {
        gameState: Qm
      } = (0, nm.s)(["gameState"]), am = (0, Km.M)((0, cm.d)((0, Ym.m)()));
      return "inGame" !== Qm || "page" !== (null === am || void 0 === am ? void 0 : am.kind) ? null : (0, bm.jsx)(Vm, {
        quiet: !0,
        className: Om()("MenuPageLeave", {
          MenuPageLeaveInBar: "bar" === xm,
          MenuPageLeaveOnTabs: "tabs" === xm
        }),
        labelClassName: "MenuPageLeaveLabel",
        titled: "bar" === xm,
        analyticsClick: {
          id: "menu.leave_lobby",
          value: (0, Km.x)(am)
        }
      })
    }))
  },
  39970: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm,
      e: () => um,
      g: () => Ym,
      i: () => Km,
      k: () => em,
      n: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(1586),
      Om = Qm(16);
    let nm = !1;
    const gm = new Xm.e;

    function Ym() {
      const [mm, xm] = (0, am.useState)(nm);
      return (0, am.useEffect)((() => (xm(nm), gm.add(xm))), []), mm
    }
    const cm = 800;

    function Km(mm) {
      return tm(mm + cm)
    }
    const ym = 600;

    function em(mm) {
      return tm(mm + ym)
    }
    let Fm = 0,
      bm = 0;

    function Vm(mm) {
      (0, am.useEffect)((() => {
        if (mm) return Pm(Fm + 1, bm), () => {
          Pm(Fm - 1, bm)
        }
      }), [mm])
    }

    function Dm(mm) {
      (0, am.useEffect)((() => {
        if (mm) return Om.e.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          Om.e.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [mm])
    }

    function um(mm) {
      (0, am.useEffect)((() => {
        if (mm) return Pm(Fm, bm + 1), () => {
          Pm(Fm, bm - 1)
        }
      }), [mm])
    }

    function Pm(mm, xm) {
      Fm = mm, bm = xm, Om.e.set({
        isUiHiddenByPostMatch: mm > 0
      });
      const Qm = mm + xm > 0;
      Qm !== nm && (nm = Qm, gm.forEach((mm => {
        mm(Qm)
      })))
    }

    function tm(mm) {
      const [xm, Qm] = (0, am.useState)(null);
      return (0, am.useEffect)((() => {
        const xm = mm - performance.now();
        if (xm <= 0) return void Qm(mm);
        const am = window.setTimeout((() => {
          Qm(mm)
        }), xm);
        return () => {
          window.clearTimeout(am)
        }
      }), [mm]), xm === mm || performance.now() >= mm
    }
  },
  39699: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(2762),
      gm = Qm(1375);

    function Ym(mm) {
      const xm = Math.floor(mm / 3600),
        Qm = Math.floor(mm % 3600 / 60),
        am = Math.floor(mm % 60),
        Xm = `${Qm.toString().padStart(2,"0")}:${am.toString().padStart(2,"0")}`;
      return xm > 0 ? `${xm}:${Xm}` : Xm
    }
    const cm = (0, am.memo)((function(mm) {
      let {
        className: xm
      } = mm;
      const {
        recording: Qm,
        seconds: am
      } = (0, nm.k)("replayRecorder");
      return Qm ? (0, gm.jsxs)("div", {
        className: Om()("RecordingIndicator", xm),
        "data-camera-keeper": "",
        children: [(0, gm.jsx)("span", {
          className: "RecordingIndicatorDot"
        }), (0, gm.jsx)("span", {
          className: "RecordingIndicatorLabel",
          children: "REC"
        }), (0, gm.jsx)("span", {
          className: "RecordingIndicatorTime",
          children: Ym(am)
        })]
      }) : null
    }))
  },
  39965: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om,
      d: () => gm,
      g: () => nm
    });
    var am = Qm(1805),
      Xm = Qm(10867);
    const Om = "Failed to load recording";

    function nm(mm, xm, Qm) {
      var Om;
      console.error(xm), am.NotificationProvider.showAlertPopup({
        title: mm,
        subtitle: null !== (Om = (0, Xm.o)(xm)) && void 0 !== Om ? Om : Qm,
        confirmText: "OK"
      })
    }

    function gm(mm) {
      nm(Om, mm, Xm.d.cantOpen.text)
    }
  },
  39962: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm
    });
    var am = Qm(2762),
      Xm = Qm(7239),
      Om = Qm(7234);

    function nm() {
      const mm = (0, Om.j)(),
        xm = (0, am.h)("replay", (mm => null !== mm));
      return mm || xm
    }

    function gm() {
      const mm = nm(),
        xm = (0, Xm.g)(Om.g),
        Qm = (0, am.h)("connectedGame", (mm => mm.replay));
      return mm || xm || Qm
    }
  },
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  39931: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1375);
    const nm = 21,
      gm = 2 * Math.PI * nm;

    function Ym(mm) {
      let {
        tier: xm,
        state: Qm,
        progress: am,
        size: Ym = "large"
      } = mm;
      const cm = Xm()("SeasonPassTierNode", {
        SeasonPassTierNodeSmall: "small" === Ym,
        SeasonPassTierNodeLarge: "large" === Ym,
        SeasonPassTierNodeReached: "reached" === Qm,
        SeasonPassTierNodeEarning: "earning" === Qm
      });
      if ("earning" !== Qm || "large" === Ym) return (0, Om.jsx)("span", {
        className: cm,
        children: (0, Om.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: xm
        })
      });
      const Km = Math.max(0, Math.min(1, am));
      return (0, Om.jsxs)("span", {
        className: cm,
        role: "progressbar",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Math.round(100 * Km),
        children: [(0, Om.jsxs)("svg", {
          className: "SeasonPassTierNodeRing",
          viewBox: "0 0 56 56",
          "aria-hidden": "true",
          children: [(0, Om.jsx)("circle", {
            className: "SeasonPassTierNodeRingEdge",
            cx: "28",
            cy: "28",
            r: "26"
          }), (0, Om.jsx)("circle", {
            className: "SeasonPassTierNodeRingTrack",
            cx: "28",
            cy: "28",
            r: nm
          }), (0, Om.jsx)("circle", {
            className: "SeasonPassTierNodeRingFill",
            cx: "28",
            cy: "28",
            r: nm,
            strokeDasharray: `${Km*gm} ${gm}`,
            transform: "rotate(-90 28 28)"
          }), (0, Om.jsx)("circle", {
            className: "SeasonPassTierNodeRingCore",
            cx: "28",
            cy: "28",
            r: "16"
          })]
        }), (0, Om.jsx)("span", {
          className: "SeasonPassTierNodeNumber",
          children: xm
        })]
      })
    }
  },
  8744: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(8710),
      gm = Qm(1949),
      Ym = Qm(1469),
      cm = Qm(6807),
      Km = Qm(6967),
      ym = Qm(1835),
      em = Qm(6811),
      Fm = Qm(8750),
      bm = Qm(8767),
      Vm = Qm(1375);

    function Dm(mm) {
      let {
        folderName: xm,
        onTexturePackUpdated: Xm,
        disabled: Dm = !1,
        maxFileSizeMb: um,
        packOwner: Pm
      } = mm;
      const {
        t: tm
      } = (0, Ym.A)(), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)([]), Tm = (0, am.useRef)(null);
      async function rm(mm) {
        Am(!0), Sm([]), Tm.current = null;
        try {
          const {
            texturePackJson: xm,
            warnings: am
          } = await (0, cm.o)(mm);
          if ("customGame" === Pm && (0, Km.l)(xm)) return void km(tm(Km.c));
          if (void 0 !== um) {
            const mm = JSON.stringify(xm).length / 1048576;
            if (mm > um) return void km(tm("customTexturePack:packTooBig", {
              size: mm.toFixed(1),
              max: um
            }))
          }
          km(null);
          const Om = am.map((mm => {
            let {
              translationKey: xm,
              params: Qm
            } = mm;
            return (0, Fm.i)(tm, xm, Qm)
          }));
          Sm(Om), Xm(xm), Tm.current = xm,
            function(mm, xm) {
              const am = mm.modelOverrides;
              am && Qm.e(303).then((() => Qm(39997))).then((Qm => {
                let {
                  packDisplayName: Xm,
                  refusedPackModels: Om,
                  packModelSummary: nm
                } = Qm;
                const gm = Xm(mm.metaData),
                  Ym = nm(gm, Om(gm, am, !1));
                Ym && xm(Ym)
              })).catch((mm => {
                console.error("Checking the texture pack's models failed:", mm)
              }))
            }(xm, (mm => {
              Tm.current === xm && Sm([...Om, mm])
            }))
        } catch (xm) {
          if (xm instanceof em.c) {
            const mm = "customTexturePack:invalidPack" !== xm.translationKey || (0, bm.f)() ? xm.translationKey : "customTexturePack:invalidPackZip";
            km((0, Fm.i)(tm, mm, xm.params))
          } else console.error("Couldn't read the texture pack", xm), km(tm("customTexturePack:errorTitle"))
        } finally {
          Am(!1)
        }
      }
      const {
        getRootProps: dm,
        getInputProps: sm,
        isDragActive: Gm,
        open: fm
      } = (0, nm.c)({
        onDrop: rm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Dm
      });
      return (0, Vm.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Vm.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [tm("settingsMenu:customTextureWarning"), ".", (0, Vm.jsx)("br", {}), tm("settingsMenu:viewDocumentation"), ":", " ", (0, Vm.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Zm && (0, Vm.jsxs)("div", {
          className: "CustomTextureError",
          children: [tm("general:error"), ": ", Zm]
        }), om.length > 0 && (0, Vm.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Vm.jsx)("div", {
            children: tm("customTexturePack:loadedWithSkips")
          }), om.map((mm => (0, Vm.jsx)("div", {
            children: mm
          }, mm)))]
        }), (0, Vm.jsxs)("div", {
          ...dm({
            className: Om()("CustomTextureFolderUpload", {
              ActiveDrag: Gm,
              Disabled: Dm
            })
          }),
          children: [(0, Vm.jsx)("input", {
            ...sm({
              webkitdirectory: "true"
            })
          }), Jm && (0, Vm.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Vm.jsx)(gm.c, {})
          }), !Jm && !Gm && xm && (0, Vm.jsxs)(Vm.Fragment, {
            children: [(0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Vm.jsx)(ym.d, {
                name: "folder-image"
              })
            }), (0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: xm
            })]
          }), !Jm && (Gm || !xm) && (0, Vm.jsxs)(Vm.Fragment, {
            children: [(0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Vm.jsx)(ym.d, {
                name: "up-from-bracket"
              })
            }), (0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: tm((0, bm.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Jm && (0, Vm.jsx)(bm.c, {
            disabled: Dm,
            openFolderPicker: fm,
            onFiles: mm => {
              rm(mm)
            }
          })]
        })]
      })
    }
  },
  8767: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1934),
      Om = Qm(1469),
      nm = Qm(89),
      gm = Qm(6744),
      Ym = Qm(1375);

    function cm() {
      return !(0, nm.isMobile)()
    }

    function Km(mm) {
      let {
        disabled: xm,
        openFolderPicker: Qm,
        onFiles: nm
      } = mm;
      const {
        t: Km
      } = (0, Om.A)(), ym = (0, am.useRef)(null);
      return (0, Ym.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ym.jsx)("input", {
          ref: ym,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const xm = Array.from(mm.target.files);
            mm.target.value = "", nm(xm)
          }
        }), cm() && (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: Qm,
          children: Km("general:chooseFolder")
        }), (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: () => {
            (0, gm.i)(ym.current)
          },
          children: Km("general:chooseZip")
        })]
      })
    }
  },
  8736: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      f: () => Dm
    });
    var am = Qm(6807),
      Xm = Qm(3154),
      Om = Qm(54),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(1523),
      cm = Qm(1949),
      Km = Qm(6803),
      ym = Qm(1805),
      em = Qm(8744),
      Fm = Qm(8774),
      bm = Qm(1375);

    function Vm() {
      var mm;
      const [, xm] = (0, Om.useReducer)((mm => mm + 1), 0);

      function Qm(mm) {
        Km.b.setFromJson(mm, "player");
        const Qm = Km.b.saveTexturePack(),
          am = Km.b.toJson();
        Qm.then((mm => {
          mm && (0, Fm.b)(am)
        })), xm()
      }
      async function nm(mm) {
        if (Km.b.getId() !== mm.metaData.id) {
          if (Km.b.getId() === Xm.r.CUSTOM && Km.b.getFromFolderName()) {
            const mm = ym.NotificationProvider.showPromptPopup({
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
          Qm(mm)
        }
      }
      const gm = am.e,
        Ym = [gm, ...Object.values(Xm.r).filter((mm => mm !== gm))];
      return (0, bm.jsx)(bm.Fragment, {
        children: (0, bm.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, bm.jsx)("div", {
            className: "TexturePackList",
            children: Ym.map((mm => (0, bm.jsx)(Dm, {
              id: mm,
              isSelected: mm === Km.b.getId(),
              setSelected: nm
            }, mm)))
          }), Km.b.getId() === Xm.r.CUSTOM && (0, bm.jsx)(em.c, {
            folderName: null !== (mm = Km.b.getFromFolderName()) && void 0 !== mm ? mm : null,
            onTexturePackUpdated: function(mm) {
              Qm(mm)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Dm(mm) {
      let {
        id: xm,
        isSelected: Qm,
        setSelected: nm,
        disabled: Km = !1
      } = mm;
      const [ym, em] = (0, Om.useState)(!0), [Fm, Vm] = (0, Om.useState)(""), [Dm, um] = (0, Om.useState)(""), [Pm, tm] = (0, Om.useState)(""), Jm = (0, Om.useRef)({});
      return (0, Om.useEffect)((() => {
        (0, am.n)(xm).then((mm => {
          var xm;
          mm && (Jm.current = mm, em(!1), Vm(Jm.current.metaData.name), um(Jm.current.metaData.author), tm(null !== (xm = Jm.current.metaData.previewImage) && void 0 !== xm ? xm : ""))
        })).catch((mm => {
          console.warn(`Failed to fetch texture pack ${xm}`, mm)
        }))
      }), [xm]), (0, bm.jsxs)(Ym.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Km || void 0,
        className: gm()("TexturePack", {
          Selected: Qm,
          Custom: xm === Xm.r.CUSTOM,
          Disabled: Km
        }),
        onClick: () => {
          ym || Km || nm(Jm.current)
        },
        children: [(0, bm.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Pm ? `url(${Pm})` : void 0
          }
        }), ym && (0, bm.jsx)("div", {
          className: "TexturePackName",
          children: (0, bm.jsx)(cm.c, {})
        }), !ym && Fm && (0, bm.jsx)("div", {
          className: "TexturePackName",
          children: Fm
        }), !ym && Dm && (0, bm.jsx)("div", {
          className: "TexturePackAuthor",
          children: Dm
        })]
      })
    }
  },
  8750: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm,
      i: () => Om
    });
    var am = Qm(8753);
    const Xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Om(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const am = {};
      for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
      return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
    }

    function nm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function gm(mm) {
      const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
      if (0 === xm.size) return [];
      const Qm = Km([...xm.values()]);
      return 0 === Qm[0].length ? [] : Qm
    }

    function Ym(mm) {
      return Xm.map((xm => xm(mm)))
    }
    const cm = Xm.map((mm => new Set(am.f.map(mm)).size));

    function Km(mm) {
      const xm = Xm.map((xm => new Set(mm.map(xm)))),
        Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
        am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
      if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
      let Om = null;
      for (let nm = 0; nm < Xm.length; nm++) {
        if (1 === xm[nm].size) continue;
        const Qm = ym(mm, Xm[nm]).flatMap(Km);
        (null === Om || Qm.length < Om.length) && (Om = Qm)
      }
      return Om
    }

    function ym(mm, xm) {
      const Qm = new Map;
      for (const Xm of mm) {
        var am;
        const mm = xm(Xm);
        Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
      }
      return [...Qm.values()]
    }
  },
  39728: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(7666),
      Xm = Qm(7656);

    function Om(mm) {
      let {
        children: xm,
        showing: Qm,
        globallyUniqueKey: Om,
        alwaysMountChildren: nm = !1,
        doGameplayStartStopOnShow: gm = !0,
        keepsMovement: Ym = !1
      } = mm;
      return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
    }
  },
  39570: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(2969),
      gm = Qm(1934),
      Ym = Qm(39557),
      cm = Qm(1375);

    function Km(mm) {
      let {
        items: xm,
        link: Qm,
        onClick: am,
        selectedItemId: Km,
        padStartsOnTab: ym = !0,
        ariaLabel: em,
        tall: Fm = !1
      } = mm;
      return (0, cm.jsxs)("div", {
        className: Xm()("MenuSideBarBody", {
          MenuSideBarBodyTall: Fm
        }),
        "data-pad-tabs": "2",
        children: [(0, cm.jsx)("div", {
          className: "MenuSideBarTabs",
          role: "group",
          "aria-label": em,
          children: xm.map((mm => (0, cm.jsxs)("button", {
            type: "button",
            "data-pad-tab": !0,
            "data-menu-tab": mm.id,
            "data-pad-selected": Km === mm.id ? "true" : void 0,
            "data-pad-default-focus": ym && Km === mm.id || void 0,
            "aria-pressed": Km === mm.id,
            className: Xm()("MenuSideBarBodyTab", {
              ActiveMenuSideBarBodyTab: Km === mm.id
            }),
            onMouseDown: gm.hb,
            onClick: () => {
              am(mm.id)
            },
            children: [void 0 !== mm.icon && (0, cm.jsx)("div", {
              className: "MenuSideBarBodyTabIcon",
              children: (0, cm.jsx)(Ym.b, {
                icon: mm.icon
              })
            }), (0, cm.jsx)("div", {
              className: "MenuSideBarBodyTabTitle",
              children: mm.title
            }), mm.redDot && (0, cm.jsx)(nm.c, {
              top: "-0.2rem",
              right: "-1rem"
            })]
          }, mm.id)))
        }), Qm && (0, cm.jsxs)("div", {
          ...(0, gm.ib)(),
          "data-pad-destructive": !0,
          className: "MenuSideBarBodyTab MenuSideBarLink",
          onClick: Qm.onClick,
          children: [(0, cm.jsx)("div", {
            className: "MenuSideBarBodyTabIcon",
            children: (0, cm.jsx)(Om.d, {
              name: Qm.faIcon
            })
          }), (0, cm.jsx)("div", {
            children: Qm.title
          }), (0, cm.jsx)(Om.d, {
            name: "arrow-right",
            className: "MenuSideBarLinkArrow"
          })]
        })]
      })
    }
  },
  39822: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    var am = Qm(127),
      Xm = Qm(2762),
      Om = Qm(5067),
      nm = Qm(3398);

    function gm() {
      const {
        requestedGameNameWithVariation: mm,
        gameNameWithVariation: xm,
        lobbyName: Qm
      } = (0, Xm.k)("connectedGame"), gm = (0, nm.b)(mm, Qm, !1), Ym = (0, Om.j)("customVariationTitle") || (0, am.l)(xm || mm || "");
      return null !== gm && Ym ? `${gm} ${Ym}` : gm
    }
  },
  39947: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm
    });
    var am = Qm(54),
      Xm = Qm(16),
      Om = Qm(1920);

    function nm(mm) {
      const [xm, Qm] = (0, am.useState)((() => Xm.e.get("clientEscMenuOptions")[mm]));
      return (0, Om.d)("appManagerUpdated|clientEscMenuOptions", (xm => {
        Qm(xm[mm])
      })), xm
    }
  },
  11022: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(54),
      Xm = Qm(32);

    function Om(mm, xm) {
      var Qm;
      const [Om, nm] = (0, am.useState)(null !== (Qm = Xm.f.getItem(mm)) && void 0 !== Qm ? Qm : xm);
      return [Om, xm => {
        Xm.f.setItem(mm, xm), nm(xm)
      }]
    }
  },
  39827: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm
    });
    var am = Qm(54),
      Xm = Qm(922);
    const Om = 2e3,
      nm = 1e3;

    function gm(mm) {
      let {
        idleOnly: xm = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const [Qm, gm] = (0, am.useState)(mm);
      return mm && !Qm && gm(!0), (0, am.useEffect)((() => {
        if (Qm) return;
        if (xm) return (0, Xm.c)() ? (0, Xm.d)((() => {
          gm(!0)
        })) : void 0;
        let mm = !0;
        const am = () => {
            mm && (mm = !1, gm(!0))
          },
          Ym = "function" === typeof window.requestIdleCallback,
          cm = Ym ? window.requestIdleCallback(am, {
            timeout: Om
          }) : void 0,
          Km = setTimeout(am, Ym ? Om : nm);
        return () => {
          mm = !1, clearTimeout(Km), void 0 !== cm && window.cancelIdleCallback(cm)
        }
      }), [Qm, xm]), Qm
    }
  },
  39955: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(54);

    function Xm(mm, xm) {
      (0, am.useLayoutEffect)((() => {
        if (!xm) return;
        const Qm = document.documentElement.classList;
        return Qm.add(mm), () => {
          Qm.remove(mm)
        }
      }), [mm, xm])
    }
  },
  39562: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(54);

    function Xm(mm) {
      let {
        attached: xm = !0,
        onWheel: Qm
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm, (0, am.useEffect)((() => {
        if (!xm) return;
        const Qm = mm.current;

        function am(mm) {
          var xm;
          null === (xm = Xm.current) || void 0 === xm || xm.call(Xm), Math.abs(mm.deltaY) <= Math.abs(mm.deltaX) || Qm.scrollWidth <= Qm.clientWidth || (mm.preventDefault(), Qm.scrollLeft += mm.deltaY)
        }
        return Qm.addEventListener("wheel", am, {
          passive: !1
        }), () => {
          Qm.removeEventListener("wheel", am)
        }
      }), [mm, xm])
    }
  },
  39790: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => ym
    });
    var am = Qm(13551),
      Xm = Qm(23),
      Om = Qm(1920),
      nm = Qm(39763),
      gm = Qm(39779);
    const Ym = "bedwarsShopKey";
    let cm = null;

    function Km(mm, xm) {
      const Qm = (0, gm.G)(mm, (mm => (0, nm.g)(xm, mm, (0, am.e)(mm, null))));
      JSON.stringify(Qm) !== JSON.stringify(cm) && (cm = Qm, Xm.k.LK(Ym, Qm, !0))
    }

    function ym() {
      return (0, Om.h)(Ym, cm)
    }
  },
  39779: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => um,
      G: () => Gm,
      J: () => om,
      M: () => km,
      P: () => Am,
      Q: () => tm,
      b: () => Dm,
      d: () => Ym,
      h: () => em,
      k: () => Sm,
      n: () => Fm,
      p: () => Zm,
      s: () => ym,
      v: () => cm,
      w: () => Km,
      z: () => rm
    });
    var am = Qm(39788),
      Xm = Qm(39763),
      Om = Qm(1391);
    const nm = {
        columns: 6,
        maxRows: 3,
        minTileWidth: 64,
        fullTiles: !1
      },
      gm = {
        columns: 4,
        maxRows: 4,
        minTileWidth: 64,
        fullTiles: !1
      };

    function Ym(mm, xm) {
      return (0, Om.v)(mm, xm) ? "upright" : (0, Om.o)(mm, xm) ? "phone" : "wide"
    }

    function cm(mm) {
      return null === mm || "recycle" === mm
    }

    function Km(mm) {
      return "done" === mm || "lost" === mm
    }

    function ym(mm) {
      return Object.keys(mm).some((xm => !!mm[xm].bedwars))
    }

    function em(mm) {
      const xm = [],
        Qm = [];
      for (const am of (0, Xm.q)(mm)) {
        const Xm = mm[am].bedwars;
        Xm ? xm.push({
          categoryKey: am,
          tab: Xm.tab
        }) : Qm.push({
          categoryKey: am,
          tab: null
        })
      }
      return [...xm, ...Qm]
    }

    function Fm(mm) {
      return em(mm).map((mm => {
        let {
          categoryKey: xm
        } = mm;
        return xm
      }))
    }

    function bm(mm, xm) {
      var Qm, am;
      return null !== (Qm = null === (am = em(mm).find((mm => {
        let {
          tab: Qm
        } = mm;
        return xm(Qm)
      }))) || void 0 === am ? void 0 : am.categoryKey) && void 0 !== Qm ? Qm : null
    }

    function Vm(mm) {
      for (const Qm in mm) {
        var xm;
        const am = null === (xm = mm[Qm].bedwars) || void 0 === xm ? void 0 : xm.grid;
        if (am) return am
      }
      return null
    }

    function Dm(mm, xm) {
      const Qm = Vm(mm);
      return Qm ? "upright" === xm ? {
        ...gm,
        columns: Qm.uprightColumns,
        fullTiles: !0
      } : "phone" === xm ? {
        columns: Qm.columns,
        maxRows: 2,
        minTileWidth: 60,
        fullTiles: !0
      } : {
        ...nm,
        columns: Qm.columns
      } : "upright" === xm ? gm : nm
    }

    function um(mm, xm) {
      return Vm(mm) ? xm.maxRows : Math.min(xm.maxRows, function(mm, xm) {
        let {
          columns: Qm
        } = xm, am = 1;
        for (const {
            categoryKey: Xm,
            tab: Om
          }
          of em(mm)) cm(Om) || (am = Math.max(am, Jm(mm[Xm].items, Qm)));
        return am
      }(mm, xm))
    }

    function Pm(mm, xm, Qm) {
      const am = new Map;
      for (const {
          categoryKey: Xm,
          tab: Om
        }
        of em(mm)) {
        if (cm(Om)) continue;
        const nm = mm[Xm].items,
          gm = Math.max(1, Jm(nm, xm.columns, Am(mm, Xm, Qm))),
          Ym = Zm(nm) ? gm : 0;
        am.set(`${gm}:${Ym}`, {
          rows: gm,
          chipRows: Ym
        })
      }
      return [...am.values()]
    }

    function tm(mm, xm, Qm) {
      return `max(${[{rows:um(mm,xm),chipRows:0},...Pm(mm,xm,Qm)].map((mm=>{let{rows:xm,chipRows:Qm}=mm;return`
      $ {
        xm
      }*
      var (--bwTileH) + $ {
        Qm
      }*
      var (--bwChipH) + $ {
        xm - 1
      }*
      var (--bwGap)`})).join(", ")})`
    }

    function Jm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const am = null !== Qm && void 0 !== Qm ? Qm : Math.ceil(om(mm).length / xm);
      return Sm(mm).length > 0 ? am + 1 : am
    }

    function Am(mm, xm, Qm) {
      var am;
      const Xm = Vm(mm);
      return "upright" === Qm && Xm && null !== (am = mm[xm].bedwars) && void 0 !== am && am.transposeUpright ? Xm.columns : null
    }

    function Zm(mm) {
      return Object.values(mm).some((mm => {
        var xm;
        return void 0 !== (null === (xm = mm.bedwars) || void 0 === xm ? void 0 : xm.chipIn)
      }))
    }

    function km(mm, xm) {
      const Qm = mm.bedwars;
      return null !== Qm && void 0 !== Qm && Qm.lost ? "lost" : !1 === mm.canBuy || null !== Qm && void 0 !== Qm && Qm.tiers && Qm.tiers.owned >= Qm.tiers.total ? "done" : xm ? "buy" : "short"
    }

    function om(mm) {
      return (0, Xm.q)(mm).filter((xm => {
        var Qm;
        return !(null !== (Qm = mm[xm].bedwars) && void 0 !== Qm && Qm.board)
      }))
    }

    function Sm(mm) {
      const xm = [];
      for (const Xm of am.e)
        for (const am in mm) {
          var Qm;
          (null === (Qm = mm[am].bedwars) || void 0 === Qm ? void 0 : Qm.board) === Xm && xm.push({
            stat: Xm,
            itemKey: am
          })
        }
      return xm
    }
    const Tm = ["quickBuy", "luckyBlocks"];

    function rm(mm) {
      return null !== mm && Tm.includes(mm)
    }

    function dm(mm) {
      var xm;
      return null !== (xm = bm(mm, rm)) && void 0 !== xm ? xm : bm(mm, (mm => "upgrades" === mm))
    }

    function sm(mm, xm) {
      const Qm = bm(mm, rm);
      return null !== Qm && Object.values(mm[Qm].items).some(xm)
    }

    function Gm(mm, xm) {
      return ym(mm) ? {
        opens: dm(mm),
        goldDot: sm(mm, xm)
      } : null
    }
  },
  39677: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => um
    });
    Qm(39685);
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(39670);

    function gm(mm, xm) {
      return Math.max(1, Math.round(mm * xm))
    }

    function Ym(mm, xm) {
      const Qm = xm * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        am = function(mm, xm) {
          if (mm.lines) return gm(mm.lineThickness, xm) % 2;
          if (mm.dot) return gm(mm.dotSize, xm) % 2;
          return cm(mm, xm) % 2
        }(mm, xm),
        Xm = Km(mm.lineThickness * Qm, am),
        Om = gm(mm.lineLength, Qm),
        nm = Math.round(mm.gap * Qm),
        Ym = mm.outline > 0 ? gm(mm.outline, Qm) : 0,
        em = [];
      if (mm.lines && (em.push({
          x: Xm + nm,
          y: 0,
          w: Om,
          h: Xm,
          arm: "right"
        }), em.push({
          x: -nm - Om,
          y: 0,
          w: Om,
          h: Xm,
          arm: "left"
        }), em.push({
          x: 0,
          y: Xm + nm,
          w: Xm,
          h: Om,
          arm: "down"
        }), mm.tStyle || em.push({
          x: 0,
          y: -nm - Om,
          w: Xm,
          h: Om,
          arm: "up"
        }), 0 === nm && em.push({
          x: 0,
          y: 0,
          w: Xm,
          h: Xm
        })), mm.dot) {
        const xm = Km(mm.dotSize * Qm, am),
          Om = mm.lines && 0 === nm && mm.dotSize > mm.lineThickness ? Math.max(xm, Xm + 2) : xm,
          gm = (Xm - Om) / 2;
        em.push({
          x: gm,
          y: gm,
          w: Om,
          h: Om
        })
      }
      const Fm = em.map((mm => ({
        ...mm,
        x: mm.x - Ym,
        y: mm.y - Ym,
        w: mm.w + 2 * Ym,
        h: mm.h + 2 * Ym
      })));
      let bm = null,
        Vm = null;
      if (mm.circle) {
        const xm = gm(mm.circleThickness, Qm),
          Om = function(mm, xm) {
            return mm + (mm % 2 === xm ? 0 : 1)
          }(cm(mm, Qm), am),
          nm = (Xm - Om) / 2;
        bm = ym(nm, Om, xm), Ym > 0 && (Vm = ym(nm - Ym, Om + 2 * Ym, xm + 2 * Ym))
      }
      return {
        cell: Xm,
        fills: em,
        outlines: Ym > 0 ? Fm : [],
        ring: bm,
        ringOutline: Vm
      }
    }

    function cm(mm, xm) {
      return Math.round(mm.circleRadius * xm * 2 + gm(mm.circleThickness, xm))
    }

    function Km(mm, xm) {
      return Math.max(2 - xm, 2 * Math.round((mm - xm) / 2) + xm)
    }

    function ym(mm, xm, Qm) {
      const am = 2 * Qm >= xm - 1;
      return {
        x: mm,
        y: mm,
        size: xm,
        border: Math.min(Qm, Math.floor(xm / 2)),
        filled: am
      }
    }
    var em = Qm(1375);
    const Fm = 1.4,
      bm = .999,
      Vm = .001;

    function Dm(mm) {
      return String(mm ? bm : Vm)
    }

    function um(mm) {
      return "classic" === mm.settings.style ? (0, em.jsx)(Jm, {
        ...mm
      }) : (0, em.jsx)(rm, {
        ...mm
      })
    }
    const Pm = .125;

    function tm(mm, xm) {
      const Qm = {};
      if (mm.color !== nm.g.color && (Qm.color = (0, nm.k)(mm.color)), mm.opacity !== nm.g.opacity && (Qm.opacity = mm.opacity / 100), mm.outline !== nm.g.outline || mm.outlineColor !== nm.g.outlineColor) {
        const xm = mm.outline,
          am = (0, nm.k)(mm.outlineColor);
        Qm.textShadow = xm > 0 ? `-${xm}px 0 ${am}, 0 ${xm}px ${am}, ${xm}px 0 ${am}, 0 -${xm}px ${am}` : "none"
      }
      if (mm.size !== nm.g.size) {
        const am = mm.size / 100;
        Qm.fontSize = xm ? `calc(max(1.3rem, 18px) * ${am})` : `calc(1.3rem * ${am})`, Qm.marginTop = `-${Pm}em`, Qm.transformOrigin = `50% calc(50% + ${Pm}em)`
      }
      return Qm
    }

    function Jm(mm) {
      let {
        settings: xm,
        touch: Qm,
        inPreview: am,
        inEditor: nm,
        pressed: gm = !1,
        pressRef: Ym
      } = mm;
      const cm = (0, Om.useRef)(null),
        Km = (0, Om.useRef)(null),
        ym = void 0 !== Ym && xm.growOnClick;
      (0, Om.useLayoutEffect)((() => {
        if (Ym && ym) return Ym.current = mm => {
          cm.current && Km.current && (cm.current.style.opacity = Dm(!mm), Km.current.style.opacity = Dm(mm))
        }, () => {
          Ym.current = null
        }
      }), [Ym, ym]);
      const bm = mm => (0, em.jsx)("div", {
        className: Xm()("Crosshair", {
          Touch: Qm,
          CrosshairInPreview: am,
          CrosshairInEditor: nm || am
        }),
        style: {
          transform: mm ? `scale(${Fm})` : "scale(1)",
          ...tm(xm, Qm)
        },
        children: "+"
      });
      return ym ? (0, em.jsxs)(em.Fragment, {
        children: [(0, em.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: cm,
          style: {
            opacity: Dm(!gm)
          },
          children: bm(!1)
        }), (0, em.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Km,
          style: {
            opacity: Dm(gm)
          },
          children: bm(!0)
        })]
      }) : bm(gm && xm.growOnClick)
    }

    function Am(mm, xm) {
      return mm / xm + "px"
    }

    function Zm(mm, xm, Qm, am) {
      return {
        ...Sm(mm, xm, Qm),
        width: Am(mm.w, Qm),
        height: Am(mm.h, Qm),
        background: am
      }
    }

    function km(mm, xm, Qm) {
      return {
        left: Am(mm.x, xm),
        top: Am(mm.y, xm),
        width: Am(mm.size, xm),
        height: Am(mm.size, xm),
        borderWidth: Am(mm.border, xm),
        borderColor: Qm,
        background: mm.filled ? Qm : void 0
      }
    }
    const om = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Sm(mm, xm, Qm) {
      const [am, Xm] = mm.arm ? om[mm.arm] : [0, 0], Om = Math.round(xm * Qm);
      return {
        left: Am(mm.x + am * Om, Qm),
        top: Am(mm.y + Xm * Om, Qm)
      }
    }

    function Tm(mm) {
      return mm.arm ? {
        "data-arm": mm.arm,
        "data-x": mm.x,
        "data-y": mm.y
      } : {}
    }

    function rm(mm) {
      let {
        settings: xm,
        inPreview: Qm,
        inEditor: am,
        pressed: gm = !1,
        spread: cm,
        spreadRef: Km
      } = mm;
      const ym = (0, Om.useRef)(null),
        {
          box: bm,
          dpr: Vm
        } = function(mm) {
          const [xm, Qm] = (0, Om.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Om.useLayoutEffect)((() => {
            const xm = mm.current;
            if (!xm) return;
            const am = () => {
              const mm = xm.getBoundingClientRect(),
                am = window.devicePixelRatio || 1;
              Qm((xm => xm.dpr === am && xm.box.left === mm.left && xm.box.top === mm.top && xm.box.width === mm.width && xm.box.height === mm.height ? xm : {
                box: {
                  left: mm.left,
                  top: mm.top,
                  width: mm.width,
                  height: mm.height
                },
                dpr: am
              }))
            };
            am();
            const Xm = new ResizeObserver(am);
            return Xm.observe(xm), window.addEventListener("resize", am), window.addEventListener("scroll", am, !0), () => {
              Xm.disconnect(), window.removeEventListener("resize", am), window.removeEventListener("scroll", am, !0)
            }
          }), [mm]), xm
        }(ym),
        Dm = (0, Om.useRef)(Vm);
      Dm.current = Vm;
      const um = Ym(xm, Vm, gm && xm.growOnClick ? Fm : 1),
        Pm = function(mm, xm, Qm) {
          const am = Math.round((mm.left + mm.width / 2) * Qm - xm / 2),
            Xm = Math.round((mm.top + mm.height / 2) * Qm - xm / 2);
          return {
            x: am / Qm - mm.left,
            y: Xm / Qm - mm.top
          }
        }(bm, um.cell, Vm),
        tm = (0, nm.k)(xm.color),
        Jm = (0, nm.k)(xm.outlineColor),
        Am = (0, Om.useRef)(0);
      (0, Om.useLayoutEffect)((() => {
        if (Km) return Km.current = mm => {
          var xm;
          Am.current = mm, null === (xm = ym.current) || void 0 === xm || xm.querySelectorAll("[data-arm]").forEach((xm => {
            Object.assign(xm.style, Sm(function(mm) {
              return {
                x: Number(mm.dataset.x),
                y: Number(mm.dataset.y),
                arm: mm.dataset.arm
              }
            }(xm), mm, Dm.current))
          }))
        }, () => {
          Km.current = null
        }
      }), [Km]);
      const om = null !== cm && void 0 !== cm ? cm : Am.current;
      return (0, em.jsx)("div", {
        ref: ym,
        className: Xm()("CrosshairShapes", {
          CrosshairInPreview: Qm,
          CrosshairInEditor: am || Qm,
          CrosshairSpreads: void 0 !== Km
        }),
        children: (0, em.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Pm.x,
            top: Pm.y,
            opacity: xm.opacity / 100
          },
          children: (0, em.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [um.ringOutline && (0, em.jsx)("div", {
              className: "CrosshairRing",
              style: km(um.ringOutline, Vm, Jm)
            }), um.outlines.map(((mm, xm) => (0, em.jsx)("div", {
              className: "CrosshairPart",
              ...Tm(mm),
              style: Zm(mm, om, Vm, Jm)
            }, `o${xm}`))), um.ring && (0, em.jsx)("div", {
              className: "CrosshairRing",
              style: km(um.ring, Vm, tm)
            }), um.fills.map(((mm, xm) => (0, em.jsx)("div", {
              className: "CrosshairPart",
              ...Tm(mm),
              style: Zm(mm, om, Vm, tm)
            }, `f${xm}`)))]
          })
        })
      })
    }
  },
  39687: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      g: () => Dm,
      h: () => Vm
    });
    var am = Qm(39670);
    const Xm = "XH1-",
      Om = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      nm = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      gm = ["color", "outlineColor"],
      Ym = 1 + 3 * gm.length + nm.length + 1,
      cm = Math.ceil(8 * Ym / Math.log2(62)),
      Km = Xm.length + cm;

    function ym(mm) {
      let xm = 90;
      for (const Qm of mm) xm = 31 * xm + Qm & 255;
      return xm
    }
    const em = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Fm = BigInt(em.length);

    function bm(mm, xm) {
      let Qm = 0n;
      for (const Xm of mm) {
        const mm = em.indexOf(Xm);
        if (mm < 0) return null;
        Qm = Qm * Fm + BigInt(mm)
      }
      if (Qm >> BigInt(8 * xm) !== 0n) return null;
      const am = [];
      for (let Xm = 0; Xm < xm; Xm++) am.unshift(Number(0xffn & Qm)), Qm >>= 8n;
      return am
    }

    function Vm(mm) {
      let xm = "shapes" === mm.style ? 1 : 0;
      Om.forEach(((Qm, am) => {
        mm[Qm] && (xm |= 1 << am + 1)
      }));
      const Qm = [xm];
      for (const Xm of gm) {
        const xm = (0, am.h)(Xm, mm[Xm]);
        Qm.push(xm >> 16 & 255, xm >> 8 & 255, 255 & xm)
      }
      for (const Xm of nm) {
        const {
          min: xm,
          step: Om
        } = am.c[Xm];
        Qm.push(Math.round(((0, am.h)(Xm, mm[Xm]) - xm) / Om))
      }
      return Qm.push(ym(Qm)), Xm + function(mm, xm) {
        let Qm = 0n;
        for (const Xm of mm) Qm = Qm << 8n | BigInt(Xm);
        let am = "";
        for (let Xm = 0; Xm < xm; Xm++) am = em[Number(Qm % Fm)] + am, Qm /= Fm;
        return am
      }(Qm, cm)
    }

    function Dm(mm) {
      for (const xm of mm.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${cm}})`, "gi"))) {
        const mm = um(bm(xm[1], Ym));
        if (mm) return mm
      }
      return null
    }

    function um(mm) {
      if (!mm || mm.length !== Ym || ym(mm.slice(0, -1)) !== mm[mm.length - 1]) return null;
      const xm = mm[0],
        Qm = {
          ...am.g,
          style: 1 & xm ? "shapes" : "classic"
        };
      Om.forEach(((mm, am) => {
        Qm[mm] = 0 !== (xm & 1 << am + 1)
      }));
      let Xm = 1;
      for (const am of gm) Qm[am] = mm[Xm] << 16 | mm[Xm + 1] << 8 | mm[Xm + 2], Xm += 3;
      for (const Om of nm) {
        const {
          min: xm,
          step: nm
        } = am.c[Om];
        Qm[Om] = (0, am.h)(Om, xm + mm[Xm] * nm), Xm++
      }
      return Qm
    }
  },
  39670: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => Xm,
      h: () => Om,
      k: () => cm,
      n: () => Ym,
      p: () => Km,
      r: () => gm,
      s: () => nm
    });
    const am = {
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
      Xm = Object.freeze({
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

    function Om(mm, xm) {
      var Qm;
      const {
        min: Om,
        max: nm,
        step: gm
      } = am[mm];
      if (!Number.isFinite(xm)) return Xm[mm];
      const Ym = (null !== (Qm = String(gm).split(".")[1]) && void 0 !== Qm ? Qm : "").length,
        cm = Number((Math.round(xm / gm) * gm).toFixed(Ym));
      return Math.min(nm, Math.max(Om, cm))
    }

    function nm(mm, xm, Qm) {
      const am = "number" === typeof Qm ? Om(xm, Qm) : Qm;
      return {
        ...mm,
        [xm]: am
      }
    }

    function gm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Xm).every((am => Qm.includes(am) || mm[am] === xm[am]))
    }

    function Ym(mm) {
      return gm(mm, Xm)
    }

    function cm(mm) {
      return `#${mm.toString(16).padStart(6,"0")}`
    }

    function Km(mm) {
      const xm = /^#?([0-9a-f]{6})$/i.exec(mm.trim());
      return xm ? parseInt(xm[1], 16) : null
    }
  },
  39696: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => ym,
      h: () => em,
      l: () => Fm
    });
    var am = Qm(54),
      Xm = Qm(32),
      Om = Qm(39687),
      nm = Qm(39670);
    const gm = "crosshairCode";
    let Ym = null;
    const cm = new Set;

    function Km() {
      if (null === Ym) {
        var mm;
        const xm = Xm.f.getItem(gm);
        Ym = null !== (mm = "string" === typeof xm ? (0, Om.g)(xm) : null) && void 0 !== mm ? mm : nm.g
      }
      return Ym
    }

    function ym(mm) {
      Ym = mm, (0, nm.n)(mm) ? Xm.f.removeItem(gm) : Xm.f.setItem(gm, (0, Om.h)(mm));
      for (const xm of cm) xm()
    }

    function em(mm) {
      return cm.add(mm), () => {
        cm.delete(mm)
      }
    }

    function Fm() {
      const [mm, xm] = (0, am.useState)(Km);
      return (0, am.useEffect)((() => {
        const mm = () => {
          xm(Km())
        };
        return mm(), em(mm)
      }), []), mm
    }
  },
  39634: (mm, xm, Qm) => {
    function am(mm, xm) {
      return xm || "hotbar" !== mm
    }

    function Xm(mm, xm) {
      const Qm = mm.hudInfoPosition;
      return null !== Qm && am(Qm, xm) ? Qm : "bottomLeft"
    }
    Qm.d(xm, {
      b: () => am,
      f: () => Xm
    })
  },
  39539: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => gm,
      l: () => Om,
      m: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(63);
    const Om = (0, am.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      nm = (0, am.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function gm(mm) {
      let {
        children: xm
      } = mm;
      const Qm = (0, am.useContext)(Om).page;
      return null === Qm ? null : (0, Xm.createPortal)(xm, Qm)
    }

    function Ym(mm) {
      const xm = (0, am.useContext)(nm);
      (0, am.useLayoutEffect)((() => {
        if (mm) return xm((mm => mm + 1)), () => {
          xm((mm => mm - 1))
        }
      }), [mm, xm])
    }
  },
  39557: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(1835),
      Xm = Qm(1375);

    function Om(mm) {
      let {
        icon: xm
      } = mm;
      return "string" === typeof xm ? (0, Xm.jsx)(am.d, {
        name: xm
      }) : (0, Xm.jsx)(xm, {})
    }
  },
  11161: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Om,
      e: () => ym
    });
    var am = Qm(54);
    const Xm = "data-tab-swipe-ignore",
      Om = {
        [Xm]: ""
      },
      nm = 60,
      gm = 2.5,
      Ym = 700,
      cm = 24,
      Km = `input, textarea, select, [contenteditable], [${Xm}]`;

    function ym(mm, xm, Qm) {
      const Xm = (0, am.useRef)(Qm);
      Xm.current = Qm, (0, am.useEffect)((() => {
        const Qm = mm.current;
        if (!xm || null === Qm) return;
        let am = null;
        const Om = mm => {
            am = null;
            const xm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || xm.clientX < cm || xm.clientX > window.innerWidth - cm || null !== mm.target.closest(Km) || (am = {
              x: xm.clientX,
              y: xm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          ym = mm => {
            const xm = am;
            if (am = null, null === xm || mm.touches.length > 0 || mm.timeStamp - xm.time > Ym) return;
            const Om = mm.changedTouches[0],
              cm = Om.clientX - xm.x,
              Km = Om.clientY - xm.y;
            Math.abs(cm) >= nm && Math.abs(cm) >= gm * Math.abs(Km) && ! function(mm, xm) {
              for (let Qm = mm; null !== Qm && Qm !== xm; Qm = Qm.parentElement)
                if (Qm.scrollWidth > Qm.clientWidth + 1) {
                  const mm = getComputedStyle(Qm).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(xm.target, Qm) && Xm.current(cm < 0 ? 1 : -1)
          },
          em = () => {
            am = null
          };
        return Qm.addEventListener("touchstart", Om, {
          passive: !0
        }), Qm.addEventListener("touchend", ym, {
          passive: !0
        }), Qm.addEventListener("touchcancel", em, {
          passive: !0
        }), () => {
          Qm.removeEventListener("touchstart", Om), Qm.removeEventListener("touchend", ym), Qm.removeEventListener("touchcancel", em)
        }
      }), [mm, xm])
    }
  },
  39623: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      i: () => am
    });
    const am = "image/jpeg",
      Xm = "jpg"
  },
  39627: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      g: () => cm,
      h: () => Km
    });
    var am = Qm(2345),
      Xm = Qm(6875),
      Om = Qm(89),
      nm = Qm(2411),
      gm = Qm(39623);

    function Ym() {
      return !(0, Om.isMobileApp)() || am.appBridge.supports("photos")
    }
    async function cm(mm) {
      var xm, Qm;
      if ((0, Om.isMobileApp)()) {
        const {
          saved: xm
        } = await am.appBridge.request("photos.save", {
          data: await (0, Xm.d)(mm),
          mimeType: gm.i
        });
        return xm ? "saved" : "denied"
      }
      return (0, Om.isIOS)() && null !== (xm = (Qm = navigator).canShare) && void 0 !== xm && xm.call(Qm, {
        files: [mm]
      }) ? Km(mm) : ((0, nm.e)(mm, mm.name), "saved")
    }
    async function Km(mm) {
      try {
        return await navigator.share({
          files: [mm]
        }), "shared"
      } catch (xm) {
        if (xm instanceof DOMException && "AbortError" === xm.name) return "bQ";
        if (xm instanceof DOMException && "NotAllowedError" === xm.name) return "needsTap";
        throw xm
      }
    }
  },
  39617: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => bm,
      d: () => Vm,
      h: () => Dm,
      j: () => um
    });
    var am = Qm(16),
      Xm = Qm(39573),
      Om = Qm(2162),
      nm = Qm(13619);
    const gm = 64,
      Ym = 8;
    async function cm(mm) {
      try {
        const xm = await createImageBitmap(mm, {
          resizeWidth: gm,
          resizeHeight: gm,
          resizeQuality: "high"
        });
        try {
          const mm = document.createElement("canvas");
          mm.width = gm, mm.height = gm;
          const Qm = mm.getContext("2d", {
            willReadFrequently: !0
          });
          return Qm.drawImage(xm, 0, 0, gm, gm),
            function(mm) {
              for (let xm = 0; xm < mm.length; xm += 4)
                if (mm[xm] > Ym || mm[xm + 1] > Ym || mm[xm + 2] > Ym) return !1;
              return !0
            }(Qm.getImageData(0, 0, gm, gm).data)
        } finally {
          xm.close()
        }
      } catch (xm) {
        return console.warn("Screenshot mode: couldn't check whether a photo is blank", xm), !1
      }
    }
    var Km = Qm(39623);
    const ym = 8294400,
      em = .92,
      Fm = 3;
    class bm extends Error {
      constructor(mm) {
        super(`The photo came out blank ${mm} times`), this.name = "BlankPhotoError"
      }
    }

    function Vm() {
      (0, Om.k)(), am.e.set({
        screenshotMode: !0
      })
    }

    function Dm() {
      am.e.set({
        screenshotMode: !1
      })
    }
    async function um() {
      const mm = performance.now(),
        xm = await async function(mm, xm) {
          let Qm = 0;
          for (; Qm < Fm;) {
            let Xm;
            try {
              Xm = await mm()
            } catch (am) {
              if (0 === Qm) throw am;
              return {
                outcome: "failed",
                error: am,
                blanks: Qm
              }
            }
            if (!await xm(Xm)) return {
              outcome: "saved",
              blob: Xm,
              blanks: Qm
            };
            Qm++
          }
          return {
            outcome: "refused",
            blanks: Qm
          }
        }((async () => {
          const {
            width: mm,
            height: xm,
            scale: Qm
          } = function(mm, xm, Qm) {
            const am = Math.max(1, mm),
              Xm = Math.max(1, xm),
              Om = Math.min(Math.max(1, Qm), Math.sqrt(ym / (am * Xm)));
            return {
              width: Math.round(am * Om),
              height: Math.round(Xm * Om),
              scale: Om
            }
          }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
          return (await Xm.devTools.capturePhoto(mm, xm, {
            scale: Qm,
            type: Km.i,
            quality: em
          })).blob
        }), cm);
      if (xm.blanks > 0) {
        const am = (0, nm.b)();
        Qm.e(357).then((() => Qm(44985))).then((Qm => {
          let {
            reportBlankPhoto: Xm
          } = Qm;
          Xm(xm.blanks, xm.outcome, mm, am)
        })).catch((mm => {
          console.warn("Screenshot mode: couldn't report a blank photo", mm)
        }))
      }
      switch (xm.outcome) {
        case "saved":
          return new File([xm.blob], function(mm) {
            const xm = mm => String(mm).padStart(2, "0"),
              Qm = `${mm.getFullYear()}${xm(mm.getMonth()+1)}${xm(mm.getDate())}`,
              am = `${xm(mm.getHours())}${xm(mm.getMinutes())}${xm(mm.getSeconds())}`;
            return `bloxd-${Qm}-${am}.${Km.e}`
          }(new Date), {
            type: Km.i
          });
        case "refused":
          throw new bm(xm.blanks);
        case "failed":
          throw xm.error
      }
    }
  },
  39763: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      g: () => Om,
      i: () => Xm,
      m: () => Ym,
      q: () => nm
    });
    var am = Qm(447);

    function Xm(mm, xm) {
      return !(0, am.F)(xm) && !(0, am.F)(mm) && xm in mm
    }

    function Om(mm, xm, Qm) {
      var Xm, Om;
      return (isNaN(Qm) || (0, am.F)(xm.currency) || !(0, am.F)(mm) && xm.currency in mm && Qm <= mm[xm.currency].amount) && (null === (Xm = xm.canBuy) || void 0 === Xm || Xm) && !(null !== (Om = xm.hidden) && void 0 !== Om && Om)
    }

    function nm(mm) {
      return mm ? Object.keys(mm).sort(((xm, Qm) => {
        var am, Xm, Om, nm;
        const gm = (null !== (am = null === (Xm = mm[Qm]) || void 0 === Xm ? void 0 : Xm.sortPriority) && void 0 !== am ? am : 0) - (null !== (Om = null === (nm = mm[xm]) || void 0 === nm ? void 0 : nm.sortPriority) && void 0 !== Om ? Om : 0);
        return 0 !== gm ? gm : xm.localeCompare(Qm)
      })) : []
    }
    const gm = 3e3,
      Ym = "openShopOnCategory"
  },
  39953: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => gm
    });
    var am = Qm(54),
      Xm = Qm(8287),
      Om = Qm(89),
      nm = Qm(2762);

    function gm(mm, xm, Qm, nm) {
      (0, am.useEffect)((() => {
        var am;
        const gm = (0, Xm.d)();
        if (!xm || null === gm || (0, Om.isMobileApp)()) return;
        const Ym = null === (am = mm.current) || void 0 === am ? void 0 : am.querySelector(Qm);
        return Ym ? gm(Ym, nm) : void 0
      }), [mm, xm, Qm, nm])
    }

    function Ym(mm) {
      const xm = (0, am.useRef)(null);
      return gm(xm, mm, ".InvenBody", (0, nm.h)("inventory", (mm => null !== mm.chest)) ? "chest" : "inventory"), xm
    }
  },
  13427: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      c: () => am
    });
    const am = "controllerOpenKeyboard",
      Xm = "controllerKeyboardVisible"
  },
  13565: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => um,
      g: () => Am,
      j: () => Jm,
      k: () => tm,
      l: () => Zm,
      p: () => km
    });
    var am = Qm(135),
      Xm = Qm(54),
      Om = Qm(1920),
      nm = Qm(1469),
      gm = Qm(23),
      Ym = Qm(32),
      cm = Qm(13558);
    const Km = "quickChatPhrases",
      ym = "quickChatCustomPhrasesChanged",
      em = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Fm = mm => {
        if ("string" !== typeof mm) return null;
        const xm = mm.trim().slice(0, am.vc).trim();
        return "" === xm || xm.startsWith("/") ? null : xm
      },
      bm = mm => {
        const xm = {};
        if (!Array.isArray(mm)) return xm;
        for (const Qm of mm) {
          if (!Array.isArray(Qm)) continue;
          const mm = cm.g.find((mm => em[mm] === Qm[0])),
            am = Fm(Qm[1]);
          void 0 !== mm && null !== am && (xm[mm] = am)
        }
        return xm
      };
    let Vm = bm(Ym.f.getItem(Km));
    const Dm = () => {
      Vm = bm(Ym.f.getItem(Km))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (mm => {
      mm.key !== Ym.f.userKeyToStorageKey(Km) && null !== mm.key || (Dm(), gm.k.LK(ym, Vm))
    }));
    const um = () => Vm,
      Pm = mm => {
        Vm = mm;
        const xm = (mm => cm.g.flatMap((xm => {
          const Qm = mm[xm];
          return void 0 === Qm ? [] : [
            [em[xm], Qm]
          ]
        })))(mm);
        0 === xm.length ? Ym.f.removeItem(Km) : Ym.f.setItem(Km, xm), gm.k.LK(ym, mm)
      },
      tm = (mm, xm, Qm) => {
        const am = Fm(xm),
          Xm = {
            ...Vm
          };
        null === am || am === Qm ? delete Xm[mm] : Xm[mm] = am, Xm[mm] !== Vm[mm] && Pm(Xm)
      },
      Jm = mm => {
        if (void 0 !== Vm[mm]) {
          const xm = {
            ...Vm
          };
          delete xm[mm], Pm(xm)
        }
      },
      Am = () => {
        Object.keys(Vm).length > 0 && Pm({})
      },
      Zm = () => (0, Om.h)(ym, Vm),
      km = () => {
        const {
          t: mm
        } = (0, nm.A)(), xm = Zm();
        return (0, Xm.useMemo)((() => cm.g.map((Qm => {
          var am;
          return null !== (am = xm[Qm]) && void 0 !== am ? am : mm(Qm)
        }))), [mm, xm])
      }
  },
  13558: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      g: () => am,
      h: () => Xm
    });
    const am = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Xm = new class {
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
      Om = (mm, xm, Qm) => {
        if (!mm.startsWith("/")) return [];
        const am = [];
        for (let Xm = xm.length - 1; Xm >= 0 && am.length < Qm; Xm--) {
          const Qm = xm[Xm].trim();
          Qm.startsWith(mm) && Qm !== mm && !am.includes(Qm) && am.push(Qm)
        }
        return am
      }
  },
  13657: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm
    });
    var am = Qm(16),
      Xm = Qm(3129),
      Om = Qm(1805),
      nm = Qm(1851);
    const gm = async () => {
      if ((0, nm.k)()) {
        if (!0 !== await Om.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== am.e.get("gameState")) return
      }(0, Xm.e)()
    }
  },
  8287: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      f: () => Xm
    });
    let am = null;

    function Xm(mm) {
      am = mm
    }

    function Om() {
      return am
    }
  },
  39582: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = new Set(["chunkBorders"])
  },
  39573: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      coreDevTools: () => Xm,
      devTools: () => Om
    });
    var am = Qm(1588);
    const Xm = {
      tools: Qm(39582).b,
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
    const Om = new class {
      constructor() {
        this.host = Xm
      }
      setHost(mm) {
        this.host = null !== mm && void 0 !== mm ? mm : Xm
      }
      supports(mm) {
        return this.host.tools.has(mm)
      }
      downloadScene(mm, xm) {
        return this.host.downloadScene(mm, xm)
      }
      setAmbientLightIntensity(mm) {
        return this.host.setAmbientLightIntensity(mm)
      }
      capturePhoto(mm, xm, Qm) {
        return this.host.capturePhoto(mm, xm, Qm)
      }
      snapshotNextFrame() {
        return this.host.snapshotNextFrame()
      }
    };
    (0, am.pb)((() => {
      Om.setHost(Xm)
    }))
  },
  39837: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => cm
    });
    var am = Qm(2059),
      Xm = Qm(3804);

    function Om(mm) {
      var xm;
      return {
        ...Xm.c.store,
        yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
      }
    }

    function nm(mm, xm) {
      mm instanceof Promise ? mm.then(xm).catch((mm => {
        console.error("Couldn't open the preview", mm)
      })) : xm(mm)
    }
    class gm {
      constructor(mm) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
          this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
        }))
      }
      show(mm) {
        var xm;
        this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
      }
      resize(mm, xm) {
        var Qm;
        this.size = {
          width: mm,
          height: xm
        }, null === (Qm = this.opened) || void 0 === Qm || Qm.resize(mm, xm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    class Ym {
      constructor(mm) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), nm(mm, (mm => {
          if (this.closed) mm.close();
          else {
            this.opened = mm, null !== this.size && mm.resize(...this.size);
            for (const [xm, Qm] of this.cosmetics) mm.setCosmetic(xm, Qm);
            null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
      }
      setCosmetic(mm, xm) {
        var Qm;
        this.cosmetics.set(mm, xm), null === (Qm = this.opened) || void 0 === Qm || Qm.setCosmetic(mm, xm)
      }
      setNametag(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setNametag(mm)
      }
      playEmote(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.playEmote(mm)
      }
      setArmour(mm) {
        var xm;
        this.armour = mm, null === (xm = this.opened) || void 0 === xm || xm.setArmour(mm)
      }
      showScene(mm) {
        var xm;
        this.sceneShown = mm, null === (xm = this.opened) || void 0 === xm || xm.showScene(mm)
      }
      setParked(mm) {
        var xm;
        this.parked = mm, null === (xm = this.opened) || void 0 === xm || xm.setParked(mm)
      }
      setStill(mm) {
        var xm;
        this.still = mm, null === (xm = this.opened) || void 0 === xm || xm.setStill(mm)
      }
      setOrbit(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setOrbit(mm)
      }
      resetCamera() {
        var mm;
        null === (mm = this.opened) || void 0 === mm || mm.resetCamera()
      }
      setZoom(mm) {
        var xm;
        null === (xm = this.opened) || void 0 === xm || xm.setZoom(mm)
      }
      async untilDrawn(mm) {
        var xm;
        await this.ready, await (null === (xm = this.opened) || void 0 === xm ? void 0 : xm.untilDrawn(mm))
      }
      async untilShown() {
        var mm, xm;
        await this.ready, await (null === (mm = this.opened) || void 0 === mm || null === (xm = mm.untilShown) || void 0 === xm ? void 0 : xm.call(mm))
      }
      lastShown() {
        var mm, xm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.lastShown()) && void 0 !== mm ? mm : null
      }
      drawWaitState() {
        var mm, xm, Qm;
        return null === this.opened ? {
          opened: "false"
        } : null !== (mm = null === (xm = (Qm = this.opened).drawWaitState) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : {}
      }
      cantDraw() {
        var mm, xm, Qm;
        return null !== (mm = null === (xm = this.opened) || void 0 === xm || null === (Qm = xm.cantDraw) || void 0 === Qm ? void 0 : Qm.call(xm)) && void 0 !== mm && mm
      }
      resize() {
        for (var mm, xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
        this.size = Qm, null === (mm = this.opened) || void 0 === mm || mm.resize(...Qm)
      }
      close() {
        var mm;
        this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
      }
    }
    const cm = new class {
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
        return new gm(this.current().openMob(mm))
      }
      openPet(mm) {
        return new gm(this.current().openPet(mm))
      }
      openMobLineup(mm) {
        return new gm(this.current().openMobLineup(mm))
      }
      client() {
        return this.current().client
      }
      openCharacter(mm, xm) {
        return new Ym(this.current().openCharacter(mm, xm))
      }
    }
  },
  39832: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am.e,
      d: () => Om,
      f: () => am.i
    });
    var am = Qm(39837);
    class Xm {
      constructor() {
        this.client = "wasm"
      }
      open(mm) {
        return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
          const xm = am.i.hostNow();
          if (xm === this) throw new Error("the wasm client's previews set no host");
          return mm(xm)
        }))
      }
      openMob(mm) {
        return this.open((xm => xm.openMob(mm)))
      }
      openPet(mm) {
        return this.open((xm => xm.openPet(mm)))
      }
      openMobLineup(mm) {
        return this.open((xm => xm.openMobLineup(mm)))
      }
      openCharacter(mm, xm) {
        return this.open((Qm => Qm.openCharacter(mm, xm)))
      }
    }

    function Om(mm) {
      return am.i.openMobLineup(mm)
    }
    am.i.setDefaultHost((() => new Xm))
  },
  39751: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm,
      d: () => Om
    });
    const am = new Map;

    function Xm(mm) {
      var xm;
      return null === mm ? null : null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
    }

    function Om(mm, xm) {
      return am.set(mm, xm), () => {
        am.get(mm) === xm && am.delete(mm)
      }
    }
  },
  13700: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      f: () => Ym
    });
    var am = Qm(16),
      Xm = Qm(1747),
      Om = Qm(89);
    const nm = {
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

    function gm() {
      return (0, Om.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ym = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, xm) {
        var Qm;
        if (!this.deps.enabled()) return;
        const am = nm[mm],
          Xm = null !== xm && void 0 !== xm ? xm : am.pattern;
        if (null === Xm) return void console.warn("No vibration pattern for", mm);
        const Om = this.deps.now();
        Om - this.lastAnyAt < 40 && am.priority < this.playingPriority || Om - (null !== (Qm = this.lastAt.get(mm)) && void 0 !== Qm ? Qm : -1 / 0) < am.minGapMs || Om < this.playingUntil && am.priority < this.playingPriority || (this.lastAt.set(mm, Om), this.lastAnyAt = Om, this.playingUntil = Om + Xm.reduce(((mm, xm) => mm + xm), 0), this.playingPriority = am.priority, this.deps.vibrate(Xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => gm() && am.e.get("isTouchScreen") && am.e.get("clientEscMenuOptions").vibration && !(0, Xm.g)()
    })
  },
  8780: (mm, xm, Qm) => {
    function am(mm, xm) {
      return nm(mm, xm)
    }

    function Xm(mm, xm) {
      return nm(Om(mm), Om(xm))
    }

    function Om(mm) {
      var xm, Qm, am, Xm, Om;
      return {
        textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
        modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
        skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
        customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
      }
    }

    function nm(mm, xm) {
      if (mm === xm) return !0;
      if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
      const Qm = mm,
        am = xm,
        Xm = Object.keys(Qm);
      return Xm.length === Object.keys(am).length && Xm.every((mm => Object.prototype.hasOwnProperty.call(am, mm) && nm(Qm[mm], am[mm])))
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  8774: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => gm
    });
    var am = Qm(3154),
      Xm = Qm(8780);
    let Om = null;

    function nm(mm) {
      Om = {
        pack: mm.metaData.id === am.e ? null : mm
      }
    }

    function gm(mm) {
      return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
    }
  },
  13551: (mm, xm, Qm) => {
    function am(mm, xm) {
      return !mm.hidden && (xm || !mm.isRewardedAd)
    }

    function Xm(mm) {
      return "object" === typeof mm ? mm.option : mm
    }

    function Om(mm, xm) {
      var Qm;
      if ("dropdown" === (null === (Qm = mm.userInput) || void 0 === Qm ? void 0 : Qm.type) && "object" === typeof mm.userInput.dropdownOptions[0]) {
        for (const Qm of mm.userInput.dropdownOptions)
          if (Xm(Qm) === xm) return "object" === typeof Qm ? Qm.cost : mm.cost;
        console.error("Didn't find matching option for dropdown item. Item:", mm, "input:", xm)
      }
      return mm.cost
    }

    function nm(mm, xm, Qm) {
      var am;
      const Xm = null !== (am = Qm.excludedPlayers) && void 0 !== am ? am : [xm];
      return mm.filter((mm => !Xm.includes(mm)))
    }
    Qm.d(xm, {
      e: () => Om,
      h: () => Xm,
      k: () => nm,
      n: () => am
    })
  },
  39788: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      e: () => Xm
    });
    const am = "bedwarsQuickBuy",
      Xm = ["damage", "protection", "generator"]
  },
  39685: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);