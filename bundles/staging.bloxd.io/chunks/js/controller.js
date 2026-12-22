export const id = 37;
export const ids = [37];
export const modules = {
  12263: (kk, mk, Gk) => {
    var Qk = {
      "./nintendo/A.svg": 12271,
      "./nintendo/B.svg": 12277,
      "./nintendo/Down.svg": 12285,
      "./nintendo/Home.svg": 12294,
      "./nintendo/LB.svg": 12301,
      "./nintendo/LS.svg": 12310,
      "./nintendo/LT.svg": 12316,
      "./nintendo/Left.svg": 12325,
      "./nintendo/LeftStick.svg": 12331,
      "./nintendo/Menu.svg": 12340,
      "./nintendo/RB.svg": 12342,
      "./nintendo/RS.svg": 12345,
      "./nintendo/RT.svg": 12354,
      "./nintendo/Right.svg": 12358,
      "./nintendo/RightStick.svg": 12362,
      "./nintendo/Up.svg": 12368,
      "./nintendo/View.svg": 12375,
      "./nintendo/X.svg": 12382,
      "./nintendo/Y.svg": 12386,
      "./playstation/A.svg": 12394,
      "./playstation/B.svg": 12396,
      "./playstation/Down.svg": 12398,
      "./playstation/Home.svg": 12404,
      "./playstation/LB.svg": 12406,
      "./playstation/LS.svg": 12413,
      "./playstation/LT.svg": 12421,
      "./playstation/Left.svg": 12426,
      "./playstation/LeftStick.svg": 12429,
      "./playstation/Menu.svg": 12435,
      "./playstation/RB.svg": 12444,
      "./playstation/RS.svg": 12451,
      "./playstation/RT.svg": 12453,
      "./playstation/Right.svg": 12460,
      "./playstation/RightStick.svg": 12465,
      "./playstation/Up.svg": 12471,
      "./playstation/View.svg": 12477,
      "./playstation/X.svg": 12482,
      "./playstation/Y.svg": 12491,
      "./steamdeck/A.svg": 12496,
      "./steamdeck/B.svg": 12498,
      "./steamdeck/Down.svg": 12503,
      "./steamdeck/Home.svg": 12511,
      "./steamdeck/LB.svg": 12520,
      "./steamdeck/LS.svg": 12525,
      "./steamdeck/LT.svg": 12534,
      "./steamdeck/Left.svg": 12538,
      "./steamdeck/LeftStick.svg": 12543,
      "./steamdeck/Menu.svg": 12549,
      "./steamdeck/RB.svg": 12552,
      "./steamdeck/RS.svg": 12554,
      "./steamdeck/RT.svg": 12556,
      "./steamdeck/Right.svg": 12560,
      "./steamdeck/RightStick.svg": 12566,
      "./steamdeck/Up.svg": 12575,
      "./steamdeck/View.svg": 12584,
      "./steamdeck/X.svg": 12589,
      "./steamdeck/Y.svg": 12593,
      "./xbox/A.svg": 12597,
      "./xbox/B.svg": 12601,
      "./xbox/Down.svg": 12610,
      "./xbox/Home.svg": 12616,
      "./xbox/LB.svg": 12620,
      "./xbox/LS.svg": 12628,
      "./xbox/LT.svg": 12634,
      "./xbox/Left.svg": 12639,
      "./xbox/LeftStick.svg": 12642,
      "./xbox/Menu.svg": 12645,
      "./xbox/RB.svg": 12648,
      "./xbox/RS.svg": 12656,
      "./xbox/RT.svg": 12659,
      "./xbox/Right.svg": 12664,
      "./xbox/RightStick.svg": 12671,
      "./xbox/Up.svg": 12675,
      "./xbox/View.svg": 12681,
      "./xbox/X.svg": 12684,
      "./xbox/Y.svg": 12688
    };

    function hk(kk) {
      var mk = ck(kk);
      return Gk(mk)
    }

    function ck(kk) {
      if (!Gk.o(Qk, kk)) {
        var mk = new Error("Cannot find module '" + kk + "'");
        throw mk.code = "MODULE_NOT_FOUND", mk
      }
      return Qk[kk]
    }
    hk.keys = function() {
      return Object.keys(Qk)
    }, hk.resolve = ck, kk.exports = hk, hk.id = 12263
  },
  12781: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      g: () => ck,
      i: () => xk,
      m: () => Jk
    });
    var Qk = Gk(2600);

    function hk() {
      var kk, mk;
      return null !== (kk = null === (mk = Qk.c.get("_spectatorHud")) || void 0 === mk ? void 0 : mk.watchingId) && void 0 !== kk ? kk : null
    }

    function ck() {
      return null !== hk()
    }

    function xk(kk) {
      return function() {
        ck() || kk(...arguments)
      }
    }

    function Hk(kk, mk) {
      if (null === kk || void 0 === kk) return !1;
      const Gk = hk();
      return null === Gk ? mk(kk) : `${kk}` === `${Gk}`
    }

    function Jk(kk) {
      let mk = hk();
      return Qk.c.subscribe("_spectatorHud", (() => {
        const Gk = hk();
        Gk !== mk && (mk = Gk, kk(Gk))
      }))
    }
  },
  12224: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => ek,
      c: () => xk,
      f: () => hk,
      j: () => ck,
      m: () => Mk,
      o: () => jk,
      q: () => dk,
      t: () => Hk,
      v: () => Qk,
      z: () => nk
    });
    const Qk = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      hk = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: Qk
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      ck = {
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
      xk = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Hk = kk => {
        var mk;
        return null !== (mk = xk.find((mk => mk.includes(kk)))) && void 0 !== mk ? mk : [kk]
      },
      Jk = Object.fromEntries(hk.flatMap((kk => {
        let {
          group: mk,
          actions: Gk
        } = kk;
        return Gk.map((kk => [kk, mk]))
      }))),
      dk = kk => Jk[kk],
      Zk = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      jk = kk => {
        var mk;
        return [dk(kk), ...null !== (mk = Zk[kk]) && void 0 !== mk ? mk : []]
      },
      Mk = new Set(["menu", "inventory", "keyboard"]),
      nk = {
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
      ek = new Set(["forward", "backward", "left", "right"])
  },
  12215: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => pk,
      D: () => Ik,
      H: () => Zk,
      J: () => ik,
      K: () => Sk,
      b: () => lk,
      f: () => Ck,
      h: () => Mk,
      j: () => nk,
      n: () => Dk,
      r: () => vk,
      t: () => Tk,
      u: () => qk,
      w: () => uk,
      z: () => Lk
    });
    var Qk = Gk(12224),
      hk = Gk(12231),
      ck = Gk(12190),
      xk = Gk(12240);
    const Hk = kk => {
        var mk, Gk;
        return null !== (mk = null === (Gk = Qk.c.find((mk => {
          let [Gk] = mk;
          return Gk === kk
        }))) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : kk
      },
      Jk = (kk, mk) => {
        var Gk;
        const hk = Hk(mk);
        return null !== (Gk = kk[hk]) && void 0 !== Gk ? Gk : Qk.j[hk]
      },
      dk = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((kk => {
        let [mk, Gk] = kk;
        return [
          [mk, Gk],
          [Gk, mk]
        ]
      }))),
      Zk = (kk, mk) => null !== kk && void 0 !== kk ? kk : "nintendo" === mk,
      jk = kk => Zk((0, hk.i)().swapConfirmBack, (0, hk.m)()) && dk.get(kk) || kk,
      Mk = kk => Jk((0, hk.i)().bindings, jk(kk)),
      nk = kk => Qk.j[Hk(jk(kk))],
      ek = Object.keys(Qk.j),
      Xk = kk => "gameplay" === (0, Qk.q)(kk) ? ["gameplay"] : (0, Qk.o)(kk),
      Uk = (kk, mk) => {
        const Gk = Xk(mk);
        return Xk(kk).some((kk => Gk.includes(kk)))
      },
      gk = (kk, mk, Gk) => {
        const hk = Jk(kk, mk),
          xk = new Set((0, Qk.t)(mk)),
          dk = [...xk];
        for (let Qk = dk.pop(); Qk; Qk = dk.pop())
          for (const mk of ek) {
            const ck = Jk(kk, mk);
            xk.has(mk) || ck !== Gk && ck !== hk || !Uk(Qk, mk) || (xk.add(mk), dk.push(mk))
          }
        const Zk = {
          ...kk
        };
        for (const jk of xk) {
          const mk = Jk(kk, jk) === hk ? Gk : hk,
            xk = (0, Qk.o)(jk).some((kk => Qk.m.has(kk)));
          if ((0, ck.E)(mk) && xk) return null;
          Zk[Hk(jk)] = mk
        }
        for (const ck of Object.keys(Zk)) Zk[ck] === Qk.j[ck] && delete Zk[ck];
        return Zk
      },
      lk = (kk, mk) => null !== gk((0, hk.i)().bindings, jk(kk), mk),
      pk = (kk, mk) => {
        if (Mk(kk) === mk) return !0;
        const Gk = gk((0, hk.i)().bindings, jk(kk), mk);
        return !!Gk && ((0, hk.p)({
          bindings: Gk
        }), !0)
      },
      qk = (kk, mk) => {
        const Gk = (0, Qk.t)(mk);
        return ek.filter((mk => Hk(mk) === mk && !Gk.includes(mk) && Jk(kk, jk(mk)) !== Mk(mk)))
      },
      Ck = ["southpaw", "triggersSwapped"],
      Rk = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Pk = kk => Object.keys(Rk[kk]),
      Lk = (kk, mk) => "southpaw" === kk ? mk.swapSticks : Pk(kk).every((Gk => Jk(mk.bindings, Gk) === Rk[kk][Gk])),
      ik = (kk, mk) => {
        const Gk = (0, hk.i)();
        let ck = Gk.bindings;
        for (const hk of Pk(kk)) {
          const Gk = mk ? Rk[kk][hk] : Qk.j[hk];
          if (ck = gk(ck, hk, Gk), !ck) return !1
        }
        return (0, hk.p)({
          swapSticks: "southpaw" === kk ? mk : Gk.swapSticks,
          bindings: ck
        }), !0
      },
      Ik = () => {
        (0, hk.p)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Tk = () => (0, hk.i)().swapSticks ? "RightStick" : "LeftStick",
      vk = () => (0, hk.i)().swapSticks ? "LeftStick" : "RightStick",
      Sk = kk => (0, hk.i)().swapSticks && (0, ck.E)(kk),
      uk = kk => Sk(kk) ? Tk() : vk(),
      Dk = kk => {
        if (Qk.B.has(kk)) return Tk();
        const mk = Qk.z[kk];
        return mk && ("leaderboard" !== mk || (0, xk.f)(kk, (0, xk.d)())) ? Mk(mk) : null
      }
  },
  12183: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ControllerCategory: () => lH,
      ControllerGlyph: () => Ch,
      ControllerRoot: () => gx,
      PadLobbyShortcuts: () => wx,
      PadSneakChip: () => Px,
      PadTooltip: () => ix,
      attachPressToContinue: () => Nx,
      getBoundButton: () => Zk.h,
      getControllerSettings: () => Mk.i,
      getGlyphForNoaAction: () => Zk.n,
      getInventoryCursorState: () => qH,
      getMenuShortcutButton: () => rG,
      getPadGlyphIconName: () => Cx,
      getPadGlyphIconUrl: () => ox,
      getPadRepeatTiming: () => Xk.g,
      handOverPadFocus: () => oH,
      hasActivePad: () => pH,
      isPadSteppingSlots: () => CH
    });
    const Qk = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var hk = Gk(1424),
      ck = Gk(1849),
      xk = Gk(12186),
      Hk = Gk(87),
      Jk = Gk(19),
      dk = Gk(27),
      Zk = Gk(12215),
      jk = Gk(12247),
      Mk = Gk(12231),
      nk = Gk(12254),
      ek = Gk(12190),
      Xk = Gk(12705),
      Uk = Gk(12708),
      gk = Gk(2202);
    const lk = (kk, mk, Gk) => Math.max(mk, Math.min(Gk, kk)),
      pk = kk => Math.min(kk.width, kk.height) / 720,
      qk = kk => Math.max(.15, kk);
    class Ck {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(kk, mk) {
        const Gk = Math.hypot(kk.x, kk.y) >= (kk => Math.max(.3, kk))(mk);
        return this.locked ? (this.locked = Gk, !1) : Gk
      }
    }
    const Rk = (kk, mk) => {
        const Gk = lk(mk.dtMs, 0, 100),
          Qk = Gk / 1e3,
          hk = pk(mk.viewport) * (mk.cursorSpeedPercent / 100),
          ck = (0, ek.m)(mk.stick, qk(mk.moveDeadzone)),
          xk = Math.hypot(ck.x, ck.y),
          Hk = ((kk, mk, Gk) => {
            if (mk < .3) return 0;
            const Qk = Gk / 350;
            return mk >= .85 ? Math.min(1, kk + Qk) : Math.max(0, kk - Qk)
          })(kk.speedRamp, xk, Gk);
        let Jk = kk.x,
          dk = kk.y;
        if (xk > 0) {
          const kk = .45 + .55 * Hk,
            Gk = mk.context.overInteractive ? .45 : 1,
            Zk = 1400 * (kk => {
              const mk = lk(kk, 0, 1);
              return .3 * mk + .7 * mk * mk
            })(xk) * hk * kk * Gk;
          Jk += ck.x / xk * Zk * Qk, dk += ck.y / xk * Zk * Qk
        }
        const Zk = Math.hypot(mk.dpad.x, mk.dpad.y);
        if (Zk > 0) {
          const kk = 500 * hk;
          Jk += mk.dpad.x / Zk * kk * Qk, dk += mk.dpad.y / Zk * kk * Qk
        }
        const jk = mk.context.magnetTarget;
        if (jk && xk < .3 && 0 === Zk) {
          const kk = ((kk, mk, Gk, Qk, hk) => {
            const ck = mk.x - kk.x,
              xk = mk.y - kk.y,
              Hk = Math.hypot(ck, xk);
            if (0 === Hk) return {
              x: 0,
              y: 0
            };
            const Jk = Math.min(Hk, hk * (1 - Qk / .3));
            let dk = ck / Hk * Jk,
              Zk = xk / Hk * Jk;
            if (Qk > 0) {
              const kk = Gk.x / Qk,
                mk = Gk.y / Qk,
                hk = dk * kk + Zk * mk;
              hk < 0 && (dk -= hk * kk, Zk -= hk * mk)
            }
            return {
              x: dk,
              y: Zk
            }
          })({
            x: Jk,
            y: dk
          }, jk, ck, xk, 120 * pk(mk.viewport) * Qk);
          Jk += kk.x, dk += kk.y
        }
        return {
          x: lk(Jk, 0, Math.max(0, mk.viewport.width - 1)),
          y: lk(dk, 0, Math.max(0, mk.viewport.height - 1)),
          speedRamp: Hk
        }
      },
      Pk = kk => {
        const mk = (0, ek.m)(kk, .2);
        return 0 !== mk.x || 0 !== mk.y
      },
      Lk = (kk, mk) => {
        const Gk = (0, ek.m)(kk, .2),
          Qk = Math.hypot(Gk.x, Gk.y);
        if (0 === Qk) return {
          x: 0,
          y: 0
        };
        const hk = Qk * Qk * 1600,
          ck = lk(mk, 0, 100) / 1e3;
        return {
          x: Gk.x / Qk * hk * ck,
          y: Gk.y / Qk * hk * ck
        }
      },
      ik = (kk, mk) => "y" === mk ? kk.scrollHeight > kk.clientHeight + 1 : kk.scrollWidth > kk.clientWidth + 1,
      Ik = (kk, mk) => {
        if (!ik(kk, mk)) return !1;
        const Gk = getComputedStyle(kk),
          Qk = "y" === mk ? Gk.overflowY : Gk.overflowX;
        return "auto" === Qk || "scroll" === Qk
      },
      Tk = (kk, mk, Gk) => {
        for (let ck = kk instanceof HTMLElement ? kk : null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.parentElement) && void 0 !== Qk ? Qk : null; ck; ck = ck.parentElement) {
          var Qk;
          if (Ik(ck, mk)) return ck;
          if (ck === Gk) return null
        }
        if (Gk) return null;
        const hk = document.scrollingElement;
        return hk instanceof HTMLElement && ik(hk, mk) ? hk : null
      },
      vk = new WeakMap,
      Sk = (kk, mk) => {
        const Gk = performance.now(),
          Qk = vk.get(kk);
        if (Qk && Qk.axis === mk && Gk - Qk.atMs < 500 && (!Qk.container || Qk.container.isConnected)) return Qk.container;
        const hk = uk(kk, mk);
        return vk.set(kk, {
          axis: mk,
          atMs: Gk,
          container: hk
        }), hk
      },
      uk = (kk, mk) => {
        let Gk = Ik(kk, mk) ? kk : null,
          Qk = Gk ? Gk.clientWidth * Gk.clientHeight : 0;
        for (const hk of kk.querySelectorAll("*")) {
          const kk = hk.clientWidth * hk.clientHeight;
          kk > Qk && Ik(hk, mk) && (Gk = hk, Qk = kk)
        }
        return Gk
      },
      Dk = (kk, mk, Gk) => "y" === mk ? Gk < 0 ? kk.scrollTop > 0 : kk.scrollTop + kk.clientHeight < kk.scrollHeight - 1 : Gk < 0 ? kk.scrollLeft > 0 : kk.scrollLeft + kk.clientWidth < kk.scrollWidth - 1,
      ak = (kk, mk, Gk) => {
        "y" === mk ? kk.scrollBy({
          top: Gk,
          behavior: "instant"
        }) : kk.scrollBy({
          left: Gk,
          behavior: "instant"
        })
      },
      wk = kk => {
        if (!kk || kk === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const mk = kk.getBoundingClientRect(),
          Gk = Math.max(0, mk.left),
          Qk = Math.max(0, mk.top);
        return new DOMRect(Gk, Qk, Math.min(window.innerWidth, mk.right) - Gk, Math.min(window.innerHeight, mk.bottom) - Qk)
      },
      Ek = (kk, mk) => kk.left < mk.right && mk.left < kk.right && kk.top < mk.bottom && mk.top < kk.bottom;
    var Yk = Gk(68),
      Ok = Gk(1291),
      Kk = Gk.n(Ok),
      bk = Gk(1322);
    let tk = 0,
      Bk = !1;
    class Nk {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(kk) {
        this.element = kk, this.shownKey = "", this.gap = null
      }
      show(kk) {
        const mk = this.element;
        if (!mk) return;
        const Gk = kk ? this.keepOnScreen(mk, kk) : null,
          Qk = Gk ? `${Gk.left},${Gk.top},${Gk.width},${Gk.height}` : "";
        if (Qk === this.shownKey) return;
        const hk = "" === this.shownKey;
        this.shownKey = Qk, mk.classList.toggle("Visible", null !== Gk), Gk && (mk.classList.toggle("Snap", hk), mk.style.width = `${Gk.width}px`, mk.style.height = `${Gk.height}px`, mk.style.transform = `translate(${Gk.left}px, ${Gk.top}px)`, hk && (mk.offsetWidth, mk.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(kk, mk) {
        var Gk;
        const Qk = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Bk){Bk=!0;const kk=document.createElement("div");kk.setAttribute("aria-hidden","true"),kk.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(kk),new ResizeObserver((()=>{tk++})).observe(kk)}return String(tk)})()}`;
        (null === (Gk = this.gap) || void 0 === Gk ? void 0 : Gk.key) !== Qk && (this.gap = {
          px: parseFloat(getComputedStyle(kk).paddingLeft) || 0,
          key: Qk
        });
        const hk = this.gap.px + 2,
          ck = Math.max(mk.left, hk),
          xk = Math.max(mk.top, hk),
          Hk = Math.min(mk.left + mk.width, window.innerWidth - hk),
          Jk = Math.min(mk.top + mk.height, window.innerHeight - hk);
        return Hk <= ck || Jk <= xk ? mk : {
          left: ck,
          top: xk,
          width: Hk - ck,
          height: Jk - xk
        }
      }
    }
    const Wk = kk => {
      let {
        placer: mk,
        className: Gk
      } = kk;
      const Qk = (0, Yk.useCallback)((kk => {
        mk.setElement(kk)
      }), [mk]);
      return (0, bk.jsx)("div", {
        ref: Qk,
        className: Kk()("PadReticle", Gk),
        "aria-hidden": !0
      })
    };
    var Vk = Gk(12715);
    const zk = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Ak = new class {
      constructor() {
        this.state = zk, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(kk) {
        if (mk = this.state, Gk = kk, (mk.visible || Gk.visible) && (mk.visible !== Gk.visible || mk.x !== Gk.x || mk.y !== Gk.y || mk.pressed !== Gk.pressed)) {
          var mk, Gk;
          this.state = kk;
          for (const mk of this.listeners) mk(kk)
        }
      }
      hide() {
        this.set(zk)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    };
    var yk = Gk(12731);
    const Fk = (kk, mk) => {
        let {
          kind: Gk,
          holding: Qk,
          hasPress: hk,
          hasBack: ck,
          slotHasItem: xk
        } = mk;
        switch (kk) {
          case "primary":
            return "slot" === Gk ? "slotPrimary" : "recipe" === Gk || "button" === Gk ? hk ? "pressPrimary" : "click" : "textField" === Gk ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Gk ? "slotSecondary" : "button" !== Gk && "recipe" !== Gk || !hk ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Gk && xk ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Gk && xk && !Qk ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return Qk ? "cancel" : ck ? "pressBack" : "close"
        }
      },
      fk = kk => {
        const mk = [];
        if (kk.hotbarPicking) return mk.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), mk.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), mk;
        if (kk.holding) "slot" === kk.kind ? (mk.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), mk.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === kk.kind && mk.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), mk.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), mk.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), kk.openButtonCloses && mk.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Gk;
          "slot" === kk.kind && kk.slotHasItem ? (mk.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), mk.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), mk.push({
            actions: ["inventoryQuickMove"],
            labelKey: kk.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), mk.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), mk.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== kk.kind && "recipe" !== kk.kind || !kk.pressHints ? "button" === kk.kind || "recipe" === kk.kind ? mk.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === kk.kind && mk.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (kk.pressHints.primary && mk.push({
            actions: ["inventoryPrimary"],
            labelKey: kk.pressHints.primary
          }), kk.pressHints.secondary && mk.push({
            actions: ["inventorySecondary"],
            labelKey: kk.pressHints.secondary
          }));
          const Qk = null === (Gk = kk.pressHints) || void 0 === Gk ? void 0 : Gk.back;
          Qk && mk.push({
            actions: ["inventoryClose"],
            labelKey: Qk
          });
          const hk = [];
          kk.openButtonCloses && hk.push("inventory"), Qk || hk.push("inventoryClose"), hk.length > 0 && mk.push({
            actions: hk,
            labelKey: "inventoryClose"
          })
        }
        return mk.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), kk.hasCategories ? mk.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : kk.hasList && mk.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), mk
      };
    var rk = Gk(12740),
      sk = Gk(3167);
    class km {
      constructor(kk) {
        this.probes = kk, this.byContainer = new Map, this.byParent = new Map
      }
      find(kk, mk) {
        const Gk = Tk(kk, "y", mk);
        if (!Gk) return null;
        let Qk = this.byContainer.get(Gk);
        return Qk || (this.probes.push({
          element: Gk,
          rect: hm(Gk.getBoundingClientRect())
        }), Qk = {
          container: Gk,
          box: wk(Gk),
          group: Qm(Gk)
        }, this.byContainer.set(Gk, Qk)), Qk
      }
      findForParent(kk, mk) {
        let Gk = this.byParent.get(kk);
        return void 0 === Gk && (Gk = this.find(kk, mk), this.byParent.set(kk, Gk)), Gk
      }
    }
    const mm = new WeakMap;
    let Gm = 0;
    const Qm = kk => {
        let mk = mm.get(kk);
        return mk || (mk = "el:" + Gm++, mm.set(kk, mk)), mk
      },
      hm = kk => ({
        left: kk.left,
        top: kk.top,
        width: kk.width,
        height: kk.height
      }),
      cm = kk => kk.width > 0 && kk.height > 0,
      xm = (kk, mk) => cm(kk) && kk.left + kk.width > 0 && kk.top + kk.height > 0 && kk.left < mk.width && kk.top < mk.height,
      Hm = (kk, mk, Gk) => {
        const Qk = kk.top + kk.height / 2;
        return xm(kk, mk) && (!Gk || Qk >= Gk.top && Qk <= Gk.bottom)
      },
      Jm = kk => ({
        x: kk.left + kk.width / 2,
        y: kk.top + kk.height / 2
      }),
      dm = (kk, mk, Gk) => kk < 0 ? Gk >= 0 ? 0 : mk - 1 : ((kk + Gk) % mk + mk) % mk,
      Zm = kk => "Left" === kk || "Right" === kk,
      jm = (kk, mk, Gk) => {
        const Qk = Zm(Gk),
          hk = Qk ? kk.top : kk.left,
          ck = Qk ? kk.height : kk.width,
          xk = Qk ? mk.top : mk.left,
          Hk = Qk ? mk.height : mk.width,
          Jk = Math.max(0, Math.max(xk - (hk + ck), hk - (xk + Hk)));
        return ck > 1.5 * Hk ? {
          gap: Jk,
          offset: Math.max(0, xk - hk) + .1 * Math.max(0, hk - xk)
        } : {
          gap: Jk,
          offset: Math.abs(xk + Hk / 2 - (hk + ck / 2))
        }
      },
      Mm = (kk, mk, Gk) => {
        const Qk = ((kk, mk, Gk) => {
          const Qk = Jm(kk),
            hk = Jm(mk),
            ck = Zm(Gk) ? Math.min(kk.width, mk.width) / 4 : Math.min(kk.height, mk.height) / 4;
          switch (Gk) {
            case "Right":
              return hk.x - Qk.x >= ck ? Math.max(0, mk.left - (kk.left + kk.width)) : null;
            case "Left":
              return Qk.x - hk.x >= ck ? Math.max(0, kk.left - (mk.left + mk.width)) : null;
            case "Down":
              return hk.y - Qk.y >= ck ? Math.max(0, mk.top - (kk.top + kk.height)) : null;
            case "Up":
              return Qk.y - hk.y >= ck ? Math.max(0, kk.top - (mk.top + mk.height)) : null
          }
        })(kk, mk, Gk);
        if (null === Qk) return null;
        const hk = jm(kk, mk, Gk);
        return Qk + 3 * hk.gap + .5 * hk.offset
      },
      nm = (kk, mk) => mk.visible || null !== mk.scrollGroup && mk.scrollGroup === kk.scrollGroup,
      em = (kk, mk, Gk, Qk) => {
        let hk = null,
          ck = 1 / 0;
        for (const xk of mk) {
          if (xk.key === kk.key || !nm(kk, xk) || !Qk(xk)) continue;
          const mk = Mm(kk.rect, xk.rect, Gk);
          null !== mk && mk < ck && (hk = xk, ck = mk)
        }
        return hk
      },
      Xm = (kk, mk, Gk) => {
        const Qk = em(kk, mk, Gk, (() => !0));
        if (!Qk || Zm(Gk) || null === kk.scrollGroup || Qk.scrollGroup === kk.scrollGroup) return Qk;
        const hk = em(kk, mk, Gk, (mk => 0 === jm(kk.rect, mk.rect, Gk).gap));
        return null !== hk && void 0 !== hk ? hk : Qk
      },
      Um = (kk, mk, Gk) => {
        let Qk = null,
          hk = 1 / 0;
        for (const ck of mk) {
          if (!ck.visible || Gk && !Gk(ck)) continue;
          const mk = Jm(ck.rect),
            xk = Math.hypot(mk.x - kk.x, mk.y - kk.y);
          xk < hk && (Qk = ck, hk = xk)
        }
        return Qk
      },
      gm = kk => {
        const {
          rect: mk,
          clip: Gk
        } = kk;
        if (!Gk) return mk;
        const Qk = Math.max(mk.left, Gk.left),
          hk = Math.max(mk.top, Gk.top);
        return {
          left: Qk,
          top: hk,
          width: Math.min(mk.left + mk.width, Gk.left + Gk.width) - Qk,
          height: Math.min(mk.top + mk.height, Gk.top + Gk.height) - hk
        }
      },
      lm = (kk, mk) => mk.x >= kk.left && mk.x < kk.left + kk.width && mk.y >= kk.top && mk.y < kk.top + kk.height,
      pm = (kk, mk) => {
        let Gk = null,
          Qk = 1 / 0;
        for (const hk of mk) {
          const mk = gm(hk);
          (hk.visible || hk.clip) && lm(mk, kk) && (mk.width * mk.height < Qk && (Gk = hk, Qk = mk.width * mk.height))
        }
        return Gk
      },
      qm = kk => {
        let mk = null;
        for (const Gk of kk) {
          if (!Gk.visible) continue;
          if (!mk) {
            mk = Gk;
            continue
          }
          const kk = Math.min(mk.rect.height, Gk.rect.height) / 2,
            Qk = Gk.rect.top - mk.rect.top;
          (Qk < -kk || Math.abs(Qk) <= kk && Gk.rect.left < mk.rect.left) && (mk = Gk)
        }
        return mk
      },
      Cm = (kk, mk, Gk, Qk, hk) => {
        const ck = hk % mk,
          xk = Math.floor(hk / mk);
        return {
          left: kk.left + ck * Gk,
          top: kk.top + xk * Qk,
          width: kk.width,
          height: kk.height
        }
      },
      om = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Rm = ".LazyLoadedItemWrapper",
      Pm = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Lm = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      im = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Im = kk => kk.hasAttribute("data-inven-idx") ? "slot" : kk.hasAttribute("data-recipe-key") ? "recipe" : kk.hasAttribute("data-craft-ingredient") || (0, sk.t)(kk) ? "info" : (0, Vk.L)(kk) ? "textField" : "button",
      Tm = (kk, mk) => "slot" === mk ? Number(kk.getAttribute("data-inven-idx")) : null,
      Sm = kk => kk.matches(Rm) ? kk.querySelector(Pm) : kk,
      um = kk => {
        var mk, Gk;
        return {
          element: kk,
          recipe: null !== (mk = kk && (null === (Gk = Sm(kk)) || void 0 === Gk ? void 0 : Gk.getAttribute("data-recipe-key"))) && void 0 !== mk ? mk : null
        }
      },
      Dm = kk => {
        const mk = Sm(kk);
        if (!mk) return {
          kind: "pending",
          idx: null
        };
        const Gk = Im(mk);
        return {
          kind: Gk,
          idx: Tm(mk, Gk)
        }
      },
      am = kk => {
        const mk = [];
        for (const [Gk, Qk] of Lm) {
          kk.matches(Qk) && mk.push([Gk, kk]);
          for (const hk of kk.querySelectorAll(Qk)) mk.push([Gk, hk])
        }
        return mk
      },
      wm = (kk, mk) => {
        for (const [Gk, Qk] of kk)
          if (Qk.contains(mk)) return Gk;
        return "other"
      },
      Em = (kk, mk, Gk, Qk, hk, ck, xk, Hk) => {
        var Jk;
        const dk = kk.children,
          Zk = hm(dk[0].getBoundingClientRect()),
          jk = [{
            element: dk[0],
            rect: Zk
          }];
        if (ck.push(jk[0]), 0 === Zk.width || 0 === Zk.height) return;
        let Mk = 1;
        for (; Mk < dk.length && Math.abs(dk[Mk].getBoundingClientRect().top - Zk.top) < 1;) Mk++;
        const nk = kk => {
            const mk = {
              element: dk[kk],
              rect: hm(dk[kk].getBoundingClientRect())
            };
            return ck.push(mk), jk.push(mk), mk.rect
          },
          ek = Mk > 1 ? nk(1).left - Zk.left : Zk.width,
          Xk = dk.length > Mk ? nk(Mk).top - Zk.top : Zk.height,
          Uk = xk.find(kk, mk);
        let gk = null;
        if (Uk) {
          var lk;
          const {
            container: kk,
            box: mk
          } = Uk;
          gk = null !== (lk = Hk.get(kk)) && void 0 !== lk ? lk : null, gk || (gk = {
            top: kk.scrollTop,
            left: kk.scrollLeft,
            box: mk,
            viewport: Qk,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Hk.set(kk, gk)), gk.probes.push(...jk)
        }
        const pk = hk.length;
        for (let Pk = 0; Pk < dk.length; Pk++) {
          var qk, Ck, Rk;
          const kk = dk[Pk],
            mk = Cm(Zk, Mk, ek, Xk, Pk),
            ck = kk.firstElementChild ? kk.querySelector(Pm) : null,
            xk = ck ? Im(ck) : "pending";
          hk.push({
            key: Qm(kk),
            rect: mk,
            panel: Gk,
            scrollGroup: null !== (qk = null === Uk || void 0 === Uk ? void 0 : Uk.group) && void 0 !== qk ? qk : null,
            visible: Hm(mk, Qk, null === Uk || void 0 === Uk ? void 0 : Uk.box),
            clip: null !== (Ck = null === Uk || void 0 === Uk ? void 0 : Uk.box) && void 0 !== Ck ? Ck : null,
            element: kk,
            kind: xk,
            idx: ck ? Tm(ck, xk) : null,
            scrollContainer: null !== (Rk = null === Uk || void 0 === Uk ? void 0 : Uk.container) && void 0 !== Rk ? Rk : null
          })
        }
        null === (Jk = gk) || void 0 === Jk || Jk.targets.push(...hk.slice(pk))
      },
      Ym = kk => kk instanceof Element && null !== kk.closest(Rm),
      Om = kk => null !== kk.scrollContainer && Ym(kk.element);
    class Km {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(kk, mk, Gk, Qk) {
        this.latched = {
          source: kk,
          focusKey: mk,
          sinceMs: Gk,
          hold: {
            id: ++this.presses,
            holdMs: Qk
          }
        }
      }
      update(kk, mk, Gk) {
        const Qk = this.latched;
        return Qk ? kk && mk === Qk.focusKey ? Gk - Qk.sinceMs < Qk.hold.holdMs ? null : (this.latched = null, Qk.source) : (this.latched = null, null) : null
      }
      getHold() {
        var kk, mk;
        return null !== (kk = null === (mk = this.latched) || void 0 === mk ? void 0 : mk.hold) && void 0 !== kk ? kk : null
      }
      reset() {
        this.latched = null
      }
    }
    var bm = Gk(12747);
    const tm = {
        kind: "none"
      },
      Bm = kk => ({
        x: kk.clientX,
        y: kk.clientY
      }),
      Nm = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Wm {
      constructor() {
        this.hovered = tm, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(kk, mk, Gk, Qk, hk) {
        const ck = null !== mk ? {
            kind: "slot",
            idx: mk
          } : Gk ? {
            kind: "element",
            element: Gk
          } : tm,
          xk = `${hk}|${Math.round(Qk.clientX)},${Math.round(Qk.clientY)}`,
          Hk = (Jk = this.hovered, dk = ck, "slot" === Jk.kind && "slot" === dk.kind ? Jk.idx === dk.idx : "element" === Jk.kind && "element" === dk.kind ? Jk.element === dk.element : Jk.kind === dk.kind);
        var Jk, dk;
        if (Hk && xk === this.signature) return;
        const Zk = !Hk || hk !== this.holding || "" === this.signature;
        this.signature = xk, this.holding = hk, this.lastPoint = Qk;
        const jk = this.hovered;
        if (this.hovered = ck, "slot" === ck.kind) return this.leaveElement(jk, null, Qk), void(Zk ? kk.hover(ck.idx, Qk) : kk.moveTo(Qk));
        if (Hk) return void("element" === ck.kind ? (0, Vk.o)(ck.element, ck.element, Bm(Qk)) : kk.hover(null, Qk));
        kk.hover(null, Qk);
        const Mk = "element" === ck.kind ? ck.element : null;
        "element" === jk.kind ? (0, Vk.o)(jk.element, Mk, Bm(Qk)) : Mk && (0, Vk.o)(null, Mk, Bm(Qk))
      }
      invalidate() {
        this.signature = ""
      }
      clear(kk) {
        const mk = this.hovered;
        this.hovered = tm, this.signature = "", "none" !== mk.kind && (this.leaveElement(mk, null, this.lastPoint), kk && "slot" === mk.kind && kk.hover(null, this.lastPoint))
      }
      leaveElement(kk, mk, Gk) {
        "element" === kk.kind && (0, Vk.o)(kk.element, mk, Bm(Gk))
      }
    }
    class Vm {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(kk, mk) {
        Pk(kk) && (this.lastTiltedMs = mk)
      }
      allowsClick(kk) {
        return kk - this.lastTiltedMs > 150
      }
    }
    class zm {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(kk) {
        return 0 !== (0, ek.m)(kk, .2).y
      }
      step(kk, mk, Gk) {
        kk !== this.container && (this.container = kk, this.remainder = 0);
        const Qk = Lk(mk, Gk).y;
        if (0 === Qk) return this.remainder = 0, !1;
        const hk = this.remainder + Qk,
          ck = Math.trunc(hk);
        if (this.remainder = hk - ck, 0 === ck) return !1;
        const xk = kk.scrollTop;
        return kk.scrollTop = xk + ck, kk.scrollTop !== xk
      }
      current() {
        var kk;
        return null !== (kk = this.container) && void 0 !== kk && kk.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Am = Gk(12749);
    const ym = "[data-pad-inventory-default]",
      Fm = ".HotBarGameItemsContainer .InvenItem.Selected",
      fm = {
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
      rm = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      sm = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      kG = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      mG = [...sm, ...kG],
      GG = () => {
        return kk = (0, Zk.h)("inventory"), !mG.map(Zk.h).includes(kk) && !(0, ek.E)(kk);
        var kk
      },
      QG = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      hG = (kk, mk) => {
        const Gk = !(null === mk || void 0 === mk || !mk.isHolding());
        return function(kk, mk) {
          const Gk = kk.find((kk => kk.visible && mk(kk)));
          if (Gk) return Gk;
          for (var Qk = arguments.length, hk = new Array(Qk > 2 ? Qk - 2 : 0), ck = 2; ck < Qk; ck++) hk[ck - 2] = arguments[ck];
          for (const xk of hk) {
            const mk = qm(kk.filter(xk));
            if (mk) return mk
          }
          return qm(kk)
        }(kk, (kk => {
          const {
            element: mk
          } = kk;
          return mk.matches(ym) || null !== mk.querySelector(ym) || mk.matches(Fm)
        }), (kk => "slot" === kk.kind ? Gk || null !== kk.idx && !(null === mk || void 0 === mk || !mk.hasItemAt(kk.idx)) : "recipe" === kk.kind || "pending" === kk.kind), (kk => "slot" === kk.kind || "button" === kk.kind))
      };
    class cG {
      constructor() {
        this.set = null, this.observer = new MutationObserver((kk => {
          kk.some((kk => !Ym(kk.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = kk => {
          this.scrolled(kk.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const kk = [],
              mk = [];
            let Gk = !1;
            const Qk = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              hk = new Map,
              ck = new km(mk);
            for (const jk of document.querySelectorAll(om)) {
              const Zk = am(jk);
              Gk ||= null !== jk.querySelector(".CreativeCategoryTab");
              for (const Gk of jk.querySelectorAll(`${Rm}:first-child`)) {
                const xk = Gk.parentElement;
                Em(xk, jk, wm(Zk, xk), Qk, kk, mk, ck, hk)
              }
              for (const Gk of jk.querySelectorAll(Pm)) {
                var xk, Hk, Jk, dk;
                if (Gk.closest(Rm) || Gk.closest("[data-pad-ignore]")) continue;
                const Mk = null === (xk = Gk.parentElement) || void 0 === xk ? void 0 : xk.closest(Pm);
                if (Mk && jk.contains(Mk)) continue;
                const nk = Im(Gk),
                  ek = Tm(Gk, nk);
                if (-1 === ek) continue;
                const Xk = hm(Gk.getBoundingClientRect());
                mk.push({
                  element: Gk,
                  rect: Xk
                });
                const Uk = ck.findForParent(Gk.parentElement, jk),
                  gk = Uk && !hk.has(Uk.container) ? Uk : null;
                (gk ? cm(Xk) : xm(Xk, Qk)) && kk.push({
                  key: Qm(Gk),
                  rect: Xk,
                  panel: wm(Zk, Gk),
                  scrollGroup: null !== (Hk = null === gk || void 0 === gk ? void 0 : gk.group) && void 0 !== Hk ? Hk : null,
                  visible: Hm(Xk, Qk, null === gk || void 0 === gk ? void 0 : gk.box),
                  clip: null !== (Jk = null === gk || void 0 === gk ? void 0 : gk.box) && void 0 !== Jk ? Jk : null,
                  element: Gk,
                  kind: nk,
                  idx: ek,
                  scrollContainer: null !== (dk = null === gk || void 0 === gk ? void 0 : gk.container) && void 0 !== dk ? dk : null
                })
              }
            }
            for (const [jk, Mk] of hk) Mk.holdsOthers = mk.some((kk => kk.element !== jk && jk.contains(kk.element) && !kk.element.closest(Rm)));
            const Zk = new Map;
            for (const jk of kk) Zk.set(jk.element, jk);
            return {
              targets: kk,
              byElement: Zk,
              hasCategories: Gk,
              probes: mk,
              scrollers: hk
            }
          })(), this.observer.disconnect();
          for (const kk of document.querySelectorAll(om)) this.observer.observe(kk, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(kk) {
        !this.set || kk instanceof Element && ((kk, mk) => {
          const Gk = kk.scrollers.get(mk);
          if (!Gk || Gk.holdsOthers || mk.scrollLeft !== Gk.left) return !1;
          const Qk = mk.scrollTop - Gk.top;
          if (0 === Qk) return !0;
          Gk.top = mk.scrollTop;
          for (const hk of Gk.probes) hk.rect.top -= Qk;
          for (const hk of Gk.targets) hk.rect.top -= Qk, hk.visible = Hm(hk.rect, Gk.viewport, Gk.box);
          return !0
        })(this.set, kk) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((kk => {
          return mk = kk.rect, Gk = kk.element.getBoundingClientRect(), !(mk.left === Gk.left && mk.top === Gk.top && mk.width === Gk.width && mk.height === Gk.height);
          var mk, Gk
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const xG = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(ek.z.map((kk => [kk, (0, Xk.c)(ek.C)]))), this.stickRepeat = new ek.c((0, Xk.c)(ek.bb)), this.pageUpTimer = (0, Xk.c)(ek.W), this.pageDownTimer = (0, Xk.c)(ek.W), this.stickGate = new Ck, this.pointer = null, this.activePress = null, this.dropLatch = new Km, this.scroller = new zm, this.scrollStickClick = new Vm, this.hover = new Wm, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new Nk, this.targets = new cG, this.hasCategories = !1, this.wasShowing = !1, this.state = bm.e, this.isActive = () => (0, rk.k)(), this.isShowing = () => "inventory" === jk.d.getActiveConsumerName() && (0, nk.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, rk.g)()), (0, rk.k)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var kk;
            this.reopenSlotIdx = null !== (kk = this.focused ? Dm(this.focused).idx : null) && void 0 !== kk ? kk : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, rk.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = kk => {
            (0, Hk.unstable_batchedUpdates)((() => {
              this.frame(kk)
            }))
          }, this.shouldBlockRealPointer = kk => kk.isTrusted && !(0, gk.l)(kk) && this.isShowing(), this.noteRealPointer = kk => {
            kk instanceof MouseEvent && kk.isTrusted && !(0, gk.l)(kk) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = kk.clientX, this.lastRealPointer.y = kk.clientY)
          }, this.wakePressActs = kk => {
            var mk;
            return kk === (0, Zk.h)("inventoryClose") ? !(null !== (mk = (0, rk.g)()) && void 0 !== mk && mk.isHolding()) : !(kk !== (0, Zk.h)("inventory") || !GG()) || ((0, ek.E)(kk) ? this.isNavButton(kk) : kG.some((mk => (0, Zk.h)(mk) === kk)))
          }
        }
        frame(kk) {
          var mk, Gk, Qk, hk, ck;
          const xk = (0, rk.g)();
          if (!(0, nk.l)()) return void(this.wasShowing && (this.endInteraction(xk), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), kk.wokeDevice && this.focusWakePointer(!(null === xk || void 0 === xk || !xk.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Mk.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const Hk = performance.now();
          this.handleNavigation(kk, Hk), this.handlePanels(kk), this.handlePaging(kk, Hk), this.handleScroll(kk), this.handleButtons(kk, Hk, xk), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Jk = this.ensureFocus(),
            dk = this.focusContext(xk);
          this.ring.show(Jk);
          const jk = "slot" === dk.kind ? dk.idx : null,
            ek = null !== (mk = null === (Gk = dk.actionElement) || void 0 === Gk ? void 0 : Gk.querySelector(".DoCraftItem")) && void 0 !== mk ? mk : dk.actionElement;
          this.pointer ? (this.hover.sync(xk, jk, ek, ((kk, mk) => {
            const Gk = mk ? Nm() : 0;
            return {
              clientX: kk.x - Gk,
              clientY: kk.y - Gk
            }
          })(this.pointer, dk.holding), dk.holding), Ak.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: kk.isHeld((0, Zk.h)("inventoryPrimary"))
          })) : Jk && this.focused && this.hover.sync(xk, jk, ek, ((kk, mk) => {
            if (!mk) return {
              clientX: kk.left + kk.width - 10,
              clientY: kk.top + kk.height / 2 - 10
            };
            const Gk = Nm();
            return {
              clientX: kk.left + kk.width / 2 - Gk,
              clientY: kk.top + kk.height / 2 - Gk
            }
          })(Jk, dk.holding), dk.holding), this.publishState({
            showing: !0,
            kind: dk.kind,
            holding: dk.holding,
            slotHasItem: dk.slotHasItem,
            pressHints: null !== (Qk = null === (hk = dk.press) || void 0 === hk ? void 0 : hk.hints) && void 0 !== Qk ? Qk : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Om(this.focusTarget),
            openButtonCloses: GG(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === dk.kind && !(null === (ck = dk.actionElement) || void 0 === ck || !ck.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(kk) {
          var mk;
          const Gk = (0, nk.c)();
          if (!Gk) return;
          this.targets.revalidate();
          const Qk = this.getTargets().targets;
          this.setFocus(null !== (mk = pm(Gk, Qk)) && void 0 !== mk ? mk : kk ? Um(Gk, Qk, (kk => {
            let {
              rect: mk
            } = kk;
            const Qk = Math.max(mk.left - Gk.x, 0, Gk.x - (mk.left + mk.width)),
              hk = Math.max(mk.top - Gk.y, 0, Gk.y - (mk.top + mk.height));
            return Math.hypot(Qk, hk) <= Math.min(mk.width, mk.height) / 2
          })) : null, !1), "cursor" === (0, Mk.i)().inventoryNavigation && (this.pointer = {
            x: Gk.x,
            y: Gk.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const kk = this.lastRealPointer;
          if (!kk || "keyboardMouse" !== Jk.b.get("activeInputDevice")) return;
          const mk = document.elementFromPoint(kk.x, kk.y);
          mk && (0, Vk.o)(null, mk, kk)
        }
        endInteraction(kk) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const mk of this.dpadTimers.values()) mk.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(kk), this.ring.hide(), this.releasePointer(), this.publishState(bm.e)
        }
        getTargets() {
          const kk = this.targets.get();
          return this.hasCategories = kk.hasCategories, kk
        }
        currentTarget() {
          var kk;
          return this.focused && null !== (kk = this.getTargets().byElement.get(this.focused)) && void 0 !== kk ? kk : null
        }
        readFocusRect() {
          const kk = this.focused;
          if (null === kk || void 0 === kk || !kk.isConnected || !kk.closest(om)) return null;
          const mk = kk.getBoundingClientRect();
          return mk.width > 0 && mk.height > 0 ? {
            left: mk.left,
            top: mk.top,
            width: mk.width,
            height: mk.height
          } : null
        }
        ensureFocus() {
          const kk = this.readFocusRect();
          if (kk || this.pointer) return kk;
          const {
            targets: mk,
            byElement: Gk
          } = this.getTargets();
          let Qk = null,
            hk = !1;
          if (this.lastRect) Qk = Um(Jm(this.lastRect), mk);
          else {
            var ck, xk;
            const kk = ((kk, mk) => {
                const Gk = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Gk ? hG(kk.filter((kk => Gk.contains(kk.element))), mk) : null
              })(mk, (0, rk.g)()),
              Hk = mk.find((kk => null !== kk.idx && kk.idx === this.reopenSlotIdx)),
              Jk = document.querySelector(Fm);
            hk = null !== kk || void 0 !== Hk, Qk = null !== (ck = null !== (xk = null !== kk && void 0 !== kk ? kk : Hk) && void 0 !== xk ? xk : Jk && Gk.get(Jk)) && void 0 !== ck ? ck : qm(mk)
          }
          return this.setFocus(Qk, hk), this.lastRect
        }
        setFocus(kk) {
          let mk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          kk && (this.focused = kk.element, this.focusTarget = kk, this.panelMemory.set(kk.panel, kk.element), mk && kk.scrollContainer && ((kk, mk) => {
            const Gk = kk.getBoundingClientRect(),
              Qk = wk(mk),
              hk = mk.scrollTop;
            return Gk.top < Qk.top ? mk.scrollTop -= Qk.top - Gk.top : Gk.bottom > Qk.bottom && (mk.scrollTop += Gk.bottom - Qk.bottom), mk.scrollTop !== hk
          })(kk.element, kk.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Mk.i)().inventoryNavigation) {
              if (this.lastRect) {
                const kk = Jm(this.lastRect);
                this.pointer = {
                  x: kk.x,
                  y: kk.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const kk = this.lastRect ? Jm(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: kk.x,
            y: kk.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Ak.hide()
        }
        hoverAtPointer() {
          var kk;
          const mk = pm(this.pointer, this.getTargets().targets);
          this.focusTarget = mk, (null === mk || void 0 === mk ? void 0 : mk.element) !== this.focused && (this.focused = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.element) && void 0 !== kk ? kk : null, mk && (this.panelMemory.set(mk.panel, mk.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(kk, mk) {
          const Gk = this.focusTarget,
            Qk = Gk && (0, Mk.i)().cursorMagnetism ? Jm(gm(Gk)) : null;
          this.pointer = Rk(this.pointer, {
            stick: kk.leftStick,
            moveDeadzone: (0, Mk.i)().moveDeadzone,
            dpad: mk,
            dtMs: kk.dtMs,
            cursorSpeedPercent: (0, Mk.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: Qk
            }
          })
        }
        move(kk) {
          this.targets.revalidate();
          const mk = this.currentTarget();
          mk && this.setFocus(Xm(mk, this.getTargets().targets, kk))
        }
        step(kk) {
          const mk = this.pointer;
          if (mk && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((kk, mk, Gk) => {
            var Qk;
            const hk = {
              key: "",
              rect: {
                left: kk.x,
                top: kk.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (Qk = Xm(hk, mk, Gk)) && void 0 !== Qk ? Qk : Um(kk, mk)
          })(mk, this.getTargets().targets, kk));
          this.move(kk)
        }
        isNavButton(kk) {
          return !sm.some((mk => (0, Zk.h)(mk) === kk)) && !(kk === (0, Zk.h)("inventory") && GG())
        }
        handleNavigation(kk, mk) {
          const Gk = (0, Mk.i)().inventoryNavigation,
            Qk = {
              x: 0,
              y: 0
            };
          let hk = null;
          for (const Jk of ek.z) {
            const ck = this.isNavButton(Jk) && kk.isHeld(Jk);
            ck && (Qk.x += fm[Jk].x, Qk.y += fm[Jk].y), this.dpadTimers.get(Jk).update(ck, mk) && "cursor" !== Gk && (hk ??= Jk)
          }
          const ck = this.stickGate.update(kk.leftStick, (0, Mk.i)().moveDeadzone);
          if (hk && (this.step(hk), this.stickGate.lock()), "slot" !== Gk) {
            const mk = ((kk, mk, Gk, Qk) => "hybrid" !== kk ? "cursor" === kk : !Qk && (mk || Gk))(Gk, null !== this.pointer, ck, null !== hk);
            return mk && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(kk, "cursor" === Gk ? Qk : {
              x: 0,
              y: 0
            }))
          }
          const xk = (0, ek.m)(kk.leftStick, (0, Mk.i)().moveDeadzone),
            Hk = this.stickRepeat.update(ck ? (0, ek.fb)(xk) : null, mk);
          Hk && this.move(Hk)
        }
        applyCategoryPlace() {
          const kk = this.placeAfterCategory;
          if (!kk) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const mk = Um(Jm(kk.rect), this.getTargets().targets, (mk => mk.scrollGroup === kk.scrollGroup));
          this.setFocus(mk, !1)
        }
        applyFocusRequest() {
          const kk = (0, rk.t)();
          kk && (this.targets.invalidate(), this.setFocus((0, rk.d)(this.getTargets().targets, kk)))
        }
        handlePanels(kk) {
          var mk, Gk, Qk;
          const hk = kk.wasPressed((0, Zk.h)("inventoryPanelPrevious")),
            ck = kk.wasPressed((0, Zk.h)("inventoryPanelNext"));
          if (!hk && !ck) return;
          const {
            targets: xk
          } = this.getTargets(), Hk = (Jk = ((kk, mk) => {
            const Gk = [];
            for (const hk of kk) hk.visible && !Gk.includes(hk.panel) && Gk.push(hk.panel);
            const Qk = kk => {
              const Qk = mk.indexOf(kk);
              return -1 === Qk ? mk.length + Gk.indexOf(kk) : Qk
            };
            return Gk.sort(((kk, mk) => Qk(kk) - Qk(mk)))
          })(xk, im), dk = null !== (mk = null === (Gk = this.focusTarget) || void 0 === Gk ? void 0 : Gk.panel) && void 0 !== mk ? mk : null, jk = ck ? 1 : -1, 0 === Jk.length ? null : Jk[dm(null === dk ? -1 : Jk.indexOf(dk), Jk.length, jk)]);
          var Jk, dk, jk;
          if (null === Hk) return;
          const Mk = this.panelMemory.get(Hk),
            nk = xk.filter((kk => kk.panel === Hk)),
            ek = null !== (Qk = nk.find((kk => kk.element === Mk && kk.visible))) && void 0 !== Qk ? Qk : hG(nk, (0, rk.g)());
          this.setFocus(ek)
        }
        handlePaging(kk, mk) {
          const Gk = (0, Zk.h)("menuPageUp"),
            Qk = (0, Zk.h)("menuPageDown"),
            hk = this.pageUpTimer.update(kk.isHeld(Gk), mk),
            ck = this.pageDownTimer.update(kk.isHeld(Qk), mk);
          if (!hk && !ck) return;
          const xk = ck ? 1 : -1;
          if (!kk.wasPressed(ck ? Qk : Gk) && this.hasCategories) return;
          if ((kk => {
              const mk = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === mk.length) return !1;
              const Gk = mk.findIndex((kk => kk.classList.contains("Selected"))),
                Qk = mk[dm(Gk, mk.length, kk)];
              return (0, Vk.l)(Qk, (0, Vk.y)(Qk)), !0
            })(xk)) {
            var Hk, Jk;
            this.targets.invalidate();
            const kk = null !== (Hk = null === (Jk = this.focusTarget) || void 0 === Jk ? void 0 : Jk.scrollGroup) && void 0 !== Hk ? Hk : null,
              mk = this.readFocusRect();
            return void(this.placeAfterCategory = null !== kk && mk && !this.pointer ? {
              rect: mk,
              scrollGroup: kk
            } : null)
          }
          const {
            targets: dk
          } = this.getTargets(), jk = this.currentTarget(), Mk = jk && Om(jk) ? jk : dk.find((kk => Om(kk) && kk.visible));
          if (!Mk) return;
          const nk = ((kk, mk, Gk, Qk) => {
            if (null === kk.scrollGroup) return null;
            const hk = Jm(kk.rect),
              ck = hk.x,
              xk = hk.y + ("Down" === Gk ? Qk : -Qk);
            let Hk = null,
              Jk = 1 / 0;
            for (const dk of mk) {
              if (dk.scrollGroup !== kk.scrollGroup || dk.key === kk.key) continue;
              const mk = Jm(dk.rect);
              if ("Down" === Gk ? mk.y <= hk.y : mk.y >= hk.y) continue;
              const Qk = Math.hypot(mk.x - ck, mk.y - xk);
              Qk < Jk && (Hk = dk, Jk = Qk)
            }
            return Hk
          })(Mk, dk, xk > 0 ? "Down" : "Up", Mk.scrollContainer.clientHeight);
          this.setFocus(null !== nk && void 0 !== nk ? nk : Mk)
        }
        handleScroll(kk) {
          var mk, Gk, Qk, hk, ck, xk;
          if (!this.scroller.isScrolling(kk.rightStick)) return void this.scroller.reset();
          const {
            targets: Hk
          } = this.getTargets(), Jk = this.pointer, dk = !Jk && this.focusTarget && Om(this.focusTarget) ? this.focusTarget.scrollContainer : null, Zk = Jk && (null === (mk = Hk.find((kk => kk.clip && lm(kk.clip, Jk)))) || void 0 === mk ? void 0 : mk.scrollContainer), jk = null !== (Gk = null !== (Qk = null !== (hk = this.scroller.current()) && void 0 !== hk ? hk : Zk) && void 0 !== Qk ? Qk : dk) && void 0 !== Gk ? Gk : null === (ck = Hk.find(Om)) || void 0 === ck ? void 0 : ck.scrollContainer;
          if (!jk || !this.scroller.step(jk, kk.rightStick, kk.dtMs)) return;
          this.targets.scrolled(jk);
          const Mk = Jk || (null === (xk = this.focusTarget) || void 0 === xk ? void 0 : xk.scrollContainer) !== jk ? null : this.readFocusRect();
          if (!Mk) return;
          const nk = wk(jk),
            ek = Jm(Mk);
          if (ek.y < nk.top || ek.y > nk.bottom) {
            const kk = this.focusTarget.scrollGroup,
              mk = Um(ek, this.getTargets().targets, (mk => mk.scrollGroup === kk));
            this.setFocus(mk, !1)
          }
        }
        focusContext(kk) {
          const {
            kind: mk,
            idx: Gk
          } = this.focused ? Dm(this.focused) : {
            kind: null,
            idx: null
          }, Qk = this.focused ? Sm(this.focused) : null, hk = Qk ? (0, Am.d)(Qk) : null;
          return {
            kind: mk,
            idx: Gk,
            actionElement: Qk,
            press: hk,
            hasPress: null !== hk,
            hasBack: !(null === hk || void 0 === hk || !hk.back),
            holding: kk.isHolding(),
            slotHasItem: null !== Gk && kk.hasItemAt(Gk)
          }
        }
        handleButtons(kk, mk, Gk) {
          var Qk, hk;
          if (!this.activePress || kk.isHeld(this.activePress.button) && (Qk = this.activePress.target, hk = this.focused, null !== Qk.recipe ? um(hk).recipe === Qk.recipe : hk === Qk.element) || this.releasePress(), this.scrollStickClick.update(kk.rightStick, mk), !this.handleHotbarPick(kk, Gk)) {
            for (const [Qk, hk] of rm) {
              const ck = (0, Zk.h)(hk);
              if (!kk.wasPressed(ck) || "openButton" === Qk && !GG()) continue;
              if ("RS" === ck && !this.scrollStickClick.allowsClick(mk)) continue;
              const xk = this.focusContext(Gk),
                Hk = Fk(Qk, xk);
              Hk && this.runIntent(Hk, xk, ck, Gk)
            }
            this.handleDrop(kk, mk, Gk)
          }
        }
        handleHotbarPick(kk, mk) {
          const Gk = this.hotbarPick;
          if (!Gk) return !1;
          const Qk = kk.wasPressed((0, Zk.h)("inventoryPrimary")) || kk.wasPressed((0, Zk.h)("inventoryHotbarSwap"));
          if (!Qk && !kk.wasPressed((0, Zk.h)("inventoryClose")) && !mk.isHolding()) return !(kk.wasPressed((0, Zk.h)("inventory")) && GG());
          const hk = this.focusTarget;
          Qk && "hotbar" === (null === hk || void 0 === hk ? void 0 : hk.panel) && null !== hk.idx && hk.idx !== Gk.idx && (mk.swapWithHotbar(hk.idx, Gk.idx), this.afterAction()), this.hotbarPick = null;
          const ck = Gk.element.isConnected ? this.getTargets().byElement.get(Gk.element) : void 0;
          return ck && this.setFocus(ck), !0
        }
        startHotbarPick(kk) {
          var mk;
          const {
            targets: Gk,
            byElement: Qk
          } = this.getTargets(), hk = document.querySelector(Fm), ck = null !== (mk = hk && Qk.get(hk)) && void 0 !== mk ? mk : Gk.find((kk => "hotbar" === kk.panel));
          ck && this.focused && (this.hotbarPick = {
            idx: kk,
            element: this.focused
          }, this.setFocus(ck))
        }
        focusKey() {
          return this.focused ? Qm(this.focused) : null
        }
        handleDrop(kk, mk, Gk) {
          const Qk = (0, Zk.h)("inventoryDrop");
          if (kk.wasPressed(Qk)) {
            const kk = (hk = this.focusContext(Gk)).holding ? {
              kind: "held"
            } : "slot" === hk.kind && hk.slotHasItem && null !== hk.idx ? {
              kind: "slot",
              idx: hk.idx
            } : null;
            return void(kk && (this.dropFrom(kk, !1, Gk), this.dropLatch.press(kk, this.focusKey(), mk, Uk.c[(0, Mk.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var hk;
          const ck = this.dropLatch.update(kk.isHeld(Qk), this.focusKey(), mk);
          ck && ((kk, mk, Gk) => "held" === kk.kind ? mk : !mk && Gk(kk.idx))(ck, Gk.isHolding(), Gk.hasItemAt) && (this.dropFrom(ck, !0, Gk), this.afterAction())
        }
        dropFrom(kk, mk, Gk) {
          "held" === kk.kind ? Gk.dropHeld(mk, this.slotPoint()) : Gk.dropSlot(kk.idx, mk)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (kk => {
            const mk = Jm(kk);
            return {
              clientX: mk.x,
              clientY: mk.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(kk, mk, Gk, Qk) {
          const hk = mk.idx,
            ck = mk.actionElement;
          switch (ck && QG.has(kk) && (0, gk.q)(ck), kk) {
            case "slotPrimary":
              Qk.primary(hk, this.slotPoint());
              break;
            case "slotSecondary":
              Qk.secondary(hk, this.slotPoint());
              break;
            case "slotQuickMove":
              Qk.quickMove(hk, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(hk);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(mk.press, "pressPrimary" === kk ? "primary" : "secondary", Gk);
              break;
            case "click":
              (0, Vk.l)(ck, (0, Vk.y)(ck));
              break;
            case "openKeyboard":
              (0, Vk.L)(ck) && (0, Vk.H)(ck);
              break;
            case "pressBack":
              mk.press.back();
              break;
            case "cancel":
              Qk.cancel();
              break;
            case "close":
              return this.releasePress(), void Qk.close()
          }
          this.afterAction()
        }
        startPress(kk, mk, Gk) {
          this.releasePress(), kk.press(mk) && (this.activePress = {
            handlers: kk,
            button: Gk,
            target: um(this.focused)
          })
        }
        releasePress() {
          var kk, mk, Gk;
          null === (kk = this.activePress) || void 0 === kk || null === (mk = (Gk = kk.handlers).release) || void 0 === mk || mk.call(Gk), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(kk) {
          ((kk, mk) => {
            var Gk, Qk, hk, ck, xk, Hk;
            return kk.showing === mk.showing && kk.kind === mk.kind && kk.holding === mk.holding && kk.slotHasItem === mk.slotHasItem && (null === (Gk = kk.pressHints) || void 0 === Gk ? void 0 : Gk.primary) === (null === (Qk = mk.pressHints) || void 0 === Qk ? void 0 : Qk.primary) && (null === (hk = kk.pressHints) || void 0 === hk ? void 0 : hk.secondary) === (null === (ck = mk.pressHints) || void 0 === ck ? void 0 : ck.secondary) && (null === (xk = kk.pressHints) || void 0 === xk ? void 0 : xk.back) === (null === (Hk = mk.pressHints) || void 0 === Hk ? void 0 : Hk.back) && kk.hasCategories === mk.hasCategories && kk.hasList === mk.hasList && kk.openButtonCloses === mk.openButtonCloses && kk.steppingSlots === mk.steppingSlots && kk.hotbarPicking === mk.hotbarPicking && kk.quickMoveToHotbar === mk.quickMoveToHotbar && kk.dropStackHold === mk.dropStackHold
          })(kk, this.state) || (this.state = kk, dk.l.Ij(bm.g, kk))
        }
      },
      HG = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var JG = Gk(12754),
      dG = Gk(439),
      ZG = Gk(2113),
      jG = Gk(1298),
      MG = Gk(1307),
      nG = Gk(2600),
      eG = Gk(4316),
      XG = Gk(4287),
      UG = Gk(12224);
    const gG = "[data-pad-secondary]",
      lG = kk => kk instanceof HTMLElement && (0, sk.o)(kk) && !(0, sk.t)(kk),
      pG = kk => {
        const mk = kk.querySelector(gG);
        if (mk && lG(mk)) return mk;
        for (const hk of null !== (Gk = null === (Qk = kk.parentElement) || void 0 === Qk ? void 0 : Qk.children) && void 0 !== Gk ? Gk : []) {
          var Gk, Qk;
          if (hk !== kk && hk.matches(gG) && lG(hk)) return hk
        }
        return null
      },
      qG = (kk, mk, Gk, Qk) => Math.max(0, Math.max(kk, Gk) - Math.min(mk, Qk)),
      CG = (kk, mk, Gk, Qk) => Math.max(0, Math.min(mk, Qk) - Math.max(kk, Gk)),
      oG = (kk, mk, Gk) => {
        const Qk = (kk.left + kk.right) / 2,
          hk = (kk.top + kk.bottom) / 2,
          ck = (mk.left + mk.right) / 2,
          xk = (mk.top + mk.bottom) / 2;
        if ("Left" === Gk || "Right" === Gk) {
          const Hk = "Right" === Gk ? 1 : -1;
          return {
            forwardGap: "Right" === Gk ? mk.left - kk.right : kk.left - mk.right,
            centreForward: (ck - Qk) * Hk,
            sidewaysGap: qG(kk.top, kk.bottom, mk.top, mk.bottom),
            sidewaysOverlap: CG(kk.top, kk.bottom, mk.top, mk.bottom),
            centreSideways: Math.abs(xk - hk),
            startSideways: Math.abs(mk.top - kk.top),
            fromSidewaysSize: kk.bottom - kk.top,
            toSidewaysSize: mk.bottom - mk.top,
            toLength: mk.right - mk.left
          }
        }
        const Hk = "Down" === Gk ? 1 : -1;
        return {
          forwardGap: "Down" === Gk ? mk.top - kk.bottom : kk.top - mk.bottom,
          centreForward: (xk - hk) * Hk,
          sidewaysGap: qG(kk.left, kk.right, mk.left, mk.right),
          sidewaysOverlap: CG(kk.left, kk.right, mk.left, mk.right),
          centreSideways: Math.abs(ck - Qk),
          startSideways: Math.abs(mk.left - kk.left),
          fromSidewaysSize: kk.right - kk.left,
          toSidewaysSize: mk.right - mk.left,
          toLength: mk.bottom - mk.top
        }
      },
      RG = kk => kk.centreForward > .5 && kk.forwardGap >= -kk.toLength / 2,
      PG = kk => {
        const mk = kk.sidewaysOverlap > 0 ? 0 : 2 * kk.fromSidewaysSize,
          Gk = kk.fromSidewaysSize > 1.5 * kk.toSidewaysSize ? kk.startSideways : kk.centreSideways;
        return Math.max(0, kk.forwardGap) + 3 * kk.sidewaysGap + mk + .1 * Gk
      },
      LG = (kk, mk) => CG(kk.top, kk.bottom, mk.top, mk.bottom) > 0 || mk.bottom - mk.top > mk.right - mk.left,
      iG = (kk, mk, Gk, Qk, hk, ck) => {
        const xk = hk ? TG(kk, mk, Gk, hk) : new Set,
          Hk = SG(kk, mk, Gk, xk);
        return Hk < 0 && xk.size > 0 && ck ? IG(kk, mk, Gk, ck) : Qk && Hk >= 0 ? vG(kk, mk, Gk, Qk, Hk, xk) : Hk
      },
      IG = (kk, mk, Gk, Qk) => {
        const hk = new Set,
          ck = SG(kk, mk, "Up", hk) >= 0,
          xk = SG(kk, mk, "Down", hk) >= 0,
          Hk = new Set;
        return mk.forEach(((mk, Gk) => {
          const hk = mk.top + mk.bottom < kk.top + kk.bottom;
          Qk[Gk] && !(hk ? ck : xk) || Hk.add(Gk)
        })), SG(kk, mk, Gk, Hk)
      },
      TG = (kk, mk, Gk, Qk) => {
        const hk = new Set;
        return "Left" !== Gk && "Right" !== Gk || mk.forEach(((mk, Gk) => {
          Qk[Gk] && CG(kk.top, kk.bottom, mk.top, mk.bottom) <= 0 && hk.add(Gk)
        })), hk
      },
      vG = (kk, mk, Gk, Qk, hk, ck) => {
        const xk = oG(kk, mk[hk], Gk).forwardGap;
        let Hk = hk,
          Jk = Qk[hk],
          dk = 1 / 0;
        return mk.forEach(((mk, Zk) => {
          const jk = Qk[Zk];
          if (ck.has(Zk) || jk < Jk || jk === Jk && Hk === hk) return;
          const Mk = oG(kk, mk, Gk);
          if (!RG(Mk) || Mk.forwardGap < 0 || Mk.forwardGap >= xk) return;
          const nk = PG(Mk);
          (jk > Jk || nk < dk) && (Hk = Zk, Jk = jk, dk = nk)
        })), Hk
      },
      SG = (kk, mk, Gk, Qk) => {
        let hk = -1,
          ck = 1 / 0;
        if (mk.forEach(((mk, xk) => {
            const Hk = ((kk, mk, Gk) => {
              const Qk = oG(kk, mk, Gk);
              if (!RG(Qk)) return null;
              const hk = Math.max(0, Qk.forwardGap);
              return Qk.sidewaysOverlap <= 0 && Qk.sidewaysGap > 2 * (hk + 1) ? null : PG(Qk)
            })(kk, mk, Gk);
            null !== Hk && Hk < ck && !Qk.has(xk) && (ck = Hk, hk = xk)
          })), hk < 0) return -1;
        const xk = mk[hk],
          Hk = oG(kk, xk, Gk).forwardGap;
        let Jk = Hk,
          dk = hk;
        return mk.forEach(((mk, ck) => {
          if (ck === hk || Qk.has(ck) || !((kk, mk, Gk) => {
              const Qk = "Left" === Gk || "Right" === Gk,
                hk = Qk ? CG(kk.top, kk.bottom, mk.top, mk.bottom) : CG(kk.left, kk.right, mk.left, mk.right),
                ck = Qk ? Math.min(kk.bottom - kk.top, mk.bottom - mk.top) : Math.min(kk.right - kk.left, mk.right - mk.left);
              return hk > 0 && hk >= ck / 2
            })(mk, xk, Gk)) return;
          const Zk = oG(kk, mk, Gk);
          RG(Zk) && Zk.forwardGap + Zk.toLength <= Hk + 1 && Zk.forwardGap < Jk && (Jk = Zk.forwardGap, dk = ck)
        })), dk
      },
      uG = (kk, mk) => {
        let Gk = -1,
          Qk = 1 / 0;
        return mk.forEach(((mk, hk) => {
          const ck = Math.max(mk.left - kk.x, 0, kk.x - mk.right),
            xk = Math.max(mk.top - kk.y, 0, kk.y - mk.bottom),
            Hk = Math.hypot(ck, xk);
          Hk < Qk && (Qk = Hk, Gk = hk)
        })), Gk
      },
      DG = (kk, mk) => {
        const Gk = Math.min(kk.bottom - kk.top, mk.bottom - mk.top) / 2;
        return Math.abs(kk.top - mk.top) > Gk ? kk.top - mk.top : kk.left - mk.left
      },
      aG = kk => {
        let mk = -1;
        for (let Gk = 0; Gk < kk.length; Gk++)(mk < 0 || DG(kk[Gk], kk[mk]) < 0) && (mk = Gk);
        return mk
      };
    var wG = Gk(2216),
      EG = Gk(12760),
      YG = Gk(12764);
    const OG = kk => {
        if ("death" !== kk || "inGame" !== Jk.b.get("gameState") || "off" === (0, Mk.i)().quickChat || null === (0, wG.c)()) return !1;
        const mk = (0, Zk.h)("chat");
        return mk !== (0, Zk.h)("menuConfirm") && mk !== (0, Zk.h)("menuBack")
      },
      KG = new EG.b;
    var bG = Gk(6600),
      tG = Gk(12767),
      BG = Gk(12772);
    const NG = kk => {
        let mk = null;
        for (const Gk of kk.querySelectorAll("[data-pad-tabs]"))(0, sk.o)(Gk) && (!mk || Number(Gk.dataset.padTabs) < Number(mk.dataset.padTabs)) && (mk = Gk);
        return mk
      },
      WG = (kk, mk, Gk, Qk) => {
        kk.focusWhenFound((() => {
          const hk = kk.pickInitial(mk);
          if (hk && !Gk.has(hk) && (null === Qk || void 0 === Qk || !Qk.contains(hk))) return hk;
          const ck = ((kk, mk) => {
              const Gk = mk => kk.getEnabledCandidates(mk).filter((kk => !kk.closest("[data-pad-tabs]")));
              for (const Qk of (0, sk.g)(mk)) {
                const kk = Gk(Qk);
                if (kk.length > 0) return kk
              }
              return Gk(mk)
            })(kk, mk).filter((kk => !Gk.has(kk))),
            xk = aG(ck.map((kk => kk.getBoundingClientRect())));
          return xk >= 0 ? ck[xk] : null
        }), 3e3)
      },
      VG = (kk, mk, Gk, Qk) => {
        var hk;
        const ck = ((kk, mk) => {
          if (0 === kk.length) return null;
          const Gk = kk.findIndex((kk => "true" === kk.dataset.padSelected));
          return Gk < 0 ? mk > 0 ? kk[0] : kk[kk.length - 1] : kk[(Gk + mk + kk.length) % kk.length]
        })([...Gk.querySelectorAll("[data-pad-tab]")].filter((kk => (0, sk.o)(kk) && !(0, sk.t)(kk))), Qk);
        if (!ck) return;
        const xk = null !== (hk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== hk ? hk : null,
          Hk = !(null === xk || void 0 === xk || !xk.isConnected) && Gk.contains(xk),
          Jk = kk && !Hk ? new Set(kk.getEnabledCandidates(mk)) : null;
        (0, Vk.e)(ck), kk && (Jk ? WG(kk, mk, Jk, Gk) : kk.setFocus(ck, {
          byUser: !0
        }))
      },
      zG = kk => {
        var mk;
        const Gk = wk(null !== (mk = Tk(kk, "x")) && void 0 !== mk ? mk : kk),
          Qk = (0, sk.c)(kk).filter((kk => !(0, sk.t)(kk))),
          hk = Qk.filter((kk => Ek(kk.getBoundingClientRect(), Gk)));
        return (hk.length > 0 ? hk : Qk).sort(((kk, mk) => DG(kk.getBoundingClientRect(), mk.getBoundingClientRect())))
      },
      AG = (kk, mk, Gk) => {
        const Qk = [...mk.querySelectorAll("[data-pad-row]")].filter(sk.o),
          hk = kk.getFocused(),
          ck = hk ? Qk.findIndex((kk => kk.contains(hk))) : -1;
        let xk = 0,
          Hk = Gk > 0 ? 0 : Qk.length - 1;
        if (ck >= 0 && hk) xk = Math.max(0, zG(Qk[ck]).indexOf(hk)), Hk = ck + Gk;
        else if (hk) {
          const kk = hk.getBoundingClientRect(),
            mk = Qk.map((mk => {
              const Qk = mk.getBoundingClientRect();
              return Gk > 0 ? Qk.top >= kk.top : Qk.bottom <= kk.bottom
            }));
          Hk = Gk > 0 ? mk.indexOf(!0) : mk.lastIndexOf(!0)
        }
        for (let Jk = Hk; Jk >= 0 && Jk < Qk.length; Jk += Gk) {
          const mk = zG(Qk[Jk]);
          if (mk.length > 0) return void kk.setFocus(mk[Math.min(xk, mk.length - 1)], {
            byUser: !0
          })
        }
      },
      yG = (kk, mk, Gk) => {
        var Qk, hk;
        const ck = null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.getFocused()) && void 0 !== Qk ? Qk : null,
          xk = null !== ck && void 0 !== ck && ck.closest("[data-pad-row]") ? "x" : "y",
          Hk = null !== (hk = ck ? Tk(ck, xk, mk) : null) && void 0 !== hk ? hk : Sk(mk, xk);
        if (!Hk) return;
        const Jk = ck ? (0, Vk.y)(ck) : null;
        if (ak(Hk, xk, Gk * ("y" === xk ? Hk.clientHeight : Hk.clientWidth) * .85), !kk || !Jk) return;
        const dk = wk(Hk),
          Zk = kk.getEnabledCandidates(mk).filter((kk => Hk.contains(kk) && Ek(kk.getBoundingClientRect(), dk))),
          jk = uG(Jk, Zk.map((kk => kk.getBoundingClientRect())));
        jk >= 0 && kk.setFocus(Zk[jk], {
          scroll: !1,
          byUser: !0
        })
      };
    let FG = null;
    const fG = (kk, mk) => {
        var Gk, Qk;
        const hk = mk.querySelector("[data-pad-friends-column]"),
          ck = kk.getFocused();
        if (!hk || !ck || !hk.contains(ck)) return !1;
        const xk = kk.getEnabledCandidates(mk).filter((kk => !hk.contains(kk))),
          Hk = uG((0, Vk.y)(ck), xk.map((kk => kk.getBoundingClientRect()))),
          Jk = null === (Gk = FG) || void 0 === Gk ? void 0 : Gk.deref();
        return kk.setFocus(null !== Jk && void 0 !== Jk && Jk.isConnected ? Jk : null !== (Qk = xk[Hk]) && void 0 !== Qk ? Qk : null, {
          byUser: !0
        }), !0
      },
      rG = kk => {
        const mk = (0, Zk.h)(kk);
        return (0, ek.E)(mk) || UG.v.some((kk => (0, Zk.h)(kk) === mk)) ? null : mk
      },
      sG = (kk, mk) => {
        const Gk = rG(mk);
        return null !== Gk && kk.wasPressed(Gk)
      },
      kQ = () => ((0, JG.d)(), (0, BG.d)("padMenuShortcut")),
      mQ = () => (0, eG.d)(Jk.b.get("gameState"), {
        lobbyLeaderboardInfo: nG.c.get("lobbyLeaderboardInfo"),
        lobbyManage: nG.c.get("lobbyManage")
      }),
      GQ = kk => null !== kk.closest(".Dropdown-root") || null !== kk.querySelector(".Dropdown-root.is-open"),
      QQ = kk => null !== (0, tG.e)() && "popup" !== kk.layer.kind && !NG(kk.root) && !GQ(kk.root),
      hQ = (0, Xk.c)(ek.W),
      cQ = (0, Xk.c)(ek.W),
      xQ = (kk, mk, Gk) => {
        if (((kk, mk) => {
            const Gk = (0, Zk.h)("chat");
            return OG(mk) && kk.isHeld(Gk) ? "hold" === KG.update(kk.wasPressed(Gk), kk.isHeld(Gk), performance.now(), Uk.c[(0, Mk.i)().tapHoldTime].wheelMs) && (jk.d.consumeButton(Gk), dk.l.Ij(YG.n), !0) : (KG.release(), !1)
          })(mk, Gk.layer.kind)) return !0;
        const Qk = Gk.root;
        for (const [xk, Hk] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (mk.wasPressed((0, Zk.h)(xk))) {
            const mk = GQ(Qk) ? null : NG(Qk);
            if (mk) VG(kk, Qk, mk, Hk);
            else if (QQ(Gk)) {
              var hk;
              const mk = kk ? new Set(kk.getEnabledCandidates(Qk)) : null;
              null !== (hk = (0, tG.e)()) && void 0 !== hk && hk(Hk) && kk && mk && WG(kk, Qk, mk, null)
            } else kk && AG(kk, Qk, Hk);
            return !0
          } for (const [xk, Hk, Jk] of [
            ["menuPageUp", -1, hQ],
            ["menuPageDown", 1, cQ]
          ]) {
          const Gk = (0, Zk.h)(xk);
          if (mk.wasPressed(Gk) && Jk.reset(), Jk.update(mk.isHeld(Gk), performance.now())) return yG(kk, Qk, Hk), !0
        }
        const ck = "popup" === Gk.layer.kind;
        if (sG(mk, "pause")) return ck || (0, ZG.s)() && "menu" !== Gk.layer.kind || (0, bG.d)(kQ()), !0;
        if (sG(mk, "leaderboard")) {
          if ("home" === Gk.layer.kind)(kk => {
            const mk = [...kk.querySelectorAll("[data-pad-notifications]")].find(sk.o);
            mk && (0, Vk.e)(mk)
          })(Qk);
          else if (!ck) {
            const mk = mQ(),
              Gk = mk ? (0, XG.x)() : null,
              hk = kk && mk && null === Gk && (0, MG.l)(jG.f.stack()) ? new Set(kk.getEnabledCandidates(Qk)) : null;
            (0, ZG.P)(kQ(), mk, Gk), kk && hk && WG(kk, Qk, hk, null)
          }
          return !0
        }
        return !1
      },
      HQ = (kk, mk, Gk) => {
        if (xQ(kk, mk, Gk)) return !0;
        const Qk = "home" === Gk.layer.kind;
        if (mk.wasPressed((0, Zk.h)("menuSecondary"))) {
          const mk = kk.getFocused(),
            hk = mk ? pG(mk) : null;
          if (hk) return (0, Vk.e)(hk), !0;
          if (Qk) {
            const mk = Gk.root.querySelector("[data-pad-search] input");
            return mk && (0, sk.s)(mk, Gk.root) ? (kk.setFocus(mk, {
              byUser: !0
            }), (0, Vk.e)(mk)) : Jk.b.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!Qk || !sG(mk, "inventory")) && (((kk, mk) => {
          var Gk, Qk;
          const hk = mk.querySelector("[data-pad-friends-column]");
          if (!hk || !(0, sk.o)(hk)) return void(0, ZG.M)((0, BG.d)("padMenuShortcut"), dG.p.SOCIAL);
          if (fG(kk, mk)) return;
          const ck = null !== (Gk = null === (Qk = hk.querySelector("[data-pad-friends-start]")) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== Gk ? Gk : -1 / 0,
            xk = kk.getEnabledCandidates(hk),
            Hk = xk.filter((kk => kk.getBoundingClientRect().top >= ck)),
            Jk = Hk.length > 0 ? Hk : xk,
            dk = aG(Jk.map((kk => kk.getBoundingClientRect())));
          kk.setFocus(dk >= 0 ? Jk[dk] : null, {
            byUser: !0
          })
        })(kk, Gk.root), !0)
      },
      JQ = kk => {
        var mk, Gk, Qk;
        const hk = (0, Vk.z)(kk);
        if (null !== hk) return hk;
        const ck = (null !== (mk = null !== (Gk = null !== (Qk = kk.getAttribute("aria-label")) && void 0 !== Qk ? Qk : kk.getAttribute("title")) && void 0 !== Gk ? Gk : kk.textContent) && void 0 !== mk ? mk : "").replace(/\s+/g, " ").trim();
        return ck ? `${kk.tagName}:${ck.slice(0,100)}` : null
      };
    class dQ {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(kk) {
        const mk = this.history.indexOf(kk);
        if (mk >= 0) {
          for (const kk of this.history.splice(mk + 1)) this.remembered.delete(kk);
          return !0
        }
        return this.remembered.delete(kk), this.history.push(kk), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(kk) {
        this.remembered.delete(kk);
        const mk = this.history.indexOf(kk);
        mk >= 0 && this.history.splice(mk, 1)
      }
      remember(kk, mk, Gk, Qk) {
        const hk = JQ(mk),
          ck = (0, Vk.z)(mk),
          xk = null !== ck && ((kk, mk) => {
            let Gk = 0;
            for (const Qk of kk.querySelectorAll("[data-pad-key], [href]"))
              if ((Qk.getAttribute("data-pad-key") === mk || Qk.getAttribute("href") === mk) && (Gk++, Gk > 1)) return !0;
            return !1
          })(Gk, ck) ? Math.max(0, this.twins(Qk(), ck).indexOf(mk)) : 0;
        this.remembered.set(kk, {
          element: new WeakRef(mk),
          identity: hk,
          ordinal: xk
        })
      }
      has(kk) {
        return this.remembered.has(kk)
      }
      recall(kk, mk) {
        var Gk, Qk;
        const hk = this.remembered.get(kk);
        if (!hk) return null;
        const ck = hk.element.deref();
        if (ck && mk.includes(ck)) return ck;
        if (null === hk.identity) return null;
        const xk = this.twins(mk, hk.identity);
        return null !== (Gk = null !== (Qk = xk[hk.ordinal]) && void 0 !== Qk ? Qk : xk[0]) && void 0 !== Gk ? Gk : null
      }
      twins(kk, mk) {
        return kk.filter((kk => JQ(kk) === mk))
      }
    }
    var ZQ = Gk(12776);
    const jQ = () => {
        var kk, mk;
        return null !== (kk = null === (mk = (0, ZQ.d)()) || void 0 === mk ? void 0 : mk.root) && void 0 !== kk ? kk : null
      },
      MQ = kk => kk ? {
        ...kk,
        root: jQ()
      } : null;
    let nQ = null,
      eQ = null,
      XQ = (0, Mk.i)().menuNavigation,
      UQ = null;
    const gQ = new Ck;
    let lQ = null;
    dk.l.subscribe(Mk.e, (() => {
      const kk = (0, Mk.i)().menuNavigation;
      kk !== XQ && (XQ = kk, nQ = null, eQ = null)
    }));
    const pQ = () => {
        var kk;
        return null !== (kk = nQ) && void 0 !== kk ? kk : (0, Mk.i)().menuNavigation
      },
      qQ = kk => {
        if (PQ()) {
          if (UQ = MQ(kk), "hybrid" === pQ()) return gQ.lock(), void(eQ = eQ ? null : jQ());
          nQ = "focus" === pQ() ? "cursor" : "focus"
        }
      },
      CQ = () => {
        const kk = UQ;
        return UQ = null, kk
      };
    let oQ = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const RQ = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Gk = oQ.root === kk,
          Qk = Gk ? oQ.firstSeenMs : mk,
          hk = oQ.has || mk - Qk > 1e3;
        return (!Gk || !hk || mk - oQ.atMs > 250) && (oQ = {
          root: kk,
          firstSeenMs: Qk,
          atMs: mk,
          has: (0, sk.k)(kk)
        }), oQ.has
      },
      PQ = () => {
        const kk = jQ();
        return null !== kk && RQ(kk)
      },
      LQ = () => {
        const kk = (0, ZQ.d)();
        return eQ && (null === kk || void 0 === kk ? void 0 : kk.root) !== eQ && (eQ = null), (kk => {
          let {
            mode: mk,
            hasLayer: Gk,
            hasCandidates: Qk,
            hybridCursorEngaged: hk
          } = kk;
          return Gk ? "cursor" !== mk && Qk() ? "hybrid" === mk && hk ? "cursor" : "focus" : "cursor" : null
        })({
          mode: pQ(),
          hasLayer: null !== kk,
          hasCandidates: () => null !== kk && RQ(kk.root),
          hybridCursorEngaged: null !== eQ
        })
      },
      iQ = () => "hybrid" === pQ() && PQ(),
      IQ = "pad-focused";
    var TQ = Gk(6959),
      vQ = Gk(10412);
    const SQ = "[data-pad-destructive]",
      uQ = `${SQ}, [data-pad-back]`,
      DQ = kk => ({
        rect: kk.getBoundingClientRect(),
        destructive: kk.matches(SQ),
        closes: null !== kk.closest("[data-pad-close-button]"),
        unavailable: kk.matches("[data-pad-unavailable]")
      }),
      aQ = kk => {
        let {
          destructive: mk,
          closes: Gk,
          unavailable: Qk
        } = kk;
        return mk ? Gk ? 2 : 3 : Qk ? 1 : 0
      },
      wQ = kk => {
        let mk = -1;
        for (let Gk = 0; Gk < kk.length; Gk++) {
          if (mk < 0) {
            mk = Gk;
            continue
          }
          const Qk = kk[Gk],
            hk = kk[mk];
          aQ(Qk) === aQ(hk) ? DG(Qk.rect, hk.rect) < 0 && (mk = Gk) : aQ(Qk) < aQ(hk) && (mk = Gk)
        }
        return mk
      },
      EQ = "[data-pad-tabs]",
      YQ = "[data-pad-tab]",
      OQ = (kk, mk) => {
        const Gk = kk.querySelector(`${YQ}[data-pad-selected='true']`);
        return Gk && mk.includes(Gk) ? Gk : null
      },
      KQ = (kk, mk) => {
        for (let Gk = kk.parentElement; Gk && mk.contains(Gk); Gk = Gk.parentElement)
          for (const mk of Gk.querySelectorAll("[data-pad-tab-panel]"))
            if (!mk.contains(kk)) return mk;
        return null
      };
    class bQ {
      constructor() {
        this.contentReturn = null
      }
      redirect(kk, mk, Gk, Qk) {
        var hk, ck;
        const xk = kk.closest(EQ),
          Hk = mk.closest(EQ);
        var Jk;
        if (Hk && Hk !== xk) return xk || (this.contentReturn = new WeakRef(kk)), null !== (Jk = OQ(Hk, Gk)) && void 0 !== Jk ? Jk : mk;
        const dk = xk && !Hk ? KQ(xk, Qk) : null;
        if (null === dk || void 0 === dk || !dk.contains(mk)) return mk;
        const Zk = null === (hk = this.contentReturn) || void 0 === hk ? void 0 : hk.deref();
        return Zk && dk.contains(Zk) && Gk.includes(Zk) ? Zk : null !== (ck = this.pickRegionStart(dk, Tk(mk, "y", Qk), Gk)) && void 0 !== ck ? ck : mk
      }
      findTabContent(kk, mk, Gk) {
        const Qk = kk.closest(EQ);
        if (!Qk || !kk.matches(YQ) || Qk.contains(mk)) return null;
        const hk = KQ(Qk, Gk);
        return null !== hk && void 0 !== hk && hk.contains(mk) ? hk : null
      }
      pickContentStart(kk, mk, Gk) {
        return this.contentReturn = null, this.pickRegionStart(kk, Tk(kk, "y", Gk), mk)
      }
      backToStrip(kk, mk, Gk) {
        if (kk.closest(EQ)) return null;
        const Qk = NG(Gk);
        for (const ck of Gk.querySelectorAll(EQ)) {
          var hk;
          if (Number(ck.dataset.padTabs) <= 1 || ck === Qk) continue;
          const xk = OQ(ck, mk);
          if (xk && null !== (hk = KQ(ck, Gk)) && void 0 !== hk && hk.contains(kk)) return this.contentReturn = new WeakRef(kk), xk
        }
        return null
      }
      pickRegionStart(kk, mk, Gk) {
        const Qk = wk(mk),
          hk = kk => {
            const mk = Gk.filter((mk => kk.contains(mk) && !mk.closest(EQ) && Ek(mk.getBoundingClientRect(), Qk))),
              hk = wQ(mk.map(DQ));
            return hk >= 0 ? mk[hk] : null
          };
        for (const ck of (0, sk.g)(kk)) {
          const kk = hk(ck);
          if (kk) return kk
        }
        for (const ck of kk.querySelectorAll(EQ)) {
          const kk = OQ(ck, Gk);
          if (kk) return kk
        }
        return hk(kk)
      }
    }
    const tQ = "[data-pad-default-focus], .Dropdown-option.is-selected",
      BQ = ".Dropdown-root.is-open > .Dropdown-menu",
      NQ = "[data-pad-no-step-in]",
      WQ = "[data-pad-tabs]",
      VQ = "[data-pad-press-area]",
      zQ = kk => {
        let mk = kk;
        for (let Gk = 0; mk && Gk <= 4; Gk++, mk = mk.parentElement) {
          const Gk = mk.querySelector(".CircleInfo");
          if (Gk) return mk === kk || mk.querySelectorAll(sk.b).length <= 1 ? Gk : null;
          if (mk !== kk && mk.querySelectorAll(sk.b).length > 1) return null
        }
        return null
      },
      AQ = (kk, mk, Gk) => {
        (0, Vk.o)(kk, mk, Gk);
        const Qk = null !== kk && void 0 !== kk && kk.isConnected ? zQ(kk) : null,
          hk = zQ(mk);
        Qk !== hk && (0, Vk.o)(Qk, hk, hk ? (0, Vk.y)(hk) : Gk, {
          leaveBelow: kk,
          enterBelow: mk
        })
      },
      yQ = kk => kk.getBoundingClientRect(),
      FQ = (kk, mk, Gk) => {
        const Qk = new Set(Gk);
        for (let hk = kk; hk; hk = hk === mk ? null : hk.parentElement)
          if (Qk.has(hk)) return hk;
        return null
      },
      fQ = (kk, mk) => !kk.root || kk.root === mk || mk.matches(BQ) && kk.root.contains(mk);
    const rQ = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new dQ, this.tabStripNav = new bQ, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Xk.c)(ek.t), this.dpadRepeats = new Map(ek.z.map((kk => [kk, (0, Xk.c)(ek.C)]))), this.stickRepeat = new ek.c((0, Xk.c)(ek.bb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const kk = jk.d.register({
            name: "focus",
            isActive: () => (0, nk.l)() && "focus" === LQ(),
            onFrame: kk => {
              this.onFrame(kk)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: kk => (0, jk.e)(kk) || kk === (0, Zk.h)("menuConfirm") && (0, Vk.D)((0, nk.c)())
          }),
          mk = (0, ZQ.e)((kk => {
            const mk = (0, ZQ.l)(kk);
            null === kk.memoryKey && this.memory.forget(mk), mk === this.layerKey && (this.layerKey = null)
          }));
        let Gk = -1 / 0;
        const Qk = xk.e.onFrame((kk => {
            (0, nk.l)() || kk.timestampMs - Gk < 100 || (Gk = kk.timestampMs, (0, ZQ.d)())
          })),
          hk = kk => {
            kk.isTrusted && kk.target instanceof Element && xk.e.getActivePad() && this.noteChosenStop(kk.target)
          };
        return document.addEventListener("click", hk, !0), () => {
          kk(), mk(), Qk(), document.removeEventListener("click", hk, !0), this.deactivate()
        }
      }
      noteChosenStop(kk) {
        var mk, Gk;
        const Qk = (0, ZQ.d)();
        if (!Qk || !Qk.root.contains(kk)) return;
        const hk = null !== (mk = null === (Gk = kk.closest(".Dropdown-root")) || void 0 === Gk ? void 0 : Gk.querySelector(".Dropdown-control")) && void 0 !== mk ? mk : kk,
          ck = FQ(hk, Qk.root, this.getEnabledCandidates(Qk.root));
        if (!ck) return;
        const xk = (0, ZQ.l)(Qk.layer);
        xk === this.layerKey && Qk.root === this.layerRoot || this.beginLayer(Qk, xk), this.wasActive ? this.setFocus(ck, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = ck, this.lastFocusedCentre = (0, Vk.y)(ck), this.rememberFocus(ck), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
      deactivate() {
        var kk;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const kk of this.dpadRepeats.values()) kk.reset();
          this.stickRepeat.reset(), null !== (kk = this.focused) && void 0 !== kk && kk.isConnected && AQ(this.focused, null, (0, Vk.y)(this.focused)), this.notify()
        }
      }
      setFocus(kk) {
        var mk;
        let {
          scroll: Gk = !0,
          byUser: Qk = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Qk && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), kk === this.focused) return;
        const hk = null !== (mk = this.focused) && void 0 !== mk && mk.isConnected ? this.focused : null;
        if (this.focused = kk, kk) {
          Gk && (kk.classList.add(IQ), kk.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), Qk && ((kk, mk) => {
            const Gk = mk.closest("[data-pad-friends-column]");
            Gk && kk && !Gk.contains(kk) && (FG = new WeakRef(kk))
          })(hk, kk);
          const mk = (0, Vk.y)(kk);
          this.lastFocusedCentre = mk, this.movedInLayer && this.rememberFocus(kk), AQ(hk, kk, mk), "false" === kk.getAttribute("aria-pressed") && kk.closest("[data-pad-select-on-focus]") && (0, Vk.e)(kk)
        } else hk && AQ(hk, null, (0, Vk.y)(hk));
        this.notify()
      }
      rememberFocus(kk) {
        const mk = this.layerRoot;
        this.layerKey && mk && this.memory.remember(this.layerKey, kk, mk, (() => this.getEnabledCandidates(mk)))
      }
      noteCursorActivation(kk) {
        const mk = (0, ZQ.d)();
        if (!mk || !mk.root.contains(kk)) return;
        const Gk = this.getEnabledCandidates(mk.root),
          Qk = new Set(Gk);
        let hk = kk;
        for (; hk && !Qk.has(hk);) hk = hk === mk.root ? null : hk.parentElement;
        if (!(hk instanceof HTMLElement)) return;
        const ck = (0, ZQ.l)(mk.layer);
        this.memory.enter(ck), this.memory.remember(ck, hk, mk.root, (() => Gk))
      }
      notePageEnteredByCursor(kk) {
        return this.memory.enter(kk)
      }
      recallStop(kk, mk) {
        return this.findRemembered(kk, mk)
      }
      focusWhenFound(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: kk,
          untilMs: performance.now() + mk,
          holdWhile: Gk
        }
      }
      getEnabledCandidates(kk) {
        return (0, sk.c)(kk).filter((kk => !(0, sk.t)(kk)))
      }
      onFrame(kk) {
        var mk;
        const Gk = (0, ZQ.d)();
        if (!Gk) return;
        const Qk = null !== (mk = this.findOpenDropdown(Gk)) && void 0 !== mk ? mk : Gk,
          hk = performance.now(),
          ck = (0, ZQ.l)(Qk.layer);
        if (ck !== this.layerKey || Qk.root !== this.layerRoot) {
          const mk = this.focused;
          if (null !== this.layerKey && Qk.root === this.layerRoot && mk && (0, sk.s)(mk, Qk.root)) this.continueLayer(ck, mk), this.wasActive || this.resume(Qk.root, hk);
          else {
            const mk = !this.wasActive && !kk.wokeDevice,
              xk = "death" === this.layerKind || mk,
              Hk = this.enterLayer(Qk, ck);
            "popup" !== Qk.layer.kind || Qk !== Gk || Hk ? "menu" === Qk.layer.kind && xk && "inGame" === Jk.b.get("gameState") && !(0, JG.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = hk + TQ.c) : (this.pressGuardExtends = mk, this.pressGuardUntilMs = hk + (mk ? TQ.c : xk ? 500 : 250))
          }
        } else this.wasActive || this.resume(Qk.root, hk);
        if (this.layerKind = Qk.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), kk.wokeDevice && this.focusPointedStop(Qk.root), this.validateFocus(Qk, hk), hk < this.pressGuardUntilMs && this.pressGuardExtends && (kk.wasPressed((0, Zk.h)("menuConfirm")) || kk.wasPressed((0, Zk.h)("menuBack"))) && (this.pressGuardUntilMs = hk + TQ.c), hk >= this.pressGuardUntilMs && this.handleButtons(kk, Qk)) return;
        const xk = "hybrid" === pQ();
        if (xk && (kk => {
            const mk = jQ();
            return mk !== lQ && (lQ = mk, gQ.lock()), gQ.update(kk, (0, Mk.i)().moveDeadzone)
          })(kk.leftStick)) return Hk = this.getHandoff(), UQ = MQ(Hk), eQ = jQ(), void jk.d.handOffHeldInput();
        var Hk;
        this.handleDirections(kk, Qk, hk, !xk), this.handleScroll(kk, Qk)
      }
      findOpenDropdown(kk) {
        const mk = kk.root.querySelector(BQ);
        if (!mk || !(0, sk.o)(mk)) return null;
        let Gk = this.dropdownLayers.get(mk);
        return Gk || (this.dropdownLayerCounter++, Gk = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: kk.layer.kind,
          getRoot: () => mk,
          close: () => {
            (0, Vk.k)(mk)
          },
          memoryKey: null
        }, this.dropdownLayers.set(mk, Gk)), {
          layer: Gk,
          root: mk,
          order: kk.order
        }
      }
      focusPointedStop(kk) {
        const mk = (0, nk.c)(),
          Gk = mk ? document.elementFromPoint(mk.x, mk.y) : null;
        if (!Gk || !kk.contains(Gk)) return;
        const Qk = FQ(Gk, kk, this.getEnabledCandidates(kk));
        Qk && this.setFocus(Qk, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(kk, mk) {
        const Gk = this.beginLayer(kk, mk),
          Qk = CQ();
        return Qk && fQ(Qk, kk.root) ? (this.takeOver(kk.root, Qk, this.enteredLayerAtMs), Gk) : (this.restoreLayerFocus(kk.root, Gk), Gk)
      }
      beginLayer(kk, mk) {
        return this.layerKey = mk, this.layerRoot = kk.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(mk)
      }
      restoreLayerFocus(kk, mk) {
        const Gk = mk && this.layerKey ? this.findRemembered(kk, this.layerKey) : null;
        this.restoredFromMemory = null !== Gk, this.setFocus(null !== Gk && void 0 !== Gk ? Gk : this.pickInitial(kk, {
          waitForContent: !0
        }))
      }
      continueLayer(kk, mk) {
        this.layerKey = kk;
        const Gk = this.memory.enter(kk);
        this.restoreOnFocusLoss = Gk, this.movedInLayer && !Gk && this.rememberFocus(mk)
      }
      resume(kk, mk) {
        var Gk;
        const Qk = CQ();
        Qk && fQ(Qk, kk) ? this.takeOver(kk, Qk, mk) : null !== (Gk = this.focused) && void 0 !== Gk && Gk.isConnected && AQ(null, this.focused, (0, Vk.y)(this.focused))
      }
      pickPreferred(kk) {
        var mk;
        return null !== (mk = this.layerKey ? this.findRemembered(kk, this.layerKey) : null) && void 0 !== mk ? mk : this.pickInitial(kk, {
          waitForContent: !0
        })
      }
      findRemembered(kk, mk) {
        return this.memory.has(mk) ? this.memory.recall(mk, this.getEnabledCandidates(kk)) : null
      }
      getHandoff() {
        var kk, mk, Gk;
        const Qk = null !== (kk = this.focused) && void 0 !== kk && kk.isConnected ? this.focused : null,
          hk = null !== (mk = this.layerRoot) && void 0 !== mk && mk.isConnected ? this.layerRoot : null;
        return {
          point: Qk ? (0, Vk.y)(Qk) : null !== (Gk = this.lastFocusedCentre) && void 0 !== Gk ? Gk : this.getLayerStartPoint(hk),
          element: Qk,
          direction: null
        }
      }
      getLayerStartPoint(kk) {
        if (!kk) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const mk = this.pickInitial(kk, {
          includeDisabled: !0
        });
        return (0, Vk.y)(null !== mk && void 0 !== mk ? mk : kk)
      }
      takeOver(kk, mk, Gk) {
        const {
          element: Qk,
          direction: hk,
          point: ck
        } = mk, xk = Qk instanceof HTMLElement && (0, sk.s)(Qk, kk) ? Qk : null;
        if (!hk) {
          const mk = this.focused;
          return xk ? this.setFocus(xk, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(kk, ck), void(this.focused && this.focused === mk && this.focused.isConnected && AQ(null, this.focused, (0, Vk.y)(this.focused)))
        }
        if (this.dpadRepeats.get(hk).update(!0, Gk), xk) return this.setFocus(xk, {
          scroll: !1,
          byUser: !0
        }), void this.move(kk, hk, Gk, !0);
        const Hk = this.getEnabledCandidates(kk),
          Jk = Hk.map(yQ),
          dk = iG(new DOMRect(ck.x, ck.y, 0, 0), Jk, hk),
          Zk = dk >= 0 ? dk : uG(ck, Jk);
        this.setFocus(Zk >= 0 ? Hk[Zk] : this.pickInitial(kk), {
          byUser: !0
        })
      }
      focusNearest(kk, mk) {
        const Gk = this.getEnabledCandidates(kk),
          Qk = uG(mk, Gk.map(yQ));
        this.setFocus(Qk >= 0 ? Gk[Qk] : this.pickInitial(kk), {
          byUser: !0
        })
      }
      pickDefault(kk) {
        let {
          includeDisabled: mk = !1,
          exclude: Gk = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qk = [...kk.querySelectorAll(tQ)].filter((Qk => (null === Gk || void 0 === Gk || !Gk.has(Qk)) && (mk ? (0, sk.x)(Qk, kk) : (0, sk.s)(Qk, kk)))),
          hk = wQ(Qk.map(DQ));
        return hk >= 0 ? Qk[hk] : null
      }
      pickNewAreaStart(kk, mk) {
        const Gk = [...kk.querySelectorAll(VQ)].filter(sk.o);
        for (const Qk of [...(0, sk.g)(kk), ...Gk]) {
          if (mk.has(Qk)) continue;
          const kk = this.getEnabledCandidates(Qk),
            Gk = wQ(kk.map(DQ));
          if (Gk >= 0) return kk[Gk]
        }
        return null
      }
      pickInitial(kk) {
        let {
          includeDisabled: mk = !1,
          waitForContent: Gk = !1,
          enteredAtMs: Qk = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const hk = this.pickDefault(kk, {
          includeDisabled: mk
        });
        if (hk) return hk;
        const ck = kk => mk ? (0, sk.c)(kk) : this.getEnabledCandidates(kk);
        let xk = [];
        for (const Mk of (0, sk.g)(kk))
          if (xk = ck(Mk), xk.length > 0) break;
        if (0 === xk.length) {
          if (Gk && performance.now() - Qk < 1e4 && (0, sk.l)(kk)) return null;
          xk = ck(kk)
        }
        const Hk = xk.map(yQ),
          Jk = wk(null),
          dk = xk.filter(((kk, mk) => Ek(Hk[mk], Jk))),
          Zk = dk.length > 0 ? dk : xk,
          jk = wQ(Zk.map(DQ));
        return jk >= 0 ? Zk[jk] : null
      }
      validateFocus(kk, mk) {
        if (this.pendingFocus) {
          var Gk, Qk;
          const hk = this.pendingFocus.find();
          if (hk && (0, sk.s)(hk, kk.root)) return this.pendingFocus = null, void this.setFocus(hk, {
            byUser: !0
          });
          mk > this.pendingFocus.untilMs && (null === (Gk = (Qk = this.pendingFocus).holdWhile) || void 0 === Gk || !Gk.call(Qk)) && (this.pendingFocus = null)
        }
        const hk = this.focused,
          ck = !!hk && (0, sk.s)(hk, kk.root);
        if (!(!ck && hk && hk === this.lastActivated && mk - this.lastActivatedAtMs < 5e3 && kk.root.contains(hk) && (0, sk.o)(hk) && (0, sk.t)(hk))) {
          if (!ck && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = mk, void this.restoreLayerFocus(kk.root, !0);
          if ((!ck || !this.movedInLayer && !this.scrolledInLayer) && !(mk - this.lastRefocusCheckMs < (ck ? 200 : 50)))
            if (this.lastRefocusCheckMs = mk, ck) {
              const Gk = mk - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(kk.root) : null,
                Qk = null !== Gk && void 0 !== Gk ? Gk : this.restoredFromMemory ? null : this.pickDefault(kk.root);
              Qk && Qk !== hk && this.setFocus(Qk)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const mk = this.pendingFocus;
                return this.focusNearest(kk.root, this.lastFocusedCentre), void(this.pendingFocus = mk)
              }
              this.setFocus(this.pickPreferred(kk.root))
            }
        }
      }
      handleButtons(kk, mk) {
        if (kk.wasPressed((0, Zk.h)("menuToggleCursor"))) return qQ(this.getHandoff()), !0;
        if (kk.wasPressed((0, Zk.h)("menuBack"))) {
          const kk = (0, Vk.k)(mk.root);
          return kk ? this.setFocus(kk, {
            byUser: !0
          }) : fG(this, mk.root) || ((0, Vk.f)(mk.root) ? this.returnToOpener(mk.root) : this.backToStrip(mk.root) || (0, ZQ.c)()), !0
        }
        const Gk = (0, Zk.h)("menuConfirm");
        var Qk, hk, ck;
        kk.wasPressed(Gk) && (this.confirmPressedOn = null !== (Qk = this.focused) && void 0 !== Qk && Qk.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (hk = null === (ck = this.focused) || void 0 === ck ? void 0 : ck.getAttribute("data-pad-repeat")) && void 0 !== hk ? hk : null, this.confirmRepeated = kk.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (kk.wasReleased(Gk)) {
          const kk = this.confirmPressedOn;
          if (this.confirmPressedOn = null, kk && !this.confirmRepeated && kk === this.focused && kk.isConnected && !(0, sk.t)(kk)) {
            const Gk = kk.matches("[data-pad-tab]") ? kk.closest(WQ) : null;
            Gk ? this.enterTab(kk, Gk, mk.root, performance.now()) : this.activate(kk)
          }
          return !0
        }
        return this.repeatConfirm(kk, Gk), HQ(this, kk, mk)
      }
      repeatConfirm(kk, mk) {
        const Gk = this.confirmPressedOn;
        Gk && null !== this.confirmRepeatKey && kk.isHeld(mk) && (Gk === this.focused && Gk.isConnected && !(0, sk.t)(Gk) && Gk.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Gk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Gk)) : this.confirmRepeatKey = null)
      }
      backToStrip(kk) {
        const mk = this.focused;
        if (!(0, Mk.i)().menuBackToCategories) return !1;
        const Gk = null !== mk && void 0 !== mk && mk.isConnected ? this.tabStripNav.backToStrip(mk, this.getEnabledCandidates(kk), kk) : null;
        return Gk && this.setFocus(Gk, {
          byUser: !0
        }), null !== Gk
      }
      returnToOpener(kk) {
        const mk = this.lastActivatedKey;
        mk && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Gk;
          return null !== (Gk = this.getEnabledCandidates(kk).find((kk => (0, Vk.z)(kk) === mk))) && void 0 !== Gk ? Gk : null
        })))
      }
      activate(kk) {
        var mk;
        if ((0, vQ.b)(kk) || (0, Vk.C)(kk)) return;
        this.lastActivatedKey = null !== (mk = (0, Vk.z)(kk)) && void 0 !== mk ? mk : this.lastActivatedKey, this.lastActivated = kk, this.lastActivatedAtMs = performance.now(), this.rememberFocus(kk);
        const Gk = this.layerRoot;
        if (Gk) {
          const mk = new Set(Gk.querySelectorAll(tQ)),
            Qk = new Set(Gk.querySelectorAll(`[data-pad-initial-area], ${VQ}`)),
            hk = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var hk;
            return (0, sk.s)(kk, Gk) ? null : null !== (hk = this.pickDefault(Gk, {
              exclude: mk
            })) && void 0 !== hk ? hk : this.pickNewAreaStart(Gk, Qk)
          }), 5e3, (() => kk.isConnected && (0, sk.t)(kk) && performance.now() - hk < 6e4))
        }(0, Vk.e)(kk), (0, Vk.i)(kk)
      }
      handleDirections(kk, mk, Gk, Qk) {
        const hk = OG(mk.layer.kind) ? (0, Zk.h)("chat") : null;
        for (const Hk of ek.z) {
          this.dpadRepeats.get(Hk).update(kk.isHeld(Hk), Gk) && (Hk !== hk || kk.wasPressed(Hk)) && this.move(mk.root, Hk, Gk, !0)
        }
        const ck = Qk ? (0, ek.m)(kk.leftStick, (0, Mk.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          xk = this.stickRepeat.update((0, ek.fb)(ck), Gk);
        if (xk && this.move(mk.root, xk, Gk, !0), this.retryMove && Gk >= this.retryMove.atMs) {
          const {
            direction: kk
          } = this.retryMove;
          this.retryMove = null, this.move(mk.root, kk, Gk, !1)
        }
      }
      move(kk, mk, Gk, Qk) {
        var hk;
        let ck = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (hk = this.tabOpenWait) || void 0 === hk ? void 0 : hk.wait) && mk === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const xk = this.focused;
        if (!xk || !xk.isConnected) {
          const mk = this.pickInitial(kk);
          return void(mk && this.setFocus(mk, {
            byUser: !0
          }))
        }
        const Hk = "Left" === mk || "Right" === mk,
          Jk = Hk ? (0, vQ.b)(xk) : null;
        if (Jk) return void Jk.adjust("Left" === mk ? -1 : 1);
        const dk = kk => null !== kk.closest("[data-pad-friends-column]"),
          Zk = dk(xk),
          jk = yQ(xk),
          Mk = Hk || xk.closest(WQ) ? null : (kk => {
            const mk = new Map;
            return Gk => {
              const Qk = Gk.closest(WQ);
              if (!Qk) return !1;
              let hk = mk.get(Qk);
              if (void 0 === hk) {
                const Gk = yQ(Qk);
                hk = LG(kk, Gk) && (Gk.right <= kk.left || Gk.left >= kk.right), mk.set(Qk, hk)
              }
              return hk
            }
          })(jk),
          nk = null !== xk.closest(NQ),
          ek = this.getEnabledCandidates(kk).filter((kk => kk !== xk && (Hk || dk(kk) === Zk) && !(null !== Mk && void 0 !== Mk && Mk(kk)) && (nk || !kk.closest(NQ)))),
          Xk = ek.map(yQ),
          Uk = Tk(xk, "y", kk),
          gk = wk(Uk);
        if (!ck && !Ek(jk, gk)) {
          const kk = ek.filter(((kk, mk) => Ek(Xk[mk], gk)));
          if (kk.length > 0) {
            const mk = {
              x: gk.left + gk.width / 2,
              y: gk.top + gk.height / 2
            };
            return void this.setFocus(kk[uG(mk, kk.map(yQ))], {
              byUser: !0
            })
          }
        }
        const lk = Hk ? ((kk, mk, Gk) => {
            const Qk = yQ(kk),
              hk = kk.closest(WQ),
              ck = hk ? yQ(hk) : null;
            return mk.map(((mk, xk) => {
              const Hk = Gk[xk];
              if (Hk.bottom > Qk.top && Hk.top < Qk.bottom) return !0;
              const Jk = mk.closest(WQ);
              if (hk && ck) return Jk !== hk && (null !== Jk || Hk.bottom <= ck.top || Hk.top >= ck.bottom);
              if (Jk) return !LG(Qk, yQ(Jk));
              let dk = kk;
              for (let Gk = kk.parentElement; Gk && !Gk.contains(mk); Gk = Gk.parentElement) dk = Gk;
              const Zk = yQ(dk);
              return Hk.right > Zk.left && Hk.left < Zk.right
            }))
          })(xk, ek, Xk) : void 0,
          pk = Hk && !xk.closest(WQ) ? (kk => kk.map((kk => !kk.closest(uQ))))(ek) : void 0,
          qk = ((kk, mk) => {
            const Gk = [];
            for (let hk = kk; hk; hk = hk.parentElement) Gk.push(hk);
            const Qk = new Map;
            return Gk.forEach(((kk, mk) => {
              Qk.set(kk, Gk.length - 1 - mk)
            })), mk.map((kk => {
              for (let mk = kk; mk; mk = mk.parentElement) {
                const kk = Qk.get(mk);
                if (void 0 !== kk) return kk
              }
              return -1
            }))
          })(xk, ek),
          Ck = Hk ? "x" : "y",
          Rk = Tk(xk, Ck, kk);
        let Pk = iG(jk, Xk, mk, qk, lk, pk);
        if (Pk >= 0 && Rk && !Rk.contains(ek[Pk])) {
          const kk = ek.flatMap(((kk, mk) => Rk.contains(kk) ? [mk] : [])),
            Gk = mk => mk && kk.map((kk => mk[kk])),
            Qk = iG(jk, kk.map((kk => Xk[kk])), mk, kk.map((kk => qk[kk])), Gk(lk), Gk(pk));
          Pk = Qk >= 0 ? kk[Qk] : Pk
        }
        if (Pk >= 0) return void this.moveTo(xk, ek[Pk], ek, kk, mk, ck);
        if (!Qk) return;
        const Lk = "Right" === mk || "Down" === mk ? 1 : -1;
        if (Rk && Dk(Rk, Ck, Lk)) {
          const kk = "y" === Ck ? Rk.clientHeight : Rk.clientWidth;
          ak(Rk, Ck, Lk * kk * .5), this.retryMove = {
            direction: mk,
            atMs: Gk + 80
          }
        }
      }
      moveTo(kk, mk, Gk, Qk, hk, ck) {
        const xk = this.tabStripNav.findTabContent(kk, mk, Qk);
        xk && "true" !== kk.dataset.padSelected ? this.openTab(kk, xk, Qk, hk) : ck && !xk || this.setFocus(this.tabStripNav.redirect(kk, mk, Gk, Qk), {
          byUser: !0
        })
      }
      openTab(kk, mk, Gk, Qk) {
        (0, Vk.e)(kk), this.focusWhenFound((() => "true" !== kk.dataset.padSelected ? null : this.tabStripNav.pickContentStart(mk, this.getEnabledCandidates(Gk), Gk)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: Qk
        }
      }
      enterTab(kk, mk, Gk, Qk) {
        this.move(Gk, (kk => {
          const mk = [...kk.querySelectorAll(YQ)].filter((mk => mk.closest(EQ) === kk));
          if (mk.length >= 2) {
            const kk = mk[0].getBoundingClientRect(),
              Gk = mk[1].getBoundingClientRect();
            return Math.abs(Gk.top - kk.top) > Math.abs(Gk.left - kk.left) ? "Right" : "Down"
          }
          const Gk = kk.getBoundingClientRect();
          return Gk.height > Gk.width ? "Right" : "Down"
        })(mk), Qk, !1, !0), this.focused !== kk || this.pendingFocus || this.activate(kk)
      }
      handleScroll(kk, mk) {
        const Gk = (0, ek.m)(kk.rightStick, .2);
        if (0 === Gk.x && 0 === Gk.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const Qk = kk.dtMs / 1e3;
        for (const ck of ["x", "y"]) {
          var hk;
          const kk = Gk[ck];
          if (0 === kk) continue;
          const xk = null !== (hk = Tk(this.focused, ck, mk.root)) && void 0 !== hk ? hk : Sk(mk.root, ck);
          if (!xk) continue;
          const Hk = Math.sign(kk) * kk * kk * 1500 * Qk + this.scrollRemainder[ck],
            Jk = Math.trunc(Hk);
          this.scrollRemainder[ck] = Hk - Jk, 0 !== Jk && (ak(xk, ck, Jk), this.scrolledInLayer = !0)
        }
      }
    };
    var sQ = Gk(12256);
    var kh = Gk(12781),
      mh = Gk(12790);
    const Gh = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Qh = {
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
          ...Gh,
          minIntervalMs: 1e3
        },
        preview: {
          ...Gh,
          minIntervalMs: 0
        }
      };
    const hh = new class {
        constructor(kk) {
          this.deps = kk, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = kk => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", kk))
          }
        }
        play(kk, mk) {
          const Gk = Qh[kk];
          if (!this.deps.isVibrationOn() || Gk.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const Qk = this.lastPlayedMs[kk];
          if (void 0 !== Qk && mk - Qk < Gk.minIntervalMs) return !1;
          const hk = this.deps.getActuator();
          if (!hk) return !1;
          this.lastPlayedMs[kk] = mk;
          const {
            duration: ck,
            strongMagnitude: xk,
            weakMagnitude: Hk
          } = Gk;
          try {
            hk.playEffect("dual-rumble", {
              duration: ck,
              strongMagnitude: xk,
              weakMagnitude: Hk
            }).catch(this.logFailure)
          } catch (Jk) {
            this.logFailure(Jk)
          }
          return !0
        }
      }({
        getActuator: () => (kk => {
          const mk = null === kk || void 0 === kk ? void 0 : kk.vibrationActuator;
          return "function" === typeof(null === mk || void 0 === mk ? void 0 : mk.playEffect) ? mk : null
        })(xk.e.getActiveGamepad()),
        isVibrationOn: () => (0, Mk.i)().vibration,
        isPadInUse: nk.l
      }),
      ch = kk => {
        hh.play(kk, performance.now())
      };
    var xh = Gk(12258),
      Hh = Gk(5800),
      Jh = Gk(780),
      dh = Gk(39),
      Zh = Gk(1164);
    class jh {
      constructor(kk) {
        this.deps = kk
      }
      check() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const mk = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!mk) return "skipped";
        const Gk = kk ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Gk || this.deps.readReportedVisitId() === Gk ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Gk), this.deps.Ej(mk, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Mh = "controllerUsageReportedVisit";
    var nh = Gk(1757),
      eh = Gk(2300),
      Xh = Gk(1905),
      Uh = Gk(1480);
    const gh = kk => ({
        translationKey: `controller:${kk}`
      }),
      lh = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: gh("padButtonView"),
        Menu: gh("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: gh("padButtonDpadUp"),
        Down: gh("padButtonDpadDown"),
        Left: gh("padButtonDpadLeft"),
        Right: gh("padButtonDpadRight"),
        Home: gh("padButtonHome"),
        LeftStick: gh("padButtonLeftStick"),
        RightStick: gh("padButtonRightStick")
      },
      ph = {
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
          View: gh("padButtonCreate"),
          Menu: gh("padButtonOptions")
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
      qh = (kk, mk) => {
        var Gk;
        const Qk = null !== (Gk = ph[kk][mk]) && void 0 !== Gk ? Gk : lh[mk];
        return "string" === typeof Qk ? Qk : (0, hk.y)(Uh.e.get().getCurrentLanguageCode(), Qk.translationKey)
      },
      Ch = kk => {
        let {
          glyph: mk,
          family: Gk,
          className: Qk
        } = kk;
        const hk = (0, nk.C)(),
          ck = null !== Gk && void 0 !== Gk ? Gk : hk,
          xk = (0, xh.f)(ck, mk);
        return (0, bk.jsx)("span", {
          className: Kk()("ControllerGlyph", Qk),
          role: "img",
          "aria-label": qh(ck, mk),
          style: {
            "--pad-glyph-mask": `url(${xk})`,
            "--pad-glyph-aspect": (0, xh.b)(ck, mk)
          }
        })
      };
    var oh = Gk(2548);
    const Rh = kk => {
      let {
        action: mk
      } = kk;
      const {
        t: Gk
      } = (0, hk.F)();
      switch (mk.kind) {
        case "reload":
          return (0, bk.jsx)("span", {
            children: Gk("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, bk.jsx)(oh.d, {
            text: mk.description ? [{
              icon: mk.icon
            }, ` ${mk.description}`] : [{
              icon: mk.icon
            }]
          });
        case "touchButton":
          return (0, bk.jsx)(oh.d, {
            text: mk.label
          })
      }
    };
    var Ph = Gk(12798);
    const Lh = kk => {
      let {
        hold: mk
      } = kk;
      return (0, bk.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${mk.holdMs}ms`
        },
        children: (0, bk.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, mk.id)
    };
    var ih = Gk(12816),
      Ih = Gk(12822),
      Th = Gk(12831),
      vh = Gk(12812);
    const Sh = () => {
        const {
          gameState: kk
        } = (0, Jk.o)(["gameState"]), mk = (0, nk.z)(), [Qk, hk] = (0, Yk.useState)(!1), [ck, xk] = (0, Yk.useState)(!1);
        return (0, Yk.useEffect)((() => {
          "inGame" === kk && hk(!0)
        }), [kk]), (0, Yk.useEffect)((() => {
          if (!Qk) return;
          let kk = null,
            mk = !1;
          return Promise.all([Gk.e(100), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(311), Gk.e(327)]).then((() => Gk(43965))).then((kk => kk.startWasmPadGameplay)).then((Gk => {
            mk || (kk = Gk())
          })).catch((kk => {
            console.error("Pad gameplay failed to load", kk), mk || xk(!0)
          })), () => {
            var Gk;
            mk = !0, null === (Gk = kk) || void 0 === Gk || Gk()
          }
        }), [Qk]), (0, Yk.useEffect)((() => {
          ck && mk && (xk(!1), nh.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((kk => {
            !0 === kk && (0, eh.reloadBloxd)()
          })))
        }), [ck, mk]), (0, bk.jsxs)(bk.Fragment, {
          children: [(0, bk.jsx)(uh, {}), (0, bk.jsx)(Dh, {}), (0, bk.jsx)(ah, {})]
        })
      },
      uh = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, nk.z)(), {
          gameState: Gk,
          isUiHidden: Qk
        } = (0, Jk.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: ck
        } = (0, Mk.r)(), xk = (0, Ph.g)(), Hk = (0, Ph.i)(), [dk, jk] = (0, Yk.useState)(Th.e);
        return (0, Xh.h)(vh.n, jk), !mk || ck || Qk || "inGame" !== Gk || !xk && !dk ? null : (0, bk.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [xk && (0, bk.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, bk.jsx)(Ch, {
              glyph: (0, Zk.h)("actionButton")
            }), (0, bk.jsx)(Rh, {
              action: xk
            }), Hk && (0, bk.jsx)("span", {
              className: "PadActionHintMore",
              children: kk("controller:gameplayActionWheelHint")
            })]
          }), dk && (0, bk.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, bk.jsx)(Ch, {
              glyph: (0, Zk.h)("pickBlock")
            }), (0, bk.jsx)("span", {
              children: kk("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Dh = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, nk.z)(), {
          gameState: Gk,
          isUiHidden: Qk
        } = (0, Jk.o)(["gameState", "isUiHidden"]), [ck, xk] = (0, Yk.useState)(ih.c);
        return (0, Xh.h)(vh.k, xk), mk && !Qk && "inGame" === Gk && ck ? (0, bk.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, bk.jsx)("span", {
            children: kk("controller:gameplayDropStack")
          }), (0, bk.jsx)(Lh, {
            hold: ck
          })]
        }) : null
      },
      ah = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, nk.z)(), {
          gameState: Gk,
          isUiHidden: Qk
        } = (0, Jk.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: ck
        } = (0, Mk.r)(), [xk, Hk] = (0, Yk.useState)(Ih.c);
        return (0, Xh.h)(vh.j, Hk), mk && !Qk && "inGame" === Gk && xk ? (0, bk.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!ck && (0, bk.jsx)(Ch, {
            glyph: (0, Zk.h)("attack")
          }), (0, bk.jsx)("span", {
            children: kk("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var wh = Gk(12837),
      Eh = Gk(4249),
      Yh = Gk(12240);
    const Oh = kk => kk && !(0, wh.b)(nG.c.get("shopInfo")),
      Kh = () => {
        const kk = "inGame" === (0, Jk.o)(["gameState"]).gameState;
        return (0, Eh.k)("shopInfo", (() => {
          (0, Yh.h)(Oh(kk))
        })), (0, Yk.useEffect)((() => {
          (0, Yh.h)(Oh(kk))
        }), [kk]), null
      },
      bh = () => {
        const {
          t: kk
        } = (0, hk.F)(), {
          hideButtonHints: mk
        } = (0, Mk.r)();
        (0, nk.C)();
        const Gk = (0, bm.n)();
        return (0, Yk.useEffect)((() => (() => {
          const kk = jk.d.register({
              name: "inventory",
              isActive: xG.isActive,
              onFrame: xG.onFrame,
              onDeactivate: xG.onDeactivate,
              wakePressActs: xG.wakePressActs
            }),
            mk = kk => {
              xG.noteRealPointer(kk), xG.shouldBlockRealPointer(kk) && kk.stopPropagation()
            };
          for (const xk of HG) window.addEventListener(xk, mk, !0);
          const Gk = (0, rk.m)((() => {
              "inventory" !== jk.d.getActiveConsumerName() && xG.forgetSurface()
            })),
            Qk = kk => {
              const mk = kk.target;
              (0, nk.l)() && (0, yk.k)(mk) && mk.closest(om) && (0, rk.k)() && (0, rk.r)(mk)
            };
          document.addEventListener("focusout", Qk, !0);
          const {
            invalidate: hk,
            onScroll: ck
          } = xG.targets;
          return document.addEventListener("scroll", ck, !0), window.addEventListener("resize", hk), () => {
            kk(), Gk();
            for (const kk of HG) window.removeEventListener(kk, mk, !0);
            document.removeEventListener("scroll", ck, !0), document.removeEventListener("focusout", Qk, !0), window.removeEventListener("resize", hk), xG.targets.disconnect()
          }
        })()), []), (0, bk.jsxs)(bk.Fragment, {
          children: [(0, bk.jsx)(Wk, {
            placer: xG.ring,
            className: "InventorySlotCursorRing"
          }), Gk.showing && !mk && (0, bk.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: fk(Gk).map((mk => {
              let {
                actions: Qk,
                labelKey: hk
              } = mk;
              return (0, bk.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [Qk.map((kk => (0, bk.jsx)(Ch, {
                  glyph: (0, Zk.h)(kk)
                }, kk))), (0, bk.jsx)("span", {
                  children: kk(`controller:${hk}`)
                }), "inventoryDrop" === hk && Gk.dropStackHold && (0, bk.jsx)(Lh, {
                  hold: Gk.dropStackHold
                })]
              }, hk)
            }))
          })]
        })
      },
      th = [{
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
      Bh = kk => Array.from(kk).map((kk => ({
        type: "char",
        char: kk,
        width: 1
      }))),
      Nh = function(kk) {
        return {
          type: "command",
          command: kk,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Wh = [Nh("page", 2), Nh("otherPage"), Nh("caretLeft"), Nh("space", 3), Nh("caretRight"), Nh("close", 1.5), Nh("submit", 1.5)],
      Vh = [Nh("page", 2), Nh("otherPage"), Nh("caretLeft"), Nh("space", 2), Nh("caretRight"), Nh("newline"), Nh("close", 1.5), Nh("submit", 1.5)],
      zh = [
        [...Bh("1234567890"), Nh("backspace")], Bh("qwertyuiop/"), Bh("asdfghjkl'?"), [Nh("shift", 2), ...Bh("zxcvbnm,.")]
      ],
      Ah = [
        [...Bh("1234567890"), Nh("backspace")], Bh("!@#$%^&*()/"), Bh('-_=+[]{};:"'), Bh("~`|\\<>'\u20ac\xa3,.")
      ],
      yh = {
        letters: zh,
        accents: [
          [...Bh("1234567890"), Nh("backspace")], Bh("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), Bh("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Nh("shift", 2), ...Bh("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Ah
      },
      Fh = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      fh = (kk, mk) => "letters" === kk ? mk ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === kk ? "symbols" : "accents"
      },
      rh = function(kk, mk) {
        const Gk = ((kk, mk) => [...yh[kk], mk ? Vh : Wh])(kk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === mk) return Gk;
        const Qk = Math.min(2, sh(Gk[0]) / mk);
        return [Array.from({
          length: mk
        }, ((kk, mk) => ({
          type: "phrase",
          phraseIndex: mk,
          width: Qk
        }))), ...Gk]
      },
      sh = kk => kk.reduce(((kk, mk) => kk + mk.width), 0),
      kc = kk => Math.max(...kk.map(sh)),
      mc = (kk, mk) => {
        const Gk = kk[mk.row];
        let Qk = (kc(kk) - sh(Gk)) / 2;
        for (let hk = 0; hk < mk.col; hk++) Qk += Gk[hk].width;
        return Qk + Gk[mk.col].width / 2
      },
      Gc = (kk, mk, Gk) => {
        let Qk = 0,
          hk = 1 / 0;
        for (let ck = 0; ck < kk[mk].length; ck++) {
          const xk = Math.abs(mc(kk, {
            row: mk,
            col: ck
          }) - Gk);
          xk < hk - 1e-9 && (Qk = ck, hk = xk)
        }
        return Qk
      },
      Qc = (kk, mk) => {
        const Gk = Math.max(0, Math.min(kk.length - 1, mk.row));
        return {
          row: Gk,
          col: Math.max(0, Math.min(kk[Gk].length - 1, mk.col))
        }
      },
      hc = (kk, mk, Gk) => "once" === kk && mk - Gk <= 400 ? "caps" : "off" === kk ? "once" : "off",
      cc = (kk, mk) => "once" === kk && (kk => kk.toLowerCase() !== kk.toUpperCase())(mk) ? "off" : kk,
      xc = (kk, mk, Gk) => {
        if ("symbols" === mk || "off" === Gk) return kk;
        const Qk = kk.toUpperCase();
        return 1 === Qk.length ? Qk : kk
      };
    var Hc = Gk(12696),
      Jc = Gk(12844);
    const dc = {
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
      Zc = ["jj", "nameTag"],
      jc = kk => {
        const mk = kk.target instanceof HTMLTextAreaElement && !Zc.includes(kk.kind);
        return rh(kk.page, "chat" === kk.kind ? Jc.f.length : 0, mk)
      },
      Mc = kk => {
        const mk = kk.getBoundingClientRect(),
          Gk = window.innerHeight,
          Qk = mk.top + mk.height / 2 < Gk / 2 ? "bottom" : "top",
          hk = "bottom" === Qk ? Gk - mk.bottom - 6 : mk.top - 6;
        return {
          placement: Qk,
          maxHeightPx: Math.min(.46 * Gk, Math.max(.3 * Gk, hk))
        }
      },
      nc = kk => {
        (0, wG.j)(kk) ? (0, wG.c)().close(): (rQ.noteChosenStop(kk), kk.blur())
      };
    class ec {
      constructor(kk) {
        this.host = kk, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(kk, mk) {
        this.phraseTexts = kk, this.phrasesFill = mk
      }
      pressKey(kk) {
        const mk = this.host.getState(),
          Gk = jc(mk),
          Qk = Gk[kk.row][kk.col];
        this.host.setState({
          ...mk,
          focus: kk,
          preferredX: mc(Gk, kk)
        }), "char" === Qk.type ? this.typeChar(Qk.char) : "command" === Qk.type ? this.runCommand(Qk.command) : this.sendPhrase(Qk.phraseIndex)
      }
      runCommand(kk) {
        const mk = this.host.getState();
        switch (kk) {
          case "backspace":
            (0, yk.d)(mk.target);
            break;
          case "space":
            (0, yk.h)(mk.target, " ");
            break;
          case "newline":
            (0, yk.h)(mk.target, "\n");
            break;
          case "caretLeft":
            (0, yk.n)(mk.target, -1);
            break;
          case "caretRight":
            (0, yk.n)(mk.target, 1);
            break;
          case "shift": {
            const kk = performance.now();
            this.host.setState({
              ...mk,
              shift: hc(mk.shift, kk, this.lastShiftPressMs)
            }), this.lastShiftPressMs = kk;
            break
          }
          case "page":
          case "otherPage": {
            const Gk = fh(mk.page, mk.accentsFirst)[kk];
            this.host.setState({
              ...mk,
              page: Gk,
              focus: Qc(jc({
                ...mk,
                page: Gk
              }), mk.focus)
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
            (0, wG.j)(mk.target) && (0, wG.c)().selectNextChannel()
        }
      }
      submit() {
        var kk, mk;
        const {
          target: Gk
        } = this.host.getState();
        this.host.hide(), (0, wG.j)(Gk) ? (0, wG.c)().submit() : (rQ.noteChosenStop(Gk), null === (kk = (mk = (0, wG.g)(Gk)).submit) || void 0 === kk || kk.call(mk), document.activeElement === Gk && Gk.blur())
      }
      close() {
        const {
          target: kk
        } = this.host.getState();
        this.host.hide(), nc(kk)
      }
      typeChar(kk) {
        const {
          target: mk,
          page: Gk,
          shift: Qk
        } = this.host.getState();
        (0, yk.h)(mk, xc(kk, Gk, Qk)), this.host.setState({
          ...this.host.getState(),
          shift: cc(Qk, kk)
        })
      }
      sendPhrase(kk) {
        if (this.phrasesFill) {
          const {
            target: mk
          } = this.host.getState(), Gk = this.phraseTexts[kk];
          Gk && (mk.setSelectionRange(0, mk.value.length), (0, yk.h)(mk, Gk))
        } else Jc.i.claim(performance.now()) && (this.host.hide(), (0, wG.c)().sendLine(this.phraseTexts[kk]))
      }
    }
    var Xc = Gk(12724);
    const Uc = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      gc = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class lc {
      constructor(kk, mk) {
        this.host = kk, this.editor = mk, this.lastDirection = null, this.navRepeat = new ek.c((0, Xk.c)(Uc)), this.commandRepeats = new Map(th.filter((kk => {
          let {
            repeats: mk
          } = kk;
          return mk
        })).map((kk => {
          let {
            command: mk
          } = kk;
          return [mk, (0, Xk.c)(gc)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const kk of this.commandRepeats.values()) kk.reset()
      }
      onVisibleFrame(kk) {
        const mk = performance.now();
        for (const {
            command: hk,
            action: ck
          }
          of th) {
          const Gk = (0, Zk.h)(ck),
            Qk = this.commandRepeats.get(hk);
          if ((Qk ? Qk.update(kk.isHeld(Gk), mk) : kk.wasPressed(Gk)) && (this.editor.runCommand(hk), !this.host.getState().visible)) return
        }
        if (kk.wasPressed((0, Zk.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Gk = this.readNavDirection(kk);
        this.lastDirection = Gk;
        const Qk = this.navRepeat.update(Gk, mk);
        Qk && this.navigate(Qk)
      }
      onHiddenFrame(kk, mk) {
        var Gk;
        if (kk.wasPressed((0, Zk.h)("keyboardClose"))) return void nc(mk);
        const Qk = (0, Zk.h)("keyboardType");
        if (kk.wasPressed(Qk)) return jk.d.consumeButton(Qk), void this.host.open(mk);
        const hk = this.readNavDirection(kk),
          ck = null !== hk && hk !== this.lastDirection;
        if (this.lastDirection = hk, !ck || (0, wG.j)(mk)) return;
        const xk = (null === (Gk = (0, ZQ.d)()) || void 0 === Gk ? void 0 : Gk.root.contains(mk)) || null !== mk.closest(".EntireInventoryWrapper");
        nc(mk), xk && jk.d.handOffHeldInput()
      }
      navigate(kk) {
        const mk = this.host.getState();
        if ("Up" === kk && 0 === mk.focus.row && "chat" === mk.kind) return (0, wG.c)().stepHistory(), void this.host.setState({
          ...mk
        });
        const Gk = ((kk, mk, Gk, Qk) => {
          if ("Left" === Gk || "Right" === Gk) {
            const Qk = kk[mk.row].length,
              hk = (mk.col + ("Right" === Gk ? 1 : -1) + Qk) % Qk,
              ck = {
                row: mk.row,
                col: hk
              };
            return {
              pos: ck,
              preferredX: mc(kk, ck)
            }
          }
          const hk = (mk.row + ("Down" === Gk ? 1 : -1) + kk.length) % kk.length;
          return {
            pos: {
              row: hk,
              col: Gc(kk, hk, Qk)
            },
            preferredX: Qk
          }
        })(jc(mk), mk.focus, kk, mk.preferredX);
        this.host.setState({
          ...mk,
          focus: Gk.pos,
          preferredX: Gk.preferredX
        })
      }
      readNavDirection(kk) {
        for (const mk of ek.z)
          if (kk.isHeld(mk)) return mk;
        return (0, ek.fb)((0, ek.m)(kk.leftStick, (0, Mk.i)().moveDeadzone))
      }
    }
    const pc = ["Up", "Down", "Left", "Right"],
      qc = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Cc = new class {
      constructor() {
        this.state = dc, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new ec(this), this.padInput = new lc(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(kk) {
        const mk = kk.visible !== this.state.visible;
        this.state = kk;
        for (const Gk of this.listeners) Gk();
        mk && dk.l.Ij(Xc.d, kk.visible)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      install() {
        const kk = jk.d.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, yk.k)(document.activeElement),
            onFrame: kk => {
              this.onFrame(kk)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: kk => pc.includes(kk) || !this.state.visible && kk === (0, Zk.h)("keyboardType")
          }),
          mk = kk => {
            const mk = kk.target;
            (0, yk.k)(mk) && (mk === this.pendingChatInput || (0, nk.l)() ? this.open(mk) : this.state.visible && mk !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Gk = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          Qk = kk => {
            kk.isTrusted && this.state.visible && (kk => !kk.repeat && !qc.has(kk.key) && !(0, Hc.b)(kk.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(kk.key))(kk) && this.hide()
          },
          hk = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Mc(this.state.target)
            })
          };
        document.addEventListener("focusin", mk, !0), document.addEventListener("focusout", Gk, !0), window.addEventListener("keydown", Qk, !0), window.addEventListener("resize", hk);
        const ck = dk.l.subscribe(vh.c, (() => {
            this.openChat()
          })),
          xk = dk.l.subscribe(Xc.h, (kk => {
            this.openForField(kk)
          }));
        return () => {
          kk(), document.removeEventListener("focusin", mk, !0), document.removeEventListener("focusout", Gk, !0), window.removeEventListener("keydown", Qk, !0), window.removeEventListener("resize", hk), dk.l.unsubscribe(ck), dk.l.unsubscribe(xk), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const kk = (0, wG.c)();
        kk ? document.activeElement !== kk.input ? (this.clearPendingChat(), this.pendingChatInput = kk.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), kk.open()) : this.open(kk.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(kk) {
        (0, yk.k)(kk) ? (document.activeElement !== kk && kk.focus(), document.activeElement === kk && this.open(kk)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", kk)
      }
      open(kk) {
        var mk;
        if (this.clearPendingChat(), this.ownedField = kk, this.state.visible && this.state.target === kk) return;
        this.restoreInputMode(), (0, yk.r)(kk), this.savedInputMode = kk.getAttribute("inputmode"), kk.setAttribute("inputmode", "none");
        const Gk = {
          ...dc,
          visible: !0,
          target: kk,
          kind: (0, wG.j)(kk) ? "chat" : null !== (mk = (0, wG.g)(kk).kind) && void 0 !== mk ? mk : null,
          accentsFirst: (Qk = Uh.e.get().getCurrentLanguageCode(), Fh.has(Qk)),
          ...Mc(kk)
        };
        var Qk;
        const hk = jc(Gk),
          ck = ((kk, mk) => {
            for (let Gk = 0; Gk < kk.length; Gk++) {
              const Qk = kk[Gk].findIndex((kk => "char" === kk.type && kk.char === mk));
              if (-1 !== Qk) return {
                row: Gk,
                col: Qk
              }
            }
            return null
          })(hk, "q");
        this.padInput.reset(), this.setState({
          ...Gk,
          focus: ck,
          preferredX: mc(hk, ck)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(dc))
      }
      onFrame(kk) {
        if (this.releaseLostField()) return;
        const mk = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(kk) : (0, yk.k)(mk) && this.padInput.onHiddenFrame(kk, mk)
      }
      releaseLostField() {
        const kk = this.ownedField;
        return !(null === kk || kk.isConnected && document.activeElement === kk) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: kk
        } = this.state;
        kk && (null === this.savedInputMode ? kk.removeAttribute("inputmode") : kk.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var oc = Gk(12848),
      Rc = Gk(5647),
      Pc = Gk(1500);
    const Lc = new Map(th.map((kk => {
        let {
          command: mk,
          action: Gk
        } = kk;
        return [mk, Gk]
      }))),
      ic = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Ic = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        jj: "controller:keyboardTargetBookTitle"
      },
      Tc = kk => {
        const mk = (() => {
          const [, kk] = (0, Yk.useReducer)((kk => kk + 1), 0);
          return kk
        })();
        (0, Yk.useEffect)((() => {
          if (!kk) return;
          const Gk = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const hk of Gk) kk.addEventListener(hk, mk);
          document.addEventListener("selectionchange", mk);
          const Qk = new MutationObserver(mk);
          return Qk.observe(kk, {
            attributeFilter: ["placeholder"]
          }), () => {
            Qk.disconnect();
            for (const Qk of Gk) kk.removeEventListener(Qk, mk);
            document.removeEventListener("selectionchange", mk)
          }
        }), [kk, mk])
      },
      vc = kk => {
        kk.preventDefault()
      },
      Sc = kk => {
        "mouse" !== kk.pointerType && kk.preventDefault()
      },
      uc = () => {
        var kk;
        const {
          t: mk
        } = (0, hk.F)(), Gk = (() => {
          const [kk, mk] = (0, Yk.useState)(Cc.getState());
          return (0, Yk.useEffect)((() => Cc.subscribe((() => {
            mk(Cc.getState())
          }))), []), kk
        })(), Qk = (0, nk.z)(), ck = (0, Yk.useRef)(null);
        (0, Mk.r)(), (0, nk.C)(), (0, Yk.useEffect)((() => {
          const kk = Cc.install(),
            mk = null;
          return () => {
            kk(), null === mk || void 0 === mk || mk()
          }
        }), []);
        const xk = (0, oc.p)(),
          Hk = Gk.visible && "chat" === Gk.kind ? Gk.target : null;
        Tc(Hk);
        const Jk = null !== (kk = null === Hk || void 0 === Hk ? void 0 : Hk.value) && void 0 !== kk ? kk : "",
          dk = (0, Jc.e)(Jk, Jk.startsWith("/") ? (0, Rc.g)() : [], Jc.f.length),
          jk = Jk.startsWith("/"),
          ek = jk ? Jc.f.map(((kk, mk) => {
            var Gk;
            return null !== (Gk = dk[mk]) && void 0 !== Gk ? Gk : ""
          })) : xk;
        if ((0, Yk.useEffect)((() => {
            Cc.editor.setPhraseRow(ek, jk)
          })), (0, Yk.useEffect)((() => {
            const kk = ck.current;
            if (kk) return kk.addEventListener("touchstart", vc, {
              passive: !1
            }), () => {
              kk.removeEventListener("touchstart", vc)
            }
          }), [Gk.visible]), !Gk.visible) return null;
        const Xk = jc(Gk),
          Uk = kc(Xk),
          gk = kk => "char" === kk.type ? xc(kk.char, Gk.page, Gk.shift) : "phrase" === kk.type ? ek[kk.phraseIndex] : (kk => {
            switch (kk) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Gk.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return ic[fh(Gk.page, Gk.accentsFirst)[kk]];
              case "space":
                return mk("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return mk("chat" === Gk.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(kk.command),
          lk = kk => {
            Cc.editor.pressKey(kk)
          };
        return (0, bk.jsxs)(Pc.c, {
          level: 3,
          ref: ck,
          className: Kk()(wG.n, "top" === Gk.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Gk.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Xk.length,
            "--pad-keyboard-height": `${Gk.maxHeightPx}px`
          },
          onPointerDown: Sc,
          onMouseDown: vc,
          children: [(0, bk.jsx)(Dc, {
            target: Gk.target,
            label: Gk.kind ? mk(Ic[Gk.kind]) : Gk.target.placeholder || mk("controller:keyboardTargetText")
          }), (0, bk.jsx)("div", {
            className: "PadKeyboardRows",
            children: Xk.map(((kk, mk) => (0, bk.jsx)("div", {
              className: Kk()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === kk[0].type
              }),
              children: kk.map(((kk, hk) => {
                const ck = Qk && Gk.focus.row === mk && Gk.focus.col === hk,
                  xk = "command" === kk.type ? Lc.get(kk.command) : void 0;
                return (0, bk.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: kk.width / Uk * 100 + "%"
                  },
                  children: (0, bk.jsxs)(Pc.c, {
                    level: 2,
                    className: Kk()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: ck,
                      PadKeyboardKeyCommand: "command" === kk.type,
                      PadKeyboardKeyPhrase: "phrase" === kk.type,
                      PadKeyboardKeyActive: "command" === kk.type && "shift" === kk.command && "off" !== Gk.shift,
                      PadKeyboardKeySubmit: "command" === kk.type && "submit" === kk.command
                    }),
                    role: "button",
                    onClick: () => {
                      lk({
                        row: mk,
                        col: hk
                      })
                    },
                    onTouchEnd: kk => {
                      var Gk, Qk;
                      kk.preventDefault(), Gk = kk.changedTouches[0], Qk = kk.currentTarget.getBoundingClientRect(), Gk && Gk.clientX >= Qk.left && Gk.clientX <= Qk.right && Gk.clientY >= Qk.top && Gk.clientY <= Qk.bottom && lk({
                        row: mk,
                        col: hk
                      })
                    },
                    children: [(0, bk.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: gk(kk)
                    }), Qk && xk && (0, bk.jsx)(Ch, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Zk.h)(xk)
                    })]
                  })
                }, hk)
              }))
            }, mk)))
          })]
        })
      },
      Dc = kk => {
        let {
          target: mk,
          label: Gk
        } = kk;
        Tc(mk);
        const Qk = (0, Yk.useRef)(null),
          hk = (0, Yk.useRef)(null),
          ck = mk instanceof HTMLTextAreaElement;
        (0, Yk.useLayoutEffect)((() => {
          const kk = Qk.current,
            mk = hk.current;
          ck ? kk.scrollTop = mk.offsetTop - kk.clientHeight / 2 : kk.scrollLeft = mk.offsetLeft - kk.clientWidth / 2
        }));
        const {
          value: xk,
          start: Hk,
          end: Jk
        } = (0, yk.s)(mk), dk = "password" === mk.type ? "\u2022".repeat(xk.length) : xk;
        return (0, bk.jsxs)(Pc.c, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, bk.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Gk
          }), (0, bk.jsxs)("div", {
            ref: Qk,
            className: Kk()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: ck
            }),
            children: [(0, bk.jsx)("span", {
              children: dk.slice(0, Hk)
            }), (0, bk.jsx)("span", {
              ref: hk,
              className: "PadKeyboardCaret"
            }), Hk !== Jk && (0, bk.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: dk.slice(Hk, Jk)
            }), (0, bk.jsx)("span", {
              children: dk.slice(Jk)
            }), 0 === dk.length && mk.placeholder && mk.placeholder !== Gk && (0, bk.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: mk.placeholder
            })]
          })]
        })
      };
    var ac = Gk(1830),
      wc = Gk(6413);
    const Ec = function() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return mk.map(Zk.h)
      },
      Yc = (kk, mk) => {
        const Gk = rG(kk);
        return Gk ? [{
          glyphs: [Gk],
          labelKey: mk
        }] : []
      },
      Oc = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Kc = "--pad-hint-bar-clearance",
      bc = "[data-pad-hint-bar-avoid]",
      tc = kk => {
        const mk = [];
        for (const Gk of kk)(0, sk.o)(Gk) && mk.push(Gk.getBoundingClientRect());
        return mk
      },
      Bc = kk => {
        if (!kk) return null;
        const mk = (0, ZQ.d)(),
          Gk = mk ? tc(((kk, mk) => {
            const Gk = kk.closest(bc);
            return Gk ? [Gk] : ("popup" === mk ? document : kk).querySelectorAll(bc)
          })(mk.root, mk.layer.kind)) : [],
          Qk = !mk || mk.root.hasAttribute("data-pad-shows-hud");
        if (((0, wc.i)(null === mk || void 0 === mk ? void 0 : mk.layer.kind, (0, wc.j)()) || Qk) && Gk.push(...tc(document.querySelectorAll(Oc.join(",")))), 0 === Gk.length) return null;
        const {
          width: hk,
          height: ck
        } = kk.getBoundingClientRect(), xk = window.innerHeight - 8, Hk = (0, wc.r)(xk, {
          width: hk,
          height: ck
        }, window.innerWidth / 2, Gk, 8);
        return Hk === xk ? null : Math.round(window.innerHeight - Hk)
      },
      Nc = kk => {
        const mk = document.documentElement.style,
          Gk = kk ? `${Math.round(window.innerHeight-kk.getBoundingClientRect().top)}px` : "";
        mk.getPropertyValue(Kc) !== Gk && (Gk ? mk.setProperty(Kc, Gk) : mk.removeProperty(Kc))
      },
      Wc = () => {
        const {
          t: kk
        } = (0, hk.F)(), {
          hideButtonHints: mk
        } = (0, Mk.r)(), Gk = (0, nk.z)(), [Qk, ck] = (0, Yk.useState)(!1), [xk, dk] = (0, Yk.useState)([]), [Xk, Uk] = (0, Yk.useState)(null), gk = (0, Yk.useRef)(null), lk = (0, Yk.useRef)(null);
        (0, Xh.h)(Xc.d, (kk => {
          ck(kk)
        })), (0, Xh.h)(wc.n, (() => {
          var kk;
          null === (kk = lk.current) || void 0 === kk || kk.call(lk)
        }));
        const pk = Gk && !mk && !Qk;
        return (0, Yk.useEffect)((() => {
          if (!pk) return;
          let kk = null;
          const mk = () => {
            const mk = (() => {
                var kk;
                const mk = jk.d.getActiveConsumerName(),
                  Gk = (0, wc.h)();
                if (Gk) {
                  const kk = (0, Zk.h)(Gk),
                    mk = "emoteWheel" === Gk && "wheel" === (0, Mk.i)().emoteButton || !(0, ek.G)(jk.d.getLastFrame().values, kk) ? {
                      glyphs: Ec("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [kk],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Zk.w)(kk)],
                    labelKey: "controller:wheelChoose"
                  }, mk, {
                    glyphs: Ec("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const Qk = (0, ZQ.d)();
                if (!Qk || "focus" !== mk && "cursor" !== mk) return (0, wc.e)(Zk.h);
                const hk = [],
                  ck = {
                    glyphs: Ec("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  xk = (0, Vk.u)(Qk.root),
                  Hk = xk ? !(0, sk.t)(xk) : Boolean(Qk.layer.close),
                  dk = !xk && Qk.layer.closeLabelKey ? Qk.layer.closeLabelKey : ck.labelKey,
                  nk = Hk ? [{
                    ...ck,
                    labelKey: dk
                  }] : [],
                  Xk = OG(Qk.layer.kind) ? [{
                    glyphs: Ec("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === mk) return hk.push({
                  glyphs: Ec("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), hk.push({
                  glyphs: Ec("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), hk.push(...nk), hk.push(...Xk), hk.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), PQ() && hk.push({
                  glyphs: Ec("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), hk;
                const Uk = rQ.getFocused();
                Uk && (0, vQ.b)(Uk) ? hk.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Uk && (0, Vk.C)(Uk) ? hk.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : hk.push({
                  glyphs: Ec("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const gk = Uk ? null === (kk = pG(Uk)) || void 0 === kk ? void 0 : kk.dataset.padSecondary : void 0;
                gk && hk.push({
                  glyphs: Ec("menuSecondary"),
                  labelKey: gk
                }), hk.push(...null !== Uk && void 0 !== Uk && Uk.closest("[data-pad-friends-column]") ? [ck] : nk), hk.push(...Xk);
                const lk = "home" === Qk.layer.kind;
                if (GQ(Qk.root) || !NG(Qk.root) && !QQ(Qk) ? lk && hk.push({
                    glyphs: Ec("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : hk.push({
                    glyphs: Ec("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), lk && (hk.push(...Yc("inventory", "controller:menusFriends")), gk || hk.push({
                    glyphs: Ec("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), hk.push(...Yc("pause", "general:menu")), hk.push(...Yc("leaderboard", "controller:menusNotifications"))), "inGame" === Jk.b.get("gameState") && "popup" !== Qk.layer.kind && (0, ZG.s)()) {
                  const kk = (0, MG.l)(jG.f.stack()) && mQ();
                  hk.push(...Yc("leaderboard", kk ? "controller:menusLobby" : "controller:menusClose"))
                }
                return hk.push({
                  glyphs: Ec("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), hk
              })(),
              Gk = Bc(gk.current),
              Qk = ((kk, mk) => `${kk.map((kk=>`${kk.glyphs.join("+")}:${kk.labelKey}`)).join("|")}@${mk}`)(mk, Gk);
            Qk !== kk && (kk = Qk, (0, Hk.unstable_batchedUpdates)((() => {
              dk(mk), Uk(Gk)
            }))), Nc(gk.current)
          };
          mk(), lk.current = mk;
          const Gk = requestAnimationFrame(mk),
            Qk = setInterval(mk, 150);
          return () => {
            lk.current = null, cancelAnimationFrame(Gk), clearInterval(Qk), Nc(null)
          }
        }), [pk]), (0, Yk.useLayoutEffect)((() => {
          if (!pk) return;
          if (0 === xk.length) return void Nc(null);
          const kk = Bc(gk.current);
          kk === Xk ? Nc(gk.current) : Uk(kk)
        }), [pk, xk, Xk]), pk && 0 !== xk.length ? (0, bk.jsx)("div", {
          ref: gk,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Xk ? void 0 : {
            bottom: Xk
          },
          "aria-hidden": !0,
          children: xk.map((mk => (0, bk.jsxs)("div", {
            className: "PadButtonHint",
            children: [mk.glyphs.map((kk => (0, bk.jsx)(Ch, {
              glyph: kk,
              className: "PadButtonHintGlyph"
            }, kk))), (0, bk.jsx)("span", {
              children: kk(mk.labelKey)
            })]
          }, mk.labelKey)))
        }) : null
      };
    var Vc = Gk(2308);
    const zc = [sk.b, "label", "[data-pad-slider]"].join(","),
      Ac = "data-pad-cursor-probe",
      yc = kk => {
        var mk;
        const Gk = (kk => {
          const mk = [];
          for (let Qk = kk; Qk && Qk !== document.body && Qk !== document.documentElement && (mk.push(Qk), !(mk.length > 8)); Qk = Qk.parentElement);
          const Gk = document.documentElement.classList.contains(nk.t) ? mk[mk.length - 1] : void 0;
          null === Gk || void 0 === Gk || Gk.setAttribute(Ac, "");
          try {
            return mk.map((kk => ({
              element: kk,
              cursor: getComputedStyle(kk).cursor
            })))
          } finally {
            null === Gk || void 0 === Gk || Gk.removeAttribute(Ac)
          }
        })(kk);
        if ("pointer" !== (null === (mk = Gk[0]) || void 0 === mk ? void 0 : mk.cursor)) return null;
        let Qk = 0;
        for (; Qk + 1 < Gk.length && "pointer" === Gk[Qk + 1].cursor;) Qk++;
        return Gk[Qk].element
      },
      Fc = (kk, mk, Gk, Qk) => {
        const hk = Qk.root.contains(kk) ? Qk.root : null;
        for (let ck = kk; ck && ck !== document.body && ck !== document.documentElement; ck = ck.parentElement) {
          if (ck instanceof HTMLElement && Ik(ck, mk) && Dk(ck, mk, Gk)) return ck;
          if (ck === hk) break
        }
        return "home" === Qk.layer.kind || "gamePage" === Qk.layer.kind ? ((kk, mk) => {
          const Gk = document.scrollingElement;
          return Gk instanceof HTMLElement && ![document.documentElement, document.body].some((mk => {
            const Gk = getComputedStyle(mk),
              Qk = "y" === kk ? Gk.overflowY : Gk.overflowX;
            return "hidden" === Qk || "clip" === Qk
          })) && Dk(Gk, kk, mk) ? Gk : null
        })(mk, Gk) : null
      };
    const fc = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Xk.c)(ek.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const kk = jk.d.register({
              name: "cursor",
              isActive: () => "cursor" === LQ(),
              onFrame: kk => {
                this.onFrame(kk)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: kk => (0, jk.e)(kk) || kk === (0, Zk.h)("menuConfirm") && (0, Vk.D)((0, nk.c)())
            }),
            mk = (0, ZQ.e)((kk => {
              const mk = kk.getRoot();
              mk && this.layerPoints.delete(mk), mk === this.layerRoot && (this.layerRoot = null)
            })),
            Gk = dk.l.subscribe("appManagerUpdated|activeInputDevice", (kk => {
              "gamepad" !== kk && this.active && !this.hidden && this.hide()
            }));
          return () => {
            kk(), mk(), dk.l.unsubscribe(Gk), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, nk.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Ij()
        }
        activate(kk) {
          this.active = !0, this.hidden = !1;
          const mk = CQ();
          !mk || mk.root && mk.root !== kk.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(kk), this.jumpTo(mk.point))
        }
        jumpTo(kk) {
          this.state = {
            x: kk.x,
            y: kk.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Ij())
        }
        onFrame(kk) {
          const mk = (0, ZQ.d)();
          if (!mk) return;
          if (this.active || this.activate(mk), this.followPage(mk)) return;
          this.followLayer(mk);
          const Gk = kk.wokeDevice ? (0, nk.c)() : null;
          if (Gk && this.jumpTo(Gk), !(0, nk.l)()) return void this.hide();
          const Qk = (0, Zk.h)("menuToggleCursor");
          if (kk.wasPressed(Qk)) return jk.d.consumeButton(Qk), void qQ(this.getHandoff(null));
          if (this.handBackToFocus(kk)) return;
          const hk = (0, Zk.h)("menuConfirm"),
            ck = (0, Zk.h)("menuSecondary");
          if (kk.wasPressed((0, Zk.h)("menuBack"))) return (0, Vk.k)(mk.root) || (0, Vk.f)(mk.root) || (0, ZQ.c)(), void this.Ij();
          if (xQ(null, kk, mk)) return kk.wasReleased(hk) && this.press && (this.updateHit(!1), this.updateConfirm(kk, hk)), void this.Ij();
          if (document.pointerLockElement) return void this.hide();
          const xk = iQ() ? {
              x: 0,
              y: 0
            } : (kk => {
              const mk = (kk, mk) => (kk ? 1 : 0) - (mk ? 1 : 0);
              return {
                x: mk(kk.isHeld("Right"), kk.isHeld("Left")),
                y: mk(kk.isHeld("Down"), kk.isHeld("Up"))
              }
            })(kk),
            Hk = (0, Mk.i)().moveDeadzone,
            Jk = ((kk, mk) => {
              const Gk = (0, ek.m)(kk, qk(mk));
              return Math.hypot(Gk.x, Gk.y)
            })(kk.leftStick, Hk) > 0 || 0 !== xk.x || 0 !== xk.y;
          if (this.hidden) {
            const mk = kk.wasPressed(hk),
              Gk = kk.wasPressed(ck);
            if (!Jk && !Pk(kk.rightStick) && !mk && !Gk && !kk.wokeDevice) return void this.Ij();
            if (this.hidden = !1, this.updateHit(!1), mk || Gk) return mk && (this.press = {
              kind: "ignored"
            }, kk.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Ij()
          }
          this.movePendingPageStart(Jk);
          const dk = this.getPoint();
          this.state = Rk(this.state, {
            stick: kk.leftStick,
            moveDeadzone: Hk,
            dpad: xk,
            dtMs: kk.dtMs,
            cursorSpeedPercent: (0, Mk.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Xk = this.state.x !== dk.x || this.state.y !== dk.y,
            Uk = [hk, ck].some((mk => kk.wasPressed(mk) || kk.wasReleased(mk)));
          (Xk || Uk || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Xk), this.updateConfirm(kk, hk), this.updateSecondary(kk, ck), this.updateScroll(kk, mk), this.Ij()
        }
        followPage(kk) {
          const mk = "home" === kk.layer.kind || "gamePage" === kk.layer.kind,
            Gk = this.page;
          if (this.page = mk ? {
              key: (0, ZQ.l)(kk.layer),
              root: kk.root
            } : null, !this.page || !Gk || Gk.root !== kk.root || Gk.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(kk), "hybrid" === pQ()) return UQ = null, eQ = null, gQ.lock(), !0;
          const {
            key: Qk
          } = this.page;
          return this.pendingPageStart = {
            root: kk.root,
            key: Qk,
            returning: rQ.notePageEnteredByCursor(Qk),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(kk) {
          const mk = this.pendingPageStart;
          if (!mk) return;
          if (kk || mk.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Gk = mk.returning ? rQ.recallStop(mk.root, mk.key) : null;
          if (!Gk && mk.returning && performance.now() - mk.enteredAtMs < 1e3) return;
          const Qk = null !== Gk && void 0 !== Gk ? Gk : rQ.pickInitial(mk.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: mk.enteredAtMs
          });
          Qk && (this.pendingPageStart = null, this.jumpTo((0, Vk.y)(Qk)))
        }
        setLayer(kk) {
          this.layerRoot = kk.root, this.layerOrder = kk.order
        }
        followLayer(kk) {
          var mk;
          if (kk.root === this.layerRoot) return;
          null !== (mk = this.layerRoot) && void 0 !== mk && mk.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Gk = this.layerPoints.get(kk.root),
            Qk = Gk && kk.order <= this.layerOrder ? Gk : rQ.getLayerStartPoint(kk.root);
          this.setLayer(kk), this.jumpTo(Qk)
        }
        getHandoff(kk) {
          var mk;
          return {
            point: this.getPoint(),
            element: null !== (mk = this.interactive) && void 0 !== mk ? mk : this.findDraggedSliderNearby(),
            direction: kk
          }
        }
        findDraggedSliderNearby() {
          const kk = this.draggedSlider;
          if (null === kk || void 0 === kk || !kk.isConnected) return null;
          const mk = kk.getBoundingClientRect(),
            {
              y: Gk
            } = this.getPoint();
          return Gk >= mk.top - 40 && Gk <= mk.bottom + 40 ? kk : null
        }
        handBackToFocus(kk) {
          if (!iQ()) return !1;
          const mk = ek.z.find((mk => kk.wasPressed(mk)));
          return !!mk && (Gk = this.getHandoff(mk), UQ = MQ(Gk), eQ = null, gQ.lock(), jk.d.handOffHeldInput(), !0);
          var Gk
        }
        getAssistContext() {
          const kk = this.interactive;
          if (null === kk || void 0 === kk || !kk.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const mk = kk.getBoundingClientRect();
          if (mk.width > .4 * window.innerWidth || mk.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Gk = (0, Mk.i)().cursorMagnetism && !(0, Vc.f)(kk) && !kk.closest("[data-pad-slider]"),
            Qk = this.magnet && this.magnet !== kk && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : mk;
          return {
            overInteractive: !0,
            magnetTarget: Gk ? {
              x: Qk.left + Qk.width / 2,
              y: Qk.top + Qk.height / 2
            } : null
          }
        }
        updateHit(kk) {
          this.lastHitTestMs = performance.now();
          const mk = this.getPoint(),
            Gk = document.elementFromPoint(mk.x, mk.y),
            Qk = Gk && !(0, gk.k)(Gk) && (kk => {
              var mk;
              const Gk = (0, ZQ.d)();
              return !(Gk && !Gk.root.contains(kk) && !kk.closest(".tooltip-container")) || !(null !== (mk = document.getElementById("root")) && void 0 !== mk && mk.contains(kk))
            })(Gk) ? Gk : null;
          if (Qk !== this.hit) return (0, Vk.o)(this.hit, Qk, mk), this.hit = Qk, void this.setInteractive(Qk ? (kk => {
            const mk = kk.closest(zc);
            if (mk) {
              var Gk, Qk;
              const kk = null !== (Gk = null === (Qk = mk.parentElement) || void 0 === Qk ? void 0 : Qk.closest("[data-pad-focusable]")) && void 0 !== Gk ? Gk : mk;
              return (0, sk.t)(kk) ? {
                element: null,
                magnet: null
              } : {
                element: kk,
                magnet: mk
              }
            }
            const hk = yc(kk);
            return {
              element: hk,
              magnet: hk
            }
          })(Qk) : {
            element: null,
            magnet: null
          });
          kk && Qk && (0, Vk.o)(Qk, Qk, mk)
        }
        setInteractive(kk) {
          let {
            element: mk,
            magnet: Gk
          } = kk;
          this.interactive = mk, this.magnet = Gk
        }
        clearHover() {
          this.hit && (0, Vk.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const kk = this.hit;
          if (!kk || (0, Vk.C)(kk)) return {
            kind: "ignored"
          };
          const mk = (0, vQ.b)(kk),
            Gk = kk.closest("[data-pad-slider]");
          return mk && Gk ? {
            kind: "slider",
            slider: Gk,
            adjuster: mk
          } : ((0, Vk.p)(kk, this.getPoint()), {
            kind: "pointer",
            target: kk
          })
        }
        applySliderFraction(kk) {
          var mk;
          const Gk = kk.slider.getBoundingClientRect(),
            Qk = Gk.height > Gk.width,
            hk = null === (mk = kk.slider.querySelector("[data-pad-slider-handle]")) || void 0 === mk ? void 0 : mk.getBoundingClientRect(),
            ck = hk ? Qk ? hk.height : hk.width : 0,
            xk = (Qk ? Gk.height : Gk.width) - ck;
          if (xk <= 0) return;
          const Hk = Qk ? Gk.bottom - ck / 2 - this.state.y : this.state.x - Gk.left - ck / 2;
          kk.adjuster.setFraction(Math.max(0, Math.min(1, Hk / xk)))
        }
        updateConfirm(kk, mk) {
          kk.wasPressed(mk) && (this.press = kk.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Gk = this.press;
          if (!Gk) return;
          if (kk.isHeld(mk)) return "slider" === Gk.kind && this.applySliderFraction(Gk), void this.updateRepeat();
          this.press = null;
          const Qk = this.repeated;
          if (this.endRepeat(), !kk.wasReleased(mk)) return void this.endPressWithoutClick(Gk);
          const hk = this.getPoint(),
            ck = this.hit;
          if ("slider" === Gk.kind && Gk.adjuster.endDrag(), "pointer" === Gk.kind) {
            const kk = null !== ck && void 0 !== ck ? ck : Gk.target.isConnected ? Gk.target : null;
            kk && (0, Vk.q)(kk, hk);
            const mk = ck && Gk.target.isConnected && !Qk ? ((kk, mk) => {
              for (let Gk = kk; Gk; Gk = Gk.parentElement)
                if (Gk.contains(mk)) return Gk;
              return null
            })(Gk.target, ck) : null;
            mk && (rQ.noteCursorActivation(mk), (0, gk.d)(mk, new MouseEvent("click", (0, Vk.P)(hk, 0, 0))), (0, Vk.i)(mk), (0, Vk.L)(mk) && (0, Vk.H)(mk))
          }
        }
        beginRepeat() {
          var kk, mk, Gk;
          const Qk = null !== (kk = null === (mk = this.hit) || void 0 === mk ? void 0 : mk.closest("[data-pad-repeat]")) && void 0 !== kk ? kk : null;
          this.repeatStop = Qk, this.repeatKey = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.getAttribute("data-pad-repeat")) && void 0 !== Gk ? Gk : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const kk = this.repeatStop;
          if (!kk) return;
          const mk = this.hit;
          kk.isConnected && !(0, sk.t)(kk) && kk.getAttribute("data-pad-repeat") === this.repeatKey && mk && kk.contains(mk) ? kk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, rQ.noteCursorActivation(kk), (0, gk.d)(kk, new MouseEvent("click", (0, Vk.P)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(kk) {
          "slider" === kk.kind && kk.adjuster.endDrag(), "pointer" === kk.kind && kk.target.isConnected && (0, Vk.q)(kk.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(kk, mk) {
          kk.wasPressed(mk) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !kk.isHeld(mk) && (this.secondaryArmed = !1, kk.wasReleased(mk) && this.hit && (0, Vk.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(kk, mk) {
          const Gk = Lk(kk.rightStick, kk.dtMs);
          if (0 === Gk.x && 0 === Gk.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Gk.x,
            y: this.scrollRemainder.y + Gk.y
          };
          const Qk = Math.trunc(this.scrollRemainder.x),
            hk = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - Qk,
            y: this.scrollRemainder.y - hk
          };
          const ck = this.hit;
          if (!ck) return;
          let xk = !1;
          if (0 !== hk) {
            const kk = Fc(ck, "y", hk > 0 ? 1 : -1, mk);
            kk && (kk.scrollBy({
              top: hk,
              behavior: "instant"
            }), xk = !0)
          }
          if (0 !== Qk) {
            const kk = Fc(ck, "x", Qk > 0 ? 1 : -1, mk);
            kk && (kk.scrollBy({
              left: Qk,
              behavior: "instant"
            }), xk = !0)
          }
          xk && (this.lastHitTestMs = -1 / 0)
        }
        Ij() {
          Ak.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      rc = () => {
        const kk = (0, Yk.useMemo)((() => new Nk), []),
          mk = (0, nk.z)();
        return (0, Yk.useEffect)((() => {
          if (!mk) return;
          let Gk = 0,
            Qk = {
              of: null,
              atMs: 0,
              list: []
            };
          const hk = document.getElementsByClassName(IQ),
            ck = kk => {
              for (const mk of [...hk]) mk !== kk && mk.classList.remove(IQ)
            },
            xk = () => {
              var mk;
              Gk = requestAnimationFrame(xk);
              const hk = (() => {
                const kk = rQ.getFocused();
                if (rQ.isActive() && null !== kk && void 0 !== kk && kk.isConnected) return kk;
                const mk = fc.getHighlighted();
                return null !== mk && void 0 !== mk && mk.isConnected ? mk : null
              })();
              ck(hk), hk && !hk.classList.contains(IQ) && hk.classList.add(IQ);
              const Hk = null !== (mk = null === hk || void 0 === hk ? void 0 : hk.closest("[data-pad-reticle-box]")) && void 0 !== mk ? mk : hk;
              kk.show(Hk ? ((kk, mk) => {
                let Gk = kk.left,
                  Qk = kk.top,
                  hk = kk.right,
                  ck = kk.bottom;
                for (const xk of mk) {
                  if (!xk) continue;
                  const kk = wk(xk);
                  Gk = Math.max(Gk, kk.left), Qk = Math.max(Qk, kk.top), hk = Math.min(hk, kk.right), ck = Math.min(ck, kk.bottom)
                }
                return hk <= Gk || ck <= Qk ? null : {
                  left: Gk,
                  top: Qk,
                  width: hk - Gk,
                  height: ck - Qk
                }
              })(Hk.getBoundingClientRect(), (kk => {
                const mk = performance.now();
                return (Qk.of !== kk || mk - Qk.atMs > 500) && (Qk = {
                  of: kk,
                  atMs: mk,
                  list: [Tk(kk, "y"), Tk(kk, "x")]
                }), Qk.list
              })(Hk)) : null)
            };
          return Gk = requestAnimationFrame(xk), () => {
            cancelAnimationFrame(Gk), ck(null), kk.hide()
          }
        }), [mk, kk]), (0, bk.jsx)(Wk, {
          placer: kk,
          className: "PadFocusRing"
        })
      },
      sc = (kk, mk) => {
        kk.style.transform = `translate3d(${mk.x}px, ${mk.y}px, 0)`, kk.classList.toggle("Visible", mk.visible), kk.classList.toggle("Pressed", mk.pressed)
      },
      kx = () => {
        const kk = (0, Yk.useRef)(null);
        return (0, Yk.useEffect)((() => {
          const mk = Ak.subscribe((mk => {
            kk.current && sc(kk.current, mk)
          }));
          return kk.current && sc(kk.current, Ak.get()), mk
        }), []), (0, bk.jsx)("div", {
          ref: kk,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, bk.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      mx = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Gx = "PadOverThirdParty",
      Qx = new Set(mx.map((kk => kk.id))),
      hx = () => {
        const kk = mx.map((kk => {
            let {
              id: mk,
              find: Gk,
              startSelectors: Qk
            } = kk;
            return (0, ZQ.i)({
              id: mk,
              kind: "popup",
              getRoot: () => {
                const kk = Gk(),
                  mk = kk ? ((kk, mk) => {
                    var Gk;
                    for (const Qk of mk) {
                      const mk = kk.querySelector(Qk);
                      if (mk) return mk
                    }
                    return null !== (Gk = [...kk.querySelectorAll("button")].find((kk => !kk.matches(".fc-cta-consent")))) && void 0 !== Gk ? Gk : null
                  })(kk, Qk) : null;
                if (kk && mk && !mk.hasAttribute("data-pad-default-focus")) {
                  for (const mk of kk.querySelectorAll("[data-pad-default-focus]")) mk.removeAttribute("data-pad-default-focus");
                  for (const mk of kk.querySelectorAll("[data-pad-hint-bar-avoid]")) mk.removeAttribute("data-pad-hint-bar-avoid");
                  mk.setAttribute("data-pad-default-focus", ""), ((kk, mk) => {
                    let Gk = kk;
                    for (let Qk = kk.parentElement; Qk && mk.contains(Qk) && !(Qk.getBoundingClientRect().height >= window.innerHeight / 2); Qk = Qk.parentElement) Gk = Qk;
                    return Gk
                  })(mk, kk).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return kk
              },
              close: null,
              memoryKey: null
            })
          })),
          mk = document.documentElement,
          Gk = xk.e.onFrame((() => {
            const kk = (0, nk.l)() ? (0, ZQ.d)() : null,
              Gk = !!kk && (Qk = kk.layer, Qx.has(Qk.id));
            var Qk;
            mk.classList.contains(Gx) !== Gk && mk.classList.toggle(Gx, Gk)
          }));
        return () => {
          for (const mk of kk) mk();
          Gk(), mk.classList.remove(Gx)
        }
      },
      cx = "PadLargePointer",
      xx = () => {
        (0, Yk.useEffect)((() => {
          const kk = (0, gk.j)(document.body),
            mk = rQ.install(),
            Gk = fc.install(),
            Qk = hx();
          return () => {
            kk(), mk(), Gk(), Qk()
          }
        }), []);
        const {
          largePointer: kk
        } = (0, Mk.r)(), mk = (0, ac.s)() && kk;
        return (0, Yk.useEffect)((() => {
          if (mk) return document.documentElement.classList.add(cx), () => {
            document.documentElement.classList.remove(cx)
          }
        }), [mk]), (0, Hk.createPortal)((0, bk.jsxs)(bk.Fragment, {
          children: [(0, bk.jsx)(Wc, {}), (0, bk.jsx)(rc, {}), (0, bk.jsx)(kx, {})]
        }), document.body)
      };
    var Hx = Gk(12857),
      Jx = Gk(12884),
      dx = Gk(12867);
    Gk(12928);
    const Zx = (kk, mk) => {
        const [Gk, Qk] = (0, Yk.useState)(!1), [hk, ck] = (0, Yk.useState)(null), xk = (0, Yk.useRef)(null), Hk = (0, Yk.useCallback)((kk => {
          xk.current = kk, ck(kk)
        }), []), Jk = (0, Yk.useCallback)((() => {
          Qk(!1), Hk(null)
        }), [Hk]), Zk = (0, Yk.useCallback)((() => {
          Qk(!0)
        }), []), jk = (0, Yk.useCallback)(((kk, mk) => {
          Hk((0, dx.C)(kk, mk, xk.current))
        }), [Hk]);
        return (0, Yk.useLayoutEffect)((() => (mk(Gk), (0, wc.v)(kk, Gk), dk.l.Ij(wc.n), () => {
          mk(!1), (0, wc.v)(kk, !1), dk.l.Ij(wc.n)
        })), [Gk, kk, mk]), (0, Xh.h)("appManagerUpdated|activeInputDevice", (kk => {
          "gamepad" !== kk && Jk()
        })), (0, Xh.h)("appManagerUpdated|gameState", (kk => {
          "inGame" !== kk && Jk()
        })), (0, Xh.h)("appManagerUpdated|menuStack", (() => {
          (0, ZG.p)() && Jk()
        })), {
          open: Gk,
          picked: hk,
          pickedRef: xk,
          show: Zk,
          aim: jk,
          close: Jk
        }
      },
      jx = kk => {
        let {
          className: mk,
          slotCount: Gk,
          picked: Qk,
          slotLabel: hk,
          renderSlot: ck,
          centre: xk,
          maskedSlot: Hk
        } = kk;
        const Jk = Array.from({
          length: Gk
        }, ((kk, mk) => mk));
        return (0, bk.jsx)("div", {
          className: Kk()("EmoteWheelOverlay PadRadialWheel", mk),
          children: (0, bk.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * dx.s + "rem",
              height: 2 * dx.s + "rem"
            },
            children: [(0, bk.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${dx.p} ${dx.p}`,
              children: [Jk.map((kk => (0, bk.jsx)("path", {
                d: (0, dx.t)(kk, Gk, dx.f, dx.h, dx.l),
                className: Kk()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: kk === Qk
                }),
                "aria-label": hk(kk),
                "data-replay-mask-text": (null === Hk || void 0 === Hk ? void 0 : Hk(kk)) || void 0
              }, kk))), (0, bk.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: dx.f,
                cy: dx.f,
                r: dx.l
              }), (0, bk.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: dx.f,
                cy: dx.f,
                r: dx.h
              }), null !== Qk && (0, bk.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, dx.t)(Qk, Gk, dx.f, dx.h, dx.l)
              })]
            }), Jk.map((kk => {
              const mk = (0, dx.z)(kk, Gk);
              return (0, bk.jsx)("div", {
                className: Kk()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: kk === Qk
                }),
                style: {
                  left: `calc(50% + ${dx.c*Math.cos(mk)}rem)`,
                  top: `calc(50% + ${dx.c*Math.sin(mk)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === Hk || void 0 === Hk ? void 0 : Hk(kk)) || void 0,
                children: ck(kk)
              }, kk)
            })), (0, bk.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: xk
            })]
          })
        })
      },
      Mx = Jc.f.length,
      nx = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = Zx("chat", YG.r), Gk = (0, oc.p)(), Qk = (0, oc.n)(), ck = kk => void 0 !== Qk[Jc.f[kk]];
        return (0, Xh.h)(YG.n, (() => {
          mk.open || (0, Hx.f)() || (0, Jx.q)() || "inGame" !== Jk.b.get("gameState") || (0, ZG.p)() || !(0, wG.c)() || mk.show()
        })), (0, Xh.h)(YG.h, (kk => {
          mk.open && mk.aim(kk, Mx)
        })), (0, Xh.h)(YG.m, (() => {
          var kk;
          if (!mk.open) return;
          const Qk = mk.pickedRef.current;
          null !== Qk ? Jc.i.claim(performance.now()) && (mk.close(), null === (kk = (0, wG.c)()) || void 0 === kk || kk.sendLine(Gk[Qk])) : mk.close()
        })), (0, Xh.h)(YG.i, mk.close), mk.open ? (0, bk.jsx)(jx, {
          className: "QuickChatWheel",
          slotCount: Mx,
          picked: mk.picked,
          slotLabel: kk => Gk[kk],
          renderSlot: kk => Gk[kk],
          maskedSlot: ck,
          centre: null === mk.picked ? kk("controller:quickChatPick") : (0, bk.jsx)("span", {
            "data-replay-mask-text": ck(mk.picked) || void 0,
            children: Gk[mk.picked]
          })
        }) : null
      },
      ex = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = Zx("actionButton", Jx.u), [Gk, Qk] = (0, Yk.useState)([]);
        if ((0, Xh.h)(Jx.n, (kk => {
            mk.open || (0, Hx.f)() || (0, YG.e)() || "inGame" !== Jk.b.get("gameState") || (0, ZG.p)() || (Qk(kk), mk.show())
          })), (0, Xh.h)(Jx.d, (kk => {
            mk.open && mk.aim(kk, Gk.length)
          })), (0, Xh.h)(Jx.k, (() => {
            if (!mk.open) return;
            const kk = mk.pickedRef.current;
            mk.close(), null !== kk && dk.l.Ij(Jx.p, Gk[kk])
          })), (0, Xh.h)(Jx.h, mk.close), !mk.open) return null;
        const ck = null !== mk.picked ? Gk[mk.picked] : null;
        return (0, bk.jsx)(jx, {
          className: "ActionWheel",
          slotCount: Gk.length,
          picked: mk.picked,
          slotLabel: mk => {
            const Qk = Gk[mk];
            return "reload" === Qk.kind ? kk("controller:gameplayReload") : "customButton" === Qk.kind ? Qk.description || Qk.icon : "touchButton" === Qk.kind && "string" === typeof Qk.label ? Qk.label : ""
          },
          renderSlot: kk => (0, bk.jsx)(Rh, {
            action: Gk[kk]
          }),
          centre: ck ? (0, bk.jsx)(Rh, {
            action: ck
          }) : kk("controller:actionWheelPick")
        })
      };
    var Xx = Gk(110);
    const Ux = () => ((0, Yk.useEffect)((() => {
        var kk, mk;
        const Gk = (0, gk.j)(document.getElementById("root")),
          Qk = (0, nk.g)(),
          hk = (() => {
            const kk = [dk.l.subscribe(mh.g, (() => {
                ch("blockBreak")
              })), dk.l.subscribe("damagedByOtherPlayer", (0, kh.i)((() => {
                ch("damage")
              }))), dk.l.subscribe("yourAttackHit", (0, kh.i)((kk => {
                let {
                  hitSelf: mk
                } = kk;
                mk || ch("hit")
              })))],
              mk = xk.e.onActivePadChanged((kk => {
                kk && ch("connect")
              }));
            return () => {
              for (const mk of kk) dk.l.unsubscribe(mk);
              mk()
            }
          })(),
          ck = (() => {
            const kk = new jh({
              getVisitId: Zh.getVisitSessionId,
              peekVisitId: Zh.peekVisitSessionId,
              readReportedVisitId: () => {
                const kk = dh.l.getItem(Mh);
                return "string" === typeof kk ? kk : null
              },
              writeReportedVisitId: kk => {
                dh.l.setItem(Mh, kk)
              },
              isPadActive: nk.l,
              getPadFamily: () => {
                var kk, mk;
                return null !== (kk = null === (mk = xk.e.getActivePad()) || void 0 === mk ? void 0 : mk.family) && void 0 !== kk ? kk : null
              },
              canReport: Hh.isBloxdGa4Ready,
              getInputType: Jh.b,
              Ej: Hh.logControllerUsedToGtag
            });
            let mk = 0,
              Gk = null;
            const Qk = hk => {
                null === Gk && ("notReady" !== kk.check(hk) || null !== Gk || mk >= 20 || (mk++, Gk = setTimeout((() => {
                  Gk = null, Qk(!1)
                }), 3e3)))
              },
              hk = dk.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                Qk(!0)
              })),
              ck = (0, Zh.onVisitStarted)((() => {
                mk = 0, Qk(!0)
              }));
            return () => {
              dk.l.unsubscribe(hk), ck(), null !== Gk && clearTimeout(Gk)
            }
          })(),
          Hk = xk.e.onFrame(((kk, mk, Gk) => {
            const Qk = (0, nk.q)(kk, Gk);
            jk.d.dispatch(kk, mk, Qk)
          }));
        let Zk = null !== (kk = null === (mk = xk.e.getActivePad()) || void 0 === mk ? void 0 : mk.family) && void 0 !== kk ? kk : null;
        const ek = xk.e.onActivePadChanged((kk => {
            var mk, Gk;
            (jk.d.reset(), (0, nk.v)(), dk.l.Ij(xk.c, kk), (null !== (mk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== mk ? mk : null) !== Zk) && (Zk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== Gk ? Gk : null, dk.l.Ij(Mk.d, (0, Mk.i)()));
            !kk && (0, nk.l)() && (0, nk.x)(Jk.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Xk = () => {
            "visible" !== document.visibilityState && jk.d.clear()
          },
          Uk = () => {
            jk.d.clear()
          };
        document.addEventListener("visibilitychange", Xk), window.addEventListener("blur", Uk), xk.e.start(), (0, xh.k)();
        const lk = null;
        return () => {
          Gk(), Qk(), hk(), ck(), Hk(), ek(), document.removeEventListener("visibilitychange", Xk), window.removeEventListener("blur", Uk), xk.e.stop(), null === lk || void 0 === lk || lk()
        }
      }), []), (0, bk.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, bk.jsx)(Sh, {}), (0, bk.jsx)(Kh, {}), (0, bk.jsx)(bh, {}), (0, bk.jsx)(uc, {}), (0, bk.jsx)(xx, {}), (0, bk.jsx)(nx, {}), (0, bk.jsx)(ex, {})]
      })),
      gx = () => Xx.featureFlags.useControllerSupport ? (0, bk.jsx)(Ux, {}) : null;
    var lx = Gk(12234),
      px = Gk(12936);
    const qx = new Set(xh.g),
      Cx = kk => `${px.k}${(0,Mk.m)()}/${kk}`,
      ox = kk => {
        if (!(0, px.h)(kk)) return null;
        const [mk, Gk] = kk.slice(px.k.length).split("/");
        return (0, lx.h)(mk) && qx.has(Gk) ? (0, xh.f)(mk, Gk) : null
      };
    var Rx = Gk(12943);
    const Px = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, nk.z)(), {
          gameState: Gk,
          isUiHidden: Qk
        } = (0, Jk.o)(["gameState", "isUiHidden"]), {
          hideButtonHints: ck,
          sneakMode: xk
        } = (0, Mk.r)(), [Hk, dk] = (0, Yk.useState)(Rx.c);
        return (0, Xh.h)(vh.q, dk), mk && !Qk && "inGame" === Gk && Hk ? (0, bk.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!ck && (0, bk.jsx)(Ch, {
            glyph: (0, Zk.h)("toggle" === xk ? "sneak" : "sneakToggle")
          }), (0, bk.jsx)("span", {
            children: kk("controller:gameplaySneaking")
          })]
        }) : null
      },
      Lx = 12,
      ix = kk => {
        let {
          trigger: mk,
          className: Gk,
          children: Qk
        } = kk;
        const hk = (0, Yk.useRef)(null);
        return (0, Yk.useEffect)((() => {
          let kk = 0;
          const Gk = Tk(mk, "y"),
            Qk = () => {
              kk = requestAnimationFrame(Qk);
              const ck = hk.current;
              if (!ck || null === mk || void 0 === mk || !mk.isConnected) return;
              const {
                left: xk,
                top: Hk
              } = function(kk, mk, Gk) {
                let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const ck = kk.left + kk.width / 2,
                  xk = Math.max(Lx, Gk.width - Lx - mk.width),
                  Hk = Math.min(Math.max(ck - mk.width / 2, Lx), xk),
                  Jk = Gk.height - Qk;
                let dk = 0,
                  Zk = Jk;
                if (hk) {
                  const kk = Math.max(0, hk.top),
                    Qk = Math.min(Jk, hk.bottom);
                  Qk - kk >= Math.max(Gk.height / 2, mk.height + 24) && (dk = kk, Zk = Qk)
                }
                const jk = kk.top + kk.height / 2 < (dk + Zk) / 2 ? Zk - Lx - mk.height : dk + Lx;
                return {
                  left: Hk,
                  top: Math.max(Lx, jk)
                }
              }(mk.getBoundingClientRect(), {
                width: ck.offsetWidth,
                height: ck.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Kc)) || 0, null !== Gk && void 0 !== Gk && Gk.isConnected ? Gk.getBoundingClientRect() : null);
              ck.style.transform = `translate3d(${Math.round(xk)}px, ${Math.round(Hk)}px, 0)`, ck.style.visibility = "visible"
            };
          return Qk(), () => {
            cancelAnimationFrame(kk)
          }
        }), [mk]), (0, bk.jsx)("div", {
          ref: hk,
          className: Gk,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: Qk
        })
      };
    var Ix = Gk(1807),
      Tx = Gk(12952),
      vx = Gk(1913),
      Sx = Gk(4299),
      ux = Gk(12959),
      Dx = Gk(12966);
    const ax = {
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
      wx = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, nk.z)(), Gk = (0, Tx.e)(), Qk = (0, Eh.n)("_tasks"), ck = (0, Eh.n)("_availableLeaderboards");
        if (!mk) return null;
        const xk = (kk => {
          let {
            hasShop: mk,
            hasTasksOrLeaderboards: Gk,
            canInvite: Qk
          } = kk;
          const hk = [];
          return mk && hk.push("shop"), Gk && hk.push("tasks"), Qk && hk.push("invite"), hk.push("leave"), hk
        })({
          hasShop: Gk,
          hasTasksOrLeaderboards: !(!Qk && !ck),
          canInvite: (0, Sx.e)()
        });
        return (0, bk.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: xk.map((mk => {
            const {
              icon: Gk,
              labelKey: Qk
            } = ax[mk], hk = "leave" === mk ? vx.S : vx.d;
            return (0, bk.jsx)(hk, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (kk => {
                  switch (kk) {
                    case "shop":
                      return dk.l.Ij(Dx.l), void jG.f.openPage(dG.p.SHOP);
                    case "tasks":
                      return void jG.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Sx.h)();
                    case "leave":
                      (0, ux.e)()
                  }
                })(mk)
              },
              children: (0, bk.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, bk.jsx)(Ix.c, {
                  name: Gk
                }), (0, bk.jsx)("span", {
                  children: kk(Qk)
                })]
              })
            }, mk)
          }))
        })
      };
    var Ex = Gk(2560);
    const Yx = ek.w,
      Ox = ["forward", "backward", "left", "right", "sprint"],
      Kx = kk => kk.ctrlKey || kk.altKey || "Alt" === kk.key || "ArrowUp" === kk.key || "ArrowDown" === kk.key || "Tab" === kk.code || "/" === kk.key || "Slash" === kk.code;
    class bx {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(ek.S).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(kk) {
        this.armed = kk
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || mk ? !kk.repeat && this.swallowedKeys.delete(kk.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(kk.code),
          continues: !1
        } : "Escape" === kk.key || kk.repeat && !this.swallowedKeys.has(kk.code) ? {
          swallow: !1,
          continues: !1
        } : Gk ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(kk.code), {
          swallow: !0,
          continues: (0, nk.k)(kk)
        })
      }
      onKeyUp(kk) {
        return this.swallowedKeys.delete(kk.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const hk = (0, ek.s)(kk.values, this.previousHeld),
          ck = null === Gk ? -1 : (0, ek.o)(Gk),
          xk = ck >= 0 && hk[ck] && !this.previousHeld[ck],
          Hk = hk.some(((kk, mk) => kk && !this.previousHeld[mk] && mk !== ck)),
          Jk = Math.hypot(kk.leftStick.x, kk.leftStick.y) >= Yx,
          dk = Math.hypot(kk.rightStick.x, kk.rightStick.y) >= Yx,
          Zk = Jk && !this.leftStickWasPressed || dk && !this.rightStickWasPressed;
        this.previousHeld = hk, this.leftStickWasPressed = Jk, this.rightStickWasPressed = dk;
        let jk = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, jk = !0);
        const Mk = !mk && xk && !Qk,
          nk = !Mk && this.armed && !mk && (Hk || Zk);
        return (Mk || nk) && (this.consumeNextFrame = !0, this.consumeAfterContinue = nk, jk = !0), {
          continues: nk,
          back: Mk,
          consumeHeld: jk
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const tx = new Set([...Ex.n, ...Ex.H]),
      Bx = kk => ((kk, mk, Gk) => {
        const Qk = Object.keys(mk).filter((Qk => !Gk.has(Qk) && mk[Qk].includes(kk)));
        return Qk.length > 0 && Qk.every((kk => Ox.includes(kk)))
      })(kk, Ex.A, tx),
      Nx = (kk, mk, Gk) => {
        const Qk = new bx,
          hk = kk => {
            if (!kk.isTrusted) return;
            const {
              swallow: Gk,
              continues: hk
            } = Qk.onKeyDown(kk, !(0, nk.E)(kk) || (0, sQ.k)() || (0, ZG.p)(), Bx(kk.code));
            Gk && (kk.stopImmediatePropagation(), Kx(kk) && kk.preventDefault()), hk && ((0, nk.x)("keyboardMouse"), mk())
          },
          ck = kk => {
            kk.isTrusted && Qk.onKeyUp(kk) && (kk.stopImmediatePropagation(), Kx(kk) && kk.preventDefault())
          },
          Hk = () => {
            Qk.forgetKeys()
          };
        window.addEventListener("keydown", hk, !0), window.addEventListener("keyup", ck, !0), window.addEventListener("blur", Hk);
        const Jk = xk.e.onFrame((kk => {
            const hk = jk.d.getActiveConsumerName(),
              ck = Gk(),
              xk = ck ? (0, Zk.h)("menuBack") : null,
              Hk = null !== hk && "gameplay" !== hk,
              {
                continues: Jk,
                back: dk,
                consumeHeld: ek
              } = Qk.onPadFrame(kk, Hk, xk, (0, nk.m)(kk));
            if (ek) {
              const kk = (0, Mk.i)().swapSticks ? "right" : "left";
              jk.d.consumeAllHeld(Qk.consumeLeavesMoveStick() ? kk : null)
            }
            dk ? null === ck || void 0 === ck || ck() : Jk && mk()
          })),
          dk = (0, sQ.l)(`pressToContinue:${kk}`, (() => Qk.blocksGameplay()));
        return {
          setArmed: kk => {
            Qk.setArmed(kk)
          },
          dispose: () => {
            window.removeEventListener("keydown", hk, !0), window.removeEventListener("keyup", ck, !0), window.removeEventListener("blur", Hk), Jk(), dk()
          }
        }
      };
    var Wx = Gk(10414),
      Vx = Gk(6417),
      zx = Gk(5296),
      Ax = Gk(12237);
    const yx = kk => {
        let {
          text: mk
        } = kk;
        return (0, bk.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: mk
        })
      },
      Fx = kk => {
        let {
          label: mk,
          hint: Gk,
          options: Qk,
          value: ck,
          onChange: xk
        } = kk;
        const {
          t: Hk
        } = (0, hk.F)();
        return (0, bk.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, bk.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, bk.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, bk.jsx)("div", {
                className: "SliderText",
                children: mk
              }), Gk && (0, bk.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Gk
              })]
            }), (0, bk.jsx)(zx.b, {
              options: Qk.map((kk => ({
                label: "label" in kk ? kk.label : Hk(kk.labelKey),
                value: kk.value
              }))),
              value: ck,
              onChange: kk => {
                xk(kk.value)
              }
            })]
          })
        })
      },
      fx = kk => {
        let {
          settingKey: mk,
          label: Gk,
          range: Qk,
          format: hk
        } = kk;
        const ck = (0, Mk.r)();
        return (0, bk.jsx)(Wx.g, {
          name: Gk,
          min: Qk.min,
          max: Qk.max,
          step: Qk.step,
          padStep: Qk.step,
          initValue: ck[mk],
          format: hk,
          onChange: kk => {
            (0, Mk.p)({
              [mk]: (0, Ax.t)(kk, Qk)
            })
          }
        })
      };
    var rx = Gk(12970),
      sx = Gk(12974);
    const kH = kk => kk instanceof DOMException && ("SecurityError" === kk.name || "NotAllowedError" === kk.name),
      mH = kk => {
        const [mk] = [...kk.controllers].sort(((kk, mk) => sx.s[kk] - sx.s[mk]));
        return sx.o[mk]
      },
      GH = kk => {
        (0, rx.c)().allowPhoneMotion().catch((mk => {
          kk && kH(mk) ? kk() : console.warn("Could not enable the motion sensor", mk)
        }))
      },
      QH = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      hH = kk => {
        let {
          status: mk
        } = kk;
        const {
          t: Gk
        } = (0, hk.F)(), [Qk, ck] = (0, Yk.useState)(null), xk = `${mk.controllers.join(",")}|${mk.phoneMotion}`;
        (0, Yk.useEffect)((() => {
          ck(null)
        }), [xk]);
        const Hk = () => {
          (0, rx.c)().connectController().then((kk => {
            ck(kk > 0 ? "openFailed" : null)
          })).catch((kk => {
            kH(kk) ? ck("needsClick") : console.warn("Could not connect motion controller", kk)
          }))
        };
        if (mk.hidSupported) {
          let kk = Gk("controller:settingsGyroConnectHint");
          return "needsClick" === Qk ? kk = Gk("controller:settingsGyroConnectNeedsClick") : "openFailed" === Qk ? kk = Gk("controller:settingsGyroOpenFailed") : mk.controllers.length > 0 && (kk = Gk("controller:settingsGyroConnected", {
            name: mH(mk)
          })), (0, bk.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, bk.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, bk.jsx)("div", {
                className: "ControllerSettingsHint",
                children: kk
              }), (0, bk.jsx)(vx.d, {
                onClick: Hk,
                children: Gk("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === mk.phoneMotion) return (0, bk.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, bk.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === Qk && (0, bk.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Gk("controller:settingsGyroAllowNeedsTap")
            }), (0, bk.jsx)(vx.d, {
              onClick: () => {
                GH((() => {
                  ck("needsTap")
                }))
              },
              children: Gk("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Jk = QH[mk.phoneMotion];
        return Jk ? (0, bk.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Gk(Jk)
        }) : null
      },
      cH = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, Mk.r)(), Gk = (0, rx.d)(), Qk = (0, nk.C)(), ck = !Gk.hidSupported && Gk.phoneSupported && !Gk.padConnected, xk = (Gk.hidSupported || Gk.phoneSupported) && !ck, Hk = (0, Zk.h)("pause");
        return (0, bk.jsxs)(bk.Fragment, {
          children: [(0, bk.jsx)(yx, {
            text: kk("controller:settingsGyro")
          }), ck && (0, bk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsGyroPhoneNeedsController")
          }), !xk && !ck && (0, bk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk(Gk.hidBlocked || Gk.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), xk && (0, bk.jsx)(Wx.b, {
            label: kk(Gk.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: mk.gyroAiming,
            onClick: kk => {
              var mk, Gk;
              (0, Mk.p)({
                gyroAiming: kk
              });
              const Qk = null === (mk = null === (Gk = navigator.userActivation) || void 0 === Gk ? void 0 : Gk.isActive) || void 0 === mk || mk;
              if (!kk || !Qk) return;
              const hk = (0, rx.c)(),
                ck = hk.getStatus();
              ck.hidSupported ? hk.connectControllerIfNoneGranted().catch((kk => {
                console.warn("Motion controller picker unavailable", kk)
              })) : "needsPermission" === ck.phoneMotion && GH()
            },
            circleInfoText: kk(Gk.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), xk && Gk.hidSupported && (0, bk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsGyroSteamHint")
          }), xk && mk.gyroAiming && (0, bk.jsxs)(bk.Fragment, {
            children: [(0, bk.jsx)(hH, {
              status: Gk
            }), (0, bk.jsx)(fx, {
              settingKey: "gyroSensitivity",
              label: kk("controller:settingsGyroSensitivity"),
              range: Ax.M,
              format: Ax.G
            }), (0, bk.jsx)(Fx, {
              label: kk("controller:settingsGyroActivation"),
              hint: "aiming" === mk.gyroActivation && (0, bk.jsx)(Vx.d, {
                text: kk("controller:settingsGyroAimingHint", {
                  button: Vx.e
                }),
                glyph: (0, Zk.h)("use")
              }),
              options: Ax.L,
              value: mk.gyroActivation,
              onChange: kk => {
                (0, Mk.p)({
                  gyroActivation: kk
                })
              }
            }), "button" === mk.gyroActivation && (0, bk.jsx)(Fx, {
              label: kk("controller:settingsGyroButton"),
              hint: kk("controller:settingsGyroButtonHint"),
              options: Ax.n.filter((kk => kk !== Hk || kk === mk.gyroButton)).map((kk => ({
                label: qh(Qk, kk),
                value: kk
              }))),
              value: mk.gyroButton,
              onChange: kk => {
                (0, Mk.p)({
                  gyroButton: kk
                })
              }
            })]
          })]
        })
      };
    var xH = Gk(2132);
    const HH = () => {
      const {
        t: kk
      } = (0, hk.F)(), mk = (0, Mk.r)(), Gk = (0, nk.C)();
      return (0, bk.jsxs)(bk.Fragment, {
        children: [(0, bk.jsx)(yx, {
          text: kk("controller:settingsAccessibility")
        }), (0, bk.jsx)(Wx.b, {
          label: kk("controller:settingsSwapConfirmBack"),
          checked: (0, Zk.H)(mk.swapConfirmBack, Gk),
          onClick: kk => {
            (0, Mk.p)({
              swapConfirmBack: kk === (0, Zk.H)(null, Gk) ? null : kk
            }), xH.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: kk("controller:settingsSwapConfirmBackInfo")
        }), (0, bk.jsx)(Fx, {
          label: kk("controller:settingsButtonRepeat"),
          hint: kk("controller:settingsButtonRepeatHint"),
          options: Ax.l,
          value: mk.buttonRepeat,
          onChange: kk => {
            (0, Mk.p)({
              buttonRepeat: kk
            })
          }
        }), (0, bk.jsx)(Fx, {
          label: kk("controller:settingsTapHoldTime"),
          hint: kk("controller:settingsTapHoldTimeHint"),
          options: Ax.ib,
          value: mk.tapHoldTime,
          onChange: kk => {
            (0, Mk.p)({
              tapHoldTime: kk
            })
          }
        }), (0, bk.jsx)(Fx, {
          label: kk("controller:settingsEmoteButton"),
          hint: kk("wheel" === mk.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Ax.z,
          value: mk.emoteButton,
          onChange: kk => {
            (0, Mk.p)({
              emoteButton: kk
            })
          }
        }), (0, bk.jsx)(Fx, {
          label: kk("controller:settingsAttackMode"),
          hint: kk("toggle" === mk.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Ax.k,
          value: mk.attackMode,
          onChange: kk => {
            (0, Mk.p)({
              attackMode: kk
            })
          }
        }), (0, bk.jsx)(Wx.b, {
          label: kk("controller:settingsLargePointer"),
          checked: mk.largePointer,
          onClick: kk => {
            (0, Mk.p)({
              largePointer: kk
            })
          },
          circleInfoText: kk("controller:settingsLargePointerInfo")
        })]
      })
    };
    var JH = Gk(12980);
    const dH = new class {
        constructor(kk) {
          this.router = kk, this.current = null
        }
        claim(kk, mk) {
          const Gk = this.current;
          Gk && (this.current = null, Gk.release(), Gk.onTakenOver());
          const Qk = this.router.register({
              ...kk,
              name: "capture"
            }),
            hk = {
              release: Qk,
              onTakenOver: mk
            };
          return this.current = hk, () => {
            this.current === hk && (this.current = null), Qk()
          }
        }
      }(jk.d),
      ZH = kk => {
        (0, Yk.useEffect)((() => {
          if (!kk) return;
          const mk = kk();
          let Gk = !1;
          const Qk = () => {
              Gk || (Gk = !0, mk.onEnd())
            },
            hk = dH.claim({
              isActive: () => !Gk,
              onFrame: kk => {
                mk.onFrame(kk, Qk)
              }
            }, Qk),
            ck = void 0 === mk.timeoutMs ? void 0 : window.setTimeout(Qk, mk.timeoutMs),
            xk = kk => {
              "Escape" === kk.key && (kk.preventDefault(), kk.stopPropagation(), Qk())
            };
          return window.addEventListener("keydown", xk, !0), () => {
            Gk = !0, hk(), window.clearTimeout(ck), window.removeEventListener("keydown", xk, !0)
          }
        }), [kk])
      },
      jH = kk => {
        let {
          row: mk,
          capturing: Gk,
          onCapture: Qk,
          holdFillRef: ck,
          onRebind: xk,
          swapped: Hk
        } = kk;
        const {
          t: Jk
        } = (0, hk.F)();
        if ("fixed" === mk.kind) return (0, bk.jsx)(Pc.c, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, bk.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, bk.jsx)("div", {
              className: "ControlName",
              children: Jk(mk.labelKey)
            }), (0, bk.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, bk.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, bk.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, bk.jsx)(Ch, {
                    glyph: "move" === mk.stick ? (0, Zk.t)() : (0, Zk.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: dk
        } = mk, jk = (0, Zk.h)(dk), Mk = (0, Zk.j)(dk), nk = jk !== Mk && (0, Zk.b)(dk, Mk);
        return (0, bk.jsxs)(Pc.c, {
          level: 2,
          surface: "panel",
          className: Kk()("ControlRow PadControlRow", {
            Capturing: Gk
          }),
          children: [(0, bk.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, bk.jsx)("div", {
              className: "ControlName",
              children: Jk(Ax.e[dk])
            }), (0, bk.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Gk && (0, bk.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, bk.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Qk(dk)
                  },
                  children: (0, bk.jsx)(Ch, {
                    glyph: jk
                  })
                }), nk && (0, bk.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Jk("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    xk(dk, Mk)
                  },
                  children: (0, bk.jsx)(Ix.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), Gk && (0, bk.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, bk.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, bk.jsx)("span", {
                    children: Jk("controller:settingsCapturePrompt")
                  }), (0, bk.jsx)("div", {
                    ref: ck,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, bk.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Qk(null)
                  },
                  children: "\xd7"
                })]
              }), Gk && (0, bk.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, bk.jsx)(Vx.d, {
                  text: Jk((0, Zk.b)(dk, (0, Zk.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Vx.e
                  }),
                  glyph: (0, Zk.h)("menuBack")
                })
              })]
            })]
          }), Hk.map((kk => (0, bk.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, bk.jsx)(Vx.d, {
              text: Jk("controller:settingsSwapNotice", {
                action: Jk(Ax.e[kk]),
                button: Vx.e
              }),
              glyph: (0, Zk.h)(kk)
            })
          }, kk))), Gk && (0, bk.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Ax.p}ms`
            }
          })]
        })
      },
      MH = [],
      nH = kk => {
        let {
          layoutSetting: mk
        } = kk;
        const {
          t: Gk
        } = (0, hk.F)(), Qk = (0, Mk.r)();
        (0, nk.C)();
        const ck = (0, Yk.useRef)(null),
          [xk, Hk] = (0, Yk.useState)(null),
          Jk = (0, Yk.useCallback)(((kk, mk) => {
            const Gk = (0, Mk.i)().bindings;
            (0, Zk.B)(kk, mk);
            const Qk = (0, Zk.u)(Gk, kk);
            Hk(Qk.length > 0 ? {
              action: kk,
              swapped: Qk
            } : null)
          }), []),
          [dk, Xk] = ((kk, mk) => {
            const [Gk, Qk] = (0, Yk.useState)(null), hk = (0, Yk.useMemo)((() => Gk ? () => {
              const hk = (0, Zk.h)("menuBack"),
                ck = new Ax.b(hk, (0, Zk.h)("menuConfirm"), (kk => (0, Zk.b)(Gk, kk)));
              return {
                onFrame: (Qk, xk) => {
                  var Hk;
                  const Jk = Qk.frame.timestampMs,
                    dk = ck.update({
                      ...Qk,
                      isDown: kk => (0, ek.G)(Qk.frame.values, kk)
                    }, Jk);
                  null === (Hk = kk.current) || void 0 === Hk || Hk.style.setProperty("width", 100 * ck.getBindHoldProgress(Jk) + "%"), dk && ("bind" === dk.kind ? (jk.d.consumeButton(dk.button), mk(Gk, dk.button)) : jk.d.consumeButton(hk), xk())
                },
                onEnd: () => {
                  Qk(null)
                },
                timeoutMs: Ax.p
              }
            } : null), [Gk, kk, mk]);
            return ZH(hk), [Gk, Qk]
          })(ck, Jk),
          Uk = kk => {
            kk && Hk(null), Xk(kk)
          };
        (0, Yk.useEffect)((() => {
          if (!xk) return;
          const kk = window.setTimeout((() => {
            Hk(null)
          }), Ax.hb);
          return () => {
            window.clearTimeout(kk)
          }
        }), [xk]);
        const gk = !Qk.swapSticks && 0 === Object.keys(Qk.bindings).length;
        return (0, bk.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, bk.jsx)("div", {
            className: "SliderText",
            children: Gk("controller:settingsRemap")
          }), (0, bk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Gk("controller:settingsRemapHint")
          }), (0, bk.jsx)(vx.S, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: gk,
            onClick: () => {
              Uk(null), Hk(null), (0, Zk.D)()
            },
            children: Gk("controller:settingsResetAll")
          }), mk, Ax._.map(((kk, mk) => (0, bk.jsx)(JH.d, {
            title: Gk(kk.titleKey),
            defaultOpen: 0 === mk,
            children: kk.rows.map((kk => (0, bk.jsx)(jH, {
              row: kk,
              capturing: "action" === kk.kind && kk.action === dk,
              onCapture: Uk,
              holdFillRef: ck,
              onRebind: Jk,
              swapped: "action" === kk.kind && (null === xk || void 0 === xk ? void 0 : xk.action) === kk.action ? xk.swapped : MH
            }, "action" === kk.kind ? kk.action : kk.labelKey)))
          }, kk.titleKey)))]
        })
      },
      eH = kk => {
        let {
          deadzone: mk,
          dotRef: Gk,
          labelKey: Qk
        } = kk;
        const {
          t: ck
        } = (0, hk.F)();
        return (0, bk.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, bk.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, bk.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * mk + "%",
                height: 100 * mk + "%"
              }
            }), (0, bk.jsx)("div", {
              ref: Gk,
              className: "ControllerTesterDot"
            })]
          }), (0, bk.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: ck(Qk)
          })]
        })
      },
      XH = (kk, mk, Gk, Qk) => {
        var hk;
        kk && (kk.style.left = 50 + 50 * Math.max(-1, Math.min(1, mk.x)) + "%", kk.style.top = 50 + 50 * Math.max(-1, Math.min(1, mk.y)) + "%", null === (hk = kk.parentElement) || void 0 === hk || hk.classList.toggle("Active", Qk || Math.hypot(mk.x, mk.y) > Gk))
      },
      UH = kk => {
        const mk = {
            deadzone: kk.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Gk = {
            deadzone: kk.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return kk.swapSticks ? {
          left: Gk,
          right: mk
        } : {
          left: mk,
          right: Gk
        }
      },
      gH = () => {
        const {
          t: kk
        } = (0, hk.F)(), mk = (() => {
          const [kk, mk] = (0, Yk.useState)((() => xk.e.getActivePad()));
          return (0, Xh.h)(xk.c, (() => {
            mk(xk.e.getActivePad())
          })), kk
        })(), Gk = UH((0, Mk.r)()), Qk = (0, Yk.useRef)(null), ck = (0, Yk.useRef)(null), Hk = (0, Yk.useRef)([]), Jk = (0, Yk.useRef)(null), dk = (0, Yk.useRef)(null), [nk, Xk] = (kk => {
          const [mk, Gk] = (0, Yk.useState)(!1), Qk = (0, Yk.useMemo)((() => mk ? () => {
            const mk = (0, Zk.h)("menuBack"),
              Qk = new Ax.d;
            return {
              onFrame: (Gk, hk) => {
                var ck;
                const xk = Qk.update({
                  pressed: Gk.wasPressed(mk),
                  held: Gk.isHeld(mk)
                }, Gk.frame.timestampMs);
                null === (ck = kk.current) || void 0 === ck || ck.style.setProperty("width", 100 * xk + "%"), xk >= 1 && (jk.d.consumeButton(mk), hk())
              },
              onEnd: () => {
                Gk(!1)
              }
            }
          } : null), [mk, kk]);
          return ZH(Qk), [mk, Gk]
        })(ck);
        (0, Yk.useEffect)((() => {
          const kk = kk => {
            for (const Gk of ek.U) {
              const mk = (0, ek.o)(Gk),
                Qk = Hk.current[mk];
              if (!Qk) continue;
              const hk = kk.values[mk];
              Qk.classList.toggle("Pressed", hk >= ek.w), (0, ek.J)(mk) && Qk.style.setProperty("--trigger-fill", `${Math.round(100*hk)}%`)
            }
            const mk = UH((0, Mk.i)());
            XH(Jk.current, kk.leftStick, mk.left.deadzone, kk.values[(0, ek.o)("LS")] >= ek.w), XH(dk.current, kk.rightStick, mk.right.deadzone, kk.values[(0, ek.o)("RS")] >= ek.w)
          };
          return mk || kk((0, ek.u)()), xk.e.onFrame(kk)
        }), [mk]), (0, Yk.useEffect)((() => {
          mk || Xk(!1)
        }), [mk, Xk]), (0, Yk.useEffect)((() => {
          var kk;
          nk && (null === (kk = Qk.current) || void 0 === kk || kk.scrollIntoView({
            block: "nearest"
          }))
        }), [nk]);
        const Uk = Ax.X.find((kk => kk.value === (null === mk || void 0 === mk ? void 0 : mk.family)));
        return (0, bk.jsxs)("div", {
          ref: Qk,
          className: Kk()("SettingBox ControllerTester", {
            Testing: nk
          }),
          children: [(0, bk.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, bk.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [mk && (0, bk.jsx)("div", {
                children: kk("controller:settingsTesterFamily", {
                  family: Uk ? kk(Uk.labelKey) : mk.family
                })
              }), mk && (0, bk.jsx)("div", {
                className: "ControllerTesterPadId",
                children: mk.id
              }), !mk && (0, bk.jsx)("div", {
                children: kk("controller:settingsTesterNoPad")
              })]
            }), (mk || nk) && (0, bk.jsx)(vx.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Xk(!nk)
              },
              children: kk(nk ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), mk && !nk && (0, bk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsTesterHint")
          }), nk && (0, bk.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, bk.jsx)(Vx.d, {
              text: kk("controller:settingsTesterTesting", {
                button: Vx.e
              }),
              glyph: (0, Zk.h)("menuBack")
            }), (0, bk.jsx)("div", {
              ref: ck,
              className: "ControllerTesterExitFill"
            })]
          }), (0, bk.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, bk.jsx)(eH, {
              deadzone: Gk.left.deadzone,
              dotRef: Jk,
              labelKey: Gk.left.labelKey
            }), (0, bk.jsx)("div", {
              className: "ControllerTesterButtons",
              children: ek.U.map((kk => {
                const Gk = (0, ek.o)(kk);
                return (0, bk.jsx)(Pc.c, {
                  level: 2,
                  ref: kk => {
                    Hk.current[Gk] = kk
                  },
                  className: (0, ek.J)(Gk) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, bk.jsx)(Ch, {
                    glyph: kk,
                    family: null === mk || void 0 === mk ? void 0 : mk.family
                  })
                }, kk)
              }))
            }), (0, bk.jsx)(eH, {
              deadzone: Gk.right.deadzone,
              dotRef: dk,
              labelKey: Gk.right.labelKey
            })]
          })]
        })
      },
      lH = (0, Yk.memo)((function() {
        const {
          t: kk
        } = (0, hk.F)(), mk = (0, Mk.r)(), [Gk, Qk] = (0, Yk.useState)(!1);
        return (0, Yk.useEffect)((() => {
          if (!Gk) return;
          const kk = window.setTimeout((() => {
            Qk(!1)
          }), Ax.hb);
          return () => {
            window.clearTimeout(kk)
          }
        }), [Gk]), (0, bk.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, bk.jsx)(yx, {
            text: kk("controller:settingsLook")
          }), (0, bk.jsx)(fx, {
            settingKey: "lookSensitivityX",
            label: kk("controller:settingsLookSensitivityX"),
            range: Ax.ab,
            format: Ax.J
          }), (0, bk.jsx)(fx, {
            settingKey: "lookSensitivityY",
            label: kk("controller:settingsLookSensitivityY"),
            range: Ax.ab,
            format: Ax.J
          }), (0, bk.jsx)(fx, {
            settingKey: "aimLookSensitivity",
            label: kk("controller:settingsAimLookSensitivity"),
            range: Ax.h,
            format: Ax.J
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsLookCurve"),
            hint: kk("controller:settingsLookCurveHint"),
            options: Ax.U,
            value: mk.lookCurve,
            onChange: kk => {
              (0, Mk.p)({
                lookCurve: kk
              })
            }
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsInvertLookX"),
            checked: mk.invertLookX,
            onClick: kk => {
              (0, Mk.p)({
                invertLookX: kk
              })
            }
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsInvertLookY"),
            checked: mk.invertLookY,
            onClick: kk => {
              (0, Mk.p)({
                invertLookY: kk
              })
            }
          }), (0, bk.jsx)(fx, {
            settingKey: "lookDeadzone",
            label: kk("controller:settingsLookDeadzone"),
            range: Ax.w,
            format: Ax.C
          }), (0, bk.jsx)(cH, {}), (0, bk.jsx)(yx, {
            text: kk("controller:settingsMovement")
          }), (0, bk.jsx)(fx, {
            settingKey: "moveDeadzone",
            label: kk("controller:settingsMoveDeadzone"),
            range: Ax.w,
            format: Ax.C
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsAutoSprint"),
            checked: mk.autoSprint,
            onClick: kk => {
              (0, Mk.p)({
                autoSprint: kk
              })
            },
            circleInfoText: kk("controller:settingsAutoSprintInfo")
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsSneak"),
            options: Ax.db,
            value: mk.sneakMode,
            onChange: kk => {
              (0, Mk.p)({
                sneakMode: kk
              })
            }
          }), (0, bk.jsx)(yx, {
            text: kk("controller:settingsButtons")
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsPromptFamily"),
            options: Ax.X,
            value: mk.promptFamily,
            onChange: kk => {
              (0, Mk.p)({
                promptFamily: kk
              })
            }
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsHideButtonHints"),
            checked: mk.hideButtonHints,
            onClick: kk => {
              (0, Mk.p)({
                hideButtonHints: kk
              })
            }
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsVibration"),
            checked: mk.vibration,
            onClick: kk => {
              (0, Mk.p)({
                vibration: kk
              }), kk && ch("preview")
            }
          }), (0, bk.jsx)(fx, {
            settingKey: "cursorSpeed",
            label: kk("controller:settingsCursorSpeed"),
            range: Ax.u,
            format: Ax.J
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsCursorMagnetism"),
            checked: mk.cursorMagnetism,
            onClick: kk => {
              (0, Mk.p)({
                cursorMagnetism: kk
              })
            }
          }), (0, bk.jsx)(Wx.b, {
            label: kk("controller:settingsMenuBackToCategories"),
            checked: mk.menuBackToCategories,
            onClick: kk => {
              (0, Mk.p)({
                menuBackToCategories: kk
              })
            }
          }), (0, bk.jsx)(nH, {
            layoutSetting: (0, bk.jsxs)(bk.Fragment, {
              children: [Zk.f.map((Gk => (0, bk.jsx)(Wx.b, {
                label: kk(Ax.O[Gk]),
                checked: (0, Zk.z)(Gk, mk),
                onClick: kk => {
                  Qk(!(0, Zk.J)(Gk, kk))
                }
              }, Gk))), Gk && (0, bk.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: kk("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, bk.jsx)(HH, {}), (0, bk.jsx)(yx, {
            text: kk("controller:settingsAlternatives")
          }), (0, bk.jsx)("div", {
            className: "ControllerSettingsHint",
            children: kk("controller:settingsAlternativesHint")
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsMenuNavigation"),
            hint: kk("controller:settingsMenuNavigationHint"),
            options: Ax.V,
            value: mk.menuNavigation,
            onChange: kk => {
              (0, Mk.p)({
                menuNavigation: kk
              })
            }
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsInventoryNavigation"),
            hint: kk("controller:settingsInventoryNavigationHint"),
            options: Ax.N,
            value: mk.inventoryNavigation,
            onChange: kk => {
              (0, Mk.p)({
                inventoryNavigation: kk
              })
            }
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsQuickChat"),
            hint: kk("controller:settingsQuickChatHint"),
            options: Ax.Y,
            value: mk.quickChat,
            onChange: kk => {
              (0, Mk.p)({
                quickChat: kk
              })
            }
          }), (0, bk.jsx)(Fx, {
            label: kk("controller:settingsLeaderboardButton"),
            hint: kk("controller:settingsLeaderboardButtonHint"),
            options: Ax.R,
            value: mk.leaderboardButton,
            onChange: kk => {
              (0, Mk.p)({
                leaderboardButton: kk
              })
            }
          }), (0, bk.jsx)(yx, {
            text: kk("controller:settingsTester")
          }), (0, bk.jsx)(gH, {})]
        })
      }));
    (0, hk.c)(Qk);
    for (const RH of (0, ck.v)()) RH.connected ? xk.e.handleConnectionEvent(RH) : xk.e.handleDisconnectionEvent(RH);
    const pH = () => null !== xk.e.getActivePad(),
      qH = () => xG.getState(),
      CH = () => xG.isSteppingSlots(),
      oH = (kk, mk) => {
        const Gk = rQ.getFocused();
        rQ.isActive() && Gk && kk.contains(Gk) && rQ.setFocus(mk, {
          scroll: !1
        })
      }
  },
  12195: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      f: () => dk
    });
    var Qk = Gk(1868),
      hk = Gk(1865);
    const ck = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      xk = "28de",
      Hk = new Set(["1205"]),
      Jk = (kk, mk) => {
        const Gk = (0, Qk.d)(kk);
        if ((null === Gk || void 0 === Gk ? void 0 : Gk.vendor) === xk) return Hk.has(Gk.product) ? "steamdeck" : "xbox";
        if (Gk && ck[Gk.vendor]) return ck[Gk.vendor];
        if ((0, hk.e)(kk)) return "nintendo";
        const Jk = `${kk} ${null!==mk&&void 0!==mk?mk:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Jk) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Jk) ? "nintendo" : /steam deck/.test(Jk) ? "steamdeck" : "xbox"
      },
      dk = kk => {
        var mk;
        return (null === (mk = (0, Qk.d)(kk)) || void 0 === mk ? void 0 : mk.vendor) === xk
      }
  },
  12247: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk,
      e: () => Hk
    });
    var Qk = Gk(12190);
    const hk = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      ck = new Set(["capture", "gameplay"]),
      xk = ["Up", "Down", "Left", "Right"],
      Hk = kk => xk.includes(kk),
      Jk = .25;
    const dk = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(Qk.S).fill(!1), this.previousHeld = new Array(Qk.S).fill(!1), this.consumedButtons = new Array(Qk.S).fill(!1), this.suppressedReleases = new Array(Qk.S).fill(!1), this.wakeOwned = new Array(Qk.S).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, Qk.u)()
      }
      register(kk) {
        return this.consumers.has(kk.name) && console.warn(`Controller consumer "${kk.name}" registered twice; the newer one replaces it.`), this.consumers.set(kk.name, kk), () => {
          var mk;
          this.consumers.get(kk.name) === kk && (this.activeName === kk.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (mk = this.peek) || void 0 === mk ? void 0 : mk.over) === kk.name && (this.peek = null), this.consumers.delete(kk.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(kk) {
        return this.held[(0, Qk.o)(kk)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(Qk.S).fill(!1), this.previousHeld = new Array(Qk.S).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, Qk.u)()
      }
      dispatch(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = kk, this.previousHeld = this.held, this.held = (0, Qk.s)(kk.values, this.previousHeld);
        for (let ck = 0; ck < Qk.S; ck++) this.suppressedReleases[ck] = !this.held[ck] && this.consumedButtons[ck], this.held[ck] || (this.consumedButtons[ck] = !1), this.wakeOwned[ck] && (this.held[ck] ? (this.consumedButtons[ck] = !0, this.wakeOwned[ck] = !1) : kk.values[ck] < Qk.Q && (this.wakeOwned[ck] = !1));
        Math.hypot(kk.leftStick.x, kk.leftStick.y) < Jk && (this.leftStickConsumed = !1), Math.hypot(kk.rightStick.x, kk.rightStick.y) < Jk && (this.rightStickConsumed = !1);
        const hk = this.pickActive();
        if ((null === hk || void 0 === hk ? void 0 : hk.name) !== this.activeName) {
          var xk, Hk, dk, Zk, jk, Mk;
          const kk = this.activeName,
            mk = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Gk = null !== (xk = null === hk || void 0 === hk || null === (Hk = hk.peek) || void 0 === Hk ? void 0 : Hk.call(hk)) && void 0 !== xk ? xk : null,
            ck = null === kk && !!Gk && !(null === (dk = this.consumers.get(Gk.over)) || void 0 === dk || !dk.onPeekFrame),
            Jk = Gk && (Gk.over === kk || ck) ? Gk : null,
            nk = null !== this.peek && this.peek.over === (null === hk || void 0 === hk ? void 0 : hk.name) ? this.peek : null;
          this.deactivateCurrent(null !== Jk, null !== nk), this.activeName = null !== (Zk = null === hk || void 0 === hk ? void 0 : hk.name) && void 0 !== Zk ? Zk : null, null === kk || this.handOffPending || this.consumeAllHeld();
          const ek = null === (jk = null !== Jk && void 0 !== Jk ? Jk : nk) || void 0 === jk ? void 0 : jk.stick;
          "left" === ek && mk.left ? this.leftStickConsumed = !1 : "right" === ek && mk.right && (this.rightStickConsumed = !1), this.peek = Jk, hk || null === kk ? hk && (null === (Mk = this.idleResume) || void 0 === Mk ? void 0 : Mk.name) === hk.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: kk,
            left: mk.left && this.leftStickConsumed,
            right: mk.right && this.rightStickConsumed
          }, hk && (this.idleResume = null);
          for (let hk = 0; hk < Qk.S; hk++) this.previousHeld[hk] && !this.held[hk] && (this.suppressedReleases[hk] = !0)
        }
        var nk, ek;
        (this.handOffPending = !1, hk) && (Gk && !ck.has(hk.name) && this.consumeWakePress(hk), hk.onFrame(this.buildInput(kk, mk, Gk)), this.peek && (null === (nk = this.consumers.get(this.peek.over)) || void 0 === nk || null === (ek = nk.onPeekFrame) || void 0 === ek || ek.call(nk, this.buildInput(kk, mk, !1, this.peek.stick))))
      }
      consumeWakePress(kk) {
        for (let hk = 0; hk < Qk.S; hk++) {
          var mk, Gk;
          const ck = Qk.U[hk];
          (null !== (mk = null === (Gk = kk.wakePressActs) || void 0 === Gk ? void 0 : Gk.call(kk, ck)) && void 0 !== mk ? mk : xk.includes(ck)) || (this.held[hk] ? this.consumedButtons[hk] = !0 : this.lastFrame.values[hk] >= Qk.N && (this.wakeOwned[hk] = !0))
        }
      }
      pickActive() {
        for (const kk of hk) {
          const mk = this.consumers.get(kk);
          if (mk && mk.isActive()) return mk
        }
        return null
      }
      deactivateCurrent() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Gk, Qk, hk, ck;
        this.activeName && (null === (Gk = this.consumers.get(this.activeName)) || void 0 === Gk || null === (Qk = Gk.onDeactivate) || void 0 === Qk || Qk.call(Gk, kk));
        this.peek && !mk && (null === (hk = this.consumers.get(this.peek.over)) || void 0 === hk || null === (ck = hk.onDeactivate) || void 0 === ck || ck.call(hk, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let hk = 0; hk < Qk.S; hk++) this.held[hk] && (this.consumedButtons[hk] = !0);
        const {
          leftStick: mk,
          rightStick: Gk
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== kk && (this.leftStickConsumed || Math.hypot(mk.x, mk.y) >= Jk), this.rightStickConsumed = "right" !== kk && (this.rightStickConsumed || Math.hypot(Gk.x, Gk.y) >= Jk)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(kk) {
        const mk = (0, Qk.o)(kk);
        this.held[mk] && (this.consumedButtons[mk] = !0)
      }
      buildInput(kk, mk, Gk, hk) {
        const ck = this.held,
          xk = this.previousHeld,
          Hk = hk ? new Array(Qk.S).fill(!0) : [...this.consumedButtons],
          Jk = hk ? Hk : [...this.suppressedReleases],
          dk = !this.leftStickConsumed && (!hk || "left" === hk),
          Zk = !this.rightStickConsumed && (!hk || "right" === hk);
        return {
          frame: kk,
          dtMs: mk,
          isHeld: kk => {
            const mk = (0, Qk.o)(kk);
            return ck[mk] && !Hk[mk]
          },
          wasPressed: kk => {
            const mk = (0, Qk.o)(kk);
            return ck[mk] && !xk[mk] && !Hk[mk]
          },
          wasReleased: kk => {
            const mk = (0, Qk.o)(kk);
            return !ck[mk] && xk[mk] && !Jk[mk]
          },
          value: mk => {
            const Gk = (0, Qk.o)(mk);
            return Hk[Gk] ? 0 : kk.values[Gk]
          },
          leftStick: dk ? kk.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Zk ? kk.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Gk
        }
      }
    }
  },
  12231: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Mk.i,
      e: () => Mk.k,
      i: () => Tk,
      m: () => vk,
      p: () => Sk,
      r: () => uk
    });
    var Qk = Gk(68),
      hk = Gk(1055),
      ck = Gk(27),
      xk = Gk(1905),
      Hk = Gk(39),
      Jk = Gk(12234),
      dk = Gk(12190),
      Zk = Gk(12224),
      jk = Gk(12186),
      Mk = Gk(2573),
      nk = Gk(12237);
    const ek = {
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
      Xk = "controllerSettings",
      Uk = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      gk = ["auto", ...Jk.d],
      lk = kk => mk => "number" === typeof mk && Number.isFinite(mk) ? (0, nk.t)(mk, kk) : void 0,
      pk = kk => "boolean" === typeof kk ? kk : void 0,
      qk = kk => mk => (0, hk.k)(kk, mk) ? mk : void 0,
      Ck = {
        lookSensitivityX: lk(nk.ab),
        lookSensitivityY: lk(nk.ab),
        aimLookSensitivity: lk(nk.h),
        invertLookX: pk,
        invertLookY: pk,
        lookCurve: qk(dk.K),
        lookDeadzone: lk(nk.w),
        moveDeadzone: lk(nk.w),
        swapSticks: pk,
        autoSprint: pk,
        sneakMode: qk(["toggle", "hold"]),
        tapHoldTime: qk(["short", "medium", "long"]),
        attackMode: qk(["hold", "toggle"]),
        promptFamily: qk(gk),
        hideButtonHints: pk,
        vibration: pk,
        cursorSpeed: lk(nk.u),
        cursorMagnetism: pk,
        buttonRepeat: qk(dk.q),
        largePointer: pk,
        menuBackToCategories: pk,
        swapConfirmBack: pk,
        menuNavigation: qk(["hybrid", "focus", "cursor"]),
        inventoryNavigation: qk(["hybrid", "slot", "cursor"]),
        quickChat: qk(["wheel", "off"]),
        leaderboardButton: qk(["shop", "leaderboard"]),
        gyroAiming: pk,
        gyroSensitivity: lk(nk.M),
        gyroActivation: qk(["always", "aiming", "button"]),
        gyroButton: qk(dk.U),
        emoteButton: qk(["tapHold", "wheel"])
      },
      Rk = [{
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
      Pk = kk => {
        const mk = {};
        if ("object" !== typeof kk || null === kk) return mk;
        for (const [Gk, Qk] of Object.entries(kk)) Object.prototype.hasOwnProperty.call(Zk.j, Gk) && (0, hk.k)(dk.U, Qk) && (mk[Gk] = Qk);
        return mk
      },
      Lk = kk => {
        const mk = {};
        for (const Gk of Object.keys(ek))("bindings" === Gk ? Object.keys(kk.bindings).length > 0 : kk[Gk] !== ek[Gk]) && (mk[Gk] = kk[Gk]);
        0 !== Object.keys(mk).length ? Hk.j.setItem(Xk, mk) : Hk.j.removeItem(Xk)
      };
    let ik = (() => {
        const kk = Hk.j.getItem(Xk),
          mk = (kk => {
            const mk = "object" === typeof kk && null !== kk ? kk : {},
              Gk = {
                ...ek,
                bindings: Pk(mk.bindings)
              };
            for (const hk of Object.keys(Ck)) {
              const kk = Ck[hk](mk[hk]);
              void 0 !== kk && (Gk[hk] = kk)
            }
            const Qk = Object.keys(mk).filter((kk => !!Object.prototype.hasOwnProperty.call(ek, kk) && ("bindings" === kk ? "object" !== typeof mk.bindings || null === mk.bindings || Object.keys(mk.bindings).length !== Object.keys(Gk.bindings).length : Gk[kk] !== mk[kk])));
            return Qk.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Qk.join(", ")}`), Gk
          })(kk);
        return null !== kk && void 0 !== kk && Lk(mk), mk
      })(),
      Ik = {
        ...ik,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const kk = {},
            mk = new URLSearchParams(window.location.search);
          for (const {
              param: Gk,
              key: Qk
            }
            of Rk) {
            const hk = Ck[Qk](mk.get(Gk));
            void 0 !== hk && (kk[Qk] = hk)
          }
          return kk
        })()
      };
    const Tk = () => Ik,
      vk = () => {
        var kk, mk;
        const Gk = Tk().promptFamily;
        return "auto" !== Gk ? Gk : null !== (kk = null === (mk = jk.e.getActivePad()) || void 0 === mk ? void 0 : mk.family) && void 0 !== kk ? kk : "xbox"
      },
      Sk = kk => {
        const mk = Ik;
        ik = {
          ...ik,
          ...kk
        }, Lk(ik), Ik = {
          ...Ik,
          ...kk
        }, (kk => {
          ck.l.Ij(Mk.k, Ik), Uk.some((mk => kk[mk] !== Ik[mk])) && ck.l.Ij(Mk.i, Ik)
        })(mk)
      },
      uk = () => {
        const [kk, mk] = (0, Qk.useState)(Ik);
        return (0, xk.h)(Mk.k, mk), kk
      }
  },
  12696: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk
    });
    const Qk = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      hk = kk => Qk.has(kk)
  },
  12186: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => jk.e,
      e: () => Xk
    });
    var Qk = Gk(12190),
      hk = Gk(12195),
      ck = Gk(12203),
      xk = Gk(12206),
      Hk = Gk(1852),
      Jk = Gk(1883),
      dk = Gk(1865),
      Zk = Gk(12208),
      jk = Gk(2573);
    const Mk = ck.e.max,
      nk = kk => {
        const mk = new Array(Qk.S).fill(0);
        for (let Gk = 0; Gk < Qk.S && Gk < kk.buttons.length; Gk++) {
          const hk = kk.buttons[Gk];
          mk[Gk] = hk.pressed && !(0, Qk.J)(Gk) ? Math.max(hk.value, Qk.w) : hk.value
        }
        return mk
      },
      ek = (kk, mk) => {
        var Gk, Qk;
        return {
          x: null !== (Gk = kk.axes[mk]) && void 0 !== Gk ? Gk : 0,
          y: null !== (Qk = kk.axes[mk + 1]) && void 0 !== Qk ? Qk : 0
        }
      };
    const Xk = new class {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xk.c;
        this.readGamepads = kk, this.requireTrustedPads = mk, this.nativeReader = Gk, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, Hk.d)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = kk => {
          kk.isTrusted && this.trustedIndices.add(kk.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = kk => {
          this.trustedIndices.delete(kk.gamepad.index)
        }, this.kM = kk => {
          if (this.rafId = 0, !this.running) return;
          const mk = 0 === this.lastTimestampMs ? 16 : Math.min(100, kk - this.lastTimestampMs);
          this.lastTimestampMs = kk;
          try {
            this.poll(kk, mk)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.kM))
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
      onFrame(kk) {
        return this.frameListeners.add(kk), () => {
          this.frameListeners.delete(kk)
        }
      }
      onActivePadChanged(kk) {
        return this.connectionListeners.add(kk), () => {
          this.connectionListeners.delete(kk)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(kk) {
        return this.connectedListeners.add(kk), () => {
          this.connectedListeners.delete(kk)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const kk = this.readPads()[this.activeInfo.index],
          mk = kk ? this.readPad(kk) : null;
        return mk && mk.id === this.activeInfo.id ? kk : null
      }
      poll(kk, mk) {
        var Gk, hk;
        const xk = this.readPads();
        let Hk = null,
          Jk = !1;
        const dk = [],
          Zk = Math.max(xk.length, this.slots.length);
        for (let pk = 0; pk < Zk; pk++) {
          var jk;
          const mk = pk < xk.length ? xk[pk] : null,
            Gk = mk ? this.readPad(mk) : null;
          if (!Gk || !Gk.connected || !this.isUsable(Gk)) {
            this.slots[pk] = null;
            continue
          }
          let hk = this.slots[pk];
          hk && hk.id === Gk.id || (hk = {
            id: Gk.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new ck.d,
            rightRest: new ck.d
          }, this.slots[pk] = hk);
          const Zk = ek(Gk, 0),
            Xk = ek(Gk, 2),
            Uk = "standard" === Gk.mapping ? 0 : ck.j,
            gk = null === hk.lastPollMs ? 0 : Math.min(Math.max(0, kk - hk.lastPollMs), ck.h);
          hk.lastPollMs = kk, hk.leftInBandMs = Math.hypot(Zk.x, Zk.y) < Mk ? null === hk.leftInBandMs ? 0 : hk.leftInBandMs + gk : null, hk.rightInBandMs = Math.hypot(Xk.x, Xk.y) < Mk ? null === hk.rightInBandMs ? 0 : hk.rightInBandMs + gk : null, !hk.leftSettled && null !== hk.leftInBandMs && hk.leftInBandMs >= Uk && (hk.leftSettled = !0), !hk.rightSettled && null !== hk.rightInBandMs && hk.rightInBandMs >= Uk && (hk.rightSettled = !0), hk.leftRest.observe(Zk, kk), hk.rightRest.observe(Xk, kk);
          const lk = nk(Gk),
            qk = (0, Qk.s)(lk, hk.held),
            Ck = hk.held,
            Rk = qk.map(((kk, mk) => kk && !Ck[mk]));
          hk.held = qk;
          const Pk = {
            pad: Gk,
            slot: hk,
            values: lk
          };
          pk === (null === (jk = this.activeInfo) || void 0 === jk ? void 0 : jk.index) && Gk.id === this.activeInfo.id ? (Hk = Pk, Jk = Rk.includes(!0)) : Rk.includes(!0) && dk.push({
            polled: Pk,
            rose: Rk
          })
        }
        const Xk = this.slots.some((kk => null !== kk));
        if (Xk !== this.anyPadConnected) {
          this.anyPadConnected = Xk;
          for (const kk of this.connectedListeners) kk()
        }
        const Uk = null !== (Gk = null === (hk = Hk) || void 0 === hk ? void 0 : hk.slot.held) && void 0 !== Gk ? Gk : [],
          gk = Jk ? void 0 : dk.find((kk => {
            let {
              rose: mk
            } = kk;
            return mk.some(((kk, mk) => kk && !Uk[mk]))
          }));
        if (gk ? (Hk = gk.polled, this.setActive(gk.polled.pad)) : this.activeInfo && !Hk && this.setActive(null), !Hk || !this.activeInfo) return;
        const lk = ((kk, mk) => {
          let {
            pad: Gk,
            slot: hk,
            values: ck
          } = kk;
          const xk = (0, Qk.u)(mk);
          return xk.values = ck, hk.leftSettled && (xk.leftStick = hk.leftRest.apply(ek(Gk, 0))), hk.rightSettled && (xk.rightStick = hk.rightRest.apply(ek(Gk, 2))), xk
        })(Hk, kk);
        for (const Qk of this.frameListeners) Qk(lk, mk, this.activeInfo)
      }
      readPad(kk) {
        const mk = this.readSnapshot(kk);
        return mk && (0, dk.g)(mk) ? (0, Zk.b)(mk) : mk
      }
      readSnapshot(kk) {
        if (this.nativeReader) try {
          return this.nativeReader(kk)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, xk.e)(kk)
      }
      isUsable(kk) {
        if ((0, Hk.h)(kk.id)) return !1;
        const mk = !this.requireTrustedPads || this.trustedIndices.has(kk.index);
        return (0, Hk.c)(kk, this.androidChromium) ? mk : (this.warnedNonStandardIds.has(kk.id) || (this.warnedNonStandardIds.add(kk.id), console.warn(`Controller "${kk.id}" has no standard button mapping, so it is ignored.`)), mk && (0, Jk.d)(kk), !1)
      }
      setActive(kk) {
        this.activeInfo = kk ? {
          index: kk.index,
          id: kk.id,
          family: (0, hk.c)(kk.id, kk.vendorName)
        } : null;
        for (const mk of this.connectionListeners) mk(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (kk) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", kk)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kM))
      }
    }(xk.d, !0);
    Xk.listenForConnections()
  },
  12708: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk
    });
    const Qk = {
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
  12822: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      d: () => Hk
    });
    var Qk = Gk(27),
      hk = Gk(12812);
    let ck = !1;
    const xk = () => ck,
      Hk = kk => {
        kk !== ck && (ck = kk, Qk.l.Ij(hk.j, ck))
      }
  },
  12816: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => Jk
    });
    var Qk = Gk(27),
      hk = Gk(12812);
    let ck = null,
      xk = 0;
    const Hk = () => ck,
      Jk = kk => {
        null === kk && null === ck || (ck = null === kk ? null : {
          id: ++xk,
          holdMs: kk
        }, Qk.l.Ij(hk.k, ck))
      }
  },
  12831: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk,
      h: () => Hk
    });
    var Qk = Gk(27),
      hk = Gk(12812);
    let ck = !1;
    const xk = () => ck,
      Hk = kk => {
        kk !== ck && (ck = kk, Qk.l.Ij(hk.n, ck))
      }
  },
  12943: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => Hk
    });
    var Qk = Gk(27),
      hk = Gk(12812);
    let ck = !1;
    const xk = () => ck,
      Hk = kk => {
        kk !== ck && (ck = kk, Qk.l.Ij(hk.q, ck))
      }
  },
  12760: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    class Qk {
      constructor() {
        this.downAtMs = null
      }
      update(kk, mk, Gk, Qk) {
        if (kk) return this.downAtMs = Gk, null;
        if (null === this.downAtMs) return null;
        const hk = Gk - this.downAtMs >= Qk;
        return mk ? hk ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, hk ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12258: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      f: () => Mk,
      g: () => Hk,
      k: () => pk,
      l: () => lk
    });
    var Qk = Gk(39),
      hk = Gk(12234),
      ck = Gk(12190);
    const xk = (() => {
        try {
          return Gk(12263)
        } catch {
          return null
        }
      })(),
      Hk = [...ck.U, "LeftStick", "RightStick"],
      Jk = new Map,
      dk = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Zk = (new Set(Object.values(dk)), {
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
      jk = (kk, mk) => {
        var Gk, Qk;
        return null !== (Gk = null === (Qk = Zk[dk[kk]]) || void 0 === Qk ? void 0 : Qk[mk]) && void 0 !== Gk ? Gk : 1
      },
      Mk = (kk, mk) => {
        const Gk = `./${dk[kk]}/${mk}.svg`;
        let Qk = Jk.get(Gk);
        return void 0 === Qk && (Qk = xk ? xk(Gk) : "", Jk.set(Gk, Qk)), Qk
      },
      nk = new Set,
      ek = [],
      Xk = kk => {
        if (!nk.has(kk)) {
          nk.add(kk);
          for (const mk of Hk) {
            const Gk = Mk(kk, mk);
            if (Gk) {
              const kk = new Image;
              kk.crossOrigin = "anonymous", kk.src = Gk, ek.push(kk)
            }
          }
        }
      },
      Uk = "controllerGlyphFamily";
    let gk = null;
    const lk = kk => {
        kk !== gk && (gk = kk, Qk.j.setItem(Uk, kk), Xk(kk))
      },
      pk = () => {
        const kk = Qk.j.getItem(Uk);
        (0, hk.h)(kk) && kk !== gk && (gk = kk, Xk(kk))
      }
  },
  12970: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Kk,
      d: () => bk
    });
    var Qk = Gk(68),
      hk = Gk(27),
      ck = Gk(1905),
      xk = Gk(12215),
      Hk = Gk(12186),
      Jk = Gk(12247),
      dk = Gk(12231);
    const Zk = {
        x: 0,
        y: 0,
        z: 0
      },
      jk = Math.PI / 180,
      Mk = kk => Math.hypot(kk.x, kk.y, kk.z),
      nk = (kk, mk) => ({
        x: kk.x * mk,
        y: kk.y * mk,
        z: kk.z * mk
      }),
      ek = (kk, mk) => ({
        x: kk.x + mk.x,
        y: kk.y + mk.y,
        z: kk.z + mk.z
      }),
      Xk = (kk, mk) => ({
        x: kk.x - mk.x,
        y: kk.y - mk.y,
        z: kk.z - mk.z
      }),
      Uk = kk => {
        const mk = Mk(kk);
        return 0 === mk ? Zk : nk(kk, 1 / mk)
      },
      gk = kk => ({
        min: {
          ...kk
        },
        max: {
          ...kk
        }
      }),
      lk = (kk, mk) => ({
        min: {
          x: Math.min(kk.min.x, mk.x),
          y: Math.min(kk.min.y, mk.y),
          z: Math.min(kk.min.z, mk.z)
        },
        max: {
          x: Math.max(kk.max.x, mk.x),
          y: Math.max(kk.max.y, mk.y),
          z: Math.max(kk.max.z, mk.z)
        }
      }),
      pk = (kk, mk) => kk.max.x - kk.min.x <= mk && kk.max.y - kk.min.y <= mk && kk.max.z - kk.min.z <= mk;
    class qk {
      constructor() {
        this.bias = Zk, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Zk, this.windowSec = 0
      }
      update(kk) {
        const mk = this.gyroRange ? lk(this.gyroRange, kk.gyro) : gk(kk.gyro),
          Gk = kk.accel ? this.accelRange ? lk(this.accelRange, kk.accel) : gk(kk.accel) : null;
        if (!pk(mk, 1) || Gk && !pk(Gk, .01)) return void this.restartWindow(kk);
        if (this.gyroRange = mk, this.accelRange = Gk, this.sum = ek(this.sum, nk(kk.gyro, kk.dtSec)), this.windowSec += kk.dtSec, this.windowSec < 1) return;
        const Qk = nk(this.sum, 1 / this.windowSec);
        if (Mk(Qk) > 5) return;
        const hk = Xk(Qk, this.bias);
        let ck = 0;
        !this.calibrated || this.windowSec >= 3 ? ck = 1 : Mk(hk) <= 1 && (ck = Math.min(1, kk.dtSec / 1)), this.bias = ek(this.bias, nk(hk, ck)), this.calibrated = this.calibrated || ck > 0
      }
      correct(kk) {
        return Xk(kk, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Zk, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Zk, this.windowSec = 0
      }
      restartWindow(kk) {
        this.gyroRange = gk(kk.gyro), this.accelRange = kk.accel ? gk(kk.accel) : null, this.sum = Zk, this.windowSec = 0
      }
    }
    class Ck {
      constructor() {
        this.down = null
      }
      update(kk, mk, Gk) {
        const Qk = Uk(nk(mk, -1));
        if (!this.down) return this.down = Qk, Qk;
        const hk = nk(kk, jk * Gk),
          ck = this.down,
          xk = {
            x: ck.x - (hk.y * ck.z - hk.z * ck.y),
            y: ck.y - (hk.z * ck.x - hk.x * ck.z),
            z: ck.z - (hk.x * ck.y - hk.y * ck.x)
          },
          Hk = 0 === Mk(Qk) ? 0 : Math.min(1, Gk / .25);
        var Jk, dk;
        return this.down = Uk((dk = Hk, ek(Jk = xk, nk(Xk(Qk, Jk), dk)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Rk {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(kk, mk, Gk) {
        const Qk = Math.hypot(kk, mk),
          hk = Math.max(0, Math.min(1, (Qk - 2) / 2)),
          ck = {
            yaw: kk * (1 - hk),
            pitch: mk * (1 - hk),
            dtSec: Gk
          };
        for (this.entries.push(ck), this.windowSec += Gk; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let xk = 0,
          Hk = 0;
        for (const dk of this.entries) xk += dk.yaw * dk.dtSec, Hk += dk.pitch * dk.dtSec;
        const Jk = this.windowSec > 0 ? {
          yaw: xk / this.windowSec,
          pitch: Hk / this.windowSec
        } : {
          yaw: ck.yaw,
          pitch: ck.pitch
        };
        return {
          yaw: kk * hk + Jk.yaw,
          pitch: mk * hk + Jk.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Pk {
      constructor() {
        this.calibrator = new qk, this.gravity = new Ck, this.smoother = new Rk
      }
      process(kk, mk, Gk) {
        const Qk = Math.max(0, Math.min(.05, mk));
        this.calibrator.update({
          ...kk,
          dtSec: Qk
        });
        const hk = this.calibrator.correct(kk.gyro);
        let ck = hk.y;
        "player" === Gk && kk.accel && (ck = ((kk, mk) => {
          const Gk = kk.y * mk.y + kk.z * mk.z;
          return -Math.sign(Gk) * Math.min(1.41 * Math.abs(Gk), Math.hypot(kk.y, kk.z))
        })(hk, this.gravity.update(hk, kk.accel, Qk)));
        const xk = this.smoother.apply(ck, hk.x, Qk),
          Hk = ((kk, mk) => {
            const Gk = Math.hypot(kk, mk);
            if (Gk >= 1) return {
              yaw: kk,
              pitch: mk
            };
            const Qk = Gk / 1;
            return {
              yaw: kk * Qk,
              pitch: mk * Qk
            }
          })(xk.yaw, xk.pitch);
        return {
          yawDeg: Hk.yaw * Qk,
          pitchDeg: Hk.pitch * Qk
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
    const Lk = (kk, mk) => {
      var Gk, Qk, hk;
      const ck = mk * jk,
        xk = null !== (Gk = kk.beta) && void 0 !== Gk ? Gk : 0,
        Hk = null !== (Qk = kk.gamma) && void 0 !== Qk ? Qk : 0;
      return {
        x: xk * Math.cos(ck) - Hk * Math.sin(ck),
        y: xk * Math.sin(ck) + Hk * Math.cos(ck),
        z: null !== (hk = kk.alpha) && void 0 !== hk ? hk : 0
      }
    };
    var ik = Gk(12974);
    class Ik {
      constructor(kk, mk, Gk) {
        this.hid = kk, this.sink = mk, this.onControllersChanged = Gk, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = kk => {
          this.openController(kk.device).catch((kk => {
            console.warn("Could not open motion controller", kk)
          }))
        }, this.onDisconnect = kk => {
          this.opening.has(kk.device) && this.disconnectedWhileOpening.add(kk.device);
          const mk = this.controllers.get(kk.device);
          mk && (this.forget(mk), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const kk = await this.hid.getDevices();
        for (const mk of kk) await this.openController(mk).catch((kk => {
          console.warn("Could not open motion controller", kk)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const kk of [...this.controllers.values()]) this.forget(kk);
        this.onControllersChanged()
      }
      async request() {
        const kk = await this.hid.requestDevice({
          filters: ik.m
        });
        let mk = 0;
        for (const Gk of kk) await this.openController(Gk).catch((kk => {
          console.warn("Could not open motion controller", kk), mk++
        }));
        return mk
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((kk => null !== (0, ik.g)(kk.vendorId, kk.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((kk => kk.kind))
      }
      forget(kk) {
        kk.device.removeEventListener("inputreport", kk.onReport), this.controllers.get(kk.device) === kk && this.controllers.delete(kk.device)
      }
      async openController(kk) {
        const mk = (0, ik.g)(kk.vendorId, kk.productId);
        if (!mk || !this.running || this.controllers.has(kk) || this.opening.has(kk)) return;
        this.opening.add(kk);
        let Gk = !1;
        try {
          kk.opened || await kk.open()
        } finally {
          this.opening.delete(kk), Gk = this.disconnectedWhileOpening.delete(kk)
        }
        if (Gk) return void kk.close().catch((kk => {
          console.debug("Could not close an unplugged motion controller", kk)
        }));
        if (!this.running) return;
        const Qk = {
          device: kk,
          kind: mk,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: kk => {
            this.onReport(Qk, kk)
          }
        };
        this.controllers.set(kk, Qk), kk.addEventListener("inputreport", Qk.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(Qk)
        } catch (hk) {
          console.warn(`Could not turn on motion for ${mk}`, hk), this.controllers.get(kk) === Qk && (this.forget(Qk), this.onControllersChanged())
        }
      }
      async enableMotion(kk) {
        let {
          device: mk,
          kind: Gk
        } = kk;
        if ((0, ik.i)(Gk))
          for (const Qk of ik.C[Gk]) await mk.receiveFeatureReport(Qk).catch((kk => {
            console.debug(`Motion controller feature report ${Qk} unavailable`, kk)
          }));
        else
          for (let Qk = 0; Qk < 2; Qk++)
            for (const {
                subcommand: kk,
                args: Gk
              }
              of ik.D) await mk.sendReport(ik.E, (0, ik.e)(this.switchPacketCounter++, kk, Gk)), await new Promise((kk => {
              setTimeout(kk, 60)
            }))
      }
      onReport(kk, mk) {
        const Gk = (0, ik.v)(kk.kind, mk.reportId, mk.data, kk.device.productId);
        if (!Gk) return;
        const Qk = null === kk.lastEventMs ? 0 : (mk.timeStamp - kk.lastEventMs) / 1e3;
        kk.lastEventMs = mk.timeStamp;
        let hk = Gk.dtSec;
        if (null !== hk && Qk > 0 && (hk = Math.max(.001, Math.min(.017, Qk / Gk.readings.length))), null === hk && null !== Gk.sensorClock && (0, ik.i)(kk.kind)) {
          const mk = (0, ik.z)(kk.kind, kk.lastClock, Gk.sensorClock);
          kk.lastClock = Gk.sensorClock, hk = 0 === mk ? null : mk
        }
        if (kk.lastReadingMs = mk.timeStamp, this.isPreferred(kk, mk.timeStamp))
          for (const xk of Gk.readings) {
            var ck;
            this.sink(xk, null !== (ck = hk) && void 0 !== ck ? ck : Qk, `hid${kk.openedOrder}`)
          }
      }
      isPreferred(kk, mk) {
        const Gk = kk => 1e6 * ik.s[kk.kind] + kk.openedOrder;
        for (const Qk of this.controllers.values())
          if (Qk !== kk && mk - Qk.lastReadingMs < 500 && Gk(Qk) < Gk(kk)) return !1;
        return !0
      }
    }
    var Tk = Gk(110);
    const vk = () => DeviceMotionEvent,
      Sk = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Tk.isMobile)(),
      uk = () => {
        var kk;
        const mk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.angle;
        return "number" === typeof mk ? mk : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Dk {
      constructor(kk, mk) {
        this.sink = kk, this.onStateChanged = mk, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((kk => {
            console.warn("Could not enable the motion sensor", kk)
          }))
        }, this.onMotion = kk => {
          const mk = kk.rotationRate;
          if (!mk || null === mk.alpha && null === mk.beta && null === mk.gamma) return;
          const Gk = null === this.lastEventMs ? 0 : (kk.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = kk.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Lk(mk, uk()),
            accel: null
          }, Gk, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof vk().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const kk = vk().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof kk) return void this.listen();
        let mk;
        this.disarmGestureRequest();
        try {
          mk = await kk.call(DeviceMotionEvent)
        } catch (Gk) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Gk
        }
        this.wanted && ("granted" === mk ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(kk) {
        this.state !== kk && (this.state = kk, this.onStateChanged())
      }
    }
    const ak = "controllerGyroStatusChanged",
      wk = {
        mY: 0,
        ZY: 0
      },
      Ek = kk => {
        var mk, Gk;
        return "undefined" === typeof document || (null === (mk = null === (Gk = document.featurePolicy) || void 0 === Gk ? void 0 : Gk.allowsFeature(kk)) || void 0 === mk || mk)
      };
    class Yk {
      constructor() {
        this.processor = new Pk, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = kk => {
          const mk = kk.gyroAiming && Hk.e.hasConnectedPad();
          var Gk, Qk;
          mk !== this.phoneRunning && (this.phoneRunning = mk, mk ? null === (Gk = this.phone) || void 0 === Gk || Gk.start() : null === (Qk = this.phone) || void 0 === Qk || Qk.stop());
          if (kk.gyroAiming !== this.running) {
            var hk, ck;
            if (this.running = kk.gyroAiming, this.running) null === (hk = this.hid) || void 0 === hk || hk.start().catch((kk => {
              console.warn("Could not open motion controllers", kk)
            }));
            else null === (ck = this.hid) || void 0 === ck || ck.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          hk.l.Ij(ak, this.getStatus())
        };
        const kk = (() => {
            var kk;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (kk = navigator.hid) && void 0 !== kk ? kk : null
          })(),
          mk = Ek("hid");
        this.hidBlocked = null !== kk && !mk, this.hid = kk && mk ? new Ik(kk, ((kk, mk, Gk) => {
          this.lastHidReadingMs = performance.now(), this.feed(kk, mk, "player", Gk)
        }), this.publishStatus) : null;
        const Gk = Ek("accelerometer") && Ek("gyroscope");
        this.phoneBlocked = Sk() && !Gk, this.phone = Sk() && Gk ? new Dk(((kk, mk, Gk) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(kk, mk, "local", Gk)
        }), this.publishStatus) : null, hk.l.subscribe(dk.e, this.syncWithSettings), Hk.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, dk.i)()), this.publishStatus()
        })), this.syncWithSettings((0, dk.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var kk, mk, Gk, Qk;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (kk = null === (mk = this.hid) || void 0 === mk ? void 0 : mk.getConnectedKinds()) && void 0 !== kk ? kk : [],
          phoneMotion: null !== (Gk = null === (Qk = this.phone) || void 0 === Qk ? void 0 : Qk.getState()) && void 0 !== Gk ? Gk : "off",
          padConnected: Hk.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var kk;
        await (null === (kk = this.phone) || void 0 === kk ? void 0 : kk.requestPermission())
      }
      drainLookDelta() {
        const kk = performance.now();
        kk - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = kk;
        const mk = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Gk = (0, dk.i)();
        return Gk.gyroAiming && (kk => {
          let {
            activation: mk,
            isHeld: Gk,
            useButton: Qk,
            gyroButton: hk
          } = kk;
          return "always" === mk || Gk("aiming" === mk ? Qk : hk)
        })({
          activation: Gk.gyroActivation,
          isHeld: kk => Jk.d.isButtonHeld(kk),
          useButton: (0, xk.h)("use"),
          gyroButton: Gk.gyroButton
        }) ? ((kk, mk) => ({
          mY: -kk.yawDeg * mk * jk,
          ZY: -kk.pitchDeg * mk * jk
        }))(mk, Gk.gyroSensitivity) : wk
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(kk, mk) {
        this.feed(kk, mk, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(kk, mk, Gk, Qk) {
        this.source !== Qk && (this.processor.reset(), this.source = Qk);
        const hk = this.processor.process(kk, mk, Gk);
        this.pendingYawDeg += hk.yawDeg, this.pendingPitchDeg += hk.pitchDeg
      }
    }
    let Ok = null;
    const Kk = () => (Ok || (Ok = new Yk), Ok),
      bk = () => {
        const [kk, mk] = (0, Qk.useState)((() => Kk().getStatus()));
        return (0, ck.h)(ak, mk), (0, Qk.useEffect)((() => {
          mk(Kk().getStatus())
        }), []), kk
      }
  },
  12974: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Pk,
      D: () => Rk,
      E: () => pk,
      e: () => Ck,
      g: () => Jk,
      i: () => Qk,
      m: () => Hk,
      o: () => dk,
      s: () => Zk,
      v: () => lk,
      z: () => Uk
    });
    const Qk = kk => "dualShock4" === kk || "dualSense" === kk,
      hk = 1356,
      ck = 1406,
      xk = [{
        vendorId: hk,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: hk,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: hk,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: hk,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: hk,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: ck,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: ck,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: ck,
        productId: 8199,
        kind: "joyConRight"
      }],
      Hk = xk.map((kk => {
        let {
          vendorId: mk,
          productId: Gk
        } = kk;
        return {
          vendorId: mk,
          productId: Gk
        }
      })),
      Jk = (kk, mk) => {
        var Gk, Qk;
        return null !== (Gk = null === (Qk = xk.find((Gk => Gk.vendorId === kk && Gk.productId === mk))) || void 0 === Qk ? void 0 : Qk.kind) && void 0 !== Gk ? Gk : null
      },
      dk = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Zk = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      jk = 2e3 / 32767,
      Mk = 1 / 8192,
      nk = 936 / 13371,
      ek = (kk, mk, Gk) => ({
        x: kk.getInt16(mk, !0) * Gk,
        y: kk.getInt16(mk + 2, !0) * Gk,
        z: kk.getInt16(mk + 4, !0) * Gk
      }),
      Xk = kk => 0 === kk.x && 0 === kk.y && 0 === kk.z,
      Uk = (kk, mk, Gk) => null === mk ? null : "dualShock4" === kk ? 16 * (Gk - mk & 65535) / 3 / 1e6 : (Gk - mk >>> 0) / 3 / 1e6,
      gk = (kk, mk) => "joyConRight" === mk ? {
        x: kk.y,
        y: -kk.z,
        z: -kk.x
      } : {
        x: -kk.y,
        y: kk.z,
        z: -kk.x
      },
      lk = (kk, mk, Gk, hk) => Qk(kk) ? ((kk, mk, Gk, Qk) => {
        const hk = ((kk, mk, Gk) => "dualShock4" === kk ? 1 === mk && Gk >= 63 ? 0 : 17 === mk && Gk >= 65 ? 2 : null : 1 === mk && Gk >= 62 ? 0 : 49 === mk && Gk >= 63 ? 1 : null)(kk, mk, Gk.byteLength);
        if (null === hk) return null;
        if (2976 === Qk && 1 === mk && 0 !== (4 & Gk.getUint8(30))) return null;
        const ck = hk + ("dualShock4" === kk ? 12 : 15),
          xk = ek(Gk, ck, jk),
          Hk = ek(Gk, ck + 6, Mk);
        return Xk(xk) && Xk(Hk) ? null : {
          readings: [{
            gyro: xk,
            accel: Hk
          }],
          dtSec: null,
          sensorClock: "dualShock4" === kk ? Gk.getUint16(hk + 9, !0) : Gk.getUint32(hk + 27, !0)
        }
      })(kk, mk, Gk, hk) : ((kk, mk, Gk) => {
        if (48 !== mk && 49 !== mk || Gk.byteLength < 48) return null;
        const Qk = [];
        for (let hk = 0; hk < 3; hk++) {
          const mk = ek(Gk, 12 + 12 * hk, 244e-6),
            ck = ek(Gk, 18 + 12 * hk, nk);
          if (Xk(ck) && Xk(mk)) return null;
          Qk.push({
            gyro: gk(ck, kk),
            accel: gk(mk, kk)
          })
        }
        return {
          readings: Qk,
          dtSec: .005,
          sensorClock: null
        }
      })(kk, mk, Gk),
      pk = 1,
      qk = [0, 1, 64, 64, 0, 1, 64, 64],
      Ck = (kk, mk, Gk) => new Uint8Array([15 & kk, ...qk, mk, ...Gk]),
      Rk = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Pk = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12254: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Yk,
      g: () => Wk,
      k: () => Rk,
      l: () => nk.j,
      m: () => bk,
      q: () => Kk,
      t: () => Pk,
      v: () => tk,
      x: () => nk.n,
      z: () => nk.s,
      C: () => Vk,
      E: () => nk.A,
      H: () => Dk
    });
    var Qk = Gk(68),
      hk = Gk(19),
      ck = Gk(27),
      xk = Gk(1905),
      Hk = Gk(1542),
      Jk = Gk(12231),
      dk = Gk(12256),
      Zk = Gk(12195),
      jk = Gk(12186),
      Mk = Gk(12258),
      nk = Gk(1830),
      ek = Gk(12190),
      Xk = Gk(12696),
      Uk = Gk(6777),
      gk = Gk(780);
    class lk {
      constructor(kk) {
        this.deps = kk, this.pads = new Map
      }
      observe(kk, mk, Gk) {
        if (!this.deps.touchOnly) return;
        const Qk = this.pads.get(mk.id);
        "proven" !== Qk && Gk ? (this.pads.set(mk.id, "proven"), void 0 !== Qk && this.deps.onReleased(mk, kk, kk.timestampMs - Qk)) : void 0 === Qk && (this.pads.set(mk.id, kk.timestampMs), this.deps.onHeld(mk, kk)), this.deps.setMayHide("proven" === this.pads.get(mk.id))
      }
    }
    const pk = kk => kk.values.flatMap(((kk, mk) => kk >= ek.N ? [String(mk)] : [])).join(",") || "none",
      qk = (kk, mk, Qk, hk, ck) => {
        const xk = (0, nk.d)(),
          Hk = document.visibilityState,
          Jk = document.hasFocus(),
          dk = "held" === kk ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Gk(5800))), Promise.resolve().then((() => Gk(1561))), Promise.resolve().then((() => Gk(822)))]).then((Gk => {
          let [{
            logControllerHudHoldToGtag: Zk
          }, {
            logClientLineFromEveryPage: jk
          }, {
            siteUsed: Mk
          }] = Gk;
          Zk(kk, mk.family, null === ck ? void 0 : Math.round(ck / 1e3)), jk(dk, Ck(mk, Qk, hk, ck, xk, Hk, Jk, Mk))
        }), (() => {}))
      },
      Ck = (kk, mk, Gk, Qk, hk, ck, xk, Hk) => {
        var Jk;
        const dk = {
          pad_id: kk.id.slice(0, 120),
          pad_family: kk.family,
          pad_mapping: null !== (Jk = null === Gk || void 0 === Gk ? void 0 : Gk.mapping) && void 0 !== Jk ? Jk : "unread",
          pad_axes: Gk ? String(Gk.axes.length) : "unread",
          pad_buttons: Gk ? String(Gk.buttons.length) : "unread",
          pressed: pk(mk),
          ms_since_touch: null === hk ? "none" : String(Math.round(mk.timestampMs - hk)),
          visibility: ck,
          focused: String(xk),
          site: Hk
        };
        return null !== Qk && (dk.held_ms = String(Math.round(Qk))), dk
      };
    const Rk = kk => !kk.repeat && !(0, Xk.b)(kk.key),
      Pk = "PadHidesCursor";
    let Lk = !1;
    const ik = kk => {
        kk !== Lk && (Lk = kk, document.documentElement.classList.toggle(Pk, kk))
      },
      Ik = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(kk) {
          let mk = !1,
            Gk = !1;
          kk.values.forEach(((kk, Qk) => {
            const hk = kk >= (this.buttonsDown[Qk] ? ek.Q : ek.N);
            hk && !this.buttonsDown[Qk] && (mk = !0, Gk = !0), this.buttonsDown[Qk] = hk
          }));
          return [kk.leftStick, kk.rightStick].forEach(((kk, Qk) => {
            const hk = this.stickAnchors[Qk];
            Math.hypot(kk.x, kk.y) < (hk ? ek.Q : .3) ? this.stickAnchors[Qk] = null : (!hk || Math.hypot(kk.x - hk.x, kk.y - hk.y) >= .3) && (this.stickAnchors[Qk] = {
              x: kk.x,
              y: kk.y
            }, mk = !0, Gk ||= !hk)
          })), mk && (this.lastActivityMs = kk.timestampMs), this.onlyMovedOn = mk && !Gk, mk
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(kk) {
          return !(kk - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((kk => kk)) || this.stickAnchors.some((kk => null !== kk)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((kk => null !== kk))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Tk = (vk = () => jk.e.getActiveGamepad(), new lk({
        touchOnly: "touchOnly" === (0, gk.b)(),
        setMayHide: nk.p,
        onHeld: (kk, mk) => {
          qk("held", kk, mk, vk(), null)
        },
        onReleased: (kk, mk, Gk) => {
          qk("released", kk, mk, vk(), Gk)
        }
      }));
    var vk;
    let Sk = null,
      uk = !1;
    const Dk = () => uk;
    let ak = null,
      wk = !1,
      Ek = null;
    const Yk = () => Ek;
    let Ok = !1;
    const Kk = (kk, mk) => {
        if (!Ik.observe(kk)) return !1;
        if (Tk.observe(kk, mk, Ik.isStickOffRest()), Ok && Ik.wasOnlyMoveOn() && !(0, nk.j)()) return !1;
        Ok = !1, uk = !1;
        const Gk = !(0, nk.j)();
        return Gk && (Sk = kk, Ek = !Lk && wk && ak ? {
          ...ak
        } : null), wk = !1, (0, nk.n)("gamepad"), ik(!0), (0, Mk.l)((0, Jk.m)()), Gk
      },
      bk = kk => !(0, nk.j)() || kk === Sk,
      tk = () => {
        Ik.reset()
      },
      Bk = () => {
        const kk = hk.b.get("activeInputDevice"),
          mk = "gamepad" === kk ? jk.e.getActivePad() : null;
        return {
          device: kk,
          inGame: (0, Hk.F)(),
          padMovesMouse: null !== mk && (0, Zk.f)(mk.id)
        }
      },
      Nk = kk => {
        document.pointerLockElement ? ak = null : (ak ??= {
          x: 0,
          y: 0
        }, ak.x = kk.clientX, ak.y = kk.clientY)
      },
      Wk = () => {
        const kk = new Uk.b,
          mk = mk => {
            kk.reset(), Ok = !1, (0, nk.n)(mk)
          },
          Gk = kk => {
            if (kk.isTrusted) {
              if (kk instanceof KeyboardEvent) {
                if ((0, nk.m)(kk), !Rk(kk)) return;
                uk = !0
              }
              if (kk instanceof PointerEvent && "touch" === kk.pointerType) return ak = null, void mk("touch");
              kk instanceof PointerEvent && (Nk(kk), wk = !0), ("pointerdown" !== kk.type || (kk => {
                let {
                  device: mk,
                  inGame: Gk,
                  padMovesMouse: Qk
                } = kk;
                return !("gamepad" === mk && Qk && Gk)
              })(Bk())) && mk("keyboardMouse")
            }
          },
          Qk = kk => {
            kk.isTrusted && (ak = null, mk("touch"))
          },
          xk = kk => {
            kk.isTrusted && "touch" !== kk.pointerType && !kk.relatedTarget && (ak = null)
          },
          Hk = Gk => {
            if (!Gk.isTrusted || "touch" === Gk.pointerType) return;
            Nk(Gk);
            const Qk = Gk.movementX || 0,
              ck = Gk.movementY || 0;
            if (0 === Qk && 0 === ck) return;
            if (wk = !0, ik(!1), "keyboardMouse" === hk.b.get("activeInputDevice")) return;
            const xk = Ik.isHolding(Gk.timeStamp),
              Hk = Bk(),
              Jk = (kk => {
                let {
                  device: mk,
                  inGame: Gk,
                  padMovesMouse: Qk,
                  padHolding: hk
                } = kk;
                return ("gamepad" !== mk || !Qk) && "keyboardMouse" !== mk && (Gk || !hk)
              })({
                ...Hk,
                inGame: Hk.inGame && (0, dk.i)(),
                padHolding: xk
              });
            Jk && kk.add(Qk, ck, Gk.timeStamp) && (mk("keyboardMouse"), Ok = Ik.isStickOffRest())
          },
          Jk = kk => {
            ik("gamepad" === kk)
          },
          Zk = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Gk, Zk), window.addEventListener("pointerdown", Gk, Zk), window.addEventListener("wheel", Gk, Zk), window.addEventListener("touchstart", Qk, Zk), window.addEventListener("pointermove", Hk, Zk), window.addEventListener("pointerout", xk, Zk);
        const jk = ck.l.subscribe("appManagerUpdated|activeInputDevice", Jk);
        return Jk(hk.b.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Gk, Zk), window.removeEventListener("pointerdown", Gk, Zk), window.removeEventListener("wheel", Gk, Zk), window.removeEventListener("touchstart", Qk, Zk), window.removeEventListener("pointermove", Hk, Zk), window.removeEventListener("pointerout", xk, Zk), ak = null, ck.l.unsubscribe(jk), ik(!1)
        }
      },
      Vk = () => {
        const [kk, mk] = (0, Qk.useState)(Jk.m);
        return (0, xk.h)(Jk.d, (() => {
          mk((0, Jk.m)())
        })), (0, xk.h)(jk.c, (() => {
          mk((0, Jk.m)())
        })), kk
      }
  },
  12234: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      h: () => hk
    });
    const Qk = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      hk = kk => Qk.includes(kk)
  },
  12256: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => dk,
      i: () => Zk,
      k: () => Jk,
      l: () => Hk
    });
    var Qk = Gk(19),
      hk = Gk(2113),
      ck = Gk(2308);
    const xk = new Map,
      Hk = (kk, mk) => (xk.has(kk) && console.warn(`Gameplay blocker "${kk}" registered twice; the newer one replaces it.`), xk.set(kk, mk), () => {
        xk.get(kk) === mk && xk.delete(kk)
      }),
      Jk = () => (0, ck.f)(document.activeElement),
      dk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [mk, Gk] of xk)
          if (!kk.includes(mk) && Gk()) return mk;
        return null
      },
      Zk = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === Qk.b.get("gameState") && (!(0, hk.p)() && (!Jk() && null === dk(kk)))
      }
  },
  12190: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Sk,
      E: () => qk,
      G: () => gk,
      J: () => Uk,
      K: () => dk,
      N: () => Mk,
      Q: () => nk,
      S: () => hk,
      U: () => Qk,
      W: () => Rk,
      _: () => Tk,
      bb: () => uk,
      c: () => Dk,
      fb: () => Ck,
      g: () => vk,
      j: () => Zk,
      m: () => Jk,
      o: () => Hk,
      q: () => Lk,
      s: () => lk,
      t: () => Pk,
      u: () => ck,
      w: () => jk,
      z: () => pk
    });
    const Qk = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      hk = Qk.length,
      ck = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(hk).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: kk
        }
      },
      xk = Object.fromEntries(Qk.map(((kk, mk) => [kk, mk]))),
      Hk = kk => xk[kk],
      Jk = function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const Qk = Math.hypot(kk.x, kk.y);
        if (Qk <= mk) return {
          x: 0,
          y: 0
        };
        const hk = Math.min(1, (Qk - mk) / Math.max(1e-4, Gk - mk));
        return {
          x: kk.x / Qk * hk,
          y: kk.y / Qk * hk
        }
      },
      dk = ["exponential", "linear", "boost"],
      Zk = (kk, mk) => {
        const Gk = Math.hypot(kk.x, kk.y);
        if (0 === Gk) return {
          x: 0,
          y: 0
        };
        const Qk = ((kk, mk) => {
          const Gk = Math.max(0, Math.min(1, kk));
          return "linear" === mk ? Gk : Gk * Gk
        })(Gk, mk);
        return {
          x: kk.x / Gk * Qk,
          y: kk.y / Gk * Qk
        }
      },
      jk = .5,
      Mk = .3,
      nk = .2,
      ek = Hk("LT"),
      Xk = Hk("RT"),
      Uk = kk => kk === ek || kk === Xk,
      gk = (kk, mk) => {
        const Gk = Hk(mk);
        return Uk(Gk) ? kk[Gk] > .35 : kk[Gk] >= jk
      },
      lk = (kk, mk) => kk.map(((kk, Gk) => Uk(Gk) ? mk[Gk] ? kk > .35 : kk >= .55 : kk >= jk)),
      pk = ["Up", "Down", "Left", "Right"],
      qk = kk => pk.includes(kk),
      Ck = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(kk.x, kk.y) < mk ? null : Math.abs(kk.x) > Math.abs(kk.y) ? kk.x > 0 ? "Right" : "Left" : kk.y > 0 ? "Down" : "Up"
      },
      Rk = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Pk = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Lk = ["default", "slow", "off"],
      ik = 800,
      Ik = 250,
      Tk = (kk, mk) => "off" === mk ? null : "slow" === mk ? {
        initialDelayMs: Math.max(kk.initialDelayMs, ik),
        intervalMs: Math.max(kk.intervalMs, Ik)
      } : kk;
    class vk {
      constructor(kk) {
        this.readTiming = kk, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(kk, mk) {
        return kk ? this.held ? !!(this.timing && mk >= this.nextFireMs) && (this.nextFireMs = mk + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = mk + (null !== (Gk = null === (Qk = this.timing) || void 0 === Qk ? void 0 : Qk.initialDelayMs) && void 0 !== Gk ? Gk : 0), !0) : (this.held = !1, !1);
        var Gk, Qk
      }
      reset() {
        this.held = !1
      }
    }
    const Sk = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      uk = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Dk {
      constructor(kk) {
        this.timer = kk, this.direction = null
      }
      update(kk, mk) {
        return kk !== this.direction && (this.timer.reset(), this.direction = kk), this.timer.update(null !== kk, mk) ? kk : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12754: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      h: () => ck
    });
    let Qk = -1 / 0;
    const hk = () => {
        Qk = performance.now()
      },
      ck = kk => performance.now() - Qk < kk
  },
  12705: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      g: () => ck
    });
    var Qk = Gk(12231),
      hk = Gk(12190);
    const ck = kk => (0, hk._)(kk, (0, Qk.i)().buttonRepeat),
      xk = kk => new hk.g((() => ck(kk)))
  },
  12240: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      f: () => ck,
      h: () => Hk
    });
    var Qk = Gk(27),
      hk = Gk(12231);
    const ck = (kk, mk) => "OpenShop" === kk ? "shop" === mk : "OpenLobbyLeaderboard" !== kk || "leaderboard" === mk;
    let xk = !1;
    const Hk = kk => {
        kk !== xk && (xk = kk, Qk.l.Ij(hk.d, (0, hk.i)()))
      },
      Jk = () => ((kk, mk) => "shop" === kk && mk ? "shop" : "leaderboard")((0, hk.i)().leaderboardButton, xk)
  },
  12237: (kk, mk, Gk) => {
    Gk.d(mk, {
      C: () => Mk,
      G: () => nk,
      J: () => jk,
      L: () => qk,
      M: () => dk,
      N: () => gk,
      O: () => Ik,
      R: () => pk,
      U: () => Xk,
      V: () => Uk,
      X: () => ek,
      Y: () => lk,
      _: () => uk,
      ab: () => ck,
      b: () => wk,
      d: () => Yk,
      db: () => Rk,
      e: () => Tk,
      h: () => xk,
      hb: () => Ek,
      ib: () => Lk,
      k: () => ik,
      l: () => Pk,
      n: () => Dk,
      p: () => ak,
      t: () => Zk,
      u: () => Jk,
      w: () => Hk,
      z: () => Ck
    });
    var Qk = Gk(12224),
      hk = Gk(12190);
    const ck = {
        min: 25,
        max: 500,
        step: 5
      },
      xk = {
        min: 25,
        max: 100,
        step: 5
      },
      Hk = {
        min: 0,
        max: .4,
        step: .01
      },
      Jk = {
        min: 25,
        max: 300,
        step: 5
      },
      dk = {
        min: .5,
        max: 6,
        step: .1
      },
      Zk = (kk, mk) => {
        if (!Number.isFinite(kk)) return mk.min;
        const Gk = mk.min + Math.round((kk - mk.min) / mk.step) * mk.step,
          Qk = Math.min(mk.max, Math.max(mk.min, Gk));
        return Math.round(1e3 * Qk) / 1e3
      },
      jk = kk => `${Math.round(kk)}%`,
      Mk = kk => jk(100 * kk),
      nk = kk => `${kk.toFixed(1)}\xd7`,
      ek = [{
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
      Xk = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Uk = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      gk = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      lk = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      pk = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      qk = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Ck = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Rk = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Pk = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Lk = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ik = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Ik = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Tk = {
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
      vk = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Sk = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      uk = Qk.f.map((kk => {
        let {
          group: mk,
          actions: Gk
        } = kk;
        const Qk = Gk.map((kk => ({
          kind: "action",
          action: kk
        })));
        return {
          titleKey: vk[mk],
          rows: "gameplay" === mk ? [...Sk, ...Qk] : Qk
        }
      })),
      Dk = hk.U.filter((kk => "Home" !== kk)),
      ak = 1e4;
    class wk {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = kk, this.openButton = mk, this.accepts = Gk, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(kk, mk) {
        var Gk;
        this.updateIgnored(kk, mk);
        const Qk = mk - (null !== (Gk = this.startMs) && void 0 !== Gk ? Gk : mk) >= 250;
        for (const hk of Dk)
          if (hk !== this.cancelButton && Qk && !this.ignoredUntilMs.has(hk) && kk.wasPressed(hk) && this.accepts(hk)) return {
            kind: "bind",
            button: hk
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (kk.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = mk
        }
        return null === this.cancelDownAtMs ? null : kk.isHeld(this.cancelButton) && mk - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : kk.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(kk) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (kk - this.cancelDownAtMs) / 700)
      }
      updateIgnored(kk, mk) {
        if (null === this.startMs) {
          this.startMs = mk;
          for (const mk of Dk) kk.isDown(mk) && this.ignoredUntilMs.set(mk, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, mk + 250)
        }
        for (const [Gk, Qk] of this.ignoredUntilMs) {
          const hk = kk.isDown(Gk);
          Qk === 1 / 0 ? hk || Gk !== this.openButton ? hk || this.ignoredUntilMs.delete(Gk) : this.ignoredUntilMs.set(Gk, mk + 250) : mk >= Qk ? this.ignoredUntilMs.delete(Gk) : hk && this.ignoredUntilMs.set(Gk, 1 / 0)
        }
      }
    }
    const Ek = 6e3;
    class Yk {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(kk, mk) {
        let {
          pressed: Gk,
          held: Qk
        } = kk;
        if (Gk) {
          const kk = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== kk && mk - kk < 1500 ? [...this.pressesAtMs, mk] : [mk], this.pressesAtMs.length >= 3) return 1
        }
        return Qk ? (this.downAtMs ??= mk, Math.min(1, (mk - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12776: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => nk,
      d: () => Mk,
      e: () => hk.n,
      i: () => hk.p,
      l: () => hk.t,
      p: () => hk.w
    });
    var Qk = Gk(3167),
      hk = Gk(1513);
    const ck = kk => {
        const mk = [];
        let Gk = kk;
        for (; Gk && Gk !== document.body;) {
          const kk = getComputedStyle(Gk).zIndex;
          "auto" !== kk && mk.push(Number(kk) || 0), Gk = Gk.parentElement
        }
        return mk.reverse()
      },
      xk = (kk, mk) => {
        const Gk = ((kk, mk) => {
          const Gk = Math.max(kk.length, mk.length);
          for (let ck = 0; ck < Gk; ck++) {
            var Qk, hk;
            const Gk = (null !== (Qk = kk[ck]) && void 0 !== Qk ? Qk : 0) - (null !== (hk = mk[ck]) && void 0 !== hk ? hk : 0);
            if (0 !== Gk) return Gk
          }
          return 0
        })(ck(kk), ck(mk));
        if (0 !== Gk) return Gk > 0;
        if (kk.contains(mk)) return !1;
        if (mk.contains(kk)) return !0;
        const Qk = kk.compareDocumentPosition(mk);
        return !!(Qk & Node.DOCUMENT_POSITION_PRECEDING) || !(Qk & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Hk = (kk, mk) => {
        var Gk;
        return null !== (Gk = xk(kk.root, mk.root)) && void 0 !== Gk ? Gk : kk.order > mk.order
      },
      Jk = (kk, mk) => mk.some((mk => !mk.contains(kk) && !kk.contains(mk) && !0 === xk(mk, kk)));
    let dk = null,
      Zk = null,
      jk = -1;
    const Mk = () => {
        var kk;
        const mk = null === (kk = document.timeline) || void 0 === kk ? void 0 : kk.currentTime,
          Gk = "number" === typeof mk ? mk : null;
        if (null !== Gk && Gk === Zk && jk === (0, hk.e)()) return dk;
        let ck = null;
        const xk = [],
          Mk = [...document.querySelectorAll("[data-pad-covers]")].filter(Qk.o);
        for (const dk of (0, hk.i)()) {
          const kk = dk.getRoot(),
            mk = !!kk && (0, Qk.o)(kk) && !Jk(kk, Mk);
          if (dk.shown && !mk && xk.push(dk), dk.shown = mk, !kk || !mk) continue;
          const Gk = {
            layer: dk,
            root: kk,
            order: dk.order
          };
          ck && !Hk(Gk, ck) || (ck = Gk)
        }
        dk = ck, Zk = Gk, jk = (0, hk.e)();
        for (const Qk of xk)(0, hk.l)(Qk);
        return dk
      },
      nk = () => {
        const kk = Mk();
        return !(null === kk || void 0 === kk || !kk.layer.close) && (kk.layer.close(), Zk = null, !0)
      }
  },
  12767: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      g: () => hk
    });
    let Qk = null;
    const hk = function(kk) {
        const mk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Qk = mk, () => {
          Qk === mk && (Qk = null)
        }
      },
      ck = () => {
        var kk;
        return null !== (kk = Qk) && void 0 !== kk && kk.canCycle() ? Qk.cycle : null
      }
  },
  12790: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => hk
    });
    var Qk = Gk(27);
    const hk = "localBlockBroken";

    function ck() {
      return {
        onPlayerChangeBlock(kk, mk, Gk, ck, xk, Hk) {
          "Air" === Hk && Qk.l.Ij(hk)
        }
      }
    }
  },
  12772: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(1484);

    function hk(kk, mk) {
      var Gk, hk;
      try {
        const Gk = (0, Qk.e)();
        if ("function" === typeof Gk) {
          const Qk = new Gk(kk, mk);
          if (Qk.type === kk) return Qk
        }
      } catch {}
      const ck = document.createEvent("Event");
      return ck.initEvent(kk, null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.bubbles) && void 0 !== Gk && Gk, null !== (hk = null === mk || void 0 === mk ? void 0 : mk.cancelable) && void 0 !== hk && hk), ck
    }
  },
  12271: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12277: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12285: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12294: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12301: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12310: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12316: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12325: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12331: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12340: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12342: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12345: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12354: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12358: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12362: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12368: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12375: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12382: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12386: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12394: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12396: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12398: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12404: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12406: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12413: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12421: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12426: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12429: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12435: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12444: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12451: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12453: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12460: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12465: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12471: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12477: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12482: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12491: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12496: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12498: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12503: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12511: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12520: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12525: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12534: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12538: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12543: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12549: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12552: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12554: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12556: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12560: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12566: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12575: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12584: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12589: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12593: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12597: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12601: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12610: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12616: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12620: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12628: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12634: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12639: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12642: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12645: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12648: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12656: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12659: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12664: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12671: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12675: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12681: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12684: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12688: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);