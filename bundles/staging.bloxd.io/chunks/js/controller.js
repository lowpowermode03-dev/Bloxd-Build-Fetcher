export const id = 37;
export const ids = [37];
export const modules = {
  12602: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      g: () => aI,
      h: () => KI,
      l: () => fI
    });
    var AI = eI(2562);

    function XI() {
      var II, LI;
      return null !== (II = null === (LI = AI.c.get("_spectatorHud")) || void 0 === LI ? void 0 : LI.watchingId) && void 0 !== II ? II : null
    }

    function aI() {
      return null !== XI()
    }

    function KI(II) {
      return function() {
        aI() || II(...arguments)
      }
    }

    function SI(II, LI) {
      if (null === II || void 0 === II) return !1;
      const eI = XI();
      return null === eI ? LI(II) : `${II}` === `${eI}`
    }

    function fI(II) {
      let LI = XI();
      return AI.c.subscribe("_spectatorHud", (() => {
        const eI = XI();
        eI !== LI && (LI = eI, II(eI))
      }))
    }
  },
  12054: (II, LI, eI) => {
    eI.d(LI, {
      A: () => vI,
      d: () => KI,
      h: () => XI,
      i: () => aI,
      k: () => TI,
      n: () => yI,
      r: () => GI,
      v: () => SI,
      w: () => AI,
      y: () => HI
    });
    const AI = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      XI = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: AI
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      aI = {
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
      KI = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      SI = II => {
        var LI;
        return null !== (LI = KI.find((LI => LI.includes(II)))) && void 0 !== LI ? LI : [II]
      },
      fI = Object.fromEntries(XI.flatMap((II => {
        let {
          group: LI,
          actions: eI
        } = II;
        return eI.map((II => [II, LI]))
      }))),
      GI = II => fI[II],
      uI = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      yI = II => {
        var LI;
        return [GI(II), ...null !== (LI = uI[II]) && void 0 !== LI ? LI : []]
      },
      TI = new Set(["menu", "inventory", "keyboard"]),
      HI = {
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
      vI = new Set(["forward", "backward", "left", "right"])
  },
  12047: (II, LI, eI) => {
    eI.d(LI, {
      A: () => nI,
      C: () => mI,
      F: () => pI,
      J: () => sI,
      K: () => uI,
      N: () => UI,
      O: () => lI,
      e: () => hI,
      g: () => dI,
      k: () => TI,
      m: () => HI,
      q: () => DI,
      s: () => FI,
      t: () => WI,
      w: () => zI
    });
    var AI = eI(12054),
      XI = eI(12063),
      aI = eI(12013),
      KI = eI(12083);
    const SI = II => {
        var LI, eI;
        return null !== (LI = null === (eI = AI.d.find((LI => {
          let [eI] = LI;
          return eI === II
        }))) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : II
      },
      fI = (II, LI) => {
        var eI;
        const XI = SI(LI);
        return null !== (eI = II[XI]) && void 0 !== eI ? eI : AI.i[XI]
      },
      GI = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((II => {
        let [LI, eI] = II;
        return [
          [LI, eI],
          [eI, LI]
        ]
      }))),
      uI = (II, LI) => null !== II && void 0 !== II ? II : "nintendo" === LI,
      yI = II => uI((0, XI.h)().swapConfirmBack, (0, XI.k)()) && GI.get(II) || II,
      TI = II => fI((0, XI.h)().bindings, yI(II)),
      HI = II => AI.i[SI(yI(II))],
      vI = Object.keys(AI.i),
      cI = II => "gameplay" === (0, AI.r)(II) ? ["gameplay"] : (0, AI.n)(II),
      JI = (II, LI) => {
        const eI = cI(LI);
        return cI(II).some((II => eI.includes(II)))
      },
      BI = (II, LI, eI) => {
        const XI = fI(II, LI),
          KI = new Set((0, AI.v)(LI)),
          GI = [...KI];
        for (let AI = GI.pop(); AI; AI = GI.pop())
          for (const LI of vI) {
            const aI = fI(II, LI);
            KI.has(LI) || aI !== eI && aI !== XI || !JI(AI, LI) || (KI.add(LI), GI.push(LI))
          }
        const uI = {
          ...II
        };
        for (const yI of KI) {
          const LI = fI(II, yI) === XI ? eI : XI,
            KI = (0, AI.n)(yI).some((II => AI.k.has(II)));
          if ((0, aI.E)(LI) && KI) return null;
          uI[SI(yI)] = LI
        }
        for (const aI of Object.keys(uI)) uI[aI] === AI.i[aI] && delete uI[aI];
        return uI
      },
      hI = (II, LI) => null !== BI((0, XI.h)().bindings, yI(II), LI),
      pI = (II, LI) => {
        if (TI(II) === LI) return !0;
        const eI = BI((0, XI.h)().bindings, yI(II), LI);
        return !!eI && ((0, XI.l)({
          bindings: eI
        }), !0)
      },
      zI = (II, LI) => {
        const eI = (0, AI.v)(LI);
        return vI.filter((LI => SI(LI) === LI && !eI.includes(LI) && fI(II, yI(LI)) !== TI(LI)))
      },
      dI = ["southpaw", "triggersSwapped"],
      CI = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      wI = II => Object.keys(CI[II]),
      mI = (II, LI) => "southpaw" === II ? LI.swapSticks : wI(II).every((eI => fI(LI.bindings, eI) === CI[II][eI])),
      UI = (II, LI) => {
        const eI = (0, XI.h)();
        let aI = eI.bindings;
        for (const XI of wI(II)) {
          const eI = LI ? CI[II][XI] : AI.i[XI];
          if (aI = BI(aI, XI, eI), !aI) return !1
        }
        return (0, XI.l)({
          swapSticks: "southpaw" === II ? LI : eI.swapSticks,
          bindings: aI
        }), !0
      },
      sI = () => {
        (0, XI.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      WI = () => (0, XI.h)().swapSticks ? "RightStick" : "LeftStick",
      FI = () => (0, XI.h)().swapSticks ? "LeftStick" : "RightStick",
      lI = II => (0, XI.h)().swapSticks && (0, aI.E)(II),
      nI = II => lI(II) ? WI() : FI(),
      DI = II => {
        if (AI.A.has(II)) return WI();
        const LI = AI.y[II];
        return LI && ("leaderboard" !== LI || (0, KI.d)(II, (0, KI.c)())) ? TI(LI) : null
      }
  },
  12003: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ControllerCategory: () => JS,
      ControllerGlyph: () => pX,
      ControllerRoot: () => cK,
      PadLobbyShortcuts: () => OK,
      PadSneakChip: () => CK,
      PadTooltip: () => mK,
      attachPressToContinue: () => EK,
      getBoundButton: () => uI.k,
      getControllerSettings: () => TI.h,
      getGlyphForNoaAction: () => uI.q,
      getInventoryCursorState: () => hS,
      getMenuShortcutButton: () => Pe,
      getPadGlyphIconName: () => pK,
      getPadGlyphIconUrl: () => zK,
      getPadRepeatTiming: () => cI.g,
      handOverPadFocus: () => zS,
      hasActivePad: () => BS,
      isPadSteppingSlots: () => pS
    });
    const AI = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var XI = eI(1438),
      aI = eI(1794),
      KI = eI(12008),
      SI = eI(97),
      fI = eI(26),
      GI = eI(29),
      uI = eI(12047),
      yI = eI(12086),
      TI = eI(12063),
      HI = eI(12092),
      vI = eI(12013),
      cI = eI(12521),
      JI = eI(12524),
      BI = eI(2191);
    const hI = (II, LI, eI) => Math.max(LI, Math.min(eI, II)),
      pI = II => Math.min(II.width, II.height) / 720,
      zI = II => Math.max(.15, II);
    class dI {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(II, LI) {
        const eI = Math.hypot(II.x, II.y) >= (II => Math.max(.3, II))(LI);
        return this.locked ? (this.locked = eI, !1) : eI
      }
    }
    const CI = (II, LI) => {
        const eI = hI(LI.dtMs, 0, 100),
          AI = eI / 1e3,
          XI = pI(LI.viewport) * (LI.cursorSpeedPercent / 100),
          aI = (0, vI.l)(LI.stick, zI(LI.moveDeadzone)),
          KI = Math.hypot(aI.x, aI.y),
          SI = ((II, LI, eI) => {
            if (LI < .3) return 0;
            const AI = eI / 350;
            return LI >= .85 ? Math.min(1, II + AI) : Math.max(0, II - AI)
          })(II.speedRamp, KI, eI);
        let fI = II.x,
          GI = II.y;
        if (KI > 0) {
          const II = .45 + .55 * SI,
            eI = LI.context.overInteractive ? .45 : 1,
            uI = 1400 * (II => {
              const LI = hI(II, 0, 1);
              return .3 * LI + .7 * LI * LI
            })(KI) * XI * II * eI;
          fI += aI.x / KI * uI * AI, GI += aI.y / KI * uI * AI
        }
        const uI = Math.hypot(LI.dpad.x, LI.dpad.y);
        if (uI > 0) {
          const II = 500 * XI;
          fI += LI.dpad.x / uI * II * AI, GI += LI.dpad.y / uI * II * AI
        }
        const yI = LI.context.magnetTarget;
        if (yI && KI < .3 && 0 === uI) {
          const II = ((II, LI, eI, AI, XI) => {
            const aI = LI.x - II.x,
              KI = LI.y - II.y,
              SI = Math.hypot(aI, KI);
            if (0 === SI) return {
              x: 0,
              y: 0
            };
            const fI = Math.min(SI, XI * (1 - AI / .3));
            let GI = aI / SI * fI,
              uI = KI / SI * fI;
            if (AI > 0) {
              const II = eI.x / AI,
                LI = eI.y / AI,
                XI = GI * II + uI * LI;
              XI < 0 && (GI -= XI * II, uI -= XI * LI)
            }
            return {
              x: GI,
              y: uI
            }
          })({
            x: fI,
            y: GI
          }, yI, aI, KI, 120 * pI(LI.viewport) * AI);
          fI += II.x, GI += II.y
        }
        return {
          x: hI(fI, 0, Math.max(0, LI.viewport.width - 1)),
          y: hI(GI, 0, Math.max(0, LI.viewport.height - 1)),
          speedRamp: SI
        }
      },
      wI = II => {
        const LI = (0, vI.l)(II, .2);
        return 0 !== LI.x || 0 !== LI.y
      },
      mI = (II, LI) => {
        const eI = (0, vI.l)(II, .2),
          AI = Math.hypot(eI.x, eI.y);
        if (0 === AI) return {
          x: 0,
          y: 0
        };
        const XI = AI * AI * 1600,
          aI = hI(LI, 0, 100) / 1e3;
        return {
          x: eI.x / AI * XI * aI,
          y: eI.y / AI * XI * aI
        }
      },
      UI = (II, LI) => "y" === LI ? II.scrollHeight > II.clientHeight + 1 : II.scrollWidth > II.clientWidth + 1,
      sI = (II, LI) => {
        if (!UI(II, LI)) return !1;
        const eI = getComputedStyle(II),
          AI = "y" === LI ? eI.overflowY : eI.overflowX;
        return "auto" === AI || "scroll" === AI
      },
      WI = (II, LI, eI) => {
        for (let aI = II instanceof HTMLElement ? II : null !== (AI = null === II || void 0 === II ? void 0 : II.parentElement) && void 0 !== AI ? AI : null; aI; aI = aI.parentElement) {
          var AI;
          if (sI(aI, LI)) return aI;
          if (aI === eI) return null
        }
        if (eI) return null;
        const XI = document.scrollingElement;
        return XI instanceof HTMLElement && UI(XI, LI) ? XI : null
      },
      FI = new WeakMap,
      lI = (II, LI) => {
        const eI = performance.now(),
          AI = FI.get(II);
        if (AI && AI.axis === LI && eI - AI.atMs < 500 && (!AI.container || AI.container.isConnected)) return AI.container;
        const XI = nI(II, LI);
        return FI.set(II, {
          axis: LI,
          atMs: eI,
          container: XI
        }), XI
      },
      nI = (II, LI) => {
        let eI = sI(II, LI) ? II : null,
          AI = eI ? eI.clientWidth * eI.clientHeight : 0;
        for (const XI of II.querySelectorAll("*")) {
          const II = XI.clientWidth * XI.clientHeight;
          II > AI && sI(XI, LI) && (eI = XI, AI = II)
        }
        return eI
      },
      DI = (II, LI, eI) => "y" === LI ? eI < 0 ? II.scrollTop > 0 : II.scrollTop + II.clientHeight < II.scrollHeight - 1 : eI < 0 ? II.scrollLeft > 0 : II.scrollLeft + II.clientWidth < II.scrollWidth - 1,
      OI = (II, LI, eI) => {
        "y" === LI ? II.scrollBy({
          top: eI,
          behavior: "instant"
        }) : II.scrollBy({
          left: eI,
          behavior: "instant"
        })
      },
      MI = II => {
        if (!II || II === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const LI = II.getBoundingClientRect(),
          eI = Math.max(0, LI.left),
          AI = Math.max(0, LI.top);
        return new DOMRect(eI, AI, Math.min(window.innerWidth, LI.right) - eI, Math.min(window.innerHeight, LI.bottom) - AI)
      },
      NI = (II, LI) => II.left < LI.right && LI.left < II.right && II.top < LI.bottom && LI.top < II.bottom;
    var ZI = eI(73),
      jI = eI(1309),
      QI = eI.n(jI),
      iI = eI(1336);
    let VI = 0,
      EI = !1;
    class xI {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(II) {
        this.element = II, this.shownKey = "", this.gap = null
      }
      show(II) {
        const LI = this.element;
        if (!LI) return;
        const eI = II ? this.keepOnScreen(LI, II) : null,
          AI = eI ? `${eI.left},${eI.top},${eI.width},${eI.height}` : "";
        if (AI === this.shownKey) return;
        const XI = "" === this.shownKey;
        this.shownKey = AI, LI.classList.toggle("Visible", null !== eI), eI && (LI.classList.toggle("Snap", XI), LI.style.width = `${eI.width}px`, LI.style.height = `${eI.height}px`, LI.style.transform = `translate(${eI.left}px, ${eI.top}px)`, XI && (LI.offsetWidth, LI.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(II, LI) {
        var eI;
        const AI = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!EI){EI=!0;const II=document.createElement("div");II.setAttribute("aria-hidden","true"),II.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(II),new ResizeObserver((()=>{VI++})).observe(II)}return String(VI)})()}`;
        (null === (eI = this.gap) || void 0 === eI ? void 0 : eI.key) !== AI && (this.gap = {
          px: parseFloat(getComputedStyle(II).paddingLeft) || 0,
          key: AI
        });
        const XI = this.gap.px + 2,
          aI = Math.max(LI.left, XI),
          KI = Math.max(LI.top, XI),
          SI = Math.min(LI.left + LI.width, window.innerWidth - XI),
          fI = Math.min(LI.top + LI.height, window.innerHeight - XI);
        return SI <= aI || fI <= KI ? LI : {
          left: aI,
          top: KI,
          width: SI - aI,
          height: fI - KI
        }
      }
    }
    const YI = II => {
      let {
        placer: LI,
        className: eI
      } = II;
      const AI = (0, ZI.useCallback)((II => {
        LI.setElement(II)
      }), [LI]);
      return (0, iI.jsx)("div", {
        ref: AI,
        className: QI()("PadReticle", eI),
        "aria-hidden": !0
      })
    };
    var rI = eI(12526);
    const RI = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const qI = new class {
      constructor() {
        this.state = RI, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(II) {
        if (LI = this.state, eI = II, (LI.visible || eI.visible) && (LI.visible !== eI.visible || LI.x !== eI.x || LI.y !== eI.y || LI.pressed !== eI.pressed)) {
          var LI, eI;
          this.state = II;
          for (const LI of this.listeners) LI(II)
        }
      }
      hide() {
        this.set(RI)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    };
    var tI = eI(12540);
    const gI = (II, LI) => {
        let {
          kind: eI,
          holding: AI,
          hasPress: XI,
          hasBack: aI,
          slotHasItem: KI
        } = LI;
        switch (II) {
          case "primary":
            return "slot" === eI ? "slotPrimary" : "recipe" === eI || "button" === eI ? XI ? "pressPrimary" : "click" : "textField" === eI ? "openKeyboard" : null;
          case "secondary":
            return "slot" === eI ? "slotSecondary" : "button" !== eI && "recipe" !== eI || !XI ? null : "pressSecondary";
          case "quickMove":
            return "slot" === eI && KI ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === eI && KI && !AI ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return AI ? "cancel" : aI ? "pressBack" : "close"
        }
      },
      PI = II => {
        const LI = [];
        if (II.hotbarPicking) return LI.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), LI.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), LI;
        if (II.holding) "slot" === II.kind ? (LI.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), LI.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === II.kind && LI.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), LI.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), LI.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), II.openButtonCloses && LI.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var eI;
          "slot" === II.kind && II.slotHasItem ? (LI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), LI.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), LI.push({
            actions: ["inventoryQuickMove"],
            labelKey: II.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), LI.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), LI.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== II.kind && "recipe" !== II.kind || !II.pressHints ? "button" === II.kind || "recipe" === II.kind ? LI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === II.kind && LI.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (II.pressHints.primary && LI.push({
            actions: ["inventoryPrimary"],
            labelKey: II.pressHints.primary
          }), II.pressHints.secondary && LI.push({
            actions: ["inventorySecondary"],
            labelKey: II.pressHints.secondary
          }));
          const AI = null === (eI = II.pressHints) || void 0 === eI ? void 0 : eI.back;
          AI && LI.push({
            actions: ["inventoryClose"],
            labelKey: AI
          });
          const XI = [];
          II.openButtonCloses && XI.push("inventory"), AI || XI.push("inventoryClose"), XI.length > 0 && LI.push({
            actions: XI,
            labelKey: "inventoryClose"
          })
        }
        return LI.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), II.hasCategories ? LI.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : II.hasList && LI.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), LI
      };
    var bI = eI(12544),
      kI = eI(3084);
    class oI {
      constructor(II) {
        this.probes = II, this.byContainer = new Map, this.byParent = new Map
      }
      find(II, LI) {
        const eI = WI(II, "y", LI);
        if (!eI) return null;
        let AI = this.byContainer.get(eI);
        return AI || (this.probes.push({
          element: eI,
          rect: AL(eI.getBoundingClientRect())
        }), AI = {
          container: eI,
          box: MI(eI),
          group: eL(eI)
        }, this.byContainer.set(eI, AI)), AI
      }
      findForParent(II, LI) {
        let eI = this.byParent.get(II);
        return void 0 === eI && (eI = this.find(II, LI), this.byParent.set(II, eI)), eI
      }
    }
    const IL = new WeakMap;
    let LL = 0;
    const eL = II => {
        let LI = IL.get(II);
        return LI || (LI = "el:" + LL++, IL.set(II, LI)), LI
      },
      AL = II => ({
        left: II.left,
        top: II.top,
        width: II.width,
        height: II.height
      }),
      XL = II => II.width > 0 && II.height > 0,
      aL = (II, LI) => XL(II) && II.left + II.width > 0 && II.top + II.height > 0 && II.left < LI.width && II.top < LI.height,
      KL = (II, LI, eI) => {
        const AI = II.top + II.height / 2;
        return aL(II, LI) && (!eI || AI >= eI.top && AI <= eI.bottom)
      },
      SL = II => ({
        x: II.left + II.width / 2,
        y: II.top + II.height / 2
      }),
      fL = (II, LI, eI) => II < 0 ? eI >= 0 ? 0 : LI - 1 : ((II + eI) % LI + LI) % LI,
      GL = II => "Left" === II || "Right" === II,
      uL = (II, LI, eI) => {
        const AI = GL(eI),
          XI = AI ? II.top : II.left,
          aI = AI ? II.height : II.width,
          KI = AI ? LI.top : LI.left,
          SI = AI ? LI.height : LI.width,
          fI = Math.max(0, Math.max(KI - (XI + aI), XI - (KI + SI)));
        return aI > 1.5 * SI ? {
          gap: fI,
          offset: Math.max(0, KI - XI) + .1 * Math.max(0, XI - KI)
        } : {
          gap: fI,
          offset: Math.abs(KI + SI / 2 - (XI + aI / 2))
        }
      },
      yL = (II, LI, eI) => {
        const AI = ((II, LI, eI) => {
          const AI = SL(II),
            XI = SL(LI),
            aI = GL(eI) ? Math.min(II.width, LI.width) / 4 : Math.min(II.height, LI.height) / 4;
          switch (eI) {
            case "Right":
              return XI.x - AI.x >= aI ? Math.max(0, LI.left - (II.left + II.width)) : null;
            case "Left":
              return AI.x - XI.x >= aI ? Math.max(0, II.left - (LI.left + LI.width)) : null;
            case "Down":
              return XI.y - AI.y >= aI ? Math.max(0, LI.top - (II.top + II.height)) : null;
            case "Up":
              return AI.y - XI.y >= aI ? Math.max(0, II.top - (LI.top + LI.height)) : null
          }
        })(II, LI, eI);
        if (null === AI) return null;
        const XI = uL(II, LI, eI);
        return AI + 3 * XI.gap + .5 * XI.offset
      },
      TL = (II, LI) => LI.visible || null !== LI.scrollGroup && LI.scrollGroup === II.scrollGroup,
      HL = (II, LI, eI, AI) => {
        let XI = null,
          aI = 1 / 0;
        for (const KI of LI) {
          if (KI.key === II.key || !TL(II, KI) || !AI(KI)) continue;
          const LI = yL(II.rect, KI.rect, eI);
          null !== LI && LI < aI && (XI = KI, aI = LI)
        }
        return XI
      },
      vL = (II, LI, eI) => {
        const AI = HL(II, LI, eI, (() => !0));
        if (!AI || GL(eI) || null === II.scrollGroup || AI.scrollGroup === II.scrollGroup) return AI;
        const XI = HL(II, LI, eI, (LI => 0 === uL(II.rect, LI.rect, eI).gap));
        return null !== XI && void 0 !== XI ? XI : AI
      },
      cL = (II, LI, eI) => {
        let AI = null,
          XI = 1 / 0;
        for (const aI of LI) {
          if (!aI.visible || eI && !eI(aI)) continue;
          const LI = SL(aI.rect),
            KI = Math.hypot(LI.x - II.x, LI.y - II.y);
          KI < XI && (AI = aI, XI = KI)
        }
        return AI
      },
      JL = II => {
        const {
          rect: LI,
          clip: eI
        } = II;
        if (!eI) return LI;
        const AI = Math.max(LI.left, eI.left),
          XI = Math.max(LI.top, eI.top);
        return {
          left: AI,
          top: XI,
          width: Math.min(LI.left + LI.width, eI.left + eI.width) - AI,
          height: Math.min(LI.top + LI.height, eI.top + eI.height) - XI
        }
      },
      BL = (II, LI) => LI.x >= II.left && LI.x < II.left + II.width && LI.y >= II.top && LI.y < II.top + II.height,
      hL = (II, LI) => {
        let eI = null,
          AI = 1 / 0;
        for (const XI of LI) {
          const LI = JL(XI);
          (XI.visible || XI.clip) && BL(LI, II) && (LI.width * LI.height < AI && (eI = XI, AI = LI.width * LI.height))
        }
        return eI
      },
      pL = II => {
        let LI = null;
        for (const eI of II) {
          if (!eI.visible) continue;
          if (!LI) {
            LI = eI;
            continue
          }
          const II = Math.min(LI.rect.height, eI.rect.height) / 2,
            AI = eI.rect.top - LI.rect.top;
          (AI < -II || Math.abs(AI) <= II && eI.rect.left < LI.rect.left) && (LI = eI)
        }
        return LI
      },
      zL = (II, LI, eI, AI, XI) => {
        const aI = XI % LI,
          KI = Math.floor(XI / LI);
        return {
          left: II.left + aI * eI,
          top: II.top + KI * AI,
          width: II.width,
          height: II.height
        }
      },
      dL = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      CL = ".LazyLoadedItemWrapper",
      wL = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      mL = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      UL = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      sL = II => II.hasAttribute("data-inven-idx") ? "slot" : II.hasAttribute("data-recipe-key") ? "recipe" : II.hasAttribute("data-craft-ingredient") || (0, kI.o)(II) ? "info" : (0, rI.M)(II) ? "textField" : "button",
      WL = (II, LI) => "slot" === LI ? Number(II.getAttribute("data-inven-idx")) : null,
      FL = II => II.matches(CL) ? II.querySelector(wL) : II,
      lL = II => {
        var LI, eI;
        return {
          element: II,
          recipe: null !== (LI = II && (null === (eI = FL(II)) || void 0 === eI ? void 0 : eI.getAttribute("data-recipe-key"))) && void 0 !== LI ? LI : null
        }
      },
      nL = II => {
        const LI = FL(II);
        if (!LI) return {
          kind: "pending",
          idx: null
        };
        const eI = sL(LI);
        return {
          kind: eI,
          idx: WL(LI, eI)
        }
      },
      DL = II => {
        const LI = [];
        for (const [eI, AI] of mL) {
          II.matches(AI) && LI.push([eI, II]);
          for (const XI of II.querySelectorAll(AI)) LI.push([eI, XI])
        }
        return LI
      },
      OL = (II, LI) => {
        for (const [eI, AI] of II)
          if (AI.contains(LI)) return eI;
        return "other"
      },
      ML = (II, LI, eI, AI, XI, aI, KI, SI) => {
        var fI;
        const GI = II.children,
          uI = AL(GI[0].getBoundingClientRect()),
          yI = [{
            element: GI[0],
            rect: uI
          }];
        if (aI.push(yI[0]), 0 === uI.width || 0 === uI.height) return;
        let TI = 1;
        for (; TI < GI.length && Math.abs(GI[TI].getBoundingClientRect().top - uI.top) < 1;) TI++;
        const HI = II => {
            const LI = {
              element: GI[II],
              rect: AL(GI[II].getBoundingClientRect())
            };
            return aI.push(LI), yI.push(LI), LI.rect
          },
          vI = TI > 1 ? HI(1).left - uI.left : uI.width,
          cI = GI.length > TI ? HI(TI).top - uI.top : uI.height,
          JI = KI.find(II, LI);
        let BI = null;
        if (JI) {
          var hI;
          const {
            container: II,
            box: LI
          } = JI;
          BI = null !== (hI = SI.get(II)) && void 0 !== hI ? hI : null, BI || (BI = {
            top: II.scrollTop,
            left: II.scrollLeft,
            box: LI,
            viewport: AI,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, SI.set(II, BI)), BI.probes.push(...yI)
        }
        const pI = XI.length;
        for (let wI = 0; wI < GI.length; wI++) {
          var zI, dI, CI;
          const II = GI[wI],
            LI = zL(uI, TI, vI, cI, wI),
            aI = II.firstElementChild ? II.querySelector(wL) : null,
            KI = aI ? sL(aI) : "pending";
          XI.push({
            key: eL(II),
            rect: LI,
            panel: eI,
            scrollGroup: null !== (zI = null === JI || void 0 === JI ? void 0 : JI.group) && void 0 !== zI ? zI : null,
            visible: KL(LI, AI, null === JI || void 0 === JI ? void 0 : JI.box),
            clip: null !== (dI = null === JI || void 0 === JI ? void 0 : JI.box) && void 0 !== dI ? dI : null,
            element: II,
            kind: KI,
            idx: aI ? WL(aI, KI) : null,
            scrollContainer: null !== (CI = null === JI || void 0 === JI ? void 0 : JI.container) && void 0 !== CI ? CI : null
          })
        }
        null === (fI = BI) || void 0 === fI || fI.targets.push(...XI.slice(pI))
      },
      NL = II => II instanceof Element && null !== II.closest(CL),
      ZL = II => null !== II.scrollContainer && NL(II.element);
    class jL {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(II, LI, eI, AI) {
        this.latched = {
          source: II,
          focusKey: LI,
          sinceMs: eI,
          hold: {
            id: ++this.presses,
            holdMs: AI
          }
        }
      }
      update(II, LI, eI) {
        const AI = this.latched;
        return AI ? II && LI === AI.focusKey ? eI - AI.sinceMs < AI.hold.holdMs ? null : (this.latched = null, AI.source) : (this.latched = null, null) : null
      }
      getHold() {
        var II, LI;
        return null !== (II = null === (LI = this.latched) || void 0 === LI ? void 0 : LI.hold) && void 0 !== II ? II : null
      }
      reset() {
        this.latched = null
      }
    }
    var QL = eI(12547);
    const iL = {
        kind: "none"
      },
      VL = II => ({
        x: II.clientX,
        y: II.clientY
      }),
      EL = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class xL {
      constructor() {
        this.hovered = iL, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(II, LI, eI, AI, XI) {
        const aI = null !== LI ? {
            kind: "slot",
            idx: LI
          } : eI ? {
            kind: "element",
            element: eI
          } : iL,
          KI = `${XI}|${Math.round(AI.clientX)},${Math.round(AI.clientY)}`,
          SI = (fI = this.hovered, GI = aI, "slot" === fI.kind && "slot" === GI.kind ? fI.idx === GI.idx : "element" === fI.kind && "element" === GI.kind ? fI.element === GI.element : fI.kind === GI.kind);
        var fI, GI;
        if (SI && KI === this.signature) return;
        const uI = !SI || XI !== this.holding || "" === this.signature;
        this.signature = KI, this.holding = XI, this.lastPoint = AI;
        const yI = this.hovered;
        if (this.hovered = aI, "slot" === aI.kind) return this.leaveElement(yI, null, AI), void(uI ? II.hover(aI.idx, AI) : II.moveTo(AI));
        if (SI) return void("element" === aI.kind ? (0, rI.o)(aI.element, aI.element, VL(AI)) : II.hover(null, AI));
        II.hover(null, AI);
        const TI = "element" === aI.kind ? aI.element : null;
        "element" === yI.kind ? (0, rI.o)(yI.element, TI, VL(AI)) : TI && (0, rI.o)(null, TI, VL(AI))
      }
      invalidate() {
        this.signature = ""
      }
      clear(II) {
        const LI = this.hovered;
        this.hovered = iL, this.signature = "", "none" !== LI.kind && (this.leaveElement(LI, null, this.lastPoint), II && "slot" === LI.kind && II.hover(null, this.lastPoint))
      }
      leaveElement(II, LI, eI) {
        "element" === II.kind && (0, rI.o)(II.element, LI, VL(eI))
      }
    }
    class YL {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(II, LI) {
        wI(II) && (this.lastTiltedMs = LI)
      }
      allowsClick(II) {
        return II - this.lastTiltedMs > 150
      }
    }
    class rL {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(II) {
        return 0 !== (0, vI.l)(II, .2).y
      }
      step(II, LI, eI) {
        II !== this.container && (this.container = II, this.remainder = 0);
        const AI = mI(LI, eI).y;
        if (0 === AI) return this.remainder = 0, !1;
        const XI = this.remainder + AI,
          aI = Math.trunc(XI);
        if (this.remainder = XI - aI, 0 === aI) return !1;
        const KI = II.scrollTop;
        return II.scrollTop = KI + aI, II.scrollTop !== KI
      }
      current() {
        var II;
        return null !== (II = this.container) && void 0 !== II && II.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var RL = eI(12554);
    const qL = "[data-pad-inventory-default]",
      tL = ".HotBarGameItemsContainer .InvenItem.Selected",
      gL = {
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
      PL = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      bL = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      kL = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      oL = [...bL, ...kL],
      Ie = () => {
        return II = (0, uI.k)("inventory"), !oL.map(uI.k).includes(II) && !(0, vI.E)(II);
        var II
      },
      Le = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      ee = (II, LI) => {
        const eI = !(null === LI || void 0 === LI || !LI.isHolding());
        return function(II, LI) {
          const eI = II.find((II => II.visible && LI(II)));
          if (eI) return eI;
          for (var AI = arguments.length, XI = new Array(AI > 2 ? AI - 2 : 0), aI = 2; aI < AI; aI++) XI[aI - 2] = arguments[aI];
          for (const KI of XI) {
            const LI = pL(II.filter(KI));
            if (LI) return LI
          }
          return pL(II)
        }(II, (II => {
          const {
            element: LI
          } = II;
          return LI.matches(qL) || null !== LI.querySelector(qL) || LI.matches(tL)
        }), (II => "slot" === II.kind ? eI || null !== II.idx && !(null === LI || void 0 === LI || !LI.hasItemAt(II.idx)) : "recipe" === II.kind || "pending" === II.kind), (II => "slot" === II.kind || "button" === II.kind))
      };
    class Ae {
      constructor() {
        this.set = null, this.observer = new MutationObserver((II => {
          II.some((II => !NL(II.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = II => {
          this.scrolled(II.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const II = [],
              LI = [];
            let eI = !1;
            const AI = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              XI = new Map,
              aI = new oI(LI);
            for (const yI of document.querySelectorAll(dL)) {
              const uI = DL(yI);
              eI ||= null !== yI.querySelector(".CreativeCategoryTab");
              for (const eI of yI.querySelectorAll(`${CL}:first-child`)) {
                const KI = eI.parentElement;
                ML(KI, yI, OL(uI, KI), AI, II, LI, aI, XI)
              }
              for (const eI of yI.querySelectorAll(wL)) {
                var KI, SI, fI, GI;
                if (eI.closest(CL) || eI.closest("[data-pad-ignore]")) continue;
                const TI = null === (KI = eI.parentElement) || void 0 === KI ? void 0 : KI.closest(wL);
                if (TI && yI.contains(TI)) continue;
                const HI = sL(eI),
                  vI = WL(eI, HI);
                if (-1 === vI) continue;
                const cI = AL(eI.getBoundingClientRect());
                LI.push({
                  element: eI,
                  rect: cI
                });
                const JI = aI.findForParent(eI.parentElement, yI),
                  BI = JI && !XI.has(JI.container) ? JI : null;
                (BI ? XL(cI) : aL(cI, AI)) && II.push({
                  key: eL(eI),
                  rect: cI,
                  panel: OL(uI, eI),
                  scrollGroup: null !== (SI = null === BI || void 0 === BI ? void 0 : BI.group) && void 0 !== SI ? SI : null,
                  visible: KL(cI, AI, null === BI || void 0 === BI ? void 0 : BI.box),
                  clip: null !== (fI = null === BI || void 0 === BI ? void 0 : BI.box) && void 0 !== fI ? fI : null,
                  element: eI,
                  kind: HI,
                  idx: vI,
                  scrollContainer: null !== (GI = null === BI || void 0 === BI ? void 0 : BI.container) && void 0 !== GI ? GI : null
                })
              }
            }
            for (const [yI, TI] of XI) TI.holdsOthers = LI.some((II => II.element !== yI && yI.contains(II.element) && !II.element.closest(CL)));
            const uI = new Map;
            for (const yI of II) uI.set(yI.element, yI);
            return {
              targets: II,
              byElement: uI,
              hasCategories: eI,
              probes: LI,
              scrollers: XI
            }
          })(), this.observer.disconnect();
          for (const II of document.querySelectorAll(dL)) this.observer.observe(II, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(II) {
        !this.set || II instanceof Element && ((II, LI) => {
          const eI = II.scrollers.get(LI);
          if (!eI || eI.holdsOthers || LI.scrollLeft !== eI.left) return !1;
          const AI = LI.scrollTop - eI.top;
          if (0 === AI) return !0;
          eI.top = LI.scrollTop;
          for (const XI of eI.probes) XI.rect.top -= AI;
          for (const XI of eI.targets) XI.rect.top -= AI, XI.visible = KL(XI.rect, eI.viewport, eI.box);
          return !0
        })(this.set, II) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((II => {
          return LI = II.rect, eI = II.element.getBoundingClientRect(), !(LI.left === eI.left && LI.top === eI.top && LI.width === eI.width && LI.height === eI.height);
          var LI, eI
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Xe = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(vI.C.map((II => [II, (0, cI.d)(vI.D)]))), this.stickRepeat = new vI.b((0, cI.d)(vI.$)), this.pageUpTimer = (0, cI.d)(vI.X), this.pageDownTimer = (0, cI.d)(vI.X), this.stickGate = new dI, this.pointer = null, this.activePress = null, this.dropLatch = new jL, this.scroller = new rL, this.scrollStickClick = new YL, this.hover = new xL, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new xI, this.targets = new Ae, this.hasCategories = !1, this.wasShowing = !1, this.state = QL.c, this.isActive = () => (0, bI.l)(), this.isShowing = () => "inventory" === yI.c.getActiveConsumerName() && (0, HI.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, bI.h)()), (0, bI.l)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var II;
            this.reopenSlotIdx = null !== (II = this.focused ? nL(this.focused).idx : null) && void 0 !== II ? II : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, bI.r)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = II => {
            (0, SI.unstable_batchedUpdates)((() => {
              this.frame(II)
            }))
          }, this.shouldBlockRealPointer = II => II.isTrusted && !(0, BI.q)(II) && this.isShowing(), this.noteRealPointer = II => {
            II instanceof MouseEvent && II.isTrusted && !(0, BI.q)(II) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = II.clientX, this.lastRealPointer.y = II.clientY)
          }, this.wakePressActs = II => {
            var LI;
            return II === (0, uI.k)("inventoryClose") ? !(null !== (LI = (0, bI.h)()) && void 0 !== LI && LI.isHolding()) : !(II !== (0, uI.k)("inventory") || !Ie()) || ((0, vI.E)(II) ? this.isNavButton(II) : kL.some((LI => (0, uI.k)(LI) === II)))
          }
        }
        frame(II) {
          var LI, eI, AI, XI, aI;
          const KI = (0, bI.h)();
          if (!(0, HI.l)()) return void(this.wasShowing && (this.endInteraction(KI), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), II.wokeDevice && this.focusWakePointer(!(null === KI || void 0 === KI || !KI.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, TI.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const SI = performance.now();
          this.handleNavigation(II, SI), this.handlePanels(II), this.handlePaging(II, SI), this.handleScroll(II), this.handleButtons(II, SI, KI), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const fI = this.ensureFocus(),
            GI = this.focusContext(KI);
          this.ring.show(fI);
          const yI = "slot" === GI.kind ? GI.idx : null,
            vI = null !== (LI = null === (eI = GI.actionElement) || void 0 === eI ? void 0 : eI.querySelector(".DoCraftItem")) && void 0 !== LI ? LI : GI.actionElement;
          this.pointer ? (this.hover.sync(KI, yI, vI, ((II, LI) => {
            const eI = LI ? EL() : 0;
            return {
              clientX: II.x - eI,
              clientY: II.y - eI
            }
          })(this.pointer, GI.holding), GI.holding), qI.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: II.isHeld((0, uI.k)("inventoryPrimary"))
          })) : fI && this.focused && this.hover.sync(KI, yI, vI, ((II, LI) => {
            if (!LI) return {
              clientX: II.left + II.width - 10,
              clientY: II.top + II.height / 2 - 10
            };
            const eI = EL();
            return {
              clientX: II.left + II.width / 2 - eI,
              clientY: II.top + II.height / 2 - eI
            }
          })(fI, GI.holding), GI.holding), this.publishState({
            showing: !0,
            kind: GI.kind,
            holding: GI.holding,
            slotHasItem: GI.slotHasItem,
            pressHints: null !== (AI = null === (XI = GI.press) || void 0 === XI ? void 0 : XI.hints) && void 0 !== AI ? AI : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && ZL(this.focusTarget),
            openButtonCloses: Ie(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === GI.kind && !(null === (aI = GI.actionElement) || void 0 === aI || !aI.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(II) {
          var LI;
          const eI = (0, HI.d)();
          if (!eI) return;
          this.targets.revalidate();
          const AI = this.getTargets().targets;
          this.setFocus(null !== (LI = hL(eI, AI)) && void 0 !== LI ? LI : II ? cL(eI, AI, (II => {
            let {
              rect: LI
            } = II;
            const AI = Math.max(LI.left - eI.x, 0, eI.x - (LI.left + LI.width)),
              XI = Math.max(LI.top - eI.y, 0, eI.y - (LI.top + LI.height));
            return Math.hypot(AI, XI) <= Math.min(LI.width, LI.height) / 2
          })) : null, !1), "cursor" === (0, TI.h)().inventoryNavigation && (this.pointer = {
            x: eI.x,
            y: eI.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const II = this.lastRealPointer;
          if (!II || "keyboardMouse" !== fI.e.get("activeInputDevice")) return;
          const LI = document.elementFromPoint(II.x, II.y);
          LI && (0, rI.o)(null, LI, II)
        }
        endInteraction(II) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const LI of this.dpadTimers.values()) LI.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(II), this.ring.hide(), this.releasePointer(), this.publishState(QL.c)
        }
        getTargets() {
          const II = this.targets.get();
          return this.hasCategories = II.hasCategories, II
        }
        currentTarget() {
          var II;
          return this.focused && null !== (II = this.getTargets().byElement.get(this.focused)) && void 0 !== II ? II : null
        }
        readFocusRect() {
          const II = this.focused;
          if (null === II || void 0 === II || !II.isConnected || !II.closest(dL)) return null;
          const LI = II.getBoundingClientRect();
          return LI.width > 0 && LI.height > 0 ? {
            left: LI.left,
            top: LI.top,
            width: LI.width,
            height: LI.height
          } : null
        }
        ensureFocus() {
          const II = this.readFocusRect();
          if (II || this.pointer) return II;
          const {
            targets: LI,
            byElement: eI
          } = this.getTargets();
          let AI = null,
            XI = !1;
          if (this.lastRect) AI = cL(SL(this.lastRect), LI);
          else {
            var aI, KI;
            const II = ((II, LI) => {
                const eI = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return eI ? ee(II.filter((II => eI.contains(II.element))), LI) : null
              })(LI, (0, bI.h)()),
              SI = LI.find((II => null !== II.idx && II.idx === this.reopenSlotIdx)),
              fI = document.querySelector(tL);
            XI = null !== II || void 0 !== SI, AI = null !== (aI = null !== (KI = null !== II && void 0 !== II ? II : SI) && void 0 !== KI ? KI : fI && eI.get(fI)) && void 0 !== aI ? aI : pL(LI)
          }
          return this.setFocus(AI, XI), this.lastRect
        }
        setFocus(II) {
          let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          II && (this.focused = II.element, this.focusTarget = II, this.panelMemory.set(II.panel, II.element), LI && II.scrollContainer && ((II, LI) => {
            const eI = II.getBoundingClientRect(),
              AI = MI(LI),
              XI = LI.scrollTop;
            return eI.top < AI.top ? LI.scrollTop -= AI.top - eI.top : eI.bottom > AI.bottom && (LI.scrollTop += eI.bottom - AI.bottom), LI.scrollTop !== XI
          })(II.element, II.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, TI.h)().inventoryNavigation) {
              if (this.lastRect) {
                const II = SL(this.lastRect);
                this.pointer = {
                  x: II.x,
                  y: II.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const II = this.lastRect ? SL(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: II.x,
            y: II.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, qI.hide()
        }
        hoverAtPointer() {
          var II;
          const LI = hL(this.pointer, this.getTargets().targets);
          this.focusTarget = LI, (null === LI || void 0 === LI ? void 0 : LI.element) !== this.focused && (this.focused = null !== (II = null === LI || void 0 === LI ? void 0 : LI.element) && void 0 !== II ? II : null, LI && (this.panelMemory.set(LI.panel, LI.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(II, LI) {
          const eI = this.focusTarget,
            AI = eI && (0, TI.h)().cursorMagnetism ? SL(JL(eI)) : null;
          this.pointer = CI(this.pointer, {
            stick: II.leftStick,
            moveDeadzone: (0, TI.h)().moveDeadzone,
            dpad: LI,
            dtMs: II.dtMs,
            cursorSpeedPercent: (0, TI.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: AI
            }
          })
        }
        move(II) {
          this.targets.revalidate();
          const LI = this.currentTarget();
          LI && this.setFocus(vL(LI, this.getTargets().targets, II))
        }
        step(II) {
          const LI = this.pointer;
          if (LI && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((II, LI, eI) => {
            var AI;
            const XI = {
              key: "",
              rect: {
                left: II.x,
                top: II.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (AI = vL(XI, LI, eI)) && void 0 !== AI ? AI : cL(II, LI)
          })(LI, this.getTargets().targets, II));
          this.move(II)
        }
        isNavButton(II) {
          return !bL.some((LI => (0, uI.k)(LI) === II)) && !(II === (0, uI.k)("inventory") && Ie())
        }
        handleNavigation(II, LI) {
          const eI = (0, TI.h)().inventoryNavigation,
            AI = {
              x: 0,
              y: 0
            };
          let XI = null;
          for (const fI of vI.C) {
            const aI = this.isNavButton(fI) && II.isHeld(fI);
            aI && (AI.x += gL[fI].x, AI.y += gL[fI].y), this.dpadTimers.get(fI).update(aI, LI) && "cursor" !== eI && (XI ??= fI)
          }
          const aI = this.stickGate.update(II.leftStick, (0, TI.h)().moveDeadzone);
          if (XI && (this.step(XI), this.stickGate.lock()), "slot" !== eI) {
            const LI = ((II, LI, eI, AI) => "hybrid" !== II ? "cursor" === II : !AI && (LI || eI))(eI, null !== this.pointer, aI, null !== XI);
            return LI && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(II, "cursor" === eI ? AI : {
              x: 0,
              y: 0
            }))
          }
          const KI = (0, vI.l)(II.leftStick, (0, TI.h)().moveDeadzone),
            SI = this.stickRepeat.update(aI ? (0, vI.cb)(KI) : null, LI);
          SI && this.move(SI)
        }
        applyCategoryPlace() {
          const II = this.placeAfterCategory;
          if (!II) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const LI = cL(SL(II.rect), this.getTargets().targets, (LI => LI.scrollGroup === II.scrollGroup));
          this.setFocus(LI, !1)
        }
        applyFocusRequest() {
          const II = (0, bI.r)();
          II && (this.targets.invalidate(), this.setFocus((0, bI.d)(this.getTargets().targets, II)))
        }
        handlePanels(II) {
          var LI, eI, AI;
          const XI = II.wasPressed((0, uI.k)("inventoryPanelPrevious")),
            aI = II.wasPressed((0, uI.k)("inventoryPanelNext"));
          if (!XI && !aI) return;
          const {
            targets: KI
          } = this.getTargets(), SI = (fI = ((II, LI) => {
            const eI = [];
            for (const XI of II) XI.visible && !eI.includes(XI.panel) && eI.push(XI.panel);
            const AI = II => {
              const AI = LI.indexOf(II);
              return -1 === AI ? LI.length + eI.indexOf(II) : AI
            };
            return eI.sort(((II, LI) => AI(II) - AI(LI)))
          })(KI, UL), GI = null !== (LI = null === (eI = this.focusTarget) || void 0 === eI ? void 0 : eI.panel) && void 0 !== LI ? LI : null, yI = aI ? 1 : -1, 0 === fI.length ? null : fI[fL(null === GI ? -1 : fI.indexOf(GI), fI.length, yI)]);
          var fI, GI, yI;
          if (null === SI) return;
          const TI = this.panelMemory.get(SI),
            HI = KI.filter((II => II.panel === SI)),
            vI = null !== (AI = HI.find((II => II.element === TI && II.visible))) && void 0 !== AI ? AI : ee(HI, (0, bI.h)());
          this.setFocus(vI)
        }
        handlePaging(II, LI) {
          const eI = (0, uI.k)("menuPageUp"),
            AI = (0, uI.k)("menuPageDown"),
            XI = this.pageUpTimer.update(II.isHeld(eI), LI),
            aI = this.pageDownTimer.update(II.isHeld(AI), LI);
          if (!XI && !aI) return;
          const KI = aI ? 1 : -1;
          if (!II.wasPressed(aI ? AI : eI) && this.hasCategories) return;
          if ((II => {
              const LI = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === LI.length) return !1;
              const eI = LI.findIndex((II => II.classList.contains("Selected"))),
                AI = LI[fL(eI, LI.length, II)];
              return (0, rI.l)(AI, (0, rI.A)(AI)), !0
            })(KI)) {
            var SI, fI;
            this.targets.invalidate();
            const II = null !== (SI = null === (fI = this.focusTarget) || void 0 === fI ? void 0 : fI.scrollGroup) && void 0 !== SI ? SI : null,
              LI = this.readFocusRect();
            return void(this.placeAfterCategory = null !== II && LI && !this.pointer ? {
              rect: LI,
              scrollGroup: II
            } : null)
          }
          const {
            targets: GI
          } = this.getTargets(), yI = this.currentTarget(), TI = yI && ZL(yI) ? yI : GI.find((II => ZL(II) && II.visible));
          if (!TI) return;
          const HI = ((II, LI, eI, AI) => {
            if (null === II.scrollGroup) return null;
            const XI = SL(II.rect),
              aI = XI.x,
              KI = XI.y + ("Down" === eI ? AI : -AI);
            let SI = null,
              fI = 1 / 0;
            for (const GI of LI) {
              if (GI.scrollGroup !== II.scrollGroup || GI.key === II.key) continue;
              const LI = SL(GI.rect);
              if ("Down" === eI ? LI.y <= XI.y : LI.y >= XI.y) continue;
              const AI = Math.hypot(LI.x - aI, LI.y - KI);
              AI < fI && (SI = GI, fI = AI)
            }
            return SI
          })(TI, GI, KI > 0 ? "Down" : "Up", TI.scrollContainer.clientHeight);
          this.setFocus(null !== HI && void 0 !== HI ? HI : TI)
        }
        handleScroll(II) {
          var LI, eI, AI, XI, aI, KI;
          if (!this.scroller.isScrolling(II.rightStick)) return void this.scroller.reset();
          const {
            targets: SI
          } = this.getTargets(), fI = this.pointer, GI = !fI && this.focusTarget && ZL(this.focusTarget) ? this.focusTarget.scrollContainer : null, uI = fI && (null === (LI = SI.find((II => II.clip && BL(II.clip, fI)))) || void 0 === LI ? void 0 : LI.scrollContainer), yI = null !== (eI = null !== (AI = null !== (XI = this.scroller.current()) && void 0 !== XI ? XI : uI) && void 0 !== AI ? AI : GI) && void 0 !== eI ? eI : null === (aI = SI.find(ZL)) || void 0 === aI ? void 0 : aI.scrollContainer;
          if (!yI || !this.scroller.step(yI, II.rightStick, II.dtMs)) return;
          this.targets.scrolled(yI);
          const TI = fI || (null === (KI = this.focusTarget) || void 0 === KI ? void 0 : KI.scrollContainer) !== yI ? null : this.readFocusRect();
          if (!TI) return;
          const HI = MI(yI),
            vI = SL(TI);
          if (vI.y < HI.top || vI.y > HI.bottom) {
            const II = this.focusTarget.scrollGroup,
              LI = cL(vI, this.getTargets().targets, (LI => LI.scrollGroup === II));
            this.setFocus(LI, !1)
          }
        }
        focusContext(II) {
          const {
            kind: LI,
            idx: eI
          } = this.focused ? nL(this.focused) : {
            kind: null,
            idx: null
          }, AI = this.focused ? FL(this.focused) : null, XI = AI ? (0, RL.d)(AI) : null;
          return {
            kind: LI,
            idx: eI,
            actionElement: AI,
            press: XI,
            hasPress: null !== XI,
            hasBack: !(null === XI || void 0 === XI || !XI.back),
            holding: II.isHolding(),
            slotHasItem: null !== eI && II.hasItemAt(eI)
          }
        }
        handleButtons(II, LI, eI) {
          var AI, XI;
          if (!this.activePress || II.isHeld(this.activePress.button) && (AI = this.activePress.target, XI = this.focused, null !== AI.recipe ? lL(XI).recipe === AI.recipe : XI === AI.element) || this.releasePress(), this.scrollStickClick.update(II.rightStick, LI), !this.handleHotbarPick(II, eI)) {
            for (const [AI, XI] of PL) {
              const aI = (0, uI.k)(XI);
              if (!II.wasPressed(aI) || "openButton" === AI && !Ie()) continue;
              if ("RS" === aI && !this.scrollStickClick.allowsClick(LI)) continue;
              const KI = this.focusContext(eI),
                SI = gI(AI, KI);
              SI && this.runIntent(SI, KI, aI, eI)
            }
            this.handleDrop(II, LI, eI)
          }
        }
        handleHotbarPick(II, LI) {
          const eI = this.hotbarPick;
          if (!eI) return !1;
          const AI = II.wasPressed((0, uI.k)("inventoryPrimary")) || II.wasPressed((0, uI.k)("inventoryHotbarSwap"));
          if (!AI && !II.wasPressed((0, uI.k)("inventoryClose")) && !LI.isHolding()) return !(II.wasPressed((0, uI.k)("inventory")) && Ie());
          const XI = this.focusTarget;
          AI && "hotbar" === (null === XI || void 0 === XI ? void 0 : XI.panel) && null !== XI.idx && XI.idx !== eI.idx && (LI.swapWithHotbar(XI.idx, eI.idx), this.afterAction()), this.hotbarPick = null;
          const aI = eI.element.isConnected ? this.getTargets().byElement.get(eI.element) : void 0;
          return aI && this.setFocus(aI), !0
        }
        startHotbarPick(II) {
          var LI;
          const {
            targets: eI,
            byElement: AI
          } = this.getTargets(), XI = document.querySelector(tL), aI = null !== (LI = XI && AI.get(XI)) && void 0 !== LI ? LI : eI.find((II => "hotbar" === II.panel));
          aI && this.focused && (this.hotbarPick = {
            idx: II,
            element: this.focused
          }, this.setFocus(aI))
        }
        focusKey() {
          return this.focused ? eL(this.focused) : null
        }
        handleDrop(II, LI, eI) {
          const AI = (0, uI.k)("inventoryDrop");
          if (II.wasPressed(AI)) {
            const II = (XI = this.focusContext(eI)).holding ? {
              kind: "held"
            } : "slot" === XI.kind && XI.slotHasItem && null !== XI.idx ? {
              kind: "slot",
              idx: XI.idx
            } : null;
            return void(II && (this.dropFrom(II, !1, eI), this.dropLatch.press(II, this.focusKey(), LI, JI.e[(0, TI.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var XI;
          const aI = this.dropLatch.update(II.isHeld(AI), this.focusKey(), LI);
          aI && ((II, LI, eI) => "held" === II.kind ? LI : !LI && eI(II.idx))(aI, eI.isHolding(), eI.hasItemAt) && (this.dropFrom(aI, !0, eI), this.afterAction())
        }
        dropFrom(II, LI, eI) {
          "held" === II.kind ? eI.dropHeld(LI, this.slotPoint()) : eI.dropSlot(II.idx, LI)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (II => {
            const LI = SL(II);
            return {
              clientX: LI.x,
              clientY: LI.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(II, LI, eI, AI) {
          const XI = LI.idx,
            aI = LI.actionElement;
          switch (aI && Le.has(II) && (0, BI.t)(aI), II) {
            case "slotPrimary":
              AI.primary(XI, this.slotPoint());
              break;
            case "slotSecondary":
              AI.secondary(XI, this.slotPoint());
              break;
            case "slotQuickMove":
              AI.quickMove(XI, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(XI);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(LI.press, "pressPrimary" === II ? "primary" : "secondary", eI);
              break;
            case "click":
              (0, rI.l)(aI, (0, rI.A)(aI));
              break;
            case "openKeyboard":
              (0, rI.M)(aI) && (0, rI.I)(aI);
              break;
            case "pressBack":
              LI.press.back();
              break;
            case "cancel":
              AI.cancel();
              break;
            case "close":
              return this.releasePress(), void AI.close()
          }
          this.afterAction()
        }
        startPress(II, LI, eI) {
          this.releasePress(), II.press(LI) && (this.activePress = {
            handlers: II,
            button: eI,
            target: lL(this.focused)
          })
        }
        releasePress() {
          var II, LI, eI;
          null === (II = this.activePress) || void 0 === II || null === (LI = (eI = II.handlers).release) || void 0 === LI || LI.call(eI), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(II) {
          ((II, LI) => {
            var eI, AI, XI, aI, KI, SI;
            return II.showing === LI.showing && II.kind === LI.kind && II.holding === LI.holding && II.slotHasItem === LI.slotHasItem && (null === (eI = II.pressHints) || void 0 === eI ? void 0 : eI.primary) === (null === (AI = LI.pressHints) || void 0 === AI ? void 0 : AI.primary) && (null === (XI = II.pressHints) || void 0 === XI ? void 0 : XI.secondary) === (null === (aI = LI.pressHints) || void 0 === aI ? void 0 : aI.secondary) && (null === (KI = II.pressHints) || void 0 === KI ? void 0 : KI.back) === (null === (SI = LI.pressHints) || void 0 === SI ? void 0 : SI.back) && II.hasCategories === LI.hasCategories && II.hasList === LI.hasList && II.openButtonCloses === LI.openButtonCloses && II.steppingSlots === LI.steppingSlots && II.hotbarPicking === LI.hotbarPicking && II.quickMoveToHotbar === LI.quickMoveToHotbar && II.dropStackHold === LI.dropStackHold
          })(II, this.state) || (this.state = II, GI.i.zy(QL.e, II))
        }
      },
      ae = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Ke = eI(12561),
      Se = eI(435),
      fe = eI(2089),
      Ge = eI(1315),
      ue = eI(1326),
      ye = eI(2562),
      Te = eI(4183),
      He = eI(4155),
      ve = eI(12054);
    const ce = "[data-pad-secondary]",
      Je = II => II instanceof HTMLElement && (0, kI.j)(II) && !(0, kI.o)(II),
      Be = II => {
        const LI = II.querySelector(ce);
        if (LI && Je(LI)) return LI;
        for (const XI of null !== (eI = null === (AI = II.parentElement) || void 0 === AI ? void 0 : AI.children) && void 0 !== eI ? eI : []) {
          var eI, AI;
          if (XI !== II && XI.matches(ce) && Je(XI)) return XI
        }
        return null
      },
      he = (II, LI, eI, AI) => Math.max(0, Math.max(II, eI) - Math.min(LI, AI)),
      pe = (II, LI, eI, AI) => Math.max(0, Math.min(LI, AI) - Math.max(II, eI)),
      ze = (II, LI, eI) => {
        const AI = (II.left + II.right) / 2,
          XI = (II.top + II.bottom) / 2,
          aI = (LI.left + LI.right) / 2,
          KI = (LI.top + LI.bottom) / 2;
        if ("Left" === eI || "Right" === eI) {
          const SI = "Right" === eI ? 1 : -1;
          return {
            forwardGap: "Right" === eI ? LI.left - II.right : II.left - LI.right,
            centreForward: (aI - AI) * SI,
            sidewaysGap: he(II.top, II.bottom, LI.top, LI.bottom),
            sidewaysOverlap: pe(II.top, II.bottom, LI.top, LI.bottom),
            centreSideways: Math.abs(KI - XI),
            startSideways: Math.abs(LI.top - II.top),
            fromSidewaysSize: II.bottom - II.top,
            toSidewaysSize: LI.bottom - LI.top,
            toLength: LI.right - LI.left
          }
        }
        const SI = "Down" === eI ? 1 : -1;
        return {
          forwardGap: "Down" === eI ? LI.top - II.bottom : II.top - LI.bottom,
          centreForward: (KI - XI) * SI,
          sidewaysGap: he(II.left, II.right, LI.left, LI.right),
          sidewaysOverlap: pe(II.left, II.right, LI.left, LI.right),
          centreSideways: Math.abs(aI - AI),
          startSideways: Math.abs(LI.left - II.left),
          fromSidewaysSize: II.right - II.left,
          toSidewaysSize: LI.right - LI.left,
          toLength: LI.bottom - LI.top
        }
      },
      de = II => II.centreForward > .5 && II.forwardGap >= -II.toLength / 2,
      Ce = II => {
        const LI = II.sidewaysOverlap > 0 ? 0 : 2 * II.fromSidewaysSize,
          eI = II.fromSidewaysSize > 1.5 * II.toSidewaysSize ? II.startSideways : II.centreSideways;
        return Math.max(0, II.forwardGap) + 3 * II.sidewaysGap + LI + .1 * eI
      },
      we = (II, LI) => pe(II.top, II.bottom, LI.top, LI.bottom) > 0 || LI.bottom - LI.top > LI.right - LI.left,
      me = (II, LI, eI, AI, XI, aI) => {
        const KI = XI ? se(II, LI, eI, XI) : new Set,
          SI = Fe(II, LI, eI, KI);
        return SI < 0 && KI.size > 0 && aI ? Ue(II, LI, eI, aI) : AI && SI >= 0 ? We(II, LI, eI, AI, SI, KI) : SI
      },
      Ue = (II, LI, eI, AI) => {
        const XI = new Set,
          aI = Fe(II, LI, "Up", XI) >= 0,
          KI = Fe(II, LI, "Down", XI) >= 0,
          SI = new Set;
        return LI.forEach(((LI, eI) => {
          const XI = LI.top + LI.bottom < II.top + II.bottom;
          AI[eI] && !(XI ? aI : KI) || SI.add(eI)
        })), Fe(II, LI, eI, SI)
      },
      se = (II, LI, eI, AI) => {
        const XI = new Set;
        return "Left" !== eI && "Right" !== eI || LI.forEach(((LI, eI) => {
          AI[eI] && pe(II.top, II.bottom, LI.top, LI.bottom) <= 0 && XI.add(eI)
        })), XI
      },
      We = (II, LI, eI, AI, XI, aI) => {
        const KI = ze(II, LI[XI], eI).forwardGap;
        let SI = XI,
          fI = AI[XI],
          GI = 1 / 0;
        return LI.forEach(((LI, uI) => {
          const yI = AI[uI];
          if (aI.has(uI) || yI < fI || yI === fI && SI === XI) return;
          const TI = ze(II, LI, eI);
          if (!de(TI) || TI.forwardGap < 0 || TI.forwardGap >= KI) return;
          const HI = Ce(TI);
          (yI > fI || HI < GI) && (SI = uI, fI = yI, GI = HI)
        })), SI
      },
      Fe = (II, LI, eI, AI) => {
        let XI = -1,
          aI = 1 / 0;
        if (LI.forEach(((LI, KI) => {
            const SI = ((II, LI, eI) => {
              const AI = ze(II, LI, eI);
              if (!de(AI)) return null;
              const XI = Math.max(0, AI.forwardGap);
              return AI.sidewaysOverlap <= 0 && AI.sidewaysGap > 2 * (XI + 1) ? null : Ce(AI)
            })(II, LI, eI);
            null !== SI && SI < aI && !AI.has(KI) && (aI = SI, XI = KI)
          })), XI < 0) return -1;
        const KI = LI[XI],
          SI = ze(II, KI, eI).forwardGap;
        let fI = SI,
          GI = XI;
        return LI.forEach(((LI, aI) => {
          if (aI === XI || AI.has(aI) || !((II, LI, eI) => {
              const AI = "Left" === eI || "Right" === eI,
                XI = AI ? pe(II.top, II.bottom, LI.top, LI.bottom) : pe(II.left, II.right, LI.left, LI.right),
                aI = AI ? Math.min(II.bottom - II.top, LI.bottom - LI.top) : Math.min(II.right - II.left, LI.right - LI.left);
              return XI > 0 && XI >= aI / 2
            })(LI, KI, eI)) return;
          const uI = ze(II, LI, eI);
          de(uI) && uI.forwardGap + uI.toLength <= SI + 1 && uI.forwardGap < fI && (fI = uI.forwardGap, GI = aI)
        })), GI
      },
      le = (II, LI) => {
        let eI = -1,
          AI = 1 / 0;
        return LI.forEach(((LI, XI) => {
          const aI = Math.max(LI.left - II.x, 0, II.x - LI.right),
            KI = Math.max(LI.top - II.y, 0, II.y - LI.bottom),
            SI = Math.hypot(aI, KI);
          SI < AI && (AI = SI, eI = XI)
        })), eI
      },
      ne = (II, LI) => {
        const eI = Math.min(II.bottom - II.top, LI.bottom - LI.top) / 2;
        return Math.abs(II.top - LI.top) > eI ? II.top - LI.top : II.left - LI.left
      },
      De = II => {
        let LI = -1;
        for (let eI = 0; eI < II.length; eI++)(LI < 0 || ne(II[eI], II[LI]) < 0) && (LI = eI);
        return LI
      };
    var Oe = eI(2211),
      Me = eI(12568),
      Ne = eI(12577);
    const Ze = II => {
        if ("death" !== II || "inGame" !== fI.e.get("gameState") || "off" === (0, TI.h)().quickChat || null === (0, Oe.d)()) return !1;
        const LI = (0, uI.k)("chat");
        return LI !== (0, uI.k)("menuConfirm") && LI !== (0, uI.k)("menuBack")
      },
      je = new Me.b;
    var Qe = eI(6461),
      ie = eI(12583),
      Ve = eI(12587);
    const Ee = II => {
        let LI = null;
        for (const eI of II.querySelectorAll("[data-pad-tabs]"))(0, kI.j)(eI) && (!LI || Number(eI.dataset.padTabs) < Number(LI.dataset.padTabs)) && (LI = eI);
        return LI
      },
      xe = (II, LI, eI, AI) => {
        II.focusWhenFound((() => {
          const XI = II.pickInitial(LI);
          if (XI && !eI.has(XI) && (null === AI || void 0 === AI || !AI.contains(XI))) return XI;
          const aI = ((II, LI) => {
              const eI = LI => II.getEnabledCandidates(LI).filter((II => !II.closest("[data-pad-tabs]")));
              for (const AI of (0, kI.f)(LI)) {
                const II = eI(AI);
                if (II.length > 0) return II
              }
              return eI(LI)
            })(II, LI).filter((II => !eI.has(II))),
            KI = De(aI.map((II => II.getBoundingClientRect())));
          return KI >= 0 ? aI[KI] : null
        }), 3e3)
      },
      Ye = (II, LI, eI, AI) => {
        var XI;
        const aI = ((II, LI) => {
          if (0 === II.length) return null;
          const eI = II.findIndex((II => "true" === II.dataset.padSelected));
          return eI < 0 ? LI > 0 ? II[0] : II[II.length - 1] : II[(eI + LI + II.length) % II.length]
        })([...eI.querySelectorAll("[data-pad-tab]")].filter((II => (0, kI.j)(II) && !(0, kI.o)(II))), AI);
        if (!aI) return;
        const KI = null !== (XI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== XI ? XI : null,
          SI = !(null === KI || void 0 === KI || !KI.isConnected) && eI.contains(KI),
          fI = II && !SI ? new Set(II.getEnabledCandidates(LI)) : null;
        (0, rI.d)(aI), II && (fI ? xe(II, LI, fI, eI) : II.setFocus(aI, {
          byUser: !0
        }))
      },
      re = II => {
        var LI;
        const eI = MI(null !== (LI = WI(II, "x")) && void 0 !== LI ? LI : II),
          AI = (0, kI.d)(II).filter((II => !(0, kI.o)(II))),
          XI = AI.filter((II => NI(II.getBoundingClientRect(), eI)));
        return (XI.length > 0 ? XI : AI).sort(((II, LI) => ne(II.getBoundingClientRect(), LI.getBoundingClientRect())))
      },
      Re = (II, LI, eI) => {
        const AI = [...LI.querySelectorAll("[data-pad-row]")].filter(kI.j),
          XI = II.getFocused(),
          aI = XI ? AI.findIndex((II => II.contains(XI))) : -1;
        let KI = 0,
          SI = eI > 0 ? 0 : AI.length - 1;
        if (aI >= 0 && XI) KI = Math.max(0, re(AI[aI]).indexOf(XI)), SI = aI + eI;
        else if (XI) {
          const II = XI.getBoundingClientRect(),
            LI = AI.map((LI => {
              const AI = LI.getBoundingClientRect();
              return eI > 0 ? AI.top >= II.top : AI.bottom <= II.bottom
            }));
          SI = eI > 0 ? LI.indexOf(!0) : LI.lastIndexOf(!0)
        }
        for (let fI = SI; fI >= 0 && fI < AI.length; fI += eI) {
          const LI = re(AI[fI]);
          if (LI.length > 0) return void II.setFocus(LI[Math.min(KI, LI.length - 1)], {
            byUser: !0
          })
        }
      },
      qe = (II, LI, eI) => {
        var AI, XI;
        const aI = null !== (AI = null === II || void 0 === II ? void 0 : II.getFocused()) && void 0 !== AI ? AI : null,
          KI = null !== aI && void 0 !== aI && aI.closest("[data-pad-row]") ? "x" : "y",
          SI = null !== (XI = aI ? WI(aI, KI, LI) : null) && void 0 !== XI ? XI : lI(LI, KI);
        if (!SI) return;
        const fI = aI ? (0, rI.A)(aI) : null;
        if (OI(SI, KI, eI * ("y" === KI ? SI.clientHeight : SI.clientWidth) * .85), !II || !fI) return;
        const GI = MI(SI),
          uI = II.getEnabledCandidates(LI).filter((II => SI.contains(II) && NI(II.getBoundingClientRect(), GI))),
          yI = le(fI, uI.map((II => II.getBoundingClientRect())));
        yI >= 0 && II.setFocus(uI[yI], {
          scroll: !1,
          byUser: !0
        })
      };
    let te = null;
    const ge = (II, LI) => {
        var eI, AI;
        const XI = LI.querySelector("[data-pad-friends-column]"),
          aI = II.getFocused();
        if (!XI || !aI || !XI.contains(aI)) return !1;
        const KI = II.getEnabledCandidates(LI).filter((II => !XI.contains(II))),
          SI = le((0, rI.A)(aI), KI.map((II => II.getBoundingClientRect()))),
          fI = null === (eI = te) || void 0 === eI ? void 0 : eI.deref();
        return II.setFocus(null !== fI && void 0 !== fI && fI.isConnected ? fI : null !== (AI = KI[SI]) && void 0 !== AI ? AI : null, {
          byUser: !0
        }), !0
      },
      Pe = II => {
        const LI = (0, uI.k)(II);
        return (0, vI.E)(LI) || ve.w.some((II => (0, uI.k)(II) === LI)) ? null : LI
      },
      be = (II, LI) => {
        const eI = Pe(LI);
        return null !== eI && II.wasPressed(eI)
      },
      ke = () => ((0, Ke.d)(), (0, Ve.b)("padMenuShortcut")),
      oe = () => (0, Te.f)(fI.e.get("gameState"), {
        lobbyLeaderboardInfo: ye.c.get("lobbyLeaderboardInfo"),
        lobbyManage: ye.c.get("lobbyManage")
      }),
      IA = II => null !== II.closest(".Dropdown-root") || null !== II.querySelector(".Dropdown-root.is-open"),
      LA = II => null !== (0, ie.c)() && "popup" !== II.layer.kind && !Ee(II.root) && !IA(II.root),
      eA = (0, cI.d)(vI.X),
      AA = (0, cI.d)(vI.X),
      XA = (II, LI, eI) => {
        if (((II, LI) => {
            const eI = (0, uI.k)("chat");
            return Ze(LI) && II.isHeld(eI) ? "hold" === je.update(II.wasPressed(eI), II.isHeld(eI), performance.now(), JI.e[(0, TI.h)().tapHoldTime].wheelMs) && (yI.c.consumeButton(eI), GI.i.zy(Ne.j), !0) : (je.release(), !1)
          })(LI, eI.layer.kind)) return !0;
        const AI = eI.root;
        for (const [KI, SI] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (LI.wasPressed((0, uI.k)(KI))) {
            const LI = IA(AI) ? null : Ee(AI);
            if (LI) Ye(II, AI, LI, SI);
            else if (LA(eI)) {
              var XI;
              const LI = II ? new Set(II.getEnabledCandidates(AI)) : null;
              null !== (XI = (0, ie.c)()) && void 0 !== XI && XI(SI) && II && LI && xe(II, AI, LI, null)
            } else II && Re(II, AI, SI);
            return !0
          } for (const [KI, SI, fI] of [
            ["menuPageUp", -1, eA],
            ["menuPageDown", 1, AA]
          ]) {
          const eI = (0, uI.k)(KI);
          if (LI.wasPressed(eI) && fI.reset(), fI.update(LI.isHeld(eI), performance.now())) return qe(II, AI, SI), !0
        }
        const aI = "popup" === eI.layer.kind;
        if (be(LI, "pause")) return aI || (0, fe.z)() && "menu" !== eI.layer.kind || (0, Qe.d)(ke()), !0;
        if (be(LI, "leaderboard")) {
          if ("home" === eI.layer.kind)(II => {
            const LI = [...II.querySelectorAll("[data-pad-notifications]")].find(kI.j);
            LI && (0, rI.d)(LI)
          })(AI);
          else if (!aI) {
            const LI = oe(),
              eI = LI ? (0, He.t)() : null,
              XI = II && LI && null === eI && (0, ue.m)(Ge.h.stack()) ? new Set(II.getEnabledCandidates(AI)) : null;
            (0, fe.bb)(ke(), LI, eI), II && XI && xe(II, AI, XI, null)
          }
          return !0
        }
        return !1
      },
      aA = (II, LI, eI) => {
        if (XA(II, LI, eI)) return !0;
        const AI = "home" === eI.layer.kind;
        if (LI.wasPressed((0, uI.k)("menuSecondary"))) {
          const LI = II.getFocused(),
            XI = LI ? Be(LI) : null;
          if (XI) return (0, rI.d)(XI), !0;
          if (AI) {
            const LI = eI.root.querySelector("[data-pad-search] input");
            return LI && (0, kI.l)(LI, eI.root) ? (II.setFocus(LI, {
              byUser: !0
            }), (0, rI.d)(LI)) : fI.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!AI || !be(LI, "inventory")) && (((II, LI) => {
          var eI, AI;
          const XI = LI.querySelector("[data-pad-friends-column]");
          if (!XI || !(0, kI.j)(XI)) return void(0, fe.Z)((0, Ve.b)("padMenuShortcut"), Se.r.SOCIAL);
          if (ge(II, LI)) return;
          const aI = null !== (eI = null === (AI = XI.querySelector("[data-pad-friends-start]")) || void 0 === AI ? void 0 : AI.getBoundingClientRect().top) && void 0 !== eI ? eI : -1 / 0,
            KI = II.getEnabledCandidates(XI),
            SI = KI.filter((II => II.getBoundingClientRect().top >= aI)),
            fI = SI.length > 0 ? SI : KI,
            GI = De(fI.map((II => II.getBoundingClientRect())));
          II.setFocus(GI >= 0 ? fI[GI] : null, {
            byUser: !0
          })
        })(II, eI.root), !0)
      },
      KA = II => {
        var LI, eI, AI;
        const XI = (0, rI.D)(II);
        if (null !== XI) return XI;
        const aI = (null !== (LI = null !== (eI = null !== (AI = II.getAttribute("aria-label")) && void 0 !== AI ? AI : II.getAttribute("title")) && void 0 !== eI ? eI : II.textContent) && void 0 !== LI ? LI : "").replace(/\s+/g, " ").trim();
        return aI ? `${II.tagName}:${aI.slice(0,100)}` : null
      };
    class SA {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(II) {
        const LI = this.history.indexOf(II);
        if (LI >= 0) {
          for (const II of this.history.splice(LI + 1)) this.remembered.delete(II);
          return !0
        }
        return this.remembered.delete(II), this.history.push(II), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(II) {
        this.remembered.delete(II);
        const LI = this.history.indexOf(II);
        LI >= 0 && this.history.splice(LI, 1)
      }
      remember(II, LI, eI, AI) {
        const XI = KA(LI),
          aI = (0, rI.D)(LI),
          KI = null !== aI && ((II, LI) => {
            let eI = 0;
            for (const AI of II.querySelectorAll("[data-pad-key], [href]"))
              if ((AI.getAttribute("data-pad-key") === LI || AI.getAttribute("href") === LI) && (eI++, eI > 1)) return !0;
            return !1
          })(eI, aI) ? Math.max(0, this.twins(AI(), aI).indexOf(LI)) : 0;
        this.remembered.set(II, {
          element: new WeakRef(LI),
          identity: XI,
          ordinal: KI
        })
      }
      has(II) {
        return this.remembered.has(II)
      }
      recall(II, LI) {
        var eI, AI;
        const XI = this.remembered.get(II);
        if (!XI) return null;
        const aI = XI.element.deref();
        if (aI && LI.includes(aI)) return aI;
        if (null === XI.identity) return null;
        const KI = this.twins(LI, XI.identity);
        return null !== (eI = null !== (AI = KI[XI.ordinal]) && void 0 !== AI ? AI : KI[0]) && void 0 !== eI ? eI : null
      }
      twins(II, LI) {
        return II.filter((II => KA(II) === LI))
      }
    }
    var fA = eI(12596);
    const GA = () => {
        var II, LI;
        return null !== (II = null === (LI = (0, fA.h)()) || void 0 === LI ? void 0 : LI.root) && void 0 !== II ? II : null
      },
      uA = II => II ? {
        ...II,
        root: GA()
      } : null;
    let yA = null,
      TA = null,
      HA = (0, TI.h)().menuNavigation,
      vA = null;
    const cA = new dI;
    let JA = null;
    GI.i.subscribe(TI.f, (() => {
      const II = (0, TI.h)().menuNavigation;
      II !== HA && (HA = II, yA = null, TA = null)
    }));
    const BA = () => {
        var II;
        return null !== (II = yA) && void 0 !== II ? II : (0, TI.h)().menuNavigation
      },
      hA = II => {
        if (CA()) {
          if (vA = uA(II), "hybrid" === BA()) return cA.lock(), void(TA = TA ? null : GA());
          yA = "focus" === BA() ? "cursor" : "focus"
        }
      },
      pA = () => {
        const II = vA;
        return vA = null, II
      };
    let zA = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const dA = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const eI = zA.root === II,
          AI = eI ? zA.firstSeenMs : LI,
          XI = zA.has || LI - AI > 1e3;
        return (!eI || !XI || LI - zA.atMs > 250) && (zA = {
          root: II,
          firstSeenMs: AI,
          atMs: LI,
          has: (0, kI.h)(II)
        }), zA.has
      },
      CA = () => {
        const II = GA();
        return null !== II && dA(II)
      },
      wA = () => {
        const II = (0, fA.h)();
        return TA && (null === II || void 0 === II ? void 0 : II.root) !== TA && (TA = null), (II => {
          let {
            mode: LI,
            hasLayer: eI,
            hasCandidates: AI,
            hybridCursorEngaged: XI
          } = II;
          return eI ? "cursor" !== LI && AI() ? "hybrid" === LI && XI ? "cursor" : "focus" : "cursor" : null
        })({
          mode: BA(),
          hasLayer: null !== II,
          hasCandidates: () => null !== II && dA(II.root),
          hybridCursorEngaged: null !== TA
        })
      },
      mA = () => "hybrid" === BA() && CA(),
      UA = "pad-focused";
    var sA = eI(6838),
      WA = eI(10171);
    const FA = "[data-pad-destructive]",
      lA = `${FA}, [data-pad-back]`,
      nA = II => ({
        rect: II.getBoundingClientRect(),
        destructive: II.matches(FA),
        closes: null !== II.closest("[data-pad-close-button]"),
        unavailable: II.matches("[data-pad-unavailable]")
      }),
      DA = II => {
        let {
          destructive: LI,
          closes: eI,
          unavailable: AI
        } = II;
        return LI ? eI ? 2 : 3 : AI ? 1 : 0
      },
      OA = II => {
        let LI = -1;
        for (let eI = 0; eI < II.length; eI++) {
          if (LI < 0) {
            LI = eI;
            continue
          }
          const AI = II[eI],
            XI = II[LI];
          DA(AI) === DA(XI) ? ne(AI.rect, XI.rect) < 0 && (LI = eI) : DA(AI) < DA(XI) && (LI = eI)
        }
        return LI
      },
      MA = "[data-pad-tabs]",
      NA = "[data-pad-tab]",
      ZA = (II, LI) => {
        const eI = II.querySelector(`${NA}[data-pad-selected='true']`);
        return eI && LI.includes(eI) ? eI : null
      },
      jA = (II, LI) => {
        for (let eI = II.parentElement; eI && LI.contains(eI); eI = eI.parentElement)
          for (const LI of eI.querySelectorAll("[data-pad-tab-panel]"))
            if (!LI.contains(II)) return LI;
        return null
      };
    class QA {
      constructor() {
        this.contentReturn = null
      }
      redirect(II, LI, eI, AI) {
        var XI, aI;
        const KI = II.closest(MA),
          SI = LI.closest(MA);
        var fI;
        if (SI && SI !== KI) return KI || (this.contentReturn = new WeakRef(II)), null !== (fI = ZA(SI, eI)) && void 0 !== fI ? fI : LI;
        const GI = KI && !SI ? jA(KI, AI) : null;
        if (null === GI || void 0 === GI || !GI.contains(LI)) return LI;
        const uI = null === (XI = this.contentReturn) || void 0 === XI ? void 0 : XI.deref();
        return uI && GI.contains(uI) && eI.includes(uI) ? uI : null !== (aI = this.pickRegionStart(GI, WI(LI, "y", AI), eI)) && void 0 !== aI ? aI : LI
      }
      findTabContent(II, LI, eI) {
        const AI = II.closest(MA);
        if (!AI || !II.matches(NA) || AI.contains(LI)) return null;
        const XI = jA(AI, eI);
        return null !== XI && void 0 !== XI && XI.contains(LI) ? XI : null
      }
      pickContentStart(II, LI, eI) {
        return this.contentReturn = null, this.pickRegionStart(II, WI(II, "y", eI), LI)
      }
      backToStrip(II, LI, eI) {
        if (II.closest(MA)) return null;
        const AI = Ee(eI);
        for (const aI of eI.querySelectorAll(MA)) {
          var XI;
          if (Number(aI.dataset.padTabs) <= 1 || aI === AI) continue;
          const KI = ZA(aI, LI);
          if (KI && null !== (XI = jA(aI, eI)) && void 0 !== XI && XI.contains(II)) return this.contentReturn = new WeakRef(II), KI
        }
        return null
      }
      pickRegionStart(II, LI, eI) {
        const AI = MI(LI),
          XI = II => {
            const LI = eI.filter((LI => II.contains(LI) && !LI.closest(MA) && NI(LI.getBoundingClientRect(), AI))),
              XI = OA(LI.map(nA));
            return XI >= 0 ? LI[XI] : null
          };
        for (const aI of (0, kI.f)(II)) {
          const II = XI(aI);
          if (II) return II
        }
        for (const aI of II.querySelectorAll(MA)) {
          const II = ZA(aI, eI);
          if (II) return II
        }
        return XI(II)
      }
    }
    const iA = "[data-pad-default-focus], .Dropdown-option.is-selected",
      VA = ".Dropdown-root.is-open > .Dropdown-menu",
      EA = "[data-pad-no-step-in]",
      xA = "[data-pad-tabs]",
      YA = "[data-pad-press-area]",
      rA = II => {
        let LI = II;
        for (let eI = 0; LI && eI <= 4; eI++, LI = LI.parentElement) {
          const eI = LI.querySelector(".CircleInfo");
          if (eI) return LI === II || LI.querySelectorAll(kI.b).length <= 1 ? eI : null;
          if (LI !== II && LI.querySelectorAll(kI.b).length > 1) return null
        }
        return null
      },
      RA = (II, LI, eI) => {
        (0, rI.o)(II, LI, eI);
        const AI = null !== II && void 0 !== II && II.isConnected ? rA(II) : null,
          XI = rA(LI);
        AI !== XI && (0, rI.o)(AI, XI, XI ? (0, rI.A)(XI) : eI, {
          leaveBelow: II,
          enterBelow: LI
        })
      },
      qA = II => II.getBoundingClientRect(),
      tA = (II, LI, eI) => {
        const AI = new Set(eI);
        for (let XI = II; XI; XI = XI === LI ? null : XI.parentElement)
          if (AI.has(XI)) return XI;
        return null
      },
      gA = (II, LI) => !II.root || II.root === LI || LI.matches(VA) && II.root.contains(LI);
    const PA = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new SA, this.tabStripNav = new QA, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, cI.d)(vI.s), this.dpadRepeats = new Map(vI.C.map((II => [II, (0, cI.d)(vI.D)]))), this.stickRepeat = new vI.b((0, cI.d)(vI.$)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const II = yI.c.register({
            name: "focus",
            isActive: () => (0, HI.l)() && "focus" === wA(),
            onFrame: II => {
              this.onFrame(II)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: II => (0, yI.f)(II) || II === (0, uI.k)("menuConfirm") && (0, rI.G)((0, HI.d)())
          }),
          LI = (0, fA.k)((II => {
            const LI = (0, fA.p)(II);
            null === II.memoryKey && this.memory.forget(LI), LI === this.layerKey && (this.layerKey = null)
          }));
        let eI = -1 / 0;
        const AI = KI.e.onFrame((II => {
            (0, HI.l)() || II.timestampMs - eI < 100 || (eI = II.timestampMs, (0, fA.h)())
          })),
          XI = II => {
            II.isTrusted && II.target instanceof Element && KI.e.getActivePad() && this.noteChosenStop(II.target)
          };
        return document.addEventListener("click", XI, !0), () => {
          II(), LI(), AI(), document.removeEventListener("click", XI, !0), this.deactivate()
        }
      }
      noteChosenStop(II) {
        var LI, eI;
        const AI = (0, fA.h)();
        if (!AI || !AI.root.contains(II)) return;
        const XI = null !== (LI = null === (eI = II.closest(".Dropdown-root")) || void 0 === eI ? void 0 : eI.querySelector(".Dropdown-control")) && void 0 !== LI ? LI : II,
          aI = tA(XI, AI.root, this.getEnabledCandidates(AI.root));
        if (!aI) return;
        const KI = (0, fA.p)(AI.layer);
        KI === this.layerKey && AI.root === this.layerRoot || this.beginLayer(AI, KI), this.wasActive ? this.setFocus(aI, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = aI, this.lastFocusedCentre = (0, rI.A)(aI), this.rememberFocus(aI), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
      deactivate() {
        var II;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const II of this.dpadRepeats.values()) II.reset();
          this.stickRepeat.reset(), null !== (II = this.focused) && void 0 !== II && II.isConnected && RA(this.focused, null, (0, rI.A)(this.focused)), this.notify()
        }
      }
      setFocus(II) {
        var LI;
        let {
          scroll: eI = !0,
          byUser: AI = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (AI && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), II === this.focused) return;
        const XI = null !== (LI = this.focused) && void 0 !== LI && LI.isConnected ? this.focused : null;
        if (this.focused = II, II) {
          eI && (II.classList.add(UA), II.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), AI && ((II, LI) => {
            const eI = LI.closest("[data-pad-friends-column]");
            eI && II && !eI.contains(II) && (te = new WeakRef(II))
          })(XI, II);
          const LI = (0, rI.A)(II);
          this.lastFocusedCentre = LI, this.movedInLayer && this.rememberFocus(II), RA(XI, II, LI), "false" === II.getAttribute("aria-pressed") && II.closest("[data-pad-select-on-focus]") && (0, rI.d)(II)
        } else XI && RA(XI, null, (0, rI.A)(XI));
        this.notify()
      }
      rememberFocus(II) {
        const LI = this.layerRoot;
        this.layerKey && LI && this.memory.remember(this.layerKey, II, LI, (() => this.getEnabledCandidates(LI)))
      }
      noteCursorActivation(II) {
        const LI = (0, fA.h)();
        if (!LI || !LI.root.contains(II)) return;
        const eI = this.getEnabledCandidates(LI.root),
          AI = new Set(eI);
        let XI = II;
        for (; XI && !AI.has(XI);) XI = XI === LI.root ? null : XI.parentElement;
        if (!(XI instanceof HTMLElement)) return;
        const aI = (0, fA.p)(LI.layer);
        this.memory.enter(aI), this.memory.remember(aI, XI, LI.root, (() => eI))
      }
      notePageEnteredByCursor(II) {
        return this.memory.enter(II)
      }
      recallStop(II, LI) {
        return this.findRemembered(II, LI)
      }
      focusWhenFound(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: II,
          untilMs: performance.now() + LI,
          holdWhile: eI
        }
      }
      getEnabledCandidates(II) {
        return (0, kI.d)(II).filter((II => !(0, kI.o)(II)))
      }
      onFrame(II) {
        var LI;
        const eI = (0, fA.h)();
        if (!eI) return;
        const AI = null !== (LI = this.findOpenDropdown(eI)) && void 0 !== LI ? LI : eI,
          XI = performance.now(),
          aI = (0, fA.p)(AI.layer);
        if (aI !== this.layerKey || AI.root !== this.layerRoot) {
          const LI = this.focused;
          if (null !== this.layerKey && AI.root === this.layerRoot && LI && (0, kI.l)(LI, AI.root)) this.continueLayer(aI, LI), this.wasActive || this.resume(AI.root, XI);
          else {
            const LI = !this.wasActive && !II.wokeDevice,
              KI = "death" === this.layerKind || LI,
              SI = this.enterLayer(AI, aI);
            "popup" !== AI.layer.kind || AI !== eI || SI ? "menu" === AI.layer.kind && KI && "inGame" === fI.e.get("gameState") && !(0, Ke.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = XI + sA.b) : (this.pressGuardExtends = LI, this.pressGuardUntilMs = XI + (LI ? sA.b : KI ? 500 : 250))
          }
        } else this.wasActive || this.resume(AI.root, XI);
        if (this.layerKind = AI.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), II.wokeDevice && this.focusPointedStop(AI.root), this.validateFocus(AI, XI), XI < this.pressGuardUntilMs && this.pressGuardExtends && (II.wasPressed((0, uI.k)("menuConfirm")) || II.wasPressed((0, uI.k)("menuBack"))) && (this.pressGuardUntilMs = XI + sA.b), XI >= this.pressGuardUntilMs && this.handleButtons(II, AI)) return;
        const KI = "hybrid" === BA();
        if (KI && (II => {
            const LI = GA();
            return LI !== JA && (JA = LI, cA.lock()), cA.update(II, (0, TI.h)().moveDeadzone)
          })(II.leftStick)) return SI = this.getHandoff(), vA = uA(SI), TA = GA(), void yI.c.handOffHeldInput();
        var SI;
        this.handleDirections(II, AI, XI, !KI), this.handleScroll(II, AI)
      }
      findOpenDropdown(II) {
        const LI = II.root.querySelector(VA);
        if (!LI || !(0, kI.j)(LI)) return null;
        let eI = this.dropdownLayers.get(LI);
        return eI || (this.dropdownLayerCounter++, eI = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: II.layer.kind,
          getRoot: () => LI,
          close: () => {
            (0, rI.k)(LI)
          },
          memoryKey: null
        }, this.dropdownLayers.set(LI, eI)), {
          layer: eI,
          root: LI,
          order: II.order
        }
      }
      focusPointedStop(II) {
        const LI = (0, HI.d)(),
          eI = LI ? document.elementFromPoint(LI.x, LI.y) : null;
        if (!eI || !II.contains(eI)) return;
        const AI = tA(eI, II, this.getEnabledCandidates(II));
        AI && this.setFocus(AI, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(II, LI) {
        const eI = this.beginLayer(II, LI),
          AI = pA();
        return AI && gA(AI, II.root) ? (this.takeOver(II.root, AI, this.enteredLayerAtMs), eI) : (this.restoreLayerFocus(II.root, eI), eI)
      }
      beginLayer(II, LI) {
        return this.layerKey = LI, this.layerRoot = II.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(LI)
      }
      restoreLayerFocus(II, LI) {
        const eI = LI && this.layerKey ? this.findRemembered(II, this.layerKey) : null;
        this.restoredFromMemory = null !== eI, this.setFocus(null !== eI && void 0 !== eI ? eI : this.pickInitial(II, {
          waitForContent: !0
        }))
      }
      continueLayer(II, LI) {
        this.layerKey = II;
        const eI = this.memory.enter(II);
        this.restoreOnFocusLoss = eI, this.movedInLayer && !eI && this.rememberFocus(LI)
      }
      resume(II, LI) {
        var eI;
        const AI = pA();
        AI && gA(AI, II) ? this.takeOver(II, AI, LI) : null !== (eI = this.focused) && void 0 !== eI && eI.isConnected && RA(null, this.focused, (0, rI.A)(this.focused))
      }
      pickPreferred(II) {
        var LI;
        return null !== (LI = this.layerKey ? this.findRemembered(II, this.layerKey) : null) && void 0 !== LI ? LI : this.pickInitial(II, {
          waitForContent: !0
        })
      }
      findRemembered(II, LI) {
        return this.memory.has(LI) ? this.memory.recall(LI, this.getEnabledCandidates(II)) : null
      }
      getHandoff() {
        var II, LI, eI;
        const AI = null !== (II = this.focused) && void 0 !== II && II.isConnected ? this.focused : null,
          XI = null !== (LI = this.layerRoot) && void 0 !== LI && LI.isConnected ? this.layerRoot : null;
        return {
          point: AI ? (0, rI.A)(AI) : null !== (eI = this.lastFocusedCentre) && void 0 !== eI ? eI : this.getLayerStartPoint(XI),
          element: AI,
          direction: null
        }
      }
      getLayerStartPoint(II) {
        if (!II) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const LI = this.pickInitial(II, {
          includeDisabled: !0
        });
        return (0, rI.A)(null !== LI && void 0 !== LI ? LI : II)
      }
      takeOver(II, LI, eI) {
        const {
          element: AI,
          direction: XI,
          point: aI
        } = LI, KI = AI instanceof HTMLElement && (0, kI.l)(AI, II) ? AI : null;
        if (!XI) {
          const LI = this.focused;
          return KI ? this.setFocus(KI, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(II, aI), void(this.focused && this.focused === LI && this.focused.isConnected && RA(null, this.focused, (0, rI.A)(this.focused)))
        }
        if (this.dpadRepeats.get(XI).update(!0, eI), KI) return this.setFocus(KI, {
          scroll: !1,
          byUser: !0
        }), void this.move(II, XI, eI, !0);
        const SI = this.getEnabledCandidates(II),
          fI = SI.map(qA),
          GI = me(new DOMRect(aI.x, aI.y, 0, 0), fI, XI),
          uI = GI >= 0 ? GI : le(aI, fI);
        this.setFocus(uI >= 0 ? SI[uI] : this.pickInitial(II), {
          byUser: !0
        })
      }
      focusNearest(II, LI) {
        const eI = this.getEnabledCandidates(II),
          AI = le(LI, eI.map(qA));
        this.setFocus(AI >= 0 ? eI[AI] : this.pickInitial(II), {
          byUser: !0
        })
      }
      pickDefault(II) {
        let {
          includeDisabled: LI = !1,
          exclude: eI = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const AI = [...II.querySelectorAll(iA)].filter((AI => (null === eI || void 0 === eI || !eI.has(AI)) && (LI ? (0, kI.r)(AI, II) : (0, kI.l)(AI, II)))),
          XI = OA(AI.map(nA));
        return XI >= 0 ? AI[XI] : null
      }
      pickNewAreaStart(II, LI) {
        const eI = [...II.querySelectorAll(YA)].filter(kI.j);
        for (const AI of [...(0, kI.f)(II), ...eI]) {
          if (LI.has(AI)) continue;
          const II = this.getEnabledCandidates(AI),
            eI = OA(II.map(nA));
          if (eI >= 0) return II[eI]
        }
        return null
      }
      pickInitial(II) {
        let {
          includeDisabled: LI = !1,
          waitForContent: eI = !1,
          enteredAtMs: AI = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const XI = this.pickDefault(II, {
          includeDisabled: LI
        });
        if (XI) return XI;
        const aI = II => LI ? (0, kI.d)(II) : this.getEnabledCandidates(II);
        let KI = [];
        for (const TI of (0, kI.f)(II))
          if (KI = aI(TI), KI.length > 0) break;
        if (0 === KI.length) {
          if (eI && performance.now() - AI < 1e4 && (0, kI.i)(II)) return null;
          KI = aI(II)
        }
        const SI = KI.map(qA),
          fI = MI(null),
          GI = KI.filter(((II, LI) => NI(SI[LI], fI))),
          uI = GI.length > 0 ? GI : KI,
          yI = OA(uI.map(nA));
        return yI >= 0 ? uI[yI] : null
      }
      validateFocus(II, LI) {
        if (this.pendingFocus) {
          var eI, AI;
          const XI = this.pendingFocus.find();
          if (XI && (0, kI.l)(XI, II.root)) return this.pendingFocus = null, void this.setFocus(XI, {
            byUser: !0
          });
          LI > this.pendingFocus.untilMs && (null === (eI = (AI = this.pendingFocus).holdWhile) || void 0 === eI || !eI.call(AI)) && (this.pendingFocus = null)
        }
        const XI = this.focused,
          aI = !!XI && (0, kI.l)(XI, II.root);
        if (!(!aI && XI && XI === this.lastActivated && LI - this.lastActivatedAtMs < 5e3 && II.root.contains(XI) && (0, kI.j)(XI) && (0, kI.o)(XI))) {
          if (!aI && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = LI, void this.restoreLayerFocus(II.root, !0);
          if ((!aI || !this.movedInLayer && !this.scrolledInLayer) && !(LI - this.lastRefocusCheckMs < (aI ? 200 : 50)))
            if (this.lastRefocusCheckMs = LI, aI) {
              const eI = LI - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(II.root) : null,
                AI = null !== eI && void 0 !== eI ? eI : this.restoredFromMemory ? null : this.pickDefault(II.root);
              AI && AI !== XI && this.setFocus(AI)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const LI = this.pendingFocus;
                return this.focusNearest(II.root, this.lastFocusedCentre), void(this.pendingFocus = LI)
              }
              this.setFocus(this.pickPreferred(II.root))
            }
        }
      }
      handleButtons(II, LI) {
        if (II.wasPressed((0, uI.k)("menuToggleCursor"))) return hA(this.getHandoff()), !0;
        if (II.wasPressed((0, uI.k)("menuBack"))) {
          const II = (0, rI.k)(LI.root);
          return II ? this.setFocus(II, {
            byUser: !0
          }) : ge(this, LI.root) || ((0, rI.f)(LI.root) ? this.returnToOpener(LI.root) : this.backToStrip(LI.root) || (0, fA.d)()), !0
        }
        const eI = (0, uI.k)("menuConfirm");
        var AI, XI, aI;
        II.wasPressed(eI) && (this.confirmPressedOn = null !== (AI = this.focused) && void 0 !== AI && AI.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (XI = null === (aI = this.focused) || void 0 === aI ? void 0 : aI.getAttribute("data-pad-repeat")) && void 0 !== XI ? XI : null, this.confirmRepeated = II.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (II.wasReleased(eI)) {
          const II = this.confirmPressedOn;
          if (this.confirmPressedOn = null, II && !this.confirmRepeated && II === this.focused && II.isConnected && !(0, kI.o)(II)) {
            const eI = II.matches("[data-pad-tab]") ? II.closest(xA) : null;
            eI ? this.enterTab(II, eI, LI.root, performance.now()) : this.activate(II)
          }
          return !0
        }
        return this.repeatConfirm(II, eI), aA(this, II, LI)
      }
      repeatConfirm(II, LI) {
        const eI = this.confirmPressedOn;
        eI && null !== this.confirmRepeatKey && II.isHeld(LI) && (eI === this.focused && eI.isConnected && !(0, kI.o)(eI) && eI.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? eI.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(eI)) : this.confirmRepeatKey = null)
      }
      backToStrip(II) {
        const LI = this.focused;
        if (!(0, TI.h)().menuBackToCategories) return !1;
        const eI = null !== LI && void 0 !== LI && LI.isConnected ? this.tabStripNav.backToStrip(LI, this.getEnabledCandidates(II), II) : null;
        return eI && this.setFocus(eI, {
          byUser: !0
        }), null !== eI
      }
      returnToOpener(II) {
        const LI = this.lastActivatedKey;
        LI && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var eI;
          return null !== (eI = this.getEnabledCandidates(II).find((II => (0, rI.D)(II) === LI))) && void 0 !== eI ? eI : null
        })))
      }
      activate(II) {
        var LI;
        if ((0, WA.d)(II) || (0, rI.E)(II)) return;
        this.lastActivatedKey = null !== (LI = (0, rI.D)(II)) && void 0 !== LI ? LI : this.lastActivatedKey, this.lastActivated = II, this.lastActivatedAtMs = performance.now(), this.rememberFocus(II);
        const eI = this.layerRoot;
        if (eI) {
          const LI = new Set(eI.querySelectorAll(iA)),
            AI = new Set(eI.querySelectorAll(`[data-pad-initial-area], ${YA}`)),
            XI = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var XI;
            return (0, kI.l)(II, eI) ? null : null !== (XI = this.pickDefault(eI, {
              exclude: LI
            })) && void 0 !== XI ? XI : this.pickNewAreaStart(eI, AI)
          }), 5e3, (() => II.isConnected && (0, kI.o)(II) && performance.now() - XI < 6e4))
        }(0, rI.d)(II), (0, rI.h)(II)
      }
      handleDirections(II, LI, eI, AI) {
        const XI = Ze(LI.layer.kind) ? (0, uI.k)("chat") : null;
        for (const SI of vI.C) {
          this.dpadRepeats.get(SI).update(II.isHeld(SI), eI) && (SI !== XI || II.wasPressed(SI)) && this.move(LI.root, SI, eI, !0)
        }
        const aI = AI ? (0, vI.l)(II.leftStick, (0, TI.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          KI = this.stickRepeat.update((0, vI.cb)(aI), eI);
        if (KI && this.move(LI.root, KI, eI, !0), this.retryMove && eI >= this.retryMove.atMs) {
          const {
            direction: II
          } = this.retryMove;
          this.retryMove = null, this.move(LI.root, II, eI, !1)
        }
      }
      move(II, LI, eI, AI) {
        var XI;
        let aI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (XI = this.tabOpenWait) || void 0 === XI ? void 0 : XI.wait) && LI === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const KI = this.focused;
        if (!KI || !KI.isConnected) {
          const LI = this.pickInitial(II);
          return void(LI && this.setFocus(LI, {
            byUser: !0
          }))
        }
        const SI = "Left" === LI || "Right" === LI,
          fI = SI ? (0, WA.d)(KI) : null;
        if (fI) return void fI.adjust("Left" === LI ? -1 : 1);
        const GI = II => null !== II.closest("[data-pad-friends-column]"),
          uI = GI(KI),
          yI = qA(KI),
          TI = SI || KI.closest(xA) ? null : (II => {
            const LI = new Map;
            return eI => {
              const AI = eI.closest(xA);
              if (!AI) return !1;
              let XI = LI.get(AI);
              if (void 0 === XI) {
                const eI = qA(AI);
                XI = we(II, eI) && (eI.right <= II.left || eI.left >= II.right), LI.set(AI, XI)
              }
              return XI
            }
          })(yI),
          HI = null !== KI.closest(EA),
          vI = this.getEnabledCandidates(II).filter((II => II !== KI && (SI || GI(II) === uI) && !(null !== TI && void 0 !== TI && TI(II)) && (HI || !II.closest(EA)))),
          cI = vI.map(qA),
          JI = WI(KI, "y", II),
          BI = MI(JI);
        if (!aI && !NI(yI, BI)) {
          const II = vI.filter(((II, LI) => NI(cI[LI], BI)));
          if (II.length > 0) {
            const LI = {
              x: BI.left + BI.width / 2,
              y: BI.top + BI.height / 2
            };
            return void this.setFocus(II[le(LI, II.map(qA))], {
              byUser: !0
            })
          }
        }
        const hI = SI ? ((II, LI, eI) => {
            const AI = qA(II),
              XI = II.closest(xA),
              aI = XI ? qA(XI) : null;
            return LI.map(((LI, KI) => {
              const SI = eI[KI];
              if (SI.bottom > AI.top && SI.top < AI.bottom) return !0;
              const fI = LI.closest(xA);
              if (XI && aI) return fI !== XI && (null !== fI || SI.bottom <= aI.top || SI.top >= aI.bottom);
              if (fI) return !we(AI, qA(fI));
              let GI = II;
              for (let eI = II.parentElement; eI && !eI.contains(LI); eI = eI.parentElement) GI = eI;
              const uI = qA(GI);
              return SI.right > uI.left && SI.left < uI.right
            }))
          })(KI, vI, cI) : void 0,
          pI = SI && !KI.closest(xA) ? (II => II.map((II => !II.closest(lA))))(vI) : void 0,
          zI = ((II, LI) => {
            const eI = [];
            for (let XI = II; XI; XI = XI.parentElement) eI.push(XI);
            const AI = new Map;
            return eI.forEach(((II, LI) => {
              AI.set(II, eI.length - 1 - LI)
            })), LI.map((II => {
              for (let LI = II; LI; LI = LI.parentElement) {
                const II = AI.get(LI);
                if (void 0 !== II) return II
              }
              return -1
            }))
          })(KI, vI),
          dI = SI ? "x" : "y",
          CI = WI(KI, dI, II);
        let wI = me(yI, cI, LI, zI, hI, pI);
        if (wI >= 0 && CI && !CI.contains(vI[wI])) {
          const II = vI.flatMap(((II, LI) => CI.contains(II) ? [LI] : [])),
            eI = LI => LI && II.map((II => LI[II])),
            AI = me(yI, II.map((II => cI[II])), LI, II.map((II => zI[II])), eI(hI), eI(pI));
          wI = AI >= 0 ? II[AI] : wI
        }
        if (wI >= 0) return void this.moveTo(KI, vI[wI], vI, II, LI, aI);
        if (!AI) return;
        const mI = "Right" === LI || "Down" === LI ? 1 : -1;
        if (CI && DI(CI, dI, mI)) {
          const II = "y" === dI ? CI.clientHeight : CI.clientWidth;
          OI(CI, dI, mI * II * .5), this.retryMove = {
            direction: LI,
            atMs: eI + 80
          }
        }
      }
      moveTo(II, LI, eI, AI, XI, aI) {
        const KI = this.tabStripNav.findTabContent(II, LI, AI);
        KI && "true" !== II.dataset.padSelected ? this.openTab(II, KI, AI, XI) : aI && !KI || this.setFocus(this.tabStripNav.redirect(II, LI, eI, AI), {
          byUser: !0
        })
      }
      openTab(II, LI, eI, AI) {
        (0, rI.d)(II), this.focusWhenFound((() => "true" !== II.dataset.padSelected ? null : this.tabStripNav.pickContentStart(LI, this.getEnabledCandidates(eI), eI)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: AI
        }
      }
      enterTab(II, LI, eI, AI) {
        this.move(eI, (II => {
          const LI = [...II.querySelectorAll(NA)].filter((LI => LI.closest(MA) === II));
          if (LI.length >= 2) {
            const II = LI[0].getBoundingClientRect(),
              eI = LI[1].getBoundingClientRect();
            return Math.abs(eI.top - II.top) > Math.abs(eI.left - II.left) ? "Right" : "Down"
          }
          const eI = II.getBoundingClientRect();
          return eI.height > eI.width ? "Right" : "Down"
        })(LI), AI, !1, !0), this.focused !== II || this.pendingFocus || this.activate(II)
      }
      handleScroll(II, LI) {
        const eI = (0, vI.l)(II.rightStick, .2);
        if (0 === eI.x && 0 === eI.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const AI = II.dtMs / 1e3;
        for (const aI of ["x", "y"]) {
          var XI;
          const II = eI[aI];
          if (0 === II) continue;
          const KI = null !== (XI = WI(this.focused, aI, LI.root)) && void 0 !== XI ? XI : lI(LI.root, aI);
          if (!KI) continue;
          const SI = Math.sign(II) * II * II * 1500 * AI + this.scrollRemainder[aI],
            fI = Math.trunc(SI);
          this.scrollRemainder[aI] = SI - fI, 0 !== fI && (OI(KI, aI, fI), this.scrolledInLayer = !0)
        }
      }
    };
    var bA = eI(12100);
    var kA = eI(12602),
      oA = eI(12607);
    const IX = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      LX = {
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
          ...IX,
          minIntervalMs: 1e3
        },
        preview: {
          ...IX,
          minIntervalMs: 0
        }
      };
    const eX = new class {
        constructor(II) {
          this.deps = II, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = II => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", II))
          }
        }
        play(II, LI) {
          const eI = LX[II];
          if (!this.deps.isVibrationOn() || eI.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const AI = this.lastPlayedMs[II];
          if (void 0 !== AI && LI - AI < eI.minIntervalMs) return !1;
          const XI = this.deps.getActuator();
          if (!XI) return !1;
          this.lastPlayedMs[II] = LI;
          const {
            duration: aI,
            strongMagnitude: KI,
            weakMagnitude: SI
          } = eI;
          try {
            XI.playEffect("dual-rumble", {
              duration: aI,
              strongMagnitude: KI,
              weakMagnitude: SI
            }).catch(this.logFailure)
          } catch (fI) {
            this.logFailure(fI)
          }
          return !0
        }
      }({
        getActuator: () => (II => {
          const LI = null === II || void 0 === II ? void 0 : II.vibrationActuator;
          return "function" === typeof(null === LI || void 0 === LI ? void 0 : LI.playEffect) ? LI : null
        })(KI.e.getActiveGamepad()),
        isVibrationOn: () => (0, TI.h)().vibration,
        isPadInUse: HI.l
      }),
      AX = II => {
        eX.play(II, performance.now())
      };
    var XX = eI(12105),
      aX = eI(5639),
      KX = eI(767),
      SX = eI(42),
      fX = eI(1187);
    class GX {
      constructor(II) {
        this.deps = II
      }
      check() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const LI = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!LI) return "skipped";
        const eI = II ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === eI || this.deps.readReportedVisitId() === eI ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(eI), this.deps.report(LI, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const uX = "controllerUsageReportedVisit";
    var yX = eI(1736),
      TX = eI(2294),
      HX = eI(1840),
      vX = eI(1493);
    const cX = II => ({
        translationKey: `controller:${II}`
      }),
      JX = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: cX("padButtonView"),
        Menu: cX("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: cX("padButtonDpadUp"),
        Down: cX("padButtonDpadDown"),
        Left: cX("padButtonDpadLeft"),
        Right: cX("padButtonDpadRight"),
        Home: cX("padButtonHome"),
        LeftStick: cX("padButtonLeftStick"),
        RightStick: cX("padButtonRightStick")
      },
      BX = {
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
          View: cX("padButtonCreate"),
          Menu: cX("padButtonOptions")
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
      hX = (II, LI) => {
        var eI;
        const AI = null !== (eI = BX[II][LI]) && void 0 !== eI ? eI : JX[LI];
        return "string" === typeof AI ? AI : (0, XI.y)(vX.i.get().getCurrentLanguageCode(), AI.translationKey)
      },
      pX = II => {
        let {
          glyph: LI,
          family: eI,
          className: AI
        } = II;
        const XI = (0, HI.B)(),
          aI = null !== eI && void 0 !== eI ? eI : XI,
          KI = (0, XX.g)(aI, LI);
        return (0, iI.jsx)("span", {
          className: QI()("ControllerGlyph", AI),
          role: "img",
          "aria-label": hX(aI, LI),
          style: {
            "--pad-glyph-mask": `url(${KI})`,
            "--pad-glyph-aspect": (0, XX.e)(aI, LI)
          }
        })
      };
    var zX = eI(2492);
    const dX = II => {
      let {
        action: LI
      } = II;
      const {
        t: eI
      } = (0, XI.C)();
      switch (LI.kind) {
        case "reload":
          return (0, iI.jsx)("span", {
            children: eI("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, iI.jsx)(zX.b, {
            text: LI.description ? [{
              icon: LI.icon
            }, ` ${LI.description}`] : [{
              icon: LI.icon
            }]
          });
        case "touchButton":
          return (0, iI.jsx)(zX.b, {
            text: LI.label
          })
      }
    };
    var CX = eI(12610);
    const wX = II => {
      let {
        hold: LI
      } = II;
      return (0, iI.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${LI.holdMs}ms`
        },
        children: (0, iI.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, LI.id)
    };
    var mX = eI(12639),
      UX = eI(12641),
      sX = eI(12650),
      WX = eI(12633);
    const FX = () => {
        const {
          gameState: II
        } = (0, fI.n)(["gameState"]), LI = (0, HI.A)(), [AI, XI] = (0, ZI.useState)(!1), [aI, KI] = (0, ZI.useState)(!1);
        return (0, ZI.useEffect)((() => {
          "inGame" === II && XI(!0)
        }), [II]), (0, ZI.useEffect)((() => {
          if (!AI) return;
          let II = null,
            LI = !1;
          return Promise.all([eI.e(100), eI.e(119), eI.e(343), eI.e(344), eI.e(109), eI.e(311), eI.e(327)]).then((() => eI(43882))).then((II => II.startWasmPadGameplay)).then((eI => {
            LI || (II = eI())
          })).catch((II => {
            console.error("Pad gameplay failed to load", II), LI || KI(!0)
          })), () => {
            var eI;
            LI = !0, null === (eI = II) || void 0 === eI || eI()
          }
        }), [AI]), (0, ZI.useEffect)((() => {
          aI && LI && (KI(!1), yX.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((II => {
            !0 === II && (0, TX.reloadBloxd)()
          })))
        }), [aI, LI]), (0, iI.jsxs)(iI.Fragment, {
          children: [(0, iI.jsx)(lX, {}), (0, iI.jsx)(nX, {}), (0, iI.jsx)(DX, {})]
        })
      },
      lX = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, HI.A)(), {
          gameState: eI,
          isUiHidden: AI
        } = (0, fI.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: aI
        } = (0, TI.o)(), KI = (0, CX.g)(), SI = (0, CX.j)(), [GI, yI] = (0, ZI.useState)(sX.e);
        return (0, HX.i)(WX.p, yI), !LI || aI || AI || "inGame" !== eI || !KI && !GI ? null : (0, iI.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [KI && (0, iI.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, iI.jsx)(pX, {
              glyph: (0, uI.k)("actionButton")
            }), (0, iI.jsx)(dX, {
              action: KI
            }), SI && (0, iI.jsx)("span", {
              className: "PadActionHintMore",
              children: II("controller:gameplayActionWheelHint")
            })]
          }), GI && (0, iI.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, iI.jsx)(pX, {
              glyph: (0, uI.k)("pickBlock")
            }), (0, iI.jsx)("span", {
              children: II("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      nX = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, HI.A)(), {
          gameState: eI,
          isUiHidden: AI
        } = (0, fI.n)(["gameState", "isUiHidden"]), [aI, KI] = (0, ZI.useState)(mX.c);
        return (0, HX.i)(WX.l, KI), LI && !AI && "inGame" === eI && aI ? (0, iI.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, iI.jsx)("span", {
            children: II("controller:gameplayDropStack")
          }), (0, iI.jsx)(wX, {
            hold: aI
          })]
        }) : null
      },
      DX = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, HI.A)(), {
          gameState: eI,
          isUiHidden: AI
        } = (0, fI.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: aI
        } = (0, TI.o)(), [KI, SI] = (0, ZI.useState)(UX.d);
        return (0, HX.i)(WX.j, SI), LI && !AI && "inGame" === eI && KI ? (0, iI.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!aI && (0, iI.jsx)(pX, {
            glyph: (0, uI.k)("attack")
          }), (0, iI.jsx)("span", {
            children: II("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var OX = eI(12656),
      MX = eI(4126),
      NX = eI(12083);
    const ZX = II => II && !(0, OX.e)(ye.c.get("shopInfo")),
      jX = () => {
        const II = "inGame" === (0, fI.n)(["gameState"]).gameState;
        return (0, MX.g)("shopInfo", (() => {
          (0, NX.h)(ZX(II))
        })), (0, ZI.useEffect)((() => {
          (0, NX.h)(ZX(II))
        }), [II]), null
      },
      QX = () => {
        const {
          t: II
        } = (0, XI.C)(), {
          hideButtonHints: LI
        } = (0, TI.o)();
        (0, HI.B)();
        const eI = (0, QL.g)();
        return (0, ZI.useEffect)((() => (() => {
          const II = yI.c.register({
              name: "inventory",
              isActive: Xe.isActive,
              onFrame: Xe.onFrame,
              onDeactivate: Xe.onDeactivate,
              wakePressActs: Xe.wakePressActs
            }),
            LI = II => {
              Xe.noteRealPointer(II), Xe.shouldBlockRealPointer(II) && II.stopPropagation()
            };
          for (const KI of ae) window.addEventListener(KI, LI, !0);
          const eI = (0, bI.m)((() => {
              "inventory" !== yI.c.getActiveConsumerName() && Xe.forgetSurface()
            })),
            AI = II => {
              const LI = II.target;
              (0, HI.l)() && (0, tI.h)(LI) && LI.closest(dL) && (0, bI.l)() && (0, bI.q)(LI)
            };
          document.addEventListener("focusout", AI, !0);
          const {
            invalidate: XI,
            onScroll: aI
          } = Xe.targets;
          return document.addEventListener("scroll", aI, !0), window.addEventListener("resize", XI), () => {
            II(), eI();
            for (const II of ae) window.removeEventListener(II, LI, !0);
            document.removeEventListener("scroll", aI, !0), document.removeEventListener("focusout", AI, !0), window.removeEventListener("resize", XI), Xe.targets.disconnect()
          }
        })()), []), (0, iI.jsxs)(iI.Fragment, {
          children: [(0, iI.jsx)(YI, {
            placer: Xe.ring,
            className: "InventorySlotCursorRing"
          }), eI.showing && !LI && (0, iI.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: PI(eI).map((LI => {
              let {
                actions: AI,
                labelKey: XI
              } = LI;
              return (0, iI.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [AI.map((II => (0, iI.jsx)(pX, {
                  glyph: (0, uI.k)(II)
                }, II))), (0, iI.jsx)("span", {
                  children: II(`controller:${XI}`)
                }), "inventoryDrop" === XI && eI.dropStackHold && (0, iI.jsx)(wX, {
                  hold: eI.dropStackHold
                })]
              }, XI)
            }))
          })]
        })
      },
      iX = [{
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
      VX = II => Array.from(II).map((II => ({
        type: "char",
        char: II,
        width: 1
      }))),
      EX = function(II) {
        return {
          type: "command",
          command: II,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      xX = [EX("page", 2), EX("otherPage"), EX("caretLeft"), EX("space", 3), EX("caretRight"), EX("close", 1.5), EX("submit", 1.5)],
      YX = [EX("page", 2), EX("otherPage"), EX("caretLeft"), EX("space", 2), EX("caretRight"), EX("newline"), EX("close", 1.5), EX("submit", 1.5)],
      rX = [
        [...VX("1234567890"), EX("backspace")], VX("qwertyuiop/"), VX("asdfghjkl'?"), [EX("shift", 2), ...VX("zxcvbnm,.")]
      ],
      RX = [
        [...VX("1234567890"), EX("backspace")], VX("!@#$%^&*()/"), VX('-_=+[]{};:"'), VX("~`|\\<>'\u20ac\xa3,.")
      ],
      qX = {
        letters: rX,
        accents: [
          [...VX("1234567890"), EX("backspace")], VX("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), VX("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [EX("shift", 2), ...VX("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: RX
      },
      tX = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      gX = (II, LI) => "letters" === II ? LI ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === II ? "symbols" : "accents"
      },
      PX = function(II, LI) {
        const eI = ((II, LI) => [...qX[II], LI ? YX : xX])(II, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === LI) return eI;
        const AI = Math.min(2, bX(eI[0]) / LI);
        return [Array.from({
          length: LI
        }, ((II, LI) => ({
          type: "phrase",
          phraseIndex: LI,
          width: AI
        }))), ...eI]
      },
      bX = II => II.reduce(((II, LI) => II + LI.width), 0),
      kX = II => Math.max(...II.map(bX)),
      oX = (II, LI) => {
        const eI = II[LI.row];
        let AI = (kX(II) - bX(eI)) / 2;
        for (let XI = 0; XI < LI.col; XI++) AI += eI[XI].width;
        return AI + eI[LI.col].width / 2
      },
      Ia = (II, LI, eI) => {
        let AI = 0,
          XI = 1 / 0;
        for (let aI = 0; aI < II[LI].length; aI++) {
          const KI = Math.abs(oX(II, {
            row: LI,
            col: aI
          }) - eI);
          KI < XI - 1e-9 && (AI = aI, XI = KI)
        }
        return AI
      },
      La = (II, LI) => {
        const eI = Math.max(0, Math.min(II.length - 1, LI.row));
        return {
          row: eI,
          col: Math.max(0, Math.min(II[eI].length - 1, LI.col))
        }
      },
      ea = (II, LI, eI) => "once" === II && LI - eI <= 400 ? "caps" : "off" === II ? "once" : "off",
      Aa = (II, LI) => "once" === II && (II => II.toLowerCase() !== II.toUpperCase())(LI) ? "off" : II,
      Xa = (II, LI, eI) => {
        if ("symbols" === LI || "off" === eI) return II;
        const AI = II.toUpperCase();
        return 1 === AI.length ? AI : II
      };
    var aa = eI(12517),
      Ka = eI(12669);
    const Sa = {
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
      fa = ["Ly", "nameTag"],
      Ga = II => {
        const LI = II.target instanceof HTMLTextAreaElement && !fa.includes(II.kind);
        return PX(II.page, "chat" === II.kind ? Ka.g.length : 0, LI)
      },
      ua = II => {
        const LI = II.getBoundingClientRect(),
          eI = window.innerHeight,
          AI = LI.top + LI.height / 2 < eI / 2 ? "bottom" : "top",
          XI = "bottom" === AI ? eI - LI.bottom - 6 : LI.top - 6;
        return {
          placement: AI,
          maxHeightPx: Math.min(.46 * eI, Math.max(.3 * eI, XI))
        }
      },
      ya = II => {
        (0, Oe.k)(II) ? (0, Oe.d)().close(): (PA.noteChosenStop(II), II.blur())
      };
    class Ta {
      constructor(II) {
        this.host = II, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(II, LI) {
        this.phraseTexts = II, this.phrasesFill = LI
      }
      pressKey(II) {
        const LI = this.host.getState(),
          eI = Ga(LI),
          AI = eI[II.row][II.col];
        this.host.setState({
          ...LI,
          focus: II,
          preferredX: oX(eI, II)
        }), "char" === AI.type ? this.typeChar(AI.char) : "command" === AI.type ? this.runCommand(AI.command) : this.sendPhrase(AI.phraseIndex)
      }
      runCommand(II) {
        const LI = this.host.getState();
        switch (II) {
          case "backspace":
            (0, tI.c)(LI.target);
            break;
          case "space":
            (0, tI.d)(LI.target, " ");
            break;
          case "newline":
            (0, tI.d)(LI.target, "\n");
            break;
          case "caretLeft":
            (0, tI.l)(LI.target, -1);
            break;
          case "caretRight":
            (0, tI.l)(LI.target, 1);
            break;
          case "shift": {
            const II = performance.now();
            this.host.setState({
              ...LI,
              shift: ea(LI.shift, II, this.lastShiftPressMs)
            }), this.lastShiftPressMs = II;
            break
          }
          case "page":
          case "otherPage": {
            const eI = gX(LI.page, LI.accentsFirst)[II];
            this.host.setState({
              ...LI,
              page: eI,
              focus: La(Ga({
                ...LI,
                page: eI
              }), LI.focus)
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
            (0, Oe.k)(LI.target) && (0, Oe.d)().selectNextChannel()
        }
      }
      submit() {
        var II, LI;
        const {
          target: eI
        } = this.host.getState();
        this.host.hide(), (0, Oe.k)(eI) ? (0, Oe.d)().submit() : (PA.noteChosenStop(eI), null === (II = (LI = (0, Oe.g)(eI)).submit) || void 0 === II || II.call(LI), document.activeElement === eI && eI.blur())
      }
      close() {
        const {
          target: II
        } = this.host.getState();
        this.host.hide(), ya(II)
      }
      typeChar(II) {
        const {
          target: LI,
          page: eI,
          shift: AI
        } = this.host.getState();
        (0, tI.d)(LI, Xa(II, eI, AI)), this.host.setState({
          ...this.host.getState(),
          shift: Aa(AI, II)
        })
      }
      sendPhrase(II) {
        if (this.phrasesFill) {
          const {
            target: LI
          } = this.host.getState(), eI = this.phraseTexts[II];
          eI && (LI.setSelectionRange(0, LI.value.length), (0, tI.d)(LI, eI))
        } else Ka.h.claim(performance.now()) && (this.host.hide(), (0, Oe.d)().sendLine(this.phraseTexts[II]))
      }
    }
    var Ha = eI(12532);
    const va = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      ca = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Ja {
      constructor(II, LI) {
        this.host = II, this.editor = LI, this.lastDirection = null, this.navRepeat = new vI.b((0, cI.d)(va)), this.commandRepeats = new Map(iX.filter((II => {
          let {
            repeats: LI
          } = II;
          return LI
        })).map((II => {
          let {
            command: LI
          } = II;
          return [LI, (0, cI.d)(ca)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const II of this.commandRepeats.values()) II.reset()
      }
      onVisibleFrame(II) {
        const LI = performance.now();
        for (const {
            command: XI,
            action: aI
          }
          of iX) {
          const eI = (0, uI.k)(aI),
            AI = this.commandRepeats.get(XI);
          if ((AI ? AI.update(II.isHeld(eI), LI) : II.wasPressed(eI)) && (this.editor.runCommand(XI), !this.host.getState().visible)) return
        }
        if (II.wasPressed((0, uI.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const eI = this.readNavDirection(II);
        this.lastDirection = eI;
        const AI = this.navRepeat.update(eI, LI);
        AI && this.navigate(AI)
      }
      onHiddenFrame(II, LI) {
        var eI;
        if (II.wasPressed((0, uI.k)("keyboardClose"))) return void ya(LI);
        const AI = (0, uI.k)("keyboardType");
        if (II.wasPressed(AI)) return yI.c.consumeButton(AI), void this.host.open(LI);
        const XI = this.readNavDirection(II),
          aI = null !== XI && XI !== this.lastDirection;
        if (this.lastDirection = XI, !aI || (0, Oe.k)(LI)) return;
        const KI = (null === (eI = (0, fA.h)()) || void 0 === eI ? void 0 : eI.root.contains(LI)) || null !== LI.closest(".EntireInventoryWrapper");
        ya(LI), KI && yI.c.handOffHeldInput()
      }
      navigate(II) {
        const LI = this.host.getState();
        if ("Up" === II && 0 === LI.focus.row && "chat" === LI.kind) return (0, Oe.d)().stepHistory(), void this.host.setState({
          ...LI
        });
        const eI = ((II, LI, eI, AI) => {
          if ("Left" === eI || "Right" === eI) {
            const AI = II[LI.row].length,
              XI = (LI.col + ("Right" === eI ? 1 : -1) + AI) % AI,
              aI = {
                row: LI.row,
                col: XI
              };
            return {
              pos: aI,
              preferredX: oX(II, aI)
            }
          }
          const XI = (LI.row + ("Down" === eI ? 1 : -1) + II.length) % II.length;
          return {
            pos: {
              row: XI,
              col: Ia(II, XI, AI)
            },
            preferredX: AI
          }
        })(Ga(LI), LI.focus, II, LI.preferredX);
        this.host.setState({
          ...LI,
          focus: eI.pos,
          preferredX: eI.preferredX
        })
      }
      readNavDirection(II) {
        for (const LI of vI.C)
          if (II.isHeld(LI)) return LI;
        return (0, vI.cb)((0, vI.l)(II.leftStick, (0, TI.h)().moveDeadzone))
      }
    }
    const Ba = ["Up", "Down", "Left", "Right"],
      ha = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const pa = new class {
      constructor() {
        this.state = Sa, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Ta(this), this.padInput = new Ja(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(II) {
        const LI = II.visible !== this.state.visible;
        this.state = II;
        for (const eI of this.listeners) eI();
        LI && GI.i.zy(Ha.d, II.visible)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      install() {
        const II = yI.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, tI.h)(document.activeElement),
            onFrame: II => {
              this.onFrame(II)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: II => Ba.includes(II) || !this.state.visible && II === (0, uI.k)("keyboardType")
          }),
          LI = II => {
            const LI = II.target;
            (0, tI.h)(LI) && (LI === this.pendingChatInput || (0, HI.l)() ? this.open(LI) : this.state.visible && LI !== this.state.target && (this.ownedField = null, this.hide()))
          },
          eI = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          AI = II => {
            II.isTrusted && this.state.visible && (II => !II.repeat && !ha.has(II.key) && !(0, aa.d)(II.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(II.key))(II) && this.hide()
          },
          XI = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...ua(this.state.target)
            })
          };
        document.addEventListener("focusin", LI, !0), document.addEventListener("focusout", eI, !0), window.addEventListener("keydown", AI, !0), window.addEventListener("resize", XI);
        const aI = GI.i.subscribe(WX.d, (() => {
            this.openChat()
          })),
          KI = GI.i.subscribe(Ha.e, (II => {
            this.openForField(II)
          }));
        return () => {
          II(), document.removeEventListener("focusin", LI, !0), document.removeEventListener("focusout", eI, !0), window.removeEventListener("keydown", AI, !0), window.removeEventListener("resize", XI), GI.i.unsubscribe(aI), GI.i.unsubscribe(KI), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const II = (0, Oe.d)();
        II ? document.activeElement !== II.input ? (this.clearPendingChat(), this.pendingChatInput = II.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), II.open()) : this.open(II.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(II) {
        (0, tI.h)(II) ? (document.activeElement !== II && II.focus(), document.activeElement === II && this.open(II)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", II)
      }
      open(II) {
        var LI;
        if (this.clearPendingChat(), this.ownedField = II, this.state.visible && this.state.target === II) return;
        this.restoreInputMode(), (0, tI.n)(II), this.savedInputMode = II.getAttribute("inputmode"), II.setAttribute("inputmode", "none");
        const eI = {
          ...Sa,
          visible: !0,
          target: II,
          kind: (0, Oe.k)(II) ? "chat" : null !== (LI = (0, Oe.g)(II).kind) && void 0 !== LI ? LI : null,
          accentsFirst: (AI = vX.i.get().getCurrentLanguageCode(), tX.has(AI)),
          ...ua(II)
        };
        var AI;
        const XI = Ga(eI),
          aI = ((II, LI) => {
            for (let eI = 0; eI < II.length; eI++) {
              const AI = II[eI].findIndex((II => "char" === II.type && II.char === LI));
              if (-1 !== AI) return {
                row: eI,
                col: AI
              }
            }
            return null
          })(XI, "q");
        this.padInput.reset(), this.setState({
          ...eI,
          focus: aI,
          preferredX: oX(XI, aI)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Sa))
      }
      onFrame(II) {
        if (this.releaseLostField()) return;
        const LI = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(II) : (0, tI.h)(LI) && this.padInput.onHiddenFrame(II, LI)
      }
      releaseLostField() {
        const II = this.ownedField;
        return !(null === II || II.isConnected && document.activeElement === II) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: II
        } = this.state;
        II && (null === this.savedInputMode ? II.removeAttribute("inputmode") : II.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var za = eI(12672),
      da = eI(5497),
      Ca = eI(1533);
    const wa = new Map(iX.map((II => {
        let {
          command: LI,
          action: eI
        } = II;
        return [LI, eI]
      }))),
      ma = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Ua = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Ly: "controller:keyboardTargetBookTitle"
      },
      sa = II => {
        const LI = (() => {
          const [, II] = (0, ZI.useReducer)((II => II + 1), 0);
          return II
        })();
        (0, ZI.useEffect)((() => {
          if (!II) return;
          const eI = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const XI of eI) II.addEventListener(XI, LI);
          document.addEventListener("selectionchange", LI);
          const AI = new MutationObserver(LI);
          return AI.observe(II, {
            attributeFilter: ["placeholder"]
          }), () => {
            AI.disconnect();
            for (const AI of eI) II.removeEventListener(AI, LI);
            document.removeEventListener("selectionchange", LI)
          }
        }), [II, LI])
      },
      Wa = II => {
        II.preventDefault()
      },
      Fa = II => {
        "mouse" !== II.pointerType && II.preventDefault()
      },
      la = () => {
        var II;
        const {
          t: LI
        } = (0, XI.C)(), eI = (() => {
          const [II, LI] = (0, ZI.useState)(pa.getState());
          return (0, ZI.useEffect)((() => pa.subscribe((() => {
            LI(pa.getState())
          }))), []), II
        })(), AI = (0, HI.A)(), aI = (0, ZI.useRef)(null);
        (0, TI.o)(), (0, HI.B)(), (0, ZI.useEffect)((() => {
          const II = pa.install(),
            LI = null;
          return () => {
            II(), null === LI || void 0 === LI || LI()
          }
        }), []);
        const KI = (0, za.o)(),
          SI = eI.visible && "chat" === eI.kind ? eI.target : null;
        sa(SI);
        const fI = null !== (II = null === SI || void 0 === SI ? void 0 : SI.value) && void 0 !== II ? II : "",
          GI = (0, Ka.d)(fI, fI.startsWith("/") ? (0, da.f)() : [], Ka.g.length),
          yI = fI.startsWith("/"),
          vI = yI ? Ka.g.map(((II, LI) => {
            var eI;
            return null !== (eI = GI[LI]) && void 0 !== eI ? eI : ""
          })) : KI;
        if ((0, ZI.useEffect)((() => {
            pa.editor.setPhraseRow(vI, yI)
          })), (0, ZI.useEffect)((() => {
            const II = aI.current;
            if (II) return II.addEventListener("touchstart", Wa, {
              passive: !1
            }), () => {
              II.removeEventListener("touchstart", Wa)
            }
          }), [eI.visible]), !eI.visible) return null;
        const cI = Ga(eI),
          JI = kX(cI),
          BI = II => "char" === II.type ? Xa(II.char, eI.page, eI.shift) : "phrase" === II.type ? vI[II.phraseIndex] : (II => {
            switch (II) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === eI.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return ma[gX(eI.page, eI.accentsFirst)[II]];
              case "space":
                return LI("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return LI("chat" === eI.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(II.command),
          hI = II => {
            pa.editor.pressKey(II)
          };
        return (0, iI.jsxs)(Ca.b, {
          level: 3,
          ref: aI,
          className: QI()(Oe.q, "top" === eI.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: eI.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": cI.length,
            "--pad-keyboard-height": `${eI.maxHeightPx}px`
          },
          onPointerDown: Fa,
          onMouseDown: Wa,
          children: [(0, iI.jsx)(na, {
            target: eI.target,
            label: eI.kind ? LI(Ua[eI.kind]) : eI.target.placeholder || LI("controller:keyboardTargetText")
          }), (0, iI.jsx)("div", {
            className: "PadKeyboardRows",
            children: cI.map(((II, LI) => (0, iI.jsx)("div", {
              className: QI()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === II[0].type
              }),
              children: II.map(((II, XI) => {
                const aI = AI && eI.focus.row === LI && eI.focus.col === XI,
                  KI = "command" === II.type ? wa.get(II.command) : void 0;
                return (0, iI.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: II.width / JI * 100 + "%"
                  },
                  children: (0, iI.jsxs)(Ca.b, {
                    level: 2,
                    className: QI()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: aI,
                      PadKeyboardKeyCommand: "command" === II.type,
                      PadKeyboardKeyPhrase: "phrase" === II.type,
                      PadKeyboardKeyActive: "command" === II.type && "shift" === II.command && "off" !== eI.shift,
                      PadKeyboardKeySubmit: "command" === II.type && "submit" === II.command
                    }),
                    role: "button",
                    onClick: () => {
                      hI({
                        row: LI,
                        col: XI
                      })
                    },
                    onTouchEnd: II => {
                      var eI, AI;
                      II.preventDefault(), eI = II.changedTouches[0], AI = II.currentTarget.getBoundingClientRect(), eI && eI.clientX >= AI.left && eI.clientX <= AI.right && eI.clientY >= AI.top && eI.clientY <= AI.bottom && hI({
                        row: LI,
                        col: XI
                      })
                    },
                    children: [(0, iI.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: BI(II)
                    }), AI && KI && (0, iI.jsx)(pX, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, uI.k)(KI)
                    })]
                  })
                }, XI)
              }))
            }, LI)))
          })]
        })
      },
      na = II => {
        let {
          target: LI,
          label: eI
        } = II;
        sa(LI);
        const AI = (0, ZI.useRef)(null),
          XI = (0, ZI.useRef)(null),
          aI = LI instanceof HTMLTextAreaElement;
        (0, ZI.useLayoutEffect)((() => {
          const II = AI.current,
            LI = XI.current;
          aI ? II.scrollTop = LI.offsetTop - II.clientHeight / 2 : II.scrollLeft = LI.offsetLeft - II.clientWidth / 2
        }));
        const {
          value: KI,
          start: SI,
          end: fI
        } = (0, tI.r)(LI), GI = "password" === LI.type ? "\u2022".repeat(KI.length) : KI;
        return (0, iI.jsxs)(Ca.b, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, iI.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: eI
          }), (0, iI.jsxs)("div", {
            ref: AI,
            className: QI()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: aI
            }),
            children: [(0, iI.jsx)("span", {
              children: GI.slice(0, SI)
            }), (0, iI.jsx)("span", {
              ref: XI,
              className: "PadKeyboardCaret"
            }), SI !== fI && (0, iI.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: GI.slice(SI, fI)
            }), (0, iI.jsx)("span", {
              children: GI.slice(fI)
            }), 0 === GI.length && LI.placeholder && LI.placeholder !== eI && (0, iI.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: LI.placeholder
            })]
          })]
        })
      };
    var Da = eI(1784),
      Oa = eI(6265);
    const Ma = function() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return LI.map(uI.k)
      },
      Na = (II, LI) => {
        const eI = Pe(II);
        return eI ? [{
          glyphs: [eI],
          labelKey: LI
        }] : []
      },
      Za = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      ja = "--pad-hint-bar-clearance",
      Qa = "[data-pad-hint-bar-avoid]",
      ia = II => {
        const LI = [];
        for (const eI of II)(0, kI.j)(eI) && LI.push(eI.getBoundingClientRect());
        return LI
      },
      Va = II => {
        if (!II) return null;
        const LI = (0, fA.h)(),
          eI = LI ? ia(((II, LI) => {
            const eI = II.closest(Qa);
            return eI ? [eI] : ("popup" === LI ? document : II).querySelectorAll(Qa)
          })(LI.root, LI.layer.kind)) : [],
          AI = !LI || LI.root.hasAttribute("data-pad-shows-hud");
        if (((0, Oa.j)(null === LI || void 0 === LI ? void 0 : LI.layer.kind, (0, Oa.n)()) || AI) && eI.push(...ia(document.querySelectorAll(Za.join(",")))), 0 === eI.length) return null;
        const {
          width: XI,
          height: aI
        } = II.getBoundingClientRect(), KI = window.innerHeight - 8, SI = (0, Oa.s)(KI, {
          width: XI,
          height: aI
        }, window.innerWidth / 2, eI, 8);
        return SI === KI ? null : Math.round(window.innerHeight - SI)
      },
      Ea = II => {
        const LI = document.documentElement.style,
          eI = II ? `${Math.round(window.innerHeight-II.getBoundingClientRect().top)}px` : "";
        LI.getPropertyValue(ja) !== eI && (eI ? LI.setProperty(ja, eI) : LI.removeProperty(ja))
      },
      xa = () => {
        const {
          t: II
        } = (0, XI.C)(), {
          hideButtonHints: LI
        } = (0, TI.o)(), eI = (0, HI.A)(), [AI, aI] = (0, ZI.useState)(!1), [KI, GI] = (0, ZI.useState)([]), [cI, JI] = (0, ZI.useState)(null), BI = (0, ZI.useRef)(null), hI = (0, ZI.useRef)(null);
        (0, HX.i)(Ha.d, (II => {
          aI(II)
        })), (0, HX.i)(Oa.r, (() => {
          var II;
          null === (II = hI.current) || void 0 === II || II.call(hI)
        }));
        const pI = eI && !LI && !AI;
        return (0, ZI.useEffect)((() => {
          if (!pI) return;
          let II = null;
          const LI = () => {
            const LI = (() => {
                var II;
                const LI = yI.c.getActiveConsumerName(),
                  eI = (0, Oa.h)();
                if (eI) {
                  const II = (0, uI.k)(eI),
                    LI = "emoteWheel" === eI && "wheel" === (0, TI.h)().emoteButton || !(0, vI.F)(yI.c.getLastFrame().values, II) ? {
                      glyphs: Ma("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [II],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, uI.A)(II)],
                    labelKey: "controller:wheelChoose"
                  }, LI, {
                    glyphs: Ma("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const AI = (0, fA.h)();
                if (!AI || "focus" !== LI && "cursor" !== LI) return (0, Oa.d)(uI.k);
                const XI = [],
                  aI = {
                    glyphs: Ma("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  KI = (0, rI.x)(AI.root),
                  SI = KI ? !(0, kI.o)(KI) : Boolean(AI.layer.close),
                  GI = !KI && AI.layer.closeLabelKey ? AI.layer.closeLabelKey : aI.labelKey,
                  HI = SI ? [{
                    ...aI,
                    labelKey: GI
                  }] : [],
                  cI = Ze(AI.layer.kind) ? [{
                    glyphs: Ma("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === LI) return XI.push({
                  glyphs: Ma("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), XI.push({
                  glyphs: Ma("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), XI.push(...HI), XI.push(...cI), XI.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), CA() && XI.push({
                  glyphs: Ma("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), XI;
                const JI = PA.getFocused();
                JI && (0, WA.d)(JI) ? XI.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : JI && (0, rI.E)(JI) ? XI.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : XI.push({
                  glyphs: Ma("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const BI = JI ? null === (II = Be(JI)) || void 0 === II ? void 0 : II.dataset.padSecondary : void 0;
                BI && XI.push({
                  glyphs: Ma("menuSecondary"),
                  labelKey: BI
                }), XI.push(...null !== JI && void 0 !== JI && JI.closest("[data-pad-friends-column]") ? [aI] : HI), XI.push(...cI);
                const hI = "home" === AI.layer.kind;
                if (IA(AI.root) || !Ee(AI.root) && !LA(AI) ? hI && XI.push({
                    glyphs: Ma("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : XI.push({
                    glyphs: Ma("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), hI && (XI.push(...Na("inventory", "controller:menusFriends")), BI || XI.push({
                    glyphs: Ma("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), XI.push(...Na("pause", "general:menu")), XI.push(...Na("leaderboard", "controller:menusNotifications"))), "inGame" === fI.e.get("gameState") && "popup" !== AI.layer.kind && (0, fe.z)()) {
                  const II = (0, ue.m)(Ge.h.stack()) && oe();
                  XI.push(...Na("leaderboard", II ? "controller:menusLobby" : "controller:menusClose"))
                }
                return XI.push({
                  glyphs: Ma("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), XI
              })(),
              eI = Va(BI.current),
              AI = ((II, LI) => `${II.map((II=>`${II.glyphs.join("+")}:${II.labelKey}`)).join("|")}@${LI}`)(LI, eI);
            AI !== II && (II = AI, (0, SI.unstable_batchedUpdates)((() => {
              GI(LI), JI(eI)
            }))), Ea(BI.current)
          };
          LI(), hI.current = LI;
          const eI = requestAnimationFrame(LI),
            AI = setInterval(LI, 150);
          return () => {
            hI.current = null, cancelAnimationFrame(eI), clearInterval(AI), Ea(null)
          }
        }), [pI]), (0, ZI.useLayoutEffect)((() => {
          if (!pI) return;
          if (0 === KI.length) return void Ea(null);
          const II = Va(BI.current);
          II === cI ? Ea(BI.current) : JI(II)
        }), [pI, KI, cI]), pI && 0 !== KI.length ? (0, iI.jsx)("div", {
          ref: BI,
          className: "PadButtonHintBar SmallTextBold",
          style: null === cI ? void 0 : {
            bottom: cI
          },
          "aria-hidden": !0,
          children: KI.map((LI => (0, iI.jsxs)("div", {
            className: "PadButtonHint",
            children: [LI.glyphs.map((II => (0, iI.jsx)(pX, {
              glyph: II,
              className: "PadButtonHintGlyph"
            }, II))), (0, iI.jsx)("span", {
              children: II(LI.labelKey)
            })]
          }, LI.labelKey)))
        }) : null
      };
    var Ya = eI(2299);
    const ra = [kI.b, "label", "[data-pad-slider]"].join(","),
      Ra = "data-pad-cursor-probe",
      qa = II => {
        var LI;
        const eI = (II => {
          const LI = [];
          for (let AI = II; AI && AI !== document.body && AI !== document.documentElement && (LI.push(AI), !(LI.length > 8)); AI = AI.parentElement);
          const eI = document.documentElement.classList.contains(HI.s) ? LI[LI.length - 1] : void 0;
          null === eI || void 0 === eI || eI.setAttribute(Ra, "");
          try {
            return LI.map((II => ({
              element: II,
              cursor: getComputedStyle(II).cursor
            })))
          } finally {
            null === eI || void 0 === eI || eI.removeAttribute(Ra)
          }
        })(II);
        if ("pointer" !== (null === (LI = eI[0]) || void 0 === LI ? void 0 : LI.cursor)) return null;
        let AI = 0;
        for (; AI + 1 < eI.length && "pointer" === eI[AI + 1].cursor;) AI++;
        return eI[AI].element
      },
      ta = (II, LI, eI, AI) => {
        const XI = AI.root.contains(II) ? AI.root : null;
        for (let aI = II; aI && aI !== document.body && aI !== document.documentElement; aI = aI.parentElement) {
          if (aI instanceof HTMLElement && sI(aI, LI) && DI(aI, LI, eI)) return aI;
          if (aI === XI) break
        }
        return "home" === AI.layer.kind || "gamePage" === AI.layer.kind ? ((II, LI) => {
          const eI = document.scrollingElement;
          return eI instanceof HTMLElement && ![document.documentElement, document.body].some((LI => {
            const eI = getComputedStyle(LI),
              AI = "y" === II ? eI.overflowY : eI.overflowX;
            return "hidden" === AI || "clip" === AI
          })) && DI(eI, II, LI) ? eI : null
        })(LI, eI) : null
      };
    const ga = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, cI.d)(vI.s), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const II = yI.c.register({
              name: "cursor",
              isActive: () => "cursor" === wA(),
              onFrame: II => {
                this.onFrame(II)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: II => (0, yI.f)(II) || II === (0, uI.k)("menuConfirm") && (0, rI.G)((0, HI.d)())
            }),
            LI = (0, fA.k)((II => {
              const LI = II.getRoot();
              LI && this.layerPoints.delete(LI), LI === this.layerRoot && (this.layerRoot = null)
            })),
            eI = GI.i.subscribe("appManagerUpdated|activeInputDevice", (II => {
              "gamepad" !== II && this.active && !this.hidden && this.hide()
            }));
          return () => {
            II(), LI(), GI.i.unsubscribe(eI), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, HI.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.zy()
        }
        activate(II) {
          this.active = !0, this.hidden = !1;
          const LI = pA();
          !LI || LI.root && LI.root !== II.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(II), this.jumpTo(LI.point))
        }
        jumpTo(II) {
          this.state = {
            x: II.x,
            y: II.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.zy())
        }
        onFrame(II) {
          const LI = (0, fA.h)();
          if (!LI) return;
          if (this.active || this.activate(LI), this.followPage(LI)) return;
          this.followLayer(LI);
          const eI = II.wokeDevice ? (0, HI.d)() : null;
          if (eI && this.jumpTo(eI), !(0, HI.l)()) return void this.hide();
          const AI = (0, uI.k)("menuToggleCursor");
          if (II.wasPressed(AI)) return yI.c.consumeButton(AI), void hA(this.getHandoff(null));
          if (this.handBackToFocus(II)) return;
          const XI = (0, uI.k)("menuConfirm"),
            aI = (0, uI.k)("menuSecondary");
          if (II.wasPressed((0, uI.k)("menuBack"))) return (0, rI.k)(LI.root) || (0, rI.f)(LI.root) || (0, fA.d)(), void this.zy();
          if (XA(null, II, LI)) return II.wasReleased(XI) && this.press && (this.updateHit(!1), this.updateConfirm(II, XI)), void this.zy();
          if (document.pointerLockElement) return void this.hide();
          const KI = mA() ? {
              x: 0,
              y: 0
            } : (II => {
              const LI = (II, LI) => (II ? 1 : 0) - (LI ? 1 : 0);
              return {
                x: LI(II.isHeld("Right"), II.isHeld("Left")),
                y: LI(II.isHeld("Down"), II.isHeld("Up"))
              }
            })(II),
            SI = (0, TI.h)().moveDeadzone,
            fI = ((II, LI) => {
              const eI = (0, vI.l)(II, zI(LI));
              return Math.hypot(eI.x, eI.y)
            })(II.leftStick, SI) > 0 || 0 !== KI.x || 0 !== KI.y;
          if (this.hidden) {
            const LI = II.wasPressed(XI),
              eI = II.wasPressed(aI);
            if (!fI && !wI(II.rightStick) && !LI && !eI && !II.wokeDevice) return void this.zy();
            if (this.hidden = !1, this.updateHit(!1), LI || eI) return LI && (this.press = {
              kind: "ignored"
            }, II.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.zy()
          }
          this.movePendingPageStart(fI);
          const GI = this.getPoint();
          this.state = CI(this.state, {
            stick: II.leftStick,
            moveDeadzone: SI,
            dpad: KI,
            dtMs: II.dtMs,
            cursorSpeedPercent: (0, TI.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const cI = this.state.x !== GI.x || this.state.y !== GI.y,
            JI = [XI, aI].some((LI => II.wasPressed(LI) || II.wasReleased(LI)));
          (cI || JI || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(cI), this.updateConfirm(II, XI), this.updateSecondary(II, aI), this.updateScroll(II, LI), this.zy()
        }
        followPage(II) {
          const LI = "home" === II.layer.kind || "gamePage" === II.layer.kind,
            eI = this.page;
          if (this.page = LI ? {
              key: (0, fA.p)(II.layer),
              root: II.root
            } : null, !this.page || !eI || eI.root !== II.root || eI.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(II), "hybrid" === BA()) return vA = null, TA = null, cA.lock(), !0;
          const {
            key: AI
          } = this.page;
          return this.pendingPageStart = {
            root: II.root,
            key: AI,
            returning: PA.notePageEnteredByCursor(AI),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(II) {
          const LI = this.pendingPageStart;
          if (!LI) return;
          if (II || LI.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const eI = LI.returning ? PA.recallStop(LI.root, LI.key) : null;
          if (!eI && LI.returning && performance.now() - LI.enteredAtMs < 1e3) return;
          const AI = null !== eI && void 0 !== eI ? eI : PA.pickInitial(LI.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: LI.enteredAtMs
          });
          AI && (this.pendingPageStart = null, this.jumpTo((0, rI.A)(AI)))
        }
        setLayer(II) {
          this.layerRoot = II.root, this.layerOrder = II.order
        }
        followLayer(II) {
          var LI;
          if (II.root === this.layerRoot) return;
          null !== (LI = this.layerRoot) && void 0 !== LI && LI.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const eI = this.layerPoints.get(II.root),
            AI = eI && II.order <= this.layerOrder ? eI : PA.getLayerStartPoint(II.root);
          this.setLayer(II), this.jumpTo(AI)
        }
        getHandoff(II) {
          var LI;
          return {
            point: this.getPoint(),
            element: null !== (LI = this.interactive) && void 0 !== LI ? LI : this.findDraggedSliderNearby(),
            direction: II
          }
        }
        findDraggedSliderNearby() {
          const II = this.draggedSlider;
          if (null === II || void 0 === II || !II.isConnected) return null;
          const LI = II.getBoundingClientRect(),
            {
              y: eI
            } = this.getPoint();
          return eI >= LI.top - 40 && eI <= LI.bottom + 40 ? II : null
        }
        handBackToFocus(II) {
          if (!mA()) return !1;
          const LI = vI.C.find((LI => II.wasPressed(LI)));
          return !!LI && (eI = this.getHandoff(LI), vA = uA(eI), TA = null, cA.lock(), yI.c.handOffHeldInput(), !0);
          var eI
        }
        getAssistContext() {
          const II = this.interactive;
          if (null === II || void 0 === II || !II.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const LI = II.getBoundingClientRect();
          if (LI.width > .4 * window.innerWidth || LI.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const eI = (0, TI.h)().cursorMagnetism && !(0, Ya.i)(II) && !II.closest("[data-pad-slider]"),
            AI = this.magnet && this.magnet !== II && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : LI;
          return {
            overInteractive: !0,
            magnetTarget: eI ? {
              x: AI.left + AI.width / 2,
              y: AI.top + AI.height / 2
            } : null
          }
        }
        updateHit(II) {
          this.lastHitTestMs = performance.now();
          const LI = this.getPoint(),
            eI = document.elementFromPoint(LI.x, LI.y),
            AI = eI && !(0, BI.n)(eI) && (II => {
              var LI;
              const eI = (0, fA.h)();
              return !(eI && !eI.root.contains(II) && !II.closest(".tooltip-container")) || !(null !== (LI = document.getElementById("root")) && void 0 !== LI && LI.contains(II))
            })(eI) ? eI : null;
          if (AI !== this.hit) return (0, rI.o)(this.hit, AI, LI), this.hit = AI, void this.setInteractive(AI ? (II => {
            const LI = II.closest(ra);
            if (LI) {
              var eI, AI;
              const II = null !== (eI = null === (AI = LI.parentElement) || void 0 === AI ? void 0 : AI.closest("[data-pad-focusable]")) && void 0 !== eI ? eI : LI;
              return (0, kI.o)(II) ? {
                element: null,
                magnet: null
              } : {
                element: II,
                magnet: LI
              }
            }
            const XI = qa(II);
            return {
              element: XI,
              magnet: XI
            }
          })(AI) : {
            element: null,
            magnet: null
          });
          II && AI && (0, rI.o)(AI, AI, LI)
        }
        setInteractive(II) {
          let {
            element: LI,
            magnet: eI
          } = II;
          this.interactive = LI, this.magnet = eI
        }
        clearHover() {
          this.hit && (0, rI.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const II = this.hit;
          if (!II || (0, rI.E)(II)) return {
            kind: "ignored"
          };
          const LI = (0, WA.d)(II),
            eI = II.closest("[data-pad-slider]");
          return LI && eI ? {
            kind: "slider",
            slider: eI,
            adjuster: LI
          } : ((0, rI.r)(II, this.getPoint()), {
            kind: "pointer",
            target: II
          })
        }
        applySliderFraction(II) {
          var LI;
          const eI = II.slider.getBoundingClientRect(),
            AI = eI.height > eI.width,
            XI = null === (LI = II.slider.querySelector("[data-pad-slider-handle]")) || void 0 === LI ? void 0 : LI.getBoundingClientRect(),
            aI = XI ? AI ? XI.height : XI.width : 0,
            KI = (AI ? eI.height : eI.width) - aI;
          if (KI <= 0) return;
          const SI = AI ? eI.bottom - aI / 2 - this.state.y : this.state.x - eI.left - aI / 2;
          II.adjuster.setFraction(Math.max(0, Math.min(1, SI / KI)))
        }
        updateConfirm(II, LI) {
          II.wasPressed(LI) && (this.press = II.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const eI = this.press;
          if (!eI) return;
          if (II.isHeld(LI)) return "slider" === eI.kind && this.applySliderFraction(eI), void this.updateRepeat();
          this.press = null;
          const AI = this.repeated;
          if (this.endRepeat(), !II.wasReleased(LI)) return void this.endPressWithoutClick(eI);
          const XI = this.getPoint(),
            aI = this.hit;
          if ("slider" === eI.kind && eI.adjuster.endDrag(), "pointer" === eI.kind) {
            const II = null !== aI && void 0 !== aI ? aI : eI.target.isConnected ? eI.target : null;
            II && (0, rI.t)(II, XI);
            const LI = aI && eI.target.isConnected && !AI ? ((II, LI) => {
              for (let eI = II; eI; eI = eI.parentElement)
                if (eI.contains(LI)) return eI;
              return null
            })(eI.target, aI) : null;
            LI && (PA.noteCursorActivation(LI), (0, BI.g)(LI, new MouseEvent("click", (0, rI.P)(XI, 0, 0))), (0, rI.h)(LI), (0, rI.M)(LI) && (0, rI.I)(LI))
          }
        }
        beginRepeat() {
          var II, LI, eI;
          const AI = null !== (II = null === (LI = this.hit) || void 0 === LI ? void 0 : LI.closest("[data-pad-repeat]")) && void 0 !== II ? II : null;
          this.repeatStop = AI, this.repeatKey = null !== (eI = null === AI || void 0 === AI ? void 0 : AI.getAttribute("data-pad-repeat")) && void 0 !== eI ? eI : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const II = this.repeatStop;
          if (!II) return;
          const LI = this.hit;
          II.isConnected && !(0, kI.o)(II) && II.getAttribute("data-pad-repeat") === this.repeatKey && LI && II.contains(LI) ? II.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, PA.noteCursorActivation(II), (0, BI.g)(II, new MouseEvent("click", (0, rI.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(II) {
          "slider" === II.kind && II.adjuster.endDrag(), "pointer" === II.kind && II.target.isConnected && (0, rI.t)(II.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(II, LI) {
          II.wasPressed(LI) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !II.isHeld(LI) && (this.secondaryArmed = !1, II.wasReleased(LI) && this.hit && (0, rI.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(II, LI) {
          const eI = mI(II.rightStick, II.dtMs);
          if (0 === eI.x && 0 === eI.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + eI.x,
            y: this.scrollRemainder.y + eI.y
          };
          const AI = Math.trunc(this.scrollRemainder.x),
            XI = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - AI,
            y: this.scrollRemainder.y - XI
          };
          const aI = this.hit;
          if (!aI) return;
          let KI = !1;
          if (0 !== XI) {
            const II = ta(aI, "y", XI > 0 ? 1 : -1, LI);
            II && (II.scrollBy({
              top: XI,
              behavior: "instant"
            }), KI = !0)
          }
          if (0 !== AI) {
            const II = ta(aI, "x", AI > 0 ? 1 : -1, LI);
            II && (II.scrollBy({
              left: AI,
              behavior: "instant"
            }), KI = !0)
          }
          KI && (this.lastHitTestMs = -1 / 0)
        }
        zy() {
          qI.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Pa = () => {
        const II = (0, ZI.useMemo)((() => new xI), []),
          LI = (0, HI.A)();
        return (0, ZI.useEffect)((() => {
          if (!LI) return;
          let eI = 0,
            AI = {
              of: null,
              atMs: 0,
              list: []
            };
          const XI = document.getElementsByClassName(UA),
            aI = II => {
              for (const LI of [...XI]) LI !== II && LI.classList.remove(UA)
            },
            KI = () => {
              var LI;
              eI = requestAnimationFrame(KI);
              const XI = (() => {
                const II = PA.getFocused();
                if (PA.isActive() && null !== II && void 0 !== II && II.isConnected) return II;
                const LI = ga.getHighlighted();
                return null !== LI && void 0 !== LI && LI.isConnected ? LI : null
              })();
              aI(XI), XI && !XI.classList.contains(UA) && XI.classList.add(UA);
              const SI = null !== (LI = null === XI || void 0 === XI ? void 0 : XI.closest("[data-pad-reticle-box]")) && void 0 !== LI ? LI : XI;
              II.show(SI ? ((II, LI) => {
                let eI = II.left,
                  AI = II.top,
                  XI = II.right,
                  aI = II.bottom;
                for (const KI of LI) {
                  if (!KI) continue;
                  const II = MI(KI);
                  eI = Math.max(eI, II.left), AI = Math.max(AI, II.top), XI = Math.min(XI, II.right), aI = Math.min(aI, II.bottom)
                }
                return XI <= eI || aI <= AI ? null : {
                  left: eI,
                  top: AI,
                  width: XI - eI,
                  height: aI - AI
                }
              })(SI.getBoundingClientRect(), (II => {
                const LI = performance.now();
                return (AI.of !== II || LI - AI.atMs > 500) && (AI = {
                  of: II,
                  atMs: LI,
                  list: [WI(II, "y"), WI(II, "x")]
                }), AI.list
              })(SI)) : null)
            };
          return eI = requestAnimationFrame(KI), () => {
            cancelAnimationFrame(eI), aI(null), II.hide()
          }
        }), [LI, II]), (0, iI.jsx)(YI, {
          placer: II,
          className: "PadFocusRing"
        })
      },
      ba = (II, LI) => {
        II.style.transform = `translate3d(${LI.x}px, ${LI.y}px, 0)`, II.classList.toggle("Visible", LI.visible), II.classList.toggle("Pressed", LI.pressed)
      },
      ka = () => {
        const II = (0, ZI.useRef)(null);
        return (0, ZI.useEffect)((() => {
          const LI = qI.subscribe((LI => {
            II.current && ba(II.current, LI)
          }));
          return II.current && ba(II.current, qI.get()), LI
        }), []), (0, iI.jsx)("div", {
          ref: II,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, iI.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      oa = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      IK = "PadOverThirdParty",
      LK = new Set(oa.map((II => II.id))),
      eK = () => {
        const II = oa.map((II => {
            let {
              id: LI,
              find: eI,
              startSelectors: AI
            } = II;
            return (0, fA.n)({
              id: LI,
              kind: "popup",
              getRoot: () => {
                const II = eI(),
                  LI = II ? ((II, LI) => {
                    var eI;
                    for (const AI of LI) {
                      const LI = II.querySelector(AI);
                      if (LI) return LI
                    }
                    return null !== (eI = [...II.querySelectorAll("button")].find((II => !II.matches(".fc-cta-consent")))) && void 0 !== eI ? eI : null
                  })(II, AI) : null;
                if (II && LI && !LI.hasAttribute("data-pad-default-focus")) {
                  for (const LI of II.querySelectorAll("[data-pad-default-focus]")) LI.removeAttribute("data-pad-default-focus");
                  for (const LI of II.querySelectorAll("[data-pad-hint-bar-avoid]")) LI.removeAttribute("data-pad-hint-bar-avoid");
                  LI.setAttribute("data-pad-default-focus", ""), ((II, LI) => {
                    let eI = II;
                    for (let AI = II.parentElement; AI && LI.contains(AI) && !(AI.getBoundingClientRect().height >= window.innerHeight / 2); AI = AI.parentElement) eI = AI;
                    return eI
                  })(LI, II).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return II
              },
              close: null,
              memoryKey: null
            })
          })),
          LI = document.documentElement,
          eI = KI.e.onFrame((() => {
            const II = (0, HI.l)() ? (0, fA.h)() : null,
              eI = !!II && (AI = II.layer, LK.has(AI.id));
            var AI;
            LI.classList.contains(IK) !== eI && LI.classList.toggle(IK, eI)
          }));
        return () => {
          for (const LI of II) LI();
          eI(), LI.classList.remove(IK)
        }
      },
      AK = "PadLargePointer",
      XK = () => {
        (0, ZI.useEffect)((() => {
          const II = (0, BI.k)(document.body),
            LI = PA.install(),
            eI = ga.install(),
            AI = eK();
          return () => {
            II(), LI(), eI(), AI()
          }
        }), []);
        const {
          largePointer: II
        } = (0, TI.o)(), LI = (0, Da.w)() && II;
        return (0, ZI.useEffect)((() => {
          if (LI) return document.documentElement.classList.add(AK), () => {
            document.documentElement.classList.remove(AK)
          }
        }), [LI]), (0, SI.createPortal)((0, iI.jsxs)(iI.Fragment, {
          children: [(0, iI.jsx)(xa, {}), (0, iI.jsx)(Pa, {}), (0, iI.jsx)(ka, {})]
        }), document.body)
      };
    var aK = eI(12677),
      KK = eI(12700),
      SK = eI(12686);
    eI(12751);
    const fK = (II, LI) => {
        const [eI, AI] = (0, ZI.useState)(!1), [XI, aI] = (0, ZI.useState)(null), KI = (0, ZI.useRef)(null), SI = (0, ZI.useCallback)((II => {
          KI.current = II, aI(II)
        }), []), fI = (0, ZI.useCallback)((() => {
          AI(!1), SI(null)
        }), [SI]), uI = (0, ZI.useCallback)((() => {
          AI(!0)
        }), []), yI = (0, ZI.useCallback)(((II, LI) => {
          SI((0, SK.E)(II, LI, KI.current))
        }), [SI]);
        return (0, ZI.useLayoutEffect)((() => (LI(eI), (0, Oa.y)(II, eI), GI.i.zy(Oa.r), () => {
          LI(!1), (0, Oa.y)(II, !1), GI.i.zy(Oa.r)
        })), [eI, II, LI]), (0, HX.i)("appManagerUpdated|activeInputDevice", (II => {
          "gamepad" !== II && fI()
        })), (0, HX.i)("appManagerUpdated|gameState", (II => {
          "inGame" !== II && fI()
        })), (0, HX.i)("appManagerUpdated|menuStack", (() => {
          (0, fe.x)() && fI()
        })), {
          open: eI,
          picked: XI,
          pickedRef: KI,
          show: uI,
          aim: yI,
          close: fI
        }
      },
      GK = II => {
        let {
          className: LI,
          slotCount: eI,
          picked: AI,
          slotLabel: XI,
          renderSlot: aI,
          centre: KI,
          maskedSlot: SI
        } = II;
        const fI = Array.from({
          length: eI
        }, ((II, LI) => LI));
        return (0, iI.jsx)("div", {
          className: QI()("EmoteWheelOverlay PadRadialWheel", LI),
          children: (0, iI.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * SK.r + "rem",
              height: 2 * SK.r + "rem"
            },
            children: [(0, iI.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${SK.m} ${SK.m}`,
              children: [fI.map((II => (0, iI.jsx)("path", {
                d: (0, SK.t)(II, eI, SK.g, SK.h, SK.k),
                className: QI()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: II === AI
                }),
                "aria-label": XI(II),
                "data-replay-mask-text": (null === SI || void 0 === SI ? void 0 : SI(II)) || void 0
              }, II))), (0, iI.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: SK.g,
                cy: SK.g,
                r: SK.k
              }), (0, iI.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: SK.g,
                cy: SK.g,
                r: SK.h
              }), null !== AI && (0, iI.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, SK.t)(AI, eI, SK.g, SK.h, SK.k)
              })]
            }), fI.map((II => {
              const LI = (0, SK.z)(II, eI);
              return (0, iI.jsx)("div", {
                className: QI()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: II === AI
                }),
                style: {
                  left: `calc(50% + ${SK.d*Math.cos(LI)}rem)`,
                  top: `calc(50% + ${SK.d*Math.sin(LI)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === SI || void 0 === SI ? void 0 : SI(II)) || void 0,
                children: aI(II)
              }, II)
            })), (0, iI.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: KI
            })]
          })
        })
      },
      uK = Ka.g.length,
      yK = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = fK("chat", Ne.m), eI = (0, za.o)(), AI = (0, za.n)(), aI = II => void 0 !== AI[Ka.g[II]];
        return (0, HX.i)(Ne.j, (() => {
          LI.open || (0, aK.g)() || (0, KK.r)() || "inGame" !== fI.e.get("gameState") || (0, fe.x)() || !(0, Oe.d)() || LI.show()
        })), (0, HX.i)(Ne.c, (II => {
          LI.open && LI.aim(II, uK)
        })), (0, HX.i)(Ne.h, (() => {
          var II;
          if (!LI.open) return;
          const AI = LI.pickedRef.current;
          null !== AI ? Ka.h.claim(performance.now()) && (LI.close(), null === (II = (0, Oe.d)()) || void 0 === II || II.sendLine(eI[AI])) : LI.close()
        })), (0, HX.i)(Ne.g, LI.close), LI.open ? (0, iI.jsx)(GK, {
          className: "QuickChatWheel",
          slotCount: uK,
          picked: LI.picked,
          slotLabel: II => eI[II],
          renderSlot: II => eI[II],
          maskedSlot: aI,
          centre: null === LI.picked ? II("controller:quickChatPick") : (0, iI.jsx)("span", {
            "data-replay-mask-text": aI(LI.picked) || void 0,
            children: eI[LI.picked]
          })
        }) : null
      },
      TK = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = fK("actionButton", KK.s), [eI, AI] = (0, ZI.useState)([]);
        if ((0, HX.i)(KK.l, (II => {
            LI.open || (0, aK.g)() || (0, Ne.b)() || "inGame" !== fI.e.get("gameState") || (0, fe.x)() || (AI(II), LI.show())
          })), (0, HX.i)(KK.d, (II => {
            LI.open && LI.aim(II, eI.length)
          })), (0, HX.i)(KK.i, (() => {
            if (!LI.open) return;
            const II = LI.pickedRef.current;
            LI.close(), null !== II && GI.i.zy(KK.n, eI[II])
          })), (0, HX.i)(KK.g, LI.close), !LI.open) return null;
        const aI = null !== LI.picked ? eI[LI.picked] : null;
        return (0, iI.jsx)(GK, {
          className: "ActionWheel",
          slotCount: eI.length,
          picked: LI.picked,
          slotLabel: LI => {
            const AI = eI[LI];
            return "reload" === AI.kind ? II("controller:gameplayReload") : "customButton" === AI.kind ? AI.description || AI.icon : "touchButton" === AI.kind && "string" === typeof AI.label ? AI.label : ""
          },
          renderSlot: II => (0, iI.jsx)(dX, {
            action: eI[II]
          }),
          centre: aI ? (0, iI.jsx)(dX, {
            action: aI
          }) : II("controller:actionWheelPick")
        })
      };
    var HK = eI(121);
    const vK = () => ((0, ZI.useEffect)((() => {
        var II, LI;
        const eI = (0, BI.k)(document.getElementById("root")),
          AI = (0, HI.f)(),
          XI = (() => {
            const II = [GI.i.subscribe(oA.f, (() => {
                AX("blockBreak")
              })), GI.i.subscribe("damagedByOtherPlayer", (0, kA.h)((() => {
                AX("damage")
              }))), GI.i.subscribe("yourAttackHit", (0, kA.h)((II => {
                let {
                  hitSelf: LI
                } = II;
                LI || AX("hit")
              })))],
              LI = KI.e.onActivePadChanged((II => {
                II && AX("connect")
              }));
            return () => {
              for (const LI of II) GI.i.unsubscribe(LI);
              LI()
            }
          })(),
          aI = (() => {
            const II = new GX({
              getVisitId: fX.getVisitSessionId,
              peekVisitId: fX.peekVisitSessionId,
              readReportedVisitId: () => {
                const II = SX.j.getItem(uX);
                return "string" === typeof II ? II : null
              },
              writeReportedVisitId: II => {
                SX.j.setItem(uX, II)
              },
              isPadActive: HI.l,
              getPadFamily: () => {
                var II, LI;
                return null !== (II = null === (LI = KI.e.getActivePad()) || void 0 === LI ? void 0 : LI.family) && void 0 !== II ? II : null
              },
              canReport: aX.isBloxdGa4Ready,
              getInputType: KX.d,
              report: aX.logControllerUsedToGtag
            });
            let LI = 0,
              eI = null;
            const AI = XI => {
                null === eI && ("notReady" !== II.check(XI) || null !== eI || LI >= 20 || (LI++, eI = setTimeout((() => {
                  eI = null, AI(!1)
                }), 3e3)))
              },
              XI = GI.i.subscribe("appManagerUpdated|activeInputDevice", (() => {
                AI(!0)
              })),
              aI = (0, fX.onVisitStarted)((() => {
                LI = 0, AI(!0)
              }));
            return () => {
              GI.i.unsubscribe(XI), aI(), null !== eI && clearTimeout(eI)
            }
          })(),
          SI = KI.e.onFrame(((II, LI, eI) => {
            const AI = (0, HI.r)(II, eI);
            yI.c.dispatch(II, LI, AI)
          }));
        let uI = null !== (II = null === (LI = KI.e.getActivePad()) || void 0 === LI ? void 0 : LI.family) && void 0 !== II ? II : null;
        const vI = KI.e.onActivePadChanged((II => {
            var LI, eI;
            (yI.c.reset(), (0, HI.u)(), GI.i.zy(KI.c, II), (null !== (LI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== LI ? LI : null) !== uI) && (uI = null !== (eI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== eI ? eI : null, GI.i.zy(TI.e, (0, TI.h)()));
            !II && (0, HI.l)() && (0, HI.x)(fI.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          cI = () => {
            "visible" !== document.visibilityState && yI.c.clear()
          },
          JI = () => {
            yI.c.clear()
          };
        document.addEventListener("visibilitychange", cI), window.addEventListener("blur", JI), KI.e.start(), (0, XX.n)();
        const hI = null;
        return () => {
          eI(), AI(), XI(), aI(), SI(), vI(), document.removeEventListener("visibilitychange", cI), window.removeEventListener("blur", JI), KI.e.stop(), null === hI || void 0 === hI || hI()
        }
      }), []), (0, iI.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, iI.jsx)(FX, {}), (0, iI.jsx)(jX, {}), (0, iI.jsx)(QX, {}), (0, iI.jsx)(la, {}), (0, iI.jsx)(XK, {}), (0, iI.jsx)(yK, {}), (0, iI.jsx)(TK, {})]
      })),
      cK = () => HK.featureFlags.useControllerSupport ? (0, iI.jsx)(vK, {}) : null;
    var JK = eI(12072),
      BK = eI(12757);
    const hK = new Set(XX.k),
      pK = II => `${BK.h}${(0,TI.k)()}/${II}`,
      zK = II => {
        if (!(0, BK.f)(II)) return null;
        const [LI, eI] = II.slice(BK.h.length).split("/");
        return (0, JK.d)(LI) && hK.has(eI) ? (0, XX.g)(LI, eI) : null
      };
    var dK = eI(12766);
    const CK = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, HI.A)(), {
          gameState: eI,
          isUiHidden: AI
        } = (0, fI.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: aI,
          sneakMode: KI
        } = (0, TI.o)(), [SI, GI] = (0, ZI.useState)(dK.c);
        return (0, HX.i)(WX.r, GI), LI && !AI && "inGame" === eI && SI ? (0, iI.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!aI && (0, iI.jsx)(pX, {
            glyph: (0, uI.k)("toggle" === KI ? "sneak" : "sneakToggle")
          }), (0, iI.jsx)("span", {
            children: II("controller:gameplaySneaking")
          })]
        }) : null
      },
      wK = 12,
      mK = II => {
        let {
          trigger: LI,
          className: eI,
          children: AI
        } = II;
        const XI = (0, ZI.useRef)(null);
        return (0, ZI.useEffect)((() => {
          let II = 0;
          const eI = WI(LI, "y"),
            AI = () => {
              II = requestAnimationFrame(AI);
              const aI = XI.current;
              if (!aI || null === LI || void 0 === LI || !LI.isConnected) return;
              const {
                left: KI,
                top: SI
              } = function(II, LI, eI) {
                let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const aI = II.left + II.width / 2,
                  KI = Math.max(wK, eI.width - wK - LI.width),
                  SI = Math.min(Math.max(aI - LI.width / 2, wK), KI),
                  fI = eI.height - AI;
                let GI = 0,
                  uI = fI;
                if (XI) {
                  const II = Math.max(0, XI.top),
                    AI = Math.min(fI, XI.bottom);
                  AI - II >= Math.max(eI.height / 2, LI.height + 24) && (GI = II, uI = AI)
                }
                const yI = II.top + II.height / 2 < (GI + uI) / 2 ? uI - wK - LI.height : GI + wK;
                return {
                  left: SI,
                  top: Math.max(wK, yI)
                }
              }(LI.getBoundingClientRect(), {
                width: aI.offsetWidth,
                height: aI.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(ja)) || 0, null !== eI && void 0 !== eI && eI.isConnected ? eI.getBoundingClientRect() : null);
              aI.style.transform = `translate3d(${Math.round(KI)}px, ${Math.round(SI)}px, 0)`, aI.style.visibility = "visible"
            };
          return AI(), () => {
            cancelAnimationFrame(II)
          }
        }), [LI]), (0, iI.jsx)("div", {
          ref: XI,
          className: eI,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: AI
        })
      };
    var UK = eI(1771),
      sK = eI(12768),
      WK = eI(1853),
      FK = eI(4166),
      lK = eI(12776),
      nK = eI(12783);
    const DK = {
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
      OK = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, HI.A)(), eI = (0, sK.d)(), AI = (0, MX.j)("_tasks"), aI = (0, MX.j)("_availableLeaderboards");
        if (!LI) return null;
        const KI = (II => {
          let {
            hasShop: LI,
            hasTasksOrLeaderboards: eI,
            canInvite: AI
          } = II;
          const XI = [];
          return LI && XI.push("shop"), eI && XI.push("tasks"), AI && XI.push("invite"), XI.push("leave"), XI
        })({
          hasShop: eI,
          hasTasksOrLeaderboards: !(!AI && !aI),
          canInvite: (0, FK.d)()
        });
        return (0, iI.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: KI.map((LI => {
            const {
              icon: eI,
              labelKey: AI
            } = DK[LI], XI = "leave" === LI ? WK.N : WK.f;
            return (0, iI.jsx)(XI, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (II => {
                  switch (II) {
                    case "shop":
                      return GI.i.zy(nK.h), void Ge.h.openPage(Se.r.SHOP);
                    case "tasks":
                      return void Ge.h.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, FK.i)();
                    case "leave":
                      (0, lK.d)()
                  }
                })(LI)
              },
              children: (0, iI.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, iI.jsx)(UK.d, {
                  name: eI
                }), (0, iI.jsx)("span", {
                  children: II(AI)
                })]
              })
            }, LI)
          }))
        })
      };
    var MK = eI(2502);
    const NK = vI.z,
      ZK = ["forward", "backward", "left", "right", "sprint"],
      jK = II => II.ctrlKey || II.altKey || "Alt" === II.key || "ArrowUp" === II.key || "ArrowDown" === II.key || "Tab" === II.code || "/" === II.key || "Slash" === II.code;
    class QK {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(vI.S).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(II) {
        this.armed = II
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || LI ? !II.repeat && this.swallowedKeys.delete(II.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(II.code),
          continues: !1
        } : "Escape" === II.key || II.repeat && !this.swallowedKeys.has(II.code) ? {
          swallow: !1,
          continues: !1
        } : eI ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(II.code), {
          swallow: !0,
          continues: (0, HI.i)(II)
        })
      }
      onKeyUp(II) {
        return this.swallowedKeys.delete(II.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const XI = (0, vI.r)(II.values, this.previousHeld),
          aI = null === eI ? -1 : (0, vI.n)(eI),
          KI = aI >= 0 && XI[aI] && !this.previousHeld[aI],
          SI = XI.some(((II, LI) => II && !this.previousHeld[LI] && LI !== aI)),
          fI = Math.hypot(II.leftStick.x, II.leftStick.y) >= NK,
          GI = Math.hypot(II.rightStick.x, II.rightStick.y) >= NK,
          uI = fI && !this.leftStickWasPressed || GI && !this.rightStickWasPressed;
        this.previousHeld = XI, this.leftStickWasPressed = fI, this.rightStickWasPressed = GI;
        let yI = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, yI = !0);
        const TI = !LI && KI && !AI,
          HI = !TI && this.armed && !LI && (SI || uI);
        return (TI || HI) && (this.consumeNextFrame = !0, this.consumeAfterContinue = HI, yI = !0), {
          continues: HI,
          back: TI,
          consumeHeld: yI
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const iK = new Set([...MK.k, ...MK.D]),
      VK = II => ((II, LI, eI) => {
        const AI = Object.keys(LI).filter((AI => !eI.has(AI) && LI[AI].includes(II)));
        return AI.length > 0 && AI.every((II => ZK.includes(II)))
      })(II, MK.y, iK),
      EK = (II, LI, eI) => {
        const AI = new QK,
          XI = II => {
            if (!II.isTrusted) return;
            const {
              swallow: eI,
              continues: XI
            } = AI.onKeyDown(II, !(0, HI.E)(II) || (0, bA.i)() || (0, fe.x)(), VK(II.code));
            eI && (II.stopImmediatePropagation(), jK(II) && II.preventDefault()), XI && ((0, HI.x)("keyboardMouse"), LI())
          },
          aI = II => {
            II.isTrusted && AI.onKeyUp(II) && (II.stopImmediatePropagation(), jK(II) && II.preventDefault())
          },
          SI = () => {
            AI.forgetKeys()
          };
        window.addEventListener("keydown", XI, !0), window.addEventListener("keyup", aI, !0), window.addEventListener("blur", SI);
        const fI = KI.e.onFrame((II => {
            const XI = yI.c.getActiveConsumerName(),
              aI = eI(),
              KI = aI ? (0, uI.k)("menuBack") : null,
              SI = null !== XI && "gameplay" !== XI,
              {
                continues: fI,
                back: GI,
                consumeHeld: vI
              } = AI.onPadFrame(II, SI, KI, (0, HI.n)(II));
            if (vI) {
              const II = (0, TI.h)().swapSticks ? "right" : "left";
              yI.c.consumeAllHeld(AI.consumeLeavesMoveStick() ? II : null)
            }
            GI ? null === aI || void 0 === aI || aI() : fI && LI()
          })),
          GI = (0, bA.l)(`pressToContinue:${II}`, (() => AI.blocksGameplay()));
        return {
          setArmed: II => {
            AI.setArmed(II)
          },
          dispose: () => {
            window.removeEventListener("keydown", XI, !0), window.removeEventListener("keyup", aI, !0), window.removeEventListener("blur", SI), fI(), GI()
          }
        }
      };
    var xK = eI(10176),
      YK = eI(6271),
      rK = eI(5136),
      RK = eI(12077);
    const qK = II => {
        let {
          text: LI
        } = II;
        return (0, iI.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: LI
        })
      },
      tK = II => {
        let {
          label: LI,
          hint: eI,
          options: AI,
          value: aI,
          onChange: KI
        } = II;
        const {
          t: SI
        } = (0, XI.C)();
        return (0, iI.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, iI.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, iI.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, iI.jsx)("div", {
                className: "SliderText",
                children: LI
              }), eI && (0, iI.jsx)("div", {
                className: "ControllerSettingsHint",
                children: eI
              })]
            }), (0, iI.jsx)(rK.c, {
              options: AI.map((II => ({
                label: "label" in II ? II.label : SI(II.labelKey),
                value: II.value
              }))),
              value: aI,
              onChange: II => {
                KI(II.value)
              }
            })]
          })
        })
      },
      gK = II => {
        let {
          settingKey: LI,
          label: eI,
          range: AI,
          format: XI
        } = II;
        const aI = (0, TI.o)();
        return (0, iI.jsx)(xK.i, {
          name: eI,
          min: AI.min,
          max: AI.max,
          step: AI.step,
          padStep: AI.step,
          initValue: aI[LI],
          format: XI,
          onChange: II => {
            (0, TI.l)({
              [LI]: (0, RK.y)(II, AI)
            })
          }
        })
      };
    var PK = eI(12792),
      bK = eI(12800);
    const kK = II => II instanceof DOMException && ("SecurityError" === II.name || "NotAllowedError" === II.name),
      oK = II => {
        const [LI] = [...II.controllers].sort(((II, LI) => bK.m[II] - bK.m[LI]));
        return bK.l[LI]
      },
      IS = II => {
        (0, PK.e)().allowPhoneMotion().catch((LI => {
          II && kK(LI) ? II() : console.warn("Could not enable the motion sensor", LI)
        }))
      },
      LS = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      eS = II => {
        let {
          status: LI
        } = II;
        const {
          t: eI
        } = (0, XI.C)(), [AI, aI] = (0, ZI.useState)(null), KI = `${LI.controllers.join(",")}|${LI.phoneMotion}`;
        (0, ZI.useEffect)((() => {
          aI(null)
        }), [KI]);
        const SI = () => {
          (0, PK.e)().connectController().then((II => {
            aI(II > 0 ? "openFailed" : null)
          })).catch((II => {
            kK(II) ? aI("needsClick") : console.warn("Could not connect motion controller", II)
          }))
        };
        if (LI.hidSupported) {
          let II = eI("controller:settingsGyroConnectHint");
          return "needsClick" === AI ? II = eI("controller:settingsGyroConnectNeedsClick") : "openFailed" === AI ? II = eI("controller:settingsGyroOpenFailed") : LI.controllers.length > 0 && (II = eI("controller:settingsGyroConnected", {
            name: oK(LI)
          })), (0, iI.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, iI.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, iI.jsx)("div", {
                className: "ControllerSettingsHint",
                children: II
              }), (0, iI.jsx)(WK.f, {
                onClick: SI,
                children: eI("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === LI.phoneMotion) return (0, iI.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, iI.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === AI && (0, iI.jsx)("div", {
              className: "ControllerSettingsHint",
              children: eI("controller:settingsGyroAllowNeedsTap")
            }), (0, iI.jsx)(WK.f, {
              onClick: () => {
                IS((() => {
                  aI("needsTap")
                }))
              },
              children: eI("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const fI = LS[LI.phoneMotion];
        return fI ? (0, iI.jsx)("div", {
          className: "ControllerSettingsHint",
          children: eI(fI)
        }) : null
      },
      AS = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, TI.o)(), eI = (0, PK.h)(), AI = (0, HI.B)(), aI = !eI.hidSupported && eI.phoneSupported && !eI.padConnected, KI = (eI.hidSupported || eI.phoneSupported) && !aI, SI = (0, uI.k)("pause");
        return (0, iI.jsxs)(iI.Fragment, {
          children: [(0, iI.jsx)(qK, {
            text: II("controller:settingsGyro")
          }), aI && (0, iI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsGyroPhoneNeedsController")
          }), !KI && !aI && (0, iI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II(eI.hidBlocked || eI.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), KI && (0, iI.jsx)(xK.e, {
            label: II(eI.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: LI.gyroAiming,
            onClick: II => {
              var LI, eI;
              (0, TI.l)({
                gyroAiming: II
              });
              const AI = null === (LI = null === (eI = navigator.userActivation) || void 0 === eI ? void 0 : eI.isActive) || void 0 === LI || LI;
              if (!II || !AI) return;
              const XI = (0, PK.e)(),
                aI = XI.getStatus();
              aI.hidSupported ? XI.connectControllerIfNoneGranted().catch((II => {
                console.warn("Motion controller picker unavailable", II)
              })) : "needsPermission" === aI.phoneMotion && IS()
            },
            circleInfoText: II(eI.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), KI && eI.hidSupported && (0, iI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsGyroSteamHint")
          }), KI && LI.gyroAiming && (0, iI.jsxs)(iI.Fragment, {
            children: [(0, iI.jsx)(eS, {
              status: eI
            }), (0, iI.jsx)(gK, {
              settingKey: "gyroSensitivity",
              label: II("controller:settingsGyroSensitivity"),
              range: RK.V,
              format: RK.L
            }), (0, iI.jsx)(tK, {
              label: II("controller:settingsGyroActivation"),
              hint: "aiming" === LI.gyroActivation && (0, iI.jsx)(YK.b, {
                text: II("controller:settingsGyroAimingHint", {
                  button: YK.e
                }),
                glyph: (0, uI.k)("use")
              }),
              options: RK.R,
              value: LI.gyroActivation,
              onChange: II => {
                (0, TI.l)({
                  gyroActivation: II
                })
              }
            }), "button" === LI.gyroActivation && (0, iI.jsx)(tK, {
              label: II("controller:settingsGyroButton"),
              hint: II("controller:settingsGyroButtonHint"),
              options: RK.r.filter((II => II !== SI || II === LI.gyroButton)).map((II => ({
                label: hX(AI, II),
                value: II
              }))),
              value: LI.gyroButton,
              onChange: II => {
                (0, TI.l)({
                  gyroButton: II
                })
              }
            })]
          })]
        })
      };
    var XS = eI(2120);
    const aS = () => {
      const {
        t: II
      } = (0, XI.C)(), LI = (0, TI.o)(), eI = (0, HI.B)();
      return (0, iI.jsxs)(iI.Fragment, {
        children: [(0, iI.jsx)(qK, {
          text: II("controller:settingsAccessibility")
        }), (0, iI.jsx)(xK.e, {
          label: II("controller:settingsSwapConfirmBack"),
          checked: (0, uI.K)(LI.swapConfirmBack, eI),
          onClick: II => {
            (0, TI.l)({
              swapConfirmBack: II === (0, uI.K)(null, eI) ? null : II
            }), XS.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: II("controller:settingsSwapConfirmBackInfo")
        }), (0, iI.jsx)(tK, {
          label: II("controller:settingsButtonRepeat"),
          hint: II("controller:settingsButtonRepeatHint"),
          options: RK.n,
          value: LI.buttonRepeat,
          onChange: II => {
            (0, TI.l)({
              buttonRepeat: II
            })
          }
        }), (0, iI.jsx)(tK, {
          label: II("controller:settingsTapHoldTime"),
          hint: II("controller:settingsTapHoldTimeHint"),
          options: RK.Cb,
          value: LI.tapHoldTime,
          onChange: II => {
            (0, TI.l)({
              tapHoldTime: II
            })
          }
        }), (0, iI.jsx)(tK, {
          label: II("controller:settingsEmoteButton"),
          hint: II("wheel" === LI.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: RK.E,
          value: LI.emoteButton,
          onChange: II => {
            (0, TI.l)({
              emoteButton: II
            })
          }
        }), (0, iI.jsx)(tK, {
          label: II("controller:settingsAttackMode"),
          hint: II("toggle" === LI.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: RK.k,
          value: LI.attackMode,
          onChange: II => {
            (0, TI.l)({
              attackMode: II
            })
          }
        }), (0, iI.jsx)(xK.e, {
          label: II("controller:settingsLargePointer"),
          checked: LI.largePointer,
          onClick: II => {
            (0, TI.l)({
              largePointer: II
            })
          },
          circleInfoText: II("controller:settingsLargePointerInfo")
        })]
      })
    };
    var KS = eI(12808);
    const SS = new class {
        constructor(II) {
          this.router = II, this.current = null
        }
        claim(II, LI) {
          const eI = this.current;
          eI && (this.current = null, eI.release(), eI.onTakenOver());
          const AI = this.router.register({
              ...II,
              name: "capture"
            }),
            XI = {
              release: AI,
              onTakenOver: LI
            };
          return this.current = XI, () => {
            this.current === XI && (this.current = null), AI()
          }
        }
      }(yI.c),
      fS = II => {
        (0, ZI.useEffect)((() => {
          if (!II) return;
          const LI = II();
          let eI = !1;
          const AI = () => {
              eI || (eI = !0, LI.onEnd())
            },
            XI = SS.claim({
              isActive: () => !eI,
              onFrame: II => {
                LI.onFrame(II, AI)
              }
            }, AI),
            aI = void 0 === LI.timeoutMs ? void 0 : window.setTimeout(AI, LI.timeoutMs),
            KI = II => {
              "Escape" === II.key && (II.preventDefault(), II.stopPropagation(), AI())
            };
          return window.addEventListener("keydown", KI, !0), () => {
            eI = !0, XI(), window.clearTimeout(aI), window.removeEventListener("keydown", KI, !0)
          }
        }), [II])
      },
      GS = II => {
        let {
          row: LI,
          capturing: eI,
          onCapture: AI,
          holdFillRef: aI,
          onRebind: KI,
          swapped: SI
        } = II;
        const {
          t: fI
        } = (0, XI.C)();
        if ("fixed" === LI.kind) return (0, iI.jsx)(Ca.b, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, iI.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, iI.jsx)("div", {
              className: "ControlName",
              children: fI(LI.labelKey)
            }), (0, iI.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, iI.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, iI.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, iI.jsx)(pX, {
                    glyph: "move" === LI.stick ? (0, uI.t)() : (0, uI.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: GI
        } = LI, yI = (0, uI.k)(GI), TI = (0, uI.m)(GI), HI = yI !== TI && (0, uI.e)(GI, TI);
        return (0, iI.jsxs)(Ca.b, {
          level: 2,
          surface: "panel",
          className: QI()("ControlRow PadControlRow", {
            Capturing: eI
          }),
          children: [(0, iI.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, iI.jsx)("div", {
              className: "ControlName",
              children: fI(RK.h[GI])
            }), (0, iI.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!eI && (0, iI.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, iI.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    AI(GI)
                  },
                  children: (0, iI.jsx)(pX, {
                    glyph: yI
                  })
                }), HI && (0, iI.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: fI("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    KI(GI, TI)
                  },
                  children: (0, iI.jsx)(UK.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), eI && (0, iI.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, iI.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, iI.jsx)("span", {
                    children: fI("controller:settingsCapturePrompt")
                  }), (0, iI.jsx)("div", {
                    ref: aI,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, iI.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    AI(null)
                  },
                  children: "\xd7"
                })]
              }), eI && (0, iI.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, iI.jsx)(YK.b, {
                  text: fI((0, uI.e)(GI, (0, uI.k)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: YK.e
                  }),
                  glyph: (0, uI.k)("menuBack")
                })
              })]
            })]
          }), SI.map((II => (0, iI.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, iI.jsx)(YK.b, {
              text: fI("controller:settingsSwapNotice", {
                action: fI(RK.h[II]),
                button: YK.e
              }),
              glyph: (0, uI.k)(II)
            })
          }, II))), eI && (0, iI.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${RK.v}ms`
            }
          })]
        })
      },
      uS = [],
      yS = II => {
        let {
          layoutSetting: LI
        } = II;
        const {
          t: eI
        } = (0, XI.C)(), AI = (0, TI.o)();
        (0, HI.B)();
        const aI = (0, ZI.useRef)(null),
          [KI, SI] = (0, ZI.useState)(null),
          fI = (0, ZI.useCallback)(((II, LI) => {
            const eI = (0, TI.h)().bindings;
            (0, uI.F)(II, LI);
            const AI = (0, uI.w)(eI, II);
            SI(AI.length > 0 ? {
              action: II,
              swapped: AI
            } : null)
          }), []),
          [GI, cI] = ((II, LI) => {
            const [eI, AI] = (0, ZI.useState)(null), XI = (0, ZI.useMemo)((() => eI ? () => {
              const XI = (0, uI.k)("menuBack"),
                aI = new RK.d(XI, (0, uI.k)("menuConfirm"), (II => (0, uI.e)(eI, II)));
              return {
                onFrame: (AI, KI) => {
                  var SI;
                  const fI = AI.frame.timestampMs,
                    GI = aI.update({
                      ...AI,
                      isDown: II => (0, vI.F)(AI.frame.values, II)
                    }, fI);
                  null === (SI = II.current) || void 0 === SI || SI.style.setProperty("width", 100 * aI.getBindHoldProgress(fI) + "%"), GI && ("bind" === GI.kind ? (yI.c.consumeButton(GI.button), LI(eI, GI.button)) : yI.c.consumeButton(XI), KI())
                },
                onEnd: () => {
                  AI(null)
                },
                timeoutMs: RK.v
              }
            } : null), [eI, II, LI]);
            return fS(XI), [eI, AI]
          })(aI, fI),
          JI = II => {
            II && SI(null), cI(II)
          };
        (0, ZI.useEffect)((() => {
          if (!KI) return;
          const II = window.setTimeout((() => {
            SI(null)
          }), RK.yb);
          return () => {
            window.clearTimeout(II)
          }
        }), [KI]);
        const BI = !AI.swapSticks && 0 === Object.keys(AI.bindings).length;
        return (0, iI.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, iI.jsx)("div", {
            className: "SliderText",
            children: eI("controller:settingsRemap")
          }), (0, iI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: eI("controller:settingsRemapHint")
          }), (0, iI.jsx)(WK.N, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: BI,
            onClick: () => {
              JI(null), SI(null), (0, uI.J)()
            },
            children: eI("controller:settingsResetAll")
          }), LI, RK.qb.map(((II, LI) => (0, iI.jsx)(KS.c, {
            title: eI(II.titleKey),
            defaultOpen: 0 === LI,
            children: II.rows.map((II => (0, iI.jsx)(GS, {
              row: II,
              capturing: "action" === II.kind && II.action === GI,
              onCapture: JI,
              holdFillRef: aI,
              onRebind: fI,
              swapped: "action" === II.kind && (null === KI || void 0 === KI ? void 0 : KI.action) === II.action ? KI.swapped : uS
            }, "action" === II.kind ? II.action : II.labelKey)))
          }, II.titleKey)))]
        })
      },
      TS = II => {
        let {
          deadzone: LI,
          dotRef: eI,
          labelKey: AI
        } = II;
        const {
          t: aI
        } = (0, XI.C)();
        return (0, iI.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, iI.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, iI.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * LI + "%",
                height: 100 * LI + "%"
              }
            }), (0, iI.jsx)("div", {
              ref: eI,
              className: "ControllerTesterDot"
            })]
          }), (0, iI.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: aI(AI)
          })]
        })
      },
      HS = (II, LI, eI, AI) => {
        var XI;
        II && (II.style.left = 50 + 50 * Math.max(-1, Math.min(1, LI.x)) + "%", II.style.top = 50 + 50 * Math.max(-1, Math.min(1, LI.y)) + "%", null === (XI = II.parentElement) || void 0 === XI || XI.classList.toggle("Active", AI || Math.hypot(LI.x, LI.y) > eI))
      },
      vS = II => {
        const LI = {
            deadzone: II.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          eI = {
            deadzone: II.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return II.swapSticks ? {
          left: eI,
          right: LI
        } : {
          left: LI,
          right: eI
        }
      },
      cS = () => {
        const {
          t: II
        } = (0, XI.C)(), LI = (() => {
          const [II, LI] = (0, ZI.useState)((() => KI.e.getActivePad()));
          return (0, HX.i)(KI.c, (() => {
            LI(KI.e.getActivePad())
          })), II
        })(), eI = vS((0, TI.o)()), AI = (0, ZI.useRef)(null), aI = (0, ZI.useRef)(null), SI = (0, ZI.useRef)([]), fI = (0, ZI.useRef)(null), GI = (0, ZI.useRef)(null), [HI, cI] = (II => {
          const [LI, eI] = (0, ZI.useState)(!1), AI = (0, ZI.useMemo)((() => LI ? () => {
            const LI = (0, uI.k)("menuBack"),
              AI = new RK.e;
            return {
              onFrame: (eI, XI) => {
                var aI;
                const KI = AI.update({
                  pressed: eI.wasPressed(LI),
                  held: eI.isHeld(LI)
                }, eI.frame.timestampMs);
                null === (aI = II.current) || void 0 === aI || aI.style.setProperty("width", 100 * KI + "%"), KI >= 1 && (yI.c.consumeButton(LI), XI())
              },
              onEnd: () => {
                eI(!1)
              }
            }
          } : null), [LI, II]);
          return fS(AI), [LI, eI]
        })(aI);
        (0, ZI.useEffect)((() => {
          const II = II => {
            for (const eI of vI.T) {
              const LI = (0, vI.n)(eI),
                AI = SI.current[LI];
              if (!AI) continue;
              const XI = II.values[LI];
              AI.classList.toggle("Pressed", XI >= vI.z), (0, vI.I)(LI) && AI.style.setProperty("--trigger-fill", `${Math.round(100*XI)}%`)
            }
            const LI = vS((0, TI.h)());
            HS(fI.current, II.leftStick, LI.left.deadzone, II.values[(0, vI.n)("LS")] >= vI.z), HS(GI.current, II.rightStick, LI.right.deadzone, II.values[(0, vI.n)("RS")] >= vI.z)
          };
          return LI || II((0, vI.w)()), KI.e.onFrame(II)
        }), [LI]), (0, ZI.useEffect)((() => {
          LI || cI(!1)
        }), [LI, cI]), (0, ZI.useEffect)((() => {
          var II;
          HI && (null === (II = AI.current) || void 0 === II || II.scrollIntoView({
            block: "nearest"
          }))
        }), [HI]);
        const JI = RK.mb.find((II => II.value === (null === LI || void 0 === LI ? void 0 : LI.family)));
        return (0, iI.jsxs)("div", {
          ref: AI,
          className: QI()("SettingBox ControllerTester", {
            Testing: HI
          }),
          children: [(0, iI.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, iI.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [LI && (0, iI.jsx)("div", {
                children: II("controller:settingsTesterFamily", {
                  family: JI ? II(JI.labelKey) : LI.family
                })
              }), LI && (0, iI.jsx)("div", {
                className: "ControllerTesterPadId",
                children: LI.id
              }), !LI && (0, iI.jsx)("div", {
                children: II("controller:settingsTesterNoPad")
              })]
            }), (LI || HI) && (0, iI.jsx)(WK.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                cI(!HI)
              },
              children: II(HI ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), LI && !HI && (0, iI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsTesterHint")
          }), HI && (0, iI.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, iI.jsx)(YK.b, {
              text: II("controller:settingsTesterTesting", {
                button: YK.e
              }),
              glyph: (0, uI.k)("menuBack")
            }), (0, iI.jsx)("div", {
              ref: aI,
              className: "ControllerTesterExitFill"
            })]
          }), (0, iI.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, iI.jsx)(TS, {
              deadzone: eI.left.deadzone,
              dotRef: fI,
              labelKey: eI.left.labelKey
            }), (0, iI.jsx)("div", {
              className: "ControllerTesterButtons",
              children: vI.T.map((II => {
                const eI = (0, vI.n)(II);
                return (0, iI.jsx)(Ca.b, {
                  level: 2,
                  ref: II => {
                    SI.current[eI] = II
                  },
                  className: (0, vI.I)(eI) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, iI.jsx)(pX, {
                    glyph: II,
                    family: null === LI || void 0 === LI ? void 0 : LI.family
                  })
                }, II)
              }))
            }), (0, iI.jsx)(TS, {
              deadzone: eI.right.deadzone,
              dotRef: GI,
              labelKey: eI.right.labelKey
            })]
          })]
        })
      },
      JS = (0, ZI.memo)((function() {
        const {
          t: II
        } = (0, XI.C)(), LI = (0, TI.o)(), [eI, AI] = (0, ZI.useState)(!1);
        return (0, ZI.useEffect)((() => {
          if (!eI) return;
          const II = window.setTimeout((() => {
            AI(!1)
          }), RK.yb);
          return () => {
            window.clearTimeout(II)
          }
        }), [eI]), (0, iI.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, iI.jsx)(qK, {
            text: II("controller:settingsLook")
          }), (0, iI.jsx)(gK, {
            settingKey: "lookSensitivityX",
            label: II("controller:settingsLookSensitivityX"),
            range: RK.sb,
            format: RK.N
          }), (0, iI.jsx)(gK, {
            settingKey: "lookSensitivityY",
            label: II("controller:settingsLookSensitivityY"),
            range: RK.sb,
            format: RK.N
          }), (0, iI.jsx)(gK, {
            settingKey: "aimLookSensitivity",
            label: II("controller:settingsAimLookSensitivity"),
            range: RK.j,
            format: RK.N
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsLookCurve"),
            hint: II("controller:settingsLookCurveHint"),
            options: RK.eb,
            value: LI.lookCurve,
            onChange: II => {
              (0, TI.l)({
                lookCurve: II
              })
            }
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsInvertLookX"),
            checked: LI.invertLookX,
            onClick: II => {
              (0, TI.l)({
                invertLookX: II
              })
            }
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsInvertLookY"),
            checked: LI.invertLookY,
            onClick: II => {
              (0, TI.l)({
                invertLookY: II
              })
            }
          }), (0, iI.jsx)(gK, {
            settingKey: "lookDeadzone",
            label: II("controller:settingsLookDeadzone"),
            range: RK.C,
            format: RK.I
          }), (0, iI.jsx)(AS, {}), (0, iI.jsx)(qK, {
            text: II("controller:settingsMovement")
          }), (0, iI.jsx)(gK, {
            settingKey: "moveDeadzone",
            label: II("controller:settingsMoveDeadzone"),
            range: RK.C,
            format: RK.I
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsAutoSprint"),
            checked: LI.autoSprint,
            onClick: II => {
              (0, TI.l)({
                autoSprint: II
              })
            },
            circleInfoText: II("controller:settingsAutoSprintInfo")
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsSneak"),
            options: RK.ub,
            value: LI.sneakMode,
            onChange: II => {
              (0, TI.l)({
                sneakMode: II
              })
            }
          }), (0, iI.jsx)(qK, {
            text: II("controller:settingsButtons")
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsPromptFamily"),
            options: RK.mb,
            value: LI.promptFamily,
            onChange: II => {
              (0, TI.l)({
                promptFamily: II
              })
            }
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsHideButtonHints"),
            checked: LI.hideButtonHints,
            onClick: II => {
              (0, TI.l)({
                hideButtonHints: II
              })
            }
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsVibration"),
            checked: LI.vibration,
            onClick: II => {
              (0, TI.l)({
                vibration: II
              }), II && AX("preview")
            }
          }), (0, iI.jsx)(gK, {
            settingKey: "cursorSpeed",
            label: II("controller:settingsCursorSpeed"),
            range: RK.B,
            format: RK.N
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsCursorMagnetism"),
            checked: LI.cursorMagnetism,
            onClick: II => {
              (0, TI.l)({
                cursorMagnetism: II
              })
            }
          }), (0, iI.jsx)(xK.e, {
            label: II("controller:settingsMenuBackToCategories"),
            checked: LI.menuBackToCategories,
            onClick: II => {
              (0, TI.l)({
                menuBackToCategories: II
              })
            }
          }), (0, iI.jsx)(yS, {
            layoutSetting: (0, iI.jsxs)(iI.Fragment, {
              children: [uI.g.map((eI => (0, iI.jsx)(xK.e, {
                label: II(RK.bb[eI]),
                checked: (0, uI.C)(eI, LI),
                onClick: II => {
                  AI(!(0, uI.N)(eI, II))
                }
              }, eI))), eI && (0, iI.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: II("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, iI.jsx)(aS, {}), (0, iI.jsx)(qK, {
            text: II("controller:settingsAlternatives")
          }), (0, iI.jsx)("div", {
            className: "ControllerSettingsHint",
            children: II("controller:settingsAlternativesHint")
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsMenuNavigation"),
            hint: II("controller:settingsMenuNavigationHint"),
            options: RK.ib,
            value: LI.menuNavigation,
            onChange: II => {
              (0, TI.l)({
                menuNavigation: II
              })
            }
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsInventoryNavigation"),
            hint: II("controller:settingsInventoryNavigationHint"),
            options: RK.Z,
            value: LI.inventoryNavigation,
            onChange: II => {
              (0, TI.l)({
                inventoryNavigation: II
              })
            }
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsQuickChat"),
            hint: II("controller:settingsQuickChatHint"),
            options: RK.pb,
            value: LI.quickChat,
            onChange: II => {
              (0, TI.l)({
                quickChat: II
              })
            }
          }), (0, iI.jsx)(tK, {
            label: II("controller:settingsLeaderboardButton"),
            hint: II("controller:settingsLeaderboardButtonHint"),
            options: RK.cb,
            value: LI.leaderboardButton,
            onChange: II => {
              (0, TI.l)({
                leaderboardButton: II
              })
            }
          }), (0, iI.jsx)(qK, {
            text: II("controller:settingsTester")
          }), (0, iI.jsx)(cS, {})]
        })
      }));
    (0, XI.b)(AI);
    for (const dS of (0, aI.r)()) dS.connected ? KI.e.handleConnectionEvent(dS) : KI.e.handleDisconnectionEvent(dS);
    const BS = () => null !== KI.e.getActivePad(),
      hS = () => Xe.getState(),
      pS = () => Xe.isSteppingSlots(),
      zS = (II, LI) => {
        const eI = PA.getFocused();
        PA.isActive() && eI && II.contains(eI) && PA.setFocus(LI, {
          scroll: !1
        })
      }
  },
  12020: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      e: () => GI
    });
    var AI = eI(1812),
      XI = eI(1808);
    const aI = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      KI = "28de",
      SI = new Set(["1205"]),
      fI = (II, LI) => {
        const eI = (0, AI.c)(II);
        if ((null === eI || void 0 === eI ? void 0 : eI.vendor) === KI) return SI.has(eI.product) ? "steamdeck" : "xbox";
        if (eI && aI[eI.vendor]) return aI[eI.vendor];
        if ((0, XI.b)(II)) return "nintendo";
        const fI = `${II} ${null!==LI&&void 0!==LI?LI:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(fI) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(fI) ? "nintendo" : /steam deck/.test(fI) ? "steamdeck" : "xbox"
      },
      GI = II => {
        var LI;
        return (null === (LI = (0, AI.c)(II)) || void 0 === LI ? void 0 : LI.vendor) === KI
      }
  },
  12086: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI,
      f: () => SI
    });
    var AI = eI(12013);
    const XI = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      aI = new Set(["capture", "gameplay"]),
      KI = ["Up", "Down", "Left", "Right"],
      SI = II => KI.includes(II),
      fI = .25;
    const GI = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(AI.S).fill(!1), this.previousHeld = new Array(AI.S).fill(!1), this.consumedButtons = new Array(AI.S).fill(!1), this.suppressedReleases = new Array(AI.S).fill(!1), this.wakeOwned = new Array(AI.S).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, AI.w)()
      }
      register(II) {
        return this.consumers.has(II.name) && console.warn(`Controller consumer "${II.name}" registered twice; the newer one replaces it.`), this.consumers.set(II.name, II), () => {
          var LI;
          this.consumers.get(II.name) === II && (this.activeName === II.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (LI = this.peek) || void 0 === LI ? void 0 : LI.over) === II.name && (this.peek = null), this.consumers.delete(II.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(II) {
        return this.held[(0, AI.n)(II)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(AI.S).fill(!1), this.previousHeld = new Array(AI.S).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, AI.w)()
      }
      dispatch(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = II, this.previousHeld = this.held, this.held = (0, AI.r)(II.values, this.previousHeld);
        for (let aI = 0; aI < AI.S; aI++) this.suppressedReleases[aI] = !this.held[aI] && this.consumedButtons[aI], this.held[aI] || (this.consumedButtons[aI] = !1), this.wakeOwned[aI] && (this.held[aI] ? (this.consumedButtons[aI] = !0, this.wakeOwned[aI] = !1) : II.values[aI] < AI.O && (this.wakeOwned[aI] = !1));
        Math.hypot(II.leftStick.x, II.leftStick.y) < fI && (this.leftStickConsumed = !1), Math.hypot(II.rightStick.x, II.rightStick.y) < fI && (this.rightStickConsumed = !1);
        const XI = this.pickActive();
        if ((null === XI || void 0 === XI ? void 0 : XI.name) !== this.activeName) {
          var KI, SI, GI, uI, yI, TI;
          const II = this.activeName,
            LI = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            eI = null !== (KI = null === XI || void 0 === XI || null === (SI = XI.peek) || void 0 === SI ? void 0 : SI.call(XI)) && void 0 !== KI ? KI : null,
            aI = null === II && !!eI && !(null === (GI = this.consumers.get(eI.over)) || void 0 === GI || !GI.onPeekFrame),
            fI = eI && (eI.over === II || aI) ? eI : null,
            HI = null !== this.peek && this.peek.over === (null === XI || void 0 === XI ? void 0 : XI.name) ? this.peek : null;
          this.deactivateCurrent(null !== fI, null !== HI), this.activeName = null !== (uI = null === XI || void 0 === XI ? void 0 : XI.name) && void 0 !== uI ? uI : null, null === II || this.handOffPending || this.consumeAllHeld();
          const vI = null === (yI = null !== fI && void 0 !== fI ? fI : HI) || void 0 === yI ? void 0 : yI.stick;
          "left" === vI && LI.left ? this.leftStickConsumed = !1 : "right" === vI && LI.right && (this.rightStickConsumed = !1), this.peek = fI, XI || null === II ? XI && (null === (TI = this.idleResume) || void 0 === TI ? void 0 : TI.name) === XI.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: II,
            left: LI.left && this.leftStickConsumed,
            right: LI.right && this.rightStickConsumed
          }, XI && (this.idleResume = null);
          for (let XI = 0; XI < AI.S; XI++) this.previousHeld[XI] && !this.held[XI] && (this.suppressedReleases[XI] = !0)
        }
        var HI, vI;
        (this.handOffPending = !1, XI) && (eI && !aI.has(XI.name) && this.consumeWakePress(XI), XI.onFrame(this.buildInput(II, LI, eI)), this.peek && (null === (HI = this.consumers.get(this.peek.over)) || void 0 === HI || null === (vI = HI.onPeekFrame) || void 0 === vI || vI.call(HI, this.buildInput(II, LI, !1, this.peek.stick))))
      }
      consumeWakePress(II) {
        for (let XI = 0; XI < AI.S; XI++) {
          var LI, eI;
          const aI = AI.T[XI];
          (null !== (LI = null === (eI = II.wakePressActs) || void 0 === eI ? void 0 : eI.call(II, aI)) && void 0 !== LI ? LI : KI.includes(aI)) || (this.held[XI] ? this.consumedButtons[XI] = !0 : this.lastFrame.values[XI] >= AI.K && (this.wakeOwned[XI] = !0))
        }
      }
      pickActive() {
        for (const II of XI) {
          const LI = this.consumers.get(II);
          if (LI && LI.isActive()) return LI
        }
        return null
      }
      deactivateCurrent() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var eI, AI, XI, aI;
        this.activeName && (null === (eI = this.consumers.get(this.activeName)) || void 0 === eI || null === (AI = eI.onDeactivate) || void 0 === AI || AI.call(eI, II));
        this.peek && !LI && (null === (XI = this.consumers.get(this.peek.over)) || void 0 === XI || null === (aI = XI.onDeactivate) || void 0 === aI || aI.call(XI, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let XI = 0; XI < AI.S; XI++) this.held[XI] && (this.consumedButtons[XI] = !0);
        const {
          leftStick: LI,
          rightStick: eI
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== II && (this.leftStickConsumed || Math.hypot(LI.x, LI.y) >= fI), this.rightStickConsumed = "right" !== II && (this.rightStickConsumed || Math.hypot(eI.x, eI.y) >= fI)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(II) {
        const LI = (0, AI.n)(II);
        this.held[LI] && (this.consumedButtons[LI] = !0)
      }
      buildInput(II, LI, eI, XI) {
        const aI = this.held,
          KI = this.previousHeld,
          SI = XI ? new Array(AI.S).fill(!0) : [...this.consumedButtons],
          fI = XI ? SI : [...this.suppressedReleases],
          GI = !this.leftStickConsumed && (!XI || "left" === XI),
          uI = !this.rightStickConsumed && (!XI || "right" === XI);
        return {
          frame: II,
          dtMs: LI,
          isHeld: II => {
            const LI = (0, AI.n)(II);
            return aI[LI] && !SI[LI]
          },
          wasPressed: II => {
            const LI = (0, AI.n)(II);
            return aI[LI] && !KI[LI] && !SI[LI]
          },
          wasReleased: II => {
            const LI = (0, AI.n)(II);
            return !aI[LI] && KI[LI] && !fI[LI]
          },
          value: LI => {
            const eI = (0, AI.n)(LI);
            return SI[eI] ? 0 : II.values[eI]
          },
          leftStick: GI ? II.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: uI ? II.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: eI
        }
      }
    }
  },
  12063: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI.f,
      f: () => TI.g,
      h: () => WI,
      k: () => FI,
      l: () => lI,
      o: () => nI
    });
    var AI = eI(73),
      XI = eI(1049),
      aI = eI(29),
      KI = eI(1840),
      SI = eI(42),
      fI = eI(12072),
      GI = eI(12013),
      uI = eI(12054),
      yI = eI(12008),
      TI = eI(2528),
      HI = eI(12077);
    const vI = {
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
      cI = "controllerSettings",
      JI = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      BI = ["auto", ...fI.c],
      hI = II => LI => "number" === typeof LI && Number.isFinite(LI) ? (0, HI.y)(LI, II) : void 0,
      pI = II => "boolean" === typeof II ? II : void 0,
      zI = II => LI => (0, XI.f)(II, LI) ? LI : void 0,
      dI = {
        lookSensitivityX: hI(HI.sb),
        lookSensitivityY: hI(HI.sb),
        aimLookSensitivity: hI(HI.j),
        invertLookX: pI,
        invertLookY: pI,
        lookCurve: zI(GI.J),
        lookDeadzone: hI(HI.C),
        moveDeadzone: hI(HI.C),
        swapSticks: pI,
        autoSprint: pI,
        sneakMode: zI(["toggle", "hold"]),
        tapHoldTime: zI(["short", "medium", "long"]),
        attackMode: zI(["hold", "toggle"]),
        promptFamily: zI(BI),
        hideButtonHints: pI,
        vibration: pI,
        cursorSpeed: hI(HI.B),
        cursorMagnetism: pI,
        buttonRepeat: zI(GI.o),
        largePointer: pI,
        menuBackToCategories: pI,
        swapConfirmBack: pI,
        menuNavigation: zI(["hybrid", "focus", "cursor"]),
        inventoryNavigation: zI(["hybrid", "slot", "cursor"]),
        quickChat: zI(["wheel", "off"]),
        leaderboardButton: zI(["shop", "leaderboard"]),
        gyroAiming: pI,
        gyroSensitivity: hI(HI.V),
        gyroActivation: zI(["always", "aiming", "button"]),
        gyroButton: zI(GI.T),
        emoteButton: zI(["tapHold", "wheel"])
      },
      CI = [{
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
      wI = II => {
        const LI = {};
        if ("object" !== typeof II || null === II) return LI;
        for (const [eI, AI] of Object.entries(II)) Object.prototype.hasOwnProperty.call(uI.i, eI) && (0, XI.f)(GI.T, AI) && (LI[eI] = AI);
        return LI
      },
      mI = II => {
        const LI = {};
        for (const eI of Object.keys(vI))("bindings" === eI ? Object.keys(II.bindings).length > 0 : II[eI] !== vI[eI]) && (LI[eI] = II[eI]);
        0 !== Object.keys(LI).length ? SI.g.setItem(cI, LI) : SI.g.removeItem(cI)
      };
    let UI = (() => {
        const II = SI.g.getItem(cI),
          LI = (II => {
            const LI = "object" === typeof II && null !== II ? II : {},
              eI = {
                ...vI,
                bindings: wI(LI.bindings)
              };
            for (const XI of Object.keys(dI)) {
              const II = dI[XI](LI[XI]);
              void 0 !== II && (eI[XI] = II)
            }
            const AI = Object.keys(LI).filter((II => !!Object.prototype.hasOwnProperty.call(vI, II) && ("bindings" === II ? "object" !== typeof LI.bindings || null === LI.bindings || Object.keys(LI.bindings).length !== Object.keys(eI.bindings).length : eI[II] !== LI[II])));
            return AI.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${AI.join(", ")}`), eI
          })(II);
        return null !== II && void 0 !== II && mI(LI), LI
      })(),
      sI = {
        ...UI,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const II = {},
            LI = new URLSearchParams(window.location.search);
          for (const {
              param: eI,
              key: AI
            }
            of CI) {
            const XI = dI[AI](LI.get(eI));
            void 0 !== XI && (II[AI] = XI)
          }
          return II
        })()
      };
    const WI = () => sI,
      FI = () => {
        var II, LI;
        const eI = WI().promptFamily;
        return "auto" !== eI ? eI : null !== (II = null === (LI = yI.e.getActivePad()) || void 0 === LI ? void 0 : LI.family) && void 0 !== II ? II : "xbox"
      },
      lI = II => {
        const LI = sI;
        UI = {
          ...UI,
          ...II
        }, mI(UI), sI = {
          ...sI,
          ...II
        }, (II => {
          aI.i.zy(TI.g, sI), JI.some((LI => II[LI] !== sI[LI])) && aI.i.zy(TI.f, sI)
        })(LI)
      },
      nI = () => {
        const [II, LI] = (0, AI.useState)(sI);
        return (0, KI.i)(TI.g, LI), II
      }
  },
  12517: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    const AI = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      XI = II => AI.has(II)
  },
  12008: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI.d,
      e: () => cI
    });
    var AI = eI(12013),
      XI = eI(12020),
      aI = eI(12029),
      KI = eI(12033),
      SI = eI(1796),
      fI = eI(1823),
      GI = eI(1808),
      uI = eI(12041),
      yI = eI(2528);
    const TI = aI.h.max,
      HI = II => {
        const LI = new Array(AI.S).fill(0);
        for (let eI = 0; eI < AI.S && eI < II.buttons.length; eI++) {
          const XI = II.buttons[eI];
          LI[eI] = XI.pressed && !(0, AI.I)(eI) ? Math.max(XI.value, AI.z) : XI.value
        }
        return LI
      },
      vI = (II, LI) => {
        var eI, AI;
        return {
          x: null !== (eI = II.axes[LI]) && void 0 !== eI ? eI : 0,
          y: null !== (AI = II.axes[LI + 1]) && void 0 !== AI ? AI : 0
        }
      };
    const cI = new class {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KI.b;
        this.readGamepads = II, this.requireTrustedPads = LI, this.nativeReader = eI, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, SI.f)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = II => {
          II.isTrusted && this.trustedIndices.add(II.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = II => {
          this.trustedIndices.delete(II.gamepad.index)
        }, this.gy = II => {
          if (this.rafId = 0, !this.running) return;
          const LI = 0 === this.lastTimestampMs ? 16 : Math.min(100, II - this.lastTimestampMs);
          this.lastTimestampMs = II;
          try {
            this.poll(II, LI)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.gy))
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
      onFrame(II) {
        return this.frameListeners.add(II), () => {
          this.frameListeners.delete(II)
        }
      }
      onActivePadChanged(II) {
        return this.connectionListeners.add(II), () => {
          this.connectionListeners.delete(II)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(II) {
        return this.connectedListeners.add(II), () => {
          this.connectedListeners.delete(II)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const II = this.readPads()[this.activeInfo.index],
          LI = II ? this.readPad(II) : null;
        return LI && LI.id === this.activeInfo.id ? II : null
      }
      poll(II, LI) {
        var eI, XI;
        const KI = this.readPads();
        let SI = null,
          fI = !1;
        const GI = [],
          uI = Math.max(KI.length, this.slots.length);
        for (let pI = 0; pI < uI; pI++) {
          var yI;
          const LI = pI < KI.length ? KI[pI] : null,
            eI = LI ? this.readPad(LI) : null;
          if (!eI || !eI.connected || !this.isUsable(eI)) {
            this.slots[pI] = null;
            continue
          }
          let XI = this.slots[pI];
          XI && XI.id === eI.id || (XI = {
            id: eI.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new aI.e,
            rightRest: new aI.e
          }, this.slots[pI] = XI);
          const uI = vI(eI, 0),
            cI = vI(eI, 2),
            JI = "standard" === eI.mapping ? 0 : aI.l,
            BI = null === XI.lastPollMs ? 0 : Math.min(Math.max(0, II - XI.lastPollMs), aI.j);
          XI.lastPollMs = II, XI.leftInBandMs = Math.hypot(uI.x, uI.y) < TI ? null === XI.leftInBandMs ? 0 : XI.leftInBandMs + BI : null, XI.rightInBandMs = Math.hypot(cI.x, cI.y) < TI ? null === XI.rightInBandMs ? 0 : XI.rightInBandMs + BI : null, !XI.leftSettled && null !== XI.leftInBandMs && XI.leftInBandMs >= JI && (XI.leftSettled = !0), !XI.rightSettled && null !== XI.rightInBandMs && XI.rightInBandMs >= JI && (XI.rightSettled = !0), XI.leftRest.observe(uI, II), XI.rightRest.observe(cI, II);
          const hI = HI(eI),
            zI = (0, AI.r)(hI, XI.held),
            dI = XI.held,
            CI = zI.map(((II, LI) => II && !dI[LI]));
          XI.held = zI;
          const wI = {
            pad: eI,
            slot: XI,
            values: hI
          };
          pI === (null === (yI = this.activeInfo) || void 0 === yI ? void 0 : yI.index) && eI.id === this.activeInfo.id ? (SI = wI, fI = CI.includes(!0)) : CI.includes(!0) && GI.push({
            polled: wI,
            rose: CI
          })
        }
        const cI = this.slots.some((II => null !== II));
        if (cI !== this.anyPadConnected) {
          this.anyPadConnected = cI;
          for (const II of this.connectedListeners) II()
        }
        const JI = null !== (eI = null === (XI = SI) || void 0 === XI ? void 0 : XI.slot.held) && void 0 !== eI ? eI : [],
          BI = fI ? void 0 : GI.find((II => {
            let {
              rose: LI
            } = II;
            return LI.some(((II, LI) => II && !JI[LI]))
          }));
        if (BI ? (SI = BI.polled, this.setActive(BI.polled.pad)) : this.activeInfo && !SI && this.setActive(null), !SI || !this.activeInfo) return;
        const hI = ((II, LI) => {
          let {
            pad: eI,
            slot: XI,
            values: aI
          } = II;
          const KI = (0, AI.w)(LI);
          return KI.values = aI, XI.leftSettled && (KI.leftStick = XI.leftRest.apply(vI(eI, 0))), XI.rightSettled && (KI.rightStick = XI.rightRest.apply(vI(eI, 2))), KI
        })(SI, II);
        for (const AI of this.frameListeners) AI(hI, LI, this.activeInfo)
      }
      readPad(II) {
        const LI = this.readSnapshot(II);
        return LI && (0, GI.c)(LI) ? (0, uI.d)(LI) : LI
      }
      readSnapshot(II) {
        if (this.nativeReader) try {
          return this.nativeReader(II)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, KI.h)(II)
      }
      isUsable(II) {
        if ((0, SI.k)(II.id)) return !1;
        const LI = !this.requireTrustedPads || this.trustedIndices.has(II.index);
        return (0, SI.b)(II, this.androidChromium) ? LI : (this.warnedNonStandardIds.has(II.id) || (this.warnedNonStandardIds.add(II.id), console.warn(`Controller "${II.id}" has no standard button mapping, so it is ignored.`)), LI && (0, fI.b)(II), !1)
      }
      setActive(II) {
        this.activeInfo = II ? {
          index: II.index,
          id: II.id,
          family: (0, XI.c)(II.id, II.vendorName)
        } : null;
        for (const LI of this.connectionListeners) LI(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (II) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", II)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.gy))
      }
    }(KI.e, !0);
    cI.listenForConnections()
  },
  12524: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
  12641: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => SI
    });
    var AI = eI(29),
      XI = eI(12633);
    let aI = !1;
    const KI = () => aI,
      SI = II => {
        II !== aI && (aI = II, AI.i.zy(XI.j, aI))
      }
  },
  12639: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      f: () => fI
    });
    var AI = eI(29),
      XI = eI(12633);
    let aI = null,
      KI = 0;
    const SI = () => aI,
      fI = II => {
        null === II && null === aI || (aI = null === II ? null : {
          id: ++KI,
          holdMs: II
        }, AI.i.zy(XI.l, aI))
      }
  },
  12650: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      g: () => SI
    });
    var AI = eI(29),
      XI = eI(12633);
    let aI = !1;
    const KI = () => aI,
      SI = II => {
        II !== aI && (aI = II, AI.i.zy(XI.p, aI))
      }
  },
  12766: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI,
      g: () => SI
    });
    var AI = eI(29),
      XI = eI(12633);
    let aI = !1;
    const KI = () => aI,
      SI = II => {
        II !== aI && (aI = II, AI.i.zy(XI.r, aI))
      }
  },
  12568: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    class AI {
      constructor() {
        this.downAtMs = null
      }
      update(II, LI, eI, AI) {
        if (II) return this.downAtMs = eI, null;
        if (null === this.downAtMs) return null;
        const XI = eI - this.downAtMs >= AI;
        return LI ? XI ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, XI ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12105: (II, LI, eI) => {
    eI.d(LI, {
      e: () => yI,
      g: () => TI,
      k: () => SI,
      n: () => pI,
      r: () => hI
    });
    var AI = eI(42),
      XI = eI(12072),
      aI = eI(12013);
    const KI = (() => {
        try {
          return eI(12113)
        } catch {
          return null
        }
      })(),
      SI = [...aI.T, "LeftStick", "RightStick"],
      fI = new Map,
      GI = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      uI = (new Set(Object.values(GI)), {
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
      yI = (II, LI) => {
        var eI, AI;
        return null !== (eI = null === (AI = uI[GI[II]]) || void 0 === AI ? void 0 : AI[LI]) && void 0 !== eI ? eI : 1
      },
      TI = (II, LI) => {
        const eI = `./${GI[II]}/${LI}.svg`;
        let AI = fI.get(eI);
        return void 0 === AI && (AI = KI ? KI(eI) : "", fI.set(eI, AI)), AI
      },
      HI = new Set,
      vI = [],
      cI = II => {
        if (!HI.has(II)) {
          HI.add(II);
          for (const LI of SI) {
            const eI = TI(II, LI);
            if (eI) {
              const II = new Image;
              II.crossOrigin = "anonymous", II.src = eI, vI.push(II)
            }
          }
        }
      },
      JI = "controllerGlyphFamily";
    let BI = null;
    const hI = II => {
        II !== BI && (BI = II, AI.g.setItem(JI, II), cI(II))
      },
      pI = () => {
        const II = AI.g.getItem(JI);
        (0, XI.d)(II) && II !== BI && (BI = II, cI(II))
      }
  },
  12792: (II, LI, eI) => {
    eI.d(LI, {
      e: () => QI,
      h: () => iI
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(1840),
      KI = eI(12047),
      SI = eI(12008),
      fI = eI(12086),
      GI = eI(12063);
    const uI = {
        x: 0,
        y: 0,
        z: 0
      },
      yI = Math.PI / 180,
      TI = II => Math.hypot(II.x, II.y, II.z),
      HI = (II, LI) => ({
        x: II.x * LI,
        y: II.y * LI,
        z: II.z * LI
      }),
      vI = (II, LI) => ({
        x: II.x + LI.x,
        y: II.y + LI.y,
        z: II.z + LI.z
      }),
      cI = (II, LI) => ({
        x: II.x - LI.x,
        y: II.y - LI.y,
        z: II.z - LI.z
      }),
      JI = II => {
        const LI = TI(II);
        return 0 === LI ? uI : HI(II, 1 / LI)
      },
      BI = II => ({
        min: {
          ...II
        },
        max: {
          ...II
        }
      }),
      hI = (II, LI) => ({
        min: {
          x: Math.min(II.min.x, LI.x),
          y: Math.min(II.min.y, LI.y),
          z: Math.min(II.min.z, LI.z)
        },
        max: {
          x: Math.max(II.max.x, LI.x),
          y: Math.max(II.max.y, LI.y),
          z: Math.max(II.max.z, LI.z)
        }
      }),
      pI = (II, LI) => II.max.x - II.min.x <= LI && II.max.y - II.min.y <= LI && II.max.z - II.min.z <= LI;
    class zI {
      constructor() {
        this.bias = uI, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = uI, this.windowSec = 0
      }
      update(II) {
        const LI = this.gyroRange ? hI(this.gyroRange, II.gyro) : BI(II.gyro),
          eI = II.accel ? this.accelRange ? hI(this.accelRange, II.accel) : BI(II.accel) : null;
        if (!pI(LI, 1) || eI && !pI(eI, .01)) return void this.restartWindow(II);
        if (this.gyroRange = LI, this.accelRange = eI, this.sum = vI(this.sum, HI(II.gyro, II.dtSec)), this.windowSec += II.dtSec, this.windowSec < 1) return;
        const AI = HI(this.sum, 1 / this.windowSec);
        if (TI(AI) > 5) return;
        const XI = cI(AI, this.bias);
        let aI = 0;
        !this.calibrated || this.windowSec >= 3 ? aI = 1 : TI(XI) <= 1 && (aI = Math.min(1, II.dtSec / 1)), this.bias = vI(this.bias, HI(XI, aI)), this.calibrated = this.calibrated || aI > 0
      }
      correct(II) {
        return cI(II, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = uI, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = uI, this.windowSec = 0
      }
      restartWindow(II) {
        this.gyroRange = BI(II.gyro), this.accelRange = II.accel ? BI(II.accel) : null, this.sum = uI, this.windowSec = 0
      }
    }
    class dI {
      constructor() {
        this.down = null
      }
      update(II, LI, eI) {
        const AI = JI(HI(LI, -1));
        if (!this.down) return this.down = AI, AI;
        const XI = HI(II, yI * eI),
          aI = this.down,
          KI = {
            x: aI.x - (XI.y * aI.z - XI.z * aI.y),
            y: aI.y - (XI.z * aI.x - XI.x * aI.z),
            z: aI.z - (XI.x * aI.y - XI.y * aI.x)
          },
          SI = 0 === TI(AI) ? 0 : Math.min(1, eI / .25);
        var fI, GI;
        return this.down = JI((GI = SI, vI(fI = KI, HI(cI(AI, fI), GI)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class CI {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(II, LI, eI) {
        const AI = Math.hypot(II, LI),
          XI = Math.max(0, Math.min(1, (AI - 2) / 2)),
          aI = {
            yaw: II * (1 - XI),
            pitch: LI * (1 - XI),
            dtSec: eI
          };
        for (this.entries.push(aI), this.windowSec += eI; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let KI = 0,
          SI = 0;
        for (const GI of this.entries) KI += GI.yaw * GI.dtSec, SI += GI.pitch * GI.dtSec;
        const fI = this.windowSec > 0 ? {
          yaw: KI / this.windowSec,
          pitch: SI / this.windowSec
        } : {
          yaw: aI.yaw,
          pitch: aI.pitch
        };
        return {
          yaw: II * XI + fI.yaw,
          pitch: LI * XI + fI.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class wI {
      constructor() {
        this.calibrator = new zI, this.gravity = new dI, this.smoother = new CI
      }
      process(II, LI, eI) {
        const AI = Math.max(0, Math.min(.05, LI));
        this.calibrator.update({
          ...II,
          dtSec: AI
        });
        const XI = this.calibrator.correct(II.gyro);
        let aI = XI.y;
        "player" === eI && II.accel && (aI = ((II, LI) => {
          const eI = II.y * LI.y + II.z * LI.z;
          return -Math.sign(eI) * Math.min(1.41 * Math.abs(eI), Math.hypot(II.y, II.z))
        })(XI, this.gravity.update(XI, II.accel, AI)));
        const KI = this.smoother.apply(aI, XI.x, AI),
          SI = ((II, LI) => {
            const eI = Math.hypot(II, LI);
            if (eI >= 1) return {
              yaw: II,
              pitch: LI
            };
            const AI = eI / 1;
            return {
              yaw: II * AI,
              pitch: LI * AI
            }
          })(KI.yaw, KI.pitch);
        return {
          yawDeg: SI.yaw * AI,
          pitchDeg: SI.pitch * AI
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
    const mI = (II, LI) => {
      var eI, AI, XI;
      const aI = LI * yI,
        KI = null !== (eI = II.beta) && void 0 !== eI ? eI : 0,
        SI = null !== (AI = II.gamma) && void 0 !== AI ? AI : 0;
      return {
        x: KI * Math.cos(aI) - SI * Math.sin(aI),
        y: KI * Math.sin(aI) + SI * Math.cos(aI),
        z: null !== (XI = II.alpha) && void 0 !== XI ? XI : 0
      }
    };
    var UI = eI(12800);
    class sI {
      constructor(II, LI, eI) {
        this.hid = II, this.sink = LI, this.onControllersChanged = eI, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = II => {
          this.openController(II.device).catch((II => {
            console.warn("Could not open motion controller", II)
          }))
        }, this.onDisconnect = II => {
          this.opening.has(II.device) && this.disconnectedWhileOpening.add(II.device);
          const LI = this.controllers.get(II.device);
          LI && (this.forget(LI), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const II = await this.hid.getDevices();
        for (const LI of II) await this.openController(LI).catch((II => {
          console.warn("Could not open motion controller", II)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const II of [...this.controllers.values()]) this.forget(II);
        this.onControllersChanged()
      }
      async request() {
        const II = await this.hid.requestDevice({
          filters: UI.j
        });
        let LI = 0;
        for (const eI of II) await this.openController(eI).catch((II => {
          console.warn("Could not open motion controller", II), LI++
        }));
        return LI
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((II => null !== (0, UI.d)(II.vendorId, II.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((II => II.kind))
      }
      forget(II) {
        II.device.removeEventListener("inputreport", II.onReport), this.controllers.get(II.device) === II && this.controllers.delete(II.device)
      }
      async openController(II) {
        const LI = (0, UI.d)(II.vendorId, II.productId);
        if (!LI || !this.running || this.controllers.has(II) || this.opening.has(II)) return;
        this.opening.add(II);
        let eI = !1;
        try {
          II.opened || await II.open()
        } finally {
          this.opening.delete(II), eI = this.disconnectedWhileOpening.delete(II)
        }
        if (eI) return void II.close().catch((II => {
          console.debug("Could not close an unplugged motion controller", II)
        }));
        if (!this.running) return;
        const AI = {
          device: II,
          kind: LI,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: II => {
            this.onReport(AI, II)
          }
        };
        this.controllers.set(II, AI), II.addEventListener("inputreport", AI.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(AI)
        } catch (XI) {
          console.warn(`Could not turn on motion for ${LI}`, XI), this.controllers.get(II) === AI && (this.forget(AI), this.onControllersChanged())
        }
      }
      async enableMotion(II) {
        let {
          device: LI,
          kind: eI
        } = II;
        if ((0, UI.f)(eI))
          for (const AI of UI.p[eI]) await LI.receiveFeatureReport(AI).catch((II => {
            console.debug(`Motion controller feature report ${AI} unavailable`, II)
          }));
        else
          for (let AI = 0; AI < 2; AI++)
            for (const {
                subcommand: II,
                args: eI
              }
              of UI.s) await LI.sendReport(UI.w, (0, UI.c)(this.switchPacketCounter++, II, eI)), await new Promise((II => {
              setTimeout(II, 60)
            }))
      }
      onReport(II, LI) {
        const eI = (0, UI.n)(II.kind, LI.reportId, LI.data, II.device.productId);
        if (!eI) return;
        const AI = null === II.lastEventMs ? 0 : (LI.timeStamp - II.lastEventMs) / 1e3;
        II.lastEventMs = LI.timeStamp;
        let XI = eI.dtSec;
        if (null !== XI && AI > 0 && (XI = Math.max(.001, Math.min(.017, AI / eI.readings.length))), null === XI && null !== eI.sensorClock && (0, UI.f)(II.kind)) {
          const LI = (0, UI.o)(II.kind, II.lastClock, eI.sensorClock);
          II.lastClock = eI.sensorClock, XI = 0 === LI ? null : LI
        }
        if (II.lastReadingMs = LI.timeStamp, this.isPreferred(II, LI.timeStamp))
          for (const KI of eI.readings) {
            var aI;
            this.sink(KI, null !== (aI = XI) && void 0 !== aI ? aI : AI, `hid${II.openedOrder}`)
          }
      }
      isPreferred(II, LI) {
        const eI = II => 1e6 * UI.m[II.kind] + II.openedOrder;
        for (const AI of this.controllers.values())
          if (AI !== II && LI - AI.lastReadingMs < 500 && eI(AI) < eI(II)) return !1;
        return !0
      }
    }
    var WI = eI(121);
    const FI = () => DeviceMotionEvent,
      lI = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, WI.isMobile)(),
      nI = () => {
        var II;
        const LI = null === (II = window.screen.orientation) || void 0 === II ? void 0 : II.angle;
        return "number" === typeof LI ? LI : "number" === typeof window.orientation ? window.orientation : 0
      };
    class DI {
      constructor(II, LI) {
        this.sink = II, this.onStateChanged = LI, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((II => {
            console.warn("Could not enable the motion sensor", II)
          }))
        }, this.onMotion = II => {
          const LI = II.rotationRate;
          if (!LI || null === LI.alpha && null === LI.beta && null === LI.gamma) return;
          const eI = null === this.lastEventMs ? 0 : (II.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = II.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: mI(LI, nI()),
            accel: null
          }, eI, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof FI().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const II = FI().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof II) return void this.listen();
        let LI;
        this.disarmGestureRequest();
        try {
          LI = await II.call(DeviceMotionEvent)
        } catch (eI) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), eI
        }
        this.wanted && ("granted" === LI ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(II) {
        this.state !== II && (this.state = II, this.onStateChanged())
      }
    }
    const OI = "controllerGyroStatusChanged",
      MI = {
        yN: 0,
        JN: 0
      },
      NI = II => {
        var LI, eI;
        return "undefined" === typeof document || (null === (LI = null === (eI = document.featurePolicy) || void 0 === eI ? void 0 : eI.allowsFeature(II)) || void 0 === LI || LI)
      };
    class ZI {
      constructor() {
        this.processor = new wI, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = II => {
          const LI = II.gyroAiming && SI.e.hasConnectedPad();
          var eI, AI;
          LI !== this.phoneRunning && (this.phoneRunning = LI, LI ? null === (eI = this.phone) || void 0 === eI || eI.start() : null === (AI = this.phone) || void 0 === AI || AI.stop());
          if (II.gyroAiming !== this.running) {
            var XI, aI;
            if (this.running = II.gyroAiming, this.running) null === (XI = this.hid) || void 0 === XI || XI.start().catch((II => {
              console.warn("Could not open motion controllers", II)
            }));
            else null === (aI = this.hid) || void 0 === aI || aI.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          XI.i.zy(OI, this.getStatus())
        };
        const II = (() => {
            var II;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (II = navigator.hid) && void 0 !== II ? II : null
          })(),
          LI = NI("hid");
        this.hidBlocked = null !== II && !LI, this.hid = II && LI ? new sI(II, ((II, LI, eI) => {
          this.lastHidReadingMs = performance.now(), this.feed(II, LI, "player", eI)
        }), this.publishStatus) : null;
        const eI = NI("accelerometer") && NI("gyroscope");
        this.phoneBlocked = lI() && !eI, this.phone = lI() && eI ? new DI(((II, LI, eI) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(II, LI, "local", eI)
        }), this.publishStatus) : null, XI.i.subscribe(GI.f, this.syncWithSettings), SI.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, GI.h)()), this.publishStatus()
        })), this.syncWithSettings((0, GI.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var II, LI, eI, AI;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (II = null === (LI = this.hid) || void 0 === LI ? void 0 : LI.getConnectedKinds()) && void 0 !== II ? II : [],
          phoneMotion: null !== (eI = null === (AI = this.phone) || void 0 === AI ? void 0 : AI.getState()) && void 0 !== eI ? eI : "off",
          padConnected: SI.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var II;
        await (null === (II = this.phone) || void 0 === II ? void 0 : II.requestPermission())
      }
      drainLookDelta() {
        const II = performance.now();
        II - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = II;
        const LI = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const eI = (0, GI.h)();
        return eI.gyroAiming && (II => {
          let {
            activation: LI,
            isHeld: eI,
            useButton: AI,
            gyroButton: XI
          } = II;
          return "always" === LI || eI("aiming" === LI ? AI : XI)
        })({
          activation: eI.gyroActivation,
          isHeld: II => fI.c.isButtonHeld(II),
          useButton: (0, KI.k)("use"),
          gyroButton: eI.gyroButton
        }) ? ((II, LI) => ({
          yN: -II.yawDeg * LI * yI,
          JN: -II.pitchDeg * LI * yI
        }))(LI, eI.gyroSensitivity) : MI
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(II, LI) {
        this.feed(II, LI, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(II, LI, eI, AI) {
        this.source !== AI && (this.processor.reset(), this.source = AI);
        const XI = this.processor.process(II, LI, eI);
        this.pendingYawDeg += XI.yawDeg, this.pendingPitchDeg += XI.pitchDeg
      }
    }
    let jI = null;
    const QI = () => (jI || (jI = new ZI), jI),
      iI = () => {
        const [II, LI] = (0, AI.useState)((() => QI().getStatus()));
        return (0, aI.i)(OI, LI), (0, AI.useEffect)((() => {
          LI(QI().getStatus())
        }), []), II
      }
  },
  12800: (II, LI, eI) => {
    eI.d(LI, {
      c: () => dI,
      d: () => fI,
      f: () => AI,
      j: () => SI,
      l: () => GI,
      m: () => uI,
      n: () => hI,
      o: () => JI,
      p: () => wI,
      s: () => CI,
      w: () => pI
    });
    const AI = II => "dualShock4" === II || "dualSense" === II,
      XI = 1356,
      aI = 1406,
      KI = [{
        vendorId: XI,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: XI,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: XI,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: XI,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: XI,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: aI,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: aI,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: aI,
        productId: 8199,
        kind: "joyConRight"
      }],
      SI = KI.map((II => {
        let {
          vendorId: LI,
          productId: eI
        } = II;
        return {
          vendorId: LI,
          productId: eI
        }
      })),
      fI = (II, LI) => {
        var eI, AI;
        return null !== (eI = null === (AI = KI.find((eI => eI.vendorId === II && eI.productId === LI))) || void 0 === AI ? void 0 : AI.kind) && void 0 !== eI ? eI : null
      },
      GI = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      uI = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      yI = 2e3 / 32767,
      TI = 1 / 8192,
      HI = 936 / 13371,
      vI = (II, LI, eI) => ({
        x: II.getInt16(LI, !0) * eI,
        y: II.getInt16(LI + 2, !0) * eI,
        z: II.getInt16(LI + 4, !0) * eI
      }),
      cI = II => 0 === II.x && 0 === II.y && 0 === II.z,
      JI = (II, LI, eI) => null === LI ? null : "dualShock4" === II ? 16 * (eI - LI & 65535) / 3 / 1e6 : (eI - LI >>> 0) / 3 / 1e6,
      BI = (II, LI) => "joyConRight" === LI ? {
        x: II.y,
        y: -II.z,
        z: -II.x
      } : {
        x: -II.y,
        y: II.z,
        z: -II.x
      },
      hI = (II, LI, eI, XI) => AI(II) ? ((II, LI, eI, AI) => {
        const XI = ((II, LI, eI) => "dualShock4" === II ? 1 === LI && eI >= 63 ? 0 : 17 === LI && eI >= 65 ? 2 : null : 1 === LI && eI >= 62 ? 0 : 49 === LI && eI >= 63 ? 1 : null)(II, LI, eI.byteLength);
        if (null === XI) return null;
        if (2976 === AI && 1 === LI && 0 !== (4 & eI.getUint8(30))) return null;
        const aI = XI + ("dualShock4" === II ? 12 : 15),
          KI = vI(eI, aI, yI),
          SI = vI(eI, aI + 6, TI);
        return cI(KI) && cI(SI) ? null : {
          readings: [{
            gyro: KI,
            accel: SI
          }],
          dtSec: null,
          sensorClock: "dualShock4" === II ? eI.getUint16(XI + 9, !0) : eI.getUint32(XI + 27, !0)
        }
      })(II, LI, eI, XI) : ((II, LI, eI) => {
        if (48 !== LI && 49 !== LI || eI.byteLength < 48) return null;
        const AI = [];
        for (let XI = 0; XI < 3; XI++) {
          const LI = vI(eI, 12 + 12 * XI, 244e-6),
            aI = vI(eI, 18 + 12 * XI, HI);
          if (cI(aI) && cI(LI)) return null;
          AI.push({
            gyro: BI(aI, II),
            accel: BI(LI, II)
          })
        }
        return {
          readings: AI,
          dtSec: .005,
          sensorClock: null
        }
      })(II, LI, eI),
      pI = 1,
      zI = [0, 1, 64, 64, 0, 1, 64, 64],
      dI = (II, LI, eI) => new Uint8Array([15 & II, ...zI, LI, ...eI]),
      CI = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      wI = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12092: (II, LI, eI) => {
    eI.d(LI, {
      d: () => ZI,
      f: () => YI,
      i: () => CI,
      l: () => HI.j,
      n: () => iI,
      r: () => QI,
      s: () => wI,
      u: () => VI,
      x: () => HI.q,
      A: () => HI.w,
      B: () => rI,
      E: () => HI.z,
      I: () => DI
    });
    var AI = eI(73),
      XI = eI(26),
      aI = eI(29),
      KI = eI(1840),
      SI = eI(1565),
      fI = eI(12063),
      GI = eI(12100),
      uI = eI(12020),
      yI = eI(12008),
      TI = eI(12105),
      HI = eI(1784),
      vI = eI(12013),
      cI = eI(12517),
      JI = eI(6647),
      BI = eI(767);
    class hI {
      constructor(II) {
        this.deps = II, this.pads = new Map
      }
      observe(II, LI, eI) {
        if (!this.deps.touchOnly) return;
        const AI = this.pads.get(LI.id);
        "proven" !== AI && eI ? (this.pads.set(LI.id, "proven"), void 0 !== AI && this.deps.onReleased(LI, II, II.timestampMs - AI)) : void 0 === AI && (this.pads.set(LI.id, II.timestampMs), this.deps.onHeld(LI, II)), this.deps.setMayHide("proven" === this.pads.get(LI.id))
      }
    }
    const pI = II => II.values.flatMap(((II, LI) => II >= vI.K ? [String(LI)] : [])).join(",") || "none",
      zI = (II, LI, AI, XI, aI) => {
        const KI = (0, HI.d)(),
          SI = document.visibilityState,
          fI = document.hasFocus(),
          GI = "held" === II ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => eI(5639))), Promise.resolve().then((() => eI(1584))), Promise.resolve().then((() => eI(813)))]).then((eI => {
          let [{
            logControllerHudHoldToGtag: uI
          }, {
            logClientLineFromEveryPage: yI
          }, {
            siteUsed: TI
          }] = eI;
          uI(II, LI.family, null === aI ? void 0 : Math.round(aI / 1e3)), yI(GI, dI(LI, AI, XI, aI, KI, SI, fI, TI))
        }), (() => {}))
      },
      dI = (II, LI, eI, AI, XI, aI, KI, SI) => {
        var fI;
        const GI = {
          pad_id: II.id.slice(0, 120),
          pad_family: II.family,
          pad_mapping: null !== (fI = null === eI || void 0 === eI ? void 0 : eI.mapping) && void 0 !== fI ? fI : "unread",
          pad_axes: eI ? String(eI.axes.length) : "unread",
          pad_buttons: eI ? String(eI.buttons.length) : "unread",
          pressed: pI(LI),
          ms_since_touch: null === XI ? "none" : String(Math.round(LI.timestampMs - XI)),
          visibility: aI,
          focused: String(KI),
          site: SI
        };
        return null !== AI && (GI.held_ms = String(Math.round(AI))), GI
      };
    const CI = II => !II.repeat && !(0, cI.d)(II.key),
      wI = "PadHidesCursor";
    let mI = !1;
    const UI = II => {
        II !== mI && (mI = II, document.documentElement.classList.toggle(wI, II))
      },
      sI = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(II) {
          let LI = !1,
            eI = !1;
          II.values.forEach(((II, AI) => {
            const XI = II >= (this.buttonsDown[AI] ? vI.O : vI.K);
            XI && !this.buttonsDown[AI] && (LI = !0, eI = !0), this.buttonsDown[AI] = XI
          }));
          return [II.leftStick, II.rightStick].forEach(((II, AI) => {
            const XI = this.stickAnchors[AI];
            Math.hypot(II.x, II.y) < (XI ? vI.O : .3) ? this.stickAnchors[AI] = null : (!XI || Math.hypot(II.x - XI.x, II.y - XI.y) >= .3) && (this.stickAnchors[AI] = {
              x: II.x,
              y: II.y
            }, LI = !0, eI ||= !XI)
          })), LI && (this.lastActivityMs = II.timestampMs), this.onlyMovedOn = LI && !eI, LI
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(II) {
          return !(II - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((II => II)) || this.stickAnchors.some((II => null !== II)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((II => null !== II))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      WI = (FI = () => yI.e.getActiveGamepad(), new hI({
        touchOnly: "touchOnly" === (0, BI.d)(),
        setMayHide: HI.u,
        onHeld: (II, LI) => {
          zI("held", II, LI, FI(), null)
        },
        onReleased: (II, LI, eI) => {
          zI("released", II, LI, FI(), eI)
        }
      }));
    var FI;
    let lI = null,
      nI = !1;
    const DI = () => nI;
    let OI = null,
      MI = !1,
      NI = null;
    const ZI = () => NI;
    let jI = !1;
    const QI = (II, LI) => {
        if (!sI.observe(II)) return !1;
        if (WI.observe(II, LI, sI.isStickOffRest()), jI && sI.wasOnlyMoveOn() && !(0, HI.j)()) return !1;
        jI = !1, nI = !1;
        const eI = !(0, HI.j)();
        return eI && (lI = II, NI = !mI && MI && OI ? {
          ...OI
        } : null), MI = !1, (0, HI.q)("gamepad"), UI(!0), (0, TI.r)((0, fI.k)()), eI
      },
      iI = II => !(0, HI.j)() || II === lI,
      VI = () => {
        sI.reset()
      },
      EI = () => {
        const II = XI.e.get("activeInputDevice"),
          LI = "gamepad" === II ? yI.e.getActivePad() : null;
        return {
          device: II,
          inGame: (0, SI.A)(),
          padMovesMouse: null !== LI && (0, uI.e)(LI.id)
        }
      },
      xI = II => {
        document.pointerLockElement ? OI = null : (OI ??= {
          x: 0,
          y: 0
        }, OI.x = II.clientX, OI.y = II.clientY)
      },
      YI = () => {
        const II = new JI.d,
          LI = LI => {
            II.reset(), jI = !1, (0, HI.q)(LI)
          },
          eI = II => {
            if (II.isTrusted) {
              if (II instanceof KeyboardEvent) {
                if ((0, HI.n)(II), !CI(II)) return;
                nI = !0
              }
              if (II instanceof PointerEvent && "touch" === II.pointerType) return OI = null, void LI("touch");
              II instanceof PointerEvent && (xI(II), MI = !0), ("pointerdown" !== II.type || (II => {
                let {
                  device: LI,
                  inGame: eI,
                  padMovesMouse: AI
                } = II;
                return !("gamepad" === LI && AI && eI)
              })(EI())) && LI("keyboardMouse")
            }
          },
          AI = II => {
            II.isTrusted && (OI = null, LI("touch"))
          },
          KI = II => {
            II.isTrusted && "touch" !== II.pointerType && !II.relatedTarget && (OI = null)
          },
          SI = eI => {
            if (!eI.isTrusted || "touch" === eI.pointerType) return;
            xI(eI);
            const AI = eI.movementX || 0,
              aI = eI.movementY || 0;
            if (0 === AI && 0 === aI) return;
            if (MI = !0, UI(!1), "keyboardMouse" === XI.e.get("activeInputDevice")) return;
            const KI = sI.isHolding(eI.timeStamp),
              SI = EI(),
              fI = (II => {
                let {
                  device: LI,
                  inGame: eI,
                  padMovesMouse: AI,
                  padHolding: XI
                } = II;
                return ("gamepad" !== LI || !AI) && "keyboardMouse" !== LI && (eI || !XI)
              })({
                ...SI,
                inGame: SI.inGame && (0, GI.f)(),
                padHolding: KI
              });
            fI && II.add(AI, aI, eI.timeStamp) && (LI("keyboardMouse"), jI = sI.isStickOffRest())
          },
          fI = II => {
            UI("gamepad" === II)
          },
          uI = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", eI, uI), window.addEventListener("pointerdown", eI, uI), window.addEventListener("wheel", eI, uI), window.addEventListener("touchstart", AI, uI), window.addEventListener("pointermove", SI, uI), window.addEventListener("pointerout", KI, uI);
        const yI = aI.i.subscribe("appManagerUpdated|activeInputDevice", fI);
        return fI(XI.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", eI, uI), window.removeEventListener("pointerdown", eI, uI), window.removeEventListener("wheel", eI, uI), window.removeEventListener("touchstart", AI, uI), window.removeEventListener("pointermove", SI, uI), window.removeEventListener("pointerout", KI, uI), OI = null, aI.i.unsubscribe(yI), UI(!1)
        }
      },
      rI = () => {
        const [II, LI] = (0, AI.useState)(fI.k);
        return (0, KI.i)(fI.e, (() => {
          LI((0, fI.k)())
        })), (0, KI.i)(yI.c, (() => {
          LI((0, fI.k)())
        })), II
      }
  },
  12072: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      d: () => XI
    });
    const AI = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      XI = II => AI.includes(II)
  },
  12100: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      f: () => uI,
      i: () => fI,
      l: () => SI
    });
    var AI = eI(26),
      XI = eI(2089),
      aI = eI(2299);
    const KI = new Map,
      SI = (II, LI) => (KI.has(II) && console.warn(`Gameplay blocker "${II}" registered twice; the newer one replaces it.`), KI.set(II, LI), () => {
        KI.get(II) === LI && KI.delete(II)
      }),
      fI = () => (0, aI.i)(document.activeElement),
      GI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [LI, eI] of KI)
          if (!II.includes(LI) && eI()) return LI;
        return null
      },
      uI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === AI.e.get("gameState") && (!(0, XI.x)() && (!fI() && null === GI(II)))
      }
  },
  12013: (II, LI, eI) => {
    eI.d(LI, {
      $: () => nI,
      C: () => pI,
      D: () => lI,
      E: () => zI,
      F: () => BI,
      I: () => JI,
      J: () => GI,
      K: () => TI,
      O: () => HI,
      S: () => XI,
      T: () => AI,
      X: () => CI,
      Y: () => WI,
      b: () => DI,
      cb: () => dI,
      f: () => FI,
      h: () => uI,
      l: () => fI,
      n: () => SI,
      o: () => mI,
      r: () => hI,
      s: () => wI,
      w: () => aI,
      z: () => yI
    });
    const AI = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      XI = AI.length,
      aI = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(XI).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: II
        }
      },
      KI = Object.fromEntries(AI.map(((II, LI) => [II, LI]))),
      SI = II => KI[II],
      fI = function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const AI = Math.hypot(II.x, II.y);
        if (AI <= LI) return {
          x: 0,
          y: 0
        };
        const XI = Math.min(1, (AI - LI) / Math.max(1e-4, eI - LI));
        return {
          x: II.x / AI * XI,
          y: II.y / AI * XI
        }
      },
      GI = ["exponential", "linear", "boost"],
      uI = (II, LI) => {
        const eI = Math.hypot(II.x, II.y);
        if (0 === eI) return {
          x: 0,
          y: 0
        };
        const AI = ((II, LI) => {
          const eI = Math.max(0, Math.min(1, II));
          return "linear" === LI ? eI : eI * eI
        })(eI, LI);
        return {
          x: II.x / eI * AI,
          y: II.y / eI * AI
        }
      },
      yI = .5,
      TI = .3,
      HI = .2,
      vI = SI("LT"),
      cI = SI("RT"),
      JI = II => II === vI || II === cI,
      BI = (II, LI) => {
        const eI = SI(LI);
        return JI(eI) ? II[eI] > .35 : II[eI] >= yI
      },
      hI = (II, LI) => II.map(((II, eI) => JI(eI) ? LI[eI] ? II > .35 : II >= .55 : II >= yI)),
      pI = ["Up", "Down", "Left", "Right"],
      zI = II => pI.includes(II),
      dI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(II.x, II.y) < LI ? null : Math.abs(II.x) > Math.abs(II.y) ? II.x > 0 ? "Right" : "Left" : II.y > 0 ? "Down" : "Up"
      },
      CI = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      wI = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      mI = ["default", "slow", "off"],
      UI = 800,
      sI = 250,
      WI = (II, LI) => "off" === LI ? null : "slow" === LI ? {
        initialDelayMs: Math.max(II.initialDelayMs, UI),
        intervalMs: Math.max(II.intervalMs, sI)
      } : II;
    class FI {
      constructor(II) {
        this.readTiming = II, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(II, LI) {
        return II ? this.held ? !!(this.timing && LI >= this.nextFireMs) && (this.nextFireMs = LI + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = LI + (null !== (eI = null === (AI = this.timing) || void 0 === AI ? void 0 : AI.initialDelayMs) && void 0 !== eI ? eI : 0), !0) : (this.held = !1, !1);
        var eI, AI
      }
      reset() {
        this.held = !1
      }
    }
    const lI = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      nI = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class DI {
      constructor(II) {
        this.timer = II, this.direction = null
      }
      update(II, LI) {
        return II !== this.direction && (this.timer.reset(), this.direction = II), this.timer.update(null !== II, LI) ? II : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12561: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      h: () => aI
    });
    let AI = -1 / 0;
    const XI = () => {
        AI = performance.now()
      },
      aI = II => performance.now() - AI < II
  },
  12521: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(12063),
      XI = eI(12013);
    const aI = II => (0, XI.Y)(II, (0, AI.h)().buttonRepeat),
      KI = II => new XI.f((() => aI(II)))
  },
  12083: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      d: () => aI,
      h: () => SI
    });
    var AI = eI(29),
      XI = eI(12063);
    const aI = (II, LI) => "OpenShop" === II ? "shop" === LI : "OpenLobbyLeaderboard" !== II || "leaderboard" === LI;
    let KI = !1;
    const SI = II => {
        II !== KI && (KI = II, AI.i.zy(XI.e, (0, XI.h)()))
      },
      fI = () => ((II, LI) => "shop" === II && LI ? "shop" : "leaderboard")((0, XI.h)().leaderboardButton, KI)
  },
  12077: (II, LI, eI) => {
    eI.d(LI, {
      B: () => fI,
      C: () => SI,
      Cb: () => mI,
      E: () => dI,
      I: () => TI,
      L: () => HI,
      N: () => yI,
      R: () => zI,
      V: () => GI,
      Z: () => BI,
      bb: () => sI,
      cb: () => pI,
      d: () => MI,
      e: () => ZI,
      eb: () => cI,
      h: () => WI,
      ib: () => JI,
      j: () => KI,
      k: () => UI,
      mb: () => vI,
      n: () => wI,
      pb: () => hI,
      qb: () => nI,
      r: () => DI,
      sb: () => aI,
      ub: () => CI,
      v: () => OI,
      y: () => uI,
      yb: () => NI
    });
    var AI = eI(12054),
      XI = eI(12013);
    const aI = {
        min: 25,
        max: 500,
        step: 5
      },
      KI = {
        min: 25,
        max: 100,
        step: 5
      },
      SI = {
        min: 0,
        max: .4,
        step: .01
      },
      fI = {
        min: 25,
        max: 300,
        step: 5
      },
      GI = {
        min: .5,
        max: 6,
        step: .1
      },
      uI = (II, LI) => {
        if (!Number.isFinite(II)) return LI.min;
        const eI = LI.min + Math.round((II - LI.min) / LI.step) * LI.step,
          AI = Math.min(LI.max, Math.max(LI.min, eI));
        return Math.round(1e3 * AI) / 1e3
      },
      yI = II => `${Math.round(II)}%`,
      TI = II => yI(100 * II),
      HI = II => `${II.toFixed(1)}\xd7`,
      vI = [{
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
      cI = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      JI = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      BI = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      hI = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      pI = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      zI = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      dI = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      CI = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      wI = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      mI = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      UI = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      sI = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      WI = {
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
      FI = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      lI = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      nI = AI.h.map((II => {
        let {
          group: LI,
          actions: eI
        } = II;
        const AI = eI.map((II => ({
          kind: "action",
          action: II
        })));
        return {
          titleKey: FI[LI],
          rows: "gameplay" === LI ? [...lI, ...AI] : AI
        }
      })),
      DI = XI.T.filter((II => "Home" !== II)),
      OI = 1e4;
    class MI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = II, this.openButton = LI, this.accepts = eI, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(II, LI) {
        var eI;
        this.updateIgnored(II, LI);
        const AI = LI - (null !== (eI = this.startMs) && void 0 !== eI ? eI : LI) >= 250;
        for (const XI of DI)
          if (XI !== this.cancelButton && AI && !this.ignoredUntilMs.has(XI) && II.wasPressed(XI) && this.accepts(XI)) return {
            kind: "bind",
            button: XI
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (II.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = LI
        }
        return null === this.cancelDownAtMs ? null : II.isHeld(this.cancelButton) && LI - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : II.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(II) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (II - this.cancelDownAtMs) / 700)
      }
      updateIgnored(II, LI) {
        if (null === this.startMs) {
          this.startMs = LI;
          for (const LI of DI) II.isDown(LI) && this.ignoredUntilMs.set(LI, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, LI + 250)
        }
        for (const [eI, AI] of this.ignoredUntilMs) {
          const XI = II.isDown(eI);
          AI === 1 / 0 ? XI || eI !== this.openButton ? XI || this.ignoredUntilMs.delete(eI) : this.ignoredUntilMs.set(eI, LI + 250) : LI >= AI ? this.ignoredUntilMs.delete(eI) : XI && this.ignoredUntilMs.set(eI, 1 / 0)
        }
      }
    }
    const NI = 6e3;
    class ZI {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(II, LI) {
        let {
          pressed: eI,
          held: AI
        } = II;
        if (eI) {
          const II = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== II && LI - II < 1500 ? [...this.pressesAtMs, LI] : [LI], this.pressesAtMs.length >= 3) return 1
        }
        return AI ? (this.downAtMs ??= LI, Math.min(1, (LI - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12596: (II, LI, eI) => {
    eI.d(LI, {
      d: () => HI,
      h: () => TI,
      k: () => XI.k,
      n: () => XI.l,
      p: () => XI.o,
      r: () => XI.p
    });
    var AI = eI(3084),
      XI = eI(1543);
    const aI = II => {
        const LI = [];
        let eI = II;
        for (; eI && eI !== document.body;) {
          const II = getComputedStyle(eI).zIndex;
          "auto" !== II && LI.push(Number(II) || 0), eI = eI.parentElement
        }
        return LI.reverse()
      },
      KI = (II, LI) => {
        const eI = ((II, LI) => {
          const eI = Math.max(II.length, LI.length);
          for (let aI = 0; aI < eI; aI++) {
            var AI, XI;
            const eI = (null !== (AI = II[aI]) && void 0 !== AI ? AI : 0) - (null !== (XI = LI[aI]) && void 0 !== XI ? XI : 0);
            if (0 !== eI) return eI
          }
          return 0
        })(aI(II), aI(LI));
        if (0 !== eI) return eI > 0;
        if (II.contains(LI)) return !1;
        if (LI.contains(II)) return !0;
        const AI = II.compareDocumentPosition(LI);
        return !!(AI & Node.DOCUMENT_POSITION_PRECEDING) || !(AI & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      SI = (II, LI) => {
        var eI;
        return null !== (eI = KI(II.root, LI.root)) && void 0 !== eI ? eI : II.order > LI.order
      },
      fI = (II, LI) => LI.some((LI => !LI.contains(II) && !II.contains(LI) && !0 === KI(LI, II)));
    let GI = null,
      uI = null,
      yI = -1;
    const TI = () => {
        var II;
        const LI = null === (II = document.timeline) || void 0 === II ? void 0 : II.currentTime,
          eI = "number" === typeof LI ? LI : null;
        if (null !== eI && eI === uI && yI === (0, XI.b)()) return GI;
        let aI = null;
        const KI = [],
          TI = [...document.querySelectorAll("[data-pad-covers]")].filter(AI.j);
        for (const GI of (0, XI.e)()) {
          const II = GI.getRoot(),
            LI = !!II && (0, AI.j)(II) && !fI(II, TI);
          if (GI.shown && !LI && KI.push(GI), GI.shown = LI, !II || !LI) continue;
          const eI = {
            layer: GI,
            root: II,
            order: GI.order
          };
          aI && !SI(eI, aI) || (aI = eI)
        }
        GI = aI, uI = eI, yI = (0, XI.b)();
        for (const AI of KI)(0, XI.g)(AI);
        return GI
      },
      HI = () => {
        const II = TI();
        return !(null === II || void 0 === II || !II.layer.close) && (II.layer.close(), uI = null, !0)
      }
  },
  12583: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI,
      f: () => XI
    });
    let AI = null;
    const XI = function(II) {
        const LI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AI = LI, () => {
          AI === LI && (AI = null)
        }
      },
      aI = () => {
        var II;
        return null !== (II = AI) && void 0 !== II && II.canCycle() ? AI.cycle : null
      }
  },
  12607: (II, LI, eI) => {
    eI.d(LI, {
      d: () => aI,
      f: () => XI
    });
    var AI = eI(29);
    const XI = "localBlockBroken";

    function aI() {
      return {
        onPlayerChangeBlock(II, LI, eI, aI, KI, SI) {
          "Air" === SI && AI.i.zy(XI)
        }
      }
    }
  },
  12587: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(1500);

    function XI(II, LI) {
      var eI, XI;
      try {
        const eI = (0, AI.c)();
        if ("function" === typeof eI) {
          const AI = new eI(II, LI);
          if (AI.type === II) return AI
        }
      } catch {}
      const aI = document.createEvent("Event");
      return aI.initEvent(II, null !== (eI = null === LI || void 0 === LI ? void 0 : LI.bubbles) && void 0 !== eI && eI, null !== (XI = null === LI || void 0 === LI ? void 0 : LI.cancelable) && void 0 !== XI && XI), aI
    }
  },
  12113: (II, LI, eI) => {
    var AI = {
      "./nintendo/A.svg": 12120,
      "./nintendo/B.svg": 12125,
      "./nintendo/Down.svg": 12128,
      "./nintendo/Home.svg": 12131,
      "./nintendo/LB.svg": 12133,
      "./nintendo/LS.svg": 12140,
      "./nintendo/LT.svg": 12147,
      "./nintendo/Left.svg": 12155,
      "./nintendo/LeftStick.svg": 12160,
      "./nintendo/Menu.svg": 12167,
      "./nintendo/RB.svg": 12175,
      "./nintendo/RS.svg": 12179,
      "./nintendo/RT.svg": 12184,
      "./nintendo/Right.svg": 12188,
      "./nintendo/RightStick.svg": 12194,
      "./nintendo/Up.svg": 12202,
      "./nintendo/View.svg": 12205,
      "./nintendo/X.svg": 12210,
      "./nintendo/Y.svg": 12218,
      "./playstation/A.svg": 12223,
      "./playstation/B.svg": 12225,
      "./playstation/Down.svg": 12234,
      "./playstation/Home.svg": 12237,
      "./playstation/LB.svg": 12240,
      "./playstation/LS.svg": 12248,
      "./playstation/LT.svg": 12256,
      "./playstation/Left.svg": 12263,
      "./playstation/LeftStick.svg": 12269,
      "./playstation/Menu.svg": 12276,
      "./playstation/RB.svg": 12280,
      "./playstation/RS.svg": 12282,
      "./playstation/RT.svg": 12284,
      "./playstation/Right.svg": 12291,
      "./playstation/RightStick.svg": 12293,
      "./playstation/Up.svg": 12301,
      "./playstation/View.svg": 12307,
      "./playstation/X.svg": 12316,
      "./playstation/Y.svg": 12318,
      "./steamdeck/A.svg": 12324,
      "./steamdeck/B.svg": 12333,
      "./steamdeck/Down.svg": 12335,
      "./steamdeck/Home.svg": 12344,
      "./steamdeck/LB.svg": 12347,
      "./steamdeck/LS.svg": 12354,
      "./steamdeck/LT.svg": 12363,
      "./steamdeck/Left.svg": 12368,
      "./steamdeck/LeftStick.svg": 12371,
      "./steamdeck/Menu.svg": 12376,
      "./steamdeck/RB.svg": 12382,
      "./steamdeck/RS.svg": 12384,
      "./steamdeck/RT.svg": 12386,
      "./steamdeck/Right.svg": 12392,
      "./steamdeck/RightStick.svg": 12396,
      "./steamdeck/Up.svg": 12399,
      "./steamdeck/View.svg": 12408,
      "./steamdeck/X.svg": 12415,
      "./steamdeck/Y.svg": 12418,
      "./xbox/A.svg": 12425,
      "./xbox/B.svg": 12431,
      "./xbox/Down.svg": 12437,
      "./xbox/Home.svg": 12441,
      "./xbox/LB.svg": 12446,
      "./xbox/LS.svg": 12452,
      "./xbox/LT.svg": 12454,
      "./xbox/Left.svg": 12459,
      "./xbox/LeftStick.svg": 12464,
      "./xbox/Menu.svg": 12469,
      "./xbox/RB.svg": 12478,
      "./xbox/RS.svg": 12483,
      "./xbox/RT.svg": 12488,
      "./xbox/Right.svg": 12493,
      "./xbox/RightStick.svg": 12498,
      "./xbox/Up.svg": 12504,
      "./xbox/View.svg": 12507,
      "./xbox/X.svg": 12509,
      "./xbox/Y.svg": 12513
    };

    function XI(II) {
      var LI = aI(II);
      return eI(LI)
    }

    function aI(II) {
      if (!eI.o(AI, II)) {
        var LI = new Error("Cannot find module '" + II + "'");
        throw LI.code = "MODULE_NOT_FOUND", LI
      }
      return AI[II]
    }
    XI.keys = function() {
      return Object.keys(AI)
    }, XI.resolve = aI, II.exports = XI, XI.id = 12113
  },
  12120: (II, LI, eI) => {
    II.exports = eI.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12125: (II, LI, eI) => {
    II.exports = eI.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12128: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12131: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12133: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12140: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12147: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12155: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12160: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12167: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12175: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12179: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12184: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12188: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12194: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12202: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12205: (II, LI, eI) => {
    II.exports = eI.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12210: (II, LI, eI) => {
    II.exports = eI.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12218: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12223: (II, LI, eI) => {
    II.exports = eI.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12225: (II, LI, eI) => {
    II.exports = eI.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12234: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12237: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12240: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12248: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12256: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12263: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12269: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12276: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12280: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12282: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12284: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12291: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12293: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12301: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12307: (II, LI, eI) => {
    II.exports = eI.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12316: (II, LI, eI) => {
    II.exports = eI.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12318: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12324: (II, LI, eI) => {
    II.exports = eI.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12333: (II, LI, eI) => {
    II.exports = eI.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12335: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12344: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12347: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12354: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12363: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12368: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12371: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12376: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12382: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12384: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12386: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12392: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12396: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12399: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12408: (II, LI, eI) => {
    II.exports = eI.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12415: (II, LI, eI) => {
    II.exports = eI.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12418: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12425: (II, LI, eI) => {
    II.exports = eI.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12431: (II, LI, eI) => {
    II.exports = eI.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12437: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12441: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12446: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12452: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12454: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12459: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12464: (II, LI, eI) => {
    II.exports = eI.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12469: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12478: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12483: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12488: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12493: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12498: (II, LI, eI) => {
    II.exports = eI.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12504: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12507: (II, LI, eI) => {
    II.exports = eI.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12509: (II, LI, eI) => {
    II.exports = eI.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12513: (II, LI, eI) => {
    II.exports = eI.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);