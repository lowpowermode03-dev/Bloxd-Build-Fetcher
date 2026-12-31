export const id = 37;
export const ids = [37];
export const modules = {
  13289: (UU, pU, aU) => {
    var EU = {
      "./nintendo/A.svg": 13297,
      "./nintendo/B.svg": 13300,
      "./nintendo/Down.svg": 13302,
      "./nintendo/Home.svg": 13304,
      "./nintendo/LB.svg": 13312,
      "./nintendo/LS.svg": 13320,
      "./nintendo/LT.svg": 13323,
      "./nintendo/Left.svg": 13326,
      "./nintendo/LeftStick.svg": 13329,
      "./nintendo/Menu.svg": 13336,
      "./nintendo/RB.svg": 13345,
      "./nintendo/RS.svg": 13350,
      "./nintendo/RT.svg": 13354,
      "./nintendo/Right.svg": 13361,
      "./nintendo/RightStick.svg": 13367,
      "./nintendo/Up.svg": 13373,
      "./nintendo/View.svg": 13381,
      "./nintendo/X.svg": 13385,
      "./nintendo/Y.svg": 13393,
      "./playstation/A.svg": 13399,
      "./playstation/B.svg": 13402,
      "./playstation/Down.svg": 13407,
      "./playstation/Home.svg": 13414,
      "./playstation/LB.svg": 13416,
      "./playstation/LS.svg": 13422,
      "./playstation/LT.svg": 13430,
      "./playstation/Left.svg": 13435,
      "./playstation/LeftStick.svg": 13439,
      "./playstation/Menu.svg": 13441,
      "./playstation/RB.svg": 13446,
      "./playstation/RS.svg": 13448,
      "./playstation/RT.svg": 13451,
      "./playstation/Right.svg": 13455,
      "./playstation/RightStick.svg": 13463,
      "./playstation/Up.svg": 13472,
      "./playstation/View.svg": 13477,
      "./playstation/X.svg": 13484,
      "./playstation/Y.svg": 13490,
      "./steamdeck/A.svg": 13496,
      "./steamdeck/B.svg": 13501,
      "./steamdeck/Down.svg": 13504,
      "./steamdeck/Home.svg": 13508,
      "./steamdeck/LB.svg": 13512,
      "./steamdeck/LS.svg": 13515,
      "./steamdeck/LT.svg": 13523,
      "./steamdeck/Left.svg": 13527,
      "./steamdeck/LeftStick.svg": 13535,
      "./steamdeck/Menu.svg": 13543,
      "./steamdeck/RB.svg": 13548,
      "./steamdeck/RS.svg": 13553,
      "./steamdeck/RT.svg": 13560,
      "./steamdeck/Right.svg": 13568,
      "./steamdeck/RightStick.svg": 13573,
      "./steamdeck/Up.svg": 13580,
      "./steamdeck/View.svg": 13587,
      "./steamdeck/X.svg": 13590,
      "./steamdeck/Y.svg": 13598,
      "./xbox/A.svg": 13601,
      "./xbox/B.svg": 13607,
      "./xbox/Down.svg": 13613,
      "./xbox/Home.svg": 13618,
      "./xbox/LB.svg": 13626,
      "./xbox/LS.svg": 13633,
      "./xbox/LT.svg": 13637,
      "./xbox/Left.svg": 13646,
      "./xbox/LeftStick.svg": 13655,
      "./xbox/Menu.svg": 13661,
      "./xbox/RB.svg": 13670,
      "./xbox/RS.svg": 13678,
      "./xbox/RT.svg": 13683,
      "./xbox/Right.svg": 13690,
      "./xbox/RightStick.svg": 13695,
      "./xbox/Up.svg": 13704,
      "./xbox/View.svg": 13709,
      "./xbox/X.svg": 13712,
      "./xbox/Y.svg": 13719
    };

    function cU(UU) {
      var pU = XU(UU);
      return aU(pU)
    }

    function XU(UU) {
      if (!aU.o(EU, UU)) {
        var pU = new Error("Cannot find module '" + UU + "'");
        throw pU.code = "MODULE_NOT_FOUND", pU
      }
      return EU[UU]
    }
    cU.keys = function() {
      return Object.keys(EU)
    }, cU.resolve = XU, UU.exports = cU, cU.id = 13289
  },
  13798: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      e: () => DU,
      g: () => dU,
      h: () => sU,
      j: () => hU,
      l: () => vU
    });
    var EU = aU(31),
      cU = aU(2791);

    function XU() {
      var UU, pU;
      return null !== (UU = null === (pU = cU.e.get("_spectatorHud")) || void 0 === pU ? void 0 : pU.watchingId) && void 0 !== UU ? UU : null
    }

    function dU() {
      return null !== XU()
    }

    function HU() {
      var UU;
      return null !== (null !== (UU = cU.e.get("_spectatorHud")) && void 0 !== UU ? UU : null)
    }

    function sU(UU) {
      return function() {
        dU() || UU(...arguments)
      }
    }

    function hU(UU) {
      const pU = sU(UU),
        aU = [(0, EU.o)("yourAttackHit", pU), (0, EU.o)("damagedByOtherPlayer", pU), (0, EU.o)("localGunHitmarker", UU)];
      return () => {
        for (const UU of aU) UU()
      }
    }

    function DU(UU, pU) {
      if (null === UU || void 0 === UU) return !1;
      const aU = XU();
      return null === aU ? pU(UU) : `${UU}` === `${aU}`
    }

    function vU(UU) {
      let pU = XU();
      return cU.e.subscribe("_spectatorHud", (() => {
        const aU = XU();
        aU !== pU && (pU = aU, UU(aU))
      }))
    }
  },
  13240: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => nU,
      B: () => MU,
      c: () => dU,
      g: () => cU,
      h: () => XU,
      l: () => AU,
      p: () => vU,
      s: () => hU,
      w: () => HU,
      y: () => EU
    });
    const EU = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      cU = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: EU
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      XU = {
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
      dU = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      HU = UU => {
        var pU;
        return null !== (pU = dU.find((pU => pU.includes(UU)))) && void 0 !== pU ? pU : [UU]
      },
      sU = Object.fromEntries(cU.flatMap((UU => {
        let {
          group: pU,
          actions: aU
        } = UU;
        return aU.map((UU => [UU, pU]))
      }))),
      hU = UU => sU[UU],
      DU = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      vU = UU => {
        var pU;
        return [hU(UU), ...null !== (pU = DU[UU]) && void 0 !== pU ? pU : []]
      },
      AU = new Set(["menu", "inventory", "keyboard"]),
      nU = {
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
      MU = new Set(["forward", "backward", "left", "right"])
  },
  13233: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => xU,
      G: () => lU,
      J: () => rU,
      M: () => FU,
      P: () => DU,
      R: () => RU,
      U: () => ZU,
      e: () => CU,
      h: () => fU,
      l: () => AU,
      o: () => nU,
      q: () => zU,
      u: () => IU,
      v: () => PU,
      z: () => TU
    });
    var EU = aU(13240),
      cU = aU(13248),
      XU = aU(13205),
      dU = aU(13264);
    const HU = UU => {
        var pU, aU;
        return null !== (pU = null === (aU = EU.c.find((pU => {
          let [aU] = pU;
          return aU === UU
        }))) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : UU
      },
      sU = (UU, pU) => {
        var aU;
        const cU = HU(pU);
        return null !== (aU = UU[cU]) && void 0 !== aU ? aU : EU.h[cU]
      },
      hU = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((UU => {
        let [pU, aU] = UU;
        return [
          [pU, aU],
          [aU, pU]
        ]
      }))),
      DU = (UU, pU) => null !== UU && void 0 !== UU ? UU : "nintendo" === pU,
      vU = UU => DU((0, cU.i)().swapConfirmBack, (0, cU.l)()) && hU.get(UU) || UU,
      AU = UU => sU((0, cU.i)().bindings, vU(UU)),
      nU = UU => EU.h[HU(vU(UU))],
      MU = Object.keys(EU.h),
      KU = UU => "gameplay" === (0, EU.s)(UU) ? ["gameplay"] : (0, EU.p)(UU),
      VU = (UU, pU) => {
        const aU = KU(pU);
        return KU(UU).some((UU => aU.includes(UU)))
      },
      bU = (UU, pU, aU) => {
        const cU = sU(UU, pU),
          dU = new Set((0, EU.w)(pU)),
          hU = [...dU];
        for (let EU = hU.pop(); EU; EU = hU.pop())
          for (const pU of MU) {
            const XU = sU(UU, pU);
            dU.has(pU) || XU !== aU && XU !== cU || !VU(EU, pU) || (dU.add(pU), hU.push(pU))
          }
        const DU = {
          ...UU
        };
        for (const vU of dU) {
          const pU = sU(UU, vU) === cU ? aU : cU,
            dU = (0, EU.p)(vU).some((UU => EU.l.has(UU)));
          if ((0, XU.D)(pU) && dU) return null;
          DU[HU(vU)] = pU
        }
        for (const XU of Object.keys(DU)) DU[XU] === EU.h[XU] && delete DU[XU];
        return DU
      },
      CU = (UU, pU) => null !== bU((0, cU.i)().bindings, vU(UU), pU),
      rU = (UU, pU) => {
        if (AU(UU) === pU) return !0;
        const aU = bU((0, cU.i)().bindings, vU(UU), pU);
        return !!aU && ((0, cU.m)({
          bindings: aU
        }), !0)
      },
      TU = (UU, pU) => {
        const aU = (0, EU.w)(pU);
        return MU.filter((pU => HU(pU) === pU && !aU.includes(pU) && sU(UU, vU(pU)) !== AU(pU)))
      },
      fU = ["southpaw", "triggersSwapped"],
      WU = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      qU = UU => Object.keys(WU[UU]),
      lU = (UU, pU) => "southpaw" === UU ? pU.swapSticks : qU(UU).every((aU => sU(pU.bindings, aU) === WU[UU][aU])),
      RU = (UU, pU) => {
        const aU = (0, cU.i)();
        let XU = aU.bindings;
        for (const cU of qU(UU)) {
          const aU = pU ? WU[UU][cU] : EU.h[cU];
          if (XU = bU(XU, cU, aU), !XU) return !1
        }
        return (0, cU.m)({
          swapSticks: "southpaw" === UU ? pU : aU.swapSticks,
          bindings: XU
        }), !0
      },
      FU = () => {
        (0, cU.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      PU = () => (0, cU.i)().swapSticks ? "RightStick" : "LeftStick",
      IU = () => (0, cU.i)().swapSticks ? "LeftStick" : "RightStick",
      ZU = UU => (0, cU.i)().swapSticks && (0, XU.D)(UU),
      xU = UU => ZU(UU) ? PU() : IU(),
      zU = UU => {
        if (EU.B.has(UU)) return PU();
        const pU = EU.A[UU];
        return pU && ("leaderboard" !== pU || (0, dU.f)(UU, (0, dU.e)())) ? AU(pU) : null
      }
  },
  13196: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      ControllerCategory: () => Zs,
      ControllerGlyph: () => aX,
      ControllerRoot: () => fH,
      PadLobbyShortcuts: () => QH,
      PadSneakChip: () => IH,
      PadTooltip: () => zH,
      attachPressToContinue: () => wH,
      getBoundButton: () => DU.l,
      getControllerSettings: () => AU.i,
      getGlyphForNoaAction: () => DU.q,
      getInventoryCursorState: () => zs,
      getMenuShortcutButton: () => TE,
      getPadGlyphIconName: () => RH,
      getPadGlyphIconUrl: () => FH,
      getPadRepeatTiming: () => KU.e,
      handOverPadFocus: () => us,
      hasActivePad: () => xs,
      isPadSteppingSlots: () => Bs
    });
    const EU = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var cU = aU(1609),
      XU = aU(1961),
      dU = aU(13198),
      HU = aU(89),
      sU = aU(28),
      hU = aU(31),
      DU = aU(13233),
      vU = aU(13268),
      AU = aU(13248),
      nU = aU(13271),
      MU = aU(13205),
      KU = aU(13734),
      VU = aU(13740),
      bU = aU(2351);
    const CU = (UU, pU, aU) => Math.max(pU, Math.min(aU, UU)),
      rU = UU => {
        const pU = CU(UU, 0, 1);
        return .3 * pU + .7 * pU * pU
      },
      TU = UU => Math.min(UU.width, UU.height) / 720,
      fU = UU => Math.max(.15, UU),
      WU = (UU, pU) => {
        const aU = (0, MU.l)(UU, fU(pU));
        return Math.hypot(aU.x, aU.y)
      },
      qU = UU => Math.max(.3, UU);
    class lU {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(UU, pU) {
        const aU = Math.hypot(UU.x, UU.y) >= qU(pU);
        return this.locked ? (this.locked = aU, !1) : aU
      }
    }
    const RU = (UU, pU, aU) => {
        if (pU < .3) return 0;
        const EU = aU / 350;
        return pU >= .85 ? Math.min(1, UU + EU) : Math.max(0, UU - EU)
      },
      FU = (UU, pU, aU, EU, cU) => {
        const XU = pU.x - UU.x,
          dU = pU.y - UU.y,
          HU = Math.hypot(XU, dU);
        if (0 === HU) return {
          x: 0,
          y: 0
        };
        const sU = Math.min(HU, cU * (1 - EU / .3));
        let hU = XU / HU * sU,
          DU = dU / HU * sU;
        if (EU > 0) {
          const UU = aU.x / EU,
            pU = aU.y / EU,
            cU = hU * UU + DU * pU;
          cU < 0 && (hU -= cU * UU, DU -= cU * pU)
        }
        return {
          x: hU,
          y: DU
        }
      },
      PU = (UU, pU) => {
        const aU = CU(pU.dtMs, 0, 100),
          EU = aU / 1e3,
          cU = TU(pU.viewport) * (pU.cursorSpeedPercent / 100),
          XU = (0, MU.l)(pU.stick, fU(pU.moveDeadzone)),
          dU = Math.hypot(XU.x, XU.y),
          HU = RU(UU.speedRamp, dU, aU);
        let sU = UU.x,
          hU = UU.y;
        if (dU > 0) {
          const UU = .45 + .55 * HU,
            aU = pU.context.overInteractive ? .45 : 1,
            DU = 1400 * rU(dU) * cU * UU * aU;
          sU += XU.x / dU * DU * EU, hU += XU.y / dU * DU * EU
        }
        const DU = Math.hypot(pU.dpad.x, pU.dpad.y);
        if (DU > 0) {
          const UU = 500 * cU;
          sU += pU.dpad.x / DU * UU * EU, hU += pU.dpad.y / DU * UU * EU
        }
        const vU = pU.context.magnetTarget;
        if (vU && dU < .3 && 0 === DU) {
          const UU = FU({
            x: sU,
            y: hU
          }, vU, XU, dU, 120 * TU(pU.viewport) * EU);
          sU += UU.x, hU += UU.y
        }
        return {
          x: CU(sU, 0, Math.max(0, pU.viewport.width - 1)),
          y: CU(hU, 0, Math.max(0, pU.viewport.height - 1)),
          speedRamp: HU
        }
      },
      IU = UU => {
        const pU = (0, MU.l)(UU, .2);
        return 0 !== pU.x || 0 !== pU.y
      },
      ZU = (UU, pU) => {
        const aU = (0, MU.l)(UU, .2),
          EU = Math.hypot(aU.x, aU.y);
        if (0 === EU) return {
          x: 0,
          y: 0
        };
        const cU = EU * EU * 1600,
          XU = CU(pU, 0, 100) / 1e3;
        return {
          x: aU.x / EU * cU * XU,
          y: aU.y / EU * cU * XU
        }
      };
    var xU = aU(6151),
      zU = aU(76),
      BU = aU(1423),
      uU = aU.n(BU),
      YU = aU(1455);
    let NU = 0,
      LU = !1;
    const GU = () => {
      if ("undefined" === typeof ResizeObserver) return getComputedStyle(document.documentElement).fontSize;
      if (!LU) {
        LU = !0;
        const UU = document.createElement("div");
        UU.setAttribute("aria-hidden", "true"), UU.style.cssText = "position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none", document.body.appendChild(UU), new ResizeObserver((() => {
          NU++
        })).observe(UU)
      }
      return String(NU)
    };
    class SU {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(UU) {
        this.element = UU, this.shownKey = "", this.gap = null
      }
      show(UU) {
        const pU = this.element;
        if (!pU) return;
        const aU = UU ? this.keepOnScreen(pU, UU) : null,
          EU = aU ? `${aU.left},${aU.top},${aU.width},${aU.height}` : "";
        if (EU === this.shownKey) return;
        const cU = "" === this.shownKey;
        this.shownKey = EU, pU.classList.toggle("Visible", null !== aU), aU && (pU.classList.toggle("Snap", cU), pU.style.width = `${aU.width}px`, pU.style.height = `${aU.height}px`, pU.style.transform = `translate(${aU.left}px, ${aU.top}px)`, cU && (pU.offsetWidth, pU.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(UU, pU) {
        var aU;
        const EU = `${window.innerWidth}x${window.innerHeight}@${GU()}`;
        (null === (aU = this.gap) || void 0 === aU ? void 0 : aU.key) !== EU && (this.gap = {
          px: parseFloat(getComputedStyle(UU).paddingLeft) || 0,
          key: EU
        });
        const cU = this.gap.px + 2,
          XU = Math.max(pU.left, cU),
          dU = Math.max(pU.top, cU),
          HU = Math.min(pU.left + pU.width, window.innerWidth - cU),
          sU = Math.min(pU.top + pU.height, window.innerHeight - cU);
        return HU <= XU || sU <= dU ? pU : {
          left: XU,
          top: dU,
          width: HU - XU,
          height: sU - dU
        }
      }
    }
    const iU = UU => {
      let {
        placer: pU,
        className: aU
      } = UU;
      const EU = (0, zU.useCallback)((UU => {
        pU.setElement(UU)
      }), [pU]);
      return (0, YU.jsx)("div", {
        ref: EU,
        className: uU()("PadReticle", aU),
        "aria-hidden": !0
      })
    };
    var jU = aU(13742);
    const eU = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const QU = new class {
      constructor() {
        this.state = eU, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(UU) {
        if (pU = this.state, aU = UU, (pU.visible || aU.visible) && (pU.visible !== aU.visible || pU.x !== aU.x || pU.y !== aU.y || pU.pressed !== aU.pressed)) {
          var pU, aU;
          this.state = UU;
          for (const pU of this.listeners) pU(UU)
        }
      }
      hide() {
        this.set(eU)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    };
    var tU = aU(13749);
    const JU = (UU, pU) => {
        let {
          kind: aU,
          holding: EU,
          hasPress: cU,
          hasBack: XU,
          slotHasItem: dU
        } = pU;
        switch (UU) {
          case "primary":
            return "slot" === aU ? "slotPrimary" : "recipe" === aU || "button" === aU ? cU ? "pressPrimary" : "click" : "textField" === aU ? "openKeyboard" : null;
          case "secondary":
            return "slot" === aU ? "slotSecondary" : "button" !== aU && "recipe" !== aU || !cU ? null : "pressSecondary";
          case "quickMove":
            return "slot" === aU && dU ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === aU && dU && !EU ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return EU ? "cancel" : XU ? "pressBack" : "close"
        }
      },
      yU = UU => {
        const pU = [];
        if (UU.hotbarPicking) return pU.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), pU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), pU;
        if (UU.holding) "slot" === UU.kind ? (pU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), pU.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === UU.kind && pU.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), pU.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), pU.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), UU.openButtonCloses && pU.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var aU;
          "slot" === UU.kind && UU.slotHasItem ? (pU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), pU.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), pU.push({
            actions: ["inventoryQuickMove"],
            labelKey: UU.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), pU.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), pU.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== UU.kind && "recipe" !== UU.kind || !UU.pressHints ? "button" === UU.kind || "recipe" === UU.kind ? pU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === UU.kind && pU.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (UU.pressHints.primary && pU.push({
            actions: ["inventoryPrimary"],
            labelKey: UU.pressHints.primary
          }), UU.pressHints.secondary && pU.push({
            actions: ["inventorySecondary"],
            labelKey: UU.pressHints.secondary
          }));
          const EU = null === (aU = UU.pressHints) || void 0 === aU ? void 0 : aU.back;
          EU && pU.push({
            actions: ["inventoryClose"],
            labelKey: EU
          });
          const cU = [];
          UU.openButtonCloses && cU.push("inventory"), EU || cU.push("inventoryClose"), cU.length > 0 && pU.push({
            actions: cU,
            labelKey: "inventoryClose"
          })
        }
        return pU.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), UU.hasCategories ? pU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : UU.hasList && pU.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), pU
      };
    var kU = aU(13753),
      oU = aU(3384);
    class gU {
      constructor(UU) {
        this.probes = UU, this.byContainer = new Map, this.byParent = new Map
      }
      find(UU, pU) {
        const aU = (0, xU.g)(UU, "y", pU);
        if (!aU) return null;
        let EU = this.byContainer.get(aU);
        return EU || (this.probes.push({
          element: aU,
          rect: Up(aU.getBoundingClientRect())
        }), EU = {
          container: aU,
          box: (0, xU.l)(aU),
          group: OU(aU)
        }, this.byContainer.set(aU, EU)), EU
      }
      findForParent(UU, pU) {
        let aU = this.byParent.get(UU);
        return void 0 === aU && (aU = this.find(UU, pU), this.byParent.set(UU, aU)), aU
      }
    }
    const mU = new WeakMap;
    let wU = 0;
    const OU = UU => {
        let pU = mU.get(UU);
        return pU || (pU = "el:" + wU++, mU.set(UU, pU)), pU
      },
      Up = UU => ({
        left: UU.left,
        top: UU.top,
        width: UU.width,
        height: UU.height
      }),
      pp = UU => UU.width > 0 && UU.height > 0,
      ap = (UU, pU) => pp(UU) && UU.left + UU.width > 0 && UU.top + UU.height > 0 && UU.left < pU.width && UU.top < pU.height,
      Ep = (UU, pU, aU) => {
        const EU = UU.top + UU.height / 2;
        return ap(UU, pU) && (!aU || EU >= aU.top && EU <= aU.bottom)
      },
      cp = (UU, pU) => {
        const aU = UU.scrollers.get(pU);
        if (!aU || aU.holdsOthers || pU.scrollLeft !== aU.left) return !1;
        const EU = pU.scrollTop - aU.top;
        if (0 === EU) return !0;
        aU.top = pU.scrollTop;
        for (const cU of aU.probes) cU.rect.top -= EU;
        for (const cU of aU.targets) cU.rect.top -= EU, cU.visible = Ep(cU.rect, aU.viewport, aU.box);
        return !0
      },
      Xp = (UU, pU) => {
        const aU = UU.getBoundingClientRect(),
          EU = (0, xU.l)(pU),
          cU = pU.scrollTop;
        return aU.top < EU.top ? pU.scrollTop -= EU.top - aU.top : aU.bottom > EU.bottom && (pU.scrollTop += aU.bottom - EU.bottom), pU.scrollTop !== cU
      },
      dp = UU => ({
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2
      }),
      Hp = (UU, pU, aU) => UU < 0 ? aU >= 0 ? 0 : pU - 1 : ((UU + aU) % pU + pU) % pU,
      sp = UU => "Left" === UU || "Right" === UU,
      hp = (UU, pU, aU) => {
        const EU = dp(UU),
          cU = dp(pU),
          XU = sp(aU) ? Math.min(UU.width, pU.width) / 4 : Math.min(UU.height, pU.height) / 4;
        switch (aU) {
          case "Right":
            return cU.x - EU.x >= XU ? Math.max(0, pU.left - (UU.left + UU.width)) : null;
          case "Left":
            return EU.x - cU.x >= XU ? Math.max(0, UU.left - (pU.left + pU.width)) : null;
          case "Down":
            return cU.y - EU.y >= XU ? Math.max(0, pU.top - (UU.top + UU.height)) : null;
          case "Up":
            return EU.y - cU.y >= XU ? Math.max(0, UU.top - (pU.top + pU.height)) : null
        }
      },
      Dp = (UU, pU, aU) => {
        const EU = sp(aU),
          cU = EU ? UU.top : UU.left,
          XU = EU ? UU.height : UU.width,
          dU = EU ? pU.top : pU.left,
          HU = EU ? pU.height : pU.width,
          sU = Math.max(0, Math.max(dU - (cU + XU), cU - (dU + HU)));
        return XU > 1.5 * HU ? {
          gap: sU,
          offset: Math.max(0, dU - cU) + .1 * Math.max(0, cU - dU)
        } : {
          gap: sU,
          offset: Math.abs(dU + HU / 2 - (cU + XU / 2))
        }
      },
      vp = (UU, pU, aU) => {
        const EU = hp(UU, pU, aU);
        if (null === EU) return null;
        const cU = Dp(UU, pU, aU);
        return EU + 3 * cU.gap + .5 * cU.offset
      },
      Ap = (UU, pU) => pU.visible || null !== pU.scrollGroup && pU.scrollGroup === UU.scrollGroup,
      np = (UU, pU, aU, EU) => {
        let cU = null,
          XU = 1 / 0;
        for (const dU of pU) {
          if (dU.key === UU.key || !Ap(UU, dU) || !EU(dU)) continue;
          const pU = vp(UU.rect, dU.rect, aU);
          null !== pU && pU < XU && (cU = dU, XU = pU)
        }
        return cU
      },
      Mp = (UU, pU, aU) => {
        const EU = np(UU, pU, aU, (() => !0));
        if (!EU || sp(aU) || null === UU.scrollGroup || EU.scrollGroup === UU.scrollGroup) return EU;
        const cU = np(UU, pU, aU, (pU => 0 === Dp(UU.rect, pU.rect, aU).gap));
        return null !== cU && void 0 !== cU ? cU : EU
      },
      Kp = (UU, pU, aU) => {
        let EU = null,
          cU = 1 / 0;
        for (const XU of pU) {
          if (!XU.visible || aU && !aU(XU)) continue;
          const pU = dp(XU.rect),
            dU = Math.hypot(pU.x - UU.x, pU.y - UU.y);
          dU < cU && (EU = XU, cU = dU)
        }
        return EU
      },
      Vp = UU => {
        const {
          rect: pU,
          clip: aU
        } = UU;
        if (!aU) return pU;
        const EU = Math.max(pU.left, aU.left),
          cU = Math.max(pU.top, aU.top);
        return {
          left: EU,
          top: cU,
          width: Math.min(pU.left + pU.width, aU.left + aU.width) - EU,
          height: Math.min(pU.top + pU.height, aU.top + aU.height) - cU
        }
      },
      bp = (UU, pU) => pU.x >= UU.left && pU.x < UU.left + UU.width && pU.y >= UU.top && pU.y < UU.top + UU.height,
      Cp = (UU, pU) => {
        let aU = null,
          EU = 1 / 0;
        for (const cU of pU) {
          const pU = Vp(cU);
          (cU.visible || cU.clip) && bp(pU, UU) && (pU.width * pU.height < EU && (aU = cU, EU = pU.width * pU.height))
        }
        return aU
      },
      rp = (UU, pU, aU) => {
        var EU;
        const cU = {
          key: "",
          rect: {
            left: UU.x,
            top: UU.y,
            width: 0,
            height: 0
          },
          panel: "",
          scrollGroup: null,
          visible: !0,
          clip: null
        };
        return null !== (EU = Mp(cU, pU, aU)) && void 0 !== EU ? EU : Kp(UU, pU)
      },
      Tp = (UU, pU, aU, EU) => "hybrid" !== UU ? "cursor" === UU : !EU && (pU || aU),
      fp = UU => {
        let pU = null;
        for (const aU of UU) {
          if (!aU.visible) continue;
          if (!pU) {
            pU = aU;
            continue
          }
          const UU = Math.min(pU.rect.height, aU.rect.height) / 2,
            EU = aU.rect.top - pU.rect.top;
          (EU < -UU || Math.abs(EU) <= UU && aU.rect.left < pU.rect.left) && (pU = aU)
        }
        return pU
      },
      Wp = function(UU, pU) {
        const aU = UU.find((UU => UU.visible && pU(UU)));
        if (aU) return aU;
        for (var EU = arguments.length, cU = new Array(EU > 2 ? EU - 2 : 0), XU = 2; XU < EU; XU++) cU[XU - 2] = arguments[XU];
        for (const dU of cU) {
          const pU = fp(UU.filter(dU));
          if (pU) return pU
        }
        return fp(UU)
      },
      qp = (UU, pU) => {
        const aU = [];
        for (const cU of UU) cU.visible && !aU.includes(cU.panel) && aU.push(cU.panel);
        const EU = UU => {
          const EU = pU.indexOf(UU);
          return -1 === EU ? pU.length + aU.indexOf(UU) : EU
        };
        return aU.sort(((UU, pU) => EU(UU) - EU(pU)))
      },
      lp = (UU, pU, aU, EU) => {
        if (null === UU.scrollGroup) return null;
        const cU = dp(UU.rect),
          XU = cU.x,
          dU = cU.y + ("Down" === aU ? EU : -EU);
        let HU = null,
          sU = 1 / 0;
        for (const hU of pU) {
          if (hU.scrollGroup !== UU.scrollGroup || hU.key === UU.key) continue;
          const pU = dp(hU.rect);
          if ("Down" === aU ? pU.y <= cU.y : pU.y >= cU.y) continue;
          const EU = Math.hypot(pU.x - XU, pU.y - dU);
          EU < sU && (HU = hU, sU = EU)
        }
        return HU
      },
      Rp = (UU, pU, aU, EU, cU) => {
        const XU = cU % pU,
          dU = Math.floor(cU / pU);
        return {
          left: UU.left + XU * aU,
          top: UU.top + dU * EU,
          width: UU.width,
          height: UU.height
        }
      },
      Fp = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Pp = ".LazyLoadedItemWrapper",
      Ip = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Zp = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      xp = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      zp = UU => UU.hasAttribute("data-inven-idx") ? "slot" : UU.hasAttribute("data-recipe-key") ? "recipe" : UU.hasAttribute("data-craft-ingredient") || (0, oU.v)(UU) ? "info" : (0, jU.I)(UU) ? "textField" : "button",
      Bp = (UU, pU) => "slot" === pU ? Number(UU.getAttribute("data-inven-idx")) : null,
      Yp = UU => UU.matches(Pp) ? UU.querySelector(Ip) : UU,
      Np = UU => {
        var pU, aU;
        return {
          element: UU,
          recipe: null !== (pU = UU && (null === (aU = Yp(UU)) || void 0 === aU ? void 0 : aU.getAttribute("data-recipe-key"))) && void 0 !== pU ? pU : null
        }
      },
      Lp = UU => {
        const pU = Yp(UU);
        if (!pU) return {
          kind: "pending",
          idx: null
        };
        const aU = zp(pU);
        return {
          kind: aU,
          idx: Bp(pU, aU)
        }
      },
      Gp = UU => {
        const pU = [];
        for (const [aU, EU] of Zp) {
          UU.matches(EU) && pU.push([aU, UU]);
          for (const cU of UU.querySelectorAll(EU)) pU.push([aU, cU])
        }
        return pU
      },
      Sp = (UU, pU) => {
        for (const [aU, EU] of UU)
          if (EU.contains(pU)) return aU;
        return "other"
      },
      ip = (UU, pU, aU, EU, cU, XU, dU, HU) => {
        var sU;
        const hU = UU.children,
          DU = Up(hU[0].getBoundingClientRect()),
          vU = [{
            element: hU[0],
            rect: DU
          }];
        if (XU.push(vU[0]), 0 === DU.width || 0 === DU.height) return;
        let AU = 1;
        for (; AU < hU.length && Math.abs(hU[AU].getBoundingClientRect().top - DU.top) < 1;) AU++;
        const nU = UU => {
            const pU = {
              element: hU[UU],
              rect: Up(hU[UU].getBoundingClientRect())
            };
            return XU.push(pU), vU.push(pU), pU.rect
          },
          MU = AU > 1 ? nU(1).left - DU.left : DU.width,
          KU = hU.length > AU ? nU(AU).top - DU.top : DU.height,
          VU = dU.find(UU, pU);
        let bU = null;
        if (VU) {
          var CU;
          const {
            container: UU,
            box: pU
          } = VU;
          bU = null !== (CU = HU.get(UU)) && void 0 !== CU ? CU : null, bU || (bU = {
            top: UU.scrollTop,
            left: UU.scrollLeft,
            box: pU,
            viewport: EU,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, HU.set(UU, bU)), bU.probes.push(...vU)
        }
        const rU = cU.length;
        for (let qU = 0; qU < hU.length; qU++) {
          var TU, fU, WU;
          const UU = hU[qU],
            pU = Rp(DU, AU, MU, KU, qU),
            XU = UU.firstElementChild ? UU.querySelector(Ip) : null,
            dU = XU ? zp(XU) : "pending";
          cU.push({
            key: OU(UU),
            rect: pU,
            panel: aU,
            scrollGroup: null !== (TU = null === VU || void 0 === VU ? void 0 : VU.group) && void 0 !== TU ? TU : null,
            visible: Ep(pU, EU, null === VU || void 0 === VU ? void 0 : VU.box),
            clip: null !== (fU = null === VU || void 0 === VU ? void 0 : VU.box) && void 0 !== fU ? fU : null,
            element: UU,
            kind: dU,
            idx: XU ? Bp(XU, dU) : null,
            scrollContainer: null !== (WU = null === VU || void 0 === VU ? void 0 : VU.container) && void 0 !== WU ? WU : null
          })
        }
        null === (sU = bU) || void 0 === sU || sU.targets.push(...cU.slice(rU))
      },
      jp = () => {
        const UU = [],
          pU = [];
        let aU = !1;
        const EU = {
            width: window.innerWidth,
            height: window.innerHeight
          },
          cU = new Map,
          XU = new gU(pU);
        for (const vU of document.querySelectorAll(Fp)) {
          const DU = Gp(vU);
          aU ||= null !== vU.querySelector(".CreativeCategoryTab");
          for (const aU of vU.querySelectorAll(`${Pp}:first-child`)) {
            const dU = aU.parentElement;
            ip(dU, vU, Sp(DU, dU), EU, UU, pU, XU, cU)
          }
          for (const aU of vU.querySelectorAll(Ip)) {
            var dU, HU, sU, hU;
            if (aU.closest(Pp) || aU.closest("[data-pad-ignore]")) continue;
            const AU = null === (dU = aU.parentElement) || void 0 === dU ? void 0 : dU.closest(Ip);
            if (AU && vU.contains(AU)) continue;
            const nU = zp(aU),
              MU = Bp(aU, nU);
            if (-1 === MU) continue;
            const KU = Up(aU.getBoundingClientRect());
            pU.push({
              element: aU,
              rect: KU
            });
            const VU = XU.findForParent(aU.parentElement, vU),
              bU = VU && !cU.has(VU.container) ? VU : null;
            (bU ? pp(KU) : ap(KU, EU)) && UU.push({
              key: OU(aU),
              rect: KU,
              panel: Sp(DU, aU),
              scrollGroup: null !== (HU = null === bU || void 0 === bU ? void 0 : bU.group) && void 0 !== HU ? HU : null,
              visible: Ep(KU, EU, null === bU || void 0 === bU ? void 0 : bU.box),
              clip: null !== (sU = null === bU || void 0 === bU ? void 0 : bU.box) && void 0 !== sU ? sU : null,
              element: aU,
              kind: nU,
              idx: MU,
              scrollContainer: null !== (hU = null === bU || void 0 === bU ? void 0 : bU.container) && void 0 !== hU ? hU : null
            })
          }
        }
        for (const [vU, AU] of cU) AU.holdsOthers = pU.some((UU => UU.element !== vU && vU.contains(UU.element) && !UU.element.closest(Pp)));
        const DU = new Map;
        for (const vU of UU) DU.set(vU.element, vU);
        return {
          targets: UU,
          byElement: DU,
          hasCategories: aU,
          probes: pU,
          scrollers: cU
        }
      },
      ep = UU => UU instanceof Element && null !== UU.closest(Pp),
      Qp = UU => null !== UU.scrollContainer && ep(UU.element);
    class tp {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(UU, pU, aU, EU) {
        this.latched = {
          source: UU,
          focusKey: pU,
          sinceMs: aU,
          hold: {
            id: ++this.presses,
            holdMs: EU
          }
        }
      }
      update(UU, pU, aU) {
        const EU = this.latched;
        return EU ? UU && pU === EU.focusKey ? aU - EU.sinceMs < EU.hold.holdMs ? null : (this.latched = null, EU.source) : (this.latched = null, null) : null
      }
      getHold() {
        var UU, pU;
        return null !== (UU = null === (pU = this.latched) || void 0 === pU ? void 0 : pU.hold) && void 0 !== UU ? UU : null
      }
      reset() {
        this.latched = null
      }
    }
    const Jp = (UU, pU, aU) => "held" === UU.kind ? pU : !pU && aU(UU.idx);
    var yp = aU(13760);
    const kp = {
        kind: "none"
      },
      op = UU => ({
        x: UU.clientX,
        y: UU.clientY
      }),
      gp = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16),
      mp = (UU, pU) => {
        if (!pU) return {
          clientX: UU.left + UU.width - 10,
          clientY: UU.top + UU.height / 2 - 10
        };
        const aU = gp();
        return {
          clientX: UU.left + UU.width / 2 - aU,
          clientY: UU.top + UU.height / 2 - aU
        }
      },
      wp = (UU, pU) => {
        const aU = pU ? gp() : 0;
        return {
          clientX: UU.x - aU,
          clientY: UU.y - aU
        }
      };
    class Op {
      constructor() {
        this.hovered = kp, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(UU, pU, aU, EU, cU) {
        const XU = null !== pU ? {
            kind: "slot",
            idx: pU
          } : aU ? {
            kind: "element",
            element: aU
          } : kp,
          dU = `${cU}|${Math.round(EU.clientX)},${Math.round(EU.clientY)}`,
          HU = (sU = this.hovered, hU = XU, "slot" === sU.kind && "slot" === hU.kind ? sU.idx === hU.idx : "element" === sU.kind && "element" === hU.kind ? sU.element === hU.element : sU.kind === hU.kind);
        var sU, hU;
        if (HU && dU === this.signature) return;
        const DU = !HU || cU !== this.holding || "" === this.signature;
        this.signature = dU, this.holding = cU, this.lastPoint = EU;
        const vU = this.hovered;
        if (this.hovered = XU, "slot" === XU.kind) return this.leaveElement(vU, null, EU), void(DU ? UU.hover(XU.idx, EU) : UU.moveTo(EU));
        if (HU) return void("element" === XU.kind ? (0, jU.l)(XU.element, XU.element, op(EU)) : UU.hover(null, EU));
        UU.hover(null, EU);
        const AU = "element" === XU.kind ? XU.element : null;
        "element" === vU.kind ? (0, jU.l)(vU.element, AU, op(EU)) : AU && (0, jU.l)(null, AU, op(EU))
      }
      invalidate() {
        this.signature = ""
      }
      clear(UU) {
        const pU = this.hovered;
        this.hovered = kp, this.signature = "", "none" !== pU.kind && (this.leaveElement(pU, null, this.lastPoint), UU && "slot" === pU.kind && UU.hover(null, this.lastPoint))
      }
      leaveElement(UU, pU, aU) {
        "element" === UU.kind && (0, jU.l)(UU.element, pU, op(aU))
      }
    }
    const Ua = UU => {
      const pU = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
      if (0 === pU.length) return !1;
      const aU = pU.findIndex((UU => UU.classList.contains("Selected"))),
        EU = pU[Hp(aU, pU.length, UU)];
      return (0, jU.k)(EU, (0, jU.v)(EU)), !0
    };
    class pa {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(UU, pU) {
        IU(UU) && (this.lastTiltedMs = pU)
      }
      allowsClick(UU) {
        return UU - this.lastTiltedMs > 150
      }
    }
    class aa {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(UU) {
        return 0 !== (0, MU.l)(UU, .2).y
      }
      step(UU, pU, aU) {
        UU !== this.container && (this.container = UU, this.remainder = 0);
        const EU = ZU(pU, aU).y;
        if (0 === EU) return this.remainder = 0, !1;
        const cU = this.remainder + EU,
          XU = Math.trunc(cU);
        if (this.remainder = cU - XU, 0 === XU) return !1;
        const dU = UU.scrollTop;
        return UU.scrollTop = dU + XU, UU.scrollTop !== dU
      }
      current() {
        var UU;
        return null !== (UU = this.container) && void 0 !== UU && UU.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Ea = aU(13765);
    const ca = "[data-pad-inventory-default]",
      Xa = ".HotBarGameItemsContainer .InvenItem.Selected",
      da = {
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
      Ha = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      sa = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      ha = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Da = [...sa, ...ha],
      va = () => {
        return UU = (0, DU.l)("inventory"), !Da.map(DU.l).includes(UU) && !(0, MU.D)(UU);
        var UU
      },
      Aa = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      na = (UU, pU) => {
        var aU, EU, cU, XU, dU, HU;
        return UU.showing === pU.showing && UU.kind === pU.kind && UU.holding === pU.holding && UU.slotHasItem === pU.slotHasItem && (null === (aU = UU.pressHints) || void 0 === aU ? void 0 : aU.primary) === (null === (EU = pU.pressHints) || void 0 === EU ? void 0 : EU.primary) && (null === (cU = UU.pressHints) || void 0 === cU ? void 0 : cU.secondary) === (null === (XU = pU.pressHints) || void 0 === XU ? void 0 : XU.secondary) && (null === (dU = UU.pressHints) || void 0 === dU ? void 0 : dU.back) === (null === (HU = pU.pressHints) || void 0 === HU ? void 0 : HU.back) && UU.hasCategories === pU.hasCategories && UU.hasList === pU.hasList && UU.openButtonCloses === pU.openButtonCloses && UU.steppingSlots === pU.steppingSlots && UU.hotbarPicking === pU.hotbarPicking && UU.quickMoveToHotbar === pU.quickMoveToHotbar && UU.dropStackHold === pU.dropStackHold
      },
      Ma = (UU, pU) => {
        const aU = !(null === pU || void 0 === pU || !pU.isHolding());
        return Wp(UU, (UU => {
          const {
            element: pU
          } = UU;
          return pU.matches(ca) || null !== pU.querySelector(ca) || pU.matches(Xa)
        }), (UU => "slot" === UU.kind ? aU || null !== UU.idx && !(null === pU || void 0 === pU || !pU.hasItemAt(UU.idx)) : "recipe" === UU.kind || "pending" === UU.kind), (UU => "slot" === UU.kind || "button" === UU.kind))
      },
      Ka = (UU, pU) => {
        const aU = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
        return aU ? Ma(UU.filter((UU => aU.contains(UU.element))), pU) : null
      },
      Va = UU => {
        const pU = dp(UU);
        return {
          clientX: pU.x,
          clientY: pU.y
        }
      };
    class ba {
      constructor() {
        this.set = null, this.observer = new MutationObserver((UU => {
          UU.some((UU => !ep(UU.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = UU => {
          this.scrolled(UU.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = jp(), this.observer.disconnect();
          for (const UU of document.querySelectorAll(Fp)) this.observer.observe(UU, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(UU) {
        !this.set || UU instanceof Element && cp(this.set, UU) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((UU => {
          return pU = UU.rect, aU = UU.element.getBoundingClientRect(), !(pU.left === aU.left && pU.top === aU.top && pU.width === aU.width && pU.height === aU.height);
          var pU, aU
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Ca = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(MU.B.map((UU => [UU, (0, KU.b)(MU.C)]))), this.stickRepeat = new MU.b((0, KU.b)(MU.bb)), this.pageUpTimer = (0, KU.b)(MU.Y), this.pageDownTimer = (0, KU.b)(MU.Y), this.stickGate = new lU, this.pointer = null, this.activePress = null, this.dropLatch = new tp, this.scroller = new aa, this.scrollStickClick = new pa, this.hover = new Op, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new SU, this.targets = new ba, this.hasCategories = !1, this.wasShowing = !1, this.state = yp.c, this.isActive = () => (0, kU.g)(), this.isShowing = () => "inventory" === vU.d.getActiveConsumerName() && (0, nU.k)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, kU.c)()), (0, kU.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var UU;
            this.reopenSlotIdx = null !== (UU = this.focused ? Lp(this.focused).idx : null) && void 0 !== UU ? UU : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, kU.m)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = UU => {
            (0, HU.unstable_batchedUpdates)((() => {
              this.frame(UU)
            }))
          }, this.shouldBlockRealPointer = UU => UU.isTrusted && !(0, bU.r)(UU) && this.isShowing(), this.noteRealPointer = UU => {
            UU instanceof MouseEvent && UU.isTrusted && !(0, bU.r)(UU) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = UU.clientX, this.lastRealPointer.y = UU.clientY)
          }, this.wakePressActs = UU => {
            var pU;
            return UU === (0, DU.l)("inventoryClose") ? !(null !== (pU = (0, kU.c)()) && void 0 !== pU && pU.isHolding()) : !(UU !== (0, DU.l)("inventory") || !va()) || ((0, MU.D)(UU) ? this.isNavButton(UU) : ha.some((pU => (0, DU.l)(pU) === UU)))
          }
        }
        frame(UU) {
          var pU, aU, EU, cU, XU;
          const dU = (0, kU.c)();
          if (!(0, nU.k)()) return void(this.wasShowing && (this.endInteraction(dU), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), UU.wokeDevice && this.focusWakePointer(!(null === dU || void 0 === dU || !dU.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, AU.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const HU = performance.now();
          this.handleNavigation(UU, HU), this.handlePanels(UU), this.handlePaging(UU, HU), this.handleScroll(UU), this.handleButtons(UU, HU, dU), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const sU = this.ensureFocus(),
            hU = this.focusContext(dU);
          this.ring.show(sU);
          const vU = "slot" === hU.kind ? hU.idx : null,
            MU = null !== (pU = null === (aU = hU.actionElement) || void 0 === aU ? void 0 : aU.querySelector(".DoCraftItem")) && void 0 !== pU ? pU : hU.actionElement;
          this.pointer ? (this.hover.sync(dU, vU, MU, wp(this.pointer, hU.holding), hU.holding), QU.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: UU.isHeld((0, DU.l)("inventoryPrimary"))
          })) : sU && this.focused && this.hover.sync(dU, vU, MU, mp(sU, hU.holding), hU.holding), this.publishState({
            showing: !0,
            kind: hU.kind,
            holding: hU.holding,
            slotHasItem: hU.slotHasItem,
            pressHints: null !== (EU = null === (cU = hU.press) || void 0 === cU ? void 0 : cU.hints) && void 0 !== EU ? EU : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Qp(this.focusTarget),
            openButtonCloses: va(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === hU.kind && !(null === (XU = hU.actionElement) || void 0 === XU || !XU.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(UU) {
          var pU;
          const aU = (0, nU.d)();
          if (!aU) return;
          this.targets.revalidate();
          const EU = this.getTargets().targets;
          this.setFocus(null !== (pU = Cp(aU, EU)) && void 0 !== pU ? pU : UU ? Kp(aU, EU, (UU => {
            let {
              rect: pU
            } = UU;
            const EU = Math.max(pU.left - aU.x, 0, aU.x - (pU.left + pU.width)),
              cU = Math.max(pU.top - aU.y, 0, aU.y - (pU.top + pU.height));
            return Math.hypot(EU, cU) <= Math.min(pU.width, pU.height) / 2
          })) : null, !1), "cursor" === (0, AU.i)().inventoryNavigation && (this.pointer = {
            x: aU.x,
            y: aU.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const UU = this.lastRealPointer;
          if (!UU || "keyboardMouse" !== sU.e.get("activeInputDevice")) return;
          const pU = document.elementFromPoint(UU.x, UU.y);
          pU && (0, jU.l)(null, pU, UU)
        }
        endInteraction(UU) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const pU of this.dpadTimers.values()) pU.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(UU), this.ring.hide(), this.releasePointer(), this.publishState(yp.c)
        }
        getTargets() {
          const UU = this.targets.get();
          return this.hasCategories = UU.hasCategories, UU
        }
        currentTarget() {
          var UU;
          return this.focused && null !== (UU = this.getTargets().byElement.get(this.focused)) && void 0 !== UU ? UU : null
        }
        readFocusRect() {
          const UU = this.focused;
          if (null === UU || void 0 === UU || !UU.isConnected || !UU.closest(Fp)) return null;
          const pU = UU.getBoundingClientRect();
          return pU.width > 0 && pU.height > 0 ? {
            left: pU.left,
            top: pU.top,
            width: pU.width,
            height: pU.height
          } : null
        }
        ensureFocus() {
          const UU = this.readFocusRect();
          if (UU || this.pointer) return UU;
          const {
            targets: pU,
            byElement: aU
          } = this.getTargets();
          let EU = null,
            cU = !1;
          if (this.lastRect) EU = Kp(dp(this.lastRect), pU);
          else {
            var XU, dU;
            const UU = Ka(pU, (0, kU.c)()),
              HU = pU.find((UU => null !== UU.idx && UU.idx === this.reopenSlotIdx)),
              sU = document.querySelector(Xa);
            cU = null !== UU || void 0 !== HU, EU = null !== (XU = null !== (dU = null !== UU && void 0 !== UU ? UU : HU) && void 0 !== dU ? dU : sU && aU.get(sU)) && void 0 !== XU ? XU : fp(pU)
          }
          return this.setFocus(EU, cU), this.lastRect
        }
        setFocus(UU) {
          let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          UU && (this.focused = UU.element, this.focusTarget = UU, this.panelMemory.set(UU.panel, UU.element), pU && UU.scrollContainer && Xp(UU.element, UU.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, AU.i)().inventoryNavigation) {
              if (this.lastRect) {
                const UU = dp(this.lastRect);
                this.pointer = {
                  x: UU.x,
                  y: UU.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const UU = this.lastRect ? dp(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: UU.x,
            y: UU.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, QU.hide()
        }
        hoverAtPointer() {
          var UU;
          const pU = Cp(this.pointer, this.getTargets().targets);
          this.focusTarget = pU, (null === pU || void 0 === pU ? void 0 : pU.element) !== this.focused && (this.focused = null !== (UU = null === pU || void 0 === pU ? void 0 : pU.element) && void 0 !== UU ? UU : null, pU && (this.panelMemory.set(pU.panel, pU.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(UU, pU) {
          const aU = this.focusTarget,
            EU = aU && (0, AU.i)().cursorMagnetism ? dp(Vp(aU)) : null;
          this.pointer = PU(this.pointer, {
            stick: UU.leftStick,
            moveDeadzone: (0, AU.i)().moveDeadzone,
            dpad: pU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, AU.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: EU
            }
          })
        }
        move(UU) {
          this.targets.revalidate();
          const pU = this.currentTarget();
          pU && this.setFocus(Mp(pU, this.getTargets().targets, UU))
        }
        step(UU) {
          const pU = this.pointer;
          if (pU && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(rp(pU, this.getTargets().targets, UU));
          this.move(UU)
        }
        isNavButton(UU) {
          return !sa.some((pU => (0, DU.l)(pU) === UU)) && !(UU === (0, DU.l)("inventory") && va())
        }
        handleNavigation(UU, pU) {
          const aU = (0, AU.i)().inventoryNavigation,
            EU = {
              x: 0,
              y: 0
            };
          let cU = null;
          for (const sU of MU.B) {
            const XU = this.isNavButton(sU) && UU.isHeld(sU);
            XU && (EU.x += da[sU].x, EU.y += da[sU].y), this.dpadTimers.get(sU).update(XU, pU) && "cursor" !== aU && (cU ??= sU)
          }
          const XU = this.stickGate.update(UU.leftStick, (0, AU.i)().moveDeadzone);
          if (cU && (this.step(cU), this.stickGate.lock()), "slot" !== aU) {
            return Tp(aU, null !== this.pointer, XU, null !== cU) && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(UU, "cursor" === aU ? EU : {
              x: 0,
              y: 0
            }))
          }
          const dU = (0, MU.l)(UU.leftStick, (0, AU.i)().moveDeadzone),
            HU = this.stickRepeat.update(XU ? (0, MU.cb)(dU) : null, pU);
          HU && this.move(HU)
        }
        applyCategoryPlace() {
          const UU = this.placeAfterCategory;
          if (!UU) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const pU = Kp(dp(UU.rect), this.getTargets().targets, (pU => pU.scrollGroup === UU.scrollGroup));
          this.setFocus(pU, !1)
        }
        applyFocusRequest() {
          const UU = (0, kU.m)();
          UU && (this.targets.invalidate(), this.setFocus((0, kU.b)(this.getTargets().targets, UU)))
        }
        handlePanels(UU) {
          var pU, aU, EU;
          const cU = UU.wasPressed((0, DU.l)("inventoryPanelPrevious")),
            XU = UU.wasPressed((0, DU.l)("inventoryPanelNext"));
          if (!cU && !XU) return;
          const {
            targets: dU
          } = this.getTargets(), HU = (sU = qp(dU, xp), hU = null !== (pU = null === (aU = this.focusTarget) || void 0 === aU ? void 0 : aU.panel) && void 0 !== pU ? pU : null, vU = XU ? 1 : -1, 0 === sU.length ? null : sU[Hp(null === hU ? -1 : sU.indexOf(hU), sU.length, vU)]);
          var sU, hU, vU;
          if (null === HU) return;
          const AU = this.panelMemory.get(HU),
            nU = dU.filter((UU => UU.panel === HU)),
            MU = null !== (EU = nU.find((UU => UU.element === AU && UU.visible))) && void 0 !== EU ? EU : Ma(nU, (0, kU.c)());
          this.setFocus(MU)
        }
        handlePaging(UU, pU) {
          const aU = (0, DU.l)("menuPageUp"),
            EU = (0, DU.l)("menuPageDown"),
            cU = this.pageUpTimer.update(UU.isHeld(aU), pU),
            XU = this.pageDownTimer.update(UU.isHeld(EU), pU);
          if (!cU && !XU) return;
          const dU = XU ? 1 : -1;
          if (!UU.wasPressed(XU ? EU : aU) && this.hasCategories) return;
          if (Ua(dU)) {
            var HU, sU;
            this.targets.invalidate();
            const UU = null !== (HU = null === (sU = this.focusTarget) || void 0 === sU ? void 0 : sU.scrollGroup) && void 0 !== HU ? HU : null,
              pU = this.readFocusRect();
            return void(this.placeAfterCategory = null !== UU && pU && !this.pointer ? {
              rect: pU,
              scrollGroup: UU
            } : null)
          }
          const {
            targets: hU
          } = this.getTargets(), vU = this.currentTarget(), AU = vU && Qp(vU) ? vU : hU.find((UU => Qp(UU) && UU.visible));
          if (!AU) return;
          const nU = lp(AU, hU, dU > 0 ? "Down" : "Up", AU.scrollContainer.clientHeight);
          this.setFocus(null !== nU && void 0 !== nU ? nU : AU)
        }
        handleScroll(UU) {
          var pU, aU, EU, cU, XU, dU;
          if (!this.scroller.isScrolling(UU.rightStick)) return void this.scroller.reset();
          const {
            targets: HU
          } = this.getTargets(), sU = this.pointer, hU = !sU && this.focusTarget && Qp(this.focusTarget) ? this.focusTarget.scrollContainer : null, DU = sU && (null === (pU = HU.find((UU => UU.clip && bp(UU.clip, sU)))) || void 0 === pU ? void 0 : pU.scrollContainer), vU = null !== (aU = null !== (EU = null !== (cU = this.scroller.current()) && void 0 !== cU ? cU : DU) && void 0 !== EU ? EU : hU) && void 0 !== aU ? aU : null === (XU = HU.find(Qp)) || void 0 === XU ? void 0 : XU.scrollContainer;
          if (!vU || !this.scroller.step(vU, UU.rightStick, UU.dtMs)) return;
          this.targets.scrolled(vU);
          const AU = sU || (null === (dU = this.focusTarget) || void 0 === dU ? void 0 : dU.scrollContainer) !== vU ? null : this.readFocusRect();
          if (!AU) return;
          const nU = (0, xU.l)(vU),
            MU = dp(AU);
          if (MU.y < nU.top || MU.y > nU.bottom) {
            const UU = this.focusTarget.scrollGroup,
              pU = Kp(MU, this.getTargets().targets, (pU => pU.scrollGroup === UU));
            this.setFocus(pU, !1)
          }
        }
        focusContext(UU) {
          const {
            kind: pU,
            idx: aU
          } = this.focused ? Lp(this.focused) : {
            kind: null,
            idx: null
          }, EU = this.focused ? Yp(this.focused) : null, cU = EU ? (0, Ea.e)(EU) : null;
          return {
            kind: pU,
            idx: aU,
            actionElement: EU,
            press: cU,
            hasPress: null !== cU,
            hasBack: !(null === cU || void 0 === cU || !cU.back),
            holding: UU.isHolding(),
            slotHasItem: null !== aU && UU.hasItemAt(aU)
          }
        }
        handleButtons(UU, pU, aU) {
          var EU, cU;
          if (!this.activePress || UU.isHeld(this.activePress.button) && (EU = this.activePress.target, cU = this.focused, null !== EU.recipe ? Np(cU).recipe === EU.recipe : cU === EU.element) || this.releasePress(), this.scrollStickClick.update(UU.rightStick, pU), !this.handleHotbarPick(UU, aU)) {
            for (const [EU, cU] of Ha) {
              const XU = (0, DU.l)(cU);
              if (!UU.wasPressed(XU) || "openButton" === EU && !va()) continue;
              if ("RS" === XU && !this.scrollStickClick.allowsClick(pU)) continue;
              const dU = this.focusContext(aU),
                HU = JU(EU, dU);
              HU && this.runIntent(HU, dU, XU, aU)
            }
            this.handleDrop(UU, pU, aU)
          }
        }
        handleHotbarPick(UU, pU) {
          const aU = this.hotbarPick;
          if (!aU) return !1;
          const EU = UU.wasPressed((0, DU.l)("inventoryPrimary")) || UU.wasPressed((0, DU.l)("inventoryHotbarSwap"));
          if (!EU && !UU.wasPressed((0, DU.l)("inventoryClose")) && !pU.isHolding()) return !(UU.wasPressed((0, DU.l)("inventory")) && va());
          const cU = this.focusTarget;
          EU && "hotbar" === (null === cU || void 0 === cU ? void 0 : cU.panel) && null !== cU.idx && cU.idx !== aU.idx && (pU.swapWithHotbar(cU.idx, aU.idx), this.afterAction()), this.hotbarPick = null;
          const XU = aU.element.isConnected ? this.getTargets().byElement.get(aU.element) : void 0;
          return XU && this.setFocus(XU), !0
        }
        startHotbarPick(UU) {
          var pU;
          const {
            targets: aU,
            byElement: EU
          } = this.getTargets(), cU = document.querySelector(Xa), XU = null !== (pU = cU && EU.get(cU)) && void 0 !== pU ? pU : aU.find((UU => "hotbar" === UU.panel));
          XU && this.focused && (this.hotbarPick = {
            idx: UU,
            element: this.focused
          }, this.setFocus(XU))
        }
        focusKey() {
          return this.focused ? OU(this.focused) : null
        }
        handleDrop(UU, pU, aU) {
          const EU = (0, DU.l)("inventoryDrop");
          if (UU.wasPressed(EU)) {
            const UU = (cU = this.focusContext(aU)).holding ? {
              kind: "held"
            } : "slot" === cU.kind && cU.slotHasItem && null !== cU.idx ? {
              kind: "slot",
              idx: cU.idx
            } : null;
            return void(UU && (this.dropFrom(UU, !1, aU), this.dropLatch.press(UU, this.focusKey(), pU, VU.b[(0, AU.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var cU;
          const XU = this.dropLatch.update(UU.isHeld(EU), this.focusKey(), pU);
          XU && Jp(XU, aU.isHolding(), aU.hasItemAt) && (this.dropFrom(XU, !0, aU), this.afterAction())
        }
        dropFrom(UU, pU, aU) {
          "held" === UU.kind ? aU.dropHeld(pU, this.slotPoint()) : aU.dropSlot(UU.idx, pU)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? Va(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(UU, pU, aU, EU) {
          const cU = pU.idx,
            XU = pU.actionElement;
          switch (XU && Aa.has(UU) && (0, bU.w)(XU), UU) {
            case "slotPrimary":
              EU.primary(cU, this.slotPoint());
              break;
            case "slotSecondary":
              EU.secondary(cU, this.slotPoint());
              break;
            case "slotQuickMove":
              EU.quickMove(cU, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(cU);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(pU.press, "pressPrimary" === UU ? "primary" : "secondary", aU);
              break;
            case "click":
              (0, jU.k)(XU, (0, jU.v)(XU));
              break;
            case "openKeyboard":
              (0, jU.I)(XU) && (0, jU.H)(XU);
              break;
            case "pressBack":
              pU.press.back();
              break;
            case "cancel":
              EU.cancel();
              break;
            case "close":
              return this.releasePress(), void EU.close()
          }
          this.afterAction()
        }
        startPress(UU, pU, aU) {
          this.releasePress(), UU.press(pU) && (this.activePress = {
            handlers: UU,
            button: aU,
            target: Np(this.focused)
          })
        }
        releasePress() {
          var UU, pU, aU;
          null === (UU = this.activePress) || void 0 === UU || null === (pU = (aU = UU.handlers).release) || void 0 === pU || pU.call(aU), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(UU) {
          na(UU, this.state) || (this.state = UU, hU.n.Ov(yp.g, UU))
        }
      },
      ra = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"],
      Ta = () => {
        const UU = vU.d.register({
            name: "inventory",
            isActive: Ca.isActive,
            onFrame: Ca.onFrame,
            onDeactivate: Ca.onDeactivate,
            wakePressActs: Ca.wakePressActs
          }),
          pU = UU => {
            Ca.noteRealPointer(UU), Ca.shouldBlockRealPointer(UU) && UU.stopPropagation()
          };
        for (const dU of ra) window.addEventListener(dU, pU, !0);
        const aU = (0, kU.h)((() => {
            "inventory" !== vU.d.getActiveConsumerName() && Ca.forgetSurface()
          })),
          EU = UU => {
            const pU = UU.target;
            (0, nU.k)() && (0, tU.h)(pU) && pU.closest(Fp) && (0, kU.g)() && (0, kU.l)(pU)
          };
        document.addEventListener("focusout", EU, !0);
        const {
          invalidate: cU,
          onScroll: XU
        } = Ca.targets;
        return document.addEventListener("scroll", XU, !0), window.addEventListener("resize", cU), () => {
          UU(), aU();
          for (const UU of ra) window.removeEventListener(UU, pU, !0);
          document.removeEventListener("scroll", XU, !0), document.removeEventListener("focusout", EU, !0), window.removeEventListener("resize", cU), Ca.targets.disconnect()
        }
      };
    var fa = aU(13767),
      Wa = aU(2362),
      qa = aU(467),
      la = aU(2231),
      Ra = aU(1428),
      Fa = aU(1436),
      Pa = aU(2791),
      Ia = aU(5174),
      Za = aU(5128),
      xa = aU(13240);
    const za = "[data-pad-secondary]",
      Ba = UU => UU instanceof HTMLElement && (0, oU.p)(UU) && !(0, oU.v)(UU),
      ua = UU => {
        const pU = UU.querySelector(za);
        if (pU && Ba(pU)) return pU;
        for (const cU of null !== (aU = null === (EU = UU.parentElement) || void 0 === EU ? void 0 : EU.children) && void 0 !== aU ? aU : []) {
          var aU, EU;
          if (cU !== UU && cU.matches(za) && Ba(cU)) return cU
        }
        return null
      },
      Ya = (UU, pU, aU, EU) => Math.max(0, Math.max(UU, aU) - Math.min(pU, EU)),
      Na = (UU, pU, aU, EU) => Math.max(0, Math.min(pU, EU) - Math.max(UU, aU)),
      La = (UU, pU, aU) => {
        const EU = (UU.left + UU.right) / 2,
          cU = (UU.top + UU.bottom) / 2,
          XU = (pU.left + pU.right) / 2,
          dU = (pU.top + pU.bottom) / 2;
        if ("Left" === aU || "Right" === aU) {
          const HU = "Right" === aU ? 1 : -1;
          return {
            forwardGap: "Right" === aU ? pU.left - UU.right : UU.left - pU.right,
            centreForward: (XU - EU) * HU,
            sidewaysGap: Ya(UU.top, UU.bottom, pU.top, pU.bottom),
            sidewaysOverlap: Na(UU.top, UU.bottom, pU.top, pU.bottom),
            centreSideways: Math.abs(dU - cU),
            startSideways: Math.abs(pU.top - UU.top),
            fromSidewaysSize: UU.bottom - UU.top,
            toSidewaysSize: pU.bottom - pU.top,
            toLength: pU.right - pU.left
          }
        }
        const HU = "Down" === aU ? 1 : -1;
        return {
          forwardGap: "Down" === aU ? pU.top - UU.bottom : UU.top - pU.bottom,
          centreForward: (dU - cU) * HU,
          sidewaysGap: Ya(UU.left, UU.right, pU.left, pU.right),
          sidewaysOverlap: Na(UU.left, UU.right, pU.left, pU.right),
          centreSideways: Math.abs(XU - EU),
          startSideways: Math.abs(pU.left - UU.left),
          fromSidewaysSize: UU.right - UU.left,
          toSidewaysSize: pU.right - pU.left,
          toLength: pU.bottom - pU.top
        }
      },
      Ga = UU => UU.centreForward > .5 && UU.forwardGap >= -UU.toLength / 2,
      Sa = UU => {
        const pU = UU.sidewaysOverlap > 0 ? 0 : 2 * UU.fromSidewaysSize,
          aU = UU.fromSidewaysSize > 1.5 * UU.toSidewaysSize ? UU.startSideways : UU.centreSideways;
        return Math.max(0, UU.forwardGap) + 3 * UU.sidewaysGap + pU + .1 * aU
      },
      ia = (UU, pU, aU) => {
        const EU = La(UU, pU, aU);
        if (!Ga(EU)) return null;
        const cU = Math.max(0, EU.forwardGap);
        return EU.sidewaysOverlap <= 0 && EU.sidewaysGap > 2 * (cU + 1) ? null : Sa(EU)
      },
      ja = (UU, pU, aU) => {
        const EU = "Left" === aU || "Right" === aU,
          cU = EU ? Na(UU.top, UU.bottom, pU.top, pU.bottom) : Na(UU.left, UU.right, pU.left, pU.right),
          XU = EU ? Math.min(UU.bottom - UU.top, pU.bottom - pU.top) : Math.min(UU.right - UU.left, pU.right - pU.left);
        return cU > 0 && cU >= XU / 2
      },
      ea = (UU, pU) => Na(UU.top, UU.bottom, pU.top, pU.bottom) > 0 || pU.bottom - pU.top > pU.right - pU.left,
      Qa = (UU, pU, aU, EU, cU, XU) => {
        const dU = cU ? Ja(UU, pU, aU, cU) : new Set,
          HU = ka(UU, pU, aU, dU);
        return HU < 0 && dU.size > 0 && XU ? ta(UU, pU, aU, XU) : EU && HU >= 0 ? ya(UU, pU, aU, EU, HU, dU) : HU
      },
      ta = (UU, pU, aU, EU) => {
        const cU = new Set,
          XU = ka(UU, pU, "Up", cU) >= 0,
          dU = ka(UU, pU, "Down", cU) >= 0,
          HU = new Set;
        return pU.forEach(((pU, aU) => {
          const cU = pU.top + pU.bottom < UU.top + UU.bottom;
          EU[aU] && !(cU ? XU : dU) || HU.add(aU)
        })), ka(UU, pU, aU, HU)
      },
      Ja = (UU, pU, aU, EU) => {
        const cU = new Set;
        return "Left" !== aU && "Right" !== aU || pU.forEach(((pU, aU) => {
          EU[aU] && Na(UU.top, UU.bottom, pU.top, pU.bottom) <= 0 && cU.add(aU)
        })), cU
      },
      ya = (UU, pU, aU, EU, cU, XU) => {
        const dU = La(UU, pU[cU], aU).forwardGap;
        let HU = cU,
          sU = EU[cU],
          hU = 1 / 0;
        return pU.forEach(((pU, DU) => {
          const vU = EU[DU];
          if (XU.has(DU) || vU < sU || vU === sU && HU === cU) return;
          const AU = La(UU, pU, aU);
          if (!Ga(AU) || AU.forwardGap < 0 || AU.forwardGap >= dU) return;
          const nU = Sa(AU);
          (vU > sU || nU < hU) && (HU = DU, sU = vU, hU = nU)
        })), HU
      },
      ka = (UU, pU, aU, EU) => {
        let cU = -1,
          XU = 1 / 0;
        if (pU.forEach(((pU, dU) => {
            const HU = ia(UU, pU, aU);
            null !== HU && HU < XU && !EU.has(dU) && (XU = HU, cU = dU)
          })), cU < 0) return -1;
        const dU = pU[cU],
          HU = La(UU, dU, aU).forwardGap;
        let sU = HU,
          hU = cU;
        return pU.forEach(((pU, XU) => {
          if (XU === cU || EU.has(XU) || !ja(pU, dU, aU)) return;
          const DU = La(UU, pU, aU);
          Ga(DU) && DU.forwardGap + DU.toLength <= HU + 1 && DU.forwardGap < sU && (sU = DU.forwardGap, hU = XU)
        })), hU
      },
      oa = (UU, pU) => {
        let aU = -1,
          EU = 1 / 0;
        return pU.forEach(((pU, cU) => {
          const XU = Math.max(pU.left - UU.x, 0, UU.x - pU.right),
            dU = Math.max(pU.top - UU.y, 0, UU.y - pU.bottom),
            HU = Math.hypot(XU, dU);
          HU < EU && (EU = HU, aU = cU)
        })), aU
      },
      ga = (UU, pU) => {
        const aU = Math.min(UU.bottom - UU.top, pU.bottom - pU.top) / 2;
        return Math.abs(UU.top - pU.top) > aU ? UU.top - pU.top : UU.left - pU.left
      },
      ma = UU => {
        let pU = -1;
        for (let aU = 0; aU < UU.length; aU++)(pU < 0 || ga(UU[aU], UU[pU]) < 0) && (pU = aU);
        return pU
      };
    var wa = aU(2372),
      Oa = aU(13773),
      UE = aU(13779);
    const pE = UU => {
        if ("death" !== UU || "inGame" !== sU.e.get("gameState") || "off" === (0, AU.i)().quickChat || null === (0, wa.c)()) return !1;
        const pU = (0, DU.l)("chat");
        return pU !== (0, DU.l)("menuConfirm") && pU !== (0, DU.l)("menuBack")
      },
      aE = new Oa.c,
      EE = (UU, pU) => {
        const aU = (0, DU.l)("chat");
        if (!pE(pU) || !UU.isHeld(aU)) return aE.release(), !1;
        return "hold" === aE.update(UU.wasPressed(aU), UU.isHeld(aU), performance.now(), VU.b[(0, AU.i)().tapHoldTime].wheelMs) && (vU.d.consumeButton(aU), hU.n.Ov(UE.o), !0)
      };
    var cE = aU(7449),
      XE = aU(13782),
      dE = aU(13787);
    const HE = UU => {
        let pU = null;
        for (const aU of UU.querySelectorAll("[data-pad-tabs]"))(0, oU.p)(aU) && (!pU || Number(aU.dataset.padTabs) < Number(pU.dataset.padTabs)) && (pU = aU);
        return pU
      },
      sE = (UU, pU) => {
        if (0 === UU.length) return null;
        const aU = UU.findIndex((UU => "true" === UU.dataset.padSelected));
        return aU < 0 ? pU > 0 ? UU[0] : UU[UU.length - 1] : UU[(aU + pU + UU.length) % UU.length]
      },
      hE = (UU, pU) => {
        const aU = pU => UU.getEnabledCandidates(pU).filter((UU => !UU.closest("[data-pad-tabs]")));
        for (const EU of (0, oU.i)(pU)) {
          const UU = aU(EU);
          if (UU.length > 0) return UU
        }
        return aU(pU)
      },
      DE = (UU, pU, aU, EU) => {
        UU.focusWhenFound((() => {
          const cU = UU.pickInitial(pU);
          if (cU && !aU.has(cU) && (null === EU || void 0 === EU || !EU.contains(cU))) return cU;
          const XU = hE(UU, pU).filter((UU => !aU.has(UU))),
            dU = ma(XU.map((UU => UU.getBoundingClientRect())));
          return dU >= 0 ? XU[dU] : null
        }), 3e3)
      },
      vE = (UU, pU, aU, EU) => {
        var cU;
        const XU = [...aU.querySelectorAll("[data-pad-tab]")].filter((UU => (0, oU.p)(UU) && !(0, oU.v)(UU))),
          dU = sE(XU, EU);
        if (!dU) return;
        const HU = null !== (cU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== cU ? cU : null,
          sU = !(null === HU || void 0 === HU || !HU.isConnected) && aU.contains(HU),
          hU = UU && !sU ? new Set(UU.getEnabledCandidates(pU)) : null;
        (0, jU.d)(dU), UU && (hU ? DE(UU, pU, hU, aU) : UU.setFocus(dU, {
          byUser: !0
        }))
      },
      AE = UU => {
        var pU;
        const aU = (0, xU.l)(null !== (pU = (0, xU.g)(UU, "x")) && void 0 !== pU ? pU : UU),
          EU = (0, oU.f)(UU).filter((UU => !(0, oU.v)(UU))),
          cU = EU.filter((UU => (0, xU.u)(UU.getBoundingClientRect(), aU)));
        return (cU.length > 0 ? cU : EU).sort(((UU, pU) => ga(UU.getBoundingClientRect(), pU.getBoundingClientRect())))
      },
      nE = (UU, pU, aU) => {
        const EU = [...pU.querySelectorAll("[data-pad-row]")].filter(oU.p),
          cU = UU.getFocused(),
          XU = cU ? EU.findIndex((UU => UU.contains(cU))) : -1;
        let dU = 0,
          HU = aU > 0 ? 0 : EU.length - 1;
        if (XU >= 0 && cU) dU = Math.max(0, AE(EU[XU]).indexOf(cU)), HU = XU + aU;
        else if (cU) {
          const UU = cU.getBoundingClientRect(),
            pU = EU.map((pU => {
              const EU = pU.getBoundingClientRect();
              return aU > 0 ? EU.top >= UU.top : EU.bottom <= UU.bottom
            }));
          HU = aU > 0 ? pU.indexOf(!0) : pU.lastIndexOf(!0)
        }
        for (let sU = HU; sU >= 0 && sU < EU.length; sU += aU) {
          const pU = AE(EU[sU]);
          if (pU.length > 0) return void UU.setFocus(pU[Math.min(dU, pU.length - 1)], {
            byUser: !0
          })
        }
      },
      ME = (UU, pU, aU) => {
        var EU, cU;
        const XU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== EU ? EU : null,
          dU = null !== XU && void 0 !== XU && XU.closest("[data-pad-row]") ? "x" : "y",
          HU = null !== (cU = XU ? (0, xU.g)(XU, dU, pU) : null) && void 0 !== cU ? cU : (0, xU.f)(pU, dU);
        if (!HU) return;
        const sU = XU ? (0, jU.v)(XU) : null;
        if ((0, xU.w)(HU, dU, aU * ("y" === dU ? HU.clientHeight : HU.clientWidth) * .85), !UU || !sU) return;
        const hU = (0, xU.l)(HU),
          DU = UU.getEnabledCandidates(pU).filter((UU => HU.contains(UU) && (0, xU.u)(UU.getBoundingClientRect(), hU))),
          vU = oa(sU, DU.map((UU => UU.getBoundingClientRect())));
        vU >= 0 && UU.setFocus(DU[vU], {
          scroll: !1,
          byUser: !0
        })
      };
    let KE = null;
    const VE = (UU, pU) => {
        var aU, EU;
        const cU = pU.querySelector("[data-pad-friends-column]"),
          XU = UU.getFocused();
        if (!cU || !XU || !cU.contains(XU)) return !1;
        const dU = UU.getEnabledCandidates(pU).filter((UU => !cU.contains(UU))),
          HU = oa((0, jU.v)(XU), dU.map((UU => UU.getBoundingClientRect()))),
          sU = null === (aU = KE) || void 0 === aU ? void 0 : aU.deref();
        return UU.setFocus(null !== sU && void 0 !== sU && sU.isConnected ? sU : null !== (EU = dU[HU]) && void 0 !== EU ? EU : null, {
          byUser: !0
        }), !0
      },
      bE = (UU, pU) => {
        var aU, EU;
        const cU = pU.querySelector("[data-pad-friends-column]");
        if (!cU || !(0, oU.p)(cU)) return void(0, la.V)((0, dE.b)("padMenuShortcut"), qa.t.SOCIAL);
        if (VE(UU, pU)) return;
        const XU = null !== (aU = null === (EU = cU.querySelector("[data-pad-friends-start]")) || void 0 === EU ? void 0 : EU.getBoundingClientRect().top) && void 0 !== aU ? aU : -1 / 0,
          dU = UU.getEnabledCandidates(cU),
          HU = dU.filter((UU => UU.getBoundingClientRect().top >= XU)),
          sU = HU.length > 0 ? HU : dU,
          hU = ma(sU.map((UU => UU.getBoundingClientRect())));
        UU.setFocus(hU >= 0 ? sU[hU] : null, {
          byUser: !0
        })
      },
      CE = (UU, pU) => {
        const aU = pU.closest("[data-pad-friends-column]");
        aU && UU && !aU.contains(UU) && (KE = new WeakRef(UU))
      },
      rE = UU => {
        const pU = [...UU.querySelectorAll("[data-pad-notifications]")].find(oU.p);
        pU && (0, jU.d)(pU)
      },
      TE = UU => {
        const pU = (0, DU.l)(UU);
        return (0, MU.D)(pU) || xa.y.some((UU => (0, DU.l)(UU) === pU)) ? null : pU
      },
      fE = (UU, pU) => {
        const aU = TE(pU);
        return null !== aU && UU.wasPressed(aU)
      },
      WE = () => ((0, fa.e)(), (0, dE.b)("padMenuShortcut")),
      qE = () => (0, Ia.f)(sU.e.get("gameState"), {
        lobbyLeaderboardInfo: Pa.e.get("lobbyLeaderboardInfo"),
        lobbyManage: Pa.e.get("lobbyManage")
      }),
      lE = UU => null !== UU.closest(".Dropdown-root") || null !== UU.querySelector(".Dropdown-root.is-open"),
      RE = UU => null !== (0, XE.c)() && "popup" !== UU.layer.kind && !HE(UU.root) && !lE(UU.root),
      FE = (0, KU.b)(MU.Y),
      PE = (0, KU.b)(MU.Y),
      IE = (UU, pU, aU) => {
        if (EE(pU, aU.layer.kind)) return !0;
        const EU = aU.root;
        for (const [dU, HU] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (pU.wasPressed((0, DU.l)(dU))) {
            const pU = lE(EU) ? null : HE(EU);
            if (pU) vE(UU, EU, pU, HU);
            else if (RE(aU)) {
              var cU;
              const pU = UU ? new Set(UU.getEnabledCandidates(EU)) : null;
              null !== (cU = (0, XE.c)()) && void 0 !== cU && cU(HU) && UU && pU && DE(UU, EU, pU, null)
            } else UU && nE(UU, EU, HU);
            return !0
          } for (const [dU, HU, sU] of [
            ["menuPageUp", -1, FE],
            ["menuPageDown", 1, PE]
          ]) {
          const aU = (0, DU.l)(dU);
          if (pU.wasPressed(aU) && sU.reset(), sU.update(pU.isHeld(aU), performance.now())) return ME(UU, EU, HU), !0
        }
        const XU = "popup" === aU.layer.kind;
        if (fE(pU, "pause")) return XU || (0, la.u)() && "menu" !== aU.layer.kind || (0, cE.i)(WE()), !0;
        if (fE(pU, "leaderboard")) {
          if ("home" === aU.layer.kind) rE(EU);
          else if (!XU) {
            const pU = qE(),
              aU = pU ? (0, Za.w)() : null,
              cU = UU && pU && null === aU && (0, Fa.r)(Ra.d.stack()) ? new Set(UU.getEnabledCandidates(EU)) : null;
            (0, la.W)(WE(), pU, aU), UU && cU && DE(UU, EU, cU, null)
          }
          return !0
        }
        return !1
      },
      ZE = (UU, pU, aU) => {
        if (IE(UU, pU, aU)) return !0;
        const EU = "home" === aU.layer.kind;
        if (pU.wasPressed((0, DU.l)("menuSecondary"))) {
          const pU = UU.getFocused(),
            cU = pU ? ua(pU) : null;
          if (cU) return (0, jU.d)(cU), !0;
          if (EU) {
            const pU = aU.root.querySelector("[data-pad-search] input");
            return pU && (0, oU.s)(pU, aU.root) ? (UU.setFocus(pU, {
              byUser: !0
            }), (0, jU.d)(pU)) : sU.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!EU || !fE(pU, "inventory")) && (bE(UU, aU.root), !0)
      },
      xE = UU => {
        var pU, aU, EU;
        const cU = (0, jU.y)(UU);
        if (null !== cU) return cU;
        const XU = (null !== (pU = null !== (aU = null !== (EU = UU.getAttribute("aria-label")) && void 0 !== EU ? EU : UU.getAttribute("title")) && void 0 !== aU ? aU : UU.textContent) && void 0 !== pU ? pU : "").replace(/\s+/g, " ").trim();
        return XU ? `${UU.tagName}:${XU.slice(0,100)}` : null
      },
      zE = (UU, pU) => {
        let aU = 0;
        for (const EU of UU.querySelectorAll("[data-pad-key], [href]"))
          if ((EU.getAttribute("data-pad-key") === pU || EU.getAttribute("href") === pU) && (aU++, aU > 1)) return !0;
        return !1
      };
    class BE {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(UU) {
        const pU = this.history.indexOf(UU);
        if (pU >= 0) {
          for (const UU of this.history.splice(pU + 1)) this.remembered.delete(UU);
          return !0
        }
        return this.remembered.delete(UU), this.history.push(UU), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(UU) {
        this.remembered.delete(UU);
        const pU = this.history.indexOf(UU);
        pU >= 0 && this.history.splice(pU, 1)
      }
      remember(UU, pU, aU, EU) {
        const cU = xE(pU),
          XU = (0, jU.y)(pU),
          dU = null !== XU && zE(aU, XU) ? Math.max(0, this.twins(EU(), XU).indexOf(pU)) : 0;
        this.remembered.set(UU, {
          element: new WeakRef(pU),
          identity: cU,
          ordinal: dU
        })
      }
      has(UU) {
        return this.remembered.has(UU)
      }
      recall(UU, pU) {
        var aU, EU;
        const cU = this.remembered.get(UU);
        if (!cU) return null;
        const XU = cU.element.deref();
        if (XU && pU.includes(XU)) return XU;
        if (null === cU.identity) return null;
        const dU = this.twins(pU, cU.identity);
        return null !== (aU = null !== (EU = dU[cU.ordinal]) && void 0 !== EU ? EU : dU[0]) && void 0 !== aU ? aU : null
      }
      twins(UU, pU) {
        return UU.filter((UU => xE(UU) === pU))
      }
    }
    var uE = aU(13796);
    const YE = () => {
        var UU, pU;
        return null !== (UU = null === (pU = (0, uE.f)()) || void 0 === pU ? void 0 : pU.root) && void 0 !== UU ? UU : null
      },
      NE = UU => UU ? {
        ...UU,
        root: YE()
      } : null;
    let LE = null,
      GE = null,
      SE = (0, AU.i)().menuNavigation,
      iE = null;
    const jE = new lU;
    let eE = null;
    hU.n.subscribe(AU.e, (() => {
      const UU = (0, AU.i)().menuNavigation;
      UU !== SE && (SE = UU, LE = null, GE = null)
    }));
    const QE = () => {
        var UU;
        return null !== (UU = LE) && void 0 !== UU ? UU : (0, AU.i)().menuNavigation
      },
      tE = UU => {
        if (gE()) {
          if (iE = NE(UU), "hybrid" === QE()) return jE.lock(), void(GE = GE ? null : YE());
          LE = "focus" === QE() ? "cursor" : "focus"
        }
      },
      JE = UU => {
        const pU = YE();
        return pU !== eE && (eE = pU, jE.lock()), jE.update(UU, (0, AU.i)().moveDeadzone)
      },
      yE = () => {
        const UU = iE;
        return iE = null, UU
      };
    let kE = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const oE = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const aU = kE.root === UU,
          EU = aU ? kE.firstSeenMs : pU,
          cU = kE.has || pU - EU > 1e3;
        return (!aU || !cU || pU - kE.atMs > 250) && (kE = {
          root: UU,
          firstSeenMs: EU,
          atMs: pU,
          has: (0, oU.j)(UU)
        }), kE.has
      },
      gE = () => {
        const UU = YE();
        return null !== UU && oE(UU)
      },
      mE = UU => {
        let {
          mode: pU,
          hasLayer: aU,
          hasCandidates: EU,
          hybridCursorEngaged: cU
        } = UU;
        return aU ? "cursor" !== pU && EU() ? "hybrid" === pU && cU ? "cursor" : "focus" : "cursor" : null
      },
      wE = () => {
        const UU = (0, uE.f)();
        return GE && (null === UU || void 0 === UU ? void 0 : UU.root) !== GE && (GE = null), mE({
          mode: QE(),
          hasLayer: null !== UU,
          hasCandidates: () => null !== UU && oE(UU.root),
          hybridCursorEngaged: null !== GE
        })
      },
      OE = () => "hybrid" === QE() && gE(),
      Uc = "pad-focused";
    var pc = aU(7824),
      ac = aU(11288);
    const Ec = "[data-pad-destructive]",
      cc = `${Ec}, [data-pad-back]`,
      Xc = UU => ({
        rect: UU.getBoundingClientRect(),
        destructive: UU.matches(Ec),
        closes: null !== UU.closest("[data-pad-close-button]"),
        unavailable: UU.matches("[data-pad-unavailable]")
      }),
      dc = UU => {
        let {
          destructive: pU,
          closes: aU,
          unavailable: EU
        } = UU;
        return pU ? aU ? 2 : 3 : EU ? 1 : 0
      },
      Hc = UU => {
        let pU = -1;
        for (let aU = 0; aU < UU.length; aU++) {
          if (pU < 0) {
            pU = aU;
            continue
          }
          const EU = UU[aU],
            cU = UU[pU];
          dc(EU) === dc(cU) ? ga(EU.rect, cU.rect) < 0 && (pU = aU) : dc(EU) < dc(cU) && (pU = aU)
        }
        return pU
      },
      sc = "[data-pad-tabs]",
      hc = "[data-pad-tab]",
      Dc = (UU, pU) => {
        const aU = UU.querySelector(`${hc}[data-pad-selected='true']`);
        return aU && pU.includes(aU) ? aU : null
      },
      vc = (UU, pU) => {
        for (let aU = UU.parentElement; aU && pU.contains(aU); aU = aU.parentElement)
          for (const pU of aU.querySelectorAll("[data-pad-tab-panel]"))
            if (!pU.contains(UU)) return pU;
        return null
      },
      Ac = UU => {
        const pU = [...UU.querySelectorAll(hc)].filter((pU => pU.closest(sc) === UU));
        if (pU.length >= 2) {
          const UU = pU[0].getBoundingClientRect(),
            aU = pU[1].getBoundingClientRect();
          return Math.abs(aU.top - UU.top) > Math.abs(aU.left - UU.left) ? "Right" : "Down"
        }
        const aU = UU.getBoundingClientRect();
        return aU.height > aU.width ? "Right" : "Down"
      };
    class nc {
      constructor() {
        this.contentReturn = null
      }
      redirect(UU, pU, aU, EU) {
        var cU, XU;
        const dU = UU.closest(sc),
          HU = pU.closest(sc);
        var sU;
        if (HU && HU !== dU) return dU || (this.contentReturn = new WeakRef(UU)), null !== (sU = Dc(HU, aU)) && void 0 !== sU ? sU : pU;
        const hU = dU && !HU ? vc(dU, EU) : null;
        if (null === hU || void 0 === hU || !hU.contains(pU)) return pU;
        const DU = null === (cU = this.contentReturn) || void 0 === cU ? void 0 : cU.deref();
        return DU && hU.contains(DU) && aU.includes(DU) ? DU : null !== (XU = this.pickRegionStart(hU, (0, xU.g)(pU, "y", EU), aU)) && void 0 !== XU ? XU : pU
      }
      findTabContent(UU, pU, aU) {
        const EU = UU.closest(sc);
        if (!EU || !UU.matches(hc) || EU.contains(pU)) return null;
        const cU = vc(EU, aU);
        return null !== cU && void 0 !== cU && cU.contains(pU) ? cU : null
      }
      pickContentStart(UU, pU, aU) {
        return this.contentReturn = null, this.pickRegionStart(UU, (0, xU.g)(UU, "y", aU), pU)
      }
      backToStrip(UU, pU, aU) {
        if (UU.closest(sc)) return null;
        const EU = HE(aU);
        for (const XU of aU.querySelectorAll(sc)) {
          var cU;
          if (Number(XU.dataset.padTabs) <= 1 || XU === EU) continue;
          const dU = Dc(XU, pU);
          if (dU && null !== (cU = vc(XU, aU)) && void 0 !== cU && cU.contains(UU)) return this.contentReturn = new WeakRef(UU), dU
        }
        return null
      }
      pickRegionStart(UU, pU, aU) {
        const EU = (0, xU.l)(pU),
          cU = UU => {
            const pU = aU.filter((pU => UU.contains(pU) && !pU.closest(sc) && (0, xU.u)(pU.getBoundingClientRect(), EU))),
              cU = Hc(pU.map(Xc));
            return cU >= 0 ? pU[cU] : null
          };
        for (const XU of (0, oU.i)(UU)) {
          const UU = cU(XU);
          if (UU) return UU
        }
        for (const XU of UU.querySelectorAll(sc)) {
          const UU = Dc(XU, aU);
          if (UU) return UU
        }
        return cU(UU)
      }
    }
    const Mc = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Kc = ".Dropdown-root.is-open > .Dropdown-menu",
      Vc = "[data-pad-no-step-in]",
      bc = "[data-pad-tabs]",
      Cc = "[data-pad-press-area]",
      rc = UU => {
        let pU = UU;
        for (let aU = 0; pU && aU <= 4; aU++, pU = pU.parentElement) {
          const aU = pU.querySelector(".CircleInfo");
          if (aU) return pU === UU || pU.querySelectorAll(oU.d).length <= 1 ? aU : null;
          if (pU !== UU && pU.querySelectorAll(oU.d).length > 1) return null
        }
        return null
      },
      Tc = (UU, pU, aU) => {
        (0, jU.l)(UU, pU, aU);
        const EU = null !== UU && void 0 !== UU && UU.isConnected ? rc(UU) : null,
          cU = rc(pU);
        EU !== cU && (0, jU.l)(EU, cU, cU ? (0, jU.v)(cU) : aU, {
          leaveBelow: UU,
          enterBelow: pU
        })
      },
      fc = UU => UU.getBoundingClientRect(),
      Wc = (UU, pU, aU) => {
        const EU = new Set(aU);
        for (let cU = UU; cU; cU = cU === pU ? null : cU.parentElement)
          if (EU.has(cU)) return cU;
        return null
      },
      qc = (UU, pU) => {
        const aU = [];
        for (let cU = UU; cU; cU = cU.parentElement) aU.push(cU);
        const EU = new Map;
        return aU.forEach(((UU, pU) => {
          EU.set(UU, aU.length - 1 - pU)
        })), pU.map((UU => {
          for (let pU = UU; pU; pU = pU.parentElement) {
            const UU = EU.get(pU);
            if (void 0 !== UU) return UU
          }
          return -1
        }))
      },
      lc = (UU, pU, aU) => {
        const EU = fc(UU),
          cU = UU.closest(bc),
          XU = cU ? fc(cU) : null;
        return pU.map(((pU, dU) => {
          const HU = aU[dU];
          if (HU.bottom > EU.top && HU.top < EU.bottom) return !0;
          const sU = pU.closest(bc);
          if (cU && XU) return sU !== cU && (null !== sU || HU.bottom <= XU.top || HU.top >= XU.bottom);
          if (sU) return !ea(EU, fc(sU));
          let hU = UU;
          for (let aU = UU.parentElement; aU && !aU.contains(pU); aU = aU.parentElement) hU = aU;
          const DU = fc(hU);
          return HU.right > DU.left && HU.left < DU.right
        }))
      },
      Rc = UU => {
        const pU = new Map;
        return aU => {
          const EU = aU.closest(bc);
          if (!EU) return !1;
          let cU = pU.get(EU);
          if (void 0 === cU) {
            const aU = fc(EU);
            cU = ea(UU, aU) && (aU.right <= UU.left || aU.left >= UU.right), pU.set(EU, cU)
          }
          return cU
        }
      },
      Fc = UU => UU.map((UU => !UU.closest(cc))),
      Pc = (UU, pU) => !UU.root || UU.root === pU || pU.matches(Kc) && UU.root.contains(pU);
    const Ic = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new BE, this.tabStripNav = new nc, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, KU.b)(MU.w), this.dpadRepeats = new Map(MU.B.map((UU => [UU, (0, KU.b)(MU.C)]))), this.stickRepeat = new MU.b((0, KU.b)(MU.bb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const UU = vU.d.register({
            name: "focus",
            isActive: () => (0, nU.k)() && "focus" === wE(),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: UU => (0, vU.f)(UU) || UU === (0, DU.l)("menuConfirm") && (0, jU.D)((0, nU.d)())
          }),
          pU = (0, uE.g)((UU => {
            const pU = (0, uE.k)(UU);
            null === UU.memoryKey && this.memory.forget(pU), pU === this.layerKey && (this.layerKey = null)
          }));
        let aU = -1 / 0;
        const EU = dU.d.onFrame((UU => {
            (0, nU.k)() || UU.timestampMs - aU < 100 || (aU = UU.timestampMs, (0, uE.f)())
          })),
          cU = UU => {
            UU.isTrusted && UU.target instanceof Element && dU.d.getActivePad() && this.noteChosenStop(UU.target)
          };
        return document.addEventListener("click", cU, !0), () => {
          UU(), pU(), EU(), document.removeEventListener("click", cU, !0), this.deactivate()
        }
      }
      noteChosenStop(UU) {
        var pU, aU;
        const EU = (0, uE.f)();
        if (!EU || !EU.root.contains(UU)) return;
        const cU = null !== (pU = null === (aU = UU.closest(".Dropdown-root")) || void 0 === aU ? void 0 : aU.querySelector(".Dropdown-control")) && void 0 !== pU ? pU : UU,
          XU = Wc(cU, EU.root, this.getEnabledCandidates(EU.root));
        if (!XU) return;
        const dU = (0, uE.k)(EU.layer);
        dU === this.layerKey && EU.root === this.layerRoot || this.beginLayer(EU, dU), this.wasActive ? this.setFocus(XU, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = XU, this.lastFocusedCentre = (0, jU.v)(XU), this.rememberFocus(XU), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
      deactivate() {
        var UU;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const UU of this.dpadRepeats.values()) UU.reset();
          this.stickRepeat.reset(), null !== (UU = this.focused) && void 0 !== UU && UU.isConnected && Tc(this.focused, null, (0, jU.v)(this.focused)), this.notify()
        }
      }
      setFocus(UU) {
        var pU;
        let {
          scroll: aU = !0,
          byUser: EU = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (EU && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), UU === this.focused) return;
        const cU = null !== (pU = this.focused) && void 0 !== pU && pU.isConnected ? this.focused : null;
        if (this.focused = UU, UU) {
          aU && (UU.classList.add(Uc), UU.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), EU && CE(cU, UU);
          const pU = (0, jU.v)(UU);
          this.lastFocusedCentre = pU, this.movedInLayer && this.rememberFocus(UU), Tc(cU, UU, pU), "false" === UU.getAttribute("aria-pressed") && UU.closest("[data-pad-select-on-focus]") && (0, jU.d)(UU)
        } else cU && Tc(cU, null, (0, jU.v)(cU));
        this.notify()
      }
      rememberFocus(UU) {
        const pU = this.layerRoot;
        this.layerKey && pU && this.memory.remember(this.layerKey, UU, pU, (() => this.getEnabledCandidates(pU)))
      }
      noteCursorActivation(UU) {
        const pU = (0, uE.f)();
        if (!pU || !pU.root.contains(UU)) return;
        const aU = this.getEnabledCandidates(pU.root),
          EU = new Set(aU);
        let cU = UU;
        for (; cU && !EU.has(cU);) cU = cU === pU.root ? null : cU.parentElement;
        if (!(cU instanceof HTMLElement)) return;
        const XU = (0, uE.k)(pU.layer);
        this.memory.enter(XU), this.memory.remember(XU, cU, pU.root, (() => aU))
      }
      notePageEnteredByCursor(UU) {
        return this.memory.enter(UU)
      }
      recallStop(UU, pU) {
        return this.findRemembered(UU, pU)
      }
      focusWhenFound(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: UU,
          untilMs: performance.now() + pU,
          holdWhile: aU
        }
      }
      getEnabledCandidates(UU) {
        return (0, oU.f)(UU).filter((UU => !(0, oU.v)(UU)))
      }
      onFrame(UU) {
        var pU;
        const aU = (0, uE.f)();
        if (!aU) return;
        const EU = null !== (pU = this.findOpenDropdown(aU)) && void 0 !== pU ? pU : aU,
          cU = performance.now(),
          XU = (0, uE.k)(EU.layer);
        if (XU !== this.layerKey || EU.root !== this.layerRoot) {
          const pU = this.focused;
          if (null !== this.layerKey && EU.root === this.layerRoot && pU && (0, oU.s)(pU, EU.root)) this.continueLayer(XU, pU), this.wasActive || this.resume(EU.root, cU);
          else {
            const pU = !this.wasActive && !UU.wokeDevice,
              dU = "death" === this.layerKind || pU,
              HU = this.enterLayer(EU, XU);
            "popup" !== EU.layer.kind || EU !== aU || HU ? "menu" === EU.layer.kind && dU && "inGame" === sU.e.get("gameState") && !(0, fa.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = cU + pc.b) : (this.pressGuardExtends = pU, this.pressGuardUntilMs = cU + (pU ? pc.b : dU ? 500 : 250))
          }
        } else this.wasActive || this.resume(EU.root, cU);
        if (this.layerKind = EU.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), UU.wokeDevice && this.focusPointedStop(EU.root), this.validateFocus(EU, cU), cU < this.pressGuardUntilMs && this.pressGuardExtends && (UU.wasPressed((0, DU.l)("menuConfirm")) || UU.wasPressed((0, DU.l)("menuBack"))) && (this.pressGuardUntilMs = cU + pc.b), cU >= this.pressGuardUntilMs && this.handleButtons(UU, EU)) return;
        const dU = "hybrid" === QE();
        if (dU && JE(UU.leftStick)) return HU = this.getHandoff(), iE = NE(HU), GE = YE(), void vU.d.handOffHeldInput();
        var HU;
        this.handleDirections(UU, EU, cU, !dU), this.handleScroll(UU, EU)
      }
      findOpenDropdown(UU) {
        const pU = UU.root.querySelector(Kc);
        if (!pU || !(0, oU.p)(pU)) return null;
        let aU = this.dropdownLayers.get(pU);
        return aU || (this.dropdownLayerCounter++, aU = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: UU.layer.kind,
          getRoot: () => pU,
          close: () => {
            (0, jU.j)(pU)
          },
          memoryKey: null
        }, this.dropdownLayers.set(pU, aU)), {
          layer: aU,
          root: pU,
          order: UU.order
        }
      }
      focusPointedStop(UU) {
        const pU = (0, nU.d)(),
          aU = pU ? document.elementFromPoint(pU.x, pU.y) : null;
        if (!aU || !UU.contains(aU)) return;
        const EU = Wc(aU, UU, this.getEnabledCandidates(UU));
        EU && this.setFocus(EU, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(UU, pU) {
        const aU = this.beginLayer(UU, pU),
          EU = yE();
        return EU && Pc(EU, UU.root) ? (this.takeOver(UU.root, EU, this.enteredLayerAtMs), aU) : (this.restoreLayerFocus(UU.root, aU), aU)
      }
      beginLayer(UU, pU) {
        return this.layerKey = pU, this.layerRoot = UU.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(pU)
      }
      restoreLayerFocus(UU, pU) {
        const aU = pU && this.layerKey ? this.findRemembered(UU, this.layerKey) : null;
        this.restoredFromMemory = null !== aU, this.setFocus(null !== aU && void 0 !== aU ? aU : this.pickInitial(UU, {
          waitForContent: !0
        }))
      }
      continueLayer(UU, pU) {
        this.layerKey = UU;
        const aU = this.memory.enter(UU);
        this.restoreOnFocusLoss = aU, this.movedInLayer && !aU && this.rememberFocus(pU)
      }
      resume(UU, pU) {
        var aU;
        const EU = yE();
        EU && Pc(EU, UU) ? this.takeOver(UU, EU, pU) : null !== (aU = this.focused) && void 0 !== aU && aU.isConnected && Tc(null, this.focused, (0, jU.v)(this.focused))
      }
      pickPreferred(UU) {
        var pU;
        return null !== (pU = this.layerKey ? this.findRemembered(UU, this.layerKey) : null) && void 0 !== pU ? pU : this.pickInitial(UU, {
          waitForContent: !0
        })
      }
      findRemembered(UU, pU) {
        return this.memory.has(pU) ? this.memory.recall(pU, this.getEnabledCandidates(UU)) : null
      }
      getHandoff() {
        var UU, pU, aU;
        const EU = null !== (UU = this.focused) && void 0 !== UU && UU.isConnected ? this.focused : null,
          cU = null !== (pU = this.layerRoot) && void 0 !== pU && pU.isConnected ? this.layerRoot : null;
        return {
          point: EU ? (0, jU.v)(EU) : null !== (aU = this.lastFocusedCentre) && void 0 !== aU ? aU : this.getLayerStartPoint(cU),
          element: EU,
          direction: null
        }
      }
      getLayerStartPoint(UU) {
        if (!UU) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const pU = this.pickInitial(UU, {
          includeDisabled: !0
        });
        return (0, jU.v)(null !== pU && void 0 !== pU ? pU : UU)
      }
      takeOver(UU, pU, aU) {
        const {
          element: EU,
          direction: cU,
          point: XU
        } = pU, dU = EU instanceof HTMLElement && (0, oU.s)(EU, UU) ? EU : null;
        if (!cU) {
          const pU = this.focused;
          return dU ? this.setFocus(dU, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(UU, XU), void(this.focused && this.focused === pU && this.focused.isConnected && Tc(null, this.focused, (0, jU.v)(this.focused)))
        }
        if (this.dpadRepeats.get(cU).update(!0, aU), dU) return this.setFocus(dU, {
          scroll: !1,
          byUser: !0
        }), void this.move(UU, cU, aU, !0);
        const HU = this.getEnabledCandidates(UU),
          sU = HU.map(fc),
          hU = Qa(new DOMRect(XU.x, XU.y, 0, 0), sU, cU),
          DU = hU >= 0 ? hU : oa(XU, sU);
        this.setFocus(DU >= 0 ? HU[DU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      focusNearest(UU, pU) {
        const aU = this.getEnabledCandidates(UU),
          EU = oa(pU, aU.map(fc));
        this.setFocus(EU >= 0 ? aU[EU] : this.pickInitial(UU), {
          byUser: !0
        })
      }
      pickDefault(UU) {
        let {
          includeDisabled: pU = !1,
          exclude: aU = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const EU = [...UU.querySelectorAll(Mc)].filter((EU => (null === aU || void 0 === aU || !aU.has(EU)) && (pU ? (0, oU.z)(EU, UU) : (0, oU.s)(EU, UU)))),
          cU = Hc(EU.map(Xc));
        return cU >= 0 ? EU[cU] : null
      }
      pickNewAreaStart(UU, pU) {
        const aU = [...UU.querySelectorAll(Cc)].filter(oU.p);
        for (const EU of [...(0, oU.i)(UU), ...aU]) {
          if (pU.has(EU)) continue;
          const UU = this.getEnabledCandidates(EU),
            aU = Hc(UU.map(Xc));
          if (aU >= 0) return UU[aU]
        }
        return null
      }
      pickInitial(UU) {
        let {
          includeDisabled: pU = !1,
          waitForContent: aU = !1,
          enteredAtMs: EU = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cU = this.pickDefault(UU, {
          includeDisabled: pU
        });
        if (cU) return cU;
        const XU = UU => pU ? (0, oU.f)(UU) : this.getEnabledCandidates(UU);
        let dU = [];
        for (const AU of (0, oU.i)(UU))
          if (dU = XU(AU), dU.length > 0) break;
        if (0 === dU.length) {
          if (aU && performance.now() - EU < 1e4 && (0, oU.m)(UU)) return null;
          dU = XU(UU)
        }
        const HU = dU.map(fc),
          sU = (0, xU.l)(null),
          hU = dU.filter(((UU, pU) => (0, xU.u)(HU[pU], sU))),
          DU = hU.length > 0 ? hU : dU,
          vU = Hc(DU.map(Xc));
        return vU >= 0 ? DU[vU] : null
      }
      validateFocus(UU, pU) {
        if (this.pendingFocus) {
          var aU, EU;
          const cU = this.pendingFocus.find();
          if (cU && (0, oU.s)(cU, UU.root)) return this.pendingFocus = null, void this.setFocus(cU, {
            byUser: !0
          });
          pU > this.pendingFocus.untilMs && (null === (aU = (EU = this.pendingFocus).holdWhile) || void 0 === aU || !aU.call(EU)) && (this.pendingFocus = null)
        }
        const cU = this.focused,
          XU = !!cU && (0, oU.s)(cU, UU.root);
        if (!(!XU && cU && cU === this.lastActivated && pU - this.lastActivatedAtMs < 5e3 && UU.root.contains(cU) && (0, oU.p)(cU) && (0, oU.v)(cU))) {
          if (!XU && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = pU, void this.restoreLayerFocus(UU.root, !0);
          if ((!XU || !this.movedInLayer && !this.scrolledInLayer) && !(pU - this.lastRefocusCheckMs < (XU ? 200 : 50)))
            if (this.lastRefocusCheckMs = pU, XU) {
              const aU = pU - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(UU.root) : null,
                EU = null !== aU && void 0 !== aU ? aU : this.restoredFromMemory ? null : this.pickDefault(UU.root);
              EU && EU !== cU && this.setFocus(EU)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const pU = this.pendingFocus;
                return this.focusNearest(UU.root, this.lastFocusedCentre), void(this.pendingFocus = pU)
              }
              this.setFocus(this.pickPreferred(UU.root))
            }
        }
      }
      handleButtons(UU, pU) {
        if (UU.wasPressed((0, DU.l)("menuToggleCursor"))) return tE(this.getHandoff()), !0;
        if (UU.wasPressed((0, DU.l)("menuBack"))) {
          const UU = (0, jU.j)(pU.root);
          return UU ? this.setFocus(UU, {
            byUser: !0
          }) : VE(this, pU.root) || ((0, jU.h)(pU.root) ? this.returnToOpener(pU.root) : this.backToStrip(pU.root) || (0, uE.d)()), !0
        }
        const aU = (0, DU.l)("menuConfirm");
        var EU, cU, XU;
        UU.wasPressed(aU) && (this.confirmPressedOn = null !== (EU = this.focused) && void 0 !== EU && EU.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (cU = null === (XU = this.focused) || void 0 === XU ? void 0 : XU.getAttribute("data-pad-repeat")) && void 0 !== cU ? cU : null, this.confirmRepeated = UU.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (UU.wasReleased(aU)) {
          const UU = this.confirmPressedOn;
          if (this.confirmPressedOn = null, UU && !this.confirmRepeated && UU === this.focused && UU.isConnected && !(0, oU.v)(UU)) {
            const aU = UU.matches("[data-pad-tab]") ? UU.closest(bc) : null;
            aU ? this.enterTab(UU, aU, pU.root, performance.now()) : this.activate(UU)
          }
          return !0
        }
        return this.repeatConfirm(UU, aU), ZE(this, UU, pU)
      }
      repeatConfirm(UU, pU) {
        const aU = this.confirmPressedOn;
        aU && null !== this.confirmRepeatKey && UU.isHeld(pU) && (aU === this.focused && aU.isConnected && !(0, oU.v)(aU) && aU.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? aU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, Wa.e)((() => {
          this.activate(aU)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(UU) {
        const pU = this.focused;
        if (!(0, AU.i)().menuBackToCategories) return !1;
        const aU = null !== pU && void 0 !== pU && pU.isConnected ? this.tabStripNav.backToStrip(pU, this.getEnabledCandidates(UU), UU) : null;
        return aU && this.setFocus(aU, {
          byUser: !0
        }), null !== aU
      }
      returnToOpener(UU) {
        const pU = this.lastActivatedKey;
        pU && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var aU;
          return null !== (aU = this.getEnabledCandidates(UU).find((UU => (0, jU.y)(UU) === pU))) && void 0 !== aU ? aU : null
        })))
      }
      activate(UU) {
        var pU;
        if ((0, ac.c)(UU) || (0, jU.C)(UU)) return;
        this.lastActivatedKey = null !== (pU = (0, jU.y)(UU)) && void 0 !== pU ? pU : this.lastActivatedKey, this.lastActivated = UU, this.lastActivatedAtMs = performance.now(), this.rememberFocus(UU);
        const aU = this.layerRoot;
        if (aU) {
          const pU = new Set(aU.querySelectorAll(Mc)),
            EU = new Set(aU.querySelectorAll(`[data-pad-initial-area], ${Cc}`)),
            cU = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var cU;
            return (0, oU.s)(UU, aU) ? null : null !== (cU = this.pickDefault(aU, {
              exclude: pU
            })) && void 0 !== cU ? cU : this.pickNewAreaStart(aU, EU)
          }), 5e3, (() => UU.isConnected && (0, oU.v)(UU) && performance.now() - cU < 6e4))
        }(0, jU.d)(UU), (0, jU.i)(UU)
      }
      handleDirections(UU, pU, aU, EU) {
        const cU = pE(pU.layer.kind) ? (0, DU.l)("chat") : null;
        for (const HU of MU.B) {
          this.dpadRepeats.get(HU).update(UU.isHeld(HU), aU) && (HU !== cU || UU.wasPressed(HU)) && this.move(pU.root, HU, aU, !0)
        }
        const XU = EU ? (0, MU.l)(UU.leftStick, (0, AU.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          dU = this.stickRepeat.update((0, MU.cb)(XU), aU);
        if (dU && this.move(pU.root, dU, aU, !0), this.retryMove && aU >= this.retryMove.atMs) {
          const {
            direction: UU
          } = this.retryMove;
          this.retryMove = null, this.move(pU.root, UU, aU, !1)
        }
      }
      move(UU, pU, aU, EU) {
        var cU;
        let XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (cU = this.tabOpenWait) || void 0 === cU ? void 0 : cU.wait) && pU === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const dU = this.focused;
        if (!dU || !dU.isConnected) {
          const pU = this.pickInitial(UU);
          return void(pU && this.setFocus(pU, {
            byUser: !0
          }))
        }
        const HU = "Left" === pU || "Right" === pU,
          sU = HU ? (0, ac.c)(dU) : null;
        if (sU) return void sU.adjust("Left" === pU ? -1 : 1);
        const hU = UU => null !== UU.closest("[data-pad-friends-column]"),
          DU = hU(dU),
          vU = fc(dU),
          AU = HU || dU.closest(bc) ? null : Rc(vU),
          nU = null !== dU.closest(Vc),
          MU = this.getEnabledCandidates(UU).filter((UU => UU !== dU && (HU || hU(UU) === DU) && !(null !== AU && void 0 !== AU && AU(UU)) && (nU || !UU.closest(Vc)))),
          KU = MU.map(fc),
          VU = (0, xU.g)(dU, "y", UU),
          bU = (0, xU.l)(VU);
        if (!XU && !(0, xU.u)(vU, bU)) {
          const UU = MU.filter(((UU, pU) => (0, xU.u)(KU[pU], bU)));
          if (UU.length > 0) {
            const pU = {
              x: bU.left + bU.width / 2,
              y: bU.top + bU.height / 2
            };
            return void this.setFocus(UU[oa(pU, UU.map(fc))], {
              byUser: !0
            })
          }
        }
        const CU = HU ? lc(dU, MU, KU) : void 0,
          rU = HU && !dU.closest(bc) ? Fc(MU) : void 0,
          TU = qc(dU, MU),
          fU = HU ? "x" : "y",
          WU = (0, xU.g)(dU, fU, UU);
        let qU = Qa(vU, KU, pU, TU, CU, rU);
        if (qU >= 0 && WU && !WU.contains(MU[qU])) {
          const UU = MU.flatMap(((UU, pU) => WU.contains(UU) ? [pU] : [])),
            aU = pU => pU && UU.map((UU => pU[UU])),
            EU = Qa(vU, UU.map((UU => KU[UU])), pU, UU.map((UU => TU[UU])), aU(CU), aU(rU));
          qU = EU >= 0 ? UU[EU] : qU
        }
        if (qU >= 0) return void this.moveTo(dU, MU[qU], MU, UU, pU, XU);
        if (!EU) return;
        const lU = "Right" === pU || "Down" === pU ? 1 : -1;
        if (WU && (0, xU.e)(WU, fU, lU)) {
          const UU = "y" === fU ? WU.clientHeight : WU.clientWidth;
          (0, xU.w)(WU, fU, lU * UU * .5), this.retryMove = {
            direction: pU,
            atMs: aU + 80
          }
        }
      }
      moveTo(UU, pU, aU, EU, cU, XU) {
        const dU = this.tabStripNav.findTabContent(UU, pU, EU);
        dU && "true" !== UU.dataset.padSelected ? this.openTab(UU, dU, EU, cU) : XU && !dU || this.setFocus(this.tabStripNav.redirect(UU, pU, aU, EU), {
          byUser: !0
        })
      }
      openTab(UU, pU, aU, EU) {
        (0, jU.d)(UU), this.focusWhenFound((() => "true" !== UU.dataset.padSelected ? null : this.tabStripNav.pickContentStart(pU, this.getEnabledCandidates(aU), aU)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: EU
        }
      }
      enterTab(UU, pU, aU, EU) {
        this.move(aU, Ac(pU), EU, !1, !0), this.focused !== UU || this.pendingFocus || this.activate(UU)
      }
      handleScroll(UU, pU) {
        const aU = (0, MU.l)(UU.rightStick, .2);
        if (0 === aU.x && 0 === aU.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const EU = UU.dtMs / 1e3;
        for (const XU of ["x", "y"]) {
          var cU;
          const UU = aU[XU];
          if (0 === UU) continue;
          const dU = null !== (cU = (0, xU.g)(this.focused, XU, pU.root)) && void 0 !== cU ? cU : (0, xU.f)(pU.root, XU);
          if (!dU) continue;
          const HU = Math.sign(UU) * UU * UU * 1500 * EU + this.scrollRemainder[XU],
            sU = Math.trunc(HU);
          this.scrollRemainder[XU] = HU - sU, 0 !== sU && ((0, xU.w)(dU, XU, sU), this.scrolledInLayer = !0)
        }
      }
    };
    var Zc = aU(13280);
    var xc = aU(13798),
      zc = aU(13802);
    const Bc = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      uc = {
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
          ...Bc,
          minIntervalMs: 1e3
        },
        preview: {
          ...Bc,
          minIntervalMs: 0
        }
      },
      Yc = UU => {
        const pU = null === UU || void 0 === UU ? void 0 : UU.vibrationActuator;
        return "function" === typeof(null === pU || void 0 === pU ? void 0 : pU.playEffect) ? pU : null
      };
    const Nc = new class {
        constructor(UU) {
          this.deps = UU, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = UU => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", UU))
          }
        }
        play(UU, pU) {
          const aU = uc[UU];
          if (!this.deps.isVibrationOn() || aU.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const EU = this.lastPlayedMs[UU];
          if (void 0 !== EU && pU - EU < aU.minIntervalMs) return !1;
          const cU = this.deps.getActuator();
          if (!cU) return !1;
          this.lastPlayedMs[UU] = pU;
          const {
            duration: XU,
            strongMagnitude: dU,
            weakMagnitude: HU
          } = aU;
          try {
            cU.playEffect("dual-rumble", {
              duration: XU,
              strongMagnitude: dU,
              weakMagnitude: HU
            }).catch(this.logFailure)
          } catch (sU) {
            this.logFailure(sU)
          }
          return !0
        }
      }({
        getActuator: () => Yc(dU.d.getActiveGamepad()),
        isVibrationOn: () => (0, AU.i)().vibration,
        isPadInUse: nU.k
      }),
      Lc = UU => {
        Nc.play(UU, performance.now())
      },
      Gc = () => {
        const UU = [hU.n.subscribe(zc.d, (() => {
            Lc("blockBreak")
          })), hU.n.subscribe("damagedByOtherPlayer", (0, xc.h)((() => {
            Lc("damage")
          }))), hU.n.subscribe("yourAttackHit", (0, xc.h)((UU => {
            let {
              hitSelf: pU
            } = UU;
            pU || Lc("hit")
          })))],
          pU = dU.d.onActivePadChanged((UU => {
            UU && Lc("connect")
          }));
        return () => {
          for (const pU of UU) hU.n.unsubscribe(pU);
          pU()
        }
      };
    var Sc = aU(13284),
      ic = aU(6545),
      jc = aU(823),
      ec = aU(43),
      Qc = aU(1274);
    class tc {
      constructor(UU) {
        this.deps = UU
      }
      check() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const pU = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!pU) return "skipped";
        const aU = UU ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === aU || this.deps.readReportedVisitId() === aU ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(aU), this.deps.report(pU, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Jc = "controllerUsageReportedVisit",
      yc = () => {
        const UU = new tc({
          getVisitId: Qc.l,
          peekVisitId: Qc.x,
          readReportedVisitId: () => {
            const UU = ec.j.getItem(Jc);
            return "string" === typeof UU ? UU : null
          },
          writeReportedVisitId: UU => {
            ec.j.setItem(Jc, UU)
          },
          isPadActive: nU.k,
          getPadFamily: () => {
            var UU, pU;
            return null !== (UU = null === (pU = dU.d.getActivePad()) || void 0 === pU ? void 0 : pU.family) && void 0 !== UU ? UU : null
          },
          canReport: ic.isBloxdGa4Ready,
          getInputType: jc.c,
          report: ic.logControllerUsedToGtag
        });
        let pU = 0,
          aU = null;
        const EU = cU => {
            if (null !== aU) return;
            "notReady" !== UU.check(cU) || null !== aU || pU >= 20 || (pU++, aU = setTimeout((() => {
              aU = null, EU(!1)
            }), 3e3))
          },
          cU = hU.n.subscribe("appManagerUpdated|activeInputDevice", (() => {
            EU(!0)
          })),
          XU = (0, Qc.t)((() => {
            pU = 0, EU(!0)
          }));
        return () => {
          hU.n.unsubscribe(cU), XU(), null !== aU && clearTimeout(aU)
        }
      };
    var kc = aU(1897),
      oc = aU(2485),
      gc = aU(2010),
      mc = aU(1628);
    const wc = UU => ({
        translationKey: `controller:${UU}`
      }),
      Oc = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: wc("padButtonView"),
        Menu: wc("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: wc("padButtonDpadUp"),
        Down: wc("padButtonDpadDown"),
        Left: wc("padButtonDpadLeft"),
        Right: wc("padButtonDpadRight"),
        Home: wc("padButtonHome"),
        LeftStick: wc("padButtonLeftStick"),
        RightStick: wc("padButtonRightStick")
      },
      UX = {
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
          View: wc("padButtonCreate"),
          Menu: wc("padButtonOptions")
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
      pX = (UU, pU) => {
        var aU;
        const EU = null !== (aU = UX[UU][pU]) && void 0 !== aU ? aU : Oc[pU];
        return "string" === typeof EU ? EU : (0, cU.G)(mc.f.get().getCurrentLanguageCode(), EU.translationKey)
      },
      aX = UU => {
        let {
          glyph: pU,
          family: aU,
          className: EU
        } = UU;
        const cU = (0, nU.C)(),
          XU = null !== aU && void 0 !== aU ? aU : cU,
          dU = (0, Sc.g)(XU, pU);
        return (0, YU.jsx)("span", {
          className: uU()("ControllerGlyph", EU),
          role: "img",
          "aria-label": pX(XU, pU),
          style: {
            "--pad-glyph-mask": `url(${dU})`,
            "--pad-glyph-aspect": (0, Sc.d)(XU, pU)
          }
        })
      };
    var EX = aU(2716);
    const cX = UU => {
      let {
        action: pU
      } = UU;
      const {
        t: aU
      } = (0, cU.J)();
      switch (pU.kind) {
        case "reload":
          return (0, YU.jsx)("span", {
            children: aU("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, YU.jsx)(EX.c, {
            text: pU.description ? [{
              icon: pU.icon
            }, ` ${pU.description}`] : [{
              icon: pU.icon
            }]
          });
        case "touchButton":
          return (0, YU.jsx)(EX.c, {
            text: pU.label
          })
      }
    };
    var XX = aU(13808);
    const dX = UU => {
      let {
        hold: pU
      } = UU;
      return (0, YU.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${pU.holdMs}ms`
        },
        children: (0, YU.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, pU.id)
    };
    var HX = aU(13836),
      sX = aU(13845),
      hX = aU(13848),
      DX = aU(13830);
    const vX = () => {
        const {
          gameState: UU
        } = (0, sU.o)(["gameState"]), pU = (0, nU.y)(), [EU, cU] = (0, zU.useState)(!1), [XU, dU] = (0, zU.useState)(!1);
        return (0, zU.useEffect)((() => {
          "inGame" === UU && cU(!0)
        }), [UU]), (0, zU.useEffect)((() => {
          if (!EU) return;
          let UU = null,
            pU = !1;
          return Promise.all([aU.e(103), aU.e(102), aU.e(123), aU.e(351), aU.e(352), aU.e(113), aU.e(125), aU.e(335)]).then((() => aU(44912))).then((UU => UU.startWasmPadGameplay)).then((aU => {
            pU || (UU = aU())
          })).catch((UU => {
            console.error("Pad gameplay failed to load", UU), pU || dU(!0)
          })), () => {
            var aU;
            pU = !0, null === (aU = UU) || void 0 === aU || aU()
          }
        }), [EU]), (0, zU.useEffect)((() => {
          XU && pU && (dU(!1), kc.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((UU => {
            !0 === UU && (0, oc.reloadBloxd)()
          })))
        }), [XU, pU]), (0, YU.jsxs)(YU.Fragment, {
          children: [(0, YU.jsx)(AX, {}), (0, YU.jsx)(nX, {}), (0, YU.jsx)(MX, {})]
        })
      },
      AX = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, nU.y)(), {
          gameState: aU,
          isUiHidden: EU
        } = (0, sU.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: XU
        } = (0, AU.p)(), dU = (0, XX.g)(), HU = (0, XX.h)(), [hU, vU] = (0, zU.useState)(hX.e);
        return (0, gc.c)(DX.l, vU), !pU || XU || EU || "inGame" !== aU || !dU && !hU ? null : (0, YU.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [dU && (0, YU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, YU.jsx)(aX, {
              glyph: (0, DU.l)("actionButton")
            }), (0, YU.jsx)(cX, {
              action: dU
            }), HU && (0, YU.jsx)("span", {
              className: "PadActionHintMore",
              children: UU("controller:gameplayActionWheelHint")
            })]
          }), hU && (0, YU.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, YU.jsx)(aX, {
              glyph: (0, DU.l)("pickBlock")
            }), (0, YU.jsx)("span", {
              children: UU("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      nX = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, nU.y)(), {
          gameState: aU,
          isUiHidden: EU
        } = (0, sU.o)(["gameState", "isUiHidden"]), [XU, dU] = (0, zU.useState)(HX.e);
        return (0, gc.c)(DX.k, dU), pU && !EU && "inGame" === aU && XU ? (0, YU.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, YU.jsx)("span", {
            children: UU("controller:gameplayDropStack")
          }), (0, YU.jsx)(dX, {
            hold: XU
          })]
        }) : null
      },
      MX = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, nU.y)(), {
          gameState: aU,
          isUiHidden: EU
        } = (0, sU.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: XU
        } = (0, AU.p)(), [dU, HU] = (0, zU.useState)(sX.b);
        return (0, gc.c)(DX.j, HU), pU && !EU && "inGame" === aU && dU ? (0, YU.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!XU && (0, YU.jsx)(aX, {
            glyph: (0, DU.l)("attack")
          }), (0, YU.jsx)("span", {
            children: UU("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var KX = aU(13855),
      VX = aU(5093),
      bX = aU(13264);
    const CX = UU => UU && !(0, KX.b)(Pa.e.get("shopInfo")),
      rX = () => {
        const UU = "inGame" === (0, sU.o)(["gameState"]).gameState;
        return (0, VX.g)("shopInfo", (() => {
          (0, bX.i)(CX(UU))
        })), (0, zU.useEffect)((() => {
          (0, bX.i)(CX(UU))
        }), [UU]), null
      },
      TX = () => {
        const {
          t: UU
        } = (0, cU.J)(), {
          hideButtonHints: pU
        } = (0, AU.p)();
        (0, nU.C)();
        const aU = (0, yp.k)();
        return (0, zU.useEffect)((() => Ta()), []), (0, YU.jsxs)(YU.Fragment, {
          children: [(0, YU.jsx)(iU, {
            placer: Ca.ring,
            className: "InventorySlotCursorRing"
          }), aU.showing && !pU && (0, YU.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: yU(aU).map((pU => {
              let {
                actions: EU,
                labelKey: cU
              } = pU;
              return (0, YU.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [EU.map((UU => (0, YU.jsx)(aX, {
                  glyph: (0, DU.l)(UU)
                }, UU))), (0, YU.jsx)("span", {
                  children: UU(`controller:${cU}`)
                }), "inventoryDrop" === cU && aU.dropStackHold && (0, YU.jsx)(dX, {
                  hold: aU.dropStackHold
                })]
              }, cU)
            }))
          })]
        })
      },
      fX = [{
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
      WX = UU => Array.from(UU).map((UU => ({
        type: "char",
        char: UU,
        width: 1
      }))),
      qX = function(UU) {
        return {
          type: "command",
          command: UU,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      lX = [qX("page", 2), qX("otherPage"), qX("caretLeft"), qX("space", 3), qX("caretRight"), qX("close", 1.5), qX("submit", 1.5)],
      RX = [qX("page", 2), qX("otherPage"), qX("caretLeft"), qX("space", 2), qX("caretRight"), qX("newline"), qX("close", 1.5), qX("submit", 1.5)],
      FX = [
        [...WX("1234567890"), qX("backspace")], WX("qwertyuiop/"), WX("asdfghjkl'?"), [qX("shift", 2), ...WX("zxcvbnm,.")]
      ],
      PX = [
        [...WX("1234567890"), qX("backspace")], WX("!@#$%^&*()/"), WX('-_=+[]{};:"'), WX("~`|\\<>'\u20ac\xa3,.")
      ],
      IX = {
        letters: FX,
        accents: [
          [...WX("1234567890"), qX("backspace")], WX("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), WX("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [qX("shift", 2), ...WX("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: PX
      },
      ZX = (UU, pU) => [...IX[UU], pU ? RX : lX],
      xX = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      zX = (UU, pU) => "letters" === UU ? pU ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === UU ? "symbols" : "accents"
      },
      BX = function(UU, pU) {
        const aU = ZX(UU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === pU) return aU;
        const EU = Math.min(2, uX(aU[0]) / pU);
        return [Array.from({
          length: pU
        }, ((UU, pU) => ({
          type: "phrase",
          phraseIndex: pU,
          width: EU
        }))), ...aU]
      },
      uX = UU => UU.reduce(((UU, pU) => UU + pU.width), 0),
      YX = UU => Math.max(...UU.map(uX)),
      NX = (UU, pU) => {
        const aU = UU[pU.row];
        let EU = (YX(UU) - uX(aU)) / 2;
        for (let cU = 0; cU < pU.col; cU++) EU += aU[cU].width;
        return EU + aU[pU.col].width / 2
      },
      LX = (UU, pU, aU) => {
        let EU = 0,
          cU = 1 / 0;
        for (let XU = 0; XU < UU[pU].length; XU++) {
          const dU = Math.abs(NX(UU, {
            row: pU,
            col: XU
          }) - aU);
          dU < cU - 1e-9 && (EU = XU, cU = dU)
        }
        return EU
      },
      GX = (UU, pU) => {
        const aU = Math.max(0, Math.min(UU.length - 1, pU.row));
        return {
          row: aU,
          col: Math.max(0, Math.min(UU[aU].length - 1, pU.col))
        }
      },
      SX = (UU, pU, aU, EU) => {
        if ("Left" === aU || "Right" === aU) {
          const EU = UU[pU.row].length,
            cU = (pU.col + ("Right" === aU ? 1 : -1) + EU) % EU,
            XU = {
              row: pU.row,
              col: cU
            };
          return {
            pos: XU,
            preferredX: NX(UU, XU)
          }
        }
        const cU = (pU.row + ("Down" === aU ? 1 : -1) + UU.length) % UU.length;
        return {
          pos: {
            row: cU,
            col: LX(UU, cU, EU)
          },
          preferredX: EU
        }
      },
      iX = (UU, pU) => {
        for (let aU = 0; aU < UU.length; aU++) {
          const EU = UU[aU].findIndex((UU => "char" === UU.type && UU.char === pU));
          if (-1 !== EU) return {
            row: aU,
            col: EU
          }
        }
        return null
      },
      jX = (UU, pU, aU) => "once" === UU && pU - aU <= 400 ? "caps" : "off" === UU ? "once" : "off",
      eX = UU => UU.toLowerCase() !== UU.toUpperCase(),
      QX = (UU, pU) => "once" === UU && eX(pU) ? "off" : UU,
      tX = (UU, pU, aU) => {
        if ("symbols" === pU || "off" === aU) return UU;
        const EU = UU.toUpperCase();
        return 1 === EU.length ? EU : UU
      };
    var JX = aU(13726),
      yX = aU(13872);
    const kX = {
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
      oX = ["DH", "nameTag"],
      gX = UU => {
        const pU = UU.target instanceof HTMLTextAreaElement && !oX.includes(UU.kind);
        return BX(UU.page, "chat" === UU.kind ? yX.f.length : 0, pU)
      },
      mX = UU => {
        const pU = UU.getBoundingClientRect(),
          aU = window.innerHeight,
          EU = pU.top + pU.height / 2 < aU / 2 ? "bottom" : "top",
          cU = "bottom" === EU ? aU - pU.bottom - 6 : pU.top - 6;
        return {
          placement: EU,
          maxHeightPx: Math.min(.46 * aU, Math.max(.3 * aU, cU))
        }
      },
      wX = UU => {
        (0, wa.g)(UU) ? (0, wa.c)().close(): (Ic.noteChosenStop(UU), UU.blur())
      };
    class OX {
      constructor(UU) {
        this.host = UU, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(UU, pU) {
        this.phraseTexts = UU, this.phrasesFill = pU
      }
      pressKey(UU) {
        const pU = this.host.getState(),
          aU = gX(pU),
          EU = aU[UU.row][UU.col];
        this.host.setState({
          ...pU,
          focus: UU,
          preferredX: NX(aU, UU)
        }), "char" === EU.type ? this.typeChar(EU.char) : "command" === EU.type ? this.runCommand(EU.command) : this.sendPhrase(EU.phraseIndex)
      }
      runCommand(UU) {
        const pU = this.host.getState();
        switch (UU) {
          case "backspace":
            (0, tU.e)(pU.target);
            break;
          case "space":
            (0, tU.g)(pU.target, " ");
            break;
          case "newline":
            (0, tU.g)(pU.target, "\n");
            break;
          case "caretLeft":
            (0, tU.k)(pU.target, -1);
            break;
          case "caretRight":
            (0, tU.k)(pU.target, 1);
            break;
          case "shift": {
            const UU = performance.now();
            this.host.setState({
              ...pU,
              shift: jX(pU.shift, UU, this.lastShiftPressMs)
            }), this.lastShiftPressMs = UU;
            break
          }
          case "page":
          case "otherPage": {
            const aU = zX(pU.page, pU.accentsFirst)[UU];
            this.host.setState({
              ...pU,
              page: aU,
              focus: GX(gX({
                ...pU,
                page: aU
              }), pU.focus)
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
            (0, wa.g)(pU.target) && (0, wa.c)().selectNextChannel()
        }
      }
      submit() {
        var UU, pU;
        const {
          target: aU
        } = this.host.getState();
        this.host.hide(), (0, wa.g)(aU) ? (0, wa.c)().submit() : (Ic.noteChosenStop(aU), null === (UU = (pU = (0, wa.e)(aU)).submit) || void 0 === UU || UU.call(pU), document.activeElement === aU && aU.blur())
      }
      close() {
        const {
          target: UU
        } = this.host.getState();
        this.host.hide(), wX(UU)
      }
      typeChar(UU) {
        const {
          target: pU,
          page: aU,
          shift: EU
        } = this.host.getState();
        (0, tU.g)(pU, tX(UU, aU, EU)), this.host.setState({
          ...this.host.getState(),
          shift: QX(EU, UU)
        })
      }
      sendPhrase(UU) {
        if (this.phrasesFill) {
          const {
            target: pU
          } = this.host.getState(), aU = this.phraseTexts[UU];
          aU && (pU.setSelectionRange(0, pU.value.length), (0, tU.g)(pU, aU))
        } else yX.i.claim(performance.now()) && (this.host.hide(), (0, wa.c)().sendLine(this.phraseTexts[UU]))
      }
    }
    var Ud = aU(13744);
    const pd = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Ed = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class cd {
      constructor(UU, pU) {
        this.host = UU, this.editor = pU, this.lastDirection = null, this.navRepeat = new MU.b((0, KU.b)(pd)), this.commandRepeats = new Map(fX.filter((UU => {
          let {
            repeats: pU
          } = UU;
          return pU
        })).map((UU => {
          let {
            command: pU
          } = UU;
          return [pU, (0, KU.b)(Ed)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const UU of this.commandRepeats.values()) UU.reset()
      }
      onVisibleFrame(UU) {
        const pU = performance.now();
        for (const {
            command: cU,
            action: XU
          }
          of fX) {
          const aU = (0, DU.l)(XU),
            EU = this.commandRepeats.get(cU);
          if ((EU ? EU.update(UU.isHeld(aU), pU) : UU.wasPressed(aU)) && (this.editor.runCommand(cU), !this.host.getState().visible)) return
        }
        if (UU.wasPressed((0, DU.l)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const aU = this.readNavDirection(UU);
        this.lastDirection = aU;
        const EU = this.navRepeat.update(aU, pU);
        EU && this.navigate(EU)
      }
      onHiddenFrame(UU, pU) {
        var aU;
        if (UU.wasPressed((0, DU.l)("keyboardClose"))) return void wX(pU);
        const EU = (0, DU.l)("keyboardType");
        if (UU.wasPressed(EU)) return vU.d.consumeButton(EU), void this.host.open(pU);
        const cU = this.readNavDirection(UU),
          XU = null !== cU && cU !== this.lastDirection;
        if (this.lastDirection = cU, !XU || (0, wa.g)(pU)) return;
        const dU = (null === (aU = (0, uE.f)()) || void 0 === aU ? void 0 : aU.root.contains(pU)) || null !== pU.closest(".EntireInventoryWrapper");
        wX(pU), dU && vU.d.handOffHeldInput()
      }
      navigate(UU) {
        const pU = this.host.getState();
        if ("Up" === UU && 0 === pU.focus.row && "chat" === pU.kind) return (0, wa.c)().stepHistory(), void this.host.setState({
          ...pU
        });
        const aU = SX(gX(pU), pU.focus, UU, pU.preferredX);
        this.host.setState({
          ...pU,
          focus: aU.pos,
          preferredX: aU.preferredX
        })
      }
      readNavDirection(UU) {
        for (const pU of MU.B)
          if (UU.isHeld(pU)) return pU;
        return (0, MU.cb)((0, MU.l)(UU.leftStick, (0, AU.i)().moveDeadzone))
      }
    }
    const Xd = ["Up", "Down", "Left", "Right"],
      dd = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]),
      Hd = UU => !UU.repeat && !dd.has(UU.key) && !(0, JX.b)(UU.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(UU.key);
    const sd = new class {
      constructor() {
        this.state = kX, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new OX(this), this.padInput = new cd(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(UU) {
        const pU = UU.visible !== this.state.visible;
        this.state = UU;
        for (const aU of this.listeners) aU();
        pU && hU.n.Ov(Ud.e, UU.visible)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      install() {
        const UU = vU.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, tU.h)(document.activeElement),
            onFrame: UU => {
              this.onFrame(UU)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: UU => Xd.includes(UU) || !this.state.visible && UU === (0, DU.l)("keyboardType")
          }),
          pU = UU => {
            const pU = UU.target;
            (0, tU.h)(pU) && (pU === this.pendingChatInput || (0, nU.k)() ? this.open(pU) : this.state.visible && pU !== this.state.target && (this.ownedField = null, this.hide()))
          },
          aU = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          EU = UU => {
            UU.isTrusted && this.state.visible && Hd(UU) && this.hide()
          },
          cU = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...mX(this.state.target)
            })
          };
        document.addEventListener("focusin", pU, !0), document.addEventListener("focusout", aU, !0), window.addEventListener("keydown", EU, !0), window.addEventListener("resize", cU);
        const XU = hU.n.subscribe(DX.c, (() => {
            this.openChat()
          })),
          dU = hU.n.subscribe(Ud.f, (UU => {
            this.openForField(UU)
          }));
        return () => {
          UU(), document.removeEventListener("focusin", pU, !0), document.removeEventListener("focusout", aU, !0), window.removeEventListener("keydown", EU, !0), window.removeEventListener("resize", cU), hU.n.unsubscribe(XU), hU.n.unsubscribe(dU), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const UU = (0, wa.c)();
        UU ? document.activeElement !== UU.input ? (this.clearPendingChat(), this.pendingChatInput = UU.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), UU.open()) : this.open(UU.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(UU) {
        (0, tU.h)(UU) ? (document.activeElement !== UU && UU.focus(), document.activeElement === UU && this.open(UU)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", UU)
      }
      open(UU) {
        var pU;
        if (this.clearPendingChat(), this.ownedField = UU, this.state.visible && this.state.target === UU) return;
        this.restoreInputMode(), (0, tU.o)(UU), this.savedInputMode = UU.getAttribute("inputmode"), UU.setAttribute("inputmode", "none");
        const aU = {
          ...kX,
          visible: !0,
          target: UU,
          kind: (0, wa.g)(UU) ? "chat" : null !== (pU = (0, wa.e)(UU).kind) && void 0 !== pU ? pU : null,
          accentsFirst: (EU = mc.f.get().getCurrentLanguageCode(), xX.has(EU)),
          ...mX(UU)
        };
        var EU;
        const cU = gX(aU),
          XU = iX(cU, "q");
        this.padInput.reset(), this.setState({
          ...aU,
          focus: XU,
          preferredX: NX(cU, XU)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(kX))
      }
      onFrame(UU) {
        if (this.releaseLostField()) return;
        const pU = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(UU) : (0, tU.h)(pU) && this.padInput.onHiddenFrame(UU, pU)
      }
      releaseLostField() {
        const UU = this.ownedField;
        return !(null === UU || UU.isConnected && document.activeElement === UU) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: UU
        } = this.state;
        UU && (null === this.savedInputMode ? UU.removeAttribute("inputmode") : UU.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var hd = aU(13875),
      Dd = aU(3921),
      vd = aU(1651);
    const Ad = new Map(fX.map((UU => {
        let {
          command: pU,
          action: aU
        } = UU;
        return [pU, aU]
      }))),
      nd = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Md = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        DH: "controller:keyboardTargetBookTitle"
      },
      Kd = () => {
        const [UU, pU] = (0, zU.useState)(sd.getState());
        return (0, zU.useEffect)((() => sd.subscribe((() => {
          pU(sd.getState())
        }))), []), UU
      },
      Vd = () => {
        const [, UU] = (0, zU.useReducer)((UU => UU + 1), 0);
        return UU
      },
      bd = UU => {
        const pU = Vd();
        (0, zU.useEffect)((() => {
          if (!UU) return;
          const aU = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const cU of aU) UU.addEventListener(cU, pU);
          document.addEventListener("selectionchange", pU);
          const EU = new MutationObserver(pU);
          return EU.observe(UU, {
            attributeFilter: ["placeholder"]
          }), () => {
            EU.disconnect();
            for (const EU of aU) UU.removeEventListener(EU, pU);
            document.removeEventListener("selectionchange", pU)
          }
        }), [UU, pU])
      },
      Cd = UU => {
        UU.preventDefault()
      },
      rd = UU => {
        "mouse" !== UU.pointerType && UU.preventDefault()
      },
      Td = () => {
        var UU;
        const {
          t: pU
        } = (0, cU.J)(), aU = Kd(), EU = (0, nU.y)(), XU = (0, zU.useRef)(null);
        (0, AU.p)(), (0, nU.C)(), (0, zU.useEffect)((() => {
          const UU = sd.install(),
            pU = null;
          return () => {
            UU(), null === pU || void 0 === pU || pU()
          }
        }), []);
        const dU = (0, hd.r)(),
          HU = aU.visible && "chat" === aU.kind ? aU.target : null;
        bd(HU);
        const sU = null !== (UU = null === HU || void 0 === HU ? void 0 : HU.value) && void 0 !== UU ? UU : "",
          hU = (0, yX.c)(sU, sU.startsWith("/") ? (0, Dd.d)() : [], yX.f.length),
          vU = sU.startsWith("/"),
          MU = vU ? yX.f.map(((UU, pU) => {
            var aU;
            return null !== (aU = hU[pU]) && void 0 !== aU ? aU : ""
          })) : dU;
        if ((0, zU.useEffect)((() => {
            sd.editor.setPhraseRow(MU, vU)
          })), (0, zU.useEffect)((() => {
            const UU = XU.current;
            if (UU) return UU.addEventListener("touchstart", Cd, {
              passive: !1
            }), () => {
              UU.removeEventListener("touchstart", Cd)
            }
          }), [aU.visible]), !aU.visible) return null;
        const KU = gX(aU),
          VU = YX(KU),
          bU = UU => {
            switch (UU) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === aU.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return nd[zX(aU.page, aU.accentsFirst)[UU]];
              case "space":
                return pU("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return pU("chat" === aU.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          },
          CU = UU => "char" === UU.type ? tX(UU.char, aU.page, aU.shift) : "phrase" === UU.type ? MU[UU.phraseIndex] : bU(UU.command),
          rU = UU => {
            sd.editor.pressKey(UU)
          };
        return (0, YU.jsxs)(vd.e, {
          level: 3,
          ref: XU,
          className: uU()(wa.k, "top" === aU.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: aU.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": KU.length,
            "--pad-keyboard-height": `${aU.maxHeightPx}px`
          },
          onPointerDown: rd,
          onMouseDown: Cd,
          children: [(0, YU.jsx)(fd, {
            target: aU.target,
            label: aU.kind ? pU(Md[aU.kind]) : aU.target.placeholder || pU("controller:keyboardTargetText")
          }), (0, YU.jsx)("div", {
            className: "PadKeyboardRows",
            children: KU.map(((UU, pU) => (0, YU.jsx)("div", {
              className: uU()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === UU[0].type
              }),
              children: UU.map(((UU, cU) => {
                const XU = EU && aU.focus.row === pU && aU.focus.col === cU,
                  dU = "command" === UU.type ? Ad.get(UU.command) : void 0;
                return (0, YU.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: UU.width / VU * 100 + "%"
                  },
                  children: (0, YU.jsxs)(vd.e, {
                    level: 2,
                    className: uU()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: XU,
                      PadKeyboardKeyCommand: "command" === UU.type,
                      PadKeyboardKeyPhrase: "phrase" === UU.type,
                      PadKeyboardKeyActive: "command" === UU.type && "shift" === UU.command && "off" !== aU.shift,
                      PadKeyboardKeySubmit: "command" === UU.type && "submit" === UU.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      rU({
                        row: pU,
                        col: cU
                      })
                    },
                    onTouchEnd: UU => {
                      var aU, EU;
                      UU.preventDefault(), aU = UU.changedTouches[0], EU = UU.currentTarget.getBoundingClientRect(), aU && aU.clientX >= EU.left && aU.clientX <= EU.right && aU.clientY >= EU.top && aU.clientY <= EU.bottom && rU({
                        row: pU,
                        col: cU
                      })
                    },
                    children: [(0, YU.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: CU(UU)
                    }), EU && dU && (0, YU.jsx)(aX, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, DU.l)(dU)
                    })]
                  })
                }, cU)
              }))
            }, pU)))
          })]
        })
      },
      fd = UU => {
        let {
          target: pU,
          label: aU
        } = UU;
        bd(pU);
        const EU = (0, zU.useRef)(null),
          cU = (0, zU.useRef)(null),
          XU = pU instanceof HTMLTextAreaElement;
        (0, zU.useLayoutEffect)((() => {
          const UU = EU.current,
            pU = cU.current;
          XU ? UU.scrollTop = pU.offsetTop - UU.clientHeight / 2 : UU.scrollLeft = pU.offsetLeft - UU.clientWidth / 2
        }));
        const {
          value: dU,
          start: HU,
          end: sU
        } = (0, tU.q)(pU), hU = "password" === pU.type ? "\u2022".repeat(dU.length) : dU;
        return (0, YU.jsxs)(vd.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, YU.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: aU
          }), (0, YU.jsxs)("div", {
            ref: EU,
            className: uU()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: XU
            }),
            children: [(0, YU.jsx)("span", {
              children: hU.slice(0, HU)
            }), (0, YU.jsx)("span", {
              ref: cU,
              className: "PadKeyboardCaret"
            }), HU !== sU && (0, YU.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: hU.slice(HU, sU)
            }), (0, YU.jsx)("span", {
              children: hU.slice(sU)
            }), 0 === hU.length && pU.placeholder && pU.placeholder !== aU && (0, YU.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: pU.placeholder
            })]
          })]
        })
      };
    var Wd = aU(1944),
      qd = aU(7222);
    const ld = function() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return pU.map(DU.l)
      },
      Rd = (UU, pU) => {
        const aU = TE(UU);
        return aU ? [{
          glyphs: [aU],
          labelKey: pU
        }] : []
      },
      Fd = () => {
        var UU;
        const pU = vU.d.getActiveConsumerName(),
          aU = (0, qd.f)();
        if (aU) {
          const UU = (0, DU.l)(aU),
            pU = !("emoteWheel" === aU && "wheel" === (0, AU.i)().emoteButton) && (0, MU.H)(vU.d.getLastFrame().values, UU) ? {
              glyphs: [UU],
              labelKey: "controller:wheelReleaseToPick"
            } : {
              glyphs: ld("menuConfirm"),
              labelKey: "controller:menusSelect"
            };
          return [{
            glyphs: [(0, DU.D)(UU)],
            labelKey: "controller:wheelChoose"
          }, pU, {
            glyphs: ld("menuBack"),
            labelKey: "controller:wheelClose"
          }]
        }
        const EU = (0, uE.f)();
        if (!EU || "focus" !== pU && "cursor" !== pU) return (0, qd.d)(DU.l);
        const cU = [],
          XU = {
            glyphs: ld("menuBack"),
            labelKey: "controller:menusBack"
          },
          dU = (0, jU.s)(EU.root),
          HU = dU ? !(0, oU.v)(dU) : Boolean(EU.layer.close),
          hU = !dU && EU.layer.closeLabelKey ? EU.layer.closeLabelKey : XU.labelKey,
          nU = HU ? [{
            ...XU,
            labelKey: hU
          }] : [],
          KU = pE(EU.layer.kind) ? [{
            glyphs: ld("chat"),
            labelKey: "controller:menusQuickChat"
          }] : [];
        if ("cursor" === pU) return cU.push({
          glyphs: ld("menuConfirm"),
          labelKey: "controller:menusClick"
        }), cU.push({
          glyphs: ld("menuSecondary"),
          labelKey: "controller:menusRightClick"
        }), cU.push(...nU), cU.push(...KU), cU.push({
          glyphs: ["RightStick"],
          labelKey: "controller:menusScroll"
        }), gE() && cU.push({
          glyphs: ld("menuToggleCursor"),
          labelKey: "controller:menusFocusMode"
        }), cU;
        const VU = Ic.getFocused();
        VU && (0, ac.c)(VU) ? cU.push({
          glyphs: ["Left", "Right"],
          labelKey: "controller:menusAdjust"
        }) : VU && (0, jU.C)(VU) ? cU.push({
          glyphs: [],
          labelKey: "controller:menusUseMouse"
        }) : null !== VU && void 0 !== VU && VU.matches("[data-pad-no-action]") || cU.push({
          glyphs: ld("menuConfirm"),
          labelKey: "controller:menusSelect"
        });
        const bU = VU ? null === (UU = ua(VU)) || void 0 === UU ? void 0 : UU.dataset.padSecondary : void 0;
        bU && cU.push({
          glyphs: ld("menuSecondary"),
          labelKey: bU
        }), cU.push(...null !== VU && void 0 !== VU && VU.closest("[data-pad-friends-column]") ? [XU] : nU), cU.push(...KU);
        const CU = "home" === EU.layer.kind;
        if (lE(EU.root) || !HE(EU.root) && !RE(EU) ? CU && cU.push({
            glyphs: ld("menuTabPrevious", "menuTabNext"),
            labelKey: "controller:menusRows"
          }) : cU.push({
            glyphs: ld("menuTabPrevious", "menuTabNext"),
            labelKey: "controller:menusTabs"
          }), CU && (cU.push(...Rd("inventory", "controller:menusFriends")), bU || cU.push({
            glyphs: ld("menuSecondary"),
            labelKey: "controller:menusSearch"
          }), cU.push(...Rd("pause", "general:menu")), cU.push(...Rd("leaderboard", "controller:menusNotifications"))), "inGame" === sU.e.get("gameState") && "popup" !== EU.layer.kind && (0, la.u)()) {
          const UU = (0, Fa.r)(Ra.d.stack()) && qE();
          cU.push(...Rd("leaderboard", UU ? "controller:menusLobby" : "controller:menusClose"))
        }
        return cU.push({
          glyphs: ld("menuToggleCursor"),
          labelKey: "controller:menusCursorMode"
        }), cU
      },
      Pd = (UU, pU) => `${UU.map((UU=>`${UU.glyphs.join("+")}:${UU.labelKey}`)).join("|")}@${pU}`,
      Id = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Zd = "--pad-hint-bar-clearance",
      xd = "[data-pad-hint-bar-avoid]",
      zd = (UU, pU) => {
        const aU = UU.closest(xd);
        return aU ? [aU] : ("popup" === pU ? document : UU).querySelectorAll(xd)
      },
      Bd = UU => {
        const pU = [];
        for (const aU of UU)(0, oU.p)(aU) && pU.push(aU.getBoundingClientRect());
        return pU
      },
      ud = UU => {
        if (!UU) return null;
        const pU = (0, uE.f)(),
          aU = pU ? Bd(zd(pU.root, pU.layer.kind)) : [],
          EU = !pU || pU.root.hasAttribute("data-pad-shows-hud");
        if (((0, qd.j)(null === pU || void 0 === pU ? void 0 : pU.layer.kind, (0, qd.k)()) || EU) && aU.push(...Bd(document.querySelectorAll(Id.join(",")))), 0 === aU.length) return null;
        const {
          width: cU,
          height: XU
        } = UU.getBoundingClientRect(), dU = window.innerHeight - 8, HU = (0, qd.n)(dU, {
          width: cU,
          height: XU
        }, window.innerWidth / 2, aU, 8);
        return HU === dU ? null : Math.round(window.innerHeight - HU)
      },
      Yd = UU => {
        const pU = document.documentElement.style,
          aU = UU ? `${Math.round(window.innerHeight-UU.getBoundingClientRect().top)}px` : "";
        pU.getPropertyValue(Zd) !== aU && (aU ? pU.setProperty(Zd, aU) : pU.removeProperty(Zd))
      },
      Nd = () => {
        const {
          t: UU
        } = (0, cU.J)(), {
          hideButtonHints: pU
        } = (0, AU.p)(), aU = (0, nU.y)(), [EU, XU] = (0, zU.useState)(!1), [dU, sU] = (0, zU.useState)([]), [hU, DU] = (0, zU.useState)(null), vU = (0, zU.useRef)(null), MU = (0, zU.useRef)(null);
        (0, gc.c)(Ud.e, (UU => {
          XU(UU)
        })), (0, gc.c)(qd.l, (() => {
          var UU;
          null === (UU = MU.current) || void 0 === UU || UU.call(MU)
        }));
        const KU = aU && !pU && !EU;
        return (0, zU.useEffect)((() => {
          if (!KU) return;
          let UU = null;
          const pU = () => {
            const pU = Fd(),
              aU = ud(vU.current),
              EU = Pd(pU, aU);
            EU !== UU && (UU = EU, (0, HU.unstable_batchedUpdates)((() => {
              sU(pU), DU(aU)
            }))), Yd(vU.current)
          };
          pU(), MU.current = pU;
          const aU = requestAnimationFrame(pU),
            EU = setInterval(pU, 150);
          return () => {
            MU.current = null, cancelAnimationFrame(aU), clearInterval(EU), Yd(null)
          }
        }), [KU]), (0, zU.useLayoutEffect)((() => {
          if (!KU) return;
          if (0 === dU.length) return void Yd(null);
          const UU = ud(vU.current);
          UU === hU ? Yd(vU.current) : DU(UU)
        }), [KU, dU, hU]), KU && 0 !== dU.length ? (0, YU.jsx)("div", {
          ref: vU,
          className: "PadButtonHintBar SmallTextBold",
          style: null === hU ? void 0 : {
            bottom: hU
          },
          "aria-hidden": !0,
          children: dU.map((pU => (0, YU.jsxs)("div", {
            className: "PadButtonHint",
            children: [pU.glyphs.map((UU => (0, YU.jsx)(aX, {
              glyph: UU,
              className: "PadButtonHintGlyph"
            }, UU))), (0, YU.jsx)("span", {
              children: UU(pU.labelKey)
            })]
          }, pU.labelKey)))
        }) : null
      };
    var Ld = aU(1685);
    const Gd = [oU.d, "label", "[data-pad-slider]"].join(","),
      Sd = (UU, pU) => {
        for (let aU = UU; aU; aU = aU.parentElement)
          if (aU.contains(pU)) return aU;
        return null
      },
      jd = "data-pad-cursor-probe",
      ed = UU => {
        const pU = [];
        for (let EU = UU; EU && EU !== document.body && EU !== document.documentElement && (pU.push(EU), !(pU.length > 8)); EU = EU.parentElement);
        const aU = document.documentElement.classList.contains(nU.q) ? pU[pU.length - 1] : void 0;
        null === aU || void 0 === aU || aU.setAttribute(jd, "");
        try {
          return pU.map((UU => ({
            element: UU,
            cursor: getComputedStyle(UU).cursor
          })))
        } finally {
          null === aU || void 0 === aU || aU.removeAttribute(jd)
        }
      },
      Qd = UU => {
        var pU;
        const aU = ed(UU);
        if ("pointer" !== (null === (pU = aU[0]) || void 0 === pU ? void 0 : pU.cursor)) return null;
        let EU = 0;
        for (; EU + 1 < aU.length && "pointer" === aU[EU + 1].cursor;) EU++;
        return aU[EU].element
      },
      td = UU => {
        const pU = UU.closest(Gd);
        if (pU) {
          var aU, EU;
          const UU = null !== (aU = null === (EU = pU.parentElement) || void 0 === EU ? void 0 : EU.closest("[data-pad-focusable]")) && void 0 !== aU ? aU : pU;
          return (0, oU.v)(UU) ? {
            element: null,
            magnet: null
          } : {
            element: UU,
            magnet: pU
          }
        }
        const cU = Qd(UU);
        return {
          element: cU,
          magnet: cU
        }
      },
      Jd = (UU, pU) => {
        const aU = document.scrollingElement;
        if (!(aU instanceof HTMLElement)) return null;
        return ![document.documentElement, document.body].some((pU => {
          const aU = getComputedStyle(pU),
            EU = "y" === UU ? aU.overflowY : aU.overflowX;
          return "hidden" === EU || "clip" === EU
        })) && (0, xU.e)(aU, UU, pU) ? aU : null
      },
      yd = (UU, pU, aU, EU) => {
        const cU = EU.root.contains(UU) ? EU.root : null;
        for (let XU = UU; XU && XU !== document.body && XU !== document.documentElement; XU = XU.parentElement) {
          if (XU instanceof HTMLElement && (0, xU.p)(XU, pU) && (0, xU.e)(XU, pU, aU)) return XU;
          if (XU === cU) break
        }
        return "home" === EU.layer.kind || "gamePage" === EU.layer.kind ? Jd(pU, aU) : null
      },
      kd = UU => {
        var pU;
        const aU = (0, uE.f)();
        return !(aU && !aU.root.contains(UU) && !UU.closest(".tooltip-container")) || !(null !== (pU = document.getElementById("root")) && void 0 !== pU && pU.contains(UU))
      },
      od = UU => {
        const pU = (UU, pU) => (UU ? 1 : 0) - (pU ? 1 : 0);
        return {
          x: pU(UU.isHeld("Right"), UU.isHeld("Left")),
          y: pU(UU.isHeld("Down"), UU.isHeld("Up"))
        }
      };
    const gd = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, KU.b)(MU.w), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const UU = vU.d.register({
              name: "cursor",
              isActive: () => "cursor" === wE(),
              onFrame: UU => {
                this.onFrame(UU)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: UU => (0, vU.f)(UU) || UU === (0, DU.l)("menuConfirm") && (0, jU.D)((0, nU.d)())
            }),
            pU = (0, uE.g)((UU => {
              const pU = UU.getRoot();
              pU && this.layerPoints.delete(pU), pU === this.layerRoot && (this.layerRoot = null)
            })),
            aU = hU.n.subscribe("appManagerUpdated|activeInputDevice", (UU => {
              "gamepad" !== UU && this.active && !this.hidden && this.hide()
            }));
          return () => {
            UU(), pU(), hU.n.unsubscribe(aU), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, nU.k)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Ov()
        }
        activate(UU) {
          this.active = !0, this.hidden = !1;
          const pU = yE();
          !pU || pU.root && pU.root !== UU.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(UU), this.jumpTo(pU.point))
        }
        jumpTo(UU) {
          this.state = {
            x: UU.x,
            y: UU.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Ov())
        }
        onFrame(UU) {
          const pU = (0, uE.f)();
          if (!pU) return;
          if (this.active || this.activate(pU), this.followPage(pU)) return;
          this.followLayer(pU);
          const aU = UU.wokeDevice ? (0, nU.d)() : null;
          if (aU && this.jumpTo(aU), !(0, nU.k)()) return void this.hide();
          const EU = (0, DU.l)("menuToggleCursor");
          if (UU.wasPressed(EU)) return vU.d.consumeButton(EU), void tE(this.getHandoff(null));
          if (this.handBackToFocus(UU)) return;
          const cU = (0, DU.l)("menuConfirm"),
            XU = (0, DU.l)("menuSecondary");
          if (UU.wasPressed((0, DU.l)("menuBack"))) return (0, jU.j)(pU.root) || (0, jU.h)(pU.root) || (0, uE.d)(), void this.Ov();
          if (IE(null, UU, pU)) return UU.wasReleased(cU) && this.press && (this.updateHit(!1), this.updateConfirm(UU, cU)), void this.Ov();
          if (document.pointerLockElement) return void this.hide();
          const dU = OE() ? {
              x: 0,
              y: 0
            } : od(UU),
            HU = (0, AU.i)().moveDeadzone,
            sU = WU(UU.leftStick, HU) > 0 || 0 !== dU.x || 0 !== dU.y;
          if (this.hidden) {
            const pU = UU.wasPressed(cU),
              aU = UU.wasPressed(XU);
            if (!sU && !IU(UU.rightStick) && !pU && !aU && !UU.wokeDevice) return void this.Ov();
            if (this.hidden = !1, this.updateHit(!1), pU || aU) return pU && (this.press = {
              kind: "ignored"
            }, UU.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Ov()
          }
          this.movePendingPageStart(sU);
          const hU = this.getPoint();
          this.state = PU(this.state, {
            stick: UU.leftStick,
            moveDeadzone: HU,
            dpad: dU,
            dtMs: UU.dtMs,
            cursorSpeedPercent: (0, AU.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const MU = this.state.x !== hU.x || this.state.y !== hU.y,
            KU = [cU, XU].some((pU => UU.wasPressed(pU) || UU.wasReleased(pU)));
          (MU || KU || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(MU), this.updateConfirm(UU, cU), this.updateSecondary(UU, XU), this.updateScroll(UU, pU), this.Ov()
        }
        followPage(UU) {
          const pU = "home" === UU.layer.kind || "gamePage" === UU.layer.kind,
            aU = this.page;
          if (this.page = pU ? {
              key: (0, uE.k)(UU.layer),
              root: UU.root
            } : null, !this.page || !aU || aU.root !== UU.root || aU.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(UU), "hybrid" === QE()) return iE = null, GE = null, jE.lock(), !0;
          const {
            key: EU
          } = this.page;
          return this.pendingPageStart = {
            root: UU.root,
            key: EU,
            returning: Ic.notePageEnteredByCursor(EU),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(UU) {
          const pU = this.pendingPageStart;
          if (!pU) return;
          if (UU || pU.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const aU = pU.returning ? Ic.recallStop(pU.root, pU.key) : null;
          if (!aU && pU.returning && performance.now() - pU.enteredAtMs < 1e3) return;
          const EU = null !== aU && void 0 !== aU ? aU : Ic.pickInitial(pU.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: pU.enteredAtMs
          });
          EU && (this.pendingPageStart = null, this.jumpTo((0, jU.v)(EU)))
        }
        setLayer(UU) {
          this.layerRoot = UU.root, this.layerOrder = UU.order
        }
        followLayer(UU) {
          var pU;
          if (UU.root === this.layerRoot) return;
          null !== (pU = this.layerRoot) && void 0 !== pU && pU.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const aU = this.layerPoints.get(UU.root),
            EU = aU && UU.order <= this.layerOrder ? aU : Ic.getLayerStartPoint(UU.root);
          this.setLayer(UU), this.jumpTo(EU)
        }
        getHandoff(UU) {
          var pU;
          return {
            point: this.getPoint(),
            element: null !== (pU = this.interactive) && void 0 !== pU ? pU : this.findDraggedSliderNearby(),
            direction: UU
          }
        }
        findDraggedSliderNearby() {
          const UU = this.draggedSlider;
          if (null === UU || void 0 === UU || !UU.isConnected) return null;
          const pU = UU.getBoundingClientRect(),
            {
              y: aU
            } = this.getPoint();
          return aU >= pU.top - 40 && aU <= pU.bottom + 40 ? UU : null
        }
        handBackToFocus(UU) {
          if (!OE()) return !1;
          const pU = MU.B.find((pU => UU.wasPressed(pU)));
          return !!pU && (aU = this.getHandoff(pU), iE = NE(aU), GE = null, jE.lock(), vU.d.handOffHeldInput(), !0);
          var aU
        }
        getAssistContext() {
          const UU = this.interactive;
          if (null === UU || void 0 === UU || !UU.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const pU = UU.getBoundingClientRect();
          if (pU.width > .4 * window.innerWidth || pU.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const aU = (0, AU.i)().cursorMagnetism && !(0, Ld.h)(UU) && !UU.closest("[data-pad-slider]"),
            EU = this.magnet && this.magnet !== UU && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : pU;
          return {
            overInteractive: !0,
            magnetTarget: aU ? {
              x: EU.left + EU.width / 2,
              y: EU.top + EU.height / 2
            } : null
          }
        }
        updateHit(UU) {
          this.lastHitTestMs = performance.now();
          const pU = this.getPoint(),
            aU = document.elementFromPoint(pU.x, pU.y),
            EU = aU && !(0, bU.q)(aU) && kd(aU) ? aU : null;
          if (EU !== this.hit) return (0, jU.l)(this.hit, EU, pU), this.hit = EU, void this.setInteractive(EU ? td(EU) : {
            element: null,
            magnet: null
          });
          UU && EU && (0, jU.l)(EU, EU, pU)
        }
        setInteractive(UU) {
          let {
            element: pU,
            magnet: aU
          } = UU;
          this.interactive = pU, this.magnet = aU
        }
        clearHover() {
          this.hit && (0, jU.l)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const UU = this.hit;
          if (!UU || (0, jU.C)(UU)) return {
            kind: "ignored"
          };
          const pU = (0, ac.c)(UU),
            aU = UU.closest("[data-pad-slider]");
          return pU && aU ? {
            kind: "slider",
            slider: aU,
            adjuster: pU
          } : ((0, jU.m)(UU, this.getPoint()), {
            kind: "pointer",
            target: UU
          })
        }
        applySliderFraction(UU) {
          var pU;
          const aU = UU.slider.getBoundingClientRect(),
            EU = aU.height > aU.width,
            cU = null === (pU = UU.slider.querySelector("[data-pad-slider-handle]")) || void 0 === pU ? void 0 : pU.getBoundingClientRect(),
            XU = cU ? EU ? cU.height : cU.width : 0,
            dU = (EU ? aU.height : aU.width) - XU;
          if (dU <= 0) return;
          const HU = EU ? aU.bottom - XU / 2 - this.state.y : this.state.x - aU.left - XU / 2;
          UU.adjuster.setFraction(Math.max(0, Math.min(1, HU / dU)))
        }
        updateConfirm(UU, pU) {
          UU.wasPressed(pU) && (this.press = UU.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const aU = this.press;
          if (!aU) return;
          if (UU.isHeld(pU)) return "slider" === aU.kind && this.applySliderFraction(aU), void this.updateRepeat();
          this.press = null;
          const EU = this.repeated;
          if (this.endRepeat(), !UU.wasReleased(pU)) return void this.endPressWithoutClick(aU);
          const cU = this.getPoint(),
            XU = this.hit;
          if ("slider" === aU.kind && aU.adjuster.endDrag(), "pointer" === aU.kind) {
            const UU = null !== XU && void 0 !== XU ? XU : aU.target.isConnected ? aU.target : null;
            UU && (0, jU.o)(UU, cU);
            const pU = XU && aU.target.isConnected && !EU ? Sd(aU.target, XU) : null;
            pU && (Ic.noteCursorActivation(pU), (0, bU.h)(pU, new MouseEvent("click", (0, jU.J)(cU, 0, 0))), (0, jU.i)(pU), (0, jU.I)(pU) && (0, jU.H)(pU))
          }
        }
        beginRepeat() {
          var UU, pU, aU;
          const EU = null !== (UU = null === (pU = this.hit) || void 0 === pU ? void 0 : pU.closest("[data-pad-repeat]")) && void 0 !== UU ? UU : null;
          this.repeatStop = EU, this.repeatKey = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.getAttribute("data-pad-repeat")) && void 0 !== aU ? aU : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const UU = this.repeatStop;
          if (!UU) return;
          const pU = this.hit;
          UU.isConnected && !(0, oU.v)(UU) && UU.getAttribute("data-pad-repeat") === this.repeatKey && pU && UU.contains(pU) ? UU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ic.noteCursorActivation(UU), (0, Wa.e)((() => {
            (0, bU.h)(UU, new MouseEvent("click", (0, jU.J)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(UU) {
          "slider" === UU.kind && UU.adjuster.endDrag(), "pointer" === UU.kind && UU.target.isConnected && (0, jU.o)(UU.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(UU, pU) {
          UU.wasPressed(pU) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !UU.isHeld(pU) && (this.secondaryArmed = !1, UU.wasReleased(pU) && this.hit && (0, jU.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(UU, pU) {
          const aU = ZU(UU.rightStick, UU.dtMs);
          if (0 === aU.x && 0 === aU.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + aU.x,
            y: this.scrollRemainder.y + aU.y
          };
          const EU = Math.trunc(this.scrollRemainder.x),
            cU = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - EU,
            y: this.scrollRemainder.y - cU
          };
          const XU = this.hit;
          if (!XU) return;
          let dU = !1;
          if (0 !== cU) {
            const UU = yd(XU, "y", cU > 0 ? 1 : -1, pU);
            UU && (UU.scrollBy({
              top: cU,
              behavior: "instant"
            }), dU = !0)
          }
          if (0 !== EU) {
            const UU = yd(XU, "x", EU > 0 ? 1 : -1, pU);
            UU && (UU.scrollBy({
              left: EU,
              behavior: "instant"
            }), dU = !0)
          }
          dU && (this.lastHitTestMs = -1 / 0)
        }
        Ov() {
          QU.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      md = () => {
        const UU = Ic.getFocused();
        if (Ic.isActive() && null !== UU && void 0 !== UU && UU.isConnected) return UU;
        const pU = gd.getHighlighted();
        return null !== pU && void 0 !== pU && pU.isConnected ? pU : null
      },
      wd = (UU, pU) => {
        let aU = UU.left,
          EU = UU.top,
          cU = UU.right,
          XU = UU.bottom;
        for (const dU of pU) {
          if (!dU) continue;
          const UU = (0, xU.l)(dU);
          aU = Math.max(aU, UU.left), EU = Math.max(EU, UU.top), cU = Math.min(cU, UU.right), XU = Math.min(XU, UU.bottom)
        }
        return cU <= aU || XU <= EU ? null : {
          left: aU,
          top: EU,
          width: cU - aU,
          height: XU - EU
        }
      },
      Od = () => {
        const UU = (0, zU.useMemo)((() => new SU), []),
          pU = (0, nU.y)();
        return (0, zU.useEffect)((() => {
          if (!pU) return;
          let aU = 0,
            EU = {
              of: null,
              atMs: 0,
              list: []
            };
          const cU = UU => {
              const pU = performance.now();
              return (EU.of !== UU || pU - EU.atMs > 500) && (EU = {
                of: UU,
                atMs: pU,
                list: [(0, xU.g)(UU, "y"), (0, xU.g)(UU, "x")]
              }), EU.list
            },
            XU = document.getElementsByClassName(Uc),
            dU = UU => {
              for (const pU of [...XU]) pU !== UU && pU.classList.remove(Uc)
            },
            HU = () => {
              var pU;
              aU = requestAnimationFrame(HU);
              const EU = md();
              dU(EU), EU && !EU.classList.contains(Uc) && EU.classList.add(Uc);
              const XU = null !== (pU = null === EU || void 0 === EU ? void 0 : EU.closest("[data-pad-reticle-box]")) && void 0 !== pU ? pU : EU;
              UU.show(XU ? wd(XU.getBoundingClientRect(), cU(XU)) : null)
            };
          return aU = requestAnimationFrame(HU), () => {
            cancelAnimationFrame(aU), dU(null), UU.hide()
          }
        }), [pU, UU]), (0, YU.jsx)(iU, {
          placer: UU,
          className: "PadFocusRing"
        })
      },
      UH = (UU, pU) => {
        UU.style.transform = `translate3d(${pU.x}px, ${pU.y}px, 0)`, UU.classList.toggle("Visible", pU.visible), UU.classList.toggle("Pressed", pU.pressed)
      },
      pH = () => {
        const UU = (0, zU.useRef)(null);
        return (0, zU.useEffect)((() => {
          const pU = QU.subscribe((pU => {
            UU.current && UH(UU.current, pU)
          }));
          return UU.current && UH(UU.current, QU.get()), pU
        }), []), (0, YU.jsx)("div", {
          ref: UU,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, YU.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      aH = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      EH = "PadOverThirdParty",
      cH = new Set(aH.map((UU => UU.id))),
      XH = (UU, pU) => {
        var aU;
        for (const EU of pU) {
          const pU = UU.querySelector(EU);
          if (pU) return pU
        }
        return null !== (aU = [...UU.querySelectorAll("button")].find((UU => !UU.matches(".fc-cta-consent")))) && void 0 !== aU ? aU : null
      },
      dH = (UU, pU) => {
        let aU = UU;
        for (let EU = UU.parentElement; EU && pU.contains(EU) && !(EU.getBoundingClientRect().height >= window.innerHeight / 2); EU = EU.parentElement) aU = EU;
        return aU
      },
      HH = () => {
        const UU = aH.map((UU => {
            let {
              id: pU,
              find: aU,
              startSelectors: EU
            } = UU;
            return (0, uE.j)({
              id: pU,
              kind: "popup",
              getRoot: () => {
                const UU = aU(),
                  pU = UU ? XH(UU, EU) : null;
                if (UU && pU && !pU.hasAttribute("data-pad-default-focus")) {
                  for (const pU of UU.querySelectorAll("[data-pad-default-focus]")) pU.removeAttribute("data-pad-default-focus");
                  for (const pU of UU.querySelectorAll("[data-pad-hint-bar-avoid]")) pU.removeAttribute("data-pad-hint-bar-avoid");
                  pU.setAttribute("data-pad-default-focus", ""), dH(pU, UU).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return UU
              },
              close: null,
              memoryKey: null
            })
          })),
          pU = document.documentElement,
          aU = dU.d.onFrame((() => {
            const UU = (0, nU.k)() ? (0, uE.f)() : null,
              aU = !!UU && (EU = UU.layer, cH.has(EU.id));
            var EU;
            pU.classList.contains(EH) !== aU && pU.classList.toggle(EH, aU)
          }));
        return () => {
          for (const pU of UU) pU();
          aU(), pU.classList.remove(EH)
        }
      };
    var sH = aU(2016);
    const hH = "PadLargePointer",
      DH = () => {
        (0, zU.useEffect)((() => {
          const UU = (0, bU.m)(document.body),
            pU = Ic.install(),
            aU = gd.install(),
            EU = HH();
          return () => {
            UU(), pU(), aU(), EU()
          }
        }), []);
        const {
          largePointer: UU
        } = (0, AU.p)(), pU = (0, Wd.z)() && UU;
        return (0, zU.useEffect)((() => {
          if (pU) return document.documentElement.classList.add(hH), () => {
            document.documentElement.classList.remove(hH)
          }
        }), [pU]), (0, HU.createPortal)((0, YU.jsxs)(YU.Fragment, {
          children: [(0, YU.jsx)(Nd, {}), (0, YU.jsx)(Od, {}), (0, YU.jsx)(pH, {})]
        }), (0, sH.d)())
      };
    var vH = aU(13878),
      AH = aU(13896),
      nH = aU(13888);
    aU(13944);
    const MH = (UU, pU) => {
        const [aU, EU] = (0, zU.useState)(!1), [cU, XU] = (0, zU.useState)(null), dU = (0, zU.useRef)(null), HU = (0, zU.useCallback)((UU => {
          dU.current = UU, XU(UU)
        }), []), sU = (0, zU.useCallback)((() => {
          EU(!1), HU(null)
        }), [HU]), DU = (0, zU.useCallback)((() => {
          EU(!0)
        }), []), vU = (0, zU.useCallback)(((UU, pU) => {
          HU((0, nH.x)(UU, pU, dU.current))
        }), [HU]);
        return (0, zU.useLayoutEffect)((() => (pU(aU), (0, qd.u)(UU, aU), hU.n.Ov(qd.l), () => {
          pU(!1), (0, qd.u)(UU, !1), hU.n.Ov(qd.l)
        })), [aU, UU, pU]), (0, gc.c)("appManagerUpdated|activeInputDevice", (UU => {
          "gamepad" !== UU && sU()
        })), (0, gc.c)("appManagerUpdated|gameState", (UU => {
          "inGame" !== UU && sU()
        })), (0, gc.c)("appManagerUpdated|menuStack", (() => {
          (0, la.s)() && sU()
        })), {
          open: aU,
          picked: cU,
          pickedRef: dU,
          show: DU,
          aim: vU,
          close: sU
        }
      },
      KH = UU => {
        let {
          className: pU,
          slotCount: aU,
          picked: EU,
          slotLabel: cU,
          renderSlot: XU,
          centre: dU,
          maskedSlot: HU
        } = UU;
        const sU = Array.from({
          length: aU
        }, ((UU, pU) => pU));
        return (0, YU.jsx)("div", {
          className: uU()("EmoteWheelOverlay PadRadialWheel", pU),
          children: (0, YU.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * nH.l + "rem",
              height: 2 * nH.l + "rem"
            },
            children: [(0, YU.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${nH.h} ${nH.h}`,
              children: [sU.map((UU => (0, YU.jsx)("path", {
                d: (0, nH.p)(UU, aU, nH.c, nH.e, nH.f),
                className: uU()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: UU === EU
                }),
                "aria-label": cU(UU),
                "data-replay-mask-text": (null === HU || void 0 === HU ? void 0 : HU(UU)) || void 0
              }, UU))), (0, YU.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: nH.c,
                cy: nH.c,
                r: nH.f
              }), (0, YU.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: nH.c,
                cy: nH.c,
                r: nH.e
              }), null !== EU && (0, YU.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, nH.p)(EU, aU, nH.c, nH.e, nH.f)
              })]
            }), sU.map((UU => {
              const pU = (0, nH.u)(UU, aU);
              return (0, YU.jsx)("div", {
                className: uU()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: UU === EU
                }),
                style: {
                  left: `calc(50% + ${nH.b*Math.cos(pU)}rem)`,
                  top: `calc(50% + ${nH.b*Math.sin(pU)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === HU || void 0 === HU ? void 0 : HU(UU)) || void 0,
                children: XU(UU)
              }, UU)
            })), (0, YU.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: dU
            })]
          })
        })
      },
      VH = yX.f.length,
      bH = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = MH("chat", UE.s), aU = (0, hd.r)(), EU = (0, hd.n)(), XU = UU => void 0 !== EU[yX.f[UU]];
        return (0, gc.c)(UE.o, (() => {
          pU.open || (0, vH.d)() || (0, AH.t)() || "inGame" !== sU.e.get("gameState") || (0, la.s)() || !(0, wa.c)() || pU.show()
        })), (0, gc.c)(UE.i, (UU => {
          pU.open && pU.aim(UU, VH)
        })), (0, gc.c)(UE.k, (() => {
          var UU;
          if (!pU.open) return;
          const EU = pU.pickedRef.current;
          null !== EU ? yX.i.claim(performance.now()) && (pU.close(), null === (UU = (0, wa.c)()) || void 0 === UU || UU.sendLine(aU[EU])) : pU.close()
        })), (0, gc.c)(UE.j, pU.close), pU.open ? (0, YU.jsx)(KH, {
          className: "QuickChatWheel",
          slotCount: VH,
          picked: pU.picked,
          slotLabel: UU => aU[UU],
          renderSlot: UU => aU[UU],
          maskedSlot: XU,
          centre: null === pU.picked ? UU("controller:quickChatPick") : (0, YU.jsx)("span", {
            "data-replay-mask-text": XU(pU.picked) || void 0,
            children: aU[pU.picked]
          })
        }) : null
      },
      CH = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = MH("actionButton", AH.v), [aU, EU] = (0, zU.useState)([]);
        if ((0, gc.c)(AH.n, (UU => {
            pU.open || (0, vH.d)() || (0, UE.e)() || "inGame" !== sU.e.get("gameState") || (0, la.s)() || (EU(UU), pU.show())
          })), (0, gc.c)(AH.d, (UU => {
            pU.open && pU.aim(UU, aU.length)
          })), (0, gc.c)(AH.j, (() => {
            if (!pU.open) return;
            const UU = pU.pickedRef.current;
            pU.close(), null !== UU && hU.n.Ov(AH.q, aU[UU])
          })), (0, gc.c)(AH.f, pU.close), !pU.open) return null;
        const XU = null !== pU.picked ? aU[pU.picked] : null;
        return (0, YU.jsx)(KH, {
          className: "ActionWheel",
          slotCount: aU.length,
          picked: pU.picked,
          slotLabel: pU => {
            const EU = aU[pU];
            return "reload" === EU.kind ? UU("controller:gameplayReload") : "customButton" === EU.kind ? EU.description || EU.icon : "touchButton" === EU.kind && "string" === typeof EU.label ? EU.label : ""
          },
          renderSlot: UU => (0, YU.jsx)(cX, {
            action: aU[UU]
          }),
          centre: XU ? (0, YU.jsx)(cX, {
            action: XU
          }) : UU("controller:actionWheelPick")
        })
      };
    var rH = aU(106);
    const TH = () => ((0, zU.useEffect)((() => {
        var UU, pU;
        const aU = (0, bU.m)(document.getElementById("root")),
          EU = (0, nU.g)(),
          cU = Gc(),
          XU = yc(),
          HU = dU.d.onFrame(((UU, pU, aU) => {
            const EU = (0, nU.p)(UU, aU);
            vU.d.dispatch(UU, pU, EU)
          }));
        let DU = null !== (UU = null === (pU = dU.d.getActivePad()) || void 0 === pU ? void 0 : pU.family) && void 0 !== UU ? UU : null;
        const MU = dU.d.onActivePadChanged((UU => {
            var pU, aU;
            (vU.d.reset(), (0, nU.u)(), hU.n.Ov(dU.b, UU), (null !== (pU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== pU ? pU : null) !== DU) && (DU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== aU ? aU : null, hU.n.Ov(AU.d, (0, AU.i)()));
            !UU && (0, nU.k)() && (0, nU.w)(sU.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          KU = () => {
            "visible" !== document.visibilityState && vU.d.clear()
          },
          VU = () => {
            vU.d.clear()
          };
        document.addEventListener("visibilitychange", KU), window.addEventListener("blur", VU), dU.d.start(), (0, Sc.i)();
        const CU = null;
        return () => {
          aU(), EU(), cU(), XU(), HU(), MU(), document.removeEventListener("visibilitychange", KU), window.removeEventListener("blur", VU), dU.d.stop(), null === CU || void 0 === CU || CU()
        }
      }), []), (0, YU.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, YU.jsx)(vX, {}), (0, YU.jsx)(rX, {}), (0, YU.jsx)(TX, {}), (0, YU.jsx)(Td, {}), (0, YU.jsx)(DH, {}), (0, YU.jsx)(bH, {}), (0, YU.jsx)(CH, {})]
      })),
      fH = () => rH.featureFlags.useControllerSupport ? (0, YU.jsx)(TH, {}) : null;
    var WH = aU(13254),
      qH = aU(13949);
    const lH = new Set(Sc.h),
      RH = UU => `${qH.j}${(0,AU.l)()}/${UU}`,
      FH = UU => {
        if (!(0, qH.h)(UU)) return null;
        const [pU, aU] = UU.slice(qH.j.length).split("/");
        return (0, WH.d)(pU) && lH.has(aU) ? (0, Sc.g)(pU, aU) : null
      };
    var PH = aU(13953);
    const IH = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, nU.y)(), {
          gameState: aU,
          isUiHidden: EU
        } = (0, sU.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: XU,
          sneakMode: dU
        } = (0, AU.p)(), [HU, hU] = (0, zU.useState)(PH.e);
        return (0, gc.c)(DX.n, hU), pU && !EU && "inGame" === aU && HU ? (0, YU.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!XU && (0, YU.jsx)(aX, {
            glyph: (0, DU.l)("toggle" === dU ? "sneak" : "sneakToggle")
          }), (0, YU.jsx)("span", {
            children: UU("controller:gameplaySneaking")
          })]
        }) : null
      },
      ZH = 12,
      xH = function(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const XU = UU.left + UU.width / 2,
          dU = Math.max(ZH, aU.width - ZH - pU.width),
          HU = Math.min(Math.max(XU - pU.width / 2, ZH), dU),
          sU = aU.height - EU;
        let hU = 0,
          DU = sU;
        if (cU) {
          const UU = Math.max(0, cU.top),
            EU = Math.min(sU, cU.bottom);
          EU - UU >= Math.max(aU.height / 2, pU.height + 24) && (hU = UU, DU = EU)
        }
        const vU = UU.top + UU.height / 2 < (hU + DU) / 2 ? DU - ZH - pU.height : hU + ZH;
        return {
          left: HU,
          top: Math.max(ZH, vU)
        }
      },
      zH = UU => {
        let {
          trigger: pU,
          className: aU,
          children: EU
        } = UU;
        const cU = (0, zU.useRef)(null);
        return (0, zU.useEffect)((() => {
          let UU = 0;
          const aU = (0, xU.g)(pU, "y"),
            EU = () => {
              UU = requestAnimationFrame(EU);
              const XU = cU.current;
              if (!XU || null === pU || void 0 === pU || !pU.isConnected) return;
              const {
                left: dU,
                top: HU
              } = xH(pU.getBoundingClientRect(), {
                width: XU.offsetWidth,
                height: XU.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Zd)) || 0, null !== aU && void 0 !== aU && aU.isConnected ? aU.getBoundingClientRect() : null);
              XU.style.transform = `translate3d(${Math.round(dU)}px, ${Math.round(HU)}px, 0)`, XU.style.visibility = "visible"
            };
          return EU(), () => {
            cancelAnimationFrame(UU)
          }
        }), [pU]), (0, YU.jsx)("div", {
          ref: cU,
          className: aU,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: EU
        })
      };
    var BH = aU(1932),
      uH = aU(13960),
      YH = aU(2018),
      NH = aU(2820),
      LH = aU(5138),
      GH = aU(13963),
      SH = aU(13972);
    const iH = UU => {
        let {
          hasShop: pU,
          hasTasksOrLeaderboards: aU,
          canInvite: EU
        } = UU;
        const cU = [];
        return pU && cU.push("shop"), aU && cU.push("tasks"), EU && cU.push("invite"), cU.push("leave"), cU
      },
      jH = {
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
      eH = UU => {
        switch (UU) {
          case "shop":
            return hU.n.Ov(SH.m), void Ra.d.openPage(qa.t.SHOP);
          case "tasks":
            return void Ra.d.toggleDialog("retentionFeatures");
          case "invite":
            return void(0, LH.j)();
          case "leave":
            return void(0, GH.b)()
        }
      },
      QH = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, nU.y)(), aU = (0, uH.b)(), EU = (0, VX.h)("_tasks"), XU = (0, VX.h)("_availableLeaderboards"), dU = (0, NH.j)("connectedGame", LH.b);
        if (!pU) return null;
        const HU = iH({
          hasShop: aU,
          hasTasksOrLeaderboards: !(!EU && !XU),
          canInvite: dU
        });
        return (0, YU.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: HU.map((pU => {
            const {
              icon: aU,
              labelKey: EU
            } = jH[pU], cU = "leave" === pU ? YH.K : YH.c;
            return (0, YU.jsx)(cU, {
              className: "PadLobbyShortcut",
              onClick: () => {
                eH(pU)
              },
              children: (0, YU.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, YU.jsx)(BH.d, {
                  name: aU
                }), (0, YU.jsx)("span", {
                  children: UU(EU)
                })]
              })
            }, pU)
          }))
        })
      };
    var tH = aU(2728);
    const JH = MU.A,
      yH = ["forward", "backward", "left", "right", "sprint"],
      kH = (UU, pU, aU) => {
        const EU = Object.keys(pU).filter((EU => !aU.has(EU) && pU[EU].includes(UU)));
        return EU.length > 0 && EU.every((UU => yH.includes(UU)))
      },
      oH = UU => UU.ctrlKey || UU.altKey || "Alt" === UU.key || "ArrowUp" === UU.key || "ArrowDown" === UU.key || "Tab" === UU.code || "/" === UU.key || "Slash" === UU.code;
    class gH {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(MU.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(UU) {
        this.armed = UU
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || pU ? !UU.repeat && this.swallowedKeys.delete(UU.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(UU.code),
          continues: !1
        } : "Escape" === UU.key || UU.repeat && !this.swallowedKeys.has(UU.code) ? {
          swallow: !1,
          continues: !1
        } : aU ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(UU.code), {
          swallow: !0,
          continues: (0, nU.h)(UU)
        })
      }
      onKeyUp(UU) {
        return this.swallowedKeys.delete(UU.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const cU = (0, MU.s)(UU.values, this.previousHeld),
          XU = null === aU ? -1 : (0, MU.m)(aU),
          dU = XU >= 0 && cU[XU] && !this.previousHeld[XU],
          HU = cU.some(((UU, pU) => UU && !this.previousHeld[pU] && pU !== XU)),
          sU = Math.hypot(UU.leftStick.x, UU.leftStick.y) >= JH,
          hU = Math.hypot(UU.rightStick.x, UU.rightStick.y) >= JH,
          DU = sU && !this.leftStickWasPressed || hU && !this.rightStickWasPressed;
        this.previousHeld = cU, this.leftStickWasPressed = sU, this.rightStickWasPressed = hU;
        let vU = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, vU = !0);
        const AU = !pU && dU && !EU,
          nU = !AU && this.armed && !pU && (HU || DU);
        return (AU || nU) && (this.consumeNextFrame = !0, this.consumeAfterContinue = nU, vU = !0), {
          continues: nU,
          back: AU,
          consumeHeld: vU
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const mH = new Set([...tH.m, ...tH.K]),
      wH = (UU, pU, aU) => {
        const EU = new gH,
          cU = UU => {
            if (!UU.isTrusted) return;
            const {
              swallow: aU,
              continues: cU
            } = EU.onKeyDown(UU, !(0, nU.D)(UU) || (0, Zc.e)() || (0, la.s)(), (XU = UU.code, kH(XU, tH.D, mH)));
            var XU;
            aU && (UU.stopImmediatePropagation(), oH(UU) && UU.preventDefault()), cU && ((0, nU.w)("keyboardMouse"), pU())
          },
          XU = UU => {
            UU.isTrusted && EU.onKeyUp(UU) && (UU.stopImmediatePropagation(), oH(UU) && UU.preventDefault())
          },
          HU = () => {
            EU.forgetKeys()
          };
        window.addEventListener("keydown", cU, !0), window.addEventListener("keyup", XU, !0), window.addEventListener("blur", HU);
        const sU = dU.d.onFrame((UU => {
            const cU = vU.d.getActiveConsumerName(),
              XU = aU(),
              dU = XU ? (0, DU.l)("menuBack") : null,
              HU = null !== cU && "gameplay" !== cU,
              {
                continues: sU,
                back: hU,
                consumeHeld: MU
              } = EU.onPadFrame(UU, HU, dU, (0, nU.n)(UU));
            if (MU) {
              const UU = (0, AU.i)().swapSticks ? "right" : "left";
              vU.d.consumeAllHeld(EU.consumeLeavesMoveStick() ? UU : null)
            }
            hU ? null === XU || void 0 === XU || XU() : sU && pU()
          })),
          hU = (0, Zc.f)(`pressToContinue:${UU}`, (() => EU.blocksGameplay()));
        return {
          setArmed: UU => {
            EU.setArmed(UU)
          },
          dispose: () => {
            window.removeEventListener("keydown", cU, !0), window.removeEventListener("keyup", XU, !0), window.removeEventListener("blur", HU), sU(), hU()
          }
        }
      };
    var OH = aU(11293),
      Us = aU(7228),
      ps = aU(6170),
      as = aU(13259);
    const Es = UU => {
        let {
          text: pU
        } = UU;
        return (0, YU.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: pU
        })
      },
      cs = UU => {
        let {
          label: pU,
          hint: aU,
          options: EU,
          value: XU,
          onChange: dU
        } = UU;
        const {
          t: HU
        } = (0, cU.J)();
        return (0, YU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, YU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, YU.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, YU.jsx)("div", {
                className: "SliderText",
                children: pU
              }), aU && (0, YU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: aU
              })]
            }), (0, YU.jsx)(ps.d, {
              options: EU.map((UU => ({
                label: "label" in UU ? UU.label : HU(UU.labelKey),
                value: UU.value
              }))),
              value: XU,
              onChange: UU => {
                dU(UU.value)
              }
            })]
          })
        })
      },
      Xs = UU => {
        let {
          settingKey: pU,
          label: aU,
          range: EU,
          format: cU
        } = UU;
        const XU = (0, AU.p)();
        return (0, YU.jsx)(OH.f, {
          name: aU,
          min: EU.min,
          max: EU.max,
          step: EU.step,
          padStep: EU.step,
          initValue: XU[pU],
          format: cU,
          onChange: UU => {
            (0, AU.m)({
              [pU]: (0, as.D)(UU, EU)
            })
          }
        })
      };
    var ds = aU(13978),
      Hs = aU(13984);
    const ss = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      hs = UU => UU instanceof DOMException && ("SecurityError" === UU.name || "NotAllowedError" === UU.name),
      Ds = UU => {
        const [pU] = [...UU.controllers].sort(((UU, pU) => Hs.p[UU] - Hs.p[pU]));
        return Hs.l[pU]
      },
      vs = UU => {
        (0, ds.e)().allowPhoneMotion().catch((pU => {
          UU && hs(pU) ? UU() : console.warn("Could not enable the motion sensor", pU)
        }))
      },
      As = UU => {
        let {
          status: pU
        } = UU;
        const {
          t: aU
        } = (0, cU.J)(), [EU, XU] = (0, zU.useState)(null), dU = `${pU.controllers.join(",")}|${pU.phoneMotion}`;
        (0, zU.useEffect)((() => {
          XU(null)
        }), [dU]);
        const HU = () => {
          (0, ds.e)().connectController().then((UU => {
            XU(UU > 0 ? "openFailed" : null)
          })).catch((UU => {
            hs(UU) ? XU("needsClick") : console.warn("Could not connect motion controller", UU)
          }))
        };
        if (pU.hidSupported) {
          let UU = aU("controller:settingsGyroConnectHint");
          return "needsClick" === EU ? UU = aU("controller:settingsGyroConnectNeedsClick") : "openFailed" === EU ? UU = aU("controller:settingsGyroOpenFailed") : pU.controllers.length > 0 && (UU = aU("controller:settingsGyroConnected", {
            name: Ds(pU)
          })), (0, YU.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, YU.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, YU.jsx)("div", {
                className: "ControllerSettingsHint",
                children: UU
              }), (0, YU.jsx)(YH.c, {
                onClick: HU,
                children: aU("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === pU.phoneMotion) return (0, YU.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, YU.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === EU && (0, YU.jsx)("div", {
              className: "ControllerSettingsHint",
              children: aU("controller:settingsGyroAllowNeedsTap")
            }), (0, YU.jsx)(YH.c, {
              onClick: () => {
                vs((() => {
                  XU("needsTap")
                }))
              },
              children: aU("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const sU = "denied" === (hU = pU.phoneMotion) && (0, rH.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : ss[hU];
        var hU;
        return sU ? (0, YU.jsx)("div", {
          className: "ControllerSettingsHint",
          children: aU(sU)
        }) : null
      },
      ns = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, AU.p)(), aU = (0, ds.g)(), EU = (0, nU.C)(), XU = !aU.hidSupported && aU.phoneSupported && !aU.padConnected, dU = (aU.hidSupported || aU.phoneSupported) && !XU, HU = (0, DU.l)("pause");
        return (0, YU.jsxs)(YU.Fragment, {
          children: [(0, YU.jsx)(Es, {
            text: UU("controller:settingsGyro")
          }), XU && (0, YU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroPhoneNeedsController")
          }), !dU && !XU && (0, YU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU(aU.hidBlocked || aU.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), dU && (0, YU.jsx)(OH.b, {
            label: UU(aU.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: pU.gyroAiming,
            onClick: UU => {
              var pU, aU;
              (0, AU.m)({
                gyroAiming: UU
              });
              const EU = null === (pU = null === (aU = navigator.userActivation) || void 0 === aU ? void 0 : aU.isActive) || void 0 === pU || pU;
              if (!UU || !EU) return;
              const cU = (0, ds.e)(),
                XU = cU.getStatus();
              XU.hidSupported ? cU.connectControllerIfNoneGranted().catch((UU => {
                console.warn("Motion controller picker unavailable", UU)
              })) : "needsPermission" === XU.phoneMotion && vs()
            },
            circleInfoText: UU(aU.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), dU && aU.hidSupported && (0, YU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsGyroSteamHint")
          }), dU && pU.gyroAiming && (0, YU.jsxs)(YU.Fragment, {
            children: [(0, YU.jsx)(As, {
              status: aU
            }), (0, YU.jsx)(Xs, {
              settingKey: "gyroSensitivity",
              label: UU("controller:settingsGyroSensitivity"),
              range: as.Z,
              format: as.V
            }), (0, YU.jsx)(cs, {
              label: UU("controller:settingsGyroActivation"),
              hint: "aiming" === pU.gyroActivation && (0, YU.jsx)(Us.e, {
                text: UU("controller:settingsGyroAimingHint", {
                  button: Us.f
                }),
                glyph: (0, DU.l)("use")
              }),
              options: as.Y,
              value: pU.gyroActivation,
              onChange: UU => {
                (0, AU.m)({
                  gyroActivation: UU
                })
              }
            }), "button" === pU.gyroActivation && (0, YU.jsx)(cs, {
              label: UU("controller:settingsGyroButton"),
              hint: UU("controller:settingsGyroButtonHint"),
              options: as.w.filter((UU => UU !== HU || UU === pU.gyroButton)).map((UU => ({
                label: pX(EU, UU),
                value: UU
              }))),
              value: pU.gyroButton,
              onChange: UU => {
                (0, AU.m)({
                  gyroButton: UU
                })
              }
            })]
          })]
        })
      };
    var Ms = aU(2265);
    const Ks = () => {
      const {
        t: UU
      } = (0, cU.J)(), pU = (0, AU.p)(), aU = (0, nU.C)();
      return (0, YU.jsxs)(YU.Fragment, {
        children: [(0, YU.jsx)(Es, {
          text: UU("controller:settingsAccessibility")
        }), (0, YU.jsx)(OH.b, {
          label: UU("controller:settingsSwapConfirmBack"),
          checked: (0, DU.P)(pU.swapConfirmBack, aU),
          onClick: UU => {
            (0, AU.m)({
              swapConfirmBack: UU === (0, DU.P)(null, aU) ? null : UU
            }), Ms.k.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: UU("controller:settingsSwapConfirmBackInfo")
        }), (0, YU.jsx)(cs, {
          label: UU("controller:settingsButtonRepeat"),
          hint: UU("controller:settingsButtonRepeatHint"),
          options: as.s,
          value: pU.buttonRepeat,
          onChange: UU => {
            (0, AU.m)({
              buttonRepeat: UU
            })
          }
        }), (0, YU.jsx)(cs, {
          label: UU("controller:settingsTapHoldTime"),
          hint: UU("controller:settingsTapHoldTimeHint"),
          options: as.zb,
          value: pU.tapHoldTime,
          onChange: UU => {
            (0, AU.m)({
              tapHoldTime: UU
            })
          }
        }), (0, YU.jsx)(cs, {
          label: UU("controller:settingsEmoteButton"),
          hint: UU("wheel" === pU.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: as.N,
          value: pU.emoteButton,
          onChange: UU => {
            (0, AU.m)({
              emoteButton: UU
            })
          }
        }), (0, YU.jsx)(cs, {
          label: UU("controller:settingsAttackMode"),
          hint: UU("toggle" === pU.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: as.p,
          value: pU.attackMode,
          onChange: UU => {
            (0, AU.m)({
              attackMode: UU
            })
          }
        }), (0, YU.jsx)(OH.b, {
          label: UU("controller:settingsLargePointer"),
          checked: pU.largePointer,
          onClick: UU => {
            (0, AU.m)({
              largePointer: UU
            })
          },
          circleInfoText: UU("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Vs = aU(13986);
    const bs = new class {
        constructor(UU) {
          this.router = UU, this.current = null
        }
        claim(UU, pU) {
          const aU = this.current;
          aU && (this.current = null, aU.release(), aU.onTakenOver());
          const EU = this.router.register({
              ...UU,
              name: "capture"
            }),
            cU = {
              release: EU,
              onTakenOver: pU
            };
          return this.current = cU, () => {
            this.current === cU && (this.current = null), EU()
          }
        }
      }(vU.d),
      Cs = UU => {
        (0, zU.useEffect)((() => {
          if (!UU) return;
          const pU = UU();
          let aU = !1;
          const EU = () => {
              aU || (aU = !0, pU.onEnd())
            },
            cU = bs.claim({
              isActive: () => !aU,
              onFrame: UU => {
                pU.onFrame(UU, EU)
              }
            }, EU),
            XU = void 0 === pU.timeoutMs ? void 0 : window.setTimeout(EU, pU.timeoutMs),
            dU = UU => {
              "Escape" === UU.key && (UU.preventDefault(), UU.stopPropagation(), EU())
            };
          return window.addEventListener("keydown", dU, !0), () => {
            aU = !0, cU(), window.clearTimeout(XU), window.removeEventListener("keydown", dU, !0)
          }
        }), [UU])
      },
      rs = UU => {
        let {
          row: pU,
          capturing: aU,
          onCapture: EU,
          holdFillRef: XU,
          onRebind: dU,
          swapped: HU
        } = UU;
        const {
          t: sU
        } = (0, cU.J)();
        if ("fixed" === pU.kind) return (0, YU.jsx)(vd.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, YU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, YU.jsx)("div", {
              className: "ControlName",
              children: sU(pU.labelKey)
            }), (0, YU.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, YU.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, YU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, YU.jsx)(aX, {
                    glyph: "move" === pU.stick ? (0, DU.v)() : (0, DU.u)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: hU
        } = pU, vU = (0, DU.l)(hU), AU = (0, DU.o)(hU), nU = vU !== AU && (0, DU.e)(hU, AU);
        return (0, YU.jsxs)(vd.e, {
          level: 2,
          surface: "panel",
          className: uU()("ControlRow PadControlRow", {
            Capturing: aU
          }),
          children: [(0, YU.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, YU.jsx)("div", {
              className: "ControlName",
              children: sU(as.j[hU])
            }), (0, YU.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!aU && (0, YU.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, YU.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    EU(hU)
                  },
                  children: (0, YU.jsx)(aX, {
                    glyph: vU
                  })
                }), nU && (0, YU.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: sU("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dU(hU, AU)
                  },
                  children: (0, YU.jsx)(BH.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), aU && (0, YU.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, YU.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, YU.jsx)("span", {
                    children: sU("controller:settingsCapturePrompt")
                  }), (0, YU.jsx)("div", {
                    ref: XU,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, YU.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    EU(null)
                  },
                  children: "\xd7"
                })]
              }), aU && (0, YU.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, YU.jsx)(Us.e, {
                  text: sU((0, DU.e)(hU, (0, DU.l)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Us.f
                  }),
                  glyph: (0, DU.l)("menuBack")
                })
              })]
            })]
          }), HU.map((UU => (0, YU.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, YU.jsx)(Us.e, {
              text: sU("controller:settingsSwapNotice", {
                action: sU(as.j[UU]),
                button: Us.f
              }),
              glyph: (0, DU.l)(UU)
            })
          }, UU))), aU && (0, YU.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${as.z}ms`
            }
          })]
        })
      },
      Ts = (UU, pU) => {
        const [aU, EU] = (0, zU.useState)(null), cU = (0, zU.useMemo)((() => aU ? () => {
          const cU = (0, DU.l)("menuBack"),
            XU = new as.c(cU, (0, DU.l)("menuConfirm"), (UU => (0, DU.e)(aU, UU)));
          return {
            onFrame: (EU, dU) => {
              var HU;
              const sU = EU.frame.timestampMs,
                hU = XU.update({
                  ...EU,
                  isDown: UU => (0, MU.H)(EU.frame.values, UU)
                }, sU);
              null === (HU = UU.current) || void 0 === HU || HU.style.setProperty("width", 100 * XU.getBindHoldProgress(sU) + "%"), hU && ("bind" === hU.kind ? (vU.d.consumeButton(hU.button), pU(aU, hU.button)) : vU.d.consumeButton(cU), dU())
            },
            onEnd: () => {
              EU(null)
            },
            timeoutMs: as.z
          }
        } : null), [aU, UU, pU]);
        return Cs(cU), [aU, EU]
      },
      fs = [],
      Ws = UU => {
        let {
          layoutSetting: pU
        } = UU;
        const {
          t: aU
        } = (0, cU.J)(), EU = (0, AU.p)();
        (0, nU.C)();
        const XU = (0, zU.useRef)(null),
          [dU, HU] = (0, zU.useState)(null),
          sU = (0, zU.useCallback)(((UU, pU) => {
            const aU = (0, AU.i)().bindings;
            (0, DU.J)(UU, pU);
            const EU = (0, DU.z)(aU, UU);
            HU(EU.length > 0 ? {
              action: UU,
              swapped: EU
            } : null)
          }), []),
          [hU, vU] = Ts(XU, sU),
          MU = UU => {
            UU && HU(null), vU(UU)
          };
        (0, zU.useEffect)((() => {
          if (!dU) return;
          const UU = window.setTimeout((() => {
            HU(null)
          }), as.wb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [dU]);
        const KU = !EU.swapSticks && 0 === Object.keys(EU.bindings).length;
        return (0, YU.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, YU.jsx)("div", {
            className: "SliderText",
            children: aU("controller:settingsRemap")
          }), (0, YU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: aU("controller:settingsRemapHint")
          }), (0, YU.jsx)(YH.K, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: KU,
            onClick: () => {
              MU(null), HU(null), (0, DU.M)()
            },
            children: aU("controller:settingsResetAll")
          }), pU, as.nb.map(((UU, pU) => (0, YU.jsx)(Vs.b, {
            title: aU(UU.titleKey),
            defaultOpen: 0 === pU,
            children: UU.rows.map((UU => (0, YU.jsx)(rs, {
              row: UU,
              capturing: "action" === UU.kind && UU.action === hU,
              onCapture: MU,
              holdFillRef: XU,
              onRebind: sU,
              swapped: "action" === UU.kind && (null === dU || void 0 === dU ? void 0 : dU.action) === UU.action ? dU.swapped : fs
            }, "action" === UU.kind ? UU.action : UU.labelKey)))
          }, UU.titleKey)))]
        })
      },
      qs = () => {
        const [UU, pU] = (0, zU.useState)((() => dU.d.getActivePad()));
        return (0, gc.c)(dU.b, (() => {
          pU(dU.d.getActivePad())
        })), UU
      },
      ls = UU => {
        let {
          deadzone: pU,
          dotRef: aU,
          labelKey: EU
        } = UU;
        const {
          t: XU
        } = (0, cU.J)();
        return (0, YU.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, YU.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, YU.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * pU + "%",
                height: 100 * pU + "%"
              }
            }), (0, YU.jsx)("div", {
              ref: aU,
              className: "ControllerTesterDot"
            })]
          }), (0, YU.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: XU(EU)
          })]
        })
      },
      Rs = (UU, pU, aU, EU) => {
        var cU;
        UU && (UU.style.left = 50 + 50 * Math.max(-1, Math.min(1, pU.x)) + "%", UU.style.top = 50 + 50 * Math.max(-1, Math.min(1, pU.y)) + "%", null === (cU = UU.parentElement) || void 0 === cU || cU.classList.toggle("Active", EU || Math.hypot(pU.x, pU.y) > aU))
      },
      Fs = UU => {
        const [pU, aU] = (0, zU.useState)(!1), EU = (0, zU.useMemo)((() => pU ? () => {
          const pU = (0, DU.l)("menuBack"),
            EU = new as.g;
          return {
            onFrame: (aU, cU) => {
              var XU;
              const dU = EU.update({
                pressed: aU.wasPressed(pU),
                held: aU.isHeld(pU)
              }, aU.frame.timestampMs);
              null === (XU = UU.current) || void 0 === XU || XU.style.setProperty("width", 100 * dU + "%"), dU >= 1 && (vU.d.consumeButton(pU), cU())
            },
            onEnd: () => {
              aU(!1)
            }
          }
        } : null), [pU, UU]);
        return Cs(EU), [pU, aU]
      },
      Ps = UU => {
        const pU = {
            deadzone: UU.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          aU = {
            deadzone: UU.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return UU.swapSticks ? {
          left: aU,
          right: pU
        } : {
          left: pU,
          right: aU
        }
      },
      Is = () => {
        const {
          t: UU
        } = (0, cU.J)(), pU = qs(), aU = Ps((0, AU.p)()), EU = (0, zU.useRef)(null), XU = (0, zU.useRef)(null), HU = (0, zU.useRef)([]), sU = (0, zU.useRef)(null), hU = (0, zU.useRef)(null), [vU, nU] = Fs(XU);
        (0, zU.useEffect)((() => {
          const UU = UU => {
            for (const aU of MU.U) {
              const pU = (0, MU.m)(aU),
                EU = HU.current[pU];
              if (!EU) continue;
              const cU = UU.values[pU];
              EU.classList.toggle("Pressed", cU >= MU.A), (0, MU.I)(pU) && EU.style.setProperty("--trigger-fill", `${Math.round(100*cU)}%`)
            }
            const pU = Ps((0, AU.i)());
            Rs(sU.current, UU.leftStick, pU.left.deadzone, UU.values[(0, MU.m)("LS")] >= MU.A), Rs(hU.current, UU.rightStick, pU.right.deadzone, UU.values[(0, MU.m)("RS")] >= MU.A)
          };
          return pU || UU((0, MU.x)()), dU.d.onFrame(UU)
        }), [pU]), (0, zU.useEffect)((() => {
          pU || nU(!1)
        }), [pU, nU]), (0, zU.useEffect)((() => {
          var UU;
          vU && (null === (UU = EU.current) || void 0 === UU || UU.scrollIntoView({
            block: "nearest"
          }))
        }), [vU]);
        const KU = as.ib.find((UU => UU.value === (null === pU || void 0 === pU ? void 0 : pU.family)));
        return (0, YU.jsxs)("div", {
          ref: EU,
          className: uU()("SettingBox ControllerTester", {
            Testing: vU
          }),
          children: [(0, YU.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, YU.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [pU && (0, YU.jsx)("div", {
                children: UU("controller:settingsTesterFamily", {
                  family: KU ? UU(KU.labelKey) : pU.family
                })
              }), pU && (0, YU.jsx)("div", {
                className: "ControllerTesterPadId",
                children: pU.id
              }), !pU && (0, YU.jsx)("div", {
                children: UU("controller:settingsTesterNoPad")
              })]
            }), (pU || vU) && (0, YU.jsx)(YH.c, {
              className: "ControllerTesterToggle",
              onClick: () => {
                nU(!vU)
              },
              children: UU(vU ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), pU && !vU && (0, YU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsTesterHint")
          }), vU && (0, YU.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, YU.jsx)(Us.e, {
              text: UU("controller:settingsTesterTesting", {
                button: Us.f
              }),
              glyph: (0, DU.l)("menuBack")
            }), (0, YU.jsx)("div", {
              ref: XU,
              className: "ControllerTesterExitFill"
            })]
          }), (0, YU.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, YU.jsx)(ls, {
              deadzone: aU.left.deadzone,
              dotRef: sU,
              labelKey: aU.left.labelKey
            }), (0, YU.jsx)("div", {
              className: "ControllerTesterButtons",
              children: MU.U.map((UU => {
                const aU = (0, MU.m)(UU);
                return (0, YU.jsx)(vd.e, {
                  level: 2,
                  ref: UU => {
                    HU.current[aU] = UU
                  },
                  className: (0, MU.I)(aU) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, YU.jsx)(aX, {
                    glyph: UU,
                    family: null === pU || void 0 === pU ? void 0 : pU.family
                  })
                }, UU)
              }))
            }), (0, YU.jsx)(ls, {
              deadzone: aU.right.deadzone,
              dotRef: hU,
              labelKey: aU.right.labelKey
            })]
          })]
        })
      },
      Zs = (0, zU.memo)((function() {
        const {
          t: UU
        } = (0, cU.J)(), pU = (0, AU.p)(), [aU, EU] = (0, zU.useState)(!1);
        return (0, zU.useEffect)((() => {
          if (!aU) return;
          const UU = window.setTimeout((() => {
            EU(!1)
          }), as.wb);
          return () => {
            window.clearTimeout(UU)
          }
        }), [aU]), (0, YU.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, YU.jsx)(Es, {
            text: UU("controller:settingsLook")
          }), (0, YU.jsx)(Xs, {
            settingKey: "lookSensitivityX",
            label: UU("controller:settingsLookSensitivityX"),
            range: as.qb,
            format: as.X
          }), (0, YU.jsx)(Xs, {
            settingKey: "lookSensitivityY",
            label: UU("controller:settingsLookSensitivityY"),
            range: as.qb,
            format: as.X
          }), (0, YU.jsx)(Xs, {
            settingKey: "aimLookSensitivity",
            label: UU("controller:settingsAimLookSensitivity"),
            range: as.l,
            format: as.X
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsLookCurve"),
            hint: UU("controller:settingsLookCurveHint"),
            options: as.db,
            value: pU.lookCurve,
            onChange: UU => {
              (0, AU.m)({
                lookCurve: UU
              })
            }
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsInvertLookX"),
            checked: pU.invertLookX,
            onClick: UU => {
              (0, AU.m)({
                invertLookX: UU
              })
            }
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsInvertLookY"),
            checked: pU.invertLookY,
            onClick: UU => {
              (0, AU.m)({
                invertLookY: UU
              })
            }
          }), (0, YU.jsx)(Xs, {
            settingKey: "lookDeadzone",
            label: UU("controller:settingsLookDeadzone"),
            range: as.J,
            format: as.R
          }), (0, YU.jsx)(ns, {}), (0, YU.jsx)(Es, {
            text: UU("controller:settingsMovement")
          }), (0, YU.jsx)(Xs, {
            settingKey: "moveDeadzone",
            label: UU("controller:settingsMoveDeadzone"),
            range: as.J,
            format: as.R
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsAutoSprint"),
            checked: pU.autoSprint,
            onClick: UU => {
              (0, AU.m)({
                autoSprint: UU
              })
            },
            circleInfoText: UU("controller:settingsAutoSprintInfo")
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsSneak"),
            options: as.ub,
            value: pU.sneakMode,
            onChange: UU => {
              (0, AU.m)({
                sneakMode: UU
              })
            }
          }), (0, YU.jsx)(Es, {
            text: UU("controller:settingsButtons")
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsPromptFamily"),
            options: as.ib,
            value: pU.promptFamily,
            onChange: UU => {
              (0, AU.m)({
                promptFamily: UU
              })
            }
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsHideButtonHints"),
            checked: pU.hideButtonHints,
            onClick: UU => {
              (0, AU.m)({
                hideButtonHints: UU
              })
            }
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsVibration"),
            checked: pU.vibration,
            onClick: UU => {
              (0, AU.m)({
                vibration: UU
              }), UU && Lc("preview")
            }
          }), (0, YU.jsx)(Xs, {
            settingKey: "cursorSpeed",
            label: UU("controller:settingsCursorSpeed"),
            range: as.G,
            format: as.X
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsCursorMagnetism"),
            checked: pU.cursorMagnetism,
            onClick: UU => {
              (0, AU.m)({
                cursorMagnetism: UU
              })
            }
          }), (0, YU.jsx)(OH.b, {
            label: UU("controller:settingsMenuBackToCategories"),
            checked: pU.menuBackToCategories,
            onClick: UU => {
              (0, AU.m)({
                menuBackToCategories: UU
              })
            }
          }), (0, YU.jsx)(Ws, {
            layoutSetting: (0, YU.jsxs)(YU.Fragment, {
              children: [DU.h.map((aU => (0, YU.jsx)(OH.b, {
                label: UU(as.$[aU]),
                checked: (0, DU.G)(aU, pU),
                onClick: UU => {
                  EU(!(0, DU.R)(aU, UU))
                }
              }, aU))), aU && (0, YU.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: UU("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, YU.jsx)(Ks, {}), (0, YU.jsx)(Es, {
            text: UU("controller:settingsAlternatives")
          }), (0, YU.jsx)("div", {
            className: "ControllerSettingsHint",
            children: UU("controller:settingsAlternativesHint")
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsMenuNavigation"),
            hint: UU("controller:settingsMenuNavigationHint"),
            options: as.hb,
            value: pU.menuNavigation,
            onChange: UU => {
              (0, AU.m)({
                menuNavigation: UU
              })
            }
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsInventoryNavigation"),
            hint: UU("controller:settingsInventoryNavigationHint"),
            options: as._,
            value: pU.inventoryNavigation,
            onChange: UU => {
              (0, AU.m)({
                inventoryNavigation: UU
              })
            }
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsQuickChat"),
            hint: UU("controller:settingsQuickChatHint"),
            options: as.lb,
            value: pU.quickChat,
            onChange: UU => {
              (0, AU.m)({
                quickChat: UU
              })
            }
          }), (0, YU.jsx)(cs, {
            label: UU("controller:settingsLeaderboardButton"),
            hint: UU("controller:settingsLeaderboardButtonHint"),
            options: as.cb,
            value: pU.leaderboardButton,
            onChange: UU => {
              (0, AU.m)({
                leaderboardButton: UU
              })
            }
          }), (0, YU.jsx)(Es, {
            text: UU("controller:settingsTester")
          }), (0, YU.jsx)(Is, {})]
        })
      }));
    (0, cU.e)(EU);
    for (const Ys of (0, XU.s)()) Ys.connected ? dU.d.handleConnectionEvent(Ys) : dU.d.handleDisconnectionEvent(Ys);
    const xs = () => null !== dU.d.getActivePad(),
      zs = () => Ca.getState(),
      Bs = () => Ca.isSteppingSlots(),
      us = (UU, pU) => {
        const aU = Ic.getFocused();
        Ic.isActive() && aU && UU.contains(aU) && Ic.setFocus(pU, {
          scroll: !1
        })
      }
  },
  13213: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => hU
    });
    var EU = aU(1975),
      cU = aU(1966);
    const XU = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      dU = "28de",
      HU = new Set(["1205"]),
      sU = (UU, pU) => {
        const aU = (0, EU.b)(UU);
        if ((null === aU || void 0 === aU ? void 0 : aU.vendor) === dU) return HU.has(aU.product) ? "steamdeck" : "xbox";
        if (aU && XU[aU.vendor]) return XU[aU.vendor];
        if ((0, cU.d)(UU)) return "nintendo";
        const sU = `${UU} ${null!==pU&&void 0!==pU?pU:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(sU) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(sU) ? "nintendo" : /steam deck/.test(sU) ? "steamdeck" : "xbox"
      },
      hU = UU => {
        var pU;
        return (null === (pU = (0, EU.b)(UU)) || void 0 === pU ? void 0 : pU.vendor) === dU
      }
  },
  13268: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      f: () => HU
    });
    var EU = aU(13205);
    const cU = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      XU = new Set(["capture", "gameplay"]),
      dU = ["Up", "Down", "Left", "Right"],
      HU = UU => dU.includes(UU),
      sU = .25;
    const hU = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(EU.R).fill(!1), this.previousHeld = new Array(EU.R).fill(!1), this.consumedButtons = new Array(EU.R).fill(!1), this.suppressedReleases = new Array(EU.R).fill(!1), this.wakeOwned = new Array(EU.R).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, EU.x)()
      }
      register(UU) {
        return this.consumers.has(UU.name) && console.warn(`Controller consumer "${UU.name}" registered twice; the newer one replaces it.`), this.consumers.set(UU.name, UU), () => {
          var pU;
          this.consumers.get(UU.name) === UU && (this.activeName === UU.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (pU = this.peek) || void 0 === pU ? void 0 : pU.over) === UU.name && (this.peek = null), this.consumers.delete(UU.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(UU) {
        return this.held[(0, EU.m)(UU)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(EU.R).fill(!1), this.previousHeld = new Array(EU.R).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, EU.x)()
      }
      dispatch(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = UU, this.previousHeld = this.held, this.held = (0, EU.s)(UU.values, this.previousHeld);
        for (let XU = 0; XU < EU.R; XU++) this.suppressedReleases[XU] = !this.held[XU] && this.consumedButtons[XU], this.held[XU] || (this.consumedButtons[XU] = !1), this.wakeOwned[XU] && (this.held[XU] ? (this.consumedButtons[XU] = !0, this.wakeOwned[XU] = !1) : UU.values[XU] < EU.O && (this.wakeOwned[XU] = !1));
        Math.hypot(UU.leftStick.x, UU.leftStick.y) < sU && (this.leftStickConsumed = !1), Math.hypot(UU.rightStick.x, UU.rightStick.y) < sU && (this.rightStickConsumed = !1);
        const cU = this.pickActive();
        if ((null === cU || void 0 === cU ? void 0 : cU.name) !== this.activeName) {
          var dU, HU, hU, DU, vU, AU;
          const UU = this.activeName,
            pU = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            aU = null !== (dU = null === cU || void 0 === cU || null === (HU = cU.peek) || void 0 === HU ? void 0 : HU.call(cU)) && void 0 !== dU ? dU : null,
            XU = null === UU && !!aU && !(null === (hU = this.consumers.get(aU.over)) || void 0 === hU || !hU.onPeekFrame),
            sU = aU && (aU.over === UU || XU) ? aU : null,
            nU = null !== this.peek && this.peek.over === (null === cU || void 0 === cU ? void 0 : cU.name) ? this.peek : null;
          this.deactivateCurrent(null !== sU, null !== nU), this.activeName = null !== (DU = null === cU || void 0 === cU ? void 0 : cU.name) && void 0 !== DU ? DU : null, null === UU || this.handOffPending || this.consumeAllHeld();
          const MU = null === (vU = null !== sU && void 0 !== sU ? sU : nU) || void 0 === vU ? void 0 : vU.stick;
          "left" === MU && pU.left ? this.leftStickConsumed = !1 : "right" === MU && pU.right && (this.rightStickConsumed = !1), this.peek = sU, cU || null === UU ? cU && (null === (AU = this.idleResume) || void 0 === AU ? void 0 : AU.name) === cU.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: UU,
            left: pU.left && this.leftStickConsumed,
            right: pU.right && this.rightStickConsumed
          }, cU && (this.idleResume = null);
          for (let cU = 0; cU < EU.R; cU++) this.previousHeld[cU] && !this.held[cU] && (this.suppressedReleases[cU] = !0)
        }
        var nU, MU;
        (this.handOffPending = !1, cU) && (aU && !XU.has(cU.name) && this.consumeWakePress(cU), cU.onFrame(this.buildInput(UU, pU, aU)), this.peek && (null === (nU = this.consumers.get(this.peek.over)) || void 0 === nU || null === (MU = nU.onPeekFrame) || void 0 === MU || MU.call(nU, this.buildInput(UU, pU, !1, this.peek.stick))))
      }
      consumeWakePress(UU) {
        for (let cU = 0; cU < EU.R; cU++) {
          var pU, aU;
          const XU = EU.U[cU];
          (null !== (pU = null === (aU = UU.wakePressActs) || void 0 === aU ? void 0 : aU.call(UU, XU)) && void 0 !== pU ? pU : dU.includes(XU)) || (this.held[cU] ? this.consumedButtons[cU] = !0 : this.lastFrame.values[cU] >= EU.K && (this.wakeOwned[cU] = !0))
        }
      }
      pickActive() {
        for (const UU of cU) {
          const pU = this.consumers.get(UU);
          if (pU && pU.isActive()) return pU
        }
        return null
      }
      deactivateCurrent() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var aU, EU, cU, XU;
        this.activeName && (null === (aU = this.consumers.get(this.activeName)) || void 0 === aU || null === (EU = aU.onDeactivate) || void 0 === EU || EU.call(aU, UU));
        this.peek && !pU && (null === (cU = this.consumers.get(this.peek.over)) || void 0 === cU || null === (XU = cU.onDeactivate) || void 0 === XU || XU.call(cU, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let cU = 0; cU < EU.R; cU++) this.held[cU] && (this.consumedButtons[cU] = !0);
        const {
          leftStick: pU,
          rightStick: aU
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== UU && (this.leftStickConsumed || Math.hypot(pU.x, pU.y) >= sU), this.rightStickConsumed = "right" !== UU && (this.rightStickConsumed || Math.hypot(aU.x, aU.y) >= sU)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(UU) {
        const pU = (0, EU.m)(UU);
        this.held[pU] && (this.consumedButtons[pU] = !0)
      }
      buildInput(UU, pU, aU, cU) {
        const XU = this.held,
          dU = this.previousHeld,
          HU = cU ? new Array(EU.R).fill(!0) : [...this.consumedButtons],
          sU = cU ? HU : [...this.suppressedReleases],
          hU = !this.leftStickConsumed && (!cU || "left" === cU),
          DU = !this.rightStickConsumed && (!cU || "right" === cU);
        return {
          frame: UU,
          dtMs: pU,
          isHeld: UU => {
            const pU = (0, EU.m)(UU);
            return XU[pU] && !HU[pU]
          },
          wasPressed: UU => {
            const pU = (0, EU.m)(UU);
            return XU[pU] && !dU[pU] && !HU[pU]
          },
          wasReleased: UU => {
            const pU = (0, EU.m)(UU);
            return !XU[pU] && dU[pU] && !sU[pU]
          },
          value: pU => {
            const aU = (0, EU.m)(pU);
            return HU[aU] ? 0 : UU.values[aU]
          },
          leftStick: hU ? UU.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: DU ? UU.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: aU
        }
      }
    }
  },
  13248: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => AU.h,
      e: () => AU.j,
      i: () => ZU,
      l: () => xU,
      m: () => zU,
      p: () => BU
    });
    var EU = aU(76),
      cU = aU(1123),
      XU = aU(31),
      dU = aU(2010),
      HU = aU(43),
      sU = aU(13254),
      hU = aU(13205),
      DU = aU(13240),
      vU = aU(13198),
      AU = aU(2751),
      nU = aU(13259);
    const MU = {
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
      KU = "controllerSettings",
      VU = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      bU = ["auto", ...sU.b],
      CU = UU => pU => "number" === typeof pU && Number.isFinite(pU) ? (0, nU.D)(pU, UU) : void 0,
      rU = UU => "boolean" === typeof UU ? UU : void 0,
      TU = UU => pU => (0, cU.f)(UU, pU) ? pU : void 0,
      fU = {
        lookSensitivityX: CU(nU.qb),
        lookSensitivityY: CU(nU.qb),
        aimLookSensitivity: CU(nU.l),
        invertLookX: rU,
        invertLookY: rU,
        lookCurve: TU(hU.J),
        lookDeadzone: CU(nU.J),
        moveDeadzone: CU(nU.J),
        swapSticks: rU,
        autoSprint: rU,
        sneakMode: TU(["toggle", "hold"]),
        tapHoldTime: TU(["short", "medium", "long"]),
        attackMode: TU(["hold", "toggle"]),
        promptFamily: TU(bU),
        hideButtonHints: rU,
        vibration: rU,
        cursorSpeed: CU(nU.G),
        cursorMagnetism: rU,
        buttonRepeat: TU(hU.p),
        largePointer: rU,
        menuBackToCategories: rU,
        swapConfirmBack: rU,
        menuNavigation: TU(["hybrid", "focus", "cursor"]),
        inventoryNavigation: TU(["hybrid", "slot", "cursor"]),
        quickChat: TU(["wheel", "off"]),
        leaderboardButton: TU(["shop", "leaderboard"]),
        gyroAiming: rU,
        gyroSensitivity: CU(nU.Z),
        gyroActivation: TU(["always", "aiming", "button"]),
        gyroButton: TU(hU.U),
        emoteButton: TU(["tapHold", "wheel"])
      },
      WU = [{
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
      qU = UU => {
        const pU = {};
        if ("object" !== typeof UU || null === UU) return pU;
        for (const [aU, EU] of Object.entries(UU)) Object.prototype.hasOwnProperty.call(DU.h, aU) && (0, cU.f)(hU.U, EU) && (pU[aU] = EU);
        return pU
      },
      lU = UU => {
        const pU = "object" === typeof UU && null !== UU ? UU : {},
          aU = {
            ...MU,
            bindings: qU(pU.bindings)
          };
        for (const cU of Object.keys(fU)) {
          const UU = fU[cU](pU[cU]);
          void 0 !== UU && (aU[cU] = UU)
        }
        const EU = Object.keys(pU).filter((UU => !!Object.prototype.hasOwnProperty.call(MU, UU) && ("bindings" === UU ? "object" !== typeof pU.bindings || null === pU.bindings || Object.keys(pU.bindings).length !== Object.keys(aU.bindings).length : aU[UU] !== pU[UU])));
        return EU.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${EU.join(", ")}`), aU
      },
      RU = UU => {
        const pU = {};
        for (const aU of Object.keys(MU))("bindings" === aU ? Object.keys(UU.bindings).length > 0 : UU[aU] !== MU[aU]) && (pU[aU] = UU[aU]);
        0 !== Object.keys(pU).length ? HU.g.setItem(KU, pU) : HU.g.removeItem(KU)
      };
    let FU = (() => {
        const UU = HU.g.getItem(KU),
          pU = lU(UU);
        return null !== UU && void 0 !== UU && RU(pU), pU
      })(),
      PU = {
        ...FU,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const UU = {},
            pU = new URLSearchParams(window.location.search);
          for (const {
              param: aU,
              key: EU
            }
            of WU) {
            const cU = fU[EU](pU.get(aU));
            void 0 !== cU && (UU[EU] = cU)
          }
          return UU
        })()
      };
    const IU = UU => {
        XU.n.Ov(AU.j, PU), VU.some((pU => UU[pU] !== PU[pU])) && XU.n.Ov(AU.h, PU)
      },
      ZU = () => PU,
      xU = () => {
        var UU, pU;
        const aU = ZU().promptFamily;
        return "auto" !== aU ? aU : null !== (UU = null === (pU = vU.d.getActivePad()) || void 0 === pU ? void 0 : pU.family) && void 0 !== UU ? UU : "xbox"
      },
      zU = UU => {
        const pU = PU;
        FU = {
          ...FU,
          ...UU
        }, RU(FU), PU = {
          ...PU,
          ...UU
        }, IU(pU)
      },
      BU = () => {
        const [UU, pU] = (0, EU.useState)(PU);
        return (0, dU.c)(AU.j, pU), UU
      }
  },
  13726: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    const EU = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      cU = UU => EU.has(UU)
  },
  13198: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => vU.d,
      d: () => VU
    });
    var EU = aU(13205),
      cU = aU(13213),
      XU = aU(13221),
      dU = aU(13227),
      HU = aU(1963),
      sU = aU(1990),
      hU = aU(1966),
      DU = aU(13231),
      vU = aU(2751);
    const AU = XU.f.max,
      nU = UU => {
        const pU = new Array(EU.R).fill(0);
        for (let aU = 0; aU < EU.R && aU < UU.buttons.length; aU++) {
          const cU = UU.buttons[aU];
          pU[aU] = cU.pressed && !(0, EU.I)(aU) ? Math.max(cU.value, EU.A) : cU.value
        }
        return pU
      },
      MU = (UU, pU) => {
        var aU, EU;
        return {
          x: null !== (aU = UU.axes[pU]) && void 0 !== aU ? aU : 0,
          y: null !== (EU = UU.axes[pU + 1]) && void 0 !== EU ? EU : 0
        }
      },
      KU = (UU, pU) => {
        let {
          pad: aU,
          slot: cU,
          values: XU
        } = UU;
        const dU = (0, EU.x)(pU);
        return dU.values = XU, cU.leftSettled && (dU.leftStick = cU.leftRest.apply(MU(aU, 0))), cU.rightSettled && (dU.rightStick = cU.rightRest.apply(MU(aU, 2))), dU
      };
    const VU = new class {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dU.d;
        this.readGamepads = UU, this.requireTrustedPads = pU, this.nativeReader = aU, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, HU.d)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = UU => {
          UU.isTrusted && this.trustedIndices.add(UU.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = UU => {
          this.trustedIndices.delete(UU.gamepad.index)
        }, this.rA = UU => {
          if (this.rafId = 0, !this.running) return;
          const pU = 0 === this.lastTimestampMs ? 16 : Math.min(100, UU - this.lastTimestampMs);
          this.lastTimestampMs = UU;
          try {
            this.poll(UU, pU)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.rA))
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
      onFrame(UU) {
        return this.frameListeners.add(UU), () => {
          this.frameListeners.delete(UU)
        }
      }
      onActivePadChanged(UU) {
        return this.connectionListeners.add(UU), () => {
          this.connectionListeners.delete(UU)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(UU) {
        return this.connectedListeners.add(UU), () => {
          this.connectedListeners.delete(UU)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const UU = this.readPads()[this.activeInfo.index],
          pU = UU ? this.readPad(UU) : null;
        return pU && pU.id === this.activeInfo.id ? UU : null
      }
      poll(UU, pU) {
        var aU, cU;
        const dU = this.readPads();
        let HU = null,
          sU = !1;
        const hU = [],
          DU = Math.max(dU.length, this.slots.length);
        for (let KU = 0; KU < DU; KU++) {
          var vU;
          const pU = KU < dU.length ? dU[KU] : null,
            aU = pU ? this.readPad(pU) : null;
          if (!aU || !aU.connected || !this.isUsable(aU)) {
            this.slots[KU] = null;
            continue
          }
          let cU = this.slots[KU];
          cU && cU.id === aU.id || (cU = {
            id: aU.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new XU.c,
            rightRest: new XU.c
          }, this.slots[KU] = cU);
          const DU = MU(aU, 0),
            VU = MU(aU, 2),
            bU = "standard" === aU.mapping ? 0 : XU.m,
            CU = null === cU.lastPollMs ? 0 : Math.min(Math.max(0, UU - cU.lastPollMs), XU.i);
          cU.lastPollMs = UU, cU.leftInBandMs = Math.hypot(DU.x, DU.y) < AU ? null === cU.leftInBandMs ? 0 : cU.leftInBandMs + CU : null, cU.rightInBandMs = Math.hypot(VU.x, VU.y) < AU ? null === cU.rightInBandMs ? 0 : cU.rightInBandMs + CU : null, !cU.leftSettled && null !== cU.leftInBandMs && cU.leftInBandMs >= bU && (cU.leftSettled = !0), !cU.rightSettled && null !== cU.rightInBandMs && cU.rightInBandMs >= bU && (cU.rightSettled = !0), cU.leftRest.observe(DU, UU), cU.rightRest.observe(VU, UU);
          const rU = nU(aU),
            TU = (0, EU.s)(rU, cU.held),
            fU = cU.held,
            WU = TU.map(((UU, pU) => UU && !fU[pU]));
          cU.held = TU;
          const qU = {
            pad: aU,
            slot: cU,
            values: rU
          };
          KU === (null === (vU = this.activeInfo) || void 0 === vU ? void 0 : vU.index) && aU.id === this.activeInfo.id ? (HU = qU, sU = WU.includes(!0)) : WU.includes(!0) && hU.push({
            polled: qU,
            rose: WU
          })
        }
        const VU = this.slots.some((UU => null !== UU));
        if (VU !== this.anyPadConnected) {
          this.anyPadConnected = VU;
          for (const UU of this.connectedListeners) UU()
        }
        const bU = null !== (aU = null === (cU = HU) || void 0 === cU ? void 0 : cU.slot.held) && void 0 !== aU ? aU : [],
          CU = sU ? void 0 : hU.find((UU => {
            let {
              rose: pU
            } = UU;
            return pU.some(((UU, pU) => UU && !bU[pU]))
          }));
        if (CU ? (HU = CU.polled, this.setActive(CU.polled.pad)) : this.activeInfo && !HU && this.setActive(null), !HU || !this.activeInfo) return;
        const rU = KU(HU, UU);
        for (const EU of this.frameListeners) EU(rU, pU, this.activeInfo)
      }
      readPad(UU) {
        const pU = this.readSnapshot(UU);
        return pU && (0, hU.e)(pU) ? (0, DU.d)(pU) : pU
      }
      readSnapshot(UU) {
        if (this.nativeReader) try {
          return this.nativeReader(UU)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, dU.i)(UU)
      }
      isUsable(UU) {
        if ((0, HU.i)(UU.id)) return !1;
        const pU = !this.requireTrustedPads || this.trustedIndices.has(UU.index);
        return (0, HU.b)(UU, this.androidChromium) ? pU : (this.warnedNonStandardIds.has(UU.id) || (this.warnedNonStandardIds.add(UU.id), console.warn(`Controller "${UU.id}" has no standard button mapping, so it is ignored.`)), pU && (0, sU.c)(UU), !1)
      }
      setActive(UU) {
        this.activeInfo = UU ? {
          index: UU.index,
          id: UU.id,
          family: (0, cU.d)(UU.id, UU.vendorName)
        } : null;
        for (const pU of this.connectionListeners) pU(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (UU) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", UU)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.rA))
      }
    }(dU.g, !0);
    VU.listenForConnections()
  },
  13740: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU
    });
    const EU = {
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
  13845: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => HU
    });
    var EU = aU(31),
      cU = aU(13830);
    let XU = !1;
    const dU = () => XU,
      HU = UU => {
        UU !== XU && (XU = UU, EU.n.Ov(cU.j, XU))
      }
  },
  13836: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      h: () => sU
    });
    var EU = aU(31),
      cU = aU(13830);
    let XU = null,
      dU = 0;
    const HU = () => XU,
      sU = UU => {
        null === UU && null === XU || (XU = null === UU ? null : {
          id: ++dU,
          holdMs: UU
        }, EU.n.Ov(cU.k, XU))
      }
  },
  13848: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      f: () => HU
    });
    var EU = aU(31),
      cU = aU(13830);
    let XU = !1;
    const dU = () => XU,
      HU = UU => {
        UU !== XU && (XU = UU, EU.n.Ov(cU.l, XU))
      }
  },
  13953: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      h: () => HU
    });
    var EU = aU(31),
      cU = aU(13830);
    let XU = !1;
    const dU = () => XU,
      HU = UU => {
        UU !== XU && (XU = UU, EU.n.Ov(cU.n, XU))
      }
  },
  13773: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    class EU {
      constructor() {
        this.downAtMs = null
      }
      update(UU, pU, aU, EU) {
        if (UU) return this.downAtMs = aU, null;
        if (null === this.downAtMs) return null;
        const cU = aU - this.downAtMs >= EU;
        return pU ? cU ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, cU ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  13284: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      g: () => AU,
      h: () => HU,
      i: () => rU,
      k: () => CU
    });
    var EU = aU(43),
      cU = aU(13254),
      XU = aU(13205);
    const dU = (() => {
        try {
          return aU(13289)
        } catch {
          return null
        }
      })(),
      HU = [...XU.U, "LeftStick", "RightStick"],
      sU = new Map,
      hU = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      DU = (new Set(Object.values(hU)), {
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
      vU = (UU, pU) => {
        var aU, EU;
        return null !== (aU = null === (EU = DU[hU[UU]]) || void 0 === EU ? void 0 : EU[pU]) && void 0 !== aU ? aU : 1
      },
      AU = (UU, pU) => {
        const aU = `./${hU[UU]}/${pU}.svg`;
        let EU = sU.get(aU);
        return void 0 === EU && (EU = dU ? dU(aU) : "", sU.set(aU, EU)), EU
      },
      nU = new Set,
      MU = [],
      KU = UU => {
        if (!nU.has(UU)) {
          nU.add(UU);
          for (const pU of HU) {
            const aU = AU(UU, pU);
            if (aU) {
              const UU = new Image;
              UU.crossOrigin = "anonymous", UU.src = aU, MU.push(UU)
            }
          }
        }
      },
      VU = "controllerGlyphFamily";
    let bU = null;
    const CU = UU => {
        UU !== bU && (bU = UU, EU.g.setItem(VU, UU), KU(UU))
      },
      rU = () => {
        const UU = EU.g.getItem(VU);
        (0, cU.d)(UU) && UU !== bU && (bU = UU, KU(UU))
      }
  },
  13978: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => QU,
      g: () => tU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(2010),
      dU = aU(13233),
      HU = aU(13198),
      sU = aU(13268),
      hU = aU(13248);
    const DU = {
        x: 0,
        y: 0,
        z: 0
      },
      vU = Math.PI / 180,
      AU = UU => Math.hypot(UU.x, UU.y, UU.z),
      nU = (UU, pU) => ({
        x: UU.x * pU,
        y: UU.y * pU,
        z: UU.z * pU
      }),
      MU = (UU, pU) => ({
        x: UU.x + pU.x,
        y: UU.y + pU.y,
        z: UU.z + pU.z
      }),
      KU = (UU, pU) => ({
        x: UU.x - pU.x,
        y: UU.y - pU.y,
        z: UU.z - pU.z
      }),
      VU = UU => {
        const pU = AU(UU);
        return 0 === pU ? DU : nU(UU, 1 / pU)
      },
      bU = UU => ({
        min: {
          ...UU
        },
        max: {
          ...UU
        }
      }),
      CU = (UU, pU) => ({
        min: {
          x: Math.min(UU.min.x, pU.x),
          y: Math.min(UU.min.y, pU.y),
          z: Math.min(UU.min.z, pU.z)
        },
        max: {
          x: Math.max(UU.max.x, pU.x),
          y: Math.max(UU.max.y, pU.y),
          z: Math.max(UU.max.z, pU.z)
        }
      }),
      rU = (UU, pU) => UU.max.x - UU.min.x <= pU && UU.max.y - UU.min.y <= pU && UU.max.z - UU.min.z <= pU;
    class TU {
      constructor() {
        this.bias = DU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = DU, this.windowSec = 0
      }
      update(UU) {
        const pU = this.gyroRange ? CU(this.gyroRange, UU.gyro) : bU(UU.gyro),
          aU = UU.accel ? this.accelRange ? CU(this.accelRange, UU.accel) : bU(UU.accel) : null;
        if (!rU(pU, 1) || aU && !rU(aU, .01)) return void this.restartWindow(UU);
        if (this.gyroRange = pU, this.accelRange = aU, this.sum = MU(this.sum, nU(UU.gyro, UU.dtSec)), this.windowSec += UU.dtSec, this.windowSec < 1) return;
        const EU = nU(this.sum, 1 / this.windowSec);
        if (AU(EU) > 5) return;
        const cU = KU(EU, this.bias);
        let XU = 0;
        !this.calibrated || this.windowSec >= 3 ? XU = 1 : AU(cU) <= 1 && (XU = Math.min(1, UU.dtSec / 1)), this.bias = MU(this.bias, nU(cU, XU)), this.calibrated = this.calibrated || XU > 0
      }
      correct(UU) {
        return KU(UU, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = DU, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = DU, this.windowSec = 0
      }
      restartWindow(UU) {
        this.gyroRange = bU(UU.gyro), this.accelRange = UU.accel ? bU(UU.accel) : null, this.sum = DU, this.windowSec = 0
      }
    }
    class fU {
      constructor() {
        this.down = null
      }
      update(UU, pU, aU) {
        const EU = VU(nU(pU, -1));
        if (!this.down) return this.down = EU, EU;
        const cU = nU(UU, vU * aU),
          XU = this.down,
          dU = {
            x: XU.x - (cU.y * XU.z - cU.z * XU.y),
            y: XU.y - (cU.z * XU.x - cU.x * XU.z),
            z: XU.z - (cU.x * XU.y - cU.y * XU.x)
          },
          HU = 0 === AU(EU) ? 0 : Math.min(1, aU / .25);
        var sU, hU;
        return this.down = VU((hU = HU, MU(sU = dU, nU(KU(EU, sU), hU)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    const WU = (UU, pU) => {
      const aU = UU.y * pU.y + UU.z * pU.z;
      return -Math.sign(aU) * Math.min(1.41 * Math.abs(aU), Math.hypot(UU.y, UU.z))
    };
    class qU {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(UU, pU, aU) {
        const EU = Math.hypot(UU, pU),
          cU = Math.max(0, Math.min(1, (EU - 2) / 2)),
          XU = {
            yaw: UU * (1 - cU),
            pitch: pU * (1 - cU),
            dtSec: aU
          };
        for (this.entries.push(XU), this.windowSec += aU; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let dU = 0,
          HU = 0;
        for (const hU of this.entries) dU += hU.yaw * hU.dtSec, HU += hU.pitch * hU.dtSec;
        const sU = this.windowSec > 0 ? {
          yaw: dU / this.windowSec,
          pitch: HU / this.windowSec
        } : {
          yaw: XU.yaw,
          pitch: XU.pitch
        };
        return {
          yaw: UU * cU + sU.yaw,
          pitch: pU * cU + sU.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    const lU = (UU, pU) => {
      const aU = Math.hypot(UU, pU);
      if (aU >= 1) return {
        yaw: UU,
        pitch: pU
      };
      const EU = aU / 1;
      return {
        yaw: UU * EU,
        pitch: pU * EU
      }
    };
    class RU {
      constructor() {
        this.calibrator = new TU, this.gravity = new fU, this.smoother = new qU
      }
      process(UU, pU, aU) {
        const EU = Math.max(0, Math.min(.05, pU));
        this.calibrator.update({
          ...UU,
          dtSec: EU
        });
        const cU = this.calibrator.correct(UU.gyro);
        let XU = cU.y;
        "player" === aU && UU.accel && (XU = WU(cU, this.gravity.update(cU, UU.accel, EU)));
        const dU = this.smoother.apply(XU, cU.x, EU),
          HU = lU(dU.yaw, dU.pitch);
        return {
          yawDeg: HU.yaw * EU,
          pitchDeg: HU.pitch * EU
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
    const FU = (UU, pU) => ({
        HZ: -UU.yawDeg * pU * vU,
        nZ: -UU.pitchDeg * pU * vU
      }),
      PU = UU => {
        let {
          activation: pU,
          isHeld: aU,
          useButton: EU,
          gyroButton: cU
        } = UU;
        return "always" === pU || aU("aiming" === pU ? EU : cU)
      },
      IU = (UU, pU) => {
        var aU, EU, cU;
        const XU = pU * vU,
          dU = null !== (aU = UU.beta) && void 0 !== aU ? aU : 0,
          HU = null !== (EU = UU.gamma) && void 0 !== EU ? EU : 0;
        return {
          x: dU * Math.cos(XU) - HU * Math.sin(XU),
          y: dU * Math.sin(XU) + HU * Math.cos(XU),
          z: null !== (cU = UU.alpha) && void 0 !== cU ? cU : 0
        }
      };
    var ZU = aU(13984);
    const xU = () => {
      var UU;
      return "undefined" !== typeof navigator && window.isSecureContext && null !== (UU = navigator.hid) && void 0 !== UU ? UU : null
    };
    class zU {
      constructor(UU, pU, aU) {
        this.hid = UU, this.sink = pU, this.onControllersChanged = aU, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = UU => {
          this.openController(UU.device).catch((UU => {
            console.warn("Could not open motion controller", UU)
          }))
        }, this.onDisconnect = UU => {
          this.opening.has(UU.device) && this.disconnectedWhileOpening.add(UU.device);
          const pU = this.controllers.get(UU.device);
          pU && (this.forget(pU), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const UU = await this.hid.getDevices();
        for (const pU of UU) await this.openController(pU).catch((UU => {
          console.warn("Could not open motion controller", UU)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const UU of [...this.controllers.values()]) this.forget(UU);
        this.onControllersChanged()
      }
      async request() {
        const UU = await this.hid.requestDevice({
          filters: ZU.j
        });
        let pU = 0;
        for (const aU of UU) await this.openController(aU).catch((UU => {
          console.warn("Could not open motion controller", UU), pU++
        }));
        return pU
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((UU => null !== (0, ZU.g)(UU.vendorId, UU.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((UU => UU.kind))
      }
      forget(UU) {
        UU.device.removeEventListener("inputreport", UU.onReport), this.controllers.get(UU.device) === UU && this.controllers.delete(UU.device)
      }
      async openController(UU) {
        const pU = (0, ZU.g)(UU.vendorId, UU.productId);
        if (!pU || !this.running || this.controllers.has(UU) || this.opening.has(UU)) return;
        this.opening.add(UU);
        let aU = !1;
        try {
          UU.opened || await UU.open()
        } finally {
          this.opening.delete(UU), aU = this.disconnectedWhileOpening.delete(UU)
        }
        if (aU) return void UU.close().catch((UU => {
          console.debug("Could not close an unplugged motion controller", UU)
        }));
        if (!this.running) return;
        const EU = {
          device: UU,
          kind: pU,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: UU => {
            this.onReport(EU, UU)
          }
        };
        this.controllers.set(UU, EU), UU.addEventListener("inputreport", EU.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(EU)
        } catch (cU) {
          console.warn(`Could not turn on motion for ${pU}`, cU), this.controllers.get(UU) === EU && (this.forget(EU), this.onControllersChanged())
        }
      }
      async enableMotion(UU) {
        let {
          device: pU,
          kind: aU
        } = UU;
        if ((0, ZU.h)(aU))
          for (const EU of ZU.y[aU]) await pU.receiveFeatureReport(EU).catch((UU => {
            console.debug(`Motion controller feature report ${EU} unavailable`, UU)
          }));
        else
          for (let EU = 0; EU < 2; EU++)
            for (const {
                subcommand: UU,
                args: aU
              }
              of ZU.B) await pU.sendReport(ZU.D, (0, ZU.e)(this.switchPacketCounter++, UU, aU)), await new Promise((UU => {
              setTimeout(UU, 60)
            }))
      }
      onReport(UU, pU) {
        const aU = (0, ZU.t)(UU.kind, pU.reportId, pU.data, UU.device.productId);
        if (!aU) return;
        const EU = null === UU.lastEventMs ? 0 : (pU.timeStamp - UU.lastEventMs) / 1e3;
        UU.lastEventMs = pU.timeStamp;
        let cU = aU.dtSec;
        if (null !== cU && EU > 0 && (cU = Math.max(.001, Math.min(.017, EU / aU.readings.length))), null === cU && null !== aU.sensorClock && (0, ZU.h)(UU.kind)) {
          const pU = (0, ZU.u)(UU.kind, UU.lastClock, aU.sensorClock);
          UU.lastClock = aU.sensorClock, cU = 0 === pU ? null : pU
        }
        if (UU.lastReadingMs = pU.timeStamp, this.isPreferred(UU, pU.timeStamp))
          for (const dU of aU.readings) {
            var XU;
            this.sink(dU, null !== (XU = cU) && void 0 !== XU ? XU : EU, `hid${UU.openedOrder}`)
          }
      }
      isPreferred(UU, pU) {
        const aU = UU => 1e6 * ZU.p[UU.kind] + UU.openedOrder;
        for (const EU of this.controllers.values())
          if (EU !== UU && pU - EU.lastReadingMs < 500 && aU(EU) < aU(UU)) return !1;
        return !0
      }
    }
    var BU = aU(106);
    const uU = () => DeviceMotionEvent,
      YU = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, BU.isMobile)(),
      NU = () => {
        var UU;
        const pU = null === (UU = window.screen.orientation) || void 0 === UU ? void 0 : UU.angle;
        return "number" === typeof pU ? pU : "number" === typeof window.orientation ? window.orientation : 0
      };
    class LU {
      constructor(UU, pU) {
        this.sink = UU, this.onStateChanged = pU, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((UU => {
            console.warn("Could not enable the motion sensor", UU)
          }))
        }, this.onMotion = UU => {
          const pU = UU.rotationRate;
          if (!pU || null === pU.alpha && null === pU.beta && null === pU.gamma) return;
          const aU = null === this.lastEventMs ? 0 : (UU.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = UU.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: IU(pU, NU()),
            accel: null
          }, aU, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof uU().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const UU = uU().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof UU) return void this.listen();
        let pU;
        this.disarmGestureRequest();
        try {
          pU = await UU.call(DeviceMotionEvent)
        } catch (aU) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), aU
        }
        this.wanted && ("granted" === pU ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(UU) {
        this.state !== UU && (this.state = UU, this.onStateChanged())
      }
    }
    const GU = "controllerGyroStatusChanged",
      SU = {
        HZ: 0,
        nZ: 0
      },
      iU = UU => {
        var pU, aU;
        return "undefined" === typeof document || (null === (pU = null === (aU = document.featurePolicy) || void 0 === aU ? void 0 : aU.allowsFeature(UU)) || void 0 === pU || pU)
      };
    class jU {
      constructor() {
        this.processor = new RU, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = UU => {
          const pU = UU.gyroAiming && HU.d.hasConnectedPad();
          var aU, EU;
          pU !== this.phoneRunning && (this.phoneRunning = pU, pU ? null === (aU = this.phone) || void 0 === aU || aU.start() : null === (EU = this.phone) || void 0 === EU || EU.stop());
          if (UU.gyroAiming !== this.running) {
            var cU, XU;
            if (this.running = UU.gyroAiming, this.running) null === (cU = this.hid) || void 0 === cU || cU.start().catch((UU => {
              console.warn("Could not open motion controllers", UU)
            }));
            else null === (XU = this.hid) || void 0 === XU || XU.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          cU.n.Ov(GU, this.getStatus())
        };
        const UU = xU(),
          pU = iU("hid");
        this.hidBlocked = null !== UU && !pU, this.hid = UU && pU ? new zU(UU, ((UU, pU, aU) => {
          this.lastHidReadingMs = performance.now(), this.feed(UU, pU, "player", aU)
        }), this.publishStatus) : null;
        const aU = iU("accelerometer") && iU("gyroscope");
        this.phoneBlocked = YU() && !aU, this.phone = YU() && aU ? new LU(((UU, pU, aU) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(UU, pU, "local", aU)
        }), this.publishStatus) : null, cU.n.subscribe(hU.e, this.syncWithSettings), HU.d.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, hU.i)()), this.publishStatus()
        })), this.syncWithSettings((0, hU.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var UU, pU, aU, EU;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (UU = null === (pU = this.hid) || void 0 === pU ? void 0 : pU.getConnectedKinds()) && void 0 !== UU ? UU : [],
          phoneMotion: null !== (aU = null === (EU = this.phone) || void 0 === EU ? void 0 : EU.getState()) && void 0 !== aU ? aU : "off",
          padConnected: HU.d.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var UU;
        await (null === (UU = this.phone) || void 0 === UU ? void 0 : UU.requestPermission())
      }
      drainLookDelta() {
        const UU = performance.now();
        UU - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = UU;
        const pU = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const aU = (0, hU.i)();
        return aU.gyroAiming && PU({
          activation: aU.gyroActivation,
          isHeld: UU => sU.d.isButtonHeld(UU),
          useButton: (0, dU.l)("use"),
          gyroButton: aU.gyroButton
        }) ? FU(pU, aU.gyroSensitivity) : SU
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(UU, pU) {
        this.feed(UU, pU, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(UU, pU, aU, EU) {
        this.source !== EU && (this.processor.reset(), this.source = EU);
        const cU = this.processor.process(UU, pU, aU);
        this.pendingYawDeg += cU.yawDeg, this.pendingPitchDeg += cU.pitchDeg
      }
    }
    let eU = null;
    const QU = () => (eU || (eU = new jU), eU),
      tU = () => {
        const [UU, pU] = (0, EU.useState)((() => QU().getStatus()));
        return (0, XU.c)(GU, pU), (0, EU.useEffect)((() => {
          pU(QU().getStatus())
        }), []), UU
      }
  },
  13984: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => RU,
      D: () => WU,
      e: () => lU,
      g: () => sU,
      h: () => EU,
      j: () => HU,
      l: () => hU,
      p: () => DU,
      t: () => fU,
      u: () => CU,
      y: () => FU
    });
    const EU = UU => "dualShock4" === UU || "dualSense" === UU,
      cU = 1356,
      XU = 1406,
      dU = [{
        vendorId: cU,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: cU,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: cU,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: cU,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: cU,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: XU,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: XU,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: XU,
        productId: 8199,
        kind: "joyConRight"
      }],
      HU = dU.map((UU => {
        let {
          vendorId: pU,
          productId: aU
        } = UU;
        return {
          vendorId: pU,
          productId: aU
        }
      })),
      sU = (UU, pU) => {
        var aU, EU;
        return null !== (aU = null === (EU = dU.find((aU => aU.vendorId === UU && aU.productId === pU))) || void 0 === EU ? void 0 : EU.kind) && void 0 !== aU ? aU : null
      },
      hU = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      DU = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      vU = 2e3 / 32767,
      AU = 1 / 8192,
      nU = 936 / 13371,
      MU = (UU, pU, aU) => ({
        x: UU.getInt16(pU, !0) * aU,
        y: UU.getInt16(pU + 2, !0) * aU,
        z: UU.getInt16(pU + 4, !0) * aU
      }),
      KU = UU => 0 === UU.x && 0 === UU.y && 0 === UU.z,
      VU = (UU, pU, aU) => "dualShock4" === UU ? 1 === pU && aU >= 63 ? 0 : 17 === pU && aU >= 65 ? 2 : null : 1 === pU && aU >= 62 ? 0 : 49 === pU && aU >= 63 ? 1 : null,
      bU = (UU, pU, aU, EU) => {
        const cU = VU(UU, pU, aU.byteLength);
        if (null === cU) return null;
        if (2976 === EU && 1 === pU && 0 !== (4 & aU.getUint8(30))) return null;
        const XU = cU + ("dualShock4" === UU ? 12 : 15),
          dU = MU(aU, XU, vU),
          HU = MU(aU, XU + 6, AU);
        if (KU(dU) && KU(HU)) return null;
        return {
          readings: [{
            gyro: dU,
            accel: HU
          }],
          dtSec: null,
          sensorClock: "dualShock4" === UU ? aU.getUint16(cU + 9, !0) : aU.getUint32(cU + 27, !0)
        }
      },
      CU = (UU, pU, aU) => null === pU ? null : "dualShock4" === UU ? 16 * (aU - pU & 65535) / 3 / 1e6 : (aU - pU >>> 0) / 3 / 1e6,
      rU = (UU, pU) => "joyConRight" === pU ? {
        x: UU.y,
        y: -UU.z,
        z: -UU.x
      } : {
        x: -UU.y,
        y: UU.z,
        z: -UU.x
      },
      TU = (UU, pU, aU) => {
        if (48 !== pU && 49 !== pU || aU.byteLength < 48) return null;
        const EU = [];
        for (let cU = 0; cU < 3; cU++) {
          const pU = MU(aU, 12 + 12 * cU, 244e-6),
            XU = MU(aU, 18 + 12 * cU, nU);
          if (KU(XU) && KU(pU)) return null;
          EU.push({
            gyro: rU(XU, UU),
            accel: rU(pU, UU)
          })
        }
        return {
          readings: EU,
          dtSec: .005,
          sensorClock: null
        }
      },
      fU = (UU, pU, aU, cU) => EU(UU) ? bU(UU, pU, aU, cU) : TU(UU, pU, aU),
      WU = 1,
      qU = [0, 1, 64, 64, 0, 1, 64, 64],
      lU = (UU, pU, aU) => new Uint8Array([15 & UU, ...qU, pU, ...aU]),
      RU = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      FU = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  13271: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => GU,
      g: () => JU,
      h: () => lU,
      k: () => nU.m,
      n: () => jU,
      p: () => iU,
      q: () => RU,
      u: () => eU,
      w: () => nU.t,
      y: () => nU.z,
      C: () => yU,
      D: () => nU.D,
      H: () => uU
    });
    var EU = aU(76),
      cU = aU(28),
      XU = aU(31),
      dU = aU(2010),
      HU = aU(1705),
      sU = aU(13248),
      hU = aU(13280),
      DU = aU(13213),
      vU = aU(13198),
      AU = aU(13284),
      nU = aU(1944),
      MU = aU(13205),
      KU = aU(13726),
      VU = aU(7617),
      bU = aU(823);
    class CU {
      constructor(UU) {
        this.deps = UU, this.pads = new Map
      }
      observe(UU, pU, aU) {
        if (!this.deps.touchOnly) return;
        const EU = this.pads.get(pU.id);
        "proven" !== EU && aU ? (this.pads.set(pU.id, "proven"), void 0 !== EU && this.deps.onReleased(pU, UU, UU.timestampMs - EU)) : void 0 === EU && (this.pads.set(pU.id, UU.timestampMs), this.deps.onHeld(pU, UU)), this.deps.setMayHide("proven" === this.pads.get(pU.id))
      }
    }
    const rU = UU => UU.values.flatMap(((UU, pU) => UU >= MU.K ? [String(pU)] : [])).join(",") || "none",
      TU = (UU, pU, EU, cU, XU) => {
        const dU = (0, nU.f)(),
          HU = document.visibilityState,
          sU = document.hasFocus(),
          hU = "held" === UU ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => aU(6545))), Promise.resolve().then((() => aU(1718))), Promise.resolve().then((() => aU(871)))]).then((aU => {
          let [{
            logControllerHudHoldToGtag: DU
          }, {
            logClientLineFromEveryPage: vU
          }, {
            siteUsed: AU
          }] = aU;
          DU(UU, pU.family, null === XU ? void 0 : Math.round(XU / 1e3)), vU(hU, fU(pU, EU, cU, XU, dU, HU, sU, AU))
        }), (() => {}))
      },
      fU = (UU, pU, aU, EU, cU, XU, dU, HU) => {
        var sU;
        const hU = {
          pad_id: UU.id.slice(0, 120),
          pad_family: UU.family,
          pad_mapping: null !== (sU = null === aU || void 0 === aU ? void 0 : aU.mapping) && void 0 !== sU ? sU : "unread",
          pad_axes: aU ? String(aU.axes.length) : "unread",
          pad_buttons: aU ? String(aU.buttons.length) : "unread",
          pressed: rU(pU),
          ms_since_touch: null === cU ? "none" : String(Math.round(pU.timestampMs - cU)),
          visibility: XU,
          focused: String(dU),
          site: HU
        };
        return null !== EU && (hU.held_ms = String(Math.round(EU))), hU
      };
    const WU = UU => {
        let {
          device: pU,
          inGame: aU,
          padMovesMouse: EU,
          padHolding: cU
        } = UU;
        return ("gamepad" !== pU || !EU) && ("keyboardMouse" !== pU && (aU || !cU))
      },
      qU = UU => {
        let {
          device: pU,
          inGame: aU,
          padMovesMouse: EU
        } = UU;
        return !("gamepad" === pU && EU && aU)
      },
      lU = UU => !UU.repeat && !(0, KU.b)(UU.key),
      RU = "PadHidesCursor";
    let FU = !1;
    const PU = UU => {
        UU !== FU && (FU = UU, document.documentElement.classList.toggle(RU, UU))
      },
      IU = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(UU) {
          let pU = !1,
            aU = !1;
          UU.values.forEach(((UU, EU) => {
            const cU = UU >= (this.buttonsDown[EU] ? MU.O : MU.K);
            cU && !this.buttonsDown[EU] && (pU = !0, aU = !0), this.buttonsDown[EU] = cU
          }));
          return [UU.leftStick, UU.rightStick].forEach(((UU, EU) => {
            const cU = this.stickAnchors[EU];
            Math.hypot(UU.x, UU.y) < (cU ? MU.O : .3) ? this.stickAnchors[EU] = null : (!cU || Math.hypot(UU.x - cU.x, UU.y - cU.y) >= .3) && (this.stickAnchors[EU] = {
              x: UU.x,
              y: UU.y
            }, pU = !0, aU ||= !cU)
          })), pU && (this.lastActivityMs = UU.timestampMs), this.onlyMovedOn = pU && !aU, pU
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(UU) {
          return !(UU - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((UU => UU)) || this.stickAnchors.some((UU => null !== UU)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((UU => null !== UU))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      ZU = (xU = () => vU.d.getActiveGamepad(), new CU({
        touchOnly: "touchOnly" === (0, bU.c)(),
        setMayHide: nU.w,
        onHeld: (UU, pU) => {
          TU("held", UU, pU, xU(), null)
        },
        onReleased: (UU, pU, aU) => {
          TU("released", UU, pU, xU(), aU)
        }
      }));
    var xU;
    let zU = null,
      BU = !1;
    const uU = () => BU;
    let YU = null,
      NU = !1,
      LU = null;
    const GU = () => LU;
    let SU = !1;
    const iU = (UU, pU) => {
        if (!IU.observe(UU)) return !1;
        if (ZU.observe(UU, pU, IU.isStickOffRest()), SU && IU.wasOnlyMoveOn() && !(0, nU.m)()) return !1;
        SU = !1, BU = !1;
        const aU = !(0, nU.m)();
        return aU && (zU = UU, LU = !FU && NU && YU ? {
          ...YU
        } : null), NU = !1, (0, nU.t)("gamepad"), PU(!0), (0, AU.k)((0, sU.l)()), aU
      },
      jU = UU => !(0, nU.m)() || UU === zU,
      eU = () => {
        IU.reset()
      },
      QU = () => {
        const UU = cU.e.get("activeInputDevice"),
          pU = "gamepad" === UU ? vU.d.getActivePad() : null;
        return {
          device: UU,
          inGame: (0, HU.C)(),
          padMovesMouse: null !== pU && (0, DU.e)(pU.id)
        }
      },
      tU = UU => {
        document.pointerLockElement ? YU = null : (YU ??= {
          x: 0,
          y: 0
        }, YU.x = UU.clientX, YU.y = UU.clientY)
      },
      JU = () => {
        const UU = new VU.b,
          pU = pU => {
            UU.reset(), SU = !1, (0, nU.t)(pU)
          },
          aU = UU => {
            if (UU.isTrusted) {
              if (UU instanceof KeyboardEvent) {
                if ((0, nU.q)(UU), !lU(UU)) return;
                BU = !0
              }
              if (UU instanceof PointerEvent && "touch" === UU.pointerType) return YU = null, void pU("touch");
              UU instanceof PointerEvent && (tU(UU), NU = !0), ("pointerdown" !== UU.type || qU(QU())) && pU("keyboardMouse")
            }
          },
          EU = UU => {
            UU.isTrusted && (YU = null, pU("touch"))
          },
          dU = UU => {
            UU.isTrusted && "touch" !== UU.pointerType && !UU.relatedTarget && (YU = null)
          },
          HU = aU => {
            if (!aU.isTrusted || "touch" === aU.pointerType) return;
            tU(aU);
            const EU = aU.movementX || 0,
              XU = aU.movementY || 0;
            if (0 === EU && 0 === XU) return;
            if (NU = !0, PU(!1), "keyboardMouse" === cU.e.get("activeInputDevice")) return;
            const dU = IU.isHolding(aU.timeStamp),
              HU = QU();
            WU({
              ...HU,
              inGame: HU.inGame && (0, hU.d)(),
              padHolding: dU
            }) && UU.add(EU, XU, aU.timeStamp) && (pU("keyboardMouse"), SU = IU.isStickOffRest())
          },
          sU = UU => {
            PU("gamepad" === UU)
          },
          DU = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", aU, DU), window.addEventListener("pointerdown", aU, DU), window.addEventListener("wheel", aU, DU), window.addEventListener("touchstart", EU, DU), window.addEventListener("pointermove", HU, DU), window.addEventListener("pointerout", dU, DU);
        const vU = XU.n.subscribe("appManagerUpdated|activeInputDevice", sU);
        return sU(cU.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", aU, DU), window.removeEventListener("pointerdown", aU, DU), window.removeEventListener("wheel", aU, DU), window.removeEventListener("touchstart", EU, DU), window.removeEventListener("pointermove", HU, DU), window.removeEventListener("pointerout", dU, DU), YU = null, XU.n.unsubscribe(vU), PU(!1)
        }
      },
      yU = () => {
        const [UU, pU] = (0, EU.useState)(sU.l);
        return (0, dU.c)(sU.d, (() => {
          pU((0, sU.l)())
        })), (0, dU.c)(vU.b, (() => {
          pU((0, sU.l)())
        })), UU
      }
  },
  13254: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      d: () => cU
    });
    const EU = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      cU = UU => EU.includes(UU)
  },
  13280: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU,
      d: () => DU,
      e: () => sU,
      f: () => HU
    });
    var EU = aU(28),
      cU = aU(2231),
      XU = aU(1685);
    const dU = new Map,
      HU = (UU, pU) => (dU.has(UU) && console.warn(`Gameplay blocker "${UU}" registered twice; the newer one replaces it.`), dU.set(UU, pU), () => {
        dU.get(UU) === pU && dU.delete(UU)
      }),
      sU = () => (0, XU.h)(document.activeElement),
      hU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [pU, aU] of dU)
          if (!UU.includes(pU) && aU()) return pU;
        return null
      },
      DU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === EU.e.get("gameState") && (!(0, cU.s)() && (!sU() && null === hU(UU)))
      }
  },
  13205: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => AU,
      B: () => TU,
      C: () => xU,
      D: () => fU,
      H: () => CU,
      I: () => bU,
      J: () => hU,
      K: () => nU,
      O: () => MU,
      R: () => cU,
      U: () => EU,
      Y: () => qU,
      Z: () => IU,
      b: () => BU,
      bb: () => zU,
      cb: () => WU,
      d: () => ZU,
      h: () => vU,
      l: () => sU,
      m: () => HU,
      p: () => RU,
      s: () => rU,
      w: () => lU,
      x: () => XU
    });
    const EU = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      cU = EU.length,
      XU = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(cU).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: UU
        }
      },
      dU = Object.fromEntries(EU.map(((UU, pU) => [UU, pU]))),
      HU = UU => dU[UU],
      sU = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const EU = Math.hypot(UU.x, UU.y);
        if (EU <= pU) return {
          x: 0,
          y: 0
        };
        const cU = Math.min(1, (EU - pU) / Math.max(1e-4, aU - pU));
        return {
          x: UU.x / EU * cU,
          y: UU.y / EU * cU
        }
      },
      hU = ["exponential", "linear", "boost"],
      DU = (UU, pU) => {
        const aU = Math.max(0, Math.min(1, UU));
        return "linear" === pU ? aU : aU * aU
      },
      vU = (UU, pU) => {
        const aU = Math.hypot(UU.x, UU.y);
        if (0 === aU) return {
          x: 0,
          y: 0
        };
        const EU = DU(aU, pU);
        return {
          x: UU.x / aU * EU,
          y: UU.y / aU * EU
        }
      },
      AU = .5,
      nU = .3,
      MU = .2,
      KU = HU("LT"),
      VU = HU("RT"),
      bU = UU => UU === KU || UU === VU,
      CU = (UU, pU) => {
        const aU = HU(pU);
        return bU(aU) ? UU[aU] > .35 : UU[aU] >= AU
      },
      rU = (UU, pU) => UU.map(((UU, aU) => bU(aU) ? pU[aU] ? UU > .35 : UU >= .55 : UU >= AU)),
      TU = ["Up", "Down", "Left", "Right"],
      fU = UU => TU.includes(UU),
      WU = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(UU.x, UU.y) < pU ? null : Math.abs(UU.x) > Math.abs(UU.y) ? UU.x > 0 ? "Right" : "Left" : UU.y > 0 ? "Down" : "Up"
      },
      qU = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      lU = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      RU = ["default", "slow", "off"],
      FU = 800,
      PU = 250,
      IU = (UU, pU) => "off" === pU ? null : "slow" === pU ? {
        initialDelayMs: Math.max(UU.initialDelayMs, FU),
        intervalMs: Math.max(UU.intervalMs, PU)
      } : UU;
    class ZU {
      constructor(UU) {
        this.readTiming = UU, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(UU, pU) {
        return UU ? this.held ? !!(this.timing && pU >= this.nextFireMs) && (this.nextFireMs = pU + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = pU + (null !== (aU = null === (EU = this.timing) || void 0 === EU ? void 0 : EU.initialDelayMs) && void 0 !== aU ? aU : 0), !0) : (this.held = !1, !1);
        var aU, EU
      }
      reset() {
        this.held = !1
      }
    }
    const xU = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      zU = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class BU {
      constructor(UU) {
        this.timer = UU, this.direction = null
      }
      update(UU, pU) {
        return UU !== this.direction && (this.timer.reset(), this.direction = UU), this.timer.update(null !== UU, pU) ? UU : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13767: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      h: () => XU
    });
    let EU = -1 / 0;
    const cU = () => {
        EU = performance.now()
      },
      XU = UU => performance.now() - EU < UU
  },
  13734: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      e: () => XU
    });
    var EU = aU(13248),
      cU = aU(13205);
    const XU = UU => (0, cU.Z)(UU, (0, EU.i)().buttonRepeat),
      dU = UU => new cU.d((() => XU(UU)))
  },
  13264: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => hU,
      f: () => dU,
      i: () => sU
    });
    var EU = aU(31),
      cU = aU(13248);
    const XU = (UU, pU) => "shop" === UU && pU ? "shop" : "leaderboard",
      dU = (UU, pU) => "OpenShop" === UU ? "shop" === pU : "OpenLobbyLeaderboard" !== UU || "leaderboard" === pU;
    let HU = !1;
    const sU = UU => {
        UU !== HU && (HU = UU, EU.n.Ov(cU.d, (0, cU.i)()))
      },
      hU = () => XU((0, cU.i)().leaderboardButton, HU)
  },
  13259: (UU, pU, aU) => {
    aU.d(pU, {
      $: () => FU,
      D: () => DU,
      G: () => sU,
      J: () => HU,
      N: () => fU,
      R: () => AU,
      V: () => nU,
      X: () => vU,
      Y: () => TU,
      Z: () => hU,
      _: () => bU,
      c: () => uU,
      cb: () => rU,
      db: () => KU,
      g: () => NU,
      hb: () => VU,
      ib: () => MU,
      j: () => PU,
      l: () => dU,
      lb: () => CU,
      nb: () => xU,
      p: () => RU,
      qb: () => XU,
      s: () => qU,
      ub: () => WU,
      w: () => zU,
      wb: () => YU,
      z: () => BU,
      zb: () => lU
    });
    var EU = aU(13240),
      cU = aU(13205);
    const XU = {
        min: 25,
        max: 500,
        step: 5
      },
      dU = {
        min: 25,
        max: 100,
        step: 5
      },
      HU = {
        min: 0,
        max: .4,
        step: .01
      },
      sU = {
        min: 25,
        max: 300,
        step: 5
      },
      hU = {
        min: .5,
        max: 6,
        step: .1
      },
      DU = (UU, pU) => {
        if (!Number.isFinite(UU)) return pU.min;
        const aU = pU.min + Math.round((UU - pU.min) / pU.step) * pU.step,
          EU = Math.min(pU.max, Math.max(pU.min, aU));
        return Math.round(1e3 * EU) / 1e3
      },
      vU = UU => `${Math.round(UU)}%`,
      AU = UU => vU(100 * UU),
      nU = UU => `${UU.toFixed(1)}\xd7`,
      MU = [{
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
      KU = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      VU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      bU = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      CU = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      rU = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      TU = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      fU = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      WU = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      qU = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      lU = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      RU = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      FU = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      PU = {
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
      IU = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      ZU = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      xU = EU.g.map((UU => {
        let {
          group: pU,
          actions: aU
        } = UU;
        const EU = aU.map((UU => ({
          kind: "action",
          action: UU
        })));
        return {
          titleKey: IU[pU],
          rows: "gameplay" === pU ? [...ZU, ...EU] : EU
        }
      })),
      zU = cU.U.filter((UU => "Home" !== UU)),
      BU = 1e4;
    class uU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = UU, this.openButton = pU, this.accepts = aU, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(UU, pU) {
        var aU;
        this.updateIgnored(UU, pU);
        const EU = pU - (null !== (aU = this.startMs) && void 0 !== aU ? aU : pU) >= 250;
        for (const cU of zU)
          if (cU !== this.cancelButton && EU && !this.ignoredUntilMs.has(cU) && UU.wasPressed(cU) && this.accepts(cU)) return {
            kind: "bind",
            button: cU
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (UU.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = pU
        }
        return null === this.cancelDownAtMs ? null : UU.isHeld(this.cancelButton) && pU - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : UU.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(UU) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (UU - this.cancelDownAtMs) / 700)
      }
      updateIgnored(UU, pU) {
        if (null === this.startMs) {
          this.startMs = pU;
          for (const pU of zU) UU.isDown(pU) && this.ignoredUntilMs.set(pU, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, pU + 250)
        }
        for (const [aU, EU] of this.ignoredUntilMs) {
          const cU = UU.isDown(aU);
          EU === 1 / 0 ? cU || aU !== this.openButton ? cU || this.ignoredUntilMs.delete(aU) : this.ignoredUntilMs.set(aU, pU + 250) : pU >= EU ? this.ignoredUntilMs.delete(aU) : cU && this.ignoredUntilMs.set(aU, 1 / 0)
        }
      }
    }
    const YU = 6e3;
    class NU {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(UU, pU) {
        let {
          pressed: aU,
          held: EU
        } = UU;
        if (aU) {
          const UU = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== UU && pU - UU < 1500 ? [...this.pressesAtMs, pU] : [pU], this.pressesAtMs.length >= 3) return 1
        }
        return EU ? (this.downAtMs ??= pU, Math.min(1, (pU - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13796: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU,
      f: () => nU,
      g: () => cU.n,
      j: () => cU.r,
      k: () => cU.u,
      n: () => cU.x
    });
    var EU = aU(3384),
      cU = aU(1673);
    const XU = UU => {
        const pU = [];
        let aU = UU;
        for (; aU && aU !== document.body;) {
          const UU = getComputedStyle(aU).zIndex;
          "auto" !== UU && pU.push(Number(UU) || 0), aU = aU.parentElement
        }
        return pU.reverse()
      },
      dU = (UU, pU) => {
        const aU = Math.max(UU.length, pU.length);
        for (let XU = 0; XU < aU; XU++) {
          var EU, cU;
          const aU = (null !== (EU = UU[XU]) && void 0 !== EU ? EU : 0) - (null !== (cU = pU[XU]) && void 0 !== cU ? cU : 0);
          if (0 !== aU) return aU
        }
        return 0
      },
      HU = (UU, pU) => {
        const aU = dU(XU(UU), XU(pU));
        if (0 !== aU) return aU > 0;
        if (UU.contains(pU)) return !1;
        if (pU.contains(UU)) return !0;
        const EU = UU.compareDocumentPosition(pU);
        return !!(EU & Node.DOCUMENT_POSITION_PRECEDING) || !(EU & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      sU = (UU, pU) => {
        var aU;
        return null !== (aU = HU(UU.root, pU.root)) && void 0 !== aU ? aU : UU.order > pU.order
      },
      hU = (UU, pU) => pU.some((pU => !pU.contains(UU) && !UU.contains(pU) && !0 === HU(pU, UU)));
    let DU = null,
      vU = null,
      AU = -1;
    const nU = () => {
        var UU;
        const pU = null === (UU = document.timeline) || void 0 === UU ? void 0 : UU.currentTime,
          aU = "number" === typeof pU ? pU : null;
        if (null !== aU && aU === vU && AU === (0, cU.c)()) return DU;
        let XU = null;
        const dU = [],
          HU = [...document.querySelectorAll("[data-pad-covers]")].filter(EU.p);
        for (const DU of (0, cU.f)()) {
          const UU = DU.getRoot(),
            pU = !!UU && (0, EU.p)(UU) && !hU(UU, HU);
          if (DU.shown && !pU && dU.push(DU), DU.shown = pU, !UU || !pU) continue;
          const aU = {
            layer: DU,
            root: UU,
            order: DU.order
          };
          XU && !sU(aU, XU) || (XU = aU)
        }
        DU = XU, vU = aU, AU = (0, cU.c)();
        for (const EU of dU)(0, cU.j)(EU);
        return DU
      },
      MU = () => {
        const UU = nU();
        return !(null === UU || void 0 === UU || !UU.layer.close) && (UU.layer.close(), vU = null, !0)
      }
  },
  13939: (UU, pU, aU) => {
    function EU(UU, pU) {
      return 0 === UU.length ? 0 : UU[Math.min(UU.length - 1, Math.floor(pU * UU.length))]
    }

    function cU(UU) {
      return UU.toFixed(1)
    }
    aU.d(pU, {
      b: () => cU,
      d: () => EU
    })
  },
  13921: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => rU,
      E: () => MU,
      I: () => YU,
      J: () => ZU,
      L: () => nU,
      b: () => uU,
      e: () => VU,
      h: () => KU,
      j: () => TU,
      l: () => iU,
      n: () => bU,
      r: () => NU,
      u: () => SU,
      v: () => lU,
      z: () => CU
    });
    var EU = aU(31),
      cU = aU(13930),
      XU = aU(13939),
      dU = aU(2387);
    const HU = 40;
    let sU = !1,
      hU = null,
      DU = null,
      vU = 0;

    function AU() {
      let UU = 0;
      return pU => {
        UU >= HU || (UU++, (0, dU.h)("frame", `${pU} at ${(0,XU.b)(performance.now())} ms${UU===HU?" (last of these lines)":""}`))
      }
    }

    function nU() {
      if (vU = 0, sU) return;
      sU = !0, document.hidden && (hU = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (hU = performance.now(), DU = null) : DU = performance.now()
      }));
      const UU = AU();
      EU.n.subscribe("cameraZoomSet", (pU => {
        0 === vU && pU > 0 ? UU(`zoom left first person (to ${pU.toFixed(1)})`) : vU > 0 && 0 === pU && UU("zoom back to first person"), vU = pU
      }));
      const pU = AU(),
        aU = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [cU, XU] of Object.entries(aU)) EU.n.subscribe(cU, (() => {
        pU(`emote wheel asked for (${XU})`)
      }))
    }

    function MU(UU, pU, aU) {
      (0, dU.m)("frame") && (0, dU.h)("frame", `${UU} prewarm ${pU} after ${Math.round(aU)} ms, at ${(0,XU.b)(performance.now())} ms`)
    }

    function KU(UU, pU) {
      (0, dU.m)("frame") && (0, dU.h)("frame", `chat effect prewarm scope ${UU}, worn in the room: [${pU.join(", ")}], at ${(0,XU.b)(performance.now())} ms`)
    }

    function VU(UU, pU, aU) {
      if ((0, dU.m)("frame")) {
        const EU = "menu" === aU ? "for the menu's tiles" : "for a player present";
        (0, dU.h)("frame", `chat effect prewarm drew ${UU} ${EU} after ${Math.round(pU)} ms, at ${(0,XU.b)(performance.now())} ms`)
      }
    }

    function bU(UU, pU, aU) {
      (0, dU.m)("frame") && (0, dU.h)("frame", `emote wheel drawn closed (opacity ${aU}) ${UU} after ${Math.round(pU)} ms, at ${(0,XU.b)(performance.now())} ms`)
    }

    function CU(UU, pU, aU) {
      (0, dU.m)("frame") && (0, dU.h)("frame", `join wait prewarm ${UU} ${pU} after ${Math.round(aU)} ms, at ${(0,XU.b)(performance.now())} ms`)
    }

    function rU() {
      (0, dU.m)("frame") && (0, dU.h)("frame", `join wait prewarm off (joinWarm=off), at ${(0,XU.b)(performance.now())} ms`)
    }

    function TU() {
      (0, dU.m)("frame") && (0, dU.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,XU.b)(performance.now())} ms`)
    }
    const fU = 1e3,
      WU = 5e3,
      qU = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function lU(UU) {
      var pU;
      qU.watching && (qU.frames++, qU.longestMs = Math.max(qU.longestMs, UU), null !== (pU = PU) && void 0 !== pU && pU.tailOver && GU())
    }
    let RU = "unknown",
      FU = null,
      PU = null,
      IU = 0;

    function ZU(UU) {
      RU = UU
    }

    function xU(UU) {
      return UU.join(",")
    }
    let zU = null,
      BU = !1;

    function uU() {
      return BU
    }

    function YU(UU) {
      zU = UU
    }

    function NU(UU, pU) {
      FU = {
        atMs: performance.now(),
        by: UU,
        slots: xU(pU)
      }
    }

    function LU(UU) {
      return null === hU ? "page not hidden since the frame topic started" : null === DU ? `page hidden ${Math.round(UU-hU)} ms before, not shown since` : `page last hidden ${Math.round(UU-hU)} ms before (for ${Math.round(DU-hU)} ms)`
    }

    function GU() {
      var UU;
      const pU = PU;
      if (null === pU) return;
      PU = null, null !== pU.timer && clearTimeout(pU.timer);
      const {
        longestMs: aU,
        frames: EU
      } = qU;
      qU.watching = !1;
      const cU = performance.now(),
        sU = null !== (UU = pU.closedMs) && void 0 !== UU ? UU : cU,
        hU = `to ${Math.round(cU-sU)} ms after its close ${Math.round(sU-pU.openedMs)} ms in`,
        DU = 0 === EU ? "no drawn frames counted" : `longest frame ${(0,XU.b)(aU)} ms of ${EU}`;
      IU++, (0, dU.h)("frame", `${pU.text}; ${DU} ${hU}${IU===HU?" (last of these lines)":""}`)
    }

    function SU(UU, pU, aU) {
      var EU;
      if (BU = !0, null === (EU = zU) || void 0 === EU || EU(null === FU ? null : performance.now() - FU.atMs), null !== PU && null === PU.closedMs) return;
      if (GU(), !(0, dU.m)("frame") || IU >= HU) return;
      const sU = performance.now(),
        hU = (0, cU.c)(),
        DU = [`emote wheel opened (${UU}) at ${(0,XU.b)(sU)} ms`];
      null === FU ? DU.push("never drawn before", null === hU ? "no render loss" : "a render loss before") : DU.push(`last drawn ${Math.round(sU-FU.atMs)} ms before (${FU.by})`, FU.slots === xU(pU) ? "slots same" : "slots changed", null !== hU && hU >= FU.atMs ? "a render loss since" : "no render loss since"), DU.push(aU ? "face drawn afresh" : "face same", LU(sU), `backend ${RU}`), PU = {
        openedMs: sU,
        closedMs: null,
        tailOver: !1,
        text: DU.join(", "),
        timer: null
      }, qU.longestMs = 0, qU.frames = 0, qU.watching = !0
    }

    function iU(UU) {
      BU = !1, NU("open", UU);
      const pU = PU;
      null !== pU && null === pU.closedMs && (pU.closedMs = performance.now(), pU.timer = setTimeout((() => {
        pU.tailOver = !0, pU.timer = setTimeout(GU, WU)
      }), fU))
    }
  },
  13802: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      d: () => cU
    });
    var EU = aU(31);
    const cU = "localBlockBroken";

    function XU() {
      return {
        onPlayerChangeBlock(UU, pU, aU, XU, dU, HU) {
          "Air" === HU && EU.n.Ov(cU)
        }
      }
    }
  },
  13787: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(1637);

    function cU(UU, pU) {
      var aU, cU;
      try {
        const aU = (0, EU.d)();
        if ("function" === typeof aU) {
          const EU = new aU(UU, pU);
          if (EU.type === UU) return EU
        }
      } catch {}
      const XU = document.createEvent("Event");
      return XU.initEvent(UU, null !== (aU = null === pU || void 0 === pU ? void 0 : pU.bubbles) && void 0 !== aU && aU, null !== (cU = null === pU || void 0 === pU ? void 0 : pU.cancelable) && void 0 !== cU && cU), XU
    }
  },
  13297: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  13300: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13302: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13304: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13312: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13320: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13323: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13326: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13329: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13336: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13345: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13350: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13354: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13361: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13367: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13373: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13381: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13385: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13393: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13399: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13402: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13407: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13414: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13416: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13422: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13430: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13435: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13439: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13441: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13446: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13448: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13451: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13455: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13463: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13472: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13477: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13484: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13490: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13496: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13501: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13504: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13508: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13512: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13515: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13523: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13527: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13535: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13543: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13548: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13553: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13560: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13568: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13573: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13580: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13587: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13590: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13598: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13601: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13607: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13613: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13618: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13626: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13633: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13637: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13646: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13655: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13661: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13670: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13678: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13683: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13690: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13695: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13704: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13709: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13712: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13719: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);