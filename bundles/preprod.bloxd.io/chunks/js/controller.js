export const id = 37;
export const ids = [37];
export const modules = {
  12971: (mm, xm, Qm) => {
    var am = {
      "./nintendo/A.svg": 12978,
      "./nintendo/B.svg": 12980,
      "./nintendo/Down.svg": 12989,
      "./nintendo/Home.svg": 12993,
      "./nintendo/LB.svg": 13001,
      "./nintendo/LS.svg": 13004,
      "./nintendo/LT.svg": 13011,
      "./nintendo/Left.svg": 13013,
      "./nintendo/LeftStick.svg": 13020,
      "./nintendo/Menu.svg": 13027,
      "./nintendo/RB.svg": 13030,
      "./nintendo/RS.svg": 13038,
      "./nintendo/RT.svg": 13041,
      "./nintendo/Right.svg": 13046,
      "./nintendo/RightStick.svg": 13049,
      "./nintendo/Up.svg": 13058,
      "./nintendo/View.svg": 13060,
      "./nintendo/X.svg": 13062,
      "./nintendo/Y.svg": 13065,
      "./playstation/A.svg": 13068,
      "./playstation/B.svg": 13073,
      "./playstation/Down.svg": 13082,
      "./playstation/Home.svg": 13085,
      "./playstation/LB.svg": 13091,
      "./playstation/LS.svg": 13099,
      "./playstation/LT.svg": 13104,
      "./playstation/Left.svg": 13112,
      "./playstation/LeftStick.svg": 13117,
      "./playstation/Menu.svg": 13120,
      "./playstation/RB.svg": 13125,
      "./playstation/RS.svg": 13129,
      "./playstation/RT.svg": 13135,
      "./playstation/Right.svg": 13143,
      "./playstation/RightStick.svg": 13146,
      "./playstation/Up.svg": 13149,
      "./playstation/View.svg": 13154,
      "./playstation/X.svg": 13162,
      "./playstation/Y.svg": 13166,
      "./steamdeck/A.svg": 13171,
      "./steamdeck/B.svg": 13178,
      "./steamdeck/Down.svg": 13186,
      "./steamdeck/Home.svg": 13194,
      "./steamdeck/LB.svg": 13200,
      "./steamdeck/LS.svg": 13204,
      "./steamdeck/LT.svg": 13209,
      "./steamdeck/Left.svg": 13217,
      "./steamdeck/LeftStick.svg": 13221,
      "./steamdeck/Menu.svg": 13226,
      "./steamdeck/RB.svg": 13235,
      "./steamdeck/RS.svg": 13244,
      "./steamdeck/RT.svg": 13247,
      "./steamdeck/Right.svg": 13254,
      "./steamdeck/RightStick.svg": 13256,
      "./steamdeck/Up.svg": 13264,
      "./steamdeck/View.svg": 13273,
      "./steamdeck/X.svg": 13275,
      "./steamdeck/Y.svg": 13283,
      "./xbox/A.svg": 13288,
      "./xbox/B.svg": 13293,
      "./xbox/Down.svg": 13298,
      "./xbox/Home.svg": 13301,
      "./xbox/LB.svg": 13303,
      "./xbox/LS.svg": 13308,
      "./xbox/LT.svg": 13314,
      "./xbox/Left.svg": 13323,
      "./xbox/LeftStick.svg": 13328,
      "./xbox/Menu.svg": 13333,
      "./xbox/RB.svg": 13340,
      "./xbox/RS.svg": 13345,
      "./xbox/RT.svg": 13348,
      "./xbox/Right.svg": 13357,
      "./xbox/RightStick.svg": 13366,
      "./xbox/Up.svg": 13369,
      "./xbox/View.svg": 13378,
      "./xbox/X.svg": 13385,
      "./xbox/Y.svg": 13394
    };

    function Xm(mm) {
      var xm = Om(mm);
      return Qm(xm)
    }

    function Om(mm) {
      if (!Qm.o(am, mm)) {
        var xm = new Error("Cannot find module '" + mm + "'");
        throw xm.code = "MODULE_NOT_FOUND", xm
      }
      return am[mm]
    }
    Xm.keys = function() {
      return Object.keys(am)
    }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 12971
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
  13502: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      g: () => Km,
      h: () => nm,
      k: () => Ym,
      m: () => cm,
      o: () => ym
    });
    var am = Qm(23),
      Xm = Qm(2724);

    function Om() {
      var mm, xm;
      return null !== (mm = null === (xm = Xm.d.get("_spectatorHud")) || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null
    }

    function nm() {
      return null !== Om()
    }

    function gm() {
      var mm;
      return null !== (null !== (mm = Xm.d.get("_spectatorHud")) && void 0 !== mm ? mm : null)
    }

    function Ym(mm) {
      return function() {
        nm() || mm(...arguments)
      }
    }

    function cm(mm) {
      const xm = Ym(mm),
        Qm = [(0, am.n)("yourAttackHit", xm), (0, am.n)("damagedByOtherPlayer", xm), (0, am.n)("localGunHitmarker", mm)];
      return () => {
        for (const mm of Qm) mm()
      }
    }

    function Km(mm, xm) {
      if (null === mm || void 0 === mm) return !1;
      const Qm = Om();
      return null === Qm ? xm(mm) : `${mm}` === `${Qm}`
    }

    function ym(mm) {
      let xm = Om();
      return Xm.d.subscribe("_spectatorHud", (() => {
        const Qm = Om();
        Qm !== xm && (xm = Qm, mm(Qm))
      }))
    }
  },
  12938: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => Xm,
      f: () => Om,
      i: () => em,
      m: () => ym,
      n: () => cm,
      q: () => gm,
      t: () => am,
      v: () => Fm,
      z: () => bm
    });
    const am = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Xm = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: am
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Om = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      nm = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      gm = mm => {
        var xm;
        return null !== (xm = nm.find((xm => xm.includes(mm)))) && void 0 !== xm ? xm : [mm]
      },
      Ym = Object.fromEntries(Xm.flatMap((mm => {
        let {
          group: xm,
          actions: Qm
        } = mm;
        return Qm.map((mm => [mm, xm]))
      }))),
      cm = mm => Ym[mm],
      Km = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      ym = mm => {
        var xm;
        return [cm(mm), ...null !== (xm = Km[mm]) && void 0 !== xm ? xm : []]
      },
      em = new Set(["menu", "inventory", "keyboard"]),
      Fm = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      bm = new Set(["forward", "backward", "left", "right"])
  },
  12932: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => om,
      G: () => tm,
      H: () => Tm,
      L: () => Km,
      N: () => Sm,
      O: () => sm,
      e: () => Pm,
      i: () => Am,
      k: () => em,
      m: () => Fm,
      q: () => fm,
      r: () => dm,
      v: () => rm,
      y: () => Jm,
      z: () => Gm
    });
    var am = Qm(12938),
      Xm = Qm(12940),
      Om = Qm(12912),
      nm = Qm(12956);
    const gm = mm => {
        var xm, Qm;
        return null !== (xm = null === (Qm = am.b.find((xm => {
          let [Qm] = xm;
          return Qm === mm
        }))) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : mm
      },
      Ym = (mm, xm) => {
        var Qm;
        const Xm = gm(xm);
        return null !== (Qm = mm[Xm]) && void 0 !== Qm ? Qm : am.f[Xm]
      },
      cm = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((mm => {
        let [xm, Qm] = mm;
        return [
          [xm, Qm],
          [Qm, xm]
        ]
      }))),
      Km = (mm, xm) => null !== mm && void 0 !== mm ? mm : "nintendo" === xm,
      ym = mm => Km((0, Xm.g)().swapConfirmBack, (0, Xm.k)()) && cm.get(mm) || mm,
      em = mm => Ym((0, Xm.g)().bindings, ym(mm)),
      Fm = mm => am.f[gm(ym(mm))],
      bm = Object.keys(am.f),
      Vm = mm => "gameplay" === (0, am.n)(mm) ? ["gameplay"] : (0, am.m)(mm),
      Dm = (mm, xm) => {
        const Qm = Vm(xm);
        return Vm(mm).some((mm => Qm.includes(mm)))
      },
      um = (mm, xm, Qm) => {
        const Xm = Ym(mm, xm),
          nm = new Set((0, am.q)(xm)),
          cm = [...nm];
        for (let am = cm.pop(); am; am = cm.pop())
          for (const xm of bm) {
            const Om = Ym(mm, xm);
            nm.has(xm) || Om !== Qm && Om !== Xm || !Dm(am, xm) || (nm.add(xm), cm.push(xm))
          }
        const Km = {
          ...mm
        };
        for (const ym of nm) {
          const xm = Ym(mm, ym) === Xm ? Qm : Xm,
            nm = (0, am.m)(ym).some((mm => am.i.has(mm)));
          if ((0, Om.J)(xm) && nm) return null;
          Km[gm(ym)] = xm
        }
        for (const Om of Object.keys(Km)) Km[Om] === am.f[Om] && delete Km[Om];
        return Km
      },
      Pm = (mm, xm) => null !== um((0, Xm.g)().bindings, ym(mm), xm),
      tm = (mm, xm) => {
        if (em(mm) === xm) return !0;
        const Qm = um((0, Xm.g)().bindings, ym(mm), xm);
        return !!Qm && ((0, Xm.n)({
          bindings: Qm
        }), !0)
      },
      Jm = (mm, xm) => {
        const Qm = (0, am.q)(xm);
        return bm.filter((xm => gm(xm) === xm && !Qm.includes(xm) && Ym(mm, ym(xm)) !== em(xm)))
      },
      Am = ["southpaw", "triggersSwapped"],
      Zm = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      km = mm => Object.keys(Zm[mm]),
      om = (mm, xm) => "southpaw" === mm ? xm.swapSticks : km(mm).every((Qm => Ym(xm.bindings, Qm) === Zm[mm][Qm])),
      Sm = (mm, xm) => {
        const Qm = (0, Xm.g)();
        let Om = Qm.bindings;
        for (const Xm of km(mm)) {
          const Qm = xm ? Zm[mm][Xm] : am.f[Xm];
          if (Om = um(Om, Xm, Qm), !Om) return !1
        }
        return (0, Xm.n)({
          swapSticks: "southpaw" === mm ? xm : Qm.swapSticks,
          bindings: Om
        }), !0
      },
      Tm = () => {
        (0, Xm.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      rm = () => (0, Xm.g)().swapSticks ? "RightStick" : "LeftStick",
      dm = () => (0, Xm.g)().swapSticks ? "LeftStick" : "RightStick",
      sm = mm => (0, Xm.g)().swapSticks && (0, Om.J)(mm),
      Gm = mm => sm(mm) ? rm() : dm(),
      fm = mm => {
        if (am.z.has(mm)) return rm();
        const xm = am.v[mm];
        return xm && ("leaderboard" !== xm || (0, nm.f)(mm, (0, nm.b)())) ? em(xm) : null
      }
  },
  12907: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      ControllerCategory: () => Fg,
      ControllerGlyph: () => yX,
      ControllerRoot: () => vn,
      PadLobbyShortcuts: () => rn,
      PadSneakChip: () => Vn,
      PadTooltip: () => un,
      attachPressToContinue: () => wn,
      getBoundButton: () => Km.k,
      getControllerSettings: () => em.g,
      getGlyphForNoaAction: () => Km.q,
      getInventoryCursorState: () => Vg,
      getMenuShortcutButton: () => lQ,
      getPadGlyphIconName: () => en,
      getPadGlyphIconUrl: () => Fn,
      getPadRepeatTiming: () => Vm.h,
      handOverPadFocus: () => ug,
      hasActivePad: () => bg,
      isPadSteppingSlots: () => Dg
    });
    const am = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Xm = Qm(1469),
      Om = Qm(1872),
      nm = Qm(12910),
      gm = Qm(63),
      Ym = Qm(16),
      cm = Qm(23),
      Km = Qm(12932),
      ym = Qm(12960),
      em = Qm(12940),
      Fm = Qm(12962),
      bm = Qm(12912),
      Vm = Qm(13409),
      Dm = Qm(13414),
      um = Qm(2282);
    const Pm = (mm, xm, Qm) => Math.max(xm, Math.min(Qm, mm)),
      tm = mm => Math.min(mm.width, mm.height) / 720,
      Jm = mm => Math.max(.15, mm);
    class Am {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(mm, xm) {
        const Qm = Math.hypot(mm.x, mm.y) >= (mm => Math.max(.3, mm))(xm);
        return this.locked ? (this.locked = Qm, !1) : Qm
      }
    }
    const Zm = (mm, xm) => {
        const Qm = Pm(xm.dtMs, 0, 100),
          am = Qm / 1e3,
          Xm = tm(xm.viewport) * (xm.cursorSpeedPercent / 100),
          Om = (0, bm.l)(xm.stick, Jm(xm.moveDeadzone)),
          nm = Math.hypot(Om.x, Om.y),
          gm = ((mm, xm, Qm) => {
            if (xm < .3) return 0;
            const am = Qm / 350;
            return xm >= .85 ? Math.min(1, mm + am) : Math.max(0, mm - am)
          })(mm.speedRamp, nm, Qm);
        let Ym = mm.x,
          cm = mm.y;
        if (nm > 0) {
          const mm = .45 + .55 * gm,
            Qm = xm.context.overInteractive ? .45 : 1,
            Km = 1400 * (mm => {
              const xm = Pm(mm, 0, 1);
              return .3 * xm + .7 * xm * xm
            })(nm) * Xm * mm * Qm;
          Ym += Om.x / nm * Km * am, cm += Om.y / nm * Km * am
        }
        const Km = Math.hypot(xm.dpad.x, xm.dpad.y);
        if (Km > 0) {
          const mm = 500 * Xm;
          Ym += xm.dpad.x / Km * mm * am, cm += xm.dpad.y / Km * mm * am
        }
        const ym = xm.context.magnetTarget;
        if (ym && nm < .3 && 0 === Km) {
          const mm = ((mm, xm, Qm, am, Xm) => {
            const Om = xm.x - mm.x,
              nm = xm.y - mm.y,
              gm = Math.hypot(Om, nm);
            if (0 === gm) return {
              x: 0,
              y: 0
            };
            const Ym = Math.min(gm, Xm * (1 - am / .3));
            let cm = Om / gm * Ym,
              Km = nm / gm * Ym;
            if (am > 0) {
              const mm = Qm.x / am,
                xm = Qm.y / am,
                Xm = cm * mm + Km * xm;
              Xm < 0 && (cm -= Xm * mm, Km -= Xm * xm)
            }
            return {
              x: cm,
              y: Km
            }
          })({
            x: Ym,
            y: cm
          }, ym, Om, nm, 120 * tm(xm.viewport) * am);
          Ym += mm.x, cm += mm.y
        }
        return {
          x: Pm(Ym, 0, Math.max(0, xm.viewport.width - 1)),
          y: Pm(cm, 0, Math.max(0, xm.viewport.height - 1)),
          speedRamp: gm
        }
      },
      km = mm => {
        const xm = (0, bm.l)(mm, .2);
        return 0 !== xm.x || 0 !== xm.y
      },
      om = (mm, xm) => {
        const Qm = (0, bm.l)(mm, .2),
          am = Math.hypot(Qm.x, Qm.y);
        if (0 === am) return {
          x: 0,
          y: 0
        };
        const Xm = am * am * 1600,
          Om = Pm(xm, 0, 100) / 1e3;
        return {
          x: Qm.x / am * Xm * Om,
          y: Qm.y / am * Xm * Om
        }
      };
    var Sm = Qm(6102),
      Tm = Qm(54),
      rm = Qm(1349),
      dm = Qm.n(rm),
      sm = Qm(1375);
    let Gm = 0,
      fm = !1;
    class hm {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(mm) {
        this.element = mm, this.shownKey = "", this.gap = null
      }
      show(mm) {
        const xm = this.element;
        if (!xm) return;
        const Qm = mm ? this.keepOnScreen(xm, mm) : null,
          am = Qm ? `${Qm.left},${Qm.top},${Qm.width},${Qm.height}` : "";
        if (am === this.shownKey) return;
        const Xm = "" === this.shownKey;
        this.shownKey = am, xm.classList.toggle("Visible", null !== Qm), Qm && (xm.classList.toggle("Snap", Xm), xm.style.width = `${Qm.width}px`, xm.style.height = `${Qm.height}px`, xm.style.transform = `translate(${Qm.left}px, ${Qm.top}px)`, Xm && (xm.offsetWidth, xm.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(mm, xm) {
        var Qm;
        const am = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!fm){fm=!0;const mm=document.createElement("div");mm.setAttribute("aria-hidden","true"),mm.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(mm),new ResizeObserver((()=>{Gm++})).observe(mm)}return String(Gm)})()}`;
        (null === (Qm = this.gap) || void 0 === Qm ? void 0 : Qm.key) !== am && (this.gap = {
          px: parseFloat(getComputedStyle(mm).paddingLeft) || 0,
          key: am
        });
        const Xm = this.gap.px + 2,
          Om = Math.max(xm.left, Xm),
          nm = Math.max(xm.top, Xm),
          gm = Math.min(xm.left + xm.width, window.innerWidth - Xm),
          Ym = Math.min(xm.top + xm.height, window.innerHeight - Xm);
        return gm <= Om || Ym <= nm ? xm : {
          left: Om,
          top: nm,
          width: gm - Om,
          height: Ym - nm
        }
      }
    }
    const Um = mm => {
      let {
        placer: xm,
        className: Qm
      } = mm;
      const am = (0, Tm.useCallback)((mm => {
        xm.setElement(mm)
      }), [xm]);
      return (0, sm.jsx)("div", {
        ref: am,
        className: dm()("PadReticle", Qm),
        "aria-hidden": !0
      })
    };
    var Nm = Qm(13422);
    const wm = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Im = new class {
      constructor() {
        this.state = wm, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(mm) {
        if (xm = this.state, Qm = mm, (xm.visible || Qm.visible) && (xm.visible !== Qm.visible || xm.x !== Qm.x || xm.y !== Qm.y || xm.pressed !== Qm.pressed)) {
          var xm, Qm;
          this.state = mm;
          for (const xm of this.listeners) xm(mm)
        }
      }
      hide() {
        this.set(wm)
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
    };
    var Em = Qm(13436);
    const Bm = (mm, xm) => {
        let {
          kind: Qm,
          holding: am,
          hasPress: Xm,
          hasBack: Om,
          slotHasItem: nm
        } = xm;
        switch (mm) {
          case "primary":
            return "slot" === Qm ? "slotPrimary" : "recipe" === Qm || "button" === Qm ? Xm ? "pressPrimary" : "click" : "textField" === Qm ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Qm ? "slotSecondary" : "button" !== Qm && "recipe" !== Qm || !Xm ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Qm && nm ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Qm && nm && !am ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return am ? "cancel" : Om ? "pressBack" : "close"
        }
      },
      pm = mm => {
        const xm = [];
        if (mm.hotbarPicking) return xm.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), xm.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), xm;
        if (mm.holding) "slot" === mm.kind ? (xm.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), xm.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === mm.kind && xm.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), xm.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), xm.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), mm.openButtonCloses && xm.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Qm;
          "slot" === mm.kind && mm.slotHasItem ? (xm.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), xm.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), xm.push({
            actions: ["inventoryQuickMove"],
            labelKey: mm.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), xm.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), xm.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== mm.kind && "recipe" !== mm.kind || !mm.pressHints ? "button" === mm.kind || "recipe" === mm.kind ? xm.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === mm.kind && xm.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (mm.pressHints.primary && xm.push({
            actions: ["inventoryPrimary"],
            labelKey: mm.pressHints.primary
          }), mm.pressHints.secondary && xm.push({
            actions: ["inventorySecondary"],
            labelKey: mm.pressHints.secondary
          }));
          const am = null === (Qm = mm.pressHints) || void 0 === Qm ? void 0 : Qm.back;
          am && xm.push({
            actions: ["inventoryClose"],
            labelKey: am
          });
          const Xm = [];
          mm.openButtonCloses && Xm.push("inventory"), am || Xm.push("inventoryClose"), Xm.length > 0 && xm.push({
            actions: Xm,
            labelKey: "inventoryClose"
          })
        }
        return xm.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), mm.hasCategories ? xm.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : mm.hasList && xm.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), xm
      };
    var lm = Qm(13442),
      Mm = Qm(3300);
    class im {
      constructor(mm) {
        this.probes = mm, this.byContainer = new Map, this.byParent = new Map
      }
      find(mm, xm) {
        const Qm = (0, Sm.i)(mm, "y", xm);
        if (!Qm) return null;
        let am = this.byContainer.get(Qm);
        return am || (this.probes.push({
          element: Qm,
          rect: zm(Qm.getBoundingClientRect())
        }), am = {
          container: Qm,
          box: (0, Sm.k)(Qm),
          group: qm(Qm)
        }, this.byContainer.set(Qm, am)), am
      }
      findForParent(mm, xm) {
        let Qm = this.byParent.get(mm);
        return void 0 === Qm && (Qm = this.find(mm, xm), this.byParent.set(mm, Qm)), Qm
      }
    }
    const Wm = new WeakMap;
    let jm = 0;
    const qm = mm => {
        let xm = Wm.get(mm);
        return xm || (xm = "el:" + jm++, Wm.set(mm, xm)), xm
      },
      zm = mm => ({
        left: mm.left,
        top: mm.top,
        width: mm.width,
        height: mm.height
      }),
      Lm = mm => mm.width > 0 && mm.height > 0,
      Cm = (mm, xm) => Lm(mm) && mm.left + mm.width > 0 && mm.top + mm.height > 0 && mm.left < xm.width && mm.top < xm.height,
      Rm = (mm, xm, Qm) => {
        const am = mm.top + mm.height / 2;
        return Cm(mm, xm) && (!Qm || am >= Qm.top && am <= Qm.bottom)
      },
      Hm = mm => ({
        x: mm.left + mm.width / 2,
        y: mm.top + mm.height / 2
      }),
      mx = (mm, xm, Qm) => mm < 0 ? Qm >= 0 ? 0 : xm - 1 : ((mm + Qm) % xm + xm) % xm,
      xx = mm => "Left" === mm || "Right" === mm,
      Qx = (mm, xm, Qm) => {
        const am = xx(Qm),
          Xm = am ? mm.top : mm.left,
          Om = am ? mm.height : mm.width,
          nm = am ? xm.top : xm.left,
          gm = am ? xm.height : xm.width,
          Ym = Math.max(0, Math.max(nm - (Xm + Om), Xm - (nm + gm)));
        return Om > 1.5 * gm ? {
          gap: Ym,
          offset: Math.max(0, nm - Xm) + .1 * Math.max(0, Xm - nm)
        } : {
          gap: Ym,
          offset: Math.abs(nm + gm / 2 - (Xm + Om / 2))
        }
      },
      ax = (mm, xm, Qm) => {
        const am = ((mm, xm, Qm) => {
          const am = Hm(mm),
            Xm = Hm(xm),
            Om = xx(Qm) ? Math.min(mm.width, xm.width) / 4 : Math.min(mm.height, xm.height) / 4;
          switch (Qm) {
            case "Right":
              return Xm.x - am.x >= Om ? Math.max(0, xm.left - (mm.left + mm.width)) : null;
            case "Left":
              return am.x - Xm.x >= Om ? Math.max(0, mm.left - (xm.left + xm.width)) : null;
            case "Down":
              return Xm.y - am.y >= Om ? Math.max(0, xm.top - (mm.top + mm.height)) : null;
            case "Up":
              return am.y - Xm.y >= Om ? Math.max(0, mm.top - (xm.top + xm.height)) : null
          }
        })(mm, xm, Qm);
        if (null === am) return null;
        const Xm = Qx(mm, xm, Qm);
        return am + 3 * Xm.gap + .5 * Xm.offset
      },
      Xx = (mm, xm) => xm.visible || null !== xm.scrollGroup && xm.scrollGroup === mm.scrollGroup,
      Ox = (mm, xm, Qm, am) => {
        let Xm = null,
          Om = 1 / 0;
        for (const nm of xm) {
          if (nm.key === mm.key || !Xx(mm, nm) || !am(nm)) continue;
          const xm = ax(mm.rect, nm.rect, Qm);
          null !== xm && xm < Om && (Xm = nm, Om = xm)
        }
        return Xm
      },
      nx = (mm, xm, Qm) => {
        const am = Ox(mm, xm, Qm, (() => !0));
        if (!am || xx(Qm) || null === mm.scrollGroup || am.scrollGroup === mm.scrollGroup) return am;
        const Xm = Ox(mm, xm, Qm, (xm => 0 === Qx(mm.rect, xm.rect, Qm).gap));
        return null !== Xm && void 0 !== Xm ? Xm : am
      },
      gx = (mm, xm, Qm) => {
        let am = null,
          Xm = 1 / 0;
        for (const Om of xm) {
          if (!Om.visible || Qm && !Qm(Om)) continue;
          const xm = Hm(Om.rect),
            nm = Math.hypot(xm.x - mm.x, xm.y - mm.y);
          nm < Xm && (am = Om, Xm = nm)
        }
        return am
      },
      Yx = mm => {
        const {
          rect: xm,
          clip: Qm
        } = mm;
        if (!Qm) return xm;
        const am = Math.max(xm.left, Qm.left),
          Xm = Math.max(xm.top, Qm.top);
        return {
          left: am,
          top: Xm,
          width: Math.min(xm.left + xm.width, Qm.left + Qm.width) - am,
          height: Math.min(xm.top + xm.height, Qm.top + Qm.height) - Xm
        }
      },
      vx = (mm, xm) => xm.x >= mm.left && xm.x < mm.left + mm.width && xm.y >= mm.top && xm.y < mm.top + mm.height,
      cx = (mm, xm) => {
        let Qm = null,
          am = 1 / 0;
        for (const Xm of xm) {
          const xm = Yx(Xm);
          (Xm.visible || Xm.clip) && vx(xm, mm) && (xm.width * xm.height < am && (Qm = Xm, am = xm.width * xm.height))
        }
        return Qm
      },
      Kx = mm => {
        let xm = null;
        for (const Qm of mm) {
          if (!Qm.visible) continue;
          if (!xm) {
            xm = Qm;
            continue
          }
          const mm = Math.min(xm.rect.height, Qm.rect.height) / 2,
            am = Qm.rect.top - xm.rect.top;
          (am < -mm || Math.abs(am) <= mm && Qm.rect.left < xm.rect.left) && (xm = Qm)
        }
        return xm
      },
      yx = (mm, xm, Qm, am, Xm) => {
        const Om = Xm % xm,
          nm = Math.floor(Xm / xm);
        return {
          left: mm.left + Om * Qm,
          top: mm.top + nm * am,
          width: mm.width,
          height: mm.height
        }
      },
      ex = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Fx = ".LazyLoadedItemWrapper",
      bx = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Vx = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Dx = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      ux = mm => mm.hasAttribute("data-inven-idx") ? "slot" : mm.hasAttribute("data-recipe-key") ? "recipe" : mm.hasAttribute("data-craft-ingredient") || (0, Mm.x)(mm) ? "info" : (0, Nm.N)(mm) ? "textField" : "button",
      Px = (mm, xm) => "slot" === xm ? Number(mm.getAttribute("data-inven-idx")) : null,
      tx = mm => mm.matches(Fx) ? mm.querySelector(bx) : mm,
      Jx = mm => {
        var xm, Qm;
        return {
          element: mm,
          recipe: null !== (xm = mm && (null === (Qm = tx(mm)) || void 0 === Qm ? void 0 : Qm.getAttribute("data-recipe-key"))) && void 0 !== xm ? xm : null
        }
      },
      Ax = mm => {
        const xm = tx(mm);
        if (!xm) return {
          kind: "pending",
          idx: null
        };
        const Qm = ux(xm);
        return {
          kind: Qm,
          idx: Px(xm, Qm)
        }
      },
      Zx = mm => {
        const xm = [];
        for (const [Qm, am] of Vx) {
          mm.matches(am) && xm.push([Qm, mm]);
          for (const Xm of mm.querySelectorAll(am)) xm.push([Qm, Xm])
        }
        return xm
      },
      kx = (mm, xm) => {
        for (const [Qm, am] of mm)
          if (am.contains(xm)) return Qm;
        return "other"
      },
      ox = (mm, xm, Qm, am, Xm, Om, nm, gm) => {
        var Ym;
        const cm = mm.children,
          Km = zm(cm[0].getBoundingClientRect()),
          ym = [{
            element: cm[0],
            rect: Km
          }];
        if (Om.push(ym[0]), 0 === Km.width || 0 === Km.height) return;
        let em = 1;
        for (; em < cm.length && Math.abs(cm[em].getBoundingClientRect().top - Km.top) < 1;) em++;
        const Fm = mm => {
            const xm = {
              element: cm[mm],
              rect: zm(cm[mm].getBoundingClientRect())
            };
            return Om.push(xm), ym.push(xm), xm.rect
          },
          bm = em > 1 ? Fm(1).left - Km.left : Km.width,
          Vm = cm.length > em ? Fm(em).top - Km.top : Km.height,
          Dm = nm.find(mm, xm);
        let um = null;
        if (Dm) {
          var Pm;
          const {
            container: mm,
            box: xm
          } = Dm;
          um = null !== (Pm = gm.get(mm)) && void 0 !== Pm ? Pm : null, um || (um = {
            top: mm.scrollTop,
            left: mm.scrollLeft,
            box: xm,
            viewport: am,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, gm.set(mm, um)), um.probes.push(...ym)
        }
        const tm = Xm.length;
        for (let km = 0; km < cm.length; km++) {
          var Jm, Am, Zm;
          const mm = cm[km],
            xm = yx(Km, em, bm, Vm, km),
            Om = mm.firstElementChild ? mm.querySelector(bx) : null,
            nm = Om ? ux(Om) : "pending";
          Xm.push({
            key: qm(mm),
            rect: xm,
            panel: Qm,
            scrollGroup: null !== (Jm = null === Dm || void 0 === Dm ? void 0 : Dm.group) && void 0 !== Jm ? Jm : null,
            visible: Rm(xm, am, null === Dm || void 0 === Dm ? void 0 : Dm.box),
            clip: null !== (Am = null === Dm || void 0 === Dm ? void 0 : Dm.box) && void 0 !== Am ? Am : null,
            element: mm,
            kind: nm,
            idx: Om ? Px(Om, nm) : null,
            scrollContainer: null !== (Zm = null === Dm || void 0 === Dm ? void 0 : Dm.container) && void 0 !== Zm ? Zm : null
          })
        }
        null === (Ym = um) || void 0 === Ym || Ym.targets.push(...Xm.slice(tm))
      },
      Sx = mm => mm instanceof Element && null !== mm.closest(Fx),
      Tx = mm => null !== mm.scrollContainer && Sx(mm.element);
    class rx {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(mm, xm, Qm, am) {
        this.latched = {
          source: mm,
          focusKey: xm,
          sinceMs: Qm,
          hold: {
            id: ++this.presses,
            holdMs: am
          }
        }
      }
      update(mm, xm, Qm) {
        const am = this.latched;
        return am ? mm && xm === am.focusKey ? Qm - am.sinceMs < am.hold.holdMs ? null : (this.latched = null, am.source) : (this.latched = null, null) : null
      }
      getHold() {
        var mm, xm;
        return null !== (mm = null === (xm = this.latched) || void 0 === xm ? void 0 : xm.hold) && void 0 !== mm ? mm : null
      }
      reset() {
        this.latched = null
      }
    }
    var dx = Qm(13448);
    const sx = {
        kind: "none"
      },
      Gx = mm => ({
        x: mm.clientX,
        y: mm.clientY
      }),
      fx = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class hx {
      constructor() {
        this.hovered = sx, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(mm, xm, Qm, am, Xm) {
        const Om = null !== xm ? {
            kind: "slot",
            idx: xm
          } : Qm ? {
            kind: "element",
            element: Qm
          } : sx,
          nm = `${Xm}|${Math.round(am.clientX)},${Math.round(am.clientY)}`,
          gm = (Ym = this.hovered, cm = Om, "slot" === Ym.kind && "slot" === cm.kind ? Ym.idx === cm.idx : "element" === Ym.kind && "element" === cm.kind ? Ym.element === cm.element : Ym.kind === cm.kind);
        var Ym, cm;
        if (gm && nm === this.signature) return;
        const Km = !gm || Xm !== this.holding || "" === this.signature;
        this.signature = nm, this.holding = Xm, this.lastPoint = am;
        const ym = this.hovered;
        if (this.hovered = Om, "slot" === Om.kind) return this.leaveElement(ym, null, am), void(Km ? mm.hover(Om.idx, am) : mm.moveTo(am));
        if (gm) return void("element" === Om.kind ? (0, Nm.o)(Om.element, Om.element, Gx(am)) : mm.hover(null, am));
        mm.hover(null, am);
        const em = "element" === Om.kind ? Om.element : null;
        "element" === ym.kind ? (0, Nm.o)(ym.element, em, Gx(am)) : em && (0, Nm.o)(null, em, Gx(am))
      }
      invalidate() {
        this.signature = ""
      }
      clear(mm) {
        const xm = this.hovered;
        this.hovered = sx, this.signature = "", "none" !== xm.kind && (this.leaveElement(xm, null, this.lastPoint), mm && "slot" === xm.kind && mm.hover(null, this.lastPoint))
      }
      leaveElement(mm, xm, Qm) {
        "element" === mm.kind && (0, Nm.o)(mm.element, xm, Gx(Qm))
      }
    }
    class Ux {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(mm, xm) {
        km(mm) && (this.lastTiltedMs = xm)
      }
      allowsClick(mm) {
        return mm - this.lastTiltedMs > 150
      }
    }
    class Nx {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(mm) {
        return 0 !== (0, bm.l)(mm, .2).y
      }
      step(mm, xm, Qm) {
        mm !== this.container && (this.container = mm, this.remainder = 0);
        const am = om(xm, Qm).y;
        if (0 === am) return this.remainder = 0, !1;
        const Xm = this.remainder + am,
          Om = Math.trunc(Xm);
        if (this.remainder = Xm - Om, 0 === Om) return !1;
        const nm = mm.scrollTop;
        return mm.scrollTop = nm + Om, mm.scrollTop !== nm
      }
      current() {
        var mm;
        return null !== (mm = this.container) && void 0 !== mm && mm.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var wx = Qm(13452);
    const Ix = "[data-pad-inventory-default]",
      Ex = ".HotBarGameItemsContainer .InvenItem.Selected",
      Bx = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      px = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      lx = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Mx = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      ix = [...lx, ...Mx],
      Wx = () => {
        return mm = (0, Km.k)("inventory"), !ix.map(Km.k).includes(mm) && !(0, bm.J)(mm);
        var mm
      },
      jx = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      qx = (mm, xm) => {
        const Qm = !(null === xm || void 0 === xm || !xm.isHolding());
        return function(mm, xm) {
          const Qm = mm.find((mm => mm.visible && xm(mm)));
          if (Qm) return Qm;
          for (var am = arguments.length, Xm = new Array(am > 2 ? am - 2 : 0), Om = 2; Om < am; Om++) Xm[Om - 2] = arguments[Om];
          for (const nm of Xm) {
            const xm = Kx(mm.filter(nm));
            if (xm) return xm
          }
          return Kx(mm)
        }(mm, (mm => {
          const {
            element: xm
          } = mm;
          return xm.matches(Ix) || null !== xm.querySelector(Ix) || xm.matches(Ex)
        }), (mm => "slot" === mm.kind ? Qm || null !== mm.idx && !(null === xm || void 0 === xm || !xm.hasItemAt(mm.idx)) : "recipe" === mm.kind || "pending" === mm.kind), (mm => "slot" === mm.kind || "button" === mm.kind))
      };
    class zx {
      constructor() {
        this.set = null, this.observer = new MutationObserver((mm => {
          mm.some((mm => !Sx(mm.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = mm => {
          this.scrolled(mm.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const mm = [],
              xm = [];
            let Qm = !1;
            const am = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Xm = new Map,
              Om = new im(xm);
            for (const ym of document.querySelectorAll(ex)) {
              const Km = Zx(ym);
              Qm ||= null !== ym.querySelector(".CreativeCategoryTab");
              for (const Qm of ym.querySelectorAll(`${Fx}:first-child`)) {
                const nm = Qm.parentElement;
                ox(nm, ym, kx(Km, nm), am, mm, xm, Om, Xm)
              }
              for (const Qm of ym.querySelectorAll(bx)) {
                var nm, gm, Ym, cm;
                if (Qm.closest(Fx) || Qm.closest("[data-pad-ignore]")) continue;
                const em = null === (nm = Qm.parentElement) || void 0 === nm ? void 0 : nm.closest(bx);
                if (em && ym.contains(em)) continue;
                const Fm = ux(Qm),
                  bm = Px(Qm, Fm);
                if (-1 === bm) continue;
                const Vm = zm(Qm.getBoundingClientRect());
                xm.push({
                  element: Qm,
                  rect: Vm
                });
                const Dm = Om.findForParent(Qm.parentElement, ym),
                  um = Dm && !Xm.has(Dm.container) ? Dm : null;
                (um ? Lm(Vm) : Cm(Vm, am)) && mm.push({
                  key: qm(Qm),
                  rect: Vm,
                  panel: kx(Km, Qm),
                  scrollGroup: null !== (gm = null === um || void 0 === um ? void 0 : um.group) && void 0 !== gm ? gm : null,
                  visible: Rm(Vm, am, null === um || void 0 === um ? void 0 : um.box),
                  clip: null !== (Ym = null === um || void 0 === um ? void 0 : um.box) && void 0 !== Ym ? Ym : null,
                  element: Qm,
                  kind: Fm,
                  idx: bm,
                  scrollContainer: null !== (cm = null === um || void 0 === um ? void 0 : um.container) && void 0 !== cm ? cm : null
                })
              }
            }
            for (const [ym, em] of Xm) em.holdsOthers = xm.some((mm => mm.element !== ym && ym.contains(mm.element) && !mm.element.closest(Fx)));
            const Km = new Map;
            for (const ym of mm) Km.set(ym.element, ym);
            return {
              targets: mm,
              byElement: Km,
              hasCategories: Qm,
              probes: xm,
              scrollers: Xm
            }
          })(), this.observer.disconnect();
          for (const mm of document.querySelectorAll(ex)) this.observer.observe(mm, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(mm) {
        !this.set || mm instanceof Element && ((mm, xm) => {
          const Qm = mm.scrollers.get(xm);
          if (!Qm || Qm.holdsOthers || xm.scrollLeft !== Qm.left) return !1;
          const am = xm.scrollTop - Qm.top;
          if (0 === am) return !0;
          Qm.top = xm.scrollTop;
          for (const Xm of Qm.probes) Xm.rect.top -= am;
          for (const Xm of Qm.targets) Xm.rect.top -= am, Xm.visible = Rm(Xm.rect, Qm.viewport, Qm.box);
          return !0
        })(this.set, mm) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((mm => {
          return xm = mm.rect, Qm = mm.element.getBoundingClientRect(), !(xm.left === Qm.left && xm.top === Qm.top && xm.width === Qm.width && xm.height === Qm.height);
          var xm, Qm
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Lx = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(bm.C.map((mm => [mm, (0, Vm.d)(bm.G)]))), this.stickRepeat = new bm.e((0, Vm.d)(bm.ib)), this.pageUpTimer = (0, Vm.d)(bm.eb), this.pageDownTimer = (0, Vm.d)(bm.eb), this.stickGate = new Am, this.pointer = null, this.activePress = null, this.dropLatch = new rx, this.scroller = new Nx, this.scrollStickClick = new Ux, this.hover = new hx, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new hm, this.targets = new zx, this.hasCategories = !1, this.wasShowing = !1, this.state = dx.e, this.isActive = () => (0, lm.f)(), this.isShowing = () => "inventory" === ym.e.getActiveConsumerName() && (0, Fm.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, lm.e)()), (0, lm.f)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var mm;
            this.reopenSlotIdx = null !== (mm = this.focused ? Ax(this.focused).idx : null) && void 0 !== mm ? mm : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, lm.j)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = mm => {
            (0, gm.unstable_batchedUpdates)((() => {
              this.frame(mm)
            }))
          }, this.shouldBlockRealPointer = mm => mm.isTrusted && !(0, um.u)(mm) && this.isShowing(), this.noteRealPointer = mm => {
            mm instanceof MouseEvent && mm.isTrusted && !(0, um.u)(mm) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = mm.clientX, this.lastRealPointer.y = mm.clientY)
          }, this.wakePressActs = mm => {
            var xm;
            return mm === (0, Km.k)("inventoryClose") ? !(null !== (xm = (0, lm.e)()) && void 0 !== xm && xm.isHolding()) : !(mm !== (0, Km.k)("inventory") || !Wx()) || ((0, bm.J)(mm) ? this.isNavButton(mm) : Mx.some((xm => (0, Km.k)(xm) === mm)))
          }
        }
        frame(mm) {
          var xm, Qm, am, Xm, Om;
          const nm = (0, lm.e)();
          if (!(0, Fm.h)()) return void(this.wasShowing && (this.endInteraction(nm), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), mm.wokeDevice && this.focusWakePointer(!(null === nm || void 0 === nm || !nm.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, em.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const gm = performance.now();
          this.handleNavigation(mm, gm), this.handlePanels(mm), this.handlePaging(mm, gm), this.handleScroll(mm), this.handleButtons(mm, gm, nm), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Ym = this.ensureFocus(),
            cm = this.focusContext(nm);
          this.ring.show(Ym);
          const ym = "slot" === cm.kind ? cm.idx : null,
            bm = null !== (xm = null === (Qm = cm.actionElement) || void 0 === Qm ? void 0 : Qm.querySelector(".DoCraftItem")) && void 0 !== xm ? xm : cm.actionElement;
          this.pointer ? (this.hover.sync(nm, ym, bm, ((mm, xm) => {
            const Qm = xm ? fx() : 0;
            return {
              clientX: mm.x - Qm,
              clientY: mm.y - Qm
            }
          })(this.pointer, cm.holding), cm.holding), Im.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: mm.isHeld((0, Km.k)("inventoryPrimary"))
          })) : Ym && this.focused && this.hover.sync(nm, ym, bm, ((mm, xm) => {
            if (!xm) return {
              clientX: mm.left + mm.width - 10,
              clientY: mm.top + mm.height / 2 - 10
            };
            const Qm = fx();
            return {
              clientX: mm.left + mm.width / 2 - Qm,
              clientY: mm.top + mm.height / 2 - Qm
            }
          })(Ym, cm.holding), cm.holding), this.publishState({
            showing: !0,
            kind: cm.kind,
            holding: cm.holding,
            slotHasItem: cm.slotHasItem,
            pressHints: null !== (am = null === (Xm = cm.press) || void 0 === Xm ? void 0 : Xm.hints) && void 0 !== am ? am : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Tx(this.focusTarget),
            openButtonCloses: Wx(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === cm.kind && !(null === (Om = cm.actionElement) || void 0 === Om || !Om.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(mm) {
          var xm;
          const Qm = (0, Fm.c)();
          if (!Qm) return;
          this.targets.revalidate();
          const am = this.getTargets().targets;
          this.setFocus(null !== (xm = cx(Qm, am)) && void 0 !== xm ? xm : mm ? gx(Qm, am, (mm => {
            let {
              rect: xm
            } = mm;
            const am = Math.max(xm.left - Qm.x, 0, Qm.x - (xm.left + xm.width)),
              Xm = Math.max(xm.top - Qm.y, 0, Qm.y - (xm.top + xm.height));
            return Math.hypot(am, Xm) <= Math.min(xm.width, xm.height) / 2
          })) : null, !1), "cursor" === (0, em.g)().inventoryNavigation && (this.pointer = {
            x: Qm.x,
            y: Qm.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const mm = this.lastRealPointer;
          if (!mm || "keyboardMouse" !== Ym.e.get("activeInputDevice")) return;
          const xm = document.elementFromPoint(mm.x, mm.y);
          xm && (0, Nm.o)(null, xm, mm)
        }
        endInteraction(mm) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const xm of this.dpadTimers.values()) xm.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(mm), this.ring.hide(), this.releasePointer(), this.publishState(dx.e)
        }
        getTargets() {
          const mm = this.targets.get();
          return this.hasCategories = mm.hasCategories, mm
        }
        currentTarget() {
          var mm;
          return this.focused && null !== (mm = this.getTargets().byElement.get(this.focused)) && void 0 !== mm ? mm : null
        }
        readFocusRect() {
          const mm = this.focused;
          if (null === mm || void 0 === mm || !mm.isConnected || !mm.closest(ex)) return null;
          const xm = mm.getBoundingClientRect();
          return xm.width > 0 && xm.height > 0 ? {
            left: xm.left,
            top: xm.top,
            width: xm.width,
            height: xm.height
          } : null
        }
        ensureFocus() {
          const mm = this.readFocusRect();
          if (mm || this.pointer) return mm;
          const {
            targets: xm,
            byElement: Qm
          } = this.getTargets();
          let am = null,
            Xm = !1;
          if (this.lastRect) am = gx(Hm(this.lastRect), xm);
          else {
            var Om, nm;
            const mm = ((mm, xm) => {
                const Qm = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Qm ? qx(mm.filter((mm => Qm.contains(mm.element))), xm) : null
              })(xm, (0, lm.e)()),
              gm = xm.find((mm => null !== mm.idx && mm.idx === this.reopenSlotIdx)),
              Ym = document.querySelector(Ex);
            Xm = null !== mm || void 0 !== gm, am = null !== (Om = null !== (nm = null !== mm && void 0 !== mm ? mm : gm) && void 0 !== nm ? nm : Ym && Qm.get(Ym)) && void 0 !== Om ? Om : Kx(xm)
          }
          return this.setFocus(am, Xm), this.lastRect
        }
        setFocus(mm) {
          let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          mm && (this.focused = mm.element, this.focusTarget = mm, this.panelMemory.set(mm.panel, mm.element), xm && mm.scrollContainer && ((mm, xm) => {
            const Qm = mm.getBoundingClientRect(),
              am = (0, Sm.k)(xm),
              Xm = xm.scrollTop;
            return Qm.top < am.top ? xm.scrollTop -= am.top - Qm.top : Qm.bottom > am.bottom && (xm.scrollTop += Qm.bottom - am.bottom), xm.scrollTop !== Xm
          })(mm.element, mm.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, em.g)().inventoryNavigation) {
              if (this.lastRect) {
                const mm = Hm(this.lastRect);
                this.pointer = {
                  x: mm.x,
                  y: mm.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const mm = this.lastRect ? Hm(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: mm.x,
            y: mm.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Im.hide()
        }
        hoverAtPointer() {
          var mm;
          const xm = cx(this.pointer, this.getTargets().targets);
          this.focusTarget = xm, (null === xm || void 0 === xm ? void 0 : xm.element) !== this.focused && (this.focused = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.element) && void 0 !== mm ? mm : null, xm && (this.panelMemory.set(xm.panel, xm.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(mm, xm) {
          const Qm = this.focusTarget,
            am = Qm && (0, em.g)().cursorMagnetism ? Hm(Yx(Qm)) : null;
          this.pointer = Zm(this.pointer, {
            stick: mm.leftStick,
            moveDeadzone: (0, em.g)().moveDeadzone,
            dpad: xm,
            dtMs: mm.dtMs,
            cursorSpeedPercent: (0, em.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: am
            }
          })
        }
        move(mm) {
          this.targets.revalidate();
          const xm = this.currentTarget();
          xm && this.setFocus(nx(xm, this.getTargets().targets, mm))
        }
        step(mm) {
          const xm = this.pointer;
          if (xm && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((mm, xm, Qm) => {
            var am;
            const Xm = {
              key: "",
              rect: {
                left: mm.x,
                top: mm.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (am = nx(Xm, xm, Qm)) && void 0 !== am ? am : gx(mm, xm)
          })(xm, this.getTargets().targets, mm));
          this.move(mm)
        }
        isNavButton(mm) {
          return !lx.some((xm => (0, Km.k)(xm) === mm)) && !(mm === (0, Km.k)("inventory") && Wx())
        }
        handleNavigation(mm, xm) {
          const Qm = (0, em.g)().inventoryNavigation,
            am = {
              x: 0,
              y: 0
            };
          let Xm = null;
          for (const Ym of bm.C) {
            const Om = this.isNavButton(Ym) && mm.isHeld(Ym);
            Om && (am.x += Bx[Ym].x, am.y += Bx[Ym].y), this.dpadTimers.get(Ym).update(Om, xm) && "cursor" !== Qm && (Xm ??= Ym)
          }
          const Om = this.stickGate.update(mm.leftStick, (0, em.g)().moveDeadzone);
          if (Xm && (this.step(Xm), this.stickGate.lock()), "slot" !== Qm) {
            const xm = ((mm, xm, Qm, am) => "hybrid" !== mm ? "cursor" === mm : !am && (xm || Qm))(Qm, null !== this.pointer, Om, null !== Xm);
            return xm && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(mm, "cursor" === Qm ? am : {
              x: 0,
              y: 0
            }))
          }
          const nm = (0, bm.l)(mm.leftStick, (0, em.g)().moveDeadzone),
            gm = this.stickRepeat.update(Om ? (0, bm.kb)(nm) : null, xm);
          gm && this.move(gm)
        }
        applyCategoryPlace() {
          const mm = this.placeAfterCategory;
          if (!mm) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const xm = gx(Hm(mm.rect), this.getTargets().targets, (xm => xm.scrollGroup === mm.scrollGroup));
          this.setFocus(xm, !1)
        }
        applyFocusRequest() {
          const mm = (0, lm.j)();
          mm && (this.targets.invalidate(), this.setFocus((0, lm.d)(this.getTargets().targets, mm)))
        }
        handlePanels(mm) {
          var xm, Qm, am;
          const Xm = mm.wasPressed((0, Km.k)("inventoryPanelPrevious")),
            Om = mm.wasPressed((0, Km.k)("inventoryPanelNext"));
          if (!Xm && !Om) return;
          const {
            targets: nm
          } = this.getTargets(), gm = (Ym = ((mm, xm) => {
            const Qm = [];
            for (const Xm of mm) Xm.visible && !Qm.includes(Xm.panel) && Qm.push(Xm.panel);
            const am = mm => {
              const am = xm.indexOf(mm);
              return -1 === am ? xm.length + Qm.indexOf(mm) : am
            };
            return Qm.sort(((mm, xm) => am(mm) - am(xm)))
          })(nm, Dx), cm = null !== (xm = null === (Qm = this.focusTarget) || void 0 === Qm ? void 0 : Qm.panel) && void 0 !== xm ? xm : null, ym = Om ? 1 : -1, 0 === Ym.length ? null : Ym[mx(null === cm ? -1 : Ym.indexOf(cm), Ym.length, ym)]);
          var Ym, cm, ym;
          if (null === gm) return;
          const em = this.panelMemory.get(gm),
            Fm = nm.filter((mm => mm.panel === gm)),
            bm = null !== (am = Fm.find((mm => mm.element === em && mm.visible))) && void 0 !== am ? am : qx(Fm, (0, lm.e)());
          this.setFocus(bm)
        }
        handlePaging(mm, xm) {
          const Qm = (0, Km.k)("menuPageUp"),
            am = (0, Km.k)("menuPageDown"),
            Xm = this.pageUpTimer.update(mm.isHeld(Qm), xm),
            Om = this.pageDownTimer.update(mm.isHeld(am), xm);
          if (!Xm && !Om) return;
          const nm = Om ? 1 : -1;
          if (!mm.wasPressed(Om ? am : Qm) && this.hasCategories) return;
          if ((mm => {
              const xm = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === xm.length) return !1;
              const Qm = xm.findIndex((mm => mm.classList.contains("Selected"))),
                am = xm[mx(Qm, xm.length, mm)];
              return (0, Nm.m)(am, (0, Nm.z)(am)), !0
            })(nm)) {
            var gm, Ym;
            this.targets.invalidate();
            const mm = null !== (gm = null === (Ym = this.focusTarget) || void 0 === Ym ? void 0 : Ym.scrollGroup) && void 0 !== gm ? gm : null,
              xm = this.readFocusRect();
            return void(this.placeAfterCategory = null !== mm && xm && !this.pointer ? {
              rect: xm,
              scrollGroup: mm
            } : null)
          }
          const {
            targets: cm
          } = this.getTargets(), ym = this.currentTarget(), em = ym && Tx(ym) ? ym : cm.find((mm => Tx(mm) && mm.visible));
          if (!em) return;
          const Fm = ((mm, xm, Qm, am) => {
            if (null === mm.scrollGroup) return null;
            const Xm = Hm(mm.rect),
              Om = Xm.x,
              nm = Xm.y + ("Down" === Qm ? am : -am);
            let gm = null,
              Ym = 1 / 0;
            for (const cm of xm) {
              if (cm.scrollGroup !== mm.scrollGroup || cm.key === mm.key) continue;
              const xm = Hm(cm.rect);
              if ("Down" === Qm ? xm.y <= Xm.y : xm.y >= Xm.y) continue;
              const am = Math.hypot(xm.x - Om, xm.y - nm);
              am < Ym && (gm = cm, Ym = am)
            }
            return gm
          })(em, cm, nm > 0 ? "Down" : "Up", em.scrollContainer.clientHeight);
          this.setFocus(null !== Fm && void 0 !== Fm ? Fm : em)
        }
        handleScroll(mm) {
          var xm, Qm, am, Xm, Om, nm;
          if (!this.scroller.isScrolling(mm.rightStick)) return void this.scroller.reset();
          const {
            targets: gm
          } = this.getTargets(), Ym = this.pointer, cm = !Ym && this.focusTarget && Tx(this.focusTarget) ? this.focusTarget.scrollContainer : null, Km = Ym && (null === (xm = gm.find((mm => mm.clip && vx(mm.clip, Ym)))) || void 0 === xm ? void 0 : xm.scrollContainer), ym = null !== (Qm = null !== (am = null !== (Xm = this.scroller.current()) && void 0 !== Xm ? Xm : Km) && void 0 !== am ? am : cm) && void 0 !== Qm ? Qm : null === (Om = gm.find(Tx)) || void 0 === Om ? void 0 : Om.scrollContainer;
          if (!ym || !this.scroller.step(ym, mm.rightStick, mm.dtMs)) return;
          this.targets.scrolled(ym);
          const em = Ym || (null === (nm = this.focusTarget) || void 0 === nm ? void 0 : nm.scrollContainer) !== ym ? null : this.readFocusRect();
          if (!em) return;
          const Fm = (0, Sm.k)(ym),
            bm = Hm(em);
          if (bm.y < Fm.top || bm.y > Fm.bottom) {
            const mm = this.focusTarget.scrollGroup,
              xm = gx(bm, this.getTargets().targets, (xm => xm.scrollGroup === mm));
            this.setFocus(xm, !1)
          }
        }
        focusContext(mm) {
          const {
            kind: xm,
            idx: Qm
          } = this.focused ? Ax(this.focused) : {
            kind: null,
            idx: null
          }, am = this.focused ? tx(this.focused) : null, Xm = am ? (0, wx.e)(am) : null;
          return {
            kind: xm,
            idx: Qm,
            actionElement: am,
            press: Xm,
            hasPress: null !== Xm,
            hasBack: !(null === Xm || void 0 === Xm || !Xm.back),
            holding: mm.isHolding(),
            slotHasItem: null !== Qm && mm.hasItemAt(Qm)
          }
        }
        handleButtons(mm, xm, Qm) {
          var am, Xm;
          if (!this.activePress || mm.isHeld(this.activePress.button) && (am = this.activePress.target, Xm = this.focused, null !== am.recipe ? Jx(Xm).recipe === am.recipe : Xm === am.element) || this.releasePress(), this.scrollStickClick.update(mm.rightStick, xm), !this.handleHotbarPick(mm, Qm)) {
            for (const [am, Xm] of px) {
              const Om = (0, Km.k)(Xm);
              if (!mm.wasPressed(Om) || "openButton" === am && !Wx()) continue;
              if ("RS" === Om && !this.scrollStickClick.allowsClick(xm)) continue;
              const nm = this.focusContext(Qm),
                gm = Bm(am, nm);
              gm && this.runIntent(gm, nm, Om, Qm)
            }
            this.handleDrop(mm, xm, Qm)
          }
        }
        handleHotbarPick(mm, xm) {
          const Qm = this.hotbarPick;
          if (!Qm) return !1;
          const am = mm.wasPressed((0, Km.k)("inventoryPrimary")) || mm.wasPressed((0, Km.k)("inventoryHotbarSwap"));
          if (!am && !mm.wasPressed((0, Km.k)("inventoryClose")) && !xm.isHolding()) return !(mm.wasPressed((0, Km.k)("inventory")) && Wx());
          const Xm = this.focusTarget;
          am && "hotbar" === (null === Xm || void 0 === Xm ? void 0 : Xm.panel) && null !== Xm.idx && Xm.idx !== Qm.idx && (xm.swapWithHotbar(Xm.idx, Qm.idx), this.afterAction()), this.hotbarPick = null;
          const Om = Qm.element.isConnected ? this.getTargets().byElement.get(Qm.element) : void 0;
          return Om && this.setFocus(Om), !0
        }
        startHotbarPick(mm) {
          var xm;
          const {
            targets: Qm,
            byElement: am
          } = this.getTargets(), Xm = document.querySelector(Ex), Om = null !== (xm = Xm && am.get(Xm)) && void 0 !== xm ? xm : Qm.find((mm => "hotbar" === mm.panel));
          Om && this.focused && (this.hotbarPick = {
            idx: mm,
            element: this.focused
          }, this.setFocus(Om))
        }
        focusKey() {
          return this.focused ? qm(this.focused) : null
        }
        handleDrop(mm, xm, Qm) {
          const am = (0, Km.k)("inventoryDrop");
          if (mm.wasPressed(am)) {
            const mm = (Xm = this.focusContext(Qm)).holding ? {
              kind: "held"
            } : "slot" === Xm.kind && Xm.slotHasItem && null !== Xm.idx ? {
              kind: "slot",
              idx: Xm.idx
            } : null;
            return void(mm && (this.dropFrom(mm, !1, Qm), this.dropLatch.press(mm, this.focusKey(), xm, Dm.e[(0, em.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Xm;
          const Om = this.dropLatch.update(mm.isHeld(am), this.focusKey(), xm);
          Om && ((mm, xm, Qm) => "held" === mm.kind ? xm : !xm && Qm(mm.idx))(Om, Qm.isHolding(), Qm.hasItemAt) && (this.dropFrom(Om, !0, Qm), this.afterAction())
        }
        dropFrom(mm, xm, Qm) {
          "held" === mm.kind ? Qm.dropHeld(xm, this.slotPoint()) : Qm.dropSlot(mm.idx, xm)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (mm => {
            const xm = Hm(mm);
            return {
              clientX: xm.x,
              clientY: xm.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(mm, xm, Qm, am) {
          const Xm = xm.idx,
            Om = xm.actionElement;
          switch (Om && jx.has(mm) && (0, um.z)(Om), mm) {
            case "slotPrimary":
              am.primary(Xm, this.slotPoint());
              break;
            case "slotSecondary":
              am.secondary(Xm, this.slotPoint());
              break;
            case "slotQuickMove":
              am.quickMove(Xm, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Xm);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(xm.press, "pressPrimary" === mm ? "primary" : "secondary", Qm);
              break;
            case "click":
              (0, Nm.m)(Om, (0, Nm.z)(Om));
              break;
            case "openKeyboard":
              (0, Nm.N)(Om) && (0, Nm.L)(Om);
              break;
            case "pressBack":
              xm.press.back();
              break;
            case "cancel":
              am.cancel();
              break;
            case "close":
              return this.releasePress(), void am.close()
          }
          this.afterAction()
        }
        startPress(mm, xm, Qm) {
          this.releasePress(), mm.press(xm) && (this.activePress = {
            handlers: mm,
            button: Qm,
            target: Jx(this.focused)
          })
        }
        releasePress() {
          var mm, xm, Qm;
          null === (mm = this.activePress) || void 0 === mm || null === (xm = (Qm = mm.handlers).release) || void 0 === xm || xm.call(Qm), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(mm) {
          ((mm, xm) => {
            var Qm, am, Xm, Om, nm, gm;
            return mm.showing === xm.showing && mm.kind === xm.kind && mm.holding === xm.holding && mm.slotHasItem === xm.slotHasItem && (null === (Qm = mm.pressHints) || void 0 === Qm ? void 0 : Qm.primary) === (null === (am = xm.pressHints) || void 0 === am ? void 0 : am.primary) && (null === (Xm = mm.pressHints) || void 0 === Xm ? void 0 : Xm.secondary) === (null === (Om = xm.pressHints) || void 0 === Om ? void 0 : Om.secondary) && (null === (nm = mm.pressHints) || void 0 === nm ? void 0 : nm.back) === (null === (gm = xm.pressHints) || void 0 === gm ? void 0 : gm.back) && mm.hasCategories === xm.hasCategories && mm.hasList === xm.hasList && mm.openButtonCloses === xm.openButtonCloses && mm.steppingSlots === xm.steppingSlots && mm.hotbarPicking === xm.hotbarPicking && mm.quickMoveToHotbar === xm.quickMoveToHotbar && mm.dropStackHold === xm.dropStackHold
          })(mm, this.state) || (this.state = mm, cm.k.LK(dx.g, mm))
        }
      },
      Cx = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Rx = Qm(13460),
      Hx = Qm(2299),
      mQ = Qm(454),
      xQ = Qm(2162),
      QQ = Qm(1351),
      aQ = Qm(1361),
      XQ = Qm(2724),
      OQ = Qm(5140),
      nQ = Qm(5094),
      gQ = Qm(12938);
    const YQ = "[data-pad-secondary]",
      vQ = mm => mm instanceof HTMLElement && (0, Mm.q)(mm) && !(0, Mm.x)(mm),
      cQ = mm => {
        const xm = mm.querySelector(YQ);
        if (xm && vQ(xm)) return xm;
        for (const Xm of null !== (Qm = null === (am = mm.parentElement) || void 0 === am ? void 0 : am.children) && void 0 !== Qm ? Qm : []) {
          var Qm, am;
          if (Xm !== mm && Xm.matches(YQ) && vQ(Xm)) return Xm
        }
        return null
      },
      KQ = (mm, xm, Qm, am) => Math.max(0, Math.max(mm, Qm) - Math.min(xm, am)),
      yQ = (mm, xm, Qm, am) => Math.max(0, Math.min(xm, am) - Math.max(mm, Qm)),
      eQ = (mm, xm, Qm) => {
        const am = (mm.left + mm.right) / 2,
          Xm = (mm.top + mm.bottom) / 2,
          Om = (xm.left + xm.right) / 2,
          nm = (xm.top + xm.bottom) / 2;
        if ("Left" === Qm || "Right" === Qm) {
          const gm = "Right" === Qm ? 1 : -1;
          return {
            forwardGap: "Right" === Qm ? xm.left - mm.right : mm.left - xm.right,
            centreForward: (Om - am) * gm,
            sidewaysGap: KQ(mm.top, mm.bottom, xm.top, xm.bottom),
            sidewaysOverlap: yQ(mm.top, mm.bottom, xm.top, xm.bottom),
            centreSideways: Math.abs(nm - Xm),
            startSideways: Math.abs(xm.top - mm.top),
            fromSidewaysSize: mm.bottom - mm.top,
            toSidewaysSize: xm.bottom - xm.top,
            toLength: xm.right - xm.left
          }
        }
        const gm = "Down" === Qm ? 1 : -1;
        return {
          forwardGap: "Down" === Qm ? xm.top - mm.bottom : mm.top - xm.bottom,
          centreForward: (nm - Xm) * gm,
          sidewaysGap: KQ(mm.left, mm.right, xm.left, xm.right),
          sidewaysOverlap: yQ(mm.left, mm.right, xm.left, xm.right),
          centreSideways: Math.abs(Om - am),
          startSideways: Math.abs(xm.left - mm.left),
          fromSidewaysSize: mm.right - mm.left,
          toSidewaysSize: xm.right - xm.left,
          toLength: xm.bottom - xm.top
        }
      },
      FQ = mm => mm.centreForward > .5 && mm.forwardGap >= -mm.toLength / 2,
      bQ = mm => {
        const xm = mm.sidewaysOverlap > 0 ? 0 : 2 * mm.fromSidewaysSize,
          Qm = mm.fromSidewaysSize > 1.5 * mm.toSidewaysSize ? mm.startSideways : mm.centreSideways;
        return Math.max(0, mm.forwardGap) + 3 * mm.sidewaysGap + xm + .1 * Qm
      },
      VQ = (mm, xm) => yQ(mm.top, mm.bottom, xm.top, xm.bottom) > 0 || xm.bottom - xm.top > xm.right - xm.left,
      DQ = (mm, xm, Qm, am, Xm, Om) => {
        const nm = Xm ? PQ(mm, xm, Qm, Xm) : new Set,
          gm = JQ(mm, xm, Qm, nm);
        return gm < 0 && nm.size > 0 && Om ? uQ(mm, xm, Qm, Om) : am && gm >= 0 ? tQ(mm, xm, Qm, am, gm, nm) : gm
      },
      uQ = (mm, xm, Qm, am) => {
        const Xm = new Set,
          Om = JQ(mm, xm, "Up", Xm) >= 0,
          nm = JQ(mm, xm, "Down", Xm) >= 0,
          gm = new Set;
        return xm.forEach(((xm, Qm) => {
          const Xm = xm.top + xm.bottom < mm.top + mm.bottom;
          am[Qm] && !(Xm ? Om : nm) || gm.add(Qm)
        })), JQ(mm, xm, Qm, gm)
      },
      PQ = (mm, xm, Qm, am) => {
        const Xm = new Set;
        return "Left" !== Qm && "Right" !== Qm || xm.forEach(((xm, Qm) => {
          am[Qm] && yQ(mm.top, mm.bottom, xm.top, xm.bottom) <= 0 && Xm.add(Qm)
        })), Xm
      },
      tQ = (mm, xm, Qm, am, Xm, Om) => {
        const nm = eQ(mm, xm[Xm], Qm).forwardGap;
        let gm = Xm,
          Ym = am[Xm],
          cm = 1 / 0;
        return xm.forEach(((xm, Km) => {
          const ym = am[Km];
          if (Om.has(Km) || ym < Ym || ym === Ym && gm === Xm) return;
          const em = eQ(mm, xm, Qm);
          if (!FQ(em) || em.forwardGap < 0 || em.forwardGap >= nm) return;
          const Fm = bQ(em);
          (ym > Ym || Fm < cm) && (gm = Km, Ym = ym, cm = Fm)
        })), gm
      },
      JQ = (mm, xm, Qm, am) => {
        let Xm = -1,
          Om = 1 / 0;
        if (xm.forEach(((xm, nm) => {
            const gm = ((mm, xm, Qm) => {
              const am = eQ(mm, xm, Qm);
              if (!FQ(am)) return null;
              const Xm = Math.max(0, am.forwardGap);
              return am.sidewaysOverlap <= 0 && am.sidewaysGap > 2 * (Xm + 1) ? null : bQ(am)
            })(mm, xm, Qm);
            null !== gm && gm < Om && !am.has(nm) && (Om = gm, Xm = nm)
          })), Xm < 0) return -1;
        const nm = xm[Xm],
          gm = eQ(mm, nm, Qm).forwardGap;
        let Ym = gm,
          cm = Xm;
        return xm.forEach(((xm, Om) => {
          if (Om === Xm || am.has(Om) || !((mm, xm, Qm) => {
              const am = "Left" === Qm || "Right" === Qm,
                Xm = am ? yQ(mm.top, mm.bottom, xm.top, xm.bottom) : yQ(mm.left, mm.right, xm.left, xm.right),
                Om = am ? Math.min(mm.bottom - mm.top, xm.bottom - xm.top) : Math.min(mm.right - mm.left, xm.right - xm.left);
              return Xm > 0 && Xm >= Om / 2
            })(xm, nm, Qm)) return;
          const Km = eQ(mm, xm, Qm);
          FQ(Km) && Km.forwardGap + Km.toLength <= gm + 1 && Km.forwardGap < Ym && (Ym = Km.forwardGap, cm = Om)
        })), cm
      },
      AQ = (mm, xm) => {
        let Qm = -1,
          am = 1 / 0;
        return xm.forEach(((xm, Xm) => {
          const Om = Math.max(xm.left - mm.x, 0, mm.x - xm.right),
            nm = Math.max(xm.top - mm.y, 0, mm.y - xm.bottom),
            gm = Math.hypot(Om, nm);
          gm < am && (am = gm, Qm = Xm)
        })), Qm
      },
      ZQ = (mm, xm) => {
        const Qm = Math.min(mm.bottom - mm.top, xm.bottom - xm.top) / 2;
        return Math.abs(mm.top - xm.top) > Qm ? mm.top - xm.top : mm.left - xm.left
      },
      kQ = mm => {
        let xm = -1;
        for (let Qm = 0; Qm < mm.length; Qm++)(xm < 0 || ZQ(mm[Qm], mm[xm]) < 0) && (xm = Qm);
        return xm
      };
    var oQ = Qm(2314),
      SQ = Qm(13469),
      TQ = Qm(13477);
    const rQ = mm => {
        if ("death" !== mm || "inGame" !== Ym.e.get("gameState") || "off" === (0, em.g)().quickChat || null === (0, oQ.b)()) return !1;
        const xm = (0, Km.k)("chat");
        return xm !== (0, Km.k)("menuConfirm") && xm !== (0, Km.k)("menuBack")
      },
      dQ = new SQ.d;
    var sQ = Qm(7305),
      GQ = Qm(13482),
      fQ = Qm(13486);
    const hQ = mm => {
        let xm = null;
        for (const Qm of mm.querySelectorAll("[data-pad-tabs]"))(0, Mm.q)(Qm) && (!xm || Number(Qm.dataset.padTabs) < Number(xm.dataset.padTabs)) && (xm = Qm);
        return xm
      },
      UQ = (mm, xm, Qm, am) => {
        mm.focusWhenFound((() => {
          const Xm = mm.pickInitial(xm);
          if (Xm && !Qm.has(Xm) && (null === am || void 0 === am || !am.contains(Xm))) return Xm;
          const Om = ((mm, xm) => {
              const Qm = xm => mm.getEnabledCandidates(xm).filter((mm => !mm.closest("[data-pad-tabs]")));
              for (const am of (0, Mm.g)(xm)) {
                const mm = Qm(am);
                if (mm.length > 0) return mm
              }
              return Qm(xm)
            })(mm, xm).filter((mm => !Qm.has(mm))),
            nm = kQ(Om.map((mm => mm.getBoundingClientRect())));
          return nm >= 0 ? Om[nm] : null
        }), 3e3)
      },
      NQ = (mm, xm, Qm, am) => {
        var Xm;
        const Om = ((mm, xm) => {
          if (0 === mm.length) return null;
          const Qm = mm.findIndex((mm => "true" === mm.dataset.padSelected));
          return Qm < 0 ? xm > 0 ? mm[0] : mm[mm.length - 1] : mm[(Qm + xm + mm.length) % mm.length]
        })([...Qm.querySelectorAll("[data-pad-tab]")].filter((mm => (0, Mm.q)(mm) && !(0, Mm.x)(mm))), am);
        if (!Om) return;
        const nm = null !== (Xm = null === mm || void 0 === mm ? void 0 : mm.getFocused()) && void 0 !== Xm ? Xm : null,
          gm = !(null === nm || void 0 === nm || !nm.isConnected) && Qm.contains(nm),
          Ym = mm && !gm ? new Set(mm.getEnabledCandidates(xm)) : null;
        (0, Nm.d)(Om), mm && (Ym ? UQ(mm, xm, Ym, Qm) : mm.setFocus(Om, {
          byUser: !0
        }))
      },
      wQ = mm => {
        var xm;
        const Qm = (0, Sm.k)(null !== (xm = (0, Sm.i)(mm, "x")) && void 0 !== xm ? xm : mm),
          am = (0, Mm.f)(mm).filter((mm => !(0, Mm.x)(mm))),
          Xm = am.filter((mm => (0, Sm.q)(mm.getBoundingClientRect(), Qm)));
        return (Xm.length > 0 ? Xm : am).sort(((mm, xm) => ZQ(mm.getBoundingClientRect(), xm.getBoundingClientRect())))
      },
      IQ = (mm, xm, Qm) => {
        const am = [...xm.querySelectorAll("[data-pad-row]")].filter(Mm.q),
          Xm = mm.getFocused(),
          Om = Xm ? am.findIndex((mm => mm.contains(Xm))) : -1;
        let nm = 0,
          gm = Qm > 0 ? 0 : am.length - 1;
        if (Om >= 0 && Xm) nm = Math.max(0, wQ(am[Om]).indexOf(Xm)), gm = Om + Qm;
        else if (Xm) {
          const mm = Xm.getBoundingClientRect(),
            xm = am.map((xm => {
              const am = xm.getBoundingClientRect();
              return Qm > 0 ? am.top >= mm.top : am.bottom <= mm.bottom
            }));
          gm = Qm > 0 ? xm.indexOf(!0) : xm.lastIndexOf(!0)
        }
        for (let Ym = gm; Ym >= 0 && Ym < am.length; Ym += Qm) {
          const xm = wQ(am[Ym]);
          if (xm.length > 0) return void mm.setFocus(xm[Math.min(nm, xm.length - 1)], {
            byUser: !0
          })
        }
      },
      EQ = (mm, xm, Qm) => {
        var am, Xm;
        const Om = null !== (am = null === mm || void 0 === mm ? void 0 : mm.getFocused()) && void 0 !== am ? am : null,
          nm = null !== Om && void 0 !== Om && Om.closest("[data-pad-row]") ? "x" : "y",
          gm = null !== (Xm = Om ? (0, Sm.i)(Om, nm, xm) : null) && void 0 !== Xm ? Xm : (0, Sm.g)(xm, nm);
        if (!gm) return;
        const Ym = Om ? (0, Nm.z)(Om) : null;
        if ((0, Sm.t)(gm, nm, Qm * ("y" === nm ? gm.clientHeight : gm.clientWidth) * .85), !mm || !Ym) return;
        const cm = (0, Sm.k)(gm),
          Km = mm.getEnabledCandidates(xm).filter((mm => gm.contains(mm) && (0, Sm.q)(mm.getBoundingClientRect(), cm))),
          ym = AQ(Ym, Km.map((mm => mm.getBoundingClientRect())));
        ym >= 0 && mm.setFocus(Km[ym], {
          scroll: !1,
          byUser: !0
        })
      };
    let BQ = null;
    const pQ = (mm, xm) => {
        var Qm, am;
        const Xm = xm.querySelector("[data-pad-friends-column]"),
          Om = mm.getFocused();
        if (!Xm || !Om || !Xm.contains(Om)) return !1;
        const nm = mm.getEnabledCandidates(xm).filter((mm => !Xm.contains(mm))),
          gm = AQ((0, Nm.z)(Om), nm.map((mm => mm.getBoundingClientRect()))),
          Ym = null === (Qm = BQ) || void 0 === Qm ? void 0 : Qm.deref();
        return mm.setFocus(null !== Ym && void 0 !== Ym && Ym.isConnected ? Ym : null !== (am = nm[gm]) && void 0 !== am ? am : null, {
          byUser: !0
        }), !0
      },
      lQ = mm => {
        const xm = (0, Km.k)(mm);
        return (0, bm.J)(xm) || gQ.t.some((mm => (0, Km.k)(mm) === xm)) ? null : xm
      },
      MQ = (mm, xm) => {
        const Qm = lQ(xm);
        return null !== Qm && mm.wasPressed(Qm)
      },
      iQ = () => ((0, Rx.e)(), (0, fQ.b)("padMenuShortcut")),
      WQ = () => (0, OQ.h)(Ym.e.get("gameState"), {
        lobbyLeaderboardInfo: XQ.d.get("lobbyLeaderboardInfo"),
        lobbyManage: XQ.d.get("lobbyManage")
      }),
      jQ = mm => null !== mm.closest(".Dropdown-root") || null !== mm.querySelector(".Dropdown-root.is-open"),
      qQ = mm => null !== (0, GQ.e)() && "popup" !== mm.layer.kind && !hQ(mm.root) && !jQ(mm.root),
      zQ = (0, Vm.d)(bm.eb),
      LQ = (0, Vm.d)(bm.eb),
      CQ = (mm, xm, Qm) => {
        if (((mm, xm) => {
            const Qm = (0, Km.k)("chat");
            return rQ(xm) && mm.isHeld(Qm) ? "hold" === dQ.update(mm.wasPressed(Qm), mm.isHeld(Qm), performance.now(), Dm.e[(0, em.g)().tapHoldTime].wheelMs) && (ym.e.consumeButton(Qm), cm.k.LK(TQ.l), !0) : (dQ.release(), !1)
          })(xm, Qm.layer.kind)) return !0;
        const am = Qm.root;
        for (const [nm, gm] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (xm.wasPressed((0, Km.k)(nm))) {
            const xm = jQ(am) ? null : hQ(am);
            if (xm) NQ(mm, am, xm, gm);
            else if (qQ(Qm)) {
              var Xm;
              const xm = mm ? new Set(mm.getEnabledCandidates(am)) : null;
              null !== (Xm = (0, GQ.e)()) && void 0 !== Xm && Xm(gm) && mm && xm && UQ(mm, am, xm, null)
            } else mm && IQ(mm, am, gm);
            return !0
          } for (const [nm, gm, Ym] of [
            ["menuPageUp", -1, zQ],
            ["menuPageDown", 1, LQ]
          ]) {
          const Qm = (0, Km.k)(nm);
          if (xm.wasPressed(Qm) && Ym.reset(), Ym.update(xm.isHeld(Qm), performance.now())) return EQ(mm, am, gm), !0
        }
        const Om = "popup" === Qm.layer.kind;
        if (MQ(xm, "pause")) return Om || (0, xQ.v)() && "menu" !== Qm.layer.kind || (0, sQ.d)(iQ()), !0;
        if (MQ(xm, "leaderboard")) {
          if ("home" === Qm.layer.kind)(mm => {
            const xm = [...mm.querySelectorAll("[data-pad-notifications]")].find(Mm.q);
            xm && (0, Nm.d)(xm)
          })(am);
          else if (!Om) {
            const xm = WQ(),
              Qm = xm ? (0, nQ.u)() : null,
              Xm = mm && xm && null === Qm && (0, aQ.u)(QQ.d.stack()) ? new Set(mm.getEnabledCandidates(am)) : null;
            (0, xQ.O)(iQ(), xm, Qm), mm && Xm && UQ(mm, am, Xm, null)
          }
          return !0
        }
        return !1
      },
      RQ = (mm, xm, Qm) => {
        if (CQ(mm, xm, Qm)) return !0;
        const am = "home" === Qm.layer.kind;
        if (xm.wasPressed((0, Km.k)("menuSecondary"))) {
          const xm = mm.getFocused(),
            Xm = xm ? cQ(xm) : null;
          if (Xm) return (0, Nm.d)(Xm), !0;
          if (am) {
            const xm = Qm.root.querySelector("[data-pad-search] input");
            return xm && (0, Mm.t)(xm, Qm.root) ? (mm.setFocus(xm, {
              byUser: !0
            }), (0, Nm.d)(xm)) : Ym.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!am || !MQ(xm, "inventory")) && (((mm, xm) => {
          var Qm, am;
          const Xm = xm.querySelector("[data-pad-friends-column]");
          if (!Xm || !(0, Mm.q)(Xm)) return void(0, xQ.M)((0, fQ.b)("padMenuShortcut"), mQ.r.SOCIAL);
          if (pQ(mm, xm)) return;
          const Om = null !== (Qm = null === (am = Xm.querySelector("[data-pad-friends-start]")) || void 0 === am ? void 0 : am.getBoundingClientRect().top) && void 0 !== Qm ? Qm : -1 / 0,
            nm = mm.getEnabledCandidates(Xm),
            gm = nm.filter((mm => mm.getBoundingClientRect().top >= Om)),
            Ym = gm.length > 0 ? gm : nm,
            cm = kQ(Ym.map((mm => mm.getBoundingClientRect())));
          mm.setFocus(cm >= 0 ? Ym[cm] : null, {
            byUser: !0
          })
        })(mm, Qm.root), !0)
      },
      HQ = mm => {
        var xm, Qm, am;
        const Xm = (0, Nm.D)(mm);
        if (null !== Xm) return Xm;
        const Om = (null !== (xm = null !== (Qm = null !== (am = mm.getAttribute("aria-label")) && void 0 !== am ? am : mm.getAttribute("title")) && void 0 !== Qm ? Qm : mm.textContent) && void 0 !== xm ? xm : "").replace(/\s+/g, " ").trim();
        return Om ? `${mm.tagName}:${Om.slice(0,100)}` : null
      };
    class ma {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(mm) {
        const xm = this.history.indexOf(mm);
        if (xm >= 0) {
          for (const mm of this.history.splice(xm + 1)) this.remembered.delete(mm);
          return !0
        }
        return this.remembered.delete(mm), this.history.push(mm), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(mm) {
        this.remembered.delete(mm);
        const xm = this.history.indexOf(mm);
        xm >= 0 && this.history.splice(xm, 1)
      }
      remember(mm, xm, Qm, am) {
        const Xm = HQ(xm),
          Om = (0, Nm.D)(xm),
          nm = null !== Om && ((mm, xm) => {
            let Qm = 0;
            for (const am of mm.querySelectorAll("[data-pad-key], [href]"))
              if ((am.getAttribute("data-pad-key") === xm || am.getAttribute("href") === xm) && (Qm++, Qm > 1)) return !0;
            return !1
          })(Qm, Om) ? Math.max(0, this.twins(am(), Om).indexOf(xm)) : 0;
        this.remembered.set(mm, {
          element: new WeakRef(xm),
          identity: Xm,
          ordinal: nm
        })
      }
      has(mm) {
        return this.remembered.has(mm)
      }
      recall(mm, xm) {
        var Qm, am;
        const Xm = this.remembered.get(mm);
        if (!Xm) return null;
        const Om = Xm.element.deref();
        if (Om && xm.includes(Om)) return Om;
        if (null === Xm.identity) return null;
        const nm = this.twins(xm, Xm.identity);
        return null !== (Qm = null !== (am = nm[Xm.ordinal]) && void 0 !== am ? am : nm[0]) && void 0 !== Qm ? Qm : null
      }
      twins(mm, xm) {
        return mm.filter((mm => HQ(mm) === xm))
      }
    }
    var xa = Qm(13495);
    const Qa = () => {
        var mm, xm;
        return null !== (mm = null === (xm = (0, xa.f)()) || void 0 === xm ? void 0 : xm.root) && void 0 !== mm ? mm : null
      },
      aa = mm => mm ? {
        ...mm,
        root: Qa()
      } : null;
    let Xa = null,
      Oa = null,
      na = (0, em.g)().menuNavigation,
      ga = null;
    const Ya = new Am;
    let va = null;
    cm.k.subscribe(em.e, (() => {
      const mm = (0, em.g)().menuNavigation;
      mm !== na && (na = mm, Xa = null, Oa = null)
    }));
    const ca = () => {
        var mm;
        return null !== (mm = Xa) && void 0 !== mm ? mm : (0, em.g)().menuNavigation
      },
      Ka = mm => {
        if (ba()) {
          if (ga = aa(mm), "hybrid" === ca()) return Ya.lock(), void(Oa = Oa ? null : Qa());
          Xa = "focus" === ca() ? "cursor" : "focus"
        }
      },
      ya = () => {
        const mm = ga;
        return ga = null, mm
      };
    let ea = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Fa = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Qm = ea.root === mm,
          am = Qm ? ea.firstSeenMs : xm,
          Xm = ea.has || xm - am > 1e3;
        return (!Qm || !Xm || xm - ea.atMs > 250) && (ea = {
          root: mm,
          firstSeenMs: am,
          atMs: xm,
          has: (0, Mm.k)(mm)
        }), ea.has
      },
      ba = () => {
        const mm = Qa();
        return null !== mm && Fa(mm)
      },
      Va = () => {
        const mm = (0, xa.f)();
        return Oa && (null === mm || void 0 === mm ? void 0 : mm.root) !== Oa && (Oa = null), (mm => {
          let {
            mode: xm,
            hasLayer: Qm,
            hasCandidates: am,
            hybridCursorEngaged: Xm
          } = mm;
          return Qm ? "cursor" !== xm && am() ? "hybrid" === xm && Xm ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ca(),
          hasLayer: null !== mm,
          hasCandidates: () => null !== mm && Fa(mm.root),
          hybridCursorEngaged: null !== Oa
        })
      },
      Da = () => "hybrid" === ca() && ba(),
      ua = "pad-focused";
    var Pa = Qm(7668),
      ta = Qm(11124);
    const Ja = "[data-pad-destructive]",
      Aa = `${Ja}, [data-pad-back]`,
      Za = mm => ({
        rect: mm.getBoundingClientRect(),
        destructive: mm.matches(Ja),
        closes: null !== mm.closest("[data-pad-close-button]"),
        unavailable: mm.matches("[data-pad-unavailable]")
      }),
      ka = mm => {
        let {
          destructive: xm,
          closes: Qm,
          unavailable: am
        } = mm;
        return xm ? Qm ? 2 : 3 : am ? 1 : 0
      },
      oa = mm => {
        let xm = -1;
        for (let Qm = 0; Qm < mm.length; Qm++) {
          if (xm < 0) {
            xm = Qm;
            continue
          }
          const am = mm[Qm],
            Xm = mm[xm];
          ka(am) === ka(Xm) ? ZQ(am.rect, Xm.rect) < 0 && (xm = Qm) : ka(am) < ka(Xm) && (xm = Qm)
        }
        return xm
      },
      Sa = "[data-pad-tabs]",
      Ta = "[data-pad-tab]",
      ra = (mm, xm) => {
        const Qm = mm.querySelector(`${Ta}[data-pad-selected='true']`);
        return Qm && xm.includes(Qm) ? Qm : null
      },
      da = (mm, xm) => {
        for (let Qm = mm.parentElement; Qm && xm.contains(Qm); Qm = Qm.parentElement)
          for (const xm of Qm.querySelectorAll("[data-pad-tab-panel]"))
            if (!xm.contains(mm)) return xm;
        return null
      };
    class sa {
      constructor() {
        this.contentReturn = null
      }
      redirect(mm, xm, Qm, am) {
        var Xm, Om;
        const nm = mm.closest(Sa),
          gm = xm.closest(Sa);
        var Ym;
        if (gm && gm !== nm) return nm || (this.contentReturn = new WeakRef(mm)), null !== (Ym = ra(gm, Qm)) && void 0 !== Ym ? Ym : xm;
        const cm = nm && !gm ? da(nm, am) : null;
        if (null === cm || void 0 === cm || !cm.contains(xm)) return xm;
        const Km = null === (Xm = this.contentReturn) || void 0 === Xm ? void 0 : Xm.deref();
        return Km && cm.contains(Km) && Qm.includes(Km) ? Km : null !== (Om = this.pickRegionStart(cm, (0, Sm.i)(xm, "y", am), Qm)) && void 0 !== Om ? Om : xm
      }
      findTabContent(mm, xm, Qm) {
        const am = mm.closest(Sa);
        if (!am || !mm.matches(Ta) || am.contains(xm)) return null;
        const Xm = da(am, Qm);
        return null !== Xm && void 0 !== Xm && Xm.contains(xm) ? Xm : null
      }
      pickContentStart(mm, xm, Qm) {
        return this.contentReturn = null, this.pickRegionStart(mm, (0, Sm.i)(mm, "y", Qm), xm)
      }
      backToStrip(mm, xm, Qm) {
        if (mm.closest(Sa)) return null;
        const am = hQ(Qm);
        for (const Om of Qm.querySelectorAll(Sa)) {
          var Xm;
          if (Number(Om.dataset.padTabs) <= 1 || Om === am) continue;
          const nm = ra(Om, xm);
          if (nm && null !== (Xm = da(Om, Qm)) && void 0 !== Xm && Xm.contains(mm)) return this.contentReturn = new WeakRef(mm), nm
        }
        return null
      }
      pickRegionStart(mm, xm, Qm) {
        const am = (0, Sm.k)(xm),
          Xm = mm => {
            const xm = Qm.filter((xm => mm.contains(xm) && !xm.closest(Sa) && (0, Sm.q)(xm.getBoundingClientRect(), am))),
              Xm = oa(xm.map(Za));
            return Xm >= 0 ? xm[Xm] : null
          };
        for (const Om of (0, Mm.g)(mm)) {
          const mm = Xm(Om);
          if (mm) return mm
        }
        for (const Om of mm.querySelectorAll(Sa)) {
          const mm = ra(Om, Qm);
          if (mm) return mm
        }
        return Xm(mm)
      }
    }
    const Ga = "[data-pad-default-focus], .Dropdown-option.is-selected",
      fa = ".Dropdown-root.is-open > .Dropdown-menu",
      ha = "[data-pad-no-step-in]",
      Ua = "[data-pad-tabs]",
      Na = "[data-pad-press-area]",
      wa = mm => {
        let xm = mm;
        for (let Qm = 0; xm && Qm <= 4; Qm++, xm = xm.parentElement) {
          const Qm = xm.querySelector(".CircleInfo");
          if (Qm) return xm === mm || xm.querySelectorAll(Mm.c).length <= 1 ? Qm : null;
          if (xm !== mm && xm.querySelectorAll(Mm.c).length > 1) return null
        }
        return null
      },
      Ia = (mm, xm, Qm) => {
        (0, Nm.o)(mm, xm, Qm);
        const am = null !== mm && void 0 !== mm && mm.isConnected ? wa(mm) : null,
          Xm = wa(xm);
        am !== Xm && (0, Nm.o)(am, Xm, Xm ? (0, Nm.z)(Xm) : Qm, {
          leaveBelow: mm,
          enterBelow: xm
        })
      },
      Ea = mm => mm.getBoundingClientRect(),
      Ba = (mm, xm, Qm) => {
        const am = new Set(Qm);
        for (let Xm = mm; Xm; Xm = Xm === xm ? null : Xm.parentElement)
          if (am.has(Xm)) return Xm;
        return null
      },
      pa = (mm, xm) => !mm.root || mm.root === xm || xm.matches(fa) && mm.root.contains(xm);
    const la = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new ma, this.tabStripNav = new sa, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Vm.d)(bm.v), this.dpadRepeats = new Map(bm.C.map((mm => [mm, (0, Vm.d)(bm.G)]))), this.stickRepeat = new bm.e((0, Vm.d)(bm.ib)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const mm = ym.e.register({
            name: "focus",
            isActive: () => (0, Fm.h)() && "focus" === Va(),
            onFrame: mm => {
              this.onFrame(mm)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: mm => (0, ym.i)(mm) || mm === (0, Km.k)("menuConfirm") && (0, Nm.H)((0, Fm.c)())
          }),
          xm = (0, xa.g)((mm => {
            const xm = (0, xa.k)(mm);
            null === mm.memoryKey && this.memory.forget(xm), xm === this.layerKey && (this.layerKey = null)
          }));
        let Qm = -1 / 0;
        const am = nm.i.onFrame((mm => {
            (0, Fm.h)() || mm.timestampMs - Qm < 100 || (Qm = mm.timestampMs, (0, xa.f)())
          })),
          Xm = mm => {
            mm.isTrusted && mm.target instanceof Element && nm.i.getActivePad() && this.noteChosenStop(mm.target)
          };
        return document.addEventListener("click", Xm, !0), () => {
          mm(), xm(), am(), document.removeEventListener("click", Xm, !0), this.deactivate()
        }
      }
      noteChosenStop(mm) {
        var xm, Qm;
        const am = (0, xa.f)();
        if (!am || !am.root.contains(mm)) return;
        const Xm = null !== (xm = null === (Qm = mm.closest(".Dropdown-root")) || void 0 === Qm ? void 0 : Qm.querySelector(".Dropdown-control")) && void 0 !== xm ? xm : mm,
          Om = Ba(Xm, am.root, this.getEnabledCandidates(am.root));
        if (!Om) return;
        const nm = (0, xa.k)(am.layer);
        nm === this.layerKey && am.root === this.layerRoot || this.beginLayer(am, nm), this.wasActive ? this.setFocus(Om, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Om, this.lastFocusedCentre = (0, Nm.z)(Om), this.rememberFocus(Om), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
      deactivate() {
        var mm;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const mm of this.dpadRepeats.values()) mm.reset();
          this.stickRepeat.reset(), null !== (mm = this.focused) && void 0 !== mm && mm.isConnected && Ia(this.focused, null, (0, Nm.z)(this.focused)), this.notify()
        }
      }
      setFocus(mm) {
        var xm;
        let {
          scroll: Qm = !0,
          byUser: am = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (am && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), mm === this.focused) return;
        const Xm = null !== (xm = this.focused) && void 0 !== xm && xm.isConnected ? this.focused : null;
        if (this.focused = mm, mm) {
          Qm && (mm.classList.add(ua), mm.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), am && ((mm, xm) => {
            const Qm = xm.closest("[data-pad-friends-column]");
            Qm && mm && !Qm.contains(mm) && (BQ = new WeakRef(mm))
          })(Xm, mm);
          const xm = (0, Nm.z)(mm);
          this.lastFocusedCentre = xm, this.movedInLayer && this.rememberFocus(mm), Ia(Xm, mm, xm), "false" === mm.getAttribute("aria-pressed") && mm.closest("[data-pad-select-on-focus]") && (0, Nm.d)(mm)
        } else Xm && Ia(Xm, null, (0, Nm.z)(Xm));
        this.notify()
      }
      rememberFocus(mm) {
        const xm = this.layerRoot;
        this.layerKey && xm && this.memory.remember(this.layerKey, mm, xm, (() => this.getEnabledCandidates(xm)))
      }
      noteCursorActivation(mm) {
        const xm = (0, xa.f)();
        if (!xm || !xm.root.contains(mm)) return;
        const Qm = this.getEnabledCandidates(xm.root),
          am = new Set(Qm);
        let Xm = mm;
        for (; Xm && !am.has(Xm);) Xm = Xm === xm.root ? null : Xm.parentElement;
        if (!(Xm instanceof HTMLElement)) return;
        const Om = (0, xa.k)(xm.layer);
        this.memory.enter(Om), this.memory.remember(Om, Xm, xm.root, (() => Qm))
      }
      notePageEnteredByCursor(mm) {
        return this.memory.enter(mm)
      }
      recallStop(mm, xm) {
        return this.findRemembered(mm, xm)
      }
      focusWhenFound(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: mm,
          untilMs: performance.now() + xm,
          holdWhile: Qm
        }
      }
      getEnabledCandidates(mm) {
        return (0, Mm.f)(mm).filter((mm => !(0, Mm.x)(mm)))
      }
      onFrame(mm) {
        var xm;
        const Qm = (0, xa.f)();
        if (!Qm) return;
        const am = null !== (xm = this.findOpenDropdown(Qm)) && void 0 !== xm ? xm : Qm,
          Xm = performance.now(),
          Om = (0, xa.k)(am.layer);
        if (Om !== this.layerKey || am.root !== this.layerRoot) {
          const xm = this.focused;
          if (null !== this.layerKey && am.root === this.layerRoot && xm && (0, Mm.t)(xm, am.root)) this.continueLayer(Om, xm), this.wasActive || this.resume(am.root, Xm);
          else {
            const xm = !this.wasActive && !mm.wokeDevice,
              nm = "death" === this.layerKind || xm,
              gm = this.enterLayer(am, Om);
            "popup" !== am.layer.kind || am !== Qm || gm ? "menu" === am.layer.kind && nm && "inGame" === Ym.e.get("gameState") && !(0, Rx.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Xm + Pa.d) : (this.pressGuardExtends = xm, this.pressGuardUntilMs = Xm + (xm ? Pa.d : nm ? 500 : 250))
          }
        } else this.wasActive || this.resume(am.root, Xm);
        if (this.layerKind = am.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), mm.wokeDevice && this.focusPointedStop(am.root), this.validateFocus(am, Xm), Xm < this.pressGuardUntilMs && this.pressGuardExtends && (mm.wasPressed((0, Km.k)("menuConfirm")) || mm.wasPressed((0, Km.k)("menuBack"))) && (this.pressGuardUntilMs = Xm + Pa.d), Xm >= this.pressGuardUntilMs && this.handleButtons(mm, am)) return;
        const nm = "hybrid" === ca();
        if (nm && (mm => {
            const xm = Qa();
            return xm !== va && (va = xm, Ya.lock()), Ya.update(mm, (0, em.g)().moveDeadzone)
          })(mm.leftStick)) return gm = this.getHandoff(), ga = aa(gm), Oa = Qa(), void ym.e.handOffHeldInput();
        var gm;
        this.handleDirections(mm, am, Xm, !nm), this.handleScroll(mm, am)
      }
      findOpenDropdown(mm) {
        const xm = mm.root.querySelector(fa);
        if (!xm || !(0, Mm.q)(xm)) return null;
        let Qm = this.dropdownLayers.get(xm);
        return Qm || (this.dropdownLayerCounter++, Qm = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: mm.layer.kind,
          getRoot: () => xm,
          close: () => {
            (0, Nm.k)(xm)
          },
          memoryKey: null
        }, this.dropdownLayers.set(xm, Qm)), {
          layer: Qm,
          root: xm,
          order: mm.order
        }
      }
      focusPointedStop(mm) {
        const xm = (0, Fm.c)(),
          Qm = xm ? document.elementFromPoint(xm.x, xm.y) : null;
        if (!Qm || !mm.contains(Qm)) return;
        const am = Ba(Qm, mm, this.getEnabledCandidates(mm));
        am && this.setFocus(am, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(mm, xm) {
        const Qm = this.beginLayer(mm, xm),
          am = ya();
        return am && pa(am, mm.root) ? (this.takeOver(mm.root, am, this.enteredLayerAtMs), Qm) : (this.restoreLayerFocus(mm.root, Qm), Qm)
      }
      beginLayer(mm, xm) {
        return this.layerKey = xm, this.layerRoot = mm.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(xm)
      }
      restoreLayerFocus(mm, xm) {
        const Qm = xm && this.layerKey ? this.findRemembered(mm, this.layerKey) : null;
        this.restoredFromMemory = null !== Qm, this.setFocus(null !== Qm && void 0 !== Qm ? Qm : this.pickInitial(mm, {
          waitForContent: !0
        }))
      }
      continueLayer(mm, xm) {
        this.layerKey = mm;
        const Qm = this.memory.enter(mm);
        this.restoreOnFocusLoss = Qm, this.movedInLayer && !Qm && this.rememberFocus(xm)
      }
      resume(mm, xm) {
        var Qm;
        const am = ya();
        am && pa(am, mm) ? this.takeOver(mm, am, xm) : null !== (Qm = this.focused) && void 0 !== Qm && Qm.isConnected && Ia(null, this.focused, (0, Nm.z)(this.focused))
      }
      pickPreferred(mm) {
        var xm;
        return null !== (xm = this.layerKey ? this.findRemembered(mm, this.layerKey) : null) && void 0 !== xm ? xm : this.pickInitial(mm, {
          waitForContent: !0
        })
      }
      findRemembered(mm, xm) {
        return this.memory.has(xm) ? this.memory.recall(xm, this.getEnabledCandidates(mm)) : null
      }
      getHandoff() {
        var mm, xm, Qm;
        const am = null !== (mm = this.focused) && void 0 !== mm && mm.isConnected ? this.focused : null,
          Xm = null !== (xm = this.layerRoot) && void 0 !== xm && xm.isConnected ? this.layerRoot : null;
        return {
          point: am ? (0, Nm.z)(am) : null !== (Qm = this.lastFocusedCentre) && void 0 !== Qm ? Qm : this.getLayerStartPoint(Xm),
          element: am,
          direction: null
        }
      }
      getLayerStartPoint(mm) {
        if (!mm) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const xm = this.pickInitial(mm, {
          includeDisabled: !0
        });
        return (0, Nm.z)(null !== xm && void 0 !== xm ? xm : mm)
      }
      takeOver(mm, xm, Qm) {
        const {
          element: am,
          direction: Xm,
          point: Om
        } = xm, nm = am instanceof HTMLElement && (0, Mm.t)(am, mm) ? am : null;
        if (!Xm) {
          const xm = this.focused;
          return nm ? this.setFocus(nm, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(mm, Om), void(this.focused && this.focused === xm && this.focused.isConnected && Ia(null, this.focused, (0, Nm.z)(this.focused)))
        }
        if (this.dpadRepeats.get(Xm).update(!0, Qm), nm) return this.setFocus(nm, {
          scroll: !1,
          byUser: !0
        }), void this.move(mm, Xm, Qm, !0);
        const gm = this.getEnabledCandidates(mm),
          Ym = gm.map(Ea),
          cm = DQ(new DOMRect(Om.x, Om.y, 0, 0), Ym, Xm),
          Km = cm >= 0 ? cm : AQ(Om, Ym);
        this.setFocus(Km >= 0 ? gm[Km] : this.pickInitial(mm), {
          byUser: !0
        })
      }
      focusNearest(mm, xm) {
        const Qm = this.getEnabledCandidates(mm),
          am = AQ(xm, Qm.map(Ea));
        this.setFocus(am >= 0 ? Qm[am] : this.pickInitial(mm), {
          byUser: !0
        })
      }
      pickDefault(mm) {
        let {
          includeDisabled: xm = !1,
          exclude: Qm = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const am = [...mm.querySelectorAll(Ga)].filter((am => (null === Qm || void 0 === Qm || !Qm.has(am)) && (xm ? (0, Mm.z)(am, mm) : (0, Mm.t)(am, mm)))),
          Xm = oa(am.map(Za));
        return Xm >= 0 ? am[Xm] : null
      }
      pickNewAreaStart(mm, xm) {
        const Qm = [...mm.querySelectorAll(Na)].filter(Mm.q);
        for (const am of [...(0, Mm.g)(mm), ...Qm]) {
          if (xm.has(am)) continue;
          const mm = this.getEnabledCandidates(am),
            Qm = oa(mm.map(Za));
          if (Qm >= 0) return mm[Qm]
        }
        return null
      }
      pickInitial(mm) {
        let {
          includeDisabled: xm = !1,
          waitForContent: Qm = !1,
          enteredAtMs: am = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Xm = this.pickDefault(mm, {
          includeDisabled: xm
        });
        if (Xm) return Xm;
        const Om = mm => xm ? (0, Mm.f)(mm) : this.getEnabledCandidates(mm);
        let nm = [];
        for (const em of (0, Mm.g)(mm))
          if (nm = Om(em), nm.length > 0) break;
        if (0 === nm.length) {
          if (Qm && performance.now() - am < 1e4 && (0, Mm.n)(mm)) return null;
          nm = Om(mm)
        }
        const gm = nm.map(Ea),
          Ym = (0, Sm.k)(null),
          cm = nm.filter(((mm, xm) => (0, Sm.q)(gm[xm], Ym))),
          Km = cm.length > 0 ? cm : nm,
          ym = oa(Km.map(Za));
        return ym >= 0 ? Km[ym] : null
      }
      validateFocus(mm, xm) {
        if (this.pendingFocus) {
          var Qm, am;
          const Xm = this.pendingFocus.find();
          if (Xm && (0, Mm.t)(Xm, mm.root)) return this.pendingFocus = null, void this.setFocus(Xm, {
            byUser: !0
          });
          xm > this.pendingFocus.untilMs && (null === (Qm = (am = this.pendingFocus).holdWhile) || void 0 === Qm || !Qm.call(am)) && (this.pendingFocus = null)
        }
        const Xm = this.focused,
          Om = !!Xm && (0, Mm.t)(Xm, mm.root);
        if (!(!Om && Xm && Xm === this.lastActivated && xm - this.lastActivatedAtMs < 5e3 && mm.root.contains(Xm) && (0, Mm.q)(Xm) && (0, Mm.x)(Xm))) {
          if (!Om && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = xm, void this.restoreLayerFocus(mm.root, !0);
          if ((!Om || !this.movedInLayer && !this.scrolledInLayer) && !(xm - this.lastRefocusCheckMs < (Om ? 200 : 50)))
            if (this.lastRefocusCheckMs = xm, Om) {
              const Qm = xm - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(mm.root) : null,
                am = null !== Qm && void 0 !== Qm ? Qm : this.restoredFromMemory ? null : this.pickDefault(mm.root);
              am && am !== Xm && this.setFocus(am)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const xm = this.pendingFocus;
                return this.focusNearest(mm.root, this.lastFocusedCentre), void(this.pendingFocus = xm)
              }
              this.setFocus(this.pickPreferred(mm.root))
            }
        }
      }
      handleButtons(mm, xm) {
        if (mm.wasPressed((0, Km.k)("menuToggleCursor"))) return Ka(this.getHandoff()), !0;
        if (mm.wasPressed((0, Km.k)("menuBack"))) {
          const mm = (0, Nm.k)(xm.root);
          return mm ? this.setFocus(mm, {
            byUser: !0
          }) : pQ(this, xm.root) || ((0, Nm.f)(xm.root) ? this.returnToOpener(xm.root) : this.backToStrip(xm.root) || (0, xa.b)()), !0
        }
        const Qm = (0, Km.k)("menuConfirm");
        var am, Xm, Om;
        mm.wasPressed(Qm) && (this.confirmPressedOn = null !== (am = this.focused) && void 0 !== am && am.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Xm = null === (Om = this.focused) || void 0 === Om ? void 0 : Om.getAttribute("data-pad-repeat")) && void 0 !== Xm ? Xm : null, this.confirmRepeated = mm.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (mm.wasReleased(Qm)) {
          const mm = this.confirmPressedOn;
          if (this.confirmPressedOn = null, mm && !this.confirmRepeated && mm === this.focused && mm.isConnected && !(0, Mm.x)(mm)) {
            const Qm = mm.matches("[data-pad-tab]") ? mm.closest(Ua) : null;
            Qm ? this.enterTab(mm, Qm, xm.root, performance.now()) : this.activate(mm)
          }
          return !0
        }
        return this.repeatConfirm(mm, Qm), RQ(this, mm, xm)
      }
      repeatConfirm(mm, xm) {
        const Qm = this.confirmPressedOn;
        Qm && null !== this.confirmRepeatKey && mm.isHeld(xm) && (Qm === this.focused && Qm.isConnected && !(0, Mm.x)(Qm) && Qm.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Qm.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, Hx.g)((() => {
          this.activate(Qm)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(mm) {
        const xm = this.focused;
        if (!(0, em.g)().menuBackToCategories) return !1;
        const Qm = null !== xm && void 0 !== xm && xm.isConnected ? this.tabStripNav.backToStrip(xm, this.getEnabledCandidates(mm), mm) : null;
        return Qm && this.setFocus(Qm, {
          byUser: !0
        }), null !== Qm
      }
      returnToOpener(mm) {
        const xm = this.lastActivatedKey;
        xm && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Qm;
          return null !== (Qm = this.getEnabledCandidates(mm).find((mm => (0, Nm.D)(mm) === xm))) && void 0 !== Qm ? Qm : null
        })))
      }
      activate(mm) {
        var xm;
        if ((0, ta.d)(mm) || (0, Nm.F)(mm)) return;
        this.lastActivatedKey = null !== (xm = (0, Nm.D)(mm)) && void 0 !== xm ? xm : this.lastActivatedKey, this.lastActivated = mm, this.lastActivatedAtMs = performance.now(), this.rememberFocus(mm);
        const Qm = this.layerRoot;
        if (Qm) {
          const xm = new Set(Qm.querySelectorAll(Ga)),
            am = new Set(Qm.querySelectorAll(`[data-pad-initial-area], ${Na}`)),
            Xm = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Xm;
            return (0, Mm.t)(mm, Qm) ? null : null !== (Xm = this.pickDefault(Qm, {
              exclude: xm
            })) && void 0 !== Xm ? Xm : this.pickNewAreaStart(Qm, am)
          }), 5e3, (() => mm.isConnected && (0, Mm.x)(mm) && performance.now() - Xm < 6e4))
        }(0, Nm.d)(mm), (0, Nm.i)(mm)
      }
      handleDirections(mm, xm, Qm, am) {
        const Xm = rQ(xm.layer.kind) ? (0, Km.k)("chat") : null;
        for (const gm of bm.C) {
          this.dpadRepeats.get(gm).update(mm.isHeld(gm), Qm) && (gm !== Xm || mm.wasPressed(gm)) && this.move(xm.root, gm, Qm, !0)
        }
        const Om = am ? (0, bm.l)(mm.leftStick, (0, em.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          nm = this.stickRepeat.update((0, bm.kb)(Om), Qm);
        if (nm && this.move(xm.root, nm, Qm, !0), this.retryMove && Qm >= this.retryMove.atMs) {
          const {
            direction: mm
          } = this.retryMove;
          this.retryMove = null, this.move(xm.root, mm, Qm, !1)
        }
      }
      move(mm, xm, Qm, am) {
        var Xm;
        let Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Xm = this.tabOpenWait) || void 0 === Xm ? void 0 : Xm.wait) && xm === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const nm = this.focused;
        if (!nm || !nm.isConnected) {
          const xm = this.pickInitial(mm);
          return void(xm && this.setFocus(xm, {
            byUser: !0
          }))
        }
        const gm = "Left" === xm || "Right" === xm,
          Ym = gm ? (0, ta.d)(nm) : null;
        if (Ym) return void Ym.adjust("Left" === xm ? -1 : 1);
        const cm = mm => null !== mm.closest("[data-pad-friends-column]"),
          Km = cm(nm),
          ym = Ea(nm),
          em = gm || nm.closest(Ua) ? null : (mm => {
            const xm = new Map;
            return Qm => {
              const am = Qm.closest(Ua);
              if (!am) return !1;
              let Xm = xm.get(am);
              if (void 0 === Xm) {
                const Qm = Ea(am);
                Xm = VQ(mm, Qm) && (Qm.right <= mm.left || Qm.left >= mm.right), xm.set(am, Xm)
              }
              return Xm
            }
          })(ym),
          Fm = null !== nm.closest(ha),
          bm = this.getEnabledCandidates(mm).filter((mm => mm !== nm && (gm || cm(mm) === Km) && !(null !== em && void 0 !== em && em(mm)) && (Fm || !mm.closest(ha)))),
          Vm = bm.map(Ea),
          Dm = (0, Sm.i)(nm, "y", mm),
          um = (0, Sm.k)(Dm);
        if (!Om && !(0, Sm.q)(ym, um)) {
          const mm = bm.filter(((mm, xm) => (0, Sm.q)(Vm[xm], um)));
          if (mm.length > 0) {
            const xm = {
              x: um.left + um.width / 2,
              y: um.top + um.height / 2
            };
            return void this.setFocus(mm[AQ(xm, mm.map(Ea))], {
              byUser: !0
            })
          }
        }
        const Pm = gm ? ((mm, xm, Qm) => {
            const am = Ea(mm),
              Xm = mm.closest(Ua),
              Om = Xm ? Ea(Xm) : null;
            return xm.map(((xm, nm) => {
              const gm = Qm[nm];
              if (gm.bottom > am.top && gm.top < am.bottom) return !0;
              const Ym = xm.closest(Ua);
              if (Xm && Om) return Ym !== Xm && (null !== Ym || gm.bottom <= Om.top || gm.top >= Om.bottom);
              if (Ym) return !VQ(am, Ea(Ym));
              let cm = mm;
              for (let Qm = mm.parentElement; Qm && !Qm.contains(xm); Qm = Qm.parentElement) cm = Qm;
              const Km = Ea(cm);
              return gm.right > Km.left && gm.left < Km.right
            }))
          })(nm, bm, Vm) : void 0,
          tm = gm && !nm.closest(Ua) ? (mm => mm.map((mm => !mm.closest(Aa))))(bm) : void 0,
          Jm = ((mm, xm) => {
            const Qm = [];
            for (let Xm = mm; Xm; Xm = Xm.parentElement) Qm.push(Xm);
            const am = new Map;
            return Qm.forEach(((mm, xm) => {
              am.set(mm, Qm.length - 1 - xm)
            })), xm.map((mm => {
              for (let xm = mm; xm; xm = xm.parentElement) {
                const mm = am.get(xm);
                if (void 0 !== mm) return mm
              }
              return -1
            }))
          })(nm, bm),
          Am = gm ? "x" : "y",
          Zm = (0, Sm.i)(nm, Am, mm);
        let km = DQ(ym, Vm, xm, Jm, Pm, tm);
        if (km >= 0 && Zm && !Zm.contains(bm[km])) {
          const mm = bm.flatMap(((mm, xm) => Zm.contains(mm) ? [xm] : [])),
            Qm = xm => xm && mm.map((mm => xm[mm])),
            am = DQ(ym, mm.map((mm => Vm[mm])), xm, mm.map((mm => Jm[mm])), Qm(Pm), Qm(tm));
          km = am >= 0 ? mm[am] : km
        }
        if (km >= 0) return void this.moveTo(nm, bm[km], bm, mm, xm, Om);
        if (!am) return;
        const om = "Right" === xm || "Down" === xm ? 1 : -1;
        if (Zm && (0, Sm.e)(Zm, Am, om)) {
          const mm = "y" === Am ? Zm.clientHeight : Zm.clientWidth;
          (0, Sm.t)(Zm, Am, om * mm * .5), this.retryMove = {
            direction: xm,
            atMs: Qm + 80
          }
        }
      }
      moveTo(mm, xm, Qm, am, Xm, Om) {
        const nm = this.tabStripNav.findTabContent(mm, xm, am);
        nm && "true" !== mm.dataset.padSelected ? this.openTab(mm, nm, am, Xm) : Om && !nm || this.setFocus(this.tabStripNav.redirect(mm, xm, Qm, am), {
          byUser: !0
        })
      }
      openTab(mm, xm, Qm, am) {
        (0, Nm.d)(mm), this.focusWhenFound((() => "true" !== mm.dataset.padSelected ? null : this.tabStripNav.pickContentStart(xm, this.getEnabledCandidates(Qm), Qm)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: am
        }
      }
      enterTab(mm, xm, Qm, am) {
        this.move(Qm, (mm => {
          const xm = [...mm.querySelectorAll(Ta)].filter((xm => xm.closest(Sa) === mm));
          if (xm.length >= 2) {
            const mm = xm[0].getBoundingClientRect(),
              Qm = xm[1].getBoundingClientRect();
            return Math.abs(Qm.top - mm.top) > Math.abs(Qm.left - mm.left) ? "Right" : "Down"
          }
          const Qm = mm.getBoundingClientRect();
          return Qm.height > Qm.width ? "Right" : "Down"
        })(xm), am, !1, !0), this.focused !== mm || this.pendingFocus || this.activate(mm)
      }
      handleScroll(mm, xm) {
        const Qm = (0, bm.l)(mm.rightStick, .2);
        if (0 === Qm.x && 0 === Qm.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const am = mm.dtMs / 1e3;
        for (const Om of ["x", "y"]) {
          var Xm;
          const mm = Qm[Om];
          if (0 === mm) continue;
          const nm = null !== (Xm = (0, Sm.i)(this.focused, Om, xm.root)) && void 0 !== Xm ? Xm : (0, Sm.g)(xm.root, Om);
          if (!nm) continue;
          const gm = Math.sign(mm) * mm * mm * 1500 * am + this.scrollRemainder[Om],
            Ym = Math.trunc(gm);
          this.scrollRemainder[Om] = gm - Ym, 0 !== Ym && ((0, Sm.t)(nm, Om, Ym), this.scrolledInLayer = !0)
        }
      }
    };
    var Ma = Qm(12964);
    var ia = Qm(13502),
      Wa = Qm(13504);
    const ja = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      qa = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...ja,
          minIntervalMs: 1e3
        },
        preview: {
          ...ja,
          minIntervalMs: 0
        }
      };
    const za = new class {
        constructor(mm) {
          this.deps = mm, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = mm => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", mm))
          }
        }
        play(mm, xm) {
          const Qm = qa[mm];
          if (!this.deps.isVibrationOn() || Qm.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const am = this.lastPlayedMs[mm];
          if (void 0 !== am && xm - am < Qm.minIntervalMs) return !1;
          const Xm = this.deps.getActuator();
          if (!Xm) return !1;
          this.lastPlayedMs[mm] = xm;
          const {
            duration: Om,
            strongMagnitude: nm,
            weakMagnitude: gm
          } = Qm;
          try {
            Xm.playEffect("dual-rumble", {
              duration: Om,
              strongMagnitude: nm,
              weakMagnitude: gm
            }).catch(this.logFailure)
          } catch (Ym) {
            this.logFailure(Ym)
          }
          return !0
        }
      }({
        getActuator: () => (mm => {
          const xm = null === mm || void 0 === mm ? void 0 : mm.vibrationActuator;
          return "function" === typeof(null === xm || void 0 === xm ? void 0 : xm.playEffect) ? xm : null
        })(nm.i.getActiveGamepad()),
        isVibrationOn: () => (0, em.g)().vibration,
        isPadInUse: Fm.h
      }),
      La = mm => {
        za.play(mm, performance.now())
      };
    var Ca = Qm(12968),
      Ra = Qm(6423),
      Ha = Qm(765),
      mX = Qm(32),
      xX = Qm(1189);
    class QX {
      constructor(mm) {
        this.deps = mm
      }
      check() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const xm = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!xm) return "skipped";
        const Qm = mm ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Qm || this.deps.readReportedVisitId() === Qm ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Qm), this.deps.report(xm, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const aX = "controllerUsageReportedVisit";
    var XX = Qm(1805),
      OX = Qm(2403),
      nX = Qm(1920),
      gX = Qm(1501);
    const YX = mm => ({
        translationKey: `controller:${mm}`
      }),
      vX = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: YX("padButtonView"),
        Menu: YX("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: YX("padButtonDpadUp"),
        Down: YX("padButtonDpadDown"),
        Left: YX("padButtonDpadLeft"),
        Right: YX("padButtonDpadRight"),
        Home: YX("padButtonHome"),
        LeftStick: YX("padButtonLeftStick"),
        RightStick: YX("padButtonRightStick")
      },
      cX = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: YX("padButtonCreate"),
          Menu: YX("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      KX = (mm, xm) => {
        var Qm;
        const am = null !== (Qm = cX[mm][xm]) && void 0 !== Qm ? Qm : vX[xm];
        return "string" === typeof am ? am : (0, Xm.u)(gX.g.get().getCurrentLanguageCode(), am.translationKey)
      },
      yX = mm => {
        let {
          glyph: xm,
          family: Qm,
          className: am
        } = mm;
        const Xm = (0, Fm.C)(),
          Om = null !== Qm && void 0 !== Qm ? Qm : Xm,
          nm = (0, Ca.f)(Om, xm);
        return (0, sm.jsx)("span", {
          className: dm()("ControllerGlyph", am),
          role: "img",
          "aria-label": KX(Om, xm),
          style: {
            "--pad-glyph-mask": `url(${nm})`,
            "--pad-glyph-aspect": (0, Ca.c)(Om, xm)
          }
        })
      };
    var eX = Qm(2653);
    const FX = mm => {
      let {
        action: xm
      } = mm;
      const {
        t: Qm
      } = (0, Xm.A)();
      switch (xm.kind) {
        case "reload":
          return (0, sm.jsx)("span", {
            children: Qm("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, sm.jsx)(eX.b, {
            text: xm.description ? [{
              icon: xm.icon
            }, ` ${xm.description}`] : [{
              icon: xm.icon
            }]
          });
        case "touchButton":
          return (0, sm.jsx)(eX.b, {
            text: xm.label
          })
      }
    };
    var bX = Qm(13507);
    const VX = mm => {
      let {
        hold: xm
      } = mm;
      return (0, sm.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${xm.holdMs}ms`
        },
        children: (0, sm.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, xm.id)
    };
    var DX = Qm(13528),
      uX = Qm(13531),
      PX = Qm(13539),
      tX = Qm(13523);
    const JX = () => {
        const {
          gameState: mm
        } = (0, Ym.s)(["gameState"]), xm = (0, Fm.y)(), [am, Xm] = (0, Tm.useState)(!1), [Om, nm] = (0, Tm.useState)(!1);
        return (0, Tm.useEffect)((() => {
          "inGame" === mm && Xm(!0)
        }), [mm]), (0, Tm.useEffect)((() => {
          if (!am) return;
          let mm = null,
            xm = !1;
          return Promise.all([Qm.e(103), Qm.e(102), Qm.e(123), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(125), Qm.e(333)]).then((() => Qm(44373))).then((mm => mm.startWasmPadGameplay)).then((Qm => {
            xm || (mm = Qm())
          })).catch((mm => {
            console.error("Pad gameplay failed to load", mm), xm || nm(!0)
          })), () => {
            var Qm;
            xm = !0, null === (Qm = mm) || void 0 === Qm || Qm()
          }
        }), [am]), (0, Tm.useEffect)((() => {
          Om && xm && (nm(!1), XX.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((mm => {
            !0 === mm && (0, OX.reloadBloxd)()
          })))
        }), [Om, xm]), (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsx)(AX, {}), (0, sm.jsx)(ZX, {}), (0, sm.jsx)(kX, {})]
        })
      },
      AX = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, Fm.y)(), {
          gameState: Qm,
          isUiHidden: am
        } = (0, Ym.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: Om
        } = (0, em.r)(), nm = (0, bX.h)(), gm = (0, bX.i)(), [cm, ym] = (0, Tm.useState)(PX.e);
        return (0, nX.d)(tX.p, ym), !xm || Om || am || "inGame" !== Qm || !nm && !cm ? null : (0, sm.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [nm && (0, sm.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, sm.jsx)(yX, {
              glyph: (0, Km.k)("actionButton")
            }), (0, sm.jsx)(FX, {
              action: nm
            }), gm && (0, sm.jsx)("span", {
              className: "PadActionHintMore",
              children: mm("controller:gameplayActionWheelHint")
            })]
          }), cm && (0, sm.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, sm.jsx)(yX, {
              glyph: (0, Km.k)("pickBlock")
            }), (0, sm.jsx)("span", {
              children: mm("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ZX = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, Fm.y)(), {
          gameState: Qm,
          isUiHidden: am
        } = (0, Ym.s)(["gameState", "isUiHidden"]), [Om, nm] = (0, Tm.useState)(DX.d);
        return (0, nX.d)(tX.m, nm), xm && !am && "inGame" === Qm && Om ? (0, sm.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, sm.jsx)("span", {
            children: mm("controller:gameplayDropStack")
          }), (0, sm.jsx)(VX, {
            hold: Om
          })]
        }) : null
      },
      kX = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, Fm.y)(), {
          gameState: Qm,
          isUiHidden: am
        } = (0, Ym.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: Om
        } = (0, em.r)(), [nm, gm] = (0, Tm.useState)(uX.b);
        return (0, nX.d)(tX.k, gm), xm && !am && "inGame" === Qm && nm ? (0, sm.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Om && (0, sm.jsx)(yX, {
            glyph: (0, Km.k)("attack")
          }), (0, sm.jsx)("span", {
            children: mm("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var oX = Qm(13546),
      SX = Qm(5067),
      TX = Qm(12956);
    const rX = mm => mm && !(0, oX.c)(XQ.d.get("shopInfo")),
      dX = () => {
        const mm = "inGame" === (0, Ym.s)(["gameState"]).gameState;
        return (0, SX.h)("shopInfo", (() => {
          (0, TX.j)(rX(mm))
        })), (0, Tm.useEffect)((() => {
          (0, TX.j)(rX(mm))
        }), [mm]), null
      },
      sX = () => {
        const {
          t: mm
        } = (0, Xm.A)(), {
          hideButtonHints: xm
        } = (0, em.r)();
        (0, Fm.C)();
        const Qm = (0, dx.o)();
        return (0, Tm.useEffect)((() => (() => {
          const mm = ym.e.register({
              name: "inventory",
              isActive: Lx.isActive,
              onFrame: Lx.onFrame,
              onDeactivate: Lx.onDeactivate,
              wakePressActs: Lx.wakePressActs
            }),
            xm = mm => {
              Lx.noteRealPointer(mm), Lx.shouldBlockRealPointer(mm) && mm.stopPropagation()
            };
          for (const nm of Cx) window.addEventListener(nm, xm, !0);
          const Qm = (0, lm.g)((() => {
              "inventory" !== ym.e.getActiveConsumerName() && Lx.forgetSurface()
            })),
            am = mm => {
              const xm = mm.target;
              (0, Fm.h)() && (0, Em.i)(xm) && xm.closest(ex) && (0, lm.f)() && (0, lm.i)(xm)
            };
          document.addEventListener("focusout", am, !0);
          const {
            invalidate: Xm,
            onScroll: Om
          } = Lx.targets;
          return document.addEventListener("scroll", Om, !0), window.addEventListener("resize", Xm), () => {
            mm(), Qm();
            for (const mm of Cx) window.removeEventListener(mm, xm, !0);
            document.removeEventListener("scroll", Om, !0), document.removeEventListener("focusout", am, !0), window.removeEventListener("resize", Xm), Lx.targets.disconnect()
          }
        })()), []), (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsx)(Um, {
            placer: Lx.ring,
            className: "InventorySlotCursorRing"
          }), Qm.showing && !xm && (0, sm.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: pm(Qm).map((xm => {
              let {
                actions: am,
                labelKey: Xm
              } = xm;
              return (0, sm.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [am.map((mm => (0, sm.jsx)(yX, {
                  glyph: (0, Km.k)(mm)
                }, mm))), (0, sm.jsx)("span", {
                  children: mm(`controller:${Xm}`)
                }), "inventoryDrop" === Xm && Qm.dropStackHold && (0, sm.jsx)(VX, {
                  hold: Qm.dropStackHold
                })]
              }, Xm)
            }))
          })]
        })
      },
      GX = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      fX = mm => Array.from(mm).map((mm => ({
        type: "char",
        char: mm,
        width: 1
      }))),
      hX = function(mm) {
        return {
          type: "command",
          command: mm,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      UX = [hX("page", 2), hX("otherPage"), hX("caretLeft"), hX("space", 3), hX("caretRight"), hX("close", 1.5), hX("submit", 1.5)],
      NX = [hX("page", 2), hX("otherPage"), hX("caretLeft"), hX("space", 2), hX("caretRight"), hX("newline"), hX("close", 1.5), hX("submit", 1.5)],
      wX = [
        [...fX("1234567890"), hX("backspace")], fX("qwertyuiop/"), fX("asdfghjkl'?"), [hX("shift", 2), ...fX("zxcvbnm,.")]
      ],
      IX = [
        [...fX("1234567890"), hX("backspace")], fX("!@#$%^&*()/"), fX('-_=+[]{};:"'), fX("~`|\\<>'\u20ac\xa3,.")
      ],
      EX = {
        letters: wX,
        accents: [
          [...fX("1234567890"), hX("backspace")], fX("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), fX("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [hX("shift", 2), ...fX("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: IX
      },
      BX = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      pX = (mm, xm) => "letters" === mm ? xm ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === mm ? "symbols" : "accents"
      },
      lX = function(mm, xm) {
        const Qm = ((mm, xm) => [...EX[mm], xm ? NX : UX])(mm, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === xm) return Qm;
        const am = Math.min(2, MX(Qm[0]) / xm);
        return [Array.from({
          length: xm
        }, ((mm, xm) => ({
          type: "phrase",
          phraseIndex: xm,
          width: am
        }))), ...Qm]
      },
      MX = mm => mm.reduce(((mm, xm) => mm + xm.width), 0),
      iX = mm => Math.max(...mm.map(MX)),
      WX = (mm, xm) => {
        const Qm = mm[xm.row];
        let am = (iX(mm) - MX(Qm)) / 2;
        for (let Xm = 0; Xm < xm.col; Xm++) am += Qm[Xm].width;
        return am + Qm[xm.col].width / 2
      },
      jX = (mm, xm, Qm) => {
        let am = 0,
          Xm = 1 / 0;
        for (let Om = 0; Om < mm[xm].length; Om++) {
          const nm = Math.abs(WX(mm, {
            row: xm,
            col: Om
          }) - Qm);
          nm < Xm - 1e-9 && (am = Om, Xm = nm)
        }
        return am
      },
      qX = (mm, xm) => {
        const Qm = Math.max(0, Math.min(mm.length - 1, xm.row));
        return {
          row: Qm,
          col: Math.max(0, Math.min(mm[Qm].length - 1, xm.col))
        }
      },
      zX = (mm, xm, Qm) => "once" === mm && xm - Qm <= 400 ? "caps" : "off" === mm ? "once" : "off",
      LX = (mm, xm) => "once" === mm && (mm => mm.toLowerCase() !== mm.toUpperCase())(xm) ? "off" : mm,
      CX = (mm, xm, Qm) => {
        if ("symbols" === xm || "off" === Qm) return mm;
        const am = mm.toUpperCase();
        return 1 === am.length ? am : mm
      };
    var RX = Qm(13400),
      HX = Qm(13558);
    const mO = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      xO = ["BK", "nameTag"],
      QO = mm => {
        const xm = mm.target instanceof HTMLTextAreaElement && !xO.includes(mm.kind);
        return lX(mm.page, "chat" === mm.kind ? HX.g.length : 0, xm)
      },
      aO = mm => {
        const xm = mm.getBoundingClientRect(),
          Qm = window.innerHeight,
          am = xm.top + xm.height / 2 < Qm / 2 ? "bottom" : "top",
          Xm = "bottom" === am ? Qm - xm.bottom - 6 : xm.top - 6;
        return {
          placement: am,
          maxHeightPx: Math.min(.46 * Qm, Math.max(.3 * Qm, Xm))
        }
      },
      XO = mm => {
        (0, oQ.h)(mm) ? (0, oQ.b)().close(): (la.noteChosenStop(mm), mm.blur())
      };
    class OO {
      constructor(mm) {
        this.host = mm, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(mm, xm) {
        this.phraseTexts = mm, this.phrasesFill = xm
      }
      pressKey(mm) {
        const xm = this.host.getState(),
          Qm = QO(xm),
          am = Qm[mm.row][mm.col];
        this.host.setState({
          ...xm,
          focus: mm,
          preferredX: WX(Qm, mm)
        }), "char" === am.type ? this.typeChar(am.char) : "command" === am.type ? this.runCommand(am.command) : this.sendPhrase(am.phraseIndex)
      }
      runCommand(mm) {
        const xm = this.host.getState();
        switch (mm) {
          case "backspace":
            (0, Em.c)(xm.target);
            break;
          case "space":
            (0, Em.e)(xm.target, " ");
            break;
          case "newline":
            (0, Em.e)(xm.target, "\n");
            break;
          case "caretLeft":
            (0, Em.j)(xm.target, -1);
            break;
          case "caretRight":
            (0, Em.j)(xm.target, 1);
            break;
          case "shift": {
            const mm = performance.now();
            this.host.setState({
              ...xm,
              shift: zX(xm.shift, mm, this.lastShiftPressMs)
            }), this.lastShiftPressMs = mm;
            break
          }
          case "page":
          case "otherPage": {
            const Qm = pX(xm.page, xm.accentsFirst)[mm];
            this.host.setState({
              ...xm,
              page: Qm,
              focus: qX(QO({
                ...xm,
                page: Qm
              }), xm.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, oQ.h)(xm.target) && (0, oQ.b)().selectNextChannel()
        }
      }
      submit() {
        var mm, xm;
        const {
          target: Qm
        } = this.host.getState();
        this.host.hide(), (0, oQ.h)(Qm) ? (0, oQ.b)().submit() : (la.noteChosenStop(Qm), null === (mm = (xm = (0, oQ.e)(Qm)).submit) || void 0 === mm || mm.call(xm), document.activeElement === Qm && Qm.blur())
      }
      close() {
        const {
          target: mm
        } = this.host.getState();
        this.host.hide(), XO(mm)
      }
      typeChar(mm) {
        const {
          target: xm,
          page: Qm,
          shift: am
        } = this.host.getState();
        (0, Em.e)(xm, CX(mm, Qm, am)), this.host.setState({
          ...this.host.getState(),
          shift: LX(am, mm)
        })
      }
      sendPhrase(mm) {
        if (this.phrasesFill) {
          const {
            target: xm
          } = this.host.getState(), Qm = this.phraseTexts[mm];
          Qm && (xm.setSelectionRange(0, xm.value.length), (0, Em.e)(xm, Qm))
        } else HX.h.claim(performance.now()) && (this.host.hide(), (0, oQ.b)().sendLine(this.phraseTexts[mm]))
      }
    }
    var nO = Qm(13427);
    const gO = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      YO = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class vO {
      constructor(mm, xm) {
        this.host = mm, this.editor = xm, this.lastDirection = null, this.navRepeat = new bm.e((0, Vm.d)(gO)), this.commandRepeats = new Map(GX.filter((mm => {
          let {
            repeats: xm
          } = mm;
          return xm
        })).map((mm => {
          let {
            command: xm
          } = mm;
          return [xm, (0, Vm.d)(YO)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const mm of this.commandRepeats.values()) mm.reset()
      }
      onVisibleFrame(mm) {
        const xm = performance.now();
        for (const {
            command: Xm,
            action: Om
          }
          of GX) {
          const Qm = (0, Km.k)(Om),
            am = this.commandRepeats.get(Xm);
          if ((am ? am.update(mm.isHeld(Qm), xm) : mm.wasPressed(Qm)) && (this.editor.runCommand(Xm), !this.host.getState().visible)) return
        }
        if (mm.wasPressed((0, Km.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Qm = this.readNavDirection(mm);
        this.lastDirection = Qm;
        const am = this.navRepeat.update(Qm, xm);
        am && this.navigate(am)
      }
      onHiddenFrame(mm, xm) {
        var Qm;
        if (mm.wasPressed((0, Km.k)("keyboardClose"))) return void XO(xm);
        const am = (0, Km.k)("keyboardType");
        if (mm.wasPressed(am)) return ym.e.consumeButton(am), void this.host.open(xm);
        const Xm = this.readNavDirection(mm),
          Om = null !== Xm && Xm !== this.lastDirection;
        if (this.lastDirection = Xm, !Om || (0, oQ.h)(xm)) return;
        const nm = (null === (Qm = (0, xa.f)()) || void 0 === Qm ? void 0 : Qm.root.contains(xm)) || null !== xm.closest(".EntireInventoryWrapper");
        XO(xm), nm && ym.e.handOffHeldInput()
      }
      navigate(mm) {
        const xm = this.host.getState();
        if ("Up" === mm && 0 === xm.focus.row && "chat" === xm.kind) return (0, oQ.b)().stepHistory(), void this.host.setState({
          ...xm
        });
        const Qm = ((mm, xm, Qm, am) => {
          if ("Left" === Qm || "Right" === Qm) {
            const am = mm[xm.row].length,
              Xm = (xm.col + ("Right" === Qm ? 1 : -1) + am) % am,
              Om = {
                row: xm.row,
                col: Xm
              };
            return {
              pos: Om,
              preferredX: WX(mm, Om)
            }
          }
          const Xm = (xm.row + ("Down" === Qm ? 1 : -1) + mm.length) % mm.length;
          return {
            pos: {
              row: Xm,
              col: jX(mm, Xm, am)
            },
            preferredX: am
          }
        })(QO(xm), xm.focus, mm, xm.preferredX);
        this.host.setState({
          ...xm,
          focus: Qm.pos,
          preferredX: Qm.preferredX
        })
      }
      readNavDirection(mm) {
        for (const xm of bm.C)
          if (mm.isHeld(xm)) return xm;
        return (0, bm.kb)((0, bm.l)(mm.leftStick, (0, em.g)().moveDeadzone))
      }
    }
    const cO = ["Up", "Down", "Left", "Right"],
      KO = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const yO = new class {
      constructor() {
        this.state = mO, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new OO(this), this.padInput = new vO(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(mm) {
        const xm = mm.visible !== this.state.visible;
        this.state = mm;
        for (const Qm of this.listeners) Qm();
        xm && cm.k.LK(nO.b, mm.visible)
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      install() {
        const mm = ym.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, Em.i)(document.activeElement),
            onFrame: mm => {
              this.onFrame(mm)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: mm => cO.includes(mm) || !this.state.visible && mm === (0, Km.k)("keyboardType")
          }),
          xm = mm => {
            const xm = mm.target;
            (0, Em.i)(xm) && (xm === this.pendingChatInput || (0, Fm.h)() ? this.open(xm) : this.state.visible && xm !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Qm = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          am = mm => {
            mm.isTrusted && this.state.visible && (mm => !mm.repeat && !KO.has(mm.key) && !(0, RX.c)(mm.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(mm.key))(mm) && this.hide()
          },
          Xm = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...aO(this.state.target)
            })
          };
        document.addEventListener("focusin", xm, !0), document.addEventListener("focusout", Qm, !0), window.addEventListener("keydown", am, !0), window.addEventListener("resize", Xm);
        const Om = cm.k.subscribe(tX.d, (() => {
            this.openChat()
          })),
          nm = cm.k.subscribe(nO.c, (mm => {
            this.openForField(mm)
          }));
        return () => {
          mm(), document.removeEventListener("focusin", xm, !0), document.removeEventListener("focusout", Qm, !0), window.removeEventListener("keydown", am, !0), window.removeEventListener("resize", Xm), cm.k.unsubscribe(Om), cm.k.unsubscribe(nm), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const mm = (0, oQ.b)();
        mm ? document.activeElement !== mm.input ? (this.clearPendingChat(), this.pendingChatInput = mm.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), mm.open()) : this.open(mm.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(mm) {
        (0, Em.i)(mm) ? (document.activeElement !== mm && mm.focus(), document.activeElement === mm && this.open(mm)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", mm)
      }
      open(mm) {
        var xm;
        if (this.clearPendingChat(), this.ownedField = mm, this.state.visible && this.state.target === mm) return;
        this.restoreInputMode(), (0, Em.m)(mm), this.savedInputMode = mm.getAttribute("inputmode"), mm.setAttribute("inputmode", "none");
        const Qm = {
          ...mO,
          visible: !0,
          target: mm,
          kind: (0, oQ.h)(mm) ? "chat" : null !== (xm = (0, oQ.e)(mm).kind) && void 0 !== xm ? xm : null,
          accentsFirst: (am = gX.g.get().getCurrentLanguageCode(), BX.has(am)),
          ...aO(mm)
        };
        var am;
        const Xm = QO(Qm),
          Om = ((mm, xm) => {
            for (let Qm = 0; Qm < mm.length; Qm++) {
              const am = mm[Qm].findIndex((mm => "char" === mm.type && mm.char === xm));
              if (-1 !== am) return {
                row: Qm,
                col: am
              }
            }
            return null
          })(Xm, "q");
        this.padInput.reset(), this.setState({
          ...Qm,
          focus: Om,
          preferredX: WX(Xm, Om)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(mO))
      }
      onFrame(mm) {
        if (this.releaseLostField()) return;
        const xm = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(mm) : (0, Em.i)(xm) && this.padInput.onHiddenFrame(mm, xm)
      }
      releaseLostField() {
        const mm = this.ownedField;
        return !(null === mm || mm.isConnected && document.activeElement === mm) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: mm
        } = this.state;
        mm && (null === this.savedInputMode ? mm.removeAttribute("inputmode") : mm.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var eO = Qm(13565),
      FO = Qm(3898),
      bO = Qm(1523);
    const VO = new Map(GX.map((mm => {
        let {
          command: xm,
          action: Qm
        } = mm;
        return [xm, Qm]
      }))),
      DO = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      uO = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        BK: "controller:keyboardTargetBookTitle"
      },
      PO = mm => {
        const xm = (() => {
          const [, mm] = (0, Tm.useReducer)((mm => mm + 1), 0);
          return mm
        })();
        (0, Tm.useEffect)((() => {
          if (!mm) return;
          const Qm = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Xm of Qm) mm.addEventListener(Xm, xm);
          document.addEventListener("selectionchange", xm);
          const am = new MutationObserver(xm);
          return am.observe(mm, {
            attributeFilter: ["placeholder"]
          }), () => {
            am.disconnect();
            for (const am of Qm) mm.removeEventListener(am, xm);
            document.removeEventListener("selectionchange", xm)
          }
        }), [mm, xm])
      },
      tO = mm => {
        mm.preventDefault()
      },
      JO = mm => {
        "mouse" !== mm.pointerType && mm.preventDefault()
      },
      AO = () => {
        var mm;
        const {
          t: xm
        } = (0, Xm.A)(), Qm = (() => {
          const [mm, xm] = (0, Tm.useState)(yO.getState());
          return (0, Tm.useEffect)((() => yO.subscribe((() => {
            xm(yO.getState())
          }))), []), mm
        })(), am = (0, Fm.y)(), Om = (0, Tm.useRef)(null);
        (0, em.r)(), (0, Fm.C)(), (0, Tm.useEffect)((() => {
          const mm = yO.install(),
            xm = null;
          return () => {
            mm(), null === xm || void 0 === xm || xm()
          }
        }), []);
        const nm = (0, eO.p)(),
          gm = Qm.visible && "chat" === Qm.kind ? Qm.target : null;
        PO(gm);
        const Ym = null !== (mm = null === gm || void 0 === gm ? void 0 : gm.value) && void 0 !== mm ? mm : "",
          cm = (0, HX.d)(Ym, Ym.startsWith("/") ? (0, FO.e)() : [], HX.g.length),
          ym = Ym.startsWith("/"),
          bm = ym ? HX.g.map(((mm, xm) => {
            var Qm;
            return null !== (Qm = cm[xm]) && void 0 !== Qm ? Qm : ""
          })) : nm;
        if ((0, Tm.useEffect)((() => {
            yO.editor.setPhraseRow(bm, ym)
          })), (0, Tm.useEffect)((() => {
            const mm = Om.current;
            if (mm) return mm.addEventListener("touchstart", tO, {
              passive: !1
            }), () => {
              mm.removeEventListener("touchstart", tO)
            }
          }), [Qm.visible]), !Qm.visible) return null;
        const Vm = QO(Qm),
          Dm = iX(Vm),
          um = mm => "char" === mm.type ? CX(mm.char, Qm.page, Qm.shift) : "phrase" === mm.type ? bm[mm.phraseIndex] : (mm => {
            switch (mm) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Qm.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return DO[pX(Qm.page, Qm.accentsFirst)[mm]];
              case "space":
                return xm("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return xm("chat" === Qm.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(mm.command),
          Pm = mm => {
            yO.editor.pressKey(mm)
          };
        return (0, sm.jsxs)(bO.e, {
          level: 3,
          ref: Om,
          className: dm()(oQ.n, "top" === Qm.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Qm.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Vm.length,
            "--pad-keyboard-height": `${Qm.maxHeightPx}px`
          },
          onPointerDown: JO,
          onMouseDown: tO,
          children: [(0, sm.jsx)(ZO, {
            target: Qm.target,
            label: Qm.kind ? xm(uO[Qm.kind]) : Qm.target.placeholder || xm("controller:keyboardTargetText")
          }), (0, sm.jsx)("div", {
            className: "PadKeyboardRows",
            children: Vm.map(((mm, xm) => (0, sm.jsx)("div", {
              className: dm()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === mm[0].type
              }),
              children: mm.map(((mm, Xm) => {
                const Om = am && Qm.focus.row === xm && Qm.focus.col === Xm,
                  nm = "command" === mm.type ? VO.get(mm.command) : void 0;
                return (0, sm.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: mm.width / Dm * 100 + "%"
                  },
                  children: (0, sm.jsxs)(bO.e, {
                    level: 2,
                    className: dm()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Om,
                      PadKeyboardKeyCommand: "command" === mm.type,
                      PadKeyboardKeyPhrase: "phrase" === mm.type,
                      PadKeyboardKeyActive: "command" === mm.type && "shift" === mm.command && "off" !== Qm.shift,
                      PadKeyboardKeySubmit: "command" === mm.type && "submit" === mm.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      Pm({
                        row: xm,
                        col: Xm
                      })
                    },
                    onTouchEnd: mm => {
                      var Qm, am;
                      mm.preventDefault(), Qm = mm.changedTouches[0], am = mm.currentTarget.getBoundingClientRect(), Qm && Qm.clientX >= am.left && Qm.clientX <= am.right && Qm.clientY >= am.top && Qm.clientY <= am.bottom && Pm({
                        row: xm,
                        col: Xm
                      })
                    },
                    children: [(0, sm.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: um(mm)
                    }), am && nm && (0, sm.jsx)(yX, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Km.k)(nm)
                    })]
                  })
                }, Xm)
              }))
            }, xm)))
          })]
        })
      },
      ZO = mm => {
        let {
          target: xm,
          label: Qm
        } = mm;
        PO(xm);
        const am = (0, Tm.useRef)(null),
          Xm = (0, Tm.useRef)(null),
          Om = xm instanceof HTMLTextAreaElement;
        (0, Tm.useLayoutEffect)((() => {
          const mm = am.current,
            xm = Xm.current;
          Om ? mm.scrollTop = xm.offsetTop - mm.clientHeight / 2 : mm.scrollLeft = xm.offsetLeft - mm.clientWidth / 2
        }));
        const {
          value: nm,
          start: gm,
          end: Ym
        } = (0, Em.o)(xm), cm = "password" === xm.type ? "\u2022".repeat(nm.length) : nm;
        return (0, sm.jsxs)(bO.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, sm.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Qm
          }), (0, sm.jsxs)("div", {
            ref: am,
            className: dm()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Om
            }),
            children: [(0, sm.jsx)("span", {
              children: cm.slice(0, gm)
            }), (0, sm.jsx)("span", {
              ref: Xm,
              className: "PadKeyboardCaret"
            }), gm !== Ym && (0, sm.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: cm.slice(gm, Ym)
            }), (0, sm.jsx)("span", {
              children: cm.slice(Ym)
            }), 0 === cm.length && xm.placeholder && xm.placeholder !== Qm && (0, sm.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: xm.placeholder
            })]
          })]
        })
      };
    var kO = Qm(1851),
      oO = Qm(7078);
    const SO = function() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return xm.map(Km.k)
      },
      TO = (mm, xm) => {
        const Qm = lQ(mm);
        return Qm ? [{
          glyphs: [Qm],
          labelKey: xm
        }] : []
      },
      rO = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      dO = "--pad-hint-bar-clearance",
      sO = "[data-pad-hint-bar-avoid]",
      GO = mm => {
        const xm = [];
        for (const Qm of mm)(0, Mm.q)(Qm) && xm.push(Qm.getBoundingClientRect());
        return xm
      },
      fO = mm => {
        if (!mm) return null;
        const xm = (0, xa.f)(),
          Qm = xm ? GO(((mm, xm) => {
            const Qm = mm.closest(sO);
            return Qm ? [Qm] : ("popup" === xm ? document : mm).querySelectorAll(sO)
          })(xm.root, xm.layer.kind)) : [],
          am = !xm || xm.root.hasAttribute("data-pad-shows-hud");
        if (((0, oO.h)(null === xm || void 0 === xm ? void 0 : xm.layer.kind, (0, oO.k)()) || am) && Qm.push(...GO(document.querySelectorAll(rO.join(",")))), 0 === Qm.length) return null;
        const {
          width: Xm,
          height: Om
        } = mm.getBoundingClientRect(), nm = window.innerHeight - 8, gm = (0, oO.p)(nm, {
          width: Xm,
          height: Om
        }, window.innerWidth / 2, Qm, 8);
        return gm === nm ? null : Math.round(window.innerHeight - gm)
      },
      hO = mm => {
        const xm = document.documentElement.style,
          Qm = mm ? `${Math.round(window.innerHeight-mm.getBoundingClientRect().top)}px` : "";
        xm.getPropertyValue(dO) !== Qm && (Qm ? xm.setProperty(dO, Qm) : xm.removeProperty(dO))
      },
      UO = () => {
        const {
          t: mm
        } = (0, Xm.A)(), {
          hideButtonHints: xm
        } = (0, em.r)(), Qm = (0, Fm.y)(), [am, Om] = (0, Tm.useState)(!1), [nm, cm] = (0, Tm.useState)([]), [Vm, Dm] = (0, Tm.useState)(null), um = (0, Tm.useRef)(null), Pm = (0, Tm.useRef)(null);
        (0, nX.d)(nO.b, (mm => {
          Om(mm)
        })), (0, nX.d)(oO.m, (() => {
          var mm;
          null === (mm = Pm.current) || void 0 === mm || mm.call(Pm)
        }));
        const tm = Qm && !xm && !am;
        return (0, Tm.useEffect)((() => {
          if (!tm) return;
          let mm = null;
          const xm = () => {
            const xm = (() => {
                var mm;
                const xm = ym.e.getActiveConsumerName(),
                  Qm = (0, oO.e)();
                if (Qm) {
                  const mm = (0, Km.k)(Qm),
                    xm = "emoteWheel" === Qm && "wheel" === (0, em.g)().emoteButton || !(0, bm.N)(ym.e.getLastFrame().values, mm) ? {
                      glyphs: SO("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [mm],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Km.z)(mm)],
                    labelKey: "controller:wheelChoose"
                  }, xm, {
                    glyphs: SO("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const am = (0, xa.f)();
                if (!am || "focus" !== xm && "cursor" !== xm) return (0, oO.b)(Km.k);
                const Xm = [],
                  Om = {
                    glyphs: SO("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  nm = (0, Nm.x)(am.root),
                  gm = nm ? !(0, Mm.x)(nm) : Boolean(am.layer.close),
                  cm = !nm && am.layer.closeLabelKey ? am.layer.closeLabelKey : Om.labelKey,
                  Fm = gm ? [{
                    ...Om,
                    labelKey: cm
                  }] : [],
                  Vm = rQ(am.layer.kind) ? [{
                    glyphs: SO("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === xm) return Xm.push({
                  glyphs: SO("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Xm.push({
                  glyphs: SO("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Xm.push(...Fm), Xm.push(...Vm), Xm.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), ba() && Xm.push({
                  glyphs: SO("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Xm;
                const Dm = la.getFocused();
                Dm && (0, ta.d)(Dm) ? Xm.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Dm && (0, Nm.F)(Dm) ? Xm.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== Dm && void 0 !== Dm && Dm.matches("[data-pad-no-action]") || Xm.push({
                  glyphs: SO("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const um = Dm ? null === (mm = cQ(Dm)) || void 0 === mm ? void 0 : mm.dataset.padSecondary : void 0;
                um && Xm.push({
                  glyphs: SO("menuSecondary"),
                  labelKey: um
                }), Xm.push(...null !== Dm && void 0 !== Dm && Dm.closest("[data-pad-friends-column]") ? [Om] : Fm), Xm.push(...Vm);
                const Pm = "home" === am.layer.kind;
                if (jQ(am.root) || !hQ(am.root) && !qQ(am) ? Pm && Xm.push({
                    glyphs: SO("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : Xm.push({
                    glyphs: SO("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Pm && (Xm.push(...TO("inventory", "controller:menusFriends")), um || Xm.push({
                    glyphs: SO("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), Xm.push(...TO("pause", "general:menu")), Xm.push(...TO("leaderboard", "controller:menusNotifications"))), "inGame" === Ym.e.get("gameState") && "popup" !== am.layer.kind && (0, xQ.v)()) {
                  const mm = (0, aQ.u)(QQ.d.stack()) && WQ();
                  Xm.push(...TO("leaderboard", mm ? "controller:menusLobby" : "controller:menusClose"))
                }
                return Xm.push({
                  glyphs: SO("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Xm
              })(),
              Qm = fO(um.current),
              am = ((mm, xm) => `${mm.map((mm=>`${mm.glyphs.join("+")}:${mm.labelKey}`)).join("|")}@${xm}`)(xm, Qm);
            am !== mm && (mm = am, (0, gm.unstable_batchedUpdates)((() => {
              cm(xm), Dm(Qm)
            }))), hO(um.current)
          };
          xm(), Pm.current = xm;
          const Qm = requestAnimationFrame(xm),
            am = setInterval(xm, 150);
          return () => {
            Pm.current = null, cancelAnimationFrame(Qm), clearInterval(am), hO(null)
          }
        }), [tm]), (0, Tm.useLayoutEffect)((() => {
          if (!tm) return;
          if (0 === nm.length) return void hO(null);
          const mm = fO(um.current);
          mm === Vm ? hO(um.current) : Dm(mm)
        }), [tm, nm, Vm]), tm && 0 !== nm.length ? (0, sm.jsx)("div", {
          ref: um,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Vm ? void 0 : {
            bottom: Vm
          },
          "aria-hidden": !0,
          children: nm.map((xm => (0, sm.jsxs)("div", {
            className: "PadButtonHint",
            children: [xm.glyphs.map((mm => (0, sm.jsx)(yX, {
              glyph: mm,
              className: "PadButtonHintGlyph"
            }, mm))), (0, sm.jsx)("span", {
              children: mm(xm.labelKey)
            })]
          }, xm.labelKey)))
        }) : null
      };
    var NO = Qm(1557);
    const wO = [Mm.c, "label", "[data-pad-slider]"].join(","),
      IO = "data-pad-cursor-probe",
      EO = mm => {
        var xm;
        const Qm = (mm => {
          const xm = [];
          for (let am = mm; am && am !== document.body && am !== document.documentElement && (xm.push(am), !(xm.length > 8)); am = am.parentElement);
          const Qm = document.documentElement.classList.contains(Fm.t) ? xm[xm.length - 1] : void 0;
          null === Qm || void 0 === Qm || Qm.setAttribute(IO, "");
          try {
            return xm.map((mm => ({
              element: mm,
              cursor: getComputedStyle(mm).cursor
            })))
          } finally {
            null === Qm || void 0 === Qm || Qm.removeAttribute(IO)
          }
        })(mm);
        if ("pointer" !== (null === (xm = Qm[0]) || void 0 === xm ? void 0 : xm.cursor)) return null;
        let am = 0;
        for (; am + 1 < Qm.length && "pointer" === Qm[am + 1].cursor;) am++;
        return Qm[am].element
      },
      BO = (mm, xm, Qm, am) => {
        const Xm = am.root.contains(mm) ? am.root : null;
        for (let Om = mm; Om && Om !== document.body && Om !== document.documentElement; Om = Om.parentElement) {
          if (Om instanceof HTMLElement && (0, Sm.m)(Om, xm) && (0, Sm.e)(Om, xm, Qm)) return Om;
          if (Om === Xm) break
        }
        return "home" === am.layer.kind || "gamePage" === am.layer.kind ? ((mm, xm) => {
          const Qm = document.scrollingElement;
          return Qm instanceof HTMLElement && ![document.documentElement, document.body].some((xm => {
            const Qm = getComputedStyle(xm),
              am = "y" === mm ? Qm.overflowY : Qm.overflowX;
            return "hidden" === am || "clip" === am
          })) && (0, Sm.e)(Qm, mm, xm) ? Qm : null
        })(xm, Qm) : null
      };
    const pO = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Vm.d)(bm.v), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const mm = ym.e.register({
              name: "cursor",
              isActive: () => "cursor" === Va(),
              onFrame: mm => {
                this.onFrame(mm)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: mm => (0, ym.i)(mm) || mm === (0, Km.k)("menuConfirm") && (0, Nm.H)((0, Fm.c)())
            }),
            xm = (0, xa.g)((mm => {
              const xm = mm.getRoot();
              xm && this.layerPoints.delete(xm), xm === this.layerRoot && (this.layerRoot = null)
            })),
            Qm = cm.k.subscribe("appManagerUpdated|activeInputDevice", (mm => {
              "gamepad" !== mm && this.active && !this.hidden && this.hide()
            }));
          return () => {
            mm(), xm(), cm.k.unsubscribe(Qm), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Fm.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.LK()
        }
        activate(mm) {
          this.active = !0, this.hidden = !1;
          const xm = ya();
          !xm || xm.root && xm.root !== mm.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(mm), this.jumpTo(xm.point))
        }
        jumpTo(mm) {
          this.state = {
            x: mm.x,
            y: mm.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.LK())
        }
        onFrame(mm) {
          const xm = (0, xa.f)();
          if (!xm) return;
          if (this.active || this.activate(xm), this.followPage(xm)) return;
          this.followLayer(xm);
          const Qm = mm.wokeDevice ? (0, Fm.c)() : null;
          if (Qm && this.jumpTo(Qm), !(0, Fm.h)()) return void this.hide();
          const am = (0, Km.k)("menuToggleCursor");
          if (mm.wasPressed(am)) return ym.e.consumeButton(am), void Ka(this.getHandoff(null));
          if (this.handBackToFocus(mm)) return;
          const Xm = (0, Km.k)("menuConfirm"),
            Om = (0, Km.k)("menuSecondary");
          if (mm.wasPressed((0, Km.k)("menuBack"))) return (0, Nm.k)(xm.root) || (0, Nm.f)(xm.root) || (0, xa.b)(), void this.LK();
          if (CQ(null, mm, xm)) return mm.wasReleased(Xm) && this.press && (this.updateHit(!1), this.updateConfirm(mm, Xm)), void this.LK();
          if (document.pointerLockElement) return void this.hide();
          const nm = Da() ? {
              x: 0,
              y: 0
            } : (mm => {
              const xm = (mm, xm) => (mm ? 1 : 0) - (xm ? 1 : 0);
              return {
                x: xm(mm.isHeld("Right"), mm.isHeld("Left")),
                y: xm(mm.isHeld("Down"), mm.isHeld("Up"))
              }
            })(mm),
            gm = (0, em.g)().moveDeadzone,
            Ym = ((mm, xm) => {
              const Qm = (0, bm.l)(mm, Jm(xm));
              return Math.hypot(Qm.x, Qm.y)
            })(mm.leftStick, gm) > 0 || 0 !== nm.x || 0 !== nm.y;
          if (this.hidden) {
            const xm = mm.wasPressed(Xm),
              Qm = mm.wasPressed(Om);
            if (!Ym && !km(mm.rightStick) && !xm && !Qm && !mm.wokeDevice) return void this.LK();
            if (this.hidden = !1, this.updateHit(!1), xm || Qm) return xm && (this.press = {
              kind: "ignored"
            }, mm.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.LK()
          }
          this.movePendingPageStart(Ym);
          const cm = this.getPoint();
          this.state = Zm(this.state, {
            stick: mm.leftStick,
            moveDeadzone: gm,
            dpad: nm,
            dtMs: mm.dtMs,
            cursorSpeedPercent: (0, em.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Vm = this.state.x !== cm.x || this.state.y !== cm.y,
            Dm = [Xm, Om].some((xm => mm.wasPressed(xm) || mm.wasReleased(xm)));
          (Vm || Dm || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Vm), this.updateConfirm(mm, Xm), this.updateSecondary(mm, Om), this.updateScroll(mm, xm), this.LK()
        }
        followPage(mm) {
          const xm = "home" === mm.layer.kind || "gamePage" === mm.layer.kind,
            Qm = this.page;
          if (this.page = xm ? {
              key: (0, xa.k)(mm.layer),
              root: mm.root
            } : null, !this.page || !Qm || Qm.root !== mm.root || Qm.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(mm), "hybrid" === ca()) return ga = null, Oa = null, Ya.lock(), !0;
          const {
            key: am
          } = this.page;
          return this.pendingPageStart = {
            root: mm.root,
            key: am,
            returning: la.notePageEnteredByCursor(am),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(mm) {
          const xm = this.pendingPageStart;
          if (!xm) return;
          if (mm || xm.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Qm = xm.returning ? la.recallStop(xm.root, xm.key) : null;
          if (!Qm && xm.returning && performance.now() - xm.enteredAtMs < 1e3) return;
          const am = null !== Qm && void 0 !== Qm ? Qm : la.pickInitial(xm.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: xm.enteredAtMs
          });
          am && (this.pendingPageStart = null, this.jumpTo((0, Nm.z)(am)))
        }
        setLayer(mm) {
          this.layerRoot = mm.root, this.layerOrder = mm.order
        }
        followLayer(mm) {
          var xm;
          if (mm.root === this.layerRoot) return;
          null !== (xm = this.layerRoot) && void 0 !== xm && xm.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Qm = this.layerPoints.get(mm.root),
            am = Qm && mm.order <= this.layerOrder ? Qm : la.getLayerStartPoint(mm.root);
          this.setLayer(mm), this.jumpTo(am)
        }
        getHandoff(mm) {
          var xm;
          return {
            point: this.getPoint(),
            element: null !== (xm = this.interactive) && void 0 !== xm ? xm : this.findDraggedSliderNearby(),
            direction: mm
          }
        }
        findDraggedSliderNearby() {
          const mm = this.draggedSlider;
          if (null === mm || void 0 === mm || !mm.isConnected) return null;
          const xm = mm.getBoundingClientRect(),
            {
              y: Qm
            } = this.getPoint();
          return Qm >= xm.top - 40 && Qm <= xm.bottom + 40 ? mm : null
        }
        handBackToFocus(mm) {
          if (!Da()) return !1;
          const xm = bm.C.find((xm => mm.wasPressed(xm)));
          return !!xm && (Qm = this.getHandoff(xm), ga = aa(Qm), Oa = null, Ya.lock(), ym.e.handOffHeldInput(), !0);
          var Qm
        }
        getAssistContext() {
          const mm = this.interactive;
          if (null === mm || void 0 === mm || !mm.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const xm = mm.getBoundingClientRect();
          if (xm.width > .4 * window.innerWidth || xm.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Qm = (0, em.g)().cursorMagnetism && !(0, NO.f)(mm) && !mm.closest("[data-pad-slider]"),
            am = this.magnet && this.magnet !== mm && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : xm;
          return {
            overInteractive: !0,
            magnetTarget: Qm ? {
              x: am.left + am.width / 2,
              y: am.top + am.height / 2
            } : null
          }
        }
        updateHit(mm) {
          this.lastHitTestMs = performance.now();
          const xm = this.getPoint(),
            Qm = document.elementFromPoint(xm.x, xm.y),
            am = Qm && !(0, um.q)(Qm) && (mm => {
              var xm;
              const Qm = (0, xa.f)();
              return !(Qm && !Qm.root.contains(mm) && !mm.closest(".tooltip-container")) || !(null !== (xm = document.getElementById("root")) && void 0 !== xm && xm.contains(mm))
            })(Qm) ? Qm : null;
          if (am !== this.hit) return (0, Nm.o)(this.hit, am, xm), this.hit = am, void this.setInteractive(am ? (mm => {
            const xm = mm.closest(wO);
            if (xm) {
              var Qm, am;
              const mm = null !== (Qm = null === (am = xm.parentElement) || void 0 === am ? void 0 : am.closest("[data-pad-focusable]")) && void 0 !== Qm ? Qm : xm;
              return (0, Mm.x)(mm) ? {
                element: null,
                magnet: null
              } : {
                element: mm,
                magnet: xm
              }
            }
            const Xm = EO(mm);
            return {
              element: Xm,
              magnet: Xm
            }
          })(am) : {
            element: null,
            magnet: null
          });
          mm && am && (0, Nm.o)(am, am, xm)
        }
        setInteractive(mm) {
          let {
            element: xm,
            magnet: Qm
          } = mm;
          this.interactive = xm, this.magnet = Qm
        }
        clearHover() {
          this.hit && (0, Nm.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const mm = this.hit;
          if (!mm || (0, Nm.F)(mm)) return {
            kind: "ignored"
          };
          const xm = (0, ta.d)(mm),
            Qm = mm.closest("[data-pad-slider]");
          return xm && Qm ? {
            kind: "slider",
            slider: Qm,
            adjuster: xm
          } : ((0, Nm.p)(mm, this.getPoint()), {
            kind: "pointer",
            target: mm
          })
        }
        applySliderFraction(mm) {
          var xm;
          const Qm = mm.slider.getBoundingClientRect(),
            am = Qm.height > Qm.width,
            Xm = null === (xm = mm.slider.querySelector("[data-pad-slider-handle]")) || void 0 === xm ? void 0 : xm.getBoundingClientRect(),
            Om = Xm ? am ? Xm.height : Xm.width : 0,
            nm = (am ? Qm.height : Qm.width) - Om;
          if (nm <= 0) return;
          const gm = am ? Qm.bottom - Om / 2 - this.state.y : this.state.x - Qm.left - Om / 2;
          mm.adjuster.setFraction(Math.max(0, Math.min(1, gm / nm)))
        }
        updateConfirm(mm, xm) {
          mm.wasPressed(xm) && (this.press = mm.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Qm = this.press;
          if (!Qm) return;
          if (mm.isHeld(xm)) return "slider" === Qm.kind && this.applySliderFraction(Qm), void this.updateRepeat();
          this.press = null;
          const am = this.repeated;
          if (this.endRepeat(), !mm.wasReleased(xm)) return void this.endPressWithoutClick(Qm);
          const Xm = this.getPoint(),
            Om = this.hit;
          if ("slider" === Qm.kind && Qm.adjuster.endDrag(), "pointer" === Qm.kind) {
            const mm = null !== Om && void 0 !== Om ? Om : Qm.target.isConnected ? Qm.target : null;
            mm && (0, Nm.t)(mm, Xm);
            const xm = Om && Qm.target.isConnected && !am ? ((mm, xm) => {
              for (let Qm = mm; Qm; Qm = Qm.parentElement)
                if (Qm.contains(xm)) return Qm;
              return null
            })(Qm.target, Om) : null;
            xm && (la.noteCursorActivation(xm), (0, um.g)(xm, new MouseEvent("click", (0, Nm.P)(Xm, 0, 0))), (0, Nm.i)(xm), (0, Nm.N)(xm) && (0, Nm.L)(xm))
          }
        }
        beginRepeat() {
          var mm, xm, Qm;
          const am = null !== (mm = null === (xm = this.hit) || void 0 === xm ? void 0 : xm.closest("[data-pad-repeat]")) && void 0 !== mm ? mm : null;
          this.repeatStop = am, this.repeatKey = null !== (Qm = null === am || void 0 === am ? void 0 : am.getAttribute("data-pad-repeat")) && void 0 !== Qm ? Qm : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const mm = this.repeatStop;
          if (!mm) return;
          const xm = this.hit;
          mm.isConnected && !(0, Mm.x)(mm) && mm.getAttribute("data-pad-repeat") === this.repeatKey && xm && mm.contains(xm) ? mm.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, la.noteCursorActivation(mm), (0, Hx.g)((() => {
            (0, um.g)(mm, new MouseEvent("click", (0, Nm.P)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(mm) {
          "slider" === mm.kind && mm.adjuster.endDrag(), "pointer" === mm.kind && mm.target.isConnected && (0, Nm.t)(mm.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(mm, xm) {
          mm.wasPressed(xm) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !mm.isHeld(xm) && (this.secondaryArmed = !1, mm.wasReleased(xm) && this.hit && (0, Nm.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(mm, xm) {
          const Qm = om(mm.rightStick, mm.dtMs);
          if (0 === Qm.x && 0 === Qm.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Qm.x,
            y: this.scrollRemainder.y + Qm.y
          };
          const am = Math.trunc(this.scrollRemainder.x),
            Xm = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - am,
            y: this.scrollRemainder.y - Xm
          };
          const Om = this.hit;
          if (!Om) return;
          let nm = !1;
          if (0 !== Xm) {
            const mm = BO(Om, "y", Xm > 0 ? 1 : -1, xm);
            mm && (mm.scrollBy({
              top: Xm,
              behavior: "instant"
            }), nm = !0)
          }
          if (0 !== am) {
            const mm = BO(Om, "x", am > 0 ? 1 : -1, xm);
            mm && (mm.scrollBy({
              left: am,
              behavior: "instant"
            }), nm = !0)
          }
          nm && (this.lastHitTestMs = -1 / 0)
        }
        LK() {
          Im.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      lO = () => {
        const mm = (0, Tm.useMemo)((() => new hm), []),
          xm = (0, Fm.y)();
        return (0, Tm.useEffect)((() => {
          if (!xm) return;
          let Qm = 0,
            am = {
              of: null,
              atMs: 0,
              list: []
            };
          const Xm = document.getElementsByClassName(ua),
            Om = mm => {
              for (const xm of [...Xm]) xm !== mm && xm.classList.remove(ua)
            },
            nm = () => {
              var xm;
              Qm = requestAnimationFrame(nm);
              const Xm = (() => {
                const mm = la.getFocused();
                if (la.isActive() && null !== mm && void 0 !== mm && mm.isConnected) return mm;
                const xm = pO.getHighlighted();
                return null !== xm && void 0 !== xm && xm.isConnected ? xm : null
              })();
              Om(Xm), Xm && !Xm.classList.contains(ua) && Xm.classList.add(ua);
              const gm = null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.closest("[data-pad-reticle-box]")) && void 0 !== xm ? xm : Xm;
              mm.show(gm ? ((mm, xm) => {
                let Qm = mm.left,
                  am = mm.top,
                  Xm = mm.right,
                  Om = mm.bottom;
                for (const nm of xm) {
                  if (!nm) continue;
                  const mm = (0, Sm.k)(nm);
                  Qm = Math.max(Qm, mm.left), am = Math.max(am, mm.top), Xm = Math.min(Xm, mm.right), Om = Math.min(Om, mm.bottom)
                }
                return Xm <= Qm || Om <= am ? null : {
                  left: Qm,
                  top: am,
                  width: Xm - Qm,
                  height: Om - am
                }
              })(gm.getBoundingClientRect(), (mm => {
                const xm = performance.now();
                return (am.of !== mm || xm - am.atMs > 500) && (am = {
                  of: mm,
                  atMs: xm,
                  list: [(0, Sm.i)(mm, "y"), (0, Sm.i)(mm, "x")]
                }), am.list
              })(gm)) : null)
            };
          return Qm = requestAnimationFrame(nm), () => {
            cancelAnimationFrame(Qm), Om(null), mm.hide()
          }
        }), [xm, mm]), (0, sm.jsx)(Um, {
          placer: mm,
          className: "PadFocusRing"
        })
      },
      MO = (mm, xm) => {
        mm.style.transform = `translate3d(${xm.x}px, ${xm.y}px, 0)`, mm.classList.toggle("Visible", xm.visible), mm.classList.toggle("Pressed", xm.pressed)
      },
      iO = () => {
        const mm = (0, Tm.useRef)(null);
        return (0, Tm.useEffect)((() => {
          const xm = Im.subscribe((xm => {
            mm.current && MO(mm.current, xm)
          }));
          return mm.current && MO(mm.current, Im.get()), xm
        }), []), (0, sm.jsx)("div", {
          ref: mm,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, sm.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      WO = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      jO = "PadOverThirdParty",
      qO = new Set(WO.map((mm => mm.id))),
      zO = () => {
        const mm = WO.map((mm => {
            let {
              id: xm,
              find: Qm,
              startSelectors: am
            } = mm;
            return (0, xa.j)({
              id: xm,
              kind: "popup",
              getRoot: () => {
                const mm = Qm(),
                  xm = mm ? ((mm, xm) => {
                    var Qm;
                    for (const am of xm) {
                      const xm = mm.querySelector(am);
                      if (xm) return xm
                    }
                    return null !== (Qm = [...mm.querySelectorAll("button")].find((mm => !mm.matches(".fc-cta-consent")))) && void 0 !== Qm ? Qm : null
                  })(mm, am) : null;
                if (mm && xm && !xm.hasAttribute("data-pad-default-focus")) {
                  for (const xm of mm.querySelectorAll("[data-pad-default-focus]")) xm.removeAttribute("data-pad-default-focus");
                  for (const xm of mm.querySelectorAll("[data-pad-hint-bar-avoid]")) xm.removeAttribute("data-pad-hint-bar-avoid");
                  xm.setAttribute("data-pad-default-focus", ""), ((mm, xm) => {
                    let Qm = mm;
                    for (let am = mm.parentElement; am && xm.contains(am) && !(am.getBoundingClientRect().height >= window.innerHeight / 2); am = am.parentElement) Qm = am;
                    return Qm
                  })(xm, mm).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return mm
              },
              close: null,
              memoryKey: null
            })
          })),
          xm = document.documentElement,
          Qm = nm.i.onFrame((() => {
            const mm = (0, Fm.h)() ? (0, xa.f)() : null,
              Qm = !!mm && (am = mm.layer, qO.has(am.id));
            var am;
            xm.classList.contains(jO) !== Qm && xm.classList.toggle(jO, Qm)
          }));
        return () => {
          for (const xm of mm) xm();
          Qm(), xm.classList.remove(jO)
        }
      };
    var LO = Qm(1929);
    const CO = "PadLargePointer",
      RO = () => {
        (0, Tm.useEffect)((() => {
          const mm = (0, um.m)(document.body),
            xm = la.install(),
            Qm = pO.install(),
            am = zO();
          return () => {
            mm(), xm(), Qm(), am()
          }
        }), []);
        const {
          largePointer: mm
        } = (0, em.r)(), xm = (0, kO.x)() && mm;
        return (0, Tm.useEffect)((() => {
          if (xm) return document.documentElement.classList.add(CO), () => {
            document.documentElement.classList.remove(CO)
          }
        }), [xm]), (0, gm.createPortal)((0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsx)(UO, {}), (0, sm.jsx)(lO, {}), (0, sm.jsx)(iO, {})]
        }), (0, LO.g)())
      };
    var HO = Qm(13570),
      mn = Qm(13593),
      xn = Qm(13581);
    Qm(13631);
    const Qn = (mm, xm) => {
        const [Qm, am] = (0, Tm.useState)(!1), [Xm, Om] = (0, Tm.useState)(null), nm = (0, Tm.useRef)(null), gm = (0, Tm.useCallback)((mm => {
          nm.current = mm, Om(mm)
        }), []), Ym = (0, Tm.useCallback)((() => {
          am(!1), gm(null)
        }), [gm]), Km = (0, Tm.useCallback)((() => {
          am(!0)
        }), []), ym = (0, Tm.useCallback)(((mm, xm) => {
          gm((0, xn.G)(mm, xm, nm.current))
        }), [gm]);
        return (0, Tm.useLayoutEffect)((() => (xm(Qm), (0, oO.w)(mm, Qm), cm.k.LK(oO.m), () => {
          xm(!1), (0, oO.w)(mm, !1), cm.k.LK(oO.m)
        })), [Qm, mm, xm]), (0, nX.d)("appManagerUpdated|activeInputDevice", (mm => {
          "gamepad" !== mm && Ym()
        })), (0, nX.d)("appManagerUpdated|gameState", (mm => {
          "inGame" !== mm && Ym()
        })), (0, nX.d)("appManagerUpdated|menuStack", (() => {
          (0, xQ.s)() && Ym()
        })), {
          open: Qm,
          picked: Xm,
          pickedRef: nm,
          show: Km,
          aim: ym,
          close: Ym
        }
      },
      an = mm => {
        let {
          className: xm,
          slotCount: Qm,
          picked: am,
          slotLabel: Xm,
          renderSlot: Om,
          centre: nm,
          maskedSlot: gm
        } = mm;
        const Ym = Array.from({
          length: Qm
        }, ((mm, xm) => xm));
        return (0, sm.jsx)("div", {
          className: dm()("EmoteWheelOverlay PadRadialWheel", xm),
          children: (0, sm.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * xn.x + "rem",
              height: 2 * xn.x + "rem"
            },
            children: [(0, sm.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${xn.p} ${xn.p}`,
              children: [Ym.map((mm => (0, sm.jsx)("path", {
                d: (0, xn.y)(mm, Qm, xn.h, xn.k, xn.n),
                className: dm()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: mm === am
                }),
                "aria-label": Xm(mm),
                "data-replay-mask-text": (null === gm || void 0 === gm ? void 0 : gm(mm)) || void 0
              }, mm))), (0, sm.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: xn.h,
                cy: xn.h,
                r: xn.n
              }), (0, sm.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: xn.h,
                cy: xn.h,
                r: xn.k
              }), null !== am && (0, sm.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, xn.y)(am, Qm, xn.h, xn.k, xn.n)
              })]
            }), Ym.map((mm => {
              const xm = (0, xn.A)(mm, Qm);
              return (0, sm.jsx)("div", {
                className: dm()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: mm === am
                }),
                style: {
                  left: `calc(50% + ${xn.e*Math.cos(xm)}rem)`,
                  top: `calc(50% + ${xn.e*Math.sin(xm)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === gm || void 0 === gm ? void 0 : gm(mm)) || void 0,
                children: Om(mm)
              }, mm)
            })), (0, sm.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: nm
            })]
          })
        })
      },
      Xn = HX.g.length,
      On = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = Qn("chat", TQ.m), Qm = (0, eO.p)(), am = (0, eO.l)(), Om = mm => void 0 !== am[HX.g[mm]];
        return (0, nX.d)(TQ.l, (() => {
          xm.open || (0, HO.d)() || (0, mn.t)() || "inGame" !== Ym.e.get("gameState") || (0, xQ.s)() || !(0, oQ.b)() || xm.show()
        })), (0, nX.d)(TQ.f, (mm => {
          xm.open && xm.aim(mm, Xn)
        })), (0, nX.d)(TQ.h, (() => {
          var mm;
          if (!xm.open) return;
          const am = xm.pickedRef.current;
          null !== am ? HX.h.claim(performance.now()) && (xm.close(), null === (mm = (0, oQ.b)()) || void 0 === mm || mm.sendLine(Qm[am])) : xm.close()
        })), (0, nX.d)(TQ.g, xm.close), xm.open ? (0, sm.jsx)(an, {
          className: "QuickChatWheel",
          slotCount: Xn,
          picked: xm.picked,
          slotLabel: mm => Qm[mm],
          renderSlot: mm => Qm[mm],
          maskedSlot: Om,
          centre: null === xm.picked ? mm("controller:quickChatPick") : (0, sm.jsx)("span", {
            "data-replay-mask-text": Om(xm.picked) || void 0,
            children: Qm[xm.picked]
          })
        }) : null
      },
      nn = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = Qn("actionButton", mn.w), [Qm, am] = (0, Tm.useState)([]);
        if ((0, nX.d)(mn.m, (mm => {
            xm.open || (0, HO.d)() || (0, TQ.c)() || "inGame" !== Ym.e.get("gameState") || (0, xQ.s)() || (am(mm), xm.show())
          })), (0, nX.d)(mn.d, (mm => {
            xm.open && xm.aim(mm, Qm.length)
          })), (0, nX.d)(mn.k, (() => {
            if (!xm.open) return;
            const mm = xm.pickedRef.current;
            xm.close(), null !== mm && cm.k.LK(mn.q, Qm[mm])
          })), (0, nX.d)(mn.h, xm.close), !xm.open) return null;
        const Om = null !== xm.picked ? Qm[xm.picked] : null;
        return (0, sm.jsx)(an, {
          className: "ActionWheel",
          slotCount: Qm.length,
          picked: xm.picked,
          slotLabel: xm => {
            const am = Qm[xm];
            return "reload" === am.kind ? mm("controller:gameplayReload") : "customButton" === am.kind ? am.description || am.icon : "touchButton" === am.kind && "string" === typeof am.label ? am.label : ""
          },
          renderSlot: mm => (0, sm.jsx)(FX, {
            action: Qm[mm]
          }),
          centre: Om ? (0, sm.jsx)(FX, {
            action: Om
          }) : mm("controller:actionWheelPick")
        })
      };
    var gn = Qm(89);
    const Yn = () => ((0, Tm.useEffect)((() => {
        var mm, xm;
        const Qm = (0, um.m)(document.getElementById("root")),
          am = (0, Fm.e)(),
          Xm = (() => {
            const mm = [cm.k.subscribe(Wa.e, (() => {
                La("blockBreak")
              })), cm.k.subscribe("damagedByOtherPlayer", (0, ia.k)((() => {
                La("damage")
              }))), cm.k.subscribe("yourAttackHit", (0, ia.k)((mm => {
                let {
                  hitSelf: xm
                } = mm;
                xm || La("hit")
              })))],
              xm = nm.i.onActivePadChanged((mm => {
                mm && La("connect")
              }));
            return () => {
              for (const xm of mm) cm.k.unsubscribe(xm);
              xm()
            }
          })(),
          Om = (() => {
            const mm = new QX({
              getVisitId: xX.g,
              peekVisitId: xX.s,
              readReportedVisitId: () => {
                const mm = mX.i.getItem(aX);
                return "string" === typeof mm ? mm : null
              },
              writeReportedVisitId: mm => {
                mX.i.setItem(aX, mm)
              },
              isPadActive: Fm.h,
              getPadFamily: () => {
                var mm, xm;
                return null !== (mm = null === (xm = nm.i.getActivePad()) || void 0 === xm ? void 0 : xm.family) && void 0 !== mm ? mm : null
              },
              canReport: Ra.isBloxdGa4Ready,
              getInputType: Ha.c,
              report: Ra.logControllerUsedToGtag
            });
            let xm = 0,
              Qm = null;
            const am = Xm => {
                null === Qm && ("notReady" !== mm.check(Xm) || null !== Qm || xm >= 20 || (xm++, Qm = setTimeout((() => {
                  Qm = null, am(!1)
                }), 3e3)))
              },
              Xm = cm.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
                am(!0)
              })),
              Om = (0, xX.o)((() => {
                xm = 0, am(!0)
              }));
            return () => {
              cm.k.unsubscribe(Xm), Om(), null !== Qm && clearTimeout(Qm)
            }
          })(),
          gm = nm.i.onFrame(((mm, xm, Qm) => {
            const am = (0, Fm.p)(mm, Qm);
            ym.e.dispatch(mm, xm, am)
          }));
        let Km = null !== (mm = null === (xm = nm.i.getActivePad()) || void 0 === xm ? void 0 : xm.family) && void 0 !== mm ? mm : null;
        const bm = nm.i.onActivePadChanged((mm => {
            var xm, Qm;
            (ym.e.reset(), (0, Fm.w)(), cm.k.LK(nm.e, mm), (null !== (xm = null === mm || void 0 === mm ? void 0 : mm.family) && void 0 !== xm ? xm : null) !== Km) && (Km = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.family) && void 0 !== Qm ? Qm : null, cm.k.LK(em.b, (0, em.g)()));
            !mm && (0, Fm.h)() && (0, Fm.x)(Ym.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Vm = () => {
            "visible" !== document.visibilityState && ym.e.clear()
          },
          Dm = () => {
            ym.e.clear()
          };
        document.addEventListener("visibilitychange", Vm), window.addEventListener("blur", Dm), nm.i.start(), (0, Ca.k)();
        const Pm = null;
        return () => {
          Qm(), am(), Xm(), Om(), gm(), bm(), document.removeEventListener("visibilitychange", Vm), window.removeEventListener("blur", Dm), nm.i.stop(), null === Pm || void 0 === Pm || Pm()
        }
      }), []), (0, sm.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, sm.jsx)(JX, {}), (0, sm.jsx)(dX, {}), (0, sm.jsx)(sX, {}), (0, sm.jsx)(AO, {}), (0, sm.jsx)(RO, {}), (0, sm.jsx)(On, {}), (0, sm.jsx)(nn, {})]
      })),
      vn = () => gn.featureFlags.useControllerSupport ? (0, sm.jsx)(Yn, {}) : null;
    var cn = Qm(12947),
      Kn = Qm(13638);
    const yn = new Set(Ca.h),
      en = mm => `${Kn.i}${(0,em.k)()}/${mm}`,
      Fn = mm => {
        if (!(0, Kn.e)(mm)) return null;
        const [xm, Qm] = mm.slice(Kn.i.length).split("/");
        return (0, cn.e)(xm) && yn.has(Qm) ? (0, Ca.f)(xm, Qm) : null
      };
    var bn = Qm(13645);
    const Vn = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, Fm.y)(), {
          gameState: Qm,
          isUiHidden: am
        } = (0, Ym.s)(["gameState", "isUiHidden"]), {
          hideButtonHints: Om,
          sneakMode: nm
        } = (0, em.r)(), [gm, cm] = (0, Tm.useState)(bn.b);
        return (0, nX.d)(tX.s, cm), xm && !am && "inGame" === Qm && gm ? (0, sm.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Om && (0, sm.jsx)(yX, {
            glyph: (0, Km.k)("toggle" === nm ? "sneak" : "sneakToggle")
          }), (0, sm.jsx)("span", {
            children: mm("controller:gameplaySneaking")
          })]
        }) : null
      },
      Dn = 12,
      un = mm => {
        let {
          trigger: xm,
          className: Qm,
          children: am
        } = mm;
        const Xm = (0, Tm.useRef)(null);
        return (0, Tm.useEffect)((() => {
          let mm = 0;
          const Qm = (0, Sm.i)(xm, "y"),
            am = () => {
              mm = requestAnimationFrame(am);
              const Om = Xm.current;
              if (!Om || null === xm || void 0 === xm || !xm.isConnected) return;
              const {
                left: nm,
                top: gm
              } = function(mm, xm, Qm) {
                let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Om = mm.left + mm.width / 2,
                  nm = Math.max(Dn, Qm.width - Dn - xm.width),
                  gm = Math.min(Math.max(Om - xm.width / 2, Dn), nm),
                  Ym = Qm.height - am;
                let cm = 0,
                  Km = Ym;
                if (Xm) {
                  const mm = Math.max(0, Xm.top),
                    am = Math.min(Ym, Xm.bottom);
                  am - mm >= Math.max(Qm.height / 2, xm.height + 24) && (cm = mm, Km = am)
                }
                const ym = mm.top + mm.height / 2 < (cm + Km) / 2 ? Km - Dn - xm.height : cm + Dn;
                return {
                  left: gm,
                  top: Math.max(Dn, ym)
                }
              }(xm.getBoundingClientRect(), {
                width: Om.offsetWidth,
                height: Om.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(dO)) || 0, null !== Qm && void 0 !== Qm && Qm.isConnected ? Qm.getBoundingClientRect() : null);
              Om.style.transform = `translate3d(${Math.round(nm)}px, ${Math.round(gm)}px, 0)`, Om.style.visibility = "visible"
            };
          return am(), () => {
            cancelAnimationFrame(mm)
          }
        }), [xm]), (0, sm.jsx)("div", {
          ref: Xm,
          className: Qm,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: am
        })
      };
    var Pn = Qm(1835),
      tn = Qm(13651),
      Jn = Qm(1934),
      An = Qm(2762),
      Zn = Qm(5111),
      kn = Qm(13657),
      Sn = Qm(13660);
    const Tn = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      rn = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, Fm.y)(), Qm = (0, tn.c)(), am = (0, SX.j)("_tasks"), Om = (0, SX.j)("_availableLeaderboards"), nm = (0, An.h)("connectedGame", Zn.b);
        if (!xm) return null;
        const gm = (mm => {
          let {
            hasShop: xm,
            hasTasksOrLeaderboards: Qm,
            canInvite: am
          } = mm;
          const Xm = [];
          return xm && Xm.push("shop"), Qm && Xm.push("tasks"), am && Xm.push("invite"), Xm.push("leave"), Xm
        })({
          hasShop: Qm,
          hasTasksOrLeaderboards: !(!am && !Om),
          canInvite: nm
        });
        return (0, sm.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: gm.map((xm => {
            const {
              icon: Qm,
              labelKey: am
            } = Tn[xm], Xm = "leave" === xm ? Jn.T : Jn.f;
            return (0, sm.jsx)(Xm, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (mm => {
                  switch (mm) {
                    case "shop":
                      return cm.k.LK(Sn.g), void QQ.d.openPage(mQ.r.SHOP);
                    case "tasks":
                      return void QQ.d.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Zn.i)();
                    case "leave":
                      (0, kn.d)()
                  }
                })(xm)
              },
              children: (0, sm.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, sm.jsx)(Pn.d, {
                  name: Qm
                }), (0, sm.jsx)("span", {
                  children: mm(am)
                })]
              })
            }, xm)
          }))
        })
      };
    var dn = Qm(2662);
    const sn = bm.A,
      Gn = ["forward", "backward", "left", "right", "sprint"],
      fn = mm => mm.ctrlKey || mm.altKey || "Alt" === mm.key || "ArrowUp" === mm.key || "ArrowDown" === mm.key || "Tab" === mm.code || "/" === mm.key || "Slash" === mm.code;
    class hn {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(bm.Z).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(mm) {
        this.armed = mm
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || xm ? !mm.repeat && this.swallowedKeys.delete(mm.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(mm.code),
          continues: !1
        } : "Escape" === mm.key || mm.repeat && !this.swallowedKeys.has(mm.code) ? {
          swallow: !1,
          continues: !1
        } : Qm ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(mm.code), {
          swallow: !0,
          continues: (0, Fm.g)(mm)
        })
      }
      onKeyUp(mm) {
        return this.swallowedKeys.delete(mm.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Xm = (0, bm.u)(mm.values, this.previousHeld),
          Om = null === Qm ? -1 : (0, bm.n)(Qm),
          nm = Om >= 0 && Xm[Om] && !this.previousHeld[Om],
          gm = Xm.some(((mm, xm) => mm && !this.previousHeld[xm] && xm !== Om)),
          Ym = Math.hypot(mm.leftStick.x, mm.leftStick.y) >= sn,
          cm = Math.hypot(mm.rightStick.x, mm.rightStick.y) >= sn,
          Km = Ym && !this.leftStickWasPressed || cm && !this.rightStickWasPressed;
        this.previousHeld = Xm, this.leftStickWasPressed = Ym, this.rightStickWasPressed = cm;
        let ym = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, ym = !0);
        const em = !xm && nm && !am,
          Fm = !em && this.armed && !xm && (gm || Km);
        return (em || Fm) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Fm, ym = !0), {
          continues: Fm,
          back: em,
          consumeHeld: ym
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Un = new Set([...dn.j, ...dn.D]),
      Nn = mm => ((mm, xm, Qm) => {
        const am = Object.keys(xm).filter((am => !Qm.has(am) && xm[am].includes(mm)));
        return am.length > 0 && am.every((mm => Gn.includes(mm)))
      })(mm, dn.t, Un),
      wn = (mm, xm, Qm) => {
        const am = new hn,
          Xm = mm => {
            if (!mm.isTrusted) return;
            const {
              swallow: Qm,
              continues: Xm
            } = am.onKeyDown(mm, !(0, Fm.D)(mm) || (0, Ma.i)() || (0, xQ.s)(), Nn(mm.code));
            Qm && (mm.stopImmediatePropagation(), fn(mm) && mm.preventDefault()), Xm && ((0, Fm.x)("keyboardMouse"), xm())
          },
          Om = mm => {
            mm.isTrusted && am.onKeyUp(mm) && (mm.stopImmediatePropagation(), fn(mm) && mm.preventDefault())
          },
          gm = () => {
            am.forgetKeys()
          };
        window.addEventListener("keydown", Xm, !0), window.addEventListener("keyup", Om, !0), window.addEventListener("blur", gm);
        const Ym = nm.i.onFrame((mm => {
            const Xm = ym.e.getActiveConsumerName(),
              Om = Qm(),
              nm = Om ? (0, Km.k)("menuBack") : null,
              gm = null !== Xm && "gameplay" !== Xm,
              {
                continues: Ym,
                back: cm,
                consumeHeld: bm
              } = am.onPadFrame(mm, gm, nm, (0, Fm.l)(mm));
            if (bm) {
              const mm = (0, em.g)().swapSticks ? "right" : "left";
              ym.e.consumeAllHeld(am.consumeLeavesMoveStick() ? mm : null)
            }
            cm ? null === Om || void 0 === Om || Om() : Ym && xm()
          })),
          cm = (0, Ma.l)(`pressToContinue:${mm}`, (() => am.blocksGameplay()));
        return {
          setArmed: mm => {
            am.setArmed(mm)
          },
          dispose: () => {
            window.removeEventListener("keydown", Xm, !0), window.removeEventListener("keyup", Om, !0), window.removeEventListener("blur", gm), Ym(), cm()
          }
        }
      };
    var In = Qm(11133),
      En = Qm(7080),
      Bn = Qm(6111),
      pn = Qm(12953);
    const Mn = mm => {
        let {
          text: xm
        } = mm;
        return (0, sm.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: xm
        })
      },
      Wn = mm => {
        let {
          label: xm,
          hint: Qm,
          options: am,
          value: Om,
          onChange: nm
        } = mm;
        const {
          t: gm
        } = (0, Xm.A)();
        return (0, sm.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, sm.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, sm.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, sm.jsx)("div", {
                className: "SliderText",
                children: xm
              }), Qm && (0, sm.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Qm
              })]
            }), (0, sm.jsx)(Bn.c, {
              options: am.map((mm => ({
                label: "label" in mm ? mm.label : gm(mm.labelKey),
                value: mm.value
              }))),
              value: Om,
              onChange: mm => {
                nm(mm.value)
              }
            })]
          })
        })
      },
      jn = mm => {
        let {
          settingKey: xm,
          label: Qm,
          range: am,
          format: Xm
        } = mm;
        const Om = (0, em.r)();
        return (0, sm.jsx)(In.h, {
          name: Qm,
          min: am.min,
          max: am.max,
          step: am.step,
          padStep: am.step,
          initValue: Om[xm],
          format: Xm,
          onChange: mm => {
            (0, em.n)({
              [xm]: (0, pn.t)(mm, am)
            })
          }
        })
      };
    var qn = Qm(13665),
      zn = Qm(13668);
    const Ln = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Cn = mm => mm instanceof DOMException && ("SecurityError" === mm.name || "NotAllowedError" === mm.name),
      Rn = mm => {
        const [xm] = [...mm.controllers].sort(((mm, xm) => zn.k[mm] - zn.k[xm]));
        return zn.j[xm]
      },
      Hn = mm => {
        (0, qn.d)().allowPhoneMotion().catch((xm => {
          mm && Cn(xm) ? mm() : console.warn("Could not enable the motion sensor", xm)
        }))
      },
      mg = mm => {
        let {
          status: xm
        } = mm;
        const {
          t: Qm
        } = (0, Xm.A)(), [am, Om] = (0, Tm.useState)(null), nm = `${xm.controllers.join(",")}|${xm.phoneMotion}`;
        (0, Tm.useEffect)((() => {
          Om(null)
        }), [nm]);
        const gm = () => {
          (0, qn.d)().connectController().then((mm => {
            Om(mm > 0 ? "openFailed" : null)
          })).catch((mm => {
            Cn(mm) ? Om("needsClick") : console.warn("Could not connect motion controller", mm)
          }))
        };
        if (xm.hidSupported) {
          let mm = Qm("controller:settingsGyroConnectHint");
          return "needsClick" === am ? mm = Qm("controller:settingsGyroConnectNeedsClick") : "openFailed" === am ? mm = Qm("controller:settingsGyroOpenFailed") : xm.controllers.length > 0 && (mm = Qm("controller:settingsGyroConnected", {
            name: Rn(xm)
          })), (0, sm.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, sm.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, sm.jsx)("div", {
                className: "ControllerSettingsHint",
                children: mm
              }), (0, sm.jsx)(Jn.f, {
                onClick: gm,
                children: Qm("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === xm.phoneMotion) return (0, sm.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, sm.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === am && (0, sm.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Qm("controller:settingsGyroAllowNeedsTap")
            }), (0, sm.jsx)(Jn.f, {
              onClick: () => {
                Hn((() => {
                  Om("needsTap")
                }))
              },
              children: Qm("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Ym = "denied" === (cm = xm.phoneMotion) && (0, gn.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : Ln[cm];
        var cm;
        return Ym ? (0, sm.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Qm(Ym)
        }) : null
      },
      xg = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, em.r)(), Qm = (0, qn.h)(), am = (0, Fm.C)(), Om = !Qm.hidSupported && Qm.phoneSupported && !Qm.padConnected, nm = (Qm.hidSupported || Qm.phoneSupported) && !Om, gm = (0, Km.k)("pause");
        return (0, sm.jsxs)(sm.Fragment, {
          children: [(0, sm.jsx)(Mn, {
            text: mm("controller:settingsGyro")
          }), Om && (0, sm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsGyroPhoneNeedsController")
          }), !nm && !Om && (0, sm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm(Qm.hidBlocked || Qm.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), nm && (0, sm.jsx)(In.e, {
            label: mm(Qm.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: xm.gyroAiming,
            onClick: mm => {
              var xm, Qm;
              (0, em.n)({
                gyroAiming: mm
              });
              const am = null === (xm = null === (Qm = navigator.userActivation) || void 0 === Qm ? void 0 : Qm.isActive) || void 0 === xm || xm;
              if (!mm || !am) return;
              const Xm = (0, qn.d)(),
                Om = Xm.getStatus();
              Om.hidSupported ? Xm.connectControllerIfNoneGranted().catch((mm => {
                console.warn("Motion controller picker unavailable", mm)
              })) : "needsPermission" === Om.phoneMotion && Hn()
            },
            circleInfoText: mm(Qm.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), nm && Qm.hidSupported && (0, sm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsGyroSteamHint")
          }), nm && xm.gyroAiming && (0, sm.jsxs)(sm.Fragment, {
            children: [(0, sm.jsx)(mg, {
              status: Qm
            }), (0, sm.jsx)(jn, {
              settingKey: "gyroSensitivity",
              label: mm("controller:settingsGyroSensitivity"),
              range: pn.L,
              format: pn.F
            }), (0, sm.jsx)(Wn, {
              label: mm("controller:settingsGyroActivation"),
              hint: "aiming" === xm.gyroActivation && (0, sm.jsx)(En.b, {
                text: mm("controller:settingsGyroAimingHint", {
                  button: En.f
                }),
                glyph: (0, Km.k)("use")
              }),
              options: pn.J,
              value: xm.gyroActivation,
              onChange: mm => {
                (0, em.n)({
                  gyroActivation: mm
                })
              }
            }), "button" === xm.gyroActivation && (0, sm.jsx)(Wn, {
              label: mm("controller:settingsGyroButton"),
              hint: mm("controller:settingsGyroButtonHint"),
              options: pn.o.filter((mm => mm !== gm || mm === xm.gyroButton)).map((mm => ({
                label: KX(am, mm),
                value: mm
              }))),
              value: xm.gyroButton,
              onChange: mm => {
                (0, em.n)({
                  gyroButton: mm
                })
              }
            })]
          })]
        })
      };
    var Qg = Qm(2196);
    const ag = () => {
      const {
        t: mm
      } = (0, Xm.A)(), xm = (0, em.r)(), Qm = (0, Fm.C)();
      return (0, sm.jsxs)(sm.Fragment, {
        children: [(0, sm.jsx)(Mn, {
          text: mm("controller:settingsAccessibility")
        }), (0, sm.jsx)(In.e, {
          label: mm("controller:settingsSwapConfirmBack"),
          checked: (0, Km.L)(xm.swapConfirmBack, Qm),
          onClick: mm => {
            (0, em.n)({
              swapConfirmBack: mm === (0, Km.L)(null, Qm) ? null : mm
            }), Qg.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: mm("controller:settingsSwapConfirmBackInfo")
        }), (0, sm.jsx)(Wn, {
          label: mm("controller:settingsButtonRepeat"),
          hint: mm("controller:settingsButtonRepeatHint"),
          options: pn.m,
          value: xm.buttonRepeat,
          onChange: mm => {
            (0, em.n)({
              buttonRepeat: mm
            })
          }
        }), (0, sm.jsx)(Wn, {
          label: mm("controller:settingsTapHoldTime"),
          hint: mm("controller:settingsTapHoldTimeHint"),
          options: pn.mb,
          value: xm.tapHoldTime,
          onChange: mm => {
            (0, em.n)({
              tapHoldTime: mm
            })
          }
        }), (0, sm.jsx)(Wn, {
          label: mm("controller:settingsEmoteButton"),
          hint: mm("wheel" === xm.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: pn.y,
          value: xm.emoteButton,
          onChange: mm => {
            (0, em.n)({
              emoteButton: mm
            })
          }
        }), (0, sm.jsx)(Wn, {
          label: mm("controller:settingsAttackMode"),
          hint: mm("toggle" === xm.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: pn.k,
          value: xm.attackMode,
          onChange: mm => {
            (0, em.n)({
              attackMode: mm
            })
          }
        }), (0, sm.jsx)(In.e, {
          label: mm("controller:settingsLargePointer"),
          checked: xm.largePointer,
          onClick: mm => {
            (0, em.n)({
              largePointer: mm
            })
          },
          circleInfoText: mm("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Xg = Qm(13670);
    const Og = new class {
        constructor(mm) {
          this.router = mm, this.current = null
        }
        claim(mm, xm) {
          const Qm = this.current;
          Qm && (this.current = null, Qm.release(), Qm.onTakenOver());
          const am = this.router.register({
              ...mm,
              name: "capture"
            }),
            Xm = {
              release: am,
              onTakenOver: xm
            };
          return this.current = Xm, () => {
            this.current === Xm && (this.current = null), am()
          }
        }
      }(ym.e),
      ng = mm => {
        (0, Tm.useEffect)((() => {
          if (!mm) return;
          const xm = mm();
          let Qm = !1;
          const am = () => {
              Qm || (Qm = !0, xm.onEnd())
            },
            Xm = Og.claim({
              isActive: () => !Qm,
              onFrame: mm => {
                xm.onFrame(mm, am)
              }
            }, am),
            Om = void 0 === xm.timeoutMs ? void 0 : window.setTimeout(am, xm.timeoutMs),
            nm = mm => {
              "Escape" === mm.key && (mm.preventDefault(), mm.stopPropagation(), am())
            };
          return window.addEventListener("keydown", nm, !0), () => {
            Qm = !0, Xm(), window.clearTimeout(Om), window.removeEventListener("keydown", nm, !0)
          }
        }), [mm])
      },
      gg = mm => {
        let {
          row: xm,
          capturing: Qm,
          onCapture: am,
          holdFillRef: Om,
          onRebind: nm,
          swapped: gm
        } = mm;
        const {
          t: Ym
        } = (0, Xm.A)();
        if ("fixed" === xm.kind) return (0, sm.jsx)(bO.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, sm.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, sm.jsx)("div", {
              className: "ControlName",
              children: Ym(xm.labelKey)
            }), (0, sm.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, sm.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, sm.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, sm.jsx)(yX, {
                    glyph: "move" === xm.stick ? (0, Km.v)() : (0, Km.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: cm
        } = xm, ym = (0, Km.k)(cm), em = (0, Km.m)(cm), Fm = ym !== em && (0, Km.e)(cm, em);
        return (0, sm.jsxs)(bO.e, {
          level: 2,
          surface: "panel",
          className: dm()("ControlRow PadControlRow", {
            Capturing: Qm
          }),
          children: [(0, sm.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, sm.jsx)("div", {
              className: "ControlName",
              children: Ym(pn.h[cm])
            }), (0, sm.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Qm && (0, sm.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, sm.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    am(cm)
                  },
                  children: (0, sm.jsx)(yX, {
                    glyph: ym
                  })
                }), Fm && (0, sm.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Ym("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    nm(cm, em)
                  },
                  children: (0, sm.jsx)(Pn.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), Qm && (0, sm.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, sm.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, sm.jsx)("span", {
                    children: Ym("controller:settingsCapturePrompt")
                  }), (0, sm.jsx)("div", {
                    ref: Om,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, sm.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    am(null)
                  },
                  children: "\xd7"
                })]
              }), Qm && (0, sm.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, sm.jsx)(En.b, {
                  text: Ym((0, Km.e)(cm, (0, Km.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: En.f
                  }),
                  glyph: (0, Km.k)("menuBack")
                })
              })]
            })]
          }), gm.map((mm => (0, sm.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, sm.jsx)(En.b, {
              text: Ym("controller:settingsSwapNotice", {
                action: Ym(pn.h[mm]),
                button: En.f
              }),
              glyph: (0, Km.k)(mm)
            })
          }, mm))), Qm && (0, sm.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${pn.p}ms`
            }
          })]
        })
      },
      Yg = [],
      vg = mm => {
        let {
          layoutSetting: xm
        } = mm;
        const {
          t: Qm
        } = (0, Xm.A)(), am = (0, em.r)();
        (0, Fm.C)();
        const Om = (0, Tm.useRef)(null),
          [nm, gm] = (0, Tm.useState)(null),
          Ym = (0, Tm.useCallback)(((mm, xm) => {
            const Qm = (0, em.g)().bindings;
            (0, Km.G)(mm, xm);
            const am = (0, Km.y)(Qm, mm);
            gm(am.length > 0 ? {
              action: mm,
              swapped: am
            } : null)
          }), []),
          [cm, Vm] = ((mm, xm) => {
            const [Qm, am] = (0, Tm.useState)(null), Xm = (0, Tm.useMemo)((() => Qm ? () => {
              const Xm = (0, Km.k)("menuBack"),
                Om = new pn.d(Xm, (0, Km.k)("menuConfirm"), (mm => (0, Km.e)(Qm, mm)));
              return {
                onFrame: (am, nm) => {
                  var gm;
                  const Ym = am.frame.timestampMs,
                    cm = Om.update({
                      ...am,
                      isDown: mm => (0, bm.N)(am.frame.values, mm)
                    }, Ym);
                  null === (gm = mm.current) || void 0 === gm || gm.style.setProperty("width", 100 * Om.getBindHoldProgress(Ym) + "%"), cm && ("bind" === cm.kind ? (ym.e.consumeButton(cm.button), xm(Qm, cm.button)) : ym.e.consumeButton(Xm), nm())
                },
                onEnd: () => {
                  am(null)
                },
                timeoutMs: pn.p
              }
            } : null), [Qm, mm, xm]);
            return ng(Xm), [Qm, am]
          })(Om, Ym),
          Dm = mm => {
            mm && gm(null), Vm(mm)
          };
        (0, Tm.useEffect)((() => {
          if (!nm) return;
          const mm = window.setTimeout((() => {
            gm(null)
          }), pn.kb);
          return () => {
            window.clearTimeout(mm)
          }
        }), [nm]);
        const um = !am.swapSticks && 0 === Object.keys(am.bindings).length;
        return (0, sm.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, sm.jsx)("div", {
            className: "SliderText",
            children: Qm("controller:settingsRemap")
          }), (0, sm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Qm("controller:settingsRemapHint")
          }), (0, sm.jsx)(Jn.T, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: um,
            onClick: () => {
              Dm(null), gm(null), (0, Km.H)()
            },
            children: Qm("controller:settingsResetAll")
          }), xm, pn.cb.map(((mm, xm) => (0, sm.jsx)(Xg.b, {
            title: Qm(mm.titleKey),
            defaultOpen: 0 === xm,
            children: mm.rows.map((mm => (0, sm.jsx)(gg, {
              row: mm,
              capturing: "action" === mm.kind && mm.action === cm,
              onCapture: Dm,
              holdFillRef: Om,
              onRebind: Ym,
              swapped: "action" === mm.kind && (null === nm || void 0 === nm ? void 0 : nm.action) === mm.action ? nm.swapped : Yg
            }, "action" === mm.kind ? mm.action : mm.labelKey)))
          }, mm.titleKey)))]
        })
      },
      cg = mm => {
        let {
          deadzone: xm,
          dotRef: Qm,
          labelKey: am
        } = mm;
        const {
          t: Om
        } = (0, Xm.A)();
        return (0, sm.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, sm.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, sm.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * xm + "%",
                height: 100 * xm + "%"
              }
            }), (0, sm.jsx)("div", {
              ref: Qm,
              className: "ControllerTesterDot"
            })]
          }), (0, sm.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Om(am)
          })]
        })
      },
      Kg = (mm, xm, Qm, am) => {
        var Xm;
        mm && (mm.style.left = 50 + 50 * Math.max(-1, Math.min(1, xm.x)) + "%", mm.style.top = 50 + 50 * Math.max(-1, Math.min(1, xm.y)) + "%", null === (Xm = mm.parentElement) || void 0 === Xm || Xm.classList.toggle("Active", am || Math.hypot(xm.x, xm.y) > Qm))
      },
      yg = mm => {
        const xm = {
            deadzone: mm.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Qm = {
            deadzone: mm.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return mm.swapSticks ? {
          left: Qm,
          right: xm
        } : {
          left: xm,
          right: Qm
        }
      },
      eg = () => {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (() => {
          const [mm, xm] = (0, Tm.useState)((() => nm.i.getActivePad()));
          return (0, nX.d)(nm.e, (() => {
            xm(nm.i.getActivePad())
          })), mm
        })(), Qm = yg((0, em.r)()), am = (0, Tm.useRef)(null), Om = (0, Tm.useRef)(null), gm = (0, Tm.useRef)([]), Ym = (0, Tm.useRef)(null), cm = (0, Tm.useRef)(null), [Fm, Vm] = (mm => {
          const [xm, Qm] = (0, Tm.useState)(!1), am = (0, Tm.useMemo)((() => xm ? () => {
            const xm = (0, Km.k)("menuBack"),
              am = new pn.g;
            return {
              onFrame: (Qm, Xm) => {
                var Om;
                const nm = am.update({
                  pressed: Qm.wasPressed(xm),
                  held: Qm.isHeld(xm)
                }, Qm.frame.timestampMs);
                null === (Om = mm.current) || void 0 === Om || Om.style.setProperty("width", 100 * nm + "%"), nm >= 1 && (ym.e.consumeButton(xm), Xm())
              },
              onEnd: () => {
                Qm(!1)
              }
            }
          } : null), [xm, mm]);
          return ng(am), [xm, Qm]
        })(Om);
        (0, Tm.useEffect)((() => {
          const mm = mm => {
            for (const Qm of bm.ab) {
              const xm = (0, bm.n)(Qm),
                am = gm.current[xm];
              if (!am) continue;
              const Xm = mm.values[xm];
              am.classList.toggle("Pressed", Xm >= bm.A), (0, bm.O)(xm) && am.style.setProperty("--trigger-fill", `${Math.round(100*Xm)}%`)
            }
            const xm = yg((0, em.g)());
            Kg(Ym.current, mm.leftStick, xm.left.deadzone, mm.values[(0, bm.n)("LS")] >= bm.A), Kg(cm.current, mm.rightStick, xm.right.deadzone, mm.values[(0, bm.n)("RS")] >= bm.A)
          };
          return xm || mm((0, bm.z)()), nm.i.onFrame(mm)
        }), [xm]), (0, Tm.useEffect)((() => {
          xm || Vm(!1)
        }), [xm, Vm]), (0, Tm.useEffect)((() => {
          var mm;
          Fm && (null === (mm = am.current) || void 0 === mm || mm.scrollIntoView({
            block: "nearest"
          }))
        }), [Fm]);
        const Dm = pn.Z.find((mm => mm.value === (null === xm || void 0 === xm ? void 0 : xm.family)));
        return (0, sm.jsxs)("div", {
          ref: am,
          className: dm()("SettingBox ControllerTester", {
            Testing: Fm
          }),
          children: [(0, sm.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, sm.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [xm && (0, sm.jsx)("div", {
                children: mm("controller:settingsTesterFamily", {
                  family: Dm ? mm(Dm.labelKey) : xm.family
                })
              }), xm && (0, sm.jsx)("div", {
                className: "ControllerTesterPadId",
                children: xm.id
              }), !xm && (0, sm.jsx)("div", {
                children: mm("controller:settingsTesterNoPad")
              })]
            }), (xm || Fm) && (0, sm.jsx)(Jn.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Vm(!Fm)
              },
              children: mm(Fm ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), xm && !Fm && (0, sm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsTesterHint")
          }), Fm && (0, sm.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, sm.jsx)(En.b, {
              text: mm("controller:settingsTesterTesting", {
                button: En.f
              }),
              glyph: (0, Km.k)("menuBack")
            }), (0, sm.jsx)("div", {
              ref: Om,
              className: "ControllerTesterExitFill"
            })]
          }), (0, sm.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, sm.jsx)(cg, {
              deadzone: Qm.left.deadzone,
              dotRef: Ym,
              labelKey: Qm.left.labelKey
            }), (0, sm.jsx)("div", {
              className: "ControllerTesterButtons",
              children: bm.ab.map((mm => {
                const Qm = (0, bm.n)(mm);
                return (0, sm.jsx)(bO.e, {
                  level: 2,
                  ref: mm => {
                    gm.current[Qm] = mm
                  },
                  className: (0, bm.O)(Qm) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, sm.jsx)(yX, {
                    glyph: mm,
                    family: null === xm || void 0 === xm ? void 0 : xm.family
                  })
                }, mm)
              }))
            }), (0, sm.jsx)(cg, {
              deadzone: Qm.right.deadzone,
              dotRef: cm,
              labelKey: Qm.right.labelKey
            })]
          })]
        })
      },
      Fg = (0, Tm.memo)((function() {
        const {
          t: mm
        } = (0, Xm.A)(), xm = (0, em.r)(), [Qm, am] = (0, Tm.useState)(!1);
        return (0, Tm.useEffect)((() => {
          if (!Qm) return;
          const mm = window.setTimeout((() => {
            am(!1)
          }), pn.kb);
          return () => {
            window.clearTimeout(mm)
          }
        }), [Qm]), (0, sm.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, sm.jsx)(Mn, {
            text: mm("controller:settingsLook")
          }), (0, sm.jsx)(jn, {
            settingKey: "lookSensitivityX",
            label: mm("controller:settingsLookSensitivityX"),
            range: pn.fb,
            format: pn.I
          }), (0, sm.jsx)(jn, {
            settingKey: "lookSensitivityY",
            label: mm("controller:settingsLookSensitivityY"),
            range: pn.fb,
            format: pn.I
          }), (0, sm.jsx)(jn, {
            settingKey: "aimLookSensitivity",
            label: mm("controller:settingsAimLookSensitivity"),
            range: pn.j,
            format: pn.I
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsLookCurve"),
            hint: mm("controller:settingsLookCurveHint"),
            options: pn.U,
            value: xm.lookCurve,
            onChange: mm => {
              (0, em.n)({
                lookCurve: mm
              })
            }
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsInvertLookX"),
            checked: xm.invertLookX,
            onClick: mm => {
              (0, em.n)({
                invertLookX: mm
              })
            }
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsInvertLookY"),
            checked: xm.invertLookY,
            onClick: mm => {
              (0, em.n)({
                invertLookY: mm
              })
            }
          }), (0, sm.jsx)(jn, {
            settingKey: "lookDeadzone",
            label: mm("controller:settingsLookDeadzone"),
            range: pn.x,
            format: pn.C
          }), (0, sm.jsx)(xg, {}), (0, sm.jsx)(Mn, {
            text: mm("controller:settingsMovement")
          }), (0, sm.jsx)(jn, {
            settingKey: "moveDeadzone",
            label: mm("controller:settingsMoveDeadzone"),
            range: pn.x,
            format: pn.C
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsAutoSprint"),
            checked: xm.autoSprint,
            onClick: mm => {
              (0, em.n)({
                autoSprint: mm
              })
            },
            circleInfoText: mm("controller:settingsAutoSprintInfo")
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsSneak"),
            options: pn.gb,
            value: xm.sneakMode,
            onChange: mm => {
              (0, em.n)({
                sneakMode: mm
              })
            }
          }), (0, sm.jsx)(Mn, {
            text: mm("controller:settingsButtons")
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsPromptFamily"),
            options: pn.Z,
            value: xm.promptFamily,
            onChange: mm => {
              (0, em.n)({
                promptFamily: mm
              })
            }
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsHideButtonHints"),
            checked: xm.hideButtonHints,
            onClick: mm => {
              (0, em.n)({
                hideButtonHints: mm
              })
            }
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsVibration"),
            checked: xm.vibration,
            onClick: mm => {
              (0, em.n)({
                vibration: mm
              }), mm && La("preview")
            }
          }), (0, sm.jsx)(jn, {
            settingKey: "cursorSpeed",
            label: mm("controller:settingsCursorSpeed"),
            range: pn.v,
            format: pn.I
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsCursorMagnetism"),
            checked: xm.cursorMagnetism,
            onClick: mm => {
              (0, em.n)({
                cursorMagnetism: mm
              })
            }
          }), (0, sm.jsx)(In.e, {
            label: mm("controller:settingsMenuBackToCategories"),
            checked: xm.menuBackToCategories,
            onClick: mm => {
              (0, em.n)({
                menuBackToCategories: mm
              })
            }
          }), (0, sm.jsx)(vg, {
            layoutSetting: (0, sm.jsxs)(sm.Fragment, {
              children: [Km.i.map((Qm => (0, sm.jsx)(In.e, {
                label: mm(pn.P[Qm]),
                checked: (0, Km.C)(Qm, xm),
                onClick: mm => {
                  am(!(0, Km.N)(Qm, mm))
                }
              }, Qm))), Qm && (0, sm.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: mm("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, sm.jsx)(ag, {}), (0, sm.jsx)(Mn, {
            text: mm("controller:settingsAlternatives")
          }), (0, sm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsAlternativesHint")
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsMenuNavigation"),
            hint: mm("controller:settingsMenuNavigationHint"),
            options: pn.W,
            value: xm.menuNavigation,
            onChange: mm => {
              (0, em.n)({
                menuNavigation: mm
              })
            }
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsInventoryNavigation"),
            hint: mm("controller:settingsInventoryNavigationHint"),
            options: pn.O,
            value: xm.inventoryNavigation,
            onChange: mm => {
              (0, em.n)({
                inventoryNavigation: mm
              })
            }
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsQuickChat"),
            hint: mm("controller:settingsQuickChatHint"),
            options: pn.ab,
            value: xm.quickChat,
            onChange: mm => {
              (0, em.n)({
                quickChat: mm
              })
            }
          }), (0, sm.jsx)(Wn, {
            label: mm("controller:settingsLeaderboardButton"),
            hint: mm("controller:settingsLeaderboardButtonHint"),
            options: pn.S,
            value: xm.leaderboardButton,
            onChange: mm => {
              (0, em.n)({
                leaderboardButton: mm
              })
            }
          }), (0, sm.jsx)(Mn, {
            text: mm("controller:settingsTester")
          }), (0, sm.jsx)(eg, {})]
        })
      }));
    (0, Xm.c)(am);
    for (const Pg of (0, Om.m)()) Pg.connected ? nm.i.handleConnectionEvent(Pg) : nm.i.handleDisconnectionEvent(Pg);
    const bg = () => null !== nm.i.getActivePad(),
      Vg = () => Lx.getState(),
      Dg = () => Lx.isSteppingSlots(),
      ug = (mm, xm) => {
        const Qm = la.getFocused();
        la.isActive() && Qm && mm.contains(Qm) && la.setFocus(xm, {
          scroll: !1
        })
      }
  },
  12915: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      c: () => cm
    });
    var am = Qm(1889),
      Xm = Qm(1885);
    const Om = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      nm = "28de",
      gm = new Set(["1205"]),
      Ym = (mm, xm) => {
        const Qm = (0, am.e)(mm);
        if ((null === Qm || void 0 === Qm ? void 0 : Qm.vendor) === nm) return gm.has(Qm.product) ? "steamdeck" : "xbox";
        if (Qm && Om[Qm.vendor]) return Om[Qm.vendor];
        if ((0, Xm.d)(mm)) return "nintendo";
        const Ym = `${mm} ${null!==xm&&void 0!==xm?xm:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Ym) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Ym) ? "nintendo" : /steam deck/.test(Ym) ? "steamdeck" : "xbox"
      },
      cm = mm => {
        var xm;
        return (null === (xm = (0, am.e)(mm)) || void 0 === xm ? void 0 : xm.vendor) === nm
      }
  },
  12960: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      i: () => gm
    });
    var am = Qm(12912);
    const Xm = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Om = new Set(["capture", "gameplay"]),
      nm = ["Up", "Down", "Left", "Right"],
      gm = mm => nm.includes(mm),
      Ym = .25;
    const cm = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(am.Z).fill(!1), this.previousHeld = new Array(am.Z).fill(!1), this.consumedButtons = new Array(am.Z).fill(!1), this.suppressedReleases = new Array(am.Z).fill(!1), this.wakeOwned = new Array(am.Z).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, am.z)()
      }
      register(mm) {
        return this.consumers.has(mm.name) && console.warn(`Controller consumer "${mm.name}" registered twice; the newer one replaces it.`), this.consumers.set(mm.name, mm), () => {
          var xm;
          this.consumers.get(mm.name) === mm && (this.activeName === mm.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (xm = this.peek) || void 0 === xm ? void 0 : xm.over) === mm.name && (this.peek = null), this.consumers.delete(mm.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(mm) {
        return this.held[(0, am.n)(mm)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(am.Z).fill(!1), this.previousHeld = new Array(am.Z).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, am.z)()
      }
      dispatch(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = mm, this.previousHeld = this.held, this.held = (0, am.u)(mm.values, this.previousHeld);
        for (let Om = 0; Om < am.Z; Om++) this.suppressedReleases[Om] = !this.held[Om] && this.consumedButtons[Om], this.held[Om] || (this.consumedButtons[Om] = !1), this.wakeOwned[Om] && (this.held[Om] ? (this.consumedButtons[Om] = !0, this.wakeOwned[Om] = !1) : mm.values[Om] < am.X && (this.wakeOwned[Om] = !1));
        Math.hypot(mm.leftStick.x, mm.leftStick.y) < Ym && (this.leftStickConsumed = !1), Math.hypot(mm.rightStick.x, mm.rightStick.y) < Ym && (this.rightStickConsumed = !1);
        const Xm = this.pickActive();
        if ((null === Xm || void 0 === Xm ? void 0 : Xm.name) !== this.activeName) {
          var nm, gm, cm, Km, ym, em;
          const mm = this.activeName,
            xm = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Qm = null !== (nm = null === Xm || void 0 === Xm || null === (gm = Xm.peek) || void 0 === gm ? void 0 : gm.call(Xm)) && void 0 !== nm ? nm : null,
            Om = null === mm && !!Qm && !(null === (cm = this.consumers.get(Qm.over)) || void 0 === cm || !cm.onPeekFrame),
            Ym = Qm && (Qm.over === mm || Om) ? Qm : null,
            Fm = null !== this.peek && this.peek.over === (null === Xm || void 0 === Xm ? void 0 : Xm.name) ? this.peek : null;
          this.deactivateCurrent(null !== Ym, null !== Fm), this.activeName = null !== (Km = null === Xm || void 0 === Xm ? void 0 : Xm.name) && void 0 !== Km ? Km : null, null === mm || this.handOffPending || this.consumeAllHeld();
          const bm = null === (ym = null !== Ym && void 0 !== Ym ? Ym : Fm) || void 0 === ym ? void 0 : ym.stick;
          "left" === bm && xm.left ? this.leftStickConsumed = !1 : "right" === bm && xm.right && (this.rightStickConsumed = !1), this.peek = Ym, Xm || null === mm ? Xm && (null === (em = this.idleResume) || void 0 === em ? void 0 : em.name) === Xm.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: mm,
            left: xm.left && this.leftStickConsumed,
            right: xm.right && this.rightStickConsumed
          }, Xm && (this.idleResume = null);
          for (let Xm = 0; Xm < am.Z; Xm++) this.previousHeld[Xm] && !this.held[Xm] && (this.suppressedReleases[Xm] = !0)
        }
        var Fm, bm;
        (this.handOffPending = !1, Xm) && (Qm && !Om.has(Xm.name) && this.consumeWakePress(Xm), Xm.onFrame(this.buildInput(mm, xm, Qm)), this.peek && (null === (Fm = this.consumers.get(this.peek.over)) || void 0 === Fm || null === (bm = Fm.onPeekFrame) || void 0 === bm || bm.call(Fm, this.buildInput(mm, xm, !1, this.peek.stick))))
      }
      consumeWakePress(mm) {
        for (let Xm = 0; Xm < am.Z; Xm++) {
          var xm, Qm;
          const Om = am.ab[Xm];
          (null !== (xm = null === (Qm = mm.wakePressActs) || void 0 === Qm ? void 0 : Qm.call(mm, Om)) && void 0 !== xm ? xm : nm.includes(Om)) || (this.held[Xm] ? this.consumedButtons[Xm] = !0 : this.lastFrame.values[Xm] >= am.V && (this.wakeOwned[Xm] = !0))
        }
      }
      pickActive() {
        for (const mm of Xm) {
          const xm = this.consumers.get(mm);
          if (xm && xm.isActive()) return xm
        }
        return null
      }
      deactivateCurrent() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Qm, am, Xm, Om;
        this.activeName && (null === (Qm = this.consumers.get(this.activeName)) || void 0 === Qm || null === (am = Qm.onDeactivate) || void 0 === am || am.call(Qm, mm));
        this.peek && !xm && (null === (Xm = this.consumers.get(this.peek.over)) || void 0 === Xm || null === (Om = Xm.onDeactivate) || void 0 === Om || Om.call(Xm, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Xm = 0; Xm < am.Z; Xm++) this.held[Xm] && (this.consumedButtons[Xm] = !0);
        const {
          leftStick: xm,
          rightStick: Qm
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== mm && (this.leftStickConsumed || Math.hypot(xm.x, xm.y) >= Ym), this.rightStickConsumed = "right" !== mm && (this.rightStickConsumed || Math.hypot(Qm.x, Qm.y) >= Ym)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(mm) {
        const xm = (0, am.n)(mm);
        this.held[xm] && (this.consumedButtons[xm] = !0)
      }
      buildInput(mm, xm, Qm, Xm) {
        const Om = this.held,
          nm = this.previousHeld,
          gm = Xm ? new Array(am.Z).fill(!0) : [...this.consumedButtons],
          Ym = Xm ? gm : [...this.suppressedReleases],
          cm = !this.leftStickConsumed && (!Xm || "left" === Xm),
          Km = !this.rightStickConsumed && (!Xm || "right" === Xm);
        return {
          frame: mm,
          dtMs: xm,
          isHeld: mm => {
            const xm = (0, am.n)(mm);
            return Om[xm] && !gm[xm]
          },
          wasPressed: mm => {
            const xm = (0, am.n)(mm);
            return Om[xm] && !nm[xm] && !gm[xm]
          },
          wasReleased: mm => {
            const xm = (0, am.n)(mm);
            return !Om[xm] && nm[xm] && !Ym[xm]
          },
          value: xm => {
            const Qm = (0, am.n)(xm);
            return gm[Qm] ? 0 : mm.values[Qm]
          },
          leftStick: cm ? mm.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Km ? mm.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Qm
        }
      }
    }
  },
  12940: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em.f,
      e: () => em.h,
      g: () => rm,
      k: () => dm,
      n: () => sm,
      r: () => Gm
    });
    var am = Qm(54),
      Xm = Qm(1059),
      Om = Qm(23),
      nm = Qm(1920),
      gm = Qm(32),
      Ym = Qm(12947),
      cm = Qm(12912),
      Km = Qm(12938),
      ym = Qm(12910),
      em = Qm(2686),
      Fm = Qm(12953);
    const bm = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      Vm = "controllerSettings",
      Dm = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      um = ["auto", ...Ym.d],
      Pm = mm => xm => "number" === typeof xm && Number.isFinite(xm) ? (0, Fm.t)(xm, mm) : void 0,
      tm = mm => "boolean" === typeof mm ? mm : void 0,
      Jm = mm => xm => (0, Xm.g)(mm, xm) ? xm : void 0,
      Am = {
        lookSensitivityX: Pm(Fm.fb),
        lookSensitivityY: Pm(Fm.fb),
        aimLookSensitivity: Pm(Fm.j),
        invertLookX: tm,
        invertLookY: tm,
        lookCurve: Jm(cm.R),
        lookDeadzone: Pm(Fm.x),
        moveDeadzone: Pm(Fm.x),
        swapSticks: tm,
        autoSprint: tm,
        sneakMode: Jm(["toggle", "hold"]),
        tapHoldTime: Jm(["short", "medium", "long"]),
        attackMode: Jm(["hold", "toggle"]),
        promptFamily: Jm(um),
        hideButtonHints: tm,
        vibration: tm,
        cursorSpeed: Pm(Fm.v),
        cursorMagnetism: tm,
        buttonRepeat: Jm(cm.r),
        largePointer: tm,
        menuBackToCategories: tm,
        swapConfirmBack: tm,
        menuNavigation: Jm(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Jm(["hybrid", "slot", "cursor"]),
        quickChat: Jm(["wheel", "off"]),
        leaderboardButton: Jm(["shop", "leaderboard"]),
        gyroAiming: tm,
        gyroSensitivity: Pm(Fm.L),
        gyroActivation: Jm(["always", "aiming", "button"]),
        gyroButton: Jm(cm.ab),
        emoteButton: Jm(["tapHold", "wheel"])
      },
      Zm = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      km = mm => {
        const xm = {};
        if ("object" !== typeof mm || null === mm) return xm;
        for (const [Qm, am] of Object.entries(mm)) Object.prototype.hasOwnProperty.call(Km.f, Qm) && (0, Xm.g)(cm.ab, am) && (xm[Qm] = am);
        return xm
      },
      om = mm => {
        const xm = {};
        for (const Qm of Object.keys(bm))("bindings" === Qm ? Object.keys(mm.bindings).length > 0 : mm[Qm] !== bm[Qm]) && (xm[Qm] = mm[Qm]);
        0 !== Object.keys(xm).length ? gm.f.setItem(Vm, xm) : gm.f.removeItem(Vm)
      };
    let Sm = (() => {
        const mm = gm.f.getItem(Vm),
          xm = (mm => {
            const xm = "object" === typeof mm && null !== mm ? mm : {},
              Qm = {
                ...bm,
                bindings: km(xm.bindings)
              };
            for (const Xm of Object.keys(Am)) {
              const mm = Am[Xm](xm[Xm]);
              void 0 !== mm && (Qm[Xm] = mm)
            }
            const am = Object.keys(xm).filter((mm => !!Object.prototype.hasOwnProperty.call(bm, mm) && ("bindings" === mm ? "object" !== typeof xm.bindings || null === xm.bindings || Object.keys(xm.bindings).length !== Object.keys(Qm.bindings).length : Qm[mm] !== xm[mm])));
            return am.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${am.join(", ")}`), Qm
          })(mm);
        return null !== mm && void 0 !== mm && om(xm), xm
      })(),
      Tm = {
        ...Sm,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const mm = {},
            xm = new URLSearchParams(window.location.search);
          for (const {
              param: Qm,
              key: am
            }
            of Zm) {
            const Xm = Am[am](xm.get(Qm));
            void 0 !== Xm && (mm[am] = Xm)
          }
          return mm
        })()
      };
    const rm = () => Tm,
      dm = () => {
        var mm, xm;
        const Qm = rm().promptFamily;
        return "auto" !== Qm ? Qm : null !== (mm = null === (xm = ym.i.getActivePad()) || void 0 === xm ? void 0 : xm.family) && void 0 !== mm ? mm : "xbox"
      },
      sm = mm => {
        const xm = Tm;
        Sm = {
          ...Sm,
          ...mm
        }, om(Sm), Tm = {
          ...Tm,
          ...mm
        }, (mm => {
          Om.k.LK(em.h, Tm), Dm.some((xm => mm[xm] !== Tm[xm])) && Om.k.LK(em.f, Tm)
        })(xm)
      },
      Gm = () => {
        const [mm, xm] = (0, am.useState)(Tm);
        return (0, nm.d)(em.h, xm), mm
      }
  },
  13400: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    const am = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Xm = mm => am.has(mm)
  },
  12910: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym.d,
      i: () => Vm
    });
    var am = Qm(12912),
      Xm = Qm(12915),
      Om = Qm(12920),
      nm = Qm(12922),
      gm = Qm(1878),
      Ym = Qm(1905),
      cm = Qm(1885),
      Km = Qm(12928),
      ym = Qm(2686);
    const em = Om.h.max,
      Fm = mm => {
        const xm = new Array(am.Z).fill(0);
        for (let Qm = 0; Qm < am.Z && Qm < mm.buttons.length; Qm++) {
          const Xm = mm.buttons[Qm];
          xm[Qm] = Xm.pressed && !(0, am.O)(Qm) ? Math.max(Xm.value, am.A) : Xm.value
        }
        return xm
      },
      bm = (mm, xm) => {
        var Qm, am;
        return {
          x: null !== (Qm = mm.axes[xm]) && void 0 !== Qm ? Qm : 0,
          y: null !== (am = mm.axes[xm + 1]) && void 0 !== am ? am : 0
        }
      };
    const Vm = new class {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm.e;
        this.readGamepads = mm, this.requireTrustedPads = xm, this.nativeReader = Qm, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, gm.g)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = mm => {
          mm.isTrusted && this.trustedIndices.add(mm.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = mm => {
          this.trustedIndices.delete(mm.gamepad.index)
        }, this.Py = mm => {
          if (this.rafId = 0, !this.running) return;
          const xm = 0 === this.lastTimestampMs ? 16 : Math.min(100, mm - this.lastTimestampMs);
          this.lastTimestampMs = mm;
          try {
            this.poll(mm, xm)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Py))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(mm) {
        return this.frameListeners.add(mm), () => {
          this.frameListeners.delete(mm)
        }
      }
      onActivePadChanged(mm) {
        return this.connectionListeners.add(mm), () => {
          this.connectionListeners.delete(mm)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(mm) {
        return this.connectedListeners.add(mm), () => {
          this.connectedListeners.delete(mm)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const mm = this.readPads()[this.activeInfo.index],
          xm = mm ? this.readPad(mm) : null;
        return xm && xm.id === this.activeInfo.id ? mm : null
      }
      poll(mm, xm) {
        var Qm, Xm;
        const nm = this.readPads();
        let gm = null,
          Ym = !1;
        const cm = [],
          Km = Math.max(nm.length, this.slots.length);
        for (let tm = 0; tm < Km; tm++) {
          var ym;
          const xm = tm < nm.length ? nm[tm] : null,
            Qm = xm ? this.readPad(xm) : null;
          if (!Qm || !Qm.connected || !this.isUsable(Qm)) {
            this.slots[tm] = null;
            continue
          }
          let Xm = this.slots[tm];
          Xm && Xm.id === Qm.id || (Xm = {
            id: Qm.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new Om.d,
            rightRest: new Om.d
          }, this.slots[tm] = Xm);
          const Km = bm(Qm, 0),
            Vm = bm(Qm, 2),
            Dm = "standard" === Qm.mapping ? 0 : Om.l,
            um = null === Xm.lastPollMs ? 0 : Math.min(Math.max(0, mm - Xm.lastPollMs), Om.i);
          Xm.lastPollMs = mm, Xm.leftInBandMs = Math.hypot(Km.x, Km.y) < em ? null === Xm.leftInBandMs ? 0 : Xm.leftInBandMs + um : null, Xm.rightInBandMs = Math.hypot(Vm.x, Vm.y) < em ? null === Xm.rightInBandMs ? 0 : Xm.rightInBandMs + um : null, !Xm.leftSettled && null !== Xm.leftInBandMs && Xm.leftInBandMs >= Dm && (Xm.leftSettled = !0), !Xm.rightSettled && null !== Xm.rightInBandMs && Xm.rightInBandMs >= Dm && (Xm.rightSettled = !0), Xm.leftRest.observe(Km, mm), Xm.rightRest.observe(Vm, mm);
          const Pm = Fm(Qm),
            Jm = (0, am.u)(Pm, Xm.held),
            Am = Xm.held,
            Zm = Jm.map(((mm, xm) => mm && !Am[xm]));
          Xm.held = Jm;
          const km = {
            pad: Qm,
            slot: Xm,
            values: Pm
          };
          tm === (null === (ym = this.activeInfo) || void 0 === ym ? void 0 : ym.index) && Qm.id === this.activeInfo.id ? (gm = km, Ym = Zm.includes(!0)) : Zm.includes(!0) && cm.push({
            polled: km,
            rose: Zm
          })
        }
        const Vm = this.slots.some((mm => null !== mm));
        if (Vm !== this.anyPadConnected) {
          this.anyPadConnected = Vm;
          for (const mm of this.connectedListeners) mm()
        }
        const Dm = null !== (Qm = null === (Xm = gm) || void 0 === Xm ? void 0 : Xm.slot.held) && void 0 !== Qm ? Qm : [],
          um = Ym ? void 0 : cm.find((mm => {
            let {
              rose: xm
            } = mm;
            return xm.some(((mm, xm) => mm && !Dm[xm]))
          }));
        if (um ? (gm = um.polled, this.setActive(um.polled.pad)) : this.activeInfo && !gm && this.setActive(null), !gm || !this.activeInfo) return;
        const Pm = ((mm, xm) => {
          let {
            pad: Qm,
            slot: Xm,
            values: Om
          } = mm;
          const nm = (0, am.z)(xm);
          return nm.values = Om, Xm.leftSettled && (nm.leftStick = Xm.leftRest.apply(bm(Qm, 0))), Xm.rightSettled && (nm.rightStick = Xm.rightRest.apply(bm(Qm, 2))), nm
        })(gm, mm);
        for (const am of this.frameListeners) am(Pm, xm, this.activeInfo)
      }
      readPad(mm) {
        const xm = this.readSnapshot(mm);
        return xm && (0, cm.h)(xm) ? (0, Km.c)(xm) : xm
      }
      readSnapshot(mm) {
        if (this.nativeReader) try {
          return this.nativeReader(mm)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, nm.j)(mm)
      }
      isUsable(mm) {
        if ((0, gm.o)(mm.id)) return !1;
        const xm = !this.requireTrustedPads || this.trustedIndices.has(mm.index);
        return (0, gm.e)(mm, this.androidChromium) ? xm : (this.warnedNonStandardIds.has(mm.id) || (this.warnedNonStandardIds.add(mm.id), console.warn(`Controller "${mm.id}" has no standard button mapping, so it is ignored.`)), xm && (0, Ym.b)(mm), !1)
      }
      setActive(mm) {
        this.activeInfo = mm ? {
          index: mm.index,
          id: mm.id,
          family: (0, Xm.b)(mm.id, mm.vendorName)
        } : null;
        for (const xm of this.connectionListeners) xm(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (mm) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", mm)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Py))
      }
    }(nm.g, !0);
    Vm.listenForConnections()
  },
  13414: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am
    });
    const am = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  13531: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      f: () => gm
    });
    var am = Qm(23),
      Xm = Qm(13523);
    let Om = !1;
    const nm = () => Om,
      gm = mm => {
        mm !== Om && (Om = mm, am.k.LK(Xm.k, Om))
      }
  },
  13528: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => Ym
    });
    var am = Qm(23),
      Xm = Qm(13523);
    let Om = null,
      nm = 0;
    const gm = () => Om,
      Ym = mm => {
        null === mm && null === Om || (Om = null === mm ? null : {
          id: ++nm,
          holdMs: mm
        }, am.k.LK(Xm.m, Om))
      }
  },
  13539: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      g: () => gm
    });
    var am = Qm(23),
      Xm = Qm(13523);
    let Om = !1;
    const nm = () => Om,
      gm = mm => {
        mm !== Om && (Om = mm, am.k.LK(Xm.p, Om))
      }
  },
  13645: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => gm
    });
    var am = Qm(23),
      Xm = Qm(13523);
    let Om = !1;
    const nm = () => Om,
      gm = mm => {
        mm !== Om && (Om = mm, am.k.LK(Xm.s, Om))
      }
  },
  13469: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am
    });
    class am {
      constructor() {
        this.downAtMs = null
      }
      update(mm, xm, Qm, am) {
        if (mm) return this.downAtMs = Qm, null;
        if (null === this.downAtMs) return null;
        const Xm = Qm - this.downAtMs >= am;
        return xm ? Xm ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Xm ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12968: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ym,
      f: () => em,
      h: () => gm,
      k: () => tm,
      o: () => Pm
    });
    var am = Qm(32),
      Xm = Qm(12947),
      Om = Qm(12912);
    const nm = (() => {
        try {
          return Qm(12971)
        } catch {
          return null
        }
      })(),
      gm = [...Om.ab, "LeftStick", "RightStick"],
      Ym = new Map,
      cm = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Km = (new Set(Object.values(cm)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      ym = (mm, xm) => {
        var Qm, am;
        return null !== (Qm = null === (am = Km[cm[mm]]) || void 0 === am ? void 0 : am[xm]) && void 0 !== Qm ? Qm : 1
      },
      em = (mm, xm) => {
        const Qm = `./${cm[mm]}/${xm}.svg`;
        let am = Ym.get(Qm);
        return void 0 === am && (am = nm ? nm(Qm) : "", Ym.set(Qm, am)), am
      },
      Fm = new Set,
      bm = [],
      Vm = mm => {
        if (!Fm.has(mm)) {
          Fm.add(mm);
          for (const xm of gm) {
            const Qm = em(mm, xm);
            if (Qm) {
              const mm = new Image;
              mm.crossOrigin = "anonymous", mm.src = Qm, bm.push(mm)
            }
          }
        }
      },
      Dm = "controllerGlyphFamily";
    let um = null;
    const Pm = mm => {
        mm !== um && (um = mm, am.f.setItem(Dm, mm), Vm(mm))
      },
      tm = () => {
        const mm = am.f.getItem(Dm);
        (0, Xm.e)(mm) && mm !== um && (um = mm, Vm(mm))
      }
  },
  13665: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Em,
      h: () => Bm
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(1920),
      nm = Qm(12932),
      gm = Qm(12910),
      Ym = Qm(12960),
      cm = Qm(12940);
    const Km = {
        x: 0,
        y: 0,
        z: 0
      },
      ym = Math.PI / 180,
      em = mm => Math.hypot(mm.x, mm.y, mm.z),
      Fm = (mm, xm) => ({
        x: mm.x * xm,
        y: mm.y * xm,
        z: mm.z * xm
      }),
      bm = (mm, xm) => ({
        x: mm.x + xm.x,
        y: mm.y + xm.y,
        z: mm.z + xm.z
      }),
      Vm = (mm, xm) => ({
        x: mm.x - xm.x,
        y: mm.y - xm.y,
        z: mm.z - xm.z
      }),
      Dm = mm => {
        const xm = em(mm);
        return 0 === xm ? Km : Fm(mm, 1 / xm)
      },
      um = mm => ({
        min: {
          ...mm
        },
        max: {
          ...mm
        }
      }),
      Pm = (mm, xm) => ({
        min: {
          x: Math.min(mm.min.x, xm.x),
          y: Math.min(mm.min.y, xm.y),
          z: Math.min(mm.min.z, xm.z)
        },
        max: {
          x: Math.max(mm.max.x, xm.x),
          y: Math.max(mm.max.y, xm.y),
          z: Math.max(mm.max.z, xm.z)
        }
      }),
      tm = (mm, xm) => mm.max.x - mm.min.x <= xm && mm.max.y - mm.min.y <= xm && mm.max.z - mm.min.z <= xm;
    class Jm {
      constructor() {
        this.bias = Km, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Km, this.windowSec = 0
      }
      update(mm) {
        const xm = this.gyroRange ? Pm(this.gyroRange, mm.gyro) : um(mm.gyro),
          Qm = mm.accel ? this.accelRange ? Pm(this.accelRange, mm.accel) : um(mm.accel) : null;
        if (!tm(xm, 1) || Qm && !tm(Qm, .01)) return void this.restartWindow(mm);
        if (this.gyroRange = xm, this.accelRange = Qm, this.sum = bm(this.sum, Fm(mm.gyro, mm.dtSec)), this.windowSec += mm.dtSec, this.windowSec < 1) return;
        const am = Fm(this.sum, 1 / this.windowSec);
        if (em(am) > 5) return;
        const Xm = Vm(am, this.bias);
        let Om = 0;
        !this.calibrated || this.windowSec >= 3 ? Om = 1 : em(Xm) <= 1 && (Om = Math.min(1, mm.dtSec / 1)), this.bias = bm(this.bias, Fm(Xm, Om)), this.calibrated = this.calibrated || Om > 0
      }
      correct(mm) {
        return Vm(mm, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Km, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Km, this.windowSec = 0
      }
      restartWindow(mm) {
        this.gyroRange = um(mm.gyro), this.accelRange = mm.accel ? um(mm.accel) : null, this.sum = Km, this.windowSec = 0
      }
    }
    class Am {
      constructor() {
        this.down = null
      }
      update(mm, xm, Qm) {
        const am = Dm(Fm(xm, -1));
        if (!this.down) return this.down = am, am;
        const Xm = Fm(mm, ym * Qm),
          Om = this.down,
          nm = {
            x: Om.x - (Xm.y * Om.z - Xm.z * Om.y),
            y: Om.y - (Xm.z * Om.x - Xm.x * Om.z),
            z: Om.z - (Xm.x * Om.y - Xm.y * Om.x)
          },
          gm = 0 === em(am) ? 0 : Math.min(1, Qm / .25);
        var Ym, cm;
        return this.down = Dm((cm = gm, bm(Ym = nm, Fm(Vm(am, Ym), cm)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Zm {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(mm, xm, Qm) {
        const am = Math.hypot(mm, xm),
          Xm = Math.max(0, Math.min(1, (am - 2) / 2)),
          Om = {
            yaw: mm * (1 - Xm),
            pitch: xm * (1 - Xm),
            dtSec: Qm
          };
        for (this.entries.push(Om), this.windowSec += Qm; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let nm = 0,
          gm = 0;
        for (const cm of this.entries) nm += cm.yaw * cm.dtSec, gm += cm.pitch * cm.dtSec;
        const Ym = this.windowSec > 0 ? {
          yaw: nm / this.windowSec,
          pitch: gm / this.windowSec
        } : {
          yaw: Om.yaw,
          pitch: Om.pitch
        };
        return {
          yaw: mm * Xm + Ym.yaw,
          pitch: xm * Xm + Ym.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class km {
      constructor() {
        this.calibrator = new Jm, this.gravity = new Am, this.smoother = new Zm
      }
      process(mm, xm, Qm) {
        const am = Math.max(0, Math.min(.05, xm));
        this.calibrator.update({
          ...mm,
          dtSec: am
        });
        const Xm = this.calibrator.correct(mm.gyro);
        let Om = Xm.y;
        "player" === Qm && mm.accel && (Om = ((mm, xm) => {
          const Qm = mm.y * xm.y + mm.z * xm.z;
          return -Math.sign(Qm) * Math.min(1.41 * Math.abs(Qm), Math.hypot(mm.y, mm.z))
        })(Xm, this.gravity.update(Xm, mm.accel, am)));
        const nm = this.smoother.apply(Om, Xm.x, am),
          gm = ((mm, xm) => {
            const Qm = Math.hypot(mm, xm);
            if (Qm >= 1) return {
              yaw: mm,
              pitch: xm
            };
            const am = Qm / 1;
            return {
              yaw: mm * am,
              pitch: xm * am
            }
          })(nm.yaw, nm.pitch);
        return {
          yawDeg: gm.yaw * am,
          pitchDeg: gm.pitch * am
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const om = (mm, xm) => {
      var Qm, am, Xm;
      const Om = xm * ym,
        nm = null !== (Qm = mm.beta) && void 0 !== Qm ? Qm : 0,
        gm = null !== (am = mm.gamma) && void 0 !== am ? am : 0;
      return {
        x: nm * Math.cos(Om) - gm * Math.sin(Om),
        y: nm * Math.sin(Om) + gm * Math.cos(Om),
        z: null !== (Xm = mm.alpha) && void 0 !== Xm ? Xm : 0
      }
    };
    var Sm = Qm(13668);
    class Tm {
      constructor(mm, xm, Qm) {
        this.hid = mm, this.sink = xm, this.onControllersChanged = Qm, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = mm => {
          this.openController(mm.device).catch((mm => {
            console.warn("Could not open motion controller", mm)
          }))
        }, this.onDisconnect = mm => {
          this.opening.has(mm.device) && this.disconnectedWhileOpening.add(mm.device);
          const xm = this.controllers.get(mm.device);
          xm && (this.forget(xm), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const mm = await this.hid.getDevices();
        for (const xm of mm) await this.openController(xm).catch((mm => {
          console.warn("Could not open motion controller", mm)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const mm of [...this.controllers.values()]) this.forget(mm);
        this.onControllersChanged()
      }
      async request() {
        const mm = await this.hid.requestDevice({
          filters: Sm.i
        });
        let xm = 0;
        for (const Qm of mm) await this.openController(Qm).catch((mm => {
          console.warn("Could not open motion controller", mm), xm++
        }));
        return xm
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((mm => null !== (0, Sm.f)(mm.vendorId, mm.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((mm => mm.kind))
      }
      forget(mm) {
        mm.device.removeEventListener("inputreport", mm.onReport), this.controllers.get(mm.device) === mm && this.controllers.delete(mm.device)
      }
      async openController(mm) {
        const xm = (0, Sm.f)(mm.vendorId, mm.productId);
        if (!xm || !this.running || this.controllers.has(mm) || this.opening.has(mm)) return;
        this.opening.add(mm);
        let Qm = !1;
        try {
          mm.opened || await mm.open()
        } finally {
          this.opening.delete(mm), Qm = this.disconnectedWhileOpening.delete(mm)
        }
        if (Qm) return void mm.close().catch((mm => {
          console.debug("Could not close an unplugged motion controller", mm)
        }));
        if (!this.running) return;
        const am = {
          device: mm,
          kind: xm,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: mm => {
            this.onReport(am, mm)
          }
        };
        this.controllers.set(mm, am), mm.addEventListener("inputreport", am.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(am)
        } catch (Xm) {
          console.warn(`Could not turn on motion for ${xm}`, Xm), this.controllers.get(mm) === am && (this.forget(am), this.onControllersChanged())
        }
      }
      async enableMotion(mm) {
        let {
          device: xm,
          kind: Qm
        } = mm;
        if ((0, Sm.h)(Qm))
          for (const am of Sm.v[Qm]) await xm.receiveFeatureReport(am).catch((mm => {
            console.debug(`Motion controller feature report ${am} unavailable`, mm)
          }));
        else
          for (let am = 0; am < 2; am++)
            for (const {
                subcommand: mm,
                args: Qm
              }
              of Sm.w) await xm.sendReport(Sm.A, (0, Sm.e)(this.switchPacketCounter++, mm, Qm)), await new Promise((mm => {
              setTimeout(mm, 60)
            }))
      }
      onReport(mm, xm) {
        const Qm = (0, Sm.o)(mm.kind, xm.reportId, xm.data, mm.device.productId);
        if (!Qm) return;
        const am = null === mm.lastEventMs ? 0 : (xm.timeStamp - mm.lastEventMs) / 1e3;
        mm.lastEventMs = xm.timeStamp;
        let Xm = Qm.dtSec;
        if (null !== Xm && am > 0 && (Xm = Math.max(.001, Math.min(.017, am / Qm.readings.length))), null === Xm && null !== Qm.sensorClock && (0, Sm.h)(mm.kind)) {
          const xm = (0, Sm.s)(mm.kind, mm.lastClock, Qm.sensorClock);
          mm.lastClock = Qm.sensorClock, Xm = 0 === xm ? null : xm
        }
        if (mm.lastReadingMs = xm.timeStamp, this.isPreferred(mm, xm.timeStamp))
          for (const nm of Qm.readings) {
            var Om;
            this.sink(nm, null !== (Om = Xm) && void 0 !== Om ? Om : am, `hid${mm.openedOrder}`)
          }
      }
      isPreferred(mm, xm) {
        const Qm = mm => 1e6 * Sm.k[mm.kind] + mm.openedOrder;
        for (const am of this.controllers.values())
          if (am !== mm && xm - am.lastReadingMs < 500 && Qm(am) < Qm(mm)) return !1;
        return !0
      }
    }
    var rm = Qm(89);
    const dm = () => DeviceMotionEvent,
      sm = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, rm.isMobile)(),
      Gm = () => {
        var mm;
        const xm = null === (mm = window.screen.orientation) || void 0 === mm ? void 0 : mm.angle;
        return "number" === typeof xm ? xm : "number" === typeof window.orientation ? window.orientation : 0
      };
    class fm {
      constructor(mm, xm) {
        this.sink = mm, this.onStateChanged = xm, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((mm => {
            console.warn("Could not enable the motion sensor", mm)
          }))
        }, this.onMotion = mm => {
          const xm = mm.rotationRate;
          if (!xm || null === xm.alpha && null === xm.beta && null === xm.gamma) return;
          const Qm = null === this.lastEventMs ? 0 : (mm.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = mm.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: om(xm, Gm()),
            accel: null
          }, Qm, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof dm().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const mm = dm().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof mm) return void this.listen();
        let xm;
        this.disarmGestureRequest();
        try {
          xm = await mm.call(DeviceMotionEvent)
        } catch (Qm) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Qm
        }
        this.wanted && ("granted" === xm ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(mm) {
        this.state !== mm && (this.state = mm, this.onStateChanged())
      }
    }
    const hm = "controllerGyroStatusChanged",
      Um = {
        jU: 0,
        mN: 0
      },
      Nm = mm => {
        var xm, Qm;
        return "undefined" === typeof document || (null === (xm = null === (Qm = document.featurePolicy) || void 0 === Qm ? void 0 : Qm.allowsFeature(mm)) || void 0 === xm || xm)
      };
    class wm {
      constructor() {
        this.processor = new km, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = mm => {
          const xm = mm.gyroAiming && gm.i.hasConnectedPad();
          var Qm, am;
          xm !== this.phoneRunning && (this.phoneRunning = xm, xm ? null === (Qm = this.phone) || void 0 === Qm || Qm.start() : null === (am = this.phone) || void 0 === am || am.stop());
          if (mm.gyroAiming !== this.running) {
            var Xm, Om;
            if (this.running = mm.gyroAiming, this.running) null === (Xm = this.hid) || void 0 === Xm || Xm.start().catch((mm => {
              console.warn("Could not open motion controllers", mm)
            }));
            else null === (Om = this.hid) || void 0 === Om || Om.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Xm.k.LK(hm, this.getStatus())
        };
        const mm = (() => {
            var mm;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (mm = navigator.hid) && void 0 !== mm ? mm : null
          })(),
          xm = Nm("hid");
        this.hidBlocked = null !== mm && !xm, this.hid = mm && xm ? new Tm(mm, ((mm, xm, Qm) => {
          this.lastHidReadingMs = performance.now(), this.feed(mm, xm, "player", Qm)
        }), this.publishStatus) : null;
        const Qm = Nm("accelerometer") && Nm("gyroscope");
        this.phoneBlocked = sm() && !Qm, this.phone = sm() && Qm ? new fm(((mm, xm, Qm) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(mm, xm, "local", Qm)
        }), this.publishStatus) : null, Xm.k.subscribe(cm.e, this.syncWithSettings), gm.i.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, cm.g)()), this.publishStatus()
        })), this.syncWithSettings((0, cm.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var mm, xm, Qm, am;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (mm = null === (xm = this.hid) || void 0 === xm ? void 0 : xm.getConnectedKinds()) && void 0 !== mm ? mm : [],
          phoneMotion: null !== (Qm = null === (am = this.phone) || void 0 === am ? void 0 : am.getState()) && void 0 !== Qm ? Qm : "off",
          padConnected: gm.i.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var mm;
        await (null === (mm = this.phone) || void 0 === mm ? void 0 : mm.requestPermission())
      }
      drainLookDelta() {
        const mm = performance.now();
        mm - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = mm;
        const xm = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Qm = (0, cm.g)();
        return Qm.gyroAiming && (mm => {
          let {
            activation: xm,
            isHeld: Qm,
            useButton: am,
            gyroButton: Xm
          } = mm;
          return "always" === xm || Qm("aiming" === xm ? am : Xm)
        })({
          activation: Qm.gyroActivation,
          isHeld: mm => Ym.e.isButtonHeld(mm),
          useButton: (0, nm.k)("use"),
          gyroButton: Qm.gyroButton
        }) ? ((mm, xm) => ({
          jU: -mm.yawDeg * xm * ym,
          mN: -mm.pitchDeg * xm * ym
        }))(xm, Qm.gyroSensitivity) : Um
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(mm, xm) {
        this.feed(mm, xm, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(mm, xm, Qm, am) {
        this.source !== am && (this.processor.reset(), this.source = am);
        const Xm = this.processor.process(mm, xm, Qm);
        this.pendingYawDeg += Xm.yawDeg, this.pendingPitchDeg += Xm.pitchDeg
      }
    }
    let Im = null;
    const Em = () => (Im || (Im = new wm), Im),
      Bm = () => {
        const [mm, xm] = (0, am.useState)((() => Em().getStatus()));
        return (0, Om.d)(hm, xm), (0, am.useEffect)((() => {
          xm(Em().getStatus())
        }), []), mm
      }
  },
  13668: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => tm,
      e: () => Am,
      f: () => Ym,
      h: () => am,
      i: () => gm,
      j: () => cm,
      k: () => Km,
      o: () => Pm,
      s: () => Dm,
      v: () => km,
      w: () => Zm
    });
    const am = mm => "dualShock4" === mm || "dualSense" === mm,
      Xm = 1356,
      Om = 1406,
      nm = [{
        vendorId: Xm,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Xm,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Xm,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Xm,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Xm,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Om,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Om,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Om,
        productId: 8199,
        kind: "joyConRight"
      }],
      gm = nm.map((mm => {
        let {
          vendorId: xm,
          productId: Qm
        } = mm;
        return {
          vendorId: xm,
          productId: Qm
        }
      })),
      Ym = (mm, xm) => {
        var Qm, am;
        return null !== (Qm = null === (am = nm.find((Qm => Qm.vendorId === mm && Qm.productId === xm))) || void 0 === am ? void 0 : am.kind) && void 0 !== Qm ? Qm : null
      },
      cm = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Km = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      ym = 2e3 / 32767,
      em = 1 / 8192,
      Fm = 936 / 13371,
      bm = (mm, xm, Qm) => ({
        x: mm.getInt16(xm, !0) * Qm,
        y: mm.getInt16(xm + 2, !0) * Qm,
        z: mm.getInt16(xm + 4, !0) * Qm
      }),
      Vm = mm => 0 === mm.x && 0 === mm.y && 0 === mm.z,
      Dm = (mm, xm, Qm) => null === xm ? null : "dualShock4" === mm ? 16 * (Qm - xm & 65535) / 3 / 1e6 : (Qm - xm >>> 0) / 3 / 1e6,
      um = (mm, xm) => "joyConRight" === xm ? {
        x: mm.y,
        y: -mm.z,
        z: -mm.x
      } : {
        x: -mm.y,
        y: mm.z,
        z: -mm.x
      },
      Pm = (mm, xm, Qm, Xm) => am(mm) ? ((mm, xm, Qm, am) => {
        const Xm = ((mm, xm, Qm) => "dualShock4" === mm ? 1 === xm && Qm >= 63 ? 0 : 17 === xm && Qm >= 65 ? 2 : null : 1 === xm && Qm >= 62 ? 0 : 49 === xm && Qm >= 63 ? 1 : null)(mm, xm, Qm.byteLength);
        if (null === Xm) return null;
        if (2976 === am && 1 === xm && 0 !== (4 & Qm.getUint8(30))) return null;
        const Om = Xm + ("dualShock4" === mm ? 12 : 15),
          nm = bm(Qm, Om, ym),
          gm = bm(Qm, Om + 6, em);
        return Vm(nm) && Vm(gm) ? null : {
          readings: [{
            gyro: nm,
            accel: gm
          }],
          dtSec: null,
          sensorClock: "dualShock4" === mm ? Qm.getUint16(Xm + 9, !0) : Qm.getUint32(Xm + 27, !0)
        }
      })(mm, xm, Qm, Xm) : ((mm, xm, Qm) => {
        if (48 !== xm && 49 !== xm || Qm.byteLength < 48) return null;
        const am = [];
        for (let Xm = 0; Xm < 3; Xm++) {
          const xm = bm(Qm, 12 + 12 * Xm, 244e-6),
            Om = bm(Qm, 18 + 12 * Xm, Fm);
          if (Vm(Om) && Vm(xm)) return null;
          am.push({
            gyro: um(Om, mm),
            accel: um(xm, mm)
          })
        }
        return {
          readings: am,
          dtSec: .005,
          sensorClock: null
        }
      })(mm, xm, Qm),
      tm = 1,
      Jm = [0, 1, 64, 64, 0, 1, 64, 64],
      Am = (mm, xm, Qm) => new Uint8Array([15 & mm, ...Jm, xm, ...Qm]),
      Zm = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      km = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12962: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => wm,
      e: () => im,
      g: () => Zm,
      h: () => Fm.k,
      l: () => Bm,
      p: () => Em,
      t: () => km,
      w: () => pm,
      x: () => Fm.p,
      y: () => Fm.x,
      C: () => Wm,
      D: () => Fm.D,
      H: () => fm
    });
    var am = Qm(54),
      Xm = Qm(16),
      Om = Qm(23),
      nm = Qm(1920),
      gm = Qm(1582),
      Ym = Qm(12940),
      cm = Qm(12964),
      Km = Qm(12915),
      ym = Qm(12910),
      em = Qm(12968),
      Fm = Qm(1851),
      bm = Qm(12912),
      Vm = Qm(13400),
      Dm = Qm(7485),
      um = Qm(765);
    class Pm {
      constructor(mm) {
        this.deps = mm, this.pads = new Map
      }
      observe(mm, xm, Qm) {
        if (!this.deps.touchOnly) return;
        const am = this.pads.get(xm.id);
        "proven" !== am && Qm ? (this.pads.set(xm.id, "proven"), void 0 !== am && this.deps.onReleased(xm, mm, mm.timestampMs - am)) : void 0 === am && (this.pads.set(xm.id, mm.timestampMs), this.deps.onHeld(xm, mm)), this.deps.setMayHide("proven" === this.pads.get(xm.id))
      }
    }
    const tm = mm => mm.values.flatMap(((mm, xm) => mm >= bm.V ? [String(xm)] : [])).join(",") || "none",
      Jm = (mm, xm, am, Xm, Om) => {
        const nm = (0, Fm.e)(),
          gm = document.visibilityState,
          Ym = document.hasFocus(),
          cm = "held" === mm ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Qm(6423))), Promise.resolve().then((() => Qm(1595))), Promise.resolve().then((() => Qm(822)))]).then((Qm => {
          let [{
            logControllerHudHoldToGtag: Km
          }, {
            logClientLineFromEveryPage: ym
          }, {
            siteUsed: em
          }] = Qm;
          Km(mm, xm.family, null === Om ? void 0 : Math.round(Om / 1e3)), ym(cm, Am(xm, am, Xm, Om, nm, gm, Ym, em))
        }), (() => {}))
      },
      Am = (mm, xm, Qm, am, Xm, Om, nm, gm) => {
        var Ym;
        const cm = {
          pad_id: mm.id.slice(0, 120),
          pad_family: mm.family,
          pad_mapping: null !== (Ym = null === Qm || void 0 === Qm ? void 0 : Qm.mapping) && void 0 !== Ym ? Ym : "unread",
          pad_axes: Qm ? String(Qm.axes.length) : "unread",
          pad_buttons: Qm ? String(Qm.buttons.length) : "unread",
          pressed: tm(xm),
          ms_since_touch: null === Xm ? "none" : String(Math.round(xm.timestampMs - Xm)),
          visibility: Om,
          focused: String(nm),
          site: gm
        };
        return null !== am && (cm.held_ms = String(Math.round(am))), cm
      };
    const Zm = mm => !mm.repeat && !(0, Vm.c)(mm.key),
      km = "PadHidesCursor";
    let om = !1;
    const Sm = mm => {
        mm !== om && (om = mm, document.documentElement.classList.toggle(km, mm))
      },
      Tm = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(mm) {
          let xm = !1,
            Qm = !1;
          mm.values.forEach(((mm, am) => {
            const Xm = mm >= (this.buttonsDown[am] ? bm.X : bm.V);
            Xm && !this.buttonsDown[am] && (xm = !0, Qm = !0), this.buttonsDown[am] = Xm
          }));
          return [mm.leftStick, mm.rightStick].forEach(((mm, am) => {
            const Xm = this.stickAnchors[am];
            Math.hypot(mm.x, mm.y) < (Xm ? bm.X : .3) ? this.stickAnchors[am] = null : (!Xm || Math.hypot(mm.x - Xm.x, mm.y - Xm.y) >= .3) && (this.stickAnchors[am] = {
              x: mm.x,
              y: mm.y
            }, xm = !0, Qm ||= !Xm)
          })), xm && (this.lastActivityMs = mm.timestampMs), this.onlyMovedOn = xm && !Qm, xm
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(mm) {
          return !(mm - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((mm => mm)) || this.stickAnchors.some((mm => null !== mm)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((mm => null !== mm))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      rm = (dm = () => ym.i.getActiveGamepad(), new Pm({
        touchOnly: "touchOnly" === (0, um.c)(),
        setMayHide: Fm.t,
        onHeld: (mm, xm) => {
          Jm("held", mm, xm, dm(), null)
        },
        onReleased: (mm, xm, Qm) => {
          Jm("released", mm, xm, dm(), Qm)
        }
      }));
    var dm;
    let sm = null,
      Gm = !1;
    const fm = () => Gm;
    let hm = null,
      Um = !1,
      Nm = null;
    const wm = () => Nm;
    let Im = !1;
    const Em = (mm, xm) => {
        if (!Tm.observe(mm)) return !1;
        if (rm.observe(mm, xm, Tm.isStickOffRest()), Im && Tm.wasOnlyMoveOn() && !(0, Fm.k)()) return !1;
        Im = !1, Gm = !1;
        const Qm = !(0, Fm.k)();
        return Qm && (sm = mm, Nm = !om && Um && hm ? {
          ...hm
        } : null), Um = !1, (0, Fm.p)("gamepad"), Sm(!0), (0, em.o)((0, Ym.k)()), Qm
      },
      Bm = mm => !(0, Fm.k)() || mm === sm,
      pm = () => {
        Tm.reset()
      },
      lm = () => {
        const mm = Xm.e.get("activeInputDevice"),
          xm = "gamepad" === mm ? ym.i.getActivePad() : null;
        return {
          device: mm,
          inGame: (0, gm.H)(),
          padMovesMouse: null !== xm && (0, Km.c)(xm.id)
        }
      },
      Mm = mm => {
        document.pointerLockElement ? hm = null : (hm ??= {
          x: 0,
          y: 0
        }, hm.x = mm.clientX, hm.y = mm.clientY)
      },
      im = () => {
        const mm = new Dm.d,
          xm = xm => {
            mm.reset(), Im = !1, (0, Fm.p)(xm)
          },
          Qm = mm => {
            if (mm.isTrusted) {
              if (mm instanceof KeyboardEvent) {
                if ((0, Fm.n)(mm), !Zm(mm)) return;
                Gm = !0
              }
              if (mm instanceof PointerEvent && "touch" === mm.pointerType) return hm = null, void xm("touch");
              mm instanceof PointerEvent && (Mm(mm), Um = !0), ("pointerdown" !== mm.type || (mm => {
                let {
                  device: xm,
                  inGame: Qm,
                  padMovesMouse: am
                } = mm;
                return !("gamepad" === xm && am && Qm)
              })(lm())) && xm("keyboardMouse")
            }
          },
          am = mm => {
            mm.isTrusted && (hm = null, xm("touch"))
          },
          nm = mm => {
            mm.isTrusted && "touch" !== mm.pointerType && !mm.relatedTarget && (hm = null)
          },
          gm = Qm => {
            if (!Qm.isTrusted || "touch" === Qm.pointerType) return;
            Mm(Qm);
            const am = Qm.movementX || 0,
              Om = Qm.movementY || 0;
            if (0 === am && 0 === Om) return;
            if (Um = !0, Sm(!1), "keyboardMouse" === Xm.e.get("activeInputDevice")) return;
            const nm = Tm.isHolding(Qm.timeStamp),
              gm = lm(),
              Ym = (mm => {
                let {
                  device: xm,
                  inGame: Qm,
                  padMovesMouse: am,
                  padHolding: Xm
                } = mm;
                return ("gamepad" !== xm || !am) && "keyboardMouse" !== xm && (Qm || !Xm)
              })({
                ...gm,
                inGame: gm.inGame && (0, cm.h)(),
                padHolding: nm
              });
            Ym && mm.add(am, Om, Qm.timeStamp) && (xm("keyboardMouse"), Im = Tm.isStickOffRest())
          },
          Ym = mm => {
            Sm("gamepad" === mm)
          },
          Km = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Qm, Km), window.addEventListener("pointerdown", Qm, Km), window.addEventListener("wheel", Qm, Km), window.addEventListener("touchstart", am, Km), window.addEventListener("pointermove", gm, Km), window.addEventListener("pointerout", nm, Km);
        const ym = Om.k.subscribe("appManagerUpdated|activeInputDevice", Ym);
        return Ym(Xm.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Qm, Km), window.removeEventListener("pointerdown", Qm, Km), window.removeEventListener("wheel", Qm, Km), window.removeEventListener("touchstart", am, Km), window.removeEventListener("pointermove", gm, Km), window.removeEventListener("pointerout", nm, Km), hm = null, Om.k.unsubscribe(ym), Sm(!1)
        }
      },
      Wm = () => {
        const [mm, xm] = (0, am.useState)(Ym.k);
        return (0, nm.d)(Ym.b, (() => {
          xm((0, Ym.k)())
        })), (0, nm.d)(ym.e, (() => {
          xm((0, Ym.k)())
        })), mm
      }
  },
  12947: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      e: () => Xm
    });
    const am = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Xm = mm => am.includes(mm)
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
  12964: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      h: () => Km,
      i: () => Ym,
      l: () => gm
    });
    var am = Qm(16),
      Xm = Qm(2162),
      Om = Qm(1557);
    const nm = new Map,
      gm = (mm, xm) => (nm.has(mm) && console.warn(`Gameplay blocker "${mm}" registered twice; the newer one replaces it.`), nm.set(mm, xm), () => {
        nm.get(mm) === xm && nm.delete(mm)
      }),
      Ym = () => (0, Om.f)(document.activeElement),
      cm = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [xm, Qm] of nm)
          if (!mm.includes(xm) && Qm()) return xm;
        return null
      },
      Km = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === am.e.get("gameState") && (!(0, Xm.s)() && (!Ym() && null === cm(mm)))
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
  12912: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => ym,
      C: () => tm,
      G: () => sm,
      J: () => Jm,
      N: () => um,
      O: () => Dm,
      R: () => cm,
      V: () => em,
      X: () => Fm,
      Z: () => Xm,
      ab: () => am,
      e: () => fm,
      eb: () => Zm,
      f: () => dm,
      h: () => Km,
      hb: () => rm,
      ib: () => Gm,
      kb: () => Am,
      l: () => Ym,
      n: () => gm,
      r: () => om,
      u: () => Pm,
      v: () => km,
      z: () => Om
    });
    const am = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Xm = am.length,
      Om = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Xm).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: mm
        }
      },
      nm = Object.fromEntries(am.map(((mm, xm) => [mm, xm]))),
      gm = mm => nm[mm],
      Ym = function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const am = Math.hypot(mm.x, mm.y);
        if (am <= xm) return {
          x: 0,
          y: 0
        };
        const Xm = Math.min(1, (am - xm) / Math.max(1e-4, Qm - xm));
        return {
          x: mm.x / am * Xm,
          y: mm.y / am * Xm
        }
      },
      cm = ["exponential", "linear", "boost"],
      Km = (mm, xm) => {
        const Qm = Math.hypot(mm.x, mm.y);
        if (0 === Qm) return {
          x: 0,
          y: 0
        };
        const am = ((mm, xm) => {
          const Qm = Math.max(0, Math.min(1, mm));
          return "linear" === xm ? Qm : Qm * Qm
        })(Qm, xm);
        return {
          x: mm.x / Qm * am,
          y: mm.y / Qm * am
        }
      },
      ym = .5,
      em = .3,
      Fm = .2,
      bm = gm("LT"),
      Vm = gm("RT"),
      Dm = mm => mm === bm || mm === Vm,
      um = (mm, xm) => {
        const Qm = gm(xm);
        return Dm(Qm) ? mm[Qm] > .35 : mm[Qm] >= ym
      },
      Pm = (mm, xm) => mm.map(((mm, Qm) => Dm(Qm) ? xm[Qm] ? mm > .35 : mm >= .55 : mm >= ym)),
      tm = ["Up", "Down", "Left", "Right"],
      Jm = mm => tm.includes(mm),
      Am = function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(mm.x, mm.y) < xm ? null : Math.abs(mm.x) > Math.abs(mm.y) ? mm.x > 0 ? "Right" : "Left" : mm.y > 0 ? "Down" : "Up"
      },
      Zm = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      km = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      om = ["default", "slow", "off"],
      Sm = 800,
      Tm = 250,
      rm = (mm, xm) => "off" === xm ? null : "slow" === xm ? {
        initialDelayMs: Math.max(mm.initialDelayMs, Sm),
        intervalMs: Math.max(mm.intervalMs, Tm)
      } : mm;
    class dm {
      constructor(mm) {
        this.readTiming = mm, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(mm, xm) {
        return mm ? this.held ? !!(this.timing && xm >= this.nextFireMs) && (this.nextFireMs = xm + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = xm + (null !== (Qm = null === (am = this.timing) || void 0 === am ? void 0 : am.initialDelayMs) && void 0 !== Qm ? Qm : 0), !0) : (this.held = !1, !1);
        var Qm, am
      }
      reset() {
        this.held = !1
      }
    }
    const sm = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Gm = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class fm {
      constructor(mm) {
        this.timer = mm, this.direction = null
      }
      update(mm, xm) {
        return mm !== this.direction && (this.timer.reset(), this.direction = mm), this.timer.update(null !== mm, xm) ? mm : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13460: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      f: () => Om
    });
    let am = -1 / 0;
    const Xm = () => {
        am = performance.now()
      },
      Om = mm => performance.now() - am < mm
  },
  13409: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      h: () => Om
    });
    var am = Qm(12940),
      Xm = Qm(12912);
    const Om = mm => (0, Xm.hb)(mm, (0, am.g)().buttonRepeat),
      nm = mm => new Xm.f((() => Om(mm)))
  },
  12956: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      f: () => Om,
      j: () => gm
    });
    var am = Qm(23),
      Xm = Qm(12940);
    const Om = (mm, xm) => "OpenShop" === mm ? "shop" === xm : "OpenLobbyLeaderboard" !== mm || "leaderboard" === xm;
    let nm = !1;
    const gm = mm => {
        mm !== nm && (nm = mm, am.k.LK(Xm.b, (0, Xm.g)()))
      },
      Ym = () => ((mm, xm) => "shop" === mm && xm ? "shop" : "leaderboard")((0, Xm.g)().leaderboardButton, nm)
  },
  12953: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => em,
      F: () => Fm,
      I: () => ym,
      J: () => Jm,
      L: () => cm,
      O: () => um,
      P: () => Tm,
      S: () => tm,
      U: () => Vm,
      W: () => Dm,
      Z: () => bm,
      ab: () => Pm,
      cb: () => Gm,
      d: () => Um,
      fb: () => Om,
      g: () => wm,
      gb: () => Zm,
      h: () => rm,
      j: () => nm,
      k: () => Sm,
      kb: () => Nm,
      m: () => km,
      mb: () => om,
      o: () => fm,
      p: () => hm,
      t: () => Km,
      v: () => Ym,
      x: () => gm,
      y: () => Am
    });
    var am = Qm(12938),
      Xm = Qm(12912);
    const Om = {
        min: 25,
        max: 500,
        step: 5
      },
      nm = {
        min: 25,
        max: 100,
        step: 5
      },
      gm = {
        min: 0,
        max: .4,
        step: .01
      },
      Ym = {
        min: 25,
        max: 300,
        step: 5
      },
      cm = {
        min: .5,
        max: 6,
        step: .1
      },
      Km = (mm, xm) => {
        if (!Number.isFinite(mm)) return xm.min;
        const Qm = xm.min + Math.round((mm - xm.min) / xm.step) * xm.step,
          am = Math.min(xm.max, Math.max(xm.min, Qm));
        return Math.round(1e3 * am) / 1e3
      },
      ym = mm => `${Math.round(mm)}%`,
      em = mm => ym(100 * mm),
      Fm = mm => `${mm.toFixed(1)}\xd7`,
      bm = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      Vm = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Dm = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      um = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Pm = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      tm = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Jm = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Am = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Zm = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      km = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      om = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Sm = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Tm = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      rm = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      dm = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      sm = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Gm = am.c.map((mm => {
        let {
          group: xm,
          actions: Qm
        } = mm;
        const am = Qm.map((mm => ({
          kind: "action",
          action: mm
        })));
        return {
          titleKey: dm[xm],
          rows: "gameplay" === xm ? [...sm, ...am] : am
        }
      })),
      fm = Xm.ab.filter((mm => "Home" !== mm)),
      hm = 1e4;
    class Um {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = mm, this.openButton = xm, this.accepts = Qm, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(mm, xm) {
        var Qm;
        this.updateIgnored(mm, xm);
        const am = xm - (null !== (Qm = this.startMs) && void 0 !== Qm ? Qm : xm) >= 250;
        for (const Xm of fm)
          if (Xm !== this.cancelButton && am && !this.ignoredUntilMs.has(Xm) && mm.wasPressed(Xm) && this.accepts(Xm)) return {
            kind: "bind",
            button: Xm
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (mm.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = xm
        }
        return null === this.cancelDownAtMs ? null : mm.isHeld(this.cancelButton) && xm - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : mm.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(mm) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (mm - this.cancelDownAtMs) / 700)
      }
      updateIgnored(mm, xm) {
        if (null === this.startMs) {
          this.startMs = xm;
          for (const xm of fm) mm.isDown(xm) && this.ignoredUntilMs.set(xm, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, xm + 250)
        }
        for (const [Qm, am] of this.ignoredUntilMs) {
          const Xm = mm.isDown(Qm);
          am === 1 / 0 ? Xm || Qm !== this.openButton ? Xm || this.ignoredUntilMs.delete(Qm) : this.ignoredUntilMs.set(Qm, xm + 250) : xm >= am ? this.ignoredUntilMs.delete(Qm) : Xm && this.ignoredUntilMs.set(Qm, 1 / 0)
        }
      }
    }
    const Nm = 6e3;
    class wm {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(mm, xm) {
        let {
          pressed: Qm,
          held: am
        } = mm;
        if (Qm) {
          const mm = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== mm && xm - mm < 1500 ? [...this.pressesAtMs, xm] : [xm], this.pressesAtMs.length >= 3) return 1
        }
        return am ? (this.downAtMs ??= xm, Math.min(1, (xm - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13495: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Fm,
      f: () => em,
      g: () => Xm.m,
      j: () => Xm.o,
      k: () => Xm.s,
      o: () => Xm.w
    });
    var am = Qm(3300),
      Xm = Qm(1541);
    const Om = mm => {
        const xm = [];
        let Qm = mm;
        for (; Qm && Qm !== document.body;) {
          const mm = getComputedStyle(Qm).zIndex;
          "auto" !== mm && xm.push(Number(mm) || 0), Qm = Qm.parentElement
        }
        return xm.reverse()
      },
      nm = (mm, xm) => {
        const Qm = ((mm, xm) => {
          const Qm = Math.max(mm.length, xm.length);
          for (let Om = 0; Om < Qm; Om++) {
            var am, Xm;
            const Qm = (null !== (am = mm[Om]) && void 0 !== am ? am : 0) - (null !== (Xm = xm[Om]) && void 0 !== Xm ? Xm : 0);
            if (0 !== Qm) return Qm
          }
          return 0
        })(Om(mm), Om(xm));
        if (0 !== Qm) return Qm > 0;
        if (mm.contains(xm)) return !1;
        if (xm.contains(mm)) return !0;
        const am = mm.compareDocumentPosition(xm);
        return !!(am & Node.DOCUMENT_POSITION_PRECEDING) || !(am & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      gm = (mm, xm) => {
        var Qm;
        return null !== (Qm = nm(mm.root, xm.root)) && void 0 !== Qm ? Qm : mm.order > xm.order
      },
      Ym = (mm, xm) => xm.some((xm => !xm.contains(mm) && !mm.contains(xm) && !0 === nm(xm, mm)));
    let cm = null,
      Km = null,
      ym = -1;
    const em = () => {
        var mm;
        const xm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
          Qm = "number" === typeof xm ? xm : null;
        if (null !== Qm && Qm === Km && ym === (0, Xm.e)()) return cm;
        let Om = null;
        const nm = [],
          em = [...document.querySelectorAll("[data-pad-covers]")].filter(am.q);
        for (const cm of (0, Xm.h)()) {
          const mm = cm.getRoot(),
            xm = !!mm && (0, am.q)(mm) && !Ym(mm, em);
          if (cm.shown && !xm && nm.push(cm), cm.shown = xm, !mm || !xm) continue;
          const Qm = {
            layer: cm,
            root: mm,
            order: cm.order
          };
          Om && !gm(Qm, Om) || (Om = Qm)
        }
        cm = Om, Km = Qm, ym = (0, Xm.e)();
        for (const am of nm)(0, Xm.j)(am);
        return cm
      },
      Fm = () => {
        const mm = em();
        return !(null === mm || void 0 === mm || !mm.layer.close) && (mm.layer.close(), Km = null, !0)
      }
  },
  13624: (mm, xm, Qm) => {
    function am(mm, xm) {
      return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(xm * mm.length))]
    }

    function Xm(mm) {
      return mm.toFixed(1)
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  13611: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => om,
      D: () => Pm,
      E: () => tm,
      F: () => bm,
      I: () => Nm,
      J: () => sm,
      K: () => Fm,
      c: () => Um,
      e: () => Dm,
      i: () => Vm,
      k: () => Jm,
      o: () => Bm,
      r: () => um,
      v: () => wm,
      z: () => Em
    });
    var am = Qm(23),
      Xm = Qm(13619),
      Om = Qm(13624),
      nm = Qm(2338);
    const gm = 40;
    let Ym = !1,
      cm = null,
      Km = null,
      ym = 0;

    function em() {
      let mm = 0;
      return xm => {
        mm >= gm || (mm++, (0, nm.j)("frame", `${xm} at ${(0,Om.e)(performance.now())} ms${mm===gm?" (last of these lines)":""}`))
      }
    }

    function Fm() {
      if (ym = 0, Ym) return;
      Ym = !0, document.hidden && (cm = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (cm = performance.now(), Km = null) : Km = performance.now()
      }));
      const mm = em();
      am.k.subscribe("cameraZoomSet", (xm => {
        0 === ym && xm > 0 ? mm(`zoom left first person (to ${xm.toFixed(1)})`) : ym > 0 && 0 === xm && mm("zoom back to first person"), ym = xm
      }));
      const xm = em(),
        Qm = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Xm, Om] of Object.entries(Qm)) am.k.subscribe(Xm, (() => {
        xm(`emote wheel asked for (${Om})`)
      }))
    }

    function bm(mm, xm, Qm) {
      (0, nm.o)("frame") && (0, nm.j)("frame", `${mm} prewarm ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
    }

    function Vm(mm, xm) {
      (0, nm.o)("frame") && (0, nm.j)("frame", `chat effect prewarm scope ${mm}, worn in the room: [${xm.join(", ")}], at ${(0,Om.e)(performance.now())} ms`)
    }

    function Dm(mm, xm, Qm) {
      if ((0, nm.o)("frame")) {
        const am = "menu" === Qm ? "for the menu's tiles" : "for a player present";
        (0, nm.j)("frame", `chat effect prewarm drew ${mm} ${am} after ${Math.round(xm)} ms, at ${(0,Om.e)(performance.now())} ms`)
      }
    }

    function um(mm, xm, Qm) {
      (0, nm.o)("frame") && (0, nm.j)("frame", `emote wheel drawn closed (opacity ${Qm}) ${mm} after ${Math.round(xm)} ms, at ${(0,Om.e)(performance.now())} ms`)
    }

    function Pm(mm, xm, Qm) {
      (0, nm.o)("frame") && (0, nm.j)("frame", `join wait prewarm ${mm} ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
    }

    function tm() {
      (0, nm.o)("frame") && (0, nm.j)("frame", `join wait prewarm off (joinWarm=off), at ${(0,Om.e)(performance.now())} ms`)
    }

    function Jm() {
      (0, nm.o)("frame") && (0, nm.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Om.e)(performance.now())} ms`)
    }
    const Am = 1e3,
      Zm = 5e3,
      km = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function om(mm) {
      var xm;
      km.watching && (km.frames++, km.longestMs = Math.max(km.longestMs, mm), null !== (xm = rm) && void 0 !== xm && xm.tailOver && Im())
    }
    let Sm = "unknown",
      Tm = null,
      rm = null,
      dm = 0;

    function sm(mm) {
      Sm = mm
    }

    function Gm(mm) {
      return mm.join(",")
    }
    let fm = null,
      hm = !1;

    function Um() {
      return hm
    }

    function Nm(mm) {
      fm = mm
    }

    function wm(mm, xm) {
      Tm = {
        atMs: performance.now(),
        by: mm,
        slots: Gm(xm)
      }
    }

    function Im() {
      var mm;
      const xm = rm;
      if (null === xm) return;
      rm = null, null !== xm.timer && clearTimeout(xm.timer);
      const {
        longestMs: Qm,
        frames: am
      } = km;
      km.watching = !1;
      const Xm = performance.now(),
        Ym = null !== (mm = xm.closedMs) && void 0 !== mm ? mm : Xm,
        cm = `to ${Math.round(Xm-Ym)} ms after its close ${Math.round(Ym-xm.openedMs)} ms in`,
        Km = 0 === am ? "no drawn frames counted" : `longest frame ${(0,Om.e)(Qm)} ms of ${am}`;
      dm++, (0, nm.j)("frame", `${xm.text}; ${Km} ${cm}${dm===gm?" (last of these lines)":""}`)
    }

    function Em(mm, xm, Qm) {
      var am;
      if (hm = !0, null === (am = fm) || void 0 === am || am(null === Tm ? null : performance.now() - Tm.atMs), null !== rm && null === rm.closedMs) return;
      if (Im(), !(0, nm.o)("frame") || dm >= gm) return;
      const Ym = performance.now(),
        ym = (0, Xm.b)(),
        em = [`emote wheel opened (${mm}) at ${(0,Om.e)(Ym)} ms`];
      null === Tm ? em.push("never drawn before", null === ym ? "no render loss" : "a render loss before") : em.push(`last drawn ${Math.round(Ym-Tm.atMs)} ms before (${Tm.by})`, Tm.slots === Gm(xm) ? "slots same" : "slots changed", null !== ym && ym >= Tm.atMs ? "a render loss since" : "no render loss since"), em.push(Qm ? "face drawn afresh" : "face same", function(mm) {
        return null === cm ? "page not hidden since the frame topic started" : null === Km ? `page hidden ${Math.round(mm-cm)} ms before, not shown since` : `page last hidden ${Math.round(mm-cm)} ms before (for ${Math.round(Km-cm)} ms)`
      }(Ym), `backend ${Sm}`), rm = {
        openedMs: Ym,
        closedMs: null,
        tailOver: !1,
        text: em.join(", "),
        timer: null
      }, km.longestMs = 0, km.frames = 0, km.watching = !0
    }

    function Bm(mm) {
      hm = !1, wm("open", mm);
      const xm = rm;
      null !== xm && null === xm.closedMs && (xm.closedMs = performance.now(), xm.timer = setTimeout((() => {
        xm.tailOver = !0, xm.timer = setTimeout(Im, Zm)
      }), Am))
    }
  },
  13504: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om,
      e: () => Xm
    });
    var am = Qm(23);
    const Xm = "localBlockBroken";

    function Om() {
      return {
        onPlayerChangeBlock(mm, xm, Qm, Om, nm, gm) {
          "Air" === gm && am.k.LK(Xm)
        }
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
  13486: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(1508);

    function Xm(mm, xm) {
      var Qm, Xm;
      try {
        const Qm = (0, am.c)();
        if ("function" === typeof Qm) {
          const am = new Qm(mm, xm);
          if (am.type === mm) return am
        }
      } catch {}
      const Om = document.createEvent("Event");
      return Om.initEvent(mm, null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.bubbles) && void 0 !== Qm && Qm, null !== (Xm = null === xm || void 0 === xm ? void 0 : xm.cancelable) && void 0 !== Xm && Xm), Om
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
  12978: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12980: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12989: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12993: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13001: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13004: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13011: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13013: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13020: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13027: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13030: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13038: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13041: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13046: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13049: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13058: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13060: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13062: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13065: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13068: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13073: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13082: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13085: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13091: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13099: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13104: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13112: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13117: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13120: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13125: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13129: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13135: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13143: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13146: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13149: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13154: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13162: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13166: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13171: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13178: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13186: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13194: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13200: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13204: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13209: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13217: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13221: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13226: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13235: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13244: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13247: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13254: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13256: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13264: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13273: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13275: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13283: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13288: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13293: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13298: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13301: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13303: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13308: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13314: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13323: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13328: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13333: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13340: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13345: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13348: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13357: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13366: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13369: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13378: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13385: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13394: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);