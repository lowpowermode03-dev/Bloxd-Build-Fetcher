export const id = 37;
export const ids = [37];
export const modules = {
  13306: (CC, FC, zC) => {
    var IC = {
      "./nintendo/A.svg": 13310,
      "./nintendo/B.svg": 13316,
      "./nintendo/Down.svg": 13324,
      "./nintendo/Home.svg": 13333,
      "./nintendo/LB.svg": 13338,
      "./nintendo/LS.svg": 13345,
      "./nintendo/LT.svg": 13350,
      "./nintendo/Left.svg": 13358,
      "./nintendo/LeftStick.svg": 13362,
      "./nintendo/Menu.svg": 13366,
      "./nintendo/RB.svg": 13372,
      "./nintendo/RS.svg": 13376,
      "./nintendo/RT.svg": 13381,
      "./nintendo/Right.svg": 13387,
      "./nintendo/RightStick.svg": 13392,
      "./nintendo/Up.svg": 13396,
      "./nintendo/View.svg": 13402,
      "./nintendo/X.svg": 13408,
      "./nintendo/Y.svg": 13415,
      "./playstation/A.svg": 13422,
      "./playstation/B.svg": 13429,
      "./playstation/Down.svg": 13431,
      "./playstation/Home.svg": 13435,
      "./playstation/LB.svg": 13443,
      "./playstation/LS.svg": 13449,
      "./playstation/LT.svg": 13458,
      "./playstation/Left.svg": 13462,
      "./playstation/LeftStick.svg": 13470,
      "./playstation/Menu.svg": 13476,
      "./playstation/RB.svg": 13481,
      "./playstation/RS.svg": 13483,
      "./playstation/RT.svg": 13490,
      "./playstation/Right.svg": 13496,
      "./playstation/RightStick.svg": 13499,
      "./playstation/Up.svg": 13502,
      "./playstation/View.svg": 13505,
      "./playstation/X.svg": 13507,
      "./playstation/Y.svg": 13510,
      "./steamdeck/A.svg": 13516,
      "./steamdeck/B.svg": 13521,
      "./steamdeck/Down.svg": 13526,
      "./steamdeck/Home.svg": 13528,
      "./steamdeck/LB.svg": 13537,
      "./steamdeck/LS.svg": 13544,
      "./steamdeck/LT.svg": 13550,
      "./steamdeck/Left.svg": 13558,
      "./steamdeck/LeftStick.svg": 13567,
      "./steamdeck/Menu.svg": 13574,
      "./steamdeck/RB.svg": 13580,
      "./steamdeck/RS.svg": 13583,
      "./steamdeck/RT.svg": 13586,
      "./steamdeck/Right.svg": 13593,
      "./steamdeck/RightStick.svg": 13602,
      "./steamdeck/Up.svg": 13611,
      "./steamdeck/View.svg": 13620,
      "./steamdeck/X.svg": 13623,
      "./steamdeck/Y.svg": 13631,
      "./xbox/A.svg": 13638,
      "./xbox/B.svg": 13646,
      "./xbox/Down.svg": 13654,
      "./xbox/Home.svg": 13656,
      "./xbox/LB.svg": 13665,
      "./xbox/LS.svg": 13673,
      "./xbox/LT.svg": 13675,
      "./xbox/Left.svg": 13678,
      "./xbox/LeftStick.svg": 13685,
      "./xbox/Menu.svg": 13687,
      "./xbox/RB.svg": 13693,
      "./xbox/RS.svg": 13699,
      "./xbox/RT.svg": 13703,
      "./xbox/Right.svg": 13705,
      "./xbox/RightStick.svg": 13708,
      "./xbox/Up.svg": 13716,
      "./xbox/View.svg": 13718,
      "./xbox/X.svg": 13726,
      "./xbox/Y.svg": 13730
    };

    function wC(CC) {
      var FC = cC(CC);
      return zC(FC)
    }

    function cC(CC) {
      if (!zC.o(IC, CC)) {
        var FC = new Error("Cannot find module '" + CC + "'");
        throw FC.code = "MODULE_NOT_FOUND", FC
      }
      return IC[CC]
    }
    wC.keys = function() {
      return Object.keys(IC)
    }, wC.resolve = cC, CC.exports = wC, wC.id = 13306
  },
  13803: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      d: () => vC,
      f: () => gC,
      h: () => kC,
      k: () => GC,
      o: () => pC
    });
    var IC = zC(37),
      wC = zC(2778);

    function cC() {
      var CC, FC;
      return null !== (CC = null === (FC = wC.d.get("_spectatorHud")) || void 0 === FC ? void 0 : FC.watchingId) && void 0 !== CC ? CC : null
    }

    function gC() {
      return null !== cC()
    }

    function yC() {
      var CC;
      return null !== (null !== (CC = wC.d.get("_spectatorHud")) && void 0 !== CC ? CC : null)
    }

    function kC(CC) {
      return function() {
        gC() || CC(...arguments)
      }
    }

    function GC(CC) {
      const FC = kC(CC),
        zC = [(0, IC.o)("yourAttackHit", FC), (0, IC.o)("damagedByOtherPlayer", FC), (0, IC.o)("localGunHitmarker", CC)];
      return () => {
        for (const CC of zC) CC()
      }
    }

    function vC(CC, FC) {
      if (null === CC || void 0 === CC) return !1;
      const zC = cC();
      return null === zC ? FC(CC) : `${CC}` === `${zC}`
    }

    function pC(CC) {
      let FC = cC();
      return wC.d.subscribe("_spectatorHud", (() => {
        const zC = cC();
        zC !== FC && (FC = zC, CC(zC))
      }))
    }
  },
  13259: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => NC,
      e: () => gC,
      h: () => wC,
      l: () => cC,
      n: () => nC,
      o: () => pC,
      r: () => GC,
      t: () => yC,
      v: () => IC,
      y: () => MC
    });
    const IC = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      wC = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: IC
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      cC = {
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
      gC = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      yC = CC => {
        var FC;
        return null !== (FC = gC.find((FC => FC.includes(CC)))) && void 0 !== FC ? FC : [CC]
      },
      kC = Object.fromEntries(wC.flatMap((CC => {
        let {
          group: FC,
          actions: zC
        } = CC;
        return zC.map((CC => [CC, FC]))
      }))),
      GC = CC => kC[CC],
      vC = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      pC = CC => {
        var FC;
        return [GC(CC), ...null !== (FC = vC[CC]) && void 0 !== FC ? FC : []]
      },
      nC = new Set(["menu", "inventory", "keyboard"]),
      MC = {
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
      NC = new Set(["forward", "backward", "left", "right"])
  },
  13253: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => aC,
      B: () => UC,
      C: () => RC,
      G: () => vC,
      I: () => HC,
      K: () => xC,
      c: () => fC,
      e: () => PC,
      h: () => nC,
      l: () => MC,
      o: () => EC,
      q: () => bC,
      t: () => OC,
      w: () => SC,
      z: () => ZC
    });
    var IC = zC(13259),
      wC = zC(13263),
      cC = zC(13229),
      gC = zC(13277);
    const yC = CC => {
        var FC, zC;
        return null !== (FC = null === (zC = IC.e.find((FC => {
          let [zC] = FC;
          return zC === CC
        }))) || void 0 === zC ? void 0 : zC[1]) && void 0 !== FC ? FC : CC
      },
      kC = (CC, FC) => {
        var zC;
        const wC = yC(FC);
        return null !== (zC = CC[wC]) && void 0 !== zC ? zC : IC.l[wC]
      },
      GC = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((CC => {
        let [FC, zC] = CC;
        return [
          [FC, zC],
          [zC, FC]
        ]
      }))),
      vC = (CC, FC) => null !== CC && void 0 !== CC ? CC : "nintendo" === FC,
      pC = CC => vC((0, wC.k)().swapConfirmBack, (0, wC.o)()) && GC.get(CC) || CC,
      nC = CC => kC((0, wC.k)().bindings, pC(CC)),
      MC = CC => IC.l[yC(pC(CC))],
      NC = Object.keys(IC.l),
      iC = CC => "gameplay" === (0, IC.r)(CC) ? ["gameplay"] : (0, IC.o)(CC),
      tC = (CC, FC) => {
        const zC = iC(FC);
        return iC(CC).some((CC => zC.includes(CC)))
      },
      JC = (CC, FC, zC) => {
        const wC = kC(CC, FC),
          gC = new Set((0, IC.t)(FC)),
          GC = [...gC];
        for (let IC = GC.pop(); IC; IC = GC.pop())
          for (const FC of NC) {
            const cC = kC(CC, FC);
            gC.has(FC) || cC !== zC && cC !== wC || !tC(IC, FC) || (gC.add(FC), GC.push(FC))
          }
        const vC = {
          ...CC
        };
        for (const pC of gC) {
          const FC = kC(CC, pC) === wC ? zC : wC,
            gC = (0, IC.o)(pC).some((CC => IC.n.has(CC)));
          if ((0, cC.E)(FC) && gC) return null;
          vC[yC(pC)] = FC
        }
        for (const cC of Object.keys(vC)) vC[cC] === IC.l[cC] && delete vC[cC];
        return vC
      },
      fC = (CC, FC) => null !== JC((0, wC.k)().bindings, pC(CC), FC),
      UC = (CC, FC) => {
        if (nC(CC) === FC) return !0;
        const zC = JC((0, wC.k)().bindings, pC(CC), FC);
        return !!zC && ((0, wC.q)({
          bindings: zC
        }), !0)
      },
      SC = (CC, FC) => {
        const zC = (0, IC.t)(FC);
        return NC.filter((FC => yC(FC) === FC && !zC.includes(FC) && kC(CC, pC(FC)) !== nC(FC)))
      },
      PC = ["southpaw", "triggersSwapped"],
      WC = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      VC = CC => Object.keys(WC[CC]),
      aC = (CC, FC) => "southpaw" === CC ? FC.swapSticks : VC(CC).every((zC => kC(FC.bindings, zC) === WC[CC][zC])),
      HC = (CC, FC) => {
        const zC = (0, wC.k)();
        let cC = zC.bindings;
        for (const wC of VC(CC)) {
          const zC = FC ? WC[CC][wC] : IC.l[wC];
          if (cC = JC(cC, wC, zC), !cC) return !1
        }
        return (0, wC.q)({
          swapSticks: "southpaw" === CC ? FC : zC.swapSticks,
          bindings: cC
        }), !0
      },
      RC = () => {
        (0, wC.q)({
          swapSticks: !1,
          bindings: {}
        })
      },
      OC = () => (0, wC.k)().swapSticks ? "RightStick" : "LeftStick",
      bC = () => (0, wC.k)().swapSticks ? "LeftStick" : "RightStick",
      xC = CC => (0, wC.k)().swapSticks && (0, cC.E)(CC),
      ZC = CC => xC(CC) ? OC() : bC(),
      EC = CC => {
        if (IC.A.has(CC)) return OC();
        const FC = IC.y[CC];
        return FC && ("leaderboard" !== FC || (0, gC.e)(CC, (0, gC.c)())) ? nC(FC) : null
      }
  },
  13219: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ControllerCategory: () => Ok,
      ControllerGlyph: () => zc,
      ControllerRoot: () => Uy,
      PadLobbyShortcuts: () => Xy,
      PadSneakChip: () => Ry,
      PadTooltip: () => xy,
      attachPressToContinue: () => Yy,
      getBoundButton: () => vC.h,
      getControllerSettings: () => nC.k,
      getGlyphForNoaAction: () => vC.o,
      getInventoryCursorState: () => xk,
      getMenuShortcutButton: () => UI,
      getPadGlyphIconName: () => Vy,
      getPadGlyphIconUrl: () => ay,
      getPadRepeatTiming: () => iC.g,
      handOverPadFocus: () => Ek,
      hasActivePad: () => bk,
      isPadSteppingSlots: () => Zk
    });
    const IC = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var wC = zC(1598),
      cC = zC(1943),
      gC = zC(13224),
      yC = zC(98),
      kC = zC(29),
      GC = zC(37),
      vC = zC(13253),
      pC = zC(13285),
      nC = zC(13263),
      MC = zC(13294),
      NC = zC(13229),
      iC = zC(13737),
      tC = zC(13740),
      JC = zC(2325);
    const fC = (CC, FC, zC) => Math.max(FC, Math.min(zC, CC)),
      UC = CC => {
        const FC = fC(CC, 0, 1);
        return .3 * FC + .7 * FC * FC
      },
      SC = CC => Math.min(CC.width, CC.height) / 720,
      PC = CC => Math.max(.15, CC),
      WC = (CC, FC) => {
        const zC = (0, NC.h)(CC, PC(FC));
        return Math.hypot(zC.x, zC.y)
      },
      VC = CC => Math.max(.3, CC);
    class aC {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(CC, FC) {
        const zC = Math.hypot(CC.x, CC.y) >= VC(FC);
        return this.locked ? (this.locked = zC, !1) : zC
      }
    }
    const HC = (CC, FC, zC) => {
        if (FC < .3) return 0;
        const IC = zC / 350;
        return FC >= .85 ? Math.min(1, CC + IC) : Math.max(0, CC - IC)
      },
      RC = (CC, FC, zC, IC, wC) => {
        const cC = FC.x - CC.x,
          gC = FC.y - CC.y,
          yC = Math.hypot(cC, gC);
        if (0 === yC) return {
          x: 0,
          y: 0
        };
        const kC = Math.min(yC, wC * (1 - IC / .3));
        let GC = cC / yC * kC,
          vC = gC / yC * kC;
        if (IC > 0) {
          const CC = zC.x / IC,
            FC = zC.y / IC,
            wC = GC * CC + vC * FC;
          wC < 0 && (GC -= wC * CC, vC -= wC * FC)
        }
        return {
          x: GC,
          y: vC
        }
      },
      OC = (CC, FC) => {
        const zC = fC(FC.dtMs, 0, 100),
          IC = zC / 1e3,
          wC = SC(FC.viewport) * (FC.cursorSpeedPercent / 100),
          cC = (0, NC.h)(FC.stick, PC(FC.moveDeadzone)),
          gC = Math.hypot(cC.x, cC.y),
          yC = HC(CC.speedRamp, gC, zC);
        let kC = CC.x,
          GC = CC.y;
        if (gC > 0) {
          const CC = .45 + .55 * yC,
            zC = FC.context.overInteractive ? .45 : 1,
            vC = 1400 * UC(gC) * wC * CC * zC;
          kC += cC.x / gC * vC * IC, GC += cC.y / gC * vC * IC
        }
        const vC = Math.hypot(FC.dpad.x, FC.dpad.y);
        if (vC > 0) {
          const CC = 500 * wC;
          kC += FC.dpad.x / vC * CC * IC, GC += FC.dpad.y / vC * CC * IC
        }
        const pC = FC.context.magnetTarget;
        if (pC && gC < .3 && 0 === vC) {
          const CC = RC({
            x: kC,
            y: GC
          }, pC, cC, gC, 120 * SC(FC.viewport) * IC);
          kC += CC.x, GC += CC.y
        }
        return {
          x: fC(kC, 0, Math.max(0, FC.viewport.width - 1)),
          y: fC(GC, 0, Math.max(0, FC.viewport.height - 1)),
          speedRamp: yC
        }
      },
      bC = CC => {
        const FC = (0, NC.h)(CC, .2);
        return 0 !== FC.x || 0 !== FC.y
      },
      xC = (CC, FC) => {
        const zC = (0, NC.h)(CC, .2),
          IC = Math.hypot(zC.x, zC.y);
        if (0 === IC) return {
          x: 0,
          y: 0
        };
        const wC = IC * IC * 1600,
          cC = fC(FC, 0, 100) / 1e3;
        return {
          x: zC.x / IC * wC * cC,
          y: zC.y / IC * wC * cC
        }
      };
    var ZC = zC(6153),
      EC = zC(81),
      QC = zC(1420),
      DC = zC.n(QC),
      uC = zC(1449);
    let qC = 0,
      dC = !1;
    const hC = () => {
      if ("undefined" === typeof ResizeObserver) return getComputedStyle(document.documentElement).fontSize;
      if (!dC) {
        dC = !0;
        const CC = document.createElement("div");
        CC.setAttribute("aria-hidden", "true"), CC.style.cssText = "position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none", document.body.appendChild(CC), new ResizeObserver((() => {
          qC++
        })).observe(CC)
      }
      return String(qC)
    };
    class TC {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(CC) {
        this.element = CC, this.shownKey = "", this.gap = null
      }
      show(CC) {
        const FC = this.element;
        if (!FC) return;
        const zC = CC ? this.keepOnScreen(FC, CC) : null,
          IC = zC ? `${zC.left},${zC.top},${zC.width},${zC.height}` : "";
        if (IC === this.shownKey) return;
        const wC = "" === this.shownKey;
        this.shownKey = IC, FC.classList.toggle("Visible", null !== zC), zC && (FC.classList.toggle("Snap", wC), FC.style.width = `${zC.width}px`, FC.style.height = `${zC.height}px`, FC.style.transform = `translate(${zC.left}px, ${zC.top}px)`, wC && (FC.offsetWidth, FC.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(CC, FC) {
        var zC;
        const IC = `${window.innerWidth}x${window.innerHeight}@${hC()}`;
        (null === (zC = this.gap) || void 0 === zC ? void 0 : zC.key) !== IC && (this.gap = {
          px: parseFloat(getComputedStyle(CC).paddingLeft) || 0,
          key: IC
        });
        const wC = this.gap.px + 2,
          cC = Math.max(FC.left, wC),
          gC = Math.max(FC.top, wC),
          yC = Math.min(FC.left + FC.width, window.innerWidth - wC),
          kC = Math.min(FC.top + FC.height, window.innerHeight - wC);
        return yC <= cC || kC <= gC ? FC : {
          left: cC,
          top: gC,
          width: yC - cC,
          height: kC - gC
        }
      }
    }
    const BC = CC => {
      let {
        placer: FC,
        className: zC
      } = CC;
      const IC = (0, EC.useCallback)((CC => {
        FC.setElement(CC)
      }), [FC]);
      return (0, uC.jsx)("div", {
        ref: IC,
        className: DC()("PadReticle", zC),
        "aria-hidden": !0
      })
    };
    var XC = zC(13749);
    const mC = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const LC = new class {
      constructor() {
        this.state = mC, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(CC) {
        if (FC = this.state, zC = CC, (FC.visible || zC.visible) && (FC.visible !== zC.visible || FC.x !== zC.x || FC.y !== zC.y || FC.pressed !== zC.pressed)) {
          var FC, zC;
          this.state = CC;
          for (const FC of this.listeners) FC(CC)
        }
      }
      hide() {
        this.set(mC)
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    };
    var lC = zC(13756);
    const eC = (CC, FC) => {
        let {
          kind: zC,
          holding: IC,
          hasPress: wC,
          hasBack: cC,
          slotHasItem: gC
        } = FC;
        switch (CC) {
          case "primary":
            return "slot" === zC ? "slotPrimary" : "recipe" === zC || "button" === zC ? wC ? "pressPrimary" : "click" : "textField" === zC ? "openKeyboard" : null;
          case "secondary":
            return "slot" === zC ? "slotSecondary" : "button" !== zC && "recipe" !== zC || !wC ? null : "pressSecondary";
          case "quickMove":
            return "slot" === zC && gC ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === zC && gC && !IC ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return IC ? "cancel" : cC ? "pressBack" : "close"
        }
      },
      sC = CC => {
        const FC = [];
        if (CC.hotbarPicking) return FC.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), FC.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), FC;
        if (CC.holding) "slot" === CC.kind ? (FC.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), FC.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === CC.kind && FC.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), FC.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), FC.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), CC.openButtonCloses && FC.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var zC;
          "slot" === CC.kind && CC.slotHasItem ? (FC.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), FC.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), FC.push({
            actions: ["inventoryQuickMove"],
            labelKey: CC.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), FC.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), FC.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== CC.kind && "recipe" !== CC.kind || !CC.pressHints ? "button" === CC.kind || "recipe" === CC.kind ? FC.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === CC.kind && FC.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (CC.pressHints.primary && FC.push({
            actions: ["inventoryPrimary"],
            labelKey: CC.pressHints.primary
          }), CC.pressHints.secondary && FC.push({
            actions: ["inventorySecondary"],
            labelKey: CC.pressHints.secondary
          }));
          const IC = null === (zC = CC.pressHints) || void 0 === zC ? void 0 : zC.back;
          IC && FC.push({
            actions: ["inventoryClose"],
            labelKey: IC
          });
          const wC = [];
          CC.openButtonCloses && wC.push("inventory"), IC || wC.push("inventoryClose"), wC.length > 0 && FC.push({
            actions: wC,
            labelKey: "inventoryClose"
          })
        }
        return FC.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), CC.hasCategories ? FC.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : CC.hasList && FC.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), FC
      };
    var jC = zC(13765),
      KC = zC(3391);
    class YC {
      constructor(CC) {
        this.probes = CC, this.byContainer = new Map, this.byParent = new Map
      }
      find(CC, FC) {
        const zC = (0, ZC.h)(CC, "y", FC);
        if (!zC) return null;
        let IC = this.byContainer.get(zC);
        return IC || (this.probes.push({
          element: zC,
          rect: CF(zC.getBoundingClientRect())
        }), IC = {
          container: zC,
          box: (0, ZC.m)(zC),
          group: oC(zC)
        }, this.byContainer.set(zC, IC)), IC
      }
      findForParent(CC, FC) {
        let zC = this.byParent.get(CC);
        return void 0 === zC && (zC = this.find(CC, FC), this.byParent.set(CC, zC)), zC
      }
    }
    const rC = new WeakMap;
    let AC = 0;
    const oC = CC => {
        let FC = rC.get(CC);
        return FC || (FC = "el:" + AC++, rC.set(CC, FC)), FC
      },
      CF = CC => ({
        left: CC.left,
        top: CC.top,
        width: CC.width,
        height: CC.height
      }),
      FF = CC => CC.width > 0 && CC.height > 0,
      zF = (CC, FC) => FF(CC) && CC.left + CC.width > 0 && CC.top + CC.height > 0 && CC.left < FC.width && CC.top < FC.height,
      IF = (CC, FC, zC) => {
        const IC = CC.top + CC.height / 2;
        return zF(CC, FC) && (!zC || IC >= zC.top && IC <= zC.bottom)
      },
      wF = (CC, FC) => {
        const zC = CC.scrollers.get(FC);
        if (!zC || zC.holdsOthers || FC.scrollLeft !== zC.left) return !1;
        const IC = FC.scrollTop - zC.top;
        if (0 === IC) return !0;
        zC.top = FC.scrollTop;
        for (const wC of zC.probes) wC.rect.top -= IC;
        for (const wC of zC.targets) wC.rect.top -= IC, wC.visible = IF(wC.rect, zC.viewport, zC.box);
        return !0
      },
      cF = (CC, FC) => {
        const zC = CC.getBoundingClientRect(),
          IC = (0, ZC.m)(FC),
          wC = FC.scrollTop;
        return zC.top < IC.top ? FC.scrollTop -= IC.top - zC.top : zC.bottom > IC.bottom && (FC.scrollTop += zC.bottom - IC.bottom), FC.scrollTop !== wC
      },
      gF = CC => ({
        x: CC.left + CC.width / 2,
        y: CC.top + CC.height / 2
      }),
      yF = (CC, FC, zC) => CC < 0 ? zC >= 0 ? 0 : FC - 1 : ((CC + zC) % FC + FC) % FC,
      kF = CC => "Left" === CC || "Right" === CC,
      GF = (CC, FC, zC) => {
        const IC = gF(CC),
          wC = gF(FC),
          cC = kF(zC) ? Math.min(CC.width, FC.width) / 4 : Math.min(CC.height, FC.height) / 4;
        switch (zC) {
          case "Right":
            return wC.x - IC.x >= cC ? Math.max(0, FC.left - (CC.left + CC.width)) : null;
          case "Left":
            return IC.x - wC.x >= cC ? Math.max(0, CC.left - (FC.left + FC.width)) : null;
          case "Down":
            return wC.y - IC.y >= cC ? Math.max(0, FC.top - (CC.top + CC.height)) : null;
          case "Up":
            return IC.y - wC.y >= cC ? Math.max(0, CC.top - (FC.top + FC.height)) : null
        }
      },
      vF = (CC, FC, zC) => {
        const IC = kF(zC),
          wC = IC ? CC.top : CC.left,
          cC = IC ? CC.height : CC.width,
          gC = IC ? FC.top : FC.left,
          yC = IC ? FC.height : FC.width,
          kC = Math.max(0, Math.max(gC - (wC + cC), wC - (gC + yC)));
        return cC > 1.5 * yC ? {
          gap: kC,
          offset: Math.max(0, gC - wC) + .1 * Math.max(0, wC - gC)
        } : {
          gap: kC,
          offset: Math.abs(gC + yC / 2 - (wC + cC / 2))
        }
      },
      pF = (CC, FC, zC) => {
        const IC = GF(CC, FC, zC);
        if (null === IC) return null;
        const wC = vF(CC, FC, zC);
        return IC + 3 * wC.gap + .5 * wC.offset
      },
      nF = (CC, FC) => FC.visible || null !== FC.scrollGroup && FC.scrollGroup === CC.scrollGroup,
      MF = (CC, FC, zC, IC) => {
        let wC = null,
          cC = 1 / 0;
        for (const gC of FC) {
          if (gC.key === CC.key || !nF(CC, gC) || !IC(gC)) continue;
          const FC = pF(CC.rect, gC.rect, zC);
          null !== FC && FC < cC && (wC = gC, cC = FC)
        }
        return wC
      },
      NF = (CC, FC, zC) => {
        const IC = MF(CC, FC, zC, (() => !0));
        if (!IC || kF(zC) || null === CC.scrollGroup || IC.scrollGroup === CC.scrollGroup) return IC;
        const wC = MF(CC, FC, zC, (FC => 0 === vF(CC.rect, FC.rect, zC).gap));
        return null !== wC && void 0 !== wC ? wC : IC
      },
      iF = (CC, FC, zC) => {
        let IC = null,
          wC = 1 / 0;
        for (const cC of FC) {
          if (!cC.visible || zC && !zC(cC)) continue;
          const FC = gF(cC.rect),
            gC = Math.hypot(FC.x - CC.x, FC.y - CC.y);
          gC < wC && (IC = cC, wC = gC)
        }
        return IC
      },
      tF = CC => {
        const {
          rect: FC,
          clip: zC
        } = CC;
        if (!zC) return FC;
        const IC = Math.max(FC.left, zC.left),
          wC = Math.max(FC.top, zC.top);
        return {
          left: IC,
          top: wC,
          width: Math.min(FC.left + FC.width, zC.left + zC.width) - IC,
          height: Math.min(FC.top + FC.height, zC.top + zC.height) - wC
        }
      },
      JF = (CC, FC) => FC.x >= CC.left && FC.x < CC.left + CC.width && FC.y >= CC.top && FC.y < CC.top + CC.height,
      fF = (CC, FC) => {
        let zC = null,
          IC = 1 / 0;
        for (const wC of FC) {
          const FC = tF(wC);
          (wC.visible || wC.clip) && JF(FC, CC) && (FC.width * FC.height < IC && (zC = wC, IC = FC.width * FC.height))
        }
        return zC
      },
      UF = (CC, FC, zC) => {
        var IC;
        const wC = {
          key: "",
          rect: {
            left: CC.x,
            top: CC.y,
            width: 0,
            height: 0
          },
          panel: "",
          scrollGroup: null,
          visible: !0,
          clip: null
        };
        return null !== (IC = NF(wC, FC, zC)) && void 0 !== IC ? IC : iF(CC, FC)
      },
      SF = (CC, FC, zC, IC) => "hybrid" !== CC ? "cursor" === CC : !IC && (FC || zC),
      PF = CC => {
        let FC = null;
        for (const zC of CC) {
          if (!zC.visible) continue;
          if (!FC) {
            FC = zC;
            continue
          }
          const CC = Math.min(FC.rect.height, zC.rect.height) / 2,
            IC = zC.rect.top - FC.rect.top;
          (IC < -CC || Math.abs(IC) <= CC && zC.rect.left < FC.rect.left) && (FC = zC)
        }
        return FC
      },
      WF = function(CC, FC) {
        const zC = CC.find((CC => CC.visible && FC(CC)));
        if (zC) return zC;
        for (var IC = arguments.length, wC = new Array(IC > 2 ? IC - 2 : 0), cC = 2; cC < IC; cC++) wC[cC - 2] = arguments[cC];
        for (const gC of wC) {
          const FC = PF(CC.filter(gC));
          if (FC) return FC
        }
        return PF(CC)
      },
      VF = (CC, FC) => {
        const zC = [];
        for (const wC of CC) wC.visible && !zC.includes(wC.panel) && zC.push(wC.panel);
        const IC = CC => {
          const IC = FC.indexOf(CC);
          return -1 === IC ? FC.length + zC.indexOf(CC) : IC
        };
        return zC.sort(((CC, FC) => IC(CC) - IC(FC)))
      },
      aF = (CC, FC, zC, IC) => {
        if (null === CC.scrollGroup) return null;
        const wC = gF(CC.rect),
          cC = wC.x,
          gC = wC.y + ("Down" === zC ? IC : -IC);
        let yC = null,
          kC = 1 / 0;
        for (const GC of FC) {
          if (GC.scrollGroup !== CC.scrollGroup || GC.key === CC.key) continue;
          const FC = gF(GC.rect);
          if ("Down" === zC ? FC.y <= wC.y : FC.y >= wC.y) continue;
          const IC = Math.hypot(FC.x - cC, FC.y - gC);
          IC < kC && (yC = GC, kC = IC)
        }
        return yC
      },
      HF = (CC, FC, zC, IC, wC) => {
        const cC = wC % FC,
          gC = Math.floor(wC / FC);
        return {
          left: CC.left + cC * zC,
          top: CC.top + gC * IC,
          width: CC.width,
          height: CC.height
        }
      },
      RF = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      OF = ".LazyLoadedItemWrapper",
      bF = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      xF = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      ZF = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      EF = CC => CC.hasAttribute("data-inven-idx") ? "slot" : CC.hasAttribute("data-recipe-key") ? "recipe" : CC.hasAttribute("data-craft-ingredient") || (0, KC.v)(CC) ? "info" : (0, XC.K)(CC) ? "textField" : "button",
      QF = (CC, FC) => "slot" === FC ? Number(CC.getAttribute("data-inven-idx")) : null,
      DF = CC => CC.matches(OF) ? CC.querySelector(bF) : CC,
      uF = CC => {
        var FC, zC;
        return {
          element: CC,
          recipe: null !== (FC = CC && (null === (zC = DF(CC)) || void 0 === zC ? void 0 : zC.getAttribute("data-recipe-key"))) && void 0 !== FC ? FC : null
        }
      },
      qF = CC => {
        const FC = DF(CC);
        if (!FC) return {
          kind: "pending",
          idx: null
        };
        const zC = EF(FC);
        return {
          kind: zC,
          idx: QF(FC, zC)
        }
      },
      dF = CC => {
        const FC = [];
        for (const [zC, IC] of xF) {
          CC.matches(IC) && FC.push([zC, CC]);
          for (const wC of CC.querySelectorAll(IC)) FC.push([zC, wC])
        }
        return FC
      },
      hF = (CC, FC) => {
        for (const [zC, IC] of CC)
          if (IC.contains(FC)) return zC;
        return "other"
      },
      TF = (CC, FC, zC, IC, wC, cC, gC, yC) => {
        var kC;
        const GC = CC.children,
          vC = CF(GC[0].getBoundingClientRect()),
          pC = [{
            element: GC[0],
            rect: vC
          }];
        if (cC.push(pC[0]), 0 === vC.width || 0 === vC.height) return;
        let nC = 1;
        for (; nC < GC.length && Math.abs(GC[nC].getBoundingClientRect().top - vC.top) < 1;) nC++;
        const MC = CC => {
            const FC = {
              element: GC[CC],
              rect: CF(GC[CC].getBoundingClientRect())
            };
            return cC.push(FC), pC.push(FC), FC.rect
          },
          NC = nC > 1 ? MC(1).left - vC.left : vC.width,
          iC = GC.length > nC ? MC(nC).top - vC.top : vC.height,
          tC = gC.find(CC, FC);
        let JC = null;
        if (tC) {
          var fC;
          const {
            container: CC,
            box: FC
          } = tC;
          JC = null !== (fC = yC.get(CC)) && void 0 !== fC ? fC : null, JC || (JC = {
            top: CC.scrollTop,
            left: CC.scrollLeft,
            box: FC,
            viewport: IC,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, yC.set(CC, JC)), JC.probes.push(...pC)
        }
        const UC = wC.length;
        for (let VC = 0; VC < GC.length; VC++) {
          var SC, PC, WC;
          const CC = GC[VC],
            FC = HF(vC, nC, NC, iC, VC),
            cC = CC.firstElementChild ? CC.querySelector(bF) : null,
            gC = cC ? EF(cC) : "pending";
          wC.push({
            key: oC(CC),
            rect: FC,
            panel: zC,
            scrollGroup: null !== (SC = null === tC || void 0 === tC ? void 0 : tC.group) && void 0 !== SC ? SC : null,
            visible: IF(FC, IC, null === tC || void 0 === tC ? void 0 : tC.box),
            clip: null !== (PC = null === tC || void 0 === tC ? void 0 : tC.box) && void 0 !== PC ? PC : null,
            element: CC,
            kind: gC,
            idx: cC ? QF(cC, gC) : null,
            scrollContainer: null !== (WC = null === tC || void 0 === tC ? void 0 : tC.container) && void 0 !== WC ? WC : null
          })
        }
        null === (kC = JC) || void 0 === kC || kC.targets.push(...wC.slice(UC))
      },
      BF = () => {
        const CC = [],
          FC = [];
        let zC = !1;
        const IC = {
            width: window.innerWidth,
            height: window.innerHeight
          },
          wC = new Map,
          cC = new YC(FC);
        for (const pC of document.querySelectorAll(RF)) {
          const vC = dF(pC);
          zC ||= null !== pC.querySelector(".CreativeCategoryTab");
          for (const zC of pC.querySelectorAll(`${OF}:first-child`)) {
            const gC = zC.parentElement;
            TF(gC, pC, hF(vC, gC), IC, CC, FC, cC, wC)
          }
          for (const zC of pC.querySelectorAll(bF)) {
            var gC, yC, kC, GC;
            if (zC.closest(OF) || zC.closest("[data-pad-ignore]")) continue;
            const nC = null === (gC = zC.parentElement) || void 0 === gC ? void 0 : gC.closest(bF);
            if (nC && pC.contains(nC)) continue;
            const MC = EF(zC),
              NC = QF(zC, MC);
            if (-1 === NC) continue;
            const iC = CF(zC.getBoundingClientRect());
            FC.push({
              element: zC,
              rect: iC
            });
            const tC = cC.findForParent(zC.parentElement, pC),
              JC = tC && !wC.has(tC.container) ? tC : null;
            (JC ? FF(iC) : zF(iC, IC)) && CC.push({
              key: oC(zC),
              rect: iC,
              panel: hF(vC, zC),
              scrollGroup: null !== (yC = null === JC || void 0 === JC ? void 0 : JC.group) && void 0 !== yC ? yC : null,
              visible: IF(iC, IC, null === JC || void 0 === JC ? void 0 : JC.box),
              clip: null !== (kC = null === JC || void 0 === JC ? void 0 : JC.box) && void 0 !== kC ? kC : null,
              element: zC,
              kind: MC,
              idx: NC,
              scrollContainer: null !== (GC = null === JC || void 0 === JC ? void 0 : JC.container) && void 0 !== GC ? GC : null
            })
          }
        }
        for (const [pC, nC] of wC) nC.holdsOthers = FC.some((CC => CC.element !== pC && pC.contains(CC.element) && !CC.element.closest(OF)));
        const vC = new Map;
        for (const pC of CC) vC.set(pC.element, pC);
        return {
          targets: CC,
          byElement: vC,
          hasCategories: zC,
          probes: FC,
          scrollers: wC
        }
      },
      XF = CC => CC instanceof Element && null !== CC.closest(OF),
      mF = CC => null !== CC.scrollContainer && XF(CC.element);
    class LF {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(CC, FC, zC, IC) {
        this.latched = {
          source: CC,
          focusKey: FC,
          sinceMs: zC,
          hold: {
            id: ++this.presses,
            holdMs: IC
          }
        }
      }
      update(CC, FC, zC) {
        const IC = this.latched;
        return IC ? CC && FC === IC.focusKey ? zC - IC.sinceMs < IC.hold.holdMs ? null : (this.latched = null, IC.source) : (this.latched = null, null) : null
      }
      getHold() {
        var CC, FC;
        return null !== (CC = null === (FC = this.latched) || void 0 === FC ? void 0 : FC.hold) && void 0 !== CC ? CC : null
      }
      reset() {
        this.latched = null
      }
    }
    const lF = (CC, FC, zC) => "held" === CC.kind ? FC : !FC && zC(CC.idx);
    var eF = zC(13767);
    const sF = {
        kind: "none"
      },
      jF = CC => ({
        x: CC.clientX,
        y: CC.clientY
      }),
      KF = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16),
      YF = (CC, FC) => {
        if (!FC) return {
          clientX: CC.left + CC.width - 10,
          clientY: CC.top + CC.height / 2 - 10
        };
        const zC = KF();
        return {
          clientX: CC.left + CC.width / 2 - zC,
          clientY: CC.top + CC.height / 2 - zC
        }
      },
      rF = (CC, FC) => {
        const zC = FC ? KF() : 0;
        return {
          clientX: CC.x - zC,
          clientY: CC.y - zC
        }
      };
    class AF {
      constructor() {
        this.hovered = sF, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(CC, FC, zC, IC, wC) {
        const cC = null !== FC ? {
            kind: "slot",
            idx: FC
          } : zC ? {
            kind: "element",
            element: zC
          } : sF,
          gC = `${wC}|${Math.round(IC.clientX)},${Math.round(IC.clientY)}`,
          yC = (kC = this.hovered, GC = cC, "slot" === kC.kind && "slot" === GC.kind ? kC.idx === GC.idx : "element" === kC.kind && "element" === GC.kind ? kC.element === GC.element : kC.kind === GC.kind);
        var kC, GC;
        if (yC && gC === this.signature) return;
        const vC = !yC || wC !== this.holding || "" === this.signature;
        this.signature = gC, this.holding = wC, this.lastPoint = IC;
        const pC = this.hovered;
        if (this.hovered = cC, "slot" === cC.kind) return this.leaveElement(pC, null, IC), void(vC ? CC.hover(cC.idx, IC) : CC.moveTo(IC));
        if (yC) return void("element" === cC.kind ? (0, XC.n)(cC.element, cC.element, jF(IC)) : CC.hover(null, IC));
        CC.hover(null, IC);
        const nC = "element" === cC.kind ? cC.element : null;
        "element" === pC.kind ? (0, XC.n)(pC.element, nC, jF(IC)) : nC && (0, XC.n)(null, nC, jF(IC))
      }
      invalidate() {
        this.signature = ""
      }
      clear(CC) {
        const FC = this.hovered;
        this.hovered = sF, this.signature = "", "none" !== FC.kind && (this.leaveElement(FC, null, this.lastPoint), CC && "slot" === FC.kind && CC.hover(null, this.lastPoint))
      }
      leaveElement(CC, FC, zC) {
        "element" === CC.kind && (0, XC.n)(CC.element, FC, jF(zC))
      }
    }
    const oF = CC => {
      const FC = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
      if (0 === FC.length) return !1;
      const zC = FC.findIndex((CC => CC.classList.contains("Selected"))),
        IC = FC[yF(zC, FC.length, CC)];
      return (0, XC.k)(IC, (0, XC.A)(IC)), !0
    };
    class Cz {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(CC, FC) {
        bC(CC) && (this.lastTiltedMs = FC)
      }
      allowsClick(CC) {
        return CC - this.lastTiltedMs > 150
      }
    }
    class Fz {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(CC) {
        return 0 !== (0, NC.h)(CC, .2).y
      }
      step(CC, FC, zC) {
        CC !== this.container && (this.container = CC, this.remainder = 0);
        const IC = xC(FC, zC).y;
        if (0 === IC) return this.remainder = 0, !1;
        const wC = this.remainder + IC,
          cC = Math.trunc(wC);
        if (this.remainder = wC - cC, 0 === cC) return !1;
        const gC = CC.scrollTop;
        return CC.scrollTop = gC + cC, CC.scrollTop !== gC
      }
      current() {
        var CC;
        return null !== (CC = this.container) && void 0 !== CC && CC.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var zz = zC(13771);
    const Iz = "[data-pad-inventory-default]",
      wz = ".HotBarGameItemsContainer .InvenItem.Selected",
      cz = {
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
      gz = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      yz = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      kz = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Gz = [...yz, ...kz],
      vz = () => {
        return CC = (0, vC.h)("inventory"), !Gz.map(vC.h).includes(CC) && !(0, NC.E)(CC);
        var CC
      },
      pz = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      nz = (CC, FC) => {
        var zC, IC, wC, cC, gC, yC;
        return CC.showing === FC.showing && CC.kind === FC.kind && CC.holding === FC.holding && CC.slotHasItem === FC.slotHasItem && (null === (zC = CC.pressHints) || void 0 === zC ? void 0 : zC.primary) === (null === (IC = FC.pressHints) || void 0 === IC ? void 0 : IC.primary) && (null === (wC = CC.pressHints) || void 0 === wC ? void 0 : wC.secondary) === (null === (cC = FC.pressHints) || void 0 === cC ? void 0 : cC.secondary) && (null === (gC = CC.pressHints) || void 0 === gC ? void 0 : gC.back) === (null === (yC = FC.pressHints) || void 0 === yC ? void 0 : yC.back) && CC.hasCategories === FC.hasCategories && CC.hasList === FC.hasList && CC.openButtonCloses === FC.openButtonCloses && CC.steppingSlots === FC.steppingSlots && CC.hotbarPicking === FC.hotbarPicking && CC.quickMoveToHotbar === FC.quickMoveToHotbar && CC.dropStackHold === FC.dropStackHold
      },
      Mz = (CC, FC) => {
        const zC = !(null === FC || void 0 === FC || !FC.isHolding());
        return WF(CC, (CC => {
          const {
            element: FC
          } = CC;
          return FC.matches(Iz) || null !== FC.querySelector(Iz) || FC.matches(wz)
        }), (CC => "slot" === CC.kind ? zC || null !== CC.idx && !(null === FC || void 0 === FC || !FC.hasItemAt(CC.idx)) : "recipe" === CC.kind || "pending" === CC.kind), (CC => "slot" === CC.kind || "button" === CC.kind))
      },
      Nz = (CC, FC) => {
        const zC = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
        return zC ? Mz(CC.filter((CC => zC.contains(CC.element))), FC) : null
      },
      iz = CC => {
        const FC = gF(CC);
        return {
          clientX: FC.x,
          clientY: FC.y
        }
      };
    class tz {
      constructor() {
        this.set = null, this.observer = new MutationObserver((CC => {
          CC.some((CC => !XF(CC.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = CC => {
          this.scrolled(CC.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = BF(), this.observer.disconnect();
          for (const CC of document.querySelectorAll(RF)) this.observer.observe(CC, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(CC) {
        !this.set || CC instanceof Element && wF(this.set, CC) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((CC => {
          return FC = CC.rect, zC = CC.element.getBoundingClientRect(), !(FC.left === zC.left && FC.top === zC.top && FC.width === zC.width && FC.height === zC.height);
          var FC, zC
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Jz = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(NC.A.map((CC => [CC, (0, iC.c)(NC.C)]))), this.stickRepeat = new NC.e((0, iC.c)(NC.ab)), this.pageUpTimer = (0, iC.c)(NC.V), this.pageDownTimer = (0, iC.c)(NC.V), this.stickGate = new aC, this.pointer = null, this.activePress = null, this.dropLatch = new LF, this.scroller = new Fz, this.scrollStickClick = new Cz, this.hover = new AF, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new TC, this.targets = new tz, this.hasCategories = !1, this.wasShowing = !1, this.state = eF.c, this.isActive = () => (0, jC.g)(), this.isShowing = () => "inventory" === pC.c.getActiveConsumerName() && (0, MC.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, jC.f)()), (0, jC.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var CC;
            this.reopenSlotIdx = null !== (CC = this.focused ? qF(this.focused).idx : null) && void 0 !== CC ? CC : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, jC.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = CC => {
            (0, yC.unstable_batchedUpdates)((() => {
              this.frame(CC)
            }))
          }, this.shouldBlockRealPointer = CC => CC.isTrusted && !(0, JC.s)(CC) && this.isShowing(), this.noteRealPointer = CC => {
            CC instanceof MouseEvent && CC.isTrusted && !(0, JC.s)(CC) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = CC.clientX, this.lastRealPointer.y = CC.clientY)
          }, this.wakePressActs = CC => {
            var FC;
            return CC === (0, vC.h)("inventoryClose") ? !(null !== (FC = (0, jC.f)()) && void 0 !== FC && FC.isHolding()) : !(CC !== (0, vC.h)("inventory") || !vz()) || ((0, NC.E)(CC) ? this.isNavButton(CC) : kz.some((FC => (0, vC.h)(FC) === CC)))
          }
        }
        frame(CC) {
          var FC, zC, IC, wC, cC;
          const gC = (0, jC.f)();
          if (!(0, MC.j)()) return void(this.wasShowing && (this.endInteraction(gC), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), CC.wokeDevice && this.focusWakePointer(!(null === gC || void 0 === gC || !gC.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, nC.k)().inventoryNavigation || this.pointer || this.engagePointer();
          const yC = performance.now();
          this.handleNavigation(CC, yC), this.handlePanels(CC), this.handlePaging(CC, yC), this.handleScroll(CC), this.handleButtons(CC, yC, gC), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const kC = this.ensureFocus(),
            GC = this.focusContext(gC);
          this.ring.show(kC);
          const pC = "slot" === GC.kind ? GC.idx : null,
            NC = null !== (FC = null === (zC = GC.actionElement) || void 0 === zC ? void 0 : zC.querySelector(".DoCraftItem")) && void 0 !== FC ? FC : GC.actionElement;
          this.pointer ? (this.hover.sync(gC, pC, NC, rF(this.pointer, GC.holding), GC.holding), LC.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: CC.isHeld((0, vC.h)("inventoryPrimary"))
          })) : kC && this.focused && this.hover.sync(gC, pC, NC, YF(kC, GC.holding), GC.holding), this.publishState({
            showing: !0,
            kind: GC.kind,
            holding: GC.holding,
            slotHasItem: GC.slotHasItem,
            pressHints: null !== (IC = null === (wC = GC.press) || void 0 === wC ? void 0 : wC.hints) && void 0 !== IC ? IC : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && mF(this.focusTarget),
            openButtonCloses: vz(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === GC.kind && !(null === (cC = GC.actionElement) || void 0 === cC || !cC.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(CC) {
          var FC;
          const zC = (0, MC.d)();
          if (!zC) return;
          this.targets.revalidate();
          const IC = this.getTargets().targets;
          this.setFocus(null !== (FC = fF(zC, IC)) && void 0 !== FC ? FC : CC ? iF(zC, IC, (CC => {
            let {
              rect: FC
            } = CC;
            const IC = Math.max(FC.left - zC.x, 0, zC.x - (FC.left + FC.width)),
              wC = Math.max(FC.top - zC.y, 0, zC.y - (FC.top + FC.height));
            return Math.hypot(IC, wC) <= Math.min(FC.width, FC.height) / 2
          })) : null, !1), "cursor" === (0, nC.k)().inventoryNavigation && (this.pointer = {
            x: zC.x,
            y: zC.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const CC = this.lastRealPointer;
          if (!CC || "keyboardMouse" !== kC.b.get("activeInputDevice")) return;
          const FC = document.elementFromPoint(CC.x, CC.y);
          FC && (0, XC.n)(null, FC, CC)
        }
        endInteraction(CC) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const FC of this.dpadTimers.values()) FC.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(CC), this.ring.hide(), this.releasePointer(), this.publishState(eF.c)
        }
        getTargets() {
          const CC = this.targets.get();
          return this.hasCategories = CC.hasCategories, CC
        }
        currentTarget() {
          var CC;
          return this.focused && null !== (CC = this.getTargets().byElement.get(this.focused)) && void 0 !== CC ? CC : null
        }
        readFocusRect() {
          const CC = this.focused;
          if (null === CC || void 0 === CC || !CC.isConnected || !CC.closest(RF)) return null;
          const FC = CC.getBoundingClientRect();
          return FC.width > 0 && FC.height > 0 ? {
            left: FC.left,
            top: FC.top,
            width: FC.width,
            height: FC.height
          } : null
        }
        ensureFocus() {
          const CC = this.readFocusRect();
          if (CC || this.pointer) return CC;
          const {
            targets: FC,
            byElement: zC
          } = this.getTargets();
          let IC = null,
            wC = !1;
          if (this.lastRect) IC = iF(gF(this.lastRect), FC);
          else {
            var cC, gC;
            const CC = Nz(FC, (0, jC.f)()),
              yC = FC.find((CC => null !== CC.idx && CC.idx === this.reopenSlotIdx)),
              kC = document.querySelector(wz);
            wC = null !== CC || void 0 !== yC, IC = null !== (cC = null !== (gC = null !== CC && void 0 !== CC ? CC : yC) && void 0 !== gC ? gC : kC && zC.get(kC)) && void 0 !== cC ? cC : PF(FC)
          }
          return this.setFocus(IC, wC), this.lastRect
        }
        setFocus(CC) {
          let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          CC && (this.focused = CC.element, this.focusTarget = CC, this.panelMemory.set(CC.panel, CC.element), FC && CC.scrollContainer && cF(CC.element, CC.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, nC.k)().inventoryNavigation) {
              if (this.lastRect) {
                const CC = gF(this.lastRect);
                this.pointer = {
                  x: CC.x,
                  y: CC.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const CC = this.lastRect ? gF(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: CC.x,
            y: CC.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, LC.hide()
        }
        hoverAtPointer() {
          var CC;
          const FC = fF(this.pointer, this.getTargets().targets);
          this.focusTarget = FC, (null === FC || void 0 === FC ? void 0 : FC.element) !== this.focused && (this.focused = null !== (CC = null === FC || void 0 === FC ? void 0 : FC.element) && void 0 !== CC ? CC : null, FC && (this.panelMemory.set(FC.panel, FC.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(CC, FC) {
          const zC = this.focusTarget,
            IC = zC && (0, nC.k)().cursorMagnetism ? gF(tF(zC)) : null;
          this.pointer = OC(this.pointer, {
            stick: CC.leftStick,
            moveDeadzone: (0, nC.k)().moveDeadzone,
            dpad: FC,
            dtMs: CC.dtMs,
            cursorSpeedPercent: (0, nC.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: IC
            }
          })
        }
        move(CC) {
          this.targets.revalidate();
          const FC = this.currentTarget();
          FC && this.setFocus(NF(FC, this.getTargets().targets, CC))
        }
        step(CC) {
          const FC = this.pointer;
          if (FC && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(UF(FC, this.getTargets().targets, CC));
          this.move(CC)
        }
        isNavButton(CC) {
          return !yz.some((FC => (0, vC.h)(FC) === CC)) && !(CC === (0, vC.h)("inventory") && vz())
        }
        handleNavigation(CC, FC) {
          const zC = (0, nC.k)().inventoryNavigation,
            IC = {
              x: 0,
              y: 0
            };
          let wC = null;
          for (const kC of NC.A) {
            const cC = this.isNavButton(kC) && CC.isHeld(kC);
            cC && (IC.x += cz[kC].x, IC.y += cz[kC].y), this.dpadTimers.get(kC).update(cC, FC) && "cursor" !== zC && (wC ??= kC)
          }
          const cC = this.stickGate.update(CC.leftStick, (0, nC.k)().moveDeadzone);
          if (wC && (this.step(wC), this.stickGate.lock()), "slot" !== zC) {
            return SF(zC, null !== this.pointer, cC, null !== wC) && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(CC, "cursor" === zC ? IC : {
              x: 0,
              y: 0
            }))
          }
          const gC = (0, NC.h)(CC.leftStick, (0, nC.k)().moveDeadzone),
            yC = this.stickRepeat.update(cC ? (0, NC.cb)(gC) : null, FC);
          yC && this.move(yC)
        }
        applyCategoryPlace() {
          const CC = this.placeAfterCategory;
          if (!CC) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const FC = iF(gF(CC.rect), this.getTargets().targets, (FC => FC.scrollGroup === CC.scrollGroup));
          this.setFocus(FC, !1)
        }
        applyFocusRequest() {
          const CC = (0, jC.p)();
          CC && (this.targets.invalidate(), this.setFocus((0, jC.d)(this.getTargets().targets, CC)))
        }
        handlePanels(CC) {
          var FC, zC, IC;
          const wC = CC.wasPressed((0, vC.h)("inventoryPanelPrevious")),
            cC = CC.wasPressed((0, vC.h)("inventoryPanelNext"));
          if (!wC && !cC) return;
          const {
            targets: gC
          } = this.getTargets(), yC = (kC = VF(gC, ZF), GC = null !== (FC = null === (zC = this.focusTarget) || void 0 === zC ? void 0 : zC.panel) && void 0 !== FC ? FC : null, pC = cC ? 1 : -1, 0 === kC.length ? null : kC[yF(null === GC ? -1 : kC.indexOf(GC), kC.length, pC)]);
          var kC, GC, pC;
          if (null === yC) return;
          const nC = this.panelMemory.get(yC),
            MC = gC.filter((CC => CC.panel === yC)),
            NC = null !== (IC = MC.find((CC => CC.element === nC && CC.visible))) && void 0 !== IC ? IC : Mz(MC, (0, jC.f)());
          this.setFocus(NC)
        }
        handlePaging(CC, FC) {
          const zC = (0, vC.h)("menuPageUp"),
            IC = (0, vC.h)("menuPageDown"),
            wC = this.pageUpTimer.update(CC.isHeld(zC), FC),
            cC = this.pageDownTimer.update(CC.isHeld(IC), FC);
          if (!wC && !cC) return;
          const gC = cC ? 1 : -1;
          if (!CC.wasPressed(cC ? IC : zC) && this.hasCategories) return;
          if (oF(gC)) {
            var yC, kC;
            this.targets.invalidate();
            const CC = null !== (yC = null === (kC = this.focusTarget) || void 0 === kC ? void 0 : kC.scrollGroup) && void 0 !== yC ? yC : null,
              FC = this.readFocusRect();
            return void(this.placeAfterCategory = null !== CC && FC && !this.pointer ? {
              rect: FC,
              scrollGroup: CC
            } : null)
          }
          const {
            targets: GC
          } = this.getTargets(), pC = this.currentTarget(), nC = pC && mF(pC) ? pC : GC.find((CC => mF(CC) && CC.visible));
          if (!nC) return;
          const MC = aF(nC, GC, gC > 0 ? "Down" : "Up", nC.scrollContainer.clientHeight);
          this.setFocus(null !== MC && void 0 !== MC ? MC : nC)
        }
        handleScroll(CC) {
          var FC, zC, IC, wC, cC, gC;
          if (!this.scroller.isScrolling(CC.rightStick)) return void this.scroller.reset();
          const {
            targets: yC
          } = this.getTargets(), kC = this.pointer, GC = !kC && this.focusTarget && mF(this.focusTarget) ? this.focusTarget.scrollContainer : null, vC = kC && (null === (FC = yC.find((CC => CC.clip && JF(CC.clip, kC)))) || void 0 === FC ? void 0 : FC.scrollContainer), pC = null !== (zC = null !== (IC = null !== (wC = this.scroller.current()) && void 0 !== wC ? wC : vC) && void 0 !== IC ? IC : GC) && void 0 !== zC ? zC : null === (cC = yC.find(mF)) || void 0 === cC ? void 0 : cC.scrollContainer;
          if (!pC || !this.scroller.step(pC, CC.rightStick, CC.dtMs)) return;
          this.targets.scrolled(pC);
          const nC = kC || (null === (gC = this.focusTarget) || void 0 === gC ? void 0 : gC.scrollContainer) !== pC ? null : this.readFocusRect();
          if (!nC) return;
          const MC = (0, ZC.m)(pC),
            NC = gF(nC);
          if (NC.y < MC.top || NC.y > MC.bottom) {
            const CC = this.focusTarget.scrollGroup,
              FC = iF(NC, this.getTargets().targets, (FC => FC.scrollGroup === CC));
            this.setFocus(FC, !1)
          }
        }
        focusContext(CC) {
          const {
            kind: FC,
            idx: zC
          } = this.focused ? qF(this.focused) : {
            kind: null,
            idx: null
          }, IC = this.focused ? DF(this.focused) : null, wC = IC ? (0, zz.d)(IC) : null;
          return {
            kind: FC,
            idx: zC,
            actionElement: IC,
            press: wC,
            hasPress: null !== wC,
            hasBack: !(null === wC || void 0 === wC || !wC.back),
            holding: CC.isHolding(),
            slotHasItem: null !== zC && CC.hasItemAt(zC)
          }
        }
        handleButtons(CC, FC, zC) {
          var IC, wC;
          if (!this.activePress || CC.isHeld(this.activePress.button) && (IC = this.activePress.target, wC = this.focused, null !== IC.recipe ? uF(wC).recipe === IC.recipe : wC === IC.element) || this.releasePress(), this.scrollStickClick.update(CC.rightStick, FC), !this.handleHotbarPick(CC, zC)) {
            for (const [IC, wC] of gz) {
              const cC = (0, vC.h)(wC);
              if (!CC.wasPressed(cC) || "openButton" === IC && !vz()) continue;
              if ("RS" === cC && !this.scrollStickClick.allowsClick(FC)) continue;
              const gC = this.focusContext(zC),
                yC = eC(IC, gC);
              yC && this.runIntent(yC, gC, cC, zC)
            }
            this.handleDrop(CC, FC, zC)
          }
        }
        handleHotbarPick(CC, FC) {
          const zC = this.hotbarPick;
          if (!zC) return !1;
          const IC = CC.wasPressed((0, vC.h)("inventoryPrimary")) || CC.wasPressed((0, vC.h)("inventoryHotbarSwap"));
          if (!IC && !CC.wasPressed((0, vC.h)("inventoryClose")) && !FC.isHolding()) return !(CC.wasPressed((0, vC.h)("inventory")) && vz());
          const wC = this.focusTarget;
          IC && "hotbar" === (null === wC || void 0 === wC ? void 0 : wC.panel) && null !== wC.idx && wC.idx !== zC.idx && (FC.swapWithHotbar(wC.idx, zC.idx), this.afterAction()), this.hotbarPick = null;
          const cC = zC.element.isConnected ? this.getTargets().byElement.get(zC.element) : void 0;
          return cC && this.setFocus(cC), !0
        }
        startHotbarPick(CC) {
          var FC;
          const {
            targets: zC,
            byElement: IC
          } = this.getTargets(), wC = document.querySelector(wz), cC = null !== (FC = wC && IC.get(wC)) && void 0 !== FC ? FC : zC.find((CC => "hotbar" === CC.panel));
          cC && this.focused && (this.hotbarPick = {
            idx: CC,
            element: this.focused
          }, this.setFocus(cC))
        }
        focusKey() {
          return this.focused ? oC(this.focused) : null
        }
        handleDrop(CC, FC, zC) {
          const IC = (0, vC.h)("inventoryDrop");
          if (CC.wasPressed(IC)) {
            const CC = (wC = this.focusContext(zC)).holding ? {
              kind: "held"
            } : "slot" === wC.kind && wC.slotHasItem && null !== wC.idx ? {
              kind: "slot",
              idx: wC.idx
            } : null;
            return void(CC && (this.dropFrom(CC, !1, zC), this.dropLatch.press(CC, this.focusKey(), FC, tC.e[(0, nC.k)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var wC;
          const cC = this.dropLatch.update(CC.isHeld(IC), this.focusKey(), FC);
          cC && lF(cC, zC.isHolding(), zC.hasItemAt) && (this.dropFrom(cC, !0, zC), this.afterAction())
        }
        dropFrom(CC, FC, zC) {
          "held" === CC.kind ? zC.dropHeld(FC, this.slotPoint()) : zC.dropSlot(CC.idx, FC)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? iz(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(CC, FC, zC, IC) {
          const wC = FC.idx,
            cC = FC.actionElement;
          switch (cC && pz.has(CC) && (0, JC.w)(cC), CC) {
            case "slotPrimary":
              IC.primary(wC, this.slotPoint());
              break;
            case "slotSecondary":
              IC.secondary(wC, this.slotPoint());
              break;
            case "slotQuickMove":
              IC.quickMove(wC, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(wC);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(FC.press, "pressPrimary" === CC ? "primary" : "secondary", zC);
              break;
            case "click":
              (0, XC.k)(cC, (0, XC.A)(cC));
              break;
            case "openKeyboard":
              (0, XC.K)(cC) && (0, XC.H)(cC);
              break;
            case "pressBack":
              FC.press.back();
              break;
            case "cancel":
              IC.cancel();
              break;
            case "close":
              return this.releasePress(), void IC.close()
          }
          this.afterAction()
        }
        startPress(CC, FC, zC) {
          this.releasePress(), CC.press(FC) && (this.activePress = {
            handlers: CC,
            button: zC,
            target: uF(this.focused)
          })
        }
        releasePress() {
          var CC, FC, zC;
          null === (CC = this.activePress) || void 0 === CC || null === (FC = (zC = CC.handlers).release) || void 0 === FC || FC.call(zC), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(CC) {
          nz(CC, this.state) || (this.state = CC, GC.k.sp(eF.f, CC))
        }
      },
      fz = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"],
      Uz = () => {
        const CC = pC.c.register({
            name: "inventory",
            isActive: Jz.isActive,
            onFrame: Jz.onFrame,
            onDeactivate: Jz.onDeactivate,
            wakePressActs: Jz.wakePressActs
          }),
          FC = CC => {
            Jz.noteRealPointer(CC), Jz.shouldBlockRealPointer(CC) && CC.stopPropagation()
          };
        for (const gC of fz) window.addEventListener(gC, FC, !0);
        const zC = (0, jC.h)((() => {
            "inventory" !== pC.c.getActiveConsumerName() && Jz.forgetSurface()
          })),
          IC = CC => {
            const FC = CC.target;
            (0, MC.j)() && (0, lC.i)(FC) && FC.closest(RF) && (0, jC.g)() && (0, jC.l)(FC)
          };
        document.addEventListener("focusout", IC, !0);
        const {
          invalidate: wC,
          onScroll: cC
        } = Jz.targets;
        return document.addEventListener("scroll", cC, !0), window.addEventListener("resize", wC), () => {
          CC(), zC();
          for (const CC of fz) window.removeEventListener(CC, FC, !0);
          document.removeEventListener("scroll", cC, !0), document.removeEventListener("focusout", IC, !0), window.removeEventListener("resize", wC), Jz.targets.disconnect()
        }
      };
    var Sz = zC(13780),
      Pz = zC(2342),
      Wz = zC(481),
      Vz = zC(2229),
      az = zC(1426),
      Hz = zC(1435),
      Rz = zC(2778),
      Oz = zC(5171),
      bz = zC(5129),
      xz = zC(13259);
    const Zz = "[data-pad-secondary]",
      Ez = CC => CC instanceof HTMLElement && (0, KC.p)(CC) && !(0, KC.v)(CC),
      Qz = CC => {
        const FC = CC.querySelector(Zz);
        if (FC && Ez(FC)) return FC;
        for (const wC of null !== (zC = null === (IC = CC.parentElement) || void 0 === IC ? void 0 : IC.children) && void 0 !== zC ? zC : []) {
          var zC, IC;
          if (wC !== CC && wC.matches(Zz) && Ez(wC)) return wC
        }
        return null
      },
      Dz = (CC, FC, zC, IC) => Math.max(0, Math.max(CC, zC) - Math.min(FC, IC)),
      uz = (CC, FC, zC, IC) => Math.max(0, Math.min(FC, IC) - Math.max(CC, zC)),
      qz = (CC, FC, zC) => {
        const IC = (CC.left + CC.right) / 2,
          wC = (CC.top + CC.bottom) / 2,
          cC = (FC.left + FC.right) / 2,
          gC = (FC.top + FC.bottom) / 2;
        if ("Left" === zC || "Right" === zC) {
          const yC = "Right" === zC ? 1 : -1;
          return {
            forwardGap: "Right" === zC ? FC.left - CC.right : CC.left - FC.right,
            centreForward: (cC - IC) * yC,
            sidewaysGap: Dz(CC.top, CC.bottom, FC.top, FC.bottom),
            sidewaysOverlap: uz(CC.top, CC.bottom, FC.top, FC.bottom),
            centreSideways: Math.abs(gC - wC),
            startSideways: Math.abs(FC.top - CC.top),
            fromSidewaysSize: CC.bottom - CC.top,
            toSidewaysSize: FC.bottom - FC.top,
            toLength: FC.right - FC.left
          }
        }
        const yC = "Down" === zC ? 1 : -1;
        return {
          forwardGap: "Down" === zC ? FC.top - CC.bottom : CC.top - FC.bottom,
          centreForward: (gC - wC) * yC,
          sidewaysGap: Dz(CC.left, CC.right, FC.left, FC.right),
          sidewaysOverlap: uz(CC.left, CC.right, FC.left, FC.right),
          centreSideways: Math.abs(cC - IC),
          startSideways: Math.abs(FC.left - CC.left),
          fromSidewaysSize: CC.right - CC.left,
          toSidewaysSize: FC.right - FC.left,
          toLength: FC.bottom - FC.top
        }
      },
      dz = CC => CC.centreForward > .5 && CC.forwardGap >= -CC.toLength / 2,
      hz = CC => {
        const FC = CC.sidewaysOverlap > 0 ? 0 : 2 * CC.fromSidewaysSize,
          zC = CC.fromSidewaysSize > 1.5 * CC.toSidewaysSize ? CC.startSideways : CC.centreSideways;
        return Math.max(0, CC.forwardGap) + 3 * CC.sidewaysGap + FC + .1 * zC
      },
      Tz = (CC, FC, zC) => {
        const IC = qz(CC, FC, zC);
        if (!dz(IC)) return null;
        const wC = Math.max(0, IC.forwardGap);
        return IC.sidewaysOverlap <= 0 && IC.sidewaysGap > 2 * (wC + 1) ? null : hz(IC)
      },
      Bz = (CC, FC, zC) => {
        const IC = "Left" === zC || "Right" === zC,
          wC = IC ? uz(CC.top, CC.bottom, FC.top, FC.bottom) : uz(CC.left, CC.right, FC.left, FC.right),
          cC = IC ? Math.min(CC.bottom - CC.top, FC.bottom - FC.top) : Math.min(CC.right - CC.left, FC.right - FC.left);
        return wC > 0 && wC >= cC / 2
      },
      Xz = (CC, FC) => uz(CC.top, CC.bottom, FC.top, FC.bottom) > 0 || FC.bottom - FC.top > FC.right - FC.left,
      mz = (CC, FC, zC, IC, wC, cC) => {
        const gC = wC ? lz(CC, FC, zC, wC) : new Set,
          yC = sz(CC, FC, zC, gC);
        return yC < 0 && gC.size > 0 && cC ? Lz(CC, FC, zC, cC) : IC && yC >= 0 ? ez(CC, FC, zC, IC, yC, gC) : yC
      },
      Lz = (CC, FC, zC, IC) => {
        const wC = new Set,
          cC = sz(CC, FC, "Up", wC) >= 0,
          gC = sz(CC, FC, "Down", wC) >= 0,
          yC = new Set;
        return FC.forEach(((FC, zC) => {
          const wC = FC.top + FC.bottom < CC.top + CC.bottom;
          IC[zC] && !(wC ? cC : gC) || yC.add(zC)
        })), sz(CC, FC, zC, yC)
      },
      lz = (CC, FC, zC, IC) => {
        const wC = new Set;
        return "Left" !== zC && "Right" !== zC || FC.forEach(((FC, zC) => {
          IC[zC] && uz(CC.top, CC.bottom, FC.top, FC.bottom) <= 0 && wC.add(zC)
        })), wC
      },
      ez = (CC, FC, zC, IC, wC, cC) => {
        const gC = qz(CC, FC[wC], zC).forwardGap;
        let yC = wC,
          kC = IC[wC],
          GC = 1 / 0;
        return FC.forEach(((FC, vC) => {
          const pC = IC[vC];
          if (cC.has(vC) || pC < kC || pC === kC && yC === wC) return;
          const nC = qz(CC, FC, zC);
          if (!dz(nC) || nC.forwardGap < 0 || nC.forwardGap >= gC) return;
          const MC = hz(nC);
          (pC > kC || MC < GC) && (yC = vC, kC = pC, GC = MC)
        })), yC
      },
      sz = (CC, FC, zC, IC) => {
        let wC = -1,
          cC = 1 / 0;
        if (FC.forEach(((FC, gC) => {
            const yC = Tz(CC, FC, zC);
            null !== yC && yC < cC && !IC.has(gC) && (cC = yC, wC = gC)
          })), wC < 0) return -1;
        const gC = FC[wC],
          yC = qz(CC, gC, zC).forwardGap;
        let kC = yC,
          GC = wC;
        return FC.forEach(((FC, cC) => {
          if (cC === wC || IC.has(cC) || !Bz(FC, gC, zC)) return;
          const vC = qz(CC, FC, zC);
          dz(vC) && vC.forwardGap + vC.toLength <= yC + 1 && vC.forwardGap < kC && (kC = vC.forwardGap, GC = cC)
        })), GC
      },
      jz = (CC, FC) => {
        let zC = -1,
          IC = 1 / 0;
        return FC.forEach(((FC, wC) => {
          const cC = Math.max(FC.left - CC.x, 0, CC.x - FC.right),
            gC = Math.max(FC.top - CC.y, 0, CC.y - FC.bottom),
            yC = Math.hypot(cC, gC);
          yC < IC && (IC = yC, zC = wC)
        })), zC
      },
      Kz = (CC, FC) => {
        const zC = Math.min(CC.bottom - CC.top, FC.bottom - FC.top) / 2;
        return Math.abs(CC.top - FC.top) > zC ? CC.top - FC.top : CC.left - FC.left
      },
      Yz = CC => {
        let FC = -1;
        for (let zC = 0; zC < CC.length; zC++)(FC < 0 || Kz(CC[zC], CC[FC]) < 0) && (FC = zC);
        return FC
      };
    var rz = zC(2354),
      Az = zC(13784),
      oz = zC(13786);
    const CI = CC => {
        if ("death" !== CC || "inGame" !== kC.b.get("gameState") || "off" === (0, nC.k)().quickChat || null === (0, rz.e)()) return !1;
        const FC = (0, vC.h)("chat");
        return FC !== (0, vC.h)("menuConfirm") && FC !== (0, vC.h)("menuBack")
      },
      FI = new Az.d,
      zI = (CC, FC) => {
        const zC = (0, vC.h)("chat");
        if (!CI(FC) || !CC.isHeld(zC)) return FI.release(), !1;
        return "hold" === FI.update(CC.wasPressed(zC), CC.isHeld(zC), performance.now(), tC.e[(0, nC.k)().tapHoldTime].wheelMs) && (pC.c.consumeButton(zC), GC.k.sp(oz.n), !0)
      };
    var II = zC(7462),
      wI = zC(13789),
      cI = zC(13794);
    const gI = CC => {
        let FC = null;
        for (const zC of CC.querySelectorAll("[data-pad-tabs]"))(0, KC.p)(zC) && (!FC || Number(zC.dataset.padTabs) < Number(FC.dataset.padTabs)) && (FC = zC);
        return FC
      },
      yI = (CC, FC) => {
        if (0 === CC.length) return null;
        const zC = CC.findIndex((CC => "true" === CC.dataset.padSelected));
        return zC < 0 ? FC > 0 ? CC[0] : CC[CC.length - 1] : CC[(zC + FC + CC.length) % CC.length]
      },
      kI = (CC, FC) => {
        const zC = FC => CC.getEnabledCandidates(FC).filter((CC => !CC.closest("[data-pad-tabs]")));
        for (const IC of (0, KC.e)(FC)) {
          const CC = zC(IC);
          if (CC.length > 0) return CC
        }
        return zC(FC)
      },
      GI = (CC, FC, zC, IC) => {
        CC.focusWhenFound((() => {
          const wC = CC.pickInitial(FC);
          if (wC && !zC.has(wC) && (null === IC || void 0 === IC || !IC.contains(wC))) return wC;
          const cC = kI(CC, FC).filter((CC => !zC.has(CC))),
            gC = Yz(cC.map((CC => CC.getBoundingClientRect())));
          return gC >= 0 ? cC[gC] : null
        }), 3e3)
      },
      vI = (CC, FC, zC, IC) => {
        var wC;
        const cC = [...zC.querySelectorAll("[data-pad-tab]")].filter((CC => (0, KC.p)(CC) && !(0, KC.v)(CC))),
          gC = yI(cC, IC);
        if (!gC) return;
        const yC = null !== (wC = null === CC || void 0 === CC ? void 0 : CC.getFocused()) && void 0 !== wC ? wC : null,
          kC = !(null === yC || void 0 === yC || !yC.isConnected) && zC.contains(yC),
          GC = CC && !kC ? new Set(CC.getEnabledCandidates(FC)) : null;
        (0, XC.c)(gC), CC && (GC ? GI(CC, FC, GC, zC) : CC.setFocus(gC, {
          byUser: !0
        }))
      },
      pI = CC => {
        var FC;
        const zC = (0, ZC.m)(null !== (FC = (0, ZC.h)(CC, "x")) && void 0 !== FC ? FC : CC),
          IC = (0, KC.d)(CC).filter((CC => !(0, KC.v)(CC))),
          wC = IC.filter((CC => (0, ZC.s)(CC.getBoundingClientRect(), zC)));
        return (wC.length > 0 ? wC : IC).sort(((CC, FC) => Kz(CC.getBoundingClientRect(), FC.getBoundingClientRect())))
      },
      nI = (CC, FC, zC) => {
        const IC = [...FC.querySelectorAll("[data-pad-row]")].filter(KC.p),
          wC = CC.getFocused(),
          cC = wC ? IC.findIndex((CC => CC.contains(wC))) : -1;
        let gC = 0,
          yC = zC > 0 ? 0 : IC.length - 1;
        if (cC >= 0 && wC) gC = Math.max(0, pI(IC[cC]).indexOf(wC)), yC = cC + zC;
        else if (wC) {
          const CC = wC.getBoundingClientRect(),
            FC = IC.map((FC => {
              const IC = FC.getBoundingClientRect();
              return zC > 0 ? IC.top >= CC.top : IC.bottom <= CC.bottom
            }));
          yC = zC > 0 ? FC.indexOf(!0) : FC.lastIndexOf(!0)
        }
        for (let kC = yC; kC >= 0 && kC < IC.length; kC += zC) {
          const FC = pI(IC[kC]);
          if (FC.length > 0) return void CC.setFocus(FC[Math.min(gC, FC.length - 1)], {
            byUser: !0
          })
        }
      },
      MI = (CC, FC, zC) => {
        var IC, wC;
        const cC = null !== (IC = null === CC || void 0 === CC ? void 0 : CC.getFocused()) && void 0 !== IC ? IC : null,
          gC = null !== cC && void 0 !== cC && cC.closest("[data-pad-row]") ? "x" : "y",
          yC = null !== (wC = cC ? (0, ZC.h)(cC, gC, FC) : null) && void 0 !== wC ? wC : (0, ZC.f)(FC, gC);
        if (!yC) return;
        const kC = cC ? (0, XC.A)(cC) : null;
        if ((0, ZC.w)(yC, gC, zC * ("y" === gC ? yC.clientHeight : yC.clientWidth) * .85), !CC || !kC) return;
        const GC = (0, ZC.m)(yC),
          vC = CC.getEnabledCandidates(FC).filter((CC => yC.contains(CC) && (0, ZC.s)(CC.getBoundingClientRect(), GC))),
          pC = jz(kC, vC.map((CC => CC.getBoundingClientRect())));
        pC >= 0 && CC.setFocus(vC[pC], {
          scroll: !1,
          byUser: !0
        })
      };
    let NI = null;
    const iI = (CC, FC) => {
        var zC, IC;
        const wC = FC.querySelector("[data-pad-friends-column]"),
          cC = CC.getFocused();
        if (!wC || !cC || !wC.contains(cC)) return !1;
        const gC = CC.getEnabledCandidates(FC).filter((CC => !wC.contains(CC))),
          yC = jz((0, XC.A)(cC), gC.map((CC => CC.getBoundingClientRect()))),
          kC = null === (zC = NI) || void 0 === zC ? void 0 : zC.deref();
        return CC.setFocus(null !== kC && void 0 !== kC && kC.isConnected ? kC : null !== (IC = gC[yC]) && void 0 !== IC ? IC : null, {
          byUser: !0
        }), !0
      },
      tI = (CC, FC) => {
        var zC, IC;
        const wC = FC.querySelector("[data-pad-friends-column]");
        if (!wC || !(0, KC.p)(wC)) return void(0, Vz.M)((0, cI.d)("padMenuShortcut"), Wz.v.SOCIAL);
        if (iI(CC, FC)) return;
        const cC = null !== (zC = null === (IC = wC.querySelector("[data-pad-friends-start]")) || void 0 === IC ? void 0 : IC.getBoundingClientRect().top) && void 0 !== zC ? zC : -1 / 0,
          gC = CC.getEnabledCandidates(wC),
          yC = gC.filter((CC => CC.getBoundingClientRect().top >= cC)),
          kC = yC.length > 0 ? yC : gC,
          GC = Yz(kC.map((CC => CC.getBoundingClientRect())));
        CC.setFocus(GC >= 0 ? kC[GC] : null, {
          byUser: !0
        })
      },
      JI = (CC, FC) => {
        const zC = FC.closest("[data-pad-friends-column]");
        zC && CC && !zC.contains(CC) && (NI = new WeakRef(CC))
      },
      fI = CC => {
        const FC = [...CC.querySelectorAll("[data-pad-notifications]")].find(KC.p);
        FC && (0, XC.c)(FC)
      },
      UI = CC => {
        const FC = (0, vC.h)(CC);
        return (0, NC.E)(FC) || xz.v.some((CC => (0, vC.h)(CC) === FC)) ? null : FC
      },
      SI = (CC, FC) => {
        const zC = UI(FC);
        return null !== zC && CC.wasPressed(zC)
      },
      PI = () => ((0, Sz.b)(), (0, cI.d)("padMenuShortcut")),
      WI = () => (0, Oz.g)(kC.b.get("gameState"), {
        lobbyLeaderboardInfo: Rz.d.get("lobbyLeaderboardInfo"),
        lobbyManage: Rz.d.get("lobbyManage")
      }),
      VI = CC => null !== CC.closest(".Dropdown-root") || null !== CC.querySelector(".Dropdown-root.is-open"),
      aI = CC => null !== (0, wI.e)() && "popup" !== CC.layer.kind && !gI(CC.root) && !VI(CC.root),
      HI = (0, iC.c)(NC.V),
      RI = (0, iC.c)(NC.V),
      OI = (CC, FC, zC) => {
        if (zI(FC, zC.layer.kind)) return !0;
        const IC = zC.root;
        for (const [gC, yC] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (FC.wasPressed((0, vC.h)(gC))) {
            const FC = VI(IC) ? null : gI(IC);
            if (FC) vI(CC, IC, FC, yC);
            else if (aI(zC)) {
              var wC;
              const FC = CC ? new Set(CC.getEnabledCandidates(IC)) : null;
              null !== (wC = (0, wI.e)()) && void 0 !== wC && wC(yC) && CC && FC && GI(CC, IC, FC, null)
            } else CC && nI(CC, IC, yC);
            return !0
          } for (const [gC, yC, kC] of [
            ["menuPageUp", -1, HI],
            ["menuPageDown", 1, RI]
          ]) {
          const zC = (0, vC.h)(gC);
          if (FC.wasPressed(zC) && kC.reset(), kC.update(FC.isHeld(zC), performance.now())) return MI(CC, IC, yC), !0
        }
        const cC = "popup" === zC.layer.kind;
        if (SI(FC, "pause")) return cC || (0, Vz.t)() && "menu" !== zC.layer.kind || (0, II.g)(PI()), !0;
        if (SI(FC, "leaderboard")) {
          if ("home" === zC.layer.kind) fI(IC);
          else if (!cC) {
            const FC = WI(),
              zC = FC ? (0, bz.t)() : null,
              wC = CC && FC && null === zC && (0, Hz.p)(az.f.stack()) ? new Set(CC.getEnabledCandidates(IC)) : null;
            (0, Vz.O)(PI(), FC, zC), CC && wC && GI(CC, IC, wC, null)
          }
          return !0
        }
        return !1
      },
      bI = (CC, FC, zC) => {
        if (OI(CC, FC, zC)) return !0;
        const IC = "home" === zC.layer.kind;
        if (FC.wasPressed((0, vC.h)("menuSecondary"))) {
          const FC = CC.getFocused(),
            wC = FC ? Qz(FC) : null;
          if (wC) return (0, XC.c)(wC), !0;
          if (IC) {
            const FC = zC.root.querySelector("[data-pad-search] input");
            return FC && (0, KC.s)(FC, zC.root) ? (CC.setFocus(FC, {
              byUser: !0
            }), (0, XC.c)(FC)) : kC.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!IC || !SI(FC, "inventory")) && (tI(CC, zC.root), !0)
      },
      xI = CC => {
        var FC, zC, IC;
        const wC = (0, XC.C)(CC);
        if (null !== wC) return wC;
        const cC = (null !== (FC = null !== (zC = null !== (IC = CC.getAttribute("aria-label")) && void 0 !== IC ? IC : CC.getAttribute("title")) && void 0 !== zC ? zC : CC.textContent) && void 0 !== FC ? FC : "").replace(/\s+/g, " ").trim();
        return cC ? `${CC.tagName}:${cC.slice(0,100)}` : null
      },
      ZI = (CC, FC) => {
        let zC = 0;
        for (const IC of CC.querySelectorAll("[data-pad-key], [href]"))
          if ((IC.getAttribute("data-pad-key") === FC || IC.getAttribute("href") === FC) && (zC++, zC > 1)) return !0;
        return !1
      };
    class EI {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(CC) {
        const FC = this.history.indexOf(CC);
        if (FC >= 0) {
          for (const CC of this.history.splice(FC + 1)) this.remembered.delete(CC);
          return !0
        }
        return this.remembered.delete(CC), this.history.push(CC), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(CC) {
        this.remembered.delete(CC);
        const FC = this.history.indexOf(CC);
        FC >= 0 && this.history.splice(FC, 1)
      }
      remember(CC, FC, zC, IC) {
        const wC = xI(FC),
          cC = (0, XC.C)(FC),
          gC = null !== cC && ZI(zC, cC) ? Math.max(0, this.twins(IC(), cC).indexOf(FC)) : 0;
        this.remembered.set(CC, {
          element: new WeakRef(FC),
          identity: wC,
          ordinal: gC
        })
      }
      has(CC) {
        return this.remembered.has(CC)
      }
      recall(CC, FC) {
        var zC, IC;
        const wC = this.remembered.get(CC);
        if (!wC) return null;
        const cC = wC.element.deref();
        if (cC && FC.includes(cC)) return cC;
        if (null === wC.identity) return null;
        const gC = this.twins(FC, wC.identity);
        return null !== (zC = null !== (IC = gC[wC.ordinal]) && void 0 !== IC ? IC : gC[0]) && void 0 !== zC ? zC : null
      }
      twins(CC, FC) {
        return CC.filter((CC => xI(CC) === FC))
      }
    }
    var QI = zC(13797);
    const DI = () => {
        var CC, FC;
        return null !== (CC = null === (FC = (0, QI.d)()) || void 0 === FC ? void 0 : FC.root) && void 0 !== CC ? CC : null
      },
      uI = CC => CC ? {
        ...CC,
        root: DI()
      } : null;
    let qI = null,
      dI = null,
      hI = (0, nC.k)().menuNavigation,
      TI = null;
    const BI = new aC;
    let XI = null;
    GC.k.subscribe(nC.g, (() => {
      const CC = (0, nC.k)().menuNavigation;
      CC !== hI && (hI = CC, qI = null, dI = null)
    }));
    const mI = () => {
        var CC;
        return null !== (CC = qI) && void 0 !== CC ? CC : (0, nC.k)().menuNavigation
      },
      LI = CC => {
        if (KI()) {
          if (TI = uI(CC), "hybrid" === mI()) return BI.lock(), void(dI = dI ? null : DI());
          qI = "focus" === mI() ? "cursor" : "focus"
        }
      },
      lI = CC => {
        const FC = DI();
        return FC !== XI && (XI = FC, BI.lock()), BI.update(CC, (0, nC.k)().moveDeadzone)
      },
      eI = () => {
        const CC = TI;
        return TI = null, CC
      };
    let sI = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const jI = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const zC = sI.root === CC,
          IC = zC ? sI.firstSeenMs : FC,
          wC = sI.has || FC - IC > 1e3;
        return (!zC || !wC || FC - sI.atMs > 250) && (sI = {
          root: CC,
          firstSeenMs: IC,
          atMs: FC,
          has: (0, KC.h)(CC)
        }), sI.has
      },
      KI = () => {
        const CC = DI();
        return null !== CC && jI(CC)
      },
      YI = CC => {
        let {
          mode: FC,
          hasLayer: zC,
          hasCandidates: IC,
          hybridCursorEngaged: wC
        } = CC;
        return zC ? "cursor" !== FC && IC() ? "hybrid" === FC && wC ? "cursor" : "focus" : "cursor" : null
      },
      rI = () => {
        const CC = (0, QI.d)();
        return dI && (null === CC || void 0 === CC ? void 0 : CC.root) !== dI && (dI = null), YI({
          mode: mI(),
          hasLayer: null !== CC,
          hasCandidates: () => null !== CC && jI(CC.root),
          hybridCursorEngaged: null !== dI
        })
      },
      AI = () => "hybrid" === mI() && KI(),
      oI = "pad-focused";
    var Cw = zC(7845),
      Fw = zC(11418);
    const zw = "[data-pad-destructive]",
      Iw = `${zw}, [data-pad-back]`,
      ww = CC => ({
        rect: CC.getBoundingClientRect(),
        destructive: CC.matches(zw),
        closes: null !== CC.closest("[data-pad-close-button]"),
        unavailable: CC.matches("[data-pad-unavailable]")
      }),
      gw = CC => {
        let {
          destructive: FC,
          closes: zC,
          unavailable: IC
        } = CC;
        return FC ? zC ? 2 : 3 : IC ? 1 : 0
      },
      yw = CC => {
        let FC = -1;
        for (let zC = 0; zC < CC.length; zC++) {
          if (FC < 0) {
            FC = zC;
            continue
          }
          const IC = CC[zC],
            wC = CC[FC];
          gw(IC) === gw(wC) ? Kz(IC.rect, wC.rect) < 0 && (FC = zC) : gw(IC) < gw(wC) && (FC = zC)
        }
        return FC
      },
      kw = "[data-pad-tabs]",
      Gw = "[data-pad-tab]",
      vw = (CC, FC) => {
        const zC = CC.querySelector(`${Gw}[data-pad-selected='true']`);
        return zC && FC.includes(zC) ? zC : null
      },
      pw = (CC, FC) => {
        for (let zC = CC.parentElement; zC && FC.contains(zC); zC = zC.parentElement)
          for (const FC of zC.querySelectorAll("[data-pad-tab-panel]"))
            if (!FC.contains(CC)) return FC;
        return null
      },
      nw = CC => {
        const FC = [...CC.querySelectorAll(Gw)].filter((FC => FC.closest(kw) === CC));
        if (FC.length >= 2) {
          const CC = FC[0].getBoundingClientRect(),
            zC = FC[1].getBoundingClientRect();
          return Math.abs(zC.top - CC.top) > Math.abs(zC.left - CC.left) ? "Right" : "Down"
        }
        const zC = CC.getBoundingClientRect();
        return zC.height > zC.width ? "Right" : "Down"
      };
    class Mw {
      constructor() {
        this.contentReturn = null
      }
      redirect(CC, FC, zC, IC) {
        var wC, cC;
        const gC = CC.closest(kw),
          yC = FC.closest(kw);
        var kC;
        if (yC && yC !== gC) return gC || (this.contentReturn = new WeakRef(CC)), null !== (kC = vw(yC, zC)) && void 0 !== kC ? kC : FC;
        const GC = gC && !yC ? pw(gC, IC) : null;
        if (null === GC || void 0 === GC || !GC.contains(FC)) return FC;
        const vC = null === (wC = this.contentReturn) || void 0 === wC ? void 0 : wC.deref();
        return vC && GC.contains(vC) && zC.includes(vC) ? vC : null !== (cC = this.pickRegionStart(GC, (0, ZC.h)(FC, "y", IC), zC)) && void 0 !== cC ? cC : FC
      }
      findTabContent(CC, FC, zC) {
        const IC = CC.closest(kw);
        if (!IC || !CC.matches(Gw) || IC.contains(FC)) return null;
        const wC = pw(IC, zC);
        return null !== wC && void 0 !== wC && wC.contains(FC) ? wC : null
      }
      pickContentStart(CC, FC, zC) {
        return this.contentReturn = null, this.pickRegionStart(CC, (0, ZC.h)(CC, "y", zC), FC)
      }
      backToStrip(CC, FC, zC) {
        if (CC.closest(kw)) return null;
        const IC = gI(zC);
        for (const cC of zC.querySelectorAll(kw)) {
          var wC;
          if (Number(cC.dataset.padTabs) <= 1 || cC === IC) continue;
          const gC = vw(cC, FC);
          if (gC && null !== (wC = pw(cC, zC)) && void 0 !== wC && wC.contains(CC)) return this.contentReturn = new WeakRef(CC), gC
        }
        return null
      }
      pickRegionStart(CC, FC, zC) {
        const IC = (0, ZC.m)(FC),
          wC = CC => {
            const FC = zC.filter((FC => CC.contains(FC) && !FC.closest(kw) && (0, ZC.s)(FC.getBoundingClientRect(), IC))),
              wC = yw(FC.map(ww));
            return wC >= 0 ? FC[wC] : null
          };
        for (const cC of (0, KC.e)(CC)) {
          const CC = wC(cC);
          if (CC) return CC
        }
        for (const cC of CC.querySelectorAll(kw)) {
          const CC = vw(cC, zC);
          if (CC) return CC
        }
        return wC(CC)
      }
    }
    const Nw = "[data-pad-default-focus], .Dropdown-option.is-selected",
      iw = ".Dropdown-root.is-open > .Dropdown-menu",
      tw = "[data-pad-no-step-in]",
      Jw = "[data-pad-tabs]",
      fw = "[data-pad-press-area]",
      Uw = CC => {
        let FC = CC;
        for (let zC = 0; FC && zC <= 4; zC++, FC = FC.parentElement) {
          const zC = FC.querySelector(".CircleInfo");
          if (zC) return FC === CC || FC.querySelectorAll(KC.c).length <= 1 ? zC : null;
          if (FC !== CC && FC.querySelectorAll(KC.c).length > 1) return null
        }
        return null
      },
      Sw = (CC, FC, zC) => {
        (0, XC.n)(CC, FC, zC);
        const IC = null !== CC && void 0 !== CC && CC.isConnected ? Uw(CC) : null,
          wC = Uw(FC);
        IC !== wC && (0, XC.n)(IC, wC, wC ? (0, XC.A)(wC) : zC, {
          leaveBelow: CC,
          enterBelow: FC
        })
      },
      Pw = CC => CC.getBoundingClientRect(),
      Ww = (CC, FC, zC) => {
        const IC = new Set(zC);
        for (let wC = CC; wC; wC = wC === FC ? null : wC.parentElement)
          if (IC.has(wC)) return wC;
        return null
      },
      Vw = (CC, FC) => {
        const zC = [];
        for (let wC = CC; wC; wC = wC.parentElement) zC.push(wC);
        const IC = new Map;
        return zC.forEach(((CC, FC) => {
          IC.set(CC, zC.length - 1 - FC)
        })), FC.map((CC => {
          for (let FC = CC; FC; FC = FC.parentElement) {
            const CC = IC.get(FC);
            if (void 0 !== CC) return CC
          }
          return -1
        }))
      },
      aw = (CC, FC, zC) => {
        const IC = Pw(CC),
          wC = CC.closest(Jw),
          cC = wC ? Pw(wC) : null;
        return FC.map(((FC, gC) => {
          const yC = zC[gC];
          if (yC.bottom > IC.top && yC.top < IC.bottom) return !0;
          const kC = FC.closest(Jw);
          if (wC && cC) return kC !== wC && (null !== kC || yC.bottom <= cC.top || yC.top >= cC.bottom);
          if (kC) return !Xz(IC, Pw(kC));
          let GC = CC;
          for (let zC = CC.parentElement; zC && !zC.contains(FC); zC = zC.parentElement) GC = zC;
          const vC = Pw(GC);
          return yC.right > vC.left && yC.left < vC.right
        }))
      },
      Hw = CC => {
        const FC = new Map;
        return zC => {
          const IC = zC.closest(Jw);
          if (!IC) return !1;
          let wC = FC.get(IC);
          if (void 0 === wC) {
            const zC = Pw(IC);
            wC = Xz(CC, zC) && (zC.right <= CC.left || zC.left >= CC.right), FC.set(IC, wC)
          }
          return wC
        }
      },
      Rw = CC => CC.map((CC => !CC.closest(Iw))),
      Ow = (CC, FC) => !CC.root || CC.root === FC || FC.matches(iw) && CC.root.contains(FC);
    const bw = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new EI, this.tabStripNav = new Mw, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, iC.c)(NC.t), this.dpadRepeats = new Map(NC.A.map((CC => [CC, (0, iC.c)(NC.C)]))), this.stickRepeat = new NC.e((0, iC.c)(NC.ab)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const CC = pC.c.register({
            name: "focus",
            isActive: () => (0, MC.j)() && "focus" === rI(),
            onFrame: CC => {
              this.onFrame(CC)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: CC => (0, pC.d)(CC) || CC === (0, vC.h)("menuConfirm") && (0, XC.E)((0, MC.d)())
          }),
          FC = (0, QI.e)((CC => {
            const FC = (0, QI.j)(CC);
            null === CC.memoryKey && this.memory.forget(FC), FC === this.layerKey && (this.layerKey = null)
          }));
        let zC = -1 / 0;
        const IC = gC.h.onFrame((CC => {
            (0, MC.j)() || CC.timestampMs - zC < 100 || (zC = CC.timestampMs, (0, QI.d)())
          })),
          wC = CC => {
            CC.isTrusted && CC.target instanceof Element && gC.h.getActivePad() && this.noteChosenStop(CC.target)
          };
        return document.addEventListener("click", wC, !0), () => {
          CC(), FC(), IC(), document.removeEventListener("click", wC, !0), this.deactivate()
        }
      }
      noteChosenStop(CC) {
        var FC, zC;
        const IC = (0, QI.d)();
        if (!IC || !IC.root.contains(CC)) return;
        const wC = null !== (FC = null === (zC = CC.closest(".Dropdown-root")) || void 0 === zC ? void 0 : zC.querySelector(".Dropdown-control")) && void 0 !== FC ? FC : CC,
          cC = Ww(wC, IC.root, this.getEnabledCandidates(IC.root));
        if (!cC) return;
        const gC = (0, QI.j)(IC.layer);
        gC === this.layerKey && IC.root === this.layerRoot || this.beginLayer(IC, gC), this.wasActive ? this.setFocus(cC, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = cC, this.lastFocusedCentre = (0, XC.A)(cC), this.rememberFocus(cC), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      deactivate() {
        var CC;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const CC of this.dpadRepeats.values()) CC.reset();
          this.stickRepeat.reset(), null !== (CC = this.focused) && void 0 !== CC && CC.isConnected && Sw(this.focused, null, (0, XC.A)(this.focused)), this.notify()
        }
      }
      setFocus(CC) {
        var FC;
        let {
          scroll: zC = !0,
          byUser: IC = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (IC && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), CC === this.focused) return;
        const wC = null !== (FC = this.focused) && void 0 !== FC && FC.isConnected ? this.focused : null;
        if (this.focused = CC, CC) {
          zC && (CC.classList.add(oI), CC.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), IC && JI(wC, CC);
          const FC = (0, XC.A)(CC);
          this.lastFocusedCentre = FC, this.movedInLayer && this.rememberFocus(CC), Sw(wC, CC, FC), "false" === CC.getAttribute("aria-pressed") && CC.closest("[data-pad-select-on-focus]") && (0, XC.c)(CC)
        } else wC && Sw(wC, null, (0, XC.A)(wC));
        this.notify()
      }
      rememberFocus(CC) {
        const FC = this.layerRoot;
        this.layerKey && FC && this.memory.remember(this.layerKey, CC, FC, (() => this.getEnabledCandidates(FC)))
      }
      noteCursorActivation(CC) {
        const FC = (0, QI.d)();
        if (!FC || !FC.root.contains(CC)) return;
        const zC = this.getEnabledCandidates(FC.root),
          IC = new Set(zC);
        let wC = CC;
        for (; wC && !IC.has(wC);) wC = wC === FC.root ? null : wC.parentElement;
        if (!(wC instanceof HTMLElement)) return;
        const cC = (0, QI.j)(FC.layer);
        this.memory.enter(cC), this.memory.remember(cC, wC, FC.root, (() => zC))
      }
      notePageEnteredByCursor(CC) {
        return this.memory.enter(CC)
      }
      recallStop(CC, FC) {
        return this.findRemembered(CC, FC)
      }
      focusWhenFound(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: CC,
          untilMs: performance.now() + FC,
          holdWhile: zC
        }
      }
      getEnabledCandidates(CC) {
        return (0, KC.d)(CC).filter((CC => !(0, KC.v)(CC)))
      }
      onFrame(CC) {
        var FC;
        const zC = (0, QI.d)();
        if (!zC) return;
        const IC = null !== (FC = this.findOpenDropdown(zC)) && void 0 !== FC ? FC : zC,
          wC = performance.now(),
          cC = (0, QI.j)(IC.layer);
        if (cC !== this.layerKey || IC.root !== this.layerRoot) {
          const FC = this.focused;
          if (null !== this.layerKey && IC.root === this.layerRoot && FC && (0, KC.s)(FC, IC.root)) this.continueLayer(cC, FC), this.wasActive || this.resume(IC.root, wC);
          else {
            const FC = !this.wasActive && !CC.wokeDevice,
              gC = "death" === this.layerKind || FC,
              yC = this.enterLayer(IC, cC);
            "popup" !== IC.layer.kind || IC !== zC || yC ? "menu" === IC.layer.kind && gC && "inGame" === kC.b.get("gameState") && !(0, Sz.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = wC + Cw.b) : (this.pressGuardExtends = FC, this.pressGuardUntilMs = wC + (FC ? Cw.b : gC ? 500 : 250))
          }
        } else this.wasActive || this.resume(IC.root, wC);
        if (this.layerKind = IC.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), CC.wokeDevice && this.focusPointedStop(IC.root), this.validateFocus(IC, wC), wC < this.pressGuardUntilMs && this.pressGuardExtends && (CC.wasPressed((0, vC.h)("menuConfirm")) || CC.wasPressed((0, vC.h)("menuBack"))) && (this.pressGuardUntilMs = wC + Cw.b), wC >= this.pressGuardUntilMs && this.handleButtons(CC, IC)) return;
        const gC = "hybrid" === mI();
        if (gC && lI(CC.leftStick)) return yC = this.getHandoff(), TI = uI(yC), dI = DI(), void pC.c.handOffHeldInput();
        var yC;
        this.handleDirections(CC, IC, wC, !gC), this.handleScroll(CC, IC)
      }
      findOpenDropdown(CC) {
        const FC = CC.root.querySelector(iw);
        if (!FC || !(0, KC.p)(FC)) return null;
        let zC = this.dropdownLayers.get(FC);
        return zC || (this.dropdownLayerCounter++, zC = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: CC.layer.kind,
          getRoot: () => FC,
          close: () => {
            (0, XC.g)(FC)
          },
          memoryKey: null
        }, this.dropdownLayers.set(FC, zC)), {
          layer: zC,
          root: FC,
          order: CC.order
        }
      }
      focusPointedStop(CC) {
        const FC = (0, MC.d)(),
          zC = FC ? document.elementFromPoint(FC.x, FC.y) : null;
        if (!zC || !CC.contains(zC)) return;
        const IC = Ww(zC, CC, this.getEnabledCandidates(CC));
        IC && this.setFocus(IC, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(CC, FC) {
        const zC = this.beginLayer(CC, FC),
          IC = eI();
        return IC && Ow(IC, CC.root) ? (this.takeOver(CC.root, IC, this.enteredLayerAtMs), zC) : (this.restoreLayerFocus(CC.root, zC), zC)
      }
      beginLayer(CC, FC) {
        return this.layerKey = FC, this.layerRoot = CC.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(FC)
      }
      restoreLayerFocus(CC, FC) {
        const zC = FC && this.layerKey ? this.findRemembered(CC, this.layerKey) : null;
        this.restoredFromMemory = null !== zC, this.setFocus(null !== zC && void 0 !== zC ? zC : this.pickInitial(CC, {
          waitForContent: !0
        }))
      }
      continueLayer(CC, FC) {
        this.layerKey = CC;
        const zC = this.memory.enter(CC);
        this.restoreOnFocusLoss = zC, this.movedInLayer && !zC && this.rememberFocus(FC)
      }
      resume(CC, FC) {
        var zC;
        const IC = eI();
        IC && Ow(IC, CC) ? this.takeOver(CC, IC, FC) : null !== (zC = this.focused) && void 0 !== zC && zC.isConnected && Sw(null, this.focused, (0, XC.A)(this.focused))
      }
      pickPreferred(CC) {
        var FC;
        return null !== (FC = this.layerKey ? this.findRemembered(CC, this.layerKey) : null) && void 0 !== FC ? FC : this.pickInitial(CC, {
          waitForContent: !0
        })
      }
      findRemembered(CC, FC) {
        return this.memory.has(FC) ? this.memory.recall(FC, this.getEnabledCandidates(CC)) : null
      }
      getHandoff() {
        var CC, FC, zC;
        const IC = null !== (CC = this.focused) && void 0 !== CC && CC.isConnected ? this.focused : null,
          wC = null !== (FC = this.layerRoot) && void 0 !== FC && FC.isConnected ? this.layerRoot : null;
        return {
          point: IC ? (0, XC.A)(IC) : null !== (zC = this.lastFocusedCentre) && void 0 !== zC ? zC : this.getLayerStartPoint(wC),
          element: IC,
          direction: null
        }
      }
      getLayerStartPoint(CC) {
        if (!CC) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const FC = this.pickInitial(CC, {
          includeDisabled: !0
        });
        return (0, XC.A)(null !== FC && void 0 !== FC ? FC : CC)
      }
      takeOver(CC, FC, zC) {
        const {
          element: IC,
          direction: wC,
          point: cC
        } = FC, gC = IC instanceof HTMLElement && (0, KC.s)(IC, CC) ? IC : null;
        if (!wC) {
          const FC = this.focused;
          return gC ? this.setFocus(gC, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(CC, cC), void(this.focused && this.focused === FC && this.focused.isConnected && Sw(null, this.focused, (0, XC.A)(this.focused)))
        }
        if (this.dpadRepeats.get(wC).update(!0, zC), gC) return this.setFocus(gC, {
          scroll: !1,
          byUser: !0
        }), void this.move(CC, wC, zC, !0);
        const yC = this.getEnabledCandidates(CC),
          kC = yC.map(Pw),
          GC = mz(new DOMRect(cC.x, cC.y, 0, 0), kC, wC),
          vC = GC >= 0 ? GC : jz(cC, kC);
        this.setFocus(vC >= 0 ? yC[vC] : this.pickInitial(CC), {
          byUser: !0
        })
      }
      focusNearest(CC, FC) {
        const zC = this.getEnabledCandidates(CC),
          IC = jz(FC, zC.map(Pw));
        this.setFocus(IC >= 0 ? zC[IC] : this.pickInitial(CC), {
          byUser: !0
        })
      }
      pickDefault(CC) {
        let {
          includeDisabled: FC = !1,
          exclude: zC = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const IC = [...CC.querySelectorAll(Nw)].filter((IC => (null === zC || void 0 === zC || !zC.has(IC)) && (FC ? (0, KC.z)(IC, CC) : (0, KC.s)(IC, CC)))),
          wC = yw(IC.map(ww));
        return wC >= 0 ? IC[wC] : null
      }
      pickNewAreaStart(CC, FC) {
        const zC = [...CC.querySelectorAll(fw)].filter(KC.p);
        for (const IC of [...(0, KC.e)(CC), ...zC]) {
          if (FC.has(IC)) continue;
          const CC = this.getEnabledCandidates(IC),
            zC = yw(CC.map(ww));
          if (zC >= 0) return CC[zC]
        }
        return null
      }
      pickInitial(CC) {
        let {
          includeDisabled: FC = !1,
          waitForContent: zC = !1,
          enteredAtMs: IC = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const wC = this.pickDefault(CC, {
          includeDisabled: FC
        });
        if (wC) return wC;
        const cC = CC => FC ? (0, KC.d)(CC) : this.getEnabledCandidates(CC);
        let gC = [];
        for (const nC of (0, KC.e)(CC))
          if (gC = cC(nC), gC.length > 0) break;
        if (0 === gC.length) {
          if (zC && performance.now() - IC < 1e4 && (0, KC.l)(CC)) return null;
          gC = cC(CC)
        }
        const yC = gC.map(Pw),
          kC = (0, ZC.m)(null),
          GC = gC.filter(((CC, FC) => (0, ZC.s)(yC[FC], kC))),
          vC = GC.length > 0 ? GC : gC,
          pC = yw(vC.map(ww));
        return pC >= 0 ? vC[pC] : null
      }
      validateFocus(CC, FC) {
        if (this.pendingFocus) {
          var zC, IC;
          const wC = this.pendingFocus.find();
          if (wC && (0, KC.s)(wC, CC.root)) return this.pendingFocus = null, void this.setFocus(wC, {
            byUser: !0
          });
          FC > this.pendingFocus.untilMs && (null === (zC = (IC = this.pendingFocus).holdWhile) || void 0 === zC || !zC.call(IC)) && (this.pendingFocus = null)
        }
        const wC = this.focused,
          cC = !!wC && (0, KC.s)(wC, CC.root);
        if (!(!cC && wC && wC === this.lastActivated && FC - this.lastActivatedAtMs < 5e3 && CC.root.contains(wC) && (0, KC.p)(wC) && (0, KC.v)(wC))) {
          if (!cC && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = FC, void this.restoreLayerFocus(CC.root, !0);
          if ((!cC || !this.movedInLayer && !this.scrolledInLayer) && !(FC - this.lastRefocusCheckMs < (cC ? 200 : 50)))
            if (this.lastRefocusCheckMs = FC, cC) {
              const zC = FC - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(CC.root) : null,
                IC = null !== zC && void 0 !== zC ? zC : this.restoredFromMemory ? null : this.pickDefault(CC.root);
              IC && IC !== wC && this.setFocus(IC)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const FC = this.pendingFocus;
                return this.focusNearest(CC.root, this.lastFocusedCentre), void(this.pendingFocus = FC)
              }
              this.setFocus(this.pickPreferred(CC.root))
            }
        }
      }
      handleButtons(CC, FC) {
        if (CC.wasPressed((0, vC.h)("menuToggleCursor"))) return LI(this.getHandoff()), !0;
        if (CC.wasPressed((0, vC.h)("menuBack"))) {
          const CC = (0, XC.g)(FC.root);
          return CC ? this.setFocus(CC, {
            byUser: !0
          }) : iI(this, FC.root) || ((0, XC.d)(FC.root) ? this.returnToOpener(FC.root) : this.backToStrip(FC.root) || (0, QI.b)()), !0
        }
        const zC = (0, vC.h)("menuConfirm");
        var IC, wC, cC;
        CC.wasPressed(zC) && (this.confirmPressedOn = null !== (IC = this.focused) && void 0 !== IC && IC.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (wC = null === (cC = this.focused) || void 0 === cC ? void 0 : cC.getAttribute("data-pad-repeat")) && void 0 !== wC ? wC : null, this.confirmRepeated = CC.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (CC.wasReleased(zC)) {
          const CC = this.confirmPressedOn;
          if (this.confirmPressedOn = null, CC && !this.confirmRepeated && CC === this.focused && CC.isConnected && !(0, KC.v)(CC)) {
            const zC = CC.matches("[data-pad-tab]") ? CC.closest(Jw) : null;
            zC ? this.enterTab(CC, zC, FC.root, performance.now()) : this.activate(CC)
          }
          return !0
        }
        return this.repeatConfirm(CC, zC), bI(this, CC, FC)
      }
      repeatConfirm(CC, FC) {
        const zC = this.confirmPressedOn;
        zC && null !== this.confirmRepeatKey && CC.isHeld(FC) && (zC === this.focused && zC.isConnected && !(0, KC.v)(zC) && zC.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? zC.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, Pz.d)((() => {
          this.activate(zC)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(CC) {
        const FC = this.focused;
        if (!(0, nC.k)().menuBackToCategories) return !1;
        const zC = null !== FC && void 0 !== FC && FC.isConnected ? this.tabStripNav.backToStrip(FC, this.getEnabledCandidates(CC), CC) : null;
        return zC && this.setFocus(zC, {
          byUser: !0
        }), null !== zC
      }
      returnToOpener(CC) {
        const FC = this.lastActivatedKey;
        FC && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var zC;
          return null !== (zC = this.getEnabledCandidates(CC).find((CC => (0, XC.C)(CC) === FC))) && void 0 !== zC ? zC : null
        })))
      }
      activate(CC) {
        var FC;
        if ((0, Fw.e)(CC) || (0, XC.D)(CC)) return;
        this.lastActivatedKey = null !== (FC = (0, XC.C)(CC)) && void 0 !== FC ? FC : this.lastActivatedKey, this.lastActivated = CC, this.lastActivatedAtMs = performance.now(), this.rememberFocus(CC);
        const zC = this.layerRoot;
        if (zC) {
          const FC = new Set(zC.querySelectorAll(Nw)),
            IC = new Set(zC.querySelectorAll(`[data-pad-initial-area], ${fw}`)),
            wC = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var wC;
            return (0, KC.s)(CC, zC) ? null : null !== (wC = this.pickDefault(zC, {
              exclude: FC
            })) && void 0 !== wC ? wC : this.pickNewAreaStart(zC, IC)
          }), 5e3, (() => CC.isConnected && (0, KC.v)(CC) && performance.now() - wC < 6e4))
        }(0, XC.c)(CC), (0, XC.e)(CC)
      }
      handleDirections(CC, FC, zC, IC) {
        const wC = CI(FC.layer.kind) ? (0, vC.h)("chat") : null;
        for (const yC of NC.A) {
          this.dpadRepeats.get(yC).update(CC.isHeld(yC), zC) && (yC !== wC || CC.wasPressed(yC)) && this.move(FC.root, yC, zC, !0)
        }
        const cC = IC ? (0, NC.h)(CC.leftStick, (0, nC.k)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          gC = this.stickRepeat.update((0, NC.cb)(cC), zC);
        if (gC && this.move(FC.root, gC, zC, !0), this.retryMove && zC >= this.retryMove.atMs) {
          const {
            direction: CC
          } = this.retryMove;
          this.retryMove = null, this.move(FC.root, CC, zC, !1)
        }
      }
      move(CC, FC, zC, IC) {
        var wC;
        let cC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (wC = this.tabOpenWait) || void 0 === wC ? void 0 : wC.wait) && FC === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const gC = this.focused;
        if (!gC || !gC.isConnected) {
          const FC = this.pickInitial(CC);
          return void(FC && this.setFocus(FC, {
            byUser: !0
          }))
        }
        const yC = "Left" === FC || "Right" === FC,
          kC = yC ? (0, Fw.e)(gC) : null;
        if (kC) return void kC.adjust("Left" === FC ? -1 : 1);
        const GC = CC => null !== CC.closest("[data-pad-friends-column]"),
          vC = GC(gC),
          pC = Pw(gC),
          nC = yC || gC.closest(Jw) ? null : Hw(pC),
          MC = null !== gC.closest(tw),
          NC = this.getEnabledCandidates(CC).filter((CC => CC !== gC && (yC || GC(CC) === vC) && !(null !== nC && void 0 !== nC && nC(CC)) && (MC || !CC.closest(tw)))),
          iC = NC.map(Pw),
          tC = (0, ZC.h)(gC, "y", CC),
          JC = (0, ZC.m)(tC);
        if (!cC && !(0, ZC.s)(pC, JC)) {
          const CC = NC.filter(((CC, FC) => (0, ZC.s)(iC[FC], JC)));
          if (CC.length > 0) {
            const FC = {
              x: JC.left + JC.width / 2,
              y: JC.top + JC.height / 2
            };
            return void this.setFocus(CC[jz(FC, CC.map(Pw))], {
              byUser: !0
            })
          }
        }
        const fC = yC ? aw(gC, NC, iC) : void 0,
          UC = yC && !gC.closest(Jw) ? Rw(NC) : void 0,
          SC = Vw(gC, NC),
          PC = yC ? "x" : "y",
          WC = (0, ZC.h)(gC, PC, CC);
        let VC = mz(pC, iC, FC, SC, fC, UC);
        if (VC >= 0 && WC && !WC.contains(NC[VC])) {
          const CC = NC.flatMap(((CC, FC) => WC.contains(CC) ? [FC] : [])),
            zC = FC => FC && CC.map((CC => FC[CC])),
            IC = mz(pC, CC.map((CC => iC[CC])), FC, CC.map((CC => SC[CC])), zC(fC), zC(UC));
          VC = IC >= 0 ? CC[IC] : VC
        }
        if (VC >= 0) return void this.moveTo(gC, NC[VC], NC, CC, FC, cC);
        if (!IC) return;
        const aC = "Right" === FC || "Down" === FC ? 1 : -1;
        if (WC && (0, ZC.e)(WC, PC, aC)) {
          const CC = "y" === PC ? WC.clientHeight : WC.clientWidth;
          (0, ZC.w)(WC, PC, aC * CC * .5), this.retryMove = {
            direction: FC,
            atMs: zC + 80
          }
        }
      }
      moveTo(CC, FC, zC, IC, wC, cC) {
        const gC = this.tabStripNav.findTabContent(CC, FC, IC);
        gC && "true" !== CC.dataset.padSelected ? this.openTab(CC, gC, IC, wC) : cC && !gC || this.setFocus(this.tabStripNav.redirect(CC, FC, zC, IC), {
          byUser: !0
        })
      }
      openTab(CC, FC, zC, IC) {
        (0, XC.c)(CC), this.focusWhenFound((() => "true" !== CC.dataset.padSelected ? null : this.tabStripNav.pickContentStart(FC, this.getEnabledCandidates(zC), zC)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: IC
        }
      }
      enterTab(CC, FC, zC, IC) {
        this.move(zC, nw(FC), IC, !1, !0), this.focused !== CC || this.pendingFocus || this.activate(CC)
      }
      handleScroll(CC, FC) {
        const zC = (0, NC.h)(CC.rightStick, .2);
        if (0 === zC.x && 0 === zC.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const IC = CC.dtMs / 1e3;
        for (const cC of ["x", "y"]) {
          var wC;
          const CC = zC[cC];
          if (0 === CC) continue;
          const gC = null !== (wC = (0, ZC.h)(this.focused, cC, FC.root)) && void 0 !== wC ? wC : (0, ZC.f)(FC.root, cC);
          if (!gC) continue;
          const yC = Math.sign(CC) * CC * CC * 1500 * IC + this.scrollRemainder[cC],
            kC = Math.trunc(yC);
          this.scrollRemainder[cC] = yC - kC, 0 !== kC && ((0, ZC.w)(gC, cC, kC), this.scrolledInLayer = !0)
        }
      }
    };
    var xw = zC(13298);
    var Zw = zC(13803),
      Ew = zC(13810);
    const Qw = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Dw = {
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
          ...Qw,
          minIntervalMs: 1e3
        },
        preview: {
          ...Qw,
          minIntervalMs: 0
        }
      },
      uw = CC => {
        const FC = null === CC || void 0 === CC ? void 0 : CC.vibrationActuator;
        return "function" === typeof(null === FC || void 0 === FC ? void 0 : FC.playEffect) ? FC : null
      };
    const qw = new class {
        constructor(CC) {
          this.deps = CC, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = CC => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", CC))
          }
        }
        play(CC, FC) {
          const zC = Dw[CC];
          if (!this.deps.isVibrationOn() || zC.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const IC = this.lastPlayedMs[CC];
          if (void 0 !== IC && FC - IC < zC.minIntervalMs) return !1;
          const wC = this.deps.getActuator();
          if (!wC) return !1;
          this.lastPlayedMs[CC] = FC;
          const {
            duration: cC,
            strongMagnitude: gC,
            weakMagnitude: yC
          } = zC;
          try {
            wC.playEffect("dual-rumble", {
              duration: cC,
              strongMagnitude: gC,
              weakMagnitude: yC
            }).catch(this.logFailure)
          } catch (kC) {
            this.logFailure(kC)
          }
          return !0
        }
      }({
        getActuator: () => uw(gC.h.getActiveGamepad()),
        isVibrationOn: () => (0, nC.k)().vibration,
        isPadInUse: MC.j
      }),
      dw = CC => {
        qw.play(CC, performance.now())
      },
      hw = () => {
        const CC = [GC.k.subscribe(Ew.f, (() => {
            dw("blockBreak")
          })), GC.k.subscribe("damagedByOtherPlayer", (0, Zw.h)((() => {
            dw("damage")
          }))), GC.k.subscribe("yourAttackHit", (0, Zw.h)((CC => {
            let {
              hitSelf: FC
            } = CC;
            FC || dw("hit")
          })))],
          FC = gC.h.onActivePadChanged((CC => {
            CC && dw("connect")
          }));
        return () => {
          for (const FC of CC) GC.k.unsubscribe(FC);
          FC()
        }
      };
    var Tw = zC(13303),
      Bw = zC(6526),
      Xw = zC(862),
      mw = zC(53),
      Lw = zC(1312);
    class lw {
      constructor(CC) {
        this.deps = CC
      }
      check() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const FC = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!FC) return "skipped";
        const zC = CC ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === zC || this.deps.readReportedVisitId() === zC ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(zC), this.deps.report(FC, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const ew = "controllerUsageReportedVisit",
      sw = () => {
        const CC = new lw({
          getVisitId: Lw.j,
          peekVisitId: Lw.t,
          readReportedVisitId: () => {
            const CC = mw.m.getItem(ew);
            return "string" === typeof CC ? CC : null
          },
          writeReportedVisitId: CC => {
            mw.m.setItem(ew, CC)
          },
          isPadActive: MC.j,
          getPadFamily: () => {
            var CC, FC;
            return null !== (CC = null === (FC = gC.h.getActivePad()) || void 0 === FC ? void 0 : FC.family) && void 0 !== CC ? CC : null
          },
          canReport: Bw.isBloxdGa4Ready,
          getInputType: Xw.d,
          report: Bw.logControllerUsedToGtag
        });
        let FC = 0,
          zC = null;
        const IC = wC => {
            if (null !== zC) return;
            "notReady" !== CC.check(wC) || null !== zC || FC >= 20 || (FC++, zC = setTimeout((() => {
              zC = null, IC(!1)
            }), 3e3))
          },
          wC = GC.k.subscribe("appManagerUpdated|activeInputDevice", (() => {
            IC(!0)
          })),
          cC = (0, Lw.s)((() => {
            FC = 0, IC(!0)
          }));
        return () => {
          GC.k.unsubscribe(wC), cC(), null !== zC && clearTimeout(zC)
        }
      };
    var jw = zC(1874),
      Kw = zC(2470),
      Yw = zC(1981),
      rw = zC(1623);
    const Aw = CC => ({
        translationKey: `controller:${CC}`
      }),
      ow = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Aw("padButtonView"),
        Menu: Aw("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Aw("padButtonDpadUp"),
        Down: Aw("padButtonDpadDown"),
        Left: Aw("padButtonDpadLeft"),
        Right: Aw("padButtonDpadRight"),
        Home: Aw("padButtonHome"),
        LeftStick: Aw("padButtonLeftStick"),
        RightStick: Aw("padButtonRightStick")
      },
      Cc = {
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
          View: Aw("padButtonCreate"),
          Menu: Aw("padButtonOptions")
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
      Fc = (CC, FC) => {
        var zC;
        const IC = null !== (zC = Cc[CC][FC]) && void 0 !== zC ? zC : ow[FC];
        return "string" === typeof IC ? IC : (0, wC.x)(rw.e.get().getCurrentLanguageCode(), IC.translationKey)
      },
      zc = CC => {
        let {
          glyph: FC,
          family: zC,
          className: IC
        } = CC;
        const wC = (0, MC.B)(),
          cC = null !== zC && void 0 !== zC ? zC : wC,
          gC = (0, Tw.f)(cC, FC);
        return (0, uC.jsx)("span", {
          className: DC()("ControllerGlyph", IC),
          role: "img",
          "aria-label": Fc(cC, FC),
          style: {
            "--pad-glyph-mask": `url(${gC})`,
            "--pad-glyph-aspect": (0, Tw.e)(cC, FC)
          }
        })
      };
    var Ic = zC(2715);
    const wc = CC => {
      let {
        action: FC
      } = CC;
      const {
        t: zC
      } = (0, wC.D)();
      switch (FC.kind) {
        case "reload":
          return (0, uC.jsx)("span", {
            children: zC("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, uC.jsx)(Ic.d, {
            text: FC.description ? [{
              icon: FC.icon
            }, ` ${FC.description}`] : [{
              icon: FC.icon
            }]
          });
        case "touchButton":
          return (0, uC.jsx)(Ic.d, {
            text: FC.label
          })
      }
    };
    var cc = zC(13813);
    const gc = CC => {
      let {
        hold: FC
      } = CC;
      return (0, uC.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${FC.holdMs}ms`
        },
        children: (0, uC.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, FC.id)
    };
    var yc = zC(13831),
      kc = zC(13835),
      Gc = zC(13837),
      vc = zC(13828);
    const pc = () => {
        const {
          gameState: CC
        } = (0, kC.q)(["gameState"]), FC = (0, MC.x)(), [IC, wC] = (0, EC.useState)(!1), [cC, gC] = (0, EC.useState)(!1);
        return (0, EC.useEffect)((() => {
          "inGame" === CC && wC(!0)
        }), [CC]), (0, EC.useEffect)((() => {
          if (!IC) return;
          let CC = null,
            FC = !1;
          return Promise.all([zC.e(103), zC.e(102), zC.e(123), zC.e(351), zC.e(352), zC.e(113), zC.e(125), zC.e(335)]).then((() => zC(44667))).then((CC => CC.startWasmPadGameplay)).then((zC => {
            FC || (CC = zC())
          })).catch((CC => {
            console.error("Pad gameplay failed to load", CC), FC || gC(!0)
          })), () => {
            var zC;
            FC = !0, null === (zC = CC) || void 0 === zC || zC()
          }
        }), [IC]), (0, EC.useEffect)((() => {
          cC && FC && (gC(!1), jw.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((CC => {
            !0 === CC && (0, Kw.reloadBloxd)()
          })))
        }), [cC, FC]), (0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)(nc, {}), (0, uC.jsx)(Mc, {}), (0, uC.jsx)(Nc, {})]
        })
      },
      nc = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, MC.x)(), {
          gameState: zC,
          isUiHidden: IC
        } = (0, kC.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: cC
        } = (0, nC.u)(), gC = (0, cc.g)(), yC = (0, cc.i)(), [GC, pC] = (0, EC.useState)(Gc.c);
        return (0, Yw.d)(vc.n, pC), !FC || cC || IC || "inGame" !== zC || !gC && !GC ? null : (0, uC.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [gC && (0, uC.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, uC.jsx)(zc, {
              glyph: (0, vC.h)("actionButton")
            }), (0, uC.jsx)(wc, {
              action: gC
            }), yC && (0, uC.jsx)("span", {
              className: "PadActionHintMore",
              children: CC("controller:gameplayActionWheelHint")
            })]
          }), GC && (0, uC.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, uC.jsx)(zc, {
              glyph: (0, vC.h)("pickBlock")
            }), (0, uC.jsx)("span", {
              children: CC("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Mc = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, MC.x)(), {
          gameState: zC,
          isUiHidden: IC
        } = (0, kC.q)(["gameState", "isUiHidden"]), [cC, gC] = (0, EC.useState)(yc.d);
        return (0, Yw.d)(vc.l, gC), FC && !IC && "inGame" === zC && cC ? (0, uC.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, uC.jsx)("span", {
            children: CC("controller:gameplayDropStack")
          }), (0, uC.jsx)(gc, {
            hold: cC
          })]
        }) : null
      },
      Nc = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, MC.x)(), {
          gameState: zC,
          isUiHidden: IC
        } = (0, kC.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: cC
        } = (0, nC.u)(), [gC, yC] = (0, EC.useState)(kc.c);
        return (0, Yw.d)(vc.i, yC), FC && !IC && "inGame" === zC && gC ? (0, uC.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!cC && (0, uC.jsx)(zc, {
            glyph: (0, vC.h)("attack")
          }), (0, uC.jsx)("span", {
            children: CC("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var ic = zC(13844),
      tc = zC(5096),
      Jc = zC(13277);
    const fc = CC => CC && !(0, ic.d)(Rz.d.get("shopInfo")),
      Uc = () => {
        const CC = "inGame" === (0, kC.q)(["gameState"]).gameState;
        return (0, tc.i)("shopInfo", (() => {
          (0, Jc.i)(fc(CC))
        })), (0, EC.useEffect)((() => {
          (0, Jc.i)(fc(CC))
        }), [CC]), null
      },
      Sc = () => {
        const {
          t: CC
        } = (0, wC.D)(), {
          hideButtonHints: FC
        } = (0, nC.u)();
        (0, MC.B)();
        const zC = (0, eF.j)();
        return (0, EC.useEffect)((() => Uz()), []), (0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)(BC, {
            placer: Jz.ring,
            className: "InventorySlotCursorRing"
          }), zC.showing && !FC && (0, uC.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: sC(zC).map((FC => {
              let {
                actions: IC,
                labelKey: wC
              } = FC;
              return (0, uC.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [IC.map((CC => (0, uC.jsx)(zc, {
                  glyph: (0, vC.h)(CC)
                }, CC))), (0, uC.jsx)("span", {
                  children: CC(`controller:${wC}`)
                }), "inventoryDrop" === wC && zC.dropStackHold && (0, uC.jsx)(gc, {
                  hold: zC.dropStackHold
                })]
              }, wC)
            }))
          })]
        })
      },
      Pc = [{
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
      Wc = CC => Array.from(CC).map((CC => ({
        type: "char",
        char: CC,
        width: 1
      }))),
      Vc = function(CC) {
        return {
          type: "command",
          command: CC,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ac = [Vc("page", 2), Vc("otherPage"), Vc("caretLeft"), Vc("space", 3), Vc("caretRight"), Vc("close", 1.5), Vc("submit", 1.5)],
      Hc = [Vc("page", 2), Vc("otherPage"), Vc("caretLeft"), Vc("space", 2), Vc("caretRight"), Vc("newline"), Vc("close", 1.5), Vc("submit", 1.5)],
      Rc = [
        [...Wc("1234567890"), Vc("backspace")], Wc("qwertyuiop/"), Wc("asdfghjkl'?"), [Vc("shift", 2), ...Wc("zxcvbnm,.")]
      ],
      Oc = [
        [...Wc("1234567890"), Vc("backspace")], Wc("!@#$%^&*()/"), Wc('-_=+[]{};:"'), Wc("~`|\\<>'\u20ac\xa3,.")
      ],
      bc = {
        letters: Rc,
        accents: [
          [...Wc("1234567890"), Vc("backspace")], Wc("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Wc("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Vc("shift", 2), ...Wc("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Oc
      },
      xc = (CC, FC) => [...bc[CC], FC ? Hc : ac],
      Zc = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Ec = (CC, FC) => "letters" === CC ? FC ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === CC ? "symbols" : "accents"
      },
      Qc = function(CC, FC) {
        const zC = xc(CC, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === FC) return zC;
        const IC = Math.min(2, Dc(zC[0]) / FC);
        return [Array.from({
          length: FC
        }, ((CC, FC) => ({
          type: "phrase",
          phraseIndex: FC,
          width: IC
        }))), ...zC]
      },
      Dc = CC => CC.reduce(((CC, FC) => CC + FC.width), 0),
      uc = CC => Math.max(...CC.map(Dc)),
      qc = (CC, FC) => {
        const zC = CC[FC.row];
        let IC = (uc(CC) - Dc(zC)) / 2;
        for (let wC = 0; wC < FC.col; wC++) IC += zC[wC].width;
        return IC + zC[FC.col].width / 2
      },
      dc = (CC, FC, zC) => {
        let IC = 0,
          wC = 1 / 0;
        for (let cC = 0; cC < CC[FC].length; cC++) {
          const gC = Math.abs(qc(CC, {
            row: FC,
            col: cC
          }) - zC);
          gC < wC - 1e-9 && (IC = cC, wC = gC)
        }
        return IC
      },
      hc = (CC, FC) => {
        const zC = Math.max(0, Math.min(CC.length - 1, FC.row));
        return {
          row: zC,
          col: Math.max(0, Math.min(CC[zC].length - 1, FC.col))
        }
      },
      Tc = (CC, FC, zC, IC) => {
        if ("Left" === zC || "Right" === zC) {
          const IC = CC[FC.row].length,
            wC = (FC.col + ("Right" === zC ? 1 : -1) + IC) % IC,
            cC = {
              row: FC.row,
              col: wC
            };
          return {
            pos: cC,
            preferredX: qc(CC, cC)
          }
        }
        const wC = (FC.row + ("Down" === zC ? 1 : -1) + CC.length) % CC.length;
        return {
          pos: {
            row: wC,
            col: dc(CC, wC, IC)
          },
          preferredX: IC
        }
      },
      Bc = (CC, FC) => {
        for (let zC = 0; zC < CC.length; zC++) {
          const IC = CC[zC].findIndex((CC => "char" === CC.type && CC.char === FC));
          if (-1 !== IC) return {
            row: zC,
            col: IC
          }
        }
        return null
      },
      Xc = (CC, FC, zC) => "once" === CC && FC - zC <= 400 ? "caps" : "off" === CC ? "once" : "off",
      mc = CC => CC.toLowerCase() !== CC.toUpperCase(),
      Lc = (CC, FC) => "once" === CC && mc(FC) ? "off" : CC,
      lc = (CC, FC, zC) => {
        if ("symbols" === FC || "off" === zC) return CC;
        const IC = CC.toUpperCase();
        return 1 === IC.length ? IC : CC
      };
    var ec = zC(13734),
      sc = zC(13861);
    const jc = {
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
      Kc = ["ny", "nameTag"],
      Yc = CC => {
        const FC = CC.target instanceof HTMLTextAreaElement && !Kc.includes(CC.kind);
        return Qc(CC.page, "chat" === CC.kind ? sc.g.length : 0, FC)
      },
      rc = CC => {
        const FC = CC.getBoundingClientRect(),
          zC = window.innerHeight,
          IC = FC.top + FC.height / 2 < zC / 2 ? "bottom" : "top",
          wC = "bottom" === IC ? zC - FC.bottom - 6 : FC.top - 6;
        return {
          placement: IC,
          maxHeightPx: Math.min(.46 * zC, Math.max(.3 * zC, wC))
        }
      },
      Ac = CC => {
        (0, rz.h)(CC) ? (0, rz.e)().close(): (bw.noteChosenStop(CC), CC.blur())
      };
    class oc {
      constructor(CC) {
        this.host = CC, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(CC, FC) {
        this.phraseTexts = CC, this.phrasesFill = FC
      }
      pressKey(CC) {
        const FC = this.host.getState(),
          zC = Yc(FC),
          IC = zC[CC.row][CC.col];
        this.host.setState({
          ...FC,
          focus: CC,
          preferredX: qc(zC, CC)
        }), "char" === IC.type ? this.typeChar(IC.char) : "command" === IC.type ? this.runCommand(IC.command) : this.sendPhrase(IC.phraseIndex)
      }
      runCommand(CC) {
        const FC = this.host.getState();
        switch (CC) {
          case "backspace":
            (0, lC.c)(FC.target);
            break;
          case "space":
            (0, lC.e)(FC.target, " ");
            break;
          case "newline":
            (0, lC.e)(FC.target, "\n");
            break;
          case "caretLeft":
            (0, lC.m)(FC.target, -1);
            break;
          case "caretRight":
            (0, lC.m)(FC.target, 1);
            break;
          case "shift": {
            const CC = performance.now();
            this.host.setState({
              ...FC,
              shift: Xc(FC.shift, CC, this.lastShiftPressMs)
            }), this.lastShiftPressMs = CC;
            break
          }
          case "page":
          case "otherPage": {
            const zC = Ec(FC.page, FC.accentsFirst)[CC];
            this.host.setState({
              ...FC,
              page: zC,
              focus: hc(Yc({
                ...FC,
                page: zC
              }), FC.focus)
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
            (0, rz.h)(FC.target) && (0, rz.e)().selectNextChannel()
        }
      }
      submit() {
        var CC, FC;
        const {
          target: zC
        } = this.host.getState();
        this.host.hide(), (0, rz.h)(zC) ? (0, rz.e)().submit() : (bw.noteChosenStop(zC), null === (CC = (FC = (0, rz.g)(zC)).submit) || void 0 === CC || CC.call(FC), document.activeElement === zC && zC.blur())
      }
      close() {
        const {
          target: CC
        } = this.host.getState();
        this.host.hide(), Ac(CC)
      }
      typeChar(CC) {
        const {
          target: FC,
          page: zC,
          shift: IC
        } = this.host.getState();
        (0, lC.e)(FC, lc(CC, zC, IC)), this.host.setState({
          ...this.host.getState(),
          shift: Lc(IC, CC)
        })
      }
      sendPhrase(CC) {
        if (this.phrasesFill) {
          const {
            target: FC
          } = this.host.getState(), zC = this.phraseTexts[CC];
          zC && (FC.setSelectionRange(0, FC.value.length), (0, lC.e)(FC, zC))
        } else sc.k.claim(performance.now()) && (this.host.hide(), (0, rz.e)().sendLine(this.phraseTexts[CC]))
      }
    }
    var Cg = zC(13753);
    const Fg = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      zg = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Ig {
      constructor(CC, FC) {
        this.host = CC, this.editor = FC, this.lastDirection = null, this.navRepeat = new NC.e((0, iC.c)(Fg)), this.commandRepeats = new Map(Pc.filter((CC => {
          let {
            repeats: FC
          } = CC;
          return FC
        })).map((CC => {
          let {
            command: FC
          } = CC;
          return [FC, (0, iC.c)(zg)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const CC of this.commandRepeats.values()) CC.reset()
      }
      onVisibleFrame(CC) {
        const FC = performance.now();
        for (const {
            command: wC,
            action: cC
          }
          of Pc) {
          const zC = (0, vC.h)(cC),
            IC = this.commandRepeats.get(wC);
          if ((IC ? IC.update(CC.isHeld(zC), FC) : CC.wasPressed(zC)) && (this.editor.runCommand(wC), !this.host.getState().visible)) return
        }
        if (CC.wasPressed((0, vC.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const zC = this.readNavDirection(CC);
        this.lastDirection = zC;
        const IC = this.navRepeat.update(zC, FC);
        IC && this.navigate(IC)
      }
      onHiddenFrame(CC, FC) {
        var zC;
        if (CC.wasPressed((0, vC.h)("keyboardClose"))) return void Ac(FC);
        const IC = (0, vC.h)("keyboardType");
        if (CC.wasPressed(IC)) return pC.c.consumeButton(IC), void this.host.open(FC);
        const wC = this.readNavDirection(CC),
          cC = null !== wC && wC !== this.lastDirection;
        if (this.lastDirection = wC, !cC || (0, rz.h)(FC)) return;
        const gC = (null === (zC = (0, QI.d)()) || void 0 === zC ? void 0 : zC.root.contains(FC)) || null !== FC.closest(".EntireInventoryWrapper");
        Ac(FC), gC && pC.c.handOffHeldInput()
      }
      navigate(CC) {
        const FC = this.host.getState();
        if ("Up" === CC && 0 === FC.focus.row && "chat" === FC.kind) return (0, rz.e)().stepHistory(), void this.host.setState({
          ...FC
        });
        const zC = Tc(Yc(FC), FC.focus, CC, FC.preferredX);
        this.host.setState({
          ...FC,
          focus: zC.pos,
          preferredX: zC.preferredX
        })
      }
      readNavDirection(CC) {
        for (const FC of NC.A)
          if (CC.isHeld(FC)) return FC;
        return (0, NC.cb)((0, NC.h)(CC.leftStick, (0, nC.k)().moveDeadzone))
      }
    }
    const wg = ["Up", "Down", "Left", "Right"],
      cg = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]),
      gg = CC => !CC.repeat && !cg.has(CC.key) && !(0, ec.d)(CC.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(CC.key);
    const yg = new class {
      constructor() {
        this.state = jc, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new oc(this), this.padInput = new Ig(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(CC) {
        const FC = CC.visible !== this.state.visible;
        this.state = CC;
        for (const zC of this.listeners) zC();
        FC && GC.k.sp(Cg.b, CC.visible)
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      install() {
        const CC = pC.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, lC.i)(document.activeElement),
            onFrame: CC => {
              this.onFrame(CC)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: CC => wg.includes(CC) || !this.state.visible && CC === (0, vC.h)("keyboardType")
          }),
          FC = CC => {
            const FC = CC.target;
            (0, lC.i)(FC) && (FC === this.pendingChatInput || (0, MC.j)() ? this.open(FC) : this.state.visible && FC !== this.state.target && (this.ownedField = null, this.hide()))
          },
          zC = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          IC = CC => {
            CC.isTrusted && this.state.visible && gg(CC) && this.hide()
          },
          wC = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...rc(this.state.target)
            })
          };
        document.addEventListener("focusin", FC, !0), document.addEventListener("focusout", zC, !0), window.addEventListener("keydown", IC, !0), window.addEventListener("resize", wC);
        const cC = GC.k.subscribe(vc.d, (() => {
            this.openChat()
          })),
          gC = GC.k.subscribe(Cg.e, (CC => {
            this.openForField(CC)
          }));
        return () => {
          CC(), document.removeEventListener("focusin", FC, !0), document.removeEventListener("focusout", zC, !0), window.removeEventListener("keydown", IC, !0), window.removeEventListener("resize", wC), GC.k.unsubscribe(cC), GC.k.unsubscribe(gC), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const CC = (0, rz.e)();
        CC ? document.activeElement !== CC.input ? (this.clearPendingChat(), this.pendingChatInput = CC.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), CC.open()) : this.open(CC.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(CC) {
        (0, lC.i)(CC) ? (document.activeElement !== CC && CC.focus(), document.activeElement === CC && this.open(CC)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", CC)
      }
      open(CC) {
        var FC;
        if (this.clearPendingChat(), this.ownedField = CC, this.state.visible && this.state.target === CC) return;
        this.restoreInputMode(), (0, lC.n)(CC), this.savedInputMode = CC.getAttribute("inputmode"), CC.setAttribute("inputmode", "none");
        const zC = {
          ...jc,
          visible: !0,
          target: CC,
          kind: (0, rz.h)(CC) ? "chat" : null !== (FC = (0, rz.g)(CC).kind) && void 0 !== FC ? FC : null,
          accentsFirst: (IC = rw.e.get().getCurrentLanguageCode(), Zc.has(IC)),
          ...rc(CC)
        };
        var IC;
        const wC = Yc(zC),
          cC = Bc(wC, "q");
        this.padInput.reset(), this.setState({
          ...zC,
          focus: cC,
          preferredX: qc(wC, cC)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(jc))
      }
      onFrame(CC) {
        if (this.releaseLostField()) return;
        const FC = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(CC) : (0, lC.i)(FC) && this.padInput.onHiddenFrame(CC, FC)
      }
      releaseLostField() {
        const CC = this.ownedField;
        return !(null === CC || CC.isConnected && document.activeElement === CC) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: CC
        } = this.state;
        CC && (null === this.savedInputMode ? CC.removeAttribute("inputmode") : CC.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var kg = zC(13865),
      Gg = zC(3944),
      vg = zC(1644);
    const pg = new Map(Pc.map((CC => {
        let {
          command: FC,
          action: zC
        } = CC;
        return [FC, zC]
      }))),
      ng = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Mg = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        ny: "controller:keyboardTargetBookTitle"
      },
      Ng = () => {
        const [CC, FC] = (0, EC.useState)(yg.getState());
        return (0, EC.useEffect)((() => yg.subscribe((() => {
          FC(yg.getState())
        }))), []), CC
      },
      ig = () => {
        const [, CC] = (0, EC.useReducer)((CC => CC + 1), 0);
        return CC
      },
      tg = CC => {
        const FC = ig();
        (0, EC.useEffect)((() => {
          if (!CC) return;
          const zC = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const wC of zC) CC.addEventListener(wC, FC);
          document.addEventListener("selectionchange", FC);
          const IC = new MutationObserver(FC);
          return IC.observe(CC, {
            attributeFilter: ["placeholder"]
          }), () => {
            IC.disconnect();
            for (const IC of zC) CC.removeEventListener(IC, FC);
            document.removeEventListener("selectionchange", FC)
          }
        }), [CC, FC])
      },
      Jg = CC => {
        CC.preventDefault()
      },
      fg = CC => {
        "mouse" !== CC.pointerType && CC.preventDefault()
      },
      Ug = () => {
        var CC;
        const {
          t: FC
        } = (0, wC.D)(), zC = Ng(), IC = (0, MC.x)(), cC = (0, EC.useRef)(null);
        (0, nC.u)(), (0, MC.B)(), (0, EC.useEffect)((() => {
          const CC = yg.install(),
            FC = null;
          return () => {
            CC(), null === FC || void 0 === FC || FC()
          }
        }), []);
        const gC = (0, kg.k)(),
          yC = zC.visible && "chat" === zC.kind ? zC.target : null;
        tg(yC);
        const kC = null !== (CC = null === yC || void 0 === yC ? void 0 : yC.value) && void 0 !== CC ? CC : "",
          GC = (0, sc.c)(kC, kC.startsWith("/") ? (0, Gg.f)() : [], sc.g.length),
          pC = kC.startsWith("/"),
          NC = pC ? sc.g.map(((CC, FC) => {
            var zC;
            return null !== (zC = GC[FC]) && void 0 !== zC ? zC : ""
          })) : gC;
        if ((0, EC.useEffect)((() => {
            yg.editor.setPhraseRow(NC, pC)
          })), (0, EC.useEffect)((() => {
            const CC = cC.current;
            if (CC) return CC.addEventListener("touchstart", Jg, {
              passive: !1
            }), () => {
              CC.removeEventListener("touchstart", Jg)
            }
          }), [zC.visible]), !zC.visible) return null;
        const iC = Yc(zC),
          tC = uc(iC),
          JC = CC => {
            switch (CC) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === zC.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return ng[Ec(zC.page, zC.accentsFirst)[CC]];
              case "space":
                return FC("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return FC("chat" === zC.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          },
          fC = CC => "char" === CC.type ? lc(CC.char, zC.page, zC.shift) : "phrase" === CC.type ? NC[CC.phraseIndex] : JC(CC.command),
          UC = CC => {
            yg.editor.pressKey(CC)
          };
        return (0, uC.jsxs)(vg.d, {
          level: 3,
          ref: cC,
          className: DC()(rz.l, "top" === zC.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: zC.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": iC.length,
            "--pad-keyboard-height": `${zC.maxHeightPx}px`
          },
          onPointerDown: fg,
          onMouseDown: Jg,
          children: [(0, uC.jsx)(Sg, {
            target: zC.target,
            label: zC.kind ? FC(Mg[zC.kind]) : zC.target.placeholder || FC("controller:keyboardTargetText")
          }), (0, uC.jsx)("div", {
            className: "PadKeyboardRows",
            children: iC.map(((CC, FC) => (0, uC.jsx)("div", {
              className: DC()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === CC[0].type
              }),
              children: CC.map(((CC, wC) => {
                const cC = IC && zC.focus.row === FC && zC.focus.col === wC,
                  gC = "command" === CC.type ? pg.get(CC.command) : void 0;
                return (0, uC.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: CC.width / tC * 100 + "%"
                  },
                  children: (0, uC.jsxs)(vg.d, {
                    level: 2,
                    className: DC()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: cC,
                      PadKeyboardKeyCommand: "command" === CC.type,
                      PadKeyboardKeyPhrase: "phrase" === CC.type,
                      PadKeyboardKeyActive: "command" === CC.type && "shift" === CC.command && "off" !== zC.shift,
                      PadKeyboardKeySubmit: "command" === CC.type && "submit" === CC.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      UC({
                        row: FC,
                        col: wC
                      })
                    },
                    onTouchEnd: CC => {
                      var zC, IC;
                      CC.preventDefault(), zC = CC.changedTouches[0], IC = CC.currentTarget.getBoundingClientRect(), zC && zC.clientX >= IC.left && zC.clientX <= IC.right && zC.clientY >= IC.top && zC.clientY <= IC.bottom && UC({
                        row: FC,
                        col: wC
                      })
                    },
                    children: [(0, uC.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: fC(CC)
                    }), IC && gC && (0, uC.jsx)(zc, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, vC.h)(gC)
                    })]
                  })
                }, wC)
              }))
            }, FC)))
          })]
        })
      },
      Sg = CC => {
        let {
          target: FC,
          label: zC
        } = CC;
        tg(FC);
        const IC = (0, EC.useRef)(null),
          wC = (0, EC.useRef)(null),
          cC = FC instanceof HTMLTextAreaElement;
        (0, EC.useLayoutEffect)((() => {
          const CC = IC.current,
            FC = wC.current;
          cC ? CC.scrollTop = FC.offsetTop - CC.clientHeight / 2 : CC.scrollLeft = FC.offsetLeft - CC.clientWidth / 2
        }));
        const {
          value: gC,
          start: yC,
          end: kC
        } = (0, lC.r)(FC), GC = "password" === FC.type ? "\u2022".repeat(gC.length) : gC;
        return (0, uC.jsxs)(vg.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, uC.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: zC
          }), (0, uC.jsxs)("div", {
            ref: IC,
            className: DC()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: cC
            }),
            children: [(0, uC.jsx)("span", {
              children: GC.slice(0, yC)
            }), (0, uC.jsx)("span", {
              ref: wC,
              className: "PadKeyboardCaret"
            }), yC !== kC && (0, uC.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: GC.slice(yC, kC)
            }), (0, uC.jsx)("span", {
              children: GC.slice(kC)
            }), 0 === GC.length && FC.placeholder && FC.placeholder !== zC && (0, uC.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: FC.placeholder
            })]
          })]
        })
      };
    var Pg = zC(1930),
      Wg = zC(7241);
    const Vg = function() {
        for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
        return FC.map(vC.h)
      },
      ag = (CC, FC) => {
        const zC = UI(CC);
        return zC ? [{
          glyphs: [zC],
          labelKey: FC
        }] : []
      },
      Hg = () => {
        var CC;
        const FC = pC.c.getActiveConsumerName(),
          zC = (0, Wg.h)();
        if (zC) {
          const CC = (0, vC.h)(zC),
            FC = !("emoteWheel" === zC && "wheel" === (0, nC.k)().emoteButton) && (0, NC.G)(pC.c.getLastFrame().values, CC) ? {
              glyphs: [CC],
              labelKey: "controller:wheelReleaseToPick"
            } : {
              glyphs: Vg("menuConfirm"),
              labelKey: "controller:menusSelect"
            };
          return [{
            glyphs: [(0, vC.z)(CC)],
            labelKey: "controller:wheelChoose"
          }, FC, {
            glyphs: Vg("menuBack"),
            labelKey: "controller:wheelClose"
          }]
        }
        const IC = (0, QI.d)();
        if (!IC || "focus" !== FC && "cursor" !== FC) return (0, Wg.e)(vC.h);
        const wC = [],
          cC = {
            glyphs: Vg("menuBack"),
            labelKey: "controller:menusBack"
          },
          gC = (0, XC.w)(IC.root),
          yC = gC ? !(0, KC.v)(gC) : Boolean(IC.layer.close),
          GC = !gC && IC.layer.closeLabelKey ? IC.layer.closeLabelKey : cC.labelKey,
          MC = yC ? [{
            ...cC,
            labelKey: GC
          }] : [],
          iC = CI(IC.layer.kind) ? [{
            glyphs: Vg("chat"),
            labelKey: "controller:menusQuickChat"
          }] : [];
        if ("cursor" === FC) return wC.push({
          glyphs: Vg("menuConfirm"),
          labelKey: "controller:menusClick"
        }), wC.push({
          glyphs: Vg("menuSecondary"),
          labelKey: "controller:menusRightClick"
        }), wC.push(...MC), wC.push(...iC), wC.push({
          glyphs: ["RightStick"],
          labelKey: "controller:menusScroll"
        }), KI() && wC.push({
          glyphs: Vg("menuToggleCursor"),
          labelKey: "controller:menusFocusMode"
        }), wC;
        const tC = bw.getFocused();
        tC && (0, Fw.e)(tC) ? wC.push({
          glyphs: ["Left", "Right"],
          labelKey: "controller:menusAdjust"
        }) : tC && (0, XC.D)(tC) ? wC.push({
          glyphs: [],
          labelKey: "controller:menusUseMouse"
        }) : null !== tC && void 0 !== tC && tC.matches("[data-pad-no-action]") || wC.push({
          glyphs: Vg("menuConfirm"),
          labelKey: "controller:menusSelect"
        });
        const JC = tC ? null === (CC = Qz(tC)) || void 0 === CC ? void 0 : CC.dataset.padSecondary : void 0;
        JC && wC.push({
          glyphs: Vg("menuSecondary"),
          labelKey: JC
        }), wC.push(...null !== tC && void 0 !== tC && tC.closest("[data-pad-friends-column]") ? [cC] : MC), wC.push(...iC);
        const fC = "home" === IC.layer.kind;
        if (VI(IC.root) || !gI(IC.root) && !aI(IC) ? fC && wC.push({
            glyphs: Vg("menuTabPrevious", "menuTabNext"),
            labelKey: "controller:menusRows"
          }) : wC.push({
            glyphs: Vg("menuTabPrevious", "menuTabNext"),
            labelKey: "controller:menusTabs"
          }), fC && (wC.push(...ag("inventory", "controller:menusFriends")), JC || wC.push({
            glyphs: Vg("menuSecondary"),
            labelKey: "controller:menusSearch"
          }), wC.push(...ag("pause", "general:menu")), wC.push(...ag("leaderboard", "controller:menusNotifications"))), "inGame" === kC.b.get("gameState") && "popup" !== IC.layer.kind && (0, Vz.t)()) {
          const CC = (0, Hz.p)(az.f.stack()) && WI();
          wC.push(...ag("leaderboard", CC ? "controller:menusLobby" : "controller:menusClose"))
        }
        return wC.push({
          glyphs: Vg("menuToggleCursor"),
          labelKey: "controller:menusCursorMode"
        }), wC
      },
      Rg = (CC, FC) => `${CC.map((CC=>`${CC.glyphs.join("+")}:${CC.labelKey}`)).join("|")}@${FC}`,
      Og = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      bg = "--pad-hint-bar-clearance",
      xg = "[data-pad-hint-bar-avoid]",
      Zg = (CC, FC) => {
        const zC = CC.closest(xg);
        return zC ? [zC] : ("popup" === FC ? document : CC).querySelectorAll(xg)
      },
      Eg = CC => {
        const FC = [];
        for (const zC of CC)(0, KC.p)(zC) && FC.push(zC.getBoundingClientRect());
        return FC
      },
      Qg = CC => {
        if (!CC) return null;
        const FC = (0, QI.d)(),
          zC = FC ? Eg(Zg(FC.root, FC.layer.kind)) : [],
          IC = !FC || FC.root.hasAttribute("data-pad-shows-hud");
        if (((0, Wg.j)(null === FC || void 0 === FC ? void 0 : FC.layer.kind, (0, Wg.l)()) || IC) && zC.push(...Eg(document.querySelectorAll(Og.join(",")))), 0 === zC.length) return null;
        const {
          width: wC,
          height: cC
        } = CC.getBoundingClientRect(), gC = window.innerHeight - 8, yC = (0, Wg.q)(gC, {
          width: wC,
          height: cC
        }, window.innerWidth / 2, zC, 8);
        return yC === gC ? null : Math.round(window.innerHeight - yC)
      },
      Dg = CC => {
        const FC = document.documentElement.style,
          zC = CC ? `${Math.round(window.innerHeight-CC.getBoundingClientRect().top)}px` : "";
        FC.getPropertyValue(bg) !== zC && (zC ? FC.setProperty(bg, zC) : FC.removeProperty(bg))
      },
      ug = () => {
        const {
          t: CC
        } = (0, wC.D)(), {
          hideButtonHints: FC
        } = (0, nC.u)(), zC = (0, MC.x)(), [IC, cC] = (0, EC.useState)(!1), [gC, kC] = (0, EC.useState)([]), [GC, vC] = (0, EC.useState)(null), pC = (0, EC.useRef)(null), NC = (0, EC.useRef)(null);
        (0, Yw.d)(Cg.b, (CC => {
          cC(CC)
        })), (0, Yw.d)(Wg.m, (() => {
          var CC;
          null === (CC = NC.current) || void 0 === CC || CC.call(NC)
        }));
        const iC = zC && !FC && !IC;
        return (0, EC.useEffect)((() => {
          if (!iC) return;
          let CC = null;
          const FC = () => {
            const FC = Hg(),
              zC = Qg(pC.current),
              IC = Rg(FC, zC);
            IC !== CC && (CC = IC, (0, yC.unstable_batchedUpdates)((() => {
              kC(FC), vC(zC)
            }))), Dg(pC.current)
          };
          FC(), NC.current = FC;
          const zC = requestAnimationFrame(FC),
            IC = setInterval(FC, 150);
          return () => {
            NC.current = null, cancelAnimationFrame(zC), clearInterval(IC), Dg(null)
          }
        }), [iC]), (0, EC.useLayoutEffect)((() => {
          if (!iC) return;
          if (0 === gC.length) return void Dg(null);
          const CC = Qg(pC.current);
          CC === GC ? Dg(pC.current) : vC(CC)
        }), [iC, gC, GC]), iC && 0 !== gC.length ? (0, uC.jsx)("div", {
          ref: pC,
          className: "PadButtonHintBar SmallTextBold",
          style: null === GC ? void 0 : {
            bottom: GC
          },
          "aria-hidden": !0,
          children: gC.map((FC => (0, uC.jsxs)("div", {
            className: "PadButtonHint",
            children: [FC.glyphs.map((CC => (0, uC.jsx)(zc, {
              glyph: CC,
              className: "PadButtonHintGlyph"
            }, CC))), (0, uC.jsx)("span", {
              children: CC(FC.labelKey)
            })]
          }, FC.labelKey)))
        }) : null
      };
    var qg = zC(1670);
    const dg = [KC.c, "label", "[data-pad-slider]"].join(","),
      hg = (CC, FC) => {
        for (let zC = CC; zC; zC = zC.parentElement)
          if (zC.contains(FC)) return zC;
        return null
      },
      Tg = "data-pad-cursor-probe",
      Bg = CC => {
        const FC = [];
        for (let IC = CC; IC && IC !== document.body && IC !== document.documentElement && (FC.push(IC), !(FC.length > 8)); IC = IC.parentElement);
        const zC = document.documentElement.classList.contains(MC.p) ? FC[FC.length - 1] : void 0;
        null === zC || void 0 === zC || zC.setAttribute(Tg, "");
        try {
          return FC.map((CC => ({
            element: CC,
            cursor: getComputedStyle(CC).cursor
          })))
        } finally {
          null === zC || void 0 === zC || zC.removeAttribute(Tg)
        }
      },
      Xg = CC => {
        var FC;
        const zC = Bg(CC);
        if ("pointer" !== (null === (FC = zC[0]) || void 0 === FC ? void 0 : FC.cursor)) return null;
        let IC = 0;
        for (; IC + 1 < zC.length && "pointer" === zC[IC + 1].cursor;) IC++;
        return zC[IC].element
      },
      mg = CC => {
        const FC = CC.closest(dg);
        if (FC) {
          var zC, IC;
          const CC = null !== (zC = null === (IC = FC.parentElement) || void 0 === IC ? void 0 : IC.closest("[data-pad-focusable]")) && void 0 !== zC ? zC : FC;
          return (0, KC.v)(CC) ? {
            element: null,
            magnet: null
          } : {
            element: CC,
            magnet: FC
          }
        }
        const wC = Xg(CC);
        return {
          element: wC,
          magnet: wC
        }
      },
      Lg = (CC, FC) => {
        const zC = document.scrollingElement;
        if (!(zC instanceof HTMLElement)) return null;
        return ![document.documentElement, document.body].some((FC => {
          const zC = getComputedStyle(FC),
            IC = "y" === CC ? zC.overflowY : zC.overflowX;
          return "hidden" === IC || "clip" === IC
        })) && (0, ZC.e)(zC, CC, FC) ? zC : null
      },
      lg = (CC, FC, zC, IC) => {
        const wC = IC.root.contains(CC) ? IC.root : null;
        for (let cC = CC; cC && cC !== document.body && cC !== document.documentElement; cC = cC.parentElement) {
          if (cC instanceof HTMLElement && (0, ZC.o)(cC, FC) && (0, ZC.e)(cC, FC, zC)) return cC;
          if (cC === wC) break
        }
        return "home" === IC.layer.kind || "gamePage" === IC.layer.kind ? Lg(FC, zC) : null
      },
      eg = CC => {
        var FC;
        const zC = (0, QI.d)();
        return !(zC && !zC.root.contains(CC) && !CC.closest(".tooltip-container")) || !(null !== (FC = document.getElementById("root")) && void 0 !== FC && FC.contains(CC))
      },
      sg = CC => {
        const FC = (CC, FC) => (CC ? 1 : 0) - (FC ? 1 : 0);
        return {
          x: FC(CC.isHeld("Right"), CC.isHeld("Left")),
          y: FC(CC.isHeld("Down"), CC.isHeld("Up"))
        }
      };
    const jg = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, iC.c)(NC.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const CC = pC.c.register({
              name: "cursor",
              isActive: () => "cursor" === rI(),
              onFrame: CC => {
                this.onFrame(CC)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: CC => (0, pC.d)(CC) || CC === (0, vC.h)("menuConfirm") && (0, XC.E)((0, MC.d)())
            }),
            FC = (0, QI.e)((CC => {
              const FC = CC.getRoot();
              FC && this.layerPoints.delete(FC), FC === this.layerRoot && (this.layerRoot = null)
            })),
            zC = GC.k.subscribe("appManagerUpdated|activeInputDevice", (CC => {
              "gamepad" !== CC && this.active && !this.hidden && this.hide()
            }));
          return () => {
            CC(), FC(), GC.k.unsubscribe(zC), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, MC.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.sp()
        }
        activate(CC) {
          this.active = !0, this.hidden = !1;
          const FC = eI();
          !FC || FC.root && FC.root !== CC.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(CC), this.jumpTo(FC.point))
        }
        jumpTo(CC) {
          this.state = {
            x: CC.x,
            y: CC.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.sp())
        }
        onFrame(CC) {
          const FC = (0, QI.d)();
          if (!FC) return;
          if (this.active || this.activate(FC), this.followPage(FC)) return;
          this.followLayer(FC);
          const zC = CC.wokeDevice ? (0, MC.d)() : null;
          if (zC && this.jumpTo(zC), !(0, MC.j)()) return void this.hide();
          const IC = (0, vC.h)("menuToggleCursor");
          if (CC.wasPressed(IC)) return pC.c.consumeButton(IC), void LI(this.getHandoff(null));
          if (this.handBackToFocus(CC)) return;
          const wC = (0, vC.h)("menuConfirm"),
            cC = (0, vC.h)("menuSecondary");
          if (CC.wasPressed((0, vC.h)("menuBack"))) return (0, XC.g)(FC.root) || (0, XC.d)(FC.root) || (0, QI.b)(), void this.sp();
          if (OI(null, CC, FC)) return CC.wasReleased(wC) && this.press && (this.updateHit(!1), this.updateConfirm(CC, wC)), void this.sp();
          if (document.pointerLockElement) return void this.hide();
          const gC = AI() ? {
              x: 0,
              y: 0
            } : sg(CC),
            yC = (0, nC.k)().moveDeadzone,
            kC = WC(CC.leftStick, yC) > 0 || 0 !== gC.x || 0 !== gC.y;
          if (this.hidden) {
            const FC = CC.wasPressed(wC),
              zC = CC.wasPressed(cC);
            if (!kC && !bC(CC.rightStick) && !FC && !zC && !CC.wokeDevice) return void this.sp();
            if (this.hidden = !1, this.updateHit(!1), FC || zC) return FC && (this.press = {
              kind: "ignored"
            }, CC.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.sp()
          }
          this.movePendingPageStart(kC);
          const GC = this.getPoint();
          this.state = OC(this.state, {
            stick: CC.leftStick,
            moveDeadzone: yC,
            dpad: gC,
            dtMs: CC.dtMs,
            cursorSpeedPercent: (0, nC.k)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const NC = this.state.x !== GC.x || this.state.y !== GC.y,
            iC = [wC, cC].some((FC => CC.wasPressed(FC) || CC.wasReleased(FC)));
          (NC || iC || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(NC), this.updateConfirm(CC, wC), this.updateSecondary(CC, cC), this.updateScroll(CC, FC), this.sp()
        }
        followPage(CC) {
          const FC = "home" === CC.layer.kind || "gamePage" === CC.layer.kind,
            zC = this.page;
          if (this.page = FC ? {
              key: (0, QI.j)(CC.layer),
              root: CC.root
            } : null, !this.page || !zC || zC.root !== CC.root || zC.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(CC), "hybrid" === mI()) return TI = null, dI = null, BI.lock(), !0;
          const {
            key: IC
          } = this.page;
          return this.pendingPageStart = {
            root: CC.root,
            key: IC,
            returning: bw.notePageEnteredByCursor(IC),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(CC) {
          const FC = this.pendingPageStart;
          if (!FC) return;
          if (CC || FC.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const zC = FC.returning ? bw.recallStop(FC.root, FC.key) : null;
          if (!zC && FC.returning && performance.now() - FC.enteredAtMs < 1e3) return;
          const IC = null !== zC && void 0 !== zC ? zC : bw.pickInitial(FC.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: FC.enteredAtMs
          });
          IC && (this.pendingPageStart = null, this.jumpTo((0, XC.A)(IC)))
        }
        setLayer(CC) {
          this.layerRoot = CC.root, this.layerOrder = CC.order
        }
        followLayer(CC) {
          var FC;
          if (CC.root === this.layerRoot) return;
          null !== (FC = this.layerRoot) && void 0 !== FC && FC.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const zC = this.layerPoints.get(CC.root),
            IC = zC && CC.order <= this.layerOrder ? zC : bw.getLayerStartPoint(CC.root);
          this.setLayer(CC), this.jumpTo(IC)
        }
        getHandoff(CC) {
          var FC;
          return {
            point: this.getPoint(),
            element: null !== (FC = this.interactive) && void 0 !== FC ? FC : this.findDraggedSliderNearby(),
            direction: CC
          }
        }
        findDraggedSliderNearby() {
          const CC = this.draggedSlider;
          if (null === CC || void 0 === CC || !CC.isConnected) return null;
          const FC = CC.getBoundingClientRect(),
            {
              y: zC
            } = this.getPoint();
          return zC >= FC.top - 40 && zC <= FC.bottom + 40 ? CC : null
        }
        handBackToFocus(CC) {
          if (!AI()) return !1;
          const FC = NC.A.find((FC => CC.wasPressed(FC)));
          return !!FC && (zC = this.getHandoff(FC), TI = uI(zC), dI = null, BI.lock(), pC.c.handOffHeldInput(), !0);
          var zC
        }
        getAssistContext() {
          const CC = this.interactive;
          if (null === CC || void 0 === CC || !CC.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const FC = CC.getBoundingClientRect();
          if (FC.width > .4 * window.innerWidth || FC.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const zC = (0, nC.k)().cursorMagnetism && !(0, qg.i)(CC) && !CC.closest("[data-pad-slider]"),
            IC = this.magnet && this.magnet !== CC && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : FC;
          return {
            overInteractive: !0,
            magnetTarget: zC ? {
              x: IC.left + IC.width / 2,
              y: IC.top + IC.height / 2
            } : null
          }
        }
        updateHit(CC) {
          this.lastHitTestMs = performance.now();
          const FC = this.getPoint(),
            zC = document.elementFromPoint(FC.x, FC.y),
            IC = zC && !(0, JC.p)(zC) && eg(zC) ? zC : null;
          if (IC !== this.hit) return (0, XC.n)(this.hit, IC, FC), this.hit = IC, void this.setInteractive(IC ? mg(IC) : {
            element: null,
            magnet: null
          });
          CC && IC && (0, XC.n)(IC, IC, FC)
        }
        setInteractive(CC) {
          let {
            element: FC,
            magnet: zC
          } = CC;
          this.interactive = FC, this.magnet = zC
        }
        clearHover() {
          this.hit && (0, XC.n)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const CC = this.hit;
          if (!CC || (0, XC.D)(CC)) return {
            kind: "ignored"
          };
          const FC = (0, Fw.e)(CC),
            zC = CC.closest("[data-pad-slider]");
          return FC && zC ? {
            kind: "slider",
            slider: zC,
            adjuster: FC
          } : ((0, XC.r)(CC, this.getPoint()), {
            kind: "pointer",
            target: CC
          })
        }
        applySliderFraction(CC) {
          var FC;
          const zC = CC.slider.getBoundingClientRect(),
            IC = zC.height > zC.width,
            wC = null === (FC = CC.slider.querySelector("[data-pad-slider-handle]")) || void 0 === FC ? void 0 : FC.getBoundingClientRect(),
            cC = wC ? IC ? wC.height : wC.width : 0,
            gC = (IC ? zC.height : zC.width) - cC;
          if (gC <= 0) return;
          const yC = IC ? zC.bottom - cC / 2 - this.state.y : this.state.x - zC.left - cC / 2;
          CC.adjuster.setFraction(Math.max(0, Math.min(1, yC / gC)))
        }
        updateConfirm(CC, FC) {
          CC.wasPressed(FC) && (this.press = CC.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const zC = this.press;
          if (!zC) return;
          if (CC.isHeld(FC)) return "slider" === zC.kind && this.applySliderFraction(zC), void this.updateRepeat();
          this.press = null;
          const IC = this.repeated;
          if (this.endRepeat(), !CC.wasReleased(FC)) return void this.endPressWithoutClick(zC);
          const wC = this.getPoint(),
            cC = this.hit;
          if ("slider" === zC.kind && zC.adjuster.endDrag(), "pointer" === zC.kind) {
            const CC = null !== cC && void 0 !== cC ? cC : zC.target.isConnected ? zC.target : null;
            CC && (0, XC.v)(CC, wC);
            const FC = cC && zC.target.isConnected && !IC ? hg(zC.target, cC) : null;
            FC && (bw.noteCursorActivation(FC), (0, JC.f)(FC, new MouseEvent("click", (0, XC.L)(wC, 0, 0))), (0, XC.e)(FC), (0, XC.K)(FC) && (0, XC.H)(FC))
          }
        }
        beginRepeat() {
          var CC, FC, zC;
          const IC = null !== (CC = null === (FC = this.hit) || void 0 === FC ? void 0 : FC.closest("[data-pad-repeat]")) && void 0 !== CC ? CC : null;
          this.repeatStop = IC, this.repeatKey = null !== (zC = null === IC || void 0 === IC ? void 0 : IC.getAttribute("data-pad-repeat")) && void 0 !== zC ? zC : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const CC = this.repeatStop;
          if (!CC) return;
          const FC = this.hit;
          CC.isConnected && !(0, KC.v)(CC) && CC.getAttribute("data-pad-repeat") === this.repeatKey && FC && CC.contains(FC) ? CC.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, bw.noteCursorActivation(CC), (0, Pz.d)((() => {
            (0, JC.f)(CC, new MouseEvent("click", (0, XC.L)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(CC) {
          "slider" === CC.kind && CC.adjuster.endDrag(), "pointer" === CC.kind && CC.target.isConnected && (0, XC.v)(CC.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(CC, FC) {
          CC.wasPressed(FC) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !CC.isHeld(FC) && (this.secondaryArmed = !1, CC.wasReleased(FC) && this.hit && (0, XC.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(CC, FC) {
          const zC = xC(CC.rightStick, CC.dtMs);
          if (0 === zC.x && 0 === zC.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + zC.x,
            y: this.scrollRemainder.y + zC.y
          };
          const IC = Math.trunc(this.scrollRemainder.x),
            wC = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - IC,
            y: this.scrollRemainder.y - wC
          };
          const cC = this.hit;
          if (!cC) return;
          let gC = !1;
          if (0 !== wC) {
            const CC = lg(cC, "y", wC > 0 ? 1 : -1, FC);
            CC && (CC.scrollBy({
              top: wC,
              behavior: "instant"
            }), gC = !0)
          }
          if (0 !== IC) {
            const CC = lg(cC, "x", IC > 0 ? 1 : -1, FC);
            CC && (CC.scrollBy({
              left: IC,
              behavior: "instant"
            }), gC = !0)
          }
          gC && (this.lastHitTestMs = -1 / 0)
        }
        sp() {
          LC.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      Kg = () => {
        const CC = bw.getFocused();
        if (bw.isActive() && null !== CC && void 0 !== CC && CC.isConnected) return CC;
        const FC = jg.getHighlighted();
        return null !== FC && void 0 !== FC && FC.isConnected ? FC : null
      },
      Yg = (CC, FC) => {
        let zC = CC.left,
          IC = CC.top,
          wC = CC.right,
          cC = CC.bottom;
        for (const gC of FC) {
          if (!gC) continue;
          const CC = (0, ZC.m)(gC);
          zC = Math.max(zC, CC.left), IC = Math.max(IC, CC.top), wC = Math.min(wC, CC.right), cC = Math.min(cC, CC.bottom)
        }
        return wC <= zC || cC <= IC ? null : {
          left: zC,
          top: IC,
          width: wC - zC,
          height: cC - IC
        }
      },
      rg = () => {
        const CC = (0, EC.useMemo)((() => new TC), []),
          FC = (0, MC.x)();
        return (0, EC.useEffect)((() => {
          if (!FC) return;
          let zC = 0,
            IC = {
              of: null,
              atMs: 0,
              list: []
            };
          const wC = CC => {
              const FC = performance.now();
              return (IC.of !== CC || FC - IC.atMs > 500) && (IC = {
                of: CC,
                atMs: FC,
                list: [(0, ZC.h)(CC, "y"), (0, ZC.h)(CC, "x")]
              }), IC.list
            },
            cC = document.getElementsByClassName(oI),
            gC = CC => {
              for (const FC of [...cC]) FC !== CC && FC.classList.remove(oI)
            },
            yC = () => {
              var FC;
              zC = requestAnimationFrame(yC);
              const IC = Kg();
              gC(IC), IC && !IC.classList.contains(oI) && IC.classList.add(oI);
              const cC = null !== (FC = null === IC || void 0 === IC ? void 0 : IC.closest("[data-pad-reticle-box]")) && void 0 !== FC ? FC : IC;
              CC.show(cC ? Yg(cC.getBoundingClientRect(), wC(cC)) : null)
            };
          return zC = requestAnimationFrame(yC), () => {
            cancelAnimationFrame(zC), gC(null), CC.hide()
          }
        }), [FC, CC]), (0, uC.jsx)(BC, {
          placer: CC,
          className: "PadFocusRing"
        })
      },
      Ag = (CC, FC) => {
        CC.style.transform = `translate3d(${FC.x}px, ${FC.y}px, 0)`, CC.classList.toggle("Visible", FC.visible), CC.classList.toggle("Pressed", FC.pressed)
      },
      og = () => {
        const CC = (0, EC.useRef)(null);
        return (0, EC.useEffect)((() => {
          const FC = LC.subscribe((FC => {
            CC.current && Ag(CC.current, FC)
          }));
          return CC.current && Ag(CC.current, LC.get()), FC
        }), []), (0, uC.jsx)("div", {
          ref: CC,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, uC.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Cy = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Fy = "PadOverThirdParty",
      zy = new Set(Cy.map((CC => CC.id))),
      Iy = (CC, FC) => {
        var zC;
        for (const IC of FC) {
          const FC = CC.querySelector(IC);
          if (FC) return FC
        }
        return null !== (zC = [...CC.querySelectorAll("button")].find((CC => !CC.matches(".fc-cta-consent")))) && void 0 !== zC ? zC : null
      },
      wy = (CC, FC) => {
        let zC = CC;
        for (let IC = CC.parentElement; IC && FC.contains(IC) && !(IC.getBoundingClientRect().height >= window.innerHeight / 2); IC = IC.parentElement) zC = IC;
        return zC
      },
      cy = () => {
        const CC = Cy.map((CC => {
            let {
              id: FC,
              find: zC,
              startSelectors: IC
            } = CC;
            return (0, QI.i)({
              id: FC,
              kind: "popup",
              getRoot: () => {
                const CC = zC(),
                  FC = CC ? Iy(CC, IC) : null;
                if (CC && FC && !FC.hasAttribute("data-pad-default-focus")) {
                  for (const FC of CC.querySelectorAll("[data-pad-default-focus]")) FC.removeAttribute("data-pad-default-focus");
                  for (const FC of CC.querySelectorAll("[data-pad-hint-bar-avoid]")) FC.removeAttribute("data-pad-hint-bar-avoid");
                  FC.setAttribute("data-pad-default-focus", ""), wy(FC, CC).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return CC
              },
              close: null,
              memoryKey: null
            })
          })),
          FC = document.documentElement,
          zC = gC.h.onFrame((() => {
            const CC = (0, MC.j)() ? (0, QI.d)() : null,
              zC = !!CC && (IC = CC.layer, zy.has(IC.id));
            var IC;
            FC.classList.contains(Fy) !== zC && FC.classList.toggle(Fy, zC)
          }));
        return () => {
          for (const FC of CC) FC();
          zC(), FC.classList.remove(Fy)
        }
      };
    var gy = zC(1985);
    const yy = "PadLargePointer",
      ky = () => {
        (0, EC.useEffect)((() => {
          const CC = (0, JC.m)(document.body),
            FC = bw.install(),
            zC = jg.install(),
            IC = cy();
          return () => {
            CC(), FC(), zC(), IC()
          }
        }), []);
        const {
          largePointer: CC
        } = (0, nC.u)(), FC = (0, Pg.C)() && CC;
        return (0, EC.useEffect)((() => {
          if (FC) return document.documentElement.classList.add(yy), () => {
            document.documentElement.classList.remove(yy)
          }
        }), [FC]), (0, yC.createPortal)((0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)(ug, {}), (0, uC.jsx)(rg, {}), (0, uC.jsx)(og, {})]
        }), (0, gy.h)())
      };
    var Gy = zC(13870),
      vy = zC(13899),
      py = zC(13882);
    zC(13930);
    const ny = (CC, FC) => {
        const [zC, IC] = (0, EC.useState)(!1), [wC, cC] = (0, EC.useState)(null), gC = (0, EC.useRef)(null), yC = (0, EC.useCallback)((CC => {
          gC.current = CC, cC(CC)
        }), []), kC = (0, EC.useCallback)((() => {
          IC(!1), yC(null)
        }), [yC]), vC = (0, EC.useCallback)((() => {
          IC(!0)
        }), []), pC = (0, EC.useCallback)(((CC, FC) => {
          yC((0, py.F)(CC, FC, gC.current))
        }), [yC]);
        return (0, EC.useLayoutEffect)((() => (FC(zC), (0, Wg.w)(CC, zC), GC.k.sp(Wg.m), () => {
          FC(!1), (0, Wg.w)(CC, !1), GC.k.sp(Wg.m)
        })), [zC, CC, FC]), (0, Yw.d)("appManagerUpdated|activeInputDevice", (CC => {
          "gamepad" !== CC && kC()
        })), (0, Yw.d)("appManagerUpdated|gameState", (CC => {
          "inGame" !== CC && kC()
        })), (0, Yw.d)("appManagerUpdated|menuStack", (() => {
          (0, Vz.q)() && kC()
        })), {
          open: zC,
          picked: wC,
          pickedRef: gC,
          show: vC,
          aim: pC,
          close: kC
        }
      },
      My = CC => {
        let {
          className: FC,
          slotCount: zC,
          picked: IC,
          slotLabel: wC,
          renderSlot: cC,
          centre: gC,
          maskedSlot: yC
        } = CC;
        const kC = Array.from({
          length: zC
        }, ((CC, FC) => FC));
        return (0, uC.jsx)("div", {
          className: DC()("EmoteWheelOverlay PadRadialWheel", FC),
          children: (0, uC.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * py.o + "rem",
              height: 2 * py.o + "rem"
            },
            children: [(0, uC.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${py.k} ${py.k}`,
              children: [kC.map((CC => (0, uC.jsx)("path", {
                d: (0, py.p)(CC, zC, py.d, py.g, py.j),
                className: DC()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: CC === IC
                }),
                "aria-label": wC(CC),
                "data-replay-mask-text": (null === yC || void 0 === yC ? void 0 : yC(CC)) || void 0
              }, CC))), (0, uC.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: py.d,
                cy: py.d,
                r: py.j
              }), (0, uC.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: py.d,
                cy: py.d,
                r: py.g
              }), null !== IC && (0, uC.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, py.p)(IC, zC, py.d, py.g, py.j)
              })]
            }), kC.map((CC => {
              const FC = (0, py.x)(CC, zC);
              return (0, uC.jsx)("div", {
                className: DC()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: CC === IC
                }),
                style: {
                  left: `calc(50% + ${py.c*Math.cos(FC)}rem)`,
                  top: `calc(50% + ${py.c*Math.sin(FC)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === yC || void 0 === yC ? void 0 : yC(CC)) || void 0,
                children: cC(CC)
              }, CC)
            })), (0, uC.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: gC
            })]
          })
        })
      },
      Ny = sc.g.length,
      iy = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = ny("chat", oz.o), zC = (0, kg.k)(), IC = (0, kg.j)(), cC = CC => void 0 !== IC[sc.g[CC]];
        return (0, Yw.d)(oz.n, (() => {
          FC.open || (0, Gy.h)() || (0, vy.q)() || "inGame" !== kC.b.get("gameState") || (0, Vz.q)() || !(0, rz.e)() || FC.show()
        })), (0, Yw.d)(oz.e, (CC => {
          FC.open && FC.aim(CC, Ny)
        })), (0, Yw.d)(oz.l, (() => {
          var CC;
          if (!FC.open) return;
          const IC = FC.pickedRef.current;
          null !== IC ? sc.k.claim(performance.now()) && (FC.close(), null === (CC = (0, rz.e)()) || void 0 === CC || CC.sendLine(zC[IC])) : FC.close()
        })), (0, Yw.d)(oz.i, FC.close), FC.open ? (0, uC.jsx)(My, {
          className: "QuickChatWheel",
          slotCount: Ny,
          picked: FC.picked,
          slotLabel: CC => zC[CC],
          renderSlot: CC => zC[CC],
          maskedSlot: cC,
          centre: null === FC.picked ? CC("controller:quickChatPick") : (0, uC.jsx)("span", {
            "data-replay-mask-text": cC(FC.picked) || void 0,
            children: zC[FC.picked]
          })
        }) : null
      },
      ty = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = ny("actionButton", vy.u), [zC, IC] = (0, EC.useState)([]);
        if ((0, Yw.d)(vy.n, (CC => {
            FC.open || (0, Gy.h)() || (0, oz.c)() || "inGame" !== kC.b.get("gameState") || (0, Vz.q)() || (IC(CC), FC.show())
          })), (0, Yw.d)(vy.d, (CC => {
            FC.open && FC.aim(CC, zC.length)
          })), (0, Yw.d)(vy.k, (() => {
            if (!FC.open) return;
            const CC = FC.pickedRef.current;
            FC.close(), null !== CC && GC.k.sp(vy.p, zC[CC])
          })), (0, Yw.d)(vy.h, FC.close), !FC.open) return null;
        const cC = null !== FC.picked ? zC[FC.picked] : null;
        return (0, uC.jsx)(My, {
          className: "ActionWheel",
          slotCount: zC.length,
          picked: FC.picked,
          slotLabel: FC => {
            const IC = zC[FC];
            return "reload" === IC.kind ? CC("controller:gameplayReload") : "customButton" === IC.kind ? IC.description || IC.icon : "touchButton" === IC.kind && "string" === typeof IC.label ? IC.label : ""
          },
          renderSlot: CC => (0, uC.jsx)(wc, {
            action: zC[CC]
          }),
          centre: cC ? (0, uC.jsx)(wc, {
            action: cC
          }) : CC("controller:actionWheelPick")
        })
      };
    var Jy = zC(119);
    const fy = () => ((0, EC.useEffect)((() => {
        var CC, FC;
        const zC = (0, JC.m)(document.getElementById("root")),
          IC = (0, MC.h)(),
          wC = hw(),
          cC = sw(),
          yC = gC.h.onFrame(((CC, FC, zC) => {
            const IC = (0, MC.l)(CC, zC);
            pC.c.dispatch(CC, FC, IC)
          }));
        let vC = null !== (CC = null === (FC = gC.h.getActivePad()) || void 0 === FC ? void 0 : FC.family) && void 0 !== CC ? CC : null;
        const NC = gC.h.onActivePadChanged((CC => {
            var FC, zC;
            (pC.c.reset(), (0, MC.s)(), GC.k.sp(gC.e, CC), (null !== (FC = null === CC || void 0 === CC ? void 0 : CC.family) && void 0 !== FC ? FC : null) !== vC) && (vC = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.family) && void 0 !== zC ? zC : null, GC.k.sp(nC.c, (0, nC.k)()));
            !CC && (0, MC.j)() && (0, MC.t)(kC.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          iC = () => {
            "visible" !== document.visibilityState && pC.c.clear()
          },
          tC = () => {
            pC.c.clear()
          };
        document.addEventListener("visibilitychange", iC), window.addEventListener("blur", tC), gC.h.start(), (0, Tw.j)();
        const fC = null;
        return () => {
          zC(), IC(), wC(), cC(), yC(), NC(), document.removeEventListener("visibilitychange", iC), window.removeEventListener("blur", tC), gC.h.stop(), null === fC || void 0 === fC || fC()
        }
      }), []), (0, uC.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, uC.jsx)(pc, {}), (0, uC.jsx)(Uc, {}), (0, uC.jsx)(Sc, {}), (0, uC.jsx)(Ug, {}), (0, uC.jsx)(ky, {}), (0, uC.jsx)(iy, {}), (0, uC.jsx)(ty, {})]
      })),
      Uy = () => Jy.featureFlags.useControllerSupport ? (0, uC.jsx)(fy, {}) : null;
    var Sy = zC(13268),
      Py = zC(13939);
    const Wy = new Set(Tw.h),
      Vy = CC => `${Py.g}${(0,nC.o)()}/${CC}`,
      ay = CC => {
        if (!(0, Py.c)(CC)) return null;
        const [FC, zC] = CC.slice(Py.g.length).split("/");
        return (0, Sy.d)(FC) && Wy.has(zC) ? (0, Tw.f)(FC, zC) : null
      };
    var Hy = zC(13946);
    const Ry = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, MC.x)(), {
          gameState: zC,
          isUiHidden: IC
        } = (0, kC.q)(["gameState", "isUiHidden"]), {
          hideButtonHints: cC,
          sneakMode: gC
        } = (0, nC.u)(), [yC, GC] = (0, EC.useState)(Hy.d);
        return (0, Yw.d)(vc.r, GC), FC && !IC && "inGame" === zC && yC ? (0, uC.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!cC && (0, uC.jsx)(zc, {
            glyph: (0, vC.h)("toggle" === gC ? "sneak" : "sneakToggle")
          }), (0, uC.jsx)("span", {
            children: CC("controller:gameplaySneaking")
          })]
        }) : null
      },
      Oy = 12,
      by = function(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const cC = CC.left + CC.width / 2,
          gC = Math.max(Oy, zC.width - Oy - FC.width),
          yC = Math.min(Math.max(cC - FC.width / 2, Oy), gC),
          kC = zC.height - IC;
        let GC = 0,
          vC = kC;
        if (wC) {
          const CC = Math.max(0, wC.top),
            IC = Math.min(kC, wC.bottom);
          IC - CC >= Math.max(zC.height / 2, FC.height + 24) && (GC = CC, vC = IC)
        }
        const pC = CC.top + CC.height / 2 < (GC + vC) / 2 ? vC - Oy - FC.height : GC + Oy;
        return {
          left: yC,
          top: Math.max(Oy, pC)
        }
      },
      xy = CC => {
        let {
          trigger: FC,
          className: zC,
          children: IC
        } = CC;
        const wC = (0, EC.useRef)(null);
        return (0, EC.useEffect)((() => {
          let CC = 0;
          const zC = (0, ZC.h)(FC, "y"),
            IC = () => {
              CC = requestAnimationFrame(IC);
              const cC = wC.current;
              if (!cC || null === FC || void 0 === FC || !FC.isConnected) return;
              const {
                left: gC,
                top: yC
              } = by(FC.getBoundingClientRect(), {
                width: cC.offsetWidth,
                height: cC.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(bg)) || 0, null !== zC && void 0 !== zC && zC.isConnected ? zC.getBoundingClientRect() : null);
              cC.style.transform = `translate3d(${Math.round(gC)}px, ${Math.round(yC)}px, 0)`, cC.style.visibility = "visible"
            };
          return IC(), () => {
            cancelAnimationFrame(CC)
          }
        }), [FC]), (0, uC.jsx)("div", {
          ref: wC,
          className: zC,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: IC
        })
      };
    var Zy = zC(1918),
      Ey = zC(13952),
      Qy = zC(1992),
      Dy = zC(2808),
      uy = zC(5141),
      qy = zC(13956),
      dy = zC(13964);
    const hy = CC => {
        let {
          hasShop: FC,
          hasTasksOrLeaderboards: zC,
          canInvite: IC
        } = CC;
        const wC = [];
        return FC && wC.push("shop"), zC && wC.push("tasks"), IC && wC.push("invite"), wC.push("leave"), wC
      },
      Ty = {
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
      By = CC => {
        switch (CC) {
          case "shop":
            return GC.k.sp(dy.m), void az.f.openPage(Wz.v.SHOP);
          case "tasks":
            return void az.f.toggleDialog("retentionFeatures");
          case "invite":
            return void(0, uy.k)();
          case "leave":
            return void(0, qy.c)()
        }
      },
      Xy = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, MC.x)(), zC = (0, Ey.b)(), IC = (0, tc.l)("_tasks"), cC = (0, tc.l)("_availableLeaderboards"), gC = (0, Dy.j)("connectedGame", uy.b);
        if (!FC) return null;
        const yC = hy({
          hasShop: zC,
          hasTasksOrLeaderboards: !(!IC && !cC),
          canInvite: gC
        });
        return (0, uC.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: yC.map((FC => {
            const {
              icon: zC,
              labelKey: IC
            } = Ty[FC], wC = "leave" === FC ? Qy.V : Qy.h;
            return (0, uC.jsx)(wC, {
              className: "PadLobbyShortcut",
              onClick: () => {
                By(FC)
              },
              children: (0, uC.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, uC.jsx)(Zy.d, {
                  name: zC
                }), (0, uC.jsx)("span", {
                  children: CC(IC)
                })]
              })
            }, FC)
          }))
        })
      };
    var my = zC(2722);
    const Ly = NC.z,
      ly = ["forward", "backward", "left", "right", "sprint"],
      ey = (CC, FC, zC) => {
        const IC = Object.keys(FC).filter((IC => !zC.has(IC) && FC[IC].includes(CC)));
        return IC.length > 0 && IC.every((CC => ly.includes(CC)))
      },
      sy = CC => CC.ctrlKey || CC.altKey || "Alt" === CC.key || "ArrowUp" === CC.key || "ArrowDown" === CC.key || "Tab" === CC.code || "/" === CC.key || "Slash" === CC.code;
    class jy {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(NC.S).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(CC) {
        this.armed = CC
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || FC ? !CC.repeat && this.swallowedKeys.delete(CC.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(CC.code),
          continues: !1
        } : "Escape" === CC.key || CC.repeat && !this.swallowedKeys.has(CC.code) ? {
          swallow: !1,
          continues: !1
        } : zC ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(CC.code), {
          swallow: !0,
          continues: (0, MC.i)(CC)
        })
      }
      onKeyUp(CC) {
        return this.swallowedKeys.delete(CC.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const wC = (0, NC.q)(CC.values, this.previousHeld),
          cC = null === zC ? -1 : (0, NC.l)(zC),
          gC = cC >= 0 && wC[cC] && !this.previousHeld[cC],
          yC = wC.some(((CC, FC) => CC && !this.previousHeld[FC] && FC !== cC)),
          kC = Math.hypot(CC.leftStick.x, CC.leftStick.y) >= Ly,
          GC = Math.hypot(CC.rightStick.x, CC.rightStick.y) >= Ly,
          vC = kC && !this.leftStickWasPressed || GC && !this.rightStickWasPressed;
        this.previousHeld = wC, this.leftStickWasPressed = kC, this.rightStickWasPressed = GC;
        let pC = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, pC = !0);
        const nC = !FC && gC && !IC,
          MC = !nC && this.armed && !FC && (yC || vC);
        return (nC || MC) && (this.consumeNextFrame = !0, this.consumeAfterContinue = MC, pC = !0), {
          continues: MC,
          back: nC,
          consumeHeld: pC
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Ky = new Set([...my.k, ...my.J]),
      Yy = (CC, FC, zC) => {
        const IC = new jy,
          wC = CC => {
            if (!CC.isTrusted) return;
            const {
              swallow: zC,
              continues: wC
            } = IC.onKeyDown(CC, !(0, MC.C)(CC) || (0, xw.e)() || (0, Vz.q)(), (cC = CC.code, ey(cC, my.B, Ky)));
            var cC;
            zC && (CC.stopImmediatePropagation(), sy(CC) && CC.preventDefault()), wC && ((0, MC.t)("keyboardMouse"), FC())
          },
          cC = CC => {
            CC.isTrusted && IC.onKeyUp(CC) && (CC.stopImmediatePropagation(), sy(CC) && CC.preventDefault())
          },
          yC = () => {
            IC.forgetKeys()
          };
        window.addEventListener("keydown", wC, !0), window.addEventListener("keyup", cC, !0), window.addEventListener("blur", yC);
        const kC = gC.h.onFrame((CC => {
            const wC = pC.c.getActiveConsumerName(),
              cC = zC(),
              gC = cC ? (0, vC.h)("menuBack") : null,
              yC = null !== wC && "gameplay" !== wC,
              {
                continues: kC,
                back: GC,
                consumeHeld: NC
              } = IC.onPadFrame(CC, yC, gC, (0, MC.k)(CC));
            if (NC) {
              const CC = (0, nC.k)().swapSticks ? "right" : "left";
              pC.c.consumeAllHeld(IC.consumeLeavesMoveStick() ? CC : null)
            }
            GC ? null === cC || void 0 === cC || cC() : kC && FC()
          })),
          GC = (0, xw.h)(`pressToContinue:${CC}`, (() => IC.blocksGameplay()));
        return {
          setArmed: CC => {
            IC.setArmed(CC)
          },
          dispose: () => {
            window.removeEventListener("keydown", wC, !0), window.removeEventListener("keyup", cC, !0), window.removeEventListener("blur", yC), kC(), GC()
          }
        }
      };
    var ry = zC(11421),
      Ay = zC(7245),
      oy = zC(6171),
      Ck = zC(13271);
    const Fk = CC => {
        let {
          text: FC
        } = CC;
        return (0, uC.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: FC
        })
      },
      zk = CC => {
        let {
          label: FC,
          hint: zC,
          options: IC,
          value: cC,
          onChange: gC
        } = CC;
        const {
          t: yC
        } = (0, wC.D)();
        return (0, uC.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, uC.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, uC.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, uC.jsx)("div", {
                className: "SliderText",
                children: FC
              }), zC && (0, uC.jsx)("div", {
                className: "ControllerSettingsHint",
                children: zC
              })]
            }), (0, uC.jsx)(oy.d, {
              options: IC.map((CC => ({
                label: "label" in CC ? CC.label : yC(CC.labelKey),
                value: CC.value
              }))),
              value: cC,
              onChange: CC => {
                gC(CC.value)
              }
            })]
          })
        })
      },
      Ik = CC => {
        let {
          settingKey: FC,
          label: zC,
          range: IC,
          format: wC
        } = CC;
        const cC = (0, nC.u)();
        return (0, uC.jsx)(ry.i, {
          name: zC,
          min: IC.min,
          max: IC.max,
          step: IC.step,
          padStep: IC.step,
          initValue: cC[FC],
          format: wC,
          onChange: CC => {
            (0, nC.q)({
              [FC]: (0, Ck.x)(CC, IC)
            })
          }
        })
      };
    var wk = zC(13972),
      ck = zC(13981);
    const gk = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      yk = CC => CC instanceof DOMException && ("SecurityError" === CC.name || "NotAllowedError" === CC.name),
      kk = CC => {
        const [FC] = [...CC.controllers].sort(((CC, FC) => ck.n[CC] - ck.n[FC]));
        return ck.m[FC]
      },
      Gk = CC => {
        (0, wk.d)().allowPhoneMotion().catch((FC => {
          CC && yk(FC) ? CC() : console.warn("Could not enable the motion sensor", FC)
        }))
      },
      vk = CC => {
        let {
          status: FC
        } = CC;
        const {
          t: zC
        } = (0, wC.D)(), [IC, cC] = (0, EC.useState)(null), gC = `${FC.controllers.join(",")}|${FC.phoneMotion}`;
        (0, EC.useEffect)((() => {
          cC(null)
        }), [gC]);
        const yC = () => {
          (0, wk.d)().connectController().then((CC => {
            cC(CC > 0 ? "openFailed" : null)
          })).catch((CC => {
            yk(CC) ? cC("needsClick") : console.warn("Could not connect motion controller", CC)
          }))
        };
        if (FC.hidSupported) {
          let CC = zC("controller:settingsGyroConnectHint");
          return "needsClick" === IC ? CC = zC("controller:settingsGyroConnectNeedsClick") : "openFailed" === IC ? CC = zC("controller:settingsGyroOpenFailed") : FC.controllers.length > 0 && (CC = zC("controller:settingsGyroConnected", {
            name: kk(FC)
          })), (0, uC.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, uC.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, uC.jsx)("div", {
                className: "ControllerSettingsHint",
                children: CC
              }), (0, uC.jsx)(Qy.h, {
                onClick: yC,
                children: zC("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === FC.phoneMotion) return (0, uC.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, uC.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === IC && (0, uC.jsx)("div", {
              className: "ControllerSettingsHint",
              children: zC("controller:settingsGyroAllowNeedsTap")
            }), (0, uC.jsx)(Qy.h, {
              onClick: () => {
                Gk((() => {
                  cC("needsTap")
                }))
              },
              children: zC("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const kC = "denied" === (GC = FC.phoneMotion) && (0, Jy.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : gk[GC];
        var GC;
        return kC ? (0, uC.jsx)("div", {
          className: "ControllerSettingsHint",
          children: zC(kC)
        }) : null
      },
      pk = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, nC.u)(), zC = (0, wk.f)(), IC = (0, MC.B)(), cC = !zC.hidSupported && zC.phoneSupported && !zC.padConnected, gC = (zC.hidSupported || zC.phoneSupported) && !cC, yC = (0, vC.h)("pause");
        return (0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)(Fk, {
            text: CC("controller:settingsGyro")
          }), cC && (0, uC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsGyroPhoneNeedsController")
          }), !gC && !cC && (0, uC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC(zC.hidBlocked || zC.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), gC && (0, uC.jsx)(ry.d, {
            label: CC(zC.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: FC.gyroAiming,
            onClick: CC => {
              var FC, zC;
              (0, nC.q)({
                gyroAiming: CC
              });
              const IC = null === (FC = null === (zC = navigator.userActivation) || void 0 === zC ? void 0 : zC.isActive) || void 0 === FC || FC;
              if (!CC || !IC) return;
              const wC = (0, wk.d)(),
                cC = wC.getStatus();
              cC.hidSupported ? wC.connectControllerIfNoneGranted().catch((CC => {
                console.warn("Motion controller picker unavailable", CC)
              })) : "needsPermission" === cC.phoneMotion && Gk()
            },
            circleInfoText: CC(zC.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), gC && zC.hidSupported && (0, uC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsGyroSteamHint")
          }), gC && FC.gyroAiming && (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsx)(vk, {
              status: zC
            }), (0, uC.jsx)(Ik, {
              settingKey: "gyroSensitivity",
              label: CC("controller:settingsGyroSensitivity"),
              range: Ck.S,
              format: Ck.N
            }), (0, uC.jsx)(zk, {
              label: CC("controller:settingsGyroActivation"),
              hint: "aiming" === FC.gyroActivation && (0, uC.jsx)(Ay.d, {
                text: CC("controller:settingsGyroAimingHint", {
                  button: Ay.g
                }),
                glyph: (0, vC.h)("use")
              }),
              options: Ck.Q,
              value: FC.gyroActivation,
              onChange: CC => {
                (0, nC.q)({
                  gyroActivation: CC
                })
              }
            }), "button" === FC.gyroActivation && (0, uC.jsx)(zk, {
              label: CC("controller:settingsGyroButton"),
              hint: CC("controller:settingsGyroButtonHint"),
              options: Ck.q.filter((CC => CC !== yC || CC === FC.gyroButton)).map((CC => ({
                label: Fc(IC, CC),
                value: CC
              }))),
              value: FC.gyroButton,
              onChange: CC => {
                (0, nC.q)({
                  gyroButton: CC
                })
              }
            })]
          })]
        })
      };
    var nk = zC(2251);
    const Mk = () => {
      const {
        t: CC
      } = (0, wC.D)(), FC = (0, nC.u)(), zC = (0, MC.B)();
      return (0, uC.jsxs)(uC.Fragment, {
        children: [(0, uC.jsx)(Fk, {
          text: CC("controller:settingsAccessibility")
        }), (0, uC.jsx)(ry.d, {
          label: CC("controller:settingsSwapConfirmBack"),
          checked: (0, vC.G)(FC.swapConfirmBack, zC),
          onClick: CC => {
            (0, nC.q)({
              swapConfirmBack: CC === (0, vC.G)(null, zC) ? null : CC
            }), nk.f.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: CC("controller:settingsSwapConfirmBackInfo")
        }), (0, uC.jsx)(zk, {
          label: CC("controller:settingsButtonRepeat"),
          hint: CC("controller:settingsButtonRepeatHint"),
          options: Ck.n,
          value: FC.buttonRepeat,
          onChange: CC => {
            (0, nC.q)({
              buttonRepeat: CC
            })
          }
        }), (0, uC.jsx)(zk, {
          label: CC("controller:settingsTapHoldTime"),
          hint: CC("controller:settingsTapHoldTimeHint"),
          options: Ck.qb,
          value: FC.tapHoldTime,
          onChange: CC => {
            (0, nC.q)({
              tapHoldTime: CC
            })
          }
        }), (0, uC.jsx)(zk, {
          label: CC("controller:settingsEmoteButton"),
          hint: CC("wheel" === FC.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Ck.H,
          value: FC.emoteButton,
          onChange: CC => {
            (0, nC.q)({
              emoteButton: CC
            })
          }
        }), (0, uC.jsx)(zk, {
          label: CC("controller:settingsAttackMode"),
          hint: CC("toggle" === FC.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Ck.m,
          value: FC.attackMode,
          onChange: CC => {
            (0, nC.q)({
              attackMode: CC
            })
          }
        }), (0, uC.jsx)(ry.d, {
          label: CC("controller:settingsLargePointer"),
          checked: FC.largePointer,
          onClick: CC => {
            (0, nC.q)({
              largePointer: CC
            })
          },
          circleInfoText: CC("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Nk = zC(13988);
    const ik = new class {
        constructor(CC) {
          this.router = CC, this.current = null
        }
        claim(CC, FC) {
          const zC = this.current;
          zC && (this.current = null, zC.release(), zC.onTakenOver());
          const IC = this.router.register({
              ...CC,
              name: "capture"
            }),
            wC = {
              release: IC,
              onTakenOver: FC
            };
          return this.current = wC, () => {
            this.current === wC && (this.current = null), IC()
          }
        }
      }(pC.c),
      tk = CC => {
        (0, EC.useEffect)((() => {
          if (!CC) return;
          const FC = CC();
          let zC = !1;
          const IC = () => {
              zC || (zC = !0, FC.onEnd())
            },
            wC = ik.claim({
              isActive: () => !zC,
              onFrame: CC => {
                FC.onFrame(CC, IC)
              }
            }, IC),
            cC = void 0 === FC.timeoutMs ? void 0 : window.setTimeout(IC, FC.timeoutMs),
            gC = CC => {
              "Escape" === CC.key && (CC.preventDefault(), CC.stopPropagation(), IC())
            };
          return window.addEventListener("keydown", gC, !0), () => {
            zC = !0, wC(), window.clearTimeout(cC), window.removeEventListener("keydown", gC, !0)
          }
        }), [CC])
      },
      Jk = CC => {
        let {
          row: FC,
          capturing: zC,
          onCapture: IC,
          holdFillRef: cC,
          onRebind: gC,
          swapped: yC
        } = CC;
        const {
          t: kC
        } = (0, wC.D)();
        if ("fixed" === FC.kind) return (0, uC.jsx)(vg.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, uC.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, uC.jsx)("div", {
              className: "ControlName",
              children: kC(FC.labelKey)
            }), (0, uC.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, uC.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, uC.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, uC.jsx)(zc, {
                    glyph: "move" === FC.stick ? (0, vC.t)() : (0, vC.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: GC
        } = FC, pC = (0, vC.h)(GC), nC = (0, vC.l)(GC), MC = pC !== nC && (0, vC.c)(GC, nC);
        return (0, uC.jsxs)(vg.d, {
          level: 2,
          surface: "panel",
          className: DC()("ControlRow PadControlRow", {
            Capturing: zC
          }),
          children: [(0, uC.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, uC.jsx)("div", {
              className: "ControlName",
              children: kC(Ck.h[GC])
            }), (0, uC.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!zC && (0, uC.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, uC.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    IC(GC)
                  },
                  children: (0, uC.jsx)(zc, {
                    glyph: pC
                  })
                }), MC && (0, uC.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: kC("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    gC(GC, nC)
                  },
                  children: (0, uC.jsx)(Zy.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), zC && (0, uC.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, uC.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, uC.jsx)("span", {
                    children: kC("controller:settingsCapturePrompt")
                  }), (0, uC.jsx)("div", {
                    ref: cC,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, uC.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    IC(null)
                  },
                  children: "\xd7"
                })]
              }), zC && (0, uC.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, uC.jsx)(Ay.d, {
                  text: kC((0, vC.c)(GC, (0, vC.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Ay.g
                  }),
                  glyph: (0, vC.h)("menuBack")
                })
              })]
            })]
          }), yC.map((CC => (0, uC.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, uC.jsx)(Ay.d, {
              text: kC("controller:settingsSwapNotice", {
                action: kC(Ck.h[CC]),
                button: Ay.g
              }),
              glyph: (0, vC.h)(CC)
            })
          }, CC))), zC && (0, uC.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Ck.u}ms`
            }
          })]
        })
      },
      fk = (CC, FC) => {
        const [zC, IC] = (0, EC.useState)(null), wC = (0, EC.useMemo)((() => zC ? () => {
          const wC = (0, vC.h)("menuBack"),
            cC = new Ck.b(wC, (0, vC.h)("menuConfirm"), (CC => (0, vC.c)(zC, CC)));
          return {
            onFrame: (IC, gC) => {
              var yC;
              const kC = IC.frame.timestampMs,
                GC = cC.update({
                  ...IC,
                  isDown: CC => (0, NC.G)(IC.frame.values, CC)
                }, kC);
              null === (yC = CC.current) || void 0 === yC || yC.style.setProperty("width", 100 * cC.getBindHoldProgress(kC) + "%"), GC && ("bind" === GC.kind ? (pC.c.consumeButton(GC.button), FC(zC, GC.button)) : pC.c.consumeButton(wC), gC())
            },
            onEnd: () => {
              IC(null)
            },
            timeoutMs: Ck.u
          }
        } : null), [zC, CC, FC]);
        return tk(wC), [zC, IC]
      },
      Uk = [],
      Sk = CC => {
        let {
          layoutSetting: FC
        } = CC;
        const {
          t: zC
        } = (0, wC.D)(), IC = (0, nC.u)();
        (0, MC.B)();
        const cC = (0, EC.useRef)(null),
          [gC, yC] = (0, EC.useState)(null),
          kC = (0, EC.useCallback)(((CC, FC) => {
            const zC = (0, nC.k)().bindings;
            (0, vC.B)(CC, FC);
            const IC = (0, vC.w)(zC, CC);
            yC(IC.length > 0 ? {
              action: CC,
              swapped: IC
            } : null)
          }), []),
          [GC, pC] = fk(cC, kC),
          NC = CC => {
            CC && yC(null), pC(CC)
          };
        (0, EC.useEffect)((() => {
          if (!gC) return;
          const CC = window.setTimeout((() => {
            yC(null)
          }), Ck.nb);
          return () => {
            window.clearTimeout(CC)
          }
        }), [gC]);
        const iC = !IC.swapSticks && 0 === Object.keys(IC.bindings).length;
        return (0, uC.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, uC.jsx)("div", {
            className: "SliderText",
            children: zC("controller:settingsRemap")
          }), (0, uC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: zC("controller:settingsRemapHint")
          }), (0, uC.jsx)(Qy.V, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: iC,
            onClick: () => {
              NC(null), yC(null), (0, vC.C)()
            },
            children: zC("controller:settingsResetAll")
          }), FC, Ck.fb.map(((CC, FC) => (0, uC.jsx)(Nk.e, {
            title: zC(CC.titleKey),
            defaultOpen: 0 === FC,
            children: CC.rows.map((CC => (0, uC.jsx)(Jk, {
              row: CC,
              capturing: "action" === CC.kind && CC.action === GC,
              onCapture: NC,
              holdFillRef: cC,
              onRebind: kC,
              swapped: "action" === CC.kind && (null === gC || void 0 === gC ? void 0 : gC.action) === CC.action ? gC.swapped : Uk
            }, "action" === CC.kind ? CC.action : CC.labelKey)))
          }, CC.titleKey)))]
        })
      },
      Pk = () => {
        const [CC, FC] = (0, EC.useState)((() => gC.h.getActivePad()));
        return (0, Yw.d)(gC.e, (() => {
          FC(gC.h.getActivePad())
        })), CC
      },
      Wk = CC => {
        let {
          deadzone: FC,
          dotRef: zC,
          labelKey: IC
        } = CC;
        const {
          t: cC
        } = (0, wC.D)();
        return (0, uC.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, uC.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, uC.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * FC + "%",
                height: 100 * FC + "%"
              }
            }), (0, uC.jsx)("div", {
              ref: zC,
              className: "ControllerTesterDot"
            })]
          }), (0, uC.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: cC(IC)
          })]
        })
      },
      Vk = (CC, FC, zC, IC) => {
        var wC;
        CC && (CC.style.left = 50 + 50 * Math.max(-1, Math.min(1, FC.x)) + "%", CC.style.top = 50 + 50 * Math.max(-1, Math.min(1, FC.y)) + "%", null === (wC = CC.parentElement) || void 0 === wC || wC.classList.toggle("Active", IC || Math.hypot(FC.x, FC.y) > zC))
      },
      ak = CC => {
        const [FC, zC] = (0, EC.useState)(!1), IC = (0, EC.useMemo)((() => FC ? () => {
          const FC = (0, vC.h)("menuBack"),
            IC = new Ck.f;
          return {
            onFrame: (zC, wC) => {
              var cC;
              const gC = IC.update({
                pressed: zC.wasPressed(FC),
                held: zC.isHeld(FC)
              }, zC.frame.timestampMs);
              null === (cC = CC.current) || void 0 === cC || cC.style.setProperty("width", 100 * gC + "%"), gC >= 1 && (pC.c.consumeButton(FC), wC())
            },
            onEnd: () => {
              zC(!1)
            }
          }
        } : null), [FC, CC]);
        return tk(IC), [FC, zC]
      },
      Hk = CC => {
        const FC = {
            deadzone: CC.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          zC = {
            deadzone: CC.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return CC.swapSticks ? {
          left: zC,
          right: FC
        } : {
          left: FC,
          right: zC
        }
      },
      Rk = () => {
        const {
          t: CC
        } = (0, wC.D)(), FC = Pk(), zC = Hk((0, nC.u)()), IC = (0, EC.useRef)(null), cC = (0, EC.useRef)(null), yC = (0, EC.useRef)([]), kC = (0, EC.useRef)(null), GC = (0, EC.useRef)(null), [pC, MC] = ak(cC);
        (0, EC.useEffect)((() => {
          const CC = CC => {
            for (const zC of NC.U) {
              const FC = (0, NC.l)(zC),
                IC = yC.current[FC];
              if (!IC) continue;
              const wC = CC.values[FC];
              IC.classList.toggle("Pressed", wC >= NC.z), (0, NC.H)(FC) && IC.style.setProperty("--trigger-fill", `${Math.round(100*wC)}%`)
            }
            const FC = Hk((0, nC.k)());
            Vk(kC.current, CC.leftStick, FC.left.deadzone, CC.values[(0, NC.l)("LS")] >= NC.z), Vk(GC.current, CC.rightStick, FC.right.deadzone, CC.values[(0, NC.l)("RS")] >= NC.z)
          };
          return FC || CC((0, NC.w)()), gC.h.onFrame(CC)
        }), [FC]), (0, EC.useEffect)((() => {
          FC || MC(!1)
        }), [FC, MC]), (0, EC.useEffect)((() => {
          var CC;
          pC && (null === (CC = IC.current) || void 0 === CC || CC.scrollIntoView({
            block: "nearest"
          }))
        }), [pC]);
        const iC = Ck.bb.find((CC => CC.value === (null === FC || void 0 === FC ? void 0 : FC.family)));
        return (0, uC.jsxs)("div", {
          ref: IC,
          className: DC()("SettingBox ControllerTester", {
            Testing: pC
          }),
          children: [(0, uC.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, uC.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [FC && (0, uC.jsx)("div", {
                children: CC("controller:settingsTesterFamily", {
                  family: iC ? CC(iC.labelKey) : FC.family
                })
              }), FC && (0, uC.jsx)("div", {
                className: "ControllerTesterPadId",
                children: FC.id
              }), !FC && (0, uC.jsx)("div", {
                children: CC("controller:settingsTesterNoPad")
              })]
            }), (FC || pC) && (0, uC.jsx)(Qy.h, {
              className: "ControllerTesterToggle",
              onClick: () => {
                MC(!pC)
              },
              children: CC(pC ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), FC && !pC && (0, uC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsTesterHint")
          }), pC && (0, uC.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, uC.jsx)(Ay.d, {
              text: CC("controller:settingsTesterTesting", {
                button: Ay.g
              }),
              glyph: (0, vC.h)("menuBack")
            }), (0, uC.jsx)("div", {
              ref: cC,
              className: "ControllerTesterExitFill"
            })]
          }), (0, uC.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, uC.jsx)(Wk, {
              deadzone: zC.left.deadzone,
              dotRef: kC,
              labelKey: zC.left.labelKey
            }), (0, uC.jsx)("div", {
              className: "ControllerTesterButtons",
              children: NC.U.map((CC => {
                const zC = (0, NC.l)(CC);
                return (0, uC.jsx)(vg.d, {
                  level: 2,
                  ref: CC => {
                    yC.current[zC] = CC
                  },
                  className: (0, NC.H)(zC) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, uC.jsx)(zc, {
                    glyph: CC,
                    family: null === FC || void 0 === FC ? void 0 : FC.family
                  })
                }, CC)
              }))
            }), (0, uC.jsx)(Wk, {
              deadzone: zC.right.deadzone,
              dotRef: GC,
              labelKey: zC.right.labelKey
            })]
          })]
        })
      },
      Ok = (0, EC.memo)((function() {
        const {
          t: CC
        } = (0, wC.D)(), FC = (0, nC.u)(), [zC, IC] = (0, EC.useState)(!1);
        return (0, EC.useEffect)((() => {
          if (!zC) return;
          const CC = window.setTimeout((() => {
            IC(!1)
          }), Ck.nb);
          return () => {
            window.clearTimeout(CC)
          }
        }), [zC]), (0, uC.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, uC.jsx)(Fk, {
            text: CC("controller:settingsLook")
          }), (0, uC.jsx)(Ik, {
            settingKey: "lookSensitivityX",
            label: CC("controller:settingsLookSensitivityX"),
            range: Ck.ib,
            format: Ck.P
          }), (0, uC.jsx)(Ik, {
            settingKey: "lookSensitivityY",
            label: CC("controller:settingsLookSensitivityY"),
            range: Ck.ib,
            format: Ck.P
          }), (0, uC.jsx)(Ik, {
            settingKey: "aimLookSensitivity",
            label: CC("controller:settingsAimLookSensitivity"),
            range: Ck.k,
            format: Ck.P
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsLookCurve"),
            hint: CC("controller:settingsLookCurveHint"),
            options: Ck.Z,
            value: FC.lookCurve,
            onChange: CC => {
              (0, nC.q)({
                lookCurve: CC
              })
            }
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsInvertLookX"),
            checked: FC.invertLookX,
            onClick: CC => {
              (0, nC.q)({
                invertLookX: CC
              })
            }
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsInvertLookY"),
            checked: FC.invertLookY,
            onClick: CC => {
              (0, nC.q)({
                invertLookY: CC
              })
            }
          }), (0, uC.jsx)(Ik, {
            settingKey: "lookDeadzone",
            label: CC("controller:settingsLookDeadzone"),
            range: Ck.F,
            format: Ck.L
          }), (0, uC.jsx)(pk, {}), (0, uC.jsx)(Fk, {
            text: CC("controller:settingsMovement")
          }), (0, uC.jsx)(Ik, {
            settingKey: "moveDeadzone",
            label: CC("controller:settingsMoveDeadzone"),
            range: Ck.F,
            format: Ck.L
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsAutoSprint"),
            checked: FC.autoSprint,
            onClick: CC => {
              (0, nC.q)({
                autoSprint: CC
              })
            },
            circleInfoText: CC("controller:settingsAutoSprintInfo")
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsSneak"),
            options: Ck.lb,
            value: FC.sneakMode,
            onChange: CC => {
              (0, nC.q)({
                sneakMode: CC
              })
            }
          }), (0, uC.jsx)(Fk, {
            text: CC("controller:settingsButtons")
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsPromptFamily"),
            options: Ck.bb,
            value: FC.promptFamily,
            onChange: CC => {
              (0, nC.q)({
                promptFamily: CC
              })
            }
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsHideButtonHints"),
            checked: FC.hideButtonHints,
            onClick: CC => {
              (0, nC.q)({
                hideButtonHints: CC
              })
            }
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsVibration"),
            checked: FC.vibration,
            onClick: CC => {
              (0, nC.q)({
                vibration: CC
              }), CC && dw("preview")
            }
          }), (0, uC.jsx)(Ik, {
            settingKey: "cursorSpeed",
            label: CC("controller:settingsCursorSpeed"),
            range: Ck.B,
            format: Ck.P
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsCursorMagnetism"),
            checked: FC.cursorMagnetism,
            onClick: CC => {
              (0, nC.q)({
                cursorMagnetism: CC
              })
            }
          }), (0, uC.jsx)(ry.d, {
            label: CC("controller:settingsMenuBackToCategories"),
            checked: FC.menuBackToCategories,
            onClick: CC => {
              (0, nC.q)({
                menuBackToCategories: CC
              })
            }
          }), (0, uC.jsx)(Sk, {
            layoutSetting: (0, uC.jsxs)(uC.Fragment, {
              children: [vC.e.map((zC => (0, uC.jsx)(ry.d, {
                label: CC(Ck.V[zC]),
                checked: (0, vC.A)(zC, FC),
                onClick: CC => {
                  IC(!(0, vC.I)(zC, CC))
                }
              }, zC))), zC && (0, uC.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: CC("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, uC.jsx)(Mk, {}), (0, uC.jsx)(Fk, {
            text: CC("controller:settingsAlternatives")
          }), (0, uC.jsx)("div", {
            className: "ControllerSettingsHint",
            children: CC("controller:settingsAlternativesHint")
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsMenuNavigation"),
            hint: CC("controller:settingsMenuNavigationHint"),
            options: Ck._,
            value: FC.menuNavigation,
            onChange: CC => {
              (0, nC.q)({
                menuNavigation: CC
              })
            }
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsInventoryNavigation"),
            hint: CC("controller:settingsInventoryNavigationHint"),
            options: Ck.U,
            value: FC.inventoryNavigation,
            onChange: CC => {
              (0, nC.q)({
                inventoryNavigation: CC
              })
            }
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsQuickChat"),
            hint: CC("controller:settingsQuickChatHint"),
            options: Ck.eb,
            value: FC.quickChat,
            onChange: CC => {
              (0, nC.q)({
                quickChat: CC
              })
            }
          }), (0, uC.jsx)(zk, {
            label: CC("controller:settingsLeaderboardButton"),
            hint: CC("controller:settingsLeaderboardButtonHint"),
            options: Ck.Y,
            value: FC.leaderboardButton,
            onChange: CC => {
              (0, nC.q)({
                leaderboardButton: CC
              })
            }
          }), (0, uC.jsx)(Fk, {
            text: CC("controller:settingsTester")
          }), (0, uC.jsx)(Rk, {})]
        })
      }));
    (0, wC.e)(IC);
    for (const Qk of (0, cC.r)()) Qk.connected ? gC.h.handleConnectionEvent(Qk) : gC.h.handleDisconnectionEvent(Qk);
    const bk = () => null !== gC.h.getActivePad(),
      xk = () => Jz.getState(),
      Zk = () => Jz.isSteppingSlots(),
      Ek = (CC, FC) => {
        const zC = bw.getFocused();
        bw.isActive() && zC && CC.contains(zC) && bw.setFocus(FC, {
          scroll: !1
        })
      }
  },
  13231: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => GC
    });
    var IC = zC(1959),
      wC = zC(1953);
    const cC = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      gC = "28de",
      yC = new Set(["1205"]),
      kC = (CC, FC) => {
        const zC = (0, IC.b)(CC);
        if ((null === zC || void 0 === zC ? void 0 : zC.vendor) === gC) return yC.has(zC.product) ? "steamdeck" : "xbox";
        if (zC && cC[zC.vendor]) return cC[zC.vendor];
        if ((0, wC.b)(CC)) return "nintendo";
        const kC = `${CC} ${null!==FC&&void 0!==FC?FC:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(kC) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(kC) ? "nintendo" : /steam deck/.test(kC) ? "steamdeck" : "xbox"
      },
      GC = CC => {
        var FC;
        return (null === (FC = (0, IC.b)(CC)) || void 0 === FC ? void 0 : FC.vendor) === gC
      }
  },
  13285: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      d: () => yC
    });
    var IC = zC(13229);
    const wC = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      cC = new Set(["capture", "gameplay"]),
      gC = ["Up", "Down", "Left", "Right"],
      yC = CC => gC.includes(CC),
      kC = .25;
    const GC = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(IC.S).fill(!1), this.previousHeld = new Array(IC.S).fill(!1), this.consumedButtons = new Array(IC.S).fill(!1), this.suppressedReleases = new Array(IC.S).fill(!1), this.wakeOwned = new Array(IC.S).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, IC.w)()
      }
      register(CC) {
        return this.consumers.has(CC.name) && console.warn(`Controller consumer "${CC.name}" registered twice; the newer one replaces it.`), this.consumers.set(CC.name, CC), () => {
          var FC;
          this.consumers.get(CC.name) === CC && (this.activeName === CC.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (FC = this.peek) || void 0 === FC ? void 0 : FC.over) === CC.name && (this.peek = null), this.consumers.delete(CC.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(CC) {
        return this.held[(0, IC.l)(CC)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(IC.S).fill(!1), this.previousHeld = new Array(IC.S).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, IC.w)()
      }
      dispatch(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = CC, this.previousHeld = this.held, this.held = (0, IC.q)(CC.values, this.previousHeld);
        for (let cC = 0; cC < IC.S; cC++) this.suppressedReleases[cC] = !this.held[cC] && this.consumedButtons[cC], this.held[cC] || (this.consumedButtons[cC] = !1), this.wakeOwned[cC] && (this.held[cC] ? (this.consumedButtons[cC] = !0, this.wakeOwned[cC] = !1) : CC.values[cC] < IC.Q && (this.wakeOwned[cC] = !1));
        Math.hypot(CC.leftStick.x, CC.leftStick.y) < kC && (this.leftStickConsumed = !1), Math.hypot(CC.rightStick.x, CC.rightStick.y) < kC && (this.rightStickConsumed = !1);
        const wC = this.pickActive();
        if ((null === wC || void 0 === wC ? void 0 : wC.name) !== this.activeName) {
          var gC, yC, GC, vC, pC, nC;
          const CC = this.activeName,
            FC = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            zC = null !== (gC = null === wC || void 0 === wC || null === (yC = wC.peek) || void 0 === yC ? void 0 : yC.call(wC)) && void 0 !== gC ? gC : null,
            cC = null === CC && !!zC && !(null === (GC = this.consumers.get(zC.over)) || void 0 === GC || !GC.onPeekFrame),
            kC = zC && (zC.over === CC || cC) ? zC : null,
            MC = null !== this.peek && this.peek.over === (null === wC || void 0 === wC ? void 0 : wC.name) ? this.peek : null;
          this.deactivateCurrent(null !== kC, null !== MC), this.activeName = null !== (vC = null === wC || void 0 === wC ? void 0 : wC.name) && void 0 !== vC ? vC : null, null === CC || this.handOffPending || this.consumeAllHeld();
          const NC = null === (pC = null !== kC && void 0 !== kC ? kC : MC) || void 0 === pC ? void 0 : pC.stick;
          "left" === NC && FC.left ? this.leftStickConsumed = !1 : "right" === NC && FC.right && (this.rightStickConsumed = !1), this.peek = kC, wC || null === CC ? wC && (null === (nC = this.idleResume) || void 0 === nC ? void 0 : nC.name) === wC.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: CC,
            left: FC.left && this.leftStickConsumed,
            right: FC.right && this.rightStickConsumed
          }, wC && (this.idleResume = null);
          for (let wC = 0; wC < IC.S; wC++) this.previousHeld[wC] && !this.held[wC] && (this.suppressedReleases[wC] = !0)
        }
        var MC, NC;
        (this.handOffPending = !1, wC) && (zC && !cC.has(wC.name) && this.consumeWakePress(wC), wC.onFrame(this.buildInput(CC, FC, zC)), this.peek && (null === (MC = this.consumers.get(this.peek.over)) || void 0 === MC || null === (NC = MC.onPeekFrame) || void 0 === NC || NC.call(MC, this.buildInput(CC, FC, !1, this.peek.stick))))
      }
      consumeWakePress(CC) {
        for (let wC = 0; wC < IC.S; wC++) {
          var FC, zC;
          const cC = IC.U[wC];
          (null !== (FC = null === (zC = CC.wakePressActs) || void 0 === zC ? void 0 : zC.call(CC, cC)) && void 0 !== FC ? FC : gC.includes(cC)) || (this.held[wC] ? this.consumedButtons[wC] = !0 : this.lastFrame.values[wC] >= IC.M && (this.wakeOwned[wC] = !0))
        }
      }
      pickActive() {
        for (const CC of wC) {
          const FC = this.consumers.get(CC);
          if (FC && FC.isActive()) return FC
        }
        return null
      }
      deactivateCurrent() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var zC, IC, wC, cC;
        this.activeName && (null === (zC = this.consumers.get(this.activeName)) || void 0 === zC || null === (IC = zC.onDeactivate) || void 0 === IC || IC.call(zC, CC));
        this.peek && !FC && (null === (wC = this.consumers.get(this.peek.over)) || void 0 === wC || null === (cC = wC.onDeactivate) || void 0 === cC || cC.call(wC, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let wC = 0; wC < IC.S; wC++) this.held[wC] && (this.consumedButtons[wC] = !0);
        const {
          leftStick: FC,
          rightStick: zC
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== CC && (this.leftStickConsumed || Math.hypot(FC.x, FC.y) >= kC), this.rightStickConsumed = "right" !== CC && (this.rightStickConsumed || Math.hypot(zC.x, zC.y) >= kC)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(CC) {
        const FC = (0, IC.l)(CC);
        this.held[FC] && (this.consumedButtons[FC] = !0)
      }
      buildInput(CC, FC, zC, wC) {
        const cC = this.held,
          gC = this.previousHeld,
          yC = wC ? new Array(IC.S).fill(!0) : [...this.consumedButtons],
          kC = wC ? yC : [...this.suppressedReleases],
          GC = !this.leftStickConsumed && (!wC || "left" === wC),
          vC = !this.rightStickConsumed && (!wC || "right" === wC);
        return {
          frame: CC,
          dtMs: FC,
          isHeld: CC => {
            const FC = (0, IC.l)(CC);
            return cC[FC] && !yC[FC]
          },
          wasPressed: CC => {
            const FC = (0, IC.l)(CC);
            return cC[FC] && !gC[FC] && !yC[FC]
          },
          wasReleased: CC => {
            const FC = (0, IC.l)(CC);
            return !cC[FC] && gC[FC] && !kC[FC]
          },
          value: FC => {
            const zC = (0, IC.l)(FC);
            return yC[zC] ? 0 : CC.values[zC]
          },
          leftStick: GC ? CC.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: vC ? CC.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: zC
        }
      }
    }
  },
  13263: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC.e,
      g: () => nC.h,
      k: () => xC,
      o: () => ZC,
      q: () => EC,
      u: () => QC
    });
    var IC = zC(81),
      wC = zC(1162),
      cC = zC(37),
      gC = zC(1981),
      yC = zC(53),
      kC = zC(13268),
      GC = zC(13229),
      vC = zC(13259),
      pC = zC(13224),
      nC = zC(2739),
      MC = zC(13271);
    const NC = {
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
      iC = "controllerSettings",
      tC = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      JC = ["auto", ...kC.c],
      fC = CC => FC => "number" === typeof FC && Number.isFinite(FC) ? (0, MC.x)(FC, CC) : void 0,
      UC = CC => "boolean" === typeof CC ? CC : void 0,
      SC = CC => FC => (0, wC.h)(CC, FC) ? FC : void 0,
      PC = {
        lookSensitivityX: fC(MC.ib),
        lookSensitivityY: fC(MC.ib),
        aimLookSensitivity: fC(MC.k),
        invertLookX: UC,
        invertLookY: UC,
        lookCurve: SC(GC.L),
        lookDeadzone: fC(MC.F),
        moveDeadzone: fC(MC.F),
        swapSticks: UC,
        autoSprint: UC,
        sneakMode: SC(["toggle", "hold"]),
        tapHoldTime: SC(["short", "medium", "long"]),
        attackMode: SC(["hold", "toggle"]),
        promptFamily: SC(JC),
        hideButtonHints: UC,
        vibration: UC,
        cursorSpeed: fC(MC.B),
        cursorMagnetism: UC,
        buttonRepeat: SC(GC.m),
        largePointer: UC,
        menuBackToCategories: UC,
        swapConfirmBack: UC,
        menuNavigation: SC(["hybrid", "focus", "cursor"]),
        inventoryNavigation: SC(["hybrid", "slot", "cursor"]),
        quickChat: SC(["wheel", "off"]),
        leaderboardButton: SC(["shop", "leaderboard"]),
        gyroAiming: UC,
        gyroSensitivity: fC(MC.S),
        gyroActivation: SC(["always", "aiming", "button"]),
        gyroButton: SC(GC.U),
        emoteButton: SC(["tapHold", "wheel"])
      },
      WC = [{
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
      VC = CC => {
        const FC = {};
        if ("object" !== typeof CC || null === CC) return FC;
        for (const [zC, IC] of Object.entries(CC)) Object.prototype.hasOwnProperty.call(vC.l, zC) && (0, wC.h)(GC.U, IC) && (FC[zC] = IC);
        return FC
      },
      aC = CC => {
        const FC = "object" === typeof CC && null !== CC ? CC : {},
          zC = {
            ...NC,
            bindings: VC(FC.bindings)
          };
        for (const wC of Object.keys(PC)) {
          const CC = PC[wC](FC[wC]);
          void 0 !== CC && (zC[wC] = CC)
        }
        const IC = Object.keys(FC).filter((CC => !!Object.prototype.hasOwnProperty.call(NC, CC) && ("bindings" === CC ? "object" !== typeof FC.bindings || null === FC.bindings || Object.keys(FC.bindings).length !== Object.keys(zC.bindings).length : zC[CC] !== FC[CC])));
        return IC.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${IC.join(", ")}`), zC
      },
      HC = CC => {
        const FC = {};
        for (const zC of Object.keys(NC))("bindings" === zC ? Object.keys(CC.bindings).length > 0 : CC[zC] !== NC[zC]) && (FC[zC] = CC[zC]);
        0 !== Object.keys(FC).length ? yC.k.setItem(iC, FC) : yC.k.removeItem(iC)
      };
    let RC = (() => {
        const CC = yC.k.getItem(iC),
          FC = aC(CC);
        return null !== CC && void 0 !== CC && HC(FC), FC
      })(),
      OC = {
        ...RC,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const CC = {},
            FC = new URLSearchParams(window.location.search);
          for (const {
              param: zC,
              key: IC
            }
            of WC) {
            const wC = PC[IC](FC.get(zC));
            void 0 !== wC && (CC[IC] = wC)
          }
          return CC
        })()
      };
    const bC = CC => {
        cC.k.sp(nC.h, OC), tC.some((FC => CC[FC] !== OC[FC])) && cC.k.sp(nC.e, OC)
      },
      xC = () => OC,
      ZC = () => {
        var CC, FC;
        const zC = xC().promptFamily;
        return "auto" !== zC ? zC : null !== (CC = null === (FC = pC.h.getActivePad()) || void 0 === FC ? void 0 : FC.family) && void 0 !== CC ? CC : "xbox"
      },
      EC = CC => {
        const FC = OC;
        RC = {
          ...RC,
          ...CC
        }, HC(RC), OC = {
          ...OC,
          ...CC
        }, bC(FC)
      },
      QC = () => {
        const [CC, FC] = (0, IC.useState)(OC);
        return (0, gC.d)(nC.h, FC), CC
      }
  },
  13734: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    const IC = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      wC = CC => IC.has(CC)
  },
  13224: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC.b,
      h: () => tC
    });
    var IC = zC(13229),
      wC = zC(13231),
      cC = zC(13237),
      gC = zC(13239),
      yC = zC(1949),
      kC = zC(1968),
      GC = zC(1953),
      vC = zC(13247),
      pC = zC(2739);
    const nC = cC.e.max,
      MC = CC => {
        const FC = new Array(IC.S).fill(0);
        for (let zC = 0; zC < IC.S && zC < CC.buttons.length; zC++) {
          const wC = CC.buttons[zC];
          FC[zC] = wC.pressed && !(0, IC.H)(zC) ? Math.max(wC.value, IC.z) : wC.value
        }
        return FC
      },
      NC = (CC, FC) => {
        var zC, IC;
        return {
          x: null !== (zC = CC.axes[FC]) && void 0 !== zC ? zC : 0,
          y: null !== (IC = CC.axes[FC + 1]) && void 0 !== IC ? IC : 0
        }
      },
      iC = (CC, FC) => {
        let {
          pad: zC,
          slot: wC,
          values: cC
        } = CC;
        const gC = (0, IC.w)(FC);
        return gC.values = cC, wC.leftSettled && (gC.leftStick = wC.leftRest.apply(NC(zC, 0))), wC.rightSettled && (gC.rightStick = wC.rightRest.apply(NC(zC, 2))), gC
      };
    const tC = new class {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gC.d;
        this.readGamepads = CC, this.requireTrustedPads = FC, this.nativeReader = zC, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, yC.d)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = CC => {
          CC.isTrusted && this.trustedIndices.add(CC.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = CC => {
          this.trustedIndices.delete(CC.gamepad.index)
        }, this.tn = CC => {
          if (this.rafId = 0, !this.running) return;
          const FC = 0 === this.lastTimestampMs ? 16 : Math.min(100, CC - this.lastTimestampMs);
          this.lastTimestampMs = CC;
          try {
            this.poll(CC, FC)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.tn))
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
      onFrame(CC) {
        return this.frameListeners.add(CC), () => {
          this.frameListeners.delete(CC)
        }
      }
      onActivePadChanged(CC) {
        return this.connectionListeners.add(CC), () => {
          this.connectionListeners.delete(CC)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(CC) {
        return this.connectedListeners.add(CC), () => {
          this.connectedListeners.delete(CC)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const CC = this.readPads()[this.activeInfo.index],
          FC = CC ? this.readPad(CC) : null;
        return FC && FC.id === this.activeInfo.id ? CC : null
      }
      poll(CC, FC) {
        var zC, wC;
        const gC = this.readPads();
        let yC = null,
          kC = !1;
        const GC = [],
          vC = Math.max(gC.length, this.slots.length);
        for (let iC = 0; iC < vC; iC++) {
          var pC;
          const FC = iC < gC.length ? gC[iC] : null,
            zC = FC ? this.readPad(FC) : null;
          if (!zC || !zC.connected || !this.isUsable(zC)) {
            this.slots[iC] = null;
            continue
          }
          let wC = this.slots[iC];
          wC && wC.id === zC.id || (wC = {
            id: zC.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new cC.d,
            rightRest: new cC.d
          }, this.slots[iC] = wC);
          const vC = NC(zC, 0),
            tC = NC(zC, 2),
            JC = "standard" === zC.mapping ? 0 : cC.i,
            fC = null === wC.lastPollMs ? 0 : Math.min(Math.max(0, CC - wC.lastPollMs), cC.g);
          wC.lastPollMs = CC, wC.leftInBandMs = Math.hypot(vC.x, vC.y) < nC ? null === wC.leftInBandMs ? 0 : wC.leftInBandMs + fC : null, wC.rightInBandMs = Math.hypot(tC.x, tC.y) < nC ? null === wC.rightInBandMs ? 0 : wC.rightInBandMs + fC : null, !wC.leftSettled && null !== wC.leftInBandMs && wC.leftInBandMs >= JC && (wC.leftSettled = !0), !wC.rightSettled && null !== wC.rightInBandMs && wC.rightInBandMs >= JC && (wC.rightSettled = !0), wC.leftRest.observe(vC, CC), wC.rightRest.observe(tC, CC);
          const UC = MC(zC),
            SC = (0, IC.q)(UC, wC.held),
            PC = wC.held,
            WC = SC.map(((CC, FC) => CC && !PC[FC]));
          wC.held = SC;
          const VC = {
            pad: zC,
            slot: wC,
            values: UC
          };
          iC === (null === (pC = this.activeInfo) || void 0 === pC ? void 0 : pC.index) && zC.id === this.activeInfo.id ? (yC = VC, kC = WC.includes(!0)) : WC.includes(!0) && GC.push({
            polled: VC,
            rose: WC
          })
        }
        const tC = this.slots.some((CC => null !== CC));
        if (tC !== this.anyPadConnected) {
          this.anyPadConnected = tC;
          for (const CC of this.connectedListeners) CC()
        }
        const JC = null !== (zC = null === (wC = yC) || void 0 === wC ? void 0 : wC.slot.held) && void 0 !== zC ? zC : [],
          fC = kC ? void 0 : GC.find((CC => {
            let {
              rose: FC
            } = CC;
            return FC.some(((CC, FC) => CC && !JC[FC]))
          }));
        if (fC ? (yC = fC.polled, this.setActive(fC.polled.pad)) : this.activeInfo && !yC && this.setActive(null), !yC || !this.activeInfo) return;
        const UC = iC(yC, CC);
        for (const IC of this.frameListeners) IC(UC, FC, this.activeInfo)
      }
      readPad(CC) {
        const FC = this.readSnapshot(CC);
        return FC && (0, GC.f)(FC) ? (0, vC.c)(FC) : FC
      }
      readSnapshot(CC) {
        if (this.nativeReader) try {
          return this.nativeReader(CC)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, gC.i)(CC)
      }
      isUsable(CC) {
        if ((0, yC.j)(CC.id)) return !1;
        const FC = !this.requireTrustedPads || this.trustedIndices.has(CC.index);
        return (0, yC.b)(CC, this.androidChromium) ? FC : (this.warnedNonStandardIds.has(CC.id) || (this.warnedNonStandardIds.add(CC.id), console.warn(`Controller "${CC.id}" has no standard button mapping, so it is ignored.`)), FC && (0, kC.b)(CC), !1)
      }
      setActive(CC) {
        this.activeInfo = CC ? {
          index: CC.index,
          id: CC.id,
          family: (0, wC.b)(CC.id, CC.vendorName)
        } : null;
        for (const FC of this.connectionListeners) FC(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (CC) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", CC)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.tn))
      }
    }(gC.h, !0);
    tC.listenForConnections()
  },
  13740: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = {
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
  13835: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      g: () => yC
    });
    var IC = zC(37),
      wC = zC(13828);
    let cC = !1;
    const gC = () => cC,
      yC = CC => {
        CC !== cC && (cC = CC, IC.k.sp(wC.i, cC))
      }
  },
  13831: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => kC
    });
    var IC = zC(37),
      wC = zC(13828);
    let cC = null,
      gC = 0;
    const yC = () => cC,
      kC = CC => {
        null === CC && null === cC || (cC = null === CC ? null : {
          id: ++gC,
          holdMs: CC
        }, IC.k.sp(wC.l, cC))
      }
  },
  13837: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      e: () => yC
    });
    var IC = zC(37),
      wC = zC(13828);
    let cC = !1;
    const gC = () => cC,
      yC = CC => {
        CC !== cC && (cC = CC, IC.k.sp(wC.n, cC))
      }
  },
  13946: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      e: () => yC
    });
    var IC = zC(37),
      wC = zC(13828);
    let cC = !1;
    const gC = () => cC,
      yC = CC => {
        CC !== cC && (cC = CC, IC.k.sp(wC.r, cC))
      }
  },
  13784: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    class IC {
      constructor() {
        this.downAtMs = null
      }
      update(CC, FC, zC, IC) {
        if (CC) return this.downAtMs = zC, null;
        if (null === this.downAtMs) return null;
        const wC = zC - this.downAtMs >= IC;
        return FC ? wC ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, wC ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  13303: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      f: () => nC,
      h: () => yC,
      j: () => UC,
      k: () => fC
    });
    var IC = zC(53),
      wC = zC(13268),
      cC = zC(13229);
    const gC = (() => {
        try {
          return zC(13306)
        } catch {
          return null
        }
      })(),
      yC = [...cC.U, "LeftStick", "RightStick"],
      kC = new Map,
      GC = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      vC = (new Set(Object.values(GC)), {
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
      pC = (CC, FC) => {
        var zC, IC;
        return null !== (zC = null === (IC = vC[GC[CC]]) || void 0 === IC ? void 0 : IC[FC]) && void 0 !== zC ? zC : 1
      },
      nC = (CC, FC) => {
        const zC = `./${GC[CC]}/${FC}.svg`;
        let IC = kC.get(zC);
        return void 0 === IC && (IC = gC ? gC(zC) : "", kC.set(zC, IC)), IC
      },
      MC = new Set,
      NC = [],
      iC = CC => {
        if (!MC.has(CC)) {
          MC.add(CC);
          for (const FC of yC) {
            const zC = nC(CC, FC);
            if (zC) {
              const CC = new Image;
              CC.crossOrigin = "anonymous", CC.src = zC, NC.push(CC)
            }
          }
        }
      },
      tC = "controllerGlyphFamily";
    let JC = null;
    const fC = CC => {
        CC !== JC && (JC = CC, IC.k.setItem(tC, CC), iC(CC))
      },
      UC = () => {
        const CC = IC.k.getItem(tC);
        (0, wC.d)(CC) && CC !== JC && (JC = CC, iC(CC))
      }
  },
  13972: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => LC,
      f: () => lC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(1981),
      gC = zC(13253),
      yC = zC(13224),
      kC = zC(13285),
      GC = zC(13263);
    const vC = {
        x: 0,
        y: 0,
        z: 0
      },
      pC = Math.PI / 180,
      nC = CC => Math.hypot(CC.x, CC.y, CC.z),
      MC = (CC, FC) => ({
        x: CC.x * FC,
        y: CC.y * FC,
        z: CC.z * FC
      }),
      NC = (CC, FC) => ({
        x: CC.x + FC.x,
        y: CC.y + FC.y,
        z: CC.z + FC.z
      }),
      iC = (CC, FC) => ({
        x: CC.x - FC.x,
        y: CC.y - FC.y,
        z: CC.z - FC.z
      }),
      tC = CC => {
        const FC = nC(CC);
        return 0 === FC ? vC : MC(CC, 1 / FC)
      },
      JC = CC => ({
        min: {
          ...CC
        },
        max: {
          ...CC
        }
      }),
      fC = (CC, FC) => ({
        min: {
          x: Math.min(CC.min.x, FC.x),
          y: Math.min(CC.min.y, FC.y),
          z: Math.min(CC.min.z, FC.z)
        },
        max: {
          x: Math.max(CC.max.x, FC.x),
          y: Math.max(CC.max.y, FC.y),
          z: Math.max(CC.max.z, FC.z)
        }
      }),
      UC = (CC, FC) => CC.max.x - CC.min.x <= FC && CC.max.y - CC.min.y <= FC && CC.max.z - CC.min.z <= FC;
    class SC {
      constructor() {
        this.bias = vC, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = vC, this.windowSec = 0
      }
      update(CC) {
        const FC = this.gyroRange ? fC(this.gyroRange, CC.gyro) : JC(CC.gyro),
          zC = CC.accel ? this.accelRange ? fC(this.accelRange, CC.accel) : JC(CC.accel) : null;
        if (!UC(FC, 1) || zC && !UC(zC, .01)) return void this.restartWindow(CC);
        if (this.gyroRange = FC, this.accelRange = zC, this.sum = NC(this.sum, MC(CC.gyro, CC.dtSec)), this.windowSec += CC.dtSec, this.windowSec < 1) return;
        const IC = MC(this.sum, 1 / this.windowSec);
        if (nC(IC) > 5) return;
        const wC = iC(IC, this.bias);
        let cC = 0;
        !this.calibrated || this.windowSec >= 3 ? cC = 1 : nC(wC) <= 1 && (cC = Math.min(1, CC.dtSec / 1)), this.bias = NC(this.bias, MC(wC, cC)), this.calibrated = this.calibrated || cC > 0
      }
      correct(CC) {
        return iC(CC, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = vC, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = vC, this.windowSec = 0
      }
      restartWindow(CC) {
        this.gyroRange = JC(CC.gyro), this.accelRange = CC.accel ? JC(CC.accel) : null, this.sum = vC, this.windowSec = 0
      }
    }
    class PC {
      constructor() {
        this.down = null
      }
      update(CC, FC, zC) {
        const IC = tC(MC(FC, -1));
        if (!this.down) return this.down = IC, IC;
        const wC = MC(CC, pC * zC),
          cC = this.down,
          gC = {
            x: cC.x - (wC.y * cC.z - wC.z * cC.y),
            y: cC.y - (wC.z * cC.x - wC.x * cC.z),
            z: cC.z - (wC.x * cC.y - wC.y * cC.x)
          },
          yC = 0 === nC(IC) ? 0 : Math.min(1, zC / .25);
        var kC, GC;
        return this.down = tC((GC = yC, NC(kC = gC, MC(iC(IC, kC), GC)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    const WC = (CC, FC) => {
      const zC = CC.y * FC.y + CC.z * FC.z;
      return -Math.sign(zC) * Math.min(1.41 * Math.abs(zC), Math.hypot(CC.y, CC.z))
    };
    class VC {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(CC, FC, zC) {
        const IC = Math.hypot(CC, FC),
          wC = Math.max(0, Math.min(1, (IC - 2) / 2)),
          cC = {
            yaw: CC * (1 - wC),
            pitch: FC * (1 - wC),
            dtSec: zC
          };
        for (this.entries.push(cC), this.windowSec += zC; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let gC = 0,
          yC = 0;
        for (const GC of this.entries) gC += GC.yaw * GC.dtSec, yC += GC.pitch * GC.dtSec;
        const kC = this.windowSec > 0 ? {
          yaw: gC / this.windowSec,
          pitch: yC / this.windowSec
        } : {
          yaw: cC.yaw,
          pitch: cC.pitch
        };
        return {
          yaw: CC * wC + kC.yaw,
          pitch: FC * wC + kC.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    const aC = (CC, FC) => {
      const zC = Math.hypot(CC, FC);
      if (zC >= 1) return {
        yaw: CC,
        pitch: FC
      };
      const IC = zC / 1;
      return {
        yaw: CC * IC,
        pitch: FC * IC
      }
    };
    class HC {
      constructor() {
        this.calibrator = new SC, this.gravity = new PC, this.smoother = new VC
      }
      process(CC, FC, zC) {
        const IC = Math.max(0, Math.min(.05, FC));
        this.calibrator.update({
          ...CC,
          dtSec: IC
        });
        const wC = this.calibrator.correct(CC.gyro);
        let cC = wC.y;
        "player" === zC && CC.accel && (cC = WC(wC, this.gravity.update(wC, CC.accel, IC)));
        const gC = this.smoother.apply(cC, wC.x, IC),
          yC = aC(gC.yaw, gC.pitch);
        return {
          yawDeg: yC.yaw * IC,
          pitchDeg: yC.pitch * IC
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
    const RC = (CC, FC) => ({
        OE: -CC.yawDeg * FC * pC,
        uE: -CC.pitchDeg * FC * pC
      }),
      OC = CC => {
        let {
          activation: FC,
          isHeld: zC,
          useButton: IC,
          gyroButton: wC
        } = CC;
        return "always" === FC || zC("aiming" === FC ? IC : wC)
      },
      bC = (CC, FC) => {
        var zC, IC, wC;
        const cC = FC * pC,
          gC = null !== (zC = CC.beta) && void 0 !== zC ? zC : 0,
          yC = null !== (IC = CC.gamma) && void 0 !== IC ? IC : 0;
        return {
          x: gC * Math.cos(cC) - yC * Math.sin(cC),
          y: gC * Math.sin(cC) + yC * Math.cos(cC),
          z: null !== (wC = CC.alpha) && void 0 !== wC ? wC : 0
        }
      };
    var xC = zC(13981);
    const ZC = () => {
      var CC;
      return "undefined" !== typeof navigator && window.isSecureContext && null !== (CC = navigator.hid) && void 0 !== CC ? CC : null
    };
    class EC {
      constructor(CC, FC, zC) {
        this.hid = CC, this.sink = FC, this.onControllersChanged = zC, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = CC => {
          this.openController(CC.device).catch((CC => {
            console.warn("Could not open motion controller", CC)
          }))
        }, this.onDisconnect = CC => {
          this.opening.has(CC.device) && this.disconnectedWhileOpening.add(CC.device);
          const FC = this.controllers.get(CC.device);
          FC && (this.forget(FC), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const CC = await this.hid.getDevices();
        for (const FC of CC) await this.openController(FC).catch((CC => {
          console.warn("Could not open motion controller", CC)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const CC of [...this.controllers.values()]) this.forget(CC);
        this.onControllersChanged()
      }
      async request() {
        const CC = await this.hid.requestDevice({
          filters: xC.k
        });
        let FC = 0;
        for (const zC of CC) await this.openController(zC).catch((CC => {
          console.warn("Could not open motion controller", CC), FC++
        }));
        return FC
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((CC => null !== (0, xC.g)(CC.vendorId, CC.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((CC => CC.kind))
      }
      forget(CC) {
        CC.device.removeEventListener("inputreport", CC.onReport), this.controllers.get(CC.device) === CC && this.controllers.delete(CC.device)
      }
      async openController(CC) {
        const FC = (0, xC.g)(CC.vendorId, CC.productId);
        if (!FC || !this.running || this.controllers.has(CC) || this.opening.has(CC)) return;
        this.opening.add(CC);
        let zC = !1;
        try {
          CC.opened || await CC.open()
        } finally {
          this.opening.delete(CC), zC = this.disconnectedWhileOpening.delete(CC)
        }
        if (zC) return void CC.close().catch((CC => {
          console.debug("Could not close an unplugged motion controller", CC)
        }));
        if (!this.running) return;
        const IC = {
          device: CC,
          kind: FC,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: CC => {
            this.onReport(IC, CC)
          }
        };
        this.controllers.set(CC, IC), CC.addEventListener("inputreport", IC.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(IC)
        } catch (wC) {
          console.warn(`Could not turn on motion for ${FC}`, wC), this.controllers.get(CC) === IC && (this.forget(IC), this.onControllersChanged())
        }
      }
      async enableMotion(CC) {
        let {
          device: FC,
          kind: zC
        } = CC;
        if ((0, xC.h)(zC))
          for (const IC of xC.x[zC]) await FC.receiveFeatureReport(IC).catch((CC => {
            console.debug(`Motion controller feature report ${IC} unavailable`, CC)
          }));
        else
          for (let IC = 0; IC < 2; IC++)
            for (const {
                subcommand: CC,
                args: zC
              }
              of xC.z) await FC.sendReport(xC.A, (0, xC.e)(this.switchPacketCounter++, CC, zC)), await new Promise((CC => {
              setTimeout(CC, 60)
            }))
      }
      onReport(CC, FC) {
        const zC = (0, xC.r)(CC.kind, FC.reportId, FC.data, CC.device.productId);
        if (!zC) return;
        const IC = null === CC.lastEventMs ? 0 : (FC.timeStamp - CC.lastEventMs) / 1e3;
        CC.lastEventMs = FC.timeStamp;
        let wC = zC.dtSec;
        if (null !== wC && IC > 0 && (wC = Math.max(.001, Math.min(.017, IC / zC.readings.length))), null === wC && null !== zC.sensorClock && (0, xC.h)(CC.kind)) {
          const FC = (0, xC.v)(CC.kind, CC.lastClock, zC.sensorClock);
          CC.lastClock = zC.sensorClock, wC = 0 === FC ? null : FC
        }
        if (CC.lastReadingMs = FC.timeStamp, this.isPreferred(CC, FC.timeStamp))
          for (const gC of zC.readings) {
            var cC;
            this.sink(gC, null !== (cC = wC) && void 0 !== cC ? cC : IC, `hid${CC.openedOrder}`)
          }
      }
      isPreferred(CC, FC) {
        const zC = CC => 1e6 * xC.n[CC.kind] + CC.openedOrder;
        for (const IC of this.controllers.values())
          if (IC !== CC && FC - IC.lastReadingMs < 500 && zC(IC) < zC(CC)) return !1;
        return !0
      }
    }
    var QC = zC(119);
    const DC = () => DeviceMotionEvent,
      uC = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, QC.isMobile)(),
      qC = () => {
        var CC;
        const FC = null === (CC = window.screen.orientation) || void 0 === CC ? void 0 : CC.angle;
        return "number" === typeof FC ? FC : "number" === typeof window.orientation ? window.orientation : 0
      };
    class dC {
      constructor(CC, FC) {
        this.sink = CC, this.onStateChanged = FC, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((CC => {
            console.warn("Could not enable the motion sensor", CC)
          }))
        }, this.onMotion = CC => {
          const FC = CC.rotationRate;
          if (!FC || null === FC.alpha && null === FC.beta && null === FC.gamma) return;
          const zC = null === this.lastEventMs ? 0 : (CC.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = CC.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: bC(FC, qC()),
            accel: null
          }, zC, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof DC().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const CC = DC().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof CC) return void this.listen();
        let FC;
        this.disarmGestureRequest();
        try {
          FC = await CC.call(DeviceMotionEvent)
        } catch (zC) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), zC
        }
        this.wanted && ("granted" === FC ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(CC) {
        this.state !== CC && (this.state = CC, this.onStateChanged())
      }
    }
    const hC = "controllerGyroStatusChanged",
      TC = {
        OE: 0,
        uE: 0
      },
      BC = CC => {
        var FC, zC;
        return "undefined" === typeof document || (null === (FC = null === (zC = document.featurePolicy) || void 0 === zC ? void 0 : zC.allowsFeature(CC)) || void 0 === FC || FC)
      };
    class XC {
      constructor() {
        this.processor = new HC, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = CC => {
          const FC = CC.gyroAiming && yC.h.hasConnectedPad();
          var zC, IC;
          FC !== this.phoneRunning && (this.phoneRunning = FC, FC ? null === (zC = this.phone) || void 0 === zC || zC.start() : null === (IC = this.phone) || void 0 === IC || IC.stop());
          if (CC.gyroAiming !== this.running) {
            var wC, cC;
            if (this.running = CC.gyroAiming, this.running) null === (wC = this.hid) || void 0 === wC || wC.start().catch((CC => {
              console.warn("Could not open motion controllers", CC)
            }));
            else null === (cC = this.hid) || void 0 === cC || cC.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          wC.k.sp(hC, this.getStatus())
        };
        const CC = ZC(),
          FC = BC("hid");
        this.hidBlocked = null !== CC && !FC, this.hid = CC && FC ? new EC(CC, ((CC, FC, zC) => {
          this.lastHidReadingMs = performance.now(), this.feed(CC, FC, "player", zC)
        }), this.publishStatus) : null;
        const zC = BC("accelerometer") && BC("gyroscope");
        this.phoneBlocked = uC() && !zC, this.phone = uC() && zC ? new dC(((CC, FC, zC) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(CC, FC, "local", zC)
        }), this.publishStatus) : null, wC.k.subscribe(GC.g, this.syncWithSettings), yC.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, GC.k)()), this.publishStatus()
        })), this.syncWithSettings((0, GC.k)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var CC, FC, zC, IC;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (CC = null === (FC = this.hid) || void 0 === FC ? void 0 : FC.getConnectedKinds()) && void 0 !== CC ? CC : [],
          phoneMotion: null !== (zC = null === (IC = this.phone) || void 0 === IC ? void 0 : IC.getState()) && void 0 !== zC ? zC : "off",
          padConnected: yC.h.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var CC;
        await (null === (CC = this.phone) || void 0 === CC ? void 0 : CC.requestPermission())
      }
      drainLookDelta() {
        const CC = performance.now();
        CC - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = CC;
        const FC = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const zC = (0, GC.k)();
        return zC.gyroAiming && OC({
          activation: zC.gyroActivation,
          isHeld: CC => kC.c.isButtonHeld(CC),
          useButton: (0, gC.h)("use"),
          gyroButton: zC.gyroButton
        }) ? RC(FC, zC.gyroSensitivity) : TC
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(CC, FC) {
        this.feed(CC, FC, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(CC, FC, zC, IC) {
        this.source !== IC && (this.processor.reset(), this.source = IC);
        const wC = this.processor.process(CC, FC, zC);
        this.pendingYawDeg += wC.yawDeg, this.pendingPitchDeg += wC.pitchDeg
      }
    }
    let mC = null;
    const LC = () => (mC || (mC = new XC), mC),
      lC = () => {
        const [CC, FC] = (0, IC.useState)((() => LC().getStatus()));
        return (0, cC.d)(hC, FC), (0, IC.useEffect)((() => {
          FC(LC().getStatus())
        }), []), CC
      }
  },
  13981: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => WC,
      e: () => aC,
      g: () => kC,
      h: () => IC,
      k: () => yC,
      m: () => GC,
      n: () => vC,
      r: () => PC,
      v: () => fC,
      x: () => RC,
      z: () => HC
    });
    const IC = CC => "dualShock4" === CC || "dualSense" === CC,
      wC = 1356,
      cC = 1406,
      gC = [{
        vendorId: wC,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: wC,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: wC,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: wC,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: wC,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: cC,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: cC,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: cC,
        productId: 8199,
        kind: "joyConRight"
      }],
      yC = gC.map((CC => {
        let {
          vendorId: FC,
          productId: zC
        } = CC;
        return {
          vendorId: FC,
          productId: zC
        }
      })),
      kC = (CC, FC) => {
        var zC, IC;
        return null !== (zC = null === (IC = gC.find((zC => zC.vendorId === CC && zC.productId === FC))) || void 0 === IC ? void 0 : IC.kind) && void 0 !== zC ? zC : null
      },
      GC = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      vC = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      pC = 2e3 / 32767,
      nC = 1 / 8192,
      MC = 936 / 13371,
      NC = (CC, FC, zC) => ({
        x: CC.getInt16(FC, !0) * zC,
        y: CC.getInt16(FC + 2, !0) * zC,
        z: CC.getInt16(FC + 4, !0) * zC
      }),
      iC = CC => 0 === CC.x && 0 === CC.y && 0 === CC.z,
      tC = (CC, FC, zC) => "dualShock4" === CC ? 1 === FC && zC >= 63 ? 0 : 17 === FC && zC >= 65 ? 2 : null : 1 === FC && zC >= 62 ? 0 : 49 === FC && zC >= 63 ? 1 : null,
      JC = (CC, FC, zC, IC) => {
        const wC = tC(CC, FC, zC.byteLength);
        if (null === wC) return null;
        if (2976 === IC && 1 === FC && 0 !== (4 & zC.getUint8(30))) return null;
        const cC = wC + ("dualShock4" === CC ? 12 : 15),
          gC = NC(zC, cC, pC),
          yC = NC(zC, cC + 6, nC);
        if (iC(gC) && iC(yC)) return null;
        return {
          readings: [{
            gyro: gC,
            accel: yC
          }],
          dtSec: null,
          sensorClock: "dualShock4" === CC ? zC.getUint16(wC + 9, !0) : zC.getUint32(wC + 27, !0)
        }
      },
      fC = (CC, FC, zC) => null === FC ? null : "dualShock4" === CC ? 16 * (zC - FC & 65535) / 3 / 1e6 : (zC - FC >>> 0) / 3 / 1e6,
      UC = (CC, FC) => "joyConRight" === FC ? {
        x: CC.y,
        y: -CC.z,
        z: -CC.x
      } : {
        x: -CC.y,
        y: CC.z,
        z: -CC.x
      },
      SC = (CC, FC, zC) => {
        if (48 !== FC && 49 !== FC || zC.byteLength < 48) return null;
        const IC = [];
        for (let wC = 0; wC < 3; wC++) {
          const FC = NC(zC, 12 + 12 * wC, 244e-6),
            cC = NC(zC, 18 + 12 * wC, MC);
          if (iC(cC) && iC(FC)) return null;
          IC.push({
            gyro: UC(cC, CC),
            accel: UC(FC, CC)
          })
        }
        return {
          readings: IC,
          dtSec: .005,
          sensorClock: null
        }
      },
      PC = (CC, FC, zC, wC) => IC(CC) ? JC(CC, FC, zC, wC) : SC(CC, FC, zC),
      WC = 1,
      VC = [0, 1, 64, 64, 0, 1, 64, 64],
      aC = (CC, FC, zC) => new Uint8Array([15 & CC, ...VC, FC, ...zC]),
      HC = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      RC = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  13294: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => hC,
      h: () => eC,
      i: () => aC,
      j: () => MC.n,
      k: () => XC,
      l: () => BC,
      p: () => HC,
      s: () => mC,
      t: () => MC.w,
      x: () => MC.C,
      B: () => sC,
      C: () => MC.I,
      D: () => DC
    });
    var IC = zC(81),
      wC = zC(29),
      cC = zC(37),
      gC = zC(1981),
      yC = zC(1694),
      kC = zC(13263),
      GC = zC(13298),
      vC = zC(13231),
      pC = zC(13224),
      nC = zC(13303),
      MC = zC(1930),
      NC = zC(13229),
      iC = zC(13734),
      tC = zC(7653),
      JC = zC(862);
    class fC {
      constructor(CC) {
        this.deps = CC, this.pads = new Map
      }
      observe(CC, FC, zC) {
        if (!this.deps.touchOnly) return;
        const IC = this.pads.get(FC.id);
        "proven" !== IC && zC ? (this.pads.set(FC.id, "proven"), void 0 !== IC && this.deps.onReleased(FC, CC, CC.timestampMs - IC)) : void 0 === IC && (this.pads.set(FC.id, CC.timestampMs), this.deps.onHeld(FC, CC)), this.deps.setMayHide("proven" === this.pads.get(FC.id))
      }
    }
    const UC = CC => CC.values.flatMap(((CC, FC) => CC >= NC.M ? [String(FC)] : [])).join(",") || "none",
      SC = (CC, FC, IC, wC, cC) => {
        const gC = (0, MC.i)(),
          yC = document.visibilityState,
          kC = document.hasFocus(),
          GC = "held" === CC ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => zC(6526))), Promise.resolve().then((() => zC(1707))), Promise.resolve().then((() => zC(921)))]).then((zC => {
          let [{
            logControllerHudHoldToGtag: vC
          }, {
            logClientLineFromEveryPage: pC
          }, {
            siteUsed: nC
          }] = zC;
          vC(CC, FC.family, null === cC ? void 0 : Math.round(cC / 1e3)), pC(GC, PC(FC, IC, wC, cC, gC, yC, kC, nC))
        }), (() => {}))
      },
      PC = (CC, FC, zC, IC, wC, cC, gC, yC) => {
        var kC;
        const GC = {
          pad_id: CC.id.slice(0, 120),
          pad_family: CC.family,
          pad_mapping: null !== (kC = null === zC || void 0 === zC ? void 0 : zC.mapping) && void 0 !== kC ? kC : "unread",
          pad_axes: zC ? String(zC.axes.length) : "unread",
          pad_buttons: zC ? String(zC.buttons.length) : "unread",
          pressed: UC(FC),
          ms_since_touch: null === wC ? "none" : String(Math.round(FC.timestampMs - wC)),
          visibility: cC,
          focused: String(gC),
          site: yC
        };
        return null !== IC && (GC.held_ms = String(Math.round(IC))), GC
      };
    const WC = CC => {
        let {
          device: FC,
          inGame: zC,
          padMovesMouse: IC,
          padHolding: wC
        } = CC;
        return ("gamepad" !== FC || !IC) && ("keyboardMouse" !== FC && (zC || !wC))
      },
      VC = CC => {
        let {
          device: FC,
          inGame: zC,
          padMovesMouse: IC
        } = CC;
        return !("gamepad" === FC && IC && zC)
      },
      aC = CC => !CC.repeat && !(0, iC.d)(CC.key),
      HC = "PadHidesCursor";
    let RC = !1;
    const OC = CC => {
        CC !== RC && (RC = CC, document.documentElement.classList.toggle(HC, CC))
      },
      bC = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(CC) {
          let FC = !1,
            zC = !1;
          CC.values.forEach(((CC, IC) => {
            const wC = CC >= (this.buttonsDown[IC] ? NC.Q : NC.M);
            wC && !this.buttonsDown[IC] && (FC = !0, zC = !0), this.buttonsDown[IC] = wC
          }));
          return [CC.leftStick, CC.rightStick].forEach(((CC, IC) => {
            const wC = this.stickAnchors[IC];
            Math.hypot(CC.x, CC.y) < (wC ? NC.Q : .3) ? this.stickAnchors[IC] = null : (!wC || Math.hypot(CC.x - wC.x, CC.y - wC.y) >= .3) && (this.stickAnchors[IC] = {
              x: CC.x,
              y: CC.y
            }, FC = !0, zC ||= !wC)
          })), FC && (this.lastActivityMs = CC.timestampMs), this.onlyMovedOn = FC && !zC, FC
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(CC) {
          return !(CC - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((CC => CC)) || this.stickAnchors.some((CC => null !== CC)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((CC => null !== CC))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      xC = (ZC = () => pC.h.getActiveGamepad(), new fC({
        touchOnly: "touchOnly" === (0, JC.d)(),
        setMayHide: MC.A,
        onHeld: (CC, FC) => {
          SC("held", CC, FC, ZC(), null)
        },
        onReleased: (CC, FC, zC) => {
          SC("released", CC, FC, ZC(), zC)
        }
      }));
    var ZC;
    let EC = null,
      QC = !1;
    const DC = () => QC;
    let uC = null,
      qC = !1,
      dC = null;
    const hC = () => dC;
    let TC = !1;
    const BC = (CC, FC) => {
        if (!bC.observe(CC)) return !1;
        if (xC.observe(CC, FC, bC.isStickOffRest()), TC && bC.wasOnlyMoveOn() && !(0, MC.n)()) return !1;
        TC = !1, QC = !1;
        const zC = !(0, MC.n)();
        return zC && (EC = CC, dC = !RC && qC && uC ? {
          ...uC
        } : null), qC = !1, (0, MC.w)("gamepad"), OC(!0), (0, nC.k)((0, kC.o)()), zC
      },
      XC = CC => !(0, MC.n)() || CC === EC,
      mC = () => {
        bC.reset()
      },
      LC = () => {
        const CC = wC.b.get("activeInputDevice"),
          FC = "gamepad" === CC ? pC.h.getActivePad() : null;
        return {
          device: CC,
          inGame: (0, yC.y)(),
          padMovesMouse: null !== FC && (0, vC.e)(FC.id)
        }
      },
      lC = CC => {
        document.pointerLockElement ? uC = null : (uC ??= {
          x: 0,
          y: 0
        }, uC.x = CC.clientX, uC.y = CC.clientY)
      },
      eC = () => {
        const CC = new tC.d,
          FC = FC => {
            CC.reset(), TC = !1, (0, MC.w)(FC)
          },
          zC = CC => {
            if (CC.isTrusted) {
              if (CC instanceof KeyboardEvent) {
                if ((0, MC.t)(CC), !aC(CC)) return;
                QC = !0
              }
              if (CC instanceof PointerEvent && "touch" === CC.pointerType) return uC = null, void FC("touch");
              CC instanceof PointerEvent && (lC(CC), qC = !0), ("pointerdown" !== CC.type || VC(LC())) && FC("keyboardMouse")
            }
          },
          IC = CC => {
            CC.isTrusted && (uC = null, FC("touch"))
          },
          gC = CC => {
            CC.isTrusted && "touch" !== CC.pointerType && !CC.relatedTarget && (uC = null)
          },
          yC = zC => {
            if (!zC.isTrusted || "touch" === zC.pointerType) return;
            lC(zC);
            const IC = zC.movementX || 0,
              cC = zC.movementY || 0;
            if (0 === IC && 0 === cC) return;
            if (qC = !0, OC(!1), "keyboardMouse" === wC.b.get("activeInputDevice")) return;
            const gC = bC.isHolding(zC.timeStamp),
              yC = LC();
            WC({
              ...yC,
              inGame: yC.inGame && (0, GC.c)(),
              padHolding: gC
            }) && CC.add(IC, cC, zC.timeStamp) && (FC("keyboardMouse"), TC = bC.isStickOffRest())
          },
          kC = CC => {
            OC("gamepad" === CC)
          },
          vC = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", zC, vC), window.addEventListener("pointerdown", zC, vC), window.addEventListener("wheel", zC, vC), window.addEventListener("touchstart", IC, vC), window.addEventListener("pointermove", yC, vC), window.addEventListener("pointerout", gC, vC);
        const pC = cC.k.subscribe("appManagerUpdated|activeInputDevice", kC);
        return kC(wC.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", zC, vC), window.removeEventListener("pointerdown", zC, vC), window.removeEventListener("wheel", zC, vC), window.removeEventListener("touchstart", IC, vC), window.removeEventListener("pointermove", yC, vC), window.removeEventListener("pointerout", gC, vC), uC = null, cC.k.unsubscribe(pC), OC(!1)
        }
      },
      sC = () => {
        const [CC, FC] = (0, IC.useState)(kC.o);
        return (0, gC.d)(kC.c, (() => {
          FC((0, kC.o)())
        })), (0, gC.d)(pC.e, (() => {
          FC((0, kC.o)())
        })), CC
      }
  },
  13268: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      d: () => wC
    });
    const IC = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      wC = CC => IC.includes(CC)
  },
  13298: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => GC,
      c: () => vC,
      e: () => kC,
      h: () => yC
    });
    var IC = zC(29),
      wC = zC(2229),
      cC = zC(1670);
    const gC = new Map,
      yC = (CC, FC) => (gC.has(CC) && console.warn(`Gameplay blocker "${CC}" registered twice; the newer one replaces it.`), gC.set(CC, FC), () => {
        gC.get(CC) === FC && gC.delete(CC)
      }),
      kC = () => (0, cC.i)(document.activeElement),
      GC = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [FC, zC] of gC)
          if (!CC.includes(FC) && zC()) return FC;
        return null
      },
      vC = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === IC.b.get("gameState") && (!(0, wC.q)() && (!kC() && null === GC(CC)))
      }
  },
  13229: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => SC,
      C: () => ZC,
      E: () => PC,
      G: () => fC,
      H: () => JC,
      L: () => GC,
      M: () => MC,
      Q: () => NC,
      S: () => wC,
      U: () => IC,
      V: () => VC,
      Y: () => bC,
      ab: () => EC,
      cb: () => WC,
      e: () => QC,
      f: () => xC,
      g: () => pC,
      h: () => kC,
      l: () => yC,
      m: () => HC,
      q: () => UC,
      t: () => aC,
      w: () => cC,
      z: () => nC
    });
    const IC = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      wC = IC.length,
      cC = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(wC).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: CC
        }
      },
      gC = Object.fromEntries(IC.map(((CC, FC) => [CC, FC]))),
      yC = CC => gC[CC],
      kC = function(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const IC = Math.hypot(CC.x, CC.y);
        if (IC <= FC) return {
          x: 0,
          y: 0
        };
        const wC = Math.min(1, (IC - FC) / Math.max(1e-4, zC - FC));
        return {
          x: CC.x / IC * wC,
          y: CC.y / IC * wC
        }
      },
      GC = ["exponential", "linear", "boost"],
      vC = (CC, FC) => {
        const zC = Math.max(0, Math.min(1, CC));
        return "linear" === FC ? zC : zC * zC
      },
      pC = (CC, FC) => {
        const zC = Math.hypot(CC.x, CC.y);
        if (0 === zC) return {
          x: 0,
          y: 0
        };
        const IC = vC(zC, FC);
        return {
          x: CC.x / zC * IC,
          y: CC.y / zC * IC
        }
      },
      nC = .5,
      MC = .3,
      NC = .2,
      iC = yC("LT"),
      tC = yC("RT"),
      JC = CC => CC === iC || CC === tC,
      fC = (CC, FC) => {
        const zC = yC(FC);
        return JC(zC) ? CC[zC] > .35 : CC[zC] >= nC
      },
      UC = (CC, FC) => CC.map(((CC, zC) => JC(zC) ? FC[zC] ? CC > .35 : CC >= .55 : CC >= nC)),
      SC = ["Up", "Down", "Left", "Right"],
      PC = CC => SC.includes(CC),
      WC = function(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(CC.x, CC.y) < FC ? null : Math.abs(CC.x) > Math.abs(CC.y) ? CC.x > 0 ? "Right" : "Left" : CC.y > 0 ? "Down" : "Up"
      },
      VC = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      aC = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      HC = ["default", "slow", "off"],
      RC = 800,
      OC = 250,
      bC = (CC, FC) => "off" === FC ? null : "slow" === FC ? {
        initialDelayMs: Math.max(CC.initialDelayMs, RC),
        intervalMs: Math.max(CC.intervalMs, OC)
      } : CC;
    class xC {
      constructor(CC) {
        this.readTiming = CC, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(CC, FC) {
        return CC ? this.held ? !!(this.timing && FC >= this.nextFireMs) && (this.nextFireMs = FC + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = FC + (null !== (zC = null === (IC = this.timing) || void 0 === IC ? void 0 : IC.initialDelayMs) && void 0 !== zC ? zC : 0), !0) : (this.held = !1, !1);
        var zC, IC
      }
      reset() {
        this.held = !1
      }
    }
    const ZC = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      EC = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class QC {
      constructor(CC) {
        this.timer = CC, this.direction = null
      }
      update(CC, FC) {
        return CC !== this.direction && (this.timer.reset(), this.direction = CC), this.timer.update(null !== CC, FC) ? CC : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13780: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      e: () => cC
    });
    let IC = -1 / 0;
    const wC = () => {
        IC = performance.now()
      },
      cC = CC => performance.now() - IC < CC
  },
  13737: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      g: () => cC
    });
    var IC = zC(13263),
      wC = zC(13229);
    const cC = CC => (0, wC.Y)(CC, (0, IC.k)().buttonRepeat),
      gC = CC => new wC.f((() => cC(CC)))
  },
  13277: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC,
      e: () => gC,
      i: () => kC
    });
    var IC = zC(37),
      wC = zC(13263);
    const cC = (CC, FC) => "shop" === CC && FC ? "shop" : "leaderboard",
      gC = (CC, FC) => "OpenShop" === CC ? "shop" === FC : "OpenLobbyLeaderboard" !== CC || "leaderboard" === FC;
    let yC = !1;
    const kC = CC => {
        CC !== yC && (yC = CC, IC.k.sp(wC.c, (0, wC.k)()))
      },
      GC = () => cC((0, wC.k)().leaderboardButton, yC)
  },
  13271: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => kC,
      F: () => yC,
      H: () => PC,
      L: () => nC,
      N: () => MC,
      P: () => pC,
      Q: () => SC,
      S: () => GC,
      U: () => JC,
      V: () => RC,
      Y: () => UC,
      Z: () => iC,
      _: () => tC,
      b: () => DC,
      bb: () => NC,
      eb: () => fC,
      f: () => qC,
      fb: () => ZC,
      h: () => OC,
      ib: () => cC,
      k: () => gC,
      lb: () => WC,
      m: () => HC,
      n: () => VC,
      nb: () => uC,
      q: () => EC,
      qb: () => aC,
      u: () => QC,
      x: () => vC
    });
    var IC = zC(13259),
      wC = zC(13229);
    const cC = {
        min: 25,
        max: 500,
        step: 5
      },
      gC = {
        min: 25,
        max: 100,
        step: 5
      },
      yC = {
        min: 0,
        max: .4,
        step: .01
      },
      kC = {
        min: 25,
        max: 300,
        step: 5
      },
      GC = {
        min: .5,
        max: 6,
        step: .1
      },
      vC = (CC, FC) => {
        if (!Number.isFinite(CC)) return FC.min;
        const zC = FC.min + Math.round((CC - FC.min) / FC.step) * FC.step,
          IC = Math.min(FC.max, Math.max(FC.min, zC));
        return Math.round(1e3 * IC) / 1e3
      },
      pC = CC => `${Math.round(CC)}%`,
      nC = CC => pC(100 * CC),
      MC = CC => `${CC.toFixed(1)}\xd7`,
      NC = [{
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
      iC = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      tC = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      JC = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      fC = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      UC = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      SC = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      PC = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      WC = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      VC = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      aC = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      HC = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      RC = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      OC = {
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
      bC = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      xC = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      ZC = IC.h.map((CC => {
        let {
          group: FC,
          actions: zC
        } = CC;
        const IC = zC.map((CC => ({
          kind: "action",
          action: CC
        })));
        return {
          titleKey: bC[FC],
          rows: "gameplay" === FC ? [...xC, ...IC] : IC
        }
      })),
      EC = wC.U.filter((CC => "Home" !== CC)),
      QC = 1e4;
    class DC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = CC, this.openButton = FC, this.accepts = zC, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(CC, FC) {
        var zC;
        this.updateIgnored(CC, FC);
        const IC = FC - (null !== (zC = this.startMs) && void 0 !== zC ? zC : FC) >= 250;
        for (const wC of EC)
          if (wC !== this.cancelButton && IC && !this.ignoredUntilMs.has(wC) && CC.wasPressed(wC) && this.accepts(wC)) return {
            kind: "bind",
            button: wC
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (CC.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = FC
        }
        return null === this.cancelDownAtMs ? null : CC.isHeld(this.cancelButton) && FC - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : CC.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(CC) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (CC - this.cancelDownAtMs) / 700)
      }
      updateIgnored(CC, FC) {
        if (null === this.startMs) {
          this.startMs = FC;
          for (const FC of EC) CC.isDown(FC) && this.ignoredUntilMs.set(FC, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, FC + 250)
        }
        for (const [zC, IC] of this.ignoredUntilMs) {
          const wC = CC.isDown(zC);
          IC === 1 / 0 ? wC || zC !== this.openButton ? wC || this.ignoredUntilMs.delete(zC) : this.ignoredUntilMs.set(zC, FC + 250) : FC >= IC ? this.ignoredUntilMs.delete(zC) : wC && this.ignoredUntilMs.set(zC, 1 / 0)
        }
      }
    }
    const uC = 6e3;
    class qC {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(CC, FC) {
        let {
          pressed: zC,
          held: IC
        } = CC;
        if (zC) {
          const CC = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== CC && FC - CC < 1500 ? [...this.pressesAtMs, FC] : [FC], this.pressesAtMs.length >= 3) return 1
        }
        return IC ? (this.downAtMs ??= FC, Math.min(1, (FC - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13797: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      d: () => MC,
      e: () => wC.e,
      i: () => wC.f,
      j: () => wC.g,
      l: () => wC.j
    });
    var IC = zC(3391),
      wC = zC(1654);
    const cC = CC => {
        const FC = [];
        let zC = CC;
        for (; zC && zC !== document.body;) {
          const CC = getComputedStyle(zC).zIndex;
          "auto" !== CC && FC.push(Number(CC) || 0), zC = zC.parentElement
        }
        return FC.reverse()
      },
      gC = (CC, FC) => {
        const zC = Math.max(CC.length, FC.length);
        for (let cC = 0; cC < zC; cC++) {
          var IC, wC;
          const zC = (null !== (IC = CC[cC]) && void 0 !== IC ? IC : 0) - (null !== (wC = FC[cC]) && void 0 !== wC ? wC : 0);
          if (0 !== zC) return zC
        }
        return 0
      },
      yC = (CC, FC) => {
        const zC = gC(cC(CC), cC(FC));
        if (0 !== zC) return zC > 0;
        if (CC.contains(FC)) return !1;
        if (FC.contains(CC)) return !0;
        const IC = CC.compareDocumentPosition(FC);
        return !!(IC & Node.DOCUMENT_POSITION_PRECEDING) || !(IC & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      kC = (CC, FC) => {
        var zC;
        return null !== (zC = yC(CC.root, FC.root)) && void 0 !== zC ? zC : CC.order > FC.order
      },
      GC = (CC, FC) => FC.some((FC => !FC.contains(CC) && !CC.contains(FC) && !0 === yC(FC, CC)));
    let vC = null,
      pC = null,
      nC = -1;
    const MC = () => {
        var CC;
        const FC = null === (CC = document.timeline) || void 0 === CC ? void 0 : CC.currentTime,
          zC = "number" === typeof FC ? FC : null;
        if (null !== zC && zC === pC && nC === (0, wC.b)()) return vC;
        let cC = null;
        const gC = [],
          yC = [...document.querySelectorAll("[data-pad-covers]")].filter(IC.p);
        for (const vC of (0, wC.c)()) {
          const CC = vC.getRoot(),
            FC = !!CC && (0, IC.p)(CC) && !GC(CC, yC);
          if (vC.shown && !FC && gC.push(vC), vC.shown = FC, !CC || !FC) continue;
          const zC = {
            layer: vC,
            root: CC,
            order: vC.order
          };
          cC && !kC(zC, cC) || (cC = zC)
        }
        vC = cC, pC = zC, nC = (0, wC.b)();
        for (const IC of gC)(0, wC.d)(IC);
        return vC
      },
      NC = () => {
        const CC = MC();
        return !(null === CC || void 0 === CC || !CC.layer.close) && (CC.layer.close(), pC = null, !0)
      }
  },
  13928: (CC, FC, zC) => {
    function IC(CC, FC) {
      return 0 === CC.length ? 0 : CC[Math.min(CC.length - 1, Math.floor(FC * CC.length))]
    }

    function wC(CC) {
      return CC.toFixed(1)
    }
    zC.d(FC, {
      b: () => wC,
      c: () => IC
    })
  },
  13921: (CC, FC, zC) => {
    zC.d(FC, {
      D: () => fC,
      G: () => UC,
      I: () => NC,
      J: () => uC,
      K: () => xC,
      L: () => MC,
      b: () => DC,
      e: () => tC,
      i: () => iC,
      j: () => SC,
      n: () => BC,
      p: () => JC,
      t: () => qC,
      v: () => TC,
      z: () => aC
    });
    var IC = zC(37),
      wC = zC(13925),
      cC = zC(13928),
      gC = zC(2370);
    const yC = 40;
    let kC = !1,
      GC = null,
      vC = null,
      pC = 0;

    function nC() {
      let CC = 0;
      return FC => {
        CC >= yC || (CC++, (0, gC.l)("frame", `${FC} at ${(0,cC.b)(performance.now())} ms${CC===yC?" (last of these lines)":""}`))
      }
    }

    function MC() {
      if (pC = 0, kC) return;
      kC = !0, document.hidden && (GC = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (GC = performance.now(), vC = null) : vC = performance.now()
      }));
      const CC = nC();
      IC.k.subscribe("cameraZoomSet", (FC => {
        0 === pC && FC > 0 ? CC(`zoom left first person (to ${FC.toFixed(1)})`) : pC > 0 && 0 === FC && CC("zoom back to first person"), pC = FC
      }));
      const FC = nC(),
        zC = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [wC, cC] of Object.entries(zC)) IC.k.subscribe(wC, (() => {
        FC(`emote wheel asked for (${cC})`)
      }))
    }

    function NC(CC, FC, zC) {
      (0, gC.o)("frame") && (0, gC.l)("frame", `${CC} prewarm ${FC} after ${Math.round(zC)} ms, at ${(0,cC.b)(performance.now())} ms`)
    }

    function iC(CC, FC) {
      (0, gC.o)("frame") && (0, gC.l)("frame", `chat effect prewarm scope ${CC}, worn in the room: [${FC.join(", ")}], at ${(0,cC.b)(performance.now())} ms`)
    }

    function tC(CC, FC, zC) {
      if ((0, gC.o)("frame")) {
        const IC = "menu" === zC ? "for the menu's tiles" : "for a player present";
        (0, gC.l)("frame", `chat effect prewarm drew ${CC} ${IC} after ${Math.round(FC)} ms, at ${(0,cC.b)(performance.now())} ms`)
      }
    }

    function JC(CC, FC, zC) {
      (0, gC.o)("frame") && (0, gC.l)("frame", `emote wheel drawn closed (opacity ${zC}) ${CC} after ${Math.round(FC)} ms, at ${(0,cC.b)(performance.now())} ms`)
    }

    function fC(CC, FC, zC) {
      (0, gC.o)("frame") && (0, gC.l)("frame", `join wait prewarm ${CC} ${FC} after ${Math.round(zC)} ms, at ${(0,cC.b)(performance.now())} ms`)
    }

    function UC() {
      (0, gC.o)("frame") && (0, gC.l)("frame", `join wait prewarm off (joinWarm=off), at ${(0,cC.b)(performance.now())} ms`)
    }

    function SC() {
      (0, gC.o)("frame") && (0, gC.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,cC.b)(performance.now())} ms`)
    }
    const PC = 1e3,
      WC = 5e3,
      VC = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function aC(CC) {
      var FC;
      VC.watching && (VC.frames++, VC.longestMs = Math.max(VC.longestMs, CC), null !== (FC = OC) && void 0 !== FC && FC.tailOver && hC())
    }
    let HC = "unknown",
      RC = null,
      OC = null,
      bC = 0;

    function xC(CC) {
      HC = CC
    }

    function ZC(CC) {
      return CC.join(",")
    }
    let EC = null,
      QC = !1;

    function DC() {
      return QC
    }

    function uC(CC) {
      EC = CC
    }

    function qC(CC, FC) {
      RC = {
        atMs: performance.now(),
        by: CC,
        slots: ZC(FC)
      }
    }

    function dC(CC) {
      return null === GC ? "page not hidden since the frame topic started" : null === vC ? `page hidden ${Math.round(CC-GC)} ms before, not shown since` : `page last hidden ${Math.round(CC-GC)} ms before (for ${Math.round(vC-GC)} ms)`
    }

    function hC() {
      var CC;
      const FC = OC;
      if (null === FC) return;
      OC = null, null !== FC.timer && clearTimeout(FC.timer);
      const {
        longestMs: zC,
        frames: IC
      } = VC;
      VC.watching = !1;
      const wC = performance.now(),
        kC = null !== (CC = FC.closedMs) && void 0 !== CC ? CC : wC,
        GC = `to ${Math.round(wC-kC)} ms after its close ${Math.round(kC-FC.openedMs)} ms in`,
        vC = 0 === IC ? "no drawn frames counted" : `longest frame ${(0,cC.b)(zC)} ms of ${IC}`;
      bC++, (0, gC.l)("frame", `${FC.text}; ${vC} ${GC}${bC===yC?" (last of these lines)":""}`)
    }

    function TC(CC, FC, zC) {
      var IC;
      if (QC = !0, null === (IC = EC) || void 0 === IC || IC(null === RC ? null : performance.now() - RC.atMs), null !== OC && null === OC.closedMs) return;
      if (hC(), !(0, gC.o)("frame") || bC >= yC) return;
      const kC = performance.now(),
        GC = (0, wC.e)(),
        vC = [`emote wheel opened (${CC}) at ${(0,cC.b)(kC)} ms`];
      null === RC ? vC.push("never drawn before", null === GC ? "no render loss" : "a render loss before") : vC.push(`last drawn ${Math.round(kC-RC.atMs)} ms before (${RC.by})`, RC.slots === ZC(FC) ? "slots same" : "slots changed", null !== GC && GC >= RC.atMs ? "a render loss since" : "no render loss since"), vC.push(zC ? "face drawn afresh" : "face same", dC(kC), `backend ${HC}`), OC = {
        openedMs: kC,
        closedMs: null,
        tailOver: !1,
        text: vC.join(", "),
        timer: null
      }, VC.longestMs = 0, VC.frames = 0, VC.watching = !0
    }

    function BC(CC) {
      QC = !1, qC("open", CC);
      const FC = OC;
      null !== FC && null === FC.closedMs && (FC.closedMs = performance.now(), FC.timer = setTimeout((() => {
        FC.tailOver = !0, FC.timer = setTimeout(hC, WC)
      }), PC))
    }
  },
  13810: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      f: () => wC
    });
    var IC = zC(37);
    const wC = "localBlockBroken";

    function cC() {
      return {
        onPlayerChangeBlock(CC, FC, zC, cC, gC, yC) {
          "Air" === yC && IC.k.sp(wC)
        }
      }
    }
  },
  13794: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC
    });
    var IC = zC(1626);

    function wC(CC, FC) {
      var zC, wC;
      try {
        const zC = (0, IC.d)();
        if ("function" === typeof zC) {
          const IC = new zC(CC, FC);
          if (IC.type === CC) return IC
        }
      } catch {}
      const cC = document.createEvent("Event");
      return cC.initEvent(CC, null !== (zC = null === FC || void 0 === FC ? void 0 : FC.bubbles) && void 0 !== zC && zC, null !== (wC = null === FC || void 0 === FC ? void 0 : FC.cancelable) && void 0 !== wC && wC), cC
    }
  },
  13310: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  13316: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13324: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13333: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13338: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13345: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13350: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13358: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13362: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13366: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13372: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13376: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13381: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13387: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13392: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13396: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13402: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13408: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13415: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13422: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13429: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13431: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13435: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13443: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13449: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13458: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13462: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13470: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13476: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13481: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13483: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13490: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13496: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13499: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13502: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13505: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13507: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13510: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13516: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13521: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13526: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13528: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13537: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13544: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13550: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13558: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13567: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13574: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13580: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13583: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13586: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13593: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13602: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13611: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13620: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13623: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13631: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13638: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13646: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13654: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13656: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13665: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13673: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13675: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13678: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13685: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13687: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13693: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13699: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13703: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13705: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13708: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13716: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13718: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13726: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13730: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);