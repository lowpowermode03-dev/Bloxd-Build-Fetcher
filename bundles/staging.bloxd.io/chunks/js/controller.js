export const id = 37;
export const ids = [37];
export const modules = {
  12309: (VV, GV, FV) => {
    var kV = {
      "./nintendo/A.svg": 12318,
      "./nintendo/B.svg": 12322,
      "./nintendo/Down.svg": 12328,
      "./nintendo/Home.svg": 12334,
      "./nintendo/LB.svg": 12342,
      "./nintendo/LS.svg": 12344,
      "./nintendo/LT.svg": 12351,
      "./nintendo/Left.svg": 12354,
      "./nintendo/LeftStick.svg": 12363,
      "./nintendo/Menu.svg": 12367,
      "./nintendo/RB.svg": 12372,
      "./nintendo/RS.svg": 12381,
      "./nintendo/RT.svg": 12388,
      "./nintendo/Right.svg": 12391,
      "./nintendo/RightStick.svg": 12396,
      "./nintendo/Up.svg": 12400,
      "./nintendo/View.svg": 12408,
      "./nintendo/X.svg": 12417,
      "./nintendo/Y.svg": 12423,
      "./playstation/A.svg": 12427,
      "./playstation/B.svg": 12432,
      "./playstation/Down.svg": 12438,
      "./playstation/Home.svg": 12446,
      "./playstation/LB.svg": 12455,
      "./playstation/LS.svg": 12460,
      "./playstation/LT.svg": 12463,
      "./playstation/Left.svg": 12467,
      "./playstation/LeftStick.svg": 12472,
      "./playstation/Menu.svg": 12481,
      "./playstation/RB.svg": 12484,
      "./playstation/RS.svg": 12486,
      "./playstation/RT.svg": 12492,
      "./playstation/Right.svg": 12494,
      "./playstation/RightStick.svg": 12498,
      "./playstation/Up.svg": 12501,
      "./playstation/View.svg": 12504,
      "./playstation/X.svg": 12512,
      "./playstation/Y.svg": 12517,
      "./steamdeck/A.svg": 12522,
      "./steamdeck/B.svg": 12527,
      "./steamdeck/Down.svg": 12533,
      "./steamdeck/Home.svg": 12536,
      "./steamdeck/LB.svg": 12539,
      "./steamdeck/LS.svg": 12547,
      "./steamdeck/LT.svg": 12556,
      "./steamdeck/Left.svg": 12562,
      "./steamdeck/LeftStick.svg": 12567,
      "./steamdeck/Menu.svg": 12574,
      "./steamdeck/RB.svg": 12583,
      "./steamdeck/RS.svg": 12588,
      "./steamdeck/RT.svg": 12596,
      "./steamdeck/Right.svg": 12604,
      "./steamdeck/RightStick.svg": 12610,
      "./steamdeck/Up.svg": 12612,
      "./steamdeck/View.svg": 12620,
      "./steamdeck/X.svg": 12623,
      "./steamdeck/Y.svg": 12630,
      "./xbox/A.svg": 12634,
      "./xbox/B.svg": 12641,
      "./xbox/Down.svg": 12650,
      "./xbox/Home.svg": 12659,
      "./xbox/LB.svg": 12664,
      "./xbox/LS.svg": 12673,
      "./xbox/LT.svg": 12677,
      "./xbox/Left.svg": 12684,
      "./xbox/LeftStick.svg": 12692,
      "./xbox/Menu.svg": 12701,
      "./xbox/RB.svg": 12709,
      "./xbox/RS.svg": 12714,
      "./xbox/RT.svg": 12719,
      "./xbox/Right.svg": 12721,
      "./xbox/RightStick.svg": 12730,
      "./xbox/Up.svg": 12734,
      "./xbox/View.svg": 12738,
      "./xbox/X.svg": 12745,
      "./xbox/Y.svg": 12750
    };

    function iV(VV) {
      var GV = lV(VV);
      return FV(GV)
    }

    function lV(VV) {
      if (!FV.o(kV, VV)) {
        var GV = new Error("Cannot find module '" + VV + "'");
        throw GV.code = "MODULE_NOT_FOUND", GV
      }
      return kV[VV]
    }
    iV.keys = function() {
      return Object.keys(kV)
    }, iV.resolve = lV, VV.exports = iV, iV.id = 12309
  },
  12828: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => lV,
      l: () => fV,
      m: () => yV
    });
    var kV = FV(2674);

    function iV() {
      var VV, GV;
      return null !== (VV = null === (GV = kV.b.get("_spectatorHud")) || void 0 === GV ? void 0 : GV.watchingId) && void 0 !== VV ? VV : null
    }

    function lV() {
      return null !== iV()
    }

    function fV(VV) {
      return function() {
        lV() || VV(...arguments)
      }
    }

    function KV(VV, GV) {
      if (null === VV || void 0 === VV) return !1;
      const FV = iV();
      return null === FV ? GV(VV) : `${VV}` === `${FV}`
    }

    function yV(VV) {
      let GV = iV();
      return kV.b.subscribe("_spectatorHud", (() => {
        const FV = iV();
        FV !== GV && (GV = FV, VV(FV))
      }))
    }
  },
  12258: (VV, GV, FV) => {
    FV.d(GV, {
      C: () => LV,
      F: () => jV,
      d: () => fV,
      e: () => iV,
      h: () => lV,
      k: () => MV,
      o: () => XV,
      s: () => IV,
      w: () => KV,
      z: () => kV
    });
    const kV = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      iV = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: kV
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      lV = {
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
      fV = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      KV = VV => {
        var GV;
        return null !== (GV = fV.find((GV => GV.includes(VV)))) && void 0 !== GV ? GV : [VV]
      },
      yV = Object.fromEntries(iV.flatMap((VV => {
        let {
          group: GV,
          actions: FV
        } = VV;
        return FV.map((VV => [VV, GV]))
      }))),
      IV = VV => yV[VV],
      dV = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      XV = VV => {
        var GV;
        return [IV(VV), ...null !== (GV = dV[VV]) && void 0 !== GV ? GV : []]
      },
      MV = new Set(["menu", "inventory", "keyboard"]),
      LV = {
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
      jV = new Set(["forward", "backward", "left", "right"])
  },
  12250: (VV, GV, FV) => {
    FV.d(GV, {
      B: () => AV,
      C: () => wV,
      D: () => cV,
      E: () => dV,
      H: () => TV,
      K: () => BV,
      b: () => YV,
      e: () => OV,
      i: () => MV,
      k: () => LV,
      m: () => DV,
      q: () => aV,
      s: () => pV,
      u: () => oV,
      y: () => mV
    });
    var kV = FV(12258),
      iV = FV(12265),
      lV = FV(12225),
      fV = FV(12281);
    const KV = VV => {
        var GV, FV;
        return null !== (GV = null === (FV = kV.d.find((GV => {
          let [FV] = GV;
          return FV === VV
        }))) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : VV
      },
      yV = (VV, GV) => {
        var FV;
        const iV = KV(GV);
        return null !== (FV = VV[iV]) && void 0 !== FV ? FV : kV.h[iV]
      },
      IV = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((VV => {
        let [GV, FV] = VV;
        return [
          [GV, FV],
          [FV, GV]
        ]
      }))),
      dV = (VV, GV) => null !== VV && void 0 !== VV ? VV : "nintendo" === GV,
      XV = VV => dV((0, iV.i)().swapConfirmBack, (0, iV.l)()) && IV.get(VV) || VV,
      MV = VV => yV((0, iV.i)().bindings, XV(VV)),
      LV = VV => kV.h[KV(XV(VV))],
      jV = Object.keys(kV.h),
      RV = VV => "gameplay" === (0, kV.s)(VV) ? ["gameplay"] : (0, kV.o)(VV),
      eV = (VV, GV) => {
        const FV = RV(GV);
        return RV(VV).some((VV => FV.includes(VV)))
      },
      gV = (VV, GV, FV) => {
        const iV = yV(VV, GV),
          fV = new Set((0, kV.w)(GV)),
          IV = [...fV];
        for (let kV = IV.pop(); kV; kV = IV.pop())
          for (const GV of jV) {
            const lV = yV(VV, GV);
            fV.has(GV) || lV !== FV && lV !== iV || !eV(kV, GV) || (fV.add(GV), IV.push(GV))
          }
        const dV = {
          ...VV
        };
        for (const XV of fV) {
          const GV = yV(VV, XV) === iV ? FV : iV,
            fV = (0, kV.o)(XV).some((VV => kV.k.has(VV)));
          if ((0, lV.H)(GV) && fV) return null;
          dV[KV(XV)] = GV
        }
        for (const lV of Object.keys(dV)) dV[lV] === kV.h[lV] && delete dV[lV];
        return dV
      },
      YV = (VV, GV) => null !== gV((0, iV.i)().bindings, XV(VV), GV),
      wV = (VV, GV) => {
        if (MV(VV) === GV) return !0;
        const FV = gV((0, iV.i)().bindings, XV(VV), GV);
        return !!FV && ((0, iV.o)({
          bindings: FV
        }), !0)
      },
      oV = (VV, GV) => {
        const FV = (0, kV.w)(GV);
        return jV.filter((GV => KV(GV) === GV && !FV.includes(GV) && yV(VV, XV(GV)) !== MV(GV)))
      },
      OV = ["southpaw", "triggersSwapped"],
      tV = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      qV = VV => Object.keys(tV[VV]),
      AV = (VV, GV) => "southpaw" === VV ? GV.swapSticks : qV(VV).every((FV => yV(GV.bindings, FV) === tV[VV][FV])),
      TV = (VV, GV) => {
        const FV = (0, iV.i)();
        let lV = FV.bindings;
        for (const iV of qV(VV)) {
          const FV = GV ? tV[VV][iV] : kV.h[iV];
          if (lV = gV(lV, iV, FV), !lV) return !1
        }
        return (0, iV.o)({
          swapSticks: "southpaw" === VV ? GV : FV.swapSticks,
          bindings: lV
        }), !0
      },
      cV = () => {
        (0, iV.o)({
          swapSticks: !1,
          bindings: {}
        })
      },
      pV = () => (0, iV.i)().swapSticks ? "RightStick" : "LeftStick",
      aV = () => (0, iV.i)().swapSticks ? "LeftStick" : "RightStick",
      BV = VV => (0, iV.i)().swapSticks && (0, lV.H)(VV),
      mV = VV => BV(VV) ? pV() : aV(),
      DV = VV => {
        if (kV.F.has(VV)) return pV();
        const GV = kV.C[VV];
        return GV && ("leaderboard" !== GV || (0, fV.i)(VV, (0, fV.e)())) ? MV(GV) : null
      }
  },
  12213: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ControllerCategory: () => OK,
      ControllerGlyph: () => oi,
      ControllerRoot: () => wf,
      PadLobbyShortcuts: () => rf,
      PadSneakChip: () => pf,
      PadTooltip: () => Bf,
      attachPressToContinue: () => xf,
      getBoundButton: () => dV.i,
      getControllerSettings: () => MV.i,
      getGlyphForNoaAction: () => dV.m,
      getInventoryCursorState: () => qK,
      getMenuShortcutButton: () => zF,
      getPadGlyphIconName: () => qf,
      getPadGlyphIconUrl: () => Af,
      getPadRepeatTiming: () => RV.c,
      handOverPadFocus: () => TK,
      hasActivePad: () => tK,
      isPadSteppingSlots: () => AK
    });
    const kV = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var iV = FV(1565),
      lV = FV(1920),
      fV = FV(12218),
      KV = FV(89),
      yV = FV(21),
      IV = FV(27),
      dV = FV(12250),
      XV = FV(12288),
      MV = FV(12265),
      LV = FV(12293),
      jV = FV(12225),
      RV = FV(12758),
      eV = FV(12764),
      gV = FV(2325);
    const YV = (VV, GV, FV) => Math.max(GV, Math.min(FV, VV)),
      wV = VV => Math.min(VV.width, VV.height) / 720,
      oV = VV => Math.max(.15, VV);
    class OV {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(VV, GV) {
        const FV = Math.hypot(VV.x, VV.y) >= (VV => Math.max(.3, VV))(GV);
        return this.locked ? (this.locked = FV, !1) : FV
      }
    }
    const tV = (VV, GV) => {
        const FV = YV(GV.dtMs, 0, 100),
          kV = FV / 1e3,
          iV = wV(GV.viewport) * (GV.cursorSpeedPercent / 100),
          lV = (0, jV.h)(GV.stick, oV(GV.moveDeadzone)),
          fV = Math.hypot(lV.x, lV.y),
          KV = ((VV, GV, FV) => {
            if (GV < .3) return 0;
            const kV = FV / 350;
            return GV >= .85 ? Math.min(1, VV + kV) : Math.max(0, VV - kV)
          })(VV.speedRamp, fV, FV);
        let yV = VV.x,
          IV = VV.y;
        if (fV > 0) {
          const VV = .45 + .55 * KV,
            FV = GV.context.overInteractive ? .45 : 1,
            dV = 1400 * (VV => {
              const GV = YV(VV, 0, 1);
              return .3 * GV + .7 * GV * GV
            })(fV) * iV * VV * FV;
          yV += lV.x / fV * dV * kV, IV += lV.y / fV * dV * kV
        }
        const dV = Math.hypot(GV.dpad.x, GV.dpad.y);
        if (dV > 0) {
          const VV = 500 * iV;
          yV += GV.dpad.x / dV * VV * kV, IV += GV.dpad.y / dV * VV * kV
        }
        const XV = GV.context.magnetTarget;
        if (XV && fV < .3 && 0 === dV) {
          const VV = ((VV, GV, FV, kV, iV) => {
            const lV = GV.x - VV.x,
              fV = GV.y - VV.y,
              KV = Math.hypot(lV, fV);
            if (0 === KV) return {
              x: 0,
              y: 0
            };
            const yV = Math.min(KV, iV * (1 - kV / .3));
            let IV = lV / KV * yV,
              dV = fV / KV * yV;
            if (kV > 0) {
              const VV = FV.x / kV,
                GV = FV.y / kV,
                iV = IV * VV + dV * GV;
              iV < 0 && (IV -= iV * VV, dV -= iV * GV)
            }
            return {
              x: IV,
              y: dV
            }
          })({
            x: yV,
            y: IV
          }, XV, lV, fV, 120 * wV(GV.viewport) * kV);
          yV += VV.x, IV += VV.y
        }
        return {
          x: YV(yV, 0, Math.max(0, GV.viewport.width - 1)),
          y: YV(IV, 0, Math.max(0, GV.viewport.height - 1)),
          speedRamp: KV
        }
      },
      qV = VV => {
        const GV = (0, jV.h)(VV, .2);
        return 0 !== GV.x || 0 !== GV.y
      },
      AV = (VV, GV) => {
        const FV = (0, jV.h)(VV, .2),
          kV = Math.hypot(FV.x, FV.y);
        if (0 === kV) return {
          x: 0,
          y: 0
        };
        const iV = kV * kV * 1600,
          lV = YV(GV, 0, 100) / 1e3;
        return {
          x: FV.x / kV * iV * lV,
          y: FV.y / kV * iV * lV
        }
      },
      TV = (VV, GV) => "y" === GV ? VV.scrollHeight > VV.clientHeight + 1 : VV.scrollWidth > VV.clientWidth + 1,
      cV = (VV, GV) => {
        if (!TV(VV, GV)) return !1;
        const FV = getComputedStyle(VV),
          kV = "y" === GV ? FV.overflowY : FV.overflowX;
        return "auto" === kV || "scroll" === kV
      },
      pV = (VV, GV, FV) => {
        for (let lV = VV instanceof HTMLElement ? VV : null !== (kV = null === VV || void 0 === VV ? void 0 : VV.parentElement) && void 0 !== kV ? kV : null; lV; lV = lV.parentElement) {
          var kV;
          if (cV(lV, GV)) return lV;
          if (lV === FV) return null
        }
        if (FV) return null;
        const iV = document.scrollingElement;
        return iV instanceof HTMLElement && TV(iV, GV) ? iV : null
      },
      aV = new WeakMap,
      BV = (VV, GV) => {
        const FV = performance.now(),
          kV = aV.get(VV);
        if (kV && kV.axis === GV && FV - kV.atMs < 500 && (!kV.container || kV.container.isConnected)) return kV.container;
        const iV = mV(VV, GV);
        return aV.set(VV, {
          axis: GV,
          atMs: FV,
          container: iV
        }), iV
      },
      mV = (VV, GV) => {
        let FV = cV(VV, GV) ? VV : null,
          kV = FV ? FV.clientWidth * FV.clientHeight : 0;
        for (const iV of VV.querySelectorAll("*")) {
          const VV = iV.clientWidth * iV.clientHeight;
          VV > kV && cV(iV, GV) && (FV = iV, kV = VV)
        }
        return FV
      },
      DV = (VV, GV, FV) => "y" === GV ? FV < 0 ? VV.scrollTop > 0 : VV.scrollTop + VV.clientHeight < VV.scrollHeight - 1 : FV < 0 ? VV.scrollLeft > 0 : VV.scrollLeft + VV.clientWidth < VV.scrollWidth - 1,
      CV = (VV, GV, FV) => {
        "y" === GV ? VV.scrollBy({
          top: FV,
          behavior: "instant"
        }) : VV.scrollBy({
          left: FV,
          behavior: "instant"
        })
      },
      UV = VV => {
        if (!VV || VV === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const GV = VV.getBoundingClientRect(),
          FV = Math.max(0, GV.left),
          kV = Math.max(0, GV.top);
        return new DOMRect(FV, kV, Math.min(window.innerWidth, GV.right) - FV, Math.min(window.innerHeight, GV.bottom) - kV)
      },
      JV = (VV, GV) => VV.left < GV.right && GV.left < VV.right && VV.top < GV.bottom && GV.top < VV.bottom;
    var EV = FV(76),
      uV = FV(1414),
      rV = FV.n(uV),
      ZV = FV(1444);
    let WV = 0,
      vV = !1;
    class SV {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(VV) {
        this.element = VV, this.shownKey = "", this.gap = null
      }
      show(VV) {
        const GV = this.element;
        if (!GV) return;
        const FV = VV ? this.keepOnScreen(GV, VV) : null,
          kV = FV ? `${FV.left},${FV.top},${FV.width},${FV.height}` : "";
        if (kV === this.shownKey) return;
        const iV = "" === this.shownKey;
        this.shownKey = kV, GV.classList.toggle("Visible", null !== FV), FV && (GV.classList.toggle("Snap", iV), GV.style.width = `${FV.width}px`, GV.style.height = `${FV.height}px`, GV.style.transform = `translate(${FV.left}px, ${FV.top}px)`, iV && (GV.offsetWidth, GV.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(VV, GV) {
        var FV;
        const kV = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!vV){vV=!0;const VV=document.createElement("div");VV.setAttribute("aria-hidden","true"),VV.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(VV),new ResizeObserver((()=>{WV++})).observe(VV)}return String(WV)})()}`;
        (null === (FV = this.gap) || void 0 === FV ? void 0 : FV.key) !== kV && (this.gap = {
          px: parseFloat(getComputedStyle(VV).paddingLeft) || 0,
          key: kV
        });
        const iV = this.gap.px + 2,
          lV = Math.max(GV.left, iV),
          fV = Math.max(GV.top, iV),
          KV = Math.min(GV.left + GV.width, window.innerWidth - iV),
          yV = Math.min(GV.top + GV.height, window.innerHeight - iV);
        return KV <= lV || yV <= fV ? GV : {
          left: lV,
          top: fV,
          width: KV - lV,
          height: yV - fV
        }
      }
    }
    const PV = VV => {
      let {
        placer: GV,
        className: FV
      } = VV;
      const kV = (0, EV.useCallback)((VV => {
        GV.setElement(VV)
      }), [GV]);
      return (0, ZV.jsx)("div", {
        ref: kV,
        className: rV()("PadReticle", FV),
        "aria-hidden": !0
      })
    };
    var HV = FV(12767);
    const nV = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const xV = new class {
      constructor() {
        this.state = nV, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(VV) {
        if (GV = this.state, FV = VV, (GV.visible || FV.visible) && (GV.visible !== FV.visible || GV.x !== FV.x || GV.y !== FV.y || GV.pressed !== FV.pressed)) {
          var GV, FV;
          this.state = VV;
          for (const GV of this.listeners) GV(VV)
        }
      }
      hide() {
        this.set(nV)
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    };
    var sV = FV(12776);
    const NV = (VV, GV) => {
        let {
          kind: FV,
          holding: kV,
          hasPress: iV,
          hasBack: lV,
          slotHasItem: fV
        } = GV;
        switch (VV) {
          case "primary":
            return "slot" === FV ? "slotPrimary" : "recipe" === FV || "button" === FV ? iV ? "pressPrimary" : "click" : "textField" === FV ? "openKeyboard" : null;
          case "secondary":
            return "slot" === FV ? "slotSecondary" : "button" !== FV && "recipe" !== FV || !iV ? null : "pressSecondary";
          case "quickMove":
            return "slot" === FV && fV ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === FV && fV && !kV ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return kV ? "cancel" : lV ? "pressBack" : "close"
        }
      },
      zV = VV => {
        const GV = [];
        if (VV.hotbarPicking) return GV.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), GV.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), GV;
        if (VV.holding) "slot" === VV.kind ? (GV.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), GV.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === VV.kind && GV.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), GV.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), GV.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), VV.openButtonCloses && GV.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var FV;
          "slot" === VV.kind && VV.slotHasItem ? (GV.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), GV.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), GV.push({
            actions: ["inventoryQuickMove"],
            labelKey: VV.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), GV.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), GV.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== VV.kind && "recipe" !== VV.kind || !VV.pressHints ? "button" === VV.kind || "recipe" === VV.kind ? GV.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === VV.kind && GV.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (VV.pressHints.primary && GV.push({
            actions: ["inventoryPrimary"],
            labelKey: VV.pressHints.primary
          }), VV.pressHints.secondary && GV.push({
            actions: ["inventorySecondary"],
            labelKey: VV.pressHints.secondary
          }));
          const kV = null === (FV = VV.pressHints) || void 0 === FV ? void 0 : FV.back;
          kV && GV.push({
            actions: ["inventoryClose"],
            labelKey: kV
          });
          const iV = [];
          VV.openButtonCloses && iV.push("inventory"), kV || iV.push("inventoryClose"), iV.length > 0 && GV.push({
            actions: iV,
            labelKey: "inventoryClose"
          })
        }
        return GV.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), VV.hasCategories ? GV.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : VV.hasList && GV.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), GV
      };
    var bV = FV(12778),
      hV = FV(3180);
    class QV {
      constructor(VV) {
        this.probes = VV, this.byContainer = new Map, this.byParent = new Map
      }
      find(VV, GV) {
        const FV = pV(VV, "y", GV);
        if (!FV) return null;
        let kV = this.byContainer.get(FV);
        return kV || (this.probes.push({
          element: FV,
          rect: kG(FV.getBoundingClientRect())
        }), kV = {
          container: FV,
          box: UV(FV),
          group: FG(FV)
        }, this.byContainer.set(FV, kV)), kV
      }
      findForParent(VV, GV) {
        let FV = this.byParent.get(VV);
        return void 0 === FV && (FV = this.find(VV, GV), this.byParent.set(VV, FV)), FV
      }
    }
    const VG = new WeakMap;
    let GG = 0;
    const FG = VV => {
        let GV = VG.get(VV);
        return GV || (GV = "el:" + GG++, VG.set(VV, GV)), GV
      },
      kG = VV => ({
        left: VV.left,
        top: VV.top,
        width: VV.width,
        height: VV.height
      }),
      iG = VV => VV.width > 0 && VV.height > 0,
      lG = (VV, GV) => iG(VV) && VV.left + VV.width > 0 && VV.top + VV.height > 0 && VV.left < GV.width && VV.top < GV.height,
      fG = (VV, GV, FV) => {
        const kV = VV.top + VV.height / 2;
        return lG(VV, GV) && (!FV || kV >= FV.top && kV <= FV.bottom)
      },
      KG = VV => ({
        x: VV.left + VV.width / 2,
        y: VV.top + VV.height / 2
      }),
      yG = (VV, GV, FV) => VV < 0 ? FV >= 0 ? 0 : GV - 1 : ((VV + FV) % GV + GV) % GV,
      IG = VV => "Left" === VV || "Right" === VV,
      dG = (VV, GV, FV) => {
        const kV = IG(FV),
          iV = kV ? VV.top : VV.left,
          lV = kV ? VV.height : VV.width,
          fV = kV ? GV.top : GV.left,
          KV = kV ? GV.height : GV.width,
          yV = Math.max(0, Math.max(fV - (iV + lV), iV - (fV + KV)));
        return lV > 1.5 * KV ? {
          gap: yV,
          offset: Math.max(0, fV - iV) + .1 * Math.max(0, iV - fV)
        } : {
          gap: yV,
          offset: Math.abs(fV + KV / 2 - (iV + lV / 2))
        }
      },
      XG = (VV, GV, FV) => {
        const kV = ((VV, GV, FV) => {
          const kV = KG(VV),
            iV = KG(GV),
            lV = IG(FV) ? Math.min(VV.width, GV.width) / 4 : Math.min(VV.height, GV.height) / 4;
          switch (FV) {
            case "Right":
              return iV.x - kV.x >= lV ? Math.max(0, GV.left - (VV.left + VV.width)) : null;
            case "Left":
              return kV.x - iV.x >= lV ? Math.max(0, VV.left - (GV.left + GV.width)) : null;
            case "Down":
              return iV.y - kV.y >= lV ? Math.max(0, GV.top - (VV.top + VV.height)) : null;
            case "Up":
              return kV.y - iV.y >= lV ? Math.max(0, VV.top - (GV.top + GV.height)) : null
          }
        })(VV, GV, FV);
        if (null === kV) return null;
        const iV = dG(VV, GV, FV);
        return kV + 3 * iV.gap + .5 * iV.offset
      },
      MG = (VV, GV) => GV.visible || null !== GV.scrollGroup && GV.scrollGroup === VV.scrollGroup,
      LG = (VV, GV, FV, kV) => {
        let iV = null,
          lV = 1 / 0;
        for (const fV of GV) {
          if (fV.key === VV.key || !MG(VV, fV) || !kV(fV)) continue;
          const GV = XG(VV.rect, fV.rect, FV);
          null !== GV && GV < lV && (iV = fV, lV = GV)
        }
        return iV
      },
      jG = (VV, GV, FV) => {
        const kV = LG(VV, GV, FV, (() => !0));
        if (!kV || IG(FV) || null === VV.scrollGroup || kV.scrollGroup === VV.scrollGroup) return kV;
        const iV = LG(VV, GV, FV, (GV => 0 === dG(VV.rect, GV.rect, FV).gap));
        return null !== iV && void 0 !== iV ? iV : kV
      },
      RG = (VV, GV, FV) => {
        let kV = null,
          iV = 1 / 0;
        for (const lV of GV) {
          if (!lV.visible || FV && !FV(lV)) continue;
          const GV = KG(lV.rect),
            fV = Math.hypot(GV.x - VV.x, GV.y - VV.y);
          fV < iV && (kV = lV, iV = fV)
        }
        return kV
      },
      eG = VV => {
        const {
          rect: GV,
          clip: FV
        } = VV;
        if (!FV) return GV;
        const kV = Math.max(GV.left, FV.left),
          iV = Math.max(GV.top, FV.top);
        return {
          left: kV,
          top: iV,
          width: Math.min(GV.left + GV.width, FV.left + FV.width) - kV,
          height: Math.min(GV.top + GV.height, FV.top + FV.height) - iV
        }
      },
      gG = (VV, GV) => GV.x >= VV.left && GV.x < VV.left + VV.width && GV.y >= VV.top && GV.y < VV.top + VV.height,
      YG = (VV, GV) => {
        let FV = null,
          kV = 1 / 0;
        for (const iV of GV) {
          const GV = eG(iV);
          (iV.visible || iV.clip) && gG(GV, VV) && (GV.width * GV.height < kV && (FV = iV, kV = GV.width * GV.height))
        }
        return FV
      },
      wG = VV => {
        let GV = null;
        for (const FV of VV) {
          if (!FV.visible) continue;
          if (!GV) {
            GV = FV;
            continue
          }
          const VV = Math.min(GV.rect.height, FV.rect.height) / 2,
            kV = FV.rect.top - GV.rect.top;
          (kV < -VV || Math.abs(kV) <= VV && FV.rect.left < GV.rect.left) && (GV = FV)
        }
        return GV
      },
      oG = (VV, GV, FV, kV, iV) => {
        const lV = iV % GV,
          fV = Math.floor(iV / GV);
        return {
          left: VV.left + lV * FV,
          top: VV.top + fV * kV,
          width: VV.width,
          height: VV.height
        }
      },
      OG = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      tG = ".LazyLoadedItemWrapper",
      qG = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      AG = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      TG = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      cG = VV => VV.hasAttribute("data-inven-idx") ? "slot" : VV.hasAttribute("data-recipe-key") ? "recipe" : VV.hasAttribute("data-craft-ingredient") || (0, hV.x)(VV) ? "info" : (0, HV.K)(VV) ? "textField" : "button",
      pG = (VV, GV) => "slot" === GV ? Number(VV.getAttribute("data-inven-idx")) : null,
      aG = VV => VV.matches(tG) ? VV.querySelector(qG) : VV,
      BG = VV => {
        var GV, FV;
        return {
          element: VV,
          recipe: null !== (GV = VV && (null === (FV = aG(VV)) || void 0 === FV ? void 0 : FV.getAttribute("data-recipe-key"))) && void 0 !== GV ? GV : null
        }
      },
      mG = VV => {
        const GV = aG(VV);
        if (!GV) return {
          kind: "pending",
          idx: null
        };
        const FV = cG(GV);
        return {
          kind: FV,
          idx: pG(GV, FV)
        }
      },
      DG = VV => {
        const GV = [];
        for (const [FV, kV] of AG) {
          VV.matches(kV) && GV.push([FV, VV]);
          for (const iV of VV.querySelectorAll(kV)) GV.push([FV, iV])
        }
        return GV
      },
      CG = (VV, GV) => {
        for (const [FV, kV] of VV)
          if (kV.contains(GV)) return FV;
        return "other"
      },
      UG = (VV, GV, FV, kV, iV, lV, fV, KV) => {
        var yV;
        const IV = VV.children,
          dV = kG(IV[0].getBoundingClientRect()),
          XV = [{
            element: IV[0],
            rect: dV
          }];
        if (lV.push(XV[0]), 0 === dV.width || 0 === dV.height) return;
        let MV = 1;
        for (; MV < IV.length && Math.abs(IV[MV].getBoundingClientRect().top - dV.top) < 1;) MV++;
        const LV = VV => {
            const GV = {
              element: IV[VV],
              rect: kG(IV[VV].getBoundingClientRect())
            };
            return lV.push(GV), XV.push(GV), GV.rect
          },
          jV = MV > 1 ? LV(1).left - dV.left : dV.width,
          RV = IV.length > MV ? LV(MV).top - dV.top : dV.height,
          eV = fV.find(VV, GV);
        let gV = null;
        if (eV) {
          var YV;
          const {
            container: VV,
            box: GV
          } = eV;
          gV = null !== (YV = KV.get(VV)) && void 0 !== YV ? YV : null, gV || (gV = {
            top: VV.scrollTop,
            left: VV.scrollLeft,
            box: GV,
            viewport: kV,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, KV.set(VV, gV)), gV.probes.push(...XV)
        }
        const wV = iV.length;
        for (let qV = 0; qV < IV.length; qV++) {
          var oV, OV, tV;
          const VV = IV[qV],
            GV = oG(dV, MV, jV, RV, qV),
            lV = VV.firstElementChild ? VV.querySelector(qG) : null,
            fV = lV ? cG(lV) : "pending";
          iV.push({
            key: FG(VV),
            rect: GV,
            panel: FV,
            scrollGroup: null !== (oV = null === eV || void 0 === eV ? void 0 : eV.group) && void 0 !== oV ? oV : null,
            visible: fG(GV, kV, null === eV || void 0 === eV ? void 0 : eV.box),
            clip: null !== (OV = null === eV || void 0 === eV ? void 0 : eV.box) && void 0 !== OV ? OV : null,
            element: VV,
            kind: fV,
            idx: lV ? pG(lV, fV) : null,
            scrollContainer: null !== (tV = null === eV || void 0 === eV ? void 0 : eV.container) && void 0 !== tV ? tV : null
          })
        }
        null === (yV = gV) || void 0 === yV || yV.targets.push(...iV.slice(wV))
      },
      JG = VV => VV instanceof Element && null !== VV.closest(tG),
      EG = VV => null !== VV.scrollContainer && JG(VV.element);
    class uG {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(VV, GV, FV, kV) {
        this.latched = {
          source: VV,
          focusKey: GV,
          sinceMs: FV,
          hold: {
            id: ++this.presses,
            holdMs: kV
          }
        }
      }
      update(VV, GV, FV) {
        const kV = this.latched;
        return kV ? VV && GV === kV.focusKey ? FV - kV.sinceMs < kV.hold.holdMs ? null : (this.latched = null, kV.source) : (this.latched = null, null) : null
      }
      getHold() {
        var VV, GV;
        return null !== (VV = null === (GV = this.latched) || void 0 === GV ? void 0 : GV.hold) && void 0 !== VV ? VV : null
      }
      reset() {
        this.latched = null
      }
    }
    var rG = FV(12787);
    const ZG = {
        kind: "none"
      },
      WG = VV => ({
        x: VV.clientX,
        y: VV.clientY
      }),
      vG = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class SG {
      constructor() {
        this.hovered = ZG, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(VV, GV, FV, kV, iV) {
        const lV = null !== GV ? {
            kind: "slot",
            idx: GV
          } : FV ? {
            kind: "element",
            element: FV
          } : ZG,
          fV = `${iV}|${Math.round(kV.clientX)},${Math.round(kV.clientY)}`,
          KV = (yV = this.hovered, IV = lV, "slot" === yV.kind && "slot" === IV.kind ? yV.idx === IV.idx : "element" === yV.kind && "element" === IV.kind ? yV.element === IV.element : yV.kind === IV.kind);
        var yV, IV;
        if (KV && fV === this.signature) return;
        const dV = !KV || iV !== this.holding || "" === this.signature;
        this.signature = fV, this.holding = iV, this.lastPoint = kV;
        const XV = this.hovered;
        if (this.hovered = lV, "slot" === lV.kind) return this.leaveElement(XV, null, kV), void(dV ? VV.hover(lV.idx, kV) : VV.moveTo(kV));
        if (KV) return void("element" === lV.kind ? (0, HV.o)(lV.element, lV.element, WG(kV)) : VV.hover(null, kV));
        VV.hover(null, kV);
        const MV = "element" === lV.kind ? lV.element : null;
        "element" === XV.kind ? (0, HV.o)(XV.element, MV, WG(kV)) : MV && (0, HV.o)(null, MV, WG(kV))
      }
      invalidate() {
        this.signature = ""
      }
      clear(VV) {
        const GV = this.hovered;
        this.hovered = ZG, this.signature = "", "none" !== GV.kind && (this.leaveElement(GV, null, this.lastPoint), VV && "slot" === GV.kind && VV.hover(null, this.lastPoint))
      }
      leaveElement(VV, GV, FV) {
        "element" === VV.kind && (0, HV.o)(VV.element, GV, WG(FV))
      }
    }
    class PG {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(VV, GV) {
        qV(VV) && (this.lastTiltedMs = GV)
      }
      allowsClick(VV) {
        return VV - this.lastTiltedMs > 150
      }
    }
    class HG {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(VV) {
        return 0 !== (0, jV.h)(VV, .2).y
      }
      step(VV, GV, FV) {
        VV !== this.container && (this.container = VV, this.remainder = 0);
        const kV = AV(GV, FV).y;
        if (0 === kV) return this.remainder = 0, !1;
        const iV = this.remainder + kV,
          lV = Math.trunc(iV);
        if (this.remainder = iV - lV, 0 === lV) return !1;
        const fV = VV.scrollTop;
        return VV.scrollTop = fV + lV, VV.scrollTop !== fV
      }
      current() {
        var VV;
        return null !== (VV = this.container) && void 0 !== VV && VV.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var nG = FV(12789);
    const xG = "[data-pad-inventory-default]",
      sG = ".HotBarGameItemsContainer .InvenItem.Selected",
      NG = {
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
      zG = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      bG = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      hG = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      QG = [...bG, ...hG],
      VF = () => {
        return VV = (0, dV.i)("inventory"), !QG.map(dV.i).includes(VV) && !(0, jV.H)(VV);
        var VV
      },
      GF = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      FF = (VV, GV) => {
        const FV = !(null === GV || void 0 === GV || !GV.isHolding());
        return function(VV, GV) {
          const FV = VV.find((VV => VV.visible && GV(VV)));
          if (FV) return FV;
          for (var kV = arguments.length, iV = new Array(kV > 2 ? kV - 2 : 0), lV = 2; lV < kV; lV++) iV[lV - 2] = arguments[lV];
          for (const fV of iV) {
            const GV = wG(VV.filter(fV));
            if (GV) return GV
          }
          return wG(VV)
        }(VV, (VV => {
          const {
            element: GV
          } = VV;
          return GV.matches(xG) || null !== GV.querySelector(xG) || GV.matches(sG)
        }), (VV => "slot" === VV.kind ? FV || null !== VV.idx && !(null === GV || void 0 === GV || !GV.hasItemAt(VV.idx)) : "recipe" === VV.kind || "pending" === VV.kind), (VV => "slot" === VV.kind || "button" === VV.kind))
      };
    class kF {
      constructor() {
        this.set = null, this.observer = new MutationObserver((VV => {
          VV.some((VV => !JG(VV.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = VV => {
          this.scrolled(VV.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const VV = [],
              GV = [];
            let FV = !1;
            const kV = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              iV = new Map,
              lV = new QV(GV);
            for (const XV of document.querySelectorAll(OG)) {
              const dV = DG(XV);
              FV ||= null !== XV.querySelector(".CreativeCategoryTab");
              for (const FV of XV.querySelectorAll(`${tG}:first-child`)) {
                const fV = FV.parentElement;
                UG(fV, XV, CG(dV, fV), kV, VV, GV, lV, iV)
              }
              for (const FV of XV.querySelectorAll(qG)) {
                var fV, KV, yV, IV;
                if (FV.closest(tG) || FV.closest("[data-pad-ignore]")) continue;
                const MV = null === (fV = FV.parentElement) || void 0 === fV ? void 0 : fV.closest(qG);
                if (MV && XV.contains(MV)) continue;
                const LV = cG(FV),
                  jV = pG(FV, LV);
                if (-1 === jV) continue;
                const RV = kG(FV.getBoundingClientRect());
                GV.push({
                  element: FV,
                  rect: RV
                });
                const eV = lV.findForParent(FV.parentElement, XV),
                  gV = eV && !iV.has(eV.container) ? eV : null;
                (gV ? iG(RV) : lG(RV, kV)) && VV.push({
                  key: FG(FV),
                  rect: RV,
                  panel: CG(dV, FV),
                  scrollGroup: null !== (KV = null === gV || void 0 === gV ? void 0 : gV.group) && void 0 !== KV ? KV : null,
                  visible: fG(RV, kV, null === gV || void 0 === gV ? void 0 : gV.box),
                  clip: null !== (yV = null === gV || void 0 === gV ? void 0 : gV.box) && void 0 !== yV ? yV : null,
                  element: FV,
                  kind: LV,
                  idx: jV,
                  scrollContainer: null !== (IV = null === gV || void 0 === gV ? void 0 : gV.container) && void 0 !== IV ? IV : null
                })
              }
            }
            for (const [XV, MV] of iV) MV.holdsOthers = GV.some((VV => VV.element !== XV && XV.contains(VV.element) && !VV.element.closest(tG)));
            const dV = new Map;
            for (const XV of VV) dV.set(XV.element, XV);
            return {
              targets: VV,
              byElement: dV,
              hasCategories: FV,
              probes: GV,
              scrollers: iV
            }
          })(), this.observer.disconnect();
          for (const VV of document.querySelectorAll(OG)) this.observer.observe(VV, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(VV) {
        !this.set || VV instanceof Element && ((VV, GV) => {
          const FV = VV.scrollers.get(GV);
          if (!FV || FV.holdsOthers || GV.scrollLeft !== FV.left) return !1;
          const kV = GV.scrollTop - FV.top;
          if (0 === kV) return !0;
          FV.top = GV.scrollTop;
          for (const iV of FV.probes) iV.rect.top -= kV;
          for (const iV of FV.targets) iV.rect.top -= kV, iV.visible = fG(iV.rect, FV.viewport, FV.box);
          return !0
        })(this.set, VV) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((VV => {
          return GV = VV.rect, FV = VV.element.getBoundingClientRect(), !(GV.left === FV.left && GV.top === FV.top && GV.width === FV.width && GV.height === FV.height);
          var GV, FV
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const iF = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(jV.B.map((VV => [VV, (0, RV.b)(jV.D)]))), this.stickRepeat = new jV.b((0, RV.b)(jV.ab)), this.pageUpTimer = (0, RV.b)(jV.Y), this.pageDownTimer = (0, RV.b)(jV.Y), this.stickGate = new OV, this.pointer = null, this.activePress = null, this.dropLatch = new uG, this.scroller = new HG, this.scrollStickClick = new PG, this.hover = new SG, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new SV, this.targets = new kF, this.hasCategories = !1, this.wasShowing = !1, this.state = rG.c, this.isActive = () => (0, bV.g)(), this.isShowing = () => "inventory" === XV.d.getActiveConsumerName() && (0, LV.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, bV.e)()), (0, bV.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var VV;
            this.reopenSlotIdx = null !== (VV = this.focused ? mG(this.focused).idx : null) && void 0 !== VV ? VV : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, bV.r)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = VV => {
            (0, KV.unstable_batchedUpdates)((() => {
              this.frame(VV)
            }))
          }, this.shouldBlockRealPointer = VV => VV.isTrusted && !(0, gV.s)(VV) && this.isShowing(), this.noteRealPointer = VV => {
            VV instanceof MouseEvent && VV.isTrusted && !(0, gV.s)(VV) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = VV.clientX, this.lastRealPointer.y = VV.clientY)
          }, this.wakePressActs = VV => {
            var GV;
            return VV === (0, dV.i)("inventoryClose") ? !(null !== (GV = (0, bV.e)()) && void 0 !== GV && GV.isHolding()) : !(VV !== (0, dV.i)("inventory") || !VF()) || ((0, jV.H)(VV) ? this.isNavButton(VV) : hG.some((GV => (0, dV.i)(GV) === VV)))
          }
        }
        frame(VV) {
          var GV, FV, kV, iV, lV;
          const fV = (0, bV.e)();
          if (!(0, LV.j)()) return void(this.wasShowing && (this.endInteraction(fV), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), VV.wokeDevice && this.focusWakePointer(!(null === fV || void 0 === fV || !fV.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, MV.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const KV = performance.now();
          this.handleNavigation(VV, KV), this.handlePanels(VV), this.handlePaging(VV, KV), this.handleScroll(VV), this.handleButtons(VV, KV, fV), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const yV = this.ensureFocus(),
            IV = this.focusContext(fV);
          this.ring.show(yV);
          const XV = "slot" === IV.kind ? IV.idx : null,
            jV = null !== (GV = null === (FV = IV.actionElement) || void 0 === FV ? void 0 : FV.querySelector(".DoCraftItem")) && void 0 !== GV ? GV : IV.actionElement;
          this.pointer ? (this.hover.sync(fV, XV, jV, ((VV, GV) => {
            const FV = GV ? vG() : 0;
            return {
              clientX: VV.x - FV,
              clientY: VV.y - FV
            }
          })(this.pointer, IV.holding), IV.holding), xV.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: VV.isHeld((0, dV.i)("inventoryPrimary"))
          })) : yV && this.focused && this.hover.sync(fV, XV, jV, ((VV, GV) => {
            if (!GV) return {
              clientX: VV.left + VV.width - 10,
              clientY: VV.top + VV.height / 2 - 10
            };
            const FV = vG();
            return {
              clientX: VV.left + VV.width / 2 - FV,
              clientY: VV.top + VV.height / 2 - FV
            }
          })(yV, IV.holding), IV.holding), this.publishState({
            showing: !0,
            kind: IV.kind,
            holding: IV.holding,
            slotHasItem: IV.slotHasItem,
            pressHints: null !== (kV = null === (iV = IV.press) || void 0 === iV ? void 0 : iV.hints) && void 0 !== kV ? kV : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && EG(this.focusTarget),
            openButtonCloses: VF(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === IV.kind && !(null === (lV = IV.actionElement) || void 0 === lV || !lV.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(VV) {
          var GV;
          const FV = (0, LV.c)();
          if (!FV) return;
          this.targets.revalidate();
          const kV = this.getTargets().targets;
          this.setFocus(null !== (GV = YG(FV, kV)) && void 0 !== GV ? GV : VV ? RG(FV, kV, (VV => {
            let {
              rect: GV
            } = VV;
            const kV = Math.max(GV.left - FV.x, 0, FV.x - (GV.left + GV.width)),
              iV = Math.max(GV.top - FV.y, 0, FV.y - (GV.top + GV.height));
            return Math.hypot(kV, iV) <= Math.min(GV.width, GV.height) / 2
          })) : null, !1), "cursor" === (0, MV.i)().inventoryNavigation && (this.pointer = {
            x: FV.x,
            y: FV.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const VV = this.lastRealPointer;
          if (!VV || "keyboardMouse" !== yV.e.get("activeInputDevice")) return;
          const GV = document.elementFromPoint(VV.x, VV.y);
          GV && (0, HV.o)(null, GV, VV)
        }
        endInteraction(VV) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const GV of this.dpadTimers.values()) GV.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(VV), this.ring.hide(), this.releasePointer(), this.publishState(rG.c)
        }
        getTargets() {
          const VV = this.targets.get();
          return this.hasCategories = VV.hasCategories, VV
        }
        currentTarget() {
          var VV;
          return this.focused && null !== (VV = this.getTargets().byElement.get(this.focused)) && void 0 !== VV ? VV : null
        }
        readFocusRect() {
          const VV = this.focused;
          if (null === VV || void 0 === VV || !VV.isConnected || !VV.closest(OG)) return null;
          const GV = VV.getBoundingClientRect();
          return GV.width > 0 && GV.height > 0 ? {
            left: GV.left,
            top: GV.top,
            width: GV.width,
            height: GV.height
          } : null
        }
        ensureFocus() {
          const VV = this.readFocusRect();
          if (VV || this.pointer) return VV;
          const {
            targets: GV,
            byElement: FV
          } = this.getTargets();
          let kV = null,
            iV = !1;
          if (this.lastRect) kV = RG(KG(this.lastRect), GV);
          else {
            var lV, fV;
            const VV = ((VV, GV) => {
                const FV = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return FV ? FF(VV.filter((VV => FV.contains(VV.element))), GV) : null
              })(GV, (0, bV.e)()),
              KV = GV.find((VV => null !== VV.idx && VV.idx === this.reopenSlotIdx)),
              yV = document.querySelector(sG);
            iV = null !== VV || void 0 !== KV, kV = null !== (lV = null !== (fV = null !== VV && void 0 !== VV ? VV : KV) && void 0 !== fV ? fV : yV && FV.get(yV)) && void 0 !== lV ? lV : wG(GV)
          }
          return this.setFocus(kV, iV), this.lastRect
        }
        setFocus(VV) {
          let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          VV && (this.focused = VV.element, this.focusTarget = VV, this.panelMemory.set(VV.panel, VV.element), GV && VV.scrollContainer && ((VV, GV) => {
            const FV = VV.getBoundingClientRect(),
              kV = UV(GV),
              iV = GV.scrollTop;
            return FV.top < kV.top ? GV.scrollTop -= kV.top - FV.top : FV.bottom > kV.bottom && (GV.scrollTop += FV.bottom - kV.bottom), GV.scrollTop !== iV
          })(VV.element, VV.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, MV.i)().inventoryNavigation) {
              if (this.lastRect) {
                const VV = KG(this.lastRect);
                this.pointer = {
                  x: VV.x,
                  y: VV.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const VV = this.lastRect ? KG(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: VV.x,
            y: VV.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, xV.hide()
        }
        hoverAtPointer() {
          var VV;
          const GV = YG(this.pointer, this.getTargets().targets);
          this.focusTarget = GV, (null === GV || void 0 === GV ? void 0 : GV.element) !== this.focused && (this.focused = null !== (VV = null === GV || void 0 === GV ? void 0 : GV.element) && void 0 !== VV ? VV : null, GV && (this.panelMemory.set(GV.panel, GV.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(VV, GV) {
          const FV = this.focusTarget,
            kV = FV && (0, MV.i)().cursorMagnetism ? KG(eG(FV)) : null;
          this.pointer = tV(this.pointer, {
            stick: VV.leftStick,
            moveDeadzone: (0, MV.i)().moveDeadzone,
            dpad: GV,
            dtMs: VV.dtMs,
            cursorSpeedPercent: (0, MV.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: kV
            }
          })
        }
        move(VV) {
          this.targets.revalidate();
          const GV = this.currentTarget();
          GV && this.setFocus(jG(GV, this.getTargets().targets, VV))
        }
        step(VV) {
          const GV = this.pointer;
          if (GV && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((VV, GV, FV) => {
            var kV;
            const iV = {
              key: "",
              rect: {
                left: VV.x,
                top: VV.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (kV = jG(iV, GV, FV)) && void 0 !== kV ? kV : RG(VV, GV)
          })(GV, this.getTargets().targets, VV));
          this.move(VV)
        }
        isNavButton(VV) {
          return !bG.some((GV => (0, dV.i)(GV) === VV)) && !(VV === (0, dV.i)("inventory") && VF())
        }
        handleNavigation(VV, GV) {
          const FV = (0, MV.i)().inventoryNavigation,
            kV = {
              x: 0,
              y: 0
            };
          let iV = null;
          for (const yV of jV.B) {
            const lV = this.isNavButton(yV) && VV.isHeld(yV);
            lV && (kV.x += NG[yV].x, kV.y += NG[yV].y), this.dpadTimers.get(yV).update(lV, GV) && "cursor" !== FV && (iV ??= yV)
          }
          const lV = this.stickGate.update(VV.leftStick, (0, MV.i)().moveDeadzone);
          if (iV && (this.step(iV), this.stickGate.lock()), "slot" !== FV) {
            const GV = ((VV, GV, FV, kV) => "hybrid" !== VV ? "cursor" === VV : !kV && (GV || FV))(FV, null !== this.pointer, lV, null !== iV);
            return GV && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(VV, "cursor" === FV ? kV : {
              x: 0,
              y: 0
            }))
          }
          const fV = (0, jV.h)(VV.leftStick, (0, MV.i)().moveDeadzone),
            KV = this.stickRepeat.update(lV ? (0, jV.eb)(fV) : null, GV);
          KV && this.move(KV)
        }
        applyCategoryPlace() {
          const VV = this.placeAfterCategory;
          if (!VV) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const GV = RG(KG(VV.rect), this.getTargets().targets, (GV => GV.scrollGroup === VV.scrollGroup));
          this.setFocus(GV, !1)
        }
        applyFocusRequest() {
          const VV = (0, bV.r)();
          VV && (this.targets.invalidate(), this.setFocus((0, bV.d)(this.getTargets().targets, VV)))
        }
        handlePanels(VV) {
          var GV, FV, kV;
          const iV = VV.wasPressed((0, dV.i)("inventoryPanelPrevious")),
            lV = VV.wasPressed((0, dV.i)("inventoryPanelNext"));
          if (!iV && !lV) return;
          const {
            targets: fV
          } = this.getTargets(), KV = (yV = ((VV, GV) => {
            const FV = [];
            for (const iV of VV) iV.visible && !FV.includes(iV.panel) && FV.push(iV.panel);
            const kV = VV => {
              const kV = GV.indexOf(VV);
              return -1 === kV ? GV.length + FV.indexOf(VV) : kV
            };
            return FV.sort(((VV, GV) => kV(VV) - kV(GV)))
          })(fV, TG), IV = null !== (GV = null === (FV = this.focusTarget) || void 0 === FV ? void 0 : FV.panel) && void 0 !== GV ? GV : null, XV = lV ? 1 : -1, 0 === yV.length ? null : yV[yG(null === IV ? -1 : yV.indexOf(IV), yV.length, XV)]);
          var yV, IV, XV;
          if (null === KV) return;
          const MV = this.panelMemory.get(KV),
            LV = fV.filter((VV => VV.panel === KV)),
            jV = null !== (kV = LV.find((VV => VV.element === MV && VV.visible))) && void 0 !== kV ? kV : FF(LV, (0, bV.e)());
          this.setFocus(jV)
        }
        handlePaging(VV, GV) {
          const FV = (0, dV.i)("menuPageUp"),
            kV = (0, dV.i)("menuPageDown"),
            iV = this.pageUpTimer.update(VV.isHeld(FV), GV),
            lV = this.pageDownTimer.update(VV.isHeld(kV), GV);
          if (!iV && !lV) return;
          const fV = lV ? 1 : -1;
          if (!VV.wasPressed(lV ? kV : FV) && this.hasCategories) return;
          if ((VV => {
              const GV = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === GV.length) return !1;
              const FV = GV.findIndex((VV => VV.classList.contains("Selected"))),
                kV = GV[yG(FV, GV.length, VV)];
              return (0, HV.m)(kV, (0, HV.w)(kV)), !0
            })(fV)) {
            var KV, yV;
            this.targets.invalidate();
            const VV = null !== (KV = null === (yV = this.focusTarget) || void 0 === yV ? void 0 : yV.scrollGroup) && void 0 !== KV ? KV : null,
              GV = this.readFocusRect();
            return void(this.placeAfterCategory = null !== VV && GV && !this.pointer ? {
              rect: GV,
              scrollGroup: VV
            } : null)
          }
          const {
            targets: IV
          } = this.getTargets(), XV = this.currentTarget(), MV = XV && EG(XV) ? XV : IV.find((VV => EG(VV) && VV.visible));
          if (!MV) return;
          const LV = ((VV, GV, FV, kV) => {
            if (null === VV.scrollGroup) return null;
            const iV = KG(VV.rect),
              lV = iV.x,
              fV = iV.y + ("Down" === FV ? kV : -kV);
            let KV = null,
              yV = 1 / 0;
            for (const IV of GV) {
              if (IV.scrollGroup !== VV.scrollGroup || IV.key === VV.key) continue;
              const GV = KG(IV.rect);
              if ("Down" === FV ? GV.y <= iV.y : GV.y >= iV.y) continue;
              const kV = Math.hypot(GV.x - lV, GV.y - fV);
              kV < yV && (KV = IV, yV = kV)
            }
            return KV
          })(MV, IV, fV > 0 ? "Down" : "Up", MV.scrollContainer.clientHeight);
          this.setFocus(null !== LV && void 0 !== LV ? LV : MV)
        }
        handleScroll(VV) {
          var GV, FV, kV, iV, lV, fV;
          if (!this.scroller.isScrolling(VV.rightStick)) return void this.scroller.reset();
          const {
            targets: KV
          } = this.getTargets(), yV = this.pointer, IV = !yV && this.focusTarget && EG(this.focusTarget) ? this.focusTarget.scrollContainer : null, dV = yV && (null === (GV = KV.find((VV => VV.clip && gG(VV.clip, yV)))) || void 0 === GV ? void 0 : GV.scrollContainer), XV = null !== (FV = null !== (kV = null !== (iV = this.scroller.current()) && void 0 !== iV ? iV : dV) && void 0 !== kV ? kV : IV) && void 0 !== FV ? FV : null === (lV = KV.find(EG)) || void 0 === lV ? void 0 : lV.scrollContainer;
          if (!XV || !this.scroller.step(XV, VV.rightStick, VV.dtMs)) return;
          this.targets.scrolled(XV);
          const MV = yV || (null === (fV = this.focusTarget) || void 0 === fV ? void 0 : fV.scrollContainer) !== XV ? null : this.readFocusRect();
          if (!MV) return;
          const LV = UV(XV),
            jV = KG(MV);
          if (jV.y < LV.top || jV.y > LV.bottom) {
            const VV = this.focusTarget.scrollGroup,
              GV = RG(jV, this.getTargets().targets, (GV => GV.scrollGroup === VV));
            this.setFocus(GV, !1)
          }
        }
        focusContext(VV) {
          const {
            kind: GV,
            idx: FV
          } = this.focused ? mG(this.focused) : {
            kind: null,
            idx: null
          }, kV = this.focused ? aG(this.focused) : null, iV = kV ? (0, nG.d)(kV) : null;
          return {
            kind: GV,
            idx: FV,
            actionElement: kV,
            press: iV,
            hasPress: null !== iV,
            hasBack: !(null === iV || void 0 === iV || !iV.back),
            holding: VV.isHolding(),
            slotHasItem: null !== FV && VV.hasItemAt(FV)
          }
        }
        handleButtons(VV, GV, FV) {
          var kV, iV;
          if (!this.activePress || VV.isHeld(this.activePress.button) && (kV = this.activePress.target, iV = this.focused, null !== kV.recipe ? BG(iV).recipe === kV.recipe : iV === kV.element) || this.releasePress(), this.scrollStickClick.update(VV.rightStick, GV), !this.handleHotbarPick(VV, FV)) {
            for (const [kV, iV] of zG) {
              const lV = (0, dV.i)(iV);
              if (!VV.wasPressed(lV) || "openButton" === kV && !VF()) continue;
              if ("RS" === lV && !this.scrollStickClick.allowsClick(GV)) continue;
              const fV = this.focusContext(FV),
                KV = NV(kV, fV);
              KV && this.runIntent(KV, fV, lV, FV)
            }
            this.handleDrop(VV, GV, FV)
          }
        }
        handleHotbarPick(VV, GV) {
          const FV = this.hotbarPick;
          if (!FV) return !1;
          const kV = VV.wasPressed((0, dV.i)("inventoryPrimary")) || VV.wasPressed((0, dV.i)("inventoryHotbarSwap"));
          if (!kV && !VV.wasPressed((0, dV.i)("inventoryClose")) && !GV.isHolding()) return !(VV.wasPressed((0, dV.i)("inventory")) && VF());
          const iV = this.focusTarget;
          kV && "hotbar" === (null === iV || void 0 === iV ? void 0 : iV.panel) && null !== iV.idx && iV.idx !== FV.idx && (GV.swapWithHotbar(iV.idx, FV.idx), this.afterAction()), this.hotbarPick = null;
          const lV = FV.element.isConnected ? this.getTargets().byElement.get(FV.element) : void 0;
          return lV && this.setFocus(lV), !0
        }
        startHotbarPick(VV) {
          var GV;
          const {
            targets: FV,
            byElement: kV
          } = this.getTargets(), iV = document.querySelector(sG), lV = null !== (GV = iV && kV.get(iV)) && void 0 !== GV ? GV : FV.find((VV => "hotbar" === VV.panel));
          lV && this.focused && (this.hotbarPick = {
            idx: VV,
            element: this.focused
          }, this.setFocus(lV))
        }
        focusKey() {
          return this.focused ? FG(this.focused) : null
        }
        handleDrop(VV, GV, FV) {
          const kV = (0, dV.i)("inventoryDrop");
          if (VV.wasPressed(kV)) {
            const VV = (iV = this.focusContext(FV)).holding ? {
              kind: "held"
            } : "slot" === iV.kind && iV.slotHasItem && null !== iV.idx ? {
              kind: "slot",
              idx: iV.idx
            } : null;
            return void(VV && (this.dropFrom(VV, !1, FV), this.dropLatch.press(VV, this.focusKey(), GV, eV.c[(0, MV.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var iV;
          const lV = this.dropLatch.update(VV.isHeld(kV), this.focusKey(), GV);
          lV && ((VV, GV, FV) => "held" === VV.kind ? GV : !GV && FV(VV.idx))(lV, FV.isHolding(), FV.hasItemAt) && (this.dropFrom(lV, !0, FV), this.afterAction())
        }
        dropFrom(VV, GV, FV) {
          "held" === VV.kind ? FV.dropHeld(GV, this.slotPoint()) : FV.dropSlot(VV.idx, GV)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (VV => {
            const GV = KG(VV);
            return {
              clientX: GV.x,
              clientY: GV.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(VV, GV, FV, kV) {
          const iV = GV.idx,
            lV = GV.actionElement;
          switch (lV && GF.has(VV) && (0, gV.A)(lV), VV) {
            case "slotPrimary":
              kV.primary(iV, this.slotPoint());
              break;
            case "slotSecondary":
              kV.secondary(iV, this.slotPoint());
              break;
            case "slotQuickMove":
              kV.quickMove(iV, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(iV);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(GV.press, "pressPrimary" === VV ? "primary" : "secondary", FV);
              break;
            case "click":
              (0, HV.m)(lV, (0, HV.w)(lV));
              break;
            case "openKeyboard":
              (0, HV.K)(lV) && (0, HV.H)(lV);
              break;
            case "pressBack":
              GV.press.back();
              break;
            case "cancel":
              kV.cancel();
              break;
            case "close":
              return this.releasePress(), void kV.close()
          }
          this.afterAction()
        }
        startPress(VV, GV, FV) {
          this.releasePress(), VV.press(GV) && (this.activePress = {
            handlers: VV,
            button: FV,
            target: BG(this.focused)
          })
        }
        releasePress() {
          var VV, GV, FV;
          null === (VV = this.activePress) || void 0 === VV || null === (GV = (FV = VV.handlers).release) || void 0 === GV || GV.call(FV), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(VV) {
          ((VV, GV) => {
            var FV, kV, iV, lV, fV, KV;
            return VV.showing === GV.showing && VV.kind === GV.kind && VV.holding === GV.holding && VV.slotHasItem === GV.slotHasItem && (null === (FV = VV.pressHints) || void 0 === FV ? void 0 : FV.primary) === (null === (kV = GV.pressHints) || void 0 === kV ? void 0 : kV.primary) && (null === (iV = VV.pressHints) || void 0 === iV ? void 0 : iV.secondary) === (null === (lV = GV.pressHints) || void 0 === lV ? void 0 : lV.secondary) && (null === (fV = VV.pressHints) || void 0 === fV ? void 0 : fV.back) === (null === (KV = GV.pressHints) || void 0 === KV ? void 0 : KV.back) && VV.hasCategories === GV.hasCategories && VV.hasList === GV.hasList && VV.openButtonCloses === GV.openButtonCloses && VV.steppingSlots === GV.steppingSlots && VV.hotbarPicking === GV.hotbarPicking && VV.quickMoveToHotbar === GV.quickMoveToHotbar && VV.dropStackHold === GV.dropStackHold
          })(VV, this.state) || (this.state = VV, IV.i.wX(rG.g, VV))
        }
      },
      lF = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var fF = FV(12794),
      KF = FV(481),
      yF = FV(2208),
      IF = FV(1422),
      dF = FV(1428),
      XF = FV(2674),
      MF = FV(4360),
      LF = FV(4327),
      jF = FV(12258);
    const RF = "[data-pad-secondary]",
      eF = VV => VV instanceof HTMLElement && (0, hV.p)(VV) && !(0, hV.x)(VV),
      gF = VV => {
        const GV = VV.querySelector(RF);
        if (GV && eF(GV)) return GV;
        for (const iV of null !== (FV = null === (kV = VV.parentElement) || void 0 === kV ? void 0 : kV.children) && void 0 !== FV ? FV : []) {
          var FV, kV;
          if (iV !== VV && iV.matches(RF) && eF(iV)) return iV
        }
        return null
      },
      YF = (VV, GV, FV, kV) => Math.max(0, Math.max(VV, FV) - Math.min(GV, kV)),
      wF = (VV, GV, FV, kV) => Math.max(0, Math.min(GV, kV) - Math.max(VV, FV)),
      oF = (VV, GV, FV) => {
        const kV = (VV.left + VV.right) / 2,
          iV = (VV.top + VV.bottom) / 2,
          lV = (GV.left + GV.right) / 2,
          fV = (GV.top + GV.bottom) / 2;
        if ("Left" === FV || "Right" === FV) {
          const KV = "Right" === FV ? 1 : -1;
          return {
            forwardGap: "Right" === FV ? GV.left - VV.right : VV.left - GV.right,
            centreForward: (lV - kV) * KV,
            sidewaysGap: YF(VV.top, VV.bottom, GV.top, GV.bottom),
            sidewaysOverlap: wF(VV.top, VV.bottom, GV.top, GV.bottom),
            centreSideways: Math.abs(fV - iV),
            startSideways: Math.abs(GV.top - VV.top),
            fromSidewaysSize: VV.bottom - VV.top,
            toSidewaysSize: GV.bottom - GV.top,
            toLength: GV.right - GV.left
          }
        }
        const KV = "Down" === FV ? 1 : -1;
        return {
          forwardGap: "Down" === FV ? GV.top - VV.bottom : VV.top - GV.bottom,
          centreForward: (fV - iV) * KV,
          sidewaysGap: YF(VV.left, VV.right, GV.left, GV.right),
          sidewaysOverlap: wF(VV.left, VV.right, GV.left, GV.right),
          centreSideways: Math.abs(lV - kV),
          startSideways: Math.abs(GV.left - VV.left),
          fromSidewaysSize: VV.right - VV.left,
          toSidewaysSize: GV.right - GV.left,
          toLength: GV.bottom - GV.top
        }
      },
      OF = VV => VV.centreForward > .5 && VV.forwardGap >= -VV.toLength / 2,
      tF = VV => {
        const GV = VV.sidewaysOverlap > 0 ? 0 : 2 * VV.fromSidewaysSize,
          FV = VV.fromSidewaysSize > 1.5 * VV.toSidewaysSize ? VV.startSideways : VV.centreSideways;
        return Math.max(0, VV.forwardGap) + 3 * VV.sidewaysGap + GV + .1 * FV
      },
      qF = (VV, GV) => wF(VV.top, VV.bottom, GV.top, GV.bottom) > 0 || GV.bottom - GV.top > GV.right - GV.left,
      AF = (VV, GV, FV, kV, iV, lV) => {
        const fV = iV ? cF(VV, GV, FV, iV) : new Set,
          KV = aF(VV, GV, FV, fV);
        return KV < 0 && fV.size > 0 && lV ? TF(VV, GV, FV, lV) : kV && KV >= 0 ? pF(VV, GV, FV, kV, KV, fV) : KV
      },
      TF = (VV, GV, FV, kV) => {
        const iV = new Set,
          lV = aF(VV, GV, "Up", iV) >= 0,
          fV = aF(VV, GV, "Down", iV) >= 0,
          KV = new Set;
        return GV.forEach(((GV, FV) => {
          const iV = GV.top + GV.bottom < VV.top + VV.bottom;
          kV[FV] && !(iV ? lV : fV) || KV.add(FV)
        })), aF(VV, GV, FV, KV)
      },
      cF = (VV, GV, FV, kV) => {
        const iV = new Set;
        return "Left" !== FV && "Right" !== FV || GV.forEach(((GV, FV) => {
          kV[FV] && wF(VV.top, VV.bottom, GV.top, GV.bottom) <= 0 && iV.add(FV)
        })), iV
      },
      pF = (VV, GV, FV, kV, iV, lV) => {
        const fV = oF(VV, GV[iV], FV).forwardGap;
        let KV = iV,
          yV = kV[iV],
          IV = 1 / 0;
        return GV.forEach(((GV, dV) => {
          const XV = kV[dV];
          if (lV.has(dV) || XV < yV || XV === yV && KV === iV) return;
          const MV = oF(VV, GV, FV);
          if (!OF(MV) || MV.forwardGap < 0 || MV.forwardGap >= fV) return;
          const LV = tF(MV);
          (XV > yV || LV < IV) && (KV = dV, yV = XV, IV = LV)
        })), KV
      },
      aF = (VV, GV, FV, kV) => {
        let iV = -1,
          lV = 1 / 0;
        if (GV.forEach(((GV, fV) => {
            const KV = ((VV, GV, FV) => {
              const kV = oF(VV, GV, FV);
              if (!OF(kV)) return null;
              const iV = Math.max(0, kV.forwardGap);
              return kV.sidewaysOverlap <= 0 && kV.sidewaysGap > 2 * (iV + 1) ? null : tF(kV)
            })(VV, GV, FV);
            null !== KV && KV < lV && !kV.has(fV) && (lV = KV, iV = fV)
          })), iV < 0) return -1;
        const fV = GV[iV],
          KV = oF(VV, fV, FV).forwardGap;
        let yV = KV,
          IV = iV;
        return GV.forEach(((GV, lV) => {
          if (lV === iV || kV.has(lV) || !((VV, GV, FV) => {
              const kV = "Left" === FV || "Right" === FV,
                iV = kV ? wF(VV.top, VV.bottom, GV.top, GV.bottom) : wF(VV.left, VV.right, GV.left, GV.right),
                lV = kV ? Math.min(VV.bottom - VV.top, GV.bottom - GV.top) : Math.min(VV.right - VV.left, GV.right - GV.left);
              return iV > 0 && iV >= lV / 2
            })(GV, fV, FV)) return;
          const dV = oF(VV, GV, FV);
          OF(dV) && dV.forwardGap + dV.toLength <= KV + 1 && dV.forwardGap < yV && (yV = dV.forwardGap, IV = lV)
        })), IV
      },
      BF = (VV, GV) => {
        let FV = -1,
          kV = 1 / 0;
        return GV.forEach(((GV, iV) => {
          const lV = Math.max(GV.left - VV.x, 0, VV.x - GV.right),
            fV = Math.max(GV.top - VV.y, 0, VV.y - GV.bottom),
            KV = Math.hypot(lV, fV);
          KV < kV && (kV = KV, FV = iV)
        })), FV
      },
      mF = (VV, GV) => {
        const FV = Math.min(VV.bottom - VV.top, GV.bottom - GV.top) / 2;
        return Math.abs(VV.top - GV.top) > FV ? VV.top - GV.top : VV.left - GV.left
      },
      DF = VV => {
        let GV = -1;
        for (let FV = 0; FV < VV.length; FV++)(GV < 0 || mF(VV[FV], VV[GV]) < 0) && (GV = FV);
        return GV
      };
    var CF = FV(2359),
      UF = FV(12796),
      JF = FV(12805);
    const EF = VV => {
        if ("death" !== VV || "inGame" !== yV.e.get("gameState") || "off" === (0, MV.i)().quickChat || null === (0, CF.d)()) return !1;
        const GV = (0, dV.i)("chat");
        return GV !== (0, dV.i)("menuConfirm") && GV !== (0, dV.i)("menuBack")
      },
      uF = new UF.e;
    var rF = FV(6659),
      ZF = FV(12809),
      WF = FV(12816);
    const vF = VV => {
        let GV = null;
        for (const FV of VV.querySelectorAll("[data-pad-tabs]"))(0, hV.p)(FV) && (!GV || Number(FV.dataset.padTabs) < Number(GV.dataset.padTabs)) && (GV = FV);
        return GV
      },
      SF = (VV, GV, FV, kV) => {
        VV.focusWhenFound((() => {
          const iV = VV.pickInitial(GV);
          if (iV && !FV.has(iV) && (null === kV || void 0 === kV || !kV.contains(iV))) return iV;
          const lV = ((VV, GV) => {
              const FV = GV => VV.getEnabledCandidates(GV).filter((VV => !VV.closest("[data-pad-tabs]")));
              for (const kV of (0, hV.j)(GV)) {
                const VV = FV(kV);
                if (VV.length > 0) return VV
              }
              return FV(GV)
            })(VV, GV).filter((VV => !FV.has(VV))),
            fV = DF(lV.map((VV => VV.getBoundingClientRect())));
          return fV >= 0 ? lV[fV] : null
        }), 3e3)
      },
      PF = (VV, GV, FV, kV) => {
        var iV;
        const lV = ((VV, GV) => {
          if (0 === VV.length) return null;
          const FV = VV.findIndex((VV => "true" === VV.dataset.padSelected));
          return FV < 0 ? GV > 0 ? VV[0] : VV[VV.length - 1] : VV[(FV + GV + VV.length) % VV.length]
        })([...FV.querySelectorAll("[data-pad-tab]")].filter((VV => (0, hV.p)(VV) && !(0, hV.x)(VV))), kV);
        if (!lV) return;
        const fV = null !== (iV = null === VV || void 0 === VV ? void 0 : VV.getFocused()) && void 0 !== iV ? iV : null,
          KV = !(null === fV || void 0 === fV || !fV.isConnected) && FV.contains(fV),
          yV = VV && !KV ? new Set(VV.getEnabledCandidates(GV)) : null;
        (0, HV.c)(lV), VV && (yV ? SF(VV, GV, yV, FV) : VV.setFocus(lV, {
          byUser: !0
        }))
      },
      HF = VV => {
        var GV;
        const FV = UV(null !== (GV = pV(VV, "x")) && void 0 !== GV ? GV : VV),
          kV = (0, hV.f)(VV).filter((VV => !(0, hV.x)(VV))),
          iV = kV.filter((VV => JV(VV.getBoundingClientRect(), FV)));
        return (iV.length > 0 ? iV : kV).sort(((VV, GV) => mF(VV.getBoundingClientRect(), GV.getBoundingClientRect())))
      },
      nF = (VV, GV, FV) => {
        const kV = [...GV.querySelectorAll("[data-pad-row]")].filter(hV.p),
          iV = VV.getFocused(),
          lV = iV ? kV.findIndex((VV => VV.contains(iV))) : -1;
        let fV = 0,
          KV = FV > 0 ? 0 : kV.length - 1;
        if (lV >= 0 && iV) fV = Math.max(0, HF(kV[lV]).indexOf(iV)), KV = lV + FV;
        else if (iV) {
          const VV = iV.getBoundingClientRect(),
            GV = kV.map((GV => {
              const kV = GV.getBoundingClientRect();
              return FV > 0 ? kV.top >= VV.top : kV.bottom <= VV.bottom
            }));
          KV = FV > 0 ? GV.indexOf(!0) : GV.lastIndexOf(!0)
        }
        for (let yV = KV; yV >= 0 && yV < kV.length; yV += FV) {
          const GV = HF(kV[yV]);
          if (GV.length > 0) return void VV.setFocus(GV[Math.min(fV, GV.length - 1)], {
            byUser: !0
          })
        }
      },
      xF = (VV, GV, FV) => {
        var kV, iV;
        const lV = null !== (kV = null === VV || void 0 === VV ? void 0 : VV.getFocused()) && void 0 !== kV ? kV : null,
          fV = null !== lV && void 0 !== lV && lV.closest("[data-pad-row]") ? "x" : "y",
          KV = null !== (iV = lV ? pV(lV, fV, GV) : null) && void 0 !== iV ? iV : BV(GV, fV);
        if (!KV) return;
        const yV = lV ? (0, HV.w)(lV) : null;
        if (CV(KV, fV, FV * ("y" === fV ? KV.clientHeight : KV.clientWidth) * .85), !VV || !yV) return;
        const IV = UV(KV),
          dV = VV.getEnabledCandidates(GV).filter((VV => KV.contains(VV) && JV(VV.getBoundingClientRect(), IV))),
          XV = BF(yV, dV.map((VV => VV.getBoundingClientRect())));
        XV >= 0 && VV.setFocus(dV[XV], {
          scroll: !1,
          byUser: !0
        })
      };
    let sF = null;
    const NF = (VV, GV) => {
        var FV, kV;
        const iV = GV.querySelector("[data-pad-friends-column]"),
          lV = VV.getFocused();
        if (!iV || !lV || !iV.contains(lV)) return !1;
        const fV = VV.getEnabledCandidates(GV).filter((VV => !iV.contains(VV))),
          KV = BF((0, HV.w)(lV), fV.map((VV => VV.getBoundingClientRect()))),
          yV = null === (FV = sF) || void 0 === FV ? void 0 : FV.deref();
        return VV.setFocus(null !== yV && void 0 !== yV && yV.isConnected ? yV : null !== (kV = fV[KV]) && void 0 !== kV ? kV : null, {
          byUser: !0
        }), !0
      },
      zF = VV => {
        const GV = (0, dV.i)(VV);
        return (0, jV.H)(GV) || jF.z.some((VV => (0, dV.i)(VV) === GV)) ? null : GV
      },
      bF = (VV, GV) => {
        const FV = zF(GV);
        return null !== FV && VV.wasPressed(FV)
      },
      hF = () => ((0, fF.d)(), (0, WF.e)("padMenuShortcut")),
      QF = () => (0, MF.f)(yV.e.get("gameState"), {
        lobbyLeaderboardInfo: XF.b.get("lobbyLeaderboardInfo"),
        lobbyManage: XF.b.get("lobbyManage")
      }),
      Vk = VV => null !== VV.closest(".Dropdown-root") || null !== VV.querySelector(".Dropdown-root.is-open"),
      Gk = VV => null !== (0, ZF.d)() && "popup" !== VV.layer.kind && !vF(VV.root) && !Vk(VV.root),
      Fk = (0, RV.b)(jV.Y),
      kk = (0, RV.b)(jV.Y),
      ik = (VV, GV, FV) => {
        if (((VV, GV) => {
            const FV = (0, dV.i)("chat");
            return EF(GV) && VV.isHeld(FV) ? "hold" === uF.update(VV.wasPressed(FV), VV.isHeld(FV), performance.now(), eV.c[(0, MV.i)().tapHoldTime].wheelMs) && (XV.d.consumeButton(FV), IV.i.wX(JF.p), !0) : (uF.release(), !1)
          })(GV, FV.layer.kind)) return !0;
        const kV = FV.root;
        for (const [fV, KV] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (GV.wasPressed((0, dV.i)(fV))) {
            const GV = Vk(kV) ? null : vF(kV);
            if (GV) PF(VV, kV, GV, KV);
            else if (Gk(FV)) {
              var iV;
              const GV = VV ? new Set(VV.getEnabledCandidates(kV)) : null;
              null !== (iV = (0, ZF.d)()) && void 0 !== iV && iV(KV) && VV && GV && SF(VV, kV, GV, null)
            } else VV && nF(VV, kV, KV);
            return !0
          } for (const [fV, KV, yV] of [
            ["menuPageUp", -1, Fk],
            ["menuPageDown", 1, kk]
          ]) {
          const FV = (0, dV.i)(fV);
          if (GV.wasPressed(FV) && yV.reset(), yV.update(GV.isHeld(FV), performance.now())) return xF(VV, kV, KV), !0
        }
        const lV = "popup" === FV.layer.kind;
        if (bF(GV, "pause")) return lV || (0, yF.p)() && "menu" !== FV.layer.kind || (0, rF.g)(hF()), !0;
        if (bF(GV, "leaderboard")) {
          if ("home" === FV.layer.kind)(VV => {
            const GV = [...VV.querySelectorAll("[data-pad-notifications]")].find(hV.p);
            GV && (0, HV.c)(GV)
          })(kV);
          else if (!lV) {
            const GV = QF(),
              FV = GV ? (0, LF.t)() : null,
              iV = VV && GV && null === FV && (0, dF.o)(IF.f.stack()) ? new Set(VV.getEnabledCandidates(kV)) : null;
            (0, yF.Q)(hF(), GV, FV), VV && iV && SF(VV, kV, iV, null)
          }
          return !0
        }
        return !1
      },
      lk = (VV, GV, FV) => {
        if (ik(VV, GV, FV)) return !0;
        const kV = "home" === FV.layer.kind;
        if (GV.wasPressed((0, dV.i)("menuSecondary"))) {
          const GV = VV.getFocused(),
            iV = GV ? gF(GV) : null;
          if (iV) return (0, HV.c)(iV), !0;
          if (kV) {
            const GV = FV.root.querySelector("[data-pad-search] input");
            return GV && (0, hV.t)(GV, FV.root) ? (VV.setFocus(GV, {
              byUser: !0
            }), (0, HV.c)(GV)) : yV.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!kV || !bF(GV, "inventory")) && (((VV, GV) => {
          var FV, kV;
          const iV = GV.querySelector("[data-pad-friends-column]");
          if (!iV || !(0, hV.p)(iV)) return void(0, yF.N)((0, WF.e)("padMenuShortcut"), KF.j.SOCIAL);
          if (NF(VV, GV)) return;
          const lV = null !== (FV = null === (kV = iV.querySelector("[data-pad-friends-start]")) || void 0 === kV ? void 0 : kV.getBoundingClientRect().top) && void 0 !== FV ? FV : -1 / 0,
            fV = VV.getEnabledCandidates(iV),
            KV = fV.filter((VV => VV.getBoundingClientRect().top >= lV)),
            yV = KV.length > 0 ? KV : fV,
            IV = DF(yV.map((VV => VV.getBoundingClientRect())));
          VV.setFocus(IV >= 0 ? yV[IV] : null, {
            byUser: !0
          })
        })(VV, FV.root), !0)
      },
      fk = VV => {
        var GV, FV, kV;
        const iV = (0, HV.A)(VV);
        if (null !== iV) return iV;
        const lV = (null !== (GV = null !== (FV = null !== (kV = VV.getAttribute("aria-label")) && void 0 !== kV ? kV : VV.getAttribute("title")) && void 0 !== FV ? FV : VV.textContent) && void 0 !== GV ? GV : "").replace(/\s+/g, " ").trim();
        return lV ? `${VV.tagName}:${lV.slice(0,100)}` : null
      };
    class Kk {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(VV) {
        const GV = this.history.indexOf(VV);
        if (GV >= 0) {
          for (const VV of this.history.splice(GV + 1)) this.remembered.delete(VV);
          return !0
        }
        return this.remembered.delete(VV), this.history.push(VV), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(VV) {
        this.remembered.delete(VV);
        const GV = this.history.indexOf(VV);
        GV >= 0 && this.history.splice(GV, 1)
      }
      remember(VV, GV, FV, kV) {
        const iV = fk(GV),
          lV = (0, HV.A)(GV),
          fV = null !== lV && ((VV, GV) => {
            let FV = 0;
            for (const kV of VV.querySelectorAll("[data-pad-key], [href]"))
              if ((kV.getAttribute("data-pad-key") === GV || kV.getAttribute("href") === GV) && (FV++, FV > 1)) return !0;
            return !1
          })(FV, lV) ? Math.max(0, this.twins(kV(), lV).indexOf(GV)) : 0;
        this.remembered.set(VV, {
          element: new WeakRef(GV),
          identity: iV,
          ordinal: fV
        })
      }
      has(VV) {
        return this.remembered.has(VV)
      }
      recall(VV, GV) {
        var FV, kV;
        const iV = this.remembered.get(VV);
        if (!iV) return null;
        const lV = iV.element.deref();
        if (lV && GV.includes(lV)) return lV;
        if (null === iV.identity) return null;
        const fV = this.twins(GV, iV.identity);
        return null !== (FV = null !== (kV = fV[iV.ordinal]) && void 0 !== kV ? kV : fV[0]) && void 0 !== FV ? FV : null
      }
      twins(VV, GV) {
        return VV.filter((VV => fk(VV) === GV))
      }
    }
    var yk = FV(12823);
    const Ik = () => {
        var VV, GV;
        return null !== (VV = null === (GV = (0, yk.h)()) || void 0 === GV ? void 0 : GV.root) && void 0 !== VV ? VV : null
      },
      dk = VV => VV ? {
        ...VV,
        root: Ik()
      } : null;
    let Xk = null,
      Mk = null,
      Lk = (0, MV.i)().menuNavigation,
      jk = null;
    const Rk = new OV;
    let ek = null;
    IV.i.subscribe(MV.g, (() => {
      const VV = (0, MV.i)().menuNavigation;
      VV !== Lk && (Lk = VV, Xk = null, Mk = null)
    }));
    const gk = () => {
        var VV;
        return null !== (VV = Xk) && void 0 !== VV ? VV : (0, MV.i)().menuNavigation
      },
      Yk = VV => {
        if (qk()) {
          if (jk = dk(VV), "hybrid" === gk()) return Rk.lock(), void(Mk = Mk ? null : Ik());
          Xk = "focus" === gk() ? "cursor" : "focus"
        }
      },
      wk = () => {
        const VV = jk;
        return jk = null, VV
      };
    let Ok = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const tk = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const FV = Ok.root === VV,
          kV = FV ? Ok.firstSeenMs : GV,
          iV = Ok.has || GV - kV > 1e3;
        return (!FV || !iV || GV - Ok.atMs > 250) && (Ok = {
          root: VV,
          firstSeenMs: kV,
          atMs: GV,
          has: (0, hV.k)(VV)
        }), Ok.has
      },
      qk = () => {
        const VV = Ik();
        return null !== VV && tk(VV)
      },
      Ak = () => {
        const VV = (0, yk.h)();
        return Mk && (null === VV || void 0 === VV ? void 0 : VV.root) !== Mk && (Mk = null), (VV => {
          let {
            mode: GV,
            hasLayer: FV,
            hasCandidates: kV,
            hybridCursorEngaged: iV
          } = VV;
          return FV ? "cursor" !== GV && kV() ? "hybrid" === GV && iV ? "cursor" : "focus" : "cursor" : null
        })({
          mode: gk(),
          hasLayer: null !== VV,
          hasCandidates: () => null !== VV && tk(VV.root),
          hybridCursorEngaged: null !== Mk
        })
      },
      Tk = () => "hybrid" === gk() && qk(),
      ck = "pad-focused";
    var pk = FV(7030),
      ak = FV(10435);
    const Bk = "[data-pad-destructive]",
      mk = `${Bk}, [data-pad-back]`,
      Dk = VV => ({
        rect: VV.getBoundingClientRect(),
        destructive: VV.matches(Bk),
        closes: null !== VV.closest("[data-pad-close-button]"),
        unavailable: VV.matches("[data-pad-unavailable]")
      }),
      Ck = VV => {
        let {
          destructive: GV,
          closes: FV,
          unavailable: kV
        } = VV;
        return GV ? FV ? 2 : 3 : kV ? 1 : 0
      },
      Uk = VV => {
        let GV = -1;
        for (let FV = 0; FV < VV.length; FV++) {
          if (GV < 0) {
            GV = FV;
            continue
          }
          const kV = VV[FV],
            iV = VV[GV];
          Ck(kV) === Ck(iV) ? mF(kV.rect, iV.rect) < 0 && (GV = FV) : Ck(kV) < Ck(iV) && (GV = FV)
        }
        return GV
      },
      Jk = "[data-pad-tabs]",
      Ek = "[data-pad-tab]",
      uk = (VV, GV) => {
        const FV = VV.querySelector(`${Ek}[data-pad-selected='true']`);
        return FV && GV.includes(FV) ? FV : null
      },
      rk = (VV, GV) => {
        for (let FV = VV.parentElement; FV && GV.contains(FV); FV = FV.parentElement)
          for (const GV of FV.querySelectorAll("[data-pad-tab-panel]"))
            if (!GV.contains(VV)) return GV;
        return null
      };
    class Zk {
      constructor() {
        this.contentReturn = null
      }
      redirect(VV, GV, FV, kV) {
        var iV, lV;
        const fV = VV.closest(Jk),
          KV = GV.closest(Jk);
        var yV;
        if (KV && KV !== fV) return fV || (this.contentReturn = new WeakRef(VV)), null !== (yV = uk(KV, FV)) && void 0 !== yV ? yV : GV;
        const IV = fV && !KV ? rk(fV, kV) : null;
        if (null === IV || void 0 === IV || !IV.contains(GV)) return GV;
        const dV = null === (iV = this.contentReturn) || void 0 === iV ? void 0 : iV.deref();
        return dV && IV.contains(dV) && FV.includes(dV) ? dV : null !== (lV = this.pickRegionStart(IV, pV(GV, "y", kV), FV)) && void 0 !== lV ? lV : GV
      }
      findTabContent(VV, GV, FV) {
        const kV = VV.closest(Jk);
        if (!kV || !VV.matches(Ek) || kV.contains(GV)) return null;
        const iV = rk(kV, FV);
        return null !== iV && void 0 !== iV && iV.contains(GV) ? iV : null
      }
      pickContentStart(VV, GV, FV) {
        return this.contentReturn = null, this.pickRegionStart(VV, pV(VV, "y", FV), GV)
      }
      backToStrip(VV, GV, FV) {
        if (VV.closest(Jk)) return null;
        const kV = vF(FV);
        for (const lV of FV.querySelectorAll(Jk)) {
          var iV;
          if (Number(lV.dataset.padTabs) <= 1 || lV === kV) continue;
          const fV = uk(lV, GV);
          if (fV && null !== (iV = rk(lV, FV)) && void 0 !== iV && iV.contains(VV)) return this.contentReturn = new WeakRef(VV), fV
        }
        return null
      }
      pickRegionStart(VV, GV, FV) {
        const kV = UV(GV),
          iV = VV => {
            const GV = FV.filter((GV => VV.contains(GV) && !GV.closest(Jk) && JV(GV.getBoundingClientRect(), kV))),
              iV = Uk(GV.map(Dk));
            return iV >= 0 ? GV[iV] : null
          };
        for (const lV of (0, hV.j)(VV)) {
          const VV = iV(lV);
          if (VV) return VV
        }
        for (const lV of VV.querySelectorAll(Jk)) {
          const VV = uk(lV, FV);
          if (VV) return VV
        }
        return iV(VV)
      }
    }
    const Wk = "[data-pad-default-focus], .Dropdown-option.is-selected",
      vk = ".Dropdown-root.is-open > .Dropdown-menu",
      Sk = "[data-pad-no-step-in]",
      Pk = "[data-pad-tabs]",
      Hk = "[data-pad-press-area]",
      nk = VV => {
        let GV = VV;
        for (let FV = 0; GV && FV <= 4; FV++, GV = GV.parentElement) {
          const FV = GV.querySelector(".CircleInfo");
          if (FV) return GV === VV || GV.querySelectorAll(hV.c).length <= 1 ? FV : null;
          if (GV !== VV && GV.querySelectorAll(hV.c).length > 1) return null
        }
        return null
      },
      xk = (VV, GV, FV) => {
        (0, HV.o)(VV, GV, FV);
        const kV = null !== VV && void 0 !== VV && VV.isConnected ? nk(VV) : null,
          iV = nk(GV);
        kV !== iV && (0, HV.o)(kV, iV, iV ? (0, HV.w)(iV) : FV, {
          leaveBelow: VV,
          enterBelow: GV
        })
      },
      sk = VV => VV.getBoundingClientRect(),
      Nk = (VV, GV, FV) => {
        const kV = new Set(FV);
        for (let iV = VV; iV; iV = iV === GV ? null : iV.parentElement)
          if (kV.has(iV)) return iV;
        return null
      },
      zk = (VV, GV) => !VV.root || VV.root === GV || GV.matches(vk) && VV.root.contains(GV);
    const bk = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Kk, this.tabStripNav = new Zk, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, RV.b)(jV.u), this.dpadRepeats = new Map(jV.B.map((VV => [VV, (0, RV.b)(jV.D)]))), this.stickRepeat = new jV.b((0, RV.b)(jV.ab)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const VV = XV.d.register({
            name: "focus",
            isActive: () => (0, LV.j)() && "focus" === Ak(),
            onFrame: VV => {
              this.onFrame(VV)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: VV => (0, XV.g)(VV) || VV === (0, dV.i)("menuConfirm") && (0, HV.E)((0, LV.c)())
          }),
          GV = (0, yk.i)((VV => {
            const GV = (0, yk.n)(VV);
            null === VV.memoryKey && this.memory.forget(GV), GV === this.layerKey && (this.layerKey = null)
          }));
        let FV = -1 / 0;
        const kV = fV.f.onFrame((VV => {
            (0, LV.j)() || VV.timestampMs - FV < 100 || (FV = VV.timestampMs, (0, yk.h)())
          })),
          iV = VV => {
            VV.isTrusted && VV.target instanceof Element && fV.f.getActivePad() && this.noteChosenStop(VV.target)
          };
        return document.addEventListener("click", iV, !0), () => {
          VV(), GV(), kV(), document.removeEventListener("click", iV, !0), this.deactivate()
        }
      }
      noteChosenStop(VV) {
        var GV, FV;
        const kV = (0, yk.h)();
        if (!kV || !kV.root.contains(VV)) return;
        const iV = null !== (GV = null === (FV = VV.closest(".Dropdown-root")) || void 0 === FV ? void 0 : FV.querySelector(".Dropdown-control")) && void 0 !== GV ? GV : VV,
          lV = Nk(iV, kV.root, this.getEnabledCandidates(kV.root));
        if (!lV) return;
        const fV = (0, yk.n)(kV.layer);
        fV === this.layerKey && kV.root === this.layerRoot || this.beginLayer(kV, fV), this.wasActive ? this.setFocus(lV, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = lV, this.lastFocusedCentre = (0, HV.w)(lV), this.rememberFocus(lV), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
      deactivate() {
        var VV;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const VV of this.dpadRepeats.values()) VV.reset();
          this.stickRepeat.reset(), null !== (VV = this.focused) && void 0 !== VV && VV.isConnected && xk(this.focused, null, (0, HV.w)(this.focused)), this.notify()
        }
      }
      setFocus(VV) {
        var GV;
        let {
          scroll: FV = !0,
          byUser: kV = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kV && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), VV === this.focused) return;
        const iV = null !== (GV = this.focused) && void 0 !== GV && GV.isConnected ? this.focused : null;
        if (this.focused = VV, VV) {
          FV && (VV.classList.add(ck), VV.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), kV && ((VV, GV) => {
            const FV = GV.closest("[data-pad-friends-column]");
            FV && VV && !FV.contains(VV) && (sF = new WeakRef(VV))
          })(iV, VV);
          const GV = (0, HV.w)(VV);
          this.lastFocusedCentre = GV, this.movedInLayer && this.rememberFocus(VV), xk(iV, VV, GV), "false" === VV.getAttribute("aria-pressed") && VV.closest("[data-pad-select-on-focus]") && (0, HV.c)(VV)
        } else iV && xk(iV, null, (0, HV.w)(iV));
        this.notify()
      }
      rememberFocus(VV) {
        const GV = this.layerRoot;
        this.layerKey && GV && this.memory.remember(this.layerKey, VV, GV, (() => this.getEnabledCandidates(GV)))
      }
      noteCursorActivation(VV) {
        const GV = (0, yk.h)();
        if (!GV || !GV.root.contains(VV)) return;
        const FV = this.getEnabledCandidates(GV.root),
          kV = new Set(FV);
        let iV = VV;
        for (; iV && !kV.has(iV);) iV = iV === GV.root ? null : iV.parentElement;
        if (!(iV instanceof HTMLElement)) return;
        const lV = (0, yk.n)(GV.layer);
        this.memory.enter(lV), this.memory.remember(lV, iV, GV.root, (() => FV))
      }
      notePageEnteredByCursor(VV) {
        return this.memory.enter(VV)
      }
      recallStop(VV, GV) {
        return this.findRemembered(VV, GV)
      }
      focusWhenFound(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: VV,
          untilMs: performance.now() + GV,
          holdWhile: FV
        }
      }
      getEnabledCandidates(VV) {
        return (0, hV.f)(VV).filter((VV => !(0, hV.x)(VV)))
      }
      onFrame(VV) {
        var GV;
        const FV = (0, yk.h)();
        if (!FV) return;
        const kV = null !== (GV = this.findOpenDropdown(FV)) && void 0 !== GV ? GV : FV,
          iV = performance.now(),
          lV = (0, yk.n)(kV.layer);
        if (lV !== this.layerKey || kV.root !== this.layerRoot) {
          const GV = this.focused;
          if (null !== this.layerKey && kV.root === this.layerRoot && GV && (0, hV.t)(GV, kV.root)) this.continueLayer(lV, GV), this.wasActive || this.resume(kV.root, iV);
          else {
            const GV = !this.wasActive && !VV.wokeDevice,
              fV = "death" === this.layerKind || GV,
              KV = this.enterLayer(kV, lV);
            "popup" !== kV.layer.kind || kV !== FV || KV ? "menu" === kV.layer.kind && fV && "inGame" === yV.e.get("gameState") && !(0, fF.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = iV + pk.c) : (this.pressGuardExtends = GV, this.pressGuardUntilMs = iV + (GV ? pk.c : fV ? 500 : 250))
          }
        } else this.wasActive || this.resume(kV.root, iV);
        if (this.layerKind = kV.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), VV.wokeDevice && this.focusPointedStop(kV.root), this.validateFocus(kV, iV), iV < this.pressGuardUntilMs && this.pressGuardExtends && (VV.wasPressed((0, dV.i)("menuConfirm")) || VV.wasPressed((0, dV.i)("menuBack"))) && (this.pressGuardUntilMs = iV + pk.c), iV >= this.pressGuardUntilMs && this.handleButtons(VV, kV)) return;
        const fV = "hybrid" === gk();
        if (fV && (VV => {
            const GV = Ik();
            return GV !== ek && (ek = GV, Rk.lock()), Rk.update(VV, (0, MV.i)().moveDeadzone)
          })(VV.leftStick)) return KV = this.getHandoff(), jk = dk(KV), Mk = Ik(), void XV.d.handOffHeldInput();
        var KV;
        this.handleDirections(VV, kV, iV, !fV), this.handleScroll(VV, kV)
      }
      findOpenDropdown(VV) {
        const GV = VV.root.querySelector(vk);
        if (!GV || !(0, hV.p)(GV)) return null;
        let FV = this.dropdownLayers.get(GV);
        return FV || (this.dropdownLayerCounter++, FV = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: VV.layer.kind,
          getRoot: () => GV,
          close: () => {
            (0, HV.i)(GV)
          },
          memoryKey: null
        }, this.dropdownLayers.set(GV, FV)), {
          layer: FV,
          root: GV,
          order: VV.order
        }
      }
      focusPointedStop(VV) {
        const GV = (0, LV.c)(),
          FV = GV ? document.elementFromPoint(GV.x, GV.y) : null;
        if (!FV || !VV.contains(FV)) return;
        const kV = Nk(FV, VV, this.getEnabledCandidates(VV));
        kV && this.setFocus(kV, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(VV, GV) {
        const FV = this.beginLayer(VV, GV),
          kV = wk();
        return kV && zk(kV, VV.root) ? (this.takeOver(VV.root, kV, this.enteredLayerAtMs), FV) : (this.restoreLayerFocus(VV.root, FV), FV)
      }
      beginLayer(VV, GV) {
        return this.layerKey = GV, this.layerRoot = VV.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(GV)
      }
      restoreLayerFocus(VV, GV) {
        const FV = GV && this.layerKey ? this.findRemembered(VV, this.layerKey) : null;
        this.restoredFromMemory = null !== FV, this.setFocus(null !== FV && void 0 !== FV ? FV : this.pickInitial(VV, {
          waitForContent: !0
        }))
      }
      continueLayer(VV, GV) {
        this.layerKey = VV;
        const FV = this.memory.enter(VV);
        this.restoreOnFocusLoss = FV, this.movedInLayer && !FV && this.rememberFocus(GV)
      }
      resume(VV, GV) {
        var FV;
        const kV = wk();
        kV && zk(kV, VV) ? this.takeOver(VV, kV, GV) : null !== (FV = this.focused) && void 0 !== FV && FV.isConnected && xk(null, this.focused, (0, HV.w)(this.focused))
      }
      pickPreferred(VV) {
        var GV;
        return null !== (GV = this.layerKey ? this.findRemembered(VV, this.layerKey) : null) && void 0 !== GV ? GV : this.pickInitial(VV, {
          waitForContent: !0
        })
      }
      findRemembered(VV, GV) {
        return this.memory.has(GV) ? this.memory.recall(GV, this.getEnabledCandidates(VV)) : null
      }
      getHandoff() {
        var VV, GV, FV;
        const kV = null !== (VV = this.focused) && void 0 !== VV && VV.isConnected ? this.focused : null,
          iV = null !== (GV = this.layerRoot) && void 0 !== GV && GV.isConnected ? this.layerRoot : null;
        return {
          point: kV ? (0, HV.w)(kV) : null !== (FV = this.lastFocusedCentre) && void 0 !== FV ? FV : this.getLayerStartPoint(iV),
          element: kV,
          direction: null
        }
      }
      getLayerStartPoint(VV) {
        if (!VV) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const GV = this.pickInitial(VV, {
          includeDisabled: !0
        });
        return (0, HV.w)(null !== GV && void 0 !== GV ? GV : VV)
      }
      takeOver(VV, GV, FV) {
        const {
          element: kV,
          direction: iV,
          point: lV
        } = GV, fV = kV instanceof HTMLElement && (0, hV.t)(kV, VV) ? kV : null;
        if (!iV) {
          const GV = this.focused;
          return fV ? this.setFocus(fV, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(VV, lV), void(this.focused && this.focused === GV && this.focused.isConnected && xk(null, this.focused, (0, HV.w)(this.focused)))
        }
        if (this.dpadRepeats.get(iV).update(!0, FV), fV) return this.setFocus(fV, {
          scroll: !1,
          byUser: !0
        }), void this.move(VV, iV, FV, !0);
        const KV = this.getEnabledCandidates(VV),
          yV = KV.map(sk),
          IV = AF(new DOMRect(lV.x, lV.y, 0, 0), yV, iV),
          dV = IV >= 0 ? IV : BF(lV, yV);
        this.setFocus(dV >= 0 ? KV[dV] : this.pickInitial(VV), {
          byUser: !0
        })
      }
      focusNearest(VV, GV) {
        const FV = this.getEnabledCandidates(VV),
          kV = BF(GV, FV.map(sk));
        this.setFocus(kV >= 0 ? FV[kV] : this.pickInitial(VV), {
          byUser: !0
        })
      }
      pickDefault(VV) {
        let {
          includeDisabled: GV = !1,
          exclude: FV = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const kV = [...VV.querySelectorAll(Wk)].filter((kV => (null === FV || void 0 === FV || !FV.has(kV)) && (GV ? (0, hV.y)(kV, VV) : (0, hV.t)(kV, VV)))),
          iV = Uk(kV.map(Dk));
        return iV >= 0 ? kV[iV] : null
      }
      pickNewAreaStart(VV, GV) {
        const FV = [...VV.querySelectorAll(Hk)].filter(hV.p);
        for (const kV of [...(0, hV.j)(VV), ...FV]) {
          if (GV.has(kV)) continue;
          const VV = this.getEnabledCandidates(kV),
            FV = Uk(VV.map(Dk));
          if (FV >= 0) return VV[FV]
        }
        return null
      }
      pickInitial(VV) {
        let {
          includeDisabled: GV = !1,
          waitForContent: FV = !1,
          enteredAtMs: kV = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iV = this.pickDefault(VV, {
          includeDisabled: GV
        });
        if (iV) return iV;
        const lV = VV => GV ? (0, hV.f)(VV) : this.getEnabledCandidates(VV);
        let fV = [];
        for (const MV of (0, hV.j)(VV))
          if (fV = lV(MV), fV.length > 0) break;
        if (0 === fV.length) {
          if (FV && performance.now() - kV < 1e4 && (0, hV.n)(VV)) return null;
          fV = lV(VV)
        }
        const KV = fV.map(sk),
          yV = UV(null),
          IV = fV.filter(((VV, GV) => JV(KV[GV], yV))),
          dV = IV.length > 0 ? IV : fV,
          XV = Uk(dV.map(Dk));
        return XV >= 0 ? dV[XV] : null
      }
      validateFocus(VV, GV) {
        if (this.pendingFocus) {
          var FV, kV;
          const iV = this.pendingFocus.find();
          if (iV && (0, hV.t)(iV, VV.root)) return this.pendingFocus = null, void this.setFocus(iV, {
            byUser: !0
          });
          GV > this.pendingFocus.untilMs && (null === (FV = (kV = this.pendingFocus).holdWhile) || void 0 === FV || !FV.call(kV)) && (this.pendingFocus = null)
        }
        const iV = this.focused,
          lV = !!iV && (0, hV.t)(iV, VV.root);
        if (!(!lV && iV && iV === this.lastActivated && GV - this.lastActivatedAtMs < 5e3 && VV.root.contains(iV) && (0, hV.p)(iV) && (0, hV.x)(iV))) {
          if (!lV && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = GV, void this.restoreLayerFocus(VV.root, !0);
          if ((!lV || !this.movedInLayer && !this.scrolledInLayer) && !(GV - this.lastRefocusCheckMs < (lV ? 200 : 50)))
            if (this.lastRefocusCheckMs = GV, lV) {
              const FV = GV - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(VV.root) : null,
                kV = null !== FV && void 0 !== FV ? FV : this.restoredFromMemory ? null : this.pickDefault(VV.root);
              kV && kV !== iV && this.setFocus(kV)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const GV = this.pendingFocus;
                return this.focusNearest(VV.root, this.lastFocusedCentre), void(this.pendingFocus = GV)
              }
              this.setFocus(this.pickPreferred(VV.root))
            }
        }
      }
      handleButtons(VV, GV) {
        if (VV.wasPressed((0, dV.i)("menuToggleCursor"))) return Yk(this.getHandoff()), !0;
        if (VV.wasPressed((0, dV.i)("menuBack"))) {
          const VV = (0, HV.i)(GV.root);
          return VV ? this.setFocus(VV, {
            byUser: !0
          }) : NF(this, GV.root) || ((0, HV.f)(GV.root) ? this.returnToOpener(GV.root) : this.backToStrip(GV.root) || (0, yk.e)()), !0
        }
        const FV = (0, dV.i)("menuConfirm");
        var kV, iV, lV;
        VV.wasPressed(FV) && (this.confirmPressedOn = null !== (kV = this.focused) && void 0 !== kV && kV.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (iV = null === (lV = this.focused) || void 0 === lV ? void 0 : lV.getAttribute("data-pad-repeat")) && void 0 !== iV ? iV : null, this.confirmRepeated = VV.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (VV.wasReleased(FV)) {
          const VV = this.confirmPressedOn;
          if (this.confirmPressedOn = null, VV && !this.confirmRepeated && VV === this.focused && VV.isConnected && !(0, hV.x)(VV)) {
            const FV = VV.matches("[data-pad-tab]") ? VV.closest(Pk) : null;
            FV ? this.enterTab(VV, FV, GV.root, performance.now()) : this.activate(VV)
          }
          return !0
        }
        return this.repeatConfirm(VV, FV), lk(this, VV, GV)
      }
      repeatConfirm(VV, GV) {
        const FV = this.confirmPressedOn;
        FV && null !== this.confirmRepeatKey && VV.isHeld(GV) && (FV === this.focused && FV.isConnected && !(0, hV.x)(FV) && FV.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? FV.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(FV)) : this.confirmRepeatKey = null)
      }
      backToStrip(VV) {
        const GV = this.focused;
        if (!(0, MV.i)().menuBackToCategories) return !1;
        const FV = null !== GV && void 0 !== GV && GV.isConnected ? this.tabStripNav.backToStrip(GV, this.getEnabledCandidates(VV), VV) : null;
        return FV && this.setFocus(FV, {
          byUser: !0
        }), null !== FV
      }
      returnToOpener(VV) {
        const GV = this.lastActivatedKey;
        GV && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var FV;
          return null !== (FV = this.getEnabledCandidates(VV).find((VV => (0, HV.A)(VV) === GV))) && void 0 !== FV ? FV : null
        })))
      }
      activate(VV) {
        var GV;
        if ((0, ak.e)(VV) || (0, HV.B)(VV)) return;
        this.lastActivatedKey = null !== (GV = (0, HV.A)(VV)) && void 0 !== GV ? GV : this.lastActivatedKey, this.lastActivated = VV, this.lastActivatedAtMs = performance.now(), this.rememberFocus(VV);
        const FV = this.layerRoot;
        if (FV) {
          const GV = new Set(FV.querySelectorAll(Wk)),
            kV = new Set(FV.querySelectorAll(`[data-pad-initial-area], ${Hk}`)),
            iV = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var iV;
            return (0, hV.t)(VV, FV) ? null : null !== (iV = this.pickDefault(FV, {
              exclude: GV
            })) && void 0 !== iV ? iV : this.pickNewAreaStart(FV, kV)
          }), 5e3, (() => VV.isConnected && (0, hV.x)(VV) && performance.now() - iV < 6e4))
        }(0, HV.c)(VV), (0, HV.h)(VV)
      }
      handleDirections(VV, GV, FV, kV) {
        const iV = EF(GV.layer.kind) ? (0, dV.i)("chat") : null;
        for (const KV of jV.B) {
          this.dpadRepeats.get(KV).update(VV.isHeld(KV), FV) && (KV !== iV || VV.wasPressed(KV)) && this.move(GV.root, KV, FV, !0)
        }
        const lV = kV ? (0, jV.h)(VV.leftStick, (0, MV.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          fV = this.stickRepeat.update((0, jV.eb)(lV), FV);
        if (fV && this.move(GV.root, fV, FV, !0), this.retryMove && FV >= this.retryMove.atMs) {
          const {
            direction: VV
          } = this.retryMove;
          this.retryMove = null, this.move(GV.root, VV, FV, !1)
        }
      }
      move(VV, GV, FV, kV) {
        var iV;
        let lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (iV = this.tabOpenWait) || void 0 === iV ? void 0 : iV.wait) && GV === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const fV = this.focused;
        if (!fV || !fV.isConnected) {
          const GV = this.pickInitial(VV);
          return void(GV && this.setFocus(GV, {
            byUser: !0
          }))
        }
        const KV = "Left" === GV || "Right" === GV,
          yV = KV ? (0, ak.e)(fV) : null;
        if (yV) return void yV.adjust("Left" === GV ? -1 : 1);
        const IV = VV => null !== VV.closest("[data-pad-friends-column]"),
          dV = IV(fV),
          XV = sk(fV),
          MV = KV || fV.closest(Pk) ? null : (VV => {
            const GV = new Map;
            return FV => {
              const kV = FV.closest(Pk);
              if (!kV) return !1;
              let iV = GV.get(kV);
              if (void 0 === iV) {
                const FV = sk(kV);
                iV = qF(VV, FV) && (FV.right <= VV.left || FV.left >= VV.right), GV.set(kV, iV)
              }
              return iV
            }
          })(XV),
          LV = null !== fV.closest(Sk),
          jV = this.getEnabledCandidates(VV).filter((VV => VV !== fV && (KV || IV(VV) === dV) && !(null !== MV && void 0 !== MV && MV(VV)) && (LV || !VV.closest(Sk)))),
          RV = jV.map(sk),
          eV = pV(fV, "y", VV),
          gV = UV(eV);
        if (!lV && !JV(XV, gV)) {
          const VV = jV.filter(((VV, GV) => JV(RV[GV], gV)));
          if (VV.length > 0) {
            const GV = {
              x: gV.left + gV.width / 2,
              y: gV.top + gV.height / 2
            };
            return void this.setFocus(VV[BF(GV, VV.map(sk))], {
              byUser: !0
            })
          }
        }
        const YV = KV ? ((VV, GV, FV) => {
            const kV = sk(VV),
              iV = VV.closest(Pk),
              lV = iV ? sk(iV) : null;
            return GV.map(((GV, fV) => {
              const KV = FV[fV];
              if (KV.bottom > kV.top && KV.top < kV.bottom) return !0;
              const yV = GV.closest(Pk);
              if (iV && lV) return yV !== iV && (null !== yV || KV.bottom <= lV.top || KV.top >= lV.bottom);
              if (yV) return !qF(kV, sk(yV));
              let IV = VV;
              for (let FV = VV.parentElement; FV && !FV.contains(GV); FV = FV.parentElement) IV = FV;
              const dV = sk(IV);
              return KV.right > dV.left && KV.left < dV.right
            }))
          })(fV, jV, RV) : void 0,
          wV = KV && !fV.closest(Pk) ? (VV => VV.map((VV => !VV.closest(mk))))(jV) : void 0,
          oV = ((VV, GV) => {
            const FV = [];
            for (let iV = VV; iV; iV = iV.parentElement) FV.push(iV);
            const kV = new Map;
            return FV.forEach(((VV, GV) => {
              kV.set(VV, FV.length - 1 - GV)
            })), GV.map((VV => {
              for (let GV = VV; GV; GV = GV.parentElement) {
                const VV = kV.get(GV);
                if (void 0 !== VV) return VV
              }
              return -1
            }))
          })(fV, jV),
          OV = KV ? "x" : "y",
          tV = pV(fV, OV, VV);
        let qV = AF(XV, RV, GV, oV, YV, wV);
        if (qV >= 0 && tV && !tV.contains(jV[qV])) {
          const VV = jV.flatMap(((VV, GV) => tV.contains(VV) ? [GV] : [])),
            FV = GV => GV && VV.map((VV => GV[VV])),
            kV = AF(XV, VV.map((VV => RV[VV])), GV, VV.map((VV => oV[VV])), FV(YV), FV(wV));
          qV = kV >= 0 ? VV[kV] : qV
        }
        if (qV >= 0) return void this.moveTo(fV, jV[qV], jV, VV, GV, lV);
        if (!kV) return;
        const AV = "Right" === GV || "Down" === GV ? 1 : -1;
        if (tV && DV(tV, OV, AV)) {
          const VV = "y" === OV ? tV.clientHeight : tV.clientWidth;
          CV(tV, OV, AV * VV * .5), this.retryMove = {
            direction: GV,
            atMs: FV + 80
          }
        }
      }
      moveTo(VV, GV, FV, kV, iV, lV) {
        const fV = this.tabStripNav.findTabContent(VV, GV, kV);
        fV && "true" !== VV.dataset.padSelected ? this.openTab(VV, fV, kV, iV) : lV && !fV || this.setFocus(this.tabStripNav.redirect(VV, GV, FV, kV), {
          byUser: !0
        })
      }
      openTab(VV, GV, FV, kV) {
        (0, HV.c)(VV), this.focusWhenFound((() => "true" !== VV.dataset.padSelected ? null : this.tabStripNav.pickContentStart(GV, this.getEnabledCandidates(FV), FV)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: kV
        }
      }
      enterTab(VV, GV, FV, kV) {
        this.move(FV, (VV => {
          const GV = [...VV.querySelectorAll(Ek)].filter((GV => GV.closest(Jk) === VV));
          if (GV.length >= 2) {
            const VV = GV[0].getBoundingClientRect(),
              FV = GV[1].getBoundingClientRect();
            return Math.abs(FV.top - VV.top) > Math.abs(FV.left - VV.left) ? "Right" : "Down"
          }
          const FV = VV.getBoundingClientRect();
          return FV.height > FV.width ? "Right" : "Down"
        })(GV), kV, !1, !0), this.focused !== VV || this.pendingFocus || this.activate(VV)
      }
      handleScroll(VV, GV) {
        const FV = (0, jV.h)(VV.rightStick, .2);
        if (0 === FV.x && 0 === FV.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const kV = VV.dtMs / 1e3;
        for (const lV of ["x", "y"]) {
          var iV;
          const VV = FV[lV];
          if (0 === VV) continue;
          const fV = null !== (iV = pV(this.focused, lV, GV.root)) && void 0 !== iV ? iV : BV(GV.root, lV);
          if (!fV) continue;
          const KV = Math.sign(VV) * VV * VV * 1500 * kV + this.scrollRemainder[lV],
            yV = Math.trunc(KV);
          this.scrollRemainder[lV] = KV - yV, 0 !== yV && (CV(fV, lV, yV), this.scrolledInLayer = !0)
        }
      }
    };
    var hk = FV(12301);
    var Qk = FV(12828),
      Vi = FV(12833);
    const Gi = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Fi = {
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
          ...Gi,
          minIntervalMs: 1e3
        },
        preview: {
          ...Gi,
          minIntervalMs: 0
        }
      };
    const ki = new class {
        constructor(VV) {
          this.deps = VV, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = VV => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", VV))
          }
        }
        play(VV, GV) {
          const FV = Fi[VV];
          if (!this.deps.isVibrationOn() || FV.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const kV = this.lastPlayedMs[VV];
          if (void 0 !== kV && GV - kV < FV.minIntervalMs) return !1;
          const iV = this.deps.getActuator();
          if (!iV) return !1;
          this.lastPlayedMs[VV] = GV;
          const {
            duration: lV,
            strongMagnitude: fV,
            weakMagnitude: KV
          } = FV;
          try {
            iV.playEffect("dual-rumble", {
              duration: lV,
              strongMagnitude: fV,
              weakMagnitude: KV
            }).catch(this.logFailure)
          } catch (yV) {
            this.logFailure(yV)
          }
          return !0
        }
      }({
        getActuator: () => (VV => {
          const GV = null === VV || void 0 === VV ? void 0 : VV.vibrationActuator;
          return "function" === typeof(null === GV || void 0 === GV ? void 0 : GV.playEffect) ? GV : null
        })(fV.f.getActiveGamepad()),
        isVibrationOn: () => (0, MV.i)().vibration,
        isPadInUse: LV.j
      }),
      ii = VV => {
        ki.play(VV, performance.now())
      };
    var li = FV(12306),
      fi = FV(5778),
      Ki = FV(813),
      yi = FV(36),
      Ii = FV(1257);
    class di {
      constructor(VV) {
        this.deps = VV
      }
      check() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const GV = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!GV) return "skipped";
        const FV = VV ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === FV || this.deps.readReportedVisitId() === FV ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(FV), this.deps.report(GV, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Xi = "controllerUsageReportedVisit";
    var Mi = FV(1863),
      Li = FV(2423),
      ji = FV(1966),
      Ri = FV(1623);
    const ei = VV => ({
        translationKey: `controller:${VV}`
      }),
      gi = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: ei("padButtonView"),
        Menu: ei("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: ei("padButtonDpadUp"),
        Down: ei("padButtonDpadDown"),
        Left: ei("padButtonDpadLeft"),
        Right: ei("padButtonDpadRight"),
        Home: ei("padButtonHome"),
        LeftStick: ei("padButtonLeftStick"),
        RightStick: ei("padButtonRightStick")
      },
      Yi = {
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
          View: ei("padButtonCreate"),
          Menu: ei("padButtonOptions")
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
      wi = (VV, GV) => {
        var FV;
        const kV = null !== (FV = Yi[VV][GV]) && void 0 !== FV ? FV : gi[GV];
        return "string" === typeof kV ? kV : (0, iV.A)(Ri.f.get().getCurrentLanguageCode(), kV.translationKey)
      },
      oi = VV => {
        let {
          glyph: GV,
          family: FV,
          className: kV
        } = VV;
        const iV = (0, LV.z)(),
          lV = null !== FV && void 0 !== FV ? FV : iV,
          fV = (0, li.f)(lV, GV);
        return (0, ZV.jsx)("span", {
          className: rV()("ControllerGlyph", kV),
          role: "img",
          "aria-label": wi(lV, GV),
          style: {
            "--pad-glyph-mask": `url(${fV})`,
            "--pad-glyph-aspect": (0, li.b)(lV, GV)
          }
        })
      };
    var Oi = FV(2605);
    const ti = VV => {
      let {
        action: GV
      } = VV;
      const {
        t: FV
      } = (0, iV.D)();
      switch (GV.kind) {
        case "reload":
          return (0, ZV.jsx)("span", {
            children: FV("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, ZV.jsx)(Oi.c, {
            text: GV.description ? [{
              icon: GV.icon
            }, ` ${GV.description}`] : [{
              icon: GV.icon
            }]
          });
        case "touchButton":
          return (0, ZV.jsx)(Oi.c, {
            text: GV.label
          })
      }
    };
    var qi = FV(12835);
    const Ai = VV => {
      let {
        hold: GV
      } = VV;
      return (0, ZV.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${GV.holdMs}ms`
        },
        children: (0, ZV.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, GV.id)
    };
    var Ti = FV(12856),
      ci = FV(12863),
      ai = FV(12868),
      Bi = FV(12854);
    const mi = () => {
        const {
          gameState: VV
        } = (0, yV.l)(["gameState"]), GV = (0, LV.x)(), [kV, iV] = (0, EV.useState)(!1), [lV, fV] = (0, EV.useState)(!1);
        return (0, EV.useEffect)((() => {
          "inGame" === VV && iV(!0)
        }), [VV]), (0, EV.useEffect)((() => {
          if (!kV) return;
          let VV = null,
            GV = !1;
          return Promise.all([FV.e(100), FV.e(119), FV.e(342), FV.e(343), FV.e(109), FV.e(310), FV.e(326)]).then((() => FV(43941))).then((VV => VV.startWasmPadGameplay)).then((FV => {
            GV || (VV = FV())
          })).catch((VV => {
            console.error("Pad gameplay failed to load", VV), GV || fV(!0)
          })), () => {
            var FV;
            GV = !0, null === (FV = VV) || void 0 === FV || FV()
          }
        }), [kV]), (0, EV.useEffect)((() => {
          lV && GV && (fV(!1), Mi.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((VV => {
            !0 === VV && (0, Li.reloadBloxd)()
          })))
        }), [lV, GV]), (0, ZV.jsxs)(ZV.Fragment, {
          children: [(0, ZV.jsx)(Di, {}), (0, ZV.jsx)(Ci, {}), (0, ZV.jsx)(Ui, {})]
        })
      },
      Di = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, LV.x)(), {
          gameState: FV,
          isUiHidden: kV
        } = (0, yV.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: lV
        } = (0, MV.r)(), fV = (0, qi.j)(), KV = (0, qi.k)(), [IV, XV] = (0, EV.useState)(ai.d);
        return (0, ji.d)(Bi.o, XV), !GV || lV || kV || "inGame" !== FV || !fV && !IV ? null : (0, ZV.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [fV && (0, ZV.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ZV.jsx)(oi, {
              glyph: (0, dV.i)("actionButton")
            }), (0, ZV.jsx)(ti, {
              action: fV
            }), KV && (0, ZV.jsx)("span", {
              className: "PadActionHintMore",
              children: VV("controller:gameplayActionWheelHint")
            })]
          }), IV && (0, ZV.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ZV.jsx)(oi, {
              glyph: (0, dV.i)("pickBlock")
            }), (0, ZV.jsx)("span", {
              children: VV("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Ci = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, LV.x)(), {
          gameState: FV,
          isUiHidden: kV
        } = (0, yV.l)(["gameState", "isUiHidden"]), [lV, fV] = (0, EV.useState)(Ti.b);
        return (0, ji.d)(Bi.m, fV), GV && !kV && "inGame" === FV && lV ? (0, ZV.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, ZV.jsx)("span", {
            children: VV("controller:gameplayDropStack")
          }), (0, ZV.jsx)(Ai, {
            hold: lV
          })]
        }) : null
      },
      Ui = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, LV.x)(), {
          gameState: FV,
          isUiHidden: kV
        } = (0, yV.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: lV
        } = (0, MV.r)(), [fV, KV] = (0, EV.useState)(ci.d);
        return (0, ji.d)(Bi.i, KV), GV && !kV && "inGame" === FV && fV ? (0, ZV.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!lV && (0, ZV.jsx)(oi, {
            glyph: (0, dV.i)("attack")
          }), (0, ZV.jsx)("span", {
            children: VV("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Ji = FV(12874),
      Ei = FV(4304),
      ui = FV(12281);
    const ri = VV => VV && !(0, Ji.b)(XF.b.get("shopInfo")),
      Zi = () => {
        const VV = "inGame" === (0, yV.l)(["gameState"]).gameState;
        return (0, Ei.h)("shopInfo", (() => {
          (0, ui.l)(ri(VV))
        })), (0, EV.useEffect)((() => {
          (0, ui.l)(ri(VV))
        }), [VV]), null
      },
      Wi = () => {
        const {
          t: VV
        } = (0, iV.D)(), {
          hideButtonHints: GV
        } = (0, MV.r)();
        (0, LV.z)();
        const FV = (0, rG.l)();
        return (0, EV.useEffect)((() => (() => {
          const VV = XV.d.register({
              name: "inventory",
              isActive: iF.isActive,
              onFrame: iF.onFrame,
              onDeactivate: iF.onDeactivate,
              wakePressActs: iF.wakePressActs
            }),
            GV = VV => {
              iF.noteRealPointer(VV), iF.shouldBlockRealPointer(VV) && VV.stopPropagation()
            };
          for (const fV of lF) window.addEventListener(fV, GV, !0);
          const FV = (0, bV.j)((() => {
              "inventory" !== XV.d.getActiveConsumerName() && iF.forgetSurface()
            })),
            kV = VV => {
              const GV = VV.target;
              (0, LV.j)() && (0, sV.h)(GV) && GV.closest(OG) && (0, bV.g)() && (0, bV.n)(GV)
            };
          document.addEventListener("focusout", kV, !0);
          const {
            invalidate: iV,
            onScroll: lV
          } = iF.targets;
          return document.addEventListener("scroll", lV, !0), window.addEventListener("resize", iV), () => {
            VV(), FV();
            for (const VV of lF) window.removeEventListener(VV, GV, !0);
            document.removeEventListener("scroll", lV, !0), document.removeEventListener("focusout", kV, !0), window.removeEventListener("resize", iV), iF.targets.disconnect()
          }
        })()), []), (0, ZV.jsxs)(ZV.Fragment, {
          children: [(0, ZV.jsx)(PV, {
            placer: iF.ring,
            className: "InventorySlotCursorRing"
          }), FV.showing && !GV && (0, ZV.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: zV(FV).map((GV => {
              let {
                actions: kV,
                labelKey: iV
              } = GV;
              return (0, ZV.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [kV.map((VV => (0, ZV.jsx)(oi, {
                  glyph: (0, dV.i)(VV)
                }, VV))), (0, ZV.jsx)("span", {
                  children: VV(`controller:${iV}`)
                }), "inventoryDrop" === iV && FV.dropStackHold && (0, ZV.jsx)(Ai, {
                  hold: FV.dropStackHold
                })]
              }, iV)
            }))
          })]
        })
      },
      vi = [{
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
      Si = VV => Array.from(VV).map((VV => ({
        type: "char",
        char: VV,
        width: 1
      }))),
      Pi = function(VV) {
        return {
          type: "command",
          command: VV,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Hi = [Pi("page", 2), Pi("otherPage"), Pi("caretLeft"), Pi("space", 3), Pi("caretRight"), Pi("close", 1.5), Pi("submit", 1.5)],
      ni = [Pi("page", 2), Pi("otherPage"), Pi("caretLeft"), Pi("space", 2), Pi("caretRight"), Pi("newline"), Pi("close", 1.5), Pi("submit", 1.5)],
      xi = [
        [...Si("1234567890"), Pi("backspace")], Si("qwertyuiop/"), Si("asdfghjkl'?"), [Pi("shift", 2), ...Si("zxcvbnm,.")]
      ],
      si = [
        [...Si("1234567890"), Pi("backspace")], Si("!@#$%^&*()/"), Si('-_=+[]{};:"'), Si("~`|\\<>'\u20ac\xa3,.")
      ],
      Ni = {
        letters: xi,
        accents: [
          [...Si("1234567890"), Pi("backspace")], Si("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Si("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Pi("shift", 2), ...Si("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: si
      },
      zi = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      bi = (VV, GV) => "letters" === VV ? GV ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === VV ? "symbols" : "accents"
      },
      Qi = function(VV, GV) {
        const FV = ((VV, GV) => [...Ni[VV], GV ? ni : Hi])(VV, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === GV) return FV;
        const kV = Math.min(2, Vl(FV[0]) / GV);
        return [Array.from({
          length: GV
        }, ((VV, GV) => ({
          type: "phrase",
          phraseIndex: GV,
          width: kV
        }))), ...FV]
      },
      Vl = VV => VV.reduce(((VV, GV) => VV + GV.width), 0),
      Gl = VV => Math.max(...VV.map(Vl)),
      Fl = (VV, GV) => {
        const FV = VV[GV.row];
        let kV = (Gl(VV) - Vl(FV)) / 2;
        for (let iV = 0; iV < GV.col; iV++) kV += FV[iV].width;
        return kV + FV[GV.col].width / 2
      },
      kl = (VV, GV, FV) => {
        let kV = 0,
          iV = 1 / 0;
        for (let lV = 0; lV < VV[GV].length; lV++) {
          const fV = Math.abs(Fl(VV, {
            row: GV,
            col: lV
          }) - FV);
          fV < iV - 1e-9 && (kV = lV, iV = fV)
        }
        return kV
      },
      il = (VV, GV) => {
        const FV = Math.max(0, Math.min(VV.length - 1, GV.row));
        return {
          row: FV,
          col: Math.max(0, Math.min(VV[FV].length - 1, GV.col))
        }
      },
      ll = (VV, GV, FV) => "once" === VV && GV - FV <= 400 ? "caps" : "off" === VV ? "once" : "off",
      fl = (VV, GV) => "once" === VV && (VV => VV.toLowerCase() !== VV.toUpperCase())(GV) ? "off" : VV,
      Kl = (VV, GV, FV) => {
        if ("symbols" === GV || "off" === FV) return VV;
        const kV = VV.toUpperCase();
        return 1 === kV.length ? kV : VV
      };
    var yl = FV(12752),
      Il = FV(12884);
    const dl = {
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
      Xl = ["Hf", "nameTag"],
      Ml = VV => {
        const GV = VV.target instanceof HTMLTextAreaElement && !Xl.includes(VV.kind);
        return Qi(VV.page, "chat" === VV.kind ? Il.f.length : 0, GV)
      },
      Ll = VV => {
        const GV = VV.getBoundingClientRect(),
          FV = window.innerHeight,
          kV = GV.top + GV.height / 2 < FV / 2 ? "bottom" : "top",
          iV = "bottom" === kV ? FV - GV.bottom - 6 : GV.top - 6;
        return {
          placement: kV,
          maxHeightPx: Math.min(.46 * FV, Math.max(.3 * FV, iV))
        }
      },
      jl = VV => {
        (0, CF.i)(VV) ? (0, CF.d)().close(): (bk.noteChosenStop(VV), VV.blur())
      };
    class Rl {
      constructor(VV) {
        this.host = VV, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(VV, GV) {
        this.phraseTexts = VV, this.phrasesFill = GV
      }
      pressKey(VV) {
        const GV = this.host.getState(),
          FV = Ml(GV),
          kV = FV[VV.row][VV.col];
        this.host.setState({
          ...GV,
          focus: VV,
          preferredX: Fl(FV, VV)
        }), "char" === kV.type ? this.typeChar(kV.char) : "command" === kV.type ? this.runCommand(kV.command) : this.sendPhrase(kV.phraseIndex)
      }
      runCommand(VV) {
        const GV = this.host.getState();
        switch (VV) {
          case "backspace":
            (0, sV.c)(GV.target);
            break;
          case "space":
            (0, sV.e)(GV.target, " ");
            break;
          case "newline":
            (0, sV.e)(GV.target, "\n");
            break;
          case "caretLeft":
            (0, sV.i)(GV.target, -1);
            break;
          case "caretRight":
            (0, sV.i)(GV.target, 1);
            break;
          case "shift": {
            const VV = performance.now();
            this.host.setState({
              ...GV,
              shift: ll(GV.shift, VV, this.lastShiftPressMs)
            }), this.lastShiftPressMs = VV;
            break
          }
          case "page":
          case "otherPage": {
            const FV = bi(GV.page, GV.accentsFirst)[VV];
            this.host.setState({
              ...GV,
              page: FV,
              focus: il(Ml({
                ...GV,
                page: FV
              }), GV.focus)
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
            (0, CF.i)(GV.target) && (0, CF.d)().selectNextChannel()
        }
      }
      submit() {
        var VV, GV;
        const {
          target: FV
        } = this.host.getState();
        this.host.hide(), (0, CF.i)(FV) ? (0, CF.d)().submit() : (bk.noteChosenStop(FV), null === (VV = (GV = (0, CF.e)(FV)).submit) || void 0 === VV || VV.call(GV), document.activeElement === FV && FV.blur())
      }
      close() {
        const {
          target: VV
        } = this.host.getState();
        this.host.hide(), jl(VV)
      }
      typeChar(VV) {
        const {
          target: GV,
          page: FV,
          shift: kV
        } = this.host.getState();
        (0, sV.e)(GV, Kl(VV, FV, kV)), this.host.setState({
          ...this.host.getState(),
          shift: fl(kV, VV)
        })
      }
      sendPhrase(VV) {
        if (this.phrasesFill) {
          const {
            target: GV
          } = this.host.getState(), FV = this.phraseTexts[VV];
          FV && (GV.setSelectionRange(0, GV.value.length), (0, sV.e)(GV, FV))
        } else Il.j.claim(performance.now()) && (this.host.hide(), (0, CF.d)().sendLine(this.phraseTexts[VV]))
      }
    }
    var el = FV(12771);
    const gl = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Yl = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class wl {
      constructor(VV, GV) {
        this.host = VV, this.editor = GV, this.lastDirection = null, this.navRepeat = new jV.b((0, RV.b)(gl)), this.commandRepeats = new Map(vi.filter((VV => {
          let {
            repeats: GV
          } = VV;
          return GV
        })).map((VV => {
          let {
            command: GV
          } = VV;
          return [GV, (0, RV.b)(Yl)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const VV of this.commandRepeats.values()) VV.reset()
      }
      onVisibleFrame(VV) {
        const GV = performance.now();
        for (const {
            command: iV,
            action: lV
          }
          of vi) {
          const FV = (0, dV.i)(lV),
            kV = this.commandRepeats.get(iV);
          if ((kV ? kV.update(VV.isHeld(FV), GV) : VV.wasPressed(FV)) && (this.editor.runCommand(iV), !this.host.getState().visible)) return
        }
        if (VV.wasPressed((0, dV.i)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const FV = this.readNavDirection(VV);
        this.lastDirection = FV;
        const kV = this.navRepeat.update(FV, GV);
        kV && this.navigate(kV)
      }
      onHiddenFrame(VV, GV) {
        var FV;
        if (VV.wasPressed((0, dV.i)("keyboardClose"))) return void jl(GV);
        const kV = (0, dV.i)("keyboardType");
        if (VV.wasPressed(kV)) return XV.d.consumeButton(kV), void this.host.open(GV);
        const iV = this.readNavDirection(VV),
          lV = null !== iV && iV !== this.lastDirection;
        if (this.lastDirection = iV, !lV || (0, CF.i)(GV)) return;
        const fV = (null === (FV = (0, yk.h)()) || void 0 === FV ? void 0 : FV.root.contains(GV)) || null !== GV.closest(".EntireInventoryWrapper");
        jl(GV), fV && XV.d.handOffHeldInput()
      }
      navigate(VV) {
        const GV = this.host.getState();
        if ("Up" === VV && 0 === GV.focus.row && "chat" === GV.kind) return (0, CF.d)().stepHistory(), void this.host.setState({
          ...GV
        });
        const FV = ((VV, GV, FV, kV) => {
          if ("Left" === FV || "Right" === FV) {
            const kV = VV[GV.row].length,
              iV = (GV.col + ("Right" === FV ? 1 : -1) + kV) % kV,
              lV = {
                row: GV.row,
                col: iV
              };
            return {
              pos: lV,
              preferredX: Fl(VV, lV)
            }
          }
          const iV = (GV.row + ("Down" === FV ? 1 : -1) + VV.length) % VV.length;
          return {
            pos: {
              row: iV,
              col: kl(VV, iV, kV)
            },
            preferredX: kV
          }
        })(Ml(GV), GV.focus, VV, GV.preferredX);
        this.host.setState({
          ...GV,
          focus: FV.pos,
          preferredX: FV.preferredX
        })
      }
      readNavDirection(VV) {
        for (const GV of jV.B)
          if (VV.isHeld(GV)) return GV;
        return (0, jV.eb)((0, jV.h)(VV.leftStick, (0, MV.i)().moveDeadzone))
      }
    }
    const ol = ["Up", "Down", "Left", "Right"],
      Ol = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const tl = new class {
      constructor() {
        this.state = dl, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Rl(this), this.padInput = new wl(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(VV) {
        const GV = VV.visible !== this.state.visible;
        this.state = VV;
        for (const FV of this.listeners) FV();
        GV && IV.i.wX(el.b, VV.visible)
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      install() {
        const VV = XV.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, sV.h)(document.activeElement),
            onFrame: VV => {
              this.onFrame(VV)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: VV => ol.includes(VV) || !this.state.visible && VV === (0, dV.i)("keyboardType")
          }),
          GV = VV => {
            const GV = VV.target;
            (0, sV.h)(GV) && (GV === this.pendingChatInput || (0, LV.j)() ? this.open(GV) : this.state.visible && GV !== this.state.target && (this.ownedField = null, this.hide()))
          },
          FV = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          kV = VV => {
            VV.isTrusted && this.state.visible && (VV => !VV.repeat && !Ol.has(VV.key) && !(0, yl.b)(VV.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(VV.key))(VV) && this.hide()
          },
          iV = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Ll(this.state.target)
            })
          };
        document.addEventListener("focusin", GV, !0), document.addEventListener("focusout", FV, !0), window.addEventListener("keydown", kV, !0), window.addEventListener("resize", iV);
        const lV = IV.i.subscribe(Bi.b, (() => {
            this.openChat()
          })),
          fV = IV.i.subscribe(el.e, (VV => {
            this.openForField(VV)
          }));
        return () => {
          VV(), document.removeEventListener("focusin", GV, !0), document.removeEventListener("focusout", FV, !0), window.removeEventListener("keydown", kV, !0), window.removeEventListener("resize", iV), IV.i.unsubscribe(lV), IV.i.unsubscribe(fV), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const VV = (0, CF.d)();
        VV ? document.activeElement !== VV.input ? (this.clearPendingChat(), this.pendingChatInput = VV.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), VV.open()) : this.open(VV.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(VV) {
        (0, sV.h)(VV) ? (document.activeElement !== VV && VV.focus(), document.activeElement === VV && this.open(VV)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", VV)
      }
      open(VV) {
        var GV;
        if (this.clearPendingChat(), this.ownedField = VV, this.state.visible && this.state.target === VV) return;
        this.restoreInputMode(), (0, sV.j)(VV), this.savedInputMode = VV.getAttribute("inputmode"), VV.setAttribute("inputmode", "none");
        const FV = {
          ...dl,
          visible: !0,
          target: VV,
          kind: (0, CF.i)(VV) ? "chat" : null !== (GV = (0, CF.e)(VV).kind) && void 0 !== GV ? GV : null,
          accentsFirst: (kV = Ri.f.get().getCurrentLanguageCode(), zi.has(kV)),
          ...Ll(VV)
        };
        var kV;
        const iV = Ml(FV),
          lV = ((VV, GV) => {
            for (let FV = 0; FV < VV.length; FV++) {
              const kV = VV[FV].findIndex((VV => "char" === VV.type && VV.char === GV));
              if (-1 !== kV) return {
                row: FV,
                col: kV
              }
            }
            return null
          })(iV, "q");
        this.padInput.reset(), this.setState({
          ...FV,
          focus: lV,
          preferredX: Fl(iV, lV)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(dl))
      }
      onFrame(VV) {
        if (this.releaseLostField()) return;
        const GV = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(VV) : (0, sV.h)(GV) && this.padInput.onHiddenFrame(VV, GV)
      }
      releaseLostField() {
        const VV = this.ownedField;
        return !(null === VV || VV.isConnected && document.activeElement === VV) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: VV
        } = this.state;
        VV && (null === this.savedInputMode ? VV.removeAttribute("inputmode") : VV.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var ql = FV(12890),
      Al = FV(5653),
      Tl = FV(1649);
    const cl = new Map(vi.map((VV => {
        let {
          command: GV,
          action: FV
        } = VV;
        return [GV, FV]
      }))),
      pl = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      al = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Hf: "controller:keyboardTargetBookTitle"
      },
      Bl = VV => {
        const GV = (() => {
          const [, VV] = (0, EV.useReducer)((VV => VV + 1), 0);
          return VV
        })();
        (0, EV.useEffect)((() => {
          if (!VV) return;
          const FV = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const iV of FV) VV.addEventListener(iV, GV);
          document.addEventListener("selectionchange", GV);
          const kV = new MutationObserver(GV);
          return kV.observe(VV, {
            attributeFilter: ["placeholder"]
          }), () => {
            kV.disconnect();
            for (const kV of FV) VV.removeEventListener(kV, GV);
            document.removeEventListener("selectionchange", GV)
          }
        }), [VV, GV])
      },
      ml = VV => {
        VV.preventDefault()
      },
      Dl = VV => {
        "mouse" !== VV.pointerType && VV.preventDefault()
      },
      Cl = () => {
        var VV;
        const {
          t: GV
        } = (0, iV.D)(), FV = (() => {
          const [VV, GV] = (0, EV.useState)(tl.getState());
          return (0, EV.useEffect)((() => tl.subscribe((() => {
            GV(tl.getState())
          }))), []), VV
        })(), kV = (0, LV.x)(), lV = (0, EV.useRef)(null);
        (0, MV.r)(), (0, LV.z)(), (0, EV.useEffect)((() => {
          const VV = tl.install(),
            GV = null;
          return () => {
            VV(), null === GV || void 0 === GV || GV()
          }
        }), []);
        const fV = (0, ql.r)(),
          KV = FV.visible && "chat" === FV.kind ? FV.target : null;
        Bl(KV);
        const yV = null !== (VV = null === KV || void 0 === KV ? void 0 : KV.value) && void 0 !== VV ? VV : "",
          IV = (0, Il.e)(yV, yV.startsWith("/") ? (0, Al.h)() : [], Il.f.length),
          XV = yV.startsWith("/"),
          jV = XV ? Il.f.map(((VV, GV) => {
            var FV;
            return null !== (FV = IV[GV]) && void 0 !== FV ? FV : ""
          })) : fV;
        if ((0, EV.useEffect)((() => {
            tl.editor.setPhraseRow(jV, XV)
          })), (0, EV.useEffect)((() => {
            const VV = lV.current;
            if (VV) return VV.addEventListener("touchstart", ml, {
              passive: !1
            }), () => {
              VV.removeEventListener("touchstart", ml)
            }
          }), [FV.visible]), !FV.visible) return null;
        const RV = Ml(FV),
          eV = Gl(RV),
          gV = VV => "char" === VV.type ? Kl(VV.char, FV.page, FV.shift) : "phrase" === VV.type ? jV[VV.phraseIndex] : (VV => {
            switch (VV) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === FV.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return pl[bi(FV.page, FV.accentsFirst)[VV]];
              case "space":
                return GV("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return GV("chat" === FV.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(VV.command),
          YV = VV => {
            tl.editor.pressKey(VV)
          };
        return (0, ZV.jsxs)(Tl.e, {
          level: 3,
          ref: lV,
          className: rV()(CF.n, "top" === FV.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: FV.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": RV.length,
            "--pad-keyboard-height": `${FV.maxHeightPx}px`
          },
          onPointerDown: Dl,
          onMouseDown: ml,
          children: [(0, ZV.jsx)(Ul, {
            target: FV.target,
            label: FV.kind ? GV(al[FV.kind]) : FV.target.placeholder || GV("controller:keyboardTargetText")
          }), (0, ZV.jsx)("div", {
            className: "PadKeyboardRows",
            children: RV.map(((VV, GV) => (0, ZV.jsx)("div", {
              className: rV()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === VV[0].type
              }),
              children: VV.map(((VV, iV) => {
                const lV = kV && FV.focus.row === GV && FV.focus.col === iV,
                  fV = "command" === VV.type ? cl.get(VV.command) : void 0;
                return (0, ZV.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: VV.width / eV * 100 + "%"
                  },
                  children: (0, ZV.jsxs)(Tl.e, {
                    level: 2,
                    className: rV()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: lV,
                      PadKeyboardKeyCommand: "command" === VV.type,
                      PadKeyboardKeyPhrase: "phrase" === VV.type,
                      PadKeyboardKeyActive: "command" === VV.type && "shift" === VV.command && "off" !== FV.shift,
                      PadKeyboardKeySubmit: "command" === VV.type && "submit" === VV.command
                    }),
                    role: "button",
                    onClick: () => {
                      YV({
                        row: GV,
                        col: iV
                      })
                    },
                    onTouchEnd: VV => {
                      var FV, kV;
                      VV.preventDefault(), FV = VV.changedTouches[0], kV = VV.currentTarget.getBoundingClientRect(), FV && FV.clientX >= kV.left && FV.clientX <= kV.right && FV.clientY >= kV.top && FV.clientY <= kV.bottom && YV({
                        row: GV,
                        col: iV
                      })
                    },
                    children: [(0, ZV.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: gV(VV)
                    }), kV && fV && (0, ZV.jsx)(oi, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, dV.i)(fV)
                    })]
                  })
                }, iV)
              }))
            }, GV)))
          })]
        })
      },
      Ul = VV => {
        let {
          target: GV,
          label: FV
        } = VV;
        Bl(GV);
        const kV = (0, EV.useRef)(null),
          iV = (0, EV.useRef)(null),
          lV = GV instanceof HTMLTextAreaElement;
        (0, EV.useLayoutEffect)((() => {
          const VV = kV.current,
            GV = iV.current;
          lV ? VV.scrollTop = GV.offsetTop - VV.clientHeight / 2 : VV.scrollLeft = GV.offsetLeft - VV.clientWidth / 2
        }));
        const {
          value: fV,
          start: KV,
          end: yV
        } = (0, sV.l)(GV), IV = "password" === GV.type ? "\u2022".repeat(fV.length) : fV;
        return (0, ZV.jsxs)(Tl.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, ZV.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: FV
          }), (0, ZV.jsxs)("div", {
            ref: kV,
            className: rV()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: lV
            }),
            children: [(0, ZV.jsx)("span", {
              children: IV.slice(0, KV)
            }), (0, ZV.jsx)("span", {
              ref: iV,
              className: "PadKeyboardCaret"
            }), KV !== yV && (0, ZV.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: IV.slice(KV, yV)
            }), (0, ZV.jsx)("span", {
              children: IV.slice(yV)
            }), 0 === IV.length && GV.placeholder && GV.placeholder !== FV && (0, ZV.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: GV.placeholder
            })]
          })]
        })
      };
    var Jl = FV(1909),
      El = FV(6432);
    const ul = function() {
        for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
        return GV.map(dV.i)
      },
      rl = (VV, GV) => {
        const FV = zF(VV);
        return FV ? [{
          glyphs: [FV],
          labelKey: GV
        }] : []
      },
      Zl = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Wl = "--pad-hint-bar-clearance",
      vl = "[data-pad-hint-bar-avoid]",
      Sl = VV => {
        const GV = [];
        for (const FV of VV)(0, hV.p)(FV) && GV.push(FV.getBoundingClientRect());
        return GV
      },
      Pl = VV => {
        if (!VV) return null;
        const GV = (0, yk.h)(),
          FV = GV ? Sl(((VV, GV) => {
            const FV = VV.closest(vl);
            return FV ? [FV] : ("popup" === GV ? document : VV).querySelectorAll(vl)
          })(GV.root, GV.layer.kind)) : [],
          kV = !GV || GV.root.hasAttribute("data-pad-shows-hud");
        if (((0, El.h)(null === GV || void 0 === GV ? void 0 : GV.layer.kind, (0, El.l)()) || kV) && FV.push(...Sl(document.querySelectorAll(Zl.join(",")))), 0 === FV.length) return null;
        const {
          width: iV,
          height: lV
        } = VV.getBoundingClientRect(), fV = window.innerHeight - 8, KV = (0, El.r)(fV, {
          width: iV,
          height: lV
        }, window.innerWidth / 2, FV, 8);
        return KV === fV ? null : Math.round(window.innerHeight - KV)
      },
      Hl = VV => {
        const GV = document.documentElement.style,
          FV = VV ? `${Math.round(window.innerHeight-VV.getBoundingClientRect().top)}px` : "";
        GV.getPropertyValue(Wl) !== FV && (FV ? GV.setProperty(Wl, FV) : GV.removeProperty(Wl))
      },
      nl = () => {
        const {
          t: VV
        } = (0, iV.D)(), {
          hideButtonHints: GV
        } = (0, MV.r)(), FV = (0, LV.x)(), [kV, lV] = (0, EV.useState)(!1), [fV, IV] = (0, EV.useState)([]), [RV, eV] = (0, EV.useState)(null), gV = (0, EV.useRef)(null), YV = (0, EV.useRef)(null);
        (0, ji.d)(el.b, (VV => {
          lV(VV)
        })), (0, ji.d)(El.p, (() => {
          var VV;
          null === (VV = YV.current) || void 0 === VV || VV.call(YV)
        }));
        const wV = FV && !GV && !kV;
        return (0, EV.useEffect)((() => {
          if (!wV) return;
          let VV = null;
          const GV = () => {
            const GV = (() => {
                var VV;
                const GV = XV.d.getActiveConsumerName(),
                  FV = (0, El.g)();
                if (FV) {
                  const VV = (0, dV.i)(FV),
                    GV = "emoteWheel" === FV && "wheel" === (0, MV.i)().emoteButton || !(0, jV.K)(XV.d.getLastFrame().values, VV) ? {
                      glyphs: ul("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [VV],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, dV.y)(VV)],
                    labelKey: "controller:wheelChoose"
                  }, GV, {
                    glyphs: ul("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const kV = (0, yk.h)();
                if (!kV || "focus" !== GV && "cursor" !== GV) return (0, El.e)(dV.i);
                const iV = [],
                  lV = {
                    glyphs: ul("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  fV = (0, HV.v)(kV.root),
                  KV = fV ? !(0, hV.x)(fV) : Boolean(kV.layer.close),
                  IV = !fV && kV.layer.closeLabelKey ? kV.layer.closeLabelKey : lV.labelKey,
                  LV = KV ? [{
                    ...lV,
                    labelKey: IV
                  }] : [],
                  RV = EF(kV.layer.kind) ? [{
                    glyphs: ul("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === GV) return iV.push({
                  glyphs: ul("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), iV.push({
                  glyphs: ul("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), iV.push(...LV), iV.push(...RV), iV.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), qk() && iV.push({
                  glyphs: ul("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), iV;
                const eV = bk.getFocused();
                eV && (0, ak.e)(eV) ? iV.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : eV && (0, HV.B)(eV) ? iV.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : iV.push({
                  glyphs: ul("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const gV = eV ? null === (VV = gF(eV)) || void 0 === VV ? void 0 : VV.dataset.padSecondary : void 0;
                gV && iV.push({
                  glyphs: ul("menuSecondary"),
                  labelKey: gV
                }), iV.push(...null !== eV && void 0 !== eV && eV.closest("[data-pad-friends-column]") ? [lV] : LV), iV.push(...RV);
                const YV = "home" === kV.layer.kind;
                if (Vk(kV.root) || !vF(kV.root) && !Gk(kV) ? YV && iV.push({
                    glyphs: ul("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : iV.push({
                    glyphs: ul("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), YV && (iV.push(...rl("inventory", "controller:menusFriends")), gV || iV.push({
                    glyphs: ul("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), iV.push(...rl("pause", "general:menu")), iV.push(...rl("leaderboard", "controller:menusNotifications"))), "inGame" === yV.e.get("gameState") && "popup" !== kV.layer.kind && (0, yF.p)()) {
                  const VV = (0, dF.o)(IF.f.stack()) && QF();
                  iV.push(...rl("leaderboard", VV ? "controller:menusLobby" : "controller:menusClose"))
                }
                return iV.push({
                  glyphs: ul("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), iV
              })(),
              FV = Pl(gV.current),
              kV = ((VV, GV) => `${VV.map((VV=>`${VV.glyphs.join("+")}:${VV.labelKey}`)).join("|")}@${GV}`)(GV, FV);
            kV !== VV && (VV = kV, (0, KV.unstable_batchedUpdates)((() => {
              IV(GV), eV(FV)
            }))), Hl(gV.current)
          };
          GV(), YV.current = GV;
          const FV = requestAnimationFrame(GV),
            kV = setInterval(GV, 150);
          return () => {
            YV.current = null, cancelAnimationFrame(FV), clearInterval(kV), Hl(null)
          }
        }), [wV]), (0, EV.useLayoutEffect)((() => {
          if (!wV) return;
          if (0 === fV.length) return void Hl(null);
          const VV = Pl(gV.current);
          VV === RV ? Hl(gV.current) : eV(VV)
        }), [wV, fV, RV]), wV && 0 !== fV.length ? (0, ZV.jsx)("div", {
          ref: gV,
          className: "PadButtonHintBar SmallTextBold",
          style: null === RV ? void 0 : {
            bottom: RV
          },
          "aria-hidden": !0,
          children: fV.map((GV => (0, ZV.jsxs)("div", {
            className: "PadButtonHint",
            children: [GV.glyphs.map((VV => (0, ZV.jsx)(oi, {
              glyph: VV,
              className: "PadButtonHintGlyph"
            }, VV))), (0, ZV.jsx)("span", {
              children: VV(GV.labelKey)
            })]
          }, GV.labelKey)))
        }) : null
      };
    var xl = FV(2429);
    const sl = [hV.c, "label", "[data-pad-slider]"].join(","),
      Nl = "data-pad-cursor-probe",
      zl = VV => {
        var GV;
        const FV = (VV => {
          const GV = [];
          for (let kV = VV; kV && kV !== document.body && kV !== document.documentElement && (GV.push(kV), !(GV.length > 8)); kV = kV.parentElement);
          const FV = document.documentElement.classList.contains(LV.s) ? GV[GV.length - 1] : void 0;
          null === FV || void 0 === FV || FV.setAttribute(Nl, "");
          try {
            return GV.map((VV => ({
              element: VV,
              cursor: getComputedStyle(VV).cursor
            })))
          } finally {
            null === FV || void 0 === FV || FV.removeAttribute(Nl)
          }
        })(VV);
        if ("pointer" !== (null === (GV = FV[0]) || void 0 === GV ? void 0 : GV.cursor)) return null;
        let kV = 0;
        for (; kV + 1 < FV.length && "pointer" === FV[kV + 1].cursor;) kV++;
        return FV[kV].element
      },
      bl = (VV, GV, FV, kV) => {
        const iV = kV.root.contains(VV) ? kV.root : null;
        for (let lV = VV; lV && lV !== document.body && lV !== document.documentElement; lV = lV.parentElement) {
          if (lV instanceof HTMLElement && cV(lV, GV) && DV(lV, GV, FV)) return lV;
          if (lV === iV) break
        }
        return "home" === kV.layer.kind || "gamePage" === kV.layer.kind ? ((VV, GV) => {
          const FV = document.scrollingElement;
          return FV instanceof HTMLElement && ![document.documentElement, document.body].some((GV => {
            const FV = getComputedStyle(GV),
              kV = "y" === VV ? FV.overflowY : FV.overflowX;
            return "hidden" === kV || "clip" === kV
          })) && DV(FV, VV, GV) ? FV : null
        })(GV, FV) : null
      };
    const hl = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, RV.b)(jV.u), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const VV = XV.d.register({
              name: "cursor",
              isActive: () => "cursor" === Ak(),
              onFrame: VV => {
                this.onFrame(VV)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: VV => (0, XV.g)(VV) || VV === (0, dV.i)("menuConfirm") && (0, HV.E)((0, LV.c)())
            }),
            GV = (0, yk.i)((VV => {
              const GV = VV.getRoot();
              GV && this.layerPoints.delete(GV), GV === this.layerRoot && (this.layerRoot = null)
            })),
            FV = IV.i.subscribe("appManagerUpdated|activeInputDevice", (VV => {
              "gamepad" !== VV && this.active && !this.hidden && this.hide()
            }));
          return () => {
            VV(), GV(), IV.i.unsubscribe(FV), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, LV.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.wX()
        }
        activate(VV) {
          this.active = !0, this.hidden = !1;
          const GV = wk();
          !GV || GV.root && GV.root !== VV.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(VV), this.jumpTo(GV.point))
        }
        jumpTo(VV) {
          this.state = {
            x: VV.x,
            y: VV.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.wX())
        }
        onFrame(VV) {
          const GV = (0, yk.h)();
          if (!GV) return;
          if (this.active || this.activate(GV), this.followPage(GV)) return;
          this.followLayer(GV);
          const FV = VV.wokeDevice ? (0, LV.c)() : null;
          if (FV && this.jumpTo(FV), !(0, LV.j)()) return void this.hide();
          const kV = (0, dV.i)("menuToggleCursor");
          if (VV.wasPressed(kV)) return XV.d.consumeButton(kV), void Yk(this.getHandoff(null));
          if (this.handBackToFocus(VV)) return;
          const iV = (0, dV.i)("menuConfirm"),
            lV = (0, dV.i)("menuSecondary");
          if (VV.wasPressed((0, dV.i)("menuBack"))) return (0, HV.i)(GV.root) || (0, HV.f)(GV.root) || (0, yk.e)(), void this.wX();
          if (ik(null, VV, GV)) return VV.wasReleased(iV) && this.press && (this.updateHit(!1), this.updateConfirm(VV, iV)), void this.wX();
          if (document.pointerLockElement) return void this.hide();
          const fV = Tk() ? {
              x: 0,
              y: 0
            } : (VV => {
              const GV = (VV, GV) => (VV ? 1 : 0) - (GV ? 1 : 0);
              return {
                x: GV(VV.isHeld("Right"), VV.isHeld("Left")),
                y: GV(VV.isHeld("Down"), VV.isHeld("Up"))
              }
            })(VV),
            KV = (0, MV.i)().moveDeadzone,
            yV = ((VV, GV) => {
              const FV = (0, jV.h)(VV, oV(GV));
              return Math.hypot(FV.x, FV.y)
            })(VV.leftStick, KV) > 0 || 0 !== fV.x || 0 !== fV.y;
          if (this.hidden) {
            const GV = VV.wasPressed(iV),
              FV = VV.wasPressed(lV);
            if (!yV && !qV(VV.rightStick) && !GV && !FV && !VV.wokeDevice) return void this.wX();
            if (this.hidden = !1, this.updateHit(!1), GV || FV) return GV && (this.press = {
              kind: "ignored"
            }, VV.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.wX()
          }
          this.movePendingPageStart(yV);
          const IV = this.getPoint();
          this.state = tV(this.state, {
            stick: VV.leftStick,
            moveDeadzone: KV,
            dpad: fV,
            dtMs: VV.dtMs,
            cursorSpeedPercent: (0, MV.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const RV = this.state.x !== IV.x || this.state.y !== IV.y,
            eV = [iV, lV].some((GV => VV.wasPressed(GV) || VV.wasReleased(GV)));
          (RV || eV || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(RV), this.updateConfirm(VV, iV), this.updateSecondary(VV, lV), this.updateScroll(VV, GV), this.wX()
        }
        followPage(VV) {
          const GV = "home" === VV.layer.kind || "gamePage" === VV.layer.kind,
            FV = this.page;
          if (this.page = GV ? {
              key: (0, yk.n)(VV.layer),
              root: VV.root
            } : null, !this.page || !FV || FV.root !== VV.root || FV.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(VV), "hybrid" === gk()) return jk = null, Mk = null, Rk.lock(), !0;
          const {
            key: kV
          } = this.page;
          return this.pendingPageStart = {
            root: VV.root,
            key: kV,
            returning: bk.notePageEnteredByCursor(kV),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(VV) {
          const GV = this.pendingPageStart;
          if (!GV) return;
          if (VV || GV.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const FV = GV.returning ? bk.recallStop(GV.root, GV.key) : null;
          if (!FV && GV.returning && performance.now() - GV.enteredAtMs < 1e3) return;
          const kV = null !== FV && void 0 !== FV ? FV : bk.pickInitial(GV.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: GV.enteredAtMs
          });
          kV && (this.pendingPageStart = null, this.jumpTo((0, HV.w)(kV)))
        }
        setLayer(VV) {
          this.layerRoot = VV.root, this.layerOrder = VV.order
        }
        followLayer(VV) {
          var GV;
          if (VV.root === this.layerRoot) return;
          null !== (GV = this.layerRoot) && void 0 !== GV && GV.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const FV = this.layerPoints.get(VV.root),
            kV = FV && VV.order <= this.layerOrder ? FV : bk.getLayerStartPoint(VV.root);
          this.setLayer(VV), this.jumpTo(kV)
        }
        getHandoff(VV) {
          var GV;
          return {
            point: this.getPoint(),
            element: null !== (GV = this.interactive) && void 0 !== GV ? GV : this.findDraggedSliderNearby(),
            direction: VV
          }
        }
        findDraggedSliderNearby() {
          const VV = this.draggedSlider;
          if (null === VV || void 0 === VV || !VV.isConnected) return null;
          const GV = VV.getBoundingClientRect(),
            {
              y: FV
            } = this.getPoint();
          return FV >= GV.top - 40 && FV <= GV.bottom + 40 ? VV : null
        }
        handBackToFocus(VV) {
          if (!Tk()) return !1;
          const GV = jV.B.find((GV => VV.wasPressed(GV)));
          return !!GV && (FV = this.getHandoff(GV), jk = dk(FV), Mk = null, Rk.lock(), XV.d.handOffHeldInput(), !0);
          var FV
        }
        getAssistContext() {
          const VV = this.interactive;
          if (null === VV || void 0 === VV || !VV.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const GV = VV.getBoundingClientRect();
          if (GV.width > .4 * window.innerWidth || GV.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const FV = (0, MV.i)().cursorMagnetism && !(0, xl.e)(VV) && !VV.closest("[data-pad-slider]"),
            kV = this.magnet && this.magnet !== VV && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : GV;
          return {
            overInteractive: !0,
            magnetTarget: FV ? {
              x: kV.left + kV.width / 2,
              y: kV.top + kV.height / 2
            } : null
          }
        }
        updateHit(VV) {
          this.lastHitTestMs = performance.now();
          const GV = this.getPoint(),
            FV = document.elementFromPoint(GV.x, GV.y),
            kV = FV && !(0, gV.p)(FV) && (VV => {
              var GV;
              const FV = (0, yk.h)();
              return !(FV && !FV.root.contains(VV) && !VV.closest(".tooltip-container")) || !(null !== (GV = document.getElementById("root")) && void 0 !== GV && GV.contains(VV))
            })(FV) ? FV : null;
          if (kV !== this.hit) return (0, HV.o)(this.hit, kV, GV), this.hit = kV, void this.setInteractive(kV ? (VV => {
            const GV = VV.closest(sl);
            if (GV) {
              var FV, kV;
              const VV = null !== (FV = null === (kV = GV.parentElement) || void 0 === kV ? void 0 : kV.closest("[data-pad-focusable]")) && void 0 !== FV ? FV : GV;
              return (0, hV.x)(VV) ? {
                element: null,
                magnet: null
              } : {
                element: VV,
                magnet: GV
              }
            }
            const iV = zl(VV);
            return {
              element: iV,
              magnet: iV
            }
          })(kV) : {
            element: null,
            magnet: null
          });
          VV && kV && (0, HV.o)(kV, kV, GV)
        }
        setInteractive(VV) {
          let {
            element: GV,
            magnet: FV
          } = VV;
          this.interactive = GV, this.magnet = FV
        }
        clearHover() {
          this.hit && (0, HV.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const VV = this.hit;
          if (!VV || (0, HV.B)(VV)) return {
            kind: "ignored"
          };
          const GV = (0, ak.e)(VV),
            FV = VV.closest("[data-pad-slider]");
          return GV && FV ? {
            kind: "slider",
            slider: FV,
            adjuster: GV
          } : ((0, HV.r)(VV, this.getPoint()), {
            kind: "pointer",
            target: VV
          })
        }
        applySliderFraction(VV) {
          var GV;
          const FV = VV.slider.getBoundingClientRect(),
            kV = FV.height > FV.width,
            iV = null === (GV = VV.slider.querySelector("[data-pad-slider-handle]")) || void 0 === GV ? void 0 : GV.getBoundingClientRect(),
            lV = iV ? kV ? iV.height : iV.width : 0,
            fV = (kV ? FV.height : FV.width) - lV;
          if (fV <= 0) return;
          const KV = kV ? FV.bottom - lV / 2 - this.state.y : this.state.x - FV.left - lV / 2;
          VV.adjuster.setFraction(Math.max(0, Math.min(1, KV / fV)))
        }
        updateConfirm(VV, GV) {
          VV.wasPressed(GV) && (this.press = VV.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const FV = this.press;
          if (!FV) return;
          if (VV.isHeld(GV)) return "slider" === FV.kind && this.applySliderFraction(FV), void this.updateRepeat();
          this.press = null;
          const kV = this.repeated;
          if (this.endRepeat(), !VV.wasReleased(GV)) return void this.endPressWithoutClick(FV);
          const iV = this.getPoint(),
            lV = this.hit;
          if ("slider" === FV.kind && FV.adjuster.endDrag(), "pointer" === FV.kind) {
            const VV = null !== lV && void 0 !== lV ? lV : FV.target.isConnected ? FV.target : null;
            VV && (0, HV.u)(VV, iV);
            const GV = lV && FV.target.isConnected && !kV ? ((VV, GV) => {
              for (let FV = VV; FV; FV = FV.parentElement)
                if (FV.contains(GV)) return FV;
              return null
            })(FV.target, lV) : null;
            GV && (bk.noteCursorActivation(GV), (0, gV.g)(GV, new MouseEvent("click", (0, HV.O)(iV, 0, 0))), (0, HV.h)(GV), (0, HV.K)(GV) && (0, HV.H)(GV))
          }
        }
        beginRepeat() {
          var VV, GV, FV;
          const kV = null !== (VV = null === (GV = this.hit) || void 0 === GV ? void 0 : GV.closest("[data-pad-repeat]")) && void 0 !== VV ? VV : null;
          this.repeatStop = kV, this.repeatKey = null !== (FV = null === kV || void 0 === kV ? void 0 : kV.getAttribute("data-pad-repeat")) && void 0 !== FV ? FV : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const VV = this.repeatStop;
          if (!VV) return;
          const GV = this.hit;
          VV.isConnected && !(0, hV.x)(VV) && VV.getAttribute("data-pad-repeat") === this.repeatKey && GV && VV.contains(GV) ? VV.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, bk.noteCursorActivation(VV), (0, gV.g)(VV, new MouseEvent("click", (0, HV.O)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(VV) {
          "slider" === VV.kind && VV.adjuster.endDrag(), "pointer" === VV.kind && VV.target.isConnected && (0, HV.u)(VV.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(VV, GV) {
          VV.wasPressed(GV) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !VV.isHeld(GV) && (this.secondaryArmed = !1, VV.wasReleased(GV) && this.hit && (0, HV.m)(this.hit, this.getPoint(), 2))
        }
        updateScroll(VV, GV) {
          const FV = AV(VV.rightStick, VV.dtMs);
          if (0 === FV.x && 0 === FV.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + FV.x,
            y: this.scrollRemainder.y + FV.y
          };
          const kV = Math.trunc(this.scrollRemainder.x),
            iV = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - kV,
            y: this.scrollRemainder.y - iV
          };
          const lV = this.hit;
          if (!lV) return;
          let fV = !1;
          if (0 !== iV) {
            const VV = bl(lV, "y", iV > 0 ? 1 : -1, GV);
            VV && (VV.scrollBy({
              top: iV,
              behavior: "instant"
            }), fV = !0)
          }
          if (0 !== kV) {
            const VV = bl(lV, "x", kV > 0 ? 1 : -1, GV);
            VV && (VV.scrollBy({
              left: kV,
              behavior: "instant"
            }), fV = !0)
          }
          fV && (this.lastHitTestMs = -1 / 0)
        }
        wX() {
          xV.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Ql = () => {
        const VV = (0, EV.useMemo)((() => new SV), []),
          GV = (0, LV.x)();
        return (0, EV.useEffect)((() => {
          if (!GV) return;
          let FV = 0,
            kV = {
              of: null,
              atMs: 0,
              list: []
            };
          const iV = document.getElementsByClassName(ck),
            lV = VV => {
              for (const GV of [...iV]) GV !== VV && GV.classList.remove(ck)
            },
            fV = () => {
              var GV;
              FV = requestAnimationFrame(fV);
              const iV = (() => {
                const VV = bk.getFocused();
                if (bk.isActive() && null !== VV && void 0 !== VV && VV.isConnected) return VV;
                const GV = hl.getHighlighted();
                return null !== GV && void 0 !== GV && GV.isConnected ? GV : null
              })();
              lV(iV), iV && !iV.classList.contains(ck) && iV.classList.add(ck);
              const KV = null !== (GV = null === iV || void 0 === iV ? void 0 : iV.closest("[data-pad-reticle-box]")) && void 0 !== GV ? GV : iV;
              VV.show(KV ? ((VV, GV) => {
                let FV = VV.left,
                  kV = VV.top,
                  iV = VV.right,
                  lV = VV.bottom;
                for (const fV of GV) {
                  if (!fV) continue;
                  const VV = UV(fV);
                  FV = Math.max(FV, VV.left), kV = Math.max(kV, VV.top), iV = Math.min(iV, VV.right), lV = Math.min(lV, VV.bottom)
                }
                return iV <= FV || lV <= kV ? null : {
                  left: FV,
                  top: kV,
                  width: iV - FV,
                  height: lV - kV
                }
              })(KV.getBoundingClientRect(), (VV => {
                const GV = performance.now();
                return (kV.of !== VV || GV - kV.atMs > 500) && (kV = {
                  of: VV,
                  atMs: GV,
                  list: [pV(VV, "y"), pV(VV, "x")]
                }), kV.list
              })(KV)) : null)
            };
          return FV = requestAnimationFrame(fV), () => {
            cancelAnimationFrame(FV), lV(null), VV.hide()
          }
        }), [GV, VV]), (0, ZV.jsx)(PV, {
          placer: VV,
          className: "PadFocusRing"
        })
      },
      Vf = (VV, GV) => {
        VV.style.transform = `translate3d(${GV.x}px, ${GV.y}px, 0)`, VV.classList.toggle("Visible", GV.visible), VV.classList.toggle("Pressed", GV.pressed)
      },
      Gf = () => {
        const VV = (0, EV.useRef)(null);
        return (0, EV.useEffect)((() => {
          const GV = xV.subscribe((GV => {
            VV.current && Vf(VV.current, GV)
          }));
          return VV.current && Vf(VV.current, xV.get()), GV
        }), []), (0, ZV.jsx)("div", {
          ref: VV,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, ZV.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Ff = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      kf = "PadOverThirdParty",
      lf = new Set(Ff.map((VV => VV.id))),
      ff = () => {
        const VV = Ff.map((VV => {
            let {
              id: GV,
              find: FV,
              startSelectors: kV
            } = VV;
            return (0, yk.k)({
              id: GV,
              kind: "popup",
              getRoot: () => {
                const VV = FV(),
                  GV = VV ? ((VV, GV) => {
                    var FV;
                    for (const kV of GV) {
                      const GV = VV.querySelector(kV);
                      if (GV) return GV
                    }
                    return null !== (FV = [...VV.querySelectorAll("button")].find((VV => !VV.matches(".fc-cta-consent")))) && void 0 !== FV ? FV : null
                  })(VV, kV) : null;
                if (VV && GV && !GV.hasAttribute("data-pad-default-focus")) {
                  for (const GV of VV.querySelectorAll("[data-pad-default-focus]")) GV.removeAttribute("data-pad-default-focus");
                  for (const GV of VV.querySelectorAll("[data-pad-hint-bar-avoid]")) GV.removeAttribute("data-pad-hint-bar-avoid");
                  GV.setAttribute("data-pad-default-focus", ""), ((VV, GV) => {
                    let FV = VV;
                    for (let kV = VV.parentElement; kV && GV.contains(kV) && !(kV.getBoundingClientRect().height >= window.innerHeight / 2); kV = kV.parentElement) FV = kV;
                    return FV
                  })(GV, VV).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return VV
              },
              close: null,
              memoryKey: null
            })
          })),
          GV = document.documentElement,
          FV = fV.f.onFrame((() => {
            const VV = (0, LV.j)() ? (0, yk.h)() : null,
              FV = !!VV && (kV = VV.layer, lf.has(kV.id));
            var kV;
            GV.classList.contains(kf) !== FV && GV.classList.toggle(kf, FV)
          }));
        return () => {
          for (const GV of VV) GV();
          FV(), GV.classList.remove(kf)
        }
      },
      Kf = "PadLargePointer",
      yf = () => {
        (0, EV.useEffect)((() => {
          const VV = (0, gV.m)(document.body),
            GV = bk.install(),
            FV = hl.install(),
            kV = ff();
          return () => {
            VV(), GV(), FV(), kV()
          }
        }), []);
        const {
          largePointer: VV
        } = (0, MV.r)(), GV = (0, Jl.x)() && VV;
        return (0, EV.useEffect)((() => {
          if (GV) return document.documentElement.classList.add(Kf), () => {
            document.documentElement.classList.remove(Kf)
          }
        }), [GV]), (0, KV.createPortal)((0, ZV.jsxs)(ZV.Fragment, {
          children: [(0, ZV.jsx)(nl, {}), (0, ZV.jsx)(Ql, {}), (0, ZV.jsx)(Gf, {})]
        }), document.body)
      };
    var If = FV(12894),
      df = FV(12922),
      Xf = FV(12907);
    FV(12955);
    const Mf = (VV, GV) => {
        const [FV, kV] = (0, EV.useState)(!1), [iV, lV] = (0, EV.useState)(null), fV = (0, EV.useRef)(null), KV = (0, EV.useCallback)((VV => {
          fV.current = VV, lV(VV)
        }), []), yV = (0, EV.useCallback)((() => {
          kV(!1), KV(null)
        }), [KV]), dV = (0, EV.useCallback)((() => {
          kV(!0)
        }), []), XV = (0, EV.useCallback)(((VV, GV) => {
          KV((0, Xf.D)(VV, GV, fV.current))
        }), [KV]);
        return (0, EV.useLayoutEffect)((() => (GV(FV), (0, El.v)(VV, FV), IV.i.wX(El.p), () => {
          GV(!1), (0, El.v)(VV, !1), IV.i.wX(El.p)
        })), [FV, VV, GV]), (0, ji.d)("appManagerUpdated|activeInputDevice", (VV => {
          "gamepad" !== VV && yV()
        })), (0, ji.d)("appManagerUpdated|gameState", (VV => {
          "inGame" !== VV && yV()
        })), (0, ji.d)("appManagerUpdated|menuStack", (() => {
          (0, yF.n)() && yV()
        })), {
          open: FV,
          picked: iV,
          pickedRef: fV,
          show: dV,
          aim: XV,
          close: yV
        }
      },
      Lf = VV => {
        let {
          className: GV,
          slotCount: FV,
          picked: kV,
          slotLabel: iV,
          renderSlot: lV,
          centre: fV,
          maskedSlot: KV
        } = VV;
        const yV = Array.from({
          length: FV
        }, ((VV, GV) => GV));
        return (0, ZV.jsx)("div", {
          className: rV()("EmoteWheelOverlay PadRadialWheel", GV),
          children: (0, ZV.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * Xf.p + "rem",
              height: 2 * Xf.p + "rem"
            },
            children: [(0, ZV.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${Xf.l} ${Xf.l}`,
              children: [yV.map((VV => (0, ZV.jsx)("path", {
                d: (0, Xf.q)(VV, FV, Xf.g, Xf.i, Xf.j),
                className: rV()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: VV === kV
                }),
                "aria-label": iV(VV),
                "data-replay-mask-text": (null === KV || void 0 === KV ? void 0 : KV(VV)) || void 0
              }, VV))), (0, ZV.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: Xf.g,
                cy: Xf.g,
                r: Xf.j
              }), (0, ZV.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: Xf.g,
                cy: Xf.g,
                r: Xf.i
              }), null !== kV && (0, ZV.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, Xf.q)(kV, FV, Xf.g, Xf.i, Xf.j)
              })]
            }), yV.map((VV => {
              const GV = (0, Xf.v)(VV, FV);
              return (0, ZV.jsx)("div", {
                className: rV()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: VV === kV
                }),
                style: {
                  left: `calc(50% + ${Xf.d*Math.cos(GV)}rem)`,
                  top: `calc(50% + ${Xf.d*Math.sin(GV)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === KV || void 0 === KV ? void 0 : KV(VV)) || void 0,
                children: lV(VV)
              }, VV)
            })), (0, ZV.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: fV
            })]
          })
        })
      },
      jf = Il.f.length,
      Rf = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = Mf("chat", JF.r), FV = (0, ql.r)(), kV = (0, ql.o)(), lV = VV => void 0 !== kV[Il.f[VV]];
        return (0, ji.d)(JF.p, (() => {
          GV.open || (0, If.c)() || (0, df.l)() || "inGame" !== yV.e.get("gameState") || (0, yF.n)() || !(0, CF.d)() || GV.show()
        })), (0, ji.d)(JF.g, (VV => {
          GV.open && GV.aim(VV, jf)
        })), (0, ji.d)(JF.m, (() => {
          var VV;
          if (!GV.open) return;
          const kV = GV.pickedRef.current;
          null !== kV ? Il.j.claim(performance.now()) && (GV.close(), null === (VV = (0, CF.d)()) || void 0 === VV || VV.sendLine(FV[kV])) : GV.close()
        })), (0, ji.d)(JF.k, GV.close), GV.open ? (0, ZV.jsx)(Lf, {
          className: "QuickChatWheel",
          slotCount: jf,
          picked: GV.picked,
          slotLabel: VV => FV[VV],
          renderSlot: VV => FV[VV],
          maskedSlot: lV,
          centre: null === GV.picked ? VV("controller:quickChatPick") : (0, ZV.jsx)("span", {
            "data-replay-mask-text": lV(GV.picked) || void 0,
            children: FV[GV.picked]
          })
        }) : null
      },
      ef = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = Mf("actionButton", df.m), [FV, kV] = (0, EV.useState)([]);
        if ((0, ji.d)(df.i, (VV => {
            GV.open || (0, If.c)() || (0, JF.c)() || "inGame" !== yV.e.get("gameState") || (0, yF.n)() || (kV(VV), GV.show())
          })), (0, ji.d)(df.b, (VV => {
            GV.open && GV.aim(VV, FV.length)
          })), (0, ji.d)(df.f, (() => {
            if (!GV.open) return;
            const VV = GV.pickedRef.current;
            GV.close(), null !== VV && IV.i.wX(df.j, FV[VV])
          })), (0, ji.d)(df.c, GV.close), !GV.open) return null;
        const lV = null !== GV.picked ? FV[GV.picked] : null;
        return (0, ZV.jsx)(Lf, {
          className: "ActionWheel",
          slotCount: FV.length,
          picked: GV.picked,
          slotLabel: GV => {
            const kV = FV[GV];
            return "reload" === kV.kind ? VV("controller:gameplayReload") : "customButton" === kV.kind ? kV.description || kV.icon : "touchButton" === kV.kind && "string" === typeof kV.label ? kV.label : ""
          },
          renderSlot: VV => (0, ZV.jsx)(ti, {
            action: FV[VV]
          }),
          centre: lV ? (0, ZV.jsx)(ti, {
            action: lV
          }) : VV("controller:actionWheelPick")
        })
      };
    var gf = FV(116);
    const Yf = () => ((0, EV.useEffect)((() => {
        var VV, GV;
        const FV = (0, gV.m)(document.getElementById("root")),
          kV = (0, LV.f)(),
          iV = (() => {
            const VV = [IV.i.subscribe(Vi.c, (() => {
                ii("blockBreak")
              })), IV.i.subscribe("damagedByOtherPlayer", (0, Qk.l)((() => {
                ii("damage")
              }))), IV.i.subscribe("yourAttackHit", (0, Qk.l)((VV => {
                let {
                  hitSelf: GV
                } = VV;
                GV || ii("hit")
              })))],
              GV = fV.f.onActivePadChanged((VV => {
                VV && ii("connect")
              }));
            return () => {
              for (const GV of VV) IV.i.unsubscribe(GV);
              GV()
            }
          })(),
          lV = (() => {
            const VV = new di({
              getVisitId: Ii.getVisitSessionId,
              peekVisitId: Ii.peekVisitSessionId,
              readReportedVisitId: () => {
                const VV = yi.m.getItem(Xi);
                return "string" === typeof VV ? VV : null
              },
              writeReportedVisitId: VV => {
                yi.m.setItem(Xi, VV)
              },
              isPadActive: LV.j,
              getPadFamily: () => {
                var VV, GV;
                return null !== (VV = null === (GV = fV.f.getActivePad()) || void 0 === GV ? void 0 : GV.family) && void 0 !== VV ? VV : null
              },
              canReport: fi.isBloxdGa4Ready,
              getInputType: Ki.b,
              report: fi.logControllerUsedToGtag
            });
            let GV = 0,
              FV = null;
            const kV = iV => {
                null === FV && ("notReady" !== VV.check(iV) || null !== FV || GV >= 20 || (GV++, FV = setTimeout((() => {
                  FV = null, kV(!1)
                }), 3e3)))
              },
              iV = IV.i.subscribe("appManagerUpdated|activeInputDevice", (() => {
                kV(!0)
              })),
              lV = (0, Ii.onVisitStarted)((() => {
                GV = 0, kV(!0)
              }));
            return () => {
              IV.i.unsubscribe(iV), lV(), null !== FV && clearTimeout(FV)
            }
          })(),
          KV = fV.f.onFrame(((VV, GV, FV) => {
            const kV = (0, LV.q)(VV, FV);
            XV.d.dispatch(VV, GV, kV)
          }));
        let dV = null !== (VV = null === (GV = fV.f.getActivePad()) || void 0 === GV ? void 0 : GV.family) && void 0 !== VV ? VV : null;
        const jV = fV.f.onActivePadChanged((VV => {
            var GV, FV;
            (XV.d.reset(), (0, LV.u)(), IV.i.wX(fV.d, VV), (null !== (GV = null === VV || void 0 === VV ? void 0 : VV.family) && void 0 !== GV ? GV : null) !== dV) && (dV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.family) && void 0 !== FV ? FV : null, IV.i.wX(MV.d, (0, MV.i)()));
            !VV && (0, LV.j)() && (0, LV.v)(yV.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          RV = () => {
            "visible" !== document.visibilityState && XV.d.clear()
          },
          eV = () => {
            XV.d.clear()
          };
        document.addEventListener("visibilitychange", RV), window.addEventListener("blur", eV), fV.f.start(), (0, li.k)();
        const YV = null;
        return () => {
          FV(), kV(), iV(), lV(), KV(), jV(), document.removeEventListener("visibilitychange", RV), window.removeEventListener("blur", eV), fV.f.stop(), null === YV || void 0 === YV || YV()
        }
      }), []), (0, ZV.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, ZV.jsx)(mi, {}), (0, ZV.jsx)(Zi, {}), (0, ZV.jsx)(Wi, {}), (0, ZV.jsx)(Cl, {}), (0, ZV.jsx)(yf, {}), (0, ZV.jsx)(Rf, {}), (0, ZV.jsx)(ef, {})]
      })),
      wf = () => gf.featureFlags.useControllerSupport ? (0, ZV.jsx)(Yf, {}) : null;
    var of = FV(12268), Of = FV(12964);
    const tf = new Set(li.j),
      qf = VV => `${Of.k}${(0,MV.l)()}/${VV}`,
      Af = VV => {
        if (!(0, Of.g)(VV)) return null;
        const [GV, FV] = VV.slice(Of.k.length).split("/");
        return (0, of.g)(GV) && tf.has(FV) ? (0, li.f)(GV, FV) : null
      };
    var Tf = FV(12973);
    const pf = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, LV.x)(), {
          gameState: FV,
          isUiHidden: kV
        } = (0, yV.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: lV,
          sneakMode: fV
        } = (0, MV.r)(), [KV, IV] = (0, EV.useState)(Tf.b);
        return (0, ji.d)(Bi.s, IV), GV && !kV && "inGame" === FV && KV ? (0, ZV.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!lV && (0, ZV.jsx)(oi, {
            glyph: (0, dV.i)("toggle" === fV ? "sneak" : "sneakToggle")
          }), (0, ZV.jsx)("span", {
            children: VV("controller:gameplaySneaking")
          })]
        }) : null
      },
      af = 12,
      Bf = VV => {
        let {
          trigger: GV,
          className: FV,
          children: kV
        } = VV;
        const iV = (0, EV.useRef)(null);
        return (0, EV.useEffect)((() => {
          let VV = 0;
          const FV = pV(GV, "y"),
            kV = () => {
              VV = requestAnimationFrame(kV);
              const lV = iV.current;
              if (!lV || null === GV || void 0 === GV || !GV.isConnected) return;
              const {
                left: fV,
                top: KV
              } = function(VV, GV, FV) {
                let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const lV = VV.left + VV.width / 2,
                  fV = Math.max(af, FV.width - af - GV.width),
                  KV = Math.min(Math.max(lV - GV.width / 2, af), fV),
                  yV = FV.height - kV;
                let IV = 0,
                  dV = yV;
                if (iV) {
                  const VV = Math.max(0, iV.top),
                    kV = Math.min(yV, iV.bottom);
                  kV - VV >= Math.max(FV.height / 2, GV.height + 24) && (IV = VV, dV = kV)
                }
                const XV = VV.top + VV.height / 2 < (IV + dV) / 2 ? dV - af - GV.height : IV + af;
                return {
                  left: KV,
                  top: Math.max(af, XV)
                }
              }(GV.getBoundingClientRect(), {
                width: lV.offsetWidth,
                height: lV.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Wl)) || 0, null !== FV && void 0 !== FV && FV.isConnected ? FV.getBoundingClientRect() : null);
              lV.style.transform = `translate3d(${Math.round(fV)}px, ${Math.round(KV)}px, 0)`, lV.style.visibility = "visible"
            };
          return kV(), () => {
            cancelAnimationFrame(VV)
          }
        }), [GV]), (0, ZV.jsx)("div", {
          ref: iV,
          className: FV,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: kV
        })
      };
    var mf = FV(1897),
      Df = FV(12982),
      Cf = FV(1979),
      Uf = FV(4341),
      Jf = FV(12985),
      Ef = FV(12993);
    const uf = {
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
      rf = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, LV.x)(), FV = (0, Df.d)(), kV = (0, Ei.l)("_tasks"), lV = (0, Ei.l)("_availableLeaderboards");
        if (!GV) return null;
        const fV = (VV => {
          let {
            hasShop: GV,
            hasTasksOrLeaderboards: FV,
            canInvite: kV
          } = VV;
          const iV = [];
          return GV && iV.push("shop"), FV && iV.push("tasks"), kV && iV.push("invite"), iV.push("leave"), iV
        })({
          hasShop: FV,
          hasTasksOrLeaderboards: !(!kV && !lV),
          canInvite: (0, Uf.d)()
        });
        return (0, ZV.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: fV.map((GV => {
            const {
              icon: FV,
              labelKey: kV
            } = uf[GV], iV = "leave" === GV ? Cf.N : Cf.d;
            return (0, ZV.jsx)(iV, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (VV => {
                  switch (VV) {
                    case "shop":
                      return IV.i.wX(Ef.k), void IF.f.openPage(KF.j.SHOP);
                    case "tasks":
                      return void IF.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Uf.j)();
                    case "leave":
                      (0, Jf.c)()
                  }
                })(GV)
              },
              children: (0, ZV.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, ZV.jsx)(mf.e, {
                  name: FV
                }), (0, ZV.jsx)("span", {
                  children: VV(kV)
                })]
              })
            }, GV)
          }))
        })
      };
    var Zf = FV(2619);
    const Wf = jV.A,
      vf = ["forward", "backward", "left", "right", "sprint"],
      Sf = VV => VV.ctrlKey || VV.altKey || "Alt" === VV.key || "ArrowUp" === VV.key || "ArrowDown" === VV.key || "Tab" === VV.code || "/" === VV.key || "Slash" === VV.code;
    class Pf {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(jV.V).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(VV) {
        this.armed = VV
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || GV ? !VV.repeat && this.swallowedKeys.delete(VV.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(VV.code),
          continues: !1
        } : "Escape" === VV.key || VV.repeat && !this.swallowedKeys.has(VV.code) ? {
          swallow: !1,
          continues: !1
        } : FV ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(VV.code), {
          swallow: !0,
          continues: (0, LV.g)(VV)
        })
      }
      onKeyUp(VV) {
        return this.swallowedKeys.delete(VV.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const iV = (0, jV.q)(VV.values, this.previousHeld),
          lV = null === FV ? -1 : (0, jV.i)(FV),
          fV = lV >= 0 && iV[lV] && !this.previousHeld[lV],
          KV = iV.some(((VV, GV) => VV && !this.previousHeld[GV] && GV !== lV)),
          yV = Math.hypot(VV.leftStick.x, VV.leftStick.y) >= Wf,
          IV = Math.hypot(VV.rightStick.x, VV.rightStick.y) >= Wf,
          dV = yV && !this.leftStickWasPressed || IV && !this.rightStickWasPressed;
        this.previousHeld = iV, this.leftStickWasPressed = yV, this.rightStickWasPressed = IV;
        let XV = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, XV = !0);
        const MV = !GV && fV && !kV,
          LV = !MV && this.armed && !GV && (KV || dV);
        return (MV || LV) && (this.consumeNextFrame = !0, this.consumeAfterContinue = LV, XV = !0), {
          continues: LV,
          back: MV,
          consumeHeld: XV
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Hf = new Set([...Zf.k, ...Zf.F]),
      nf = VV => ((VV, GV, FV) => {
        const kV = Object.keys(GV).filter((kV => !FV.has(kV) && GV[kV].includes(VV)));
        return kV.length > 0 && kV.every((VV => vf.includes(VV)))
      })(VV, Zf.y, Hf),
      xf = (VV, GV, FV) => {
        const kV = new Pf,
          iV = VV => {
            if (!VV.isTrusted) return;
            const {
              swallow: FV,
              continues: iV
            } = kV.onKeyDown(VV, !(0, LV.D)(VV) || (0, hk.k)() || (0, yF.n)(), nf(VV.code));
            FV && (VV.stopImmediatePropagation(), Sf(VV) && VV.preventDefault()), iV && ((0, LV.v)("keyboardMouse"), GV())
          },
          lV = VV => {
            VV.isTrusted && kV.onKeyUp(VV) && (VV.stopImmediatePropagation(), Sf(VV) && VV.preventDefault())
          },
          KV = () => {
            kV.forgetKeys()
          };
        window.addEventListener("keydown", iV, !0), window.addEventListener("keyup", lV, !0), window.addEventListener("blur", KV);
        const yV = fV.f.onFrame((VV => {
            const iV = XV.d.getActiveConsumerName(),
              lV = FV(),
              fV = lV ? (0, dV.i)("menuBack") : null,
              KV = null !== iV && "gameplay" !== iV,
              {
                continues: yV,
                back: IV,
                consumeHeld: jV
              } = kV.onPadFrame(VV, KV, fV, (0, LV.m)(VV));
            if (jV) {
              const VV = (0, MV.i)().swapSticks ? "right" : "left";
              XV.d.consumeAllHeld(kV.consumeLeavesMoveStick() ? VV : null)
            }
            IV ? null === lV || void 0 === lV || lV() : yV && GV()
          })),
          IV = (0, hk.o)(`pressToContinue:${VV}`, (() => kV.blocksGameplay()));
        return {
          setArmed: VV => {
            kV.setArmed(VV)
          },
          dispose: () => {
            window.removeEventListener("keydown", iV, !0), window.removeEventListener("keyup", lV, !0), window.removeEventListener("blur", KV), yV(), IV()
          }
        }
      };
    var sf = FV(10440),
      Nf = FV(6439),
      zf = FV(5288),
      bf = FV(12272);
    const hf = VV => {
        let {
          text: GV
        } = VV;
        return (0, ZV.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: GV
        })
      },
      Qf = VV => {
        let {
          label: GV,
          hint: FV,
          options: kV,
          value: lV,
          onChange: fV
        } = VV;
        const {
          t: KV
        } = (0, iV.D)();
        return (0, ZV.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ZV.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, ZV.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, ZV.jsx)("div", {
                className: "SliderText",
                children: GV
              }), FV && (0, ZV.jsx)("div", {
                className: "ControllerSettingsHint",
                children: FV
              })]
            }), (0, ZV.jsx)(zf.b, {
              options: kV.map((VV => ({
                label: "label" in VV ? VV.label : KV(VV.labelKey),
                value: VV.value
              }))),
              value: lV,
              onChange: VV => {
                fV(VV.value)
              }
            })]
          })
        })
      },
      VK = VV => {
        let {
          settingKey: GV,
          label: FV,
          range: kV,
          format: iV
        } = VV;
        const lV = (0, MV.r)();
        return (0, ZV.jsx)(sf.g, {
          name: FV,
          min: kV.min,
          max: kV.max,
          step: kV.step,
          padStep: kV.step,
          initValue: lV[GV],
          format: iV,
          onChange: VV => {
            (0, MV.o)({
              [GV]: (0, bf.x)(VV, kV)
            })
          }
        })
      };
    var GK = FV(12999),
      FK = FV(13002);
    const kK = VV => VV instanceof DOMException && ("SecurityError" === VV.name || "NotAllowedError" === VV.name),
      iK = VV => {
        const [GV] = [...VV.controllers].sort(((VV, GV) => FK.l[VV] - FK.l[GV]));
        return FK.j[GV]
      },
      lK = VV => {
        (0, GK.d)().allowPhoneMotion().catch((GV => {
          VV && kK(GV) ? VV() : console.warn("Could not enable the motion sensor", GV)
        }))
      },
      fK = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      KK = VV => {
        let {
          status: GV
        } = VV;
        const {
          t: FV
        } = (0, iV.D)(), [kV, lV] = (0, EV.useState)(null), fV = `${GV.controllers.join(",")}|${GV.phoneMotion}`;
        (0, EV.useEffect)((() => {
          lV(null)
        }), [fV]);
        const KV = () => {
          (0, GK.d)().connectController().then((VV => {
            lV(VV > 0 ? "openFailed" : null)
          })).catch((VV => {
            kK(VV) ? lV("needsClick") : console.warn("Could not connect motion controller", VV)
          }))
        };
        if (GV.hidSupported) {
          let VV = FV("controller:settingsGyroConnectHint");
          return "needsClick" === kV ? VV = FV("controller:settingsGyroConnectNeedsClick") : "openFailed" === kV ? VV = FV("controller:settingsGyroOpenFailed") : GV.controllers.length > 0 && (VV = FV("controller:settingsGyroConnected", {
            name: iK(GV)
          })), (0, ZV.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, ZV.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, ZV.jsx)("div", {
                className: "ControllerSettingsHint",
                children: VV
              }), (0, ZV.jsx)(Cf.d, {
                onClick: KV,
                children: FV("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === GV.phoneMotion) return (0, ZV.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ZV.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === kV && (0, ZV.jsx)("div", {
              className: "ControllerSettingsHint",
              children: FV("controller:settingsGyroAllowNeedsTap")
            }), (0, ZV.jsx)(Cf.d, {
              onClick: () => {
                lK((() => {
                  lV("needsTap")
                }))
              },
              children: FV("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const yV = fK[GV.phoneMotion];
        return yV ? (0, ZV.jsx)("div", {
          className: "ControllerSettingsHint",
          children: FV(yV)
        }) : null
      },
      yK = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, MV.r)(), FV = (0, GK.g)(), kV = (0, LV.z)(), lV = !FV.hidSupported && FV.phoneSupported && !FV.padConnected, fV = (FV.hidSupported || FV.phoneSupported) && !lV, KV = (0, dV.i)("pause");
        return (0, ZV.jsxs)(ZV.Fragment, {
          children: [(0, ZV.jsx)(hf, {
            text: VV("controller:settingsGyro")
          }), lV && (0, ZV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsGyroPhoneNeedsController")
          }), !fV && !lV && (0, ZV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV(FV.hidBlocked || FV.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), fV && (0, ZV.jsx)(sf.d, {
            label: VV(FV.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: GV.gyroAiming,
            onClick: VV => {
              var GV, FV;
              (0, MV.o)({
                gyroAiming: VV
              });
              const kV = null === (GV = null === (FV = navigator.userActivation) || void 0 === FV ? void 0 : FV.isActive) || void 0 === GV || GV;
              if (!VV || !kV) return;
              const iV = (0, GK.d)(),
                lV = iV.getStatus();
              lV.hidSupported ? iV.connectControllerIfNoneGranted().catch((VV => {
                console.warn("Motion controller picker unavailable", VV)
              })) : "needsPermission" === lV.phoneMotion && lK()
            },
            circleInfoText: VV(FV.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), fV && FV.hidSupported && (0, ZV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsGyroSteamHint")
          }), fV && GV.gyroAiming && (0, ZV.jsxs)(ZV.Fragment, {
            children: [(0, ZV.jsx)(KK, {
              status: FV
            }), (0, ZV.jsx)(VK, {
              settingKey: "gyroSensitivity",
              label: VV("controller:settingsGyroSensitivity"),
              range: bf.S,
              format: bf.J
            }), (0, ZV.jsx)(Qf, {
              label: VV("controller:settingsGyroActivation"),
              hint: "aiming" === GV.gyroActivation && (0, ZV.jsx)(Nf.d, {
                text: VV("controller:settingsGyroAimingHint", {
                  button: Nf.e
                }),
                glyph: (0, dV.i)("use")
              }),
              options: bf.Q,
              value: GV.gyroActivation,
              onChange: VV => {
                (0, MV.o)({
                  gyroActivation: VV
                })
              }
            }), "button" === GV.gyroActivation && (0, ZV.jsx)(Qf, {
              label: VV("controller:settingsGyroButton"),
              hint: VV("controller:settingsGyroButtonHint"),
              options: bf.r.filter((VV => VV !== KV || VV === GV.gyroButton)).map((VV => ({
                label: wi(kV, VV),
                value: VV
              }))),
              value: GV.gyroButton,
              onChange: VV => {
                (0, MV.o)({
                  gyroButton: VV
                })
              }
            })]
          })]
        })
      };
    var IK = FV(2235);
    const dK = () => {
      const {
        t: VV
      } = (0, iV.D)(), GV = (0, MV.r)(), FV = (0, LV.z)();
      return (0, ZV.jsxs)(ZV.Fragment, {
        children: [(0, ZV.jsx)(hf, {
          text: VV("controller:settingsAccessibility")
        }), (0, ZV.jsx)(sf.d, {
          label: VV("controller:settingsSwapConfirmBack"),
          checked: (0, dV.E)(GV.swapConfirmBack, FV),
          onClick: VV => {
            (0, MV.o)({
              swapConfirmBack: VV === (0, dV.E)(null, FV) ? null : VV
            }), IK.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: VV("controller:settingsSwapConfirmBackInfo")
        }), (0, ZV.jsx)(Qf, {
          label: VV("controller:settingsButtonRepeat"),
          hint: VV("controller:settingsButtonRepeatHint"),
          options: bf.p,
          value: GV.buttonRepeat,
          onChange: VV => {
            (0, MV.o)({
              buttonRepeat: VV
            })
          }
        }), (0, ZV.jsx)(Qf, {
          label: VV("controller:settingsTapHoldTime"),
          hint: VV("controller:settingsTapHoldTimeHint"),
          options: bf.Cb,
          value: GV.tapHoldTime,
          onChange: VV => {
            (0, MV.o)({
              tapHoldTime: VV
            })
          }
        }), (0, ZV.jsx)(Qf, {
          label: VV("controller:settingsEmoteButton"),
          hint: VV("wheel" === GV.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: bf.H,
          value: GV.emoteButton,
          onChange: VV => {
            (0, MV.o)({
              emoteButton: VV
            })
          }
        }), (0, ZV.jsx)(Qf, {
          label: VV("controller:settingsAttackMode"),
          hint: VV("toggle" === GV.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: bf.l,
          value: GV.attackMode,
          onChange: VV => {
            (0, MV.o)({
              attackMode: VV
            })
          }
        }), (0, ZV.jsx)(sf.d, {
          label: VV("controller:settingsLargePointer"),
          checked: GV.largePointer,
          onClick: VV => {
            (0, MV.o)({
              largePointer: VV
            })
          },
          circleInfoText: VV("controller:settingsLargePointerInfo")
        })]
      })
    };
    var XK = FV(13005);
    const MK = new class {
        constructor(VV) {
          this.router = VV, this.current = null
        }
        claim(VV, GV) {
          const FV = this.current;
          FV && (this.current = null, FV.release(), FV.onTakenOver());
          const kV = this.router.register({
              ...VV,
              name: "capture"
            }),
            iV = {
              release: kV,
              onTakenOver: GV
            };
          return this.current = iV, () => {
            this.current === iV && (this.current = null), kV()
          }
        }
      }(XV.d),
      LK = VV => {
        (0, EV.useEffect)((() => {
          if (!VV) return;
          const GV = VV();
          let FV = !1;
          const kV = () => {
              FV || (FV = !0, GV.onEnd())
            },
            iV = MK.claim({
              isActive: () => !FV,
              onFrame: VV => {
                GV.onFrame(VV, kV)
              }
            }, kV),
            lV = void 0 === GV.timeoutMs ? void 0 : window.setTimeout(kV, GV.timeoutMs),
            fV = VV => {
              "Escape" === VV.key && (VV.preventDefault(), VV.stopPropagation(), kV())
            };
          return window.addEventListener("keydown", fV, !0), () => {
            FV = !0, iV(), window.clearTimeout(lV), window.removeEventListener("keydown", fV, !0)
          }
        }), [VV])
      },
      jK = VV => {
        let {
          row: GV,
          capturing: FV,
          onCapture: kV,
          holdFillRef: lV,
          onRebind: fV,
          swapped: KV
        } = VV;
        const {
          t: yV
        } = (0, iV.D)();
        if ("fixed" === GV.kind) return (0, ZV.jsx)(Tl.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, ZV.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ZV.jsx)("div", {
              className: "ControlName",
              children: yV(GV.labelKey)
            }), (0, ZV.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, ZV.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, ZV.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, ZV.jsx)(oi, {
                    glyph: "move" === GV.stick ? (0, dV.s)() : (0, dV.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: IV
        } = GV, XV = (0, dV.i)(IV), MV = (0, dV.k)(IV), LV = XV !== MV && (0, dV.b)(IV, MV);
        return (0, ZV.jsxs)(Tl.e, {
          level: 2,
          surface: "panel",
          className: rV()("ControlRow PadControlRow", {
            Capturing: FV
          }),
          children: [(0, ZV.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ZV.jsx)("div", {
              className: "ControlName",
              children: yV(bf.g[IV])
            }), (0, ZV.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!FV && (0, ZV.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, ZV.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kV(IV)
                  },
                  children: (0, ZV.jsx)(oi, {
                    glyph: XV
                  })
                }), LV && (0, ZV.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: yV("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    fV(IV, MV)
                  },
                  children: (0, ZV.jsx)(mf.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), FV && (0, ZV.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, ZV.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, ZV.jsx)("span", {
                    children: yV("controller:settingsCapturePrompt")
                  }), (0, ZV.jsx)("div", {
                    ref: lV,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, ZV.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kV(null)
                  },
                  children: "\xd7"
                })]
              }), FV && (0, ZV.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, ZV.jsx)(Nf.d, {
                  text: yV((0, dV.b)(IV, (0, dV.i)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Nf.e
                  }),
                  glyph: (0, dV.i)("menuBack")
                })
              })]
            })]
          }), KV.map((VV => (0, ZV.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, ZV.jsx)(Nf.d, {
              text: yV("controller:settingsSwapNotice", {
                action: yV(bf.g[VV]),
                button: Nf.e
              }),
              glyph: (0, dV.i)(VV)
            })
          }, VV))), FV && (0, ZV.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${bf.t}ms`
            }
          })]
        })
      },
      RK = [],
      eK = VV => {
        let {
          layoutSetting: GV
        } = VV;
        const {
          t: FV
        } = (0, iV.D)(), kV = (0, MV.r)();
        (0, LV.z)();
        const lV = (0, EV.useRef)(null),
          [fV, KV] = (0, EV.useState)(null),
          yV = (0, EV.useCallback)(((VV, GV) => {
            const FV = (0, MV.i)().bindings;
            (0, dV.C)(VV, GV);
            const kV = (0, dV.u)(FV, VV);
            KV(kV.length > 0 ? {
              action: VV,
              swapped: kV
            } : null)
          }), []),
          [IV, RV] = ((VV, GV) => {
            const [FV, kV] = (0, EV.useState)(null), iV = (0, EV.useMemo)((() => FV ? () => {
              const iV = (0, dV.i)("menuBack"),
                lV = new bf.b(iV, (0, dV.i)("menuConfirm"), (VV => (0, dV.b)(FV, VV)));
              return {
                onFrame: (kV, fV) => {
                  var KV;
                  const yV = kV.frame.timestampMs,
                    IV = lV.update({
                      ...kV,
                      isDown: VV => (0, jV.K)(kV.frame.values, VV)
                    }, yV);
                  null === (KV = VV.current) || void 0 === KV || KV.style.setProperty("width", 100 * lV.getBindHoldProgress(yV) + "%"), IV && ("bind" === IV.kind ? (XV.d.consumeButton(IV.button), GV(FV, IV.button)) : XV.d.consumeButton(iV), fV())
                },
                onEnd: () => {
                  kV(null)
                },
                timeoutMs: bf.t
              }
            } : null), [FV, VV, GV]);
            return LK(iV), [FV, kV]
          })(lV, yV),
          eV = VV => {
            VV && KV(null), RV(VV)
          };
        (0, EV.useEffect)((() => {
          if (!fV) return;
          const VV = window.setTimeout((() => {
            KV(null)
          }), bf.Ab);
          return () => {
            window.clearTimeout(VV)
          }
        }), [fV]);
        const gV = !kV.swapSticks && 0 === Object.keys(kV.bindings).length;
        return (0, ZV.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, ZV.jsx)("div", {
            className: "SliderText",
            children: FV("controller:settingsRemap")
          }), (0, ZV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: FV("controller:settingsRemapHint")
          }), (0, ZV.jsx)(Cf.N, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: gV,
            onClick: () => {
              eV(null), KV(null), (0, dV.D)()
            },
            children: FV("controller:settingsResetAll")
          }), GV, bf.rb.map(((VV, GV) => (0, ZV.jsx)(XK.d, {
            title: FV(VV.titleKey),
            defaultOpen: 0 === GV,
            children: VV.rows.map((VV => (0, ZV.jsx)(jK, {
              row: VV,
              capturing: "action" === VV.kind && VV.action === IV,
              onCapture: eV,
              holdFillRef: lV,
              onRebind: yV,
              swapped: "action" === VV.kind && (null === fV || void 0 === fV ? void 0 : fV.action) === VV.action ? fV.swapped : RK
            }, "action" === VV.kind ? VV.action : VV.labelKey)))
          }, VV.titleKey)))]
        })
      },
      gK = VV => {
        let {
          deadzone: GV,
          dotRef: FV,
          labelKey: kV
        } = VV;
        const {
          t: lV
        } = (0, iV.D)();
        return (0, ZV.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, ZV.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, ZV.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * GV + "%",
                height: 100 * GV + "%"
              }
            }), (0, ZV.jsx)("div", {
              ref: FV,
              className: "ControllerTesterDot"
            })]
          }), (0, ZV.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: lV(kV)
          })]
        })
      },
      YK = (VV, GV, FV, kV) => {
        var iV;
        VV && (VV.style.left = 50 + 50 * Math.max(-1, Math.min(1, GV.x)) + "%", VV.style.top = 50 + 50 * Math.max(-1, Math.min(1, GV.y)) + "%", null === (iV = VV.parentElement) || void 0 === iV || iV.classList.toggle("Active", kV || Math.hypot(GV.x, GV.y) > FV))
      },
      wK = VV => {
        const GV = {
            deadzone: VV.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          FV = {
            deadzone: VV.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return VV.swapSticks ? {
          left: FV,
          right: GV
        } : {
          left: GV,
          right: FV
        }
      },
      oK = () => {
        const {
          t: VV
        } = (0, iV.D)(), GV = (() => {
          const [VV, GV] = (0, EV.useState)((() => fV.f.getActivePad()));
          return (0, ji.d)(fV.d, (() => {
            GV(fV.f.getActivePad())
          })), VV
        })(), FV = wK((0, MV.r)()), kV = (0, EV.useRef)(null), lV = (0, EV.useRef)(null), KV = (0, EV.useRef)([]), yV = (0, EV.useRef)(null), IV = (0, EV.useRef)(null), [LV, RV] = (VV => {
          const [GV, FV] = (0, EV.useState)(!1), kV = (0, EV.useMemo)((() => GV ? () => {
            const GV = (0, dV.i)("menuBack"),
              kV = new bf.d;
            return {
              onFrame: (FV, iV) => {
                var lV;
                const fV = kV.update({
                  pressed: FV.wasPressed(GV),
                  held: FV.isHeld(GV)
                }, FV.frame.timestampMs);
                null === (lV = VV.current) || void 0 === lV || lV.style.setProperty("width", 100 * fV + "%"), fV >= 1 && (XV.d.consumeButton(GV), iV())
              },
              onEnd: () => {
                FV(!1)
              }
            }
          } : null), [GV, VV]);
          return LK(kV), [GV, FV]
        })(lV);
        (0, EV.useEffect)((() => {
          const VV = VV => {
            for (const FV of jV.X) {
              const GV = (0, jV.i)(FV),
                kV = KV.current[GV];
              if (!kV) continue;
              const iV = VV.values[GV];
              kV.classList.toggle("Pressed", iV >= jV.A), (0, jV.M)(GV) && kV.style.setProperty("--trigger-fill", `${Math.round(100*iV)}%`)
            }
            const GV = wK((0, MV.i)());
            YK(yV.current, VV.leftStick, GV.left.deadzone, VV.values[(0, jV.i)("LS")] >= jV.A), YK(IV.current, VV.rightStick, GV.right.deadzone, VV.values[(0, jV.i)("RS")] >= jV.A)
          };
          return GV || VV((0, jV.x)()), fV.f.onFrame(VV)
        }), [GV]), (0, EV.useEffect)((() => {
          GV || RV(!1)
        }), [GV, RV]), (0, EV.useEffect)((() => {
          var VV;
          LV && (null === (VV = kV.current) || void 0 === VV || VV.scrollIntoView({
            block: "nearest"
          }))
        }), [LV]);
        const eV = bf.nb.find((VV => VV.value === (null === GV || void 0 === GV ? void 0 : GV.family)));
        return (0, ZV.jsxs)("div", {
          ref: kV,
          className: rV()("SettingBox ControllerTester", {
            Testing: LV
          }),
          children: [(0, ZV.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, ZV.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [GV && (0, ZV.jsx)("div", {
                children: VV("controller:settingsTesterFamily", {
                  family: eV ? VV(eV.labelKey) : GV.family
                })
              }), GV && (0, ZV.jsx)("div", {
                className: "ControllerTesterPadId",
                children: GV.id
              }), !GV && (0, ZV.jsx)("div", {
                children: VV("controller:settingsTesterNoPad")
              })]
            }), (GV || LV) && (0, ZV.jsx)(Cf.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                RV(!LV)
              },
              children: VV(LV ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), GV && !LV && (0, ZV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsTesterHint")
          }), LV && (0, ZV.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, ZV.jsx)(Nf.d, {
              text: VV("controller:settingsTesterTesting", {
                button: Nf.e
              }),
              glyph: (0, dV.i)("menuBack")
            }), (0, ZV.jsx)("div", {
              ref: lV,
              className: "ControllerTesterExitFill"
            })]
          }), (0, ZV.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, ZV.jsx)(gK, {
              deadzone: FV.left.deadzone,
              dotRef: yV,
              labelKey: FV.left.labelKey
            }), (0, ZV.jsx)("div", {
              className: "ControllerTesterButtons",
              children: jV.X.map((VV => {
                const FV = (0, jV.i)(VV);
                return (0, ZV.jsx)(Tl.e, {
                  level: 2,
                  ref: VV => {
                    KV.current[FV] = VV
                  },
                  className: (0, jV.M)(FV) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, ZV.jsx)(oi, {
                    glyph: VV,
                    family: null === GV || void 0 === GV ? void 0 : GV.family
                  })
                }, VV)
              }))
            }), (0, ZV.jsx)(gK, {
              deadzone: FV.right.deadzone,
              dotRef: IV,
              labelKey: FV.right.labelKey
            })]
          })]
        })
      },
      OK = (0, EV.memo)((function() {
        const {
          t: VV
        } = (0, iV.D)(), GV = (0, MV.r)(), [FV, kV] = (0, EV.useState)(!1);
        return (0, EV.useEffect)((() => {
          if (!FV) return;
          const VV = window.setTimeout((() => {
            kV(!1)
          }), bf.Ab);
          return () => {
            window.clearTimeout(VV)
          }
        }), [FV]), (0, ZV.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, ZV.jsx)(hf, {
            text: VV("controller:settingsLook")
          }), (0, ZV.jsx)(VK, {
            settingKey: "lookSensitivityX",
            label: VV("controller:settingsLookSensitivityX"),
            range: bf.ub,
            format: bf.M
          }), (0, ZV.jsx)(VK, {
            settingKey: "lookSensitivityY",
            label: VV("controller:settingsLookSensitivityY"),
            range: bf.ub,
            format: bf.M
          }), (0, ZV.jsx)(VK, {
            settingKey: "aimLookSensitivity",
            label: VV("controller:settingsAimLookSensitivity"),
            range: bf.j,
            format: bf.M
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsLookCurve"),
            hint: VV("controller:settingsLookCurveHint"),
            options: bf.gb,
            value: GV.lookCurve,
            onChange: VV => {
              (0, MV.o)({
                lookCurve: VV
              })
            }
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsInvertLookX"),
            checked: GV.invertLookX,
            onClick: VV => {
              (0, MV.o)({
                invertLookX: VV
              })
            }
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsInvertLookY"),
            checked: GV.invertLookY,
            onClick: VV => {
              (0, MV.o)({
                invertLookY: VV
              })
            }
          }), (0, ZV.jsx)(VK, {
            settingKey: "lookDeadzone",
            label: VV("controller:settingsLookDeadzone"),
            range: bf.E,
            format: bf.I
          }), (0, ZV.jsx)(yK, {}), (0, ZV.jsx)(hf, {
            text: VV("controller:settingsMovement")
          }), (0, ZV.jsx)(VK, {
            settingKey: "moveDeadzone",
            label: VV("controller:settingsMoveDeadzone"),
            range: bf.E,
            format: bf.I
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsAutoSprint"),
            checked: GV.autoSprint,
            onClick: VV => {
              (0, MV.o)({
                autoSprint: VV
              })
            },
            circleInfoText: VV("controller:settingsAutoSprintInfo")
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsSneak"),
            options: bf.wb,
            value: GV.sneakMode,
            onChange: VV => {
              (0, MV.o)({
                sneakMode: VV
              })
            }
          }), (0, ZV.jsx)(hf, {
            text: VV("controller:settingsButtons")
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsPromptFamily"),
            options: bf.nb,
            value: GV.promptFamily,
            onChange: VV => {
              (0, MV.o)({
                promptFamily: VV
              })
            }
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsHideButtonHints"),
            checked: GV.hideButtonHints,
            onClick: VV => {
              (0, MV.o)({
                hideButtonHints: VV
              })
            }
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsVibration"),
            checked: GV.vibration,
            onClick: VV => {
              (0, MV.o)({
                vibration: VV
              }), VV && ii("preview")
            }
          }), (0, ZV.jsx)(VK, {
            settingKey: "cursorSpeed",
            label: VV("controller:settingsCursorSpeed"),
            range: bf.A,
            format: bf.M
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsCursorMagnetism"),
            checked: GV.cursorMagnetism,
            onClick: VV => {
              (0, MV.o)({
                cursorMagnetism: VV
              })
            }
          }), (0, ZV.jsx)(sf.d, {
            label: VV("controller:settingsMenuBackToCategories"),
            checked: GV.menuBackToCategories,
            onClick: VV => {
              (0, MV.o)({
                menuBackToCategories: VV
              })
            }
          }), (0, ZV.jsx)(eK, {
            layoutSetting: (0, ZV.jsxs)(ZV.Fragment, {
              children: [dV.e.map((FV => (0, ZV.jsx)(sf.d, {
                label: VV(bf._[FV]),
                checked: (0, dV.B)(FV, GV),
                onClick: VV => {
                  kV(!(0, dV.H)(FV, VV))
                }
              }, FV))), FV && (0, ZV.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: VV("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, ZV.jsx)(dK, {}), (0, ZV.jsx)(hf, {
            text: VV("controller:settingsAlternatives")
          }), (0, ZV.jsx)("div", {
            className: "ControllerSettingsHint",
            children: VV("controller:settingsAlternativesHint")
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsMenuNavigation"),
            hint: VV("controller:settingsMenuNavigationHint"),
            options: bf.kb,
            value: GV.menuNavigation,
            onChange: VV => {
              (0, MV.o)({
                menuNavigation: VV
              })
            }
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsInventoryNavigation"),
            hint: VV("controller:settingsInventoryNavigationHint"),
            options: bf.W,
            value: GV.inventoryNavigation,
            onChange: VV => {
              (0, MV.o)({
                inventoryNavigation: VV
              })
            }
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsQuickChat"),
            hint: VV("controller:settingsQuickChatHint"),
            options: bf.qb,
            value: GV.quickChat,
            onChange: VV => {
              (0, MV.o)({
                quickChat: VV
              })
            }
          }), (0, ZV.jsx)(Qf, {
            label: VV("controller:settingsLeaderboardButton"),
            hint: VV("controller:settingsLeaderboardButtonHint"),
            options: bf.cb,
            value: GV.leaderboardButton,
            onChange: VV => {
              (0, MV.o)({
                leaderboardButton: VV
              })
            }
          }), (0, ZV.jsx)(hf, {
            text: VV("controller:settingsTester")
          }), (0, ZV.jsx)(oK, {})]
        })
      }));
    (0, iV.e)(kV);
    for (const cK of (0, lV.o)()) cK.connected ? fV.f.handleConnectionEvent(cK) : fV.f.handleDisconnectionEvent(cK);
    const tK = () => null !== fV.f.getActivePad(),
      qK = () => iF.getState(),
      AK = () => iF.isSteppingSlots(),
      TK = (VV, GV) => {
        const FV = bk.getFocused();
        bk.isActive() && FV && VV.contains(FV) && bk.setFocus(GV, {
          scroll: !1
        })
      }
  },
  12229: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      f: () => IV
    });
    var kV = FV(1940),
      iV = FV(1935);
    const lV = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      fV = "28de",
      KV = new Set(["1205"]),
      yV = (VV, GV) => {
        const FV = (0, kV.b)(VV);
        if ((null === FV || void 0 === FV ? void 0 : FV.vendor) === fV) return KV.has(FV.product) ? "steamdeck" : "xbox";
        if (FV && lV[FV.vendor]) return lV[FV.vendor];
        if ((0, iV.e)(VV)) return "nintendo";
        const yV = `${VV} ${null!==GV&&void 0!==GV?GV:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(yV) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(yV) ? "nintendo" : /steam deck/.test(yV) ? "steamdeck" : "xbox"
      },
      IV = VV => {
        var GV;
        return (null === (GV = (0, kV.b)(VV)) || void 0 === GV ? void 0 : GV.vendor) === fV
      }
  },
  12288: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV,
      g: () => KV
    });
    var kV = FV(12225);
    const iV = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      lV = new Set(["capture", "gameplay"]),
      fV = ["Up", "Down", "Left", "Right"],
      KV = VV => fV.includes(VV),
      yV = .25;
    const IV = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(kV.V).fill(!1), this.previousHeld = new Array(kV.V).fill(!1), this.consumedButtons = new Array(kV.V).fill(!1), this.suppressedReleases = new Array(kV.V).fill(!1), this.wakeOwned = new Array(kV.V).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, kV.x)()
      }
      register(VV) {
        return this.consumers.has(VV.name) && console.warn(`Controller consumer "${VV.name}" registered twice; the newer one replaces it.`), this.consumers.set(VV.name, VV), () => {
          var GV;
          this.consumers.get(VV.name) === VV && (this.activeName === VV.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (GV = this.peek) || void 0 === GV ? void 0 : GV.over) === VV.name && (this.peek = null), this.consumers.delete(VV.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(VV) {
        return this.held[(0, kV.i)(VV)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(kV.V).fill(!1), this.previousHeld = new Array(kV.V).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, kV.x)()
      }
      dispatch(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = VV, this.previousHeld = this.held, this.held = (0, kV.q)(VV.values, this.previousHeld);
        for (let lV = 0; lV < kV.V; lV++) this.suppressedReleases[lV] = !this.held[lV] && this.consumedButtons[lV], this.held[lV] || (this.consumedButtons[lV] = !1), this.wakeOwned[lV] && (this.held[lV] ? (this.consumedButtons[lV] = !0, this.wakeOwned[lV] = !1) : VV.values[lV] < kV.U && (this.wakeOwned[lV] = !1));
        Math.hypot(VV.leftStick.x, VV.leftStick.y) < yV && (this.leftStickConsumed = !1), Math.hypot(VV.rightStick.x, VV.rightStick.y) < yV && (this.rightStickConsumed = !1);
        const iV = this.pickActive();
        if ((null === iV || void 0 === iV ? void 0 : iV.name) !== this.activeName) {
          var fV, KV, IV, dV, XV, MV;
          const VV = this.activeName,
            GV = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            FV = null !== (fV = null === iV || void 0 === iV || null === (KV = iV.peek) || void 0 === KV ? void 0 : KV.call(iV)) && void 0 !== fV ? fV : null,
            lV = null === VV && !!FV && !(null === (IV = this.consumers.get(FV.over)) || void 0 === IV || !IV.onPeekFrame),
            yV = FV && (FV.over === VV || lV) ? FV : null,
            LV = null !== this.peek && this.peek.over === (null === iV || void 0 === iV ? void 0 : iV.name) ? this.peek : null;
          this.deactivateCurrent(null !== yV, null !== LV), this.activeName = null !== (dV = null === iV || void 0 === iV ? void 0 : iV.name) && void 0 !== dV ? dV : null, null === VV || this.handOffPending || this.consumeAllHeld();
          const jV = null === (XV = null !== yV && void 0 !== yV ? yV : LV) || void 0 === XV ? void 0 : XV.stick;
          "left" === jV && GV.left ? this.leftStickConsumed = !1 : "right" === jV && GV.right && (this.rightStickConsumed = !1), this.peek = yV, iV || null === VV ? iV && (null === (MV = this.idleResume) || void 0 === MV ? void 0 : MV.name) === iV.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: VV,
            left: GV.left && this.leftStickConsumed,
            right: GV.right && this.rightStickConsumed
          }, iV && (this.idleResume = null);
          for (let iV = 0; iV < kV.V; iV++) this.previousHeld[iV] && !this.held[iV] && (this.suppressedReleases[iV] = !0)
        }
        var LV, jV;
        (this.handOffPending = !1, iV) && (FV && !lV.has(iV.name) && this.consumeWakePress(iV), iV.onFrame(this.buildInput(VV, GV, FV)), this.peek && (null === (LV = this.consumers.get(this.peek.over)) || void 0 === LV || null === (jV = LV.onPeekFrame) || void 0 === jV || jV.call(LV, this.buildInput(VV, GV, !1, this.peek.stick))))
      }
      consumeWakePress(VV) {
        for (let iV = 0; iV < kV.V; iV++) {
          var GV, FV;
          const lV = kV.X[iV];
          (null !== (GV = null === (FV = VV.wakePressActs) || void 0 === FV ? void 0 : FV.call(VV, lV)) && void 0 !== GV ? GV : fV.includes(lV)) || (this.held[iV] ? this.consumedButtons[iV] = !0 : this.lastFrame.values[iV] >= kV.Q && (this.wakeOwned[iV] = !0))
        }
      }
      pickActive() {
        for (const VV of iV) {
          const GV = this.consumers.get(VV);
          if (GV && GV.isActive()) return GV
        }
        return null
      }
      deactivateCurrent() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var FV, kV, iV, lV;
        this.activeName && (null === (FV = this.consumers.get(this.activeName)) || void 0 === FV || null === (kV = FV.onDeactivate) || void 0 === kV || kV.call(FV, VV));
        this.peek && !GV && (null === (iV = this.consumers.get(this.peek.over)) || void 0 === iV || null === (lV = iV.onDeactivate) || void 0 === lV || lV.call(iV, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let iV = 0; iV < kV.V; iV++) this.held[iV] && (this.consumedButtons[iV] = !0);
        const {
          leftStick: GV,
          rightStick: FV
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== VV && (this.leftStickConsumed || Math.hypot(GV.x, GV.y) >= yV), this.rightStickConsumed = "right" !== VV && (this.rightStickConsumed || Math.hypot(FV.x, FV.y) >= yV)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(VV) {
        const GV = (0, kV.i)(VV);
        this.held[GV] && (this.consumedButtons[GV] = !0)
      }
      buildInput(VV, GV, FV, iV) {
        const lV = this.held,
          fV = this.previousHeld,
          KV = iV ? new Array(kV.V).fill(!0) : [...this.consumedButtons],
          yV = iV ? KV : [...this.suppressedReleases],
          IV = !this.leftStickConsumed && (!iV || "left" === iV),
          dV = !this.rightStickConsumed && (!iV || "right" === iV);
        return {
          frame: VV,
          dtMs: GV,
          isHeld: VV => {
            const GV = (0, kV.i)(VV);
            return lV[GV] && !KV[GV]
          },
          wasPressed: VV => {
            const GV = (0, kV.i)(VV);
            return lV[GV] && !fV[GV] && !KV[GV]
          },
          wasReleased: VV => {
            const GV = (0, kV.i)(VV);
            return !lV[GV] && fV[GV] && !yV[GV]
          },
          value: GV => {
            const FV = (0, kV.i)(GV);
            return KV[FV] ? 0 : VV.values[FV]
          },
          leftStick: IV ? VV.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: dV ? VV.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: FV
        }
      }
    }
  },
  12265: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV.e,
      g: () => MV.g,
      i: () => pV,
      l: () => aV,
      o: () => BV,
      r: () => mV
    });
    var kV = FV(76),
      iV = FV(1103),
      lV = FV(27),
      fV = FV(1966),
      KV = FV(36),
      yV = FV(12268),
      IV = FV(12225),
      dV = FV(12258),
      XV = FV(12218),
      MV = FV(2642),
      LV = FV(12272);
    const jV = {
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
      RV = "controllerSettings",
      eV = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      gV = ["auto", ...yV.c],
      YV = VV => GV => "number" === typeof GV && Number.isFinite(GV) ? (0, LV.x)(GV, VV) : void 0,
      wV = VV => "boolean" === typeof VV ? VV : void 0,
      oV = VV => GV => (0, iV.h)(VV, GV) ? GV : void 0,
      OV = {
        lookSensitivityX: YV(LV.ub),
        lookSensitivityY: YV(LV.ub),
        aimLookSensitivity: YV(LV.j),
        invertLookX: wV,
        invertLookY: wV,
        lookCurve: oV(IV.O),
        lookDeadzone: YV(LV.E),
        moveDeadzone: YV(LV.E),
        swapSticks: wV,
        autoSprint: wV,
        sneakMode: oV(["toggle", "hold"]),
        tapHoldTime: oV(["short", "medium", "long"]),
        attackMode: oV(["hold", "toggle"]),
        promptFamily: oV(gV),
        hideButtonHints: wV,
        vibration: wV,
        cursorSpeed: YV(LV.A),
        cursorMagnetism: wV,
        buttonRepeat: oV(IV.m),
        largePointer: wV,
        menuBackToCategories: wV,
        swapConfirmBack: wV,
        menuNavigation: oV(["hybrid", "focus", "cursor"]),
        inventoryNavigation: oV(["hybrid", "slot", "cursor"]),
        quickChat: oV(["wheel", "off"]),
        leaderboardButton: oV(["shop", "leaderboard"]),
        gyroAiming: wV,
        gyroSensitivity: YV(LV.S),
        gyroActivation: oV(["always", "aiming", "button"]),
        gyroButton: oV(IV.X),
        emoteButton: oV(["tapHold", "wheel"])
      },
      tV = [{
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
      qV = VV => {
        const GV = {};
        if ("object" !== typeof VV || null === VV) return GV;
        for (const [FV, kV] of Object.entries(VV)) Object.prototype.hasOwnProperty.call(dV.h, FV) && (0, iV.h)(IV.X, kV) && (GV[FV] = kV);
        return GV
      },
      AV = VV => {
        const GV = {};
        for (const FV of Object.keys(jV))("bindings" === FV ? Object.keys(VV.bindings).length > 0 : VV[FV] !== jV[FV]) && (GV[FV] = VV[FV]);
        0 !== Object.keys(GV).length ? KV.j.setItem(RV, GV) : KV.j.removeItem(RV)
      };
    let TV = (() => {
        const VV = KV.j.getItem(RV),
          GV = (VV => {
            const GV = "object" === typeof VV && null !== VV ? VV : {},
              FV = {
                ...jV,
                bindings: qV(GV.bindings)
              };
            for (const iV of Object.keys(OV)) {
              const VV = OV[iV](GV[iV]);
              void 0 !== VV && (FV[iV] = VV)
            }
            const kV = Object.keys(GV).filter((VV => !!Object.prototype.hasOwnProperty.call(jV, VV) && ("bindings" === VV ? "object" !== typeof GV.bindings || null === GV.bindings || Object.keys(GV.bindings).length !== Object.keys(FV.bindings).length : FV[VV] !== GV[VV])));
            return kV.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${kV.join(", ")}`), FV
          })(VV);
        return null !== VV && void 0 !== VV && AV(GV), GV
      })(),
      cV = {
        ...TV,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const VV = {},
            GV = new URLSearchParams(window.location.search);
          for (const {
              param: FV,
              key: kV
            }
            of tV) {
            const iV = OV[kV](GV.get(FV));
            void 0 !== iV && (VV[kV] = iV)
          }
          return VV
        })()
      };
    const pV = () => cV,
      aV = () => {
        var VV, GV;
        const FV = pV().promptFamily;
        return "auto" !== FV ? FV : null !== (VV = null === (GV = XV.f.getActivePad()) || void 0 === GV ? void 0 : GV.family) && void 0 !== VV ? VV : "xbox"
      },
      BV = VV => {
        const GV = cV;
        TV = {
          ...TV,
          ...VV
        }, AV(TV), cV = {
          ...cV,
          ...VV
        }, (VV => {
          lV.i.wX(MV.g, cV), eV.some((GV => VV[GV] !== cV[GV])) && lV.i.wX(MV.e, cV)
        })(GV)
      },
      mV = () => {
        const [VV, GV] = (0, kV.useState)(cV);
        return (0, fV.d)(MV.g, GV), VV
      }
  },
  12752: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV
    });
    const kV = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      iV = VV => kV.has(VV)
  },
  12218: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => XV.d,
      f: () => RV
    });
    var kV = FV(12225),
      iV = FV(12229),
      lV = FV(12232),
      fV = FV(12237),
      KV = FV(1922),
      yV = FV(1945),
      IV = FV(1935),
      dV = FV(12241),
      XV = FV(2642);
    const MV = lV.g.max,
      LV = VV => {
        const GV = new Array(kV.V).fill(0);
        for (let FV = 0; FV < kV.V && FV < VV.buttons.length; FV++) {
          const iV = VV.buttons[FV];
          GV[FV] = iV.pressed && !(0, kV.M)(FV) ? Math.max(iV.value, kV.A) : iV.value
        }
        return GV
      },
      jV = (VV, GV) => {
        var FV, kV;
        return {
          x: null !== (FV = VV.axes[GV]) && void 0 !== FV ? FV : 0,
          y: null !== (kV = VV.axes[GV + 1]) && void 0 !== kV ? kV : 0
        }
      };
    const RV = new class {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fV.d;
        this.readGamepads = VV, this.requireTrustedPads = GV, this.nativeReader = FV, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, KV.i)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = VV => {
          VV.isTrusted && this.trustedIndices.add(VV.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = VV => {
          this.trustedIndices.delete(VV.gamepad.index)
        }, this.PX = VV => {
          if (this.rafId = 0, !this.running) return;
          const GV = 0 === this.lastTimestampMs ? 16 : Math.min(100, VV - this.lastTimestampMs);
          this.lastTimestampMs = VV;
          try {
            this.poll(VV, GV)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.PX))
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
      onFrame(VV) {
        return this.frameListeners.add(VV), () => {
          this.frameListeners.delete(VV)
        }
      }
      onActivePadChanged(VV) {
        return this.connectionListeners.add(VV), () => {
          this.connectionListeners.delete(VV)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(VV) {
        return this.connectedListeners.add(VV), () => {
          this.connectedListeners.delete(VV)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const VV = this.readPads()[this.activeInfo.index],
          GV = VV ? this.readPad(VV) : null;
        return GV && GV.id === this.activeInfo.id ? VV : null
      }
      poll(VV, GV) {
        var FV, iV;
        const fV = this.readPads();
        let KV = null,
          yV = !1;
        const IV = [],
          dV = Math.max(fV.length, this.slots.length);
        for (let wV = 0; wV < dV; wV++) {
          var XV;
          const GV = wV < fV.length ? fV[wV] : null,
            FV = GV ? this.readPad(GV) : null;
          if (!FV || !FV.connected || !this.isUsable(FV)) {
            this.slots[wV] = null;
            continue
          }
          let iV = this.slots[wV];
          iV && iV.id === FV.id || (iV = {
            id: FV.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new lV.e,
            rightRest: new lV.e
          }, this.slots[wV] = iV);
          const dV = jV(FV, 0),
            RV = jV(FV, 2),
            eV = "standard" === FV.mapping ? 0 : lV.i,
            gV = null === iV.lastPollMs ? 0 : Math.min(Math.max(0, VV - iV.lastPollMs), lV.h);
          iV.lastPollMs = VV, iV.leftInBandMs = Math.hypot(dV.x, dV.y) < MV ? null === iV.leftInBandMs ? 0 : iV.leftInBandMs + gV : null, iV.rightInBandMs = Math.hypot(RV.x, RV.y) < MV ? null === iV.rightInBandMs ? 0 : iV.rightInBandMs + gV : null, !iV.leftSettled && null !== iV.leftInBandMs && iV.leftInBandMs >= eV && (iV.leftSettled = !0), !iV.rightSettled && null !== iV.rightInBandMs && iV.rightInBandMs >= eV && (iV.rightSettled = !0), iV.leftRest.observe(dV, VV), iV.rightRest.observe(RV, VV);
          const YV = LV(FV),
            oV = (0, kV.q)(YV, iV.held),
            OV = iV.held,
            tV = oV.map(((VV, GV) => VV && !OV[GV]));
          iV.held = oV;
          const qV = {
            pad: FV,
            slot: iV,
            values: YV
          };
          wV === (null === (XV = this.activeInfo) || void 0 === XV ? void 0 : XV.index) && FV.id === this.activeInfo.id ? (KV = qV, yV = tV.includes(!0)) : tV.includes(!0) && IV.push({
            polled: qV,
            rose: tV
          })
        }
        const RV = this.slots.some((VV => null !== VV));
        if (RV !== this.anyPadConnected) {
          this.anyPadConnected = RV;
          for (const VV of this.connectedListeners) VV()
        }
        const eV = null !== (FV = null === (iV = KV) || void 0 === iV ? void 0 : iV.slot.held) && void 0 !== FV ? FV : [],
          gV = yV ? void 0 : IV.find((VV => {
            let {
              rose: GV
            } = VV;
            return GV.some(((VV, GV) => VV && !eV[GV]))
          }));
        if (gV ? (KV = gV.polled, this.setActive(gV.polled.pad)) : this.activeInfo && !KV && this.setActive(null), !KV || !this.activeInfo) return;
        const YV = ((VV, GV) => {
          let {
            pad: FV,
            slot: iV,
            values: lV
          } = VV;
          const fV = (0, kV.x)(GV);
          return fV.values = lV, iV.leftSettled && (fV.leftStick = iV.leftRest.apply(jV(FV, 0))), iV.rightSettled && (fV.rightStick = iV.rightRest.apply(jV(FV, 2))), fV
        })(KV, VV);
        for (const kV of this.frameListeners) kV(YV, GV, this.activeInfo)
      }
      readPad(VV) {
        const GV = this.readSnapshot(VV);
        return GV && (0, IV.i)(GV) ? (0, dV.e)(GV) : GV
      }
      readSnapshot(VV) {
        if (this.nativeReader) try {
          return this.nativeReader(VV)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, fV.j)(VV)
      }
      isUsable(VV) {
        if ((0, KV.k)(VV.id)) return !1;
        const GV = !this.requireTrustedPads || this.trustedIndices.has(VV.index);
        return (0, KV.e)(VV, this.androidChromium) ? GV : (this.warnedNonStandardIds.has(VV.id) || (this.warnedNonStandardIds.add(VV.id), console.warn(`Controller "${VV.id}" has no standard button mapping, so it is ignored.`)), GV && (0, yV.c)(VV), !1)
      }
      setActive(VV) {
        this.activeInfo = VV ? {
          index: VV.index,
          id: VV.id,
          family: (0, iV.d)(VV.id, VV.vendorName)
        } : null;
        for (const GV of this.connectionListeners) GV(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (VV) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", VV)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.PX))
      }
    }(fV.f, !0);
    RV.listenForConnections()
  },
  12764: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = {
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
  12863: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      g: () => KV
    });
    var kV = FV(27),
      iV = FV(12854);
    let lV = !1;
    const fV = () => lV,
      KV = VV => {
        VV !== lV && (lV = VV, kV.i.wX(iV.i, lV))
      }
  },
  12856: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      c: () => yV
    });
    var kV = FV(27),
      iV = FV(12854);
    let lV = null,
      fV = 0;
    const KV = () => lV,
      yV = VV => {
        null === VV && null === lV || (lV = null === VV ? null : {
          id: ++fV,
          holdMs: VV
        }, kV.i.wX(iV.m, lV))
      }
  },
  12868: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV,
      f: () => KV
    });
    var kV = FV(27),
      iV = FV(12854);
    let lV = !1;
    const fV = () => lV,
      KV = VV => {
        VV !== lV && (lV = VV, kV.i.wX(iV.o, lV))
      }
  },
  12973: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      d: () => KV
    });
    var kV = FV(27),
      iV = FV(12854);
    let lV = !1;
    const fV = () => lV,
      KV = VV => {
        VV !== lV && (lV = VV, kV.i.wX(iV.s, lV))
      }
  },
  12796: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV
    });
    class kV {
      constructor() {
        this.downAtMs = null
      }
      update(VV, GV, FV, kV) {
        if (VV) return this.downAtMs = FV, null;
        if (null === this.downAtMs) return null;
        const iV = FV - this.downAtMs >= kV;
        return GV ? iV ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, iV ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12306: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => XV,
      f: () => MV,
      j: () => KV,
      k: () => wV,
      o: () => YV
    });
    var kV = FV(36),
      iV = FV(12268),
      lV = FV(12225);
    const fV = (() => {
        try {
          return FV(12309)
        } catch {
          return null
        }
      })(),
      KV = [...lV.X, "LeftStick", "RightStick"],
      yV = new Map,
      IV = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      dV = (new Set(Object.values(IV)), {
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
      XV = (VV, GV) => {
        var FV, kV;
        return null !== (FV = null === (kV = dV[IV[VV]]) || void 0 === kV ? void 0 : kV[GV]) && void 0 !== FV ? FV : 1
      },
      MV = (VV, GV) => {
        const FV = `./${IV[VV]}/${GV}.svg`;
        let kV = yV.get(FV);
        return void 0 === kV && (kV = fV ? fV(FV) : "", yV.set(FV, kV)), kV
      },
      LV = new Set,
      jV = [],
      RV = VV => {
        if (!LV.has(VV)) {
          LV.add(VV);
          for (const GV of KV) {
            const FV = MV(VV, GV);
            if (FV) {
              const VV = new Image;
              VV.crossOrigin = "anonymous", VV.src = FV, jV.push(VV)
            }
          }
        }
      },
      eV = "controllerGlyphFamily";
    let gV = null;
    const YV = VV => {
        VV !== gV && (gV = VV, kV.j.setItem(eV, VV), RV(VV))
      },
      wV = () => {
        const VV = kV.j.getItem(eV);
        (0, iV.g)(VV) && VV !== gV && (gV = VV, RV(VV))
      }
  },
  12999: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => rV,
      g: () => ZV
    });
    var kV = FV(76),
      iV = FV(27),
      lV = FV(1966),
      fV = FV(12250),
      KV = FV(12218),
      yV = FV(12288),
      IV = FV(12265);
    const dV = {
        x: 0,
        y: 0,
        z: 0
      },
      XV = Math.PI / 180,
      MV = VV => Math.hypot(VV.x, VV.y, VV.z),
      LV = (VV, GV) => ({
        x: VV.x * GV,
        y: VV.y * GV,
        z: VV.z * GV
      }),
      jV = (VV, GV) => ({
        x: VV.x + GV.x,
        y: VV.y + GV.y,
        z: VV.z + GV.z
      }),
      RV = (VV, GV) => ({
        x: VV.x - GV.x,
        y: VV.y - GV.y,
        z: VV.z - GV.z
      }),
      eV = VV => {
        const GV = MV(VV);
        return 0 === GV ? dV : LV(VV, 1 / GV)
      },
      gV = VV => ({
        min: {
          ...VV
        },
        max: {
          ...VV
        }
      }),
      YV = (VV, GV) => ({
        min: {
          x: Math.min(VV.min.x, GV.x),
          y: Math.min(VV.min.y, GV.y),
          z: Math.min(VV.min.z, GV.z)
        },
        max: {
          x: Math.max(VV.max.x, GV.x),
          y: Math.max(VV.max.y, GV.y),
          z: Math.max(VV.max.z, GV.z)
        }
      }),
      wV = (VV, GV) => VV.max.x - VV.min.x <= GV && VV.max.y - VV.min.y <= GV && VV.max.z - VV.min.z <= GV;
    class oV {
      constructor() {
        this.bias = dV, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = dV, this.windowSec = 0
      }
      update(VV) {
        const GV = this.gyroRange ? YV(this.gyroRange, VV.gyro) : gV(VV.gyro),
          FV = VV.accel ? this.accelRange ? YV(this.accelRange, VV.accel) : gV(VV.accel) : null;
        if (!wV(GV, 1) || FV && !wV(FV, .01)) return void this.restartWindow(VV);
        if (this.gyroRange = GV, this.accelRange = FV, this.sum = jV(this.sum, LV(VV.gyro, VV.dtSec)), this.windowSec += VV.dtSec, this.windowSec < 1) return;
        const kV = LV(this.sum, 1 / this.windowSec);
        if (MV(kV) > 5) return;
        const iV = RV(kV, this.bias);
        let lV = 0;
        !this.calibrated || this.windowSec >= 3 ? lV = 1 : MV(iV) <= 1 && (lV = Math.min(1, VV.dtSec / 1)), this.bias = jV(this.bias, LV(iV, lV)), this.calibrated = this.calibrated || lV > 0
      }
      correct(VV) {
        return RV(VV, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = dV, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = dV, this.windowSec = 0
      }
      restartWindow(VV) {
        this.gyroRange = gV(VV.gyro), this.accelRange = VV.accel ? gV(VV.accel) : null, this.sum = dV, this.windowSec = 0
      }
    }
    class OV {
      constructor() {
        this.down = null
      }
      update(VV, GV, FV) {
        const kV = eV(LV(GV, -1));
        if (!this.down) return this.down = kV, kV;
        const iV = LV(VV, XV * FV),
          lV = this.down,
          fV = {
            x: lV.x - (iV.y * lV.z - iV.z * lV.y),
            y: lV.y - (iV.z * lV.x - iV.x * lV.z),
            z: lV.z - (iV.x * lV.y - iV.y * lV.x)
          },
          KV = 0 === MV(kV) ? 0 : Math.min(1, FV / .25);
        var yV, IV;
        return this.down = eV((IV = KV, jV(yV = fV, LV(RV(kV, yV), IV)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class tV {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(VV, GV, FV) {
        const kV = Math.hypot(VV, GV),
          iV = Math.max(0, Math.min(1, (kV - 2) / 2)),
          lV = {
            yaw: VV * (1 - iV),
            pitch: GV * (1 - iV),
            dtSec: FV
          };
        for (this.entries.push(lV), this.windowSec += FV; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let fV = 0,
          KV = 0;
        for (const IV of this.entries) fV += IV.yaw * IV.dtSec, KV += IV.pitch * IV.dtSec;
        const yV = this.windowSec > 0 ? {
          yaw: fV / this.windowSec,
          pitch: KV / this.windowSec
        } : {
          yaw: lV.yaw,
          pitch: lV.pitch
        };
        return {
          yaw: VV * iV + yV.yaw,
          pitch: GV * iV + yV.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class qV {
      constructor() {
        this.calibrator = new oV, this.gravity = new OV, this.smoother = new tV
      }
      process(VV, GV, FV) {
        const kV = Math.max(0, Math.min(.05, GV));
        this.calibrator.update({
          ...VV,
          dtSec: kV
        });
        const iV = this.calibrator.correct(VV.gyro);
        let lV = iV.y;
        "player" === FV && VV.accel && (lV = ((VV, GV) => {
          const FV = VV.y * GV.y + VV.z * GV.z;
          return -Math.sign(FV) * Math.min(1.41 * Math.abs(FV), Math.hypot(VV.y, VV.z))
        })(iV, this.gravity.update(iV, VV.accel, kV)));
        const fV = this.smoother.apply(lV, iV.x, kV),
          KV = ((VV, GV) => {
            const FV = Math.hypot(VV, GV);
            if (FV >= 1) return {
              yaw: VV,
              pitch: GV
            };
            const kV = FV / 1;
            return {
              yaw: VV * kV,
              pitch: GV * kV
            }
          })(fV.yaw, fV.pitch);
        return {
          yawDeg: KV.yaw * kV,
          pitchDeg: KV.pitch * kV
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
    const AV = (VV, GV) => {
      var FV, kV, iV;
      const lV = GV * XV,
        fV = null !== (FV = VV.beta) && void 0 !== FV ? FV : 0,
        KV = null !== (kV = VV.gamma) && void 0 !== kV ? kV : 0;
      return {
        x: fV * Math.cos(lV) - KV * Math.sin(lV),
        y: fV * Math.sin(lV) + KV * Math.cos(lV),
        z: null !== (iV = VV.alpha) && void 0 !== iV ? iV : 0
      }
    };
    var TV = FV(13002);
    class cV {
      constructor(VV, GV, FV) {
        this.hid = VV, this.sink = GV, this.onControllersChanged = FV, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = VV => {
          this.openController(VV.device).catch((VV => {
            console.warn("Could not open motion controller", VV)
          }))
        }, this.onDisconnect = VV => {
          this.opening.has(VV.device) && this.disconnectedWhileOpening.add(VV.device);
          const GV = this.controllers.get(VV.device);
          GV && (this.forget(GV), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const VV = await this.hid.getDevices();
        for (const GV of VV) await this.openController(GV).catch((VV => {
          console.warn("Could not open motion controller", VV)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const VV of [...this.controllers.values()]) this.forget(VV);
        this.onControllersChanged()
      }
      async request() {
        const VV = await this.hid.requestDevice({
          filters: TV.i
        });
        let GV = 0;
        for (const FV of VV) await this.openController(FV).catch((VV => {
          console.warn("Could not open motion controller", VV), GV++
        }));
        return GV
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((VV => null !== (0, TV.f)(VV.vendorId, VV.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((VV => VV.kind))
      }
      forget(VV) {
        VV.device.removeEventListener("inputreport", VV.onReport), this.controllers.get(VV.device) === VV && this.controllers.delete(VV.device)
      }
      async openController(VV) {
        const GV = (0, TV.f)(VV.vendorId, VV.productId);
        if (!GV || !this.running || this.controllers.has(VV) || this.opening.has(VV)) return;
        this.opening.add(VV);
        let FV = !1;
        try {
          VV.opened || await VV.open()
        } finally {
          this.opening.delete(VV), FV = this.disconnectedWhileOpening.delete(VV)
        }
        if (FV) return void VV.close().catch((VV => {
          console.debug("Could not close an unplugged motion controller", VV)
        }));
        if (!this.running) return;
        const kV = {
          device: VV,
          kind: GV,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: VV => {
            this.onReport(kV, VV)
          }
        };
        this.controllers.set(VV, kV), VV.addEventListener("inputreport", kV.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(kV)
        } catch (iV) {
          console.warn(`Could not turn on motion for ${GV}`, iV), this.controllers.get(VV) === kV && (this.forget(kV), this.onControllersChanged())
        }
      }
      async enableMotion(VV) {
        let {
          device: GV,
          kind: FV
        } = VV;
        if ((0, TV.h)(FV))
          for (const kV of TV.s[FV]) await GV.receiveFeatureReport(kV).catch((VV => {
            console.debug(`Motion controller feature report ${kV} unavailable`, VV)
          }));
        else
          for (let kV = 0; kV < 2; kV++)
            for (const {
                subcommand: VV,
                args: FV
              }
              of TV.u) await GV.sendReport(TV.v, (0, TV.b)(this.switchPacketCounter++, VV, FV)), await new Promise((VV => {
              setTimeout(VV, 60)
            }))
      }
      onReport(VV, GV) {
        const FV = (0, TV.m)(VV.kind, GV.reportId, GV.data, VV.device.productId);
        if (!FV) return;
        const kV = null === VV.lastEventMs ? 0 : (GV.timeStamp - VV.lastEventMs) / 1e3;
        VV.lastEventMs = GV.timeStamp;
        let iV = FV.dtSec;
        if (null !== iV && kV > 0 && (iV = Math.max(.001, Math.min(.017, kV / FV.readings.length))), null === iV && null !== FV.sensorClock && (0, TV.h)(VV.kind)) {
          const GV = (0, TV.o)(VV.kind, VV.lastClock, FV.sensorClock);
          VV.lastClock = FV.sensorClock, iV = 0 === GV ? null : GV
        }
        if (VV.lastReadingMs = GV.timeStamp, this.isPreferred(VV, GV.timeStamp))
          for (const fV of FV.readings) {
            var lV;
            this.sink(fV, null !== (lV = iV) && void 0 !== lV ? lV : kV, `hid${VV.openedOrder}`)
          }
      }
      isPreferred(VV, GV) {
        const FV = VV => 1e6 * TV.l[VV.kind] + VV.openedOrder;
        for (const kV of this.controllers.values())
          if (kV !== VV && GV - kV.lastReadingMs < 500 && FV(kV) < FV(VV)) return !1;
        return !0
      }
    }
    var pV = FV(116);
    const aV = () => DeviceMotionEvent,
      BV = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, pV.isMobile)(),
      mV = () => {
        var VV;
        const GV = null === (VV = window.screen.orientation) || void 0 === VV ? void 0 : VV.angle;
        return "number" === typeof GV ? GV : "number" === typeof window.orientation ? window.orientation : 0
      };
    class DV {
      constructor(VV, GV) {
        this.sink = VV, this.onStateChanged = GV, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((VV => {
            console.warn("Could not enable the motion sensor", VV)
          }))
        }, this.onMotion = VV => {
          const GV = VV.rotationRate;
          if (!GV || null === GV.alpha && null === GV.beta && null === GV.gamma) return;
          const FV = null === this.lastEventMs ? 0 : (VV.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = VV.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: AV(GV, mV()),
            accel: null
          }, FV, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof aV().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const VV = aV().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof VV) return void this.listen();
        let GV;
        this.disarmGestureRequest();
        try {
          GV = await VV.call(DeviceMotionEvent)
        } catch (FV) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), FV
        }
        this.wanted && ("granted" === GV ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(VV) {
        this.state !== VV && (this.state = VV, this.onStateChanged())
      }
    }
    const CV = "controllerGyroStatusChanged",
      UV = {
        WU: 0,
        PU: 0
      },
      JV = VV => {
        var GV, FV;
        return "undefined" === typeof document || (null === (GV = null === (FV = document.featurePolicy) || void 0 === FV ? void 0 : FV.allowsFeature(VV)) || void 0 === GV || GV)
      };
    class EV {
      constructor() {
        this.processor = new qV, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = VV => {
          const GV = VV.gyroAiming && KV.f.hasConnectedPad();
          var FV, kV;
          GV !== this.phoneRunning && (this.phoneRunning = GV, GV ? null === (FV = this.phone) || void 0 === FV || FV.start() : null === (kV = this.phone) || void 0 === kV || kV.stop());
          if (VV.gyroAiming !== this.running) {
            var iV, lV;
            if (this.running = VV.gyroAiming, this.running) null === (iV = this.hid) || void 0 === iV || iV.start().catch((VV => {
              console.warn("Could not open motion controllers", VV)
            }));
            else null === (lV = this.hid) || void 0 === lV || lV.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          iV.i.wX(CV, this.getStatus())
        };
        const VV = (() => {
            var VV;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (VV = navigator.hid) && void 0 !== VV ? VV : null
          })(),
          GV = JV("hid");
        this.hidBlocked = null !== VV && !GV, this.hid = VV && GV ? new cV(VV, ((VV, GV, FV) => {
          this.lastHidReadingMs = performance.now(), this.feed(VV, GV, "player", FV)
        }), this.publishStatus) : null;
        const FV = JV("accelerometer") && JV("gyroscope");
        this.phoneBlocked = BV() && !FV, this.phone = BV() && FV ? new DV(((VV, GV, FV) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(VV, GV, "local", FV)
        }), this.publishStatus) : null, iV.i.subscribe(IV.g, this.syncWithSettings), KV.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, IV.i)()), this.publishStatus()
        })), this.syncWithSettings((0, IV.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var VV, GV, FV, kV;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (VV = null === (GV = this.hid) || void 0 === GV ? void 0 : GV.getConnectedKinds()) && void 0 !== VV ? VV : [],
          phoneMotion: null !== (FV = null === (kV = this.phone) || void 0 === kV ? void 0 : kV.getState()) && void 0 !== FV ? FV : "off",
          padConnected: KV.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var VV;
        await (null === (VV = this.phone) || void 0 === VV ? void 0 : VV.requestPermission())
      }
      drainLookDelta() {
        const VV = performance.now();
        VV - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = VV;
        const GV = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const FV = (0, IV.i)();
        return FV.gyroAiming && (VV => {
          let {
            activation: GV,
            isHeld: FV,
            useButton: kV,
            gyroButton: iV
          } = VV;
          return "always" === GV || FV("aiming" === GV ? kV : iV)
        })({
          activation: FV.gyroActivation,
          isHeld: VV => yV.d.isButtonHeld(VV),
          useButton: (0, fV.i)("use"),
          gyroButton: FV.gyroButton
        }) ? ((VV, GV) => ({
          WU: -VV.yawDeg * GV * XV,
          PU: -VV.pitchDeg * GV * XV
        }))(GV, FV.gyroSensitivity) : UV
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(VV, GV) {
        this.feed(VV, GV, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(VV, GV, FV, kV) {
        this.source !== kV && (this.processor.reset(), this.source = kV);
        const iV = this.processor.process(VV, GV, FV);
        this.pendingYawDeg += iV.yawDeg, this.pendingPitchDeg += iV.pitchDeg
      }
    }
    let uV = null;
    const rV = () => (uV || (uV = new EV), uV),
      ZV = () => {
        const [VV, GV] = (0, kV.useState)((() => rV().getStatus()));
        return (0, lV.d)(CV, GV), (0, kV.useEffect)((() => {
          GV(rV().getStatus())
        }), []), VV
      }
  },
  13002: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => OV,
      f: () => yV,
      h: () => kV,
      i: () => KV,
      j: () => IV,
      l: () => dV,
      m: () => YV,
      o: () => eV,
      s: () => qV,
      u: () => tV,
      v: () => wV
    });
    const kV = VV => "dualShock4" === VV || "dualSense" === VV,
      iV = 1356,
      lV = 1406,
      fV = [{
        vendorId: iV,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: iV,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: iV,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: iV,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: iV,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: lV,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: lV,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: lV,
        productId: 8199,
        kind: "joyConRight"
      }],
      KV = fV.map((VV => {
        let {
          vendorId: GV,
          productId: FV
        } = VV;
        return {
          vendorId: GV,
          productId: FV
        }
      })),
      yV = (VV, GV) => {
        var FV, kV;
        return null !== (FV = null === (kV = fV.find((FV => FV.vendorId === VV && FV.productId === GV))) || void 0 === kV ? void 0 : kV.kind) && void 0 !== FV ? FV : null
      },
      IV = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      dV = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      XV = 2e3 / 32767,
      MV = 1 / 8192,
      LV = 936 / 13371,
      jV = (VV, GV, FV) => ({
        x: VV.getInt16(GV, !0) * FV,
        y: VV.getInt16(GV + 2, !0) * FV,
        z: VV.getInt16(GV + 4, !0) * FV
      }),
      RV = VV => 0 === VV.x && 0 === VV.y && 0 === VV.z,
      eV = (VV, GV, FV) => null === GV ? null : "dualShock4" === VV ? 16 * (FV - GV & 65535) / 3 / 1e6 : (FV - GV >>> 0) / 3 / 1e6,
      gV = (VV, GV) => "joyConRight" === GV ? {
        x: VV.y,
        y: -VV.z,
        z: -VV.x
      } : {
        x: -VV.y,
        y: VV.z,
        z: -VV.x
      },
      YV = (VV, GV, FV, iV) => kV(VV) ? ((VV, GV, FV, kV) => {
        const iV = ((VV, GV, FV) => "dualShock4" === VV ? 1 === GV && FV >= 63 ? 0 : 17 === GV && FV >= 65 ? 2 : null : 1 === GV && FV >= 62 ? 0 : 49 === GV && FV >= 63 ? 1 : null)(VV, GV, FV.byteLength);
        if (null === iV) return null;
        if (2976 === kV && 1 === GV && 0 !== (4 & FV.getUint8(30))) return null;
        const lV = iV + ("dualShock4" === VV ? 12 : 15),
          fV = jV(FV, lV, XV),
          KV = jV(FV, lV + 6, MV);
        return RV(fV) && RV(KV) ? null : {
          readings: [{
            gyro: fV,
            accel: KV
          }],
          dtSec: null,
          sensorClock: "dualShock4" === VV ? FV.getUint16(iV + 9, !0) : FV.getUint32(iV + 27, !0)
        }
      })(VV, GV, FV, iV) : ((VV, GV, FV) => {
        if (48 !== GV && 49 !== GV || FV.byteLength < 48) return null;
        const kV = [];
        for (let iV = 0; iV < 3; iV++) {
          const GV = jV(FV, 12 + 12 * iV, 244e-6),
            lV = jV(FV, 18 + 12 * iV, LV);
          if (RV(lV) && RV(GV)) return null;
          kV.push({
            gyro: gV(lV, VV),
            accel: gV(GV, VV)
          })
        }
        return {
          readings: kV,
          dtSec: .005,
          sensorClock: null
        }
      })(VV, GV, FV),
      wV = 1,
      oV = [0, 1, 64, 64, 0, 1, 64, 64],
      OV = (VV, GV, FV) => new Uint8Array([15 & VV, ...oV, GV, ...FV]),
      tV = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      qV = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12293: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => EV,
      f: () => PV,
      g: () => tV,
      j: () => LV.k,
      m: () => ZV,
      q: () => rV,
      s: () => qV,
      u: () => WV,
      v: () => LV.u,
      x: () => LV.x,
      z: () => HV,
      D: () => LV.D,
      F: () => DV
    });
    var kV = FV(76),
      iV = FV(21),
      lV = FV(27),
      fV = FV(1966),
      KV = FV(1690),
      yV = FV(12265),
      IV = FV(12301),
      dV = FV(12229),
      XV = FV(12218),
      MV = FV(12306),
      LV = FV(1909),
      jV = FV(12225),
      RV = FV(12752),
      eV = FV(6828),
      gV = FV(813);
    class YV {
      constructor(VV) {
        this.deps = VV, this.pads = new Map
      }
      observe(VV, GV, FV) {
        if (!this.deps.touchOnly) return;
        const kV = this.pads.get(GV.id);
        "proven" !== kV && FV ? (this.pads.set(GV.id, "proven"), void 0 !== kV && this.deps.onReleased(GV, VV, VV.timestampMs - kV)) : void 0 === kV && (this.pads.set(GV.id, VV.timestampMs), this.deps.onHeld(GV, VV)), this.deps.setMayHide("proven" === this.pads.get(GV.id))
      }
    }
    const wV = VV => VV.values.flatMap(((VV, GV) => VV >= jV.Q ? [String(GV)] : [])).join(",") || "none",
      oV = (VV, GV, kV, iV, lV) => {
        const fV = (0, LV.e)(),
          KV = document.visibilityState,
          yV = document.hasFocus(),
          IV = "held" === VV ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => FV(5778))), Promise.resolve().then((() => FV(1699))), Promise.resolve().then((() => FV(862)))]).then((FV => {
          let [{
            logControllerHudHoldToGtag: dV
          }, {
            logClientLineFromEveryPage: XV
          }, {
            siteUsed: MV
          }] = FV;
          dV(VV, GV.family, null === lV ? void 0 : Math.round(lV / 1e3)), XV(IV, OV(GV, kV, iV, lV, fV, KV, yV, MV))
        }), (() => {}))
      },
      OV = (VV, GV, FV, kV, iV, lV, fV, KV) => {
        var yV;
        const IV = {
          pad_id: VV.id.slice(0, 120),
          pad_family: VV.family,
          pad_mapping: null !== (yV = null === FV || void 0 === FV ? void 0 : FV.mapping) && void 0 !== yV ? yV : "unread",
          pad_axes: FV ? String(FV.axes.length) : "unread",
          pad_buttons: FV ? String(FV.buttons.length) : "unread",
          pressed: wV(GV),
          ms_since_touch: null === iV ? "none" : String(Math.round(GV.timestampMs - iV)),
          visibility: lV,
          focused: String(fV),
          site: KV
        };
        return null !== kV && (IV.held_ms = String(Math.round(kV))), IV
      };
    const tV = VV => !VV.repeat && !(0, RV.b)(VV.key),
      qV = "PadHidesCursor";
    let AV = !1;
    const TV = VV => {
        VV !== AV && (AV = VV, document.documentElement.classList.toggle(qV, VV))
      },
      cV = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(VV) {
          let GV = !1,
            FV = !1;
          VV.values.forEach(((VV, kV) => {
            const iV = VV >= (this.buttonsDown[kV] ? jV.U : jV.Q);
            iV && !this.buttonsDown[kV] && (GV = !0, FV = !0), this.buttonsDown[kV] = iV
          }));
          return [VV.leftStick, VV.rightStick].forEach(((VV, kV) => {
            const iV = this.stickAnchors[kV];
            Math.hypot(VV.x, VV.y) < (iV ? jV.U : .3) ? this.stickAnchors[kV] = null : (!iV || Math.hypot(VV.x - iV.x, VV.y - iV.y) >= .3) && (this.stickAnchors[kV] = {
              x: VV.x,
              y: VV.y
            }, GV = !0, FV ||= !iV)
          })), GV && (this.lastActivityMs = VV.timestampMs), this.onlyMovedOn = GV && !FV, GV
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(VV) {
          return !(VV - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((VV => VV)) || this.stickAnchors.some((VV => null !== VV)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((VV => null !== VV))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      pV = (aV = () => XV.f.getActiveGamepad(), new YV({
        touchOnly: "touchOnly" === (0, gV.b)(),
        setMayHide: LV.w,
        onHeld: (VV, GV) => {
          oV("held", VV, GV, aV(), null)
        },
        onReleased: (VV, GV, FV) => {
          oV("released", VV, GV, aV(), FV)
        }
      }));
    var aV;
    let BV = null,
      mV = !1;
    const DV = () => mV;
    let CV = null,
      UV = !1,
      JV = null;
    const EV = () => JV;
    let uV = !1;
    const rV = (VV, GV) => {
        if (!cV.observe(VV)) return !1;
        if (pV.observe(VV, GV, cV.isStickOffRest()), uV && cV.wasOnlyMoveOn() && !(0, LV.k)()) return !1;
        uV = !1, mV = !1;
        const FV = !(0, LV.k)();
        return FV && (BV = VV, JV = !AV && UV && CV ? {
          ...CV
        } : null), UV = !1, (0, LV.u)("gamepad"), TV(!0), (0, MV.o)((0, yV.l)()), FV
      },
      ZV = VV => !(0, LV.k)() || VV === BV,
      WV = () => {
        cV.reset()
      },
      vV = () => {
        const VV = iV.e.get("activeInputDevice"),
          GV = "gamepad" === VV ? XV.f.getActivePad() : null;
        return {
          device: VV,
          inGame: (0, KV.z)(),
          padMovesMouse: null !== GV && (0, dV.f)(GV.id)
        }
      },
      SV = VV => {
        document.pointerLockElement ? CV = null : (CV ??= {
          x: 0,
          y: 0
        }, CV.x = VV.clientX, CV.y = VV.clientY)
      },
      PV = () => {
        const VV = new eV.e,
          GV = GV => {
            VV.reset(), uV = !1, (0, LV.u)(GV)
          },
          FV = VV => {
            if (VV.isTrusted) {
              if (VV instanceof KeyboardEvent) {
                if ((0, LV.q)(VV), !tV(VV)) return;
                mV = !0
              }
              if (VV instanceof PointerEvent && "touch" === VV.pointerType) return CV = null, void GV("touch");
              VV instanceof PointerEvent && (SV(VV), UV = !0), ("pointerdown" !== VV.type || (VV => {
                let {
                  device: GV,
                  inGame: FV,
                  padMovesMouse: kV
                } = VV;
                return !("gamepad" === GV && kV && FV)
              })(vV())) && GV("keyboardMouse")
            }
          },
          kV = VV => {
            VV.isTrusted && (CV = null, GV("touch"))
          },
          fV = VV => {
            VV.isTrusted && "touch" !== VV.pointerType && !VV.relatedTarget && (CV = null)
          },
          KV = FV => {
            if (!FV.isTrusted || "touch" === FV.pointerType) return;
            SV(FV);
            const kV = FV.movementX || 0,
              lV = FV.movementY || 0;
            if (0 === kV && 0 === lV) return;
            if (UV = !0, TV(!1), "keyboardMouse" === iV.e.get("activeInputDevice")) return;
            const fV = cV.isHolding(FV.timeStamp),
              KV = vV(),
              yV = (VV => {
                let {
                  device: GV,
                  inGame: FV,
                  padMovesMouse: kV,
                  padHolding: iV
                } = VV;
                return ("gamepad" !== GV || !kV) && "keyboardMouse" !== GV && (FV || !iV)
              })({
                ...KV,
                inGame: KV.inGame && (0, IV.g)(),
                padHolding: fV
              });
            yV && VV.add(kV, lV, FV.timeStamp) && (GV("keyboardMouse"), uV = cV.isStickOffRest())
          },
          yV = VV => {
            TV("gamepad" === VV)
          },
          dV = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", FV, dV), window.addEventListener("pointerdown", FV, dV), window.addEventListener("wheel", FV, dV), window.addEventListener("touchstart", kV, dV), window.addEventListener("pointermove", KV, dV), window.addEventListener("pointerout", fV, dV);
        const XV = lV.i.subscribe("appManagerUpdated|activeInputDevice", yV);
        return yV(iV.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", FV, dV), window.removeEventListener("pointerdown", FV, dV), window.removeEventListener("wheel", FV, dV), window.removeEventListener("touchstart", kV, dV), window.removeEventListener("pointermove", KV, dV), window.removeEventListener("pointerout", fV, dV), CV = null, lV.i.unsubscribe(XV), TV(!1)
        }
      },
      HV = () => {
        const [VV, GV] = (0, kV.useState)(yV.l);
        return (0, fV.d)(yV.d, (() => {
          GV((0, yV.l)())
        })), (0, fV.d)(XV.d, (() => {
          GV((0, yV.l)())
        })), VV
      }
  },
  12268: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV,
      g: () => iV
    });
    const kV = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      iV = VV => kV.includes(VV)
  },
  12301: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      g: () => dV,
      k: () => yV,
      o: () => KV
    });
    var kV = FV(21),
      iV = FV(2208),
      lV = FV(2429);
    const fV = new Map,
      KV = (VV, GV) => (fV.has(VV) && console.warn(`Gameplay blocker "${VV}" registered twice; the newer one replaces it.`), fV.set(VV, GV), () => {
        fV.get(VV) === GV && fV.delete(VV)
      }),
      yV = () => (0, lV.e)(document.activeElement),
      IV = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [GV, FV] of fV)
          if (!VV.includes(GV) && FV()) return GV;
        return null
      },
      dV = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === kV.e.get("gameState") && (!(0, iV.n)() && (!yV() && null === IV(VV)))
      }
  },
  12225: (VV, GV, FV) => {
    FV.d(GV, {
      $: () => pV,
      A: () => XV,
      B: () => wV,
      D: () => BV,
      H: () => oV,
      K: () => gV,
      M: () => eV,
      O: () => IV,
      Q: () => MV,
      U: () => LV,
      V: () => iV,
      X: () => kV,
      Y: () => tV,
      ab: () => mV,
      b: () => DV,
      c: () => aV,
      d: () => dV,
      eb: () => OV,
      h: () => yV,
      i: () => KV,
      m: () => AV,
      q: () => YV,
      u: () => qV,
      x: () => lV
    });
    const kV = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      iV = kV.length,
      lV = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(iV).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: VV
        }
      },
      fV = Object.fromEntries(kV.map(((VV, GV) => [VV, GV]))),
      KV = VV => fV[VV],
      yV = function(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const kV = Math.hypot(VV.x, VV.y);
        if (kV <= GV) return {
          x: 0,
          y: 0
        };
        const iV = Math.min(1, (kV - GV) / Math.max(1e-4, FV - GV));
        return {
          x: VV.x / kV * iV,
          y: VV.y / kV * iV
        }
      },
      IV = ["exponential", "linear", "boost"],
      dV = (VV, GV) => {
        const FV = Math.hypot(VV.x, VV.y);
        if (0 === FV) return {
          x: 0,
          y: 0
        };
        const kV = ((VV, GV) => {
          const FV = Math.max(0, Math.min(1, VV));
          return "linear" === GV ? FV : FV * FV
        })(FV, GV);
        return {
          x: VV.x / FV * kV,
          y: VV.y / FV * kV
        }
      },
      XV = .5,
      MV = .3,
      LV = .2,
      jV = KV("LT"),
      RV = KV("RT"),
      eV = VV => VV === jV || VV === RV,
      gV = (VV, GV) => {
        const FV = KV(GV);
        return eV(FV) ? VV[FV] > .35 : VV[FV] >= XV
      },
      YV = (VV, GV) => VV.map(((VV, FV) => eV(FV) ? GV[FV] ? VV > .35 : VV >= .55 : VV >= XV)),
      wV = ["Up", "Down", "Left", "Right"],
      oV = VV => wV.includes(VV),
      OV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(VV.x, VV.y) < GV ? null : Math.abs(VV.x) > Math.abs(VV.y) ? VV.x > 0 ? "Right" : "Left" : VV.y > 0 ? "Down" : "Up"
      },
      tV = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      qV = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      AV = ["default", "slow", "off"],
      TV = 800,
      cV = 250,
      pV = (VV, GV) => "off" === GV ? null : "slow" === GV ? {
        initialDelayMs: Math.max(VV.initialDelayMs, TV),
        intervalMs: Math.max(VV.intervalMs, cV)
      } : VV;
    class aV {
      constructor(VV) {
        this.readTiming = VV, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(VV, GV) {
        return VV ? this.held ? !!(this.timing && GV >= this.nextFireMs) && (this.nextFireMs = GV + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = GV + (null !== (FV = null === (kV = this.timing) || void 0 === kV ? void 0 : kV.initialDelayMs) && void 0 !== FV ? FV : 0), !0) : (this.held = !1, !1);
        var FV, kV
      }
      reset() {
        this.held = !1
      }
    }
    const BV = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      mV = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class DV {
      constructor(VV) {
        this.timer = VV, this.direction = null
      }
      update(VV, GV) {
        return VV !== this.direction && (this.timer.reset(), this.direction = VV), this.timer.update(null !== VV, GV) ? VV : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12794: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      h: () => lV
    });
    let kV = -1 / 0;
    const iV = () => {
        kV = performance.now()
      },
      lV = VV => performance.now() - kV < VV
  },
  12758: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => lV
    });
    var kV = FV(12265),
      iV = FV(12225);
    const lV = VV => (0, iV.$)(VV, (0, kV.i)().buttonRepeat),
      fV = VV => new iV.c((() => lV(VV)))
  },
  12281: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => lV,
      l: () => KV
    });
    var kV = FV(27),
      iV = FV(12265);
    const lV = (VV, GV) => "OpenShop" === VV ? "shop" === GV : "OpenLobbyLeaderboard" !== VV || "leaderboard" === GV;
    let fV = !1;
    const KV = VV => {
        VV !== fV && (fV = VV, kV.i.wX(iV.d, (0, iV.i)()))
      },
      yV = () => ((VV, GV) => "shop" === VV && GV ? "shop" : "leaderboard")((0, iV.i)().leaderboardButton, fV)
  },
  12272: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => yV,
      Ab: () => JV,
      Cb: () => AV,
      E: () => KV,
      H: () => OV,
      I: () => MV,
      J: () => LV,
      M: () => XV,
      Q: () => oV,
      S: () => IV,
      W: () => gV,
      _: () => cV,
      b: () => UV,
      cb: () => wV,
      d: () => EV,
      g: () => pV,
      gb: () => RV,
      j: () => fV,
      kb: () => eV,
      l: () => TV,
      nb: () => jV,
      p: () => qV,
      qb: () => YV,
      r: () => DV,
      rb: () => mV,
      t: () => CV,
      ub: () => lV,
      wb: () => tV,
      x: () => dV
    });
    var kV = FV(12258),
      iV = FV(12225);
    const lV = {
        min: 25,
        max: 500,
        step: 5
      },
      fV = {
        min: 25,
        max: 100,
        step: 5
      },
      KV = {
        min: 0,
        max: .4,
        step: .01
      },
      yV = {
        min: 25,
        max: 300,
        step: 5
      },
      IV = {
        min: .5,
        max: 6,
        step: .1
      },
      dV = (VV, GV) => {
        if (!Number.isFinite(VV)) return GV.min;
        const FV = GV.min + Math.round((VV - GV.min) / GV.step) * GV.step,
          kV = Math.min(GV.max, Math.max(GV.min, FV));
        return Math.round(1e3 * kV) / 1e3
      },
      XV = VV => `${Math.round(VV)}%`,
      MV = VV => XV(100 * VV),
      LV = VV => `${VV.toFixed(1)}\xd7`,
      jV = [{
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
      RV = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      eV = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      gV = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      YV = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      wV = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      oV = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      OV = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      tV = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      qV = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      AV = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      TV = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      cV = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      pV = {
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
      aV = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      BV = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      mV = kV.e.map((VV => {
        let {
          group: GV,
          actions: FV
        } = VV;
        const kV = FV.map((VV => ({
          kind: "action",
          action: VV
        })));
        return {
          titleKey: aV[GV],
          rows: "gameplay" === GV ? [...BV, ...kV] : kV
        }
      })),
      DV = iV.X.filter((VV => "Home" !== VV)),
      CV = 1e4;
    class UV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = VV, this.openButton = GV, this.accepts = FV, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(VV, GV) {
        var FV;
        this.updateIgnored(VV, GV);
        const kV = GV - (null !== (FV = this.startMs) && void 0 !== FV ? FV : GV) >= 250;
        for (const iV of DV)
          if (iV !== this.cancelButton && kV && !this.ignoredUntilMs.has(iV) && VV.wasPressed(iV) && this.accepts(iV)) return {
            kind: "bind",
            button: iV
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (VV.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = GV
        }
        return null === this.cancelDownAtMs ? null : VV.isHeld(this.cancelButton) && GV - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : VV.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(VV) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (VV - this.cancelDownAtMs) / 700)
      }
      updateIgnored(VV, GV) {
        if (null === this.startMs) {
          this.startMs = GV;
          for (const GV of DV) VV.isDown(GV) && this.ignoredUntilMs.set(GV, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, GV + 250)
        }
        for (const [FV, kV] of this.ignoredUntilMs) {
          const iV = VV.isDown(FV);
          kV === 1 / 0 ? iV || FV !== this.openButton ? iV || this.ignoredUntilMs.delete(FV) : this.ignoredUntilMs.set(FV, GV + 250) : GV >= kV ? this.ignoredUntilMs.delete(FV) : iV && this.ignoredUntilMs.set(FV, 1 / 0)
        }
      }
    }
    const JV = 6e3;
    class EV {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(VV, GV) {
        let {
          pressed: FV,
          held: kV
        } = VV;
        if (FV) {
          const VV = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== VV && GV - VV < 1500 ? [...this.pressesAtMs, GV] : [GV], this.pressesAtMs.length >= 3) return 1
        }
        return kV ? (this.downAtMs ??= GV, Math.min(1, (GV - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12823: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => LV,
      h: () => MV,
      i: () => iV.l,
      k: () => iV.o,
      n: () => iV.r,
      r: () => iV.v
    });
    var kV = FV(3180),
      iV = FV(1664);
    const lV = VV => {
        const GV = [];
        let FV = VV;
        for (; FV && FV !== document.body;) {
          const VV = getComputedStyle(FV).zIndex;
          "auto" !== VV && GV.push(Number(VV) || 0), FV = FV.parentElement
        }
        return GV.reverse()
      },
      fV = (VV, GV) => {
        const FV = ((VV, GV) => {
          const FV = Math.max(VV.length, GV.length);
          for (let lV = 0; lV < FV; lV++) {
            var kV, iV;
            const FV = (null !== (kV = VV[lV]) && void 0 !== kV ? kV : 0) - (null !== (iV = GV[lV]) && void 0 !== iV ? iV : 0);
            if (0 !== FV) return FV
          }
          return 0
        })(lV(VV), lV(GV));
        if (0 !== FV) return FV > 0;
        if (VV.contains(GV)) return !1;
        if (GV.contains(VV)) return !0;
        const kV = VV.compareDocumentPosition(GV);
        return !!(kV & Node.DOCUMENT_POSITION_PRECEDING) || !(kV & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      KV = (VV, GV) => {
        var FV;
        return null !== (FV = fV(VV.root, GV.root)) && void 0 !== FV ? FV : VV.order > GV.order
      },
      yV = (VV, GV) => GV.some((GV => !GV.contains(VV) && !VV.contains(GV) && !0 === fV(GV, VV)));
    let IV = null,
      dV = null,
      XV = -1;
    const MV = () => {
        var VV;
        const GV = null === (VV = document.timeline) || void 0 === VV ? void 0 : VV.currentTime,
          FV = "number" === typeof GV ? GV : null;
        if (null !== FV && FV === dV && XV === (0, iV.d)()) return IV;
        let lV = null;
        const fV = [],
          MV = [...document.querySelectorAll("[data-pad-covers]")].filter(kV.p);
        for (const IV of (0, iV.h)()) {
          const VV = IV.getRoot(),
            GV = !!VV && (0, kV.p)(VV) && !yV(VV, MV);
          if (IV.shown && !GV && fV.push(IV), IV.shown = GV, !VV || !GV) continue;
          const FV = {
            layer: IV,
            root: VV,
            order: IV.order
          };
          lV && !KV(FV, lV) || (lV = FV)
        }
        IV = lV, dV = FV, XV = (0, iV.d)();
        for (const kV of fV)(0, iV.j)(kV);
        return IV
      },
      LV = () => {
        const VV = MV();
        return !(null === VV || void 0 === VV || !VV.layer.close) && (VV.layer.close(), dV = null, !0)
      }
  },
  12833: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV,
      c: () => iV
    });
    var kV = FV(27);
    const iV = "localBlockBroken";

    function lV() {
      return {
        onPlayerChangeBlock(VV, GV, FV, lV, fV, KV) {
          "Air" === KV && kV.i.wX(iV)
        }
      }
    }
  },
  12816: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = FV(1625);

    function iV(VV, GV) {
      var FV, iV;
      try {
        const FV = (0, kV.c)();
        if ("function" === typeof FV) {
          const kV = new FV(VV, GV);
          if (kV.type === VV) return kV
        }
      } catch {}
      const lV = document.createEvent("Event");
      return lV.initEvent(VV, null !== (FV = null === GV || void 0 === GV ? void 0 : GV.bubbles) && void 0 !== FV && FV, null !== (iV = null === GV || void 0 === GV ? void 0 : GV.cancelable) && void 0 !== iV && iV), lV
    }
  },
  12318: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12322: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12328: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12334: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12342: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12344: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12351: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12354: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12363: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12367: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12372: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12381: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12388: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12391: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12396: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12400: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12408: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12417: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12423: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12427: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12432: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12438: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12446: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12455: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12460: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12463: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12467: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12472: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12481: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12484: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12486: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12492: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12494: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12498: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12501: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12504: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12512: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12517: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12522: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12527: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12533: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12536: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12539: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12547: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12556: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12562: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12567: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12574: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12583: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12588: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12596: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12604: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12610: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12612: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12620: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12623: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12630: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12634: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12641: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12650: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12659: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12664: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12673: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12677: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12684: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12692: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12701: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12709: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12714: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12719: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12721: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12730: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12734: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12738: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12745: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12750: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);