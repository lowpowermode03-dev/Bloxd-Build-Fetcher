export const id = 37;
export const ids = [37];
export const modules = {
  12652: (ii, ui, Ui) => {
    var ei = {
      "./nintendo/A.svg": 12659,
      "./nintendo/B.svg": 12664,
      "./nintendo/Down.svg": 12669,
      "./nintendo/Home.svg": 12677,
      "./nintendo/LB.svg": 12683,
      "./nintendo/LS.svg": 12687,
      "./nintendo/LT.svg": 12689,
      "./nintendo/Left.svg": 12697,
      "./nintendo/LeftStick.svg": 12705,
      "./nintendo/Menu.svg": 12714,
      "./nintendo/RB.svg": 12718,
      "./nintendo/RS.svg": 12723,
      "./nintendo/RT.svg": 12725,
      "./nintendo/Right.svg": 12729,
      "./nintendo/RightStick.svg": 12732,
      "./nintendo/Up.svg": 12735,
      "./nintendo/View.svg": 12743,
      "./nintendo/X.svg": 12747,
      "./nintendo/Y.svg": 12752,
      "./playstation/A.svg": 12759,
      "./playstation/B.svg": 12766,
      "./playstation/Down.svg": 12773,
      "./playstation/Home.svg": 12780,
      "./playstation/LB.svg": 12787,
      "./playstation/LS.svg": 12789,
      "./playstation/LT.svg": 12793,
      "./playstation/Left.svg": 12797,
      "./playstation/LeftStick.svg": 12805,
      "./playstation/Menu.svg": 12813,
      "./playstation/RB.svg": 12818,
      "./playstation/RS.svg": 12826,
      "./playstation/RT.svg": 12832,
      "./playstation/Right.svg": 12834,
      "./playstation/RightStick.svg": 12836,
      "./playstation/Up.svg": 12845,
      "./playstation/View.svg": 12852,
      "./playstation/X.svg": 12858,
      "./playstation/Y.svg": 12864,
      "./steamdeck/A.svg": 12871,
      "./steamdeck/B.svg": 12880,
      "./steamdeck/Down.svg": 12884,
      "./steamdeck/Home.svg": 12886,
      "./steamdeck/LB.svg": 12891,
      "./steamdeck/LS.svg": 12895,
      "./steamdeck/LT.svg": 12899,
      "./steamdeck/Left.svg": 12901,
      "./steamdeck/LeftStick.svg": 12910,
      "./steamdeck/Menu.svg": 12913,
      "./steamdeck/RB.svg": 12918,
      "./steamdeck/RS.svg": 12927,
      "./steamdeck/RT.svg": 12935,
      "./steamdeck/Right.svg": 12943,
      "./steamdeck/RightStick.svg": 12948,
      "./steamdeck/Up.svg": 12957,
      "./steamdeck/View.svg": 12963,
      "./steamdeck/X.svg": 12966,
      "./steamdeck/Y.svg": 12974,
      "./xbox/A.svg": 12979,
      "./xbox/B.svg": 12988,
      "./xbox/Down.svg": 12997,
      "./xbox/Home.svg": 13005,
      "./xbox/LB.svg": 13013,
      "./xbox/LS.svg": 13018,
      "./xbox/LT.svg": 13023,
      "./xbox/Left.svg": 13027,
      "./xbox/LeftStick.svg": 13036,
      "./xbox/Menu.svg": 13045,
      "./xbox/RB.svg": 13052,
      "./xbox/RS.svg": 13057,
      "./xbox/RT.svg": 13062,
      "./xbox/Right.svg": 13071,
      "./xbox/RightStick.svg": 13074,
      "./xbox/Up.svg": 13082,
      "./xbox/View.svg": 13089,
      "./xbox/X.svg": 13095,
      "./xbox/Y.svg": 13099
    };

    function Ri(ii) {
      var ui = Wi(ii);
      return Ui(ui)
    }

    function Wi(ii) {
      if (!Ui.o(ei, ii)) {
        var ui = new Error("Cannot find module '" + ii + "'");
        throw ui.code = "MODULE_NOT_FOUND", ui
      }
      return ei[ii]
    }
    Ri.keys = function() {
      return Object.keys(ei)
    }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 12652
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
  13197: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Wi,
      f: () => mi,
      j: () => Gi
    });
    var ei = Ui(2633);

    function Ri() {
      var ii, ui;
      return null !== (ii = null === (ui = ei.e.get("_spectatorHud")) || void 0 === ui ? void 0 : ui.watchingId) && void 0 !== ii ? ii : null
    }

    function Wi() {
      return null !== Ri()
    }

    function mi(ii) {
      return function() {
        Wi() || ii(...arguments)
      }
    }

    function li(ii, ui) {
      if (null === ii || void 0 === ii) return !1;
      const Ui = Ri();
      return null === Ui ? ui(ii) : `${ii}` === `${Ui}`
    }

    function Gi(ii) {
      let ui = Ri();
      return ei.e.subscribe("_spectatorHud", (() => {
        const Ui = Ri();
        Ui !== ui && (ui = Ui, ii(Ui))
      }))
    }
  },
  12591: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      f: () => Ri,
      i: () => Wi,
      m: () => Pi,
      n: () => Si,
      p: () => Ii,
      r: () => li,
      s: () => ei,
      v: () => Di,
      x: () => Zi
    });
    const ei = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Ri = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: ei
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Wi = {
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
      mi = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      li = ii => {
        var ui;
        return null !== (ui = mi.find((ui => ui.includes(ii)))) && void 0 !== ui ? ui : [ii]
      },
      Gi = Object.fromEntries(Ri.flatMap((ii => {
        let {
          group: ui,
          actions: Ui
        } = ii;
        return Ui.map((ii => [ii, ui]))
      }))),
      Ii = ii => Gi[ii],
      vi = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Si = ii => {
        var ui;
        return [Ii(ii), ...null !== (ui = vi[ii]) && void 0 !== ui ? ui : []]
      },
      Pi = new Set(["menu", "inventory", "keyboard"]),
      Di = {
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
      Zi = new Set(["forward", "backward", "left", "right"])
  },
  12587: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => si,
      D: () => Vi,
      E: () => qi,
      F: () => di,
      G: () => ri,
      K: () => vi,
      M: () => gi,
      Q: () => ni,
      e: () => Yi,
      g: () => Oi,
      j: () => Pi,
      n: () => Di,
      q: () => Hi,
      u: () => ji,
      y: () => ki
    });
    var ei = Ui(12591),
      Ri = Ui(12595),
      Wi = Ui(12562),
      mi = Ui(12614);
    const li = ii => {
        var ui, Ui;
        return null !== (ui = null === (Ui = ei.b.find((ui => {
          let [Ui] = ui;
          return Ui === ii
        }))) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : ii
      },
      Gi = (ii, ui) => {
        var Ui;
        const Ri = li(ui);
        return null !== (Ui = ii[Ri]) && void 0 !== Ui ? Ui : ei.i[Ri]
      },
      Ii = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ii => {
        let [ui, Ui] = ii;
        return [
          [ui, Ui],
          [Ui, ui]
        ]
      }))),
      vi = (ii, ui) => null !== ii && void 0 !== ii ? ii : "nintendo" === ui,
      Si = ii => vi((0, Ri.i)().swapConfirmBack, (0, Ri.l)()) && Ii.get(ii) || ii,
      Pi = ii => Gi((0, Ri.i)().bindings, Si(ii)),
      Di = ii => ei.i[li(Si(ii))],
      Zi = Object.keys(ei.i),
      Xi = ii => "gameplay" === (0, ei.p)(ii) ? ["gameplay"] : (0, ei.n)(ii),
      Qi = (ii, ui) => {
        const Ui = Xi(ui);
        return Xi(ii).some((ii => Ui.includes(ii)))
      },
      zi = (ii, ui, Ui) => {
        const Ri = Gi(ii, ui),
          mi = new Set((0, ei.r)(ui)),
          Ii = [...mi];
        for (let ei = Ii.pop(); ei; ei = Ii.pop())
          for (const ui of Zi) {
            const Wi = Gi(ii, ui);
            mi.has(ui) || Wi !== Ui && Wi !== Ri || !Qi(ei, ui) || (mi.add(ui), Ii.push(ui))
          }
        const vi = {
          ...ii
        };
        for (const Si of mi) {
          const ui = Gi(ii, Si) === Ri ? Ui : Ri,
            mi = (0, ei.n)(Si).some((ii => ei.m.has(ii)));
          if ((0, Wi.N)(ui) && mi) return null;
          vi[li(Si)] = ui
        }
        for (const Wi of Object.keys(vi)) vi[Wi] === ei.i[Wi] && delete vi[Wi];
        return vi
      },
      Yi = (ii, ui) => null !== zi((0, Ri.i)().bindings, Si(ii), ui),
      di = (ii, ui) => {
        if (Pi(ii) === ui) return !0;
        const Ui = zi((0, Ri.i)().bindings, Si(ii), ui);
        return !!Ui && ((0, Ri.p)({
          bindings: Ui
        }), !0)
      },
      si = (ii, ui) => {
        const Ui = (0, ei.r)(ui);
        return Zi.filter((ui => li(ui) === ui && !Ui.includes(ui) && Gi(ii, Si(ui)) !== Pi(ui)))
      },
      Oi = ["southpaw", "triggersSwapped"],
      ti = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Ti = ii => Object.keys(ti[ii]),
      qi = (ii, ui) => "southpaw" === ii ? ui.swapSticks : Ti(ii).every((Ui => Gi(ui.bindings, Ui) === ti[ii][Ui])),
      gi = (ii, ui) => {
        const Ui = (0, Ri.i)();
        let Wi = Ui.bindings;
        for (const Ri of Ti(ii)) {
          const Ui = ui ? ti[ii][Ri] : ei.i[Ri];
          if (Wi = zi(Wi, Ri, Ui), !Wi) return !1
        }
        return (0, Ri.p)({
          swapSticks: "southpaw" === ii ? ui : Ui.swapSticks,
          bindings: Wi
        }), !0
      },
      ri = () => {
        (0, Ri.p)({
          swapSticks: !1,
          bindings: {}
        })
      },
      ki = () => (0, Ri.i)().swapSticks ? "RightStick" : "LeftStick",
      ji = () => (0, Ri.i)().swapSticks ? "LeftStick" : "RightStick",
      ni = ii => (0, Ri.i)().swapSticks && (0, Wi.N)(ii),
      Vi = ii => ni(ii) ? ki() : ji(),
      Hi = ii => {
        if (ei.x.has(ii)) return ki();
        const ui = ei.v[ii];
        return ui && ("leaderboard" !== ui || (0, mi.f)(ii, (0, mi.e)())) ? Pi(ui) : null
      }
  },
  12551: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ControllerCategory: () => vl,
      ControllerGlyph: () => PR,
      ControllerRoot: () => Gm,
      PadLobbyShortcuts: () => gm,
      PadSneakChip: () => Qm,
      PadTooltip: () => Ym,
      attachPressToContinue: () => fm,
      getBoundButton: () => vi.j,
      getControllerSettings: () => Pi.i,
      getGlyphForNoaAction: () => vi.q,
      getInventoryCursorState: () => Pl,
      getMenuShortcutButton: () => xU,
      getPadGlyphIconName: () => Dm,
      getPadGlyphIconUrl: () => Zm,
      getPadRepeatTiming: () => Xi.h,
      handOverPadFocus: () => Zl,
      hasActivePad: () => Sl,
      isPadSteppingSlots: () => Dl
    });
    const ei = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Ri = Ui(1470),
      Wi = Ui(1881),
      mi = Ui(12553),
      li = Ui(96),
      Gi = Ui(22),
      Ii = Ui(31),
      vi = Ui(12587),
      Si = Ui(12619),
      Pi = Ui(12595),
      Di = Ui(12628),
      Zi = Ui(12562),
      Xi = Ui(13110),
      Qi = Ui(13115),
      zi = Ui(2280);
    const Yi = (ii, ui, Ui) => Math.max(ui, Math.min(Ui, ii)),
      di = ii => Math.min(ii.width, ii.height) / 720,
      si = ii => Math.max(.15, ii);
    class Oi {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ii, ui) {
        const Ui = Math.hypot(ii.x, ii.y) >= (ii => Math.max(.3, ii))(ui);
        return this.locked ? (this.locked = Ui, !1) : Ui
      }
    }
    const ti = (ii, ui) => {
        const Ui = Yi(ui.dtMs, 0, 100),
          ei = Ui / 1e3,
          Ri = di(ui.viewport) * (ui.cursorSpeedPercent / 100),
          Wi = (0, Zi.q)(ui.stick, si(ui.moveDeadzone)),
          mi = Math.hypot(Wi.x, Wi.y),
          li = ((ii, ui, Ui) => {
            if (ui < .3) return 0;
            const ei = Ui / 350;
            return ui >= .85 ? Math.min(1, ii + ei) : Math.max(0, ii - ei)
          })(ii.speedRamp, mi, Ui);
        let Gi = ii.x,
          Ii = ii.y;
        if (mi > 0) {
          const ii = .45 + .55 * li,
            Ui = ui.context.overInteractive ? .45 : 1,
            vi = 1400 * (ii => {
              const ui = Yi(ii, 0, 1);
              return .3 * ui + .7 * ui * ui
            })(mi) * Ri * ii * Ui;
          Gi += Wi.x / mi * vi * ei, Ii += Wi.y / mi * vi * ei
        }
        const vi = Math.hypot(ui.dpad.x, ui.dpad.y);
        if (vi > 0) {
          const ii = 500 * Ri;
          Gi += ui.dpad.x / vi * ii * ei, Ii += ui.dpad.y / vi * ii * ei
        }
        const Si = ui.context.magnetTarget;
        if (Si && mi < .3 && 0 === vi) {
          const ii = ((ii, ui, Ui, ei, Ri) => {
            const Wi = ui.x - ii.x,
              mi = ui.y - ii.y,
              li = Math.hypot(Wi, mi);
            if (0 === li) return {
              x: 0,
              y: 0
            };
            const Gi = Math.min(li, Ri * (1 - ei / .3));
            let Ii = Wi / li * Gi,
              vi = mi / li * Gi;
            if (ei > 0) {
              const ii = Ui.x / ei,
                ui = Ui.y / ei,
                Ri = Ii * ii + vi * ui;
              Ri < 0 && (Ii -= Ri * ii, vi -= Ri * ui)
            }
            return {
              x: Ii,
              y: vi
            }
          })({
            x: Gi,
            y: Ii
          }, Si, Wi, mi, 120 * di(ui.viewport) * ei);
          Gi += ii.x, Ii += ii.y
        }
        return {
          x: Yi(Gi, 0, Math.max(0, ui.viewport.width - 1)),
          y: Yi(Ii, 0, Math.max(0, ui.viewport.height - 1)),
          speedRamp: li
        }
      },
      Ti = ii => {
        const ui = (0, Zi.q)(ii, .2);
        return 0 !== ui.x || 0 !== ui.y
      },
      qi = (ii, ui) => {
        const Ui = (0, Zi.q)(ii, .2),
          ei = Math.hypot(Ui.x, Ui.y);
        if (0 === ei) return {
          x: 0,
          y: 0
        };
        const Ri = ei * ei * 1600,
          Wi = Yi(ui, 0, 100) / 1e3;
        return {
          x: Ui.x / ei * Ri * Wi,
          y: Ui.y / ei * Ri * Wi
        }
      };
    var gi = Ui(5572),
      ri = Ui(80),
      ki = Ui(1320),
      ji = Ui.n(ki),
      ni = Ui(1366);
    let Vi = 0,
      Hi = !1;
    class Ei {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ii) {
        this.element = ii, this.shownKey = "", this.gap = null
      }
      show(ii) {
        const ui = this.element;
        if (!ui) return;
        const Ui = ii ? this.keepOnScreen(ui, ii) : null,
          ei = Ui ? `${Ui.left},${Ui.top},${Ui.width},${Ui.height}` : "";
        if (ei === this.shownKey) return;
        const Ri = "" === this.shownKey;
        this.shownKey = ei, ui.classList.toggle("Visible", null !== Ui), Ui && (ui.classList.toggle("Snap", Ri), ui.style.width = `${Ui.width}px`, ui.style.height = `${Ui.height}px`, ui.style.transform = `translate(${Ui.left}px, ${Ui.top}px)`, Ri && (ui.offsetWidth, ui.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ii, ui) {
        var Ui;
        const ei = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Hi){Hi=!0;const ii=document.createElement("div");ii.setAttribute("aria-hidden","true"),ii.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ii),new ResizeObserver((()=>{Vi++})).observe(ii)}return String(Vi)})()}`;
        (null === (Ui = this.gap) || void 0 === Ui ? void 0 : Ui.key) !== ei && (this.gap = {
          px: parseFloat(getComputedStyle(ii).paddingLeft) || 0,
          key: ei
        });
        const Ri = this.gap.px + 2,
          Wi = Math.max(ui.left, Ri),
          mi = Math.max(ui.top, Ri),
          li = Math.min(ui.left + ui.width, window.innerWidth - Ri),
          Gi = Math.min(ui.top + ui.height, window.innerHeight - Ri);
        return li <= Wi || Gi <= mi ? ui : {
          left: Wi,
          top: mi,
          width: li - Wi,
          height: Gi - mi
        }
      }
    }
    const fi = ii => {
      let {
        placer: ui,
        className: Ui
      } = ii;
      const ei = (0, ri.useCallback)((ii => {
        ui.setElement(ii)
      }), [ui]);
      return (0, ni.jsx)("div", {
        ref: ei,
        className: ji()("PadReticle", Ui),
        "aria-hidden": !0
      })
    };
    var Ni = Ui(13124);
    const yi = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Ki = new class {
      constructor() {
        this.state = yi, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ii) {
        if (ui = this.state, Ui = ii, (ui.visible || Ui.visible) && (ui.visible !== Ui.visible || ui.x !== Ui.x || ui.y !== Ui.y || ui.pressed !== Ui.pressed)) {
          var ui, Ui;
          this.state = ii;
          for (const ui of this.listeners) ui(ii)
        }
      }
      hide() {
        this.set(yi)
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
    };
    var ci = Ui(13137);
    const oi = (ii, ui) => {
        let {
          kind: Ui,
          holding: ei,
          hasPress: Ri,
          hasBack: Wi,
          slotHasItem: mi
        } = ui;
        switch (ii) {
          case "primary":
            return "slot" === Ui ? "slotPrimary" : "recipe" === Ui || "button" === Ui ? Ri ? "pressPrimary" : "click" : "textField" === Ui ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Ui ? "slotSecondary" : "button" !== Ui && "recipe" !== Ui || !Ri ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Ui && mi ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Ui && mi && !ei ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return ei ? "cancel" : Wi ? "pressBack" : "close"
        }
      },
      Fi = ii => {
        const ui = [];
        if (ii.hotbarPicking) return ui.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), ui.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), ui;
        if (ii.holding) "slot" === ii.kind ? (ui.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), ui.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ii.kind && ui.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), ui.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), ui.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ii.openButtonCloses && ui.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Ui;
          "slot" === ii.kind && ii.slotHasItem ? (ui.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), ui.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), ui.push({
            actions: ["inventoryQuickMove"],
            labelKey: ii.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), ui.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), ui.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ii.kind && "recipe" !== ii.kind || !ii.pressHints ? "button" === ii.kind || "recipe" === ii.kind ? ui.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ii.kind && ui.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ii.pressHints.primary && ui.push({
            actions: ["inventoryPrimary"],
            labelKey: ii.pressHints.primary
          }), ii.pressHints.secondary && ui.push({
            actions: ["inventorySecondary"],
            labelKey: ii.pressHints.secondary
          }));
          const ei = null === (Ui = ii.pressHints) || void 0 === Ui ? void 0 : Ui.back;
          ei && ui.push({
            actions: ["inventoryClose"],
            labelKey: ei
          });
          const Ri = [];
          ii.openButtonCloses && Ri.push("inventory"), ei || Ri.push("inventoryClose"), Ri.length > 0 && ui.push({
            actions: Ri,
            labelKey: "inventoryClose"
          })
        }
        return ui.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ii.hasCategories ? ui.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ii.hasList && ui.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), ui
      };
    var xi = Ui(13141),
      ai = Ui(3182);
    class Ai {
      constructor(ii) {
        this.probes = ii, this.byContainer = new Map, this.byParent = new Map
      }
      find(ii, ui) {
        const Ui = (0, gi.i)(ii, "y", ui);
        if (!Ui) return null;
        let ei = this.byContainer.get(Ui);
        return ei || (this.probes.push({
          element: Ui,
          rect: wi(Ui.getBoundingClientRect())
        }), ei = {
          container: Ui,
          box: (0, gi.m)(Ui),
          group: Ji(Ui)
        }, this.byContainer.set(Ui, ei)), ei
      }
      findForParent(ii, ui) {
        let Ui = this.byParent.get(ii);
        return void 0 === Ui && (Ui = this.find(ii, ui), this.byParent.set(ii, Ui)), Ui
      }
    }
    const Mi = new WeakMap;
    let bi = 0;
    const Ji = ii => {
        let ui = Mi.get(ii);
        return ui || (ui = "el:" + bi++, Mi.set(ii, ui)), ui
      },
      wi = ii => ({
        left: ii.left,
        top: ii.top,
        width: ii.width,
        height: ii.height
      }),
      Bi = ii => ii.width > 0 && ii.height > 0,
      Li = (ii, ui) => Bi(ii) && ii.left + ii.width > 0 && ii.top + ii.height > 0 && ii.left < ui.width && ii.top < ui.height,
      Ci = (ii, ui, Ui) => {
        const ei = ii.top + ii.height / 2;
        return Li(ii, ui) && (!Ui || ei >= Ui.top && ei <= Ui.bottom)
      },
      iu = ii => ({
        x: ii.left + ii.width / 2,
        y: ii.top + ii.height / 2
      }),
      uu = (ii, ui, Ui) => ii < 0 ? Ui >= 0 ? 0 : ui - 1 : ((ii + Ui) % ui + ui) % ui,
      Uu = ii => "Left" === ii || "Right" === ii,
      eu = (ii, ui, Ui) => {
        const ei = Uu(Ui),
          Ri = ei ? ii.top : ii.left,
          Wi = ei ? ii.height : ii.width,
          mi = ei ? ui.top : ui.left,
          li = ei ? ui.height : ui.width,
          Gi = Math.max(0, Math.max(mi - (Ri + Wi), Ri - (mi + li)));
        return Wi > 1.5 * li ? {
          gap: Gi,
          offset: Math.max(0, mi - Ri) + .1 * Math.max(0, Ri - mi)
        } : {
          gap: Gi,
          offset: Math.abs(mi + li / 2 - (Ri + Wi / 2))
        }
      },
      Ru = (ii, ui, Ui) => {
        const ei = ((ii, ui, Ui) => {
          const ei = iu(ii),
            Ri = iu(ui),
            Wi = Uu(Ui) ? Math.min(ii.width, ui.width) / 4 : Math.min(ii.height, ui.height) / 4;
          switch (Ui) {
            case "Right":
              return Ri.x - ei.x >= Wi ? Math.max(0, ui.left - (ii.left + ii.width)) : null;
            case "Left":
              return ei.x - Ri.x >= Wi ? Math.max(0, ii.left - (ui.left + ui.width)) : null;
            case "Down":
              return Ri.y - ei.y >= Wi ? Math.max(0, ui.top - (ii.top + ii.height)) : null;
            case "Up":
              return ei.y - Ri.y >= Wi ? Math.max(0, ii.top - (ui.top + ui.height)) : null
          }
        })(ii, ui, Ui);
        if (null === ei) return null;
        const Ri = eu(ii, ui, Ui);
        return ei + 3 * Ri.gap + .5 * Ri.offset
      },
      Wu = (ii, ui) => ui.visible || null !== ui.scrollGroup && ui.scrollGroup === ii.scrollGroup,
      mu = (ii, ui, Ui, ei) => {
        let Ri = null,
          Wi = 1 / 0;
        for (const mi of ui) {
          if (mi.key === ii.key || !Wu(ii, mi) || !ei(mi)) continue;
          const ui = Ru(ii.rect, mi.rect, Ui);
          null !== ui && ui < Wi && (Ri = mi, Wi = ui)
        }
        return Ri
      },
      lu = (ii, ui, Ui) => {
        const ei = mu(ii, ui, Ui, (() => !0));
        if (!ei || Uu(Ui) || null === ii.scrollGroup || ei.scrollGroup === ii.scrollGroup) return ei;
        const Ri = mu(ii, ui, Ui, (ui => 0 === eu(ii.rect, ui.rect, Ui).gap));
        return null !== Ri && void 0 !== Ri ? Ri : ei
      },
      Gu = (ii, ui, Ui) => {
        let ei = null,
          Ri = 1 / 0;
        for (const Wi of ui) {
          if (!Wi.visible || Ui && !Ui(Wi)) continue;
          const ui = iu(Wi.rect),
            mi = Math.hypot(ui.x - ii.x, ui.y - ii.y);
          mi < Ri && (ei = Wi, Ri = mi)
        }
        return ei
      },
      Iu = ii => {
        const {
          rect: ui,
          clip: Ui
        } = ii;
        if (!Ui) return ui;
        const ei = Math.max(ui.left, Ui.left),
          Ri = Math.max(ui.top, Ui.top);
        return {
          left: ei,
          top: Ri,
          width: Math.min(ui.left + ui.width, Ui.left + Ui.width) - ei,
          height: Math.min(ui.top + ui.height, Ui.top + Ui.height) - Ri
        }
      },
      vu = (ii, ui) => ui.x >= ii.left && ui.x < ii.left + ii.width && ui.y >= ii.top && ui.y < ii.top + ii.height,
      Su = (ii, ui) => {
        let Ui = null,
          ei = 1 / 0;
        for (const Ri of ui) {
          const ui = Iu(Ri);
          (Ri.visible || Ri.clip) && vu(ui, ii) && (ui.width * ui.height < ei && (Ui = Ri, ei = ui.width * ui.height))
        }
        return Ui
      },
      Pu = ii => {
        let ui = null;
        for (const Ui of ii) {
          if (!Ui.visible) continue;
          if (!ui) {
            ui = Ui;
            continue
          }
          const ii = Math.min(ui.rect.height, Ui.rect.height) / 2,
            ei = Ui.rect.top - ui.rect.top;
          (ei < -ii || Math.abs(ei) <= ii && Ui.rect.left < ui.rect.left) && (ui = Ui)
        }
        return ui
      },
      Du = (ii, ui, Ui, ei, Ri) => {
        const Wi = Ri % ui,
          mi = Math.floor(Ri / ui);
        return {
          left: ii.left + Wi * Ui,
          top: ii.top + mi * ei,
          width: ii.width,
          height: ii.height
        }
      },
      Zu = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Xu = ".LazyLoadedItemWrapper",
      Qu = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      zu = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Yu = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      du = ii => ii.hasAttribute("data-inven-idx") ? "slot" : ii.hasAttribute("data-recipe-key") ? "recipe" : ii.hasAttribute("data-craft-ingredient") || (0, ai.p)(ii) ? "info" : (0, Ni.L)(ii) ? "textField" : "button",
      su = (ii, ui) => "slot" === ui ? Number(ii.getAttribute("data-inven-idx")) : null,
      Ou = ii => ii.matches(Xu) ? ii.querySelector(Qu) : ii,
      tu = ii => {
        var ui, Ui;
        return {
          element: ii,
          recipe: null !== (ui = ii && (null === (Ui = Ou(ii)) || void 0 === Ui ? void 0 : Ui.getAttribute("data-recipe-key"))) && void 0 !== ui ? ui : null
        }
      },
      Tu = ii => {
        const ui = Ou(ii);
        if (!ui) return {
          kind: "pending",
          idx: null
        };
        const Ui = du(ui);
        return {
          kind: Ui,
          idx: su(ui, Ui)
        }
      },
      qu = ii => {
        const ui = [];
        for (const [Ui, ei] of zu) {
          ii.matches(ei) && ui.push([Ui, ii]);
          for (const Ri of ii.querySelectorAll(ei)) ui.push([Ui, Ri])
        }
        return ui
      },
      hu = (ii, ui) => {
        for (const [Ui, ei] of ii)
          if (ei.contains(ui)) return Ui;
        return "other"
      },
      gu = (ii, ui, Ui, ei, Ri, Wi, mi, li) => {
        var Gi;
        const Ii = ii.children,
          vi = wi(Ii[0].getBoundingClientRect()),
          Si = [{
            element: Ii[0],
            rect: vi
          }];
        if (Wi.push(Si[0]), 0 === vi.width || 0 === vi.height) return;
        let Pi = 1;
        for (; Pi < Ii.length && Math.abs(Ii[Pi].getBoundingClientRect().top - vi.top) < 1;) Pi++;
        const Di = ii => {
            const ui = {
              element: Ii[ii],
              rect: wi(Ii[ii].getBoundingClientRect())
            };
            return Wi.push(ui), Si.push(ui), ui.rect
          },
          Zi = Pi > 1 ? Di(1).left - vi.left : vi.width,
          Xi = Ii.length > Pi ? Di(Pi).top - vi.top : vi.height,
          Qi = mi.find(ii, ui);
        let zi = null;
        if (Qi) {
          var Yi;
          const {
            container: ii,
            box: ui
          } = Qi;
          zi = null !== (Yi = li.get(ii)) && void 0 !== Yi ? Yi : null, zi || (zi = {
            top: ii.scrollTop,
            left: ii.scrollLeft,
            box: ui,
            viewport: ei,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, li.set(ii, zi)), zi.probes.push(...Si)
        }
        const di = Ri.length;
        for (let Ti = 0; Ti < Ii.length; Ti++) {
          var si, Oi, ti;
          const ii = Ii[Ti],
            ui = Du(vi, Pi, Zi, Xi, Ti),
            Wi = ii.firstElementChild ? ii.querySelector(Qu) : null,
            mi = Wi ? du(Wi) : "pending";
          Ri.push({
            key: Ji(ii),
            rect: ui,
            panel: Ui,
            scrollGroup: null !== (si = null === Qi || void 0 === Qi ? void 0 : Qi.group) && void 0 !== si ? si : null,
            visible: Ci(ui, ei, null === Qi || void 0 === Qi ? void 0 : Qi.box),
            clip: null !== (Oi = null === Qi || void 0 === Qi ? void 0 : Qi.box) && void 0 !== Oi ? Oi : null,
            element: ii,
            kind: mi,
            idx: Wi ? su(Wi, mi) : null,
            scrollContainer: null !== (ti = null === Qi || void 0 === Qi ? void 0 : Qi.container) && void 0 !== ti ? ti : null
          })
        }
        null === (Gi = zi) || void 0 === Gi || Gi.targets.push(...Ri.slice(di))
      },
      ru = ii => ii instanceof Element && null !== ii.closest(Xu),
      ku = ii => null !== ii.scrollContainer && ru(ii.element);
    class ju {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ii, ui, Ui, ei) {
        this.latched = {
          source: ii,
          focusKey: ui,
          sinceMs: Ui,
          hold: {
            id: ++this.presses,
            holdMs: ei
          }
        }
      }
      update(ii, ui, Ui) {
        const ei = this.latched;
        return ei ? ii && ui === ei.focusKey ? Ui - ei.sinceMs < ei.hold.holdMs ? null : (this.latched = null, ei.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ii, ui;
        return null !== (ii = null === (ui = this.latched) || void 0 === ui ? void 0 : ui.hold) && void 0 !== ii ? ii : null
      }
      reset() {
        this.latched = null
      }
    }
    var nu = Ui(13150);
    const Vu = {
        kind: "none"
      },
      Hu = ii => ({
        x: ii.clientX,
        y: ii.clientY
      }),
      Eu = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class fu {
      constructor() {
        this.hovered = Vu, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ii, ui, Ui, ei, Ri) {
        const Wi = null !== ui ? {
            kind: "slot",
            idx: ui
          } : Ui ? {
            kind: "element",
            element: Ui
          } : Vu,
          mi = `${Ri}|${Math.round(ei.clientX)},${Math.round(ei.clientY)}`,
          li = (Gi = this.hovered, Ii = Wi, "slot" === Gi.kind && "slot" === Ii.kind ? Gi.idx === Ii.idx : "element" === Gi.kind && "element" === Ii.kind ? Gi.element === Ii.element : Gi.kind === Ii.kind);
        var Gi, Ii;
        if (li && mi === this.signature) return;
        const vi = !li || Ri !== this.holding || "" === this.signature;
        this.signature = mi, this.holding = Ri, this.lastPoint = ei;
        const Si = this.hovered;
        if (this.hovered = Wi, "slot" === Wi.kind) return this.leaveElement(Si, null, ei), void(vi ? ii.hover(Wi.idx, ei) : ii.moveTo(ei));
        if (li) return void("element" === Wi.kind ? (0, Ni.p)(Wi.element, Wi.element, Hu(ei)) : ii.hover(null, ei));
        ii.hover(null, ei);
        const Pi = "element" === Wi.kind ? Wi.element : null;
        "element" === Si.kind ? (0, Ni.p)(Si.element, Pi, Hu(ei)) : Pi && (0, Ni.p)(null, Pi, Hu(ei))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ii) {
        const ui = this.hovered;
        this.hovered = Vu, this.signature = "", "none" !== ui.kind && (this.leaveElement(ui, null, this.lastPoint), ii && "slot" === ui.kind && ii.hover(null, this.lastPoint))
      }
      leaveElement(ii, ui, Ui) {
        "element" === ii.kind && (0, Ni.p)(ii.element, ui, Hu(Ui))
      }
    }
    class Nu {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ii, ui) {
        Ti(ii) && (this.lastTiltedMs = ui)
      }
      allowsClick(ii) {
        return ii - this.lastTiltedMs > 150
      }
    }
    class yu {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ii) {
        return 0 !== (0, Zi.q)(ii, .2).y
      }
      step(ii, ui, Ui) {
        ii !== this.container && (this.container = ii, this.remainder = 0);
        const ei = qi(ui, Ui).y;
        if (0 === ei) return this.remainder = 0, !1;
        const Ri = this.remainder + ei,
          Wi = Math.trunc(Ri);
        if (this.remainder = Ri - Wi, 0 === Wi) return !1;
        const mi = ii.scrollTop;
        return ii.scrollTop = mi + Wi, ii.scrollTop !== mi
      }
      current() {
        var ii;
        return null !== (ii = this.container) && void 0 !== ii && ii.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Ku = Ui(13152);
    const cu = "[data-pad-inventory-default]",
      ou = ".HotBarGameItemsContainer .InvenItem.Selected",
      Fu = {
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
      xu = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      au = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Au = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Mu = [...au, ...Au],
      bu = () => {
        return ii = (0, vi.j)("inventory"), !Mu.map(vi.j).includes(ii) && !(0, Zi.N)(ii);
        var ii
      },
      Ju = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      wu = (ii, ui) => {
        const Ui = !(null === ui || void 0 === ui || !ui.isHolding());
        return function(ii, ui) {
          const Ui = ii.find((ii => ii.visible && ui(ii)));
          if (Ui) return Ui;
          for (var ei = arguments.length, Ri = new Array(ei > 2 ? ei - 2 : 0), Wi = 2; Wi < ei; Wi++) Ri[Wi - 2] = arguments[Wi];
          for (const mi of Ri) {
            const ui = Pu(ii.filter(mi));
            if (ui) return ui
          }
          return Pu(ii)
        }(ii, (ii => {
          const {
            element: ui
          } = ii;
          return ui.matches(cu) || null !== ui.querySelector(cu) || ui.matches(ou)
        }), (ii => "slot" === ii.kind ? Ui || null !== ii.idx && !(null === ui || void 0 === ui || !ui.hasItemAt(ii.idx)) : "recipe" === ii.kind || "pending" === ii.kind), (ii => "slot" === ii.kind || "button" === ii.kind))
      };
    class Bu {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ii => {
          ii.some((ii => !ru(ii.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ii => {
          this.scrolled(ii.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ii = [],
              ui = [];
            let Ui = !1;
            const ei = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Ri = new Map,
              Wi = new Ai(ui);
            for (const Si of document.querySelectorAll(Zu)) {
              const vi = qu(Si);
              Ui ||= null !== Si.querySelector(".CreativeCategoryTab");
              for (const Ui of Si.querySelectorAll(`${Xu}:first-child`)) {
                const mi = Ui.parentElement;
                gu(mi, Si, hu(vi, mi), ei, ii, ui, Wi, Ri)
              }
              for (const Ui of Si.querySelectorAll(Qu)) {
                var mi, li, Gi, Ii;
                if (Ui.closest(Xu) || Ui.closest("[data-pad-ignore]")) continue;
                const Pi = null === (mi = Ui.parentElement) || void 0 === mi ? void 0 : mi.closest(Qu);
                if (Pi && Si.contains(Pi)) continue;
                const Di = du(Ui),
                  Zi = su(Ui, Di);
                if (-1 === Zi) continue;
                const Xi = wi(Ui.getBoundingClientRect());
                ui.push({
                  element: Ui,
                  rect: Xi
                });
                const Qi = Wi.findForParent(Ui.parentElement, Si),
                  zi = Qi && !Ri.has(Qi.container) ? Qi : null;
                (zi ? Bi(Xi) : Li(Xi, ei)) && ii.push({
                  key: Ji(Ui),
                  rect: Xi,
                  panel: hu(vi, Ui),
                  scrollGroup: null !== (li = null === zi || void 0 === zi ? void 0 : zi.group) && void 0 !== li ? li : null,
                  visible: Ci(Xi, ei, null === zi || void 0 === zi ? void 0 : zi.box),
                  clip: null !== (Gi = null === zi || void 0 === zi ? void 0 : zi.box) && void 0 !== Gi ? Gi : null,
                  element: Ui,
                  kind: Di,
                  idx: Zi,
                  scrollContainer: null !== (Ii = null === zi || void 0 === zi ? void 0 : zi.container) && void 0 !== Ii ? Ii : null
                })
              }
            }
            for (const [Si, Pi] of Ri) Pi.holdsOthers = ui.some((ii => ii.element !== Si && Si.contains(ii.element) && !ii.element.closest(Xu)));
            const vi = new Map;
            for (const Si of ii) vi.set(Si.element, Si);
            return {
              targets: ii,
              byElement: vi,
              hasCategories: Ui,
              probes: ui,
              scrollers: Ri
            }
          })(), this.observer.disconnect();
          for (const ii of document.querySelectorAll(Zu)) this.observer.observe(ii, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ii) {
        !this.set || ii instanceof Element && ((ii, ui) => {
          const Ui = ii.scrollers.get(ui);
          if (!Ui || Ui.holdsOthers || ui.scrollLeft !== Ui.left) return !1;
          const ei = ui.scrollTop - Ui.top;
          if (0 === ei) return !0;
          Ui.top = ui.scrollTop;
          for (const Ri of Ui.probes) Ri.rect.top -= ei;
          for (const Ri of Ui.targets) Ri.rect.top -= ei, Ri.visible = Ci(Ri.rect, Ui.viewport, Ui.box);
          return !0
        })(this.set, ii) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ii => {
          return ui = ii.rect, Ui = ii.element.getBoundingClientRect(), !(ui.left === Ui.left && ui.top === Ui.top && ui.width === Ui.width && ui.height === Ui.height);
          var ui, Ui
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const pu = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Zi.I.map((ii => [ii, (0, Xi.d)(Zi.J)]))), this.stickRepeat = new Zi.e((0, Xi.d)(Zi.nb)), this.pageUpTimer = (0, Xi.d)(Zi.hb), this.pageDownTimer = (0, Xi.d)(Zi.hb), this.stickGate = new Oi, this.pointer = null, this.activePress = null, this.dropLatch = new ju, this.scroller = new yu, this.scrollStickClick = new Nu, this.hover = new fu, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Ei, this.targets = new Bu, this.hasCategories = !1, this.wasShowing = !1, this.state = nu.c, this.isActive = () => (0, xi.e)(), this.isShowing = () => "inventory" === Si.e.getActiveConsumerName() && (0, Di.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, xi.c)()), (0, xi.e)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ii;
            this.reopenSlotIdx = null !== (ii = this.focused ? Tu(this.focused).idx : null) && void 0 !== ii ? ii : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, xi.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ii => {
            (0, li.unstable_batchedUpdates)((() => {
              this.frame(ii)
            }))
          }, this.shouldBlockRealPointer = ii => ii.isTrusted && !(0, zi.n)(ii) && this.isShowing(), this.noteRealPointer = ii => {
            ii instanceof MouseEvent && ii.isTrusted && !(0, zi.n)(ii) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ii.clientX, this.lastRealPointer.y = ii.clientY)
          }, this.wakePressActs = ii => {
            var ui;
            return ii === (0, vi.j)("inventoryClose") ? !(null !== (ui = (0, xi.c)()) && void 0 !== ui && ui.isHolding()) : !(ii !== (0, vi.j)("inventory") || !bu()) || ((0, Zi.N)(ii) ? this.isNavButton(ii) : Au.some((ui => (0, vi.j)(ui) === ii)))
          }
        }
        frame(ii) {
          var ui, Ui, ei, Ri, Wi;
          const mi = (0, xi.c)();
          if (!(0, Di.l)()) return void(this.wasShowing && (this.endInteraction(mi), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ii.wokeDevice && this.focusWakePointer(!(null === mi || void 0 === mi || !mi.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Pi.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const li = performance.now();
          this.handleNavigation(ii, li), this.handlePanels(ii), this.handlePaging(ii, li), this.handleScroll(ii), this.handleButtons(ii, li, mi), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Gi = this.ensureFocus(),
            Ii = this.focusContext(mi);
          this.ring.show(Gi);
          const Si = "slot" === Ii.kind ? Ii.idx : null,
            Zi = null !== (ui = null === (Ui = Ii.actionElement) || void 0 === Ui ? void 0 : Ui.querySelector(".DoCraftItem")) && void 0 !== ui ? ui : Ii.actionElement;
          this.pointer ? (this.hover.sync(mi, Si, Zi, ((ii, ui) => {
            const Ui = ui ? Eu() : 0;
            return {
              clientX: ii.x - Ui,
              clientY: ii.y - Ui
            }
          })(this.pointer, Ii.holding), Ii.holding), Ki.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ii.isHeld((0, vi.j)("inventoryPrimary"))
          })) : Gi && this.focused && this.hover.sync(mi, Si, Zi, ((ii, ui) => {
            if (!ui) return {
              clientX: ii.left + ii.width - 10,
              clientY: ii.top + ii.height / 2 - 10
            };
            const Ui = Eu();
            return {
              clientX: ii.left + ii.width / 2 - Ui,
              clientY: ii.top + ii.height / 2 - Ui
            }
          })(Gi, Ii.holding), Ii.holding), this.publishState({
            showing: !0,
            kind: Ii.kind,
            holding: Ii.holding,
            slotHasItem: Ii.slotHasItem,
            pressHints: null !== (ei = null === (Ri = Ii.press) || void 0 === Ri ? void 0 : Ri.hints) && void 0 !== ei ? ei : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && ku(this.focusTarget),
            openButtonCloses: bu(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Ii.kind && !(null === (Wi = Ii.actionElement) || void 0 === Wi || !Wi.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ii) {
          var ui;
          const Ui = (0, Di.d)();
          if (!Ui) return;
          this.targets.revalidate();
          const ei = this.getTargets().targets;
          this.setFocus(null !== (ui = Su(Ui, ei)) && void 0 !== ui ? ui : ii ? Gu(Ui, ei, (ii => {
            let {
              rect: ui
            } = ii;
            const ei = Math.max(ui.left - Ui.x, 0, Ui.x - (ui.left + ui.width)),
              Ri = Math.max(ui.top - Ui.y, 0, Ui.y - (ui.top + ui.height));
            return Math.hypot(ei, Ri) <= Math.min(ui.width, ui.height) / 2
          })) : null, !1), "cursor" === (0, Pi.i)().inventoryNavigation && (this.pointer = {
            x: Ui.x,
            y: Ui.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ii = this.lastRealPointer;
          if (!ii || "keyboardMouse" !== Gi.c.get("activeInputDevice")) return;
          const ui = document.elementFromPoint(ii.x, ii.y);
          ui && (0, Ni.p)(null, ui, ii)
        }
        endInteraction(ii) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const ui of this.dpadTimers.values()) ui.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ii), this.ring.hide(), this.releasePointer(), this.publishState(nu.c)
        }
        getTargets() {
          const ii = this.targets.get();
          return this.hasCategories = ii.hasCategories, ii
        }
        currentTarget() {
          var ii;
          return this.focused && null !== (ii = this.getTargets().byElement.get(this.focused)) && void 0 !== ii ? ii : null
        }
        readFocusRect() {
          const ii = this.focused;
          if (null === ii || void 0 === ii || !ii.isConnected || !ii.closest(Zu)) return null;
          const ui = ii.getBoundingClientRect();
          return ui.width > 0 && ui.height > 0 ? {
            left: ui.left,
            top: ui.top,
            width: ui.width,
            height: ui.height
          } : null
        }
        ensureFocus() {
          const ii = this.readFocusRect();
          if (ii || this.pointer) return ii;
          const {
            targets: ui,
            byElement: Ui
          } = this.getTargets();
          let ei = null,
            Ri = !1;
          if (this.lastRect) ei = Gu(iu(this.lastRect), ui);
          else {
            var Wi, mi;
            const ii = ((ii, ui) => {
                const Ui = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Ui ? wu(ii.filter((ii => Ui.contains(ii.element))), ui) : null
              })(ui, (0, xi.c)()),
              li = ui.find((ii => null !== ii.idx && ii.idx === this.reopenSlotIdx)),
              Gi = document.querySelector(ou);
            Ri = null !== ii || void 0 !== li, ei = null !== (Wi = null !== (mi = null !== ii && void 0 !== ii ? ii : li) && void 0 !== mi ? mi : Gi && Ui.get(Gi)) && void 0 !== Wi ? Wi : Pu(ui)
          }
          return this.setFocus(ei, Ri), this.lastRect
        }
        setFocus(ii) {
          let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ii && (this.focused = ii.element, this.focusTarget = ii, this.panelMemory.set(ii.panel, ii.element), ui && ii.scrollContainer && ((ii, ui) => {
            const Ui = ii.getBoundingClientRect(),
              ei = (0, gi.m)(ui),
              Ri = ui.scrollTop;
            return Ui.top < ei.top ? ui.scrollTop -= ei.top - Ui.top : Ui.bottom > ei.bottom && (ui.scrollTop += Ui.bottom - ei.bottom), ui.scrollTop !== Ri
          })(ii.element, ii.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Pi.i)().inventoryNavigation) {
              if (this.lastRect) {
                const ii = iu(this.lastRect);
                this.pointer = {
                  x: ii.x,
                  y: ii.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ii = this.lastRect ? iu(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ii.x,
            y: ii.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Ki.hide()
        }
        hoverAtPointer() {
          var ii;
          const ui = Su(this.pointer, this.getTargets().targets);
          this.focusTarget = ui, (null === ui || void 0 === ui ? void 0 : ui.element) !== this.focused && (this.focused = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.element) && void 0 !== ii ? ii : null, ui && (this.panelMemory.set(ui.panel, ui.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ii, ui) {
          const Ui = this.focusTarget,
            ei = Ui && (0, Pi.i)().cursorMagnetism ? iu(Iu(Ui)) : null;
          this.pointer = ti(this.pointer, {
            stick: ii.leftStick,
            moveDeadzone: (0, Pi.i)().moveDeadzone,
            dpad: ui,
            dtMs: ii.dtMs,
            cursorSpeedPercent: (0, Pi.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: ei
            }
          })
        }
        move(ii) {
          this.targets.revalidate();
          const ui = this.currentTarget();
          ui && this.setFocus(lu(ui, this.getTargets().targets, ii))
        }
        step(ii) {
          const ui = this.pointer;
          if (ui && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ii, ui, Ui) => {
            var ei;
            const Ri = {
              key: "",
              rect: {
                left: ii.x,
                top: ii.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (ei = lu(Ri, ui, Ui)) && void 0 !== ei ? ei : Gu(ii, ui)
          })(ui, this.getTargets().targets, ii));
          this.move(ii)
        }
        isNavButton(ii) {
          return !au.some((ui => (0, vi.j)(ui) === ii)) && !(ii === (0, vi.j)("inventory") && bu())
        }
        handleNavigation(ii, ui) {
          const Ui = (0, Pi.i)().inventoryNavigation,
            ei = {
              x: 0,
              y: 0
            };
          let Ri = null;
          for (const Gi of Zi.I) {
            const Wi = this.isNavButton(Gi) && ii.isHeld(Gi);
            Wi && (ei.x += Fu[Gi].x, ei.y += Fu[Gi].y), this.dpadTimers.get(Gi).update(Wi, ui) && "cursor" !== Ui && (Ri ??= Gi)
          }
          const Wi = this.stickGate.update(ii.leftStick, (0, Pi.i)().moveDeadzone);
          if (Ri && (this.step(Ri), this.stickGate.lock()), "slot" !== Ui) {
            const ui = ((ii, ui, Ui, ei) => "hybrid" !== ii ? "cursor" === ii : !ei && (ui || Ui))(Ui, null !== this.pointer, Wi, null !== Ri);
            return ui && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ii, "cursor" === Ui ? ei : {
              x: 0,
              y: 0
            }))
          }
          const mi = (0, Zi.q)(ii.leftStick, (0, Pi.i)().moveDeadzone),
            li = this.stickRepeat.update(Wi ? (0, Zi.ob)(mi) : null, ui);
          li && this.move(li)
        }
        applyCategoryPlace() {
          const ii = this.placeAfterCategory;
          if (!ii) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const ui = Gu(iu(ii.rect), this.getTargets().targets, (ui => ui.scrollGroup === ii.scrollGroup));
          this.setFocus(ui, !1)
        }
        applyFocusRequest() {
          const ii = (0, xi.p)();
          ii && (this.targets.invalidate(), this.setFocus((0, xi.b)(this.getTargets().targets, ii)))
        }
        handlePanels(ii) {
          var ui, Ui, ei;
          const Ri = ii.wasPressed((0, vi.j)("inventoryPanelPrevious")),
            Wi = ii.wasPressed((0, vi.j)("inventoryPanelNext"));
          if (!Ri && !Wi) return;
          const {
            targets: mi
          } = this.getTargets(), li = (Gi = ((ii, ui) => {
            const Ui = [];
            for (const Ri of ii) Ri.visible && !Ui.includes(Ri.panel) && Ui.push(Ri.panel);
            const ei = ii => {
              const ei = ui.indexOf(ii);
              return -1 === ei ? ui.length + Ui.indexOf(ii) : ei
            };
            return Ui.sort(((ii, ui) => ei(ii) - ei(ui)))
          })(mi, Yu), Ii = null !== (ui = null === (Ui = this.focusTarget) || void 0 === Ui ? void 0 : Ui.panel) && void 0 !== ui ? ui : null, Si = Wi ? 1 : -1, 0 === Gi.length ? null : Gi[uu(null === Ii ? -1 : Gi.indexOf(Ii), Gi.length, Si)]);
          var Gi, Ii, Si;
          if (null === li) return;
          const Pi = this.panelMemory.get(li),
            Di = mi.filter((ii => ii.panel === li)),
            Zi = null !== (ei = Di.find((ii => ii.element === Pi && ii.visible))) && void 0 !== ei ? ei : wu(Di, (0, xi.c)());
          this.setFocus(Zi)
        }
        handlePaging(ii, ui) {
          const Ui = (0, vi.j)("menuPageUp"),
            ei = (0, vi.j)("menuPageDown"),
            Ri = this.pageUpTimer.update(ii.isHeld(Ui), ui),
            Wi = this.pageDownTimer.update(ii.isHeld(ei), ui);
          if (!Ri && !Wi) return;
          const mi = Wi ? 1 : -1;
          if (!ii.wasPressed(Wi ? ei : Ui) && this.hasCategories) return;
          if ((ii => {
              const ui = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === ui.length) return !1;
              const Ui = ui.findIndex((ii => ii.classList.contains("Selected"))),
                ei = ui[uu(Ui, ui.length, ii)];
              return (0, Ni.m)(ei, (0, Ni.A)(ei)), !0
            })(mi)) {
            var li, Gi;
            this.targets.invalidate();
            const ii = null !== (li = null === (Gi = this.focusTarget) || void 0 === Gi ? void 0 : Gi.scrollGroup) && void 0 !== li ? li : null,
              ui = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ii && ui && !this.pointer ? {
              rect: ui,
              scrollGroup: ii
            } : null)
          }
          const {
            targets: Ii
          } = this.getTargets(), Si = this.currentTarget(), Pi = Si && ku(Si) ? Si : Ii.find((ii => ku(ii) && ii.visible));
          if (!Pi) return;
          const Di = ((ii, ui, Ui, ei) => {
            if (null === ii.scrollGroup) return null;
            const Ri = iu(ii.rect),
              Wi = Ri.x,
              mi = Ri.y + ("Down" === Ui ? ei : -ei);
            let li = null,
              Gi = 1 / 0;
            for (const Ii of ui) {
              if (Ii.scrollGroup !== ii.scrollGroup || Ii.key === ii.key) continue;
              const ui = iu(Ii.rect);
              if ("Down" === Ui ? ui.y <= Ri.y : ui.y >= Ri.y) continue;
              const ei = Math.hypot(ui.x - Wi, ui.y - mi);
              ei < Gi && (li = Ii, Gi = ei)
            }
            return li
          })(Pi, Ii, mi > 0 ? "Down" : "Up", Pi.scrollContainer.clientHeight);
          this.setFocus(null !== Di && void 0 !== Di ? Di : Pi)
        }
        handleScroll(ii) {
          var ui, Ui, ei, Ri, Wi, mi;
          if (!this.scroller.isScrolling(ii.rightStick)) return void this.scroller.reset();
          const {
            targets: li
          } = this.getTargets(), Gi = this.pointer, Ii = !Gi && this.focusTarget && ku(this.focusTarget) ? this.focusTarget.scrollContainer : null, vi = Gi && (null === (ui = li.find((ii => ii.clip && vu(ii.clip, Gi)))) || void 0 === ui ? void 0 : ui.scrollContainer), Si = null !== (Ui = null !== (ei = null !== (Ri = this.scroller.current()) && void 0 !== Ri ? Ri : vi) && void 0 !== ei ? ei : Ii) && void 0 !== Ui ? Ui : null === (Wi = li.find(ku)) || void 0 === Wi ? void 0 : Wi.scrollContainer;
          if (!Si || !this.scroller.step(Si, ii.rightStick, ii.dtMs)) return;
          this.targets.scrolled(Si);
          const Pi = Gi || (null === (mi = this.focusTarget) || void 0 === mi ? void 0 : mi.scrollContainer) !== Si ? null : this.readFocusRect();
          if (!Pi) return;
          const Di = (0, gi.m)(Si),
            Zi = iu(Pi);
          if (Zi.y < Di.top || Zi.y > Di.bottom) {
            const ii = this.focusTarget.scrollGroup,
              ui = Gu(Zi, this.getTargets().targets, (ui => ui.scrollGroup === ii));
            this.setFocus(ui, !1)
          }
        }
        focusContext(ii) {
          const {
            kind: ui,
            idx: Ui
          } = this.focused ? Tu(this.focused) : {
            kind: null,
            idx: null
          }, ei = this.focused ? Ou(this.focused) : null, Ri = ei ? (0, Ku.b)(ei) : null;
          return {
            kind: ui,
            idx: Ui,
            actionElement: ei,
            press: Ri,
            hasPress: null !== Ri,
            hasBack: !(null === Ri || void 0 === Ri || !Ri.back),
            holding: ii.isHolding(),
            slotHasItem: null !== Ui && ii.hasItemAt(Ui)
          }
        }
        handleButtons(ii, ui, Ui) {
          var ei, Ri;
          if (!this.activePress || ii.isHeld(this.activePress.button) && (ei = this.activePress.target, Ri = this.focused, null !== ei.recipe ? tu(Ri).recipe === ei.recipe : Ri === ei.element) || this.releasePress(), this.scrollStickClick.update(ii.rightStick, ui), !this.handleHotbarPick(ii, Ui)) {
            for (const [ei, Ri] of xu) {
              const Wi = (0, vi.j)(Ri);
              if (!ii.wasPressed(Wi) || "openButton" === ei && !bu()) continue;
              if ("RS" === Wi && !this.scrollStickClick.allowsClick(ui)) continue;
              const mi = this.focusContext(Ui),
                li = oi(ei, mi);
              li && this.runIntent(li, mi, Wi, Ui)
            }
            this.handleDrop(ii, ui, Ui)
          }
        }
        handleHotbarPick(ii, ui) {
          const Ui = this.hotbarPick;
          if (!Ui) return !1;
          const ei = ii.wasPressed((0, vi.j)("inventoryPrimary")) || ii.wasPressed((0, vi.j)("inventoryHotbarSwap"));
          if (!ei && !ii.wasPressed((0, vi.j)("inventoryClose")) && !ui.isHolding()) return !(ii.wasPressed((0, vi.j)("inventory")) && bu());
          const Ri = this.focusTarget;
          ei && "hotbar" === (null === Ri || void 0 === Ri ? void 0 : Ri.panel) && null !== Ri.idx && Ri.idx !== Ui.idx && (ui.swapWithHotbar(Ri.idx, Ui.idx), this.afterAction()), this.hotbarPick = null;
          const Wi = Ui.element.isConnected ? this.getTargets().byElement.get(Ui.element) : void 0;
          return Wi && this.setFocus(Wi), !0
        }
        startHotbarPick(ii) {
          var ui;
          const {
            targets: Ui,
            byElement: ei
          } = this.getTargets(), Ri = document.querySelector(ou), Wi = null !== (ui = Ri && ei.get(Ri)) && void 0 !== ui ? ui : Ui.find((ii => "hotbar" === ii.panel));
          Wi && this.focused && (this.hotbarPick = {
            idx: ii,
            element: this.focused
          }, this.setFocus(Wi))
        }
        focusKey() {
          return this.focused ? Ji(this.focused) : null
        }
        handleDrop(ii, ui, Ui) {
          const ei = (0, vi.j)("inventoryDrop");
          if (ii.wasPressed(ei)) {
            const ii = (Ri = this.focusContext(Ui)).holding ? {
              kind: "held"
            } : "slot" === Ri.kind && Ri.slotHasItem && null !== Ri.idx ? {
              kind: "slot",
              idx: Ri.idx
            } : null;
            return void(ii && (this.dropFrom(ii, !1, Ui), this.dropLatch.press(ii, this.focusKey(), ui, Qi.e[(0, Pi.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Ri;
          const Wi = this.dropLatch.update(ii.isHeld(ei), this.focusKey(), ui);
          Wi && ((ii, ui, Ui) => "held" === ii.kind ? ui : !ui && Ui(ii.idx))(Wi, Ui.isHolding(), Ui.hasItemAt) && (this.dropFrom(Wi, !0, Ui), this.afterAction())
        }
        dropFrom(ii, ui, Ui) {
          "held" === ii.kind ? Ui.dropHeld(ui, this.slotPoint()) : Ui.dropSlot(ii.idx, ui)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ii => {
            const ui = iu(ii);
            return {
              clientX: ui.x,
              clientY: ui.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ii, ui, Ui, ei) {
          const Ri = ui.idx,
            Wi = ui.actionElement;
          switch (Wi && Ju.has(ii) && (0, zi.v)(Wi), ii) {
            case "slotPrimary":
              ei.primary(Ri, this.slotPoint());
              break;
            case "slotSecondary":
              ei.secondary(Ri, this.slotPoint());
              break;
            case "slotQuickMove":
              ei.quickMove(Ri, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Ri);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(ui.press, "pressPrimary" === ii ? "primary" : "secondary", Ui);
              break;
            case "click":
              (0, Ni.m)(Wi, (0, Ni.A)(Wi));
              break;
            case "openKeyboard":
              (0, Ni.L)(Wi) && (0, Ni.K)(Wi);
              break;
            case "pressBack":
              ui.press.back();
              break;
            case "cancel":
              ei.cancel();
              break;
            case "close":
              return this.releasePress(), void ei.close()
          }
          this.afterAction()
        }
        startPress(ii, ui, Ui) {
          this.releasePress(), ii.press(ui) && (this.activePress = {
            handlers: ii,
            button: Ui,
            target: tu(this.focused)
          })
        }
        releasePress() {
          var ii, ui, Ui;
          null === (ii = this.activePress) || void 0 === ii || null === (ui = (Ui = ii.handlers).release) || void 0 === ui || ui.call(Ui), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ii) {
          ((ii, ui) => {
            var Ui, ei, Ri, Wi, mi, li;
            return ii.showing === ui.showing && ii.kind === ui.kind && ii.holding === ui.holding && ii.slotHasItem === ui.slotHasItem && (null === (Ui = ii.pressHints) || void 0 === Ui ? void 0 : Ui.primary) === (null === (ei = ui.pressHints) || void 0 === ei ? void 0 : ei.primary) && (null === (Ri = ii.pressHints) || void 0 === Ri ? void 0 : Ri.secondary) === (null === (Wi = ui.pressHints) || void 0 === Wi ? void 0 : Wi.secondary) && (null === (mi = ii.pressHints) || void 0 === mi ? void 0 : mi.back) === (null === (li = ui.pressHints) || void 0 === li ? void 0 : li.back) && ii.hasCategories === ui.hasCategories && ii.hasList === ui.hasList && ii.openButtonCloses === ui.openButtonCloses && ii.steppingSlots === ui.steppingSlots && ii.hotbarPicking === ui.hotbarPicking && ii.quickMoveToHotbar === ui.quickMoveToHotbar && ii.dropStackHold === ui.dropStackHold
          })(ii, this.state) || (this.state = ii, Ii.h.dS(nu.e, ii))
        }
      },
      Lu = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Cu = Ui(13158),
      iU = Ui(476),
      uU = Ui(2190),
      UU = Ui(1329),
      eU = Ui(1347),
      RU = Ui(2633),
      WU = Ui(4597),
      mU = Ui(4573),
      lU = Ui(12591);
    const GU = "[data-pad-secondary]",
      IU = ii => ii instanceof HTMLElement && (0, ai.m)(ii) && !(0, ai.p)(ii),
      vU = ii => {
        const ui = ii.querySelector(GU);
        if (ui && IU(ui)) return ui;
        for (const Ri of null !== (Ui = null === (ei = ii.parentElement) || void 0 === ei ? void 0 : ei.children) && void 0 !== Ui ? Ui : []) {
          var Ui, ei;
          if (Ri !== ii && Ri.matches(GU) && IU(Ri)) return Ri
        }
        return null
      },
      SU = (ii, ui, Ui, ei) => Math.max(0, Math.max(ii, Ui) - Math.min(ui, ei)),
      PU = (ii, ui, Ui, ei) => Math.max(0, Math.min(ui, ei) - Math.max(ii, Ui)),
      DU = (ii, ui, Ui) => {
        const ei = (ii.left + ii.right) / 2,
          Ri = (ii.top + ii.bottom) / 2,
          Wi = (ui.left + ui.right) / 2,
          mi = (ui.top + ui.bottom) / 2;
        if ("Left" === Ui || "Right" === Ui) {
          const li = "Right" === Ui ? 1 : -1;
          return {
            forwardGap: "Right" === Ui ? ui.left - ii.right : ii.left - ui.right,
            centreForward: (Wi - ei) * li,
            sidewaysGap: SU(ii.top, ii.bottom, ui.top, ui.bottom),
            sidewaysOverlap: PU(ii.top, ii.bottom, ui.top, ui.bottom),
            centreSideways: Math.abs(mi - Ri),
            startSideways: Math.abs(ui.top - ii.top),
            fromSidewaysSize: ii.bottom - ii.top,
            toSidewaysSize: ui.bottom - ui.top,
            toLength: ui.right - ui.left
          }
        }
        const li = "Down" === Ui ? 1 : -1;
        return {
          forwardGap: "Down" === Ui ? ui.top - ii.bottom : ii.top - ui.bottom,
          centreForward: (mi - Ri) * li,
          sidewaysGap: SU(ii.left, ii.right, ui.left, ui.right),
          sidewaysOverlap: PU(ii.left, ii.right, ui.left, ui.right),
          centreSideways: Math.abs(Wi - ei),
          startSideways: Math.abs(ui.left - ii.left),
          fromSidewaysSize: ii.right - ii.left,
          toSidewaysSize: ui.right - ui.left,
          toLength: ui.bottom - ui.top
        }
      },
      ZU = ii => ii.centreForward > .5 && ii.forwardGap >= -ii.toLength / 2,
      XU = ii => {
        const ui = ii.sidewaysOverlap > 0 ? 0 : 2 * ii.fromSidewaysSize,
          Ui = ii.fromSidewaysSize > 1.5 * ii.toSidewaysSize ? ii.startSideways : ii.centreSideways;
        return Math.max(0, ii.forwardGap) + 3 * ii.sidewaysGap + ui + .1 * Ui
      },
      QU = (ii, ui) => PU(ii.top, ii.bottom, ui.top, ui.bottom) > 0 || ui.bottom - ui.top > ui.right - ui.left,
      zU = (ii, ui, Ui, ei, Ri, Wi) => {
        const mi = Ri ? dU(ii, ui, Ui, Ri) : new Set,
          li = OU(ii, ui, Ui, mi);
        return li < 0 && mi.size > 0 && Wi ? YU(ii, ui, Ui, Wi) : ei && li >= 0 ? sU(ii, ui, Ui, ei, li, mi) : li
      },
      YU = (ii, ui, Ui, ei) => {
        const Ri = new Set,
          Wi = OU(ii, ui, "Up", Ri) >= 0,
          mi = OU(ii, ui, "Down", Ri) >= 0,
          li = new Set;
        return ui.forEach(((ui, Ui) => {
          const Ri = ui.top + ui.bottom < ii.top + ii.bottom;
          ei[Ui] && !(Ri ? Wi : mi) || li.add(Ui)
        })), OU(ii, ui, Ui, li)
      },
      dU = (ii, ui, Ui, ei) => {
        const Ri = new Set;
        return "Left" !== Ui && "Right" !== Ui || ui.forEach(((ui, Ui) => {
          ei[Ui] && PU(ii.top, ii.bottom, ui.top, ui.bottom) <= 0 && Ri.add(Ui)
        })), Ri
      },
      sU = (ii, ui, Ui, ei, Ri, Wi) => {
        const mi = DU(ii, ui[Ri], Ui).forwardGap;
        let li = Ri,
          Gi = ei[Ri],
          Ii = 1 / 0;
        return ui.forEach(((ui, vi) => {
          const Si = ei[vi];
          if (Wi.has(vi) || Si < Gi || Si === Gi && li === Ri) return;
          const Pi = DU(ii, ui, Ui);
          if (!ZU(Pi) || Pi.forwardGap < 0 || Pi.forwardGap >= mi) return;
          const Di = XU(Pi);
          (Si > Gi || Di < Ii) && (li = vi, Gi = Si, Ii = Di)
        })), li
      },
      OU = (ii, ui, Ui, ei) => {
        let Ri = -1,
          Wi = 1 / 0;
        if (ui.forEach(((ui, mi) => {
            const li = ((ii, ui, Ui) => {
              const ei = DU(ii, ui, Ui);
              if (!ZU(ei)) return null;
              const Ri = Math.max(0, ei.forwardGap);
              return ei.sidewaysOverlap <= 0 && ei.sidewaysGap > 2 * (Ri + 1) ? null : XU(ei)
            })(ii, ui, Ui);
            null !== li && li < Wi && !ei.has(mi) && (Wi = li, Ri = mi)
          })), Ri < 0) return -1;
        const mi = ui[Ri],
          li = DU(ii, mi, Ui).forwardGap;
        let Gi = li,
          Ii = Ri;
        return ui.forEach(((ui, Wi) => {
          if (Wi === Ri || ei.has(Wi) || !((ii, ui, Ui) => {
              const ei = "Left" === Ui || "Right" === Ui,
                Ri = ei ? PU(ii.top, ii.bottom, ui.top, ui.bottom) : PU(ii.left, ii.right, ui.left, ui.right),
                Wi = ei ? Math.min(ii.bottom - ii.top, ui.bottom - ui.top) : Math.min(ii.right - ii.left, ui.right - ui.left);
              return Ri > 0 && Ri >= Wi / 2
            })(ui, mi, Ui)) return;
          const vi = DU(ii, ui, Ui);
          ZU(vi) && vi.forwardGap + vi.toLength <= li + 1 && vi.forwardGap < Gi && (Gi = vi.forwardGap, Ii = Wi)
        })), Ii
      },
      tU = (ii, ui) => {
        let Ui = -1,
          ei = 1 / 0;
        return ui.forEach(((ui, Ri) => {
          const Wi = Math.max(ui.left - ii.x, 0, ii.x - ui.right),
            mi = Math.max(ui.top - ii.y, 0, ii.y - ui.bottom),
            li = Math.hypot(Wi, mi);
          li < ei && (ei = li, Ui = Ri)
        })), Ui
      },
      TU = (ii, ui) => {
        const Ui = Math.min(ii.bottom - ii.top, ui.bottom - ui.top) / 2;
        return Math.abs(ii.top - ui.top) > Ui ? ii.top - ui.top : ii.left - ui.left
      },
      qU = ii => {
        let ui = -1;
        for (let Ui = 0; Ui < ii.length; Ui++)(ui < 0 || TU(ii[Ui], ii[ui]) < 0) && (ui = Ui);
        return ui
      };
    var hU = Ui(2307),
      gU = Ui(13164),
      rU = Ui(13168);
    const kU = ii => {
        if ("death" !== ii || "inGame" !== Gi.c.get("gameState") || "off" === (0, Pi.i)().quickChat || null === (0, hU.c)()) return !1;
        const ui = (0, vi.j)("chat");
        return ui !== (0, vi.j)("menuConfirm") && ui !== (0, vi.j)("menuBack")
      },
      jU = new gU.c;
    var nU = Ui(6920),
      VU = Ui(13175),
      HU = Ui(13180);
    const EU = ii => {
        let ui = null;
        for (const Ui of ii.querySelectorAll("[data-pad-tabs]"))(0, ai.m)(Ui) && (!ui || Number(Ui.dataset.padTabs) < Number(ui.dataset.padTabs)) && (ui = Ui);
        return ui
      },
      fU = (ii, ui, Ui, ei) => {
        ii.focusWhenFound((() => {
          const Ri = ii.pickInitial(ui);
          if (Ri && !Ui.has(Ri) && (null === ei || void 0 === ei || !ei.contains(Ri))) return Ri;
          const Wi = ((ii, ui) => {
              const Ui = ui => ii.getEnabledCandidates(ui).filter((ii => !ii.closest("[data-pad-tabs]")));
              for (const ei of (0, ai.h)(ui)) {
                const ii = Ui(ei);
                if (ii.length > 0) return ii
              }
              return Ui(ui)
            })(ii, ui).filter((ii => !Ui.has(ii))),
            mi = qU(Wi.map((ii => ii.getBoundingClientRect())));
          return mi >= 0 ? Wi[mi] : null
        }), 3e3)
      },
      NU = (ii, ui, Ui, ei) => {
        var Ri;
        const Wi = ((ii, ui) => {
          if (0 === ii.length) return null;
          const Ui = ii.findIndex((ii => "true" === ii.dataset.padSelected));
          return Ui < 0 ? ui > 0 ? ii[0] : ii[ii.length - 1] : ii[(Ui + ui + ii.length) % ii.length]
        })([...Ui.querySelectorAll("[data-pad-tab]")].filter((ii => (0, ai.m)(ii) && !(0, ai.p)(ii))), ei);
        if (!Wi) return;
        const mi = null !== (Ri = null === ii || void 0 === ii ? void 0 : ii.getFocused()) && void 0 !== Ri ? Ri : null,
          li = !(null === mi || void 0 === mi || !mi.isConnected) && Ui.contains(mi),
          Gi = ii && !li ? new Set(ii.getEnabledCandidates(ui)) : null;
        (0, Ni.e)(Wi), ii && (Gi ? fU(ii, ui, Gi, Ui) : ii.setFocus(Wi, {
          byUser: !0
        }))
      },
      yU = ii => {
        var ui;
        const Ui = (0, gi.m)(null !== (ui = (0, gi.i)(ii, "x")) && void 0 !== ui ? ui : ii),
          ei = (0, ai.f)(ii).filter((ii => !(0, ai.p)(ii))),
          Ri = ei.filter((ii => (0, gi.r)(ii.getBoundingClientRect(), Ui)));
        return (Ri.length > 0 ? Ri : ei).sort(((ii, ui) => TU(ii.getBoundingClientRect(), ui.getBoundingClientRect())))
      },
      KU = (ii, ui, Ui) => {
        const ei = [...ui.querySelectorAll("[data-pad-row]")].filter(ai.m),
          Ri = ii.getFocused(),
          Wi = Ri ? ei.findIndex((ii => ii.contains(Ri))) : -1;
        let mi = 0,
          li = Ui > 0 ? 0 : ei.length - 1;
        if (Wi >= 0 && Ri) mi = Math.max(0, yU(ei[Wi]).indexOf(Ri)), li = Wi + Ui;
        else if (Ri) {
          const ii = Ri.getBoundingClientRect(),
            ui = ei.map((ui => {
              const ei = ui.getBoundingClientRect();
              return Ui > 0 ? ei.top >= ii.top : ei.bottom <= ii.bottom
            }));
          li = Ui > 0 ? ui.indexOf(!0) : ui.lastIndexOf(!0)
        }
        for (let Gi = li; Gi >= 0 && Gi < ei.length; Gi += Ui) {
          const ui = yU(ei[Gi]);
          if (ui.length > 0) return void ii.setFocus(ui[Math.min(mi, ui.length - 1)], {
            byUser: !0
          })
        }
      },
      cU = (ii, ui, Ui) => {
        var ei, Ri;
        const Wi = null !== (ei = null === ii || void 0 === ii ? void 0 : ii.getFocused()) && void 0 !== ei ? ei : null,
          mi = null !== Wi && void 0 !== Wi && Wi.closest("[data-pad-row]") ? "x" : "y",
          li = null !== (Ri = Wi ? (0, gi.i)(Wi, mi, ui) : null) && void 0 !== Ri ? Ri : (0, gi.e)(ui, mi);
        if (!li) return;
        const Gi = Wi ? (0, Ni.A)(Wi) : null;
        if ((0, gi.u)(li, mi, Ui * ("y" === mi ? li.clientHeight : li.clientWidth) * .85), !ii || !Gi) return;
        const Ii = (0, gi.m)(li),
          vi = ii.getEnabledCandidates(ui).filter((ii => li.contains(ii) && (0, gi.r)(ii.getBoundingClientRect(), Ii))),
          Si = tU(Gi, vi.map((ii => ii.getBoundingClientRect())));
        Si >= 0 && ii.setFocus(vi[Si], {
          scroll: !1,
          byUser: !0
        })
      };
    let oU = null;
    const FU = (ii, ui) => {
        var Ui, ei;
        const Ri = ui.querySelector("[data-pad-friends-column]"),
          Wi = ii.getFocused();
        if (!Ri || !Wi || !Ri.contains(Wi)) return !1;
        const mi = ii.getEnabledCandidates(ui).filter((ii => !Ri.contains(ii))),
          li = tU((0, Ni.A)(Wi), mi.map((ii => ii.getBoundingClientRect()))),
          Gi = null === (Ui = oU) || void 0 === Ui ? void 0 : Ui.deref();
        return ii.setFocus(null !== Gi && void 0 !== Gi && Gi.isConnected ? Gi : null !== (ei = mi[li]) && void 0 !== ei ? ei : null, {
          byUser: !0
        }), !0
      },
      xU = ii => {
        const ui = (0, vi.j)(ii);
        return (0, Zi.N)(ui) || lU.s.some((ii => (0, vi.j)(ii) === ui)) ? null : ui
      },
      aU = (ii, ui) => {
        const Ui = xU(ui);
        return null !== Ui && ii.wasPressed(Ui)
      },
      AU = () => ((0, Cu.c)(), (0, HU.b)("padMenuShortcut")),
      MU = () => (0, WU.f)(Gi.c.get("gameState"), {
        lobbyLeaderboardInfo: RU.e.get("lobbyLeaderboardInfo"),
        lobbyManage: RU.e.get("lobbyManage")
      }),
      bU = ii => null !== ii.closest(".Dropdown-root") || null !== ii.querySelector(".Dropdown-root.is-open"),
      JU = ii => null !== (0, VU.c)() && "popup" !== ii.layer.kind && !EU(ii.root) && !bU(ii.root),
      wU = (0, Xi.d)(Zi.hb),
      BU = (0, Xi.d)(Zi.hb),
      pU = (ii, ui, Ui) => {
        if (((ii, ui) => {
            const Ui = (0, vi.j)("chat");
            return kU(ui) && ii.isHeld(Ui) ? "hold" === jU.update(ii.wasPressed(Ui), ii.isHeld(Ui), performance.now(), Qi.e[(0, Pi.i)().tapHoldTime].wheelMs) && (Si.e.consumeButton(Ui), Ii.h.dS(rU.o), !0) : (jU.release(), !1)
          })(ui, Ui.layer.kind)) return !0;
        const ei = Ui.root;
        for (const [mi, li] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (ui.wasPressed((0, vi.j)(mi))) {
            const ui = bU(ei) ? null : EU(ei);
            if (ui) NU(ii, ei, ui, li);
            else if (JU(Ui)) {
              var Ri;
              const ui = ii ? new Set(ii.getEnabledCandidates(ei)) : null;
              null !== (Ri = (0, VU.c)()) && void 0 !== Ri && Ri(li) && ii && ui && fU(ii, ei, ui, null)
            } else ii && KU(ii, ei, li);
            return !0
          } for (const [mi, li, Gi] of [
            ["menuPageUp", -1, wU],
            ["menuPageDown", 1, BU]
          ]) {
          const Ui = (0, vi.j)(mi);
          if (ui.wasPressed(Ui) && Gi.reset(), Gi.update(ui.isHeld(Ui), performance.now())) return cU(ii, ei, li), !0
        }
        const Wi = "popup" === Ui.layer.kind;
        if (aU(ui, "pause")) return Wi || (0, uU.t)() && "menu" !== Ui.layer.kind || (0, nU.f)(AU()), !0;
        if (aU(ui, "leaderboard")) {
          if ("home" === Ui.layer.kind)(ii => {
            const ui = [...ii.querySelectorAll("[data-pad-notifications]")].find(ai.m);
            ui && (0, Ni.e)(ui)
          })(ei);
          else if (!Wi) {
            const ui = MU(),
              Ui = ui ? (0, mU.p)() : null,
              Ri = ii && ui && null === Ui && (0, eU.o)(UU.h.stack()) ? new Set(ii.getEnabledCandidates(ei)) : null;
            (0, uU.W)(AU(), ui, Ui), ii && Ri && fU(ii, ei, Ri, null)
          }
          return !0
        }
        return !1
      },
      LU = (ii, ui, Ui) => {
        if (pU(ii, ui, Ui)) return !0;
        const ei = "home" === Ui.layer.kind;
        if (ui.wasPressed((0, vi.j)("menuSecondary"))) {
          const ui = ii.getFocused(),
            Ri = ui ? vU(ui) : null;
          if (Ri) return (0, Ni.e)(Ri), !0;
          if (ei) {
            const ui = Ui.root.querySelector("[data-pad-search] input");
            return ui && (0, ai.o)(ui, Ui.root) ? (ii.setFocus(ui, {
              byUser: !0
            }), (0, Ni.e)(ui)) : Gi.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!ei || !aU(ui, "inventory")) && (((ii, ui) => {
          var Ui, ei;
          const Ri = ui.querySelector("[data-pad-friends-column]");
          if (!Ri || !(0, ai.m)(Ri)) return void(0, uU.T)((0, HU.b)("padMenuShortcut"), iU.r.SOCIAL);
          if (FU(ii, ui)) return;
          const Wi = null !== (Ui = null === (ei = Ri.querySelector("[data-pad-friends-start]")) || void 0 === ei ? void 0 : ei.getBoundingClientRect().top) && void 0 !== Ui ? Ui : -1 / 0,
            mi = ii.getEnabledCandidates(Ri),
            li = mi.filter((ii => ii.getBoundingClientRect().top >= Wi)),
            Gi = li.length > 0 ? li : mi,
            Ii = qU(Gi.map((ii => ii.getBoundingClientRect())));
          ii.setFocus(Ii >= 0 ? Gi[Ii] : null, {
            byUser: !0
          })
        })(ii, Ui.root), !0)
      },
      CU = ii => {
        var ui, Ui, ei;
        const Ri = (0, Ni.E)(ii);
        if (null !== Ri) return Ri;
        const Wi = (null !== (ui = null !== (Ui = null !== (ei = ii.getAttribute("aria-label")) && void 0 !== ei ? ei : ii.getAttribute("title")) && void 0 !== Ui ? Ui : ii.textContent) && void 0 !== ui ? ui : "").replace(/\s+/g, " ").trim();
        return Wi ? `${ii.tagName}:${Wi.slice(0,100)}` : null
      };
    class ie {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ii) {
        const ui = this.history.indexOf(ii);
        if (ui >= 0) {
          for (const ii of this.history.splice(ui + 1)) this.remembered.delete(ii);
          return !0
        }
        return this.remembered.delete(ii), this.history.push(ii), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ii) {
        this.remembered.delete(ii);
        const ui = this.history.indexOf(ii);
        ui >= 0 && this.history.splice(ui, 1)
      }
      remember(ii, ui, Ui, ei) {
        const Ri = CU(ui),
          Wi = (0, Ni.E)(ui),
          mi = null !== Wi && ((ii, ui) => {
            let Ui = 0;
            for (const ei of ii.querySelectorAll("[data-pad-key], [href]"))
              if ((ei.getAttribute("data-pad-key") === ui || ei.getAttribute("href") === ui) && (Ui++, Ui > 1)) return !0;
            return !1
          })(Ui, Wi) ? Math.max(0, this.twins(ei(), Wi).indexOf(ui)) : 0;
        this.remembered.set(ii, {
          element: new WeakRef(ui),
          identity: Ri,
          ordinal: mi
        })
      }
      has(ii) {
        return this.remembered.has(ii)
      }
      recall(ii, ui) {
        var Ui, ei;
        const Ri = this.remembered.get(ii);
        if (!Ri) return null;
        const Wi = Ri.element.deref();
        if (Wi && ui.includes(Wi)) return Wi;
        if (null === Ri.identity) return null;
        const mi = this.twins(ui, Ri.identity);
        return null !== (Ui = null !== (ei = mi[Ri.ordinal]) && void 0 !== ei ? ei : mi[0]) && void 0 !== Ui ? Ui : null
      }
      twins(ii, ui) {
        return ii.filter((ii => CU(ii) === ui))
      }
    }
    var ue = Ui(13188);
    const Ue = () => {
        var ii, ui;
        return null !== (ii = null === (ui = (0, ue.d)()) || void 0 === ui ? void 0 : ui.root) && void 0 !== ii ? ii : null
      },
      ee = ii => ii ? {
        ...ii,
        root: Ue()
      } : null;
    let Re = null,
      We = null,
      me = (0, Pi.i)().menuNavigation,
      le = null;
    const Ge = new Oi;
    let Ie = null;
    Ii.h.subscribe(Pi.f, (() => {
      const ii = (0, Pi.i)().menuNavigation;
      ii !== me && (me = ii, Re = null, We = null)
    }));
    const ve = () => {
        var ii;
        return null !== (ii = Re) && void 0 !== ii ? ii : (0, Pi.i)().menuNavigation
      },
      Se = ii => {
        if (Xe()) {
          if (le = ee(ii), "hybrid" === ve()) return Ge.lock(), void(We = We ? null : Ue());
          Re = "focus" === ve() ? "cursor" : "focus"
        }
      },
      Pe = () => {
        const ii = le;
        return le = null, ii
      };
    let De = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Ze = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ui = De.root === ii,
          ei = Ui ? De.firstSeenMs : ui,
          Ri = De.has || ui - ei > 1e3;
        return (!Ui || !Ri || ui - De.atMs > 250) && (De = {
          root: ii,
          firstSeenMs: ei,
          atMs: ui,
          has: (0, ai.i)(ii)
        }), De.has
      },
      Xe = () => {
        const ii = Ue();
        return null !== ii && Ze(ii)
      },
      Qe = () => {
        const ii = (0, ue.d)();
        return We && (null === ii || void 0 === ii ? void 0 : ii.root) !== We && (We = null), (ii => {
          let {
            mode: ui,
            hasLayer: Ui,
            hasCandidates: ei,
            hybridCursorEngaged: Ri
          } = ii;
          return Ui ? "cursor" !== ui && ei() ? "hybrid" === ui && Ri ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ve(),
          hasLayer: null !== ii,
          hasCandidates: () => null !== ii && Ze(ii.root),
          hybridCursorEngaged: null !== We
        })
      },
      ze = () => "hybrid" === ve() && Xe(),
      Ye = "pad-focused";
    var de = Ui(7302),
      se = Ui(10685);
    const Oe = "[data-pad-destructive]",
      te = `${Oe}, [data-pad-back]`,
      Te = ii => ({
        rect: ii.getBoundingClientRect(),
        destructive: ii.matches(Oe),
        closes: null !== ii.closest("[data-pad-close-button]"),
        unavailable: ii.matches("[data-pad-unavailable]")
      }),
      qe = ii => {
        let {
          destructive: ui,
          closes: Ui,
          unavailable: ei
        } = ii;
        return ui ? Ui ? 2 : 3 : ei ? 1 : 0
      },
      he = ii => {
        let ui = -1;
        for (let Ui = 0; Ui < ii.length; Ui++) {
          if (ui < 0) {
            ui = Ui;
            continue
          }
          const ei = ii[Ui],
            Ri = ii[ui];
          qe(ei) === qe(Ri) ? TU(ei.rect, Ri.rect) < 0 && (ui = Ui) : qe(ei) < qe(Ri) && (ui = Ui)
        }
        return ui
      },
      ge = "[data-pad-tabs]",
      re = "[data-pad-tab]",
      ke = (ii, ui) => {
        const Ui = ii.querySelector(`${re}[data-pad-selected='true']`);
        return Ui && ui.includes(Ui) ? Ui : null
      },
      je = (ii, ui) => {
        for (let Ui = ii.parentElement; Ui && ui.contains(Ui); Ui = Ui.parentElement)
          for (const ui of Ui.querySelectorAll("[data-pad-tab-panel]"))
            if (!ui.contains(ii)) return ui;
        return null
      };
    class ne {
      constructor() {
        this.contentReturn = null
      }
      redirect(ii, ui, Ui, ei) {
        var Ri, Wi;
        const mi = ii.closest(ge),
          li = ui.closest(ge);
        var Gi;
        if (li && li !== mi) return mi || (this.contentReturn = new WeakRef(ii)), null !== (Gi = ke(li, Ui)) && void 0 !== Gi ? Gi : ui;
        const Ii = mi && !li ? je(mi, ei) : null;
        if (null === Ii || void 0 === Ii || !Ii.contains(ui)) return ui;
        const vi = null === (Ri = this.contentReturn) || void 0 === Ri ? void 0 : Ri.deref();
        return vi && Ii.contains(vi) && Ui.includes(vi) ? vi : null !== (Wi = this.pickRegionStart(Ii, (0, gi.i)(ui, "y", ei), Ui)) && void 0 !== Wi ? Wi : ui
      }
      findTabContent(ii, ui, Ui) {
        const ei = ii.closest(ge);
        if (!ei || !ii.matches(re) || ei.contains(ui)) return null;
        const Ri = je(ei, Ui);
        return null !== Ri && void 0 !== Ri && Ri.contains(ui) ? Ri : null
      }
      pickContentStart(ii, ui, Ui) {
        return this.contentReturn = null, this.pickRegionStart(ii, (0, gi.i)(ii, "y", Ui), ui)
      }
      backToStrip(ii, ui, Ui) {
        if (ii.closest(ge)) return null;
        const ei = EU(Ui);
        for (const Wi of Ui.querySelectorAll(ge)) {
          var Ri;
          if (Number(Wi.dataset.padTabs) <= 1 || Wi === ei) continue;
          const mi = ke(Wi, ui);
          if (mi && null !== (Ri = je(Wi, Ui)) && void 0 !== Ri && Ri.contains(ii)) return this.contentReturn = new WeakRef(ii), mi
        }
        return null
      }
      pickRegionStart(ii, ui, Ui) {
        const ei = (0, gi.m)(ui),
          Ri = ii => {
            const ui = Ui.filter((ui => ii.contains(ui) && !ui.closest(ge) && (0, gi.r)(ui.getBoundingClientRect(), ei))),
              Ri = he(ui.map(Te));
            return Ri >= 0 ? ui[Ri] : null
          };
        for (const Wi of (0, ai.h)(ii)) {
          const ii = Ri(Wi);
          if (ii) return ii
        }
        for (const Wi of ii.querySelectorAll(ge)) {
          const ii = ke(Wi, Ui);
          if (ii) return ii
        }
        return Ri(ii)
      }
    }
    const Ve = "[data-pad-default-focus], .Dropdown-option.is-selected",
      He = ".Dropdown-root.is-open > .Dropdown-menu",
      Ee = "[data-pad-no-step-in]",
      fe = "[data-pad-tabs]",
      Ne = "[data-pad-press-area]",
      ye = ii => {
        let ui = ii;
        for (let Ui = 0; ui && Ui <= 4; Ui++, ui = ui.parentElement) {
          const Ui = ui.querySelector(".CircleInfo");
          if (Ui) return ui === ii || ui.querySelectorAll(ai.e).length <= 1 ? Ui : null;
          if (ui !== ii && ui.querySelectorAll(ai.e).length > 1) return null
        }
        return null
      },
      Ke = (ii, ui, Ui) => {
        (0, Ni.p)(ii, ui, Ui);
        const ei = null !== ii && void 0 !== ii && ii.isConnected ? ye(ii) : null,
          Ri = ye(ui);
        ei !== Ri && (0, Ni.p)(ei, Ri, Ri ? (0, Ni.A)(Ri) : Ui, {
          leaveBelow: ii,
          enterBelow: ui
        })
      },
      ce = ii => ii.getBoundingClientRect(),
      oe = (ii, ui, Ui) => {
        const ei = new Set(Ui);
        for (let Ri = ii; Ri; Ri = Ri === ui ? null : Ri.parentElement)
          if (ei.has(Ri)) return Ri;
        return null
      },
      Fe = (ii, ui) => !ii.root || ii.root === ui || ui.matches(He) && ii.root.contains(ui);
    const xe = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new ie, this.tabStripNav = new ne, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Xi.d)(Zi.z), this.dpadRepeats = new Map(Zi.I.map((ii => [ii, (0, Xi.d)(Zi.J)]))), this.stickRepeat = new Zi.e((0, Xi.d)(Zi.nb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ii = Si.e.register({
            name: "focus",
            isActive: () => (0, Di.l)() && "focus" === Qe(),
            onFrame: ii => {
              this.onFrame(ii)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ii => (0, Si.f)(ii) || ii === (0, vi.j)("menuConfirm") && (0, Ni.J)((0, Di.d)())
          }),
          ui = (0, ue.g)((ii => {
            const ui = (0, ue.n)(ii);
            null === ii.memoryKey && this.memory.forget(ui), ui === this.layerKey && (this.layerKey = null)
          }));
        let Ui = -1 / 0;
        const ei = mi.e.onFrame((ii => {
            (0, Di.l)() || ii.timestampMs - Ui < 100 || (Ui = ii.timestampMs, (0, ue.d)())
          })),
          Ri = ii => {
            ii.isTrusted && ii.target instanceof Element && mi.e.getActivePad() && this.noteChosenStop(ii.target)
          };
        return document.addEventListener("click", Ri, !0), () => {
          ii(), ui(), ei(), document.removeEventListener("click", Ri, !0), this.deactivate()
        }
      }
      noteChosenStop(ii) {
        var ui, Ui;
        const ei = (0, ue.d)();
        if (!ei || !ei.root.contains(ii)) return;
        const Ri = null !== (ui = null === (Ui = ii.closest(".Dropdown-root")) || void 0 === Ui ? void 0 : Ui.querySelector(".Dropdown-control")) && void 0 !== ui ? ui : ii,
          Wi = oe(Ri, ei.root, this.getEnabledCandidates(ei.root));
        if (!Wi) return;
        const mi = (0, ue.n)(ei.layer);
        mi === this.layerKey && ei.root === this.layerRoot || this.beginLayer(ei, mi), this.wasActive ? this.setFocus(Wi, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Wi, this.lastFocusedCentre = (0, Ni.A)(Wi), this.rememberFocus(Wi), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      notify() {
        for (const ii of this.listeners) ii()
      }
      deactivate() {
        var ii;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ii of this.dpadRepeats.values()) ii.reset();
          this.stickRepeat.reset(), null !== (ii = this.focused) && void 0 !== ii && ii.isConnected && Ke(this.focused, null, (0, Ni.A)(this.focused)), this.notify()
        }
      }
      setFocus(ii) {
        var ui;
        let {
          scroll: Ui = !0,
          byUser: ei = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ei && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ii === this.focused) return;
        const Ri = null !== (ui = this.focused) && void 0 !== ui && ui.isConnected ? this.focused : null;
        if (this.focused = ii, ii) {
          Ui && (ii.classList.add(Ye), ii.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), ei && ((ii, ui) => {
            const Ui = ui.closest("[data-pad-friends-column]");
            Ui && ii && !Ui.contains(ii) && (oU = new WeakRef(ii))
          })(Ri, ii);
          const ui = (0, Ni.A)(ii);
          this.lastFocusedCentre = ui, this.movedInLayer && this.rememberFocus(ii), Ke(Ri, ii, ui), "false" === ii.getAttribute("aria-pressed") && ii.closest("[data-pad-select-on-focus]") && (0, Ni.e)(ii)
        } else Ri && Ke(Ri, null, (0, Ni.A)(Ri));
        this.notify()
      }
      rememberFocus(ii) {
        const ui = this.layerRoot;
        this.layerKey && ui && this.memory.remember(this.layerKey, ii, ui, (() => this.getEnabledCandidates(ui)))
      }
      noteCursorActivation(ii) {
        const ui = (0, ue.d)();
        if (!ui || !ui.root.contains(ii)) return;
        const Ui = this.getEnabledCandidates(ui.root),
          ei = new Set(Ui);
        let Ri = ii;
        for (; Ri && !ei.has(Ri);) Ri = Ri === ui.root ? null : Ri.parentElement;
        if (!(Ri instanceof HTMLElement)) return;
        const Wi = (0, ue.n)(ui.layer);
        this.memory.enter(Wi), this.memory.remember(Wi, Ri, ui.root, (() => Ui))
      }
      notePageEnteredByCursor(ii) {
        return this.memory.enter(ii)
      }
      recallStop(ii, ui) {
        return this.findRemembered(ii, ui)
      }
      focusWhenFound(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ii,
          untilMs: performance.now() + ui,
          holdWhile: Ui
        }
      }
      getEnabledCandidates(ii) {
        return (0, ai.f)(ii).filter((ii => !(0, ai.p)(ii)))
      }
      onFrame(ii) {
        var ui;
        const Ui = (0, ue.d)();
        if (!Ui) return;
        const ei = null !== (ui = this.findOpenDropdown(Ui)) && void 0 !== ui ? ui : Ui,
          Ri = performance.now(),
          Wi = (0, ue.n)(ei.layer);
        if (Wi !== this.layerKey || ei.root !== this.layerRoot) {
          const ui = this.focused;
          if (null !== this.layerKey && ei.root === this.layerRoot && ui && (0, ai.o)(ui, ei.root)) this.continueLayer(Wi, ui), this.wasActive || this.resume(ei.root, Ri);
          else {
            const ui = !this.wasActive && !ii.wokeDevice,
              mi = "death" === this.layerKind || ui,
              li = this.enterLayer(ei, Wi);
            "popup" !== ei.layer.kind || ei !== Ui || li ? "menu" === ei.layer.kind && mi && "inGame" === Gi.c.get("gameState") && !(0, Cu.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Ri + de.e) : (this.pressGuardExtends = ui, this.pressGuardUntilMs = Ri + (ui ? de.e : mi ? 500 : 250))
          }
        } else this.wasActive || this.resume(ei.root, Ri);
        if (this.layerKind = ei.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ii.wokeDevice && this.focusPointedStop(ei.root), this.validateFocus(ei, Ri), Ri < this.pressGuardUntilMs && this.pressGuardExtends && (ii.wasPressed((0, vi.j)("menuConfirm")) || ii.wasPressed((0, vi.j)("menuBack"))) && (this.pressGuardUntilMs = Ri + de.e), Ri >= this.pressGuardUntilMs && this.handleButtons(ii, ei)) return;
        const mi = "hybrid" === ve();
        if (mi && (ii => {
            const ui = Ue();
            return ui !== Ie && (Ie = ui, Ge.lock()), Ge.update(ii, (0, Pi.i)().moveDeadzone)
          })(ii.leftStick)) return li = this.getHandoff(), le = ee(li), We = Ue(), void Si.e.handOffHeldInput();
        var li;
        this.handleDirections(ii, ei, Ri, !mi), this.handleScroll(ii, ei)
      }
      findOpenDropdown(ii) {
        const ui = ii.root.querySelector(He);
        if (!ui || !(0, ai.m)(ui)) return null;
        let Ui = this.dropdownLayers.get(ui);
        return Ui || (this.dropdownLayerCounter++, Ui = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ii.layer.kind,
          getRoot: () => ui,
          close: () => {
            (0, Ni.k)(ui)
          },
          memoryKey: null
        }, this.dropdownLayers.set(ui, Ui)), {
          layer: Ui,
          root: ui,
          order: ii.order
        }
      }
      focusPointedStop(ii) {
        const ui = (0, Di.d)(),
          Ui = ui ? document.elementFromPoint(ui.x, ui.y) : null;
        if (!Ui || !ii.contains(Ui)) return;
        const ei = oe(Ui, ii, this.getEnabledCandidates(ii));
        ei && this.setFocus(ei, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ii, ui) {
        const Ui = this.beginLayer(ii, ui),
          ei = Pe();
        return ei && Fe(ei, ii.root) ? (this.takeOver(ii.root, ei, this.enteredLayerAtMs), Ui) : (this.restoreLayerFocus(ii.root, Ui), Ui)
      }
      beginLayer(ii, ui) {
        return this.layerKey = ui, this.layerRoot = ii.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(ui)
      }
      restoreLayerFocus(ii, ui) {
        const Ui = ui && this.layerKey ? this.findRemembered(ii, this.layerKey) : null;
        this.restoredFromMemory = null !== Ui, this.setFocus(null !== Ui && void 0 !== Ui ? Ui : this.pickInitial(ii, {
          waitForContent: !0
        }))
      }
      continueLayer(ii, ui) {
        this.layerKey = ii;
        const Ui = this.memory.enter(ii);
        this.restoreOnFocusLoss = Ui, this.movedInLayer && !Ui && this.rememberFocus(ui)
      }
      resume(ii, ui) {
        var Ui;
        const ei = Pe();
        ei && Fe(ei, ii) ? this.takeOver(ii, ei, ui) : null !== (Ui = this.focused) && void 0 !== Ui && Ui.isConnected && Ke(null, this.focused, (0, Ni.A)(this.focused))
      }
      pickPreferred(ii) {
        var ui;
        return null !== (ui = this.layerKey ? this.findRemembered(ii, this.layerKey) : null) && void 0 !== ui ? ui : this.pickInitial(ii, {
          waitForContent: !0
        })
      }
      findRemembered(ii, ui) {
        return this.memory.has(ui) ? this.memory.recall(ui, this.getEnabledCandidates(ii)) : null
      }
      getHandoff() {
        var ii, ui, Ui;
        const ei = null !== (ii = this.focused) && void 0 !== ii && ii.isConnected ? this.focused : null,
          Ri = null !== (ui = this.layerRoot) && void 0 !== ui && ui.isConnected ? this.layerRoot : null;
        return {
          point: ei ? (0, Ni.A)(ei) : null !== (Ui = this.lastFocusedCentre) && void 0 !== Ui ? Ui : this.getLayerStartPoint(Ri),
          element: ei,
          direction: null
        }
      }
      getLayerStartPoint(ii) {
        if (!ii) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const ui = this.pickInitial(ii, {
          includeDisabled: !0
        });
        return (0, Ni.A)(null !== ui && void 0 !== ui ? ui : ii)
      }
      takeOver(ii, ui, Ui) {
        const {
          element: ei,
          direction: Ri,
          point: Wi
        } = ui, mi = ei instanceof HTMLElement && (0, ai.o)(ei, ii) ? ei : null;
        if (!Ri) {
          const ui = this.focused;
          return mi ? this.setFocus(mi, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ii, Wi), void(this.focused && this.focused === ui && this.focused.isConnected && Ke(null, this.focused, (0, Ni.A)(this.focused)))
        }
        if (this.dpadRepeats.get(Ri).update(!0, Ui), mi) return this.setFocus(mi, {
          scroll: !1,
          byUser: !0
        }), void this.move(ii, Ri, Ui, !0);
        const li = this.getEnabledCandidates(ii),
          Gi = li.map(ce),
          Ii = zU(new DOMRect(Wi.x, Wi.y, 0, 0), Gi, Ri),
          vi = Ii >= 0 ? Ii : tU(Wi, Gi);
        this.setFocus(vi >= 0 ? li[vi] : this.pickInitial(ii), {
          byUser: !0
        })
      }
      focusNearest(ii, ui) {
        const Ui = this.getEnabledCandidates(ii),
          ei = tU(ui, Ui.map(ce));
        this.setFocus(ei >= 0 ? Ui[ei] : this.pickInitial(ii), {
          byUser: !0
        })
      }
      pickDefault(ii) {
        let {
          includeDisabled: ui = !1,
          exclude: Ui = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ei = [...ii.querySelectorAll(Ve)].filter((ei => (null === Ui || void 0 === Ui || !Ui.has(ei)) && (ui ? (0, ai.r)(ei, ii) : (0, ai.o)(ei, ii)))),
          Ri = he(ei.map(Te));
        return Ri >= 0 ? ei[Ri] : null
      }
      pickNewAreaStart(ii, ui) {
        const Ui = [...ii.querySelectorAll(Ne)].filter(ai.m);
        for (const ei of [...(0, ai.h)(ii), ...Ui]) {
          if (ui.has(ei)) continue;
          const ii = this.getEnabledCandidates(ei),
            Ui = he(ii.map(Te));
          if (Ui >= 0) return ii[Ui]
        }
        return null
      }
      pickInitial(ii) {
        let {
          includeDisabled: ui = !1,
          waitForContent: Ui = !1,
          enteredAtMs: ei = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ri = this.pickDefault(ii, {
          includeDisabled: ui
        });
        if (Ri) return Ri;
        const Wi = ii => ui ? (0, ai.f)(ii) : this.getEnabledCandidates(ii);
        let mi = [];
        for (const Pi of (0, ai.h)(ii))
          if (mi = Wi(Pi), mi.length > 0) break;
        if (0 === mi.length) {
          if (Ui && performance.now() - ei < 1e4 && (0, ai.j)(ii)) return null;
          mi = Wi(ii)
        }
        const li = mi.map(ce),
          Gi = (0, gi.m)(null),
          Ii = mi.filter(((ii, ui) => (0, gi.r)(li[ui], Gi))),
          vi = Ii.length > 0 ? Ii : mi,
          Si = he(vi.map(Te));
        return Si >= 0 ? vi[Si] : null
      }
      validateFocus(ii, ui) {
        if (this.pendingFocus) {
          var Ui, ei;
          const Ri = this.pendingFocus.find();
          if (Ri && (0, ai.o)(Ri, ii.root)) return this.pendingFocus = null, void this.setFocus(Ri, {
            byUser: !0
          });
          ui > this.pendingFocus.untilMs && (null === (Ui = (ei = this.pendingFocus).holdWhile) || void 0 === Ui || !Ui.call(ei)) && (this.pendingFocus = null)
        }
        const Ri = this.focused,
          Wi = !!Ri && (0, ai.o)(Ri, ii.root);
        if (!(!Wi && Ri && Ri === this.lastActivated && ui - this.lastActivatedAtMs < 5e3 && ii.root.contains(Ri) && (0, ai.m)(Ri) && (0, ai.p)(Ri))) {
          if (!Wi && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = ui, void this.restoreLayerFocus(ii.root, !0);
          if ((!Wi || !this.movedInLayer && !this.scrolledInLayer) && !(ui - this.lastRefocusCheckMs < (Wi ? 200 : 50)))
            if (this.lastRefocusCheckMs = ui, Wi) {
              const Ui = ui - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ii.root) : null,
                ei = null !== Ui && void 0 !== Ui ? Ui : this.restoredFromMemory ? null : this.pickDefault(ii.root);
              ei && ei !== Ri && this.setFocus(ei)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const ui = this.pendingFocus;
                return this.focusNearest(ii.root, this.lastFocusedCentre), void(this.pendingFocus = ui)
              }
              this.setFocus(this.pickPreferred(ii.root))
            }
        }
      }
      handleButtons(ii, ui) {
        if (ii.wasPressed((0, vi.j)("menuToggleCursor"))) return Se(this.getHandoff()), !0;
        if (ii.wasPressed((0, vi.j)("menuBack"))) {
          const ii = (0, Ni.k)(ui.root);
          return ii ? this.setFocus(ii, {
            byUser: !0
          }) : FU(this, ui.root) || ((0, Ni.g)(ui.root) ? this.returnToOpener(ui.root) : this.backToStrip(ui.root) || (0, ue.b)()), !0
        }
        const Ui = (0, vi.j)("menuConfirm");
        var ei, Ri, Wi;
        ii.wasPressed(Ui) && (this.confirmPressedOn = null !== (ei = this.focused) && void 0 !== ei && ei.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Ri = null === (Wi = this.focused) || void 0 === Wi ? void 0 : Wi.getAttribute("data-pad-repeat")) && void 0 !== Ri ? Ri : null, this.confirmRepeated = ii.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ii.wasReleased(Ui)) {
          const ii = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ii && !this.confirmRepeated && ii === this.focused && ii.isConnected && !(0, ai.p)(ii)) {
            const Ui = ii.matches("[data-pad-tab]") ? ii.closest(fe) : null;
            Ui ? this.enterTab(ii, Ui, ui.root, performance.now()) : this.activate(ii)
          }
          return !0
        }
        return this.repeatConfirm(ii, Ui), LU(this, ii, ui)
      }
      repeatConfirm(ii, ui) {
        const Ui = this.confirmPressedOn;
        Ui && null !== this.confirmRepeatKey && ii.isHeld(ui) && (Ui === this.focused && Ui.isConnected && !(0, ai.p)(Ui) && Ui.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Ui.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Ui)) : this.confirmRepeatKey = null)
      }
      backToStrip(ii) {
        const ui = this.focused;
        if (!(0, Pi.i)().menuBackToCategories) return !1;
        const Ui = null !== ui && void 0 !== ui && ui.isConnected ? this.tabStripNav.backToStrip(ui, this.getEnabledCandidates(ii), ii) : null;
        return Ui && this.setFocus(Ui, {
          byUser: !0
        }), null !== Ui
      }
      returnToOpener(ii) {
        const ui = this.lastActivatedKey;
        ui && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Ui;
          return null !== (Ui = this.getEnabledCandidates(ii).find((ii => (0, Ni.E)(ii) === ui))) && void 0 !== Ui ? Ui : null
        })))
      }
      activate(ii) {
        var ui;
        if ((0, se.d)(ii) || (0, Ni.I)(ii)) return;
        this.lastActivatedKey = null !== (ui = (0, Ni.E)(ii)) && void 0 !== ui ? ui : this.lastActivatedKey, this.lastActivated = ii, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ii);
        const Ui = this.layerRoot;
        if (Ui) {
          const ui = new Set(Ui.querySelectorAll(Ve)),
            ei = new Set(Ui.querySelectorAll(`[data-pad-initial-area], ${Ne}`)),
            Ri = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Ri;
            return (0, ai.o)(ii, Ui) ? null : null !== (Ri = this.pickDefault(Ui, {
              exclude: ui
            })) && void 0 !== Ri ? Ri : this.pickNewAreaStart(Ui, ei)
          }), 5e3, (() => ii.isConnected && (0, ai.p)(ii) && performance.now() - Ri < 6e4))
        }(0, Ni.e)(ii), (0, Ni.j)(ii)
      }
      handleDirections(ii, ui, Ui, ei) {
        const Ri = kU(ui.layer.kind) ? (0, vi.j)("chat") : null;
        for (const li of Zi.I) {
          this.dpadRepeats.get(li).update(ii.isHeld(li), Ui) && (li !== Ri || ii.wasPressed(li)) && this.move(ui.root, li, Ui, !0)
        }
        const Wi = ei ? (0, Zi.q)(ii.leftStick, (0, Pi.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          mi = this.stickRepeat.update((0, Zi.ob)(Wi), Ui);
        if (mi && this.move(ui.root, mi, Ui, !0), this.retryMove && Ui >= this.retryMove.atMs) {
          const {
            direction: ii
          } = this.retryMove;
          this.retryMove = null, this.move(ui.root, ii, Ui, !1)
        }
      }
      move(ii, ui, Ui, ei) {
        var Ri;
        let Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Ri = this.tabOpenWait) || void 0 === Ri ? void 0 : Ri.wait) && ui === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const mi = this.focused;
        if (!mi || !mi.isConnected) {
          const ui = this.pickInitial(ii);
          return void(ui && this.setFocus(ui, {
            byUser: !0
          }))
        }
        const li = "Left" === ui || "Right" === ui,
          Gi = li ? (0, se.d)(mi) : null;
        if (Gi) return void Gi.adjust("Left" === ui ? -1 : 1);
        const Ii = ii => null !== ii.closest("[data-pad-friends-column]"),
          vi = Ii(mi),
          Si = ce(mi),
          Pi = li || mi.closest(fe) ? null : (ii => {
            const ui = new Map;
            return Ui => {
              const ei = Ui.closest(fe);
              if (!ei) return !1;
              let Ri = ui.get(ei);
              if (void 0 === Ri) {
                const Ui = ce(ei);
                Ri = QU(ii, Ui) && (Ui.right <= ii.left || Ui.left >= ii.right), ui.set(ei, Ri)
              }
              return Ri
            }
          })(Si),
          Di = null !== mi.closest(Ee),
          Zi = this.getEnabledCandidates(ii).filter((ii => ii !== mi && (li || Ii(ii) === vi) && !(null !== Pi && void 0 !== Pi && Pi(ii)) && (Di || !ii.closest(Ee)))),
          Xi = Zi.map(ce),
          Qi = (0, gi.i)(mi, "y", ii),
          zi = (0, gi.m)(Qi);
        if (!Wi && !(0, gi.r)(Si, zi)) {
          const ii = Zi.filter(((ii, ui) => (0, gi.r)(Xi[ui], zi)));
          if (ii.length > 0) {
            const ui = {
              x: zi.left + zi.width / 2,
              y: zi.top + zi.height / 2
            };
            return void this.setFocus(ii[tU(ui, ii.map(ce))], {
              byUser: !0
            })
          }
        }
        const Yi = li ? ((ii, ui, Ui) => {
            const ei = ce(ii),
              Ri = ii.closest(fe),
              Wi = Ri ? ce(Ri) : null;
            return ui.map(((ui, mi) => {
              const li = Ui[mi];
              if (li.bottom > ei.top && li.top < ei.bottom) return !0;
              const Gi = ui.closest(fe);
              if (Ri && Wi) return Gi !== Ri && (null !== Gi || li.bottom <= Wi.top || li.top >= Wi.bottom);
              if (Gi) return !QU(ei, ce(Gi));
              let Ii = ii;
              for (let Ui = ii.parentElement; Ui && !Ui.contains(ui); Ui = Ui.parentElement) Ii = Ui;
              const vi = ce(Ii);
              return li.right > vi.left && li.left < vi.right
            }))
          })(mi, Zi, Xi) : void 0,
          di = li && !mi.closest(fe) ? (ii => ii.map((ii => !ii.closest(te))))(Zi) : void 0,
          si = ((ii, ui) => {
            const Ui = [];
            for (let Ri = ii; Ri; Ri = Ri.parentElement) Ui.push(Ri);
            const ei = new Map;
            return Ui.forEach(((ii, ui) => {
              ei.set(ii, Ui.length - 1 - ui)
            })), ui.map((ii => {
              for (let ui = ii; ui; ui = ui.parentElement) {
                const ii = ei.get(ui);
                if (void 0 !== ii) return ii
              }
              return -1
            }))
          })(mi, Zi),
          Oi = li ? "x" : "y",
          ti = (0, gi.i)(mi, Oi, ii);
        let Ti = zU(Si, Xi, ui, si, Yi, di);
        if (Ti >= 0 && ti && !ti.contains(Zi[Ti])) {
          const ii = Zi.flatMap(((ii, ui) => ti.contains(ii) ? [ui] : [])),
            Ui = ui => ui && ii.map((ii => ui[ii])),
            ei = zU(Si, ii.map((ii => Xi[ii])), ui, ii.map((ii => si[ii])), Ui(Yi), Ui(di));
          Ti = ei >= 0 ? ii[ei] : Ti
        }
        if (Ti >= 0) return void this.moveTo(mi, Zi[Ti], Zi, ii, ui, Wi);
        if (!ei) return;
        const qi = "Right" === ui || "Down" === ui ? 1 : -1;
        if (ti && (0, gi.c)(ti, Oi, qi)) {
          const ii = "y" === Oi ? ti.clientHeight : ti.clientWidth;
          (0, gi.u)(ti, Oi, qi * ii * .5), this.retryMove = {
            direction: ui,
            atMs: Ui + 80
          }
        }
      }
      moveTo(ii, ui, Ui, ei, Ri, Wi) {
        const mi = this.tabStripNav.findTabContent(ii, ui, ei);
        mi && "true" !== ii.dataset.padSelected ? this.openTab(ii, mi, ei, Ri) : Wi && !mi || this.setFocus(this.tabStripNav.redirect(ii, ui, Ui, ei), {
          byUser: !0
        })
      }
      openTab(ii, ui, Ui, ei) {
        (0, Ni.e)(ii), this.focusWhenFound((() => "true" !== ii.dataset.padSelected ? null : this.tabStripNav.pickContentStart(ui, this.getEnabledCandidates(Ui), Ui)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: ei
        }
      }
      enterTab(ii, ui, Ui, ei) {
        this.move(Ui, (ii => {
          const ui = [...ii.querySelectorAll(re)].filter((ui => ui.closest(ge) === ii));
          if (ui.length >= 2) {
            const ii = ui[0].getBoundingClientRect(),
              Ui = ui[1].getBoundingClientRect();
            return Math.abs(Ui.top - ii.top) > Math.abs(Ui.left - ii.left) ? "Right" : "Down"
          }
          const Ui = ii.getBoundingClientRect();
          return Ui.height > Ui.width ? "Right" : "Down"
        })(ui), ei, !1, !0), this.focused !== ii || this.pendingFocus || this.activate(ii)
      }
      handleScroll(ii, ui) {
        const Ui = (0, Zi.q)(ii.rightStick, .2);
        if (0 === Ui.x && 0 === Ui.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const ei = ii.dtMs / 1e3;
        for (const Wi of ["x", "y"]) {
          var Ri;
          const ii = Ui[Wi];
          if (0 === ii) continue;
          const mi = null !== (Ri = (0, gi.i)(this.focused, Wi, ui.root)) && void 0 !== Ri ? Ri : (0, gi.e)(ui.root, Wi);
          if (!mi) continue;
          const li = Math.sign(ii) * ii * ii * 1500 * ei + this.scrollRemainder[Wi],
            Gi = Math.trunc(li);
          this.scrollRemainder[Wi] = li - Gi, 0 !== Gi && ((0, gi.u)(mi, Wi, Gi), this.scrolledInLayer = !0)
        }
      }
    };
    var ae = Ui(12635);
    var Ae = Ui(13197),
      Me = Ui(13199);
    const be = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Je = {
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
          ...be,
          minIntervalMs: 1e3
        },
        preview: {
          ...be,
          minIntervalMs: 0
        }
      };
    const we = new class {
        constructor(ii) {
          this.deps = ii, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ii => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ii))
          }
        }
        play(ii, ui) {
          const Ui = Je[ii];
          if (!this.deps.isVibrationOn() || Ui.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const ei = this.lastPlayedMs[ii];
          if (void 0 !== ei && ui - ei < Ui.minIntervalMs) return !1;
          const Ri = this.deps.getActuator();
          if (!Ri) return !1;
          this.lastPlayedMs[ii] = ui;
          const {
            duration: Wi,
            strongMagnitude: mi,
            weakMagnitude: li
          } = Ui;
          try {
            Ri.playEffect("dual-rumble", {
              duration: Wi,
              strongMagnitude: mi,
              weakMagnitude: li
            }).catch(this.logFailure)
          } catch (Gi) {
            this.logFailure(Gi)
          }
          return !0
        }
      }({
        getActuator: () => (ii => {
          const ui = null === ii || void 0 === ii ? void 0 : ii.vibrationActuator;
          return "function" === typeof(null === ui || void 0 === ui ? void 0 : ui.playEffect) ? ui : null
        })(mi.e.getActiveGamepad()),
        isVibrationOn: () => (0, Pi.i)().vibration,
        isPadInUse: Di.l
      }),
      Be = ii => {
        we.play(ii, performance.now())
      };
    var pe = Ui(12643),
      Le = Ui(6083),
      Ce = Ui(785),
      iR = Ui(45),
      uR = Ui(1198);
    class UR {
      constructor(ii) {
        this.deps = ii
      }
      check() {
        let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ui = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!ui) return "skipped";
        const Ui = ii ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Ui || this.deps.readReportedVisitId() === Ui ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Ui), this.deps.report(ui, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const eR = "controllerUsageReportedVisit";
    var RR = Ui(1803),
      WR = Ui(2365),
      mR = Ui(1928),
      lR = Ui(1521);
    const GR = ii => ({
        translationKey: `controller:${ii}`
      }),
      IR = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: GR("padButtonView"),
        Menu: GR("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: GR("padButtonDpadUp"),
        Down: GR("padButtonDpadDown"),
        Left: GR("padButtonDpadLeft"),
        Right: GR("padButtonDpadRight"),
        Home: GR("padButtonHome"),
        LeftStick: GR("padButtonLeftStick"),
        RightStick: GR("padButtonRightStick")
      },
      vR = {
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
          View: GR("padButtonCreate"),
          Menu: GR("padButtonOptions")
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
      SR = (ii, ui) => {
        var Ui;
        const ei = null !== (Ui = vR[ii][ui]) && void 0 !== Ui ? Ui : IR[ui];
        return "string" === typeof ei ? ei : (0, Ri.C)(lR.d.get().getCurrentLanguageCode(), ei.translationKey)
      },
      PR = ii => {
        let {
          glyph: ui,
          family: Ui,
          className: ei
        } = ii;
        const Ri = (0, Di.A)(),
          Wi = null !== Ui && void 0 !== Ui ? Ui : Ri,
          mi = (0, pe.e)(Wi, ui);
        return (0, ni.jsx)("span", {
          className: ji()("ControllerGlyph", ei),
          role: "img",
          "aria-label": SR(Wi, ui),
          style: {
            "--pad-glyph-mask": `url(${mi})`,
            "--pad-glyph-aspect": (0, pe.b)(Wi, ui)
          }
        })
      };
    var DR = Ui(2579);
    const ZR = ii => {
      let {
        action: ui
      } = ii;
      const {
        t: Ui
      } = (0, Ri.H)();
      switch (ui.kind) {
        case "reload":
          return (0, ni.jsx)("span", {
            children: Ui("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, ni.jsx)(DR.b, {
            text: ui.description ? [{
              icon: ui.icon
            }, ` ${ui.description}`] : [{
              icon: ui.icon
            }]
          });
        case "touchButton":
          return (0, ni.jsx)(DR.b, {
            text: ui.label
          })
      }
    };
    var XR = Ui(13202);
    const QR = ii => {
      let {
        hold: ui
      } = ii;
      return (0, ni.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${ui.holdMs}ms`
        },
        children: (0, ni.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, ui.id)
    };
    var zR = Ui(13223),
      YR = Ui(13227),
      dR = Ui(13235),
      sR = Ui(13219);
    const OR = () => {
        const {
          gameState: ii
        } = (0, Gi.j)(["gameState"]), ui = (0, Di.x)(), [ei, Ri] = (0, ri.useState)(!1), [Wi, mi] = (0, ri.useState)(!1);
        return (0, ri.useEffect)((() => {
          "inGame" === ii && Ri(!0)
        }), [ii]), (0, ri.useEffect)((() => {
          if (!ei) return;
          let ii = null,
            ui = !1;
          return Promise.all([Ui.e(101), Ui.e(121), Ui.e(344), Ui.e(345), Ui.e(110), Ui.e(124), Ui.e(328)]).then((() => Ui(43917))).then((ii => ii.startWasmPadGameplay)).then((Ui => {
            ui || (ii = Ui())
          })).catch((ii => {
            console.error("Pad gameplay failed to load", ii), ui || mi(!0)
          })), () => {
            var Ui;
            ui = !0, null === (Ui = ii) || void 0 === Ui || Ui()
          }
        }), [ei]), (0, ri.useEffect)((() => {
          Wi && ui && (mi(!1), RR.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ii => {
            !0 === ii && (0, WR.reloadBloxd)()
          })))
        }), [Wi, ui]), (0, ni.jsxs)(ni.Fragment, {
          children: [(0, ni.jsx)(tR, {}), (0, ni.jsx)(TR, {}), (0, ni.jsx)(qR, {})]
        })
      },
      tR = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Di.x)(), {
          gameState: Ui,
          isUiHidden: ei
        } = (0, Gi.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Wi
        } = (0, Pi.r)(), mi = (0, XR.k)(), li = (0, XR.n)(), [Ii, Si] = (0, ri.useState)(dR.d);
        return (0, mR.h)(sR.o, Si), !ui || Wi || ei || "inGame" !== Ui || !mi && !Ii ? null : (0, ni.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [mi && (0, ni.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ni.jsx)(PR, {
              glyph: (0, vi.j)("actionButton")
            }), (0, ni.jsx)(ZR, {
              action: mi
            }), li && (0, ni.jsx)("span", {
              className: "PadActionHintMore",
              children: ii("controller:gameplayActionWheelHint")
            })]
          }), Ii && (0, ni.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ni.jsx)(PR, {
              glyph: (0, vi.j)("pickBlock")
            }), (0, ni.jsx)("span", {
              children: ii("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      TR = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Di.x)(), {
          gameState: Ui,
          isUiHidden: ei
        } = (0, Gi.j)(["gameState", "isUiHidden"]), [Wi, mi] = (0, ri.useState)(zR.d);
        return (0, mR.h)(sR.m, mi), ui && !ei && "inGame" === Ui && Wi ? (0, ni.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, ni.jsx)("span", {
            children: ii("controller:gameplayDropStack")
          }), (0, ni.jsx)(QR, {
            hold: Wi
          })]
        }) : null
      },
      qR = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Di.x)(), {
          gameState: Ui,
          isUiHidden: ei
        } = (0, Gi.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Wi
        } = (0, Pi.r)(), [mi, li] = (0, ri.useState)(YR.b);
        return (0, mR.h)(sR.k, li), ui && !ei && "inGame" === Ui && mi ? (0, ni.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Wi && (0, ni.jsx)(PR, {
            glyph: (0, vi.j)("attack")
          }), (0, ni.jsx)("span", {
            children: ii("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var hR = Ui(13241),
      gR = Ui(4538),
      rR = Ui(12614);
    const kR = ii => ii && !(0, hR.e)(RU.e.get("shopInfo")),
      jR = () => {
        const ii = "inGame" === (0, Gi.j)(["gameState"]).gameState;
        return (0, gR.k)("shopInfo", (() => {
          (0, rR.j)(kR(ii))
        })), (0, ri.useEffect)((() => {
          (0, rR.j)(kR(ii))
        }), [ii]), null
      },
      nR = () => {
        const {
          t: ii
        } = (0, Ri.H)(), {
          hideButtonHints: ui
        } = (0, Pi.r)();
        (0, Di.A)();
        const Ui = (0, nu.i)();
        return (0, ri.useEffect)((() => (() => {
          const ii = Si.e.register({
              name: "inventory",
              isActive: pu.isActive,
              onFrame: pu.onFrame,
              onDeactivate: pu.onDeactivate,
              wakePressActs: pu.wakePressActs
            }),
            ui = ii => {
              pu.noteRealPointer(ii), pu.shouldBlockRealPointer(ii) && ii.stopPropagation()
            };
          for (const mi of Lu) window.addEventListener(mi, ui, !0);
          const Ui = (0, xi.f)((() => {
              "inventory" !== Si.e.getActiveConsumerName() && pu.forgetSurface()
            })),
            ei = ii => {
              const ui = ii.target;
              (0, Di.l)() && (0, ci.j)(ui) && ui.closest(Zu) && (0, xi.e)() && (0, xi.m)(ui)
            };
          document.addEventListener("focusout", ei, !0);
          const {
            invalidate: Ri,
            onScroll: Wi
          } = pu.targets;
          return document.addEventListener("scroll", Wi, !0), window.addEventListener("resize", Ri), () => {
            ii(), Ui();
            for (const ii of Lu) window.removeEventListener(ii, ui, !0);
            document.removeEventListener("scroll", Wi, !0), document.removeEventListener("focusout", ei, !0), window.removeEventListener("resize", Ri), pu.targets.disconnect()
          }
        })()), []), (0, ni.jsxs)(ni.Fragment, {
          children: [(0, ni.jsx)(fi, {
            placer: pu.ring,
            className: "InventorySlotCursorRing"
          }), Ui.showing && !ui && (0, ni.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Fi(Ui).map((ui => {
              let {
                actions: ei,
                labelKey: Ri
              } = ui;
              return (0, ni.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [ei.map((ii => (0, ni.jsx)(PR, {
                  glyph: (0, vi.j)(ii)
                }, ii))), (0, ni.jsx)("span", {
                  children: ii(`controller:${Ri}`)
                }), "inventoryDrop" === Ri && Ui.dropStackHold && (0, ni.jsx)(QR, {
                  hold: Ui.dropStackHold
                })]
              }, Ri)
            }))
          })]
        })
      },
      VR = [{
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
      HR = ii => Array.from(ii).map((ii => ({
        type: "char",
        char: ii,
        width: 1
      }))),
      ER = function(ii) {
        return {
          type: "command",
          command: ii,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      fR = [ER("page", 2), ER("otherPage"), ER("caretLeft"), ER("space", 3), ER("caretRight"), ER("close", 1.5), ER("submit", 1.5)],
      NR = [ER("page", 2), ER("otherPage"), ER("caretLeft"), ER("space", 2), ER("caretRight"), ER("newline"), ER("close", 1.5), ER("submit", 1.5)],
      yR = [
        [...HR("1234567890"), ER("backspace")], HR("qwertyuiop/"), HR("asdfghjkl'?"), [ER("shift", 2), ...HR("zxcvbnm,.")]
      ],
      KR = [
        [...HR("1234567890"), ER("backspace")], HR("!@#$%^&*()/"), HR('-_=+[]{};:"'), HR("~`|\\<>'\u20ac\xa3,.")
      ],
      cR = {
        letters: yR,
        accents: [
          [...HR("1234567890"), ER("backspace")], HR("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), HR("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [ER("shift", 2), ...HR("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: KR
      },
      oR = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      FR = (ii, ui) => "letters" === ii ? ui ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ii ? "symbols" : "accents"
      },
      xR = function(ii, ui) {
        const Ui = ((ii, ui) => [...cR[ii], ui ? NR : fR])(ii, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === ui) return Ui;
        const ei = Math.min(2, aR(Ui[0]) / ui);
        return [Array.from({
          length: ui
        }, ((ii, ui) => ({
          type: "phrase",
          phraseIndex: ui,
          width: ei
        }))), ...Ui]
      },
      aR = ii => ii.reduce(((ii, ui) => ii + ui.width), 0),
      AR = ii => Math.max(...ii.map(aR)),
      MR = (ii, ui) => {
        const Ui = ii[ui.row];
        let ei = (AR(ii) - aR(Ui)) / 2;
        for (let Ri = 0; Ri < ui.col; Ri++) ei += Ui[Ri].width;
        return ei + Ui[ui.col].width / 2
      },
      bR = (ii, ui, Ui) => {
        let ei = 0,
          Ri = 1 / 0;
        for (let Wi = 0; Wi < ii[ui].length; Wi++) {
          const mi = Math.abs(MR(ii, {
            row: ui,
            col: Wi
          }) - Ui);
          mi < Ri - 1e-9 && (ei = Wi, Ri = mi)
        }
        return ei
      },
      JR = (ii, ui) => {
        const Ui = Math.max(0, Math.min(ii.length - 1, ui.row));
        return {
          row: Ui,
          col: Math.max(0, Math.min(ii[Ui].length - 1, ui.col))
        }
      },
      wR = (ii, ui, Ui) => "once" === ii && ui - Ui <= 400 ? "caps" : "off" === ii ? "once" : "off",
      BR = (ii, ui) => "once" === ii && (ii => ii.toLowerCase() !== ii.toUpperCase())(ui) ? "off" : ii,
      pR = (ii, ui, Ui) => {
        if ("symbols" === ui || "off" === Ui) return ii;
        const ei = ii.toUpperCase();
        return 1 === ei.length ? ei : ii
      };
    var LR = Ui(13106),
      CR = Ui(13258);
    const iW = {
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
      uW = ["eI", "nameTag"],
      UW = ii => {
        const ui = ii.target instanceof HTMLTextAreaElement && !uW.includes(ii.kind);
        return xR(ii.page, "chat" === ii.kind ? CR.g.length : 0, ui)
      },
      eW = ii => {
        const ui = ii.getBoundingClientRect(),
          Ui = window.innerHeight,
          ei = ui.top + ui.height / 2 < Ui / 2 ? "bottom" : "top",
          Ri = "bottom" === ei ? Ui - ui.bottom - 6 : ui.top - 6;
        return {
          placement: ei,
          maxHeightPx: Math.min(.46 * Ui, Math.max(.3 * Ui, Ri))
        }
      },
      RW = ii => {
        (0, hU.g)(ii) ? (0, hU.c)().close(): (xe.noteChosenStop(ii), ii.blur())
      };
    class WW {
      constructor(ii) {
        this.host = ii, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ii, ui) {
        this.phraseTexts = ii, this.phrasesFill = ui
      }
      pressKey(ii) {
        const ui = this.host.getState(),
          Ui = UW(ui),
          ei = Ui[ii.row][ii.col];
        this.host.setState({
          ...ui,
          focus: ii,
          preferredX: MR(Ui, ii)
        }), "char" === ei.type ? this.typeChar(ei.char) : "command" === ei.type ? this.runCommand(ei.command) : this.sendPhrase(ei.phraseIndex)
      }
      runCommand(ii) {
        const ui = this.host.getState();
        switch (ii) {
          case "backspace":
            (0, ci.d)(ui.target);
            break;
          case "space":
            (0, ci.f)(ui.target, " ");
            break;
          case "newline":
            (0, ci.f)(ui.target, "\n");
            break;
          case "caretLeft":
            (0, ci.m)(ui.target, -1);
            break;
          case "caretRight":
            (0, ci.m)(ui.target, 1);
            break;
          case "shift": {
            const ii = performance.now();
            this.host.setState({
              ...ui,
              shift: wR(ui.shift, ii, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ii;
            break
          }
          case "page":
          case "otherPage": {
            const Ui = FR(ui.page, ui.accentsFirst)[ii];
            this.host.setState({
              ...ui,
              page: Ui,
              focus: JR(UW({
                ...ui,
                page: Ui
              }), ui.focus)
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
            (0, hU.g)(ui.target) && (0, hU.c)().selectNextChannel()
        }
      }
      submit() {
        var ii, ui;
        const {
          target: Ui
        } = this.host.getState();
        this.host.hide(), (0, hU.g)(Ui) ? (0, hU.c)().submit() : (xe.noteChosenStop(Ui), null === (ii = (ui = (0, hU.e)(Ui)).submit) || void 0 === ii || ii.call(ui), document.activeElement === Ui && Ui.blur())
      }
      close() {
        const {
          target: ii
        } = this.host.getState();
        this.host.hide(), RW(ii)
      }
      typeChar(ii) {
        const {
          target: ui,
          page: Ui,
          shift: ei
        } = this.host.getState();
        (0, ci.f)(ui, pR(ii, Ui, ei)), this.host.setState({
          ...this.host.getState(),
          shift: BR(ei, ii)
        })
      }
      sendPhrase(ii) {
        if (this.phrasesFill) {
          const {
            target: ui
          } = this.host.getState(), Ui = this.phraseTexts[ii];
          Ui && (ui.setSelectionRange(0, ui.value.length), (0, ci.f)(ui, Ui))
        } else CR.j.claim(performance.now()) && (this.host.hide(), (0, hU.c)().sendLine(this.phraseTexts[ii]))
      }
    }
    var mW = Ui(13130);
    const lW = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      GW = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class IW {
      constructor(ii, ui) {
        this.host = ii, this.editor = ui, this.lastDirection = null, this.navRepeat = new Zi.e((0, Xi.d)(lW)), this.commandRepeats = new Map(VR.filter((ii => {
          let {
            repeats: ui
          } = ii;
          return ui
        })).map((ii => {
          let {
            command: ui
          } = ii;
          return [ui, (0, Xi.d)(GW)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ii of this.commandRepeats.values()) ii.reset()
      }
      onVisibleFrame(ii) {
        const ui = performance.now();
        for (const {
            command: Ri,
            action: Wi
          }
          of VR) {
          const Ui = (0, vi.j)(Wi),
            ei = this.commandRepeats.get(Ri);
          if ((ei ? ei.update(ii.isHeld(Ui), ui) : ii.wasPressed(Ui)) && (this.editor.runCommand(Ri), !this.host.getState().visible)) return
        }
        if (ii.wasPressed((0, vi.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Ui = this.readNavDirection(ii);
        this.lastDirection = Ui;
        const ei = this.navRepeat.update(Ui, ui);
        ei && this.navigate(ei)
      }
      onHiddenFrame(ii, ui) {
        var Ui;
        if (ii.wasPressed((0, vi.j)("keyboardClose"))) return void RW(ui);
        const ei = (0, vi.j)("keyboardType");
        if (ii.wasPressed(ei)) return Si.e.consumeButton(ei), void this.host.open(ui);
        const Ri = this.readNavDirection(ii),
          Wi = null !== Ri && Ri !== this.lastDirection;
        if (this.lastDirection = Ri, !Wi || (0, hU.g)(ui)) return;
        const mi = (null === (Ui = (0, ue.d)()) || void 0 === Ui ? void 0 : Ui.root.contains(ui)) || null !== ui.closest(".EntireInventoryWrapper");
        RW(ui), mi && Si.e.handOffHeldInput()
      }
      navigate(ii) {
        const ui = this.host.getState();
        if ("Up" === ii && 0 === ui.focus.row && "chat" === ui.kind) return (0, hU.c)().stepHistory(), void this.host.setState({
          ...ui
        });
        const Ui = ((ii, ui, Ui, ei) => {
          if ("Left" === Ui || "Right" === Ui) {
            const ei = ii[ui.row].length,
              Ri = (ui.col + ("Right" === Ui ? 1 : -1) + ei) % ei,
              Wi = {
                row: ui.row,
                col: Ri
              };
            return {
              pos: Wi,
              preferredX: MR(ii, Wi)
            }
          }
          const Ri = (ui.row + ("Down" === Ui ? 1 : -1) + ii.length) % ii.length;
          return {
            pos: {
              row: Ri,
              col: bR(ii, Ri, ei)
            },
            preferredX: ei
          }
        })(UW(ui), ui.focus, ii, ui.preferredX);
        this.host.setState({
          ...ui,
          focus: Ui.pos,
          preferredX: Ui.preferredX
        })
      }
      readNavDirection(ii) {
        for (const ui of Zi.I)
          if (ii.isHeld(ui)) return ui;
        return (0, Zi.ob)((0, Zi.q)(ii.leftStick, (0, Pi.i)().moveDeadzone))
      }
    }
    const vW = ["Up", "Down", "Left", "Right"],
      SW = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const PW = new class {
      constructor() {
        this.state = iW, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new WW(this), this.padInput = new IW(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ii) {
        const ui = ii.visible !== this.state.visible;
        this.state = ii;
        for (const Ui of this.listeners) Ui();
        ui && Ii.h.dS(mW.d, ii.visible)
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      install() {
        const ii = Si.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, ci.j)(document.activeElement),
            onFrame: ii => {
              this.onFrame(ii)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ii => vW.includes(ii) || !this.state.visible && ii === (0, vi.j)("keyboardType")
          }),
          ui = ii => {
            const ui = ii.target;
            (0, ci.j)(ui) && (ui === this.pendingChatInput || (0, Di.l)() ? this.open(ui) : this.state.visible && ui !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Ui = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          ei = ii => {
            ii.isTrusted && this.state.visible && (ii => !ii.repeat && !SW.has(ii.key) && !(0, LR.e)(ii.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ii.key))(ii) && this.hide()
          },
          Ri = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...eW(this.state.target)
            })
          };
        document.addEventListener("focusin", ui, !0), document.addEventListener("focusout", Ui, !0), window.addEventListener("keydown", ei, !0), window.addEventListener("resize", Ri);
        const Wi = Ii.h.subscribe(sR.e, (() => {
            this.openChat()
          })),
          mi = Ii.h.subscribe(mW.e, (ii => {
            this.openForField(ii)
          }));
        return () => {
          ii(), document.removeEventListener("focusin", ui, !0), document.removeEventListener("focusout", Ui, !0), window.removeEventListener("keydown", ei, !0), window.removeEventListener("resize", Ri), Ii.h.unsubscribe(Wi), Ii.h.unsubscribe(mi), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ii = (0, hU.c)();
        ii ? document.activeElement !== ii.input ? (this.clearPendingChat(), this.pendingChatInput = ii.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ii.open()) : this.open(ii.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ii) {
        (0, ci.j)(ii) ? (document.activeElement !== ii && ii.focus(), document.activeElement === ii && this.open(ii)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ii)
      }
      open(ii) {
        var ui;
        if (this.clearPendingChat(), this.ownedField = ii, this.state.visible && this.state.target === ii) return;
        this.restoreInputMode(), (0, ci.p)(ii), this.savedInputMode = ii.getAttribute("inputmode"), ii.setAttribute("inputmode", "none");
        const Ui = {
          ...iW,
          visible: !0,
          target: ii,
          kind: (0, hU.g)(ii) ? "chat" : null !== (ui = (0, hU.e)(ii).kind) && void 0 !== ui ? ui : null,
          accentsFirst: (ei = lR.d.get().getCurrentLanguageCode(), oR.has(ei)),
          ...eW(ii)
        };
        var ei;
        const Ri = UW(Ui),
          Wi = ((ii, ui) => {
            for (let Ui = 0; Ui < ii.length; Ui++) {
              const ei = ii[Ui].findIndex((ii => "char" === ii.type && ii.char === ui));
              if (-1 !== ei) return {
                row: Ui,
                col: ei
              }
            }
            return null
          })(Ri, "q");
        this.padInput.reset(), this.setState({
          ...Ui,
          focus: Wi,
          preferredX: MR(Ri, Wi)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(iW))
      }
      onFrame(ii) {
        if (this.releaseLostField()) return;
        const ui = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ii) : (0, ci.j)(ui) && this.padInput.onHiddenFrame(ii, ui)
      }
      releaseLostField() {
        const ii = this.ownedField;
        return !(null === ii || ii.isConnected && document.activeElement === ii) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ii
        } = this.state;
        ii && (null === this.savedInputMode ? ii.removeAttribute("inputmode") : ii.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var DW = Ui(13265),
      ZW = Ui(5928),
      XW = Ui(1557);
    const QW = new Map(VR.map((ii => {
        let {
          command: ui,
          action: Ui
        } = ii;
        return [ui, Ui]
      }))),
      zW = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      YW = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        eI: "controller:keyboardTargetBookTitle"
      },
      dW = ii => {
        const ui = (() => {
          const [, ii] = (0, ri.useReducer)((ii => ii + 1), 0);
          return ii
        })();
        (0, ri.useEffect)((() => {
          if (!ii) return;
          const Ui = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Ri of Ui) ii.addEventListener(Ri, ui);
          document.addEventListener("selectionchange", ui);
          const ei = new MutationObserver(ui);
          return ei.observe(ii, {
            attributeFilter: ["placeholder"]
          }), () => {
            ei.disconnect();
            for (const ei of Ui) ii.removeEventListener(ei, ui);
            document.removeEventListener("selectionchange", ui)
          }
        }), [ii, ui])
      },
      sW = ii => {
        ii.preventDefault()
      },
      OW = ii => {
        "mouse" !== ii.pointerType && ii.preventDefault()
      },
      tW = () => {
        var ii;
        const {
          t: ui
        } = (0, Ri.H)(), Ui = (() => {
          const [ii, ui] = (0, ri.useState)(PW.getState());
          return (0, ri.useEffect)((() => PW.subscribe((() => {
            ui(PW.getState())
          }))), []), ii
        })(), ei = (0, Di.x)(), Wi = (0, ri.useRef)(null);
        (0, Pi.r)(), (0, Di.A)(), (0, ri.useEffect)((() => {
          const ii = PW.install(),
            ui = null;
          return () => {
            ii(), null === ui || void 0 === ui || ui()
          }
        }), []);
        const mi = (0, DW.n)(),
          li = Ui.visible && "chat" === Ui.kind ? Ui.target : null;
        dW(li);
        const Gi = null !== (ii = null === li || void 0 === li ? void 0 : li.value) && void 0 !== ii ? ii : "",
          Ii = (0, CR.c)(Gi, Gi.startsWith("/") ? (0, ZW.e)() : [], CR.g.length),
          Si = Gi.startsWith("/"),
          Zi = Si ? CR.g.map(((ii, ui) => {
            var Ui;
            return null !== (Ui = Ii[ui]) && void 0 !== Ui ? Ui : ""
          })) : mi;
        if ((0, ri.useEffect)((() => {
            PW.editor.setPhraseRow(Zi, Si)
          })), (0, ri.useEffect)((() => {
            const ii = Wi.current;
            if (ii) return ii.addEventListener("touchstart", sW, {
              passive: !1
            }), () => {
              ii.removeEventListener("touchstart", sW)
            }
          }), [Ui.visible]), !Ui.visible) return null;
        const Xi = UW(Ui),
          Qi = AR(Xi),
          zi = ii => "char" === ii.type ? pR(ii.char, Ui.page, Ui.shift) : "phrase" === ii.type ? Zi[ii.phraseIndex] : (ii => {
            switch (ii) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Ui.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return zW[FR(Ui.page, Ui.accentsFirst)[ii]];
              case "space":
                return ui("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return ui("chat" === Ui.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ii.command),
          Yi = ii => {
            PW.editor.pressKey(ii)
          };
        return (0, ni.jsxs)(XW.e, {
          level: 3,
          ref: Wi,
          className: ji()(hU.l, "top" === Ui.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Ui.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Xi.length,
            "--pad-keyboard-height": `${Ui.maxHeightPx}px`
          },
          onPointerDown: OW,
          onMouseDown: sW,
          children: [(0, ni.jsx)(TW, {
            target: Ui.target,
            label: Ui.kind ? ui(YW[Ui.kind]) : Ui.target.placeholder || ui("controller:keyboardTargetText")
          }), (0, ni.jsx)("div", {
            className: "PadKeyboardRows",
            children: Xi.map(((ii, ui) => (0, ni.jsx)("div", {
              className: ji()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ii[0].type
              }),
              children: ii.map(((ii, Ri) => {
                const Wi = ei && Ui.focus.row === ui && Ui.focus.col === Ri,
                  mi = "command" === ii.type ? QW.get(ii.command) : void 0;
                return (0, ni.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ii.width / Qi * 100 + "%"
                  },
                  children: (0, ni.jsxs)(XW.e, {
                    level: 2,
                    className: ji()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Wi,
                      PadKeyboardKeyCommand: "command" === ii.type,
                      PadKeyboardKeyPhrase: "phrase" === ii.type,
                      PadKeyboardKeyActive: "command" === ii.type && "shift" === ii.command && "off" !== Ui.shift,
                      PadKeyboardKeySubmit: "command" === ii.type && "submit" === ii.command
                    }),
                    role: "button",
                    onClick: () => {
                      Yi({
                        row: ui,
                        col: Ri
                      })
                    },
                    onTouchEnd: ii => {
                      var Ui, ei;
                      ii.preventDefault(), Ui = ii.changedTouches[0], ei = ii.currentTarget.getBoundingClientRect(), Ui && Ui.clientX >= ei.left && Ui.clientX <= ei.right && Ui.clientY >= ei.top && Ui.clientY <= ei.bottom && Yi({
                        row: ui,
                        col: Ri
                      })
                    },
                    children: [(0, ni.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: zi(ii)
                    }), ei && mi && (0, ni.jsx)(PR, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, vi.j)(mi)
                    })]
                  })
                }, Ri)
              }))
            }, ui)))
          })]
        })
      },
      TW = ii => {
        let {
          target: ui,
          label: Ui
        } = ii;
        dW(ui);
        const ei = (0, ri.useRef)(null),
          Ri = (0, ri.useRef)(null),
          Wi = ui instanceof HTMLTextAreaElement;
        (0, ri.useLayoutEffect)((() => {
          const ii = ei.current,
            ui = Ri.current;
          Wi ? ii.scrollTop = ui.offsetTop - ii.clientHeight / 2 : ii.scrollLeft = ui.offsetLeft - ii.clientWidth / 2
        }));
        const {
          value: mi,
          start: li,
          end: Gi
        } = (0, ci.r)(ui), Ii = "password" === ui.type ? "\u2022".repeat(mi.length) : mi;
        return (0, ni.jsxs)(XW.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, ni.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Ui
          }), (0, ni.jsxs)("div", {
            ref: ei,
            className: ji()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Wi
            }),
            children: [(0, ni.jsx)("span", {
              children: Ii.slice(0, li)
            }), (0, ni.jsx)("span", {
              ref: Ri,
              className: "PadKeyboardCaret"
            }), li !== Gi && (0, ni.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Ii.slice(li, Gi)
            }), (0, ni.jsx)("span", {
              children: Ii.slice(Gi)
            }), 0 === Ii.length && ui.placeholder && ui.placeholder !== Ui && (0, ni.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: ui.placeholder
            })]
          })]
        })
      };
    var qW = Ui(1859),
      hW = Ui(6722);
    const gW = function() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return ui.map(vi.j)
      },
      rW = (ii, ui) => {
        const Ui = xU(ii);
        return Ui ? [{
          glyphs: [Ui],
          labelKey: ui
        }] : []
      },
      kW = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      jW = "--pad-hint-bar-clearance",
      nW = "[data-pad-hint-bar-avoid]",
      VW = ii => {
        const ui = [];
        for (const Ui of ii)(0, ai.m)(Ui) && ui.push(Ui.getBoundingClientRect());
        return ui
      },
      HW = ii => {
        if (!ii) return null;
        const ui = (0, ue.d)(),
          Ui = ui ? VW(((ii, ui) => {
            const Ui = ii.closest(nW);
            return Ui ? [Ui] : ("popup" === ui ? document : ii).querySelectorAll(nW)
          })(ui.root, ui.layer.kind)) : [],
          ei = !ui || ui.root.hasAttribute("data-pad-shows-hud");
        if (((0, hW.j)(null === ui || void 0 === ui ? void 0 : ui.layer.kind, (0, hW.m)()) || ei) && Ui.push(...VW(document.querySelectorAll(kW.join(",")))), 0 === Ui.length) return null;
        const {
          width: Ri,
          height: Wi
        } = ii.getBoundingClientRect(), mi = window.innerHeight - 8, li = (0, hW.r)(mi, {
          width: Ri,
          height: Wi
        }, window.innerWidth / 2, Ui, 8);
        return li === mi ? null : Math.round(window.innerHeight - li)
      },
      EW = ii => {
        const ui = document.documentElement.style,
          Ui = ii ? `${Math.round(window.innerHeight-ii.getBoundingClientRect().top)}px` : "";
        ui.getPropertyValue(jW) !== Ui && (Ui ? ui.setProperty(jW, Ui) : ui.removeProperty(jW))
      },
      fW = () => {
        const {
          t: ii
        } = (0, Ri.H)(), {
          hideButtonHints: ui
        } = (0, Pi.r)(), Ui = (0, Di.x)(), [ei, Wi] = (0, ri.useState)(!1), [mi, Ii] = (0, ri.useState)([]), [Xi, Qi] = (0, ri.useState)(null), zi = (0, ri.useRef)(null), Yi = (0, ri.useRef)(null);
        (0, mR.h)(mW.d, (ii => {
          Wi(ii)
        })), (0, mR.h)(hW.q, (() => {
          var ii;
          null === (ii = Yi.current) || void 0 === ii || ii.call(Yi)
        }));
        const di = Ui && !ui && !ei;
        return (0, ri.useEffect)((() => {
          if (!di) return;
          let ii = null;
          const ui = () => {
            const ui = (() => {
                var ii;
                const ui = Si.e.getActiveConsumerName(),
                  Ui = (0, hW.h)();
                if (Ui) {
                  const ii = (0, vi.j)(Ui),
                    ui = "emoteWheel" === Ui && "wheel" === (0, Pi.i)().emoteButton || !(0, Zi.O)(Si.e.getLastFrame().values, ii) ? {
                      glyphs: gW("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ii],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, vi.D)(ii)],
                    labelKey: "controller:wheelChoose"
                  }, ui, {
                    glyphs: gW("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const ei = (0, ue.d)();
                if (!ei || "focus" !== ui && "cursor" !== ui) return (0, hW.d)(vi.j);
                const Ri = [],
                  Wi = {
                    glyphs: gW("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  mi = (0, Ni.y)(ei.root),
                  li = mi ? !(0, ai.p)(mi) : Boolean(ei.layer.close),
                  Ii = !mi && ei.layer.closeLabelKey ? ei.layer.closeLabelKey : Wi.labelKey,
                  Di = li ? [{
                    ...Wi,
                    labelKey: Ii
                  }] : [],
                  Xi = kU(ei.layer.kind) ? [{
                    glyphs: gW("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === ui) return Ri.push({
                  glyphs: gW("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Ri.push({
                  glyphs: gW("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Ri.push(...Di), Ri.push(...Xi), Ri.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Xe() && Ri.push({
                  glyphs: gW("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Ri;
                const Qi = xe.getFocused();
                Qi && (0, se.d)(Qi) ? Ri.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Qi && (0, Ni.I)(Qi) ? Ri.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : Ri.push({
                  glyphs: gW("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const zi = Qi ? null === (ii = vU(Qi)) || void 0 === ii ? void 0 : ii.dataset.padSecondary : void 0;
                zi && Ri.push({
                  glyphs: gW("menuSecondary"),
                  labelKey: zi
                }), Ri.push(...null !== Qi && void 0 !== Qi && Qi.closest("[data-pad-friends-column]") ? [Wi] : Di), Ri.push(...Xi);
                const Yi = "home" === ei.layer.kind;
                if (bU(ei.root) || !EU(ei.root) && !JU(ei) ? Yi && Ri.push({
                    glyphs: gW("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : Ri.push({
                    glyphs: gW("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Yi && (Ri.push(...rW("inventory", "controller:menusFriends")), zi || Ri.push({
                    glyphs: gW("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), Ri.push(...rW("pause", "general:menu")), Ri.push(...rW("leaderboard", "controller:menusNotifications"))), "inGame" === Gi.c.get("gameState") && "popup" !== ei.layer.kind && (0, uU.t)()) {
                  const ii = (0, eU.o)(UU.h.stack()) && MU();
                  Ri.push(...rW("leaderboard", ii ? "controller:menusLobby" : "controller:menusClose"))
                }
                return Ri.push({
                  glyphs: gW("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Ri
              })(),
              Ui = HW(zi.current),
              ei = ((ii, ui) => `${ii.map((ii=>`${ii.glyphs.join("+")}:${ii.labelKey}`)).join("|")}@${ui}`)(ui, Ui);
            ei !== ii && (ii = ei, (0, li.unstable_batchedUpdates)((() => {
              Ii(ui), Qi(Ui)
            }))), EW(zi.current)
          };
          ui(), Yi.current = ui;
          const Ui = requestAnimationFrame(ui),
            ei = setInterval(ui, 150);
          return () => {
            Yi.current = null, cancelAnimationFrame(Ui), clearInterval(ei), EW(null)
          }
        }), [di]), (0, ri.useLayoutEffect)((() => {
          if (!di) return;
          if (0 === mi.length) return void EW(null);
          const ii = HW(zi.current);
          ii === Xi ? EW(zi.current) : Qi(ii)
        }), [di, mi, Xi]), di && 0 !== mi.length ? (0, ni.jsx)("div", {
          ref: zi,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Xi ? void 0 : {
            bottom: Xi
          },
          "aria-hidden": !0,
          children: mi.map((ui => (0, ni.jsxs)("div", {
            className: "PadButtonHint",
            children: [ui.glyphs.map((ii => (0, ni.jsx)(PR, {
              glyph: ii,
              className: "PadButtonHintGlyph"
            }, ii))), (0, ni.jsx)("span", {
              children: ii(ui.labelKey)
            })]
          }, ui.labelKey)))
        }) : null
      };
    var NW = Ui(7205);
    const yW = [ai.e, "label", "[data-pad-slider]"].join(","),
      KW = "data-pad-cursor-probe",
      cW = ii => {
        var ui;
        const Ui = (ii => {
          const ui = [];
          for (let ei = ii; ei && ei !== document.body && ei !== document.documentElement && (ui.push(ei), !(ui.length > 8)); ei = ei.parentElement);
          const Ui = document.documentElement.classList.contains(Di.p) ? ui[ui.length - 1] : void 0;
          null === Ui || void 0 === Ui || Ui.setAttribute(KW, "");
          try {
            return ui.map((ii => ({
              element: ii,
              cursor: getComputedStyle(ii).cursor
            })))
          } finally {
            null === Ui || void 0 === Ui || Ui.removeAttribute(KW)
          }
        })(ii);
        if ("pointer" !== (null === (ui = Ui[0]) || void 0 === ui ? void 0 : ui.cursor)) return null;
        let ei = 0;
        for (; ei + 1 < Ui.length && "pointer" === Ui[ei + 1].cursor;) ei++;
        return Ui[ei].element
      },
      oW = (ii, ui, Ui, ei) => {
        const Ri = ei.root.contains(ii) ? ei.root : null;
        for (let Wi = ii; Wi && Wi !== document.body && Wi !== document.documentElement; Wi = Wi.parentElement) {
          if (Wi instanceof HTMLElement && (0, gi.o)(Wi, ui) && (0, gi.c)(Wi, ui, Ui)) return Wi;
          if (Wi === Ri) break
        }
        return "home" === ei.layer.kind || "gamePage" === ei.layer.kind ? ((ii, ui) => {
          const Ui = document.scrollingElement;
          return Ui instanceof HTMLElement && ![document.documentElement, document.body].some((ui => {
            const Ui = getComputedStyle(ui),
              ei = "y" === ii ? Ui.overflowY : Ui.overflowX;
            return "hidden" === ei || "clip" === ei
          })) && (0, gi.c)(Ui, ii, ui) ? Ui : null
        })(ui, Ui) : null
      };
    const FW = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Xi.d)(Zi.z), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ii = Si.e.register({
              name: "cursor",
              isActive: () => "cursor" === Qe(),
              onFrame: ii => {
                this.onFrame(ii)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ii => (0, Si.f)(ii) || ii === (0, vi.j)("menuConfirm") && (0, Ni.J)((0, Di.d)())
            }),
            ui = (0, ue.g)((ii => {
              const ui = ii.getRoot();
              ui && this.layerPoints.delete(ui), ui === this.layerRoot && (this.layerRoot = null)
            })),
            Ui = Ii.h.subscribe("appManagerUpdated|activeInputDevice", (ii => {
              "gamepad" !== ii && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ii(), ui(), Ii.h.unsubscribe(Ui), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Di.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.dS()
        }
        activate(ii) {
          this.active = !0, this.hidden = !1;
          const ui = Pe();
          !ui || ui.root && ui.root !== ii.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ii), this.jumpTo(ui.point))
        }
        jumpTo(ii) {
          this.state = {
            x: ii.x,
            y: ii.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.dS())
        }
        onFrame(ii) {
          const ui = (0, ue.d)();
          if (!ui) return;
          if (this.active || this.activate(ui), this.followPage(ui)) return;
          this.followLayer(ui);
          const Ui = ii.wokeDevice ? (0, Di.d)() : null;
          if (Ui && this.jumpTo(Ui), !(0, Di.l)()) return void this.hide();
          const ei = (0, vi.j)("menuToggleCursor");
          if (ii.wasPressed(ei)) return Si.e.consumeButton(ei), void Se(this.getHandoff(null));
          if (this.handBackToFocus(ii)) return;
          const Ri = (0, vi.j)("menuConfirm"),
            Wi = (0, vi.j)("menuSecondary");
          if (ii.wasPressed((0, vi.j)("menuBack"))) return (0, Ni.k)(ui.root) || (0, Ni.g)(ui.root) || (0, ue.b)(), void this.dS();
          if (pU(null, ii, ui)) return ii.wasReleased(Ri) && this.press && (this.updateHit(!1), this.updateConfirm(ii, Ri)), void this.dS();
          if (document.pointerLockElement) return void this.hide();
          const mi = ze() ? {
              x: 0,
              y: 0
            } : (ii => {
              const ui = (ii, ui) => (ii ? 1 : 0) - (ui ? 1 : 0);
              return {
                x: ui(ii.isHeld("Right"), ii.isHeld("Left")),
                y: ui(ii.isHeld("Down"), ii.isHeld("Up"))
              }
            })(ii),
            li = (0, Pi.i)().moveDeadzone,
            Gi = ((ii, ui) => {
              const Ui = (0, Zi.q)(ii, si(ui));
              return Math.hypot(Ui.x, Ui.y)
            })(ii.leftStick, li) > 0 || 0 !== mi.x || 0 !== mi.y;
          if (this.hidden) {
            const ui = ii.wasPressed(Ri),
              Ui = ii.wasPressed(Wi);
            if (!Gi && !Ti(ii.rightStick) && !ui && !Ui && !ii.wokeDevice) return void this.dS();
            if (this.hidden = !1, this.updateHit(!1), ui || Ui) return ui && (this.press = {
              kind: "ignored"
            }, ii.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.dS()
          }
          this.movePendingPageStart(Gi);
          const Ii = this.getPoint();
          this.state = ti(this.state, {
            stick: ii.leftStick,
            moveDeadzone: li,
            dpad: mi,
            dtMs: ii.dtMs,
            cursorSpeedPercent: (0, Pi.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Xi = this.state.x !== Ii.x || this.state.y !== Ii.y,
            Qi = [Ri, Wi].some((ui => ii.wasPressed(ui) || ii.wasReleased(ui)));
          (Xi || Qi || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Xi), this.updateConfirm(ii, Ri), this.updateSecondary(ii, Wi), this.updateScroll(ii, ui), this.dS()
        }
        followPage(ii) {
          const ui = "home" === ii.layer.kind || "gamePage" === ii.layer.kind,
            Ui = this.page;
          if (this.page = ui ? {
              key: (0, ue.n)(ii.layer),
              root: ii.root
            } : null, !this.page || !Ui || Ui.root !== ii.root || Ui.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ii), "hybrid" === ve()) return le = null, We = null, Ge.lock(), !0;
          const {
            key: ei
          } = this.page;
          return this.pendingPageStart = {
            root: ii.root,
            key: ei,
            returning: xe.notePageEnteredByCursor(ei),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ii) {
          const ui = this.pendingPageStart;
          if (!ui) return;
          if (ii || ui.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Ui = ui.returning ? xe.recallStop(ui.root, ui.key) : null;
          if (!Ui && ui.returning && performance.now() - ui.enteredAtMs < 1e3) return;
          const ei = null !== Ui && void 0 !== Ui ? Ui : xe.pickInitial(ui.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: ui.enteredAtMs
          });
          ei && (this.pendingPageStart = null, this.jumpTo((0, Ni.A)(ei)))
        }
        setLayer(ii) {
          this.layerRoot = ii.root, this.layerOrder = ii.order
        }
        followLayer(ii) {
          var ui;
          if (ii.root === this.layerRoot) return;
          null !== (ui = this.layerRoot) && void 0 !== ui && ui.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Ui = this.layerPoints.get(ii.root),
            ei = Ui && ii.order <= this.layerOrder ? Ui : xe.getLayerStartPoint(ii.root);
          this.setLayer(ii), this.jumpTo(ei)
        }
        getHandoff(ii) {
          var ui;
          return {
            point: this.getPoint(),
            element: null !== (ui = this.interactive) && void 0 !== ui ? ui : this.findDraggedSliderNearby(),
            direction: ii
          }
        }
        findDraggedSliderNearby() {
          const ii = this.draggedSlider;
          if (null === ii || void 0 === ii || !ii.isConnected) return null;
          const ui = ii.getBoundingClientRect(),
            {
              y: Ui
            } = this.getPoint();
          return Ui >= ui.top - 40 && Ui <= ui.bottom + 40 ? ii : null
        }
        handBackToFocus(ii) {
          if (!ze()) return !1;
          const ui = Zi.I.find((ui => ii.wasPressed(ui)));
          return !!ui && (Ui = this.getHandoff(ui), le = ee(Ui), We = null, Ge.lock(), Si.e.handOffHeldInput(), !0);
          var Ui
        }
        getAssistContext() {
          const ii = this.interactive;
          if (null === ii || void 0 === ii || !ii.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ui = ii.getBoundingClientRect();
          if (ui.width > .4 * window.innerWidth || ui.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Ui = (0, Pi.i)().cursorMagnetism && !(0, NW.f)(ii) && !ii.closest("[data-pad-slider]"),
            ei = this.magnet && this.magnet !== ii && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : ui;
          return {
            overInteractive: !0,
            magnetTarget: Ui ? {
              x: ei.left + ei.width / 2,
              y: ei.top + ei.height / 2
            } : null
          }
        }
        updateHit(ii) {
          this.lastHitTestMs = performance.now();
          const ui = this.getPoint(),
            Ui = document.elementFromPoint(ui.x, ui.y),
            ei = Ui && !(0, zi.j)(Ui) && (ii => {
              var ui;
              const Ui = (0, ue.d)();
              return !(Ui && !Ui.root.contains(ii) && !ii.closest(".tooltip-container")) || !(null !== (ui = document.getElementById("root")) && void 0 !== ui && ui.contains(ii))
            })(Ui) ? Ui : null;
          if (ei !== this.hit) return (0, Ni.p)(this.hit, ei, ui), this.hit = ei, void this.setInteractive(ei ? (ii => {
            const ui = ii.closest(yW);
            if (ui) {
              var Ui, ei;
              const ii = null !== (Ui = null === (ei = ui.parentElement) || void 0 === ei ? void 0 : ei.closest("[data-pad-focusable]")) && void 0 !== Ui ? Ui : ui;
              return (0, ai.p)(ii) ? {
                element: null,
                magnet: null
              } : {
                element: ii,
                magnet: ui
              }
            }
            const Ri = cW(ii);
            return {
              element: Ri,
              magnet: Ri
            }
          })(ei) : {
            element: null,
            magnet: null
          });
          ii && ei && (0, Ni.p)(ei, ei, ui)
        }
        setInteractive(ii) {
          let {
            element: ui,
            magnet: Ui
          } = ii;
          this.interactive = ui, this.magnet = Ui
        }
        clearHover() {
          this.hit && (0, Ni.p)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ii = this.hit;
          if (!ii || (0, Ni.I)(ii)) return {
            kind: "ignored"
          };
          const ui = (0, se.d)(ii),
            Ui = ii.closest("[data-pad-slider]");
          return ui && Ui ? {
            kind: "slider",
            slider: Ui,
            adjuster: ui
          } : ((0, Ni.q)(ii, this.getPoint()), {
            kind: "pointer",
            target: ii
          })
        }
        applySliderFraction(ii) {
          var ui;
          const Ui = ii.slider.getBoundingClientRect(),
            ei = Ui.height > Ui.width,
            Ri = null === (ui = ii.slider.querySelector("[data-pad-slider-handle]")) || void 0 === ui ? void 0 : ui.getBoundingClientRect(),
            Wi = Ri ? ei ? Ri.height : Ri.width : 0,
            mi = (ei ? Ui.height : Ui.width) - Wi;
          if (mi <= 0) return;
          const li = ei ? Ui.bottom - Wi / 2 - this.state.y : this.state.x - Ui.left - Wi / 2;
          ii.adjuster.setFraction(Math.max(0, Math.min(1, li / mi)))
        }
        updateConfirm(ii, ui) {
          ii.wasPressed(ui) && (this.press = ii.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Ui = this.press;
          if (!Ui) return;
          if (ii.isHeld(ui)) return "slider" === Ui.kind && this.applySliderFraction(Ui), void this.updateRepeat();
          this.press = null;
          const ei = this.repeated;
          if (this.endRepeat(), !ii.wasReleased(ui)) return void this.endPressWithoutClick(Ui);
          const Ri = this.getPoint(),
            Wi = this.hit;
          if ("slider" === Ui.kind && Ui.adjuster.endDrag(), "pointer" === Ui.kind) {
            const ii = null !== Wi && void 0 !== Wi ? Wi : Ui.target.isConnected ? Ui.target : null;
            ii && (0, Ni.u)(ii, Ri);
            const ui = Wi && Ui.target.isConnected && !ei ? ((ii, ui) => {
              for (let Ui = ii; Ui; Ui = Ui.parentElement)
                if (Ui.contains(ui)) return Ui;
              return null
            })(Ui.target, Wi) : null;
            ui && (xe.noteCursorActivation(ui), (0, zi.e)(ui, new MouseEvent("click", (0, Ni.P)(Ri, 0, 0))), (0, Ni.j)(ui), (0, Ni.L)(ui) && (0, Ni.K)(ui))
          }
        }
        beginRepeat() {
          var ii, ui, Ui;
          const ei = null !== (ii = null === (ui = this.hit) || void 0 === ui ? void 0 : ui.closest("[data-pad-repeat]")) && void 0 !== ii ? ii : null;
          this.repeatStop = ei, this.repeatKey = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.getAttribute("data-pad-repeat")) && void 0 !== Ui ? Ui : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ii = this.repeatStop;
          if (!ii) return;
          const ui = this.hit;
          ii.isConnected && !(0, ai.p)(ii) && ii.getAttribute("data-pad-repeat") === this.repeatKey && ui && ii.contains(ui) ? ii.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, xe.noteCursorActivation(ii), (0, zi.e)(ii, new MouseEvent("click", (0, Ni.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ii) {
          "slider" === ii.kind && ii.adjuster.endDrag(), "pointer" === ii.kind && ii.target.isConnected && (0, Ni.u)(ii.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ii, ui) {
          ii.wasPressed(ui) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ii.isHeld(ui) && (this.secondaryArmed = !1, ii.wasReleased(ui) && this.hit && (0, Ni.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ii, ui) {
          const Ui = qi(ii.rightStick, ii.dtMs);
          if (0 === Ui.x && 0 === Ui.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Ui.x,
            y: this.scrollRemainder.y + Ui.y
          };
          const ei = Math.trunc(this.scrollRemainder.x),
            Ri = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - ei,
            y: this.scrollRemainder.y - Ri
          };
          const Wi = this.hit;
          if (!Wi) return;
          let mi = !1;
          if (0 !== Ri) {
            const ii = oW(Wi, "y", Ri > 0 ? 1 : -1, ui);
            ii && (ii.scrollBy({
              top: Ri,
              behavior: "instant"
            }), mi = !0)
          }
          if (0 !== ei) {
            const ii = oW(Wi, "x", ei > 0 ? 1 : -1, ui);
            ii && (ii.scrollBy({
              left: ei,
              behavior: "instant"
            }), mi = !0)
          }
          mi && (this.lastHitTestMs = -1 / 0)
        }
        dS() {
          Ki.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      xW = () => {
        const ii = (0, ri.useMemo)((() => new Ei), []),
          ui = (0, Di.x)();
        return (0, ri.useEffect)((() => {
          if (!ui) return;
          let Ui = 0,
            ei = {
              of: null,
              atMs: 0,
              list: []
            };
          const Ri = document.getElementsByClassName(Ye),
            Wi = ii => {
              for (const ui of [...Ri]) ui !== ii && ui.classList.remove(Ye)
            },
            mi = () => {
              var ui;
              Ui = requestAnimationFrame(mi);
              const Ri = (() => {
                const ii = xe.getFocused();
                if (xe.isActive() && null !== ii && void 0 !== ii && ii.isConnected) return ii;
                const ui = FW.getHighlighted();
                return null !== ui && void 0 !== ui && ui.isConnected ? ui : null
              })();
              Wi(Ri), Ri && !Ri.classList.contains(Ye) && Ri.classList.add(Ye);
              const li = null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.closest("[data-pad-reticle-box]")) && void 0 !== ui ? ui : Ri;
              ii.show(li ? ((ii, ui) => {
                let Ui = ii.left,
                  ei = ii.top,
                  Ri = ii.right,
                  Wi = ii.bottom;
                for (const mi of ui) {
                  if (!mi) continue;
                  const ii = (0, gi.m)(mi);
                  Ui = Math.max(Ui, ii.left), ei = Math.max(ei, ii.top), Ri = Math.min(Ri, ii.right), Wi = Math.min(Wi, ii.bottom)
                }
                return Ri <= Ui || Wi <= ei ? null : {
                  left: Ui,
                  top: ei,
                  width: Ri - Ui,
                  height: Wi - ei
                }
              })(li.getBoundingClientRect(), (ii => {
                const ui = performance.now();
                return (ei.of !== ii || ui - ei.atMs > 500) && (ei = {
                  of: ii,
                  atMs: ui,
                  list: [(0, gi.i)(ii, "y"), (0, gi.i)(ii, "x")]
                }), ei.list
              })(li)) : null)
            };
          return Ui = requestAnimationFrame(mi), () => {
            cancelAnimationFrame(Ui), Wi(null), ii.hide()
          }
        }), [ui, ii]), (0, ni.jsx)(fi, {
          placer: ii,
          className: "PadFocusRing"
        })
      },
      aW = (ii, ui) => {
        ii.style.transform = `translate3d(${ui.x}px, ${ui.y}px, 0)`, ii.classList.toggle("Visible", ui.visible), ii.classList.toggle("Pressed", ui.pressed)
      },
      AW = () => {
        const ii = (0, ri.useRef)(null);
        return (0, ri.useEffect)((() => {
          const ui = Ki.subscribe((ui => {
            ii.current && aW(ii.current, ui)
          }));
          return ii.current && aW(ii.current, Ki.get()), ui
        }), []), (0, ni.jsx)("div", {
          ref: ii,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, ni.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      MW = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      bW = "PadOverThirdParty",
      JW = new Set(MW.map((ii => ii.id))),
      wW = () => {
        const ii = MW.map((ii => {
            let {
              id: ui,
              find: Ui,
              startSelectors: ei
            } = ii;
            return (0, ue.k)({
              id: ui,
              kind: "popup",
              getRoot: () => {
                const ii = Ui(),
                  ui = ii ? ((ii, ui) => {
                    var Ui;
                    for (const ei of ui) {
                      const ui = ii.querySelector(ei);
                      if (ui) return ui
                    }
                    return null !== (Ui = [...ii.querySelectorAll("button")].find((ii => !ii.matches(".fc-cta-consent")))) && void 0 !== Ui ? Ui : null
                  })(ii, ei) : null;
                if (ii && ui && !ui.hasAttribute("data-pad-default-focus")) {
                  for (const ui of ii.querySelectorAll("[data-pad-default-focus]")) ui.removeAttribute("data-pad-default-focus");
                  for (const ui of ii.querySelectorAll("[data-pad-hint-bar-avoid]")) ui.removeAttribute("data-pad-hint-bar-avoid");
                  ui.setAttribute("data-pad-default-focus", ""), ((ii, ui) => {
                    let Ui = ii;
                    for (let ei = ii.parentElement; ei && ui.contains(ei) && !(ei.getBoundingClientRect().height >= window.innerHeight / 2); ei = ei.parentElement) Ui = ei;
                    return Ui
                  })(ui, ii).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ii
              },
              close: null,
              memoryKey: null
            })
          })),
          ui = document.documentElement,
          Ui = mi.e.onFrame((() => {
            const ii = (0, Di.l)() ? (0, ue.d)() : null,
              Ui = !!ii && (ei = ii.layer, JW.has(ei.id));
            var ei;
            ui.classList.contains(bW) !== Ui && ui.classList.toggle(bW, Ui)
          }));
        return () => {
          for (const ui of ii) ui();
          Ui(), ui.classList.remove(bW)
        }
      },
      BW = "PadLargePointer",
      pW = () => {
        (0, ri.useEffect)((() => {
          const ii = (0, zi.i)(document.body),
            ui = xe.install(),
            Ui = FW.install(),
            ei = wW();
          return () => {
            ii(), ui(), Ui(), ei()
          }
        }), []);
        const {
          largePointer: ii
        } = (0, Pi.r)(), ui = (0, qW.v)() && ii;
        return (0, ri.useEffect)((() => {
          if (ui) return document.documentElement.classList.add(BW), () => {
            document.documentElement.classList.remove(BW)
          }
        }), [ui]), (0, li.createPortal)((0, ni.jsxs)(ni.Fragment, {
          children: [(0, ni.jsx)(fW, {}), (0, ni.jsx)(xW, {}), (0, ni.jsx)(AW, {})]
        }), document.body)
      };
    var LW = Ui(13269),
      CW = Ui(13304),
      im = Ui(13285);
    Ui(13337);
    const um = (ii, ui) => {
        const [Ui, ei] = (0, ri.useState)(!1), [Ri, Wi] = (0, ri.useState)(null), mi = (0, ri.useRef)(null), li = (0, ri.useCallback)((ii => {
          mi.current = ii, Wi(ii)
        }), []), Gi = (0, ri.useCallback)((() => {
          ei(!1), li(null)
        }), [li]), vi = (0, ri.useCallback)((() => {
          ei(!0)
        }), []), Si = (0, ri.useCallback)(((ii, ui) => {
          li((0, im.z)(ii, ui, mi.current))
        }), [li]);
        return (0, ri.useLayoutEffect)((() => (ui(Ui), (0, hW.x)(ii, Ui), Ii.h.dS(hW.q), () => {
          ui(!1), (0, hW.x)(ii, !1), Ii.h.dS(hW.q)
        })), [Ui, ii, ui]), (0, mR.h)("appManagerUpdated|activeInputDevice", (ii => {
          "gamepad" !== ii && Gi()
        })), (0, mR.h)("appManagerUpdated|gameState", (ii => {
          "inGame" !== ii && Gi()
        })), (0, mR.h)("appManagerUpdated|menuStack", (() => {
          (0, uU.q)() && Gi()
        })), {
          open: Ui,
          picked: Ri,
          pickedRef: mi,
          show: vi,
          aim: Si,
          close: Gi
        }
      },
      Um = ii => {
        let {
          className: ui,
          slotCount: Ui,
          picked: ei,
          slotLabel: Ri,
          renderSlot: Wi,
          centre: mi,
          maskedSlot: li
        } = ii;
        const Gi = Array.from({
          length: Ui
        }, ((ii, ui) => ui));
        return (0, ni.jsx)("div", {
          className: ji()("EmoteWheelOverlay PadRadialWheel", ui),
          children: (0, ni.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * im.q + "rem",
              height: 2 * im.q + "rem"
            },
            children: [(0, ni.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${im.m} ${im.m}`,
              children: [Gi.map((ii => (0, ni.jsx)("path", {
                d: (0, im.t)(ii, Ui, im.g, im.j, im.k),
                className: ji()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ii === ei
                }),
                "aria-label": Ri(ii),
                "data-replay-mask-text": (null === li || void 0 === li ? void 0 : li(ii)) || void 0
              }, ii))), (0, ni.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: im.g,
                cy: im.g,
                r: im.k
              }), (0, ni.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: im.g,
                cy: im.g,
                r: im.j
              }), null !== ei && (0, ni.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, im.t)(ei, Ui, im.g, im.j, im.k)
              })]
            }), Gi.map((ii => {
              const ui = (0, im.w)(ii, Ui);
              return (0, ni.jsx)("div", {
                className: ji()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ii === ei
                }),
                style: {
                  left: `calc(50% + ${im.d*Math.cos(ui)}rem)`,
                  top: `calc(50% + ${im.d*Math.sin(ui)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === li || void 0 === li ? void 0 : li(ii)) || void 0,
                children: Wi(ii)
              }, ii)
            })), (0, ni.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: mi
            })]
          })
        })
      },
      em = CR.g.length,
      Rm = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = um("chat", rU.p), Ui = (0, DW.n)(), ei = (0, DW.m)(), Wi = ii => void 0 !== ei[CR.g[ii]];
        return (0, mR.h)(rU.o, (() => {
          ui.open || (0, LW.g)() || (0, CW.q)() || "inGame" !== Gi.c.get("gameState") || (0, uU.q)() || !(0, hU.c)() || ui.show()
        })), (0, mR.h)(rU.f, (ii => {
          ui.open && ui.aim(ii, em)
        })), (0, mR.h)(rU.m, (() => {
          var ii;
          if (!ui.open) return;
          const ei = ui.pickedRef.current;
          null !== ei ? CR.j.claim(performance.now()) && (ui.close(), null === (ii = (0, hU.c)()) || void 0 === ii || ii.sendLine(Ui[ei])) : ui.close()
        })), (0, mR.h)(rU.j, ui.close), ui.open ? (0, ni.jsx)(Um, {
          className: "QuickChatWheel",
          slotCount: em,
          picked: ui.picked,
          slotLabel: ii => Ui[ii],
          renderSlot: ii => Ui[ii],
          maskedSlot: Wi,
          centre: null === ui.picked ? ii("controller:quickChatPick") : (0, ni.jsx)("span", {
            "data-replay-mask-text": Wi(ui.picked) || void 0,
            children: Ui[ui.picked]
          })
        }) : null
      },
      Wm = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = um("actionButton", CW.r), [Ui, ei] = (0, ri.useState)([]);
        if ((0, mR.h)(CW.m, (ii => {
            ui.open || (0, LW.g)() || (0, rU.c)() || "inGame" !== Gi.c.get("gameState") || (0, uU.q)() || (ei(ii), ui.show())
          })), (0, mR.h)(CW.d, (ii => {
            ui.open && ui.aim(ii, Ui.length)
          })), (0, mR.h)(CW.k, (() => {
            if (!ui.open) return;
            const ii = ui.pickedRef.current;
            ui.close(), null !== ii && Ii.h.dS(CW.n, Ui[ii])
          })), (0, mR.h)(CW.h, ui.close), !ui.open) return null;
        const Wi = null !== ui.picked ? Ui[ui.picked] : null;
        return (0, ni.jsx)(Um, {
          className: "ActionWheel",
          slotCount: Ui.length,
          picked: ui.picked,
          slotLabel: ui => {
            const ei = Ui[ui];
            return "reload" === ei.kind ? ii("controller:gameplayReload") : "customButton" === ei.kind ? ei.description || ei.icon : "touchButton" === ei.kind && "string" === typeof ei.label ? ei.label : ""
          },
          renderSlot: ii => (0, ni.jsx)(ZR, {
            action: Ui[ii]
          }),
          centre: Wi ? (0, ni.jsx)(ZR, {
            action: Wi
          }) : ii("controller:actionWheelPick")
        })
      };
    var mm = Ui(121);
    const lm = () => ((0, ri.useEffect)((() => {
        var ii, ui;
        const Ui = (0, zi.i)(document.getElementById("root")),
          ei = (0, Di.g)(),
          Ri = (() => {
            const ii = [Ii.h.subscribe(Me.e, (() => {
                Be("blockBreak")
              })), Ii.h.subscribe("damagedByOtherPlayer", (0, Ae.f)((() => {
                Be("damage")
              }))), Ii.h.subscribe("yourAttackHit", (0, Ae.f)((ii => {
                let {
                  hitSelf: ui
                } = ii;
                ui || Be("hit")
              })))],
              ui = mi.e.onActivePadChanged((ii => {
                ii && Be("connect")
              }));
            return () => {
              for (const ui of ii) Ii.h.unsubscribe(ui);
              ui()
            }
          })(),
          Wi = (() => {
            const ii = new UR({
              getVisitId: uR.getVisitSessionId,
              peekVisitId: uR.peekVisitSessionId,
              readReportedVisitId: () => {
                const ii = iR.l.getItem(eR);
                return "string" === typeof ii ? ii : null
              },
              writeReportedVisitId: ii => {
                iR.l.setItem(eR, ii)
              },
              isPadActive: Di.l,
              getPadFamily: () => {
                var ii, ui;
                return null !== (ii = null === (ui = mi.e.getActivePad()) || void 0 === ui ? void 0 : ui.family) && void 0 !== ii ? ii : null
              },
              canReport: Le.isBloxdGa4Ready,
              getInputType: Ce.d,
              report: Le.logControllerUsedToGtag
            });
            let ui = 0,
              Ui = null;
            const ei = Ri => {
                null === Ui && ("notReady" !== ii.check(Ri) || null !== Ui || ui >= 20 || (ui++, Ui = setTimeout((() => {
                  Ui = null, ei(!1)
                }), 3e3)))
              },
              Ri = Ii.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
                ei(!0)
              })),
              Wi = (0, uR.onVisitStarted)((() => {
                ui = 0, ei(!0)
              }));
            return () => {
              Ii.h.unsubscribe(Ri), Wi(), null !== Ui && clearTimeout(Ui)
            }
          })(),
          li = mi.e.onFrame(((ii, ui, Ui) => {
            const ei = (0, Di.o)(ii, Ui);
            Si.e.dispatch(ii, ui, ei)
          }));
        let vi = null !== (ii = null === (ui = mi.e.getActivePad()) || void 0 === ui ? void 0 : ui.family) && void 0 !== ii ? ii : null;
        const Zi = mi.e.onActivePadChanged((ii => {
            var ui, Ui;
            (Si.e.reset(), (0, Di.t)(), Ii.h.dS(mi.b, ii), (null !== (ui = null === ii || void 0 === ii ? void 0 : ii.family) && void 0 !== ui ? ui : null) !== vi) && (vi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.family) && void 0 !== Ui ? Ui : null, Ii.h.dS(Pi.b, (0, Pi.i)()));
            !ii && (0, Di.l)() && (0, Di.w)(Gi.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Xi = () => {
            "visible" !== document.visibilityState && Si.e.clear()
          },
          Qi = () => {
            Si.e.clear()
          };
        document.addEventListener("visibilitychange", Xi), window.addEventListener("blur", Qi), mi.e.start(), (0, pe.j)();
        const Yi = null;
        return () => {
          Ui(), ei(), Ri(), Wi(), li(), Zi(), document.removeEventListener("visibilitychange", Xi), window.removeEventListener("blur", Qi), mi.e.stop(), null === Yi || void 0 === Yi || Yi()
        }
      }), []), (0, ni.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, ni.jsx)(OR, {}), (0, ni.jsx)(jR, {}), (0, ni.jsx)(nR, {}), (0, ni.jsx)(tW, {}), (0, ni.jsx)(pW, {}), (0, ni.jsx)(Rm, {}), (0, ni.jsx)(Wm, {})]
      })),
      Gm = () => mm.featureFlags.useControllerSupport ? (0, ni.jsx)(lm, {}) : null;
    var Im = Ui(12600),
      Sm = Ui(13343);
    const Pm = new Set(pe.h),
      Dm = ii => `${Sm.g}${(0,Pi.l)()}/${ii}`,
      Zm = ii => {
        if (!(0, Sm.f)(ii)) return null;
        const [ui, Ui] = ii.slice(Sm.g.length).split("/");
        return (0, Im.f)(ui) && Pm.has(Ui) ? (0, pe.e)(ui, Ui) : null
      };
    var Xm = Ui(13352);
    const Qm = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Di.x)(), {
          gameState: Ui,
          isUiHidden: ei
        } = (0, Gi.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Wi,
          sneakMode: mi
        } = (0, Pi.r)(), [li, Ii] = (0, ri.useState)(Xm.e);
        return (0, mR.h)(sR.q, Ii), ui && !ei && "inGame" === Ui && li ? (0, ni.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Wi && (0, ni.jsx)(PR, {
            glyph: (0, vi.j)("toggle" === mi ? "sneak" : "sneakToggle")
          }), (0, ni.jsx)("span", {
            children: ii("controller:gameplaySneaking")
          })]
        }) : null
      },
      zm = 12,
      Ym = ii => {
        let {
          trigger: ui,
          className: Ui,
          children: ei
        } = ii;
        const Ri = (0, ri.useRef)(null);
        return (0, ri.useEffect)((() => {
          let ii = 0;
          const Ui = (0, gi.i)(ui, "y"),
            ei = () => {
              ii = requestAnimationFrame(ei);
              const Wi = Ri.current;
              if (!Wi || null === ui || void 0 === ui || !ui.isConnected) return;
              const {
                left: mi,
                top: li
              } = function(ii, ui, Ui) {
                let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Wi = ii.left + ii.width / 2,
                  mi = Math.max(zm, Ui.width - zm - ui.width),
                  li = Math.min(Math.max(Wi - ui.width / 2, zm), mi),
                  Gi = Ui.height - ei;
                let Ii = 0,
                  vi = Gi;
                if (Ri) {
                  const ii = Math.max(0, Ri.top),
                    ei = Math.min(Gi, Ri.bottom);
                  ei - ii >= Math.max(Ui.height / 2, ui.height + 24) && (Ii = ii, vi = ei)
                }
                const Si = ii.top + ii.height / 2 < (Ii + vi) / 2 ? vi - zm - ui.height : Ii + zm;
                return {
                  left: li,
                  top: Math.max(zm, Si)
                }
              }(ui.getBoundingClientRect(), {
                width: Wi.offsetWidth,
                height: Wi.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(jW)) || 0, null !== Ui && void 0 !== Ui && Ui.isConnected ? Ui.getBoundingClientRect() : null);
              Wi.style.transform = `translate3d(${Math.round(mi)}px, ${Math.round(li)}px, 0)`, Wi.style.visibility = "visible"
            };
          return ei(), () => {
            cancelAnimationFrame(ii)
          }
        }), [ui]), (0, ni.jsx)("div", {
          ref: Ri,
          className: Ui,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: ei
        })
      };
    var dm = Ui(1845),
      sm = Ui(13355),
      Om = Ui(1939),
      tm = Ui(4578),
      Tm = Ui(13363),
      qm = Ui(13367);
    const hm = {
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
      gm = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Di.x)(), Ui = (0, sm.b)(), ei = (0, gR.o)("_tasks"), Wi = (0, gR.o)("_availableLeaderboards");
        if (!ui) return null;
        const mi = (ii => {
          let {
            hasShop: ui,
            hasTasksOrLeaderboards: Ui,
            canInvite: ei
          } = ii;
          const Ri = [];
          return ui && Ri.push("shop"), Ui && Ri.push("tasks"), ei && Ri.push("invite"), Ri.push("leave"), Ri
        })({
          hasShop: Ui,
          hasTasksOrLeaderboards: !(!ei && !Wi),
          canInvite: (0, tm.b)()
        });
        return (0, ni.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: mi.map((ui => {
            const {
              icon: Ui,
              labelKey: ei
            } = hm[ui], Ri = "leave" === ui ? Om.N : Om.e;
            return (0, ni.jsx)(Ri, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ii => {
                  switch (ii) {
                    case "shop":
                      return Ii.h.dS(qm.m), void UU.h.openPage(iU.r.SHOP);
                    case "tasks":
                      return void UU.h.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, tm.f)();
                    case "leave":
                      (0, Tm.b)()
                  }
                })(ui)
              },
              children: (0, ni.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, ni.jsx)(dm.e, {
                  name: Ui
                }), (0, ni.jsx)("span", {
                  children: ii(ei)
                })]
              })
            }, ui)
          }))
        })
      };
    var rm = Ui(2591);
    const km = Zi.G,
      jm = ["forward", "backward", "left", "right", "sprint"],
      nm = ii => ii.ctrlKey || ii.altKey || "Alt" === ii.key || "ArrowUp" === ii.key || "ArrowDown" === ii.key || "Tab" === ii.code || "/" === ii.key || "Slash" === ii.code;
    class Vm {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Zi.bb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ii) {
        this.armed = ii
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || ui ? !ii.repeat && this.swallowedKeys.delete(ii.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ii.code),
          continues: !1
        } : "Escape" === ii.key || ii.repeat && !this.swallowedKeys.has(ii.code) ? {
          swallow: !1,
          continues: !1
        } : Ui ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ii.code), {
          swallow: !0,
          continues: (0, Di.j)(ii)
        })
      }
      onKeyUp(ii) {
        return this.swallowedKeys.delete(ii.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ri = (0, Zi.x)(ii.values, this.previousHeld),
          Wi = null === Ui ? -1 : (0, Zi.u)(Ui),
          mi = Wi >= 0 && Ri[Wi] && !this.previousHeld[Wi],
          li = Ri.some(((ii, ui) => ii && !this.previousHeld[ui] && ui !== Wi)),
          Gi = Math.hypot(ii.leftStick.x, ii.leftStick.y) >= km,
          Ii = Math.hypot(ii.rightStick.x, ii.rightStick.y) >= km,
          vi = Gi && !this.leftStickWasPressed || Ii && !this.rightStickWasPressed;
        this.previousHeld = Ri, this.leftStickWasPressed = Gi, this.rightStickWasPressed = Ii;
        let Si = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Si = !0);
        const Pi = !ui && mi && !ei,
          Di = !Pi && this.armed && !ui && (li || vi);
        return (Pi || Di) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Di, Si = !0), {
          continues: Di,
          back: Pi,
          consumeHeld: Si
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Hm = new Set([...rm.k, ...rm.G]),
      Em = ii => ((ii, ui, Ui) => {
        const ei = Object.keys(ui).filter((ei => !Ui.has(ei) && ui[ei].includes(ii)));
        return ei.length > 0 && ei.every((ii => jm.includes(ii)))
      })(ii, rm.x, Hm),
      fm = (ii, ui, Ui) => {
        const ei = new Vm,
          Ri = ii => {
            if (!ii.isTrusted) return;
            const {
              swallow: Ui,
              continues: Ri
            } = ei.onKeyDown(ii, !(0, Di.E)(ii) || (0, ae.f)() || (0, uU.q)(), Em(ii.code));
            Ui && (ii.stopImmediatePropagation(), nm(ii) && ii.preventDefault()), Ri && ((0, Di.w)("keyboardMouse"), ui())
          },
          Wi = ii => {
            ii.isTrusted && ei.onKeyUp(ii) && (ii.stopImmediatePropagation(), nm(ii) && ii.preventDefault())
          },
          li = () => {
            ei.forgetKeys()
          };
        window.addEventListener("keydown", Ri, !0), window.addEventListener("keyup", Wi, !0), window.addEventListener("blur", li);
        const Gi = mi.e.onFrame((ii => {
            const Ri = Si.e.getActiveConsumerName(),
              Wi = Ui(),
              mi = Wi ? (0, vi.j)("menuBack") : null,
              li = null !== Ri && "gameplay" !== Ri,
              {
                continues: Gi,
                back: Ii,
                consumeHeld: Zi
              } = ei.onPadFrame(ii, li, mi, (0, Di.n)(ii));
            if (Zi) {
              const ii = (0, Pi.i)().swapSticks ? "right" : "left";
              Si.e.consumeAllHeld(ei.consumeLeavesMoveStick() ? ii : null)
            }
            Ii ? null === Wi || void 0 === Wi || Wi() : Gi && ui()
          })),
          Ii = (0, ae.j)(`pressToContinue:${ii}`, (() => ei.blocksGameplay()));
        return {
          setArmed: ii => {
            ei.setArmed(ii)
          },
          dispose: () => {
            window.removeEventListener("keydown", Ri, !0), window.removeEventListener("keyup", Wi, !0), window.removeEventListener("blur", li), Gi(), Ii()
          }
        }
      };
    var Nm = Ui(10690),
      ym = Ui(6728),
      Km = Ui(5583),
      cm = Ui(12605);
    const om = ii => {
        let {
          text: ui
        } = ii;
        return (0, ni.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: ui
        })
      },
      Fm = ii => {
        let {
          label: ui,
          hint: Ui,
          options: ei,
          value: Wi,
          onChange: mi
        } = ii;
        const {
          t: li
        } = (0, Ri.H)();
        return (0, ni.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ni.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, ni.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, ni.jsx)("div", {
                className: "SliderText",
                children: ui
              }), Ui && (0, ni.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Ui
              })]
            }), (0, ni.jsx)(Km.e, {
              options: ei.map((ii => ({
                label: "label" in ii ? ii.label : li(ii.labelKey),
                value: ii.value
              }))),
              value: Wi,
              onChange: ii => {
                mi(ii.value)
              }
            })]
          })
        })
      },
      xm = ii => {
        let {
          settingKey: ui,
          label: Ui,
          range: ei,
          format: Ri
        } = ii;
        const Wi = (0, Pi.r)();
        return (0, ni.jsx)(Nm.h, {
          name: Ui,
          min: ei.min,
          max: ei.max,
          step: ei.step,
          padStep: ei.step,
          initValue: Wi[ui],
          format: Ri,
          onChange: ii => {
            (0, Pi.p)({
              [ui]: (0, cm.z)(ii, ei)
            })
          }
        })
      };
    var am = Ui(13374),
      Am = Ui(13383);
    const Mm = ii => ii instanceof DOMException && ("SecurityError" === ii.name || "NotAllowedError" === ii.name),
      bm = ii => {
        const [ui] = [...ii.controllers].sort(((ii, ui) => Am.m[ii] - Am.m[ui]));
        return Am.i[ui]
      },
      Jm = ii => {
        (0, am.b)().allowPhoneMotion().catch((ui => {
          ii && Mm(ui) ? ii() : console.warn("Could not enable the motion sensor", ui)
        }))
      },
      wm = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      Bm = ii => {
        let {
          status: ui
        } = ii;
        const {
          t: Ui
        } = (0, Ri.H)(), [ei, Wi] = (0, ri.useState)(null), mi = `${ui.controllers.join(",")}|${ui.phoneMotion}`;
        (0, ri.useEffect)((() => {
          Wi(null)
        }), [mi]);
        const li = () => {
          (0, am.b)().connectController().then((ii => {
            Wi(ii > 0 ? "openFailed" : null)
          })).catch((ii => {
            Mm(ii) ? Wi("needsClick") : console.warn("Could not connect motion controller", ii)
          }))
        };
        if (ui.hidSupported) {
          let ii = Ui("controller:settingsGyroConnectHint");
          return "needsClick" === ei ? ii = Ui("controller:settingsGyroConnectNeedsClick") : "openFailed" === ei ? ii = Ui("controller:settingsGyroOpenFailed") : ui.controllers.length > 0 && (ii = Ui("controller:settingsGyroConnected", {
            name: bm(ui)
          })), (0, ni.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, ni.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, ni.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ii
              }), (0, ni.jsx)(Om.e, {
                onClick: li,
                children: Ui("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === ui.phoneMotion) return (0, ni.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ni.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === ei && (0, ni.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Ui("controller:settingsGyroAllowNeedsTap")
            }), (0, ni.jsx)(Om.e, {
              onClick: () => {
                Jm((() => {
                  Wi("needsTap")
                }))
              },
              children: Ui("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Gi = wm[ui.phoneMotion];
        return Gi ? (0, ni.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Ui(Gi)
        }) : null
      },
      pm = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Pi.r)(), Ui = (0, am.c)(), ei = (0, Di.A)(), Wi = !Ui.hidSupported && Ui.phoneSupported && !Ui.padConnected, mi = (Ui.hidSupported || Ui.phoneSupported) && !Wi, li = (0, vi.j)("pause");
        return (0, ni.jsxs)(ni.Fragment, {
          children: [(0, ni.jsx)(om, {
            text: ii("controller:settingsGyro")
          }), Wi && (0, ni.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ii("controller:settingsGyroPhoneNeedsController")
          }), !mi && !Wi && (0, ni.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ii(Ui.hidBlocked || Ui.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), mi && (0, ni.jsx)(Nm.d, {
            label: ii(Ui.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: ui.gyroAiming,
            onClick: ii => {
              var ui, Ui;
              (0, Pi.p)({
                gyroAiming: ii
              });
              const ei = null === (ui = null === (Ui = navigator.userActivation) || void 0 === Ui ? void 0 : Ui.isActive) || void 0 === ui || ui;
              if (!ii || !ei) return;
              const Ri = (0, am.b)(),
                Wi = Ri.getStatus();
              Wi.hidSupported ? Ri.connectControllerIfNoneGranted().catch((ii => {
                console.warn("Motion controller picker unavailable", ii)
              })) : "needsPermission" === Wi.phoneMotion && Jm()
            },
            circleInfoText: ii(Ui.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), mi && Ui.hidSupported && (0, ni.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ii("controller:settingsGyroSteamHint")
          }), mi && ui.gyroAiming && (0, ni.jsxs)(ni.Fragment, {
            children: [(0, ni.jsx)(Bm, {
              status: Ui
            }), (0, ni.jsx)(xm, {
              settingKey: "gyroSensitivity",
              label: ii("controller:settingsGyroSensitivity"),
              range: cm.N,
              format: cm.G
            }), (0, ni.jsx)(Fm, {
              label: ii("controller:settingsGyroActivation"),
              hint: "aiming" === ui.gyroActivation && (0, ni.jsx)(ym.d, {
                text: ii("controller:settingsGyroAimingHint", {
                  button: ym.f
                }),
                glyph: (0, vi.j)("use")
              }),
              options: cm.M,
              value: ui.gyroActivation,
              onChange: ii => {
                (0, Pi.p)({
                  gyroActivation: ii
                })
              }
            }), "button" === ui.gyroActivation && (0, ni.jsx)(Fm, {
              label: ii("controller:settingsGyroButton"),
              hint: ii("controller:settingsGyroButtonHint"),
              options: cm.s.filter((ii => ii !== li || ii === ui.gyroButton)).map((ii => ({
                label: SR(ei, ii),
                value: ii
              }))),
              value: ui.gyroButton,
              onChange: ii => {
                (0, Pi.p)({
                  gyroButton: ii
                })
              }
            })]
          })]
        })
      };
    var Lm = Ui(2209);
    const Cm = () => {
      const {
        t: ii
      } = (0, Ri.H)(), ui = (0, Pi.r)(), Ui = (0, Di.A)();
      return (0, ni.jsxs)(ni.Fragment, {
        children: [(0, ni.jsx)(om, {
          text: ii("controller:settingsAccessibility")
        }), (0, ni.jsx)(Nm.d, {
          label: ii("controller:settingsSwapConfirmBack"),
          checked: (0, vi.K)(ui.swapConfirmBack, Ui),
          onClick: ii => {
            (0, Pi.p)({
              swapConfirmBack: ii === (0, vi.K)(null, Ui) ? null : ii
            }), Lm.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ii("controller:settingsSwapConfirmBackInfo")
        }), (0, ni.jsx)(Fm, {
          label: ii("controller:settingsButtonRepeat"),
          hint: ii("controller:settingsButtonRepeatHint"),
          options: cm.o,
          value: ui.buttonRepeat,
          onChange: ii => {
            (0, Pi.p)({
              buttonRepeat: ii
            })
          }
        }), (0, ni.jsx)(Fm, {
          label: ii("controller:settingsTapHoldTime"),
          hint: ii("controller:settingsTapHoldTimeHint"),
          options: cm.pb,
          value: ui.tapHoldTime,
          onChange: ii => {
            (0, Pi.p)({
              tapHoldTime: ii
            })
          }
        }), (0, ni.jsx)(Fm, {
          label: ii("controller:settingsEmoteButton"),
          hint: ii("wheel" === ui.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: cm.C,
          value: ui.emoteButton,
          onChange: ii => {
            (0, Pi.p)({
              emoteButton: ii
            })
          }
        }), (0, ni.jsx)(Fm, {
          label: ii("controller:settingsAttackMode"),
          hint: ii("toggle" === ui.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: cm.m,
          value: ui.attackMode,
          onChange: ii => {
            (0, Pi.p)({
              attackMode: ii
            })
          }
        }), (0, ni.jsx)(Nm.d, {
          label: ii("controller:settingsLargePointer"),
          checked: ui.largePointer,
          onClick: ii => {
            (0, Pi.p)({
              largePointer: ii
            })
          },
          circleInfoText: ii("controller:settingsLargePointerInfo")
        })]
      })
    };
    var il = Ui(13386);
    const ul = new class {
        constructor(ii) {
          this.router = ii, this.current = null
        }
        claim(ii, ui) {
          const Ui = this.current;
          Ui && (this.current = null, Ui.release(), Ui.onTakenOver());
          const ei = this.router.register({
              ...ii,
              name: "capture"
            }),
            Ri = {
              release: ei,
              onTakenOver: ui
            };
          return this.current = Ri, () => {
            this.current === Ri && (this.current = null), ei()
          }
        }
      }(Si.e),
      Ul = ii => {
        (0, ri.useEffect)((() => {
          if (!ii) return;
          const ui = ii();
          let Ui = !1;
          const ei = () => {
              Ui || (Ui = !0, ui.onEnd())
            },
            Ri = ul.claim({
              isActive: () => !Ui,
              onFrame: ii => {
                ui.onFrame(ii, ei)
              }
            }, ei),
            Wi = void 0 === ui.timeoutMs ? void 0 : window.setTimeout(ei, ui.timeoutMs),
            mi = ii => {
              "Escape" === ii.key && (ii.preventDefault(), ii.stopPropagation(), ei())
            };
          return window.addEventListener("keydown", mi, !0), () => {
            Ui = !0, Ri(), window.clearTimeout(Wi), window.removeEventListener("keydown", mi, !0)
          }
        }), [ii])
      },
      el = ii => {
        let {
          row: ui,
          capturing: Ui,
          onCapture: ei,
          holdFillRef: Wi,
          onRebind: mi,
          swapped: li
        } = ii;
        const {
          t: Gi
        } = (0, Ri.H)();
        if ("fixed" === ui.kind) return (0, ni.jsx)(XW.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, ni.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ni.jsx)("div", {
              className: "ControlName",
              children: Gi(ui.labelKey)
            }), (0, ni.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, ni.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, ni.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, ni.jsx)(PR, {
                    glyph: "move" === ui.stick ? (0, vi.y)() : (0, vi.u)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Ii
        } = ui, Si = (0, vi.j)(Ii), Pi = (0, vi.n)(Ii), Di = Si !== Pi && (0, vi.e)(Ii, Pi);
        return (0, ni.jsxs)(XW.e, {
          level: 2,
          surface: "panel",
          className: ji()("ControlRow PadControlRow", {
            Capturing: Ui
          }),
          children: [(0, ni.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ni.jsx)("div", {
              className: "ControlName",
              children: Gi(cm.h[Ii])
            }), (0, ni.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Ui && (0, ni.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, ni.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    ei(Ii)
                  },
                  children: (0, ni.jsx)(PR, {
                    glyph: Si
                  })
                }), Di && (0, ni.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Gi("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    mi(Ii, Pi)
                  },
                  children: (0, ni.jsx)(dm.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), Ui && (0, ni.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, ni.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, ni.jsx)("span", {
                    children: Gi("controller:settingsCapturePrompt")
                  }), (0, ni.jsx)("div", {
                    ref: Wi,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, ni.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    ei(null)
                  },
                  children: "\xd7"
                })]
              }), Ui && (0, ni.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, ni.jsx)(ym.d, {
                  text: Gi((0, vi.e)(Ii, (0, vi.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: ym.f
                  }),
                  glyph: (0, vi.j)("menuBack")
                })
              })]
            })]
          }), li.map((ii => (0, ni.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, ni.jsx)(ym.d, {
              text: Gi("controller:settingsSwapNotice", {
                action: Gi(cm.h[ii]),
                button: ym.f
              }),
              glyph: (0, vi.j)(ii)
            })
          }, ii))), Ui && (0, ni.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${cm.v}ms`
            }
          })]
        })
      },
      Rl = [],
      Wl = ii => {
        let {
          layoutSetting: ui
        } = ii;
        const {
          t: Ui
        } = (0, Ri.H)(), ei = (0, Pi.r)();
        (0, Di.A)();
        const Wi = (0, ri.useRef)(null),
          [mi, li] = (0, ri.useState)(null),
          Gi = (0, ri.useCallback)(((ii, ui) => {
            const Ui = (0, Pi.i)().bindings;
            (0, vi.F)(ii, ui);
            const ei = (0, vi.A)(Ui, ii);
            li(ei.length > 0 ? {
              action: ii,
              swapped: ei
            } : null)
          }), []),
          [Ii, Xi] = ((ii, ui) => {
            const [Ui, ei] = (0, ri.useState)(null), Ri = (0, ri.useMemo)((() => Ui ? () => {
              const Ri = (0, vi.j)("menuBack"),
                Wi = new cm.c(Ri, (0, vi.j)("menuConfirm"), (ii => (0, vi.e)(Ui, ii)));
              return {
                onFrame: (ei, mi) => {
                  var li;
                  const Gi = ei.frame.timestampMs,
                    Ii = Wi.update({
                      ...ei,
                      isDown: ii => (0, Zi.O)(ei.frame.values, ii)
                    }, Gi);
                  null === (li = ii.current) || void 0 === li || li.style.setProperty("width", 100 * Wi.getBindHoldProgress(Gi) + "%"), Ii && ("bind" === Ii.kind ? (Si.e.consumeButton(Ii.button), ui(Ui, Ii.button)) : Si.e.consumeButton(Ri), mi())
                },
                onEnd: () => {
                  ei(null)
                },
                timeoutMs: cm.v
              }
            } : null), [Ui, ii, ui]);
            return Ul(Ri), [Ui, ei]
          })(Wi, Gi),
          Qi = ii => {
            ii && li(null), Xi(ii)
          };
        (0, ri.useEffect)((() => {
          if (!mi) return;
          const ii = window.setTimeout((() => {
            li(null)
          }), cm.nb);
          return () => {
            window.clearTimeout(ii)
          }
        }), [mi]);
        const zi = !ei.swapSticks && 0 === Object.keys(ei.bindings).length;
        return (0, ni.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, ni.jsx)("div", {
            className: "SliderText",
            children: Ui("controller:settingsRemap")
          }), (0, ni.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Ui("controller:settingsRemapHint")
          }), (0, ni.jsx)(Om.N, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: zi,
            onClick: () => {
              Qi(null), li(null), (0, vi.G)()
            },
            children: Ui("controller:settingsResetAll")
          }), ui, cm.ib.map(((ii, ui) => (0, ni.jsx)(il.c, {
            title: Ui(ii.titleKey),
            defaultOpen: 0 === ui,
            children: ii.rows.map((ii => (0, ni.jsx)(el, {
              row: ii,
              capturing: "action" === ii.kind && ii.action === Ii,
              onCapture: Qi,
              holdFillRef: Wi,
              onRebind: Gi,
              swapped: "action" === ii.kind && (null === mi || void 0 === mi ? void 0 : mi.action) === ii.action ? mi.swapped : Rl
            }, "action" === ii.kind ? ii.action : ii.labelKey)))
          }, ii.titleKey)))]
        })
      },
      ml = ii => {
        let {
          deadzone: ui,
          dotRef: Ui,
          labelKey: ei
        } = ii;
        const {
          t: Wi
        } = (0, Ri.H)();
        return (0, ni.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, ni.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, ni.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * ui + "%",
                height: 100 * ui + "%"
              }
            }), (0, ni.jsx)("div", {
              ref: Ui,
              className: "ControllerTesterDot"
            })]
          }), (0, ni.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Wi(ei)
          })]
        })
      },
      ll = (ii, ui, Ui, ei) => {
        var Ri;
        ii && (ii.style.left = 50 + 50 * Math.max(-1, Math.min(1, ui.x)) + "%", ii.style.top = 50 + 50 * Math.max(-1, Math.min(1, ui.y)) + "%", null === (Ri = ii.parentElement) || void 0 === Ri || Ri.classList.toggle("Active", ei || Math.hypot(ui.x, ui.y) > Ui))
      },
      Gl = ii => {
        const ui = {
            deadzone: ii.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Ui = {
            deadzone: ii.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ii.swapSticks ? {
          left: Ui,
          right: ui
        } : {
          left: ui,
          right: Ui
        }
      },
      Il = () => {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (() => {
          const [ii, ui] = (0, ri.useState)((() => mi.e.getActivePad()));
          return (0, mR.h)(mi.b, (() => {
            ui(mi.e.getActivePad())
          })), ii
        })(), Ui = Gl((0, Pi.r)()), ei = (0, ri.useRef)(null), Wi = (0, ri.useRef)(null), li = (0, ri.useRef)([]), Gi = (0, ri.useRef)(null), Ii = (0, ri.useRef)(null), [Di, Xi] = (ii => {
          const [ui, Ui] = (0, ri.useState)(!1), ei = (0, ri.useMemo)((() => ui ? () => {
            const ui = (0, vi.j)("menuBack"),
              ei = new cm.f;
            return {
              onFrame: (Ui, Ri) => {
                var Wi;
                const mi = ei.update({
                  pressed: Ui.wasPressed(ui),
                  held: Ui.isHeld(ui)
                }, Ui.frame.timestampMs);
                null === (Wi = ii.current) || void 0 === Wi || Wi.style.setProperty("width", 100 * mi + "%"), mi >= 1 && (Si.e.consumeButton(ui), Ri())
              },
              onEnd: () => {
                Ui(!1)
              }
            }
          } : null), [ui, ii]);
          return Ul(ei), [ui, Ui]
        })(Wi);
        (0, ri.useEffect)((() => {
          const ii = ii => {
            for (const Ui of Zi.fb) {
              const ui = (0, Zi.u)(Ui),
                ei = li.current[ui];
              if (!ei) continue;
              const Ri = ii.values[ui];
              ei.classList.toggle("Pressed", Ri >= Zi.G), (0, Zi.Q)(ui) && ei.style.setProperty("--trigger-fill", `${Math.round(100*Ri)}%`)
            }
            const ui = Gl((0, Pi.i)());
            ll(Gi.current, ii.leftStick, ui.left.deadzone, ii.values[(0, Zi.u)("LS")] >= Zi.G), ll(Ii.current, ii.rightStick, ui.right.deadzone, ii.values[(0, Zi.u)("RS")] >= Zi.G)
          };
          return ui || ii((0, Zi.D)()), mi.e.onFrame(ii)
        }), [ui]), (0, ri.useEffect)((() => {
          ui || Xi(!1)
        }), [ui, Xi]), (0, ri.useEffect)((() => {
          var ii;
          Di && (null === (ii = ei.current) || void 0 === ii || ii.scrollIntoView({
            block: "nearest"
          }))
        }), [Di]);
        const Qi = cm.bb.find((ii => ii.value === (null === ui || void 0 === ui ? void 0 : ui.family)));
        return (0, ni.jsxs)("div", {
          ref: ei,
          className: ji()("SettingBox ControllerTester", {
            Testing: Di
          }),
          children: [(0, ni.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, ni.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [ui && (0, ni.jsx)("div", {
                children: ii("controller:settingsTesterFamily", {
                  family: Qi ? ii(Qi.labelKey) : ui.family
                })
              }), ui && (0, ni.jsx)("div", {
                className: "ControllerTesterPadId",
                children: ui.id
              }), !ui && (0, ni.jsx)("div", {
                children: ii("controller:settingsTesterNoPad")
              })]
            }), (ui || Di) && (0, ni.jsx)(Om.e, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Xi(!Di)
              },
              children: ii(Di ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), ui && !Di && (0, ni.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ii("controller:settingsTesterHint")
          }), Di && (0, ni.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, ni.jsx)(ym.d, {
              text: ii("controller:settingsTesterTesting", {
                button: ym.f
              }),
              glyph: (0, vi.j)("menuBack")
            }), (0, ni.jsx)("div", {
              ref: Wi,
              className: "ControllerTesterExitFill"
            })]
          }), (0, ni.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, ni.jsx)(ml, {
              deadzone: Ui.left.deadzone,
              dotRef: Gi,
              labelKey: Ui.left.labelKey
            }), (0, ni.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Zi.fb.map((ii => {
                const Ui = (0, Zi.u)(ii);
                return (0, ni.jsx)(XW.e, {
                  level: 2,
                  ref: ii => {
                    li.current[Ui] = ii
                  },
                  className: (0, Zi.Q)(Ui) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, ni.jsx)(PR, {
                    glyph: ii,
                    family: null === ui || void 0 === ui ? void 0 : ui.family
                  })
                }, ii)
              }))
            }), (0, ni.jsx)(ml, {
              deadzone: Ui.right.deadzone,
              dotRef: Ii,
              labelKey: Ui.right.labelKey
            })]
          })]
        })
      },
      vl = (0, ri.memo)((function() {
        const {
          t: ii
        } = (0, Ri.H)(), ui = (0, Pi.r)(), [Ui, ei] = (0, ri.useState)(!1);
        return (0, ri.useEffect)((() => {
          if (!Ui) return;
          const ii = window.setTimeout((() => {
            ei(!1)
          }), cm.nb);
          return () => {
            window.clearTimeout(ii)
          }
        }), [Ui]), (0, ni.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, ni.jsx)(om, {
            text: ii("controller:settingsLook")
          }), (0, ni.jsx)(xm, {
            settingKey: "lookSensitivityX",
            label: ii("controller:settingsLookSensitivityX"),
            range: cm.jb,
            format: cm.J
          }), (0, ni.jsx)(xm, {
            settingKey: "lookSensitivityY",
            label: ii("controller:settingsLookSensitivityY"),
            range: cm.jb,
            format: cm.J
          }), (0, ni.jsx)(xm, {
            settingKey: "aimLookSensitivity",
            label: ii("controller:settingsAimLookSensitivity"),
            range: cm.k,
            format: cm.J
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsLookCurve"),
            hint: ii("controller:settingsLookCurveHint"),
            options: cm.Z,
            value: ui.lookCurve,
            onChange: ii => {
              (0, Pi.p)({
                lookCurve: ii
              })
            }
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsInvertLookX"),
            checked: ui.invertLookX,
            onClick: ii => {
              (0, Pi.p)({
                invertLookX: ii
              })
            }
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsInvertLookY"),
            checked: ui.invertLookY,
            onClick: ii => {
              (0, Pi.p)({
                invertLookY: ii
              })
            }
          }), (0, ni.jsx)(xm, {
            settingKey: "lookDeadzone",
            label: ii("controller:settingsLookDeadzone"),
            range: cm.B,
            format: cm.F
          }), (0, ni.jsx)(pm, {}), (0, ni.jsx)(om, {
            text: ii("controller:settingsMovement")
          }), (0, ni.jsx)(xm, {
            settingKey: "moveDeadzone",
            label: ii("controller:settingsMoveDeadzone"),
            range: cm.B,
            format: cm.F
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsAutoSprint"),
            checked: ui.autoSprint,
            onClick: ii => {
              (0, Pi.p)({
                autoSprint: ii
              })
            },
            circleInfoText: ii("controller:settingsAutoSprintInfo")
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsSneak"),
            options: cm.kb,
            value: ui.sneakMode,
            onChange: ii => {
              (0, Pi.p)({
                sneakMode: ii
              })
            }
          }), (0, ni.jsx)(om, {
            text: ii("controller:settingsButtons")
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsPromptFamily"),
            options: cm.bb,
            value: ui.promptFamily,
            onChange: ii => {
              (0, Pi.p)({
                promptFamily: ii
              })
            }
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsHideButtonHints"),
            checked: ui.hideButtonHints,
            onClick: ii => {
              (0, Pi.p)({
                hideButtonHints: ii
              })
            }
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsVibration"),
            checked: ui.vibration,
            onClick: ii => {
              (0, Pi.p)({
                vibration: ii
              }), ii && Be("preview")
            }
          }), (0, ni.jsx)(xm, {
            settingKey: "cursorSpeed",
            label: ii("controller:settingsCursorSpeed"),
            range: cm.A,
            format: cm.J
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsCursorMagnetism"),
            checked: ui.cursorMagnetism,
            onClick: ii => {
              (0, Pi.p)({
                cursorMagnetism: ii
              })
            }
          }), (0, ni.jsx)(Nm.d, {
            label: ii("controller:settingsMenuBackToCategories"),
            checked: ui.menuBackToCategories,
            onClick: ii => {
              (0, Pi.p)({
                menuBackToCategories: ii
              })
            }
          }), (0, ni.jsx)(Wl, {
            layoutSetting: (0, ni.jsxs)(ni.Fragment, {
              children: [vi.g.map((Ui => (0, ni.jsx)(Nm.d, {
                label: ii(cm.T[Ui]),
                checked: (0, vi.E)(Ui, ui),
                onClick: ii => {
                  ei(!(0, vi.M)(Ui, ii))
                }
              }, Ui))), Ui && (0, ni.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ii("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, ni.jsx)(Cm, {}), (0, ni.jsx)(om, {
            text: ii("controller:settingsAlternatives")
          }), (0, ni.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ii("controller:settingsAlternativesHint")
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsMenuNavigation"),
            hint: ii("controller:settingsMenuNavigationHint"),
            options: cm.ab,
            value: ui.menuNavigation,
            onChange: ii => {
              (0, Pi.p)({
                menuNavigation: ii
              })
            }
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsInventoryNavigation"),
            hint: ii("controller:settingsInventoryNavigationHint"),
            options: cm.R,
            value: ui.inventoryNavigation,
            onChange: ii => {
              (0, Pi.p)({
                inventoryNavigation: ii
              })
            }
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsQuickChat"),
            hint: ii("controller:settingsQuickChatHint"),
            options: cm.eb,
            value: ui.quickChat,
            onChange: ii => {
              (0, Pi.p)({
                quickChat: ii
              })
            }
          }), (0, ni.jsx)(Fm, {
            label: ii("controller:settingsLeaderboardButton"),
            hint: ii("controller:settingsLeaderboardButtonHint"),
            options: cm.V,
            value: ui.leaderboardButton,
            onChange: ii => {
              (0, Pi.p)({
                leaderboardButton: ii
              })
            }
          }), (0, ni.jsx)(om, {
            text: ii("controller:settingsTester")
          }), (0, ni.jsx)(Il, {})]
        })
      }));
    (0, Ri.e)(ei);
    for (const Xl of (0, Wi.j)()) Xl.connected ? mi.e.handleConnectionEvent(Xl) : mi.e.handleDisconnectionEvent(Xl);
    const Sl = () => null !== mi.e.getActivePad(),
      Pl = () => pu.getState(),
      Dl = () => pu.isSteppingSlots(),
      Zl = (ii, ui) => {
        const Ui = xe.getFocused();
        xe.isActive() && Ui && ii.contains(Ui) && xe.setFocus(ui, {
          scroll: !1
        })
      }
  },
  12571: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      e: () => Ii
    });
    var ei = Ui(1896),
      Ri = Ui(1893);
    const Wi = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      mi = "28de",
      li = new Set(["1205"]),
      Gi = (ii, ui) => {
        const Ui = (0, ei.d)(ii);
        if ((null === Ui || void 0 === Ui ? void 0 : Ui.vendor) === mi) return li.has(Ui.product) ? "steamdeck" : "xbox";
        if (Ui && Wi[Ui.vendor]) return Wi[Ui.vendor];
        if ((0, Ri.e)(ii)) return "nintendo";
        const Gi = `${ii} ${null!==ui&&void 0!==ui?ui:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Gi) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Gi) ? "nintendo" : /steam deck/.test(Gi) ? "steamdeck" : "xbox"
      },
      Ii = ii => {
        var ui;
        return (null === (ui = (0, ei.d)(ii)) || void 0 === ui ? void 0 : ui.vendor) === mi
      }
  },
  12619: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii,
      f: () => li
    });
    var ei = Ui(12562);
    const Ri = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Wi = new Set(["capture", "gameplay"]),
      mi = ["Up", "Down", "Left", "Right"],
      li = ii => mi.includes(ii),
      Gi = .25;
    const Ii = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(ei.bb).fill(!1), this.previousHeld = new Array(ei.bb).fill(!1), this.consumedButtons = new Array(ei.bb).fill(!1), this.suppressedReleases = new Array(ei.bb).fill(!1), this.wakeOwned = new Array(ei.bb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, ei.D)()
      }
      register(ii) {
        return this.consumers.has(ii.name) && console.warn(`Controller consumer "${ii.name}" registered twice; the newer one replaces it.`), this.consumers.set(ii.name, ii), () => {
          var ui;
          this.consumers.get(ii.name) === ii && (this.activeName === ii.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (ui = this.peek) || void 0 === ui ? void 0 : ui.over) === ii.name && (this.peek = null), this.consumers.delete(ii.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ii) {
        return this.held[(0, ei.u)(ii)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(ei.bb).fill(!1), this.previousHeld = new Array(ei.bb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, ei.D)()
      }
      dispatch(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ii, this.previousHeld = this.held, this.held = (0, ei.x)(ii.values, this.previousHeld);
        for (let Wi = 0; Wi < ei.bb; Wi++) this.suppressedReleases[Wi] = !this.held[Wi] && this.consumedButtons[Wi], this.held[Wi] || (this.consumedButtons[Wi] = !1), this.wakeOwned[Wi] && (this.held[Wi] ? (this.consumedButtons[Wi] = !0, this.wakeOwned[Wi] = !1) : ii.values[Wi] < ei.Z && (this.wakeOwned[Wi] = !1));
        Math.hypot(ii.leftStick.x, ii.leftStick.y) < Gi && (this.leftStickConsumed = !1), Math.hypot(ii.rightStick.x, ii.rightStick.y) < Gi && (this.rightStickConsumed = !1);
        const Ri = this.pickActive();
        if ((null === Ri || void 0 === Ri ? void 0 : Ri.name) !== this.activeName) {
          var mi, li, Ii, vi, Si, Pi;
          const ii = this.activeName,
            ui = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Ui = null !== (mi = null === Ri || void 0 === Ri || null === (li = Ri.peek) || void 0 === li ? void 0 : li.call(Ri)) && void 0 !== mi ? mi : null,
            Wi = null === ii && !!Ui && !(null === (Ii = this.consumers.get(Ui.over)) || void 0 === Ii || !Ii.onPeekFrame),
            Gi = Ui && (Ui.over === ii || Wi) ? Ui : null,
            Di = null !== this.peek && this.peek.over === (null === Ri || void 0 === Ri ? void 0 : Ri.name) ? this.peek : null;
          this.deactivateCurrent(null !== Gi, null !== Di), this.activeName = null !== (vi = null === Ri || void 0 === Ri ? void 0 : Ri.name) && void 0 !== vi ? vi : null, null === ii || this.handOffPending || this.consumeAllHeld();
          const Zi = null === (Si = null !== Gi && void 0 !== Gi ? Gi : Di) || void 0 === Si ? void 0 : Si.stick;
          "left" === Zi && ui.left ? this.leftStickConsumed = !1 : "right" === Zi && ui.right && (this.rightStickConsumed = !1), this.peek = Gi, Ri || null === ii ? Ri && (null === (Pi = this.idleResume) || void 0 === Pi ? void 0 : Pi.name) === Ri.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ii,
            left: ui.left && this.leftStickConsumed,
            right: ui.right && this.rightStickConsumed
          }, Ri && (this.idleResume = null);
          for (let Ri = 0; Ri < ei.bb; Ri++) this.previousHeld[Ri] && !this.held[Ri] && (this.suppressedReleases[Ri] = !0)
        }
        var Di, Zi;
        (this.handOffPending = !1, Ri) && (Ui && !Wi.has(Ri.name) && this.consumeWakePress(Ri), Ri.onFrame(this.buildInput(ii, ui, Ui)), this.peek && (null === (Di = this.consumers.get(this.peek.over)) || void 0 === Di || null === (Zi = Di.onPeekFrame) || void 0 === Zi || Zi.call(Di, this.buildInput(ii, ui, !1, this.peek.stick))))
      }
      consumeWakePress(ii) {
        for (let Ri = 0; Ri < ei.bb; Ri++) {
          var ui, Ui;
          const Wi = ei.fb[Ri];
          (null !== (ui = null === (Ui = ii.wakePressActs) || void 0 === Ui ? void 0 : Ui.call(ii, Wi)) && void 0 !== ui ? ui : mi.includes(Wi)) || (this.held[Ri] ? this.consumedButtons[Ri] = !0 : this.lastFrame.values[Ri] >= ei.V && (this.wakeOwned[Ri] = !0))
        }
      }
      pickActive() {
        for (const ii of Ri) {
          const ui = this.consumers.get(ii);
          if (ui && ui.isActive()) return ui
        }
        return null
      }
      deactivateCurrent() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ui, ei, Ri, Wi;
        this.activeName && (null === (Ui = this.consumers.get(this.activeName)) || void 0 === Ui || null === (ei = Ui.onDeactivate) || void 0 === ei || ei.call(Ui, ii));
        this.peek && !ui && (null === (Ri = this.consumers.get(this.peek.over)) || void 0 === Ri || null === (Wi = Ri.onDeactivate) || void 0 === Wi || Wi.call(Ri, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Ri = 0; Ri < ei.bb; Ri++) this.held[Ri] && (this.consumedButtons[Ri] = !0);
        const {
          leftStick: ui,
          rightStick: Ui
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ii && (this.leftStickConsumed || Math.hypot(ui.x, ui.y) >= Gi), this.rightStickConsumed = "right" !== ii && (this.rightStickConsumed || Math.hypot(Ui.x, Ui.y) >= Gi)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ii) {
        const ui = (0, ei.u)(ii);
        this.held[ui] && (this.consumedButtons[ui] = !0)
      }
      buildInput(ii, ui, Ui, Ri) {
        const Wi = this.held,
          mi = this.previousHeld,
          li = Ri ? new Array(ei.bb).fill(!0) : [...this.consumedButtons],
          Gi = Ri ? li : [...this.suppressedReleases],
          Ii = !this.leftStickConsumed && (!Ri || "left" === Ri),
          vi = !this.rightStickConsumed && (!Ri || "right" === Ri);
        return {
          frame: ii,
          dtMs: ui,
          isHeld: ii => {
            const ui = (0, ei.u)(ii);
            return Wi[ui] && !li[ui]
          },
          wasPressed: ii => {
            const ui = (0, ei.u)(ii);
            return Wi[ui] && !mi[ui] && !li[ui]
          },
          wasReleased: ii => {
            const ui = (0, ei.u)(ii);
            return !Wi[ui] && mi[ui] && !Gi[ui]
          },
          value: ui => {
            const Ui = (0, ei.u)(ui);
            return li[Ui] ? 0 : ii.values[Ui]
          },
          leftStick: Ii ? ii.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: vi ? ii.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Ui
        }
      }
    }
  },
  12595: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Pi.f,
      f: () => Pi.j,
      i: () => ki,
      l: () => ji,
      p: () => ni,
      r: () => Vi
    });
    var ei = Ui(80),
      Ri = Ui(1073),
      Wi = Ui(31),
      mi = Ui(1928),
      li = Ui(45),
      Gi = Ui(12600),
      Ii = Ui(12562),
      vi = Ui(12591),
      Si = Ui(12553),
      Pi = Ui(2612),
      Di = Ui(12605);
    const Zi = {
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
      Xi = "controllerSettings",
      Qi = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      zi = ["auto", ...Gi.d],
      Yi = ii => ui => "number" === typeof ui && Number.isFinite(ui) ? (0, Di.z)(ui, ii) : void 0,
      di = ii => "boolean" === typeof ii ? ii : void 0,
      si = ii => ui => (0, Ri.j)(ii, ui) ? ui : void 0,
      Oi = {
        lookSensitivityX: Yi(Di.jb),
        lookSensitivityY: Yi(Di.jb),
        aimLookSensitivity: Yi(Di.k),
        invertLookX: di,
        invertLookY: di,
        lookCurve: si(Ii.R),
        lookDeadzone: Yi(Di.B),
        moveDeadzone: Yi(Di.B),
        swapSticks: di,
        autoSprint: di,
        sneakMode: si(["toggle", "hold"]),
        tapHoldTime: si(["short", "medium", "long"]),
        attackMode: si(["hold", "toggle"]),
        promptFamily: si(zi),
        hideButtonHints: di,
        vibration: di,
        cursorSpeed: Yi(Di.A),
        cursorMagnetism: di,
        buttonRepeat: si(Ii.w),
        largePointer: di,
        menuBackToCategories: di,
        swapConfirmBack: di,
        menuNavigation: si(["hybrid", "focus", "cursor"]),
        inventoryNavigation: si(["hybrid", "slot", "cursor"]),
        quickChat: si(["wheel", "off"]),
        leaderboardButton: si(["shop", "leaderboard"]),
        gyroAiming: di,
        gyroSensitivity: Yi(Di.N),
        gyroActivation: si(["always", "aiming", "button"]),
        gyroButton: si(Ii.fb),
        emoteButton: si(["tapHold", "wheel"])
      },
      ti = [{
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
      Ti = ii => {
        const ui = {};
        if ("object" !== typeof ii || null === ii) return ui;
        for (const [Ui, ei] of Object.entries(ii)) Object.prototype.hasOwnProperty.call(vi.i, Ui) && (0, Ri.j)(Ii.fb, ei) && (ui[Ui] = ei);
        return ui
      },
      qi = ii => {
        const ui = {};
        for (const Ui of Object.keys(Zi))("bindings" === Ui ? Object.keys(ii.bindings).length > 0 : ii[Ui] !== Zi[Ui]) && (ui[Ui] = ii[Ui]);
        0 !== Object.keys(ui).length ? li.i.setItem(Xi, ui) : li.i.removeItem(Xi)
      };
    let gi = (() => {
        const ii = li.i.getItem(Xi),
          ui = (ii => {
            const ui = "object" === typeof ii && null !== ii ? ii : {},
              Ui = {
                ...Zi,
                bindings: Ti(ui.bindings)
              };
            for (const Ri of Object.keys(Oi)) {
              const ii = Oi[Ri](ui[Ri]);
              void 0 !== ii && (Ui[Ri] = ii)
            }
            const ei = Object.keys(ui).filter((ii => !!Object.prototype.hasOwnProperty.call(Zi, ii) && ("bindings" === ii ? "object" !== typeof ui.bindings || null === ui.bindings || Object.keys(ui.bindings).length !== Object.keys(Ui.bindings).length : Ui[ii] !== ui[ii])));
            return ei.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${ei.join(", ")}`), Ui
          })(ii);
        return null !== ii && void 0 !== ii && qi(ui), ui
      })(),
      ri = {
        ...gi,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ii = {},
            ui = new URLSearchParams(window.location.search);
          for (const {
              param: Ui,
              key: ei
            }
            of ti) {
            const Ri = Oi[ei](ui.get(Ui));
            void 0 !== Ri && (ii[ei] = Ri)
          }
          return ii
        })()
      };
    const ki = () => ri,
      ji = () => {
        var ii, ui;
        const Ui = ki().promptFamily;
        return "auto" !== Ui ? Ui : null !== (ii = null === (ui = Si.e.getActivePad()) || void 0 === ui ? void 0 : ui.family) && void 0 !== ii ? ii : "xbox"
      },
      ni = ii => {
        const ui = ri;
        gi = {
          ...gi,
          ...ii
        }, qi(gi), ri = {
          ...ri,
          ...ii
        }, (ii => {
          Wi.h.dS(Pi.j, ri), Qi.some((ui => ii[ui] !== ri[ui])) && Wi.h.dS(Pi.f, ri)
        })(ui)
      },
      Vi = () => {
        const [ii, ui] = (0, ei.useState)(ri);
        return (0, mi.h)(Pi.j, ui), ii
      }
  },
  13106: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    const ei = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Ri = ii => ei.has(ii)
  },
  12553: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si.c,
      e: () => Xi
    });
    var ei = Ui(12562),
      Ri = Ui(12571),
      Wi = Ui(12575),
      mi = Ui(12582),
      li = Ui(1887),
      Gi = Ui(1906),
      Ii = Ui(1893),
      vi = Ui(12584),
      Si = Ui(2612);
    const Pi = Wi.d.max,
      Di = ii => {
        const ui = new Array(ei.bb).fill(0);
        for (let Ui = 0; Ui < ei.bb && Ui < ii.buttons.length; Ui++) {
          const Ri = ii.buttons[Ui];
          ui[Ui] = Ri.pressed && !(0, ei.Q)(Ui) ? Math.max(Ri.value, ei.G) : Ri.value
        }
        return ui
      },
      Zi = (ii, ui) => {
        var Ui, ei;
        return {
          x: null !== (Ui = ii.axes[ui]) && void 0 !== Ui ? Ui : 0,
          y: null !== (ei = ii.axes[ui + 1]) && void 0 !== ei ? ei : 0
        }
      };
    const Xi = new class {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mi.e;
        this.readGamepads = ii, this.requireTrustedPads = ui, this.nativeReader = Ui, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, li.f)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ii => {
          ii.isTrusted && this.trustedIndices.add(ii.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ii => {
          this.trustedIndices.delete(ii.gamepad.index)
        }, this.xS = ii => {
          if (this.rafId = 0, !this.running) return;
          const ui = 0 === this.lastTimestampMs ? 16 : Math.min(100, ii - this.lastTimestampMs);
          this.lastTimestampMs = ii;
          try {
            this.poll(ii, ui)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.xS))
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
      onFrame(ii) {
        return this.frameListeners.add(ii), () => {
          this.frameListeners.delete(ii)
        }
      }
      onActivePadChanged(ii) {
        return this.connectionListeners.add(ii), () => {
          this.connectionListeners.delete(ii)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ii) {
        return this.connectedListeners.add(ii), () => {
          this.connectedListeners.delete(ii)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ii = this.readPads()[this.activeInfo.index],
          ui = ii ? this.readPad(ii) : null;
        return ui && ui.id === this.activeInfo.id ? ii : null
      }
      poll(ii, ui) {
        var Ui, Ri;
        const mi = this.readPads();
        let li = null,
          Gi = !1;
        const Ii = [],
          vi = Math.max(mi.length, this.slots.length);
        for (let di = 0; di < vi; di++) {
          var Si;
          const ui = di < mi.length ? mi[di] : null,
            Ui = ui ? this.readPad(ui) : null;
          if (!Ui || !Ui.connected || !this.isUsable(Ui)) {
            this.slots[di] = null;
            continue
          }
          let Ri = this.slots[di];
          Ri && Ri.id === Ui.id || (Ri = {
            id: Ui.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new Wi.c,
            rightRest: new Wi.c
          }, this.slots[di] = Ri);
          const vi = Zi(Ui, 0),
            Xi = Zi(Ui, 2),
            Qi = "standard" === Ui.mapping ? 0 : Wi.i,
            zi = null === Ri.lastPollMs ? 0 : Math.min(Math.max(0, ii - Ri.lastPollMs), Wi.e);
          Ri.lastPollMs = ii, Ri.leftInBandMs = Math.hypot(vi.x, vi.y) < Pi ? null === Ri.leftInBandMs ? 0 : Ri.leftInBandMs + zi : null, Ri.rightInBandMs = Math.hypot(Xi.x, Xi.y) < Pi ? null === Ri.rightInBandMs ? 0 : Ri.rightInBandMs + zi : null, !Ri.leftSettled && null !== Ri.leftInBandMs && Ri.leftInBandMs >= Qi && (Ri.leftSettled = !0), !Ri.rightSettled && null !== Ri.rightInBandMs && Ri.rightInBandMs >= Qi && (Ri.rightSettled = !0), Ri.leftRest.observe(vi, ii), Ri.rightRest.observe(Xi, ii);
          const Yi = Di(Ui),
            si = (0, ei.x)(Yi, Ri.held),
            Oi = Ri.held,
            ti = si.map(((ii, ui) => ii && !Oi[ui]));
          Ri.held = si;
          const Ti = {
            pad: Ui,
            slot: Ri,
            values: Yi
          };
          di === (null === (Si = this.activeInfo) || void 0 === Si ? void 0 : Si.index) && Ui.id === this.activeInfo.id ? (li = Ti, Gi = ti.includes(!0)) : ti.includes(!0) && Ii.push({
            polled: Ti,
            rose: ti
          })
        }
        const Xi = this.slots.some((ii => null !== ii));
        if (Xi !== this.anyPadConnected) {
          this.anyPadConnected = Xi;
          for (const ii of this.connectedListeners) ii()
        }
        const Qi = null !== (Ui = null === (Ri = li) || void 0 === Ri ? void 0 : Ri.slot.held) && void 0 !== Ui ? Ui : [],
          zi = Gi ? void 0 : Ii.find((ii => {
            let {
              rose: ui
            } = ii;
            return ui.some(((ii, ui) => ii && !Qi[ui]))
          }));
        if (zi ? (li = zi.polled, this.setActive(zi.polled.pad)) : this.activeInfo && !li && this.setActive(null), !li || !this.activeInfo) return;
        const Yi = ((ii, ui) => {
          let {
            pad: Ui,
            slot: Ri,
            values: Wi
          } = ii;
          const mi = (0, ei.D)(ui);
          return mi.values = Wi, Ri.leftSettled && (mi.leftStick = Ri.leftRest.apply(Zi(Ui, 0))), Ri.rightSettled && (mi.rightStick = Ri.rightRest.apply(Zi(Ui, 2))), mi
        })(li, ii);
        for (const ei of this.frameListeners) ei(Yi, ui, this.activeInfo)
      }
      readPad(ii) {
        const ui = this.readSnapshot(ii);
        return ui && (0, Ii.f)(ui) ? (0, vi.b)(ui) : ui
      }
      readSnapshot(ii) {
        if (this.nativeReader) try {
          return this.nativeReader(ii)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, mi.j)(ii)
      }
      isUsable(ii) {
        if ((0, li.n)(ii.id)) return !1;
        const ui = !this.requireTrustedPads || this.trustedIndices.has(ii.index);
        return (0, li.b)(ii, this.androidChromium) ? ui : (this.warnedNonStandardIds.has(ii.id) || (this.warnedNonStandardIds.add(ii.id), console.warn(`Controller "${ii.id}" has no standard button mapping, so it is ignored.`)), ui && (0, Gi.d)(ii), !1)
      }
      setActive(ii) {
        this.activeInfo = ii ? {
          index: ii.index,
          id: ii.id,
          family: (0, Ri.b)(ii.id, ii.vendorName)
        } : null;
        for (const ui of this.connectionListeners) ui(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ii) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ii)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.xS))
      }
    }(mi.f, !0);
    Xi.listenForConnections()
  },
  13115: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = {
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
  13227: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => li
    });
    var ei = Ui(31),
      Ri = Ui(13219);
    let Wi = !1;
    const mi = () => Wi,
      li = ii => {
        ii !== Wi && (Wi = ii, ei.h.dS(Ri.k, Wi))
      }
  },
  13223: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      e: () => Gi
    });
    var ei = Ui(31),
      Ri = Ui(13219);
    let Wi = null,
      mi = 0;
    const li = () => Wi,
      Gi = ii => {
        null === ii && null === Wi || (Wi = null === ii ? null : {
          id: ++mi,
          holdMs: ii
        }, ei.h.dS(Ri.m, Wi))
      }
  },
  13235: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      f: () => li
    });
    var ei = Ui(31),
      Ri = Ui(13219);
    let Wi = !1;
    const mi = () => Wi,
      li = ii => {
        ii !== Wi && (Wi = ii, ei.h.dS(Ri.o, Wi))
      }
  },
  13352: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      i: () => li
    });
    var ei = Ui(31),
      Ri = Ui(13219);
    let Wi = !1;
    const mi = () => Wi,
      li = ii => {
        ii !== Wi && (Wi = ii, ei.h.dS(Ri.q, Wi))
      }
  },
  13164: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    class ei {
      constructor() {
        this.downAtMs = null
      }
      update(ii, ui, Ui, ei) {
        if (ii) return this.downAtMs = Ui, null;
        if (null === this.downAtMs) return null;
        const Ri = Ui - this.downAtMs >= ei;
        return ui ? Ri ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Ri ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12643: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Si,
      e: () => Pi,
      h: () => li,
      j: () => di,
      k: () => Yi
    });
    var ei = Ui(45),
      Ri = Ui(12600),
      Wi = Ui(12562);
    const mi = (() => {
        try {
          return Ui(12652)
        } catch {
          return null
        }
      })(),
      li = [...Wi.fb, "LeftStick", "RightStick"],
      Gi = new Map,
      Ii = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      vi = (new Set(Object.values(Ii)), {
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
      Si = (ii, ui) => {
        var Ui, ei;
        return null !== (Ui = null === (ei = vi[Ii[ii]]) || void 0 === ei ? void 0 : ei[ui]) && void 0 !== Ui ? Ui : 1
      },
      Pi = (ii, ui) => {
        const Ui = `./${Ii[ii]}/${ui}.svg`;
        let ei = Gi.get(Ui);
        return void 0 === ei && (ei = mi ? mi(Ui) : "", Gi.set(Ui, ei)), ei
      },
      Di = new Set,
      Zi = [],
      Xi = ii => {
        if (!Di.has(ii)) {
          Di.add(ii);
          for (const ui of li) {
            const Ui = Pi(ii, ui);
            if (Ui) {
              const ii = new Image;
              ii.crossOrigin = "anonymous", ii.src = Ui, Zi.push(ii)
            }
          }
        }
      },
      Qi = "controllerGlyphFamily";
    let zi = null;
    const Yi = ii => {
        ii !== zi && (zi = ii, ei.i.setItem(Qi, ii), Xi(ii))
      },
      di = () => {
        const ii = ei.i.getItem(Qi);
        (0, Ri.f)(ii) && ii !== zi && (zi = ii, Xi(ii))
      }
  },
  13374: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ci,
      c: () => oi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(1928),
      mi = Ui(12587),
      li = Ui(12553),
      Gi = Ui(12619),
      Ii = Ui(12595);
    const vi = {
        x: 0,
        y: 0,
        z: 0
      },
      Si = Math.PI / 180,
      Pi = ii => Math.hypot(ii.x, ii.y, ii.z),
      Di = (ii, ui) => ({
        x: ii.x * ui,
        y: ii.y * ui,
        z: ii.z * ui
      }),
      Zi = (ii, ui) => ({
        x: ii.x + ui.x,
        y: ii.y + ui.y,
        z: ii.z + ui.z
      }),
      Xi = (ii, ui) => ({
        x: ii.x - ui.x,
        y: ii.y - ui.y,
        z: ii.z - ui.z
      }),
      Qi = ii => {
        const ui = Pi(ii);
        return 0 === ui ? vi : Di(ii, 1 / ui)
      },
      zi = ii => ({
        min: {
          ...ii
        },
        max: {
          ...ii
        }
      }),
      Yi = (ii, ui) => ({
        min: {
          x: Math.min(ii.min.x, ui.x),
          y: Math.min(ii.min.y, ui.y),
          z: Math.min(ii.min.z, ui.z)
        },
        max: {
          x: Math.max(ii.max.x, ui.x),
          y: Math.max(ii.max.y, ui.y),
          z: Math.max(ii.max.z, ui.z)
        }
      }),
      di = (ii, ui) => ii.max.x - ii.min.x <= ui && ii.max.y - ii.min.y <= ui && ii.max.z - ii.min.z <= ui;
    class si {
      constructor() {
        this.bias = vi, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = vi, this.windowSec = 0
      }
      update(ii) {
        const ui = this.gyroRange ? Yi(this.gyroRange, ii.gyro) : zi(ii.gyro),
          Ui = ii.accel ? this.accelRange ? Yi(this.accelRange, ii.accel) : zi(ii.accel) : null;
        if (!di(ui, 1) || Ui && !di(Ui, .01)) return void this.restartWindow(ii);
        if (this.gyroRange = ui, this.accelRange = Ui, this.sum = Zi(this.sum, Di(ii.gyro, ii.dtSec)), this.windowSec += ii.dtSec, this.windowSec < 1) return;
        const ei = Di(this.sum, 1 / this.windowSec);
        if (Pi(ei) > 5) return;
        const Ri = Xi(ei, this.bias);
        let Wi = 0;
        !this.calibrated || this.windowSec >= 3 ? Wi = 1 : Pi(Ri) <= 1 && (Wi = Math.min(1, ii.dtSec / 1)), this.bias = Zi(this.bias, Di(Ri, Wi)), this.calibrated = this.calibrated || Wi > 0
      }
      correct(ii) {
        return Xi(ii, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = vi, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = vi, this.windowSec = 0
      }
      restartWindow(ii) {
        this.gyroRange = zi(ii.gyro), this.accelRange = ii.accel ? zi(ii.accel) : null, this.sum = vi, this.windowSec = 0
      }
    }
    class Oi {
      constructor() {
        this.down = null
      }
      update(ii, ui, Ui) {
        const ei = Qi(Di(ui, -1));
        if (!this.down) return this.down = ei, ei;
        const Ri = Di(ii, Si * Ui),
          Wi = this.down,
          mi = {
            x: Wi.x - (Ri.y * Wi.z - Ri.z * Wi.y),
            y: Wi.y - (Ri.z * Wi.x - Ri.x * Wi.z),
            z: Wi.z - (Ri.x * Wi.y - Ri.y * Wi.x)
          },
          li = 0 === Pi(ei) ? 0 : Math.min(1, Ui / .25);
        var Gi, Ii;
        return this.down = Qi((Ii = li, Zi(Gi = mi, Di(Xi(ei, Gi), Ii)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class ti {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ii, ui, Ui) {
        const ei = Math.hypot(ii, ui),
          Ri = Math.max(0, Math.min(1, (ei - 2) / 2)),
          Wi = {
            yaw: ii * (1 - Ri),
            pitch: ui * (1 - Ri),
            dtSec: Ui
          };
        for (this.entries.push(Wi), this.windowSec += Ui; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let mi = 0,
          li = 0;
        for (const Ii of this.entries) mi += Ii.yaw * Ii.dtSec, li += Ii.pitch * Ii.dtSec;
        const Gi = this.windowSec > 0 ? {
          yaw: mi / this.windowSec,
          pitch: li / this.windowSec
        } : {
          yaw: Wi.yaw,
          pitch: Wi.pitch
        };
        return {
          yaw: ii * Ri + Gi.yaw,
          pitch: ui * Ri + Gi.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Ti {
      constructor() {
        this.calibrator = new si, this.gravity = new Oi, this.smoother = new ti
      }
      process(ii, ui, Ui) {
        const ei = Math.max(0, Math.min(.05, ui));
        this.calibrator.update({
          ...ii,
          dtSec: ei
        });
        const Ri = this.calibrator.correct(ii.gyro);
        let Wi = Ri.y;
        "player" === Ui && ii.accel && (Wi = ((ii, ui) => {
          const Ui = ii.y * ui.y + ii.z * ui.z;
          return -Math.sign(Ui) * Math.min(1.41 * Math.abs(Ui), Math.hypot(ii.y, ii.z))
        })(Ri, this.gravity.update(Ri, ii.accel, ei)));
        const mi = this.smoother.apply(Wi, Ri.x, ei),
          li = ((ii, ui) => {
            const Ui = Math.hypot(ii, ui);
            if (Ui >= 1) return {
              yaw: ii,
              pitch: ui
            };
            const ei = Ui / 1;
            return {
              yaw: ii * ei,
              pitch: ui * ei
            }
          })(mi.yaw, mi.pitch);
        return {
          yawDeg: li.yaw * ei,
          pitchDeg: li.pitch * ei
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
    const qi = (ii, ui) => {
      var Ui, ei, Ri;
      const Wi = ui * Si,
        mi = null !== (Ui = ii.beta) && void 0 !== Ui ? Ui : 0,
        li = null !== (ei = ii.gamma) && void 0 !== ei ? ei : 0;
      return {
        x: mi * Math.cos(Wi) - li * Math.sin(Wi),
        y: mi * Math.sin(Wi) + li * Math.cos(Wi),
        z: null !== (Ri = ii.alpha) && void 0 !== Ri ? Ri : 0
      }
    };
    var gi = Ui(13383);
    class ri {
      constructor(ii, ui, Ui) {
        this.hid = ii, this.sink = ui, this.onControllersChanged = Ui, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ii => {
          this.openController(ii.device).catch((ii => {
            console.warn("Could not open motion controller", ii)
          }))
        }, this.onDisconnect = ii => {
          this.opening.has(ii.device) && this.disconnectedWhileOpening.add(ii.device);
          const ui = this.controllers.get(ii.device);
          ui && (this.forget(ui), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ii = await this.hid.getDevices();
        for (const ui of ii) await this.openController(ui).catch((ii => {
          console.warn("Could not open motion controller", ii)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ii of [...this.controllers.values()]) this.forget(ii);
        this.onControllersChanged()
      }
      async request() {
        const ii = await this.hid.requestDevice({
          filters: gi.g
        });
        let ui = 0;
        for (const Ui of ii) await this.openController(Ui).catch((ii => {
          console.warn("Could not open motion controller", ii), ui++
        }));
        return ui
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ii => null !== (0, gi.c)(ii.vendorId, ii.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ii => ii.kind))
      }
      forget(ii) {
        ii.device.removeEventListener("inputreport", ii.onReport), this.controllers.get(ii.device) === ii && this.controllers.delete(ii.device)
      }
      async openController(ii) {
        const ui = (0, gi.c)(ii.vendorId, ii.productId);
        if (!ui || !this.running || this.controllers.has(ii) || this.opening.has(ii)) return;
        this.opening.add(ii);
        let Ui = !1;
        try {
          ii.opened || await ii.open()
        } finally {
          this.opening.delete(ii), Ui = this.disconnectedWhileOpening.delete(ii)
        }
        if (Ui) return void ii.close().catch((ii => {
          console.debug("Could not close an unplugged motion controller", ii)
        }));
        if (!this.running) return;
        const ei = {
          device: ii,
          kind: ui,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ii => {
            this.onReport(ei, ii)
          }
        };
        this.controllers.set(ii, ei), ii.addEventListener("inputreport", ei.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(ei)
        } catch (Ri) {
          console.warn(`Could not turn on motion for ${ui}`, Ri), this.controllers.get(ii) === ei && (this.forget(ei), this.onControllersChanged())
        }
      }
      async enableMotion(ii) {
        let {
          device: ui,
          kind: Ui
        } = ii;
        if ((0, gi.e)(Ui))
          for (const ei of gi.u[Ui]) await ui.receiveFeatureReport(ei).catch((ii => {
            console.debug(`Motion controller feature report ${ei} unavailable`, ii)
          }));
        else
          for (let ei = 0; ei < 2; ei++)
            for (const {
                subcommand: ii,
                args: Ui
              }
              of gi.x) await ui.sendReport(gi.y, (0, gi.b)(this.switchPacketCounter++, ii, Ui)), await new Promise((ii => {
              setTimeout(ii, 60)
            }))
      }
      onReport(ii, ui) {
        const Ui = (0, gi.q)(ii.kind, ui.reportId, ui.data, ii.device.productId);
        if (!Ui) return;
        const ei = null === ii.lastEventMs ? 0 : (ui.timeStamp - ii.lastEventMs) / 1e3;
        ii.lastEventMs = ui.timeStamp;
        let Ri = Ui.dtSec;
        if (null !== Ri && ei > 0 && (Ri = Math.max(.001, Math.min(.017, ei / Ui.readings.length))), null === Ri && null !== Ui.sensorClock && (0, gi.e)(ii.kind)) {
          const ui = (0, gi.r)(ii.kind, ii.lastClock, Ui.sensorClock);
          ii.lastClock = Ui.sensorClock, Ri = 0 === ui ? null : ui
        }
        if (ii.lastReadingMs = ui.timeStamp, this.isPreferred(ii, ui.timeStamp))
          for (const mi of Ui.readings) {
            var Wi;
            this.sink(mi, null !== (Wi = Ri) && void 0 !== Wi ? Wi : ei, `hid${ii.openedOrder}`)
          }
      }
      isPreferred(ii, ui) {
        const Ui = ii => 1e6 * gi.m[ii.kind] + ii.openedOrder;
        for (const ei of this.controllers.values())
          if (ei !== ii && ui - ei.lastReadingMs < 500 && Ui(ei) < Ui(ii)) return !1;
        return !0
      }
    }
    var ki = Ui(121);
    const ji = () => DeviceMotionEvent,
      ni = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, ki.isMobile)(),
      Vi = () => {
        var ii;
        const ui = null === (ii = window.screen.orientation) || void 0 === ii ? void 0 : ii.angle;
        return "number" === typeof ui ? ui : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Hi {
      constructor(ii, ui) {
        this.sink = ii, this.onStateChanged = ui, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ii => {
            console.warn("Could not enable the motion sensor", ii)
          }))
        }, this.onMotion = ii => {
          const ui = ii.rotationRate;
          if (!ui || null === ui.alpha && null === ui.beta && null === ui.gamma) return;
          const Ui = null === this.lastEventMs ? 0 : (ii.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ii.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: qi(ui, Vi()),
            accel: null
          }, Ui, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof ji().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ii = ji().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ii) return void this.listen();
        let ui;
        this.disarmGestureRequest();
        try {
          ui = await ii.call(DeviceMotionEvent)
        } catch (Ui) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Ui
        }
        this.wanted && ("granted" === ui ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ii) {
        this.state !== ii && (this.state = ii, this.onStateChanged())
      }
    }
    const Ei = "controllerGyroStatusChanged",
      fi = {
        Ry: 0,
        Wy: 0
      },
      Ni = ii => {
        var ui, Ui;
        return "undefined" === typeof document || (null === (ui = null === (Ui = document.featurePolicy) || void 0 === Ui ? void 0 : Ui.allowsFeature(ii)) || void 0 === ui || ui)
      };
    class yi {
      constructor() {
        this.processor = new Ti, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ii => {
          const ui = ii.gyroAiming && li.e.hasConnectedPad();
          var Ui, ei;
          ui !== this.phoneRunning && (this.phoneRunning = ui, ui ? null === (Ui = this.phone) || void 0 === Ui || Ui.start() : null === (ei = this.phone) || void 0 === ei || ei.stop());
          if (ii.gyroAiming !== this.running) {
            var Ri, Wi;
            if (this.running = ii.gyroAiming, this.running) null === (Ri = this.hid) || void 0 === Ri || Ri.start().catch((ii => {
              console.warn("Could not open motion controllers", ii)
            }));
            else null === (Wi = this.hid) || void 0 === Wi || Wi.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Ri.h.dS(Ei, this.getStatus())
        };
        const ii = (() => {
            var ii;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ii = navigator.hid) && void 0 !== ii ? ii : null
          })(),
          ui = Ni("hid");
        this.hidBlocked = null !== ii && !ui, this.hid = ii && ui ? new ri(ii, ((ii, ui, Ui) => {
          this.lastHidReadingMs = performance.now(), this.feed(ii, ui, "player", Ui)
        }), this.publishStatus) : null;
        const Ui = Ni("accelerometer") && Ni("gyroscope");
        this.phoneBlocked = ni() && !Ui, this.phone = ni() && Ui ? new Hi(((ii, ui, Ui) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ii, ui, "local", Ui)
        }), this.publishStatus) : null, Ri.h.subscribe(Ii.f, this.syncWithSettings), li.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Ii.i)()), this.publishStatus()
        })), this.syncWithSettings((0, Ii.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ii, ui, Ui, ei;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ii = null === (ui = this.hid) || void 0 === ui ? void 0 : ui.getConnectedKinds()) && void 0 !== ii ? ii : [],
          phoneMotion: null !== (Ui = null === (ei = this.phone) || void 0 === ei ? void 0 : ei.getState()) && void 0 !== Ui ? Ui : "off",
          padConnected: li.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ii;
        await (null === (ii = this.phone) || void 0 === ii ? void 0 : ii.requestPermission())
      }
      drainLookDelta() {
        const ii = performance.now();
        ii - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ii;
        const ui = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Ui = (0, Ii.i)();
        return Ui.gyroAiming && (ii => {
          let {
            activation: ui,
            isHeld: Ui,
            useButton: ei,
            gyroButton: Ri
          } = ii;
          return "always" === ui || Ui("aiming" === ui ? ei : Ri)
        })({
          activation: Ui.gyroActivation,
          isHeld: ii => Gi.e.isButtonHeld(ii),
          useButton: (0, mi.j)("use"),
          gyroButton: Ui.gyroButton
        }) ? ((ii, ui) => ({
          Ry: -ii.yawDeg * ui * Si,
          Wy: -ii.pitchDeg * ui * Si
        }))(ui, Ui.gyroSensitivity) : fi
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ii, ui) {
        this.feed(ii, ui, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ii, ui, Ui, ei) {
        this.source !== ei && (this.processor.reset(), this.source = ei);
        const Ri = this.processor.process(ii, ui, Ui);
        this.pendingYawDeg += Ri.yawDeg, this.pendingPitchDeg += Ri.pitchDeg
      }
    }
    let Ki = null;
    const ci = () => (Ki || (Ki = new yi), Ki),
      oi = () => {
        const [ii, ui] = (0, ei.useState)((() => ci().getStatus()));
        return (0, Wi.h)(Ei, ui), (0, ei.useEffect)((() => {
          ui(ci().getStatus())
        }), []), ii
      }
  },
  13383: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Oi,
      c: () => Gi,
      e: () => ei,
      g: () => li,
      i: () => Ii,
      m: () => vi,
      q: () => Yi,
      r: () => Qi,
      u: () => Ti,
      x: () => ti,
      y: () => di
    });
    const ei = ii => "dualShock4" === ii || "dualSense" === ii,
      Ri = 1356,
      Wi = 1406,
      mi = [{
        vendorId: Ri,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Ri,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Ri,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Ri,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Ri,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Wi,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Wi,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Wi,
        productId: 8199,
        kind: "joyConRight"
      }],
      li = mi.map((ii => {
        let {
          vendorId: ui,
          productId: Ui
        } = ii;
        return {
          vendorId: ui,
          productId: Ui
        }
      })),
      Gi = (ii, ui) => {
        var Ui, ei;
        return null !== (Ui = null === (ei = mi.find((Ui => Ui.vendorId === ii && Ui.productId === ui))) || void 0 === ei ? void 0 : ei.kind) && void 0 !== Ui ? Ui : null
      },
      Ii = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      vi = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Si = 2e3 / 32767,
      Pi = 1 / 8192,
      Di = 936 / 13371,
      Zi = (ii, ui, Ui) => ({
        x: ii.getInt16(ui, !0) * Ui,
        y: ii.getInt16(ui + 2, !0) * Ui,
        z: ii.getInt16(ui + 4, !0) * Ui
      }),
      Xi = ii => 0 === ii.x && 0 === ii.y && 0 === ii.z,
      Qi = (ii, ui, Ui) => null === ui ? null : "dualShock4" === ii ? 16 * (Ui - ui & 65535) / 3 / 1e6 : (Ui - ui >>> 0) / 3 / 1e6,
      zi = (ii, ui) => "joyConRight" === ui ? {
        x: ii.y,
        y: -ii.z,
        z: -ii.x
      } : {
        x: -ii.y,
        y: ii.z,
        z: -ii.x
      },
      Yi = (ii, ui, Ui, Ri) => ei(ii) ? ((ii, ui, Ui, ei) => {
        const Ri = ((ii, ui, Ui) => "dualShock4" === ii ? 1 === ui && Ui >= 63 ? 0 : 17 === ui && Ui >= 65 ? 2 : null : 1 === ui && Ui >= 62 ? 0 : 49 === ui && Ui >= 63 ? 1 : null)(ii, ui, Ui.byteLength);
        if (null === Ri) return null;
        if (2976 === ei && 1 === ui && 0 !== (4 & Ui.getUint8(30))) return null;
        const Wi = Ri + ("dualShock4" === ii ? 12 : 15),
          mi = Zi(Ui, Wi, Si),
          li = Zi(Ui, Wi + 6, Pi);
        return Xi(mi) && Xi(li) ? null : {
          readings: [{
            gyro: mi,
            accel: li
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ii ? Ui.getUint16(Ri + 9, !0) : Ui.getUint32(Ri + 27, !0)
        }
      })(ii, ui, Ui, Ri) : ((ii, ui, Ui) => {
        if (48 !== ui && 49 !== ui || Ui.byteLength < 48) return null;
        const ei = [];
        for (let Ri = 0; Ri < 3; Ri++) {
          const ui = Zi(Ui, 12 + 12 * Ri, 244e-6),
            Wi = Zi(Ui, 18 + 12 * Ri, Di);
          if (Xi(Wi) && Xi(ui)) return null;
          ei.push({
            gyro: zi(Wi, ii),
            accel: zi(ui, ii)
          })
        }
        return {
          readings: ei,
          dtSec: .005,
          sensorClock: null
        }
      })(ii, ui, Ui),
      di = 1,
      si = [0, 1, 64, 64, 0, 1, 64, 64],
      Oi = (ii, ui, Ui) => new Uint8Array([15 & ii, ...si, ui, ...Ui]),
      ti = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Ti = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12628: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => yi,
      g: () => Ai,
      j: () => ti,
      l: () => Di.l,
      n: () => oi,
      o: () => ci,
      p: () => Ti,
      t: () => Fi,
      w: () => Di.s,
      x: () => Di.v,
      A: () => Mi,
      E: () => Di.A,
      G: () => Hi
    });
    var ei = Ui(80),
      Ri = Ui(22),
      Wi = Ui(31),
      mi = Ui(1928),
      li = Ui(1598),
      Gi = Ui(12595),
      Ii = Ui(12635),
      vi = Ui(12571),
      Si = Ui(12553),
      Pi = Ui(12643),
      Di = Ui(1859),
      Zi = Ui(12562),
      Xi = Ui(13106),
      Qi = Ui(7112),
      zi = Ui(785);
    class Yi {
      constructor(ii) {
        this.deps = ii, this.pads = new Map
      }
      observe(ii, ui, Ui) {
        if (!this.deps.touchOnly) return;
        const ei = this.pads.get(ui.id);
        "proven" !== ei && Ui ? (this.pads.set(ui.id, "proven"), void 0 !== ei && this.deps.onReleased(ui, ii, ii.timestampMs - ei)) : void 0 === ei && (this.pads.set(ui.id, ii.timestampMs), this.deps.onHeld(ui, ii)), this.deps.setMayHide("proven" === this.pads.get(ui.id))
      }
    }
    const di = ii => ii.values.flatMap(((ii, ui) => ii >= Zi.V ? [String(ui)] : [])).join(",") || "none",
      si = (ii, ui, ei, Ri, Wi) => {
        const mi = (0, Di.g)(),
          li = document.visibilityState,
          Gi = document.hasFocus(),
          Ii = "held" === ii ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Ui(6083))), Promise.resolve().then((() => Ui(1612))), Promise.resolve().then((() => Ui(829)))]).then((Ui => {
          let [{
            logControllerHudHoldToGtag: vi
          }, {
            logClientLineFromEveryPage: Si
          }, {
            siteUsed: Pi
          }] = Ui;
          vi(ii, ui.family, null === Wi ? void 0 : Math.round(Wi / 1e3)), Si(Ii, Oi(ui, ei, Ri, Wi, mi, li, Gi, Pi))
        }), (() => {}))
      },
      Oi = (ii, ui, Ui, ei, Ri, Wi, mi, li) => {
        var Gi;
        const Ii = {
          pad_id: ii.id.slice(0, 120),
          pad_family: ii.family,
          pad_mapping: null !== (Gi = null === Ui || void 0 === Ui ? void 0 : Ui.mapping) && void 0 !== Gi ? Gi : "unread",
          pad_axes: Ui ? String(Ui.axes.length) : "unread",
          pad_buttons: Ui ? String(Ui.buttons.length) : "unread",
          pressed: di(ui),
          ms_since_touch: null === Ri ? "none" : String(Math.round(ui.timestampMs - Ri)),
          visibility: Wi,
          focused: String(mi),
          site: li
        };
        return null !== ei && (Ii.held_ms = String(Math.round(ei))), Ii
      };
    const ti = ii => !ii.repeat && !(0, Xi.e)(ii.key),
      Ti = "PadHidesCursor";
    let qi = !1;
    const gi = ii => {
        ii !== qi && (qi = ii, document.documentElement.classList.toggle(Ti, ii))
      },
      ri = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ii) {
          let ui = !1,
            Ui = !1;
          ii.values.forEach(((ii, ei) => {
            const Ri = ii >= (this.buttonsDown[ei] ? Zi.Z : Zi.V);
            Ri && !this.buttonsDown[ei] && (ui = !0, Ui = !0), this.buttonsDown[ei] = Ri
          }));
          return [ii.leftStick, ii.rightStick].forEach(((ii, ei) => {
            const Ri = this.stickAnchors[ei];
            Math.hypot(ii.x, ii.y) < (Ri ? Zi.Z : .3) ? this.stickAnchors[ei] = null : (!Ri || Math.hypot(ii.x - Ri.x, ii.y - Ri.y) >= .3) && (this.stickAnchors[ei] = {
              x: ii.x,
              y: ii.y
            }, ui = !0, Ui ||= !Ri)
          })), ui && (this.lastActivityMs = ii.timestampMs), this.onlyMovedOn = ui && !Ui, ui
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ii) {
          return !(ii - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ii => ii)) || this.stickAnchors.some((ii => null !== ii)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ii => null !== ii))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      ki = (ji = () => Si.e.getActiveGamepad(), new Yi({
        touchOnly: "touchOnly" === (0, zi.d)(),
        setMayHide: Di.t,
        onHeld: (ii, ui) => {
          si("held", ii, ui, ji(), null)
        },
        onReleased: (ii, ui, Ui) => {
          si("released", ii, ui, ji(), Ui)
        }
      }));
    var ji;
    let ni = null,
      Vi = !1;
    const Hi = () => Vi;
    let Ei = null,
      fi = !1,
      Ni = null;
    const yi = () => Ni;
    let Ki = !1;
    const ci = (ii, ui) => {
        if (!ri.observe(ii)) return !1;
        if (ki.observe(ii, ui, ri.isStickOffRest()), Ki && ri.wasOnlyMoveOn() && !(0, Di.l)()) return !1;
        Ki = !1, Vi = !1;
        const Ui = !(0, Di.l)();
        return Ui && (ni = ii, Ni = !qi && fi && Ei ? {
          ...Ei
        } : null), fi = !1, (0, Di.s)("gamepad"), gi(!0), (0, Pi.k)((0, Gi.l)()), Ui
      },
      oi = ii => !(0, Di.l)() || ii === ni,
      Fi = () => {
        ri.reset()
      },
      xi = () => {
        const ii = Ri.c.get("activeInputDevice"),
          ui = "gamepad" === ii ? Si.e.getActivePad() : null;
        return {
          device: ii,
          inGame: (0, li.E)(),
          padMovesMouse: null !== ui && (0, vi.e)(ui.id)
        }
      },
      ai = ii => {
        document.pointerLockElement ? Ei = null : (Ei ??= {
          x: 0,
          y: 0
        }, Ei.x = ii.clientX, Ei.y = ii.clientY)
      },
      Ai = () => {
        const ii = new Qi.d,
          ui = ui => {
            ii.reset(), Ki = !1, (0, Di.s)(ui)
          },
          Ui = ii => {
            if (ii.isTrusted) {
              if (ii instanceof KeyboardEvent) {
                if ((0, Di.p)(ii), !ti(ii)) return;
                Vi = !0
              }
              if (ii instanceof PointerEvent && "touch" === ii.pointerType) return Ei = null, void ui("touch");
              ii instanceof PointerEvent && (ai(ii), fi = !0), ("pointerdown" !== ii.type || (ii => {
                let {
                  device: ui,
                  inGame: Ui,
                  padMovesMouse: ei
                } = ii;
                return !("gamepad" === ui && ei && Ui)
              })(xi())) && ui("keyboardMouse")
            }
          },
          ei = ii => {
            ii.isTrusted && (Ei = null, ui("touch"))
          },
          mi = ii => {
            ii.isTrusted && "touch" !== ii.pointerType && !ii.relatedTarget && (Ei = null)
          },
          li = Ui => {
            if (!Ui.isTrusted || "touch" === Ui.pointerType) return;
            ai(Ui);
            const ei = Ui.movementX || 0,
              Wi = Ui.movementY || 0;
            if (0 === ei && 0 === Wi) return;
            if (fi = !0, gi(!1), "keyboardMouse" === Ri.c.get("activeInputDevice")) return;
            const mi = ri.isHolding(Ui.timeStamp),
              li = xi(),
              Gi = (ii => {
                let {
                  device: ui,
                  inGame: Ui,
                  padMovesMouse: ei,
                  padHolding: Ri
                } = ii;
                return ("gamepad" !== ui || !ei) && "keyboardMouse" !== ui && (Ui || !Ri)
              })({
                ...li,
                inGame: li.inGame && (0, Ii.c)(),
                padHolding: mi
              });
            Gi && ii.add(ei, Wi, Ui.timeStamp) && (ui("keyboardMouse"), Ki = ri.isStickOffRest())
          },
          Gi = ii => {
            gi("gamepad" === ii)
          },
          vi = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Ui, vi), window.addEventListener("pointerdown", Ui, vi), window.addEventListener("wheel", Ui, vi), window.addEventListener("touchstart", ei, vi), window.addEventListener("pointermove", li, vi), window.addEventListener("pointerout", mi, vi);
        const Si = Wi.h.subscribe("appManagerUpdated|activeInputDevice", Gi);
        return Gi(Ri.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Ui, vi), window.removeEventListener("pointerdown", Ui, vi), window.removeEventListener("wheel", Ui, vi), window.removeEventListener("touchstart", ei, vi), window.removeEventListener("pointermove", li, vi), window.removeEventListener("pointerout", mi, vi), Ei = null, Wi.h.unsubscribe(Si), gi(!1)
        }
      },
      Mi = () => {
        const [ii, ui] = (0, ei.useState)(Gi.l);
        return (0, mi.h)(Gi.b, (() => {
          ui((0, Gi.l)())
        })), (0, mi.h)(Si.b, (() => {
          ui((0, Gi.l)())
        })), ii
      }
  },
  12600: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      f: () => Ri
    });
    const ei = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Ri = ii => ei.includes(ii)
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
  12635: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      c: () => vi,
      f: () => Gi,
      j: () => li
    });
    var ei = Ui(22),
      Ri = Ui(2190),
      Wi = Ui(7205);
    const mi = new Map,
      li = (ii, ui) => (mi.has(ii) && console.warn(`Gameplay blocker "${ii}" registered twice; the newer one replaces it.`), mi.set(ii, ui), () => {
        mi.get(ii) === ui && mi.delete(ii)
      }),
      Gi = () => (0, Wi.f)(document.activeElement),
      Ii = function() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [ui, Ui] of mi)
          if (!ii.includes(ui) && Ui()) return ui;
        return null
      },
      vi = function() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === ei.c.get("gameState") && (!(0, Ri.q)() && (!Gi() && null === Ii(ii)))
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
  12562: (ii, ui, Ui) => {
    Ui.d(ui, {
      D: () => Wi,
      G: () => Si,
      I: () => di,
      J: () => ni,
      N: () => si,
      O: () => zi,
      Q: () => Qi,
      R: () => Ii,
      V: () => Pi,
      Z: () => Di,
      bb: () => Ri,
      e: () => Hi,
      fb: () => ei,
      hb: () => ti,
      i: () => ji,
      kb: () => ki,
      m: () => vi,
      nb: () => Vi,
      ob: () => Oi,
      q: () => Gi,
      u: () => li,
      w: () => qi,
      x: () => Yi,
      z: () => Ti
    });
    const ei = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Ri = ei.length,
      Wi = function() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Ri).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ii
        }
      },
      mi = Object.fromEntries(ei.map(((ii, ui) => [ii, ui]))),
      li = ii => mi[ii],
      Gi = function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const ei = Math.hypot(ii.x, ii.y);
        if (ei <= ui) return {
          x: 0,
          y: 0
        };
        const Ri = Math.min(1, (ei - ui) / Math.max(1e-4, Ui - ui));
        return {
          x: ii.x / ei * Ri,
          y: ii.y / ei * Ri
        }
      },
      Ii = ["exponential", "linear", "boost"],
      vi = (ii, ui) => {
        const Ui = Math.hypot(ii.x, ii.y);
        if (0 === Ui) return {
          x: 0,
          y: 0
        };
        const ei = ((ii, ui) => {
          const Ui = Math.max(0, Math.min(1, ii));
          return "linear" === ui ? Ui : Ui * Ui
        })(Ui, ui);
        return {
          x: ii.x / Ui * ei,
          y: ii.y / Ui * ei
        }
      },
      Si = .5,
      Pi = .3,
      Di = .2,
      Zi = li("LT"),
      Xi = li("RT"),
      Qi = ii => ii === Zi || ii === Xi,
      zi = (ii, ui) => {
        const Ui = li(ui);
        return Qi(Ui) ? ii[Ui] > .35 : ii[Ui] >= Si
      },
      Yi = (ii, ui) => ii.map(((ii, Ui) => Qi(Ui) ? ui[Ui] ? ii > .35 : ii >= .55 : ii >= Si)),
      di = ["Up", "Down", "Left", "Right"],
      si = ii => di.includes(ii),
      Oi = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ii.x, ii.y) < ui ? null : Math.abs(ii.x) > Math.abs(ii.y) ? ii.x > 0 ? "Right" : "Left" : ii.y > 0 ? "Down" : "Up"
      },
      ti = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Ti = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      qi = ["default", "slow", "off"],
      gi = 800,
      ri = 250,
      ki = (ii, ui) => "off" === ui ? null : "slow" === ui ? {
        initialDelayMs: Math.max(ii.initialDelayMs, gi),
        intervalMs: Math.max(ii.intervalMs, ri)
      } : ii;
    class ji {
      constructor(ii) {
        this.readTiming = ii, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ii, ui) {
        return ii ? this.held ? !!(this.timing && ui >= this.nextFireMs) && (this.nextFireMs = ui + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = ui + (null !== (Ui = null === (ei = this.timing) || void 0 === ei ? void 0 : ei.initialDelayMs) && void 0 !== Ui ? Ui : 0), !0) : (this.held = !1, !1);
        var Ui, ei
      }
      reset() {
        this.held = !1
      }
    }
    const ni = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Vi = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Hi {
      constructor(ii) {
        this.timer = ii, this.direction = null
      }
      update(ii, ui) {
        return ii !== this.direction && (this.timer.reset(), this.direction = ii), this.timer.update(null !== ii, ui) ? ii : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13158: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      g: () => Wi
    });
    let ei = -1 / 0;
    const Ri = () => {
        ei = performance.now()
      },
      Wi = ii => performance.now() - ei < ii
  },
  13110: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      h: () => Wi
    });
    var ei = Ui(12595),
      Ri = Ui(12562);
    const Wi = ii => (0, Ri.kb)(ii, (0, ei.i)().buttonRepeat),
      mi = ii => new Ri.i((() => Wi(ii)))
  },
  12614: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Wi,
      j: () => li
    });
    var ei = Ui(31),
      Ri = Ui(12595);
    const Wi = (ii, ui) => "OpenShop" === ii ? "shop" === ui : "OpenLobbyLeaderboard" !== ii || "leaderboard" === ui;
    let mi = !1;
    const li = ii => {
        ii !== mi && (mi = ii, ei.h.dS(Ri.b, (0, Ri.i)()))
      },
      Gi = () => ((ii, ui) => "shop" === ii && ui ? "shop" : "leaderboard")((0, Ri.i)().leaderboardButton, mi)
  },
  12605: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => Gi,
      B: () => li,
      C: () => Oi,
      F: () => Pi,
      G: () => Di,
      J: () => Si,
      M: () => si,
      N: () => Ii,
      R: () => zi,
      T: () => ri,
      V: () => di,
      Z: () => Xi,
      ab: () => Qi,
      bb: () => Zi,
      c: () => fi,
      eb: () => Yi,
      f: () => yi,
      h: () => ki,
      ib: () => Vi,
      jb: () => Wi,
      k: () => mi,
      kb: () => ti,
      m: () => gi,
      nb: () => Ni,
      o: () => Ti,
      pb: () => qi,
      s: () => Hi,
      v: () => Ei,
      z: () => vi
    });
    var ei = Ui(12591),
      Ri = Ui(12562);
    const Wi = {
        min: 25,
        max: 500,
        step: 5
      },
      mi = {
        min: 25,
        max: 100,
        step: 5
      },
      li = {
        min: 0,
        max: .4,
        step: .01
      },
      Gi = {
        min: 25,
        max: 300,
        step: 5
      },
      Ii = {
        min: .5,
        max: 6,
        step: .1
      },
      vi = (ii, ui) => {
        if (!Number.isFinite(ii)) return ui.min;
        const Ui = ui.min + Math.round((ii - ui.min) / ui.step) * ui.step,
          ei = Math.min(ui.max, Math.max(ui.min, Ui));
        return Math.round(1e3 * ei) / 1e3
      },
      Si = ii => `${Math.round(ii)}%`,
      Pi = ii => Si(100 * ii),
      Di = ii => `${ii.toFixed(1)}\xd7`,
      Zi = [{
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
      Xi = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Qi = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      zi = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Yi = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      di = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      si = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Oi = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      ti = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Ti = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      qi = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      gi = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      ri = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      ki = {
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
      ji = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      ni = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Vi = ei.f.map((ii => {
        let {
          group: ui,
          actions: Ui
        } = ii;
        const ei = Ui.map((ii => ({
          kind: "action",
          action: ii
        })));
        return {
          titleKey: ji[ui],
          rows: "gameplay" === ui ? [...ni, ...ei] : ei
        }
      })),
      Hi = Ri.fb.filter((ii => "Home" !== ii)),
      Ei = 1e4;
    class fi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ii, this.openButton = ui, this.accepts = Ui, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ii, ui) {
        var Ui;
        this.updateIgnored(ii, ui);
        const ei = ui - (null !== (Ui = this.startMs) && void 0 !== Ui ? Ui : ui) >= 250;
        for (const Ri of Hi)
          if (Ri !== this.cancelButton && ei && !this.ignoredUntilMs.has(Ri) && ii.wasPressed(Ri) && this.accepts(Ri)) return {
            kind: "bind",
            button: Ri
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ii.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = ui
        }
        return null === this.cancelDownAtMs ? null : ii.isHeld(this.cancelButton) && ui - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ii.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ii) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ii - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ii, ui) {
        if (null === this.startMs) {
          this.startMs = ui;
          for (const ui of Hi) ii.isDown(ui) && this.ignoredUntilMs.set(ui, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, ui + 250)
        }
        for (const [Ui, ei] of this.ignoredUntilMs) {
          const Ri = ii.isDown(Ui);
          ei === 1 / 0 ? Ri || Ui !== this.openButton ? Ri || this.ignoredUntilMs.delete(Ui) : this.ignoredUntilMs.set(Ui, ui + 250) : ui >= ei ? this.ignoredUntilMs.delete(Ui) : Ri && this.ignoredUntilMs.set(Ui, 1 / 0)
        }
      }
    }
    const Ni = 6e3;
    class yi {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ii, ui) {
        let {
          pressed: Ui,
          held: ei
        } = ii;
        if (Ui) {
          const ii = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ii && ui - ii < 1500 ? [...this.pressesAtMs, ui] : [ui], this.pressesAtMs.length >= 3) return 1
        }
        return ei ? (this.downAtMs ??= ui, Math.min(1, (ui - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13188: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Di,
      d: () => Pi,
      g: () => Ri.i,
      k: () => Ri.j,
      n: () => Ri.n,
      p: () => Ri.q
    });
    var ei = Ui(3182),
      Ri = Ui(1569);
    const Wi = ii => {
        const ui = [];
        let Ui = ii;
        for (; Ui && Ui !== document.body;) {
          const ii = getComputedStyle(Ui).zIndex;
          "auto" !== ii && ui.push(Number(ii) || 0), Ui = Ui.parentElement
        }
        return ui.reverse()
      },
      mi = (ii, ui) => {
        const Ui = ((ii, ui) => {
          const Ui = Math.max(ii.length, ui.length);
          for (let Wi = 0; Wi < Ui; Wi++) {
            var ei, Ri;
            const Ui = (null !== (ei = ii[Wi]) && void 0 !== ei ? ei : 0) - (null !== (Ri = ui[Wi]) && void 0 !== Ri ? Ri : 0);
            if (0 !== Ui) return Ui
          }
          return 0
        })(Wi(ii), Wi(ui));
        if (0 !== Ui) return Ui > 0;
        if (ii.contains(ui)) return !1;
        if (ui.contains(ii)) return !0;
        const ei = ii.compareDocumentPosition(ui);
        return !!(ei & Node.DOCUMENT_POSITION_PRECEDING) || !(ei & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      li = (ii, ui) => {
        var Ui;
        return null !== (Ui = mi(ii.root, ui.root)) && void 0 !== Ui ? Ui : ii.order > ui.order
      },
      Gi = (ii, ui) => ui.some((ui => !ui.contains(ii) && !ii.contains(ui) && !0 === mi(ui, ii)));
    let Ii = null,
      vi = null,
      Si = -1;
    const Pi = () => {
        var ii;
        const ui = null === (ii = document.timeline) || void 0 === ii ? void 0 : ii.currentTime,
          Ui = "number" === typeof ui ? ui : null;
        if (null !== Ui && Ui === vi && Si === (0, Ri.b)()) return Ii;
        let Wi = null;
        const mi = [],
          Pi = [...document.querySelectorAll("[data-pad-covers]")].filter(ei.m);
        for (const Ii of (0, Ri.f)()) {
          const ii = Ii.getRoot(),
            ui = !!ii && (0, ei.m)(ii) && !Gi(ii, Pi);
          if (Ii.shown && !ui && mi.push(Ii), Ii.shown = ui, !ii || !ui) continue;
          const Ui = {
            layer: Ii,
            root: ii,
            order: Ii.order
          };
          Wi && !li(Ui, Wi) || (Wi = Ui)
        }
        Ii = Wi, vi = Ui, Si = (0, Ri.b)();
        for (const ei of mi)(0, Ri.h)(ei);
        return Ii
      },
      Di = () => {
        const ii = Pi();
        return !(null === ii || void 0 === ii || !ii.layer.close) && (ii.layer.close(), vi = null, !0)
      }
  },
  13199: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi,
      e: () => Ri
    });
    var ei = Ui(31);
    const Ri = "localBlockBroken";

    function Wi() {
      return {
        onPlayerChangeBlock(ii, ui, Ui, Wi, mi, li) {
          "Air" === li && ei.h.dS(Ri)
        }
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
  13180: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(1529);

    function Ri(ii, ui) {
      var Ui, Ri;
      try {
        const Ui = (0, ei.c)();
        if ("function" === typeof Ui) {
          const ei = new Ui(ii, ui);
          if (ei.type === ii) return ei
        }
      } catch {}
      const Wi = document.createEvent("Event");
      return Wi.initEvent(ii, null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.bubbles) && void 0 !== Ui && Ui, null !== (Ri = null === ui || void 0 === ui ? void 0 : ui.cancelable) && void 0 !== Ri && Ri), Wi
    }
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
  12659: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12664: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12669: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12677: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12683: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12687: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12689: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12697: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12705: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12714: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12718: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12723: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12725: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12729: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12732: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12735: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12743: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12747: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12752: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12759: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12766: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12773: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12780: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12787: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12789: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12793: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12797: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12805: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12813: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12818: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12826: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12832: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12834: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12836: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12845: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12852: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12858: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12864: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12871: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12880: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12884: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12886: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12891: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12895: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12899: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12901: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12910: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12913: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12918: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12927: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12935: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12943: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12948: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12957: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12963: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12966: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12974: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12979: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12988: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12997: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13005: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13013: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13018: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13023: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13027: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13036: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13045: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13052: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13057: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13062: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13071: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13074: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13082: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13089: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13095: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13099: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);