export const id = 37;
export const ids = [37];
export const modules = {
  10700: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Nt,
      d: () => xt
    });
    var kt = Bt(69);
    const St = "data-tab-swipe-ignore",
      Nt = {
        [St]: ""
      },
      gt = 60,
      Lt = 2.5,
      Yt = 700,
      Dt = 24,
      dt = `input, textarea, select, [contenteditable], [${St}]`;

    function xt(tt, rt, Bt) {
      const St = (0, kt.useRef)(Bt);
      St.current = Bt, (0, kt.useEffect)((() => {
        const Bt = tt.current;
        if (!rt || null === Bt) return;
        let kt = null;
        const Nt = tt => {
            kt = null;
            const rt = tt.touches[0];
            1 !== tt.touches.length || !(tt.target instanceof Element) || rt.clientX < Dt || rt.clientX > window.innerWidth - Dt || null !== tt.target.closest(dt) || (kt = {
              x: rt.clientX,
              y: rt.clientY,
              time: tt.timeStamp,
              target: tt.target
            })
          },
          xt = tt => {
            const rt = kt;
            if (kt = null, null === rt || tt.touches.length > 0 || tt.timeStamp - rt.time > Yt) return;
            const Nt = tt.changedTouches[0],
              Dt = Nt.clientX - rt.x,
              dt = Nt.clientY - rt.y;
            Math.abs(Dt) >= gt && Math.abs(Dt) >= Lt * Math.abs(dt) && ! function(tt, rt) {
              for (let Bt = tt; null !== Bt && Bt !== rt; Bt = Bt.parentElement)
                if (Bt.scrollWidth > Bt.clientWidth + 1) {
                  const tt = getComputedStyle(Bt).overflowX;
                  if ("auto" === tt || "scroll" === tt) return !0
                } return !1
            }(rt.target, Bt) && St.current(Dt < 0 ? 1 : -1)
          },
          nt = () => {
            kt = null
          };
        return Bt.addEventListener("touchstart", Nt, {
          passive: !0
        }), Bt.addEventListener("touchend", xt, {
          passive: !0
        }), Bt.addEventListener("touchcancel", nt, {
          passive: !0
        }), () => {
          Bt.removeEventListener("touchstart", Nt), Bt.removeEventListener("touchend", xt), Bt.removeEventListener("touchcancel", nt)
        }
      }), [tt, rt])
    }
  },
  13083: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      f: () => Nt,
      h: () => gt,
      i: () => Yt
    });
    var kt = Bt(2600);

    function St() {
      var tt, rt;
      return null !== (tt = null === (rt = kt.c.get("_spectatorHud")) || void 0 === rt ? void 0 : rt.watchingId) && void 0 !== tt ? tt : null
    }

    function Nt() {
      return null !== St()
    }

    function gt(tt) {
      return function() {
        Nt() || tt(...arguments)
      }
    }

    function Lt(tt, rt) {
      if (null === tt || void 0 === tt) return !1;
      const Bt = St();
      return null === Bt ? rt(tt) : `${tt}` === `${Bt}`
    }

    function Yt(tt) {
      let rt = St();
      return kt.c.subscribe("_spectatorHud", (() => {
        const Bt = St();
        Bt !== rt && (rt = Bt, tt(Bt))
      }))
    }
  },
  12523: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Ut,
      B: () => Mt,
      c: () => gt,
      f: () => St,
      j: () => Nt,
      l: () => nt,
      p: () => xt,
      t: () => Dt,
      v: () => Lt,
      x: () => kt
    });
    const kt = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      St = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: kt
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Nt = {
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
      gt = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Lt = tt => {
        var rt;
        return null !== (rt = gt.find((rt => rt.includes(tt)))) && void 0 !== rt ? rt : [tt]
      },
      Yt = Object.fromEntries(St.flatMap((tt => {
        let {
          group: rt,
          actions: Bt
        } = tt;
        return Bt.map((tt => [tt, rt]))
      }))),
      Dt = tt => Yt[tt],
      dt = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      xt = tt => {
        var rt;
        return [Dt(tt), ...null !== (rt = dt[tt]) && void 0 !== rt ? rt : []]
      },
      nt = new Set(["menu", "inventory", "keyboard"]),
      Ut = {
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
      Mt = new Set(["forward", "backward", "left", "right"])
  },
  12521: (tt, rt, Bt) => {
    Bt.d(rt, {
      B: () => yt,
      C: () => Ot,
      D: () => Zt,
      E: () => Pt,
      H: () => dt,
      L: () => jt,
      M: () => mt,
      b: () => Kt,
      d: () => Qt,
      g: () => nt,
      k: () => Ut,
      o: () => Ft,
      s: () => bt,
      v: () => ct,
      y: () => Xt
    });
    var kt = Bt(12523),
      St = Bt(12525),
      Nt = Bt(12495),
      gt = Bt(12540);
    const Lt = tt => {
        var rt, Bt;
        return null !== (rt = null === (Bt = kt.c.find((rt => {
          let [Bt] = rt;
          return Bt === tt
        }))) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : tt
      },
      Yt = (tt, rt) => {
        var Bt;
        const St = Lt(rt);
        return null !== (Bt = tt[St]) && void 0 !== Bt ? Bt : kt.j[St]
      },
      Dt = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((tt => {
        let [rt, Bt] = tt;
        return [
          [rt, Bt],
          [Bt, rt]
        ]
      }))),
      dt = (tt, rt) => null !== tt && void 0 !== tt ? tt : "nintendo" === rt,
      xt = tt => dt((0, St.e)().swapConfirmBack, (0, St.h)()) && Dt.get(tt) || tt,
      nt = tt => Yt((0, St.e)().bindings, xt(tt)),
      Ut = tt => kt.j[Lt(xt(tt))],
      Mt = Object.keys(kt.j),
      it = tt => "gameplay" === (0, kt.t)(tt) ? ["gameplay"] : (0, kt.p)(tt),
      Wt = (tt, rt) => {
        const Bt = it(rt);
        return it(tt).some((tt => Bt.includes(tt)))
      },
      ft = (tt, rt, Bt) => {
        const St = Yt(tt, rt),
          gt = new Set((0, kt.v)(rt)),
          Dt = [...gt];
        for (let kt = Dt.pop(); kt; kt = Dt.pop())
          for (const rt of Mt) {
            const Nt = Yt(tt, rt);
            gt.has(rt) || Nt !== Bt && Nt !== St || !Wt(kt, rt) || (gt.add(rt), Dt.push(rt))
          }
        const dt = {
          ...tt
        };
        for (const xt of gt) {
          const rt = Yt(tt, xt) === St ? Bt : St,
            gt = (0, kt.p)(xt).some((tt => kt.l.has(tt)));
          if ((0, Nt.N)(rt) && gt) return null;
          dt[Lt(xt)] = rt
        }
        for (const Nt of Object.keys(dt)) dt[Nt] === kt.j[Nt] && delete dt[Nt];
        return dt
      },
      Kt = (tt, rt) => null !== ft((0, St.e)().bindings, xt(tt), rt),
      Zt = (tt, rt) => {
        if (nt(tt) === rt) return !0;
        const Bt = ft((0, St.e)().bindings, xt(tt), rt);
        return !!Bt && ((0, St.k)({
          bindings: Bt
        }), !0)
      },
      Xt = (tt, rt) => {
        const Bt = (0, kt.v)(rt);
        return Mt.filter((rt => Lt(rt) === rt && !Bt.includes(rt) && Yt(tt, xt(rt)) !== nt(rt)))
      },
      Qt = ["southpaw", "triggersSwapped"],
      wt = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      ht = tt => Object.keys(wt[tt]),
      Ot = (tt, rt) => "southpaw" === tt ? rt.swapSticks : ht(tt).every((Bt => Yt(rt.bindings, Bt) === wt[tt][Bt])),
      jt = (tt, rt) => {
        const Bt = (0, St.e)();
        let Nt = Bt.bindings;
        for (const St of ht(tt)) {
          const Bt = rt ? wt[tt][St] : kt.j[St];
          if (Nt = ft(Nt, St, Bt), !Nt) return !1
        }
        return (0, St.k)({
          swapSticks: "southpaw" === tt ? rt : Bt.swapSticks,
          bindings: Nt
        }), !0
      },
      Pt = () => {
        (0, St.k)({
          swapSticks: !1,
          bindings: {}
        })
      },
      ct = () => (0, St.e)().swapSticks ? "RightStick" : "LeftStick",
      bt = () => (0, St.e)().swapSticks ? "LeftStick" : "RightStick",
      mt = tt => (0, St.e)().swapSticks && (0, Nt.N)(tt),
      yt = tt => mt(tt) ? ct() : bt(),
      Ft = tt => {
        if (kt.B.has(tt)) return ct();
        const rt = kt.A[tt];
        return rt && ("leaderboard" !== rt || (0, gt.f)(tt, (0, gt.e)())) ? nt(rt) : null
      }
  },
  12485: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      ControllerCategory: () => DL,
      ControllerGlyph: () => nS,
      ControllerRoot: () => Yg,
      PadLobbyShortcuts: () => jg,
      PadSneakChip: () => ig,
      PadTooltip: () => fg,
      attachPressToContinue: () => ag,
      getBoundButton: () => dt.g,
      getControllerSettings: () => nt.e,
      getGlyphForNoaAction: () => dt.o,
      getInventoryCursorState: () => xL,
      getMenuShortcutButton: () => AB,
      getPadGlyphIconName: () => ng,
      getPadGlyphIconUrl: () => Ug,
      getPadRepeatTiming: () => it.f,
      handOverPadFocus: () => UL,
      hasActivePad: () => dL,
      isPadSteppingSlots: () => nL
    });
    const kt = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var St = Bt(1452),
      Nt = Bt(1841),
      gt = Bt(12490),
      Lt = Bt(91),
      Yt = Bt(13),
      Dt = Bt(19),
      dt = Bt(12521),
      xt = Bt(12548),
      nt = Bt(12525),
      Ut = Bt(12552),
      Mt = Bt(12495),
      it = Bt(12990),
      Wt = Bt(12996),
      ft = Bt(2231);
    const Kt = (tt, rt, Bt) => Math.max(rt, Math.min(Bt, tt)),
      Zt = tt => Math.min(tt.width, tt.height) / 720,
      Xt = tt => Math.max(.15, tt);
    class Qt {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(tt, rt) {
        const Bt = Math.hypot(tt.x, tt.y) >= (tt => Math.max(.3, tt))(rt);
        return this.locked ? (this.locked = Bt, !1) : Bt
      }
    }
    const wt = (tt, rt) => {
        const Bt = Kt(rt.dtMs, 0, 100),
          kt = Bt / 1e3,
          St = Zt(rt.viewport) * (rt.cursorSpeedPercent / 100),
          Nt = (0, Mt.n)(rt.stick, Xt(rt.moveDeadzone)),
          gt = Math.hypot(Nt.x, Nt.y),
          Lt = ((tt, rt, Bt) => {
            if (rt < .3) return 0;
            const kt = Bt / 350;
            return rt >= .85 ? Math.min(1, tt + kt) : Math.max(0, tt - kt)
          })(tt.speedRamp, gt, Bt);
        let Yt = tt.x,
          Dt = tt.y;
        if (gt > 0) {
          const tt = .45 + .55 * Lt,
            Bt = rt.context.overInteractive ? .45 : 1,
            dt = 1400 * (tt => {
              const rt = Kt(tt, 0, 1);
              return .3 * rt + .7 * rt * rt
            })(gt) * St * tt * Bt;
          Yt += Nt.x / gt * dt * kt, Dt += Nt.y / gt * dt * kt
        }
        const dt = Math.hypot(rt.dpad.x, rt.dpad.y);
        if (dt > 0) {
          const tt = 500 * St;
          Yt += rt.dpad.x / dt * tt * kt, Dt += rt.dpad.y / dt * tt * kt
        }
        const xt = rt.context.magnetTarget;
        if (xt && gt < .3 && 0 === dt) {
          const tt = ((tt, rt, Bt, kt, St) => {
            const Nt = rt.x - tt.x,
              gt = rt.y - tt.y,
              Lt = Math.hypot(Nt, gt);
            if (0 === Lt) return {
              x: 0,
              y: 0
            };
            const Yt = Math.min(Lt, St * (1 - kt / .3));
            let Dt = Nt / Lt * Yt,
              dt = gt / Lt * Yt;
            if (kt > 0) {
              const tt = Bt.x / kt,
                rt = Bt.y / kt,
                St = Dt * tt + dt * rt;
              St < 0 && (Dt -= St * tt, dt -= St * rt)
            }
            return {
              x: Dt,
              y: dt
            }
          })({
            x: Yt,
            y: Dt
          }, xt, Nt, gt, 120 * Zt(rt.viewport) * kt);
          Yt += tt.x, Dt += tt.y
        }
        return {
          x: Kt(Yt, 0, Math.max(0, rt.viewport.width - 1)),
          y: Kt(Dt, 0, Math.max(0, rt.viewport.height - 1)),
          speedRamp: Lt
        }
      },
      ht = tt => {
        const rt = (0, Mt.n)(tt, .2);
        return 0 !== rt.x || 0 !== rt.y
      },
      Ot = (tt, rt) => {
        const Bt = (0, Mt.n)(tt, .2),
          kt = Math.hypot(Bt.x, Bt.y);
        if (0 === kt) return {
          x: 0,
          y: 0
        };
        const St = kt * kt * 1600,
          Nt = Kt(rt, 0, 100) / 1e3;
        return {
          x: Bt.x / kt * St * Nt,
          y: Bt.y / kt * St * Nt
        }
      };
    var jt = Bt(5437),
      Pt = Bt(69),
      ct = Bt(1313),
      bt = Bt.n(ct),
      mt = Bt(1338);
    let yt = 0,
      Ft = !1;
    class pt {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(tt) {
        this.element = tt, this.shownKey = "", this.gap = null
      }
      show(tt) {
        const rt = this.element;
        if (!rt) return;
        const Bt = tt ? this.keepOnScreen(rt, tt) : null,
          kt = Bt ? `${Bt.left},${Bt.top},${Bt.width},${Bt.height}` : "";
        if (kt === this.shownKey) return;
        const St = "" === this.shownKey;
        this.shownKey = kt, rt.classList.toggle("Visible", null !== Bt), Bt && (rt.classList.toggle("Snap", St), rt.style.width = `${Bt.width}px`, rt.style.height = `${Bt.height}px`, rt.style.transform = `translate(${Bt.left}px, ${Bt.top}px)`, St && (rt.offsetWidth, rt.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(tt, rt) {
        var Bt;
        const kt = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Ft){Ft=!0;const tt=document.createElement("div");tt.setAttribute("aria-hidden","true"),tt.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(tt),new ResizeObserver((()=>{yt++})).observe(tt)}return String(yt)})()}`;
        (null === (Bt = this.gap) || void 0 === Bt ? void 0 : Bt.key) !== kt && (this.gap = {
          px: parseFloat(getComputedStyle(tt).paddingLeft) || 0,
          key: kt
        });
        const St = this.gap.px + 2,
          Nt = Math.max(rt.left, St),
          gt = Math.max(rt.top, St),
          Lt = Math.min(rt.left + rt.width, window.innerWidth - St),
          Yt = Math.min(rt.top + rt.height, window.innerHeight - St);
        return Lt <= Nt || Yt <= gt ? rt : {
          left: Nt,
          top: gt,
          width: Lt - Nt,
          height: Yt - gt
        }
      }
    }
    const st = tt => {
      let {
        placer: rt,
        className: Bt
      } = tt;
      const kt = (0, Pt.useCallback)((tt => {
        rt.setElement(tt)
      }), [rt]);
      return (0, mt.jsx)("div", {
        ref: kt,
        className: bt()("PadReticle", Bt),
        "aria-hidden": !0
      })
    };
    var Ct = Bt(13003);
    const Vt = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Tt = new class {
      constructor() {
        this.state = Vt, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(tt) {
        if (rt = this.state, Bt = tt, (rt.visible || Bt.visible) && (rt.visible !== Bt.visible || rt.x !== Bt.x || rt.y !== Bt.y || rt.pressed !== Bt.pressed)) {
          var rt, Bt;
          this.state = tt;
          for (const rt of this.listeners) rt(tt)
        }
      }
      hide() {
        this.set(Vt)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    };
    var ut = Bt(13019);
    const Jt = (tt, rt) => {
        let {
          kind: Bt,
          holding: kt,
          hasPress: St,
          hasBack: Nt,
          slotHasItem: gt
        } = rt;
        switch (tt) {
          case "primary":
            return "slot" === Bt ? "slotPrimary" : "recipe" === Bt || "button" === Bt ? St ? "pressPrimary" : "click" : "textField" === Bt ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Bt ? "slotSecondary" : "button" !== Bt && "recipe" !== Bt || !St ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Bt && gt ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Bt && gt && !kt ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return kt ? "cancel" : Nt ? "pressBack" : "close"
        }
      },
      At = tt => {
        const rt = [];
        if (tt.hotbarPicking) return rt.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), rt.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), rt;
        if (tt.holding) "slot" === tt.kind ? (rt.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), rt.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === tt.kind && rt.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), rt.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), rt.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), tt.openButtonCloses && rt.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Bt;
          "slot" === tt.kind && tt.slotHasItem ? (rt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), rt.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), rt.push({
            actions: ["inventoryQuickMove"],
            labelKey: tt.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), rt.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), rt.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== tt.kind && "recipe" !== tt.kind || !tt.pressHints ? "button" === tt.kind || "recipe" === tt.kind ? rt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === tt.kind && rt.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (tt.pressHints.primary && rt.push({
            actions: ["inventoryPrimary"],
            labelKey: tt.pressHints.primary
          }), tt.pressHints.secondary && rt.push({
            actions: ["inventorySecondary"],
            labelKey: tt.pressHints.secondary
          }));
          const kt = null === (Bt = tt.pressHints) || void 0 === Bt ? void 0 : Bt.back;
          kt && rt.push({
            actions: ["inventoryClose"],
            labelKey: kt
          });
          const St = [];
          tt.openButtonCloses && St.push("inventory"), kt || St.push("inventoryClose"), St.length > 0 && rt.push({
            actions: St,
            labelKey: "inventoryClose"
          })
        }
        return rt.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), tt.hasCategories ? rt.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : tt.hasList && rt.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), rt
      };
    var qt = Bt(13024),
      zt = Bt(3129);
    class lt {
      constructor(tt) {
        this.probes = tt, this.byContainer = new Map, this.byParent = new Map
      }
      find(tt, rt) {
        const Bt = (0, jt.g)(tt, "y", rt);
        if (!Bt) return null;
        let kt = this.byContainer.get(Bt);
        return kt || (this.probes.push({
          element: Bt,
          rect: vt(Bt.getBoundingClientRect())
        }), kt = {
          container: Bt,
          box: (0, jt.j)(Bt),
          group: Ht(Bt)
        }, this.byContainer.set(Bt, kt)), kt
      }
      findForParent(tt, rt) {
        let Bt = this.byParent.get(tt);
        return void 0 === Bt && (Bt = this.find(tt, rt), this.byParent.set(tt, Bt)), Bt
      }
    }
    const ot = new WeakMap;
    let et = 0;
    const Ht = tt => {
        let rt = ot.get(tt);
        return rt || (rt = "el:" + et++, ot.set(tt, rt)), rt
      },
      vt = tt => ({
        left: tt.left,
        top: tt.top,
        width: tt.width,
        height: tt.height
      }),
      It = tt => tt.width > 0 && tt.height > 0,
      Gt = (tt, rt) => It(tt) && tt.left + tt.width > 0 && tt.top + tt.height > 0 && tt.left < rt.width && tt.top < rt.height,
      Rt = (tt, rt, Bt) => {
        const kt = tt.top + tt.height / 2;
        return Gt(tt, rt) && (!Bt || kt >= Bt.top && kt <= Bt.bottom)
      },
      Et = tt => ({
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2
      }),
      tr = (tt, rt, Bt) => tt < 0 ? Bt >= 0 ? 0 : rt - 1 : ((tt + Bt) % rt + rt) % rt,
      rr = tt => "Left" === tt || "Right" === tt,
      Br = (tt, rt, Bt) => {
        const kt = rr(Bt),
          St = kt ? tt.top : tt.left,
          Nt = kt ? tt.height : tt.width,
          gt = kt ? rt.top : rt.left,
          Lt = kt ? rt.height : rt.width,
          Yt = Math.max(0, Math.max(gt - (St + Nt), St - (gt + Lt)));
        return Nt > 1.5 * Lt ? {
          gap: Yt,
          offset: Math.max(0, gt - St) + .1 * Math.max(0, St - gt)
        } : {
          gap: Yt,
          offset: Math.abs(gt + Lt / 2 - (St + Nt / 2))
        }
      },
      kr = (tt, rt, Bt) => {
        const kt = ((tt, rt, Bt) => {
          const kt = Et(tt),
            St = Et(rt),
            Nt = rr(Bt) ? Math.min(tt.width, rt.width) / 4 : Math.min(tt.height, rt.height) / 4;
          switch (Bt) {
            case "Right":
              return St.x - kt.x >= Nt ? Math.max(0, rt.left - (tt.left + tt.width)) : null;
            case "Left":
              return kt.x - St.x >= Nt ? Math.max(0, tt.left - (rt.left + rt.width)) : null;
            case "Down":
              return St.y - kt.y >= Nt ? Math.max(0, rt.top - (tt.top + tt.height)) : null;
            case "Up":
              return kt.y - St.y >= Nt ? Math.max(0, tt.top - (rt.top + rt.height)) : null
          }
        })(tt, rt, Bt);
        if (null === kt) return null;
        const St = Br(tt, rt, Bt);
        return kt + 3 * St.gap + .5 * St.offset
      },
      Sr = (tt, rt) => rt.visible || null !== rt.scrollGroup && rt.scrollGroup === tt.scrollGroup,
      Nr = (tt, rt, Bt, kt) => {
        let St = null,
          Nt = 1 / 0;
        for (const gt of rt) {
          if (gt.key === tt.key || !Sr(tt, gt) || !kt(gt)) continue;
          const rt = kr(tt.rect, gt.rect, Bt);
          null !== rt && rt < Nt && (St = gt, Nt = rt)
        }
        return St
      },
      gr = (tt, rt, Bt) => {
        const kt = Nr(tt, rt, Bt, (() => !0));
        if (!kt || rr(Bt) || null === tt.scrollGroup || kt.scrollGroup === tt.scrollGroup) return kt;
        const St = Nr(tt, rt, Bt, (rt => 0 === Br(tt.rect, rt.rect, Bt).gap));
        return null !== St && void 0 !== St ? St : kt
      },
      Lr = (tt, rt, Bt) => {
        let kt = null,
          St = 1 / 0;
        for (const Nt of rt) {
          if (!Nt.visible || Bt && !Bt(Nt)) continue;
          const rt = Et(Nt.rect),
            gt = Math.hypot(rt.x - tt.x, rt.y - tt.y);
          gt < St && (kt = Nt, St = gt)
        }
        return kt
      },
      Yr = tt => {
        const {
          rect: rt,
          clip: Bt
        } = tt;
        if (!Bt) return rt;
        const kt = Math.max(rt.left, Bt.left),
          St = Math.max(rt.top, Bt.top);
        return {
          left: kt,
          top: St,
          width: Math.min(rt.left + rt.width, Bt.left + Bt.width) - kt,
          height: Math.min(rt.top + rt.height, Bt.top + Bt.height) - St
        }
      },
      Dr = (tt, rt) => rt.x >= tt.left && rt.x < tt.left + tt.width && rt.y >= tt.top && rt.y < tt.top + tt.height,
      dr = (tt, rt) => {
        let Bt = null,
          kt = 1 / 0;
        for (const St of rt) {
          const rt = Yr(St);
          (St.visible || St.clip) && Dr(rt, tt) && (rt.width * rt.height < kt && (Bt = St, kt = rt.width * rt.height))
        }
        return Bt
      },
      xr = tt => {
        let rt = null;
        for (const Bt of tt) {
          if (!Bt.visible) continue;
          if (!rt) {
            rt = Bt;
            continue
          }
          const tt = Math.min(rt.rect.height, Bt.rect.height) / 2,
            kt = Bt.rect.top - rt.rect.top;
          (kt < -tt || Math.abs(kt) <= tt && Bt.rect.left < rt.rect.left) && (rt = Bt)
        }
        return rt
      },
      nr = (tt, rt, Bt, kt, St) => {
        const Nt = St % rt,
          gt = Math.floor(St / rt);
        return {
          left: tt.left + Nt * Bt,
          top: tt.top + gt * kt,
          width: tt.width,
          height: tt.height
        }
      },
      Ur = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Mr = ".LazyLoadedItemWrapper",
      ir = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      Wr = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      fr = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Kr = tt => tt.hasAttribute("data-inven-idx") ? "slot" : tt.hasAttribute("data-recipe-key") ? "recipe" : tt.hasAttribute("data-craft-ingredient") || (0, zt.y)(tt) ? "info" : (0, Ct.P)(tt) ? "textField" : "button",
      Zr = (tt, rt) => "slot" === rt ? Number(tt.getAttribute("data-inven-idx")) : null,
      Xr = tt => tt.matches(Mr) ? tt.querySelector(ir) : tt,
      Qr = tt => {
        var rt, Bt;
        return {
          element: tt,
          recipe: null !== (rt = tt && (null === (Bt = Xr(tt)) || void 0 === Bt ? void 0 : Bt.getAttribute("data-recipe-key"))) && void 0 !== rt ? rt : null
        }
      },
      wr = tt => {
        const rt = Xr(tt);
        if (!rt) return {
          kind: "pending",
          idx: null
        };
        const Bt = Kr(rt);
        return {
          kind: Bt,
          idx: Zr(rt, Bt)
        }
      },
      hr = tt => {
        const rt = [];
        for (const [Bt, kt] of Wr) {
          tt.matches(kt) && rt.push([Bt, tt]);
          for (const St of tt.querySelectorAll(kt)) rt.push([Bt, St])
        }
        return rt
      },
      Or = (tt, rt) => {
        for (const [Bt, kt] of tt)
          if (kt.contains(rt)) return Bt;
        return "other"
      },
      jr = (tt, rt, Bt, kt, St, Nt, gt, Lt) => {
        var Yt;
        const Dt = tt.children,
          dt = vt(Dt[0].getBoundingClientRect()),
          xt = [{
            element: Dt[0],
            rect: dt
          }];
        if (Nt.push(xt[0]), 0 === dt.width || 0 === dt.height) return;
        let nt = 1;
        for (; nt < Dt.length && Math.abs(Dt[nt].getBoundingClientRect().top - dt.top) < 1;) nt++;
        const Ut = tt => {
            const rt = {
              element: Dt[tt],
              rect: vt(Dt[tt].getBoundingClientRect())
            };
            return Nt.push(rt), xt.push(rt), rt.rect
          },
          Mt = nt > 1 ? Ut(1).left - dt.left : dt.width,
          it = Dt.length > nt ? Ut(nt).top - dt.top : dt.height,
          Wt = gt.find(tt, rt);
        let ft = null;
        if (Wt) {
          var Kt;
          const {
            container: tt,
            box: rt
          } = Wt;
          ft = null !== (Kt = Lt.get(tt)) && void 0 !== Kt ? Kt : null, ft || (ft = {
            top: tt.scrollTop,
            left: tt.scrollLeft,
            box: rt,
            viewport: kt,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Lt.set(tt, ft)), ft.probes.push(...xt)
        }
        const Zt = St.length;
        for (let ht = 0; ht < Dt.length; ht++) {
          var Xt, Qt, wt;
          const tt = Dt[ht],
            rt = nr(dt, nt, Mt, it, ht),
            Nt = tt.firstElementChild ? tt.querySelector(ir) : null,
            gt = Nt ? Kr(Nt) : "pending";
          St.push({
            key: Ht(tt),
            rect: rt,
            panel: Bt,
            scrollGroup: null !== (Xt = null === Wt || void 0 === Wt ? void 0 : Wt.group) && void 0 !== Xt ? Xt : null,
            visible: Rt(rt, kt, null === Wt || void 0 === Wt ? void 0 : Wt.box),
            clip: null !== (Qt = null === Wt || void 0 === Wt ? void 0 : Wt.box) && void 0 !== Qt ? Qt : null,
            element: tt,
            kind: gt,
            idx: Nt ? Zr(Nt, gt) : null,
            scrollContainer: null !== (wt = null === Wt || void 0 === Wt ? void 0 : Wt.container) && void 0 !== wt ? wt : null
          })
        }
        null === (Yt = ft) || void 0 === Yt || Yt.targets.push(...St.slice(Zt))
      },
      Pr = tt => tt instanceof Element && null !== tt.closest(Mr),
      cr = tt => null !== tt.scrollContainer && Pr(tt.element);
    class br {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(tt, rt, Bt, kt) {
        this.latched = {
          source: tt,
          focusKey: rt,
          sinceMs: Bt,
          hold: {
            id: ++this.presses,
            holdMs: kt
          }
        }
      }
      update(tt, rt, Bt) {
        const kt = this.latched;
        return kt ? tt && rt === kt.focusKey ? Bt - kt.sinceMs < kt.hold.holdMs ? null : (this.latched = null, kt.source) : (this.latched = null, null) : null
      }
      getHold() {
        var tt, rt;
        return null !== (tt = null === (rt = this.latched) || void 0 === rt ? void 0 : rt.hold) && void 0 !== tt ? tt : null
      }
      reset() {
        this.latched = null
      }
    }
    var mr = Bt(13033);
    const yr = {
        kind: "none"
      },
      Fr = tt => ({
        x: tt.clientX,
        y: tt.clientY
      }),
      pr = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class ar {
      constructor() {
        this.hovered = yr, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(tt, rt, Bt, kt, St) {
        const Nt = null !== rt ? {
            kind: "slot",
            idx: rt
          } : Bt ? {
            kind: "element",
            element: Bt
          } : yr,
          gt = `${St}|${Math.round(kt.clientX)},${Math.round(kt.clientY)}`,
          Lt = (Yt = this.hovered, Dt = Nt, "slot" === Yt.kind && "slot" === Dt.kind ? Yt.idx === Dt.idx : "element" === Yt.kind && "element" === Dt.kind ? Yt.element === Dt.element : Yt.kind === Dt.kind);
        var Yt, Dt;
        if (Lt && gt === this.signature) return;
        const dt = !Lt || St !== this.holding || "" === this.signature;
        this.signature = gt, this.holding = St, this.lastPoint = kt;
        const xt = this.hovered;
        if (this.hovered = Nt, "slot" === Nt.kind) return this.leaveElement(xt, null, kt), void(dt ? tt.hover(Nt.idx, kt) : tt.moveTo(kt));
        if (Lt) return void("element" === Nt.kind ? (0, Ct.m)(Nt.element, Nt.element, Fr(kt)) : tt.hover(null, kt));
        tt.hover(null, kt);
        const nt = "element" === Nt.kind ? Nt.element : null;
        "element" === xt.kind ? (0, Ct.m)(xt.element, nt, Fr(kt)) : nt && (0, Ct.m)(null, nt, Fr(kt))
      }
      invalidate() {
        this.signature = ""
      }
      clear(tt) {
        const rt = this.hovered;
        this.hovered = yr, this.signature = "", "none" !== rt.kind && (this.leaveElement(rt, null, this.lastPoint), tt && "slot" === rt.kind && tt.hover(null, this.lastPoint))
      }
      leaveElement(tt, rt, Bt) {
        "element" === tt.kind && (0, Ct.m)(tt.element, rt, Fr(Bt))
      }
    }
    class sr {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(tt, rt) {
        ht(tt) && (this.lastTiltedMs = rt)
      }
      allowsClick(tt) {
        return tt - this.lastTiltedMs > 150
      }
    }
    class Cr {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(tt) {
        return 0 !== (0, Mt.n)(tt, .2).y
      }
      step(tt, rt, Bt) {
        tt !== this.container && (this.container = tt, this.remainder = 0);
        const kt = Ot(rt, Bt).y;
        if (0 === kt) return this.remainder = 0, !1;
        const St = this.remainder + kt,
          Nt = Math.trunc(St);
        if (this.remainder = St - Nt, 0 === Nt) return !1;
        const gt = tt.scrollTop;
        return tt.scrollTop = gt + Nt, tt.scrollTop !== gt
      }
      current() {
        var tt;
        return null !== (tt = this.container) && void 0 !== tt && tt.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Vr = Bt(13039);
    const Tr = "[data-pad-inventory-default]",
      ur = ".HotBarGameItemsContainer .InvenItem.Selected",
      Jr = {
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
      Ar = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      qr = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      zr = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      lr = [...qr, ...zr],
      or = () => {
        return tt = (0, dt.g)("inventory"), !lr.map(dt.g).includes(tt) && !(0, Mt.N)(tt);
        var tt
      },
      er = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Hr = (tt, rt) => {
        const Bt = !(null === rt || void 0 === rt || !rt.isHolding());
        return function(tt, rt) {
          const Bt = tt.find((tt => tt.visible && rt(tt)));
          if (Bt) return Bt;
          for (var kt = arguments.length, St = new Array(kt > 2 ? kt - 2 : 0), Nt = 2; Nt < kt; Nt++) St[Nt - 2] = arguments[Nt];
          for (const gt of St) {
            const rt = xr(tt.filter(gt));
            if (rt) return rt
          }
          return xr(tt)
        }(tt, (tt => {
          const {
            element: rt
          } = tt;
          return rt.matches(Tr) || null !== rt.querySelector(Tr) || rt.matches(ur)
        }), (tt => "slot" === tt.kind ? Bt || null !== tt.idx && !(null === rt || void 0 === rt || !rt.hasItemAt(tt.idx)) : "recipe" === tt.kind || "pending" === tt.kind), (tt => "slot" === tt.kind || "button" === tt.kind))
      };
    class vr {
      constructor() {
        this.set = null, this.observer = new MutationObserver((tt => {
          tt.some((tt => !Pr(tt.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = tt => {
          this.scrolled(tt.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const tt = [],
              rt = [];
            let Bt = !1;
            const kt = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              St = new Map,
              Nt = new lt(rt);
            for (const xt of document.querySelectorAll(Ur)) {
              const dt = hr(xt);
              Bt ||= null !== xt.querySelector(".CreativeCategoryTab");
              for (const Bt of xt.querySelectorAll(`${Mr}:first-child`)) {
                const gt = Bt.parentElement;
                jr(gt, xt, Or(dt, gt), kt, tt, rt, Nt, St)
              }
              for (const Bt of xt.querySelectorAll(ir)) {
                var gt, Lt, Yt, Dt;
                if (Bt.closest(Mr) || Bt.closest("[data-pad-ignore]")) continue;
                const nt = null === (gt = Bt.parentElement) || void 0 === gt ? void 0 : gt.closest(ir);
                if (nt && xt.contains(nt)) continue;
                const Ut = Kr(Bt),
                  Mt = Zr(Bt, Ut);
                if (-1 === Mt) continue;
                const it = vt(Bt.getBoundingClientRect());
                rt.push({
                  element: Bt,
                  rect: it
                });
                const Wt = Nt.findForParent(Bt.parentElement, xt),
                  ft = Wt && !St.has(Wt.container) ? Wt : null;
                (ft ? It(it) : Gt(it, kt)) && tt.push({
                  key: Ht(Bt),
                  rect: it,
                  panel: Or(dt, Bt),
                  scrollGroup: null !== (Lt = null === ft || void 0 === ft ? void 0 : ft.group) && void 0 !== Lt ? Lt : null,
                  visible: Rt(it, kt, null === ft || void 0 === ft ? void 0 : ft.box),
                  clip: null !== (Yt = null === ft || void 0 === ft ? void 0 : ft.box) && void 0 !== Yt ? Yt : null,
                  element: Bt,
                  kind: Ut,
                  idx: Mt,
                  scrollContainer: null !== (Dt = null === ft || void 0 === ft ? void 0 : ft.container) && void 0 !== Dt ? Dt : null
                })
              }
            }
            for (const [xt, nt] of St) nt.holdsOthers = rt.some((tt => tt.element !== xt && xt.contains(tt.element) && !tt.element.closest(Mr)));
            const dt = new Map;
            for (const xt of tt) dt.set(xt.element, xt);
            return {
              targets: tt,
              byElement: dt,
              hasCategories: Bt,
              probes: rt,
              scrollers: St
            }
          })(), this.observer.disconnect();
          for (const tt of document.querySelectorAll(Ur)) this.observer.observe(tt, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(tt) {
        !this.set || tt instanceof Element && ((tt, rt) => {
          const Bt = tt.scrollers.get(rt);
          if (!Bt || Bt.holdsOthers || rt.scrollLeft !== Bt.left) return !1;
          const kt = rt.scrollTop - Bt.top;
          if (0 === kt) return !0;
          Bt.top = rt.scrollTop;
          for (const St of Bt.probes) St.rect.top -= kt;
          for (const St of Bt.targets) St.rect.top -= kt, St.visible = Rt(St.rect, Bt.viewport, Bt.box);
          return !0
        })(this.set, tt) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((tt => {
          return rt = tt.rect, Bt = tt.element.getBoundingClientRect(), !(rt.left === Bt.left && rt.top === Bt.top && rt.width === Bt.width && rt.height === Bt.height);
          var rt, Bt
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Ir = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Mt.G.map((tt => [tt, (0, it.b)(Mt.K)]))), this.stickRepeat = new Mt.d((0, it.b)(Mt.ob)), this.pageUpTimer = (0, it.b)(Mt.jb), this.pageDownTimer = (0, it.b)(Mt.jb), this.stickGate = new Qt, this.pointer = null, this.activePress = null, this.dropLatch = new br, this.scroller = new Cr, this.scrollStickClick = new sr, this.hover = new ar, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new pt, this.targets = new vr, this.hasCategories = !1, this.wasShowing = !1, this.state = mr.e, this.isActive = () => (0, qt.k)(), this.isShowing = () => "inventory" === xt.c.getActiveConsumerName() && (0, Ut.n)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, qt.h)()), (0, qt.k)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var tt;
            this.reopenSlotIdx = null !== (tt = this.focused ? wr(this.focused).idx : null) && void 0 !== tt ? tt : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, qt.v)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = tt => {
            (0, Lt.unstable_batchedUpdates)((() => {
              this.frame(tt)
            }))
          }, this.shouldBlockRealPointer = tt => tt.isTrusted && !(0, ft.k)(tt) && this.isShowing(), this.noteRealPointer = tt => {
            tt instanceof MouseEvent && tt.isTrusted && !(0, ft.k)(tt) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = tt.clientX, this.lastRealPointer.y = tt.clientY)
          }, this.wakePressActs = tt => {
            var rt;
            return tt === (0, dt.g)("inventoryClose") ? !(null !== (rt = (0, qt.h)()) && void 0 !== rt && rt.isHolding()) : !(tt !== (0, dt.g)("inventory") || !or()) || ((0, Mt.N)(tt) ? this.isNavButton(tt) : zr.some((rt => (0, dt.g)(rt) === tt)))
          }
        }
        frame(tt) {
          var rt, Bt, kt, St, Nt;
          const gt = (0, qt.h)();
          if (!(0, Ut.n)()) return void(this.wasShowing && (this.endInteraction(gt), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), tt.wokeDevice && this.focusWakePointer(!(null === gt || void 0 === gt || !gt.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, nt.e)().inventoryNavigation || this.pointer || this.engagePointer();
          const Lt = performance.now();
          this.handleNavigation(tt, Lt), this.handlePanels(tt), this.handlePaging(tt, Lt), this.handleScroll(tt), this.handleButtons(tt, Lt, gt), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Yt = this.ensureFocus(),
            Dt = this.focusContext(gt);
          this.ring.show(Yt);
          const xt = "slot" === Dt.kind ? Dt.idx : null,
            Mt = null !== (rt = null === (Bt = Dt.actionElement) || void 0 === Bt ? void 0 : Bt.querySelector(".DoCraftItem")) && void 0 !== rt ? rt : Dt.actionElement;
          this.pointer ? (this.hover.sync(gt, xt, Mt, ((tt, rt) => {
            const Bt = rt ? pr() : 0;
            return {
              clientX: tt.x - Bt,
              clientY: tt.y - Bt
            }
          })(this.pointer, Dt.holding), Dt.holding), Tt.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: tt.isHeld((0, dt.g)("inventoryPrimary"))
          })) : Yt && this.focused && this.hover.sync(gt, xt, Mt, ((tt, rt) => {
            if (!rt) return {
              clientX: tt.left + tt.width - 10,
              clientY: tt.top + tt.height / 2 - 10
            };
            const Bt = pr();
            return {
              clientX: tt.left + tt.width / 2 - Bt,
              clientY: tt.top + tt.height / 2 - Bt
            }
          })(Yt, Dt.holding), Dt.holding), this.publishState({
            showing: !0,
            kind: Dt.kind,
            holding: Dt.holding,
            slotHasItem: Dt.slotHasItem,
            pressHints: null !== (kt = null === (St = Dt.press) || void 0 === St ? void 0 : St.hints) && void 0 !== kt ? kt : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && cr(this.focusTarget),
            openButtonCloses: or(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Dt.kind && !(null === (Nt = Dt.actionElement) || void 0 === Nt || !Nt.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(tt) {
          var rt;
          const Bt = (0, Ut.e)();
          if (!Bt) return;
          this.targets.revalidate();
          const kt = this.getTargets().targets;
          this.setFocus(null !== (rt = dr(Bt, kt)) && void 0 !== rt ? rt : tt ? Lr(Bt, kt, (tt => {
            let {
              rect: rt
            } = tt;
            const kt = Math.max(rt.left - Bt.x, 0, Bt.x - (rt.left + rt.width)),
              St = Math.max(rt.top - Bt.y, 0, Bt.y - (rt.top + rt.height));
            return Math.hypot(kt, St) <= Math.min(rt.width, rt.height) / 2
          })) : null, !1), "cursor" === (0, nt.e)().inventoryNavigation && (this.pointer = {
            x: Bt.x,
            y: Bt.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const tt = this.lastRealPointer;
          if (!tt || "keyboardMouse" !== Yt.e.get("activeInputDevice")) return;
          const rt = document.elementFromPoint(tt.x, tt.y);
          rt && (0, Ct.m)(null, rt, tt)
        }
        endInteraction(tt) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const rt of this.dpadTimers.values()) rt.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(tt), this.ring.hide(), this.releasePointer(), this.publishState(mr.e)
        }
        getTargets() {
          const tt = this.targets.get();
          return this.hasCategories = tt.hasCategories, tt
        }
        currentTarget() {
          var tt;
          return this.focused && null !== (tt = this.getTargets().byElement.get(this.focused)) && void 0 !== tt ? tt : null
        }
        readFocusRect() {
          const tt = this.focused;
          if (null === tt || void 0 === tt || !tt.isConnected || !tt.closest(Ur)) return null;
          const rt = tt.getBoundingClientRect();
          return rt.width > 0 && rt.height > 0 ? {
            left: rt.left,
            top: rt.top,
            width: rt.width,
            height: rt.height
          } : null
        }
        ensureFocus() {
          const tt = this.readFocusRect();
          if (tt || this.pointer) return tt;
          const {
            targets: rt,
            byElement: Bt
          } = this.getTargets();
          let kt = null,
            St = !1;
          if (this.lastRect) kt = Lr(Et(this.lastRect), rt);
          else {
            var Nt, gt;
            const tt = ((tt, rt) => {
                const Bt = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Bt ? Hr(tt.filter((tt => Bt.contains(tt.element))), rt) : null
              })(rt, (0, qt.h)()),
              Lt = rt.find((tt => null !== tt.idx && tt.idx === this.reopenSlotIdx)),
              Yt = document.querySelector(ur);
            St = null !== tt || void 0 !== Lt, kt = null !== (Nt = null !== (gt = null !== tt && void 0 !== tt ? tt : Lt) && void 0 !== gt ? gt : Yt && Bt.get(Yt)) && void 0 !== Nt ? Nt : xr(rt)
          }
          return this.setFocus(kt, St), this.lastRect
        }
        setFocus(tt) {
          let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          tt && (this.focused = tt.element, this.focusTarget = tt, this.panelMemory.set(tt.panel, tt.element), rt && tt.scrollContainer && ((tt, rt) => {
            const Bt = tt.getBoundingClientRect(),
              kt = (0, jt.j)(rt),
              St = rt.scrollTop;
            return Bt.top < kt.top ? rt.scrollTop -= kt.top - Bt.top : Bt.bottom > kt.bottom && (rt.scrollTop += Bt.bottom - kt.bottom), rt.scrollTop !== St
          })(tt.element, tt.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, nt.e)().inventoryNavigation) {
              if (this.lastRect) {
                const tt = Et(this.lastRect);
                this.pointer = {
                  x: tt.x,
                  y: tt.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const tt = this.lastRect ? Et(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: tt.x,
            y: tt.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Tt.hide()
        }
        hoverAtPointer() {
          var tt;
          const rt = dr(this.pointer, this.getTargets().targets);
          this.focusTarget = rt, (null === rt || void 0 === rt ? void 0 : rt.element) !== this.focused && (this.focused = null !== (tt = null === rt || void 0 === rt ? void 0 : rt.element) && void 0 !== tt ? tt : null, rt && (this.panelMemory.set(rt.panel, rt.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(tt, rt) {
          const Bt = this.focusTarget,
            kt = Bt && (0, nt.e)().cursorMagnetism ? Et(Yr(Bt)) : null;
          this.pointer = wt(this.pointer, {
            stick: tt.leftStick,
            moveDeadzone: (0, nt.e)().moveDeadzone,
            dpad: rt,
            dtMs: tt.dtMs,
            cursorSpeedPercent: (0, nt.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: kt
            }
          })
        }
        move(tt) {
          this.targets.revalidate();
          const rt = this.currentTarget();
          rt && this.setFocus(gr(rt, this.getTargets().targets, tt))
        }
        step(tt) {
          const rt = this.pointer;
          if (rt && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((tt, rt, Bt) => {
            var kt;
            const St = {
              key: "",
              rect: {
                left: tt.x,
                top: tt.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (kt = gr(St, rt, Bt)) && void 0 !== kt ? kt : Lr(tt, rt)
          })(rt, this.getTargets().targets, tt));
          this.move(tt)
        }
        isNavButton(tt) {
          return !qr.some((rt => (0, dt.g)(rt) === tt)) && !(tt === (0, dt.g)("inventory") && or())
        }
        handleNavigation(tt, rt) {
          const Bt = (0, nt.e)().inventoryNavigation,
            kt = {
              x: 0,
              y: 0
            };
          let St = null;
          for (const Yt of Mt.G) {
            const Nt = this.isNavButton(Yt) && tt.isHeld(Yt);
            Nt && (kt.x += Jr[Yt].x, kt.y += Jr[Yt].y), this.dpadTimers.get(Yt).update(Nt, rt) && "cursor" !== Bt && (St ??= Yt)
          }
          const Nt = this.stickGate.update(tt.leftStick, (0, nt.e)().moveDeadzone);
          if (St && (this.step(St), this.stickGate.lock()), "slot" !== Bt) {
            const rt = ((tt, rt, Bt, kt) => "hybrid" !== tt ? "cursor" === tt : !kt && (rt || Bt))(Bt, null !== this.pointer, Nt, null !== St);
            return rt && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(tt, "cursor" === Bt ? kt : {
              x: 0,
              y: 0
            }))
          }
          const gt = (0, Mt.n)(tt.leftStick, (0, nt.e)().moveDeadzone),
            Lt = this.stickRepeat.update(Nt ? (0, Mt.qb)(gt) : null, rt);
          Lt && this.move(Lt)
        }
        applyCategoryPlace() {
          const tt = this.placeAfterCategory;
          if (!tt) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const rt = Lr(Et(tt.rect), this.getTargets().targets, (rt => rt.scrollGroup === tt.scrollGroup));
          this.setFocus(rt, !1)
        }
        applyFocusRequest() {
          const tt = (0, qt.v)();
          tt && (this.targets.invalidate(), this.setFocus((0, qt.d)(this.getTargets().targets, tt)))
        }
        handlePanels(tt) {
          var rt, Bt, kt;
          const St = tt.wasPressed((0, dt.g)("inventoryPanelPrevious")),
            Nt = tt.wasPressed((0, dt.g)("inventoryPanelNext"));
          if (!St && !Nt) return;
          const {
            targets: gt
          } = this.getTargets(), Lt = (Yt = ((tt, rt) => {
            const Bt = [];
            for (const St of tt) St.visible && !Bt.includes(St.panel) && Bt.push(St.panel);
            const kt = tt => {
              const kt = rt.indexOf(tt);
              return -1 === kt ? rt.length + Bt.indexOf(tt) : kt
            };
            return Bt.sort(((tt, rt) => kt(tt) - kt(rt)))
          })(gt, fr), Dt = null !== (rt = null === (Bt = this.focusTarget) || void 0 === Bt ? void 0 : Bt.panel) && void 0 !== rt ? rt : null, xt = Nt ? 1 : -1, 0 === Yt.length ? null : Yt[tr(null === Dt ? -1 : Yt.indexOf(Dt), Yt.length, xt)]);
          var Yt, Dt, xt;
          if (null === Lt) return;
          const nt = this.panelMemory.get(Lt),
            Ut = gt.filter((tt => tt.panel === Lt)),
            Mt = null !== (kt = Ut.find((tt => tt.element === nt && tt.visible))) && void 0 !== kt ? kt : Hr(Ut, (0, qt.h)());
          this.setFocus(Mt)
        }
        handlePaging(tt, rt) {
          const Bt = (0, dt.g)("menuPageUp"),
            kt = (0, dt.g)("menuPageDown"),
            St = this.pageUpTimer.update(tt.isHeld(Bt), rt),
            Nt = this.pageDownTimer.update(tt.isHeld(kt), rt);
          if (!St && !Nt) return;
          const gt = Nt ? 1 : -1;
          if (!tt.wasPressed(Nt ? kt : Bt) && this.hasCategories) return;
          if ((tt => {
              const rt = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === rt.length) return !1;
              const Bt = rt.findIndex((tt => tt.classList.contains("Selected"))),
                kt = rt[tr(Bt, rt.length, tt)];
              return (0, Ct.k)(kt, (0, Ct.y)(kt)), !0
            })(gt)) {
            var Lt, Yt;
            this.targets.invalidate();
            const tt = null !== (Lt = null === (Yt = this.focusTarget) || void 0 === Yt ? void 0 : Yt.scrollGroup) && void 0 !== Lt ? Lt : null,
              rt = this.readFocusRect();
            return void(this.placeAfterCategory = null !== tt && rt && !this.pointer ? {
              rect: rt,
              scrollGroup: tt
            } : null)
          }
          const {
            targets: Dt
          } = this.getTargets(), xt = this.currentTarget(), nt = xt && cr(xt) ? xt : Dt.find((tt => cr(tt) && tt.visible));
          if (!nt) return;
          const Ut = ((tt, rt, Bt, kt) => {
            if (null === tt.scrollGroup) return null;
            const St = Et(tt.rect),
              Nt = St.x,
              gt = St.y + ("Down" === Bt ? kt : -kt);
            let Lt = null,
              Yt = 1 / 0;
            for (const Dt of rt) {
              if (Dt.scrollGroup !== tt.scrollGroup || Dt.key === tt.key) continue;
              const rt = Et(Dt.rect);
              if ("Down" === Bt ? rt.y <= St.y : rt.y >= St.y) continue;
              const kt = Math.hypot(rt.x - Nt, rt.y - gt);
              kt < Yt && (Lt = Dt, Yt = kt)
            }
            return Lt
          })(nt, Dt, gt > 0 ? "Down" : "Up", nt.scrollContainer.clientHeight);
          this.setFocus(null !== Ut && void 0 !== Ut ? Ut : nt)
        }
        handleScroll(tt) {
          var rt, Bt, kt, St, Nt, gt;
          if (!this.scroller.isScrolling(tt.rightStick)) return void this.scroller.reset();
          const {
            targets: Lt
          } = this.getTargets(), Yt = this.pointer, Dt = !Yt && this.focusTarget && cr(this.focusTarget) ? this.focusTarget.scrollContainer : null, dt = Yt && (null === (rt = Lt.find((tt => tt.clip && Dr(tt.clip, Yt)))) || void 0 === rt ? void 0 : rt.scrollContainer), xt = null !== (Bt = null !== (kt = null !== (St = this.scroller.current()) && void 0 !== St ? St : dt) && void 0 !== kt ? kt : Dt) && void 0 !== Bt ? Bt : null === (Nt = Lt.find(cr)) || void 0 === Nt ? void 0 : Nt.scrollContainer;
          if (!xt || !this.scroller.step(xt, tt.rightStick, tt.dtMs)) return;
          this.targets.scrolled(xt);
          const nt = Yt || (null === (gt = this.focusTarget) || void 0 === gt ? void 0 : gt.scrollContainer) !== xt ? null : this.readFocusRect();
          if (!nt) return;
          const Ut = (0, jt.j)(xt),
            Mt = Et(nt);
          if (Mt.y < Ut.top || Mt.y > Ut.bottom) {
            const tt = this.focusTarget.scrollGroup,
              rt = Lr(Mt, this.getTargets().targets, (rt => rt.scrollGroup === tt));
            this.setFocus(rt, !1)
          }
        }
        focusContext(tt) {
          const {
            kind: rt,
            idx: Bt
          } = this.focused ? wr(this.focused) : {
            kind: null,
            idx: null
          }, kt = this.focused ? Xr(this.focused) : null, St = kt ? (0, Vr.d)(kt) : null;
          return {
            kind: rt,
            idx: Bt,
            actionElement: kt,
            press: St,
            hasPress: null !== St,
            hasBack: !(null === St || void 0 === St || !St.back),
            holding: tt.isHolding(),
            slotHasItem: null !== Bt && tt.hasItemAt(Bt)
          }
        }
        handleButtons(tt, rt, Bt) {
          var kt, St;
          if (!this.activePress || tt.isHeld(this.activePress.button) && (kt = this.activePress.target, St = this.focused, null !== kt.recipe ? Qr(St).recipe === kt.recipe : St === kt.element) || this.releasePress(), this.scrollStickClick.update(tt.rightStick, rt), !this.handleHotbarPick(tt, Bt)) {
            for (const [kt, St] of Ar) {
              const Nt = (0, dt.g)(St);
              if (!tt.wasPressed(Nt) || "openButton" === kt && !or()) continue;
              if ("RS" === Nt && !this.scrollStickClick.allowsClick(rt)) continue;
              const gt = this.focusContext(Bt),
                Lt = Jt(kt, gt);
              Lt && this.runIntent(Lt, gt, Nt, Bt)
            }
            this.handleDrop(tt, rt, Bt)
          }
        }
        handleHotbarPick(tt, rt) {
          const Bt = this.hotbarPick;
          if (!Bt) return !1;
          const kt = tt.wasPressed((0, dt.g)("inventoryPrimary")) || tt.wasPressed((0, dt.g)("inventoryHotbarSwap"));
          if (!kt && !tt.wasPressed((0, dt.g)("inventoryClose")) && !rt.isHolding()) return !(tt.wasPressed((0, dt.g)("inventory")) && or());
          const St = this.focusTarget;
          kt && "hotbar" === (null === St || void 0 === St ? void 0 : St.panel) && null !== St.idx && St.idx !== Bt.idx && (rt.swapWithHotbar(St.idx, Bt.idx), this.afterAction()), this.hotbarPick = null;
          const Nt = Bt.element.isConnected ? this.getTargets().byElement.get(Bt.element) : void 0;
          return Nt && this.setFocus(Nt), !0
        }
        startHotbarPick(tt) {
          var rt;
          const {
            targets: Bt,
            byElement: kt
          } = this.getTargets(), St = document.querySelector(ur), Nt = null !== (rt = St && kt.get(St)) && void 0 !== rt ? rt : Bt.find((tt => "hotbar" === tt.panel));
          Nt && this.focused && (this.hotbarPick = {
            idx: tt,
            element: this.focused
          }, this.setFocus(Nt))
        }
        focusKey() {
          return this.focused ? Ht(this.focused) : null
        }
        handleDrop(tt, rt, Bt) {
          const kt = (0, dt.g)("inventoryDrop");
          if (tt.wasPressed(kt)) {
            const tt = (St = this.focusContext(Bt)).holding ? {
              kind: "held"
            } : "slot" === St.kind && St.slotHasItem && null !== St.idx ? {
              kind: "slot",
              idx: St.idx
            } : null;
            return void(tt && (this.dropFrom(tt, !1, Bt), this.dropLatch.press(tt, this.focusKey(), rt, Wt.c[(0, nt.e)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var St;
          const Nt = this.dropLatch.update(tt.isHeld(kt), this.focusKey(), rt);
          Nt && ((tt, rt, Bt) => "held" === tt.kind ? rt : !rt && Bt(tt.idx))(Nt, Bt.isHolding(), Bt.hasItemAt) && (this.dropFrom(Nt, !0, Bt), this.afterAction())
        }
        dropFrom(tt, rt, Bt) {
          "held" === tt.kind ? Bt.dropHeld(rt, this.slotPoint()) : Bt.dropSlot(tt.idx, rt)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (tt => {
            const rt = Et(tt);
            return {
              clientX: rt.x,
              clientY: rt.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(tt, rt, Bt, kt) {
          const St = rt.idx,
            Nt = rt.actionElement;
          switch (Nt && er.has(tt) && (0, ft.q)(Nt), tt) {
            case "slotPrimary":
              kt.primary(St, this.slotPoint());
              break;
            case "slotSecondary":
              kt.secondary(St, this.slotPoint());
              break;
            case "slotQuickMove":
              kt.quickMove(St, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(St);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(rt.press, "pressPrimary" === tt ? "primary" : "secondary", Bt);
              break;
            case "click":
              (0, Ct.k)(Nt, (0, Ct.y)(Nt));
              break;
            case "openKeyboard":
              (0, Ct.P)(Nt) && (0, Ct.L)(Nt);
              break;
            case "pressBack":
              rt.press.back();
              break;
            case "cancel":
              kt.cancel();
              break;
            case "close":
              return this.releasePress(), void kt.close()
          }
          this.afterAction()
        }
        startPress(tt, rt, Bt) {
          this.releasePress(), tt.press(rt) && (this.activePress = {
            handlers: tt,
            button: Bt,
            target: Qr(this.focused)
          })
        }
        releasePress() {
          var tt, rt, Bt;
          null === (tt = this.activePress) || void 0 === tt || null === (rt = (Bt = tt.handlers).release) || void 0 === rt || rt.call(Bt), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(tt) {
          ((tt, rt) => {
            var Bt, kt, St, Nt, gt, Lt;
            return tt.showing === rt.showing && tt.kind === rt.kind && tt.holding === rt.holding && tt.slotHasItem === rt.slotHasItem && (null === (Bt = tt.pressHints) || void 0 === Bt ? void 0 : Bt.primary) === (null === (kt = rt.pressHints) || void 0 === kt ? void 0 : kt.primary) && (null === (St = tt.pressHints) || void 0 === St ? void 0 : St.secondary) === (null === (Nt = rt.pressHints) || void 0 === Nt ? void 0 : Nt.secondary) && (null === (gt = tt.pressHints) || void 0 === gt ? void 0 : gt.back) === (null === (Lt = rt.pressHints) || void 0 === Lt ? void 0 : Lt.back) && tt.hasCategories === rt.hasCategories && tt.hasList === rt.hasList && tt.openButtonCloses === rt.openButtonCloses && tt.steppingSlots === rt.steppingSlots && tt.hotbarPicking === rt.hotbarPicking && tt.quickMoveToHotbar === rt.quickMoveToHotbar && tt.dropStackHold === rt.dropStackHold
          })(tt, this.state) || (this.state = tt, Dt.g.Fx(mr.g, tt))
        }
      },
      Gr = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Rr = Bt(13042),
      Er = Bt(471),
      tB = Bt(2127),
      rB = Bt(1316),
      BB = Bt(1326),
      kB = Bt(2600),
      SB = Bt(4481),
      NB = Bt(4453),
      gB = Bt(12523);
    const LB = "[data-pad-secondary]",
      YB = tt => tt instanceof HTMLElement && (0, zt.t)(tt) && !(0, zt.y)(tt),
      DB = tt => {
        const rt = tt.querySelector(LB);
        if (rt && YB(rt)) return rt;
        for (const St of null !== (Bt = null === (kt = tt.parentElement) || void 0 === kt ? void 0 : kt.children) && void 0 !== Bt ? Bt : []) {
          var Bt, kt;
          if (St !== tt && St.matches(LB) && YB(St)) return St
        }
        return null
      },
      dB = (tt, rt, Bt, kt) => Math.max(0, Math.max(tt, Bt) - Math.min(rt, kt)),
      xB = (tt, rt, Bt, kt) => Math.max(0, Math.min(rt, kt) - Math.max(tt, Bt)),
      nB = (tt, rt, Bt) => {
        const kt = (tt.left + tt.right) / 2,
          St = (tt.top + tt.bottom) / 2,
          Nt = (rt.left + rt.right) / 2,
          gt = (rt.top + rt.bottom) / 2;
        if ("Left" === Bt || "Right" === Bt) {
          const Lt = "Right" === Bt ? 1 : -1;
          return {
            forwardGap: "Right" === Bt ? rt.left - tt.right : tt.left - rt.right,
            centreForward: (Nt - kt) * Lt,
            sidewaysGap: dB(tt.top, tt.bottom, rt.top, rt.bottom),
            sidewaysOverlap: xB(tt.top, tt.bottom, rt.top, rt.bottom),
            centreSideways: Math.abs(gt - St),
            startSideways: Math.abs(rt.top - tt.top),
            fromSidewaysSize: tt.bottom - tt.top,
            toSidewaysSize: rt.bottom - rt.top,
            toLength: rt.right - rt.left
          }
        }
        const Lt = "Down" === Bt ? 1 : -1;
        return {
          forwardGap: "Down" === Bt ? rt.top - tt.bottom : tt.top - rt.bottom,
          centreForward: (gt - St) * Lt,
          sidewaysGap: dB(tt.left, tt.right, rt.left, rt.right),
          sidewaysOverlap: xB(tt.left, tt.right, rt.left, rt.right),
          centreSideways: Math.abs(Nt - kt),
          startSideways: Math.abs(rt.left - tt.left),
          fromSidewaysSize: tt.right - tt.left,
          toSidewaysSize: rt.right - rt.left,
          toLength: rt.bottom - rt.top
        }
      },
      UB = tt => tt.centreForward > .5 && tt.forwardGap >= -tt.toLength / 2,
      MB = tt => {
        const rt = tt.sidewaysOverlap > 0 ? 0 : 2 * tt.fromSidewaysSize,
          Bt = tt.fromSidewaysSize > 1.5 * tt.toSidewaysSize ? tt.startSideways : tt.centreSideways;
        return Math.max(0, tt.forwardGap) + 3 * tt.sidewaysGap + rt + .1 * Bt
      },
      iB = (tt, rt) => xB(tt.top, tt.bottom, rt.top, rt.bottom) > 0 || rt.bottom - rt.top > rt.right - rt.left,
      WB = (tt, rt, Bt, kt, St, Nt) => {
        const gt = St ? KB(tt, rt, Bt, St) : new Set,
          Lt = XB(tt, rt, Bt, gt);
        return Lt < 0 && gt.size > 0 && Nt ? fB(tt, rt, Bt, Nt) : kt && Lt >= 0 ? ZB(tt, rt, Bt, kt, Lt, gt) : Lt
      },
      fB = (tt, rt, Bt, kt) => {
        const St = new Set,
          Nt = XB(tt, rt, "Up", St) >= 0,
          gt = XB(tt, rt, "Down", St) >= 0,
          Lt = new Set;
        return rt.forEach(((rt, Bt) => {
          const St = rt.top + rt.bottom < tt.top + tt.bottom;
          kt[Bt] && !(St ? Nt : gt) || Lt.add(Bt)
        })), XB(tt, rt, Bt, Lt)
      },
      KB = (tt, rt, Bt, kt) => {
        const St = new Set;
        return "Left" !== Bt && "Right" !== Bt || rt.forEach(((rt, Bt) => {
          kt[Bt] && xB(tt.top, tt.bottom, rt.top, rt.bottom) <= 0 && St.add(Bt)
        })), St
      },
      ZB = (tt, rt, Bt, kt, St, Nt) => {
        const gt = nB(tt, rt[St], Bt).forwardGap;
        let Lt = St,
          Yt = kt[St],
          Dt = 1 / 0;
        return rt.forEach(((rt, dt) => {
          const xt = kt[dt];
          if (Nt.has(dt) || xt < Yt || xt === Yt && Lt === St) return;
          const nt = nB(tt, rt, Bt);
          if (!UB(nt) || nt.forwardGap < 0 || nt.forwardGap >= gt) return;
          const Ut = MB(nt);
          (xt > Yt || Ut < Dt) && (Lt = dt, Yt = xt, Dt = Ut)
        })), Lt
      },
      XB = (tt, rt, Bt, kt) => {
        let St = -1,
          Nt = 1 / 0;
        if (rt.forEach(((rt, gt) => {
            const Lt = ((tt, rt, Bt) => {
              const kt = nB(tt, rt, Bt);
              if (!UB(kt)) return null;
              const St = Math.max(0, kt.forwardGap);
              return kt.sidewaysOverlap <= 0 && kt.sidewaysGap > 2 * (St + 1) ? null : MB(kt)
            })(tt, rt, Bt);
            null !== Lt && Lt < Nt && !kt.has(gt) && (Nt = Lt, St = gt)
          })), St < 0) return -1;
        const gt = rt[St],
          Lt = nB(tt, gt, Bt).forwardGap;
        let Yt = Lt,
          Dt = St;
        return rt.forEach(((rt, Nt) => {
          if (Nt === St || kt.has(Nt) || !((tt, rt, Bt) => {
              const kt = "Left" === Bt || "Right" === Bt,
                St = kt ? xB(tt.top, tt.bottom, rt.top, rt.bottom) : xB(tt.left, tt.right, rt.left, rt.right),
                Nt = kt ? Math.min(tt.bottom - tt.top, rt.bottom - rt.top) : Math.min(tt.right - tt.left, rt.right - rt.left);
              return St > 0 && St >= Nt / 2
            })(rt, gt, Bt)) return;
          const dt = nB(tt, rt, Bt);
          UB(dt) && dt.forwardGap + dt.toLength <= Lt + 1 && dt.forwardGap < Yt && (Yt = dt.forwardGap, Dt = Nt)
        })), Dt
      },
      QB = (tt, rt) => {
        let Bt = -1,
          kt = 1 / 0;
        return rt.forEach(((rt, St) => {
          const Nt = Math.max(rt.left - tt.x, 0, tt.x - rt.right),
            gt = Math.max(rt.top - tt.y, 0, tt.y - rt.bottom),
            Lt = Math.hypot(Nt, gt);
          Lt < kt && (kt = Lt, Bt = St)
        })), Bt
      },
      wB = (tt, rt) => {
        const Bt = Math.min(tt.bottom - tt.top, rt.bottom - rt.top) / 2;
        return Math.abs(tt.top - rt.top) > Bt ? tt.top - rt.top : tt.left - rt.left
      },
      hB = tt => {
        let rt = -1;
        for (let Bt = 0; Bt < tt.length; Bt++)(rt < 0 || wB(tt[Bt], tt[rt]) < 0) && (rt = Bt);
        return rt
      };
    var OB = Bt(2245),
      jB = Bt(13051),
      PB = Bt(13059);
    const cB = tt => {
        if ("death" !== tt || "inGame" !== Yt.e.get("gameState") || "off" === (0, nt.e)().quickChat || null === (0, OB.b)()) return !1;
        const rt = (0, dt.g)("chat");
        return rt !== (0, dt.g)("menuConfirm") && rt !== (0, dt.g)("menuBack")
      },
      bB = new jB.e;
    var mB = Bt(6743),
      yB = Bt(13063),
      FB = Bt(13071);
    const pB = tt => {
        let rt = null;
        for (const Bt of tt.querySelectorAll("[data-pad-tabs]"))(0, zt.t)(Bt) && (!rt || Number(Bt.dataset.padTabs) < Number(rt.dataset.padTabs)) && (rt = Bt);
        return rt
      },
      aB = (tt, rt, Bt, kt) => {
        tt.focusWhenFound((() => {
          const St = tt.pickInitial(rt);
          if (St && !Bt.has(St) && (null === kt || void 0 === kt || !kt.contains(St))) return St;
          const Nt = ((tt, rt) => {
              const Bt = rt => tt.getEnabledCandidates(rt).filter((tt => !tt.closest("[data-pad-tabs]")));
              for (const kt of (0, zt.k)(rt)) {
                const tt = Bt(kt);
                if (tt.length > 0) return tt
              }
              return Bt(rt)
            })(tt, rt).filter((tt => !Bt.has(tt))),
            gt = hB(Nt.map((tt => tt.getBoundingClientRect())));
          return gt >= 0 ? Nt[gt] : null
        }), 3e3)
      },
      sB = (tt, rt, Bt, kt) => {
        var St;
        const Nt = ((tt, rt) => {
          if (0 === tt.length) return null;
          const Bt = tt.findIndex((tt => "true" === tt.dataset.padSelected));
          return Bt < 0 ? rt > 0 ? tt[0] : tt[tt.length - 1] : tt[(Bt + rt + tt.length) % tt.length]
        })([...Bt.querySelectorAll("[data-pad-tab]")].filter((tt => (0, zt.t)(tt) && !(0, zt.y)(tt))), kt);
        if (!Nt) return;
        const gt = null !== (St = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== St ? St : null,
          Lt = !(null === gt || void 0 === gt || !gt.isConnected) && Bt.contains(gt),
          Yt = tt && !Lt ? new Set(tt.getEnabledCandidates(rt)) : null;
        (0, Ct.b)(Nt), tt && (Yt ? aB(tt, rt, Yt, Bt) : tt.setFocus(Nt, {
          byUser: !0
        }))
      },
      CB = tt => {
        var rt;
        const Bt = (0, jt.j)(null !== (rt = (0, jt.g)(tt, "x")) && void 0 !== rt ? rt : tt),
          kt = (0, zt.g)(tt).filter((tt => !(0, zt.y)(tt))),
          St = kt.filter((tt => (0, jt.p)(tt.getBoundingClientRect(), Bt)));
        return (St.length > 0 ? St : kt).sort(((tt, rt) => wB(tt.getBoundingClientRect(), rt.getBoundingClientRect())))
      },
      VB = (tt, rt, Bt) => {
        const kt = [...rt.querySelectorAll("[data-pad-row]")].filter(zt.t),
          St = tt.getFocused(),
          Nt = St ? kt.findIndex((tt => tt.contains(St))) : -1;
        let gt = 0,
          Lt = Bt > 0 ? 0 : kt.length - 1;
        if (Nt >= 0 && St) gt = Math.max(0, CB(kt[Nt]).indexOf(St)), Lt = Nt + Bt;
        else if (St) {
          const tt = St.getBoundingClientRect(),
            rt = kt.map((rt => {
              const kt = rt.getBoundingClientRect();
              return Bt > 0 ? kt.top >= tt.top : kt.bottom <= tt.bottom
            }));
          Lt = Bt > 0 ? rt.indexOf(!0) : rt.lastIndexOf(!0)
        }
        for (let Yt = Lt; Yt >= 0 && Yt < kt.length; Yt += Bt) {
          const rt = CB(kt[Yt]);
          if (rt.length > 0) return void tt.setFocus(rt[Math.min(gt, rt.length - 1)], {
            byUser: !0
          })
        }
      },
      TB = (tt, rt, Bt) => {
        var kt, St;
        const Nt = null !== (kt = null === tt || void 0 === tt ? void 0 : tt.getFocused()) && void 0 !== kt ? kt : null,
          gt = null !== Nt && void 0 !== Nt && Nt.closest("[data-pad-row]") ? "x" : "y",
          Lt = null !== (St = Nt ? (0, jt.g)(Nt, gt, rt) : null) && void 0 !== St ? St : (0, jt.f)(rt, gt);
        if (!Lt) return;
        const Yt = Nt ? (0, Ct.y)(Nt) : null;
        if ((0, jt.s)(Lt, gt, Bt * ("y" === gt ? Lt.clientHeight : Lt.clientWidth) * .85), !tt || !Yt) return;
        const Dt = (0, jt.j)(Lt),
          dt = tt.getEnabledCandidates(rt).filter((tt => Lt.contains(tt) && (0, jt.p)(tt.getBoundingClientRect(), Dt))),
          xt = QB(Yt, dt.map((tt => tt.getBoundingClientRect())));
        xt >= 0 && tt.setFocus(dt[xt], {
          scroll: !1,
          byUser: !0
        })
      };
    let uB = null;
    const JB = (tt, rt) => {
        var Bt, kt;
        const St = rt.querySelector("[data-pad-friends-column]"),
          Nt = tt.getFocused();
        if (!St || !Nt || !St.contains(Nt)) return !1;
        const gt = tt.getEnabledCandidates(rt).filter((tt => !St.contains(tt))),
          Lt = QB((0, Ct.y)(Nt), gt.map((tt => tt.getBoundingClientRect()))),
          Yt = null === (Bt = uB) || void 0 === Bt ? void 0 : Bt.deref();
        return tt.setFocus(null !== Yt && void 0 !== Yt && Yt.isConnected ? Yt : null !== (kt = gt[Lt]) && void 0 !== kt ? kt : null, {
          byUser: !0
        }), !0
      },
      AB = tt => {
        const rt = (0, dt.g)(tt);
        return (0, Mt.N)(rt) || gB.x.some((tt => (0, dt.g)(tt) === rt)) ? null : rt
      },
      qB = (tt, rt) => {
        const Bt = AB(rt);
        return null !== Bt && tt.wasPressed(Bt)
      },
      zB = () => ((0, Rr.e)(), (0, FB.b)("padMenuShortcut")),
      lB = () => (0, SB.f)(Yt.e.get("gameState"), {
        lobbyLeaderboardInfo: kB.c.get("lobbyLeaderboardInfo"),
        lobbyManage: kB.c.get("lobbyManage")
      }),
      oB = tt => null !== tt.closest(".Dropdown-root") || null !== tt.querySelector(".Dropdown-root.is-open"),
      eB = tt => null !== (0, yB.e)() && "popup" !== tt.layer.kind && !pB(tt.root) && !oB(tt.root),
      HB = (0, it.b)(Mt.jb),
      vB = (0, it.b)(Mt.jb),
      IB = (tt, rt, Bt) => {
        if (((tt, rt) => {
            const Bt = (0, dt.g)("chat");
            return cB(rt) && tt.isHeld(Bt) ? "hold" === bB.update(tt.wasPressed(Bt), tt.isHeld(Bt), performance.now(), Wt.c[(0, nt.e)().tapHoldTime].wheelMs) && (xt.c.consumeButton(Bt), Dt.g.Fx(PB.m), !0) : (bB.release(), !1)
          })(rt, Bt.layer.kind)) return !0;
        const kt = Bt.root;
        for (const [gt, Lt] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (rt.wasPressed((0, dt.g)(gt))) {
            const rt = oB(kt) ? null : pB(kt);
            if (rt) sB(tt, kt, rt, Lt);
            else if (eB(Bt)) {
              var St;
              const rt = tt ? new Set(tt.getEnabledCandidates(kt)) : null;
              null !== (St = (0, yB.e)()) && void 0 !== St && St(Lt) && tt && rt && aB(tt, kt, rt, null)
            } else tt && VB(tt, kt, Lt);
            return !0
          } for (const [gt, Lt, Yt] of [
            ["menuPageUp", -1, HB],
            ["menuPageDown", 1, vB]
          ]) {
          const Bt = (0, dt.g)(gt);
          if (rt.wasPressed(Bt) && Yt.reset(), Yt.update(rt.isHeld(Bt), performance.now())) return TB(tt, kt, Lt), !0
        }
        const Nt = "popup" === Bt.layer.kind;
        if (qB(rt, "pause")) return Nt || (0, tB.u)() && "menu" !== Bt.layer.kind || (0, mB.g)(zB()), !0;
        if (qB(rt, "leaderboard")) {
          if ("home" === Bt.layer.kind)(tt => {
            const rt = [...tt.querySelectorAll("[data-pad-notifications]")].find(zt.t);
            rt && (0, Ct.b)(rt)
          })(kt);
          else if (!Nt) {
            const rt = lB(),
              Bt = rt ? (0, NB.w)() : null,
              St = tt && rt && null === Bt && (0, BB.p)(rB.g.stack()) ? new Set(tt.getEnabledCandidates(kt)) : null;
            (0, tB.S)(zB(), rt, Bt), tt && St && aB(tt, kt, St, null)
          }
          return !0
        }
        return !1
      },
      GB = (tt, rt, Bt) => {
        if (IB(tt, rt, Bt)) return !0;
        const kt = "home" === Bt.layer.kind;
        if (rt.wasPressed((0, dt.g)("menuSecondary"))) {
          const rt = tt.getFocused(),
            St = rt ? DB(rt) : null;
          if (St) return (0, Ct.b)(St), !0;
          if (kt) {
            const rt = Bt.root.querySelector("[data-pad-search] input");
            return rt && (0, zt.w)(rt, Bt.root) ? (tt.setFocus(rt, {
              byUser: !0
            }), (0, Ct.b)(rt)) : Yt.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!kt || !qB(rt, "inventory")) && (((tt, rt) => {
          var Bt, kt;
          const St = rt.querySelector("[data-pad-friends-column]");
          if (!St || !(0, zt.t)(St)) return void(0, tB.O)((0, FB.b)("padMenuShortcut"), Er.j.SOCIAL);
          if (JB(tt, rt)) return;
          const Nt = null !== (Bt = null === (kt = St.querySelector("[data-pad-friends-start]")) || void 0 === kt ? void 0 : kt.getBoundingClientRect().top) && void 0 !== Bt ? Bt : -1 / 0,
            gt = tt.getEnabledCandidates(St),
            Lt = gt.filter((tt => tt.getBoundingClientRect().top >= Nt)),
            Yt = Lt.length > 0 ? Lt : gt,
            Dt = hB(Yt.map((tt => tt.getBoundingClientRect())));
          tt.setFocus(Dt >= 0 ? Yt[Dt] : null, {
            byUser: !0
          })
        })(tt, Bt.root), !0)
      },
      RB = tt => {
        var rt, Bt, kt;
        const St = (0, Ct.B)(tt);
        if (null !== St) return St;
        const Nt = (null !== (rt = null !== (Bt = null !== (kt = tt.getAttribute("aria-label")) && void 0 !== kt ? kt : tt.getAttribute("title")) && void 0 !== Bt ? Bt : tt.textContent) && void 0 !== rt ? rt : "").replace(/\s+/g, " ").trim();
        return Nt ? `${tt.tagName}:${Nt.slice(0,100)}` : null
      };
    class EB {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(tt) {
        const rt = this.history.indexOf(tt);
        if (rt >= 0) {
          for (const tt of this.history.splice(rt + 1)) this.remembered.delete(tt);
          return !0
        }
        return this.remembered.delete(tt), this.history.push(tt), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(tt) {
        this.remembered.delete(tt);
        const rt = this.history.indexOf(tt);
        rt >= 0 && this.history.splice(rt, 1)
      }
      remember(tt, rt, Bt, kt) {
        const St = RB(rt),
          Nt = (0, Ct.B)(rt),
          gt = null !== Nt && ((tt, rt) => {
            let Bt = 0;
            for (const kt of tt.querySelectorAll("[data-pad-key], [href]"))
              if ((kt.getAttribute("data-pad-key") === rt || kt.getAttribute("href") === rt) && (Bt++, Bt > 1)) return !0;
            return !1
          })(Bt, Nt) ? Math.max(0, this.twins(kt(), Nt).indexOf(rt)) : 0;
        this.remembered.set(tt, {
          element: new WeakRef(rt),
          identity: St,
          ordinal: gt
        })
      }
      has(tt) {
        return this.remembered.has(tt)
      }
      recall(tt, rt) {
        var Bt, kt;
        const St = this.remembered.get(tt);
        if (!St) return null;
        const Nt = St.element.deref();
        if (Nt && rt.includes(Nt)) return Nt;
        if (null === St.identity) return null;
        const gt = this.twins(rt, St.identity);
        return null !== (Bt = null !== (kt = gt[St.ordinal]) && void 0 !== kt ? kt : gt[0]) && void 0 !== Bt ? Bt : null
      }
      twins(tt, rt) {
        return tt.filter((tt => RB(tt) === rt))
      }
    }
    var tk = Bt(13079);
    const rk = () => {
        var tt, rt;
        return null !== (tt = null === (rt = (0, tk.d)()) || void 0 === rt ? void 0 : rt.root) && void 0 !== tt ? tt : null
      },
      Bk = tt => tt ? {
        ...tt,
        root: rk()
      } : null;
    let kk = null,
      Sk = null,
      Nk = (0, nt.e)().menuNavigation,
      gk = null;
    const Lk = new Qt;
    let Yk = null;
    Dt.g.subscribe(nt.d, (() => {
      const tt = (0, nt.e)().menuNavigation;
      tt !== Nk && (Nk = tt, kk = null, Sk = null)
    }));
    const Dk = () => {
        var tt;
        return null !== (tt = kk) && void 0 !== tt ? tt : (0, nt.e)().menuNavigation
      },
      dk = tt => {
        if (Mk()) {
          if (gk = Bk(tt), "hybrid" === Dk()) return Lk.lock(), void(Sk = Sk ? null : rk());
          kk = "focus" === Dk() ? "cursor" : "focus"
        }
      },
      xk = () => {
        const tt = gk;
        return gk = null, tt
      };
    let nk = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Uk = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Bt = nk.root === tt,
          kt = Bt ? nk.firstSeenMs : rt,
          St = nk.has || rt - kt > 1e3;
        return (!Bt || !St || rt - nk.atMs > 250) && (nk = {
          root: tt,
          firstSeenMs: kt,
          atMs: rt,
          has: (0, zt.l)(tt)
        }), nk.has
      },
      Mk = () => {
        const tt = rk();
        return null !== tt && Uk(tt)
      },
      ik = () => {
        const tt = (0, tk.d)();
        return Sk && (null === tt || void 0 === tt ? void 0 : tt.root) !== Sk && (Sk = null), (tt => {
          let {
            mode: rt,
            hasLayer: Bt,
            hasCandidates: kt,
            hybridCursorEngaged: St
          } = tt;
          return Bt ? "cursor" !== rt && kt() ? "hybrid" === rt && St ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Dk(),
          hasLayer: null !== tt,
          hasCandidates: () => null !== tt && Uk(tt.root),
          hybridCursorEngaged: null !== Sk
        })
      },
      Wk = () => "hybrid" === Dk() && Mk(),
      fk = "pad-focused";
    var Kk = Bt(7152),
      Zk = Bt(10676);
    const Xk = "[data-pad-destructive]",
      Qk = `${Xk}, [data-pad-back]`,
      wk = tt => ({
        rect: tt.getBoundingClientRect(),
        destructive: tt.matches(Xk),
        closes: null !== tt.closest("[data-pad-close-button]"),
        unavailable: tt.matches("[data-pad-unavailable]")
      }),
      hk = tt => {
        let {
          destructive: rt,
          closes: Bt,
          unavailable: kt
        } = tt;
        return rt ? Bt ? 2 : 3 : kt ? 1 : 0
      },
      Ok = tt => {
        let rt = -1;
        for (let Bt = 0; Bt < tt.length; Bt++) {
          if (rt < 0) {
            rt = Bt;
            continue
          }
          const kt = tt[Bt],
            St = tt[rt];
          hk(kt) === hk(St) ? wB(kt.rect, St.rect) < 0 && (rt = Bt) : hk(kt) < hk(St) && (rt = Bt)
        }
        return rt
      },
      jk = "[data-pad-tabs]",
      Pk = "[data-pad-tab]",
      ck = (tt, rt) => {
        const Bt = tt.querySelector(`${Pk}[data-pad-selected='true']`);
        return Bt && rt.includes(Bt) ? Bt : null
      },
      bk = (tt, rt) => {
        for (let Bt = tt.parentElement; Bt && rt.contains(Bt); Bt = Bt.parentElement)
          for (const rt of Bt.querySelectorAll("[data-pad-tab-panel]"))
            if (!rt.contains(tt)) return rt;
        return null
      };
    class mk {
      constructor() {
        this.contentReturn = null
      }
      redirect(tt, rt, Bt, kt) {
        var St, Nt;
        const gt = tt.closest(jk),
          Lt = rt.closest(jk);
        var Yt;
        if (Lt && Lt !== gt) return gt || (this.contentReturn = new WeakRef(tt)), null !== (Yt = ck(Lt, Bt)) && void 0 !== Yt ? Yt : rt;
        const Dt = gt && !Lt ? bk(gt, kt) : null;
        if (null === Dt || void 0 === Dt || !Dt.contains(rt)) return rt;
        const dt = null === (St = this.contentReturn) || void 0 === St ? void 0 : St.deref();
        return dt && Dt.contains(dt) && Bt.includes(dt) ? dt : null !== (Nt = this.pickRegionStart(Dt, (0, jt.g)(rt, "y", kt), Bt)) && void 0 !== Nt ? Nt : rt
      }
      findTabContent(tt, rt, Bt) {
        const kt = tt.closest(jk);
        if (!kt || !tt.matches(Pk) || kt.contains(rt)) return null;
        const St = bk(kt, Bt);
        return null !== St && void 0 !== St && St.contains(rt) ? St : null
      }
      pickContentStart(tt, rt, Bt) {
        return this.contentReturn = null, this.pickRegionStart(tt, (0, jt.g)(tt, "y", Bt), rt)
      }
      backToStrip(tt, rt, Bt) {
        if (tt.closest(jk)) return null;
        const kt = pB(Bt);
        for (const Nt of Bt.querySelectorAll(jk)) {
          var St;
          if (Number(Nt.dataset.padTabs) <= 1 || Nt === kt) continue;
          const gt = ck(Nt, rt);
          if (gt && null !== (St = bk(Nt, Bt)) && void 0 !== St && St.contains(tt)) return this.contentReturn = new WeakRef(tt), gt
        }
        return null
      }
      pickRegionStart(tt, rt, Bt) {
        const kt = (0, jt.j)(rt),
          St = tt => {
            const rt = Bt.filter((rt => tt.contains(rt) && !rt.closest(jk) && (0, jt.p)(rt.getBoundingClientRect(), kt))),
              St = Ok(rt.map(wk));
            return St >= 0 ? rt[St] : null
          };
        for (const Nt of (0, zt.k)(tt)) {
          const tt = St(Nt);
          if (tt) return tt
        }
        for (const Nt of tt.querySelectorAll(jk)) {
          const tt = ck(Nt, Bt);
          if (tt) return tt
        }
        return St(tt)
      }
    }
    const yk = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Fk = ".Dropdown-root.is-open > .Dropdown-menu",
      pk = "[data-pad-no-step-in]",
      ak = "[data-pad-tabs]",
      sk = "[data-pad-press-area]",
      Ck = tt => {
        let rt = tt;
        for (let Bt = 0; rt && Bt <= 4; Bt++, rt = rt.parentElement) {
          const Bt = rt.querySelector(".CircleInfo");
          if (Bt) return rt === tt || rt.querySelectorAll(zt.d).length <= 1 ? Bt : null;
          if (rt !== tt && rt.querySelectorAll(zt.d).length > 1) return null
        }
        return null
      },
      Vk = (tt, rt, Bt) => {
        (0, Ct.m)(tt, rt, Bt);
        const kt = null !== tt && void 0 !== tt && tt.isConnected ? Ck(tt) : null,
          St = Ck(rt);
        kt !== St && (0, Ct.m)(kt, St, St ? (0, Ct.y)(St) : Bt, {
          leaveBelow: tt,
          enterBelow: rt
        })
      },
      Tk = tt => tt.getBoundingClientRect(),
      uk = (tt, rt, Bt) => {
        const kt = new Set(Bt);
        for (let St = tt; St; St = St === rt ? null : St.parentElement)
          if (kt.has(St)) return St;
        return null
      },
      Jk = (tt, rt) => !tt.root || tt.root === rt || rt.matches(Fk) && tt.root.contains(rt);
    const Ak = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new EB, this.tabStripNav = new mk, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, it.b)(Mt.y), this.dpadRepeats = new Map(Mt.G.map((tt => [tt, (0, it.b)(Mt.K)]))), this.stickRepeat = new Mt.d((0, it.b)(Mt.ob)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const tt = xt.c.register({
            name: "focus",
            isActive: () => (0, Ut.n)() && "focus" === ik(),
            onFrame: tt => {
              this.onFrame(tt)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: tt => (0, xt.d)(tt) || tt === (0, dt.g)("menuConfirm") && (0, Ct.J)((0, Ut.e)())
          }),
          rt = (0, tk.f)((tt => {
            const rt = (0, tk.i)(tt);
            null === tt.memoryKey && this.memory.forget(rt), rt === this.layerKey && (this.layerKey = null)
          }));
        let Bt = -1 / 0;
        const kt = gt.g.onFrame((tt => {
            (0, Ut.n)() || tt.timestampMs - Bt < 100 || (Bt = tt.timestampMs, (0, tk.d)())
          })),
          St = tt => {
            tt.isTrusted && tt.target instanceof Element && gt.g.getActivePad() && this.noteChosenStop(tt.target)
          };
        return document.addEventListener("click", St, !0), () => {
          tt(), rt(), kt(), document.removeEventListener("click", St, !0), this.deactivate()
        }
      }
      noteChosenStop(tt) {
        var rt, Bt;
        const kt = (0, tk.d)();
        if (!kt || !kt.root.contains(tt)) return;
        const St = null !== (rt = null === (Bt = tt.closest(".Dropdown-root")) || void 0 === Bt ? void 0 : Bt.querySelector(".Dropdown-control")) && void 0 !== rt ? rt : tt,
          Nt = uk(St, kt.root, this.getEnabledCandidates(kt.root));
        if (!Nt) return;
        const gt = (0, tk.i)(kt.layer);
        gt === this.layerKey && kt.root === this.layerRoot || this.beginLayer(kt, gt), this.wasActive ? this.setFocus(Nt, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Nt, this.lastFocusedCentre = (0, Ct.y)(Nt), this.rememberFocus(Nt), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      deactivate() {
        var tt;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const tt of this.dpadRepeats.values()) tt.reset();
          this.stickRepeat.reset(), null !== (tt = this.focused) && void 0 !== tt && tt.isConnected && Vk(this.focused, null, (0, Ct.y)(this.focused)), this.notify()
        }
      }
      setFocus(tt) {
        var rt;
        let {
          scroll: Bt = !0,
          byUser: kt = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (kt && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), tt === this.focused) return;
        const St = null !== (rt = this.focused) && void 0 !== rt && rt.isConnected ? this.focused : null;
        if (this.focused = tt, tt) {
          Bt && (tt.classList.add(fk), tt.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), kt && ((tt, rt) => {
            const Bt = rt.closest("[data-pad-friends-column]");
            Bt && tt && !Bt.contains(tt) && (uB = new WeakRef(tt))
          })(St, tt);
          const rt = (0, Ct.y)(tt);
          this.lastFocusedCentre = rt, this.movedInLayer && this.rememberFocus(tt), Vk(St, tt, rt), "false" === tt.getAttribute("aria-pressed") && tt.closest("[data-pad-select-on-focus]") && (0, Ct.b)(tt)
        } else St && Vk(St, null, (0, Ct.y)(St));
        this.notify()
      }
      rememberFocus(tt) {
        const rt = this.layerRoot;
        this.layerKey && rt && this.memory.remember(this.layerKey, tt, rt, (() => this.getEnabledCandidates(rt)))
      }
      noteCursorActivation(tt) {
        const rt = (0, tk.d)();
        if (!rt || !rt.root.contains(tt)) return;
        const Bt = this.getEnabledCandidates(rt.root),
          kt = new Set(Bt);
        let St = tt;
        for (; St && !kt.has(St);) St = St === rt.root ? null : St.parentElement;
        if (!(St instanceof HTMLElement)) return;
        const Nt = (0, tk.i)(rt.layer);
        this.memory.enter(Nt), this.memory.remember(Nt, St, rt.root, (() => Bt))
      }
      notePageEnteredByCursor(tt) {
        return this.memory.enter(tt)
      }
      recallStop(tt, rt) {
        return this.findRemembered(tt, rt)
      }
      focusWhenFound(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: tt,
          untilMs: performance.now() + rt,
          holdWhile: Bt
        }
      }
      getEnabledCandidates(tt) {
        return (0, zt.g)(tt).filter((tt => !(0, zt.y)(tt)))
      }
      onFrame(tt) {
        var rt;
        const Bt = (0, tk.d)();
        if (!Bt) return;
        const kt = null !== (rt = this.findOpenDropdown(Bt)) && void 0 !== rt ? rt : Bt,
          St = performance.now(),
          Nt = (0, tk.i)(kt.layer);
        if (Nt !== this.layerKey || kt.root !== this.layerRoot) {
          const rt = this.focused;
          if (null !== this.layerKey && kt.root === this.layerRoot && rt && (0, zt.w)(rt, kt.root)) this.continueLayer(Nt, rt), this.wasActive || this.resume(kt.root, St);
          else {
            const rt = !this.wasActive && !tt.wokeDevice,
              gt = "death" === this.layerKind || rt,
              Lt = this.enterLayer(kt, Nt);
            "popup" !== kt.layer.kind || kt !== Bt || Lt ? "menu" === kt.layer.kind && gt && "inGame" === Yt.e.get("gameState") && !(0, Rr.i)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = St + Kk.d) : (this.pressGuardExtends = rt, this.pressGuardUntilMs = St + (rt ? Kk.d : gt ? 500 : 250))
          }
        } else this.wasActive || this.resume(kt.root, St);
        if (this.layerKind = kt.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), tt.wokeDevice && this.focusPointedStop(kt.root), this.validateFocus(kt, St), St < this.pressGuardUntilMs && this.pressGuardExtends && (tt.wasPressed((0, dt.g)("menuConfirm")) || tt.wasPressed((0, dt.g)("menuBack"))) && (this.pressGuardUntilMs = St + Kk.d), St >= this.pressGuardUntilMs && this.handleButtons(tt, kt)) return;
        const gt = "hybrid" === Dk();
        if (gt && (tt => {
            const rt = rk();
            return rt !== Yk && (Yk = rt, Lk.lock()), Lk.update(tt, (0, nt.e)().moveDeadzone)
          })(tt.leftStick)) return Lt = this.getHandoff(), gk = Bk(Lt), Sk = rk(), void xt.c.handOffHeldInput();
        var Lt;
        this.handleDirections(tt, kt, St, !gt), this.handleScroll(tt, kt)
      }
      findOpenDropdown(tt) {
        const rt = tt.root.querySelector(Fk);
        if (!rt || !(0, zt.t)(rt)) return null;
        let Bt = this.dropdownLayers.get(rt);
        return Bt || (this.dropdownLayerCounter++, Bt = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: tt.layer.kind,
          getRoot: () => rt,
          close: () => {
            (0, Ct.i)(rt)
          },
          memoryKey: null
        }, this.dropdownLayers.set(rt, Bt)), {
          layer: Bt,
          root: rt,
          order: tt.order
        }
      }
      focusPointedStop(tt) {
        const rt = (0, Ut.e)(),
          Bt = rt ? document.elementFromPoint(rt.x, rt.y) : null;
        if (!Bt || !tt.contains(Bt)) return;
        const kt = uk(Bt, tt, this.getEnabledCandidates(tt));
        kt && this.setFocus(kt, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(tt, rt) {
        const Bt = this.beginLayer(tt, rt),
          kt = xk();
        return kt && Jk(kt, tt.root) ? (this.takeOver(tt.root, kt, this.enteredLayerAtMs), Bt) : (this.restoreLayerFocus(tt.root, Bt), Bt)
      }
      beginLayer(tt, rt) {
        return this.layerKey = rt, this.layerRoot = tt.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(rt)
      }
      restoreLayerFocus(tt, rt) {
        const Bt = rt && this.layerKey ? this.findRemembered(tt, this.layerKey) : null;
        this.restoredFromMemory = null !== Bt, this.setFocus(null !== Bt && void 0 !== Bt ? Bt : this.pickInitial(tt, {
          waitForContent: !0
        }))
      }
      continueLayer(tt, rt) {
        this.layerKey = tt;
        const Bt = this.memory.enter(tt);
        this.restoreOnFocusLoss = Bt, this.movedInLayer && !Bt && this.rememberFocus(rt)
      }
      resume(tt, rt) {
        var Bt;
        const kt = xk();
        kt && Jk(kt, tt) ? this.takeOver(tt, kt, rt) : null !== (Bt = this.focused) && void 0 !== Bt && Bt.isConnected && Vk(null, this.focused, (0, Ct.y)(this.focused))
      }
      pickPreferred(tt) {
        var rt;
        return null !== (rt = this.layerKey ? this.findRemembered(tt, this.layerKey) : null) && void 0 !== rt ? rt : this.pickInitial(tt, {
          waitForContent: !0
        })
      }
      findRemembered(tt, rt) {
        return this.memory.has(rt) ? this.memory.recall(rt, this.getEnabledCandidates(tt)) : null
      }
      getHandoff() {
        var tt, rt, Bt;
        const kt = null !== (tt = this.focused) && void 0 !== tt && tt.isConnected ? this.focused : null,
          St = null !== (rt = this.layerRoot) && void 0 !== rt && rt.isConnected ? this.layerRoot : null;
        return {
          point: kt ? (0, Ct.y)(kt) : null !== (Bt = this.lastFocusedCentre) && void 0 !== Bt ? Bt : this.getLayerStartPoint(St),
          element: kt,
          direction: null
        }
      }
      getLayerStartPoint(tt) {
        if (!tt) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const rt = this.pickInitial(tt, {
          includeDisabled: !0
        });
        return (0, Ct.y)(null !== rt && void 0 !== rt ? rt : tt)
      }
      takeOver(tt, rt, Bt) {
        const {
          element: kt,
          direction: St,
          point: Nt
        } = rt, gt = kt instanceof HTMLElement && (0, zt.w)(kt, tt) ? kt : null;
        if (!St) {
          const rt = this.focused;
          return gt ? this.setFocus(gt, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(tt, Nt), void(this.focused && this.focused === rt && this.focused.isConnected && Vk(null, this.focused, (0, Ct.y)(this.focused)))
        }
        if (this.dpadRepeats.get(St).update(!0, Bt), gt) return this.setFocus(gt, {
          scroll: !1,
          byUser: !0
        }), void this.move(tt, St, Bt, !0);
        const Lt = this.getEnabledCandidates(tt),
          Yt = Lt.map(Tk),
          Dt = WB(new DOMRect(Nt.x, Nt.y, 0, 0), Yt, St),
          dt = Dt >= 0 ? Dt : QB(Nt, Yt);
        this.setFocus(dt >= 0 ? Lt[dt] : this.pickInitial(tt), {
          byUser: !0
        })
      }
      focusNearest(tt, rt) {
        const Bt = this.getEnabledCandidates(tt),
          kt = QB(rt, Bt.map(Tk));
        this.setFocus(kt >= 0 ? Bt[kt] : this.pickInitial(tt), {
          byUser: !0
        })
      }
      pickDefault(tt) {
        let {
          includeDisabled: rt = !1,
          exclude: Bt = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const kt = [...tt.querySelectorAll(yk)].filter((kt => (null === Bt || void 0 === Bt || !Bt.has(kt)) && (rt ? (0, zt.z)(kt, tt) : (0, zt.w)(kt, tt)))),
          St = Ok(kt.map(wk));
        return St >= 0 ? kt[St] : null
      }
      pickNewAreaStart(tt, rt) {
        const Bt = [...tt.querySelectorAll(sk)].filter(zt.t);
        for (const kt of [...(0, zt.k)(tt), ...Bt]) {
          if (rt.has(kt)) continue;
          const tt = this.getEnabledCandidates(kt),
            Bt = Ok(tt.map(wk));
          if (Bt >= 0) return tt[Bt]
        }
        return null
      }
      pickInitial(tt) {
        let {
          includeDisabled: rt = !1,
          waitForContent: Bt = !1,
          enteredAtMs: kt = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const St = this.pickDefault(tt, {
          includeDisabled: rt
        });
        if (St) return St;
        const Nt = tt => rt ? (0, zt.g)(tt) : this.getEnabledCandidates(tt);
        let gt = [];
        for (const nt of (0, zt.k)(tt))
          if (gt = Nt(nt), gt.length > 0) break;
        if (0 === gt.length) {
          if (Bt && performance.now() - kt < 1e4 && (0, zt.p)(tt)) return null;
          gt = Nt(tt)
        }
        const Lt = gt.map(Tk),
          Yt = (0, jt.j)(null),
          Dt = gt.filter(((tt, rt) => (0, jt.p)(Lt[rt], Yt))),
          dt = Dt.length > 0 ? Dt : gt,
          xt = Ok(dt.map(wk));
        return xt >= 0 ? dt[xt] : null
      }
      validateFocus(tt, rt) {
        if (this.pendingFocus) {
          var Bt, kt;
          const St = this.pendingFocus.find();
          if (St && (0, zt.w)(St, tt.root)) return this.pendingFocus = null, void this.setFocus(St, {
            byUser: !0
          });
          rt > this.pendingFocus.untilMs && (null === (Bt = (kt = this.pendingFocus).holdWhile) || void 0 === Bt || !Bt.call(kt)) && (this.pendingFocus = null)
        }
        const St = this.focused,
          Nt = !!St && (0, zt.w)(St, tt.root);
        if (!(!Nt && St && St === this.lastActivated && rt - this.lastActivatedAtMs < 5e3 && tt.root.contains(St) && (0, zt.t)(St) && (0, zt.y)(St))) {
          if (!Nt && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = rt, void this.restoreLayerFocus(tt.root, !0);
          if ((!Nt || !this.movedInLayer && !this.scrolledInLayer) && !(rt - this.lastRefocusCheckMs < (Nt ? 200 : 50)))
            if (this.lastRefocusCheckMs = rt, Nt) {
              const Bt = rt - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(tt.root) : null,
                kt = null !== Bt && void 0 !== Bt ? Bt : this.restoredFromMemory ? null : this.pickDefault(tt.root);
              kt && kt !== St && this.setFocus(kt)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const rt = this.pendingFocus;
                return this.focusNearest(tt.root, this.lastFocusedCentre), void(this.pendingFocus = rt)
              }
              this.setFocus(this.pickPreferred(tt.root))
            }
        }
      }
      handleButtons(tt, rt) {
        if (tt.wasPressed((0, dt.g)("menuToggleCursor"))) return dk(this.getHandoff()), !0;
        if (tt.wasPressed((0, dt.g)("menuBack"))) {
          const tt = (0, Ct.i)(rt.root);
          return tt ? this.setFocus(tt, {
            byUser: !0
          }) : JB(this, rt.root) || ((0, Ct.d)(rt.root) ? this.returnToOpener(rt.root) : this.backToStrip(rt.root) || (0, tk.c)()), !0
        }
        const Bt = (0, dt.g)("menuConfirm");
        var kt, St, Nt;
        tt.wasPressed(Bt) && (this.confirmPressedOn = null !== (kt = this.focused) && void 0 !== kt && kt.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (St = null === (Nt = this.focused) || void 0 === Nt ? void 0 : Nt.getAttribute("data-pad-repeat")) && void 0 !== St ? St : null, this.confirmRepeated = tt.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (tt.wasReleased(Bt)) {
          const tt = this.confirmPressedOn;
          if (this.confirmPressedOn = null, tt && !this.confirmRepeated && tt === this.focused && tt.isConnected && !(0, zt.y)(tt)) {
            const Bt = tt.matches("[data-pad-tab]") ? tt.closest(ak) : null;
            Bt ? this.enterTab(tt, Bt, rt.root, performance.now()) : this.activate(tt)
          }
          return !0
        }
        return this.repeatConfirm(tt, Bt), GB(this, tt, rt)
      }
      repeatConfirm(tt, rt) {
        const Bt = this.confirmPressedOn;
        Bt && null !== this.confirmRepeatKey && tt.isHeld(rt) && (Bt === this.focused && Bt.isConnected && !(0, zt.y)(Bt) && Bt.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Bt.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(Bt)) : this.confirmRepeatKey = null)
      }
      backToStrip(tt) {
        const rt = this.focused;
        if (!(0, nt.e)().menuBackToCategories) return !1;
        const Bt = null !== rt && void 0 !== rt && rt.isConnected ? this.tabStripNav.backToStrip(rt, this.getEnabledCandidates(tt), tt) : null;
        return Bt && this.setFocus(Bt, {
          byUser: !0
        }), null !== Bt
      }
      returnToOpener(tt) {
        const rt = this.lastActivatedKey;
        rt && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Bt;
          return null !== (Bt = this.getEnabledCandidates(tt).find((tt => (0, Ct.B)(tt) === rt))) && void 0 !== Bt ? Bt : null
        })))
      }
      activate(tt) {
        var rt;
        if ((0, Zk.c)(tt) || (0, Ct.F)(tt)) return;
        this.lastActivatedKey = null !== (rt = (0, Ct.B)(tt)) && void 0 !== rt ? rt : this.lastActivatedKey, this.lastActivated = tt, this.lastActivatedAtMs = performance.now(), this.rememberFocus(tt);
        const Bt = this.layerRoot;
        if (Bt) {
          const rt = new Set(Bt.querySelectorAll(yk)),
            kt = new Set(Bt.querySelectorAll(`[data-pad-initial-area], ${sk}`)),
            St = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var St;
            return (0, zt.w)(tt, Bt) ? null : null !== (St = this.pickDefault(Bt, {
              exclude: rt
            })) && void 0 !== St ? St : this.pickNewAreaStart(Bt, kt)
          }), 5e3, (() => tt.isConnected && (0, zt.y)(tt) && performance.now() - St < 6e4))
        }(0, Ct.b)(tt), (0, Ct.h)(tt)
      }
      handleDirections(tt, rt, Bt, kt) {
        const St = cB(rt.layer.kind) ? (0, dt.g)("chat") : null;
        for (const Lt of Mt.G) {
          this.dpadRepeats.get(Lt).update(tt.isHeld(Lt), Bt) && (Lt !== St || tt.wasPressed(Lt)) && this.move(rt.root, Lt, Bt, !0)
        }
        const Nt = kt ? (0, Mt.n)(tt.leftStick, (0, nt.e)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          gt = this.stickRepeat.update((0, Mt.qb)(Nt), Bt);
        if (gt && this.move(rt.root, gt, Bt, !0), this.retryMove && Bt >= this.retryMove.atMs) {
          const {
            direction: tt
          } = this.retryMove;
          this.retryMove = null, this.move(rt.root, tt, Bt, !1)
        }
      }
      move(tt, rt, Bt, kt) {
        var St;
        let Nt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (St = this.tabOpenWait) || void 0 === St ? void 0 : St.wait) && rt === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const gt = this.focused;
        if (!gt || !gt.isConnected) {
          const rt = this.pickInitial(tt);
          return void(rt && this.setFocus(rt, {
            byUser: !0
          }))
        }
        const Lt = "Left" === rt || "Right" === rt,
          Yt = Lt ? (0, Zk.c)(gt) : null;
        if (Yt) return void Yt.adjust("Left" === rt ? -1 : 1);
        const Dt = tt => null !== tt.closest("[data-pad-friends-column]"),
          dt = Dt(gt),
          xt = Tk(gt),
          nt = Lt || gt.closest(ak) ? null : (tt => {
            const rt = new Map;
            return Bt => {
              const kt = Bt.closest(ak);
              if (!kt) return !1;
              let St = rt.get(kt);
              if (void 0 === St) {
                const Bt = Tk(kt);
                St = iB(tt, Bt) && (Bt.right <= tt.left || Bt.left >= tt.right), rt.set(kt, St)
              }
              return St
            }
          })(xt),
          Ut = null !== gt.closest(pk),
          Mt = this.getEnabledCandidates(tt).filter((tt => tt !== gt && (Lt || Dt(tt) === dt) && !(null !== nt && void 0 !== nt && nt(tt)) && (Ut || !tt.closest(pk)))),
          it = Mt.map(Tk),
          Wt = (0, jt.g)(gt, "y", tt),
          ft = (0, jt.j)(Wt);
        if (!Nt && !(0, jt.p)(xt, ft)) {
          const tt = Mt.filter(((tt, rt) => (0, jt.p)(it[rt], ft)));
          if (tt.length > 0) {
            const rt = {
              x: ft.left + ft.width / 2,
              y: ft.top + ft.height / 2
            };
            return void this.setFocus(tt[QB(rt, tt.map(Tk))], {
              byUser: !0
            })
          }
        }
        const Kt = Lt ? ((tt, rt, Bt) => {
            const kt = Tk(tt),
              St = tt.closest(ak),
              Nt = St ? Tk(St) : null;
            return rt.map(((rt, gt) => {
              const Lt = Bt[gt];
              if (Lt.bottom > kt.top && Lt.top < kt.bottom) return !0;
              const Yt = rt.closest(ak);
              if (St && Nt) return Yt !== St && (null !== Yt || Lt.bottom <= Nt.top || Lt.top >= Nt.bottom);
              if (Yt) return !iB(kt, Tk(Yt));
              let Dt = tt;
              for (let Bt = tt.parentElement; Bt && !Bt.contains(rt); Bt = Bt.parentElement) Dt = Bt;
              const dt = Tk(Dt);
              return Lt.right > dt.left && Lt.left < dt.right
            }))
          })(gt, Mt, it) : void 0,
          Zt = Lt && !gt.closest(ak) ? (tt => tt.map((tt => !tt.closest(Qk))))(Mt) : void 0,
          Xt = ((tt, rt) => {
            const Bt = [];
            for (let St = tt; St; St = St.parentElement) Bt.push(St);
            const kt = new Map;
            return Bt.forEach(((tt, rt) => {
              kt.set(tt, Bt.length - 1 - rt)
            })), rt.map((tt => {
              for (let rt = tt; rt; rt = rt.parentElement) {
                const tt = kt.get(rt);
                if (void 0 !== tt) return tt
              }
              return -1
            }))
          })(gt, Mt),
          Qt = Lt ? "x" : "y",
          wt = (0, jt.g)(gt, Qt, tt);
        let ht = WB(xt, it, rt, Xt, Kt, Zt);
        if (ht >= 0 && wt && !wt.contains(Mt[ht])) {
          const tt = Mt.flatMap(((tt, rt) => wt.contains(tt) ? [rt] : [])),
            Bt = rt => rt && tt.map((tt => rt[tt])),
            kt = WB(xt, tt.map((tt => it[tt])), rt, tt.map((tt => Xt[tt])), Bt(Kt), Bt(Zt));
          ht = kt >= 0 ? tt[kt] : ht
        }
        if (ht >= 0) return void this.moveTo(gt, Mt[ht], Mt, tt, rt, Nt);
        if (!kt) return;
        const Ot = "Right" === rt || "Down" === rt ? 1 : -1;
        if (wt && (0, jt.c)(wt, Qt, Ot)) {
          const tt = "y" === Qt ? wt.clientHeight : wt.clientWidth;
          (0, jt.s)(wt, Qt, Ot * tt * .5), this.retryMove = {
            direction: rt,
            atMs: Bt + 80
          }
        }
      }
      moveTo(tt, rt, Bt, kt, St, Nt) {
        const gt = this.tabStripNav.findTabContent(tt, rt, kt);
        gt && "true" !== tt.dataset.padSelected ? this.openTab(tt, gt, kt, St) : Nt && !gt || this.setFocus(this.tabStripNav.redirect(tt, rt, Bt, kt), {
          byUser: !0
        })
      }
      openTab(tt, rt, Bt, kt) {
        (0, Ct.b)(tt), this.focusWhenFound((() => "true" !== tt.dataset.padSelected ? null : this.tabStripNav.pickContentStart(rt, this.getEnabledCandidates(Bt), Bt)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: kt
        }
      }
      enterTab(tt, rt, Bt, kt) {
        this.move(Bt, (tt => {
          const rt = [...tt.querySelectorAll(Pk)].filter((rt => rt.closest(jk) === tt));
          if (rt.length >= 2) {
            const tt = rt[0].getBoundingClientRect(),
              Bt = rt[1].getBoundingClientRect();
            return Math.abs(Bt.top - tt.top) > Math.abs(Bt.left - tt.left) ? "Right" : "Down"
          }
          const Bt = tt.getBoundingClientRect();
          return Bt.height > Bt.width ? "Right" : "Down"
        })(rt), kt, !1, !0), this.focused !== tt || this.pendingFocus || this.activate(tt)
      }
      handleScroll(tt, rt) {
        const Bt = (0, Mt.n)(tt.rightStick, .2);
        if (0 === Bt.x && 0 === Bt.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const kt = tt.dtMs / 1e3;
        for (const Nt of ["x", "y"]) {
          var St;
          const tt = Bt[Nt];
          if (0 === tt) continue;
          const gt = null !== (St = (0, jt.g)(this.focused, Nt, rt.root)) && void 0 !== St ? St : (0, jt.f)(rt.root, Nt);
          if (!gt) continue;
          const Lt = Math.sign(tt) * tt * tt * 1500 * kt + this.scrollRemainder[Nt],
            Yt = Math.trunc(Lt);
          this.scrollRemainder[Nt] = Lt - Yt, 0 !== Yt && ((0, jt.s)(gt, Nt, Yt), this.scrolledInLayer = !0)
        }
      }
    };
    var qk = Bt(12557);
    var zk = Bt(13083),
      lk = Bt(13091);
    const ek = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Hk = {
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
          ...ek,
          minIntervalMs: 1e3
        },
        preview: {
          ...ek,
          minIntervalMs: 0
        }
      };
    const vk = new class {
        constructor(tt) {
          this.deps = tt, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = tt => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", tt))
          }
        }
        play(tt, rt) {
          const Bt = Hk[tt];
          if (!this.deps.isVibrationOn() || Bt.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const kt = this.lastPlayedMs[tt];
          if (void 0 !== kt && rt - kt < Bt.minIntervalMs) return !1;
          const St = this.deps.getActuator();
          if (!St) return !1;
          this.lastPlayedMs[tt] = rt;
          const {
            duration: Nt,
            strongMagnitude: gt,
            weakMagnitude: Lt
          } = Bt;
          try {
            St.playEffect("dual-rumble", {
              duration: Nt,
              strongMagnitude: gt,
              weakMagnitude: Lt
            }).catch(this.logFailure)
          } catch (Yt) {
            this.logFailure(Yt)
          }
          return !0
        }
      }({
        getActuator: () => (tt => {
          const rt = null === tt || void 0 === tt ? void 0 : tt.vibrationActuator;
          return "function" === typeof(null === rt || void 0 === rt ? void 0 : rt.playEffect) ? rt : null
        })(gt.g.getActiveGamepad()),
        isVibrationOn: () => (0, nt.e)().vibration,
        isPadInUse: Ut.n
      }),
      Ik = tt => {
        vk.play(tt, performance.now())
      };
    var Gk = Bt(12559),
      Rk = Bt(5939),
      Ek = Bt(811),
      tS = Bt(31),
      rS = Bt(1187);
    class BS {
      constructor(tt) {
        this.deps = tt
      }
      check() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const rt = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!rt) return "skipped";
        const Bt = tt ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Bt || this.deps.readReportedVisitId() === Bt ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Bt), this.deps.report(rt, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const kS = "controllerUsageReportedVisit";
    var SS = Bt(1781),
      NS = Bt(2320),
      gS = Bt(1895),
      LS = Bt(1503);
    const YS = tt => ({
        translationKey: `controller:${tt}`
      }),
      DS = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: YS("padButtonView"),
        Menu: YS("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: YS("padButtonDpadUp"),
        Down: YS("padButtonDpadDown"),
        Left: YS("padButtonDpadLeft"),
        Right: YS("padButtonDpadRight"),
        Home: YS("padButtonHome"),
        LeftStick: YS("padButtonLeftStick"),
        RightStick: YS("padButtonRightStick")
      },
      dS = {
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
          View: YS("padButtonCreate"),
          Menu: YS("padButtonOptions")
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
      xS = (tt, rt) => {
        var Bt;
        const kt = null !== (Bt = dS[tt][rt]) && void 0 !== Bt ? Bt : DS[rt];
        return "string" === typeof kt ? kt : (0, St.w)(LS.d.get().getCurrentLanguageCode(), kt.translationKey)
      },
      nS = tt => {
        let {
          glyph: rt,
          family: Bt,
          className: kt
        } = tt;
        const St = (0, Ut.H)(),
          Nt = null !== Bt && void 0 !== Bt ? Bt : St,
          gt = (0, Gk.f)(Nt, rt);
        return (0, mt.jsx)("span", {
          className: bt()("ControllerGlyph", kt),
          role: "img",
          "aria-label": xS(Nt, rt),
          style: {
            "--pad-glyph-mask": `url(${gt})`,
            "--pad-glyph-aspect": (0, Gk.b)(Nt, rt)
          }
        })
      };
    var US = Bt(2532);
    const MS = tt => {
      let {
        action: rt
      } = tt;
      const {
        t: Bt
      } = (0, St.B)();
      switch (rt.kind) {
        case "reload":
          return (0, mt.jsx)("span", {
            children: Bt("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, mt.jsx)(US.c, {
            text: rt.description ? [{
              icon: rt.icon
            }, ` ${rt.description}`] : [{
              icon: rt.icon
            }]
          });
        case "touchButton":
          return (0, mt.jsx)(US.c, {
            text: rt.label
          })
      }
    };
    var iS = Bt(13096);
    const WS = tt => {
      let {
        hold: rt
      } = tt;
      return (0, mt.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${rt.holdMs}ms`
        },
        children: (0, mt.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, rt.id)
    };
    var fS = Bt(13125),
      KS = Bt(13128),
      ZS = Bt(13136),
      XS = Bt(13117);
    const QS = () => {
        const {
          gameState: tt
        } = (0, Yt.j)(["gameState"]), rt = (0, Ut.E)(), [kt, St] = (0, Pt.useState)(!1), [Nt, gt] = (0, Pt.useState)(!1);
        return (0, Pt.useEffect)((() => {
          "inGame" === tt && St(!0)
        }), [tt]), (0, Pt.useEffect)((() => {
          if (!kt) return;
          let tt = null,
            rt = !1;
          return Promise.all([Bt.e(101), Bt.e(121), Bt.e(344), Bt.e(345), Bt.e(110), Bt.e(124), Bt.e(328)]).then((() => Bt(43974))).then((tt => tt.startWasmPadGameplay)).then((Bt => {
            rt || (tt = Bt())
          })).catch((tt => {
            console.error("Pad gameplay failed to load", tt), rt || gt(!0)
          })), () => {
            var Bt;
            rt = !0, null === (Bt = tt) || void 0 === Bt || Bt()
          }
        }), [kt]), (0, Pt.useEffect)((() => {
          Nt && rt && (gt(!1), SS.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((tt => {
            !0 === tt && (0, NS.reloadBloxd)()
          })))
        }), [Nt, rt]), (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)(wS, {}), (0, mt.jsx)(hS, {}), (0, mt.jsx)(OS, {})]
        })
      },
      wS = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, Ut.E)(), {
          gameState: Bt,
          isUiHidden: kt
        } = (0, Yt.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Nt
        } = (0, nt.n)(), gt = (0, iS.i)(), Lt = (0, iS.l)(), [Dt, xt] = (0, Pt.useState)(ZS.c);
        return (0, gS.e)(XS.k, xt), !rt || Nt || kt || "inGame" !== Bt || !gt && !Dt ? null : (0, mt.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [gt && (0, mt.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, mt.jsx)(nS, {
              glyph: (0, dt.g)("actionButton")
            }), (0, mt.jsx)(MS, {
              action: gt
            }), Lt && (0, mt.jsx)("span", {
              className: "PadActionHintMore",
              children: tt("controller:gameplayActionWheelHint")
            })]
          }), Dt && (0, mt.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, mt.jsx)(nS, {
              glyph: (0, dt.g)("pickBlock")
            }), (0, mt.jsx)("span", {
              children: tt("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      hS = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, Ut.E)(), {
          gameState: Bt,
          isUiHidden: kt
        } = (0, Yt.j)(["gameState", "isUiHidden"]), [Nt, gt] = (0, Pt.useState)(fS.b);
        return (0, gS.e)(XS.h, gt), rt && !kt && "inGame" === Bt && Nt ? (0, mt.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, mt.jsx)("span", {
            children: tt("controller:gameplayDropStack")
          }), (0, mt.jsx)(WS, {
            hold: Nt
          })]
        }) : null
      },
      OS = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, Ut.E)(), {
          gameState: Bt,
          isUiHidden: kt
        } = (0, Yt.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Nt
        } = (0, nt.n)(), [gt, Lt] = (0, Pt.useState)(KS.c);
        return (0, gS.e)(XS.e, Lt), rt && !kt && "inGame" === Bt && gt ? (0, mt.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Nt && (0, mt.jsx)(nS, {
            glyph: (0, dt.g)("attack")
          }), (0, mt.jsx)("span", {
            children: tt("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var jS = Bt(13140),
      PS = Bt(4414),
      cS = Bt(12540);
    const bS = tt => tt && !(0, jS.b)(kB.c.get("shopInfo")),
      mS = () => {
        const tt = "inGame" === (0, Yt.j)(["gameState"]).gameState;
        return (0, PS.l)("shopInfo", (() => {
          (0, cS.h)(bS(tt))
        })), (0, Pt.useEffect)((() => {
          (0, cS.h)(bS(tt))
        }), [tt]), null
      },
      yS = () => {
        const {
          t: tt
        } = (0, St.B)(), {
          hideButtonHints: rt
        } = (0, nt.n)();
        (0, Ut.H)();
        const Bt = (0, mr.o)();
        return (0, Pt.useEffect)((() => (() => {
          const tt = xt.c.register({
              name: "inventory",
              isActive: Ir.isActive,
              onFrame: Ir.onFrame,
              onDeactivate: Ir.onDeactivate,
              wakePressActs: Ir.wakePressActs
            }),
            rt = tt => {
              Ir.noteRealPointer(tt), Ir.shouldBlockRealPointer(tt) && tt.stopPropagation()
            };
          for (const gt of Gr) window.addEventListener(gt, rt, !0);
          const Bt = (0, qt.o)((() => {
              "inventory" !== xt.c.getActiveConsumerName() && Ir.forgetSurface()
            })),
            kt = tt => {
              const rt = tt.target;
              (0, Ut.n)() && (0, ut.g)(rt) && rt.closest(Ur) && (0, qt.k)() && (0, qt.t)(rt)
            };
          document.addEventListener("focusout", kt, !0);
          const {
            invalidate: St,
            onScroll: Nt
          } = Ir.targets;
          return document.addEventListener("scroll", Nt, !0), window.addEventListener("resize", St), () => {
            tt(), Bt();
            for (const tt of Gr) window.removeEventListener(tt, rt, !0);
            document.removeEventListener("scroll", Nt, !0), document.removeEventListener("focusout", kt, !0), window.removeEventListener("resize", St), Ir.targets.disconnect()
          }
        })()), []), (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)(st, {
            placer: Ir.ring,
            className: "InventorySlotCursorRing"
          }), Bt.showing && !rt && (0, mt.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: At(Bt).map((rt => {
              let {
                actions: kt,
                labelKey: St
              } = rt;
              return (0, mt.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [kt.map((tt => (0, mt.jsx)(nS, {
                  glyph: (0, dt.g)(tt)
                }, tt))), (0, mt.jsx)("span", {
                  children: tt(`controller:${St}`)
                }), "inventoryDrop" === St && Bt.dropStackHold && (0, mt.jsx)(WS, {
                  hold: Bt.dropStackHold
                })]
              }, St)
            }))
          })]
        })
      },
      FS = [{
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
      pS = tt => Array.from(tt).map((tt => ({
        type: "char",
        char: tt,
        width: 1
      }))),
      aS = function(tt) {
        return {
          type: "command",
          command: tt,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      sS = [aS("page", 2), aS("otherPage"), aS("caretLeft"), aS("space", 3), aS("caretRight"), aS("close", 1.5), aS("submit", 1.5)],
      CS = [aS("page", 2), aS("otherPage"), aS("caretLeft"), aS("space", 2), aS("caretRight"), aS("newline"), aS("close", 1.5), aS("submit", 1.5)],
      VS = [
        [...pS("1234567890"), aS("backspace")], pS("qwertyuiop/"), pS("asdfghjkl'?"), [aS("shift", 2), ...pS("zxcvbnm,.")]
      ],
      TS = [
        [...pS("1234567890"), aS("backspace")], pS("!@#$%^&*()/"), pS('-_=+[]{};:"'), pS("~`|\\<>'\u20ac\xa3,.")
      ],
      uS = {
        letters: VS,
        accents: [
          [...pS("1234567890"), aS("backspace")], pS("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), pS("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [aS("shift", 2), ...pS("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: TS
      },
      JS = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      AS = (tt, rt) => "letters" === tt ? rt ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === tt ? "symbols" : "accents"
      },
      qS = function(tt, rt) {
        const Bt = ((tt, rt) => [...uS[tt], rt ? CS : sS])(tt, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === rt) return Bt;
        const kt = Math.min(2, zS(Bt[0]) / rt);
        return [Array.from({
          length: rt
        }, ((tt, rt) => ({
          type: "phrase",
          phraseIndex: rt,
          width: kt
        }))), ...Bt]
      },
      zS = tt => tt.reduce(((tt, rt) => tt + rt.width), 0),
      lS = tt => Math.max(...tt.map(zS)),
      oS = (tt, rt) => {
        const Bt = tt[rt.row];
        let kt = (lS(tt) - zS(Bt)) / 2;
        for (let St = 0; St < rt.col; St++) kt += Bt[St].width;
        return kt + Bt[rt.col].width / 2
      },
      eS = (tt, rt, Bt) => {
        let kt = 0,
          St = 1 / 0;
        for (let Nt = 0; Nt < tt[rt].length; Nt++) {
          const gt = Math.abs(oS(tt, {
            row: rt,
            col: Nt
          }) - Bt);
          gt < St - 1e-9 && (kt = Nt, St = gt)
        }
        return kt
      },
      HS = (tt, rt) => {
        const Bt = Math.max(0, Math.min(tt.length - 1, rt.row));
        return {
          row: Bt,
          col: Math.max(0, Math.min(tt[Bt].length - 1, rt.col))
        }
      },
      vS = (tt, rt, Bt) => "once" === tt && rt - Bt <= 400 ? "caps" : "off" === tt ? "once" : "off",
      IS = (tt, rt) => "once" === tt && (tt => tt.toLowerCase() !== tt.toUpperCase())(rt) ? "off" : tt,
      GS = (tt, rt, Bt) => {
        if ("symbols" === rt || "off" === Bt) return tt;
        const kt = tt.toUpperCase();
        return 1 === kt.length ? kt : tt
      };
    var RS = Bt(12987),
      ES = Bt(13155);
    const tN = {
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
      rN = ["ND", "nameTag"],
      BN = tt => {
        const rt = tt.target instanceof HTMLTextAreaElement && !rN.includes(tt.kind);
        return qS(tt.page, "chat" === tt.kind ? ES.f.length : 0, rt)
      },
      kN = tt => {
        const rt = tt.getBoundingClientRect(),
          Bt = window.innerHeight,
          kt = rt.top + rt.height / 2 < Bt / 2 ? "bottom" : "top",
          St = "bottom" === kt ? Bt - rt.bottom - 6 : rt.top - 6;
        return {
          placement: kt,
          maxHeightPx: Math.min(.46 * Bt, Math.max(.3 * Bt, St))
        }
      },
      SN = tt => {
        (0, OB.h)(tt) ? (0, OB.b)().close(): (Ak.noteChosenStop(tt), tt.blur())
      };
    class NN {
      constructor(tt) {
        this.host = tt, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(tt, rt) {
        this.phraseTexts = tt, this.phrasesFill = rt
      }
      pressKey(tt) {
        const rt = this.host.getState(),
          Bt = BN(rt),
          kt = Bt[tt.row][tt.col];
        this.host.setState({
          ...rt,
          focus: tt,
          preferredX: oS(Bt, tt)
        }), "char" === kt.type ? this.typeChar(kt.char) : "command" === kt.type ? this.runCommand(kt.command) : this.sendPhrase(kt.phraseIndex)
      }
      runCommand(tt) {
        const rt = this.host.getState();
        switch (tt) {
          case "backspace":
            (0, ut.b)(rt.target);
            break;
          case "space":
            (0, ut.e)(rt.target, " ");
            break;
          case "newline":
            (0, ut.e)(rt.target, "\n");
            break;
          case "caretLeft":
            (0, ut.h)(rt.target, -1);
            break;
          case "caretRight":
            (0, ut.h)(rt.target, 1);
            break;
          case "shift": {
            const tt = performance.now();
            this.host.setState({
              ...rt,
              shift: vS(rt.shift, tt, this.lastShiftPressMs)
            }), this.lastShiftPressMs = tt;
            break
          }
          case "page":
          case "otherPage": {
            const Bt = AS(rt.page, rt.accentsFirst)[tt];
            this.host.setState({
              ...rt,
              page: Bt,
              focus: HS(BN({
                ...rt,
                page: Bt
              }), rt.focus)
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
            (0, OB.h)(rt.target) && (0, OB.b)().selectNextChannel()
        }
      }
      submit() {
        var tt, rt;
        const {
          target: Bt
        } = this.host.getState();
        this.host.hide(), (0, OB.h)(Bt) ? (0, OB.b)().submit() : (Ak.noteChosenStop(Bt), null === (tt = (rt = (0, OB.e)(Bt)).submit) || void 0 === tt || tt.call(rt), document.activeElement === Bt && Bt.blur())
      }
      close() {
        const {
          target: tt
        } = this.host.getState();
        this.host.hide(), SN(tt)
      }
      typeChar(tt) {
        const {
          target: rt,
          page: Bt,
          shift: kt
        } = this.host.getState();
        (0, ut.e)(rt, GS(tt, Bt, kt)), this.host.setState({
          ...this.host.getState(),
          shift: IS(kt, tt)
        })
      }
      sendPhrase(tt) {
        if (this.phrasesFill) {
          const {
            target: rt
          } = this.host.getState(), Bt = this.phraseTexts[tt];
          Bt && (rt.setSelectionRange(0, rt.value.length), (0, ut.e)(rt, Bt))
        } else ES.h.claim(performance.now()) && (this.host.hide(), (0, OB.b)().sendLine(this.phraseTexts[tt]))
      }
    }
    var gN = Bt(13010);
    const LN = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      YN = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class DN {
      constructor(tt, rt) {
        this.host = tt, this.editor = rt, this.lastDirection = null, this.navRepeat = new Mt.d((0, it.b)(LN)), this.commandRepeats = new Map(FS.filter((tt => {
          let {
            repeats: rt
          } = tt;
          return rt
        })).map((tt => {
          let {
            command: rt
          } = tt;
          return [rt, (0, it.b)(YN)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const tt of this.commandRepeats.values()) tt.reset()
      }
      onVisibleFrame(tt) {
        const rt = performance.now();
        for (const {
            command: St,
            action: Nt
          }
          of FS) {
          const Bt = (0, dt.g)(Nt),
            kt = this.commandRepeats.get(St);
          if ((kt ? kt.update(tt.isHeld(Bt), rt) : tt.wasPressed(Bt)) && (this.editor.runCommand(St), !this.host.getState().visible)) return
        }
        if (tt.wasPressed((0, dt.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Bt = this.readNavDirection(tt);
        this.lastDirection = Bt;
        const kt = this.navRepeat.update(Bt, rt);
        kt && this.navigate(kt)
      }
      onHiddenFrame(tt, rt) {
        var Bt;
        if (tt.wasPressed((0, dt.g)("keyboardClose"))) return void SN(rt);
        const kt = (0, dt.g)("keyboardType");
        if (tt.wasPressed(kt)) return xt.c.consumeButton(kt), void this.host.open(rt);
        const St = this.readNavDirection(tt),
          Nt = null !== St && St !== this.lastDirection;
        if (this.lastDirection = St, !Nt || (0, OB.h)(rt)) return;
        const gt = (null === (Bt = (0, tk.d)()) || void 0 === Bt ? void 0 : Bt.root.contains(rt)) || null !== rt.closest(".EntireInventoryWrapper");
        SN(rt), gt && xt.c.handOffHeldInput()
      }
      navigate(tt) {
        const rt = this.host.getState();
        if ("Up" === tt && 0 === rt.focus.row && "chat" === rt.kind) return (0, OB.b)().stepHistory(), void this.host.setState({
          ...rt
        });
        const Bt = ((tt, rt, Bt, kt) => {
          if ("Left" === Bt || "Right" === Bt) {
            const kt = tt[rt.row].length,
              St = (rt.col + ("Right" === Bt ? 1 : -1) + kt) % kt,
              Nt = {
                row: rt.row,
                col: St
              };
            return {
              pos: Nt,
              preferredX: oS(tt, Nt)
            }
          }
          const St = (rt.row + ("Down" === Bt ? 1 : -1) + tt.length) % tt.length;
          return {
            pos: {
              row: St,
              col: eS(tt, St, kt)
            },
            preferredX: kt
          }
        })(BN(rt), rt.focus, tt, rt.preferredX);
        this.host.setState({
          ...rt,
          focus: Bt.pos,
          preferredX: Bt.preferredX
        })
      }
      readNavDirection(tt) {
        for (const rt of Mt.G)
          if (tt.isHeld(rt)) return rt;
        return (0, Mt.qb)((0, Mt.n)(tt.leftStick, (0, nt.e)().moveDeadzone))
      }
    }
    const dN = ["Up", "Down", "Left", "Right"],
      xN = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const nN = new class {
      constructor() {
        this.state = tN, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new NN(this), this.padInput = new DN(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(tt) {
        const rt = tt.visible !== this.state.visible;
        this.state = tt;
        for (const Bt of this.listeners) Bt();
        rt && Dt.g.Fx(gN.d, tt.visible)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      install() {
        const tt = xt.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, ut.g)(document.activeElement),
            onFrame: tt => {
              this.onFrame(tt)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: tt => dN.includes(tt) || !this.state.visible && tt === (0, dt.g)("keyboardType")
          }),
          rt = tt => {
            const rt = tt.target;
            (0, ut.g)(rt) && (rt === this.pendingChatInput || (0, Ut.n)() ? this.open(rt) : this.state.visible && rt !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Bt = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          kt = tt => {
            tt.isTrusted && this.state.visible && (tt => !tt.repeat && !xN.has(tt.key) && !(0, RS.d)(tt.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(tt.key))(tt) && this.hide()
          },
          St = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...kN(this.state.target)
            })
          };
        document.addEventListener("focusin", rt, !0), document.addEventListener("focusout", Bt, !0), window.addEventListener("keydown", kt, !0), window.addEventListener("resize", St);
        const Nt = Dt.g.subscribe(XS.b, (() => {
            this.openChat()
          })),
          gt = Dt.g.subscribe(gN.e, (tt => {
            this.openForField(tt)
          }));
        return () => {
          tt(), document.removeEventListener("focusin", rt, !0), document.removeEventListener("focusout", Bt, !0), window.removeEventListener("keydown", kt, !0), window.removeEventListener("resize", St), Dt.g.unsubscribe(Nt), Dt.g.unsubscribe(gt), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const tt = (0, OB.b)();
        tt ? document.activeElement !== tt.input ? (this.clearPendingChat(), this.pendingChatInput = tt.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), tt.open()) : this.open(tt.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(tt) {
        (0, ut.g)(tt) ? (document.activeElement !== tt && tt.focus(), document.activeElement === tt && this.open(tt)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", tt)
      }
      open(tt) {
        var rt;
        if (this.clearPendingChat(), this.ownedField = tt, this.state.visible && this.state.target === tt) return;
        this.restoreInputMode(), (0, ut.k)(tt), this.savedInputMode = tt.getAttribute("inputmode"), tt.setAttribute("inputmode", "none");
        const Bt = {
          ...tN,
          visible: !0,
          target: tt,
          kind: (0, OB.h)(tt) ? "chat" : null !== (rt = (0, OB.e)(tt).kind) && void 0 !== rt ? rt : null,
          accentsFirst: (kt = LS.d.get().getCurrentLanguageCode(), JS.has(kt)),
          ...kN(tt)
        };
        var kt;
        const St = BN(Bt),
          Nt = ((tt, rt) => {
            for (let Bt = 0; Bt < tt.length; Bt++) {
              const kt = tt[Bt].findIndex((tt => "char" === tt.type && tt.char === rt));
              if (-1 !== kt) return {
                row: Bt,
                col: kt
              }
            }
            return null
          })(St, "q");
        this.padInput.reset(), this.setState({
          ...Bt,
          focus: Nt,
          preferredX: oS(St, Nt)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(tN))
      }
      onFrame(tt) {
        if (this.releaseLostField()) return;
        const rt = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(tt) : (0, ut.g)(rt) && this.padInput.onHiddenFrame(tt, rt)
      }
      releaseLostField() {
        const tt = this.ownedField;
        return !(null === tt || tt.isConnected && document.activeElement === tt) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: tt
        } = this.state;
        tt && (null === this.savedInputMode ? tt.removeAttribute("inputmode") : tt.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var UN = Bt(13164),
      MN = Bt(5798),
      iN = Bt(1540);
    const WN = new Map(FS.map((tt => {
        let {
          command: rt,
          action: Bt
        } = tt;
        return [rt, Bt]
      }))),
      fN = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      KN = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        ND: "controller:keyboardTargetBookTitle"
      },
      ZN = tt => {
        const rt = (() => {
          const [, tt] = (0, Pt.useReducer)((tt => tt + 1), 0);
          return tt
        })();
        (0, Pt.useEffect)((() => {
          if (!tt) return;
          const Bt = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const St of Bt) tt.addEventListener(St, rt);
          document.addEventListener("selectionchange", rt);
          const kt = new MutationObserver(rt);
          return kt.observe(tt, {
            attributeFilter: ["placeholder"]
          }), () => {
            kt.disconnect();
            for (const kt of Bt) tt.removeEventListener(kt, rt);
            document.removeEventListener("selectionchange", rt)
          }
        }), [tt, rt])
      },
      XN = tt => {
        tt.preventDefault()
      },
      QN = tt => {
        "mouse" !== tt.pointerType && tt.preventDefault()
      },
      wN = () => {
        var tt;
        const {
          t: rt
        } = (0, St.B)(), Bt = (() => {
          const [tt, rt] = (0, Pt.useState)(nN.getState());
          return (0, Pt.useEffect)((() => nN.subscribe((() => {
            rt(nN.getState())
          }))), []), tt
        })(), kt = (0, Ut.E)(), Nt = (0, Pt.useRef)(null);
        (0, nt.n)(), (0, Ut.H)(), (0, Pt.useEffect)((() => {
          const tt = nN.install(),
            rt = null;
          return () => {
            tt(), null === rt || void 0 === rt || rt()
          }
        }), []);
        const gt = (0, UN.l)(),
          Lt = Bt.visible && "chat" === Bt.kind ? Bt.target : null;
        ZN(Lt);
        const Yt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.value) && void 0 !== tt ? tt : "",
          Dt = (0, ES.e)(Yt, Yt.startsWith("/") ? (0, MN.i)() : [], ES.f.length),
          xt = Yt.startsWith("/"),
          Mt = xt ? ES.f.map(((tt, rt) => {
            var Bt;
            return null !== (Bt = Dt[rt]) && void 0 !== Bt ? Bt : ""
          })) : gt;
        if ((0, Pt.useEffect)((() => {
            nN.editor.setPhraseRow(Mt, xt)
          })), (0, Pt.useEffect)((() => {
            const tt = Nt.current;
            if (tt) return tt.addEventListener("touchstart", XN, {
              passive: !1
            }), () => {
              tt.removeEventListener("touchstart", XN)
            }
          }), [Bt.visible]), !Bt.visible) return null;
        const it = BN(Bt),
          Wt = lS(it),
          ft = tt => "char" === tt.type ? GS(tt.char, Bt.page, Bt.shift) : "phrase" === tt.type ? Mt[tt.phraseIndex] : (tt => {
            switch (tt) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Bt.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return fN[AS(Bt.page, Bt.accentsFirst)[tt]];
              case "space":
                return rt("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return rt("chat" === Bt.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(tt.command),
          Kt = tt => {
            nN.editor.pressKey(tt)
          };
        return (0, mt.jsxs)(iN.d, {
          level: 3,
          ref: Nt,
          className: bt()(OB.l, "top" === Bt.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Bt.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": it.length,
            "--pad-keyboard-height": `${Bt.maxHeightPx}px`
          },
          onPointerDown: QN,
          onMouseDown: XN,
          children: [(0, mt.jsx)(hN, {
            target: Bt.target,
            label: Bt.kind ? rt(KN[Bt.kind]) : Bt.target.placeholder || rt("controller:keyboardTargetText")
          }), (0, mt.jsx)("div", {
            className: "PadKeyboardRows",
            children: it.map(((tt, rt) => (0, mt.jsx)("div", {
              className: bt()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === tt[0].type
              }),
              children: tt.map(((tt, St) => {
                const Nt = kt && Bt.focus.row === rt && Bt.focus.col === St,
                  gt = "command" === tt.type ? WN.get(tt.command) : void 0;
                return (0, mt.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: tt.width / Wt * 100 + "%"
                  },
                  children: (0, mt.jsxs)(iN.d, {
                    level: 2,
                    className: bt()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Nt,
                      PadKeyboardKeyCommand: "command" === tt.type,
                      PadKeyboardKeyPhrase: "phrase" === tt.type,
                      PadKeyboardKeyActive: "command" === tt.type && "shift" === tt.command && "off" !== Bt.shift,
                      PadKeyboardKeySubmit: "command" === tt.type && "submit" === tt.command
                    }),
                    role: "button",
                    onClick: () => {
                      Kt({
                        row: rt,
                        col: St
                      })
                    },
                    onTouchEnd: tt => {
                      var Bt, kt;
                      tt.preventDefault(), Bt = tt.changedTouches[0], kt = tt.currentTarget.getBoundingClientRect(), Bt && Bt.clientX >= kt.left && Bt.clientX <= kt.right && Bt.clientY >= kt.top && Bt.clientY <= kt.bottom && Kt({
                        row: rt,
                        col: St
                      })
                    },
                    children: [(0, mt.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: ft(tt)
                    }), kt && gt && (0, mt.jsx)(nS, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, dt.g)(gt)
                    })]
                  })
                }, St)
              }))
            }, rt)))
          })]
        })
      },
      hN = tt => {
        let {
          target: rt,
          label: Bt
        } = tt;
        ZN(rt);
        const kt = (0, Pt.useRef)(null),
          St = (0, Pt.useRef)(null),
          Nt = rt instanceof HTMLTextAreaElement;
        (0, Pt.useLayoutEffect)((() => {
          const tt = kt.current,
            rt = St.current;
          Nt ? tt.scrollTop = rt.offsetTop - tt.clientHeight / 2 : tt.scrollLeft = rt.offsetLeft - tt.clientWidth / 2
        }));
        const {
          value: gt,
          start: Lt,
          end: Yt
        } = (0, ut.o)(rt), Dt = "password" === rt.type ? "\u2022".repeat(gt.length) : gt;
        return (0, mt.jsxs)(iN.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, mt.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Bt
          }), (0, mt.jsxs)("div", {
            ref: kt,
            className: bt()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Nt
            }),
            children: [(0, mt.jsx)("span", {
              children: Dt.slice(0, Lt)
            }), (0, mt.jsx)("span", {
              ref: St,
              className: "PadKeyboardCaret"
            }), Lt !== Yt && (0, mt.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Dt.slice(Lt, Yt)
            }), (0, mt.jsx)("span", {
              children: Dt.slice(Yt)
            }), 0 === Dt.length && rt.placeholder && rt.placeholder !== Bt && (0, mt.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: rt.placeholder
            })]
          })]
        })
      };
    var ON = Bt(1825),
      jN = Bt(6555);
    const PN = function() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return rt.map(dt.g)
      },
      cN = (tt, rt) => {
        const Bt = AB(tt);
        return Bt ? [{
          glyphs: [Bt],
          labelKey: rt
        }] : []
      },
      bN = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      mN = "--pad-hint-bar-clearance",
      yN = "[data-pad-hint-bar-avoid]",
      FN = tt => {
        const rt = [];
        for (const Bt of tt)(0, zt.t)(Bt) && rt.push(Bt.getBoundingClientRect());
        return rt
      },
      pN = tt => {
        if (!tt) return null;
        const rt = (0, tk.d)(),
          Bt = rt ? FN(((tt, rt) => {
            const Bt = tt.closest(yN);
            return Bt ? [Bt] : ("popup" === rt ? document : tt).querySelectorAll(yN)
          })(rt.root, rt.layer.kind)) : [],
          kt = !rt || rt.root.hasAttribute("data-pad-shows-hud");
        if (((0, jN.j)(null === rt || void 0 === rt ? void 0 : rt.layer.kind, (0, jN.k)()) || kt) && Bt.push(...FN(document.querySelectorAll(bN.join(",")))), 0 === Bt.length) return null;
        const {
          width: St,
          height: Nt
        } = tt.getBoundingClientRect(), gt = window.innerHeight - 8, Lt = (0, jN.p)(gt, {
          width: St,
          height: Nt
        }, window.innerWidth / 2, Bt, 8);
        return Lt === gt ? null : Math.round(window.innerHeight - Lt)
      },
      aN = tt => {
        const rt = document.documentElement.style,
          Bt = tt ? `${Math.round(window.innerHeight-tt.getBoundingClientRect().top)}px` : "";
        rt.getPropertyValue(mN) !== Bt && (Bt ? rt.setProperty(mN, Bt) : rt.removeProperty(mN))
      },
      sN = () => {
        const {
          t: tt
        } = (0, St.B)(), {
          hideButtonHints: rt
        } = (0, nt.n)(), Bt = (0, Ut.E)(), [kt, Nt] = (0, Pt.useState)(!1), [gt, Dt] = (0, Pt.useState)([]), [it, Wt] = (0, Pt.useState)(null), ft = (0, Pt.useRef)(null), Kt = (0, Pt.useRef)(null);
        (0, gS.e)(gN.d, (tt => {
          Nt(tt)
        })), (0, gS.e)(jN.l, (() => {
          var tt;
          null === (tt = Kt.current) || void 0 === tt || tt.call(Kt)
        }));
        const Zt = Bt && !rt && !kt;
        return (0, Pt.useEffect)((() => {
          if (!Zt) return;
          let tt = null;
          const rt = () => {
            const rt = (() => {
                var tt;
                const rt = xt.c.getActiveConsumerName(),
                  Bt = (0, jN.f)();
                if (Bt) {
                  const tt = (0, dt.g)(Bt),
                    rt = "emoteWheel" === Bt && "wheel" === (0, nt.e)().emoteButton || !(0, Mt.R)(xt.c.getLastFrame().values, tt) ? {
                      glyphs: PN("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [tt],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, dt.B)(tt)],
                    labelKey: "controller:wheelChoose"
                  }, rt, {
                    glyphs: PN("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const kt = (0, tk.d)();
                if (!kt || "focus" !== rt && "cursor" !== rt) return (0, jN.d)(dt.g);
                const St = [],
                  Nt = {
                    glyphs: PN("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  gt = (0, Ct.x)(kt.root),
                  Lt = gt ? !(0, zt.y)(gt) : Boolean(kt.layer.close),
                  Dt = !gt && kt.layer.closeLabelKey ? kt.layer.closeLabelKey : Nt.labelKey,
                  Ut = Lt ? [{
                    ...Nt,
                    labelKey: Dt
                  }] : [],
                  it = cB(kt.layer.kind) ? [{
                    glyphs: PN("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === rt) return St.push({
                  glyphs: PN("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), St.push({
                  glyphs: PN("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), St.push(...Ut), St.push(...it), St.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Mk() && St.push({
                  glyphs: PN("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), St;
                const Wt = Ak.getFocused();
                Wt && (0, Zk.c)(Wt) ? St.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Wt && (0, Ct.F)(Wt) ? St.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : St.push({
                  glyphs: PN("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const ft = Wt ? null === (tt = DB(Wt)) || void 0 === tt ? void 0 : tt.dataset.padSecondary : void 0;
                ft && St.push({
                  glyphs: PN("menuSecondary"),
                  labelKey: ft
                }), St.push(...null !== Wt && void 0 !== Wt && Wt.closest("[data-pad-friends-column]") ? [Nt] : Ut), St.push(...it);
                const Kt = "home" === kt.layer.kind;
                if (oB(kt.root) || !pB(kt.root) && !eB(kt) ? Kt && St.push({
                    glyphs: PN("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : St.push({
                    glyphs: PN("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Kt && (St.push(...cN("inventory", "controller:menusFriends")), ft || St.push({
                    glyphs: PN("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), St.push(...cN("pause", "general:menu")), St.push(...cN("leaderboard", "controller:menusNotifications"))), "inGame" === Yt.e.get("gameState") && "popup" !== kt.layer.kind && (0, tB.u)()) {
                  const tt = (0, BB.p)(rB.g.stack()) && lB();
                  St.push(...cN("leaderboard", tt ? "controller:menusLobby" : "controller:menusClose"))
                }
                return St.push({
                  glyphs: PN("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), St
              })(),
              Bt = pN(ft.current),
              kt = ((tt, rt) => `${tt.map((tt=>`${tt.glyphs.join("+")}:${tt.labelKey}`)).join("|")}@${rt}`)(rt, Bt);
            kt !== tt && (tt = kt, (0, Lt.unstable_batchedUpdates)((() => {
              Dt(rt), Wt(Bt)
            }))), aN(ft.current)
          };
          rt(), Kt.current = rt;
          const Bt = requestAnimationFrame(rt),
            kt = setInterval(rt, 150);
          return () => {
            Kt.current = null, cancelAnimationFrame(Bt), clearInterval(kt), aN(null)
          }
        }), [Zt]), (0, Pt.useLayoutEffect)((() => {
          if (!Zt) return;
          if (0 === gt.length) return void aN(null);
          const tt = pN(ft.current);
          tt === it ? aN(ft.current) : Wt(tt)
        }), [Zt, gt, it]), Zt && 0 !== gt.length ? (0, mt.jsx)("div", {
          ref: ft,
          className: "PadButtonHintBar SmallTextBold",
          style: null === it ? void 0 : {
            bottom: it
          },
          "aria-hidden": !0,
          children: gt.map((rt => (0, mt.jsxs)("div", {
            className: "PadButtonHint",
            children: [rt.glyphs.map((tt => (0, mt.jsx)(nS, {
              glyph: tt,
              className: "PadButtonHintGlyph"
            }, tt))), (0, mt.jsx)("span", {
              children: tt(rt.labelKey)
            })]
          }, rt.labelKey)))
        }) : null
      };
    var CN = Bt(7030);
    const VN = [zt.d, "label", "[data-pad-slider]"].join(","),
      TN = "data-pad-cursor-probe",
      uN = tt => {
        var rt;
        const Bt = (tt => {
          const rt = [];
          for (let kt = tt; kt && kt !== document.body && kt !== document.documentElement && (rt.push(kt), !(rt.length > 8)); kt = kt.parentElement);
          const Bt = document.documentElement.classList.contains(Ut.v) ? rt[rt.length - 1] : void 0;
          null === Bt || void 0 === Bt || Bt.setAttribute(TN, "");
          try {
            return rt.map((tt => ({
              element: tt,
              cursor: getComputedStyle(tt).cursor
            })))
          } finally {
            null === Bt || void 0 === Bt || Bt.removeAttribute(TN)
          }
        })(tt);
        if ("pointer" !== (null === (rt = Bt[0]) || void 0 === rt ? void 0 : rt.cursor)) return null;
        let kt = 0;
        for (; kt + 1 < Bt.length && "pointer" === Bt[kt + 1].cursor;) kt++;
        return Bt[kt].element
      },
      JN = (tt, rt, Bt, kt) => {
        const St = kt.root.contains(tt) ? kt.root : null;
        for (let Nt = tt; Nt && Nt !== document.body && Nt !== document.documentElement; Nt = Nt.parentElement) {
          if (Nt instanceof HTMLElement && (0, jt.n)(Nt, rt) && (0, jt.c)(Nt, rt, Bt)) return Nt;
          if (Nt === St) break
        }
        return "home" === kt.layer.kind || "gamePage" === kt.layer.kind ? ((tt, rt) => {
          const Bt = document.scrollingElement;
          return Bt instanceof HTMLElement && ![document.documentElement, document.body].some((rt => {
            const Bt = getComputedStyle(rt),
              kt = "y" === tt ? Bt.overflowY : Bt.overflowX;
            return "hidden" === kt || "clip" === kt
          })) && (0, jt.c)(Bt, tt, rt) ? Bt : null
        })(rt, Bt) : null
      };
    const AN = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, it.b)(Mt.y), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const tt = xt.c.register({
              name: "cursor",
              isActive: () => "cursor" === ik(),
              onFrame: tt => {
                this.onFrame(tt)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: tt => (0, xt.d)(tt) || tt === (0, dt.g)("menuConfirm") && (0, Ct.J)((0, Ut.e)())
            }),
            rt = (0, tk.f)((tt => {
              const rt = tt.getRoot();
              rt && this.layerPoints.delete(rt), rt === this.layerRoot && (this.layerRoot = null)
            })),
            Bt = Dt.g.subscribe("appManagerUpdated|activeInputDevice", (tt => {
              "gamepad" !== tt && this.active && !this.hidden && this.hide()
            }));
          return () => {
            tt(), rt(), Dt.g.unsubscribe(Bt), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Ut.n)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Fx()
        }
        activate(tt) {
          this.active = !0, this.hidden = !1;
          const rt = xk();
          !rt || rt.root && rt.root !== tt.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(tt), this.jumpTo(rt.point))
        }
        jumpTo(tt) {
          this.state = {
            x: tt.x,
            y: tt.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Fx())
        }
        onFrame(tt) {
          const rt = (0, tk.d)();
          if (!rt) return;
          if (this.active || this.activate(rt), this.followPage(rt)) return;
          this.followLayer(rt);
          const Bt = tt.wokeDevice ? (0, Ut.e)() : null;
          if (Bt && this.jumpTo(Bt), !(0, Ut.n)()) return void this.hide();
          const kt = (0, dt.g)("menuToggleCursor");
          if (tt.wasPressed(kt)) return xt.c.consumeButton(kt), void dk(this.getHandoff(null));
          if (this.handBackToFocus(tt)) return;
          const St = (0, dt.g)("menuConfirm"),
            Nt = (0, dt.g)("menuSecondary");
          if (tt.wasPressed((0, dt.g)("menuBack"))) return (0, Ct.i)(rt.root) || (0, Ct.d)(rt.root) || (0, tk.c)(), void this.Fx();
          if (IB(null, tt, rt)) return tt.wasReleased(St) && this.press && (this.updateHit(!1), this.updateConfirm(tt, St)), void this.Fx();
          if (document.pointerLockElement) return void this.hide();
          const gt = Wk() ? {
              x: 0,
              y: 0
            } : (tt => {
              const rt = (tt, rt) => (tt ? 1 : 0) - (rt ? 1 : 0);
              return {
                x: rt(tt.isHeld("Right"), tt.isHeld("Left")),
                y: rt(tt.isHeld("Down"), tt.isHeld("Up"))
              }
            })(tt),
            Lt = (0, nt.e)().moveDeadzone,
            Yt = ((tt, rt) => {
              const Bt = (0, Mt.n)(tt, Xt(rt));
              return Math.hypot(Bt.x, Bt.y)
            })(tt.leftStick, Lt) > 0 || 0 !== gt.x || 0 !== gt.y;
          if (this.hidden) {
            const rt = tt.wasPressed(St),
              Bt = tt.wasPressed(Nt);
            if (!Yt && !ht(tt.rightStick) && !rt && !Bt && !tt.wokeDevice) return void this.Fx();
            if (this.hidden = !1, this.updateHit(!1), rt || Bt) return rt && (this.press = {
              kind: "ignored"
            }, tt.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Fx()
          }
          this.movePendingPageStart(Yt);
          const Dt = this.getPoint();
          this.state = wt(this.state, {
            stick: tt.leftStick,
            moveDeadzone: Lt,
            dpad: gt,
            dtMs: tt.dtMs,
            cursorSpeedPercent: (0, nt.e)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const it = this.state.x !== Dt.x || this.state.y !== Dt.y,
            Wt = [St, Nt].some((rt => tt.wasPressed(rt) || tt.wasReleased(rt)));
          (it || Wt || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(it), this.updateConfirm(tt, St), this.updateSecondary(tt, Nt), this.updateScroll(tt, rt), this.Fx()
        }
        followPage(tt) {
          const rt = "home" === tt.layer.kind || "gamePage" === tt.layer.kind,
            Bt = this.page;
          if (this.page = rt ? {
              key: (0, tk.i)(tt.layer),
              root: tt.root
            } : null, !this.page || !Bt || Bt.root !== tt.root || Bt.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(tt), "hybrid" === Dk()) return gk = null, Sk = null, Lk.lock(), !0;
          const {
            key: kt
          } = this.page;
          return this.pendingPageStart = {
            root: tt.root,
            key: kt,
            returning: Ak.notePageEnteredByCursor(kt),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(tt) {
          const rt = this.pendingPageStart;
          if (!rt) return;
          if (tt || rt.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Bt = rt.returning ? Ak.recallStop(rt.root, rt.key) : null;
          if (!Bt && rt.returning && performance.now() - rt.enteredAtMs < 1e3) return;
          const kt = null !== Bt && void 0 !== Bt ? Bt : Ak.pickInitial(rt.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: rt.enteredAtMs
          });
          kt && (this.pendingPageStart = null, this.jumpTo((0, Ct.y)(kt)))
        }
        setLayer(tt) {
          this.layerRoot = tt.root, this.layerOrder = tt.order
        }
        followLayer(tt) {
          var rt;
          if (tt.root === this.layerRoot) return;
          null !== (rt = this.layerRoot) && void 0 !== rt && rt.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Bt = this.layerPoints.get(tt.root),
            kt = Bt && tt.order <= this.layerOrder ? Bt : Ak.getLayerStartPoint(tt.root);
          this.setLayer(tt), this.jumpTo(kt)
        }
        getHandoff(tt) {
          var rt;
          return {
            point: this.getPoint(),
            element: null !== (rt = this.interactive) && void 0 !== rt ? rt : this.findDraggedSliderNearby(),
            direction: tt
          }
        }
        findDraggedSliderNearby() {
          const tt = this.draggedSlider;
          if (null === tt || void 0 === tt || !tt.isConnected) return null;
          const rt = tt.getBoundingClientRect(),
            {
              y: Bt
            } = this.getPoint();
          return Bt >= rt.top - 40 && Bt <= rt.bottom + 40 ? tt : null
        }
        handBackToFocus(tt) {
          if (!Wk()) return !1;
          const rt = Mt.G.find((rt => tt.wasPressed(rt)));
          return !!rt && (Bt = this.getHandoff(rt), gk = Bk(Bt), Sk = null, Lk.lock(), xt.c.handOffHeldInput(), !0);
          var Bt
        }
        getAssistContext() {
          const tt = this.interactive;
          if (null === tt || void 0 === tt || !tt.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const rt = tt.getBoundingClientRect();
          if (rt.width > .4 * window.innerWidth || rt.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Bt = (0, nt.e)().cursorMagnetism && !(0, CN.f)(tt) && !tt.closest("[data-pad-slider]"),
            kt = this.magnet && this.magnet !== tt && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : rt;
          return {
            overInteractive: !0,
            magnetTarget: Bt ? {
              x: kt.left + kt.width / 2,
              y: kt.top + kt.height / 2
            } : null
          }
        }
        updateHit(tt) {
          this.lastHitTestMs = performance.now();
          const rt = this.getPoint(),
            Bt = document.elementFromPoint(rt.x, rt.y),
            kt = Bt && !(0, ft.h)(Bt) && (tt => {
              var rt;
              const Bt = (0, tk.d)();
              return !(Bt && !Bt.root.contains(tt) && !tt.closest(".tooltip-container")) || !(null !== (rt = document.getElementById("root")) && void 0 !== rt && rt.contains(tt))
            })(Bt) ? Bt : null;
          if (kt !== this.hit) return (0, Ct.m)(this.hit, kt, rt), this.hit = kt, void this.setInteractive(kt ? (tt => {
            const rt = tt.closest(VN);
            if (rt) {
              var Bt, kt;
              const tt = null !== (Bt = null === (kt = rt.parentElement) || void 0 === kt ? void 0 : kt.closest("[data-pad-focusable]")) && void 0 !== Bt ? Bt : rt;
              return (0, zt.y)(tt) ? {
                element: null,
                magnet: null
              } : {
                element: tt,
                magnet: rt
              }
            }
            const St = uN(tt);
            return {
              element: St,
              magnet: St
            }
          })(kt) : {
            element: null,
            magnet: null
          });
          tt && kt && (0, Ct.m)(kt, kt, rt)
        }
        setInteractive(tt) {
          let {
            element: rt,
            magnet: Bt
          } = tt;
          this.interactive = rt, this.magnet = Bt
        }
        clearHover() {
          this.hit && (0, Ct.m)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const tt = this.hit;
          if (!tt || (0, Ct.F)(tt)) return {
            kind: "ignored"
          };
          const rt = (0, Zk.c)(tt),
            Bt = tt.closest("[data-pad-slider]");
          return rt && Bt ? {
            kind: "slider",
            slider: Bt,
            adjuster: rt
          } : ((0, Ct.p)(tt, this.getPoint()), {
            kind: "pointer",
            target: tt
          })
        }
        applySliderFraction(tt) {
          var rt;
          const Bt = tt.slider.getBoundingClientRect(),
            kt = Bt.height > Bt.width,
            St = null === (rt = tt.slider.querySelector("[data-pad-slider-handle]")) || void 0 === rt ? void 0 : rt.getBoundingClientRect(),
            Nt = St ? kt ? St.height : St.width : 0,
            gt = (kt ? Bt.height : Bt.width) - Nt;
          if (gt <= 0) return;
          const Lt = kt ? Bt.bottom - Nt / 2 - this.state.y : this.state.x - Bt.left - Nt / 2;
          tt.adjuster.setFraction(Math.max(0, Math.min(1, Lt / gt)))
        }
        updateConfirm(tt, rt) {
          tt.wasPressed(rt) && (this.press = tt.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Bt = this.press;
          if (!Bt) return;
          if (tt.isHeld(rt)) return "slider" === Bt.kind && this.applySliderFraction(Bt), void this.updateRepeat();
          this.press = null;
          const kt = this.repeated;
          if (this.endRepeat(), !tt.wasReleased(rt)) return void this.endPressWithoutClick(Bt);
          const St = this.getPoint(),
            Nt = this.hit;
          if ("slider" === Bt.kind && Bt.adjuster.endDrag(), "pointer" === Bt.kind) {
            const tt = null !== Nt && void 0 !== Nt ? Nt : Bt.target.isConnected ? Bt.target : null;
            tt && (0, Ct.t)(tt, St);
            const rt = Nt && Bt.target.isConnected && !kt ? ((tt, rt) => {
              for (let Bt = tt; Bt; Bt = Bt.parentElement)
                if (Bt.contains(rt)) return Bt;
              return null
            })(Bt.target, Nt) : null;
            rt && (Ak.noteCursorActivation(rt), (0, ft.e)(rt, new MouseEvent("click", (0, Ct.S)(St, 0, 0))), (0, Ct.h)(rt), (0, Ct.P)(rt) && (0, Ct.L)(rt))
          }
        }
        beginRepeat() {
          var tt, rt, Bt;
          const kt = null !== (tt = null === (rt = this.hit) || void 0 === rt ? void 0 : rt.closest("[data-pad-repeat]")) && void 0 !== tt ? tt : null;
          this.repeatStop = kt, this.repeatKey = null !== (Bt = null === kt || void 0 === kt ? void 0 : kt.getAttribute("data-pad-repeat")) && void 0 !== Bt ? Bt : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const tt = this.repeatStop;
          if (!tt) return;
          const rt = this.hit;
          tt.isConnected && !(0, zt.y)(tt) && tt.getAttribute("data-pad-repeat") === this.repeatKey && rt && tt.contains(rt) ? tt.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ak.noteCursorActivation(tt), (0, ft.e)(tt, new MouseEvent("click", (0, Ct.S)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(tt) {
          "slider" === tt.kind && tt.adjuster.endDrag(), "pointer" === tt.kind && tt.target.isConnected && (0, Ct.t)(tt.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(tt, rt) {
          tt.wasPressed(rt) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !tt.isHeld(rt) && (this.secondaryArmed = !1, tt.wasReleased(rt) && this.hit && (0, Ct.k)(this.hit, this.getPoint(), 2))
        }
        updateScroll(tt, rt) {
          const Bt = Ot(tt.rightStick, tt.dtMs);
          if (0 === Bt.x && 0 === Bt.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Bt.x,
            y: this.scrollRemainder.y + Bt.y
          };
          const kt = Math.trunc(this.scrollRemainder.x),
            St = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - kt,
            y: this.scrollRemainder.y - St
          };
          const Nt = this.hit;
          if (!Nt) return;
          let gt = !1;
          if (0 !== St) {
            const tt = JN(Nt, "y", St > 0 ? 1 : -1, rt);
            tt && (tt.scrollBy({
              top: St,
              behavior: "instant"
            }), gt = !0)
          }
          if (0 !== kt) {
            const tt = JN(Nt, "x", kt > 0 ? 1 : -1, rt);
            tt && (tt.scrollBy({
              left: kt,
              behavior: "instant"
            }), gt = !0)
          }
          gt && (this.lastHitTestMs = -1 / 0)
        }
        Fx() {
          Tt.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      qN = () => {
        const tt = (0, Pt.useMemo)((() => new pt), []),
          rt = (0, Ut.E)();
        return (0, Pt.useEffect)((() => {
          if (!rt) return;
          let Bt = 0,
            kt = {
              of: null,
              atMs: 0,
              list: []
            };
          const St = document.getElementsByClassName(fk),
            Nt = tt => {
              for (const rt of [...St]) rt !== tt && rt.classList.remove(fk)
            },
            gt = () => {
              var rt;
              Bt = requestAnimationFrame(gt);
              const St = (() => {
                const tt = Ak.getFocused();
                if (Ak.isActive() && null !== tt && void 0 !== tt && tt.isConnected) return tt;
                const rt = AN.getHighlighted();
                return null !== rt && void 0 !== rt && rt.isConnected ? rt : null
              })();
              Nt(St), St && !St.classList.contains(fk) && St.classList.add(fk);
              const Lt = null !== (rt = null === St || void 0 === St ? void 0 : St.closest("[data-pad-reticle-box]")) && void 0 !== rt ? rt : St;
              tt.show(Lt ? ((tt, rt) => {
                let Bt = tt.left,
                  kt = tt.top,
                  St = tt.right,
                  Nt = tt.bottom;
                for (const gt of rt) {
                  if (!gt) continue;
                  const tt = (0, jt.j)(gt);
                  Bt = Math.max(Bt, tt.left), kt = Math.max(kt, tt.top), St = Math.min(St, tt.right), Nt = Math.min(Nt, tt.bottom)
                }
                return St <= Bt || Nt <= kt ? null : {
                  left: Bt,
                  top: kt,
                  width: St - Bt,
                  height: Nt - kt
                }
              })(Lt.getBoundingClientRect(), (tt => {
                const rt = performance.now();
                return (kt.of !== tt || rt - kt.atMs > 500) && (kt = {
                  of: tt,
                  atMs: rt,
                  list: [(0, jt.g)(tt, "y"), (0, jt.g)(tt, "x")]
                }), kt.list
              })(Lt)) : null)
            };
          return Bt = requestAnimationFrame(gt), () => {
            cancelAnimationFrame(Bt), Nt(null), tt.hide()
          }
        }), [rt, tt]), (0, mt.jsx)(st, {
          placer: tt,
          className: "PadFocusRing"
        })
      },
      zN = (tt, rt) => {
        tt.style.transform = `translate3d(${rt.x}px, ${rt.y}px, 0)`, tt.classList.toggle("Visible", rt.visible), tt.classList.toggle("Pressed", rt.pressed)
      },
      lN = () => {
        const tt = (0, Pt.useRef)(null);
        return (0, Pt.useEffect)((() => {
          const rt = Tt.subscribe((rt => {
            tt.current && zN(tt.current, rt)
          }));
          return tt.current && zN(tt.current, Tt.get()), rt
        }), []), (0, mt.jsx)("div", {
          ref: tt,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, mt.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      oN = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      eN = "PadOverThirdParty",
      HN = new Set(oN.map((tt => tt.id))),
      vN = () => {
        const tt = oN.map((tt => {
            let {
              id: rt,
              find: Bt,
              startSelectors: kt
            } = tt;
            return (0, tk.h)({
              id: rt,
              kind: "popup",
              getRoot: () => {
                const tt = Bt(),
                  rt = tt ? ((tt, rt) => {
                    var Bt;
                    for (const kt of rt) {
                      const rt = tt.querySelector(kt);
                      if (rt) return rt
                    }
                    return null !== (Bt = [...tt.querySelectorAll("button")].find((tt => !tt.matches(".fc-cta-consent")))) && void 0 !== Bt ? Bt : null
                  })(tt, kt) : null;
                if (tt && rt && !rt.hasAttribute("data-pad-default-focus")) {
                  for (const rt of tt.querySelectorAll("[data-pad-default-focus]")) rt.removeAttribute("data-pad-default-focus");
                  for (const rt of tt.querySelectorAll("[data-pad-hint-bar-avoid]")) rt.removeAttribute("data-pad-hint-bar-avoid");
                  rt.setAttribute("data-pad-default-focus", ""), ((tt, rt) => {
                    let Bt = tt;
                    for (let kt = tt.parentElement; kt && rt.contains(kt) && !(kt.getBoundingClientRect().height >= window.innerHeight / 2); kt = kt.parentElement) Bt = kt;
                    return Bt
                  })(rt, tt).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return tt
              },
              close: null,
              memoryKey: null
            })
          })),
          rt = document.documentElement,
          Bt = gt.g.onFrame((() => {
            const tt = (0, Ut.n)() ? (0, tk.d)() : null,
              Bt = !!tt && (kt = tt.layer, HN.has(kt.id));
            var kt;
            rt.classList.contains(eN) !== Bt && rt.classList.toggle(eN, Bt)
          }));
        return () => {
          for (const rt of tt) rt();
          Bt(), rt.classList.remove(eN)
        }
      },
      IN = "PadLargePointer",
      GN = () => {
        (0, Pt.useEffect)((() => {
          const tt = (0, ft.g)(document.body),
            rt = Ak.install(),
            Bt = AN.install(),
            kt = vN();
          return () => {
            tt(), rt(), Bt(), kt()
          }
        }), []);
        const {
          largePointer: tt
        } = (0, nt.n)(), rt = (0, ON.x)() && tt;
        return (0, Pt.useEffect)((() => {
          if (rt) return document.documentElement.classList.add(IN), () => {
            document.documentElement.classList.remove(IN)
          }
        }), [rt]), (0, Lt.createPortal)((0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)(sN, {}), (0, mt.jsx)(qN, {}), (0, mt.jsx)(lN, {})]
        }), document.body)
      };
    var RN = Bt(13172),
      EN = Bt(13202),
      tg = Bt(13185);
    Bt(13242);
    const rg = (tt, rt) => {
        const [Bt, kt] = (0, Pt.useState)(!1), [St, Nt] = (0, Pt.useState)(null), gt = (0, Pt.useRef)(null), Lt = (0, Pt.useCallback)((tt => {
          gt.current = tt, Nt(tt)
        }), []), Yt = (0, Pt.useCallback)((() => {
          kt(!1), Lt(null)
        }), [Lt]), dt = (0, Pt.useCallback)((() => {
          kt(!0)
        }), []), xt = (0, Pt.useCallback)(((tt, rt) => {
          Lt((0, tg.C)(tt, rt, gt.current))
        }), [Lt]);
        return (0, Pt.useLayoutEffect)((() => (rt(Bt), (0, jN.t)(tt, Bt), Dt.g.Fx(jN.l), () => {
          rt(!1), (0, jN.t)(tt, !1), Dt.g.Fx(jN.l)
        })), [Bt, tt, rt]), (0, gS.e)("appManagerUpdated|activeInputDevice", (tt => {
          "gamepad" !== tt && Yt()
        })), (0, gS.e)("appManagerUpdated|gameState", (tt => {
          "inGame" !== tt && Yt()
        })), (0, gS.e)("appManagerUpdated|menuStack", (() => {
          (0, tB.s)() && Yt()
        })), {
          open: Bt,
          picked: St,
          pickedRef: gt,
          show: dt,
          aim: xt,
          close: Yt
        }
      },
      Bg = tt => {
        let {
          className: rt,
          slotCount: Bt,
          picked: kt,
          slotLabel: St,
          renderSlot: Nt,
          centre: gt,
          maskedSlot: Lt
        } = tt;
        const Yt = Array.from({
          length: Bt
        }, ((tt, rt) => rt));
        return (0, mt.jsx)("div", {
          className: bt()("EmoteWheelOverlay PadRadialWheel", rt),
          children: (0, mt.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * tg.r + "rem",
              height: 2 * tg.r + "rem"
            },
            children: [(0, mt.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${tg.p} ${tg.p}`,
              children: [Yt.map((tt => (0, mt.jsx)("path", {
                d: (0, tg.s)(tt, Bt, tg.g, tg.j, tg.l),
                className: bt()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: tt === kt
                }),
                "aria-label": St(tt),
                "data-replay-mask-text": (null === Lt || void 0 === Lt ? void 0 : Lt(tt)) || void 0
              }, tt))), (0, mt.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: tg.g,
                cy: tg.g,
                r: tg.l
              }), (0, mt.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: tg.g,
                cy: tg.g,
                r: tg.j
              }), null !== kt && (0, mt.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, tg.s)(kt, Bt, tg.g, tg.j, tg.l)
              })]
            }), Yt.map((tt => {
              const rt = (0, tg.z)(tt, Bt);
              return (0, mt.jsx)("div", {
                className: bt()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: tt === kt
                }),
                style: {
                  left: `calc(50% + ${tg.c*Math.cos(rt)}rem)`,
                  top: `calc(50% + ${tg.c*Math.sin(rt)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === Lt || void 0 === Lt ? void 0 : Lt(tt)) || void 0,
                children: Nt(tt)
              }, tt)
            })), (0, mt.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: gt
            })]
          })
        })
      },
      kg = ES.f.length,
      Sg = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = rg("chat", PB.p), Bt = (0, UN.l)(), kt = (0, UN.j)(), Nt = tt => void 0 !== kt[ES.f[tt]];
        return (0, gS.e)(PB.m, (() => {
          rt.open || (0, RN.g)() || (0, EN.l)() || "inGame" !== Yt.e.get("gameState") || (0, tB.s)() || !(0, OB.b)() || rt.show()
        })), (0, gS.e)(PB.f, (tt => {
          rt.open && rt.aim(tt, kg)
        })), (0, gS.e)(PB.k, (() => {
          var tt;
          if (!rt.open) return;
          const kt = rt.pickedRef.current;
          null !== kt ? ES.h.claim(performance.now()) && (rt.close(), null === (tt = (0, OB.b)()) || void 0 === tt || tt.sendLine(Bt[kt])) : rt.close()
        })), (0, gS.e)(PB.h, rt.close), rt.open ? (0, mt.jsx)(Bg, {
          className: "QuickChatWheel",
          slotCount: kg,
          picked: rt.picked,
          slotLabel: tt => Bt[tt],
          renderSlot: tt => Bt[tt],
          maskedSlot: Nt,
          centre: null === rt.picked ? tt("controller:quickChatPick") : (0, mt.jsx)("span", {
            "data-replay-mask-text": Nt(rt.picked) || void 0,
            children: Bt[rt.picked]
          })
        }) : null
      },
      Ng = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = rg("actionButton", EN.m), [Bt, kt] = (0, Pt.useState)([]);
        if ((0, gS.e)(EN.i, (tt => {
            rt.open || (0, RN.g)() || (0, PB.b)() || "inGame" !== Yt.e.get("gameState") || (0, tB.s)() || (kt(tt), rt.show())
          })), (0, gS.e)(EN.c, (tt => {
            rt.open && rt.aim(tt, Bt.length)
          })), (0, gS.e)(EN.g, (() => {
            if (!rt.open) return;
            const tt = rt.pickedRef.current;
            rt.close(), null !== tt && Dt.g.Fx(EN.k, Bt[tt])
          })), (0, gS.e)(EN.f, rt.close), !rt.open) return null;
        const Nt = null !== rt.picked ? Bt[rt.picked] : null;
        return (0, mt.jsx)(Bg, {
          className: "ActionWheel",
          slotCount: Bt.length,
          picked: rt.picked,
          slotLabel: rt => {
            const kt = Bt[rt];
            return "reload" === kt.kind ? tt("controller:gameplayReload") : "customButton" === kt.kind ? kt.description || kt.icon : "touchButton" === kt.kind && "string" === typeof kt.label ? kt.label : ""
          },
          renderSlot: tt => (0, mt.jsx)(MS, {
            action: Bt[tt]
          }),
          centre: Nt ? (0, mt.jsx)(MS, {
            action: Nt
          }) : tt("controller:actionWheelPick")
        })
      };
    var gg = Bt(112);
    const Lg = () => ((0, Pt.useEffect)((() => {
        var tt, rt;
        const Bt = (0, ft.g)(document.getElementById("root")),
          kt = (0, Ut.f)(),
          St = (() => {
            const tt = [Dt.g.subscribe(lk.e, (() => {
                Ik("blockBreak")
              })), Dt.g.subscribe("damagedByOtherPlayer", (0, zk.h)((() => {
                Ik("damage")
              }))), Dt.g.subscribe("yourAttackHit", (0, zk.h)((tt => {
                let {
                  hitSelf: rt
                } = tt;
                rt || Ik("hit")
              })))],
              rt = gt.g.onActivePadChanged((tt => {
                tt && Ik("connect")
              }));
            return () => {
              for (const rt of tt) Dt.g.unsubscribe(rt);
              rt()
            }
          })(),
          Nt = (() => {
            const tt = new BS({
              getVisitId: rS.getVisitSessionId,
              peekVisitId: rS.peekVisitSessionId,
              readReportedVisitId: () => {
                const tt = tS.m.getItem(kS);
                return "string" === typeof tt ? tt : null
              },
              writeReportedVisitId: tt => {
                tS.m.setItem(kS, tt)
              },
              isPadActive: Ut.n,
              getPadFamily: () => {
                var tt, rt;
                return null !== (tt = null === (rt = gt.g.getActivePad()) || void 0 === rt ? void 0 : rt.family) && void 0 !== tt ? tt : null
              },
              canReport: Rk.isBloxdGa4Ready,
              getInputType: Ek.b,
              report: Rk.logControllerUsedToGtag
            });
            let rt = 0,
              Bt = null;
            const kt = St => {
                null === Bt && ("notReady" !== tt.check(St) || null !== Bt || rt >= 20 || (rt++, Bt = setTimeout((() => {
                  Bt = null, kt(!1)
                }), 3e3)))
              },
              St = Dt.g.subscribe("appManagerUpdated|activeInputDevice", (() => {
                kt(!0)
              })),
              Nt = (0, rS.onVisitStarted)((() => {
                rt = 0, kt(!0)
              }));
            return () => {
              Dt.g.unsubscribe(St), Nt(), null !== Bt && clearTimeout(Bt)
            }
          })(),
          Lt = gt.g.onFrame(((tt, rt, Bt) => {
            const kt = (0, Ut.r)(tt, Bt);
            xt.c.dispatch(tt, rt, kt)
          }));
        let dt = null !== (tt = null === (rt = gt.g.getActivePad()) || void 0 === rt ? void 0 : rt.family) && void 0 !== tt ? tt : null;
        const Mt = gt.g.onActivePadChanged((tt => {
            var rt, Bt;
            (xt.c.reset(), (0, Ut.w)(), Dt.g.Fx(gt.c, tt), (null !== (rt = null === tt || void 0 === tt ? void 0 : tt.family) && void 0 !== rt ? rt : null) !== dt) && (dt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.family) && void 0 !== Bt ? Bt : null, Dt.g.Fx(nt.b, (0, nt.e)()));
            !tt && (0, Ut.n)() && (0, Ut.A)(Yt.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          it = () => {
            "visible" !== document.visibilityState && xt.c.clear()
          },
          Wt = () => {
            xt.c.clear()
          };
        document.addEventListener("visibilitychange", it), window.addEventListener("blur", Wt), gt.g.start(), (0, Gk.n)();
        const Kt = null;
        return () => {
          Bt(), kt(), St(), Nt(), Lt(), Mt(), document.removeEventListener("visibilitychange", it), window.removeEventListener("blur", Wt), gt.g.stop(), null === Kt || void 0 === Kt || Kt()
        }
      }), []), (0, mt.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, mt.jsx)(QS, {}), (0, mt.jsx)(mS, {}), (0, mt.jsx)(yS, {}), (0, mt.jsx)(wN, {}), (0, mt.jsx)(GN, {}), (0, mt.jsx)(Sg, {}), (0, mt.jsx)(Ng, {})]
      })),
      Yg = () => gg.featureFlags.useControllerSupport ? (0, mt.jsx)(Lg, {}) : null;
    var Dg = Bt(12531),
      dg = Bt(13251);
    const xg = new Set(Gk.j),
      ng = tt => `${dg.i}${(0,nt.h)()}/${tt}`,
      Ug = tt => {
        if (!(0, dg.g)(tt)) return null;
        const [rt, Bt] = tt.slice(dg.i.length).split("/");
        return (0, Dg.c)(rt) && xg.has(Bt) ? (0, Gk.f)(rt, Bt) : null
      };
    var Mg = Bt(13257);
    const ig = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, Ut.E)(), {
          gameState: Bt,
          isUiHidden: kt
        } = (0, Yt.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Nt,
          sneakMode: gt
        } = (0, nt.n)(), [Lt, Dt] = (0, Pt.useState)(Mg.e);
        return (0, gS.e)(XS.m, Dt), rt && !kt && "inGame" === Bt && Lt ? (0, mt.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Nt && (0, mt.jsx)(nS, {
            glyph: (0, dt.g)("toggle" === gt ? "sneak" : "sneakToggle")
          }), (0, mt.jsx)("span", {
            children: tt("controller:gameplaySneaking")
          })]
        }) : null
      },
      Wg = 12,
      fg = tt => {
        let {
          trigger: rt,
          className: Bt,
          children: kt
        } = tt;
        const St = (0, Pt.useRef)(null);
        return (0, Pt.useEffect)((() => {
          let tt = 0;
          const Bt = (0, jt.g)(rt, "y"),
            kt = () => {
              tt = requestAnimationFrame(kt);
              const Nt = St.current;
              if (!Nt || null === rt || void 0 === rt || !rt.isConnected) return;
              const {
                left: gt,
                top: Lt
              } = function(tt, rt, Bt) {
                let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Nt = tt.left + tt.width / 2,
                  gt = Math.max(Wg, Bt.width - Wg - rt.width),
                  Lt = Math.min(Math.max(Nt - rt.width / 2, Wg), gt),
                  Yt = Bt.height - kt;
                let Dt = 0,
                  dt = Yt;
                if (St) {
                  const tt = Math.max(0, St.top),
                    kt = Math.min(Yt, St.bottom);
                  kt - tt >= Math.max(Bt.height / 2, rt.height + 24) && (Dt = tt, dt = kt)
                }
                const xt = tt.top + tt.height / 2 < (Dt + dt) / 2 ? dt - Wg - rt.height : Dt + Wg;
                return {
                  left: Lt,
                  top: Math.max(Wg, xt)
                }
              }(rt.getBoundingClientRect(), {
                width: Nt.offsetWidth,
                height: Nt.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(mN)) || 0, null !== Bt && void 0 !== Bt && Bt.isConnected ? Bt.getBoundingClientRect() : null);
              Nt.style.transform = `translate3d(${Math.round(gt)}px, ${Math.round(Lt)}px, 0)`, Nt.style.visibility = "visible"
            };
          return kt(), () => {
            cancelAnimationFrame(tt)
          }
        }), [rt]), (0, mt.jsx)("div", {
          ref: St,
          className: Bt,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: kt
        })
      };
    var Kg = Bt(1815),
      Zg = Bt(13263),
      Xg = Bt(1902),
      Qg = Bt(4468),
      wg = Bt(13272),
      hg = Bt(13281);
    const Og = {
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
      jg = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, Ut.E)(), Bt = (0, Zg.b)(), kt = (0, PS.n)("_tasks"), Nt = (0, PS.n)("_availableLeaderboards");
        if (!rt) return null;
        const gt = (tt => {
          let {
            hasShop: rt,
            hasTasksOrLeaderboards: Bt,
            canInvite: kt
          } = tt;
          const St = [];
          return rt && St.push("shop"), Bt && St.push("tasks"), kt && St.push("invite"), St.push("leave"), St
        })({
          hasShop: Bt,
          hasTasksOrLeaderboards: !(!kt && !Nt),
          canInvite: (0, Qg.e)()
        });
        return (0, mt.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: gt.map((rt => {
            const {
              icon: Bt,
              labelKey: kt
            } = Og[rt], St = "leave" === rt ? Xg.R : Xg.g;
            return (0, mt.jsx)(St, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (tt => {
                  switch (tt) {
                    case "shop":
                      return Dt.g.Fx(hg.l), void rB.g.openPage(Er.j.SHOP);
                    case "tasks":
                      return void rB.g.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Qg.i)();
                    case "leave":
                      (0, wg.d)()
                  }
                })(rt)
              },
              children: (0, mt.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, mt.jsx)(Kg.b, {
                  name: Bt
                }), (0, mt.jsx)("span", {
                  children: tt(kt)
                })]
              })
            }, rt)
          }))
        })
      };
    var Pg = Bt(2542);
    const cg = Mt.D,
      bg = ["forward", "backward", "left", "right", "sprint"],
      mg = tt => tt.ctrlKey || tt.altKey || "Alt" === tt.key || "ArrowUp" === tt.key || "ArrowDown" === tt.key || "Tab" === tt.code || "/" === tt.key || "Slash" === tt.code;
    class yg {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Mt.cb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(tt) {
        this.armed = tt
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || rt ? !tt.repeat && this.swallowedKeys.delete(tt.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(tt.code),
          continues: !1
        } : "Escape" === tt.key || tt.repeat && !this.swallowedKeys.has(tt.code) ? {
          swallow: !1,
          continues: !1
        } : Bt ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(tt.code), {
          swallow: !0,
          continues: (0, Ut.j)(tt)
        })
      }
      onKeyUp(tt) {
        return this.swallowedKeys.delete(tt.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const St = (0, Mt.v)(tt.values, this.previousHeld),
          Nt = null === Bt ? -1 : (0, Mt.r)(Bt),
          gt = Nt >= 0 && St[Nt] && !this.previousHeld[Nt],
          Lt = St.some(((tt, rt) => tt && !this.previousHeld[rt] && rt !== Nt)),
          Yt = Math.hypot(tt.leftStick.x, tt.leftStick.y) >= cg,
          Dt = Math.hypot(tt.rightStick.x, tt.rightStick.y) >= cg,
          dt = Yt && !this.leftStickWasPressed || Dt && !this.rightStickWasPressed;
        this.previousHeld = St, this.leftStickWasPressed = Yt, this.rightStickWasPressed = Dt;
        let xt = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, xt = !0);
        const nt = !rt && gt && !kt,
          Ut = !nt && this.armed && !rt && (Lt || dt);
        return (nt || Ut) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Ut, xt = !0), {
          continues: Ut,
          back: nt,
          consumeHeld: xt
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Fg = new Set([...Pg.i, ...Pg.x]),
      pg = tt => ((tt, rt, Bt) => {
        const kt = Object.keys(rt).filter((kt => !Bt.has(kt) && rt[kt].includes(tt)));
        return kt.length > 0 && kt.every((tt => bg.includes(tt)))
      })(tt, Pg.t, Fg),
      ag = (tt, rt, Bt) => {
        const kt = new yg,
          St = tt => {
            if (!tt.isTrusted) return;
            const {
              swallow: Bt,
              continues: St
            } = kt.onKeyDown(tt, !(0, Ut.L)(tt) || (0, qk.k)() || (0, tB.s)(), pg(tt.code));
            Bt && (tt.stopImmediatePropagation(), mg(tt) && tt.preventDefault()), St && ((0, Ut.A)("keyboardMouse"), rt())
          },
          Nt = tt => {
            tt.isTrusted && kt.onKeyUp(tt) && (tt.stopImmediatePropagation(), mg(tt) && tt.preventDefault())
          },
          Lt = () => {
            kt.forgetKeys()
          };
        window.addEventListener("keydown", St, !0), window.addEventListener("keyup", Nt, !0), window.addEventListener("blur", Lt);
        const Yt = gt.g.onFrame((tt => {
            const St = xt.c.getActiveConsumerName(),
              Nt = Bt(),
              gt = Nt ? (0, dt.g)("menuBack") : null,
              Lt = null !== St && "gameplay" !== St,
              {
                continues: Yt,
                back: Dt,
                consumeHeld: Mt
              } = kt.onPadFrame(tt, Lt, gt, (0, Ut.o)(tt));
            if (Mt) {
              const tt = (0, nt.e)().swapSticks ? "right" : "left";
              xt.c.consumeAllHeld(kt.consumeLeavesMoveStick() ? tt : null)
            }
            Dt ? null === Nt || void 0 === Nt || Nt() : Yt && rt()
          })),
          Dt = (0, qk.o)(`pressToContinue:${tt}`, (() => kt.blocksGameplay()));
        return {
          setArmed: tt => {
            kt.setArmed(tt)
          },
          dispose: () => {
            window.removeEventListener("keydown", St, !0), window.removeEventListener("keyup", Nt, !0), window.removeEventListener("blur", Lt), Yt(), Dt()
          }
        }
      };
    var sg = Bt(10678),
      Cg = Bt(6557),
      Vg = Bt(5453),
      Tg = Bt(12537);
    const ug = tt => {
        let {
          text: rt
        } = tt;
        return (0, mt.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: rt
        })
      },
      Jg = tt => {
        let {
          label: rt,
          hint: Bt,
          options: kt,
          value: Nt,
          onChange: gt
        } = tt;
        const {
          t: Lt
        } = (0, St.B)();
        return (0, mt.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, mt.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, mt.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, mt.jsx)("div", {
                className: "SliderText",
                children: rt
              }), Bt && (0, mt.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Bt
              })]
            }), (0, mt.jsx)(Vg.e, {
              options: kt.map((tt => ({
                label: "label" in tt ? tt.label : Lt(tt.labelKey),
                value: tt.value
              }))),
              value: Nt,
              onChange: tt => {
                gt(tt.value)
              }
            })]
          })
        })
      },
      Ag = tt => {
        let {
          settingKey: rt,
          label: Bt,
          range: kt,
          format: St
        } = tt;
        const Nt = (0, nt.n)();
        return (0, mt.jsx)(sg.i, {
          name: Bt,
          min: kt.min,
          max: kt.max,
          step: kt.step,
          padStep: kt.step,
          initValue: Nt[rt],
          format: St,
          onChange: tt => {
            (0, nt.k)({
              [rt]: (0, Tg.A)(tt, kt)
            })
          }
        })
      };
    var qg = Bt(13290),
      zg = Bt(13298);
    const lg = tt => tt instanceof DOMException && ("SecurityError" === tt.name || "NotAllowedError" === tt.name),
      og = tt => {
        const [rt] = [...tt.controllers].sort(((tt, rt) => zg.p[tt] - zg.p[rt]));
        return zg.n[rt]
      },
      eg = tt => {
        (0, qg.d)().allowPhoneMotion().catch((rt => {
          tt && lg(rt) ? tt() : console.warn("Could not enable the motion sensor", rt)
        }))
      },
      Hg = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      vg = tt => {
        let {
          status: rt
        } = tt;
        const {
          t: Bt
        } = (0, St.B)(), [kt, Nt] = (0, Pt.useState)(null), gt = `${rt.controllers.join(",")}|${rt.phoneMotion}`;
        (0, Pt.useEffect)((() => {
          Nt(null)
        }), [gt]);
        const Lt = () => {
          (0, qg.d)().connectController().then((tt => {
            Nt(tt > 0 ? "openFailed" : null)
          })).catch((tt => {
            lg(tt) ? Nt("needsClick") : console.warn("Could not connect motion controller", tt)
          }))
        };
        if (rt.hidSupported) {
          let tt = Bt("controller:settingsGyroConnectHint");
          return "needsClick" === kt ? tt = Bt("controller:settingsGyroConnectNeedsClick") : "openFailed" === kt ? tt = Bt("controller:settingsGyroOpenFailed") : rt.controllers.length > 0 && (tt = Bt("controller:settingsGyroConnected", {
            name: og(rt)
          })), (0, mt.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, mt.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, mt.jsx)("div", {
                className: "ControllerSettingsHint",
                children: tt
              }), (0, mt.jsx)(Xg.g, {
                onClick: Lt,
                children: Bt("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === rt.phoneMotion) return (0, mt.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, mt.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === kt && (0, mt.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Bt("controller:settingsGyroAllowNeedsTap")
            }), (0, mt.jsx)(Xg.g, {
              onClick: () => {
                eg((() => {
                  Nt("needsTap")
                }))
              },
              children: Bt("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Yt = Hg[rt.phoneMotion];
        return Yt ? (0, mt.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Bt(Yt)
        }) : null
      },
      Ig = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, nt.n)(), Bt = (0, qg.h)(), kt = (0, Ut.H)(), Nt = !Bt.hidSupported && Bt.phoneSupported && !Bt.padConnected, gt = (Bt.hidSupported || Bt.phoneSupported) && !Nt, Lt = (0, dt.g)("pause");
        return (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)(ug, {
            text: tt("controller:settingsGyro")
          }), Nt && (0, mt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsGyroPhoneNeedsController")
          }), !gt && !Nt && (0, mt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt(Bt.hidBlocked || Bt.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), gt && (0, mt.jsx)(sg.c, {
            label: tt(Bt.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: rt.gyroAiming,
            onClick: tt => {
              var rt, Bt;
              (0, nt.k)({
                gyroAiming: tt
              });
              const kt = null === (rt = null === (Bt = navigator.userActivation) || void 0 === Bt ? void 0 : Bt.isActive) || void 0 === rt || rt;
              if (!tt || !kt) return;
              const St = (0, qg.d)(),
                Nt = St.getStatus();
              Nt.hidSupported ? St.connectControllerIfNoneGranted().catch((tt => {
                console.warn("Motion controller picker unavailable", tt)
              })) : "needsPermission" === Nt.phoneMotion && eg()
            },
            circleInfoText: tt(Bt.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), gt && Bt.hidSupported && (0, mt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsGyroSteamHint")
          }), gt && rt.gyroAiming && (0, mt.jsxs)(mt.Fragment, {
            children: [(0, mt.jsx)(vg, {
              status: Bt
            }), (0, mt.jsx)(Ag, {
              settingKey: "gyroSensitivity",
              label: tt("controller:settingsGyroSensitivity"),
              range: Tg.X,
              format: Tg.P
            }), (0, mt.jsx)(Jg, {
              label: tt("controller:settingsGyroActivation"),
              hint: "aiming" === rt.gyroActivation && (0, mt.jsx)(Cg.e, {
                text: tt("controller:settingsGyroAimingHint", {
                  button: Cg.h
                }),
                glyph: (0, dt.g)("use")
              }),
              options: Tg.T,
              value: rt.gyroActivation,
              onChange: tt => {
                (0, nt.k)({
                  gyroActivation: tt
                })
              }
            }), "button" === rt.gyroActivation && (0, mt.jsx)(Jg, {
              label: tt("controller:settingsGyroButton"),
              hint: tt("controller:settingsGyroButtonHint"),
              options: Tg.v.filter((tt => tt !== Lt || tt === rt.gyroButton)).map((tt => ({
                label: xS(kt, tt),
                value: tt
              }))),
              value: rt.gyroButton,
              onChange: tt => {
                (0, nt.k)({
                  gyroButton: tt
                })
              }
            })]
          })]
        })
      };
    var Gg = Bt(2153);
    const Rg = () => {
      const {
        t: tt
      } = (0, St.B)(), rt = (0, nt.n)(), Bt = (0, Ut.H)();
      return (0, mt.jsxs)(mt.Fragment, {
        children: [(0, mt.jsx)(ug, {
          text: tt("controller:settingsAccessibility")
        }), (0, mt.jsx)(sg.c, {
          label: tt("controller:settingsSwapConfirmBack"),
          checked: (0, dt.H)(rt.swapConfirmBack, Bt),
          onClick: tt => {
            (0, nt.k)({
              swapConfirmBack: tt === (0, dt.H)(null, Bt) ? null : tt
            }), Gg.m.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: tt("controller:settingsSwapConfirmBackInfo")
        }), (0, mt.jsx)(Jg, {
          label: tt("controller:settingsButtonRepeat"),
          hint: tt("controller:settingsButtonRepeatHint"),
          options: Tg.s,
          value: rt.buttonRepeat,
          onChange: tt => {
            (0, nt.k)({
              buttonRepeat: tt
            })
          }
        }), (0, mt.jsx)(Jg, {
          label: tt("controller:settingsTapHoldTime"),
          hint: tt("controller:settingsTapHoldTimeHint"),
          options: Tg.Eb,
          value: rt.tapHoldTime,
          onChange: tt => {
            (0, nt.k)({
              tapHoldTime: tt
            })
          }
        }), (0, mt.jsx)(Jg, {
          label: tt("controller:settingsEmoteButton"),
          hint: tt("wheel" === rt.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Tg.J,
          value: rt.emoteButton,
          onChange: tt => {
            (0, nt.k)({
              emoteButton: tt
            })
          }
        }), (0, mt.jsx)(Jg, {
          label: tt("controller:settingsAttackMode"),
          hint: tt("toggle" === rt.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Tg.o,
          value: rt.attackMode,
          onChange: tt => {
            (0, nt.k)({
              attackMode: tt
            })
          }
        }), (0, mt.jsx)(sg.c, {
          label: tt("controller:settingsLargePointer"),
          checked: rt.largePointer,
          onClick: tt => {
            (0, nt.k)({
              largePointer: tt
            })
          },
          circleInfoText: tt("controller:settingsLargePointerInfo")
        })]
      })
    };
    var Eg = Bt(13303);
    const tL = new class {
        constructor(tt) {
          this.router = tt, this.current = null
        }
        claim(tt, rt) {
          const Bt = this.current;
          Bt && (this.current = null, Bt.release(), Bt.onTakenOver());
          const kt = this.router.register({
              ...tt,
              name: "capture"
            }),
            St = {
              release: kt,
              onTakenOver: rt
            };
          return this.current = St, () => {
            this.current === St && (this.current = null), kt()
          }
        }
      }(xt.c),
      rL = tt => {
        (0, Pt.useEffect)((() => {
          if (!tt) return;
          const rt = tt();
          let Bt = !1;
          const kt = () => {
              Bt || (Bt = !0, rt.onEnd())
            },
            St = tL.claim({
              isActive: () => !Bt,
              onFrame: tt => {
                rt.onFrame(tt, kt)
              }
            }, kt),
            Nt = void 0 === rt.timeoutMs ? void 0 : window.setTimeout(kt, rt.timeoutMs),
            gt = tt => {
              "Escape" === tt.key && (tt.preventDefault(), tt.stopPropagation(), kt())
            };
          return window.addEventListener("keydown", gt, !0), () => {
            Bt = !0, St(), window.clearTimeout(Nt), window.removeEventListener("keydown", gt, !0)
          }
        }), [tt])
      },
      BL = tt => {
        let {
          row: rt,
          capturing: Bt,
          onCapture: kt,
          holdFillRef: Nt,
          onRebind: gt,
          swapped: Lt
        } = tt;
        const {
          t: Yt
        } = (0, St.B)();
        if ("fixed" === rt.kind) return (0, mt.jsx)(iN.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, mt.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, mt.jsx)("div", {
              className: "ControlName",
              children: Yt(rt.labelKey)
            }), (0, mt.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, mt.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, mt.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, mt.jsx)(nS, {
                    glyph: "move" === rt.stick ? (0, dt.v)() : (0, dt.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Dt
        } = rt, xt = (0, dt.g)(Dt), nt = (0, dt.k)(Dt), Ut = xt !== nt && (0, dt.b)(Dt, nt);
        return (0, mt.jsxs)(iN.d, {
          level: 2,
          surface: "panel",
          className: bt()("ControlRow PadControlRow", {
            Capturing: Bt
          }),
          children: [(0, mt.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, mt.jsx)("div", {
              className: "ControlName",
              children: Yt(Tg.i[Dt])
            }), (0, mt.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Bt && (0, mt.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, mt.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kt(Dt)
                  },
                  children: (0, mt.jsx)(nS, {
                    glyph: xt
                  })
                }), Ut && (0, mt.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Yt("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    gt(Dt, nt)
                  },
                  children: (0, mt.jsx)(Kg.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), Bt && (0, mt.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, mt.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, mt.jsx)("span", {
                    children: Yt("controller:settingsCapturePrompt")
                  }), (0, mt.jsx)("div", {
                    ref: Nt,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, mt.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    kt(null)
                  },
                  children: "\xd7"
                })]
              }), Bt && (0, mt.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, mt.jsx)(Cg.e, {
                  text: Yt((0, dt.b)(Dt, (0, dt.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Cg.h
                  }),
                  glyph: (0, dt.g)("menuBack")
                })
              })]
            })]
          }), Lt.map((tt => (0, mt.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, mt.jsx)(Cg.e, {
              text: Yt("controller:settingsSwapNotice", {
                action: Yt(Tg.i[tt]),
                button: Cg.h
              }),
              glyph: (0, dt.g)(tt)
            })
          }, tt))), Bt && (0, mt.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Tg.x}ms`
            }
          })]
        })
      },
      kL = [],
      SL = tt => {
        let {
          layoutSetting: rt
        } = tt;
        const {
          t: Bt
        } = (0, St.B)(), kt = (0, nt.n)();
        (0, Ut.H)();
        const Nt = (0, Pt.useRef)(null),
          [gt, Lt] = (0, Pt.useState)(null),
          Yt = (0, Pt.useCallback)(((tt, rt) => {
            const Bt = (0, nt.e)().bindings;
            (0, dt.D)(tt, rt);
            const kt = (0, dt.y)(Bt, tt);
            Lt(kt.length > 0 ? {
              action: tt,
              swapped: kt
            } : null)
          }), []),
          [Dt, it] = ((tt, rt) => {
            const [Bt, kt] = (0, Pt.useState)(null), St = (0, Pt.useMemo)((() => Bt ? () => {
              const St = (0, dt.g)("menuBack"),
                Nt = new Tg.c(St, (0, dt.g)("menuConfirm"), (tt => (0, dt.b)(Bt, tt)));
              return {
                onFrame: (kt, gt) => {
                  var Lt;
                  const Yt = kt.frame.timestampMs,
                    Dt = Nt.update({
                      ...kt,
                      isDown: tt => (0, Mt.R)(kt.frame.values, tt)
                    }, Yt);
                  null === (Lt = tt.current) || void 0 === Lt || Lt.style.setProperty("width", 100 * Nt.getBindHoldProgress(Yt) + "%"), Dt && ("bind" === Dt.kind ? (xt.c.consumeButton(Dt.button), rt(Bt, Dt.button)) : xt.c.consumeButton(St), gt())
                },
                onEnd: () => {
                  kt(null)
                },
                timeoutMs: Tg.x
              }
            } : null), [Bt, tt, rt]);
            return rL(St), [Bt, kt]
          })(Nt, Yt),
          Wt = tt => {
            tt && Lt(null), it(tt)
          };
        (0, Pt.useEffect)((() => {
          if (!gt) return;
          const tt = window.setTimeout((() => {
            Lt(null)
          }), Tg.Bb);
          return () => {
            window.clearTimeout(tt)
          }
        }), [gt]);
        const ft = !kt.swapSticks && 0 === Object.keys(kt.bindings).length;
        return (0, mt.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, mt.jsx)("div", {
            className: "SliderText",
            children: Bt("controller:settingsRemap")
          }), (0, mt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Bt("controller:settingsRemapHint")
          }), (0, mt.jsx)(Xg.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: ft,
            onClick: () => {
              Wt(null), Lt(null), (0, dt.E)()
            },
            children: Bt("controller:settingsResetAll")
          }), rt, Tg.rb.map(((tt, rt) => (0, mt.jsx)(Eg.b, {
            title: Bt(tt.titleKey),
            defaultOpen: 0 === rt,
            children: tt.rows.map((tt => (0, mt.jsx)(BL, {
              row: tt,
              capturing: "action" === tt.kind && tt.action === Dt,
              onCapture: Wt,
              holdFillRef: Nt,
              onRebind: Yt,
              swapped: "action" === tt.kind && (null === gt || void 0 === gt ? void 0 : gt.action) === tt.action ? gt.swapped : kL
            }, "action" === tt.kind ? tt.action : tt.labelKey)))
          }, tt.titleKey)))]
        })
      },
      NL = tt => {
        let {
          deadzone: rt,
          dotRef: Bt,
          labelKey: kt
        } = tt;
        const {
          t: Nt
        } = (0, St.B)();
        return (0, mt.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, mt.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, mt.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * rt + "%",
                height: 100 * rt + "%"
              }
            }), (0, mt.jsx)("div", {
              ref: Bt,
              className: "ControllerTesterDot"
            })]
          }), (0, mt.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Nt(kt)
          })]
        })
      },
      gL = (tt, rt, Bt, kt) => {
        var St;
        tt && (tt.style.left = 50 + 50 * Math.max(-1, Math.min(1, rt.x)) + "%", tt.style.top = 50 + 50 * Math.max(-1, Math.min(1, rt.y)) + "%", null === (St = tt.parentElement) || void 0 === St || St.classList.toggle("Active", kt || Math.hypot(rt.x, rt.y) > Bt))
      },
      LL = tt => {
        const rt = {
            deadzone: tt.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Bt = {
            deadzone: tt.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return tt.swapSticks ? {
          left: Bt,
          right: rt
        } : {
          left: rt,
          right: Bt
        }
      },
      YL = () => {
        const {
          t: tt
        } = (0, St.B)(), rt = (() => {
          const [tt, rt] = (0, Pt.useState)((() => gt.g.getActivePad()));
          return (0, gS.e)(gt.c, (() => {
            rt(gt.g.getActivePad())
          })), tt
        })(), Bt = LL((0, nt.n)()), kt = (0, Pt.useRef)(null), Nt = (0, Pt.useRef)(null), Lt = (0, Pt.useRef)([]), Yt = (0, Pt.useRef)(null), Dt = (0, Pt.useRef)(null), [Ut, it] = (tt => {
          const [rt, Bt] = (0, Pt.useState)(!1), kt = (0, Pt.useMemo)((() => rt ? () => {
            const rt = (0, dt.g)("menuBack"),
              kt = new Tg.g;
            return {
              onFrame: (Bt, St) => {
                var Nt;
                const gt = kt.update({
                  pressed: Bt.wasPressed(rt),
                  held: Bt.isHeld(rt)
                }, Bt.frame.timestampMs);
                null === (Nt = tt.current) || void 0 === Nt || Nt.style.setProperty("width", 100 * gt + "%"), gt >= 1 && (xt.c.consumeButton(rt), St())
              },
              onEnd: () => {
                Bt(!1)
              }
            }
          } : null), [rt, tt]);
          return rL(kt), [rt, Bt]
        })(Nt);
        (0, Pt.useEffect)((() => {
          const tt = tt => {
            for (const Bt of Mt.fb) {
              const rt = (0, Mt.r)(Bt),
                kt = Lt.current[rt];
              if (!kt) continue;
              const St = tt.values[rt];
              kt.classList.toggle("Pressed", St >= Mt.D), (0, Mt.T)(rt) && kt.style.setProperty("--trigger-fill", `${Math.round(100*St)}%`)
            }
            const rt = LL((0, nt.e)());
            gL(Yt.current, tt.leftStick, rt.left.deadzone, tt.values[(0, Mt.r)("LS")] >= Mt.D), gL(Dt.current, tt.rightStick, rt.right.deadzone, tt.values[(0, Mt.r)("RS")] >= Mt.D)
          };
          return rt || tt((0, Mt.C)()), gt.g.onFrame(tt)
        }), [rt]), (0, Pt.useEffect)((() => {
          rt || it(!1)
        }), [rt, it]), (0, Pt.useEffect)((() => {
          var tt;
          Ut && (null === (tt = kt.current) || void 0 === tt || tt.scrollIntoView({
            block: "nearest"
          }))
        }), [Ut]);
        const Wt = Tg.mb.find((tt => tt.value === (null === rt || void 0 === rt ? void 0 : rt.family)));
        return (0, mt.jsxs)("div", {
          ref: kt,
          className: bt()("SettingBox ControllerTester", {
            Testing: Ut
          }),
          children: [(0, mt.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, mt.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [rt && (0, mt.jsx)("div", {
                children: tt("controller:settingsTesterFamily", {
                  family: Wt ? tt(Wt.labelKey) : rt.family
                })
              }), rt && (0, mt.jsx)("div", {
                className: "ControllerTesterPadId",
                children: rt.id
              }), !rt && (0, mt.jsx)("div", {
                children: tt("controller:settingsTesterNoPad")
              })]
            }), (rt || Ut) && (0, mt.jsx)(Xg.g, {
              className: "ControllerTesterToggle",
              onClick: () => {
                it(!Ut)
              },
              children: tt(Ut ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), rt && !Ut && (0, mt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsTesterHint")
          }), Ut && (0, mt.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, mt.jsx)(Cg.e, {
              text: tt("controller:settingsTesterTesting", {
                button: Cg.h
              }),
              glyph: (0, dt.g)("menuBack")
            }), (0, mt.jsx)("div", {
              ref: Nt,
              className: "ControllerTesterExitFill"
            })]
          }), (0, mt.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, mt.jsx)(NL, {
              deadzone: Bt.left.deadzone,
              dotRef: Yt,
              labelKey: Bt.left.labelKey
            }), (0, mt.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Mt.fb.map((tt => {
                const Bt = (0, Mt.r)(tt);
                return (0, mt.jsx)(iN.d, {
                  level: 2,
                  ref: tt => {
                    Lt.current[Bt] = tt
                  },
                  className: (0, Mt.T)(Bt) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, mt.jsx)(nS, {
                    glyph: tt,
                    family: null === rt || void 0 === rt ? void 0 : rt.family
                  })
                }, tt)
              }))
            }), (0, mt.jsx)(NL, {
              deadzone: Bt.right.deadzone,
              dotRef: Dt,
              labelKey: Bt.right.labelKey
            })]
          })]
        })
      },
      DL = (0, Pt.memo)((function() {
        const {
          t: tt
        } = (0, St.B)(), rt = (0, nt.n)(), [Bt, kt] = (0, Pt.useState)(!1);
        return (0, Pt.useEffect)((() => {
          if (!Bt) return;
          const tt = window.setTimeout((() => {
            kt(!1)
          }), Tg.Bb);
          return () => {
            window.clearTimeout(tt)
          }
        }), [Bt]), (0, mt.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, mt.jsx)(ug, {
            text: tt("controller:settingsLook")
          }), (0, mt.jsx)(Ag, {
            settingKey: "lookSensitivityX",
            label: tt("controller:settingsLookSensitivityX"),
            range: Tg.ub,
            format: Tg.R
          }), (0, mt.jsx)(Ag, {
            settingKey: "lookSensitivityY",
            label: tt("controller:settingsLookSensitivityY"),
            range: Tg.ub,
            format: Tg.R
          }), (0, mt.jsx)(Ag, {
            settingKey: "aimLookSensitivity",
            label: tt("controller:settingsAimLookSensitivity"),
            range: Tg.m,
            format: Tg.R
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsLookCurve"),
            hint: tt("controller:settingsLookCurveHint"),
            options: Tg.ib,
            value: rt.lookCurve,
            onChange: tt => {
              (0, nt.k)({
                lookCurve: tt
              })
            }
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsInvertLookX"),
            checked: rt.invertLookX,
            onClick: tt => {
              (0, nt.k)({
                invertLookX: tt
              })
            }
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsInvertLookY"),
            checked: rt.invertLookY,
            onClick: tt => {
              (0, nt.k)({
                invertLookY: tt
              })
            }
          }), (0, mt.jsx)(Ag, {
            settingKey: "lookDeadzone",
            label: tt("controller:settingsLookDeadzone"),
            range: Tg.F,
            format: Tg.M
          }), (0, mt.jsx)(Ig, {}), (0, mt.jsx)(ug, {
            text: tt("controller:settingsMovement")
          }), (0, mt.jsx)(Ag, {
            settingKey: "moveDeadzone",
            label: tt("controller:settingsMoveDeadzone"),
            range: Tg.F,
            format: Tg.M
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsAutoSprint"),
            checked: rt.autoSprint,
            onClick: tt => {
              (0, nt.k)({
                autoSprint: tt
              })
            },
            circleInfoText: tt("controller:settingsAutoSprintInfo")
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsSneak"),
            options: Tg.yb,
            value: rt.sneakMode,
            onChange: tt => {
              (0, nt.k)({
                sneakMode: tt
              })
            }
          }), (0, mt.jsx)(ug, {
            text: tt("controller:settingsButtons")
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsPromptFamily"),
            options: Tg.mb,
            value: rt.promptFamily,
            onChange: tt => {
              (0, nt.k)({
                promptFamily: tt
              })
            }
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsHideButtonHints"),
            checked: rt.hideButtonHints,
            onClick: tt => {
              (0, nt.k)({
                hideButtonHints: tt
              })
            }
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsVibration"),
            checked: rt.vibration,
            onClick: tt => {
              (0, nt.k)({
                vibration: tt
              }), tt && Ik("preview")
            }
          }), (0, mt.jsx)(Ag, {
            settingKey: "cursorSpeed",
            label: tt("controller:settingsCursorSpeed"),
            range: Tg.D,
            format: Tg.R
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsCursorMagnetism"),
            checked: rt.cursorMagnetism,
            onClick: tt => {
              (0, nt.k)({
                cursorMagnetism: tt
              })
            }
          }), (0, mt.jsx)(sg.c, {
            label: tt("controller:settingsMenuBackToCategories"),
            checked: rt.menuBackToCategories,
            onClick: tt => {
              (0, nt.k)({
                menuBackToCategories: tt
              })
            }
          }), (0, mt.jsx)(SL, {
            layoutSetting: (0, mt.jsxs)(mt.Fragment, {
              children: [dt.d.map((Bt => (0, mt.jsx)(sg.c, {
                label: tt(Tg.cb[Bt]),
                checked: (0, dt.C)(Bt, rt),
                onClick: tt => {
                  kt(!(0, dt.L)(Bt, tt))
                }
              }, Bt))), Bt && (0, mt.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: tt("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, mt.jsx)(Rg, {}), (0, mt.jsx)(ug, {
            text: tt("controller:settingsAlternatives")
          }), (0, mt.jsx)("div", {
            className: "ControllerSettingsHint",
            children: tt("controller:settingsAlternativesHint")
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsMenuNavigation"),
            hint: tt("controller:settingsMenuNavigationHint"),
            options: Tg.lb,
            value: rt.menuNavigation,
            onChange: tt => {
              (0, nt.k)({
                menuNavigation: tt
              })
            }
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsInventoryNavigation"),
            hint: tt("controller:settingsInventoryNavigationHint"),
            options: Tg._,
            value: rt.inventoryNavigation,
            onChange: tt => {
              (0, nt.k)({
                inventoryNavigation: tt
              })
            }
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsQuickChat"),
            hint: tt("controller:settingsQuickChatHint"),
            options: Tg.qb,
            value: rt.quickChat,
            onChange: tt => {
              (0, nt.k)({
                quickChat: tt
              })
            }
          }), (0, mt.jsx)(Jg, {
            label: tt("controller:settingsLeaderboardButton"),
            hint: tt("controller:settingsLeaderboardButtonHint"),
            options: Tg.eb,
            value: rt.leaderboardButton,
            onChange: tt => {
              (0, nt.k)({
                leaderboardButton: tt
              })
            }
          }), (0, mt.jsx)(ug, {
            text: tt("controller:settingsTester")
          }), (0, mt.jsx)(YL, {})]
        })
      }));
    (0, St.b)(kt);
    for (const ML of (0, Nt.l)()) ML.connected ? gt.g.handleConnectionEvent(ML) : gt.g.handleDisconnectionEvent(ML);
    const dL = () => null !== gt.g.getActivePad(),
      xL = () => Ir.getState(),
      nL = () => Ir.isSteppingSlots(),
      UL = (tt, rt) => {
        const Bt = Ak.getFocused();
        Ak.isActive() && Bt && tt.contains(Bt) && Ak.setFocus(rt, {
          scroll: !1
        })
      }
  },
  12499: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      h: () => Dt
    });
    var kt = Bt(1865),
      St = Bt(1859);
    const Nt = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      gt = "28de",
      Lt = new Set(["1205"]),
      Yt = (tt, rt) => {
        const Bt = (0, kt.c)(tt);
        if ((null === Bt || void 0 === Bt ? void 0 : Bt.vendor) === gt) return Lt.has(Bt.product) ? "steamdeck" : "xbox";
        if (Bt && Nt[Bt.vendor]) return Nt[Bt.vendor];
        if ((0, St.b)(tt)) return "nintendo";
        const Yt = `${tt} ${null!==rt&&void 0!==rt?rt:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Yt) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Yt) ? "nintendo" : /steam deck/.test(Yt) ? "steamdeck" : "xbox"
      },
      Dt = tt => {
        var rt;
        return (null === (rt = (0, kt.c)(tt)) || void 0 === rt ? void 0 : rt.vendor) === gt
      }
  },
  12548: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Dt,
      d: () => Lt
    });
    var kt = Bt(12495);
    const St = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Nt = new Set(["capture", "gameplay"]),
      gt = ["Up", "Down", "Left", "Right"],
      Lt = tt => gt.includes(tt),
      Yt = .25;
    const Dt = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(kt.cb).fill(!1), this.previousHeld = new Array(kt.cb).fill(!1), this.consumedButtons = new Array(kt.cb).fill(!1), this.suppressedReleases = new Array(kt.cb).fill(!1), this.wakeOwned = new Array(kt.cb).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, kt.C)()
      }
      register(tt) {
        return this.consumers.has(tt.name) && console.warn(`Controller consumer "${tt.name}" registered twice; the newer one replaces it.`), this.consumers.set(tt.name, tt), () => {
          var rt;
          this.consumers.get(tt.name) === tt && (this.activeName === tt.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (rt = this.peek) || void 0 === rt ? void 0 : rt.over) === tt.name && (this.peek = null), this.consumers.delete(tt.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(tt) {
        return this.held[(0, kt.r)(tt)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(kt.cb).fill(!1), this.previousHeld = new Array(kt.cb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, kt.C)()
      }
      dispatch(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = tt, this.previousHeld = this.held, this.held = (0, kt.v)(tt.values, this.previousHeld);
        for (let Nt = 0; Nt < kt.cb; Nt++) this.suppressedReleases[Nt] = !this.held[Nt] && this.consumedButtons[Nt], this.held[Nt] || (this.consumedButtons[Nt] = !1), this.wakeOwned[Nt] && (this.held[Nt] ? (this.consumedButtons[Nt] = !0, this.wakeOwned[Nt] = !1) : tt.values[Nt] < kt._ && (this.wakeOwned[Nt] = !1));
        Math.hypot(tt.leftStick.x, tt.leftStick.y) < Yt && (this.leftStickConsumed = !1), Math.hypot(tt.rightStick.x, tt.rightStick.y) < Yt && (this.rightStickConsumed = !1);
        const St = this.pickActive();
        if ((null === St || void 0 === St ? void 0 : St.name) !== this.activeName) {
          var gt, Lt, Dt, dt, xt, nt;
          const tt = this.activeName,
            rt = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Bt = null !== (gt = null === St || void 0 === St || null === (Lt = St.peek) || void 0 === Lt ? void 0 : Lt.call(St)) && void 0 !== gt ? gt : null,
            Nt = null === tt && !!Bt && !(null === (Dt = this.consumers.get(Bt.over)) || void 0 === Dt || !Dt.onPeekFrame),
            Yt = Bt && (Bt.over === tt || Nt) ? Bt : null,
            Ut = null !== this.peek && this.peek.over === (null === St || void 0 === St ? void 0 : St.name) ? this.peek : null;
          this.deactivateCurrent(null !== Yt, null !== Ut), this.activeName = null !== (dt = null === St || void 0 === St ? void 0 : St.name) && void 0 !== dt ? dt : null, null === tt || this.handOffPending || this.consumeAllHeld();
          const Mt = null === (xt = null !== Yt && void 0 !== Yt ? Yt : Ut) || void 0 === xt ? void 0 : xt.stick;
          "left" === Mt && rt.left ? this.leftStickConsumed = !1 : "right" === Mt && rt.right && (this.rightStickConsumed = !1), this.peek = Yt, St || null === tt ? St && (null === (nt = this.idleResume) || void 0 === nt ? void 0 : nt.name) === St.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: tt,
            left: rt.left && this.leftStickConsumed,
            right: rt.right && this.rightStickConsumed
          }, St && (this.idleResume = null);
          for (let St = 0; St < kt.cb; St++) this.previousHeld[St] && !this.held[St] && (this.suppressedReleases[St] = !0)
        }
        var Ut, Mt;
        (this.handOffPending = !1, St) && (Bt && !Nt.has(St.name) && this.consumeWakePress(St), St.onFrame(this.buildInput(tt, rt, Bt)), this.peek && (null === (Ut = this.consumers.get(this.peek.over)) || void 0 === Ut || null === (Mt = Ut.onPeekFrame) || void 0 === Mt || Mt.call(Ut, this.buildInput(tt, rt, !1, this.peek.stick))))
      }
      consumeWakePress(tt) {
        for (let St = 0; St < kt.cb; St++) {
          var rt, Bt;
          const Nt = kt.fb[St];
          (null !== (rt = null === (Bt = tt.wakePressActs) || void 0 === Bt ? void 0 : Bt.call(tt, Nt)) && void 0 !== rt ? rt : gt.includes(Nt)) || (this.held[St] ? this.consumedButtons[St] = !0 : this.lastFrame.values[St] >= kt.Y && (this.wakeOwned[St] = !0))
        }
      }
      pickActive() {
        for (const tt of St) {
          const rt = this.consumers.get(tt);
          if (rt && rt.isActive()) return rt
        }
        return null
      }
      deactivateCurrent() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Bt, kt, St, Nt;
        this.activeName && (null === (Bt = this.consumers.get(this.activeName)) || void 0 === Bt || null === (kt = Bt.onDeactivate) || void 0 === kt || kt.call(Bt, tt));
        this.peek && !rt && (null === (St = this.consumers.get(this.peek.over)) || void 0 === St || null === (Nt = St.onDeactivate) || void 0 === Nt || Nt.call(St, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let St = 0; St < kt.cb; St++) this.held[St] && (this.consumedButtons[St] = !0);
        const {
          leftStick: rt,
          rightStick: Bt
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== tt && (this.leftStickConsumed || Math.hypot(rt.x, rt.y) >= Yt), this.rightStickConsumed = "right" !== tt && (this.rightStickConsumed || Math.hypot(Bt.x, Bt.y) >= Yt)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(tt) {
        const rt = (0, kt.r)(tt);
        this.held[rt] && (this.consumedButtons[rt] = !0)
      }
      buildInput(tt, rt, Bt, St) {
        const Nt = this.held,
          gt = this.previousHeld,
          Lt = St ? new Array(kt.cb).fill(!0) : [...this.consumedButtons],
          Yt = St ? Lt : [...this.suppressedReleases],
          Dt = !this.leftStickConsumed && (!St || "left" === St),
          dt = !this.rightStickConsumed && (!St || "right" === St);
        return {
          frame: tt,
          dtMs: rt,
          isHeld: tt => {
            const rt = (0, kt.r)(tt);
            return Nt[rt] && !Lt[rt]
          },
          wasPressed: tt => {
            const rt = (0, kt.r)(tt);
            return Nt[rt] && !gt[rt] && !Lt[rt]
          },
          wasReleased: tt => {
            const rt = (0, kt.r)(tt);
            return !Nt[rt] && gt[rt] && !Yt[rt]
          },
          value: rt => {
            const Bt = (0, kt.r)(rt);
            return Lt[Bt] ? 0 : tt.values[Bt]
          },
          leftStick: Dt ? tt.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: dt ? tt.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Bt
        }
      }
    }
  },
  12525: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => nt.c,
      d: () => nt.e,
      e: () => ct,
      h: () => bt,
      k: () => mt,
      n: () => yt
    });
    var kt = Bt(69),
      St = Bt(1057),
      Nt = Bt(19),
      gt = Bt(1895),
      Lt = Bt(31),
      Yt = Bt(12531),
      Dt = Bt(12495),
      dt = Bt(12523),
      xt = Bt(12490),
      nt = Bt(2564),
      Ut = Bt(12537);
    const Mt = {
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
      it = "controllerSettings",
      Wt = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      ft = ["auto", ...Yt.b],
      Kt = tt => rt => "number" === typeof rt && Number.isFinite(rt) ? (0, Ut.A)(rt, tt) : void 0,
      Zt = tt => "boolean" === typeof tt ? tt : void 0,
      Xt = tt => rt => (0, St.j)(tt, rt) ? rt : void 0,
      Qt = {
        lookSensitivityX: Kt(Ut.ub),
        lookSensitivityY: Kt(Ut.ub),
        aimLookSensitivity: Kt(Ut.m),
        invertLookX: Zt,
        invertLookY: Zt,
        lookCurve: Xt(Dt.W),
        lookDeadzone: Kt(Ut.F),
        moveDeadzone: Kt(Ut.F),
        swapSticks: Zt,
        autoSprint: Zt,
        sneakMode: Xt(["toggle", "hold"]),
        tapHoldTime: Xt(["short", "medium", "long"]),
        attackMode: Xt(["hold", "toggle"]),
        promptFamily: Xt(ft),
        hideButtonHints: Zt,
        vibration: Zt,
        cursorSpeed: Kt(Ut.D),
        cursorMagnetism: Zt,
        buttonRepeat: Xt(Dt.u),
        largePointer: Zt,
        menuBackToCategories: Zt,
        swapConfirmBack: Zt,
        menuNavigation: Xt(["hybrid", "focus", "cursor"]),
        inventoryNavigation: Xt(["hybrid", "slot", "cursor"]),
        quickChat: Xt(["wheel", "off"]),
        leaderboardButton: Xt(["shop", "leaderboard"]),
        gyroAiming: Zt,
        gyroSensitivity: Kt(Ut.X),
        gyroActivation: Xt(["always", "aiming", "button"]),
        gyroButton: Xt(Dt.fb),
        emoteButton: Xt(["tapHold", "wheel"])
      },
      wt = [{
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
      ht = tt => {
        const rt = {};
        if ("object" !== typeof tt || null === tt) return rt;
        for (const [Bt, kt] of Object.entries(tt)) Object.prototype.hasOwnProperty.call(dt.j, Bt) && (0, St.j)(Dt.fb, kt) && (rt[Bt] = kt);
        return rt
      },
      Ot = tt => {
        const rt = {};
        for (const Bt of Object.keys(Mt))("bindings" === Bt ? Object.keys(tt.bindings).length > 0 : tt[Bt] !== Mt[Bt]) && (rt[Bt] = tt[Bt]);
        0 !== Object.keys(rt).length ? Lt.i.setItem(it, rt) : Lt.i.removeItem(it)
      };
    let jt = (() => {
        const tt = Lt.i.getItem(it),
          rt = (tt => {
            const rt = "object" === typeof tt && null !== tt ? tt : {},
              Bt = {
                ...Mt,
                bindings: ht(rt.bindings)
              };
            for (const St of Object.keys(Qt)) {
              const tt = Qt[St](rt[St]);
              void 0 !== tt && (Bt[St] = tt)
            }
            const kt = Object.keys(rt).filter((tt => !!Object.prototype.hasOwnProperty.call(Mt, tt) && ("bindings" === tt ? "object" !== typeof rt.bindings || null === rt.bindings || Object.keys(rt.bindings).length !== Object.keys(Bt.bindings).length : Bt[tt] !== rt[tt])));
            return kt.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${kt.join(", ")}`), Bt
          })(tt);
        return null !== tt && void 0 !== tt && Ot(rt), rt
      })(),
      Pt = {
        ...jt,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const tt = {},
            rt = new URLSearchParams(window.location.search);
          for (const {
              param: Bt,
              key: kt
            }
            of wt) {
            const St = Qt[kt](rt.get(Bt));
            void 0 !== St && (tt[kt] = St)
          }
          return tt
        })()
      };
    const ct = () => Pt,
      bt = () => {
        var tt, rt;
        const Bt = ct().promptFamily;
        return "auto" !== Bt ? Bt : null !== (tt = null === (rt = xt.g.getActivePad()) || void 0 === rt ? void 0 : rt.family) && void 0 !== tt ? tt : "xbox"
      },
      mt = tt => {
        const rt = Pt;
        jt = {
          ...jt,
          ...tt
        }, Ot(jt), Pt = {
          ...Pt,
          ...tt
        }, (tt => {
          Nt.g.Fx(nt.e, Pt), Wt.some((rt => tt[rt] !== Pt[rt])) && Nt.g.Fx(nt.c, Pt)
        })(rt)
      },
      yt = () => {
        const [tt, rt] = (0, kt.useState)(Pt);
        return (0, gt.e)(nt.e, rt), tt
      }
  },
  12987: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    const kt = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      St = tt => kt.has(tt)
  },
  12490: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => xt.b,
      g: () => it
    });
    var kt = Bt(12495),
      St = Bt(12499),
      Nt = Bt(12505),
      gt = Bt(12508),
      Lt = Bt(1848),
      Yt = Bt(1875),
      Dt = Bt(1859),
      dt = Bt(12517),
      xt = Bt(2564);
    const nt = Nt.d.max,
      Ut = tt => {
        const rt = new Array(kt.cb).fill(0);
        for (let Bt = 0; Bt < kt.cb && Bt < tt.buttons.length; Bt++) {
          const St = tt.buttons[Bt];
          rt[Bt] = St.pressed && !(0, kt.T)(Bt) ? Math.max(St.value, kt.D) : St.value
        }
        return rt
      },
      Mt = (tt, rt) => {
        var Bt, kt;
        return {
          x: null !== (Bt = tt.axes[rt]) && void 0 !== Bt ? Bt : 0,
          y: null !== (kt = tt.axes[rt + 1]) && void 0 !== kt ? kt : 0
        }
      };
    const it = new class {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gt.c;
        this.readGamepads = tt, this.requireTrustedPads = rt, this.nativeReader = Bt, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, Lt.e)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = tt => {
          tt.isTrusted && this.trustedIndices.add(tt.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = tt => {
          this.trustedIndices.delete(tt.gamepad.index)
        }, this.kn = tt => {
          if (this.rafId = 0, !this.running) return;
          const rt = 0 === this.lastTimestampMs ? 16 : Math.min(100, tt - this.lastTimestampMs);
          this.lastTimestampMs = tt;
          try {
            this.poll(tt, rt)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.kn))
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
      onFrame(tt) {
        return this.frameListeners.add(tt), () => {
          this.frameListeners.delete(tt)
        }
      }
      onActivePadChanged(tt) {
        return this.connectionListeners.add(tt), () => {
          this.connectionListeners.delete(tt)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(tt) {
        return this.connectedListeners.add(tt), () => {
          this.connectedListeners.delete(tt)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const tt = this.readPads()[this.activeInfo.index],
          rt = tt ? this.readPad(tt) : null;
        return rt && rt.id === this.activeInfo.id ? tt : null
      }
      poll(tt, rt) {
        var Bt, St;
        const gt = this.readPads();
        let Lt = null,
          Yt = !1;
        const Dt = [],
          dt = Math.max(gt.length, this.slots.length);
        for (let Zt = 0; Zt < dt; Zt++) {
          var xt;
          const rt = Zt < gt.length ? gt[Zt] : null,
            Bt = rt ? this.readPad(rt) : null;
          if (!Bt || !Bt.connected || !this.isUsable(Bt)) {
            this.slots[Zt] = null;
            continue
          }
          let St = this.slots[Zt];
          St && St.id === Bt.id || (St = {
            id: Bt.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new Nt.b,
            rightRest: new Nt.b
          }, this.slots[Zt] = St);
          const dt = Mt(Bt, 0),
            it = Mt(Bt, 2),
            Wt = "standard" === Bt.mapping ? 0 : Nt.j,
            ft = null === St.lastPollMs ? 0 : Math.min(Math.max(0, tt - St.lastPollMs), Nt.f);
          St.lastPollMs = tt, St.leftInBandMs = Math.hypot(dt.x, dt.y) < nt ? null === St.leftInBandMs ? 0 : St.leftInBandMs + ft : null, St.rightInBandMs = Math.hypot(it.x, it.y) < nt ? null === St.rightInBandMs ? 0 : St.rightInBandMs + ft : null, !St.leftSettled && null !== St.leftInBandMs && St.leftInBandMs >= Wt && (St.leftSettled = !0), !St.rightSettled && null !== St.rightInBandMs && St.rightInBandMs >= Wt && (St.rightSettled = !0), St.leftRest.observe(dt, tt), St.rightRest.observe(it, tt);
          const Kt = Ut(Bt),
            Xt = (0, kt.v)(Kt, St.held),
            Qt = St.held,
            wt = Xt.map(((tt, rt) => tt && !Qt[rt]));
          St.held = Xt;
          const ht = {
            pad: Bt,
            slot: St,
            values: Kt
          };
          Zt === (null === (xt = this.activeInfo) || void 0 === xt ? void 0 : xt.index) && Bt.id === this.activeInfo.id ? (Lt = ht, Yt = wt.includes(!0)) : wt.includes(!0) && Dt.push({
            polled: ht,
            rose: wt
          })
        }
        const it = this.slots.some((tt => null !== tt));
        if (it !== this.anyPadConnected) {
          this.anyPadConnected = it;
          for (const tt of this.connectedListeners) tt()
        }
        const Wt = null !== (Bt = null === (St = Lt) || void 0 === St ? void 0 : St.slot.held) && void 0 !== Bt ? Bt : [],
          ft = Yt ? void 0 : Dt.find((tt => {
            let {
              rose: rt
            } = tt;
            return rt.some(((tt, rt) => tt && !Wt[rt]))
          }));
        if (ft ? (Lt = ft.polled, this.setActive(ft.polled.pad)) : this.activeInfo && !Lt && this.setActive(null), !Lt || !this.activeInfo) return;
        const Kt = ((tt, rt) => {
          let {
            pad: Bt,
            slot: St,
            values: Nt
          } = tt;
          const gt = (0, kt.C)(rt);
          return gt.values = Nt, St.leftSettled && (gt.leftStick = St.leftRest.apply(Mt(Bt, 0))), St.rightSettled && (gt.rightStick = St.rightRest.apply(Mt(Bt, 2))), gt
        })(Lt, tt);
        for (const kt of this.frameListeners) kt(Kt, rt, this.activeInfo)
      }
      readPad(tt) {
        const rt = this.readSnapshot(tt);
        return rt && (0, Dt.c)(rt) ? (0, dt.b)(rt) : rt
      }
      readSnapshot(tt) {
        if (this.nativeReader) try {
          return this.nativeReader(tt)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, gt.j)(tt)
      }
      isUsable(tt) {
        if ((0, Lt.h)(tt.id)) return !1;
        const rt = !this.requireTrustedPads || this.trustedIndices.has(tt.index);
        return (0, Lt.b)(tt, this.androidChromium) ? rt : (this.warnedNonStandardIds.has(tt.id) || (this.warnedNonStandardIds.add(tt.id), console.warn(`Controller "${tt.id}" has no standard button mapping, so it is ignored.`)), rt && (0, Yt.e)(tt), !1)
      }
      setActive(tt) {
        this.activeInfo = tt ? {
          index: tt.index,
          id: tt.id,
          family: (0, St.e)(tt.id, tt.vendorName)
        } : null;
        for (const rt of this.connectionListeners) rt(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (tt) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", tt)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kn))
      }
    }(gt.f, !0);
    it.listenForConnections()
  },
  12996: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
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
  13128: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      f: () => Lt
    });
    var kt = Bt(19),
      St = Bt(13117);
    let Nt = !1;
    const gt = () => Nt,
      Lt = tt => {
        tt !== Nt && (Nt = tt, kt.g.Fx(St.e, Nt))
      }
  },
  13125: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      e: () => Yt
    });
    var kt = Bt(19),
      St = Bt(13117);
    let Nt = null,
      gt = 0;
    const Lt = () => Nt,
      Yt = tt => {
        null === tt && null === Nt || (Nt = null === tt ? null : {
          id: ++gt,
          holdMs: tt
        }, kt.g.Fx(St.h, Nt))
      }
  },
  13136: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Lt
    });
    var kt = Bt(19),
      St = Bt(13117);
    let Nt = !1;
    const gt = () => Nt,
      Lt = tt => {
        tt !== Nt && (Nt = tt, kt.g.Fx(St.k, Nt))
      }
  },
  13257: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Lt
    });
    var kt = Bt(19),
      St = Bt(13117);
    let Nt = !1;
    const gt = () => Nt,
      Lt = tt => {
        tt !== Nt && (Nt = tt, kt.g.Fx(St.m, Nt))
      }
  },
  13051: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt
    });
    class kt {
      constructor() {
        this.downAtMs = null
      }
      update(tt, rt, Bt, kt) {
        if (tt) return this.downAtMs = Bt, null;
        if (null === this.downAtMs) return null;
        const St = Bt - this.downAtMs >= kt;
        return rt ? St ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, St ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12559: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt,
      f: () => nt,
      j: () => Lt,
      n: () => Zt,
      r: () => Kt
    });
    var kt = Bt(31),
      St = Bt(12531),
      Nt = Bt(12495);
    const gt = (() => {
        try {
          return Bt(12566)
        } catch {
          return null
        }
      })(),
      Lt = [...Nt.fb, "LeftStick", "RightStick"],
      Yt = new Map,
      Dt = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      dt = (new Set(Object.values(Dt)), {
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
      xt = (tt, rt) => {
        var Bt, kt;
        return null !== (Bt = null === (kt = dt[Dt[tt]]) || void 0 === kt ? void 0 : kt[rt]) && void 0 !== Bt ? Bt : 1
      },
      nt = (tt, rt) => {
        const Bt = `./${Dt[tt]}/${rt}.svg`;
        let kt = Yt.get(Bt);
        return void 0 === kt && (kt = gt ? gt(Bt) : "", Yt.set(Bt, kt)), kt
      },
      Ut = new Set,
      Mt = [],
      it = tt => {
        if (!Ut.has(tt)) {
          Ut.add(tt);
          for (const rt of Lt) {
            const Bt = nt(tt, rt);
            if (Bt) {
              const tt = new Image;
              tt.crossOrigin = "anonymous", tt.src = Bt, Mt.push(tt)
            }
          }
        }
      },
      Wt = "controllerGlyphFamily";
    let ft = null;
    const Kt = tt => {
        tt !== ft && (ft = tt, kt.i.setItem(Wt, tt), it(tt))
      },
      Zt = () => {
        const tt = kt.i.getItem(Wt);
        (0, St.c)(tt) && tt !== ft && (ft = tt, it(tt))
      }
  },
  13290: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => ut,
      h: () => Jt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(1895),
      gt = Bt(12521),
      Lt = Bt(12490),
      Yt = Bt(12548),
      Dt = Bt(12525);
    const dt = {
        x: 0,
        y: 0,
        z: 0
      },
      xt = Math.PI / 180,
      nt = tt => Math.hypot(tt.x, tt.y, tt.z),
      Ut = (tt, rt) => ({
        x: tt.x * rt,
        y: tt.y * rt,
        z: tt.z * rt
      }),
      Mt = (tt, rt) => ({
        x: tt.x + rt.x,
        y: tt.y + rt.y,
        z: tt.z + rt.z
      }),
      it = (tt, rt) => ({
        x: tt.x - rt.x,
        y: tt.y - rt.y,
        z: tt.z - rt.z
      }),
      Wt = tt => {
        const rt = nt(tt);
        return 0 === rt ? dt : Ut(tt, 1 / rt)
      },
      ft = tt => ({
        min: {
          ...tt
        },
        max: {
          ...tt
        }
      }),
      Kt = (tt, rt) => ({
        min: {
          x: Math.min(tt.min.x, rt.x),
          y: Math.min(tt.min.y, rt.y),
          z: Math.min(tt.min.z, rt.z)
        },
        max: {
          x: Math.max(tt.max.x, rt.x),
          y: Math.max(tt.max.y, rt.y),
          z: Math.max(tt.max.z, rt.z)
        }
      }),
      Zt = (tt, rt) => tt.max.x - tt.min.x <= rt && tt.max.y - tt.min.y <= rt && tt.max.z - tt.min.z <= rt;
    class Xt {
      constructor() {
        this.bias = dt, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = dt, this.windowSec = 0
      }
      update(tt) {
        const rt = this.gyroRange ? Kt(this.gyroRange, tt.gyro) : ft(tt.gyro),
          Bt = tt.accel ? this.accelRange ? Kt(this.accelRange, tt.accel) : ft(tt.accel) : null;
        if (!Zt(rt, 1) || Bt && !Zt(Bt, .01)) return void this.restartWindow(tt);
        if (this.gyroRange = rt, this.accelRange = Bt, this.sum = Mt(this.sum, Ut(tt.gyro, tt.dtSec)), this.windowSec += tt.dtSec, this.windowSec < 1) return;
        const kt = Ut(this.sum, 1 / this.windowSec);
        if (nt(kt) > 5) return;
        const St = it(kt, this.bias);
        let Nt = 0;
        !this.calibrated || this.windowSec >= 3 ? Nt = 1 : nt(St) <= 1 && (Nt = Math.min(1, tt.dtSec / 1)), this.bias = Mt(this.bias, Ut(St, Nt)), this.calibrated = this.calibrated || Nt > 0
      }
      correct(tt) {
        return it(tt, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = dt, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = dt, this.windowSec = 0
      }
      restartWindow(tt) {
        this.gyroRange = ft(tt.gyro), this.accelRange = tt.accel ? ft(tt.accel) : null, this.sum = dt, this.windowSec = 0
      }
    }
    class Qt {
      constructor() {
        this.down = null
      }
      update(tt, rt, Bt) {
        const kt = Wt(Ut(rt, -1));
        if (!this.down) return this.down = kt, kt;
        const St = Ut(tt, xt * Bt),
          Nt = this.down,
          gt = {
            x: Nt.x - (St.y * Nt.z - St.z * Nt.y),
            y: Nt.y - (St.z * Nt.x - St.x * Nt.z),
            z: Nt.z - (St.x * Nt.y - St.y * Nt.x)
          },
          Lt = 0 === nt(kt) ? 0 : Math.min(1, Bt / .25);
        var Yt, Dt;
        return this.down = Wt((Dt = Lt, Mt(Yt = gt, Ut(it(kt, Yt), Dt)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class wt {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(tt, rt, Bt) {
        const kt = Math.hypot(tt, rt),
          St = Math.max(0, Math.min(1, (kt - 2) / 2)),
          Nt = {
            yaw: tt * (1 - St),
            pitch: rt * (1 - St),
            dtSec: Bt
          };
        for (this.entries.push(Nt), this.windowSec += Bt; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let gt = 0,
          Lt = 0;
        for (const Dt of this.entries) gt += Dt.yaw * Dt.dtSec, Lt += Dt.pitch * Dt.dtSec;
        const Yt = this.windowSec > 0 ? {
          yaw: gt / this.windowSec,
          pitch: Lt / this.windowSec
        } : {
          yaw: Nt.yaw,
          pitch: Nt.pitch
        };
        return {
          yaw: tt * St + Yt.yaw,
          pitch: rt * St + Yt.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class ht {
      constructor() {
        this.calibrator = new Xt, this.gravity = new Qt, this.smoother = new wt
      }
      process(tt, rt, Bt) {
        const kt = Math.max(0, Math.min(.05, rt));
        this.calibrator.update({
          ...tt,
          dtSec: kt
        });
        const St = this.calibrator.correct(tt.gyro);
        let Nt = St.y;
        "player" === Bt && tt.accel && (Nt = ((tt, rt) => {
          const Bt = tt.y * rt.y + tt.z * rt.z;
          return -Math.sign(Bt) * Math.min(1.41 * Math.abs(Bt), Math.hypot(tt.y, tt.z))
        })(St, this.gravity.update(St, tt.accel, kt)));
        const gt = this.smoother.apply(Nt, St.x, kt),
          Lt = ((tt, rt) => {
            const Bt = Math.hypot(tt, rt);
            if (Bt >= 1) return {
              yaw: tt,
              pitch: rt
            };
            const kt = Bt / 1;
            return {
              yaw: tt * kt,
              pitch: rt * kt
            }
          })(gt.yaw, gt.pitch);
        return {
          yawDeg: Lt.yaw * kt,
          pitchDeg: Lt.pitch * kt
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
    const Ot = (tt, rt) => {
      var Bt, kt, St;
      const Nt = rt * xt,
        gt = null !== (Bt = tt.beta) && void 0 !== Bt ? Bt : 0,
        Lt = null !== (kt = tt.gamma) && void 0 !== kt ? kt : 0;
      return {
        x: gt * Math.cos(Nt) - Lt * Math.sin(Nt),
        y: gt * Math.sin(Nt) + Lt * Math.cos(Nt),
        z: null !== (St = tt.alpha) && void 0 !== St ? St : 0
      }
    };
    var jt = Bt(13298);
    class Pt {
      constructor(tt, rt, Bt) {
        this.hid = tt, this.sink = rt, this.onControllersChanged = Bt, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = tt => {
          this.openController(tt.device).catch((tt => {
            console.warn("Could not open motion controller", tt)
          }))
        }, this.onDisconnect = tt => {
          this.opening.has(tt.device) && this.disconnectedWhileOpening.add(tt.device);
          const rt = this.controllers.get(tt.device);
          rt && (this.forget(rt), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const tt = await this.hid.getDevices();
        for (const rt of tt) await this.openController(rt).catch((tt => {
          console.warn("Could not open motion controller", tt)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const tt of [...this.controllers.values()]) this.forget(tt);
        this.onControllersChanged()
      }
      async request() {
        const tt = await this.hid.requestDevice({
          filters: jt.l
        });
        let rt = 0;
        for (const Bt of tt) await this.openController(Bt).catch((tt => {
          console.warn("Could not open motion controller", tt), rt++
        }));
        return rt
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((tt => null !== (0, jt.e)(tt.vendorId, tt.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((tt => tt.kind))
      }
      forget(tt) {
        tt.device.removeEventListener("inputreport", tt.onReport), this.controllers.get(tt.device) === tt && this.controllers.delete(tt.device)
      }
      async openController(tt) {
        const rt = (0, jt.e)(tt.vendorId, tt.productId);
        if (!rt || !this.running || this.controllers.has(tt) || this.opening.has(tt)) return;
        this.opening.add(tt);
        let Bt = !1;
        try {
          tt.opened || await tt.open()
        } finally {
          this.opening.delete(tt), Bt = this.disconnectedWhileOpening.delete(tt)
        }
        if (Bt) return void tt.close().catch((tt => {
          console.debug("Could not close an unplugged motion controller", tt)
        }));
        if (!this.running) return;
        const kt = {
          device: tt,
          kind: rt,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: tt => {
            this.onReport(kt, tt)
          }
        };
        this.controllers.set(tt, kt), tt.addEventListener("inputreport", kt.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(kt)
        } catch (St) {
          console.warn(`Could not turn on motion for ${rt}`, St), this.controllers.get(tt) === kt && (this.forget(kt), this.onControllersChanged())
        }
      }
      async enableMotion(tt) {
        let {
          device: rt,
          kind: Bt
        } = tt;
        if ((0, jt.i)(Bt))
          for (const kt of jt.A[Bt]) await rt.receiveFeatureReport(kt).catch((tt => {
            console.debug(`Motion controller feature report ${kt} unavailable`, tt)
          }));
        else
          for (let kt = 0; kt < 2; kt++)
            for (const {
                subcommand: tt,
                args: Bt
              }
              of jt.D) await rt.sendReport(jt.G, (0, jt.d)(this.switchPacketCounter++, tt, Bt)), await new Promise((tt => {
              setTimeout(tt, 60)
            }))
      }
      onReport(tt, rt) {
        const Bt = (0, jt.s)(tt.kind, rt.reportId, rt.data, tt.device.productId);
        if (!Bt) return;
        const kt = null === tt.lastEventMs ? 0 : (rt.timeStamp - tt.lastEventMs) / 1e3;
        tt.lastEventMs = rt.timeStamp;
        let St = Bt.dtSec;
        if (null !== St && kt > 0 && (St = Math.max(.001, Math.min(.017, kt / Bt.readings.length))), null === St && null !== Bt.sensorClock && (0, jt.i)(tt.kind)) {
          const rt = (0, jt.w)(tt.kind, tt.lastClock, Bt.sensorClock);
          tt.lastClock = Bt.sensorClock, St = 0 === rt ? null : rt
        }
        if (tt.lastReadingMs = rt.timeStamp, this.isPreferred(tt, rt.timeStamp))
          for (const gt of Bt.readings) {
            var Nt;
            this.sink(gt, null !== (Nt = St) && void 0 !== Nt ? Nt : kt, `hid${tt.openedOrder}`)
          }
      }
      isPreferred(tt, rt) {
        const Bt = tt => 1e6 * jt.p[tt.kind] + tt.openedOrder;
        for (const kt of this.controllers.values())
          if (kt !== tt && rt - kt.lastReadingMs < 500 && Bt(kt) < Bt(tt)) return !1;
        return !0
      }
    }
    var ct = Bt(112);
    const bt = () => DeviceMotionEvent,
      mt = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, ct.isMobile)(),
      yt = () => {
        var tt;
        const rt = null === (tt = window.screen.orientation) || void 0 === tt ? void 0 : tt.angle;
        return "number" === typeof rt ? rt : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Ft {
      constructor(tt, rt) {
        this.sink = tt, this.onStateChanged = rt, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((tt => {
            console.warn("Could not enable the motion sensor", tt)
          }))
        }, this.onMotion = tt => {
          const rt = tt.rotationRate;
          if (!rt || null === rt.alpha && null === rt.beta && null === rt.gamma) return;
          const Bt = null === this.lastEventMs ? 0 : (tt.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = tt.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Ot(rt, yt()),
            accel: null
          }, Bt, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof bt().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const tt = bt().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof tt) return void this.listen();
        let rt;
        this.disarmGestureRequest();
        try {
          rt = await tt.call(DeviceMotionEvent)
        } catch (Bt) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Bt
        }
        this.wanted && ("granted" === rt ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(tt) {
        this.state !== tt && (this.state = tt, this.onStateChanged())
      }
    }
    const pt = "controllerGyroStatusChanged",
      st = {
        pC: 0,
        uC: 0
      },
      Ct = tt => {
        var rt, Bt;
        return "undefined" === typeof document || (null === (rt = null === (Bt = document.featurePolicy) || void 0 === Bt ? void 0 : Bt.allowsFeature(tt)) || void 0 === rt || rt)
      };
    class Vt {
      constructor() {
        this.processor = new ht, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = tt => {
          const rt = tt.gyroAiming && Lt.g.hasConnectedPad();
          var Bt, kt;
          rt !== this.phoneRunning && (this.phoneRunning = rt, rt ? null === (Bt = this.phone) || void 0 === Bt || Bt.start() : null === (kt = this.phone) || void 0 === kt || kt.stop());
          if (tt.gyroAiming !== this.running) {
            var St, Nt;
            if (this.running = tt.gyroAiming, this.running) null === (St = this.hid) || void 0 === St || St.start().catch((tt => {
              console.warn("Could not open motion controllers", tt)
            }));
            else null === (Nt = this.hid) || void 0 === Nt || Nt.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          St.g.Fx(pt, this.getStatus())
        };
        const tt = (() => {
            var tt;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (tt = navigator.hid) && void 0 !== tt ? tt : null
          })(),
          rt = Ct("hid");
        this.hidBlocked = null !== tt && !rt, this.hid = tt && rt ? new Pt(tt, ((tt, rt, Bt) => {
          this.lastHidReadingMs = performance.now(), this.feed(tt, rt, "player", Bt)
        }), this.publishStatus) : null;
        const Bt = Ct("accelerometer") && Ct("gyroscope");
        this.phoneBlocked = mt() && !Bt, this.phone = mt() && Bt ? new Ft(((tt, rt, Bt) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(tt, rt, "local", Bt)
        }), this.publishStatus) : null, St.g.subscribe(Dt.d, this.syncWithSettings), Lt.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Dt.e)()), this.publishStatus()
        })), this.syncWithSettings((0, Dt.e)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var tt, rt, Bt, kt;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (tt = null === (rt = this.hid) || void 0 === rt ? void 0 : rt.getConnectedKinds()) && void 0 !== tt ? tt : [],
          phoneMotion: null !== (Bt = null === (kt = this.phone) || void 0 === kt ? void 0 : kt.getState()) && void 0 !== Bt ? Bt : "off",
          padConnected: Lt.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var tt;
        await (null === (tt = this.phone) || void 0 === tt ? void 0 : tt.requestPermission())
      }
      drainLookDelta() {
        const tt = performance.now();
        tt - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = tt;
        const rt = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Bt = (0, Dt.e)();
        return Bt.gyroAiming && (tt => {
          let {
            activation: rt,
            isHeld: Bt,
            useButton: kt,
            gyroButton: St
          } = tt;
          return "always" === rt || Bt("aiming" === rt ? kt : St)
        })({
          activation: Bt.gyroActivation,
          isHeld: tt => Yt.c.isButtonHeld(tt),
          useButton: (0, gt.g)("use"),
          gyroButton: Bt.gyroButton
        }) ? ((tt, rt) => ({
          pC: -tt.yawDeg * rt * xt,
          uC: -tt.pitchDeg * rt * xt
        }))(rt, Bt.gyroSensitivity) : st
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(tt, rt) {
        this.feed(tt, rt, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(tt, rt, Bt, kt) {
        this.source !== kt && (this.processor.reset(), this.source = kt);
        const St = this.processor.process(tt, rt, Bt);
        this.pendingYawDeg += St.yawDeg, this.pendingPitchDeg += St.pitchDeg
      }
    }
    let Tt = null;
    const ut = () => (Tt || (Tt = new Vt), Tt),
      Jt = () => {
        const [tt, rt] = (0, kt.useState)((() => ut().getStatus()));
        return (0, Nt.e)(pt, rt), (0, kt.useEffect)((() => {
          rt(ut().getStatus())
        }), []), tt
      }
  },
  13298: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => ht,
      D: () => wt,
      G: () => Zt,
      d: () => Qt,
      e: () => Yt,
      i: () => kt,
      l: () => Lt,
      n: () => Dt,
      p: () => dt,
      s: () => Kt,
      w: () => Wt
    });
    const kt = tt => "dualShock4" === tt || "dualSense" === tt,
      St = 1356,
      Nt = 1406,
      gt = [{
        vendorId: St,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: St,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: St,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: St,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: St,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Nt,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Nt,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Nt,
        productId: 8199,
        kind: "joyConRight"
      }],
      Lt = gt.map((tt => {
        let {
          vendorId: rt,
          productId: Bt
        } = tt;
        return {
          vendorId: rt,
          productId: Bt
        }
      })),
      Yt = (tt, rt) => {
        var Bt, kt;
        return null !== (Bt = null === (kt = gt.find((Bt => Bt.vendorId === tt && Bt.productId === rt))) || void 0 === kt ? void 0 : kt.kind) && void 0 !== Bt ? Bt : null
      },
      Dt = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      dt = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      xt = 2e3 / 32767,
      nt = 1 / 8192,
      Ut = 936 / 13371,
      Mt = (tt, rt, Bt) => ({
        x: tt.getInt16(rt, !0) * Bt,
        y: tt.getInt16(rt + 2, !0) * Bt,
        z: tt.getInt16(rt + 4, !0) * Bt
      }),
      it = tt => 0 === tt.x && 0 === tt.y && 0 === tt.z,
      Wt = (tt, rt, Bt) => null === rt ? null : "dualShock4" === tt ? 16 * (Bt - rt & 65535) / 3 / 1e6 : (Bt - rt >>> 0) / 3 / 1e6,
      ft = (tt, rt) => "joyConRight" === rt ? {
        x: tt.y,
        y: -tt.z,
        z: -tt.x
      } : {
        x: -tt.y,
        y: tt.z,
        z: -tt.x
      },
      Kt = (tt, rt, Bt, St) => kt(tt) ? ((tt, rt, Bt, kt) => {
        const St = ((tt, rt, Bt) => "dualShock4" === tt ? 1 === rt && Bt >= 63 ? 0 : 17 === rt && Bt >= 65 ? 2 : null : 1 === rt && Bt >= 62 ? 0 : 49 === rt && Bt >= 63 ? 1 : null)(tt, rt, Bt.byteLength);
        if (null === St) return null;
        if (2976 === kt && 1 === rt && 0 !== (4 & Bt.getUint8(30))) return null;
        const Nt = St + ("dualShock4" === tt ? 12 : 15),
          gt = Mt(Bt, Nt, xt),
          Lt = Mt(Bt, Nt + 6, nt);
        return it(gt) && it(Lt) ? null : {
          readings: [{
            gyro: gt,
            accel: Lt
          }],
          dtSec: null,
          sensorClock: "dualShock4" === tt ? Bt.getUint16(St + 9, !0) : Bt.getUint32(St + 27, !0)
        }
      })(tt, rt, Bt, St) : ((tt, rt, Bt) => {
        if (48 !== rt && 49 !== rt || Bt.byteLength < 48) return null;
        const kt = [];
        for (let St = 0; St < 3; St++) {
          const rt = Mt(Bt, 12 + 12 * St, 244e-6),
            Nt = Mt(Bt, 18 + 12 * St, Ut);
          if (it(Nt) && it(rt)) return null;
          kt.push({
            gyro: ft(Nt, tt),
            accel: ft(rt, tt)
          })
        }
        return {
          readings: kt,
          dtSec: .005,
          sensorClock: null
        }
      })(tt, rt, Bt),
      Zt = 1,
      Xt = [0, 1, 64, 64, 0, 1, 64, 64],
      Qt = (tt, rt, Bt) => new Uint8Array([15 & tt, ...Xt, rt, ...Bt]),
      wt = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      ht = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12552: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Vt,
      f: () => lt,
      j: () => wt,
      n: () => Ut.j,
      o: () => Jt,
      r: () => ut,
      v: () => ht,
      w: () => At,
      A: () => Ut.u,
      E: () => Ut.x,
      H: () => ot,
      L: () => Ut.F,
      P: () => Ft
    });
    var kt = Bt(69),
      St = Bt(13),
      Nt = Bt(19),
      gt = Bt(1895),
      Lt = Bt(1582),
      Yt = Bt(12525),
      Dt = Bt(12557),
      dt = Bt(12499),
      xt = Bt(12490),
      nt = Bt(12559),
      Ut = Bt(1825),
      Mt = Bt(12495),
      it = Bt(12987),
      Wt = Bt(6930),
      ft = Bt(811);
    class Kt {
      constructor(tt) {
        this.deps = tt, this.pads = new Map
      }
      observe(tt, rt, Bt) {
        if (!this.deps.touchOnly) return;
        const kt = this.pads.get(rt.id);
        "proven" !== kt && Bt ? (this.pads.set(rt.id, "proven"), void 0 !== kt && this.deps.onReleased(rt, tt, tt.timestampMs - kt)) : void 0 === kt && (this.pads.set(rt.id, tt.timestampMs), this.deps.onHeld(rt, tt)), this.deps.setMayHide("proven" === this.pads.get(rt.id))
      }
    }
    const Zt = tt => tt.values.flatMap(((tt, rt) => tt >= Mt.Y ? [String(rt)] : [])).join(",") || "none",
      Xt = (tt, rt, kt, St, Nt) => {
        const gt = (0, Ut.f)(),
          Lt = document.visibilityState,
          Yt = document.hasFocus(),
          Dt = "held" === tt ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Bt(5939))), Promise.resolve().then((() => Bt(1595))), Promise.resolve().then((() => Bt(855)))]).then((Bt => {
          let [{
            logControllerHudHoldToGtag: dt
          }, {
            logClientLineFromEveryPage: xt
          }, {
            siteUsed: nt
          }] = Bt;
          dt(tt, rt.family, null === Nt ? void 0 : Math.round(Nt / 1e3)), xt(Dt, Qt(rt, kt, St, Nt, gt, Lt, Yt, nt))
        }), (() => {}))
      },
      Qt = (tt, rt, Bt, kt, St, Nt, gt, Lt) => {
        var Yt;
        const Dt = {
          pad_id: tt.id.slice(0, 120),
          pad_family: tt.family,
          pad_mapping: null !== (Yt = null === Bt || void 0 === Bt ? void 0 : Bt.mapping) && void 0 !== Yt ? Yt : "unread",
          pad_axes: Bt ? String(Bt.axes.length) : "unread",
          pad_buttons: Bt ? String(Bt.buttons.length) : "unread",
          pressed: Zt(rt),
          ms_since_touch: null === St ? "none" : String(Math.round(rt.timestampMs - St)),
          visibility: Nt,
          focused: String(gt),
          site: Lt
        };
        return null !== kt && (Dt.held_ms = String(Math.round(kt))), Dt
      };
    const wt = tt => !tt.repeat && !(0, it.d)(tt.key),
      ht = "PadHidesCursor";
    let Ot = !1;
    const jt = tt => {
        tt !== Ot && (Ot = tt, document.documentElement.classList.toggle(ht, tt))
      },
      Pt = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(tt) {
          let rt = !1,
            Bt = !1;
          tt.values.forEach(((tt, kt) => {
            const St = tt >= (this.buttonsDown[kt] ? Mt._ : Mt.Y);
            St && !this.buttonsDown[kt] && (rt = !0, Bt = !0), this.buttonsDown[kt] = St
          }));
          return [tt.leftStick, tt.rightStick].forEach(((tt, kt) => {
            const St = this.stickAnchors[kt];
            Math.hypot(tt.x, tt.y) < (St ? Mt._ : .3) ? this.stickAnchors[kt] = null : (!St || Math.hypot(tt.x - St.x, tt.y - St.y) >= .3) && (this.stickAnchors[kt] = {
              x: tt.x,
              y: tt.y
            }, rt = !0, Bt ||= !St)
          })), rt && (this.lastActivityMs = tt.timestampMs), this.onlyMovedOn = rt && !Bt, rt
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(tt) {
          return !(tt - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((tt => tt)) || this.stickAnchors.some((tt => null !== tt)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((tt => null !== tt))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      ct = (bt = () => xt.g.getActiveGamepad(), new Kt({
        touchOnly: "touchOnly" === (0, ft.b)(),
        setMayHide: Ut.w,
        onHeld: (tt, rt) => {
          Xt("held", tt, rt, bt(), null)
        },
        onReleased: (tt, rt, Bt) => {
          Xt("released", tt, rt, bt(), Bt)
        }
      }));
    var bt;
    let mt = null,
      yt = !1;
    const Ft = () => yt;
    let pt = null,
      st = !1,
      Ct = null;
    const Vt = () => Ct;
    let Tt = !1;
    const ut = (tt, rt) => {
        if (!Pt.observe(tt)) return !1;
        if (ct.observe(tt, rt, Pt.isStickOffRest()), Tt && Pt.wasOnlyMoveOn() && !(0, Ut.j)()) return !1;
        Tt = !1, yt = !1;
        const Bt = !(0, Ut.j)();
        return Bt && (mt = tt, Ct = !Ot && st && pt ? {
          ...pt
        } : null), st = !1, (0, Ut.u)("gamepad"), jt(!0), (0, nt.r)((0, Yt.h)()), Bt
      },
      Jt = tt => !(0, Ut.j)() || tt === mt,
      At = () => {
        Pt.reset()
      },
      qt = () => {
        const tt = St.e.get("activeInputDevice"),
          rt = "gamepad" === tt ? xt.g.getActivePad() : null;
        return {
          device: tt,
          inGame: (0, Lt.D)(),
          padMovesMouse: null !== rt && (0, dt.h)(rt.id)
        }
      },
      zt = tt => {
        document.pointerLockElement ? pt = null : (pt ??= {
          x: 0,
          y: 0
        }, pt.x = tt.clientX, pt.y = tt.clientY)
      },
      lt = () => {
        const tt = new Wt.b,
          rt = rt => {
            tt.reset(), Tt = !1, (0, Ut.u)(rt)
          },
          Bt = tt => {
            if (tt.isTrusted) {
              if (tt instanceof KeyboardEvent) {
                if ((0, Ut.q)(tt), !wt(tt)) return;
                yt = !0
              }
              if (tt instanceof PointerEvent && "touch" === tt.pointerType) return pt = null, void rt("touch");
              tt instanceof PointerEvent && (zt(tt), st = !0), ("pointerdown" !== tt.type || (tt => {
                let {
                  device: rt,
                  inGame: Bt,
                  padMovesMouse: kt
                } = tt;
                return !("gamepad" === rt && kt && Bt)
              })(qt())) && rt("keyboardMouse")
            }
          },
          kt = tt => {
            tt.isTrusted && (pt = null, rt("touch"))
          },
          gt = tt => {
            tt.isTrusted && "touch" !== tt.pointerType && !tt.relatedTarget && (pt = null)
          },
          Lt = Bt => {
            if (!Bt.isTrusted || "touch" === Bt.pointerType) return;
            zt(Bt);
            const kt = Bt.movementX || 0,
              Nt = Bt.movementY || 0;
            if (0 === kt && 0 === Nt) return;
            if (st = !0, jt(!1), "keyboardMouse" === St.e.get("activeInputDevice")) return;
            const gt = Pt.isHolding(Bt.timeStamp),
              Lt = qt(),
              Yt = (tt => {
                let {
                  device: rt,
                  inGame: Bt,
                  padMovesMouse: kt,
                  padHolding: St
                } = tt;
                return ("gamepad" !== rt || !kt) && "keyboardMouse" !== rt && (Bt || !St)
              })({
                ...Lt,
                inGame: Lt.inGame && (0, Dt.g)(),
                padHolding: gt
              });
            Yt && tt.add(kt, Nt, Bt.timeStamp) && (rt("keyboardMouse"), Tt = Pt.isStickOffRest())
          },
          Yt = tt => {
            jt("gamepad" === tt)
          },
          dt = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Bt, dt), window.addEventListener("pointerdown", Bt, dt), window.addEventListener("wheel", Bt, dt), window.addEventListener("touchstart", kt, dt), window.addEventListener("pointermove", Lt, dt), window.addEventListener("pointerout", gt, dt);
        const xt = Nt.g.subscribe("appManagerUpdated|activeInputDevice", Yt);
        return Yt(St.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Bt, dt), window.removeEventListener("pointerdown", Bt, dt), window.removeEventListener("wheel", Bt, dt), window.removeEventListener("touchstart", kt, dt), window.removeEventListener("pointermove", Lt, dt), window.removeEventListener("pointerout", gt, dt), pt = null, Nt.g.unsubscribe(xt), jt(!1)
        }
      },
      ot = () => {
        const [tt, rt] = (0, kt.useState)(Yt.h);
        return (0, gt.e)(Yt.b, (() => {
          rt((0, Yt.h)())
        })), (0, gt.e)(xt.c, (() => {
          rt((0, Yt.h)())
        })), tt
      }
  },
  12531: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      c: () => St
    });
    const kt = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      St = tt => kt.includes(tt)
  },
  13010: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      e: () => kt
    });
    const kt = "controllerOpenKeyboard",
      St = "controllerKeyboardVisible"
  },
  13164: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ft,
      c: () => Qt,
      e: () => Xt,
      i: () => Zt,
      j: () => wt,
      l: () => ht
    });
    var kt = Bt(155),
      St = Bt(69),
      Nt = Bt(1895),
      gt = Bt(1452),
      Lt = Bt(19),
      Yt = Bt(31),
      Dt = Bt(13155);
    const dt = "quickChatPhrases",
      xt = "quickChatCustomPhrasesChanged",
      nt = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Ut = tt => {
        if ("string" !== typeof tt) return null;
        const rt = tt.trim().slice(0, kt.Dc).trim();
        return "" === rt || rt.startsWith("/") ? null : rt
      },
      Mt = tt => {
        const rt = {};
        if (!Array.isArray(tt)) return rt;
        for (const Bt of tt) {
          if (!Array.isArray(Bt)) continue;
          const tt = Dt.f.find((tt => nt[tt] === Bt[0])),
            kt = Ut(Bt[1]);
          void 0 !== tt && null !== kt && (rt[tt] = kt)
        }
        return rt
      };
    let it = Mt(Yt.i.getItem(dt));
    const Wt = () => {
      it = Mt(Yt.i.getItem(dt))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (tt => {
      tt.key !== Yt.i.userKeyToStorageKey(dt) && null !== tt.key || (Wt(), Lt.g.Fx(xt, it))
    }));
    const ft = () => it,
      Kt = tt => {
        it = tt;
        const rt = (tt => Dt.f.flatMap((rt => {
          const Bt = tt[rt];
          return void 0 === Bt ? [] : [
            [nt[rt], Bt]
          ]
        })))(tt);
        0 === rt.length ? Yt.i.removeItem(dt) : Yt.i.setItem(dt, rt), Lt.g.Fx(xt, tt)
      },
      Zt = (tt, rt, Bt) => {
        const kt = Ut(rt),
          St = {
            ...it
          };
        null === kt || kt === Bt ? delete St[tt] : St[tt] = kt, St[tt] !== it[tt] && Kt(St)
      },
      Xt = tt => {
        if (void 0 !== it[tt]) {
          const rt = {
            ...it
          };
          delete rt[tt], Kt(rt)
        }
      },
      Qt = () => {
        Object.keys(it).length > 0 && Kt({})
      },
      wt = () => (0, Nt.g)(xt, it),
      ht = () => {
        const {
          t: tt
        } = (0, gt.B)(), rt = wt();
        return (0, St.useMemo)((() => Dt.f.map((Bt => {
          var kt;
          return null !== (kt = rt[Bt]) && void 0 !== kt ? kt : tt(Bt)
        }))), [tt, rt])
      }
  },
  13155: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt,
      f: () => kt,
      h: () => St
    });
    const kt = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const St = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(tt) {
          return !(tt - this.lastSendMs < 2e3) && (this.lastSendMs = tt, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Nt = (tt, rt, Bt) => {
        if (!tt.startsWith("/")) return [];
        const kt = [];
        for (let St = rt.length - 1; St >= 0 && kt.length < Bt; St--) {
          const Bt = rt[St].trim();
          Bt.startsWith(tt) && Bt !== tt && !kt.includes(Bt) && kt.push(Bt)
        }
        return kt
      }
  },
  12557: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Dt,
      g: () => dt,
      k: () => Yt,
      o: () => Lt
    });
    var kt = Bt(13),
      St = Bt(2127),
      Nt = Bt(7030);
    const gt = new Map,
      Lt = (tt, rt) => (gt.has(tt) && console.warn(`Gameplay blocker "${tt}" registered twice; the newer one replaces it.`), gt.set(tt, rt), () => {
        gt.get(tt) === rt && gt.delete(tt)
      }),
      Yt = () => (0, Nt.f)(document.activeElement),
      Dt = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [rt, Bt] of gt)
          if (!tt.includes(rt) && Bt()) return rt;
        return null
      },
      dt = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === kt.e.get("gameState") && (!(0, St.s)() && (!Yt() && null === Dt(tt)))
      }
  },
  13272: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt
    });
    var kt = Bt(13),
      St = Bt(2991),
      Nt = Bt(1781),
      gt = Bt(1825),
      Lt = Bt(6799);
    const Yt = async () => {
      if ((0, gt.j)()) {
        if (!0 !== await Nt.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== kt.e.get("gameState")) return
      }
      const tt = await (0, Lt.d)();
      "stay" !== tt && "inGame" === kt.e.get("gameState") && ("save" === tt && (0, Lt.i)(), (0, St.h)())
    }
  },
  12495: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Nt,
      D: () => xt,
      G: () => Zt,
      K: () => mt,
      N: () => Xt,
      R: () => ft,
      T: () => Wt,
      W: () => Dt,
      Y: () => nt,
      _: () => Ut,
      cb: () => St,
      d: () => Ft,
      fb: () => kt,
      g: () => bt,
      jb: () => wt,
      k: () => dt,
      lb: () => ct,
      n: () => Yt,
      ob: () => yt,
      qb: () => Qt,
      r: () => Lt,
      u: () => Ot,
      v: () => Kt,
      y: () => ht
    });
    const kt = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      St = kt.length,
      Nt = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(St).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: tt
        }
      },
      gt = Object.fromEntries(kt.map(((tt, rt) => [tt, rt]))),
      Lt = tt => gt[tt],
      Yt = function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const kt = Math.hypot(tt.x, tt.y);
        if (kt <= rt) return {
          x: 0,
          y: 0
        };
        const St = Math.min(1, (kt - rt) / Math.max(1e-4, Bt - rt));
        return {
          x: tt.x / kt * St,
          y: tt.y / kt * St
        }
      },
      Dt = ["exponential", "linear", "boost"],
      dt = (tt, rt) => {
        const Bt = Math.hypot(tt.x, tt.y);
        if (0 === Bt) return {
          x: 0,
          y: 0
        };
        const kt = ((tt, rt) => {
          const Bt = Math.max(0, Math.min(1, tt));
          return "linear" === rt ? Bt : Bt * Bt
        })(Bt, rt);
        return {
          x: tt.x / Bt * kt,
          y: tt.y / Bt * kt
        }
      },
      xt = .5,
      nt = .3,
      Ut = .2,
      Mt = Lt("LT"),
      it = Lt("RT"),
      Wt = tt => tt === Mt || tt === it,
      ft = (tt, rt) => {
        const Bt = Lt(rt);
        return Wt(Bt) ? tt[Bt] > .35 : tt[Bt] >= xt
      },
      Kt = (tt, rt) => tt.map(((tt, Bt) => Wt(Bt) ? rt[Bt] ? tt > .35 : tt >= .55 : tt >= xt)),
      Zt = ["Up", "Down", "Left", "Right"],
      Xt = tt => Zt.includes(tt),
      Qt = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(tt.x, tt.y) < rt ? null : Math.abs(tt.x) > Math.abs(tt.y) ? tt.x > 0 ? "Right" : "Left" : tt.y > 0 ? "Down" : "Up"
      },
      wt = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      ht = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Ot = ["default", "slow", "off"],
      jt = 800,
      Pt = 250,
      ct = (tt, rt) => "off" === rt ? null : "slow" === rt ? {
        initialDelayMs: Math.max(tt.initialDelayMs, jt),
        intervalMs: Math.max(tt.intervalMs, Pt)
      } : tt;
    class bt {
      constructor(tt) {
        this.readTiming = tt, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(tt, rt) {
        return tt ? this.held ? !!(this.timing && rt >= this.nextFireMs) && (this.nextFireMs = rt + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = rt + (null !== (Bt = null === (kt = this.timing) || void 0 === kt ? void 0 : kt.initialDelayMs) && void 0 !== Bt ? Bt : 0), !0) : (this.held = !1, !1);
        var Bt, kt
      }
      reset() {
        this.held = !1
      }
    }
    const mt = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      yt = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Ft {
      constructor(tt) {
        this.timer = tt, this.direction = null
      }
      update(tt, rt) {
        return tt !== this.direction && (this.timer.reset(), this.direction = tt), this.timer.update(null !== tt, rt) ? tt : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13042: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      i: () => Nt
    });
    let kt = -1 / 0;
    const St = () => {
        kt = performance.now()
      },
      Nt = tt => performance.now() - kt < tt
  },
  12990: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => gt,
      f: () => Nt
    });
    var kt = Bt(12525),
      St = Bt(12495);
    const Nt = tt => (0, St.lb)(tt, (0, kt.e)().buttonRepeat),
      gt = tt => new St.g((() => Nt(tt)))
  },
  12540: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      f: () => Nt,
      h: () => Lt
    });
    var kt = Bt(19),
      St = Bt(12525);
    const Nt = (tt, rt) => "OpenShop" === tt ? "shop" === rt : "OpenLobbyLeaderboard" !== tt || "leaderboard" === rt;
    let gt = !1;
    const Lt = tt => {
        tt !== gt && (gt = tt, kt.g.Fx(St.b, (0, St.e)()))
      },
      Yt = () => ((tt, rt) => "shop" === tt && rt ? "shop" : "leaderboard")((0, St.e)().leaderboardButton, gt)
  },
  12537: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => dt,
      Bb: () => Ct,
      D: () => Yt,
      Eb: () => Ot,
      F: () => Lt,
      J: () => Qt,
      M: () => nt,
      P: () => Ut,
      R: () => xt,
      T: () => Xt,
      X: () => Dt,
      _: () => ft,
      c: () => st,
      cb: () => Pt,
      eb: () => Zt,
      g: () => Vt,
      i: () => ct,
      ib: () => it,
      lb: () => Wt,
      m: () => gt,
      mb: () => Mt,
      o: () => jt,
      qb: () => Kt,
      rb: () => yt,
      s: () => ht,
      ub: () => Nt,
      v: () => Ft,
      x: () => pt,
      yb: () => wt
    });
    var kt = Bt(12523),
      St = Bt(12495);
    const Nt = {
        min: 25,
        max: 500,
        step: 5
      },
      gt = {
        min: 25,
        max: 100,
        step: 5
      },
      Lt = {
        min: 0,
        max: .4,
        step: .01
      },
      Yt = {
        min: 25,
        max: 300,
        step: 5
      },
      Dt = {
        min: .5,
        max: 6,
        step: .1
      },
      dt = (tt, rt) => {
        if (!Number.isFinite(tt)) return rt.min;
        const Bt = rt.min + Math.round((tt - rt.min) / rt.step) * rt.step,
          kt = Math.min(rt.max, Math.max(rt.min, Bt));
        return Math.round(1e3 * kt) / 1e3
      },
      xt = tt => `${Math.round(tt)}%`,
      nt = tt => xt(100 * tt),
      Ut = tt => `${tt.toFixed(1)}\xd7`,
      Mt = [{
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
      it = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Wt = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ft = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Kt = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Zt = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      Xt = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Qt = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      wt = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      ht = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Ot = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      jt = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Pt = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      ct = {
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
      bt = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      mt = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      yt = kt.f.map((tt => {
        let {
          group: rt,
          actions: Bt
        } = tt;
        const kt = Bt.map((tt => ({
          kind: "action",
          action: tt
        })));
        return {
          titleKey: bt[rt],
          rows: "gameplay" === rt ? [...mt, ...kt] : kt
        }
      })),
      Ft = St.fb.filter((tt => "Home" !== tt)),
      pt = 1e4;
    class st {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = tt, this.openButton = rt, this.accepts = Bt, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(tt, rt) {
        var Bt;
        this.updateIgnored(tt, rt);
        const kt = rt - (null !== (Bt = this.startMs) && void 0 !== Bt ? Bt : rt) >= 250;
        for (const St of Ft)
          if (St !== this.cancelButton && kt && !this.ignoredUntilMs.has(St) && tt.wasPressed(St) && this.accepts(St)) return {
            kind: "bind",
            button: St
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (tt.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = rt
        }
        return null === this.cancelDownAtMs ? null : tt.isHeld(this.cancelButton) && rt - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : tt.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(tt) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (tt - this.cancelDownAtMs) / 700)
      }
      updateIgnored(tt, rt) {
        if (null === this.startMs) {
          this.startMs = rt;
          for (const rt of Ft) tt.isDown(rt) && this.ignoredUntilMs.set(rt, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, rt + 250)
        }
        for (const [Bt, kt] of this.ignoredUntilMs) {
          const St = tt.isDown(Bt);
          kt === 1 / 0 ? St || Bt !== this.openButton ? St || this.ignoredUntilMs.delete(Bt) : this.ignoredUntilMs.set(Bt, rt + 250) : rt >= kt ? this.ignoredUntilMs.delete(Bt) : St && this.ignoredUntilMs.set(Bt, 1 / 0)
        }
      }
    }
    const Ct = 6e3;
    class Vt {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(tt, rt) {
        let {
          pressed: Bt,
          held: kt
        } = tt;
        if (Bt) {
          const tt = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== tt && rt - tt < 1500 ? [...this.pressesAtMs, rt] : [rt], this.pressesAtMs.length >= 3) return 1
        }
        return kt ? (this.downAtMs ??= rt, Math.min(1, (rt - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13079: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Ut,
      d: () => nt,
      f: () => St.n,
      h: () => St.r,
      i: () => St.v,
      m: () => St.z
    });
    var kt = Bt(3129),
      St = Bt(1559);
    const Nt = tt => {
        const rt = [];
        let Bt = tt;
        for (; Bt && Bt !== document.body;) {
          const tt = getComputedStyle(Bt).zIndex;
          "auto" !== tt && rt.push(Number(tt) || 0), Bt = Bt.parentElement
        }
        return rt.reverse()
      },
      gt = (tt, rt) => {
        const Bt = ((tt, rt) => {
          const Bt = Math.max(tt.length, rt.length);
          for (let Nt = 0; Nt < Bt; Nt++) {
            var kt, St;
            const Bt = (null !== (kt = tt[Nt]) && void 0 !== kt ? kt : 0) - (null !== (St = rt[Nt]) && void 0 !== St ? St : 0);
            if (0 !== Bt) return Bt
          }
          return 0
        })(Nt(tt), Nt(rt));
        if (0 !== Bt) return Bt > 0;
        if (tt.contains(rt)) return !1;
        if (rt.contains(tt)) return !0;
        const kt = tt.compareDocumentPosition(rt);
        return !!(kt & Node.DOCUMENT_POSITION_PRECEDING) || !(kt & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      Lt = (tt, rt) => {
        var Bt;
        return null !== (Bt = gt(tt.root, rt.root)) && void 0 !== Bt ? Bt : tt.order > rt.order
      },
      Yt = (tt, rt) => rt.some((rt => !rt.contains(tt) && !tt.contains(rt) && !0 === gt(rt, tt)));
    let Dt = null,
      dt = null,
      xt = -1;
    const nt = () => {
        var tt;
        const rt = null === (tt = document.timeline) || void 0 === tt ? void 0 : tt.currentTime,
          Bt = "number" === typeof rt ? rt : null;
        if (null !== Bt && Bt === dt && xt === (0, St.d)()) return Dt;
        let Nt = null;
        const gt = [],
          nt = [...document.querySelectorAll("[data-pad-covers]")].filter(kt.t);
        for (const Dt of (0, St.g)()) {
          const tt = Dt.getRoot(),
            rt = !!tt && (0, kt.t)(tt) && !Yt(tt, nt);
          if (Dt.shown && !rt && gt.push(Dt), Dt.shown = rt, !tt || !rt) continue;
          const Bt = {
            layer: Dt,
            root: tt,
            order: Dt.order
          };
          Nt && !Lt(Bt, Nt) || (Nt = Bt)
        }
        Dt = Nt, dt = Bt, xt = (0, St.d)();
        for (const kt of gt)(0, St.k)(kt);
        return Dt
      },
      Ut = () => {
        const tt = nt();
        return !(null === tt || void 0 === tt || !tt.layer.close) && (tt.layer.close(), dt = null, !0)
      }
  },
  13091: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      e: () => St
    });
    var kt = Bt(19);
    const St = "localBlockBroken";

    function Nt() {
      return {
        onPlayerChangeBlock(tt, rt, Bt, Nt, gt, Lt) {
          "Air" === Lt && kt.g.Fx(St)
        }
      }
    }
  },
  13329: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => Yt
    });
    var kt = Bt(13),
      St = Bt(1759),
      Nt = Bt(112);
    const gt = {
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

    function Lt() {
      return (0, Nt.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Yt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, rt) {
        var Bt;
        if (!this.deps.enabled()) return;
        const kt = gt[tt],
          St = null !== rt && void 0 !== rt ? rt : kt.pattern;
        if (null === St) return void console.warn("No vibration pattern for", tt);
        const Nt = this.deps.now();
        Nt - this.lastAnyAt < 40 && kt.priority < this.playingPriority || Nt - (null !== (Bt = this.lastAt.get(tt)) && void 0 !== Bt ? Bt : -1 / 0) < kt.minGapMs || Nt < this.playingUntil && kt.priority < this.playingPriority || (this.lastAt.set(tt, Nt), this.lastAnyAt = Nt, this.playingUntil = Nt + St.reduce(((tt, rt) => tt + rt), 0), this.playingPriority = kt.priority, this.deps.vibrate(St))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Lt() && kt.e.get("isTouchScreen") && kt.e.get("clientEscMenuOptions").vibration && !(0, St.e)()
    })
  },
  13071: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(1512);

    function St(tt, rt) {
      var Bt, St;
      try {
        const Bt = (0, kt.c)();
        if ("function" === typeof Bt) {
          const kt = new Bt(tt, rt);
          if (kt.type === tt) return kt
        }
      } catch {}
      const Nt = document.createEvent("Event");
      return Nt.initEvent(tt, null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.bubbles) && void 0 !== Bt && Bt, null !== (St = null === rt || void 0 === rt ? void 0 : rt.cancelable) && void 0 !== St && St), Nt
    }
  },
  13226: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Nt,
      g: () => St
    });
    let kt = null;

    function St() {
      kt = performance.now()
    }

    function Nt() {
      return kt
    }
  },
  13146: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return !tt.hidden && (rt || !tt.isRewardedAd)
    }

    function St(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function Nt(tt, rt) {
      var Bt;
      if ("dropdown" === (null === (Bt = tt.userInput) || void 0 === Bt ? void 0 : Bt.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const Bt of tt.userInput.dropdownOptions)
          if (St(Bt) === rt) return "object" === typeof Bt ? Bt.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", rt)
      }
      return tt.cost
    }

    function gt(tt, rt, Bt) {
      var kt;
      const St = null !== (kt = Bt.excludedPlayers) && void 0 !== kt ? kt : [rt];
      return tt.filter((tt => !St.includes(tt)))
    }
    Bt.d(rt, {
      b: () => Nt,
      f: () => St,
      i: () => gt,
      j: () => kt
    })
  },
  12566: (tt, rt, Bt) => {
    var kt = {
      "./nintendo/A.svg": 12568,
      "./nintendo/B.svg": 12571,
      "./nintendo/Down.svg": 12575,
      "./nintendo/Home.svg": 12579,
      "./nintendo/LB.svg": 12583,
      "./nintendo/LS.svg": 12586,
      "./nintendo/LT.svg": 12593,
      "./nintendo/Left.svg": 12598,
      "./nintendo/LeftStick.svg": 12606,
      "./nintendo/Menu.svg": 12608,
      "./nintendo/RB.svg": 12615,
      "./nintendo/RS.svg": 12620,
      "./nintendo/RT.svg": 12624,
      "./nintendo/Right.svg": 12627,
      "./nintendo/RightStick.svg": 12634,
      "./nintendo/Up.svg": 12640,
      "./nintendo/View.svg": 12648,
      "./nintendo/X.svg": 12655,
      "./nintendo/Y.svg": 12659,
      "./playstation/A.svg": 12662,
      "./playstation/B.svg": 12666,
      "./playstation/Down.svg": 12675,
      "./playstation/Home.svg": 12681,
      "./playstation/LB.svg": 12684,
      "./playstation/LS.svg": 12686,
      "./playstation/LT.svg": 12690,
      "./playstation/Left.svg": 12692,
      "./playstation/LeftStick.svg": 12700,
      "./playstation/Menu.svg": 12706,
      "./playstation/RB.svg": 12715,
      "./playstation/RS.svg": 12721,
      "./playstation/RT.svg": 12726,
      "./playstation/Right.svg": 12731,
      "./playstation/RightStick.svg": 12739,
      "./playstation/Up.svg": 12741,
      "./playstation/View.svg": 12748,
      "./playstation/X.svg": 12755,
      "./playstation/Y.svg": 12760,
      "./steamdeck/A.svg": 12766,
      "./steamdeck/B.svg": 12771,
      "./steamdeck/Down.svg": 12773,
      "./steamdeck/Home.svg": 12779,
      "./steamdeck/LB.svg": 12788,
      "./steamdeck/LS.svg": 12792,
      "./steamdeck/LT.svg": 12797,
      "./steamdeck/Left.svg": 12803,
      "./steamdeck/LeftStick.svg": 12808,
      "./steamdeck/Menu.svg": 12816,
      "./steamdeck/RB.svg": 12824,
      "./steamdeck/RS.svg": 12832,
      "./steamdeck/RT.svg": 12839,
      "./steamdeck/Right.svg": 12847,
      "./steamdeck/RightStick.svg": 12852,
      "./steamdeck/Up.svg": 12859,
      "./steamdeck/View.svg": 12868,
      "./steamdeck/X.svg": 12877,
      "./steamdeck/Y.svg": 12879,
      "./xbox/A.svg": 12881,
      "./xbox/B.svg": 12885,
      "./xbox/Down.svg": 12889,
      "./xbox/Home.svg": 12894,
      "./xbox/LB.svg": 12900,
      "./xbox/LS.svg": 12903,
      "./xbox/LT.svg": 12911,
      "./xbox/Left.svg": 12916,
      "./xbox/LeftStick.svg": 12922,
      "./xbox/Menu.svg": 12931,
      "./xbox/RB.svg": 12938,
      "./xbox/RS.svg": 12945,
      "./xbox/RT.svg": 12948,
      "./xbox/Right.svg": 12953,
      "./xbox/RightStick.svg": 12956,
      "./xbox/Up.svg": 12963,
      "./xbox/View.svg": 12970,
      "./xbox/X.svg": 12978,
      "./xbox/Y.svg": 12985
    };

    function St(tt) {
      var rt = Nt(tt);
      return Bt(rt)
    }

    function Nt(tt) {
      if (!Bt.o(kt, tt)) {
        var rt = new Error("Cannot find module '" + tt + "'");
        throw rt.code = "MODULE_NOT_FOUND", rt
      }
      return kt[tt]
    }
    St.keys = function() {
      return Object.keys(kt)
    }, St.resolve = Nt, tt.exports = St, St.id = 12566
  },
  12568: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12571: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12575: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12579: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12583: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12586: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12593: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12598: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12606: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12608: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12615: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12620: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12624: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12627: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12634: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12640: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12648: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12655: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12659: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12662: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12666: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12675: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12681: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12684: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12686: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12690: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12692: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12700: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12706: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12715: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12721: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12726: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12731: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12739: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12741: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12748: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12755: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12760: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12766: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12771: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12773: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12779: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12788: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12792: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12797: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12803: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12808: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12816: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12824: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12832: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12839: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12847: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12852: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12859: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12868: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12877: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12879: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12881: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12885: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12889: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12894: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12900: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12903: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12911: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12916: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12922: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12931: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12938: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12945: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12948: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12953: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12956: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12963: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12970: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12978: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12985: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);