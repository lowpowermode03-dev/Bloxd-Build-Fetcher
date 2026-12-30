export const id = 37;
export const ids = [37];
export const modules = {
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
  13484: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      e: () => Cw,
      f: () => vw,
      h: () => Ww,
      l: () => Sw,
      p: () => Hw
    });
    var sw = xw(17),
      Kw = xw(2849);

    function ow() {
      var ww, dw;
      return null !== (ww = null === (dw = Kw.c.get("_spectatorHud")) || void 0 === dw ? void 0 : dw.watchingId) && void 0 !== ww ? ww : null
    }

    function vw() {
      return null !== ow()
    }

    function Ow() {
      var ww;
      return null !== (null !== (ww = Kw.c.get("_spectatorHud")) && void 0 !== ww ? ww : null)
    }

    function Ww(ww) {
      return function() {
        vw() || ww(...arguments)
      }
    }

    function Sw(ww) {
      const dw = Ww(ww),
        xw = [(0, sw.q)("yourAttackHit", dw), (0, sw.q)("damagedByOtherPlayer", dw), (0, sw.q)("localGunHitmarker", ww)];
      return () => {
        for (const ww of xw) ww()
      }
    }

    function Cw(ww, dw) {
      if (null === ww || void 0 === ww) return !1;
      const xw = ow();
      return null === xw ? dw(ww) : `${ww}` === `${xw}`
    }

    function Hw(ww) {
      let dw = ow();
      return Kw.c.subscribe("_spectatorHud", (() => {
        const xw = ow();
        xw !== dw && (dw = xw, ww(xw))
      }))
    }
  },
  12947: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      e: () => Kw,
      f: () => ow,
      h: () => bw,
      j: () => Hw,
      n: () => Sw,
      r: () => Ow,
      v: () => sw,
      y: () => mw,
      z: () => Dw
    });
    const sw = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Kw = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: sw
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      ow = {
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
      vw = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Ow = ww => {
        var dw;
        return null !== (dw = vw.find((dw => dw.includes(ww)))) && void 0 !== dw ? dw : [ww]
      },
      Ww = Object.fromEntries(Kw.flatMap((ww => {
        let {
          group: dw,
          actions: xw
        } = ww;
        return xw.map((ww => [ww, dw]))
      }))),
      Sw = ww => Ww[ww],
      Cw = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      Hw = ww => {
        var dw;
        return [Sw(ww), ...null !== (dw = Cw[ww]) && void 0 !== dw ? dw : []]
      },
      bw = new Set(["menu", "inventory", "keyboard"]),
      mw = {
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
      Dw = new Set(["forward", "backward", "left", "right"])
  },
  12941: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Ew,
      D: () => Vw,
      G: () => Jw,
      H: () => Cw,
      I: () => fw,
      K: () => Uw,
      d: () => nw,
      e: () => Nw,
      g: () => bw,
      k: () => mw,
      o: () => aw,
      r: () => Tw,
      s: () => pw,
      w: () => Iw,
      y: () => iw
    });
    var sw = xw(12947),
      Kw = xw(12950),
      ow = xw(12904),
      vw = xw(12963);
    const Ow = ww => {
        var dw, xw;
        return null !== (dw = null === (xw = sw.b.find((dw => {
          let [xw] = dw;
          return xw === ww
        }))) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : ww
      },
      Ww = (ww, dw) => {
        var xw;
        const Kw = Ow(dw);
        return null !== (xw = ww[Kw]) && void 0 !== xw ? xw : sw.f[Kw]
      },
      Sw = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ww => {
        let [dw, xw] = ww;
        return [
          [dw, xw],
          [xw, dw]
        ]
      }))),
      Cw = (ww, dw) => null !== ww && void 0 !== ww ? ww : "nintendo" === dw,
      Hw = ww => Cw((0, Kw.h)().swapConfirmBack, (0, Kw.j)()) && Sw.get(ww) || ww,
      bw = ww => Ww((0, Kw.h)().bindings, Hw(ww)),
      mw = ww => sw.f[Ow(Hw(ww))],
      Dw = Object.keys(sw.f),
      Yw = ww => "gameplay" === (0, sw.n)(ww) ? ["gameplay"] : (0, sw.j)(ww),
      tw = (ww, dw) => {
        const xw = Yw(dw);
        return Yw(ww).some((ww => xw.includes(ww)))
      },
      Mw = (ww, dw, xw) => {
        const Kw = Ww(ww, dw),
          vw = new Set((0, sw.r)(dw)),
          Sw = [...vw];
        for (let sw = Sw.pop(); sw; sw = Sw.pop())
          for (const dw of Dw) {
            const ow = Ww(ww, dw);
            vw.has(dw) || ow !== xw && ow !== Kw || !tw(sw, dw) || (vw.add(dw), Sw.push(dw))
          }
        const Cw = {
          ...ww
        };
        for (const Hw of vw) {
          const dw = Ww(ww, Hw) === Kw ? xw : Kw,
            vw = (0, sw.j)(Hw).some((ww => sw.h.has(ww)));
          if ((0, ow.H)(dw) && vw) return null;
          Cw[Ow(Hw)] = dw
        }
        for (const ow of Object.keys(Cw)) Cw[ow] === sw.f[ow] && delete Cw[ow];
        return Cw
      },
      nw = (ww, dw) => null !== Mw((0, Kw.h)().bindings, Hw(ww), dw),
      Vw = (ww, dw) => {
        if (bw(ww) === dw) return !0;
        const xw = Mw((0, Kw.h)().bindings, Hw(ww), dw);
        return !!xw && ((0, Kw.m)({
          bindings: xw
        }), !0)
      },
      Iw = (ww, dw) => {
        const xw = (0, sw.r)(dw);
        return Dw.filter((dw => Ow(dw) === dw && !xw.includes(dw) && Ww(ww, Hw(dw)) !== bw(dw)))
      },
      Nw = ["southpaw", "triggersSwapped"],
      Pw = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      yw = ww => Object.keys(Pw[ww]),
      Ew = (ww, dw) => "southpaw" === ww ? dw.swapSticks : yw(ww).every((xw => Ww(dw.bindings, xw) === Pw[ww][xw])),
      fw = (ww, dw) => {
        const xw = (0, Kw.h)();
        let ow = xw.bindings;
        for (const Kw of yw(ww)) {
          const xw = dw ? Pw[ww][Kw] : sw.f[Kw];
          if (ow = Mw(ow, Kw, xw), !ow) return !1
        }
        return (0, Kw.m)({
          swapSticks: "southpaw" === ww ? dw : xw.swapSticks,
          bindings: ow
        }), !0
      },
      Jw = () => {
        (0, Kw.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      pw = () => (0, Kw.h)().swapSticks ? "RightStick" : "LeftStick",
      Tw = () => (0, Kw.h)().swapSticks ? "LeftStick" : "RightStick",
      Uw = ww => (0, Kw.h)().swapSticks && (0, ow.H)(ww),
      iw = ww => Uw(ww) ? pw() : Tw(),
      aw = ww => {
        if (sw.z.has(ww)) return pw();
        const dw = sw.y[ww];
        return dw && ("leaderboard" !== dw || (0, vw.f)(ww, (0, vw.b)())) ? bw(dw) : null
      }
  },
  12891: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ControllerCategory: () => cO,
      ControllerGlyph: () => cK,
      ControllerRoot: () => tv,
      PadLobbyShortcuts: () => Av,
      PadSneakChip: () => Pv,
      PadTooltip: () => Ev,
      attachPressToContinue: () => Qv,
      getBoundButton: () => Cw.g,
      getControllerSettings: () => bw.h,
      getGlyphForNoaAction: () => Cw.o,
      getInventoryCursorState: () => nO,
      getMenuShortcutButton: () => zx,
      getPadGlyphIconName: () => Vv,
      getPadGlyphIconUrl: () => Iv,
      getPadRepeatTiming: () => Yw.d,
      handOverPadFocus: () => IO,
      hasActivePad: () => MO,
      isPadSteppingSlots: () => VO
    });
    const sw = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Kw = xw(1567),
      ow = xw(1985),
      vw = xw(12895),
      Ow = xw(77),
      Ww = xw(14),
      Sw = xw(17),
      Cw = xw(12941),
      Hw = xw(12970),
      bw = xw(12950),
      mw = xw(12972),
      Dw = xw(12904),
      Yw = xw(13404),
      tw = xw(13412),
      Mw = xw(2428);
    const nw = (ww, dw, xw) => Math.max(dw, Math.min(xw, ww)),
      Vw = ww => Math.min(ww.width, ww.height) / 720,
      Iw = ww => Math.max(.15, ww);
    class Nw {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ww, dw) {
        const xw = Math.hypot(ww.x, ww.y) >= (ww => Math.max(.3, ww))(dw);
        return this.locked ? (this.locked = xw, !1) : xw
      }
    }
    const Pw = (ww, dw) => {
        const xw = nw(dw.dtMs, 0, 100),
          sw = xw / 1e3,
          Kw = Vw(dw.viewport) * (dw.cursorSpeedPercent / 100),
          ow = (0, Dw.j)(dw.stick, Iw(dw.moveDeadzone)),
          vw = Math.hypot(ow.x, ow.y),
          Ow = ((ww, dw, xw) => {
            if (dw < .3) return 0;
            const sw = xw / 350;
            return dw >= .85 ? Math.min(1, ww + sw) : Math.max(0, ww - sw)
          })(ww.speedRamp, vw, xw);
        let Ww = ww.x,
          Sw = ww.y;
        if (vw > 0) {
          const ww = .45 + .55 * Ow,
            xw = dw.context.overInteractive ? .45 : 1,
            Cw = 1400 * (ww => {
              const dw = nw(ww, 0, 1);
              return .3 * dw + .7 * dw * dw
            })(vw) * Kw * ww * xw;
          Ww += ow.x / vw * Cw * sw, Sw += ow.y / vw * Cw * sw
        }
        const Cw = Math.hypot(dw.dpad.x, dw.dpad.y);
        if (Cw > 0) {
          const ww = 500 * Kw;
          Ww += dw.dpad.x / Cw * ww * sw, Sw += dw.dpad.y / Cw * ww * sw
        }
        const Hw = dw.context.magnetTarget;
        if (Hw && vw < .3 && 0 === Cw) {
          const ww = ((ww, dw, xw, sw, Kw) => {
            const ow = dw.x - ww.x,
              vw = dw.y - ww.y,
              Ow = Math.hypot(ow, vw);
            if (0 === Ow) return {
              x: 0,
              y: 0
            };
            const Ww = Math.min(Ow, Kw * (1 - sw / .3));
            let Sw = ow / Ow * Ww,
              Cw = vw / Ow * Ww;
            if (sw > 0) {
              const ww = xw.x / sw,
                dw = xw.y / sw,
                Kw = Sw * ww + Cw * dw;
              Kw < 0 && (Sw -= Kw * ww, Cw -= Kw * dw)
            }
            return {
              x: Sw,
              y: Cw
            }
          })({
            x: Ww,
            y: Sw
          }, Hw, ow, vw, 120 * Vw(dw.viewport) * sw);
          Ww += ww.x, Sw += ww.y
        }
        return {
          x: nw(Ww, 0, Math.max(0, dw.viewport.width - 1)),
          y: nw(Sw, 0, Math.max(0, dw.viewport.height - 1)),
          speedRamp: Ow
        }
      },
      yw = ww => {
        const dw = (0, Dw.j)(ww, .2);
        return 0 !== dw.x || 0 !== dw.y
      },
      Ew = (ww, dw) => {
        const xw = (0, Dw.j)(ww, .2),
          sw = Math.hypot(xw.x, xw.y);
        if (0 === sw) return {
          x: 0,
          y: 0
        };
        const Kw = sw * sw * 1600,
          ow = nw(dw, 0, 100) / 1e3;
        return {
          x: xw.x / sw * Kw * ow,
          y: xw.y / sw * Kw * ow
        }
      };
    var fw = xw(5960),
      Jw = xw(66),
      pw = xw(1412),
      Tw = xw.n(pw),
      Uw = xw(1446);
    let iw = 0,
      aw = !1;
    class Aw {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ww) {
        this.element = ww, this.shownKey = "", this.gap = null
      }
      show(ww) {
        const dw = this.element;
        if (!dw) return;
        const xw = ww ? this.keepOnScreen(dw, ww) : null,
          sw = xw ? `${xw.left},${xw.top},${xw.width},${xw.height}` : "";
        if (sw === this.shownKey) return;
        const Kw = "" === this.shownKey;
        this.shownKey = sw, dw.classList.toggle("Visible", null !== xw), xw && (dw.classList.toggle("Snap", Kw), dw.style.width = `${xw.width}px`, dw.style.height = `${xw.height}px`, dw.style.transform = `translate(${xw.left}px, ${xw.top}px)`, Kw && (dw.offsetWidth, dw.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ww, dw) {
        var xw;
        const sw = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!aw){aw=!0;const ww=document.createElement("div");ww.setAttribute("aria-hidden","true"),ww.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ww),new ResizeObserver((()=>{iw++})).observe(ww)}return String(iw)})()}`;
        (null === (xw = this.gap) || void 0 === xw ? void 0 : xw.key) !== sw && (this.gap = {
          px: parseFloat(getComputedStyle(ww).paddingLeft) || 0,
          key: sw
        });
        const Kw = this.gap.px + 2,
          ow = Math.max(dw.left, Kw),
          vw = Math.max(dw.top, Kw),
          Ow = Math.min(dw.left + dw.width, window.innerWidth - Kw),
          Ww = Math.min(dw.top + dw.height, window.innerHeight - Kw);
        return Ow <= ow || Ww <= vw ? dw : {
          left: ow,
          top: vw,
          width: Ow - ow,
          height: Ww - vw
        }
      }
    }
    const jw = ww => {
      let {
        placer: dw,
        className: xw
      } = ww;
      const sw = (0, Jw.useCallback)((ww => {
        dw.setElement(ww)
      }), [dw]);
      return (0, Uw.jsx)("div", {
        ref: sw,
        className: Tw()("PadReticle", xw),
        "aria-hidden": !0
      })
    };
    var hw = xw(13417);
    const qw = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const uw = new class {
      constructor() {
        this.state = qw, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ww) {
        if (dw = this.state, xw = ww, (dw.visible || xw.visible) && (dw.visible !== xw.visible || dw.x !== xw.x || dw.y !== xw.y || dw.pressed !== xw.pressed)) {
          var dw, xw;
          this.state = ww;
          for (const dw of this.listeners) dw(ww)
        }
      }
      hide() {
        this.set(qw)
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    };
    var rw = xw(13431);
    const lw = (ww, dw) => {
        let {
          kind: xw,
          holding: sw,
          hasPress: Kw,
          hasBack: ow,
          slotHasItem: vw
        } = dw;
        switch (ww) {
          case "primary":
            return "slot" === xw ? "slotPrimary" : "recipe" === xw || "button" === xw ? Kw ? "pressPrimary" : "click" : "textField" === xw ? "openKeyboard" : null;
          case "secondary":
            return "slot" === xw ? "slotSecondary" : "button" !== xw && "recipe" !== xw || !Kw ? null : "pressSecondary";
          case "quickMove":
            return "slot" === xw && vw ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === xw && vw && !sw ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return sw ? "cancel" : ow ? "pressBack" : "close"
        }
      },
      kw = ww => {
        const dw = [];
        if (ww.hotbarPicking) return dw.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), dw.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), dw;
        if (ww.holding) "slot" === ww.kind ? (dw.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), dw.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ww.kind && dw.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), dw.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), dw.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ww.openButtonCloses && dw.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var xw;
          "slot" === ww.kind && ww.slotHasItem ? (dw.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), dw.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), dw.push({
            actions: ["inventoryQuickMove"],
            labelKey: ww.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), dw.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), dw.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ww.kind && "recipe" !== ww.kind || !ww.pressHints ? "button" === ww.kind || "recipe" === ww.kind ? dw.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ww.kind && dw.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ww.pressHints.primary && dw.push({
            actions: ["inventoryPrimary"],
            labelKey: ww.pressHints.primary
          }), ww.pressHints.secondary && dw.push({
            actions: ["inventorySecondary"],
            labelKey: ww.pressHints.secondary
          }));
          const sw = null === (xw = ww.pressHints) || void 0 === xw ? void 0 : xw.back;
          sw && dw.push({
            actions: ["inventoryClose"],
            labelKey: sw
          });
          const Kw = [];
          ww.openButtonCloses && Kw.push("inventory"), sw || Kw.push("inventoryClose"), Kw.length > 0 && dw.push({
            actions: Kw,
            labelKey: "inventoryClose"
          })
        }
        return dw.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ww.hasCategories ? dw.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ww.hasList && dw.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), dw
      };
    var Qw = xw(13433),
      Rw = xw(3358);
    class zw {
      constructor(ww) {
        this.probes = ww, this.byContainer = new Map, this.byParent = new Map
      }
      find(ww, dw) {
        const xw = (0, fw.g)(ww, "y", dw);
        if (!xw) return null;
        let sw = this.byContainer.get(xw);
        return sw || (this.probes.push({
          element: xw,
          rect: Zw(xw.getBoundingClientRect())
        }), sw = {
          container: xw,
          box: (0, fw.h)(xw),
          group: Fw(xw)
        }, this.byContainer.set(xw, sw)), sw
      }
      findForParent(ww, dw) {
        let xw = this.byParent.get(ww);
        return void 0 === xw && (xw = this.find(ww, dw), this.byParent.set(ww, xw)), xw
      }
    }
    const ew = new WeakMap;
    let Gw = 0;
    const Fw = ww => {
        let dw = ew.get(ww);
        return dw || (dw = "el:" + Gw++, ew.set(ww, dw)), dw
      },
      Zw = ww => ({
        left: ww.left,
        top: ww.top,
        width: ww.width,
        height: ww.height
      }),
      Xw = ww => ww.width > 0 && ww.height > 0,
      Bw = (ww, dw) => Xw(ww) && ww.left + ww.width > 0 && ww.top + ww.height > 0 && ww.left < dw.width && ww.top < dw.height,
      Lw = (ww, dw, xw) => {
        const sw = ww.top + ww.height / 2;
        return Bw(ww, dw) && (!xw || sw >= xw.top && sw <= xw.bottom)
      },
      gw = ww => ({
        x: ww.left + ww.width / 2,
        y: ww.top + ww.height / 2
      }),
      wd = (ww, dw, xw) => ww < 0 ? xw >= 0 ? 0 : dw - 1 : ((ww + xw) % dw + dw) % dw,
      dd = ww => "Left" === ww || "Right" === ww,
      xd = (ww, dw, xw) => {
        const sw = dd(xw),
          Kw = sw ? ww.top : ww.left,
          ow = sw ? ww.height : ww.width,
          vw = sw ? dw.top : dw.left,
          Ow = sw ? dw.height : dw.width,
          Ww = Math.max(0, Math.max(vw - (Kw + ow), Kw - (vw + Ow)));
        return ow > 1.5 * Ow ? {
          gap: Ww,
          offset: Math.max(0, vw - Kw) + .1 * Math.max(0, Kw - vw)
        } : {
          gap: Ww,
          offset: Math.abs(vw + Ow / 2 - (Kw + ow / 2))
        }
      },
      sd = (ww, dw, xw) => {
        const sw = ((ww, dw, xw) => {
          const sw = gw(ww),
            Kw = gw(dw),
            ow = dd(xw) ? Math.min(ww.width, dw.width) / 4 : Math.min(ww.height, dw.height) / 4;
          switch (xw) {
            case "Right":
              return Kw.x - sw.x >= ow ? Math.max(0, dw.left - (ww.left + ww.width)) : null;
            case "Left":
              return sw.x - Kw.x >= ow ? Math.max(0, ww.left - (dw.left + dw.width)) : null;
            case "Down":
              return Kw.y - sw.y >= ow ? Math.max(0, dw.top - (ww.top + ww.height)) : null;
            case "Up":
              return sw.y - Kw.y >= ow ? Math.max(0, ww.top - (dw.top + dw.height)) : null
          }
        })(ww, dw, xw);
        if (null === sw) return null;
        const Kw = xd(ww, dw, xw);
        return sw + 3 * Kw.gap + .5 * Kw.offset
      },
      Kd = (ww, dw) => dw.visible || null !== dw.scrollGroup && dw.scrollGroup === ww.scrollGroup,
      od = (ww, dw, xw, sw) => {
        let Kw = null,
          ow = 1 / 0;
        for (const vw of dw) {
          if (vw.key === ww.key || !Kd(ww, vw) || !sw(vw)) continue;
          const dw = sd(ww.rect, vw.rect, xw);
          null !== dw && dw < ow && (Kw = vw, ow = dw)
        }
        return Kw
      },
      vd = (ww, dw, xw) => {
        const sw = od(ww, dw, xw, (() => !0));
        if (!sw || dd(xw) || null === ww.scrollGroup || sw.scrollGroup === ww.scrollGroup) return sw;
        const Kw = od(ww, dw, xw, (dw => 0 === xd(ww.rect, dw.rect, xw).gap));
        return null !== Kw && void 0 !== Kw ? Kw : sw
      },
      Od = (ww, dw, xw) => {
        let sw = null,
          Kw = 1 / 0;
        for (const ow of dw) {
          if (!ow.visible || xw && !xw(ow)) continue;
          const dw = gw(ow.rect),
            vw = Math.hypot(dw.x - ww.x, dw.y - ww.y);
          vw < Kw && (sw = ow, Kw = vw)
        }
        return sw
      },
      Wd = ww => {
        const {
          rect: dw,
          clip: xw
        } = ww;
        if (!xw) return dw;
        const sw = Math.max(dw.left, xw.left),
          Kw = Math.max(dw.top, xw.top);
        return {
          left: sw,
          top: Kw,
          width: Math.min(dw.left + dw.width, xw.left + xw.width) - sw,
          height: Math.min(dw.top + dw.height, xw.top + xw.height) - Kw
        }
      },
      Sd = (ww, dw) => dw.x >= ww.left && dw.x < ww.left + ww.width && dw.y >= ww.top && dw.y < ww.top + ww.height,
      Cd = (ww, dw) => {
        let xw = null,
          sw = 1 / 0;
        for (const Kw of dw) {
          const dw = Wd(Kw);
          (Kw.visible || Kw.clip) && Sd(dw, ww) && (dw.width * dw.height < sw && (xw = Kw, sw = dw.width * dw.height))
        }
        return xw
      },
      Hd = ww => {
        let dw = null;
        for (const xw of ww) {
          if (!xw.visible) continue;
          if (!dw) {
            dw = xw;
            continue
          }
          const ww = Math.min(dw.rect.height, xw.rect.height) / 2,
            sw = xw.rect.top - dw.rect.top;
          (sw < -ww || Math.abs(sw) <= ww && xw.rect.left < dw.rect.left) && (dw = xw)
        }
        return dw
      },
      bd = (ww, dw, xw, sw, Kw) => {
        const ow = Kw % dw,
          vw = Math.floor(Kw / dw);
        return {
          left: ww.left + ow * xw,
          top: ww.top + vw * sw,
          width: ww.width,
          height: ww.height
        }
      },
      md = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Dd = ".LazyLoadedItemWrapper",
      Yd = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      td = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      cd = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Md = ww => ww.hasAttribute("data-inven-idx") ? "slot" : ww.hasAttribute("data-recipe-key") ? "recipe" : ww.hasAttribute("data-craft-ingredient") || (0, Rw.p)(ww) ? "info" : (0, hw.Q)(ww) ? "textField" : "button",
      nd = (ww, dw) => "slot" === dw ? Number(ww.getAttribute("data-inven-idx")) : null,
      Vd = ww => ww.matches(Dd) ? ww.querySelector(Yd) : ww,
      Id = ww => {
        var dw, xw;
        return {
          element: ww,
          recipe: null !== (dw = ww && (null === (xw = Vd(ww)) || void 0 === xw ? void 0 : xw.getAttribute("data-recipe-key"))) && void 0 !== dw ? dw : null
        }
      },
      Nd = ww => {
        const dw = Vd(ww);
        if (!dw) return {
          kind: "pending",
          idx: null
        };
        const xw = Md(dw);
        return {
          kind: xw,
          idx: nd(dw, xw)
        }
      },
      Pd = ww => {
        const dw = [];
        for (const [xw, sw] of td) {
          ww.matches(sw) && dw.push([xw, ww]);
          for (const Kw of ww.querySelectorAll(sw)) dw.push([xw, Kw])
        }
        return dw
      },
      yd = (ww, dw) => {
        for (const [xw, sw] of ww)
          if (sw.contains(dw)) return xw;
        return "other"
      },
      Ed = (ww, dw, xw, sw, Kw, ow, vw, Ow) => {
        var Ww;
        const Sw = ww.children,
          Cw = Zw(Sw[0].getBoundingClientRect()),
          Hw = [{
            element: Sw[0],
            rect: Cw
          }];
        if (ow.push(Hw[0]), 0 === Cw.width || 0 === Cw.height) return;
        let bw = 1;
        for (; bw < Sw.length && Math.abs(Sw[bw].getBoundingClientRect().top - Cw.top) < 1;) bw++;
        const mw = ww => {
            const dw = {
              element: Sw[ww],
              rect: Zw(Sw[ww].getBoundingClientRect())
            };
            return ow.push(dw), Hw.push(dw), dw.rect
          },
          Dw = bw > 1 ? mw(1).left - Cw.left : Cw.width,
          Yw = Sw.length > bw ? mw(bw).top - Cw.top : Cw.height,
          tw = vw.find(ww, dw);
        let Mw = null;
        if (tw) {
          var nw;
          const {
            container: ww,
            box: dw
          } = tw;
          Mw = null !== (nw = Ow.get(ww)) && void 0 !== nw ? nw : null, Mw || (Mw = {
            top: ww.scrollTop,
            left: ww.scrollLeft,
            box: dw,
            viewport: sw,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Ow.set(ww, Mw)), Mw.probes.push(...Hw)
        }
        const Vw = Kw.length;
        for (let yw = 0; yw < Sw.length; yw++) {
          var Iw, Nw, Pw;
          const ww = Sw[yw],
            dw = bd(Cw, bw, Dw, Yw, yw),
            ow = ww.firstElementChild ? ww.querySelector(Yd) : null,
            vw = ow ? Md(ow) : "pending";
          Kw.push({
            key: Fw(ww),
            rect: dw,
            panel: xw,
            scrollGroup: null !== (Iw = null === tw || void 0 === tw ? void 0 : tw.group) && void 0 !== Iw ? Iw : null,
            visible: Lw(dw, sw, null === tw || void 0 === tw ? void 0 : tw.box),
            clip: null !== (Nw = null === tw || void 0 === tw ? void 0 : tw.box) && void 0 !== Nw ? Nw : null,
            element: ww,
            kind: vw,
            idx: ow ? nd(ow, vw) : null,
            scrollContainer: null !== (Pw = null === tw || void 0 === tw ? void 0 : tw.container) && void 0 !== Pw ? Pw : null
          })
        }
        null === (Ww = Mw) || void 0 === Ww || Ww.targets.push(...Kw.slice(Vw))
      },
      fd = ww => ww instanceof Element && null !== ww.closest(Dd),
      Jd = ww => null !== ww.scrollContainer && fd(ww.element);
    class pd {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ww, dw, xw, sw) {
        this.latched = {
          source: ww,
          focusKey: dw,
          sinceMs: xw,
          hold: {
            id: ++this.presses,
            holdMs: sw
          }
        }
      }
      update(ww, dw, xw) {
        const sw = this.latched;
        return sw ? ww && dw === sw.focusKey ? xw - sw.sinceMs < sw.hold.holdMs ? null : (this.latched = null, sw.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ww, dw;
        return null !== (ww = null === (dw = this.latched) || void 0 === dw ? void 0 : dw.hold) && void 0 !== ww ? ww : null
      }
      reset() {
        this.latched = null
      }
    }
    var Td = xw(13439);
    const Ud = {
        kind: "none"
      },
      Ad = ww => ({
        x: ww.clientX,
        y: ww.clientY
      }),
      jd = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class hd {
      constructor() {
        this.hovered = Ud, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ww, dw, xw, sw, Kw) {
        const ow = null !== dw ? {
            kind: "slot",
            idx: dw
          } : xw ? {
            kind: "element",
            element: xw
          } : Ud,
          vw = `${Kw}|${Math.round(sw.clientX)},${Math.round(sw.clientY)}`,
          Ow = (Ww = this.hovered, Sw = ow, "slot" === Ww.kind && "slot" === Sw.kind ? Ww.idx === Sw.idx : "element" === Ww.kind && "element" === Sw.kind ? Ww.element === Sw.element : Ww.kind === Sw.kind);
        var Ww, Sw;
        if (Ow && vw === this.signature) return;
        const Cw = !Ow || Kw !== this.holding || "" === this.signature;
        this.signature = vw, this.holding = Kw, this.lastPoint = sw;
        const Hw = this.hovered;
        if (this.hovered = ow, "slot" === ow.kind) return this.leaveElement(Hw, null, sw), void(Cw ? ww.hover(ow.idx, sw) : ww.moveTo(sw));
        if (Ow) return void("element" === ow.kind ? (0, hw.q)(ow.element, ow.element, Ad(sw)) : ww.hover(null, sw));
        ww.hover(null, sw);
        const bw = "element" === ow.kind ? ow.element : null;
        "element" === Hw.kind ? (0, hw.q)(Hw.element, bw, Ad(sw)) : bw && (0, hw.q)(null, bw, Ad(sw))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ww) {
        const dw = this.hovered;
        this.hovered = Ud, this.signature = "", "none" !== dw.kind && (this.leaveElement(dw, null, this.lastPoint), ww && "slot" === dw.kind && ww.hover(null, this.lastPoint))
      }
      leaveElement(ww, dw, xw) {
        "element" === ww.kind && (0, hw.q)(ww.element, dw, Ad(xw))
      }
    }
    class qd {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ww, dw) {
        yw(ww) && (this.lastTiltedMs = dw)
      }
      allowsClick(ww) {
        return ww - this.lastTiltedMs > 150
      }
    }
    class ud {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ww) {
        return 0 !== (0, Dw.j)(ww, .2).y
      }
      step(ww, dw, xw) {
        ww !== this.container && (this.container = ww, this.remainder = 0);
        const sw = Ew(dw, xw).y;
        if (0 === sw) return this.remainder = 0, !1;
        const Kw = this.remainder + sw,
          ow = Math.trunc(Kw);
        if (this.remainder = Kw - ow, 0 === ow) return !1;
        const vw = ww.scrollTop;
        return ww.scrollTop = vw + ow, ww.scrollTop !== vw
      }
      current() {
        var ww;
        return null !== (ww = this.container) && void 0 !== ww && ww.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var rd = xw(13445);
    const ld = "[data-pad-inventory-default]",
      kd = ".HotBarGameItemsContainer .InvenItem.Selected",
      Qd = {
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
      Rd = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      zd = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      ed = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Gd = [...zd, ...ed],
      Fd = () => {
        return ww = (0, Cw.g)("inventory"), !Gd.map(Cw.g).includes(ww) && !(0, Dw.H)(ww);
        var ww
      },
      Zd = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Xd = (ww, dw) => {
        const xw = !(null === dw || void 0 === dw || !dw.isHolding());
        return function(ww, dw) {
          const xw = ww.find((ww => ww.visible && dw(ww)));
          if (xw) return xw;
          for (var sw = arguments.length, Kw = new Array(sw > 2 ? sw - 2 : 0), ow = 2; ow < sw; ow++) Kw[ow - 2] = arguments[ow];
          for (const vw of Kw) {
            const dw = Hd(ww.filter(vw));
            if (dw) return dw
          }
          return Hd(ww)
        }(ww, (ww => {
          const {
            element: dw
          } = ww;
          return dw.matches(ld) || null !== dw.querySelector(ld) || dw.matches(kd)
        }), (ww => "slot" === ww.kind ? xw || null !== ww.idx && !(null === dw || void 0 === dw || !dw.hasItemAt(ww.idx)) : "recipe" === ww.kind || "pending" === ww.kind), (ww => "slot" === ww.kind || "button" === ww.kind))
      };
    class Bd {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ww => {
          ww.some((ww => !fd(ww.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ww => {
          this.scrolled(ww.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ww = [],
              dw = [];
            let xw = !1;
            const sw = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Kw = new Map,
              ow = new zw(dw);
            for (const Hw of document.querySelectorAll(md)) {
              const Cw = Pd(Hw);
              xw ||= null !== Hw.querySelector(".CreativeCategoryTab");
              for (const xw of Hw.querySelectorAll(`${Dd}:first-child`)) {
                const vw = xw.parentElement;
                Ed(vw, Hw, yd(Cw, vw), sw, ww, dw, ow, Kw)
              }
              for (const xw of Hw.querySelectorAll(Yd)) {
                var vw, Ow, Ww, Sw;
                if (xw.closest(Dd) || xw.closest("[data-pad-ignore]")) continue;
                const bw = null === (vw = xw.parentElement) || void 0 === vw ? void 0 : vw.closest(Yd);
                if (bw && Hw.contains(bw)) continue;
                const mw = Md(xw),
                  Dw = nd(xw, mw);
                if (-1 === Dw) continue;
                const Yw = Zw(xw.getBoundingClientRect());
                dw.push({
                  element: xw,
                  rect: Yw
                });
                const tw = ow.findForParent(xw.parentElement, Hw),
                  Mw = tw && !Kw.has(tw.container) ? tw : null;
                (Mw ? Xw(Yw) : Bw(Yw, sw)) && ww.push({
                  key: Fw(xw),
                  rect: Yw,
                  panel: yd(Cw, xw),
                  scrollGroup: null !== (Ow = null === Mw || void 0 === Mw ? void 0 : Mw.group) && void 0 !== Ow ? Ow : null,
                  visible: Lw(Yw, sw, null === Mw || void 0 === Mw ? void 0 : Mw.box),
                  clip: null !== (Ww = null === Mw || void 0 === Mw ? void 0 : Mw.box) && void 0 !== Ww ? Ww : null,
                  element: xw,
                  kind: mw,
                  idx: Dw,
                  scrollContainer: null !== (Sw = null === Mw || void 0 === Mw ? void 0 : Mw.container) && void 0 !== Sw ? Sw : null
                })
              }
            }
            for (const [Hw, bw] of Kw) bw.holdsOthers = dw.some((ww => ww.element !== Hw && Hw.contains(ww.element) && !ww.element.closest(Dd)));
            const Cw = new Map;
            for (const Hw of ww) Cw.set(Hw.element, Hw);
            return {
              targets: ww,
              byElement: Cw,
              hasCategories: xw,
              probes: dw,
              scrollers: Kw
            }
          })(), this.observer.disconnect();
          for (const ww of document.querySelectorAll(md)) this.observer.observe(ww, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ww) {
        !this.set || ww instanceof Element && ((ww, dw) => {
          const xw = ww.scrollers.get(dw);
          if (!xw || xw.holdsOthers || dw.scrollLeft !== xw.left) return !1;
          const sw = dw.scrollTop - xw.top;
          if (0 === sw) return !0;
          xw.top = dw.scrollTop;
          for (const Kw of xw.probes) Kw.rect.top -= sw;
          for (const Kw of xw.targets) Kw.rect.top -= sw, Kw.visible = Lw(Kw.rect, xw.viewport, xw.box);
          return !0
        })(this.set, ww) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ww => {
          return dw = ww.rect, xw = ww.element.getBoundingClientRect(), !(dw.left === xw.left && dw.top === xw.top && dw.width === xw.width && dw.height === xw.height);
          var dw, xw
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Ld = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Dw.z.map((ww => [ww, (0, Yw.c)(Dw.D)]))), this.stickRepeat = new Dw.c((0, Yw.c)(Dw.jb)), this.pageUpTimer = (0, Yw.c)(Dw.db), this.pageDownTimer = (0, Yw.c)(Dw.db), this.stickGate = new Nw, this.pointer = null, this.activePress = null, this.dropLatch = new pd, this.scroller = new ud, this.scrollStickClick = new qd, this.hover = new hd, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Aw, this.targets = new Bd, this.hasCategories = !1, this.wasShowing = !1, this.state = Td.b, this.isActive = () => (0, Qw.h)(), this.isShowing = () => "inventory" === Hw.e.getActiveConsumerName() && (0, mw.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Qw.f)()), (0, Qw.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ww;
            this.reopenSlotIdx = null !== (ww = this.focused ? Nd(this.focused).idx : null) && void 0 !== ww ? ww : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Qw.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ww => {
            (0, Ow.unstable_batchedUpdates)((() => {
              this.frame(ww)
            }))
          }, this.shouldBlockRealPointer = ww => ww.isTrusted && !(0, Mw.s)(ww) && this.isShowing(), this.noteRealPointer = ww => {
            ww instanceof MouseEvent && ww.isTrusted && !(0, Mw.s)(ww) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ww.clientX, this.lastRealPointer.y = ww.clientY)
          }, this.wakePressActs = ww => {
            var dw;
            return ww === (0, Cw.g)("inventoryClose") ? !(null !== (dw = (0, Qw.f)()) && void 0 !== dw && dw.isHolding()) : !(ww !== (0, Cw.g)("inventory") || !Fd()) || ((0, Dw.H)(ww) ? this.isNavButton(ww) : ed.some((dw => (0, Cw.g)(dw) === ww)))
          }
        }
        frame(ww) {
          var dw, xw, sw, Kw, ow;
          const vw = (0, Qw.f)();
          if (!(0, mw.k)()) return void(this.wasShowing && (this.endInteraction(vw), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ww.wokeDevice && this.focusWakePointer(!(null === vw || void 0 === vw || !vw.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, bw.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const Ow = performance.now();
          this.handleNavigation(ww, Ow), this.handlePanels(ww), this.handlePaging(ww, Ow), this.handleScroll(ww), this.handleButtons(ww, Ow, vw), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Ww = this.ensureFocus(),
            Sw = this.focusContext(vw);
          this.ring.show(Ww);
          const Hw = "slot" === Sw.kind ? Sw.idx : null,
            Dw = null !== (dw = null === (xw = Sw.actionElement) || void 0 === xw ? void 0 : xw.querySelector(".DoCraftItem")) && void 0 !== dw ? dw : Sw.actionElement;
          this.pointer ? (this.hover.sync(vw, Hw, Dw, ((ww, dw) => {
            const xw = dw ? jd() : 0;
            return {
              clientX: ww.x - xw,
              clientY: ww.y - xw
            }
          })(this.pointer, Sw.holding), Sw.holding), uw.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ww.isHeld((0, Cw.g)("inventoryPrimary"))
          })) : Ww && this.focused && this.hover.sync(vw, Hw, Dw, ((ww, dw) => {
            if (!dw) return {
              clientX: ww.left + ww.width - 10,
              clientY: ww.top + ww.height / 2 - 10
            };
            const xw = jd();
            return {
              clientX: ww.left + ww.width / 2 - xw,
              clientY: ww.top + ww.height / 2 - xw
            }
          })(Ww, Sw.holding), Sw.holding), this.publishState({
            showing: !0,
            kind: Sw.kind,
            holding: Sw.holding,
            slotHasItem: Sw.slotHasItem,
            pressHints: null !== (sw = null === (Kw = Sw.press) || void 0 === Kw ? void 0 : Kw.hints) && void 0 !== sw ? sw : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Jd(this.focusTarget),
            openButtonCloses: Fd(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Sw.kind && !(null === (ow = Sw.actionElement) || void 0 === ow || !ow.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ww) {
          var dw;
          const xw = (0, mw.b)();
          if (!xw) return;
          this.targets.revalidate();
          const sw = this.getTargets().targets;
          this.setFocus(null !== (dw = Cd(xw, sw)) && void 0 !== dw ? dw : ww ? Od(xw, sw, (ww => {
            let {
              rect: dw
            } = ww;
            const sw = Math.max(dw.left - xw.x, 0, xw.x - (dw.left + dw.width)),
              Kw = Math.max(dw.top - xw.y, 0, xw.y - (dw.top + dw.height));
            return Math.hypot(sw, Kw) <= Math.min(dw.width, dw.height) / 2
          })) : null, !1), "cursor" === (0, bw.h)().inventoryNavigation && (this.pointer = {
            x: xw.x,
            y: xw.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ww = this.lastRealPointer;
          if (!ww || "keyboardMouse" !== Ww.c.get("activeInputDevice")) return;
          const dw = document.elementFromPoint(ww.x, ww.y);
          dw && (0, hw.q)(null, dw, ww)
        }
        endInteraction(ww) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const dw of this.dpadTimers.values()) dw.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ww), this.ring.hide(), this.releasePointer(), this.publishState(Td.b)
        }
        getTargets() {
          const ww = this.targets.get();
          return this.hasCategories = ww.hasCategories, ww
        }
        currentTarget() {
          var ww;
          return this.focused && null !== (ww = this.getTargets().byElement.get(this.focused)) && void 0 !== ww ? ww : null
        }
        readFocusRect() {
          const ww = this.focused;
          if (null === ww || void 0 === ww || !ww.isConnected || !ww.closest(md)) return null;
          const dw = ww.getBoundingClientRect();
          return dw.width > 0 && dw.height > 0 ? {
            left: dw.left,
            top: dw.top,
            width: dw.width,
            height: dw.height
          } : null
        }
        ensureFocus() {
          const ww = this.readFocusRect();
          if (ww || this.pointer) return ww;
          const {
            targets: dw,
            byElement: xw
          } = this.getTargets();
          let sw = null,
            Kw = !1;
          if (this.lastRect) sw = Od(gw(this.lastRect), dw);
          else {
            var ow, vw;
            const ww = ((ww, dw) => {
                const xw = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return xw ? Xd(ww.filter((ww => xw.contains(ww.element))), dw) : null
              })(dw, (0, Qw.f)()),
              Ow = dw.find((ww => null !== ww.idx && ww.idx === this.reopenSlotIdx)),
              Ww = document.querySelector(kd);
            Kw = null !== ww || void 0 !== Ow, sw = null !== (ow = null !== (vw = null !== ww && void 0 !== ww ? ww : Ow) && void 0 !== vw ? vw : Ww && xw.get(Ww)) && void 0 !== ow ? ow : Hd(dw)
          }
          return this.setFocus(sw, Kw), this.lastRect
        }
        setFocus(ww) {
          let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ww && (this.focused = ww.element, this.focusTarget = ww, this.panelMemory.set(ww.panel, ww.element), dw && ww.scrollContainer && ((ww, dw) => {
            const xw = ww.getBoundingClientRect(),
              sw = (0, fw.h)(dw),
              Kw = dw.scrollTop;
            return xw.top < sw.top ? dw.scrollTop -= sw.top - xw.top : xw.bottom > sw.bottom && (dw.scrollTop += xw.bottom - sw.bottom), dw.scrollTop !== Kw
          })(ww.element, ww.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, bw.h)().inventoryNavigation) {
              if (this.lastRect) {
                const ww = gw(this.lastRect);
                this.pointer = {
                  x: ww.x,
                  y: ww.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ww = this.lastRect ? gw(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ww.x,
            y: ww.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, uw.hide()
        }
        hoverAtPointer() {
          var ww;
          const dw = Cd(this.pointer, this.getTargets().targets);
          this.focusTarget = dw, (null === dw || void 0 === dw ? void 0 : dw.element) !== this.focused && (this.focused = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.element) && void 0 !== ww ? ww : null, dw && (this.panelMemory.set(dw.panel, dw.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ww, dw) {
          const xw = this.focusTarget,
            sw = xw && (0, bw.h)().cursorMagnetism ? gw(Wd(xw)) : null;
          this.pointer = Pw(this.pointer, {
            stick: ww.leftStick,
            moveDeadzone: (0, bw.h)().moveDeadzone,
            dpad: dw,
            dtMs: ww.dtMs,
            cursorSpeedPercent: (0, bw.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: sw
            }
          })
        }
        move(ww) {
          this.targets.revalidate();
          const dw = this.currentTarget();
          dw && this.setFocus(vd(dw, this.getTargets().targets, ww))
        }
        step(ww) {
          const dw = this.pointer;
          if (dw && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ww, dw, xw) => {
            var sw;
            const Kw = {
              key: "",
              rect: {
                left: ww.x,
                top: ww.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (sw = vd(Kw, dw, xw)) && void 0 !== sw ? sw : Od(ww, dw)
          })(dw, this.getTargets().targets, ww));
          this.move(ww)
        }
        isNavButton(ww) {
          return !zd.some((dw => (0, Cw.g)(dw) === ww)) && !(ww === (0, Cw.g)("inventory") && Fd())
        }
        handleNavigation(ww, dw) {
          const xw = (0, bw.h)().inventoryNavigation,
            sw = {
              x: 0,
              y: 0
            };
          let Kw = null;
          for (const Ww of Dw.z) {
            const ow = this.isNavButton(Ww) && ww.isHeld(Ww);
            ow && (sw.x += Qd[Ww].x, sw.y += Qd[Ww].y), this.dpadTimers.get(Ww).update(ow, dw) && "cursor" !== xw && (Kw ??= Ww)
          }
          const ow = this.stickGate.update(ww.leftStick, (0, bw.h)().moveDeadzone);
          if (Kw && (this.step(Kw), this.stickGate.lock()), "slot" !== xw) {
            const dw = ((ww, dw, xw, sw) => "hybrid" !== ww ? "cursor" === ww : !sw && (dw || xw))(xw, null !== this.pointer, ow, null !== Kw);
            return dw && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ww, "cursor" === xw ? sw : {
              x: 0,
              y: 0
            }))
          }
          const vw = (0, Dw.j)(ww.leftStick, (0, bw.h)().moveDeadzone),
            Ow = this.stickRepeat.update(ow ? (0, Dw.nb)(vw) : null, dw);
          Ow && this.move(Ow)
        }
        applyCategoryPlace() {
          const ww = this.placeAfterCategory;
          if (!ww) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const dw = Od(gw(ww.rect), this.getTargets().targets, (dw => dw.scrollGroup === ww.scrollGroup));
          this.setFocus(dw, !1)
        }
        applyFocusRequest() {
          const ww = (0, Qw.p)();
          ww && (this.targets.invalidate(), this.setFocus((0, Qw.d)(this.getTargets().targets, ww)))
        }
        handlePanels(ww) {
          var dw, xw, sw;
          const Kw = ww.wasPressed((0, Cw.g)("inventoryPanelPrevious")),
            ow = ww.wasPressed((0, Cw.g)("inventoryPanelNext"));
          if (!Kw && !ow) return;
          const {
            targets: vw
          } = this.getTargets(), Ow = (Ww = ((ww, dw) => {
            const xw = [];
            for (const Kw of ww) Kw.visible && !xw.includes(Kw.panel) && xw.push(Kw.panel);
            const sw = ww => {
              const sw = dw.indexOf(ww);
              return -1 === sw ? dw.length + xw.indexOf(ww) : sw
            };
            return xw.sort(((ww, dw) => sw(ww) - sw(dw)))
          })(vw, cd), Sw = null !== (dw = null === (xw = this.focusTarget) || void 0 === xw ? void 0 : xw.panel) && void 0 !== dw ? dw : null, Hw = ow ? 1 : -1, 0 === Ww.length ? null : Ww[wd(null === Sw ? -1 : Ww.indexOf(Sw), Ww.length, Hw)]);
          var Ww, Sw, Hw;
          if (null === Ow) return;
          const bw = this.panelMemory.get(Ow),
            mw = vw.filter((ww => ww.panel === Ow)),
            Dw = null !== (sw = mw.find((ww => ww.element === bw && ww.visible))) && void 0 !== sw ? sw : Xd(mw, (0, Qw.f)());
          this.setFocus(Dw)
        }
        handlePaging(ww, dw) {
          const xw = (0, Cw.g)("menuPageUp"),
            sw = (0, Cw.g)("menuPageDown"),
            Kw = this.pageUpTimer.update(ww.isHeld(xw), dw),
            ow = this.pageDownTimer.update(ww.isHeld(sw), dw);
          if (!Kw && !ow) return;
          const vw = ow ? 1 : -1;
          if (!ww.wasPressed(ow ? sw : xw) && this.hasCategories) return;
          if ((ww => {
              const dw = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === dw.length) return !1;
              const xw = dw.findIndex((ww => ww.classList.contains("Selected"))),
                sw = dw[wd(xw, dw.length, ww)];
              return (0, hw.m)(sw, (0, hw.D)(sw)), !0
            })(vw)) {
            var Ow, Ww;
            this.targets.invalidate();
            const ww = null !== (Ow = null === (Ww = this.focusTarget) || void 0 === Ww ? void 0 : Ww.scrollGroup) && void 0 !== Ow ? Ow : null,
              dw = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ww && dw && !this.pointer ? {
              rect: dw,
              scrollGroup: ww
            } : null)
          }
          const {
            targets: Sw
          } = this.getTargets(), Hw = this.currentTarget(), bw = Hw && Jd(Hw) ? Hw : Sw.find((ww => Jd(ww) && ww.visible));
          if (!bw) return;
          const mw = ((ww, dw, xw, sw) => {
            if (null === ww.scrollGroup) return null;
            const Kw = gw(ww.rect),
              ow = Kw.x,
              vw = Kw.y + ("Down" === xw ? sw : -sw);
            let Ow = null,
              Ww = 1 / 0;
            for (const Sw of dw) {
              if (Sw.scrollGroup !== ww.scrollGroup || Sw.key === ww.key) continue;
              const dw = gw(Sw.rect);
              if ("Down" === xw ? dw.y <= Kw.y : dw.y >= Kw.y) continue;
              const sw = Math.hypot(dw.x - ow, dw.y - vw);
              sw < Ww && (Ow = Sw, Ww = sw)
            }
            return Ow
          })(bw, Sw, vw > 0 ? "Down" : "Up", bw.scrollContainer.clientHeight);
          this.setFocus(null !== mw && void 0 !== mw ? mw : bw)
        }
        handleScroll(ww) {
          var dw, xw, sw, Kw, ow, vw;
          if (!this.scroller.isScrolling(ww.rightStick)) return void this.scroller.reset();
          const {
            targets: Ow
          } = this.getTargets(), Ww = this.pointer, Sw = !Ww && this.focusTarget && Jd(this.focusTarget) ? this.focusTarget.scrollContainer : null, Cw = Ww && (null === (dw = Ow.find((ww => ww.clip && Sd(ww.clip, Ww)))) || void 0 === dw ? void 0 : dw.scrollContainer), Hw = null !== (xw = null !== (sw = null !== (Kw = this.scroller.current()) && void 0 !== Kw ? Kw : Cw) && void 0 !== sw ? sw : Sw) && void 0 !== xw ? xw : null === (ow = Ow.find(Jd)) || void 0 === ow ? void 0 : ow.scrollContainer;
          if (!Hw || !this.scroller.step(Hw, ww.rightStick, ww.dtMs)) return;
          this.targets.scrolled(Hw);
          const bw = Ww || (null === (vw = this.focusTarget) || void 0 === vw ? void 0 : vw.scrollContainer) !== Hw ? null : this.readFocusRect();
          if (!bw) return;
          const mw = (0, fw.h)(Hw),
            Dw = gw(bw);
          if (Dw.y < mw.top || Dw.y > mw.bottom) {
            const ww = this.focusTarget.scrollGroup,
              dw = Od(Dw, this.getTargets().targets, (dw => dw.scrollGroup === ww));
            this.setFocus(dw, !1)
          }
        }
        focusContext(ww) {
          const {
            kind: dw,
            idx: xw
          } = this.focused ? Nd(this.focused) : {
            kind: null,
            idx: null
          }, sw = this.focused ? Vd(this.focused) : null, Kw = sw ? (0, rd.b)(sw) : null;
          return {
            kind: dw,
            idx: xw,
            actionElement: sw,
            press: Kw,
            hasPress: null !== Kw,
            hasBack: !(null === Kw || void 0 === Kw || !Kw.back),
            holding: ww.isHolding(),
            slotHasItem: null !== xw && ww.hasItemAt(xw)
          }
        }
        handleButtons(ww, dw, xw) {
          var sw, Kw;
          if (!this.activePress || ww.isHeld(this.activePress.button) && (sw = this.activePress.target, Kw = this.focused, null !== sw.recipe ? Id(Kw).recipe === sw.recipe : Kw === sw.element) || this.releasePress(), this.scrollStickClick.update(ww.rightStick, dw), !this.handleHotbarPick(ww, xw)) {
            for (const [sw, Kw] of Rd) {
              const ow = (0, Cw.g)(Kw);
              if (!ww.wasPressed(ow) || "openButton" === sw && !Fd()) continue;
              if ("RS" === ow && !this.scrollStickClick.allowsClick(dw)) continue;
              const vw = this.focusContext(xw),
                Ow = lw(sw, vw);
              Ow && this.runIntent(Ow, vw, ow, xw)
            }
            this.handleDrop(ww, dw, xw)
          }
        }
        handleHotbarPick(ww, dw) {
          const xw = this.hotbarPick;
          if (!xw) return !1;
          const sw = ww.wasPressed((0, Cw.g)("inventoryPrimary")) || ww.wasPressed((0, Cw.g)("inventoryHotbarSwap"));
          if (!sw && !ww.wasPressed((0, Cw.g)("inventoryClose")) && !dw.isHolding()) return !(ww.wasPressed((0, Cw.g)("inventory")) && Fd());
          const Kw = this.focusTarget;
          sw && "hotbar" === (null === Kw || void 0 === Kw ? void 0 : Kw.panel) && null !== Kw.idx && Kw.idx !== xw.idx && (dw.swapWithHotbar(Kw.idx, xw.idx), this.afterAction()), this.hotbarPick = null;
          const ow = xw.element.isConnected ? this.getTargets().byElement.get(xw.element) : void 0;
          return ow && this.setFocus(ow), !0
        }
        startHotbarPick(ww) {
          var dw;
          const {
            targets: xw,
            byElement: sw
          } = this.getTargets(), Kw = document.querySelector(kd), ow = null !== (dw = Kw && sw.get(Kw)) && void 0 !== dw ? dw : xw.find((ww => "hotbar" === ww.panel));
          ow && this.focused && (this.hotbarPick = {
            idx: ww,
            element: this.focused
          }, this.setFocus(ow))
        }
        focusKey() {
          return this.focused ? Fw(this.focused) : null
        }
        handleDrop(ww, dw, xw) {
          const sw = (0, Cw.g)("inventoryDrop");
          if (ww.wasPressed(sw)) {
            const ww = (Kw = this.focusContext(xw)).holding ? {
              kind: "held"
            } : "slot" === Kw.kind && Kw.slotHasItem && null !== Kw.idx ? {
              kind: "slot",
              idx: Kw.idx
            } : null;
            return void(ww && (this.dropFrom(ww, !1, xw), this.dropLatch.press(ww, this.focusKey(), dw, tw.b[(0, bw.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Kw;
          const ow = this.dropLatch.update(ww.isHeld(sw), this.focusKey(), dw);
          ow && ((ww, dw, xw) => "held" === ww.kind ? dw : !dw && xw(ww.idx))(ow, xw.isHolding(), xw.hasItemAt) && (this.dropFrom(ow, !0, xw), this.afterAction())
        }
        dropFrom(ww, dw, xw) {
          "held" === ww.kind ? xw.dropHeld(dw, this.slotPoint()) : xw.dropSlot(ww.idx, dw)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ww => {
            const dw = gw(ww);
            return {
              clientX: dw.x,
              clientY: dw.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ww, dw, xw, sw) {
          const Kw = dw.idx,
            ow = dw.actionElement;
          switch (ow && Zd.has(ww) && (0, Mw.y)(ow), ww) {
            case "slotPrimary":
              sw.primary(Kw, this.slotPoint());
              break;
            case "slotSecondary":
              sw.secondary(Kw, this.slotPoint());
              break;
            case "slotQuickMove":
              sw.quickMove(Kw, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Kw);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(dw.press, "pressPrimary" === ww ? "primary" : "secondary", xw);
              break;
            case "click":
              (0, hw.m)(ow, (0, hw.D)(ow));
              break;
            case "openKeyboard":
              (0, hw.Q)(ow) && (0, hw.M)(ow);
              break;
            case "pressBack":
              dw.press.back();
              break;
            case "cancel":
              sw.cancel();
              break;
            case "close":
              return this.releasePress(), void sw.close()
          }
          this.afterAction()
        }
        startPress(ww, dw, xw) {
          this.releasePress(), ww.press(dw) && (this.activePress = {
            handlers: ww,
            button: xw,
            target: Id(this.focused)
          })
        }
        releasePress() {
          var ww, dw, xw;
          null === (ww = this.activePress) || void 0 === ww || null === (dw = (xw = ww.handlers).release) || void 0 === dw || dw.call(xw), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ww) {
          ((ww, dw) => {
            var xw, sw, Kw, ow, vw, Ow;
            return ww.showing === dw.showing && ww.kind === dw.kind && ww.holding === dw.holding && ww.slotHasItem === dw.slotHasItem && (null === (xw = ww.pressHints) || void 0 === xw ? void 0 : xw.primary) === (null === (sw = dw.pressHints) || void 0 === sw ? void 0 : sw.primary) && (null === (Kw = ww.pressHints) || void 0 === Kw ? void 0 : Kw.secondary) === (null === (ow = dw.pressHints) || void 0 === ow ? void 0 : ow.secondary) && (null === (vw = ww.pressHints) || void 0 === vw ? void 0 : vw.back) === (null === (Ow = dw.pressHints) || void 0 === Ow ? void 0 : Ow.back) && ww.hasCategories === dw.hasCategories && ww.hasList === dw.hasList && ww.openButtonCloses === dw.openButtonCloses && ww.steppingSlots === dw.steppingSlots && ww.hotbarPicking === dw.hotbarPicking && ww.quickMoveToHotbar === dw.quickMoveToHotbar && ww.dropStackHold === dw.dropStackHold
          })(ww, this.state) || (this.state = ww, Sw.m.Mb(Td.f, ww))
        }
      },
      gd = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var wx = xw(13451),
      dx = xw(2447),
      xx = xw(486),
      sx = xw(2303),
      Kx = xw(1417),
      ox = xw(1428),
      vx = xw(2849),
      Ox = xw(5056),
      Wx = xw(5027),
      Sx = xw(12947);
    const Cx = "[data-pad-secondary]",
      Hx = ww => ww instanceof HTMLElement && (0, Rw.l)(ww) && !(0, Rw.p)(ww),
      bx = ww => {
        const dw = ww.querySelector(Cx);
        if (dw && Hx(dw)) return dw;
        for (const Kw of null !== (xw = null === (sw = ww.parentElement) || void 0 === sw ? void 0 : sw.children) && void 0 !== xw ? xw : []) {
          var xw, sw;
          if (Kw !== ww && Kw.matches(Cx) && Hx(Kw)) return Kw
        }
        return null
      },
      mx = (ww, dw, xw, sw) => Math.max(0, Math.max(ww, xw) - Math.min(dw, sw)),
      Dx = (ww, dw, xw, sw) => Math.max(0, Math.min(dw, sw) - Math.max(ww, xw)),
      Yx = (ww, dw, xw) => {
        const sw = (ww.left + ww.right) / 2,
          Kw = (ww.top + ww.bottom) / 2,
          ow = (dw.left + dw.right) / 2,
          vw = (dw.top + dw.bottom) / 2;
        if ("Left" === xw || "Right" === xw) {
          const Ow = "Right" === xw ? 1 : -1;
          return {
            forwardGap: "Right" === xw ? dw.left - ww.right : ww.left - dw.right,
            centreForward: (ow - sw) * Ow,
            sidewaysGap: mx(ww.top, ww.bottom, dw.top, dw.bottom),
            sidewaysOverlap: Dx(ww.top, ww.bottom, dw.top, dw.bottom),
            centreSideways: Math.abs(vw - Kw),
            startSideways: Math.abs(dw.top - ww.top),
            fromSidewaysSize: ww.bottom - ww.top,
            toSidewaysSize: dw.bottom - dw.top,
            toLength: dw.right - dw.left
          }
        }
        const Ow = "Down" === xw ? 1 : -1;
        return {
          forwardGap: "Down" === xw ? dw.top - ww.bottom : ww.top - dw.bottom,
          centreForward: (vw - Kw) * Ow,
          sidewaysGap: mx(ww.left, ww.right, dw.left, dw.right),
          sidewaysOverlap: Dx(ww.left, ww.right, dw.left, dw.right),
          centreSideways: Math.abs(ow - sw),
          startSideways: Math.abs(dw.left - ww.left),
          fromSidewaysSize: ww.right - ww.left,
          toSidewaysSize: dw.right - dw.left,
          toLength: dw.bottom - dw.top
        }
      },
      tx = ww => ww.centreForward > .5 && ww.forwardGap >= -ww.toLength / 2,
      cx = ww => {
        const dw = ww.sidewaysOverlap > 0 ? 0 : 2 * ww.fromSidewaysSize,
          xw = ww.fromSidewaysSize > 1.5 * ww.toSidewaysSize ? ww.startSideways : ww.centreSideways;
        return Math.max(0, ww.forwardGap) + 3 * ww.sidewaysGap + dw + .1 * xw
      },
      Mx = (ww, dw) => Dx(ww.top, ww.bottom, dw.top, dw.bottom) > 0 || dw.bottom - dw.top > dw.right - dw.left,
      nx = (ww, dw, xw, sw, Kw, ow) => {
        const vw = Kw ? Ix(ww, dw, xw, Kw) : new Set,
          Ow = Px(ww, dw, xw, vw);
        return Ow < 0 && vw.size > 0 && ow ? Vx(ww, dw, xw, ow) : sw && Ow >= 0 ? Nx(ww, dw, xw, sw, Ow, vw) : Ow
      },
      Vx = (ww, dw, xw, sw) => {
        const Kw = new Set,
          ow = Px(ww, dw, "Up", Kw) >= 0,
          vw = Px(ww, dw, "Down", Kw) >= 0,
          Ow = new Set;
        return dw.forEach(((dw, xw) => {
          const Kw = dw.top + dw.bottom < ww.top + ww.bottom;
          sw[xw] && !(Kw ? ow : vw) || Ow.add(xw)
        })), Px(ww, dw, xw, Ow)
      },
      Ix = (ww, dw, xw, sw) => {
        const Kw = new Set;
        return "Left" !== xw && "Right" !== xw || dw.forEach(((dw, xw) => {
          sw[xw] && Dx(ww.top, ww.bottom, dw.top, dw.bottom) <= 0 && Kw.add(xw)
        })), Kw
      },
      Nx = (ww, dw, xw, sw, Kw, ow) => {
        const vw = Yx(ww, dw[Kw], xw).forwardGap;
        let Ow = Kw,
          Ww = sw[Kw],
          Sw = 1 / 0;
        return dw.forEach(((dw, Cw) => {
          const Hw = sw[Cw];
          if (ow.has(Cw) || Hw < Ww || Hw === Ww && Ow === Kw) return;
          const bw = Yx(ww, dw, xw);
          if (!tx(bw) || bw.forwardGap < 0 || bw.forwardGap >= vw) return;
          const mw = cx(bw);
          (Hw > Ww || mw < Sw) && (Ow = Cw, Ww = Hw, Sw = mw)
        })), Ow
      },
      Px = (ww, dw, xw, sw) => {
        let Kw = -1,
          ow = 1 / 0;
        if (dw.forEach(((dw, vw) => {
            const Ow = ((ww, dw, xw) => {
              const sw = Yx(ww, dw, xw);
              if (!tx(sw)) return null;
              const Kw = Math.max(0, sw.forwardGap);
              return sw.sidewaysOverlap <= 0 && sw.sidewaysGap > 2 * (Kw + 1) ? null : cx(sw)
            })(ww, dw, xw);
            null !== Ow && Ow < ow && !sw.has(vw) && (ow = Ow, Kw = vw)
          })), Kw < 0) return -1;
        const vw = dw[Kw],
          Ow = Yx(ww, vw, xw).forwardGap;
        let Ww = Ow,
          Sw = Kw;
        return dw.forEach(((dw, ow) => {
          if (ow === Kw || sw.has(ow) || !((ww, dw, xw) => {
              const sw = "Left" === xw || "Right" === xw,
                Kw = sw ? Dx(ww.top, ww.bottom, dw.top, dw.bottom) : Dx(ww.left, ww.right, dw.left, dw.right),
                ow = sw ? Math.min(ww.bottom - ww.top, dw.bottom - dw.top) : Math.min(ww.right - ww.left, dw.right - dw.left);
              return Kw > 0 && Kw >= ow / 2
            })(dw, vw, xw)) return;
          const Cw = Yx(ww, dw, xw);
          tx(Cw) && Cw.forwardGap + Cw.toLength <= Ow + 1 && Cw.forwardGap < Ww && (Ww = Cw.forwardGap, Sw = ow)
        })), Sw
      },
      yx = (ww, dw) => {
        let xw = -1,
          sw = 1 / 0;
        return dw.forEach(((dw, Kw) => {
          const ow = Math.max(dw.left - ww.x, 0, ww.x - dw.right),
            vw = Math.max(dw.top - ww.y, 0, ww.y - dw.bottom),
            Ow = Math.hypot(ow, vw);
          Ow < sw && (sw = Ow, xw = Kw)
        })), xw
      },
      Ex = (ww, dw) => {
        const xw = Math.min(ww.bottom - ww.top, dw.bottom - dw.top) / 2;
        return Math.abs(ww.top - dw.top) > xw ? ww.top - dw.top : ww.left - dw.left
      },
      fx = ww => {
        let dw = -1;
        for (let xw = 0; xw < ww.length; xw++)(dw < 0 || Ex(ww[xw], ww[dw]) < 0) && (dw = xw);
        return dw
      };
    var Jx = xw(2465),
      px = xw(13454),
      Tx = xw(13457);
    const Ux = ww => {
        if ("death" !== ww || "inGame" !== Ww.c.get("gameState") || "off" === (0, bw.h)().quickChat || null === (0, Jx.e)()) return !1;
        const dw = (0, Cw.g)("chat");
        return dw !== (0, Cw.g)("menuConfirm") && dw !== (0, Cw.g)("menuBack")
      },
      ix = new px.b;
    var ax = xw(7255),
      Ax = xw(13466),
      jx = xw(13472);
    const hx = ww => {
        let dw = null;
        for (const xw of ww.querySelectorAll("[data-pad-tabs]"))(0, Rw.l)(xw) && (!dw || Number(xw.dataset.padTabs) < Number(dw.dataset.padTabs)) && (dw = xw);
        return dw
      },
      qx = (ww, dw, xw, sw) => {
        ww.focusWhenFound((() => {
          const Kw = ww.pickInitial(dw);
          if (Kw && !xw.has(Kw) && (null === sw || void 0 === sw || !sw.contains(Kw))) return Kw;
          const ow = ((ww, dw) => {
              const xw = dw => ww.getEnabledCandidates(dw).filter((ww => !ww.closest("[data-pad-tabs]")));
              for (const sw of (0, Rw.g)(dw)) {
                const ww = xw(sw);
                if (ww.length > 0) return ww
              }
              return xw(dw)
            })(ww, dw).filter((ww => !xw.has(ww))),
            vw = fx(ow.map((ww => ww.getBoundingClientRect())));
          return vw >= 0 ? ow[vw] : null
        }), 3e3)
      },
      ux = (ww, dw, xw, sw) => {
        var Kw;
        const ow = ((ww, dw) => {
          if (0 === ww.length) return null;
          const xw = ww.findIndex((ww => "true" === ww.dataset.padSelected));
          return xw < 0 ? dw > 0 ? ww[0] : ww[ww.length - 1] : ww[(xw + dw + ww.length) % ww.length]
        })([...xw.querySelectorAll("[data-pad-tab]")].filter((ww => (0, Rw.l)(ww) && !(0, Rw.p)(ww))), sw);
        if (!ow) return;
        const vw = null !== (Kw = null === ww || void 0 === ww ? void 0 : ww.getFocused()) && void 0 !== Kw ? Kw : null,
          Ow = !(null === vw || void 0 === vw || !vw.isConnected) && xw.contains(vw),
          Ww = ww && !Ow ? new Set(ww.getEnabledCandidates(dw)) : null;
        (0, hw.d)(ow), ww && (Ww ? qx(ww, dw, Ww, xw) : ww.setFocus(ow, {
          byUser: !0
        }))
      },
      rx = ww => {
        var dw;
        const xw = (0, fw.h)(null !== (dw = (0, fw.g)(ww, "x")) && void 0 !== dw ? dw : ww),
          sw = (0, Rw.f)(ww).filter((ww => !(0, Rw.p)(ww))),
          Kw = sw.filter((ww => (0, fw.o)(ww.getBoundingClientRect(), xw)));
        return (Kw.length > 0 ? Kw : sw).sort(((ww, dw) => Ex(ww.getBoundingClientRect(), dw.getBoundingClientRect())))
      },
      lx = (ww, dw, xw) => {
        const sw = [...dw.querySelectorAll("[data-pad-row]")].filter(Rw.l),
          Kw = ww.getFocused(),
          ow = Kw ? sw.findIndex((ww => ww.contains(Kw))) : -1;
        let vw = 0,
          Ow = xw > 0 ? 0 : sw.length - 1;
        if (ow >= 0 && Kw) vw = Math.max(0, rx(sw[ow]).indexOf(Kw)), Ow = ow + xw;
        else if (Kw) {
          const ww = Kw.getBoundingClientRect(),
            dw = sw.map((dw => {
              const sw = dw.getBoundingClientRect();
              return xw > 0 ? sw.top >= ww.top : sw.bottom <= ww.bottom
            }));
          Ow = xw > 0 ? dw.indexOf(!0) : dw.lastIndexOf(!0)
        }
        for (let Ww = Ow; Ww >= 0 && Ww < sw.length; Ww += xw) {
          const dw = rx(sw[Ww]);
          if (dw.length > 0) return void ww.setFocus(dw[Math.min(vw, dw.length - 1)], {
            byUser: !0
          })
        }
      },
      kx = (ww, dw, xw) => {
        var sw, Kw;
        const ow = null !== (sw = null === ww || void 0 === ww ? void 0 : ww.getFocused()) && void 0 !== sw ? sw : null,
          vw = null !== ow && void 0 !== ow && ow.closest("[data-pad-row]") ? "x" : "y",
          Ow = null !== (Kw = ow ? (0, fw.g)(ow, vw, dw) : null) && void 0 !== Kw ? Kw : (0, fw.f)(dw, vw);
        if (!Ow) return;
        const Ww = ow ? (0, hw.D)(ow) : null;
        if ((0, fw.s)(Ow, vw, xw * ("y" === vw ? Ow.clientHeight : Ow.clientWidth) * .85), !ww || !Ww) return;
        const Sw = (0, fw.h)(Ow),
          Cw = ww.getEnabledCandidates(dw).filter((ww => Ow.contains(ww) && (0, fw.o)(ww.getBoundingClientRect(), Sw))),
          Hw = yx(Ww, Cw.map((ww => ww.getBoundingClientRect())));
        Hw >= 0 && ww.setFocus(Cw[Hw], {
          scroll: !1,
          byUser: !0
        })
      };
    let Qx = null;
    const Rx = (ww, dw) => {
        var xw, sw;
        const Kw = dw.querySelector("[data-pad-friends-column]"),
          ow = ww.getFocused();
        if (!Kw || !ow || !Kw.contains(ow)) return !1;
        const vw = ww.getEnabledCandidates(dw).filter((ww => !Kw.contains(ww))),
          Ow = yx((0, hw.D)(ow), vw.map((ww => ww.getBoundingClientRect()))),
          Ww = null === (xw = Qx) || void 0 === xw ? void 0 : xw.deref();
        return ww.setFocus(null !== Ww && void 0 !== Ww && Ww.isConnected ? Ww : null !== (sw = vw[Ow]) && void 0 !== sw ? sw : null, {
          byUser: !0
        }), !0
      },
      zx = ww => {
        const dw = (0, Cw.g)(ww);
        return (0, Dw.H)(dw) || Sx.v.some((ww => (0, Cw.g)(ww) === dw)) ? null : dw
      },
      ex = (ww, dw) => {
        const xw = zx(dw);
        return null !== xw && ww.wasPressed(xw)
      },
      Gx = () => ((0, wx.b)(), (0, jx.e)("padMenuShortcut")),
      Fx = () => (0, Ox.i)(Ww.c.get("gameState"), {
        lobbyLeaderboardInfo: vx.c.get("lobbyLeaderboardInfo"),
        lobbyManage: vx.c.get("lobbyManage")
      }),
      Zx = ww => null !== ww.closest(".Dropdown-root") || null !== ww.querySelector(".Dropdown-root.is-open"),
      Xx = ww => null !== (0, Ax.d)() && "popup" !== ww.layer.kind && !hx(ww.root) && !Zx(ww.root),
      Bx = (0, Yw.c)(Dw.db),
      Lx = (0, Yw.c)(Dw.db),
      gx = (ww, dw, xw) => {
        if (((ww, dw) => {
            const xw = (0, Cw.g)("chat");
            return Ux(dw) && ww.isHeld(xw) ? "hold" === ix.update(ww.wasPressed(xw), ww.isHeld(xw), performance.now(), tw.b[(0, bw.h)().tapHoldTime].wheelMs) && (Hw.e.consumeButton(xw), Sw.m.Mb(Tx.p), !0) : (ix.release(), !1)
          })(dw, xw.layer.kind)) return !0;
        const sw = xw.root;
        for (const [vw, Ow] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (dw.wasPressed((0, Cw.g)(vw))) {
            const dw = Zx(sw) ? null : hx(sw);
            if (dw) ux(ww, sw, dw, Ow);
            else if (Xx(xw)) {
              var Kw;
              const dw = ww ? new Set(ww.getEnabledCandidates(sw)) : null;
              null !== (Kw = (0, Ax.d)()) && void 0 !== Kw && Kw(Ow) && ww && dw && qx(ww, sw, dw, null)
            } else ww && lx(ww, sw, Ow);
            return !0
          } for (const [vw, Ow, Ww] of [
            ["menuPageUp", -1, Bx],
            ["menuPageDown", 1, Lx]
          ]) {
          const xw = (0, Cw.g)(vw);
          if (dw.wasPressed(xw) && Ww.reset(), Ww.update(dw.isHeld(xw), performance.now())) return kx(ww, sw, Ow), !0
        }
        const ow = "popup" === xw.layer.kind;
        if (ex(dw, "pause")) return ow || (0, sx.s)() && "menu" !== xw.layer.kind || (0, ax.f)(Gx()), !0;
        if (ex(dw, "leaderboard")) {
          if ("home" === xw.layer.kind)(ww => {
            const dw = [...ww.querySelectorAll("[data-pad-notifications]")].find(Rw.l);
            dw && (0, hw.d)(dw)
          })(sw);
          else if (!ow) {
            const dw = Fx(),
              xw = dw ? (0, Wx.r)() : null,
              Kw = ww && dw && null === xw && (0, ox.u)(Kx.f.stack()) ? new Set(ww.getEnabledCandidates(sw)) : null;
            (0, sx.Q)(Gx(), dw, xw), ww && Kw && qx(ww, sw, Kw, null)
          }
          return !0
        }
        return !1
      },
      ws = (ww, dw, xw) => {
        if (gx(ww, dw, xw)) return !0;
        const sw = "home" === xw.layer.kind;
        if (dw.wasPressed((0, Cw.g)("menuSecondary"))) {
          const dw = ww.getFocused(),
            Kw = dw ? bx(dw) : null;
          if (Kw) return (0, hw.d)(Kw), !0;
          if (sw) {
            const dw = xw.root.querySelector("[data-pad-search] input");
            return dw && (0, Rw.o)(dw, xw.root) ? (ww.setFocus(dw, {
              byUser: !0
            }), (0, hw.d)(dw)) : Ww.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!sw || !ex(dw, "inventory")) && (((ww, dw) => {
          var xw, sw;
          const Kw = dw.querySelector("[data-pad-friends-column]");
          if (!Kw || !(0, Rw.l)(Kw)) return void(0, sx.M)((0, jx.e)("padMenuShortcut"), xx.r.SOCIAL);
          if (Rx(ww, dw)) return;
          const ow = null !== (xw = null === (sw = Kw.querySelector("[data-pad-friends-start]")) || void 0 === sw ? void 0 : sw.getBoundingClientRect().top) && void 0 !== xw ? xw : -1 / 0,
            vw = ww.getEnabledCandidates(Kw),
            Ow = vw.filter((ww => ww.getBoundingClientRect().top >= ow)),
            Ww = Ow.length > 0 ? Ow : vw,
            Sw = fx(Ww.map((ww => ww.getBoundingClientRect())));
          ww.setFocus(Sw >= 0 ? Ww[Sw] : null, {
            byUser: !0
          })
        })(ww, xw.root), !0)
      },
      ds = ww => {
        var dw, xw, sw;
        const Kw = (0, hw.G)(ww);
        if (null !== Kw) return Kw;
        const ow = (null !== (dw = null !== (xw = null !== (sw = ww.getAttribute("aria-label")) && void 0 !== sw ? sw : ww.getAttribute("title")) && void 0 !== xw ? xw : ww.textContent) && void 0 !== dw ? dw : "").replace(/\s+/g, " ").trim();
        return ow ? `${ww.tagName}:${ow.slice(0,100)}` : null
      };
    class xs {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ww) {
        const dw = this.history.indexOf(ww);
        if (dw >= 0) {
          for (const ww of this.history.splice(dw + 1)) this.remembered.delete(ww);
          return !0
        }
        return this.remembered.delete(ww), this.history.push(ww), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ww) {
        this.remembered.delete(ww);
        const dw = this.history.indexOf(ww);
        dw >= 0 && this.history.splice(dw, 1)
      }
      remember(ww, dw, xw, sw) {
        const Kw = ds(dw),
          ow = (0, hw.G)(dw),
          vw = null !== ow && ((ww, dw) => {
            let xw = 0;
            for (const sw of ww.querySelectorAll("[data-pad-key], [href]"))
              if ((sw.getAttribute("data-pad-key") === dw || sw.getAttribute("href") === dw) && (xw++, xw > 1)) return !0;
            return !1
          })(xw, ow) ? Math.max(0, this.twins(sw(), ow).indexOf(dw)) : 0;
        this.remembered.set(ww, {
          element: new WeakRef(dw),
          identity: Kw,
          ordinal: vw
        })
      }
      has(ww) {
        return this.remembered.has(ww)
      }
      recall(ww, dw) {
        var xw, sw;
        const Kw = this.remembered.get(ww);
        if (!Kw) return null;
        const ow = Kw.element.deref();
        if (ow && dw.includes(ow)) return ow;
        if (null === Kw.identity) return null;
        const vw = this.twins(dw, Kw.identity);
        return null !== (xw = null !== (sw = vw[Kw.ordinal]) && void 0 !== sw ? sw : vw[0]) && void 0 !== xw ? xw : null
      }
      twins(ww, dw) {
        return ww.filter((ww => ds(ww) === dw))
      }
    }
    var ss = xw(13475);
    const Ks = () => {
        var ww, dw;
        return null !== (ww = null === (dw = (0, ss.f)()) || void 0 === dw ? void 0 : dw.root) && void 0 !== ww ? ww : null
      },
      os = ww => ww ? {
        ...ww,
        root: Ks()
      } : null;
    let vs = null,
      Os = null,
      Ws = (0, bw.h)().menuNavigation,
      Ss = null;
    const Cs = new Nw;
    let Hs = null;
    Sw.m.subscribe(bw.g, (() => {
      const ww = (0, bw.h)().menuNavigation;
      ww !== Ws && (Ws = ww, vs = null, Os = null)
    }));
    const bs = () => {
        var ww;
        return null !== (ww = vs) && void 0 !== ww ? ww : (0, bw.h)().menuNavigation
      },
      ms = ww => {
        if (cs()) {
          if (Ss = os(ww), "hybrid" === bs()) return Cs.lock(), void(Os = Os ? null : Ks());
          vs = "focus" === bs() ? "cursor" : "focus"
        }
      },
      Ds = () => {
        const ww = Ss;
        return Ss = null, ww
      };
    let Ys = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const ts = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const xw = Ys.root === ww,
          sw = xw ? Ys.firstSeenMs : dw,
          Kw = Ys.has || dw - sw > 1e3;
        return (!xw || !Kw || dw - Ys.atMs > 250) && (Ys = {
          root: ww,
          firstSeenMs: sw,
          atMs: dw,
          has: (0, Rw.h)(ww)
        }), Ys.has
      },
      cs = () => {
        const ww = Ks();
        return null !== ww && ts(ww)
      },
      Ms = () => {
        const ww = (0, ss.f)();
        return Os && (null === ww || void 0 === ww ? void 0 : ww.root) !== Os && (Os = null), (ww => {
          let {
            mode: dw,
            hasLayer: xw,
            hasCandidates: sw,
            hybridCursorEngaged: Kw
          } = ww;
          return xw ? "cursor" !== dw && sw() ? "hybrid" === dw && Kw ? "cursor" : "focus" : "cursor" : null
        })({
          mode: bs(),
          hasLayer: null !== ww,
          hasCandidates: () => null !== ww && ts(ww.root),
          hybridCursorEngaged: null !== Os
        })
      },
      ns = () => "hybrid" === bs() && cs(),
      Vs = "pad-focused";
    var Is = xw(7632),
      Ns = xw(11041);
    const Ps = "[data-pad-destructive]",
      ys = `${Ps}, [data-pad-back]`,
      Es = ww => ({
        rect: ww.getBoundingClientRect(),
        destructive: ww.matches(Ps),
        closes: null !== ww.closest("[data-pad-close-button]"),
        unavailable: ww.matches("[data-pad-unavailable]")
      }),
      fs = ww => {
        let {
          destructive: dw,
          closes: xw,
          unavailable: sw
        } = ww;
        return dw ? xw ? 2 : 3 : sw ? 1 : 0
      },
      ps = ww => {
        let dw = -1;
        for (let xw = 0; xw < ww.length; xw++) {
          if (dw < 0) {
            dw = xw;
            continue
          }
          const sw = ww[xw],
            Kw = ww[dw];
          fs(sw) === fs(Kw) ? Ex(sw.rect, Kw.rect) < 0 && (dw = xw) : fs(sw) < fs(Kw) && (dw = xw)
        }
        return dw
      },
      Ts = "[data-pad-tabs]",
      Us = "[data-pad-tab]",
      as = (ww, dw) => {
        const xw = ww.querySelector(`${Us}[data-pad-selected='true']`);
        return xw && dw.includes(xw) ? xw : null
      },
      As = (ww, dw) => {
        for (let xw = ww.parentElement; xw && dw.contains(xw); xw = xw.parentElement)
          for (const dw of xw.querySelectorAll("[data-pad-tab-panel]"))
            if (!dw.contains(ww)) return dw;
        return null
      };
    class hs {
      constructor() {
        this.contentReturn = null
      }
      redirect(ww, dw, xw, sw) {
        var Kw, ow;
        const vw = ww.closest(Ts),
          Ow = dw.closest(Ts);
        var Ww;
        if (Ow && Ow !== vw) return vw || (this.contentReturn = new WeakRef(ww)), null !== (Ww = as(Ow, xw)) && void 0 !== Ww ? Ww : dw;
        const Sw = vw && !Ow ? As(vw, sw) : null;
        if (null === Sw || void 0 === Sw || !Sw.contains(dw)) return dw;
        const Cw = null === (Kw = this.contentReturn) || void 0 === Kw ? void 0 : Kw.deref();
        return Cw && Sw.contains(Cw) && xw.includes(Cw) ? Cw : null !== (ow = this.pickRegionStart(Sw, (0, fw.g)(dw, "y", sw), xw)) && void 0 !== ow ? ow : dw
      }
      findTabContent(ww, dw, xw) {
        const sw = ww.closest(Ts);
        if (!sw || !ww.matches(Us) || sw.contains(dw)) return null;
        const Kw = As(sw, xw);
        return null !== Kw && void 0 !== Kw && Kw.contains(dw) ? Kw : null
      }
      pickContentStart(ww, dw, xw) {
        return this.contentReturn = null, this.pickRegionStart(ww, (0, fw.g)(ww, "y", xw), dw)
      }
      backToStrip(ww, dw, xw) {
        if (ww.closest(Ts)) return null;
        const sw = hx(xw);
        for (const ow of xw.querySelectorAll(Ts)) {
          var Kw;
          if (Number(ow.dataset.padTabs) <= 1 || ow === sw) continue;
          const vw = as(ow, dw);
          if (vw && null !== (Kw = As(ow, xw)) && void 0 !== Kw && Kw.contains(ww)) return this.contentReturn = new WeakRef(ww), vw
        }
        return null
      }
      pickRegionStart(ww, dw, xw) {
        const sw = (0, fw.h)(dw),
          Kw = ww => {
            const dw = xw.filter((dw => ww.contains(dw) && !dw.closest(Ts) && (0, fw.o)(dw.getBoundingClientRect(), sw))),
              Kw = ps(dw.map(Es));
            return Kw >= 0 ? dw[Kw] : null
          };
        for (const ow of (0, Rw.g)(ww)) {
          const ww = Kw(ow);
          if (ww) return ww
        }
        for (const ow of ww.querySelectorAll(Ts)) {
          const ww = as(ow, xw);
          if (ww) return ww
        }
        return Kw(ww)
      }
    }
    const qs = "[data-pad-default-focus], .Dropdown-option.is-selected",
      us = ".Dropdown-root.is-open > .Dropdown-menu",
      rs = "[data-pad-no-step-in]",
      ls = "[data-pad-tabs]",
      ks = "[data-pad-press-area]",
      Qs = ww => {
        let dw = ww;
        for (let xw = 0; dw && xw <= 4; xw++, dw = dw.parentElement) {
          const xw = dw.querySelector(".CircleInfo");
          if (xw) return dw === ww || dw.querySelectorAll(Rw.d).length <= 1 ? xw : null;
          if (dw !== ww && dw.querySelectorAll(Rw.d).length > 1) return null
        }
        return null
      },
      Rs = (ww, dw, xw) => {
        (0, hw.q)(ww, dw, xw);
        const sw = null !== ww && void 0 !== ww && ww.isConnected ? Qs(ww) : null,
          Kw = Qs(dw);
        sw !== Kw && (0, hw.q)(sw, Kw, Kw ? (0, hw.D)(Kw) : xw, {
          leaveBelow: ww,
          enterBelow: dw
        })
      },
      zs = ww => ww.getBoundingClientRect(),
      es = (ww, dw, xw) => {
        const sw = new Set(xw);
        for (let Kw = ww; Kw; Kw = Kw === dw ? null : Kw.parentElement)
          if (sw.has(Kw)) return Kw;
        return null
      },
      Gs = (ww, dw) => !ww.root || ww.root === dw || dw.matches(us) && ww.root.contains(dw);
    const Fs = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new xs, this.tabStripNav = new hs, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Yw.c)(Dw.r), this.dpadRepeats = new Map(Dw.z.map((ww => [ww, (0, Yw.c)(Dw.D)]))), this.stickRepeat = new Dw.c((0, Yw.c)(Dw.jb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ww = Hw.e.register({
            name: "focus",
            isActive: () => (0, mw.k)() && "focus" === Ms(),
            onFrame: ww => {
              this.onFrame(ww)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ww => (0, Hw.g)(ww) || ww === (0, Cw.g)("menuConfirm") && (0, hw.L)((0, mw.b)())
          }),
          dw = (0, ss.g)((ww => {
            const dw = (0, ss.l)(ww);
            null === ww.memoryKey && this.memory.forget(dw), dw === this.layerKey && (this.layerKey = null)
          }));
        let xw = -1 / 0;
        const sw = vw.f.onFrame((ww => {
            (0, mw.k)() || ww.timestampMs - xw < 100 || (xw = ww.timestampMs, (0, ss.f)())
          })),
          Kw = ww => {
            ww.isTrusted && ww.target instanceof Element && vw.f.getActivePad() && this.noteChosenStop(ww.target)
          };
        return document.addEventListener("click", Kw, !0), () => {
          ww(), dw(), sw(), document.removeEventListener("click", Kw, !0), this.deactivate()
        }
      }
      noteChosenStop(ww) {
        var dw, xw;
        const sw = (0, ss.f)();
        if (!sw || !sw.root.contains(ww)) return;
        const Kw = null !== (dw = null === (xw = ww.closest(".Dropdown-root")) || void 0 === xw ? void 0 : xw.querySelector(".Dropdown-control")) && void 0 !== dw ? dw : ww,
          ow = es(Kw, sw.root, this.getEnabledCandidates(sw.root));
        if (!ow) return;
        const vw = (0, ss.l)(sw.layer);
        vw === this.layerKey && sw.root === this.layerRoot || this.beginLayer(sw, vw), this.wasActive ? this.setFocus(ow, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = ow, this.lastFocusedCentre = (0, hw.D)(ow), this.rememberFocus(ow), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
      deactivate() {
        var ww;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ww of this.dpadRepeats.values()) ww.reset();
          this.stickRepeat.reset(), null !== (ww = this.focused) && void 0 !== ww && ww.isConnected && Rs(this.focused, null, (0, hw.D)(this.focused)), this.notify()
        }
      }
      setFocus(ww) {
        var dw;
        let {
          scroll: xw = !0,
          byUser: sw = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (sw && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ww === this.focused) return;
        const Kw = null !== (dw = this.focused) && void 0 !== dw && dw.isConnected ? this.focused : null;
        if (this.focused = ww, ww) {
          xw && (ww.classList.add(Vs), ww.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), sw && ((ww, dw) => {
            const xw = dw.closest("[data-pad-friends-column]");
            xw && ww && !xw.contains(ww) && (Qx = new WeakRef(ww))
          })(Kw, ww);
          const dw = (0, hw.D)(ww);
          this.lastFocusedCentre = dw, this.movedInLayer && this.rememberFocus(ww), Rs(Kw, ww, dw), "false" === ww.getAttribute("aria-pressed") && ww.closest("[data-pad-select-on-focus]") && (0, hw.d)(ww)
        } else Kw && Rs(Kw, null, (0, hw.D)(Kw));
        this.notify()
      }
      rememberFocus(ww) {
        const dw = this.layerRoot;
        this.layerKey && dw && this.memory.remember(this.layerKey, ww, dw, (() => this.getEnabledCandidates(dw)))
      }
      noteCursorActivation(ww) {
        const dw = (0, ss.f)();
        if (!dw || !dw.root.contains(ww)) return;
        const xw = this.getEnabledCandidates(dw.root),
          sw = new Set(xw);
        let Kw = ww;
        for (; Kw && !sw.has(Kw);) Kw = Kw === dw.root ? null : Kw.parentElement;
        if (!(Kw instanceof HTMLElement)) return;
        const ow = (0, ss.l)(dw.layer);
        this.memory.enter(ow), this.memory.remember(ow, Kw, dw.root, (() => xw))
      }
      notePageEnteredByCursor(ww) {
        return this.memory.enter(ww)
      }
      recallStop(ww, dw) {
        return this.findRemembered(ww, dw)
      }
      focusWhenFound(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ww,
          untilMs: performance.now() + dw,
          holdWhile: xw
        }
      }
      getEnabledCandidates(ww) {
        return (0, Rw.f)(ww).filter((ww => !(0, Rw.p)(ww)))
      }
      onFrame(ww) {
        var dw;
        const xw = (0, ss.f)();
        if (!xw) return;
        const sw = null !== (dw = this.findOpenDropdown(xw)) && void 0 !== dw ? dw : xw,
          Kw = performance.now(),
          ow = (0, ss.l)(sw.layer);
        if (ow !== this.layerKey || sw.root !== this.layerRoot) {
          const dw = this.focused;
          if (null !== this.layerKey && sw.root === this.layerRoot && dw && (0, Rw.o)(dw, sw.root)) this.continueLayer(ow, dw), this.wasActive || this.resume(sw.root, Kw);
          else {
            const dw = !this.wasActive && !ww.wokeDevice,
              vw = "death" === this.layerKind || dw,
              Ow = this.enterLayer(sw, ow);
            "popup" !== sw.layer.kind || sw !== xw || Ow ? "menu" === sw.layer.kind && vw && "inGame" === Ww.c.get("gameState") && !(0, wx.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Kw + Is.b) : (this.pressGuardExtends = dw, this.pressGuardUntilMs = Kw + (dw ? Is.b : vw ? 500 : 250))
          }
        } else this.wasActive || this.resume(sw.root, Kw);
        if (this.layerKind = sw.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ww.wokeDevice && this.focusPointedStop(sw.root), this.validateFocus(sw, Kw), Kw < this.pressGuardUntilMs && this.pressGuardExtends && (ww.wasPressed((0, Cw.g)("menuConfirm")) || ww.wasPressed((0, Cw.g)("menuBack"))) && (this.pressGuardUntilMs = Kw + Is.b), Kw >= this.pressGuardUntilMs && this.handleButtons(ww, sw)) return;
        const vw = "hybrid" === bs();
        if (vw && (ww => {
            const dw = Ks();
            return dw !== Hs && (Hs = dw, Cs.lock()), Cs.update(ww, (0, bw.h)().moveDeadzone)
          })(ww.leftStick)) return Ow = this.getHandoff(), Ss = os(Ow), Os = Ks(), void Hw.e.handOffHeldInput();
        var Ow;
        this.handleDirections(ww, sw, Kw, !vw), this.handleScroll(ww, sw)
      }
      findOpenDropdown(ww) {
        const dw = ww.root.querySelector(us);
        if (!dw || !(0, Rw.l)(dw)) return null;
        let xw = this.dropdownLayers.get(dw);
        return xw || (this.dropdownLayerCounter++, xw = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ww.layer.kind,
          getRoot: () => dw,
          close: () => {
            (0, hw.j)(dw)
          },
          memoryKey: null
        }, this.dropdownLayers.set(dw, xw)), {
          layer: xw,
          root: dw,
          order: ww.order
        }
      }
      focusPointedStop(ww) {
        const dw = (0, mw.b)(),
          xw = dw ? document.elementFromPoint(dw.x, dw.y) : null;
        if (!xw || !ww.contains(xw)) return;
        const sw = es(xw, ww, this.getEnabledCandidates(ww));
        sw && this.setFocus(sw, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ww, dw) {
        const xw = this.beginLayer(ww, dw),
          sw = Ds();
        return sw && Gs(sw, ww.root) ? (this.takeOver(ww.root, sw, this.enteredLayerAtMs), xw) : (this.restoreLayerFocus(ww.root, xw), xw)
      }
      beginLayer(ww, dw) {
        return this.layerKey = dw, this.layerRoot = ww.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(dw)
      }
      restoreLayerFocus(ww, dw) {
        const xw = dw && this.layerKey ? this.findRemembered(ww, this.layerKey) : null;
        this.restoredFromMemory = null !== xw, this.setFocus(null !== xw && void 0 !== xw ? xw : this.pickInitial(ww, {
          waitForContent: !0
        }))
      }
      continueLayer(ww, dw) {
        this.layerKey = ww;
        const xw = this.memory.enter(ww);
        this.restoreOnFocusLoss = xw, this.movedInLayer && !xw && this.rememberFocus(dw)
      }
      resume(ww, dw) {
        var xw;
        const sw = Ds();
        sw && Gs(sw, ww) ? this.takeOver(ww, sw, dw) : null !== (xw = this.focused) && void 0 !== xw && xw.isConnected && Rs(null, this.focused, (0, hw.D)(this.focused))
      }
      pickPreferred(ww) {
        var dw;
        return null !== (dw = this.layerKey ? this.findRemembered(ww, this.layerKey) : null) && void 0 !== dw ? dw : this.pickInitial(ww, {
          waitForContent: !0
        })
      }
      findRemembered(ww, dw) {
        return this.memory.has(dw) ? this.memory.recall(dw, this.getEnabledCandidates(ww)) : null
      }
      getHandoff() {
        var ww, dw, xw;
        const sw = null !== (ww = this.focused) && void 0 !== ww && ww.isConnected ? this.focused : null,
          Kw = null !== (dw = this.layerRoot) && void 0 !== dw && dw.isConnected ? this.layerRoot : null;
        return {
          point: sw ? (0, hw.D)(sw) : null !== (xw = this.lastFocusedCentre) && void 0 !== xw ? xw : this.getLayerStartPoint(Kw),
          element: sw,
          direction: null
        }
      }
      getLayerStartPoint(ww) {
        if (!ww) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const dw = this.pickInitial(ww, {
          includeDisabled: !0
        });
        return (0, hw.D)(null !== dw && void 0 !== dw ? dw : ww)
      }
      takeOver(ww, dw, xw) {
        const {
          element: sw,
          direction: Kw,
          point: ow
        } = dw, vw = sw instanceof HTMLElement && (0, Rw.o)(sw, ww) ? sw : null;
        if (!Kw) {
          const dw = this.focused;
          return vw ? this.setFocus(vw, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ww, ow), void(this.focused && this.focused === dw && this.focused.isConnected && Rs(null, this.focused, (0, hw.D)(this.focused)))
        }
        if (this.dpadRepeats.get(Kw).update(!0, xw), vw) return this.setFocus(vw, {
          scroll: !1,
          byUser: !0
        }), void this.move(ww, Kw, xw, !0);
        const Ow = this.getEnabledCandidates(ww),
          Ww = Ow.map(zs),
          Sw = nx(new DOMRect(ow.x, ow.y, 0, 0), Ww, Kw),
          Cw = Sw >= 0 ? Sw : yx(ow, Ww);
        this.setFocus(Cw >= 0 ? Ow[Cw] : this.pickInitial(ww), {
          byUser: !0
        })
      }
      focusNearest(ww, dw) {
        const xw = this.getEnabledCandidates(ww),
          sw = yx(dw, xw.map(zs));
        this.setFocus(sw >= 0 ? xw[sw] : this.pickInitial(ww), {
          byUser: !0
        })
      }
      pickDefault(ww) {
        let {
          includeDisabled: dw = !1,
          exclude: xw = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sw = [...ww.querySelectorAll(qs)].filter((sw => (null === xw || void 0 === xw || !xw.has(sw)) && (dw ? (0, Rw.s)(sw, ww) : (0, Rw.o)(sw, ww)))),
          Kw = ps(sw.map(Es));
        return Kw >= 0 ? sw[Kw] : null
      }
      pickNewAreaStart(ww, dw) {
        const xw = [...ww.querySelectorAll(ks)].filter(Rw.l);
        for (const sw of [...(0, Rw.g)(ww), ...xw]) {
          if (dw.has(sw)) continue;
          const ww = this.getEnabledCandidates(sw),
            xw = ps(ww.map(Es));
          if (xw >= 0) return ww[xw]
        }
        return null
      }
      pickInitial(ww) {
        let {
          includeDisabled: dw = !1,
          waitForContent: xw = !1,
          enteredAtMs: sw = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Kw = this.pickDefault(ww, {
          includeDisabled: dw
        });
        if (Kw) return Kw;
        const ow = ww => dw ? (0, Rw.f)(ww) : this.getEnabledCandidates(ww);
        let vw = [];
        for (const bw of (0, Rw.g)(ww))
          if (vw = ow(bw), vw.length > 0) break;
        if (0 === vw.length) {
          if (xw && performance.now() - sw < 1e4 && (0, Rw.k)(ww)) return null;
          vw = ow(ww)
        }
        const Ow = vw.map(zs),
          Ww = (0, fw.h)(null),
          Sw = vw.filter(((ww, dw) => (0, fw.o)(Ow[dw], Ww))),
          Cw = Sw.length > 0 ? Sw : vw,
          Hw = ps(Cw.map(Es));
        return Hw >= 0 ? Cw[Hw] : null
      }
      validateFocus(ww, dw) {
        if (this.pendingFocus) {
          var xw, sw;
          const Kw = this.pendingFocus.find();
          if (Kw && (0, Rw.o)(Kw, ww.root)) return this.pendingFocus = null, void this.setFocus(Kw, {
            byUser: !0
          });
          dw > this.pendingFocus.untilMs && (null === (xw = (sw = this.pendingFocus).holdWhile) || void 0 === xw || !xw.call(sw)) && (this.pendingFocus = null)
        }
        const Kw = this.focused,
          ow = !!Kw && (0, Rw.o)(Kw, ww.root);
        if (!(!ow && Kw && Kw === this.lastActivated && dw - this.lastActivatedAtMs < 5e3 && ww.root.contains(Kw) && (0, Rw.l)(Kw) && (0, Rw.p)(Kw))) {
          if (!ow && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = dw, void this.restoreLayerFocus(ww.root, !0);
          if ((!ow || !this.movedInLayer && !this.scrolledInLayer) && !(dw - this.lastRefocusCheckMs < (ow ? 200 : 50)))
            if (this.lastRefocusCheckMs = dw, ow) {
              const xw = dw - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ww.root) : null,
                sw = null !== xw && void 0 !== xw ? xw : this.restoredFromMemory ? null : this.pickDefault(ww.root);
              sw && sw !== Kw && this.setFocus(sw)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const dw = this.pendingFocus;
                return this.focusNearest(ww.root, this.lastFocusedCentre), void(this.pendingFocus = dw)
              }
              this.setFocus(this.pickPreferred(ww.root))
            }
        }
      }
      handleButtons(ww, dw) {
        if (ww.wasPressed((0, Cw.g)("menuToggleCursor"))) return ms(this.getHandoff()), !0;
        if (ww.wasPressed((0, Cw.g)("menuBack"))) {
          const ww = (0, hw.j)(dw.root);
          return ww ? this.setFocus(ww, {
            byUser: !0
          }) : Rx(this, dw.root) || ((0, hw.f)(dw.root) ? this.returnToOpener(dw.root) : this.backToStrip(dw.root) || (0, ss.c)()), !0
        }
        const xw = (0, Cw.g)("menuConfirm");
        var sw, Kw, ow;
        ww.wasPressed(xw) && (this.confirmPressedOn = null !== (sw = this.focused) && void 0 !== sw && sw.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Kw = null === (ow = this.focused) || void 0 === ow ? void 0 : ow.getAttribute("data-pad-repeat")) && void 0 !== Kw ? Kw : null, this.confirmRepeated = ww.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ww.wasReleased(xw)) {
          const ww = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ww && !this.confirmRepeated && ww === this.focused && ww.isConnected && !(0, Rw.p)(ww)) {
            const xw = ww.matches("[data-pad-tab]") ? ww.closest(ls) : null;
            xw ? this.enterTab(ww, xw, dw.root, performance.now()) : this.activate(ww)
          }
          return !0
        }
        return this.repeatConfirm(ww, xw), ws(this, ww, dw)
      }
      repeatConfirm(ww, dw) {
        const xw = this.confirmPressedOn;
        xw && null !== this.confirmRepeatKey && ww.isHeld(dw) && (xw === this.focused && xw.isConnected && !(0, Rw.p)(xw) && xw.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? xw.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, dx.i)((() => {
          this.activate(xw)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(ww) {
        const dw = this.focused;
        if (!(0, bw.h)().menuBackToCategories) return !1;
        const xw = null !== dw && void 0 !== dw && dw.isConnected ? this.tabStripNav.backToStrip(dw, this.getEnabledCandidates(ww), ww) : null;
        return xw && this.setFocus(xw, {
          byUser: !0
        }), null !== xw
      }
      returnToOpener(ww) {
        const dw = this.lastActivatedKey;
        dw && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var xw;
          return null !== (xw = this.getEnabledCandidates(ww).find((ww => (0, hw.G)(ww) === dw))) && void 0 !== xw ? xw : null
        })))
      }
      activate(ww) {
        var dw;
        if ((0, Ns.d)(ww) || (0, hw.I)(ww)) return;
        this.lastActivatedKey = null !== (dw = (0, hw.G)(ww)) && void 0 !== dw ? dw : this.lastActivatedKey, this.lastActivated = ww, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ww);
        const xw = this.layerRoot;
        if (xw) {
          const dw = new Set(xw.querySelectorAll(qs)),
            sw = new Set(xw.querySelectorAll(`[data-pad-initial-area], ${ks}`)),
            Kw = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Kw;
            return (0, Rw.o)(ww, xw) ? null : null !== (Kw = this.pickDefault(xw, {
              exclude: dw
            })) && void 0 !== Kw ? Kw : this.pickNewAreaStart(xw, sw)
          }), 5e3, (() => ww.isConnected && (0, Rw.p)(ww) && performance.now() - Kw < 6e4))
        }(0, hw.d)(ww), (0, hw.i)(ww)
      }
      handleDirections(ww, dw, xw, sw) {
        const Kw = Ux(dw.layer.kind) ? (0, Cw.g)("chat") : null;
        for (const Ow of Dw.z) {
          this.dpadRepeats.get(Ow).update(ww.isHeld(Ow), xw) && (Ow !== Kw || ww.wasPressed(Ow)) && this.move(dw.root, Ow, xw, !0)
        }
        const ow = sw ? (0, Dw.j)(ww.leftStick, (0, bw.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          vw = this.stickRepeat.update((0, Dw.nb)(ow), xw);
        if (vw && this.move(dw.root, vw, xw, !0), this.retryMove && xw >= this.retryMove.atMs) {
          const {
            direction: ww
          } = this.retryMove;
          this.retryMove = null, this.move(dw.root, ww, xw, !1)
        }
      }
      move(ww, dw, xw, sw) {
        var Kw;
        let ow = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Kw = this.tabOpenWait) || void 0 === Kw ? void 0 : Kw.wait) && dw === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const vw = this.focused;
        if (!vw || !vw.isConnected) {
          const dw = this.pickInitial(ww);
          return void(dw && this.setFocus(dw, {
            byUser: !0
          }))
        }
        const Ow = "Left" === dw || "Right" === dw,
          Ww = Ow ? (0, Ns.d)(vw) : null;
        if (Ww) return void Ww.adjust("Left" === dw ? -1 : 1);
        const Sw = ww => null !== ww.closest("[data-pad-friends-column]"),
          Cw = Sw(vw),
          Hw = zs(vw),
          bw = Ow || vw.closest(ls) ? null : (ww => {
            const dw = new Map;
            return xw => {
              const sw = xw.closest(ls);
              if (!sw) return !1;
              let Kw = dw.get(sw);
              if (void 0 === Kw) {
                const xw = zs(sw);
                Kw = Mx(ww, xw) && (xw.right <= ww.left || xw.left >= ww.right), dw.set(sw, Kw)
              }
              return Kw
            }
          })(Hw),
          mw = null !== vw.closest(rs),
          Dw = this.getEnabledCandidates(ww).filter((ww => ww !== vw && (Ow || Sw(ww) === Cw) && !(null !== bw && void 0 !== bw && bw(ww)) && (mw || !ww.closest(rs)))),
          Yw = Dw.map(zs),
          tw = (0, fw.g)(vw, "y", ww),
          Mw = (0, fw.h)(tw);
        if (!ow && !(0, fw.o)(Hw, Mw)) {
          const ww = Dw.filter(((ww, dw) => (0, fw.o)(Yw[dw], Mw)));
          if (ww.length > 0) {
            const dw = {
              x: Mw.left + Mw.width / 2,
              y: Mw.top + Mw.height / 2
            };
            return void this.setFocus(ww[yx(dw, ww.map(zs))], {
              byUser: !0
            })
          }
        }
        const nw = Ow ? ((ww, dw, xw) => {
            const sw = zs(ww),
              Kw = ww.closest(ls),
              ow = Kw ? zs(Kw) : null;
            return dw.map(((dw, vw) => {
              const Ow = xw[vw];
              if (Ow.bottom > sw.top && Ow.top < sw.bottom) return !0;
              const Ww = dw.closest(ls);
              if (Kw && ow) return Ww !== Kw && (null !== Ww || Ow.bottom <= ow.top || Ow.top >= ow.bottom);
              if (Ww) return !Mx(sw, zs(Ww));
              let Sw = ww;
              for (let xw = ww.parentElement; xw && !xw.contains(dw); xw = xw.parentElement) Sw = xw;
              const Cw = zs(Sw);
              return Ow.right > Cw.left && Ow.left < Cw.right
            }))
          })(vw, Dw, Yw) : void 0,
          Vw = Ow && !vw.closest(ls) ? (ww => ww.map((ww => !ww.closest(ys))))(Dw) : void 0,
          Iw = ((ww, dw) => {
            const xw = [];
            for (let Kw = ww; Kw; Kw = Kw.parentElement) xw.push(Kw);
            const sw = new Map;
            return xw.forEach(((ww, dw) => {
              sw.set(ww, xw.length - 1 - dw)
            })), dw.map((ww => {
              for (let dw = ww; dw; dw = dw.parentElement) {
                const ww = sw.get(dw);
                if (void 0 !== ww) return ww
              }
              return -1
            }))
          })(vw, Dw),
          Nw = Ow ? "x" : "y",
          Pw = (0, fw.g)(vw, Nw, ww);
        let yw = nx(Hw, Yw, dw, Iw, nw, Vw);
        if (yw >= 0 && Pw && !Pw.contains(Dw[yw])) {
          const ww = Dw.flatMap(((ww, dw) => Pw.contains(ww) ? [dw] : [])),
            xw = dw => dw && ww.map((ww => dw[ww])),
            sw = nx(Hw, ww.map((ww => Yw[ww])), dw, ww.map((ww => Iw[ww])), xw(nw), xw(Vw));
          yw = sw >= 0 ? ww[sw] : yw
        }
        if (yw >= 0) return void this.moveTo(vw, Dw[yw], Dw, ww, dw, ow);
        if (!sw) return;
        const Ew = "Right" === dw || "Down" === dw ? 1 : -1;
        if (Pw && (0, fw.b)(Pw, Nw, Ew)) {
          const ww = "y" === Nw ? Pw.clientHeight : Pw.clientWidth;
          (0, fw.s)(Pw, Nw, Ew * ww * .5), this.retryMove = {
            direction: dw,
            atMs: xw + 80
          }
        }
      }
      moveTo(ww, dw, xw, sw, Kw, ow) {
        const vw = this.tabStripNav.findTabContent(ww, dw, sw);
        vw && "true" !== ww.dataset.padSelected ? this.openTab(ww, vw, sw, Kw) : ow && !vw || this.setFocus(this.tabStripNav.redirect(ww, dw, xw, sw), {
          byUser: !0
        })
      }
      openTab(ww, dw, xw, sw) {
        (0, hw.d)(ww), this.focusWhenFound((() => "true" !== ww.dataset.padSelected ? null : this.tabStripNav.pickContentStart(dw, this.getEnabledCandidates(xw), xw)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: sw
        }
      }
      enterTab(ww, dw, xw, sw) {
        this.move(xw, (ww => {
          const dw = [...ww.querySelectorAll(Us)].filter((dw => dw.closest(Ts) === ww));
          if (dw.length >= 2) {
            const ww = dw[0].getBoundingClientRect(),
              xw = dw[1].getBoundingClientRect();
            return Math.abs(xw.top - ww.top) > Math.abs(xw.left - ww.left) ? "Right" : "Down"
          }
          const xw = ww.getBoundingClientRect();
          return xw.height > xw.width ? "Right" : "Down"
        })(dw), sw, !1, !0), this.focused !== ww || this.pendingFocus || this.activate(ww)
      }
      handleScroll(ww, dw) {
        const xw = (0, Dw.j)(ww.rightStick, .2);
        if (0 === xw.x && 0 === xw.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const sw = ww.dtMs / 1e3;
        for (const ow of ["x", "y"]) {
          var Kw;
          const ww = xw[ow];
          if (0 === ww) continue;
          const vw = null !== (Kw = (0, fw.g)(this.focused, ow, dw.root)) && void 0 !== Kw ? Kw : (0, fw.f)(dw.root, ow);
          if (!vw) continue;
          const Ow = Math.sign(ww) * ww * ww * 1500 * sw + this.scrollRemainder[ow],
            Ww = Math.trunc(Ow);
          this.scrollRemainder[ow] = Ow - Ww, 0 !== Ww && ((0, fw.s)(vw, ow, Ww), this.scrolledInLayer = !0)
        }
      }
    };
    var Zs = xw(12979);
    var Xs = xw(13484),
      Bs = xw(13490);
    const Ls = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      gs = {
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
          ...Ls,
          minIntervalMs: 1e3
        },
        preview: {
          ...Ls,
          minIntervalMs: 0
        }
      };
    const wK = new class {
        constructor(ww) {
          this.deps = ww, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ww => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ww))
          }
        }
        play(ww, dw) {
          const xw = gs[ww];
          if (!this.deps.isVibrationOn() || xw.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const sw = this.lastPlayedMs[ww];
          if (void 0 !== sw && dw - sw < xw.minIntervalMs) return !1;
          const Kw = this.deps.getActuator();
          if (!Kw) return !1;
          this.lastPlayedMs[ww] = dw;
          const {
            duration: ow,
            strongMagnitude: vw,
            weakMagnitude: Ow
          } = xw;
          try {
            Kw.playEffect("dual-rumble", {
              duration: ow,
              strongMagnitude: vw,
              weakMagnitude: Ow
            }).catch(this.logFailure)
          } catch (Ww) {
            this.logFailure(Ww)
          }
          return !0
        }
      }({
        getActuator: () => (ww => {
          const dw = null === ww || void 0 === ww ? void 0 : ww.vibrationActuator;
          return "function" === typeof(null === dw || void 0 === dw ? void 0 : dw.playEffect) ? dw : null
        })(vw.f.getActiveGamepad()),
        isVibrationOn: () => (0, bw.h)().vibration,
        isPadInUse: mw.k
      }),
      dK = ww => {
        wK.play(ww, performance.now())
      };
    var xK = xw(12983),
      sK = xw(6337),
      KK = xw(836),
      oK = xw(30),
      vK = xw(1263);
    class OK {
      constructor(ww) {
        this.deps = ww
      }
      check() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const dw = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!dw) return "skipped";
        const xw = ww ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === xw || this.deps.readReportedVisitId() === xw ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(xw), this.deps.report(dw, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const WK = "controllerUsageReportedVisit";
    var SK = xw(1897),
      CK = xw(2579),
      HK = xw(2038),
      bK = xw(1619);
    const mK = ww => ({
        translationKey: `controller:${ww}`
      }),
      DK = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: mK("padButtonView"),
        Menu: mK("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: mK("padButtonDpadUp"),
        Down: mK("padButtonDpadDown"),
        Left: mK("padButtonDpadLeft"),
        Right: mK("padButtonDpadRight"),
        Home: mK("padButtonHome"),
        LeftStick: mK("padButtonLeftStick"),
        RightStick: mK("padButtonRightStick")
      },
      YK = {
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
          View: mK("padButtonCreate"),
          Menu: mK("padButtonOptions")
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
      tK = (ww, dw) => {
        var xw;
        const sw = null !== (xw = YK[ww][dw]) && void 0 !== xw ? xw : DK[dw];
        return "string" === typeof sw ? sw : (0, Kw.D)(bK.f.get().getCurrentLanguageCode(), sw.translationKey)
      },
      cK = ww => {
        let {
          glyph: dw,
          family: xw,
          className: sw
        } = ww;
        const Kw = (0, mw.z)(),
          ow = null !== xw && void 0 !== xw ? xw : Kw,
          vw = (0, xK.f)(ow, dw);
        return (0, Uw.jsx)("span", {
          className: Tw()("ControllerGlyph", sw),
          role: "img",
          "aria-label": tK(ow, dw),
          style: {
            "--pad-glyph-mask": `url(${vw})`,
            "--pad-glyph-aspect": (0, xK.c)(ow, dw)
          }
        })
      };
    var MK = xw(2797);
    const nK = ww => {
      let {
        action: dw
      } = ww;
      const {
        t: xw
      } = (0, Kw.I)();
      switch (dw.kind) {
        case "reload":
          return (0, Uw.jsx)("span", {
            children: xw("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Uw.jsx)(MK.c, {
            text: dw.description ? [{
              icon: dw.icon
            }, ` ${dw.description}`] : [{
              icon: dw.icon
            }]
          });
        case "touchButton":
          return (0, Uw.jsx)(MK.c, {
            text: dw.label
          })
      }
    };
    var VK = xw(13499);
    const IK = ww => {
      let {
        hold: dw
      } = ww;
      return (0, Uw.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${dw.holdMs}ms`
        },
        children: (0, Uw.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, dw.id)
    };
    var NK = xw(13517),
      PK = xw(13522),
      yK = xw(13525),
      EK = xw(13512);
    const fK = () => {
        const {
          gameState: ww
        } = (0, Ww.o)(["gameState"]), dw = (0, mw.x)(), [sw, Kw] = (0, Jw.useState)(!1), [ow, vw] = (0, Jw.useState)(!1);
        return (0, Jw.useEffect)((() => {
          "inGame" === ww && Kw(!0)
        }), [ww]), (0, Jw.useEffect)((() => {
          if (!sw) return;
          let ww = null,
            dw = !1;
          return Promise.all([xw.e(102), xw.e(122), xw.e(347), xw.e(348), xw.e(111), xw.e(124), xw.e(331)]).then((() => xw(44428))).then((ww => ww.startWasmPadGameplay)).then((xw => {
            dw || (ww = xw())
          })).catch((ww => {
            console.error("Pad gameplay failed to load", ww), dw || vw(!0)
          })), () => {
            var xw;
            dw = !0, null === (xw = ww) || void 0 === xw || xw()
          }
        }), [sw]), (0, Jw.useEffect)((() => {
          ow && dw && (vw(!1), SK.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ww => {
            !0 === ww && (0, CK.reloadBloxd)()
          })))
        }), [ow, dw]), (0, Uw.jsxs)(Uw.Fragment, {
          children: [(0, Uw.jsx)(JK, {}), (0, Uw.jsx)(pK, {}), (0, Uw.jsx)(TK, {})]
        })
      },
      JK = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, mw.x)(), {
          gameState: xw,
          isUiHidden: sw
        } = (0, Ww.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: ow
        } = (0, bw.o)(), vw = (0, VK.i)(), Ow = (0, VK.k)(), [Sw, Hw] = (0, Jw.useState)(yK.c);
        return (0, HK.h)(EK.q, Hw), !dw || ow || sw || "inGame" !== xw || !vw && !Sw ? null : (0, Uw.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [vw && (0, Uw.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Uw.jsx)(cK, {
              glyph: (0, Cw.g)("actionButton")
            }), (0, Uw.jsx)(nK, {
              action: vw
            }), Ow && (0, Uw.jsx)("span", {
              className: "PadActionHintMore",
              children: ww("controller:gameplayActionWheelHint")
            })]
          }), Sw && (0, Uw.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Uw.jsx)(cK, {
              glyph: (0, Cw.g)("pickBlock")
            }), (0, Uw.jsx)("span", {
              children: ww("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      pK = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, mw.x)(), {
          gameState: xw,
          isUiHidden: sw
        } = (0, Ww.o)(["gameState", "isUiHidden"]), [ow, vw] = (0, Jw.useState)(NK.d);
        return (0, HK.h)(EK.m, vw), dw && !sw && "inGame" === xw && ow ? (0, Uw.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Uw.jsx)("span", {
            children: ww("controller:gameplayDropStack")
          }), (0, Uw.jsx)(IK, {
            hold: ow
          })]
        }) : null
      },
      TK = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, mw.x)(), {
          gameState: xw,
          isUiHidden: sw
        } = (0, Ww.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: ow
        } = (0, bw.o)(), [vw, Ow] = (0, Jw.useState)(PK.b);
        return (0, HK.h)(EK.j, Ow), dw && !sw && "inGame" === xw && vw ? (0, Uw.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!ow && (0, Uw.jsx)(cK, {
            glyph: (0, Cw.g)("attack")
          }), (0, Uw.jsx)("span", {
            children: ww("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var UK = xw(13528),
      iK = xw(4993),
      aK = xw(12963);
    const AK = ww => ww && !(0, UK.b)(vx.c.get("shopInfo")),
      jK = () => {
        const ww = "inGame" === (0, Ww.o)(["gameState"]).gameState;
        return (0, iK.j)("shopInfo", (() => {
          (0, aK.g)(AK(ww))
        })), (0, Jw.useEffect)((() => {
          (0, aK.g)(AK(ww))
        }), [ww]), null
      },
      hK = () => {
        const {
          t: ww
        } = (0, Kw.I)(), {
          hideButtonHints: dw
        } = (0, bw.o)();
        (0, mw.z)();
        const xw = (0, Td.j)();
        return (0, Jw.useEffect)((() => (() => {
          const ww = Hw.e.register({
              name: "inventory",
              isActive: Ld.isActive,
              onFrame: Ld.onFrame,
              onDeactivate: Ld.onDeactivate,
              wakePressActs: Ld.wakePressActs
            }),
            dw = ww => {
              Ld.noteRealPointer(ww), Ld.shouldBlockRealPointer(ww) && ww.stopPropagation()
            };
          for (const vw of gd) window.addEventListener(vw, dw, !0);
          const xw = (0, Qw.j)((() => {
              "inventory" !== Hw.e.getActiveConsumerName() && Ld.forgetSurface()
            })),
            sw = ww => {
              const dw = ww.target;
              (0, mw.k)() && (0, rw.h)(dw) && dw.closest(md) && (0, Qw.h)() && (0, Qw.o)(dw)
            };
          document.addEventListener("focusout", sw, !0);
          const {
            invalidate: Kw,
            onScroll: ow
          } = Ld.targets;
          return document.addEventListener("scroll", ow, !0), window.addEventListener("resize", Kw), () => {
            ww(), xw();
            for (const ww of gd) window.removeEventListener(ww, dw, !0);
            document.removeEventListener("scroll", ow, !0), document.removeEventListener("focusout", sw, !0), window.removeEventListener("resize", Kw), Ld.targets.disconnect()
          }
        })()), []), (0, Uw.jsxs)(Uw.Fragment, {
          children: [(0, Uw.jsx)(jw, {
            placer: Ld.ring,
            className: "InventorySlotCursorRing"
          }), xw.showing && !dw && (0, Uw.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: kw(xw).map((dw => {
              let {
                actions: sw,
                labelKey: Kw
              } = dw;
              return (0, Uw.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [sw.map((ww => (0, Uw.jsx)(cK, {
                  glyph: (0, Cw.g)(ww)
                }, ww))), (0, Uw.jsx)("span", {
                  children: ww(`controller:${Kw}`)
                }), "inventoryDrop" === Kw && xw.dropStackHold && (0, Uw.jsx)(IK, {
                  hold: xw.dropStackHold
                })]
              }, Kw)
            }))
          })]
        })
      },
      qK = [{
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
      uK = ww => Array.from(ww).map((ww => ({
        type: "char",
        char: ww,
        width: 1
      }))),
      rK = function(ww) {
        return {
          type: "command",
          command: ww,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      lK = [rK("page", 2), rK("otherPage"), rK("caretLeft"), rK("space", 3), rK("caretRight"), rK("close", 1.5), rK("submit", 1.5)],
      kK = [rK("page", 2), rK("otherPage"), rK("caretLeft"), rK("space", 2), rK("caretRight"), rK("newline"), rK("close", 1.5), rK("submit", 1.5)],
      QK = [
        [...uK("1234567890"), rK("backspace")], uK("qwertyuiop/"), uK("asdfghjkl'?"), [rK("shift", 2), ...uK("zxcvbnm,.")]
      ],
      RK = [
        [...uK("1234567890"), rK("backspace")], uK("!@#$%^&*()/"), uK('-_=+[]{};:"'), uK("~`|\\<>'\u20ac\xa3,.")
      ],
      zK = {
        letters: QK,
        accents: [
          [...uK("1234567890"), rK("backspace")], uK("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), uK("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [rK("shift", 2), ...uK("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: RK
      },
      eK = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      GK = (ww, dw) => "letters" === ww ? dw ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ww ? "symbols" : "accents"
      },
      FK = function(ww, dw) {
        const xw = ((ww, dw) => [...zK[ww], dw ? kK : lK])(ww, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === dw) return xw;
        const sw = Math.min(2, ZK(xw[0]) / dw);
        return [Array.from({
          length: dw
        }, ((ww, dw) => ({
          type: "phrase",
          phraseIndex: dw,
          width: sw
        }))), ...xw]
      },
      ZK = ww => ww.reduce(((ww, dw) => ww + dw.width), 0),
      XK = ww => Math.max(...ww.map(ZK)),
      BK = (ww, dw) => {
        const xw = ww[dw.row];
        let sw = (XK(ww) - ZK(xw)) / 2;
        for (let Kw = 0; Kw < dw.col; Kw++) sw += xw[Kw].width;
        return sw + xw[dw.col].width / 2
      },
      LK = (ww, dw, xw) => {
        let sw = 0,
          Kw = 1 / 0;
        for (let ow = 0; ow < ww[dw].length; ow++) {
          const vw = Math.abs(BK(ww, {
            row: dw,
            col: ow
          }) - xw);
          vw < Kw - 1e-9 && (sw = ow, Kw = vw)
        }
        return sw
      },
      gK = (ww, dw) => {
        const xw = Math.max(0, Math.min(ww.length - 1, dw.row));
        return {
          row: xw,
          col: Math.max(0, Math.min(ww[xw].length - 1, dw.col))
        }
      },
      wo = (ww, dw, xw) => "once" === ww && dw - xw <= 400 ? "caps" : "off" === ww ? "once" : "off",
      xo = (ww, dw) => "once" === ww && (ww => ww.toLowerCase() !== ww.toUpperCase())(dw) ? "off" : ww,
      so = (ww, dw, xw) => {
        if ("symbols" === dw || "off" === xw) return ww;
        const sw = ww.toUpperCase();
        return 1 === sw.length ? sw : ww
      };
    var Ko = xw(13401),
      oo = xw(13536);
    const vo = {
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
      Oo = ["pO", "nameTag"],
      Wo = ww => {
        const dw = ww.target instanceof HTMLTextAreaElement && !Oo.includes(ww.kind);
        return FK(ww.page, "chat" === ww.kind ? oo.g.length : 0, dw)
      },
      So = ww => {
        const dw = ww.getBoundingClientRect(),
          xw = window.innerHeight,
          sw = dw.top + dw.height / 2 < xw / 2 ? "bottom" : "top",
          Kw = "bottom" === sw ? xw - dw.bottom - 6 : dw.top - 6;
        return {
          placement: sw,
          maxHeightPx: Math.min(.46 * xw, Math.max(.3 * xw, Kw))
        }
      },
      Co = ww => {
        (0, Jx.j)(ww) ? (0, Jx.e)().close(): (Fs.noteChosenStop(ww), ww.blur())
      };
    class Ho {
      constructor(ww) {
        this.host = ww, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ww, dw) {
        this.phraseTexts = ww, this.phrasesFill = dw
      }
      pressKey(ww) {
        const dw = this.host.getState(),
          xw = Wo(dw),
          sw = xw[ww.row][ww.col];
        this.host.setState({
          ...dw,
          focus: ww,
          preferredX: BK(xw, ww)
        }), "char" === sw.type ? this.typeChar(sw.char) : "command" === sw.type ? this.runCommand(sw.command) : this.sendPhrase(sw.phraseIndex)
      }
      runCommand(ww) {
        const dw = this.host.getState();
        switch (ww) {
          case "backspace":
            (0, rw.b)(dw.target);
            break;
          case "space":
            (0, rw.e)(dw.target, " ");
            break;
          case "newline":
            (0, rw.e)(dw.target, "\n");
            break;
          case "caretLeft":
            (0, rw.l)(dw.target, -1);
            break;
          case "caretRight":
            (0, rw.l)(dw.target, 1);
            break;
          case "shift": {
            const ww = performance.now();
            this.host.setState({
              ...dw,
              shift: wo(dw.shift, ww, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ww;
            break
          }
          case "page":
          case "otherPage": {
            const xw = GK(dw.page, dw.accentsFirst)[ww];
            this.host.setState({
              ...dw,
              page: xw,
              focus: gK(Wo({
                ...dw,
                page: xw
              }), dw.focus)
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
            (0, Jx.j)(dw.target) && (0, Jx.e)().selectNextChannel()
        }
      }
      submit() {
        var ww, dw;
        const {
          target: xw
        } = this.host.getState();
        this.host.hide(), (0, Jx.j)(xw) ? (0, Jx.e)().submit() : (Fs.noteChosenStop(xw), null === (ww = (dw = (0, Jx.g)(xw)).submit) || void 0 === ww || ww.call(dw), document.activeElement === xw && xw.blur())
      }
      close() {
        const {
          target: ww
        } = this.host.getState();
        this.host.hide(), Co(ww)
      }
      typeChar(ww) {
        const {
          target: dw,
          page: xw,
          shift: sw
        } = this.host.getState();
        (0, rw.e)(dw, so(ww, xw, sw)), this.host.setState({
          ...this.host.getState(),
          shift: xo(sw, ww)
        })
      }
      sendPhrase(ww) {
        if (this.phrasesFill) {
          const {
            target: dw
          } = this.host.getState(), xw = this.phraseTexts[ww];
          xw && (dw.setSelectionRange(0, dw.value.length), (0, rw.e)(dw, xw))
        } else oo.j.claim(performance.now()) && (this.host.hide(), (0, Jx.e)().sendLine(this.phraseTexts[ww]))
      }
    }
    var bo = xw(13425);
    const mo = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Do = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Yo {
      constructor(ww, dw) {
        this.host = ww, this.editor = dw, this.lastDirection = null, this.navRepeat = new Dw.c((0, Yw.c)(mo)), this.commandRepeats = new Map(qK.filter((ww => {
          let {
            repeats: dw
          } = ww;
          return dw
        })).map((ww => {
          let {
            command: dw
          } = ww;
          return [dw, (0, Yw.c)(Do)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ww of this.commandRepeats.values()) ww.reset()
      }
      onVisibleFrame(ww) {
        const dw = performance.now();
        for (const {
            command: Kw,
            action: ow
          }
          of qK) {
          const xw = (0, Cw.g)(ow),
            sw = this.commandRepeats.get(Kw);
          if ((sw ? sw.update(ww.isHeld(xw), dw) : ww.wasPressed(xw)) && (this.editor.runCommand(Kw), !this.host.getState().visible)) return
        }
        if (ww.wasPressed((0, Cw.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const xw = this.readNavDirection(ww);
        this.lastDirection = xw;
        const sw = this.navRepeat.update(xw, dw);
        sw && this.navigate(sw)
      }
      onHiddenFrame(ww, dw) {
        var xw;
        if (ww.wasPressed((0, Cw.g)("keyboardClose"))) return void Co(dw);
        const sw = (0, Cw.g)("keyboardType");
        if (ww.wasPressed(sw)) return Hw.e.consumeButton(sw), void this.host.open(dw);
        const Kw = this.readNavDirection(ww),
          ow = null !== Kw && Kw !== this.lastDirection;
        if (this.lastDirection = Kw, !ow || (0, Jx.j)(dw)) return;
        const vw = (null === (xw = (0, ss.f)()) || void 0 === xw ? void 0 : xw.root.contains(dw)) || null !== dw.closest(".EntireInventoryWrapper");
        Co(dw), vw && Hw.e.handOffHeldInput()
      }
      navigate(ww) {
        const dw = this.host.getState();
        if ("Up" === ww && 0 === dw.focus.row && "chat" === dw.kind) return (0, Jx.e)().stepHistory(), void this.host.setState({
          ...dw
        });
        const xw = ((ww, dw, xw, sw) => {
          if ("Left" === xw || "Right" === xw) {
            const sw = ww[dw.row].length,
              Kw = (dw.col + ("Right" === xw ? 1 : -1) + sw) % sw,
              ow = {
                row: dw.row,
                col: Kw
              };
            return {
              pos: ow,
              preferredX: BK(ww, ow)
            }
          }
          const Kw = (dw.row + ("Down" === xw ? 1 : -1) + ww.length) % ww.length;
          return {
            pos: {
              row: Kw,
              col: LK(ww, Kw, sw)
            },
            preferredX: sw
          }
        })(Wo(dw), dw.focus, ww, dw.preferredX);
        this.host.setState({
          ...dw,
          focus: xw.pos,
          preferredX: xw.preferredX
        })
      }
      readNavDirection(ww) {
        for (const dw of Dw.z)
          if (ww.isHeld(dw)) return dw;
        return (0, Dw.nb)((0, Dw.j)(ww.leftStick, (0, bw.h)().moveDeadzone))
      }
    }
    const to = ["Up", "Down", "Left", "Right"],
      co = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Mo = new class {
      constructor() {
        this.state = vo, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Ho(this), this.padInput = new Yo(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ww) {
        const dw = ww.visible !== this.state.visible;
        this.state = ww;
        for (const xw of this.listeners) xw();
        dw && Sw.m.Mb(bo.d, ww.visible)
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      install() {
        const ww = Hw.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, rw.h)(document.activeElement),
            onFrame: ww => {
              this.onFrame(ww)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ww => to.includes(ww) || !this.state.visible && ww === (0, Cw.g)("keyboardType")
          }),
          dw = ww => {
            const dw = ww.target;
            (0, rw.h)(dw) && (dw === this.pendingChatInput || (0, mw.k)() ? this.open(dw) : this.state.visible && dw !== this.state.target && (this.ownedField = null, this.hide()))
          },
          xw = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          sw = ww => {
            ww.isTrusted && this.state.visible && (ww => !ww.repeat && !co.has(ww.key) && !(0, Ko.e)(ww.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ww.key))(ww) && this.hide()
          },
          Kw = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...So(this.state.target)
            })
          };
        document.addEventListener("focusin", dw, !0), document.addEventListener("focusout", xw, !0), window.addEventListener("keydown", sw, !0), window.addEventListener("resize", Kw);
        const ow = Sw.m.subscribe(EK.d, (() => {
            this.openChat()
          })),
          vw = Sw.m.subscribe(bo.g, (ww => {
            this.openForField(ww)
          }));
        return () => {
          ww(), document.removeEventListener("focusin", dw, !0), document.removeEventListener("focusout", xw, !0), window.removeEventListener("keydown", sw, !0), window.removeEventListener("resize", Kw), Sw.m.unsubscribe(ow), Sw.m.unsubscribe(vw), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ww = (0, Jx.e)();
        ww ? document.activeElement !== ww.input ? (this.clearPendingChat(), this.pendingChatInput = ww.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ww.open()) : this.open(ww.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ww) {
        (0, rw.h)(ww) ? (document.activeElement !== ww && ww.focus(), document.activeElement === ww && this.open(ww)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ww)
      }
      open(ww) {
        var dw;
        if (this.clearPendingChat(), this.ownedField = ww, this.state.visible && this.state.target === ww) return;
        this.restoreInputMode(), (0, rw.n)(ww), this.savedInputMode = ww.getAttribute("inputmode"), ww.setAttribute("inputmode", "none");
        const xw = {
          ...vo,
          visible: !0,
          target: ww,
          kind: (0, Jx.j)(ww) ? "chat" : null !== (dw = (0, Jx.g)(ww).kind) && void 0 !== dw ? dw : null,
          accentsFirst: (sw = bK.f.get().getCurrentLanguageCode(), eK.has(sw)),
          ...So(ww)
        };
        var sw;
        const Kw = Wo(xw),
          ow = ((ww, dw) => {
            for (let xw = 0; xw < ww.length; xw++) {
              const sw = ww[xw].findIndex((ww => "char" === ww.type && ww.char === dw));
              if (-1 !== sw) return {
                row: xw,
                col: sw
              }
            }
            return null
          })(Kw, "q");
        this.padInput.reset(), this.setState({
          ...xw,
          focus: ow,
          preferredX: BK(Kw, ow)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(vo))
      }
      onFrame(ww) {
        if (this.releaseLostField()) return;
        const dw = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ww) : (0, rw.h)(dw) && this.padInput.onHiddenFrame(ww, dw)
      }
      releaseLostField() {
        const ww = this.ownedField;
        return !(null === ww || ww.isConnected && document.activeElement === ww) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ww
        } = this.state;
        ww && (null === this.savedInputMode ? ww.removeAttribute("inputmode") : ww.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var no = xw(13539),
      Vo = xw(3911),
      Io = xw(1649);
    const No = new Map(qK.map((ww => {
        let {
          command: dw,
          action: xw
        } = ww;
        return [dw, xw]
      }))),
      Po = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      yo = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        pO: "controller:keyboardTargetBookTitle"
      },
      Eo = ww => {
        const dw = (() => {
          const [, ww] = (0, Jw.useReducer)((ww => ww + 1), 0);
          return ww
        })();
        (0, Jw.useEffect)((() => {
          if (!ww) return;
          const xw = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Kw of xw) ww.addEventListener(Kw, dw);
          document.addEventListener("selectionchange", dw);
          const sw = new MutationObserver(dw);
          return sw.observe(ww, {
            attributeFilter: ["placeholder"]
          }), () => {
            sw.disconnect();
            for (const sw of xw) ww.removeEventListener(sw, dw);
            document.removeEventListener("selectionchange", dw)
          }
        }), [ww, dw])
      },
      fo = ww => {
        ww.preventDefault()
      },
      Jo = ww => {
        "mouse" !== ww.pointerType && ww.preventDefault()
      },
      po = () => {
        var ww;
        const {
          t: dw
        } = (0, Kw.I)(), xw = (() => {
          const [ww, dw] = (0, Jw.useState)(Mo.getState());
          return (0, Jw.useEffect)((() => Mo.subscribe((() => {
            dw(Mo.getState())
          }))), []), ww
        })(), sw = (0, mw.x)(), ow = (0, Jw.useRef)(null);
        (0, bw.o)(), (0, mw.z)(), (0, Jw.useEffect)((() => {
          const ww = Mo.install(),
            dw = null;
          return () => {
            ww(), null === dw || void 0 === dw || dw()
          }
        }), []);
        const vw = (0, no.k)(),
          Ow = xw.visible && "chat" === xw.kind ? xw.target : null;
        Eo(Ow);
        const Ww = null !== (ww = null === Ow || void 0 === Ow ? void 0 : Ow.value) && void 0 !== ww ? ww : "",
          Sw = (0, oo.e)(Ww, Ww.startsWith("/") ? (0, Vo.e)() : [], oo.g.length),
          Hw = Ww.startsWith("/"),
          Dw = Hw ? oo.g.map(((ww, dw) => {
            var xw;
            return null !== (xw = Sw[dw]) && void 0 !== xw ? xw : ""
          })) : vw;
        if ((0, Jw.useEffect)((() => {
            Mo.editor.setPhraseRow(Dw, Hw)
          })), (0, Jw.useEffect)((() => {
            const ww = ow.current;
            if (ww) return ww.addEventListener("touchstart", fo, {
              passive: !1
            }), () => {
              ww.removeEventListener("touchstart", fo)
            }
          }), [xw.visible]), !xw.visible) return null;
        const Yw = Wo(xw),
          tw = XK(Yw),
          Mw = ww => "char" === ww.type ? so(ww.char, xw.page, xw.shift) : "phrase" === ww.type ? Dw[ww.phraseIndex] : (ww => {
            switch (ww) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === xw.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Po[GK(xw.page, xw.accentsFirst)[ww]];
              case "space":
                return dw("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return dw("chat" === xw.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ww.command),
          nw = ww => {
            Mo.editor.pressKey(ww)
          };
        return (0, Uw.jsxs)(Io.e, {
          level: 3,
          ref: ow,
          className: Tw()(Jx.p, "top" === xw.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: xw.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Yw.length,
            "--pad-keyboard-height": `${xw.maxHeightPx}px`
          },
          onPointerDown: Jo,
          onMouseDown: fo,
          children: [(0, Uw.jsx)(To, {
            target: xw.target,
            label: xw.kind ? dw(yo[xw.kind]) : xw.target.placeholder || dw("controller:keyboardTargetText")
          }), (0, Uw.jsx)("div", {
            className: "PadKeyboardRows",
            children: Yw.map(((ww, dw) => (0, Uw.jsx)("div", {
              className: Tw()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ww[0].type
              }),
              children: ww.map(((ww, Kw) => {
                const ow = sw && xw.focus.row === dw && xw.focus.col === Kw,
                  vw = "command" === ww.type ? No.get(ww.command) : void 0;
                return (0, Uw.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ww.width / tw * 100 + "%"
                  },
                  children: (0, Uw.jsxs)(Io.e, {
                    level: 2,
                    className: Tw()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: ow,
                      PadKeyboardKeyCommand: "command" === ww.type,
                      PadKeyboardKeyPhrase: "phrase" === ww.type,
                      PadKeyboardKeyActive: "command" === ww.type && "shift" === ww.command && "off" !== xw.shift,
                      PadKeyboardKeySubmit: "command" === ww.type && "submit" === ww.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      nw({
                        row: dw,
                        col: Kw
                      })
                    },
                    onTouchEnd: ww => {
                      var xw, sw;
                      ww.preventDefault(), xw = ww.changedTouches[0], sw = ww.currentTarget.getBoundingClientRect(), xw && xw.clientX >= sw.left && xw.clientX <= sw.right && xw.clientY >= sw.top && xw.clientY <= sw.bottom && nw({
                        row: dw,
                        col: Kw
                      })
                    },
                    children: [(0, Uw.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Mw(ww)
                    }), sw && vw && (0, Uw.jsx)(cK, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Cw.g)(vw)
                    })]
                  })
                }, Kw)
              }))
            }, dw)))
          })]
        })
      },
      To = ww => {
        let {
          target: dw,
          label: xw
        } = ww;
        Eo(dw);
        const sw = (0, Jw.useRef)(null),
          Kw = (0, Jw.useRef)(null),
          ow = dw instanceof HTMLTextAreaElement;
        (0, Jw.useLayoutEffect)((() => {
          const ww = sw.current,
            dw = Kw.current;
          ow ? ww.scrollTop = dw.offsetTop - ww.clientHeight / 2 : ww.scrollLeft = dw.offsetLeft - ww.clientWidth / 2
        }));
        const {
          value: vw,
          start: Ow,
          end: Ww
        } = (0, rw.p)(dw), Sw = "password" === dw.type ? "\u2022".repeat(vw.length) : vw;
        return (0, Uw.jsxs)(Io.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, Uw.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: xw
          }), (0, Uw.jsxs)("div", {
            ref: sw,
            className: Tw()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: ow
            }),
            children: [(0, Uw.jsx)("span", {
              children: Sw.slice(0, Ow)
            }), (0, Uw.jsx)("span", {
              ref: Kw,
              className: "PadKeyboardCaret"
            }), Ow !== Ww && (0, Uw.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Sw.slice(Ow, Ww)
            }), (0, Uw.jsx)("span", {
              children: Sw.slice(Ww)
            }), 0 === Sw.length && dw.placeholder && dw.placeholder !== xw && (0, Uw.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: dw.placeholder
            })]
          })]
        })
      };
    var Uo = xw(1963),
      io = xw(7009);
    const ao = function() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return dw.map(Cw.g)
      },
      Ao = (ww, dw) => {
        const xw = zx(ww);
        return xw ? [{
          glyphs: [xw],
          labelKey: dw
        }] : []
      },
      jo = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      ho = "--pad-hint-bar-clearance",
      qo = "[data-pad-hint-bar-avoid]",
      uo = ww => {
        const dw = [];
        for (const xw of ww)(0, Rw.l)(xw) && dw.push(xw.getBoundingClientRect());
        return dw
      },
      ro = ww => {
        if (!ww) return null;
        const dw = (0, ss.f)(),
          xw = dw ? uo(((ww, dw) => {
            const xw = ww.closest(qo);
            return xw ? [xw] : ("popup" === dw ? document : ww).querySelectorAll(qo)
          })(dw.root, dw.layer.kind)) : [],
          sw = !dw || dw.root.hasAttribute("data-pad-shows-hud");
        if (((0, io.i)(null === dw || void 0 === dw ? void 0 : dw.layer.kind, (0, io.k)()) || sw) && xw.push(...uo(document.querySelectorAll(jo.join(",")))), 0 === xw.length) return null;
        const {
          width: Kw,
          height: ow
        } = ww.getBoundingClientRect(), vw = window.innerHeight - 8, Ow = (0, io.r)(vw, {
          width: Kw,
          height: ow
        }, window.innerWidth / 2, xw, 8);
        return Ow === vw ? null : Math.round(window.innerHeight - Ow)
      },
      ko = ww => {
        const dw = document.documentElement.style,
          xw = ww ? `${Math.round(window.innerHeight-ww.getBoundingClientRect().top)}px` : "";
        dw.getPropertyValue(ho) !== xw && (xw ? dw.setProperty(ho, xw) : dw.removeProperty(ho))
      },
      Qo = () => {
        const {
          t: ww
        } = (0, Kw.I)(), {
          hideButtonHints: dw
        } = (0, bw.o)(), xw = (0, mw.x)(), [sw, ow] = (0, Jw.useState)(!1), [vw, Sw] = (0, Jw.useState)([]), [Yw, tw] = (0, Jw.useState)(null), Mw = (0, Jw.useRef)(null), nw = (0, Jw.useRef)(null);
        (0, HK.h)(bo.d, (ww => {
          ow(ww)
        })), (0, HK.h)(io.o, (() => {
          var ww;
          null === (ww = nw.current) || void 0 === ww || ww.call(nw)
        }));
        const Vw = xw && !dw && !sw;
        return (0, Jw.useEffect)((() => {
          if (!Vw) return;
          let ww = null;
          const dw = () => {
            const dw = (() => {
                var ww;
                const dw = Hw.e.getActiveConsumerName(),
                  xw = (0, io.h)();
                if (xw) {
                  const ww = (0, Cw.g)(xw),
                    dw = "emoteWheel" === xw && "wheel" === (0, bw.h)().emoteButton || !(0, Dw.L)(Hw.e.getLastFrame().values, ww) ? {
                      glyphs: ao("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ww],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Cw.y)(ww)],
                    labelKey: "controller:wheelChoose"
                  }, dw, {
                    glyphs: ao("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const sw = (0, ss.f)();
                if (!sw || "focus" !== dw && "cursor" !== dw) return (0, io.d)(Cw.g);
                const Kw = [],
                  ow = {
                    glyphs: ao("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  vw = (0, hw.z)(sw.root),
                  Ow = vw ? !(0, Rw.p)(vw) : Boolean(sw.layer.close),
                  Sw = !vw && sw.layer.closeLabelKey ? sw.layer.closeLabelKey : ow.labelKey,
                  mw = Ow ? [{
                    ...ow,
                    labelKey: Sw
                  }] : [],
                  Yw = Ux(sw.layer.kind) ? [{
                    glyphs: ao("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === dw) return Kw.push({
                  glyphs: ao("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Kw.push({
                  glyphs: ao("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Kw.push(...mw), Kw.push(...Yw), Kw.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), cs() && Kw.push({
                  glyphs: ao("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Kw;
                const tw = Fs.getFocused();
                tw && (0, Ns.d)(tw) ? Kw.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : tw && (0, hw.I)(tw) ? Kw.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== tw && void 0 !== tw && tw.matches("[data-pad-no-action]") || Kw.push({
                  glyphs: ao("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Mw = tw ? null === (ww = bx(tw)) || void 0 === ww ? void 0 : ww.dataset.padSecondary : void 0;
                Mw && Kw.push({
                  glyphs: ao("menuSecondary"),
                  labelKey: Mw
                }), Kw.push(...null !== tw && void 0 !== tw && tw.closest("[data-pad-friends-column]") ? [ow] : mw), Kw.push(...Yw);
                const nw = "home" === sw.layer.kind;
                if (Zx(sw.root) || !hx(sw.root) && !Xx(sw) ? nw && Kw.push({
                    glyphs: ao("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : Kw.push({
                    glyphs: ao("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), nw && (Kw.push(...Ao("inventory", "controller:menusFriends")), Mw || Kw.push({
                    glyphs: ao("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), Kw.push(...Ao("pause", "general:menu")), Kw.push(...Ao("leaderboard", "controller:menusNotifications"))), "inGame" === Ww.c.get("gameState") && "popup" !== sw.layer.kind && (0, sx.s)()) {
                  const ww = (0, ox.u)(Kx.f.stack()) && Fx();
                  Kw.push(...Ao("leaderboard", ww ? "controller:menusLobby" : "controller:menusClose"))
                }
                return Kw.push({
                  glyphs: ao("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Kw
              })(),
              xw = ro(Mw.current),
              sw = ((ww, dw) => `${ww.map((ww=>`${ww.glyphs.join("+")}:${ww.labelKey}`)).join("|")}@${dw}`)(dw, xw);
            sw !== ww && (ww = sw, (0, Ow.unstable_batchedUpdates)((() => {
              Sw(dw), tw(xw)
            }))), ko(Mw.current)
          };
          dw(), nw.current = dw;
          const xw = requestAnimationFrame(dw),
            sw = setInterval(dw, 150);
          return () => {
            nw.current = null, cancelAnimationFrame(xw), clearInterval(sw), ko(null)
          }
        }), [Vw]), (0, Jw.useLayoutEffect)((() => {
          if (!Vw) return;
          if (0 === vw.length) return void ko(null);
          const ww = ro(Mw.current);
          ww === Yw ? ko(Mw.current) : tw(ww)
        }), [Vw, vw, Yw]), Vw && 0 !== vw.length ? (0, Uw.jsx)("div", {
          ref: Mw,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Yw ? void 0 : {
            bottom: Yw
          },
          "aria-hidden": !0,
          children: vw.map((dw => (0, Uw.jsxs)("div", {
            className: "PadButtonHint",
            children: [dw.glyphs.map((ww => (0, Uw.jsx)(cK, {
              glyph: ww,
              className: "PadButtonHintGlyph"
            }, ww))), (0, Uw.jsx)("span", {
              children: ww(dw.labelKey)
            })]
          }, dw.labelKey)))
        }) : null
      };
    var Ro = xw(7539);
    const zo = [Rw.d, "label", "[data-pad-slider]"].join(","),
      eo = "data-pad-cursor-probe",
      Go = ww => {
        var dw;
        const xw = (ww => {
          const dw = [];
          for (let sw = ww; sw && sw !== document.body && sw !== document.documentElement && (dw.push(sw), !(dw.length > 8)); sw = sw.parentElement);
          const xw = document.documentElement.classList.contains(mw.r) ? dw[dw.length - 1] : void 0;
          null === xw || void 0 === xw || xw.setAttribute(eo, "");
          try {
            return dw.map((ww => ({
              element: ww,
              cursor: getComputedStyle(ww).cursor
            })))
          } finally {
            null === xw || void 0 === xw || xw.removeAttribute(eo)
          }
        })(ww);
        if ("pointer" !== (null === (dw = xw[0]) || void 0 === dw ? void 0 : dw.cursor)) return null;
        let sw = 0;
        for (; sw + 1 < xw.length && "pointer" === xw[sw + 1].cursor;) sw++;
        return xw[sw].element
      },
      Fo = (ww, dw, xw, sw) => {
        const Kw = sw.root.contains(ww) ? sw.root : null;
        for (let ow = ww; ow && ow !== document.body && ow !== document.documentElement; ow = ow.parentElement) {
          if (ow instanceof HTMLElement && (0, fw.l)(ow, dw) && (0, fw.b)(ow, dw, xw)) return ow;
          if (ow === Kw) break
        }
        return "home" === sw.layer.kind || "gamePage" === sw.layer.kind ? ((ww, dw) => {
          const xw = document.scrollingElement;
          return xw instanceof HTMLElement && ![document.documentElement, document.body].some((dw => {
            const xw = getComputedStyle(dw),
              sw = "y" === ww ? xw.overflowY : xw.overflowX;
            return "hidden" === sw || "clip" === sw
          })) && (0, fw.b)(xw, ww, dw) ? xw : null
        })(dw, xw) : null
      };
    const Zo = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Yw.c)(Dw.r), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ww = Hw.e.register({
              name: "cursor",
              isActive: () => "cursor" === Ms(),
              onFrame: ww => {
                this.onFrame(ww)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ww => (0, Hw.g)(ww) || ww === (0, Cw.g)("menuConfirm") && (0, hw.L)((0, mw.b)())
            }),
            dw = (0, ss.g)((ww => {
              const dw = ww.getRoot();
              dw && this.layerPoints.delete(dw), dw === this.layerRoot && (this.layerRoot = null)
            })),
            xw = Sw.m.subscribe("appManagerUpdated|activeInputDevice", (ww => {
              "gamepad" !== ww && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ww(), dw(), Sw.m.unsubscribe(xw), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, mw.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Mb()
        }
        activate(ww) {
          this.active = !0, this.hidden = !1;
          const dw = Ds();
          !dw || dw.root && dw.root !== ww.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ww), this.jumpTo(dw.point))
        }
        jumpTo(ww) {
          this.state = {
            x: ww.x,
            y: ww.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Mb())
        }
        onFrame(ww) {
          const dw = (0, ss.f)();
          if (!dw) return;
          if (this.active || this.activate(dw), this.followPage(dw)) return;
          this.followLayer(dw);
          const xw = ww.wokeDevice ? (0, mw.b)() : null;
          if (xw && this.jumpTo(xw), !(0, mw.k)()) return void this.hide();
          const sw = (0, Cw.g)("menuToggleCursor");
          if (ww.wasPressed(sw)) return Hw.e.consumeButton(sw), void ms(this.getHandoff(null));
          if (this.handBackToFocus(ww)) return;
          const Kw = (0, Cw.g)("menuConfirm"),
            ow = (0, Cw.g)("menuSecondary");
          if (ww.wasPressed((0, Cw.g)("menuBack"))) return (0, hw.j)(dw.root) || (0, hw.f)(dw.root) || (0, ss.c)(), void this.Mb();
          if (gx(null, ww, dw)) return ww.wasReleased(Kw) && this.press && (this.updateHit(!1), this.updateConfirm(ww, Kw)), void this.Mb();
          if (document.pointerLockElement) return void this.hide();
          const vw = ns() ? {
              x: 0,
              y: 0
            } : (ww => {
              const dw = (ww, dw) => (ww ? 1 : 0) - (dw ? 1 : 0);
              return {
                x: dw(ww.isHeld("Right"), ww.isHeld("Left")),
                y: dw(ww.isHeld("Down"), ww.isHeld("Up"))
              }
            })(ww),
            Ow = (0, bw.h)().moveDeadzone,
            Ww = ((ww, dw) => {
              const xw = (0, Dw.j)(ww, Iw(dw));
              return Math.hypot(xw.x, xw.y)
            })(ww.leftStick, Ow) > 0 || 0 !== vw.x || 0 !== vw.y;
          if (this.hidden) {
            const dw = ww.wasPressed(Kw),
              xw = ww.wasPressed(ow);
            if (!Ww && !yw(ww.rightStick) && !dw && !xw && !ww.wokeDevice) return void this.Mb();
            if (this.hidden = !1, this.updateHit(!1), dw || xw) return dw && (this.press = {
              kind: "ignored"
            }, ww.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Mb()
          }
          this.movePendingPageStart(Ww);
          const Sw = this.getPoint();
          this.state = Pw(this.state, {
            stick: ww.leftStick,
            moveDeadzone: Ow,
            dpad: vw,
            dtMs: ww.dtMs,
            cursorSpeedPercent: (0, bw.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Yw = this.state.x !== Sw.x || this.state.y !== Sw.y,
            tw = [Kw, ow].some((dw => ww.wasPressed(dw) || ww.wasReleased(dw)));
          (Yw || tw || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Yw), this.updateConfirm(ww, Kw), this.updateSecondary(ww, ow), this.updateScroll(ww, dw), this.Mb()
        }
        followPage(ww) {
          const dw = "home" === ww.layer.kind || "gamePage" === ww.layer.kind,
            xw = this.page;
          if (this.page = dw ? {
              key: (0, ss.l)(ww.layer),
              root: ww.root
            } : null, !this.page || !xw || xw.root !== ww.root || xw.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ww), "hybrid" === bs()) return Ss = null, Os = null, Cs.lock(), !0;
          const {
            key: sw
          } = this.page;
          return this.pendingPageStart = {
            root: ww.root,
            key: sw,
            returning: Fs.notePageEnteredByCursor(sw),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ww) {
          const dw = this.pendingPageStart;
          if (!dw) return;
          if (ww || dw.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const xw = dw.returning ? Fs.recallStop(dw.root, dw.key) : null;
          if (!xw && dw.returning && performance.now() - dw.enteredAtMs < 1e3) return;
          const sw = null !== xw && void 0 !== xw ? xw : Fs.pickInitial(dw.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: dw.enteredAtMs
          });
          sw && (this.pendingPageStart = null, this.jumpTo((0, hw.D)(sw)))
        }
        setLayer(ww) {
          this.layerRoot = ww.root, this.layerOrder = ww.order
        }
        followLayer(ww) {
          var dw;
          if (ww.root === this.layerRoot) return;
          null !== (dw = this.layerRoot) && void 0 !== dw && dw.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const xw = this.layerPoints.get(ww.root),
            sw = xw && ww.order <= this.layerOrder ? xw : Fs.getLayerStartPoint(ww.root);
          this.setLayer(ww), this.jumpTo(sw)
        }
        getHandoff(ww) {
          var dw;
          return {
            point: this.getPoint(),
            element: null !== (dw = this.interactive) && void 0 !== dw ? dw : this.findDraggedSliderNearby(),
            direction: ww
          }
        }
        findDraggedSliderNearby() {
          const ww = this.draggedSlider;
          if (null === ww || void 0 === ww || !ww.isConnected) return null;
          const dw = ww.getBoundingClientRect(),
            {
              y: xw
            } = this.getPoint();
          return xw >= dw.top - 40 && xw <= dw.bottom + 40 ? ww : null
        }
        handBackToFocus(ww) {
          if (!ns()) return !1;
          const dw = Dw.z.find((dw => ww.wasPressed(dw)));
          return !!dw && (xw = this.getHandoff(dw), Ss = os(xw), Os = null, Cs.lock(), Hw.e.handOffHeldInput(), !0);
          var xw
        }
        getAssistContext() {
          const ww = this.interactive;
          if (null === ww || void 0 === ww || !ww.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const dw = ww.getBoundingClientRect();
          if (dw.width > .4 * window.innerWidth || dw.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const xw = (0, bw.h)().cursorMagnetism && !(0, Ro.d)(ww) && !ww.closest("[data-pad-slider]"),
            sw = this.magnet && this.magnet !== ww && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : dw;
          return {
            overInteractive: !0,
            magnetTarget: xw ? {
              x: sw.left + sw.width / 2,
              y: sw.top + sw.height / 2
            } : null
          }
        }
        updateHit(ww) {
          this.lastHitTestMs = performance.now();
          const dw = this.getPoint(),
            xw = document.elementFromPoint(dw.x, dw.y),
            sw = xw && !(0, Mw.p)(xw) && (ww => {
              var dw;
              const xw = (0, ss.f)();
              return !(xw && !xw.root.contains(ww) && !ww.closest(".tooltip-container")) || !(null !== (dw = document.getElementById("root")) && void 0 !== dw && dw.contains(ww))
            })(xw) ? xw : null;
          if (sw !== this.hit) return (0, hw.q)(this.hit, sw, dw), this.hit = sw, void this.setInteractive(sw ? (ww => {
            const dw = ww.closest(zo);
            if (dw) {
              var xw, sw;
              const ww = null !== (xw = null === (sw = dw.parentElement) || void 0 === sw ? void 0 : sw.closest("[data-pad-focusable]")) && void 0 !== xw ? xw : dw;
              return (0, Rw.p)(ww) ? {
                element: null,
                magnet: null
              } : {
                element: ww,
                magnet: dw
              }
            }
            const Kw = Go(ww);
            return {
              element: Kw,
              magnet: Kw
            }
          })(sw) : {
            element: null,
            magnet: null
          });
          ww && sw && (0, hw.q)(sw, sw, dw)
        }
        setInteractive(ww) {
          let {
            element: dw,
            magnet: xw
          } = ww;
          this.interactive = dw, this.magnet = xw
        }
        clearHover() {
          this.hit && (0, hw.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ww = this.hit;
          if (!ww || (0, hw.I)(ww)) return {
            kind: "ignored"
          };
          const dw = (0, Ns.d)(ww),
            xw = ww.closest("[data-pad-slider]");
          return dw && xw ? {
            kind: "slider",
            slider: xw,
            adjuster: dw
          } : ((0, hw.t)(ww, this.getPoint()), {
            kind: "pointer",
            target: ww
          })
        }
        applySliderFraction(ww) {
          var dw;
          const xw = ww.slider.getBoundingClientRect(),
            sw = xw.height > xw.width,
            Kw = null === (dw = ww.slider.querySelector("[data-pad-slider-handle]")) || void 0 === dw ? void 0 : dw.getBoundingClientRect(),
            ow = Kw ? sw ? Kw.height : Kw.width : 0,
            vw = (sw ? xw.height : xw.width) - ow;
          if (vw <= 0) return;
          const Ow = sw ? xw.bottom - ow / 2 - this.state.y : this.state.x - xw.left - ow / 2;
          ww.adjuster.setFraction(Math.max(0, Math.min(1, Ow / vw)))
        }
        updateConfirm(ww, dw) {
          ww.wasPressed(dw) && (this.press = ww.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const xw = this.press;
          if (!xw) return;
          if (ww.isHeld(dw)) return "slider" === xw.kind && this.applySliderFraction(xw), void this.updateRepeat();
          this.press = null;
          const sw = this.repeated;
          if (this.endRepeat(), !ww.wasReleased(dw)) return void this.endPressWithoutClick(xw);
          const Kw = this.getPoint(),
            ow = this.hit;
          if ("slider" === xw.kind && xw.adjuster.endDrag(), "pointer" === xw.kind) {
            const ww = null !== ow && void 0 !== ow ? ow : xw.target.isConnected ? xw.target : null;
            ww && (0, hw.v)(ww, Kw);
            const dw = ow && xw.target.isConnected && !sw ? ((ww, dw) => {
              for (let xw = ww; xw; xw = xw.parentElement)
                if (xw.contains(dw)) return xw;
              return null
            })(xw.target, ow) : null;
            dw && (Fs.noteCursorActivation(dw), (0, Mw.e)(dw, new MouseEvent("click", (0, hw.R)(Kw, 0, 0))), (0, hw.i)(dw), (0, hw.Q)(dw) && (0, hw.M)(dw))
          }
        }
        beginRepeat() {
          var ww, dw, xw;
          const sw = null !== (ww = null === (dw = this.hit) || void 0 === dw ? void 0 : dw.closest("[data-pad-repeat]")) && void 0 !== ww ? ww : null;
          this.repeatStop = sw, this.repeatKey = null !== (xw = null === sw || void 0 === sw ? void 0 : sw.getAttribute("data-pad-repeat")) && void 0 !== xw ? xw : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ww = this.repeatStop;
          if (!ww) return;
          const dw = this.hit;
          ww.isConnected && !(0, Rw.p)(ww) && ww.getAttribute("data-pad-repeat") === this.repeatKey && dw && ww.contains(dw) ? ww.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Fs.noteCursorActivation(ww), (0, dx.i)((() => {
            (0, Mw.e)(ww, new MouseEvent("click", (0, hw.R)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ww) {
          "slider" === ww.kind && ww.adjuster.endDrag(), "pointer" === ww.kind && ww.target.isConnected && (0, hw.v)(ww.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ww, dw) {
          ww.wasPressed(dw) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ww.isHeld(dw) && (this.secondaryArmed = !1, ww.wasReleased(dw) && this.hit && (0, hw.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ww, dw) {
          const xw = Ew(ww.rightStick, ww.dtMs);
          if (0 === xw.x && 0 === xw.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + xw.x,
            y: this.scrollRemainder.y + xw.y
          };
          const sw = Math.trunc(this.scrollRemainder.x),
            Kw = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - sw,
            y: this.scrollRemainder.y - Kw
          };
          const ow = this.hit;
          if (!ow) return;
          let vw = !1;
          if (0 !== Kw) {
            const ww = Fo(ow, "y", Kw > 0 ? 1 : -1, dw);
            ww && (ww.scrollBy({
              top: Kw,
              behavior: "instant"
            }), vw = !0)
          }
          if (0 !== sw) {
            const ww = Fo(ow, "x", sw > 0 ? 1 : -1, dw);
            ww && (ww.scrollBy({
              left: sw,
              behavior: "instant"
            }), vw = !0)
          }
          vw && (this.lastHitTestMs = -1 / 0)
        }
        Mb() {
          uw.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Xo = () => {
        const ww = (0, Jw.useMemo)((() => new Aw), []),
          dw = (0, mw.x)();
        return (0, Jw.useEffect)((() => {
          if (!dw) return;
          let xw = 0,
            sw = {
              of: null,
              atMs: 0,
              list: []
            };
          const Kw = document.getElementsByClassName(Vs),
            ow = ww => {
              for (const dw of [...Kw]) dw !== ww && dw.classList.remove(Vs)
            },
            vw = () => {
              var dw;
              xw = requestAnimationFrame(vw);
              const Kw = (() => {
                const ww = Fs.getFocused();
                if (Fs.isActive() && null !== ww && void 0 !== ww && ww.isConnected) return ww;
                const dw = Zo.getHighlighted();
                return null !== dw && void 0 !== dw && dw.isConnected ? dw : null
              })();
              ow(Kw), Kw && !Kw.classList.contains(Vs) && Kw.classList.add(Vs);
              const Ow = null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.closest("[data-pad-reticle-box]")) && void 0 !== dw ? dw : Kw;
              ww.show(Ow ? ((ww, dw) => {
                let xw = ww.left,
                  sw = ww.top,
                  Kw = ww.right,
                  ow = ww.bottom;
                for (const vw of dw) {
                  if (!vw) continue;
                  const ww = (0, fw.h)(vw);
                  xw = Math.max(xw, ww.left), sw = Math.max(sw, ww.top), Kw = Math.min(Kw, ww.right), ow = Math.min(ow, ww.bottom)
                }
                return Kw <= xw || ow <= sw ? null : {
                  left: xw,
                  top: sw,
                  width: Kw - xw,
                  height: ow - sw
                }
              })(Ow.getBoundingClientRect(), (ww => {
                const dw = performance.now();
                return (sw.of !== ww || dw - sw.atMs > 500) && (sw = {
                  of: ww,
                  atMs: dw,
                  list: [(0, fw.g)(ww, "y"), (0, fw.g)(ww, "x")]
                }), sw.list
              })(Ow)) : null)
            };
          return xw = requestAnimationFrame(vw), () => {
            cancelAnimationFrame(xw), ow(null), ww.hide()
          }
        }), [dw, ww]), (0, Uw.jsx)(jw, {
          placer: ww,
          className: "PadFocusRing"
        })
      },
      Bo = (ww, dw) => {
        ww.style.transform = `translate3d(${dw.x}px, ${dw.y}px, 0)`, ww.classList.toggle("Visible", dw.visible), ww.classList.toggle("Pressed", dw.pressed)
      },
      Lo = () => {
        const ww = (0, Jw.useRef)(null);
        return (0, Jw.useEffect)((() => {
          const dw = uw.subscribe((dw => {
            ww.current && Bo(ww.current, dw)
          }));
          return ww.current && Bo(ww.current, uw.get()), dw
        }), []), (0, Uw.jsx)("div", {
          ref: ww,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Uw.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      go = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      wv = "PadOverThirdParty",
      dv = new Set(go.map((ww => ww.id))),
      xv = () => {
        const ww = go.map((ww => {
            let {
              id: dw,
              find: xw,
              startSelectors: sw
            } = ww;
            return (0, ss.h)({
              id: dw,
              kind: "popup",
              getRoot: () => {
                const ww = xw(),
                  dw = ww ? ((ww, dw) => {
                    var xw;
                    for (const sw of dw) {
                      const dw = ww.querySelector(sw);
                      if (dw) return dw
                    }
                    return null !== (xw = [...ww.querySelectorAll("button")].find((ww => !ww.matches(".fc-cta-consent")))) && void 0 !== xw ? xw : null
                  })(ww, sw) : null;
                if (ww && dw && !dw.hasAttribute("data-pad-default-focus")) {
                  for (const dw of ww.querySelectorAll("[data-pad-default-focus]")) dw.removeAttribute("data-pad-default-focus");
                  for (const dw of ww.querySelectorAll("[data-pad-hint-bar-avoid]")) dw.removeAttribute("data-pad-hint-bar-avoid");
                  dw.setAttribute("data-pad-default-focus", ""), ((ww, dw) => {
                    let xw = ww;
                    for (let sw = ww.parentElement; sw && dw.contains(sw) && !(sw.getBoundingClientRect().height >= window.innerHeight / 2); sw = sw.parentElement) xw = sw;
                    return xw
                  })(dw, ww).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ww
              },
              close: null,
              memoryKey: null
            })
          })),
          dw = document.documentElement,
          xw = vw.f.onFrame((() => {
            const ww = (0, mw.k)() ? (0, ss.f)() : null,
              xw = !!ww && (sw = ww.layer, dv.has(sw.id));
            var sw;
            dw.classList.contains(wv) !== xw && dw.classList.toggle(wv, xw)
          }));
        return () => {
          for (const dw of ww) dw();
          xw(), dw.classList.remove(wv)
        }
      };
    var sv = xw(2044);
    const Kv = "PadLargePointer",
      ov = () => {
        (0, Jw.useEffect)((() => {
          const ww = (0, Mw.m)(document.body),
            dw = Fs.install(),
            xw = Zo.install(),
            sw = xv();
          return () => {
            ww(), dw(), xw(), sw()
          }
        }), []);
        const {
          largePointer: ww
        } = (0, bw.o)(), dw = (0, Uo.w)() && ww;
        return (0, Jw.useEffect)((() => {
          if (dw) return document.documentElement.classList.add(Kv), () => {
            document.documentElement.classList.remove(Kv)
          }
        }), [dw]), (0, Ow.createPortal)((0, Uw.jsxs)(Uw.Fragment, {
          children: [(0, Uw.jsx)(Qo, {}), (0, Uw.jsx)(Xo, {}), (0, Uw.jsx)(Lo, {})]
        }), (0, sv.d)())
      };
    var vv = xw(13545),
      Ov = xw(13580),
      Wv = xw(13558);
    xw(13618);
    const Sv = (ww, dw) => {
        const [xw, sw] = (0, Jw.useState)(!1), [Kw, ow] = (0, Jw.useState)(null), vw = (0, Jw.useRef)(null), Ow = (0, Jw.useCallback)((ww => {
          vw.current = ww, ow(ww)
        }), []), Ww = (0, Jw.useCallback)((() => {
          sw(!1), Ow(null)
        }), [Ow]), Cw = (0, Jw.useCallback)((() => {
          sw(!0)
        }), []), Hw = (0, Jw.useCallback)(((ww, dw) => {
          Ow((0, Wv.F)(ww, dw, vw.current))
        }), [Ow]);
        return (0, Jw.useLayoutEffect)((() => (dw(xw), (0, io.w)(ww, xw), Sw.m.Mb(io.o), () => {
          dw(!1), (0, io.w)(ww, !1), Sw.m.Mb(io.o)
        })), [xw, ww, dw]), (0, HK.h)("appManagerUpdated|activeInputDevice", (ww => {
          "gamepad" !== ww && Ww()
        })), (0, HK.h)("appManagerUpdated|gameState", (ww => {
          "inGame" !== ww && Ww()
        })), (0, HK.h)("appManagerUpdated|menuStack", (() => {
          (0, sx.q)() && Ww()
        })), {
          open: xw,
          picked: Kw,
          pickedRef: vw,
          show: Cw,
          aim: Hw,
          close: Ww
        }
      },
      Cv = ww => {
        let {
          className: dw,
          slotCount: xw,
          picked: sw,
          slotLabel: Kw,
          renderSlot: ow,
          centre: vw,
          maskedSlot: Ow
        } = ww;
        const Ww = Array.from({
          length: xw
        }, ((ww, dw) => dw));
        return (0, Uw.jsx)("div", {
          className: Tw()("EmoteWheelOverlay PadRadialWheel", dw),
          children: (0, Uw.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * Wv.r + "rem",
              height: 2 * Wv.r + "rem"
            },
            children: [(0, Uw.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${Wv.l} ${Wv.l}`,
              children: [Ww.map((ww => (0, Uw.jsx)("path", {
                d: (0, Wv.v)(ww, xw, Wv.f, Wv.h, Wv.i),
                className: Tw()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ww === sw
                }),
                "aria-label": Kw(ww),
                "data-replay-mask-text": (null === Ow || void 0 === Ow ? void 0 : Ow(ww)) || void 0
              }, ww))), (0, Uw.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: Wv.f,
                cy: Wv.f,
                r: Wv.i
              }), (0, Uw.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: Wv.f,
                cy: Wv.f,
                r: Wv.h
              }), null !== sw && (0, Uw.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, Wv.v)(sw, xw, Wv.f, Wv.h, Wv.i)
              })]
            }), Ww.map((ww => {
              const dw = (0, Wv.y)(ww, xw);
              return (0, Uw.jsx)("div", {
                className: Tw()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ww === sw
                }),
                style: {
                  left: `calc(50% + ${Wv.c*Math.cos(dw)}rem)`,
                  top: `calc(50% + ${Wv.c*Math.sin(dw)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === Ow || void 0 === Ow ? void 0 : Ow(ww)) || void 0,
                children: ow(ww)
              }, ww)
            })), (0, Uw.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: vw
            })]
          })
        })
      },
      Hv = oo.g.length,
      bv = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = Sv("chat", Tx.r), xw = (0, no.k)(), sw = (0, no.g)(), ow = ww => void 0 !== sw[oo.g[ww]];
        return (0, HK.h)(Tx.p, (() => {
          dw.open || (0, vv.f)() || (0, Ov.t)() || "inGame" !== Ww.c.get("gameState") || (0, sx.q)() || !(0, Jx.e)() || dw.show()
        })), (0, HK.h)(Tx.h, (ww => {
          dw.open && dw.aim(ww, Hv)
        })), (0, HK.h)(Tx.n, (() => {
          var ww;
          if (!dw.open) return;
          const sw = dw.pickedRef.current;
          null !== sw ? oo.j.claim(performance.now()) && (dw.close(), null === (ww = (0, Jx.e)()) || void 0 === ww || ww.sendLine(xw[sw])) : dw.close()
        })), (0, HK.h)(Tx.j, dw.close), dw.open ? (0, Uw.jsx)(Cv, {
          className: "QuickChatWheel",
          slotCount: Hv,
          picked: dw.picked,
          slotLabel: ww => xw[ww],
          renderSlot: ww => xw[ww],
          maskedSlot: ow,
          centre: null === dw.picked ? ww("controller:quickChatPick") : (0, Uw.jsx)("span", {
            "data-replay-mask-text": ow(dw.picked) || void 0,
            children: xw[dw.picked]
          })
        }) : null
      },
      mv = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = Sv("actionButton", Ov.u), [xw, sw] = (0, Jw.useState)([]);
        if ((0, HK.h)(Ov.m, (ww => {
            dw.open || (0, vv.f)() || (0, Tx.e)() || "inGame" !== Ww.c.get("gameState") || (0, sx.q)() || (sw(ww), dw.show())
          })), (0, HK.h)(Ov.d, (ww => {
            dw.open && dw.aim(ww, xw.length)
          })), (0, HK.h)(Ov.i, (() => {
            if (!dw.open) return;
            const ww = dw.pickedRef.current;
            dw.close(), null !== ww && Sw.m.Mb(Ov.p, xw[ww])
          })), (0, HK.h)(Ov.g, dw.close), !dw.open) return null;
        const ow = null !== dw.picked ? xw[dw.picked] : null;
        return (0, Uw.jsx)(Cv, {
          className: "ActionWheel",
          slotCount: xw.length,
          picked: dw.picked,
          slotLabel: dw => {
            const sw = xw[dw];
            return "reload" === sw.kind ? ww("controller:gameplayReload") : "customButton" === sw.kind ? sw.description || sw.icon : "touchButton" === sw.kind && "string" === typeof sw.label ? sw.label : ""
          },
          renderSlot: ww => (0, Uw.jsx)(nK, {
            action: xw[ww]
          }),
          centre: ow ? (0, Uw.jsx)(nK, {
            action: ow
          }) : ww("controller:actionWheelPick")
        })
      };
    var Dv = xw(106);
    const Yv = () => ((0, Jw.useEffect)((() => {
        var ww, dw;
        const xw = (0, Mw.m)(document.getElementById("root")),
          sw = (0, mw.f)(),
          Kw = (() => {
            const ww = [Sw.m.subscribe(Bs.f, (() => {
                dK("blockBreak")
              })), Sw.m.subscribe("damagedByOtherPlayer", (0, Xs.h)((() => {
                dK("damage")
              }))), Sw.m.subscribe("yourAttackHit", (0, Xs.h)((ww => {
                let {
                  hitSelf: dw
                } = ww;
                dw || dK("hit")
              })))],
              dw = vw.f.onActivePadChanged((ww => {
                ww && dK("connect")
              }));
            return () => {
              for (const dw of ww) Sw.m.unsubscribe(dw);
              dw()
            }
          })(),
          ow = (() => {
            const ww = new OK({
              getVisitId: vK.h,
              peekVisitId: vK.v,
              readReportedVisitId: () => {
                const ww = oK.n.getItem(WK);
                return "string" === typeof ww ? ww : null
              },
              writeReportedVisitId: ww => {
                oK.n.setItem(WK, ww)
              },
              isPadActive: mw.k,
              getPadFamily: () => {
                var ww, dw;
                return null !== (ww = null === (dw = vw.f.getActivePad()) || void 0 === dw ? void 0 : dw.family) && void 0 !== ww ? ww : null
              },
              canReport: sK.isBloxdGa4Ready,
              getInputType: KK.d,
              report: sK.logControllerUsedToGtag
            });
            let dw = 0,
              xw = null;
            const sw = Kw => {
                null === xw && ("notReady" !== ww.check(Kw) || null !== xw || dw >= 20 || (dw++, xw = setTimeout((() => {
                  xw = null, sw(!1)
                }), 3e3)))
              },
              Kw = Sw.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                sw(!0)
              })),
              ow = (0, vK.r)((() => {
                dw = 0, sw(!0)
              }));
            return () => {
              Sw.m.unsubscribe(Kw), ow(), null !== xw && clearTimeout(xw)
            }
          })(),
          Ow = vw.f.onFrame(((ww, dw, xw) => {
            const sw = (0, mw.n)(ww, xw);
            Hw.e.dispatch(ww, dw, sw)
          }));
        let Cw = null !== (ww = null === (dw = vw.f.getActivePad()) || void 0 === dw ? void 0 : dw.family) && void 0 !== ww ? ww : null;
        const Dw = vw.f.onActivePadChanged((ww => {
            var dw, xw;
            (Hw.e.reset(), (0, mw.u)(), Sw.m.Mb(vw.d, ww), (null !== (dw = null === ww || void 0 === ww ? void 0 : ww.family) && void 0 !== dw ? dw : null) !== Cw) && (Cw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.family) && void 0 !== xw ? xw : null, Sw.m.Mb(bw.c, (0, bw.h)()));
            !ww && (0, mw.k)() && (0, mw.w)(Ww.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Yw = () => {
            "visible" !== document.visibilityState && Hw.e.clear()
          },
          tw = () => {
            Hw.e.clear()
          };
        document.addEventListener("visibilitychange", Yw), window.addEventListener("blur", tw), vw.f.start(), (0, xK.j)();
        const nw = null;
        return () => {
          xw(), sw(), Kw(), ow(), Ow(), Dw(), document.removeEventListener("visibilitychange", Yw), window.removeEventListener("blur", tw), vw.f.stop(), null === nw || void 0 === nw || nw()
        }
      }), []), (0, Uw.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Uw.jsx)(fK, {}), (0, Uw.jsx)(jK, {}), (0, Uw.jsx)(hK, {}), (0, Uw.jsx)(po, {}), (0, Uw.jsx)(ov, {}), (0, Uw.jsx)(bv, {}), (0, Uw.jsx)(mv, {})]
      })),
      tv = () => Dv.featureFlags.useControllerSupport ? (0, Uw.jsx)(Yv, {}) : null;
    var cv = xw(12952),
      Mv = xw(13624);
    const nv = new Set(xK.i),
      Vv = ww => `${Mv.h}${(0,bw.j)()}/${ww}`,
      Iv = ww => {
        if (!(0, Mv.e)(ww)) return null;
        const [dw, xw] = ww.slice(Mv.h.length).split("/");
        return (0, cv.f)(dw) && nv.has(xw) ? (0, xK.f)(dw, xw) : null
      };
    var Nv = xw(13631);
    const Pv = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, mw.x)(), {
          gameState: xw,
          isUiHidden: sw
        } = (0, Ww.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: ow,
          sneakMode: vw
        } = (0, bw.o)(), [Ow, Sw] = (0, Jw.useState)(Nv.d);
        return (0, HK.h)(EK.r, Sw), dw && !sw && "inGame" === xw && Ow ? (0, Uw.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!ow && (0, Uw.jsx)(cK, {
            glyph: (0, Cw.g)("toggle" === vw ? "sneak" : "sneakToggle")
          }), (0, Uw.jsx)("span", {
            children: ww("controller:gameplaySneaking")
          })]
        }) : null
      },
      yv = 12,
      Ev = ww => {
        let {
          trigger: dw,
          className: xw,
          children: sw
        } = ww;
        const Kw = (0, Jw.useRef)(null);
        return (0, Jw.useEffect)((() => {
          let ww = 0;
          const xw = (0, fw.g)(dw, "y"),
            sw = () => {
              ww = requestAnimationFrame(sw);
              const ow = Kw.current;
              if (!ow || null === dw || void 0 === dw || !dw.isConnected) return;
              const {
                left: vw,
                top: Ow
              } = function(ww, dw, xw) {
                let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const ow = ww.left + ww.width / 2,
                  vw = Math.max(yv, xw.width - yv - dw.width),
                  Ow = Math.min(Math.max(ow - dw.width / 2, yv), vw),
                  Ww = xw.height - sw;
                let Sw = 0,
                  Cw = Ww;
                if (Kw) {
                  const ww = Math.max(0, Kw.top),
                    sw = Math.min(Ww, Kw.bottom);
                  sw - ww >= Math.max(xw.height / 2, dw.height + 24) && (Sw = ww, Cw = sw)
                }
                const Hw = ww.top + ww.height / 2 < (Sw + Cw) / 2 ? Cw - yv - dw.height : Sw + yv;
                return {
                  left: Ow,
                  top: Math.max(yv, Hw)
                }
              }(dw.getBoundingClientRect(), {
                width: ow.offsetWidth,
                height: ow.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(ho)) || 0, null !== xw && void 0 !== xw && xw.isConnected ? xw.getBoundingClientRect() : null);
              ow.style.transform = `translate3d(${Math.round(vw)}px, ${Math.round(Ow)}px, 0)`, ow.style.visibility = "visible"
            };
          return sw(), () => {
            cancelAnimationFrame(ww)
          }
        }), [dw]), (0, Uw.jsx)("div", {
          ref: Kw,
          className: xw,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: sw
        })
      };
    var fv = xw(1943),
      Jv = xw(13638),
      pv = xw(2053),
      Tv = xw(5041),
      Uv = xw(13642),
      iv = xw(13647);
    const av = {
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
      Av = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, mw.x)(), xw = (0, Jv.b)(), sw = (0, iK.l)("_tasks"), ow = (0, iK.l)("_availableLeaderboards");
        if (!dw) return null;
        const vw = (ww => {
          let {
            hasShop: dw,
            hasTasksOrLeaderboards: xw,
            canInvite: sw
          } = ww;
          const Kw = [];
          return dw && Kw.push("shop"), xw && Kw.push("tasks"), sw && Kw.push("invite"), Kw.push("leave"), Kw
        })({
          hasShop: xw,
          hasTasksOrLeaderboards: !(!sw && !ow),
          canInvite: (0, Tv.b)()
        });
        return (0, Uw.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: vw.map((dw => {
            const {
              icon: xw,
              labelKey: sw
            } = av[dw], Kw = "leave" === dw ? pv.P : pv.f;
            return (0, Uw.jsx)(Kw, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ww => {
                  switch (ww) {
                    case "shop":
                      return Sw.m.Mb(iv.n), void Kx.f.openPage(xx.r.SHOP);
                    case "tasks":
                      return void Kx.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Tv.f)();
                    case "leave":
                      (0, Uv.d)()
                  }
                })(dw)
              },
              children: (0, Uw.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Uw.jsx)(fv.b, {
                  name: xw
                }), (0, Uw.jsx)("span", {
                  children: ww(sw)
                })]
              })
            }, dw)
          }))
        })
      };
    var jv = xw(2805);
    const hv = Dw.y,
      qv = ["forward", "backward", "left", "right", "sprint"],
      uv = ww => ww.ctrlKey || ww.altKey || "Alt" === ww.key || "ArrowUp" === ww.key || "ArrowDown" === ww.key || "Tab" === ww.code || "/" === ww.key || "Slash" === ww.code;
    class rv {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Dw.X).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ww) {
        this.armed = ww
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || dw ? !ww.repeat && this.swallowedKeys.delete(ww.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ww.code),
          continues: !1
        } : "Escape" === ww.key || ww.repeat && !this.swallowedKeys.has(ww.code) ? {
          swallow: !1,
          continues: !1
        } : xw ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ww.code), {
          swallow: !0,
          continues: (0, mw.j)(ww)
        })
      }
      onKeyUp(ww) {
        return this.swallowedKeys.delete(ww.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kw = (0, Dw.n)(ww.values, this.previousHeld),
          ow = null === xw ? -1 : (0, Dw.k)(xw),
          vw = ow >= 0 && Kw[ow] && !this.previousHeld[ow],
          Ow = Kw.some(((ww, dw) => ww && !this.previousHeld[dw] && dw !== ow)),
          Ww = Math.hypot(ww.leftStick.x, ww.leftStick.y) >= hv,
          Sw = Math.hypot(ww.rightStick.x, ww.rightStick.y) >= hv,
          Cw = Ww && !this.leftStickWasPressed || Sw && !this.rightStickWasPressed;
        this.previousHeld = Kw, this.leftStickWasPressed = Ww, this.rightStickWasPressed = Sw;
        let Hw = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, Hw = !0);
        const bw = !dw && vw && !sw,
          mw = !bw && this.armed && !dw && (Ow || Cw);
        return (bw || mw) && (this.consumeNextFrame = !0, this.consumeAfterContinue = mw, Hw = !0), {
          continues: mw,
          back: bw,
          consumeHeld: Hw
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const lv = new Set([...jv.i, ...jv.D]),
      kv = ww => ((ww, dw, xw) => {
        const sw = Object.keys(dw).filter((sw => !xw.has(sw) && dw[sw].includes(ww)));
        return sw.length > 0 && sw.every((ww => qv.includes(ww)))
      })(ww, jv.v, lv),
      Qv = (ww, dw, xw) => {
        const sw = new rv,
          Kw = ww => {
            if (!ww.isTrusted) return;
            const {
              swallow: xw,
              continues: Kw
            } = sw.onKeyDown(ww, !(0, mw.C)(ww) || (0, Zs.i)() || (0, sx.q)(), kv(ww.code));
            xw && (ww.stopImmediatePropagation(), uv(ww) && ww.preventDefault()), Kw && ((0, mw.w)("keyboardMouse"), dw())
          },
          ow = ww => {
            ww.isTrusted && sw.onKeyUp(ww) && (ww.stopImmediatePropagation(), uv(ww) && ww.preventDefault())
          },
          Ow = () => {
            sw.forgetKeys()
          };
        window.addEventListener("keydown", Kw, !0), window.addEventListener("keyup", ow, !0), window.addEventListener("blur", Ow);
        const Ww = vw.f.onFrame((ww => {
            const Kw = Hw.e.getActiveConsumerName(),
              ow = xw(),
              vw = ow ? (0, Cw.g)("menuBack") : null,
              Ow = null !== Kw && "gameplay" !== Kw,
              {
                continues: Ww,
                back: Sw,
                consumeHeld: Dw
              } = sw.onPadFrame(ww, Ow, vw, (0, mw.l)(ww));
            if (Dw) {
              const ww = (0, bw.h)().swapSticks ? "right" : "left";
              Hw.e.consumeAllHeld(sw.consumeLeavesMoveStick() ? ww : null)
            }
            Sw ? null === ow || void 0 === ow || ow() : Ww && dw()
          })),
          Sw = (0, Zs.k)(`pressToContinue:${ww}`, (() => sw.blocksGameplay()));
        return {
          setArmed: ww => {
            sw.setArmed(ww)
          },
          dispose: () => {
            window.removeEventListener("keydown", Kw, !0), window.removeEventListener("keyup", ow, !0), window.removeEventListener("blur", Ow), Ww(), Sw()
          }
        }
      };
    var Rv = xw(11044),
      zv = xw(7016),
      ev = xw(5981),
      Gv = xw(12959);
    const Fv = ww => {
        let {
          text: dw
        } = ww;
        return (0, Uw.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: dw
        })
      },
      Zv = ww => {
        let {
          label: dw,
          hint: xw,
          options: sw,
          value: ow,
          onChange: vw
        } = ww;
        const {
          t: Ow
        } = (0, Kw.I)();
        return (0, Uw.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Uw.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Uw.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Uw.jsx)("div", {
                className: "SliderText",
                children: dw
              }), xw && (0, Uw.jsx)("div", {
                className: "ControllerSettingsHint",
                children: xw
              })]
            }), (0, Uw.jsx)(ev.c, {
              options: sw.map((ww => ({
                label: "label" in ww ? ww.label : Ow(ww.labelKey),
                value: ww.value
              }))),
              value: ow,
              onChange: ww => {
                vw(ww.value)
              }
            })]
          })
        })
      },
      Xv = ww => {
        let {
          settingKey: dw,
          label: xw,
          range: sw,
          format: Kw
        } = ww;
        const ow = (0, bw.o)();
        return (0, Uw.jsx)(Rv.j, {
          name: xw,
          min: sw.min,
          max: sw.max,
          step: sw.step,
          padStep: sw.step,
          initValue: ow[dw],
          format: Kw,
          onChange: ww => {
            (0, bw.m)({
              [dw]: (0, Gv.x)(ww, sw)
            })
          }
        })
      };
    var Bv = xw(13650),
      Lv = xw(13657);
    const gv = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      wO = ww => ww instanceof DOMException && ("SecurityError" === ww.name || "NotAllowedError" === ww.name),
      dO = ww => {
        const [dw] = [...ww.controllers].sort(((ww, dw) => Lv.o[ww] - Lv.o[dw]));
        return Lv.m[dw]
      },
      xO = ww => {
        (0, Bv.c)().allowPhoneMotion().catch((dw => {
          ww && wO(dw) ? ww() : console.warn("Could not enable the motion sensor", dw)
        }))
      },
      sO = ww => {
        let {
          status: dw
        } = ww;
        const {
          t: xw
        } = (0, Kw.I)(), [sw, ow] = (0, Jw.useState)(null), vw = `${dw.controllers.join(",")}|${dw.phoneMotion}`;
        (0, Jw.useEffect)((() => {
          ow(null)
        }), [vw]);
        const Ow = () => {
          (0, Bv.c)().connectController().then((ww => {
            ow(ww > 0 ? "openFailed" : null)
          })).catch((ww => {
            wO(ww) ? ow("needsClick") : console.warn("Could not connect motion controller", ww)
          }))
        };
        if (dw.hidSupported) {
          let ww = xw("controller:settingsGyroConnectHint");
          return "needsClick" === sw ? ww = xw("controller:settingsGyroConnectNeedsClick") : "openFailed" === sw ? ww = xw("controller:settingsGyroOpenFailed") : dw.controllers.length > 0 && (ww = xw("controller:settingsGyroConnected", {
            name: dO(dw)
          })), (0, Uw.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Uw.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Uw.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ww
              }), (0, Uw.jsx)(pv.f, {
                onClick: Ow,
                children: xw("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === dw.phoneMotion) return (0, Uw.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Uw.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === sw && (0, Uw.jsx)("div", {
              className: "ControllerSettingsHint",
              children: xw("controller:settingsGyroAllowNeedsTap")
            }), (0, Uw.jsx)(pv.f, {
              onClick: () => {
                xO((() => {
                  ow("needsTap")
                }))
              },
              children: xw("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Ww = "denied" === (Sw = dw.phoneMotion) && (0, Dv.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : gv[Sw];
        var Sw;
        return Ww ? (0, Uw.jsx)("div", {
          className: "ControllerSettingsHint",
          children: xw(Ww)
        }) : null
      },
      KO = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, bw.o)(), xw = (0, Bv.f)(), sw = (0, mw.z)(), ow = !xw.hidSupported && xw.phoneSupported && !xw.padConnected, vw = (xw.hidSupported || xw.phoneSupported) && !ow, Ow = (0, Cw.g)("pause");
        return (0, Uw.jsxs)(Uw.Fragment, {
          children: [(0, Uw.jsx)(Fv, {
            text: ww("controller:settingsGyro")
          }), ow && (0, Uw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsGyroPhoneNeedsController")
          }), !vw && !ow && (0, Uw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww(xw.hidBlocked || xw.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), vw && (0, Uw.jsx)(Rv.d, {
            label: ww(xw.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: dw.gyroAiming,
            onClick: ww => {
              var dw, xw;
              (0, bw.m)({
                gyroAiming: ww
              });
              const sw = null === (dw = null === (xw = navigator.userActivation) || void 0 === xw ? void 0 : xw.isActive) || void 0 === dw || dw;
              if (!ww || !sw) return;
              const Kw = (0, Bv.c)(),
                ow = Kw.getStatus();
              ow.hidSupported ? Kw.connectControllerIfNoneGranted().catch((ww => {
                console.warn("Motion controller picker unavailable", ww)
              })) : "needsPermission" === ow.phoneMotion && xO()
            },
            circleInfoText: ww(xw.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), vw && xw.hidSupported && (0, Uw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsGyroSteamHint")
          }), vw && dw.gyroAiming && (0, Uw.jsxs)(Uw.Fragment, {
            children: [(0, Uw.jsx)(sO, {
              status: xw
            }), (0, Uw.jsx)(Xv, {
              settingKey: "gyroSensitivity",
              label: ww("controller:settingsGyroSensitivity"),
              range: Gv.U,
              format: Gv.M
            }), (0, Uw.jsx)(Zv, {
              label: ww("controller:settingsGyroActivation"),
              hint: "aiming" === dw.gyroActivation && (0, Uw.jsx)(zv.b, {
                text: ww("controller:settingsGyroAimingHint", {
                  button: zv.f
                }),
                glyph: (0, Cw.g)("use")
              }),
              options: Gv.R,
              value: dw.gyroActivation,
              onChange: ww => {
                (0, bw.m)({
                  gyroActivation: ww
                })
              }
            }), "button" === dw.gyroActivation && (0, Uw.jsx)(Zv, {
              label: ww("controller:settingsGyroButton"),
              hint: ww("controller:settingsGyroButtonHint"),
              options: Gv.v.filter((ww => ww !== Ow || ww === dw.gyroButton)).map((ww => ({
                label: tK(sw, ww),
                value: ww
              }))),
              value: dw.gyroButton,
              onChange: ww => {
                (0, bw.m)({
                  gyroButton: ww
                })
              }
            })]
          })]
        })
      };
    var oO = xw(2337);
    const vO = () => {
      const {
        t: ww
      } = (0, Kw.I)(), dw = (0, bw.o)(), xw = (0, mw.z)();
      return (0, Uw.jsxs)(Uw.Fragment, {
        children: [(0, Uw.jsx)(Fv, {
          text: ww("controller:settingsAccessibility")
        }), (0, Uw.jsx)(Rv.d, {
          label: ww("controller:settingsSwapConfirmBack"),
          checked: (0, Cw.H)(dw.swapConfirmBack, xw),
          onClick: ww => {
            (0, bw.m)({
              swapConfirmBack: ww === (0, Cw.H)(null, xw) ? null : ww
            }), oO.f.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ww("controller:settingsSwapConfirmBackInfo")
        }), (0, Uw.jsx)(Zv, {
          label: ww("controller:settingsButtonRepeat"),
          hint: ww("controller:settingsButtonRepeatHint"),
          options: Gv.s,
          value: dw.buttonRepeat,
          onChange: ww => {
            (0, bw.m)({
              buttonRepeat: ww
            })
          }
        }), (0, Uw.jsx)(Zv, {
          label: ww("controller:settingsTapHoldTime"),
          hint: ww("controller:settingsTapHoldTimeHint"),
          options: Gv.vb,
          value: dw.tapHoldTime,
          onChange: ww => {
            (0, bw.m)({
              tapHoldTime: ww
            })
          }
        }), (0, Uw.jsx)(Zv, {
          label: ww("controller:settingsEmoteButton"),
          hint: ww("wheel" === dw.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Gv.G,
          value: dw.emoteButton,
          onChange: ww => {
            (0, bw.m)({
              emoteButton: ww
            })
          }
        }), (0, Uw.jsx)(Zv, {
          label: ww("controller:settingsAttackMode"),
          hint: ww("toggle" === dw.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Gv.q,
          value: dw.attackMode,
          onChange: ww => {
            (0, bw.m)({
              attackMode: ww
            })
          }
        }), (0, Uw.jsx)(Rv.d, {
          label: ww("controller:settingsLargePointer"),
          checked: dw.largePointer,
          onClick: ww => {
            (0, bw.m)({
              largePointer: ww
            })
          },
          circleInfoText: ww("controller:settingsLargePointerInfo")
        })]
      })
    };
    var OO = xw(13660);
    const WO = new class {
        constructor(ww) {
          this.router = ww, this.current = null
        }
        claim(ww, dw) {
          const xw = this.current;
          xw && (this.current = null, xw.release(), xw.onTakenOver());
          const sw = this.router.register({
              ...ww,
              name: "capture"
            }),
            Kw = {
              release: sw,
              onTakenOver: dw
            };
          return this.current = Kw, () => {
            this.current === Kw && (this.current = null), sw()
          }
        }
      }(Hw.e),
      SO = ww => {
        (0, Jw.useEffect)((() => {
          if (!ww) return;
          const dw = ww();
          let xw = !1;
          const sw = () => {
              xw || (xw = !0, dw.onEnd())
            },
            Kw = WO.claim({
              isActive: () => !xw,
              onFrame: ww => {
                dw.onFrame(ww, sw)
              }
            }, sw),
            ow = void 0 === dw.timeoutMs ? void 0 : window.setTimeout(sw, dw.timeoutMs),
            vw = ww => {
              "Escape" === ww.key && (ww.preventDefault(), ww.stopPropagation(), sw())
            };
          return window.addEventListener("keydown", vw, !0), () => {
            xw = !0, Kw(), window.clearTimeout(ow), window.removeEventListener("keydown", vw, !0)
          }
        }), [ww])
      },
      CO = ww => {
        let {
          row: dw,
          capturing: xw,
          onCapture: sw,
          holdFillRef: ow,
          onRebind: vw,
          swapped: Ow
        } = ww;
        const {
          t: Ww
        } = (0, Kw.I)();
        if ("fixed" === dw.kind) return (0, Uw.jsx)(Io.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Uw.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Uw.jsx)("div", {
              className: "ControlName",
              children: Ww(dw.labelKey)
            }), (0, Uw.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Uw.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Uw.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Uw.jsx)(cK, {
                    glyph: "move" === dw.stick ? (0, Cw.s)() : (0, Cw.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Sw
        } = dw, Hw = (0, Cw.g)(Sw), bw = (0, Cw.k)(Sw), mw = Hw !== bw && (0, Cw.d)(Sw, bw);
        return (0, Uw.jsxs)(Io.e, {
          level: 2,
          surface: "panel",
          className: Tw()("ControlRow PadControlRow", {
            Capturing: xw
          }),
          children: [(0, Uw.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Uw.jsx)("div", {
              className: "ControlName",
              children: Ww(Gv.i[Sw])
            }), (0, Uw.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!xw && (0, Uw.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Uw.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    sw(Sw)
                  },
                  children: (0, Uw.jsx)(cK, {
                    glyph: Hw
                  })
                }), mw && (0, Uw.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Ww("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    vw(Sw, bw)
                  },
                  children: (0, Uw.jsx)(fv.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), xw && (0, Uw.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Uw.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Uw.jsx)("span", {
                    children: Ww("controller:settingsCapturePrompt")
                  }), (0, Uw.jsx)("div", {
                    ref: ow,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Uw.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    sw(null)
                  },
                  children: "\xd7"
                })]
              }), xw && (0, Uw.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Uw.jsx)(zv.b, {
                  text: Ww((0, Cw.d)(Sw, (0, Cw.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: zv.f
                  }),
                  glyph: (0, Cw.g)("menuBack")
                })
              })]
            })]
          }), Ow.map((ww => (0, Uw.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Uw.jsx)(zv.b, {
              text: Ww("controller:settingsSwapNotice", {
                action: Ww(Gv.i[ww]),
                button: zv.f
              }),
              glyph: (0, Cw.g)(ww)
            })
          }, ww))), xw && (0, Uw.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Gv.w}ms`
            }
          })]
        })
      },
      HO = [],
      bO = ww => {
        let {
          layoutSetting: dw
        } = ww;
        const {
          t: xw
        } = (0, Kw.I)(), sw = (0, bw.o)();
        (0, mw.z)();
        const ow = (0, Jw.useRef)(null),
          [vw, Ow] = (0, Jw.useState)(null),
          Ww = (0, Jw.useCallback)(((ww, dw) => {
            const xw = (0, bw.h)().bindings;
            (0, Cw.D)(ww, dw);
            const sw = (0, Cw.w)(xw, ww);
            Ow(sw.length > 0 ? {
              action: ww,
              swapped: sw
            } : null)
          }), []),
          [Sw, Yw] = ((ww, dw) => {
            const [xw, sw] = (0, Jw.useState)(null), Kw = (0, Jw.useMemo)((() => xw ? () => {
              const Kw = (0, Cw.g)("menuBack"),
                ow = new Gv.d(Kw, (0, Cw.g)("menuConfirm"), (ww => (0, Cw.d)(xw, ww)));
              return {
                onFrame: (sw, vw) => {
                  var Ow;
                  const Ww = sw.frame.timestampMs,
                    Sw = ow.update({
                      ...sw,
                      isDown: ww => (0, Dw.L)(sw.frame.values, ww)
                    }, Ww);
                  null === (Ow = ww.current) || void 0 === Ow || Ow.style.setProperty("width", 100 * ow.getBindHoldProgress(Ww) + "%"), Sw && ("bind" === Sw.kind ? (Hw.e.consumeButton(Sw.button), dw(xw, Sw.button)) : Hw.e.consumeButton(Kw), vw())
                },
                onEnd: () => {
                  sw(null)
                },
                timeoutMs: Gv.w
              }
            } : null), [xw, ww, dw]);
            return SO(Kw), [xw, sw]
          })(ow, Ww),
          tw = ww => {
            ww && Ow(null), Yw(ww)
          };
        (0, Jw.useEffect)((() => {
          if (!vw) return;
          const ww = window.setTimeout((() => {
            Ow(null)
          }), Gv.tb);
          return () => {
            window.clearTimeout(ww)
          }
        }), [vw]);
        const Mw = !sw.swapSticks && 0 === Object.keys(sw.bindings).length;
        return (0, Uw.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Uw.jsx)("div", {
            className: "SliderText",
            children: xw("controller:settingsRemap")
          }), (0, Uw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: xw("controller:settingsRemapHint")
          }), (0, Uw.jsx)(pv.P, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Mw,
            onClick: () => {
              tw(null), Ow(null), (0, Cw.G)()
            },
            children: xw("controller:settingsResetAll")
          }), dw, Gv.ob.map(((ww, dw) => (0, Uw.jsx)(OO.d, {
            title: xw(ww.titleKey),
            defaultOpen: 0 === dw,
            children: ww.rows.map((ww => (0, Uw.jsx)(CO, {
              row: ww,
              capturing: "action" === ww.kind && ww.action === Sw,
              onCapture: tw,
              holdFillRef: ow,
              onRebind: Ww,
              swapped: "action" === ww.kind && (null === vw || void 0 === vw ? void 0 : vw.action) === ww.action ? vw.swapped : HO
            }, "action" === ww.kind ? ww.action : ww.labelKey)))
          }, ww.titleKey)))]
        })
      },
      mO = ww => {
        let {
          deadzone: dw,
          dotRef: xw,
          labelKey: sw
        } = ww;
        const {
          t: ow
        } = (0, Kw.I)();
        return (0, Uw.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Uw.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Uw.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * dw + "%",
                height: 100 * dw + "%"
              }
            }), (0, Uw.jsx)("div", {
              ref: xw,
              className: "ControllerTesterDot"
            })]
          }), (0, Uw.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: ow(sw)
          })]
        })
      },
      DO = (ww, dw, xw, sw) => {
        var Kw;
        ww && (ww.style.left = 50 + 50 * Math.max(-1, Math.min(1, dw.x)) + "%", ww.style.top = 50 + 50 * Math.max(-1, Math.min(1, dw.y)) + "%", null === (Kw = ww.parentElement) || void 0 === Kw || Kw.classList.toggle("Active", sw || Math.hypot(dw.x, dw.y) > xw))
      },
      YO = ww => {
        const dw = {
            deadzone: ww.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          xw = {
            deadzone: ww.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ww.swapSticks ? {
          left: xw,
          right: dw
        } : {
          left: dw,
          right: xw
        }
      },
      tO = () => {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (() => {
          const [ww, dw] = (0, Jw.useState)((() => vw.f.getActivePad()));
          return (0, HK.h)(vw.d, (() => {
            dw(vw.f.getActivePad())
          })), ww
        })(), xw = YO((0, bw.o)()), sw = (0, Jw.useRef)(null), ow = (0, Jw.useRef)(null), Ow = (0, Jw.useRef)([]), Ww = (0, Jw.useRef)(null), Sw = (0, Jw.useRef)(null), [mw, Yw] = (ww => {
          const [dw, xw] = (0, Jw.useState)(!1), sw = (0, Jw.useMemo)((() => dw ? () => {
            const dw = (0, Cw.g)("menuBack"),
              sw = new Gv.g;
            return {
              onFrame: (xw, Kw) => {
                var ow;
                const vw = sw.update({
                  pressed: xw.wasPressed(dw),
                  held: xw.isHeld(dw)
                }, xw.frame.timestampMs);
                null === (ow = ww.current) || void 0 === ow || ow.style.setProperty("width", 100 * vw + "%"), vw >= 1 && (Hw.e.consumeButton(dw), Kw())
              },
              onEnd: () => {
                xw(!1)
              }
            }
          } : null), [dw, ww]);
          return SO(sw), [dw, xw]
        })(ow);
        (0, Jw.useEffect)((() => {
          const ww = ww => {
            for (const xw of Dw.$) {
              const dw = (0, Dw.k)(xw),
                sw = Ow.current[dw];
              if (!sw) continue;
              const Kw = ww.values[dw];
              sw.classList.toggle("Pressed", Kw >= Dw.y), (0, Dw.M)(dw) && sw.style.setProperty("--trigger-fill", `${Math.round(100*Kw)}%`)
            }
            const dw = YO((0, bw.h)());
            DO(Ww.current, ww.leftStick, dw.left.deadzone, ww.values[(0, Dw.k)("LS")] >= Dw.y), DO(Sw.current, ww.rightStick, dw.right.deadzone, ww.values[(0, Dw.k)("RS")] >= Dw.y)
          };
          return dw || ww((0, Dw.v)()), vw.f.onFrame(ww)
        }), [dw]), (0, Jw.useEffect)((() => {
          dw || Yw(!1)
        }), [dw, Yw]), (0, Jw.useEffect)((() => {
          var ww;
          mw && (null === (ww = sw.current) || void 0 === ww || ww.scrollIntoView({
            block: "nearest"
          }))
        }), [mw]);
        const tw = Gv.ib.find((ww => ww.value === (null === dw || void 0 === dw ? void 0 : dw.family)));
        return (0, Uw.jsxs)("div", {
          ref: sw,
          className: Tw()("SettingBox ControllerTester", {
            Testing: mw
          }),
          children: [(0, Uw.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Uw.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [dw && (0, Uw.jsx)("div", {
                children: ww("controller:settingsTesterFamily", {
                  family: tw ? ww(tw.labelKey) : dw.family
                })
              }), dw && (0, Uw.jsx)("div", {
                className: "ControllerTesterPadId",
                children: dw.id
              }), !dw && (0, Uw.jsx)("div", {
                children: ww("controller:settingsTesterNoPad")
              })]
            }), (dw || mw) && (0, Uw.jsx)(pv.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Yw(!mw)
              },
              children: ww(mw ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), dw && !mw && (0, Uw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsTesterHint")
          }), mw && (0, Uw.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Uw.jsx)(zv.b, {
              text: ww("controller:settingsTesterTesting", {
                button: zv.f
              }),
              glyph: (0, Cw.g)("menuBack")
            }), (0, Uw.jsx)("div", {
              ref: ow,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Uw.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Uw.jsx)(mO, {
              deadzone: xw.left.deadzone,
              dotRef: Ww,
              labelKey: xw.left.labelKey
            }), (0, Uw.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Dw.$.map((ww => {
                const xw = (0, Dw.k)(ww);
                return (0, Uw.jsx)(Io.e, {
                  level: 2,
                  ref: ww => {
                    Ow.current[xw] = ww
                  },
                  className: (0, Dw.M)(xw) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Uw.jsx)(cK, {
                    glyph: ww,
                    family: null === dw || void 0 === dw ? void 0 : dw.family
                  })
                }, ww)
              }))
            }), (0, Uw.jsx)(mO, {
              deadzone: xw.right.deadzone,
              dotRef: Sw,
              labelKey: xw.right.labelKey
            })]
          })]
        })
      },
      cO = (0, Jw.memo)((function() {
        const {
          t: ww
        } = (0, Kw.I)(), dw = (0, bw.o)(), [xw, sw] = (0, Jw.useState)(!1);
        return (0, Jw.useEffect)((() => {
          if (!xw) return;
          const ww = window.setTimeout((() => {
            sw(!1)
          }), Gv.tb);
          return () => {
            window.clearTimeout(ww)
          }
        }), [xw]), (0, Uw.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Uw.jsx)(Fv, {
            text: ww("controller:settingsLook")
          }), (0, Uw.jsx)(Xv, {
            settingKey: "lookSensitivityX",
            label: ww("controller:settingsLookSensitivityX"),
            range: Gv.pb,
            format: Gv.Q
          }), (0, Uw.jsx)(Xv, {
            settingKey: "lookSensitivityY",
            label: ww("controller:settingsLookSensitivityY"),
            range: Gv.pb,
            format: Gv.Q
          }), (0, Uw.jsx)(Xv, {
            settingKey: "aimLookSensitivity",
            label: ww("controller:settingsAimLookSensitivity"),
            range: Gv.m,
            format: Gv.Q
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsLookCurve"),
            hint: ww("controller:settingsLookCurveHint"),
            options: Gv.bb,
            value: dw.lookCurve,
            onChange: ww => {
              (0, bw.m)({
                lookCurve: ww
              })
            }
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsInvertLookX"),
            checked: dw.invertLookX,
            onClick: ww => {
              (0, bw.m)({
                invertLookX: ww
              })
            }
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsInvertLookY"),
            checked: dw.invertLookY,
            onClick: ww => {
              (0, bw.m)({
                invertLookY: ww
              })
            }
          }), (0, Uw.jsx)(Xv, {
            settingKey: "lookDeadzone",
            label: ww("controller:settingsLookDeadzone"),
            range: Gv.F,
            format: Gv.J
          }), (0, Uw.jsx)(KO, {}), (0, Uw.jsx)(Fv, {
            text: ww("controller:settingsMovement")
          }), (0, Uw.jsx)(Xv, {
            settingKey: "moveDeadzone",
            label: ww("controller:settingsMoveDeadzone"),
            range: Gv.F,
            format: Gv.J
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsAutoSprint"),
            checked: dw.autoSprint,
            onClick: ww => {
              (0, bw.m)({
                autoSprint: ww
              })
            },
            circleInfoText: ww("controller:settingsAutoSprintInfo")
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsSneak"),
            options: Gv.sb,
            value: dw.sneakMode,
            onChange: ww => {
              (0, bw.m)({
                sneakMode: ww
              })
            }
          }), (0, Uw.jsx)(Fv, {
            text: ww("controller:settingsButtons")
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsPromptFamily"),
            options: Gv.ib,
            value: dw.promptFamily,
            onChange: ww => {
              (0, bw.m)({
                promptFamily: ww
              })
            }
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsHideButtonHints"),
            checked: dw.hideButtonHints,
            onClick: ww => {
              (0, bw.m)({
                hideButtonHints: ww
              })
            }
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsVibration"),
            checked: dw.vibration,
            onClick: ww => {
              (0, bw.m)({
                vibration: ww
              }), ww && dK("preview")
            }
          }), (0, Uw.jsx)(Xv, {
            settingKey: "cursorSpeed",
            label: ww("controller:settingsCursorSpeed"),
            range: Gv.B,
            format: Gv.Q
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsCursorMagnetism"),
            checked: dw.cursorMagnetism,
            onClick: ww => {
              (0, bw.m)({
                cursorMagnetism: ww
              })
            }
          }), (0, Uw.jsx)(Rv.d, {
            label: ww("controller:settingsMenuBackToCategories"),
            checked: dw.menuBackToCategories,
            onClick: ww => {
              (0, bw.m)({
                menuBackToCategories: ww
              })
            }
          }), (0, Uw.jsx)(bO, {
            layoutSetting: (0, Uw.jsxs)(Uw.Fragment, {
              children: [Cw.e.map((xw => (0, Uw.jsx)(Rv.d, {
                label: ww(Gv.Y[xw]),
                checked: (0, Cw.B)(xw, dw),
                onClick: ww => {
                  sw(!(0, Cw.I)(xw, ww))
                }
              }, xw))), xw && (0, Uw.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ww("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Uw.jsx)(vO, {}), (0, Uw.jsx)(Fv, {
            text: ww("controller:settingsAlternatives")
          }), (0, Uw.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ww("controller:settingsAlternativesHint")
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsMenuNavigation"),
            hint: ww("controller:settingsMenuNavigationHint"),
            options: Gv.fb,
            value: dw.menuNavigation,
            onChange: ww => {
              (0, bw.m)({
                menuNavigation: ww
              })
            }
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsInventoryNavigation"),
            hint: ww("controller:settingsInventoryNavigationHint"),
            options: Gv.W,
            value: dw.inventoryNavigation,
            onChange: ww => {
              (0, bw.m)({
                inventoryNavigation: ww
              })
            }
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsQuickChat"),
            hint: ww("controller:settingsQuickChatHint"),
            options: Gv.mb,
            value: dw.quickChat,
            onChange: ww => {
              (0, bw.m)({
                quickChat: ww
              })
            }
          }), (0, Uw.jsx)(Zv, {
            label: ww("controller:settingsLeaderboardButton"),
            hint: ww("controller:settingsLeaderboardButtonHint"),
            options: Gv._,
            value: dw.leaderboardButton,
            onChange: ww => {
              (0, bw.m)({
                leaderboardButton: ww
              })
            }
          }), (0, Uw.jsx)(Fv, {
            text: ww("controller:settingsTester")
          }), (0, Uw.jsx)(tO, {})]
        })
      }));
    (0, Kw.e)(sw);
    for (const NO of (0, ow.v)()) NO.connected ? vw.f.handleConnectionEvent(NO) : vw.f.handleDisconnectionEvent(NO);
    const MO = () => null !== vw.f.getActivePad(),
      nO = () => Ld.getState(),
      VO = () => Ld.isSteppingSlots(),
      IO = (ww, dw) => {
        const xw = Fs.getFocused();
        Fs.isActive() && xw && ww.contains(xw) && Fs.setFocus(dw, {
          scroll: !1
        })
      }
  },
  12911: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      h: () => Sw
    });
    var sw = xw(2005),
      Kw = xw(1998);
    const ow = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      vw = "28de",
      Ow = new Set(["1205"]),
      Ww = (ww, dw) => {
        const xw = (0, sw.e)(ww);
        if ((null === xw || void 0 === xw ? void 0 : xw.vendor) === vw) return Ow.has(xw.product) ? "steamdeck" : "xbox";
        if (xw && ow[xw.vendor]) return ow[xw.vendor];
        if ((0, Kw.d)(ww)) return "nintendo";
        const Ww = `${ww} ${null!==dw&&void 0!==dw?dw:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Ww) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Ww) ? "nintendo" : /steam deck/.test(Ww) ? "steamdeck" : "xbox"
      },
      Sw = ww => {
        var dw;
        return (null === (dw = (0, sw.e)(ww)) || void 0 === dw ? void 0 : dw.vendor) === vw
      }
  },
  12970: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw,
      g: () => Ow
    });
    var sw = xw(12904);
    const Kw = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      ow = new Set(["capture", "gameplay"]),
      vw = ["Up", "Down", "Left", "Right"],
      Ow = ww => vw.includes(ww),
      Ww = .25;
    const Sw = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(sw.X).fill(!1), this.previousHeld = new Array(sw.X).fill(!1), this.consumedButtons = new Array(sw.X).fill(!1), this.suppressedReleases = new Array(sw.X).fill(!1), this.wakeOwned = new Array(sw.X).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, sw.v)()
      }
      register(ww) {
        return this.consumers.has(ww.name) && console.warn(`Controller consumer "${ww.name}" registered twice; the newer one replaces it.`), this.consumers.set(ww.name, ww), () => {
          var dw;
          this.consumers.get(ww.name) === ww && (this.activeName === ww.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (dw = this.peek) || void 0 === dw ? void 0 : dw.over) === ww.name && (this.peek = null), this.consumers.delete(ww.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ww) {
        return this.held[(0, sw.k)(ww)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(sw.X).fill(!1), this.previousHeld = new Array(sw.X).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, sw.v)()
      }
      dispatch(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ww, this.previousHeld = this.held, this.held = (0, sw.n)(ww.values, this.previousHeld);
        for (let ow = 0; ow < sw.X; ow++) this.suppressedReleases[ow] = !this.held[ow] && this.consumedButtons[ow], this.held[ow] || (this.consumedButtons[ow] = !1), this.wakeOwned[ow] && (this.held[ow] ? (this.consumedButtons[ow] = !0, this.wakeOwned[ow] = !1) : ww.values[ow] < sw.U && (this.wakeOwned[ow] = !1));
        Math.hypot(ww.leftStick.x, ww.leftStick.y) < Ww && (this.leftStickConsumed = !1), Math.hypot(ww.rightStick.x, ww.rightStick.y) < Ww && (this.rightStickConsumed = !1);
        const Kw = this.pickActive();
        if ((null === Kw || void 0 === Kw ? void 0 : Kw.name) !== this.activeName) {
          var vw, Ow, Sw, Cw, Hw, bw;
          const ww = this.activeName,
            dw = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            xw = null !== (vw = null === Kw || void 0 === Kw || null === (Ow = Kw.peek) || void 0 === Ow ? void 0 : Ow.call(Kw)) && void 0 !== vw ? vw : null,
            ow = null === ww && !!xw && !(null === (Sw = this.consumers.get(xw.over)) || void 0 === Sw || !Sw.onPeekFrame),
            Ww = xw && (xw.over === ww || ow) ? xw : null,
            mw = null !== this.peek && this.peek.over === (null === Kw || void 0 === Kw ? void 0 : Kw.name) ? this.peek : null;
          this.deactivateCurrent(null !== Ww, null !== mw), this.activeName = null !== (Cw = null === Kw || void 0 === Kw ? void 0 : Kw.name) && void 0 !== Cw ? Cw : null, null === ww || this.handOffPending || this.consumeAllHeld();
          const Dw = null === (Hw = null !== Ww && void 0 !== Ww ? Ww : mw) || void 0 === Hw ? void 0 : Hw.stick;
          "left" === Dw && dw.left ? this.leftStickConsumed = !1 : "right" === Dw && dw.right && (this.rightStickConsumed = !1), this.peek = Ww, Kw || null === ww ? Kw && (null === (bw = this.idleResume) || void 0 === bw ? void 0 : bw.name) === Kw.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ww,
            left: dw.left && this.leftStickConsumed,
            right: dw.right && this.rightStickConsumed
          }, Kw && (this.idleResume = null);
          for (let Kw = 0; Kw < sw.X; Kw++) this.previousHeld[Kw] && !this.held[Kw] && (this.suppressedReleases[Kw] = !0)
        }
        var mw, Dw;
        (this.handOffPending = !1, Kw) && (xw && !ow.has(Kw.name) && this.consumeWakePress(Kw), Kw.onFrame(this.buildInput(ww, dw, xw)), this.peek && (null === (mw = this.consumers.get(this.peek.over)) || void 0 === mw || null === (Dw = mw.onPeekFrame) || void 0 === Dw || Dw.call(mw, this.buildInput(ww, dw, !1, this.peek.stick))))
      }
      consumeWakePress(ww) {
        for (let Kw = 0; Kw < sw.X; Kw++) {
          var dw, xw;
          const ow = sw.$[Kw];
          (null !== (dw = null === (xw = ww.wakePressActs) || void 0 === xw ? void 0 : xw.call(ww, ow)) && void 0 !== dw ? dw : vw.includes(ow)) || (this.held[Kw] ? this.consumedButtons[Kw] = !0 : this.lastFrame.values[Kw] >= sw.S && (this.wakeOwned[Kw] = !0))
        }
      }
      pickActive() {
        for (const ww of Kw) {
          const dw = this.consumers.get(ww);
          if (dw && dw.isActive()) return dw
        }
        return null
      }
      deactivateCurrent() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var xw, sw, Kw, ow;
        this.activeName && (null === (xw = this.consumers.get(this.activeName)) || void 0 === xw || null === (sw = xw.onDeactivate) || void 0 === sw || sw.call(xw, ww));
        this.peek && !dw && (null === (Kw = this.consumers.get(this.peek.over)) || void 0 === Kw || null === (ow = Kw.onDeactivate) || void 0 === ow || ow.call(Kw, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Kw = 0; Kw < sw.X; Kw++) this.held[Kw] && (this.consumedButtons[Kw] = !0);
        const {
          leftStick: dw,
          rightStick: xw
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ww && (this.leftStickConsumed || Math.hypot(dw.x, dw.y) >= Ww), this.rightStickConsumed = "right" !== ww && (this.rightStickConsumed || Math.hypot(xw.x, xw.y) >= Ww)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ww) {
        const dw = (0, sw.k)(ww);
        this.held[dw] && (this.consumedButtons[dw] = !0)
      }
      buildInput(ww, dw, xw, Kw) {
        const ow = this.held,
          vw = this.previousHeld,
          Ow = Kw ? new Array(sw.X).fill(!0) : [...this.consumedButtons],
          Ww = Kw ? Ow : [...this.suppressedReleases],
          Sw = !this.leftStickConsumed && (!Kw || "left" === Kw),
          Cw = !this.rightStickConsumed && (!Kw || "right" === Kw);
        return {
          frame: ww,
          dtMs: dw,
          isHeld: ww => {
            const dw = (0, sw.k)(ww);
            return ow[dw] && !Ow[dw]
          },
          wasPressed: ww => {
            const dw = (0, sw.k)(ww);
            return ow[dw] && !vw[dw] && !Ow[dw]
          },
          wasReleased: ww => {
            const dw = (0, sw.k)(ww);
            return !ow[dw] && vw[dw] && !Ww[dw]
          },
          value: dw => {
            const xw = (0, sw.k)(dw);
            return Ow[xw] ? 0 : ww.values[xw]
          },
          leftStick: Sw ? ww.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Cw ? ww.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: xw
        }
      }
    }
  },
  12950: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw.e,
      g: () => bw.g,
      h: () => pw,
      j: () => Tw,
      m: () => Uw,
      o: () => iw
    });
    var sw = xw(66),
      Kw = xw(1123),
      ow = xw(17),
      vw = xw(2038),
      Ow = xw(30),
      Ww = xw(12952),
      Sw = xw(12904),
      Cw = xw(12947),
      Hw = xw(12895),
      bw = xw(2823),
      mw = xw(12959);
    const Dw = {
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
      Yw = "controllerSettings",
      tw = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Mw = ["auto", ...Ww.b],
      nw = ww => dw => "number" === typeof dw && Number.isFinite(dw) ? (0, mw.x)(dw, ww) : void 0,
      Vw = ww => "boolean" === typeof ww ? ww : void 0,
      Iw = ww => dw => (0, Kw.i)(ww, dw) ? dw : void 0,
      Nw = {
        lookSensitivityX: nw(mw.pb),
        lookSensitivityY: nw(mw.pb),
        aimLookSensitivity: nw(mw.m),
        invertLookX: Vw,
        invertLookY: Vw,
        lookCurve: Iw(Sw.O),
        lookDeadzone: nw(mw.F),
        moveDeadzone: nw(mw.F),
        swapSticks: Vw,
        autoSprint: Vw,
        sneakMode: Iw(["toggle", "hold"]),
        tapHoldTime: Iw(["short", "medium", "long"]),
        attackMode: Iw(["hold", "toggle"]),
        promptFamily: Iw(Mw),
        hideButtonHints: Vw,
        vibration: Vw,
        cursorSpeed: nw(mw.B),
        cursorMagnetism: Vw,
        buttonRepeat: Iw(Sw.m),
        largePointer: Vw,
        menuBackToCategories: Vw,
        swapConfirmBack: Vw,
        menuNavigation: Iw(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Iw(["hybrid", "slot", "cursor"]),
        quickChat: Iw(["wheel", "off"]),
        leaderboardButton: Iw(["shop", "leaderboard"]),
        gyroAiming: Vw,
        gyroSensitivity: nw(mw.U),
        gyroActivation: Iw(["always", "aiming", "button"]),
        gyroButton: Iw(Sw.$),
        emoteButton: Iw(["tapHold", "wheel"])
      },
      Pw = [{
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
      yw = ww => {
        const dw = {};
        if ("object" !== typeof ww || null === ww) return dw;
        for (const [xw, sw] of Object.entries(ww)) Object.prototype.hasOwnProperty.call(Cw.f, xw) && (0, Kw.i)(Sw.$, sw) && (dw[xw] = sw);
        return dw
      },
      Ew = ww => {
        const dw = {};
        for (const xw of Object.keys(Dw))("bindings" === xw ? Object.keys(ww.bindings).length > 0 : ww[xw] !== Dw[xw]) && (dw[xw] = ww[xw]);
        0 !== Object.keys(dw).length ? Ow.k.setItem(Yw, dw) : Ow.k.removeItem(Yw)
      };
    let fw = (() => {
        const ww = Ow.k.getItem(Yw),
          dw = (ww => {
            const dw = "object" === typeof ww && null !== ww ? ww : {},
              xw = {
                ...Dw,
                bindings: yw(dw.bindings)
              };
            for (const Kw of Object.keys(Nw)) {
              const ww = Nw[Kw](dw[Kw]);
              void 0 !== ww && (xw[Kw] = ww)
            }
            const sw = Object.keys(dw).filter((ww => !!Object.prototype.hasOwnProperty.call(Dw, ww) && ("bindings" === ww ? "object" !== typeof dw.bindings || null === dw.bindings || Object.keys(dw.bindings).length !== Object.keys(xw.bindings).length : xw[ww] !== dw[ww])));
            return sw.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${sw.join(", ")}`), xw
          })(ww);
        return null !== ww && void 0 !== ww && Ew(dw), dw
      })(),
      Jw = {
        ...fw,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ww = {},
            dw = new URLSearchParams(window.location.search);
          for (const {
              param: xw,
              key: sw
            }
            of Pw) {
            const Kw = Nw[sw](dw.get(xw));
            void 0 !== Kw && (ww[sw] = Kw)
          }
          return ww
        })()
      };
    const pw = () => Jw,
      Tw = () => {
        var ww, dw;
        const xw = pw().promptFamily;
        return "auto" !== xw ? xw : null !== (ww = null === (dw = Hw.f.getActivePad()) || void 0 === dw ? void 0 : dw.family) && void 0 !== ww ? ww : "xbox"
      },
      Uw = ww => {
        const dw = Jw;
        fw = {
          ...fw,
          ...ww
        }, Ew(fw), Jw = {
          ...Jw,
          ...ww
        }, (ww => {
          ow.m.Mb(bw.g, Jw), tw.some((dw => ww[dw] !== Jw[dw])) && ow.m.Mb(bw.e, Jw)
        })(dw)
      },
      iw = () => {
        const [ww, dw] = (0, sw.useState)(Jw);
        return (0, vw.h)(bw.g, dw), ww
      }
  },
  13401: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    const sw = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Kw = ww => sw.has(ww)
  },
  12895: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw.b,
      f: () => Yw
    });
    var sw = xw(12904),
      Kw = xw(12911),
      ow = xw(12918),
      vw = xw(12927),
      Ow = xw(1990),
      Ww = xw(2021),
      Sw = xw(1998),
      Cw = xw(12932),
      Hw = xw(2823);
    const bw = ow.g.max,
      mw = ww => {
        const dw = new Array(sw.X).fill(0);
        for (let xw = 0; xw < sw.X && xw < ww.buttons.length; xw++) {
          const Kw = ww.buttons[xw];
          dw[xw] = Kw.pressed && !(0, sw.M)(xw) ? Math.max(Kw.value, sw.y) : Kw.value
        }
        return dw
      },
      Dw = (ww, dw) => {
        var xw, sw;
        return {
          x: null !== (xw = ww.axes[dw]) && void 0 !== xw ? xw : 0,
          y: null !== (sw = ww.axes[dw + 1]) && void 0 !== sw ? sw : 0
        }
      };
    const Yw = new class {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vw.c;
        this.readGamepads = ww, this.requireTrustedPads = dw, this.nativeReader = xw, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, Ow.f)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ww => {
          ww.isTrusted && this.trustedIndices.add(ww.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ww => {
          this.trustedIndices.delete(ww.gamepad.index)
        }, this.rb = ww => {
          if (this.rafId = 0, !this.running) return;
          const dw = 0 === this.lastTimestampMs ? 16 : Math.min(100, ww - this.lastTimestampMs);
          this.lastTimestampMs = ww;
          try {
            this.poll(ww, dw)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.rb))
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
      onFrame(ww) {
        return this.frameListeners.add(ww), () => {
          this.frameListeners.delete(ww)
        }
      }
      onActivePadChanged(ww) {
        return this.connectionListeners.add(ww), () => {
          this.connectionListeners.delete(ww)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ww) {
        return this.connectedListeners.add(ww), () => {
          this.connectedListeners.delete(ww)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ww = this.readPads()[this.activeInfo.index],
          dw = ww ? this.readPad(ww) : null;
        return dw && dw.id === this.activeInfo.id ? ww : null
      }
      poll(ww, dw) {
        var xw, Kw;
        const vw = this.readPads();
        let Ow = null,
          Ww = !1;
        const Sw = [],
          Cw = Math.max(vw.length, this.slots.length);
        for (let Vw = 0; Vw < Cw; Vw++) {
          var Hw;
          const dw = Vw < vw.length ? vw[Vw] : null,
            xw = dw ? this.readPad(dw) : null;
          if (!xw || !xw.connected || !this.isUsable(xw)) {
            this.slots[Vw] = null;
            continue
          }
          let Kw = this.slots[Vw];
          Kw && Kw.id === xw.id || (Kw = {
            id: xw.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new ow.d,
            rightRest: new ow.d
          }, this.slots[Vw] = Kw);
          const Cw = Dw(xw, 0),
            Yw = Dw(xw, 2),
            tw = "standard" === xw.mapping ? 0 : ow.j,
            Mw = null === Kw.lastPollMs ? 0 : Math.min(Math.max(0, ww - Kw.lastPollMs), ow.h);
          Kw.lastPollMs = ww, Kw.leftInBandMs = Math.hypot(Cw.x, Cw.y) < bw ? null === Kw.leftInBandMs ? 0 : Kw.leftInBandMs + Mw : null, Kw.rightInBandMs = Math.hypot(Yw.x, Yw.y) < bw ? null === Kw.rightInBandMs ? 0 : Kw.rightInBandMs + Mw : null, !Kw.leftSettled && null !== Kw.leftInBandMs && Kw.leftInBandMs >= tw && (Kw.leftSettled = !0), !Kw.rightSettled && null !== Kw.rightInBandMs && Kw.rightInBandMs >= tw && (Kw.rightSettled = !0), Kw.leftRest.observe(Cw, ww), Kw.rightRest.observe(Yw, ww);
          const nw = mw(xw),
            Iw = (0, sw.n)(nw, Kw.held),
            Nw = Kw.held,
            Pw = Iw.map(((ww, dw) => ww && !Nw[dw]));
          Kw.held = Iw;
          const yw = {
            pad: xw,
            slot: Kw,
            values: nw
          };
          Vw === (null === (Hw = this.activeInfo) || void 0 === Hw ? void 0 : Hw.index) && xw.id === this.activeInfo.id ? (Ow = yw, Ww = Pw.includes(!0)) : Pw.includes(!0) && Sw.push({
            polled: yw,
            rose: Pw
          })
        }
        const Yw = this.slots.some((ww => null !== ww));
        if (Yw !== this.anyPadConnected) {
          this.anyPadConnected = Yw;
          for (const ww of this.connectedListeners) ww()
        }
        const tw = null !== (xw = null === (Kw = Ow) || void 0 === Kw ? void 0 : Kw.slot.held) && void 0 !== xw ? xw : [],
          Mw = Ww ? void 0 : Sw.find((ww => {
            let {
              rose: dw
            } = ww;
            return dw.some(((ww, dw) => ww && !tw[dw]))
          }));
        if (Mw ? (Ow = Mw.polled, this.setActive(Mw.polled.pad)) : this.activeInfo && !Ow && this.setActive(null), !Ow || !this.activeInfo) return;
        const nw = ((ww, dw) => {
          let {
            pad: xw,
            slot: Kw,
            values: ow
          } = ww;
          const vw = (0, sw.v)(dw);
          return vw.values = ow, Kw.leftSettled && (vw.leftStick = Kw.leftRest.apply(Dw(xw, 0))), Kw.rightSettled && (vw.rightStick = Kw.rightRest.apply(Dw(xw, 2))), vw
        })(Ow, ww);
        for (const sw of this.frameListeners) sw(nw, dw, this.activeInfo)
      }
      readPad(ww) {
        const dw = this.readSnapshot(ww);
        return dw && (0, Sw.e)(dw) ? (0, Cw.c)(dw) : dw
      }
      readSnapshot(ww) {
        if (this.nativeReader) try {
          return this.nativeReader(ww)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, vw.g)(ww)
      }
      isUsable(ww) {
        if ((0, Ow.l)(ww.id)) return !1;
        const dw = !this.requireTrustedPads || this.trustedIndices.has(ww.index);
        return (0, Ow.e)(ww, this.androidChromium) ? dw : (this.warnedNonStandardIds.has(ww.id) || (this.warnedNonStandardIds.add(ww.id), console.warn(`Controller "${ww.id}" has no standard button mapping, so it is ignored.`)), dw && (0, Ww.e)(ww), !1)
      }
      setActive(ww) {
        this.activeInfo = ww ? {
          index: ww.index,
          id: ww.id,
          family: (0, Kw.d)(ww.id, ww.vendorName)
        } : null;
        for (const dw of this.connectionListeners) dw(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ww) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ww)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.rb))
      }
    }(vw.e, !0);
    Yw.listenForConnections()
  },
  13412: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    const sw = {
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
  13522: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      d: () => Ow
    });
    var sw = xw(17),
      Kw = xw(13512);
    let ow = !1;
    const vw = () => ow,
      Ow = ww => {
        ww !== ow && (ow = ww, sw.m.Mb(Kw.j, ow))
      }
  },
  13517: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      f: () => Ww
    });
    var sw = xw(17),
      Kw = xw(13512);
    let ow = null,
      vw = 0;
    const Ow = () => ow,
      Ww = ww => {
        null === ww && null === ow || (ow = null === ww ? null : {
          id: ++vw,
          holdMs: ww
        }, sw.m.Mb(Kw.m, ow))
      }
  },
  13525: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Ow
    });
    var sw = xw(17),
      Kw = xw(13512);
    let ow = !1;
    const vw = () => ow,
      Ow = ww => {
        ww !== ow && (ow = ww, sw.m.Mb(Kw.q, ow))
      }
  },
  13631: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      h: () => Ow
    });
    var sw = xw(17),
      Kw = xw(13512);
    let ow = !1;
    const vw = () => ow,
      Ow = ww => {
        ww !== ow && (ow = ww, sw.m.Mb(Kw.r, ow))
      }
  },
  13454: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw
    });
    class sw {
      constructor() {
        this.downAtMs = null
      }
      update(ww, dw, xw, sw) {
        if (ww) return this.downAtMs = xw, null;
        if (null === this.downAtMs) return null;
        const Kw = xw - this.downAtMs >= sw;
        return dw ? Kw ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Kw ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12983: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw,
      f: () => bw,
      i: () => Ow,
      j: () => Vw,
      l: () => nw
    });
    var sw = xw(30),
      Kw = xw(12952),
      ow = xw(12904);
    const vw = (() => {
        try {
          return xw(12988)
        } catch {
          return null
        }
      })(),
      Ow = [...ow.$, "LeftStick", "RightStick"],
      Ww = new Map,
      Sw = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Cw = (new Set(Object.values(Sw)), {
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
      Hw = (ww, dw) => {
        var xw, sw;
        return null !== (xw = null === (sw = Cw[Sw[ww]]) || void 0 === sw ? void 0 : sw[dw]) && void 0 !== xw ? xw : 1
      },
      bw = (ww, dw) => {
        const xw = `./${Sw[ww]}/${dw}.svg`;
        let sw = Ww.get(xw);
        return void 0 === sw && (sw = vw ? vw(xw) : "", Ww.set(xw, sw)), sw
      },
      mw = new Set,
      Dw = [],
      Yw = ww => {
        if (!mw.has(ww)) {
          mw.add(ww);
          for (const dw of Ow) {
            const xw = bw(ww, dw);
            if (xw) {
              const ww = new Image;
              ww.crossOrigin = "anonymous", ww.src = xw, Dw.push(ww)
            }
          }
        }
      },
      tw = "controllerGlyphFamily";
    let Mw = null;
    const nw = ww => {
        ww !== Mw && (Mw = ww, sw.k.setItem(tw, ww), Yw(ww))
      },
      Vw = () => {
        const ww = sw.k.getItem(tw);
        (0, Kw.f)(ww) && ww !== Mw && (Mw = ww, Yw(ww))
      }
  },
  13650: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => rw,
      f: () => lw
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(2038),
      vw = xw(12941),
      Ow = xw(12895),
      Ww = xw(12970),
      Sw = xw(12950);
    const Cw = {
        x: 0,
        y: 0,
        z: 0
      },
      Hw = Math.PI / 180,
      bw = ww => Math.hypot(ww.x, ww.y, ww.z),
      mw = (ww, dw) => ({
        x: ww.x * dw,
        y: ww.y * dw,
        z: ww.z * dw
      }),
      Dw = (ww, dw) => ({
        x: ww.x + dw.x,
        y: ww.y + dw.y,
        z: ww.z + dw.z
      }),
      Yw = (ww, dw) => ({
        x: ww.x - dw.x,
        y: ww.y - dw.y,
        z: ww.z - dw.z
      }),
      tw = ww => {
        const dw = bw(ww);
        return 0 === dw ? Cw : mw(ww, 1 / dw)
      },
      Mw = ww => ({
        min: {
          ...ww
        },
        max: {
          ...ww
        }
      }),
      nw = (ww, dw) => ({
        min: {
          x: Math.min(ww.min.x, dw.x),
          y: Math.min(ww.min.y, dw.y),
          z: Math.min(ww.min.z, dw.z)
        },
        max: {
          x: Math.max(ww.max.x, dw.x),
          y: Math.max(ww.max.y, dw.y),
          z: Math.max(ww.max.z, dw.z)
        }
      }),
      Vw = (ww, dw) => ww.max.x - ww.min.x <= dw && ww.max.y - ww.min.y <= dw && ww.max.z - ww.min.z <= dw;
    class Iw {
      constructor() {
        this.bias = Cw, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Cw, this.windowSec = 0
      }
      update(ww) {
        const dw = this.gyroRange ? nw(this.gyroRange, ww.gyro) : Mw(ww.gyro),
          xw = ww.accel ? this.accelRange ? nw(this.accelRange, ww.accel) : Mw(ww.accel) : null;
        if (!Vw(dw, 1) || xw && !Vw(xw, .01)) return void this.restartWindow(ww);
        if (this.gyroRange = dw, this.accelRange = xw, this.sum = Dw(this.sum, mw(ww.gyro, ww.dtSec)), this.windowSec += ww.dtSec, this.windowSec < 1) return;
        const sw = mw(this.sum, 1 / this.windowSec);
        if (bw(sw) > 5) return;
        const Kw = Yw(sw, this.bias);
        let ow = 0;
        !this.calibrated || this.windowSec >= 3 ? ow = 1 : bw(Kw) <= 1 && (ow = Math.min(1, ww.dtSec / 1)), this.bias = Dw(this.bias, mw(Kw, ow)), this.calibrated = this.calibrated || ow > 0
      }
      correct(ww) {
        return Yw(ww, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Cw, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Cw, this.windowSec = 0
      }
      restartWindow(ww) {
        this.gyroRange = Mw(ww.gyro), this.accelRange = ww.accel ? Mw(ww.accel) : null, this.sum = Cw, this.windowSec = 0
      }
    }
    class Nw {
      constructor() {
        this.down = null
      }
      update(ww, dw, xw) {
        const sw = tw(mw(dw, -1));
        if (!this.down) return this.down = sw, sw;
        const Kw = mw(ww, Hw * xw),
          ow = this.down,
          vw = {
            x: ow.x - (Kw.y * ow.z - Kw.z * ow.y),
            y: ow.y - (Kw.z * ow.x - Kw.x * ow.z),
            z: ow.z - (Kw.x * ow.y - Kw.y * ow.x)
          },
          Ow = 0 === bw(sw) ? 0 : Math.min(1, xw / .25);
        var Ww, Sw;
        return this.down = tw((Sw = Ow, Dw(Ww = vw, mw(Yw(sw, Ww), Sw)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Pw {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ww, dw, xw) {
        const sw = Math.hypot(ww, dw),
          Kw = Math.max(0, Math.min(1, (sw - 2) / 2)),
          ow = {
            yaw: ww * (1 - Kw),
            pitch: dw * (1 - Kw),
            dtSec: xw
          };
        for (this.entries.push(ow), this.windowSec += xw; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let vw = 0,
          Ow = 0;
        for (const Sw of this.entries) vw += Sw.yaw * Sw.dtSec, Ow += Sw.pitch * Sw.dtSec;
        const Ww = this.windowSec > 0 ? {
          yaw: vw / this.windowSec,
          pitch: Ow / this.windowSec
        } : {
          yaw: ow.yaw,
          pitch: ow.pitch
        };
        return {
          yaw: ww * Kw + Ww.yaw,
          pitch: dw * Kw + Ww.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class yw {
      constructor() {
        this.calibrator = new Iw, this.gravity = new Nw, this.smoother = new Pw
      }
      process(ww, dw, xw) {
        const sw = Math.max(0, Math.min(.05, dw));
        this.calibrator.update({
          ...ww,
          dtSec: sw
        });
        const Kw = this.calibrator.correct(ww.gyro);
        let ow = Kw.y;
        "player" === xw && ww.accel && (ow = ((ww, dw) => {
          const xw = ww.y * dw.y + ww.z * dw.z;
          return -Math.sign(xw) * Math.min(1.41 * Math.abs(xw), Math.hypot(ww.y, ww.z))
        })(Kw, this.gravity.update(Kw, ww.accel, sw)));
        const vw = this.smoother.apply(ow, Kw.x, sw),
          Ow = ((ww, dw) => {
            const xw = Math.hypot(ww, dw);
            if (xw >= 1) return {
              yaw: ww,
              pitch: dw
            };
            const sw = xw / 1;
            return {
              yaw: ww * sw,
              pitch: dw * sw
            }
          })(vw.yaw, vw.pitch);
        return {
          yawDeg: Ow.yaw * sw,
          pitchDeg: Ow.pitch * sw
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
    const Ew = (ww, dw) => {
      var xw, sw, Kw;
      const ow = dw * Hw,
        vw = null !== (xw = ww.beta) && void 0 !== xw ? xw : 0,
        Ow = null !== (sw = ww.gamma) && void 0 !== sw ? sw : 0;
      return {
        x: vw * Math.cos(ow) - Ow * Math.sin(ow),
        y: vw * Math.sin(ow) + Ow * Math.cos(ow),
        z: null !== (Kw = ww.alpha) && void 0 !== Kw ? Kw : 0
      }
    };
    var fw = xw(13657);
    class Jw {
      constructor(ww, dw, xw) {
        this.hid = ww, this.sink = dw, this.onControllersChanged = xw, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ww => {
          this.openController(ww.device).catch((ww => {
            console.warn("Could not open motion controller", ww)
          }))
        }, this.onDisconnect = ww => {
          this.opening.has(ww.device) && this.disconnectedWhileOpening.add(ww.device);
          const dw = this.controllers.get(ww.device);
          dw && (this.forget(dw), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ww = await this.hid.getDevices();
        for (const dw of ww) await this.openController(dw).catch((ww => {
          console.warn("Could not open motion controller", ww)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ww of [...this.controllers.values()]) this.forget(ww);
        this.onControllersChanged()
      }
      async request() {
        const ww = await this.hid.requestDevice({
          filters: fw.i
        });
        let dw = 0;
        for (const xw of ww) await this.openController(xw).catch((ww => {
          console.warn("Could not open motion controller", ww), dw++
        }));
        return dw
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ww => null !== (0, fw.f)(ww.vendorId, ww.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ww => ww.kind))
      }
      forget(ww) {
        ww.device.removeEventListener("inputreport", ww.onReport), this.controllers.get(ww.device) === ww && this.controllers.delete(ww.device)
      }
      async openController(ww) {
        const dw = (0, fw.f)(ww.vendorId, ww.productId);
        if (!dw || !this.running || this.controllers.has(ww) || this.opening.has(ww)) return;
        this.opening.add(ww);
        let xw = !1;
        try {
          ww.opened || await ww.open()
        } finally {
          this.opening.delete(ww), xw = this.disconnectedWhileOpening.delete(ww)
        }
        if (xw) return void ww.close().catch((ww => {
          console.debug("Could not close an unplugged motion controller", ww)
        }));
        if (!this.running) return;
        const sw = {
          device: ww,
          kind: dw,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ww => {
            this.onReport(sw, ww)
          }
        };
        this.controllers.set(ww, sw), ww.addEventListener("inputreport", sw.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(sw)
        } catch (Kw) {
          console.warn(`Could not turn on motion for ${dw}`, Kw), this.controllers.get(ww) === sw && (this.forget(sw), this.onControllersChanged())
        }
      }
      async enableMotion(ww) {
        let {
          device: dw,
          kind: xw
        } = ww;
        if ((0, fw.h)(xw))
          for (const sw of fw.y[xw]) await dw.receiveFeatureReport(sw).catch((ww => {
            console.debug(`Motion controller feature report ${sw} unavailable`, ww)
          }));
        else
          for (let sw = 0; sw < 2; sw++)
            for (const {
                subcommand: ww,
                args: xw
              }
              of fw.z) await dw.sendReport(fw.D, (0, fw.d)(this.switchPacketCounter++, ww, xw)), await new Promise((ww => {
              setTimeout(ww, 60)
            }))
      }
      onReport(ww, dw) {
        const xw = (0, fw.s)(ww.kind, dw.reportId, dw.data, ww.device.productId);
        if (!xw) return;
        const sw = null === ww.lastEventMs ? 0 : (dw.timeStamp - ww.lastEventMs) / 1e3;
        ww.lastEventMs = dw.timeStamp;
        let Kw = xw.dtSec;
        if (null !== Kw && sw > 0 && (Kw = Math.max(.001, Math.min(.017, sw / xw.readings.length))), null === Kw && null !== xw.sensorClock && (0, fw.h)(ww.kind)) {
          const dw = (0, fw.w)(ww.kind, ww.lastClock, xw.sensorClock);
          ww.lastClock = xw.sensorClock, Kw = 0 === dw ? null : dw
        }
        if (ww.lastReadingMs = dw.timeStamp, this.isPreferred(ww, dw.timeStamp))
          for (const vw of xw.readings) {
            var ow;
            this.sink(vw, null !== (ow = Kw) && void 0 !== ow ? ow : sw, `hid${ww.openedOrder}`)
          }
      }
      isPreferred(ww, dw) {
        const xw = ww => 1e6 * fw.o[ww.kind] + ww.openedOrder;
        for (const sw of this.controllers.values())
          if (sw !== ww && dw - sw.lastReadingMs < 500 && xw(sw) < xw(ww)) return !1;
        return !0
      }
    }
    var pw = xw(106);
    const Tw = () => DeviceMotionEvent,
      Uw = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, pw.isMobile)(),
      iw = () => {
        var ww;
        const dw = null === (ww = window.screen.orientation) || void 0 === ww ? void 0 : ww.angle;
        return "number" === typeof dw ? dw : "number" === typeof window.orientation ? window.orientation : 0
      };
    class aw {
      constructor(ww, dw) {
        this.sink = ww, this.onStateChanged = dw, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ww => {
            console.warn("Could not enable the motion sensor", ww)
          }))
        }, this.onMotion = ww => {
          const dw = ww.rotationRate;
          if (!dw || null === dw.alpha && null === dw.beta && null === dw.gamma) return;
          const xw = null === this.lastEventMs ? 0 : (ww.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ww.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Ew(dw, iw()),
            accel: null
          }, xw, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof Tw().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ww = Tw().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ww) return void this.listen();
        let dw;
        this.disarmGestureRequest();
        try {
          dw = await ww.call(DeviceMotionEvent)
        } catch (xw) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), xw
        }
        this.wanted && ("granted" === dw ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ww) {
        this.state !== ww && (this.state = ww, this.onStateChanged())
      }
    }
    const Aw = "controllerGyroStatusChanged",
      jw = {
        jU: 0,
        hU: 0
      },
      hw = ww => {
        var dw, xw;
        return "undefined" === typeof document || (null === (dw = null === (xw = document.featurePolicy) || void 0 === xw ? void 0 : xw.allowsFeature(ww)) || void 0 === dw || dw)
      };
    class qw {
      constructor() {
        this.processor = new yw, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ww => {
          const dw = ww.gyroAiming && Ow.f.hasConnectedPad();
          var xw, sw;
          dw !== this.phoneRunning && (this.phoneRunning = dw, dw ? null === (xw = this.phone) || void 0 === xw || xw.start() : null === (sw = this.phone) || void 0 === sw || sw.stop());
          if (ww.gyroAiming !== this.running) {
            var Kw, ow;
            if (this.running = ww.gyroAiming, this.running) null === (Kw = this.hid) || void 0 === Kw || Kw.start().catch((ww => {
              console.warn("Could not open motion controllers", ww)
            }));
            else null === (ow = this.hid) || void 0 === ow || ow.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Kw.m.Mb(Aw, this.getStatus())
        };
        const ww = (() => {
            var ww;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ww = navigator.hid) && void 0 !== ww ? ww : null
          })(),
          dw = hw("hid");
        this.hidBlocked = null !== ww && !dw, this.hid = ww && dw ? new Jw(ww, ((ww, dw, xw) => {
          this.lastHidReadingMs = performance.now(), this.feed(ww, dw, "player", xw)
        }), this.publishStatus) : null;
        const xw = hw("accelerometer") && hw("gyroscope");
        this.phoneBlocked = Uw() && !xw, this.phone = Uw() && xw ? new aw(((ww, dw, xw) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ww, dw, "local", xw)
        }), this.publishStatus) : null, Kw.m.subscribe(Sw.g, this.syncWithSettings), Ow.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Sw.h)()), this.publishStatus()
        })), this.syncWithSettings((0, Sw.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ww, dw, xw, sw;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ww = null === (dw = this.hid) || void 0 === dw ? void 0 : dw.getConnectedKinds()) && void 0 !== ww ? ww : [],
          phoneMotion: null !== (xw = null === (sw = this.phone) || void 0 === sw ? void 0 : sw.getState()) && void 0 !== xw ? xw : "off",
          padConnected: Ow.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ww;
        await (null === (ww = this.phone) || void 0 === ww ? void 0 : ww.requestPermission())
      }
      drainLookDelta() {
        const ww = performance.now();
        ww - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ww;
        const dw = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const xw = (0, Sw.h)();
        return xw.gyroAiming && (ww => {
          let {
            activation: dw,
            isHeld: xw,
            useButton: sw,
            gyroButton: Kw
          } = ww;
          return "always" === dw || xw("aiming" === dw ? sw : Kw)
        })({
          activation: xw.gyroActivation,
          isHeld: ww => Ww.e.isButtonHeld(ww),
          useButton: (0, vw.g)("use"),
          gyroButton: xw.gyroButton
        }) ? ((ww, dw) => ({
          jU: -ww.yawDeg * dw * Hw,
          hU: -ww.pitchDeg * dw * Hw
        }))(dw, xw.gyroSensitivity) : jw
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ww, dw) {
        this.feed(ww, dw, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ww, dw, xw, sw) {
        this.source !== sw && (this.processor.reset(), this.source = sw);
        const Kw = this.processor.process(ww, dw, xw);
        this.pendingYawDeg += Kw.yawDeg, this.pendingPitchDeg += Kw.pitchDeg
      }
    }
    let uw = null;
    const rw = () => (uw || (uw = new qw), uw),
      lw = () => {
        const [ww, dw] = (0, sw.useState)((() => rw().getStatus()));
        return (0, ow.h)(Aw, dw), (0, sw.useEffect)((() => {
          dw(rw().getStatus())
        }), []), ww
      }
  },
  13657: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Vw,
      d: () => Nw,
      f: () => Ww,
      h: () => sw,
      i: () => Ow,
      m: () => Sw,
      o: () => Cw,
      s: () => nw,
      w: () => tw,
      y: () => yw,
      z: () => Pw
    });
    const sw = ww => "dualShock4" === ww || "dualSense" === ww,
      Kw = 1356,
      ow = 1406,
      vw = [{
        vendorId: Kw,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Kw,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Kw,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Kw,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Kw,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: ow,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: ow,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: ow,
        productId: 8199,
        kind: "joyConRight"
      }],
      Ow = vw.map((ww => {
        let {
          vendorId: dw,
          productId: xw
        } = ww;
        return {
          vendorId: dw,
          productId: xw
        }
      })),
      Ww = (ww, dw) => {
        var xw, sw;
        return null !== (xw = null === (sw = vw.find((xw => xw.vendorId === ww && xw.productId === dw))) || void 0 === sw ? void 0 : sw.kind) && void 0 !== xw ? xw : null
      },
      Sw = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Cw = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      Hw = 2e3 / 32767,
      bw = 1 / 8192,
      mw = 936 / 13371,
      Dw = (ww, dw, xw) => ({
        x: ww.getInt16(dw, !0) * xw,
        y: ww.getInt16(dw + 2, !0) * xw,
        z: ww.getInt16(dw + 4, !0) * xw
      }),
      Yw = ww => 0 === ww.x && 0 === ww.y && 0 === ww.z,
      tw = (ww, dw, xw) => null === dw ? null : "dualShock4" === ww ? 16 * (xw - dw & 65535) / 3 / 1e6 : (xw - dw >>> 0) / 3 / 1e6,
      Mw = (ww, dw) => "joyConRight" === dw ? {
        x: ww.y,
        y: -ww.z,
        z: -ww.x
      } : {
        x: -ww.y,
        y: ww.z,
        z: -ww.x
      },
      nw = (ww, dw, xw, Kw) => sw(ww) ? ((ww, dw, xw, sw) => {
        const Kw = ((ww, dw, xw) => "dualShock4" === ww ? 1 === dw && xw >= 63 ? 0 : 17 === dw && xw >= 65 ? 2 : null : 1 === dw && xw >= 62 ? 0 : 49 === dw && xw >= 63 ? 1 : null)(ww, dw, xw.byteLength);
        if (null === Kw) return null;
        if (2976 === sw && 1 === dw && 0 !== (4 & xw.getUint8(30))) return null;
        const ow = Kw + ("dualShock4" === ww ? 12 : 15),
          vw = Dw(xw, ow, Hw),
          Ow = Dw(xw, ow + 6, bw);
        return Yw(vw) && Yw(Ow) ? null : {
          readings: [{
            gyro: vw,
            accel: Ow
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ww ? xw.getUint16(Kw + 9, !0) : xw.getUint32(Kw + 27, !0)
        }
      })(ww, dw, xw, Kw) : ((ww, dw, xw) => {
        if (48 !== dw && 49 !== dw || xw.byteLength < 48) return null;
        const sw = [];
        for (let Kw = 0; Kw < 3; Kw++) {
          const dw = Dw(xw, 12 + 12 * Kw, 244e-6),
            ow = Dw(xw, 18 + 12 * Kw, mw);
          if (Yw(ow) && Yw(dw)) return null;
          sw.push({
            gyro: Mw(ow, ww),
            accel: Mw(dw, ww)
          })
        }
        return {
          readings: sw,
          dtSec: .005,
          sensorClock: null
        }
      })(ww, dw, xw),
      Vw = 1,
      Iw = [0, 1, 64, 64, 0, 1, 64, 64],
      Nw = (ww, dw, xw) => new Uint8Array([15 & ww, ...Iw, dw, ...xw]),
      Pw = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      yw = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12972: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => qw,
      f: () => zw,
      j: () => Pw,
      k: () => mw.i,
      l: () => lw,
      n: () => rw,
      r: () => yw,
      u: () => kw,
      w: () => mw.r,
      x: () => mw.w,
      z: () => ew,
      C: () => mw.B,
      E: () => aw
    });
    var sw = xw(66),
      Kw = xw(14),
      ow = xw(17),
      vw = xw(2038),
      Ow = xw(1688),
      Ww = xw(12950),
      Sw = xw(12979),
      Cw = xw(12911),
      Hw = xw(12895),
      bw = xw(12983),
      mw = xw(1963),
      Dw = xw(12904),
      Yw = xw(13401),
      tw = xw(7433),
      Mw = xw(836);
    class nw {
      constructor(ww) {
        this.deps = ww, this.pads = new Map
      }
      observe(ww, dw, xw) {
        if (!this.deps.touchOnly) return;
        const sw = this.pads.get(dw.id);
        "proven" !== sw && xw ? (this.pads.set(dw.id, "proven"), void 0 !== sw && this.deps.onReleased(dw, ww, ww.timestampMs - sw)) : void 0 === sw && (this.pads.set(dw.id, ww.timestampMs), this.deps.onHeld(dw, ww)), this.deps.setMayHide("proven" === this.pads.get(dw.id))
      }
    }
    const Vw = ww => ww.values.flatMap(((ww, dw) => ww >= Dw.S ? [String(dw)] : [])).join(",") || "none",
      Iw = (ww, dw, sw, Kw, ow) => {
        const vw = (0, mw.f)(),
          Ow = document.visibilityState,
          Ww = document.hasFocus(),
          Sw = "held" === ww ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => xw(6337))), Promise.resolve().then((() => xw(1696))), Promise.resolve().then((() => xw(879)))]).then((xw => {
          let [{
            logControllerHudHoldToGtag: Cw
          }, {
            logClientLineFromEveryPage: Hw
          }, {
            siteUsed: bw
          }] = xw;
          Cw(ww, dw.family, null === ow ? void 0 : Math.round(ow / 1e3)), Hw(Sw, Nw(dw, sw, Kw, ow, vw, Ow, Ww, bw))
        }), (() => {}))
      },
      Nw = (ww, dw, xw, sw, Kw, ow, vw, Ow) => {
        var Ww;
        const Sw = {
          pad_id: ww.id.slice(0, 120),
          pad_family: ww.family,
          pad_mapping: null !== (Ww = null === xw || void 0 === xw ? void 0 : xw.mapping) && void 0 !== Ww ? Ww : "unread",
          pad_axes: xw ? String(xw.axes.length) : "unread",
          pad_buttons: xw ? String(xw.buttons.length) : "unread",
          pressed: Vw(dw),
          ms_since_touch: null === Kw ? "none" : String(Math.round(dw.timestampMs - Kw)),
          visibility: ow,
          focused: String(vw),
          site: Ow
        };
        return null !== sw && (Sw.held_ms = String(Math.round(sw))), Sw
      };
    const Pw = ww => !ww.repeat && !(0, Yw.e)(ww.key),
      yw = "PadHidesCursor";
    let Ew = !1;
    const fw = ww => {
        ww !== Ew && (Ew = ww, document.documentElement.classList.toggle(yw, ww))
      },
      Jw = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ww) {
          let dw = !1,
            xw = !1;
          ww.values.forEach(((ww, sw) => {
            const Kw = ww >= (this.buttonsDown[sw] ? Dw.U : Dw.S);
            Kw && !this.buttonsDown[sw] && (dw = !0, xw = !0), this.buttonsDown[sw] = Kw
          }));
          return [ww.leftStick, ww.rightStick].forEach(((ww, sw) => {
            const Kw = this.stickAnchors[sw];
            Math.hypot(ww.x, ww.y) < (Kw ? Dw.U : .3) ? this.stickAnchors[sw] = null : (!Kw || Math.hypot(ww.x - Kw.x, ww.y - Kw.y) >= .3) && (this.stickAnchors[sw] = {
              x: ww.x,
              y: ww.y
            }, dw = !0, xw ||= !Kw)
          })), dw && (this.lastActivityMs = ww.timestampMs), this.onlyMovedOn = dw && !xw, dw
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ww) {
          return !(ww - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ww => ww)) || this.stickAnchors.some((ww => null !== ww)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ww => null !== ww))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      pw = (Tw = () => Hw.f.getActiveGamepad(), new nw({
        touchOnly: "touchOnly" === (0, Mw.d)(),
        setMayHide: mw.v,
        onHeld: (ww, dw) => {
          Iw("held", ww, dw, Tw(), null)
        },
        onReleased: (ww, dw, xw) => {
          Iw("released", ww, dw, Tw(), xw)
        }
      }));
    var Tw;
    let Uw = null,
      iw = !1;
    const aw = () => iw;
    let Aw = null,
      jw = !1,
      hw = null;
    const qw = () => hw;
    let uw = !1;
    const rw = (ww, dw) => {
        if (!Jw.observe(ww)) return !1;
        if (pw.observe(ww, dw, Jw.isStickOffRest()), uw && Jw.wasOnlyMoveOn() && !(0, mw.i)()) return !1;
        uw = !1, iw = !1;
        const xw = !(0, mw.i)();
        return xw && (Uw = ww, hw = !Ew && jw && Aw ? {
          ...Aw
        } : null), jw = !1, (0, mw.r)("gamepad"), fw(!0), (0, bw.l)((0, Ww.j)()), xw
      },
      lw = ww => !(0, mw.i)() || ww === Uw,
      kw = () => {
        Jw.reset()
      },
      Qw = () => {
        const ww = Kw.c.get("activeInputDevice"),
          dw = "gamepad" === ww ? Hw.f.getActivePad() : null;
        return {
          device: ww,
          inGame: (0, Ow.F)(),
          padMovesMouse: null !== dw && (0, Cw.h)(dw.id)
        }
      },
      Rw = ww => {
        document.pointerLockElement ? Aw = null : (Aw ??= {
          x: 0,
          y: 0
        }, Aw.x = ww.clientX, Aw.y = ww.clientY)
      },
      zw = () => {
        const ww = new tw.c,
          dw = dw => {
            ww.reset(), uw = !1, (0, mw.r)(dw)
          },
          xw = ww => {
            if (ww.isTrusted) {
              if (ww instanceof KeyboardEvent) {
                if ((0, mw.o)(ww), !Pw(ww)) return;
                iw = !0
              }
              if (ww instanceof PointerEvent && "touch" === ww.pointerType) return Aw = null, void dw("touch");
              ww instanceof PointerEvent && (Rw(ww), jw = !0), ("pointerdown" !== ww.type || (ww => {
                let {
                  device: dw,
                  inGame: xw,
                  padMovesMouse: sw
                } = ww;
                return !("gamepad" === dw && sw && xw)
              })(Qw())) && dw("keyboardMouse")
            }
          },
          sw = ww => {
            ww.isTrusted && (Aw = null, dw("touch"))
          },
          vw = ww => {
            ww.isTrusted && "touch" !== ww.pointerType && !ww.relatedTarget && (Aw = null)
          },
          Ow = xw => {
            if (!xw.isTrusted || "touch" === xw.pointerType) return;
            Rw(xw);
            const sw = xw.movementX || 0,
              ow = xw.movementY || 0;
            if (0 === sw && 0 === ow) return;
            if (jw = !0, fw(!1), "keyboardMouse" === Kw.c.get("activeInputDevice")) return;
            const vw = Jw.isHolding(xw.timeStamp),
              Ow = Qw(),
              Ww = (ww => {
                let {
                  device: dw,
                  inGame: xw,
                  padMovesMouse: sw,
                  padHolding: Kw
                } = ww;
                return ("gamepad" !== dw || !sw) && "keyboardMouse" !== dw && (xw || !Kw)
              })({
                ...Ow,
                inGame: Ow.inGame && (0, Sw.e)(),
                padHolding: vw
              });
            Ww && ww.add(sw, ow, xw.timeStamp) && (dw("keyboardMouse"), uw = Jw.isStickOffRest())
          },
          Ww = ww => {
            fw("gamepad" === ww)
          },
          Cw = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", xw, Cw), window.addEventListener("pointerdown", xw, Cw), window.addEventListener("wheel", xw, Cw), window.addEventListener("touchstart", sw, Cw), window.addEventListener("pointermove", Ow, Cw), window.addEventListener("pointerout", vw, Cw);
        const Hw = ow.m.subscribe("appManagerUpdated|activeInputDevice", Ww);
        return Ww(Kw.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", xw, Cw), window.removeEventListener("pointerdown", xw, Cw), window.removeEventListener("wheel", xw, Cw), window.removeEventListener("touchstart", sw, Cw), window.removeEventListener("pointermove", Ow, Cw), window.removeEventListener("pointerout", vw, Cw), Aw = null, ow.m.unsubscribe(Hw), fw(!1)
        }
      },
      ew = () => {
        const [ww, dw] = (0, sw.useState)(Ww.j);
        return (0, vw.h)(Ww.c, (() => {
          dw((0, Ww.j)())
        })), (0, vw.h)(Hw.d, (() => {
          dw((0, Ww.j)())
        })), ww
      }
  },
  12952: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      f: () => Kw
    });
    const sw = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Kw = ww => sw.includes(ww)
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
  12979: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw,
      e: () => Cw,
      i: () => Ww,
      k: () => Ow
    });
    var sw = xw(14),
      Kw = xw(2303),
      ow = xw(7539);
    const vw = new Map,
      Ow = (ww, dw) => (vw.has(ww) && console.warn(`Gameplay blocker "${ww}" registered twice; the newer one replaces it.`), vw.set(ww, dw), () => {
        vw.get(ww) === dw && vw.delete(ww)
      }),
      Ww = () => (0, ow.d)(document.activeElement),
      Sw = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [dw, xw] of vw)
          if (!ww.includes(dw) && xw()) return dw;
        return null
      },
      Cw = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === sw.c.get("gameState") && (!(0, Kw.q)() && (!Ww() && null === Sw(ww)))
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
  12904: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => sw,
      D: () => Uw,
      H: () => Iw,
      L: () => Mw,
      M: () => tw,
      O: () => Sw,
      S: () => bw,
      U: () => mw,
      X: () => Kw,
      c: () => aw,
      db: () => Pw,
      f: () => Tw,
      fb: () => pw,
      i: () => Cw,
      j: () => Ww,
      jb: () => iw,
      k: () => Ow,
      m: () => Ew,
      n: () => nw,
      nb: () => Nw,
      r: () => yw,
      v: () => ow,
      y: () => Hw,
      z: () => Vw
    });
    const sw = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Kw = sw.length,
      ow = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Kw).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ww
        }
      },
      vw = Object.fromEntries(sw.map(((ww, dw) => [ww, dw]))),
      Ow = ww => vw[ww],
      Ww = function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const sw = Math.hypot(ww.x, ww.y);
        if (sw <= dw) return {
          x: 0,
          y: 0
        };
        const Kw = Math.min(1, (sw - dw) / Math.max(1e-4, xw - dw));
        return {
          x: ww.x / sw * Kw,
          y: ww.y / sw * Kw
        }
      },
      Sw = ["exponential", "linear", "boost"],
      Cw = (ww, dw) => {
        const xw = Math.hypot(ww.x, ww.y);
        if (0 === xw) return {
          x: 0,
          y: 0
        };
        const sw = ((ww, dw) => {
          const xw = Math.max(0, Math.min(1, ww));
          return "linear" === dw ? xw : xw * xw
        })(xw, dw);
        return {
          x: ww.x / xw * sw,
          y: ww.y / xw * sw
        }
      },
      Hw = .5,
      bw = .3,
      mw = .2,
      Dw = Ow("LT"),
      Yw = Ow("RT"),
      tw = ww => ww === Dw || ww === Yw,
      Mw = (ww, dw) => {
        const xw = Ow(dw);
        return tw(xw) ? ww[xw] > .35 : ww[xw] >= Hw
      },
      nw = (ww, dw) => ww.map(((ww, xw) => tw(xw) ? dw[xw] ? ww > .35 : ww >= .55 : ww >= Hw)),
      Vw = ["Up", "Down", "Left", "Right"],
      Iw = ww => Vw.includes(ww),
      Nw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ww.x, ww.y) < dw ? null : Math.abs(ww.x) > Math.abs(ww.y) ? ww.x > 0 ? "Right" : "Left" : ww.y > 0 ? "Down" : "Up"
      },
      Pw = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      yw = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Ew = ["default", "slow", "off"],
      fw = 800,
      Jw = 250,
      pw = (ww, dw) => "off" === dw ? null : "slow" === dw ? {
        initialDelayMs: Math.max(ww.initialDelayMs, fw),
        intervalMs: Math.max(ww.intervalMs, Jw)
      } : ww;
    class Tw {
      constructor(ww) {
        this.readTiming = ww, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ww, dw) {
        return ww ? this.held ? !!(this.timing && dw >= this.nextFireMs) && (this.nextFireMs = dw + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = dw + (null !== (xw = null === (sw = this.timing) || void 0 === sw ? void 0 : sw.initialDelayMs) && void 0 !== xw ? xw : 0), !0) : (this.held = !1, !1);
        var xw, sw
      }
      reset() {
        this.held = !1
      }
    }
    const Uw = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      iw = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class aw {
      constructor(ww) {
        this.timer = ww, this.direction = null
      }
      update(ww, dw) {
        return ww !== this.direction && (this.timer.reset(), this.direction = ww), this.timer.update(null !== ww, dw) ? ww : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13451: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      d: () => ow
    });
    let sw = -1 / 0;
    const Kw = () => {
        sw = performance.now()
      },
      ow = ww => performance.now() - sw < ww
  },
  13404: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => ow
    });
    var sw = xw(12950),
      Kw = xw(12904);
    const ow = ww => (0, Kw.fb)(ww, (0, sw.h)().buttonRepeat),
      vw = ww => new Kw.f((() => ow(ww)))
  },
  12963: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      f: () => ow,
      g: () => Ow
    });
    var sw = xw(17),
      Kw = xw(12950);
    const ow = (ww, dw) => "OpenShop" === ww ? "shop" === dw : "OpenLobbyLeaderboard" !== ww || "leaderboard" === dw;
    let vw = !1;
    const Ow = ww => {
        ww !== vw && (vw = ww, sw.m.Mb(Kw.c, (0, Kw.h)()))
      },
      Ww = () => ((ww, dw) => "shop" === ww && dw ? "shop" : "leaderboard")((0, Kw.h)().leaderboardButton, vw)
  },
  12959: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Ww,
      F: () => Ow,
      G: () => Nw,
      J: () => bw,
      M: () => mw,
      Q: () => Hw,
      R: () => Iw,
      U: () => Sw,
      W: () => Mw,
      Y: () => Jw,
      _: () => Vw,
      bb: () => Yw,
      d: () => jw,
      fb: () => tw,
      g: () => qw,
      i: () => pw,
      ib: () => Dw,
      m: () => vw,
      mb: () => nw,
      ob: () => iw,
      pb: () => ow,
      q: () => fw,
      s: () => yw,
      sb: () => Pw,
      tb: () => hw,
      v: () => aw,
      vb: () => Ew,
      w: () => Aw,
      x: () => Cw
    });
    var sw = xw(12947),
      Kw = xw(12904);
    const ow = {
        min: 25,
        max: 500,
        step: 5
      },
      vw = {
        min: 25,
        max: 100,
        step: 5
      },
      Ow = {
        min: 0,
        max: .4,
        step: .01
      },
      Ww = {
        min: 25,
        max: 300,
        step: 5
      },
      Sw = {
        min: .5,
        max: 6,
        step: .1
      },
      Cw = (ww, dw) => {
        if (!Number.isFinite(ww)) return dw.min;
        const xw = dw.min + Math.round((ww - dw.min) / dw.step) * dw.step,
          sw = Math.min(dw.max, Math.max(dw.min, xw));
        return Math.round(1e3 * sw) / 1e3
      },
      Hw = ww => `${Math.round(ww)}%`,
      bw = ww => Hw(100 * ww),
      mw = ww => `${ww.toFixed(1)}\xd7`,
      Dw = [{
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
      Yw = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      tw = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Mw = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      nw = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Vw = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Iw = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Nw = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Pw = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      yw = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Ew = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      fw = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Jw = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      pw = {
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
      Tw = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Uw = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      iw = sw.e.map((ww => {
        let {
          group: dw,
          actions: xw
        } = ww;
        const sw = xw.map((ww => ({
          kind: "action",
          action: ww
        })));
        return {
          titleKey: Tw[dw],
          rows: "gameplay" === dw ? [...Uw, ...sw] : sw
        }
      })),
      aw = Kw.$.filter((ww => "Home" !== ww)),
      Aw = 1e4;
    class jw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ww, this.openButton = dw, this.accepts = xw, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ww, dw) {
        var xw;
        this.updateIgnored(ww, dw);
        const sw = dw - (null !== (xw = this.startMs) && void 0 !== xw ? xw : dw) >= 250;
        for (const Kw of aw)
          if (Kw !== this.cancelButton && sw && !this.ignoredUntilMs.has(Kw) && ww.wasPressed(Kw) && this.accepts(Kw)) return {
            kind: "bind",
            button: Kw
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ww.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = dw
        }
        return null === this.cancelDownAtMs ? null : ww.isHeld(this.cancelButton) && dw - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ww.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ww) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ww - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ww, dw) {
        if (null === this.startMs) {
          this.startMs = dw;
          for (const dw of aw) ww.isDown(dw) && this.ignoredUntilMs.set(dw, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, dw + 250)
        }
        for (const [xw, sw] of this.ignoredUntilMs) {
          const Kw = ww.isDown(xw);
          sw === 1 / 0 ? Kw || xw !== this.openButton ? Kw || this.ignoredUntilMs.delete(xw) : this.ignoredUntilMs.set(xw, dw + 250) : dw >= sw ? this.ignoredUntilMs.delete(xw) : Kw && this.ignoredUntilMs.set(xw, 1 / 0)
        }
      }
    }
    const hw = 6e3;
    class qw {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ww, dw) {
        let {
          pressed: xw,
          held: sw
        } = ww;
        if (xw) {
          const ww = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ww && dw - ww < 1500 ? [...this.pressesAtMs, dw] : [dw], this.pressesAtMs.length >= 3) return 1
        }
        return sw ? (this.downAtMs ??= dw, Math.min(1, (dw - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13475: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => mw,
      f: () => bw,
      g: () => Kw.l,
      h: () => Kw.p,
      l: () => Kw.q,
      n: () => Kw.s
    });
    var sw = xw(3358),
      Kw = xw(1664);
    const ow = ww => {
        const dw = [];
        let xw = ww;
        for (; xw && xw !== document.body;) {
          const ww = getComputedStyle(xw).zIndex;
          "auto" !== ww && dw.push(Number(ww) || 0), xw = xw.parentElement
        }
        return dw.reverse()
      },
      vw = (ww, dw) => {
        const xw = ((ww, dw) => {
          const xw = Math.max(ww.length, dw.length);
          for (let ow = 0; ow < xw; ow++) {
            var sw, Kw;
            const xw = (null !== (sw = ww[ow]) && void 0 !== sw ? sw : 0) - (null !== (Kw = dw[ow]) && void 0 !== Kw ? Kw : 0);
            if (0 !== xw) return xw
          }
          return 0
        })(ow(ww), ow(dw));
        if (0 !== xw) return xw > 0;
        if (ww.contains(dw)) return !1;
        if (dw.contains(ww)) return !0;
        const sw = ww.compareDocumentPosition(dw);
        return !!(sw & Node.DOCUMENT_POSITION_PRECEDING) || !(sw & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Ow = (ww, dw) => {
        var xw;
        return null !== (xw = vw(ww.root, dw.root)) && void 0 !== xw ? xw : ww.order > dw.order
      },
      Ww = (ww, dw) => dw.some((dw => !dw.contains(ww) && !ww.contains(dw) && !0 === vw(dw, ww)));
    let Sw = null,
      Cw = null,
      Hw = -1;
    const bw = () => {
        var ww;
        const dw = null === (ww = document.timeline) || void 0 === ww ? void 0 : ww.currentTime,
          xw = "number" === typeof dw ? dw : null;
        if (null !== xw && xw === Cw && Hw === (0, Kw.d)()) return Sw;
        let ow = null;
        const vw = [],
          bw = [...document.querySelectorAll("[data-pad-covers]")].filter(sw.l);
        for (const Sw of (0, Kw.e)()) {
          const ww = Sw.getRoot(),
            dw = !!ww && (0, sw.l)(ww) && !Ww(ww, bw);
          if (Sw.shown && !dw && vw.push(Sw), Sw.shown = dw, !ww || !dw) continue;
          const xw = {
            layer: Sw,
            root: ww,
            order: Sw.order
          };
          ow && !Ow(xw, ow) || (ow = xw)
        }
        Sw = ow, Cw = xw, Hw = (0, Kw.d)();
        for (const sw of vw)(0, Kw.i)(sw);
        return Sw
      },
      mw = () => {
        const ww = bw();
        return !(null === ww || void 0 === ww || !ww.layer.close) && (ww.layer.close(), Cw = null, !0)
      }
  },
  13611: (ww, dw, xw) => {
    function sw(ww, dw) {
      return 0 === ww.length ? 0 : ww[Math.min(ww.length - 1, Math.floor(dw * ww.length))]
    }

    function Kw(ww) {
      return ww.toFixed(1)
    }
    xw.d(dw, {
      c: () => Kw,
      g: () => sw
    })
  },
  13603: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => Dw,
      F: () => Aw,
      H: () => Uw,
      I: () => mw,
      d: () => tw,
      h: () => Yw,
      j: () => Iw,
      k: () => uw,
      n: () => Mw,
      o: () => jw,
      s: () => qw,
      t: () => Ew,
      w: () => nw,
      z: () => Vw
    });
    var sw = xw(17),
      Kw = xw(13607),
      ow = xw(13611),
      vw = xw(2482);
    const Ow = 40;
    let Ww = !1,
      Sw = null,
      Cw = null,
      Hw = 0;

    function bw() {
      let ww = 0;
      return dw => {
        ww >= Ow || (ww++, (0, vw.h)("frame", `${dw} at ${(0,ow.c)(performance.now())} ms${ww===Ow?" (last of these lines)":""}`))
      }
    }

    function mw() {
      if (Hw = 0, Ww) return;
      Ww = !0, document.hidden && (Sw = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Sw = performance.now(), Cw = null) : Cw = performance.now()
      }));
      const ww = bw();
      sw.m.subscribe("cameraZoomSet", (dw => {
        0 === Hw && dw > 0 ? ww(`zoom left first person (to ${dw.toFixed(1)})`) : Hw > 0 && 0 === dw && ww("zoom back to first person"), Hw = dw
      }));
      const dw = bw(),
        xw = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Kw, ow] of Object.entries(xw)) sw.m.subscribe(Kw, (() => {
        dw(`emote wheel asked for (${ow})`)
      }))
    }

    function Dw(ww, dw, xw) {
      (0, vw.m)("frame") && (0, vw.h)("frame", `${ww} prewarm ${dw} after ${Math.round(xw)} ms, at ${(0,ow.c)(performance.now())} ms`)
    }

    function Yw(ww, dw) {
      (0, vw.m)("frame") && (0, vw.h)("frame", `chat effect prewarm scope ${ww}, worn in the room: [${dw.join(", ")}], at ${(0,ow.c)(performance.now())} ms`)
    }

    function tw(ww, dw, xw) {
      if ((0, vw.m)("frame")) {
        const sw = "menu" === xw ? "for the menu's tiles" : "for a player present";
        (0, vw.h)("frame", `chat effect prewarm drew ${ww} ${sw} after ${Math.round(dw)} ms, at ${(0,ow.c)(performance.now())} ms`)
      }
    }

    function Mw(ww, dw, xw) {
      (0, vw.m)("frame") && (0, vw.h)("frame", `emote wheel drawn closed (opacity ${xw}) ${ww} after ${Math.round(dw)} ms, at ${(0,ow.c)(performance.now())} ms`)
    }

    function nw(ww, dw, xw) {
      (0, vw.m)("frame") && (0, vw.h)("frame", `join wait prewarm ${ww} ${dw} after ${Math.round(xw)} ms, at ${(0,ow.c)(performance.now())} ms`)
    }

    function Vw() {
      (0, vw.m)("frame") && (0, vw.h)("frame", `join wait prewarm off (joinWarm=off), at ${(0,ow.c)(performance.now())} ms`)
    }

    function Iw() {
      (0, vw.m)("frame") && (0, vw.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ow.c)(performance.now())} ms`)
    }
    const Nw = 1e3,
      Pw = 5e3,
      yw = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Ew(ww) {
      var dw;
      yw.watching && (yw.frames++, yw.longestMs = Math.max(yw.longestMs, ww), null !== (dw = pw) && void 0 !== dw && dw.tailOver && hw())
    }
    let fw = "unknown",
      Jw = null,
      pw = null,
      Tw = 0;

    function Uw(ww) {
      fw = ww
    }

    function iw(ww) {
      return ww.join(",")
    }
    let aw = null;

    function Aw(ww) {
      aw = ww
    }

    function jw(ww, dw) {
      Jw = {
        atMs: performance.now(),
        by: ww,
        slots: iw(dw)
      }
    }

    function hw() {
      var ww;
      const dw = pw;
      if (null === dw) return;
      pw = null, null !== dw.timer && clearTimeout(dw.timer);
      const {
        longestMs: xw,
        frames: sw
      } = yw;
      yw.watching = !1;
      const Kw = performance.now(),
        Ww = null !== (ww = dw.closedMs) && void 0 !== ww ? ww : Kw,
        Sw = `to ${Math.round(Kw-Ww)} ms after its close ${Math.round(Ww-dw.openedMs)} ms in`,
        Cw = 0 === sw ? "no drawn frames counted" : `longest frame ${(0,ow.c)(xw)} ms of ${sw}`;
      Tw++, (0, vw.h)("frame", `${dw.text}; ${Cw} ${Sw}${Tw===Ow?" (last of these lines)":""}`)
    }

    function qw(ww, dw, xw) {
      var sw;
      if (null === (sw = aw) || void 0 === sw || sw(null === Jw ? null : performance.now() - Jw.atMs), null !== pw && null === pw.closedMs) return;
      if (hw(), !(0, vw.m)("frame") || Tw >= Ow) return;
      const Ww = performance.now(),
        Hw = (0, Kw.b)(),
        bw = [`emote wheel opened (${ww}) at ${(0,ow.c)(Ww)} ms`];
      null === Jw ? bw.push("never drawn before", null === Hw ? "no render loss" : "a render loss before") : bw.push(`last drawn ${Math.round(Ww-Jw.atMs)} ms before (${Jw.by})`, Jw.slots === iw(dw) ? "slots same" : "slots changed", null !== Hw && Hw >= Jw.atMs ? "a render loss since" : "no render loss since"), bw.push(xw ? "face drawn afresh" : "face same", function(ww) {
        return null === Sw ? "page not hidden since the frame topic started" : null === Cw ? `page hidden ${Math.round(ww-Sw)} ms before, not shown since` : `page last hidden ${Math.round(ww-Sw)} ms before (for ${Math.round(Cw-Sw)} ms)`
      }(Ww), `backend ${fw}`), pw = {
        openedMs: Ww,
        closedMs: null,
        tailOver: !1,
        text: bw.join(", "),
        timer: null
      }, yw.longestMs = 0, yw.frames = 0, yw.watching = !0
    }

    function uw(ww) {
      jw("open", ww);
      const dw = pw;
      null !== dw && null === dw.closedMs && (dw.closedMs = performance.now(), dw.timer = setTimeout((() => {
        dw.tailOver = !0, dw.timer = setTimeout(hw, Pw)
      }), Nw))
    }
  },
  13490: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Kw
    });
    var sw = xw(17);
    const Kw = "localBlockBroken";

    function ow() {
      return {
        onPlayerChangeBlock(ww, dw, xw, ow, vw, Ow) {
          "Air" === Ow && sw.m.Mb(Kw)
        }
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
  13472: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw
    });
    var sw = xw(1622);

    function Kw(ww, dw) {
      var xw, Kw;
      try {
        const xw = (0, sw.b)();
        if ("function" === typeof xw) {
          const sw = new xw(ww, dw);
          if (sw.type === ww) return sw
        }
      } catch {}
      const ow = document.createEvent("Event");
      return ow.initEvent(ww, null !== (xw = null === dw || void 0 === dw ? void 0 : dw.bubbles) && void 0 !== xw && xw, null !== (Kw = null === dw || void 0 === dw ? void 0 : dw.cancelable) && void 0 !== Kw && Kw), ow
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
  12988: (ww, dw, xw) => {
    var sw = {
      "./nintendo/A.svg": 12993,
      "./nintendo/B.svg": 12998,
      "./nintendo/Down.svg": 13007,
      "./nintendo/Home.svg": 13009,
      "./nintendo/LB.svg": 13014,
      "./nintendo/LS.svg": 13019,
      "./nintendo/LT.svg": 13026,
      "./nintendo/Left.svg": 13032,
      "./nintendo/LeftStick.svg": 13034,
      "./nintendo/Menu.svg": 13043,
      "./nintendo/RB.svg": 13050,
      "./nintendo/RS.svg": 13053,
      "./nintendo/RT.svg": 13055,
      "./nintendo/Right.svg": 13059,
      "./nintendo/RightStick.svg": 13061,
      "./nintendo/Up.svg": 13070,
      "./nintendo/View.svg": 13075,
      "./nintendo/X.svg": 13077,
      "./nintendo/Y.svg": 13083,
      "./playstation/A.svg": 13085,
      "./playstation/B.svg": 13090,
      "./playstation/Down.svg": 13094,
      "./playstation/Home.svg": 13098,
      "./playstation/LB.svg": 13102,
      "./playstation/LS.svg": 13111,
      "./playstation/LT.svg": 13115,
      "./playstation/Left.svg": 13123,
      "./playstation/LeftStick.svg": 13126,
      "./playstation/Menu.svg": 13130,
      "./playstation/RB.svg": 13138,
      "./playstation/RS.svg": 13143,
      "./playstation/RT.svg": 13145,
      "./playstation/Right.svg": 13149,
      "./playstation/RightStick.svg": 13157,
      "./playstation/Up.svg": 13166,
      "./playstation/View.svg": 13174,
      "./playstation/X.svg": 13183,
      "./playstation/Y.svg": 13187,
      "./steamdeck/A.svg": 13193,
      "./steamdeck/B.svg": 13199,
      "./steamdeck/Down.svg": 13208,
      "./steamdeck/Home.svg": 13211,
      "./steamdeck/LB.svg": 13216,
      "./steamdeck/LS.svg": 13218,
      "./steamdeck/LT.svg": 13223,
      "./steamdeck/Left.svg": 13228,
      "./steamdeck/LeftStick.svg": 13234,
      "./steamdeck/Menu.svg": 13239,
      "./steamdeck/RB.svg": 13241,
      "./steamdeck/RS.svg": 13244,
      "./steamdeck/RT.svg": 13247,
      "./steamdeck/Right.svg": 13255,
      "./steamdeck/RightStick.svg": 13264,
      "./steamdeck/Up.svg": 13267,
      "./steamdeck/View.svg": 13274,
      "./steamdeck/X.svg": 13278,
      "./steamdeck/Y.svg": 13281,
      "./xbox/A.svg": 13289,
      "./xbox/B.svg": 13295,
      "./xbox/Down.svg": 13298,
      "./xbox/Home.svg": 13303,
      "./xbox/LB.svg": 13312,
      "./xbox/LS.svg": 13320,
      "./xbox/LT.svg": 13329,
      "./xbox/Left.svg": 13338,
      "./xbox/LeftStick.svg": 13344,
      "./xbox/Menu.svg": 13346,
      "./xbox/RB.svg": 13352,
      "./xbox/RS.svg": 13361,
      "./xbox/RT.svg": 13363,
      "./xbox/Right.svg": 13371,
      "./xbox/RightStick.svg": 13380,
      "./xbox/Up.svg": 13383,
      "./xbox/View.svg": 13391,
      "./xbox/X.svg": 13396,
      "./xbox/Y.svg": 13399
    };

    function Kw(ww) {
      var dw = ow(ww);
      return xw(dw)
    }

    function ow(ww) {
      if (!xw.o(sw, ww)) {
        var dw = new Error("Cannot find module '" + ww + "'");
        throw dw.code = "MODULE_NOT_FOUND", dw
      }
      return sw[ww]
    }
    Kw.keys = function() {
      return Object.keys(sw)
    }, Kw.resolve = ow, ww.exports = Kw, Kw.id = 12988
  },
  12993: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12998: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13007: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13009: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13014: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13019: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13026: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13032: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13034: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13043: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13050: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13053: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13055: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13059: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13061: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13070: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13075: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13077: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13083: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13085: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13090: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13094: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13098: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13102: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13111: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13115: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13123: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13126: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13130: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13138: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13143: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13145: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13149: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13157: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13166: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13174: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13183: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13187: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13193: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13199: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13208: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13211: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13216: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13218: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13223: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13228: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13234: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13239: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13241: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13244: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13247: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13255: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13264: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13267: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13274: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13278: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13281: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13289: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13295: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13298: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13303: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13312: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13320: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13329: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13338: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13344: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13346: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13352: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13361: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13363: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13371: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13380: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13383: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13391: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13396: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13399: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);