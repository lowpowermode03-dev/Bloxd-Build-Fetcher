export const id = 37;
export const ids = [37];
export const modules = {
  11155: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      h: () => hm
    });
    var dm = Um(50);
    const xm = "data-tab-swipe-ignore",
      Am = {
        [xm]: ""
      },
      Dm = 60,
      Bm = 2.5,
      Pm = 700,
      Lm = 24,
      Fm = `input, textarea, select, [contenteditable], [${xm}]`;

    function hm(mm, Hm, Um) {
      const xm = (0, dm.useRef)(Um);
      xm.current = Um, (0, dm.useEffect)((() => {
        const Um = mm.current;
        if (!Hm || null === Um) return;
        let dm = null;
        const Am = mm => {
            dm = null;
            const Hm = mm.touches[0];
            1 !== mm.touches.length || !(mm.target instanceof Element) || Hm.clientX < Lm || Hm.clientX > window.innerWidth - Lm || null !== mm.target.closest(Fm) || (dm = {
              x: Hm.clientX,
              y: Hm.clientY,
              time: mm.timeStamp,
              target: mm.target
            })
          },
          hm = mm => {
            const Hm = dm;
            if (dm = null, null === Hm || mm.touches.length > 0 || mm.timeStamp - Hm.time > Pm) return;
            const Am = mm.changedTouches[0],
              Lm = Am.clientX - Hm.x,
              Fm = Am.clientY - Hm.y;
            Math.abs(Lm) >= Dm && Math.abs(Lm) >= Bm * Math.abs(Fm) && ! function(mm, Hm) {
              for (let Um = mm; null !== Um && Um !== Hm; Um = Um.parentElement)
                if (Um.scrollWidth > Um.clientWidth + 1) {
                  const mm = getComputedStyle(Um).overflowX;
                  if ("auto" === mm || "scroll" === mm) return !0
                } return !1
            }(Hm.target, Um) && xm.current(Lm < 0 ? 1 : -1)
          },
          bm = () => {
            dm = null
          };
        return Um.addEventListener("touchstart", Am, {
          passive: !0
        }), Um.addEventListener("touchend", hm, {
          passive: !0
        }), Um.addEventListener("touchcancel", bm, {
          passive: !0
        }), () => {
          Um.removeEventListener("touchstart", Am), Um.removeEventListener("touchend", hm), Um.removeEventListener("touchcancel", bm)
        }
      }), [mm, Hm])
    }
  },
  13597: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      h: () => Fm,
      k: () => Dm,
      n: () => Pm,
      o: () => Lm,
      r: () => hm
    });
    var dm = Um(17),
      xm = Um(2727);

    function Am() {
      var mm, Hm;
      return null !== (mm = null === (Hm = xm.c.get("_spectatorHud")) || void 0 === Hm ? void 0 : Hm.watchingId) && void 0 !== mm ? mm : null
    }

    function Dm() {
      return null !== Am()
    }

    function Bm() {
      var mm;
      return null !== (null !== (mm = xm.c.get("_spectatorHud")) && void 0 !== mm ? mm : null)
    }

    function Pm(mm) {
      return function() {
        Dm() || mm(...arguments)
      }
    }

    function Lm(mm) {
      const Hm = Pm(mm),
        Um = [(0, dm.p)("yourAttackHit", Hm), (0, dm.p)("damagedByOtherPlayer", Hm), (0, dm.p)("localGunHitmarker", mm)];
      return () => {
        for (const mm of Um) mm()
      }
    }

    function Fm(mm, Hm) {
      if (null === mm || void 0 === mm) return !1;
      const Um = Am();
      return null === Um ? Hm(mm) : `${mm}` === `${Um}`
    }

    function hm(mm) {
      let Hm = Am();
      return xm.c.subscribe("_spectatorHud", (() => {
        const Um = Am();
        Um !== Hm && (Hm = Um, mm(Um))
      }))
    }
  },
  13026: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      f: () => xm,
      h: () => Am,
      j: () => bm,
      m: () => hm,
      p: () => Lm,
      q: () => Bm,
      s: () => dm,
      u: () => am,
      w: () => km
    });
    const dm = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      xm = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: dm
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Am = {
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
      Dm = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Bm = mm => {
        var Hm;
        return null !== (Hm = Dm.find((Hm => Hm.includes(mm)))) && void 0 !== Hm ? Hm : [mm]
      },
      Pm = Object.fromEntries(xm.flatMap((mm => {
        let {
          group: Hm,
          actions: Um
        } = mm;
        return Um.map((mm => [mm, Hm]))
      }))),
      Lm = mm => Pm[mm],
      Fm = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      hm = mm => {
        var Hm;
        return [Lm(mm), ...null !== (Hm = Fm[mm]) && void 0 !== Hm ? Hm : []]
      },
      bm = new Set(["menu", "inventory", "keyboard"]),
      am = {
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
      km = new Set(["forward", "backward", "left", "right"])
  },
  13023: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => Xm,
      E: () => Fm,
      F: () => cm,
      H: () => Zm,
      c: () => Nm,
      f: () => Mm,
      g: () => bm,
      i: () => am,
      m: () => nm,
      n: () => jm,
      o: () => tm,
      s: () => pm,
      u: () => Cm,
      v: () => qm,
      y: () => sm
    });
    var dm = Um(13026),
      xm = Um(13035),
      Am = Um(12994),
      Dm = Um(13055);
    const Bm = mm => {
        var Hm, Um;
        return null !== (Hm = null === (Um = dm.c.find((Hm => {
          let [Um] = Hm;
          return Um === mm
        }))) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : mm
      },
      Pm = (mm, Hm) => {
        var Um;
        const xm = Bm(Hm);
        return null !== (Um = mm[xm]) && void 0 !== Um ? Um : dm.h[xm]
      },
      Lm = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((mm => {
        let [Hm, Um] = mm;
        return [
          [Hm, Um],
          [Um, Hm]
        ]
      }))),
      Fm = (mm, Hm) => null !== mm && void 0 !== mm ? mm : "nintendo" === Hm,
      hm = mm => Fm((0, xm.h)().swapConfirmBack, (0, xm.k)()) && Lm.get(mm) || mm,
      bm = mm => Pm((0, xm.h)().bindings, hm(mm)),
      am = mm => dm.h[Bm(hm(mm))],
      km = Object.keys(dm.h),
      Rm = mm => "gameplay" === (0, dm.p)(mm) ? ["gameplay"] : (0, dm.m)(mm),
      lm = (mm, Hm) => {
        const Um = Rm(Hm);
        return Rm(mm).some((mm => Um.includes(mm)))
      },
      Im = (mm, Hm, Um) => {
        const xm = Pm(mm, Hm),
          Dm = new Set((0, dm.q)(Hm)),
          Lm = [...Dm];
        for (let dm = Lm.pop(); dm; dm = Lm.pop())
          for (const Hm of km) {
            const Am = Pm(mm, Hm);
            Dm.has(Hm) || Am !== Um && Am !== xm || !lm(dm, Hm) || (Dm.add(Hm), Lm.push(Hm))
          }
        const Fm = {
          ...mm
        };
        for (const hm of Dm) {
          const Hm = Pm(mm, hm) === xm ? Um : xm,
            Dm = (0, dm.m)(hm).some((mm => dm.j.has(mm)));
          if ((0, Am.y)(Hm) && Dm) return null;
          Fm[Bm(hm)] = Hm
        }
        for (const Am of Object.keys(Fm)) Fm[Am] === dm.h[Am] && delete Fm[Am];
        return Fm
      },
      Nm = (mm, Hm) => null !== Im((0, xm.h)().bindings, hm(mm), Hm),
      sm = (mm, Hm) => {
        if (bm(mm) === Hm) return !0;
        const Um = Im((0, xm.h)().bindings, hm(mm), Hm);
        return !!Um && ((0, xm.n)({
          bindings: Um
        }), !0)
      },
      pm = (mm, Hm) => {
        const Um = (0, dm.q)(Hm);
        return km.filter((Hm => Bm(Hm) === Hm && !Um.includes(Hm) && Pm(mm, hm(Hm)) !== bm(Hm)))
      },
      Mm = ["southpaw", "triggersSwapped"],
      Km = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      Qm = mm => Object.keys(Km[mm]),
      qm = (mm, Hm) => "southpaw" === mm ? Hm.swapSticks : Qm(mm).every((Um => Pm(Hm.bindings, Um) === Km[mm][Um])),
      cm = (mm, Hm) => {
        const Um = (0, xm.h)();
        let Am = Um.bindings;
        for (const xm of Qm(mm)) {
          const Um = Hm ? Km[mm][xm] : dm.h[xm];
          if (Am = Im(Am, xm, Um), !Am) return !1
        }
        return (0, xm.n)({
          swapSticks: "southpaw" === mm ? Hm : Um.swapSticks,
          bindings: Am
        }), !0
      },
      Xm = () => {
        (0, xm.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      tm = () => (0, xm.h)().swapSticks ? "RightStick" : "LeftStick",
      jm = () => (0, xm.h)().swapSticks ? "LeftStick" : "RightStick",
      Zm = mm => (0, xm.h)().swapSticks && (0, Am.y)(mm),
      Cm = mm => Zm(mm) ? tm() : jm(),
      nm = mm => {
        if (dm.w.has(mm)) return tm();
        const Hm = dm.u[mm];
        return Hm && ("leaderboard" !== Hm || (0, Dm.d)(mm, (0, Dm.b)())) ? bm(Hm) : null
      }
  },
  12987: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      ControllerCategory: () => bB,
      ControllerGlyph: () => kx,
      ControllerRoot: () => hD,
      PadLobbyShortcuts: () => tD,
      PadSneakChip: () => ND,
      PadTooltip: () => pD,
      attachPressToContinue: () => uD,
      getBoundButton: () => Fm.g,
      getControllerSettings: () => bm.h,
      getGlyphForNoaAction: () => Fm.m,
      getInventoryCursorState: () => kB,
      getMenuShortcutButton: () => gU,
      getPadGlyphIconName: () => RD,
      getPadGlyphIconUrl: () => lD,
      getPadRepeatTiming: () => Rm.h,
      handOverPadFocus: () => lB,
      hasActivePad: () => aB,
      isPadSteppingSlots: () => RB
    });
    const dm = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var xm = Um(1471),
      Am = Um(1882),
      Dm = Um(12992),
      Bm = Um(65),
      Pm = Um(14),
      Lm = Um(17),
      Fm = Um(13023),
      hm = Um(13063),
      bm = Um(13035),
      am = Um(13071),
      km = Um(12994),
      Rm = Um(13519),
      lm = Um(13524),
      Im = Um(2297);
    const Nm = (mm, Hm, Um) => Math.max(Hm, Math.min(Um, mm)),
      sm = mm => Math.min(mm.width, mm.height) / 720,
      pm = mm => Math.max(.15, mm);
    class Mm {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(mm, Hm) {
        const Um = Math.hypot(mm.x, mm.y) >= (mm => Math.max(.3, mm))(Hm);
        return this.locked ? (this.locked = Um, !1) : Um
      }
    }
    const Km = (mm, Hm) => {
        const Um = Nm(Hm.dtMs, 0, 100),
          dm = Um / 1e3,
          xm = sm(Hm.viewport) * (Hm.cursorSpeedPercent / 100),
          Am = (0, km.i)(Hm.stick, pm(Hm.moveDeadzone)),
          Dm = Math.hypot(Am.x, Am.y),
          Bm = ((mm, Hm, Um) => {
            if (Hm < .3) return 0;
            const dm = Um / 350;
            return Hm >= .85 ? Math.min(1, mm + dm) : Math.max(0, mm - dm)
          })(mm.speedRamp, Dm, Um);
        let Pm = mm.x,
          Lm = mm.y;
        if (Dm > 0) {
          const mm = .45 + .55 * Bm,
            Um = Hm.context.overInteractive ? .45 : 1,
            Fm = 1400 * (mm => {
              const Hm = Nm(mm, 0, 1);
              return .3 * Hm + .7 * Hm * Hm
            })(Dm) * xm * mm * Um;
          Pm += Am.x / Dm * Fm * dm, Lm += Am.y / Dm * Fm * dm
        }
        const Fm = Math.hypot(Hm.dpad.x, Hm.dpad.y);
        if (Fm > 0) {
          const mm = 500 * xm;
          Pm += Hm.dpad.x / Fm * mm * dm, Lm += Hm.dpad.y / Fm * mm * dm
        }
        const hm = Hm.context.magnetTarget;
        if (hm && Dm < .3 && 0 === Fm) {
          const mm = ((mm, Hm, Um, dm, xm) => {
            const Am = Hm.x - mm.x,
              Dm = Hm.y - mm.y,
              Bm = Math.hypot(Am, Dm);
            if (0 === Bm) return {
              x: 0,
              y: 0
            };
            const Pm = Math.min(Bm, xm * (1 - dm / .3));
            let Lm = Am / Bm * Pm,
              Fm = Dm / Bm * Pm;
            if (dm > 0) {
              const mm = Um.x / dm,
                Hm = Um.y / dm,
                xm = Lm * mm + Fm * Hm;
              xm < 0 && (Lm -= xm * mm, Fm -= xm * Hm)
            }
            return {
              x: Lm,
              y: Fm
            }
          })({
            x: Pm,
            y: Lm
          }, hm, Am, Dm, 120 * sm(Hm.viewport) * dm);
          Pm += mm.x, Lm += mm.y
        }
        return {
          x: Nm(Pm, 0, Math.max(0, Hm.viewport.width - 1)),
          y: Nm(Lm, 0, Math.max(0, Hm.viewport.height - 1)),
          speedRamp: Bm
        }
      },
      Qm = mm => {
        const Hm = (0, km.i)(mm, .2);
        return 0 !== Hm.x || 0 !== Hm.y
      },
      qm = (mm, Hm) => {
        const Um = (0, km.i)(mm, .2),
          dm = Math.hypot(Um.x, Um.y);
        if (0 === dm) return {
          x: 0,
          y: 0
        };
        const xm = dm * dm * 1600,
          Am = Nm(Hm, 0, 100) / 1e3;
        return {
          x: Um.x / dm * xm * Am,
          y: Um.y / dm * xm * Am
        }
      };
    var cm = Um(5944),
      Xm = Um(50),
      tm = Um(1319),
      jm = Um.n(tm),
      Zm = Um(1361);
    let Cm = 0,
      nm = !1;
    class om {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(mm) {
        this.element = mm, this.shownKey = "", this.gap = null
      }
      show(mm) {
        const Hm = this.element;
        if (!Hm) return;
        const Um = mm ? this.keepOnScreen(Hm, mm) : null,
          dm = Um ? `${Um.left},${Um.top},${Um.width},${Um.height}` : "";
        if (dm === this.shownKey) return;
        const xm = "" === this.shownKey;
        this.shownKey = dm, Hm.classList.toggle("Visible", null !== Um), Um && (Hm.classList.toggle("Snap", xm), Hm.style.width = `${Um.width}px`, Hm.style.height = `${Um.height}px`, Hm.style.transform = `translate(${Um.left}px, ${Um.top}px)`, xm && (Hm.offsetWidth, Hm.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(mm, Hm) {
        var Um;
        const dm = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!nm){nm=!0;const mm=document.createElement("div");mm.setAttribute("aria-hidden","true"),mm.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(mm),new ResizeObserver((()=>{Cm++})).observe(mm)}return String(Cm)})()}`;
        (null === (Um = this.gap) || void 0 === Um ? void 0 : Um.key) !== dm && (this.gap = {
          px: parseFloat(getComputedStyle(mm).paddingLeft) || 0,
          key: dm
        });
        const xm = this.gap.px + 2,
          Am = Math.max(Hm.left, xm),
          Dm = Math.max(Hm.top, xm),
          Bm = Math.min(Hm.left + Hm.width, window.innerWidth - xm),
          Pm = Math.min(Hm.top + Hm.height, window.innerHeight - xm);
        return Bm <= Am || Pm <= Dm ? Hm : {
          left: Am,
          top: Dm,
          width: Bm - Am,
          height: Pm - Dm
        }
      }
    }
    const zm = mm => {
      let {
        placer: Hm,
        className: Um
      } = mm;
      const dm = (0, Xm.useCallback)((mm => {
        Hm.setElement(mm)
      }), [Hm]);
      return (0, Zm.jsx)("div", {
        ref: dm,
        className: jm()("PadReticle", Um),
        "aria-hidden": !0
      })
    };
    var Jm = Um(13526);
    const um = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Tm = new class {
      constructor() {
        this.state = um, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(mm) {
        if (Hm = this.state, Um = mm, (Hm.visible || Um.visible) && (Hm.visible !== Um.visible || Hm.x !== Um.x || Hm.y !== Um.y || Hm.pressed !== Um.pressed)) {
          var Hm, Um;
          this.state = mm;
          for (const Hm of this.listeners) Hm(mm)
        }
      }
      hide() {
        this.set(um)
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
    };
    var em = Um(13539);
    const Sm = (mm, Hm) => {
        let {
          kind: Um,
          holding: dm,
          hasPress: xm,
          hasBack: Am,
          slotHasItem: Dm
        } = Hm;
        switch (mm) {
          case "primary":
            return "slot" === Um ? "slotPrimary" : "recipe" === Um || "button" === Um ? xm ? "pressPrimary" : "click" : "textField" === Um ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Um ? "slotSecondary" : "button" !== Um && "recipe" !== Um || !xm ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Um && Dm ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Um && Dm && !dm ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return dm ? "cancel" : Am ? "pressBack" : "close"
        }
      },
      rm = mm => {
        const Hm = [];
        if (mm.hotbarPicking) return Hm.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Hm.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Hm;
        if (mm.holding) "slot" === mm.kind ? (Hm.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Hm.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === mm.kind && Hm.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Hm.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Hm.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), mm.openButtonCloses && Hm.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Um;
          "slot" === mm.kind && mm.slotHasItem ? (Hm.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Hm.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Hm.push({
            actions: ["inventoryQuickMove"],
            labelKey: mm.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Hm.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Hm.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== mm.kind && "recipe" !== mm.kind || !mm.pressHints ? "button" === mm.kind || "recipe" === mm.kind ? Hm.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === mm.kind && Hm.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (mm.pressHints.primary && Hm.push({
            actions: ["inventoryPrimary"],
            labelKey: mm.pressHints.primary
          }), mm.pressHints.secondary && Hm.push({
            actions: ["inventorySecondary"],
            labelKey: mm.pressHints.secondary
          }));
          const dm = null === (Um = mm.pressHints) || void 0 === Um ? void 0 : Um.back;
          dm && Hm.push({
            actions: ["inventoryClose"],
            labelKey: dm
          });
          const xm = [];
          mm.openButtonCloses && xm.push("inventory"), dm || xm.push("inventoryClose"), xm.length > 0 && Hm.push({
            actions: xm,
            labelKey: "inventoryClose"
          })
        }
        return Hm.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), mm.hasCategories ? Hm.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : mm.hasList && Hm.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Hm
      };
    var gm = Um(13542),
      ym = Um(3326);
    class Em {
      constructor(mm) {
        this.probes = mm, this.byContainer = new Map, this.byParent = new Map
      }
      find(mm, Hm) {
        const Um = (0, cm.i)(mm, "y", Hm);
        if (!Um) return null;
        let dm = this.byContainer.get(Um);
        return dm || (this.probes.push({
          element: Um,
          rect: fm(Um.getBoundingClientRect())
        }), dm = {
          container: Um,
          box: (0, cm.m)(Um),
          group: Om(Um)
        }, this.byContainer.set(Um, dm)), dm
      }
      findForParent(mm, Hm) {
        let Um = this.byParent.get(mm);
        return void 0 === Um && (Um = this.find(mm, Hm), this.byParent.set(mm, Um)), Um
      }
    }
    const Vm = new WeakMap;
    let Wm = 0;
    const Om = mm => {
        let Hm = Vm.get(mm);
        return Hm || (Hm = "el:" + Wm++, Vm.set(mm, Hm)), Hm
      },
      fm = mm => ({
        left: mm.left,
        top: mm.top,
        width: mm.width,
        height: mm.height
      }),
      Gm = mm => mm.width > 0 && mm.height > 0,
      wm = (mm, Hm) => Gm(mm) && mm.left + mm.width > 0 && mm.top + mm.height > 0 && mm.left < Hm.width && mm.top < Hm.height,
      Ym = (mm, Hm, Um) => {
        const dm = mm.top + mm.height / 2;
        return wm(mm, Hm) && (!Um || dm >= Um.top && dm <= Um.bottom)
      },
      im = mm => ({
        x: mm.left + mm.width / 2,
        y: mm.top + mm.height / 2
      }),
      mH = (mm, Hm, Um) => mm < 0 ? Um >= 0 ? 0 : Hm - 1 : ((mm + Um) % Hm + Hm) % Hm,
      HH = mm => "Left" === mm || "Right" === mm,
      UH = (mm, Hm, Um) => {
        const dm = HH(Um),
          xm = dm ? mm.top : mm.left,
          Am = dm ? mm.height : mm.width,
          Dm = dm ? Hm.top : Hm.left,
          Bm = dm ? Hm.height : Hm.width,
          Pm = Math.max(0, Math.max(Dm - (xm + Am), xm - (Dm + Bm)));
        return Am > 1.5 * Bm ? {
          gap: Pm,
          offset: Math.max(0, Dm - xm) + .1 * Math.max(0, xm - Dm)
        } : {
          gap: Pm,
          offset: Math.abs(Dm + Bm / 2 - (xm + Am / 2))
        }
      },
      dH = (mm, Hm, Um) => {
        const dm = ((mm, Hm, Um) => {
          const dm = im(mm),
            xm = im(Hm),
            Am = HH(Um) ? Math.min(mm.width, Hm.width) / 4 : Math.min(mm.height, Hm.height) / 4;
          switch (Um) {
            case "Right":
              return xm.x - dm.x >= Am ? Math.max(0, Hm.left - (mm.left + mm.width)) : null;
            case "Left":
              return dm.x - xm.x >= Am ? Math.max(0, mm.left - (Hm.left + Hm.width)) : null;
            case "Down":
              return xm.y - dm.y >= Am ? Math.max(0, Hm.top - (mm.top + mm.height)) : null;
            case "Up":
              return dm.y - xm.y >= Am ? Math.max(0, mm.top - (Hm.top + Hm.height)) : null
          }
        })(mm, Hm, Um);
        if (null === dm) return null;
        const xm = UH(mm, Hm, Um);
        return dm + 3 * xm.gap + .5 * xm.offset
      },
      xH = (mm, Hm) => Hm.visible || null !== Hm.scrollGroup && Hm.scrollGroup === mm.scrollGroup,
      AH = (mm, Hm, Um, dm) => {
        let xm = null,
          Am = 1 / 0;
        for (const Dm of Hm) {
          if (Dm.key === mm.key || !xH(mm, Dm) || !dm(Dm)) continue;
          const Hm = dH(mm.rect, Dm.rect, Um);
          null !== Hm && Hm < Am && (xm = Dm, Am = Hm)
        }
        return xm
      },
      DH = (mm, Hm, Um) => {
        const dm = AH(mm, Hm, Um, (() => !0));
        if (!dm || HH(Um) || null === mm.scrollGroup || dm.scrollGroup === mm.scrollGroup) return dm;
        const xm = AH(mm, Hm, Um, (Hm => 0 === UH(mm.rect, Hm.rect, Um).gap));
        return null !== xm && void 0 !== xm ? xm : dm
      },
      BH = (mm, Hm, Um) => {
        let dm = null,
          xm = 1 / 0;
        for (const Am of Hm) {
          if (!Am.visible || Um && !Um(Am)) continue;
          const Hm = im(Am.rect),
            Dm = Math.hypot(Hm.x - mm.x, Hm.y - mm.y);
          Dm < xm && (dm = Am, xm = Dm)
        }
        return dm
      },
      PH = mm => {
        const {
          rect: Hm,
          clip: Um
        } = mm;
        if (!Um) return Hm;
        const dm = Math.max(Hm.left, Um.left),
          xm = Math.max(Hm.top, Um.top);
        return {
          left: dm,
          top: xm,
          width: Math.min(Hm.left + Hm.width, Um.left + Um.width) - dm,
          height: Math.min(Hm.top + Hm.height, Um.top + Um.height) - xm
        }
      },
      LH = (mm, Hm) => Hm.x >= mm.left && Hm.x < mm.left + mm.width && Hm.y >= mm.top && Hm.y < mm.top + mm.height,
      FH = (mm, Hm) => {
        let Um = null,
          dm = 1 / 0;
        for (const xm of Hm) {
          const Hm = PH(xm);
          (xm.visible || xm.clip) && LH(Hm, mm) && (Hm.width * Hm.height < dm && (Um = xm, dm = Hm.width * Hm.height))
        }
        return Um
      },
      hH = mm => {
        let Hm = null;
        for (const Um of mm) {
          if (!Um.visible) continue;
          if (!Hm) {
            Hm = Um;
            continue
          }
          const mm = Math.min(Hm.rect.height, Um.rect.height) / 2,
            dm = Um.rect.top - Hm.rect.top;
          (dm < -mm || Math.abs(dm) <= mm && Um.rect.left < Hm.rect.left) && (Hm = Um)
        }
        return Hm
      },
      bH = (mm, Hm, Um, dm, xm) => {
        const Am = xm % Hm,
          Dm = Math.floor(xm / Hm);
        return {
          left: mm.left + Am * Um,
          top: mm.top + Dm * dm,
          width: mm.width,
          height: mm.height
        }
      },
      aH = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      kH = ".LazyLoadedItemWrapper",
      RH = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      lH = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      IH = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      NH = mm => mm.hasAttribute("data-inven-idx") ? "slot" : mm.hasAttribute("data-recipe-key") ? "recipe" : mm.hasAttribute("data-craft-ingredient") || (0, ym.y)(mm) ? "info" : (0, Jm.T)(mm) ? "textField" : "button",
      sH = (mm, Hm) => "slot" === Hm ? Number(mm.getAttribute("data-inven-idx")) : null,
      pH = mm => mm.matches(kH) ? mm.querySelector(RH) : mm,
      MH = mm => {
        var Hm, Um;
        return {
          element: mm,
          recipe: null !== (Hm = mm && (null === (Um = pH(mm)) || void 0 === Um ? void 0 : Um.getAttribute("data-recipe-key"))) && void 0 !== Hm ? Hm : null
        }
      },
      KH = mm => {
        const Hm = pH(mm);
        if (!Hm) return {
          kind: "pending",
          idx: null
        };
        const Um = NH(Hm);
        return {
          kind: Um,
          idx: sH(Hm, Um)
        }
      },
      QH = mm => {
        const Hm = [];
        for (const [Um, dm] of lH) {
          mm.matches(dm) && Hm.push([Um, mm]);
          for (const xm of mm.querySelectorAll(dm)) Hm.push([Um, xm])
        }
        return Hm
      },
      qH = (mm, Hm) => {
        for (const [Um, dm] of mm)
          if (dm.contains(Hm)) return Um;
        return "other"
      },
      cH = (mm, Hm, Um, dm, xm, Am, Dm, Bm) => {
        var Pm;
        const Lm = mm.children,
          Fm = fm(Lm[0].getBoundingClientRect()),
          hm = [{
            element: Lm[0],
            rect: Fm
          }];
        if (Am.push(hm[0]), 0 === Fm.width || 0 === Fm.height) return;
        let bm = 1;
        for (; bm < Lm.length && Math.abs(Lm[bm].getBoundingClientRect().top - Fm.top) < 1;) bm++;
        const am = mm => {
            const Hm = {
              element: Lm[mm],
              rect: fm(Lm[mm].getBoundingClientRect())
            };
            return Am.push(Hm), hm.push(Hm), Hm.rect
          },
          km = bm > 1 ? am(1).left - Fm.left : Fm.width,
          Rm = Lm.length > bm ? am(bm).top - Fm.top : Fm.height,
          lm = Dm.find(mm, Hm);
        let Im = null;
        if (lm) {
          var Nm;
          const {
            container: mm,
            box: Hm
          } = lm;
          Im = null !== (Nm = Bm.get(mm)) && void 0 !== Nm ? Nm : null, Im || (Im = {
            top: mm.scrollTop,
            left: mm.scrollLeft,
            box: Hm,
            viewport: dm,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Bm.set(mm, Im)), Im.probes.push(...hm)
        }
        const sm = xm.length;
        for (let Qm = 0; Qm < Lm.length; Qm++) {
          var pm, Mm, Km;
          const mm = Lm[Qm],
            Hm = bH(Fm, bm, km, Rm, Qm),
            Am = mm.firstElementChild ? mm.querySelector(RH) : null,
            Dm = Am ? NH(Am) : "pending";
          xm.push({
            key: Om(mm),
            rect: Hm,
            panel: Um,
            scrollGroup: null !== (pm = null === lm || void 0 === lm ? void 0 : lm.group) && void 0 !== pm ? pm : null,
            visible: Ym(Hm, dm, null === lm || void 0 === lm ? void 0 : lm.box),
            clip: null !== (Mm = null === lm || void 0 === lm ? void 0 : lm.box) && void 0 !== Mm ? Mm : null,
            element: mm,
            kind: Dm,
            idx: Am ? sH(Am, Dm) : null,
            scrollContainer: null !== (Km = null === lm || void 0 === lm ? void 0 : lm.container) && void 0 !== Km ? Km : null
          })
        }
        null === (Pm = Im) || void 0 === Pm || Pm.targets.push(...xm.slice(sm))
      },
      vH = mm => mm instanceof Element && null !== mm.closest(kH),
      XH = mm => null !== mm.scrollContainer && vH(mm.element);
    class tH {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(mm, Hm, Um, dm) {
        this.latched = {
          source: mm,
          focusKey: Hm,
          sinceMs: Um,
          hold: {
            id: ++this.presses,
            holdMs: dm
          }
        }
      }
      update(mm, Hm, Um) {
        const dm = this.latched;
        return dm ? mm && Hm === dm.focusKey ? Um - dm.sinceMs < dm.hold.holdMs ? null : (this.latched = null, dm.source) : (this.latched = null, null) : null
      }
      getHold() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.latched) || void 0 === Hm ? void 0 : Hm.hold) && void 0 !== mm ? mm : null
      }
      reset() {
        this.latched = null
      }
    }
    var jH = Um(13551);
    const ZH = {
        kind: "none"
      },
      CH = mm => ({
        x: mm.clientX,
        y: mm.clientY
      }),
      nH = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class oH {
      constructor() {
        this.hovered = ZH, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(mm, Hm, Um, dm, xm) {
        const Am = null !== Hm ? {
            kind: "slot",
            idx: Hm
          } : Um ? {
            kind: "element",
            element: Um
          } : ZH,
          Dm = `${xm}|${Math.round(dm.clientX)},${Math.round(dm.clientY)}`,
          Bm = (Pm = this.hovered, Lm = Am, "slot" === Pm.kind && "slot" === Lm.kind ? Pm.idx === Lm.idx : "element" === Pm.kind && "element" === Lm.kind ? Pm.element === Lm.element : Pm.kind === Lm.kind);
        var Pm, Lm;
        if (Bm && Dm === this.signature) return;
        const Fm = !Bm || xm !== this.holding || "" === this.signature;
        this.signature = Dm, this.holding = xm, this.lastPoint = dm;
        const hm = this.hovered;
        if (this.hovered = Am, "slot" === Am.kind) return this.leaveElement(hm, null, dm), void(Fm ? mm.hover(Am.idx, dm) : mm.moveTo(dm));
        if (Bm) return void("element" === Am.kind ? (0, Jm.u)(Am.element, Am.element, CH(dm)) : mm.hover(null, dm));
        mm.hover(null, dm);
        const bm = "element" === Am.kind ? Am.element : null;
        "element" === hm.kind ? (0, Jm.u)(hm.element, bm, CH(dm)) : bm && (0, Jm.u)(null, bm, CH(dm))
      }
      invalidate() {
        this.signature = ""
      }
      clear(mm) {
        const Hm = this.hovered;
        this.hovered = ZH, this.signature = "", "none" !== Hm.kind && (this.leaveElement(Hm, null, this.lastPoint), mm && "slot" === Hm.kind && mm.hover(null, this.lastPoint))
      }
      leaveElement(mm, Hm, Um) {
        "element" === mm.kind && (0, Jm.u)(mm.element, Hm, CH(Um))
      }
    }
    class zH {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(mm, Hm) {
        Qm(mm) && (this.lastTiltedMs = Hm)
      }
      allowsClick(mm) {
        return mm - this.lastTiltedMs > 150
      }
    }
    class JH {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(mm) {
        return 0 !== (0, km.i)(mm, .2).y
      }
      step(mm, Hm, Um) {
        mm !== this.container && (this.container = mm, this.remainder = 0);
        const dm = qm(Hm, Um).y;
        if (0 === dm) return this.remainder = 0, !1;
        const xm = this.remainder + dm,
          Am = Math.trunc(xm);
        if (this.remainder = xm - Am, 0 === Am) return !1;
        const Dm = mm.scrollTop;
        return mm.scrollTop = Dm + Am, mm.scrollTop !== Dm
      }
      current() {
        var mm;
        return null !== (mm = this.container) && void 0 !== mm && mm.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var uH = Um(13557);
    const TH = "[data-pad-inventory-default]",
      eH = ".HotBarGameItemsContainer .InvenItem.Selected",
      SH = {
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
      rH = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      gH = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      yH = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      EH = [...gH, ...yH],
      VH = () => {
        return mm = (0, Fm.g)("inventory"), !EH.map(Fm.g).includes(mm) && !(0, km.y)(mm);
        var mm
      },
      WH = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      OH = (mm, Hm) => {
        const Um = !(null === Hm || void 0 === Hm || !Hm.isHolding());
        return function(mm, Hm) {
          const Um = mm.find((mm => mm.visible && Hm(mm)));
          if (Um) return Um;
          for (var dm = arguments.length, xm = new Array(dm > 2 ? dm - 2 : 0), Am = 2; Am < dm; Am++) xm[Am - 2] = arguments[Am];
          for (const Dm of xm) {
            const Hm = hH(mm.filter(Dm));
            if (Hm) return Hm
          }
          return hH(mm)
        }(mm, (mm => {
          const {
            element: Hm
          } = mm;
          return Hm.matches(TH) || null !== Hm.querySelector(TH) || Hm.matches(eH)
        }), (mm => "slot" === mm.kind ? Um || null !== mm.idx && !(null === Hm || void 0 === Hm || !Hm.hasItemAt(mm.idx)) : "recipe" === mm.kind || "pending" === mm.kind), (mm => "slot" === mm.kind || "button" === mm.kind))
      };
    class fH {
      constructor() {
        this.set = null, this.observer = new MutationObserver((mm => {
          mm.some((mm => !vH(mm.target))) && (this.set = null)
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
              Hm = [];
            let Um = !1;
            const dm = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              xm = new Map,
              Am = new Em(Hm);
            for (const hm of document.querySelectorAll(aH)) {
              const Fm = QH(hm);
              Um ||= null !== hm.querySelector(".CreativeCategoryTab");
              for (const Um of hm.querySelectorAll(`${kH}:first-child`)) {
                const Dm = Um.parentElement;
                cH(Dm, hm, qH(Fm, Dm), dm, mm, Hm, Am, xm)
              }
              for (const Um of hm.querySelectorAll(RH)) {
                var Dm, Bm, Pm, Lm;
                if (Um.closest(kH) || Um.closest("[data-pad-ignore]")) continue;
                const bm = null === (Dm = Um.parentElement) || void 0 === Dm ? void 0 : Dm.closest(RH);
                if (bm && hm.contains(bm)) continue;
                const am = NH(Um),
                  km = sH(Um, am);
                if (-1 === km) continue;
                const Rm = fm(Um.getBoundingClientRect());
                Hm.push({
                  element: Um,
                  rect: Rm
                });
                const lm = Am.findForParent(Um.parentElement, hm),
                  Im = lm && !xm.has(lm.container) ? lm : null;
                (Im ? Gm(Rm) : wm(Rm, dm)) && mm.push({
                  key: Om(Um),
                  rect: Rm,
                  panel: qH(Fm, Um),
                  scrollGroup: null !== (Bm = null === Im || void 0 === Im ? void 0 : Im.group) && void 0 !== Bm ? Bm : null,
                  visible: Ym(Rm, dm, null === Im || void 0 === Im ? void 0 : Im.box),
                  clip: null !== (Pm = null === Im || void 0 === Im ? void 0 : Im.box) && void 0 !== Pm ? Pm : null,
                  element: Um,
                  kind: am,
                  idx: km,
                  scrollContainer: null !== (Lm = null === Im || void 0 === Im ? void 0 : Im.container) && void 0 !== Lm ? Lm : null
                })
              }
            }
            for (const [hm, bm] of xm) bm.holdsOthers = Hm.some((mm => mm.element !== hm && hm.contains(mm.element) && !mm.element.closest(kH)));
            const Fm = new Map;
            for (const hm of mm) Fm.set(hm.element, hm);
            return {
              targets: mm,
              byElement: Fm,
              hasCategories: Um,
              probes: Hm,
              scrollers: xm
            }
          })(), this.observer.disconnect();
          for (const mm of document.querySelectorAll(aH)) this.observer.observe(mm, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(mm) {
        !this.set || mm instanceof Element && ((mm, Hm) => {
          const Um = mm.scrollers.get(Hm);
          if (!Um || Um.holdsOthers || Hm.scrollLeft !== Um.left) return !1;
          const dm = Hm.scrollTop - Um.top;
          if (0 === dm) return !0;
          Um.top = Hm.scrollTop;
          for (const xm of Um.probes) xm.rect.top -= dm;
          for (const xm of Um.targets) xm.rect.top -= dm, xm.visible = Ym(xm.rect, Um.viewport, Um.box);
          return !0
        })(this.set, mm) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((mm => {
          return Hm = mm.rect, Um = mm.element.getBoundingClientRect(), !(Hm.left === Um.left && Hm.top === Um.top && Hm.width === Um.width && Hm.height === Um.height);
          var Hm, Um
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const GH = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(km.s.map((mm => [mm, (0, Rm.e)(km.v)]))), this.stickRepeat = new km.b((0, Rm.e)(km.Y)), this.pageUpTimer = (0, Rm.e)(km.V), this.pageDownTimer = (0, Rm.e)(km.V), this.stickGate = new Mm, this.pointer = null, this.activePress = null, this.dropLatch = new tH, this.scroller = new JH, this.scrollStickClick = new zH, this.hover = new oH, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new om, this.targets = new fH, this.hasCategories = !1, this.wasShowing = !1, this.state = jH.b, this.isActive = () => (0, gm.h)(), this.isShowing = () => "inventory" === hm.c.getActiveConsumerName() && (0, am.j)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, gm.d)()), (0, gm.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var mm;
            this.reopenSlotIdx = null !== (mm = this.focused ? KH(this.focused).idx : null) && void 0 !== mm ? mm : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, gm.o)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = mm => {
            (0, Bm.unstable_batchedUpdates)((() => {
              this.frame(mm)
            }))
          }, this.shouldBlockRealPointer = mm => mm.isTrusted && !(0, Im.r)(mm) && this.isShowing(), this.noteRealPointer = mm => {
            mm instanceof MouseEvent && mm.isTrusted && !(0, Im.r)(mm) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = mm.clientX, this.lastRealPointer.y = mm.clientY)
          }, this.wakePressActs = mm => {
            var Hm;
            return mm === (0, Fm.g)("inventoryClose") ? !(null !== (Hm = (0, gm.d)()) && void 0 !== Hm && Hm.isHolding()) : !(mm !== (0, Fm.g)("inventory") || !VH()) || ((0, km.y)(mm) ? this.isNavButton(mm) : yH.some((Hm => (0, Fm.g)(Hm) === mm)))
          }
        }
        frame(mm) {
          var Hm, Um, dm, xm, Am;
          const Dm = (0, gm.d)();
          if (!(0, am.j)()) return void(this.wasShowing && (this.endInteraction(Dm), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), mm.wokeDevice && this.focusWakePointer(!(null === Dm || void 0 === Dm || !Dm.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, bm.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const Bm = performance.now();
          this.handleNavigation(mm, Bm), this.handlePanels(mm), this.handlePaging(mm, Bm), this.handleScroll(mm), this.handleButtons(mm, Bm, Dm), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Pm = this.ensureFocus(),
            Lm = this.focusContext(Dm);
          this.ring.show(Pm);
          const hm = "slot" === Lm.kind ? Lm.idx : null,
            km = null !== (Hm = null === (Um = Lm.actionElement) || void 0 === Um ? void 0 : Um.querySelector(".DoCraftItem")) && void 0 !== Hm ? Hm : Lm.actionElement;
          this.pointer ? (this.hover.sync(Dm, hm, km, ((mm, Hm) => {
            const Um = Hm ? nH() : 0;
            return {
              clientX: mm.x - Um,
              clientY: mm.y - Um
            }
          })(this.pointer, Lm.holding), Lm.holding), Tm.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: mm.isHeld((0, Fm.g)("inventoryPrimary"))
          })) : Pm && this.focused && this.hover.sync(Dm, hm, km, ((mm, Hm) => {
            if (!Hm) return {
              clientX: mm.left + mm.width - 10,
              clientY: mm.top + mm.height / 2 - 10
            };
            const Um = nH();
            return {
              clientX: mm.left + mm.width / 2 - Um,
              clientY: mm.top + mm.height / 2 - Um
            }
          })(Pm, Lm.holding), Lm.holding), this.publishState({
            showing: !0,
            kind: Lm.kind,
            holding: Lm.holding,
            slotHasItem: Lm.slotHasItem,
            pressHints: null !== (dm = null === (xm = Lm.press) || void 0 === xm ? void 0 : xm.hints) && void 0 !== dm ? dm : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && XH(this.focusTarget),
            openButtonCloses: VH(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Lm.kind && !(null === (Am = Lm.actionElement) || void 0 === Am || !Am.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(mm) {
          var Hm;
          const Um = (0, am.d)();
          if (!Um) return;
          this.targets.revalidate();
          const dm = this.getTargets().targets;
          this.setFocus(null !== (Hm = FH(Um, dm)) && void 0 !== Hm ? Hm : mm ? BH(Um, dm, (mm => {
            let {
              rect: Hm
            } = mm;
            const dm = Math.max(Hm.left - Um.x, 0, Um.x - (Hm.left + Hm.width)),
              xm = Math.max(Hm.top - Um.y, 0, Um.y - (Hm.top + Hm.height));
            return Math.hypot(dm, xm) <= Math.min(Hm.width, Hm.height) / 2
          })) : null, !1), "cursor" === (0, bm.h)().inventoryNavigation && (this.pointer = {
            x: Um.x,
            y: Um.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const mm = this.lastRealPointer;
          if (!mm || "keyboardMouse" !== Pm.d.get("activeInputDevice")) return;
          const Hm = document.elementFromPoint(mm.x, mm.y);
          Hm && (0, Jm.u)(null, Hm, mm)
        }
        endInteraction(mm) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Hm of this.dpadTimers.values()) Hm.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(mm), this.ring.hide(), this.releasePointer(), this.publishState(jH.b)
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
          if (null === mm || void 0 === mm || !mm.isConnected || !mm.closest(aH)) return null;
          const Hm = mm.getBoundingClientRect();
          return Hm.width > 0 && Hm.height > 0 ? {
            left: Hm.left,
            top: Hm.top,
            width: Hm.width,
            height: Hm.height
          } : null
        }
        ensureFocus() {
          const mm = this.readFocusRect();
          if (mm || this.pointer) return mm;
          const {
            targets: Hm,
            byElement: Um
          } = this.getTargets();
          let dm = null,
            xm = !1;
          if (this.lastRect) dm = BH(im(this.lastRect), Hm);
          else {
            var Am, Dm;
            const mm = ((mm, Hm) => {
                const Um = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Um ? OH(mm.filter((mm => Um.contains(mm.element))), Hm) : null
              })(Hm, (0, gm.d)()),
              Bm = Hm.find((mm => null !== mm.idx && mm.idx === this.reopenSlotIdx)),
              Pm = document.querySelector(eH);
            xm = null !== mm || void 0 !== Bm, dm = null !== (Am = null !== (Dm = null !== mm && void 0 !== mm ? mm : Bm) && void 0 !== Dm ? Dm : Pm && Um.get(Pm)) && void 0 !== Am ? Am : hH(Hm)
          }
          return this.setFocus(dm, xm), this.lastRect
        }
        setFocus(mm) {
          let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          mm && (this.focused = mm.element, this.focusTarget = mm, this.panelMemory.set(mm.panel, mm.element), Hm && mm.scrollContainer && ((mm, Hm) => {
            const Um = mm.getBoundingClientRect(),
              dm = (0, cm.m)(Hm),
              xm = Hm.scrollTop;
            return Um.top < dm.top ? Hm.scrollTop -= dm.top - Um.top : Um.bottom > dm.bottom && (Hm.scrollTop += Um.bottom - dm.bottom), Hm.scrollTop !== xm
          })(mm.element, mm.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, bm.h)().inventoryNavigation) {
              if (this.lastRect) {
                const mm = im(this.lastRect);
                this.pointer = {
                  x: mm.x,
                  y: mm.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const mm = this.lastRect ? im(this.lastRect) : {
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
          this.pointer = null, Tm.hide()
        }
        hoverAtPointer() {
          var mm;
          const Hm = FH(this.pointer, this.getTargets().targets);
          this.focusTarget = Hm, (null === Hm || void 0 === Hm ? void 0 : Hm.element) !== this.focused && (this.focused = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.element) && void 0 !== mm ? mm : null, Hm && (this.panelMemory.set(Hm.panel, Hm.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(mm, Hm) {
          const Um = this.focusTarget,
            dm = Um && (0, bm.h)().cursorMagnetism ? im(PH(Um)) : null;
          this.pointer = Km(this.pointer, {
            stick: mm.leftStick,
            moveDeadzone: (0, bm.h)().moveDeadzone,
            dpad: Hm,
            dtMs: mm.dtMs,
            cursorSpeedPercent: (0, bm.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: dm
            }
          })
        }
        move(mm) {
          this.targets.revalidate();
          const Hm = this.currentTarget();
          Hm && this.setFocus(DH(Hm, this.getTargets().targets, mm))
        }
        step(mm) {
          const Hm = this.pointer;
          if (Hm && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((mm, Hm, Um) => {
            var dm;
            const xm = {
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
            return null !== (dm = DH(xm, Hm, Um)) && void 0 !== dm ? dm : BH(mm, Hm)
          })(Hm, this.getTargets().targets, mm));
          this.move(mm)
        }
        isNavButton(mm) {
          return !gH.some((Hm => (0, Fm.g)(Hm) === mm)) && !(mm === (0, Fm.g)("inventory") && VH())
        }
        handleNavigation(mm, Hm) {
          const Um = (0, bm.h)().inventoryNavigation,
            dm = {
              x: 0,
              y: 0
            };
          let xm = null;
          for (const Pm of km.s) {
            const Am = this.isNavButton(Pm) && mm.isHeld(Pm);
            Am && (dm.x += SH[Pm].x, dm.y += SH[Pm].y), this.dpadTimers.get(Pm).update(Am, Hm) && "cursor" !== Um && (xm ??= Pm)
          }
          const Am = this.stickGate.update(mm.leftStick, (0, bm.h)().moveDeadzone);
          if (xm && (this.step(xm), this.stickGate.lock()), "slot" !== Um) {
            const Hm = ((mm, Hm, Um, dm) => "hybrid" !== mm ? "cursor" === mm : !dm && (Hm || Um))(Um, null !== this.pointer, Am, null !== xm);
            return Hm && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(mm, "cursor" === Um ? dm : {
              x: 0,
              y: 0
            }))
          }
          const Dm = (0, km.i)(mm.leftStick, (0, bm.h)().moveDeadzone),
            Bm = this.stickRepeat.update(Am ? (0, km.$)(Dm) : null, Hm);
          Bm && this.move(Bm)
        }
        applyCategoryPlace() {
          const mm = this.placeAfterCategory;
          if (!mm) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Hm = BH(im(mm.rect), this.getTargets().targets, (Hm => Hm.scrollGroup === mm.scrollGroup));
          this.setFocus(Hm, !1)
        }
        applyFocusRequest() {
          const mm = (0, gm.o)();
          mm && (this.targets.invalidate(), this.setFocus((0, gm.b)(this.getTargets().targets, mm)))
        }
        handlePanels(mm) {
          var Hm, Um, dm;
          const xm = mm.wasPressed((0, Fm.g)("inventoryPanelPrevious")),
            Am = mm.wasPressed((0, Fm.g)("inventoryPanelNext"));
          if (!xm && !Am) return;
          const {
            targets: Dm
          } = this.getTargets(), Bm = (Pm = ((mm, Hm) => {
            const Um = [];
            for (const xm of mm) xm.visible && !Um.includes(xm.panel) && Um.push(xm.panel);
            const dm = mm => {
              const dm = Hm.indexOf(mm);
              return -1 === dm ? Hm.length + Um.indexOf(mm) : dm
            };
            return Um.sort(((mm, Hm) => dm(mm) - dm(Hm)))
          })(Dm, IH), Lm = null !== (Hm = null === (Um = this.focusTarget) || void 0 === Um ? void 0 : Um.panel) && void 0 !== Hm ? Hm : null, hm = Am ? 1 : -1, 0 === Pm.length ? null : Pm[mH(null === Lm ? -1 : Pm.indexOf(Lm), Pm.length, hm)]);
          var Pm, Lm, hm;
          if (null === Bm) return;
          const bm = this.panelMemory.get(Bm),
            am = Dm.filter((mm => mm.panel === Bm)),
            km = null !== (dm = am.find((mm => mm.element === bm && mm.visible))) && void 0 !== dm ? dm : OH(am, (0, gm.d)());
          this.setFocus(km)
        }
        handlePaging(mm, Hm) {
          const Um = (0, Fm.g)("menuPageUp"),
            dm = (0, Fm.g)("menuPageDown"),
            xm = this.pageUpTimer.update(mm.isHeld(Um), Hm),
            Am = this.pageDownTimer.update(mm.isHeld(dm), Hm);
          if (!xm && !Am) return;
          const Dm = Am ? 1 : -1;
          if (!mm.wasPressed(Am ? dm : Um) && this.hasCategories) return;
          if ((mm => {
              const Hm = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Hm.length) return !1;
              const Um = Hm.findIndex((mm => mm.classList.contains("Selected"))),
                dm = Hm[mH(Um, Hm.length, mm)];
              return (0, Jm.s)(dm, (0, Jm.E)(dm)), !0
            })(Dm)) {
            var Bm, Pm;
            this.targets.invalidate();
            const mm = null !== (Bm = null === (Pm = this.focusTarget) || void 0 === Pm ? void 0 : Pm.scrollGroup) && void 0 !== Bm ? Bm : null,
              Hm = this.readFocusRect();
            return void(this.placeAfterCategory = null !== mm && Hm && !this.pointer ? {
              rect: Hm,
              scrollGroup: mm
            } : null)
          }
          const {
            targets: Lm
          } = this.getTargets(), hm = this.currentTarget(), bm = hm && XH(hm) ? hm : Lm.find((mm => XH(mm) && mm.visible));
          if (!bm) return;
          const am = ((mm, Hm, Um, dm) => {
            if (null === mm.scrollGroup) return null;
            const xm = im(mm.rect),
              Am = xm.x,
              Dm = xm.y + ("Down" === Um ? dm : -dm);
            let Bm = null,
              Pm = 1 / 0;
            for (const Lm of Hm) {
              if (Lm.scrollGroup !== mm.scrollGroup || Lm.key === mm.key) continue;
              const Hm = im(Lm.rect);
              if ("Down" === Um ? Hm.y <= xm.y : Hm.y >= xm.y) continue;
              const dm = Math.hypot(Hm.x - Am, Hm.y - Dm);
              dm < Pm && (Bm = Lm, Pm = dm)
            }
            return Bm
          })(bm, Lm, Dm > 0 ? "Down" : "Up", bm.scrollContainer.clientHeight);
          this.setFocus(null !== am && void 0 !== am ? am : bm)
        }
        handleScroll(mm) {
          var Hm, Um, dm, xm, Am, Dm;
          if (!this.scroller.isScrolling(mm.rightStick)) return void this.scroller.reset();
          const {
            targets: Bm
          } = this.getTargets(), Pm = this.pointer, Lm = !Pm && this.focusTarget && XH(this.focusTarget) ? this.focusTarget.scrollContainer : null, Fm = Pm && (null === (Hm = Bm.find((mm => mm.clip && LH(mm.clip, Pm)))) || void 0 === Hm ? void 0 : Hm.scrollContainer), hm = null !== (Um = null !== (dm = null !== (xm = this.scroller.current()) && void 0 !== xm ? xm : Fm) && void 0 !== dm ? dm : Lm) && void 0 !== Um ? Um : null === (Am = Bm.find(XH)) || void 0 === Am ? void 0 : Am.scrollContainer;
          if (!hm || !this.scroller.step(hm, mm.rightStick, mm.dtMs)) return;
          this.targets.scrolled(hm);
          const bm = Pm || (null === (Dm = this.focusTarget) || void 0 === Dm ? void 0 : Dm.scrollContainer) !== hm ? null : this.readFocusRect();
          if (!bm) return;
          const am = (0, cm.m)(hm),
            km = im(bm);
          if (km.y < am.top || km.y > am.bottom) {
            const mm = this.focusTarget.scrollGroup,
              Hm = BH(km, this.getTargets().targets, (Hm => Hm.scrollGroup === mm));
            this.setFocus(Hm, !1)
          }
        }
        focusContext(mm) {
          const {
            kind: Hm,
            idx: Um
          } = this.focused ? KH(this.focused) : {
            kind: null,
            idx: null
          }, dm = this.focused ? pH(this.focused) : null, xm = dm ? (0, uH.d)(dm) : null;
          return {
            kind: Hm,
            idx: Um,
            actionElement: dm,
            press: xm,
            hasPress: null !== xm,
            hasBack: !(null === xm || void 0 === xm || !xm.back),
            holding: mm.isHolding(),
            slotHasItem: null !== Um && mm.hasItemAt(Um)
          }
        }
        handleButtons(mm, Hm, Um) {
          var dm, xm;
          if (!this.activePress || mm.isHeld(this.activePress.button) && (dm = this.activePress.target, xm = this.focused, null !== dm.recipe ? MH(xm).recipe === dm.recipe : xm === dm.element) || this.releasePress(), this.scrollStickClick.update(mm.rightStick, Hm), !this.handleHotbarPick(mm, Um)) {
            for (const [dm, xm] of rH) {
              const Am = (0, Fm.g)(xm);
              if (!mm.wasPressed(Am) || "openButton" === dm && !VH()) continue;
              if ("RS" === Am && !this.scrollStickClick.allowsClick(Hm)) continue;
              const Dm = this.focusContext(Um),
                Bm = Sm(dm, Dm);
              Bm && this.runIntent(Bm, Dm, Am, Um)
            }
            this.handleDrop(mm, Hm, Um)
          }
        }
        handleHotbarPick(mm, Hm) {
          const Um = this.hotbarPick;
          if (!Um) return !1;
          const dm = mm.wasPressed((0, Fm.g)("inventoryPrimary")) || mm.wasPressed((0, Fm.g)("inventoryHotbarSwap"));
          if (!dm && !mm.wasPressed((0, Fm.g)("inventoryClose")) && !Hm.isHolding()) return !(mm.wasPressed((0, Fm.g)("inventory")) && VH());
          const xm = this.focusTarget;
          dm && "hotbar" === (null === xm || void 0 === xm ? void 0 : xm.panel) && null !== xm.idx && xm.idx !== Um.idx && (Hm.swapWithHotbar(xm.idx, Um.idx), this.afterAction()), this.hotbarPick = null;
          const Am = Um.element.isConnected ? this.getTargets().byElement.get(Um.element) : void 0;
          return Am && this.setFocus(Am), !0
        }
        startHotbarPick(mm) {
          var Hm;
          const {
            targets: Um,
            byElement: dm
          } = this.getTargets(), xm = document.querySelector(eH), Am = null !== (Hm = xm && dm.get(xm)) && void 0 !== Hm ? Hm : Um.find((mm => "hotbar" === mm.panel));
          Am && this.focused && (this.hotbarPick = {
            idx: mm,
            element: this.focused
          }, this.setFocus(Am))
        }
        focusKey() {
          return this.focused ? Om(this.focused) : null
        }
        handleDrop(mm, Hm, Um) {
          const dm = (0, Fm.g)("inventoryDrop");
          if (mm.wasPressed(dm)) {
            const mm = (xm = this.focusContext(Um)).holding ? {
              kind: "held"
            } : "slot" === xm.kind && xm.slotHasItem && null !== xm.idx ? {
              kind: "slot",
              idx: xm.idx
            } : null;
            return void(mm && (this.dropFrom(mm, !1, Um), this.dropLatch.press(mm, this.focusKey(), Hm, lm.d[(0, bm.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var xm;
          const Am = this.dropLatch.update(mm.isHeld(dm), this.focusKey(), Hm);
          Am && ((mm, Hm, Um) => "held" === mm.kind ? Hm : !Hm && Um(mm.idx))(Am, Um.isHolding(), Um.hasItemAt) && (this.dropFrom(Am, !0, Um), this.afterAction())
        }
        dropFrom(mm, Hm, Um) {
          "held" === mm.kind ? Um.dropHeld(Hm, this.slotPoint()) : Um.dropSlot(mm.idx, Hm)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (mm => {
            const Hm = im(mm);
            return {
              clientX: Hm.x,
              clientY: Hm.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(mm, Hm, Um, dm) {
          const xm = Hm.idx,
            Am = Hm.actionElement;
          switch (Am && WH.has(mm) && (0, Im.x)(Am), mm) {
            case "slotPrimary":
              dm.primary(xm, this.slotPoint());
              break;
            case "slotSecondary":
              dm.secondary(xm, this.slotPoint());
              break;
            case "slotQuickMove":
              dm.quickMove(xm, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(xm);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Hm.press, "pressPrimary" === mm ? "primary" : "secondary", Um);
              break;
            case "click":
              (0, Jm.s)(Am, (0, Jm.E)(Am));
              break;
            case "openKeyboard":
              (0, Jm.T)(Am) && (0, Jm.P)(Am);
              break;
            case "pressBack":
              Hm.press.back();
              break;
            case "cancel":
              dm.cancel();
              break;
            case "close":
              return this.releasePress(), void dm.close()
          }
          this.afterAction()
        }
        startPress(mm, Hm, Um) {
          this.releasePress(), mm.press(Hm) && (this.activePress = {
            handlers: mm,
            button: Um,
            target: MH(this.focused)
          })
        }
        releasePress() {
          var mm, Hm, Um;
          null === (mm = this.activePress) || void 0 === mm || null === (Hm = (Um = mm.handlers).release) || void 0 === Hm || Hm.call(Um), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(mm) {
          ((mm, Hm) => {
            var Um, dm, xm, Am, Dm, Bm;
            return mm.showing === Hm.showing && mm.kind === Hm.kind && mm.holding === Hm.holding && mm.slotHasItem === Hm.slotHasItem && (null === (Um = mm.pressHints) || void 0 === Um ? void 0 : Um.primary) === (null === (dm = Hm.pressHints) || void 0 === dm ? void 0 : dm.primary) && (null === (xm = mm.pressHints) || void 0 === xm ? void 0 : xm.secondary) === (null === (Am = Hm.pressHints) || void 0 === Am ? void 0 : Am.secondary) && (null === (Dm = mm.pressHints) || void 0 === Dm ? void 0 : Dm.back) === (null === (Bm = Hm.pressHints) || void 0 === Bm ? void 0 : Bm.back) && mm.hasCategories === Hm.hasCategories && mm.hasList === Hm.hasList && mm.openButtonCloses === Hm.openButtonCloses && mm.steppingSlots === Hm.steppingSlots && mm.hotbarPicking === Hm.hotbarPicking && mm.quickMoveToHotbar === Hm.quickMoveToHotbar && mm.dropStackHold === Hm.dropStackHold
          })(mm, this.state) || (this.state = mm, Lm.l.Oh(jH.e, mm))
        }
      },
      wH = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var YH = Um(13564),
      iH = Um(2308),
      mU = Um(483),
      HU = Um(2179),
      UU = Um(1321),
      dU = Um(1336),
      xU = Um(2727),
      AU = Um(5021),
      DU = Um(5e3),
      BU = Um(13026);
    const PU = "[data-pad-secondary]",
      LU = mm => mm instanceof HTMLElement && (0, ym.t)(mm) && !(0, ym.y)(mm),
      FU = mm => {
        const Hm = mm.querySelector(PU);
        if (Hm && LU(Hm)) return Hm;
        for (const xm of null !== (Um = null === (dm = mm.parentElement) || void 0 === dm ? void 0 : dm.children) && void 0 !== Um ? Um : []) {
          var Um, dm;
          if (xm !== mm && xm.matches(PU) && LU(xm)) return xm
        }
        return null
      },
      hU = (mm, Hm, Um, dm) => Math.max(0, Math.max(mm, Um) - Math.min(Hm, dm)),
      bU = (mm, Hm, Um, dm) => Math.max(0, Math.min(Hm, dm) - Math.max(mm, Um)),
      aU = (mm, Hm, Um) => {
        const dm = (mm.left + mm.right) / 2,
          xm = (mm.top + mm.bottom) / 2,
          Am = (Hm.left + Hm.right) / 2,
          Dm = (Hm.top + Hm.bottom) / 2;
        if ("Left" === Um || "Right" === Um) {
          const Bm = "Right" === Um ? 1 : -1;
          return {
            forwardGap: "Right" === Um ? Hm.left - mm.right : mm.left - Hm.right,
            centreForward: (Am - dm) * Bm,
            sidewaysGap: hU(mm.top, mm.bottom, Hm.top, Hm.bottom),
            sidewaysOverlap: bU(mm.top, mm.bottom, Hm.top, Hm.bottom),
            centreSideways: Math.abs(Dm - xm),
            startSideways: Math.abs(Hm.top - mm.top),
            fromSidewaysSize: mm.bottom - mm.top,
            toSidewaysSize: Hm.bottom - Hm.top,
            toLength: Hm.right - Hm.left
          }
        }
        const Bm = "Down" === Um ? 1 : -1;
        return {
          forwardGap: "Down" === Um ? Hm.top - mm.bottom : mm.top - Hm.bottom,
          centreForward: (Dm - xm) * Bm,
          sidewaysGap: hU(mm.left, mm.right, Hm.left, Hm.right),
          sidewaysOverlap: bU(mm.left, mm.right, Hm.left, Hm.right),
          centreSideways: Math.abs(Am - dm),
          startSideways: Math.abs(Hm.left - mm.left),
          fromSidewaysSize: mm.right - mm.left,
          toSidewaysSize: Hm.right - Hm.left,
          toLength: Hm.bottom - Hm.top
        }
      },
      kU = mm => mm.centreForward > .5 && mm.forwardGap >= -mm.toLength / 2,
      RU = mm => {
        const Hm = mm.sidewaysOverlap > 0 ? 0 : 2 * mm.fromSidewaysSize,
          Um = mm.fromSidewaysSize > 1.5 * mm.toSidewaysSize ? mm.startSideways : mm.centreSideways;
        return Math.max(0, mm.forwardGap) + 3 * mm.sidewaysGap + Hm + .1 * Um
      },
      lU = (mm, Hm) => bU(mm.top, mm.bottom, Hm.top, Hm.bottom) > 0 || Hm.bottom - Hm.top > Hm.right - Hm.left,
      IU = (mm, Hm, Um, dm, xm, Am) => {
        const Dm = xm ? sU(mm, Hm, Um, xm) : new Set,
          Bm = MU(mm, Hm, Um, Dm);
        return Bm < 0 && Dm.size > 0 && Am ? NU(mm, Hm, Um, Am) : dm && Bm >= 0 ? pU(mm, Hm, Um, dm, Bm, Dm) : Bm
      },
      NU = (mm, Hm, Um, dm) => {
        const xm = new Set,
          Am = MU(mm, Hm, "Up", xm) >= 0,
          Dm = MU(mm, Hm, "Down", xm) >= 0,
          Bm = new Set;
        return Hm.forEach(((Hm, Um) => {
          const xm = Hm.top + Hm.bottom < mm.top + mm.bottom;
          dm[Um] && !(xm ? Am : Dm) || Bm.add(Um)
        })), MU(mm, Hm, Um, Bm)
      },
      sU = (mm, Hm, Um, dm) => {
        const xm = new Set;
        return "Left" !== Um && "Right" !== Um || Hm.forEach(((Hm, Um) => {
          dm[Um] && bU(mm.top, mm.bottom, Hm.top, Hm.bottom) <= 0 && xm.add(Um)
        })), xm
      },
      pU = (mm, Hm, Um, dm, xm, Am) => {
        const Dm = aU(mm, Hm[xm], Um).forwardGap;
        let Bm = xm,
          Pm = dm[xm],
          Lm = 1 / 0;
        return Hm.forEach(((Hm, Fm) => {
          const hm = dm[Fm];
          if (Am.has(Fm) || hm < Pm || hm === Pm && Bm === xm) return;
          const bm = aU(mm, Hm, Um);
          if (!kU(bm) || bm.forwardGap < 0 || bm.forwardGap >= Dm) return;
          const am = RU(bm);
          (hm > Pm || am < Lm) && (Bm = Fm, Pm = hm, Lm = am)
        })), Bm
      },
      MU = (mm, Hm, Um, dm) => {
        let xm = -1,
          Am = 1 / 0;
        if (Hm.forEach(((Hm, Dm) => {
            const Bm = ((mm, Hm, Um) => {
              const dm = aU(mm, Hm, Um);
              if (!kU(dm)) return null;
              const xm = Math.max(0, dm.forwardGap);
              return dm.sidewaysOverlap <= 0 && dm.sidewaysGap > 2 * (xm + 1) ? null : RU(dm)
            })(mm, Hm, Um);
            null !== Bm && Bm < Am && !dm.has(Dm) && (Am = Bm, xm = Dm)
          })), xm < 0) return -1;
        const Dm = Hm[xm],
          Bm = aU(mm, Dm, Um).forwardGap;
        let Pm = Bm,
          Lm = xm;
        return Hm.forEach(((Hm, Am) => {
          if (Am === xm || dm.has(Am) || !((mm, Hm, Um) => {
              const dm = "Left" === Um || "Right" === Um,
                xm = dm ? bU(mm.top, mm.bottom, Hm.top, Hm.bottom) : bU(mm.left, mm.right, Hm.left, Hm.right),
                Am = dm ? Math.min(mm.bottom - mm.top, Hm.bottom - Hm.top) : Math.min(mm.right - mm.left, Hm.right - Hm.left);
              return xm > 0 && xm >= Am / 2
            })(Hm, Dm, Um)) return;
          const Fm = aU(mm, Hm, Um);
          kU(Fm) && Fm.forwardGap + Fm.toLength <= Bm + 1 && Fm.forwardGap < Pm && (Pm = Fm.forwardGap, Lm = Am)
        })), Lm
      },
      KU = (mm, Hm) => {
        let Um = -1,
          dm = 1 / 0;
        return Hm.forEach(((Hm, xm) => {
          const Am = Math.max(Hm.left - mm.x, 0, mm.x - Hm.right),
            Dm = Math.max(Hm.top - mm.y, 0, mm.y - Hm.bottom),
            Bm = Math.hypot(Am, Dm);
          Bm < dm && (dm = Bm, Um = xm)
        })), Um
      },
      QU = (mm, Hm) => {
        const Um = Math.min(mm.bottom - mm.top, Hm.bottom - Hm.top) / 2;
        return Math.abs(mm.top - Hm.top) > Um ? mm.top - Hm.top : mm.left - Hm.left
      },
      qU = mm => {
        let Hm = -1;
        for (let Um = 0; Um < mm.length; Um++)(Hm < 0 || QU(mm[Um], mm[Hm]) < 0) && (Hm = Um);
        return Hm
      };
    var cU = Um(2321),
      vU = Um(13573),
      XU = Um(13582);
    const tU = mm => {
        if ("death" !== mm || "inGame" !== Pm.d.get("gameState") || "off" === (0, bm.h)().quickChat || null === (0, cU.b)()) return !1;
        const Hm = (0, Fm.g)("chat");
        return Hm !== (0, Fm.g)("menuConfirm") && Hm !== (0, Fm.g)("menuBack")
      },
      jU = new vU.e;
    var ZU = Um(7272),
      CU = Um(13587),
      nU = Um(13592);
    const oU = mm => {
        let Hm = null;
        for (const Um of mm.querySelectorAll("[data-pad-tabs]"))(0, ym.t)(Um) && (!Hm || Number(Um.dataset.padTabs) < Number(Hm.dataset.padTabs)) && (Hm = Um);
        return Hm
      },
      zU = (mm, Hm, Um, dm) => {
        mm.focusWhenFound((() => {
          const xm = mm.pickInitial(Hm);
          if (xm && !Um.has(xm) && (null === dm || void 0 === dm || !dm.contains(xm))) return xm;
          const Am = ((mm, Hm) => {
              const Um = Hm => mm.getEnabledCandidates(Hm).filter((mm => !mm.closest("[data-pad-tabs]")));
              for (const dm of (0, ym.m)(Hm)) {
                const mm = Um(dm);
                if (mm.length > 0) return mm
              }
              return Um(Hm)
            })(mm, Hm).filter((mm => !Um.has(mm))),
            Dm = qU(Am.map((mm => mm.getBoundingClientRect())));
          return Dm >= 0 ? Am[Dm] : null
        }), 3e3)
      },
      JU = (mm, Hm, Um, dm) => {
        var xm;
        const Am = ((mm, Hm) => {
          if (0 === mm.length) return null;
          const Um = mm.findIndex((mm => "true" === mm.dataset.padSelected));
          return Um < 0 ? Hm > 0 ? mm[0] : mm[mm.length - 1] : mm[(Um + Hm + mm.length) % mm.length]
        })([...Um.querySelectorAll("[data-pad-tab]")].filter((mm => (0, ym.t)(mm) && !(0, ym.y)(mm))), dm);
        if (!Am) return;
        const Dm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.getFocused()) && void 0 !== xm ? xm : null,
          Bm = !(null === Dm || void 0 === Dm || !Dm.isConnected) && Um.contains(Dm),
          Pm = mm && !Bm ? new Set(mm.getEnabledCandidates(Hm)) : null;
        (0, Jm.e)(Am), mm && (Pm ? zU(mm, Hm, Pm, Um) : mm.setFocus(Am, {
          byUser: !0
        }))
      },
      uU = mm => {
        var Hm;
        const Um = (0, cm.m)(null !== (Hm = (0, cm.i)(mm, "x")) && void 0 !== Hm ? Hm : mm),
          dm = (0, ym.i)(mm).filter((mm => !(0, ym.y)(mm))),
          xm = dm.filter((mm => (0, cm.s)(mm.getBoundingClientRect(), Um)));
        return (xm.length > 0 ? xm : dm).sort(((mm, Hm) => QU(mm.getBoundingClientRect(), Hm.getBoundingClientRect())))
      },
      TU = (mm, Hm, Um) => {
        const dm = [...Hm.querySelectorAll("[data-pad-row]")].filter(ym.t),
          xm = mm.getFocused(),
          Am = xm ? dm.findIndex((mm => mm.contains(xm))) : -1;
        let Dm = 0,
          Bm = Um > 0 ? 0 : dm.length - 1;
        if (Am >= 0 && xm) Dm = Math.max(0, uU(dm[Am]).indexOf(xm)), Bm = Am + Um;
        else if (xm) {
          const mm = xm.getBoundingClientRect(),
            Hm = dm.map((Hm => {
              const dm = Hm.getBoundingClientRect();
              return Um > 0 ? dm.top >= mm.top : dm.bottom <= mm.bottom
            }));
          Bm = Um > 0 ? Hm.indexOf(!0) : Hm.lastIndexOf(!0)
        }
        for (let Pm = Bm; Pm >= 0 && Pm < dm.length; Pm += Um) {
          const Hm = uU(dm[Pm]);
          if (Hm.length > 0) return void mm.setFocus(Hm[Math.min(Dm, Hm.length - 1)], {
            byUser: !0
          })
        }
      },
      eU = (mm, Hm, Um) => {
        var dm, xm;
        const Am = null !== (dm = null === mm || void 0 === mm ? void 0 : mm.getFocused()) && void 0 !== dm ? dm : null,
          Dm = null !== Am && void 0 !== Am && Am.closest("[data-pad-row]") ? "x" : "y",
          Bm = null !== (xm = Am ? (0, cm.i)(Am, Dm, Hm) : null) && void 0 !== xm ? xm : (0, cm.g)(Hm, Dm);
        if (!Bm) return;
        const Pm = Am ? (0, Jm.E)(Am) : null;
        if ((0, cm.t)(Bm, Dm, Um * ("y" === Dm ? Bm.clientHeight : Bm.clientWidth) * .85), !mm || !Pm) return;
        const Lm = (0, cm.m)(Bm),
          Fm = mm.getEnabledCandidates(Hm).filter((mm => Bm.contains(mm) && (0, cm.s)(mm.getBoundingClientRect(), Lm))),
          hm = KU(Pm, Fm.map((mm => mm.getBoundingClientRect())));
        hm >= 0 && mm.setFocus(Fm[hm], {
          scroll: !1,
          byUser: !0
        })
      };
    let SU = null;
    const rU = (mm, Hm) => {
        var Um, dm;
        const xm = Hm.querySelector("[data-pad-friends-column]"),
          Am = mm.getFocused();
        if (!xm || !Am || !xm.contains(Am)) return !1;
        const Dm = mm.getEnabledCandidates(Hm).filter((mm => !xm.contains(mm))),
          Bm = KU((0, Jm.E)(Am), Dm.map((mm => mm.getBoundingClientRect()))),
          Pm = null === (Um = SU) || void 0 === Um ? void 0 : Um.deref();
        return mm.setFocus(null !== Pm && void 0 !== Pm && Pm.isConnected ? Pm : null !== (dm = Dm[Bm]) && void 0 !== dm ? dm : null, {
          byUser: !0
        }), !0
      },
      gU = mm => {
        const Hm = (0, Fm.g)(mm);
        return (0, km.y)(Hm) || BU.s.some((mm => (0, Fm.g)(mm) === Hm)) ? null : Hm
      },
      yU = (mm, Hm) => {
        const Um = gU(Hm);
        return null !== Um && mm.wasPressed(Um)
      },
      EU = () => ((0, YH.e)(), (0, nU.c)("padMenuShortcut")),
      VU = () => (0, AU.e)(Pm.d.get("gameState"), {
        lobbyLeaderboardInfo: xU.c.get("lobbyLeaderboardInfo"),
        lobbyManage: xU.c.get("lobbyManage")
      }),
      WU = mm => null !== mm.closest(".Dropdown-root") || null !== mm.querySelector(".Dropdown-root.is-open"),
      OU = mm => null !== (0, CU.d)() && "popup" !== mm.layer.kind && !oU(mm.root) && !WU(mm.root),
      fU = (0, Rm.e)(km.V),
      GU = (0, Rm.e)(km.V),
      wU = (mm, Hm, Um) => {
        if (((mm, Hm) => {
            const Um = (0, Fm.g)("chat");
            return tU(Hm) && mm.isHeld(Um) ? "hold" === jU.update(mm.wasPressed(Um), mm.isHeld(Um), performance.now(), lm.d[(0, bm.h)().tapHoldTime].wheelMs) && (hm.c.consumeButton(Um), Lm.l.Oh(XU.j), !0) : (jU.release(), !1)
          })(Hm, Um.layer.kind)) return !0;
        const dm = Um.root;
        for (const [Dm, Bm] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Hm.wasPressed((0, Fm.g)(Dm))) {
            const Hm = WU(dm) ? null : oU(dm);
            if (Hm) JU(mm, dm, Hm, Bm);
            else if (OU(Um)) {
              var xm;
              const Hm = mm ? new Set(mm.getEnabledCandidates(dm)) : null;
              null !== (xm = (0, CU.d)()) && void 0 !== xm && xm(Bm) && mm && Hm && zU(mm, dm, Hm, null)
            } else mm && TU(mm, dm, Bm);
            return !0
          } for (const [Dm, Bm, Pm] of [
            ["menuPageUp", -1, fU],
            ["menuPageDown", 1, GU]
          ]) {
          const Um = (0, Fm.g)(Dm);
          if (Hm.wasPressed(Um) && Pm.reset(), Pm.update(Hm.isHeld(Um), performance.now())) return eU(mm, dm, Bm), !0
        }
        const Am = "popup" === Um.layer.kind;
        if (yU(Hm, "pause")) return Am || (0, HU.q)() && "menu" !== Um.layer.kind || (0, ZU.g)(EU()), !0;
        if (yU(Hm, "leaderboard")) {
          if ("home" === Um.layer.kind)(mm => {
            const Hm = [...mm.querySelectorAll("[data-pad-notifications]")].find(ym.t);
            Hm && (0, Jm.e)(Hm)
          })(dm);
          else if (!Am) {
            const Hm = VU(),
              Um = Hm ? (0, DU.w)() : null,
              xm = mm && Hm && null === Um && (0, dU.s)(UU.d.stack()) ? new Set(mm.getEnabledCandidates(dm)) : null;
            (0, HU.T)(EU(), Hm, Um), mm && xm && zU(mm, dm, xm, null)
          }
          return !0
        }
        return !1
      },
      YU = (mm, Hm, Um) => {
        if (wU(mm, Hm, Um)) return !0;
        const dm = "home" === Um.layer.kind;
        if (Hm.wasPressed((0, Fm.g)("menuSecondary"))) {
          const Hm = mm.getFocused(),
            xm = Hm ? FU(Hm) : null;
          if (xm) return (0, Jm.e)(xm), !0;
          if (dm) {
            const Hm = Um.root.querySelector("[data-pad-search] input");
            return Hm && (0, ym.x)(Hm, Um.root) ? (mm.setFocus(Hm, {
              byUser: !0
            }), (0, Jm.e)(Hm)) : Pm.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!dm || !yU(Hm, "inventory")) && (((mm, Hm) => {
          var Um, dm;
          const xm = Hm.querySelector("[data-pad-friends-column]");
          if (!xm || !(0, ym.t)(xm)) return void(0, HU.R)((0, nU.c)("padMenuShortcut"), mU.q.SOCIAL);
          if (rU(mm, Hm)) return;
          const Am = null !== (Um = null === (dm = xm.querySelector("[data-pad-friends-start]")) || void 0 === dm ? void 0 : dm.getBoundingClientRect().top) && void 0 !== Um ? Um : -1 / 0,
            Dm = mm.getEnabledCandidates(xm),
            Bm = Dm.filter((mm => mm.getBoundingClientRect().top >= Am)),
            Pm = Bm.length > 0 ? Bm : Dm,
            Lm = qU(Pm.map((mm => mm.getBoundingClientRect())));
          mm.setFocus(Lm >= 0 ? Pm[Lm] : null, {
            byUser: !0
          })
        })(mm, Um.root), !0)
      },
      iU = mm => {
        var Hm, Um, dm;
        const xm = (0, Jm.H)(mm);
        if (null !== xm) return xm;
        const Am = (null !== (Hm = null !== (Um = null !== (dm = mm.getAttribute("aria-label")) && void 0 !== dm ? dm : mm.getAttribute("title")) && void 0 !== Um ? Um : mm.textContent) && void 0 !== Hm ? Hm : "").replace(/\s+/g, " ").trim();
        return Am ? `${mm.tagName}:${Am.slice(0,100)}` : null
      };
    class md {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(mm) {
        const Hm = this.history.indexOf(mm);
        if (Hm >= 0) {
          for (const mm of this.history.splice(Hm + 1)) this.remembered.delete(mm);
          return !0
        }
        return this.remembered.delete(mm), this.history.push(mm), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(mm) {
        this.remembered.delete(mm);
        const Hm = this.history.indexOf(mm);
        Hm >= 0 && this.history.splice(Hm, 1)
      }
      remember(mm, Hm, Um, dm) {
        const xm = iU(Hm),
          Am = (0, Jm.H)(Hm),
          Dm = null !== Am && ((mm, Hm) => {
            let Um = 0;
            for (const dm of mm.querySelectorAll("[data-pad-key], [href]"))
              if ((dm.getAttribute("data-pad-key") === Hm || dm.getAttribute("href") === Hm) && (Um++, Um > 1)) return !0;
            return !1
          })(Um, Am) ? Math.max(0, this.twins(dm(), Am).indexOf(Hm)) : 0;
        this.remembered.set(mm, {
          element: new WeakRef(Hm),
          identity: xm,
          ordinal: Dm
        })
      }
      has(mm) {
        return this.remembered.has(mm)
      }
      recall(mm, Hm) {
        var Um, dm;
        const xm = this.remembered.get(mm);
        if (!xm) return null;
        const Am = xm.element.deref();
        if (Am && Hm.includes(Am)) return Am;
        if (null === xm.identity) return null;
        const Dm = this.twins(Hm, xm.identity);
        return null !== (Um = null !== (dm = Dm[xm.ordinal]) && void 0 !== dm ? dm : Dm[0]) && void 0 !== Um ? Um : null
      }
      twins(mm, Hm) {
        return mm.filter((mm => iU(mm) === Hm))
      }
    }
    var Hd = Um(13595);
    const Ud = () => {
        var mm, Hm;
        return null !== (mm = null === (Hm = (0, Hd.e)()) || void 0 === Hm ? void 0 : Hm.root) && void 0 !== mm ? mm : null
      },
      dd = mm => mm ? {
        ...mm,
        root: Ud()
      } : null;
    let xd = null,
      Ad = null,
      Dd = (0, bm.h)().menuNavigation,
      Bd = null;
    const Pd = new Mm;
    let Ld = null;
    Lm.l.subscribe(bm.g, (() => {
      const mm = (0, bm.h)().menuNavigation;
      mm !== Dd && (Dd = mm, xd = null, Ad = null)
    }));
    const Fd = () => {
        var mm;
        return null !== (mm = xd) && void 0 !== mm ? mm : (0, bm.h)().menuNavigation
      },
      hd = mm => {
        if (ld()) {
          if (Bd = dd(mm), "hybrid" === Fd()) return Pd.lock(), void(Ad = Ad ? null : Ud());
          xd = "focus" === Fd() ? "cursor" : "focus"
        }
      },
      bd = () => {
        const mm = Bd;
        return Bd = null, mm
      };
    let kd = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Rd = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Um = kd.root === mm,
          dm = Um ? kd.firstSeenMs : Hm,
          xm = kd.has || Hm - dm > 1e3;
        return (!Um || !xm || Hm - kd.atMs > 250) && (kd = {
          root: mm,
          firstSeenMs: dm,
          atMs: Hm,
          has: (0, ym.q)(mm)
        }), kd.has
      },
      ld = () => {
        const mm = Ud();
        return null !== mm && Rd(mm)
      },
      Id = () => {
        const mm = (0, Hd.e)();
        return Ad && (null === mm || void 0 === mm ? void 0 : mm.root) !== Ad && (Ad = null), (mm => {
          let {
            mode: Hm,
            hasLayer: Um,
            hasCandidates: dm,
            hybridCursorEngaged: xm
          } = mm;
          return Um ? "cursor" !== Hm && dm() ? "hybrid" === Hm && xm ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Fd(),
          hasLayer: null !== mm,
          hasCandidates: () => null !== mm && Rd(mm.root),
          hybridCursorEngaged: null !== Ad
        })
      },
      Nd = () => "hybrid" === Fd() && ld(),
      sd = "pad-focused";
    var pd = Um(7648),
      Md = Um(11131);
    const Kd = "[data-pad-destructive]",
      Qd = `${Kd}, [data-pad-back]`,
      qd = mm => ({
        rect: mm.getBoundingClientRect(),
        destructive: mm.matches(Kd),
        closes: null !== mm.closest("[data-pad-close-button]"),
        unavailable: mm.matches("[data-pad-unavailable]")
      }),
      cd = mm => {
        let {
          destructive: Hm,
          closes: Um,
          unavailable: dm
        } = mm;
        return Hm ? Um ? 2 : 3 : dm ? 1 : 0
      },
      vd = mm => {
        let Hm = -1;
        for (let Um = 0; Um < mm.length; Um++) {
          if (Hm < 0) {
            Hm = Um;
            continue
          }
          const dm = mm[Um],
            xm = mm[Hm];
          cd(dm) === cd(xm) ? QU(dm.rect, xm.rect) < 0 && (Hm = Um) : cd(dm) < cd(xm) && (Hm = Um)
        }
        return Hm
      },
      Xd = "[data-pad-tabs]",
      td = "[data-pad-tab]",
      jd = (mm, Hm) => {
        const Um = mm.querySelector(`${td}[data-pad-selected='true']`);
        return Um && Hm.includes(Um) ? Um : null
      },
      Zd = (mm, Hm) => {
        for (let Um = mm.parentElement; Um && Hm.contains(Um); Um = Um.parentElement)
          for (const Hm of Um.querySelectorAll("[data-pad-tab-panel]"))
            if (!Hm.contains(mm)) return Hm;
        return null
      };
    class Cd {
      constructor() {
        this.contentReturn = null
      }
      redirect(mm, Hm, Um, dm) {
        var xm, Am;
        const Dm = mm.closest(Xd),
          Bm = Hm.closest(Xd);
        var Pm;
        if (Bm && Bm !== Dm) return Dm || (this.contentReturn = new WeakRef(mm)), null !== (Pm = jd(Bm, Um)) && void 0 !== Pm ? Pm : Hm;
        const Lm = Dm && !Bm ? Zd(Dm, dm) : null;
        if (null === Lm || void 0 === Lm || !Lm.contains(Hm)) return Hm;
        const Fm = null === (xm = this.contentReturn) || void 0 === xm ? void 0 : xm.deref();
        return Fm && Lm.contains(Fm) && Um.includes(Fm) ? Fm : null !== (Am = this.pickRegionStart(Lm, (0, cm.i)(Hm, "y", dm), Um)) && void 0 !== Am ? Am : Hm
      }
      findTabContent(mm, Hm, Um) {
        const dm = mm.closest(Xd);
        if (!dm || !mm.matches(td) || dm.contains(Hm)) return null;
        const xm = Zd(dm, Um);
        return null !== xm && void 0 !== xm && xm.contains(Hm) ? xm : null
      }
      pickContentStart(mm, Hm, Um) {
        return this.contentReturn = null, this.pickRegionStart(mm, (0, cm.i)(mm, "y", Um), Hm)
      }
      backToStrip(mm, Hm, Um) {
        if (mm.closest(Xd)) return null;
        const dm = oU(Um);
        for (const Am of Um.querySelectorAll(Xd)) {
          var xm;
          if (Number(Am.dataset.padTabs) <= 1 || Am === dm) continue;
          const Dm = jd(Am, Hm);
          if (Dm && null !== (xm = Zd(Am, Um)) && void 0 !== xm && xm.contains(mm)) return this.contentReturn = new WeakRef(mm), Dm
        }
        return null
      }
      pickRegionStart(mm, Hm, Um) {
        const dm = (0, cm.m)(Hm),
          xm = mm => {
            const Hm = Um.filter((Hm => mm.contains(Hm) && !Hm.closest(Xd) && (0, cm.s)(Hm.getBoundingClientRect(), dm))),
              xm = vd(Hm.map(qd));
            return xm >= 0 ? Hm[xm] : null
          };
        for (const Am of (0, ym.m)(mm)) {
          const mm = xm(Am);
          if (mm) return mm
        }
        for (const Am of mm.querySelectorAll(Xd)) {
          const mm = jd(Am, Um);
          if (mm) return mm
        }
        return xm(mm)
      }
    }
    const nd = "[data-pad-default-focus], .Dropdown-option.is-selected",
      od = ".Dropdown-root.is-open > .Dropdown-menu",
      zd = "[data-pad-no-step-in]",
      Jd = "[data-pad-tabs]",
      ud = "[data-pad-press-area]",
      Td = mm => {
        let Hm = mm;
        for (let Um = 0; Hm && Um <= 4; Um++, Hm = Hm.parentElement) {
          const Um = Hm.querySelector(".CircleInfo");
          if (Um) return Hm === mm || Hm.querySelectorAll(ym.e).length <= 1 ? Um : null;
          if (Hm !== mm && Hm.querySelectorAll(ym.e).length > 1) return null
        }
        return null
      },
      ed = (mm, Hm, Um) => {
        (0, Jm.u)(mm, Hm, Um);
        const dm = null !== mm && void 0 !== mm && mm.isConnected ? Td(mm) : null,
          xm = Td(Hm);
        dm !== xm && (0, Jm.u)(dm, xm, xm ? (0, Jm.E)(xm) : Um, {
          leaveBelow: mm,
          enterBelow: Hm
        })
      },
      Sd = mm => mm.getBoundingClientRect(),
      rd = (mm, Hm, Um) => {
        const dm = new Set(Um);
        for (let xm = mm; xm; xm = xm === Hm ? null : xm.parentElement)
          if (dm.has(xm)) return xm;
        return null
      },
      gd = (mm, Hm) => !mm.root || mm.root === Hm || Hm.matches(od) && mm.root.contains(Hm);
    const yd = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new md, this.tabStripNav = new Cd, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Rm.e)(km.n), this.dpadRepeats = new Map(km.s.map((mm => [mm, (0, Rm.e)(km.v)]))), this.stickRepeat = new km.b((0, Rm.e)(km.Y)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const mm = hm.c.register({
            name: "focus",
            isActive: () => (0, am.j)() && "focus" === Id(),
            onFrame: mm => {
              this.onFrame(mm)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: mm => (0, hm.d)(mm) || mm === (0, Fm.g)("menuConfirm") && (0, Jm.M)((0, am.d)())
          }),
          Hm = (0, Hd.g)((mm => {
            const Hm = (0, Hd.m)(mm);
            null === mm.memoryKey && this.memory.forget(Hm), Hm === this.layerKey && (this.layerKey = null)
          }));
        let Um = -1 / 0;
        const dm = Dm.d.onFrame((mm => {
            (0, am.j)() || mm.timestampMs - Um < 100 || (Um = mm.timestampMs, (0, Hd.e)())
          })),
          xm = mm => {
            mm.isTrusted && mm.target instanceof Element && Dm.d.getActivePad() && this.noteChosenStop(mm.target)
          };
        return document.addEventListener("click", xm, !0), () => {
          mm(), Hm(), dm(), document.removeEventListener("click", xm, !0), this.deactivate()
        }
      }
      noteChosenStop(mm) {
        var Hm, Um;
        const dm = (0, Hd.e)();
        if (!dm || !dm.root.contains(mm)) return;
        const xm = null !== (Hm = null === (Um = mm.closest(".Dropdown-root")) || void 0 === Um ? void 0 : Um.querySelector(".Dropdown-control")) && void 0 !== Hm ? Hm : mm,
          Am = rd(xm, dm.root, this.getEnabledCandidates(dm.root));
        if (!Am) return;
        const Dm = (0, Hd.m)(dm.layer);
        Dm === this.layerKey && dm.root === this.layerRoot || this.beginLayer(dm, Dm), this.wasActive ? this.setFocus(Am, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Am, this.lastFocusedCentre = (0, Jm.E)(Am), this.rememberFocus(Am), this.notify())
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
          this.stickRepeat.reset(), null !== (mm = this.focused) && void 0 !== mm && mm.isConnected && ed(this.focused, null, (0, Jm.E)(this.focused)), this.notify()
        }
      }
      setFocus(mm) {
        var Hm;
        let {
          scroll: Um = !0,
          byUser: dm = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (dm && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), mm === this.focused) return;
        const xm = null !== (Hm = this.focused) && void 0 !== Hm && Hm.isConnected ? this.focused : null;
        if (this.focused = mm, mm) {
          Um && (mm.classList.add(sd), mm.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), dm && ((mm, Hm) => {
            const Um = Hm.closest("[data-pad-friends-column]");
            Um && mm && !Um.contains(mm) && (SU = new WeakRef(mm))
          })(xm, mm);
          const Hm = (0, Jm.E)(mm);
          this.lastFocusedCentre = Hm, this.movedInLayer && this.rememberFocus(mm), ed(xm, mm, Hm), "false" === mm.getAttribute("aria-pressed") && mm.closest("[data-pad-select-on-focus]") && (0, Jm.e)(mm)
        } else xm && ed(xm, null, (0, Jm.E)(xm));
        this.notify()
      }
      rememberFocus(mm) {
        const Hm = this.layerRoot;
        this.layerKey && Hm && this.memory.remember(this.layerKey, mm, Hm, (() => this.getEnabledCandidates(Hm)))
      }
      noteCursorActivation(mm) {
        const Hm = (0, Hd.e)();
        if (!Hm || !Hm.root.contains(mm)) return;
        const Um = this.getEnabledCandidates(Hm.root),
          dm = new Set(Um);
        let xm = mm;
        for (; xm && !dm.has(xm);) xm = xm === Hm.root ? null : xm.parentElement;
        if (!(xm instanceof HTMLElement)) return;
        const Am = (0, Hd.m)(Hm.layer);
        this.memory.enter(Am), this.memory.remember(Am, xm, Hm.root, (() => Um))
      }
      notePageEnteredByCursor(mm) {
        return this.memory.enter(mm)
      }
      recallStop(mm, Hm) {
        return this.findRemembered(mm, Hm)
      }
      focusWhenFound(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: mm,
          untilMs: performance.now() + Hm,
          holdWhile: Um
        }
      }
      getEnabledCandidates(mm) {
        return (0, ym.i)(mm).filter((mm => !(0, ym.y)(mm)))
      }
      onFrame(mm) {
        var Hm;
        const Um = (0, Hd.e)();
        if (!Um) return;
        const dm = null !== (Hm = this.findOpenDropdown(Um)) && void 0 !== Hm ? Hm : Um,
          xm = performance.now(),
          Am = (0, Hd.m)(dm.layer);
        if (Am !== this.layerKey || dm.root !== this.layerRoot) {
          const Hm = this.focused;
          if (null !== this.layerKey && dm.root === this.layerRoot && Hm && (0, ym.x)(Hm, dm.root)) this.continueLayer(Am, Hm), this.wasActive || this.resume(dm.root, xm);
          else {
            const Hm = !this.wasActive && !mm.wokeDevice,
              Dm = "death" === this.layerKind || Hm,
              Bm = this.enterLayer(dm, Am);
            "popup" !== dm.layer.kind || dm !== Um || Bm ? "menu" === dm.layer.kind && Dm && "inGame" === Pm.d.get("gameState") && !(0, YH.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = xm + pd.e) : (this.pressGuardExtends = Hm, this.pressGuardUntilMs = xm + (Hm ? pd.e : Dm ? 500 : 250))
          }
        } else this.wasActive || this.resume(dm.root, xm);
        if (this.layerKind = dm.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), mm.wokeDevice && this.focusPointedStop(dm.root), this.validateFocus(dm, xm), xm < this.pressGuardUntilMs && this.pressGuardExtends && (mm.wasPressed((0, Fm.g)("menuConfirm")) || mm.wasPressed((0, Fm.g)("menuBack"))) && (this.pressGuardUntilMs = xm + pd.e), xm >= this.pressGuardUntilMs && this.handleButtons(mm, dm)) return;
        const Dm = "hybrid" === Fd();
        if (Dm && (mm => {
            const Hm = Ud();
            return Hm !== Ld && (Ld = Hm, Pd.lock()), Pd.update(mm, (0, bm.h)().moveDeadzone)
          })(mm.leftStick)) return Bm = this.getHandoff(), Bd = dd(Bm), Ad = Ud(), void hm.c.handOffHeldInput();
        var Bm;
        this.handleDirections(mm, dm, xm, !Dm), this.handleScroll(mm, dm)
      }
      findOpenDropdown(mm) {
        const Hm = mm.root.querySelector(od);
        if (!Hm || !(0, ym.t)(Hm)) return null;
        let Um = this.dropdownLayers.get(Hm);
        return Um || (this.dropdownLayerCounter++, Um = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: mm.layer.kind,
          getRoot: () => Hm,
          close: () => {
            (0, Jm.p)(Hm)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Hm, Um)), {
          layer: Um,
          root: Hm,
          order: mm.order
        }
      }
      focusPointedStop(mm) {
        const Hm = (0, am.d)(),
          Um = Hm ? document.elementFromPoint(Hm.x, Hm.y) : null;
        if (!Um || !mm.contains(Um)) return;
        const dm = rd(Um, mm, this.getEnabledCandidates(mm));
        dm && this.setFocus(dm, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(mm, Hm) {
        const Um = this.beginLayer(mm, Hm),
          dm = bd();
        return dm && gd(dm, mm.root) ? (this.takeOver(mm.root, dm, this.enteredLayerAtMs), Um) : (this.restoreLayerFocus(mm.root, Um), Um)
      }
      beginLayer(mm, Hm) {
        return this.layerKey = Hm, this.layerRoot = mm.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Hm)
      }
      restoreLayerFocus(mm, Hm) {
        const Um = Hm && this.layerKey ? this.findRemembered(mm, this.layerKey) : null;
        this.restoredFromMemory = null !== Um, this.setFocus(null !== Um && void 0 !== Um ? Um : this.pickInitial(mm, {
          waitForContent: !0
        }))
      }
      continueLayer(mm, Hm) {
        this.layerKey = mm;
        const Um = this.memory.enter(mm);
        this.restoreOnFocusLoss = Um, this.movedInLayer && !Um && this.rememberFocus(Hm)
      }
      resume(mm, Hm) {
        var Um;
        const dm = bd();
        dm && gd(dm, mm) ? this.takeOver(mm, dm, Hm) : null !== (Um = this.focused) && void 0 !== Um && Um.isConnected && ed(null, this.focused, (0, Jm.E)(this.focused))
      }
      pickPreferred(mm) {
        var Hm;
        return null !== (Hm = this.layerKey ? this.findRemembered(mm, this.layerKey) : null) && void 0 !== Hm ? Hm : this.pickInitial(mm, {
          waitForContent: !0
        })
      }
      findRemembered(mm, Hm) {
        return this.memory.has(Hm) ? this.memory.recall(Hm, this.getEnabledCandidates(mm)) : null
      }
      getHandoff() {
        var mm, Hm, Um;
        const dm = null !== (mm = this.focused) && void 0 !== mm && mm.isConnected ? this.focused : null,
          xm = null !== (Hm = this.layerRoot) && void 0 !== Hm && Hm.isConnected ? this.layerRoot : null;
        return {
          point: dm ? (0, Jm.E)(dm) : null !== (Um = this.lastFocusedCentre) && void 0 !== Um ? Um : this.getLayerStartPoint(xm),
          element: dm,
          direction: null
        }
      }
      getLayerStartPoint(mm) {
        if (!mm) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Hm = this.pickInitial(mm, {
          includeDisabled: !0
        });
        return (0, Jm.E)(null !== Hm && void 0 !== Hm ? Hm : mm)
      }
      takeOver(mm, Hm, Um) {
        const {
          element: dm,
          direction: xm,
          point: Am
        } = Hm, Dm = dm instanceof HTMLElement && (0, ym.x)(dm, mm) ? dm : null;
        if (!xm) {
          const Hm = this.focused;
          return Dm ? this.setFocus(Dm, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(mm, Am), void(this.focused && this.focused === Hm && this.focused.isConnected && ed(null, this.focused, (0, Jm.E)(this.focused)))
        }
        if (this.dpadRepeats.get(xm).update(!0, Um), Dm) return this.setFocus(Dm, {
          scroll: !1,
          byUser: !0
        }), void this.move(mm, xm, Um, !0);
        const Bm = this.getEnabledCandidates(mm),
          Pm = Bm.map(Sd),
          Lm = IU(new DOMRect(Am.x, Am.y, 0, 0), Pm, xm),
          Fm = Lm >= 0 ? Lm : KU(Am, Pm);
        this.setFocus(Fm >= 0 ? Bm[Fm] : this.pickInitial(mm), {
          byUser: !0
        })
      }
      focusNearest(mm, Hm) {
        const Um = this.getEnabledCandidates(mm),
          dm = KU(Hm, Um.map(Sd));
        this.setFocus(dm >= 0 ? Um[dm] : this.pickInitial(mm), {
          byUser: !0
        })
      }
      pickDefault(mm) {
        let {
          includeDisabled: Hm = !1,
          exclude: Um = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const dm = [...mm.querySelectorAll(nd)].filter((dm => (null === Um || void 0 === Um || !Um.has(dm)) && (Hm ? (0, ym.A)(dm, mm) : (0, ym.x)(dm, mm)))),
          xm = vd(dm.map(qd));
        return xm >= 0 ? dm[xm] : null
      }
      pickNewAreaStart(mm, Hm) {
        const Um = [...mm.querySelectorAll(ud)].filter(ym.t);
        for (const dm of [...(0, ym.m)(mm), ...Um]) {
          if (Hm.has(dm)) continue;
          const mm = this.getEnabledCandidates(dm),
            Um = vd(mm.map(qd));
          if (Um >= 0) return mm[Um]
        }
        return null
      }
      pickInitial(mm) {
        let {
          includeDisabled: Hm = !1,
          waitForContent: Um = !1,
          enteredAtMs: dm = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xm = this.pickDefault(mm, {
          includeDisabled: Hm
        });
        if (xm) return xm;
        const Am = mm => Hm ? (0, ym.i)(mm) : this.getEnabledCandidates(mm);
        let Dm = [];
        for (const bm of (0, ym.m)(mm))
          if (Dm = Am(bm), Dm.length > 0) break;
        if (0 === Dm.length) {
          if (Um && performance.now() - dm < 1e4 && (0, ym.r)(mm)) return null;
          Dm = Am(mm)
        }
        const Bm = Dm.map(Sd),
          Pm = (0, cm.m)(null),
          Lm = Dm.filter(((mm, Hm) => (0, cm.s)(Bm[Hm], Pm))),
          Fm = Lm.length > 0 ? Lm : Dm,
          hm = vd(Fm.map(qd));
        return hm >= 0 ? Fm[hm] : null
      }
      validateFocus(mm, Hm) {
        if (this.pendingFocus) {
          var Um, dm;
          const xm = this.pendingFocus.find();
          if (xm && (0, ym.x)(xm, mm.root)) return this.pendingFocus = null, void this.setFocus(xm, {
            byUser: !0
          });
          Hm > this.pendingFocus.untilMs && (null === (Um = (dm = this.pendingFocus).holdWhile) || void 0 === Um || !Um.call(dm)) && (this.pendingFocus = null)
        }
        const xm = this.focused,
          Am = !!xm && (0, ym.x)(xm, mm.root);
        if (!(!Am && xm && xm === this.lastActivated && Hm - this.lastActivatedAtMs < 5e3 && mm.root.contains(xm) && (0, ym.t)(xm) && (0, ym.y)(xm))) {
          if (!Am && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Hm, void this.restoreLayerFocus(mm.root, !0);
          if ((!Am || !this.movedInLayer && !this.scrolledInLayer) && !(Hm - this.lastRefocusCheckMs < (Am ? 200 : 50)))
            if (this.lastRefocusCheckMs = Hm, Am) {
              const Um = Hm - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(mm.root) : null,
                dm = null !== Um && void 0 !== Um ? Um : this.restoredFromMemory ? null : this.pickDefault(mm.root);
              dm && dm !== xm && this.setFocus(dm)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Hm = this.pendingFocus;
                return this.focusNearest(mm.root, this.lastFocusedCentre), void(this.pendingFocus = Hm)
              }
              this.setFocus(this.pickPreferred(mm.root))
            }
        }
      }
      handleButtons(mm, Hm) {
        if (mm.wasPressed((0, Fm.g)("menuToggleCursor"))) return hd(this.getHandoff()), !0;
        if (mm.wasPressed((0, Fm.g)("menuBack"))) {
          const mm = (0, Jm.p)(Hm.root);
          return mm ? this.setFocus(mm, {
            byUser: !0
          }) : rU(this, Hm.root) || ((0, Jm.i)(Hm.root) ? this.returnToOpener(Hm.root) : this.backToStrip(Hm.root) || (0, Hd.d)()), !0
        }
        const Um = (0, Fm.g)("menuConfirm");
        var dm, xm, Am;
        mm.wasPressed(Um) && (this.confirmPressedOn = null !== (dm = this.focused) && void 0 !== dm && dm.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (xm = null === (Am = this.focused) || void 0 === Am ? void 0 : Am.getAttribute("data-pad-repeat")) && void 0 !== xm ? xm : null, this.confirmRepeated = mm.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (mm.wasReleased(Um)) {
          const mm = this.confirmPressedOn;
          if (this.confirmPressedOn = null, mm && !this.confirmRepeated && mm === this.focused && mm.isConnected && !(0, ym.y)(mm)) {
            const Um = mm.matches("[data-pad-tab]") ? mm.closest(Jd) : null;
            Um ? this.enterTab(mm, Um, Hm.root, performance.now()) : this.activate(mm)
          }
          return !0
        }
        return this.repeatConfirm(mm, Um), YU(this, mm, Hm)
      }
      repeatConfirm(mm, Hm) {
        const Um = this.confirmPressedOn;
        Um && null !== this.confirmRepeatKey && mm.isHeld(Hm) && (Um === this.focused && Um.isConnected && !(0, ym.y)(Um) && Um.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Um.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, iH.i)((() => {
          this.activate(Um)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(mm) {
        const Hm = this.focused;
        if (!(0, bm.h)().menuBackToCategories) return !1;
        const Um = null !== Hm && void 0 !== Hm && Hm.isConnected ? this.tabStripNav.backToStrip(Hm, this.getEnabledCandidates(mm), mm) : null;
        return Um && this.setFocus(Um, {
          byUser: !0
        }), null !== Um
      }
      returnToOpener(mm) {
        const Hm = this.lastActivatedKey;
        Hm && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Um;
          return null !== (Um = this.getEnabledCandidates(mm).find((mm => (0, Jm.H)(mm) === Hm))) && void 0 !== Um ? Um : null
        })))
      }
      activate(mm) {
        var Hm;
        if ((0, Md.d)(mm) || (0, Jm.J)(mm)) return;
        this.lastActivatedKey = null !== (Hm = (0, Jm.H)(mm)) && void 0 !== Hm ? Hm : this.lastActivatedKey, this.lastActivated = mm, this.lastActivatedAtMs = performance.now(), this.rememberFocus(mm);
        const Um = this.layerRoot;
        if (Um) {
          const Hm = new Set(Um.querySelectorAll(nd)),
            dm = new Set(Um.querySelectorAll(`[data-pad-initial-area], ${ud}`)),
            xm = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var xm;
            return (0, ym.x)(mm, Um) ? null : null !== (xm = this.pickDefault(Um, {
              exclude: Hm
            })) && void 0 !== xm ? xm : this.pickNewAreaStart(Um, dm)
          }), 5e3, (() => mm.isConnected && (0, ym.y)(mm) && performance.now() - xm < 6e4))
        }(0, Jm.e)(mm), (0, Jm.l)(mm)
      }
      handleDirections(mm, Hm, Um, dm) {
        const xm = tU(Hm.layer.kind) ? (0, Fm.g)("chat") : null;
        for (const Bm of km.s) {
          this.dpadRepeats.get(Bm).update(mm.isHeld(Bm), Um) && (Bm !== xm || mm.wasPressed(Bm)) && this.move(Hm.root, Bm, Um, !0)
        }
        const Am = dm ? (0, km.i)(mm.leftStick, (0, bm.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Dm = this.stickRepeat.update((0, km.$)(Am), Um);
        if (Dm && this.move(Hm.root, Dm, Um, !0), this.retryMove && Um >= this.retryMove.atMs) {
          const {
            direction: mm
          } = this.retryMove;
          this.retryMove = null, this.move(Hm.root, mm, Um, !1)
        }
      }
      move(mm, Hm, Um, dm) {
        var xm;
        let Am = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (xm = this.tabOpenWait) || void 0 === xm ? void 0 : xm.wait) && Hm === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Dm = this.focused;
        if (!Dm || !Dm.isConnected) {
          const Hm = this.pickInitial(mm);
          return void(Hm && this.setFocus(Hm, {
            byUser: !0
          }))
        }
        const Bm = "Left" === Hm || "Right" === Hm,
          Pm = Bm ? (0, Md.d)(Dm) : null;
        if (Pm) return void Pm.adjust("Left" === Hm ? -1 : 1);
        const Lm = mm => null !== mm.closest("[data-pad-friends-column]"),
          Fm = Lm(Dm),
          hm = Sd(Dm),
          bm = Bm || Dm.closest(Jd) ? null : (mm => {
            const Hm = new Map;
            return Um => {
              const dm = Um.closest(Jd);
              if (!dm) return !1;
              let xm = Hm.get(dm);
              if (void 0 === xm) {
                const Um = Sd(dm);
                xm = lU(mm, Um) && (Um.right <= mm.left || Um.left >= mm.right), Hm.set(dm, xm)
              }
              return xm
            }
          })(hm),
          am = null !== Dm.closest(zd),
          km = this.getEnabledCandidates(mm).filter((mm => mm !== Dm && (Bm || Lm(mm) === Fm) && !(null !== bm && void 0 !== bm && bm(mm)) && (am || !mm.closest(zd)))),
          Rm = km.map(Sd),
          lm = (0, cm.i)(Dm, "y", mm),
          Im = (0, cm.m)(lm);
        if (!Am && !(0, cm.s)(hm, Im)) {
          const mm = km.filter(((mm, Hm) => (0, cm.s)(Rm[Hm], Im)));
          if (mm.length > 0) {
            const Hm = {
              x: Im.left + Im.width / 2,
              y: Im.top + Im.height / 2
            };
            return void this.setFocus(mm[KU(Hm, mm.map(Sd))], {
              byUser: !0
            })
          }
        }
        const Nm = Bm ? ((mm, Hm, Um) => {
            const dm = Sd(mm),
              xm = mm.closest(Jd),
              Am = xm ? Sd(xm) : null;
            return Hm.map(((Hm, Dm) => {
              const Bm = Um[Dm];
              if (Bm.bottom > dm.top && Bm.top < dm.bottom) return !0;
              const Pm = Hm.closest(Jd);
              if (xm && Am) return Pm !== xm && (null !== Pm || Bm.bottom <= Am.top || Bm.top >= Am.bottom);
              if (Pm) return !lU(dm, Sd(Pm));
              let Lm = mm;
              for (let Um = mm.parentElement; Um && !Um.contains(Hm); Um = Um.parentElement) Lm = Um;
              const Fm = Sd(Lm);
              return Bm.right > Fm.left && Bm.left < Fm.right
            }))
          })(Dm, km, Rm) : void 0,
          sm = Bm && !Dm.closest(Jd) ? (mm => mm.map((mm => !mm.closest(Qd))))(km) : void 0,
          pm = ((mm, Hm) => {
            const Um = [];
            for (let xm = mm; xm; xm = xm.parentElement) Um.push(xm);
            const dm = new Map;
            return Um.forEach(((mm, Hm) => {
              dm.set(mm, Um.length - 1 - Hm)
            })), Hm.map((mm => {
              for (let Hm = mm; Hm; Hm = Hm.parentElement) {
                const mm = dm.get(Hm);
                if (void 0 !== mm) return mm
              }
              return -1
            }))
          })(Dm, km),
          Mm = Bm ? "x" : "y",
          Km = (0, cm.i)(Dm, Mm, mm);
        let Qm = IU(hm, Rm, Hm, pm, Nm, sm);
        if (Qm >= 0 && Km && !Km.contains(km[Qm])) {
          const mm = km.flatMap(((mm, Hm) => Km.contains(mm) ? [Hm] : [])),
            Um = Hm => Hm && mm.map((mm => Hm[mm])),
            dm = IU(hm, mm.map((mm => Rm[mm])), Hm, mm.map((mm => pm[mm])), Um(Nm), Um(sm));
          Qm = dm >= 0 ? mm[dm] : Qm
        }
        if (Qm >= 0) return void this.moveTo(Dm, km[Qm], km, mm, Hm, Am);
        if (!dm) return;
        const qm = "Right" === Hm || "Down" === Hm ? 1 : -1;
        if (Km && (0, cm.e)(Km, Mm, qm)) {
          const mm = "y" === Mm ? Km.clientHeight : Km.clientWidth;
          (0, cm.t)(Km, Mm, qm * mm * .5), this.retryMove = {
            direction: Hm,
            atMs: Um + 80
          }
        }
      }
      moveTo(mm, Hm, Um, dm, xm, Am) {
        const Dm = this.tabStripNav.findTabContent(mm, Hm, dm);
        Dm && "true" !== mm.dataset.padSelected ? this.openTab(mm, Dm, dm, xm) : Am && !Dm || this.setFocus(this.tabStripNav.redirect(mm, Hm, Um, dm), {
          byUser: !0
        })
      }
      openTab(mm, Hm, Um, dm) {
        (0, Jm.e)(mm), this.focusWhenFound((() => "true" !== mm.dataset.padSelected ? null : this.tabStripNav.pickContentStart(Hm, this.getEnabledCandidates(Um), Um)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: dm
        }
      }
      enterTab(mm, Hm, Um, dm) {
        this.move(Um, (mm => {
          const Hm = [...mm.querySelectorAll(td)].filter((Hm => Hm.closest(Xd) === mm));
          if (Hm.length >= 2) {
            const mm = Hm[0].getBoundingClientRect(),
              Um = Hm[1].getBoundingClientRect();
            return Math.abs(Um.top - mm.top) > Math.abs(Um.left - mm.left) ? "Right" : "Down"
          }
          const Um = mm.getBoundingClientRect();
          return Um.height > Um.width ? "Right" : "Down"
        })(Hm), dm, !1, !0), this.focused !== mm || this.pendingFocus || this.activate(mm)
      }
      handleScroll(mm, Hm) {
        const Um = (0, km.i)(mm.rightStick, .2);
        if (0 === Um.x && 0 === Um.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const dm = mm.dtMs / 1e3;
        for (const Am of ["x", "y"]) {
          var xm;
          const mm = Um[Am];
          if (0 === mm) continue;
          const Dm = null !== (xm = (0, cm.i)(this.focused, Am, Hm.root)) && void 0 !== xm ? xm : (0, cm.g)(Hm.root, Am);
          if (!Dm) continue;
          const Bm = Math.sign(mm) * mm * mm * 1500 * dm + this.scrollRemainder[Am],
            Pm = Math.trunc(Bm);
          this.scrollRemainder[Am] = Bm - Pm, 0 !== Pm && ((0, cm.t)(Dm, Am, Pm), this.scrolledInLayer = !0)
        }
      }
    };
    var Ed = Um(13077);
    var Vd = Um(13597),
      Wd = Um(13600);
    const Od = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      fd = {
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
          ...Od,
          minIntervalMs: 1e3
        },
        preview: {
          ...Od,
          minIntervalMs: 0
        }
      };
    const Gd = new class {
        constructor(mm) {
          this.deps = mm, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = mm => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", mm))
          }
        }
        play(mm, Hm) {
          const Um = fd[mm];
          if (!this.deps.isVibrationOn() || Um.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const dm = this.lastPlayedMs[mm];
          if (void 0 !== dm && Hm - dm < Um.minIntervalMs) return !1;
          const xm = this.deps.getActuator();
          if (!xm) return !1;
          this.lastPlayedMs[mm] = Hm;
          const {
            duration: Am,
            strongMagnitude: Dm,
            weakMagnitude: Bm
          } = Um;
          try {
            xm.playEffect("dual-rumble", {
              duration: Am,
              strongMagnitude: Dm,
              weakMagnitude: Bm
            }).catch(this.logFailure)
          } catch (Pm) {
            this.logFailure(Pm)
          }
          return !0
        }
      }({
        getActuator: () => (mm => {
          const Hm = null === mm || void 0 === mm ? void 0 : mm.vibrationActuator;
          return "function" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.playEffect) ? Hm : null
        })(Dm.d.getActiveGamepad()),
        isVibrationOn: () => (0, bm.h)().vibration,
        isPadInUse: am.j
      }),
      wd = mm => {
        Gd.play(mm, performance.now())
      };
    var Yd = Um(13081),
      mx = Um(6337),
      Hx = Um(801),
      Ux = Um(25),
      dx = Um(1197);
    class xx {
      constructor(mm) {
        this.deps = mm
      }
      check() {
        let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Hm = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Hm) return "skipped";
        const Um = mm ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Um || this.deps.readReportedVisitId() === Um ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Um), this.deps.report(Hm, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const Ax = "controllerUsageReportedVisit";
    var Dx = Um(1814),
      Bx = Um(2438),
      Px = Um(1934),
      Lx = Um(1511);
    const Fx = mm => ({
        translationKey: `controller:${mm}`
      }),
      hx = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: Fx("padButtonView"),
        Menu: Fx("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: Fx("padButtonDpadUp"),
        Down: Fx("padButtonDpadDown"),
        Left: Fx("padButtonDpadLeft"),
        Right: Fx("padButtonDpadRight"),
        Home: Fx("padButtonHome"),
        LeftStick: Fx("padButtonLeftStick"),
        RightStick: Fx("padButtonRightStick")
      },
      bx = {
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
          View: Fx("padButtonCreate"),
          Menu: Fx("padButtonOptions")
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
      ax = (mm, Hm) => {
        var Um;
        const dm = null !== (Um = bx[mm][Hm]) && void 0 !== Um ? Um : hx[Hm];
        return "string" === typeof dm ? dm : (0, xm.F)(Lx.f.get().getCurrentLanguageCode(), dm.translationKey)
      },
      kx = mm => {
        let {
          glyph: Hm,
          family: Um,
          className: dm
        } = mm;
        const xm = (0, am.C)(),
          Am = null !== Um && void 0 !== Um ? Um : xm,
          Dm = (0, Yd.g)(Am, Hm);
        return (0, Zm.jsx)("span", {
          className: jm()("ControllerGlyph", dm),
          role: "img",
          "aria-label": ax(Am, Hm),
          style: {
            "--pad-glyph-mask": `url(${Dm})`,
            "--pad-glyph-aspect": (0, Yd.c)(Am, Hm)
          }
        })
      };
    var Rx = Um(2660);
    const lx = mm => {
      let {
        action: Hm
      } = mm;
      const {
        t: Um
      } = (0, xm.I)();
      switch (Hm.kind) {
        case "reload":
          return (0, Zm.jsx)("span", {
            children: Um("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Zm.jsx)(Rx.d, {
            text: Hm.description ? [{
              icon: Hm.icon
            }, ` ${Hm.description}`] : [{
              icon: Hm.icon
            }]
          });
        case "touchButton":
          return (0, Zm.jsx)(Rx.d, {
            text: Hm.label
          })
      }
    };
    var Ix = Um(13606);
    const Nx = mm => {
      let {
        hold: Hm
      } = mm;
      return (0, Zm.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Hm.holdMs}ms`
        },
        children: (0, Zm.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Hm.id)
    };
    var sx = Um(13623),
      px = Um(13627),
      Mx = Um(13635),
      Kx = Um(13615);
    const Qx = () => {
        const {
          gameState: mm
        } = (0, Pm.l)(["gameState"]), Hm = (0, am.B)(), [dm, xm] = (0, Xm.useState)(!1), [Am, Dm] = (0, Xm.useState)(!1);
        return (0, Xm.useEffect)((() => {
          "inGame" === mm && xm(!0)
        }), [mm]), (0, Xm.useEffect)((() => {
          if (!dm) return;
          let mm = null,
            Hm = !1;
          return Promise.all([Um.e(102), Um.e(122), Um.e(347), Um.e(348), Um.e(111), Um.e(124), Um.e(331)]).then((() => Um(44725))).then((mm => mm.startWasmPadGameplay)).then((Um => {
            Hm || (mm = Um())
          })).catch((mm => {
            console.error("Pad gameplay failed to load", mm), Hm || Dm(!0)
          })), () => {
            var Um;
            Hm = !0, null === (Um = mm) || void 0 === Um || Um()
          }
        }), [dm]), (0, Xm.useEffect)((() => {
          Am && Hm && (Dm(!1), Dx.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((mm => {
            !0 === mm && (0, Bx.reloadBloxd)()
          })))
        }), [Am, Hm]), (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)(qx, {}), (0, Zm.jsx)(cx, {}), (0, Zm.jsx)(vx, {})]
        })
      },
      qx = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, am.B)(), {
          gameState: Um,
          isUiHidden: dm
        } = (0, Pm.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: Am
        } = (0, bm.o)(), Dm = (0, Ix.g)(), Bm = (0, Ix.h)(), [Lm, hm] = (0, Xm.useState)(Mx.d);
        return (0, Px.e)(Kx.i, hm), !Hm || Am || dm || "inGame" !== Um || !Dm && !Lm ? null : (0, Zm.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Dm && (0, Zm.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Zm.jsx)(kx, {
              glyph: (0, Fm.g)("actionButton")
            }), (0, Zm.jsx)(lx, {
              action: Dm
            }), Bm && (0, Zm.jsx)("span", {
              className: "PadActionHintMore",
              children: mm("controller:gameplayActionWheelHint")
            })]
          }), Lm && (0, Zm.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Zm.jsx)(kx, {
              glyph: (0, Fm.g)("pickBlock")
            }), (0, Zm.jsx)("span", {
              children: mm("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      cx = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, am.B)(), {
          gameState: Um,
          isUiHidden: dm
        } = (0, Pm.l)(["gameState", "isUiHidden"]), [Am, Dm] = (0, Xm.useState)(sx.e);
        return (0, Px.e)(Kx.f, Dm), Hm && !dm && "inGame" === Um && Am ? (0, Zm.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Zm.jsx)("span", {
            children: mm("controller:gameplayDropStack")
          }), (0, Zm.jsx)(Nx, {
            hold: Am
          })]
        }) : null
      },
      vx = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, am.B)(), {
          gameState: Um,
          isUiHidden: dm
        } = (0, Pm.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: Am
        } = (0, bm.o)(), [Dm, Bm] = (0, Xm.useState)(px.d);
        return (0, Px.e)(Kx.e, Bm), Hm && !dm && "inGame" === Um && Dm ? (0, Zm.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Am && (0, Zm.jsx)(kx, {
            glyph: (0, Fm.g)("attack")
          }), (0, Zm.jsx)("span", {
            children: mm("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Xx = Um(13639),
      tx = Um(4965),
      jx = Um(13055);
    const Zx = mm => mm && !(0, Xx.d)(xU.c.get("shopInfo")),
      Cx = () => {
        const mm = "inGame" === (0, Pm.l)(["gameState"]).gameState;
        return (0, tx.l)("shopInfo", (() => {
          (0, jx.e)(Zx(mm))
        })), (0, Xm.useEffect)((() => {
          (0, jx.e)(Zx(mm))
        }), [mm]), null
      },
      nx = () => {
        const {
          t: mm
        } = (0, xm.I)(), {
          hideButtonHints: Hm
        } = (0, bm.o)();
        (0, am.C)();
        const Um = (0, jH.j)();
        return (0, Xm.useEffect)((() => (() => {
          const mm = hm.c.register({
              name: "inventory",
              isActive: GH.isActive,
              onFrame: GH.onFrame,
              onDeactivate: GH.onDeactivate,
              wakePressActs: GH.wakePressActs
            }),
            Hm = mm => {
              GH.noteRealPointer(mm), GH.shouldBlockRealPointer(mm) && mm.stopPropagation()
            };
          for (const Dm of wH) window.addEventListener(Dm, Hm, !0);
          const Um = (0, gm.j)((() => {
              "inventory" !== hm.c.getActiveConsumerName() && GH.forgetSurface()
            })),
            dm = mm => {
              const Hm = mm.target;
              (0, am.j)() && (0, em.h)(Hm) && Hm.closest(aH) && (0, gm.h)() && (0, gm.m)(Hm)
            };
          document.addEventListener("focusout", dm, !0);
          const {
            invalidate: xm,
            onScroll: Am
          } = GH.targets;
          return document.addEventListener("scroll", Am, !0), window.addEventListener("resize", xm), () => {
            mm(), Um();
            for (const mm of wH) window.removeEventListener(mm, Hm, !0);
            document.removeEventListener("scroll", Am, !0), document.removeEventListener("focusout", dm, !0), window.removeEventListener("resize", xm), GH.targets.disconnect()
          }
        })()), []), (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)(zm, {
            placer: GH.ring,
            className: "InventorySlotCursorRing"
          }), Um.showing && !Hm && (0, Zm.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: rm(Um).map((Hm => {
              let {
                actions: dm,
                labelKey: xm
              } = Hm;
              return (0, Zm.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [dm.map((mm => (0, Zm.jsx)(kx, {
                  glyph: (0, Fm.g)(mm)
                }, mm))), (0, Zm.jsx)("span", {
                  children: mm(`controller:${xm}`)
                }), "inventoryDrop" === xm && Um.dropStackHold && (0, Zm.jsx)(Nx, {
                  hold: Um.dropStackHold
                })]
              }, xm)
            }))
          })]
        })
      },
      ox = [{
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
      zx = mm => Array.from(mm).map((mm => ({
        type: "char",
        char: mm,
        width: 1
      }))),
      Jx = function(mm) {
        return {
          type: "command",
          command: mm,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      ux = [Jx("page", 2), Jx("otherPage"), Jx("caretLeft"), Jx("space", 3), Jx("caretRight"), Jx("close", 1.5), Jx("submit", 1.5)],
      Tx = [Jx("page", 2), Jx("otherPage"), Jx("caretLeft"), Jx("space", 2), Jx("caretRight"), Jx("newline"), Jx("close", 1.5), Jx("submit", 1.5)],
      ex = [
        [...zx("1234567890"), Jx("backspace")], zx("qwertyuiop/"), zx("asdfghjkl'?"), [Jx("shift", 2), ...zx("zxcvbnm,.")]
      ],
      Sx = [
        [...zx("1234567890"), Jx("backspace")], zx("!@#$%^&*()/"), zx('-_=+[]{};:"'), zx("~`|\\<>'\u20ac\xa3,.")
      ],
      rx = {
        letters: ex,
        accents: [
          [...zx("1234567890"), Jx("backspace")], zx("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), zx("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Jx("shift", 2), ...zx("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Sx
      },
      gx = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      yx = (mm, Hm) => "letters" === mm ? Hm ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === mm ? "symbols" : "accents"
      },
      Ex = function(mm, Hm) {
        const Um = ((mm, Hm) => [...rx[mm], Hm ? Tx : ux])(mm, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Hm) return Um;
        const dm = Math.min(2, Vx(Um[0]) / Hm);
        return [Array.from({
          length: Hm
        }, ((mm, Hm) => ({
          type: "phrase",
          phraseIndex: Hm,
          width: dm
        }))), ...Um]
      },
      Vx = mm => mm.reduce(((mm, Hm) => mm + Hm.width), 0),
      Wx = mm => Math.max(...mm.map(Vx)),
      Ox = (mm, Hm) => {
        const Um = mm[Hm.row];
        let dm = (Wx(mm) - Vx(Um)) / 2;
        for (let xm = 0; xm < Hm.col; xm++) dm += Um[xm].width;
        return dm + Um[Hm.col].width / 2
      },
      fx = (mm, Hm, Um) => {
        let dm = 0,
          xm = 1 / 0;
        for (let Am = 0; Am < mm[Hm].length; Am++) {
          const Dm = Math.abs(Ox(mm, {
            row: Hm,
            col: Am
          }) - Um);
          Dm < xm - 1e-9 && (dm = Am, xm = Dm)
        }
        return dm
      },
      Gx = (mm, Hm) => {
        const Um = Math.max(0, Math.min(mm.length - 1, Hm.row));
        return {
          row: Um,
          col: Math.max(0, Math.min(mm[Um].length - 1, Hm.col))
        }
      },
      wx = (mm, Hm, Um) => "once" === mm && Hm - Um <= 400 ? "caps" : "off" === mm ? "once" : "off",
      Yx = (mm, Hm) => "once" === mm && (mm => mm.toLowerCase() !== mm.toUpperCase())(Hm) ? "off" : mm,
      ix = (mm, Hm, Um) => {
        if ("symbols" === Hm || "off" === Um) return mm;
        const dm = mm.toUpperCase();
        return 1 === dm.length ? dm : mm
      };
    var mA = Um(13512),
      HA = Um(13651);
    const UA = {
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
      dA = ["hB", "nameTag"],
      xA = mm => {
        const Hm = mm.target instanceof HTMLTextAreaElement && !dA.includes(mm.kind);
        return Ex(mm.page, "chat" === mm.kind ? HA.f.length : 0, Hm)
      },
      AA = mm => {
        const Hm = mm.getBoundingClientRect(),
          Um = window.innerHeight,
          dm = Hm.top + Hm.height / 2 < Um / 2 ? "bottom" : "top",
          xm = "bottom" === dm ? Um - Hm.bottom - 6 : Hm.top - 6;
        return {
          placement: dm,
          maxHeightPx: Math.min(.46 * Um, Math.max(.3 * Um, xm))
        }
      },
      DA = mm => {
        (0, cU.g)(mm) ? (0, cU.b)().close(): (yd.noteChosenStop(mm), mm.blur())
      };
    class BA {
      constructor(mm) {
        this.host = mm, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(mm, Hm) {
        this.phraseTexts = mm, this.phrasesFill = Hm
      }
      pressKey(mm) {
        const Hm = this.host.getState(),
          Um = xA(Hm),
          dm = Um[mm.row][mm.col];
        this.host.setState({
          ...Hm,
          focus: mm,
          preferredX: Ox(Um, mm)
        }), "char" === dm.type ? this.typeChar(dm.char) : "command" === dm.type ? this.runCommand(dm.command) : this.sendPhrase(dm.phraseIndex)
      }
      runCommand(mm) {
        const Hm = this.host.getState();
        switch (mm) {
          case "backspace":
            (0, em.c)(Hm.target);
            break;
          case "space":
            (0, em.g)(Hm.target, " ");
            break;
          case "newline":
            (0, em.g)(Hm.target, "\n");
            break;
          case "caretLeft":
            (0, em.l)(Hm.target, -1);
            break;
          case "caretRight":
            (0, em.l)(Hm.target, 1);
            break;
          case "shift": {
            const mm = performance.now();
            this.host.setState({
              ...Hm,
              shift: wx(Hm.shift, mm, this.lastShiftPressMs)
            }), this.lastShiftPressMs = mm;
            break
          }
          case "page":
          case "otherPage": {
            const Um = yx(Hm.page, Hm.accentsFirst)[mm];
            this.host.setState({
              ...Hm,
              page: Um,
              focus: Gx(xA({
                ...Hm,
                page: Um
              }), Hm.focus)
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
            (0, cU.g)(Hm.target) && (0, cU.b)().selectNextChannel()
        }
      }
      submit() {
        var mm, Hm;
        const {
          target: Um
        } = this.host.getState();
        this.host.hide(), (0, cU.g)(Um) ? (0, cU.b)().submit() : (yd.noteChosenStop(Um), null === (mm = (Hm = (0, cU.e)(Um)).submit) || void 0 === mm || mm.call(Hm), document.activeElement === Um && Um.blur())
      }
      close() {
        const {
          target: mm
        } = this.host.getState();
        this.host.hide(), DA(mm)
      }
      typeChar(mm) {
        const {
          target: Hm,
          page: Um,
          shift: dm
        } = this.host.getState();
        (0, em.g)(Hm, ix(mm, Um, dm)), this.host.setState({
          ...this.host.getState(),
          shift: Yx(dm, mm)
        })
      }
      sendPhrase(mm) {
        if (this.phrasesFill) {
          const {
            target: Hm
          } = this.host.getState(), Um = this.phraseTexts[mm];
          Um && (Hm.setSelectionRange(0, Hm.value.length), (0, em.g)(Hm, Um))
        } else HA.j.claim(performance.now()) && (this.host.hide(), (0, cU.b)().sendLine(this.phraseTexts[mm]))
      }
    }
    var PA = Um(13534);
    const LA = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      FA = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class hA {
      constructor(mm, Hm) {
        this.host = mm, this.editor = Hm, this.lastDirection = null, this.navRepeat = new km.b((0, Rm.e)(LA)), this.commandRepeats = new Map(ox.filter((mm => {
          let {
            repeats: Hm
          } = mm;
          return Hm
        })).map((mm => {
          let {
            command: Hm
          } = mm;
          return [Hm, (0, Rm.e)(FA)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const mm of this.commandRepeats.values()) mm.reset()
      }
      onVisibleFrame(mm) {
        const Hm = performance.now();
        for (const {
            command: xm,
            action: Am
          }
          of ox) {
          const Um = (0, Fm.g)(Am),
            dm = this.commandRepeats.get(xm);
          if ((dm ? dm.update(mm.isHeld(Um), Hm) : mm.wasPressed(Um)) && (this.editor.runCommand(xm), !this.host.getState().visible)) return
        }
        if (mm.wasPressed((0, Fm.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Um = this.readNavDirection(mm);
        this.lastDirection = Um;
        const dm = this.navRepeat.update(Um, Hm);
        dm && this.navigate(dm)
      }
      onHiddenFrame(mm, Hm) {
        var Um;
        if (mm.wasPressed((0, Fm.g)("keyboardClose"))) return void DA(Hm);
        const dm = (0, Fm.g)("keyboardType");
        if (mm.wasPressed(dm)) return hm.c.consumeButton(dm), void this.host.open(Hm);
        const xm = this.readNavDirection(mm),
          Am = null !== xm && xm !== this.lastDirection;
        if (this.lastDirection = xm, !Am || (0, cU.g)(Hm)) return;
        const Dm = (null === (Um = (0, Hd.e)()) || void 0 === Um ? void 0 : Um.root.contains(Hm)) || null !== Hm.closest(".EntireInventoryWrapper");
        DA(Hm), Dm && hm.c.handOffHeldInput()
      }
      navigate(mm) {
        const Hm = this.host.getState();
        if ("Up" === mm && 0 === Hm.focus.row && "chat" === Hm.kind) return (0, cU.b)().stepHistory(), void this.host.setState({
          ...Hm
        });
        const Um = ((mm, Hm, Um, dm) => {
          if ("Left" === Um || "Right" === Um) {
            const dm = mm[Hm.row].length,
              xm = (Hm.col + ("Right" === Um ? 1 : -1) + dm) % dm,
              Am = {
                row: Hm.row,
                col: xm
              };
            return {
              pos: Am,
              preferredX: Ox(mm, Am)
            }
          }
          const xm = (Hm.row + ("Down" === Um ? 1 : -1) + mm.length) % mm.length;
          return {
            pos: {
              row: xm,
              col: fx(mm, xm, dm)
            },
            preferredX: dm
          }
        })(xA(Hm), Hm.focus, mm, Hm.preferredX);
        this.host.setState({
          ...Hm,
          focus: Um.pos,
          preferredX: Um.preferredX
        })
      }
      readNavDirection(mm) {
        for (const Hm of km.s)
          if (mm.isHeld(Hm)) return Hm;
        return (0, km.$)((0, km.i)(mm.leftStick, (0, bm.h)().moveDeadzone))
      }
    }
    const bA = ["Up", "Down", "Left", "Right"],
      aA = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const kA = new class {
      constructor() {
        this.state = UA, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new BA(this), this.padInput = new hA(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(mm) {
        const Hm = mm.visible !== this.state.visible;
        this.state = mm;
        for (const Um of this.listeners) Um();
        Hm && Lm.l.Oh(PA.c, mm.visible)
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      install() {
        const mm = hm.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, em.h)(document.activeElement),
            onFrame: mm => {
              this.onFrame(mm)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: mm => bA.includes(mm) || !this.state.visible && mm === (0, Fm.g)("keyboardType")
          }),
          Hm = mm => {
            const Hm = mm.target;
            (0, em.h)(Hm) && (Hm === this.pendingChatInput || (0, am.j)() ? this.open(Hm) : this.state.visible && Hm !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Um = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          dm = mm => {
            mm.isTrusted && this.state.visible && (mm => !mm.repeat && !aA.has(mm.key) && !(0, mA.b)(mm.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(mm.key))(mm) && this.hide()
          },
          xm = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...AA(this.state.target)
            })
          };
        document.addEventListener("focusin", Hm, !0), document.addEventListener("focusout", Um, !0), window.addEventListener("keydown", dm, !0), window.addEventListener("resize", xm);
        const Am = Lm.l.subscribe(Kx.b, (() => {
            this.openChat()
          })),
          Dm = Lm.l.subscribe(PA.e, (mm => {
            this.openForField(mm)
          }));
        return () => {
          mm(), document.removeEventListener("focusin", Hm, !0), document.removeEventListener("focusout", Um, !0), window.removeEventListener("keydown", dm, !0), window.removeEventListener("resize", xm), Lm.l.unsubscribe(Am), Lm.l.unsubscribe(Dm), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const mm = (0, cU.b)();
        mm ? document.activeElement !== mm.input ? (this.clearPendingChat(), this.pendingChatInput = mm.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), mm.open()) : this.open(mm.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(mm) {
        (0, em.h)(mm) ? (document.activeElement !== mm && mm.focus(), document.activeElement === mm && this.open(mm)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", mm)
      }
      open(mm) {
        var Hm;
        if (this.clearPendingChat(), this.ownedField = mm, this.state.visible && this.state.target === mm) return;
        this.restoreInputMode(), (0, em.m)(mm), this.savedInputMode = mm.getAttribute("inputmode"), mm.setAttribute("inputmode", "none");
        const Um = {
          ...UA,
          visible: !0,
          target: mm,
          kind: (0, cU.g)(mm) ? "chat" : null !== (Hm = (0, cU.e)(mm).kind) && void 0 !== Hm ? Hm : null,
          accentsFirst: (dm = Lx.f.get().getCurrentLanguageCode(), gx.has(dm)),
          ...AA(mm)
        };
        var dm;
        const xm = xA(Um),
          Am = ((mm, Hm) => {
            for (let Um = 0; Um < mm.length; Um++) {
              const dm = mm[Um].findIndex((mm => "char" === mm.type && mm.char === Hm));
              if (-1 !== dm) return {
                row: Um,
                col: dm
              }
            }
            return null
          })(xm, "q");
        this.padInput.reset(), this.setState({
          ...Um,
          focus: Am,
          preferredX: Ox(xm, Am)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(UA))
      }
      onFrame(mm) {
        if (this.releaseLostField()) return;
        const Hm = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(mm) : (0, em.h)(Hm) && this.padInput.onHiddenFrame(mm, Hm)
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
    var RA = Um(13653),
      lA = Um(3892),
      IA = Um(1544);
    const NA = new Map(ox.map((mm => {
        let {
          command: Hm,
          action: Um
        } = mm;
        return [Hm, Um]
      }))),
      sA = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      pA = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        hB: "controller:keyboardTargetBookTitle"
      },
      MA = mm => {
        const Hm = (() => {
          const [, mm] = (0, Xm.useReducer)((mm => mm + 1), 0);
          return mm
        })();
        (0, Xm.useEffect)((() => {
          if (!mm) return;
          const Um = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const xm of Um) mm.addEventListener(xm, Hm);
          document.addEventListener("selectionchange", Hm);
          const dm = new MutationObserver(Hm);
          return dm.observe(mm, {
            attributeFilter: ["placeholder"]
          }), () => {
            dm.disconnect();
            for (const dm of Um) mm.removeEventListener(dm, Hm);
            document.removeEventListener("selectionchange", Hm)
          }
        }), [mm, Hm])
      },
      KA = mm => {
        mm.preventDefault()
      },
      QA = mm => {
        "mouse" !== mm.pointerType && mm.preventDefault()
      },
      qA = () => {
        var mm;
        const {
          t: Hm
        } = (0, xm.I)(), Um = (() => {
          const [mm, Hm] = (0, Xm.useState)(kA.getState());
          return (0, Xm.useEffect)((() => kA.subscribe((() => {
            Hm(kA.getState())
          }))), []), mm
        })(), dm = (0, am.B)(), Am = (0, Xm.useRef)(null);
        (0, bm.o)(), (0, am.C)(), (0, Xm.useEffect)((() => {
          const mm = kA.install(),
            Hm = null;
          return () => {
            mm(), null === Hm || void 0 === Hm || Hm()
          }
        }), []);
        const Dm = (0, RA.o)(),
          Bm = Um.visible && "chat" === Um.kind ? Um.target : null;
        MA(Bm);
        const Pm = null !== (mm = null === Bm || void 0 === Bm ? void 0 : Bm.value) && void 0 !== mm ? mm : "",
          Lm = (0, HA.e)(Pm, Pm.startsWith("/") ? (0, lA.c)() : [], HA.f.length),
          hm = Pm.startsWith("/"),
          km = hm ? HA.f.map(((mm, Hm) => {
            var Um;
            return null !== (Um = Lm[Hm]) && void 0 !== Um ? Um : ""
          })) : Dm;
        if ((0, Xm.useEffect)((() => {
            kA.editor.setPhraseRow(km, hm)
          })), (0, Xm.useEffect)((() => {
            const mm = Am.current;
            if (mm) return mm.addEventListener("touchstart", KA, {
              passive: !1
            }), () => {
              mm.removeEventListener("touchstart", KA)
            }
          }), [Um.visible]), !Um.visible) return null;
        const Rm = xA(Um),
          lm = Wx(Rm),
          Im = mm => "char" === mm.type ? ix(mm.char, Um.page, Um.shift) : "phrase" === mm.type ? km[mm.phraseIndex] : (mm => {
            switch (mm) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Um.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return sA[yx(Um.page, Um.accentsFirst)[mm]];
              case "space":
                return Hm("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Hm("chat" === Um.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(mm.command),
          Nm = mm => {
            kA.editor.pressKey(mm)
          };
        return (0, Zm.jsxs)(IA.d, {
          level: 3,
          ref: Am,
          className: jm()(cU.l, "top" === Um.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Um.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Rm.length,
            "--pad-keyboard-height": `${Um.maxHeightPx}px`
          },
          onPointerDown: QA,
          onMouseDown: KA,
          children: [(0, Zm.jsx)(cA, {
            target: Um.target,
            label: Um.kind ? Hm(pA[Um.kind]) : Um.target.placeholder || Hm("controller:keyboardTargetText")
          }), (0, Zm.jsx)("div", {
            className: "PadKeyboardRows",
            children: Rm.map(((mm, Hm) => (0, Zm.jsx)("div", {
              className: jm()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === mm[0].type
              }),
              children: mm.map(((mm, xm) => {
                const Am = dm && Um.focus.row === Hm && Um.focus.col === xm,
                  Dm = "command" === mm.type ? NA.get(mm.command) : void 0;
                return (0, Zm.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: mm.width / lm * 100 + "%"
                  },
                  children: (0, Zm.jsxs)(IA.d, {
                    level: 2,
                    className: jm()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Am,
                      PadKeyboardKeyCommand: "command" === mm.type,
                      PadKeyboardKeyPhrase: "phrase" === mm.type,
                      PadKeyboardKeyActive: "command" === mm.type && "shift" === mm.command && "off" !== Um.shift,
                      PadKeyboardKeySubmit: "command" === mm.type && "submit" === mm.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      Nm({
                        row: Hm,
                        col: xm
                      })
                    },
                    onTouchEnd: mm => {
                      var Um, dm;
                      mm.preventDefault(), Um = mm.changedTouches[0], dm = mm.currentTarget.getBoundingClientRect(), Um && Um.clientX >= dm.left && Um.clientX <= dm.right && Um.clientY >= dm.top && Um.clientY <= dm.bottom && Nm({
                        row: Hm,
                        col: xm
                      })
                    },
                    children: [(0, Zm.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Im(mm)
                    }), dm && Dm && (0, Zm.jsx)(kx, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, Fm.g)(Dm)
                    })]
                  })
                }, xm)
              }))
            }, Hm)))
          })]
        })
      },
      cA = mm => {
        let {
          target: Hm,
          label: Um
        } = mm;
        MA(Hm);
        const dm = (0, Xm.useRef)(null),
          xm = (0, Xm.useRef)(null),
          Am = Hm instanceof HTMLTextAreaElement;
        (0, Xm.useLayoutEffect)((() => {
          const mm = dm.current,
            Hm = xm.current;
          Am ? mm.scrollTop = Hm.offsetTop - mm.clientHeight / 2 : mm.scrollLeft = Hm.offsetLeft - mm.clientWidth / 2
        }));
        const {
          value: Dm,
          start: Bm,
          end: Pm
        } = (0, em.p)(Hm), Lm = "password" === Hm.type ? "\u2022".repeat(Dm.length) : Dm;
        return (0, Zm.jsxs)(IA.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, Zm.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Um
          }), (0, Zm.jsxs)("div", {
            ref: dm,
            className: jm()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Am
            }),
            children: [(0, Zm.jsx)("span", {
              children: Lm.slice(0, Bm)
            }), (0, Zm.jsx)("span", {
              ref: xm,
              className: "PadKeyboardCaret"
            }), Bm !== Pm && (0, Zm.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Lm.slice(Bm, Pm)
            }), (0, Zm.jsx)("span", {
              children: Lm.slice(Pm)
            }), 0 === Lm.length && Hm.placeholder && Hm.placeholder !== Um && (0, Zm.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Hm.placeholder
            })]
          })]
        })
      };
    var vA = Um(1867),
      XA = Um(7053);
    const tA = function() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return Hm.map(Fm.g)
      },
      jA = (mm, Hm) => {
        const Um = gU(mm);
        return Um ? [{
          glyphs: [Um],
          labelKey: Hm
        }] : []
      },
      ZA = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      CA = "--pad-hint-bar-clearance",
      nA = "[data-pad-hint-bar-avoid]",
      oA = mm => {
        const Hm = [];
        for (const Um of mm)(0, ym.t)(Um) && Hm.push(Um.getBoundingClientRect());
        return Hm
      },
      zA = mm => {
        if (!mm) return null;
        const Hm = (0, Hd.e)(),
          Um = Hm ? oA(((mm, Hm) => {
            const Um = mm.closest(nA);
            return Um ? [Um] : ("popup" === Hm ? document : mm).querySelectorAll(nA)
          })(Hm.root, Hm.layer.kind)) : [],
          dm = !Hm || Hm.root.hasAttribute("data-pad-shows-hud");
        if (((0, XA.h)(null === Hm || void 0 === Hm ? void 0 : Hm.layer.kind, (0, XA.j)()) || dm) && Um.push(...oA(document.querySelectorAll(ZA.join(",")))), 0 === Um.length) return null;
        const {
          width: xm,
          height: Am
        } = mm.getBoundingClientRect(), Dm = window.innerHeight - 8, Bm = (0, XA.n)(Dm, {
          width: xm,
          height: Am
        }, window.innerWidth / 2, Um, 8);
        return Bm === Dm ? null : Math.round(window.innerHeight - Bm)
      },
      JA = mm => {
        const Hm = document.documentElement.style,
          Um = mm ? `${Math.round(window.innerHeight-mm.getBoundingClientRect().top)}px` : "";
        Hm.getPropertyValue(CA) !== Um && (Um ? Hm.setProperty(CA, Um) : Hm.removeProperty(CA))
      },
      uA = () => {
        const {
          t: mm
        } = (0, xm.I)(), {
          hideButtonHints: Hm
        } = (0, bm.o)(), Um = (0, am.B)(), [dm, Am] = (0, Xm.useState)(!1), [Dm, Lm] = (0, Xm.useState)([]), [Rm, lm] = (0, Xm.useState)(null), Im = (0, Xm.useRef)(null), Nm = (0, Xm.useRef)(null);
        (0, Px.e)(PA.c, (mm => {
          Am(mm)
        })), (0, Px.e)(XA.m, (() => {
          var mm;
          null === (mm = Nm.current) || void 0 === mm || mm.call(Nm)
        }));
        const sm = Um && !Hm && !dm;
        return (0, Xm.useEffect)((() => {
          if (!sm) return;
          let mm = null;
          const Hm = () => {
            const Hm = (() => {
                var mm;
                const Hm = hm.c.getActiveConsumerName(),
                  Um = (0, XA.e)();
                if (Um) {
                  const mm = (0, Fm.g)(Um),
                    Hm = "emoteWheel" === Um && "wheel" === (0, bm.h)().emoteButton || !(0, km.B)(hm.c.getLastFrame().values, mm) ? {
                      glyphs: tA("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [mm],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, Fm.u)(mm)],
                    labelKey: "controller:wheelChoose"
                  }, Hm, {
                    glyphs: tA("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const dm = (0, Hd.e)();
                if (!dm || "focus" !== Hm && "cursor" !== Hm) return (0, XA.d)(Fm.g);
                const xm = [],
                  Am = {
                    glyphs: tA("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Dm = (0, Jm.A)(dm.root),
                  Bm = Dm ? !(0, ym.y)(Dm) : Boolean(dm.layer.close),
                  Lm = !Dm && dm.layer.closeLabelKey ? dm.layer.closeLabelKey : Am.labelKey,
                  am = Bm ? [{
                    ...Am,
                    labelKey: Lm
                  }] : [],
                  Rm = tU(dm.layer.kind) ? [{
                    glyphs: tA("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Hm) return xm.push({
                  glyphs: tA("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), xm.push({
                  glyphs: tA("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), xm.push(...am), xm.push(...Rm), xm.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), ld() && xm.push({
                  glyphs: tA("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), xm;
                const lm = yd.getFocused();
                lm && (0, Md.d)(lm) ? xm.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : lm && (0, Jm.J)(lm) ? xm.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== lm && void 0 !== lm && lm.matches("[data-pad-no-action]") || xm.push({
                  glyphs: tA("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Im = lm ? null === (mm = FU(lm)) || void 0 === mm ? void 0 : mm.dataset.padSecondary : void 0;
                Im && xm.push({
                  glyphs: tA("menuSecondary"),
                  labelKey: Im
                }), xm.push(...null !== lm && void 0 !== lm && lm.closest("[data-pad-friends-column]") ? [Am] : am), xm.push(...Rm);
                const Nm = "home" === dm.layer.kind;
                if (WU(dm.root) || !oU(dm.root) && !OU(dm) ? Nm && xm.push({
                    glyphs: tA("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : xm.push({
                    glyphs: tA("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Nm && (xm.push(...jA("inventory", "controller:menusFriends")), Im || xm.push({
                    glyphs: tA("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), xm.push(...jA("pause", "general:menu")), xm.push(...jA("leaderboard", "controller:menusNotifications"))), "inGame" === Pm.d.get("gameState") && "popup" !== dm.layer.kind && (0, HU.q)()) {
                  const mm = (0, dU.s)(UU.d.stack()) && VU();
                  xm.push(...jA("leaderboard", mm ? "controller:menusLobby" : "controller:menusClose"))
                }
                return xm.push({
                  glyphs: tA("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), xm
              })(),
              Um = zA(Im.current),
              dm = ((mm, Hm) => `${mm.map((mm=>`${mm.glyphs.join("+")}:${mm.labelKey}`)).join("|")}@${Hm}`)(Hm, Um);
            dm !== mm && (mm = dm, (0, Bm.unstable_batchedUpdates)((() => {
              Lm(Hm), lm(Um)
            }))), JA(Im.current)
          };
          Hm(), Nm.current = Hm;
          const Um = requestAnimationFrame(Hm),
            dm = setInterval(Hm, 150);
          return () => {
            Nm.current = null, cancelAnimationFrame(Um), clearInterval(dm), JA(null)
          }
        }), [sm]), (0, Xm.useLayoutEffect)((() => {
          if (!sm) return;
          if (0 === Dm.length) return void JA(null);
          const mm = zA(Im.current);
          mm === Rm ? JA(Im.current) : lm(mm)
        }), [sm, Dm, Rm]), sm && 0 !== Dm.length ? (0, Zm.jsx)("div", {
          ref: Im,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Rm ? void 0 : {
            bottom: Rm
          },
          "aria-hidden": !0,
          children: Dm.map((Hm => (0, Zm.jsxs)("div", {
            className: "PadButtonHint",
            children: [Hm.glyphs.map((mm => (0, Zm.jsx)(kx, {
              glyph: mm,
              className: "PadButtonHintGlyph"
            }, mm))), (0, Zm.jsx)("span", {
              children: mm(Hm.labelKey)
            })]
          }, Hm.labelKey)))
        }) : null
      };
    var TA = Um(7555);
    const eA = [ym.e, "label", "[data-pad-slider]"].join(","),
      SA = "data-pad-cursor-probe",
      rA = mm => {
        var Hm;
        const Um = (mm => {
          const Hm = [];
          for (let dm = mm; dm && dm !== document.body && dm !== document.documentElement && (Hm.push(dm), !(Hm.length > 8)); dm = dm.parentElement);
          const Um = document.documentElement.classList.contains(am.u) ? Hm[Hm.length - 1] : void 0;
          null === Um || void 0 === Um || Um.setAttribute(SA, "");
          try {
            return Hm.map((mm => ({
              element: mm,
              cursor: getComputedStyle(mm).cursor
            })))
          } finally {
            null === Um || void 0 === Um || Um.removeAttribute(SA)
          }
        })(mm);
        if ("pointer" !== (null === (Hm = Um[0]) || void 0 === Hm ? void 0 : Hm.cursor)) return null;
        let dm = 0;
        for (; dm + 1 < Um.length && "pointer" === Um[dm + 1].cursor;) dm++;
        return Um[dm].element
      },
      gA = (mm, Hm, Um, dm) => {
        const xm = dm.root.contains(mm) ? dm.root : null;
        for (let Am = mm; Am && Am !== document.body && Am !== document.documentElement; Am = Am.parentElement) {
          if (Am instanceof HTMLElement && (0, cm.p)(Am, Hm) && (0, cm.e)(Am, Hm, Um)) return Am;
          if (Am === xm) break
        }
        return "home" === dm.layer.kind || "gamePage" === dm.layer.kind ? ((mm, Hm) => {
          const Um = document.scrollingElement;
          return Um instanceof HTMLElement && ![document.documentElement, document.body].some((Hm => {
            const Um = getComputedStyle(Hm),
              dm = "y" === mm ? Um.overflowY : Um.overflowX;
            return "hidden" === dm || "clip" === dm
          })) && (0, cm.e)(Um, mm, Hm) ? Um : null
        })(Hm, Um) : null
      };
    const yA = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Rm.e)(km.n), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const mm = hm.c.register({
              name: "cursor",
              isActive: () => "cursor" === Id(),
              onFrame: mm => {
                this.onFrame(mm)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: mm => (0, hm.d)(mm) || mm === (0, Fm.g)("menuConfirm") && (0, Jm.M)((0, am.d)())
            }),
            Hm = (0, Hd.g)((mm => {
              const Hm = mm.getRoot();
              Hm && this.layerPoints.delete(Hm), Hm === this.layerRoot && (this.layerRoot = null)
            })),
            Um = Lm.l.subscribe("appManagerUpdated|activeInputDevice", (mm => {
              "gamepad" !== mm && this.active && !this.hidden && this.hide()
            }));
          return () => {
            mm(), Hm(), Lm.l.unsubscribe(Um), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, am.j)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Oh()
        }
        activate(mm) {
          this.active = !0, this.hidden = !1;
          const Hm = bd();
          !Hm || Hm.root && Hm.root !== mm.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(mm), this.jumpTo(Hm.point))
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
          }, this.Oh())
        }
        onFrame(mm) {
          const Hm = (0, Hd.e)();
          if (!Hm) return;
          if (this.active || this.activate(Hm), this.followPage(Hm)) return;
          this.followLayer(Hm);
          const Um = mm.wokeDevice ? (0, am.d)() : null;
          if (Um && this.jumpTo(Um), !(0, am.j)()) return void this.hide();
          const dm = (0, Fm.g)("menuToggleCursor");
          if (mm.wasPressed(dm)) return hm.c.consumeButton(dm), void hd(this.getHandoff(null));
          if (this.handBackToFocus(mm)) return;
          const xm = (0, Fm.g)("menuConfirm"),
            Am = (0, Fm.g)("menuSecondary");
          if (mm.wasPressed((0, Fm.g)("menuBack"))) return (0, Jm.p)(Hm.root) || (0, Jm.i)(Hm.root) || (0, Hd.d)(), void this.Oh();
          if (wU(null, mm, Hm)) return mm.wasReleased(xm) && this.press && (this.updateHit(!1), this.updateConfirm(mm, xm)), void this.Oh();
          if (document.pointerLockElement) return void this.hide();
          const Dm = Nd() ? {
              x: 0,
              y: 0
            } : (mm => {
              const Hm = (mm, Hm) => (mm ? 1 : 0) - (Hm ? 1 : 0);
              return {
                x: Hm(mm.isHeld("Right"), mm.isHeld("Left")),
                y: Hm(mm.isHeld("Down"), mm.isHeld("Up"))
              }
            })(mm),
            Bm = (0, bm.h)().moveDeadzone,
            Pm = ((mm, Hm) => {
              const Um = (0, km.i)(mm, pm(Hm));
              return Math.hypot(Um.x, Um.y)
            })(mm.leftStick, Bm) > 0 || 0 !== Dm.x || 0 !== Dm.y;
          if (this.hidden) {
            const Hm = mm.wasPressed(xm),
              Um = mm.wasPressed(Am);
            if (!Pm && !Qm(mm.rightStick) && !Hm && !Um && !mm.wokeDevice) return void this.Oh();
            if (this.hidden = !1, this.updateHit(!1), Hm || Um) return Hm && (this.press = {
              kind: "ignored"
            }, mm.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Oh()
          }
          this.movePendingPageStart(Pm);
          const Lm = this.getPoint();
          this.state = Km(this.state, {
            stick: mm.leftStick,
            moveDeadzone: Bm,
            dpad: Dm,
            dtMs: mm.dtMs,
            cursorSpeedPercent: (0, bm.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Rm = this.state.x !== Lm.x || this.state.y !== Lm.y,
            lm = [xm, Am].some((Hm => mm.wasPressed(Hm) || mm.wasReleased(Hm)));
          (Rm || lm || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Rm), this.updateConfirm(mm, xm), this.updateSecondary(mm, Am), this.updateScroll(mm, Hm), this.Oh()
        }
        followPage(mm) {
          const Hm = "home" === mm.layer.kind || "gamePage" === mm.layer.kind,
            Um = this.page;
          if (this.page = Hm ? {
              key: (0, Hd.m)(mm.layer),
              root: mm.root
            } : null, !this.page || !Um || Um.root !== mm.root || Um.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(mm), "hybrid" === Fd()) return Bd = null, Ad = null, Pd.lock(), !0;
          const {
            key: dm
          } = this.page;
          return this.pendingPageStart = {
            root: mm.root,
            key: dm,
            returning: yd.notePageEnteredByCursor(dm),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(mm) {
          const Hm = this.pendingPageStart;
          if (!Hm) return;
          if (mm || Hm.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Um = Hm.returning ? yd.recallStop(Hm.root, Hm.key) : null;
          if (!Um && Hm.returning && performance.now() - Hm.enteredAtMs < 1e3) return;
          const dm = null !== Um && void 0 !== Um ? Um : yd.pickInitial(Hm.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Hm.enteredAtMs
          });
          dm && (this.pendingPageStart = null, this.jumpTo((0, Jm.E)(dm)))
        }
        setLayer(mm) {
          this.layerRoot = mm.root, this.layerOrder = mm.order
        }
        followLayer(mm) {
          var Hm;
          if (mm.root === this.layerRoot) return;
          null !== (Hm = this.layerRoot) && void 0 !== Hm && Hm.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Um = this.layerPoints.get(mm.root),
            dm = Um && mm.order <= this.layerOrder ? Um : yd.getLayerStartPoint(mm.root);
          this.setLayer(mm), this.jumpTo(dm)
        }
        getHandoff(mm) {
          var Hm;
          return {
            point: this.getPoint(),
            element: null !== (Hm = this.interactive) && void 0 !== Hm ? Hm : this.findDraggedSliderNearby(),
            direction: mm
          }
        }
        findDraggedSliderNearby() {
          const mm = this.draggedSlider;
          if (null === mm || void 0 === mm || !mm.isConnected) return null;
          const Hm = mm.getBoundingClientRect(),
            {
              y: Um
            } = this.getPoint();
          return Um >= Hm.top - 40 && Um <= Hm.bottom + 40 ? mm : null
        }
        handBackToFocus(mm) {
          if (!Nd()) return !1;
          const Hm = km.s.find((Hm => mm.wasPressed(Hm)));
          return !!Hm && (Um = this.getHandoff(Hm), Bd = dd(Um), Ad = null, Pd.lock(), hm.c.handOffHeldInput(), !0);
          var Um
        }
        getAssistContext() {
          const mm = this.interactive;
          if (null === mm || void 0 === mm || !mm.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Hm = mm.getBoundingClientRect();
          if (Hm.width > .4 * window.innerWidth || Hm.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Um = (0, bm.h)().cursorMagnetism && !(0, TA.f)(mm) && !mm.closest("[data-pad-slider]"),
            dm = this.magnet && this.magnet !== mm && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Hm;
          return {
            overInteractive: !0,
            magnetTarget: Um ? {
              x: dm.left + dm.width / 2,
              y: dm.top + dm.height / 2
            } : null
          }
        }
        updateHit(mm) {
          this.lastHitTestMs = performance.now();
          const Hm = this.getPoint(),
            Um = document.elementFromPoint(Hm.x, Hm.y),
            dm = Um && !(0, Im.q)(Um) && (mm => {
              var Hm;
              const Um = (0, Hd.e)();
              return !(Um && !Um.root.contains(mm) && !mm.closest(".tooltip-container")) || !(null !== (Hm = document.getElementById("root")) && void 0 !== Hm && Hm.contains(mm))
            })(Um) ? Um : null;
          if (dm !== this.hit) return (0, Jm.u)(this.hit, dm, Hm), this.hit = dm, void this.setInteractive(dm ? (mm => {
            const Hm = mm.closest(eA);
            if (Hm) {
              var Um, dm;
              const mm = null !== (Um = null === (dm = Hm.parentElement) || void 0 === dm ? void 0 : dm.closest("[data-pad-focusable]")) && void 0 !== Um ? Um : Hm;
              return (0, ym.y)(mm) ? {
                element: null,
                magnet: null
              } : {
                element: mm,
                magnet: Hm
              }
            }
            const xm = rA(mm);
            return {
              element: xm,
              magnet: xm
            }
          })(dm) : {
            element: null,
            magnet: null
          });
          mm && dm && (0, Jm.u)(dm, dm, Hm)
        }
        setInteractive(mm) {
          let {
            element: Hm,
            magnet: Um
          } = mm;
          this.interactive = Hm, this.magnet = Um
        }
        clearHover() {
          this.hit && (0, Jm.u)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const mm = this.hit;
          if (!mm || (0, Jm.J)(mm)) return {
            kind: "ignored"
          };
          const Hm = (0, Md.d)(mm),
            Um = mm.closest("[data-pad-slider]");
          return Hm && Um ? {
            kind: "slider",
            slider: Um,
            adjuster: Hm
          } : ((0, Jm.w)(mm, this.getPoint()), {
            kind: "pointer",
            target: mm
          })
        }
        applySliderFraction(mm) {
          var Hm;
          const Um = mm.slider.getBoundingClientRect(),
            dm = Um.height > Um.width,
            xm = null === (Hm = mm.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect(),
            Am = xm ? dm ? xm.height : xm.width : 0,
            Dm = (dm ? Um.height : Um.width) - Am;
          if (Dm <= 0) return;
          const Bm = dm ? Um.bottom - Am / 2 - this.state.y : this.state.x - Um.left - Am / 2;
          mm.adjuster.setFraction(Math.max(0, Math.min(1, Bm / Dm)))
        }
        updateConfirm(mm, Hm) {
          mm.wasPressed(Hm) && (this.press = mm.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Um = this.press;
          if (!Um) return;
          if (mm.isHeld(Hm)) return "slider" === Um.kind && this.applySliderFraction(Um), void this.updateRepeat();
          this.press = null;
          const dm = this.repeated;
          if (this.endRepeat(), !mm.wasReleased(Hm)) return void this.endPressWithoutClick(Um);
          const xm = this.getPoint(),
            Am = this.hit;
          if ("slider" === Um.kind && Um.adjuster.endDrag(), "pointer" === Um.kind) {
            const mm = null !== Am && void 0 !== Am ? Am : Um.target.isConnected ? Um.target : null;
            mm && (0, Jm.y)(mm, xm);
            const Hm = Am && Um.target.isConnected && !dm ? ((mm, Hm) => {
              for (let Um = mm; Um; Um = Um.parentElement)
                if (Um.contains(Hm)) return Um;
              return null
            })(Um.target, Am) : null;
            Hm && (yd.noteCursorActivation(Hm), (0, Im.h)(Hm, new MouseEvent("click", (0, Jm.V)(xm, 0, 0))), (0, Jm.l)(Hm), (0, Jm.T)(Hm) && (0, Jm.P)(Hm))
          }
        }
        beginRepeat() {
          var mm, Hm, Um;
          const dm = null !== (mm = null === (Hm = this.hit) || void 0 === Hm ? void 0 : Hm.closest("[data-pad-repeat]")) && void 0 !== mm ? mm : null;
          this.repeatStop = dm, this.repeatKey = null !== (Um = null === dm || void 0 === dm ? void 0 : dm.getAttribute("data-pad-repeat")) && void 0 !== Um ? Um : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const mm = this.repeatStop;
          if (!mm) return;
          const Hm = this.hit;
          mm.isConnected && !(0, ym.y)(mm) && mm.getAttribute("data-pad-repeat") === this.repeatKey && Hm && mm.contains(Hm) ? mm.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, yd.noteCursorActivation(mm), (0, iH.i)((() => {
            (0, Im.h)(mm, new MouseEvent("click", (0, Jm.V)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(mm) {
          "slider" === mm.kind && mm.adjuster.endDrag(), "pointer" === mm.kind && mm.target.isConnected && (0, Jm.y)(mm.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(mm, Hm) {
          mm.wasPressed(Hm) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !mm.isHeld(Hm) && (this.secondaryArmed = !1, mm.wasReleased(Hm) && this.hit && (0, Jm.s)(this.hit, this.getPoint(), 2))
        }
        updateScroll(mm, Hm) {
          const Um = qm(mm.rightStick, mm.dtMs);
          if (0 === Um.x && 0 === Um.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Um.x,
            y: this.scrollRemainder.y + Um.y
          };
          const dm = Math.trunc(this.scrollRemainder.x),
            xm = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - dm,
            y: this.scrollRemainder.y - xm
          };
          const Am = this.hit;
          if (!Am) return;
          let Dm = !1;
          if (0 !== xm) {
            const mm = gA(Am, "y", xm > 0 ? 1 : -1, Hm);
            mm && (mm.scrollBy({
              top: xm,
              behavior: "instant"
            }), Dm = !0)
          }
          if (0 !== dm) {
            const mm = gA(Am, "x", dm > 0 ? 1 : -1, Hm);
            mm && (mm.scrollBy({
              left: dm,
              behavior: "instant"
            }), Dm = !0)
          }
          Dm && (this.lastHitTestMs = -1 / 0)
        }
        Oh() {
          Tm.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      EA = () => {
        const mm = (0, Xm.useMemo)((() => new om), []),
          Hm = (0, am.B)();
        return (0, Xm.useEffect)((() => {
          if (!Hm) return;
          let Um = 0,
            dm = {
              of: null,
              atMs: 0,
              list: []
            };
          const xm = document.getElementsByClassName(sd),
            Am = mm => {
              for (const Hm of [...xm]) Hm !== mm && Hm.classList.remove(sd)
            },
            Dm = () => {
              var Hm;
              Um = requestAnimationFrame(Dm);
              const xm = (() => {
                const mm = yd.getFocused();
                if (yd.isActive() && null !== mm && void 0 !== mm && mm.isConnected) return mm;
                const Hm = yA.getHighlighted();
                return null !== Hm && void 0 !== Hm && Hm.isConnected ? Hm : null
              })();
              Am(xm), xm && !xm.classList.contains(sd) && xm.classList.add(sd);
              const Bm = null !== (Hm = null === xm || void 0 === xm ? void 0 : xm.closest("[data-pad-reticle-box]")) && void 0 !== Hm ? Hm : xm;
              mm.show(Bm ? ((mm, Hm) => {
                let Um = mm.left,
                  dm = mm.top,
                  xm = mm.right,
                  Am = mm.bottom;
                for (const Dm of Hm) {
                  if (!Dm) continue;
                  const mm = (0, cm.m)(Dm);
                  Um = Math.max(Um, mm.left), dm = Math.max(dm, mm.top), xm = Math.min(xm, mm.right), Am = Math.min(Am, mm.bottom)
                }
                return xm <= Um || Am <= dm ? null : {
                  left: Um,
                  top: dm,
                  width: xm - Um,
                  height: Am - dm
                }
              })(Bm.getBoundingClientRect(), (mm => {
                const Hm = performance.now();
                return (dm.of !== mm || Hm - dm.atMs > 500) && (dm = {
                  of: mm,
                  atMs: Hm,
                  list: [(0, cm.i)(mm, "y"), (0, cm.i)(mm, "x")]
                }), dm.list
              })(Bm)) : null)
            };
          return Um = requestAnimationFrame(Dm), () => {
            cancelAnimationFrame(Um), Am(null), mm.hide()
          }
        }), [Hm, mm]), (0, Zm.jsx)(zm, {
          placer: mm,
          className: "PadFocusRing"
        })
      },
      VA = (mm, Hm) => {
        mm.style.transform = `translate3d(${Hm.x}px, ${Hm.y}px, 0)`, mm.classList.toggle("Visible", Hm.visible), mm.classList.toggle("Pressed", Hm.pressed)
      },
      WA = () => {
        const mm = (0, Xm.useRef)(null);
        return (0, Xm.useEffect)((() => {
          const Hm = Tm.subscribe((Hm => {
            mm.current && VA(mm.current, Hm)
          }));
          return mm.current && VA(mm.current, Tm.get()), Hm
        }), []), (0, Zm.jsx)("div", {
          ref: mm,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Zm.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      OA = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      fA = "PadOverThirdParty",
      GA = new Set(OA.map((mm => mm.id))),
      wA = () => {
        const mm = OA.map((mm => {
            let {
              id: Hm,
              find: Um,
              startSelectors: dm
            } = mm;
            return (0, Hd.i)({
              id: Hm,
              kind: "popup",
              getRoot: () => {
                const mm = Um(),
                  Hm = mm ? ((mm, Hm) => {
                    var Um;
                    for (const dm of Hm) {
                      const Hm = mm.querySelector(dm);
                      if (Hm) return Hm
                    }
                    return null !== (Um = [...mm.querySelectorAll("button")].find((mm => !mm.matches(".fc-cta-consent")))) && void 0 !== Um ? Um : null
                  })(mm, dm) : null;
                if (mm && Hm && !Hm.hasAttribute("data-pad-default-focus")) {
                  for (const Hm of mm.querySelectorAll("[data-pad-default-focus]")) Hm.removeAttribute("data-pad-default-focus");
                  for (const Hm of mm.querySelectorAll("[data-pad-hint-bar-avoid]")) Hm.removeAttribute("data-pad-hint-bar-avoid");
                  Hm.setAttribute("data-pad-default-focus", ""), ((mm, Hm) => {
                    let Um = mm;
                    for (let dm = mm.parentElement; dm && Hm.contains(dm) && !(dm.getBoundingClientRect().height >= window.innerHeight / 2); dm = dm.parentElement) Um = dm;
                    return Um
                  })(Hm, mm).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return mm
              },
              close: null,
              memoryKey: null
            })
          })),
          Hm = document.documentElement,
          Um = Dm.d.onFrame((() => {
            const mm = (0, am.j)() ? (0, Hd.e)() : null,
              Um = !!mm && (dm = mm.layer, GA.has(dm.id));
            var dm;
            Hm.classList.contains(fA) !== Um && Hm.classList.toggle(fA, Um)
          }));
        return () => {
          for (const Hm of mm) Hm();
          Um(), Hm.classList.remove(fA)
        }
      };
    var YA = Um(1943);
    const iA = "PadLargePointer",
      mD = () => {
        (0, Xm.useEffect)((() => {
          const mm = (0, Im.o)(document.body),
            Hm = yd.install(),
            Um = yA.install(),
            dm = wA();
          return () => {
            mm(), Hm(), Um(), dm()
          }
        }), []);
        const {
          largePointer: mm
        } = (0, bm.o)(), Hm = (0, vA.x)() && mm;
        return (0, Xm.useEffect)((() => {
          if (Hm) return document.documentElement.classList.add(iA), () => {
            document.documentElement.classList.remove(iA)
          }
        }), [Hm]), (0, Bm.createPortal)((0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)(uA, {}), (0, Zm.jsx)(EA, {}), (0, Zm.jsx)(WA, {})]
        }), (0, YA.e)())
      };
    var HD = Um(13655),
      UD = Um(13686),
      dD = Um(13666);
    Um(13729);
    const xD = (mm, Hm) => {
        const [Um, dm] = (0, Xm.useState)(!1), [xm, Am] = (0, Xm.useState)(null), Dm = (0, Xm.useRef)(null), Bm = (0, Xm.useCallback)((mm => {
          Dm.current = mm, Am(mm)
        }), []), Pm = (0, Xm.useCallback)((() => {
          dm(!1), Bm(null)
        }), [Bm]), Fm = (0, Xm.useCallback)((() => {
          dm(!0)
        }), []), hm = (0, Xm.useCallback)(((mm, Hm) => {
          Bm((0, dD.H)(mm, Hm, Dm.current))
        }), [Bm]);
        return (0, Xm.useLayoutEffect)((() => (Hm(Um), (0, XA.q)(mm, Um), Lm.l.Oh(XA.m), () => {
          Hm(!1), (0, XA.q)(mm, !1), Lm.l.Oh(XA.m)
        })), [Um, mm, Hm]), (0, Px.e)("appManagerUpdated|activeInputDevice", (mm => {
          "gamepad" !== mm && Pm()
        })), (0, Px.e)("appManagerUpdated|gameState", (mm => {
          "inGame" !== mm && Pm()
        })), (0, Px.e)("appManagerUpdated|menuStack", (() => {
          (0, HU.o)() && Pm()
        })), {
          open: Um,
          picked: xm,
          pickedRef: Dm,
          show: Fm,
          aim: hm,
          close: Pm
        }
      },
      AD = mm => {
        let {
          className: Hm,
          slotCount: Um,
          picked: dm,
          slotLabel: xm,
          renderSlot: Am,
          centre: Dm,
          maskedSlot: Bm
        } = mm;
        const Pm = Array.from({
          length: Um
        }, ((mm, Hm) => Hm));
        return (0, Zm.jsx)("div", {
          className: jm()("EmoteWheelOverlay PadRadialWheel", Hm),
          children: (0, Zm.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * dD.s + "rem",
              height: 2 * dD.s + "rem"
            },
            children: [(0, Zm.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${dD.l} ${dD.l}`,
              children: [Pm.map((mm => (0, Zm.jsx)("path", {
                d: (0, dD.w)(mm, Um, dD.e, dD.g, dD.h),
                className: jm()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: mm === dm
                }),
                "aria-label": xm(mm),
                "data-replay-mask-text": (null === Bm || void 0 === Bm ? void 0 : Bm(mm)) || void 0
              }, mm))), (0, Zm.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: dD.e,
                cy: dD.e,
                r: dD.h
              }), (0, Zm.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: dD.e,
                cy: dD.e,
                r: dD.g
              }), null !== dm && (0, Zm.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, dD.w)(dm, Um, dD.e, dD.g, dD.h)
              })]
            }), Pm.map((mm => {
              const Hm = (0, dD.C)(mm, Um);
              return (0, Zm.jsx)("div", {
                className: jm()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: mm === dm
                }),
                style: {
                  left: `calc(50% + ${dD.d*Math.cos(Hm)}rem)`,
                  top: `calc(50% + ${dD.d*Math.sin(Hm)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === Bm || void 0 === Bm ? void 0 : Bm(mm)) || void 0,
                children: Am(mm)
              }, mm)
            })), (0, Zm.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Dm
            })]
          })
        })
      },
      DD = HA.f.length,
      BD = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = xD("chat", XU.n), Um = (0, RA.o)(), dm = (0, RA.k)(), Am = mm => void 0 !== dm[HA.f[mm]];
        return (0, Px.e)(XU.j, (() => {
          Hm.open || (0, HD.e)() || (0, UD.p)() || "inGame" !== Pm.d.get("gameState") || (0, HU.o)() || !(0, cU.b)() || Hm.show()
        })), (0, Px.e)(XU.c, (mm => {
          Hm.open && Hm.aim(mm, DD)
        })), (0, Px.e)(XU.i, (() => {
          var mm;
          if (!Hm.open) return;
          const dm = Hm.pickedRef.current;
          null !== dm ? HA.j.claim(performance.now()) && (Hm.close(), null === (mm = (0, cU.b)()) || void 0 === mm || mm.sendLine(Um[dm])) : Hm.close()
        })), (0, Px.e)(XU.e, Hm.close), Hm.open ? (0, Zm.jsx)(AD, {
          className: "QuickChatWheel",
          slotCount: DD,
          picked: Hm.picked,
          slotLabel: mm => Um[mm],
          renderSlot: mm => Um[mm],
          maskedSlot: Am,
          centre: null === Hm.picked ? mm("controller:quickChatPick") : (0, Zm.jsx)("span", {
            "data-replay-mask-text": Am(Hm.picked) || void 0,
            children: Um[Hm.picked]
          })
        }) : null
      },
      PD = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = xD("actionButton", UD.r), [Um, dm] = (0, Xm.useState)([]);
        if ((0, Px.e)(UD.m, (mm => {
            Hm.open || (0, HD.e)() || (0, XU.b)() || "inGame" !== Pm.d.get("gameState") || (0, HU.o)() || (dm(mm), Hm.show())
          })), (0, Px.e)(UD.e, (mm => {
            Hm.open && Hm.aim(mm, Um.length)
          })), (0, Px.e)(UD.k, (() => {
            if (!Hm.open) return;
            const mm = Hm.pickedRef.current;
            Hm.close(), null !== mm && Lm.l.Oh(UD.n, Um[mm])
          })), (0, Px.e)(UD.i, Hm.close), !Hm.open) return null;
        const Am = null !== Hm.picked ? Um[Hm.picked] : null;
        return (0, Zm.jsx)(AD, {
          className: "ActionWheel",
          slotCount: Um.length,
          picked: Hm.picked,
          slotLabel: Hm => {
            const dm = Um[Hm];
            return "reload" === dm.kind ? mm("controller:gameplayReload") : "customButton" === dm.kind ? dm.description || dm.icon : "touchButton" === dm.kind && "string" === typeof dm.label ? dm.label : ""
          },
          renderSlot: mm => (0, Zm.jsx)(lx, {
            action: Um[mm]
          }),
          centre: Am ? (0, Zm.jsx)(lx, {
            action: Am
          }) : mm("controller:actionWheelPick")
        })
      };
    var LD = Um(92);
    const FD = () => ((0, Xm.useEffect)((() => {
        var mm, Hm;
        const Um = (0, Im.o)(document.getElementById("root")),
          dm = (0, am.e)(),
          xm = (() => {
            const mm = [Lm.l.subscribe(Wd.g, (() => {
                wd("blockBreak")
              })), Lm.l.subscribe("damagedByOtherPlayer", (0, Vd.n)((() => {
                wd("damage")
              }))), Lm.l.subscribe("yourAttackHit", (0, Vd.n)((mm => {
                let {
                  hitSelf: Hm
                } = mm;
                Hm || wd("hit")
              })))],
              Hm = Dm.d.onActivePadChanged((mm => {
                mm && wd("connect")
              }));
            return () => {
              for (const Hm of mm) Lm.l.unsubscribe(Hm);
              Hm()
            }
          })(),
          Am = (() => {
            const mm = new xx({
              getVisitId: dx.f,
              peekVisitId: dx.t,
              readReportedVisitId: () => {
                const mm = Ux.i.getItem(Ax);
                return "string" === typeof mm ? mm : null
              },
              writeReportedVisitId: mm => {
                Ux.i.setItem(Ax, mm)
              },
              isPadActive: am.j,
              getPadFamily: () => {
                var mm, Hm;
                return null !== (mm = null === (Hm = Dm.d.getActivePad()) || void 0 === Hm ? void 0 : Hm.family) && void 0 !== mm ? mm : null
              },
              canReport: mx.isBloxdGa4Ready,
              getInputType: Hx.c,
              report: mx.logControllerUsedToGtag
            });
            let Hm = 0,
              Um = null;
            const dm = xm => {
                null === Um && ("notReady" !== mm.check(xm) || null !== Um || Hm >= 20 || (Hm++, Um = setTimeout((() => {
                  Um = null, dm(!1)
                }), 3e3)))
              },
              xm = Lm.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                dm(!0)
              })),
              Am = (0, dx.p)((() => {
                Hm = 0, dm(!0)
              }));
            return () => {
              Lm.l.unsubscribe(xm), Am(), null !== Um && clearTimeout(Um)
            }
          })(),
          Bm = Dm.d.onFrame(((mm, Hm, Um) => {
            const dm = (0, am.q)(mm, Um);
            hm.c.dispatch(mm, Hm, dm)
          }));
        let Fm = null !== (mm = null === (Hm = Dm.d.getActivePad()) || void 0 === Hm ? void 0 : Hm.family) && void 0 !== mm ? mm : null;
        const km = Dm.d.onActivePadChanged((mm => {
            var Hm, Um;
            (hm.c.reset(), (0, am.v)(), Lm.l.Oh(Dm.b, mm), (null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.family) && void 0 !== Hm ? Hm : null) !== Fm) && (Fm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.family) && void 0 !== Um ? Um : null, Lm.l.Oh(bm.c, (0, bm.h)()));
            !mm && (0, am.j)() && (0, am.y)(Pm.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Rm = () => {
            "visible" !== document.visibilityState && hm.c.clear()
          },
          lm = () => {
            hm.c.clear()
          };
        document.addEventListener("visibilitychange", Rm), window.addEventListener("blur", lm), Dm.d.start(), (0, Yd.j)();
        const Nm = null;
        return () => {
          Um(), dm(), xm(), Am(), Bm(), km(), document.removeEventListener("visibilitychange", Rm), window.removeEventListener("blur", lm), Dm.d.stop(), null === Nm || void 0 === Nm || Nm()
        }
      }), []), (0, Zm.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Zm.jsx)(Qx, {}), (0, Zm.jsx)(Cx, {}), (0, Zm.jsx)(nx, {}), (0, Zm.jsx)(qA, {}), (0, Zm.jsx)(mD, {}), (0, Zm.jsx)(BD, {}), (0, Zm.jsx)(PD, {})]
      })),
      hD = () => LD.featureFlags.useControllerSupport ? (0, Zm.jsx)(FD, {}) : null;
    var bD = Um(13038),
      aD = Um(13735);
    const kD = new Set(Yd.i),
      RD = mm => `${aD.g}${(0,bm.k)()}/${mm}`,
      lD = mm => {
        if (!(0, aD.e)(mm)) return null;
        const [Hm, Um] = mm.slice(aD.g.length).split("/");
        return (0, bD.e)(Hm) && kD.has(Um) ? (0, Yd.g)(Hm, Um) : null
      };
    var ID = Um(13737);
    const ND = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, am.B)(), {
          gameState: Um,
          isUiHidden: dm
        } = (0, Pm.l)(["gameState", "isUiHidden"]), {
          hideButtonHints: Am,
          sneakMode: Dm
        } = (0, bm.o)(), [Bm, Lm] = (0, Xm.useState)(ID.e);
        return (0, Px.e)(Kx.k, Lm), Hm && !dm && "inGame" === Um && Bm ? (0, Zm.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Am && (0, Zm.jsx)(kx, {
            glyph: (0, Fm.g)("toggle" === Dm ? "sneak" : "sneakToggle")
          }), (0, Zm.jsx)("span", {
            children: mm("controller:gameplaySneaking")
          })]
        }) : null
      },
      sD = 12,
      pD = mm => {
        let {
          trigger: Hm,
          className: Um,
          children: dm
        } = mm;
        const xm = (0, Xm.useRef)(null);
        return (0, Xm.useEffect)((() => {
          let mm = 0;
          const Um = (0, cm.i)(Hm, "y"),
            dm = () => {
              mm = requestAnimationFrame(dm);
              const Am = xm.current;
              if (!Am || null === Hm || void 0 === Hm || !Hm.isConnected) return;
              const {
                left: Dm,
                top: Bm
              } = function(mm, Hm, Um) {
                let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Am = mm.left + mm.width / 2,
                  Dm = Math.max(sD, Um.width - sD - Hm.width),
                  Bm = Math.min(Math.max(Am - Hm.width / 2, sD), Dm),
                  Pm = Um.height - dm;
                let Lm = 0,
                  Fm = Pm;
                if (xm) {
                  const mm = Math.max(0, xm.top),
                    dm = Math.min(Pm, xm.bottom);
                  dm - mm >= Math.max(Um.height / 2, Hm.height + 24) && (Lm = mm, Fm = dm)
                }
                const hm = mm.top + mm.height / 2 < (Lm + Fm) / 2 ? Fm - sD - Hm.height : Lm + sD;
                return {
                  left: Bm,
                  top: Math.max(sD, hm)
                }
              }(Hm.getBoundingClientRect(), {
                width: Am.offsetWidth,
                height: Am.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(CA)) || 0, null !== Um && void 0 !== Um && Um.isConnected ? Um.getBoundingClientRect() : null);
              Am.style.transform = `translate3d(${Math.round(Dm)}px, ${Math.round(Bm)}px, 0)`, Am.style.visibility = "visible"
            };
          return dm(), () => {
            cancelAnimationFrame(mm)
          }
        }), [Hm]), (0, Zm.jsx)("div", {
          ref: xm,
          className: Um,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: dm
        })
      };
    var MD = Um(1844),
      KD = Um(13742),
      QD = Um(1946),
      qD = Um(5004),
      cD = Um(13751),
      vD = Um(13760);
    const XD = {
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
      tD = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, am.B)(), Um = (0, KD.b)(), dm = (0, tx.n)("_tasks"), Am = (0, tx.n)("_availableLeaderboards");
        if (!Hm) return null;
        const Dm = (mm => {
          let {
            hasShop: Hm,
            hasTasksOrLeaderboards: Um,
            canInvite: dm
          } = mm;
          const xm = [];
          return Hm && xm.push("shop"), Um && xm.push("tasks"), dm && xm.push("invite"), xm.push("leave"), xm
        })({
          hasShop: Um,
          hasTasksOrLeaderboards: !(!dm && !Am),
          canInvite: (0, qD.c)()
        });
        return (0, Zm.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Dm.map((Hm => {
            const {
              icon: Um,
              labelKey: dm
            } = XD[Hm], xm = "leave" === Hm ? QD.N : QD.d;
            return (0, Zm.jsx)(xm, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (mm => {
                  switch (mm) {
                    case "shop":
                      return Lm.l.Oh(vD.l), void UU.d.openPage(mU.q.SHOP);
                    case "tasks":
                      return void UU.d.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, qD.j)();
                    case "leave":
                      (0, cD.d)()
                  }
                })(Hm)
              },
              children: (0, Zm.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Zm.jsx)(MD.d, {
                  name: Um
                }), (0, Zm.jsx)("span", {
                  children: mm(dm)
                })]
              })
            }, Hm)
          }))
        })
      };
    var jD = Um(2672);
    const ZD = km.q,
      CD = ["forward", "backward", "left", "right", "sprint"],
      nD = mm => mm.ctrlKey || mm.altKey || "Alt" === mm.key || "ArrowUp" === mm.key || "ArrowDown" === mm.key || "Tab" === mm.code || "/" === mm.key || "Slash" === mm.code;
    class oD {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(km.S).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(mm) {
        this.armed = mm
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Hm ? !mm.repeat && this.swallowedKeys.delete(mm.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(mm.code),
          continues: !1
        } : "Escape" === mm.key || mm.repeat && !this.swallowedKeys.has(mm.code) ? {
          swallow: !1,
          continues: !1
        } : Um ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(mm.code), {
          swallow: !0,
          continues: (0, am.g)(mm)
        })
      }
      onKeyUp(mm) {
        return this.swallowedKeys.delete(mm.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xm = (0, km.m)(mm.values, this.previousHeld),
          Am = null === Um ? -1 : (0, km.j)(Um),
          Dm = Am >= 0 && xm[Am] && !this.previousHeld[Am],
          Bm = xm.some(((mm, Hm) => mm && !this.previousHeld[Hm] && Hm !== Am)),
          Pm = Math.hypot(mm.leftStick.x, mm.leftStick.y) >= ZD,
          Lm = Math.hypot(mm.rightStick.x, mm.rightStick.y) >= ZD,
          Fm = Pm && !this.leftStickWasPressed || Lm && !this.rightStickWasPressed;
        this.previousHeld = xm, this.leftStickWasPressed = Pm, this.rightStickWasPressed = Lm;
        let hm = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, hm = !0);
        const bm = !Hm && Dm && !dm,
          am = !bm && this.armed && !Hm && (Bm || Fm);
        return (bm || am) && (this.consumeNextFrame = !0, this.consumeAfterContinue = am, hm = !0), {
          continues: am,
          back: bm,
          consumeHeld: hm
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const zD = new Set([...jD.j, ...jD.J]),
      JD = mm => ((mm, Hm, Um) => {
        const dm = Object.keys(Hm).filter((dm => !Um.has(dm) && Hm[dm].includes(mm)));
        return dm.length > 0 && dm.every((mm => CD.includes(mm)))
      })(mm, jD.A, zD),
      uD = (mm, Hm, Um) => {
        const dm = new oD,
          xm = mm => {
            if (!mm.isTrusted) return;
            const {
              swallow: Um,
              continues: xm
            } = dm.onKeyDown(mm, !(0, am.E)(mm) || (0, Ed.j)() || (0, HU.o)(), JD(mm.code));
            Um && (mm.stopImmediatePropagation(), nD(mm) && mm.preventDefault()), xm && ((0, am.y)("keyboardMouse"), Hm())
          },
          Am = mm => {
            mm.isTrusted && dm.onKeyUp(mm) && (mm.stopImmediatePropagation(), nD(mm) && mm.preventDefault())
          },
          Bm = () => {
            dm.forgetKeys()
          };
        window.addEventListener("keydown", xm, !0), window.addEventListener("keyup", Am, !0), window.addEventListener("blur", Bm);
        const Pm = Dm.d.onFrame((mm => {
            const xm = hm.c.getActiveConsumerName(),
              Am = Um(),
              Dm = Am ? (0, Fm.g)("menuBack") : null,
              Bm = null !== xm && "gameplay" !== xm,
              {
                continues: Pm,
                back: Lm,
                consumeHeld: km
              } = dm.onPadFrame(mm, Bm, Dm, (0, am.n)(mm));
            if (km) {
              const mm = (0, bm.h)().swapSticks ? "right" : "left";
              hm.c.consumeAllHeld(dm.consumeLeavesMoveStick() ? mm : null)
            }
            Lm ? null === Am || void 0 === Am || Am() : Pm && Hm()
          })),
          Lm = (0, Ed.k)(`pressToContinue:${mm}`, (() => dm.blocksGameplay()));
        return {
          setArmed: mm => {
            dm.setArmed(mm)
          },
          dispose: () => {
            window.removeEventListener("keydown", xm, !0), window.removeEventListener("keyup", Am, !0), window.removeEventListener("blur", Bm), Pm(), Lm()
          }
        }
      };
    var TD = Um(11135),
      eD = Um(7056),
      SD = Um(5958),
      rD = Um(13047);
    const gD = mm => {
        let {
          text: Hm
        } = mm;
        return (0, Zm.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Hm
        })
      },
      yD = mm => {
        let {
          label: Hm,
          hint: Um,
          options: dm,
          value: Am,
          onChange: Dm
        } = mm;
        const {
          t: Bm
        } = (0, xm.I)();
        return (0, Zm.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Zm.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Zm.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Zm.jsx)("div", {
                className: "SliderText",
                children: Hm
              }), Um && (0, Zm.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Um
              })]
            }), (0, Zm.jsx)(SD.d, {
              options: dm.map((mm => ({
                label: "label" in mm ? mm.label : Bm(mm.labelKey),
                value: mm.value
              }))),
              value: Am,
              onChange: mm => {
                Dm(mm.value)
              }
            })]
          })
        })
      },
      ED = mm => {
        let {
          settingKey: Hm,
          label: Um,
          range: dm,
          format: xm
        } = mm;
        const Am = (0, bm.o)();
        return (0, Zm.jsx)(TD.f, {
          name: Um,
          min: dm.min,
          max: dm.max,
          step: dm.step,
          padStep: dm.step,
          initValue: Am[Hm],
          format: xm,
          onChange: mm => {
            (0, bm.n)({
              [Hm]: (0, rD.w)(mm, dm)
            })
          }
        })
      };
    var VD = Um(13764),
      WD = Um(13768);
    const OD = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      fD = mm => mm instanceof DOMException && ("SecurityError" === mm.name || "NotAllowedError" === mm.name),
      GD = mm => {
        const [Hm] = [...mm.controllers].sort(((mm, Hm) => WD.r[mm] - WD.r[Hm]));
        return WD.o[Hm]
      },
      wD = mm => {
        (0, VD.d)().allowPhoneMotion().catch((Hm => {
          mm && fD(Hm) ? mm() : console.warn("Could not enable the motion sensor", Hm)
        }))
      },
      YD = mm => {
        let {
          status: Hm
        } = mm;
        const {
          t: Um
        } = (0, xm.I)(), [dm, Am] = (0, Xm.useState)(null), Dm = `${Hm.controllers.join(",")}|${Hm.phoneMotion}`;
        (0, Xm.useEffect)((() => {
          Am(null)
        }), [Dm]);
        const Bm = () => {
          (0, VD.d)().connectController().then((mm => {
            Am(mm > 0 ? "openFailed" : null)
          })).catch((mm => {
            fD(mm) ? Am("needsClick") : console.warn("Could not connect motion controller", mm)
          }))
        };
        if (Hm.hidSupported) {
          let mm = Um("controller:settingsGyroConnectHint");
          return "needsClick" === dm ? mm = Um("controller:settingsGyroConnectNeedsClick") : "openFailed" === dm ? mm = Um("controller:settingsGyroOpenFailed") : Hm.controllers.length > 0 && (mm = Um("controller:settingsGyroConnected", {
            name: GD(Hm)
          })), (0, Zm.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Zm.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Zm.jsx)("div", {
                className: "ControllerSettingsHint",
                children: mm
              }), (0, Zm.jsx)(QD.d, {
                onClick: Bm,
                children: Um("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Hm.phoneMotion) return (0, Zm.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Zm.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === dm && (0, Zm.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Um("controller:settingsGyroAllowNeedsTap")
            }), (0, Zm.jsx)(QD.d, {
              onClick: () => {
                wD((() => {
                  Am("needsTap")
                }))
              },
              children: Um("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Pm = "denied" === (Lm = Hm.phoneMotion) && (0, LD.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : OD[Lm];
        var Lm;
        return Pm ? (0, Zm.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Um(Pm)
        }) : null
      },
      iD = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, bm.o)(), Um = (0, VD.e)(), dm = (0, am.C)(), Am = !Um.hidSupported && Um.phoneSupported && !Um.padConnected, Dm = (Um.hidSupported || Um.phoneSupported) && !Am, Bm = (0, Fm.g)("pause");
        return (0, Zm.jsxs)(Zm.Fragment, {
          children: [(0, Zm.jsx)(gD, {
            text: mm("controller:settingsGyro")
          }), Am && (0, Zm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsGyroPhoneNeedsController")
          }), !Dm && !Am && (0, Zm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm(Um.hidBlocked || Um.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Dm && (0, Zm.jsx)(TD.c, {
            label: mm(Um.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Hm.gyroAiming,
            onClick: mm => {
              var Hm, Um;
              (0, bm.n)({
                gyroAiming: mm
              });
              const dm = null === (Hm = null === (Um = navigator.userActivation) || void 0 === Um ? void 0 : Um.isActive) || void 0 === Hm || Hm;
              if (!mm || !dm) return;
              const xm = (0, VD.d)(),
                Am = xm.getStatus();
              Am.hidSupported ? xm.connectControllerIfNoneGranted().catch((mm => {
                console.warn("Motion controller picker unavailable", mm)
              })) : "needsPermission" === Am.phoneMotion && wD()
            },
            circleInfoText: mm(Um.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Dm && Um.hidSupported && (0, Zm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsGyroSteamHint")
          }), Dm && Hm.gyroAiming && (0, Zm.jsxs)(Zm.Fragment, {
            children: [(0, Zm.jsx)(YD, {
              status: Um
            }), (0, Zm.jsx)(ED, {
              settingKey: "gyroSensitivity",
              label: mm("controller:settingsGyroSensitivity"),
              range: rD.K,
              format: rD.E
            }), (0, Zm.jsx)(yD, {
              label: mm("controller:settingsGyroActivation"),
              hint: "aiming" === Hm.gyroActivation && (0, Zm.jsx)(eD.b, {
                text: mm("controller:settingsGyroAimingHint", {
                  button: eD.d
                }),
                glyph: (0, Fm.g)("use")
              }),
              options: rD.J,
              value: Hm.gyroActivation,
              onChange: mm => {
                (0, bm.n)({
                  gyroActivation: mm
                })
              }
            }), "button" === Hm.gyroActivation && (0, Zm.jsx)(yD, {
              label: mm("controller:settingsGyroButton"),
              hint: mm("controller:settingsGyroButtonHint"),
              options: rD.r.filter((mm => mm !== Bm || mm === Hm.gyroButton)).map((mm => ({
                label: ax(dm, mm),
                value: mm
              }))),
              value: Hm.gyroButton,
              onChange: mm => {
                (0, bm.n)({
                  gyroButton: mm
                })
              }
            })]
          })]
        })
      };
    var mB = Um(2202);
    const HB = () => {
      const {
        t: mm
      } = (0, xm.I)(), Hm = (0, bm.o)(), Um = (0, am.C)();
      return (0, Zm.jsxs)(Zm.Fragment, {
        children: [(0, Zm.jsx)(gD, {
          text: mm("controller:settingsAccessibility")
        }), (0, Zm.jsx)(TD.c, {
          label: mm("controller:settingsSwapConfirmBack"),
          checked: (0, Fm.E)(Hm.swapConfirmBack, Um),
          onClick: mm => {
            (0, bm.n)({
              swapConfirmBack: mm === (0, Fm.E)(null, Um) ? null : mm
            }), mB.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: mm("controller:settingsSwapConfirmBackInfo")
        }), (0, Zm.jsx)(yD, {
          label: mm("controller:settingsButtonRepeat"),
          hint: mm("controller:settingsButtonRepeatHint"),
          options: rD.p,
          value: Hm.buttonRepeat,
          onChange: mm => {
            (0, bm.n)({
              buttonRepeat: mm
            })
          }
        }), (0, Zm.jsx)(yD, {
          label: mm("controller:settingsTapHoldTime"),
          hint: mm("controller:settingsTapHoldTimeHint"),
          options: rD.lb,
          value: Hm.tapHoldTime,
          onChange: mm => {
            (0, bm.n)({
              tapHoldTime: mm
            })
          }
        }), (0, Zm.jsx)(yD, {
          label: mm("controller:settingsEmoteButton"),
          hint: mm("wheel" === Hm.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: rD.C,
          value: Hm.emoteButton,
          onChange: mm => {
            (0, bm.n)({
              emoteButton: mm
            })
          }
        }), (0, Zm.jsx)(yD, {
          label: mm("controller:settingsAttackMode"),
          hint: mm("toggle" === Hm.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: rD.o,
          value: Hm.attackMode,
          onChange: mm => {
            (0, bm.n)({
              attackMode: mm
            })
          }
        }), (0, Zm.jsx)(TD.c, {
          label: mm("controller:settingsLargePointer"),
          checked: Hm.largePointer,
          onClick: mm => {
            (0, bm.n)({
              largePointer: mm
            })
          },
          circleInfoText: mm("controller:settingsLargePointerInfo")
        })]
      })
    };
    var UB = Um(13772);
    const dB = new class {
        constructor(mm) {
          this.router = mm, this.current = null
        }
        claim(mm, Hm) {
          const Um = this.current;
          Um && (this.current = null, Um.release(), Um.onTakenOver());
          const dm = this.router.register({
              ...mm,
              name: "capture"
            }),
            xm = {
              release: dm,
              onTakenOver: Hm
            };
          return this.current = xm, () => {
            this.current === xm && (this.current = null), dm()
          }
        }
      }(hm.c),
      xB = mm => {
        (0, Xm.useEffect)((() => {
          if (!mm) return;
          const Hm = mm();
          let Um = !1;
          const dm = () => {
              Um || (Um = !0, Hm.onEnd())
            },
            xm = dB.claim({
              isActive: () => !Um,
              onFrame: mm => {
                Hm.onFrame(mm, dm)
              }
            }, dm),
            Am = void 0 === Hm.timeoutMs ? void 0 : window.setTimeout(dm, Hm.timeoutMs),
            Dm = mm => {
              "Escape" === mm.key && (mm.preventDefault(), mm.stopPropagation(), dm())
            };
          return window.addEventListener("keydown", Dm, !0), () => {
            Um = !0, xm(), window.clearTimeout(Am), window.removeEventListener("keydown", Dm, !0)
          }
        }), [mm])
      },
      AB = mm => {
        let {
          row: Hm,
          capturing: Um,
          onCapture: dm,
          holdFillRef: Am,
          onRebind: Dm,
          swapped: Bm
        } = mm;
        const {
          t: Pm
        } = (0, xm.I)();
        if ("fixed" === Hm.kind) return (0, Zm.jsx)(IA.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Zm.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Zm.jsx)("div", {
              className: "ControlName",
              children: Pm(Hm.labelKey)
            }), (0, Zm.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Zm.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Zm.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Zm.jsx)(kx, {
                    glyph: "move" === Hm.stick ? (0, Fm.o)() : (0, Fm.n)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Lm
        } = Hm, hm = (0, Fm.g)(Lm), bm = (0, Fm.i)(Lm), am = hm !== bm && (0, Fm.c)(Lm, bm);
        return (0, Zm.jsxs)(IA.d, {
          level: 2,
          surface: "panel",
          className: jm()("ControlRow PadControlRow", {
            Capturing: Um
          }),
          children: [(0, Zm.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Zm.jsx)("div", {
              className: "ControlName",
              children: Pm(rD.k[Lm])
            }), (0, Zm.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Um && (0, Zm.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Zm.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dm(Lm)
                  },
                  children: (0, Zm.jsx)(kx, {
                    glyph: hm
                  })
                }), am && (0, Zm.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Pm("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Dm(Lm, bm)
                  },
                  children: (0, Zm.jsx)(MD.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), Um && (0, Zm.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Zm.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Zm.jsx)("span", {
                    children: Pm("controller:settingsCapturePrompt")
                  }), (0, Zm.jsx)("div", {
                    ref: Am,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Zm.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    dm(null)
                  },
                  children: "\xd7"
                })]
              }), Um && (0, Zm.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Zm.jsx)(eD.b, {
                  text: Pm((0, Fm.c)(Lm, (0, Fm.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: eD.d
                  }),
                  glyph: (0, Fm.g)("menuBack")
                })
              })]
            })]
          }), Bm.map((mm => (0, Zm.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Zm.jsx)(eD.b, {
              text: Pm("controller:settingsSwapNotice", {
                action: Pm(rD.k[mm]),
                button: eD.d
              }),
              glyph: (0, Fm.g)(mm)
            })
          }, mm))), Um && (0, Zm.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${rD.v}ms`
            }
          })]
        })
      },
      DB = [],
      BB = mm => {
        let {
          layoutSetting: Hm
        } = mm;
        const {
          t: Um
        } = (0, xm.I)(), dm = (0, bm.o)();
        (0, am.C)();
        const Am = (0, Xm.useRef)(null),
          [Dm, Bm] = (0, Xm.useState)(null),
          Pm = (0, Xm.useCallback)(((mm, Hm) => {
            const Um = (0, bm.h)().bindings;
            (0, Fm.y)(mm, Hm);
            const dm = (0, Fm.s)(Um, mm);
            Bm(dm.length > 0 ? {
              action: mm,
              swapped: dm
            } : null)
          }), []),
          [Lm, Rm] = ((mm, Hm) => {
            const [Um, dm] = (0, Xm.useState)(null), xm = (0, Xm.useMemo)((() => Um ? () => {
              const xm = (0, Fm.g)("menuBack"),
                Am = new rD.e(xm, (0, Fm.g)("menuConfirm"), (mm => (0, Fm.c)(Um, mm)));
              return {
                onFrame: (dm, Dm) => {
                  var Bm;
                  const Pm = dm.frame.timestampMs,
                    Lm = Am.update({
                      ...dm,
                      isDown: mm => (0, km.B)(dm.frame.values, mm)
                    }, Pm);
                  null === (Bm = mm.current) || void 0 === Bm || Bm.style.setProperty("width", 100 * Am.getBindHoldProgress(Pm) + "%"), Lm && ("bind" === Lm.kind ? (hm.c.consumeButton(Lm.button), Hm(Um, Lm.button)) : hm.c.consumeButton(xm), Dm())
                },
                onEnd: () => {
                  dm(null)
                },
                timeoutMs: rD.v
              }
            } : null), [Um, mm, Hm]);
            return xB(xm), [Um, dm]
          })(Am, Pm),
          lm = mm => {
            mm && Bm(null), Rm(mm)
          };
        (0, Xm.useEffect)((() => {
          if (!Dm) return;
          const mm = window.setTimeout((() => {
            Bm(null)
          }), rD.ib);
          return () => {
            window.clearTimeout(mm)
          }
        }), [Dm]);
        const Im = !dm.swapSticks && 0 === Object.keys(dm.bindings).length;
        return (0, Zm.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Zm.jsx)("div", {
            className: "SliderText",
            children: Um("controller:settingsRemap")
          }), (0, Zm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Um("controller:settingsRemapHint")
          }), (0, Zm.jsx)(QD.N, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Im,
            onClick: () => {
              lm(null), Bm(null), (0, Fm.C)()
            },
            children: Um("controller:settingsResetAll")
          }), Hm, rD.cb.map(((mm, Hm) => (0, Zm.jsx)(UB.c, {
            title: Um(mm.titleKey),
            defaultOpen: 0 === Hm,
            children: mm.rows.map((mm => (0, Zm.jsx)(AB, {
              row: mm,
              capturing: "action" === mm.kind && mm.action === Lm,
              onCapture: lm,
              holdFillRef: Am,
              onRebind: Pm,
              swapped: "action" === mm.kind && (null === Dm || void 0 === Dm ? void 0 : Dm.action) === mm.action ? Dm.swapped : DB
            }, "action" === mm.kind ? mm.action : mm.labelKey)))
          }, mm.titleKey)))]
        })
      },
      PB = mm => {
        let {
          deadzone: Hm,
          dotRef: Um,
          labelKey: dm
        } = mm;
        const {
          t: Am
        } = (0, xm.I)();
        return (0, Zm.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Zm.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Zm.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Hm + "%",
                height: 100 * Hm + "%"
              }
            }), (0, Zm.jsx)("div", {
              ref: Um,
              className: "ControllerTesterDot"
            })]
          }), (0, Zm.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Am(dm)
          })]
        })
      },
      LB = (mm, Hm, Um, dm) => {
        var xm;
        mm && (mm.style.left = 50 + 50 * Math.max(-1, Math.min(1, Hm.x)) + "%", mm.style.top = 50 + 50 * Math.max(-1, Math.min(1, Hm.y)) + "%", null === (xm = mm.parentElement) || void 0 === xm || xm.classList.toggle("Active", dm || Math.hypot(Hm.x, Hm.y) > Um))
      },
      FB = mm => {
        const Hm = {
            deadzone: mm.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Um = {
            deadzone: mm.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return mm.swapSticks ? {
          left: Um,
          right: Hm
        } : {
          left: Hm,
          right: Um
        }
      },
      hB = () => {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (() => {
          const [mm, Hm] = (0, Xm.useState)((() => Dm.d.getActivePad()));
          return (0, Px.e)(Dm.b, (() => {
            Hm(Dm.d.getActivePad())
          })), mm
        })(), Um = FB((0, bm.o)()), dm = (0, Xm.useRef)(null), Am = (0, Xm.useRef)(null), Bm = (0, Xm.useRef)([]), Pm = (0, Xm.useRef)(null), Lm = (0, Xm.useRef)(null), [am, Rm] = (mm => {
          const [Hm, Um] = (0, Xm.useState)(!1), dm = (0, Xm.useMemo)((() => Hm ? () => {
            const Hm = (0, Fm.g)("menuBack"),
              dm = new rD.h;
            return {
              onFrame: (Um, xm) => {
                var Am;
                const Dm = dm.update({
                  pressed: Um.wasPressed(Hm),
                  held: Um.isHeld(Hm)
                }, Um.frame.timestampMs);
                null === (Am = mm.current) || void 0 === Am || Am.style.setProperty("width", 100 * Dm + "%"), Dm >= 1 && (hm.c.consumeButton(Hm), xm())
              },
              onEnd: () => {
                Um(!1)
              }
            }
          } : null), [Hm, mm]);
          return xB(dm), [Hm, Um]
        })(Am);
        (0, Xm.useEffect)((() => {
          const mm = mm => {
            for (const Um of km.U) {
              const Hm = (0, km.j)(Um),
                dm = Bm.current[Hm];
              if (!dm) continue;
              const xm = mm.values[Hm];
              dm.classList.toggle("Pressed", xm >= km.q), (0, km.E)(Hm) && dm.style.setProperty("--trigger-fill", `${Math.round(100*xm)}%`)
            }
            const Hm = FB((0, bm.h)());
            LB(Pm.current, mm.leftStick, Hm.left.deadzone, mm.values[(0, km.j)("LS")] >= km.q), LB(Lm.current, mm.rightStick, Hm.right.deadzone, mm.values[(0, km.j)("RS")] >= km.q)
          };
          return Hm || mm((0, km.o)()), Dm.d.onFrame(mm)
        }), [Hm]), (0, Xm.useEffect)((() => {
          Hm || Rm(!1)
        }), [Hm, Rm]), (0, Xm.useEffect)((() => {
          var mm;
          am && (null === (mm = dm.current) || void 0 === mm || mm.scrollIntoView({
            block: "nearest"
          }))
        }), [am]);
        const lm = rD.$.find((mm => mm.value === (null === Hm || void 0 === Hm ? void 0 : Hm.family)));
        return (0, Zm.jsxs)("div", {
          ref: dm,
          className: jm()("SettingBox ControllerTester", {
            Testing: am
          }),
          children: [(0, Zm.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Zm.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Hm && (0, Zm.jsx)("div", {
                children: mm("controller:settingsTesterFamily", {
                  family: lm ? mm(lm.labelKey) : Hm.family
                })
              }), Hm && (0, Zm.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Hm.id
              }), !Hm && (0, Zm.jsx)("div", {
                children: mm("controller:settingsTesterNoPad")
              })]
            }), (Hm || am) && (0, Zm.jsx)(QD.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Rm(!am)
              },
              children: mm(am ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Hm && !am && (0, Zm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsTesterHint")
          }), am && (0, Zm.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Zm.jsx)(eD.b, {
              text: mm("controller:settingsTesterTesting", {
                button: eD.d
              }),
              glyph: (0, Fm.g)("menuBack")
            }), (0, Zm.jsx)("div", {
              ref: Am,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Zm.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Zm.jsx)(PB, {
              deadzone: Um.left.deadzone,
              dotRef: Pm,
              labelKey: Um.left.labelKey
            }), (0, Zm.jsx)("div", {
              className: "ControllerTesterButtons",
              children: km.U.map((mm => {
                const Um = (0, km.j)(mm);
                return (0, Zm.jsx)(IA.d, {
                  level: 2,
                  ref: mm => {
                    Bm.current[Um] = mm
                  },
                  className: (0, km.E)(Um) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Zm.jsx)(kx, {
                    glyph: mm,
                    family: null === Hm || void 0 === Hm ? void 0 : Hm.family
                  })
                }, mm)
              }))
            }), (0, Zm.jsx)(PB, {
              deadzone: Um.right.deadzone,
              dotRef: Lm,
              labelKey: Um.right.labelKey
            })]
          })]
        })
      },
      bB = (0, Xm.memo)((function() {
        const {
          t: mm
        } = (0, xm.I)(), Hm = (0, bm.o)(), [Um, dm] = (0, Xm.useState)(!1);
        return (0, Xm.useEffect)((() => {
          if (!Um) return;
          const mm = window.setTimeout((() => {
            dm(!1)
          }), rD.ib);
          return () => {
            window.clearTimeout(mm)
          }
        }), [Um]), (0, Zm.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Zm.jsx)(gD, {
            text: mm("controller:settingsLook")
          }), (0, Zm.jsx)(ED, {
            settingKey: "lookSensitivityX",
            label: mm("controller:settingsLookSensitivityX"),
            range: rD.db,
            format: rD.F
          }), (0, Zm.jsx)(ED, {
            settingKey: "lookSensitivityY",
            label: mm("controller:settingsLookSensitivityY"),
            range: rD.db,
            format: rD.F
          }), (0, Zm.jsx)(ED, {
            settingKey: "aimLookSensitivity",
            label: mm("controller:settingsAimLookSensitivity"),
            range: rD.n,
            format: rD.F
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsLookCurve"),
            hint: mm("controller:settingsLookCurveHint"),
            options: rD.U,
            value: Hm.lookCurve,
            onChange: mm => {
              (0, bm.n)({
                lookCurve: mm
              })
            }
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsInvertLookX"),
            checked: Hm.invertLookX,
            onClick: mm => {
              (0, bm.n)({
                invertLookX: mm
              })
            }
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsInvertLookY"),
            checked: Hm.invertLookY,
            onClick: mm => {
              (0, bm.n)({
                invertLookY: mm
              })
            }
          }), (0, Zm.jsx)(ED, {
            settingKey: "lookDeadzone",
            label: mm("controller:settingsLookDeadzone"),
            range: rD.B,
            format: rD.D
          }), (0, Zm.jsx)(iD, {}), (0, Zm.jsx)(gD, {
            text: mm("controller:settingsMovement")
          }), (0, Zm.jsx)(ED, {
            settingKey: "moveDeadzone",
            label: mm("controller:settingsMoveDeadzone"),
            range: rD.B,
            format: rD.D
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsAutoSprint"),
            checked: Hm.autoSprint,
            onClick: mm => {
              (0, bm.n)({
                autoSprint: mm
              })
            },
            circleInfoText: mm("controller:settingsAutoSprintInfo")
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsSneak"),
            options: rD.fb,
            value: Hm.sneakMode,
            onChange: mm => {
              (0, bm.n)({
                sneakMode: mm
              })
            }
          }), (0, Zm.jsx)(gD, {
            text: mm("controller:settingsButtons")
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsPromptFamily"),
            options: rD.$,
            value: Hm.promptFamily,
            onChange: mm => {
              (0, bm.n)({
                promptFamily: mm
              })
            }
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsHideButtonHints"),
            checked: Hm.hideButtonHints,
            onClick: mm => {
              (0, bm.n)({
                hideButtonHints: mm
              })
            }
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsVibration"),
            checked: Hm.vibration,
            onClick: mm => {
              (0, bm.n)({
                vibration: mm
              }), mm && wd("preview")
            }
          }), (0, Zm.jsx)(ED, {
            settingKey: "cursorSpeed",
            label: mm("controller:settingsCursorSpeed"),
            range: rD.y,
            format: rD.F
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsCursorMagnetism"),
            checked: Hm.cursorMagnetism,
            onClick: mm => {
              (0, bm.n)({
                cursorMagnetism: mm
              })
            }
          }), (0, Zm.jsx)(TD.c, {
            label: mm("controller:settingsMenuBackToCategories"),
            checked: Hm.menuBackToCategories,
            onClick: mm => {
              (0, bm.n)({
                menuBackToCategories: mm
              })
            }
          }), (0, Zm.jsx)(BB, {
            layoutSetting: (0, Zm.jsxs)(Zm.Fragment, {
              children: [Fm.f.map((Um => (0, Zm.jsx)(TD.c, {
                label: mm(rD.Q[Um]),
                checked: (0, Fm.v)(Um, Hm),
                onClick: mm => {
                  dm(!(0, Fm.F)(Um, mm))
                }
              }, Um))), Um && (0, Zm.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: mm("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Zm.jsx)(HB, {}), (0, Zm.jsx)(gD, {
            text: mm("controller:settingsAlternatives")
          }), (0, Zm.jsx)("div", {
            className: "ControllerSettingsHint",
            children: mm("controller:settingsAlternativesHint")
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsMenuNavigation"),
            hint: mm("controller:settingsMenuNavigationHint"),
            options: rD.X,
            value: Hm.menuNavigation,
            onChange: mm => {
              (0, bm.n)({
                menuNavigation: mm
              })
            }
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsInventoryNavigation"),
            hint: mm("controller:settingsInventoryNavigationHint"),
            options: rD.M,
            value: Hm.inventoryNavigation,
            onChange: mm => {
              (0, bm.n)({
                inventoryNavigation: mm
              })
            }
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsQuickChat"),
            hint: mm("controller:settingsQuickChatHint"),
            options: rD.bb,
            value: Hm.quickChat,
            onChange: mm => {
              (0, bm.n)({
                quickChat: mm
              })
            }
          }), (0, Zm.jsx)(yD, {
            label: mm("controller:settingsLeaderboardButton"),
            hint: mm("controller:settingsLeaderboardButtonHint"),
            options: rD.T,
            value: Hm.leaderboardButton,
            onChange: mm => {
              (0, bm.n)({
                leaderboardButton: mm
              })
            }
          }), (0, Zm.jsx)(gD, {
            text: mm("controller:settingsTester")
          }), (0, Zm.jsx)(hB, {})]
        })
      }));
    (0, xm.d)(dm);
    for (const IB of (0, Am.p)()) IB.connected ? Dm.d.handleConnectionEvent(IB) : Dm.d.handleDisconnectionEvent(IB);
    const aB = () => null !== Dm.d.getActivePad(),
      kB = () => GH.getState(),
      RB = () => GH.isSteppingSlots(),
      lB = (mm, Hm) => {
        const Um = yd.getFocused();
        yd.isActive() && Um && mm.contains(Um) && yd.setFocus(Hm, {
          scroll: !1
        })
      }
  },
  12996: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      d: () => Lm
    });
    var dm = Um(1905),
      xm = Um(1898);
    const Am = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Dm = "28de",
      Bm = new Set(["1205"]),
      Pm = (mm, Hm) => {
        const Um = (0, dm.c)(mm);
        if ((null === Um || void 0 === Um ? void 0 : Um.vendor) === Dm) return Bm.has(Um.product) ? "steamdeck" : "xbox";
        if (Um && Am[Um.vendor]) return Am[Um.vendor];
        if ((0, xm.d)(mm)) return "nintendo";
        const Pm = `${mm} ${null!==Hm&&void 0!==Hm?Hm:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Pm) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Pm) ? "nintendo" : /steam deck/.test(Pm) ? "steamdeck" : "xbox"
      },
      Lm = mm => {
        var Hm;
        return (null === (Hm = (0, dm.c)(mm)) || void 0 === Hm ? void 0 : Hm.vendor) === Dm
      }
  },
  13063: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm,
      d: () => Bm
    });
    var dm = Um(12994);
    const xm = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Am = new Set(["capture", "gameplay"]),
      Dm = ["Up", "Down", "Left", "Right"],
      Bm = mm => Dm.includes(mm),
      Pm = .25;
    const Lm = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(dm.S).fill(!1), this.previousHeld = new Array(dm.S).fill(!1), this.consumedButtons = new Array(dm.S).fill(!1), this.suppressedReleases = new Array(dm.S).fill(!1), this.wakeOwned = new Array(dm.S).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, dm.o)()
      }
      register(mm) {
        return this.consumers.has(mm.name) && console.warn(`Controller consumer "${mm.name}" registered twice; the newer one replaces it.`), this.consumers.set(mm.name, mm), () => {
          var Hm;
          this.consumers.get(mm.name) === mm && (this.activeName === mm.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Hm = this.peek) || void 0 === Hm ? void 0 : Hm.over) === mm.name && (this.peek = null), this.consumers.delete(mm.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(mm) {
        return this.held[(0, dm.j)(mm)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(dm.S).fill(!1), this.previousHeld = new Array(dm.S).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, dm.o)()
      }
      dispatch(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = mm, this.previousHeld = this.held, this.held = (0, dm.m)(mm.values, this.previousHeld);
        for (let Am = 0; Am < dm.S; Am++) this.suppressedReleases[Am] = !this.held[Am] && this.consumedButtons[Am], this.held[Am] || (this.consumedButtons[Am] = !1), this.wakeOwned[Am] && (this.held[Am] ? (this.consumedButtons[Am] = !0, this.wakeOwned[Am] = !1) : mm.values[Am] < dm.Q && (this.wakeOwned[Am] = !1));
        Math.hypot(mm.leftStick.x, mm.leftStick.y) < Pm && (this.leftStickConsumed = !1), Math.hypot(mm.rightStick.x, mm.rightStick.y) < Pm && (this.rightStickConsumed = !1);
        const xm = this.pickActive();
        if ((null === xm || void 0 === xm ? void 0 : xm.name) !== this.activeName) {
          var Dm, Bm, Lm, Fm, hm, bm;
          const mm = this.activeName,
            Hm = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Um = null !== (Dm = null === xm || void 0 === xm || null === (Bm = xm.peek) || void 0 === Bm ? void 0 : Bm.call(xm)) && void 0 !== Dm ? Dm : null,
            Am = null === mm && !!Um && !(null === (Lm = this.consumers.get(Um.over)) || void 0 === Lm || !Lm.onPeekFrame),
            Pm = Um && (Um.over === mm || Am) ? Um : null,
            am = null !== this.peek && this.peek.over === (null === xm || void 0 === xm ? void 0 : xm.name) ? this.peek : null;
          this.deactivateCurrent(null !== Pm, null !== am), this.activeName = null !== (Fm = null === xm || void 0 === xm ? void 0 : xm.name) && void 0 !== Fm ? Fm : null, null === mm || this.handOffPending || this.consumeAllHeld();
          const km = null === (hm = null !== Pm && void 0 !== Pm ? Pm : am) || void 0 === hm ? void 0 : hm.stick;
          "left" === km && Hm.left ? this.leftStickConsumed = !1 : "right" === km && Hm.right && (this.rightStickConsumed = !1), this.peek = Pm, xm || null === mm ? xm && (null === (bm = this.idleResume) || void 0 === bm ? void 0 : bm.name) === xm.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: mm,
            left: Hm.left && this.leftStickConsumed,
            right: Hm.right && this.rightStickConsumed
          }, xm && (this.idleResume = null);
          for (let xm = 0; xm < dm.S; xm++) this.previousHeld[xm] && !this.held[xm] && (this.suppressedReleases[xm] = !0)
        }
        var am, km;
        (this.handOffPending = !1, xm) && (Um && !Am.has(xm.name) && this.consumeWakePress(xm), xm.onFrame(this.buildInput(mm, Hm, Um)), this.peek && (null === (am = this.consumers.get(this.peek.over)) || void 0 === am || null === (km = am.onPeekFrame) || void 0 === km || km.call(am, this.buildInput(mm, Hm, !1, this.peek.stick))))
      }
      consumeWakePress(mm) {
        for (let xm = 0; xm < dm.S; xm++) {
          var Hm, Um;
          const Am = dm.U[xm];
          (null !== (Hm = null === (Um = mm.wakePressActs) || void 0 === Um ? void 0 : Um.call(mm, Am)) && void 0 !== Hm ? Hm : Dm.includes(Am)) || (this.held[xm] ? this.consumedButtons[xm] = !0 : this.lastFrame.values[xm] >= dm.M && (this.wakeOwned[xm] = !0))
        }
      }
      pickActive() {
        for (const mm of xm) {
          const Hm = this.consumers.get(mm);
          if (Hm && Hm.isActive()) return Hm
        }
        return null
      }
      deactivateCurrent() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Um, dm, xm, Am;
        this.activeName && (null === (Um = this.consumers.get(this.activeName)) || void 0 === Um || null === (dm = Um.onDeactivate) || void 0 === dm || dm.call(Um, mm));
        this.peek && !Hm && (null === (xm = this.consumers.get(this.peek.over)) || void 0 === xm || null === (Am = xm.onDeactivate) || void 0 === Am || Am.call(xm, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let xm = 0; xm < dm.S; xm++) this.held[xm] && (this.consumedButtons[xm] = !0);
        const {
          leftStick: Hm,
          rightStick: Um
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== mm && (this.leftStickConsumed || Math.hypot(Hm.x, Hm.y) >= Pm), this.rightStickConsumed = "right" !== mm && (this.rightStickConsumed || Math.hypot(Um.x, Um.y) >= Pm)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(mm) {
        const Hm = (0, dm.j)(mm);
        this.held[Hm] && (this.consumedButtons[Hm] = !0)
      }
      buildInput(mm, Hm, Um, xm) {
        const Am = this.held,
          Dm = this.previousHeld,
          Bm = xm ? new Array(dm.S).fill(!0) : [...this.consumedButtons],
          Pm = xm ? Bm : [...this.suppressedReleases],
          Lm = !this.leftStickConsumed && (!xm || "left" === xm),
          Fm = !this.rightStickConsumed && (!xm || "right" === xm);
        return {
          frame: mm,
          dtMs: Hm,
          isHeld: mm => {
            const Hm = (0, dm.j)(mm);
            return Am[Hm] && !Bm[Hm]
          },
          wasPressed: mm => {
            const Hm = (0, dm.j)(mm);
            return Am[Hm] && !Dm[Hm] && !Bm[Hm]
          },
          wasReleased: mm => {
            const Hm = (0, dm.j)(mm);
            return !Am[Hm] && Dm[Hm] && !Pm[Hm]
          },
          value: Hm => {
            const Um = (0, dm.j)(Hm);
            return Bm[Um] ? 0 : mm.values[Um]
          },
          leftStick: Lm ? mm.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: Fm ? mm.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Um
        }
      }
    }
  },
  13035: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm.c,
      g: () => bm.e,
      h: () => tm,
      k: () => jm,
      n: () => Zm,
      o: () => Cm
    });
    var dm = Um(50),
      xm = Um(1060),
      Am = Um(17),
      Dm = Um(1934),
      Bm = Um(25),
      Pm = Um(13038),
      Lm = Um(12994),
      Fm = Um(13026),
      hm = Um(12992),
      bm = Um(2699),
      am = Um(13047);
    const km = {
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
      Rm = "controllerSettings",
      lm = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Im = ["auto", ...Pm.d],
      Nm = mm => Hm => "number" === typeof Hm && Number.isFinite(Hm) ? (0, am.w)(Hm, mm) : void 0,
      sm = mm => "boolean" === typeof mm ? mm : void 0,
      pm = mm => Hm => (0, xm.l)(mm, Hm) ? Hm : void 0,
      Mm = {
        lookSensitivityX: Nm(am.db),
        lookSensitivityY: Nm(am.db),
        aimLookSensitivity: Nm(am.n),
        invertLookX: sm,
        invertLookY: sm,
        lookCurve: pm(Lm.I),
        lookDeadzone: Nm(am.B),
        moveDeadzone: Nm(am.B),
        swapSticks: sm,
        autoSprint: sm,
        sneakMode: pm(["toggle", "hold"]),
        tapHoldTime: pm(["short", "medium", "long"]),
        attackMode: pm(["hold", "toggle"]),
        promptFamily: pm(Im),
        hideButtonHints: sm,
        vibration: sm,
        cursorSpeed: Nm(am.y),
        cursorMagnetism: sm,
        buttonRepeat: pm(Lm.k),
        largePointer: sm,
        menuBackToCategories: sm,
        swapConfirmBack: sm,
        menuNavigation: pm(["hybrid", "focus", "cursor"]),
        inventoryNavigation: pm(["hybrid", "slot", "cursor"]),
        quickChat: pm(["wheel", "off"]),
        leaderboardButton: pm(["shop", "leaderboard"]),
        gyroAiming: sm,
        gyroSensitivity: Nm(am.K),
        gyroActivation: pm(["always", "aiming", "button"]),
        gyroButton: pm(Lm.U),
        emoteButton: pm(["tapHold", "wheel"])
      },
      Km = [{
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
      Qm = mm => {
        const Hm = {};
        if ("object" !== typeof mm || null === mm) return Hm;
        for (const [Um, dm] of Object.entries(mm)) Object.prototype.hasOwnProperty.call(Fm.h, Um) && (0, xm.l)(Lm.U, dm) && (Hm[Um] = dm);
        return Hm
      },
      qm = mm => {
        const Hm = {};
        for (const Um of Object.keys(km))("bindings" === Um ? Object.keys(mm.bindings).length > 0 : mm[Um] !== km[Um]) && (Hm[Um] = mm[Um]);
        0 !== Object.keys(Hm).length ? Bm.f.setItem(Rm, Hm) : Bm.f.removeItem(Rm)
      };
    let cm = (() => {
        const mm = Bm.f.getItem(Rm),
          Hm = (mm => {
            const Hm = "object" === typeof mm && null !== mm ? mm : {},
              Um = {
                ...km,
                bindings: Qm(Hm.bindings)
              };
            for (const xm of Object.keys(Mm)) {
              const mm = Mm[xm](Hm[xm]);
              void 0 !== mm && (Um[xm] = mm)
            }
            const dm = Object.keys(Hm).filter((mm => !!Object.prototype.hasOwnProperty.call(km, mm) && ("bindings" === mm ? "object" !== typeof Hm.bindings || null === Hm.bindings || Object.keys(Hm.bindings).length !== Object.keys(Um.bindings).length : Um[mm] !== Hm[mm])));
            return dm.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${dm.join(", ")}`), Um
          })(mm);
        return null !== mm && void 0 !== mm && qm(Hm), Hm
      })(),
      Xm = {
        ...cm,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const mm = {},
            Hm = new URLSearchParams(window.location.search);
          for (const {
              param: Um,
              key: dm
            }
            of Km) {
            const xm = Mm[dm](Hm.get(Um));
            void 0 !== xm && (mm[dm] = xm)
          }
          return mm
        })()
      };
    const tm = () => Xm,
      jm = () => {
        var mm, Hm;
        const Um = tm().promptFamily;
        return "auto" !== Um ? Um : null !== (mm = null === (Hm = hm.d.getActivePad()) || void 0 === Hm ? void 0 : Hm.family) && void 0 !== mm ? mm : "xbox"
      },
      Zm = mm => {
        const Hm = Xm;
        cm = {
          ...cm,
          ...mm
        }, qm(cm), Xm = {
          ...Xm,
          ...mm
        }, (mm => {
          Am.l.Oh(bm.e, Xm), lm.some((Hm => mm[Hm] !== Xm[Hm])) && Am.l.Oh(bm.c, Xm)
        })(Hm)
      },
      Cm = () => {
        const [mm, Hm] = (0, dm.useState)(Xm);
        return (0, Dm.e)(bm.e, Hm), mm
      }
  },
  13512: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm
    });
    const dm = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      xm = mm => dm.has(mm)
  },
  12992: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm.b,
      d: () => Rm
    });
    var dm = Um(12994),
      xm = Um(12996),
      Am = Um(12998),
      Dm = Um(13005),
      Bm = Um(1889),
      Pm = Um(1916),
      Lm = Um(1898),
      Fm = Um(13014),
      hm = Um(2699);
    const bm = Am.e.max,
      am = mm => {
        const Hm = new Array(dm.S).fill(0);
        for (let Um = 0; Um < dm.S && Um < mm.buttons.length; Um++) {
          const xm = mm.buttons[Um];
          Hm[Um] = xm.pressed && !(0, dm.E)(Um) ? Math.max(xm.value, dm.q) : xm.value
        }
        return Hm
      },
      km = (mm, Hm) => {
        var Um, dm;
        return {
          x: null !== (Um = mm.axes[Hm]) && void 0 !== Um ? Um : 0,
          y: null !== (dm = mm.axes[Hm + 1]) && void 0 !== dm ? dm : 0
        }
      };
    const Rm = new class {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm.d;
        this.readGamepads = mm, this.requireTrustedPads = Hm, this.nativeReader = Um, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, Bm.g)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = mm => {
          mm.isTrusted && this.trustedIndices.add(mm.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = mm => {
          this.trustedIndices.delete(mm.gamepad.index)
        }, this.Rb = mm => {
          if (this.rafId = 0, !this.running) return;
          const Hm = 0 === this.lastTimestampMs ? 16 : Math.min(100, mm - this.lastTimestampMs);
          this.lastTimestampMs = mm;
          try {
            this.poll(mm, Hm)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Rb))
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
          Hm = mm ? this.readPad(mm) : null;
        return Hm && Hm.id === this.activeInfo.id ? mm : null
      }
      poll(mm, Hm) {
        var Um, xm;
        const Dm = this.readPads();
        let Bm = null,
          Pm = !1;
        const Lm = [],
          Fm = Math.max(Dm.length, this.slots.length);
        for (let sm = 0; sm < Fm; sm++) {
          var hm;
          const Hm = sm < Dm.length ? Dm[sm] : null,
            Um = Hm ? this.readPad(Hm) : null;
          if (!Um || !Um.connected || !this.isUsable(Um)) {
            this.slots[sm] = null;
            continue
          }
          let xm = this.slots[sm];
          xm && xm.id === Um.id || (xm = {
            id: Um.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new Am.c,
            rightRest: new Am.c
          }, this.slots[sm] = xm);
          const Fm = km(Um, 0),
            Rm = km(Um, 2),
            lm = "standard" === Um.mapping ? 0 : Am.j,
            Im = null === xm.lastPollMs ? 0 : Math.min(Math.max(0, mm - xm.lastPollMs), Am.h);
          xm.lastPollMs = mm, xm.leftInBandMs = Math.hypot(Fm.x, Fm.y) < bm ? null === xm.leftInBandMs ? 0 : xm.leftInBandMs + Im : null, xm.rightInBandMs = Math.hypot(Rm.x, Rm.y) < bm ? null === xm.rightInBandMs ? 0 : xm.rightInBandMs + Im : null, !xm.leftSettled && null !== xm.leftInBandMs && xm.leftInBandMs >= lm && (xm.leftSettled = !0), !xm.rightSettled && null !== xm.rightInBandMs && xm.rightInBandMs >= lm && (xm.rightSettled = !0), xm.leftRest.observe(Fm, mm), xm.rightRest.observe(Rm, mm);
          const Nm = am(Um),
            pm = (0, dm.m)(Nm, xm.held),
            Mm = xm.held,
            Km = pm.map(((mm, Hm) => mm && !Mm[Hm]));
          xm.held = pm;
          const Qm = {
            pad: Um,
            slot: xm,
            values: Nm
          };
          sm === (null === (hm = this.activeInfo) || void 0 === hm ? void 0 : hm.index) && Um.id === this.activeInfo.id ? (Bm = Qm, Pm = Km.includes(!0)) : Km.includes(!0) && Lm.push({
            polled: Qm,
            rose: Km
          })
        }
        const Rm = this.slots.some((mm => null !== mm));
        if (Rm !== this.anyPadConnected) {
          this.anyPadConnected = Rm;
          for (const mm of this.connectedListeners) mm()
        }
        const lm = null !== (Um = null === (xm = Bm) || void 0 === xm ? void 0 : xm.slot.held) && void 0 !== Um ? Um : [],
          Im = Pm ? void 0 : Lm.find((mm => {
            let {
              rose: Hm
            } = mm;
            return Hm.some(((mm, Hm) => mm && !lm[Hm]))
          }));
        if (Im ? (Bm = Im.polled, this.setActive(Im.polled.pad)) : this.activeInfo && !Bm && this.setActive(null), !Bm || !this.activeInfo) return;
        const Nm = ((mm, Hm) => {
          let {
            pad: Um,
            slot: xm,
            values: Am
          } = mm;
          const Dm = (0, dm.o)(Hm);
          return Dm.values = Am, xm.leftSettled && (Dm.leftStick = xm.leftRest.apply(km(Um, 0))), xm.rightSettled && (Dm.rightStick = xm.rightRest.apply(km(Um, 2))), Dm
        })(Bm, mm);
        for (const dm of this.frameListeners) dm(Nm, Hm, this.activeInfo)
      }
      readPad(mm) {
        const Hm = this.readSnapshot(mm);
        return Hm && (0, Lm.e)(Hm) ? (0, Fm.d)(Hm) : Hm
      }
      readSnapshot(mm) {
        if (this.nativeReader) try {
          return this.nativeReader(mm)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, Dm.i)(mm)
      }
      isUsable(mm) {
        if ((0, Bm.n)(mm.id)) return !1;
        const Hm = !this.requireTrustedPads || this.trustedIndices.has(mm.index);
        return (0, Bm.d)(mm, this.androidChromium) ? Hm : (this.warnedNonStandardIds.has(mm.id) || (this.warnedNonStandardIds.add(mm.id), console.warn(`Controller "${mm.id}" has no standard button mapping, so it is ignored.`)), Hm && (0, Pm.b)(mm), !1)
      }
      setActive(mm) {
        this.activeInfo = mm ? {
          index: mm.index,
          id: mm.id,
          family: (0, xm.c)(mm.id, mm.vendorName)
        } : null;
        for (const Hm of this.connectionListeners) Hm(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (mm) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", mm)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Rb))
      }
    }(Dm.f, !0);
    Rm.listenForConnections()
  },
  13524: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm
    });
    const dm = {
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
  13627: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => Bm
    });
    var dm = Um(17),
      xm = Um(13615);
    let Am = !1;
    const Dm = () => Am,
      Bm = mm => {
        mm !== Am && (Am = mm, dm.l.Oh(xm.e, Am))
      }
  },
  13623: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      f: () => Pm
    });
    var dm = Um(17),
      xm = Um(13615);
    let Am = null,
      Dm = 0;
    const Bm = () => Am,
      Pm = mm => {
        null === mm && null === Am || (Am = null === mm ? null : {
          id: ++Dm,
          holdMs: mm
        }, dm.l.Oh(xm.f, Am))
      }
  },
  13635: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      f: () => Bm
    });
    var dm = Um(17),
      xm = Um(13615);
    let Am = !1;
    const Dm = () => Am,
      Bm = mm => {
        mm !== Am && (Am = mm, dm.l.Oh(xm.i, Am))
      }
  },
  13737: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      i: () => Bm
    });
    var dm = Um(17),
      xm = Um(13615);
    let Am = !1;
    const Dm = () => Am,
      Bm = mm => {
        mm !== Am && (Am = mm, dm.l.Oh(xm.k, Am))
      }
  },
  13573: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm
    });
    class dm {
      constructor() {
        this.downAtMs = null
      }
      update(mm, Hm, Um, dm) {
        if (mm) return this.downAtMs = Um, null;
        if (null === this.downAtMs) return null;
        const xm = Um - this.downAtMs >= dm;
        return Hm ? xm ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, xm ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  13081: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm,
      g: () => bm,
      i: () => Bm,
      j: () => sm,
      n: () => Nm
    });
    var dm = Um(25),
      xm = Um(13038),
      Am = Um(12994);
    const Dm = (() => {
        try {
          return Um(13085)
        } catch {
          return null
        }
      })(),
      Bm = [...Am.U, "LeftStick", "RightStick"],
      Pm = new Map,
      Lm = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      Fm = (new Set(Object.values(Lm)), {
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
      hm = (mm, Hm) => {
        var Um, dm;
        return null !== (Um = null === (dm = Fm[Lm[mm]]) || void 0 === dm ? void 0 : dm[Hm]) && void 0 !== Um ? Um : 1
      },
      bm = (mm, Hm) => {
        const Um = `./${Lm[mm]}/${Hm}.svg`;
        let dm = Pm.get(Um);
        return void 0 === dm && (dm = Dm ? Dm(Um) : "", Pm.set(Um, dm)), dm
      },
      am = new Set,
      km = [],
      Rm = mm => {
        if (!am.has(mm)) {
          am.add(mm);
          for (const Hm of Bm) {
            const Um = bm(mm, Hm);
            if (Um) {
              const mm = new Image;
              mm.crossOrigin = "anonymous", mm.src = Um, km.push(mm)
            }
          }
        }
      },
      lm = "controllerGlyphFamily";
    let Im = null;
    const Nm = mm => {
        mm !== Im && (Im = mm, dm.f.setItem(lm, mm), Rm(mm))
      },
      sm = () => {
        const mm = dm.f.getItem(lm);
        (0, xm.e)(mm) && mm !== Im && (Im = mm, Rm(mm))
      }
  },
  13764: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => em,
      e: () => Sm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(1934),
      Dm = Um(13023),
      Bm = Um(12992),
      Pm = Um(13063),
      Lm = Um(13035);
    const Fm = {
        x: 0,
        y: 0,
        z: 0
      },
      hm = Math.PI / 180,
      bm = mm => Math.hypot(mm.x, mm.y, mm.z),
      am = (mm, Hm) => ({
        x: mm.x * Hm,
        y: mm.y * Hm,
        z: mm.z * Hm
      }),
      km = (mm, Hm) => ({
        x: mm.x + Hm.x,
        y: mm.y + Hm.y,
        z: mm.z + Hm.z
      }),
      Rm = (mm, Hm) => ({
        x: mm.x - Hm.x,
        y: mm.y - Hm.y,
        z: mm.z - Hm.z
      }),
      lm = mm => {
        const Hm = bm(mm);
        return 0 === Hm ? Fm : am(mm, 1 / Hm)
      },
      Im = mm => ({
        min: {
          ...mm
        },
        max: {
          ...mm
        }
      }),
      Nm = (mm, Hm) => ({
        min: {
          x: Math.min(mm.min.x, Hm.x),
          y: Math.min(mm.min.y, Hm.y),
          z: Math.min(mm.min.z, Hm.z)
        },
        max: {
          x: Math.max(mm.max.x, Hm.x),
          y: Math.max(mm.max.y, Hm.y),
          z: Math.max(mm.max.z, Hm.z)
        }
      }),
      sm = (mm, Hm) => mm.max.x - mm.min.x <= Hm && mm.max.y - mm.min.y <= Hm && mm.max.z - mm.min.z <= Hm;
    class pm {
      constructor() {
        this.bias = Fm, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Fm, this.windowSec = 0
      }
      update(mm) {
        const Hm = this.gyroRange ? Nm(this.gyroRange, mm.gyro) : Im(mm.gyro),
          Um = mm.accel ? this.accelRange ? Nm(this.accelRange, mm.accel) : Im(mm.accel) : null;
        if (!sm(Hm, 1) || Um && !sm(Um, .01)) return void this.restartWindow(mm);
        if (this.gyroRange = Hm, this.accelRange = Um, this.sum = km(this.sum, am(mm.gyro, mm.dtSec)), this.windowSec += mm.dtSec, this.windowSec < 1) return;
        const dm = am(this.sum, 1 / this.windowSec);
        if (bm(dm) > 5) return;
        const xm = Rm(dm, this.bias);
        let Am = 0;
        !this.calibrated || this.windowSec >= 3 ? Am = 1 : bm(xm) <= 1 && (Am = Math.min(1, mm.dtSec / 1)), this.bias = km(this.bias, am(xm, Am)), this.calibrated = this.calibrated || Am > 0
      }
      correct(mm) {
        return Rm(mm, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = Fm, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = Fm, this.windowSec = 0
      }
      restartWindow(mm) {
        this.gyroRange = Im(mm.gyro), this.accelRange = mm.accel ? Im(mm.accel) : null, this.sum = Fm, this.windowSec = 0
      }
    }
    class Mm {
      constructor() {
        this.down = null
      }
      update(mm, Hm, Um) {
        const dm = lm(am(Hm, -1));
        if (!this.down) return this.down = dm, dm;
        const xm = am(mm, hm * Um),
          Am = this.down,
          Dm = {
            x: Am.x - (xm.y * Am.z - xm.z * Am.y),
            y: Am.y - (xm.z * Am.x - xm.x * Am.z),
            z: Am.z - (xm.x * Am.y - xm.y * Am.x)
          },
          Bm = 0 === bm(dm) ? 0 : Math.min(1, Um / .25);
        var Pm, Lm;
        return this.down = lm((Lm = Bm, km(Pm = Dm, am(Rm(dm, Pm), Lm)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Km {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(mm, Hm, Um) {
        const dm = Math.hypot(mm, Hm),
          xm = Math.max(0, Math.min(1, (dm - 2) / 2)),
          Am = {
            yaw: mm * (1 - xm),
            pitch: Hm * (1 - xm),
            dtSec: Um
          };
        for (this.entries.push(Am), this.windowSec += Um; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Dm = 0,
          Bm = 0;
        for (const Lm of this.entries) Dm += Lm.yaw * Lm.dtSec, Bm += Lm.pitch * Lm.dtSec;
        const Pm = this.windowSec > 0 ? {
          yaw: Dm / this.windowSec,
          pitch: Bm / this.windowSec
        } : {
          yaw: Am.yaw,
          pitch: Am.pitch
        };
        return {
          yaw: mm * xm + Pm.yaw,
          pitch: Hm * xm + Pm.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class Qm {
      constructor() {
        this.calibrator = new pm, this.gravity = new Mm, this.smoother = new Km
      }
      process(mm, Hm, Um) {
        const dm = Math.max(0, Math.min(.05, Hm));
        this.calibrator.update({
          ...mm,
          dtSec: dm
        });
        const xm = this.calibrator.correct(mm.gyro);
        let Am = xm.y;
        "player" === Um && mm.accel && (Am = ((mm, Hm) => {
          const Um = mm.y * Hm.y + mm.z * Hm.z;
          return -Math.sign(Um) * Math.min(1.41 * Math.abs(Um), Math.hypot(mm.y, mm.z))
        })(xm, this.gravity.update(xm, mm.accel, dm)));
        const Dm = this.smoother.apply(Am, xm.x, dm),
          Bm = ((mm, Hm) => {
            const Um = Math.hypot(mm, Hm);
            if (Um >= 1) return {
              yaw: mm,
              pitch: Hm
            };
            const dm = Um / 1;
            return {
              yaw: mm * dm,
              pitch: Hm * dm
            }
          })(Dm.yaw, Dm.pitch);
        return {
          yawDeg: Bm.yaw * dm,
          pitchDeg: Bm.pitch * dm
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
    const qm = (mm, Hm) => {
      var Um, dm, xm;
      const Am = Hm * hm,
        Dm = null !== (Um = mm.beta) && void 0 !== Um ? Um : 0,
        Bm = null !== (dm = mm.gamma) && void 0 !== dm ? dm : 0;
      return {
        x: Dm * Math.cos(Am) - Bm * Math.sin(Am),
        y: Dm * Math.sin(Am) + Bm * Math.cos(Am),
        z: null !== (xm = mm.alpha) && void 0 !== xm ? xm : 0
      }
    };
    var cm = Um(13768);
    class Xm {
      constructor(mm, Hm, Um) {
        this.hid = mm, this.sink = Hm, this.onControllersChanged = Um, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = mm => {
          this.openController(mm.device).catch((mm => {
            console.warn("Could not open motion controller", mm)
          }))
        }, this.onDisconnect = mm => {
          this.opening.has(mm.device) && this.disconnectedWhileOpening.add(mm.device);
          const Hm = this.controllers.get(mm.device);
          Hm && (this.forget(Hm), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const mm = await this.hid.getDevices();
        for (const Hm of mm) await this.openController(Hm).catch((mm => {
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
          filters: cm.k
        });
        let Hm = 0;
        for (const Um of mm) await this.openController(Um).catch((mm => {
          console.warn("Could not open motion controller", mm), Hm++
        }));
        return Hm
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((mm => null !== (0, cm.h)(mm.vendorId, mm.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((mm => mm.kind))
      }
      forget(mm) {
        mm.device.removeEventListener("inputreport", mm.onReport), this.controllers.get(mm.device) === mm && this.controllers.delete(mm.device)
      }
      async openController(mm) {
        const Hm = (0, cm.h)(mm.vendorId, mm.productId);
        if (!Hm || !this.running || this.controllers.has(mm) || this.opening.has(mm)) return;
        this.opening.add(mm);
        let Um = !1;
        try {
          mm.opened || await mm.open()
        } finally {
          this.opening.delete(mm), Um = this.disconnectedWhileOpening.delete(mm)
        }
        if (Um) return void mm.close().catch((mm => {
          console.debug("Could not close an unplugged motion controller", mm)
        }));
        if (!this.running) return;
        const dm = {
          device: mm,
          kind: Hm,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: mm => {
            this.onReport(dm, mm)
          }
        };
        this.controllers.set(mm, dm), mm.addEventListener("inputreport", dm.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(dm)
        } catch (xm) {
          console.warn(`Could not turn on motion for ${Hm}`, xm), this.controllers.get(mm) === dm && (this.forget(dm), this.onControllersChanged())
        }
      }
      async enableMotion(mm) {
        let {
          device: Hm,
          kind: Um
        } = mm;
        if ((0, cm.i)(Um))
          for (const dm of cm.x[Um]) await Hm.receiveFeatureReport(dm).catch((mm => {
            console.debug(`Motion controller feature report ${dm} unavailable`, mm)
          }));
        else
          for (let dm = 0; dm < 2; dm++)
            for (const {
                subcommand: mm,
                args: Um
              }
              of cm.B) await Hm.sendReport(cm.E, (0, cm.d)(this.switchPacketCounter++, mm, Um)), await new Promise((mm => {
              setTimeout(mm, 60)
            }))
      }
      onReport(mm, Hm) {
        const Um = (0, cm.t)(mm.kind, Hm.reportId, Hm.data, mm.device.productId);
        if (!Um) return;
        const dm = null === mm.lastEventMs ? 0 : (Hm.timeStamp - mm.lastEventMs) / 1e3;
        mm.lastEventMs = Hm.timeStamp;
        let xm = Um.dtSec;
        if (null !== xm && dm > 0 && (xm = Math.max(.001, Math.min(.017, dm / Um.readings.length))), null === xm && null !== Um.sensorClock && (0, cm.i)(mm.kind)) {
          const Hm = (0, cm.w)(mm.kind, mm.lastClock, Um.sensorClock);
          mm.lastClock = Um.sensorClock, xm = 0 === Hm ? null : Hm
        }
        if (mm.lastReadingMs = Hm.timeStamp, this.isPreferred(mm, Hm.timeStamp))
          for (const Dm of Um.readings) {
            var Am;
            this.sink(Dm, null !== (Am = xm) && void 0 !== Am ? Am : dm, `hid${mm.openedOrder}`)
          }
      }
      isPreferred(mm, Hm) {
        const Um = mm => 1e6 * cm.r[mm.kind] + mm.openedOrder;
        for (const dm of this.controllers.values())
          if (dm !== mm && Hm - dm.lastReadingMs < 500 && Um(dm) < Um(mm)) return !1;
        return !0
      }
    }
    var tm = Um(92);
    const jm = () => DeviceMotionEvent,
      Zm = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, tm.isMobile)(),
      Cm = () => {
        var mm;
        const Hm = null === (mm = window.screen.orientation) || void 0 === mm ? void 0 : mm.angle;
        return "number" === typeof Hm ? Hm : "number" === typeof window.orientation ? window.orientation : 0
      };
    class nm {
      constructor(mm, Hm) {
        this.sink = mm, this.onStateChanged = Hm, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((mm => {
            console.warn("Could not enable the motion sensor", mm)
          }))
        }, this.onMotion = mm => {
          const Hm = mm.rotationRate;
          if (!Hm || null === Hm.alpha && null === Hm.beta && null === Hm.gamma) return;
          const Um = null === this.lastEventMs ? 0 : (mm.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = mm.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: qm(Hm, Cm()),
            accel: null
          }, Um, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof jm().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const mm = jm().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof mm) return void this.listen();
        let Hm;
        this.disarmGestureRequest();
        try {
          Hm = await mm.call(DeviceMotionEvent)
        } catch (Um) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Um
        }
        this.wanted && ("granted" === Hm ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
    const om = "controllerGyroStatusChanged",
      zm = {
        RJ: 0,
        QJ: 0
      },
      Jm = mm => {
        var Hm, Um;
        return "undefined" === typeof document || (null === (Hm = null === (Um = document.featurePolicy) || void 0 === Um ? void 0 : Um.allowsFeature(mm)) || void 0 === Hm || Hm)
      };
    class um {
      constructor() {
        this.processor = new Qm, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = mm => {
          const Hm = mm.gyroAiming && Bm.d.hasConnectedPad();
          var Um, dm;
          Hm !== this.phoneRunning && (this.phoneRunning = Hm, Hm ? null === (Um = this.phone) || void 0 === Um || Um.start() : null === (dm = this.phone) || void 0 === dm || dm.stop());
          if (mm.gyroAiming !== this.running) {
            var xm, Am;
            if (this.running = mm.gyroAiming, this.running) null === (xm = this.hid) || void 0 === xm || xm.start().catch((mm => {
              console.warn("Could not open motion controllers", mm)
            }));
            else null === (Am = this.hid) || void 0 === Am || Am.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          xm.l.Oh(om, this.getStatus())
        };
        const mm = (() => {
            var mm;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (mm = navigator.hid) && void 0 !== mm ? mm : null
          })(),
          Hm = Jm("hid");
        this.hidBlocked = null !== mm && !Hm, this.hid = mm && Hm ? new Xm(mm, ((mm, Hm, Um) => {
          this.lastHidReadingMs = performance.now(), this.feed(mm, Hm, "player", Um)
        }), this.publishStatus) : null;
        const Um = Jm("accelerometer") && Jm("gyroscope");
        this.phoneBlocked = Zm() && !Um, this.phone = Zm() && Um ? new nm(((mm, Hm, Um) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(mm, Hm, "local", Um)
        }), this.publishStatus) : null, xm.l.subscribe(Lm.g, this.syncWithSettings), Bm.d.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Lm.h)()), this.publishStatus()
        })), this.syncWithSettings((0, Lm.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var mm, Hm, Um, dm;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (mm = null === (Hm = this.hid) || void 0 === Hm ? void 0 : Hm.getConnectedKinds()) && void 0 !== mm ? mm : [],
          phoneMotion: null !== (Um = null === (dm = this.phone) || void 0 === dm ? void 0 : dm.getState()) && void 0 !== Um ? Um : "off",
          padConnected: Bm.d.hasConnectedPad()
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
        const Hm = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Um = (0, Lm.h)();
        return Um.gyroAiming && (mm => {
          let {
            activation: Hm,
            isHeld: Um,
            useButton: dm,
            gyroButton: xm
          } = mm;
          return "always" === Hm || Um("aiming" === Hm ? dm : xm)
        })({
          activation: Um.gyroActivation,
          isHeld: mm => Pm.c.isButtonHeld(mm),
          useButton: (0, Dm.g)("use"),
          gyroButton: Um.gyroButton
        }) ? ((mm, Hm) => ({
          RJ: -mm.yawDeg * Hm * hm,
          QJ: -mm.pitchDeg * Hm * hm
        }))(Hm, Um.gyroSensitivity) : zm
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(mm, Hm) {
        this.feed(mm, Hm, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(mm, Hm, Um, dm) {
        this.source !== dm && (this.processor.reset(), this.source = dm);
        const xm = this.processor.process(mm, Hm, Um);
        this.pendingYawDeg += xm.yawDeg, this.pendingPitchDeg += xm.pitchDeg
      }
    }
    let Tm = null;
    const em = () => (Tm || (Tm = new um), Tm),
      Sm = () => {
        const [mm, Hm] = (0, dm.useState)((() => em().getStatus()));
        return (0, Am.e)(om, Hm), (0, dm.useEffect)((() => {
          Hm(em().getStatus())
        }), []), mm
      }
  },
  13768: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Km,
      E: () => sm,
      d: () => Mm,
      h: () => Pm,
      i: () => dm,
      k: () => Bm,
      o: () => Lm,
      r: () => Fm,
      t: () => Nm,
      w: () => lm,
      x: () => Qm
    });
    const dm = mm => "dualShock4" === mm || "dualSense" === mm,
      xm = 1356,
      Am = 1406,
      Dm = [{
        vendorId: xm,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: xm,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: xm,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: xm,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: xm,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Am,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Am,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Am,
        productId: 8199,
        kind: "joyConRight"
      }],
      Bm = Dm.map((mm => {
        let {
          vendorId: Hm,
          productId: Um
        } = mm;
        return {
          vendorId: Hm,
          productId: Um
        }
      })),
      Pm = (mm, Hm) => {
        var Um, dm;
        return null !== (Um = null === (dm = Dm.find((Um => Um.vendorId === mm && Um.productId === Hm))) || void 0 === dm ? void 0 : dm.kind) && void 0 !== Um ? Um : null
      },
      Lm = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      Fm = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      hm = 2e3 / 32767,
      bm = 1 / 8192,
      am = 936 / 13371,
      km = (mm, Hm, Um) => ({
        x: mm.getInt16(Hm, !0) * Um,
        y: mm.getInt16(Hm + 2, !0) * Um,
        z: mm.getInt16(Hm + 4, !0) * Um
      }),
      Rm = mm => 0 === mm.x && 0 === mm.y && 0 === mm.z,
      lm = (mm, Hm, Um) => null === Hm ? null : "dualShock4" === mm ? 16 * (Um - Hm & 65535) / 3 / 1e6 : (Um - Hm >>> 0) / 3 / 1e6,
      Im = (mm, Hm) => "joyConRight" === Hm ? {
        x: mm.y,
        y: -mm.z,
        z: -mm.x
      } : {
        x: -mm.y,
        y: mm.z,
        z: -mm.x
      },
      Nm = (mm, Hm, Um, xm) => dm(mm) ? ((mm, Hm, Um, dm) => {
        const xm = ((mm, Hm, Um) => "dualShock4" === mm ? 1 === Hm && Um >= 63 ? 0 : 17 === Hm && Um >= 65 ? 2 : null : 1 === Hm && Um >= 62 ? 0 : 49 === Hm && Um >= 63 ? 1 : null)(mm, Hm, Um.byteLength);
        if (null === xm) return null;
        if (2976 === dm && 1 === Hm && 0 !== (4 & Um.getUint8(30))) return null;
        const Am = xm + ("dualShock4" === mm ? 12 : 15),
          Dm = km(Um, Am, hm),
          Bm = km(Um, Am + 6, bm);
        return Rm(Dm) && Rm(Bm) ? null : {
          readings: [{
            gyro: Dm,
            accel: Bm
          }],
          dtSec: null,
          sensorClock: "dualShock4" === mm ? Um.getUint16(xm + 9, !0) : Um.getUint32(xm + 27, !0)
        }
      })(mm, Hm, Um, xm) : ((mm, Hm, Um) => {
        if (48 !== Hm && 49 !== Hm || Um.byteLength < 48) return null;
        const dm = [];
        for (let xm = 0; xm < 3; xm++) {
          const Hm = km(Um, 12 + 12 * xm, 244e-6),
            Am = km(Um, 18 + 12 * xm, am);
          if (Rm(Am) && Rm(Hm)) return null;
          dm.push({
            gyro: Im(Am, mm),
            accel: Im(Hm, mm)
          })
        }
        return {
          readings: dm,
          dtSec: .005,
          sensorClock: null
        }
      })(mm, Hm, Um),
      sm = 1,
      pm = [0, 1, 64, 64, 0, 1, 64, 64],
      Mm = (mm, Hm, Um) => new Uint8Array([15 & mm, ...pm, Hm, ...Um]),
      Km = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      Qm = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  13071: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => um,
      e: () => Em,
      g: () => Km,
      j: () => am.n,
      n: () => Sm,
      q: () => em,
      u: () => Qm,
      v: () => rm,
      y: () => am.s,
      B: () => am.x,
      C: () => Vm,
      E: () => am.C,
      F: () => nm
    });
    var dm = Um(50),
      xm = Um(14),
      Am = Um(17),
      Dm = Um(1934),
      Bm = Um(1592),
      Pm = Um(13035),
      Lm = Um(13077),
      Fm = Um(12996),
      hm = Um(12992),
      bm = Um(13081),
      am = Um(1867),
      km = Um(12994),
      Rm = Um(13512),
      lm = Um(7435),
      Im = Um(801);
    class Nm {
      constructor(mm) {
        this.deps = mm, this.pads = new Map
      }
      observe(mm, Hm, Um) {
        if (!this.deps.touchOnly) return;
        const dm = this.pads.get(Hm.id);
        "proven" !== dm && Um ? (this.pads.set(Hm.id, "proven"), void 0 !== dm && this.deps.onReleased(Hm, mm, mm.timestampMs - dm)) : void 0 === dm && (this.pads.set(Hm.id, mm.timestampMs), this.deps.onHeld(Hm, mm)), this.deps.setMayHide("proven" === this.pads.get(Hm.id))
      }
    }
    const sm = mm => mm.values.flatMap(((mm, Hm) => mm >= km.M ? [String(Hm)] : [])).join(",") || "none",
      pm = (mm, Hm, dm, xm, Am) => {
        const Dm = (0, am.f)(),
          Bm = document.visibilityState,
          Pm = document.hasFocus(),
          Lm = "held" === mm ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Um(6337))), Promise.resolve().then((() => Um(1607))), Promise.resolve().then((() => Um(843)))]).then((Um => {
          let [{
            logControllerHudHoldToGtag: Fm
          }, {
            logClientLineFromEveryPage: hm
          }, {
            siteUsed: bm
          }] = Um;
          Fm(mm, Hm.family, null === Am ? void 0 : Math.round(Am / 1e3)), hm(Lm, Mm(Hm, dm, xm, Am, Dm, Bm, Pm, bm))
        }), (() => {}))
      },
      Mm = (mm, Hm, Um, dm, xm, Am, Dm, Bm) => {
        var Pm;
        const Lm = {
          pad_id: mm.id.slice(0, 120),
          pad_family: mm.family,
          pad_mapping: null !== (Pm = null === Um || void 0 === Um ? void 0 : Um.mapping) && void 0 !== Pm ? Pm : "unread",
          pad_axes: Um ? String(Um.axes.length) : "unread",
          pad_buttons: Um ? String(Um.buttons.length) : "unread",
          pressed: sm(Hm),
          ms_since_touch: null === xm ? "none" : String(Math.round(Hm.timestampMs - xm)),
          visibility: Am,
          focused: String(Dm),
          site: Bm
        };
        return null !== dm && (Lm.held_ms = String(Math.round(dm))), Lm
      };
    const Km = mm => !mm.repeat && !(0, Rm.b)(mm.key),
      Qm = "PadHidesCursor";
    let qm = !1;
    const cm = mm => {
        mm !== qm && (qm = mm, document.documentElement.classList.toggle(Qm, mm))
      },
      Xm = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(mm) {
          let Hm = !1,
            Um = !1;
          mm.values.forEach(((mm, dm) => {
            const xm = mm >= (this.buttonsDown[dm] ? km.Q : km.M);
            xm && !this.buttonsDown[dm] && (Hm = !0, Um = !0), this.buttonsDown[dm] = xm
          }));
          return [mm.leftStick, mm.rightStick].forEach(((mm, dm) => {
            const xm = this.stickAnchors[dm];
            Math.hypot(mm.x, mm.y) < (xm ? km.Q : .3) ? this.stickAnchors[dm] = null : (!xm || Math.hypot(mm.x - xm.x, mm.y - xm.y) >= .3) && (this.stickAnchors[dm] = {
              x: mm.x,
              y: mm.y
            }, Hm = !0, Um ||= !xm)
          })), Hm && (this.lastActivityMs = mm.timestampMs), this.onlyMovedOn = Hm && !Um, Hm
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
      tm = (jm = () => hm.d.getActiveGamepad(), new Nm({
        touchOnly: "touchOnly" === (0, Im.c)(),
        setMayHide: am.t,
        onHeld: (mm, Hm) => {
          pm("held", mm, Hm, jm(), null)
        },
        onReleased: (mm, Hm, Um) => {
          pm("released", mm, Hm, jm(), Um)
        }
      }));
    var jm;
    let Zm = null,
      Cm = !1;
    const nm = () => Cm;
    let om = null,
      zm = !1,
      Jm = null;
    const um = () => Jm;
    let Tm = !1;
    const em = (mm, Hm) => {
        if (!Xm.observe(mm)) return !1;
        if (tm.observe(mm, Hm, Xm.isStickOffRest()), Tm && Xm.wasOnlyMoveOn() && !(0, am.n)()) return !1;
        Tm = !1, Cm = !1;
        const Um = !(0, am.n)();
        return Um && (Zm = mm, Jm = !qm && zm && om ? {
          ...om
        } : null), zm = !1, (0, am.s)("gamepad"), cm(!0), (0, bm.n)((0, Pm.k)()), Um
      },
      Sm = mm => !(0, am.n)() || mm === Zm,
      rm = () => {
        Xm.reset()
      },
      gm = () => {
        const mm = xm.d.get("activeInputDevice"),
          Hm = "gamepad" === mm ? hm.d.getActivePad() : null;
        return {
          device: mm,
          inGame: (0, Bm.A)(),
          padMovesMouse: null !== Hm && (0, Fm.d)(Hm.id)
        }
      },
      ym = mm => {
        document.pointerLockElement ? om = null : (om ??= {
          x: 0,
          y: 0
        }, om.x = mm.clientX, om.y = mm.clientY)
      },
      Em = () => {
        const mm = new lm.d,
          Hm = Hm => {
            mm.reset(), Tm = !1, (0, am.s)(Hm)
          },
          Um = mm => {
            if (mm.isTrusted) {
              if (mm instanceof KeyboardEvent) {
                if ((0, am.r)(mm), !Km(mm)) return;
                Cm = !0
              }
              if (mm instanceof PointerEvent && "touch" === mm.pointerType) return om = null, void Hm("touch");
              mm instanceof PointerEvent && (ym(mm), zm = !0), ("pointerdown" !== mm.type || (mm => {
                let {
                  device: Hm,
                  inGame: Um,
                  padMovesMouse: dm
                } = mm;
                return !("gamepad" === Hm && dm && Um)
              })(gm())) && Hm("keyboardMouse")
            }
          },
          dm = mm => {
            mm.isTrusted && (om = null, Hm("touch"))
          },
          Dm = mm => {
            mm.isTrusted && "touch" !== mm.pointerType && !mm.relatedTarget && (om = null)
          },
          Bm = Um => {
            if (!Um.isTrusted || "touch" === Um.pointerType) return;
            ym(Um);
            const dm = Um.movementX || 0,
              Am = Um.movementY || 0;
            if (0 === dm && 0 === Am) return;
            if (zm = !0, cm(!1), "keyboardMouse" === xm.d.get("activeInputDevice")) return;
            const Dm = Xm.isHolding(Um.timeStamp),
              Bm = gm(),
              Pm = (mm => {
                let {
                  device: Hm,
                  inGame: Um,
                  padMovesMouse: dm,
                  padHolding: xm
                } = mm;
                return ("gamepad" !== Hm || !dm) && "keyboardMouse" !== Hm && (Um || !xm)
              })({
                ...Bm,
                inGame: Bm.inGame && (0, Lm.f)(),
                padHolding: Dm
              });
            Pm && mm.add(dm, Am, Um.timeStamp) && (Hm("keyboardMouse"), Tm = Xm.isStickOffRest())
          },
          Pm = mm => {
            cm("gamepad" === mm)
          },
          Fm = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Um, Fm), window.addEventListener("pointerdown", Um, Fm), window.addEventListener("wheel", Um, Fm), window.addEventListener("touchstart", dm, Fm), window.addEventListener("pointermove", Bm, Fm), window.addEventListener("pointerout", Dm, Fm);
        const hm = Am.l.subscribe("appManagerUpdated|activeInputDevice", Pm);
        return Pm(xm.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Um, Fm), window.removeEventListener("pointerdown", Um, Fm), window.removeEventListener("wheel", Um, Fm), window.removeEventListener("touchstart", dm, Fm), window.removeEventListener("pointermove", Bm, Fm), window.removeEventListener("pointerout", Dm, Fm), om = null, Am.l.unsubscribe(hm), cm(!1)
        }
      },
      Vm = () => {
        const [mm, Hm] = (0, dm.useState)(Pm.k);
        return (0, Dm.e)(Pm.c, (() => {
          Hm((0, Pm.k)())
        })), (0, Dm.e)(hm.b, (() => {
          Hm((0, Pm.k)())
        })), mm
      }
  },
  13038: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      e: () => xm
    });
    const dm = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      xm = mm => dm.includes(mm)
  },
  13534: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      e: () => dm
    });
    const dm = "controllerOpenKeyboard",
      xm = "controllerKeyboardVisible"
  },
  13653: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Im,
      f: () => Mm,
      i: () => pm,
      j: () => sm,
      k: () => Km,
      o: () => Qm
    });
    var dm = Um(151),
      xm = Um(50),
      Am = Um(1934),
      Dm = Um(1471),
      Bm = Um(17),
      Pm = Um(25),
      Lm = Um(13651);
    const Fm = "quickChatPhrases",
      hm = "quickChatCustomPhrasesChanged",
      bm = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      am = mm => {
        if ("string" !== typeof mm) return null;
        const Hm = mm.trim().slice(0, dm.Dc).trim();
        return "" === Hm || Hm.startsWith("/") ? null : Hm
      },
      km = mm => {
        const Hm = {};
        if (!Array.isArray(mm)) return Hm;
        for (const Um of mm) {
          if (!Array.isArray(Um)) continue;
          const mm = Lm.f.find((mm => bm[mm] === Um[0])),
            dm = am(Um[1]);
          void 0 !== mm && null !== dm && (Hm[mm] = dm)
        }
        return Hm
      };
    let Rm = km(Pm.f.getItem(Fm));
    const lm = () => {
      Rm = km(Pm.f.getItem(Fm))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (mm => {
      mm.key !== Pm.f.userKeyToStorageKey(Fm) && null !== mm.key || (lm(), Bm.l.Oh(hm, Rm))
    }));
    const Im = () => Rm,
      Nm = mm => {
        Rm = mm;
        const Hm = (mm => Lm.f.flatMap((Hm => {
          const Um = mm[Hm];
          return void 0 === Um ? [] : [
            [bm[Hm], Um]
          ]
        })))(mm);
        0 === Hm.length ? Pm.f.removeItem(Fm) : Pm.f.setItem(Fm, Hm), Bm.l.Oh(hm, mm)
      },
      sm = (mm, Hm, Um) => {
        const dm = am(Hm),
          xm = {
            ...Rm
          };
        null === dm || dm === Um ? delete xm[mm] : xm[mm] = dm, xm[mm] !== Rm[mm] && Nm(xm)
      },
      pm = mm => {
        if (void 0 !== Rm[mm]) {
          const Hm = {
            ...Rm
          };
          delete Hm[mm], Nm(Hm)
        }
      },
      Mm = () => {
        Object.keys(Rm).length > 0 && Nm({})
      },
      Km = () => (0, Am.h)(hm, Rm),
      Qm = () => {
        const {
          t: mm
        } = (0, Dm.I)(), Hm = Km();
        return (0, xm.useMemo)((() => Lm.f.map((Um => {
          var dm;
          return null !== (dm = Hm[Um]) && void 0 !== dm ? dm : mm(Um)
        }))), [mm, Hm])
      }
  },
  13651: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      f: () => dm,
      j: () => xm
    });
    const dm = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const xm = new class {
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
      Am = (mm, Hm, Um) => {
        if (!mm.startsWith("/")) return [];
        const dm = [];
        for (let xm = Hm.length - 1; xm >= 0 && dm.length < Um; xm--) {
          const Um = Hm[xm].trim();
          Um.startsWith(mm) && Um !== mm && !dm.includes(Um) && dm.push(Um)
        }
        return dm
      }
  },
  13077: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      f: () => Fm,
      j: () => Pm,
      k: () => Bm
    });
    var dm = Um(14),
      xm = Um(2179),
      Am = Um(7555);
    const Dm = new Map,
      Bm = (mm, Hm) => (Dm.has(mm) && console.warn(`Gameplay blocker "${mm}" registered twice; the newer one replaces it.`), Dm.set(mm, Hm), () => {
        Dm.get(mm) === Hm && Dm.delete(mm)
      }),
      Pm = () => (0, Am.f)(document.activeElement),
      Lm = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Hm, Um] of Dm)
          if (!mm.includes(Hm) && Um()) return Hm;
        return null
      },
      Fm = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === dm.d.get("gameState") && (!(0, xm.o)() && (!Pm() && null === Lm(mm)))
      }
  },
  13751: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm
    });
    var dm = Um(14),
      xm = Um(3158),
      Am = Um(1814),
      Dm = Um(1867),
      Bm = Um(7312);
    const Pm = async () => {
      if ((0, Dm.n)()) {
        if (!0 !== await Am.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== dm.d.get("gameState")) return
      }
      const mm = await (0, Bm.c)();
      "stay" !== mm && "inGame" === dm.d.get("gameState") && ("save" === mm && (0, Bm.j)(), (0, xm.g)())
    }
  },
  12994: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Mm,
      B: () => Im,
      E: () => lm,
      I: () => Lm,
      M: () => bm,
      Q: () => am,
      S: () => xm,
      U: () => dm,
      V: () => Km,
      X: () => tm,
      Y: () => Cm,
      b: () => nm,
      d: () => jm,
      g: () => Fm,
      i: () => Pm,
      j: () => Bm,
      k: () => qm,
      m: () => Nm,
      n: () => Qm,
      o: () => Am,
      q: () => hm,
      s: () => sm,
      v: () => Zm,
      y: () => pm
    });
    const dm = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      xm = dm.length,
      Am = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(xm).fill(0),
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
      Dm = Object.fromEntries(dm.map(((mm, Hm) => [mm, Hm]))),
      Bm = mm => Dm[mm],
      Pm = function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const dm = Math.hypot(mm.x, mm.y);
        if (dm <= Hm) return {
          x: 0,
          y: 0
        };
        const xm = Math.min(1, (dm - Hm) / Math.max(1e-4, Um - Hm));
        return {
          x: mm.x / dm * xm,
          y: mm.y / dm * xm
        }
      },
      Lm = ["exponential", "linear", "boost"],
      Fm = (mm, Hm) => {
        const Um = Math.hypot(mm.x, mm.y);
        if (0 === Um) return {
          x: 0,
          y: 0
        };
        const dm = ((mm, Hm) => {
          const Um = Math.max(0, Math.min(1, mm));
          return "linear" === Hm ? Um : Um * Um
        })(Um, Hm);
        return {
          x: mm.x / Um * dm,
          y: mm.y / Um * dm
        }
      },
      hm = .5,
      bm = .3,
      am = .2,
      km = Bm("LT"),
      Rm = Bm("RT"),
      lm = mm => mm === km || mm === Rm,
      Im = (mm, Hm) => {
        const Um = Bm(Hm);
        return lm(Um) ? mm[Um] > .35 : mm[Um] >= hm
      },
      Nm = (mm, Hm) => mm.map(((mm, Um) => lm(Um) ? Hm[Um] ? mm > .35 : mm >= .55 : mm >= hm)),
      sm = ["Up", "Down", "Left", "Right"],
      pm = mm => sm.includes(mm),
      Mm = function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(mm.x, mm.y) < Hm ? null : Math.abs(mm.x) > Math.abs(mm.y) ? mm.x > 0 ? "Right" : "Left" : mm.y > 0 ? "Down" : "Up"
      },
      Km = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      Qm = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      qm = ["default", "slow", "off"],
      cm = 800,
      Xm = 250,
      tm = (mm, Hm) => "off" === Hm ? null : "slow" === Hm ? {
        initialDelayMs: Math.max(mm.initialDelayMs, cm),
        intervalMs: Math.max(mm.intervalMs, Xm)
      } : mm;
    class jm {
      constructor(mm) {
        this.readTiming = mm, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(mm, Hm) {
        return mm ? this.held ? !!(this.timing && Hm >= this.nextFireMs) && (this.nextFireMs = Hm + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = Hm + (null !== (Um = null === (dm = this.timing) || void 0 === dm ? void 0 : dm.initialDelayMs) && void 0 !== Um ? Um : 0), !0) : (this.held = !1, !1);
        var Um, dm
      }
      reset() {
        this.held = !1
      }
    }
    const Zm = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Cm = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class nm {
      constructor(mm) {
        this.timer = mm, this.direction = null
      }
      update(mm, Hm) {
        return mm !== this.direction && (this.timer.reset(), this.direction = mm), this.timer.update(null !== mm, Hm) ? mm : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13564: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      h: () => Am
    });
    let dm = -1 / 0;
    const xm = () => {
        dm = performance.now()
      },
      Am = mm => performance.now() - dm < mm
  },
  13519: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      h: () => Am
    });
    var dm = Um(13035),
      xm = Um(12994);
    const Am = mm => (0, xm.X)(mm, (0, dm.h)().buttonRepeat),
      Dm = mm => new xm.d((() => Am(mm)))
  },
  13055: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      d: () => Am,
      e: () => Bm
    });
    var dm = Um(17),
      xm = Um(13035);
    const Am = (mm, Hm) => "OpenShop" === mm ? "shop" === Hm : "OpenLobbyLeaderboard" !== mm || "leaderboard" === Hm;
    let Dm = !1;
    const Bm = mm => {
        mm !== Dm && (Dm = mm, dm.l.Oh(xm.c, (0, xm.h)()))
      },
      Pm = () => ((mm, Hm) => "shop" === mm && Hm ? "shop" : "leaderboard")((0, xm.h)().leaderboardButton, Dm)
  },
  13047: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => km,
      B: () => Bm,
      C: () => Mm,
      D: () => bm,
      E: () => am,
      F: () => hm,
      J: () => pm,
      K: () => Lm,
      M: () => Im,
      Q: () => Xm,
      T: () => sm,
      U: () => Rm,
      X: () => lm,
      bb: () => Nm,
      cb: () => Cm,
      db: () => Am,
      e: () => zm,
      fb: () => Km,
      h: () => um,
      ib: () => Jm,
      k: () => tm,
      lb: () => qm,
      n: () => Dm,
      o: () => cm,
      p: () => Qm,
      r: () => nm,
      v: () => om,
      w: () => Fm,
      y: () => Pm
    });
    var dm = Um(13026),
      xm = Um(12994);
    const Am = {
        min: 25,
        max: 500,
        step: 5
      },
      Dm = {
        min: 25,
        max: 100,
        step: 5
      },
      Bm = {
        min: 0,
        max: .4,
        step: .01
      },
      Pm = {
        min: 25,
        max: 300,
        step: 5
      },
      Lm = {
        min: .5,
        max: 6,
        step: .1
      },
      Fm = (mm, Hm) => {
        if (!Number.isFinite(mm)) return Hm.min;
        const Um = Hm.min + Math.round((mm - Hm.min) / Hm.step) * Hm.step,
          dm = Math.min(Hm.max, Math.max(Hm.min, Um));
        return Math.round(1e3 * dm) / 1e3
      },
      hm = mm => `${Math.round(mm)}%`,
      bm = mm => hm(100 * mm),
      am = mm => `${mm.toFixed(1)}\xd7`,
      km = [{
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
      Rm = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      lm = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Im = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Nm = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      sm = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      pm = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Mm = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Km = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      Qm = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      qm = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      cm = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Xm = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      tm = {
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
      jm = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Zm = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Cm = dm.f.map((mm => {
        let {
          group: Hm,
          actions: Um
        } = mm;
        const dm = Um.map((mm => ({
          kind: "action",
          action: mm
        })));
        return {
          titleKey: jm[Hm],
          rows: "gameplay" === Hm ? [...Zm, ...dm] : dm
        }
      })),
      nm = xm.U.filter((mm => "Home" !== mm)),
      om = 1e4;
    class zm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = mm, this.openButton = Hm, this.accepts = Um, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(mm, Hm) {
        var Um;
        this.updateIgnored(mm, Hm);
        const dm = Hm - (null !== (Um = this.startMs) && void 0 !== Um ? Um : Hm) >= 250;
        for (const xm of nm)
          if (xm !== this.cancelButton && dm && !this.ignoredUntilMs.has(xm) && mm.wasPressed(xm) && this.accepts(xm)) return {
            kind: "bind",
            button: xm
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (mm.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Hm
        }
        return null === this.cancelDownAtMs ? null : mm.isHeld(this.cancelButton) && Hm - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : mm.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(mm) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (mm - this.cancelDownAtMs) / 700)
      }
      updateIgnored(mm, Hm) {
        if (null === this.startMs) {
          this.startMs = Hm;
          for (const Hm of nm) mm.isDown(Hm) && this.ignoredUntilMs.set(Hm, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Hm + 250)
        }
        for (const [Um, dm] of this.ignoredUntilMs) {
          const xm = mm.isDown(Um);
          dm === 1 / 0 ? xm || Um !== this.openButton ? xm || this.ignoredUntilMs.delete(Um) : this.ignoredUntilMs.set(Um, Hm + 250) : Hm >= dm ? this.ignoredUntilMs.delete(Um) : xm && this.ignoredUntilMs.set(Um, 1 / 0)
        }
      }
    }
    const Jm = 6e3;
    class um {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(mm, Hm) {
        let {
          pressed: Um,
          held: dm
        } = mm;
        if (Um) {
          const mm = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== mm && Hm - mm < 1500 ? [...this.pressesAtMs, Hm] : [Hm], this.pressesAtMs.length >= 3) return 1
        }
        return dm ? (this.downAtMs ??= Hm, Math.min(1, (Hm - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13595: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => am,
      e: () => bm,
      g: () => xm.m,
      i: () => xm.o,
      m: () => xm.s,
      n: () => xm.v
    });
    var dm = Um(3326),
      xm = Um(1559);
    const Am = mm => {
        const Hm = [];
        let Um = mm;
        for (; Um && Um !== document.body;) {
          const mm = getComputedStyle(Um).zIndex;
          "auto" !== mm && Hm.push(Number(mm) || 0), Um = Um.parentElement
        }
        return Hm.reverse()
      },
      Dm = (mm, Hm) => {
        const Um = ((mm, Hm) => {
          const Um = Math.max(mm.length, Hm.length);
          for (let Am = 0; Am < Um; Am++) {
            var dm, xm;
            const Um = (null !== (dm = mm[Am]) && void 0 !== dm ? dm : 0) - (null !== (xm = Hm[Am]) && void 0 !== xm ? xm : 0);
            if (0 !== Um) return Um
          }
          return 0
        })(Am(mm), Am(Hm));
        if (0 !== Um) return Um > 0;
        if (mm.contains(Hm)) return !1;
        if (Hm.contains(mm)) return !0;
        const dm = mm.compareDocumentPosition(Hm);
        return !!(dm & Node.DOCUMENT_POSITION_PRECEDING) || !(dm & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Bm = (mm, Hm) => {
        var Um;
        return null !== (Um = Dm(mm.root, Hm.root)) && void 0 !== Um ? Um : mm.order > Hm.order
      },
      Pm = (mm, Hm) => Hm.some((Hm => !Hm.contains(mm) && !mm.contains(Hm) && !0 === Dm(Hm, mm)));
    let Lm = null,
      Fm = null,
      hm = -1;
    const bm = () => {
        var mm;
        const Hm = null === (mm = document.timeline) || void 0 === mm ? void 0 : mm.currentTime,
          Um = "number" === typeof Hm ? Hm : null;
        if (null !== Um && Um === Fm && hm === (0, xm.c)()) return Lm;
        let Am = null;
        const Dm = [],
          bm = [...document.querySelectorAll("[data-pad-covers]")].filter(dm.t);
        for (const Lm of (0, xm.g)()) {
          const mm = Lm.getRoot(),
            Hm = !!mm && (0, dm.t)(mm) && !Pm(mm, bm);
          if (Lm.shown && !Hm && Dm.push(Lm), Lm.shown = Hm, !mm || !Hm) continue;
          const Um = {
            layer: Lm,
            root: mm,
            order: Lm.order
          };
          Am && !Bm(Um, Am) || (Am = Um)
        }
        Lm = Am, Fm = Um, hm = (0, xm.c)();
        for (const dm of Dm)(0, xm.k)(dm);
        return Lm
      },
      am = () => {
        const mm = bm();
        return !(null === mm || void 0 === mm || !mm.layer.close) && (mm.layer.close(), Fm = null, !0)
      }
  },
  13726: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(Hm * mm.length))]
    }

    function xm(mm) {
      return mm.toFixed(1)
    }
    Um.d(Hm, {
      e: () => xm,
      g: () => dm
    })
  },
  13708: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => sm,
      E: () => km,
      G: () => om,
      H: () => Zm,
      J: () => am,
      e: () => lm,
      f: () => Rm,
      g: () => pm,
      k: () => Tm,
      o: () => Im,
      r: () => zm,
      s: () => um,
      u: () => qm,
      x: () => Nm
    });
    var dm = Um(17),
      xm = Um(13717),
      Am = Um(13726),
      Dm = Um(2342);
    const Bm = 40;
    let Pm = !1,
      Lm = null,
      Fm = null,
      hm = 0;

    function bm() {
      let mm = 0;
      return Hm => {
        mm >= Bm || (mm++, (0, Dm.j)("frame", `${Hm} at ${(0,Am.e)(performance.now())} ms${mm===Bm?" (last of these lines)":""}`))
      }
    }

    function am() {
      if (hm = 0, Pm) return;
      Pm = !0, document.hidden && (Lm = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Lm = performance.now(), Fm = null) : Fm = performance.now()
      }));
      const mm = bm();
      dm.l.subscribe("cameraZoomSet", (Hm => {
        0 === hm && Hm > 0 ? mm(`zoom left first person (to ${Hm.toFixed(1)})`) : hm > 0 && 0 === Hm && mm("zoom back to first person"), hm = Hm
      }));
      const Hm = bm(),
        Um = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [xm, Am] of Object.entries(Um)) dm.l.subscribe(xm, (() => {
        Hm(`emote wheel asked for (${Am})`)
      }))
    }

    function km(mm, Hm, Um) {
      (0, Dm.q)("frame") && (0, Dm.j)("frame", `${mm} prewarm ${Hm} after ${Math.round(Um)} ms, at ${(0,Am.e)(performance.now())} ms`)
    }

    function Rm(mm, Hm) {
      (0, Dm.q)("frame") && (0, Dm.j)("frame", `chat effect prewarm scope ${mm}, worn in the room: [${Hm.join(", ")}], at ${(0,Am.e)(performance.now())} ms`)
    }

    function lm(mm, Hm, Um) {
      if ((0, Dm.q)("frame")) {
        const dm = "menu" === Um ? "for the menu's tiles" : "for a player present";
        (0, Dm.j)("frame", `chat effect prewarm drew ${mm} ${dm} after ${Math.round(Hm)} ms, at ${(0,Am.e)(performance.now())} ms`)
      }
    }

    function Im(mm, Hm, Um) {
      (0, Dm.q)("frame") && (0, Dm.j)("frame", `emote wheel drawn closed (opacity ${Um}) ${mm} after ${Math.round(Hm)} ms, at ${(0,Am.e)(performance.now())} ms`)
    }

    function Nm(mm, Hm, Um) {
      (0, Dm.q)("frame") && (0, Dm.j)("frame", `join wait prewarm ${mm} ${Hm} after ${Math.round(Um)} ms, at ${(0,Am.e)(performance.now())} ms`)
    }

    function sm() {
      (0, Dm.q)("frame") && (0, Dm.j)("frame", `join wait prewarm off (joinWarm=off), at ${(0,Am.e)(performance.now())} ms`)
    }

    function pm() {
      (0, Dm.q)("frame") && (0, Dm.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Am.e)(performance.now())} ms`)
    }
    const Mm = 1e3,
      Km = 5e3,
      Qm = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function qm(mm) {
      var Hm;
      Qm.watching && (Qm.frames++, Qm.longestMs = Math.max(Qm.longestMs, mm), null !== (Hm = tm) && void 0 !== Hm && Hm.tailOver && Jm())
    }
    let cm = "unknown",
      Xm = null,
      tm = null,
      jm = 0;

    function Zm(mm) {
      cm = mm
    }

    function Cm(mm) {
      return mm.join(",")
    }
    let nm = null;

    function om(mm) {
      nm = mm
    }

    function zm(mm, Hm) {
      Xm = {
        atMs: performance.now(),
        by: mm,
        slots: Cm(Hm)
      }
    }

    function Jm() {
      var mm;
      const Hm = tm;
      if (null === Hm) return;
      tm = null, null !== Hm.timer && clearTimeout(Hm.timer);
      const {
        longestMs: Um,
        frames: dm
      } = Qm;
      Qm.watching = !1;
      const xm = performance.now(),
        Pm = null !== (mm = Hm.closedMs) && void 0 !== mm ? mm : xm,
        Lm = `to ${Math.round(xm-Pm)} ms after its close ${Math.round(Pm-Hm.openedMs)} ms in`,
        Fm = 0 === dm ? "no drawn frames counted" : `longest frame ${(0,Am.e)(Um)} ms of ${dm}`;
      jm++, (0, Dm.j)("frame", `${Hm.text}; ${Fm} ${Lm}${jm===Bm?" (last of these lines)":""}`)
    }

    function um(mm, Hm, Um) {
      var dm;
      if (null === (dm = nm) || void 0 === dm || dm(null === Xm ? null : performance.now() - Xm.atMs), null !== tm && null === tm.closedMs) return;
      if (Jm(), !(0, Dm.q)("frame") || jm >= Bm) return;
      const Pm = performance.now(),
        hm = (0, xm.e)(),
        bm = [`emote wheel opened (${mm}) at ${(0,Am.e)(Pm)} ms`];
      null === Xm ? bm.push("never drawn before", null === hm ? "no render loss" : "a render loss before") : bm.push(`last drawn ${Math.round(Pm-Xm.atMs)} ms before (${Xm.by})`, Xm.slots === Cm(Hm) ? "slots same" : "slots changed", null !== hm && hm >= Xm.atMs ? "a render loss since" : "no render loss since"), bm.push(Um ? "face drawn afresh" : "face same", function(mm) {
        return null === Lm ? "page not hidden since the frame topic started" : null === Fm ? `page hidden ${Math.round(mm-Lm)} ms before, not shown since` : `page last hidden ${Math.round(mm-Lm)} ms before (for ${Math.round(Fm-Lm)} ms)`
      }(Pm), `backend ${cm}`), tm = {
        openedMs: Pm,
        closedMs: null,
        tailOver: !1,
        text: bm.join(", "),
        timer: null
      }, Qm.longestMs = 0, Qm.frames = 0, Qm.watching = !0
    }

    function Tm(mm) {
      zm("open", mm);
      const Hm = tm;
      null !== Hm && null === Hm.closedMs && (Hm.closedMs = performance.now(), Hm.timer = setTimeout((() => {
        Hm.tailOver = !0, Hm.timer = setTimeout(Jm, Km)
      }), Mm))
    }
  },
  13600: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am,
      g: () => xm
    });
    var dm = Um(17);
    const xm = "localBlockBroken";

    function Am() {
      return {
        onPlayerChangeBlock(mm, Hm, Um, Am, Dm, Bm) {
          "Air" === Bm && dm.l.Oh(xm)
        }
      }
    }
  },
  13804: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      g: () => Pm
    });
    var dm = Um(14),
      xm = Um(1762),
      Am = Um(92);
    const Dm = {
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

    function Bm() {
      return (0, Am.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Pm = new class {
      constructor(mm) {
        this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(mm, Hm) {
        var Um;
        if (!this.deps.enabled()) return;
        const dm = Dm[mm],
          xm = null !== Hm && void 0 !== Hm ? Hm : dm.pattern;
        if (null === xm) return void console.warn("No vibration pattern for", mm);
        const Am = this.deps.now();
        Am - this.lastAnyAt < 40 && dm.priority < this.playingPriority || Am - (null !== (Um = this.lastAt.get(mm)) && void 0 !== Um ? Um : -1 / 0) < dm.minGapMs || Am < this.playingUntil && dm.priority < this.playingPriority || (this.lastAt.set(mm, Am), this.lastAnyAt = Am, this.playingUntil = Am + xm.reduce(((mm, Hm) => mm + Hm), 0), this.playingPriority = dm.priority, this.deps.vibrate(xm))
      }
    }({
      vibrate: mm => {
        navigator.vibrate([...mm])
      },
      now: () => performance.now(),
      enabled: () => Bm() && dm.d.get("isTouchScreen") && dm.d.get("clientEscMenuOptions").vibration && !(0, xm.d)()
    })
  },
  13592: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(1520);

    function xm(mm, Hm) {
      var Um, xm;
      try {
        const Um = (0, dm.c)();
        if ("function" === typeof Um) {
          const dm = new Um(mm, Hm);
          if (dm.type === mm) return dm
        }
      } catch {}
      const Am = document.createEvent("Event");
      return Am.initEvent(mm, null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.bubbles) && void 0 !== Um && Um, null !== (xm = null === Hm || void 0 === Hm ? void 0 : Hm.cancelable) && void 0 !== xm && xm), Am
    }
  },
  13645: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return !mm.hidden && (Hm || !mm.isRewardedAd)
    }

    function xm(mm) {
      return "object" === typeof mm ? mm.option : mm
    }

    function Am(mm, Hm) {
      var Um;
      if ("dropdown" === (null === (Um = mm.userInput) || void 0 === Um ? void 0 : Um.type) && "object" === typeof mm.userInput.dropdownOptions[0]) {
        for (const Um of mm.userInput.dropdownOptions)
          if (xm(Um) === Hm) return "object" === typeof Um ? Um.cost : mm.cost;
        console.error("Didn't find matching option for dropdown item. Item:", mm, "input:", Hm)
      }
      return mm.cost
    }

    function Dm(mm, Hm, Um) {
      var dm;
      const xm = null !== (dm = Um.excludedPlayers) && void 0 !== dm ? dm : [Hm];
      return mm.filter((mm => !xm.includes(mm)))
    }
    Um.d(Hm, {
      e: () => Am,
      f: () => xm,
      i: () => Dm,
      k: () => dm
    })
  },
  13085: (mm, Hm, Um) => {
    var dm = {
      "./nintendo/A.svg": 13094,
      "./nintendo/B.svg": 13103,
      "./nintendo/Down.svg": 13111,
      "./nintendo/Home.svg": 13114,
      "./nintendo/LB.svg": 13116,
      "./nintendo/LS.svg": 13121,
      "./nintendo/LT.svg": 13129,
      "./nintendo/Left.svg": 13137,
      "./nintendo/LeftStick.svg": 13145,
      "./nintendo/Menu.svg": 13151,
      "./nintendo/RB.svg": 13154,
      "./nintendo/RS.svg": 13161,
      "./nintendo/RT.svg": 13169,
      "./nintendo/Right.svg": 13172,
      "./nintendo/RightStick.svg": 13174,
      "./nintendo/Up.svg": 13176,
      "./nintendo/View.svg": 13181,
      "./nintendo/X.svg": 13186,
      "./nintendo/Y.svg": 13194,
      "./playstation/A.svg": 13199,
      "./playstation/B.svg": 13202,
      "./playstation/Down.svg": 13208,
      "./playstation/Home.svg": 13212,
      "./playstation/LB.svg": 13217,
      "./playstation/LS.svg": 13223,
      "./playstation/LT.svg": 13225,
      "./playstation/Left.svg": 13227,
      "./playstation/LeftStick.svg": 13230,
      "./playstation/Menu.svg": 13237,
      "./playstation/RB.svg": 13240,
      "./playstation/RS.svg": 13246,
      "./playstation/RT.svg": 13250,
      "./playstation/Right.svg": 13258,
      "./playstation/RightStick.svg": 13261,
      "./playstation/Up.svg": 13268,
      "./playstation/View.svg": 13274,
      "./playstation/X.svg": 13279,
      "./playstation/Y.svg": 13286,
      "./steamdeck/A.svg": 13289,
      "./steamdeck/B.svg": 13295,
      "./steamdeck/Down.svg": 13302,
      "./steamdeck/Home.svg": 13308,
      "./steamdeck/LB.svg": 13310,
      "./steamdeck/LS.svg": 13316,
      "./steamdeck/LT.svg": 13324,
      "./steamdeck/Left.svg": 13326,
      "./steamdeck/LeftStick.svg": 13332,
      "./steamdeck/Menu.svg": 13337,
      "./steamdeck/RB.svg": 13343,
      "./steamdeck/RS.svg": 13351,
      "./steamdeck/RT.svg": 13354,
      "./steamdeck/Right.svg": 13363,
      "./steamdeck/RightStick.svg": 13366,
      "./steamdeck/Up.svg": 13371,
      "./steamdeck/View.svg": 13379,
      "./steamdeck/X.svg": 13382,
      "./steamdeck/Y.svg": 13390,
      "./xbox/A.svg": 13395,
      "./xbox/B.svg": 13400,
      "./xbox/Down.svg": 13408,
      "./xbox/Home.svg": 13417,
      "./xbox/LB.svg": 13421,
      "./xbox/LS.svg": 13428,
      "./xbox/LT.svg": 13437,
      "./xbox/Left.svg": 13442,
      "./xbox/LeftStick.svg": 13446,
      "./xbox/Menu.svg": 13451,
      "./xbox/RB.svg": 13456,
      "./xbox/RS.svg": 13461,
      "./xbox/RT.svg": 13465,
      "./xbox/Right.svg": 13472,
      "./xbox/RightStick.svg": 13481,
      "./xbox/Up.svg": 13487,
      "./xbox/View.svg": 13493,
      "./xbox/X.svg": 13501,
      "./xbox/Y.svg": 13504
    };

    function xm(mm) {
      var Hm = Am(mm);
      return Um(Hm)
    }

    function Am(mm) {
      if (!Um.o(dm, mm)) {
        var Hm = new Error("Cannot find module '" + mm + "'");
        throw Hm.code = "MODULE_NOT_FOUND", Hm
      }
      return dm[mm]
    }
    xm.keys = function() {
      return Object.keys(dm)
    }, xm.resolve = Am, mm.exports = xm, xm.id = 13085
  },
  13094: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  13103: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13111: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13114: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13116: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13121: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13129: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13137: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13145: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13151: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13154: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13161: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13169: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13172: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13174: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13176: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13181: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13186: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13194: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13199: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13202: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13208: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13212: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13217: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13223: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13225: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13227: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13230: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13237: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13240: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13246: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13250: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13258: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13261: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13268: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13274: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13279: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13286: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13289: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13295: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13302: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13308: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13310: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13316: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13324: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13326: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13332: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13337: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13343: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13351: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13354: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13363: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13366: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13371: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13379: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13382: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13390: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13395: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13400: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13408: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13417: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13421: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13428: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13437: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13442: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13446: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13451: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13456: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13461: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13465: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13472: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13481: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13487: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13493: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13501: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13504: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);