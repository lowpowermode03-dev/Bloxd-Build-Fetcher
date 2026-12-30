export const id = 37;
export const ids = [37];
export const modules = {
  11284: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => AK,
      e: () => UK
    });
    var pK = iK(59);
    const aK = "data-tab-swipe-ignore",
      AK = {
        [aK]: ""
      },
      XK = 60,
      VK = 2.5,
      rK = 700,
      QK = 24,
      WK = `input, textarea, select, [contenteditable], [${aK}]`;

    function UK(KK, wK, iK) {
      const aK = (0, pK.useRef)(iK);
      aK.current = iK, (0, pK.useEffect)((() => {
        const iK = KK.current;
        if (!wK || null === iK) return;
        let pK = null;
        const AK = KK => {
            pK = null;
            const wK = KK.touches[0];
            1 !== KK.touches.length || !(KK.target instanceof Element) || wK.clientX < QK || wK.clientX > window.innerWidth - QK || null !== KK.target.closest(WK) || (pK = {
              x: wK.clientX,
              y: wK.clientY,
              time: KK.timeStamp,
              target: KK.target
            })
          },
          UK = KK => {
            const wK = pK;
            if (pK = null, null === wK || KK.touches.length > 0 || KK.timeStamp - wK.time > rK) return;
            const AK = KK.changedTouches[0],
              QK = AK.clientX - wK.x,
              WK = AK.clientY - wK.y;
            Math.abs(QK) >= XK && Math.abs(QK) >= VK * Math.abs(WK) && ! function(KK, wK) {
              for (let iK = KK; null !== iK && iK !== wK; iK = iK.parentElement)
                if (iK.scrollWidth > iK.clientWidth + 1) {
                  const KK = getComputedStyle(iK).overflowX;
                  if ("auto" === KK || "scroll" === KK) return !0
                } return !1
            }(wK.target, iK) && aK.current(QK < 0 ? 1 : -1)
          },
          vK = () => {
            pK = null
          };
        return iK.addEventListener("touchstart", AK, {
          passive: !0
        }), iK.addEventListener("touchend", UK, {
          passive: !0
        }), iK.addEventListener("touchcancel", vK, {
          passive: !0
        }), () => {
          iK.removeEventListener("touchstart", AK), iK.removeEventListener("touchend", UK), iK.removeEventListener("touchcancel", vK)
        }
      }), [KK, wK])
    }
  },
  13733: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      d: () => WK,
      e: () => XK,
      g: () => rK,
      h: () => QK,
      j: () => UK
    });
    var pK = iK(29),
      aK = iK(2765);

    function AK() {
      var KK, wK;
      return null !== (KK = null === (wK = aK.e.get("_spectatorHud")) || void 0 === wK ? void 0 : wK.watchingId) && void 0 !== KK ? KK : null
    }

    function XK() {
      return null !== AK()
    }

    function VK() {
      var KK;
      return null !== (null !== (KK = aK.e.get("_spectatorHud")) && void 0 !== KK ? KK : null)
    }

    function rK(KK) {
      return function() {
        XK() || KK(...arguments)
      }
    }

    function QK(KK) {
      const wK = rK(KK),
        iK = [(0, pK.o)("yourAttackHit", wK), (0, pK.o)("damagedByOtherPlayer", wK), (0, pK.o)("localGunHitmarker", KK)];
      return () => {
        for (const KK of iK) KK()
      }
    }

    function WK(KK, wK) {
      if (null === KK || void 0 === KK) return !1;
      const iK = AK();
      return null === iK ? wK(KK) : `${KK}` === `${iK}`
    }

    function UK(KK) {
      let wK = AK();
      return aK.e.subscribe("_spectatorHud", (() => {
        const iK = AK();
        iK !== wK && (wK = iK, KK(iK))
      }))
    }
  },
  13213: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      e: () => aK,
      g: () => AK,
      j: () => vK,
      k: () => UK,
      m: () => QK,
      n: () => VK,
      q: () => pK,
      r: () => sK,
      v: () => jK
    });
    const pK = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      aK = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: pK
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      AK = {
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
      XK = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      VK = KK => {
        var wK;
        return null !== (wK = XK.find((wK => wK.includes(KK)))) && void 0 !== wK ? wK : [KK]
      },
      rK = Object.fromEntries(aK.flatMap((KK => {
        let {
          group: wK,
          actions: iK
        } = KK;
        return iK.map((KK => [KK, wK]))
      }))),
      QK = KK => rK[KK],
      WK = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      UK = KK => {
        var wK;
        return [QK(KK), ...null !== (wK = WK[KK]) && void 0 !== wK ? wK : []]
      },
      vK = new Set(["menu", "inventory", "keyboard"]),
      sK = {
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
      jK = new Set(["forward", "backward", "left", "right"])
  },
  13205: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => WK,
      D: () => HK,
      G: () => CK,
      b: () => PK,
      d: () => qK,
      e: () => vK,
      g: () => sK,
      j: () => JK,
      k: () => bK,
      o: () => NK,
      r: () => YK,
      s: () => DK,
      t: () => LK,
      w: () => uK,
      z: () => hK
    });
    var pK = iK(13213),
      aK = iK(13217),
      AK = iK(13175),
      XK = iK(13232);
    const VK = KK => {
        var wK, iK;
        return null !== (wK = null === (iK = pK.d.find((wK => {
          let [iK] = wK;
          return iK === KK
        }))) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : KK
      },
      rK = (KK, wK) => {
        var iK;
        const aK = VK(wK);
        return null !== (iK = KK[aK]) && void 0 !== iK ? iK : pK.g[aK]
      },
      QK = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((KK => {
        let [wK, iK] = KK;
        return [
          [wK, iK],
          [iK, wK]
        ]
      }))),
      WK = (KK, wK) => null !== KK && void 0 !== KK ? KK : "nintendo" === wK,
      UK = KK => WK((0, aK.g)().swapConfirmBack, (0, aK.j)()) && QK.get(KK) || KK,
      vK = KK => rK((0, aK.g)().bindings, UK(KK)),
      sK = KK => pK.g[VK(UK(KK))],
      jK = Object.keys(pK.g),
      tK = KK => "gameplay" === (0, pK.m)(KK) ? ["gameplay"] : (0, pK.k)(KK),
      RK = (KK, wK) => {
        const iK = tK(wK);
        return tK(KK).some((KK => iK.includes(KK)))
      },
      cK = (KK, wK, iK) => {
        const aK = rK(KK, wK),
          XK = new Set((0, pK.n)(wK)),
          QK = [...XK];
        for (let pK = QK.pop(); pK; pK = QK.pop())
          for (const wK of jK) {
            const AK = rK(KK, wK);
            XK.has(wK) || AK !== iK && AK !== aK || !RK(pK, wK) || (XK.add(wK), QK.push(wK))
          }
        const WK = {
          ...KK
        };
        for (const UK of XK) {
          const wK = rK(KK, UK) === aK ? iK : aK,
            XK = (0, pK.k)(UK).some((KK => pK.j.has(KK)));
          if ((0, AK.I)(wK) && XK) return null;
          WK[VK(UK)] = wK
        }
        for (const AK of Object.keys(WK)) WK[AK] === pK.g[AK] && delete WK[AK];
        return WK
      },
      PK = (KK, wK) => null !== cK((0, aK.g)().bindings, UK(KK), wK),
      uK = (KK, wK) => {
        if (vK(KK) === wK) return !0;
        const iK = cK((0, aK.g)().bindings, UK(KK), wK);
        return !!iK && ((0, aK.m)({
          bindings: iK
        }), !0)
      },
      YK = (KK, wK) => {
        const iK = (0, pK.n)(wK);
        return jK.filter((wK => VK(wK) === wK && !iK.includes(wK) && rK(KK, UK(wK)) !== vK(wK)))
      },
      qK = ["southpaw", "triggersSwapped"],
      gK = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      IK = KK => Object.keys(gK[KK]),
      LK = (KK, wK) => "southpaw" === KK ? wK.swapSticks : IK(KK).every((iK => rK(wK.bindings, iK) === gK[KK][iK])),
      HK = (KK, wK) => {
        const iK = (0, aK.g)();
        let AK = iK.bindings;
        for (const aK of IK(KK)) {
          const iK = wK ? gK[KK][aK] : pK.g[aK];
          if (AK = cK(AK, aK, iK), !AK) return !1
        }
        return (0, aK.m)({
          swapSticks: "southpaw" === KK ? wK : iK.swapSticks,
          bindings: AK
        }), !0
      },
      hK = () => {
        (0, aK.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      NK = () => (0, aK.g)().swapSticks ? "RightStick" : "LeftStick",
      bK = () => (0, aK.g)().swapSticks ? "LeftStick" : "RightStick",
      CK = KK => (0, aK.g)().swapSticks && (0, AK.I)(KK),
      DK = KK => CK(KK) ? NK() : bK(),
      JK = KK => {
        if (pK.v.has(KK)) return NK();
        const wK = pK.r[KK];
        return wK && ("leaderboard" !== wK || (0, XK.i)(KK, (0, XK.e)())) ? vK(wK) : null
      }
  },
  13163: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ControllerCategory: () => sV,
      ControllerGlyph: () => ta,
      ControllerRoot: () => vX,
      PadLobbyShortcuts: () => CX,
      PadSneakChip: () => uX,
      PadTooltip: () => qX,
      attachPressToContinue: () => oX,
      getBoundButton: () => WK.e,
      getControllerSettings: () => vK.g,
      getGlyphForNoaAction: () => WK.j,
      getInventoryCursorState: () => tV,
      getMenuShortcutButton: () => Si,
      getPadGlyphIconName: () => RX,
      getPadGlyphIconUrl: () => cX,
      getPadRepeatTiming: () => tK.e,
      handOverPadFocus: () => cV,
      hasActivePad: () => jV,
      isPadSteppingSlots: () => RV
    });
    const pK = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var aK = iK(1496),
      AK = iK(1921),
      XK = iK(13168),
      VK = iK(78),
      rK = iK(26),
      QK = iK(29),
      WK = iK(13205),
      UK = iK(13235),
      vK = iK(13217),
      sK = iK(13241),
      jK = iK(13175),
      tK = iK(13661),
      RK = iK(13668),
      cK = iK(2309);
    const PK = (KK, wK, iK) => Math.max(wK, Math.min(iK, KK)),
      uK = KK => Math.min(KK.width, KK.height) / 720,
      YK = KK => Math.max(.15, KK);
    class qK {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(KK, wK) {
        const iK = Math.hypot(KK.x, KK.y) >= (KK => Math.max(.3, KK))(wK);
        return this.locked ? (this.locked = iK, !1) : iK
      }
    }
    const gK = (KK, wK) => {
        const iK = PK(wK.dtMs, 0, 100),
          pK = iK / 1e3,
          aK = uK(wK.viewport) * (wK.cursorSpeedPercent / 100),
          AK = (0, jK.m)(wK.stick, YK(wK.moveDeadzone)),
          XK = Math.hypot(AK.x, AK.y),
          VK = ((KK, wK, iK) => {
            if (wK < .3) return 0;
            const pK = iK / 350;
            return wK >= .85 ? Math.min(1, KK + pK) : Math.max(0, KK - pK)
          })(KK.speedRamp, XK, iK);
        let rK = KK.x,
          QK = KK.y;
        if (XK > 0) {
          const KK = .45 + .55 * VK,
            iK = wK.context.overInteractive ? .45 : 1,
            WK = 1400 * (KK => {
              const wK = PK(KK, 0, 1);
              return .3 * wK + .7 * wK * wK
            })(XK) * aK * KK * iK;
          rK += AK.x / XK * WK * pK, QK += AK.y / XK * WK * pK
        }
        const WK = Math.hypot(wK.dpad.x, wK.dpad.y);
        if (WK > 0) {
          const KK = 500 * aK;
          rK += wK.dpad.x / WK * KK * pK, QK += wK.dpad.y / WK * KK * pK
        }
        const UK = wK.context.magnetTarget;
        if (UK && XK < .3 && 0 === WK) {
          const KK = ((KK, wK, iK, pK, aK) => {
            const AK = wK.x - KK.x,
              XK = wK.y - KK.y,
              VK = Math.hypot(AK, XK);
            if (0 === VK) return {
              x: 0,
              y: 0
            };
            const rK = Math.min(VK, aK * (1 - pK / .3));
            let QK = AK / VK * rK,
              WK = XK / VK * rK;
            if (pK > 0) {
              const KK = iK.x / pK,
                wK = iK.y / pK,
                aK = QK * KK + WK * wK;
              aK < 0 && (QK -= aK * KK, WK -= aK * wK)
            }
            return {
              x: QK,
              y: WK
            }
          })({
            x: rK,
            y: QK
          }, UK, AK, XK, 120 * uK(wK.viewport) * pK);
          rK += KK.x, QK += KK.y
        }
        return {
          x: PK(rK, 0, Math.max(0, wK.viewport.width - 1)),
          y: PK(QK, 0, Math.max(0, wK.viewport.height - 1)),
          speedRamp: VK
        }
      },
      IK = KK => {
        const wK = (0, jK.m)(KK, .2);
        return 0 !== wK.x || 0 !== wK.y
      },
      LK = (KK, wK) => {
        const iK = (0, jK.m)(KK, .2),
          pK = Math.hypot(iK.x, iK.y);
        if (0 === pK) return {
          x: 0,
          y: 0
        };
        const aK = pK * pK * 1600,
          AK = PK(wK, 0, 100) / 1e3;
        return {
          x: iK.x / pK * aK * AK,
          y: iK.y / pK * aK * AK
        }
      };
    var HK = iK(6006),
      hK = iK(59),
      NK = iK(1340),
      bK = iK.n(NK),
      CK = iK(1368);
    let DK = 0,
      JK = !1;
    class MK {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(KK) {
        this.element = KK, this.shownKey = "", this.gap = null
      }
      show(KK) {
        const wK = this.element;
        if (!wK) return;
        const iK = KK ? this.keepOnScreen(wK, KK) : null,
          pK = iK ? `${iK.left},${iK.top},${iK.width},${iK.height}` : "";
        if (pK === this.shownKey) return;
        const aK = "" === this.shownKey;
        this.shownKey = pK, wK.classList.toggle("Visible", null !== iK), iK && (wK.classList.toggle("Snap", aK), wK.style.width = `${iK.width}px`, wK.style.height = `${iK.height}px`, wK.style.transform = `translate(${iK.left}px, ${iK.top}px)`, aK && (wK.offsetWidth, wK.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(KK, wK) {
        var iK;
        const pK = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!JK){JK=!0;const KK=document.createElement("div");KK.setAttribute("aria-hidden","true"),KK.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(KK),new ResizeObserver((()=>{DK++})).observe(KK)}return String(DK)})()}`;
        (null === (iK = this.gap) || void 0 === iK ? void 0 : iK.key) !== pK && (this.gap = {
          px: parseFloat(getComputedStyle(KK).paddingLeft) || 0,
          key: pK
        });
        const aK = this.gap.px + 2,
          AK = Math.max(wK.left, aK),
          XK = Math.max(wK.top, aK),
          VK = Math.min(wK.left + wK.width, window.innerWidth - aK),
          rK = Math.min(wK.top + wK.height, window.innerHeight - aK);
        return VK <= AK || rK <= XK ? wK : {
          left: AK,
          top: XK,
          width: VK - AK,
          height: rK - XK
        }
      }
    }
    const OK = KK => {
      let {
        placer: wK,
        className: iK
      } = KK;
      const pK = (0, hK.useCallback)((KK => {
        wK.setElement(KK)
      }), [wK]);
      return (0, CK.jsx)("div", {
        ref: pK,
        className: bK()("PadReticle", iK),
        "aria-hidden": !0
      })
    };
    var dK = iK(13670);
    const fK = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const eK = new class {
      constructor() {
        this.state = fK, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(KK) {
        if (wK = this.state, iK = KK, (wK.visible || iK.visible) && (wK.visible !== iK.visible || wK.x !== iK.x || wK.y !== iK.y || wK.pressed !== iK.pressed)) {
          var wK, iK;
          this.state = KK;
          for (const wK of this.listeners) wK(KK)
        }
      }
      hide() {
        this.set(fK)
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
    };
    var oK = iK(13679);
    const FK = (KK, wK) => {
        let {
          kind: iK,
          holding: pK,
          hasPress: aK,
          hasBack: AK,
          slotHasItem: XK
        } = wK;
        switch (KK) {
          case "primary":
            return "slot" === iK ? "slotPrimary" : "recipe" === iK || "button" === iK ? aK ? "pressPrimary" : "click" : "textField" === iK ? "openKeyboard" : null;
          case "secondary":
            return "slot" === iK ? "slotSecondary" : "button" !== iK && "recipe" !== iK || !aK ? null : "pressSecondary";
          case "quickMove":
            return "slot" === iK && XK ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === iK && XK && !pK ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return pK ? "cancel" : AK ? "pressBack" : "close"
        }
      },
      ZK = KK => {
        const wK = [];
        if (KK.hotbarPicking) return wK.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), wK.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), wK;
        if (KK.holding) "slot" === KK.kind ? (wK.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), wK.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === KK.kind && wK.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), wK.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), wK.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), KK.openButtonCloses && wK.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var iK;
          "slot" === KK.kind && KK.slotHasItem ? (wK.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), wK.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), wK.push({
            actions: ["inventoryQuickMove"],
            labelKey: KK.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), wK.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), wK.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== KK.kind && "recipe" !== KK.kind || !KK.pressHints ? "button" === KK.kind || "recipe" === KK.kind ? wK.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === KK.kind && wK.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (KK.pressHints.primary && wK.push({
            actions: ["inventoryPrimary"],
            labelKey: KK.pressHints.primary
          }), KK.pressHints.secondary && wK.push({
            actions: ["inventorySecondary"],
            labelKey: KK.pressHints.secondary
          }));
          const pK = null === (iK = KK.pressHints) || void 0 === iK ? void 0 : iK.back;
          pK && wK.push({
            actions: ["inventoryClose"],
            labelKey: pK
          });
          const aK = [];
          KK.openButtonCloses && aK.push("inventory"), pK || aK.push("inventoryClose"), aK.length > 0 && wK.push({
            actions: aK,
            labelKey: "inventoryClose"
          })
        }
        return wK.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), KK.hasCategories ? wK.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : KK.hasList && wK.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), wK
      };
    var xK = iK(13682),
      yK = iK(3336);
    class zK {
      constructor(KK) {
        this.probes = KK, this.byContainer = new Map, this.byParent = new Map
      }
      find(KK, wK) {
        const iK = (0, HK.g)(KK, "y", wK);
        if (!iK) return null;
        let pK = this.byContainer.get(iK);
        return pK || (this.probes.push({
          element: iK,
          rect: GK(iK.getBoundingClientRect())
        }), pK = {
          container: iK,
          box: (0, HK.k)(iK),
          group: TK(iK)
        }, this.byContainer.set(iK, pK)), pK
      }
      findForParent(KK, wK) {
        let iK = this.byParent.get(KK);
        return void 0 === iK && (iK = this.find(KK, wK), this.byParent.set(KK, iK)), iK
      }
    }
    const SK = new WeakMap;
    let mK = 0;
    const TK = KK => {
        let wK = SK.get(KK);
        return wK || (wK = "el:" + mK++, SK.set(KK, wK)), wK
      },
      GK = KK => ({
        left: KK.left,
        top: KK.top,
        width: KK.width,
        height: KK.height
      }),
      EK = KK => KK.width > 0 && KK.height > 0,
      kK = (KK, wK) => EK(KK) && KK.left + KK.width > 0 && KK.top + KK.height > 0 && KK.left < wK.width && KK.top < wK.height,
      lK = (KK, wK, iK) => {
        const pK = KK.top + KK.height / 2;
        return kK(KK, wK) && (!iK || pK >= iK.top && pK <= iK.bottom)
      },
      nK = KK => ({
        x: KK.left + KK.width / 2,
        y: KK.top + KK.height / 2
      }),
      BK = (KK, wK, iK) => KK < 0 ? iK >= 0 ? 0 : wK - 1 : ((KK + iK) % wK + wK) % wK,
      Kw = KK => "Left" === KK || "Right" === KK,
      ww = (KK, wK, iK) => {
        const pK = Kw(iK),
          aK = pK ? KK.top : KK.left,
          AK = pK ? KK.height : KK.width,
          XK = pK ? wK.top : wK.left,
          VK = pK ? wK.height : wK.width,
          rK = Math.max(0, Math.max(XK - (aK + AK), aK - (XK + VK)));
        return AK > 1.5 * VK ? {
          gap: rK,
          offset: Math.max(0, XK - aK) + .1 * Math.max(0, aK - XK)
        } : {
          gap: rK,
          offset: Math.abs(XK + VK / 2 - (aK + AK / 2))
        }
      },
      iw = (KK, wK, iK) => {
        const pK = ((KK, wK, iK) => {
          const pK = nK(KK),
            aK = nK(wK),
            AK = Kw(iK) ? Math.min(KK.width, wK.width) / 4 : Math.min(KK.height, wK.height) / 4;
          switch (iK) {
            case "Right":
              return aK.x - pK.x >= AK ? Math.max(0, wK.left - (KK.left + KK.width)) : null;
            case "Left":
              return pK.x - aK.x >= AK ? Math.max(0, KK.left - (wK.left + wK.width)) : null;
            case "Down":
              return aK.y - pK.y >= AK ? Math.max(0, wK.top - (KK.top + KK.height)) : null;
            case "Up":
              return pK.y - aK.y >= AK ? Math.max(0, KK.top - (wK.top + wK.height)) : null
          }
        })(KK, wK, iK);
        if (null === pK) return null;
        const aK = ww(KK, wK, iK);
        return pK + 3 * aK.gap + .5 * aK.offset
      },
      pw = (KK, wK) => wK.visible || null !== wK.scrollGroup && wK.scrollGroup === KK.scrollGroup,
      aw = (KK, wK, iK, pK) => {
        let aK = null,
          AK = 1 / 0;
        for (const XK of wK) {
          if (XK.key === KK.key || !pw(KK, XK) || !pK(XK)) continue;
          const wK = iw(KK.rect, XK.rect, iK);
          null !== wK && wK < AK && (aK = XK, AK = wK)
        }
        return aK
      },
      Aw = (KK, wK, iK) => {
        const pK = aw(KK, wK, iK, (() => !0));
        if (!pK || Kw(iK) || null === KK.scrollGroup || pK.scrollGroup === KK.scrollGroup) return pK;
        const aK = aw(KK, wK, iK, (wK => 0 === ww(KK.rect, wK.rect, iK).gap));
        return null !== aK && void 0 !== aK ? aK : pK
      },
      Xw = (KK, wK, iK) => {
        let pK = null,
          aK = 1 / 0;
        for (const AK of wK) {
          if (!AK.visible || iK && !iK(AK)) continue;
          const wK = nK(AK.rect),
            XK = Math.hypot(wK.x - KK.x, wK.y - KK.y);
          XK < aK && (pK = AK, aK = XK)
        }
        return pK
      },
      Vw = KK => {
        const {
          rect: wK,
          clip: iK
        } = KK;
        if (!iK) return wK;
        const pK = Math.max(wK.left, iK.left),
          aK = Math.max(wK.top, iK.top);
        return {
          left: pK,
          top: aK,
          width: Math.min(wK.left + wK.width, iK.left + iK.width) - pK,
          height: Math.min(wK.top + wK.height, iK.top + iK.height) - aK
        }
      },
      rw = (KK, wK) => wK.x >= KK.left && wK.x < KK.left + KK.width && wK.y >= KK.top && wK.y < KK.top + KK.height,
      Qw = (KK, wK) => {
        let iK = null,
          pK = 1 / 0;
        for (const aK of wK) {
          const wK = Vw(aK);
          (aK.visible || aK.clip) && rw(wK, KK) && (wK.width * wK.height < pK && (iK = aK, pK = wK.width * wK.height))
        }
        return iK
      },
      Ww = KK => {
        let wK = null;
        for (const iK of KK) {
          if (!iK.visible) continue;
          if (!wK) {
            wK = iK;
            continue
          }
          const KK = Math.min(wK.rect.height, iK.rect.height) / 2,
            pK = iK.rect.top - wK.rect.top;
          (pK < -KK || Math.abs(pK) <= KK && iK.rect.left < wK.rect.left) && (wK = iK)
        }
        return wK
      },
      Uw = (KK, wK, iK, pK, aK) => {
        const AK = aK % wK,
          XK = Math.floor(aK / wK);
        return {
          left: KK.left + AK * iK,
          top: KK.top + XK * pK,
          width: KK.width,
          height: KK.height
        }
      },
      vw = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      sw = ".LazyLoadedItemWrapper",
      jw = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      tw = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      Rw = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Pw = KK => KK.hasAttribute("data-inven-idx") ? "slot" : KK.hasAttribute("data-recipe-key") ? "recipe" : KK.hasAttribute("data-craft-ingredient") || (0, yK.s)(KK) ? "info" : (0, dK.P)(KK) ? "textField" : "button",
      uw = (KK, wK) => "slot" === wK ? Number(KK.getAttribute("data-inven-idx")) : null,
      Yw = KK => KK.matches(sw) ? KK.querySelector(jw) : KK,
      qw = KK => {
        var wK, iK;
        return {
          element: KK,
          recipe: null !== (wK = KK && (null === (iK = Yw(KK)) || void 0 === iK ? void 0 : iK.getAttribute("data-recipe-key"))) && void 0 !== wK ? wK : null
        }
      },
      gw = KK => {
        const wK = Yw(KK);
        if (!wK) return {
          kind: "pending",
          idx: null
        };
        const iK = Pw(wK);
        return {
          kind: iK,
          idx: uw(wK, iK)
        }
      },
      Iw = KK => {
        const wK = [];
        for (const [iK, pK] of tw) {
          KK.matches(pK) && wK.push([iK, KK]);
          for (const aK of KK.querySelectorAll(pK)) wK.push([iK, aK])
        }
        return wK
      },
      Lw = (KK, wK) => {
        for (const [iK, pK] of KK)
          if (pK.contains(wK)) return iK;
        return "other"
      },
      Hw = (KK, wK, iK, pK, aK, AK, XK, VK) => {
        var rK;
        const QK = KK.children,
          WK = GK(QK[0].getBoundingClientRect()),
          UK = [{
            element: QK[0],
            rect: WK
          }];
        if (AK.push(UK[0]), 0 === WK.width || 0 === WK.height) return;
        let vK = 1;
        for (; vK < QK.length && Math.abs(QK[vK].getBoundingClientRect().top - WK.top) < 1;) vK++;
        const sK = KK => {
            const wK = {
              element: QK[KK],
              rect: GK(QK[KK].getBoundingClientRect())
            };
            return AK.push(wK), UK.push(wK), wK.rect
          },
          jK = vK > 1 ? sK(1).left - WK.left : WK.width,
          tK = QK.length > vK ? sK(vK).top - WK.top : WK.height,
          RK = XK.find(KK, wK);
        let cK = null;
        if (RK) {
          var PK;
          const {
            container: KK,
            box: wK
          } = RK;
          cK = null !== (PK = VK.get(KK)) && void 0 !== PK ? PK : null, cK || (cK = {
            top: KK.scrollTop,
            left: KK.scrollLeft,
            box: wK,
            viewport: pK,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, VK.set(KK, cK)), cK.probes.push(...UK)
        }
        const uK = aK.length;
        for (let IK = 0; IK < QK.length; IK++) {
          var YK, qK, gK;
          const KK = QK[IK],
            wK = Uw(WK, vK, jK, tK, IK),
            AK = KK.firstElementChild ? KK.querySelector(jw) : null,
            XK = AK ? Pw(AK) : "pending";
          aK.push({
            key: TK(KK),
            rect: wK,
            panel: iK,
            scrollGroup: null !== (YK = null === RK || void 0 === RK ? void 0 : RK.group) && void 0 !== YK ? YK : null,
            visible: lK(wK, pK, null === RK || void 0 === RK ? void 0 : RK.box),
            clip: null !== (qK = null === RK || void 0 === RK ? void 0 : RK.box) && void 0 !== qK ? qK : null,
            element: KK,
            kind: XK,
            idx: AK ? uw(AK, XK) : null,
            scrollContainer: null !== (gK = null === RK || void 0 === RK ? void 0 : RK.container) && void 0 !== gK ? gK : null
          })
        }
        null === (rK = cK) || void 0 === rK || rK.targets.push(...aK.slice(uK))
      },
      hw = KK => KK instanceof Element && null !== KK.closest(sw),
      Nw = KK => null !== KK.scrollContainer && hw(KK.element);
    class bw {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(KK, wK, iK, pK) {
        this.latched = {
          source: KK,
          focusKey: wK,
          sinceMs: iK,
          hold: {
            id: ++this.presses,
            holdMs: pK
          }
        }
      }
      update(KK, wK, iK) {
        const pK = this.latched;
        return pK ? KK && wK === pK.focusKey ? iK - pK.sinceMs < pK.hold.holdMs ? null : (this.latched = null, pK.source) : (this.latched = null, null) : null
      }
      getHold() {
        var KK, wK;
        return null !== (KK = null === (wK = this.latched) || void 0 === wK ? void 0 : wK.hold) && void 0 !== KK ? KK : null
      }
      reset() {
        this.latched = null
      }
    }
    var Cw = iK(13689);
    const Dw = {
        kind: "none"
      },
      Jw = KK => ({
        x: KK.clientX,
        y: KK.clientY
      }),
      Mw = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Ow {
      constructor() {
        this.hovered = Dw, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(KK, wK, iK, pK, aK) {
        const AK = null !== wK ? {
            kind: "slot",
            idx: wK
          } : iK ? {
            kind: "element",
            element: iK
          } : Dw,
          XK = `${aK}|${Math.round(pK.clientX)},${Math.round(pK.clientY)}`,
          VK = (rK = this.hovered, QK = AK, "slot" === rK.kind && "slot" === QK.kind ? rK.idx === QK.idx : "element" === rK.kind && "element" === QK.kind ? rK.element === QK.element : rK.kind === QK.kind);
        var rK, QK;
        if (VK && XK === this.signature) return;
        const WK = !VK || aK !== this.holding || "" === this.signature;
        this.signature = XK, this.holding = aK, this.lastPoint = pK;
        const UK = this.hovered;
        if (this.hovered = AK, "slot" === AK.kind) return this.leaveElement(UK, null, pK), void(WK ? KK.hover(AK.idx, pK) : KK.moveTo(pK));
        if (VK) return void("element" === AK.kind ? (0, dK.r)(AK.element, AK.element, Jw(pK)) : KK.hover(null, pK));
        KK.hover(null, pK);
        const vK = "element" === AK.kind ? AK.element : null;
        "element" === UK.kind ? (0, dK.r)(UK.element, vK, Jw(pK)) : vK && (0, dK.r)(null, vK, Jw(pK))
      }
      invalidate() {
        this.signature = ""
      }
      clear(KK) {
        const wK = this.hovered;
        this.hovered = Dw, this.signature = "", "none" !== wK.kind && (this.leaveElement(wK, null, this.lastPoint), KK && "slot" === wK.kind && KK.hover(null, this.lastPoint))
      }
      leaveElement(KK, wK, iK) {
        "element" === KK.kind && (0, dK.r)(KK.element, wK, Jw(iK))
      }
    }
    class dw {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(KK, wK) {
        IK(KK) && (this.lastTiltedMs = wK)
      }
      allowsClick(KK) {
        return KK - this.lastTiltedMs > 150
      }
    }
    class fw {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(KK) {
        return 0 !== (0, jK.m)(KK, .2).y
      }
      step(KK, wK, iK) {
        KK !== this.container && (this.container = KK, this.remainder = 0);
        const pK = LK(wK, iK).y;
        if (0 === pK) return this.remainder = 0, !1;
        const aK = this.remainder + pK,
          AK = Math.trunc(aK);
        if (this.remainder = aK - AK, 0 === AK) return !1;
        const XK = KK.scrollTop;
        return KK.scrollTop = XK + AK, KK.scrollTop !== XK
      }
      current() {
        var KK;
        return null !== (KK = this.container) && void 0 !== KK && KK.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var ew = iK(13691);
    const ow = "[data-pad-inventory-default]",
      Fw = ".HotBarGameItemsContainer .InvenItem.Selected",
      Zw = {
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
      xw = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      yw = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      zw = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Sw = [...yw, ...zw],
      mw = () => {
        return KK = (0, WK.e)("inventory"), !Sw.map(WK.e).includes(KK) && !(0, jK.I)(KK);
        var KK
      },
      Tw = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Gw = (KK, wK) => {
        const iK = !(null === wK || void 0 === wK || !wK.isHolding());
        return function(KK, wK) {
          const iK = KK.find((KK => KK.visible && wK(KK)));
          if (iK) return iK;
          for (var pK = arguments.length, aK = new Array(pK > 2 ? pK - 2 : 0), AK = 2; AK < pK; AK++) aK[AK - 2] = arguments[AK];
          for (const XK of aK) {
            const wK = Ww(KK.filter(XK));
            if (wK) return wK
          }
          return Ww(KK)
        }(KK, (KK => {
          const {
            element: wK
          } = KK;
          return wK.matches(ow) || null !== wK.querySelector(ow) || wK.matches(Fw)
        }), (KK => "slot" === KK.kind ? iK || null !== KK.idx && !(null === wK || void 0 === wK || !wK.hasItemAt(KK.idx)) : "recipe" === KK.kind || "pending" === KK.kind), (KK => "slot" === KK.kind || "button" === KK.kind))
      };
    class Ew {
      constructor() {
        this.set = null, this.observer = new MutationObserver((KK => {
          KK.some((KK => !hw(KK.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = KK => {
          this.scrolled(KK.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const KK = [],
              wK = [];
            let iK = !1;
            const pK = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              aK = new Map,
              AK = new zK(wK);
            for (const UK of document.querySelectorAll(vw)) {
              const WK = Iw(UK);
              iK ||= null !== UK.querySelector(".CreativeCategoryTab");
              for (const iK of UK.querySelectorAll(`${sw}:first-child`)) {
                const XK = iK.parentElement;
                Hw(XK, UK, Lw(WK, XK), pK, KK, wK, AK, aK)
              }
              for (const iK of UK.querySelectorAll(jw)) {
                var XK, VK, rK, QK;
                if (iK.closest(sw) || iK.closest("[data-pad-ignore]")) continue;
                const vK = null === (XK = iK.parentElement) || void 0 === XK ? void 0 : XK.closest(jw);
                if (vK && UK.contains(vK)) continue;
                const sK = Pw(iK),
                  jK = uw(iK, sK);
                if (-1 === jK) continue;
                const tK = GK(iK.getBoundingClientRect());
                wK.push({
                  element: iK,
                  rect: tK
                });
                const RK = AK.findForParent(iK.parentElement, UK),
                  cK = RK && !aK.has(RK.container) ? RK : null;
                (cK ? EK(tK) : kK(tK, pK)) && KK.push({
                  key: TK(iK),
                  rect: tK,
                  panel: Lw(WK, iK),
                  scrollGroup: null !== (VK = null === cK || void 0 === cK ? void 0 : cK.group) && void 0 !== VK ? VK : null,
                  visible: lK(tK, pK, null === cK || void 0 === cK ? void 0 : cK.box),
                  clip: null !== (rK = null === cK || void 0 === cK ? void 0 : cK.box) && void 0 !== rK ? rK : null,
                  element: iK,
                  kind: sK,
                  idx: jK,
                  scrollContainer: null !== (QK = null === cK || void 0 === cK ? void 0 : cK.container) && void 0 !== QK ? QK : null
                })
              }
            }
            for (const [UK, vK] of aK) vK.holdsOthers = wK.some((KK => KK.element !== UK && UK.contains(KK.element) && !KK.element.closest(sw)));
            const WK = new Map;
            for (const UK of KK) WK.set(UK.element, UK);
            return {
              targets: KK,
              byElement: WK,
              hasCategories: iK,
              probes: wK,
              scrollers: aK
            }
          })(), this.observer.disconnect();
          for (const KK of document.querySelectorAll(vw)) this.observer.observe(KK, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(KK) {
        !this.set || KK instanceof Element && ((KK, wK) => {
          const iK = KK.scrollers.get(wK);
          if (!iK || iK.holdsOthers || wK.scrollLeft !== iK.left) return !1;
          const pK = wK.scrollTop - iK.top;
          if (0 === pK) return !0;
          iK.top = wK.scrollTop;
          for (const aK of iK.probes) aK.rect.top -= pK;
          for (const aK of iK.targets) aK.rect.top -= pK, aK.visible = lK(aK.rect, iK.viewport, iK.box);
          return !0
        })(this.set, KK) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((KK => {
          return wK = KK.rect, iK = KK.element.getBoundingClientRect(), !(wK.left === iK.left && wK.top === iK.top && wK.width === iK.width && wK.height === iK.height);
          var wK, iK
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const kw = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(jK.D.map((KK => [KK, (0, tK.b)(jK.G)]))), this.stickRepeat = new jK.c((0, tK.b)(jK.ib)), this.pageUpTimer = (0, tK.b)(jK.db), this.pageDownTimer = (0, tK.b)(jK.db), this.stickGate = new qK, this.pointer = null, this.activePress = null, this.dropLatch = new bw, this.scroller = new fw, this.scrollStickClick = new dw, this.hover = new Ow, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new MK, this.targets = new Ew, this.hasCategories = !1, this.wasShowing = !1, this.state = Cw.d, this.isActive = () => (0, xK.e)(), this.isShowing = () => "inventory" === UK.b.getActiveConsumerName() && (0, sK.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, xK.d)()), (0, xK.e)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var KK;
            this.reopenSlotIdx = null !== (KK = this.focused ? gw(this.focused).idx : null) && void 0 !== KK ? KK : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, xK.o)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = KK => {
            (0, VK.unstable_batchedUpdates)((() => {
              this.frame(KK)
            }))
          }, this.shouldBlockRealPointer = KK => KK.isTrusted && !(0, cK.q)(KK) && this.isShowing(), this.noteRealPointer = KK => {
            KK instanceof MouseEvent && KK.isTrusted && !(0, cK.q)(KK) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = KK.clientX, this.lastRealPointer.y = KK.clientY)
          }, this.wakePressActs = KK => {
            var wK;
            return KK === (0, WK.e)("inventoryClose") ? !(null !== (wK = (0, xK.d)()) && void 0 !== wK && wK.isHolding()) : !(KK !== (0, WK.e)("inventory") || !mw()) || ((0, jK.I)(KK) ? this.isNavButton(KK) : zw.some((wK => (0, WK.e)(wK) === KK)))
          }
        }
        frame(KK) {
          var wK, iK, pK, aK, AK;
          const XK = (0, xK.d)();
          if (!(0, sK.l)()) return void(this.wasShowing && (this.endInteraction(XK), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), KK.wokeDevice && this.focusWakePointer(!(null === XK || void 0 === XK || !XK.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, vK.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const VK = performance.now();
          this.handleNavigation(KK, VK), this.handlePanels(KK), this.handlePaging(KK, VK), this.handleScroll(KK), this.handleButtons(KK, VK, XK), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const rK = this.ensureFocus(),
            QK = this.focusContext(XK);
          this.ring.show(rK);
          const UK = "slot" === QK.kind ? QK.idx : null,
            jK = null !== (wK = null === (iK = QK.actionElement) || void 0 === iK ? void 0 : iK.querySelector(".DoCraftItem")) && void 0 !== wK ? wK : QK.actionElement;
          this.pointer ? (this.hover.sync(XK, UK, jK, ((KK, wK) => {
            const iK = wK ? Mw() : 0;
            return {
              clientX: KK.x - iK,
              clientY: KK.y - iK
            }
          })(this.pointer, QK.holding), QK.holding), eK.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: KK.isHeld((0, WK.e)("inventoryPrimary"))
          })) : rK && this.focused && this.hover.sync(XK, UK, jK, ((KK, wK) => {
            if (!wK) return {
              clientX: KK.left + KK.width - 10,
              clientY: KK.top + KK.height / 2 - 10
            };
            const iK = Mw();
            return {
              clientX: KK.left + KK.width / 2 - iK,
              clientY: KK.top + KK.height / 2 - iK
            }
          })(rK, QK.holding), QK.holding), this.publishState({
            showing: !0,
            kind: QK.kind,
            holding: QK.holding,
            slotHasItem: QK.slotHasItem,
            pressHints: null !== (pK = null === (aK = QK.press) || void 0 === aK ? void 0 : aK.hints) && void 0 !== pK ? pK : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Nw(this.focusTarget),
            openButtonCloses: mw(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === QK.kind && !(null === (AK = QK.actionElement) || void 0 === AK || !AK.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(KK) {
          var wK;
          const iK = (0, sK.e)();
          if (!iK) return;
          this.targets.revalidate();
          const pK = this.getTargets().targets;
          this.setFocus(null !== (wK = Qw(iK, pK)) && void 0 !== wK ? wK : KK ? Xw(iK, pK, (KK => {
            let {
              rect: wK
            } = KK;
            const pK = Math.max(wK.left - iK.x, 0, iK.x - (wK.left + wK.width)),
              aK = Math.max(wK.top - iK.y, 0, iK.y - (wK.top + wK.height));
            return Math.hypot(pK, aK) <= Math.min(wK.width, wK.height) / 2
          })) : null, !1), "cursor" === (0, vK.g)().inventoryNavigation && (this.pointer = {
            x: iK.x,
            y: iK.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const KK = this.lastRealPointer;
          if (!KK || "keyboardMouse" !== rK.e.get("activeInputDevice")) return;
          const wK = document.elementFromPoint(KK.x, KK.y);
          wK && (0, dK.r)(null, wK, KK)
        }
        endInteraction(KK) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const wK of this.dpadTimers.values()) wK.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(KK), this.ring.hide(), this.releasePointer(), this.publishState(Cw.d)
        }
        getTargets() {
          const KK = this.targets.get();
          return this.hasCategories = KK.hasCategories, KK
        }
        currentTarget() {
          var KK;
          return this.focused && null !== (KK = this.getTargets().byElement.get(this.focused)) && void 0 !== KK ? KK : null
        }
        readFocusRect() {
          const KK = this.focused;
          if (null === KK || void 0 === KK || !KK.isConnected || !KK.closest(vw)) return null;
          const wK = KK.getBoundingClientRect();
          return wK.width > 0 && wK.height > 0 ? {
            left: wK.left,
            top: wK.top,
            width: wK.width,
            height: wK.height
          } : null
        }
        ensureFocus() {
          const KK = this.readFocusRect();
          if (KK || this.pointer) return KK;
          const {
            targets: wK,
            byElement: iK
          } = this.getTargets();
          let pK = null,
            aK = !1;
          if (this.lastRect) pK = Xw(nK(this.lastRect), wK);
          else {
            var AK, XK;
            const KK = ((KK, wK) => {
                const iK = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return iK ? Gw(KK.filter((KK => iK.contains(KK.element))), wK) : null
              })(wK, (0, xK.d)()),
              VK = wK.find((KK => null !== KK.idx && KK.idx === this.reopenSlotIdx)),
              rK = document.querySelector(Fw);
            aK = null !== KK || void 0 !== VK, pK = null !== (AK = null !== (XK = null !== KK && void 0 !== KK ? KK : VK) && void 0 !== XK ? XK : rK && iK.get(rK)) && void 0 !== AK ? AK : Ww(wK)
          }
          return this.setFocus(pK, aK), this.lastRect
        }
        setFocus(KK) {
          let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          KK && (this.focused = KK.element, this.focusTarget = KK, this.panelMemory.set(KK.panel, KK.element), wK && KK.scrollContainer && ((KK, wK) => {
            const iK = KK.getBoundingClientRect(),
              pK = (0, HK.k)(wK),
              aK = wK.scrollTop;
            return iK.top < pK.top ? wK.scrollTop -= pK.top - iK.top : iK.bottom > pK.bottom && (wK.scrollTop += iK.bottom - pK.bottom), wK.scrollTop !== aK
          })(KK.element, KK.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, vK.g)().inventoryNavigation) {
              if (this.lastRect) {
                const KK = nK(this.lastRect);
                this.pointer = {
                  x: KK.x,
                  y: KK.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const KK = this.lastRect ? nK(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: KK.x,
            y: KK.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, eK.hide()
        }
        hoverAtPointer() {
          var KK;
          const wK = Qw(this.pointer, this.getTargets().targets);
          this.focusTarget = wK, (null === wK || void 0 === wK ? void 0 : wK.element) !== this.focused && (this.focused = null !== (KK = null === wK || void 0 === wK ? void 0 : wK.element) && void 0 !== KK ? KK : null, wK && (this.panelMemory.set(wK.panel, wK.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(KK, wK) {
          const iK = this.focusTarget,
            pK = iK && (0, vK.g)().cursorMagnetism ? nK(Vw(iK)) : null;
          this.pointer = gK(this.pointer, {
            stick: KK.leftStick,
            moveDeadzone: (0, vK.g)().moveDeadzone,
            dpad: wK,
            dtMs: KK.dtMs,
            cursorSpeedPercent: (0, vK.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: pK
            }
          })
        }
        move(KK) {
          this.targets.revalidate();
          const wK = this.currentTarget();
          wK && this.setFocus(Aw(wK, this.getTargets().targets, KK))
        }
        step(KK) {
          const wK = this.pointer;
          if (wK && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((KK, wK, iK) => {
            var pK;
            const aK = {
              key: "",
              rect: {
                left: KK.x,
                top: KK.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (pK = Aw(aK, wK, iK)) && void 0 !== pK ? pK : Xw(KK, wK)
          })(wK, this.getTargets().targets, KK));
          this.move(KK)
        }
        isNavButton(KK) {
          return !yw.some((wK => (0, WK.e)(wK) === KK)) && !(KK === (0, WK.e)("inventory") && mw())
        }
        handleNavigation(KK, wK) {
          const iK = (0, vK.g)().inventoryNavigation,
            pK = {
              x: 0,
              y: 0
            };
          let aK = null;
          for (const rK of jK.D) {
            const AK = this.isNavButton(rK) && KK.isHeld(rK);
            AK && (pK.x += Zw[rK].x, pK.y += Zw[rK].y), this.dpadTimers.get(rK).update(AK, wK) && "cursor" !== iK && (aK ??= rK)
          }
          const AK = this.stickGate.update(KK.leftStick, (0, vK.g)().moveDeadzone);
          if (aK && (this.step(aK), this.stickGate.lock()), "slot" !== iK) {
            const wK = ((KK, wK, iK, pK) => "hybrid" !== KK ? "cursor" === KK : !pK && (wK || iK))(iK, null !== this.pointer, AK, null !== aK);
            return wK && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(KK, "cursor" === iK ? pK : {
              x: 0,
              y: 0
            }))
          }
          const XK = (0, jK.m)(KK.leftStick, (0, vK.g)().moveDeadzone),
            VK = this.stickRepeat.update(AK ? (0, jK.kb)(XK) : null, wK);
          VK && this.move(VK)
        }
        applyCategoryPlace() {
          const KK = this.placeAfterCategory;
          if (!KK) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const wK = Xw(nK(KK.rect), this.getTargets().targets, (wK => wK.scrollGroup === KK.scrollGroup));
          this.setFocus(wK, !1)
        }
        applyFocusRequest() {
          const KK = (0, xK.o)();
          KK && (this.targets.invalidate(), this.setFocus((0, xK.c)(this.getTargets().targets, KK)))
        }
        handlePanels(KK) {
          var wK, iK, pK;
          const aK = KK.wasPressed((0, WK.e)("inventoryPanelPrevious")),
            AK = KK.wasPressed((0, WK.e)("inventoryPanelNext"));
          if (!aK && !AK) return;
          const {
            targets: XK
          } = this.getTargets(), VK = (rK = ((KK, wK) => {
            const iK = [];
            for (const aK of KK) aK.visible && !iK.includes(aK.panel) && iK.push(aK.panel);
            const pK = KK => {
              const pK = wK.indexOf(KK);
              return -1 === pK ? wK.length + iK.indexOf(KK) : pK
            };
            return iK.sort(((KK, wK) => pK(KK) - pK(wK)))
          })(XK, Rw), QK = null !== (wK = null === (iK = this.focusTarget) || void 0 === iK ? void 0 : iK.panel) && void 0 !== wK ? wK : null, UK = AK ? 1 : -1, 0 === rK.length ? null : rK[BK(null === QK ? -1 : rK.indexOf(QK), rK.length, UK)]);
          var rK, QK, UK;
          if (null === VK) return;
          const vK = this.panelMemory.get(VK),
            sK = XK.filter((KK => KK.panel === VK)),
            jK = null !== (pK = sK.find((KK => KK.element === vK && KK.visible))) && void 0 !== pK ? pK : Gw(sK, (0, xK.d)());
          this.setFocus(jK)
        }
        handlePaging(KK, wK) {
          const iK = (0, WK.e)("menuPageUp"),
            pK = (0, WK.e)("menuPageDown"),
            aK = this.pageUpTimer.update(KK.isHeld(iK), wK),
            AK = this.pageDownTimer.update(KK.isHeld(pK), wK);
          if (!aK && !AK) return;
          const XK = AK ? 1 : -1;
          if (!KK.wasPressed(AK ? pK : iK) && this.hasCategories) return;
          if ((KK => {
              const wK = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === wK.length) return !1;
              const iK = wK.findIndex((KK => KK.classList.contains("Selected"))),
                pK = wK[BK(iK, wK.length, KK)];
              return (0, dK.p)(pK, (0, dK.A)(pK)), !0
            })(XK)) {
            var VK, rK;
            this.targets.invalidate();
            const KK = null !== (VK = null === (rK = this.focusTarget) || void 0 === rK ? void 0 : rK.scrollGroup) && void 0 !== VK ? VK : null,
              wK = this.readFocusRect();
            return void(this.placeAfterCategory = null !== KK && wK && !this.pointer ? {
              rect: wK,
              scrollGroup: KK
            } : null)
          }
          const {
            targets: QK
          } = this.getTargets(), UK = this.currentTarget(), vK = UK && Nw(UK) ? UK : QK.find((KK => Nw(KK) && KK.visible));
          if (!vK) return;
          const sK = ((KK, wK, iK, pK) => {
            if (null === KK.scrollGroup) return null;
            const aK = nK(KK.rect),
              AK = aK.x,
              XK = aK.y + ("Down" === iK ? pK : -pK);
            let VK = null,
              rK = 1 / 0;
            for (const QK of wK) {
              if (QK.scrollGroup !== KK.scrollGroup || QK.key === KK.key) continue;
              const wK = nK(QK.rect);
              if ("Down" === iK ? wK.y <= aK.y : wK.y >= aK.y) continue;
              const pK = Math.hypot(wK.x - AK, wK.y - XK);
              pK < rK && (VK = QK, rK = pK)
            }
            return VK
          })(vK, QK, XK > 0 ? "Down" : "Up", vK.scrollContainer.clientHeight);
          this.setFocus(null !== sK && void 0 !== sK ? sK : vK)
        }
        handleScroll(KK) {
          var wK, iK, pK, aK, AK, XK;
          if (!this.scroller.isScrolling(KK.rightStick)) return void this.scroller.reset();
          const {
            targets: VK
          } = this.getTargets(), rK = this.pointer, QK = !rK && this.focusTarget && Nw(this.focusTarget) ? this.focusTarget.scrollContainer : null, WK = rK && (null === (wK = VK.find((KK => KK.clip && rw(KK.clip, rK)))) || void 0 === wK ? void 0 : wK.scrollContainer), UK = null !== (iK = null !== (pK = null !== (aK = this.scroller.current()) && void 0 !== aK ? aK : WK) && void 0 !== pK ? pK : QK) && void 0 !== iK ? iK : null === (AK = VK.find(Nw)) || void 0 === AK ? void 0 : AK.scrollContainer;
          if (!UK || !this.scroller.step(UK, KK.rightStick, KK.dtMs)) return;
          this.targets.scrolled(UK);
          const vK = rK || (null === (XK = this.focusTarget) || void 0 === XK ? void 0 : XK.scrollContainer) !== UK ? null : this.readFocusRect();
          if (!vK) return;
          const sK = (0, HK.k)(UK),
            jK = nK(vK);
          if (jK.y < sK.top || jK.y > sK.bottom) {
            const KK = this.focusTarget.scrollGroup,
              wK = Xw(jK, this.getTargets().targets, (wK => wK.scrollGroup === KK));
            this.setFocus(wK, !1)
          }
        }
        focusContext(KK) {
          const {
            kind: wK,
            idx: iK
          } = this.focused ? gw(this.focused) : {
            kind: null,
            idx: null
          }, pK = this.focused ? Yw(this.focused) : null, aK = pK ? (0, ew.b)(pK) : null;
          return {
            kind: wK,
            idx: iK,
            actionElement: pK,
            press: aK,
            hasPress: null !== aK,
            hasBack: !(null === aK || void 0 === aK || !aK.back),
            holding: KK.isHolding(),
            slotHasItem: null !== iK && KK.hasItemAt(iK)
          }
        }
        handleButtons(KK, wK, iK) {
          var pK, aK;
          if (!this.activePress || KK.isHeld(this.activePress.button) && (pK = this.activePress.target, aK = this.focused, null !== pK.recipe ? qw(aK).recipe === pK.recipe : aK === pK.element) || this.releasePress(), this.scrollStickClick.update(KK.rightStick, wK), !this.handleHotbarPick(KK, iK)) {
            for (const [pK, aK] of xw) {
              const AK = (0, WK.e)(aK);
              if (!KK.wasPressed(AK) || "openButton" === pK && !mw()) continue;
              if ("RS" === AK && !this.scrollStickClick.allowsClick(wK)) continue;
              const XK = this.focusContext(iK),
                VK = FK(pK, XK);
              VK && this.runIntent(VK, XK, AK, iK)
            }
            this.handleDrop(KK, wK, iK)
          }
        }
        handleHotbarPick(KK, wK) {
          const iK = this.hotbarPick;
          if (!iK) return !1;
          const pK = KK.wasPressed((0, WK.e)("inventoryPrimary")) || KK.wasPressed((0, WK.e)("inventoryHotbarSwap"));
          if (!pK && !KK.wasPressed((0, WK.e)("inventoryClose")) && !wK.isHolding()) return !(KK.wasPressed((0, WK.e)("inventory")) && mw());
          const aK = this.focusTarget;
          pK && "hotbar" === (null === aK || void 0 === aK ? void 0 : aK.panel) && null !== aK.idx && aK.idx !== iK.idx && (wK.swapWithHotbar(aK.idx, iK.idx), this.afterAction()), this.hotbarPick = null;
          const AK = iK.element.isConnected ? this.getTargets().byElement.get(iK.element) : void 0;
          return AK && this.setFocus(AK), !0
        }
        startHotbarPick(KK) {
          var wK;
          const {
            targets: iK,
            byElement: pK
          } = this.getTargets(), aK = document.querySelector(Fw), AK = null !== (wK = aK && pK.get(aK)) && void 0 !== wK ? wK : iK.find((KK => "hotbar" === KK.panel));
          AK && this.focused && (this.hotbarPick = {
            idx: KK,
            element: this.focused
          }, this.setFocus(AK))
        }
        focusKey() {
          return this.focused ? TK(this.focused) : null
        }
        handleDrop(KK, wK, iK) {
          const pK = (0, WK.e)("inventoryDrop");
          if (KK.wasPressed(pK)) {
            const KK = (aK = this.focusContext(iK)).holding ? {
              kind: "held"
            } : "slot" === aK.kind && aK.slotHasItem && null !== aK.idx ? {
              kind: "slot",
              idx: aK.idx
            } : null;
            return void(KK && (this.dropFrom(KK, !1, iK), this.dropLatch.press(KK, this.focusKey(), wK, RK.b[(0, vK.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var aK;
          const AK = this.dropLatch.update(KK.isHeld(pK), this.focusKey(), wK);
          AK && ((KK, wK, iK) => "held" === KK.kind ? wK : !wK && iK(KK.idx))(AK, iK.isHolding(), iK.hasItemAt) && (this.dropFrom(AK, !0, iK), this.afterAction())
        }
        dropFrom(KK, wK, iK) {
          "held" === KK.kind ? iK.dropHeld(wK, this.slotPoint()) : iK.dropSlot(KK.idx, wK)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (KK => {
            const wK = nK(KK);
            return {
              clientX: wK.x,
              clientY: wK.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(KK, wK, iK, pK) {
          const aK = wK.idx,
            AK = wK.actionElement;
          switch (AK && Tw.has(KK) && (0, cK.u)(AK), KK) {
            case "slotPrimary":
              pK.primary(aK, this.slotPoint());
              break;
            case "slotSecondary":
              pK.secondary(aK, this.slotPoint());
              break;
            case "slotQuickMove":
              pK.quickMove(aK, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(aK);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(wK.press, "pressPrimary" === KK ? "primary" : "secondary", iK);
              break;
            case "click":
              (0, dK.p)(AK, (0, dK.A)(AK));
              break;
            case "openKeyboard":
              (0, dK.P)(AK) && (0, dK.M)(AK);
              break;
            case "pressBack":
              wK.press.back();
              break;
            case "cancel":
              pK.cancel();
              break;
            case "close":
              return this.releasePress(), void pK.close()
          }
          this.afterAction()
        }
        startPress(KK, wK, iK) {
          this.releasePress(), KK.press(wK) && (this.activePress = {
            handlers: KK,
            button: iK,
            target: qw(this.focused)
          })
        }
        releasePress() {
          var KK, wK, iK;
          null === (KK = this.activePress) || void 0 === KK || null === (wK = (iK = KK.handlers).release) || void 0 === wK || wK.call(iK), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(KK) {
          ((KK, wK) => {
            var iK, pK, aK, AK, XK, VK;
            return KK.showing === wK.showing && KK.kind === wK.kind && KK.holding === wK.holding && KK.slotHasItem === wK.slotHasItem && (null === (iK = KK.pressHints) || void 0 === iK ? void 0 : iK.primary) === (null === (pK = wK.pressHints) || void 0 === pK ? void 0 : pK.primary) && (null === (aK = KK.pressHints) || void 0 === aK ? void 0 : aK.secondary) === (null === (AK = wK.pressHints) || void 0 === AK ? void 0 : AK.secondary) && (null === (XK = KK.pressHints) || void 0 === XK ? void 0 : XK.back) === (null === (VK = wK.pressHints) || void 0 === VK ? void 0 : VK.back) && KK.hasCategories === wK.hasCategories && KK.hasList === wK.hasList && KK.openButtonCloses === wK.openButtonCloses && KK.steppingSlots === wK.steppingSlots && KK.hotbarPicking === wK.hotbarPicking && KK.quickMoveToHotbar === wK.quickMoveToHotbar && KK.dropStackHold === wK.dropStackHold
          })(KK, this.state) || (this.state = KK, QK.m.OU(Cw.e, KK))
        }
      },
      lw = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var nw = iK(13697),
      Bw = iK(2328),
      Ki = iK(438),
      wi = iK(2190),
      ii = iK(1342),
      ai = iK(1353),
      Ai = iK(2765),
      Xi = iK(5063),
      Vi = iK(5036),
      ri = iK(13213);
    const Qi = "[data-pad-secondary]",
      Wi = KK => KK instanceof HTMLElement && (0, yK.m)(KK) && !(0, yK.s)(KK),
      Ui = KK => {
        const wK = KK.querySelector(Qi);
        if (wK && Wi(wK)) return wK;
        for (const aK of null !== (iK = null === (pK = KK.parentElement) || void 0 === pK ? void 0 : pK.children) && void 0 !== iK ? iK : []) {
          var iK, pK;
          if (aK !== KK && aK.matches(Qi) && Wi(aK)) return aK
        }
        return null
      },
      vi = (KK, wK, iK, pK) => Math.max(0, Math.max(KK, iK) - Math.min(wK, pK)),
      si = (KK, wK, iK, pK) => Math.max(0, Math.min(wK, pK) - Math.max(KK, iK)),
      ji = (KK, wK, iK) => {
        const pK = (KK.left + KK.right) / 2,
          aK = (KK.top + KK.bottom) / 2,
          AK = (wK.left + wK.right) / 2,
          XK = (wK.top + wK.bottom) / 2;
        if ("Left" === iK || "Right" === iK) {
          const VK = "Right" === iK ? 1 : -1;
          return {
            forwardGap: "Right" === iK ? wK.left - KK.right : KK.left - wK.right,
            centreForward: (AK - pK) * VK,
            sidewaysGap: vi(KK.top, KK.bottom, wK.top, wK.bottom),
            sidewaysOverlap: si(KK.top, KK.bottom, wK.top, wK.bottom),
            centreSideways: Math.abs(XK - aK),
            startSideways: Math.abs(wK.top - KK.top),
            fromSidewaysSize: KK.bottom - KK.top,
            toSidewaysSize: wK.bottom - wK.top,
            toLength: wK.right - wK.left
          }
        }
        const VK = "Down" === iK ? 1 : -1;
        return {
          forwardGap: "Down" === iK ? wK.top - KK.bottom : KK.top - wK.bottom,
          centreForward: (XK - aK) * VK,
          sidewaysGap: vi(KK.left, KK.right, wK.left, wK.right),
          sidewaysOverlap: si(KK.left, KK.right, wK.left, wK.right),
          centreSideways: Math.abs(AK - pK),
          startSideways: Math.abs(wK.left - KK.left),
          fromSidewaysSize: KK.right - KK.left,
          toSidewaysSize: wK.right - wK.left,
          toLength: wK.bottom - wK.top
        }
      },
      ti = KK => KK.centreForward > .5 && KK.forwardGap >= -KK.toLength / 2,
      Ri = KK => {
        const wK = KK.sidewaysOverlap > 0 ? 0 : 2 * KK.fromSidewaysSize,
          iK = KK.fromSidewaysSize > 1.5 * KK.toSidewaysSize ? KK.startSideways : KK.centreSideways;
        return Math.max(0, KK.forwardGap) + 3 * KK.sidewaysGap + wK + .1 * iK
      },
      ci = (KK, wK) => si(KK.top, KK.bottom, wK.top, wK.bottom) > 0 || wK.bottom - wK.top > wK.right - wK.left,
      Pi = (KK, wK, iK, pK, aK, AK) => {
        const XK = aK ? Yi(KK, wK, iK, aK) : new Set,
          VK = gi(KK, wK, iK, XK);
        return VK < 0 && XK.size > 0 && AK ? ui(KK, wK, iK, AK) : pK && VK >= 0 ? qi(KK, wK, iK, pK, VK, XK) : VK
      },
      ui = (KK, wK, iK, pK) => {
        const aK = new Set,
          AK = gi(KK, wK, "Up", aK) >= 0,
          XK = gi(KK, wK, "Down", aK) >= 0,
          VK = new Set;
        return wK.forEach(((wK, iK) => {
          const aK = wK.top + wK.bottom < KK.top + KK.bottom;
          pK[iK] && !(aK ? AK : XK) || VK.add(iK)
        })), gi(KK, wK, iK, VK)
      },
      Yi = (KK, wK, iK, pK) => {
        const aK = new Set;
        return "Left" !== iK && "Right" !== iK || wK.forEach(((wK, iK) => {
          pK[iK] && si(KK.top, KK.bottom, wK.top, wK.bottom) <= 0 && aK.add(iK)
        })), aK
      },
      qi = (KK, wK, iK, pK, aK, AK) => {
        const XK = ji(KK, wK[aK], iK).forwardGap;
        let VK = aK,
          rK = pK[aK],
          QK = 1 / 0;
        return wK.forEach(((wK, WK) => {
          const UK = pK[WK];
          if (AK.has(WK) || UK < rK || UK === rK && VK === aK) return;
          const vK = ji(KK, wK, iK);
          if (!ti(vK) || vK.forwardGap < 0 || vK.forwardGap >= XK) return;
          const sK = Ri(vK);
          (UK > rK || sK < QK) && (VK = WK, rK = UK, QK = sK)
        })), VK
      },
      gi = (KK, wK, iK, pK) => {
        let aK = -1,
          AK = 1 / 0;
        if (wK.forEach(((wK, XK) => {
            const VK = ((KK, wK, iK) => {
              const pK = ji(KK, wK, iK);
              if (!ti(pK)) return null;
              const aK = Math.max(0, pK.forwardGap);
              return pK.sidewaysOverlap <= 0 && pK.sidewaysGap > 2 * (aK + 1) ? null : Ri(pK)
            })(KK, wK, iK);
            null !== VK && VK < AK && !pK.has(XK) && (AK = VK, aK = XK)
          })), aK < 0) return -1;
        const XK = wK[aK],
          VK = ji(KK, XK, iK).forwardGap;
        let rK = VK,
          QK = aK;
        return wK.forEach(((wK, AK) => {
          if (AK === aK || pK.has(AK) || !((KK, wK, iK) => {
              const pK = "Left" === iK || "Right" === iK,
                aK = pK ? si(KK.top, KK.bottom, wK.top, wK.bottom) : si(KK.left, KK.right, wK.left, wK.right),
                AK = pK ? Math.min(KK.bottom - KK.top, wK.bottom - wK.top) : Math.min(KK.right - KK.left, wK.right - wK.left);
              return aK > 0 && aK >= AK / 2
            })(wK, XK, iK)) return;
          const WK = ji(KK, wK, iK);
          ti(WK) && WK.forwardGap + WK.toLength <= VK + 1 && WK.forwardGap < rK && (rK = WK.forwardGap, QK = AK)
        })), QK
      },
      Ii = (KK, wK) => {
        let iK = -1,
          pK = 1 / 0;
        return wK.forEach(((wK, aK) => {
          const AK = Math.max(wK.left - KK.x, 0, KK.x - wK.right),
            XK = Math.max(wK.top - KK.y, 0, KK.y - wK.bottom),
            VK = Math.hypot(AK, XK);
          VK < pK && (pK = VK, iK = aK)
        })), iK
      },
      Li = (KK, wK) => {
        const iK = Math.min(KK.bottom - KK.top, wK.bottom - wK.top) / 2;
        return Math.abs(KK.top - wK.top) > iK ? KK.top - wK.top : KK.left - wK.left
      },
      Hi = KK => {
        let wK = -1;
        for (let iK = 0; iK < KK.length; iK++)(wK < 0 || Li(KK[iK], KK[wK]) < 0) && (wK = iK);
        return wK
      };
    var Ni = iK(2344),
      bi = iK(13704),
      Ci = iK(13707);
    const Di = KK => {
        if ("death" !== KK || "inGame" !== rK.e.get("gameState") || "off" === (0, vK.g)().quickChat || null === (0, Ni.d)()) return !1;
        const wK = (0, WK.e)("chat");
        return wK !== (0, WK.e)("menuConfirm") && wK !== (0, WK.e)("menuBack")
      },
      Ji = new bi.d;
    var Mi = iK(7330),
      Oi = iK(13716),
      di = iK(13721);
    const fi = KK => {
        let wK = null;
        for (const iK of KK.querySelectorAll("[data-pad-tabs]"))(0, yK.m)(iK) && (!wK || Number(iK.dataset.padTabs) < Number(wK.dataset.padTabs)) && (wK = iK);
        return wK
      },
      ei = (KK, wK, iK, pK) => {
        KK.focusWhenFound((() => {
          const aK = KK.pickInitial(wK);
          if (aK && !iK.has(aK) && (null === pK || void 0 === pK || !pK.contains(aK))) return aK;
          const AK = ((KK, wK) => {
              const iK = wK => KK.getEnabledCandidates(wK).filter((KK => !KK.closest("[data-pad-tabs]")));
              for (const pK of (0, yK.g)(wK)) {
                const KK = iK(pK);
                if (KK.length > 0) return KK
              }
              return iK(wK)
            })(KK, wK).filter((KK => !iK.has(KK))),
            XK = Hi(AK.map((KK => KK.getBoundingClientRect())));
          return XK >= 0 ? AK[XK] : null
        }), 3e3)
      },
      oi = (KK, wK, iK, pK) => {
        var aK;
        const AK = ((KK, wK) => {
          if (0 === KK.length) return null;
          const iK = KK.findIndex((KK => "true" === KK.dataset.padSelected));
          return iK < 0 ? wK > 0 ? KK[0] : KK[KK.length - 1] : KK[(iK + wK + KK.length) % KK.length]
        })([...iK.querySelectorAll("[data-pad-tab]")].filter((KK => (0, yK.m)(KK) && !(0, yK.s)(KK))), pK);
        if (!AK) return;
        const XK = null !== (aK = null === KK || void 0 === KK ? void 0 : KK.getFocused()) && void 0 !== aK ? aK : null,
          VK = !(null === XK || void 0 === XK || !XK.isConnected) && iK.contains(XK),
          rK = KK && !VK ? new Set(KK.getEnabledCandidates(wK)) : null;
        (0, dK.b)(AK), KK && (rK ? ei(KK, wK, rK, iK) : KK.setFocus(AK, {
          byUser: !0
        }))
      },
      Fi = KK => {
        var wK;
        const iK = (0, HK.k)(null !== (wK = (0, HK.g)(KK, "x")) && void 0 !== wK ? wK : KK),
          pK = (0, yK.d)(KK).filter((KK => !(0, yK.s)(KK))),
          aK = pK.filter((KK => (0, HK.o)(KK.getBoundingClientRect(), iK)));
        return (aK.length > 0 ? aK : pK).sort(((KK, wK) => Li(KK.getBoundingClientRect(), wK.getBoundingClientRect())))
      },
      Zi = (KK, wK, iK) => {
        const pK = [...wK.querySelectorAll("[data-pad-row]")].filter(yK.m),
          aK = KK.getFocused(),
          AK = aK ? pK.findIndex((KK => KK.contains(aK))) : -1;
        let XK = 0,
          VK = iK > 0 ? 0 : pK.length - 1;
        if (AK >= 0 && aK) XK = Math.max(0, Fi(pK[AK]).indexOf(aK)), VK = AK + iK;
        else if (aK) {
          const KK = aK.getBoundingClientRect(),
            wK = pK.map((wK => {
              const pK = wK.getBoundingClientRect();
              return iK > 0 ? pK.top >= KK.top : pK.bottom <= KK.bottom
            }));
          VK = iK > 0 ? wK.indexOf(!0) : wK.lastIndexOf(!0)
        }
        for (let rK = VK; rK >= 0 && rK < pK.length; rK += iK) {
          const wK = Fi(pK[rK]);
          if (wK.length > 0) return void KK.setFocus(wK[Math.min(XK, wK.length - 1)], {
            byUser: !0
          })
        }
      },
      xi = (KK, wK, iK) => {
        var pK, aK;
        const AK = null !== (pK = null === KK || void 0 === KK ? void 0 : KK.getFocused()) && void 0 !== pK ? pK : null,
          XK = null !== AK && void 0 !== AK && AK.closest("[data-pad-row]") ? "x" : "y",
          VK = null !== (aK = AK ? (0, HK.g)(AK, XK, wK) : null) && void 0 !== aK ? aK : (0, HK.e)(wK, XK);
        if (!VK) return;
        const rK = AK ? (0, dK.A)(AK) : null;
        if ((0, HK.q)(VK, XK, iK * ("y" === XK ? VK.clientHeight : VK.clientWidth) * .85), !KK || !rK) return;
        const QK = (0, HK.k)(VK),
          WK = KK.getEnabledCandidates(wK).filter((KK => VK.contains(KK) && (0, HK.o)(KK.getBoundingClientRect(), QK))),
          UK = Ii(rK, WK.map((KK => KK.getBoundingClientRect())));
        UK >= 0 && KK.setFocus(WK[UK], {
          scroll: !1,
          byUser: !0
        })
      };
    let yi = null;
    const zi = (KK, wK) => {
        var iK, pK;
        const aK = wK.querySelector("[data-pad-friends-column]"),
          AK = KK.getFocused();
        if (!aK || !AK || !aK.contains(AK)) return !1;
        const XK = KK.getEnabledCandidates(wK).filter((KK => !aK.contains(KK))),
          VK = Ii((0, dK.A)(AK), XK.map((KK => KK.getBoundingClientRect()))),
          rK = null === (iK = yi) || void 0 === iK ? void 0 : iK.deref();
        return KK.setFocus(null !== rK && void 0 !== rK && rK.isConnected ? rK : null !== (pK = XK[VK]) && void 0 !== pK ? pK : null, {
          byUser: !0
        }), !0
      },
      Si = KK => {
        const wK = (0, WK.e)(KK);
        return (0, jK.I)(wK) || ri.q.some((KK => (0, WK.e)(KK) === wK)) ? null : wK
      },
      mi = (KK, wK) => {
        const iK = Si(wK);
        return null !== iK && KK.wasPressed(iK)
      },
      Ti = () => ((0, nw.d)(), (0, di.c)("padMenuShortcut")),
      Gi = () => (0, Xi.f)(rK.e.get("gameState"), {
        lobbyLeaderboardInfo: Ai.e.get("lobbyLeaderboardInfo"),
        lobbyManage: Ai.e.get("lobbyManage")
      }),
      Ei = KK => null !== KK.closest(".Dropdown-root") || null !== KK.querySelector(".Dropdown-root.is-open"),
      ki = KK => null !== (0, Oi.d)() && "popup" !== KK.layer.kind && !fi(KK.root) && !Ei(KK.root),
      li = (0, tK.b)(jK.db),
      ni = (0, tK.b)(jK.db),
      Bi = (KK, wK, iK) => {
        if (((KK, wK) => {
            const iK = (0, WK.e)("chat");
            return Di(wK) && KK.isHeld(iK) ? "hold" === Ji.update(KK.wasPressed(iK), KK.isHeld(iK), performance.now(), RK.b[(0, vK.g)().tapHoldTime].wheelMs) && (UK.b.consumeButton(iK), QK.m.OU(Ci.m), !0) : (Ji.release(), !1)
          })(wK, iK.layer.kind)) return !0;
        const pK = iK.root;
        for (const [XK, VK] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (wK.wasPressed((0, WK.e)(XK))) {
            const wK = Ei(pK) ? null : fi(pK);
            if (wK) oi(KK, pK, wK, VK);
            else if (ki(iK)) {
              var aK;
              const wK = KK ? new Set(KK.getEnabledCandidates(pK)) : null;
              null !== (aK = (0, Oi.d)()) && void 0 !== aK && aK(VK) && KK && wK && ei(KK, pK, wK, null)
            } else KK && Zi(KK, pK, VK);
            return !0
          } for (const [XK, VK, rK] of [
            ["menuPageUp", -1, li],
            ["menuPageDown", 1, ni]
          ]) {
          const iK = (0, WK.e)(XK);
          if (wK.wasPressed(iK) && rK.reset(), rK.update(wK.isHeld(iK), performance.now())) return xi(KK, pK, VK), !0
        }
        const AK = "popup" === iK.layer.kind;
        if (mi(wK, "pause")) return AK || (0, wi.w)() && "menu" !== iK.layer.kind || (0, Mi.i)(Ti()), !0;
        if (mi(wK, "leaderboard")) {
          if ("home" === iK.layer.kind)(KK => {
            const wK = [...KK.querySelectorAll("[data-pad-notifications]")].find(yK.m);
            wK && (0, dK.b)(wK)
          })(pK);
          else if (!AK) {
            const wK = Gi(),
              iK = wK ? (0, Vi.q)() : null,
              aK = KK && wK && null === iK && (0, ai.n)(ii.h.stack()) ? new Set(KK.getEnabledCandidates(pK)) : null;
            (0, wi.U)(Ti(), wK, iK), KK && aK && ei(KK, pK, aK, null)
          }
          return !0
        }
        return !1
      },
      Kp = (KK, wK, iK) => {
        if (Bi(KK, wK, iK)) return !0;
        const pK = "home" === iK.layer.kind;
        if (wK.wasPressed((0, WK.e)("menuSecondary"))) {
          const wK = KK.getFocused(),
            aK = wK ? Ui(wK) : null;
          if (aK) return (0, dK.b)(aK), !0;
          if (pK) {
            const wK = iK.root.querySelector("[data-pad-search] input");
            return wK && (0, yK.o)(wK, iK.root) ? (KK.setFocus(wK, {
              byUser: !0
            }), (0, dK.b)(wK)) : rK.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!pK || !mi(wK, "inventory")) && (((KK, wK) => {
          var iK, pK;
          const aK = wK.querySelector("[data-pad-friends-column]");
          if (!aK || !(0, yK.m)(aK)) return void(0, wi.T)((0, di.c)("padMenuShortcut"), Ki.q.SOCIAL);
          if (zi(KK, wK)) return;
          const AK = null !== (iK = null === (pK = aK.querySelector("[data-pad-friends-start]")) || void 0 === pK ? void 0 : pK.getBoundingClientRect().top) && void 0 !== iK ? iK : -1 / 0,
            XK = KK.getEnabledCandidates(aK),
            VK = XK.filter((KK => KK.getBoundingClientRect().top >= AK)),
            rK = VK.length > 0 ? VK : XK,
            QK = Hi(rK.map((KK => KK.getBoundingClientRect())));
          KK.setFocus(QK >= 0 ? rK[QK] : null, {
            byUser: !0
          })
        })(KK, iK.root), !0)
      },
      wp = KK => {
        var wK, iK, pK;
        const aK = (0, dK.E)(KK);
        if (null !== aK) return aK;
        const AK = (null !== (wK = null !== (iK = null !== (pK = KK.getAttribute("aria-label")) && void 0 !== pK ? pK : KK.getAttribute("title")) && void 0 !== iK ? iK : KK.textContent) && void 0 !== wK ? wK : "").replace(/\s+/g, " ").trim();
        return AK ? `${KK.tagName}:${AK.slice(0,100)}` : null
      };
    class ip {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(KK) {
        const wK = this.history.indexOf(KK);
        if (wK >= 0) {
          for (const KK of this.history.splice(wK + 1)) this.remembered.delete(KK);
          return !0
        }
        return this.remembered.delete(KK), this.history.push(KK), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(KK) {
        this.remembered.delete(KK);
        const wK = this.history.indexOf(KK);
        wK >= 0 && this.history.splice(wK, 1)
      }
      remember(KK, wK, iK, pK) {
        const aK = wp(wK),
          AK = (0, dK.E)(wK),
          XK = null !== AK && ((KK, wK) => {
            let iK = 0;
            for (const pK of KK.querySelectorAll("[data-pad-key], [href]"))
              if ((pK.getAttribute("data-pad-key") === wK || pK.getAttribute("href") === wK) && (iK++, iK > 1)) return !0;
            return !1
          })(iK, AK) ? Math.max(0, this.twins(pK(), AK).indexOf(wK)) : 0;
        this.remembered.set(KK, {
          element: new WeakRef(wK),
          identity: aK,
          ordinal: XK
        })
      }
      has(KK) {
        return this.remembered.has(KK)
      }
      recall(KK, wK) {
        var iK, pK;
        const aK = this.remembered.get(KK);
        if (!aK) return null;
        const AK = aK.element.deref();
        if (AK && wK.includes(AK)) return AK;
        if (null === aK.identity) return null;
        const XK = this.twins(wK, aK.identity);
        return null !== (iK = null !== (pK = XK[aK.ordinal]) && void 0 !== pK ? pK : XK[0]) && void 0 !== iK ? iK : null
      }
      twins(KK, wK) {
        return KK.filter((KK => wp(KK) === wK))
      }
    }
    var pp = iK(13724);
    const ap = () => {
        var KK, wK;
        return null !== (KK = null === (wK = (0, pp.e)()) || void 0 === wK ? void 0 : wK.root) && void 0 !== KK ? KK : null
      },
      Ap = KK => KK ? {
        ...KK,
        root: ap()
      } : null;
    let Xp = null,
      Vp = null,
      rp = (0, vK.g)().menuNavigation,
      Qp = null;
    const Wp = new qK;
    let Up = null;
    QK.m.subscribe(vK.f, (() => {
      const KK = (0, vK.g)().menuNavigation;
      KK !== rp && (rp = KK, Xp = null, Vp = null)
    }));
    const vp = () => {
        var KK;
        return null !== (KK = Xp) && void 0 !== KK ? KK : (0, vK.g)().menuNavigation
      },
      sp = KK => {
        if (cp()) {
          if (Qp = Ap(KK), "hybrid" === vp()) return Wp.lock(), void(Vp = Vp ? null : ap());
          Xp = "focus" === vp() ? "cursor" : "focus"
        }
      },
      jp = () => {
        const KK = Qp;
        return Qp = null, KK
      };
    let tp = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Rp = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const iK = tp.root === KK,
          pK = iK ? tp.firstSeenMs : wK,
          aK = tp.has || wK - pK > 1e3;
        return (!iK || !aK || wK - tp.atMs > 250) && (tp = {
          root: KK,
          firstSeenMs: pK,
          atMs: wK,
          has: (0, yK.h)(KK)
        }), tp.has
      },
      cp = () => {
        const KK = ap();
        return null !== KK && Rp(KK)
      },
      Pp = () => {
        const KK = (0, pp.e)();
        return Vp && (null === KK || void 0 === KK ? void 0 : KK.root) !== Vp && (Vp = null), (KK => {
          let {
            mode: wK,
            hasLayer: iK,
            hasCandidates: pK,
            hybridCursorEngaged: aK
          } = KK;
          return iK ? "cursor" !== wK && pK() ? "hybrid" === wK && aK ? "cursor" : "focus" : "cursor" : null
        })({
          mode: vp(),
          hasLayer: null !== KK,
          hasCandidates: () => null !== KK && Rp(KK.root),
          hybridCursorEngaged: null !== Vp
        })
      },
      Yp = () => "hybrid" === vp() && cp(),
      qp = "pad-focused";
    var gp = iK(7714),
      Ip = iK(11262);
    const Lp = "[data-pad-destructive]",
      Hp = `${Lp}, [data-pad-back]`,
      hp = KK => ({
        rect: KK.getBoundingClientRect(),
        destructive: KK.matches(Lp),
        closes: null !== KK.closest("[data-pad-close-button]"),
        unavailable: KK.matches("[data-pad-unavailable]")
      }),
      Np = KK => {
        let {
          destructive: wK,
          closes: iK,
          unavailable: pK
        } = KK;
        return wK ? iK ? 2 : 3 : pK ? 1 : 0
      },
      bp = KK => {
        let wK = -1;
        for (let iK = 0; iK < KK.length; iK++) {
          if (wK < 0) {
            wK = iK;
            continue
          }
          const pK = KK[iK],
            aK = KK[wK];
          Np(pK) === Np(aK) ? Li(pK.rect, aK.rect) < 0 && (wK = iK) : Np(pK) < Np(aK) && (wK = iK)
        }
        return wK
      },
      Cp = "[data-pad-tabs]",
      Dp = "[data-pad-tab]",
      Jp = (KK, wK) => {
        const iK = KK.querySelector(`${Dp}[data-pad-selected='true']`);
        return iK && wK.includes(iK) ? iK : null
      },
      Mp = (KK, wK) => {
        for (let iK = KK.parentElement; iK && wK.contains(iK); iK = iK.parentElement)
          for (const wK of iK.querySelectorAll("[data-pad-tab-panel]"))
            if (!wK.contains(KK)) return wK;
        return null
      };
    class Op {
      constructor() {
        this.contentReturn = null
      }
      redirect(KK, wK, iK, pK) {
        var aK, AK;
        const XK = KK.closest(Cp),
          VK = wK.closest(Cp);
        var rK;
        if (VK && VK !== XK) return XK || (this.contentReturn = new WeakRef(KK)), null !== (rK = Jp(VK, iK)) && void 0 !== rK ? rK : wK;
        const QK = XK && !VK ? Mp(XK, pK) : null;
        if (null === QK || void 0 === QK || !QK.contains(wK)) return wK;
        const WK = null === (aK = this.contentReturn) || void 0 === aK ? void 0 : aK.deref();
        return WK && QK.contains(WK) && iK.includes(WK) ? WK : null !== (AK = this.pickRegionStart(QK, (0, HK.g)(wK, "y", pK), iK)) && void 0 !== AK ? AK : wK
      }
      findTabContent(KK, wK, iK) {
        const pK = KK.closest(Cp);
        if (!pK || !KK.matches(Dp) || pK.contains(wK)) return null;
        const aK = Mp(pK, iK);
        return null !== aK && void 0 !== aK && aK.contains(wK) ? aK : null
      }
      pickContentStart(KK, wK, iK) {
        return this.contentReturn = null, this.pickRegionStart(KK, (0, HK.g)(KK, "y", iK), wK)
      }
      backToStrip(KK, wK, iK) {
        if (KK.closest(Cp)) return null;
        const pK = fi(iK);
        for (const AK of iK.querySelectorAll(Cp)) {
          var aK;
          if (Number(AK.dataset.padTabs) <= 1 || AK === pK) continue;
          const XK = Jp(AK, wK);
          if (XK && null !== (aK = Mp(AK, iK)) && void 0 !== aK && aK.contains(KK)) return this.contentReturn = new WeakRef(KK), XK
        }
        return null
      }
      pickRegionStart(KK, wK, iK) {
        const pK = (0, HK.k)(wK),
          aK = KK => {
            const wK = iK.filter((wK => KK.contains(wK) && !wK.closest(Cp) && (0, HK.o)(wK.getBoundingClientRect(), pK))),
              aK = bp(wK.map(hp));
            return aK >= 0 ? wK[aK] : null
          };
        for (const AK of (0, yK.g)(KK)) {
          const KK = aK(AK);
          if (KK) return KK
        }
        for (const AK of KK.querySelectorAll(Cp)) {
          const KK = Jp(AK, iK);
          if (KK) return KK
        }
        return aK(KK)
      }
    }
    const dp = "[data-pad-default-focus], .Dropdown-option.is-selected",
      fp = ".Dropdown-root.is-open > .Dropdown-menu",
      ep = "[data-pad-no-step-in]",
      op = "[data-pad-tabs]",
      Fp = "[data-pad-press-area]",
      Zp = KK => {
        let wK = KK;
        for (let iK = 0; wK && iK <= 4; iK++, wK = wK.parentElement) {
          const iK = wK.querySelector(".CircleInfo");
          if (iK) return wK === KK || wK.querySelectorAll(yK.b).length <= 1 ? iK : null;
          if (wK !== KK && wK.querySelectorAll(yK.b).length > 1) return null
        }
        return null
      },
      xp = (KK, wK, iK) => {
        (0, dK.r)(KK, wK, iK);
        const pK = null !== KK && void 0 !== KK && KK.isConnected ? Zp(KK) : null,
          aK = Zp(wK);
        pK !== aK && (0, dK.r)(pK, aK, aK ? (0, dK.A)(aK) : iK, {
          leaveBelow: KK,
          enterBelow: wK
        })
      },
      yp = KK => KK.getBoundingClientRect(),
      zp = (KK, wK, iK) => {
        const pK = new Set(iK);
        for (let aK = KK; aK; aK = aK === wK ? null : aK.parentElement)
          if (pK.has(aK)) return aK;
        return null
      },
      Sp = (KK, wK) => !KK.root || KK.root === wK || wK.matches(fp) && KK.root.contains(wK);
    const mp = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new ip, this.tabStripNav = new Op, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, tK.b)(jK.u), this.dpadRepeats = new Map(jK.D.map((KK => [KK, (0, tK.b)(jK.G)]))), this.stickRepeat = new jK.c((0, tK.b)(jK.ib)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const KK = UK.b.register({
            name: "focus",
            isActive: () => (0, sK.l)() && "focus" === Pp(),
            onFrame: KK => {
              this.onFrame(KK)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: KK => (0, UK.e)(KK) || KK === (0, WK.e)("menuConfirm") && (0, dK.I)((0, sK.e)())
          }),
          wK = (0, pp.h)((KK => {
            const wK = (0, pp.o)(KK);
            null === KK.memoryKey && this.memory.forget(wK), wK === this.layerKey && (this.layerKey = null)
          }));
        let iK = -1 / 0;
        const pK = XK.f.onFrame((KK => {
            (0, sK.l)() || KK.timestampMs - iK < 100 || (iK = KK.timestampMs, (0, pp.e)())
          })),
          aK = KK => {
            KK.isTrusted && KK.target instanceof Element && XK.f.getActivePad() && this.noteChosenStop(KK.target)
          };
        return document.addEventListener("click", aK, !0), () => {
          KK(), wK(), pK(), document.removeEventListener("click", aK, !0), this.deactivate()
        }
      }
      noteChosenStop(KK) {
        var wK, iK;
        const pK = (0, pp.e)();
        if (!pK || !pK.root.contains(KK)) return;
        const aK = null !== (wK = null === (iK = KK.closest(".Dropdown-root")) || void 0 === iK ? void 0 : iK.querySelector(".Dropdown-control")) && void 0 !== wK ? wK : KK,
          AK = zp(aK, pK.root, this.getEnabledCandidates(pK.root));
        if (!AK) return;
        const XK = (0, pp.o)(pK.layer);
        XK === this.layerKey && pK.root === this.layerRoot || this.beginLayer(pK, XK), this.wasActive ? this.setFocus(AK, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = AK, this.lastFocusedCentre = (0, dK.A)(AK), this.rememberFocus(AK), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      notify() {
        for (const KK of this.listeners) KK()
      }
      deactivate() {
        var KK;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const KK of this.dpadRepeats.values()) KK.reset();
          this.stickRepeat.reset(), null !== (KK = this.focused) && void 0 !== KK && KK.isConnected && xp(this.focused, null, (0, dK.A)(this.focused)), this.notify()
        }
      }
      setFocus(KK) {
        var wK;
        let {
          scroll: iK = !0,
          byUser: pK = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pK && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), KK === this.focused) return;
        const aK = null !== (wK = this.focused) && void 0 !== wK && wK.isConnected ? this.focused : null;
        if (this.focused = KK, KK) {
          iK && (KK.classList.add(qp), KK.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), pK && ((KK, wK) => {
            const iK = wK.closest("[data-pad-friends-column]");
            iK && KK && !iK.contains(KK) && (yi = new WeakRef(KK))
          })(aK, KK);
          const wK = (0, dK.A)(KK);
          this.lastFocusedCentre = wK, this.movedInLayer && this.rememberFocus(KK), xp(aK, KK, wK), "false" === KK.getAttribute("aria-pressed") && KK.closest("[data-pad-select-on-focus]") && (0, dK.b)(KK)
        } else aK && xp(aK, null, (0, dK.A)(aK));
        this.notify()
      }
      rememberFocus(KK) {
        const wK = this.layerRoot;
        this.layerKey && wK && this.memory.remember(this.layerKey, KK, wK, (() => this.getEnabledCandidates(wK)))
      }
      noteCursorActivation(KK) {
        const wK = (0, pp.e)();
        if (!wK || !wK.root.contains(KK)) return;
        const iK = this.getEnabledCandidates(wK.root),
          pK = new Set(iK);
        let aK = KK;
        for (; aK && !pK.has(aK);) aK = aK === wK.root ? null : aK.parentElement;
        if (!(aK instanceof HTMLElement)) return;
        const AK = (0, pp.o)(wK.layer);
        this.memory.enter(AK), this.memory.remember(AK, aK, wK.root, (() => iK))
      }
      notePageEnteredByCursor(KK) {
        return this.memory.enter(KK)
      }
      recallStop(KK, wK) {
        return this.findRemembered(KK, wK)
      }
      focusWhenFound(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: KK,
          untilMs: performance.now() + wK,
          holdWhile: iK
        }
      }
      getEnabledCandidates(KK) {
        return (0, yK.d)(KK).filter((KK => !(0, yK.s)(KK)))
      }
      onFrame(KK) {
        var wK;
        const iK = (0, pp.e)();
        if (!iK) return;
        const pK = null !== (wK = this.findOpenDropdown(iK)) && void 0 !== wK ? wK : iK,
          aK = performance.now(),
          AK = (0, pp.o)(pK.layer);
        if (AK !== this.layerKey || pK.root !== this.layerRoot) {
          const wK = this.focused;
          if (null !== this.layerKey && pK.root === this.layerRoot && wK && (0, yK.o)(wK, pK.root)) this.continueLayer(AK, wK), this.wasActive || this.resume(pK.root, aK);
          else {
            const wK = !this.wasActive && !KK.wokeDevice,
              XK = "death" === this.layerKind || wK,
              VK = this.enterLayer(pK, AK);
            "popup" !== pK.layer.kind || pK !== iK || VK ? "menu" === pK.layer.kind && XK && "inGame" === rK.e.get("gameState") && !(0, nw.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = aK + gp.e) : (this.pressGuardExtends = wK, this.pressGuardUntilMs = aK + (wK ? gp.e : XK ? 500 : 250))
          }
        } else this.wasActive || this.resume(pK.root, aK);
        if (this.layerKind = pK.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), KK.wokeDevice && this.focusPointedStop(pK.root), this.validateFocus(pK, aK), aK < this.pressGuardUntilMs && this.pressGuardExtends && (KK.wasPressed((0, WK.e)("menuConfirm")) || KK.wasPressed((0, WK.e)("menuBack"))) && (this.pressGuardUntilMs = aK + gp.e), aK >= this.pressGuardUntilMs && this.handleButtons(KK, pK)) return;
        const XK = "hybrid" === vp();
        if (XK && (KK => {
            const wK = ap();
            return wK !== Up && (Up = wK, Wp.lock()), Wp.update(KK, (0, vK.g)().moveDeadzone)
          })(KK.leftStick)) return VK = this.getHandoff(), Qp = Ap(VK), Vp = ap(), void UK.b.handOffHeldInput();
        var VK;
        this.handleDirections(KK, pK, aK, !XK), this.handleScroll(KK, pK)
      }
      findOpenDropdown(KK) {
        const wK = KK.root.querySelector(fp);
        if (!wK || !(0, yK.m)(wK)) return null;
        let iK = this.dropdownLayers.get(wK);
        return iK || (this.dropdownLayerCounter++, iK = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: KK.layer.kind,
          getRoot: () => wK,
          close: () => {
            (0, dK.m)(wK)
          },
          memoryKey: null
        }, this.dropdownLayers.set(wK, iK)), {
          layer: iK,
          root: wK,
          order: KK.order
        }
      }
      focusPointedStop(KK) {
        const wK = (0, sK.e)(),
          iK = wK ? document.elementFromPoint(wK.x, wK.y) : null;
        if (!iK || !KK.contains(iK)) return;
        const pK = zp(iK, KK, this.getEnabledCandidates(KK));
        pK && this.setFocus(pK, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(KK, wK) {
        const iK = this.beginLayer(KK, wK),
          pK = jp();
        return pK && Sp(pK, KK.root) ? (this.takeOver(KK.root, pK, this.enteredLayerAtMs), iK) : (this.restoreLayerFocus(KK.root, iK), iK)
      }
      beginLayer(KK, wK) {
        return this.layerKey = wK, this.layerRoot = KK.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(wK)
      }
      restoreLayerFocus(KK, wK) {
        const iK = wK && this.layerKey ? this.findRemembered(KK, this.layerKey) : null;
        this.restoredFromMemory = null !== iK, this.setFocus(null !== iK && void 0 !== iK ? iK : this.pickInitial(KK, {
          waitForContent: !0
        }))
      }
      continueLayer(KK, wK) {
        this.layerKey = KK;
        const iK = this.memory.enter(KK);
        this.restoreOnFocusLoss = iK, this.movedInLayer && !iK && this.rememberFocus(wK)
      }
      resume(KK, wK) {
        var iK;
        const pK = jp();
        pK && Sp(pK, KK) ? this.takeOver(KK, pK, wK) : null !== (iK = this.focused) && void 0 !== iK && iK.isConnected && xp(null, this.focused, (0, dK.A)(this.focused))
      }
      pickPreferred(KK) {
        var wK;
        return null !== (wK = this.layerKey ? this.findRemembered(KK, this.layerKey) : null) && void 0 !== wK ? wK : this.pickInitial(KK, {
          waitForContent: !0
        })
      }
      findRemembered(KK, wK) {
        return this.memory.has(wK) ? this.memory.recall(wK, this.getEnabledCandidates(KK)) : null
      }
      getHandoff() {
        var KK, wK, iK;
        const pK = null !== (KK = this.focused) && void 0 !== KK && KK.isConnected ? this.focused : null,
          aK = null !== (wK = this.layerRoot) && void 0 !== wK && wK.isConnected ? this.layerRoot : null;
        return {
          point: pK ? (0, dK.A)(pK) : null !== (iK = this.lastFocusedCentre) && void 0 !== iK ? iK : this.getLayerStartPoint(aK),
          element: pK,
          direction: null
        }
      }
      getLayerStartPoint(KK) {
        if (!KK) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const wK = this.pickInitial(KK, {
          includeDisabled: !0
        });
        return (0, dK.A)(null !== wK && void 0 !== wK ? wK : KK)
      }
      takeOver(KK, wK, iK) {
        const {
          element: pK,
          direction: aK,
          point: AK
        } = wK, XK = pK instanceof HTMLElement && (0, yK.o)(pK, KK) ? pK : null;
        if (!aK) {
          const wK = this.focused;
          return XK ? this.setFocus(XK, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(KK, AK), void(this.focused && this.focused === wK && this.focused.isConnected && xp(null, this.focused, (0, dK.A)(this.focused)))
        }
        if (this.dpadRepeats.get(aK).update(!0, iK), XK) return this.setFocus(XK, {
          scroll: !1,
          byUser: !0
        }), void this.move(KK, aK, iK, !0);
        const VK = this.getEnabledCandidates(KK),
          rK = VK.map(yp),
          QK = Pi(new DOMRect(AK.x, AK.y, 0, 0), rK, aK),
          WK = QK >= 0 ? QK : Ii(AK, rK);
        this.setFocus(WK >= 0 ? VK[WK] : this.pickInitial(KK), {
          byUser: !0
        })
      }
      focusNearest(KK, wK) {
        const iK = this.getEnabledCandidates(KK),
          pK = Ii(wK, iK.map(yp));
        this.setFocus(pK >= 0 ? iK[pK] : this.pickInitial(KK), {
          byUser: !0
        })
      }
      pickDefault(KK) {
        let {
          includeDisabled: wK = !1,
          exclude: iK = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pK = [...KK.querySelectorAll(dp)].filter((pK => (null === iK || void 0 === iK || !iK.has(pK)) && (wK ? (0, yK.u)(pK, KK) : (0, yK.o)(pK, KK)))),
          aK = bp(pK.map(hp));
        return aK >= 0 ? pK[aK] : null
      }
      pickNewAreaStart(KK, wK) {
        const iK = [...KK.querySelectorAll(Fp)].filter(yK.m);
        for (const pK of [...(0, yK.g)(KK), ...iK]) {
          if (wK.has(pK)) continue;
          const KK = this.getEnabledCandidates(pK),
            iK = bp(KK.map(hp));
          if (iK >= 0) return KK[iK]
        }
        return null
      }
      pickInitial(KK) {
        let {
          includeDisabled: wK = !1,
          waitForContent: iK = !1,
          enteredAtMs: pK = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aK = this.pickDefault(KK, {
          includeDisabled: wK
        });
        if (aK) return aK;
        const AK = KK => wK ? (0, yK.d)(KK) : this.getEnabledCandidates(KK);
        let XK = [];
        for (const vK of (0, yK.g)(KK))
          if (XK = AK(vK), XK.length > 0) break;
        if (0 === XK.length) {
          if (iK && performance.now() - pK < 1e4 && (0, yK.j)(KK)) return null;
          XK = AK(KK)
        }
        const VK = XK.map(yp),
          rK = (0, HK.k)(null),
          QK = XK.filter(((KK, wK) => (0, HK.o)(VK[wK], rK))),
          WK = QK.length > 0 ? QK : XK,
          UK = bp(WK.map(hp));
        return UK >= 0 ? WK[UK] : null
      }
      validateFocus(KK, wK) {
        if (this.pendingFocus) {
          var iK, pK;
          const aK = this.pendingFocus.find();
          if (aK && (0, yK.o)(aK, KK.root)) return this.pendingFocus = null, void this.setFocus(aK, {
            byUser: !0
          });
          wK > this.pendingFocus.untilMs && (null === (iK = (pK = this.pendingFocus).holdWhile) || void 0 === iK || !iK.call(pK)) && (this.pendingFocus = null)
        }
        const aK = this.focused,
          AK = !!aK && (0, yK.o)(aK, KK.root);
        if (!(!AK && aK && aK === this.lastActivated && wK - this.lastActivatedAtMs < 5e3 && KK.root.contains(aK) && (0, yK.m)(aK) && (0, yK.s)(aK))) {
          if (!AK && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = wK, void this.restoreLayerFocus(KK.root, !0);
          if ((!AK || !this.movedInLayer && !this.scrolledInLayer) && !(wK - this.lastRefocusCheckMs < (AK ? 200 : 50)))
            if (this.lastRefocusCheckMs = wK, AK) {
              const iK = wK - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(KK.root) : null,
                pK = null !== iK && void 0 !== iK ? iK : this.restoredFromMemory ? null : this.pickDefault(KK.root);
              pK && pK !== aK && this.setFocus(pK)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const wK = this.pendingFocus;
                return this.focusNearest(KK.root, this.lastFocusedCentre), void(this.pendingFocus = wK)
              }
              this.setFocus(this.pickPreferred(KK.root))
            }
        }
      }
      handleButtons(KK, wK) {
        if (KK.wasPressed((0, WK.e)("menuToggleCursor"))) return sp(this.getHandoff()), !0;
        if (KK.wasPressed((0, WK.e)("menuBack"))) {
          const KK = (0, dK.m)(wK.root);
          return KK ? this.setFocus(KK, {
            byUser: !0
          }) : zi(this, wK.root) || ((0, dK.e)(wK.root) ? this.returnToOpener(wK.root) : this.backToStrip(wK.root) || (0, pp.b)()), !0
        }
        const iK = (0, WK.e)("menuConfirm");
        var pK, aK, AK;
        KK.wasPressed(iK) && (this.confirmPressedOn = null !== (pK = this.focused) && void 0 !== pK && pK.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (aK = null === (AK = this.focused) || void 0 === AK ? void 0 : AK.getAttribute("data-pad-repeat")) && void 0 !== aK ? aK : null, this.confirmRepeated = KK.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (KK.wasReleased(iK)) {
          const KK = this.confirmPressedOn;
          if (this.confirmPressedOn = null, KK && !this.confirmRepeated && KK === this.focused && KK.isConnected && !(0, yK.s)(KK)) {
            const iK = KK.matches("[data-pad-tab]") ? KK.closest(op) : null;
            iK ? this.enterTab(KK, iK, wK.root, performance.now()) : this.activate(KK)
          }
          return !0
        }
        return this.repeatConfirm(KK, iK), Kp(this, KK, wK)
      }
      repeatConfirm(KK, wK) {
        const iK = this.confirmPressedOn;
        iK && null !== this.confirmRepeatKey && KK.isHeld(wK) && (iK === this.focused && iK.isConnected && !(0, yK.s)(iK) && iK.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? iK.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, Bw.g)((() => {
          this.activate(iK)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(KK) {
        const wK = this.focused;
        if (!(0, vK.g)().menuBackToCategories) return !1;
        const iK = null !== wK && void 0 !== wK && wK.isConnected ? this.tabStripNav.backToStrip(wK, this.getEnabledCandidates(KK), KK) : null;
        return iK && this.setFocus(iK, {
          byUser: !0
        }), null !== iK
      }
      returnToOpener(KK) {
        const wK = this.lastActivatedKey;
        wK && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var iK;
          return null !== (iK = this.getEnabledCandidates(KK).find((KK => (0, dK.E)(KK) === wK))) && void 0 !== iK ? iK : null
        })))
      }
      activate(KK) {
        var wK;
        if ((0, Ip.d)(KK) || (0, dK.H)(KK)) return;
        this.lastActivatedKey = null !== (wK = (0, dK.E)(KK)) && void 0 !== wK ? wK : this.lastActivatedKey, this.lastActivated = KK, this.lastActivatedAtMs = performance.now(), this.rememberFocus(KK);
        const iK = this.layerRoot;
        if (iK) {
          const wK = new Set(iK.querySelectorAll(dp)),
            pK = new Set(iK.querySelectorAll(`[data-pad-initial-area], ${Fp}`)),
            aK = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var aK;
            return (0, yK.o)(KK, iK) ? null : null !== (aK = this.pickDefault(iK, {
              exclude: wK
            })) && void 0 !== aK ? aK : this.pickNewAreaStart(iK, pK)
          }), 5e3, (() => KK.isConnected && (0, yK.s)(KK) && performance.now() - aK < 6e4))
        }(0, dK.b)(KK), (0, dK.i)(KK)
      }
      handleDirections(KK, wK, iK, pK) {
        const aK = Di(wK.layer.kind) ? (0, WK.e)("chat") : null;
        for (const VK of jK.D) {
          this.dpadRepeats.get(VK).update(KK.isHeld(VK), iK) && (VK !== aK || KK.wasPressed(VK)) && this.move(wK.root, VK, iK, !0)
        }
        const AK = pK ? (0, jK.m)(KK.leftStick, (0, vK.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          XK = this.stickRepeat.update((0, jK.kb)(AK), iK);
        if (XK && this.move(wK.root, XK, iK, !0), this.retryMove && iK >= this.retryMove.atMs) {
          const {
            direction: KK
          } = this.retryMove;
          this.retryMove = null, this.move(wK.root, KK, iK, !1)
        }
      }
      move(KK, wK, iK, pK) {
        var aK;
        let AK = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (aK = this.tabOpenWait) || void 0 === aK ? void 0 : aK.wait) && wK === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const XK = this.focused;
        if (!XK || !XK.isConnected) {
          const wK = this.pickInitial(KK);
          return void(wK && this.setFocus(wK, {
            byUser: !0
          }))
        }
        const VK = "Left" === wK || "Right" === wK,
          rK = VK ? (0, Ip.d)(XK) : null;
        if (rK) return void rK.adjust("Left" === wK ? -1 : 1);
        const QK = KK => null !== KK.closest("[data-pad-friends-column]"),
          WK = QK(XK),
          UK = yp(XK),
          vK = VK || XK.closest(op) ? null : (KK => {
            const wK = new Map;
            return iK => {
              const pK = iK.closest(op);
              if (!pK) return !1;
              let aK = wK.get(pK);
              if (void 0 === aK) {
                const iK = yp(pK);
                aK = ci(KK, iK) && (iK.right <= KK.left || iK.left >= KK.right), wK.set(pK, aK)
              }
              return aK
            }
          })(UK),
          sK = null !== XK.closest(ep),
          jK = this.getEnabledCandidates(KK).filter((KK => KK !== XK && (VK || QK(KK) === WK) && !(null !== vK && void 0 !== vK && vK(KK)) && (sK || !KK.closest(ep)))),
          tK = jK.map(yp),
          RK = (0, HK.g)(XK, "y", KK),
          cK = (0, HK.k)(RK);
        if (!AK && !(0, HK.o)(UK, cK)) {
          const KK = jK.filter(((KK, wK) => (0, HK.o)(tK[wK], cK)));
          if (KK.length > 0) {
            const wK = {
              x: cK.left + cK.width / 2,
              y: cK.top + cK.height / 2
            };
            return void this.setFocus(KK[Ii(wK, KK.map(yp))], {
              byUser: !0
            })
          }
        }
        const PK = VK ? ((KK, wK, iK) => {
            const pK = yp(KK),
              aK = KK.closest(op),
              AK = aK ? yp(aK) : null;
            return wK.map(((wK, XK) => {
              const VK = iK[XK];
              if (VK.bottom > pK.top && VK.top < pK.bottom) return !0;
              const rK = wK.closest(op);
              if (aK && AK) return rK !== aK && (null !== rK || VK.bottom <= AK.top || VK.top >= AK.bottom);
              if (rK) return !ci(pK, yp(rK));
              let QK = KK;
              for (let iK = KK.parentElement; iK && !iK.contains(wK); iK = iK.parentElement) QK = iK;
              const WK = yp(QK);
              return VK.right > WK.left && VK.left < WK.right
            }))
          })(XK, jK, tK) : void 0,
          uK = VK && !XK.closest(op) ? (KK => KK.map((KK => !KK.closest(Hp))))(jK) : void 0,
          YK = ((KK, wK) => {
            const iK = [];
            for (let aK = KK; aK; aK = aK.parentElement) iK.push(aK);
            const pK = new Map;
            return iK.forEach(((KK, wK) => {
              pK.set(KK, iK.length - 1 - wK)
            })), wK.map((KK => {
              for (let wK = KK; wK; wK = wK.parentElement) {
                const KK = pK.get(wK);
                if (void 0 !== KK) return KK
              }
              return -1
            }))
          })(XK, jK),
          qK = VK ? "x" : "y",
          gK = (0, HK.g)(XK, qK, KK);
        let IK = Pi(UK, tK, wK, YK, PK, uK);
        if (IK >= 0 && gK && !gK.contains(jK[IK])) {
          const KK = jK.flatMap(((KK, wK) => gK.contains(KK) ? [wK] : [])),
            iK = wK => wK && KK.map((KK => wK[KK])),
            pK = Pi(UK, KK.map((KK => tK[KK])), wK, KK.map((KK => YK[KK])), iK(PK), iK(uK));
          IK = pK >= 0 ? KK[pK] : IK
        }
        if (IK >= 0) return void this.moveTo(XK, jK[IK], jK, KK, wK, AK);
        if (!pK) return;
        const LK = "Right" === wK || "Down" === wK ? 1 : -1;
        if (gK && (0, HK.d)(gK, qK, LK)) {
          const KK = "y" === qK ? gK.clientHeight : gK.clientWidth;
          (0, HK.q)(gK, qK, LK * KK * .5), this.retryMove = {
            direction: wK,
            atMs: iK + 80
          }
        }
      }
      moveTo(KK, wK, iK, pK, aK, AK) {
        const XK = this.tabStripNav.findTabContent(KK, wK, pK);
        XK && "true" !== KK.dataset.padSelected ? this.openTab(KK, XK, pK, aK) : AK && !XK || this.setFocus(this.tabStripNav.redirect(KK, wK, iK, pK), {
          byUser: !0
        })
      }
      openTab(KK, wK, iK, pK) {
        (0, dK.b)(KK), this.focusWhenFound((() => "true" !== KK.dataset.padSelected ? null : this.tabStripNav.pickContentStart(wK, this.getEnabledCandidates(iK), iK)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: pK
        }
      }
      enterTab(KK, wK, iK, pK) {
        this.move(iK, (KK => {
          const wK = [...KK.querySelectorAll(Dp)].filter((wK => wK.closest(Cp) === KK));
          if (wK.length >= 2) {
            const KK = wK[0].getBoundingClientRect(),
              iK = wK[1].getBoundingClientRect();
            return Math.abs(iK.top - KK.top) > Math.abs(iK.left - KK.left) ? "Right" : "Down"
          }
          const iK = KK.getBoundingClientRect();
          return iK.height > iK.width ? "Right" : "Down"
        })(wK), pK, !1, !0), this.focused !== KK || this.pendingFocus || this.activate(KK)
      }
      handleScroll(KK, wK) {
        const iK = (0, jK.m)(KK.rightStick, .2);
        if (0 === iK.x && 0 === iK.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const pK = KK.dtMs / 1e3;
        for (const AK of ["x", "y"]) {
          var aK;
          const KK = iK[AK];
          if (0 === KK) continue;
          const XK = null !== (aK = (0, HK.g)(this.focused, AK, wK.root)) && void 0 !== aK ? aK : (0, HK.e)(wK.root, AK);
          if (!XK) continue;
          const VK = Math.sign(KK) * KK * KK * 1500 * pK + this.scrollRemainder[AK],
            rK = Math.trunc(VK);
          this.scrollRemainder[AK] = VK - rK, 0 !== rK && ((0, HK.q)(XK, AK, rK), this.scrolledInLayer = !0)
        }
      }
    };
    var Tp = iK(13243);
    var Gp = iK(13733),
      Ep = iK(13736);
    const kp = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      lp = {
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
          ...kp,
          minIntervalMs: 1e3
        },
        preview: {
          ...kp,
          minIntervalMs: 0
        }
      };
    const np = new class {
        constructor(KK) {
          this.deps = KK, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = KK => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", KK))
          }
        }
        play(KK, wK) {
          const iK = lp[KK];
          if (!this.deps.isVibrationOn() || iK.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const pK = this.lastPlayedMs[KK];
          if (void 0 !== pK && wK - pK < iK.minIntervalMs) return !1;
          const aK = this.deps.getActuator();
          if (!aK) return !1;
          this.lastPlayedMs[KK] = wK;
          const {
            duration: AK,
            strongMagnitude: XK,
            weakMagnitude: VK
          } = iK;
          try {
            aK.playEffect("dual-rumble", {
              duration: AK,
              strongMagnitude: XK,
              weakMagnitude: VK
            }).catch(this.logFailure)
          } catch (rK) {
            this.logFailure(rK)
          }
          return !0
        }
      }({
        getActuator: () => (KK => {
          const wK = null === KK || void 0 === KK ? void 0 : KK.vibrationActuator;
          return "function" === typeof(null === wK || void 0 === wK ? void 0 : wK.playEffect) ? wK : null
        })(XK.f.getActiveGamepad()),
        isVibrationOn: () => (0, vK.g)().vibration,
        isPadInUse: sK.l
      }),
      Bp = KK => {
        np.play(KK, performance.now())
      };
    var Ka = iK(13250),
      wa = iK(6393),
      ia = iK(732),
      pa = iK(36),
      aa = iK(1193);
    class Aa {
      constructor(KK) {
        this.deps = KK
      }
      check() {
        let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const wK = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!wK) return "skipped";
        const iK = KK ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === iK || this.deps.readReportedVisitId() === iK ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(iK), this.deps.report(wK, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Xa = "controllerUsageReportedVisit";
    var Va = iK(1854),
      ra = iK(2477),
      Qa = iK(1966),
      Wa = iK(1538);
    const Ua = KK => ({
        translationKey: `controller:${KK}`
      }),
      va = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Ua("padButtonView"),
        Menu: Ua("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Ua("padButtonDpadUp"),
        Down: Ua("padButtonDpadDown"),
        Left: Ua("padButtonDpadLeft"),
        Right: Ua("padButtonDpadRight"),
        Home: Ua("padButtonHome"),
        LeftStick: Ua("padButtonLeftStick"),
        RightStick: Ua("padButtonRightStick")
      },
      sa = {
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
          View: Ua("padButtonCreate"),
          Menu: Ua("padButtonOptions")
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
      ja = (KK, wK) => {
        var iK;
        const pK = null !== (iK = sa[KK][wK]) && void 0 !== iK ? iK : va[wK];
        return "string" === typeof pK ? pK : (0, aK.z)(Wa.g.get().getCurrentLanguageCode(), pK.translationKey)
      },
      ta = KK => {
        let {
          glyph: wK,
          family: iK,
          className: pK
        } = KK;
        const aK = (0, sK.z)(),
          AK = null !== iK && void 0 !== iK ? iK : aK,
          XK = (0, Ka.d)(AK, wK);
        return (0, CK.jsx)("span", {
          className: bK()("ControllerGlyph", pK),
          role: "img",
          "aria-label": ja(AK, wK),
          style: {
            "--pad-glyph-mask": `url(${XK})`,
            "--pad-glyph-aspect": (0, Ka.c)(AK, wK)
          }
        })
      };
    var Ra = iK(2713);
    const ca = KK => {
      let {
        action: wK
      } = KK;
      const {
        t: iK
      } = (0, aK.C)();
      switch (wK.kind) {
        case "reload":
          return (0, CK.jsx)("span", {
            children: iK("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, CK.jsx)(Ra.b, {
            text: wK.description ? [{
              icon: wK.icon
            }, ` ${wK.description}`] : [{
              icon: wK.icon
            }]
          });
        case "touchButton":
          return (0, CK.jsx)(Ra.b, {
            text: wK.label
          })
      }
    };
    var Pa = iK(13739);
    const ua = KK => {
      let {
        hold: wK
      } = KK;
      return (0, CK.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${wK.holdMs}ms`
        },
        children: (0, CK.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, wK.id)
    };
    var Ya = iK(13757),
      qa = iK(13759),
      ga = iK(13768),
      Ia = iK(13753);
    const La = () => {
        const {
          gameState: KK
        } = (0, rK.t)(["gameState"]), wK = (0, sK.x)(), [pK, aK] = (0, hK.useState)(!1), [AK, XK] = (0, hK.useState)(!1);
        return (0, hK.useEffect)((() => {
          "inGame" === KK && aK(!0)
        }), [KK]), (0, hK.useEffect)((() => {
          if (!pK) return;
          let KK = null,
            wK = !1;
          return Promise.all([iK.e(102), iK.e(122), iK.e(347), iK.e(348), iK.e(111), iK.e(124), iK.e(331)]).then((() => iK(44397))).then((KK => KK.startWasmPadGameplay)).then((iK => {
            wK || (KK = iK())
          })).catch((KK => {
            console.error("Pad gameplay failed to load", KK), wK || XK(!0)
          })), () => {
            var iK;
            wK = !0, null === (iK = KK) || void 0 === iK || iK()
          }
        }), [pK]), (0, hK.useEffect)((() => {
          AK && wK && (XK(!1), Va.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((KK => {
            !0 === KK && (0, ra.reloadBloxd)()
          })))
        }), [AK, wK]), (0, CK.jsxs)(CK.Fragment, {
          children: [(0, CK.jsx)(Ha, {}), (0, CK.jsx)(ha, {}), (0, CK.jsx)(Na, {})]
        })
      },
      Ha = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, sK.x)(), {
          gameState: iK,
          isUiHidden: pK
        } = (0, rK.t)(["gameState", "isUiHidden"]), {
          hideButtonHints: AK
        } = (0, vK.n)(), XK = (0, Pa.g)(), VK = (0, Pa.j)(), [QK, UK] = (0, hK.useState)(ga.c);
        return (0, Qa.f)(Ia.o, UK), !wK || AK || pK || "inGame" !== iK || !XK && !QK ? null : (0, CK.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [XK && (0, CK.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, CK.jsx)(ta, {
              glyph: (0, WK.e)("actionButton")
            }), (0, CK.jsx)(ca, {
              action: XK
            }), VK && (0, CK.jsx)("span", {
              className: "PadActionHintMore",
              children: KK("controller:gameplayActionWheelHint")
            })]
          }), QK && (0, CK.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, CK.jsx)(ta, {
              glyph: (0, WK.e)("pickBlock")
            }), (0, CK.jsx)("span", {
              children: KK("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      ha = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, sK.x)(), {
          gameState: iK,
          isUiHidden: pK
        } = (0, rK.t)(["gameState", "isUiHidden"]), [AK, XK] = (0, hK.useState)(Ya.d);
        return (0, Qa.f)(Ia.n, XK), wK && !pK && "inGame" === iK && AK ? (0, CK.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, CK.jsx)("span", {
            children: KK("controller:gameplayDropStack")
          }), (0, CK.jsx)(ua, {
            hold: AK
          })]
        }) : null
      },
      Na = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, sK.x)(), {
          gameState: iK,
          isUiHidden: pK
        } = (0, rK.t)(["gameState", "isUiHidden"]), {
          hideButtonHints: AK
        } = (0, vK.n)(), [XK, VK] = (0, hK.useState)(qa.b);
        return (0, Qa.f)(Ia.m, VK), wK && !pK && "inGame" === iK && XK ? (0, CK.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!AK && (0, CK.jsx)(ta, {
            glyph: (0, WK.e)("attack")
          }), (0, CK.jsx)("span", {
            children: KK("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var ba = iK(13774),
      Ca = iK(4996),
      Da = iK(13232);
    const Ja = KK => KK && !(0, ba.d)(Ai.e.get("shopInfo")),
      Ma = () => {
        const KK = "inGame" === (0, rK.t)(["gameState"]).gameState;
        return (0, Ca.e)("shopInfo", (() => {
          (0, Da.j)(Ja(KK))
        })), (0, hK.useEffect)((() => {
          (0, Da.j)(Ja(KK))
        }), [KK]), null
      },
      Oa = () => {
        const {
          t: KK
        } = (0, aK.C)(), {
          hideButtonHints: wK
        } = (0, vK.n)();
        (0, sK.z)();
        const iK = (0, Cw.i)();
        return (0, hK.useEffect)((() => (() => {
          const KK = UK.b.register({
              name: "inventory",
              isActive: kw.isActive,
              onFrame: kw.onFrame,
              onDeactivate: kw.onDeactivate,
              wakePressActs: kw.wakePressActs
            }),
            wK = KK => {
              kw.noteRealPointer(KK), kw.shouldBlockRealPointer(KK) && KK.stopPropagation()
            };
          for (const XK of lw) window.addEventListener(XK, wK, !0);
          const iK = (0, xK.g)((() => {
              "inventory" !== UK.b.getActiveConsumerName() && kw.forgetSurface()
            })),
            pK = KK => {
              const wK = KK.target;
              (0, sK.l)() && (0, oK.i)(wK) && wK.closest(vw) && (0, xK.e)() && (0, xK.k)(wK)
            };
          document.addEventListener("focusout", pK, !0);
          const {
            invalidate: aK,
            onScroll: AK
          } = kw.targets;
          return document.addEventListener("scroll", AK, !0), window.addEventListener("resize", aK), () => {
            KK(), iK();
            for (const KK of lw) window.removeEventListener(KK, wK, !0);
            document.removeEventListener("scroll", AK, !0), document.removeEventListener("focusout", pK, !0), window.removeEventListener("resize", aK), kw.targets.disconnect()
          }
        })()), []), (0, CK.jsxs)(CK.Fragment, {
          children: [(0, CK.jsx)(OK, {
            placer: kw.ring,
            className: "InventorySlotCursorRing"
          }), iK.showing && !wK && (0, CK.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: ZK(iK).map((wK => {
              let {
                actions: pK,
                labelKey: aK
              } = wK;
              return (0, CK.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [pK.map((KK => (0, CK.jsx)(ta, {
                  glyph: (0, WK.e)(KK)
                }, KK))), (0, CK.jsx)("span", {
                  children: KK(`controller:${aK}`)
                }), "inventoryDrop" === aK && iK.dropStackHold && (0, CK.jsx)(ua, {
                  hold: iK.dropStackHold
                })]
              }, aK)
            }))
          })]
        })
      },
      da = [{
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
      fa = KK => Array.from(KK).map((KK => ({
        type: "char",
        char: KK,
        width: 1
      }))),
      ea = function(KK) {
        return {
          type: "command",
          command: KK,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      oa = [ea("page", 2), ea("otherPage"), ea("caretLeft"), ea("space", 3), ea("caretRight"), ea("close", 1.5), ea("submit", 1.5)],
      Fa = [ea("page", 2), ea("otherPage"), ea("caretLeft"), ea("space", 2), ea("caretRight"), ea("newline"), ea("close", 1.5), ea("submit", 1.5)],
      Za = [
        [...fa("1234567890"), ea("backspace")], fa("qwertyuiop/"), fa("asdfghjkl'?"), [ea("shift", 2), ...fa("zxcvbnm,.")]
      ],
      xa = [
        [...fa("1234567890"), ea("backspace")], fa("!@#$%^&*()/"), fa('-_=+[]{};:"'), fa("~`|\\<>'\u20ac\xa3,.")
      ],
      ya = {
        letters: Za,
        accents: [
          [...fa("1234567890"), ea("backspace")], fa("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), fa("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [ea("shift", 2), ...fa("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: xa
      },
      za = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Sa = (KK, wK) => "letters" === KK ? wK ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === KK ? "symbols" : "accents"
      },
      ma = function(KK, wK) {
        const iK = ((KK, wK) => [...ya[KK], wK ? Fa : oa])(KK, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === wK) return iK;
        const pK = Math.min(2, Ta(iK[0]) / wK);
        return [Array.from({
          length: wK
        }, ((KK, wK) => ({
          type: "phrase",
          phraseIndex: wK,
          width: pK
        }))), ...iK]
      },
      Ta = KK => KK.reduce(((KK, wK) => KK + wK.width), 0),
      Ga = KK => Math.max(...KK.map(Ta)),
      Ea = (KK, wK) => {
        const iK = KK[wK.row];
        let pK = (Ga(KK) - Ta(iK)) / 2;
        for (let aK = 0; aK < wK.col; aK++) pK += iK[aK].width;
        return pK + iK[wK.col].width / 2
      },
      ka = (KK, wK, iK) => {
        let pK = 0,
          aK = 1 / 0;
        for (let AK = 0; AK < KK[wK].length; AK++) {
          const XK = Math.abs(Ea(KK, {
            row: wK,
            col: AK
          }) - iK);
          XK < aK - 1e-9 && (pK = AK, aK = XK)
        }
        return pK
      },
      la = (KK, wK) => {
        const iK = Math.max(0, Math.min(KK.length - 1, wK.row));
        return {
          row: iK,
          col: Math.max(0, Math.min(KK[iK].length - 1, wK.col))
        }
      },
      na = (KK, wK, iK) => "once" === KK && wK - iK <= 400 ? "caps" : "off" === KK ? "once" : "off",
      Ba = (KK, wK) => "once" === KK && (KK => KK.toLowerCase() !== KK.toUpperCase())(wK) ? "off" : KK,
      KA = (KK, wK, iK) => {
        if ("symbols" === wK || "off" === iK) return KK;
        const pK = KK.toUpperCase();
        return 1 === pK.length ? pK : KK
      };
    var wA = iK(13659),
      iA = iK(13785);
    const pA = {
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
      aA = ["BX", "nameTag"],
      AA = KK => {
        const wK = KK.target instanceof HTMLTextAreaElement && !aA.includes(KK.kind);
        return ma(KK.page, "chat" === KK.kind ? iA.i.length : 0, wK)
      },
      XA = KK => {
        const wK = KK.getBoundingClientRect(),
          iK = window.innerHeight,
          pK = wK.top + wK.height / 2 < iK / 2 ? "bottom" : "top",
          aK = "bottom" === pK ? iK - wK.bottom - 6 : wK.top - 6;
        return {
          placement: pK,
          maxHeightPx: Math.min(.46 * iK, Math.max(.3 * iK, aK))
        }
      },
      VA = KK => {
        (0, Ni.h)(KK) ? (0, Ni.d)().close(): (mp.noteChosenStop(KK), KK.blur())
      };
    class rA {
      constructor(KK) {
        this.host = KK, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(KK, wK) {
        this.phraseTexts = KK, this.phrasesFill = wK
      }
      pressKey(KK) {
        const wK = this.host.getState(),
          iK = AA(wK),
          pK = iK[KK.row][KK.col];
        this.host.setState({
          ...wK,
          focus: KK,
          preferredX: Ea(iK, KK)
        }), "char" === pK.type ? this.typeChar(pK.char) : "command" === pK.type ? this.runCommand(pK.command) : this.sendPhrase(pK.phraseIndex)
      }
      runCommand(KK) {
        const wK = this.host.getState();
        switch (KK) {
          case "backspace":
            (0, oK.c)(wK.target);
            break;
          case "space":
            (0, oK.f)(wK.target, " ");
            break;
          case "newline":
            (0, oK.f)(wK.target, "\n");
            break;
          case "caretLeft":
            (0, oK.l)(wK.target, -1);
            break;
          case "caretRight":
            (0, oK.l)(wK.target, 1);
            break;
          case "shift": {
            const KK = performance.now();
            this.host.setState({
              ...wK,
              shift: na(wK.shift, KK, this.lastShiftPressMs)
            }), this.lastShiftPressMs = KK;
            break
          }
          case "page":
          case "otherPage": {
            const iK = Sa(wK.page, wK.accentsFirst)[KK];
            this.host.setState({
              ...wK,
              page: iK,
              focus: la(AA({
                ...wK,
                page: iK
              }), wK.focus)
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
            (0, Ni.h)(wK.target) && (0, Ni.d)().selectNextChannel()
        }
      }
      submit() {
        var KK, wK;
        const {
          target: iK
        } = this.host.getState();
        this.host.hide(), (0, Ni.h)(iK) ? (0, Ni.d)().submit() : (mp.noteChosenStop(iK), null === (KK = (wK = (0, Ni.g)(iK)).submit) || void 0 === KK || KK.call(wK), document.activeElement === iK && iK.blur())
      }
      close() {
        const {
          target: KK
        } = this.host.getState();
        this.host.hide(), VA(KK)
      }
      typeChar(KK) {
        const {
          target: wK,
          page: iK,
          shift: pK
        } = this.host.getState();
        (0, oK.f)(wK, KA(KK, iK, pK)), this.host.setState({
          ...this.host.getState(),
          shift: Ba(pK, KK)
        })
      }
      sendPhrase(KK) {
        if (this.phrasesFill) {
          const {
            target: wK
          } = this.host.getState(), iK = this.phraseTexts[KK];
          iK && (wK.setSelectionRange(0, wK.value.length), (0, oK.f)(wK, iK))
        } else iA.m.claim(performance.now()) && (this.host.hide(), (0, Ni.d)().sendLine(this.phraseTexts[KK]))
      }
    }
    var QA = iK(13673);
    const WA = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      UA = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class vA {
      constructor(KK, wK) {
        this.host = KK, this.editor = wK, this.lastDirection = null, this.navRepeat = new jK.c((0, tK.b)(WA)), this.commandRepeats = new Map(da.filter((KK => {
          let {
            repeats: wK
          } = KK;
          return wK
        })).map((KK => {
          let {
            command: wK
          } = KK;
          return [wK, (0, tK.b)(UA)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const KK of this.commandRepeats.values()) KK.reset()
      }
      onVisibleFrame(KK) {
        const wK = performance.now();
        for (const {
            command: aK,
            action: AK
          }
          of da) {
          const iK = (0, WK.e)(AK),
            pK = this.commandRepeats.get(aK);
          if ((pK ? pK.update(KK.isHeld(iK), wK) : KK.wasPressed(iK)) && (this.editor.runCommand(aK), !this.host.getState().visible)) return
        }
        if (KK.wasPressed((0, WK.e)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const iK = this.readNavDirection(KK);
        this.lastDirection = iK;
        const pK = this.navRepeat.update(iK, wK);
        pK && this.navigate(pK)
      }
      onHiddenFrame(KK, wK) {
        var iK;
        if (KK.wasPressed((0, WK.e)("keyboardClose"))) return void VA(wK);
        const pK = (0, WK.e)("keyboardType");
        if (KK.wasPressed(pK)) return UK.b.consumeButton(pK), void this.host.open(wK);
        const aK = this.readNavDirection(KK),
          AK = null !== aK && aK !== this.lastDirection;
        if (this.lastDirection = aK, !AK || (0, Ni.h)(wK)) return;
        const XK = (null === (iK = (0, pp.e)()) || void 0 === iK ? void 0 : iK.root.contains(wK)) || null !== wK.closest(".EntireInventoryWrapper");
        VA(wK), XK && UK.b.handOffHeldInput()
      }
      navigate(KK) {
        const wK = this.host.getState();
        if ("Up" === KK && 0 === wK.focus.row && "chat" === wK.kind) return (0, Ni.d)().stepHistory(), void this.host.setState({
          ...wK
        });
        const iK = ((KK, wK, iK, pK) => {
          if ("Left" === iK || "Right" === iK) {
            const pK = KK[wK.row].length,
              aK = (wK.col + ("Right" === iK ? 1 : -1) + pK) % pK,
              AK = {
                row: wK.row,
                col: aK
              };
            return {
              pos: AK,
              preferredX: Ea(KK, AK)
            }
          }
          const aK = (wK.row + ("Down" === iK ? 1 : -1) + KK.length) % KK.length;
          return {
            pos: {
              row: aK,
              col: ka(KK, aK, pK)
            },
            preferredX: pK
          }
        })(AA(wK), wK.focus, KK, wK.preferredX);
        this.host.setState({
          ...wK,
          focus: iK.pos,
          preferredX: iK.preferredX
        })
      }
      readNavDirection(KK) {
        for (const wK of jK.D)
          if (KK.isHeld(wK)) return wK;
        return (0, jK.kb)((0, jK.m)(KK.leftStick, (0, vK.g)().moveDeadzone))
      }
    }
    const sA = ["Up", "Down", "Left", "Right"],
      jA = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const tA = new class {
      constructor() {
        this.state = pA, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new rA(this), this.padInput = new vA(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(KK) {
        const wK = KK.visible !== this.state.visible;
        this.state = KK;
        for (const iK of this.listeners) iK();
        wK && QK.m.OU(QA.b, KK.visible)
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      install() {
        const KK = UK.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, oK.i)(document.activeElement),
            onFrame: KK => {
              this.onFrame(KK)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: KK => sA.includes(KK) || !this.state.visible && KK === (0, WK.e)("keyboardType")
          }),
          wK = KK => {
            const wK = KK.target;
            (0, oK.i)(wK) && (wK === this.pendingChatInput || (0, sK.l)() ? this.open(wK) : this.state.visible && wK !== this.state.target && (this.ownedField = null, this.hide()))
          },
          iK = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          pK = KK => {
            KK.isTrusted && this.state.visible && (KK => !KK.repeat && !jA.has(KK.key) && !(0, wA.b)(KK.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(KK.key))(KK) && this.hide()
          },
          aK = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...XA(this.state.target)
            })
          };
        document.addEventListener("focusin", wK, !0), document.addEventListener("focusout", iK, !0), window.addEventListener("keydown", pK, !0), window.addEventListener("resize", aK);
        const AK = QK.m.subscribe(Ia.c, (() => {
            this.openChat()
          })),
          XK = QK.m.subscribe(QA.e, (KK => {
            this.openForField(KK)
          }));
        return () => {
          KK(), document.removeEventListener("focusin", wK, !0), document.removeEventListener("focusout", iK, !0), window.removeEventListener("keydown", pK, !0), window.removeEventListener("resize", aK), QK.m.unsubscribe(AK), QK.m.unsubscribe(XK), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const KK = (0, Ni.d)();
        KK ? document.activeElement !== KK.input ? (this.clearPendingChat(), this.pendingChatInput = KK.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), KK.open()) : this.open(KK.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(KK) {
        (0, oK.i)(KK) ? (document.activeElement !== KK && KK.focus(), document.activeElement === KK && this.open(KK)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", KK)
      }
      open(KK) {
        var wK;
        if (this.clearPendingChat(), this.ownedField = KK, this.state.visible && this.state.target === KK) return;
        this.restoreInputMode(), (0, oK.n)(KK), this.savedInputMode = KK.getAttribute("inputmode"), KK.setAttribute("inputmode", "none");
        const iK = {
          ...pA,
          visible: !0,
          target: KK,
          kind: (0, Ni.h)(KK) ? "chat" : null !== (wK = (0, Ni.g)(KK).kind) && void 0 !== wK ? wK : null,
          accentsFirst: (pK = Wa.g.get().getCurrentLanguageCode(), za.has(pK)),
          ...XA(KK)
        };
        var pK;
        const aK = AA(iK),
          AK = ((KK, wK) => {
            for (let iK = 0; iK < KK.length; iK++) {
              const pK = KK[iK].findIndex((KK => "char" === KK.type && KK.char === wK));
              if (-1 !== pK) return {
                row: iK,
                col: pK
              }
            }
            return null
          })(aK, "q");
        this.padInput.reset(), this.setState({
          ...iK,
          focus: AK,
          preferredX: Ea(aK, AK)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(pA))
      }
      onFrame(KK) {
        if (this.releaseLostField()) return;
        const wK = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(KK) : (0, oK.i)(wK) && this.padInput.onHiddenFrame(KK, wK)
      }
      releaseLostField() {
        const KK = this.ownedField;
        return !(null === KK || KK.isConnected && document.activeElement === KK) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: KK
        } = this.state;
        KK && (null === this.savedInputMode ? KK.removeAttribute("inputmode") : KK.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var RA = iK(13793),
      cA = iK(3886),
      PA = iK(1574);
    const uA = new Map(da.map((KK => {
        let {
          command: wK,
          action: iK
        } = KK;
        return [wK, iK]
      }))),
      YA = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      qA = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        BX: "controller:keyboardTargetBookTitle"
      },
      gA = KK => {
        const wK = (() => {
          const [, KK] = (0, hK.useReducer)((KK => KK + 1), 0);
          return KK
        })();
        (0, hK.useEffect)((() => {
          if (!KK) return;
          const iK = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const aK of iK) KK.addEventListener(aK, wK);
          document.addEventListener("selectionchange", wK);
          const pK = new MutationObserver(wK);
          return pK.observe(KK, {
            attributeFilter: ["placeholder"]
          }), () => {
            pK.disconnect();
            for (const pK of iK) KK.removeEventListener(pK, wK);
            document.removeEventListener("selectionchange", wK)
          }
        }), [KK, wK])
      },
      IA = KK => {
        KK.preventDefault()
      },
      LA = KK => {
        "mouse" !== KK.pointerType && KK.preventDefault()
      },
      HA = () => {
        var KK;
        const {
          t: wK
        } = (0, aK.C)(), iK = (() => {
          const [KK, wK] = (0, hK.useState)(tA.getState());
          return (0, hK.useEffect)((() => tA.subscribe((() => {
            wK(tA.getState())
          }))), []), KK
        })(), pK = (0, sK.x)(), AK = (0, hK.useRef)(null);
        (0, vK.n)(), (0, sK.z)(), (0, hK.useEffect)((() => {
          const KK = tA.install(),
            wK = null;
          return () => {
            KK(), null === wK || void 0 === wK || wK()
          }
        }), []);
        const XK = (0, RA.t)(),
          VK = iK.visible && "chat" === iK.kind ? iK.target : null;
        gA(VK);
        const rK = null !== (KK = null === VK || void 0 === VK ? void 0 : VK.value) && void 0 !== KK ? KK : "",
          QK = (0, iA.e)(rK, rK.startsWith("/") ? (0, cA.f)() : [], iA.i.length),
          UK = rK.startsWith("/"),
          jK = UK ? iA.i.map(((KK, wK) => {
            var iK;
            return null !== (iK = QK[wK]) && void 0 !== iK ? iK : ""
          })) : XK;
        if ((0, hK.useEffect)((() => {
            tA.editor.setPhraseRow(jK, UK)
          })), (0, hK.useEffect)((() => {
            const KK = AK.current;
            if (KK) return KK.addEventListener("touchstart", IA, {
              passive: !1
            }), () => {
              KK.removeEventListener("touchstart", IA)
            }
          }), [iK.visible]), !iK.visible) return null;
        const tK = AA(iK),
          RK = Ga(tK),
          cK = KK => "char" === KK.type ? KA(KK.char, iK.page, iK.shift) : "phrase" === KK.type ? jK[KK.phraseIndex] : (KK => {
            switch (KK) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === iK.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return YA[Sa(iK.page, iK.accentsFirst)[KK]];
              case "space":
                return wK("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return wK("chat" === iK.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(KK.command),
          PK = KK => {
            tA.editor.pressKey(KK)
          };
        return (0, CK.jsxs)(PA.d, {
          level: 3,
          ref: AK,
          className: bK()(Ni.o, "top" === iK.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: iK.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": tK.length,
            "--pad-keyboard-height": `${iK.maxHeightPx}px`
          },
          onPointerDown: LA,
          onMouseDown: IA,
          children: [(0, CK.jsx)(hA, {
            target: iK.target,
            label: iK.kind ? wK(qA[iK.kind]) : iK.target.placeholder || wK("controller:keyboardTargetText")
          }), (0, CK.jsx)("div", {
            className: "PadKeyboardRows",
            children: tK.map(((KK, wK) => (0, CK.jsx)("div", {
              className: bK()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === KK[0].type
              }),
              children: KK.map(((KK, aK) => {
                const AK = pK && iK.focus.row === wK && iK.focus.col === aK,
                  XK = "command" === KK.type ? uA.get(KK.command) : void 0;
                return (0, CK.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: KK.width / RK * 100 + "%"
                  },
                  children: (0, CK.jsxs)(PA.d, {
                    level: 2,
                    className: bK()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: AK,
                      PadKeyboardKeyCommand: "command" === KK.type,
                      PadKeyboardKeyPhrase: "phrase" === KK.type,
                      PadKeyboardKeyActive: "command" === KK.type && "shift" === KK.command && "off" !== iK.shift,
                      PadKeyboardKeySubmit: "command" === KK.type && "submit" === KK.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      PK({
                        row: wK,
                        col: aK
                      })
                    },
                    onTouchEnd: KK => {
                      var iK, pK;
                      KK.preventDefault(), iK = KK.changedTouches[0], pK = KK.currentTarget.getBoundingClientRect(), iK && iK.clientX >= pK.left && iK.clientX <= pK.right && iK.clientY >= pK.top && iK.clientY <= pK.bottom && PK({
                        row: wK,
                        col: aK
                      })
                    },
                    children: [(0, CK.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: cK(KK)
                    }), pK && XK && (0, CK.jsx)(ta, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, WK.e)(XK)
                    })]
                  })
                }, aK)
              }))
            }, wK)))
          })]
        })
      },
      hA = KK => {
        let {
          target: wK,
          label: iK
        } = KK;
        gA(wK);
        const pK = (0, hK.useRef)(null),
          aK = (0, hK.useRef)(null),
          AK = wK instanceof HTMLTextAreaElement;
        (0, hK.useLayoutEffect)((() => {
          const KK = pK.current,
            wK = aK.current;
          AK ? KK.scrollTop = wK.offsetTop - KK.clientHeight / 2 : KK.scrollLeft = wK.offsetLeft - KK.clientWidth / 2
        }));
        const {
          value: XK,
          start: VK,
          end: rK
        } = (0, oK.p)(wK), QK = "password" === wK.type ? "\u2022".repeat(XK.length) : XK;
        return (0, CK.jsxs)(PA.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, CK.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: iK
          }), (0, CK.jsxs)("div", {
            ref: pK,
            className: bK()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: AK
            }),
            children: [(0, CK.jsx)("span", {
              children: QK.slice(0, VK)
            }), (0, CK.jsx)("span", {
              ref: aK,
              className: "PadKeyboardCaret"
            }), VK !== rK && (0, CK.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: QK.slice(VK, rK)
            }), (0, CK.jsx)("span", {
              children: QK.slice(rK)
            }), 0 === QK.length && wK.placeholder && wK.placeholder !== iK && (0, CK.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: wK.placeholder
            })]
          })]
        })
      };
    var NA = iK(1904),
      bA = iK(7072);
    const CA = function() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return wK.map(WK.e)
      },
      DA = (KK, wK) => {
        const iK = Si(KK);
        return iK ? [{
          glyphs: [iK],
          labelKey: wK
        }] : []
      },
      JA = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      MA = "--pad-hint-bar-clearance",
      OA = "[data-pad-hint-bar-avoid]",
      dA = KK => {
        const wK = [];
        for (const iK of KK)(0, yK.m)(iK) && wK.push(iK.getBoundingClientRect());
        return wK
      },
      fA = KK => {
        if (!KK) return null;
        const wK = (0, pp.e)(),
          iK = wK ? dA(((KK, wK) => {
            const iK = KK.closest(OA);
            return iK ? [iK] : ("popup" === wK ? document : KK).querySelectorAll(OA)
          })(wK.root, wK.layer.kind)) : [],
          pK = !wK || wK.root.hasAttribute("data-pad-shows-hud");
        if (((0, bA.g)(null === wK || void 0 === wK ? void 0 : wK.layer.kind, (0, bA.k)()) || pK) && iK.push(...dA(document.querySelectorAll(JA.join(",")))), 0 === iK.length) return null;
        const {
          width: aK,
          height: AK
        } = KK.getBoundingClientRect(), XK = window.innerHeight - 8, VK = (0, bA.m)(XK, {
          width: aK,
          height: AK
        }, window.innerWidth / 2, iK, 8);
        return VK === XK ? null : Math.round(window.innerHeight - VK)
      },
      eA = KK => {
        const wK = document.documentElement.style,
          iK = KK ? `${Math.round(window.innerHeight-KK.getBoundingClientRect().top)}px` : "";
        wK.getPropertyValue(MA) !== iK && (iK ? wK.setProperty(MA, iK) : wK.removeProperty(MA))
      },
      oA = () => {
        const {
          t: KK
        } = (0, aK.C)(), {
          hideButtonHints: wK
        } = (0, vK.n)(), iK = (0, sK.x)(), [pK, AK] = (0, hK.useState)(!1), [XK, QK] = (0, hK.useState)([]), [tK, RK] = (0, hK.useState)(null), cK = (0, hK.useRef)(null), PK = (0, hK.useRef)(null);
        (0, Qa.f)(QA.b, (KK => {
          AK(KK)
        })), (0, Qa.f)(bA.l, (() => {
          var KK;
          null === (KK = PK.current) || void 0 === KK || KK.call(PK)
        }));
        const uK = iK && !wK && !pK;
        return (0, hK.useEffect)((() => {
          if (!uK) return;
          let KK = null;
          const wK = () => {
            const wK = (() => {
                var KK;
                const wK = UK.b.getActiveConsumerName(),
                  iK = (0, bA.f)();
                if (iK) {
                  const KK = (0, WK.e)(iK),
                    wK = "emoteWheel" === iK && "wheel" === (0, vK.g)().emoteButton || !(0, jK.M)(UK.b.getLastFrame().values, KK) ? {
                      glyphs: CA("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [KK],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, WK.s)(KK)],
                    labelKey: "controller:wheelChoose"
                  }, wK, {
                    glyphs: CA("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const pK = (0, pp.e)();
                if (!pK || "focus" !== wK && "cursor" !== wK) return (0, bA.e)(WK.e);
                const aK = [],
                  AK = {
                    glyphs: CA("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  XK = (0, dK.x)(pK.root),
                  VK = XK ? !(0, yK.s)(XK) : Boolean(pK.layer.close),
                  QK = !XK && pK.layer.closeLabelKey ? pK.layer.closeLabelKey : AK.labelKey,
                  sK = VK ? [{
                    ...AK,
                    labelKey: QK
                  }] : [],
                  tK = Di(pK.layer.kind) ? [{
                    glyphs: CA("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === wK) return aK.push({
                  glyphs: CA("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), aK.push({
                  glyphs: CA("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), aK.push(...sK), aK.push(...tK), aK.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), cp() && aK.push({
                  glyphs: CA("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), aK;
                const RK = mp.getFocused();
                RK && (0, Ip.d)(RK) ? aK.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : RK && (0, dK.H)(RK) ? aK.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== RK && void 0 !== RK && RK.matches("[data-pad-no-action]") || aK.push({
                  glyphs: CA("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const cK = RK ? null === (KK = Ui(RK)) || void 0 === KK ? void 0 : KK.dataset.padSecondary : void 0;
                cK && aK.push({
                  glyphs: CA("menuSecondary"),
                  labelKey: cK
                }), aK.push(...null !== RK && void 0 !== RK && RK.closest("[data-pad-friends-column]") ? [AK] : sK), aK.push(...tK);
                const PK = "home" === pK.layer.kind;
                if (Ei(pK.root) || !fi(pK.root) && !ki(pK) ? PK && aK.push({
                    glyphs: CA("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : aK.push({
                    glyphs: CA("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), PK && (aK.push(...DA("inventory", "controller:menusFriends")), cK || aK.push({
                    glyphs: CA("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), aK.push(...DA("pause", "general:menu")), aK.push(...DA("leaderboard", "controller:menusNotifications"))), "inGame" === rK.e.get("gameState") && "popup" !== pK.layer.kind && (0, wi.w)()) {
                  const KK = (0, ai.n)(ii.h.stack()) && Gi();
                  aK.push(...DA("leaderboard", KK ? "controller:menusLobby" : "controller:menusClose"))
                }
                return aK.push({
                  glyphs: CA("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), aK
              })(),
              iK = fA(cK.current),
              pK = ((KK, wK) => `${KK.map((KK=>`${KK.glyphs.join("+")}:${KK.labelKey}`)).join("|")}@${wK}`)(wK, iK);
            pK !== KK && (KK = pK, (0, VK.unstable_batchedUpdates)((() => {
              QK(wK), RK(iK)
            }))), eA(cK.current)
          };
          wK(), PK.current = wK;
          const iK = requestAnimationFrame(wK),
            pK = setInterval(wK, 150);
          return () => {
            PK.current = null, cancelAnimationFrame(iK), clearInterval(pK), eA(null)
          }
        }), [uK]), (0, hK.useLayoutEffect)((() => {
          if (!uK) return;
          if (0 === XK.length) return void eA(null);
          const KK = fA(cK.current);
          KK === tK ? eA(cK.current) : RK(KK)
        }), [uK, XK, tK]), uK && 0 !== XK.length ? (0, CK.jsx)("div", {
          ref: cK,
          className: "PadButtonHintBar SmallTextBold",
          style: null === tK ? void 0 : {
            bottom: tK
          },
          "aria-hidden": !0,
          children: XK.map((wK => (0, CK.jsxs)("div", {
            className: "PadButtonHint",
            children: [wK.glyphs.map((KK => (0, CK.jsx)(ta, {
              glyph: KK,
              className: "PadButtonHintGlyph"
            }, KK))), (0, CK.jsx)("span", {
              children: KK(wK.labelKey)
            })]
          }, wK.labelKey)))
        }) : null
      };
    var FA = iK(7609);
    const ZA = [yK.b, "label", "[data-pad-slider]"].join(","),
      xA = "data-pad-cursor-probe",
      yA = KK => {
        var wK;
        const iK = (KK => {
          const wK = [];
          for (let pK = KK; pK && pK !== document.body && pK !== document.documentElement && (wK.push(pK), !(wK.length > 8)); pK = pK.parentElement);
          const iK = document.documentElement.classList.contains(sK.t) ? wK[wK.length - 1] : void 0;
          null === iK || void 0 === iK || iK.setAttribute(xA, "");
          try {
            return wK.map((KK => ({
              element: KK,
              cursor: getComputedStyle(KK).cursor
            })))
          } finally {
            null === iK || void 0 === iK || iK.removeAttribute(xA)
          }
        })(KK);
        if ("pointer" !== (null === (wK = iK[0]) || void 0 === wK ? void 0 : wK.cursor)) return null;
        let pK = 0;
        for (; pK + 1 < iK.length && "pointer" === iK[pK + 1].cursor;) pK++;
        return iK[pK].element
      },
      zA = (KK, wK, iK, pK) => {
        const aK = pK.root.contains(KK) ? pK.root : null;
        for (let AK = KK; AK && AK !== document.body && AK !== document.documentElement; AK = AK.parentElement) {
          if (AK instanceof HTMLElement && (0, HK.m)(AK, wK) && (0, HK.d)(AK, wK, iK)) return AK;
          if (AK === aK) break
        }
        return "home" === pK.layer.kind || "gamePage" === pK.layer.kind ? ((KK, wK) => {
          const iK = document.scrollingElement;
          return iK instanceof HTMLElement && ![document.documentElement, document.body].some((wK => {
            const iK = getComputedStyle(wK),
              pK = "y" === KK ? iK.overflowY : iK.overflowX;
            return "hidden" === pK || "clip" === pK
          })) && (0, HK.d)(iK, KK, wK) ? iK : null
        })(wK, iK) : null
      };
    const SA = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, tK.b)(jK.u), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const KK = UK.b.register({
              name: "cursor",
              isActive: () => "cursor" === Pp(),
              onFrame: KK => {
                this.onFrame(KK)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: KK => (0, UK.e)(KK) || KK === (0, WK.e)("menuConfirm") && (0, dK.I)((0, sK.e)())
            }),
            wK = (0, pp.h)((KK => {
              const wK = KK.getRoot();
              wK && this.layerPoints.delete(wK), wK === this.layerRoot && (this.layerRoot = null)
            })),
            iK = QK.m.subscribe("appManagerUpdated|activeInputDevice", (KK => {
              "gamepad" !== KK && this.active && !this.hidden && this.hide()
            }));
          return () => {
            KK(), wK(), QK.m.unsubscribe(iK), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, sK.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.OU()
        }
        activate(KK) {
          this.active = !0, this.hidden = !1;
          const wK = jp();
          !wK || wK.root && wK.root !== KK.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(KK), this.jumpTo(wK.point))
        }
        jumpTo(KK) {
          this.state = {
            x: KK.x,
            y: KK.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.OU())
        }
        onFrame(KK) {
          const wK = (0, pp.e)();
          if (!wK) return;
          if (this.active || this.activate(wK), this.followPage(wK)) return;
          this.followLayer(wK);
          const iK = KK.wokeDevice ? (0, sK.e)() : null;
          if (iK && this.jumpTo(iK), !(0, sK.l)()) return void this.hide();
          const pK = (0, WK.e)("menuToggleCursor");
          if (KK.wasPressed(pK)) return UK.b.consumeButton(pK), void sp(this.getHandoff(null));
          if (this.handBackToFocus(KK)) return;
          const aK = (0, WK.e)("menuConfirm"),
            AK = (0, WK.e)("menuSecondary");
          if (KK.wasPressed((0, WK.e)("menuBack"))) return (0, dK.m)(wK.root) || (0, dK.e)(wK.root) || (0, pp.b)(), void this.OU();
          if (Bi(null, KK, wK)) return KK.wasReleased(aK) && this.press && (this.updateHit(!1), this.updateConfirm(KK, aK)), void this.OU();
          if (document.pointerLockElement) return void this.hide();
          const XK = Yp() ? {
              x: 0,
              y: 0
            } : (KK => {
              const wK = (KK, wK) => (KK ? 1 : 0) - (wK ? 1 : 0);
              return {
                x: wK(KK.isHeld("Right"), KK.isHeld("Left")),
                y: wK(KK.isHeld("Down"), KK.isHeld("Up"))
              }
            })(KK),
            VK = (0, vK.g)().moveDeadzone,
            rK = ((KK, wK) => {
              const iK = (0, jK.m)(KK, YK(wK));
              return Math.hypot(iK.x, iK.y)
            })(KK.leftStick, VK) > 0 || 0 !== XK.x || 0 !== XK.y;
          if (this.hidden) {
            const wK = KK.wasPressed(aK),
              iK = KK.wasPressed(AK);
            if (!rK && !IK(KK.rightStick) && !wK && !iK && !KK.wokeDevice) return void this.OU();
            if (this.hidden = !1, this.updateHit(!1), wK || iK) return wK && (this.press = {
              kind: "ignored"
            }, KK.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.OU()
          }
          this.movePendingPageStart(rK);
          const QK = this.getPoint();
          this.state = gK(this.state, {
            stick: KK.leftStick,
            moveDeadzone: VK,
            dpad: XK,
            dtMs: KK.dtMs,
            cursorSpeedPercent: (0, vK.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const tK = this.state.x !== QK.x || this.state.y !== QK.y,
            RK = [aK, AK].some((wK => KK.wasPressed(wK) || KK.wasReleased(wK)));
          (tK || RK || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(tK), this.updateConfirm(KK, aK), this.updateSecondary(KK, AK), this.updateScroll(KK, wK), this.OU()
        }
        followPage(KK) {
          const wK = "home" === KK.layer.kind || "gamePage" === KK.layer.kind,
            iK = this.page;
          if (this.page = wK ? {
              key: (0, pp.o)(KK.layer),
              root: KK.root
            } : null, !this.page || !iK || iK.root !== KK.root || iK.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(KK), "hybrid" === vp()) return Qp = null, Vp = null, Wp.lock(), !0;
          const {
            key: pK
          } = this.page;
          return this.pendingPageStart = {
            root: KK.root,
            key: pK,
            returning: mp.notePageEnteredByCursor(pK),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(KK) {
          const wK = this.pendingPageStart;
          if (!wK) return;
          if (KK || wK.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const iK = wK.returning ? mp.recallStop(wK.root, wK.key) : null;
          if (!iK && wK.returning && performance.now() - wK.enteredAtMs < 1e3) return;
          const pK = null !== iK && void 0 !== iK ? iK : mp.pickInitial(wK.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: wK.enteredAtMs
          });
          pK && (this.pendingPageStart = null, this.jumpTo((0, dK.A)(pK)))
        }
        setLayer(KK) {
          this.layerRoot = KK.root, this.layerOrder = KK.order
        }
        followLayer(KK) {
          var wK;
          if (KK.root === this.layerRoot) return;
          null !== (wK = this.layerRoot) && void 0 !== wK && wK.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const iK = this.layerPoints.get(KK.root),
            pK = iK && KK.order <= this.layerOrder ? iK : mp.getLayerStartPoint(KK.root);
          this.setLayer(KK), this.jumpTo(pK)
        }
        getHandoff(KK) {
          var wK;
          return {
            point: this.getPoint(),
            element: null !== (wK = this.interactive) && void 0 !== wK ? wK : this.findDraggedSliderNearby(),
            direction: KK
          }
        }
        findDraggedSliderNearby() {
          const KK = this.draggedSlider;
          if (null === KK || void 0 === KK || !KK.isConnected) return null;
          const wK = KK.getBoundingClientRect(),
            {
              y: iK
            } = this.getPoint();
          return iK >= wK.top - 40 && iK <= wK.bottom + 40 ? KK : null
        }
        handBackToFocus(KK) {
          if (!Yp()) return !1;
          const wK = jK.D.find((wK => KK.wasPressed(wK)));
          return !!wK && (iK = this.getHandoff(wK), Qp = Ap(iK), Vp = null, Wp.lock(), UK.b.handOffHeldInput(), !0);
          var iK
        }
        getAssistContext() {
          const KK = this.interactive;
          if (null === KK || void 0 === KK || !KK.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const wK = KK.getBoundingClientRect();
          if (wK.width > .4 * window.innerWidth || wK.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const iK = (0, vK.g)().cursorMagnetism && !(0, FA.c)(KK) && !KK.closest("[data-pad-slider]"),
            pK = this.magnet && this.magnet !== KK && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : wK;
          return {
            overInteractive: !0,
            magnetTarget: iK ? {
              x: pK.left + pK.width / 2,
              y: pK.top + pK.height / 2
            } : null
          }
        }
        updateHit(KK) {
          this.lastHitTestMs = performance.now();
          const wK = this.getPoint(),
            iK = document.elementFromPoint(wK.x, wK.y),
            pK = iK && !(0, cK.o)(iK) && (KK => {
              var wK;
              const iK = (0, pp.e)();
              return !(iK && !iK.root.contains(KK) && !KK.closest(".tooltip-container")) || !(null !== (wK = document.getElementById("root")) && void 0 !== wK && wK.contains(KK))
            })(iK) ? iK : null;
          if (pK !== this.hit) return (0, dK.r)(this.hit, pK, wK), this.hit = pK, void this.setInteractive(pK ? (KK => {
            const wK = KK.closest(ZA);
            if (wK) {
              var iK, pK;
              const KK = null !== (iK = null === (pK = wK.parentElement) || void 0 === pK ? void 0 : pK.closest("[data-pad-focusable]")) && void 0 !== iK ? iK : wK;
              return (0, yK.s)(KK) ? {
                element: null,
                magnet: null
              } : {
                element: KK,
                magnet: wK
              }
            }
            const aK = yA(KK);
            return {
              element: aK,
              magnet: aK
            }
          })(pK) : {
            element: null,
            magnet: null
          });
          KK && pK && (0, dK.r)(pK, pK, wK)
        }
        setInteractive(KK) {
          let {
            element: wK,
            magnet: iK
          } = KK;
          this.interactive = wK, this.magnet = iK
        }
        clearHover() {
          this.hit && (0, dK.r)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const KK = this.hit;
          if (!KK || (0, dK.H)(KK)) return {
            kind: "ignored"
          };
          const wK = (0, Ip.d)(KK),
            iK = KK.closest("[data-pad-slider]");
          return wK && iK ? {
            kind: "slider",
            slider: iK,
            adjuster: wK
          } : ((0, dK.s)(KK, this.getPoint()), {
            kind: "pointer",
            target: KK
          })
        }
        applySliderFraction(KK) {
          var wK;
          const iK = KK.slider.getBoundingClientRect(),
            pK = iK.height > iK.width,
            aK = null === (wK = KK.slider.querySelector("[data-pad-slider-handle]")) || void 0 === wK ? void 0 : wK.getBoundingClientRect(),
            AK = aK ? pK ? aK.height : aK.width : 0,
            XK = (pK ? iK.height : iK.width) - AK;
          if (XK <= 0) return;
          const VK = pK ? iK.bottom - AK / 2 - this.state.y : this.state.x - iK.left - AK / 2;
          KK.adjuster.setFraction(Math.max(0, Math.min(1, VK / XK)))
        }
        updateConfirm(KK, wK) {
          KK.wasPressed(wK) && (this.press = KK.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const iK = this.press;
          if (!iK) return;
          if (KK.isHeld(wK)) return "slider" === iK.kind && this.applySliderFraction(iK), void this.updateRepeat();
          this.press = null;
          const pK = this.repeated;
          if (this.endRepeat(), !KK.wasReleased(wK)) return void this.endPressWithoutClick(iK);
          const aK = this.getPoint(),
            AK = this.hit;
          if ("slider" === iK.kind && iK.adjuster.endDrag(), "pointer" === iK.kind) {
            const KK = null !== AK && void 0 !== AK ? AK : iK.target.isConnected ? iK.target : null;
            KK && (0, dK.v)(KK, aK);
            const wK = AK && iK.target.isConnected && !pK ? ((KK, wK) => {
              for (let iK = KK; iK; iK = iK.parentElement)
                if (iK.contains(wK)) return iK;
              return null
            })(iK.target, AK) : null;
            wK && (mp.noteCursorActivation(wK), (0, cK.h)(wK, new MouseEvent("click", (0, dK.Q)(aK, 0, 0))), (0, dK.i)(wK), (0, dK.P)(wK) && (0, dK.M)(wK))
          }
        }
        beginRepeat() {
          var KK, wK, iK;
          const pK = null !== (KK = null === (wK = this.hit) || void 0 === wK ? void 0 : wK.closest("[data-pad-repeat]")) && void 0 !== KK ? KK : null;
          this.repeatStop = pK, this.repeatKey = null !== (iK = null === pK || void 0 === pK ? void 0 : pK.getAttribute("data-pad-repeat")) && void 0 !== iK ? iK : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const KK = this.repeatStop;
          if (!KK) return;
          const wK = this.hit;
          KK.isConnected && !(0, yK.s)(KK) && KK.getAttribute("data-pad-repeat") === this.repeatKey && wK && KK.contains(wK) ? KK.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, mp.noteCursorActivation(KK), (0, Bw.g)((() => {
            (0, cK.h)(KK, new MouseEvent("click", (0, dK.Q)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(KK) {
          "slider" === KK.kind && KK.adjuster.endDrag(), "pointer" === KK.kind && KK.target.isConnected && (0, dK.v)(KK.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(KK, wK) {
          KK.wasPressed(wK) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !KK.isHeld(wK) && (this.secondaryArmed = !1, KK.wasReleased(wK) && this.hit && (0, dK.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(KK, wK) {
          const iK = LK(KK.rightStick, KK.dtMs);
          if (0 === iK.x && 0 === iK.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + iK.x,
            y: this.scrollRemainder.y + iK.y
          };
          const pK = Math.trunc(this.scrollRemainder.x),
            aK = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - pK,
            y: this.scrollRemainder.y - aK
          };
          const AK = this.hit;
          if (!AK) return;
          let XK = !1;
          if (0 !== aK) {
            const KK = zA(AK, "y", aK > 0 ? 1 : -1, wK);
            KK && (KK.scrollBy({
              top: aK,
              behavior: "instant"
            }), XK = !0)
          }
          if (0 !== pK) {
            const KK = zA(AK, "x", pK > 0 ? 1 : -1, wK);
            KK && (KK.scrollBy({
              left: pK,
              behavior: "instant"
            }), XK = !0)
          }
          XK && (this.lastHitTestMs = -1 / 0)
        }
        OU() {
          eK.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      mA = () => {
        const KK = (0, hK.useMemo)((() => new MK), []),
          wK = (0, sK.x)();
        return (0, hK.useEffect)((() => {
          if (!wK) return;
          let iK = 0,
            pK = {
              of: null,
              atMs: 0,
              list: []
            };
          const aK = document.getElementsByClassName(qp),
            AK = KK => {
              for (const wK of [...aK]) wK !== KK && wK.classList.remove(qp)
            },
            XK = () => {
              var wK;
              iK = requestAnimationFrame(XK);
              const aK = (() => {
                const KK = mp.getFocused();
                if (mp.isActive() && null !== KK && void 0 !== KK && KK.isConnected) return KK;
                const wK = SA.getHighlighted();
                return null !== wK && void 0 !== wK && wK.isConnected ? wK : null
              })();
              AK(aK), aK && !aK.classList.contains(qp) && aK.classList.add(qp);
              const VK = null !== (wK = null === aK || void 0 === aK ? void 0 : aK.closest("[data-pad-reticle-box]")) && void 0 !== wK ? wK : aK;
              KK.show(VK ? ((KK, wK) => {
                let iK = KK.left,
                  pK = KK.top,
                  aK = KK.right,
                  AK = KK.bottom;
                for (const XK of wK) {
                  if (!XK) continue;
                  const KK = (0, HK.k)(XK);
                  iK = Math.max(iK, KK.left), pK = Math.max(pK, KK.top), aK = Math.min(aK, KK.right), AK = Math.min(AK, KK.bottom)
                }
                return aK <= iK || AK <= pK ? null : {
                  left: iK,
                  top: pK,
                  width: aK - iK,
                  height: AK - pK
                }
              })(VK.getBoundingClientRect(), (KK => {
                const wK = performance.now();
                return (pK.of !== KK || wK - pK.atMs > 500) && (pK = {
                  of: KK,
                  atMs: wK,
                  list: [(0, HK.g)(KK, "y"), (0, HK.g)(KK, "x")]
                }), pK.list
              })(VK)) : null)
            };
          return iK = requestAnimationFrame(XK), () => {
            cancelAnimationFrame(iK), AK(null), KK.hide()
          }
        }), [wK, KK]), (0, CK.jsx)(OK, {
          placer: KK,
          className: "PadFocusRing"
        })
      },
      TA = (KK, wK) => {
        KK.style.transform = `translate3d(${wK.x}px, ${wK.y}px, 0)`, KK.classList.toggle("Visible", wK.visible), KK.classList.toggle("Pressed", wK.pressed)
      },
      GA = () => {
        const KK = (0, hK.useRef)(null);
        return (0, hK.useEffect)((() => {
          const wK = eK.subscribe((wK => {
            KK.current && TA(KK.current, wK)
          }));
          return KK.current && TA(KK.current, eK.get()), wK
        }), []), (0, CK.jsx)("div", {
          ref: KK,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, CK.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      EA = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      kA = "PadOverThirdParty",
      lA = new Set(EA.map((KK => KK.id))),
      nA = () => {
        const KK = EA.map((KK => {
            let {
              id: wK,
              find: iK,
              startSelectors: pK
            } = KK;
            return (0, pp.l)({
              id: wK,
              kind: "popup",
              getRoot: () => {
                const KK = iK(),
                  wK = KK ? ((KK, wK) => {
                    var iK;
                    for (const pK of wK) {
                      const wK = KK.querySelector(pK);
                      if (wK) return wK
                    }
                    return null !== (iK = [...KK.querySelectorAll("button")].find((KK => !KK.matches(".fc-cta-consent")))) && void 0 !== iK ? iK : null
                  })(KK, pK) : null;
                if (KK && wK && !wK.hasAttribute("data-pad-default-focus")) {
                  for (const wK of KK.querySelectorAll("[data-pad-default-focus]")) wK.removeAttribute("data-pad-default-focus");
                  for (const wK of KK.querySelectorAll("[data-pad-hint-bar-avoid]")) wK.removeAttribute("data-pad-hint-bar-avoid");
                  wK.setAttribute("data-pad-default-focus", ""), ((KK, wK) => {
                    let iK = KK;
                    for (let pK = KK.parentElement; pK && wK.contains(pK) && !(pK.getBoundingClientRect().height >= window.innerHeight / 2); pK = pK.parentElement) iK = pK;
                    return iK
                  })(wK, KK).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return KK
              },
              close: null,
              memoryKey: null
            })
          })),
          wK = document.documentElement,
          iK = XK.f.onFrame((() => {
            const KK = (0, sK.l)() ? (0, pp.e)() : null,
              iK = !!KK && (pK = KK.layer, lA.has(pK.id));
            var pK;
            wK.classList.contains(kA) !== iK && wK.classList.toggle(kA, iK)
          }));
        return () => {
          for (const wK of KK) wK();
          iK(), wK.classList.remove(kA)
        }
      };
    var BA = iK(1969);
    const KX = "PadLargePointer",
      wX = () => {
        (0, hK.useEffect)((() => {
          const KK = (0, cK.m)(document.body),
            wK = mp.install(),
            iK = SA.install(),
            pK = nA();
          return () => {
            KK(), wK(), iK(), pK()
          }
        }), []);
        const {
          largePointer: KK
        } = (0, vK.n)(), wK = (0, NA.A)() && KK;
        return (0, hK.useEffect)((() => {
          if (wK) return document.documentElement.classList.add(KX), () => {
            document.documentElement.classList.remove(KX)
          }
        }), [wK]), (0, VK.createPortal)((0, CK.jsxs)(CK.Fragment, {
          children: [(0, CK.jsx)(oA, {}), (0, CK.jsx)(mA, {}), (0, CK.jsx)(GA, {})]
        }), (0, BA.f)())
      };
    var iX = iK(13799),
      pX = iK(13822),
      aX = iK(13810);
    iK(13857);
    const AX = (KK, wK) => {
        const [iK, pK] = (0, hK.useState)(!1), [aK, AK] = (0, hK.useState)(null), XK = (0, hK.useRef)(null), VK = (0, hK.useCallback)((KK => {
          XK.current = KK, AK(KK)
        }), []), rK = (0, hK.useCallback)((() => {
          pK(!1), VK(null)
        }), [VK]), WK = (0, hK.useCallback)((() => {
          pK(!0)
        }), []), UK = (0, hK.useCallback)(((KK, wK) => {
          VK((0, aX.I)(KK, wK, XK.current))
        }), [VK]);
        return (0, hK.useLayoutEffect)((() => (wK(iK), (0, bA.s)(KK, iK), QK.m.OU(bA.l), () => {
          wK(!1), (0, bA.s)(KK, !1), QK.m.OU(bA.l)
        })), [iK, KK, wK]), (0, Qa.f)("appManagerUpdated|activeInputDevice", (KK => {
          "gamepad" !== KK && rK()
        })), (0, Qa.f)("appManagerUpdated|gameState", (KK => {
          "inGame" !== KK && rK()
        })), (0, Qa.f)("appManagerUpdated|menuStack", (() => {
          (0, wi.s)() && rK()
        })), {
          open: iK,
          picked: aK,
          pickedRef: XK,
          show: WK,
          aim: UK,
          close: rK
        }
      },
      XX = KK => {
        let {
          className: wK,
          slotCount: iK,
          picked: pK,
          slotLabel: aK,
          renderSlot: AK,
          centre: XK,
          maskedSlot: VK
        } = KK;
        const rK = Array.from({
          length: iK
        }, ((KK, wK) => wK));
        return (0, CK.jsx)("div", {
          className: bK()("EmoteWheelOverlay PadRadialWheel", wK),
          children: (0, CK.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * aX.v + "rem",
              height: 2 * aX.v + "rem"
            },
            children: [(0, CK.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${aX.r} ${aX.r}`,
              children: [rK.map((KK => (0, CK.jsx)("path", {
                d: (0, aX.y)(KK, iK, aX.h, aX.l, aX.p),
                className: bK()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: KK === pK
                }),
                "aria-label": aK(KK),
                "data-replay-mask-text": (null === VK || void 0 === VK ? void 0 : VK(KK)) || void 0
              }, KK))), (0, CK.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: aX.h,
                cy: aX.h,
                r: aX.p
              }), (0, CK.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: aX.h,
                cy: aX.h,
                r: aX.l
              }), null !== pK && (0, CK.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, aX.y)(pK, iK, aX.h, aX.l, aX.p)
              })]
            }), rK.map((KK => {
              const wK = (0, aX.D)(KK, iK);
              return (0, CK.jsx)("div", {
                className: bK()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: KK === pK
                }),
                style: {
                  left: `calc(50% + ${aX.e*Math.cos(wK)}rem)`,
                  top: `calc(50% + ${aX.e*Math.sin(wK)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === VK || void 0 === VK ? void 0 : VK(KK)) || void 0,
                children: AK(KK)
              }, KK)
            })), (0, CK.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: XK
            })]
          })
        })
      },
      VX = iA.i.length,
      rX = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = AX("chat", Ci.n), iK = (0, RA.t)(), pK = (0, RA.p)(), AK = KK => void 0 !== pK[iA.i[KK]];
        return (0, Qa.f)(Ci.m, (() => {
          wK.open || (0, iX.g)() || (0, pX.r)() || "inGame" !== rK.e.get("gameState") || (0, wi.s)() || !(0, Ni.d)() || wK.show()
        })), (0, Qa.f)(Ci.f, (KK => {
          wK.open && wK.aim(KK, VX)
        })), (0, Qa.f)(Ci.l, (() => {
          var KK;
          if (!wK.open) return;
          const pK = wK.pickedRef.current;
          null !== pK ? iA.m.claim(performance.now()) && (wK.close(), null === (KK = (0, Ni.d)()) || void 0 === KK || KK.sendLine(iK[pK])) : wK.close()
        })), (0, Qa.f)(Ci.h, wK.close), wK.open ? (0, CK.jsx)(XX, {
          className: "QuickChatWheel",
          slotCount: VX,
          picked: wK.picked,
          slotLabel: KK => iK[KK],
          renderSlot: KK => iK[KK],
          maskedSlot: AK,
          centre: null === wK.picked ? KK("controller:quickChatPick") : (0, CK.jsx)("span", {
            "data-replay-mask-text": AK(wK.picked) || void 0,
            children: iK[wK.picked]
          })
        }) : null
      },
      QX = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = AX("actionButton", pX.v), [iK, pK] = (0, hK.useState)([]);
        if ((0, Qa.f)(pX.m, (KK => {
            wK.open || (0, iX.g)() || (0, Ci.d)() || "inGame" !== rK.e.get("gameState") || (0, wi.s)() || (pK(KK), wK.show())
          })), (0, Qa.f)(pX.d, (KK => {
            wK.open && wK.aim(KK, iK.length)
          })), (0, Qa.f)(pX.i, (() => {
            if (!wK.open) return;
            const KK = wK.pickedRef.current;
            wK.close(), null !== KK && QK.m.OU(pX.o, iK[KK])
          })), (0, Qa.f)(pX.e, wK.close), !wK.open) return null;
        const AK = null !== wK.picked ? iK[wK.picked] : null;
        return (0, CK.jsx)(XX, {
          className: "ActionWheel",
          slotCount: iK.length,
          picked: wK.picked,
          slotLabel: wK => {
            const pK = iK[wK];
            return "reload" === pK.kind ? KK("controller:gameplayReload") : "customButton" === pK.kind ? pK.description || pK.icon : "touchButton" === pK.kind && "string" === typeof pK.label ? pK.label : ""
          },
          renderSlot: KK => (0, CK.jsx)(ca, {
            action: iK[KK]
          }),
          centre: AK ? (0, CK.jsx)(ca, {
            action: AK
          }) : KK("controller:actionWheelPick")
        })
      };
    var WX = iK(96);
    const UX = () => ((0, hK.useEffect)((() => {
        var KK, wK;
        const iK = (0, cK.m)(document.getElementById("root")),
          pK = (0, sK.g)(),
          aK = (() => {
            const KK = [QK.m.subscribe(Ep.e, (() => {
                Bp("blockBreak")
              })), QK.m.subscribe("damagedByOtherPlayer", (0, Gp.g)((() => {
                Bp("damage")
              }))), QK.m.subscribe("yourAttackHit", (0, Gp.g)((KK => {
                let {
                  hitSelf: wK
                } = KK;
                wK || Bp("hit")
              })))],
              wK = XK.f.onActivePadChanged((KK => {
                KK && Bp("connect")
              }));
            return () => {
              for (const wK of KK) QK.m.unsubscribe(wK);
              wK()
            }
          })(),
          AK = (() => {
            const KK = new Aa({
              getVisitId: aa.m,
              peekVisitId: aa.v,
              readReportedVisitId: () => {
                const KK = pa.g.getItem(Xa);
                return "string" === typeof KK ? KK : null
              },
              writeReportedVisitId: KK => {
                pa.g.setItem(Xa, KK)
              },
              isPadActive: sK.l,
              getPadFamily: () => {
                var KK, wK;
                return null !== (KK = null === (wK = XK.f.getActivePad()) || void 0 === wK ? void 0 : wK.family) && void 0 !== KK ? KK : null
              },
              canReport: wa.isBloxdGa4Ready,
              getInputType: ia.b,
              report: wa.logControllerUsedToGtag
            });
            let wK = 0,
              iK = null;
            const pK = aK => {
                null === iK && ("notReady" !== KK.check(aK) || null !== iK || wK >= 20 || (wK++, iK = setTimeout((() => {
                  iK = null, pK(!1)
                }), 3e3)))
              },
              aK = QK.m.subscribe("appManagerUpdated|activeInputDevice", (() => {
                pK(!0)
              })),
              AK = (0, aa.u)((() => {
                wK = 0, pK(!0)
              }));
            return () => {
              QK.m.unsubscribe(aK), AK(), null !== iK && clearTimeout(iK)
            }
          })(),
          VK = XK.f.onFrame(((KK, wK, iK) => {
            const pK = (0, sK.q)(KK, iK);
            UK.b.dispatch(KK, wK, pK)
          }));
        let WK = null !== (KK = null === (wK = XK.f.getActivePad()) || void 0 === wK ? void 0 : wK.family) && void 0 !== KK ? KK : null;
        const jK = XK.f.onActivePadChanged((KK => {
            var wK, iK;
            (UK.b.reset(), (0, sK.u)(), QK.m.OU(XK.c, KK), (null !== (wK = null === KK || void 0 === KK ? void 0 : KK.family) && void 0 !== wK ? wK : null) !== WK) && (WK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.family) && void 0 !== iK ? iK : null, QK.m.OU(vK.b, (0, vK.g)()));
            !KK && (0, sK.l)() && (0, sK.v)(rK.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          tK = () => {
            "visible" !== document.visibilityState && UK.b.clear()
          },
          RK = () => {
            UK.b.clear()
          };
        document.addEventListener("visibilitychange", tK), window.addEventListener("blur", RK), XK.f.start(), (0, Ka.i)();
        const PK = null;
        return () => {
          iK(), pK(), aK(), AK(), VK(), jK(), document.removeEventListener("visibilitychange", tK), window.removeEventListener("blur", RK), XK.f.stop(), null === PK || void 0 === PK || PK()
        }
      }), []), (0, CK.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, CK.jsx)(La, {}), (0, CK.jsx)(Ma, {}), (0, CK.jsx)(Oa, {}), (0, CK.jsx)(HA, {}), (0, CK.jsx)(wX, {}), (0, CK.jsx)(rX, {}), (0, CK.jsx)(QX, {})]
      })),
      vX = () => WX.featureFlags.useControllerSupport ? (0, CK.jsx)(UX, {}) : null;
    var sX = iK(13223),
      jX = iK(13866);
    const tX = new Set(Ka.g),
      RX = KK => `${jX.k}${(0,vK.j)()}/${KK}`,
      cX = KK => {
        if (!(0, jX.h)(KK)) return null;
        const [wK, iK] = KK.slice(jX.k.length).split("/");
        return (0, sX.c)(wK) && tX.has(iK) ? (0, Ka.d)(wK, iK) : null
      };
    var PX = iK(13870);
    const uX = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, sK.x)(), {
          gameState: iK,
          isUiHidden: pK
        } = (0, rK.t)(["gameState", "isUiHidden"]), {
          hideButtonHints: AK,
          sneakMode: XK
        } = (0, vK.n)(), [VK, QK] = (0, hK.useState)(PX.e);
        return (0, Qa.f)(Ia.q, QK), wK && !pK && "inGame" === iK && VK ? (0, CK.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!AK && (0, CK.jsx)(ta, {
            glyph: (0, WK.e)("toggle" === XK ? "sneak" : "sneakToggle")
          }), (0, CK.jsx)("span", {
            children: KK("controller:gameplaySneaking")
          })]
        }) : null
      },
      YX = 12,
      qX = KK => {
        let {
          trigger: wK,
          className: iK,
          children: pK
        } = KK;
        const aK = (0, hK.useRef)(null);
        return (0, hK.useEffect)((() => {
          let KK = 0;
          const iK = (0, HK.g)(wK, "y"),
            pK = () => {
              KK = requestAnimationFrame(pK);
              const AK = aK.current;
              if (!AK || null === wK || void 0 === wK || !wK.isConnected) return;
              const {
                left: XK,
                top: VK
              } = function(KK, wK, iK) {
                let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const AK = KK.left + KK.width / 2,
                  XK = Math.max(YX, iK.width - YX - wK.width),
                  VK = Math.min(Math.max(AK - wK.width / 2, YX), XK),
                  rK = iK.height - pK;
                let QK = 0,
                  WK = rK;
                if (aK) {
                  const KK = Math.max(0, aK.top),
                    pK = Math.min(rK, aK.bottom);
                  pK - KK >= Math.max(iK.height / 2, wK.height + 24) && (QK = KK, WK = pK)
                }
                const UK = KK.top + KK.height / 2 < (QK + WK) / 2 ? WK - YX - wK.height : QK + YX;
                return {
                  left: VK,
                  top: Math.max(YX, UK)
                }
              }(wK.getBoundingClientRect(), {
                width: AK.offsetWidth,
                height: AK.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(MA)) || 0, null !== iK && void 0 !== iK && iK.isConnected ? iK.getBoundingClientRect() : null);
              AK.style.transform = `translate3d(${Math.round(XK)}px, ${Math.round(VK)}px, 0)`, AK.style.visibility = "visible"
            };
          return pK(), () => {
            cancelAnimationFrame(KK)
          }
        }), [wK]), (0, CK.jsx)("div", {
          ref: aK,
          className: iK,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: pK
        })
      };
    var gX = iK(1884),
      IX = iK(13875),
      LX = iK(1974),
      HX = iK(5043),
      hX = iK(13881),
      NX = iK(13890);
    const bX = {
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
      CX = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, sK.x)(), iK = (0, IX.d)(), pK = (0, Ca.h)("_tasks"), AK = (0, Ca.h)("_availableLeaderboards");
        if (!wK) return null;
        const XK = (KK => {
          let {
            hasShop: wK,
            hasTasksOrLeaderboards: iK,
            canInvite: pK
          } = KK;
          const aK = [];
          return wK && aK.push("shop"), iK && aK.push("tasks"), pK && aK.push("invite"), aK.push("leave"), aK
        })({
          hasShop: iK,
          hasTasksOrLeaderboards: !(!pK && !AK),
          canInvite: (0, HX.e)()
        });
        return (0, CK.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: XK.map((wK => {
            const {
              icon: iK,
              labelKey: pK
            } = bX[wK], aK = "leave" === wK ? LX.R : LX.f;
            return (0, CK.jsx)(aK, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (KK => {
                  switch (KK) {
                    case "shop":
                      return QK.m.OU(NX.n), void ii.h.openPage(Ki.q.SHOP);
                    case "tasks":
                      return void ii.h.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, HX.h)();
                    case "leave":
                      (0, hX.d)()
                  }
                })(wK)
              },
              children: (0, CK.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, CK.jsx)(gX.b, {
                  name: iK
                }), (0, CK.jsx)("span", {
                  children: KK(pK)
                })]
              })
            }, wK)
          }))
        })
      };
    var DX = iK(2722);
    const JX = jK.z,
      MX = ["forward", "backward", "left", "right", "sprint"],
      OX = KK => KK.ctrlKey || KK.altKey || "Alt" === KK.key || "ArrowUp" === KK.key || "ArrowDown" === KK.key || "Tab" === KK.code || "/" === KK.key || "Slash" === KK.code;
    class dX {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(jK.Z).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(KK) {
        this.armed = KK
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || wK ? !KK.repeat && this.swallowedKeys.delete(KK.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(KK.code),
          continues: !1
        } : "Escape" === KK.key || KK.repeat && !this.swallowedKeys.has(KK.code) ? {
          swallow: !1,
          continues: !1
        } : iK ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(KK.code), {
          swallow: !0,
          continues: (0, sK.i)(KK)
        })
      }
      onKeyUp(KK) {
        return this.swallowedKeys.delete(KK.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aK = (0, jK.s)(KK.values, this.previousHeld),
          AK = null === iK ? -1 : (0, jK.p)(iK),
          XK = AK >= 0 && aK[AK] && !this.previousHeld[AK],
          VK = aK.some(((KK, wK) => KK && !this.previousHeld[wK] && wK !== AK)),
          rK = Math.hypot(KK.leftStick.x, KK.leftStick.y) >= JX,
          QK = Math.hypot(KK.rightStick.x, KK.rightStick.y) >= JX,
          WK = rK && !this.leftStickWasPressed || QK && !this.rightStickWasPressed;
        this.previousHeld = aK, this.leftStickWasPressed = rK, this.rightStickWasPressed = QK;
        let UK = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, UK = !0);
        const vK = !wK && XK && !pK,
          sK = !vK && this.armed && !wK && (VK || WK);
        return (vK || sK) && (this.consumeNextFrame = !0, this.consumeAfterContinue = sK, UK = !0), {
          continues: sK,
          back: vK,
          consumeHeld: UK
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const fX = new Set([...DX.l, ...DX.E]),
      eX = KK => ((KK, wK, iK) => {
        const pK = Object.keys(wK).filter((pK => !iK.has(pK) && wK[pK].includes(KK)));
        return pK.length > 0 && pK.every((KK => MX.includes(KK)))
      })(KK, DX.A, fX),
      oX = (KK, wK, iK) => {
        const pK = new dX,
          aK = KK => {
            if (!KK.isTrusted) return;
            const {
              swallow: iK,
              continues: aK
            } = pK.onKeyDown(KK, !(0, sK.A)(KK) || (0, Tp.h)() || (0, wi.s)(), eX(KK.code));
            iK && (KK.stopImmediatePropagation(), OX(KK) && KK.preventDefault()), aK && ((0, sK.v)("keyboardMouse"), wK())
          },
          AK = KK => {
            KK.isTrusted && pK.onKeyUp(KK) && (KK.stopImmediatePropagation(), OX(KK) && KK.preventDefault())
          },
          VK = () => {
            pK.forgetKeys()
          };
        window.addEventListener("keydown", aK, !0), window.addEventListener("keyup", AK, !0), window.addEventListener("blur", VK);
        const rK = XK.f.onFrame((KK => {
            const aK = UK.b.getActiveConsumerName(),
              AK = iK(),
              XK = AK ? (0, WK.e)("menuBack") : null,
              VK = null !== aK && "gameplay" !== aK,
              {
                continues: rK,
                back: QK,
                consumeHeld: jK
              } = pK.onPadFrame(KK, VK, XK, (0, sK.m)(KK));
            if (jK) {
              const KK = (0, vK.g)().swapSticks ? "right" : "left";
              UK.b.consumeAllHeld(pK.consumeLeavesMoveStick() ? KK : null)
            }
            QK ? null === AK || void 0 === AK || AK() : rK && wK()
          })),
          QK = (0, Tp.k)(`pressToContinue:${KK}`, (() => pK.blocksGameplay()));
        return {
          setArmed: KK => {
            pK.setArmed(KK)
          },
          dispose: () => {
            window.removeEventListener("keydown", aK, !0), window.removeEventListener("keyup", AK, !0), window.removeEventListener("blur", VK), rK(), QK()
          }
        }
      };
    var FX = iK(11264),
      ZX = iK(7080),
      xX = iK(6021),
      yX = iK(13230);
    const zX = KK => {
        let {
          text: wK
        } = KK;
        return (0, CK.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: wK
        })
      },
      SX = KK => {
        let {
          label: wK,
          hint: iK,
          options: pK,
          value: AK,
          onChange: XK
        } = KK;
        const {
          t: VK
        } = (0, aK.C)();
        return (0, CK.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, CK.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, CK.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, CK.jsx)("div", {
                className: "SliderText",
                children: wK
              }), iK && (0, CK.jsx)("div", {
                className: "ControllerSettingsHint",
                children: iK
              })]
            }), (0, CK.jsx)(xX.d, {
              options: pK.map((KK => ({
                label: "label" in KK ? KK.label : VK(KK.labelKey),
                value: KK.value
              }))),
              value: AK,
              onChange: KK => {
                XK(KK.value)
              }
            })]
          })
        })
      },
      mX = KK => {
        let {
          settingKey: wK,
          label: iK,
          range: pK,
          format: aK
        } = KK;
        const AK = (0, vK.n)();
        return (0, CK.jsx)(FX.d, {
          name: iK,
          min: pK.min,
          max: pK.max,
          step: pK.step,
          padStep: pK.step,
          initValue: AK[wK],
          format: aK,
          onChange: KK => {
            (0, vK.m)({
              [wK]: (0, yX.y)(KK, pK)
            })
          }
        })
      };
    var TX = iK(13892),
      GX = iK(13896);
    const EX = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      kX = KK => KK instanceof DOMException && ("SecurityError" === KK.name || "NotAllowedError" === KK.name),
      lX = KK => {
        const [wK] = [...KK.controllers].sort(((KK, wK) => GX.o[KK] - GX.o[wK]));
        return GX.m[wK]
      },
      nX = KK => {
        (0, TX.c)().allowPhoneMotion().catch((wK => {
          KK && kX(wK) ? KK() : console.warn("Could not enable the motion sensor", wK)
        }))
      },
      BX = KK => {
        let {
          status: wK
        } = KK;
        const {
          t: iK
        } = (0, aK.C)(), [pK, AK] = (0, hK.useState)(null), XK = `${wK.controllers.join(",")}|${wK.phoneMotion}`;
        (0, hK.useEffect)((() => {
          AK(null)
        }), [XK]);
        const VK = () => {
          (0, TX.c)().connectController().then((KK => {
            AK(KK > 0 ? "openFailed" : null)
          })).catch((KK => {
            kX(KK) ? AK("needsClick") : console.warn("Could not connect motion controller", KK)
          }))
        };
        if (wK.hidSupported) {
          let KK = iK("controller:settingsGyroConnectHint");
          return "needsClick" === pK ? KK = iK("controller:settingsGyroConnectNeedsClick") : "openFailed" === pK ? KK = iK("controller:settingsGyroOpenFailed") : wK.controllers.length > 0 && (KK = iK("controller:settingsGyroConnected", {
            name: lX(wK)
          })), (0, CK.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, CK.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, CK.jsx)("div", {
                className: "ControllerSettingsHint",
                children: KK
              }), (0, CK.jsx)(LX.f, {
                onClick: VK,
                children: iK("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === wK.phoneMotion) return (0, CK.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, CK.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === pK && (0, CK.jsx)("div", {
              className: "ControllerSettingsHint",
              children: iK("controller:settingsGyroAllowNeedsTap")
            }), (0, CK.jsx)(LX.f, {
              onClick: () => {
                nX((() => {
                  AK("needsTap")
                }))
              },
              children: iK("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const rK = "denied" === (QK = wK.phoneMotion) && (0, WX.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : EX[QK];
        var QK;
        return rK ? (0, CK.jsx)("div", {
          className: "ControllerSettingsHint",
          children: iK(rK)
        }) : null
      },
      KV = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, vK.n)(), iK = (0, TX.e)(), pK = (0, sK.z)(), AK = !iK.hidSupported && iK.phoneSupported && !iK.padConnected, XK = (iK.hidSupported || iK.phoneSupported) && !AK, VK = (0, WK.e)("pause");
        return (0, CK.jsxs)(CK.Fragment, {
          children: [(0, CK.jsx)(zX, {
            text: KK("controller:settingsGyro")
          }), AK && (0, CK.jsx)("div", {
            className: "ControllerSettingsHint",
            children: KK("controller:settingsGyroPhoneNeedsController")
          }), !XK && !AK && (0, CK.jsx)("div", {
            className: "ControllerSettingsHint",
            children: KK(iK.hidBlocked || iK.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), XK && (0, CK.jsx)(FX.b, {
            label: KK(iK.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: wK.gyroAiming,
            onClick: KK => {
              var wK, iK;
              (0, vK.m)({
                gyroAiming: KK
              });
              const pK = null === (wK = null === (iK = navigator.userActivation) || void 0 === iK ? void 0 : iK.isActive) || void 0 === wK || wK;
              if (!KK || !pK) return;
              const aK = (0, TX.c)(),
                AK = aK.getStatus();
              AK.hidSupported ? aK.connectControllerIfNoneGranted().catch((KK => {
                console.warn("Motion controller picker unavailable", KK)
              })) : "needsPermission" === AK.phoneMotion && nX()
            },
            circleInfoText: KK(iK.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), XK && iK.hidSupported && (0, CK.jsx)("div", {
            className: "ControllerSettingsHint",
            children: KK("controller:settingsGyroSteamHint")
          }), XK && wK.gyroAiming && (0, CK.jsxs)(CK.Fragment, {
            children: [(0, CK.jsx)(BX, {
              status: iK
            }), (0, CK.jsx)(mX, {
              settingKey: "gyroSensitivity",
              label: KK("controller:settingsGyroSensitivity"),
              range: yX.Q,
              format: yX.M
            }), (0, CK.jsx)(SX, {
              label: KK("controller:settingsGyroActivation"),
              hint: "aiming" === wK.gyroActivation && (0, CK.jsx)(ZX.c, {
                text: KK("controller:settingsGyroAimingHint", {
                  button: ZX.g
                }),
                glyph: (0, WK.e)("use")
              }),
              options: yX.P,
              value: wK.gyroActivation,
              onChange: KK => {
                (0, vK.m)({
                  gyroActivation: KK
                })
              }
            }), "button" === wK.gyroActivation && (0, CK.jsx)(SX, {
              label: KK("controller:settingsGyroButton"),
              hint: KK("controller:settingsGyroButtonHint"),
              options: yX.t.filter((KK => KK !== VK || KK === wK.gyroButton)).map((KK => ({
                label: ja(pK, KK),
                value: KK
              }))),
              value: wK.gyroButton,
              onChange: KK => {
                (0, vK.m)({
                  gyroButton: KK
                })
              }
            })]
          })]
        })
      };
    var wV = iK(2219);
    const iV = () => {
      const {
        t: KK
      } = (0, aK.C)(), wK = (0, vK.n)(), iK = (0, sK.z)();
      return (0, CK.jsxs)(CK.Fragment, {
        children: [(0, CK.jsx)(zX, {
          text: KK("controller:settingsAccessibility")
        }), (0, CK.jsx)(FX.b, {
          label: KK("controller:settingsSwapConfirmBack"),
          checked: (0, WK.A)(wK.swapConfirmBack, iK),
          onClick: KK => {
            (0, vK.m)({
              swapConfirmBack: KK === (0, WK.A)(null, iK) ? null : KK
            }), wV.i.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: KK("controller:settingsSwapConfirmBackInfo")
        }), (0, CK.jsx)(SX, {
          label: KK("controller:settingsButtonRepeat"),
          hint: KK("controller:settingsButtonRepeatHint"),
          options: yX.p,
          value: wK.buttonRepeat,
          onChange: KK => {
            (0, vK.m)({
              buttonRepeat: KK
            })
          }
        }), (0, CK.jsx)(SX, {
          label: KK("controller:settingsTapHoldTime"),
          hint: KK("controller:settingsTapHoldTimeHint"),
          options: yX.ub,
          value: wK.tapHoldTime,
          onChange: KK => {
            (0, vK.m)({
              tapHoldTime: KK
            })
          }
        }), (0, CK.jsx)(SX, {
          label: KK("controller:settingsEmoteButton"),
          hint: KK("wheel" === wK.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: yX.I,
          value: wK.emoteButton,
          onChange: KK => {
            (0, vK.m)({
              emoteButton: KK
            })
          }
        }), (0, CK.jsx)(SX, {
          label: KK("controller:settingsAttackMode"),
          hint: KK("toggle" === wK.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: yX.o,
          value: wK.attackMode,
          onChange: KK => {
            (0, vK.m)({
              attackMode: KK
            })
          }
        }), (0, CK.jsx)(FX.b, {
          label: KK("controller:settingsLargePointer"),
          checked: wK.largePointer,
          onClick: KK => {
            (0, vK.m)({
              largePointer: KK
            })
          },
          circleInfoText: KK("controller:settingsLargePointerInfo")
        })]
      })
    };
    var pV = iK(13899);
    const aV = new class {
        constructor(KK) {
          this.router = KK, this.current = null
        }
        claim(KK, wK) {
          const iK = this.current;
          iK && (this.current = null, iK.release(), iK.onTakenOver());
          const pK = this.router.register({
              ...KK,
              name: "capture"
            }),
            aK = {
              release: pK,
              onTakenOver: wK
            };
          return this.current = aK, () => {
            this.current === aK && (this.current = null), pK()
          }
        }
      }(UK.b),
      AV = KK => {
        (0, hK.useEffect)((() => {
          if (!KK) return;
          const wK = KK();
          let iK = !1;
          const pK = () => {
              iK || (iK = !0, wK.onEnd())
            },
            aK = aV.claim({
              isActive: () => !iK,
              onFrame: KK => {
                wK.onFrame(KK, pK)
              }
            }, pK),
            AK = void 0 === wK.timeoutMs ? void 0 : window.setTimeout(pK, wK.timeoutMs),
            XK = KK => {
              "Escape" === KK.key && (KK.preventDefault(), KK.stopPropagation(), pK())
            };
          return window.addEventListener("keydown", XK, !0), () => {
            iK = !0, aK(), window.clearTimeout(AK), window.removeEventListener("keydown", XK, !0)
          }
        }), [KK])
      },
      XV = KK => {
        let {
          row: wK,
          capturing: iK,
          onCapture: pK,
          holdFillRef: AK,
          onRebind: XK,
          swapped: VK
        } = KK;
        const {
          t: rK
        } = (0, aK.C)();
        if ("fixed" === wK.kind) return (0, CK.jsx)(PA.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, CK.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, CK.jsx)("div", {
              className: "ControlName",
              children: rK(wK.labelKey)
            }), (0, CK.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, CK.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, CK.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, CK.jsx)(ta, {
                    glyph: "move" === wK.stick ? (0, WK.o)() : (0, WK.k)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: QK
        } = wK, UK = (0, WK.e)(QK), vK = (0, WK.g)(QK), sK = UK !== vK && (0, WK.b)(QK, vK);
        return (0, CK.jsxs)(PA.d, {
          level: 2,
          surface: "panel",
          className: bK()("ControlRow PadControlRow", {
            Capturing: iK
          }),
          children: [(0, CK.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, CK.jsx)("div", {
              className: "ControlName",
              children: rK(yX.j[QK])
            }), (0, CK.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!iK && (0, CK.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, CK.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pK(QK)
                  },
                  children: (0, CK.jsx)(ta, {
                    glyph: UK
                  })
                }), sK && (0, CK.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: rK("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    XK(QK, vK)
                  },
                  children: (0, CK.jsx)(gX.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), iK && (0, CK.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, CK.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, CK.jsx)("span", {
                    children: rK("controller:settingsCapturePrompt")
                  }), (0, CK.jsx)("div", {
                    ref: AK,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, CK.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pK(null)
                  },
                  children: "\xd7"
                })]
              }), iK && (0, CK.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, CK.jsx)(ZX.c, {
                  text: rK((0, WK.b)(QK, (0, WK.e)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: ZX.g
                  }),
                  glyph: (0, WK.e)("menuBack")
                })
              })]
            })]
          }), VK.map((KK => (0, CK.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, CK.jsx)(ZX.c, {
              text: rK("controller:settingsSwapNotice", {
                action: rK(yX.j[KK]),
                button: ZX.g
              }),
              glyph: (0, WK.e)(KK)
            })
          }, KK))), iK && (0, CK.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${yX.w}ms`
            }
          })]
        })
      },
      VV = [],
      rV = KK => {
        let {
          layoutSetting: wK
        } = KK;
        const {
          t: iK
        } = (0, aK.C)(), pK = (0, vK.n)();
        (0, sK.z)();
        const AK = (0, hK.useRef)(null),
          [XK, VK] = (0, hK.useState)(null),
          rK = (0, hK.useCallback)(((KK, wK) => {
            const iK = (0, vK.g)().bindings;
            (0, WK.w)(KK, wK);
            const pK = (0, WK.r)(iK, KK);
            VK(pK.length > 0 ? {
              action: KK,
              swapped: pK
            } : null)
          }), []),
          [QK, tK] = ((KK, wK) => {
            const [iK, pK] = (0, hK.useState)(null), aK = (0, hK.useMemo)((() => iK ? () => {
              const aK = (0, WK.e)("menuBack"),
                AK = new yX.b(aK, (0, WK.e)("menuConfirm"), (KK => (0, WK.b)(iK, KK)));
              return {
                onFrame: (pK, XK) => {
                  var VK;
                  const rK = pK.frame.timestampMs,
                    QK = AK.update({
                      ...pK,
                      isDown: KK => (0, jK.M)(pK.frame.values, KK)
                    }, rK);
                  null === (VK = KK.current) || void 0 === VK || VK.style.setProperty("width", 100 * AK.getBindHoldProgress(rK) + "%"), QK && ("bind" === QK.kind ? (UK.b.consumeButton(QK.button), wK(iK, QK.button)) : UK.b.consumeButton(aK), XK())
                },
                onEnd: () => {
                  pK(null)
                },
                timeoutMs: yX.w
              }
            } : null), [iK, KK, wK]);
            return AV(aK), [iK, pK]
          })(AK, rK),
          RK = KK => {
            KK && VK(null), tK(KK)
          };
        (0, hK.useEffect)((() => {
          if (!XK) return;
          const KK = window.setTimeout((() => {
            VK(null)
          }), yX.tb);
          return () => {
            window.clearTimeout(KK)
          }
        }), [XK]);
        const cK = !pK.swapSticks && 0 === Object.keys(pK.bindings).length;
        return (0, CK.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, CK.jsx)("div", {
            className: "SliderText",
            children: iK("controller:settingsRemap")
          }), (0, CK.jsx)("div", {
            className: "ControllerSettingsHint",
            children: iK("controller:settingsRemapHint")
          }), (0, CK.jsx)(LX.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: cK,
            onClick: () => {
              RK(null), VK(null), (0, WK.z)()
            },
            children: iK("controller:settingsResetAll")
          }), wK, yX.kb.map(((KK, wK) => (0, CK.jsx)(pV.d, {
            title: iK(KK.titleKey),
            defaultOpen: 0 === wK,
            children: KK.rows.map((KK => (0, CK.jsx)(XV, {
              row: KK,
              capturing: "action" === KK.kind && KK.action === QK,
              onCapture: RK,
              holdFillRef: AK,
              onRebind: rK,
              swapped: "action" === KK.kind && (null === XK || void 0 === XK ? void 0 : XK.action) === KK.action ? XK.swapped : VV
            }, "action" === KK.kind ? KK.action : KK.labelKey)))
          }, KK.titleKey)))]
        })
      },
      QV = KK => {
        let {
          deadzone: wK,
          dotRef: iK,
          labelKey: pK
        } = KK;
        const {
          t: AK
        } = (0, aK.C)();
        return (0, CK.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, CK.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, CK.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * wK + "%",
                height: 100 * wK + "%"
              }
            }), (0, CK.jsx)("div", {
              ref: iK,
              className: "ControllerTesterDot"
            })]
          }), (0, CK.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: AK(pK)
          })]
        })
      },
      WV = (KK, wK, iK, pK) => {
        var aK;
        KK && (KK.style.left = 50 + 50 * Math.max(-1, Math.min(1, wK.x)) + "%", KK.style.top = 50 + 50 * Math.max(-1, Math.min(1, wK.y)) + "%", null === (aK = KK.parentElement) || void 0 === aK || aK.classList.toggle("Active", pK || Math.hypot(wK.x, wK.y) > iK))
      },
      UV = KK => {
        const wK = {
            deadzone: KK.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          iK = {
            deadzone: KK.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return KK.swapSticks ? {
          left: iK,
          right: wK
        } : {
          left: wK,
          right: iK
        }
      },
      vV = () => {
        const {
          t: KK
        } = (0, aK.C)(), wK = (() => {
          const [KK, wK] = (0, hK.useState)((() => XK.f.getActivePad()));
          return (0, Qa.f)(XK.c, (() => {
            wK(XK.f.getActivePad())
          })), KK
        })(), iK = UV((0, vK.n)()), pK = (0, hK.useRef)(null), AK = (0, hK.useRef)(null), VK = (0, hK.useRef)([]), rK = (0, hK.useRef)(null), QK = (0, hK.useRef)(null), [sK, tK] = (KK => {
          const [wK, iK] = (0, hK.useState)(!1), pK = (0, hK.useMemo)((() => wK ? () => {
            const wK = (0, WK.e)("menuBack"),
              pK = new yX.f;
            return {
              onFrame: (iK, aK) => {
                var AK;
                const XK = pK.update({
                  pressed: iK.wasPressed(wK),
                  held: iK.isHeld(wK)
                }, iK.frame.timestampMs);
                null === (AK = KK.current) || void 0 === AK || AK.style.setProperty("width", 100 * XK + "%"), XK >= 1 && (UK.b.consumeButton(wK), aK())
              },
              onEnd: () => {
                iK(!1)
              }
            }
          } : null), [wK, KK]);
          return AV(pK), [wK, iK]
        })(AK);
        (0, hK.useEffect)((() => {
          const KK = KK => {
            for (const iK of jK.ab) {
              const wK = (0, jK.p)(iK),
                pK = VK.current[wK];
              if (!pK) continue;
              const aK = KK.values[wK];
              pK.classList.toggle("Pressed", aK >= jK.z), (0, jK.O)(wK) && pK.style.setProperty("--trigger-fill", `${Math.round(100*aK)}%`)
            }
            const wK = UV((0, vK.g)());
            WV(rK.current, KK.leftStick, wK.left.deadzone, KK.values[(0, jK.p)("LS")] >= jK.z), WV(QK.current, KK.rightStick, wK.right.deadzone, KK.values[(0, jK.p)("RS")] >= jK.z)
          };
          return wK || KK((0, jK.v)()), XK.f.onFrame(KK)
        }), [wK]), (0, hK.useEffect)((() => {
          wK || tK(!1)
        }), [wK, tK]), (0, hK.useEffect)((() => {
          var KK;
          sK && (null === (KK = pK.current) || void 0 === KK || KK.scrollIntoView({
            block: "nearest"
          }))
        }), [sK]);
        const RK = yX.eb.find((KK => KK.value === (null === wK || void 0 === wK ? void 0 : wK.family)));
        return (0, CK.jsxs)("div", {
          ref: pK,
          className: bK()("SettingBox ControllerTester", {
            Testing: sK
          }),
          children: [(0, CK.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, CK.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [wK && (0, CK.jsx)("div", {
                children: KK("controller:settingsTesterFamily", {
                  family: RK ? KK(RK.labelKey) : wK.family
                })
              }), wK && (0, CK.jsx)("div", {
                className: "ControllerTesterPadId",
                children: wK.id
              }), !wK && (0, CK.jsx)("div", {
                children: KK("controller:settingsTesterNoPad")
              })]
            }), (wK || sK) && (0, CK.jsx)(LX.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                tK(!sK)
              },
              children: KK(sK ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), wK && !sK && (0, CK.jsx)("div", {
            className: "ControllerSettingsHint",
            children: KK("controller:settingsTesterHint")
          }), sK && (0, CK.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, CK.jsx)(ZX.c, {
              text: KK("controller:settingsTesterTesting", {
                button: ZX.g
              }),
              glyph: (0, WK.e)("menuBack")
            }), (0, CK.jsx)("div", {
              ref: AK,
              className: "ControllerTesterExitFill"
            })]
          }), (0, CK.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, CK.jsx)(QV, {
              deadzone: iK.left.deadzone,
              dotRef: rK,
              labelKey: iK.left.labelKey
            }), (0, CK.jsx)("div", {
              className: "ControllerTesterButtons",
              children: jK.ab.map((KK => {
                const iK = (0, jK.p)(KK);
                return (0, CK.jsx)(PA.d, {
                  level: 2,
                  ref: KK => {
                    VK.current[iK] = KK
                  },
                  className: (0, jK.O)(iK) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, CK.jsx)(ta, {
                    glyph: KK,
                    family: null === wK || void 0 === wK ? void 0 : wK.family
                  })
                }, KK)
              }))
            }), (0, CK.jsx)(QV, {
              deadzone: iK.right.deadzone,
              dotRef: QK,
              labelKey: iK.right.labelKey
            })]
          })]
        })
      },
      sV = (0, hK.memo)((function() {
        const {
          t: KK
        } = (0, aK.C)(), wK = (0, vK.n)(), [iK, pK] = (0, hK.useState)(!1);
        return (0, hK.useEffect)((() => {
          if (!iK) return;
          const KK = window.setTimeout((() => {
            pK(!1)
          }), yX.tb);
          return () => {
            window.clearTimeout(KK)
          }
        }), [iK]), (0, CK.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, CK.jsx)(zX, {
            text: KK("controller:settingsLook")
          }), (0, CK.jsx)(mX, {
            settingKey: "lookSensitivityX",
            label: KK("controller:settingsLookSensitivityX"),
            range: yX.nb,
            format: yX.O
          }), (0, CK.jsx)(mX, {
            settingKey: "lookSensitivityY",
            label: KK("controller:settingsLookSensitivityY"),
            range: yX.nb,
            format: yX.O
          }), (0, CK.jsx)(mX, {
            settingKey: "aimLookSensitivity",
            label: KK("controller:settingsAimLookSensitivity"),
            range: yX.n,
            format: yX.O
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsLookCurve"),
            hint: KK("controller:settingsLookCurveHint"),
            options: yX.Z,
            value: wK.lookCurve,
            onChange: KK => {
              (0, vK.m)({
                lookCurve: KK
              })
            }
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsInvertLookX"),
            checked: wK.invertLookX,
            onClick: KK => {
              (0, vK.m)({
                invertLookX: KK
              })
            }
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsInvertLookY"),
            checked: wK.invertLookY,
            onClick: KK => {
              (0, vK.m)({
                invertLookY: KK
              })
            }
          }), (0, CK.jsx)(mX, {
            settingKey: "lookDeadzone",
            label: KK("controller:settingsLookDeadzone"),
            range: yX.F,
            format: yX.J
          }), (0, CK.jsx)(KV, {}), (0, CK.jsx)(zX, {
            text: KK("controller:settingsMovement")
          }), (0, CK.jsx)(mX, {
            settingKey: "moveDeadzone",
            label: KK("controller:settingsMoveDeadzone"),
            range: yX.F,
            format: yX.J
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsAutoSprint"),
            checked: wK.autoSprint,
            onClick: KK => {
              (0, vK.m)({
                autoSprint: KK
              })
            },
            circleInfoText: KK("controller:settingsAutoSprintInfo")
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsSneak"),
            options: yX.qb,
            value: wK.sneakMode,
            onChange: KK => {
              (0, vK.m)({
                sneakMode: KK
              })
            }
          }), (0, CK.jsx)(zX, {
            text: KK("controller:settingsButtons")
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsPromptFamily"),
            options: yX.eb,
            value: wK.promptFamily,
            onChange: KK => {
              (0, vK.m)({
                promptFamily: KK
              })
            }
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsHideButtonHints"),
            checked: wK.hideButtonHints,
            onClick: KK => {
              (0, vK.m)({
                hideButtonHints: KK
              })
            }
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsVibration"),
            checked: wK.vibration,
            onClick: KK => {
              (0, vK.m)({
                vibration: KK
              }), KK && Bp("preview")
            }
          }), (0, CK.jsx)(mX, {
            settingKey: "cursorSpeed",
            label: KK("controller:settingsCursorSpeed"),
            range: yX.C,
            format: yX.O
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsCursorMagnetism"),
            checked: wK.cursorMagnetism,
            onClick: KK => {
              (0, vK.m)({
                cursorMagnetism: KK
              })
            }
          }), (0, CK.jsx)(FX.b, {
            label: KK("controller:settingsMenuBackToCategories"),
            checked: wK.menuBackToCategories,
            onClick: KK => {
              (0, vK.m)({
                menuBackToCategories: KK
              })
            }
          }), (0, CK.jsx)(rV, {
            layoutSetting: (0, CK.jsxs)(CK.Fragment, {
              children: [WK.d.map((iK => (0, CK.jsx)(FX.b, {
                label: KK(yX.V[iK]),
                checked: (0, WK.t)(iK, wK),
                onClick: KK => {
                  pK(!(0, WK.D)(iK, KK))
                }
              }, iK))), iK && (0, CK.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: KK("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, CK.jsx)(iV, {}), (0, CK.jsx)(zX, {
            text: KK("controller:settingsAlternatives")
          }), (0, CK.jsx)("div", {
            className: "ControllerSettingsHint",
            children: KK("controller:settingsAlternativesHint")
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsMenuNavigation"),
            hint: KK("controller:settingsMenuNavigationHint"),
            options: yX.ab,
            value: wK.menuNavigation,
            onChange: KK => {
              (0, vK.m)({
                menuNavigation: KK
              })
            }
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsInventoryNavigation"),
            hint: KK("controller:settingsInventoryNavigationHint"),
            options: yX.U,
            value: wK.inventoryNavigation,
            onChange: KK => {
              (0, vK.m)({
                inventoryNavigation: KK
              })
            }
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsQuickChat"),
            hint: KK("controller:settingsQuickChatHint"),
            options: yX.hb,
            value: wK.quickChat,
            onChange: KK => {
              (0, vK.m)({
                quickChat: KK
              })
            }
          }), (0, CK.jsx)(SX, {
            label: KK("controller:settingsLeaderboardButton"),
            hint: KK("controller:settingsLeaderboardButtonHint"),
            options: yX.X,
            value: wK.leaderboardButton,
            onChange: KK => {
              (0, vK.m)({
                leaderboardButton: KK
              })
            }
          }), (0, CK.jsx)(zX, {
            text: KK("controller:settingsTester")
          }), (0, CK.jsx)(vV, {})]
        })
      }));
    (0, aK.c)(pK);
    for (const PV of (0, AK.p)()) PV.connected ? XK.f.handleConnectionEvent(PV) : XK.f.handleDisconnectionEvent(PV);
    const jV = () => null !== XK.f.getActivePad(),
      tV = () => kw.getState(),
      RV = () => kw.isSteppingSlots(),
      cV = (KK, wK) => {
        const iK = mp.getFocused();
        mp.isActive() && iK && KK.contains(iK) && mp.setFocus(wK, {
          scroll: !1
        })
      }
  },
  13178: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      f: () => QK
    });
    var pK = iK(1933),
      aK = iK(1927);
    const AK = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      XK = "28de",
      VK = new Set(["1205"]),
      rK = (KK, wK) => {
        const iK = (0, pK.e)(KK);
        if ((null === iK || void 0 === iK ? void 0 : iK.vendor) === XK) return VK.has(iK.product) ? "steamdeck" : "xbox";
        if (iK && AK[iK.vendor]) return AK[iK.vendor];
        if ((0, aK.b)(KK)) return "nintendo";
        const rK = `${KK} ${null!==wK&&void 0!==wK?wK:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(rK) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(rK) ? "nintendo" : /steam deck/.test(rK) ? "steamdeck" : "xbox"
      },
      QK = KK => {
        var wK;
        return (null === (wK = (0, pK.e)(KK)) || void 0 === wK ? void 0 : wK.vendor) === XK
      }
  },
  13235: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => QK,
      e: () => VK
    });
    var pK = iK(13175);
    const aK = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      AK = new Set(["capture", "gameplay"]),
      XK = ["Up", "Down", "Left", "Right"],
      VK = KK => XK.includes(KK),
      rK = .25;
    const QK = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(pK.Z).fill(!1), this.previousHeld = new Array(pK.Z).fill(!1), this.consumedButtons = new Array(pK.Z).fill(!1), this.suppressedReleases = new Array(pK.Z).fill(!1), this.wakeOwned = new Array(pK.Z).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, pK.v)()
      }
      register(KK) {
        return this.consumers.has(KK.name) && console.warn(`Controller consumer "${KK.name}" registered twice; the newer one replaces it.`), this.consumers.set(KK.name, KK), () => {
          var wK;
          this.consumers.get(KK.name) === KK && (this.activeName === KK.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (wK = this.peek) || void 0 === wK ? void 0 : wK.over) === KK.name && (this.peek = null), this.consumers.delete(KK.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(KK) {
        return this.held[(0, pK.p)(KK)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(pK.Z).fill(!1), this.previousHeld = new Array(pK.Z).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, pK.v)()
      }
      dispatch(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = KK, this.previousHeld = this.held, this.held = (0, pK.s)(KK.values, this.previousHeld);
        for (let AK = 0; AK < pK.Z; AK++) this.suppressedReleases[AK] = !this.held[AK] && this.consumedButtons[AK], this.held[AK] || (this.consumedButtons[AK] = !1), this.wakeOwned[AK] && (this.held[AK] ? (this.consumedButtons[AK] = !0, this.wakeOwned[AK] = !1) : KK.values[AK] < pK.W && (this.wakeOwned[AK] = !1));
        Math.hypot(KK.leftStick.x, KK.leftStick.y) < rK && (this.leftStickConsumed = !1), Math.hypot(KK.rightStick.x, KK.rightStick.y) < rK && (this.rightStickConsumed = !1);
        const aK = this.pickActive();
        if ((null === aK || void 0 === aK ? void 0 : aK.name) !== this.activeName) {
          var XK, VK, QK, WK, UK, vK;
          const KK = this.activeName,
            wK = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            iK = null !== (XK = null === aK || void 0 === aK || null === (VK = aK.peek) || void 0 === VK ? void 0 : VK.call(aK)) && void 0 !== XK ? XK : null,
            AK = null === KK && !!iK && !(null === (QK = this.consumers.get(iK.over)) || void 0 === QK || !QK.onPeekFrame),
            rK = iK && (iK.over === KK || AK) ? iK : null,
            sK = null !== this.peek && this.peek.over === (null === aK || void 0 === aK ? void 0 : aK.name) ? this.peek : null;
          this.deactivateCurrent(null !== rK, null !== sK), this.activeName = null !== (WK = null === aK || void 0 === aK ? void 0 : aK.name) && void 0 !== WK ? WK : null, null === KK || this.handOffPending || this.consumeAllHeld();
          const jK = null === (UK = null !== rK && void 0 !== rK ? rK : sK) || void 0 === UK ? void 0 : UK.stick;
          "left" === jK && wK.left ? this.leftStickConsumed = !1 : "right" === jK && wK.right && (this.rightStickConsumed = !1), this.peek = rK, aK || null === KK ? aK && (null === (vK = this.idleResume) || void 0 === vK ? void 0 : vK.name) === aK.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: KK,
            left: wK.left && this.leftStickConsumed,
            right: wK.right && this.rightStickConsumed
          }, aK && (this.idleResume = null);
          for (let aK = 0; aK < pK.Z; aK++) this.previousHeld[aK] && !this.held[aK] && (this.suppressedReleases[aK] = !0)
        }
        var sK, jK;
        (this.handOffPending = !1, aK) && (iK && !AK.has(aK.name) && this.consumeWakePress(aK), aK.onFrame(this.buildInput(KK, wK, iK)), this.peek && (null === (sK = this.consumers.get(this.peek.over)) || void 0 === sK || null === (jK = sK.onPeekFrame) || void 0 === jK || jK.call(sK, this.buildInput(KK, wK, !1, this.peek.stick))))
      }
      consumeWakePress(KK) {
        for (let aK = 0; aK < pK.Z; aK++) {
          var wK, iK;
          const AK = pK.ab[aK];
          (null !== (wK = null === (iK = KK.wakePressActs) || void 0 === iK ? void 0 : iK.call(KK, AK)) && void 0 !== wK ? wK : XK.includes(AK)) || (this.held[aK] ? this.consumedButtons[aK] = !0 : this.lastFrame.values[aK] >= pK.T && (this.wakeOwned[aK] = !0))
        }
      }
      pickActive() {
        for (const KK of aK) {
          const wK = this.consumers.get(KK);
          if (wK && wK.isActive()) return wK
        }
        return null
      }
      deactivateCurrent() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var iK, pK, aK, AK;
        this.activeName && (null === (iK = this.consumers.get(this.activeName)) || void 0 === iK || null === (pK = iK.onDeactivate) || void 0 === pK || pK.call(iK, KK));
        this.peek && !wK && (null === (aK = this.consumers.get(this.peek.over)) || void 0 === aK || null === (AK = aK.onDeactivate) || void 0 === AK || AK.call(aK, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let aK = 0; aK < pK.Z; aK++) this.held[aK] && (this.consumedButtons[aK] = !0);
        const {
          leftStick: wK,
          rightStick: iK
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== KK && (this.leftStickConsumed || Math.hypot(wK.x, wK.y) >= rK), this.rightStickConsumed = "right" !== KK && (this.rightStickConsumed || Math.hypot(iK.x, iK.y) >= rK)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(KK) {
        const wK = (0, pK.p)(KK);
        this.held[wK] && (this.consumedButtons[wK] = !0)
      }
      buildInput(KK, wK, iK, aK) {
        const AK = this.held,
          XK = this.previousHeld,
          VK = aK ? new Array(pK.Z).fill(!0) : [...this.consumedButtons],
          rK = aK ? VK : [...this.suppressedReleases],
          QK = !this.leftStickConsumed && (!aK || "left" === aK),
          WK = !this.rightStickConsumed && (!aK || "right" === aK);
        return {
          frame: KK,
          dtMs: wK,
          isHeld: KK => {
            const wK = (0, pK.p)(KK);
            return AK[wK] && !VK[wK]
          },
          wasPressed: KK => {
            const wK = (0, pK.p)(KK);
            return AK[wK] && !XK[wK] && !VK[wK]
          },
          wasReleased: KK => {
            const wK = (0, pK.p)(KK);
            return !AK[wK] && XK[wK] && !rK[wK]
          },
          value: wK => {
            const iK = (0, pK.p)(wK);
            return VK[iK] ? 0 : KK.values[iK]
          },
          leftStick: QK ? KK.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: WK ? KK.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: iK
        }
      }
    }
  },
  13217: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK.d,
      f: () => vK.e,
      g: () => NK,
      j: () => bK,
      m: () => CK,
      n: () => DK
    });
    var pK = iK(59),
      aK = iK(1043),
      AK = iK(29),
      XK = iK(1966),
      VK = iK(36),
      rK = iK(13223),
      QK = iK(13175),
      WK = iK(13213),
      UK = iK(13168),
      vK = iK(2737),
      sK = iK(13230);
    const jK = {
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
      tK = "controllerSettings",
      RK = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      cK = ["auto", ...rK.b],
      PK = KK => wK => "number" === typeof wK && Number.isFinite(wK) ? (0, sK.y)(wK, KK) : void 0,
      uK = KK => "boolean" === typeof KK ? KK : void 0,
      YK = KK => wK => (0, aK.h)(KK, wK) ? wK : void 0,
      qK = {
        lookSensitivityX: PK(sK.nb),
        lookSensitivityY: PK(sK.nb),
        aimLookSensitivity: PK(sK.n),
        invertLookX: uK,
        invertLookY: uK,
        lookCurve: YK(QK.R),
        lookDeadzone: PK(sK.F),
        moveDeadzone: PK(sK.F),
        swapSticks: uK,
        autoSprint: uK,
        sneakMode: YK(["toggle", "hold"]),
        tapHoldTime: YK(["short", "medium", "long"]),
        attackMode: YK(["hold", "toggle"]),
        promptFamily: YK(cK),
        hideButtonHints: uK,
        vibration: uK,
        cursorSpeed: PK(sK.C),
        cursorMagnetism: uK,
        buttonRepeat: YK(QK.r),
        largePointer: uK,
        menuBackToCategories: uK,
        swapConfirmBack: uK,
        menuNavigation: YK(["hybrid", "focus", "cursor"]),
        inventoryNavigation: YK(["hybrid", "slot", "cursor"]),
        quickChat: YK(["wheel", "off"]),
        leaderboardButton: YK(["shop", "leaderboard"]),
        gyroAiming: uK,
        gyroSensitivity: PK(sK.Q),
        gyroActivation: YK(["always", "aiming", "button"]),
        gyroButton: YK(QK.ab),
        emoteButton: YK(["tapHold", "wheel"])
      },
      gK = [{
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
      IK = KK => {
        const wK = {};
        if ("object" !== typeof KK || null === KK) return wK;
        for (const [iK, pK] of Object.entries(KK)) Object.prototype.hasOwnProperty.call(WK.g, iK) && (0, aK.h)(QK.ab, pK) && (wK[iK] = pK);
        return wK
      },
      LK = KK => {
        const wK = {};
        for (const iK of Object.keys(jK))("bindings" === iK ? Object.keys(KK.bindings).length > 0 : KK[iK] !== jK[iK]) && (wK[iK] = KK[iK]);
        0 !== Object.keys(wK).length ? VK.f.setItem(tK, wK) : VK.f.removeItem(tK)
      };
    let HK = (() => {
        const KK = VK.f.getItem(tK),
          wK = (KK => {
            const wK = "object" === typeof KK && null !== KK ? KK : {},
              iK = {
                ...jK,
                bindings: IK(wK.bindings)
              };
            for (const aK of Object.keys(qK)) {
              const KK = qK[aK](wK[aK]);
              void 0 !== KK && (iK[aK] = KK)
            }
            const pK = Object.keys(wK).filter((KK => !!Object.prototype.hasOwnProperty.call(jK, KK) && ("bindings" === KK ? "object" !== typeof wK.bindings || null === wK.bindings || Object.keys(wK.bindings).length !== Object.keys(iK.bindings).length : iK[KK] !== wK[KK])));
            return pK.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${pK.join(", ")}`), iK
          })(KK);
        return null !== KK && void 0 !== KK && LK(wK), wK
      })(),
      hK = {
        ...HK,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const KK = {},
            wK = new URLSearchParams(window.location.search);
          for (const {
              param: iK,
              key: pK
            }
            of gK) {
            const aK = qK[pK](wK.get(iK));
            void 0 !== aK && (KK[pK] = aK)
          }
          return KK
        })()
      };
    const NK = () => hK,
      bK = () => {
        var KK, wK;
        const iK = NK().promptFamily;
        return "auto" !== iK ? iK : null !== (KK = null === (wK = UK.f.getActivePad()) || void 0 === wK ? void 0 : wK.family) && void 0 !== KK ? KK : "xbox"
      },
      CK = KK => {
        const wK = hK;
        HK = {
          ...HK,
          ...KK
        }, LK(HK), hK = {
          ...hK,
          ...KK
        }, (KK => {
          AK.m.OU(vK.e, hK), RK.some((wK => KK[wK] !== hK[wK])) && AK.m.OU(vK.d, hK)
        })(wK)
      },
      DK = () => {
        const [KK, wK] = (0, pK.useState)(hK);
        return (0, XK.f)(vK.e, wK), KK
      }
  },
  13659: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    const pK = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      aK = KK => pK.has(KK)
  },
  13168: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK.c,
      f: () => tK
    });
    var pK = iK(13175),
      aK = iK(13178),
      AK = iK(13185),
      XK = iK(13193),
      VK = iK(1924),
      rK = iK(1939),
      QK = iK(1927),
      WK = iK(13198),
      UK = iK(2737);
    const vK = AK.e.max,
      sK = KK => {
        const wK = new Array(pK.Z).fill(0);
        for (let iK = 0; iK < pK.Z && iK < KK.buttons.length; iK++) {
          const aK = KK.buttons[iK];
          wK[iK] = aK.pressed && !(0, pK.O)(iK) ? Math.max(aK.value, pK.z) : aK.value
        }
        return wK
      },
      jK = (KK, wK) => {
        var iK, pK;
        return {
          x: null !== (iK = KK.axes[wK]) && void 0 !== iK ? iK : 0,
          y: null !== (pK = KK.axes[wK + 1]) && void 0 !== pK ? pK : 0
        }
      };
    const tK = new class {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XK.c;
        this.readGamepads = KK, this.requireTrustedPads = wK, this.nativeReader = iK, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, VK.d)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = KK => {
          KK.isTrusted && this.trustedIndices.add(KK.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = KK => {
          this.trustedIndices.delete(KK.gamepad.index)
        }, this.wv = KK => {
          if (this.rafId = 0, !this.running) return;
          const wK = 0 === this.lastTimestampMs ? 16 : Math.min(100, KK - this.lastTimestampMs);
          this.lastTimestampMs = KK;
          try {
            this.poll(KK, wK)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.wv))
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
      onFrame(KK) {
        return this.frameListeners.add(KK), () => {
          this.frameListeners.delete(KK)
        }
      }
      onActivePadChanged(KK) {
        return this.connectionListeners.add(KK), () => {
          this.connectionListeners.delete(KK)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(KK) {
        return this.connectedListeners.add(KK), () => {
          this.connectedListeners.delete(KK)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const KK = this.readPads()[this.activeInfo.index],
          wK = KK ? this.readPad(KK) : null;
        return wK && wK.id === this.activeInfo.id ? KK : null
      }
      poll(KK, wK) {
        var iK, aK;
        const XK = this.readPads();
        let VK = null,
          rK = !1;
        const QK = [],
          WK = Math.max(XK.length, this.slots.length);
        for (let uK = 0; uK < WK; uK++) {
          var UK;
          const wK = uK < XK.length ? XK[uK] : null,
            iK = wK ? this.readPad(wK) : null;
          if (!iK || !iK.connected || !this.isUsable(iK)) {
            this.slots[uK] = null;
            continue
          }
          let aK = this.slots[uK];
          aK && aK.id === iK.id || (aK = {
            id: iK.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new AK.b,
            rightRest: new AK.b
          }, this.slots[uK] = aK);
          const WK = jK(iK, 0),
            tK = jK(iK, 2),
            RK = "standard" === iK.mapping ? 0 : AK.k,
            cK = null === aK.lastPollMs ? 0 : Math.min(Math.max(0, KK - aK.lastPollMs), AK.h);
          aK.lastPollMs = KK, aK.leftInBandMs = Math.hypot(WK.x, WK.y) < vK ? null === aK.leftInBandMs ? 0 : aK.leftInBandMs + cK : null, aK.rightInBandMs = Math.hypot(tK.x, tK.y) < vK ? null === aK.rightInBandMs ? 0 : aK.rightInBandMs + cK : null, !aK.leftSettled && null !== aK.leftInBandMs && aK.leftInBandMs >= RK && (aK.leftSettled = !0), !aK.rightSettled && null !== aK.rightInBandMs && aK.rightInBandMs >= RK && (aK.rightSettled = !0), aK.leftRest.observe(WK, KK), aK.rightRest.observe(tK, KK);
          const PK = sK(iK),
            YK = (0, pK.s)(PK, aK.held),
            qK = aK.held,
            gK = YK.map(((KK, wK) => KK && !qK[wK]));
          aK.held = YK;
          const IK = {
            pad: iK,
            slot: aK,
            values: PK
          };
          uK === (null === (UK = this.activeInfo) || void 0 === UK ? void 0 : UK.index) && iK.id === this.activeInfo.id ? (VK = IK, rK = gK.includes(!0)) : gK.includes(!0) && QK.push({
            polled: IK,
            rose: gK
          })
        }
        const tK = this.slots.some((KK => null !== KK));
        if (tK !== this.anyPadConnected) {
          this.anyPadConnected = tK;
          for (const KK of this.connectedListeners) KK()
        }
        const RK = null !== (iK = null === (aK = VK) || void 0 === aK ? void 0 : aK.slot.held) && void 0 !== iK ? iK : [],
          cK = rK ? void 0 : QK.find((KK => {
            let {
              rose: wK
            } = KK;
            return wK.some(((KK, wK) => KK && !RK[wK]))
          }));
        if (cK ? (VK = cK.polled, this.setActive(cK.polled.pad)) : this.activeInfo && !VK && this.setActive(null), !VK || !this.activeInfo) return;
        const PK = ((KK, wK) => {
          let {
            pad: iK,
            slot: aK,
            values: AK
          } = KK;
          const XK = (0, pK.v)(wK);
          return XK.values = AK, aK.leftSettled && (XK.leftStick = aK.leftRest.apply(jK(iK, 0))), aK.rightSettled && (XK.rightStick = aK.rightRest.apply(jK(iK, 2))), XK
        })(VK, KK);
        for (const pK of this.frameListeners) pK(PK, wK, this.activeInfo)
      }
      readPad(KK) {
        const wK = this.readSnapshot(KK);
        return wK && (0, QK.e)(wK) ? (0, WK.d)(wK) : wK
      }
      readSnapshot(KK) {
        if (this.nativeReader) try {
          return this.nativeReader(KK)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, XK.k)(KK)
      }
      isUsable(KK) {
        if ((0, VK.h)(KK.id)) return !1;
        const wK = !this.requireTrustedPads || this.trustedIndices.has(KK.index);
        return (0, VK.c)(KK, this.androidChromium) ? wK : (this.warnedNonStandardIds.has(KK.id) || (this.warnedNonStandardIds.add(KK.id), console.warn(`Controller "${KK.id}" has no standard button mapping, so it is ignored.`)), wK && (0, rK.e)(KK), !1)
      }
      setActive(KK) {
        this.activeInfo = KK ? {
          index: KK.index,
          id: KK.id,
          family: (0, aK.d)(KK.id, KK.vendorName)
        } : null;
        for (const wK of this.connectionListeners) wK(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (KK) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", KK)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.wv))
      }
    }(XK.g, !0);
    tK.listenForConnections()
  },
  13668: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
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
  13759: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => VK
    });
    var pK = iK(29),
      aK = iK(13753);
    let AK = !1;
    const XK = () => AK,
      VK = KK => {
        KK !== AK && (AK = KK, pK.m.OU(aK.m, AK))
      }
  },
  13757: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => rK
    });
    var pK = iK(29),
      aK = iK(13753);
    let AK = null,
      XK = 0;
    const VK = () => AK,
      rK = KK => {
        null === KK && null === AK || (AK = null === KK ? null : {
          id: ++XK,
          holdMs: KK
        }, pK.m.OU(aK.n, AK))
      }
  },
  13768: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      f: () => VK
    });
    var pK = iK(29),
      aK = iK(13753);
    let AK = !1;
    const XK = () => AK,
      VK = KK => {
        KK !== AK && (AK = KK, pK.m.OU(aK.o, AK))
      }
  },
  13870: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK,
      h: () => VK
    });
    var pK = iK(29),
      aK = iK(13753);
    let AK = !1;
    const XK = () => AK,
      VK = KK => {
        KK !== AK && (AK = KK, pK.m.OU(aK.q, AK))
      }
  },
  13704: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK
    });
    class pK {
      constructor() {
        this.downAtMs = null
      }
      update(KK, wK, iK, pK) {
        if (KK) return this.downAtMs = iK, null;
        if (null === this.downAtMs) return null;
        const aK = iK - this.downAtMs >= pK;
        return wK ? aK ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, aK ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  13250: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => UK,
      d: () => vK,
      g: () => VK,
      i: () => uK,
      l: () => PK
    });
    var pK = iK(36),
      aK = iK(13223),
      AK = iK(13175);
    const XK = (() => {
        try {
          return iK(13253)
        } catch {
          return null
        }
      })(),
      VK = [...AK.ab, "LeftStick", "RightStick"],
      rK = new Map,
      QK = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      WK = (new Set(Object.values(QK)), {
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
      UK = (KK, wK) => {
        var iK, pK;
        return null !== (iK = null === (pK = WK[QK[KK]]) || void 0 === pK ? void 0 : pK[wK]) && void 0 !== iK ? iK : 1
      },
      vK = (KK, wK) => {
        const iK = `./${QK[KK]}/${wK}.svg`;
        let pK = rK.get(iK);
        return void 0 === pK && (pK = XK ? XK(iK) : "", rK.set(iK, pK)), pK
      },
      sK = new Set,
      jK = [],
      tK = KK => {
        if (!sK.has(KK)) {
          sK.add(KK);
          for (const wK of VK) {
            const iK = vK(KK, wK);
            if (iK) {
              const KK = new Image;
              KK.crossOrigin = "anonymous", KK.src = iK, jK.push(KK)
            }
          }
        }
      },
      RK = "controllerGlyphFamily";
    let cK = null;
    const PK = KK => {
        KK !== cK && (cK = KK, pK.f.setItem(RK, KK), tK(KK))
      },
      uK = () => {
        const KK = pK.f.getItem(RK);
        (0, aK.c)(KK) && KK !== cK && (cK = KK, tK(KK))
      }
  },
  13892: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => oK,
      e: () => FK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(1966),
      XK = iK(13205),
      VK = iK(13168),
      rK = iK(13235),
      QK = iK(13217);
    const WK = {
        x: 0,
        y: 0,
        z: 0
      },
      UK = Math.PI / 180,
      vK = KK => Math.hypot(KK.x, KK.y, KK.z),
      sK = (KK, wK) => ({
        x: KK.x * wK,
        y: KK.y * wK,
        z: KK.z * wK
      }),
      jK = (KK, wK) => ({
        x: KK.x + wK.x,
        y: KK.y + wK.y,
        z: KK.z + wK.z
      }),
      tK = (KK, wK) => ({
        x: KK.x - wK.x,
        y: KK.y - wK.y,
        z: KK.z - wK.z
      }),
      RK = KK => {
        const wK = vK(KK);
        return 0 === wK ? WK : sK(KK, 1 / wK)
      },
      cK = KK => ({
        min: {
          ...KK
        },
        max: {
          ...KK
        }
      }),
      PK = (KK, wK) => ({
        min: {
          x: Math.min(KK.min.x, wK.x),
          y: Math.min(KK.min.y, wK.y),
          z: Math.min(KK.min.z, wK.z)
        },
        max: {
          x: Math.max(KK.max.x, wK.x),
          y: Math.max(KK.max.y, wK.y),
          z: Math.max(KK.max.z, wK.z)
        }
      }),
      uK = (KK, wK) => KK.max.x - KK.min.x <= wK && KK.max.y - KK.min.y <= wK && KK.max.z - KK.min.z <= wK;
    class YK {
      constructor() {
        this.bias = WK, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = WK, this.windowSec = 0
      }
      update(KK) {
        const wK = this.gyroRange ? PK(this.gyroRange, KK.gyro) : cK(KK.gyro),
          iK = KK.accel ? this.accelRange ? PK(this.accelRange, KK.accel) : cK(KK.accel) : null;
        if (!uK(wK, 1) || iK && !uK(iK, .01)) return void this.restartWindow(KK);
        if (this.gyroRange = wK, this.accelRange = iK, this.sum = jK(this.sum, sK(KK.gyro, KK.dtSec)), this.windowSec += KK.dtSec, this.windowSec < 1) return;
        const pK = sK(this.sum, 1 / this.windowSec);
        if (vK(pK) > 5) return;
        const aK = tK(pK, this.bias);
        let AK = 0;
        !this.calibrated || this.windowSec >= 3 ? AK = 1 : vK(aK) <= 1 && (AK = Math.min(1, KK.dtSec / 1)), this.bias = jK(this.bias, sK(aK, AK)), this.calibrated = this.calibrated || AK > 0
      }
      correct(KK) {
        return tK(KK, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = WK, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = WK, this.windowSec = 0
      }
      restartWindow(KK) {
        this.gyroRange = cK(KK.gyro), this.accelRange = KK.accel ? cK(KK.accel) : null, this.sum = WK, this.windowSec = 0
      }
    }
    class qK {
      constructor() {
        this.down = null
      }
      update(KK, wK, iK) {
        const pK = RK(sK(wK, -1));
        if (!this.down) return this.down = pK, pK;
        const aK = sK(KK, UK * iK),
          AK = this.down,
          XK = {
            x: AK.x - (aK.y * AK.z - aK.z * AK.y),
            y: AK.y - (aK.z * AK.x - aK.x * AK.z),
            z: AK.z - (aK.x * AK.y - aK.y * AK.x)
          },
          VK = 0 === vK(pK) ? 0 : Math.min(1, iK / .25);
        var rK, QK;
        return this.down = RK((QK = VK, jK(rK = XK, sK(tK(pK, rK), QK)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class gK {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(KK, wK, iK) {
        const pK = Math.hypot(KK, wK),
          aK = Math.max(0, Math.min(1, (pK - 2) / 2)),
          AK = {
            yaw: KK * (1 - aK),
            pitch: wK * (1 - aK),
            dtSec: iK
          };
        for (this.entries.push(AK), this.windowSec += iK; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let XK = 0,
          VK = 0;
        for (const QK of this.entries) XK += QK.yaw * QK.dtSec, VK += QK.pitch * QK.dtSec;
        const rK = this.windowSec > 0 ? {
          yaw: XK / this.windowSec,
          pitch: VK / this.windowSec
        } : {
          yaw: AK.yaw,
          pitch: AK.pitch
        };
        return {
          yaw: KK * aK + rK.yaw,
          pitch: wK * aK + rK.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class IK {
      constructor() {
        this.calibrator = new YK, this.gravity = new qK, this.smoother = new gK
      }
      process(KK, wK, iK) {
        const pK = Math.max(0, Math.min(.05, wK));
        this.calibrator.update({
          ...KK,
          dtSec: pK
        });
        const aK = this.calibrator.correct(KK.gyro);
        let AK = aK.y;
        "player" === iK && KK.accel && (AK = ((KK, wK) => {
          const iK = KK.y * wK.y + KK.z * wK.z;
          return -Math.sign(iK) * Math.min(1.41 * Math.abs(iK), Math.hypot(KK.y, KK.z))
        })(aK, this.gravity.update(aK, KK.accel, pK)));
        const XK = this.smoother.apply(AK, aK.x, pK),
          VK = ((KK, wK) => {
            const iK = Math.hypot(KK, wK);
            if (iK >= 1) return {
              yaw: KK,
              pitch: wK
            };
            const pK = iK / 1;
            return {
              yaw: KK * pK,
              pitch: wK * pK
            }
          })(XK.yaw, XK.pitch);
        return {
          yawDeg: VK.yaw * pK,
          pitchDeg: VK.pitch * pK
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
    const LK = (KK, wK) => {
      var iK, pK, aK;
      const AK = wK * UK,
        XK = null !== (iK = KK.beta) && void 0 !== iK ? iK : 0,
        VK = null !== (pK = KK.gamma) && void 0 !== pK ? pK : 0;
      return {
        x: XK * Math.cos(AK) - VK * Math.sin(AK),
        y: XK * Math.sin(AK) + VK * Math.cos(AK),
        z: null !== (aK = KK.alpha) && void 0 !== aK ? aK : 0
      }
    };
    var HK = iK(13896);
    class hK {
      constructor(KK, wK, iK) {
        this.hid = KK, this.sink = wK, this.onControllersChanged = iK, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = KK => {
          this.openController(KK.device).catch((KK => {
            console.warn("Could not open motion controller", KK)
          }))
        }, this.onDisconnect = KK => {
          this.opening.has(KK.device) && this.disconnectedWhileOpening.add(KK.device);
          const wK = this.controllers.get(KK.device);
          wK && (this.forget(wK), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const KK = await this.hid.getDevices();
        for (const wK of KK) await this.openController(wK).catch((KK => {
          console.warn("Could not open motion controller", KK)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const KK of [...this.controllers.values()]) this.forget(KK);
        this.onControllersChanged()
      }
      async request() {
        const KK = await this.hid.requestDevice({
          filters: HK.i
        });
        let wK = 0;
        for (const iK of KK) await this.openController(iK).catch((KK => {
          console.warn("Could not open motion controller", KK), wK++
        }));
        return wK
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((KK => null !== (0, HK.e)(KK.vendorId, KK.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((KK => KK.kind))
      }
      forget(KK) {
        KK.device.removeEventListener("inputreport", KK.onReport), this.controllers.get(KK.device) === KK && this.controllers.delete(KK.device)
      }
      async openController(KK) {
        const wK = (0, HK.e)(KK.vendorId, KK.productId);
        if (!wK || !this.running || this.controllers.has(KK) || this.opening.has(KK)) return;
        this.opening.add(KK);
        let iK = !1;
        try {
          KK.opened || await KK.open()
        } finally {
          this.opening.delete(KK), iK = this.disconnectedWhileOpening.delete(KK)
        }
        if (iK) return void KK.close().catch((KK => {
          console.debug("Could not close an unplugged motion controller", KK)
        }));
        if (!this.running) return;
        const pK = {
          device: KK,
          kind: wK,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: KK => {
            this.onReport(pK, KK)
          }
        };
        this.controllers.set(KK, pK), KK.addEventListener("inputreport", pK.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(pK)
        } catch (aK) {
          console.warn(`Could not turn on motion for ${wK}`, aK), this.controllers.get(KK) === pK && (this.forget(pK), this.onControllersChanged())
        }
      }
      async enableMotion(KK) {
        let {
          device: wK,
          kind: iK
        } = KK;
        if ((0, HK.f)(iK))
          for (const pK of HK.y[iK]) await wK.receiveFeatureReport(pK).catch((KK => {
            console.debug(`Motion controller feature report ${pK} unavailable`, KK)
          }));
        else
          for (let pK = 0; pK < 2; pK++)
            for (const {
                subcommand: KK,
                args: iK
              }
              of HK.z) await wK.sendReport(HK.D, (0, HK.d)(this.switchPacketCounter++, KK, iK)), await new Promise((KK => {
              setTimeout(KK, 60)
            }))
      }
      onReport(KK, wK) {
        const iK = (0, HK.r)(KK.kind, wK.reportId, wK.data, KK.device.productId);
        if (!iK) return;
        const pK = null === KK.lastEventMs ? 0 : (wK.timeStamp - KK.lastEventMs) / 1e3;
        KK.lastEventMs = wK.timeStamp;
        let aK = iK.dtSec;
        if (null !== aK && pK > 0 && (aK = Math.max(.001, Math.min(.017, pK / iK.readings.length))), null === aK && null !== iK.sensorClock && (0, HK.f)(KK.kind)) {
          const wK = (0, HK.u)(KK.kind, KK.lastClock, iK.sensorClock);
          KK.lastClock = iK.sensorClock, aK = 0 === wK ? null : wK
        }
        if (KK.lastReadingMs = wK.timeStamp, this.isPreferred(KK, wK.timeStamp))
          for (const XK of iK.readings) {
            var AK;
            this.sink(XK, null !== (AK = aK) && void 0 !== AK ? AK : pK, `hid${KK.openedOrder}`)
          }
      }
      isPreferred(KK, wK) {
        const iK = KK => 1e6 * HK.o[KK.kind] + KK.openedOrder;
        for (const pK of this.controllers.values())
          if (pK !== KK && wK - pK.lastReadingMs < 500 && iK(pK) < iK(KK)) return !1;
        return !0
      }
    }
    var NK = iK(96);
    const bK = () => DeviceMotionEvent,
      CK = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, NK.isMobile)(),
      DK = () => {
        var KK;
        const wK = null === (KK = window.screen.orientation) || void 0 === KK ? void 0 : KK.angle;
        return "number" === typeof wK ? wK : "number" === typeof window.orientation ? window.orientation : 0
      };
    class JK {
      constructor(KK, wK) {
        this.sink = KK, this.onStateChanged = wK, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((KK => {
            console.warn("Could not enable the motion sensor", KK)
          }))
        }, this.onMotion = KK => {
          const wK = KK.rotationRate;
          if (!wK || null === wK.alpha && null === wK.beta && null === wK.gamma) return;
          const iK = null === this.lastEventMs ? 0 : (KK.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = KK.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: LK(wK, DK()),
            accel: null
          }, iK, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof bK().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const KK = bK().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof KK) return void this.listen();
        let wK;
        this.disarmGestureRequest();
        try {
          wK = await KK.call(DeviceMotionEvent)
        } catch (iK) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), iK
        }
        this.wanted && ("granted" === wK ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(KK) {
        this.state !== KK && (this.state = KK, this.onStateChanged())
      }
    }
    const MK = "controllerGyroStatusChanged",
      OK = {
        HJ: 0,
        bJ: 0
      },
      dK = KK => {
        var wK, iK;
        return "undefined" === typeof document || (null === (wK = null === (iK = document.featurePolicy) || void 0 === iK ? void 0 : iK.allowsFeature(KK)) || void 0 === wK || wK)
      };
    class fK {
      constructor() {
        this.processor = new IK, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = KK => {
          const wK = KK.gyroAiming && VK.f.hasConnectedPad();
          var iK, pK;
          wK !== this.phoneRunning && (this.phoneRunning = wK, wK ? null === (iK = this.phone) || void 0 === iK || iK.start() : null === (pK = this.phone) || void 0 === pK || pK.stop());
          if (KK.gyroAiming !== this.running) {
            var aK, AK;
            if (this.running = KK.gyroAiming, this.running) null === (aK = this.hid) || void 0 === aK || aK.start().catch((KK => {
              console.warn("Could not open motion controllers", KK)
            }));
            else null === (AK = this.hid) || void 0 === AK || AK.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          aK.m.OU(MK, this.getStatus())
        };
        const KK = (() => {
            var KK;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (KK = navigator.hid) && void 0 !== KK ? KK : null
          })(),
          wK = dK("hid");
        this.hidBlocked = null !== KK && !wK, this.hid = KK && wK ? new hK(KK, ((KK, wK, iK) => {
          this.lastHidReadingMs = performance.now(), this.feed(KK, wK, "player", iK)
        }), this.publishStatus) : null;
        const iK = dK("accelerometer") && dK("gyroscope");
        this.phoneBlocked = CK() && !iK, this.phone = CK() && iK ? new JK(((KK, wK, iK) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(KK, wK, "local", iK)
        }), this.publishStatus) : null, aK.m.subscribe(QK.f, this.syncWithSettings), VK.f.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, QK.g)()), this.publishStatus()
        })), this.syncWithSettings((0, QK.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var KK, wK, iK, pK;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (KK = null === (wK = this.hid) || void 0 === wK ? void 0 : wK.getConnectedKinds()) && void 0 !== KK ? KK : [],
          phoneMotion: null !== (iK = null === (pK = this.phone) || void 0 === pK ? void 0 : pK.getState()) && void 0 !== iK ? iK : "off",
          padConnected: VK.f.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var KK;
        await (null === (KK = this.phone) || void 0 === KK ? void 0 : KK.requestPermission())
      }
      drainLookDelta() {
        const KK = performance.now();
        KK - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = KK;
        const wK = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const iK = (0, QK.g)();
        return iK.gyroAiming && (KK => {
          let {
            activation: wK,
            isHeld: iK,
            useButton: pK,
            gyroButton: aK
          } = KK;
          return "always" === wK || iK("aiming" === wK ? pK : aK)
        })({
          activation: iK.gyroActivation,
          isHeld: KK => rK.b.isButtonHeld(KK),
          useButton: (0, XK.e)("use"),
          gyroButton: iK.gyroButton
        }) ? ((KK, wK) => ({
          HJ: -KK.yawDeg * wK * UK,
          bJ: -KK.pitchDeg * wK * UK
        }))(wK, iK.gyroSensitivity) : OK
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(KK, wK) {
        this.feed(KK, wK, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(KK, wK, iK, pK) {
        this.source !== pK && (this.processor.reset(), this.source = pK);
        const aK = this.processor.process(KK, wK, iK);
        this.pendingYawDeg += aK.yawDeg, this.pendingPitchDeg += aK.pitchDeg
      }
    }
    let eK = null;
    const oK = () => (eK || (eK = new fK), eK),
      FK = () => {
        const [KK, wK] = (0, pK.useState)((() => oK().getStatus()));
        return (0, AK.f)(MK, wK), (0, pK.useEffect)((() => {
          wK(oK().getStatus())
        }), []), KK
      }
  },
  13896: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => uK,
      d: () => qK,
      e: () => rK,
      f: () => pK,
      i: () => VK,
      m: () => QK,
      o: () => WK,
      r: () => PK,
      u: () => RK,
      y: () => IK,
      z: () => gK
    });
    const pK = KK => "dualShock4" === KK || "dualSense" === KK,
      aK = 1356,
      AK = 1406,
      XK = [{
        vendorId: aK,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: aK,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: aK,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: aK,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: aK,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: AK,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: AK,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: AK,
        productId: 8199,
        kind: "joyConRight"
      }],
      VK = XK.map((KK => {
        let {
          vendorId: wK,
          productId: iK
        } = KK;
        return {
          vendorId: wK,
          productId: iK
        }
      })),
      rK = (KK, wK) => {
        var iK, pK;
        return null !== (iK = null === (pK = XK.find((iK => iK.vendorId === KK && iK.productId === wK))) || void 0 === pK ? void 0 : pK.kind) && void 0 !== iK ? iK : null
      },
      QK = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      WK = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      UK = 2e3 / 32767,
      vK = 1 / 8192,
      sK = 936 / 13371,
      jK = (KK, wK, iK) => ({
        x: KK.getInt16(wK, !0) * iK,
        y: KK.getInt16(wK + 2, !0) * iK,
        z: KK.getInt16(wK + 4, !0) * iK
      }),
      tK = KK => 0 === KK.x && 0 === KK.y && 0 === KK.z,
      RK = (KK, wK, iK) => null === wK ? null : "dualShock4" === KK ? 16 * (iK - wK & 65535) / 3 / 1e6 : (iK - wK >>> 0) / 3 / 1e6,
      cK = (KK, wK) => "joyConRight" === wK ? {
        x: KK.y,
        y: -KK.z,
        z: -KK.x
      } : {
        x: -KK.y,
        y: KK.z,
        z: -KK.x
      },
      PK = (KK, wK, iK, aK) => pK(KK) ? ((KK, wK, iK, pK) => {
        const aK = ((KK, wK, iK) => "dualShock4" === KK ? 1 === wK && iK >= 63 ? 0 : 17 === wK && iK >= 65 ? 2 : null : 1 === wK && iK >= 62 ? 0 : 49 === wK && iK >= 63 ? 1 : null)(KK, wK, iK.byteLength);
        if (null === aK) return null;
        if (2976 === pK && 1 === wK && 0 !== (4 & iK.getUint8(30))) return null;
        const AK = aK + ("dualShock4" === KK ? 12 : 15),
          XK = jK(iK, AK, UK),
          VK = jK(iK, AK + 6, vK);
        return tK(XK) && tK(VK) ? null : {
          readings: [{
            gyro: XK,
            accel: VK
          }],
          dtSec: null,
          sensorClock: "dualShock4" === KK ? iK.getUint16(aK + 9, !0) : iK.getUint32(aK + 27, !0)
        }
      })(KK, wK, iK, aK) : ((KK, wK, iK) => {
        if (48 !== wK && 49 !== wK || iK.byteLength < 48) return null;
        const pK = [];
        for (let aK = 0; aK < 3; aK++) {
          const wK = jK(iK, 12 + 12 * aK, 244e-6),
            AK = jK(iK, 18 + 12 * aK, sK);
          if (tK(AK) && tK(wK)) return null;
          pK.push({
            gyro: cK(AK, KK),
            accel: cK(wK, KK)
          })
        }
        return {
          readings: pK,
          dtSec: .005,
          sensorClock: null
        }
      })(KK, wK, iK),
      uK = 1,
      YK = [0, 1, 64, 64, 0, 1, 64, 64],
      qK = (KK, wK, iK) => new Uint8Array([15 & KK, ...YK, wK, ...iK]),
      gK = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      IK = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  13241: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => fK,
      g: () => zK,
      i: () => gK,
      l: () => sK.p,
      m: () => FK,
      q: () => oK,
      t: () => IK,
      u: () => ZK,
      v: () => sK.v,
      x: () => sK.A,
      z: () => SK,
      A: () => sK.G,
      D: () => JK
    });
    var pK = iK(59),
      aK = iK(26),
      AK = iK(29),
      XK = iK(1966),
      VK = iK(1610),
      rK = iK(13217),
      QK = iK(13243),
      WK = iK(13178),
      UK = iK(13168),
      vK = iK(13250),
      sK = iK(1904),
      jK = iK(13175),
      tK = iK(13659),
      RK = iK(7498),
      cK = iK(732);
    class PK {
      constructor(KK) {
        this.deps = KK, this.pads = new Map
      }
      observe(KK, wK, iK) {
        if (!this.deps.touchOnly) return;
        const pK = this.pads.get(wK.id);
        "proven" !== pK && iK ? (this.pads.set(wK.id, "proven"), void 0 !== pK && this.deps.onReleased(wK, KK, KK.timestampMs - pK)) : void 0 === pK && (this.pads.set(wK.id, KK.timestampMs), this.deps.onHeld(wK, KK)), this.deps.setMayHide("proven" === this.pads.get(wK.id))
      }
    }
    const uK = KK => KK.values.flatMap(((KK, wK) => KK >= jK.T ? [String(wK)] : [])).join(",") || "none",
      YK = (KK, wK, pK, aK, AK) => {
        const XK = (0, sK.h)(),
          VK = document.visibilityState,
          rK = document.hasFocus(),
          QK = "held" === KK ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => iK(6393))), Promise.resolve().then((() => iK(1625))), Promise.resolve().then((() => iK(775)))]).then((iK => {
          let [{
            logControllerHudHoldToGtag: WK
          }, {
            logClientLineFromEveryPage: UK
          }, {
            siteUsed: vK
          }] = iK;
          WK(KK, wK.family, null === AK ? void 0 : Math.round(AK / 1e3)), UK(QK, qK(wK, pK, aK, AK, XK, VK, rK, vK))
        }), (() => {}))
      },
      qK = (KK, wK, iK, pK, aK, AK, XK, VK) => {
        var rK;
        const QK = {
          pad_id: KK.id.slice(0, 120),
          pad_family: KK.family,
          pad_mapping: null !== (rK = null === iK || void 0 === iK ? void 0 : iK.mapping) && void 0 !== rK ? rK : "unread",
          pad_axes: iK ? String(iK.axes.length) : "unread",
          pad_buttons: iK ? String(iK.buttons.length) : "unread",
          pressed: uK(wK),
          ms_since_touch: null === aK ? "none" : String(Math.round(wK.timestampMs - aK)),
          visibility: AK,
          focused: String(XK),
          site: VK
        };
        return null !== pK && (QK.held_ms = String(Math.round(pK))), QK
      };
    const gK = KK => !KK.repeat && !(0, tK.b)(KK.key),
      IK = "PadHidesCursor";
    let LK = !1;
    const HK = KK => {
        KK !== LK && (LK = KK, document.documentElement.classList.toggle(IK, KK))
      },
      hK = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(KK) {
          let wK = !1,
            iK = !1;
          KK.values.forEach(((KK, pK) => {
            const aK = KK >= (this.buttonsDown[pK] ? jK.W : jK.T);
            aK && !this.buttonsDown[pK] && (wK = !0, iK = !0), this.buttonsDown[pK] = aK
          }));
          return [KK.leftStick, KK.rightStick].forEach(((KK, pK) => {
            const aK = this.stickAnchors[pK];
            Math.hypot(KK.x, KK.y) < (aK ? jK.W : .3) ? this.stickAnchors[pK] = null : (!aK || Math.hypot(KK.x - aK.x, KK.y - aK.y) >= .3) && (this.stickAnchors[pK] = {
              x: KK.x,
              y: KK.y
            }, wK = !0, iK ||= !aK)
          })), wK && (this.lastActivityMs = KK.timestampMs), this.onlyMovedOn = wK && !iK, wK
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(KK) {
          return !(KK - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((KK => KK)) || this.stickAnchors.some((KK => null !== KK)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((KK => null !== KK))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      NK = (bK = () => UK.f.getActiveGamepad(), new PK({
        touchOnly: "touchOnly" === (0, cK.b)(),
        setMayHide: sK.z,
        onHeld: (KK, wK) => {
          YK("held", KK, wK, bK(), null)
        },
        onReleased: (KK, wK, iK) => {
          YK("released", KK, wK, bK(), iK)
        }
      }));
    var bK;
    let CK = null,
      DK = !1;
    const JK = () => DK;
    let MK = null,
      OK = !1,
      dK = null;
    const fK = () => dK;
    let eK = !1;
    const oK = (KK, wK) => {
        if (!hK.observe(KK)) return !1;
        if (NK.observe(KK, wK, hK.isStickOffRest()), eK && hK.wasOnlyMoveOn() && !(0, sK.p)()) return !1;
        eK = !1, DK = !1;
        const iK = !(0, sK.p)();
        return iK && (CK = KK, dK = !LK && OK && MK ? {
          ...MK
        } : null), OK = !1, (0, sK.v)("gamepad"), HK(!0), (0, vK.l)((0, rK.j)()), iK
      },
      FK = KK => !(0, sK.p)() || KK === CK,
      ZK = () => {
        hK.reset()
      },
      xK = () => {
        const KK = aK.e.get("activeInputDevice"),
          wK = "gamepad" === KK ? UK.f.getActivePad() : null;
        return {
          device: KK,
          inGame: (0, VK.z)(),
          padMovesMouse: null !== wK && (0, WK.f)(wK.id)
        }
      },
      yK = KK => {
        document.pointerLockElement ? MK = null : (MK ??= {
          x: 0,
          y: 0
        }, MK.x = KK.clientX, MK.y = KK.clientY)
      },
      zK = () => {
        const KK = new RK.c,
          wK = wK => {
            KK.reset(), eK = !1, (0, sK.v)(wK)
          },
          iK = KK => {
            if (KK.isTrusted) {
              if (KK instanceof KeyboardEvent) {
                if ((0, sK.u)(KK), !gK(KK)) return;
                DK = !0
              }
              if (KK instanceof PointerEvent && "touch" === KK.pointerType) return MK = null, void wK("touch");
              KK instanceof PointerEvent && (yK(KK), OK = !0), ("pointerdown" !== KK.type || (KK => {
                let {
                  device: wK,
                  inGame: iK,
                  padMovesMouse: pK
                } = KK;
                return !("gamepad" === wK && pK && iK)
              })(xK())) && wK("keyboardMouse")
            }
          },
          pK = KK => {
            KK.isTrusted && (MK = null, wK("touch"))
          },
          XK = KK => {
            KK.isTrusted && "touch" !== KK.pointerType && !KK.relatedTarget && (MK = null)
          },
          VK = iK => {
            if (!iK.isTrusted || "touch" === iK.pointerType) return;
            yK(iK);
            const pK = iK.movementX || 0,
              AK = iK.movementY || 0;
            if (0 === pK && 0 === AK) return;
            if (OK = !0, HK(!1), "keyboardMouse" === aK.e.get("activeInputDevice")) return;
            const XK = hK.isHolding(iK.timeStamp),
              VK = xK(),
              rK = (KK => {
                let {
                  device: wK,
                  inGame: iK,
                  padMovesMouse: pK,
                  padHolding: aK
                } = KK;
                return ("gamepad" !== wK || !pK) && "keyboardMouse" !== wK && (iK || !aK)
              })({
                ...VK,
                inGame: VK.inGame && (0, QK.f)(),
                padHolding: XK
              });
            rK && KK.add(pK, AK, iK.timeStamp) && (wK("keyboardMouse"), eK = hK.isStickOffRest())
          },
          rK = KK => {
            HK("gamepad" === KK)
          },
          WK = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", iK, WK), window.addEventListener("pointerdown", iK, WK), window.addEventListener("wheel", iK, WK), window.addEventListener("touchstart", pK, WK), window.addEventListener("pointermove", VK, WK), window.addEventListener("pointerout", XK, WK);
        const UK = AK.m.subscribe("appManagerUpdated|activeInputDevice", rK);
        return rK(aK.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", iK, WK), window.removeEventListener("pointerdown", iK, WK), window.removeEventListener("wheel", iK, WK), window.removeEventListener("touchstart", pK, WK), window.removeEventListener("pointermove", VK, WK), window.removeEventListener("pointerout", XK, WK), MK = null, AK.m.unsubscribe(UK), HK(!1)
        }
      },
      SK = () => {
        const [KK, wK] = (0, pK.useState)(rK.j);
        return (0, XK.f)(rK.b, (() => {
          wK((0, rK.j)())
        })), (0, XK.f)(UK.c, (() => {
          wK((0, rK.j)())
        })), KK
      }
  },
  13223: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK,
      c: () => aK
    });
    const pK = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      aK = KK => pK.includes(KK)
  },
  13673: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => pK
    });
    const pK = "controllerOpenKeyboard",
      aK = "controllerKeyboardVisible"
  },
  13793: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => cK,
      f: () => qK,
      j: () => YK,
      n: () => uK,
      p: () => gK,
      t: () => IK
    });
    var pK = iK(146),
      aK = iK(59),
      AK = iK(1966),
      XK = iK(1496),
      VK = iK(29),
      rK = iK(36),
      QK = iK(13785);
    const WK = "quickChatPhrases",
      UK = "quickChatCustomPhrasesChanged",
      vK = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      sK = KK => {
        if ("string" !== typeof KK) return null;
        const wK = KK.trim().slice(0, pK.tc).trim();
        return "" === wK || wK.startsWith("/") ? null : wK
      },
      jK = KK => {
        const wK = {};
        if (!Array.isArray(KK)) return wK;
        for (const iK of KK) {
          if (!Array.isArray(iK)) continue;
          const KK = QK.i.find((KK => vK[KK] === iK[0])),
            pK = sK(iK[1]);
          void 0 !== KK && null !== pK && (wK[KK] = pK)
        }
        return wK
      };
    let tK = jK(rK.f.getItem(WK));
    const RK = () => {
      tK = jK(rK.f.getItem(WK))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (KK => {
      KK.key !== rK.f.userKeyToStorageKey(WK) && null !== KK.key || (RK(), VK.m.OU(UK, tK))
    }));
    const cK = () => tK,
      PK = KK => {
        tK = KK;
        const wK = (KK => QK.i.flatMap((wK => {
          const iK = KK[wK];
          return void 0 === iK ? [] : [
            [vK[wK], iK]
          ]
        })))(KK);
        0 === wK.length ? rK.f.removeItem(WK) : rK.f.setItem(WK, wK), VK.m.OU(UK, KK)
      },
      uK = (KK, wK, iK) => {
        const pK = sK(wK),
          aK = {
            ...tK
          };
        null === pK || pK === iK ? delete aK[KK] : aK[KK] = pK, aK[KK] !== tK[KK] && PK(aK)
      },
      YK = KK => {
        if (void 0 !== tK[KK]) {
          const wK = {
            ...tK
          };
          delete wK[KK], PK(wK)
        }
      },
      qK = () => {
        Object.keys(tK).length > 0 && PK({})
      },
      gK = () => (0, AK.i)(UK, tK),
      IK = () => {
        const {
          t: KK
        } = (0, XK.C)(), wK = gK();
        return (0, aK.useMemo)((() => QK.i.map((iK => {
          var pK;
          return null !== (pK = wK[iK]) && void 0 !== pK ? pK : KK(iK)
        }))), [KK, wK])
      }
  },
  13785: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => pK,
      m: () => aK
    });
    const pK = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const aK = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(KK) {
          return !(KK - this.lastSendMs < 2e3) && (this.lastSendMs = KK, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      AK = (KK, wK, iK) => {
        if (!KK.startsWith("/")) return [];
        const pK = [];
        for (let aK = wK.length - 1; aK >= 0 && pK.length < iK; aK--) {
          const iK = wK[aK].trim();
          iK.startsWith(KK) && iK !== KK && !pK.includes(iK) && pK.push(iK)
        }
        return pK
      }
  },
  13243: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK,
      f: () => WK,
      h: () => rK,
      k: () => VK
    });
    var pK = iK(26),
      aK = iK(2190),
      AK = iK(7609);
    const XK = new Map,
      VK = (KK, wK) => (XK.has(KK) && console.warn(`Gameplay blocker "${KK}" registered twice; the newer one replaces it.`), XK.set(KK, wK), () => {
        XK.get(KK) === wK && XK.delete(KK)
      }),
      rK = () => (0, AK.c)(document.activeElement),
      QK = function() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [wK, iK] of XK)
          if (!KK.includes(wK) && iK()) return wK;
        return null
      },
      WK = function() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === pK.e.get("gameState") && (!(0, aK.s)() && (!rK() && null === QK(KK)))
      }
  },
  13881: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(26),
      aK = iK(3174),
      AK = iK(1854),
      XK = iK(1904),
      VK = iK(7368);
    const rK = async () => {
      if ((0, XK.p)()) {
        if (!0 !== await AK.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== pK.e.get("gameState")) return
      }
      const KK = await (0, VK.c)();
      "stay" !== KK && "inGame" === pK.e.get("gameState") && ("save" === KK && (0, VK.h)(), (0, aK.i)())
    }
  },
  13175: (KK, wK, iK) => {
    iK.d(wK, {
      D: () => uK,
      G: () => CK,
      I: () => YK,
      M: () => cK,
      O: () => RK,
      R: () => QK,
      T: () => vK,
      W: () => sK,
      Z: () => aK,
      ab: () => pK,
      c: () => JK,
      db: () => gK,
      e: () => bK,
      eb: () => NK,
      i: () => WK,
      ib: () => DK,
      kb: () => qK,
      m: () => rK,
      p: () => VK,
      r: () => LK,
      s: () => PK,
      u: () => IK,
      v: () => AK,
      z: () => UK
    });
    const pK = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      aK = pK.length,
      AK = function() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(aK).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: KK
        }
      },
      XK = Object.fromEntries(pK.map(((KK, wK) => [KK, wK]))),
      VK = KK => XK[KK],
      rK = function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const pK = Math.hypot(KK.x, KK.y);
        if (pK <= wK) return {
          x: 0,
          y: 0
        };
        const aK = Math.min(1, (pK - wK) / Math.max(1e-4, iK - wK));
        return {
          x: KK.x / pK * aK,
          y: KK.y / pK * aK
        }
      },
      QK = ["exponential", "linear", "boost"],
      WK = (KK, wK) => {
        const iK = Math.hypot(KK.x, KK.y);
        if (0 === iK) return {
          x: 0,
          y: 0
        };
        const pK = ((KK, wK) => {
          const iK = Math.max(0, Math.min(1, KK));
          return "linear" === wK ? iK : iK * iK
        })(iK, wK);
        return {
          x: KK.x / iK * pK,
          y: KK.y / iK * pK
        }
      },
      UK = .5,
      vK = .3,
      sK = .2,
      jK = VK("LT"),
      tK = VK("RT"),
      RK = KK => KK === jK || KK === tK,
      cK = (KK, wK) => {
        const iK = VK(wK);
        return RK(iK) ? KK[iK] > .35 : KK[iK] >= UK
      },
      PK = (KK, wK) => KK.map(((KK, iK) => RK(iK) ? wK[iK] ? KK > .35 : KK >= .55 : KK >= UK)),
      uK = ["Up", "Down", "Left", "Right"],
      YK = KK => uK.includes(KK),
      qK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(KK.x, KK.y) < wK ? null : Math.abs(KK.x) > Math.abs(KK.y) ? KK.x > 0 ? "Right" : "Left" : KK.y > 0 ? "Down" : "Up"
      },
      gK = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      IK = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      LK = ["default", "slow", "off"],
      HK = 800,
      hK = 250,
      NK = (KK, wK) => "off" === wK ? null : "slow" === wK ? {
        initialDelayMs: Math.max(KK.initialDelayMs, HK),
        intervalMs: Math.max(KK.intervalMs, hK)
      } : KK;
    class bK {
      constructor(KK) {
        this.readTiming = KK, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(KK, wK) {
        return KK ? this.held ? !!(this.timing && wK >= this.nextFireMs) && (this.nextFireMs = wK + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = wK + (null !== (iK = null === (pK = this.timing) || void 0 === pK ? void 0 : pK.initialDelayMs) && void 0 !== iK ? iK : 0), !0) : (this.held = !1, !1);
        var iK, pK
      }
      reset() {
        this.held = !1
      }
    }
    const CK = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      DK = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class JK {
      constructor(KK) {
        this.timer = KK, this.direction = null
      }
      update(KK, wK) {
        return KK !== this.direction && (this.timer.reset(), this.direction = KK), this.timer.update(null !== KK, wK) ? KK : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13697: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => aK,
      f: () => AK
    });
    let pK = -1 / 0;
    const aK = () => {
        pK = performance.now()
      },
      AK = KK => performance.now() - pK < KK
  },
  13661: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      e: () => AK
    });
    var pK = iK(13217),
      aK = iK(13175);
    const AK = KK => (0, aK.eb)(KK, (0, pK.g)().buttonRepeat),
      XK = KK => new aK.e((() => AK(KK)))
  },
  13232: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK,
      i: () => AK,
      j: () => VK
    });
    var pK = iK(29),
      aK = iK(13217);
    const AK = (KK, wK) => "OpenShop" === KK ? "shop" === wK : "OpenLobbyLeaderboard" !== KK || "leaderboard" === wK;
    let XK = !1;
    const VK = KK => {
        KK !== XK && (XK = KK, pK.m.OU(aK.b, (0, aK.g)()))
      },
      rK = () => ((KK, wK) => "shop" === KK && wK ? "shop" : "leaderboard")((0, aK.g)().leaderboardButton, XK)
  },
  13230: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => rK,
      F: () => VK,
      I: () => qK,
      J: () => vK,
      M: () => sK,
      O: () => UK,
      P: () => YK,
      Q: () => QK,
      U: () => cK,
      V: () => hK,
      X: () => uK,
      Z: () => tK,
      ab: () => RK,
      b: () => OK,
      eb: () => jK,
      f: () => fK,
      hb: () => PK,
      j: () => NK,
      kb: () => DK,
      n: () => XK,
      nb: () => AK,
      o: () => HK,
      p: () => IK,
      qb: () => gK,
      t: () => JK,
      tb: () => dK,
      ub: () => LK,
      w: () => MK,
      y: () => WK
    });
    var pK = iK(13213),
      aK = iK(13175);
    const AK = {
        min: 25,
        max: 500,
        step: 5
      },
      XK = {
        min: 25,
        max: 100,
        step: 5
      },
      VK = {
        min: 0,
        max: .4,
        step: .01
      },
      rK = {
        min: 25,
        max: 300,
        step: 5
      },
      QK = {
        min: .5,
        max: 6,
        step: .1
      },
      WK = (KK, wK) => {
        if (!Number.isFinite(KK)) return wK.min;
        const iK = wK.min + Math.round((KK - wK.min) / wK.step) * wK.step,
          pK = Math.min(wK.max, Math.max(wK.min, iK));
        return Math.round(1e3 * pK) / 1e3
      },
      UK = KK => `${Math.round(KK)}%`,
      vK = KK => UK(100 * KK),
      sK = KK => `${KK.toFixed(1)}\xd7`,
      jK = [{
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
      tK = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      RK = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      cK = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      PK = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      uK = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      YK = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      qK = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      gK = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      IK = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      LK = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      HK = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      hK = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      NK = {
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
      bK = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      CK = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      DK = pK.e.map((KK => {
        let {
          group: wK,
          actions: iK
        } = KK;
        const pK = iK.map((KK => ({
          kind: "action",
          action: KK
        })));
        return {
          titleKey: bK[wK],
          rows: "gameplay" === wK ? [...CK, ...pK] : pK
        }
      })),
      JK = aK.ab.filter((KK => "Home" !== KK)),
      MK = 1e4;
    class OK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = KK, this.openButton = wK, this.accepts = iK, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(KK, wK) {
        var iK;
        this.updateIgnored(KK, wK);
        const pK = wK - (null !== (iK = this.startMs) && void 0 !== iK ? iK : wK) >= 250;
        for (const aK of JK)
          if (aK !== this.cancelButton && pK && !this.ignoredUntilMs.has(aK) && KK.wasPressed(aK) && this.accepts(aK)) return {
            kind: "bind",
            button: aK
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (KK.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = wK
        }
        return null === this.cancelDownAtMs ? null : KK.isHeld(this.cancelButton) && wK - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : KK.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(KK) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (KK - this.cancelDownAtMs) / 700)
      }
      updateIgnored(KK, wK) {
        if (null === this.startMs) {
          this.startMs = wK;
          for (const wK of JK) KK.isDown(wK) && this.ignoredUntilMs.set(wK, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, wK + 250)
        }
        for (const [iK, pK] of this.ignoredUntilMs) {
          const aK = KK.isDown(iK);
          pK === 1 / 0 ? aK || iK !== this.openButton ? aK || this.ignoredUntilMs.delete(iK) : this.ignoredUntilMs.set(iK, wK + 250) : wK >= pK ? this.ignoredUntilMs.delete(iK) : aK && this.ignoredUntilMs.set(iK, 1 / 0)
        }
      }
    }
    const dK = 6e3;
    class fK {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(KK, wK) {
        let {
          pressed: iK,
          held: pK
        } = KK;
        if (iK) {
          const KK = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== KK && wK - KK < 1500 ? [...this.pressesAtMs, wK] : [wK], this.pressesAtMs.length >= 3) return 1
        }
        return pK ? (this.downAtMs ??= wK, Math.min(1, (wK - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13724: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => sK,
      e: () => vK,
      h: () => aK.h,
      l: () => aK.i,
      o: () => aK.j,
      r: () => aK.m
    });
    var pK = iK(3336),
      aK = iK(1591);
    const AK = KK => {
        const wK = [];
        let iK = KK;
        for (; iK && iK !== document.body;) {
          const KK = getComputedStyle(iK).zIndex;
          "auto" !== KK && wK.push(Number(KK) || 0), iK = iK.parentElement
        }
        return wK.reverse()
      },
      XK = (KK, wK) => {
        const iK = ((KK, wK) => {
          const iK = Math.max(KK.length, wK.length);
          for (let AK = 0; AK < iK; AK++) {
            var pK, aK;
            const iK = (null !== (pK = KK[AK]) && void 0 !== pK ? pK : 0) - (null !== (aK = wK[AK]) && void 0 !== aK ? aK : 0);
            if (0 !== iK) return iK
          }
          return 0
        })(AK(KK), AK(wK));
        if (0 !== iK) return iK > 0;
        if (KK.contains(wK)) return !1;
        if (wK.contains(KK)) return !0;
        const pK = KK.compareDocumentPosition(wK);
        return !!(pK & Node.DOCUMENT_POSITION_PRECEDING) || !(pK & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      VK = (KK, wK) => {
        var iK;
        return null !== (iK = XK(KK.root, wK.root)) && void 0 !== iK ? iK : KK.order > wK.order
      },
      rK = (KK, wK) => wK.some((wK => !wK.contains(KK) && !KK.contains(wK) && !0 === XK(wK, KK)));
    let QK = null,
      WK = null,
      UK = -1;
    const vK = () => {
        var KK;
        const wK = null === (KK = document.timeline) || void 0 === KK ? void 0 : KK.currentTime,
          iK = "number" === typeof wK ? wK : null;
        if (null !== iK && iK === WK && UK === (0, aK.d)()) return QK;
        let AK = null;
        const XK = [],
          vK = [...document.querySelectorAll("[data-pad-covers]")].filter(pK.m);
        for (const QK of (0, aK.f)()) {
          const KK = QK.getRoot(),
            wK = !!KK && (0, pK.m)(KK) && !rK(KK, vK);
          if (QK.shown && !wK && XK.push(QK), QK.shown = wK, !KK || !wK) continue;
          const iK = {
            layer: QK,
            root: KK,
            order: QK.order
          };
          AK && !VK(iK, AK) || (AK = iK)
        }
        QK = AK, WK = iK, UK = (0, aK.d)();
        for (const pK of XK)(0, aK.g)(pK);
        return QK
      },
      sK = () => {
        const KK = vK();
        return !(null === KK || void 0 === KK || !KK.layer.close) && (KK.layer.close(), WK = null, !0)
      }
  },
  13854: (KK, wK, iK) => {
    function pK(KK, wK) {
      return 0 === KK.length ? 0 : KK[Math.min(KK.length - 1, Math.floor(wK * KK.length))]
    }

    function aK(KK) {
      return KK.toFixed(1)
    }
    iK.d(wK, {
      b: () => aK,
      e: () => pK
    })
  },
  13844: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => PK,
      D: () => uK,
      E: () => jK,
      F: () => MK,
      J: () => CK,
      L: () => sK,
      d: () => RK,
      f: () => tK,
      j: () => YK,
      l: () => eK,
      o: () => cK,
      r: () => OK,
      t: () => fK,
      x: () => LK
    });
    var pK = iK(29),
      aK = iK(13849),
      AK = iK(13854),
      XK = iK(2373);
    const VK = 40;
    let rK = !1,
      QK = null,
      WK = null,
      UK = 0;

    function vK() {
      let KK = 0;
      return wK => {
        KK >= VK || (KK++, (0, XK.l)("frame", `${wK} at ${(0,AK.b)(performance.now())} ms${KK===VK?" (last of these lines)":""}`))
      }
    }

    function sK() {
      if (UK = 0, rK) return;
      rK = !0, document.hidden && (QK = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (QK = performance.now(), WK = null) : WK = performance.now()
      }));
      const KK = vK();
      pK.m.subscribe("cameraZoomSet", (wK => {
        0 === UK && wK > 0 ? KK(`zoom left first person (to ${wK.toFixed(1)})`) : UK > 0 && 0 === wK && KK("zoom back to first person"), UK = wK
      }));
      const wK = vK(),
        iK = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [aK, AK] of Object.entries(iK)) pK.m.subscribe(aK, (() => {
        wK(`emote wheel asked for (${AK})`)
      }))
    }

    function jK(KK, wK, iK) {
      (0, XK.p)("frame") && (0, XK.l)("frame", `${KK} prewarm ${wK} after ${Math.round(iK)} ms, at ${(0,AK.b)(performance.now())} ms`)
    }

    function tK(KK, wK) {
      (0, XK.p)("frame") && (0, XK.l)("frame", `chat effect prewarm scope ${KK}, worn in the room: [${wK.join(", ")}], at ${(0,AK.b)(performance.now())} ms`)
    }

    function RK(KK, wK, iK) {
      if ((0, XK.p)("frame")) {
        const pK = "menu" === iK ? "for the menu's tiles" : "for a player present";
        (0, XK.l)("frame", `chat effect prewarm drew ${KK} ${pK} after ${Math.round(wK)} ms, at ${(0,AK.b)(performance.now())} ms`)
      }
    }

    function cK(KK, wK, iK) {
      (0, XK.p)("frame") && (0, XK.l)("frame", `emote wheel drawn closed (opacity ${iK}) ${KK} after ${Math.round(wK)} ms, at ${(0,AK.b)(performance.now())} ms`)
    }

    function PK(KK, wK, iK) {
      (0, XK.p)("frame") && (0, XK.l)("frame", `join wait prewarm ${KK} ${wK} after ${Math.round(iK)} ms, at ${(0,AK.b)(performance.now())} ms`)
    }

    function uK() {
      (0, XK.p)("frame") && (0, XK.l)("frame", `join wait prewarm off (joinWarm=off), at ${(0,AK.b)(performance.now())} ms`)
    }

    function YK() {
      (0, XK.p)("frame") && (0, XK.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,AK.b)(performance.now())} ms`)
    }
    const qK = 1e3,
      gK = 5e3,
      IK = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function LK(KK) {
      var wK;
      IK.watching && (IK.frames++, IK.longestMs = Math.max(IK.longestMs, KK), null !== (wK = NK) && void 0 !== wK && wK.tailOver && dK())
    }
    let HK = "unknown",
      hK = null,
      NK = null,
      bK = 0;

    function CK(KK) {
      HK = KK
    }

    function DK(KK) {
      return KK.join(",")
    }
    let JK = null;

    function MK(KK) {
      JK = KK
    }

    function OK(KK, wK) {
      hK = {
        atMs: performance.now(),
        by: KK,
        slots: DK(wK)
      }
    }

    function dK() {
      var KK;
      const wK = NK;
      if (null === wK) return;
      NK = null, null !== wK.timer && clearTimeout(wK.timer);
      const {
        longestMs: iK,
        frames: pK
      } = IK;
      IK.watching = !1;
      const aK = performance.now(),
        rK = null !== (KK = wK.closedMs) && void 0 !== KK ? KK : aK,
        QK = `to ${Math.round(aK-rK)} ms after its close ${Math.round(rK-wK.openedMs)} ms in`,
        WK = 0 === pK ? "no drawn frames counted" : `longest frame ${(0,AK.b)(iK)} ms of ${pK}`;
      bK++, (0, XK.l)("frame", `${wK.text}; ${WK} ${QK}${bK===VK?" (last of these lines)":""}`)
    }

    function fK(KK, wK, iK) {
      var pK;
      if (null === (pK = JK) || void 0 === pK || pK(null === hK ? null : performance.now() - hK.atMs), null !== NK && null === NK.closedMs) return;
      if (dK(), !(0, XK.p)("frame") || bK >= VK) return;
      const rK = performance.now(),
        UK = (0, aK.c)(),
        vK = [`emote wheel opened (${KK}) at ${(0,AK.b)(rK)} ms`];
      null === hK ? vK.push("never drawn before", null === UK ? "no render loss" : "a render loss before") : vK.push(`last drawn ${Math.round(rK-hK.atMs)} ms before (${hK.by})`, hK.slots === DK(wK) ? "slots same" : "slots changed", null !== UK && UK >= hK.atMs ? "a render loss since" : "no render loss since"), vK.push(iK ? "face drawn afresh" : "face same", function(KK) {
        return null === QK ? "page not hidden since the frame topic started" : null === WK ? `page hidden ${Math.round(KK-QK)} ms before, not shown since` : `page last hidden ${Math.round(KK-QK)} ms before (for ${Math.round(WK-QK)} ms)`
      }(rK), `backend ${HK}`), NK = {
        openedMs: rK,
        closedMs: null,
        tailOver: !1,
        text: vK.join(", "),
        timer: null
      }, IK.longestMs = 0, IK.frames = 0, IK.watching = !0
    }

    function eK(KK) {
      OK("open", KK);
      const wK = NK;
      null !== wK && null === wK.closedMs && (wK.closedMs = performance.now(), wK.timer = setTimeout((() => {
        wK.tailOver = !0, wK.timer = setTimeout(dK, gK)
      }), qK))
    }
  },
  13736: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      e: () => aK
    });
    var pK = iK(29);
    const aK = "localBlockBroken";

    function AK() {
      return {
        onPlayerChangeBlock(KK, wK, iK, AK, XK, VK) {
          "Air" === VK && pK.m.OU(aK)
        }
      }
    }
  },
  13919: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => rK
    });
    var pK = iK(26),
      aK = iK(1787),
      AK = iK(96);
    const XK = {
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

    function VK() {
      return (0, AK.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rK = new class {
      constructor(KK) {
        this.deps = KK, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(KK, wK) {
        var iK;
        if (!this.deps.enabled()) return;
        const pK = XK[KK],
          aK = null !== wK && void 0 !== wK ? wK : pK.pattern;
        if (null === aK) return void console.warn("No vibration pattern for", KK);
        const AK = this.deps.now();
        AK - this.lastAnyAt < 40 && pK.priority < this.playingPriority || AK - (null !== (iK = this.lastAt.get(KK)) && void 0 !== iK ? iK : -1 / 0) < pK.minGapMs || AK < this.playingUntil && pK.priority < this.playingPriority || (this.lastAt.set(KK, AK), this.lastAnyAt = AK, this.playingUntil = AK + aK.reduce(((KK, wK) => KK + wK), 0), this.playingPriority = pK.priority, this.deps.vibrate(aK))
      }
    }({
      vibrate: KK => {
        navigator.vibrate([...KK])
      },
      now: () => performance.now(),
      enabled: () => VK() && pK.e.get("isTouchScreen") && pK.e.get("clientEscMenuOptions").vibration && !(0, aK.f)()
    })
  },
  13721: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK
    });
    var pK = iK(1545);

    function aK(KK, wK) {
      var iK, aK;
      try {
        const iK = (0, pK.d)();
        if ("function" === typeof iK) {
          const pK = new iK(KK, wK);
          if (pK.type === KK) return pK
        }
      } catch {}
      const AK = document.createEvent("Event");
      return AK.initEvent(KK, null !== (iK = null === wK || void 0 === wK ? void 0 : wK.bubbles) && void 0 !== iK && iK, null !== (aK = null === wK || void 0 === wK ? void 0 : wK.cancelable) && void 0 !== aK && aK), AK
    }
  },
  13782: (KK, wK, iK) => {
    function pK(KK, wK) {
      return !KK.hidden && (wK || !KK.isRewardedAd)
    }

    function aK(KK) {
      return "object" === typeof KK ? KK.option : KK
    }

    function AK(KK, wK) {
      var iK;
      if ("dropdown" === (null === (iK = KK.userInput) || void 0 === iK ? void 0 : iK.type) && "object" === typeof KK.userInput.dropdownOptions[0]) {
        for (const iK of KK.userInput.dropdownOptions)
          if (aK(iK) === wK) return "object" === typeof iK ? iK.cost : KK.cost;
        console.error("Didn't find matching option for dropdown item. Item:", KK, "input:", wK)
      }
      return KK.cost
    }

    function XK(KK, wK, iK) {
      var pK;
      const aK = null !== (pK = iK.excludedPlayers) && void 0 !== pK ? pK : [wK];
      return KK.filter((KK => !aK.includes(KK)))
    }
    iK.d(wK, {
      b: () => AK,
      c: () => aK,
      e: () => XK,
      g: () => pK
    })
  },
  13253: (KK, wK, iK) => {
    var pK = {
      "./nintendo/A.svg": 13256,
      "./nintendo/B.svg": 13258,
      "./nintendo/Down.svg": 13265,
      "./nintendo/Home.svg": 13267,
      "./nintendo/LB.svg": 13272,
      "./nintendo/LS.svg": 13276,
      "./nintendo/LT.svg": 13285,
      "./nintendo/Left.svg": 13287,
      "./nintendo/LeftStick.svg": 13293,
      "./nintendo/Menu.svg": 13296,
      "./nintendo/RB.svg": 13302,
      "./nintendo/RS.svg": 13307,
      "./nintendo/RT.svg": 13311,
      "./nintendo/Right.svg": 13318,
      "./nintendo/RightStick.svg": 13325,
      "./nintendo/Up.svg": 13334,
      "./nintendo/View.svg": 13339,
      "./nintendo/X.svg": 13348,
      "./nintendo/Y.svg": 13357,
      "./playstation/A.svg": 13359,
      "./playstation/B.svg": 13368,
      "./playstation/Down.svg": 13373,
      "./playstation/Home.svg": 13378,
      "./playstation/LB.svg": 13386,
      "./playstation/LS.svg": 13393,
      "./playstation/LT.svg": 13398,
      "./playstation/Left.svg": 13400,
      "./playstation/LeftStick.svg": 13405,
      "./playstation/Menu.svg": 13407,
      "./playstation/RB.svg": 13415,
      "./playstation/RS.svg": 13424,
      "./playstation/RT.svg": 13426,
      "./playstation/Right.svg": 13431,
      "./playstation/RightStick.svg": 13434,
      "./playstation/Up.svg": 13442,
      "./playstation/View.svg": 13451,
      "./playstation/X.svg": 13457,
      "./playstation/Y.svg": 13465,
      "./steamdeck/A.svg": 13471,
      "./steamdeck/B.svg": 13477,
      "./steamdeck/Down.svg": 13482,
      "./steamdeck/Home.svg": 13484,
      "./steamdeck/LB.svg": 13488,
      "./steamdeck/LS.svg": 13495,
      "./steamdeck/LT.svg": 13499,
      "./steamdeck/Left.svg": 13502,
      "./steamdeck/LeftStick.svg": 13508,
      "./steamdeck/Menu.svg": 13514,
      "./steamdeck/RB.svg": 13518,
      "./steamdeck/RS.svg": 13521,
      "./steamdeck/RT.svg": 13528,
      "./steamdeck/Right.svg": 13531,
      "./steamdeck/RightStick.svg": 13534,
      "./steamdeck/Up.svg": 13543,
      "./steamdeck/View.svg": 13552,
      "./steamdeck/X.svg": 13555,
      "./steamdeck/Y.svg": 13557,
      "./xbox/A.svg": 13566,
      "./xbox/B.svg": 13570,
      "./xbox/Down.svg": 13572,
      "./xbox/Home.svg": 13575,
      "./xbox/LB.svg": 13584,
      "./xbox/LS.svg": 13590,
      "./xbox/LT.svg": 13596,
      "./xbox/Left.svg": 13600,
      "./xbox/LeftStick.svg": 13603,
      "./xbox/Menu.svg": 13610,
      "./xbox/RB.svg": 13617,
      "./xbox/RS.svg": 13622,
      "./xbox/RT.svg": 13626,
      "./xbox/Right.svg": 13632,
      "./xbox/RightStick.svg": 13638,
      "./xbox/Up.svg": 13642,
      "./xbox/View.svg": 13648,
      "./xbox/X.svg": 13653,
      "./xbox/Y.svg": 13656
    };

    function aK(KK) {
      var wK = AK(KK);
      return iK(wK)
    }

    function AK(KK) {
      if (!iK.o(pK, KK)) {
        var wK = new Error("Cannot find module '" + KK + "'");
        throw wK.code = "MODULE_NOT_FOUND", wK
      }
      return pK[KK]
    }
    aK.keys = function() {
      return Object.keys(pK)
    }, aK.resolve = AK, KK.exports = aK, aK.id = 13253
  },
  13256: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  13258: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13265: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13267: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13272: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13276: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13285: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13287: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13293: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13296: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13302: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13307: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13311: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13318: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13325: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13334: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13339: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13348: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13357: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13359: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13368: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13373: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13378: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13386: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13393: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13398: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13400: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13405: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13407: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13415: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13424: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13426: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13431: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13434: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13442: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13451: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13457: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13465: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13471: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13477: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13482: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13484: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13488: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13495: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13499: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13502: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13508: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13514: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13518: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13521: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13528: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13531: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13534: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13543: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13552: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13555: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13557: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13566: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13570: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13572: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13575: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13584: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13590: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13596: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13600: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13603: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13610: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13617: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13622: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13626: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13632: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13638: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13642: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13648: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13653: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13656: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);