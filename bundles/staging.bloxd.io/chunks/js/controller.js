export const id = 37;
export const ids = [37];
export const modules = {
  12761: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      h: () => UF,
      i: () => ZF,
      m: () => uF
    });
    var EF = yF(2669);

    function VF() {
      var FF, LF;
      return null !== (FF = null === (LF = EF.c.get("_spectatorHud")) || void 0 === LF ? void 0 : LF.watchingId) && void 0 !== FF ? FF : null
    }

    function UF() {
      return null !== VF()
    }

    function ZF(FF) {
      return function() {
        UF() || FF(...arguments)
      }
    }

    function pF(FF, LF) {
      if (null === FF || void 0 === FF) return !1;
      const yF = VF();
      return null === yF ? LF(FF) : `${FF}` === `${yF}`
    }

    function uF(FF) {
      let LF = VF();
      return EF.c.subscribe("_spectatorHud", (() => {
        const yF = VF();
        yF !== LF && (LF = yF, FF(yF))
      }))
    }
  },
  12226: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      c: () => VF,
      f: () => UF,
      j: () => AF,
      n: () => rF,
      p: () => HF,
      q: () => pF,
      s: () => EF,
      u: () => CF,
      y: () => JF
    });
    const EF = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      VF = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: EF
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      UF = {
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
      ZF = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      pF = FF => {
        var LF;
        return null !== (LF = ZF.find((LF => LF.includes(FF)))) && void 0 !== LF ? LF : [FF]
      },
      uF = Object.fromEntries(VF.flatMap((FF => {
        let {
          group: LF,
          actions: yF
        } = FF;
        return yF.map((FF => [FF, LF]))
      }))),
      HF = FF => uF[FF],
      NF = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      rF = FF => {
        var LF;
        return [HF(FF), ...null !== (LF = NF[FF]) && void 0 !== LF ? LF : []]
      },
      AF = new Set(["menu", "inventory", "keyboard"]),
      CF = {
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
      JF = new Set(["forward", "backward", "left", "right"])
  },
  12222: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => QF,
      E: () => fF,
      H: () => NF,
      K: () => gF,
      N: () => kF,
      c: () => vF,
      d: () => wF,
      e: () => AF,
      g: () => CF,
      k: () => nF,
      n: () => XF,
      q: () => tF,
      t: () => MF,
      x: () => PF,
      z: () => qF
    });
    var EF = yF(12226),
      VF = yF(12233),
      UF = yF(12195),
      ZF = yF(12253);
    const pF = FF => {
        var LF, yF;
        return null !== (LF = null === (yF = EF.b.find((LF => {
          let [yF] = LF;
          return yF === FF
        }))) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : FF
      },
      uF = (FF, LF) => {
        var yF;
        const VF = pF(LF);
        return null !== (yF = FF[VF]) && void 0 !== yF ? yF : EF.f[VF]
      },
      HF = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((FF => {
        let [LF, yF] = FF;
        return [
          [LF, yF],
          [yF, LF]
        ]
      }))),
      NF = (FF, LF) => null !== FF && void 0 !== FF ? FF : "nintendo" === LF,
      rF = FF => NF((0, VF.h)().swapConfirmBack, (0, VF.j)()) && HF.get(FF) || FF,
      AF = FF => uF((0, VF.h)().bindings, rF(FF)),
      CF = FF => EF.f[pF(rF(FF))],
      JF = Object.keys(EF.f),
      GF = FF => "gameplay" === (0, EF.p)(FF) ? ["gameplay"] : (0, EF.n)(FF),
      eF = (FF, LF) => {
        const yF = GF(LF);
        return GF(FF).some((FF => yF.includes(FF)))
      },
      bF = (FF, LF, yF) => {
        const VF = uF(FF, LF),
          ZF = new Set((0, EF.q)(LF)),
          HF = [...ZF];
        for (let EF = HF.pop(); EF; EF = HF.pop())
          for (const LF of JF) {
            const UF = uF(FF, LF);
            ZF.has(LF) || UF !== yF && UF !== VF || !eF(EF, LF) || (ZF.add(LF), HF.push(LF))
          }
        const NF = {
          ...FF
        };
        for (const rF of ZF) {
          const LF = uF(FF, rF) === VF ? yF : VF,
            ZF = (0, EF.n)(rF).some((FF => EF.j.has(FF)));
          if ((0, UF.H)(LF) && ZF) return null;
          NF[pF(rF)] = LF
        }
        for (const UF of Object.keys(NF)) NF[UF] === EF.f[UF] && delete NF[UF];
        return NF
      },
      vF = (FF, LF) => null !== bF((0, VF.h)().bindings, rF(FF), LF),
      QF = (FF, LF) => {
        if (AF(FF) === LF) return !0;
        const yF = bF((0, VF.h)().bindings, rF(FF), LF);
        return !!yF && ((0, VF.n)({
          bindings: yF
        }), !0)
      },
      MF = (FF, LF) => {
        const yF = (0, EF.q)(LF);
        return JF.filter((LF => pF(LF) === LF && !yF.includes(LF) && uF(FF, rF(LF)) !== AF(LF)))
      },
      wF = ["southpaw", "triggersSwapped"],
      aF = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      RF = FF => Object.keys(aF[FF]),
      qF = (FF, LF) => "southpaw" === FF ? LF.swapSticks : RF(FF).every((yF => uF(LF.bindings, yF) === aF[FF][yF])),
      gF = (FF, LF) => {
        const yF = (0, VF.h)();
        let UF = yF.bindings;
        for (const VF of RF(FF)) {
          const yF = LF ? aF[FF][VF] : EF.f[VF];
          if (UF = bF(UF, VF, yF), !UF) return !1
        }
        return (0, VF.n)({
          swapSticks: "southpaw" === FF ? LF : yF.swapSticks,
          bindings: UF
        }), !0
      },
      fF = () => {
        (0, VF.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      tF = () => (0, VF.h)().swapSticks ? "RightStick" : "LeftStick",
      XF = () => (0, VF.h)().swapSticks ? "LeftStick" : "RightStick",
      kF = FF => (0, VF.h)().swapSticks && (0, UF.H)(FF),
      PF = FF => kF(FF) ? tF() : XF(),
      nF = FF => {
        if (EF.y.has(FF)) return tF();
        const LF = EF.u[FF];
        return LF && ("leaderboard" !== LF || (0, ZF.e)(FF, (0, ZF.b)())) ? AF(LF) : null
      }
  },
  12185: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ControllerCategory: () => bp,
      ControllerGlyph: () => QV,
      ControllerRoot: () => GZ,
      PadLobbyShortcuts: () => IZ,
      PadSneakChip: () => aZ,
      PadTooltip: () => qZ,
      attachPressToContinue: () => BZ,
      getBoundButton: () => NF.e,
      getControllerSettings: () => AF.h,
      getGlyphForNoaAction: () => NF.k,
      getInventoryCursorState: () => Qp,
      getMenuShortcutButton: () => xy,
      getPadGlyphIconName: () => QZ,
      getPadGlyphIconUrl: () => MZ,
      getPadRepeatTiming: () => GF.f,
      handOverPadFocus: () => wp,
      hasActivePad: () => vp,
      isPadSteppingSlots: () => Mp
    });
    const EF = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var VF = yF(1469),
      UF = yF(1867),
      ZF = yF(12192),
      pF = yF(87),
      uF = yF(15),
      HF = yF(22),
      NF = yF(12222),
      rF = yF(12256),
      AF = yF(12233),
      CF = yF(12265),
      JF = yF(12195),
      GF = yF(12690),
      eF = yF(12698),
      bF = yF(2269);
    const vF = (FF, LF, yF) => Math.max(LF, Math.min(yF, FF)),
      QF = FF => Math.min(FF.width, FF.height) / 720,
      MF = FF => Math.max(.15, FF);
    class wF {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(FF, LF) {
        const yF = Math.hypot(FF.x, FF.y) >= (FF => Math.max(.3, FF))(LF);
        return this.locked ? (this.locked = yF, !1) : yF
      }
    }
    const aF = (FF, LF) => {
        const yF = vF(LF.dtMs, 0, 100),
          EF = yF / 1e3,
          VF = QF(LF.viewport) * (LF.cursorSpeedPercent / 100),
          UF = (0, JF.l)(LF.stick, MF(LF.moveDeadzone)),
          ZF = Math.hypot(UF.x, UF.y),
          pF = ((FF, LF, yF) => {
            if (LF < .3) return 0;
            const EF = yF / 350;
            return LF >= .85 ? Math.min(1, FF + EF) : Math.max(0, FF - EF)
          })(FF.speedRamp, ZF, yF);
        let uF = FF.x,
          HF = FF.y;
        if (ZF > 0) {
          const FF = .45 + .55 * pF,
            yF = LF.context.overInteractive ? .45 : 1,
            NF = 1400 * (FF => {
              const LF = vF(FF, 0, 1);
              return .3 * LF + .7 * LF * LF
            })(ZF) * VF * FF * yF;
          uF += UF.x / ZF * NF * EF, HF += UF.y / ZF * NF * EF
        }
        const NF = Math.hypot(LF.dpad.x, LF.dpad.y);
        if (NF > 0) {
          const FF = 500 * VF;
          uF += LF.dpad.x / NF * FF * EF, HF += LF.dpad.y / NF * FF * EF
        }
        const rF = LF.context.magnetTarget;
        if (rF && ZF < .3 && 0 === NF) {
          const FF = ((FF, LF, yF, EF, VF) => {
            const UF = LF.x - FF.x,
              ZF = LF.y - FF.y,
              pF = Math.hypot(UF, ZF);
            if (0 === pF) return {
              x: 0,
              y: 0
            };
            const uF = Math.min(pF, VF * (1 - EF / .3));
            let HF = UF / pF * uF,
              NF = ZF / pF * uF;
            if (EF > 0) {
              const FF = yF.x / EF,
                LF = yF.y / EF,
                VF = HF * FF + NF * LF;
              VF < 0 && (HF -= VF * FF, NF -= VF * LF)
            }
            return {
              x: HF,
              y: NF
            }
          })({
            x: uF,
            y: HF
          }, rF, UF, ZF, 120 * QF(LF.viewport) * EF);
          uF += FF.x, HF += FF.y
        }
        return {
          x: vF(uF, 0, Math.max(0, LF.viewport.width - 1)),
          y: vF(HF, 0, Math.max(0, LF.viewport.height - 1)),
          speedRamp: pF
        }
      },
      RF = FF => {
        const LF = (0, JF.l)(FF, .2);
        return 0 !== LF.x || 0 !== LF.y
      },
      qF = (FF, LF) => {
        const yF = (0, JF.l)(FF, .2),
          EF = Math.hypot(yF.x, yF.y);
        if (0 === EF) return {
          x: 0,
          y: 0
        };
        const VF = EF * EF * 1600,
          UF = vF(LF, 0, 100) / 1e3;
        return {
          x: yF.x / EF * VF * UF,
          y: yF.y / EF * VF * UF
        }
      },
      gF = (FF, LF) => "y" === LF ? FF.scrollHeight > FF.clientHeight + 1 : FF.scrollWidth > FF.clientWidth + 1,
      fF = (FF, LF) => {
        if (!gF(FF, LF)) return !1;
        const yF = getComputedStyle(FF),
          EF = "y" === LF ? yF.overflowY : yF.overflowX;
        return "auto" === EF || "scroll" === EF
      },
      tF = (FF, LF, yF) => {
        for (let UF = FF instanceof HTMLElement ? FF : null !== (EF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== EF ? EF : null; UF; UF = UF.parentElement) {
          var EF;
          if (fF(UF, LF)) return UF;
          if (UF === yF) return null
        }
        if (yF) return null;
        const VF = document.scrollingElement;
        return VF instanceof HTMLElement && gF(VF, LF) ? VF : null
      },
      XF = new WeakMap,
      kF = (FF, LF) => {
        const yF = performance.now(),
          EF = XF.get(FF);
        if (EF && EF.axis === LF && yF - EF.atMs < 500 && (!EF.container || EF.container.isConnected)) return EF.container;
        const VF = PF(FF, LF);
        return XF.set(FF, {
          axis: LF,
          atMs: yF,
          container: VF
        }), VF
      },
      PF = (FF, LF) => {
        let yF = fF(FF, LF) ? FF : null,
          EF = yF ? yF.clientWidth * yF.clientHeight : 0;
        for (const VF of FF.querySelectorAll("*")) {
          const FF = VF.clientWidth * VF.clientHeight;
          FF > EF && fF(VF, LF) && (yF = VF, EF = FF)
        }
        return yF
      },
      nF = (FF, LF, yF) => "y" === LF ? yF < 0 ? FF.scrollTop > 0 : FF.scrollTop + FF.clientHeight < FF.scrollHeight - 1 : yF < 0 ? FF.scrollLeft > 0 : FF.scrollLeft + FF.clientWidth < FF.scrollWidth - 1,
      IF = (FF, LF, yF) => {
        "y" === LF ? FF.scrollBy({
          top: yF,
          behavior: "instant"
        }) : FF.scrollBy({
          left: yF,
          behavior: "instant"
        })
      },
      DF = FF => {
        if (!FF || FF === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const LF = FF.getBoundingClientRect(),
          yF = Math.max(0, LF.left),
          EF = Math.max(0, LF.top);
        return new DOMRect(yF, EF, Math.min(window.innerWidth, LF.right) - yF, Math.min(window.innerHeight, LF.bottom) - EF)
      },
      WF = (FF, LF) => FF.left < LF.right && LF.left < FF.right && FF.top < LF.bottom && LF.top < FF.bottom;
    var KF = yF(70),
      cF = yF(1302),
      mF = yF.n(cF),
      hF = yF(1343);
    let zF = 0,
      BF = !1;
    class oF {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(FF) {
        this.element = FF, this.shownKey = "", this.gap = null
      }
      show(FF) {
        const LF = this.element;
        if (!LF) return;
        const yF = FF ? this.keepOnScreen(LF, FF) : null,
          EF = yF ? `${yF.left},${yF.top},${yF.width},${yF.height}` : "";
        if (EF === this.shownKey) return;
        const VF = "" === this.shownKey;
        this.shownKey = EF, LF.classList.toggle("Visible", null !== yF), yF && (LF.classList.toggle("Snap", VF), LF.style.width = `${yF.width}px`, LF.style.height = `${yF.height}px`, LF.style.transform = `translate(${yF.left}px, ${yF.top}px)`, VF && (LF.offsetWidth, LF.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(FF, LF) {
        var yF;
        const EF = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!BF){BF=!0;const FF=document.createElement("div");FF.setAttribute("aria-hidden","true"),FF.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(FF),new ResizeObserver((()=>{zF++})).observe(FF)}return String(zF)})()}`;
        (null === (yF = this.gap) || void 0 === yF ? void 0 : yF.key) !== EF && (this.gap = {
          px: parseFloat(getComputedStyle(FF).paddingLeft) || 0,
          key: EF
        });
        const VF = this.gap.px + 2,
          UF = Math.max(LF.left, VF),
          ZF = Math.max(LF.top, VF),
          pF = Math.min(LF.left + LF.width, window.innerWidth - VF),
          uF = Math.min(LF.top + LF.height, window.innerHeight - VF);
        return pF <= UF || uF <= ZF ? LF : {
          left: UF,
          top: ZF,
          width: pF - UF,
          height: uF - ZF
        }
      }
    }
    const sF = FF => {
      let {
        placer: LF,
        className: yF
      } = FF;
      const EF = (0, KF.useCallback)((FF => {
        LF.setElement(FF)
      }), [LF]);
      return (0, hF.jsx)("div", {
        ref: EF,
        className: mF()("PadReticle", yF),
        "aria-hidden": !0
      })
    };
    var SF = yF(12701);
    const lF = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const OF = new class {
      constructor() {
        this.state = lF, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(FF) {
        if (LF = this.state, yF = FF, (LF.visible || yF.visible) && (LF.visible !== yF.visible || LF.x !== yF.x || LF.y !== yF.y || LF.pressed !== yF.pressed)) {
          var LF, yF;
          this.state = FF;
          for (const LF of this.listeners) LF(FF)
        }
      }
      hide() {
        this.set(lF)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    };
    var jF = yF(12712);
    const YF = (FF, LF) => {
        let {
          kind: yF,
          holding: EF,
          hasPress: VF,
          hasBack: UF,
          slotHasItem: ZF
        } = LF;
        switch (FF) {
          case "primary":
            return "slot" === yF ? "slotPrimary" : "recipe" === yF || "button" === yF ? VF ? "pressPrimary" : "click" : "textField" === yF ? "openKeyboard" : null;
          case "secondary":
            return "slot" === yF ? "slotSecondary" : "button" !== yF && "recipe" !== yF || !VF ? null : "pressSecondary";
          case "quickMove":
            return "slot" === yF && ZF ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === yF && ZF && !EF ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return EF ? "cancel" : UF ? "pressBack" : "close"
        }
      },
      xF = FF => {
        const LF = [];
        if (FF.hotbarPicking) return LF.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), LF.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), LF;
        if (FF.holding) "slot" === FF.kind ? (LF.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), LF.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === FF.kind && LF.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), LF.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), LF.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), FF.openButtonCloses && LF.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var yF;
          "slot" === FF.kind && FF.slotHasItem ? (LF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), LF.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), LF.push({
            actions: ["inventoryQuickMove"],
            labelKey: FF.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), LF.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), LF.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== FF.kind && "recipe" !== FF.kind || !FF.pressHints ? "button" === FF.kind || "recipe" === FF.kind ? LF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === FF.kind && LF.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (FF.pressHints.primary && LF.push({
            actions: ["inventoryPrimary"],
            labelKey: FF.pressHints.primary
          }), FF.pressHints.secondary && LF.push({
            actions: ["inventorySecondary"],
            labelKey: FF.pressHints.secondary
          }));
          const EF = null === (yF = FF.pressHints) || void 0 === yF ? void 0 : yF.back;
          EF && LF.push({
            actions: ["inventoryClose"],
            labelKey: EF
          });
          const VF = [];
          FF.openButtonCloses && VF.push("inventory"), EF || VF.push("inventoryClose"), VF.length > 0 && LF.push({
            actions: VF,
            labelKey: "inventoryClose"
          })
        }
        return LF.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), FF.hasCategories ? LF.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : FF.hasList && LF.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), LF
      };
    var TF = yF(12717),
      iF = yF(3175);
    class dF {
      constructor(FF) {
        this.probes = FF, this.byContainer = new Map, this.byParent = new Map
      }
      find(FF, LF) {
        const yF = tF(FF, "y", LF);
        if (!yF) return null;
        let EF = this.byContainer.get(yF);
        return EF || (this.probes.push({
          element: yF,
          rect: EL(yF.getBoundingClientRect())
        }), EF = {
          container: yF,
          box: DF(yF),
          group: yL(yF)
        }, this.byContainer.set(yF, EF)), EF
      }
      findForParent(FF, LF) {
        let yF = this.byParent.get(FF);
        return void 0 === yF && (yF = this.find(FF, LF), this.byParent.set(FF, yF)), yF
      }
    }
    const FL = new WeakMap;
    let LL = 0;
    const yL = FF => {
        let LF = FL.get(FF);
        return LF || (LF = "el:" + LL++, FL.set(FF, LF)), LF
      },
      EL = FF => ({
        left: FF.left,
        top: FF.top,
        width: FF.width,
        height: FF.height
      }),
      VL = FF => FF.width > 0 && FF.height > 0,
      UL = (FF, LF) => VL(FF) && FF.left + FF.width > 0 && FF.top + FF.height > 0 && FF.left < LF.width && FF.top < LF.height,
      ZL = (FF, LF, yF) => {
        const EF = FF.top + FF.height / 2;
        return UL(FF, LF) && (!yF || EF >= yF.top && EF <= yF.bottom)
      },
      pL = FF => ({
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2
      }),
      uL = (FF, LF, yF) => FF < 0 ? yF >= 0 ? 0 : LF - 1 : ((FF + yF) % LF + LF) % LF,
      HL = FF => "Left" === FF || "Right" === FF,
      NL = (FF, LF, yF) => {
        const EF = HL(yF),
          VF = EF ? FF.top : FF.left,
          UF = EF ? FF.height : FF.width,
          ZF = EF ? LF.top : LF.left,
          pF = EF ? LF.height : LF.width,
          uF = Math.max(0, Math.max(ZF - (VF + UF), VF - (ZF + pF)));
        return UF > 1.5 * pF ? {
          gap: uF,
          offset: Math.max(0, ZF - VF) + .1 * Math.max(0, VF - ZF)
        } : {
          gap: uF,
          offset: Math.abs(ZF + pF / 2 - (VF + UF / 2))
        }
      },
      rL = (FF, LF, yF) => {
        const EF = ((FF, LF, yF) => {
          const EF = pL(FF),
            VF = pL(LF),
            UF = HL(yF) ? Math.min(FF.width, LF.width) / 4 : Math.min(FF.height, LF.height) / 4;
          switch (yF) {
            case "Right":
              return VF.x - EF.x >= UF ? Math.max(0, LF.left - (FF.left + FF.width)) : null;
            case "Left":
              return EF.x - VF.x >= UF ? Math.max(0, FF.left - (LF.left + LF.width)) : null;
            case "Down":
              return VF.y - EF.y >= UF ? Math.max(0, LF.top - (FF.top + FF.height)) : null;
            case "Up":
              return EF.y - VF.y >= UF ? Math.max(0, FF.top - (LF.top + LF.height)) : null
          }
        })(FF, LF, yF);
        if (null === EF) return null;
        const VF = NL(FF, LF, yF);
        return EF + 3 * VF.gap + .5 * VF.offset
      },
      AL = (FF, LF) => LF.visible || null !== LF.scrollGroup && LF.scrollGroup === FF.scrollGroup,
      CL = (FF, LF, yF, EF) => {
        let VF = null,
          UF = 1 / 0;
        for (const ZF of LF) {
          if (ZF.key === FF.key || !AL(FF, ZF) || !EF(ZF)) continue;
          const LF = rL(FF.rect, ZF.rect, yF);
          null !== LF && LF < UF && (VF = ZF, UF = LF)
        }
        return VF
      },
      JL = (FF, LF, yF) => {
        const EF = CL(FF, LF, yF, (() => !0));
        if (!EF || HL(yF) || null === FF.scrollGroup || EF.scrollGroup === FF.scrollGroup) return EF;
        const VF = CL(FF, LF, yF, (LF => 0 === NL(FF.rect, LF.rect, yF).gap));
        return null !== VF && void 0 !== VF ? VF : EF
      },
      GL = (FF, LF, yF) => {
        let EF = null,
          VF = 1 / 0;
        for (const UF of LF) {
          if (!UF.visible || yF && !yF(UF)) continue;
          const LF = pL(UF.rect),
            ZF = Math.hypot(LF.x - FF.x, LF.y - FF.y);
          ZF < VF && (EF = UF, VF = ZF)
        }
        return EF
      },
      eL = FF => {
        const {
          rect: LF,
          clip: yF
        } = FF;
        if (!yF) return LF;
        const EF = Math.max(LF.left, yF.left),
          VF = Math.max(LF.top, yF.top);
        return {
          left: EF,
          top: VF,
          width: Math.min(LF.left + LF.width, yF.left + yF.width) - EF,
          height: Math.min(LF.top + LF.height, yF.top + yF.height) - VF
        }
      },
      bL = (FF, LF) => LF.x >= FF.left && LF.x < FF.left + FF.width && LF.y >= FF.top && LF.y < FF.top + FF.height,
      vL = (FF, LF) => {
        let yF = null,
          EF = 1 / 0;
        for (const VF of LF) {
          const LF = eL(VF);
          (VF.visible || VF.clip) && bL(LF, FF) && (LF.width * LF.height < EF && (yF = VF, EF = LF.width * LF.height))
        }
        return yF
      },
      QL = FF => {
        let LF = null;
        for (const yF of FF) {
          if (!yF.visible) continue;
          if (!LF) {
            LF = yF;
            continue
          }
          const FF = Math.min(LF.rect.height, yF.rect.height) / 2,
            EF = yF.rect.top - LF.rect.top;
          (EF < -FF || Math.abs(EF) <= FF && yF.rect.left < LF.rect.left) && (LF = yF)
        }
        return LF
      },
      ML = (FF, LF, yF, EF, VF) => {
        const UF = VF % LF,
          ZF = Math.floor(VF / LF);
        return {
          left: FF.left + UF * yF,
          top: FF.top + ZF * EF,
          width: FF.width,
          height: FF.height
        }
      },
      wL = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      aL = ".LazyLoadedItemWrapper",
      RL = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      qL = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      gL = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      fL = FF => FF.hasAttribute("data-inven-idx") ? "slot" : FF.hasAttribute("data-recipe-key") ? "recipe" : FF.hasAttribute("data-craft-ingredient") || (0, iF.o)(FF) ? "info" : (0, SF.H)(FF) ? "textField" : "button",
      tL = (FF, LF) => "slot" === LF ? Number(FF.getAttribute("data-inven-idx")) : null,
      XL = FF => FF.matches(aL) ? FF.querySelector(RL) : FF,
      kL = FF => {
        var LF, yF;
        return {
          element: FF,
          recipe: null !== (LF = FF && (null === (yF = XL(FF)) || void 0 === yF ? void 0 : yF.getAttribute("data-recipe-key"))) && void 0 !== LF ? LF : null
        }
      },
      PL = FF => {
        const LF = XL(FF);
        if (!LF) return {
          kind: "pending",
          idx: null
        };
        const yF = fL(LF);
        return {
          kind: yF,
          idx: tL(LF, yF)
        }
      },
      nL = FF => {
        const LF = [];
        for (const [yF, EF] of qL) {
          FF.matches(EF) && LF.push([yF, FF]);
          for (const VF of FF.querySelectorAll(EF)) LF.push([yF, VF])
        }
        return LF
      },
      IL = (FF, LF) => {
        for (const [yF, EF] of FF)
          if (EF.contains(LF)) return yF;
        return "other"
      },
      DL = (FF, LF, yF, EF, VF, UF, ZF, pF) => {
        var uF;
        const HF = FF.children,
          NF = EL(HF[0].getBoundingClientRect()),
          rF = [{
            element: HF[0],
            rect: NF
          }];
        if (UF.push(rF[0]), 0 === NF.width || 0 === NF.height) return;
        let AF = 1;
        for (; AF < HF.length && Math.abs(HF[AF].getBoundingClientRect().top - NF.top) < 1;) AF++;
        const CF = FF => {
            const LF = {
              element: HF[FF],
              rect: EL(HF[FF].getBoundingClientRect())
            };
            return UF.push(LF), rF.push(LF), LF.rect
          },
          JF = AF > 1 ? CF(1).left - NF.left : NF.width,
          GF = HF.length > AF ? CF(AF).top - NF.top : NF.height,
          eF = ZF.find(FF, LF);
        let bF = null;
        if (eF) {
          var vF;
          const {
            container: FF,
            box: LF
          } = eF;
          bF = null !== (vF = pF.get(FF)) && void 0 !== vF ? vF : null, bF || (bF = {
            top: FF.scrollTop,
            left: FF.scrollLeft,
            box: LF,
            viewport: EF,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, pF.set(FF, bF)), bF.probes.push(...rF)
        }
        const QF = VF.length;
        for (let RF = 0; RF < HF.length; RF++) {
          var MF, wF, aF;
          const FF = HF[RF],
            LF = ML(NF, AF, JF, GF, RF),
            UF = FF.firstElementChild ? FF.querySelector(RL) : null,
            ZF = UF ? fL(UF) : "pending";
          VF.push({
            key: yL(FF),
            rect: LF,
            panel: yF,
            scrollGroup: null !== (MF = null === eF || void 0 === eF ? void 0 : eF.group) && void 0 !== MF ? MF : null,
            visible: ZL(LF, EF, null === eF || void 0 === eF ? void 0 : eF.box),
            clip: null !== (wF = null === eF || void 0 === eF ? void 0 : eF.box) && void 0 !== wF ? wF : null,
            element: FF,
            kind: ZF,
            idx: UF ? tL(UF, ZF) : null,
            scrollContainer: null !== (aF = null === eF || void 0 === eF ? void 0 : eF.container) && void 0 !== aF ? aF : null
          })
        }
        null === (uF = bF) || void 0 === uF || uF.targets.push(...VF.slice(QF))
      },
      WL = FF => FF instanceof Element && null !== FF.closest(aL),
      KL = FF => null !== FF.scrollContainer && WL(FF.element);
    class cL {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(FF, LF, yF, EF) {
        this.latched = {
          source: FF,
          focusKey: LF,
          sinceMs: yF,
          hold: {
            id: ++this.presses,
            holdMs: EF
          }
        }
      }
      update(FF, LF, yF) {
        const EF = this.latched;
        return EF ? FF && LF === EF.focusKey ? yF - EF.sinceMs < EF.hold.holdMs ? null : (this.latched = null, EF.source) : (this.latched = null, null) : null
      }
      getHold() {
        var FF, LF;
        return null !== (FF = null === (LF = this.latched) || void 0 === LF ? void 0 : LF.hold) && void 0 !== FF ? FF : null
      }
      reset() {
        this.latched = null
      }
    }
    var mL = yF(12721);
    const hL = {
        kind: "none"
      },
      zL = FF => ({
        x: FF.clientX,
        y: FF.clientY
      }),
      BL = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class oL {
      constructor() {
        this.hovered = hL, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(FF, LF, yF, EF, VF) {
        const UF = null !== LF ? {
            kind: "slot",
            idx: LF
          } : yF ? {
            kind: "element",
            element: yF
          } : hL,
          ZF = `${VF}|${Math.round(EF.clientX)},${Math.round(EF.clientY)}`,
          pF = (uF = this.hovered, HF = UF, "slot" === uF.kind && "slot" === HF.kind ? uF.idx === HF.idx : "element" === uF.kind && "element" === HF.kind ? uF.element === HF.element : uF.kind === HF.kind);
        var uF, HF;
        if (pF && ZF === this.signature) return;
        const NF = !pF || VF !== this.holding || "" === this.signature;
        this.signature = ZF, this.holding = VF, this.lastPoint = EF;
        const rF = this.hovered;
        if (this.hovered = UF, "slot" === UF.kind) return this.leaveElement(rF, null, EF), void(NF ? FF.hover(UF.idx, EF) : FF.moveTo(EF));
        if (pF) return void("element" === UF.kind ? (0, SF.s)(UF.element, UF.element, zL(EF)) : FF.hover(null, EF));
        FF.hover(null, EF);
        const AF = "element" === UF.kind ? UF.element : null;
        "element" === rF.kind ? (0, SF.s)(rF.element, AF, zL(EF)) : AF && (0, SF.s)(null, AF, zL(EF))
      }
      invalidate() {
        this.signature = ""
      }
      clear(FF) {
        const LF = this.hovered;
        this.hovered = hL, this.signature = "", "none" !== LF.kind && (this.leaveElement(LF, null, this.lastPoint), FF && "slot" === LF.kind && FF.hover(null, this.lastPoint))
      }
      leaveElement(FF, LF, yF) {
        "element" === FF.kind && (0, SF.s)(FF.element, LF, zL(yF))
      }
    }
    class sL {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(FF, LF) {
        RF(FF) && (this.lastTiltedMs = LF)
      }
      allowsClick(FF) {
        return FF - this.lastTiltedMs > 150
      }
    }
    class SL {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(FF) {
        return 0 !== (0, JF.l)(FF, .2).y
      }
      step(FF, LF, yF) {
        FF !== this.container && (this.container = FF, this.remainder = 0);
        const EF = qF(LF, yF).y;
        if (0 === EF) return this.remainder = 0, !1;
        const VF = this.remainder + EF,
          UF = Math.trunc(VF);
        if (this.remainder = VF - UF, 0 === UF) return !1;
        const ZF = FF.scrollTop;
        return FF.scrollTop = ZF + UF, FF.scrollTop !== ZF
      }
      current() {
        var FF;
        return null !== (FF = this.container) && void 0 !== FF && FF.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var lL = yF(12728);
    const OL = "[data-pad-inventory-default]",
      jL = ".HotBarGameItemsContainer .InvenItem.Selected",
      YL = {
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
      xL = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      TL = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      iL = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      dL = [...TL, ...iL],
      Fy = () => {
        return FF = (0, NF.e)("inventory"), !dL.map(NF.e).includes(FF) && !(0, JF.H)(FF);
        var FF
      },
      Ly = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      yy = (FF, LF) => {
        const yF = !(null === LF || void 0 === LF || !LF.isHolding());
        return function(FF, LF) {
          const yF = FF.find((FF => FF.visible && LF(FF)));
          if (yF) return yF;
          for (var EF = arguments.length, VF = new Array(EF > 2 ? EF - 2 : 0), UF = 2; UF < EF; UF++) VF[UF - 2] = arguments[UF];
          for (const ZF of VF) {
            const LF = QL(FF.filter(ZF));
            if (LF) return LF
          }
          return QL(FF)
        }(FF, (FF => {
          const {
            element: LF
          } = FF;
          return LF.matches(OL) || null !== LF.querySelector(OL) || LF.matches(jL)
        }), (FF => "slot" === FF.kind ? yF || null !== FF.idx && !(null === LF || void 0 === LF || !LF.hasItemAt(FF.idx)) : "recipe" === FF.kind || "pending" === FF.kind), (FF => "slot" === FF.kind || "button" === FF.kind))
      };
    class Ey {
      constructor() {
        this.set = null, this.observer = new MutationObserver((FF => {
          FF.some((FF => !WL(FF.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = FF => {
          this.scrolled(FF.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const FF = [],
              LF = [];
            let yF = !1;
            const EF = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              VF = new Map,
              UF = new dF(LF);
            for (const rF of document.querySelectorAll(wL)) {
              const NF = nL(rF);
              yF ||= null !== rF.querySelector(".CreativeCategoryTab");
              for (const yF of rF.querySelectorAll(`${aL}:first-child`)) {
                const ZF = yF.parentElement;
                DL(ZF, rF, IL(NF, ZF), EF, FF, LF, UF, VF)
              }
              for (const yF of rF.querySelectorAll(RL)) {
                var ZF, pF, uF, HF;
                if (yF.closest(aL) || yF.closest("[data-pad-ignore]")) continue;
                const AF = null === (ZF = yF.parentElement) || void 0 === ZF ? void 0 : ZF.closest(RL);
                if (AF && rF.contains(AF)) continue;
                const CF = fL(yF),
                  JF = tL(yF, CF);
                if (-1 === JF) continue;
                const GF = EL(yF.getBoundingClientRect());
                LF.push({
                  element: yF,
                  rect: GF
                });
                const eF = UF.findForParent(yF.parentElement, rF),
                  bF = eF && !VF.has(eF.container) ? eF : null;
                (bF ? VL(GF) : UL(GF, EF)) && FF.push({
                  key: yL(yF),
                  rect: GF,
                  panel: IL(NF, yF),
                  scrollGroup: null !== (pF = null === bF || void 0 === bF ? void 0 : bF.group) && void 0 !== pF ? pF : null,
                  visible: ZL(GF, EF, null === bF || void 0 === bF ? void 0 : bF.box),
                  clip: null !== (uF = null === bF || void 0 === bF ? void 0 : bF.box) && void 0 !== uF ? uF : null,
                  element: yF,
                  kind: CF,
                  idx: JF,
                  scrollContainer: null !== (HF = null === bF || void 0 === bF ? void 0 : bF.container) && void 0 !== HF ? HF : null
                })
              }
            }
            for (const [rF, AF] of VF) AF.holdsOthers = LF.some((FF => FF.element !== rF && rF.contains(FF.element) && !FF.element.closest(aL)));
            const NF = new Map;
            for (const rF of FF) NF.set(rF.element, rF);
            return {
              targets: FF,
              byElement: NF,
              hasCategories: yF,
              probes: LF,
              scrollers: VF
            }
          })(), this.observer.disconnect();
          for (const FF of document.querySelectorAll(wL)) this.observer.observe(FF, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(FF) {
        !this.set || FF instanceof Element && ((FF, LF) => {
          const yF = FF.scrollers.get(LF);
          if (!yF || yF.holdsOthers || LF.scrollLeft !== yF.left) return !1;
          const EF = LF.scrollTop - yF.top;
          if (0 === EF) return !0;
          yF.top = LF.scrollTop;
          for (const VF of yF.probes) VF.rect.top -= EF;
          for (const VF of yF.targets) VF.rect.top -= EF, VF.visible = ZL(VF.rect, yF.viewport, yF.box);
          return !0
        })(this.set, FF) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((FF => {
          return LF = FF.rect, yF = FF.element.getBoundingClientRect(), !(LF.left === yF.left && LF.top === yF.top && LF.width === yF.width && LF.height === yF.height);
          var LF, yF
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Vy = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(JF.D.map((FF => [FF, (0, GF.c)(JF.G)]))), this.stickRepeat = new JF.d((0, GF.c)(JF.cb)), this.pageUpTimer = (0, GF.c)(JF.Y), this.pageDownTimer = (0, GF.c)(JF.Y), this.stickGate = new wF, this.pointer = null, this.activePress = null, this.dropLatch = new cL, this.scroller = new SL, this.scrollStickClick = new sL, this.hover = new oL, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new oF, this.targets = new Ey, this.hasCategories = !1, this.wasShowing = !1, this.state = mL.d, this.isActive = () => (0, TF.i)(), this.isShowing = () => "inventory" === rF.d.getActiveConsumerName() && (0, CF.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, TF.g)()), (0, TF.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var FF;
            this.reopenSlotIdx = null !== (FF = this.focused ? PL(this.focused).idx : null) && void 0 !== FF ? FF : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, TF.u)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = FF => {
            (0, pF.unstable_batchedUpdates)((() => {
              this.frame(FF)
            }))
          }, this.shouldBlockRealPointer = FF => FF.isTrusted && !(0, bF.t)(FF) && this.isShowing(), this.noteRealPointer = FF => {
            FF instanceof MouseEvent && FF.isTrusted && !(0, bF.t)(FF) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = FF.clientX, this.lastRealPointer.y = FF.clientY)
          }, this.wakePressActs = FF => {
            var LF;
            return FF === (0, NF.e)("inventoryClose") ? !(null !== (LF = (0, TF.g)()) && void 0 !== LF && LF.isHolding()) : !(FF !== (0, NF.e)("inventory") || !Fy()) || ((0, JF.H)(FF) ? this.isNavButton(FF) : iL.some((LF => (0, NF.e)(LF) === FF)))
          }
        }
        frame(FF) {
          var LF, yF, EF, VF, UF;
          const ZF = (0, TF.g)();
          if (!(0, CF.j)()) return void(this.wasShowing && (this.endInteraction(ZF), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), FF.wokeDevice && this.focusWakePointer(!(null === ZF || void 0 === ZF || !ZF.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, AF.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const pF = performance.now();
          this.handleNavigation(FF, pF), this.handlePanels(FF), this.handlePaging(FF, pF), this.handleScroll(FF), this.handleButtons(FF, pF, ZF), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const uF = this.ensureFocus(),
            HF = this.focusContext(ZF);
          this.ring.show(uF);
          const rF = "slot" === HF.kind ? HF.idx : null,
            JF = null !== (LF = null === (yF = HF.actionElement) || void 0 === yF ? void 0 : yF.querySelector(".DoCraftItem")) && void 0 !== LF ? LF : HF.actionElement;
          this.pointer ? (this.hover.sync(ZF, rF, JF, ((FF, LF) => {
            const yF = LF ? BL() : 0;
            return {
              clientX: FF.x - yF,
              clientY: FF.y - yF
            }
          })(this.pointer, HF.holding), HF.holding), OF.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: FF.isHeld((0, NF.e)("inventoryPrimary"))
          })) : uF && this.focused && this.hover.sync(ZF, rF, JF, ((FF, LF) => {
            if (!LF) return {
              clientX: FF.left + FF.width - 10,
              clientY: FF.top + FF.height / 2 - 10
            };
            const yF = BL();
            return {
              clientX: FF.left + FF.width / 2 - yF,
              clientY: FF.top + FF.height / 2 - yF
            }
          })(uF, HF.holding), HF.holding), this.publishState({
            showing: !0,
            kind: HF.kind,
            holding: HF.holding,
            slotHasItem: HF.slotHasItem,
            pressHints: null !== (EF = null === (VF = HF.press) || void 0 === VF ? void 0 : VF.hints) && void 0 !== EF ? EF : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && KL(this.focusTarget),
            openButtonCloses: Fy(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === HF.kind && !(null === (UF = HF.actionElement) || void 0 === UF || !UF.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(FF) {
          var LF;
          const yF = (0, CF.b)();
          if (!yF) return;
          this.targets.revalidate();
          const EF = this.getTargets().targets;
          this.setFocus(null !== (LF = vL(yF, EF)) && void 0 !== LF ? LF : FF ? GL(yF, EF, (FF => {
            let {
              rect: LF
            } = FF;
            const EF = Math.max(LF.left - yF.x, 0, yF.x - (LF.left + LF.width)),
              VF = Math.max(LF.top - yF.y, 0, yF.y - (LF.top + LF.height));
            return Math.hypot(EF, VF) <= Math.min(LF.width, LF.height) / 2
          })) : null, !1), "cursor" === (0, AF.h)().inventoryNavigation && (this.pointer = {
            x: yF.x,
            y: yF.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const FF = this.lastRealPointer;
          if (!FF || "keyboardMouse" !== uF.b.get("activeInputDevice")) return;
          const LF = document.elementFromPoint(FF.x, FF.y);
          LF && (0, SF.s)(null, LF, FF)
        }
        endInteraction(FF) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const LF of this.dpadTimers.values()) LF.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(FF), this.ring.hide(), this.releasePointer(), this.publishState(mL.d)
        }
        getTargets() {
          const FF = this.targets.get();
          return this.hasCategories = FF.hasCategories, FF
        }
        currentTarget() {
          var FF;
          return this.focused && null !== (FF = this.getTargets().byElement.get(this.focused)) && void 0 !== FF ? FF : null
        }
        readFocusRect() {
          const FF = this.focused;
          if (null === FF || void 0 === FF || !FF.isConnected || !FF.closest(wL)) return null;
          const LF = FF.getBoundingClientRect();
          return LF.width > 0 && LF.height > 0 ? {
            left: LF.left,
            top: LF.top,
            width: LF.width,
            height: LF.height
          } : null
        }
        ensureFocus() {
          const FF = this.readFocusRect();
          if (FF || this.pointer) return FF;
          const {
            targets: LF,
            byElement: yF
          } = this.getTargets();
          let EF = null,
            VF = !1;
          if (this.lastRect) EF = GL(pL(this.lastRect), LF);
          else {
            var UF, ZF;
            const FF = ((FF, LF) => {
                const yF = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return yF ? yy(FF.filter((FF => yF.contains(FF.element))), LF) : null
              })(LF, (0, TF.g)()),
              pF = LF.find((FF => null !== FF.idx && FF.idx === this.reopenSlotIdx)),
              uF = document.querySelector(jL);
            VF = null !== FF || void 0 !== pF, EF = null !== (UF = null !== (ZF = null !== FF && void 0 !== FF ? FF : pF) && void 0 !== ZF ? ZF : uF && yF.get(uF)) && void 0 !== UF ? UF : QL(LF)
          }
          return this.setFocus(EF, VF), this.lastRect
        }
        setFocus(FF) {
          let LF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          FF && (this.focused = FF.element, this.focusTarget = FF, this.panelMemory.set(FF.panel, FF.element), LF && FF.scrollContainer && ((FF, LF) => {
            const yF = FF.getBoundingClientRect(),
              EF = DF(LF),
              VF = LF.scrollTop;
            return yF.top < EF.top ? LF.scrollTop -= EF.top - yF.top : yF.bottom > EF.bottom && (LF.scrollTop += yF.bottom - EF.bottom), LF.scrollTop !== VF
          })(FF.element, FF.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, AF.h)().inventoryNavigation) {
              if (this.lastRect) {
                const FF = pL(this.lastRect);
                this.pointer = {
                  x: FF.x,
                  y: FF.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const FF = this.lastRect ? pL(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: FF.x,
            y: FF.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, OF.hide()
        }
        hoverAtPointer() {
          var FF;
          const LF = vL(this.pointer, this.getTargets().targets);
          this.focusTarget = LF, (null === LF || void 0 === LF ? void 0 : LF.element) !== this.focused && (this.focused = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.element) && void 0 !== FF ? FF : null, LF && (this.panelMemory.set(LF.panel, LF.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(FF, LF) {
          const yF = this.focusTarget,
            EF = yF && (0, AF.h)().cursorMagnetism ? pL(eL(yF)) : null;
          this.pointer = aF(this.pointer, {
            stick: FF.leftStick,
            moveDeadzone: (0, AF.h)().moveDeadzone,
            dpad: LF,
            dtMs: FF.dtMs,
            cursorSpeedPercent: (0, AF.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: EF
            }
          })
        }
        move(FF) {
          this.targets.revalidate();
          const LF = this.currentTarget();
          LF && this.setFocus(JL(LF, this.getTargets().targets, FF))
        }
        step(FF) {
          const LF = this.pointer;
          if (LF && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((FF, LF, yF) => {
            var EF;
            const VF = {
              key: "",
              rect: {
                left: FF.x,
                top: FF.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (EF = JL(VF, LF, yF)) && void 0 !== EF ? EF : GL(FF, LF)
          })(LF, this.getTargets().targets, FF));
          this.move(FF)
        }
        isNavButton(FF) {
          return !TL.some((LF => (0, NF.e)(LF) === FF)) && !(FF === (0, NF.e)("inventory") && Fy())
        }
        handleNavigation(FF, LF) {
          const yF = (0, AF.h)().inventoryNavigation,
            EF = {
              x: 0,
              y: 0
            };
          let VF = null;
          for (const uF of JF.D) {
            const UF = this.isNavButton(uF) && FF.isHeld(uF);
            UF && (EF.x += YL[uF].x, EF.y += YL[uF].y), this.dpadTimers.get(uF).update(UF, LF) && "cursor" !== yF && (VF ??= uF)
          }
          const UF = this.stickGate.update(FF.leftStick, (0, AF.h)().moveDeadzone);
          if (VF && (this.step(VF), this.stickGate.lock()), "slot" !== yF) {
            const LF = ((FF, LF, yF, EF) => "hybrid" !== FF ? "cursor" === FF : !EF && (LF || yF))(yF, null !== this.pointer, UF, null !== VF);
            return LF && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(FF, "cursor" === yF ? EF : {
              x: 0,
              y: 0
            }))
          }
          const ZF = (0, JF.l)(FF.leftStick, (0, AF.h)().moveDeadzone),
            pF = this.stickRepeat.update(UF ? (0, JF.fb)(ZF) : null, LF);
          pF && this.move(pF)
        }
        applyCategoryPlace() {
          const FF = this.placeAfterCategory;
          if (!FF) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const LF = GL(pL(FF.rect), this.getTargets().targets, (LF => LF.scrollGroup === FF.scrollGroup));
          this.setFocus(LF, !1)
        }
        applyFocusRequest() {
          const FF = (0, TF.u)();
          FF && (this.targets.invalidate(), this.setFocus((0, TF.c)(this.getTargets().targets, FF)))
        }
        handlePanels(FF) {
          var LF, yF, EF;
          const VF = FF.wasPressed((0, NF.e)("inventoryPanelPrevious")),
            UF = FF.wasPressed((0, NF.e)("inventoryPanelNext"));
          if (!VF && !UF) return;
          const {
            targets: ZF
          } = this.getTargets(), pF = (uF = ((FF, LF) => {
            const yF = [];
            for (const VF of FF) VF.visible && !yF.includes(VF.panel) && yF.push(VF.panel);
            const EF = FF => {
              const EF = LF.indexOf(FF);
              return -1 === EF ? LF.length + yF.indexOf(FF) : EF
            };
            return yF.sort(((FF, LF) => EF(FF) - EF(LF)))
          })(ZF, gL), HF = null !== (LF = null === (yF = this.focusTarget) || void 0 === yF ? void 0 : yF.panel) && void 0 !== LF ? LF : null, rF = UF ? 1 : -1, 0 === uF.length ? null : uF[uL(null === HF ? -1 : uF.indexOf(HF), uF.length, rF)]);
          var uF, HF, rF;
          if (null === pF) return;
          const AF = this.panelMemory.get(pF),
            CF = ZF.filter((FF => FF.panel === pF)),
            JF = null !== (EF = CF.find((FF => FF.element === AF && FF.visible))) && void 0 !== EF ? EF : yy(CF, (0, TF.g)());
          this.setFocus(JF)
        }
        handlePaging(FF, LF) {
          const yF = (0, NF.e)("menuPageUp"),
            EF = (0, NF.e)("menuPageDown"),
            VF = this.pageUpTimer.update(FF.isHeld(yF), LF),
            UF = this.pageDownTimer.update(FF.isHeld(EF), LF);
          if (!VF && !UF) return;
          const ZF = UF ? 1 : -1;
          if (!FF.wasPressed(UF ? EF : yF) && this.hasCategories) return;
          if ((FF => {
              const LF = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === LF.length) return !1;
              const yF = LF.findIndex((FF => FF.classList.contains("Selected"))),
                EF = LF[uL(yF, LF.length, FF)];
              return (0, SF.o)(EF, (0, SF.y)(EF)), !0
            })(ZF)) {
            var pF, uF;
            this.targets.invalidate();
            const FF = null !== (pF = null === (uF = this.focusTarget) || void 0 === uF ? void 0 : uF.scrollGroup) && void 0 !== pF ? pF : null,
              LF = this.readFocusRect();
            return void(this.placeAfterCategory = null !== FF && LF && !this.pointer ? {
              rect: LF,
              scrollGroup: FF
            } : null)
          }
          const {
            targets: HF
          } = this.getTargets(), rF = this.currentTarget(), AF = rF && KL(rF) ? rF : HF.find((FF => KL(FF) && FF.visible));
          if (!AF) return;
          const CF = ((FF, LF, yF, EF) => {
            if (null === FF.scrollGroup) return null;
            const VF = pL(FF.rect),
              UF = VF.x,
              ZF = VF.y + ("Down" === yF ? EF : -EF);
            let pF = null,
              uF = 1 / 0;
            for (const HF of LF) {
              if (HF.scrollGroup !== FF.scrollGroup || HF.key === FF.key) continue;
              const LF = pL(HF.rect);
              if ("Down" === yF ? LF.y <= VF.y : LF.y >= VF.y) continue;
              const EF = Math.hypot(LF.x - UF, LF.y - ZF);
              EF < uF && (pF = HF, uF = EF)
            }
            return pF
          })(AF, HF, ZF > 0 ? "Down" : "Up", AF.scrollContainer.clientHeight);
          this.setFocus(null !== CF && void 0 !== CF ? CF : AF)
        }
        handleScroll(FF) {
          var LF, yF, EF, VF, UF, ZF;
          if (!this.scroller.isScrolling(FF.rightStick)) return void this.scroller.reset();
          const {
            targets: pF
          } = this.getTargets(), uF = this.pointer, HF = !uF && this.focusTarget && KL(this.focusTarget) ? this.focusTarget.scrollContainer : null, NF = uF && (null === (LF = pF.find((FF => FF.clip && bL(FF.clip, uF)))) || void 0 === LF ? void 0 : LF.scrollContainer), rF = null !== (yF = null !== (EF = null !== (VF = this.scroller.current()) && void 0 !== VF ? VF : NF) && void 0 !== EF ? EF : HF) && void 0 !== yF ? yF : null === (UF = pF.find(KL)) || void 0 === UF ? void 0 : UF.scrollContainer;
          if (!rF || !this.scroller.step(rF, FF.rightStick, FF.dtMs)) return;
          this.targets.scrolled(rF);
          const AF = uF || (null === (ZF = this.focusTarget) || void 0 === ZF ? void 0 : ZF.scrollContainer) !== rF ? null : this.readFocusRect();
          if (!AF) return;
          const CF = DF(rF),
            JF = pL(AF);
          if (JF.y < CF.top || JF.y > CF.bottom) {
            const FF = this.focusTarget.scrollGroup,
              LF = GL(JF, this.getTargets().targets, (LF => LF.scrollGroup === FF));
            this.setFocus(LF, !1)
          }
        }
        focusContext(FF) {
          const {
            kind: LF,
            idx: yF
          } = this.focused ? PL(this.focused) : {
            kind: null,
            idx: null
          }, EF = this.focused ? XL(this.focused) : null, VF = EF ? (0, lL.c)(EF) : null;
          return {
            kind: LF,
            idx: yF,
            actionElement: EF,
            press: VF,
            hasPress: null !== VF,
            hasBack: !(null === VF || void 0 === VF || !VF.back),
            holding: FF.isHolding(),
            slotHasItem: null !== yF && FF.hasItemAt(yF)
          }
        }
        handleButtons(FF, LF, yF) {
          var EF, VF;
          if (!this.activePress || FF.isHeld(this.activePress.button) && (EF = this.activePress.target, VF = this.focused, null !== EF.recipe ? kL(VF).recipe === EF.recipe : VF === EF.element) || this.releasePress(), this.scrollStickClick.update(FF.rightStick, LF), !this.handleHotbarPick(FF, yF)) {
            for (const [EF, VF] of xL) {
              const UF = (0, NF.e)(VF);
              if (!FF.wasPressed(UF) || "openButton" === EF && !Fy()) continue;
              if ("RS" === UF && !this.scrollStickClick.allowsClick(LF)) continue;
              const ZF = this.focusContext(yF),
                pF = YF(EF, ZF);
              pF && this.runIntent(pF, ZF, UF, yF)
            }
            this.handleDrop(FF, LF, yF)
          }
        }
        handleHotbarPick(FF, LF) {
          const yF = this.hotbarPick;
          if (!yF) return !1;
          const EF = FF.wasPressed((0, NF.e)("inventoryPrimary")) || FF.wasPressed((0, NF.e)("inventoryHotbarSwap"));
          if (!EF && !FF.wasPressed((0, NF.e)("inventoryClose")) && !LF.isHolding()) return !(FF.wasPressed((0, NF.e)("inventory")) && Fy());
          const VF = this.focusTarget;
          EF && "hotbar" === (null === VF || void 0 === VF ? void 0 : VF.panel) && null !== VF.idx && VF.idx !== yF.idx && (LF.swapWithHotbar(VF.idx, yF.idx), this.afterAction()), this.hotbarPick = null;
          const UF = yF.element.isConnected ? this.getTargets().byElement.get(yF.element) : void 0;
          return UF && this.setFocus(UF), !0
        }
        startHotbarPick(FF) {
          var LF;
          const {
            targets: yF,
            byElement: EF
          } = this.getTargets(), VF = document.querySelector(jL), UF = null !== (LF = VF && EF.get(VF)) && void 0 !== LF ? LF : yF.find((FF => "hotbar" === FF.panel));
          UF && this.focused && (this.hotbarPick = {
            idx: FF,
            element: this.focused
          }, this.setFocus(UF))
        }
        focusKey() {
          return this.focused ? yL(this.focused) : null
        }
        handleDrop(FF, LF, yF) {
          const EF = (0, NF.e)("inventoryDrop");
          if (FF.wasPressed(EF)) {
            const FF = (VF = this.focusContext(yF)).holding ? {
              kind: "held"
            } : "slot" === VF.kind && VF.slotHasItem && null !== VF.idx ? {
              kind: "slot",
              idx: VF.idx
            } : null;
            return void(FF && (this.dropFrom(FF, !1, yF), this.dropLatch.press(FF, this.focusKey(), LF, eF.c[(0, AF.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var VF;
          const UF = this.dropLatch.update(FF.isHeld(EF), this.focusKey(), LF);
          UF && ((FF, LF, yF) => "held" === FF.kind ? LF : !LF && yF(FF.idx))(UF, yF.isHolding(), yF.hasItemAt) && (this.dropFrom(UF, !0, yF), this.afterAction())
        }
        dropFrom(FF, LF, yF) {
          "held" === FF.kind ? yF.dropHeld(LF, this.slotPoint()) : yF.dropSlot(FF.idx, LF)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (FF => {
            const LF = pL(FF);
            return {
              clientX: LF.x,
              clientY: LF.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(FF, LF, yF, EF) {
          const VF = LF.idx,
            UF = LF.actionElement;
          switch (UF && Ly.has(FF) && (0, bF.A)(UF), FF) {
            case "slotPrimary":
              EF.primary(VF, this.slotPoint());
              break;
            case "slotSecondary":
              EF.secondary(VF, this.slotPoint());
              break;
            case "slotQuickMove":
              EF.quickMove(VF, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(VF);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(LF.press, "pressPrimary" === FF ? "primary" : "secondary", yF);
              break;
            case "click":
              (0, SF.o)(UF, (0, SF.y)(UF));
              break;
            case "openKeyboard":
              (0, SF.H)(UF) && (0, SF.G)(UF);
              break;
            case "pressBack":
              LF.press.back();
              break;
            case "cancel":
              EF.cancel();
              break;
            case "close":
              return this.releasePress(), void EF.close()
          }
          this.afterAction()
        }
        startPress(FF, LF, yF) {
          this.releasePress(), FF.press(LF) && (this.activePress = {
            handlers: FF,
            button: yF,
            target: kL(this.focused)
          })
        }
        releasePress() {
          var FF, LF, yF;
          null === (FF = this.activePress) || void 0 === FF || null === (LF = (yF = FF.handlers).release) || void 0 === LF || LF.call(yF), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(FF) {
          ((FF, LF) => {
            var yF, EF, VF, UF, ZF, pF;
            return FF.showing === LF.showing && FF.kind === LF.kind && FF.holding === LF.holding && FF.slotHasItem === LF.slotHasItem && (null === (yF = FF.pressHints) || void 0 === yF ? void 0 : yF.primary) === (null === (EF = LF.pressHints) || void 0 === EF ? void 0 : EF.primary) && (null === (VF = FF.pressHints) || void 0 === VF ? void 0 : VF.secondary) === (null === (UF = LF.pressHints) || void 0 === UF ? void 0 : UF.secondary) && (null === (ZF = FF.pressHints) || void 0 === ZF ? void 0 : ZF.back) === (null === (pF = LF.pressHints) || void 0 === pF ? void 0 : pF.back) && FF.hasCategories === LF.hasCategories && FF.hasList === LF.hasList && FF.openButtonCloses === LF.openButtonCloses && FF.steppingSlots === LF.steppingSlots && FF.hotbarPicking === LF.hotbarPicking && FF.quickMoveToHotbar === LF.quickMoveToHotbar && FF.dropStackHold === LF.dropStackHold
          })(FF, this.state) || (this.state = FF, HF.j.Hr(mL.e, FF))
        }
      },
      Uy = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Zy = yF(12735),
      py = yF(430),
      uy = yF(2172),
      Hy = yF(1309),
      Ny = yF(1325),
      ry = yF(2669),
      Ay = yF(4293),
      Cy = yF(4263),
      Jy = yF(12226);
    const Gy = "[data-pad-secondary]",
      ey = FF => FF instanceof HTMLElement && (0, iF.m)(FF) && !(0, iF.o)(FF),
      by = FF => {
        const LF = FF.querySelector(Gy);
        if (LF && ey(LF)) return LF;
        for (const VF of null !== (yF = null === (EF = FF.parentElement) || void 0 === EF ? void 0 : EF.children) && void 0 !== yF ? yF : []) {
          var yF, EF;
          if (VF !== FF && VF.matches(Gy) && ey(VF)) return VF
        }
        return null
      },
      vy = (FF, LF, yF, EF) => Math.max(0, Math.max(FF, yF) - Math.min(LF, EF)),
      Qy = (FF, LF, yF, EF) => Math.max(0, Math.min(LF, EF) - Math.max(FF, yF)),
      My = (FF, LF, yF) => {
        const EF = (FF.left + FF.right) / 2,
          VF = (FF.top + FF.bottom) / 2,
          UF = (LF.left + LF.right) / 2,
          ZF = (LF.top + LF.bottom) / 2;
        if ("Left" === yF || "Right" === yF) {
          const pF = "Right" === yF ? 1 : -1;
          return {
            forwardGap: "Right" === yF ? LF.left - FF.right : FF.left - LF.right,
            centreForward: (UF - EF) * pF,
            sidewaysGap: vy(FF.top, FF.bottom, LF.top, LF.bottom),
            sidewaysOverlap: Qy(FF.top, FF.bottom, LF.top, LF.bottom),
            centreSideways: Math.abs(ZF - VF),
            startSideways: Math.abs(LF.top - FF.top),
            fromSidewaysSize: FF.bottom - FF.top,
            toSidewaysSize: LF.bottom - LF.top,
            toLength: LF.right - LF.left
          }
        }
        const pF = "Down" === yF ? 1 : -1;
        return {
          forwardGap: "Down" === yF ? LF.top - FF.bottom : FF.top - LF.bottom,
          centreForward: (ZF - VF) * pF,
          sidewaysGap: vy(FF.left, FF.right, LF.left, LF.right),
          sidewaysOverlap: Qy(FF.left, FF.right, LF.left, LF.right),
          centreSideways: Math.abs(UF - EF),
          startSideways: Math.abs(LF.left - FF.left),
          fromSidewaysSize: FF.right - FF.left,
          toSidewaysSize: LF.right - LF.left,
          toLength: LF.bottom - LF.top
        }
      },
      wy = FF => FF.centreForward > .5 && FF.forwardGap >= -FF.toLength / 2,
      ay = FF => {
        const LF = FF.sidewaysOverlap > 0 ? 0 : 2 * FF.fromSidewaysSize,
          yF = FF.fromSidewaysSize > 1.5 * FF.toSidewaysSize ? FF.startSideways : FF.centreSideways;
        return Math.max(0, FF.forwardGap) + 3 * FF.sidewaysGap + LF + .1 * yF
      },
      Ry = (FF, LF) => Qy(FF.top, FF.bottom, LF.top, LF.bottom) > 0 || LF.bottom - LF.top > LF.right - LF.left,
      qy = (FF, LF, yF, EF, VF, UF) => {
        const ZF = VF ? fy(FF, LF, yF, VF) : new Set,
          pF = Xy(FF, LF, yF, ZF);
        return pF < 0 && ZF.size > 0 && UF ? gy(FF, LF, yF, UF) : EF && pF >= 0 ? ty(FF, LF, yF, EF, pF, ZF) : pF
      },
      gy = (FF, LF, yF, EF) => {
        const VF = new Set,
          UF = Xy(FF, LF, "Up", VF) >= 0,
          ZF = Xy(FF, LF, "Down", VF) >= 0,
          pF = new Set;
        return LF.forEach(((LF, yF) => {
          const VF = LF.top + LF.bottom < FF.top + FF.bottom;
          EF[yF] && !(VF ? UF : ZF) || pF.add(yF)
        })), Xy(FF, LF, yF, pF)
      },
      fy = (FF, LF, yF, EF) => {
        const VF = new Set;
        return "Left" !== yF && "Right" !== yF || LF.forEach(((LF, yF) => {
          EF[yF] && Qy(FF.top, FF.bottom, LF.top, LF.bottom) <= 0 && VF.add(yF)
        })), VF
      },
      ty = (FF, LF, yF, EF, VF, UF) => {
        const ZF = My(FF, LF[VF], yF).forwardGap;
        let pF = VF,
          uF = EF[VF],
          HF = 1 / 0;
        return LF.forEach(((LF, NF) => {
          const rF = EF[NF];
          if (UF.has(NF) || rF < uF || rF === uF && pF === VF) return;
          const AF = My(FF, LF, yF);
          if (!wy(AF) || AF.forwardGap < 0 || AF.forwardGap >= ZF) return;
          const CF = ay(AF);
          (rF > uF || CF < HF) && (pF = NF, uF = rF, HF = CF)
        })), pF
      },
      Xy = (FF, LF, yF, EF) => {
        let VF = -1,
          UF = 1 / 0;
        if (LF.forEach(((LF, ZF) => {
            const pF = ((FF, LF, yF) => {
              const EF = My(FF, LF, yF);
              if (!wy(EF)) return null;
              const VF = Math.max(0, EF.forwardGap);
              return EF.sidewaysOverlap <= 0 && EF.sidewaysGap > 2 * (VF + 1) ? null : ay(EF)
            })(FF, LF, yF);
            null !== pF && pF < UF && !EF.has(ZF) && (UF = pF, VF = ZF)
          })), VF < 0) return -1;
        const ZF = LF[VF],
          pF = My(FF, ZF, yF).forwardGap;
        let uF = pF,
          HF = VF;
        return LF.forEach(((LF, UF) => {
          if (UF === VF || EF.has(UF) || !((FF, LF, yF) => {
              const EF = "Left" === yF || "Right" === yF,
                VF = EF ? Qy(FF.top, FF.bottom, LF.top, LF.bottom) : Qy(FF.left, FF.right, LF.left, LF.right),
                UF = EF ? Math.min(FF.bottom - FF.top, LF.bottom - LF.top) : Math.min(FF.right - FF.left, LF.right - LF.left);
              return VF > 0 && VF >= UF / 2
            })(LF, ZF, yF)) return;
          const NF = My(FF, LF, yF);
          wy(NF) && NF.forwardGap + NF.toLength <= pF + 1 && NF.forwardGap < uF && (uF = NF.forwardGap, HF = UF)
        })), HF
      },
      ky = (FF, LF) => {
        let yF = -1,
          EF = 1 / 0;
        return LF.forEach(((LF, VF) => {
          const UF = Math.max(LF.left - FF.x, 0, FF.x - LF.right),
            ZF = Math.max(LF.top - FF.y, 0, FF.y - LF.bottom),
            pF = Math.hypot(UF, ZF);
          pF < EF && (EF = pF, yF = VF)
        })), yF
      },
      Py = (FF, LF) => {
        const yF = Math.min(FF.bottom - FF.top, LF.bottom - LF.top) / 2;
        return Math.abs(FF.top - LF.top) > yF ? FF.top - LF.top : FF.left - LF.left
      },
      ny = FF => {
        let LF = -1;
        for (let yF = 0; yF < FF.length; yF++)(LF < 0 || Py(FF[yF], FF[LF]) < 0) && (LF = yF);
        return LF
      };
    var Iy = yF(2298),
      Dy = yF(12737),
      Wy = yF(12740);
    const Ky = FF => {
        if ("death" !== FF || "inGame" !== uF.b.get("gameState") || "off" === (0, AF.h)().quickChat || null === (0, Iy.d)()) return !1;
        const LF = (0, NF.e)("chat");
        return LF !== (0, NF.e)("menuConfirm") && LF !== (0, NF.e)("menuBack")
      },
      cy = new Dy.b;
    var my = yF(6586),
      hy = yF(12743),
      zy = yF(12751);
    const By = FF => {
        let LF = null;
        for (const yF of FF.querySelectorAll("[data-pad-tabs]"))(0, iF.m)(yF) && (!LF || Number(yF.dataset.padTabs) < Number(LF.dataset.padTabs)) && (LF = yF);
        return LF
      },
      oy = (FF, LF, yF, EF) => {
        FF.focusWhenFound((() => {
          const VF = FF.pickInitial(LF);
          if (VF && !yF.has(VF) && (null === EF || void 0 === EF || !EF.contains(VF))) return VF;
          const UF = ((FF, LF) => {
              const yF = LF => FF.getEnabledCandidates(LF).filter((FF => !FF.closest("[data-pad-tabs]")));
              for (const EF of (0, iF.h)(LF)) {
                const FF = yF(EF);
                if (FF.length > 0) return FF
              }
              return yF(LF)
            })(FF, LF).filter((FF => !yF.has(FF))),
            ZF = ny(UF.map((FF => FF.getBoundingClientRect())));
          return ZF >= 0 ? UF[ZF] : null
        }), 3e3)
      },
      sy = (FF, LF, yF, EF) => {
        var VF;
        const UF = ((FF, LF) => {
          if (0 === FF.length) return null;
          const yF = FF.findIndex((FF => "true" === FF.dataset.padSelected));
          return yF < 0 ? LF > 0 ? FF[0] : FF[FF.length - 1] : FF[(yF + LF + FF.length) % FF.length]
        })([...yF.querySelectorAll("[data-pad-tab]")].filter((FF => (0, iF.m)(FF) && !(0, iF.o)(FF))), EF);
        if (!UF) return;
        const ZF = null !== (VF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== VF ? VF : null,
          pF = !(null === ZF || void 0 === ZF || !ZF.isConnected) && yF.contains(ZF),
          uF = FF && !pF ? new Set(FF.getEnabledCandidates(LF)) : null;
        (0, SF.b)(UF), FF && (uF ? oy(FF, LF, uF, yF) : FF.setFocus(UF, {
          byUser: !0
        }))
      },
      Sy = FF => {
        var LF;
        const yF = DF(null !== (LF = tF(FF, "x")) && void 0 !== LF ? LF : FF),
          EF = (0, iF.e)(FF).filter((FF => !(0, iF.o)(FF))),
          VF = EF.filter((FF => WF(FF.getBoundingClientRect(), yF)));
        return (VF.length > 0 ? VF : EF).sort(((FF, LF) => Py(FF.getBoundingClientRect(), LF.getBoundingClientRect())))
      },
      ly = (FF, LF, yF) => {
        const EF = [...LF.querySelectorAll("[data-pad-row]")].filter(iF.m),
          VF = FF.getFocused(),
          UF = VF ? EF.findIndex((FF => FF.contains(VF))) : -1;
        let ZF = 0,
          pF = yF > 0 ? 0 : EF.length - 1;
        if (UF >= 0 && VF) ZF = Math.max(0, Sy(EF[UF]).indexOf(VF)), pF = UF + yF;
        else if (VF) {
          const FF = VF.getBoundingClientRect(),
            LF = EF.map((LF => {
              const EF = LF.getBoundingClientRect();
              return yF > 0 ? EF.top >= FF.top : EF.bottom <= FF.bottom
            }));
          pF = yF > 0 ? LF.indexOf(!0) : LF.lastIndexOf(!0)
        }
        for (let uF = pF; uF >= 0 && uF < EF.length; uF += yF) {
          const LF = Sy(EF[uF]);
          if (LF.length > 0) return void FF.setFocus(LF[Math.min(ZF, LF.length - 1)], {
            byUser: !0
          })
        }
      },
      Oy = (FF, LF, yF) => {
        var EF, VF;
        const UF = null !== (EF = null === FF || void 0 === FF ? void 0 : FF.getFocused()) && void 0 !== EF ? EF : null,
          ZF = null !== UF && void 0 !== UF && UF.closest("[data-pad-row]") ? "x" : "y",
          pF = null !== (VF = UF ? tF(UF, ZF, LF) : null) && void 0 !== VF ? VF : kF(LF, ZF);
        if (!pF) return;
        const uF = UF ? (0, SF.y)(UF) : null;
        if (IF(pF, ZF, yF * ("y" === ZF ? pF.clientHeight : pF.clientWidth) * .85), !FF || !uF) return;
        const HF = DF(pF),
          NF = FF.getEnabledCandidates(LF).filter((FF => pF.contains(FF) && WF(FF.getBoundingClientRect(), HF))),
          rF = ky(uF, NF.map((FF => FF.getBoundingClientRect())));
        rF >= 0 && FF.setFocus(NF[rF], {
          scroll: !1,
          byUser: !0
        })
      };
    let jy = null;
    const Yy = (FF, LF) => {
        var yF, EF;
        const VF = LF.querySelector("[data-pad-friends-column]"),
          UF = FF.getFocused();
        if (!VF || !UF || !VF.contains(UF)) return !1;
        const ZF = FF.getEnabledCandidates(LF).filter((FF => !VF.contains(FF))),
          pF = ky((0, SF.y)(UF), ZF.map((FF => FF.getBoundingClientRect()))),
          uF = null === (yF = jy) || void 0 === yF ? void 0 : yF.deref();
        return FF.setFocus(null !== uF && void 0 !== uF && uF.isConnected ? uF : null !== (EF = ZF[pF]) && void 0 !== EF ? EF : null, {
          byUser: !0
        }), !0
      },
      xy = FF => {
        const LF = (0, NF.e)(FF);
        return (0, JF.H)(LF) || Jy.s.some((FF => (0, NF.e)(FF) === LF)) ? null : LF
      },
      Ty = (FF, LF) => {
        const yF = xy(LF);
        return null !== yF && FF.wasPressed(yF)
      },
      iy = () => ((0, Zy.e)(), (0, zy.d)("padMenuShortcut")),
      dy = () => (0, Ay.i)(uF.b.get("gameState"), {
        lobbyLeaderboardInfo: ry.c.get("lobbyLeaderboardInfo"),
        lobbyManage: ry.c.get("lobbyManage")
      }),
      FE = FF => null !== FF.closest(".Dropdown-root") || null !== FF.querySelector(".Dropdown-root.is-open"),
      LE = FF => null !== (0, hy.d)() && "popup" !== FF.layer.kind && !By(FF.root) && !FE(FF.root),
      yE = (0, GF.c)(JF.Y),
      EE = (0, GF.c)(JF.Y),
      VE = (FF, LF, yF) => {
        if (((FF, LF) => {
            const yF = (0, NF.e)("chat");
            return Ky(LF) && FF.isHeld(yF) ? "hold" === cy.update(FF.wasPressed(yF), FF.isHeld(yF), performance.now(), eF.c[(0, AF.h)().tapHoldTime].wheelMs) && (rF.d.consumeButton(yF), HF.j.Hr(Wy.m), !0) : (cy.release(), !1)
          })(LF, yF.layer.kind)) return !0;
        const EF = yF.root;
        for (const [ZF, pF] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (LF.wasPressed((0, NF.e)(ZF))) {
            const LF = FE(EF) ? null : By(EF);
            if (LF) sy(FF, EF, LF, pF);
            else if (LE(yF)) {
              var VF;
              const LF = FF ? new Set(FF.getEnabledCandidates(EF)) : null;
              null !== (VF = (0, hy.d)()) && void 0 !== VF && VF(pF) && FF && LF && oy(FF, EF, LF, null)
            } else FF && ly(FF, EF, pF);
            return !0
          } for (const [ZF, pF, uF] of [
            ["menuPageUp", -1, yE],
            ["menuPageDown", 1, EE]
          ]) {
          const yF = (0, NF.e)(ZF);
          if (LF.wasPressed(yF) && uF.reset(), uF.update(LF.isHeld(yF), performance.now())) return Oy(FF, EF, pF), !0
        }
        const UF = "popup" === yF.layer.kind;
        if (Ty(LF, "pause")) return UF || (0, uy.q)() && "menu" !== yF.layer.kind || (0, my.g)(iy()), !0;
        if (Ty(LF, "leaderboard")) {
          if ("home" === yF.layer.kind)(FF => {
            const LF = [...FF.querySelectorAll("[data-pad-notifications]")].find(iF.m);
            LF && (0, SF.b)(LF)
          })(EF);
          else if (!UF) {
            const LF = dy(),
              yF = LF ? (0, Cy.r)() : null,
              VF = FF && LF && null === yF && (0, Ny.q)(Hy.e.stack()) ? new Set(FF.getEnabledCandidates(EF)) : null;
            (0, uy.R)(iy(), LF, yF), FF && VF && oy(FF, EF, VF, null)
          }
          return !0
        }
        return !1
      },
      UE = (FF, LF, yF) => {
        if (VE(FF, LF, yF)) return !0;
        const EF = "home" === yF.layer.kind;
        if (LF.wasPressed((0, NF.e)("menuSecondary"))) {
          const LF = FF.getFocused(),
            VF = LF ? by(LF) : null;
          if (VF) return (0, SF.b)(VF), !0;
          if (EF) {
            const LF = yF.root.querySelector("[data-pad-search] input");
            return LF && (0, iF.n)(LF, yF.root) ? (FF.setFocus(LF, {
              byUser: !0
            }), (0, SF.b)(LF)) : uF.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!EF || !Ty(LF, "inventory")) && (((FF, LF) => {
          var yF, EF;
          const VF = LF.querySelector("[data-pad-friends-column]");
          if (!VF || !(0, iF.m)(VF)) return void(0, uy.N)((0, zy.d)("padMenuShortcut"), py.m.SOCIAL);
          if (Yy(FF, LF)) return;
          const UF = null !== (yF = null === (EF = VF.querySelector("[data-pad-friends-start]")) || void 0 === EF ? void 0 : EF.getBoundingClientRect().top) && void 0 !== yF ? yF : -1 / 0,
            ZF = FF.getEnabledCandidates(VF),
            pF = ZF.filter((FF => FF.getBoundingClientRect().top >= UF)),
            uF = pF.length > 0 ? pF : ZF,
            HF = ny(uF.map((FF => FF.getBoundingClientRect())));
          FF.setFocus(HF >= 0 ? uF[HF] : null, {
            byUser: !0
          })
        })(FF, yF.root), !0)
      },
      ZE = FF => {
        var LF, yF, EF;
        const VF = (0, SF.z)(FF);
        if (null !== VF) return VF;
        const UF = (null !== (LF = null !== (yF = null !== (EF = FF.getAttribute("aria-label")) && void 0 !== EF ? EF : FF.getAttribute("title")) && void 0 !== yF ? yF : FF.textContent) && void 0 !== LF ? LF : "").replace(/\s+/g, " ").trim();
        return UF ? `${FF.tagName}:${UF.slice(0,100)}` : null
      };
    class pE {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(FF) {
        const LF = this.history.indexOf(FF);
        if (LF >= 0) {
          for (const FF of this.history.splice(LF + 1)) this.remembered.delete(FF);
          return !0
        }
        return this.remembered.delete(FF), this.history.push(FF), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(FF) {
        this.remembered.delete(FF);
        const LF = this.history.indexOf(FF);
        LF >= 0 && this.history.splice(LF, 1)
      }
      remember(FF, LF, yF, EF) {
        const VF = ZE(LF),
          UF = (0, SF.z)(LF),
          ZF = null !== UF && ((FF, LF) => {
            let yF = 0;
            for (const EF of FF.querySelectorAll("[data-pad-key], [href]"))
              if ((EF.getAttribute("data-pad-key") === LF || EF.getAttribute("href") === LF) && (yF++, yF > 1)) return !0;
            return !1
          })(yF, UF) ? Math.max(0, this.twins(EF(), UF).indexOf(LF)) : 0;
        this.remembered.set(FF, {
          element: new WeakRef(LF),
          identity: VF,
          ordinal: ZF
        })
      }
      has(FF) {
        return this.remembered.has(FF)
      }
      recall(FF, LF) {
        var yF, EF;
        const VF = this.remembered.get(FF);
        if (!VF) return null;
        const UF = VF.element.deref();
        if (UF && LF.includes(UF)) return UF;
        if (null === VF.identity) return null;
        const ZF = this.twins(LF, VF.identity);
        return null !== (yF = null !== (EF = ZF[VF.ordinal]) && void 0 !== EF ? EF : ZF[0]) && void 0 !== yF ? yF : null
      }
      twins(FF, LF) {
        return FF.filter((FF => ZE(FF) === LF))
      }
    }
    var uE = yF(12757);
    const HE = () => {
        var FF, LF;
        return null !== (FF = null === (LF = (0, uE.f)()) || void 0 === LF ? void 0 : LF.root) && void 0 !== FF ? FF : null
      },
      NE = FF => FF ? {
        ...FF,
        root: HE()
      } : null;
    let rE = null,
      AE = null,
      CE = (0, AF.h)().menuNavigation,
      JE = null;
    const GE = new wF;
    let eE = null;
    HF.j.subscribe(AF.f, (() => {
      const FF = (0, AF.h)().menuNavigation;
      FF !== CE && (CE = FF, rE = null, AE = null)
    }));
    const bE = () => {
        var FF;
        return null !== (FF = rE) && void 0 !== FF ? FF : (0, AF.h)().menuNavigation
      },
      vE = FF => {
        if (aE()) {
          if (JE = NE(FF), "hybrid" === bE()) return GE.lock(), void(AE = AE ? null : HE());
          rE = "focus" === bE() ? "cursor" : "focus"
        }
      },
      QE = () => {
        const FF = JE;
        return JE = null, FF
      };
    let ME = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const wE = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const yF = ME.root === FF,
          EF = yF ? ME.firstSeenMs : LF,
          VF = ME.has || LF - EF > 1e3;
        return (!yF || !VF || LF - ME.atMs > 250) && (ME = {
          root: FF,
          firstSeenMs: EF,
          atMs: LF,
          has: (0, iF.i)(FF)
        }), ME.has
      },
      aE = () => {
        const FF = HE();
        return null !== FF && wE(FF)
      },
      RE = () => {
        const FF = (0, uE.f)();
        return AE && (null === FF || void 0 === FF ? void 0 : FF.root) !== AE && (AE = null), (FF => {
          let {
            mode: LF,
            hasLayer: yF,
            hasCandidates: EF,
            hybridCursorEngaged: VF
          } = FF;
          return yF ? "cursor" !== LF && EF() ? "hybrid" === LF && VF ? "cursor" : "focus" : "cursor" : null
        })({
          mode: bE(),
          hasLayer: null !== FF,
          hasCandidates: () => null !== FF && wE(FF.root),
          hybridCursorEngaged: null !== AE
        })
      },
      qE = () => "hybrid" === bE() && aE(),
      gE = "pad-focused";
    var fE = yF(7e3),
      tE = yF(10357);
    const XE = "[data-pad-destructive]",
      kE = `${XE}, [data-pad-back]`,
      PE = FF => ({
        rect: FF.getBoundingClientRect(),
        destructive: FF.matches(XE),
        closes: null !== FF.closest("[data-pad-close-button]"),
        unavailable: FF.matches("[data-pad-unavailable]")
      }),
      nE = FF => {
        let {
          destructive: LF,
          closes: yF,
          unavailable: EF
        } = FF;
        return LF ? yF ? 2 : 3 : EF ? 1 : 0
      },
      IE = FF => {
        let LF = -1;
        for (let yF = 0; yF < FF.length; yF++) {
          if (LF < 0) {
            LF = yF;
            continue
          }
          const EF = FF[yF],
            VF = FF[LF];
          nE(EF) === nE(VF) ? Py(EF.rect, VF.rect) < 0 && (LF = yF) : nE(EF) < nE(VF) && (LF = yF)
        }
        return LF
      },
      DE = "[data-pad-tabs]",
      WE = "[data-pad-tab]",
      KE = (FF, LF) => {
        const yF = FF.querySelector(`${WE}[data-pad-selected='true']`);
        return yF && LF.includes(yF) ? yF : null
      },
      cE = (FF, LF) => {
        for (let yF = FF.parentElement; yF && LF.contains(yF); yF = yF.parentElement)
          for (const LF of yF.querySelectorAll("[data-pad-tab-panel]"))
            if (!LF.contains(FF)) return LF;
        return null
      };
    class mE {
      constructor() {
        this.contentReturn = null
      }
      redirect(FF, LF, yF, EF) {
        var VF, UF;
        const ZF = FF.closest(DE),
          pF = LF.closest(DE);
        var uF;
        if (pF && pF !== ZF) return ZF || (this.contentReturn = new WeakRef(FF)), null !== (uF = KE(pF, yF)) && void 0 !== uF ? uF : LF;
        const HF = ZF && !pF ? cE(ZF, EF) : null;
        if (null === HF || void 0 === HF || !HF.contains(LF)) return LF;
        const NF = null === (VF = this.contentReturn) || void 0 === VF ? void 0 : VF.deref();
        return NF && HF.contains(NF) && yF.includes(NF) ? NF : null !== (UF = this.pickRegionStart(HF, tF(LF, "y", EF), yF)) && void 0 !== UF ? UF : LF
      }
      findTabContent(FF, LF, yF) {
        const EF = FF.closest(DE);
        if (!EF || !FF.matches(WE) || EF.contains(LF)) return null;
        const VF = cE(EF, yF);
        return null !== VF && void 0 !== VF && VF.contains(LF) ? VF : null
      }
      pickContentStart(FF, LF, yF) {
        return this.contentReturn = null, this.pickRegionStart(FF, tF(FF, "y", yF), LF)
      }
      backToStrip(FF, LF, yF) {
        if (FF.closest(DE)) return null;
        const EF = By(yF);
        for (const UF of yF.querySelectorAll(DE)) {
          var VF;
          if (Number(UF.dataset.padTabs) <= 1 || UF === EF) continue;
          const ZF = KE(UF, LF);
          if (ZF && null !== (VF = cE(UF, yF)) && void 0 !== VF && VF.contains(FF)) return this.contentReturn = new WeakRef(FF), ZF
        }
        return null
      }
      pickRegionStart(FF, LF, yF) {
        const EF = DF(LF),
          VF = FF => {
            const LF = yF.filter((LF => FF.contains(LF) && !LF.closest(DE) && WF(LF.getBoundingClientRect(), EF))),
              VF = IE(LF.map(PE));
            return VF >= 0 ? LF[VF] : null
          };
        for (const UF of (0, iF.h)(FF)) {
          const FF = VF(UF);
          if (FF) return FF
        }
        for (const UF of FF.querySelectorAll(DE)) {
          const FF = KE(UF, yF);
          if (FF) return FF
        }
        return VF(FF)
      }
    }
    const hE = "[data-pad-default-focus], .Dropdown-option.is-selected",
      zE = ".Dropdown-root.is-open > .Dropdown-menu",
      BE = "[data-pad-no-step-in]",
      oE = "[data-pad-tabs]",
      sE = "[data-pad-press-area]",
      SE = FF => {
        let LF = FF;
        for (let yF = 0; LF && yF <= 4; yF++, LF = LF.parentElement) {
          const yF = LF.querySelector(".CircleInfo");
          if (yF) return LF === FF || LF.querySelectorAll(iF.c).length <= 1 ? yF : null;
          if (LF !== FF && LF.querySelectorAll(iF.c).length > 1) return null
        }
        return null
      },
      lE = (FF, LF, yF) => {
        (0, SF.s)(FF, LF, yF);
        const EF = null !== FF && void 0 !== FF && FF.isConnected ? SE(FF) : null,
          VF = SE(LF);
        EF !== VF && (0, SF.s)(EF, VF, VF ? (0, SF.y)(VF) : yF, {
          leaveBelow: FF,
          enterBelow: LF
        })
      },
      OE = FF => FF.getBoundingClientRect(),
      jE = (FF, LF, yF) => {
        const EF = new Set(yF);
        for (let VF = FF; VF; VF = VF === LF ? null : VF.parentElement)
          if (EF.has(VF)) return VF;
        return null
      },
      YE = (FF, LF) => !FF.root || FF.root === LF || LF.matches(zE) && FF.root.contains(LF);
    const xE = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new pE, this.tabStripNav = new mE, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, GF.c)(JF.w), this.dpadRepeats = new Map(JF.D.map((FF => [FF, (0, GF.c)(JF.G)]))), this.stickRepeat = new JF.d((0, GF.c)(JF.cb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const FF = rF.d.register({
            name: "focus",
            isActive: () => (0, CF.j)() && "focus" === RE(),
            onFrame: FF => {
              this.onFrame(FF)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: FF => (0, rF.f)(FF) || FF === (0, NF.e)("menuConfirm") && (0, SF.E)((0, CF.b)())
          }),
          LF = (0, uE.j)((FF => {
            const LF = (0, uE.p)(FF);
            null === FF.memoryKey && this.memory.forget(LF), LF === this.layerKey && (this.layerKey = null)
          }));
        let yF = -1 / 0;
        const EF = ZF.e.onFrame((FF => {
            (0, CF.j)() || FF.timestampMs - yF < 100 || (yF = FF.timestampMs, (0, uE.f)())
          })),
          VF = FF => {
            FF.isTrusted && FF.target instanceof Element && ZF.e.getActivePad() && this.noteChosenStop(FF.target)
          };
        return document.addEventListener("click", VF, !0), () => {
          FF(), LF(), EF(), document.removeEventListener("click", VF, !0), this.deactivate()
        }
      }
      noteChosenStop(FF) {
        var LF, yF;
        const EF = (0, uE.f)();
        if (!EF || !EF.root.contains(FF)) return;
        const VF = null !== (LF = null === (yF = FF.closest(".Dropdown-root")) || void 0 === yF ? void 0 : yF.querySelector(".Dropdown-control")) && void 0 !== LF ? LF : FF,
          UF = jE(VF, EF.root, this.getEnabledCandidates(EF.root));
        if (!UF) return;
        const ZF = (0, uE.p)(EF.layer);
        ZF === this.layerKey && EF.root === this.layerRoot || this.beginLayer(EF, ZF), this.wasActive ? this.setFocus(UF, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = UF, this.lastFocusedCentre = (0, SF.y)(UF), this.rememberFocus(UF), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      deactivate() {
        var FF;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const FF of this.dpadRepeats.values()) FF.reset();
          this.stickRepeat.reset(), null !== (FF = this.focused) && void 0 !== FF && FF.isConnected && lE(this.focused, null, (0, SF.y)(this.focused)), this.notify()
        }
      }
      setFocus(FF) {
        var LF;
        let {
          scroll: yF = !0,
          byUser: EF = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (EF && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), FF === this.focused) return;
        const VF = null !== (LF = this.focused) && void 0 !== LF && LF.isConnected ? this.focused : null;
        if (this.focused = FF, FF) {
          yF && (FF.classList.add(gE), FF.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), EF && ((FF, LF) => {
            const yF = LF.closest("[data-pad-friends-column]");
            yF && FF && !yF.contains(FF) && (jy = new WeakRef(FF))
          })(VF, FF);
          const LF = (0, SF.y)(FF);
          this.lastFocusedCentre = LF, this.movedInLayer && this.rememberFocus(FF), lE(VF, FF, LF), "false" === FF.getAttribute("aria-pressed") && FF.closest("[data-pad-select-on-focus]") && (0, SF.b)(FF)
        } else VF && lE(VF, null, (0, SF.y)(VF));
        this.notify()
      }
      rememberFocus(FF) {
        const LF = this.layerRoot;
        this.layerKey && LF && this.memory.remember(this.layerKey, FF, LF, (() => this.getEnabledCandidates(LF)))
      }
      noteCursorActivation(FF) {
        const LF = (0, uE.f)();
        if (!LF || !LF.root.contains(FF)) return;
        const yF = this.getEnabledCandidates(LF.root),
          EF = new Set(yF);
        let VF = FF;
        for (; VF && !EF.has(VF);) VF = VF === LF.root ? null : VF.parentElement;
        if (!(VF instanceof HTMLElement)) return;
        const UF = (0, uE.p)(LF.layer);
        this.memory.enter(UF), this.memory.remember(UF, VF, LF.root, (() => yF))
      }
      notePageEnteredByCursor(FF) {
        return this.memory.enter(FF)
      }
      recallStop(FF, LF) {
        return this.findRemembered(FF, LF)
      }
      focusWhenFound(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: FF,
          untilMs: performance.now() + LF,
          holdWhile: yF
        }
      }
      getEnabledCandidates(FF) {
        return (0, iF.e)(FF).filter((FF => !(0, iF.o)(FF)))
      }
      onFrame(FF) {
        var LF;
        const yF = (0, uE.f)();
        if (!yF) return;
        const EF = null !== (LF = this.findOpenDropdown(yF)) && void 0 !== LF ? LF : yF,
          VF = performance.now(),
          UF = (0, uE.p)(EF.layer);
        if (UF !== this.layerKey || EF.root !== this.layerRoot) {
          const LF = this.focused;
          if (null !== this.layerKey && EF.root === this.layerRoot && LF && (0, iF.n)(LF, EF.root)) this.continueLayer(UF, LF), this.wasActive || this.resume(EF.root, VF);
          else {
            const LF = !this.wasActive && !FF.wokeDevice,
              ZF = "death" === this.layerKind || LF,
              pF = this.enterLayer(EF, UF);
            "popup" !== EF.layer.kind || EF !== yF || pF ? "menu" === EF.layer.kind && ZF && "inGame" === uF.b.get("gameState") && !(0, Zy.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = VF + fE.b) : (this.pressGuardExtends = LF, this.pressGuardUntilMs = VF + (LF ? fE.b : ZF ? 500 : 250))
          }
        } else this.wasActive || this.resume(EF.root, VF);
        if (this.layerKind = EF.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), FF.wokeDevice && this.focusPointedStop(EF.root), this.validateFocus(EF, VF), VF < this.pressGuardUntilMs && this.pressGuardExtends && (FF.wasPressed((0, NF.e)("menuConfirm")) || FF.wasPressed((0, NF.e)("menuBack"))) && (this.pressGuardUntilMs = VF + fE.b), VF >= this.pressGuardUntilMs && this.handleButtons(FF, EF)) return;
        const ZF = "hybrid" === bE();
        if (ZF && (FF => {
            const LF = HE();
            return LF !== eE && (eE = LF, GE.lock()), GE.update(FF, (0, AF.h)().moveDeadzone)
          })(FF.leftStick)) return pF = this.getHandoff(), JE = NE(pF), AE = HE(), void rF.d.handOffHeldInput();
        var pF;
        this.handleDirections(FF, EF, VF, !ZF), this.handleScroll(FF, EF)
      }
      findOpenDropdown(FF) {
        const LF = FF.root.querySelector(zE);
        if (!LF || !(0, iF.m)(LF)) return null;
        let yF = this.dropdownLayers.get(LF);
        return yF || (this.dropdownLayerCounter++, yF = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: FF.layer.kind,
          getRoot: () => LF,
          close: () => {
            (0, SF.k)(LF)
          },
          memoryKey: null
        }, this.dropdownLayers.set(LF, yF)), {
          layer: yF,
          root: LF,
          order: FF.order
        }
      }
      focusPointedStop(FF) {
        const LF = (0, CF.b)(),
          yF = LF ? document.elementFromPoint(LF.x, LF.y) : null;
        if (!yF || !FF.contains(yF)) return;
        const EF = jE(yF, FF, this.getEnabledCandidates(FF));
        EF && this.setFocus(EF, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(FF, LF) {
        const yF = this.beginLayer(FF, LF),
          EF = QE();
        return EF && YE(EF, FF.root) ? (this.takeOver(FF.root, EF, this.enteredLayerAtMs), yF) : (this.restoreLayerFocus(FF.root, yF), yF)
      }
      beginLayer(FF, LF) {
        return this.layerKey = LF, this.layerRoot = FF.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(LF)
      }
      restoreLayerFocus(FF, LF) {
        const yF = LF && this.layerKey ? this.findRemembered(FF, this.layerKey) : null;
        this.restoredFromMemory = null !== yF, this.setFocus(null !== yF && void 0 !== yF ? yF : this.pickInitial(FF, {
          waitForContent: !0
        }))
      }
      continueLayer(FF, LF) {
        this.layerKey = FF;
        const yF = this.memory.enter(FF);
        this.restoreOnFocusLoss = yF, this.movedInLayer && !yF && this.rememberFocus(LF)
      }
      resume(FF, LF) {
        var yF;
        const EF = QE();
        EF && YE(EF, FF) ? this.takeOver(FF, EF, LF) : null !== (yF = this.focused) && void 0 !== yF && yF.isConnected && lE(null, this.focused, (0, SF.y)(this.focused))
      }
      pickPreferred(FF) {
        var LF;
        return null !== (LF = this.layerKey ? this.findRemembered(FF, this.layerKey) : null) && void 0 !== LF ? LF : this.pickInitial(FF, {
          waitForContent: !0
        })
      }
      findRemembered(FF, LF) {
        return this.memory.has(LF) ? this.memory.recall(LF, this.getEnabledCandidates(FF)) : null
      }
      getHandoff() {
        var FF, LF, yF;
        const EF = null !== (FF = this.focused) && void 0 !== FF && FF.isConnected ? this.focused : null,
          VF = null !== (LF = this.layerRoot) && void 0 !== LF && LF.isConnected ? this.layerRoot : null;
        return {
          point: EF ? (0, SF.y)(EF) : null !== (yF = this.lastFocusedCentre) && void 0 !== yF ? yF : this.getLayerStartPoint(VF),
          element: EF,
          direction: null
        }
      }
      getLayerStartPoint(FF) {
        if (!FF) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const LF = this.pickInitial(FF, {
          includeDisabled: !0
        });
        return (0, SF.y)(null !== LF && void 0 !== LF ? LF : FF)
      }
      takeOver(FF, LF, yF) {
        const {
          element: EF,
          direction: VF,
          point: UF
        } = LF, ZF = EF instanceof HTMLElement && (0, iF.n)(EF, FF) ? EF : null;
        if (!VF) {
          const LF = this.focused;
          return ZF ? this.setFocus(ZF, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(FF, UF), void(this.focused && this.focused === LF && this.focused.isConnected && lE(null, this.focused, (0, SF.y)(this.focused)))
        }
        if (this.dpadRepeats.get(VF).update(!0, yF), ZF) return this.setFocus(ZF, {
          scroll: !1,
          byUser: !0
        }), void this.move(FF, VF, yF, !0);
        const pF = this.getEnabledCandidates(FF),
          uF = pF.map(OE),
          HF = qy(new DOMRect(UF.x, UF.y, 0, 0), uF, VF),
          NF = HF >= 0 ? HF : ky(UF, uF);
        this.setFocus(NF >= 0 ? pF[NF] : this.pickInitial(FF), {
          byUser: !0
        })
      }
      focusNearest(FF, LF) {
        const yF = this.getEnabledCandidates(FF),
          EF = ky(LF, yF.map(OE));
        this.setFocus(EF >= 0 ? yF[EF] : this.pickInitial(FF), {
          byUser: !0
        })
      }
      pickDefault(FF) {
        let {
          includeDisabled: LF = !1,
          exclude: yF = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EF = [...FF.querySelectorAll(hE)].filter((EF => (null === yF || void 0 === yF || !yF.has(EF)) && (LF ? (0, iF.r)(EF, FF) : (0, iF.n)(EF, FF)))),
          VF = IE(EF.map(PE));
        return VF >= 0 ? EF[VF] : null
      }
      pickNewAreaStart(FF, LF) {
        const yF = [...FF.querySelectorAll(sE)].filter(iF.m);
        for (const EF of [...(0, iF.h)(FF), ...yF]) {
          if (LF.has(EF)) continue;
          const FF = this.getEnabledCandidates(EF),
            yF = IE(FF.map(PE));
          if (yF >= 0) return FF[yF]
        }
        return null
      }
      pickInitial(FF) {
        let {
          includeDisabled: LF = !1,
          waitForContent: yF = !1,
          enteredAtMs: EF = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const VF = this.pickDefault(FF, {
          includeDisabled: LF
        });
        if (VF) return VF;
        const UF = FF => LF ? (0, iF.e)(FF) : this.getEnabledCandidates(FF);
        let ZF = [];
        for (const AF of (0, iF.h)(FF))
          if (ZF = UF(AF), ZF.length > 0) break;
        if (0 === ZF.length) {
          if (yF && performance.now() - EF < 1e4 && (0, iF.l)(FF)) return null;
          ZF = UF(FF)
        }
        const pF = ZF.map(OE),
          uF = DF(null),
          HF = ZF.filter(((FF, LF) => WF(pF[LF], uF))),
          NF = HF.length > 0 ? HF : ZF,
          rF = IE(NF.map(PE));
        return rF >= 0 ? NF[rF] : null
      }
      validateFocus(FF, LF) {
        if (this.pendingFocus) {
          var yF, EF;
          const VF = this.pendingFocus.find();
          if (VF && (0, iF.n)(VF, FF.root)) return this.pendingFocus = null, void this.setFocus(VF, {
            byUser: !0
          });
          LF > this.pendingFocus.untilMs && (null === (yF = (EF = this.pendingFocus).holdWhile) || void 0 === yF || !yF.call(EF)) && (this.pendingFocus = null)
        }
        const VF = this.focused,
          UF = !!VF && (0, iF.n)(VF, FF.root);
        if (!(!UF && VF && VF === this.lastActivated && LF - this.lastActivatedAtMs < 5e3 && FF.root.contains(VF) && (0, iF.m)(VF) && (0, iF.o)(VF))) {
          if (!UF && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = LF, void this.restoreLayerFocus(FF.root, !0);
          if ((!UF || !this.movedInLayer && !this.scrolledInLayer) && !(LF - this.lastRefocusCheckMs < (UF ? 200 : 50)))
            if (this.lastRefocusCheckMs = LF, UF) {
              const yF = LF - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(FF.root) : null,
                EF = null !== yF && void 0 !== yF ? yF : this.restoredFromMemory ? null : this.pickDefault(FF.root);
              EF && EF !== VF && this.setFocus(EF)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const LF = this.pendingFocus;
                return this.focusNearest(FF.root, this.lastFocusedCentre), void(this.pendingFocus = LF)
              }
              this.setFocus(this.pickPreferred(FF.root))
            }
        }
      }
      handleButtons(FF, LF) {
        if (FF.wasPressed((0, NF.e)("menuToggleCursor"))) return vE(this.getHandoff()), !0;
        if (FF.wasPressed((0, NF.e)("menuBack"))) {
          const FF = (0, SF.k)(LF.root);
          return FF ? this.setFocus(FF, {
            byUser: !0
          }) : Yy(this, LF.root) || ((0, SF.f)(LF.root) ? this.returnToOpener(LF.root) : this.backToStrip(LF.root) || (0, uE.c)()), !0
        }
        const yF = (0, NF.e)("menuConfirm");
        var EF, VF, UF;
        FF.wasPressed(yF) && (this.confirmPressedOn = null !== (EF = this.focused) && void 0 !== EF && EF.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (VF = null === (UF = this.focused) || void 0 === UF ? void 0 : UF.getAttribute("data-pad-repeat")) && void 0 !== VF ? VF : null, this.confirmRepeated = FF.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (FF.wasReleased(yF)) {
          const FF = this.confirmPressedOn;
          if (this.confirmPressedOn = null, FF && !this.confirmRepeated && FF === this.focused && FF.isConnected && !(0, iF.o)(FF)) {
            const yF = FF.matches("[data-pad-tab]") ? FF.closest(oE) : null;
            yF ? this.enterTab(FF, yF, LF.root, performance.now()) : this.activate(FF)
          }
          return !0
        }
        return this.repeatConfirm(FF, yF), UE(this, FF, LF)
      }
      repeatConfirm(FF, LF) {
        const yF = this.confirmPressedOn;
        yF && null !== this.confirmRepeatKey && FF.isHeld(LF) && (yF === this.focused && yF.isConnected && !(0, iF.o)(yF) && yF.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? yF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(yF)) : this.confirmRepeatKey = null)
      }
      backToStrip(FF) {
        const LF = this.focused;
        if (!(0, AF.h)().menuBackToCategories) return !1;
        const yF = null !== LF && void 0 !== LF && LF.isConnected ? this.tabStripNav.backToStrip(LF, this.getEnabledCandidates(FF), FF) : null;
        return yF && this.setFocus(yF, {
          byUser: !0
        }), null !== yF
      }
      returnToOpener(FF) {
        const LF = this.lastActivatedKey;
        LF && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var yF;
          return null !== (yF = this.getEnabledCandidates(FF).find((FF => (0, SF.z)(FF) === LF))) && void 0 !== yF ? yF : null
        })))
      }
      activate(FF) {
        var LF;
        if ((0, tE.d)(FF) || (0, SF.C)(FF)) return;
        this.lastActivatedKey = null !== (LF = (0, SF.z)(FF)) && void 0 !== LF ? LF : this.lastActivatedKey, this.lastActivated = FF, this.lastActivatedAtMs = performance.now(), this.rememberFocus(FF);
        const yF = this.layerRoot;
        if (yF) {
          const LF = new Set(yF.querySelectorAll(hE)),
            EF = new Set(yF.querySelectorAll(`[data-pad-initial-area], ${sE}`)),
            VF = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var VF;
            return (0, iF.n)(FF, yF) ? null : null !== (VF = this.pickDefault(yF, {
              exclude: LF
            })) && void 0 !== VF ? VF : this.pickNewAreaStart(yF, EF)
          }), 5e3, (() => FF.isConnected && (0, iF.o)(FF) && performance.now() - VF < 6e4))
        }(0, SF.b)(FF), (0, SF.h)(FF)
      }
      handleDirections(FF, LF, yF, EF) {
        const VF = Ky(LF.layer.kind) ? (0, NF.e)("chat") : null;
        for (const pF of JF.D) {
          this.dpadRepeats.get(pF).update(FF.isHeld(pF), yF) && (pF !== VF || FF.wasPressed(pF)) && this.move(LF.root, pF, yF, !0)
        }
        const UF = EF ? (0, JF.l)(FF.leftStick, (0, AF.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          ZF = this.stickRepeat.update((0, JF.fb)(UF), yF);
        if (ZF && this.move(LF.root, ZF, yF, !0), this.retryMove && yF >= this.retryMove.atMs) {
          const {
            direction: FF
          } = this.retryMove;
          this.retryMove = null, this.move(LF.root, FF, yF, !1)
        }
      }
      move(FF, LF, yF, EF) {
        var VF;
        let UF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (VF = this.tabOpenWait) || void 0 === VF ? void 0 : VF.wait) && LF === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const ZF = this.focused;
        if (!ZF || !ZF.isConnected) {
          const LF = this.pickInitial(FF);
          return void(LF && this.setFocus(LF, {
            byUser: !0
          }))
        }
        const pF = "Left" === LF || "Right" === LF,
          uF = pF ? (0, tE.d)(ZF) : null;
        if (uF) return void uF.adjust("Left" === LF ? -1 : 1);
        const HF = FF => null !== FF.closest("[data-pad-friends-column]"),
          NF = HF(ZF),
          rF = OE(ZF),
          AF = pF || ZF.closest(oE) ? null : (FF => {
            const LF = new Map;
            return yF => {
              const EF = yF.closest(oE);
              if (!EF) return !1;
              let VF = LF.get(EF);
              if (void 0 === VF) {
                const yF = OE(EF);
                VF = Ry(FF, yF) && (yF.right <= FF.left || yF.left >= FF.right), LF.set(EF, VF)
              }
              return VF
            }
          })(rF),
          CF = null !== ZF.closest(BE),
          JF = this.getEnabledCandidates(FF).filter((FF => FF !== ZF && (pF || HF(FF) === NF) && !(null !== AF && void 0 !== AF && AF(FF)) && (CF || !FF.closest(BE)))),
          GF = JF.map(OE),
          eF = tF(ZF, "y", FF),
          bF = DF(eF);
        if (!UF && !WF(rF, bF)) {
          const FF = JF.filter(((FF, LF) => WF(GF[LF], bF)));
          if (FF.length > 0) {
            const LF = {
              x: bF.left + bF.width / 2,
              y: bF.top + bF.height / 2
            };
            return void this.setFocus(FF[ky(LF, FF.map(OE))], {
              byUser: !0
            })
          }
        }
        const vF = pF ? ((FF, LF, yF) => {
            const EF = OE(FF),
              VF = FF.closest(oE),
              UF = VF ? OE(VF) : null;
            return LF.map(((LF, ZF) => {
              const pF = yF[ZF];
              if (pF.bottom > EF.top && pF.top < EF.bottom) return !0;
              const uF = LF.closest(oE);
              if (VF && UF) return uF !== VF && (null !== uF || pF.bottom <= UF.top || pF.top >= UF.bottom);
              if (uF) return !Ry(EF, OE(uF));
              let HF = FF;
              for (let yF = FF.parentElement; yF && !yF.contains(LF); yF = yF.parentElement) HF = yF;
              const NF = OE(HF);
              return pF.right > NF.left && pF.left < NF.right
            }))
          })(ZF, JF, GF) : void 0,
          QF = pF && !ZF.closest(oE) ? (FF => FF.map((FF => !FF.closest(kE))))(JF) : void 0,
          MF = ((FF, LF) => {
            const yF = [];
            for (let VF = FF; VF; VF = VF.parentElement) yF.push(VF);
            const EF = new Map;
            return yF.forEach(((FF, LF) => {
              EF.set(FF, yF.length - 1 - LF)
            })), LF.map((FF => {
              for (let LF = FF; LF; LF = LF.parentElement) {
                const FF = EF.get(LF);
                if (void 0 !== FF) return FF
              }
              return -1
            }))
          })(ZF, JF),
          wF = pF ? "x" : "y",
          aF = tF(ZF, wF, FF);
        let RF = qy(rF, GF, LF, MF, vF, QF);
        if (RF >= 0 && aF && !aF.contains(JF[RF])) {
          const FF = JF.flatMap(((FF, LF) => aF.contains(FF) ? [LF] : [])),
            yF = LF => LF && FF.map((FF => LF[FF])),
            EF = qy(rF, FF.map((FF => GF[FF])), LF, FF.map((FF => MF[FF])), yF(vF), yF(QF));
          RF = EF >= 0 ? FF[EF] : RF
        }
        if (RF >= 0) return void this.moveTo(ZF, JF[RF], JF, FF, LF, UF);
        if (!EF) return;
        const qF = "Right" === LF || "Down" === LF ? 1 : -1;
        if (aF && nF(aF, wF, qF)) {
          const FF = "y" === wF ? aF.clientHeight : aF.clientWidth;
          IF(aF, wF, qF * FF * .5), this.retryMove = {
            direction: LF,
            atMs: yF + 80
          }
        }
      }
      moveTo(FF, LF, yF, EF, VF, UF) {
        const ZF = this.tabStripNav.findTabContent(FF, LF, EF);
        ZF && "true" !== FF.dataset.padSelected ? this.openTab(FF, ZF, EF, VF) : UF && !ZF || this.setFocus(this.tabStripNav.redirect(FF, LF, yF, EF), {
          byUser: !0
        })
      }
      openTab(FF, LF, yF, EF) {
        (0, SF.b)(FF), this.focusWhenFound((() => "true" !== FF.dataset.padSelected ? null : this.tabStripNav.pickContentStart(LF, this.getEnabledCandidates(yF), yF)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: EF
        }
      }
      enterTab(FF, LF, yF, EF) {
        this.move(yF, (FF => {
          const LF = [...FF.querySelectorAll(WE)].filter((LF => LF.closest(DE) === FF));
          if (LF.length >= 2) {
            const FF = LF[0].getBoundingClientRect(),
              yF = LF[1].getBoundingClientRect();
            return Math.abs(yF.top - FF.top) > Math.abs(yF.left - FF.left) ? "Right" : "Down"
          }
          const yF = FF.getBoundingClientRect();
          return yF.height > yF.width ? "Right" : "Down"
        })(LF), EF, !1, !0), this.focused !== FF || this.pendingFocus || this.activate(FF)
      }
      handleScroll(FF, LF) {
        const yF = (0, JF.l)(FF.rightStick, .2);
        if (0 === yF.x && 0 === yF.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const EF = FF.dtMs / 1e3;
        for (const UF of ["x", "y"]) {
          var VF;
          const FF = yF[UF];
          if (0 === FF) continue;
          const ZF = null !== (VF = tF(this.focused, UF, LF.root)) && void 0 !== VF ? VF : kF(LF.root, UF);
          if (!ZF) continue;
          const pF = Math.sign(FF) * FF * FF * 1500 * EF + this.scrollRemainder[UF],
            uF = Math.trunc(pF);
          this.scrollRemainder[UF] = pF - uF, 0 !== uF && (IF(ZF, UF, uF), this.scrolledInLayer = !0)
        }
      }
    };
    var TE = yF(12267);
    var iE = yF(12761),
      dE = yF(12769);
    const FV = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      LV = {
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
          ...FV,
          minIntervalMs: 1e3
        },
        preview: {
          ...FV,
          minIntervalMs: 0
        }
      };
    const yV = new class {
        constructor(FF) {
          this.deps = FF, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = FF => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", FF))
          }
        }
        play(FF, LF) {
          const yF = LV[FF];
          if (!this.deps.isVibrationOn() || yF.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const EF = this.lastPlayedMs[FF];
          if (void 0 !== EF && LF - EF < yF.minIntervalMs) return !1;
          const VF = this.deps.getActuator();
          if (!VF) return !1;
          this.lastPlayedMs[FF] = LF;
          const {
            duration: UF,
            strongMagnitude: ZF,
            weakMagnitude: pF
          } = yF;
          try {
            VF.playEffect("dual-rumble", {
              duration: UF,
              strongMagnitude: ZF,
              weakMagnitude: pF
            }).catch(this.logFailure)
          } catch (uF) {
            this.logFailure(uF)
          }
          return !0
        }
      }({
        getActuator: () => (FF => {
          const LF = null === FF || void 0 === FF ? void 0 : FF.vibrationActuator;
          return "function" === typeof(null === LF || void 0 === LF ? void 0 : LF.playEffect) ? LF : null
        })(ZF.e.getActiveGamepad()),
        isVibrationOn: () => (0, AF.h)().vibration,
        isPadInUse: CF.j
      }),
      EV = FF => {
        yV.play(FF, performance.now())
      };
    var VV = yF(12272),
      UV = yF(5763),
      ZV = yF(736),
      pV = yF(36),
      uV = yF(1153);
    class HV {
      constructor(FF) {
        this.deps = FF
      }
      check() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const LF = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!LF) return "skipped";
        const yF = FF ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === yF || this.deps.readReportedVisitId() === yF ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(yF), this.deps.br(LF, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const NV = "controllerUsageReportedVisit";
    var rV = yF(1789),
      AV = yF(2378),
      CV = yF(1920),
      JV = yF(1516);
    const GV = FF => ({
        translationKey: `controller:${FF}`
      }),
      eV = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: GV("padButtonView"),
        Menu: GV("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: GV("padButtonDpadUp"),
        Down: GV("padButtonDpadDown"),
        Left: GV("padButtonDpadLeft"),
        Right: GV("padButtonDpadRight"),
        Home: GV("padButtonHome"),
        LeftStick: GV("padButtonLeftStick"),
        RightStick: GV("padButtonRightStick")
      },
      bV = {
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
          View: GV("padButtonCreate"),
          Menu: GV("padButtonOptions")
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
      vV = (FF, LF) => {
        var yF;
        const EF = null !== (yF = bV[FF][LF]) && void 0 !== yF ? yF : eV[LF];
        return "string" === typeof EF ? EF : (0, VF.A)(JV.f.get().getCurrentLanguageCode(), EF.translationKey)
      },
      QV = FF => {
        let {
          glyph: LF,
          family: yF,
          className: EF
        } = FF;
        const VF = (0, CF.B)(),
          UF = null !== yF && void 0 !== yF ? yF : VF,
          ZF = (0, VV.d)(UF, LF);
        return (0, hF.jsx)("span", {
          className: mF()("ControllerGlyph", EF),
          role: "img",
          "aria-label": vV(UF, LF),
          style: {
            "--pad-glyph-mask": `url(${ZF})`,
            "--pad-glyph-aspect": (0, VV.c)(UF, LF)
          }
        })
      };
    var MV = yF(2597);
    const wV = FF => {
      let {
        action: LF
      } = FF;
      const {
        t: yF
      } = (0, VF.H)();
      switch (LF.kind) {
        case "reload":
          return (0, hF.jsx)("span", {
            children: yF("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, hF.jsx)(MV.b, {
            text: LF.description ? [{
              icon: LF.icon
            }, ` ${LF.description}`] : [{
              icon: LF.icon
            }]
          });
        case "touchButton":
          return (0, hF.jsx)(MV.b, {
            text: LF.label
          })
      }
    };
    var aV = yF(12772);
    const RV = FF => {
      let {
        hold: LF
      } = FF;
      return (0, hF.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${LF.holdMs}ms`
        },
        children: (0, hF.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, LF.id)
    };
    var qV = yF(12800),
      gV = yF(12802),
      fV = yF(12806),
      tV = yF(12793);
    const XV = () => {
        const {
          gameState: FF
        } = (0, uF.k)(["gameState"]), LF = (0, CF.A)(), [EF, VF] = (0, KF.useState)(!1), [UF, ZF] = (0, KF.useState)(!1);
        return (0, KF.useEffect)((() => {
          "inGame" === FF && VF(!0)
        }), [FF]), (0, KF.useEffect)((() => {
          if (!EF) return;
          let FF = null,
            LF = !1;
          return Promise.all([yF.e(100), yF.e(119), yF.e(343), yF.e(344), yF.e(109), yF.e(311), yF.e(327)]).then((() => yF(44044))).then((FF => FF.startWasmPadGameplay)).then((yF => {
            LF || (FF = yF())
          })).catch((FF => {
            console.error("Pad gameplay failed to load", FF), LF || ZF(!0)
          })), () => {
            var yF;
            LF = !0, null === (yF = FF) || void 0 === yF || yF()
          }
        }), [EF]), (0, KF.useEffect)((() => {
          UF && LF && (ZF(!1), rV.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((FF => {
            !0 === FF && (0, AV.reloadBloxd)()
          })))
        }), [UF, LF]), (0, hF.jsxs)(hF.Fragment, {
          children: [(0, hF.jsx)(kV, {}), (0, hF.jsx)(PV, {}), (0, hF.jsx)(nV, {})]
        })
      },
      kV = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, CF.A)(), {
          gameState: yF,
          isUiHidden: EF
        } = (0, uF.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: UF
        } = (0, AF.p)(), ZF = (0, aV.f)(), pF = (0, aV.j)(), [HF, rF] = (0, KF.useState)(fV.b);
        return (0, CV.f)(tV.s, rF), !LF || UF || EF || "inGame" !== yF || !ZF && !HF ? null : (0, hF.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [ZF && (0, hF.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, hF.jsx)(QV, {
              glyph: (0, NF.e)("actionButton")
            }), (0, hF.jsx)(wV, {
              action: ZF
            }), pF && (0, hF.jsx)("span", {
              className: "PadActionHintMore",
              children: FF("controller:gameplayActionWheelHint")
            })]
          }), HF && (0, hF.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, hF.jsx)(QV, {
              glyph: (0, NF.e)("pickBlock")
            }), (0, hF.jsx)("span", {
              children: FF("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      PV = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, CF.A)(), {
          gameState: yF,
          isUiHidden: EF
        } = (0, uF.k)(["gameState", "isUiHidden"]), [UF, ZF] = (0, KF.useState)(qV.b);
        return (0, CV.f)(tV.p, ZF), LF && !EF && "inGame" === yF && UF ? (0, hF.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, hF.jsx)("span", {
            children: FF("controller:gameplayDropStack")
          }), (0, hF.jsx)(RV, {
            hold: UF
          })]
        }) : null
      },
      nV = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, CF.A)(), {
          gameState: yF,
          isUiHidden: EF
        } = (0, uF.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: UF
        } = (0, AF.p)(), [ZF, pF] = (0, KF.useState)(gV.d);
        return (0, CV.f)(tV.m, pF), LF && !EF && "inGame" === yF && ZF ? (0, hF.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!UF && (0, hF.jsx)(QV, {
            glyph: (0, NF.e)("attack")
          }), (0, hF.jsx)("span", {
            children: FF("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var IV = yF(12810),
      DV = yF(4224),
      WV = yF(12253);
    const KV = FF => FF && !(0, IV.d)(ry.c.get("shopInfo")),
      cV = () => {
        const FF = "inGame" === (0, uF.k)(["gameState"]).gameState;
        return (0, DV.g)("shopInfo", (() => {
          (0, WV.i)(KV(FF))
        })), (0, KF.useEffect)((() => {
          (0, WV.i)(KV(FF))
        }), [FF]), null
      },
      mV = () => {
        const {
          t: FF
        } = (0, VF.H)(), {
          hideButtonHints: LF
        } = (0, AF.p)();
        (0, CF.B)();
        const yF = (0, mL.i)();
        return (0, KF.useEffect)((() => (() => {
          const FF = rF.d.register({
              name: "inventory",
              isActive: Vy.isActive,
              onFrame: Vy.onFrame,
              onDeactivate: Vy.onDeactivate,
              wakePressActs: Vy.wakePressActs
            }),
            LF = FF => {
              Vy.noteRealPointer(FF), Vy.shouldBlockRealPointer(FF) && FF.stopPropagation()
            };
          for (const ZF of Uy) window.addEventListener(ZF, LF, !0);
          const yF = (0, TF.l)((() => {
              "inventory" !== rF.d.getActiveConsumerName() && Vy.forgetSurface()
            })),
            EF = FF => {
              const LF = FF.target;
              (0, CF.j)() && (0, jF.k)(LF) && LF.closest(wL) && (0, TF.i)() && (0, TF.q)(LF)
            };
          document.addEventListener("focusout", EF, !0);
          const {
            invalidate: VF,
            onScroll: UF
          } = Vy.targets;
          return document.addEventListener("scroll", UF, !0), window.addEventListener("resize", VF), () => {
            FF(), yF();
            for (const FF of Uy) window.removeEventListener(FF, LF, !0);
            document.removeEventListener("scroll", UF, !0), document.removeEventListener("focusout", EF, !0), window.removeEventListener("resize", VF), Vy.targets.disconnect()
          }
        })()), []), (0, hF.jsxs)(hF.Fragment, {
          children: [(0, hF.jsx)(sF, {
            placer: Vy.ring,
            className: "InventorySlotCursorRing"
          }), yF.showing && !LF && (0, hF.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: xF(yF).map((LF => {
              let {
                actions: EF,
                labelKey: VF
              } = LF;
              return (0, hF.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [EF.map((FF => (0, hF.jsx)(QV, {
                  glyph: (0, NF.e)(FF)
                }, FF))), (0, hF.jsx)("span", {
                  children: FF(`controller:${VF}`)
                }), "inventoryDrop" === VF && yF.dropStackHold && (0, hF.jsx)(RV, {
                  hold: yF.dropStackHold
                })]
              }, VF)
            }))
          })]
        })
      },
      hV = [{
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
      zV = FF => Array.from(FF).map((FF => ({
        type: "char",
        char: FF,
        width: 1
      }))),
      BV = function(FF) {
        return {
          type: "command",
          command: FF,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      oV = [BV("page", 2), BV("otherPage"), BV("caretLeft"), BV("space", 3), BV("caretRight"), BV("close", 1.5), BV("submit", 1.5)],
      sV = [BV("page", 2), BV("otherPage"), BV("caretLeft"), BV("space", 2), BV("caretRight"), BV("newline"), BV("close", 1.5), BV("submit", 1.5)],
      SV = [
        [...zV("1234567890"), BV("backspace")], zV("qwertyuiop/"), zV("asdfghjkl'?"), [BV("shift", 2), ...zV("zxcvbnm,.")]
      ],
      lV = [
        [...zV("1234567890"), BV("backspace")], zV("!@#$%^&*()/"), zV('-_=+[]{};:"'), zV("~`|\\<>'\u20ac\xa3,.")
      ],
      OV = {
        letters: SV,
        accents: [
          [...zV("1234567890"), BV("backspace")], zV("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), zV("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [BV("shift", 2), ...zV("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: lV
      },
      jV = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      YV = (FF, LF) => "letters" === FF ? LF ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === FF ? "symbols" : "accents"
      },
      xV = function(FF, LF) {
        const yF = ((FF, LF) => [...OV[FF], LF ? sV : oV])(FF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === LF) return yF;
        const EF = Math.min(2, TV(yF[0]) / LF);
        return [Array.from({
          length: LF
        }, ((FF, LF) => ({
          type: "phrase",
          phraseIndex: LF,
          width: EF
        }))), ...yF]
      },
      TV = FF => FF.reduce(((FF, LF) => FF + LF.width), 0),
      iV = FF => Math.max(...FF.map(TV)),
      dV = (FF, LF) => {
        const yF = FF[LF.row];
        let EF = (iV(FF) - TV(yF)) / 2;
        for (let VF = 0; VF < LF.col; VF++) EF += yF[VF].width;
        return EF + yF[LF.col].width / 2
      },
      FU = (FF, LF, yF) => {
        let EF = 0,
          VF = 1 / 0;
        for (let UF = 0; UF < FF[LF].length; UF++) {
          const ZF = Math.abs(dV(FF, {
            row: LF,
            col: UF
          }) - yF);
          ZF < VF - 1e-9 && (EF = UF, VF = ZF)
        }
        return EF
      },
      LU = (FF, LF) => {
        const yF = Math.max(0, Math.min(FF.length - 1, LF.row));
        return {
          row: yF,
          col: Math.max(0, Math.min(FF[yF].length - 1, LF.col))
        }
      },
      yU = (FF, LF, yF) => "once" === FF && LF - yF <= 400 ? "caps" : "off" === FF ? "once" : "off",
      EU = (FF, LF) => "once" === FF && (FF => FF.toLowerCase() !== FF.toUpperCase())(LF) ? "off" : FF,
      VU = (FF, LF, yF) => {
        if ("symbols" === LF || "off" === yF) return FF;
        const EF = FF.toUpperCase();
        return 1 === EF.length ? EF : FF
      };
    var UU = yF(12687),
      ZU = yF(12823);
    const pU = {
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
      uU = ["ON", "nameTag"],
      HU = FF => {
        const LF = FF.target instanceof HTMLTextAreaElement && !uU.includes(FF.kind);
        return xV(FF.page, "chat" === FF.kind ? ZU.g.length : 0, LF)
      },
      NU = FF => {
        const LF = FF.getBoundingClientRect(),
          yF = window.innerHeight,
          EF = LF.top + LF.height / 2 < yF / 2 ? "bottom" : "top",
          VF = "bottom" === EF ? yF - LF.bottom - 6 : LF.top - 6;
        return {
          placement: EF,
          maxHeightPx: Math.min(.46 * yF, Math.max(.3 * yF, VF))
        }
      },
      rU = FF => {
        (0, Iy.l)(FF) ? (0, Iy.d)().close(): (xE.noteChosenStop(FF), FF.blur())
      };
    class AU {
      constructor(FF) {
        this.host = FF, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(FF, LF) {
        this.phraseTexts = FF, this.phrasesFill = LF
      }
      pressKey(FF) {
        const LF = this.host.getState(),
          yF = HU(LF),
          EF = yF[FF.row][FF.col];
        this.host.setState({
          ...LF,
          focus: FF,
          preferredX: dV(yF, FF)
        }), "char" === EF.type ? this.typeChar(EF.char) : "command" === EF.type ? this.runCommand(EF.command) : this.sendPhrase(EF.phraseIndex)
      }
      runCommand(FF) {
        const LF = this.host.getState();
        switch (FF) {
          case "backspace":
            (0, jF.d)(LF.target);
            break;
          case "space":
            (0, jF.g)(LF.target, " ");
            break;
          case "newline":
            (0, jF.g)(LF.target, "\n");
            break;
          case "caretLeft":
            (0, jF.m)(LF.target, -1);
            break;
          case "caretRight":
            (0, jF.m)(LF.target, 1);
            break;
          case "shift": {
            const FF = performance.now();
            this.host.setState({
              ...LF,
              shift: yU(LF.shift, FF, this.lastShiftPressMs)
            }), this.lastShiftPressMs = FF;
            break
          }
          case "page":
          case "otherPage": {
            const yF = YV(LF.page, LF.accentsFirst)[FF];
            this.host.setState({
              ...LF,
              page: yF,
              focus: LU(HU({
                ...LF,
                page: yF
              }), LF.focus)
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
            (0, Iy.l)(LF.target) && (0, Iy.d)().selectNextChannel()
        }
      }
      submit() {
        var FF, LF;
        const {
          target: yF
        } = this.host.getState();
        this.host.hide(), (0, Iy.l)(yF) ? (0, Iy.d)().submit() : (xE.noteChosenStop(yF), null === (FF = (LF = (0, Iy.h)(yF)).submit) || void 0 === FF || FF.call(LF), document.activeElement === yF && yF.blur())
      }
      close() {
        const {
          target: FF
        } = this.host.getState();
        this.host.hide(), rU(FF)
      }
      typeChar(FF) {
        const {
          target: LF,
          page: yF,
          shift: EF
        } = this.host.getState();
        (0, jF.g)(LF, VU(FF, yF, EF)), this.host.setState({
          ...this.host.getState(),
          shift: EU(EF, FF)
        })
      }
      sendPhrase(FF) {
        if (this.phrasesFill) {
          const {
            target: LF
          } = this.host.getState(), yF = this.phraseTexts[FF];
          yF && (LF.setSelectionRange(0, LF.value.length), (0, jF.g)(LF, yF))
        } else ZU.j.claim(performance.now()) && (this.host.hide(), (0, Iy.d)().sendLine(this.phraseTexts[FF]))
      }
    }
    var CU = yF(12707);
    const JU = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      GU = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class eU {
      constructor(FF, LF) {
        this.host = FF, this.editor = LF, this.lastDirection = null, this.navRepeat = new JF.d((0, GF.c)(JU)), this.commandRepeats = new Map(hV.filter((FF => {
          let {
            repeats: LF
          } = FF;
          return LF
        })).map((FF => {
          let {
            command: LF
          } = FF;
          return [LF, (0, GF.c)(GU)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const FF of this.commandRepeats.values()) FF.reset()
      }
      onVisibleFrame(FF) {
        const LF = performance.now();
        for (const {
            command: VF,
            action: UF
          }
          of hV) {
          const yF = (0, NF.e)(UF),
            EF = this.commandRepeats.get(VF);
          if ((EF ? EF.update(FF.isHeld(yF), LF) : FF.wasPressed(yF)) && (this.editor.runCommand(VF), !this.host.getState().visible)) return
        }
        if (FF.wasPressed((0, NF.e)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const yF = this.readNavDirection(FF);
        this.lastDirection = yF;
        const EF = this.navRepeat.update(yF, LF);
        EF && this.navigate(EF)
      }
      onHiddenFrame(FF, LF) {
        var yF;
        if (FF.wasPressed((0, NF.e)("keyboardClose"))) return void rU(LF);
        const EF = (0, NF.e)("keyboardType");
        if (FF.wasPressed(EF)) return rF.d.consumeButton(EF), void this.host.open(LF);
        const VF = this.readNavDirection(FF),
          UF = null !== VF && VF !== this.lastDirection;
        if (this.lastDirection = VF, !UF || (0, Iy.l)(LF)) return;
        const ZF = (null === (yF = (0, uE.f)()) || void 0 === yF ? void 0 : yF.root.contains(LF)) || null !== LF.closest(".EntireInventoryWrapper");
        rU(LF), ZF && rF.d.handOffHeldInput()
      }
      navigate(FF) {
        const LF = this.host.getState();
        if ("Up" === FF && 0 === LF.focus.row && "chat" === LF.kind) return (0, Iy.d)().stepHistory(), void this.host.setState({
          ...LF
        });
        const yF = ((FF, LF, yF, EF) => {
          if ("Left" === yF || "Right" === yF) {
            const EF = FF[LF.row].length,
              VF = (LF.col + ("Right" === yF ? 1 : -1) + EF) % EF,
              UF = {
                row: LF.row,
                col: VF
              };
            return {
              pos: UF,
              preferredX: dV(FF, UF)
            }
          }
          const VF = (LF.row + ("Down" === yF ? 1 : -1) + FF.length) % FF.length;
          return {
            pos: {
              row: VF,
              col: FU(FF, VF, EF)
            },
            preferredX: EF
          }
        })(HU(LF), LF.focus, FF, LF.preferredX);
        this.host.setState({
          ...LF,
          focus: yF.pos,
          preferredX: yF.preferredX
        })
      }
      readNavDirection(FF) {
        for (const LF of JF.D)
          if (FF.isHeld(LF)) return LF;
        return (0, JF.fb)((0, JF.l)(FF.leftStick, (0, AF.h)().moveDeadzone))
      }
    }
    const bU = ["Up", "Down", "Left", "Right"],
      vU = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const QU = new class {
      constructor() {
        this.state = pU, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new AU(this), this.padInput = new eU(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(FF) {
        const LF = FF.visible !== this.state.visible;
        this.state = FF;
        for (const yF of this.listeners) yF();
        LF && HF.j.Hr(CU.d, FF.visible)
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      install() {
        const FF = rF.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, jF.k)(document.activeElement),
            onFrame: FF => {
              this.onFrame(FF)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: FF => bU.includes(FF) || !this.state.visible && FF === (0, NF.e)("keyboardType")
          }),
          LF = FF => {
            const LF = FF.target;
            (0, jF.k)(LF) && (LF === this.pendingChatInput || (0, CF.j)() ? this.open(LF) : this.state.visible && LF !== this.state.target && (this.ownedField = null, this.hide()))
          },
          yF = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          EF = FF => {
            FF.isTrusted && this.state.visible && (FF => !FF.repeat && !vU.has(FF.key) && !(0, UU.b)(FF.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(FF.key))(FF) && this.hide()
          },
          VF = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...NU(this.state.target)
            })
          };
        document.addEventListener("focusin", LF, !0), document.addEventListener("focusout", yF, !0), window.addEventListener("keydown", EF, !0), window.addEventListener("resize", VF);
        const UF = HF.j.subscribe(tV.d, (() => {
            this.openChat()
          })),
          ZF = HF.j.subscribe(CU.f, (FF => {
            this.openForField(FF)
          }));
        return () => {
          FF(), document.removeEventListener("focusin", LF, !0), document.removeEventListener("focusout", yF, !0), window.removeEventListener("keydown", EF, !0), window.removeEventListener("resize", VF), HF.j.unsubscribe(UF), HF.j.unsubscribe(ZF), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const FF = (0, Iy.d)();
        FF ? document.activeElement !== FF.input ? (this.clearPendingChat(), this.pendingChatInput = FF.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), FF.open()) : this.open(FF.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(FF) {
        (0, jF.k)(FF) ? (document.activeElement !== FF && FF.focus(), document.activeElement === FF && this.open(FF)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", FF)
      }
      open(FF) {
        var LF;
        if (this.clearPendingChat(), this.ownedField = FF, this.state.visible && this.state.target === FF) return;
        this.restoreInputMode(), (0, jF.q)(FF), this.savedInputMode = FF.getAttribute("inputmode"), FF.setAttribute("inputmode", "none");
        const yF = {
          ...pU,
          visible: !0,
          target: FF,
          kind: (0, Iy.l)(FF) ? "chat" : null !== (LF = (0, Iy.h)(FF).kind) && void 0 !== LF ? LF : null,
          accentsFirst: (EF = JV.f.get().getCurrentLanguageCode(), jV.has(EF)),
          ...NU(FF)
        };
        var EF;
        const VF = HU(yF),
          UF = ((FF, LF) => {
            for (let yF = 0; yF < FF.length; yF++) {
              const EF = FF[yF].findIndex((FF => "char" === FF.type && FF.char === LF));
              if (-1 !== EF) return {
                row: yF,
                col: EF
              }
            }
            return null
          })(VF, "q");
        this.padInput.reset(), this.setState({
          ...yF,
          focus: UF,
          preferredX: dV(VF, UF)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(pU))
      }
      onFrame(FF) {
        if (this.releaseLostField()) return;
        const LF = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(FF) : (0, jF.k)(LF) && this.padInput.onHiddenFrame(FF, LF)
      }
      releaseLostField() {
        const FF = this.ownedField;
        return !(null === FF || FF.isConnected && document.activeElement === FF) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: FF
        } = this.state;
        FF && (null === this.savedInputMode ? FF.removeAttribute("inputmode") : FF.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var MU = yF(12832),
      wU = yF(5620),
      aU = yF(1546);
    const RU = new Map(hV.map((FF => {
        let {
          command: LF,
          action: yF
        } = FF;
        return [LF, yF]
      }))),
      qU = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      gU = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        ON: "controller:keyboardTargetBookTitle"
      },
      fU = FF => {
        const LF = (() => {
          const [, FF] = (0, KF.useReducer)((FF => FF + 1), 0);
          return FF
        })();
        (0, KF.useEffect)((() => {
          if (!FF) return;
          const yF = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const VF of yF) FF.addEventListener(VF, LF);
          document.addEventListener("selectionchange", LF);
          const EF = new MutationObserver(LF);
          return EF.observe(FF, {
            attributeFilter: ["placeholder"]
          }), () => {
            EF.disconnect();
            for (const EF of yF) FF.removeEventListener(EF, LF);
            document.removeEventListener("selectionchange", LF)
          }
        }), [FF, LF])
      },
      tU = FF => {
        FF.preventDefault()
      },
      XU = FF => {
        "mouse" !== FF.pointerType && FF.preventDefault()
      },
      kU = () => {
        var FF;
        const {
          t: LF
        } = (0, VF.H)(), yF = (() => {
          const [FF, LF] = (0, KF.useState)(QU.getState());
          return (0, KF.useEffect)((() => QU.subscribe((() => {
            LF(QU.getState())
          }))), []), FF
        })(), EF = (0, CF.A)(), UF = (0, KF.useRef)(null);
        (0, AF.p)(), (0, CF.B)(), (0, KF.useEffect)((() => {
          const FF = QU.install(),
            LF = null;
          return () => {
            FF(), null === LF || void 0 === LF || LF()
          }
        }), []);
        const ZF = (0, MU.r)(),
          pF = yF.visible && "chat" === yF.kind ? yF.target : null;
        fU(pF);
        const uF = null !== (FF = null === pF || void 0 === pF ? void 0 : pF.value) && void 0 !== FF ? FF : "",
          HF = (0, ZU.e)(uF, uF.startsWith("/") ? (0, wU.h)() : [], ZU.g.length),
          rF = uF.startsWith("/"),
          JF = rF ? ZU.g.map(((FF, LF) => {
            var yF;
            return null !== (yF = HF[LF]) && void 0 !== yF ? yF : ""
          })) : ZF;
        if ((0, KF.useEffect)((() => {
            QU.editor.setPhraseRow(JF, rF)
          })), (0, KF.useEffect)((() => {
            const FF = UF.current;
            if (FF) return FF.addEventListener("touchstart", tU, {
              passive: !1
            }), () => {
              FF.removeEventListener("touchstart", tU)
            }
          }), [yF.visible]), !yF.visible) return null;
        const GF = HU(yF),
          eF = iV(GF),
          bF = FF => "char" === FF.type ? VU(FF.char, yF.page, yF.shift) : "phrase" === FF.type ? JF[FF.phraseIndex] : (FF => {
            switch (FF) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === yF.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return qU[YV(yF.page, yF.accentsFirst)[FF]];
              case "space":
                return LF("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return LF("chat" === yF.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(FF.command),
          vF = FF => {
            QU.editor.pressKey(FF)
          };
        return (0, hF.jsxs)(aU.d, {
          level: 3,
          ref: UF,
          className: mF()(Iy.q, "top" === yF.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: yF.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": GF.length,
            "--pad-keyboard-height": `${yF.maxHeightPx}px`
          },
          onPointerDown: XU,
          onMouseDown: tU,
          children: [(0, hF.jsx)(PU, {
            target: yF.target,
            label: yF.kind ? LF(gU[yF.kind]) : yF.target.placeholder || LF("controller:keyboardTargetText")
          }), (0, hF.jsx)("div", {
            className: "PadKeyboardRows",
            children: GF.map(((FF, LF) => (0, hF.jsx)("div", {
              className: mF()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === FF[0].type
              }),
              children: FF.map(((FF, VF) => {
                const UF = EF && yF.focus.row === LF && yF.focus.col === VF,
                  ZF = "command" === FF.type ? RU.get(FF.command) : void 0;
                return (0, hF.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: FF.width / eF * 100 + "%"
                  },
                  children: (0, hF.jsxs)(aU.d, {
                    level: 2,
                    className: mF()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: UF,
                      PadKeyboardKeyCommand: "command" === FF.type,
                      PadKeyboardKeyPhrase: "phrase" === FF.type,
                      PadKeyboardKeyActive: "command" === FF.type && "shift" === FF.command && "off" !== yF.shift,
                      PadKeyboardKeySubmit: "command" === FF.type && "submit" === FF.command
                    }),
                    role: "button",
                    onClick: () => {
                      vF({
                        row: LF,
                        col: VF
                      })
                    },
                    onTouchEnd: FF => {
                      var yF, EF;
                      FF.preventDefault(), yF = FF.changedTouches[0], EF = FF.currentTarget.getBoundingClientRect(), yF && yF.clientX >= EF.left && yF.clientX <= EF.right && yF.clientY >= EF.top && yF.clientY <= EF.bottom && vF({
                        row: LF,
                        col: VF
                      })
                    },
                    children: [(0, hF.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: bF(FF)
                    }), EF && ZF && (0, hF.jsx)(QV, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, NF.e)(ZF)
                    })]
                  })
                }, VF)
              }))
            }, LF)))
          })]
        })
      },
      PU = FF => {
        let {
          target: LF,
          label: yF
        } = FF;
        fU(LF);
        const EF = (0, KF.useRef)(null),
          VF = (0, KF.useRef)(null),
          UF = LF instanceof HTMLTextAreaElement;
        (0, KF.useLayoutEffect)((() => {
          const FF = EF.current,
            LF = VF.current;
          UF ? FF.scrollTop = LF.offsetTop - FF.clientHeight / 2 : FF.scrollLeft = LF.offsetLeft - FF.clientWidth / 2
        }));
        const {
          value: ZF,
          start: pF,
          end: uF
        } = (0, jF.r)(LF), HF = "password" === LF.type ? "\u2022".repeat(ZF.length) : ZF;
        return (0, hF.jsxs)(aU.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, hF.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: yF
          }), (0, hF.jsxs)("div", {
            ref: EF,
            className: mF()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: UF
            }),
            children: [(0, hF.jsx)("span", {
              children: HF.slice(0, pF)
            }), (0, hF.jsx)("span", {
              ref: VF,
              className: "PadKeyboardCaret"
            }), pF !== uF && (0, hF.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: HF.slice(pF, uF)
            }), (0, hF.jsx)("span", {
              children: HF.slice(uF)
            }), 0 === HF.length && LF.placeholder && LF.placeholder !== yF && (0, hF.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: LF.placeholder
            })]
          })]
        })
      };
    var nU = yF(1842),
      IU = yF(6397);
    const DU = function() {
        for (var FF = arguments.length, LF = new Array(FF), yF = 0; yF < FF; yF++) LF[yF] = arguments[yF];
        return LF.map(NF.e)
      },
      WU = (FF, LF) => {
        const yF = xy(FF);
        return yF ? [{
          glyphs: [yF],
          labelKey: LF
        }] : []
      },
      KU = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      cU = "--pad-hint-bar-clearance",
      mU = "[data-pad-hint-bar-avoid]",
      hU = FF => {
        const LF = [];
        for (const yF of FF)(0, iF.m)(yF) && LF.push(yF.getBoundingClientRect());
        return LF
      },
      zU = FF => {
        if (!FF) return null;
        const LF = (0, uE.f)(),
          yF = LF ? hU(((FF, LF) => {
            const yF = FF.closest(mU);
            return yF ? [yF] : ("popup" === LF ? document : FF).querySelectorAll(mU)
          })(LF.root, LF.layer.kind)) : [],
          EF = !LF || LF.root.hasAttribute("data-pad-shows-hud");
        if (((0, IU.i)(null === LF || void 0 === LF ? void 0 : LF.layer.kind, (0, IU.j)()) || EF) && yF.push(...hU(document.querySelectorAll(KU.join(",")))), 0 === yF.length) return null;
        const {
          width: VF,
          height: UF
        } = FF.getBoundingClientRect(), ZF = window.innerHeight - 8, pF = (0, IU.o)(ZF, {
          width: VF,
          height: UF
        }, window.innerWidth / 2, yF, 8);
        return pF === ZF ? null : Math.round(window.innerHeight - pF)
      },
      BU = FF => {
        const LF = document.documentElement.style,
          yF = FF ? `${Math.round(window.innerHeight-FF.getBoundingClientRect().top)}px` : "";
        LF.getPropertyValue(cU) !== yF && (yF ? LF.setProperty(cU, yF) : LF.removeProperty(cU))
      },
      oU = () => {
        const {
          t: FF
        } = (0, VF.H)(), {
          hideButtonHints: LF
        } = (0, AF.p)(), yF = (0, CF.A)(), [EF, UF] = (0, KF.useState)(!1), [ZF, HF] = (0, KF.useState)([]), [GF, eF] = (0, KF.useState)(null), bF = (0, KF.useRef)(null), vF = (0, KF.useRef)(null);
        (0, CV.f)(CU.d, (FF => {
          UF(FF)
        })), (0, CV.f)(IU.n, (() => {
          var FF;
          null === (FF = vF.current) || void 0 === FF || FF.call(vF)
        }));
        const QF = yF && !LF && !EF;
        return (0, KF.useEffect)((() => {
          if (!QF) return;
          let FF = null;
          const LF = () => {
            const LF = (() => {
                var FF;
                const LF = rF.d.getActiveConsumerName(),
                  yF = (0, IU.e)();
                if (yF) {
                  const FF = (0, NF.e)(yF),
                    LF = "emoteWheel" === yF && "wheel" === (0, AF.h)().emoteButton || !(0, JF.J)(rF.d.getLastFrame().values, FF) ? {
                      glyphs: DU("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [FF],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, NF.x)(FF)],
                    labelKey: "controller:wheelChoose"
                  }, LF, {
                    glyphs: DU("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const EF = (0, uE.f)();
                if (!EF || "focus" !== LF && "cursor" !== LF) return (0, IU.c)(NF.e);
                const VF = [],
                  UF = {
                    glyphs: DU("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  ZF = (0, SF.w)(EF.root),
                  pF = ZF ? !(0, iF.o)(ZF) : Boolean(EF.layer.close),
                  HF = !ZF && EF.layer.closeLabelKey ? EF.layer.closeLabelKey : UF.labelKey,
                  CF = pF ? [{
                    ...UF,
                    labelKey: HF
                  }] : [],
                  GF = Ky(EF.layer.kind) ? [{
                    glyphs: DU("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === LF) return VF.push({
                  glyphs: DU("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), VF.push({
                  glyphs: DU("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), VF.push(...CF), VF.push(...GF), VF.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), aE() && VF.push({
                  glyphs: DU("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), VF;
                const eF = xE.getFocused();
                eF && (0, tE.d)(eF) ? VF.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : eF && (0, SF.C)(eF) ? VF.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : VF.push({
                  glyphs: DU("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const bF = eF ? null === (FF = by(eF)) || void 0 === FF ? void 0 : FF.dataset.padSecondary : void 0;
                bF && VF.push({
                  glyphs: DU("menuSecondary"),
                  labelKey: bF
                }), VF.push(...null !== eF && void 0 !== eF && eF.closest("[data-pad-friends-column]") ? [UF] : CF), VF.push(...GF);
                const vF = "home" === EF.layer.kind;
                if (FE(EF.root) || !By(EF.root) && !LE(EF) ? vF && VF.push({
                    glyphs: DU("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : VF.push({
                    glyphs: DU("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), vF && (VF.push(...WU("inventory", "controller:menusFriends")), bF || VF.push({
                    glyphs: DU("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), VF.push(...WU("pause", "general:menu")), VF.push(...WU("leaderboard", "controller:menusNotifications"))), "inGame" === uF.b.get("gameState") && "popup" !== EF.layer.kind && (0, uy.q)()) {
                  const FF = (0, Ny.q)(Hy.e.stack()) && dy();
                  VF.push(...WU("leaderboard", FF ? "controller:menusLobby" : "controller:menusClose"))
                }
                return VF.push({
                  glyphs: DU("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), VF
              })(),
              yF = zU(bF.current),
              EF = ((FF, LF) => `${FF.map((FF=>`${FF.glyphs.join("+")}:${FF.labelKey}`)).join("|")}@${LF}`)(LF, yF);
            EF !== FF && (FF = EF, (0, pF.unstable_batchedUpdates)((() => {
              HF(LF), eF(yF)
            }))), BU(bF.current)
          };
          LF(), vF.current = LF;
          const yF = requestAnimationFrame(LF),
            EF = setInterval(LF, 150);
          return () => {
            vF.current = null, cancelAnimationFrame(yF), clearInterval(EF), BU(null)
          }
        }), [QF]), (0, KF.useLayoutEffect)((() => {
          if (!QF) return;
          if (0 === ZF.length) return void BU(null);
          const FF = zU(bF.current);
          FF === GF ? BU(bF.current) : eF(FF)
        }), [QF, ZF, GF]), QF && 0 !== ZF.length ? (0, hF.jsx)("div", {
          ref: bF,
          className: "PadButtonHintBar SmallTextBold",
          style: null === GF ? void 0 : {
            bottom: GF
          },
          "aria-hidden": !0,
          children: ZF.map((LF => (0, hF.jsxs)("div", {
            className: "PadButtonHint",
            children: [LF.glyphs.map((FF => (0, hF.jsx)(QV, {
              glyph: FF,
              className: "PadButtonHintGlyph"
            }, FF))), (0, hF.jsx)("span", {
              children: FF(LF.labelKey)
            })]
          }, LF.labelKey)))
        }) : null
      };
    var sU = yF(2384);
    const SU = [iF.c, "label", "[data-pad-slider]"].join(","),
      lU = "data-pad-cursor-probe",
      OU = FF => {
        var LF;
        const yF = (FF => {
          const LF = [];
          for (let EF = FF; EF && EF !== document.body && EF !== document.documentElement && (LF.push(EF), !(LF.length > 8)); EF = EF.parentElement);
          const yF = document.documentElement.classList.contains(CF.t) ? LF[LF.length - 1] : void 0;
          null === yF || void 0 === yF || yF.setAttribute(lU, "");
          try {
            return LF.map((FF => ({
              element: FF,
              cursor: getComputedStyle(FF).cursor
            })))
          } finally {
            null === yF || void 0 === yF || yF.removeAttribute(lU)
          }
        })(FF);
        if ("pointer" !== (null === (LF = yF[0]) || void 0 === LF ? void 0 : LF.cursor)) return null;
        let EF = 0;
        for (; EF + 1 < yF.length && "pointer" === yF[EF + 1].cursor;) EF++;
        return yF[EF].element
      },
      jU = (FF, LF, yF, EF) => {
        const VF = EF.root.contains(FF) ? EF.root : null;
        for (let UF = FF; UF && UF !== document.body && UF !== document.documentElement; UF = UF.parentElement) {
          if (UF instanceof HTMLElement && fF(UF, LF) && nF(UF, LF, yF)) return UF;
          if (UF === VF) break
        }
        return "home" === EF.layer.kind || "gamePage" === EF.layer.kind ? ((FF, LF) => {
          const yF = document.scrollingElement;
          return yF instanceof HTMLElement && ![document.documentElement, document.body].some((LF => {
            const yF = getComputedStyle(LF),
              EF = "y" === FF ? yF.overflowY : yF.overflowX;
            return "hidden" === EF || "clip" === EF
          })) && nF(yF, FF, LF) ? yF : null
        })(LF, yF) : null
      };
    const YU = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, GF.c)(JF.w), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const FF = rF.d.register({
              name: "cursor",
              isActive: () => "cursor" === RE(),
              onFrame: FF => {
                this.onFrame(FF)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: FF => (0, rF.f)(FF) || FF === (0, NF.e)("menuConfirm") && (0, SF.E)((0, CF.b)())
            }),
            LF = (0, uE.j)((FF => {
              const LF = FF.getRoot();
              LF && this.layerPoints.delete(LF), LF === this.layerRoot && (this.layerRoot = null)
            })),
            yF = HF.j.subscribe("appManagerUpdated|activeInputDevice", (FF => {
              "gamepad" !== FF && this.active && !this.hidden && this.hide()
            }));
          return () => {
            FF(), LF(), HF.j.unsubscribe(yF), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, CF.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Hr()
        }
        activate(FF) {
          this.active = !0, this.hidden = !1;
          const LF = QE();
          !LF || LF.root && LF.root !== FF.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(FF), this.jumpTo(LF.point))
        }
        jumpTo(FF) {
          this.state = {
            x: FF.x,
            y: FF.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Hr())
        }
        onFrame(FF) {
          const LF = (0, uE.f)();
          if (!LF) return;
          if (this.active || this.activate(LF), this.followPage(LF)) return;
          this.followLayer(LF);
          const yF = FF.wokeDevice ? (0, CF.b)() : null;
          if (yF && this.jumpTo(yF), !(0, CF.j)()) return void this.hide();
          const EF = (0, NF.e)("menuToggleCursor");
          if (FF.wasPressed(EF)) return rF.d.consumeButton(EF), void vE(this.getHandoff(null));
          if (this.handBackToFocus(FF)) return;
          const VF = (0, NF.e)("menuConfirm"),
            UF = (0, NF.e)("menuSecondary");
          if (FF.wasPressed((0, NF.e)("menuBack"))) return (0, SF.k)(LF.root) || (0, SF.f)(LF.root) || (0, uE.c)(), void this.Hr();
          if (VE(null, FF, LF)) return FF.wasReleased(VF) && this.press && (this.updateHit(!1), this.updateConfirm(FF, VF)), void this.Hr();
          if (document.pointerLockElement) return void this.hide();
          const ZF = qE() ? {
              x: 0,
              y: 0
            } : (FF => {
              const LF = (FF, LF) => (FF ? 1 : 0) - (LF ? 1 : 0);
              return {
                x: LF(FF.isHeld("Right"), FF.isHeld("Left")),
                y: LF(FF.isHeld("Down"), FF.isHeld("Up"))
              }
            })(FF),
            pF = (0, AF.h)().moveDeadzone,
            uF = ((FF, LF) => {
              const yF = (0, JF.l)(FF, MF(LF));
              return Math.hypot(yF.x, yF.y)
            })(FF.leftStick, pF) > 0 || 0 !== ZF.x || 0 !== ZF.y;
          if (this.hidden) {
            const LF = FF.wasPressed(VF),
              yF = FF.wasPressed(UF);
            if (!uF && !RF(FF.rightStick) && !LF && !yF && !FF.wokeDevice) return void this.Hr();
            if (this.hidden = !1, this.updateHit(!1), LF || yF) return LF && (this.press = {
              kind: "ignored"
            }, FF.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Hr()
          }
          this.movePendingPageStart(uF);
          const HF = this.getPoint();
          this.state = aF(this.state, {
            stick: FF.leftStick,
            moveDeadzone: pF,
            dpad: ZF,
            dtMs: FF.dtMs,
            cursorSpeedPercent: (0, AF.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const GF = this.state.x !== HF.x || this.state.y !== HF.y,
            eF = [VF, UF].some((LF => FF.wasPressed(LF) || FF.wasReleased(LF)));
          (GF || eF || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(GF), this.updateConfirm(FF, VF), this.updateSecondary(FF, UF), this.updateScroll(FF, LF), this.Hr()
        }
        followPage(FF) {
          const LF = "home" === FF.layer.kind || "gamePage" === FF.layer.kind,
            yF = this.page;
          if (this.page = LF ? {
              key: (0, uE.p)(FF.layer),
              root: FF.root
            } : null, !this.page || !yF || yF.root !== FF.root || yF.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(FF), "hybrid" === bE()) return JE = null, AE = null, GE.lock(), !0;
          const {
            key: EF
          } = this.page;
          return this.pendingPageStart = {
            root: FF.root,
            key: EF,
            returning: xE.notePageEnteredByCursor(EF),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(FF) {
          const LF = this.pendingPageStart;
          if (!LF) return;
          if (FF || LF.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const yF = LF.returning ? xE.recallStop(LF.root, LF.key) : null;
          if (!yF && LF.returning && performance.now() - LF.enteredAtMs < 1e3) return;
          const EF = null !== yF && void 0 !== yF ? yF : xE.pickInitial(LF.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: LF.enteredAtMs
          });
          EF && (this.pendingPageStart = null, this.jumpTo((0, SF.y)(EF)))
        }
        setLayer(FF) {
          this.layerRoot = FF.root, this.layerOrder = FF.order
        }
        followLayer(FF) {
          var LF;
          if (FF.root === this.layerRoot) return;
          null !== (LF = this.layerRoot) && void 0 !== LF && LF.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const yF = this.layerPoints.get(FF.root),
            EF = yF && FF.order <= this.layerOrder ? yF : xE.getLayerStartPoint(FF.root);
          this.setLayer(FF), this.jumpTo(EF)
        }
        getHandoff(FF) {
          var LF;
          return {
            point: this.getPoint(),
            element: null !== (LF = this.interactive) && void 0 !== LF ? LF : this.findDraggedSliderNearby(),
            direction: FF
          }
        }
        findDraggedSliderNearby() {
          const FF = this.draggedSlider;
          if (null === FF || void 0 === FF || !FF.isConnected) return null;
          const LF = FF.getBoundingClientRect(),
            {
              y: yF
            } = this.getPoint();
          return yF >= LF.top - 40 && yF <= LF.bottom + 40 ? FF : null
        }
        handBackToFocus(FF) {
          if (!qE()) return !1;
          const LF = JF.D.find((LF => FF.wasPressed(LF)));
          return !!LF && (yF = this.getHandoff(LF), JE = NE(yF), AE = null, GE.lock(), rF.d.handOffHeldInput(), !0);
          var yF
        }
        getAssistContext() {
          const FF = this.interactive;
          if (null === FF || void 0 === FF || !FF.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const LF = FF.getBoundingClientRect();
          if (LF.width > .4 * window.innerWidth || LF.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const yF = (0, AF.h)().cursorMagnetism && !(0, sU.g)(FF) && !FF.closest("[data-pad-slider]"),
            EF = this.magnet && this.magnet !== FF && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : LF;
          return {
            overInteractive: !0,
            magnetTarget: yF ? {
              x: EF.left + EF.width / 2,
              y: EF.top + EF.height / 2
            } : null
          }
        }
        updateHit(FF) {
          this.lastHitTestMs = performance.now();
          const LF = this.getPoint(),
            yF = document.elementFromPoint(LF.x, LF.y),
            EF = yF && !(0, bF.q)(yF) && (FF => {
              var LF;
              const yF = (0, uE.f)();
              return !(yF && !yF.root.contains(FF) && !FF.closest(".tooltip-container")) || !(null !== (LF = document.getElementById("root")) && void 0 !== LF && LF.contains(FF))
            })(yF) ? yF : null;
          if (EF !== this.hit) return (0, SF.s)(this.hit, EF, LF), this.hit = EF, void this.setInteractive(EF ? (FF => {
            const LF = FF.closest(SU);
            if (LF) {
              var yF, EF;
              const FF = null !== (yF = null === (EF = LF.parentElement) || void 0 === EF ? void 0 : EF.closest("[data-pad-focusable]")) && void 0 !== yF ? yF : LF;
              return (0, iF.o)(FF) ? {
                element: null,
                magnet: null
              } : {
                element: FF,
                magnet: LF
              }
            }
            const VF = OU(FF);
            return {
              element: VF,
              magnet: VF
            }
          })(EF) : {
            element: null,
            magnet: null
          });
          FF && EF && (0, SF.s)(EF, EF, LF)
        }
        setInteractive(FF) {
          let {
            element: LF,
            magnet: yF
          } = FF;
          this.interactive = LF, this.magnet = yF
        }
        clearHover() {
          this.hit && (0, SF.s)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const FF = this.hit;
          if (!FF || (0, SF.C)(FF)) return {
            kind: "ignored"
          };
          const LF = (0, tE.d)(FF),
            yF = FF.closest("[data-pad-slider]");
          return LF && yF ? {
            kind: "slider",
            slider: yF,
            adjuster: LF
          } : ((0, SF.u)(FF, this.getPoint()), {
            kind: "pointer",
            target: FF
          })
        }
        applySliderFraction(FF) {
          var LF;
          const yF = FF.slider.getBoundingClientRect(),
            EF = yF.height > yF.width,
            VF = null === (LF = FF.slider.querySelector("[data-pad-slider-handle]")) || void 0 === LF ? void 0 : LF.getBoundingClientRect(),
            UF = VF ? EF ? VF.height : VF.width : 0,
            ZF = (EF ? yF.height : yF.width) - UF;
          if (ZF <= 0) return;
          const pF = EF ? yF.bottom - UF / 2 - this.state.y : this.state.x - yF.left - UF / 2;
          FF.adjuster.setFraction(Math.max(0, Math.min(1, pF / ZF)))
        }
        updateConfirm(FF, LF) {
          FF.wasPressed(LF) && (this.press = FF.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const yF = this.press;
          if (!yF) return;
          if (FF.isHeld(LF)) return "slider" === yF.kind && this.applySliderFraction(yF), void this.updateRepeat();
          this.press = null;
          const EF = this.repeated;
          if (this.endRepeat(), !FF.wasReleased(LF)) return void this.endPressWithoutClick(yF);
          const VF = this.getPoint(),
            UF = this.hit;
          if ("slider" === yF.kind && yF.adjuster.endDrag(), "pointer" === yF.kind) {
            const FF = null !== UF && void 0 !== UF ? UF : yF.target.isConnected ? yF.target : null;
            FF && (0, SF.v)(FF, VF);
            const LF = UF && yF.target.isConnected && !EF ? ((FF, LF) => {
              for (let yF = FF; yF; yF = yF.parentElement)
                if (yF.contains(LF)) return yF;
              return null
            })(yF.target, UF) : null;
            LF && (xE.noteCursorActivation(LF), (0, bF.h)(LF, new MouseEvent("click", (0, SF.J)(VF, 0, 0))), (0, SF.h)(LF), (0, SF.H)(LF) && (0, SF.G)(LF))
          }
        }
        beginRepeat() {
          var FF, LF, yF;
          const EF = null !== (FF = null === (LF = this.hit) || void 0 === LF ? void 0 : LF.closest("[data-pad-repeat]")) && void 0 !== FF ? FF : null;
          this.repeatStop = EF, this.repeatKey = null !== (yF = null === EF || void 0 === EF ? void 0 : EF.getAttribute("data-pad-repeat")) && void 0 !== yF ? yF : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const FF = this.repeatStop;
          if (!FF) return;
          const LF = this.hit;
          FF.isConnected && !(0, iF.o)(FF) && FF.getAttribute("data-pad-repeat") === this.repeatKey && LF && FF.contains(LF) ? FF.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, xE.noteCursorActivation(FF), (0, bF.h)(FF, new MouseEvent("click", (0, SF.J)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(FF) {
          "slider" === FF.kind && FF.adjuster.endDrag(), "pointer" === FF.kind && FF.target.isConnected && (0, SF.v)(FF.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(FF, LF) {
          FF.wasPressed(LF) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !FF.isHeld(LF) && (this.secondaryArmed = !1, FF.wasReleased(LF) && this.hit && (0, SF.o)(this.hit, this.getPoint(), 2))
        }
        updateScroll(FF, LF) {
          const yF = qF(FF.rightStick, FF.dtMs);
          if (0 === yF.x && 0 === yF.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + yF.x,
            y: this.scrollRemainder.y + yF.y
          };
          const EF = Math.trunc(this.scrollRemainder.x),
            VF = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - EF,
            y: this.scrollRemainder.y - VF
          };
          const UF = this.hit;
          if (!UF) return;
          let ZF = !1;
          if (0 !== VF) {
            const FF = jU(UF, "y", VF > 0 ? 1 : -1, LF);
            FF && (FF.scrollBy({
              top: VF,
              behavior: "instant"
            }), ZF = !0)
          }
          if (0 !== EF) {
            const FF = jU(UF, "x", EF > 0 ? 1 : -1, LF);
            FF && (FF.scrollBy({
              left: EF,
              behavior: "instant"
            }), ZF = !0)
          }
          ZF && (this.lastHitTestMs = -1 / 0)
        }
        Hr() {
          OF.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      xU = () => {
        const FF = (0, KF.useMemo)((() => new oF), []),
          LF = (0, CF.A)();
        return (0, KF.useEffect)((() => {
          if (!LF) return;
          let yF = 0,
            EF = {
              of: null,
              atMs: 0,
              list: []
            };
          const VF = document.getElementsByClassName(gE),
            UF = FF => {
              for (const LF of [...VF]) LF !== FF && LF.classList.remove(gE)
            },
            ZF = () => {
              var LF;
              yF = requestAnimationFrame(ZF);
              const VF = (() => {
                const FF = xE.getFocused();
                if (xE.isActive() && null !== FF && void 0 !== FF && FF.isConnected) return FF;
                const LF = YU.getHighlighted();
                return null !== LF && void 0 !== LF && LF.isConnected ? LF : null
              })();
              UF(VF), VF && !VF.classList.contains(gE) && VF.classList.add(gE);
              const pF = null !== (LF = null === VF || void 0 === VF ? void 0 : VF.closest("[data-pad-reticle-box]")) && void 0 !== LF ? LF : VF;
              FF.show(pF ? ((FF, LF) => {
                let yF = FF.left,
                  EF = FF.top,
                  VF = FF.right,
                  UF = FF.bottom;
                for (const ZF of LF) {
                  if (!ZF) continue;
                  const FF = DF(ZF);
                  yF = Math.max(yF, FF.left), EF = Math.max(EF, FF.top), VF = Math.min(VF, FF.right), UF = Math.min(UF, FF.bottom)
                }
                return VF <= yF || UF <= EF ? null : {
                  left: yF,
                  top: EF,
                  width: VF - yF,
                  height: UF - EF
                }
              })(pF.getBoundingClientRect(), (FF => {
                const LF = performance.now();
                return (EF.of !== FF || LF - EF.atMs > 500) && (EF = {
                  of: FF,
                  atMs: LF,
                  list: [tF(FF, "y"), tF(FF, "x")]
                }), EF.list
              })(pF)) : null)
            };
          return yF = requestAnimationFrame(ZF), () => {
            cancelAnimationFrame(yF), UF(null), FF.hide()
          }
        }), [LF, FF]), (0, hF.jsx)(sF, {
          placer: FF,
          className: "PadFocusRing"
        })
      },
      TU = (FF, LF) => {
        FF.style.transform = `translate3d(${LF.x}px, ${LF.y}px, 0)`, FF.classList.toggle("Visible", LF.visible), FF.classList.toggle("Pressed", LF.pressed)
      },
      iU = () => {
        const FF = (0, KF.useRef)(null);
        return (0, KF.useEffect)((() => {
          const LF = OF.subscribe((LF => {
            FF.current && TU(FF.current, LF)
          }));
          return FF.current && TU(FF.current, OF.get()), LF
        }), []), (0, hF.jsx)("div", {
          ref: FF,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, hF.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      dU = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      FZ = "PadOverThirdParty",
      LZ = new Set(dU.map((FF => FF.id))),
      yZ = () => {
        const FF = dU.map((FF => {
            let {
              id: LF,
              find: yF,
              startSelectors: EF
            } = FF;
            return (0, uE.l)({
              id: LF,
              kind: "popup",
              getRoot: () => {
                const FF = yF(),
                  LF = FF ? ((FF, LF) => {
                    var yF;
                    for (const EF of LF) {
                      const LF = FF.querySelector(EF);
                      if (LF) return LF
                    }
                    return null !== (yF = [...FF.querySelectorAll("button")].find((FF => !FF.matches(".fc-cta-consent")))) && void 0 !== yF ? yF : null
                  })(FF, EF) : null;
                if (FF && LF && !LF.hasAttribute("data-pad-default-focus")) {
                  for (const LF of FF.querySelectorAll("[data-pad-default-focus]")) LF.removeAttribute("data-pad-default-focus");
                  for (const LF of FF.querySelectorAll("[data-pad-hint-bar-avoid]")) LF.removeAttribute("data-pad-hint-bar-avoid");
                  LF.setAttribute("data-pad-default-focus", ""), ((FF, LF) => {
                    let yF = FF;
                    for (let EF = FF.parentElement; EF && LF.contains(EF) && !(EF.getBoundingClientRect().height >= window.innerHeight / 2); EF = EF.parentElement) yF = EF;
                    return yF
                  })(LF, FF).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return FF
              },
              close: null,
              memoryKey: null
            })
          })),
          LF = document.documentElement,
          yF = ZF.e.onFrame((() => {
            const FF = (0, CF.j)() ? (0, uE.f)() : null,
              yF = !!FF && (EF = FF.layer, LZ.has(EF.id));
            var EF;
            LF.classList.contains(FZ) !== yF && LF.classList.toggle(FZ, yF)
          }));
        return () => {
          for (const LF of FF) LF();
          yF(), LF.classList.remove(FZ)
        }
      },
      EZ = "PadLargePointer",
      VZ = () => {
        (0, KF.useEffect)((() => {
          const FF = (0, bF.n)(document.body),
            LF = xE.install(),
            yF = YU.install(),
            EF = yZ();
          return () => {
            FF(), LF(), yF(), EF()
          }
        }), []);
        const {
          largePointer: FF
        } = (0, AF.p)(), LF = (0, nU.D)() && FF;
        return (0, KF.useEffect)((() => {
          if (LF) return document.documentElement.classList.add(EZ), () => {
            document.documentElement.classList.remove(EZ)
          }
        }), [LF]), (0, pF.createPortal)((0, hF.jsxs)(hF.Fragment, {
          children: [(0, hF.jsx)(oU, {}), (0, hF.jsx)(xU, {}), (0, hF.jsx)(iU, {})]
        }), document.body)
      };
    var UZ = yF(12839),
      ZZ = yF(12865),
      pZ = yF(12853);
    yF(12910);
    const uZ = (FF, LF) => {
        const [yF, EF] = (0, KF.useState)(!1), [VF, UF] = (0, KF.useState)(null), ZF = (0, KF.useRef)(null), pF = (0, KF.useCallback)((FF => {
          ZF.current = FF, UF(FF)
        }), []), uF = (0, KF.useCallback)((() => {
          EF(!1), pF(null)
        }), [pF]), NF = (0, KF.useCallback)((() => {
          EF(!0)
        }), []), rF = (0, KF.useCallback)(((FF, LF) => {
          pF((0, pZ.E)(FF, LF, ZF.current))
        }), [pF]);
        return (0, KF.useLayoutEffect)((() => (LF(yF), (0, IU.t)(FF, yF), HF.j.Hr(IU.n), () => {
          LF(!1), (0, IU.t)(FF, !1), HF.j.Hr(IU.n)
        })), [yF, FF, LF]), (0, CV.f)("appManagerUpdated|activeInputDevice", (FF => {
          "gamepad" !== FF && uF()
        })), (0, CV.f)("appManagerUpdated|gameState", (FF => {
          "inGame" !== FF && uF()
        })), (0, CV.f)("appManagerUpdated|menuStack", (() => {
          (0, uy.p)() && uF()
        })), {
          open: yF,
          picked: VF,
          pickedRef: ZF,
          show: NF,
          aim: rF,
          close: uF
        }
      },
      HZ = FF => {
        let {
          className: LF,
          slotCount: yF,
          picked: EF,
          slotLabel: VF,
          renderSlot: UF,
          centre: ZF,
          maskedSlot: pF
        } = FF;
        const uF = Array.from({
          length: yF
        }, ((FF, LF) => LF));
        return (0, hF.jsx)("div", {
          className: mF()("EmoteWheelOverlay PadRadialWheel", LF),
          children: (0, hF.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * pZ.r + "rem",
              height: 2 * pZ.r + "rem"
            },
            children: [(0, hF.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${pZ.p} ${pZ.p}`,
              children: [uF.map((FF => (0, hF.jsx)("path", {
                d: (0, pZ.v)(FF, yF, pZ.i, pZ.l, pZ.m),
                className: mF()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: FF === EF
                }),
                "aria-label": VF(FF),
                "data-replay-mask-text": (null === pF || void 0 === pF ? void 0 : pF(FF)) || void 0
              }, FF))), (0, hF.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: pZ.i,
                cy: pZ.i,
                r: pZ.m
              }), (0, hF.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: pZ.i,
                cy: pZ.i,
                r: pZ.l
              }), null !== EF && (0, hF.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, pZ.v)(EF, yF, pZ.i, pZ.l, pZ.m)
              })]
            }), uF.map((FF => {
              const LF = (0, pZ.C)(FF, yF);
              return (0, hF.jsx)("div", {
                className: mF()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: FF === EF
                }),
                style: {
                  left: `calc(50% + ${pZ.e*Math.cos(LF)}rem)`,
                  top: `calc(50% + ${pZ.e*Math.sin(LF)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === pF || void 0 === pF ? void 0 : pF(FF)) || void 0,
                children: UF(FF)
              }, FF)
            })), (0, hF.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: ZF
            })]
          })
        })
      },
      NZ = ZU.g.length,
      rZ = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = uZ("chat", Wy.o), yF = (0, MU.r)(), EF = (0, MU.n)(), UF = FF => void 0 !== EF[ZU.g[FF]];
        return (0, CV.f)(Wy.m, (() => {
          LF.open || (0, UZ.h)() || (0, ZZ.t)() || "inGame" !== uF.b.get("gameState") || (0, uy.p)() || !(0, Iy.d)() || LF.show()
        })), (0, CV.f)(Wy.e, (FF => {
          LF.open && LF.aim(FF, NZ)
        })), (0, CV.f)(Wy.j, (() => {
          var FF;
          if (!LF.open) return;
          const EF = LF.pickedRef.current;
          null !== EF ? ZU.j.claim(performance.now()) && (LF.close(), null === (FF = (0, Iy.d)()) || void 0 === FF || FF.sendLine(yF[EF])) : LF.close()
        })), (0, CV.f)(Wy.h, LF.close), LF.open ? (0, hF.jsx)(HZ, {
          className: "QuickChatWheel",
          slotCount: NZ,
          picked: LF.picked,
          slotLabel: FF => yF[FF],
          renderSlot: FF => yF[FF],
          maskedSlot: UF,
          centre: null === LF.picked ? FF("controller:quickChatPick") : (0, hF.jsx)("span", {
            "data-replay-mask-text": UF(LF.picked) || void 0,
            children: yF[LF.picked]
          })
        }) : null
      },
      AZ = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = uZ("actionButton", ZZ.v), [yF, EF] = (0, KF.useState)([]);
        if ((0, CV.f)(ZZ.n, (FF => {
            LF.open || (0, UZ.h)() || (0, Wy.b)() || "inGame" !== uF.b.get("gameState") || (0, uy.p)() || (EF(FF), LF.show())
          })), (0, CV.f)(ZZ.e, (FF => {
            LF.open && LF.aim(FF, yF.length)
          })), (0, CV.f)(ZZ.l, (() => {
            if (!LF.open) return;
            const FF = LF.pickedRef.current;
            LF.close(), null !== FF && HF.j.Hr(ZZ.r, yF[FF])
          })), (0, CV.f)(ZZ.i, LF.close), !LF.open) return null;
        const UF = null !== LF.picked ? yF[LF.picked] : null;
        return (0, hF.jsx)(HZ, {
          className: "ActionWheel",
          slotCount: yF.length,
          picked: LF.picked,
          slotLabel: LF => {
            const EF = yF[LF];
            return "reload" === EF.kind ? FF("controller:gameplayReload") : "customButton" === EF.kind ? EF.description || EF.icon : "touchButton" === EF.kind && "string" === typeof EF.label ? EF.label : ""
          },
          renderSlot: FF => (0, hF.jsx)(wV, {
            action: yF[FF]
          }),
          centre: UF ? (0, hF.jsx)(wV, {
            action: UF
          }) : FF("controller:actionWheelPick")
        })
      };
    var CZ = yF(104);
    const JZ = () => ((0, KF.useEffect)((() => {
        var FF, LF;
        const yF = (0, bF.n)(document.getElementById("root")),
          EF = (0, CF.d)(),
          VF = (() => {
            const FF = [HF.j.subscribe(dE.e, (() => {
                EV("blockBreak")
              })), HF.j.subscribe("damagedByOtherPlayer", (0, iE.i)((() => {
                EV("damage")
              }))), HF.j.subscribe("yourAttackHit", (0, iE.i)((FF => {
                let {
                  hitSelf: LF
                } = FF;
                LF || EV("hit")
              })))],
              LF = ZF.e.onActivePadChanged((FF => {
                FF && EV("connect")
              }));
            return () => {
              for (const LF of FF) HF.j.unsubscribe(LF);
              LF()
            }
          })(),
          UF = (() => {
            const FF = new HV({
              getVisitId: uV.getVisitSessionId,
              peekVisitId: uV.peekVisitSessionId,
              readReportedVisitId: () => {
                const FF = pV.j.getItem(NV);
                return "string" === typeof FF ? FF : null
              },
              writeReportedVisitId: FF => {
                pV.j.setItem(NV, FF)
              },
              isPadActive: CF.j,
              getPadFamily: () => {
                var FF, LF;
                return null !== (FF = null === (LF = ZF.e.getActivePad()) || void 0 === LF ? void 0 : LF.family) && void 0 !== FF ? FF : null
              },
              canReport: UV.isBloxdGa4Ready,
              getInputType: ZV.c,
              br: UV.logControllerUsedToGtag
            });
            let LF = 0,
              yF = null;
            const EF = VF => {
                null === yF && ("notReady" !== FF.check(VF) || null !== yF || LF >= 20 || (LF++, yF = setTimeout((() => {
                  yF = null, EF(!1)
                }), 3e3)))
              },
              VF = HF.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                EF(!0)
              })),
              UF = (0, uV.onVisitStarted)((() => {
                LF = 0, EF(!0)
              }));
            return () => {
              HF.j.unsubscribe(VF), UF(), null !== yF && clearTimeout(yF)
            }
          })(),
          pF = ZF.e.onFrame(((FF, LF, yF) => {
            const EF = (0, CF.q)(FF, yF);
            rF.d.dispatch(FF, LF, EF)
          }));
        let NF = null !== (FF = null === (LF = ZF.e.getActivePad()) || void 0 === LF ? void 0 : LF.family) && void 0 !== FF ? FF : null;
        const JF = ZF.e.onActivePadChanged((FF => {
            var LF, yF;
            (rF.d.reset(), (0, CF.w)(), HF.j.Hr(ZF.b, FF), (null !== (LF = null === FF || void 0 === FF ? void 0 : FF.family) && void 0 !== LF ? LF : null) !== NF) && (NF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.family) && void 0 !== yF ? yF : null, HF.j.Hr(AF.e, (0, AF.h)()));
            !FF && (0, CF.j)() && (0, CF.z)(uF.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          GF = () => {
            "visible" !== document.visibilityState && rF.d.clear()
          },
          eF = () => {
            rF.d.clear()
          };
        document.addEventListener("visibilitychange", GF), window.addEventListener("blur", eF), ZF.e.start(), (0, VV.k)();
        const vF = null;
        return () => {
          yF(), EF(), VF(), UF(), pF(), JF(), document.removeEventListener("visibilitychange", GF), window.removeEventListener("blur", eF), ZF.e.stop(), null === vF || void 0 === vF || vF()
        }
      }), []), (0, hF.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, hF.jsx)(XV, {}), (0, hF.jsx)(cV, {}), (0, hF.jsx)(mV, {}), (0, hF.jsx)(kU, {}), (0, hF.jsx)(VZ, {}), (0, hF.jsx)(rZ, {}), (0, hF.jsx)(AZ, {})]
      })),
      GZ = () => CZ.featureFlags.useControllerSupport ? (0, hF.jsx)(JZ, {}) : null;
    var eZ = yF(12237),
      bZ = yF(12916);
    const vZ = new Set(VV.h),
      QZ = FF => `${bZ.i}${(0,AF.j)()}/${FF}`,
      MZ = FF => {
        if (!(0, bZ.f)(FF)) return null;
        const [LF, yF] = FF.slice(bZ.i.length).split("/");
        return (0, eZ.d)(LF) && vZ.has(yF) ? (0, VV.d)(LF, yF) : null
      };
    var wZ = yF(12918);
    const aZ = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, CF.A)(), {
          gameState: yF,
          isUiHidden: EF
        } = (0, uF.k)(["gameState", "isUiHidden"]), {
          hideButtonHints: UF,
          sneakMode: ZF
        } = (0, AF.p)(), [pF, HF] = (0, KF.useState)(wZ.d);
        return (0, CV.f)(tV.u, HF), LF && !EF && "inGame" === yF && pF ? (0, hF.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!UF && (0, hF.jsx)(QV, {
            glyph: (0, NF.e)("toggle" === ZF ? "sneak" : "sneakToggle")
          }), (0, hF.jsx)("span", {
            children: FF("controller:gameplaySneaking")
          })]
        }) : null
      },
      RZ = 12,
      qZ = FF => {
        let {
          trigger: LF,
          className: yF,
          children: EF
        } = FF;
        const VF = (0, KF.useRef)(null);
        return (0, KF.useEffect)((() => {
          let FF = 0;
          const yF = tF(LF, "y"),
            EF = () => {
              FF = requestAnimationFrame(EF);
              const UF = VF.current;
              if (!UF || null === LF || void 0 === LF || !LF.isConnected) return;
              const {
                left: ZF,
                top: pF
              } = function(FF, LF, yF) {
                let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const UF = FF.left + FF.width / 2,
                  ZF = Math.max(RZ, yF.width - RZ - LF.width),
                  pF = Math.min(Math.max(UF - LF.width / 2, RZ), ZF),
                  uF = yF.height - EF;
                let HF = 0,
                  NF = uF;
                if (VF) {
                  const FF = Math.max(0, VF.top),
                    EF = Math.min(uF, VF.bottom);
                  EF - FF >= Math.max(yF.height / 2, LF.height + 24) && (HF = FF, NF = EF)
                }
                const rF = FF.top + FF.height / 2 < (HF + NF) / 2 ? NF - RZ - LF.height : HF + RZ;
                return {
                  left: pF,
                  top: Math.max(RZ, rF)
                }
              }(LF.getBoundingClientRect(), {
                width: UF.offsetWidth,
                height: UF.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(cU)) || 0, null !== yF && void 0 !== yF && yF.isConnected ? yF.getBoundingClientRect() : null);
              UF.style.transform = `translate3d(${Math.round(ZF)}px, ${Math.round(pF)}px, 0)`, UF.style.visibility = "visible"
            };
          return EF(), () => {
            cancelAnimationFrame(FF)
          }
        }), [LF]), (0, hF.jsx)("div", {
          ref: VF,
          className: yF,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: EF
        })
      };
    var gZ = yF(1824),
      fZ = yF(12925),
      tZ = yF(1936),
      XZ = yF(4276),
      kZ = yF(12928),
      PZ = yF(12931);
    const nZ = {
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
      IZ = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, CF.A)(), yF = (0, fZ.e)(), EF = (0, DV.j)("_tasks"), UF = (0, DV.j)("_availableLeaderboards");
        if (!LF) return null;
        const ZF = (FF => {
          let {
            hasShop: LF,
            hasTasksOrLeaderboards: yF,
            canInvite: EF
          } = FF;
          const VF = [];
          return LF && VF.push("shop"), yF && VF.push("tasks"), EF && VF.push("invite"), VF.push("leave"), VF
        })({
          hasShop: yF,
          hasTasksOrLeaderboards: !(!EF && !UF),
          canInvite: (0, XZ.d)()
        });
        return (0, hF.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: ZF.map((LF => {
            const {
              icon: yF,
              labelKey: EF
            } = nZ[LF], VF = "leave" === LF ? tZ.I : tZ.d;
            return (0, hF.jsx)(VF, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (FF => {
                  switch (FF) {
                    case "shop":
                      return HF.j.Hr(PZ.h), void Hy.e.openPage(py.m.SHOP);
                    case "tasks":
                      return void Hy.e.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, XZ.i)();
                    case "leave":
                      (0, kZ.d)()
                  }
                })(LF)
              },
              children: (0, hF.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, hF.jsx)(gZ.b, {
                  name: yF
                }), (0, hF.jsx)("span", {
                  children: FF(EF)
                })]
              })
            }, LF)
          }))
        })
      };
    var DZ = yF(2611);
    const WZ = JF.C,
      KZ = ["forward", "backward", "left", "right", "sprint"],
      cZ = FF => FF.ctrlKey || FF.altKey || "Alt" === FF.key || "ArrowUp" === FF.key || "ArrowDown" === FF.key || "Tab" === FF.code || "/" === FF.key || "Slash" === FF.code;
    class mZ {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(JF.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(FF) {
        this.armed = FF
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || LF ? !FF.repeat && this.swallowedKeys.delete(FF.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(FF.code),
          continues: !1
        } : "Escape" === FF.key || FF.repeat && !this.swallowedKeys.has(FF.code) ? {
          swallow: !1,
          continues: !1
        } : yF ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(FF.code), {
          swallow: !0,
          continues: (0, CF.g)(FF)
        })
      }
      onKeyUp(FF) {
        return this.swallowedKeys.delete(FF.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const VF = (0, JF.s)(FF.values, this.previousHeld),
          UF = null === yF ? -1 : (0, JF.n)(yF),
          ZF = UF >= 0 && VF[UF] && !this.previousHeld[UF],
          pF = VF.some(((FF, LF) => FF && !this.previousHeld[LF] && LF !== UF)),
          uF = Math.hypot(FF.leftStick.x, FF.leftStick.y) >= WZ,
          HF = Math.hypot(FF.rightStick.x, FF.rightStick.y) >= WZ,
          NF = uF && !this.leftStickWasPressed || HF && !this.rightStickWasPressed;
        this.previousHeld = VF, this.leftStickWasPressed = uF, this.rightStickWasPressed = HF;
        let rF = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, rF = !0);
        const AF = !LF && ZF && !EF,
          CF = !AF && this.armed && !LF && (pF || NF);
        return (AF || CF) && (this.consumeNextFrame = !0, this.consumeAfterContinue = CF, rF = !0), {
          continues: CF,
          back: AF,
          consumeHeld: rF
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const hZ = new Set([...DZ.l, ...DZ.D]),
      zZ = FF => ((FF, LF, yF) => {
        const EF = Object.keys(LF).filter((EF => !yF.has(EF) && LF[EF].includes(FF)));
        return EF.length > 0 && EF.every((FF => KZ.includes(FF)))
      })(FF, DZ.x, hZ),
      BZ = (FF, LF, yF) => {
        const EF = new mZ,
          VF = FF => {
            if (!FF.isTrusted) return;
            const {
              swallow: yF,
              continues: VF
            } = EF.onKeyDown(FF, !(0, CF.E)(FF) || (0, TE.j)() || (0, uy.p)(), zZ(FF.code));
            yF && (FF.stopImmediatePropagation(), cZ(FF) && FF.preventDefault()), VF && ((0, CF.z)("keyboardMouse"), LF())
          },
          UF = FF => {
            FF.isTrusted && EF.onKeyUp(FF) && (FF.stopImmediatePropagation(), cZ(FF) && FF.preventDefault())
          },
          pF = () => {
            EF.forgetKeys()
          };
        window.addEventListener("keydown", VF, !0), window.addEventListener("keyup", UF, !0), window.addEventListener("blur", pF);
        const uF = ZF.e.onFrame((FF => {
            const VF = rF.d.getActiveConsumerName(),
              UF = yF(),
              ZF = UF ? (0, NF.e)("menuBack") : null,
              pF = null !== VF && "gameplay" !== VF,
              {
                continues: uF,
                back: HF,
                consumeHeld: JF
              } = EF.onPadFrame(FF, pF, ZF, (0, CF.n)(FF));
            if (JF) {
              const FF = (0, AF.h)().swapSticks ? "right" : "left";
              rF.d.consumeAllHeld(EF.consumeLeavesMoveStick() ? FF : null)
            }
            HF ? null === UF || void 0 === UF || UF() : uF && LF()
          })),
          HF = (0, TE.n)(`pressToContinue:${FF}`, (() => EF.blocksGameplay()));
        return {
          setArmed: FF => {
            EF.setArmed(FF)
          },
          dispose: () => {
            window.removeEventListener("keydown", VF, !0), window.removeEventListener("keyup", UF, !0), window.removeEventListener("blur", pF), uF(), HF()
          }
        }
      };
    var oZ = yF(10365),
      sZ = yF(6406),
      SZ = yF(5245),
      lZ = yF(12244);
    const OZ = FF => {
        let {
          text: LF
        } = FF;
        return (0, hF.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: LF
        })
      },
      jZ = FF => {
        let {
          label: LF,
          hint: yF,
          options: EF,
          value: UF,
          onChange: ZF
        } = FF;
        const {
          t: pF
        } = (0, VF.H)();
        return (0, hF.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, hF.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, hF.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, hF.jsx)("div", {
                className: "SliderText",
                children: LF
              }), yF && (0, hF.jsx)("div", {
                className: "ControllerSettingsHint",
                children: yF
              })]
            }), (0, hF.jsx)(SZ.b, {
              options: EF.map((FF => ({
                label: "label" in FF ? FF.label : pF(FF.labelKey),
                value: FF.value
              }))),
              value: UF,
              onChange: FF => {
                ZF(FF.value)
              }
            })]
          })
        })
      },
      YZ = FF => {
        let {
          settingKey: LF,
          label: yF,
          range: EF,
          format: VF
        } = FF;
        const UF = (0, AF.p)();
        return (0, hF.jsx)(oZ.i, {
          name: yF,
          min: EF.min,
          max: EF.max,
          step: EF.step,
          padStep: EF.step,
          initValue: UF[LF],
          format: VF,
          onChange: FF => {
            (0, AF.n)({
              [LF]: (0, lZ.x)(FF, EF)
            })
          }
        })
      };
    var xZ = yF(12939),
      TZ = yF(12946);
    const iZ = FF => FF instanceof DOMException && ("SecurityError" === FF.name || "NotAllowedError" === FF.name),
      dZ = FF => {
        const [LF] = [...FF.controllers].sort(((FF, LF) => TZ.n[FF] - TZ.n[LF]));
        return TZ.m[LF]
      },
      Fp = FF => {
        (0, xZ.e)().allowPhoneMotion().catch((LF => {
          FF && iZ(LF) ? FF() : console.warn("Could not enable the motion sensor", LF)
        }))
      },
      Lp = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      yp = FF => {
        let {
          status: LF
        } = FF;
        const {
          t: yF
        } = (0, VF.H)(), [EF, UF] = (0, KF.useState)(null), ZF = `${LF.controllers.join(",")}|${LF.phoneMotion}`;
        (0, KF.useEffect)((() => {
          UF(null)
        }), [ZF]);
        const pF = () => {
          (0, xZ.e)().connectController().then((FF => {
            UF(FF > 0 ? "openFailed" : null)
          })).catch((FF => {
            iZ(FF) ? UF("needsClick") : console.warn("Could not connect motion controller", FF)
          }))
        };
        if (LF.hidSupported) {
          let FF = yF("controller:settingsGyroConnectHint");
          return "needsClick" === EF ? FF = yF("controller:settingsGyroConnectNeedsClick") : "openFailed" === EF ? FF = yF("controller:settingsGyroOpenFailed") : LF.controllers.length > 0 && (FF = yF("controller:settingsGyroConnected", {
            name: dZ(LF)
          })), (0, hF.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, hF.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, hF.jsx)("div", {
                className: "ControllerSettingsHint",
                children: FF
              }), (0, hF.jsx)(tZ.d, {
                onClick: pF,
                children: yF("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === LF.phoneMotion) return (0, hF.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, hF.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === EF && (0, hF.jsx)("div", {
              className: "ControllerSettingsHint",
              children: yF("controller:settingsGyroAllowNeedsTap")
            }), (0, hF.jsx)(tZ.d, {
              onClick: () => {
                Fp((() => {
                  UF("needsTap")
                }))
              },
              children: yF("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const uF = Lp[LF.phoneMotion];
        return uF ? (0, hF.jsx)("div", {
          className: "ControllerSettingsHint",
          children: yF(uF)
        }) : null
      },
      Ep = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, AF.p)(), yF = (0, xZ.h)(), EF = (0, CF.B)(), UF = !yF.hidSupported && yF.phoneSupported && !yF.padConnected, ZF = (yF.hidSupported || yF.phoneSupported) && !UF, pF = (0, NF.e)("pause");
        return (0, hF.jsxs)(hF.Fragment, {
          children: [(0, hF.jsx)(OZ, {
            text: FF("controller:settingsGyro")
          }), UF && (0, hF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsGyroPhoneNeedsController")
          }), !ZF && !UF && (0, hF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF(yF.hidBlocked || yF.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), ZF && (0, hF.jsx)(oZ.e, {
            label: FF(yF.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: LF.gyroAiming,
            onClick: FF => {
              var LF, yF;
              (0, AF.n)({
                gyroAiming: FF
              });
              const EF = null === (LF = null === (yF = navigator.userActivation) || void 0 === yF ? void 0 : yF.isActive) || void 0 === LF || LF;
              if (!FF || !EF) return;
              const VF = (0, xZ.e)(),
                UF = VF.getStatus();
              UF.hidSupported ? VF.connectControllerIfNoneGranted().catch((FF => {
                console.warn("Motion controller picker unavailable", FF)
              })) : "needsPermission" === UF.phoneMotion && Fp()
            },
            circleInfoText: FF(yF.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), ZF && yF.hidSupported && (0, hF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsGyroSteamHint")
          }), ZF && LF.gyroAiming && (0, hF.jsxs)(hF.Fragment, {
            children: [(0, hF.jsx)(yp, {
              status: yF
            }), (0, hF.jsx)(YZ, {
              settingKey: "gyroSensitivity",
              label: FF("controller:settingsGyroSensitivity"),
              range: lZ.W,
              format: lZ.N
            }), (0, hF.jsx)(jZ, {
              label: FF("controller:settingsGyroActivation"),
              hint: "aiming" === LF.gyroActivation && (0, hF.jsx)(sZ.e, {
                text: FF("controller:settingsGyroAimingHint", {
                  button: sZ.f
                }),
                glyph: (0, NF.e)("use")
              }),
              options: lZ.S,
              value: LF.gyroActivation,
              onChange: FF => {
                (0, AF.n)({
                  gyroActivation: FF
                })
              }
            }), "button" === LF.gyroActivation && (0, hF.jsx)(jZ, {
              label: FF("controller:settingsGyroButton"),
              hint: FF("controller:settingsGyroButtonHint"),
              options: lZ.t.filter((FF => FF !== pF || FF === LF.gyroButton)).map((FF => ({
                label: vV(EF, FF),
                value: FF
              }))),
              value: LF.gyroButton,
              onChange: FF => {
                (0, AF.n)({
                  gyroButton: FF
                })
              }
            })]
          })]
        })
      };
    var Vp = yF(2194);
    const Up = () => {
      const {
        t: FF
      } = (0, VF.H)(), LF = (0, AF.p)(), yF = (0, CF.B)();
      return (0, hF.jsxs)(hF.Fragment, {
        children: [(0, hF.jsx)(OZ, {
          text: FF("controller:settingsAccessibility")
        }), (0, hF.jsx)(oZ.e, {
          label: FF("controller:settingsSwapConfirmBack"),
          checked: (0, NF.H)(LF.swapConfirmBack, yF),
          onClick: FF => {
            (0, AF.n)({
              swapConfirmBack: FF === (0, NF.H)(null, yF) ? null : FF
            }), Vp.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: FF("controller:settingsSwapConfirmBackInfo")
        }), (0, hF.jsx)(jZ, {
          label: FF("controller:settingsButtonRepeat"),
          hint: FF("controller:settingsButtonRepeatHint"),
          options: lZ.r,
          value: LF.buttonRepeat,
          onChange: FF => {
            (0, AF.n)({
              buttonRepeat: FF
            })
          }
        }), (0, hF.jsx)(jZ, {
          label: FF("controller:settingsTapHoldTime"),
          hint: FF("controller:settingsTapHoldTimeHint"),
          options: lZ.Ab,
          value: LF.tapHoldTime,
          onChange: FF => {
            (0, AF.n)({
              tapHoldTime: FF
            })
          }
        }), (0, hF.jsx)(jZ, {
          label: FF("controller:settingsEmoteButton"),
          hint: FF("wheel" === LF.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: lZ.G,
          value: LF.emoteButton,
          onChange: FF => {
            (0, AF.n)({
              emoteButton: FF
            })
          }
        }), (0, hF.jsx)(jZ, {
          label: FF("controller:settingsAttackMode"),
          hint: FF("toggle" === LF.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: lZ.p,
          value: LF.attackMode,
          onChange: FF => {
            (0, AF.n)({
              attackMode: FF
            })
          }
        }), (0, hF.jsx)(oZ.e, {
          label: FF("controller:settingsLargePointer"),
          checked: LF.largePointer,
          onClick: FF => {
            (0, AF.n)({
              largePointer: FF
            })
          },
          circleInfoText: FF("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Zp = yF(12950);
    const pp = new class {
        constructor(FF) {
          this.router = FF, this.current = null
        }
        claim(FF, LF) {
          const yF = this.current;
          yF && (this.current = null, yF.release(), yF.onTakenOver());
          const EF = this.router.register({
              ...FF,
              name: "capture"
            }),
            VF = {
              release: EF,
              onTakenOver: LF
            };
          return this.current = VF, () => {
            this.current === VF && (this.current = null), EF()
          }
        }
      }(rF.d),
      Hp = FF => {
        (0, KF.useEffect)((() => {
          if (!FF) return;
          const LF = FF();
          let yF = !1;
          const EF = () => {
              yF || (yF = !0, LF.onEnd())
            },
            VF = pp.claim({
              isActive: () => !yF,
              onFrame: FF => {
                LF.onFrame(FF, EF)
              }
            }, EF),
            UF = void 0 === LF.timeoutMs ? void 0 : window.setTimeout(EF, LF.timeoutMs),
            ZF = FF => {
              "Escape" === FF.key && (FF.preventDefault(), FF.stopPropagation(), EF())
            };
          return window.addEventListener("keydown", ZF, !0), () => {
            yF = !0, VF(), window.clearTimeout(UF), window.removeEventListener("keydown", ZF, !0)
          }
        }), [FF])
      },
      Np = FF => {
        let {
          row: LF,
          capturing: yF,
          onCapture: EF,
          holdFillRef: UF,
          onRebind: ZF,
          swapped: pF
        } = FF;
        const {
          t: uF
        } = (0, VF.H)();
        if ("fixed" === LF.kind) return (0, hF.jsx)(aU.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, hF.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, hF.jsx)("div", {
              className: "ControlName",
              children: uF(LF.labelKey)
            }), (0, hF.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, hF.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, hF.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, hF.jsx)(QV, {
                    glyph: "move" === LF.stick ? (0, NF.q)() : (0, NF.n)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: HF
        } = LF, rF = (0, NF.e)(HF), AF = (0, NF.g)(HF), CF = rF !== AF && (0, NF.c)(HF, AF);
        return (0, hF.jsxs)(aU.d, {
          level: 2,
          surface: "panel",
          className: mF()("ControlRow PadControlRow", {
            Capturing: yF
          }),
          children: [(0, hF.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, hF.jsx)("div", {
              className: "ControlName",
              children: uF(lZ.j[HF])
            }), (0, hF.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!yF && (0, hF.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, hF.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    EF(HF)
                  },
                  children: (0, hF.jsx)(QV, {
                    glyph: rF
                  })
                }), CF && (0, hF.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: uF("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    ZF(HF, AF)
                  },
                  children: (0, hF.jsx)(gZ.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), yF && (0, hF.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, hF.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, hF.jsx)("span", {
                    children: uF("controller:settingsCapturePrompt")
                  }), (0, hF.jsx)("div", {
                    ref: UF,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, hF.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    EF(null)
                  },
                  children: "\xd7"
                })]
              }), yF && (0, hF.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, hF.jsx)(sZ.e, {
                  text: uF((0, NF.c)(HF, (0, NF.e)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: sZ.f
                  }),
                  glyph: (0, NF.e)("menuBack")
                })
              })]
            })]
          }), pF.map((FF => (0, hF.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, hF.jsx)(sZ.e, {
              text: uF("controller:settingsSwapNotice", {
                action: uF(lZ.j[FF]),
                button: sZ.f
              }),
              glyph: (0, NF.e)(FF)
            })
          }, FF))), yF && (0, hF.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${lZ.v}ms`
            }
          })]
        })
      },
      rp = [],
      Ap = FF => {
        let {
          layoutSetting: LF
        } = FF;
        const {
          t: yF
        } = (0, VF.H)(), EF = (0, AF.p)();
        (0, CF.B)();
        const UF = (0, KF.useRef)(null),
          [ZF, pF] = (0, KF.useState)(null),
          uF = (0, KF.useCallback)(((FF, LF) => {
            const yF = (0, AF.h)().bindings;
            (0, NF.D)(FF, LF);
            const EF = (0, NF.t)(yF, FF);
            pF(EF.length > 0 ? {
              action: FF,
              swapped: EF
            } : null)
          }), []),
          [HF, GF] = ((FF, LF) => {
            const [yF, EF] = (0, KF.useState)(null), VF = (0, KF.useMemo)((() => yF ? () => {
              const VF = (0, NF.e)("menuBack"),
                UF = new lZ.d(VF, (0, NF.e)("menuConfirm"), (FF => (0, NF.c)(yF, FF)));
              return {
                onFrame: (EF, ZF) => {
                  var pF;
                  const uF = EF.frame.timestampMs,
                    HF = UF.update({
                      ...EF,
                      isDown: FF => (0, JF.J)(EF.frame.values, FF)
                    }, uF);
                  null === (pF = FF.current) || void 0 === pF || pF.style.setProperty("width", 100 * UF.getBindHoldProgress(uF) + "%"), HF && ("bind" === HF.kind ? (rF.d.consumeButton(HF.button), LF(yF, HF.button)) : rF.d.consumeButton(VF), ZF())
                },
                onEnd: () => {
                  EF(null)
                },
                timeoutMs: lZ.v
              }
            } : null), [yF, FF, LF]);
            return Hp(VF), [yF, EF]
          })(UF, uF),
          eF = FF => {
            FF && pF(null), GF(FF)
          };
        (0, KF.useEffect)((() => {
          if (!ZF) return;
          const FF = window.setTimeout((() => {
            pF(null)
          }), lZ.xb);
          return () => {
            window.clearTimeout(FF)
          }
        }), [ZF]);
        const bF = !EF.swapSticks && 0 === Object.keys(EF.bindings).length;
        return (0, hF.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, hF.jsx)("div", {
            className: "SliderText",
            children: yF("controller:settingsRemap")
          }), (0, hF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: yF("controller:settingsRemapHint")
          }), (0, hF.jsx)(tZ.I, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: bF,
            onClick: () => {
              eF(null), pF(null), (0, NF.E)()
            },
            children: yF("controller:settingsResetAll")
          }), LF, lZ.ob.map(((FF, LF) => (0, hF.jsx)(Zp.e, {
            title: yF(FF.titleKey),
            defaultOpen: 0 === LF,
            children: FF.rows.map((FF => (0, hF.jsx)(Np, {
              row: FF,
              capturing: "action" === FF.kind && FF.action === HF,
              onCapture: eF,
              holdFillRef: UF,
              onRebind: uF,
              swapped: "action" === FF.kind && (null === ZF || void 0 === ZF ? void 0 : ZF.action) === FF.action ? ZF.swapped : rp
            }, "action" === FF.kind ? FF.action : FF.labelKey)))
          }, FF.titleKey)))]
        })
      },
      Cp = FF => {
        let {
          deadzone: LF,
          dotRef: yF,
          labelKey: EF
        } = FF;
        const {
          t: UF
        } = (0, VF.H)();
        return (0, hF.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, hF.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, hF.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * LF + "%",
                height: 100 * LF + "%"
              }
            }), (0, hF.jsx)("div", {
              ref: yF,
              className: "ControllerTesterDot"
            })]
          }), (0, hF.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: UF(EF)
          })]
        })
      },
      Jp = (FF, LF, yF, EF) => {
        var VF;
        FF && (FF.style.left = 50 + 50 * Math.max(-1, Math.min(1, LF.x)) + "%", FF.style.top = 50 + 50 * Math.max(-1, Math.min(1, LF.y)) + "%", null === (VF = FF.parentElement) || void 0 === VF || VF.classList.toggle("Active", EF || Math.hypot(LF.x, LF.y) > yF))
      },
      Gp = FF => {
        const LF = {
            deadzone: FF.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          yF = {
            deadzone: FF.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return FF.swapSticks ? {
          left: yF,
          right: LF
        } : {
          left: LF,
          right: yF
        }
      },
      ep = () => {
        const {
          t: FF
        } = (0, VF.H)(), LF = (() => {
          const [FF, LF] = (0, KF.useState)((() => ZF.e.getActivePad()));
          return (0, CV.f)(ZF.b, (() => {
            LF(ZF.e.getActivePad())
          })), FF
        })(), yF = Gp((0, AF.p)()), EF = (0, KF.useRef)(null), UF = (0, KF.useRef)(null), pF = (0, KF.useRef)([]), uF = (0, KF.useRef)(null), HF = (0, KF.useRef)(null), [CF, GF] = (FF => {
          const [LF, yF] = (0, KF.useState)(!1), EF = (0, KF.useMemo)((() => LF ? () => {
            const LF = (0, NF.e)("menuBack"),
              EF = new lZ.h;
            return {
              onFrame: (yF, VF) => {
                var UF;
                const ZF = EF.update({
                  pressed: yF.wasPressed(LF),
                  held: yF.isHeld(LF)
                }, yF.frame.timestampMs);
                null === (UF = FF.current) || void 0 === UF || UF.style.setProperty("width", 100 * ZF + "%"), ZF >= 1 && (rF.d.consumeButton(LF), VF())
              },
              onEnd: () => {
                yF(!1)
              }
            }
          } : null), [LF, FF]);
          return Hp(EF), [LF, yF]
        })(UF);
        (0, KF.useEffect)((() => {
          const FF = FF => {
            for (const yF of JF.V) {
              const LF = (0, JF.n)(yF),
                EF = pF.current[LF];
              if (!EF) continue;
              const VF = FF.values[LF];
              EF.classList.toggle("Pressed", VF >= JF.C), (0, JF.K)(LF) && EF.style.setProperty("--trigger-fill", `${Math.round(100*VF)}%`)
            }
            const LF = Gp((0, AF.h)());
            Jp(uF.current, FF.leftStick, LF.left.deadzone, FF.values[(0, JF.n)("LS")] >= JF.C), Jp(HF.current, FF.rightStick, LF.right.deadzone, FF.values[(0, JF.n)("RS")] >= JF.C)
          };
          return LF || FF((0, JF.y)()), ZF.e.onFrame(FF)
        }), [LF]), (0, KF.useEffect)((() => {
          LF || GF(!1)
        }), [LF, GF]), (0, KF.useEffect)((() => {
          var FF;
          CF && (null === (FF = EF.current) || void 0 === FF || FF.scrollIntoView({
            block: "nearest"
          }))
        }), [CF]);
        const eF = lZ.jb.find((FF => FF.value === (null === LF || void 0 === LF ? void 0 : LF.family)));
        return (0, hF.jsxs)("div", {
          ref: EF,
          className: mF()("SettingBox ControllerTester", {
            Testing: CF
          }),
          children: [(0, hF.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, hF.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [LF && (0, hF.jsx)("div", {
                children: FF("controller:settingsTesterFamily", {
                  family: eF ? FF(eF.labelKey) : LF.family
                })
              }), LF && (0, hF.jsx)("div", {
                className: "ControllerTesterPadId",
                children: LF.id
              }), !LF && (0, hF.jsx)("div", {
                children: FF("controller:settingsTesterNoPad")
              })]
            }), (LF || CF) && (0, hF.jsx)(tZ.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                GF(!CF)
              },
              children: FF(CF ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), LF && !CF && (0, hF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsTesterHint")
          }), CF && (0, hF.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, hF.jsx)(sZ.e, {
              text: FF("controller:settingsTesterTesting", {
                button: sZ.f
              }),
              glyph: (0, NF.e)("menuBack")
            }), (0, hF.jsx)("div", {
              ref: UF,
              className: "ControllerTesterExitFill"
            })]
          }), (0, hF.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, hF.jsx)(Cp, {
              deadzone: yF.left.deadzone,
              dotRef: uF,
              labelKey: yF.left.labelKey
            }), (0, hF.jsx)("div", {
              className: "ControllerTesterButtons",
              children: JF.V.map((FF => {
                const yF = (0, JF.n)(FF);
                return (0, hF.jsx)(aU.d, {
                  level: 2,
                  ref: FF => {
                    pF.current[yF] = FF
                  },
                  className: (0, JF.K)(yF) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, hF.jsx)(QV, {
                    glyph: FF,
                    family: null === LF || void 0 === LF ? void 0 : LF.family
                  })
                }, FF)
              }))
            }), (0, hF.jsx)(Cp, {
              deadzone: yF.right.deadzone,
              dotRef: HF,
              labelKey: yF.right.labelKey
            })]
          })]
        })
      },
      bp = (0, KF.memo)((function() {
        const {
          t: FF
        } = (0, VF.H)(), LF = (0, AF.p)(), [yF, EF] = (0, KF.useState)(!1);
        return (0, KF.useEffect)((() => {
          if (!yF) return;
          const FF = window.setTimeout((() => {
            EF(!1)
          }), lZ.xb);
          return () => {
            window.clearTimeout(FF)
          }
        }), [yF]), (0, hF.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, hF.jsx)(OZ, {
            text: FF("controller:settingsLook")
          }), (0, hF.jsx)(YZ, {
            settingKey: "lookSensitivityX",
            label: FF("controller:settingsLookSensitivityX"),
            range: lZ.qb,
            format: lZ.P
          }), (0, hF.jsx)(YZ, {
            settingKey: "lookSensitivityY",
            label: FF("controller:settingsLookSensitivityY"),
            range: lZ.qb,
            format: lZ.P
          }), (0, hF.jsx)(YZ, {
            settingKey: "aimLookSensitivity",
            label: FF("controller:settingsAimLookSensitivity"),
            range: lZ.n,
            format: lZ.P
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsLookCurve"),
            hint: FF("controller:settingsLookCurveHint"),
            options: lZ.hb,
            value: LF.lookCurve,
            onChange: FF => {
              (0, AF.n)({
                lookCurve: FF
              })
            }
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsInvertLookX"),
            checked: LF.invertLookX,
            onClick: FF => {
              (0, AF.n)({
                invertLookX: FF
              })
            }
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsInvertLookY"),
            checked: LF.invertLookY,
            onClick: FF => {
              (0, AF.n)({
                invertLookY: FF
              })
            }
          }), (0, hF.jsx)(YZ, {
            settingKey: "lookDeadzone",
            label: FF("controller:settingsLookDeadzone"),
            range: lZ.F,
            format: lZ.K
          }), (0, hF.jsx)(Ep, {}), (0, hF.jsx)(OZ, {
            text: FF("controller:settingsMovement")
          }), (0, hF.jsx)(YZ, {
            settingKey: "moveDeadzone",
            label: FF("controller:settingsMoveDeadzone"),
            range: lZ.F,
            format: lZ.K
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsAutoSprint"),
            checked: LF.autoSprint,
            onClick: FF => {
              (0, AF.n)({
                autoSprint: FF
              })
            },
            circleInfoText: FF("controller:settingsAutoSprintInfo")
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsSneak"),
            options: lZ.ub,
            value: LF.sneakMode,
            onChange: FF => {
              (0, AF.n)({
                sneakMode: FF
              })
            }
          }), (0, hF.jsx)(OZ, {
            text: FF("controller:settingsButtons")
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsPromptFamily"),
            options: lZ.jb,
            value: LF.promptFamily,
            onChange: FF => {
              (0, AF.n)({
                promptFamily: FF
              })
            }
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsHideButtonHints"),
            checked: LF.hideButtonHints,
            onClick: FF => {
              (0, AF.n)({
                hideButtonHints: FF
              })
            }
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsVibration"),
            checked: LF.vibration,
            onClick: FF => {
              (0, AF.n)({
                vibration: FF
              }), FF && EV("preview")
            }
          }), (0, hF.jsx)(YZ, {
            settingKey: "cursorSpeed",
            label: FF("controller:settingsCursorSpeed"),
            range: lZ.B,
            format: lZ.P
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsCursorMagnetism"),
            checked: LF.cursorMagnetism,
            onClick: FF => {
              (0, AF.n)({
                cursorMagnetism: FF
              })
            }
          }), (0, hF.jsx)(oZ.e, {
            label: FF("controller:settingsMenuBackToCategories"),
            checked: LF.menuBackToCategories,
            onClick: FF => {
              (0, AF.n)({
                menuBackToCategories: FF
              })
            }
          }), (0, hF.jsx)(Ap, {
            layoutSetting: (0, hF.jsxs)(hF.Fragment, {
              children: [NF.d.map((yF => (0, hF.jsx)(oZ.e, {
                label: FF(lZ.ab[yF]),
                checked: (0, NF.z)(yF, LF),
                onClick: FF => {
                  EF(!(0, NF.K)(yF, FF))
                }
              }, yF))), yF && (0, hF.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: FF("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, hF.jsx)(Up, {}), (0, hF.jsx)(OZ, {
            text: FF("controller:settingsAlternatives")
          }), (0, hF.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FF("controller:settingsAlternativesHint")
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsMenuNavigation"),
            hint: FF("controller:settingsMenuNavigationHint"),
            options: lZ.ib,
            value: LF.menuNavigation,
            onChange: FF => {
              (0, AF.n)({
                menuNavigation: FF
              })
            }
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsInventoryNavigation"),
            hint: FF("controller:settingsInventoryNavigationHint"),
            options: lZ.Z,
            value: LF.inventoryNavigation,
            onChange: FF => {
              (0, AF.n)({
                inventoryNavigation: FF
              })
            }
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsQuickChat"),
            hint: FF("controller:settingsQuickChatHint"),
            options: lZ.kb,
            value: LF.quickChat,
            onChange: FF => {
              (0, AF.n)({
                quickChat: FF
              })
            }
          }), (0, hF.jsx)(jZ, {
            label: FF("controller:settingsLeaderboardButton"),
            hint: FF("controller:settingsLeaderboardButtonHint"),
            options: lZ.eb,
            value: LF.leaderboardButton,
            onChange: FF => {
              (0, AF.n)({
                leaderboardButton: FF
              })
            }
          }), (0, hF.jsx)(OZ, {
            text: FF("controller:settingsTester")
          }), (0, hF.jsx)(ep, {})]
        })
      }));
    (0, VF.d)(EF);
    for (const ap of (0, UF.o)()) ap.connected ? ZF.e.handleConnectionEvent(ap) : ZF.e.handleDisconnectionEvent(ap);
    const vp = () => null !== ZF.e.getActivePad(),
      Qp = () => Vy.getState(),
      Mp = () => Vy.isSteppingSlots(),
      wp = (FF, LF) => {
        const yF = xE.getFocused();
        xE.isActive() && yF && FF.contains(yF) && xE.setFocus(LF, {
          scroll: !1
        })
      }
  },
  12199: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      c: () => HF
    });
    var EF = yF(1889),
      VF = yF(1882);
    const UF = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      ZF = "28de",
      pF = new Set(["1205"]),
      uF = (FF, LF) => {
        const yF = (0, EF.d)(FF);
        if ((null === yF || void 0 === yF ? void 0 : yF.vendor) === ZF) return pF.has(yF.product) ? "steamdeck" : "xbox";
        if (yF && UF[yF.vendor]) return UF[yF.vendor];
        if ((0, VF.c)(FF)) return "nintendo";
        const uF = `${FF} ${null!==LF&&void 0!==LF?LF:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(uF) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(uF) ? "nintendo" : /steam deck/.test(uF) ? "steamdeck" : "xbox"
      },
      HF = FF => {
        var LF;
        return (null === (LF = (0, EF.d)(FF)) || void 0 === LF ? void 0 : LF.vendor) === ZF
      }
  },
  12256: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF,
      f: () => pF
    });
    var EF = yF(12195);
    const VF = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      UF = new Set(["capture", "gameplay"]),
      ZF = ["Up", "Down", "Left", "Right"],
      pF = FF => ZF.includes(FF),
      uF = .25;
    const HF = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(EF.R).fill(!1), this.previousHeld = new Array(EF.R).fill(!1), this.consumedButtons = new Array(EF.R).fill(!1), this.suppressedReleases = new Array(EF.R).fill(!1), this.wakeOwned = new Array(EF.R).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, EF.y)()
      }
      register(FF) {
        return this.consumers.has(FF.name) && console.warn(`Controller consumer "${FF.name}" registered twice; the newer one replaces it.`), this.consumers.set(FF.name, FF), () => {
          var LF;
          this.consumers.get(FF.name) === FF && (this.activeName === FF.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (LF = this.peek) || void 0 === LF ? void 0 : LF.over) === FF.name && (this.peek = null), this.consumers.delete(FF.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(FF) {
        return this.held[(0, EF.n)(FF)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(EF.R).fill(!1), this.previousHeld = new Array(EF.R).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, EF.y)()
      }
      dispatch(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = FF, this.previousHeld = this.held, this.held = (0, EF.s)(FF.values, this.previousHeld);
        for (let UF = 0; UF < EF.R; UF++) this.suppressedReleases[UF] = !this.held[UF] && this.consumedButtons[UF], this.held[UF] || (this.consumedButtons[UF] = !1), this.wakeOwned[UF] && (this.held[UF] ? (this.consumedButtons[UF] = !0, this.wakeOwned[UF] = !1) : FF.values[UF] < EF.Q && (this.wakeOwned[UF] = !1));
        Math.hypot(FF.leftStick.x, FF.leftStick.y) < uF && (this.leftStickConsumed = !1), Math.hypot(FF.rightStick.x, FF.rightStick.y) < uF && (this.rightStickConsumed = !1);
        const VF = this.pickActive();
        if ((null === VF || void 0 === VF ? void 0 : VF.name) !== this.activeName) {
          var ZF, pF, HF, NF, rF, AF;
          const FF = this.activeName,
            LF = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            yF = null !== (ZF = null === VF || void 0 === VF || null === (pF = VF.peek) || void 0 === pF ? void 0 : pF.call(VF)) && void 0 !== ZF ? ZF : null,
            UF = null === FF && !!yF && !(null === (HF = this.consumers.get(yF.over)) || void 0 === HF || !HF.onPeekFrame),
            uF = yF && (yF.over === FF || UF) ? yF : null,
            CF = null !== this.peek && this.peek.over === (null === VF || void 0 === VF ? void 0 : VF.name) ? this.peek : null;
          this.deactivateCurrent(null !== uF, null !== CF), this.activeName = null !== (NF = null === VF || void 0 === VF ? void 0 : VF.name) && void 0 !== NF ? NF : null, null === FF || this.handOffPending || this.consumeAllHeld();
          const JF = null === (rF = null !== uF && void 0 !== uF ? uF : CF) || void 0 === rF ? void 0 : rF.stick;
          "left" === JF && LF.left ? this.leftStickConsumed = !1 : "right" === JF && LF.right && (this.rightStickConsumed = !1), this.peek = uF, VF || null === FF ? VF && (null === (AF = this.idleResume) || void 0 === AF ? void 0 : AF.name) === VF.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: FF,
            left: LF.left && this.leftStickConsumed,
            right: LF.right && this.rightStickConsumed
          }, VF && (this.idleResume = null);
          for (let VF = 0; VF < EF.R; VF++) this.previousHeld[VF] && !this.held[VF] && (this.suppressedReleases[VF] = !0)
        }
        var CF, JF;
        (this.handOffPending = !1, VF) && (yF && !UF.has(VF.name) && this.consumeWakePress(VF), VF.onFrame(this.buildInput(FF, LF, yF)), this.peek && (null === (CF = this.consumers.get(this.peek.over)) || void 0 === CF || null === (JF = CF.onPeekFrame) || void 0 === JF || JF.call(CF, this.buildInput(FF, LF, !1, this.peek.stick))))
      }
      consumeWakePress(FF) {
        for (let VF = 0; VF < EF.R; VF++) {
          var LF, yF;
          const UF = EF.V[VF];
          (null !== (LF = null === (yF = FF.wakePressActs) || void 0 === yF ? void 0 : yF.call(FF, UF)) && void 0 !== LF ? LF : ZF.includes(UF)) || (this.held[VF] ? this.consumedButtons[VF] = !0 : this.lastFrame.values[VF] >= EF.N && (this.wakeOwned[VF] = !0))
        }
      }
      pickActive() {
        for (const FF of VF) {
          const LF = this.consumers.get(FF);
          if (LF && LF.isActive()) return LF
        }
        return null
      }
      deactivateCurrent() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var yF, EF, VF, UF;
        this.activeName && (null === (yF = this.consumers.get(this.activeName)) || void 0 === yF || null === (EF = yF.onDeactivate) || void 0 === EF || EF.call(yF, FF));
        this.peek && !LF && (null === (VF = this.consumers.get(this.peek.over)) || void 0 === VF || null === (UF = VF.onDeactivate) || void 0 === UF || UF.call(VF, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let VF = 0; VF < EF.R; VF++) this.held[VF] && (this.consumedButtons[VF] = !0);
        const {
          leftStick: LF,
          rightStick: yF
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== FF && (this.leftStickConsumed || Math.hypot(LF.x, LF.y) >= uF), this.rightStickConsumed = "right" !== FF && (this.rightStickConsumed || Math.hypot(yF.x, yF.y) >= uF)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(FF) {
        const LF = (0, EF.n)(FF);
        this.held[LF] && (this.consumedButtons[LF] = !0)
      }
      buildInput(FF, LF, yF, VF) {
        const UF = this.held,
          ZF = this.previousHeld,
          pF = VF ? new Array(EF.R).fill(!0) : [...this.consumedButtons],
          uF = VF ? pF : [...this.suppressedReleases],
          HF = !this.leftStickConsumed && (!VF || "left" === VF),
          NF = !this.rightStickConsumed && (!VF || "right" === VF);
        return {
          frame: FF,
          dtMs: LF,
          isHeld: FF => {
            const LF = (0, EF.n)(FF);
            return UF[LF] && !pF[LF]
          },
          wasPressed: FF => {
            const LF = (0, EF.n)(FF);
            return UF[LF] && !ZF[LF] && !pF[LF]
          },
          wasReleased: FF => {
            const LF = (0, EF.n)(FF);
            return !UF[LF] && ZF[LF] && !uF[LF]
          },
          value: LF => {
            const yF = (0, EF.n)(LF);
            return pF[yF] ? 0 : FF.values[yF]
          },
          leftStick: HF ? FF.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: NF ? FF.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: yF
        }
      }
    }
  },
  12233: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF.d,
      f: () => AF.f,
      h: () => tF,
      j: () => XF,
      n: () => kF,
      p: () => PF
    });
    var EF = yF(70),
      VF = yF(1005),
      UF = yF(22),
      ZF = yF(1920),
      pF = yF(36),
      uF = yF(12237),
      HF = yF(12195),
      NF = yF(12226),
      rF = yF(12192),
      AF = yF(2633),
      CF = yF(12244);
    const JF = {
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
      GF = "controllerSettings",
      eF = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      bF = ["auto", ...uF.c],
      vF = FF => LF => "number" === typeof LF && Number.isFinite(LF) ? (0, CF.x)(LF, FF) : void 0,
      QF = FF => "boolean" === typeof FF ? FF : void 0,
      MF = FF => LF => (0, VF.f)(FF, LF) ? LF : void 0,
      wF = {
        lookSensitivityX: vF(CF.qb),
        lookSensitivityY: vF(CF.qb),
        aimLookSensitivity: vF(CF.n),
        invertLookX: QF,
        invertLookY: QF,
        lookCurve: MF(HF.M),
        lookDeadzone: vF(CF.F),
        moveDeadzone: vF(CF.F),
        swapSticks: QF,
        autoSprint: QF,
        sneakMode: MF(["toggle", "hold"]),
        tapHoldTime: MF(["short", "medium", "long"]),
        attackMode: MF(["hold", "toggle"]),
        promptFamily: MF(bF),
        hideButtonHints: QF,
        vibration: QF,
        cursorSpeed: vF(CF.B),
        cursorMagnetism: QF,
        buttonRepeat: MF(HF.o),
        largePointer: QF,
        menuBackToCategories: QF,
        swapConfirmBack: QF,
        menuNavigation: MF(["hybrid", "focus", "cursor"]),
        inventoryNavigation: MF(["hybrid", "slot", "cursor"]),
        quickChat: MF(["wheel", "off"]),
        leaderboardButton: MF(["shop", "leaderboard"]),
        gyroAiming: QF,
        gyroSensitivity: vF(CF.W),
        gyroActivation: MF(["always", "aiming", "button"]),
        gyroButton: MF(HF.V),
        emoteButton: MF(["tapHold", "wheel"])
      },
      aF = [{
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
      RF = FF => {
        const LF = {};
        if ("object" !== typeof FF || null === FF) return LF;
        for (const [yF, EF] of Object.entries(FF)) Object.prototype.hasOwnProperty.call(NF.f, yF) && (0, VF.f)(HF.V, EF) && (LF[yF] = EF);
        return LF
      },
      qF = FF => {
        const LF = {};
        for (const yF of Object.keys(JF))("bindings" === yF ? Object.keys(FF.bindings).length > 0 : FF[yF] !== JF[yF]) && (LF[yF] = FF[yF]);
        0 !== Object.keys(LF).length ? pF.g.setItem(GF, LF) : pF.g.removeItem(GF)
      };
    let gF = (() => {
        const FF = pF.g.getItem(GF),
          LF = (FF => {
            const LF = "object" === typeof FF && null !== FF ? FF : {},
              yF = {
                ...JF,
                bindings: RF(LF.bindings)
              };
            for (const VF of Object.keys(wF)) {
              const FF = wF[VF](LF[VF]);
              void 0 !== FF && (yF[VF] = FF)
            }
            const EF = Object.keys(LF).filter((FF => !!Object.prototype.hasOwnProperty.call(JF, FF) && ("bindings" === FF ? "object" !== typeof LF.bindings || null === LF.bindings || Object.keys(LF.bindings).length !== Object.keys(yF.bindings).length : yF[FF] !== LF[FF])));
            return EF.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${EF.join(", ")}`), yF
          })(FF);
        return null !== FF && void 0 !== FF && qF(LF), LF
      })(),
      fF = {
        ...gF,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const FF = {},
            LF = new URLSearchParams(window.location.search);
          for (const {
              param: yF,
              key: EF
            }
            of aF) {
            const VF = wF[EF](LF.get(yF));
            void 0 !== VF && (FF[EF] = VF)
          }
          return FF
        })()
      };
    const tF = () => fF,
      XF = () => {
        var FF, LF;
        const yF = tF().promptFamily;
        return "auto" !== yF ? yF : null !== (FF = null === (LF = rF.e.getActivePad()) || void 0 === LF ? void 0 : LF.family) && void 0 !== FF ? FF : "xbox"
      },
      kF = FF => {
        const LF = fF;
        gF = {
          ...gF,
          ...FF
        }, qF(gF), fF = {
          ...fF,
          ...FF
        }, (FF => {
          UF.j.Hr(AF.f, fF), eF.some((LF => FF[LF] !== fF[LF])) && UF.j.Hr(AF.d, fF)
        })(LF)
      },
      PF = () => {
        const [FF, LF] = (0, EF.useState)(fF);
        return (0, ZF.f)(AF.f, LF), FF
      }
  },
  12687: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    const EF = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      VF = FF => EF.has(FF)
  },
  12192: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => rF.b,
      e: () => GF
    });
    var EF = yF(12195),
      VF = yF(12199),
      UF = yF(12208),
      ZF = yF(12210),
      pF = yF(1874),
      uF = yF(1895),
      HF = yF(1882),
      NF = yF(12218),
      rF = yF(2633);
    const AF = UF.d.max,
      CF = FF => {
        const LF = new Array(EF.R).fill(0);
        for (let yF = 0; yF < EF.R && yF < FF.buttons.length; yF++) {
          const VF = FF.buttons[yF];
          LF[yF] = VF.pressed && !(0, EF.K)(yF) ? Math.max(VF.value, EF.C) : VF.value
        }
        return LF
      },
      JF = (FF, LF) => {
        var yF, EF;
        return {
          x: null !== (yF = FF.axes[LF]) && void 0 !== yF ? yF : 0,
          y: null !== (EF = FF.axes[LF + 1]) && void 0 !== EF ? EF : 0
        }
      };
    const GF = new class {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZF.b;
        this.readGamepads = FF, this.requireTrustedPads = LF, this.nativeReader = yF, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, pF.e)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = FF => {
          FF.isTrusted && this.trustedIndices.add(FF.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = FF => {
          this.trustedIndices.delete(FF.gamepad.index)
        }, this.Kr = FF => {
          if (this.rafId = 0, !this.running) return;
          const LF = 0 === this.lastTimestampMs ? 16 : Math.min(100, FF - this.lastTimestampMs);
          this.lastTimestampMs = FF;
          try {
            this.poll(FF, LF)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Kr))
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
      onFrame(FF) {
        return this.frameListeners.add(FF), () => {
          this.frameListeners.delete(FF)
        }
      }
      onActivePadChanged(FF) {
        return this.connectionListeners.add(FF), () => {
          this.connectionListeners.delete(FF)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(FF) {
        return this.connectedListeners.add(FF), () => {
          this.connectedListeners.delete(FF)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const FF = this.readPads()[this.activeInfo.index],
          LF = FF ? this.readPad(FF) : null;
        return LF && LF.id === this.activeInfo.id ? FF : null
      }
      poll(FF, LF) {
        var yF, VF;
        const ZF = this.readPads();
        let pF = null,
          uF = !1;
        const HF = [],
          NF = Math.max(ZF.length, this.slots.length);
        for (let QF = 0; QF < NF; QF++) {
          var rF;
          const LF = QF < ZF.length ? ZF[QF] : null,
            yF = LF ? this.readPad(LF) : null;
          if (!yF || !yF.connected || !this.isUsable(yF)) {
            this.slots[QF] = null;
            continue
          }
          let VF = this.slots[QF];
          VF && VF.id === yF.id || (VF = {
            id: yF.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new UF.b,
            rightRest: new UF.b
          }, this.slots[QF] = VF);
          const NF = JF(yF, 0),
            GF = JF(yF, 2),
            eF = "standard" === yF.mapping ? 0 : UF.k,
            bF = null === VF.lastPollMs ? 0 : Math.min(Math.max(0, FF - VF.lastPollMs), UF.g);
          VF.lastPollMs = FF, VF.leftInBandMs = Math.hypot(NF.x, NF.y) < AF ? null === VF.leftInBandMs ? 0 : VF.leftInBandMs + bF : null, VF.rightInBandMs = Math.hypot(GF.x, GF.y) < AF ? null === VF.rightInBandMs ? 0 : VF.rightInBandMs + bF : null, !VF.leftSettled && null !== VF.leftInBandMs && VF.leftInBandMs >= eF && (VF.leftSettled = !0), !VF.rightSettled && null !== VF.rightInBandMs && VF.rightInBandMs >= eF && (VF.rightSettled = !0), VF.leftRest.observe(NF, FF), VF.rightRest.observe(GF, FF);
          const vF = CF(yF),
            MF = (0, EF.s)(vF, VF.held),
            wF = VF.held,
            aF = MF.map(((FF, LF) => FF && !wF[LF]));
          VF.held = MF;
          const RF = {
            pad: yF,
            slot: VF,
            values: vF
          };
          QF === (null === (rF = this.activeInfo) || void 0 === rF ? void 0 : rF.index) && yF.id === this.activeInfo.id ? (pF = RF, uF = aF.includes(!0)) : aF.includes(!0) && HF.push({
            polled: RF,
            rose: aF
          })
        }
        const GF = this.slots.some((FF => null !== FF));
        if (GF !== this.anyPadConnected) {
          this.anyPadConnected = GF;
          for (const FF of this.connectedListeners) FF()
        }
        const eF = null !== (yF = null === (VF = pF) || void 0 === VF ? void 0 : VF.slot.held) && void 0 !== yF ? yF : [],
          bF = uF ? void 0 : HF.find((FF => {
            let {
              rose: LF
            } = FF;
            return LF.some(((FF, LF) => FF && !eF[LF]))
          }));
        if (bF ? (pF = bF.polled, this.setActive(bF.polled.pad)) : this.activeInfo && !pF && this.setActive(null), !pF || !this.activeInfo) return;
        const vF = ((FF, LF) => {
          let {
            pad: yF,
            slot: VF,
            values: UF
          } = FF;
          const ZF = (0, EF.y)(LF);
          return ZF.values = UF, VF.leftSettled && (ZF.leftStick = VF.leftRest.apply(JF(yF, 0))), VF.rightSettled && (ZF.rightStick = VF.rightRest.apply(JF(yF, 2))), ZF
        })(pF, FF);
        for (const EF of this.frameListeners) EF(vF, LF, this.activeInfo)
      }
      readPad(FF) {
        const LF = this.readSnapshot(FF);
        return LF && (0, HF.d)(LF) ? (0, NF.d)(LF) : LF
      }
      readSnapshot(FF) {
        if (this.nativeReader) try {
          return this.nativeReader(FF)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, ZF.e)(FF)
      }
      isUsable(FF) {
        if ((0, pF.g)(FF.id)) return !1;
        const LF = !this.requireTrustedPads || this.trustedIndices.has(FF.index);
        return (0, pF.d)(FF, this.androidChromium) ? LF : (this.warnedNonStandardIds.has(FF.id) || (this.warnedNonStandardIds.add(FF.id), console.warn(`Controller "${FF.id}" has no standard button mapping, so it is ignored.`)), LF && (0, uF.c)(FF), !1)
      }
      setActive(FF) {
        this.activeInfo = FF ? {
          index: FF.index,
          id: FF.id,
          family: (0, VF.b)(FF.id, FF.vendorName)
        } : null;
        for (const LF of this.connectionListeners) LF(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (FF) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", FF)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Kr))
      }
    }(ZF.d, !0);
    GF.listenForConnections()
  },
  12698: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF
    });
    const EF = {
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
  12802: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => pF
    });
    var EF = yF(22),
      VF = yF(12793);
    let UF = !1;
    const ZF = () => UF,
      pF = FF => {
        FF !== UF && (UF = FF, EF.j.Hr(VF.m, UF))
      }
  },
  12800: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      e: () => uF
    });
    var EF = yF(22),
      VF = yF(12793);
    let UF = null,
      ZF = 0;
    const pF = () => UF,
      uF = FF => {
        null === FF && null === UF || (UF = null === FF ? null : {
          id: ++ZF,
          holdMs: FF
        }, EF.j.Hr(VF.p, UF))
      }
  },
  12806: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF,
      f: () => pF
    });
    var EF = yF(22),
      VF = yF(12793);
    let UF = !1;
    const ZF = () => UF,
      pF = FF => {
        FF !== UF && (UF = FF, EF.j.Hr(VF.s, UF))
      }
  },
  12918: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => pF
    });
    var EF = yF(22),
      VF = yF(12793);
    let UF = !1;
    const ZF = () => UF,
      pF = FF => {
        FF !== UF && (UF = FF, EF.j.Hr(VF.u, UF))
      }
  },
  12737: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    class EF {
      constructor() {
        this.downAtMs = null
      }
      update(FF, LF, yF, EF) {
        if (FF) return this.downAtMs = yF, null;
        if (null === this.downAtMs) return null;
        const VF = yF - this.downAtMs >= EF;
        return LF ? VF ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, VF ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12272: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => rF,
      d: () => AF,
      h: () => pF,
      k: () => QF,
      n: () => vF
    });
    var EF = yF(36),
      VF = yF(12237),
      UF = yF(12195);
    const ZF = (() => {
        try {
          return yF(12280)
        } catch {
          return null
        }
      })(),
      pF = [...UF.V, "LeftStick", "RightStick"],
      uF = new Map,
      HF = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      NF = (new Set(Object.values(HF)), {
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
      rF = (FF, LF) => {
        var yF, EF;
        return null !== (yF = null === (EF = NF[HF[FF]]) || void 0 === EF ? void 0 : EF[LF]) && void 0 !== yF ? yF : 1
      },
      AF = (FF, LF) => {
        const yF = `./${HF[FF]}/${LF}.svg`;
        let EF = uF.get(yF);
        return void 0 === EF && (EF = ZF ? ZF(yF) : "", uF.set(yF, EF)), EF
      },
      CF = new Set,
      JF = [],
      GF = FF => {
        if (!CF.has(FF)) {
          CF.add(FF);
          for (const LF of pF) {
            const yF = AF(FF, LF);
            if (yF) {
              const FF = new Image;
              FF.crossOrigin = "anonymous", FF.src = yF, JF.push(FF)
            }
          }
        }
      },
      eF = "controllerGlyphFamily";
    let bF = null;
    const vF = FF => {
        FF !== bF && (bF = FF, EF.g.setItem(eF, FF), GF(FF))
      },
      QF = () => {
        const FF = EF.g.getItem(eF);
        (0, VF.d)(FF) && FF !== bF && (bF = FF, GF(FF))
      }
  },
  12939: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => mF,
      h: () => hF
    });
    var EF = yF(70),
      VF = yF(22),
      UF = yF(1920),
      ZF = yF(12222),
      pF = yF(12192),
      uF = yF(12256),
      HF = yF(12233);
    const NF = {
        x: 0,
        y: 0,
        z: 0
      },
      rF = Math.PI / 180,
      AF = FF => Math.hypot(FF.x, FF.y, FF.z),
      CF = (FF, LF) => ({
        x: FF.x * LF,
        y: FF.y * LF,
        z: FF.z * LF
      }),
      JF = (FF, LF) => ({
        x: FF.x + LF.x,
        y: FF.y + LF.y,
        z: FF.z + LF.z
      }),
      GF = (FF, LF) => ({
        x: FF.x - LF.x,
        y: FF.y - LF.y,
        z: FF.z - LF.z
      }),
      eF = FF => {
        const LF = AF(FF);
        return 0 === LF ? NF : CF(FF, 1 / LF)
      },
      bF = FF => ({
        min: {
          ...FF
        },
        max: {
          ...FF
        }
      }),
      vF = (FF, LF) => ({
        min: {
          x: Math.min(FF.min.x, LF.x),
          y: Math.min(FF.min.y, LF.y),
          z: Math.min(FF.min.z, LF.z)
        },
        max: {
          x: Math.max(FF.max.x, LF.x),
          y: Math.max(FF.max.y, LF.y),
          z: Math.max(FF.max.z, LF.z)
        }
      }),
      QF = (FF, LF) => FF.max.x - FF.min.x <= LF && FF.max.y - FF.min.y <= LF && FF.max.z - FF.min.z <= LF;
    class MF {
      constructor() {
        this.bias = NF, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = NF, this.windowSec = 0
      }
      update(FF) {
        const LF = this.gyroRange ? vF(this.gyroRange, FF.gyro) : bF(FF.gyro),
          yF = FF.accel ? this.accelRange ? vF(this.accelRange, FF.accel) : bF(FF.accel) : null;
        if (!QF(LF, 1) || yF && !QF(yF, .01)) return void this.restartWindow(FF);
        if (this.gyroRange = LF, this.accelRange = yF, this.sum = JF(this.sum, CF(FF.gyro, FF.dtSec)), this.windowSec += FF.dtSec, this.windowSec < 1) return;
        const EF = CF(this.sum, 1 / this.windowSec);
        if (AF(EF) > 5) return;
        const VF = GF(EF, this.bias);
        let UF = 0;
        !this.calibrated || this.windowSec >= 3 ? UF = 1 : AF(VF) <= 1 && (UF = Math.min(1, FF.dtSec / 1)), this.bias = JF(this.bias, CF(VF, UF)), this.calibrated = this.calibrated || UF > 0
      }
      correct(FF) {
        return GF(FF, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = NF, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = NF, this.windowSec = 0
      }
      restartWindow(FF) {
        this.gyroRange = bF(FF.gyro), this.accelRange = FF.accel ? bF(FF.accel) : null, this.sum = NF, this.windowSec = 0
      }
    }
    class wF {
      constructor() {
        this.down = null
      }
      update(FF, LF, yF) {
        const EF = eF(CF(LF, -1));
        if (!this.down) return this.down = EF, EF;
        const VF = CF(FF, rF * yF),
          UF = this.down,
          ZF = {
            x: UF.x - (VF.y * UF.z - VF.z * UF.y),
            y: UF.y - (VF.z * UF.x - VF.x * UF.z),
            z: UF.z - (VF.x * UF.y - VF.y * UF.x)
          },
          pF = 0 === AF(EF) ? 0 : Math.min(1, yF / .25);
        var uF, HF;
        return this.down = eF((HF = pF, JF(uF = ZF, CF(GF(EF, uF), HF)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class aF {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(FF, LF, yF) {
        const EF = Math.hypot(FF, LF),
          VF = Math.max(0, Math.min(1, (EF - 2) / 2)),
          UF = {
            yaw: FF * (1 - VF),
            pitch: LF * (1 - VF),
            dtSec: yF
          };
        for (this.entries.push(UF), this.windowSec += yF; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let ZF = 0,
          pF = 0;
        for (const HF of this.entries) ZF += HF.yaw * HF.dtSec, pF += HF.pitch * HF.dtSec;
        const uF = this.windowSec > 0 ? {
          yaw: ZF / this.windowSec,
          pitch: pF / this.windowSec
        } : {
          yaw: UF.yaw,
          pitch: UF.pitch
        };
        return {
          yaw: FF * VF + uF.yaw,
          pitch: LF * VF + uF.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class RF {
      constructor() {
        this.calibrator = new MF, this.gravity = new wF, this.smoother = new aF
      }
      process(FF, LF, yF) {
        const EF = Math.max(0, Math.min(.05, LF));
        this.calibrator.update({
          ...FF,
          dtSec: EF
        });
        const VF = this.calibrator.correct(FF.gyro);
        let UF = VF.y;
        "player" === yF && FF.accel && (UF = ((FF, LF) => {
          const yF = FF.y * LF.y + FF.z * LF.z;
          return -Math.sign(yF) * Math.min(1.41 * Math.abs(yF), Math.hypot(FF.y, FF.z))
        })(VF, this.gravity.update(VF, FF.accel, EF)));
        const ZF = this.smoother.apply(UF, VF.x, EF),
          pF = ((FF, LF) => {
            const yF = Math.hypot(FF, LF);
            if (yF >= 1) return {
              yaw: FF,
              pitch: LF
            };
            const EF = yF / 1;
            return {
              yaw: FF * EF,
              pitch: LF * EF
            }
          })(ZF.yaw, ZF.pitch);
        return {
          yawDeg: pF.yaw * EF,
          pitchDeg: pF.pitch * EF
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
    const qF = (FF, LF) => {
      var yF, EF, VF;
      const UF = LF * rF,
        ZF = null !== (yF = FF.beta) && void 0 !== yF ? yF : 0,
        pF = null !== (EF = FF.gamma) && void 0 !== EF ? EF : 0;
      return {
        x: ZF * Math.cos(UF) - pF * Math.sin(UF),
        y: ZF * Math.sin(UF) + pF * Math.cos(UF),
        z: null !== (VF = FF.alpha) && void 0 !== VF ? VF : 0
      }
    };
    var gF = yF(12946);
    class fF {
      constructor(FF, LF, yF) {
        this.hid = FF, this.sink = LF, this.onControllersChanged = yF, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = FF => {
          this.openController(FF.device).catch((FF => {
            console.warn("Could not open motion controller", FF)
          }))
        }, this.onDisconnect = FF => {
          this.opening.has(FF.device) && this.disconnectedWhileOpening.add(FF.device);
          const LF = this.controllers.get(FF.device);
          LF && (this.forget(LF), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const FF = await this.hid.getDevices();
        for (const LF of FF) await this.openController(LF).catch((FF => {
          console.warn("Could not open motion controller", FF)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const FF of [...this.controllers.values()]) this.forget(FF);
        this.onControllersChanged()
      }
      async request() {
        const FF = await this.hid.requestDevice({
          filters: gF.l
        });
        let LF = 0;
        for (const yF of FF) await this.openController(yF).catch((FF => {
          console.warn("Could not open motion controller", FF), LF++
        }));
        return LF
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((FF => null !== (0, gF.g)(FF.vendorId, FF.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((FF => FF.kind))
      }
      forget(FF) {
        FF.device.removeEventListener("inputreport", FF.onReport), this.controllers.get(FF.device) === FF && this.controllers.delete(FF.device)
      }
      async openController(FF) {
        const LF = (0, gF.g)(FF.vendorId, FF.productId);
        if (!LF || !this.running || this.controllers.has(FF) || this.opening.has(FF)) return;
        this.opening.add(FF);
        let yF = !1;
        try {
          FF.opened || await FF.open()
        } finally {
          this.opening.delete(FF), yF = this.disconnectedWhileOpening.delete(FF)
        }
        if (yF) return void FF.close().catch((FF => {
          console.debug("Could not close an unplugged motion controller", FF)
        }));
        if (!this.running) return;
        const EF = {
          device: FF,
          kind: LF,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: FF => {
            this.onReport(EF, FF)
          }
        };
        this.controllers.set(FF, EF), FF.addEventListener("inputreport", EF.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(EF)
        } catch (VF) {
          console.warn(`Could not turn on motion for ${LF}`, VF), this.controllers.get(FF) === EF && (this.forget(EF), this.onControllersChanged())
        }
      }
      async enableMotion(FF) {
        let {
          device: LF,
          kind: yF
        } = FF;
        if ((0, gF.k)(yF))
          for (const EF of gF.v[yF]) await LF.receiveFeatureReport(EF).catch((FF => {
            console.debug(`Motion controller feature report ${EF} unavailable`, FF)
          }));
        else
          for (let EF = 0; EF < 2; EF++)
            for (const {
                subcommand: FF,
                args: yF
              }
              of gF.z) await LF.sendReport(gF.D, (0, gF.d)(this.switchPacketCounter++, FF, yF)), await new Promise((FF => {
              setTimeout(FF, 60)
            }))
      }
      onReport(FF, LF) {
        const yF = (0, gF.p)(FF.kind, LF.reportId, LF.data, FF.device.productId);
        if (!yF) return;
        const EF = null === FF.lastEventMs ? 0 : (LF.timeStamp - FF.lastEventMs) / 1e3;
        FF.lastEventMs = LF.timeStamp;
        let VF = yF.dtSec;
        if (null !== VF && EF > 0 && (VF = Math.max(.001, Math.min(.017, EF / yF.readings.length))), null === VF && null !== yF.sensorClock && (0, gF.k)(FF.kind)) {
          const LF = (0, gF.t)(FF.kind, FF.lastClock, yF.sensorClock);
          FF.lastClock = yF.sensorClock, VF = 0 === LF ? null : LF
        }
        if (FF.lastReadingMs = LF.timeStamp, this.isPreferred(FF, LF.timeStamp))
          for (const ZF of yF.readings) {
            var UF;
            this.sink(ZF, null !== (UF = VF) && void 0 !== UF ? UF : EF, `hid${FF.openedOrder}`)
          }
      }
      isPreferred(FF, LF) {
        const yF = FF => 1e6 * gF.n[FF.kind] + FF.openedOrder;
        for (const EF of this.controllers.values())
          if (EF !== FF && LF - EF.lastReadingMs < 500 && yF(EF) < yF(FF)) return !1;
        return !0
      }
    }
    var tF = yF(104);
    const XF = () => DeviceMotionEvent,
      kF = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, tF.isMobile)(),
      PF = () => {
        var FF;
        const LF = null === (FF = window.screen.orientation) || void 0 === FF ? void 0 : FF.angle;
        return "number" === typeof LF ? LF : "number" === typeof window.orientation ? window.orientation : 0
      };
    class nF {
      constructor(FF, LF) {
        this.sink = FF, this.onStateChanged = LF, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((FF => {
            console.warn("Could not enable the motion sensor", FF)
          }))
        }, this.onMotion = FF => {
          const LF = FF.rotationRate;
          if (!LF || null === LF.alpha && null === LF.beta && null === LF.gamma) return;
          const yF = null === this.lastEventMs ? 0 : (FF.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = FF.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: qF(LF, PF()),
            accel: null
          }, yF, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof XF().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const FF = XF().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof FF) return void this.listen();
        let LF;
        this.disarmGestureRequest();
        try {
          LF = await FF.call(DeviceMotionEvent)
        } catch (yF) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), yF
        }
        this.wanted && ("granted" === LF ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(FF) {
        this.state !== FF && (this.state = FF, this.onStateChanged())
      }
    }
    const IF = "controllerGyroStatusChanged",
      DF = {
        rK: 0,
        GK: 0
      },
      WF = FF => {
        var LF, yF;
        return "undefined" === typeof document || (null === (LF = null === (yF = document.featurePolicy) || void 0 === yF ? void 0 : yF.allowsFeature(FF)) || void 0 === LF || LF)
      };
    class KF {
      constructor() {
        this.processor = new RF, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = FF => {
          const LF = FF.gyroAiming && pF.e.hasConnectedPad();
          var yF, EF;
          LF !== this.phoneRunning && (this.phoneRunning = LF, LF ? null === (yF = this.phone) || void 0 === yF || yF.start() : null === (EF = this.phone) || void 0 === EF || EF.stop());
          if (FF.gyroAiming !== this.running) {
            var VF, UF;
            if (this.running = FF.gyroAiming, this.running) null === (VF = this.hid) || void 0 === VF || VF.start().catch((FF => {
              console.warn("Could not open motion controllers", FF)
            }));
            else null === (UF = this.hid) || void 0 === UF || UF.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          VF.j.Hr(IF, this.getStatus())
        };
        const FF = (() => {
            var FF;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (FF = navigator.hid) && void 0 !== FF ? FF : null
          })(),
          LF = WF("hid");
        this.hidBlocked = null !== FF && !LF, this.hid = FF && LF ? new fF(FF, ((FF, LF, yF) => {
          this.lastHidReadingMs = performance.now(), this.feed(FF, LF, "player", yF)
        }), this.publishStatus) : null;
        const yF = WF("accelerometer") && WF("gyroscope");
        this.phoneBlocked = kF() && !yF, this.phone = kF() && yF ? new nF(((FF, LF, yF) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(FF, LF, "local", yF)
        }), this.publishStatus) : null, VF.j.subscribe(HF.f, this.syncWithSettings), pF.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, HF.h)()), this.publishStatus()
        })), this.syncWithSettings((0, HF.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var FF, LF, yF, EF;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (FF = null === (LF = this.hid) || void 0 === LF ? void 0 : LF.getConnectedKinds()) && void 0 !== FF ? FF : [],
          phoneMotion: null !== (yF = null === (EF = this.phone) || void 0 === EF ? void 0 : EF.getState()) && void 0 !== yF ? yF : "off",
          padConnected: pF.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var FF;
        await (null === (FF = this.phone) || void 0 === FF ? void 0 : FF.requestPermission())
      }
      drainLookDelta() {
        const FF = performance.now();
        FF - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = FF;
        const LF = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const yF = (0, HF.h)();
        return yF.gyroAiming && (FF => {
          let {
            activation: LF,
            isHeld: yF,
            useButton: EF,
            gyroButton: VF
          } = FF;
          return "always" === LF || yF("aiming" === LF ? EF : VF)
        })({
          activation: yF.gyroActivation,
          isHeld: FF => uF.d.isButtonHeld(FF),
          useButton: (0, ZF.e)("use"),
          gyroButton: yF.gyroButton
        }) ? ((FF, LF) => ({
          rK: -FF.yawDeg * LF * rF,
          GK: -FF.pitchDeg * LF * rF
        }))(LF, yF.gyroSensitivity) : DF
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(FF, LF) {
        this.feed(FF, LF, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(FF, LF, yF, EF) {
        this.source !== EF && (this.processor.reset(), this.source = EF);
        const VF = this.processor.process(FF, LF, yF);
        this.pendingYawDeg += VF.yawDeg, this.pendingPitchDeg += VF.pitchDeg
      }
    }
    let cF = null;
    const mF = () => (cF || (cF = new KF), cF),
      hF = () => {
        const [FF, LF] = (0, EF.useState)((() => mF().getStatus()));
        return (0, UF.f)(IF, LF), (0, EF.useEffect)((() => {
          LF(mF().getStatus())
        }), []), FF
      }
  },
  12946: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => QF,
      d: () => wF,
      g: () => uF,
      k: () => EF,
      l: () => pF,
      m: () => HF,
      n: () => NF,
      p: () => vF,
      t: () => eF,
      v: () => RF,
      z: () => aF
    });
    const EF = FF => "dualShock4" === FF || "dualSense" === FF,
      VF = 1356,
      UF = 1406,
      ZF = [{
        vendorId: VF,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: VF,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: VF,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: VF,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: VF,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: UF,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: UF,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: UF,
        productId: 8199,
        kind: "joyConRight"
      }],
      pF = ZF.map((FF => {
        let {
          vendorId: LF,
          productId: yF
        } = FF;
        return {
          vendorId: LF,
          productId: yF
        }
      })),
      uF = (FF, LF) => {
        var yF, EF;
        return null !== (yF = null === (EF = ZF.find((yF => yF.vendorId === FF && yF.productId === LF))) || void 0 === EF ? void 0 : EF.kind) && void 0 !== yF ? yF : null
      },
      HF = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      NF = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      rF = 2e3 / 32767,
      AF = 1 / 8192,
      CF = 936 / 13371,
      JF = (FF, LF, yF) => ({
        x: FF.getInt16(LF, !0) * yF,
        y: FF.getInt16(LF + 2, !0) * yF,
        z: FF.getInt16(LF + 4, !0) * yF
      }),
      GF = FF => 0 === FF.x && 0 === FF.y && 0 === FF.z,
      eF = (FF, LF, yF) => null === LF ? null : "dualShock4" === FF ? 16 * (yF - LF & 65535) / 3 / 1e6 : (yF - LF >>> 0) / 3 / 1e6,
      bF = (FF, LF) => "joyConRight" === LF ? {
        x: FF.y,
        y: -FF.z,
        z: -FF.x
      } : {
        x: -FF.y,
        y: FF.z,
        z: -FF.x
      },
      vF = (FF, LF, yF, VF) => EF(FF) ? ((FF, LF, yF, EF) => {
        const VF = ((FF, LF, yF) => "dualShock4" === FF ? 1 === LF && yF >= 63 ? 0 : 17 === LF && yF >= 65 ? 2 : null : 1 === LF && yF >= 62 ? 0 : 49 === LF && yF >= 63 ? 1 : null)(FF, LF, yF.byteLength);
        if (null === VF) return null;
        if (2976 === EF && 1 === LF && 0 !== (4 & yF.getUint8(30))) return null;
        const UF = VF + ("dualShock4" === FF ? 12 : 15),
          ZF = JF(yF, UF, rF),
          pF = JF(yF, UF + 6, AF);
        return GF(ZF) && GF(pF) ? null : {
          readings: [{
            gyro: ZF,
            accel: pF
          }],
          dtSec: null,
          sensorClock: "dualShock4" === FF ? yF.getUint16(VF + 9, !0) : yF.getUint32(VF + 27, !0)
        }
      })(FF, LF, yF, VF) : ((FF, LF, yF) => {
        if (48 !== LF && 49 !== LF || yF.byteLength < 48) return null;
        const EF = [];
        for (let VF = 0; VF < 3; VF++) {
          const LF = JF(yF, 12 + 12 * VF, 244e-6),
            UF = JF(yF, 18 + 12 * VF, CF);
          if (GF(UF) && GF(LF)) return null;
          EF.push({
            gyro: bF(UF, FF),
            accel: bF(LF, FF)
          })
        }
        return {
          readings: EF,
          dtSec: .005,
          sensorClock: null
        }
      })(FF, LF, yF),
      QF = 1,
      MF = [0, 1, 64, 64, 0, 1, 64, 64],
      wF = (FF, LF, yF) => new Uint8Array([15 & FF, ...MF, LF, ...yF]),
      aF = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      RF = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12265: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => KF,
      d: () => sF,
      g: () => aF,
      j: () => CF.m,
      n: () => hF,
      q: () => mF,
      t: () => RF,
      w: () => zF,
      z: () => CF.x,
      A: () => CF.D,
      B: () => SF,
      E: () => CF.F,
      G: () => nF
    });
    var EF = yF(70),
      VF = yF(15),
      UF = yF(22),
      ZF = yF(1920),
      pF = yF(1591),
      uF = yF(12233),
      HF = yF(12267),
      NF = yF(12199),
      rF = yF(12192),
      AF = yF(12272),
      CF = yF(1842),
      JF = yF(12195),
      GF = yF(12687),
      eF = yF(6768),
      bF = yF(736);
    class vF {
      constructor(FF) {
        this.deps = FF, this.pads = new Map
      }
      observe(FF, LF, yF) {
        if (!this.deps.touchOnly) return;
        const EF = this.pads.get(LF.id);
        "proven" !== EF && yF ? (this.pads.set(LF.id, "proven"), void 0 !== EF && this.deps.onReleased(LF, FF, FF.timestampMs - EF)) : void 0 === EF && (this.pads.set(LF.id, FF.timestampMs), this.deps.onHeld(LF, FF)), this.deps.setMayHide("proven" === this.pads.get(LF.id))
      }
    }
    const QF = FF => FF.values.flatMap(((FF, LF) => FF >= JF.N ? [String(LF)] : [])).join(",") || "none",
      MF = (FF, LF, EF, VF, UF) => {
        const ZF = (0, CF.f)(),
          pF = document.visibilityState,
          uF = document.hasFocus(),
          HF = "held" === FF ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => yF(5763))), Promise.resolve().then((() => yF(1616))), Promise.resolve().then((() => yF(784)))]).then((yF => {
          let [{
            logControllerHudHoldToGtag: NF
          }, {
            logClientLineFromEveryPage: rF
          }, {
            siteUsed: AF
          }] = yF;
          NF(FF, LF.family, null === UF ? void 0 : Math.round(UF / 1e3)), rF(HF, wF(LF, EF, VF, UF, ZF, pF, uF, AF))
        }), (() => {}))
      },
      wF = (FF, LF, yF, EF, VF, UF, ZF, pF) => {
        var uF;
        const HF = {
          pad_id: FF.id.slice(0, 120),
          pad_family: FF.family,
          pad_mapping: null !== (uF = null === yF || void 0 === yF ? void 0 : yF.mapping) && void 0 !== uF ? uF : "unread",
          pad_axes: yF ? String(yF.axes.length) : "unread",
          pad_buttons: yF ? String(yF.buttons.length) : "unread",
          pressed: QF(LF),
          ms_since_touch: null === VF ? "none" : String(Math.round(LF.timestampMs - VF)),
          visibility: UF,
          focused: String(ZF),
          site: pF
        };
        return null !== EF && (HF.held_ms = String(Math.round(EF))), HF
      };
    const aF = FF => !FF.repeat && !(0, GF.b)(FF.key),
      RF = "PadHidesCursor";
    let qF = !1;
    const gF = FF => {
        FF !== qF && (qF = FF, document.documentElement.classList.toggle(RF, FF))
      },
      fF = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(FF) {
          let LF = !1,
            yF = !1;
          FF.values.forEach(((FF, EF) => {
            const VF = FF >= (this.buttonsDown[EF] ? JF.Q : JF.N);
            VF && !this.buttonsDown[EF] && (LF = !0, yF = !0), this.buttonsDown[EF] = VF
          }));
          return [FF.leftStick, FF.rightStick].forEach(((FF, EF) => {
            const VF = this.stickAnchors[EF];
            Math.hypot(FF.x, FF.y) < (VF ? JF.Q : .3) ? this.stickAnchors[EF] = null : (!VF || Math.hypot(FF.x - VF.x, FF.y - VF.y) >= .3) && (this.stickAnchors[EF] = {
              x: FF.x,
              y: FF.y
            }, LF = !0, yF ||= !VF)
          })), LF && (this.lastActivityMs = FF.timestampMs), this.onlyMovedOn = LF && !yF, LF
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(FF) {
          return !(FF - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((FF => FF)) || this.stickAnchors.some((FF => null !== FF)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((FF => null !== FF))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      tF = (XF = () => rF.e.getActiveGamepad(), new vF({
        touchOnly: "touchOnly" === (0, bF.c)(),
        setMayHide: CF.B,
        onHeld: (FF, LF) => {
          MF("held", FF, LF, XF(), null)
        },
        onReleased: (FF, LF, yF) => {
          MF("released", FF, LF, XF(), yF)
        }
      }));
    var XF;
    let kF = null,
      PF = !1;
    const nF = () => PF;
    let IF = null,
      DF = !1,
      WF = null;
    const KF = () => WF;
    let cF = !1;
    const mF = (FF, LF) => {
        if (!fF.observe(FF)) return !1;
        if (tF.observe(FF, LF, fF.isStickOffRest()), cF && fF.wasOnlyMoveOn() && !(0, CF.m)()) return !1;
        cF = !1, PF = !1;
        const yF = !(0, CF.m)();
        return yF && (kF = FF, WF = !qF && DF && IF ? {
          ...IF
        } : null), DF = !1, (0, CF.x)("gamepad"), gF(!0), (0, AF.n)((0, uF.j)()), yF
      },
      hF = FF => !(0, CF.m)() || FF === kF,
      zF = () => {
        fF.reset()
      },
      BF = () => {
        const FF = VF.b.get("activeInputDevice"),
          LF = "gamepad" === FF ? rF.e.getActivePad() : null;
        return {
          device: FF,
          inGame: (0, pF.B)(),
          padMovesMouse: null !== LF && (0, NF.c)(LF.id)
        }
      },
      oF = FF => {
        document.pointerLockElement ? IF = null : (IF ??= {
          x: 0,
          y: 0
        }, IF.x = FF.clientX, IF.y = FF.clientY)
      },
      sF = () => {
        const FF = new eF.d,
          LF = LF => {
            FF.reset(), cF = !1, (0, CF.x)(LF)
          },
          yF = FF => {
            if (FF.isTrusted) {
              if (FF instanceof KeyboardEvent) {
                if ((0, CF.t)(FF), !aF(FF)) return;
                PF = !0
              }
              if (FF instanceof PointerEvent && "touch" === FF.pointerType) return IF = null, void LF("touch");
              FF instanceof PointerEvent && (oF(FF), DF = !0), ("pointerdown" !== FF.type || (FF => {
                let {
                  device: LF,
                  inGame: yF,
                  padMovesMouse: EF
                } = FF;
                return !("gamepad" === LF && EF && yF)
              })(BF())) && LF("keyboardMouse")
            }
          },
          EF = FF => {
            FF.isTrusted && (IF = null, LF("touch"))
          },
          ZF = FF => {
            FF.isTrusted && "touch" !== FF.pointerType && !FF.relatedTarget && (IF = null)
          },
          pF = yF => {
            if (!yF.isTrusted || "touch" === yF.pointerType) return;
            oF(yF);
            const EF = yF.movementX || 0,
              UF = yF.movementY || 0;
            if (0 === EF && 0 === UF) return;
            if (DF = !0, gF(!1), "keyboardMouse" === VF.b.get("activeInputDevice")) return;
            const ZF = fF.isHolding(yF.timeStamp),
              pF = BF(),
              uF = (FF => {
                let {
                  device: LF,
                  inGame: yF,
                  padMovesMouse: EF,
                  padHolding: VF
                } = FF;
                return ("gamepad" !== LF || !EF) && "keyboardMouse" !== LF && (yF || !VF)
              })({
                ...pF,
                inGame: pF.inGame && (0, HF.f)(),
                padHolding: ZF
              });
            uF && FF.add(EF, UF, yF.timeStamp) && (LF("keyboardMouse"), cF = fF.isStickOffRest())
          },
          uF = FF => {
            gF("gamepad" === FF)
          },
          NF = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", yF, NF), window.addEventListener("pointerdown", yF, NF), window.addEventListener("wheel", yF, NF), window.addEventListener("touchstart", EF, NF), window.addEventListener("pointermove", pF, NF), window.addEventListener("pointerout", ZF, NF);
        const rF = UF.j.subscribe("appManagerUpdated|activeInputDevice", uF);
        return uF(VF.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", yF, NF), window.removeEventListener("pointerdown", yF, NF), window.removeEventListener("wheel", yF, NF), window.removeEventListener("touchstart", EF, NF), window.removeEventListener("pointermove", pF, NF), window.removeEventListener("pointerout", ZF, NF), IF = null, UF.j.unsubscribe(rF), gF(!1)
        }
      },
      SF = () => {
        const [FF, LF] = (0, EF.useState)(uF.j);
        return (0, ZF.f)(uF.e, (() => {
          LF((0, uF.j)())
        })), (0, ZF.f)(rF.b, (() => {
          LF((0, uF.j)())
        })), FF
      }
  },
  12237: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      d: () => VF
    });
    const EF = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      VF = FF => EF.includes(FF)
  },
  12267: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => HF,
      f: () => NF,
      j: () => uF,
      n: () => pF
    });
    var EF = yF(15),
      VF = yF(2172),
      UF = yF(2384);
    const ZF = new Map,
      pF = (FF, LF) => (ZF.has(FF) && console.warn(`Gameplay blocker "${FF}" registered twice; the newer one replaces it.`), ZF.set(FF, LF), () => {
        ZF.get(FF) === LF && ZF.delete(FF)
      }),
      uF = () => (0, UF.g)(document.activeElement),
      HF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [LF, yF] of ZF)
          if (!FF.includes(LF) && yF()) return LF;
        return null
      },
      NF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === EF.b.get("gameState") && (!(0, VF.p)() && (!uF() && null === HF(FF)))
      }
  },
  12195: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => rF,
      D: () => QF,
      G: () => kF,
      H: () => MF,
      J: () => bF,
      K: () => eF,
      M: () => HF,
      N: () => AF,
      Q: () => CF,
      R: () => VF,
      V: () => EF,
      Y: () => aF,
      ab: () => tF,
      cb: () => PF,
      d: () => nF,
      fb: () => wF,
      g: () => XF,
      k: () => NF,
      l: () => uF,
      n: () => pF,
      o: () => qF,
      s: () => vF,
      w: () => RF,
      y: () => UF
    });
    const EF = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      VF = EF.length,
      UF = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(VF).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: FF
        }
      },
      ZF = Object.fromEntries(EF.map(((FF, LF) => [FF, LF]))),
      pF = FF => ZF[FF],
      uF = function(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const EF = Math.hypot(FF.x, FF.y);
        if (EF <= LF) return {
          x: 0,
          y: 0
        };
        const VF = Math.min(1, (EF - LF) / Math.max(1e-4, yF - LF));
        return {
          x: FF.x / EF * VF,
          y: FF.y / EF * VF
        }
      },
      HF = ["exponential", "linear", "boost"],
      NF = (FF, LF) => {
        const yF = Math.hypot(FF.x, FF.y);
        if (0 === yF) return {
          x: 0,
          y: 0
        };
        const EF = ((FF, LF) => {
          const yF = Math.max(0, Math.min(1, FF));
          return "linear" === LF ? yF : yF * yF
        })(yF, LF);
        return {
          x: FF.x / yF * EF,
          y: FF.y / yF * EF
        }
      },
      rF = .5,
      AF = .3,
      CF = .2,
      JF = pF("LT"),
      GF = pF("RT"),
      eF = FF => FF === JF || FF === GF,
      bF = (FF, LF) => {
        const yF = pF(LF);
        return eF(yF) ? FF[yF] > .35 : FF[yF] >= rF
      },
      vF = (FF, LF) => FF.map(((FF, yF) => eF(yF) ? LF[yF] ? FF > .35 : FF >= .55 : FF >= rF)),
      QF = ["Up", "Down", "Left", "Right"],
      MF = FF => QF.includes(FF),
      wF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(FF.x, FF.y) < LF ? null : Math.abs(FF.x) > Math.abs(FF.y) ? FF.x > 0 ? "Right" : "Left" : FF.y > 0 ? "Down" : "Up"
      },
      aF = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      RF = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      qF = ["default", "slow", "off"],
      gF = 800,
      fF = 250,
      tF = (FF, LF) => "off" === LF ? null : "slow" === LF ? {
        initialDelayMs: Math.max(FF.initialDelayMs, gF),
        intervalMs: Math.max(FF.intervalMs, fF)
      } : FF;
    class XF {
      constructor(FF) {
        this.readTiming = FF, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(FF, LF) {
        return FF ? this.held ? !!(this.timing && LF >= this.nextFireMs) && (this.nextFireMs = LF + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = LF + (null !== (yF = null === (EF = this.timing) || void 0 === EF ? void 0 : EF.initialDelayMs) && void 0 !== yF ? yF : 0), !0) : (this.held = !1, !1);
        var yF, EF
      }
      reset() {
        this.held = !1
      }
    }
    const kF = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      PF = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class nF {
      constructor(FF) {
        this.timer = FF, this.direction = null
      }
      update(FF, LF) {
        return FF !== this.direction && (this.timer.reset(), this.direction = FF), this.timer.update(null !== FF, LF) ? FF : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12735: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      g: () => UF
    });
    let EF = -1 / 0;
    const VF = () => {
        EF = performance.now()
      },
      UF = FF => performance.now() - EF < FF
  },
  12690: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      f: () => UF
    });
    var EF = yF(12233),
      VF = yF(12195);
    const UF = FF => (0, VF.ab)(FF, (0, EF.h)().buttonRepeat),
      ZF = FF => new VF.g((() => UF(FF)))
  },
  12253: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      e: () => UF,
      i: () => pF
    });
    var EF = yF(22),
      VF = yF(12233);
    const UF = (FF, LF) => "OpenShop" === FF ? "shop" === LF : "OpenLobbyLeaderboard" !== FF || "leaderboard" === LF;
    let ZF = !1;
    const pF = FF => {
        FF !== ZF && (ZF = FF, EF.j.Hr(VF.e, (0, VF.h)()))
      },
      uF = () => ((FF, LF) => "shop" === FF && LF ? "shop" : "leaderboard")((0, VF.h)().leaderboardButton, ZF)
  },
  12244: (FF, LF, yF) => {
    yF.d(LF, {
      Ab: () => qF,
      B: () => uF,
      F: () => pF,
      G: () => wF,
      K: () => AF,
      N: () => CF,
      P: () => rF,
      S: () => MF,
      W: () => HF,
      Z: () => bF,
      ab: () => fF,
      d: () => DF,
      eb: () => QF,
      h: () => KF,
      hb: () => GF,
      ib: () => eF,
      j: () => tF,
      jb: () => JF,
      kb: () => vF,
      n: () => ZF,
      ob: () => PF,
      p: () => gF,
      qb: () => UF,
      r: () => RF,
      t: () => nF,
      ub: () => aF,
      v: () => IF,
      x: () => NF,
      xb: () => WF
    });
    var EF = yF(12226),
      VF = yF(12195);
    const UF = {
        min: 25,
        max: 500,
        step: 5
      },
      ZF = {
        min: 25,
        max: 100,
        step: 5
      },
      pF = {
        min: 0,
        max: .4,
        step: .01
      },
      uF = {
        min: 25,
        max: 300,
        step: 5
      },
      HF = {
        min: .5,
        max: 6,
        step: .1
      },
      NF = (FF, LF) => {
        if (!Number.isFinite(FF)) return LF.min;
        const yF = LF.min + Math.round((FF - LF.min) / LF.step) * LF.step,
          EF = Math.min(LF.max, Math.max(LF.min, yF));
        return Math.round(1e3 * EF) / 1e3
      },
      rF = FF => `${Math.round(FF)}%`,
      AF = FF => rF(100 * FF),
      CF = FF => `${FF.toFixed(1)}\xd7`,
      JF = [{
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
      GF = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      eF = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      bF = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      vF = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      QF = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      MF = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      wF = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      aF = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      RF = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      qF = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      gF = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      fF = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      tF = {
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
      XF = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      kF = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      PF = EF.c.map((FF => {
        let {
          group: LF,
          actions: yF
        } = FF;
        const EF = yF.map((FF => ({
          kind: "action",
          action: FF
        })));
        return {
          titleKey: XF[LF],
          rows: "gameplay" === LF ? [...kF, ...EF] : EF
        }
      })),
      nF = VF.V.filter((FF => "Home" !== FF)),
      IF = 1e4;
    class DF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = FF, this.openButton = LF, this.accepts = yF, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(FF, LF) {
        var yF;
        this.updateIgnored(FF, LF);
        const EF = LF - (null !== (yF = this.startMs) && void 0 !== yF ? yF : LF) >= 250;
        for (const VF of nF)
          if (VF !== this.cancelButton && EF && !this.ignoredUntilMs.has(VF) && FF.wasPressed(VF) && this.accepts(VF)) return {
            kind: "bind",
            button: VF
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (FF.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = LF
        }
        return null === this.cancelDownAtMs ? null : FF.isHeld(this.cancelButton) && LF - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : FF.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(FF) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (FF - this.cancelDownAtMs) / 700)
      }
      updateIgnored(FF, LF) {
        if (null === this.startMs) {
          this.startMs = LF;
          for (const LF of nF) FF.isDown(LF) && this.ignoredUntilMs.set(LF, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, LF + 250)
        }
        for (const [yF, EF] of this.ignoredUntilMs) {
          const VF = FF.isDown(yF);
          EF === 1 / 0 ? VF || yF !== this.openButton ? VF || this.ignoredUntilMs.delete(yF) : this.ignoredUntilMs.set(yF, LF + 250) : LF >= EF ? this.ignoredUntilMs.delete(yF) : VF && this.ignoredUntilMs.set(yF, 1 / 0)
        }
      }
    }
    const WF = 6e3;
    class KF {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(FF, LF) {
        let {
          pressed: yF,
          held: EF
        } = FF;
        if (yF) {
          const FF = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== FF && LF - FF < 1500 ? [...this.pressesAtMs, LF] : [LF], this.pressesAtMs.length >= 3) return 1
        }
        return EF ? (this.downAtMs ??= LF, Math.min(1, (LF - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12757: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => CF,
      f: () => AF,
      j: () => VF.l,
      l: () => VF.m,
      p: () => VF.n,
      s: () => VF.p
    });
    var EF = yF(3175),
      VF = yF(1563);
    const UF = FF => {
        const LF = [];
        let yF = FF;
        for (; yF && yF !== document.body;) {
          const FF = getComputedStyle(yF).zIndex;
          "auto" !== FF && LF.push(Number(FF) || 0), yF = yF.parentElement
        }
        return LF.reverse()
      },
      ZF = (FF, LF) => {
        const yF = ((FF, LF) => {
          const yF = Math.max(FF.length, LF.length);
          for (let UF = 0; UF < yF; UF++) {
            var EF, VF;
            const yF = (null !== (EF = FF[UF]) && void 0 !== EF ? EF : 0) - (null !== (VF = LF[UF]) && void 0 !== VF ? VF : 0);
            if (0 !== yF) return yF
          }
          return 0
        })(UF(FF), UF(LF));
        if (0 !== yF) return yF > 0;
        if (FF.contains(LF)) return !1;
        if (LF.contains(FF)) return !0;
        const EF = FF.compareDocumentPosition(LF);
        return !!(EF & Node.DOCUMENT_POSITION_PRECEDING) || !(EF & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      pF = (FF, LF) => {
        var yF;
        return null !== (yF = ZF(FF.root, LF.root)) && void 0 !== yF ? yF : FF.order > LF.order
      },
      uF = (FF, LF) => LF.some((LF => !LF.contains(FF) && !FF.contains(LF) && !0 === ZF(LF, FF)));
    let HF = null,
      NF = null,
      rF = -1;
    const AF = () => {
        var FF;
        const LF = null === (FF = document.timeline) || void 0 === FF ? void 0 : FF.currentTime,
          yF = "number" === typeof LF ? LF : null;
        if (null !== yF && yF === NF && rF === (0, VF.d)()) return HF;
        let UF = null;
        const ZF = [],
          AF = [...document.querySelectorAll("[data-pad-covers]")].filter(EF.m);
        for (const HF of (0, VF.f)()) {
          const FF = HF.getRoot(),
            LF = !!FF && (0, EF.m)(FF) && !uF(FF, AF);
          if (HF.shown && !LF && ZF.push(HF), HF.shown = LF, !FF || !LF) continue;
          const yF = {
            layer: HF,
            root: FF,
            order: HF.order
          };
          UF && !pF(yF, UF) || (UF = yF)
        }
        HF = UF, NF = yF, rF = (0, VF.d)();
        for (const EF of ZF)(0, VF.j)(EF);
        return HF
      },
      CF = () => {
        const FF = AF();
        return !(null === FF || void 0 === FF || !FF.layer.close) && (FF.layer.close(), NF = null, !0)
      }
  },
  12743: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    let EF = null;
    const VF = function(FF) {
        const LF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return EF = LF, () => {
          EF === LF && (EF = null)
        }
      },
      UF = () => {
        var FF;
        return null !== (FF = EF) && void 0 !== FF && FF.canCycle() ? EF.cycle : null
      }
  },
  12769: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      e: () => VF
    });
    var EF = yF(22);
    const VF = "localBlockBroken";

    function UF() {
      return {
        onPlayerChangeBlock(FF, LF, yF, UF, ZF, pF) {
          "Air" === pF && EF.j.Hr(VF)
        }
      }
    }
  },
  12751: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(1521);

    function VF(FF, LF) {
      var yF, VF;
      try {
        const yF = (0, EF.c)();
        if ("function" === typeof yF) {
          const EF = new yF(FF, LF);
          if (EF.type === FF) return EF
        }
      } catch {}
      const UF = document.createEvent("Event");
      return UF.initEvent(FF, null !== (yF = null === LF || void 0 === LF ? void 0 : LF.bubbles) && void 0 !== yF && yF, null !== (VF = null === LF || void 0 === LF ? void 0 : LF.cancelable) && void 0 !== VF && VF), UF
    }
  },
  12280: (FF, LF, yF) => {
    var EF = {
      "./nintendo/A.svg": 12284,
      "./nintendo/B.svg": 12288,
      "./nintendo/Down.svg": 12292,
      "./nintendo/Home.svg": 12296,
      "./nintendo/LB.svg": 12304,
      "./nintendo/LS.svg": 12308,
      "./nintendo/LT.svg": 12314,
      "./nintendo/Left.svg": 12321,
      "./nintendo/LeftStick.svg": 12326,
      "./nintendo/Menu.svg": 12329,
      "./nintendo/RB.svg": 12336,
      "./nintendo/RS.svg": 12339,
      "./nintendo/RT.svg": 12345,
      "./nintendo/Right.svg": 12347,
      "./nintendo/RightStick.svg": 12350,
      "./nintendo/Up.svg": 12356,
      "./nintendo/View.svg": 12360,
      "./nintendo/X.svg": 12363,
      "./nintendo/Y.svg": 12372,
      "./playstation/A.svg": 12376,
      "./playstation/B.svg": 12382,
      "./playstation/Down.svg": 12390,
      "./playstation/Home.svg": 12392,
      "./playstation/LB.svg": 12396,
      "./playstation/LS.svg": 12398,
      "./playstation/LT.svg": 12400,
      "./playstation/Left.svg": 12406,
      "./playstation/LeftStick.svg": 12413,
      "./playstation/Menu.svg": 12418,
      "./playstation/RB.svg": 12426,
      "./playstation/RS.svg": 12434,
      "./playstation/RT.svg": 12439,
      "./playstation/Right.svg": 12448,
      "./playstation/RightStick.svg": 12451,
      "./playstation/Up.svg": 12457,
      "./playstation/View.svg": 12464,
      "./playstation/X.svg": 12473,
      "./playstation/Y.svg": 12479,
      "./steamdeck/A.svg": 12485,
      "./steamdeck/B.svg": 12487,
      "./steamdeck/Down.svg": 12496,
      "./steamdeck/Home.svg": 12503,
      "./steamdeck/LB.svg": 12507,
      "./steamdeck/LS.svg": 12509,
      "./steamdeck/LT.svg": 12511,
      "./steamdeck/Left.svg": 12518,
      "./steamdeck/LeftStick.svg": 12521,
      "./steamdeck/Menu.svg": 12525,
      "./steamdeck/RB.svg": 12532,
      "./steamdeck/RS.svg": 12539,
      "./steamdeck/RT.svg": 12542,
      "./steamdeck/Right.svg": 12546,
      "./steamdeck/RightStick.svg": 12552,
      "./steamdeck/Up.svg": 12559,
      "./steamdeck/View.svg": 12568,
      "./steamdeck/X.svg": 12573,
      "./steamdeck/Y.svg": 12577,
      "./xbox/A.svg": 12579,
      "./xbox/B.svg": 12586,
      "./xbox/Down.svg": 12592,
      "./xbox/Home.svg": 12595,
      "./xbox/LB.svg": 12604,
      "./xbox/LS.svg": 12610,
      "./xbox/LT.svg": 12613,
      "./xbox/Left.svg": 12621,
      "./xbox/LeftStick.svg": 12623,
      "./xbox/Menu.svg": 12629,
      "./xbox/RB.svg": 12635,
      "./xbox/RS.svg": 12637,
      "./xbox/RT.svg": 12640,
      "./xbox/Right.svg": 12647,
      "./xbox/RightStick.svg": 12655,
      "./xbox/Up.svg": 12663,
      "./xbox/View.svg": 12666,
      "./xbox/X.svg": 12672,
      "./xbox/Y.svg": 12681
    };

    function VF(FF) {
      var LF = UF(FF);
      return yF(LF)
    }

    function UF(FF) {
      if (!yF.o(EF, FF)) {
        var LF = new Error("Cannot find module '" + FF + "'");
        throw LF.code = "MODULE_NOT_FOUND", LF
      }
      return EF[FF]
    }
    VF.keys = function() {
      return Object.keys(EF)
    }, VF.resolve = UF, FF.exports = VF, VF.id = 12280
  },
  12284: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12288: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12292: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12296: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12304: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12308: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12314: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12321: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12326: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12329: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12336: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12339: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12345: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12347: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12350: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12356: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12360: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12363: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12372: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12376: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12382: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12390: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12392: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12396: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12398: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12400: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12406: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12413: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12418: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12426: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12434: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12439: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12448: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12451: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12457: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12464: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12473: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12479: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12485: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12487: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12496: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12503: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12507: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12509: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12511: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12518: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12521: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12525: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12532: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12539: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12542: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12546: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12552: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12559: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12568: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12573: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12577: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12579: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12586: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12592: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12595: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12604: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12610: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12613: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12621: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12623: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12629: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12635: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12637: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12640: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12647: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12655: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12663: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12666: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12672: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12681: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);