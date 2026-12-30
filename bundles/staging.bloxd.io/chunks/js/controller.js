export const id = 37;
export const ids = [37];
export const modules = {
  13143: (DD, ED, aD) => {
    var cD = {
      "./nintendo/A.svg": 13150,
      "./nintendo/B.svg": 13154,
      "./nintendo/Down.svg": 13157,
      "./nintendo/Home.svg": 13165,
      "./nintendo/LB.svg": 13172,
      "./nintendo/LS.svg": 13178,
      "./nintendo/LT.svg": 13182,
      "./nintendo/Left.svg": 13184,
      "./nintendo/LeftStick.svg": 13192,
      "./nintendo/Menu.svg": 13199,
      "./nintendo/RB.svg": 13201,
      "./nintendo/RS.svg": 13206,
      "./nintendo/RT.svg": 13214,
      "./nintendo/Right.svg": 13216,
      "./nintendo/RightStick.svg": 13222,
      "./nintendo/Up.svg": 13227,
      "./nintendo/View.svg": 13229,
      "./nintendo/X.svg": 13237,
      "./nintendo/Y.svg": 13246,
      "./playstation/A.svg": 13248,
      "./playstation/B.svg": 13253,
      "./playstation/Down.svg": 13258,
      "./playstation/Home.svg": 13262,
      "./playstation/LB.svg": 13271,
      "./playstation/LS.svg": 13278,
      "./playstation/LT.svg": 13280,
      "./playstation/Left.svg": 13287,
      "./playstation/LeftStick.svg": 13289,
      "./playstation/Menu.svg": 13297,
      "./playstation/RB.svg": 13303,
      "./playstation/RS.svg": 13307,
      "./playstation/RT.svg": 13312,
      "./playstation/Right.svg": 13321,
      "./playstation/RightStick.svg": 13328,
      "./playstation/Up.svg": 13335,
      "./playstation/View.svg": 13339,
      "./playstation/X.svg": 13348,
      "./playstation/Y.svg": 13351,
      "./steamdeck/A.svg": 13357,
      "./steamdeck/B.svg": 13360,
      "./steamdeck/Down.svg": 13366,
      "./steamdeck/Home.svg": 13372,
      "./steamdeck/LB.svg": 13379,
      "./steamdeck/LS.svg": 13384,
      "./steamdeck/LT.svg": 13391,
      "./steamdeck/Left.svg": 13394,
      "./steamdeck/LeftStick.svg": 13402,
      "./steamdeck/Menu.svg": 13405,
      "./steamdeck/RB.svg": 13409,
      "./steamdeck/RS.svg": 13412,
      "./steamdeck/RT.svg": 13420,
      "./steamdeck/Right.svg": 13427,
      "./steamdeck/RightStick.svg": 13436,
      "./steamdeck/Up.svg": 13445,
      "./steamdeck/View.svg": 13454,
      "./steamdeck/X.svg": 13457,
      "./steamdeck/Y.svg": 13464,
      "./xbox/A.svg": 13468,
      "./xbox/B.svg": 13474,
      "./xbox/Down.svg": 13480,
      "./xbox/Home.svg": 13489,
      "./xbox/LB.svg": 13492,
      "./xbox/LS.svg": 13495,
      "./xbox/LT.svg": 13498,
      "./xbox/Left.svg": 13502,
      "./xbox/LeftStick.svg": 13506,
      "./xbox/Menu.svg": 13513,
      "./xbox/RB.svg": 13519,
      "./xbox/RS.svg": 13521,
      "./xbox/RT.svg": 13529,
      "./xbox/Right.svg": 13532,
      "./xbox/RightStick.svg": 13539,
      "./xbox/Up.svg": 13543,
      "./xbox/View.svg": 13551,
      "./xbox/X.svg": 13554,
      "./xbox/Y.svg": 13557
    };

    function mD(DD) {
      var ED = kD(DD);
      return aD(ED)
    }

    function kD(DD) {
      if (!aD.o(cD, DD)) {
        var ED = new Error("Cannot find module '" + DD + "'");
        throw ED.code = "MODULE_NOT_FOUND", ED
      }
      return cD[DD]
    }
    mD.keys = function() {
      return Object.keys(cD)
    }, mD.resolve = kD, DD.exports = mD, mD.id = 13143
  },
  11187: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      i: () => uD
    });
    var cD = aD(70);
    const mD = "data-tab-swipe-ignore",
      kD = {
        [mD]: ""
      },
      TD = 60,
      vD = 2.5,
      nD = 700,
      sD = 24,
      ID = `input, textarea, select, [contenteditable], [${mD}]`;

    function uD(DD, ED, aD) {
      const mD = (0, cD.useRef)(aD);
      mD.current = aD, (0, cD.useEffect)((() => {
        const aD = DD.current;
        if (!ED || null === aD) return;
        let cD = null;
        const kD = DD => {
            cD = null;
            const ED = DD.touches[0];
            1 !== DD.touches.length || !(DD.target instanceof Element) || ED.clientX < sD || ED.clientX > window.innerWidth - sD || null !== DD.target.closest(ID) || (cD = {
              x: ED.clientX,
              y: ED.clientY,
              time: DD.timeStamp,
              target: DD.target
            })
          },
          uD = DD => {
            const ED = cD;
            if (cD = null, null === ED || DD.touches.length > 0 || DD.timeStamp - ED.time > nD) return;
            const kD = DD.changedTouches[0],
              sD = kD.clientX - ED.x,
              ID = kD.clientY - ED.y;
            Math.abs(sD) >= TD && Math.abs(sD) >= vD * Math.abs(ID) && ! function(DD, ED) {
              for (let aD = DD; null !== aD && aD !== ED; aD = aD.parentElement)
                if (aD.scrollWidth > aD.clientWidth + 1) {
                  const DD = getComputedStyle(aD).overflowX;
                  if ("auto" === DD || "scroll" === DD) return !0
                } return !1
            }(ED.target, aD) && mD.current(sD < 0 ? 1 : -1)
          },
          yD = () => {
            cD = null
          };
        return aD.addEventListener("touchstart", kD, {
          passive: !0
        }), aD.addEventListener("touchend", uD, {
          passive: !0
        }), aD.addEventListener("touchcancel", yD, {
          passive: !0
        }), () => {
          aD.removeEventListener("touchstart", kD), aD.removeEventListener("touchend", uD), aD.removeEventListener("touchcancel", yD)
        }
      }), [DD, ED])
    }
  },
  13624: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      c: () => ID,
      e: () => TD,
      i: () => nD,
      k: () => sD,
      m: () => uD
    });
    var cD = aD(28),
      mD = aD(2797);

    function kD() {
      var DD, ED;
      return null !== (DD = null === (ED = mD.e.get("_spectatorHud")) || void 0 === ED ? void 0 : ED.watchingId) && void 0 !== DD ? DD : null
    }

    function TD() {
      return null !== kD()
    }

    function vD() {
      var DD;
      return null !== (null !== (DD = mD.e.get("_spectatorHud")) && void 0 !== DD ? DD : null)
    }

    function nD(DD) {
      return function() {
        TD() || DD(...arguments)
      }
    }

    function sD(DD) {
      const ED = nD(DD),
        aD = [(0, cD.m)("yourAttackHit", ED), (0, cD.m)("damagedByOtherPlayer", ED), (0, cD.m)("localGunHitmarker", DD)];
      return () => {
        for (const DD of aD) DD()
      }
    }

    function ID(DD, ED) {
      if (null === DD || void 0 === DD) return !1;
      const aD = kD();
      return null === aD ? ED(DD) : `${DD}` === `${aD}`
    }

    function uD(DD) {
      let ED = kD();
      return mD.e.subscribe("_spectatorHud", (() => {
        const aD = kD();
        aD !== ED && (ED = aD, DD(aD))
      }))
    }
  },
  13102: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => CD,
      e: () => TD,
      f: () => mD,
      h: () => kD,
      i: () => yD,
      m: () => uD,
      q: () => sD,
      r: () => vD,
      t: () => cD,
      x: () => SD
    });
    const cD = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      mD = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: cD
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      kD = {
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
      TD = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      vD = DD => {
        var ED;
        return null !== (ED = TD.find((ED => ED.includes(DD)))) && void 0 !== ED ? ED : [DD]
      },
      nD = Object.fromEntries(mD.flatMap((DD => {
        let {
          group: ED,
          actions: aD
        } = DD;
        return aD.map((DD => [DD, ED]))
      }))),
      sD = DD => nD[DD],
      ID = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      uD = DD => {
        var ED;
        return [sD(DD), ...null !== (ED = ID[DD]) && void 0 !== ED ? ED : []]
      },
      yD = new Set(["menu", "inventory", "keyboard"]),
      SD = {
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
      CD = new Set(["forward", "backward", "left", "right"])
  },
  13099: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => bD,
      F: () => GD,
      J: () => ID,
      K: () => ND,
      M: () => HD,
      b: () => eD,
      c: () => wD,
      g: () => yD,
      k: () => SD,
      l: () => rD,
      n: () => KD,
      p: () => tD,
      s: () => WD,
      v: () => QD,
      x: () => PD
    });
    var cD = aD(13102),
      mD = aD(13107),
      kD = aD(13060),
      TD = aD(13122);
    const vD = DD => {
        var ED, aD;
        return null !== (ED = null === (aD = cD.e.find((ED => {
          let [aD] = ED;
          return aD === DD
        }))) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : DD
      },
      nD = (DD, ED) => {
        var aD;
        const mD = vD(ED);
        return null !== (aD = DD[mD]) && void 0 !== aD ? aD : cD.h[mD]
      },
      sD = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((DD => {
        let [ED, aD] = DD;
        return [
          [ED, aD],
          [aD, ED]
        ]
      }))),
      ID = (DD, ED) => null !== DD && void 0 !== DD ? DD : "nintendo" === ED,
      uD = DD => ID((0, mD.h)().swapConfirmBack, (0, mD.k)()) && sD.get(DD) || DD,
      yD = DD => nD((0, mD.h)().bindings, uD(DD)),
      SD = DD => cD.h[vD(uD(DD))],
      CD = Object.keys(cD.h),
      FD = DD => "gameplay" === (0, cD.q)(DD) ? ["gameplay"] : (0, cD.m)(DD),
      jD = (DD, ED) => {
        const aD = FD(ED);
        return FD(DD).some((DD => aD.includes(DD)))
      },
      VD = (DD, ED, aD) => {
        const mD = nD(DD, ED),
          TD = new Set((0, cD.r)(ED)),
          sD = [...TD];
        for (let cD = sD.pop(); cD; cD = sD.pop())
          for (const ED of CD) {
            const kD = nD(DD, ED);
            TD.has(ED) || kD !== aD && kD !== mD || !jD(cD, ED) || (TD.add(ED), sD.push(ED))
          }
        const ID = {
          ...DD
        };
        for (const uD of TD) {
          const ED = nD(DD, uD) === mD ? aD : mD,
            TD = (0, cD.m)(uD).some((DD => cD.i.has(DD)));
          if ((0, kD.H)(ED) && TD) return null;
          ID[vD(uD)] = ED
        }
        for (const kD of Object.keys(ID)) ID[kD] === cD.h[kD] && delete ID[kD];
        return ID
      },
      eD = (DD, ED) => null !== VD((0, mD.h)().bindings, uD(DD), ED),
      bD = (DD, ED) => {
        if (yD(DD) === ED) return !0;
        const aD = VD((0, mD.h)().bindings, uD(DD), ED);
        return !!aD && ((0, mD.l)({
          bindings: aD
        }), !0)
      },
      WD = (DD, ED) => {
        const aD = (0, cD.r)(ED);
        return CD.filter((ED => vD(ED) === ED && !aD.includes(ED) && nD(DD, uD(ED)) !== yD(ED)))
      },
      wD = ["southpaw", "triggersSwapped"],
      MD = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      AD = DD => Object.keys(MD[DD]),
      PD = (DD, ED) => "southpaw" === DD ? ED.swapSticks : AD(DD).every((aD => nD(ED.bindings, aD) === MD[DD][aD])),
      ND = (DD, ED) => {
        const aD = (0, mD.h)();
        let kD = aD.bindings;
        for (const mD of AD(DD)) {
          const aD = ED ? MD[DD][mD] : cD.h[mD];
          if (kD = VD(kD, mD, aD), !kD) return !1
        }
        return (0, mD.l)({
          swapSticks: "southpaw" === DD ? ED : aD.swapSticks,
          bindings: kD
        }), !0
      },
      GD = () => {
        (0, mD.l)({
          swapSticks: !1,
          bindings: {}
        })
      },
      tD = () => (0, mD.h)().swapSticks ? "RightStick" : "LeftStick",
      KD = () => (0, mD.h)().swapSticks ? "LeftStick" : "RightStick",
      HD = DD => (0, mD.h)().swapSticks && (0, kD.H)(DD),
      QD = DD => HD(DD) ? tD() : KD(),
      rD = DD => {
        if (cD.B.has(DD)) return tD();
        const ED = cD.x[DD];
        return ED && ("leaderboard" !== ED || (0, TD.f)(DD, (0, TD.d)())) ? yD(ED) : null
      }
  },
  13053: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ControllerCategory: () => yv,
      ControllerGlyph: () => ym,
      ControllerRoot: () => IT,
      PadLobbyShortcuts: () => KT,
      PadSneakChip: () => VT,
      PadTooltip: () => bT,
      attachPressToContinue: () => XT,
      getBoundButton: () => ID.g,
      getControllerSettings: () => yD.h,
      getGlyphForNoaAction: () => ID.l,
      getInventoryCursorState: () => Cv,
      getMenuShortcutButton: () => ia,
      getPadGlyphIconName: () => CT,
      getPadGlyphIconUrl: () => FT,
      getPadRepeatTiming: () => FD.e,
      handOverPadFocus: () => jv,
      hasActivePad: () => Sv,
      isPadSteppingSlots: () => Fv
    });
    const cD = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var mD = aD(1522),
      kD = aD(1953),
      TD = aD(13055),
      vD = aD(85),
      nD = aD(25),
      sD = aD(28),
      ID = aD(13099),
      uD = aD(13125),
      yD = aD(13107),
      SD = aD(13127),
      CD = aD(13060),
      FD = aD(13562),
      jD = aD(13566),
      VD = aD(2345);
    const eD = (DD, ED, aD) => Math.max(ED, Math.min(aD, DD)),
      bD = DD => Math.min(DD.width, DD.height) / 720,
      WD = DD => Math.max(.15, DD);
    class wD {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(DD, ED) {
        const aD = Math.hypot(DD.x, DD.y) >= (DD => Math.max(.3, DD))(ED);
        return this.locked ? (this.locked = aD, !1) : aD
      }
    }
    const MD = (DD, ED) => {
        const aD = eD(ED.dtMs, 0, 100),
          cD = aD / 1e3,
          mD = bD(ED.viewport) * (ED.cursorSpeedPercent / 100),
          kD = (0, CD.m)(ED.stick, WD(ED.moveDeadzone)),
          TD = Math.hypot(kD.x, kD.y),
          vD = ((DD, ED, aD) => {
            if (ED < .3) return 0;
            const cD = aD / 350;
            return ED >= .85 ? Math.min(1, DD + cD) : Math.max(0, DD - cD)
          })(DD.speedRamp, TD, aD);
        let nD = DD.x,
          sD = DD.y;
        if (TD > 0) {
          const DD = .45 + .55 * vD,
            aD = ED.context.overInteractive ? .45 : 1,
            ID = 1400 * (DD => {
              const ED = eD(DD, 0, 1);
              return .3 * ED + .7 * ED * ED
            })(TD) * mD * DD * aD;
          nD += kD.x / TD * ID * cD, sD += kD.y / TD * ID * cD
        }
        const ID = Math.hypot(ED.dpad.x, ED.dpad.y);
        if (ID > 0) {
          const DD = 500 * mD;
          nD += ED.dpad.x / ID * DD * cD, sD += ED.dpad.y / ID * DD * cD
        }
        const uD = ED.context.magnetTarget;
        if (uD && TD < .3 && 0 === ID) {
          const DD = ((DD, ED, aD, cD, mD) => {
            const kD = ED.x - DD.x,
              TD = ED.y - DD.y,
              vD = Math.hypot(kD, TD);
            if (0 === vD) return {
              x: 0,
              y: 0
            };
            const nD = Math.min(vD, mD * (1 - cD / .3));
            let sD = kD / vD * nD,
              ID = TD / vD * nD;
            if (cD > 0) {
              const DD = aD.x / cD,
                ED = aD.y / cD,
                mD = sD * DD + ID * ED;
              mD < 0 && (sD -= mD * DD, ID -= mD * ED)
            }
            return {
              x: sD,
              y: ID
            }
          })({
            x: nD,
            y: sD
          }, uD, kD, TD, 120 * bD(ED.viewport) * cD);
          nD += DD.x, sD += DD.y
        }
        return {
          x: eD(nD, 0, Math.max(0, ED.viewport.width - 1)),
          y: eD(sD, 0, Math.max(0, ED.viewport.height - 1)),
          speedRamp: vD
        }
      },
      AD = DD => {
        const ED = (0, CD.m)(DD, .2);
        return 0 !== ED.x || 0 !== ED.y
      },
      PD = (DD, ED) => {
        const aD = (0, CD.m)(DD, .2),
          cD = Math.hypot(aD.x, aD.y);
        if (0 === cD) return {
          x: 0,
          y: 0
        };
        const mD = cD * cD * 1600,
          kD = eD(ED, 0, 100) / 1e3;
        return {
          x: aD.x / cD * mD * kD,
          y: aD.y / cD * mD * kD
        }
      };
    var ND = aD(6072),
      GD = aD(70),
      tD = aD(1399),
      KD = aD.n(tD),
      HD = aD(1435);
    let QD = 0,
      rD = !1;
    class qD {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(DD) {
        this.element = DD, this.shownKey = "", this.gap = null
      }
      show(DD) {
        const ED = this.element;
        if (!ED) return;
        const aD = DD ? this.keepOnScreen(ED, DD) : null,
          cD = aD ? `${aD.left},${aD.top},${aD.width},${aD.height}` : "";
        if (cD === this.shownKey) return;
        const mD = "" === this.shownKey;
        this.shownKey = cD, ED.classList.toggle("Visible", null !== aD), aD && (ED.classList.toggle("Snap", mD), ED.style.width = `${aD.width}px`, ED.style.height = `${aD.height}px`, ED.style.transform = `translate(${aD.left}px, ${aD.top}px)`, mD && (ED.offsetWidth, ED.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(DD, ED) {
        var aD;
        const cD = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!rD){rD=!0;const DD=document.createElement("div");DD.setAttribute("aria-hidden","true"),DD.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(DD),new ResizeObserver((()=>{QD++})).observe(DD)}return String(QD)})()}`;
        (null === (aD = this.gap) || void 0 === aD ? void 0 : aD.key) !== cD && (this.gap = {
          px: parseFloat(getComputedStyle(DD).paddingLeft) || 0,
          key: cD
        });
        const mD = this.gap.px + 2,
          kD = Math.max(ED.left, mD),
          TD = Math.max(ED.top, mD),
          vD = Math.min(ED.left + ED.width, window.innerWidth - mD),
          nD = Math.min(ED.top + ED.height, window.innerHeight - mD);
        return vD <= kD || nD <= TD ? ED : {
          left: kD,
          top: TD,
          width: vD - kD,
          height: nD - TD
        }
      }
    }
    const BD = DD => {
      let {
        placer: ED,
        className: aD
      } = DD;
      const cD = (0, GD.useCallback)((DD => {
        ED.setElement(DD)
      }), [ED]);
      return (0, HD.jsx)("div", {
        ref: cD,
        className: KD()("PadReticle", aD),
        "aria-hidden": !0
      })
    };
    var JD = aD(13570);
    const RD = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const XD = new class {
      constructor() {
        this.state = RD, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(DD) {
        if (ED = this.state, aD = DD, (ED.visible || aD.visible) && (ED.visible !== aD.visible || ED.x !== aD.x || ED.y !== aD.y || ED.pressed !== aD.pressed)) {
          var ED, aD;
          this.state = DD;
          for (const ED of this.listeners) ED(DD)
        }
      }
      hide() {
        this.set(RD)
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    };
    var oD = aD(13579);
    const LD = (DD, ED) => {
        let {
          kind: aD,
          holding: cD,
          hasPress: mD,
          hasBack: kD,
          slotHasItem: TD
        } = ED;
        switch (DD) {
          case "primary":
            return "slot" === aD ? "slotPrimary" : "recipe" === aD || "button" === aD ? mD ? "pressPrimary" : "click" : "textField" === aD ? "openKeyboard" : null;
          case "secondary":
            return "slot" === aD ? "slotSecondary" : "button" !== aD && "recipe" !== aD || !mD ? null : "pressSecondary";
          case "quickMove":
            return "slot" === aD && TD ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === aD && TD && !cD ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return cD ? "cancel" : kD ? "pressBack" : "close"
        }
      },
      xD = DD => {
        const ED = [];
        if (DD.hotbarPicking) return ED.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), ED.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), ED;
        if (DD.holding) "slot" === DD.kind ? (ED.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), ED.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === DD.kind && ED.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), ED.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), ED.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), DD.openButtonCloses && ED.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var aD;
          "slot" === DD.kind && DD.slotHasItem ? (ED.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), ED.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), ED.push({
            actions: ["inventoryQuickMove"],
            labelKey: DD.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), ED.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), ED.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== DD.kind && "recipe" !== DD.kind || !DD.pressHints ? "button" === DD.kind || "recipe" === DD.kind ? ED.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === DD.kind && ED.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (DD.pressHints.primary && ED.push({
            actions: ["inventoryPrimary"],
            labelKey: DD.pressHints.primary
          }), DD.pressHints.secondary && ED.push({
            actions: ["inventorySecondary"],
            labelKey: DD.pressHints.secondary
          }));
          const cD = null === (aD = DD.pressHints) || void 0 === aD ? void 0 : aD.back;
          cD && ED.push({
            actions: ["inventoryClose"],
            labelKey: cD
          });
          const mD = [];
          DD.openButtonCloses && mD.push("inventory"), cD || mD.push("inventoryClose"), mD.length > 0 && ED.push({
            actions: mD,
            labelKey: "inventoryClose"
          })
        }
        return ED.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), DD.hasCategories ? ED.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : DD.hasList && ED.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), ED
      };
    var iD = aD(13581),
      zD = aD(3333);
    class fD {
      constructor(DD) {
        this.probes = DD, this.byContainer = new Map, this.byParent = new Map
      }
      find(DD, ED) {
        const aD = (0, ND.k)(DD, "y", ED);
        if (!aD) return null;
        let cD = this.byContainer.get(aD);
        return cD || (this.probes.push({
          element: aD,
          rect: UD(aD.getBoundingClientRect())
        }), cD = {
          container: aD,
          box: (0, ND.m)(aD),
          group: YD(aD)
        }, this.byContainer.set(aD, cD)), cD
      }
      findForParent(DD, ED) {
        let aD = this.byParent.get(DD);
        return void 0 === aD && (aD = this.find(DD, ED), this.byParent.set(DD, aD)), aD
      }
    }
    const lD = new WeakMap;
    let hD = 0;
    const YD = DD => {
        let ED = lD.get(DD);
        return ED || (ED = "el:" + hD++, lD.set(DD, ED)), ED
      },
      UD = DD => ({
        left: DD.left,
        top: DD.top,
        width: DD.width,
        height: DD.height
      }),
      pD = DD => DD.width > 0 && DD.height > 0,
      gD = (DD, ED) => pD(DD) && DD.left + DD.width > 0 && DD.top + DD.height > 0 && DD.left < ED.width && DD.top < ED.height,
      ZD = (DD, ED, aD) => {
        const cD = DD.top + DD.height / 2;
        return gD(DD, ED) && (!aD || cD >= aD.top && cD <= aD.bottom)
      },
      OD = DD => ({
        x: DD.left + DD.width / 2,
        y: DD.top + DD.height / 2
      }),
      dD = (DD, ED, aD) => DD < 0 ? aD >= 0 ? 0 : ED - 1 : ((DD + aD) % ED + ED) % ED,
      DE = DD => "Left" === DD || "Right" === DD,
      EE = (DD, ED, aD) => {
        const cD = DE(aD),
          mD = cD ? DD.top : DD.left,
          kD = cD ? DD.height : DD.width,
          TD = cD ? ED.top : ED.left,
          vD = cD ? ED.height : ED.width,
          nD = Math.max(0, Math.max(TD - (mD + kD), mD - (TD + vD)));
        return kD > 1.5 * vD ? {
          gap: nD,
          offset: Math.max(0, TD - mD) + .1 * Math.max(0, mD - TD)
        } : {
          gap: nD,
          offset: Math.abs(TD + vD / 2 - (mD + kD / 2))
        }
      },
      aE = (DD, ED, aD) => {
        const cD = ((DD, ED, aD) => {
          const cD = OD(DD),
            mD = OD(ED),
            kD = DE(aD) ? Math.min(DD.width, ED.width) / 4 : Math.min(DD.height, ED.height) / 4;
          switch (aD) {
            case "Right":
              return mD.x - cD.x >= kD ? Math.max(0, ED.left - (DD.left + DD.width)) : null;
            case "Left":
              return cD.x - mD.x >= kD ? Math.max(0, DD.left - (ED.left + ED.width)) : null;
            case "Down":
              return mD.y - cD.y >= kD ? Math.max(0, ED.top - (DD.top + DD.height)) : null;
            case "Up":
              return cD.y - mD.y >= kD ? Math.max(0, DD.top - (ED.top + ED.height)) : null
          }
        })(DD, ED, aD);
        if (null === cD) return null;
        const mD = EE(DD, ED, aD);
        return cD + 3 * mD.gap + .5 * mD.offset
      },
      cE = (DD, ED) => ED.visible || null !== ED.scrollGroup && ED.scrollGroup === DD.scrollGroup,
      mE = (DD, ED, aD, cD) => {
        let mD = null,
          kD = 1 / 0;
        for (const TD of ED) {
          if (TD.key === DD.key || !cE(DD, TD) || !cD(TD)) continue;
          const ED = aE(DD.rect, TD.rect, aD);
          null !== ED && ED < kD && (mD = TD, kD = ED)
        }
        return mD
      },
      kE = (DD, ED, aD) => {
        const cD = mE(DD, ED, aD, (() => !0));
        if (!cD || DE(aD) || null === DD.scrollGroup || cD.scrollGroup === DD.scrollGroup) return cD;
        const mD = mE(DD, ED, aD, (ED => 0 === EE(DD.rect, ED.rect, aD).gap));
        return null !== mD && void 0 !== mD ? mD : cD
      },
      TE = (DD, ED, aD) => {
        let cD = null,
          mD = 1 / 0;
        for (const kD of ED) {
          if (!kD.visible || aD && !aD(kD)) continue;
          const ED = OD(kD.rect),
            TD = Math.hypot(ED.x - DD.x, ED.y - DD.y);
          TD < mD && (cD = kD, mD = TD)
        }
        return cD
      },
      vE = DD => {
        const {
          rect: ED,
          clip: aD
        } = DD;
        if (!aD) return ED;
        const cD = Math.max(ED.left, aD.left),
          mD = Math.max(ED.top, aD.top);
        return {
          left: cD,
          top: mD,
          width: Math.min(ED.left + ED.width, aD.left + aD.width) - cD,
          height: Math.min(ED.top + ED.height, aD.top + aD.height) - mD
        }
      },
      nE = (DD, ED) => ED.x >= DD.left && ED.x < DD.left + DD.width && ED.y >= DD.top && ED.y < DD.top + DD.height,
      sE = (DD, ED) => {
        let aD = null,
          cD = 1 / 0;
        for (const mD of ED) {
          const ED = vE(mD);
          (mD.visible || mD.clip) && nE(ED, DD) && (ED.width * ED.height < cD && (aD = mD, cD = ED.width * ED.height))
        }
        return aD
      },
      IE = DD => {
        let ED = null;
        for (const aD of DD) {
          if (!aD.visible) continue;
          if (!ED) {
            ED = aD;
            continue
          }
          const DD = Math.min(ED.rect.height, aD.rect.height) / 2,
            cD = aD.rect.top - ED.rect.top;
          (cD < -DD || Math.abs(cD) <= DD && aD.rect.left < ED.rect.left) && (ED = aD)
        }
        return ED
      },
      uE = (DD, ED, aD, cD, mD) => {
        const kD = mD % ED,
          TD = Math.floor(mD / ED);
        return {
          left: DD.left + kD * aD,
          top: DD.top + TD * cD,
          width: DD.width,
          height: DD.height
        }
      },
      yE = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      SE = ".LazyLoadedItemWrapper",
      CE = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      FE = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      jE = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      VE = DD => DD.hasAttribute("data-inven-idx") ? "slot" : DD.hasAttribute("data-recipe-key") ? "recipe" : DD.hasAttribute("data-craft-ingredient") || (0, zD.y)(DD) ? "info" : (0, JD.K)(DD) ? "textField" : "button",
      eE = (DD, ED) => "slot" === ED ? Number(DD.getAttribute("data-inven-idx")) : null,
      bE = DD => DD.matches(SE) ? DD.querySelector(CE) : DD,
      WE = DD => {
        var ED, aD;
        return {
          element: DD,
          recipe: null !== (ED = DD && (null === (aD = bE(DD)) || void 0 === aD ? void 0 : aD.getAttribute("data-recipe-key"))) && void 0 !== ED ? ED : null
        }
      },
      wE = DD => {
        const ED = bE(DD);
        if (!ED) return {
          kind: "pending",
          idx: null
        };
        const aD = VE(ED);
        return {
          kind: aD,
          idx: eE(ED, aD)
        }
      },
      ME = DD => {
        const ED = [];
        for (const [aD, cD] of FE) {
          DD.matches(cD) && ED.push([aD, DD]);
          for (const mD of DD.querySelectorAll(cD)) ED.push([aD, mD])
        }
        return ED
      },
      AE = (DD, ED) => {
        for (const [aD, cD] of DD)
          if (cD.contains(ED)) return aD;
        return "other"
      },
      PE = (DD, ED, aD, cD, mD, kD, TD, vD) => {
        var nD;
        const sD = DD.children,
          ID = UD(sD[0].getBoundingClientRect()),
          uD = [{
            element: sD[0],
            rect: ID
          }];
        if (kD.push(uD[0]), 0 === ID.width || 0 === ID.height) return;
        let yD = 1;
        for (; yD < sD.length && Math.abs(sD[yD].getBoundingClientRect().top - ID.top) < 1;) yD++;
        const SD = DD => {
            const ED = {
              element: sD[DD],
              rect: UD(sD[DD].getBoundingClientRect())
            };
            return kD.push(ED), uD.push(ED), ED.rect
          },
          CD = yD > 1 ? SD(1).left - ID.left : ID.width,
          FD = sD.length > yD ? SD(yD).top - ID.top : ID.height,
          jD = TD.find(DD, ED);
        let VD = null;
        if (jD) {
          var eD;
          const {
            container: DD,
            box: ED
          } = jD;
          VD = null !== (eD = vD.get(DD)) && void 0 !== eD ? eD : null, VD || (VD = {
            top: DD.scrollTop,
            left: DD.scrollLeft,
            box: ED,
            viewport: cD,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, vD.set(DD, VD)), VD.probes.push(...uD)
        }
        const bD = mD.length;
        for (let AD = 0; AD < sD.length; AD++) {
          var WD, wD, MD;
          const DD = sD[AD],
            ED = uE(ID, yD, CD, FD, AD),
            kD = DD.firstElementChild ? DD.querySelector(CE) : null,
            TD = kD ? VE(kD) : "pending";
          mD.push({
            key: YD(DD),
            rect: ED,
            panel: aD,
            scrollGroup: null !== (WD = null === jD || void 0 === jD ? void 0 : jD.group) && void 0 !== WD ? WD : null,
            visible: ZD(ED, cD, null === jD || void 0 === jD ? void 0 : jD.box),
            clip: null !== (wD = null === jD || void 0 === jD ? void 0 : jD.box) && void 0 !== wD ? wD : null,
            element: DD,
            kind: TD,
            idx: kD ? eE(kD, TD) : null,
            scrollContainer: null !== (MD = null === jD || void 0 === jD ? void 0 : jD.container) && void 0 !== MD ? MD : null
          })
        }
        null === (nD = VD) || void 0 === nD || nD.targets.push(...mD.slice(bD))
      },
      NE = DD => DD instanceof Element && null !== DD.closest(SE),
      GE = DD => null !== DD.scrollContainer && NE(DD.element);
    class tE {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(DD, ED, aD, cD) {
        this.latched = {
          source: DD,
          focusKey: ED,
          sinceMs: aD,
          hold: {
            id: ++this.presses,
            holdMs: cD
          }
        }
      }
      update(DD, ED, aD) {
        const cD = this.latched;
        return cD ? DD && ED === cD.focusKey ? aD - cD.sinceMs < cD.hold.holdMs ? null : (this.latched = null, cD.source) : (this.latched = null, null) : null
      }
      getHold() {
        var DD, ED;
        return null !== (DD = null === (ED = this.latched) || void 0 === ED ? void 0 : ED.hold) && void 0 !== DD ? DD : null
      }
      reset() {
        this.latched = null
      }
    }
    var KE = aD(13584);
    const HE = {
        kind: "none"
      },
      QE = DD => ({
        x: DD.clientX,
        y: DD.clientY
      }),
      rE = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class qE {
      constructor() {
        this.hovered = HE, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(DD, ED, aD, cD, mD) {
        const kD = null !== ED ? {
            kind: "slot",
            idx: ED
          } : aD ? {
            kind: "element",
            element: aD
          } : HE,
          TD = `${mD}|${Math.round(cD.clientX)},${Math.round(cD.clientY)}`,
          vD = (nD = this.hovered, sD = kD, "slot" === nD.kind && "slot" === sD.kind ? nD.idx === sD.idx : "element" === nD.kind && "element" === sD.kind ? nD.element === sD.element : nD.kind === sD.kind);
        var nD, sD;
        if (vD && TD === this.signature) return;
        const ID = !vD || mD !== this.holding || "" === this.signature;
        this.signature = TD, this.holding = mD, this.lastPoint = cD;
        const uD = this.hovered;
        if (this.hovered = kD, "slot" === kD.kind) return this.leaveElement(uD, null, cD), void(ID ? DD.hover(kD.idx, cD) : DD.moveTo(cD));
        if (vD) return void("element" === kD.kind ? (0, JD.p)(kD.element, kD.element, QE(cD)) : DD.hover(null, cD));
        DD.hover(null, cD);
        const yD = "element" === kD.kind ? kD.element : null;
        "element" === uD.kind ? (0, JD.p)(uD.element, yD, QE(cD)) : yD && (0, JD.p)(null, yD, QE(cD))
      }
      invalidate() {
        this.signature = ""
      }
      clear(DD) {
        const ED = this.hovered;
        this.hovered = HE, this.signature = "", "none" !== ED.kind && (this.leaveElement(ED, null, this.lastPoint), DD && "slot" === ED.kind && DD.hover(null, this.lastPoint))
      }
      leaveElement(DD, ED, aD) {
        "element" === DD.kind && (0, JD.p)(DD.element, ED, QE(aD))
      }
    }
    class BE {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(DD, ED) {
        AD(DD) && (this.lastTiltedMs = ED)
      }
      allowsClick(DD) {
        return DD - this.lastTiltedMs > 150
      }
    }
    class JE {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(DD) {
        return 0 !== (0, CD.m)(DD, .2).y
      }
      step(DD, ED, aD) {
        DD !== this.container && (this.container = DD, this.remainder = 0);
        const cD = PD(ED, aD).y;
        if (0 === cD) return this.remainder = 0, !1;
        const mD = this.remainder + cD,
          kD = Math.trunc(mD);
        if (this.remainder = mD - kD, 0 === kD) return !1;
        const TD = DD.scrollTop;
        return DD.scrollTop = TD + kD, DD.scrollTop !== TD
      }
      current() {
        var DD;
        return null !== (DD = this.container) && void 0 !== DD && DD.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var RE = aD(13586);
    const XE = "[data-pad-inventory-default]",
      oE = ".HotBarGameItemsContainer .InvenItem.Selected",
      LE = {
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
      xE = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      iE = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      zE = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      fE = [...iE, ...zE],
      lE = () => {
        return DD = (0, ID.g)("inventory"), !fE.map(ID.g).includes(DD) && !(0, CD.H)(DD);
        var DD
      },
      hE = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      YE = (DD, ED) => {
        const aD = !(null === ED || void 0 === ED || !ED.isHolding());
        return function(DD, ED) {
          const aD = DD.find((DD => DD.visible && ED(DD)));
          if (aD) return aD;
          for (var cD = arguments.length, mD = new Array(cD > 2 ? cD - 2 : 0), kD = 2; kD < cD; kD++) mD[kD - 2] = arguments[kD];
          for (const TD of mD) {
            const ED = IE(DD.filter(TD));
            if (ED) return ED
          }
          return IE(DD)
        }(DD, (DD => {
          const {
            element: ED
          } = DD;
          return ED.matches(XE) || null !== ED.querySelector(XE) || ED.matches(oE)
        }), (DD => "slot" === DD.kind ? aD || null !== DD.idx && !(null === ED || void 0 === ED || !ED.hasItemAt(DD.idx)) : "recipe" === DD.kind || "pending" === DD.kind), (DD => "slot" === DD.kind || "button" === DD.kind))
      };
    class UE {
      constructor() {
        this.set = null, this.observer = new MutationObserver((DD => {
          DD.some((DD => !NE(DD.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = DD => {
          this.scrolled(DD.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const DD = [],
              ED = [];
            let aD = !1;
            const cD = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              mD = new Map,
              kD = new fD(ED);
            for (const uD of document.querySelectorAll(yE)) {
              const ID = ME(uD);
              aD ||= null !== uD.querySelector(".CreativeCategoryTab");
              for (const aD of uD.querySelectorAll(`${SE}:first-child`)) {
                const TD = aD.parentElement;
                PE(TD, uD, AE(ID, TD), cD, DD, ED, kD, mD)
              }
              for (const aD of uD.querySelectorAll(CE)) {
                var TD, vD, nD, sD;
                if (aD.closest(SE) || aD.closest("[data-pad-ignore]")) continue;
                const yD = null === (TD = aD.parentElement) || void 0 === TD ? void 0 : TD.closest(CE);
                if (yD && uD.contains(yD)) continue;
                const SD = VE(aD),
                  CD = eE(aD, SD);
                if (-1 === CD) continue;
                const FD = UD(aD.getBoundingClientRect());
                ED.push({
                  element: aD,
                  rect: FD
                });
                const jD = kD.findForParent(aD.parentElement, uD),
                  VD = jD && !mD.has(jD.container) ? jD : null;
                (VD ? pD(FD) : gD(FD, cD)) && DD.push({
                  key: YD(aD),
                  rect: FD,
                  panel: AE(ID, aD),
                  scrollGroup: null !== (vD = null === VD || void 0 === VD ? void 0 : VD.group) && void 0 !== vD ? vD : null,
                  visible: ZD(FD, cD, null === VD || void 0 === VD ? void 0 : VD.box),
                  clip: null !== (nD = null === VD || void 0 === VD ? void 0 : VD.box) && void 0 !== nD ? nD : null,
                  element: aD,
                  kind: SD,
                  idx: CD,
                  scrollContainer: null !== (sD = null === VD || void 0 === VD ? void 0 : VD.container) && void 0 !== sD ? sD : null
                })
              }
            }
            for (const [uD, yD] of mD) yD.holdsOthers = ED.some((DD => DD.element !== uD && uD.contains(DD.element) && !DD.element.closest(SE)));
            const ID = new Map;
            for (const uD of DD) ID.set(uD.element, uD);
            return {
              targets: DD,
              byElement: ID,
              hasCategories: aD,
              probes: ED,
              scrollers: mD
            }
          })(), this.observer.disconnect();
          for (const DD of document.querySelectorAll(yE)) this.observer.observe(DD, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(DD) {
        !this.set || DD instanceof Element && ((DD, ED) => {
          const aD = DD.scrollers.get(ED);
          if (!aD || aD.holdsOthers || ED.scrollLeft !== aD.left) return !1;
          const cD = ED.scrollTop - aD.top;
          if (0 === cD) return !0;
          aD.top = ED.scrollTop;
          for (const mD of aD.probes) mD.rect.top -= cD;
          for (const mD of aD.targets) mD.rect.top -= cD, mD.visible = ZD(mD.rect, aD.viewport, aD.box);
          return !0
        })(this.set, DD) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((DD => {
          return ED = DD.rect, aD = DD.element.getBoundingClientRect(), !(ED.left === aD.left && ED.top === aD.top && ED.width === aD.width && ED.height === aD.height);
          var ED, aD
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const pE = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(CD.C.map((DD => [DD, (0, FD.b)(CD.G)]))), this.stickRepeat = new CD.b((0, FD.b)(CD.jb)), this.pageUpTimer = (0, FD.b)(CD.eb), this.pageDownTimer = (0, FD.b)(CD.eb), this.stickGate = new wD, this.pointer = null, this.activePress = null, this.dropLatch = new tE, this.scroller = new JE, this.scrollStickClick = new BE, this.hover = new qE, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new qD, this.targets = new UE, this.hasCategories = !1, this.wasShowing = !1, this.state = KE.c, this.isActive = () => (0, iD.g)(), this.isShowing = () => "inventory" === uD.e.getActiveConsumerName() && (0, SD.l)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, iD.f)()), (0, iD.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var DD;
            this.reopenSlotIdx = null !== (DD = this.focused ? wE(this.focused).idx : null) && void 0 !== DD ? DD : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, iD.t)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = DD => {
            (0, vD.unstable_batchedUpdates)((() => {
              this.frame(DD)
            }))
          }, this.shouldBlockRealPointer = DD => DD.isTrusted && !(0, VD.o)(DD) && this.isShowing(), this.noteRealPointer = DD => {
            DD instanceof MouseEvent && DD.isTrusted && !(0, VD.o)(DD) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = DD.clientX, this.lastRealPointer.y = DD.clientY)
          }, this.wakePressActs = DD => {
            var ED;
            return DD === (0, ID.g)("inventoryClose") ? !(null !== (ED = (0, iD.f)()) && void 0 !== ED && ED.isHolding()) : !(DD !== (0, ID.g)("inventory") || !lE()) || ((0, CD.H)(DD) ? this.isNavButton(DD) : zE.some((ED => (0, ID.g)(ED) === DD)))
          }
        }
        frame(DD) {
          var ED, aD, cD, mD, kD;
          const TD = (0, iD.f)();
          if (!(0, SD.l)()) return void(this.wasShowing && (this.endInteraction(TD), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), DD.wokeDevice && this.focusWakePointer(!(null === TD || void 0 === TD || !TD.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, yD.h)().inventoryNavigation || this.pointer || this.engagePointer();
          const vD = performance.now();
          this.handleNavigation(DD, vD), this.handlePanels(DD), this.handlePaging(DD, vD), this.handleScroll(DD), this.handleButtons(DD, vD, TD), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const nD = this.ensureFocus(),
            sD = this.focusContext(TD);
          this.ring.show(nD);
          const uD = "slot" === sD.kind ? sD.idx : null,
            CD = null !== (ED = null === (aD = sD.actionElement) || void 0 === aD ? void 0 : aD.querySelector(".DoCraftItem")) && void 0 !== ED ? ED : sD.actionElement;
          this.pointer ? (this.hover.sync(TD, uD, CD, ((DD, ED) => {
            const aD = ED ? rE() : 0;
            return {
              clientX: DD.x - aD,
              clientY: DD.y - aD
            }
          })(this.pointer, sD.holding), sD.holding), XD.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: DD.isHeld((0, ID.g)("inventoryPrimary"))
          })) : nD && this.focused && this.hover.sync(TD, uD, CD, ((DD, ED) => {
            if (!ED) return {
              clientX: DD.left + DD.width - 10,
              clientY: DD.top + DD.height / 2 - 10
            };
            const aD = rE();
            return {
              clientX: DD.left + DD.width / 2 - aD,
              clientY: DD.top + DD.height / 2 - aD
            }
          })(nD, sD.holding), sD.holding), this.publishState({
            showing: !0,
            kind: sD.kind,
            holding: sD.holding,
            slotHasItem: sD.slotHasItem,
            pressHints: null !== (cD = null === (mD = sD.press) || void 0 === mD ? void 0 : mD.hints) && void 0 !== cD ? cD : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && GE(this.focusTarget),
            openButtonCloses: lE(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === sD.kind && !(null === (kD = sD.actionElement) || void 0 === kD || !kD.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(DD) {
          var ED;
          const aD = (0, SD.d)();
          if (!aD) return;
          this.targets.revalidate();
          const cD = this.getTargets().targets;
          this.setFocus(null !== (ED = sE(aD, cD)) && void 0 !== ED ? ED : DD ? TE(aD, cD, (DD => {
            let {
              rect: ED
            } = DD;
            const cD = Math.max(ED.left - aD.x, 0, aD.x - (ED.left + ED.width)),
              mD = Math.max(ED.top - aD.y, 0, aD.y - (ED.top + ED.height));
            return Math.hypot(cD, mD) <= Math.min(ED.width, ED.height) / 2
          })) : null, !1), "cursor" === (0, yD.h)().inventoryNavigation && (this.pointer = {
            x: aD.x,
            y: aD.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const DD = this.lastRealPointer;
          if (!DD || "keyboardMouse" !== nD.d.get("activeInputDevice")) return;
          const ED = document.elementFromPoint(DD.x, DD.y);
          ED && (0, JD.p)(null, ED, DD)
        }
        endInteraction(DD) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const ED of this.dpadTimers.values()) ED.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(DD), this.ring.hide(), this.releasePointer(), this.publishState(KE.c)
        }
        getTargets() {
          const DD = this.targets.get();
          return this.hasCategories = DD.hasCategories, DD
        }
        currentTarget() {
          var DD;
          return this.focused && null !== (DD = this.getTargets().byElement.get(this.focused)) && void 0 !== DD ? DD : null
        }
        readFocusRect() {
          const DD = this.focused;
          if (null === DD || void 0 === DD || !DD.isConnected || !DD.closest(yE)) return null;
          const ED = DD.getBoundingClientRect();
          return ED.width > 0 && ED.height > 0 ? {
            left: ED.left,
            top: ED.top,
            width: ED.width,
            height: ED.height
          } : null
        }
        ensureFocus() {
          const DD = this.readFocusRect();
          if (DD || this.pointer) return DD;
          const {
            targets: ED,
            byElement: aD
          } = this.getTargets();
          let cD = null,
            mD = !1;
          if (this.lastRect) cD = TE(OD(this.lastRect), ED);
          else {
            var kD, TD;
            const DD = ((DD, ED) => {
                const aD = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return aD ? YE(DD.filter((DD => aD.contains(DD.element))), ED) : null
              })(ED, (0, iD.f)()),
              vD = ED.find((DD => null !== DD.idx && DD.idx === this.reopenSlotIdx)),
              nD = document.querySelector(oE);
            mD = null !== DD || void 0 !== vD, cD = null !== (kD = null !== (TD = null !== DD && void 0 !== DD ? DD : vD) && void 0 !== TD ? TD : nD && aD.get(nD)) && void 0 !== kD ? kD : IE(ED)
          }
          return this.setFocus(cD, mD), this.lastRect
        }
        setFocus(DD) {
          let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          DD && (this.focused = DD.element, this.focusTarget = DD, this.panelMemory.set(DD.panel, DD.element), ED && DD.scrollContainer && ((DD, ED) => {
            const aD = DD.getBoundingClientRect(),
              cD = (0, ND.m)(ED),
              mD = ED.scrollTop;
            return aD.top < cD.top ? ED.scrollTop -= cD.top - aD.top : aD.bottom > cD.bottom && (ED.scrollTop += aD.bottom - cD.bottom), ED.scrollTop !== mD
          })(DD.element, DD.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, yD.h)().inventoryNavigation) {
              if (this.lastRect) {
                const DD = OD(this.lastRect);
                this.pointer = {
                  x: DD.x,
                  y: DD.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const DD = this.lastRect ? OD(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: DD.x,
            y: DD.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, XD.hide()
        }
        hoverAtPointer() {
          var DD;
          const ED = sE(this.pointer, this.getTargets().targets);
          this.focusTarget = ED, (null === ED || void 0 === ED ? void 0 : ED.element) !== this.focused && (this.focused = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.element) && void 0 !== DD ? DD : null, ED && (this.panelMemory.set(ED.panel, ED.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(DD, ED) {
          const aD = this.focusTarget,
            cD = aD && (0, yD.h)().cursorMagnetism ? OD(vE(aD)) : null;
          this.pointer = MD(this.pointer, {
            stick: DD.leftStick,
            moveDeadzone: (0, yD.h)().moveDeadzone,
            dpad: ED,
            dtMs: DD.dtMs,
            cursorSpeedPercent: (0, yD.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: cD
            }
          })
        }
        move(DD) {
          this.targets.revalidate();
          const ED = this.currentTarget();
          ED && this.setFocus(kE(ED, this.getTargets().targets, DD))
        }
        step(DD) {
          const ED = this.pointer;
          if (ED && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((DD, ED, aD) => {
            var cD;
            const mD = {
              key: "",
              rect: {
                left: DD.x,
                top: DD.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (cD = kE(mD, ED, aD)) && void 0 !== cD ? cD : TE(DD, ED)
          })(ED, this.getTargets().targets, DD));
          this.move(DD)
        }
        isNavButton(DD) {
          return !iE.some((ED => (0, ID.g)(ED) === DD)) && !(DD === (0, ID.g)("inventory") && lE())
        }
        handleNavigation(DD, ED) {
          const aD = (0, yD.h)().inventoryNavigation,
            cD = {
              x: 0,
              y: 0
            };
          let mD = null;
          for (const nD of CD.C) {
            const kD = this.isNavButton(nD) && DD.isHeld(nD);
            kD && (cD.x += LE[nD].x, cD.y += LE[nD].y), this.dpadTimers.get(nD).update(kD, ED) && "cursor" !== aD && (mD ??= nD)
          }
          const kD = this.stickGate.update(DD.leftStick, (0, yD.h)().moveDeadzone);
          if (mD && (this.step(mD), this.stickGate.lock()), "slot" !== aD) {
            const ED = ((DD, ED, aD, cD) => "hybrid" !== DD ? "cursor" === DD : !cD && (ED || aD))(aD, null !== this.pointer, kD, null !== mD);
            return ED && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(DD, "cursor" === aD ? cD : {
              x: 0,
              y: 0
            }))
          }
          const TD = (0, CD.m)(DD.leftStick, (0, yD.h)().moveDeadzone),
            vD = this.stickRepeat.update(kD ? (0, CD.nb)(TD) : null, ED);
          vD && this.move(vD)
        }
        applyCategoryPlace() {
          const DD = this.placeAfterCategory;
          if (!DD) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const ED = TE(OD(DD.rect), this.getTargets().targets, (ED => ED.scrollGroup === DD.scrollGroup));
          this.setFocus(ED, !1)
        }
        applyFocusRequest() {
          const DD = (0, iD.t)();
          DD && (this.targets.invalidate(), this.setFocus((0, iD.d)(this.getTargets().targets, DD)))
        }
        handlePanels(DD) {
          var ED, aD, cD;
          const mD = DD.wasPressed((0, ID.g)("inventoryPanelPrevious")),
            kD = DD.wasPressed((0, ID.g)("inventoryPanelNext"));
          if (!mD && !kD) return;
          const {
            targets: TD
          } = this.getTargets(), vD = (nD = ((DD, ED) => {
            const aD = [];
            for (const mD of DD) mD.visible && !aD.includes(mD.panel) && aD.push(mD.panel);
            const cD = DD => {
              const cD = ED.indexOf(DD);
              return -1 === cD ? ED.length + aD.indexOf(DD) : cD
            };
            return aD.sort(((DD, ED) => cD(DD) - cD(ED)))
          })(TD, jE), sD = null !== (ED = null === (aD = this.focusTarget) || void 0 === aD ? void 0 : aD.panel) && void 0 !== ED ? ED : null, uD = kD ? 1 : -1, 0 === nD.length ? null : nD[dD(null === sD ? -1 : nD.indexOf(sD), nD.length, uD)]);
          var nD, sD, uD;
          if (null === vD) return;
          const yD = this.panelMemory.get(vD),
            SD = TD.filter((DD => DD.panel === vD)),
            CD = null !== (cD = SD.find((DD => DD.element === yD && DD.visible))) && void 0 !== cD ? cD : YE(SD, (0, iD.f)());
          this.setFocus(CD)
        }
        handlePaging(DD, ED) {
          const aD = (0, ID.g)("menuPageUp"),
            cD = (0, ID.g)("menuPageDown"),
            mD = this.pageUpTimer.update(DD.isHeld(aD), ED),
            kD = this.pageDownTimer.update(DD.isHeld(cD), ED);
          if (!mD && !kD) return;
          const TD = kD ? 1 : -1;
          if (!DD.wasPressed(kD ? cD : aD) && this.hasCategories) return;
          if ((DD => {
              const ED = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === ED.length) return !1;
              const aD = ED.findIndex((DD => DD.classList.contains("Selected"))),
                cD = ED[dD(aD, ED.length, DD)];
              return (0, JD.n)(cD, (0, JD.z)(cD)), !0
            })(TD)) {
            var vD, nD;
            this.targets.invalidate();
            const DD = null !== (vD = null === (nD = this.focusTarget) || void 0 === nD ? void 0 : nD.scrollGroup) && void 0 !== vD ? vD : null,
              ED = this.readFocusRect();
            return void(this.placeAfterCategory = null !== DD && ED && !this.pointer ? {
              rect: ED,
              scrollGroup: DD
            } : null)
          }
          const {
            targets: sD
          } = this.getTargets(), uD = this.currentTarget(), yD = uD && GE(uD) ? uD : sD.find((DD => GE(DD) && DD.visible));
          if (!yD) return;
          const SD = ((DD, ED, aD, cD) => {
            if (null === DD.scrollGroup) return null;
            const mD = OD(DD.rect),
              kD = mD.x,
              TD = mD.y + ("Down" === aD ? cD : -cD);
            let vD = null,
              nD = 1 / 0;
            for (const sD of ED) {
              if (sD.scrollGroup !== DD.scrollGroup || sD.key === DD.key) continue;
              const ED = OD(sD.rect);
              if ("Down" === aD ? ED.y <= mD.y : ED.y >= mD.y) continue;
              const cD = Math.hypot(ED.x - kD, ED.y - TD);
              cD < nD && (vD = sD, nD = cD)
            }
            return vD
          })(yD, sD, TD > 0 ? "Down" : "Up", yD.scrollContainer.clientHeight);
          this.setFocus(null !== SD && void 0 !== SD ? SD : yD)
        }
        handleScroll(DD) {
          var ED, aD, cD, mD, kD, TD;
          if (!this.scroller.isScrolling(DD.rightStick)) return void this.scroller.reset();
          const {
            targets: vD
          } = this.getTargets(), nD = this.pointer, sD = !nD && this.focusTarget && GE(this.focusTarget) ? this.focusTarget.scrollContainer : null, ID = nD && (null === (ED = vD.find((DD => DD.clip && nE(DD.clip, nD)))) || void 0 === ED ? void 0 : ED.scrollContainer), uD = null !== (aD = null !== (cD = null !== (mD = this.scroller.current()) && void 0 !== mD ? mD : ID) && void 0 !== cD ? cD : sD) && void 0 !== aD ? aD : null === (kD = vD.find(GE)) || void 0 === kD ? void 0 : kD.scrollContainer;
          if (!uD || !this.scroller.step(uD, DD.rightStick, DD.dtMs)) return;
          this.targets.scrolled(uD);
          const yD = nD || (null === (TD = this.focusTarget) || void 0 === TD ? void 0 : TD.scrollContainer) !== uD ? null : this.readFocusRect();
          if (!yD) return;
          const SD = (0, ND.m)(uD),
            CD = OD(yD);
          if (CD.y < SD.top || CD.y > SD.bottom) {
            const DD = this.focusTarget.scrollGroup,
              ED = TE(CD, this.getTargets().targets, (ED => ED.scrollGroup === DD));
            this.setFocus(ED, !1)
          }
        }
        focusContext(DD) {
          const {
            kind: ED,
            idx: aD
          } = this.focused ? wE(this.focused) : {
            kind: null,
            idx: null
          }, cD = this.focused ? bE(this.focused) : null, mD = cD ? (0, RE.e)(cD) : null;
          return {
            kind: ED,
            idx: aD,
            actionElement: cD,
            press: mD,
            hasPress: null !== mD,
            hasBack: !(null === mD || void 0 === mD || !mD.back),
            holding: DD.isHolding(),
            slotHasItem: null !== aD && DD.hasItemAt(aD)
          }
        }
        handleButtons(DD, ED, aD) {
          var cD, mD;
          if (!this.activePress || DD.isHeld(this.activePress.button) && (cD = this.activePress.target, mD = this.focused, null !== cD.recipe ? WE(mD).recipe === cD.recipe : mD === cD.element) || this.releasePress(), this.scrollStickClick.update(DD.rightStick, ED), !this.handleHotbarPick(DD, aD)) {
            for (const [cD, mD] of xE) {
              const kD = (0, ID.g)(mD);
              if (!DD.wasPressed(kD) || "openButton" === cD && !lE()) continue;
              if ("RS" === kD && !this.scrollStickClick.allowsClick(ED)) continue;
              const TD = this.focusContext(aD),
                vD = LD(cD, TD);
              vD && this.runIntent(vD, TD, kD, aD)
            }
            this.handleDrop(DD, ED, aD)
          }
        }
        handleHotbarPick(DD, ED) {
          const aD = this.hotbarPick;
          if (!aD) return !1;
          const cD = DD.wasPressed((0, ID.g)("inventoryPrimary")) || DD.wasPressed((0, ID.g)("inventoryHotbarSwap"));
          if (!cD && !DD.wasPressed((0, ID.g)("inventoryClose")) && !ED.isHolding()) return !(DD.wasPressed((0, ID.g)("inventory")) && lE());
          const mD = this.focusTarget;
          cD && "hotbar" === (null === mD || void 0 === mD ? void 0 : mD.panel) && null !== mD.idx && mD.idx !== aD.idx && (ED.swapWithHotbar(mD.idx, aD.idx), this.afterAction()), this.hotbarPick = null;
          const kD = aD.element.isConnected ? this.getTargets().byElement.get(aD.element) : void 0;
          return kD && this.setFocus(kD), !0
        }
        startHotbarPick(DD) {
          var ED;
          const {
            targets: aD,
            byElement: cD
          } = this.getTargets(), mD = document.querySelector(oE), kD = null !== (ED = mD && cD.get(mD)) && void 0 !== ED ? ED : aD.find((DD => "hotbar" === DD.panel));
          kD && this.focused && (this.hotbarPick = {
            idx: DD,
            element: this.focused
          }, this.setFocus(kD))
        }
        focusKey() {
          return this.focused ? YD(this.focused) : null
        }
        handleDrop(DD, ED, aD) {
          const cD = (0, ID.g)("inventoryDrop");
          if (DD.wasPressed(cD)) {
            const DD = (mD = this.focusContext(aD)).holding ? {
              kind: "held"
            } : "slot" === mD.kind && mD.slotHasItem && null !== mD.idx ? {
              kind: "slot",
              idx: mD.idx
            } : null;
            return void(DD && (this.dropFrom(DD, !1, aD), this.dropLatch.press(DD, this.focusKey(), ED, jD.d[(0, yD.h)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var mD;
          const kD = this.dropLatch.update(DD.isHeld(cD), this.focusKey(), ED);
          kD && ((DD, ED, aD) => "held" === DD.kind ? ED : !ED && aD(DD.idx))(kD, aD.isHolding(), aD.hasItemAt) && (this.dropFrom(kD, !0, aD), this.afterAction())
        }
        dropFrom(DD, ED, aD) {
          "held" === DD.kind ? aD.dropHeld(ED, this.slotPoint()) : aD.dropSlot(DD.idx, ED)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (DD => {
            const ED = OD(DD);
            return {
              clientX: ED.x,
              clientY: ED.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(DD, ED, aD, cD) {
          const mD = ED.idx,
            kD = ED.actionElement;
          switch (kD && hE.has(DD) && (0, VD.t)(kD), DD) {
            case "slotPrimary":
              cD.primary(mD, this.slotPoint());
              break;
            case "slotSecondary":
              cD.secondary(mD, this.slotPoint());
              break;
            case "slotQuickMove":
              cD.quickMove(mD, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(mD);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(ED.press, "pressPrimary" === DD ? "primary" : "secondary", aD);
              break;
            case "click":
              (0, JD.n)(kD, (0, JD.z)(kD));
              break;
            case "openKeyboard":
              (0, JD.K)(kD) && (0, JD.H)(kD);
              break;
            case "pressBack":
              ED.press.back();
              break;
            case "cancel":
              cD.cancel();
              break;
            case "close":
              return this.releasePress(), void cD.close()
          }
          this.afterAction()
        }
        startPress(DD, ED, aD) {
          this.releasePress(), DD.press(ED) && (this.activePress = {
            handlers: DD,
            button: aD,
            target: WE(this.focused)
          })
        }
        releasePress() {
          var DD, ED, aD;
          null === (DD = this.activePress) || void 0 === DD || null === (ED = (aD = DD.handlers).release) || void 0 === ED || ED.call(aD), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(DD) {
          ((DD, ED) => {
            var aD, cD, mD, kD, TD, vD;
            return DD.showing === ED.showing && DD.kind === ED.kind && DD.holding === ED.holding && DD.slotHasItem === ED.slotHasItem && (null === (aD = DD.pressHints) || void 0 === aD ? void 0 : aD.primary) === (null === (cD = ED.pressHints) || void 0 === cD ? void 0 : cD.primary) && (null === (mD = DD.pressHints) || void 0 === mD ? void 0 : mD.secondary) === (null === (kD = ED.pressHints) || void 0 === kD ? void 0 : kD.secondary) && (null === (TD = DD.pressHints) || void 0 === TD ? void 0 : TD.back) === (null === (vD = ED.pressHints) || void 0 === vD ? void 0 : vD.back) && DD.hasCategories === ED.hasCategories && DD.hasList === ED.hasList && DD.openButtonCloses === ED.openButtonCloses && DD.steppingSlots === ED.steppingSlots && DD.hotbarPicking === ED.hotbarPicking && DD.quickMoveToHotbar === ED.quickMoveToHotbar && DD.dropStackHold === ED.dropStackHold
          })(DD, this.state) || (this.state = DD, sD.l.Ou(KE.d, DD))
        }
      },
      gE = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var ZE = aD(13588),
      OE = aD(2358),
      dE = aD(442),
      Da = aD(2238),
      Ea = aD(1407),
      aa = aD(1415),
      ca = aD(2797),
      ma = aD(5037),
      ka = aD(4997),
      Ta = aD(13102);
    const va = "[data-pad-secondary]",
      na = DD => DD instanceof HTMLElement && (0, zD.q)(DD) && !(0, zD.y)(DD),
      sa = DD => {
        const ED = DD.querySelector(va);
        if (ED && na(ED)) return ED;
        for (const mD of null !== (aD = null === (cD = DD.parentElement) || void 0 === cD ? void 0 : cD.children) && void 0 !== aD ? aD : []) {
          var aD, cD;
          if (mD !== DD && mD.matches(va) && na(mD)) return mD
        }
        return null
      },
      Ia = (DD, ED, aD, cD) => Math.max(0, Math.max(DD, aD) - Math.min(ED, cD)),
      ua = (DD, ED, aD, cD) => Math.max(0, Math.min(ED, cD) - Math.max(DD, aD)),
      ya = (DD, ED, aD) => {
        const cD = (DD.left + DD.right) / 2,
          mD = (DD.top + DD.bottom) / 2,
          kD = (ED.left + ED.right) / 2,
          TD = (ED.top + ED.bottom) / 2;
        if ("Left" === aD || "Right" === aD) {
          const vD = "Right" === aD ? 1 : -1;
          return {
            forwardGap: "Right" === aD ? ED.left - DD.right : DD.left - ED.right,
            centreForward: (kD - cD) * vD,
            sidewaysGap: Ia(DD.top, DD.bottom, ED.top, ED.bottom),
            sidewaysOverlap: ua(DD.top, DD.bottom, ED.top, ED.bottom),
            centreSideways: Math.abs(TD - mD),
            startSideways: Math.abs(ED.top - DD.top),
            fromSidewaysSize: DD.bottom - DD.top,
            toSidewaysSize: ED.bottom - ED.top,
            toLength: ED.right - ED.left
          }
        }
        const vD = "Down" === aD ? 1 : -1;
        return {
          forwardGap: "Down" === aD ? ED.top - DD.bottom : DD.top - ED.bottom,
          centreForward: (TD - mD) * vD,
          sidewaysGap: Ia(DD.left, DD.right, ED.left, ED.right),
          sidewaysOverlap: ua(DD.left, DD.right, ED.left, ED.right),
          centreSideways: Math.abs(kD - cD),
          startSideways: Math.abs(ED.left - DD.left),
          fromSidewaysSize: DD.right - DD.left,
          toSidewaysSize: ED.right - ED.left,
          toLength: ED.bottom - ED.top
        }
      },
      Sa = DD => DD.centreForward > .5 && DD.forwardGap >= -DD.toLength / 2,
      Ca = DD => {
        const ED = DD.sidewaysOverlap > 0 ? 0 : 2 * DD.fromSidewaysSize,
          aD = DD.fromSidewaysSize > 1.5 * DD.toSidewaysSize ? DD.startSideways : DD.centreSideways;
        return Math.max(0, DD.forwardGap) + 3 * DD.sidewaysGap + ED + .1 * aD
      },
      Fa = (DD, ED) => ua(DD.top, DD.bottom, ED.top, ED.bottom) > 0 || ED.bottom - ED.top > ED.right - ED.left,
      ja = (DD, ED, aD, cD, mD, kD) => {
        const TD = mD ? ea(DD, ED, aD, mD) : new Set,
          vD = Wa(DD, ED, aD, TD);
        return vD < 0 && TD.size > 0 && kD ? Va(DD, ED, aD, kD) : cD && vD >= 0 ? ba(DD, ED, aD, cD, vD, TD) : vD
      },
      Va = (DD, ED, aD, cD) => {
        const mD = new Set,
          kD = Wa(DD, ED, "Up", mD) >= 0,
          TD = Wa(DD, ED, "Down", mD) >= 0,
          vD = new Set;
        return ED.forEach(((ED, aD) => {
          const mD = ED.top + ED.bottom < DD.top + DD.bottom;
          cD[aD] && !(mD ? kD : TD) || vD.add(aD)
        })), Wa(DD, ED, aD, vD)
      },
      ea = (DD, ED, aD, cD) => {
        const mD = new Set;
        return "Left" !== aD && "Right" !== aD || ED.forEach(((ED, aD) => {
          cD[aD] && ua(DD.top, DD.bottom, ED.top, ED.bottom) <= 0 && mD.add(aD)
        })), mD
      },
      ba = (DD, ED, aD, cD, mD, kD) => {
        const TD = ya(DD, ED[mD], aD).forwardGap;
        let vD = mD,
          nD = cD[mD],
          sD = 1 / 0;
        return ED.forEach(((ED, ID) => {
          const uD = cD[ID];
          if (kD.has(ID) || uD < nD || uD === nD && vD === mD) return;
          const yD = ya(DD, ED, aD);
          if (!Sa(yD) || yD.forwardGap < 0 || yD.forwardGap >= TD) return;
          const SD = Ca(yD);
          (uD > nD || SD < sD) && (vD = ID, nD = uD, sD = SD)
        })), vD
      },
      Wa = (DD, ED, aD, cD) => {
        let mD = -1,
          kD = 1 / 0;
        if (ED.forEach(((ED, TD) => {
            const vD = ((DD, ED, aD) => {
              const cD = ya(DD, ED, aD);
              if (!Sa(cD)) return null;
              const mD = Math.max(0, cD.forwardGap);
              return cD.sidewaysOverlap <= 0 && cD.sidewaysGap > 2 * (mD + 1) ? null : Ca(cD)
            })(DD, ED, aD);
            null !== vD && vD < kD && !cD.has(TD) && (kD = vD, mD = TD)
          })), mD < 0) return -1;
        const TD = ED[mD],
          vD = ya(DD, TD, aD).forwardGap;
        let nD = vD,
          sD = mD;
        return ED.forEach(((ED, kD) => {
          if (kD === mD || cD.has(kD) || !((DD, ED, aD) => {
              const cD = "Left" === aD || "Right" === aD,
                mD = cD ? ua(DD.top, DD.bottom, ED.top, ED.bottom) : ua(DD.left, DD.right, ED.left, ED.right),
                kD = cD ? Math.min(DD.bottom - DD.top, ED.bottom - ED.top) : Math.min(DD.right - DD.left, ED.right - ED.left);
              return mD > 0 && mD >= kD / 2
            })(ED, TD, aD)) return;
          const ID = ya(DD, ED, aD);
          Sa(ID) && ID.forwardGap + ID.toLength <= vD + 1 && ID.forwardGap < nD && (nD = ID.forwardGap, sD = kD)
        })), sD
      },
      wa = (DD, ED) => {
        let aD = -1,
          cD = 1 / 0;
        return ED.forEach(((ED, mD) => {
          const kD = Math.max(ED.left - DD.x, 0, DD.x - ED.right),
            TD = Math.max(ED.top - DD.y, 0, DD.y - ED.bottom),
            vD = Math.hypot(kD, TD);
          vD < cD && (cD = vD, aD = mD)
        })), aD
      },
      Ma = (DD, ED) => {
        const aD = Math.min(DD.bottom - DD.top, ED.bottom - ED.top) / 2;
        return Math.abs(DD.top - ED.top) > aD ? DD.top - ED.top : DD.left - ED.left
      },
      Aa = DD => {
        let ED = -1;
        for (let aD = 0; aD < DD.length; aD++)(ED < 0 || Ma(DD[aD], DD[ED]) < 0) && (ED = aD);
        return ED
      };
    var Pa = aD(2364),
      Na = aD(13597),
      Ga = aD(13600);
    const ta = DD => {
        if ("death" !== DD || "inGame" !== nD.d.get("gameState") || "off" === (0, yD.h)().quickChat || null === (0, Pa.e)()) return !1;
        const ED = (0, ID.g)("chat");
        return ED !== (0, ID.g)("menuConfirm") && ED !== (0, ID.g)("menuBack")
      },
      Ka = new Na.c;
    var Ha = aD(7386),
      Qa = aD(13602),
      ra = aD(13609);
    const qa = DD => {
        let ED = null;
        for (const aD of DD.querySelectorAll("[data-pad-tabs]"))(0, zD.q)(aD) && (!ED || Number(aD.dataset.padTabs) < Number(ED.dataset.padTabs)) && (ED = aD);
        return ED
      },
      Ba = (DD, ED, aD, cD) => {
        DD.focusWhenFound((() => {
          const mD = DD.pickInitial(ED);
          if (mD && !aD.has(mD) && (null === cD || void 0 === cD || !cD.contains(mD))) return mD;
          const kD = ((DD, ED) => {
              const aD = ED => DD.getEnabledCandidates(ED).filter((DD => !DD.closest("[data-pad-tabs]")));
              for (const cD of (0, zD.i)(ED)) {
                const DD = aD(cD);
                if (DD.length > 0) return DD
              }
              return aD(ED)
            })(DD, ED).filter((DD => !aD.has(DD))),
            TD = Aa(kD.map((DD => DD.getBoundingClientRect())));
          return TD >= 0 ? kD[TD] : null
        }), 3e3)
      },
      Ja = (DD, ED, aD, cD) => {
        var mD;
        const kD = ((DD, ED) => {
          if (0 === DD.length) return null;
          const aD = DD.findIndex((DD => "true" === DD.dataset.padSelected));
          return aD < 0 ? ED > 0 ? DD[0] : DD[DD.length - 1] : DD[(aD + ED + DD.length) % DD.length]
        })([...aD.querySelectorAll("[data-pad-tab]")].filter((DD => (0, zD.q)(DD) && !(0, zD.y)(DD))), cD);
        if (!kD) return;
        const TD = null !== (mD = null === DD || void 0 === DD ? void 0 : DD.getFocused()) && void 0 !== mD ? mD : null,
          vD = !(null === TD || void 0 === TD || !TD.isConnected) && aD.contains(TD),
          nD = DD && !vD ? new Set(DD.getEnabledCandidates(ED)) : null;
        (0, JD.c)(kD), DD && (nD ? Ba(DD, ED, nD, aD) : DD.setFocus(kD, {
          byUser: !0
        }))
      },
      Ra = DD => {
        var ED;
        const aD = (0, ND.m)(null !== (ED = (0, ND.k)(DD, "x")) && void 0 !== ED ? ED : DD),
          cD = (0, zD.h)(DD).filter((DD => !(0, zD.y)(DD))),
          mD = cD.filter((DD => (0, ND.q)(DD.getBoundingClientRect(), aD)));
        return (mD.length > 0 ? mD : cD).sort(((DD, ED) => Ma(DD.getBoundingClientRect(), ED.getBoundingClientRect())))
      },
      Xa = (DD, ED, aD) => {
        const cD = [...ED.querySelectorAll("[data-pad-row]")].filter(zD.q),
          mD = DD.getFocused(),
          kD = mD ? cD.findIndex((DD => DD.contains(mD))) : -1;
        let TD = 0,
          vD = aD > 0 ? 0 : cD.length - 1;
        if (kD >= 0 && mD) TD = Math.max(0, Ra(cD[kD]).indexOf(mD)), vD = kD + aD;
        else if (mD) {
          const DD = mD.getBoundingClientRect(),
            ED = cD.map((ED => {
              const cD = ED.getBoundingClientRect();
              return aD > 0 ? cD.top >= DD.top : cD.bottom <= DD.bottom
            }));
          vD = aD > 0 ? ED.indexOf(!0) : ED.lastIndexOf(!0)
        }
        for (let nD = vD; nD >= 0 && nD < cD.length; nD += aD) {
          const ED = Ra(cD[nD]);
          if (ED.length > 0) return void DD.setFocus(ED[Math.min(TD, ED.length - 1)], {
            byUser: !0
          })
        }
      },
      oa = (DD, ED, aD) => {
        var cD, mD;
        const kD = null !== (cD = null === DD || void 0 === DD ? void 0 : DD.getFocused()) && void 0 !== cD ? cD : null,
          TD = null !== kD && void 0 !== kD && kD.closest("[data-pad-row]") ? "x" : "y",
          vD = null !== (mD = kD ? (0, ND.k)(kD, TD, ED) : null) && void 0 !== mD ? mD : (0, ND.g)(ED, TD);
        if (!vD) return;
        const nD = kD ? (0, JD.z)(kD) : null;
        if ((0, ND.u)(vD, TD, aD * ("y" === TD ? vD.clientHeight : vD.clientWidth) * .85), !DD || !nD) return;
        const sD = (0, ND.m)(vD),
          ID = DD.getEnabledCandidates(ED).filter((DD => vD.contains(DD) && (0, ND.q)(DD.getBoundingClientRect(), sD))),
          uD = wa(nD, ID.map((DD => DD.getBoundingClientRect())));
        uD >= 0 && DD.setFocus(ID[uD], {
          scroll: !1,
          byUser: !0
        })
      };
    let La = null;
    const xa = (DD, ED) => {
        var aD, cD;
        const mD = ED.querySelector("[data-pad-friends-column]"),
          kD = DD.getFocused();
        if (!mD || !kD || !mD.contains(kD)) return !1;
        const TD = DD.getEnabledCandidates(ED).filter((DD => !mD.contains(DD))),
          vD = wa((0, JD.z)(kD), TD.map((DD => DD.getBoundingClientRect()))),
          nD = null === (aD = La) || void 0 === aD ? void 0 : aD.deref();
        return DD.setFocus(null !== nD && void 0 !== nD && nD.isConnected ? nD : null !== (cD = TD[vD]) && void 0 !== cD ? cD : null, {
          byUser: !0
        }), !0
      },
      ia = DD => {
        const ED = (0, ID.g)(DD);
        return (0, CD.H)(ED) || Ta.t.some((DD => (0, ID.g)(DD) === ED)) ? null : ED
      },
      za = (DD, ED) => {
        const aD = ia(ED);
        return null !== aD && DD.wasPressed(aD)
      },
      fa = () => ((0, ZE.c)(), (0, ra.d)("padMenuShortcut")),
      la = () => (0, ma.g)(nD.d.get("gameState"), {
        lobbyLeaderboardInfo: ca.e.get("lobbyLeaderboardInfo"),
        lobbyManage: ca.e.get("lobbyManage")
      }),
      ha = DD => null !== DD.closest(".Dropdown-root") || null !== DD.querySelector(".Dropdown-root.is-open"),
      Ya = DD => null !== (0, Qa.e)() && "popup" !== DD.layer.kind && !qa(DD.root) && !ha(DD.root),
      Ua = (0, FD.b)(CD.eb),
      pa = (0, FD.b)(CD.eb),
      ga = (DD, ED, aD) => {
        if (((DD, ED) => {
            const aD = (0, ID.g)("chat");
            return ta(ED) && DD.isHeld(aD) ? "hold" === Ka.update(DD.wasPressed(aD), DD.isHeld(aD), performance.now(), jD.d[(0, yD.h)().tapHoldTime].wheelMs) && (uD.e.consumeButton(aD), sD.l.Ou(Ga.r), !0) : (Ka.release(), !1)
          })(ED, aD.layer.kind)) return !0;
        const cD = aD.root;
        for (const [TD, vD] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (ED.wasPressed((0, ID.g)(TD))) {
            const ED = ha(cD) ? null : qa(cD);
            if (ED) Ja(DD, cD, ED, vD);
            else if (Ya(aD)) {
              var mD;
              const ED = DD ? new Set(DD.getEnabledCandidates(cD)) : null;
              null !== (mD = (0, Qa.e)()) && void 0 !== mD && mD(vD) && DD && ED && Ba(DD, cD, ED, null)
            } else DD && Xa(DD, cD, vD);
            return !0
          } for (const [TD, vD, nD] of [
            ["menuPageUp", -1, Ua],
            ["menuPageDown", 1, pa]
          ]) {
          const aD = (0, ID.g)(TD);
          if (ED.wasPressed(aD) && nD.reset(), nD.update(ED.isHeld(aD), performance.now())) return oa(DD, cD, vD), !0
        }
        const kD = "popup" === aD.layer.kind;
        if (za(ED, "pause")) return kD || (0, Da.x)() && "menu" !== aD.layer.kind || (0, Ha.e)(fa()), !0;
        if (za(ED, "leaderboard")) {
          if ("home" === aD.layer.kind)(DD => {
            const ED = [...DD.querySelectorAll("[data-pad-notifications]")].find(zD.q);
            ED && (0, JD.c)(ED)
          })(cD);
          else if (!kD) {
            const ED = la(),
              aD = ED ? (0, ka.x)() : null,
              mD = DD && ED && null === aD && (0, aa.m)(Ea.f.stack()) ? new Set(DD.getEnabledCandidates(cD)) : null;
            (0, Da.V)(fa(), ED, aD), DD && mD && Ba(DD, cD, mD, null)
          }
          return !0
        }
        return !1
      },
      Za = (DD, ED, aD) => {
        if (ga(DD, ED, aD)) return !0;
        const cD = "home" === aD.layer.kind;
        if (ED.wasPressed((0, ID.g)("menuSecondary"))) {
          const ED = DD.getFocused(),
            mD = ED ? sa(ED) : null;
          if (mD) return (0, JD.c)(mD), !0;
          if (cD) {
            const ED = aD.root.querySelector("[data-pad-search] input");
            return ED && (0, zD.u)(ED, aD.root) ? (DD.setFocus(ED, {
              byUser: !0
            }), (0, JD.c)(ED)) : nD.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!cD || !za(ED, "inventory")) && (((DD, ED) => {
          var aD, cD;
          const mD = ED.querySelector("[data-pad-friends-column]");
          if (!mD || !(0, zD.q)(mD)) return void(0, Da.S)((0, ra.d)("padMenuShortcut"), dE.p.SOCIAL);
          if (xa(DD, ED)) return;
          const kD = null !== (aD = null === (cD = mD.querySelector("[data-pad-friends-start]")) || void 0 === cD ? void 0 : cD.getBoundingClientRect().top) && void 0 !== aD ? aD : -1 / 0,
            TD = DD.getEnabledCandidates(mD),
            vD = TD.filter((DD => DD.getBoundingClientRect().top >= kD)),
            nD = vD.length > 0 ? vD : TD,
            sD = Aa(nD.map((DD => DD.getBoundingClientRect())));
          DD.setFocus(sD >= 0 ? nD[sD] : null, {
            byUser: !0
          })
        })(DD, aD.root), !0)
      },
      Oa = DD => {
        var ED, aD, cD;
        const mD = (0, JD.A)(DD);
        if (null !== mD) return mD;
        const kD = (null !== (ED = null !== (aD = null !== (cD = DD.getAttribute("aria-label")) && void 0 !== cD ? cD : DD.getAttribute("title")) && void 0 !== aD ? aD : DD.textContent) && void 0 !== ED ? ED : "").replace(/\s+/g, " ").trim();
        return kD ? `${DD.tagName}:${kD.slice(0,100)}` : null
      };
    class da {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(DD) {
        const ED = this.history.indexOf(DD);
        if (ED >= 0) {
          for (const DD of this.history.splice(ED + 1)) this.remembered.delete(DD);
          return !0
        }
        return this.remembered.delete(DD), this.history.push(DD), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(DD) {
        this.remembered.delete(DD);
        const ED = this.history.indexOf(DD);
        ED >= 0 && this.history.splice(ED, 1)
      }
      remember(DD, ED, aD, cD) {
        const mD = Oa(ED),
          kD = (0, JD.A)(ED),
          TD = null !== kD && ((DD, ED) => {
            let aD = 0;
            for (const cD of DD.querySelectorAll("[data-pad-key], [href]"))
              if ((cD.getAttribute("data-pad-key") === ED || cD.getAttribute("href") === ED) && (aD++, aD > 1)) return !0;
            return !1
          })(aD, kD) ? Math.max(0, this.twins(cD(), kD).indexOf(ED)) : 0;
        this.remembered.set(DD, {
          element: new WeakRef(ED),
          identity: mD,
          ordinal: TD
        })
      }
      has(DD) {
        return this.remembered.has(DD)
      }
      recall(DD, ED) {
        var aD, cD;
        const mD = this.remembered.get(DD);
        if (!mD) return null;
        const kD = mD.element.deref();
        if (kD && ED.includes(kD)) return kD;
        if (null === mD.identity) return null;
        const TD = this.twins(ED, mD.identity);
        return null !== (aD = null !== (cD = TD[mD.ordinal]) && void 0 !== cD ? cD : TD[0]) && void 0 !== aD ? aD : null
      }
      twins(DD, ED) {
        return DD.filter((DD => Oa(DD) === ED))
      }
    }
    var Dc = aD(13616);
    const Ec = () => {
        var DD, ED;
        return null !== (DD = null === (ED = (0, Dc.i)()) || void 0 === ED ? void 0 : ED.root) && void 0 !== DD ? DD : null
      },
      ac = DD => DD ? {
        ...DD,
        root: Ec()
      } : null;
    let cc = null,
      mc = null,
      kc = (0, yD.h)().menuNavigation,
      Tc = null;
    const vc = new wD;
    let nc = null;
    sD.l.subscribe(yD.g, (() => {
      const DD = (0, yD.h)().menuNavigation;
      DD !== kc && (kc = DD, cc = null, mc = null)
    }));
    const sc = () => {
        var DD;
        return null !== (DD = cc) && void 0 !== DD ? DD : (0, yD.h)().menuNavigation
      },
      Ic = DD => {
        if (Cc()) {
          if (Tc = ac(DD), "hybrid" === sc()) return vc.lock(), void(mc = mc ? null : Ec());
          cc = "focus" === sc() ? "cursor" : "focus"
        }
      },
      uc = () => {
        const DD = Tc;
        return Tc = null, DD
      };
    let yc = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Sc = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const aD = yc.root === DD,
          cD = aD ? yc.firstSeenMs : ED,
          mD = yc.has || ED - cD > 1e3;
        return (!aD || !mD || ED - yc.atMs > 250) && (yc = {
          root: DD,
          firstSeenMs: cD,
          atMs: ED,
          has: (0, zD.l)(DD)
        }), yc.has
      },
      Cc = () => {
        const DD = Ec();
        return null !== DD && Sc(DD)
      },
      Fc = () => {
        const DD = (0, Dc.i)();
        return mc && (null === DD || void 0 === DD ? void 0 : DD.root) !== mc && (mc = null), (DD => {
          let {
            mode: ED,
            hasLayer: aD,
            hasCandidates: cD,
            hybridCursorEngaged: mD
          } = DD;
          return aD ? "cursor" !== ED && cD() ? "hybrid" === ED && mD ? "cursor" : "focus" : "cursor" : null
        })({
          mode: sc(),
          hasLayer: null !== DD,
          hasCandidates: () => null !== DD && Sc(DD.root),
          hybridCursorEngaged: null !== mc
        })
      },
      jc = () => "hybrid" === sc() && Cc(),
      Vc = "pad-focused";
    var ec = aD(7711),
      bc = aD(11154);
    const Wc = "[data-pad-destructive]",
      wc = `${Wc}, [data-pad-back]`,
      Mc = DD => ({
        rect: DD.getBoundingClientRect(),
        destructive: DD.matches(Wc),
        closes: null !== DD.closest("[data-pad-close-button]"),
        unavailable: DD.matches("[data-pad-unavailable]")
      }),
      Ac = DD => {
        let {
          destructive: ED,
          closes: aD,
          unavailable: cD
        } = DD;
        return ED ? aD ? 2 : 3 : cD ? 1 : 0
      },
      Pc = DD => {
        let ED = -1;
        for (let aD = 0; aD < DD.length; aD++) {
          if (ED < 0) {
            ED = aD;
            continue
          }
          const cD = DD[aD],
            mD = DD[ED];
          Ac(cD) === Ac(mD) ? Ma(cD.rect, mD.rect) < 0 && (ED = aD) : Ac(cD) < Ac(mD) && (ED = aD)
        }
        return ED
      },
      Nc = "[data-pad-tabs]",
      Gc = "[data-pad-tab]",
      tc = (DD, ED) => {
        const aD = DD.querySelector(`${Gc}[data-pad-selected='true']`);
        return aD && ED.includes(aD) ? aD : null
      },
      Kc = (DD, ED) => {
        for (let aD = DD.parentElement; aD && ED.contains(aD); aD = aD.parentElement)
          for (const ED of aD.querySelectorAll("[data-pad-tab-panel]"))
            if (!ED.contains(DD)) return ED;
        return null
      };
    class Hc {
      constructor() {
        this.contentReturn = null
      }
      redirect(DD, ED, aD, cD) {
        var mD, kD;
        const TD = DD.closest(Nc),
          vD = ED.closest(Nc);
        var nD;
        if (vD && vD !== TD) return TD || (this.contentReturn = new WeakRef(DD)), null !== (nD = tc(vD, aD)) && void 0 !== nD ? nD : ED;
        const sD = TD && !vD ? Kc(TD, cD) : null;
        if (null === sD || void 0 === sD || !sD.contains(ED)) return ED;
        const ID = null === (mD = this.contentReturn) || void 0 === mD ? void 0 : mD.deref();
        return ID && sD.contains(ID) && aD.includes(ID) ? ID : null !== (kD = this.pickRegionStart(sD, (0, ND.k)(ED, "y", cD), aD)) && void 0 !== kD ? kD : ED
      }
      findTabContent(DD, ED, aD) {
        const cD = DD.closest(Nc);
        if (!cD || !DD.matches(Gc) || cD.contains(ED)) return null;
        const mD = Kc(cD, aD);
        return null !== mD && void 0 !== mD && mD.contains(ED) ? mD : null
      }
      pickContentStart(DD, ED, aD) {
        return this.contentReturn = null, this.pickRegionStart(DD, (0, ND.k)(DD, "y", aD), ED)
      }
      backToStrip(DD, ED, aD) {
        if (DD.closest(Nc)) return null;
        const cD = qa(aD);
        for (const kD of aD.querySelectorAll(Nc)) {
          var mD;
          if (Number(kD.dataset.padTabs) <= 1 || kD === cD) continue;
          const TD = tc(kD, ED);
          if (TD && null !== (mD = Kc(kD, aD)) && void 0 !== mD && mD.contains(DD)) return this.contentReturn = new WeakRef(DD), TD
        }
        return null
      }
      pickRegionStart(DD, ED, aD) {
        const cD = (0, ND.m)(ED),
          mD = DD => {
            const ED = aD.filter((ED => DD.contains(ED) && !ED.closest(Nc) && (0, ND.q)(ED.getBoundingClientRect(), cD))),
              mD = Pc(ED.map(Mc));
            return mD >= 0 ? ED[mD] : null
          };
        for (const kD of (0, zD.i)(DD)) {
          const DD = mD(kD);
          if (DD) return DD
        }
        for (const kD of DD.querySelectorAll(Nc)) {
          const DD = tc(kD, aD);
          if (DD) return DD
        }
        return mD(DD)
      }
    }
    const Qc = "[data-pad-default-focus], .Dropdown-option.is-selected",
      rc = ".Dropdown-root.is-open > .Dropdown-menu",
      qc = "[data-pad-no-step-in]",
      Bc = "[data-pad-tabs]",
      Jc = "[data-pad-press-area]",
      Rc = DD => {
        let ED = DD;
        for (let aD = 0; ED && aD <= 4; aD++, ED = ED.parentElement) {
          const aD = ED.querySelector(".CircleInfo");
          if (aD) return ED === DD || ED.querySelectorAll(zD.d).length <= 1 ? aD : null;
          if (ED !== DD && ED.querySelectorAll(zD.d).length > 1) return null
        }
        return null
      },
      Xc = (DD, ED, aD) => {
        (0, JD.p)(DD, ED, aD);
        const cD = null !== DD && void 0 !== DD && DD.isConnected ? Rc(DD) : null,
          mD = Rc(ED);
        cD !== mD && (0, JD.p)(cD, mD, mD ? (0, JD.z)(mD) : aD, {
          leaveBelow: DD,
          enterBelow: ED
        })
      },
      oc = DD => DD.getBoundingClientRect(),
      Lc = (DD, ED, aD) => {
        const cD = new Set(aD);
        for (let mD = DD; mD; mD = mD === ED ? null : mD.parentElement)
          if (cD.has(mD)) return mD;
        return null
      },
      xc = (DD, ED) => !DD.root || DD.root === ED || ED.matches(rc) && DD.root.contains(ED);
    const ic = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new da, this.tabStripNav = new Hc, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, FD.b)(CD.w), this.dpadRepeats = new Map(CD.C.map((DD => [DD, (0, FD.b)(CD.G)]))), this.stickRepeat = new CD.b((0, FD.b)(CD.jb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const DD = uD.e.register({
            name: "focus",
            isActive: () => (0, SD.l)() && "focus" === Fc(),
            onFrame: DD => {
              this.onFrame(DD)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: DD => (0, uD.g)(DD) || DD === (0, ID.g)("menuConfirm") && (0, JD.D)((0, SD.d)())
          }),
          ED = (0, Dc.m)((DD => {
            const ED = (0, Dc.s)(DD);
            null === DD.memoryKey && this.memory.forget(ED), ED === this.layerKey && (this.layerKey = null)
          }));
        let aD = -1 / 0;
        const cD = TD.i.onFrame((DD => {
            (0, SD.l)() || DD.timestampMs - aD < 100 || (aD = DD.timestampMs, (0, Dc.i)())
          })),
          mD = DD => {
            DD.isTrusted && DD.target instanceof Element && TD.i.getActivePad() && this.noteChosenStop(DD.target)
          };
        return document.addEventListener("click", mD, !0), () => {
          DD(), ED(), cD(), document.removeEventListener("click", mD, !0), this.deactivate()
        }
      }
      noteChosenStop(DD) {
        var ED, aD;
        const cD = (0, Dc.i)();
        if (!cD || !cD.root.contains(DD)) return;
        const mD = null !== (ED = null === (aD = DD.closest(".Dropdown-root")) || void 0 === aD ? void 0 : aD.querySelector(".Dropdown-control")) && void 0 !== ED ? ED : DD,
          kD = Lc(mD, cD.root, this.getEnabledCandidates(cD.root));
        if (!kD) return;
        const TD = (0, Dc.s)(cD.layer);
        TD === this.layerKey && cD.root === this.layerRoot || this.beginLayer(cD, TD), this.wasActive ? this.setFocus(kD, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = kD, this.lastFocusedCentre = (0, JD.z)(kD), this.rememberFocus(kD), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
      deactivate() {
        var DD;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const DD of this.dpadRepeats.values()) DD.reset();
          this.stickRepeat.reset(), null !== (DD = this.focused) && void 0 !== DD && DD.isConnected && Xc(this.focused, null, (0, JD.z)(this.focused)), this.notify()
        }
      }
      setFocus(DD) {
        var ED;
        let {
          scroll: aD = !0,
          byUser: cD = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (cD && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), DD === this.focused) return;
        const mD = null !== (ED = this.focused) && void 0 !== ED && ED.isConnected ? this.focused : null;
        if (this.focused = DD, DD) {
          aD && (DD.classList.add(Vc), DD.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), cD && ((DD, ED) => {
            const aD = ED.closest("[data-pad-friends-column]");
            aD && DD && !aD.contains(DD) && (La = new WeakRef(DD))
          })(mD, DD);
          const ED = (0, JD.z)(DD);
          this.lastFocusedCentre = ED, this.movedInLayer && this.rememberFocus(DD), Xc(mD, DD, ED), "false" === DD.getAttribute("aria-pressed") && DD.closest("[data-pad-select-on-focus]") && (0, JD.c)(DD)
        } else mD && Xc(mD, null, (0, JD.z)(mD));
        this.notify()
      }
      rememberFocus(DD) {
        const ED = this.layerRoot;
        this.layerKey && ED && this.memory.remember(this.layerKey, DD, ED, (() => this.getEnabledCandidates(ED)))
      }
      noteCursorActivation(DD) {
        const ED = (0, Dc.i)();
        if (!ED || !ED.root.contains(DD)) return;
        const aD = this.getEnabledCandidates(ED.root),
          cD = new Set(aD);
        let mD = DD;
        for (; mD && !cD.has(mD);) mD = mD === ED.root ? null : mD.parentElement;
        if (!(mD instanceof HTMLElement)) return;
        const kD = (0, Dc.s)(ED.layer);
        this.memory.enter(kD), this.memory.remember(kD, mD, ED.root, (() => aD))
      }
      notePageEnteredByCursor(DD) {
        return this.memory.enter(DD)
      }
      recallStop(DD, ED) {
        return this.findRemembered(DD, ED)
      }
      focusWhenFound(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: DD,
          untilMs: performance.now() + ED,
          holdWhile: aD
        }
      }
      getEnabledCandidates(DD) {
        return (0, zD.h)(DD).filter((DD => !(0, zD.y)(DD)))
      }
      onFrame(DD) {
        var ED;
        const aD = (0, Dc.i)();
        if (!aD) return;
        const cD = null !== (ED = this.findOpenDropdown(aD)) && void 0 !== ED ? ED : aD,
          mD = performance.now(),
          kD = (0, Dc.s)(cD.layer);
        if (kD !== this.layerKey || cD.root !== this.layerRoot) {
          const ED = this.focused;
          if (null !== this.layerKey && cD.root === this.layerRoot && ED && (0, zD.u)(ED, cD.root)) this.continueLayer(kD, ED), this.wasActive || this.resume(cD.root, mD);
          else {
            const ED = !this.wasActive && !DD.wokeDevice,
              TD = "death" === this.layerKind || ED,
              vD = this.enterLayer(cD, kD);
            "popup" !== cD.layer.kind || cD !== aD || vD ? "menu" === cD.layer.kind && TD && "inGame" === nD.d.get("gameState") && !(0, ZE.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = mD + ec.c) : (this.pressGuardExtends = ED, this.pressGuardUntilMs = mD + (ED ? ec.c : TD ? 500 : 250))
          }
        } else this.wasActive || this.resume(cD.root, mD);
        if (this.layerKind = cD.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), DD.wokeDevice && this.focusPointedStop(cD.root), this.validateFocus(cD, mD), mD < this.pressGuardUntilMs && this.pressGuardExtends && (DD.wasPressed((0, ID.g)("menuConfirm")) || DD.wasPressed((0, ID.g)("menuBack"))) && (this.pressGuardUntilMs = mD + ec.c), mD >= this.pressGuardUntilMs && this.handleButtons(DD, cD)) return;
        const TD = "hybrid" === sc();
        if (TD && (DD => {
            const ED = Ec();
            return ED !== nc && (nc = ED, vc.lock()), vc.update(DD, (0, yD.h)().moveDeadzone)
          })(DD.leftStick)) return vD = this.getHandoff(), Tc = ac(vD), mc = Ec(), void uD.e.handOffHeldInput();
        var vD;
        this.handleDirections(DD, cD, mD, !TD), this.handleScroll(DD, cD)
      }
      findOpenDropdown(DD) {
        const ED = DD.root.querySelector(rc);
        if (!ED || !(0, zD.q)(ED)) return null;
        let aD = this.dropdownLayers.get(ED);
        return aD || (this.dropdownLayerCounter++, aD = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: DD.layer.kind,
          getRoot: () => ED,
          close: () => {
            (0, JD.l)(ED)
          },
          memoryKey: null
        }, this.dropdownLayers.set(ED, aD)), {
          layer: aD,
          root: ED,
          order: DD.order
        }
      }
      focusPointedStop(DD) {
        const ED = (0, SD.d)(),
          aD = ED ? document.elementFromPoint(ED.x, ED.y) : null;
        if (!aD || !DD.contains(aD)) return;
        const cD = Lc(aD, DD, this.getEnabledCandidates(DD));
        cD && this.setFocus(cD, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(DD, ED) {
        const aD = this.beginLayer(DD, ED),
          cD = uc();
        return cD && xc(cD, DD.root) ? (this.takeOver(DD.root, cD, this.enteredLayerAtMs), aD) : (this.restoreLayerFocus(DD.root, aD), aD)
      }
      beginLayer(DD, ED) {
        return this.layerKey = ED, this.layerRoot = DD.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(ED)
      }
      restoreLayerFocus(DD, ED) {
        const aD = ED && this.layerKey ? this.findRemembered(DD, this.layerKey) : null;
        this.restoredFromMemory = null !== aD, this.setFocus(null !== aD && void 0 !== aD ? aD : this.pickInitial(DD, {
          waitForContent: !0
        }))
      }
      continueLayer(DD, ED) {
        this.layerKey = DD;
        const aD = this.memory.enter(DD);
        this.restoreOnFocusLoss = aD, this.movedInLayer && !aD && this.rememberFocus(ED)
      }
      resume(DD, ED) {
        var aD;
        const cD = uc();
        cD && xc(cD, DD) ? this.takeOver(DD, cD, ED) : null !== (aD = this.focused) && void 0 !== aD && aD.isConnected && Xc(null, this.focused, (0, JD.z)(this.focused))
      }
      pickPreferred(DD) {
        var ED;
        return null !== (ED = this.layerKey ? this.findRemembered(DD, this.layerKey) : null) && void 0 !== ED ? ED : this.pickInitial(DD, {
          waitForContent: !0
        })
      }
      findRemembered(DD, ED) {
        return this.memory.has(ED) ? this.memory.recall(ED, this.getEnabledCandidates(DD)) : null
      }
      getHandoff() {
        var DD, ED, aD;
        const cD = null !== (DD = this.focused) && void 0 !== DD && DD.isConnected ? this.focused : null,
          mD = null !== (ED = this.layerRoot) && void 0 !== ED && ED.isConnected ? this.layerRoot : null;
        return {
          point: cD ? (0, JD.z)(cD) : null !== (aD = this.lastFocusedCentre) && void 0 !== aD ? aD : this.getLayerStartPoint(mD),
          element: cD,
          direction: null
        }
      }
      getLayerStartPoint(DD) {
        if (!DD) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const ED = this.pickInitial(DD, {
          includeDisabled: !0
        });
        return (0, JD.z)(null !== ED && void 0 !== ED ? ED : DD)
      }
      takeOver(DD, ED, aD) {
        const {
          element: cD,
          direction: mD,
          point: kD
        } = ED, TD = cD instanceof HTMLElement && (0, zD.u)(cD, DD) ? cD : null;
        if (!mD) {
          const ED = this.focused;
          return TD ? this.setFocus(TD, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(DD, kD), void(this.focused && this.focused === ED && this.focused.isConnected && Xc(null, this.focused, (0, JD.z)(this.focused)))
        }
        if (this.dpadRepeats.get(mD).update(!0, aD), TD) return this.setFocus(TD, {
          scroll: !1,
          byUser: !0
        }), void this.move(DD, mD, aD, !0);
        const vD = this.getEnabledCandidates(DD),
          nD = vD.map(oc),
          sD = ja(new DOMRect(kD.x, kD.y, 0, 0), nD, mD),
          ID = sD >= 0 ? sD : wa(kD, nD);
        this.setFocus(ID >= 0 ? vD[ID] : this.pickInitial(DD), {
          byUser: !0
        })
      }
      focusNearest(DD, ED) {
        const aD = this.getEnabledCandidates(DD),
          cD = wa(ED, aD.map(oc));
        this.setFocus(cD >= 0 ? aD[cD] : this.pickInitial(DD), {
          byUser: !0
        })
      }
      pickDefault(DD) {
        let {
          includeDisabled: ED = !1,
          exclude: aD = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cD = [...DD.querySelectorAll(Qc)].filter((cD => (null === aD || void 0 === aD || !aD.has(cD)) && (ED ? (0, zD.A)(cD, DD) : (0, zD.u)(cD, DD)))),
          mD = Pc(cD.map(Mc));
        return mD >= 0 ? cD[mD] : null
      }
      pickNewAreaStart(DD, ED) {
        const aD = [...DD.querySelectorAll(Jc)].filter(zD.q);
        for (const cD of [...(0, zD.i)(DD), ...aD]) {
          if (ED.has(cD)) continue;
          const DD = this.getEnabledCandidates(cD),
            aD = Pc(DD.map(Mc));
          if (aD >= 0) return DD[aD]
        }
        return null
      }
      pickInitial(DD) {
        let {
          includeDisabled: ED = !1,
          waitForContent: aD = !1,
          enteredAtMs: cD = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const mD = this.pickDefault(DD, {
          includeDisabled: ED
        });
        if (mD) return mD;
        const kD = DD => ED ? (0, zD.h)(DD) : this.getEnabledCandidates(DD);
        let TD = [];
        for (const yD of (0, zD.i)(DD))
          if (TD = kD(yD), TD.length > 0) break;
        if (0 === TD.length) {
          if (aD && performance.now() - cD < 1e4 && (0, zD.n)(DD)) return null;
          TD = kD(DD)
        }
        const vD = TD.map(oc),
          nD = (0, ND.m)(null),
          sD = TD.filter(((DD, ED) => (0, ND.q)(vD[ED], nD))),
          ID = sD.length > 0 ? sD : TD,
          uD = Pc(ID.map(Mc));
        return uD >= 0 ? ID[uD] : null
      }
      validateFocus(DD, ED) {
        if (this.pendingFocus) {
          var aD, cD;
          const mD = this.pendingFocus.find();
          if (mD && (0, zD.u)(mD, DD.root)) return this.pendingFocus = null, void this.setFocus(mD, {
            byUser: !0
          });
          ED > this.pendingFocus.untilMs && (null === (aD = (cD = this.pendingFocus).holdWhile) || void 0 === aD || !aD.call(cD)) && (this.pendingFocus = null)
        }
        const mD = this.focused,
          kD = !!mD && (0, zD.u)(mD, DD.root);
        if (!(!kD && mD && mD === this.lastActivated && ED - this.lastActivatedAtMs < 5e3 && DD.root.contains(mD) && (0, zD.q)(mD) && (0, zD.y)(mD))) {
          if (!kD && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = ED, void this.restoreLayerFocus(DD.root, !0);
          if ((!kD || !this.movedInLayer && !this.scrolledInLayer) && !(ED - this.lastRefocusCheckMs < (kD ? 200 : 50)))
            if (this.lastRefocusCheckMs = ED, kD) {
              const aD = ED - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(DD.root) : null,
                cD = null !== aD && void 0 !== aD ? aD : this.restoredFromMemory ? null : this.pickDefault(DD.root);
              cD && cD !== mD && this.setFocus(cD)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const ED = this.pendingFocus;
                return this.focusNearest(DD.root, this.lastFocusedCentre), void(this.pendingFocus = ED)
              }
              this.setFocus(this.pickPreferred(DD.root))
            }
        }
      }
      handleButtons(DD, ED) {
        if (DD.wasPressed((0, ID.g)("menuToggleCursor"))) return Ic(this.getHandoff()), !0;
        if (DD.wasPressed((0, ID.g)("menuBack"))) {
          const DD = (0, JD.l)(ED.root);
          return DD ? this.setFocus(DD, {
            byUser: !0
          }) : xa(this, ED.root) || ((0, JD.f)(ED.root) ? this.returnToOpener(ED.root) : this.backToStrip(ED.root) || (0, Dc.e)()), !0
        }
        const aD = (0, ID.g)("menuConfirm");
        var cD, mD, kD;
        DD.wasPressed(aD) && (this.confirmPressedOn = null !== (cD = this.focused) && void 0 !== cD && cD.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (mD = null === (kD = this.focused) || void 0 === kD ? void 0 : kD.getAttribute("data-pad-repeat")) && void 0 !== mD ? mD : null, this.confirmRepeated = DD.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (DD.wasReleased(aD)) {
          const DD = this.confirmPressedOn;
          if (this.confirmPressedOn = null, DD && !this.confirmRepeated && DD === this.focused && DD.isConnected && !(0, zD.y)(DD)) {
            const aD = DD.matches("[data-pad-tab]") ? DD.closest(Bc) : null;
            aD ? this.enterTab(DD, aD, ED.root, performance.now()) : this.activate(DD)
          }
          return !0
        }
        return this.repeatConfirm(DD, aD), Za(this, DD, ED)
      }
      repeatConfirm(DD, ED) {
        const aD = this.confirmPressedOn;
        aD && null !== this.confirmRepeatKey && DD.isHeld(ED) && (aD === this.focused && aD.isConnected && !(0, zD.y)(aD) && aD.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? aD.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, OE.h)((() => {
          this.activate(aD)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(DD) {
        const ED = this.focused;
        if (!(0, yD.h)().menuBackToCategories) return !1;
        const aD = null !== ED && void 0 !== ED && ED.isConnected ? this.tabStripNav.backToStrip(ED, this.getEnabledCandidates(DD), DD) : null;
        return aD && this.setFocus(aD, {
          byUser: !0
        }), null !== aD
      }
      returnToOpener(DD) {
        const ED = this.lastActivatedKey;
        ED && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var aD;
          return null !== (aD = this.getEnabledCandidates(DD).find((DD => (0, JD.A)(DD) === ED))) && void 0 !== aD ? aD : null
        })))
      }
      activate(DD) {
        var ED;
        if ((0, bc.e)(DD) || (0, JD.C)(DD)) return;
        this.lastActivatedKey = null !== (ED = (0, JD.A)(DD)) && void 0 !== ED ? ED : this.lastActivatedKey, this.lastActivated = DD, this.lastActivatedAtMs = performance.now(), this.rememberFocus(DD);
        const aD = this.layerRoot;
        if (aD) {
          const ED = new Set(aD.querySelectorAll(Qc)),
            cD = new Set(aD.querySelectorAll(`[data-pad-initial-area], ${Jc}`)),
            mD = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var mD;
            return (0, zD.u)(DD, aD) ? null : null !== (mD = this.pickDefault(aD, {
              exclude: ED
            })) && void 0 !== mD ? mD : this.pickNewAreaStart(aD, cD)
          }), 5e3, (() => DD.isConnected && (0, zD.y)(DD) && performance.now() - mD < 6e4))
        }(0, JD.c)(DD), (0, JD.i)(DD)
      }
      handleDirections(DD, ED, aD, cD) {
        const mD = ta(ED.layer.kind) ? (0, ID.g)("chat") : null;
        for (const vD of CD.C) {
          this.dpadRepeats.get(vD).update(DD.isHeld(vD), aD) && (vD !== mD || DD.wasPressed(vD)) && this.move(ED.root, vD, aD, !0)
        }
        const kD = cD ? (0, CD.m)(DD.leftStick, (0, yD.h)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          TD = this.stickRepeat.update((0, CD.nb)(kD), aD);
        if (TD && this.move(ED.root, TD, aD, !0), this.retryMove && aD >= this.retryMove.atMs) {
          const {
            direction: DD
          } = this.retryMove;
          this.retryMove = null, this.move(ED.root, DD, aD, !1)
        }
      }
      move(DD, ED, aD, cD) {
        var mD;
        let kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (mD = this.tabOpenWait) || void 0 === mD ? void 0 : mD.wait) && ED === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const TD = this.focused;
        if (!TD || !TD.isConnected) {
          const ED = this.pickInitial(DD);
          return void(ED && this.setFocus(ED, {
            byUser: !0
          }))
        }
        const vD = "Left" === ED || "Right" === ED,
          nD = vD ? (0, bc.e)(TD) : null;
        if (nD) return void nD.adjust("Left" === ED ? -1 : 1);
        const sD = DD => null !== DD.closest("[data-pad-friends-column]"),
          ID = sD(TD),
          uD = oc(TD),
          yD = vD || TD.closest(Bc) ? null : (DD => {
            const ED = new Map;
            return aD => {
              const cD = aD.closest(Bc);
              if (!cD) return !1;
              let mD = ED.get(cD);
              if (void 0 === mD) {
                const aD = oc(cD);
                mD = Fa(DD, aD) && (aD.right <= DD.left || aD.left >= DD.right), ED.set(cD, mD)
              }
              return mD
            }
          })(uD),
          SD = null !== TD.closest(qc),
          CD = this.getEnabledCandidates(DD).filter((DD => DD !== TD && (vD || sD(DD) === ID) && !(null !== yD && void 0 !== yD && yD(DD)) && (SD || !DD.closest(qc)))),
          FD = CD.map(oc),
          jD = (0, ND.k)(TD, "y", DD),
          VD = (0, ND.m)(jD);
        if (!kD && !(0, ND.q)(uD, VD)) {
          const DD = CD.filter(((DD, ED) => (0, ND.q)(FD[ED], VD)));
          if (DD.length > 0) {
            const ED = {
              x: VD.left + VD.width / 2,
              y: VD.top + VD.height / 2
            };
            return void this.setFocus(DD[wa(ED, DD.map(oc))], {
              byUser: !0
            })
          }
        }
        const eD = vD ? ((DD, ED, aD) => {
            const cD = oc(DD),
              mD = DD.closest(Bc),
              kD = mD ? oc(mD) : null;
            return ED.map(((ED, TD) => {
              const vD = aD[TD];
              if (vD.bottom > cD.top && vD.top < cD.bottom) return !0;
              const nD = ED.closest(Bc);
              if (mD && kD) return nD !== mD && (null !== nD || vD.bottom <= kD.top || vD.top >= kD.bottom);
              if (nD) return !Fa(cD, oc(nD));
              let sD = DD;
              for (let aD = DD.parentElement; aD && !aD.contains(ED); aD = aD.parentElement) sD = aD;
              const ID = oc(sD);
              return vD.right > ID.left && vD.left < ID.right
            }))
          })(TD, CD, FD) : void 0,
          bD = vD && !TD.closest(Bc) ? (DD => DD.map((DD => !DD.closest(wc))))(CD) : void 0,
          WD = ((DD, ED) => {
            const aD = [];
            for (let mD = DD; mD; mD = mD.parentElement) aD.push(mD);
            const cD = new Map;
            return aD.forEach(((DD, ED) => {
              cD.set(DD, aD.length - 1 - ED)
            })), ED.map((DD => {
              for (let ED = DD; ED; ED = ED.parentElement) {
                const DD = cD.get(ED);
                if (void 0 !== DD) return DD
              }
              return -1
            }))
          })(TD, CD),
          wD = vD ? "x" : "y",
          MD = (0, ND.k)(TD, wD, DD);
        let AD = ja(uD, FD, ED, WD, eD, bD);
        if (AD >= 0 && MD && !MD.contains(CD[AD])) {
          const DD = CD.flatMap(((DD, ED) => MD.contains(DD) ? [ED] : [])),
            aD = ED => ED && DD.map((DD => ED[DD])),
            cD = ja(uD, DD.map((DD => FD[DD])), ED, DD.map((DD => WD[DD])), aD(eD), aD(bD));
          AD = cD >= 0 ? DD[cD] : AD
        }
        if (AD >= 0) return void this.moveTo(TD, CD[AD], CD, DD, ED, kD);
        if (!cD) return;
        const PD = "Right" === ED || "Down" === ED ? 1 : -1;
        if (MD && (0, ND.e)(MD, wD, PD)) {
          const DD = "y" === wD ? MD.clientHeight : MD.clientWidth;
          (0, ND.u)(MD, wD, PD * DD * .5), this.retryMove = {
            direction: ED,
            atMs: aD + 80
          }
        }
      }
      moveTo(DD, ED, aD, cD, mD, kD) {
        const TD = this.tabStripNav.findTabContent(DD, ED, cD);
        TD && "true" !== DD.dataset.padSelected ? this.openTab(DD, TD, cD, mD) : kD && !TD || this.setFocus(this.tabStripNav.redirect(DD, ED, aD, cD), {
          byUser: !0
        })
      }
      openTab(DD, ED, aD, cD) {
        (0, JD.c)(DD), this.focusWhenFound((() => "true" !== DD.dataset.padSelected ? null : this.tabStripNav.pickContentStart(ED, this.getEnabledCandidates(aD), aD)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: cD
        }
      }
      enterTab(DD, ED, aD, cD) {
        this.move(aD, (DD => {
          const ED = [...DD.querySelectorAll(Gc)].filter((ED => ED.closest(Nc) === DD));
          if (ED.length >= 2) {
            const DD = ED[0].getBoundingClientRect(),
              aD = ED[1].getBoundingClientRect();
            return Math.abs(aD.top - DD.top) > Math.abs(aD.left - DD.left) ? "Right" : "Down"
          }
          const aD = DD.getBoundingClientRect();
          return aD.height > aD.width ? "Right" : "Down"
        })(ED), cD, !1, !0), this.focused !== DD || this.pendingFocus || this.activate(DD)
      }
      handleScroll(DD, ED) {
        const aD = (0, CD.m)(DD.rightStick, .2);
        if (0 === aD.x && 0 === aD.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const cD = DD.dtMs / 1e3;
        for (const kD of ["x", "y"]) {
          var mD;
          const DD = aD[kD];
          if (0 === DD) continue;
          const TD = null !== (mD = (0, ND.k)(this.focused, kD, ED.root)) && void 0 !== mD ? mD : (0, ND.g)(ED.root, kD);
          if (!TD) continue;
          const vD = Math.sign(DD) * DD * DD * 1500 * cD + this.scrollRemainder[kD],
            nD = Math.trunc(vD);
          this.scrollRemainder[kD] = vD - nD, 0 !== nD && ((0, ND.u)(TD, kD, nD), this.scrolledInLayer = !0)
        }
      }
    };
    var zc = aD(13132);
    var fc = aD(13624),
      lc = aD(13628);
    const hc = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Yc = {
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
          ...hc,
          minIntervalMs: 1e3
        },
        preview: {
          ...hc,
          minIntervalMs: 0
        }
      };
    const Uc = new class {
        constructor(DD) {
          this.deps = DD, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = DD => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", DD))
          }
        }
        play(DD, ED) {
          const aD = Yc[DD];
          if (!this.deps.isVibrationOn() || aD.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const cD = this.lastPlayedMs[DD];
          if (void 0 !== cD && ED - cD < aD.minIntervalMs) return !1;
          const mD = this.deps.getActuator();
          if (!mD) return !1;
          this.lastPlayedMs[DD] = ED;
          const {
            duration: kD,
            strongMagnitude: TD,
            weakMagnitude: vD
          } = aD;
          try {
            mD.playEffect("dual-rumble", {
              duration: kD,
              strongMagnitude: TD,
              weakMagnitude: vD
            }).catch(this.logFailure)
          } catch (nD) {
            this.logFailure(nD)
          }
          return !0
        }
      }({
        getActuator: () => (DD => {
          const ED = null === DD || void 0 === DD ? void 0 : DD.vibrationActuator;
          return "function" === typeof(null === ED || void 0 === ED ? void 0 : ED.playEffect) ? ED : null
        })(TD.i.getActiveGamepad()),
        isVibrationOn: () => (0, yD.h)().vibration,
        isPadInUse: SD.l
      }),
      pc = DD => {
        Uc.play(DD, performance.now())
      };
    var gc = aD(13138),
      Zc = aD(6422),
      Oc = aD(759),
      dc = aD(44),
      Dm = aD(1254);
    class Em {
      constructor(DD) {
        this.deps = DD
      }
      check() {
        let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const ED = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!ED) return "skipped";
        const aD = DD ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === aD || this.deps.readReportedVisitId() === aD ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(aD), this.deps.report(ED, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const am = "controllerUsageReportedVisit";
    var cm = aD(1870),
      mm = aD(2478),
      km = aD(2e3),
      Tm = aD(1559);
    const nm = DD => ({
        translationKey: `controller:${DD}`
      }),
      sm = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: nm("padButtonView"),
        Menu: nm("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: nm("padButtonDpadUp"),
        Down: nm("padButtonDpadDown"),
        Left: nm("padButtonDpadLeft"),
        Right: nm("padButtonDpadRight"),
        Home: nm("padButtonHome"),
        LeftStick: nm("padButtonLeftStick"),
        RightStick: nm("padButtonRightStick")
      },
      Im = {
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
          View: nm("padButtonCreate"),
          Menu: nm("padButtonOptions")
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
      um = (DD, ED) => {
        var aD;
        const cD = null !== (aD = Im[DD][ED]) && void 0 !== aD ? aD : sm[ED];
        return "string" === typeof cD ? cD : (0, mD.z)(Tm.g.get().getCurrentLanguageCode(), cD.translationKey)
      },
      ym = DD => {
        let {
          glyph: ED,
          family: aD,
          className: cD
        } = DD;
        const mD = (0, SD.B)(),
          kD = null !== aD && void 0 !== aD ? aD : mD,
          TD = (0, gc.h)(kD, ED);
        return (0, HD.jsx)("span", {
          className: KD()("ControllerGlyph", cD),
          role: "img",
          "aria-label": um(kD, ED),
          style: {
            "--pad-glyph-mask": `url(${TD})`,
            "--pad-glyph-aspect": (0, gc.e)(kD, ED)
          }
        })
      };
    var Sm = aD(2729);
    const Cm = DD => {
      let {
        action: ED
      } = DD;
      const {
        t: aD
      } = (0, mD.H)();
      switch (ED.kind) {
        case "reload":
          return (0, HD.jsx)("span", {
            children: aD("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, HD.jsx)(Sm.c, {
            text: ED.description ? [{
              icon: ED.icon
            }, ` ${ED.description}`] : [{
              icon: ED.icon
            }]
          });
        case "touchButton":
          return (0, HD.jsx)(Sm.c, {
            text: ED.label
          })
      }
    };
    var Fm = aD(13631);
    const jm = DD => {
      let {
        hold: ED
      } = DD;
      return (0, HD.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${ED.holdMs}ms`
        },
        children: (0, HD.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, ED.id)
    };
    var Vm = aD(13649),
      em = aD(13658),
      bm = aD(13661),
      Wm = aD(13640);
    const wm = () => {
        const {
          gameState: DD
        } = (0, nD.n)(["gameState"]), ED = (0, SD.x)(), [cD, mD] = (0, GD.useState)(!1), [kD, TD] = (0, GD.useState)(!1);
        return (0, GD.useEffect)((() => {
          "inGame" === DD && mD(!0)
        }), [DD]), (0, GD.useEffect)((() => {
          if (!cD) return;
          let DD = null,
            ED = !1;
          return Promise.all([aD.e(103), aD.e(102), aD.e(123), aD.e(349), aD.e(350), aD.e(112), aD.e(125), aD.e(333)]).then((() => aD(44737))).then((DD => DD.startWasmPadGameplay)).then((aD => {
            ED || (DD = aD())
          })).catch((DD => {
            console.error("Pad gameplay failed to load", DD), ED || TD(!0)
          })), () => {
            var aD;
            ED = !0, null === (aD = DD) || void 0 === aD || aD()
          }
        }), [cD]), (0, GD.useEffect)((() => {
          kD && ED && (TD(!1), cm.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((DD => {
            !0 === DD && (0, mm.reloadBloxd)()
          })))
        }), [kD, ED]), (0, HD.jsxs)(HD.Fragment, {
          children: [(0, HD.jsx)(Mm, {}), (0, HD.jsx)(Am, {}), (0, HD.jsx)(Pm, {})]
        })
      },
      Mm = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, SD.x)(), {
          gameState: aD,
          isUiHidden: cD
        } = (0, nD.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: kD
        } = (0, yD.o)(), TD = (0, Fm.l)(), vD = (0, Fm.n)(), [sD, uD] = (0, GD.useState)(bm.e);
        return (0, km.e)(Wm.i, uD), !ED || kD || cD || "inGame" !== aD || !TD && !sD ? null : (0, HD.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [TD && (0, HD.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, HD.jsx)(ym, {
              glyph: (0, ID.g)("actionButton")
            }), (0, HD.jsx)(Cm, {
              action: TD
            }), vD && (0, HD.jsx)("span", {
              className: "PadActionHintMore",
              children: DD("controller:gameplayActionWheelHint")
            })]
          }), sD && (0, HD.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, HD.jsx)(ym, {
              glyph: (0, ID.g)("pickBlock")
            }), (0, HD.jsx)("span", {
              children: DD("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      Am = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, SD.x)(), {
          gameState: aD,
          isUiHidden: cD
        } = (0, nD.n)(["gameState", "isUiHidden"]), [kD, TD] = (0, GD.useState)(Vm.e);
        return (0, km.e)(Wm.g, TD), ED && !cD && "inGame" === aD && kD ? (0, HD.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, HD.jsx)("span", {
            children: DD("controller:gameplayDropStack")
          }), (0, HD.jsx)(jm, {
            hold: kD
          })]
        }) : null
      },
      Pm = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, SD.x)(), {
          gameState: aD,
          isUiHidden: cD
        } = (0, nD.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: kD
        } = (0, yD.o)(), [TD, vD] = (0, GD.useState)(em.c);
        return (0, km.e)(Wm.f, vD), ED && !cD && "inGame" === aD && TD ? (0, HD.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!kD && (0, HD.jsx)(ym, {
            glyph: (0, ID.g)("attack")
          }), (0, HD.jsx)("span", {
            children: DD("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Nm = aD(13664),
      Gm = aD(4967),
      tm = aD(13122);
    const Km = DD => DD && !(0, Nm.e)(ca.e.get("shopInfo")),
      Hm = () => {
        const DD = "inGame" === (0, nD.n)(["gameState"]).gameState;
        return (0, Gm.k)("shopInfo", (() => {
          (0, tm.h)(Km(DD))
        })), (0, GD.useEffect)((() => {
          (0, tm.h)(Km(DD))
        }), [DD]), null
      },
      Qm = () => {
        const {
          t: DD
        } = (0, mD.H)(), {
          hideButtonHints: ED
        } = (0, yD.o)();
        (0, SD.B)();
        const aD = (0, KE.h)();
        return (0, GD.useEffect)((() => (() => {
          const DD = uD.e.register({
              name: "inventory",
              isActive: pE.isActive,
              onFrame: pE.onFrame,
              onDeactivate: pE.onDeactivate,
              wakePressActs: pE.wakePressActs
            }),
            ED = DD => {
              pE.noteRealPointer(DD), pE.shouldBlockRealPointer(DD) && DD.stopPropagation()
            };
          for (const TD of gE) window.addEventListener(TD, ED, !0);
          const aD = (0, iD.h)((() => {
              "inventory" !== uD.e.getActiveConsumerName() && pE.forgetSurface()
            })),
            cD = DD => {
              const ED = DD.target;
              (0, SD.l)() && (0, oD.e)(ED) && ED.closest(yE) && (0, iD.g)() && (0, iD.p)(ED)
            };
          document.addEventListener("focusout", cD, !0);
          const {
            invalidate: mD,
            onScroll: kD
          } = pE.targets;
          return document.addEventListener("scroll", kD, !0), window.addEventListener("resize", mD), () => {
            DD(), aD();
            for (const DD of gE) window.removeEventListener(DD, ED, !0);
            document.removeEventListener("scroll", kD, !0), document.removeEventListener("focusout", cD, !0), window.removeEventListener("resize", mD), pE.targets.disconnect()
          }
        })()), []), (0, HD.jsxs)(HD.Fragment, {
          children: [(0, HD.jsx)(BD, {
            placer: pE.ring,
            className: "InventorySlotCursorRing"
          }), aD.showing && !ED && (0, HD.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: xD(aD).map((ED => {
              let {
                actions: cD,
                labelKey: mD
              } = ED;
              return (0, HD.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [cD.map((DD => (0, HD.jsx)(ym, {
                  glyph: (0, ID.g)(DD)
                }, DD))), (0, HD.jsx)("span", {
                  children: DD(`controller:${mD}`)
                }), "inventoryDrop" === mD && aD.dropStackHold && (0, HD.jsx)(jm, {
                  hold: aD.dropStackHold
                })]
              }, mD)
            }))
          })]
        })
      },
      rm = [{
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
      qm = DD => Array.from(DD).map((DD => ({
        type: "char",
        char: DD,
        width: 1
      }))),
      Bm = function(DD) {
        return {
          type: "command",
          command: DD,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Jm = [Bm("page", 2), Bm("otherPage"), Bm("caretLeft"), Bm("space", 3), Bm("caretRight"), Bm("close", 1.5), Bm("submit", 1.5)],
      Rm = [Bm("page", 2), Bm("otherPage"), Bm("caretLeft"), Bm("space", 2), Bm("caretRight"), Bm("newline"), Bm("close", 1.5), Bm("submit", 1.5)],
      Xm = [
        [...qm("1234567890"), Bm("backspace")], qm("qwertyuiop/"), qm("asdfghjkl'?"), [Bm("shift", 2), ...qm("zxcvbnm,.")]
      ],
      om = [
        [...qm("1234567890"), Bm("backspace")], qm("!@#$%^&*()/"), qm('-_=+[]{};:"'), qm("~`|\\<>'\u20ac\xa3,.")
      ],
      Lm = {
        letters: Xm,
        accents: [
          [...qm("1234567890"), Bm("backspace")], qm("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), qm("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Bm("shift", 2), ...qm("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: om
      },
      xm = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      im = (DD, ED) => "letters" === DD ? ED ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === DD ? "symbols" : "accents"
      },
      zm = function(DD, ED) {
        const aD = ((DD, ED) => [...Lm[DD], ED ? Rm : Jm])(DD, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === ED) return aD;
        const cD = Math.min(2, fm(aD[0]) / ED);
        return [Array.from({
          length: ED
        }, ((DD, ED) => ({
          type: "phrase",
          phraseIndex: ED,
          width: cD
        }))), ...aD]
      },
      fm = DD => DD.reduce(((DD, ED) => DD + ED.width), 0),
      lm = DD => Math.max(...DD.map(fm)),
      hm = (DD, ED) => {
        const aD = DD[ED.row];
        let cD = (lm(DD) - fm(aD)) / 2;
        for (let mD = 0; mD < ED.col; mD++) cD += aD[mD].width;
        return cD + aD[ED.col].width / 2
      },
      Ym = (DD, ED, aD) => {
        let cD = 0,
          mD = 1 / 0;
        for (let kD = 0; kD < DD[ED].length; kD++) {
          const TD = Math.abs(hm(DD, {
            row: ED,
            col: kD
          }) - aD);
          TD < mD - 1e-9 && (cD = kD, mD = TD)
        }
        return cD
      },
      Um = (DD, ED) => {
        const aD = Math.max(0, Math.min(DD.length - 1, ED.row));
        return {
          row: aD,
          col: Math.max(0, Math.min(DD[aD].length - 1, ED.col))
        }
      },
      pm = (DD, ED, aD) => "once" === DD && ED - aD <= 400 ? "caps" : "off" === DD ? "once" : "off",
      gm = (DD, ED) => "once" === DD && (DD => DD.toLowerCase() !== DD.toUpperCase())(ED) ? "off" : DD,
      Zm = (DD, ED, aD) => {
        if ("symbols" === ED || "off" === aD) return DD;
        const cD = DD.toUpperCase();
        return 1 === cD.length ? cD : DD
      };
    var Om = aD(13559),
      dm = aD(13674);
    const Dk = {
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
      Ek = ["zu", "nameTag"],
      ak = DD => {
        const ED = DD.target instanceof HTMLTextAreaElement && !Ek.includes(DD.kind);
        return zm(DD.page, "chat" === DD.kind ? dm.d.length : 0, ED)
      },
      ck = DD => {
        const ED = DD.getBoundingClientRect(),
          aD = window.innerHeight,
          cD = ED.top + ED.height / 2 < aD / 2 ? "bottom" : "top",
          mD = "bottom" === cD ? aD - ED.bottom - 6 : ED.top - 6;
        return {
          placement: cD,
          maxHeightPx: Math.min(.46 * aD, Math.max(.3 * aD, mD))
        }
      },
      mk = DD => {
        (0, Pa.h)(DD) ? (0, Pa.e)().close(): (ic.noteChosenStop(DD), DD.blur())
      };
    class kk {
      constructor(DD) {
        this.host = DD, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(DD, ED) {
        this.phraseTexts = DD, this.phrasesFill = ED
      }
      pressKey(DD) {
        const ED = this.host.getState(),
          aD = ak(ED),
          cD = aD[DD.row][DD.col];
        this.host.setState({
          ...ED,
          focus: DD,
          preferredX: hm(aD, DD)
        }), "char" === cD.type ? this.typeChar(cD.char) : "command" === cD.type ? this.runCommand(cD.command) : this.sendPhrase(cD.phraseIndex)
      }
      runCommand(DD) {
        const ED = this.host.getState();
        switch (DD) {
          case "backspace":
            (0, oD.b)(ED.target);
            break;
          case "space":
            (0, oD.c)(ED.target, " ");
            break;
          case "newline":
            (0, oD.c)(ED.target, "\n");
            break;
          case "caretLeft":
            (0, oD.i)(ED.target, -1);
            break;
          case "caretRight":
            (0, oD.i)(ED.target, 1);
            break;
          case "shift": {
            const DD = performance.now();
            this.host.setState({
              ...ED,
              shift: pm(ED.shift, DD, this.lastShiftPressMs)
            }), this.lastShiftPressMs = DD;
            break
          }
          case "page":
          case "otherPage": {
            const aD = im(ED.page, ED.accentsFirst)[DD];
            this.host.setState({
              ...ED,
              page: aD,
              focus: Um(ak({
                ...ED,
                page: aD
              }), ED.focus)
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
            (0, Pa.h)(ED.target) && (0, Pa.e)().selectNextChannel()
        }
      }
      submit() {
        var DD, ED;
        const {
          target: aD
        } = this.host.getState();
        this.host.hide(), (0, Pa.h)(aD) ? (0, Pa.e)().submit() : (ic.noteChosenStop(aD), null === (DD = (ED = (0, Pa.f)(aD)).submit) || void 0 === DD || DD.call(ED), document.activeElement === aD && aD.blur())
      }
      close() {
        const {
          target: DD
        } = this.host.getState();
        this.host.hide(), mk(DD)
      }
      typeChar(DD) {
        const {
          target: ED,
          page: aD,
          shift: cD
        } = this.host.getState();
        (0, oD.c)(ED, Zm(DD, aD, cD)), this.host.setState({
          ...this.host.getState(),
          shift: gm(cD, DD)
        })
      }
      sendPhrase(DD) {
        if (this.phrasesFill) {
          const {
            target: ED
          } = this.host.getState(), aD = this.phraseTexts[DD];
          aD && (ED.setSelectionRange(0, ED.value.length), (0, oD.c)(ED, aD))
        } else dm.f.claim(performance.now()) && (this.host.hide(), (0, Pa.e)().sendLine(this.phraseTexts[DD]))
      }
    }
    var Tk = aD(13573);
    const vk = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      nk = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class sk {
      constructor(DD, ED) {
        this.host = DD, this.editor = ED, this.lastDirection = null, this.navRepeat = new CD.b((0, FD.b)(vk)), this.commandRepeats = new Map(rm.filter((DD => {
          let {
            repeats: ED
          } = DD;
          return ED
        })).map((DD => {
          let {
            command: ED
          } = DD;
          return [ED, (0, FD.b)(nk)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const DD of this.commandRepeats.values()) DD.reset()
      }
      onVisibleFrame(DD) {
        const ED = performance.now();
        for (const {
            command: mD,
            action: kD
          }
          of rm) {
          const aD = (0, ID.g)(kD),
            cD = this.commandRepeats.get(mD);
          if ((cD ? cD.update(DD.isHeld(aD), ED) : DD.wasPressed(aD)) && (this.editor.runCommand(mD), !this.host.getState().visible)) return
        }
        if (DD.wasPressed((0, ID.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const aD = this.readNavDirection(DD);
        this.lastDirection = aD;
        const cD = this.navRepeat.update(aD, ED);
        cD && this.navigate(cD)
      }
      onHiddenFrame(DD, ED) {
        var aD;
        if (DD.wasPressed((0, ID.g)("keyboardClose"))) return void mk(ED);
        const cD = (0, ID.g)("keyboardType");
        if (DD.wasPressed(cD)) return uD.e.consumeButton(cD), void this.host.open(ED);
        const mD = this.readNavDirection(DD),
          kD = null !== mD && mD !== this.lastDirection;
        if (this.lastDirection = mD, !kD || (0, Pa.h)(ED)) return;
        const TD = (null === (aD = (0, Dc.i)()) || void 0 === aD ? void 0 : aD.root.contains(ED)) || null !== ED.closest(".EntireInventoryWrapper");
        mk(ED), TD && uD.e.handOffHeldInput()
      }
      navigate(DD) {
        const ED = this.host.getState();
        if ("Up" === DD && 0 === ED.focus.row && "chat" === ED.kind) return (0, Pa.e)().stepHistory(), void this.host.setState({
          ...ED
        });
        const aD = ((DD, ED, aD, cD) => {
          if ("Left" === aD || "Right" === aD) {
            const cD = DD[ED.row].length,
              mD = (ED.col + ("Right" === aD ? 1 : -1) + cD) % cD,
              kD = {
                row: ED.row,
                col: mD
              };
            return {
              pos: kD,
              preferredX: hm(DD, kD)
            }
          }
          const mD = (ED.row + ("Down" === aD ? 1 : -1) + DD.length) % DD.length;
          return {
            pos: {
              row: mD,
              col: Ym(DD, mD, cD)
            },
            preferredX: cD
          }
        })(ak(ED), ED.focus, DD, ED.preferredX);
        this.host.setState({
          ...ED,
          focus: aD.pos,
          preferredX: aD.preferredX
        })
      }
      readNavDirection(DD) {
        for (const ED of CD.C)
          if (DD.isHeld(ED)) return ED;
        return (0, CD.nb)((0, CD.m)(DD.leftStick, (0, yD.h)().moveDeadzone))
      }
    }
    const Ik = ["Up", "Down", "Left", "Right"],
      uk = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const yk = new class {
      constructor() {
        this.state = Dk, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new kk(this), this.padInput = new sk(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(DD) {
        const ED = DD.visible !== this.state.visible;
        this.state = DD;
        for (const aD of this.listeners) aD();
        ED && sD.l.Ou(Tk.c, DD.visible)
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      install() {
        const DD = uD.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, oD.e)(document.activeElement),
            onFrame: DD => {
              this.onFrame(DD)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: DD => Ik.includes(DD) || !this.state.visible && DD === (0, ID.g)("keyboardType")
          }),
          ED = DD => {
            const ED = DD.target;
            (0, oD.e)(ED) && (ED === this.pendingChatInput || (0, SD.l)() ? this.open(ED) : this.state.visible && ED !== this.state.target && (this.ownedField = null, this.hide()))
          },
          aD = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          cD = DD => {
            DD.isTrusted && this.state.visible && (DD => !DD.repeat && !uk.has(DD.key) && !(0, Om.d)(DD.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(DD.key))(DD) && this.hide()
          },
          mD = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...ck(this.state.target)
            })
          };
        document.addEventListener("focusin", ED, !0), document.addEventListener("focusout", aD, !0), window.addEventListener("keydown", cD, !0), window.addEventListener("resize", mD);
        const kD = sD.l.subscribe(Wm.b, (() => {
            this.openChat()
          })),
          TD = sD.l.subscribe(Tk.e, (DD => {
            this.openForField(DD)
          }));
        return () => {
          DD(), document.removeEventListener("focusin", ED, !0), document.removeEventListener("focusout", aD, !0), window.removeEventListener("keydown", cD, !0), window.removeEventListener("resize", mD), sD.l.unsubscribe(kD), sD.l.unsubscribe(TD), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const DD = (0, Pa.e)();
        DD ? document.activeElement !== DD.input ? (this.clearPendingChat(), this.pendingChatInput = DD.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), DD.open()) : this.open(DD.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(DD) {
        (0, oD.e)(DD) ? (document.activeElement !== DD && DD.focus(), document.activeElement === DD && this.open(DD)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", DD)
      }
      open(DD) {
        var ED;
        if (this.clearPendingChat(), this.ownedField = DD, this.state.visible && this.state.target === DD) return;
        this.restoreInputMode(), (0, oD.l)(DD), this.savedInputMode = DD.getAttribute("inputmode"), DD.setAttribute("inputmode", "none");
        const aD = {
          ...Dk,
          visible: !0,
          target: DD,
          kind: (0, Pa.h)(DD) ? "chat" : null !== (ED = (0, Pa.f)(DD).kind) && void 0 !== ED ? ED : null,
          accentsFirst: (cD = Tm.g.get().getCurrentLanguageCode(), xm.has(cD)),
          ...ck(DD)
        };
        var cD;
        const mD = ak(aD),
          kD = ((DD, ED) => {
            for (let aD = 0; aD < DD.length; aD++) {
              const cD = DD[aD].findIndex((DD => "char" === DD.type && DD.char === ED));
              if (-1 !== cD) return {
                row: aD,
                col: cD
              }
            }
            return null
          })(mD, "q");
        this.padInput.reset(), this.setState({
          ...aD,
          focus: kD,
          preferredX: hm(mD, kD)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(Dk))
      }
      onFrame(DD) {
        if (this.releaseLostField()) return;
        const ED = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(DD) : (0, oD.e)(ED) && this.padInput.onHiddenFrame(DD, ED)
      }
      releaseLostField() {
        const DD = this.ownedField;
        return !(null === DD || DD.isConnected && document.activeElement === DD) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: DD
        } = this.state;
        DD && (null === this.savedInputMode ? DD.removeAttribute("inputmode") : DD.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Sk = aD(13678),
      Ck = aD(3933),
      Fk = aD(1583);
    const jk = new Map(rm.map((DD => {
        let {
          command: ED,
          action: aD
        } = DD;
        return [ED, aD]
      }))),
      Vk = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      ek = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        zu: "controller:keyboardTargetBookTitle"
      },
      bk = DD => {
        const ED = (() => {
          const [, DD] = (0, GD.useReducer)((DD => DD + 1), 0);
          return DD
        })();
        (0, GD.useEffect)((() => {
          if (!DD) return;
          const aD = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const mD of aD) DD.addEventListener(mD, ED);
          document.addEventListener("selectionchange", ED);
          const cD = new MutationObserver(ED);
          return cD.observe(DD, {
            attributeFilter: ["placeholder"]
          }), () => {
            cD.disconnect();
            for (const cD of aD) DD.removeEventListener(cD, ED);
            document.removeEventListener("selectionchange", ED)
          }
        }), [DD, ED])
      },
      Wk = DD => {
        DD.preventDefault()
      },
      wk = DD => {
        "mouse" !== DD.pointerType && DD.preventDefault()
      },
      Mk = () => {
        var DD;
        const {
          t: ED
        } = (0, mD.H)(), aD = (() => {
          const [DD, ED] = (0, GD.useState)(yk.getState());
          return (0, GD.useEffect)((() => yk.subscribe((() => {
            ED(yk.getState())
          }))), []), DD
        })(), cD = (0, SD.x)(), kD = (0, GD.useRef)(null);
        (0, yD.o)(), (0, SD.B)(), (0, GD.useEffect)((() => {
          const DD = yk.install(),
            ED = null;
          return () => {
            DD(), null === ED || void 0 === ED || ED()
          }
        }), []);
        const TD = (0, Sk.n)(),
          vD = aD.visible && "chat" === aD.kind ? aD.target : null;
        bk(vD);
        const nD = null !== (DD = null === vD || void 0 === vD ? void 0 : vD.value) && void 0 !== DD ? DD : "",
          sD = (0, dm.b)(nD, nD.startsWith("/") ? (0, Ck.f)() : [], dm.d.length),
          uD = nD.startsWith("/"),
          CD = uD ? dm.d.map(((DD, ED) => {
            var aD;
            return null !== (aD = sD[ED]) && void 0 !== aD ? aD : ""
          })) : TD;
        if ((0, GD.useEffect)((() => {
            yk.editor.setPhraseRow(CD, uD)
          })), (0, GD.useEffect)((() => {
            const DD = kD.current;
            if (DD) return DD.addEventListener("touchstart", Wk, {
              passive: !1
            }), () => {
              DD.removeEventListener("touchstart", Wk)
            }
          }), [aD.visible]), !aD.visible) return null;
        const FD = ak(aD),
          jD = lm(FD),
          VD = DD => "char" === DD.type ? Zm(DD.char, aD.page, aD.shift) : "phrase" === DD.type ? CD[DD.phraseIndex] : (DD => {
            switch (DD) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === aD.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Vk[im(aD.page, aD.accentsFirst)[DD]];
              case "space":
                return ED("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return ED("chat" === aD.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(DD.command),
          eD = DD => {
            yk.editor.pressKey(DD)
          };
        return (0, HD.jsxs)(Fk.c, {
          level: 3,
          ref: kD,
          className: KD()(Pa.o, "top" === aD.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: aD.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": FD.length,
            "--pad-keyboard-height": `${aD.maxHeightPx}px`
          },
          onPointerDown: wk,
          onMouseDown: Wk,
          children: [(0, HD.jsx)(Ak, {
            target: aD.target,
            label: aD.kind ? ED(ek[aD.kind]) : aD.target.placeholder || ED("controller:keyboardTargetText")
          }), (0, HD.jsx)("div", {
            className: "PadKeyboardRows",
            children: FD.map(((DD, ED) => (0, HD.jsx)("div", {
              className: KD()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === DD[0].type
              }),
              children: DD.map(((DD, mD) => {
                const kD = cD && aD.focus.row === ED && aD.focus.col === mD,
                  TD = "command" === DD.type ? jk.get(DD.command) : void 0;
                return (0, HD.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: DD.width / jD * 100 + "%"
                  },
                  children: (0, HD.jsxs)(Fk.c, {
                    level: 2,
                    className: KD()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: kD,
                      PadKeyboardKeyCommand: "command" === DD.type,
                      PadKeyboardKeyPhrase: "phrase" === DD.type,
                      PadKeyboardKeyActive: "command" === DD.type && "shift" === DD.command && "off" !== aD.shift,
                      PadKeyboardKeySubmit: "command" === DD.type && "submit" === DD.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      eD({
                        row: ED,
                        col: mD
                      })
                    },
                    onTouchEnd: DD => {
                      var aD, cD;
                      DD.preventDefault(), aD = DD.changedTouches[0], cD = DD.currentTarget.getBoundingClientRect(), aD && aD.clientX >= cD.left && aD.clientX <= cD.right && aD.clientY >= cD.top && aD.clientY <= cD.bottom && eD({
                        row: ED,
                        col: mD
                      })
                    },
                    children: [(0, HD.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: VD(DD)
                    }), cD && TD && (0, HD.jsx)(ym, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, ID.g)(TD)
                    })]
                  })
                }, mD)
              }))
            }, ED)))
          })]
        })
      },
      Ak = DD => {
        let {
          target: ED,
          label: aD
        } = DD;
        bk(ED);
        const cD = (0, GD.useRef)(null),
          mD = (0, GD.useRef)(null),
          kD = ED instanceof HTMLTextAreaElement;
        (0, GD.useLayoutEffect)((() => {
          const DD = cD.current,
            ED = mD.current;
          kD ? DD.scrollTop = ED.offsetTop - DD.clientHeight / 2 : DD.scrollLeft = ED.offsetLeft - DD.clientWidth / 2
        }));
        const {
          value: TD,
          start: vD,
          end: nD
        } = (0, oD.o)(ED), sD = "password" === ED.type ? "\u2022".repeat(TD.length) : TD;
        return (0, HD.jsxs)(Fk.c, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, HD.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: aD
          }), (0, HD.jsxs)("div", {
            ref: cD,
            className: KD()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: kD
            }),
            children: [(0, HD.jsx)("span", {
              children: sD.slice(0, vD)
            }), (0, HD.jsx)("span", {
              ref: mD,
              className: "PadKeyboardCaret"
            }), vD !== nD && (0, HD.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: sD.slice(vD, nD)
            }), (0, HD.jsx)("span", {
              children: sD.slice(nD)
            }), 0 === sD.length && ED.placeholder && ED.placeholder !== aD && (0, HD.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: ED.placeholder
            })]
          })]
        })
      };
    var Pk = aD(1934),
      Nk = aD(7131);
    const Gk = function() {
        for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
        return ED.map(ID.g)
      },
      tk = (DD, ED) => {
        const aD = ia(DD);
        return aD ? [{
          glyphs: [aD],
          labelKey: ED
        }] : []
      },
      Kk = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Hk = "--pad-hint-bar-clearance",
      Qk = "[data-pad-hint-bar-avoid]",
      rk = DD => {
        const ED = [];
        for (const aD of DD)(0, zD.q)(aD) && ED.push(aD.getBoundingClientRect());
        return ED
      },
      qk = DD => {
        if (!DD) return null;
        const ED = (0, Dc.i)(),
          aD = ED ? rk(((DD, ED) => {
            const aD = DD.closest(Qk);
            return aD ? [aD] : ("popup" === ED ? document : DD).querySelectorAll(Qk)
          })(ED.root, ED.layer.kind)) : [],
          cD = !ED || ED.root.hasAttribute("data-pad-shows-hud");
        if (((0, Nk.i)(null === ED || void 0 === ED ? void 0 : ED.layer.kind, (0, Nk.j)()) || cD) && aD.push(...rk(document.querySelectorAll(Kk.join(",")))), 0 === aD.length) return null;
        const {
          width: mD,
          height: kD
        } = DD.getBoundingClientRect(), TD = window.innerHeight - 8, vD = (0, Nk.n)(TD, {
          width: mD,
          height: kD
        }, window.innerWidth / 2, aD, 8);
        return vD === TD ? null : Math.round(window.innerHeight - vD)
      },
      Bk = DD => {
        const ED = document.documentElement.style,
          aD = DD ? `${Math.round(window.innerHeight-DD.getBoundingClientRect().top)}px` : "";
        ED.getPropertyValue(Hk) !== aD && (aD ? ED.setProperty(Hk, aD) : ED.removeProperty(Hk))
      },
      Jk = () => {
        const {
          t: DD
        } = (0, mD.H)(), {
          hideButtonHints: ED
        } = (0, yD.o)(), aD = (0, SD.x)(), [cD, kD] = (0, GD.useState)(!1), [TD, sD] = (0, GD.useState)([]), [FD, jD] = (0, GD.useState)(null), VD = (0, GD.useRef)(null), eD = (0, GD.useRef)(null);
        (0, km.e)(Tk.c, (DD => {
          kD(DD)
        })), (0, km.e)(Nk.m, (() => {
          var DD;
          null === (DD = eD.current) || void 0 === DD || DD.call(eD)
        }));
        const bD = aD && !ED && !cD;
        return (0, GD.useEffect)((() => {
          if (!bD) return;
          let DD = null;
          const ED = () => {
            const ED = (() => {
                var DD;
                const ED = uD.e.getActiveConsumerName(),
                  aD = (0, Nk.e)();
                if (aD) {
                  const DD = (0, ID.g)(aD),
                    ED = "emoteWheel" === aD && "wheel" === (0, yD.h)().emoteButton || !(0, CD.I)(uD.e.getLastFrame().values, DD) ? {
                      glyphs: Gk("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [DD],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, ID.v)(DD)],
                    labelKey: "controller:wheelChoose"
                  }, ED, {
                    glyphs: Gk("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const cD = (0, Dc.i)();
                if (!cD || "focus" !== ED && "cursor" !== ED) return (0, Nk.c)(ID.g);
                const mD = [],
                  kD = {
                    glyphs: Gk("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  TD = (0, JD.y)(cD.root),
                  vD = TD ? !(0, zD.y)(TD) : Boolean(cD.layer.close),
                  sD = !TD && cD.layer.closeLabelKey ? cD.layer.closeLabelKey : kD.labelKey,
                  SD = vD ? [{
                    ...kD,
                    labelKey: sD
                  }] : [],
                  FD = ta(cD.layer.kind) ? [{
                    glyphs: Gk("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === ED) return mD.push({
                  glyphs: Gk("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), mD.push({
                  glyphs: Gk("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), mD.push(...SD), mD.push(...FD), mD.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Cc() && mD.push({
                  glyphs: Gk("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), mD;
                const jD = ic.getFocused();
                jD && (0, bc.e)(jD) ? mD.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : jD && (0, JD.C)(jD) ? mD.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== jD && void 0 !== jD && jD.matches("[data-pad-no-action]") || mD.push({
                  glyphs: Gk("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const VD = jD ? null === (DD = sa(jD)) || void 0 === DD ? void 0 : DD.dataset.padSecondary : void 0;
                VD && mD.push({
                  glyphs: Gk("menuSecondary"),
                  labelKey: VD
                }), mD.push(...null !== jD && void 0 !== jD && jD.closest("[data-pad-friends-column]") ? [kD] : SD), mD.push(...FD);
                const eD = "home" === cD.layer.kind;
                if (ha(cD.root) || !qa(cD.root) && !Ya(cD) ? eD && mD.push({
                    glyphs: Gk("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : mD.push({
                    glyphs: Gk("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), eD && (mD.push(...tk("inventory", "controller:menusFriends")), VD || mD.push({
                    glyphs: Gk("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), mD.push(...tk("pause", "general:menu")), mD.push(...tk("leaderboard", "controller:menusNotifications"))), "inGame" === nD.d.get("gameState") && "popup" !== cD.layer.kind && (0, Da.x)()) {
                  const DD = (0, aa.m)(Ea.f.stack()) && la();
                  mD.push(...tk("leaderboard", DD ? "controller:menusLobby" : "controller:menusClose"))
                }
                return mD.push({
                  glyphs: Gk("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), mD
              })(),
              aD = qk(VD.current),
              cD = ((DD, ED) => `${DD.map((DD=>`${DD.glyphs.join("+")}:${DD.labelKey}`)).join("|")}@${ED}`)(ED, aD);
            cD !== DD && (DD = cD, (0, vD.unstable_batchedUpdates)((() => {
              sD(ED), jD(aD)
            }))), Bk(VD.current)
          };
          ED(), eD.current = ED;
          const aD = requestAnimationFrame(ED),
            cD = setInterval(ED, 150);
          return () => {
            eD.current = null, cancelAnimationFrame(aD), clearInterval(cD), Bk(null)
          }
        }), [bD]), (0, GD.useLayoutEffect)((() => {
          if (!bD) return;
          if (0 === TD.length) return void Bk(null);
          const DD = qk(VD.current);
          DD === FD ? Bk(VD.current) : jD(DD)
        }), [bD, TD, FD]), bD && 0 !== TD.length ? (0, HD.jsx)("div", {
          ref: VD,
          className: "PadButtonHintBar SmallTextBold",
          style: null === FD ? void 0 : {
            bottom: FD
          },
          "aria-hidden": !0,
          children: TD.map((ED => (0, HD.jsxs)("div", {
            className: "PadButtonHint",
            children: [ED.glyphs.map((DD => (0, HD.jsx)(ym, {
              glyph: DD,
              className: "PadButtonHintGlyph"
            }, DD))), (0, HD.jsx)("span", {
              children: DD(ED.labelKey)
            })]
          }, ED.labelKey)))
        }) : null
      };
    var Rk = aD(1618);
    const Xk = [zD.d, "label", "[data-pad-slider]"].join(","),
      Lk = "data-pad-cursor-probe",
      xk = DD => {
        var ED;
        const aD = (DD => {
          const ED = [];
          for (let cD = DD; cD && cD !== document.body && cD !== document.documentElement && (ED.push(cD), !(ED.length > 8)); cD = cD.parentElement);
          const aD = document.documentElement.classList.contains(SD.s) ? ED[ED.length - 1] : void 0;
          null === aD || void 0 === aD || aD.setAttribute(Lk, "");
          try {
            return ED.map((DD => ({
              element: DD,
              cursor: getComputedStyle(DD).cursor
            })))
          } finally {
            null === aD || void 0 === aD || aD.removeAttribute(Lk)
          }
        })(DD);
        if ("pointer" !== (null === (ED = aD[0]) || void 0 === ED ? void 0 : ED.cursor)) return null;
        let cD = 0;
        for (; cD + 1 < aD.length && "pointer" === aD[cD + 1].cursor;) cD++;
        return aD[cD].element
      },
      ik = (DD, ED, aD, cD) => {
        const mD = cD.root.contains(DD) ? cD.root : null;
        for (let kD = DD; kD && kD !== document.body && kD !== document.documentElement; kD = kD.parentElement) {
          if (kD instanceof HTMLElement && (0, ND.p)(kD, ED) && (0, ND.e)(kD, ED, aD)) return kD;
          if (kD === mD) break
        }
        return "home" === cD.layer.kind || "gamePage" === cD.layer.kind ? ((DD, ED) => {
          const aD = document.scrollingElement;
          return aD instanceof HTMLElement && ![document.documentElement, document.body].some((ED => {
            const aD = getComputedStyle(ED),
              cD = "y" === DD ? aD.overflowY : aD.overflowX;
            return "hidden" === cD || "clip" === cD
          })) && (0, ND.e)(aD, DD, ED) ? aD : null
        })(ED, aD) : null
      };
    const zk = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, FD.b)(CD.w), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const DD = uD.e.register({
              name: "cursor",
              isActive: () => "cursor" === Fc(),
              onFrame: DD => {
                this.onFrame(DD)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: DD => (0, uD.g)(DD) || DD === (0, ID.g)("menuConfirm") && (0, JD.D)((0, SD.d)())
            }),
            ED = (0, Dc.m)((DD => {
              const ED = DD.getRoot();
              ED && this.layerPoints.delete(ED), ED === this.layerRoot && (this.layerRoot = null)
            })),
            aD = sD.l.subscribe("appManagerUpdated|activeInputDevice", (DD => {
              "gamepad" !== DD && this.active && !this.hidden && this.hide()
            }));
          return () => {
            DD(), ED(), sD.l.unsubscribe(aD), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, SD.l)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Ou()
        }
        activate(DD) {
          this.active = !0, this.hidden = !1;
          const ED = uc();
          !ED || ED.root && ED.root !== DD.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(DD), this.jumpTo(ED.point))
        }
        jumpTo(DD) {
          this.state = {
            x: DD.x,
            y: DD.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.Ou())
        }
        onFrame(DD) {
          const ED = (0, Dc.i)();
          if (!ED) return;
          if (this.active || this.activate(ED), this.followPage(ED)) return;
          this.followLayer(ED);
          const aD = DD.wokeDevice ? (0, SD.d)() : null;
          if (aD && this.jumpTo(aD), !(0, SD.l)()) return void this.hide();
          const cD = (0, ID.g)("menuToggleCursor");
          if (DD.wasPressed(cD)) return uD.e.consumeButton(cD), void Ic(this.getHandoff(null));
          if (this.handBackToFocus(DD)) return;
          const mD = (0, ID.g)("menuConfirm"),
            kD = (0, ID.g)("menuSecondary");
          if (DD.wasPressed((0, ID.g)("menuBack"))) return (0, JD.l)(ED.root) || (0, JD.f)(ED.root) || (0, Dc.e)(), void this.Ou();
          if (ga(null, DD, ED)) return DD.wasReleased(mD) && this.press && (this.updateHit(!1), this.updateConfirm(DD, mD)), void this.Ou();
          if (document.pointerLockElement) return void this.hide();
          const TD = jc() ? {
              x: 0,
              y: 0
            } : (DD => {
              const ED = (DD, ED) => (DD ? 1 : 0) - (ED ? 1 : 0);
              return {
                x: ED(DD.isHeld("Right"), DD.isHeld("Left")),
                y: ED(DD.isHeld("Down"), DD.isHeld("Up"))
              }
            })(DD),
            vD = (0, yD.h)().moveDeadzone,
            nD = ((DD, ED) => {
              const aD = (0, CD.m)(DD, WD(ED));
              return Math.hypot(aD.x, aD.y)
            })(DD.leftStick, vD) > 0 || 0 !== TD.x || 0 !== TD.y;
          if (this.hidden) {
            const ED = DD.wasPressed(mD),
              aD = DD.wasPressed(kD);
            if (!nD && !AD(DD.rightStick) && !ED && !aD && !DD.wokeDevice) return void this.Ou();
            if (this.hidden = !1, this.updateHit(!1), ED || aD) return ED && (this.press = {
              kind: "ignored"
            }, DD.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Ou()
          }
          this.movePendingPageStart(nD);
          const sD = this.getPoint();
          this.state = MD(this.state, {
            stick: DD.leftStick,
            moveDeadzone: vD,
            dpad: TD,
            dtMs: DD.dtMs,
            cursorSpeedPercent: (0, yD.h)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const FD = this.state.x !== sD.x || this.state.y !== sD.y,
            jD = [mD, kD].some((ED => DD.wasPressed(ED) || DD.wasReleased(ED)));
          (FD || jD || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(FD), this.updateConfirm(DD, mD), this.updateSecondary(DD, kD), this.updateScroll(DD, ED), this.Ou()
        }
        followPage(DD) {
          const ED = "home" === DD.layer.kind || "gamePage" === DD.layer.kind,
            aD = this.page;
          if (this.page = ED ? {
              key: (0, Dc.s)(DD.layer),
              root: DD.root
            } : null, !this.page || !aD || aD.root !== DD.root || aD.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(DD), "hybrid" === sc()) return Tc = null, mc = null, vc.lock(), !0;
          const {
            key: cD
          } = this.page;
          return this.pendingPageStart = {
            root: DD.root,
            key: cD,
            returning: ic.notePageEnteredByCursor(cD),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(DD) {
          const ED = this.pendingPageStart;
          if (!ED) return;
          if (DD || ED.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const aD = ED.returning ? ic.recallStop(ED.root, ED.key) : null;
          if (!aD && ED.returning && performance.now() - ED.enteredAtMs < 1e3) return;
          const cD = null !== aD && void 0 !== aD ? aD : ic.pickInitial(ED.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: ED.enteredAtMs
          });
          cD && (this.pendingPageStart = null, this.jumpTo((0, JD.z)(cD)))
        }
        setLayer(DD) {
          this.layerRoot = DD.root, this.layerOrder = DD.order
        }
        followLayer(DD) {
          var ED;
          if (DD.root === this.layerRoot) return;
          null !== (ED = this.layerRoot) && void 0 !== ED && ED.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const aD = this.layerPoints.get(DD.root),
            cD = aD && DD.order <= this.layerOrder ? aD : ic.getLayerStartPoint(DD.root);
          this.setLayer(DD), this.jumpTo(cD)
        }
        getHandoff(DD) {
          var ED;
          return {
            point: this.getPoint(),
            element: null !== (ED = this.interactive) && void 0 !== ED ? ED : this.findDraggedSliderNearby(),
            direction: DD
          }
        }
        findDraggedSliderNearby() {
          const DD = this.draggedSlider;
          if (null === DD || void 0 === DD || !DD.isConnected) return null;
          const ED = DD.getBoundingClientRect(),
            {
              y: aD
            } = this.getPoint();
          return aD >= ED.top - 40 && aD <= ED.bottom + 40 ? DD : null
        }
        handBackToFocus(DD) {
          if (!jc()) return !1;
          const ED = CD.C.find((ED => DD.wasPressed(ED)));
          return !!ED && (aD = this.getHandoff(ED), Tc = ac(aD), mc = null, vc.lock(), uD.e.handOffHeldInput(), !0);
          var aD
        }
        getAssistContext() {
          const DD = this.interactive;
          if (null === DD || void 0 === DD || !DD.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ED = DD.getBoundingClientRect();
          if (ED.width > .4 * window.innerWidth || ED.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const aD = (0, yD.h)().cursorMagnetism && !(0, Rk.e)(DD) && !DD.closest("[data-pad-slider]"),
            cD = this.magnet && this.magnet !== DD && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : ED;
          return {
            overInteractive: !0,
            magnetTarget: aD ? {
              x: cD.left + cD.width / 2,
              y: cD.top + cD.height / 2
            } : null
          }
        }
        updateHit(DD) {
          this.lastHitTestMs = performance.now();
          const ED = this.getPoint(),
            aD = document.elementFromPoint(ED.x, ED.y),
            cD = aD && !(0, VD.m)(aD) && (DD => {
              var ED;
              const aD = (0, Dc.i)();
              return !(aD && !aD.root.contains(DD) && !DD.closest(".tooltip-container")) || !(null !== (ED = document.getElementById("root")) && void 0 !== ED && ED.contains(DD))
            })(aD) ? aD : null;
          if (cD !== this.hit) return (0, JD.p)(this.hit, cD, ED), this.hit = cD, void this.setInteractive(cD ? (DD => {
            const ED = DD.closest(Xk);
            if (ED) {
              var aD, cD;
              const DD = null !== (aD = null === (cD = ED.parentElement) || void 0 === cD ? void 0 : cD.closest("[data-pad-focusable]")) && void 0 !== aD ? aD : ED;
              return (0, zD.y)(DD) ? {
                element: null,
                magnet: null
              } : {
                element: DD,
                magnet: ED
              }
            }
            const mD = xk(DD);
            return {
              element: mD,
              magnet: mD
            }
          })(cD) : {
            element: null,
            magnet: null
          });
          DD && cD && (0, JD.p)(cD, cD, ED)
        }
        setInteractive(DD) {
          let {
            element: ED,
            magnet: aD
          } = DD;
          this.interactive = ED, this.magnet = aD
        }
        clearHover() {
          this.hit && (0, JD.p)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const DD = this.hit;
          if (!DD || (0, JD.C)(DD)) return {
            kind: "ignored"
          };
          const ED = (0, bc.e)(DD),
            aD = DD.closest("[data-pad-slider]");
          return ED && aD ? {
            kind: "slider",
            slider: aD,
            adjuster: ED
          } : ((0, JD.r)(DD, this.getPoint()), {
            kind: "pointer",
            target: DD
          })
        }
        applySliderFraction(DD) {
          var ED;
          const aD = DD.slider.getBoundingClientRect(),
            cD = aD.height > aD.width,
            mD = null === (ED = DD.slider.querySelector("[data-pad-slider-handle]")) || void 0 === ED ? void 0 : ED.getBoundingClientRect(),
            kD = mD ? cD ? mD.height : mD.width : 0,
            TD = (cD ? aD.height : aD.width) - kD;
          if (TD <= 0) return;
          const vD = cD ? aD.bottom - kD / 2 - this.state.y : this.state.x - aD.left - kD / 2;
          DD.adjuster.setFraction(Math.max(0, Math.min(1, vD / TD)))
        }
        updateConfirm(DD, ED) {
          DD.wasPressed(ED) && (this.press = DD.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const aD = this.press;
          if (!aD) return;
          if (DD.isHeld(ED)) return "slider" === aD.kind && this.applySliderFraction(aD), void this.updateRepeat();
          this.press = null;
          const cD = this.repeated;
          if (this.endRepeat(), !DD.wasReleased(ED)) return void this.endPressWithoutClick(aD);
          const mD = this.getPoint(),
            kD = this.hit;
          if ("slider" === aD.kind && aD.adjuster.endDrag(), "pointer" === aD.kind) {
            const DD = null !== kD && void 0 !== kD ? kD : aD.target.isConnected ? aD.target : null;
            DD && (0, JD.u)(DD, mD);
            const ED = kD && aD.target.isConnected && !cD ? ((DD, ED) => {
              for (let aD = DD; aD; aD = aD.parentElement)
                if (aD.contains(ED)) return aD;
              return null
            })(aD.target, kD) : null;
            ED && (ic.noteCursorActivation(ED), (0, VD.d)(ED, new MouseEvent("click", (0, JD.O)(mD, 0, 0))), (0, JD.i)(ED), (0, JD.K)(ED) && (0, JD.H)(ED))
          }
        }
        beginRepeat() {
          var DD, ED, aD;
          const cD = null !== (DD = null === (ED = this.hit) || void 0 === ED ? void 0 : ED.closest("[data-pad-repeat]")) && void 0 !== DD ? DD : null;
          this.repeatStop = cD, this.repeatKey = null !== (aD = null === cD || void 0 === cD ? void 0 : cD.getAttribute("data-pad-repeat")) && void 0 !== aD ? aD : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const DD = this.repeatStop;
          if (!DD) return;
          const ED = this.hit;
          DD.isConnected && !(0, zD.y)(DD) && DD.getAttribute("data-pad-repeat") === this.repeatKey && ED && DD.contains(ED) ? DD.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, ic.noteCursorActivation(DD), (0, OE.h)((() => {
            (0, VD.d)(DD, new MouseEvent("click", (0, JD.O)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(DD) {
          "slider" === DD.kind && DD.adjuster.endDrag(), "pointer" === DD.kind && DD.target.isConnected && (0, JD.u)(DD.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(DD, ED) {
          DD.wasPressed(ED) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !DD.isHeld(ED) && (this.secondaryArmed = !1, DD.wasReleased(ED) && this.hit && (0, JD.n)(this.hit, this.getPoint(), 2))
        }
        updateScroll(DD, ED) {
          const aD = PD(DD.rightStick, DD.dtMs);
          if (0 === aD.x && 0 === aD.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + aD.x,
            y: this.scrollRemainder.y + aD.y
          };
          const cD = Math.trunc(this.scrollRemainder.x),
            mD = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - cD,
            y: this.scrollRemainder.y - mD
          };
          const kD = this.hit;
          if (!kD) return;
          let TD = !1;
          if (0 !== mD) {
            const DD = ik(kD, "y", mD > 0 ? 1 : -1, ED);
            DD && (DD.scrollBy({
              top: mD,
              behavior: "instant"
            }), TD = !0)
          }
          if (0 !== cD) {
            const DD = ik(kD, "x", cD > 0 ? 1 : -1, ED);
            DD && (DD.scrollBy({
              left: cD,
              behavior: "instant"
            }), TD = !0)
          }
          TD && (this.lastHitTestMs = -1 / 0)
        }
        Ou() {
          XD.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      fk = () => {
        const DD = (0, GD.useMemo)((() => new qD), []),
          ED = (0, SD.x)();
        return (0, GD.useEffect)((() => {
          if (!ED) return;
          let aD = 0,
            cD = {
              of: null,
              atMs: 0,
              list: []
            };
          const mD = document.getElementsByClassName(Vc),
            kD = DD => {
              for (const ED of [...mD]) ED !== DD && ED.classList.remove(Vc)
            },
            TD = () => {
              var ED;
              aD = requestAnimationFrame(TD);
              const mD = (() => {
                const DD = ic.getFocused();
                if (ic.isActive() && null !== DD && void 0 !== DD && DD.isConnected) return DD;
                const ED = zk.getHighlighted();
                return null !== ED && void 0 !== ED && ED.isConnected ? ED : null
              })();
              kD(mD), mD && !mD.classList.contains(Vc) && mD.classList.add(Vc);
              const vD = null !== (ED = null === mD || void 0 === mD ? void 0 : mD.closest("[data-pad-reticle-box]")) && void 0 !== ED ? ED : mD;
              DD.show(vD ? ((DD, ED) => {
                let aD = DD.left,
                  cD = DD.top,
                  mD = DD.right,
                  kD = DD.bottom;
                for (const TD of ED) {
                  if (!TD) continue;
                  const DD = (0, ND.m)(TD);
                  aD = Math.max(aD, DD.left), cD = Math.max(cD, DD.top), mD = Math.min(mD, DD.right), kD = Math.min(kD, DD.bottom)
                }
                return mD <= aD || kD <= cD ? null : {
                  left: aD,
                  top: cD,
                  width: mD - aD,
                  height: kD - cD
                }
              })(vD.getBoundingClientRect(), (DD => {
                const ED = performance.now();
                return (cD.of !== DD || ED - cD.atMs > 500) && (cD = {
                  of: DD,
                  atMs: ED,
                  list: [(0, ND.k)(DD, "y"), (0, ND.k)(DD, "x")]
                }), cD.list
              })(vD)) : null)
            };
          return aD = requestAnimationFrame(TD), () => {
            cancelAnimationFrame(aD), kD(null), DD.hide()
          }
        }), [ED, DD]), (0, HD.jsx)(BD, {
          placer: DD,
          className: "PadFocusRing"
        })
      },
      lk = (DD, ED) => {
        DD.style.transform = `translate3d(${ED.x}px, ${ED.y}px, 0)`, DD.classList.toggle("Visible", ED.visible), DD.classList.toggle("Pressed", ED.pressed)
      },
      hk = () => {
        const DD = (0, GD.useRef)(null);
        return (0, GD.useEffect)((() => {
          const ED = XD.subscribe((ED => {
            DD.current && lk(DD.current, ED)
          }));
          return DD.current && lk(DD.current, XD.get()), ED
        }), []), (0, HD.jsx)("div", {
          ref: DD,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, HD.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      Yk = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Uk = "PadOverThirdParty",
      pk = new Set(Yk.map((DD => DD.id))),
      gk = () => {
        const DD = Yk.map((DD => {
            let {
              id: ED,
              find: aD,
              startSelectors: cD
            } = DD;
            return (0, Dc.o)({
              id: ED,
              kind: "popup",
              getRoot: () => {
                const DD = aD(),
                  ED = DD ? ((DD, ED) => {
                    var aD;
                    for (const cD of ED) {
                      const ED = DD.querySelector(cD);
                      if (ED) return ED
                    }
                    return null !== (aD = [...DD.querySelectorAll("button")].find((DD => !DD.matches(".fc-cta-consent")))) && void 0 !== aD ? aD : null
                  })(DD, cD) : null;
                if (DD && ED && !ED.hasAttribute("data-pad-default-focus")) {
                  for (const ED of DD.querySelectorAll("[data-pad-default-focus]")) ED.removeAttribute("data-pad-default-focus");
                  for (const ED of DD.querySelectorAll("[data-pad-hint-bar-avoid]")) ED.removeAttribute("data-pad-hint-bar-avoid");
                  ED.setAttribute("data-pad-default-focus", ""), ((DD, ED) => {
                    let aD = DD;
                    for (let cD = DD.parentElement; cD && ED.contains(cD) && !(cD.getBoundingClientRect().height >= window.innerHeight / 2); cD = cD.parentElement) aD = cD;
                    return aD
                  })(ED, DD).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return DD
              },
              close: null,
              memoryKey: null
            })
          })),
          ED = document.documentElement,
          aD = TD.i.onFrame((() => {
            const DD = (0, SD.l)() ? (0, Dc.i)() : null,
              aD = !!DD && (cD = DD.layer, pk.has(cD.id));
            var cD;
            ED.classList.contains(Uk) !== aD && ED.classList.toggle(Uk, aD)
          }));
        return () => {
          for (const ED of DD) ED();
          aD(), ED.classList.remove(Uk)
        }
      };
    var Zk = aD(2007);
    const Ok = "PadLargePointer",
      dk = () => {
        (0, GD.useEffect)((() => {
          const DD = (0, VD.i)(document.body),
            ED = ic.install(),
            aD = zk.install(),
            cD = gk();
          return () => {
            DD(), ED(), aD(), cD()
          }
        }), []);
        const {
          largePointer: DD
        } = (0, yD.o)(), ED = (0, Pk.v)() && DD;
        return (0, GD.useEffect)((() => {
          if (ED) return document.documentElement.classList.add(Ok), () => {
            document.documentElement.classList.remove(Ok)
          }
        }), [ED]), (0, vD.createPortal)((0, HD.jsxs)(HD.Fragment, {
          children: [(0, HD.jsx)(Jk, {}), (0, HD.jsx)(fk, {}), (0, HD.jsx)(hk, {})]
        }), (0, Zk.d)())
      };
    var DT = aD(13687),
      ET = aD(13721),
      aT = aD(13697);
    aD(13754);
    const cT = (DD, ED) => {
        const [aD, cD] = (0, GD.useState)(!1), [mD, kD] = (0, GD.useState)(null), TD = (0, GD.useRef)(null), vD = (0, GD.useCallback)((DD => {
          TD.current = DD, kD(DD)
        }), []), nD = (0, GD.useCallback)((() => {
          cD(!1), vD(null)
        }), [vD]), ID = (0, GD.useCallback)((() => {
          cD(!0)
        }), []), uD = (0, GD.useCallback)(((DD, ED) => {
          vD((0, aT.Q)(DD, ED, TD.current))
        }), [vD]);
        return (0, GD.useLayoutEffect)((() => (ED(aD), (0, Nk.q)(DD, aD), sD.l.Ou(Nk.m), () => {
          ED(!1), (0, Nk.q)(DD, !1), sD.l.Ou(Nk.m)
        })), [aD, DD, ED]), (0, km.e)("appManagerUpdated|activeInputDevice", (DD => {
          "gamepad" !== DD && nD()
        })), (0, km.e)("appManagerUpdated|gameState", (DD => {
          "inGame" !== DD && nD()
        })), (0, km.e)("appManagerUpdated|menuStack", (() => {
          (0, Da.t)() && nD()
        })), {
          open: aD,
          picked: mD,
          pickedRef: TD,
          show: ID,
          aim: uD,
          close: nD
        }
      },
      mT = DD => {
        let {
          className: ED,
          slotCount: aD,
          picked: cD,
          slotLabel: mD,
          renderSlot: kD,
          centre: TD,
          maskedSlot: vD
        } = DD;
        const nD = Array.from({
          length: aD
        }, ((DD, ED) => ED));
        return (0, HD.jsx)("div", {
          className: KD()("EmoteWheelOverlay PadRadialWheel", ED),
          children: (0, HD.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * aT.z + "rem",
              height: 2 * aT.z + "rem"
            },
            children: [(0, HD.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${aT.r} ${aT.r}`,
              children: [nD.map((DD => (0, HD.jsx)("path", {
                d: (0, aT.C)(DD, aD, aT.i, aT.k, aT.o),
                className: KD()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: DD === cD
                }),
                "aria-label": mD(DD),
                "data-replay-mask-text": (null === vD || void 0 === vD ? void 0 : vD(DD)) || void 0
              }, DD))), (0, HD.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: aT.i,
                cy: aT.i,
                r: aT.o
              }), (0, HD.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: aT.i,
                cy: aT.i,
                r: aT.k
              }), null !== cD && (0, HD.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, aT.C)(cD, aD, aT.i, aT.k, aT.o)
              })]
            }), nD.map((DD => {
              const ED = (0, aT.K)(DD, aD);
              return (0, HD.jsx)("div", {
                className: KD()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: DD === cD
                }),
                style: {
                  left: `calc(50% + ${aT.e*Math.cos(ED)}rem)`,
                  top: `calc(50% + ${aT.e*Math.sin(ED)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === vD || void 0 === vD ? void 0 : vD(DD)) || void 0,
                children: kD(DD)
              }, DD)
            })), (0, HD.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: TD
            })]
          })
        })
      },
      kT = dm.d.length,
      TT = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = cT("chat", Ga.v), aD = (0, Sk.n)(), cD = (0, Sk.k)(), kD = DD => void 0 !== cD[dm.d[DD]];
        return (0, km.e)(Ga.r, (() => {
          ED.open || (0, DT.e)() || (0, ET.m)() || "inGame" !== nD.d.get("gameState") || (0, Da.t)() || !(0, Pa.e)() || ED.show()
        })), (0, km.e)(Ga.g, (DD => {
          ED.open && ED.aim(DD, kT)
        })), (0, km.e)(Ga.n, (() => {
          var DD;
          if (!ED.open) return;
          const cD = ED.pickedRef.current;
          null !== cD ? dm.f.claim(performance.now()) && (ED.close(), null === (DD = (0, Pa.e)()) || void 0 === DD || DD.sendLine(aD[cD])) : ED.close()
        })), (0, km.e)(Ga.j, ED.close), ED.open ? (0, HD.jsx)(mT, {
          className: "QuickChatWheel",
          slotCount: kT,
          picked: ED.picked,
          slotLabel: DD => aD[DD],
          renderSlot: DD => aD[DD],
          maskedSlot: kD,
          centre: null === ED.picked ? DD("controller:quickChatPick") : (0, HD.jsx)("span", {
            "data-replay-mask-text": kD(ED.picked) || void 0,
            children: aD[ED.picked]
          })
        }) : null
      },
      vT = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = cT("actionButton", ET.o), [aD, cD] = (0, GD.useState)([]);
        if ((0, km.e)(ET.j, (DD => {
            ED.open || (0, DT.e)() || (0, Ga.c)() || "inGame" !== nD.d.get("gameState") || (0, Da.t)() || (cD(DD), ED.show())
          })), (0, km.e)(ET.c, (DD => {
            ED.open && ED.aim(DD, aD.length)
          })), (0, km.e)(ET.i, (() => {
            if (!ED.open) return;
            const DD = ED.pickedRef.current;
            ED.close(), null !== DD && sD.l.Ou(ET.l, aD[DD])
          })), (0, km.e)(ET.g, ED.close), !ED.open) return null;
        const kD = null !== ED.picked ? aD[ED.picked] : null;
        return (0, HD.jsx)(mT, {
          className: "ActionWheel",
          slotCount: aD.length,
          picked: ED.picked,
          slotLabel: ED => {
            const cD = aD[ED];
            return "reload" === cD.kind ? DD("controller:gameplayReload") : "customButton" === cD.kind ? cD.description || cD.icon : "touchButton" === cD.kind && "string" === typeof cD.label ? cD.label : ""
          },
          renderSlot: DD => (0, HD.jsx)(Cm, {
            action: aD[DD]
          }),
          centre: kD ? (0, HD.jsx)(Cm, {
            action: kD
          }) : DD("controller:actionWheelPick")
        })
      };
    var nT = aD(104);
    const sT = () => ((0, GD.useEffect)((() => {
        var DD, ED;
        const aD = (0, VD.i)(document.getElementById("root")),
          cD = (0, SD.f)(),
          mD = (() => {
            const DD = [sD.l.subscribe(lc.f, (() => {
                pc("blockBreak")
              })), sD.l.subscribe("damagedByOtherPlayer", (0, fc.i)((() => {
                pc("damage")
              }))), sD.l.subscribe("yourAttackHit", (0, fc.i)((DD => {
                let {
                  hitSelf: ED
                } = DD;
                ED || pc("hit")
              })))],
              ED = TD.i.onActivePadChanged((DD => {
                DD && pc("connect")
              }));
            return () => {
              for (const ED of DD) sD.l.unsubscribe(ED);
              ED()
            }
          })(),
          kD = (() => {
            const DD = new Em({
              getVisitId: Dm.j,
              peekVisitId: Dm.v,
              readReportedVisitId: () => {
                const DD = dc.j.getItem(am);
                return "string" === typeof DD ? DD : null
              },
              writeReportedVisitId: DD => {
                dc.j.setItem(am, DD)
              },
              isPadActive: SD.l,
              getPadFamily: () => {
                var DD, ED;
                return null !== (DD = null === (ED = TD.i.getActivePad()) || void 0 === ED ? void 0 : ED.family) && void 0 !== DD ? DD : null
              },
              canReport: Zc.isBloxdGa4Ready,
              getInputType: Oc.d,
              report: Zc.logControllerUsedToGtag
            });
            let ED = 0,
              aD = null;
            const cD = mD => {
                null === aD && ("notReady" !== DD.check(mD) || null !== aD || ED >= 20 || (ED++, aD = setTimeout((() => {
                  aD = null, cD(!1)
                }), 3e3)))
              },
              mD = sD.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                cD(!0)
              })),
              kD = (0, Dm.u)((() => {
                ED = 0, cD(!0)
              }));
            return () => {
              sD.l.unsubscribe(mD), kD(), null !== aD && clearTimeout(aD)
            }
          })(),
          vD = TD.i.onFrame(((DD, ED, aD) => {
            const cD = (0, SD.r)(DD, aD);
            uD.e.dispatch(DD, ED, cD)
          }));
        let ID = null !== (DD = null === (ED = TD.i.getActivePad()) || void 0 === ED ? void 0 : ED.family) && void 0 !== DD ? DD : null;
        const CD = TD.i.onActivePadChanged((DD => {
            var ED, aD;
            (uD.e.reset(), (0, SD.u)(), sD.l.Ou(TD.e, DD), (null !== (ED = null === DD || void 0 === DD ? void 0 : DD.family) && void 0 !== ED ? ED : null) !== ID) && (ID = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.family) && void 0 !== aD ? aD : null, sD.l.Ou(yD.c, (0, yD.h)()));
            !DD && (0, SD.l)() && (0, SD.v)(nD.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          FD = () => {
            "visible" !== document.visibilityState && uD.e.clear()
          },
          jD = () => {
            uD.e.clear()
          };
        document.addEventListener("visibilitychange", FD), window.addEventListener("blur", jD), TD.i.start(), (0, gc.o)();
        const eD = null;
        return () => {
          aD(), cD(), mD(), kD(), vD(), CD(), document.removeEventListener("visibilitychange", FD), window.removeEventListener("blur", jD), TD.i.stop(), null === eD || void 0 === eD || eD()
        }
      }), []), (0, HD.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, HD.jsx)(wm, {}), (0, HD.jsx)(Hm, {}), (0, HD.jsx)(Qm, {}), (0, HD.jsx)(Mk, {}), (0, HD.jsx)(dk, {}), (0, HD.jsx)(TT, {}), (0, HD.jsx)(vT, {})]
      })),
      IT = () => nT.featureFlags.useControllerSupport ? (0, HD.jsx)(sT, {}) : null;
    var uT = aD(13110),
      yT = aD(13760);
    const ST = new Set(gc.k),
      CT = DD => `${yT.h}${(0,yD.k)()}/${DD}`,
      FT = DD => {
        if (!(0, yT.d)(DD)) return null;
        const [ED, aD] = DD.slice(yT.h.length).split("/");
        return (0, uT.h)(ED) && ST.has(aD) ? (0, gc.h)(ED, aD) : null
      };
    var jT = aD(13766);
    const VT = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, SD.x)(), {
          gameState: aD,
          isUiHidden: cD
        } = (0, nD.n)(["gameState", "isUiHidden"]), {
          hideButtonHints: kD,
          sneakMode: TD
        } = (0, yD.o)(), [vD, sD] = (0, GD.useState)(jT.d);
        return (0, km.e)(Wm.k, sD), ED && !cD && "inGame" === aD && vD ? (0, HD.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!kD && (0, HD.jsx)(ym, {
            glyph: (0, ID.g)("toggle" === TD ? "sneak" : "sneakToggle")
          }), (0, HD.jsx)("span", {
            children: DD("controller:gameplaySneaking")
          })]
        }) : null
      },
      eT = 12,
      bT = DD => {
        let {
          trigger: ED,
          className: aD,
          children: cD
        } = DD;
        const mD = (0, GD.useRef)(null);
        return (0, GD.useEffect)((() => {
          let DD = 0;
          const aD = (0, ND.k)(ED, "y"),
            cD = () => {
              DD = requestAnimationFrame(cD);
              const kD = mD.current;
              if (!kD || null === ED || void 0 === ED || !ED.isConnected) return;
              const {
                left: TD,
                top: vD
              } = function(DD, ED, aD) {
                let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const kD = DD.left + DD.width / 2,
                  TD = Math.max(eT, aD.width - eT - ED.width),
                  vD = Math.min(Math.max(kD - ED.width / 2, eT), TD),
                  nD = aD.height - cD;
                let sD = 0,
                  ID = nD;
                if (mD) {
                  const DD = Math.max(0, mD.top),
                    cD = Math.min(nD, mD.bottom);
                  cD - DD >= Math.max(aD.height / 2, ED.height + 24) && (sD = DD, ID = cD)
                }
                const uD = DD.top + DD.height / 2 < (sD + ID) / 2 ? ID - eT - ED.height : sD + eT;
                return {
                  left: vD,
                  top: Math.max(eT, uD)
                }
              }(ED.getBoundingClientRect(), {
                width: kD.offsetWidth,
                height: kD.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Hk)) || 0, null !== aD && void 0 !== aD && aD.isConnected ? aD.getBoundingClientRect() : null);
              kD.style.transform = `translate3d(${Math.round(TD)}px, ${Math.round(vD)}px, 0)`, kD.style.visibility = "visible"
            };
          return cD(), () => {
            cancelAnimationFrame(DD)
          }
        }), [ED]), (0, HD.jsx)("div", {
          ref: mD,
          className: aD,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: cD
        })
      };
    var WT = aD(1911),
      wT = aD(13775),
      MT = aD(2012),
      AT = aD(2820),
      PT = aD(5006),
      NT = aD(13779),
      GT = aD(13785);
    const tT = {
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
      KT = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, SD.x)(), aD = (0, wT.b)(), cD = (0, Gm.l)("_tasks"), kD = (0, Gm.l)("_availableLeaderboards"), TD = (0, AT.h)("connectedGame", PT.c);
        if (!ED) return null;
        const vD = (DD => {
          let {
            hasShop: ED,
            hasTasksOrLeaderboards: aD,
            canInvite: cD
          } = DD;
          const mD = [];
          return ED && mD.push("shop"), aD && mD.push("tasks"), cD && mD.push("invite"), mD.push("leave"), mD
        })({
          hasShop: aD,
          hasTasksOrLeaderboards: !(!cD && !kD),
          canInvite: TD
        });
        return (0, HD.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: vD.map((ED => {
            const {
              icon: aD,
              labelKey: cD
            } = tT[ED], mD = "leave" === ED ? MT.R : MT.h;
            return (0, HD.jsx)(mD, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (DD => {
                  switch (DD) {
                    case "shop":
                      return sD.l.Ou(GT.l), void Ea.f.openPage(dE.p.SHOP);
                    case "tasks":
                      return void Ea.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, PT.h)();
                    case "leave":
                      (0, NT.b)()
                  }
                })(ED)
              },
              children: (0, HD.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, HD.jsx)(WT.e, {
                  name: aD
                }), (0, HD.jsx)("span", {
                  children: DD(cD)
                })]
              })
            }, ED)
          }))
        })
      };
    var HT = aD(2740);
    const QT = CD.A,
      rT = ["forward", "backward", "left", "right", "sprint"],
      qT = DD => DD.ctrlKey || DD.altKey || "Alt" === DD.key || "ArrowUp" === DD.key || "ArrowDown" === DD.key || "Tab" === DD.code || "/" === DD.key || "Slash" === DD.code;
    class BT {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(CD._).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(DD) {
        this.armed = DD
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || ED ? !DD.repeat && this.swallowedKeys.delete(DD.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(DD.code),
          continues: !1
        } : "Escape" === DD.key || DD.repeat && !this.swallowedKeys.has(DD.code) ? {
          swallow: !1,
          continues: !1
        } : aD ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(DD.code), {
          swallow: !0,
          continues: (0, SD.h)(DD)
        })
      }
      onKeyUp(DD) {
        return this.swallowedKeys.delete(DD.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const mD = (0, CD.v)(DD.values, this.previousHeld),
          kD = null === aD ? -1 : (0, CD.q)(aD),
          TD = kD >= 0 && mD[kD] && !this.previousHeld[kD],
          vD = mD.some(((DD, ED) => DD && !this.previousHeld[ED] && ED !== kD)),
          nD = Math.hypot(DD.leftStick.x, DD.leftStick.y) >= QT,
          sD = Math.hypot(DD.rightStick.x, DD.rightStick.y) >= QT,
          ID = nD && !this.leftStickWasPressed || sD && !this.rightStickWasPressed;
        this.previousHeld = mD, this.leftStickWasPressed = nD, this.rightStickWasPressed = sD;
        let uD = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, uD = !0);
        const yD = !ED && TD && !cD,
          SD = !yD && this.armed && !ED && (vD || ID);
        return (yD || SD) && (this.consumeNextFrame = !0, this.consumeAfterContinue = SD, uD = !0), {
          continues: SD,
          back: yD,
          consumeHeld: uD
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const JT = new Set([...HT.o, ...HT.K]),
      RT = DD => ((DD, ED, aD) => {
        const cD = Object.keys(ED).filter((cD => !aD.has(cD) && ED[cD].includes(DD)));
        return cD.length > 0 && cD.every((DD => rT.includes(DD)))
      })(DD, HT.C, JT),
      XT = (DD, ED, aD) => {
        const cD = new BT,
          mD = DD => {
            if (!DD.isTrusted) return;
            const {
              swallow: aD,
              continues: mD
            } = cD.onKeyDown(DD, !(0, SD.C)(DD) || (0, zc.h)() || (0, Da.t)(), RT(DD.code));
            aD && (DD.stopImmediatePropagation(), qT(DD) && DD.preventDefault()), mD && ((0, SD.v)("keyboardMouse"), ED())
          },
          kD = DD => {
            DD.isTrusted && cD.onKeyUp(DD) && (DD.stopImmediatePropagation(), qT(DD) && DD.preventDefault())
          },
          vD = () => {
            cD.forgetKeys()
          };
        window.addEventListener("keydown", mD, !0), window.addEventListener("keyup", kD, !0), window.addEventListener("blur", vD);
        const nD = TD.i.onFrame((DD => {
            const mD = uD.e.getActiveConsumerName(),
              kD = aD(),
              TD = kD ? (0, ID.g)("menuBack") : null,
              vD = null !== mD && "gameplay" !== mD,
              {
                continues: nD,
                back: sD,
                consumeHeld: CD
              } = cD.onPadFrame(DD, vD, TD, (0, SD.o)(DD));
            if (CD) {
              const DD = (0, yD.h)().swapSticks ? "right" : "left";
              uD.e.consumeAllHeld(cD.consumeLeavesMoveStick() ? DD : null)
            }
            sD ? null === kD || void 0 === kD || kD() : nD && ED()
          })),
          sD = (0, zc.i)(`pressToContinue:${DD}`, (() => cD.blocksGameplay()));
        return {
          setArmed: DD => {
            cD.setArmed(DD)
          },
          dispose: () => {
            window.removeEventListener("keydown", mD, !0), window.removeEventListener("keyup", kD, !0), window.removeEventListener("blur", vD), nD(), sD()
          }
        }
      };
    var oT = aD(11157),
      LT = aD(7139),
      xT = aD(6082),
      iT = aD(13113);
    const zT = DD => {
        let {
          text: ED
        } = DD;
        return (0, HD.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: ED
        })
      },
      fT = DD => {
        let {
          label: ED,
          hint: aD,
          options: cD,
          value: kD,
          onChange: TD
        } = DD;
        const {
          t: vD
        } = (0, mD.H)();
        return (0, HD.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, HD.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, HD.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, HD.jsx)("div", {
                className: "SliderText",
                children: ED
              }), aD && (0, HD.jsx)("div", {
                className: "ControllerSettingsHint",
                children: aD
              })]
            }), (0, HD.jsx)(xT.c, {
              options: cD.map((DD => ({
                label: "label" in DD ? DD.label : vD(DD.labelKey),
                value: DD.value
              }))),
              value: kD,
              onChange: DD => {
                TD(DD.value)
              }
            })]
          })
        })
      },
      lT = DD => {
        let {
          settingKey: ED,
          label: aD,
          range: cD,
          format: mD
        } = DD;
        const kD = (0, yD.o)();
        return (0, HD.jsx)(oT.i, {
          name: aD,
          min: cD.min,
          max: cD.max,
          step: cD.step,
          padStep: cD.step,
          initValue: kD[ED],
          format: mD,
          onChange: DD => {
            (0, yD.l)({
              [ED]: (0, iT.A)(DD, cD)
            })
          }
        })
      };
    var hT = aD(13790),
      YT = aD(13798);
    const UT = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      pT = DD => DD instanceof DOMException && ("SecurityError" === DD.name || "NotAllowedError" === DD.name),
      gT = DD => {
        const [ED] = [...DD.controllers].sort(((DD, ED) => YT.r[DD] - YT.r[ED]));
        return YT.o[ED]
      },
      ZT = DD => {
        (0, hT.e)().allowPhoneMotion().catch((ED => {
          DD && pT(ED) ? DD() : console.warn("Could not enable the motion sensor", ED)
        }))
      },
      OT = DD => {
        let {
          status: ED
        } = DD;
        const {
          t: aD
        } = (0, mD.H)(), [cD, kD] = (0, GD.useState)(null), TD = `${ED.controllers.join(",")}|${ED.phoneMotion}`;
        (0, GD.useEffect)((() => {
          kD(null)
        }), [TD]);
        const vD = () => {
          (0, hT.e)().connectController().then((DD => {
            kD(DD > 0 ? "openFailed" : null)
          })).catch((DD => {
            pT(DD) ? kD("needsClick") : console.warn("Could not connect motion controller", DD)
          }))
        };
        if (ED.hidSupported) {
          let DD = aD("controller:settingsGyroConnectHint");
          return "needsClick" === cD ? DD = aD("controller:settingsGyroConnectNeedsClick") : "openFailed" === cD ? DD = aD("controller:settingsGyroOpenFailed") : ED.controllers.length > 0 && (DD = aD("controller:settingsGyroConnected", {
            name: gT(ED)
          })), (0, HD.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, HD.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, HD.jsx)("div", {
                className: "ControllerSettingsHint",
                children: DD
              }), (0, HD.jsx)(MT.h, {
                onClick: vD,
                children: aD("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === ED.phoneMotion) return (0, HD.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, HD.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === cD && (0, HD.jsx)("div", {
              className: "ControllerSettingsHint",
              children: aD("controller:settingsGyroAllowNeedsTap")
            }), (0, HD.jsx)(MT.h, {
              onClick: () => {
                ZT((() => {
                  kD("needsTap")
                }))
              },
              children: aD("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const nD = "denied" === (sD = ED.phoneMotion) && (0, nT.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : UT[sD];
        var sD;
        return nD ? (0, HD.jsx)("div", {
          className: "ControllerSettingsHint",
          children: aD(nD)
        }) : null
      },
      dT = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, yD.o)(), aD = (0, hT.h)(), cD = (0, SD.B)(), kD = !aD.hidSupported && aD.phoneSupported && !aD.padConnected, TD = (aD.hidSupported || aD.phoneSupported) && !kD, vD = (0, ID.g)("pause");
        return (0, HD.jsxs)(HD.Fragment, {
          children: [(0, HD.jsx)(zT, {
            text: DD("controller:settingsGyro")
          }), kD && (0, HD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsGyroPhoneNeedsController")
          }), !TD && !kD && (0, HD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD(aD.hidBlocked || aD.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), TD && (0, HD.jsx)(oT.d, {
            label: DD(aD.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: ED.gyroAiming,
            onClick: DD => {
              var ED, aD;
              (0, yD.l)({
                gyroAiming: DD
              });
              const cD = null === (ED = null === (aD = navigator.userActivation) || void 0 === aD ? void 0 : aD.isActive) || void 0 === ED || ED;
              if (!DD || !cD) return;
              const mD = (0, hT.e)(),
                kD = mD.getStatus();
              kD.hidSupported ? mD.connectControllerIfNoneGranted().catch((DD => {
                console.warn("Motion controller picker unavailable", DD)
              })) : "needsPermission" === kD.phoneMotion && ZT()
            },
            circleInfoText: DD(aD.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), TD && aD.hidSupported && (0, HD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsGyroSteamHint")
          }), TD && ED.gyroAiming && (0, HD.jsxs)(HD.Fragment, {
            children: [(0, HD.jsx)(OT, {
              status: aD
            }), (0, HD.jsx)(lT, {
              settingKey: "gyroSensitivity",
              label: DD("controller:settingsGyroSensitivity"),
              range: iT._,
              format: iT.Q
            }), (0, HD.jsx)(fT, {
              label: DD("controller:settingsGyroActivation"),
              hint: "aiming" === ED.gyroActivation && (0, HD.jsx)(LT.b, {
                text: DD("controller:settingsGyroAimingHint", {
                  button: LT.e
                }),
                glyph: (0, ID.g)("use")
              }),
              options: iT.X,
              value: ED.gyroActivation,
              onChange: DD => {
                (0, yD.l)({
                  gyroActivation: DD
                })
              }
            }), "button" === ED.gyroActivation && (0, HD.jsx)(fT, {
              label: DD("controller:settingsGyroButton"),
              hint: DD("controller:settingsGyroButtonHint"),
              options: iT.v.filter((DD => DD !== vD || DD === ED.gyroButton)).map((DD => ({
                label: um(cD, DD),
                value: DD
              }))),
              value: ED.gyroButton,
              onChange: DD => {
                (0, yD.l)({
                  gyroButton: DD
                })
              }
            })]
          })]
        })
      };
    var Dv = aD(2255);
    const Ev = () => {
      const {
        t: DD
      } = (0, mD.H)(), ED = (0, yD.o)(), aD = (0, SD.B)();
      return (0, HD.jsxs)(HD.Fragment, {
        children: [(0, HD.jsx)(zT, {
          text: DD("controller:settingsAccessibility")
        }), (0, HD.jsx)(oT.d, {
          label: DD("controller:settingsSwapConfirmBack"),
          checked: (0, ID.J)(ED.swapConfirmBack, aD),
          onClick: DD => {
            (0, yD.l)({
              swapConfirmBack: DD === (0, ID.J)(null, aD) ? null : DD
            }), Dv.h.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: DD("controller:settingsSwapConfirmBackInfo")
        }), (0, HD.jsx)(fT, {
          label: DD("controller:settingsButtonRepeat"),
          hint: DD("controller:settingsButtonRepeatHint"),
          options: iT.u,
          value: ED.buttonRepeat,
          onChange: DD => {
            (0, yD.l)({
              buttonRepeat: DD
            })
          }
        }), (0, HD.jsx)(fT, {
          label: DD("controller:settingsTapHoldTime"),
          hint: DD("controller:settingsTapHoldTimeHint"),
          options: iT.Gb,
          value: ED.tapHoldTime,
          onChange: DD => {
            (0, yD.l)({
              tapHoldTime: DD
            })
          }
        }), (0, HD.jsx)(fT, {
          label: DD("controller:settingsEmoteButton"),
          hint: DD("wheel" === ED.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: iT.J,
          value: ED.emoteButton,
          onChange: DD => {
            (0, yD.l)({
              emoteButton: DD
            })
          }
        }), (0, HD.jsx)(fT, {
          label: DD("controller:settingsAttackMode"),
          hint: DD("toggle" === ED.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: iT.q,
          value: ED.attackMode,
          onChange: DD => {
            (0, yD.l)({
              attackMode: DD
            })
          }
        }), (0, HD.jsx)(oT.d, {
          label: DD("controller:settingsLargePointer"),
          checked: ED.largePointer,
          onClick: DD => {
            (0, yD.l)({
              largePointer: DD
            })
          },
          circleInfoText: DD("controller:settingsLargePointerInfo")
        })]
      })
    };
    var av = aD(13801);
    const cv = new class {
        constructor(DD) {
          this.router = DD, this.current = null
        }
        claim(DD, ED) {
          const aD = this.current;
          aD && (this.current = null, aD.release(), aD.onTakenOver());
          const cD = this.router.register({
              ...DD,
              name: "capture"
            }),
            mD = {
              release: cD,
              onTakenOver: ED
            };
          return this.current = mD, () => {
            this.current === mD && (this.current = null), cD()
          }
        }
      }(uD.e),
      mv = DD => {
        (0, GD.useEffect)((() => {
          if (!DD) return;
          const ED = DD();
          let aD = !1;
          const cD = () => {
              aD || (aD = !0, ED.onEnd())
            },
            mD = cv.claim({
              isActive: () => !aD,
              onFrame: DD => {
                ED.onFrame(DD, cD)
              }
            }, cD),
            kD = void 0 === ED.timeoutMs ? void 0 : window.setTimeout(cD, ED.timeoutMs),
            TD = DD => {
              "Escape" === DD.key && (DD.preventDefault(), DD.stopPropagation(), cD())
            };
          return window.addEventListener("keydown", TD, !0), () => {
            aD = !0, mD(), window.clearTimeout(kD), window.removeEventListener("keydown", TD, !0)
          }
        }), [DD])
      },
      kv = DD => {
        let {
          row: ED,
          capturing: aD,
          onCapture: cD,
          holdFillRef: kD,
          onRebind: TD,
          swapped: vD
        } = DD;
        const {
          t: nD
        } = (0, mD.H)();
        if ("fixed" === ED.kind) return (0, HD.jsx)(Fk.c, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, HD.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, HD.jsx)("div", {
              className: "ControlName",
              children: nD(ED.labelKey)
            }), (0, HD.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, HD.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, HD.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, HD.jsx)(ym, {
                    glyph: "move" === ED.stick ? (0, ID.p)() : (0, ID.n)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: sD
        } = ED, uD = (0, ID.g)(sD), yD = (0, ID.k)(sD), SD = uD !== yD && (0, ID.b)(sD, yD);
        return (0, HD.jsxs)(Fk.c, {
          level: 2,
          surface: "panel",
          className: KD()("ControlRow PadControlRow", {
            Capturing: aD
          }),
          children: [(0, HD.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, HD.jsx)("div", {
              className: "ControlName",
              children: nD(iT.i[sD])
            }), (0, HD.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!aD && (0, HD.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, HD.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    cD(sD)
                  },
                  children: (0, HD.jsx)(ym, {
                    glyph: uD
                  })
                }), SD && (0, HD.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: nD("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    TD(sD, yD)
                  },
                  children: (0, HD.jsx)(WT.e, {
                    name: "arrows-rotate"
                  })
                })]
              }), aD && (0, HD.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, HD.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, HD.jsx)("span", {
                    children: nD("controller:settingsCapturePrompt")
                  }), (0, HD.jsx)("div", {
                    ref: kD,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, HD.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    cD(null)
                  },
                  children: "\xd7"
                })]
              }), aD && (0, HD.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, HD.jsx)(LT.b, {
                  text: nD((0, ID.b)(sD, (0, ID.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: LT.e
                  }),
                  glyph: (0, ID.g)("menuBack")
                })
              })]
            })]
          }), vD.map((DD => (0, HD.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, HD.jsx)(LT.b, {
              text: nD("controller:settingsSwapNotice", {
                action: nD(iT.i[DD]),
                button: LT.e
              }),
              glyph: (0, ID.g)(DD)
            })
          }, DD))), aD && (0, HD.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${iT.z}ms`
            }
          })]
        })
      },
      Tv = [],
      vv = DD => {
        let {
          layoutSetting: ED
        } = DD;
        const {
          t: aD
        } = (0, mD.H)(), cD = (0, yD.o)();
        (0, SD.B)();
        const kD = (0, GD.useRef)(null),
          [TD, vD] = (0, GD.useState)(null),
          nD = (0, GD.useCallback)(((DD, ED) => {
            const aD = (0, yD.h)().bindings;
            (0, ID.B)(DD, ED);
            const cD = (0, ID.s)(aD, DD);
            vD(cD.length > 0 ? {
              action: DD,
              swapped: cD
            } : null)
          }), []),
          [sD, FD] = ((DD, ED) => {
            const [aD, cD] = (0, GD.useState)(null), mD = (0, GD.useMemo)((() => aD ? () => {
              const mD = (0, ID.g)("menuBack"),
                kD = new iT.b(mD, (0, ID.g)("menuConfirm"), (DD => (0, ID.b)(aD, DD)));
              return {
                onFrame: (cD, TD) => {
                  var vD;
                  const nD = cD.frame.timestampMs,
                    sD = kD.update({
                      ...cD,
                      isDown: DD => (0, CD.I)(cD.frame.values, DD)
                    }, nD);
                  null === (vD = DD.current) || void 0 === vD || vD.style.setProperty("width", 100 * kD.getBindHoldProgress(nD) + "%"), sD && ("bind" === sD.kind ? (uD.e.consumeButton(sD.button), ED(aD, sD.button)) : uD.e.consumeButton(mD), TD())
                },
                onEnd: () => {
                  cD(null)
                },
                timeoutMs: iT.z
              }
            } : null), [aD, DD, ED]);
            return mv(mD), [aD, cD]
          })(kD, nD),
          jD = DD => {
            DD && vD(null), FD(DD)
          };
        (0, GD.useEffect)((() => {
          if (!TD) return;
          const DD = window.setTimeout((() => {
            vD(null)
          }), iT.Db);
          return () => {
            window.clearTimeout(DD)
          }
        }), [TD]);
        const VD = !cD.swapSticks && 0 === Object.keys(cD.bindings).length;
        return (0, HD.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, HD.jsx)("div", {
            className: "SliderText",
            children: aD("controller:settingsRemap")
          }), (0, HD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: aD("controller:settingsRemapHint")
          }), (0, HD.jsx)(MT.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: VD,
            onClick: () => {
              jD(null), vD(null), (0, ID.F)()
            },
            children: aD("controller:settingsResetAll")
          }), ED, iT.sb.map(((DD, ED) => (0, HD.jsx)(av.d, {
            title: aD(DD.titleKey),
            defaultOpen: 0 === ED,
            children: DD.rows.map((DD => (0, HD.jsx)(kv, {
              row: DD,
              capturing: "action" === DD.kind && DD.action === sD,
              onCapture: jD,
              holdFillRef: kD,
              onRebind: nD,
              swapped: "action" === DD.kind && (null === TD || void 0 === TD ? void 0 : TD.action) === DD.action ? TD.swapped : Tv
            }, "action" === DD.kind ? DD.action : DD.labelKey)))
          }, DD.titleKey)))]
        })
      },
      nv = DD => {
        let {
          deadzone: ED,
          dotRef: aD,
          labelKey: cD
        } = DD;
        const {
          t: kD
        } = (0, mD.H)();
        return (0, HD.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, HD.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, HD.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * ED + "%",
                height: 100 * ED + "%"
              }
            }), (0, HD.jsx)("div", {
              ref: aD,
              className: "ControllerTesterDot"
            })]
          }), (0, HD.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: kD(cD)
          })]
        })
      },
      sv = (DD, ED, aD, cD) => {
        var mD;
        DD && (DD.style.left = 50 + 50 * Math.max(-1, Math.min(1, ED.x)) + "%", DD.style.top = 50 + 50 * Math.max(-1, Math.min(1, ED.y)) + "%", null === (mD = DD.parentElement) || void 0 === mD || mD.classList.toggle("Active", cD || Math.hypot(ED.x, ED.y) > aD))
      },
      Iv = DD => {
        const ED = {
            deadzone: DD.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          aD = {
            deadzone: DD.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return DD.swapSticks ? {
          left: aD,
          right: ED
        } : {
          left: ED,
          right: aD
        }
      },
      uv = () => {
        const {
          t: DD
        } = (0, mD.H)(), ED = (() => {
          const [DD, ED] = (0, GD.useState)((() => TD.i.getActivePad()));
          return (0, km.e)(TD.e, (() => {
            ED(TD.i.getActivePad())
          })), DD
        })(), aD = Iv((0, yD.o)()), cD = (0, GD.useRef)(null), kD = (0, GD.useRef)(null), vD = (0, GD.useRef)([]), nD = (0, GD.useRef)(null), sD = (0, GD.useRef)(null), [SD, FD] = (DD => {
          const [ED, aD] = (0, GD.useState)(!1), cD = (0, GD.useMemo)((() => ED ? () => {
            const ED = (0, ID.g)("menuBack"),
              cD = new iT.e;
            return {
              onFrame: (aD, mD) => {
                var kD;
                const TD = cD.update({
                  pressed: aD.wasPressed(ED),
                  held: aD.isHeld(ED)
                }, aD.frame.timestampMs);
                null === (kD = DD.current) || void 0 === kD || kD.style.setProperty("width", 100 * TD + "%"), TD >= 1 && (uD.e.consumeButton(ED), mD())
              },
              onEnd: () => {
                aD(!1)
              }
            }
          } : null), [ED, DD]);
          return mv(cD), [ED, aD]
        })(kD);
        (0, GD.useEffect)((() => {
          const DD = DD => {
            for (const aD of CD.ab) {
              const ED = (0, CD.q)(aD),
                cD = vD.current[ED];
              if (!cD) continue;
              const mD = DD.values[ED];
              cD.classList.toggle("Pressed", mD >= CD.A), (0, CD.L)(ED) && cD.style.setProperty("--trigger-fill", `${Math.round(100*mD)}%`)
            }
            const ED = Iv((0, yD.h)());
            sv(nD.current, DD.leftStick, ED.left.deadzone, DD.values[(0, CD.q)("LS")] >= CD.A), sv(sD.current, DD.rightStick, ED.right.deadzone, DD.values[(0, CD.q)("RS")] >= CD.A)
          };
          return ED || DD((0, CD.x)()), TD.i.onFrame(DD)
        }), [ED]), (0, GD.useEffect)((() => {
          ED || FD(!1)
        }), [ED, FD]), (0, GD.useEffect)((() => {
          var DD;
          SD && (null === (DD = cD.current) || void 0 === DD || DD.scrollIntoView({
            block: "nearest"
          }))
        }), [SD]);
        const jD = iT.nb.find((DD => DD.value === (null === ED || void 0 === ED ? void 0 : ED.family)));
        return (0, HD.jsxs)("div", {
          ref: cD,
          className: KD()("SettingBox ControllerTester", {
            Testing: SD
          }),
          children: [(0, HD.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, HD.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [ED && (0, HD.jsx)("div", {
                children: DD("controller:settingsTesterFamily", {
                  family: jD ? DD(jD.labelKey) : ED.family
                })
              }), ED && (0, HD.jsx)("div", {
                className: "ControllerTesterPadId",
                children: ED.id
              }), !ED && (0, HD.jsx)("div", {
                children: DD("controller:settingsTesterNoPad")
              })]
            }), (ED || SD) && (0, HD.jsx)(MT.h, {
              className: "ControllerTesterToggle",
              onClick: () => {
                FD(!SD)
              },
              children: DD(SD ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), ED && !SD && (0, HD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsTesterHint")
          }), SD && (0, HD.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, HD.jsx)(LT.b, {
              text: DD("controller:settingsTesterTesting", {
                button: LT.e
              }),
              glyph: (0, ID.g)("menuBack")
            }), (0, HD.jsx)("div", {
              ref: kD,
              className: "ControllerTesterExitFill"
            })]
          }), (0, HD.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, HD.jsx)(nv, {
              deadzone: aD.left.deadzone,
              dotRef: nD,
              labelKey: aD.left.labelKey
            }), (0, HD.jsx)("div", {
              className: "ControllerTesterButtons",
              children: CD.ab.map((DD => {
                const aD = (0, CD.q)(DD);
                return (0, HD.jsx)(Fk.c, {
                  level: 2,
                  ref: DD => {
                    vD.current[aD] = DD
                  },
                  className: (0, CD.L)(aD) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, HD.jsx)(ym, {
                    glyph: DD,
                    family: null === ED || void 0 === ED ? void 0 : ED.family
                  })
                }, DD)
              }))
            }), (0, HD.jsx)(nv, {
              deadzone: aD.right.deadzone,
              dotRef: sD,
              labelKey: aD.right.labelKey
            })]
          })]
        })
      },
      yv = (0, GD.memo)((function() {
        const {
          t: DD
        } = (0, mD.H)(), ED = (0, yD.o)(), [aD, cD] = (0, GD.useState)(!1);
        return (0, GD.useEffect)((() => {
          if (!aD) return;
          const DD = window.setTimeout((() => {
            cD(!1)
          }), iT.Db);
          return () => {
            window.clearTimeout(DD)
          }
        }), [aD]), (0, HD.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, HD.jsx)(zT, {
            text: DD("controller:settingsLook")
          }), (0, HD.jsx)(lT, {
            settingKey: "lookSensitivityX",
            label: DD("controller:settingsLookSensitivityX"),
            range: iT.wb,
            format: iT.U
          }), (0, HD.jsx)(lT, {
            settingKey: "lookSensitivityY",
            label: DD("controller:settingsLookSensitivityY"),
            range: iT.wb,
            format: iT.U
          }), (0, HD.jsx)(lT, {
            settingKey: "aimLookSensitivity",
            label: DD("controller:settingsAimLookSensitivity"),
            range: iT.m,
            format: iT.U
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsLookCurve"),
            hint: DD("controller:settingsLookCurveHint"),
            options: iT.hb,
            value: ED.lookCurve,
            onChange: DD => {
              (0, yD.l)({
                lookCurve: DD
              })
            }
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsInvertLookX"),
            checked: ED.invertLookX,
            onClick: DD => {
              (0, yD.l)({
                invertLookX: DD
              })
            }
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsInvertLookY"),
            checked: ED.invertLookY,
            onClick: DD => {
              (0, yD.l)({
                invertLookY: DD
              })
            }
          }), (0, HD.jsx)(lT, {
            settingKey: "lookDeadzone",
            label: DD("controller:settingsLookDeadzone"),
            range: iT.G,
            format: iT.N
          }), (0, HD.jsx)(dT, {}), (0, HD.jsx)(zT, {
            text: DD("controller:settingsMovement")
          }), (0, HD.jsx)(lT, {
            settingKey: "moveDeadzone",
            label: DD("controller:settingsMoveDeadzone"),
            range: iT.G,
            format: iT.N
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsAutoSprint"),
            checked: ED.autoSprint,
            onClick: DD => {
              (0, yD.l)({
                autoSprint: DD
              })
            },
            circleInfoText: DD("controller:settingsAutoSprintInfo")
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsSneak"),
            options: iT.Ab,
            value: ED.sneakMode,
            onChange: DD => {
              (0, yD.l)({
                sneakMode: DD
              })
            }
          }), (0, HD.jsx)(zT, {
            text: DD("controller:settingsButtons")
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsPromptFamily"),
            options: iT.nb,
            value: ED.promptFamily,
            onChange: DD => {
              (0, yD.l)({
                promptFamily: DD
              })
            }
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsHideButtonHints"),
            checked: ED.hideButtonHints,
            onClick: DD => {
              (0, yD.l)({
                hideButtonHints: DD
              })
            }
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsVibration"),
            checked: ED.vibration,
            onClick: DD => {
              (0, yD.l)({
                vibration: DD
              }), DD && pc("preview")
            }
          }), (0, HD.jsx)(lT, {
            settingKey: "cursorSpeed",
            label: DD("controller:settingsCursorSpeed"),
            range: iT.E,
            format: iT.U
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsCursorMagnetism"),
            checked: ED.cursorMagnetism,
            onClick: DD => {
              (0, yD.l)({
                cursorMagnetism: DD
              })
            }
          }), (0, HD.jsx)(oT.d, {
            label: DD("controller:settingsMenuBackToCategories"),
            checked: ED.menuBackToCategories,
            onClick: DD => {
              (0, yD.l)({
                menuBackToCategories: DD
              })
            }
          }), (0, HD.jsx)(vv, {
            layoutSetting: (0, HD.jsxs)(HD.Fragment, {
              children: [ID.c.map((aD => (0, HD.jsx)(oT.d, {
                label: DD(iT.db[aD]),
                checked: (0, ID.x)(aD, ED),
                onClick: DD => {
                  cD(!(0, ID.K)(aD, DD))
                }
              }, aD))), aD && (0, HD.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: DD("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, HD.jsx)(Ev, {}), (0, HD.jsx)(zT, {
            text: DD("controller:settingsAlternatives")
          }), (0, HD.jsx)("div", {
            className: "ControllerSettingsHint",
            children: DD("controller:settingsAlternativesHint")
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsMenuNavigation"),
            hint: DD("controller:settingsMenuNavigationHint"),
            options: iT.kb,
            value: ED.menuNavigation,
            onChange: DD => {
              (0, yD.l)({
                menuNavigation: DD
              })
            }
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsInventoryNavigation"),
            hint: DD("controller:settingsInventoryNavigationHint"),
            options: iT.$,
            value: ED.inventoryNavigation,
            onChange: DD => {
              (0, yD.l)({
                inventoryNavigation: DD
              })
            }
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsQuickChat"),
            hint: DD("controller:settingsQuickChatHint"),
            options: iT.pb,
            value: ED.quickChat,
            onChange: DD => {
              (0, yD.l)({
                quickChat: DD
              })
            }
          }), (0, HD.jsx)(fT, {
            label: DD("controller:settingsLeaderboardButton"),
            hint: DD("controller:settingsLeaderboardButtonHint"),
            options: iT.eb,
            value: ED.leaderboardButton,
            onChange: DD => {
              (0, yD.l)({
                leaderboardButton: DD
              })
            }
          }), (0, HD.jsx)(zT, {
            text: DD("controller:settingsTester")
          }), (0, HD.jsx)(uv, {})]
        })
      }));
    (0, mD.b)(cD);
    for (const Vv of (0, kD.m)()) Vv.connected ? TD.i.handleConnectionEvent(Vv) : TD.i.handleDisconnectionEvent(Vv);
    const Sv = () => null !== TD.i.getActivePad(),
      Cv = () => pE.getState(),
      Fv = () => pE.isSteppingSlots(),
      jv = (DD, ED) => {
        const aD = ic.getFocused();
        ic.isActive() && aD && DD.contains(aD) && ic.setFocus(ED, {
          scroll: !1
        })
      }
  },
  13069: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      h: () => sD
    });
    var cD = aD(1969),
      mD = aD(1965);
    const kD = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      TD = "28de",
      vD = new Set(["1205"]),
      nD = (DD, ED) => {
        const aD = (0, cD.c)(DD);
        if ((null === aD || void 0 === aD ? void 0 : aD.vendor) === TD) return vD.has(aD.product) ? "steamdeck" : "xbox";
        if (aD && kD[aD.vendor]) return kD[aD.vendor];
        if ((0, mD.c)(DD)) return "nintendo";
        const nD = `${DD} ${null!==ED&&void 0!==ED?ED:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(nD) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(nD) ? "nintendo" : /steam deck/.test(nD) ? "steamdeck" : "xbox"
      },
      sD = DD => {
        var ED;
        return (null === (ED = (0, cD.c)(DD)) || void 0 === ED ? void 0 : ED.vendor) === TD
      }
  },
  13125: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD,
      g: () => vD
    });
    var cD = aD(13060);
    const mD = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      kD = new Set(["capture", "gameplay"]),
      TD = ["Up", "Down", "Left", "Right"],
      vD = DD => TD.includes(DD),
      nD = .25;
    const sD = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(cD._).fill(!1), this.previousHeld = new Array(cD._).fill(!1), this.consumedButtons = new Array(cD._).fill(!1), this.suppressedReleases = new Array(cD._).fill(!1), this.wakeOwned = new Array(cD._).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, cD.x)()
      }
      register(DD) {
        return this.consumers.has(DD.name) && console.warn(`Controller consumer "${DD.name}" registered twice; the newer one replaces it.`), this.consumers.set(DD.name, DD), () => {
          var ED;
          this.consumers.get(DD.name) === DD && (this.activeName === DD.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (ED = this.peek) || void 0 === ED ? void 0 : ED.over) === DD.name && (this.peek = null), this.consumers.delete(DD.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(DD) {
        return this.held[(0, cD.q)(DD)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(cD._).fill(!1), this.previousHeld = new Array(cD._).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, cD.x)()
      }
      dispatch(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = DD, this.previousHeld = this.held, this.held = (0, cD.v)(DD.values, this.previousHeld);
        for (let kD = 0; kD < cD._; kD++) this.suppressedReleases[kD] = !this.held[kD] && this.consumedButtons[kD], this.held[kD] || (this.consumedButtons[kD] = !1), this.wakeOwned[kD] && (this.held[kD] ? (this.consumedButtons[kD] = !0, this.wakeOwned[kD] = !1) : DD.values[kD] < cD.W && (this.wakeOwned[kD] = !1));
        Math.hypot(DD.leftStick.x, DD.leftStick.y) < nD && (this.leftStickConsumed = !1), Math.hypot(DD.rightStick.x, DD.rightStick.y) < nD && (this.rightStickConsumed = !1);
        const mD = this.pickActive();
        if ((null === mD || void 0 === mD ? void 0 : mD.name) !== this.activeName) {
          var TD, vD, sD, ID, uD, yD;
          const DD = this.activeName,
            ED = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            aD = null !== (TD = null === mD || void 0 === mD || null === (vD = mD.peek) || void 0 === vD ? void 0 : vD.call(mD)) && void 0 !== TD ? TD : null,
            kD = null === DD && !!aD && !(null === (sD = this.consumers.get(aD.over)) || void 0 === sD || !sD.onPeekFrame),
            nD = aD && (aD.over === DD || kD) ? aD : null,
            SD = null !== this.peek && this.peek.over === (null === mD || void 0 === mD ? void 0 : mD.name) ? this.peek : null;
          this.deactivateCurrent(null !== nD, null !== SD), this.activeName = null !== (ID = null === mD || void 0 === mD ? void 0 : mD.name) && void 0 !== ID ? ID : null, null === DD || this.handOffPending || this.consumeAllHeld();
          const CD = null === (uD = null !== nD && void 0 !== nD ? nD : SD) || void 0 === uD ? void 0 : uD.stick;
          "left" === CD && ED.left ? this.leftStickConsumed = !1 : "right" === CD && ED.right && (this.rightStickConsumed = !1), this.peek = nD, mD || null === DD ? mD && (null === (yD = this.idleResume) || void 0 === yD ? void 0 : yD.name) === mD.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: DD,
            left: ED.left && this.leftStickConsumed,
            right: ED.right && this.rightStickConsumed
          }, mD && (this.idleResume = null);
          for (let mD = 0; mD < cD._; mD++) this.previousHeld[mD] && !this.held[mD] && (this.suppressedReleases[mD] = !0)
        }
        var SD, CD;
        (this.handOffPending = !1, mD) && (aD && !kD.has(mD.name) && this.consumeWakePress(mD), mD.onFrame(this.buildInput(DD, ED, aD)), this.peek && (null === (SD = this.consumers.get(this.peek.over)) || void 0 === SD || null === (CD = SD.onPeekFrame) || void 0 === CD || CD.call(SD, this.buildInput(DD, ED, !1, this.peek.stick))))
      }
      consumeWakePress(DD) {
        for (let mD = 0; mD < cD._; mD++) {
          var ED, aD;
          const kD = cD.ab[mD];
          (null !== (ED = null === (aD = DD.wakePressActs) || void 0 === aD ? void 0 : aD.call(DD, kD)) && void 0 !== ED ? ED : TD.includes(kD)) || (this.held[mD] ? this.consumedButtons[mD] = !0 : this.lastFrame.values[mD] >= cD.T && (this.wakeOwned[mD] = !0))
        }
      }
      pickActive() {
        for (const DD of mD) {
          const ED = this.consumers.get(DD);
          if (ED && ED.isActive()) return ED
        }
        return null
      }
      deactivateCurrent() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var aD, cD, mD, kD;
        this.activeName && (null === (aD = this.consumers.get(this.activeName)) || void 0 === aD || null === (cD = aD.onDeactivate) || void 0 === cD || cD.call(aD, DD));
        this.peek && !ED && (null === (mD = this.consumers.get(this.peek.over)) || void 0 === mD || null === (kD = mD.onDeactivate) || void 0 === kD || kD.call(mD, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let mD = 0; mD < cD._; mD++) this.held[mD] && (this.consumedButtons[mD] = !0);
        const {
          leftStick: ED,
          rightStick: aD
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== DD && (this.leftStickConsumed || Math.hypot(ED.x, ED.y) >= nD), this.rightStickConsumed = "right" !== DD && (this.rightStickConsumed || Math.hypot(aD.x, aD.y) >= nD)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(DD) {
        const ED = (0, cD.q)(DD);
        this.held[ED] && (this.consumedButtons[ED] = !0)
      }
      buildInput(DD, ED, aD, mD) {
        const kD = this.held,
          TD = this.previousHeld,
          vD = mD ? new Array(cD._).fill(!0) : [...this.consumedButtons],
          nD = mD ? vD : [...this.suppressedReleases],
          sD = !this.leftStickConsumed && (!mD || "left" === mD),
          ID = !this.rightStickConsumed && (!mD || "right" === mD);
        return {
          frame: DD,
          dtMs: ED,
          isHeld: DD => {
            const ED = (0, cD.q)(DD);
            return kD[ED] && !vD[ED]
          },
          wasPressed: DD => {
            const ED = (0, cD.q)(DD);
            return kD[ED] && !TD[ED] && !vD[ED]
          },
          wasReleased: DD => {
            const ED = (0, cD.q)(DD);
            return !kD[ED] && TD[ED] && !nD[ED]
          },
          value: ED => {
            const aD = (0, cD.q)(ED);
            return vD[aD] ? 0 : DD.values[aD]
          },
          leftStick: sD ? DD.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: ID ? DD.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: aD
        }
      }
    }
  },
  13107: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD.e,
      g: () => yD.i,
      h: () => tD,
      k: () => KD,
      l: () => HD,
      o: () => QD
    });
    var cD = aD(70),
      mD = aD(1067),
      kD = aD(28),
      TD = aD(2e3),
      vD = aD(44),
      nD = aD(13110),
      sD = aD(13060),
      ID = aD(13102),
      uD = aD(13055),
      yD = aD(2765),
      SD = aD(13113);
    const CD = {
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
      FD = "controllerSettings",
      jD = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      VD = ["auto", ...nD.d],
      eD = DD => ED => "number" === typeof ED && Number.isFinite(ED) ? (0, SD.A)(ED, DD) : void 0,
      bD = DD => "boolean" === typeof DD ? DD : void 0,
      WD = DD => ED => (0, mD.f)(DD, ED) ? ED : void 0,
      wD = {
        lookSensitivityX: eD(SD.wb),
        lookSensitivityY: eD(SD.wb),
        aimLookSensitivity: eD(SD.m),
        invertLookX: bD,
        invertLookY: bD,
        lookCurve: WD(sD.P),
        lookDeadzone: eD(SD.G),
        moveDeadzone: eD(SD.G),
        swapSticks: bD,
        autoSprint: bD,
        sneakMode: WD(["toggle", "hold"]),
        tapHoldTime: WD(["short", "medium", "long"]),
        attackMode: WD(["hold", "toggle"]),
        promptFamily: WD(VD),
        hideButtonHints: bD,
        vibration: bD,
        cursorSpeed: eD(SD.E),
        cursorMagnetism: bD,
        buttonRepeat: WD(sD.s),
        largePointer: bD,
        menuBackToCategories: bD,
        swapConfirmBack: bD,
        menuNavigation: WD(["hybrid", "focus", "cursor"]),
        inventoryNavigation: WD(["hybrid", "slot", "cursor"]),
        quickChat: WD(["wheel", "off"]),
        leaderboardButton: WD(["shop", "leaderboard"]),
        gyroAiming: bD,
        gyroSensitivity: eD(SD._),
        gyroActivation: WD(["always", "aiming", "button"]),
        gyroButton: WD(sD.ab),
        emoteButton: WD(["tapHold", "wheel"])
      },
      MD = [{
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
      AD = DD => {
        const ED = {};
        if ("object" !== typeof DD || null === DD) return ED;
        for (const [aD, cD] of Object.entries(DD)) Object.prototype.hasOwnProperty.call(ID.h, aD) && (0, mD.f)(sD.ab, cD) && (ED[aD] = cD);
        return ED
      },
      PD = DD => {
        const ED = {};
        for (const aD of Object.keys(CD))("bindings" === aD ? Object.keys(DD.bindings).length > 0 : DD[aD] !== CD[aD]) && (ED[aD] = DD[aD]);
        0 !== Object.keys(ED).length ? vD.h.setItem(FD, ED) : vD.h.removeItem(FD)
      };
    let ND = (() => {
        const DD = vD.h.getItem(FD),
          ED = (DD => {
            const ED = "object" === typeof DD && null !== DD ? DD : {},
              aD = {
                ...CD,
                bindings: AD(ED.bindings)
              };
            for (const mD of Object.keys(wD)) {
              const DD = wD[mD](ED[mD]);
              void 0 !== DD && (aD[mD] = DD)
            }
            const cD = Object.keys(ED).filter((DD => !!Object.prototype.hasOwnProperty.call(CD, DD) && ("bindings" === DD ? "object" !== typeof ED.bindings || null === ED.bindings || Object.keys(ED.bindings).length !== Object.keys(aD.bindings).length : aD[DD] !== ED[DD])));
            return cD.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${cD.join(", ")}`), aD
          })(DD);
        return null !== DD && void 0 !== DD && PD(ED), ED
      })(),
      GD = {
        ...ND,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const DD = {},
            ED = new URLSearchParams(window.location.search);
          for (const {
              param: aD,
              key: cD
            }
            of MD) {
            const mD = wD[cD](ED.get(aD));
            void 0 !== mD && (DD[cD] = mD)
          }
          return DD
        })()
      };
    const tD = () => GD,
      KD = () => {
        var DD, ED;
        const aD = tD().promptFamily;
        return "auto" !== aD ? aD : null !== (DD = null === (ED = uD.i.getActivePad()) || void 0 === ED ? void 0 : ED.family) && void 0 !== DD ? DD : "xbox"
      },
      HD = DD => {
        const ED = GD;
        ND = {
          ...ND,
          ...DD
        }, PD(ND), GD = {
          ...GD,
          ...DD
        }, (DD => {
          kD.l.Ou(yD.i, GD), jD.some((ED => DD[ED] !== GD[ED])) && kD.l.Ou(yD.e, GD)
        })(ED)
      },
      QD = () => {
        const [DD, ED] = (0, cD.useState)(GD);
        return (0, TD.e)(yD.i, ED), DD
      }
  },
  13559: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    const cD = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      mD = DD => cD.has(DD)
  },
  13055: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD.d,
      i: () => FD
    });
    var cD = aD(13060),
      mD = aD(13069),
      kD = aD(13076),
      TD = aD(13084),
      vD = aD(1960),
      nD = aD(1984),
      sD = aD(1965),
      ID = aD(13093),
      uD = aD(2765);
    const yD = kD.d.max,
      SD = DD => {
        const ED = new Array(cD._).fill(0);
        for (let aD = 0; aD < cD._ && aD < DD.buttons.length; aD++) {
          const mD = DD.buttons[aD];
          ED[aD] = mD.pressed && !(0, cD.L)(aD) ? Math.max(mD.value, cD.A) : mD.value
        }
        return ED
      },
      CD = (DD, ED) => {
        var aD, cD;
        return {
          x: null !== (aD = DD.axes[ED]) && void 0 !== aD ? aD : 0,
          y: null !== (cD = DD.axes[ED + 1]) && void 0 !== cD ? cD : 0
        }
      };
    const FD = new class {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.b;
        this.readGamepads = DD, this.requireTrustedPads = ED, this.nativeReader = aD, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, vD.f)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = DD => {
          DD.isTrusted && this.trustedIndices.add(DD.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = DD => {
          this.trustedIndices.delete(DD.gamepad.index)
        }, this.My = DD => {
          if (this.rafId = 0, !this.running) return;
          const ED = 0 === this.lastTimestampMs ? 16 : Math.min(100, DD - this.lastTimestampMs);
          this.lastTimestampMs = DD;
          try {
            this.poll(DD, ED)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.My))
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
      onFrame(DD) {
        return this.frameListeners.add(DD), () => {
          this.frameListeners.delete(DD)
        }
      }
      onActivePadChanged(DD) {
        return this.connectionListeners.add(DD), () => {
          this.connectionListeners.delete(DD)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(DD) {
        return this.connectedListeners.add(DD), () => {
          this.connectedListeners.delete(DD)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const DD = this.readPads()[this.activeInfo.index],
          ED = DD ? this.readPad(DD) : null;
        return ED && ED.id === this.activeInfo.id ? DD : null
      }
      poll(DD, ED) {
        var aD, mD;
        const TD = this.readPads();
        let vD = null,
          nD = !1;
        const sD = [],
          ID = Math.max(TD.length, this.slots.length);
        for (let bD = 0; bD < ID; bD++) {
          var uD;
          const ED = bD < TD.length ? TD[bD] : null,
            aD = ED ? this.readPad(ED) : null;
          if (!aD || !aD.connected || !this.isUsable(aD)) {
            this.slots[bD] = null;
            continue
          }
          let mD = this.slots[bD];
          mD && mD.id === aD.id || (mD = {
            id: aD.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new kD.b,
            rightRest: new kD.b
          }, this.slots[bD] = mD);
          const ID = CD(aD, 0),
            FD = CD(aD, 2),
            jD = "standard" === aD.mapping ? 0 : kD.j,
            VD = null === mD.lastPollMs ? 0 : Math.min(Math.max(0, DD - mD.lastPollMs), kD.g);
          mD.lastPollMs = DD, mD.leftInBandMs = Math.hypot(ID.x, ID.y) < yD ? null === mD.leftInBandMs ? 0 : mD.leftInBandMs + VD : null, mD.rightInBandMs = Math.hypot(FD.x, FD.y) < yD ? null === mD.rightInBandMs ? 0 : mD.rightInBandMs + VD : null, !mD.leftSettled && null !== mD.leftInBandMs && mD.leftInBandMs >= jD && (mD.leftSettled = !0), !mD.rightSettled && null !== mD.rightInBandMs && mD.rightInBandMs >= jD && (mD.rightSettled = !0), mD.leftRest.observe(ID, DD), mD.rightRest.observe(FD, DD);
          const eD = SD(aD),
            WD = (0, cD.v)(eD, mD.held),
            wD = mD.held,
            MD = WD.map(((DD, ED) => DD && !wD[ED]));
          mD.held = WD;
          const AD = {
            pad: aD,
            slot: mD,
            values: eD
          };
          bD === (null === (uD = this.activeInfo) || void 0 === uD ? void 0 : uD.index) && aD.id === this.activeInfo.id ? (vD = AD, nD = MD.includes(!0)) : MD.includes(!0) && sD.push({
            polled: AD,
            rose: MD
          })
        }
        const FD = this.slots.some((DD => null !== DD));
        if (FD !== this.anyPadConnected) {
          this.anyPadConnected = FD;
          for (const DD of this.connectedListeners) DD()
        }
        const jD = null !== (aD = null === (mD = vD) || void 0 === mD ? void 0 : mD.slot.held) && void 0 !== aD ? aD : [],
          VD = nD ? void 0 : sD.find((DD => {
            let {
              rose: ED
            } = DD;
            return ED.some(((DD, ED) => DD && !jD[ED]))
          }));
        if (VD ? (vD = VD.polled, this.setActive(VD.polled.pad)) : this.activeInfo && !vD && this.setActive(null), !vD || !this.activeInfo) return;
        const eD = ((DD, ED) => {
          let {
            pad: aD,
            slot: mD,
            values: kD
          } = DD;
          const TD = (0, cD.x)(ED);
          return TD.values = kD, mD.leftSettled && (TD.leftStick = mD.leftRest.apply(CD(aD, 0))), mD.rightSettled && (TD.rightStick = mD.rightRest.apply(CD(aD, 2))), TD
        })(vD, DD);
        for (const cD of this.frameListeners) cD(eD, ED, this.activeInfo)
      }
      readPad(DD) {
        const ED = this.readSnapshot(DD);
        return ED && (0, sD.f)(ED) ? (0, ID.b)(ED) : ED
      }
      readSnapshot(DD) {
        if (this.nativeReader) try {
          return this.nativeReader(DD)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, TD.g)(DD)
      }
      isUsable(DD) {
        if ((0, vD.j)(DD.id)) return !1;
        const ED = !this.requireTrustedPads || this.trustedIndices.has(DD.index);
        return (0, vD.e)(DD, this.androidChromium) ? ED : (this.warnedNonStandardIds.has(DD.id) || (this.warnedNonStandardIds.add(DD.id), console.warn(`Controller "${DD.id}" has no standard button mapping, so it is ignored.`)), ED && (0, nD.e)(DD), !1)
      }
      setActive(DD) {
        this.activeInfo = DD ? {
          index: DD.index,
          id: DD.id,
          family: (0, mD.e)(DD.id, DD.vendorName)
        } : null;
        for (const ED of this.connectionListeners) ED(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (DD) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", DD)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.My))
      }
    }(TD.f, !0);
    FD.listenForConnections()
  },
  13566: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD
    });
    const cD = {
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
  13658: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      e: () => vD
    });
    var cD = aD(28),
      mD = aD(13640);
    let kD = !1;
    const TD = () => kD,
      vD = DD => {
        DD !== kD && (kD = DD, cD.l.Ou(mD.f, kD))
      }
  },
  13649: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      h: () => nD
    });
    var cD = aD(28),
      mD = aD(13640);
    let kD = null,
      TD = 0;
    const vD = () => kD,
      nD = DD => {
        null === DD && null === kD || (kD = null === DD ? null : {
          id: ++TD,
          holdMs: DD
        }, cD.l.Ou(mD.g, kD))
      }
  },
  13661: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      f: () => vD
    });
    var cD = aD(28),
      mD = aD(13640);
    let kD = !1;
    const TD = () => kD,
      vD = DD => {
        DD !== kD && (kD = DD, cD.l.Ou(mD.i, kD))
      }
  },
  13766: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD,
      e: () => vD
    });
    var cD = aD(28),
      mD = aD(13640);
    let kD = !1;
    const TD = () => kD,
      vD = DD => {
        DD !== kD && (kD = DD, cD.l.Ou(mD.k, kD))
      }
  },
  13597: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD
    });
    class cD {
      constructor() {
        this.downAtMs = null
      }
      update(DD, ED, aD, cD) {
        if (DD) return this.downAtMs = aD, null;
        if (null === this.downAtMs) return null;
        const mD = aD - this.downAtMs >= cD;
        return ED ? mD ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, mD ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  13138: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD,
      h: () => yD,
      k: () => vD,
      o: () => bD,
      q: () => eD
    });
    var cD = aD(44),
      mD = aD(13110),
      kD = aD(13060);
    const TD = (() => {
        try {
          return aD(13143)
        } catch {
          return null
        }
      })(),
      vD = [...kD.ab, "LeftStick", "RightStick"],
      nD = new Map,
      sD = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      ID = (new Set(Object.values(sD)), {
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
      uD = (DD, ED) => {
        var aD, cD;
        return null !== (aD = null === (cD = ID[sD[DD]]) || void 0 === cD ? void 0 : cD[ED]) && void 0 !== aD ? aD : 1
      },
      yD = (DD, ED) => {
        const aD = `./${sD[DD]}/${ED}.svg`;
        let cD = nD.get(aD);
        return void 0 === cD && (cD = TD ? TD(aD) : "", nD.set(aD, cD)), cD
      },
      SD = new Set,
      CD = [],
      FD = DD => {
        if (!SD.has(DD)) {
          SD.add(DD);
          for (const ED of vD) {
            const aD = yD(DD, ED);
            if (aD) {
              const DD = new Image;
              DD.crossOrigin = "anonymous", DD.src = aD, CD.push(DD)
            }
          }
        }
      },
      jD = "controllerGlyphFamily";
    let VD = null;
    const eD = DD => {
        DD !== VD && (VD = DD, cD.h.setItem(jD, DD), FD(DD))
      },
      bD = () => {
        const DD = cD.h.getItem(jD);
        (0, mD.h)(DD) && DD !== VD && (VD = DD, FD(DD))
      }
  },
  13790: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => oD,
      h: () => LD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(2e3),
      TD = aD(13099),
      vD = aD(13055),
      nD = aD(13125),
      sD = aD(13107);
    const ID = {
        x: 0,
        y: 0,
        z: 0
      },
      uD = Math.PI / 180,
      yD = DD => Math.hypot(DD.x, DD.y, DD.z),
      SD = (DD, ED) => ({
        x: DD.x * ED,
        y: DD.y * ED,
        z: DD.z * ED
      }),
      CD = (DD, ED) => ({
        x: DD.x + ED.x,
        y: DD.y + ED.y,
        z: DD.z + ED.z
      }),
      FD = (DD, ED) => ({
        x: DD.x - ED.x,
        y: DD.y - ED.y,
        z: DD.z - ED.z
      }),
      jD = DD => {
        const ED = yD(DD);
        return 0 === ED ? ID : SD(DD, 1 / ED)
      },
      VD = DD => ({
        min: {
          ...DD
        },
        max: {
          ...DD
        }
      }),
      eD = (DD, ED) => ({
        min: {
          x: Math.min(DD.min.x, ED.x),
          y: Math.min(DD.min.y, ED.y),
          z: Math.min(DD.min.z, ED.z)
        },
        max: {
          x: Math.max(DD.max.x, ED.x),
          y: Math.max(DD.max.y, ED.y),
          z: Math.max(DD.max.z, ED.z)
        }
      }),
      bD = (DD, ED) => DD.max.x - DD.min.x <= ED && DD.max.y - DD.min.y <= ED && DD.max.z - DD.min.z <= ED;
    class WD {
      constructor() {
        this.bias = ID, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = ID, this.windowSec = 0
      }
      update(DD) {
        const ED = this.gyroRange ? eD(this.gyroRange, DD.gyro) : VD(DD.gyro),
          aD = DD.accel ? this.accelRange ? eD(this.accelRange, DD.accel) : VD(DD.accel) : null;
        if (!bD(ED, 1) || aD && !bD(aD, .01)) return void this.restartWindow(DD);
        if (this.gyroRange = ED, this.accelRange = aD, this.sum = CD(this.sum, SD(DD.gyro, DD.dtSec)), this.windowSec += DD.dtSec, this.windowSec < 1) return;
        const cD = SD(this.sum, 1 / this.windowSec);
        if (yD(cD) > 5) return;
        const mD = FD(cD, this.bias);
        let kD = 0;
        !this.calibrated || this.windowSec >= 3 ? kD = 1 : yD(mD) <= 1 && (kD = Math.min(1, DD.dtSec / 1)), this.bias = CD(this.bias, SD(mD, kD)), this.calibrated = this.calibrated || kD > 0
      }
      correct(DD) {
        return FD(DD, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = ID, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = ID, this.windowSec = 0
      }
      restartWindow(DD) {
        this.gyroRange = VD(DD.gyro), this.accelRange = DD.accel ? VD(DD.accel) : null, this.sum = ID, this.windowSec = 0
      }
    }
    class wD {
      constructor() {
        this.down = null
      }
      update(DD, ED, aD) {
        const cD = jD(SD(ED, -1));
        if (!this.down) return this.down = cD, cD;
        const mD = SD(DD, uD * aD),
          kD = this.down,
          TD = {
            x: kD.x - (mD.y * kD.z - mD.z * kD.y),
            y: kD.y - (mD.z * kD.x - mD.x * kD.z),
            z: kD.z - (mD.x * kD.y - mD.y * kD.x)
          },
          vD = 0 === yD(cD) ? 0 : Math.min(1, aD / .25);
        var nD, sD;
        return this.down = jD((sD = vD, CD(nD = TD, SD(FD(cD, nD), sD)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class MD {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(DD, ED, aD) {
        const cD = Math.hypot(DD, ED),
          mD = Math.max(0, Math.min(1, (cD - 2) / 2)),
          kD = {
            yaw: DD * (1 - mD),
            pitch: ED * (1 - mD),
            dtSec: aD
          };
        for (this.entries.push(kD), this.windowSec += aD; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let TD = 0,
          vD = 0;
        for (const sD of this.entries) TD += sD.yaw * sD.dtSec, vD += sD.pitch * sD.dtSec;
        const nD = this.windowSec > 0 ? {
          yaw: TD / this.windowSec,
          pitch: vD / this.windowSec
        } : {
          yaw: kD.yaw,
          pitch: kD.pitch
        };
        return {
          yaw: DD * mD + nD.yaw,
          pitch: ED * mD + nD.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class AD {
      constructor() {
        this.calibrator = new WD, this.gravity = new wD, this.smoother = new MD
      }
      process(DD, ED, aD) {
        const cD = Math.max(0, Math.min(.05, ED));
        this.calibrator.update({
          ...DD,
          dtSec: cD
        });
        const mD = this.calibrator.correct(DD.gyro);
        let kD = mD.y;
        "player" === aD && DD.accel && (kD = ((DD, ED) => {
          const aD = DD.y * ED.y + DD.z * ED.z;
          return -Math.sign(aD) * Math.min(1.41 * Math.abs(aD), Math.hypot(DD.y, DD.z))
        })(mD, this.gravity.update(mD, DD.accel, cD)));
        const TD = this.smoother.apply(kD, mD.x, cD),
          vD = ((DD, ED) => {
            const aD = Math.hypot(DD, ED);
            if (aD >= 1) return {
              yaw: DD,
              pitch: ED
            };
            const cD = aD / 1;
            return {
              yaw: DD * cD,
              pitch: ED * cD
            }
          })(TD.yaw, TD.pitch);
        return {
          yawDeg: vD.yaw * cD,
          pitchDeg: vD.pitch * cD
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
    const PD = (DD, ED) => {
      var aD, cD, mD;
      const kD = ED * uD,
        TD = null !== (aD = DD.beta) && void 0 !== aD ? aD : 0,
        vD = null !== (cD = DD.gamma) && void 0 !== cD ? cD : 0;
      return {
        x: TD * Math.cos(kD) - vD * Math.sin(kD),
        y: TD * Math.sin(kD) + vD * Math.cos(kD),
        z: null !== (mD = DD.alpha) && void 0 !== mD ? mD : 0
      }
    };
    var ND = aD(13798);
    class GD {
      constructor(DD, ED, aD) {
        this.hid = DD, this.sink = ED, this.onControllersChanged = aD, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = DD => {
          this.openController(DD.device).catch((DD => {
            console.warn("Could not open motion controller", DD)
          }))
        }, this.onDisconnect = DD => {
          this.opening.has(DD.device) && this.disconnectedWhileOpening.add(DD.device);
          const ED = this.controllers.get(DD.device);
          ED && (this.forget(ED), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const DD = await this.hid.getDevices();
        for (const ED of DD) await this.openController(ED).catch((DD => {
          console.warn("Could not open motion controller", DD)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const DD of [...this.controllers.values()]) this.forget(DD);
        this.onControllersChanged()
      }
      async request() {
        const DD = await this.hid.requestDevice({
          filters: ND.l
        });
        let ED = 0;
        for (const aD of DD) await this.openController(aD).catch((DD => {
          console.warn("Could not open motion controller", DD), ED++
        }));
        return ED
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((DD => null !== (0, ND.h)(DD.vendorId, DD.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((DD => DD.kind))
      }
      forget(DD) {
        DD.device.removeEventListener("inputreport", DD.onReport), this.controllers.get(DD.device) === DD && this.controllers.delete(DD.device)
      }
      async openController(DD) {
        const ED = (0, ND.h)(DD.vendorId, DD.productId);
        if (!ED || !this.running || this.controllers.has(DD) || this.opening.has(DD)) return;
        this.opening.add(DD);
        let aD = !1;
        try {
          DD.opened || await DD.open()
        } finally {
          this.opening.delete(DD), aD = this.disconnectedWhileOpening.delete(DD)
        }
        if (aD) return void DD.close().catch((DD => {
          console.debug("Could not close an unplugged motion controller", DD)
        }));
        if (!this.running) return;
        const cD = {
          device: DD,
          kind: ED,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: DD => {
            this.onReport(cD, DD)
          }
        };
        this.controllers.set(DD, cD), DD.addEventListener("inputreport", cD.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(cD)
        } catch (mD) {
          console.warn(`Could not turn on motion for ${ED}`, mD), this.controllers.get(DD) === cD && (this.forget(cD), this.onControllersChanged())
        }
      }
      async enableMotion(DD) {
        let {
          device: ED,
          kind: aD
        } = DD;
        if ((0, ND.i)(aD))
          for (const cD of ND.z[aD]) await ED.receiveFeatureReport(cD).catch((DD => {
            console.debug(`Motion controller feature report ${cD} unavailable`, DD)
          }));
        else
          for (let cD = 0; cD < 2; cD++)
            for (const {
                subcommand: DD,
                args: aD
              }
              of ND.B) await ED.sendReport(ND.F, (0, ND.e)(this.switchPacketCounter++, DD, aD)), await new Promise((DD => {
              setTimeout(DD, 60)
            }))
      }
      onReport(DD, ED) {
        const aD = (0, ND.u)(DD.kind, ED.reportId, ED.data, DD.device.productId);
        if (!aD) return;
        const cD = null === DD.lastEventMs ? 0 : (ED.timeStamp - DD.lastEventMs) / 1e3;
        DD.lastEventMs = ED.timeStamp;
        let mD = aD.dtSec;
        if (null !== mD && cD > 0 && (mD = Math.max(.001, Math.min(.017, cD / aD.readings.length))), null === mD && null !== aD.sensorClock && (0, ND.i)(DD.kind)) {
          const ED = (0, ND.x)(DD.kind, DD.lastClock, aD.sensorClock);
          DD.lastClock = aD.sensorClock, mD = 0 === ED ? null : ED
        }
        if (DD.lastReadingMs = ED.timeStamp, this.isPreferred(DD, ED.timeStamp))
          for (const TD of aD.readings) {
            var kD;
            this.sink(TD, null !== (kD = mD) && void 0 !== kD ? kD : cD, `hid${DD.openedOrder}`)
          }
      }
      isPreferred(DD, ED) {
        const aD = DD => 1e6 * ND.r[DD.kind] + DD.openedOrder;
        for (const cD of this.controllers.values())
          if (cD !== DD && ED - cD.lastReadingMs < 500 && aD(cD) < aD(DD)) return !1;
        return !0
      }
    }
    var tD = aD(104);
    const KD = () => DeviceMotionEvent,
      HD = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, tD.isMobile)(),
      QD = () => {
        var DD;
        const ED = null === (DD = window.screen.orientation) || void 0 === DD ? void 0 : DD.angle;
        return "number" === typeof ED ? ED : "number" === typeof window.orientation ? window.orientation : 0
      };
    class rD {
      constructor(DD, ED) {
        this.sink = DD, this.onStateChanged = ED, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((DD => {
            console.warn("Could not enable the motion sensor", DD)
          }))
        }, this.onMotion = DD => {
          const ED = DD.rotationRate;
          if (!ED || null === ED.alpha && null === ED.beta && null === ED.gamma) return;
          const aD = null === this.lastEventMs ? 0 : (DD.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = DD.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: PD(ED, QD()),
            accel: null
          }, aD, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof KD().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const DD = KD().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof DD) return void this.listen();
        let ED;
        this.disarmGestureRequest();
        try {
          ED = await DD.call(DeviceMotionEvent)
        } catch (aD) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), aD
        }
        this.wanted && ("granted" === ED ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(DD) {
        this.state !== DD && (this.state = DD, this.onStateChanged())
      }
    }
    const qD = "controllerGyroStatusChanged",
      BD = {
        FQ: 0,
        JQ: 0
      },
      JD = DD => {
        var ED, aD;
        return "undefined" === typeof document || (null === (ED = null === (aD = document.featurePolicy) || void 0 === aD ? void 0 : aD.allowsFeature(DD)) || void 0 === ED || ED)
      };
    class RD {
      constructor() {
        this.processor = new AD, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = DD => {
          const ED = DD.gyroAiming && vD.i.hasConnectedPad();
          var aD, cD;
          ED !== this.phoneRunning && (this.phoneRunning = ED, ED ? null === (aD = this.phone) || void 0 === aD || aD.start() : null === (cD = this.phone) || void 0 === cD || cD.stop());
          if (DD.gyroAiming !== this.running) {
            var mD, kD;
            if (this.running = DD.gyroAiming, this.running) null === (mD = this.hid) || void 0 === mD || mD.start().catch((DD => {
              console.warn("Could not open motion controllers", DD)
            }));
            else null === (kD = this.hid) || void 0 === kD || kD.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          mD.l.Ou(qD, this.getStatus())
        };
        const DD = (() => {
            var DD;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (DD = navigator.hid) && void 0 !== DD ? DD : null
          })(),
          ED = JD("hid");
        this.hidBlocked = null !== DD && !ED, this.hid = DD && ED ? new GD(DD, ((DD, ED, aD) => {
          this.lastHidReadingMs = performance.now(), this.feed(DD, ED, "player", aD)
        }), this.publishStatus) : null;
        const aD = JD("accelerometer") && JD("gyroscope");
        this.phoneBlocked = HD() && !aD, this.phone = HD() && aD ? new rD(((DD, ED, aD) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(DD, ED, "local", aD)
        }), this.publishStatus) : null, mD.l.subscribe(sD.g, this.syncWithSettings), vD.i.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, sD.h)()), this.publishStatus()
        })), this.syncWithSettings((0, sD.h)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var DD, ED, aD, cD;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (DD = null === (ED = this.hid) || void 0 === ED ? void 0 : ED.getConnectedKinds()) && void 0 !== DD ? DD : [],
          phoneMotion: null !== (aD = null === (cD = this.phone) || void 0 === cD ? void 0 : cD.getState()) && void 0 !== aD ? aD : "off",
          padConnected: vD.i.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var DD;
        await (null === (DD = this.phone) || void 0 === DD ? void 0 : DD.requestPermission())
      }
      drainLookDelta() {
        const DD = performance.now();
        DD - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = DD;
        const ED = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const aD = (0, sD.h)();
        return aD.gyroAiming && (DD => {
          let {
            activation: ED,
            isHeld: aD,
            useButton: cD,
            gyroButton: mD
          } = DD;
          return "always" === ED || aD("aiming" === ED ? cD : mD)
        })({
          activation: aD.gyroActivation,
          isHeld: DD => nD.e.isButtonHeld(DD),
          useButton: (0, TD.g)("use"),
          gyroButton: aD.gyroButton
        }) ? ((DD, ED) => ({
          FQ: -DD.yawDeg * ED * uD,
          JQ: -DD.pitchDeg * ED * uD
        }))(ED, aD.gyroSensitivity) : BD
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(DD, ED) {
        this.feed(DD, ED, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(DD, ED, aD, cD) {
        this.source !== cD && (this.processor.reset(), this.source = cD);
        const mD = this.processor.process(DD, ED, aD);
        this.pendingYawDeg += mD.yawDeg, this.pendingPitchDeg += mD.pitchDeg
      }
    }
    let XD = null;
    const oD = () => (XD || (XD = new RD), XD),
      LD = () => {
        const [DD, ED] = (0, cD.useState)((() => oD().getStatus()));
        return (0, kD.e)(qD, ED), (0, cD.useEffect)((() => {
          ED(oD().getStatus())
        }), []), DD
      }
  },
  13798: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => MD,
      F: () => bD,
      e: () => wD,
      h: () => nD,
      i: () => cD,
      l: () => vD,
      o: () => sD,
      r: () => ID,
      u: () => eD,
      x: () => jD,
      z: () => AD
    });
    const cD = DD => "dualShock4" === DD || "dualSense" === DD,
      mD = 1356,
      kD = 1406,
      TD = [{
        vendorId: mD,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: mD,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: mD,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: mD,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: mD,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: kD,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: kD,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: kD,
        productId: 8199,
        kind: "joyConRight"
      }],
      vD = TD.map((DD => {
        let {
          vendorId: ED,
          productId: aD
        } = DD;
        return {
          vendorId: ED,
          productId: aD
        }
      })),
      nD = (DD, ED) => {
        var aD, cD;
        return null !== (aD = null === (cD = TD.find((aD => aD.vendorId === DD && aD.productId === ED))) || void 0 === cD ? void 0 : cD.kind) && void 0 !== aD ? aD : null
      },
      sD = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      ID = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      uD = 2e3 / 32767,
      yD = 1 / 8192,
      SD = 936 / 13371,
      CD = (DD, ED, aD) => ({
        x: DD.getInt16(ED, !0) * aD,
        y: DD.getInt16(ED + 2, !0) * aD,
        z: DD.getInt16(ED + 4, !0) * aD
      }),
      FD = DD => 0 === DD.x && 0 === DD.y && 0 === DD.z,
      jD = (DD, ED, aD) => null === ED ? null : "dualShock4" === DD ? 16 * (aD - ED & 65535) / 3 / 1e6 : (aD - ED >>> 0) / 3 / 1e6,
      VD = (DD, ED) => "joyConRight" === ED ? {
        x: DD.y,
        y: -DD.z,
        z: -DD.x
      } : {
        x: -DD.y,
        y: DD.z,
        z: -DD.x
      },
      eD = (DD, ED, aD, mD) => cD(DD) ? ((DD, ED, aD, cD) => {
        const mD = ((DD, ED, aD) => "dualShock4" === DD ? 1 === ED && aD >= 63 ? 0 : 17 === ED && aD >= 65 ? 2 : null : 1 === ED && aD >= 62 ? 0 : 49 === ED && aD >= 63 ? 1 : null)(DD, ED, aD.byteLength);
        if (null === mD) return null;
        if (2976 === cD && 1 === ED && 0 !== (4 & aD.getUint8(30))) return null;
        const kD = mD + ("dualShock4" === DD ? 12 : 15),
          TD = CD(aD, kD, uD),
          vD = CD(aD, kD + 6, yD);
        return FD(TD) && FD(vD) ? null : {
          readings: [{
            gyro: TD,
            accel: vD
          }],
          dtSec: null,
          sensorClock: "dualShock4" === DD ? aD.getUint16(mD + 9, !0) : aD.getUint32(mD + 27, !0)
        }
      })(DD, ED, aD, mD) : ((DD, ED, aD) => {
        if (48 !== ED && 49 !== ED || aD.byteLength < 48) return null;
        const cD = [];
        for (let mD = 0; mD < 3; mD++) {
          const ED = CD(aD, 12 + 12 * mD, 244e-6),
            kD = CD(aD, 18 + 12 * mD, SD);
          if (FD(kD) && FD(ED)) return null;
          cD.push({
            gyro: VD(kD, DD),
            accel: VD(ED, DD)
          })
        }
        return {
          readings: cD,
          dtSec: .005,
          sensorClock: null
        }
      })(DD, ED, aD),
      bD = 1,
      WD = [0, 1, 64, 64, 0, 1, 64, 64],
      wD = (DD, ED, aD) => new Uint8Array([15 & DD, ...WD, ED, ...aD]),
      MD = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      AD = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  13127: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => RD,
      f: () => fD,
      h: () => MD,
      l: () => SD.j,
      o: () => LD,
      r: () => oD,
      s: () => AD,
      u: () => xD,
      v: () => SD.r,
      x: () => SD.v,
      B: () => lD,
      C: () => SD.A,
      F: () => rD
    });
    var cD = aD(70),
      mD = aD(25),
      kD = aD(28),
      TD = aD(2e3),
      vD = aD(1645),
      nD = aD(13107),
      sD = aD(13132),
      ID = aD(13069),
      uD = aD(13055),
      yD = aD(13138),
      SD = aD(1934),
      CD = aD(13060),
      FD = aD(13559),
      jD = aD(7554),
      VD = aD(759);
    class eD {
      constructor(DD) {
        this.deps = DD, this.pads = new Map
      }
      observe(DD, ED, aD) {
        if (!this.deps.touchOnly) return;
        const cD = this.pads.get(ED.id);
        "proven" !== cD && aD ? (this.pads.set(ED.id, "proven"), void 0 !== cD && this.deps.onReleased(ED, DD, DD.timestampMs - cD)) : void 0 === cD && (this.pads.set(ED.id, DD.timestampMs), this.deps.onHeld(ED, DD)), this.deps.setMayHide("proven" === this.pads.get(ED.id))
      }
    }
    const bD = DD => DD.values.flatMap(((DD, ED) => DD >= CD.T ? [String(ED)] : [])).join(",") || "none",
      WD = (DD, ED, cD, mD, kD) => {
        const TD = (0, SD.e)(),
          vD = document.visibilityState,
          nD = document.hasFocus(),
          sD = "held" === DD ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => aD(6422))), Promise.resolve().then((() => aD(1665))), Promise.resolve().then((() => aD(806)))]).then((aD => {
          let [{
            logControllerHudHoldToGtag: ID
          }, {
            logClientLineFromEveryPage: uD
          }, {
            siteUsed: yD
          }] = aD;
          ID(DD, ED.family, null === kD ? void 0 : Math.round(kD / 1e3)), uD(sD, wD(ED, cD, mD, kD, TD, vD, nD, yD))
        }), (() => {}))
      },
      wD = (DD, ED, aD, cD, mD, kD, TD, vD) => {
        var nD;
        const sD = {
          pad_id: DD.id.slice(0, 120),
          pad_family: DD.family,
          pad_mapping: null !== (nD = null === aD || void 0 === aD ? void 0 : aD.mapping) && void 0 !== nD ? nD : "unread",
          pad_axes: aD ? String(aD.axes.length) : "unread",
          pad_buttons: aD ? String(aD.buttons.length) : "unread",
          pressed: bD(ED),
          ms_since_touch: null === mD ? "none" : String(Math.round(ED.timestampMs - mD)),
          visibility: kD,
          focused: String(TD),
          site: vD
        };
        return null !== cD && (sD.held_ms = String(Math.round(cD))), sD
      };
    const MD = DD => !DD.repeat && !(0, FD.d)(DD.key),
      AD = "PadHidesCursor";
    let PD = !1;
    const ND = DD => {
        DD !== PD && (PD = DD, document.documentElement.classList.toggle(AD, DD))
      },
      GD = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(DD) {
          let ED = !1,
            aD = !1;
          DD.values.forEach(((DD, cD) => {
            const mD = DD >= (this.buttonsDown[cD] ? CD.W : CD.T);
            mD && !this.buttonsDown[cD] && (ED = !0, aD = !0), this.buttonsDown[cD] = mD
          }));
          return [DD.leftStick, DD.rightStick].forEach(((DD, cD) => {
            const mD = this.stickAnchors[cD];
            Math.hypot(DD.x, DD.y) < (mD ? CD.W : .3) ? this.stickAnchors[cD] = null : (!mD || Math.hypot(DD.x - mD.x, DD.y - mD.y) >= .3) && (this.stickAnchors[cD] = {
              x: DD.x,
              y: DD.y
            }, ED = !0, aD ||= !mD)
          })), ED && (this.lastActivityMs = DD.timestampMs), this.onlyMovedOn = ED && !aD, ED
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(DD) {
          return !(DD - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((DD => DD)) || this.stickAnchors.some((DD => null !== DD)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((DD => null !== DD))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      tD = (KD = () => uD.i.getActiveGamepad(), new eD({
        touchOnly: "touchOnly" === (0, VD.d)(),
        setMayHide: SD.t,
        onHeld: (DD, ED) => {
          WD("held", DD, ED, KD(), null)
        },
        onReleased: (DD, ED, aD) => {
          WD("released", DD, ED, KD(), aD)
        }
      }));
    var KD;
    let HD = null,
      QD = !1;
    const rD = () => QD;
    let qD = null,
      BD = !1,
      JD = null;
    const RD = () => JD;
    let XD = !1;
    const oD = (DD, ED) => {
        if (!GD.observe(DD)) return !1;
        if (tD.observe(DD, ED, GD.isStickOffRest()), XD && GD.wasOnlyMoveOn() && !(0, SD.j)()) return !1;
        XD = !1, QD = !1;
        const aD = !(0, SD.j)();
        return aD && (HD = DD, JD = !PD && BD && qD ? {
          ...qD
        } : null), BD = !1, (0, SD.r)("gamepad"), ND(!0), (0, yD.q)((0, nD.k)()), aD
      },
      LD = DD => !(0, SD.j)() || DD === HD,
      xD = () => {
        GD.reset()
      },
      iD = () => {
        const DD = mD.d.get("activeInputDevice"),
          ED = "gamepad" === DD ? uD.i.getActivePad() : null;
        return {
          device: DD,
          inGame: (0, vD.y)(),
          padMovesMouse: null !== ED && (0, ID.h)(ED.id)
        }
      },
      zD = DD => {
        document.pointerLockElement ? qD = null : (qD ??= {
          x: 0,
          y: 0
        }, qD.x = DD.clientX, qD.y = DD.clientY)
      },
      fD = () => {
        const DD = new jD.d,
          ED = ED => {
            DD.reset(), XD = !1, (0, SD.r)(ED)
          },
          aD = DD => {
            if (DD.isTrusted) {
              if (DD instanceof KeyboardEvent) {
                if ((0, SD.n)(DD), !MD(DD)) return;
                QD = !0
              }
              if (DD instanceof PointerEvent && "touch" === DD.pointerType) return qD = null, void ED("touch");
              DD instanceof PointerEvent && (zD(DD), BD = !0), ("pointerdown" !== DD.type || (DD => {
                let {
                  device: ED,
                  inGame: aD,
                  padMovesMouse: cD
                } = DD;
                return !("gamepad" === ED && cD && aD)
              })(iD())) && ED("keyboardMouse")
            }
          },
          cD = DD => {
            DD.isTrusted && (qD = null, ED("touch"))
          },
          TD = DD => {
            DD.isTrusted && "touch" !== DD.pointerType && !DD.relatedTarget && (qD = null)
          },
          vD = aD => {
            if (!aD.isTrusted || "touch" === aD.pointerType) return;
            zD(aD);
            const cD = aD.movementX || 0,
              kD = aD.movementY || 0;
            if (0 === cD && 0 === kD) return;
            if (BD = !0, ND(!1), "keyboardMouse" === mD.d.get("activeInputDevice")) return;
            const TD = GD.isHolding(aD.timeStamp),
              vD = iD(),
              nD = (DD => {
                let {
                  device: ED,
                  inGame: aD,
                  padMovesMouse: cD,
                  padHolding: mD
                } = DD;
                return ("gamepad" !== ED || !cD) && "keyboardMouse" !== ED && (aD || !mD)
              })({
                ...vD,
                inGame: vD.inGame && (0, sD.f)(),
                padHolding: TD
              });
            nD && DD.add(cD, kD, aD.timeStamp) && (ED("keyboardMouse"), XD = GD.isStickOffRest())
          },
          nD = DD => {
            ND("gamepad" === DD)
          },
          ID = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", aD, ID), window.addEventListener("pointerdown", aD, ID), window.addEventListener("wheel", aD, ID), window.addEventListener("touchstart", cD, ID), window.addEventListener("pointermove", vD, ID), window.addEventListener("pointerout", TD, ID);
        const uD = kD.l.subscribe("appManagerUpdated|activeInputDevice", nD);
        return nD(mD.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", aD, ID), window.removeEventListener("pointerdown", aD, ID), window.removeEventListener("wheel", aD, ID), window.removeEventListener("touchstart", cD, ID), window.removeEventListener("pointermove", vD, ID), window.removeEventListener("pointerout", TD, ID), qD = null, kD.l.unsubscribe(uD), ND(!1)
        }
      },
      lD = () => {
        const [DD, ED] = (0, cD.useState)(nD.k);
        return (0, TD.e)(nD.c, (() => {
          ED((0, nD.k)())
        })), (0, TD.e)(uD.e, (() => {
          ED((0, nD.k)())
        })), DD
      }
  },
  13110: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD,
      h: () => mD
    });
    const cD = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      mD = DD => cD.includes(DD)
  },
  13573: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      e: () => cD
    });
    const cD = "controllerOpenKeyboard",
      mD = "controllerKeyboardVisible"
  },
  13678: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => VD,
      e: () => wD,
      f: () => WD,
      j: () => bD,
      k: () => MD,
      n: () => AD
    });
    var cD = aD(148),
      mD = aD(70),
      kD = aD(2e3),
      TD = aD(1522),
      vD = aD(28),
      nD = aD(44),
      sD = aD(13674);
    const ID = "quickChatPhrases",
      uD = "quickChatCustomPhrasesChanged",
      yD = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      SD = DD => {
        if ("string" !== typeof DD) return null;
        const ED = DD.trim().slice(0, cD.Hc).trim();
        return "" === ED || ED.startsWith("/") ? null : ED
      },
      CD = DD => {
        const ED = {};
        if (!Array.isArray(DD)) return ED;
        for (const aD of DD) {
          if (!Array.isArray(aD)) continue;
          const DD = sD.d.find((DD => yD[DD] === aD[0])),
            cD = SD(aD[1]);
          void 0 !== DD && null !== cD && (ED[DD] = cD)
        }
        return ED
      };
    let FD = CD(nD.h.getItem(ID));
    const jD = () => {
      FD = CD(nD.h.getItem(ID))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (DD => {
      DD.key !== nD.h.userKeyToStorageKey(ID) && null !== DD.key || (jD(), vD.l.Ou(uD, FD))
    }));
    const VD = () => FD,
      eD = DD => {
        FD = DD;
        const ED = (DD => sD.d.flatMap((ED => {
          const aD = DD[ED];
          return void 0 === aD ? [] : [
            [yD[ED], aD]
          ]
        })))(DD);
        0 === ED.length ? nD.h.removeItem(ID) : nD.h.setItem(ID, ED), vD.l.Ou(uD, DD)
      },
      bD = (DD, ED, aD) => {
        const cD = SD(ED),
          mD = {
            ...FD
          };
        null === cD || cD === aD ? delete mD[DD] : mD[DD] = cD, mD[DD] !== FD[DD] && eD(mD)
      },
      WD = DD => {
        if (void 0 !== FD[DD]) {
          const ED = {
            ...FD
          };
          delete ED[DD], eD(ED)
        }
      },
      wD = () => {
        Object.keys(FD).length > 0 && eD({})
      },
      MD = () => (0, kD.i)(uD, FD),
      AD = () => {
        const {
          t: DD
        } = (0, TD.H)(), ED = MD();
        return (0, mD.useMemo)((() => sD.d.map((aD => {
          var cD;
          return null !== (cD = ED[aD]) && void 0 !== cD ? cD : DD(aD)
        }))), [DD, ED])
      }
  },
  13674: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => cD,
      f: () => mD
    });
    const cD = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const mD = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(DD) {
          return !(DD - this.lastSendMs < 2e3) && (this.lastSendMs = DD, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      kD = (DD, ED, aD) => {
        if (!DD.startsWith("/")) return [];
        const cD = [];
        for (let mD = ED.length - 1; mD >= 0 && cD.length < aD; mD--) {
          const aD = ED[mD].trim();
          aD.startsWith(DD) && aD !== DD && !cD.includes(aD) && cD.push(aD)
        }
        return cD
      }
  },
  13132: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => sD,
      f: () => ID,
      h: () => nD,
      i: () => vD
    });
    var cD = aD(25),
      mD = aD(2238),
      kD = aD(1618);
    const TD = new Map,
      vD = (DD, ED) => (TD.has(DD) && console.warn(`Gameplay blocker "${DD}" registered twice; the newer one replaces it.`), TD.set(DD, ED), () => {
        TD.get(DD) === ED && TD.delete(DD)
      }),
      nD = () => (0, kD.e)(document.activeElement),
      sD = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [ED, aD] of TD)
          if (!DD.includes(ED) && aD()) return ED;
        return null
      },
      ID = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === cD.d.get("gameState") && (!(0, mD.t)() && (!nD() && null === sD(DD)))
      }
  },
  13779: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    var cD = aD(25),
      mD = aD(3178),
      kD = aD(1870),
      TD = aD(1934);
    const vD = async () => {
      if ((0, TD.j)()) {
        if (!0 !== await kD.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== cD.d.get("gameState")) return
      }(0, mD.d)()
    }
  },
  13060: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => uD,
      C: () => bD,
      G: () => HD,
      H: () => WD,
      I: () => VD,
      L: () => jD,
      P: () => sD,
      T: () => yD,
      W: () => SD,
      _: () => mD,
      ab: () => cD,
      b: () => rD,
      e: () => KD,
      eb: () => MD,
      fb: () => tD,
      i: () => ID,
      jb: () => QD,
      m: () => nD,
      nb: () => wD,
      q: () => vD,
      s: () => PD,
      v: () => eD,
      w: () => AD,
      x: () => kD
    });
    const cD = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      mD = cD.length,
      kD = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(mD).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: DD
        }
      },
      TD = Object.fromEntries(cD.map(((DD, ED) => [DD, ED]))),
      vD = DD => TD[DD],
      nD = function(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const cD = Math.hypot(DD.x, DD.y);
        if (cD <= ED) return {
          x: 0,
          y: 0
        };
        const mD = Math.min(1, (cD - ED) / Math.max(1e-4, aD - ED));
        return {
          x: DD.x / cD * mD,
          y: DD.y / cD * mD
        }
      },
      sD = ["exponential", "linear", "boost"],
      ID = (DD, ED) => {
        const aD = Math.hypot(DD.x, DD.y);
        if (0 === aD) return {
          x: 0,
          y: 0
        };
        const cD = ((DD, ED) => {
          const aD = Math.max(0, Math.min(1, DD));
          return "linear" === ED ? aD : aD * aD
        })(aD, ED);
        return {
          x: DD.x / aD * cD,
          y: DD.y / aD * cD
        }
      },
      uD = .5,
      yD = .3,
      SD = .2,
      CD = vD("LT"),
      FD = vD("RT"),
      jD = DD => DD === CD || DD === FD,
      VD = (DD, ED) => {
        const aD = vD(ED);
        return jD(aD) ? DD[aD] > .35 : DD[aD] >= uD
      },
      eD = (DD, ED) => DD.map(((DD, aD) => jD(aD) ? ED[aD] ? DD > .35 : DD >= .55 : DD >= uD)),
      bD = ["Up", "Down", "Left", "Right"],
      WD = DD => bD.includes(DD),
      wD = function(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(DD.x, DD.y) < ED ? null : Math.abs(DD.x) > Math.abs(DD.y) ? DD.x > 0 ? "Right" : "Left" : DD.y > 0 ? "Down" : "Up"
      },
      MD = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      AD = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      PD = ["default", "slow", "off"],
      ND = 800,
      GD = 250,
      tD = (DD, ED) => "off" === ED ? null : "slow" === ED ? {
        initialDelayMs: Math.max(DD.initialDelayMs, ND),
        intervalMs: Math.max(DD.intervalMs, GD)
      } : DD;
    class KD {
      constructor(DD) {
        this.readTiming = DD, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(DD, ED) {
        return DD ? this.held ? !!(this.timing && ED >= this.nextFireMs) && (this.nextFireMs = ED + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = ED + (null !== (aD = null === (cD = this.timing) || void 0 === cD ? void 0 : cD.initialDelayMs) && void 0 !== aD ? aD : 0), !0) : (this.held = !1, !1);
        var aD, cD
      }
      reset() {
        this.held = !1
      }
    }
    const HD = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      QD = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class rD {
      constructor(DD) {
        this.timer = DD, this.direction = null
      }
      update(DD, ED) {
        return DD !== this.direction && (this.timer.reset(), this.direction = DD), this.timer.update(null !== DD, ED) ? DD : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13588: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      d: () => kD
    });
    let cD = -1 / 0;
    const mD = () => {
        cD = performance.now()
      },
      kD = DD => performance.now() - cD < DD
  },
  13562: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => kD
    });
    var cD = aD(13107),
      mD = aD(13060);
    const kD = DD => (0, mD.fb)(DD, (0, cD.h)().buttonRepeat),
      TD = DD => new mD.e((() => kD(DD)))
  },
  13122: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      f: () => kD,
      h: () => vD
    });
    var cD = aD(28),
      mD = aD(13107);
    const kD = (DD, ED) => "OpenShop" === DD ? "shop" === ED : "OpenLobbyLeaderboard" !== DD || "leaderboard" === ED;
    let TD = !1;
    const vD = DD => {
        DD !== TD && (TD = DD, cD.l.Ou(mD.c, (0, mD.h)()))
      },
      nD = () => ((DD, ED) => "shop" === DD && ED ? "shop" : "leaderboard")((0, mD.h)().leaderboardButton, TD)
  },
  13113: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => VD,
      A: () => ID,
      Ab: () => MD,
      Db: () => JD,
      E: () => nD,
      G: () => vD,
      Gb: () => PD,
      J: () => wD,
      N: () => yD,
      Q: () => SD,
      U: () => uD,
      X: () => WD,
      _: () => sD,
      b: () => BD,
      db: () => GD,
      e: () => RD,
      eb: () => bD,
      hb: () => FD,
      i: () => tD,
      kb: () => jD,
      m: () => TD,
      nb: () => CD,
      pb: () => eD,
      q: () => ND,
      sb: () => QD,
      u: () => AD,
      v: () => rD,
      wb: () => kD,
      z: () => qD
    });
    var cD = aD(13102),
      mD = aD(13060);
    const kD = {
        min: 25,
        max: 500,
        step: 5
      },
      TD = {
        min: 25,
        max: 100,
        step: 5
      },
      vD = {
        min: 0,
        max: .4,
        step: .01
      },
      nD = {
        min: 25,
        max: 300,
        step: 5
      },
      sD = {
        min: .5,
        max: 6,
        step: .1
      },
      ID = (DD, ED) => {
        if (!Number.isFinite(DD)) return ED.min;
        const aD = ED.min + Math.round((DD - ED.min) / ED.step) * ED.step,
          cD = Math.min(ED.max, Math.max(ED.min, aD));
        return Math.round(1e3 * cD) / 1e3
      },
      uD = DD => `${Math.round(DD)}%`,
      yD = DD => uD(100 * DD),
      SD = DD => `${DD.toFixed(1)}\xd7`,
      CD = [{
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
      FD = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      jD = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      VD = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      eD = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      bD = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      WD = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      wD = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      MD = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      AD = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      PD = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ND = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      GD = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      tD = {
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
      KD = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      HD = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      QD = cD.f.map((DD => {
        let {
          group: ED,
          actions: aD
        } = DD;
        const cD = aD.map((DD => ({
          kind: "action",
          action: DD
        })));
        return {
          titleKey: KD[ED],
          rows: "gameplay" === ED ? [...HD, ...cD] : cD
        }
      })),
      rD = mD.ab.filter((DD => "Home" !== DD)),
      qD = 1e4;
    class BD {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = DD, this.openButton = ED, this.accepts = aD, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(DD, ED) {
        var aD;
        this.updateIgnored(DD, ED);
        const cD = ED - (null !== (aD = this.startMs) && void 0 !== aD ? aD : ED) >= 250;
        for (const mD of rD)
          if (mD !== this.cancelButton && cD && !this.ignoredUntilMs.has(mD) && DD.wasPressed(mD) && this.accepts(mD)) return {
            kind: "bind",
            button: mD
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (DD.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = ED
        }
        return null === this.cancelDownAtMs ? null : DD.isHeld(this.cancelButton) && ED - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : DD.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(DD) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (DD - this.cancelDownAtMs) / 700)
      }
      updateIgnored(DD, ED) {
        if (null === this.startMs) {
          this.startMs = ED;
          for (const ED of rD) DD.isDown(ED) && this.ignoredUntilMs.set(ED, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, ED + 250)
        }
        for (const [aD, cD] of this.ignoredUntilMs) {
          const mD = DD.isDown(aD);
          cD === 1 / 0 ? mD || aD !== this.openButton ? mD || this.ignoredUntilMs.delete(aD) : this.ignoredUntilMs.set(aD, ED + 250) : ED >= cD ? this.ignoredUntilMs.delete(aD) : mD && this.ignoredUntilMs.set(aD, 1 / 0)
        }
      }
    }
    const JD = 6e3;
    class RD {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(DD, ED) {
        let {
          pressed: aD,
          held: cD
        } = DD;
        if (aD) {
          const DD = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== DD && ED - DD < 1500 ? [...this.pressesAtMs, ED] : [ED], this.pressesAtMs.length >= 3) return 1
        }
        return cD ? (this.downAtMs ??= ED, Math.min(1, (ED - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13616: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => SD,
      i: () => yD,
      m: () => mD.q,
      o: () => mD.s,
      s: () => mD.u,
      u: () => mD.v
    });
    var cD = aD(3333),
      mD = aD(1606);
    const kD = DD => {
        const ED = [];
        let aD = DD;
        for (; aD && aD !== document.body;) {
          const DD = getComputedStyle(aD).zIndex;
          "auto" !== DD && ED.push(Number(DD) || 0), aD = aD.parentElement
        }
        return ED.reverse()
      },
      TD = (DD, ED) => {
        const aD = ((DD, ED) => {
          const aD = Math.max(DD.length, ED.length);
          for (let kD = 0; kD < aD; kD++) {
            var cD, mD;
            const aD = (null !== (cD = DD[kD]) && void 0 !== cD ? cD : 0) - (null !== (mD = ED[kD]) && void 0 !== mD ? mD : 0);
            if (0 !== aD) return aD
          }
          return 0
        })(kD(DD), kD(ED));
        if (0 !== aD) return aD > 0;
        if (DD.contains(ED)) return !1;
        if (ED.contains(DD)) return !0;
        const cD = DD.compareDocumentPosition(ED);
        return !!(cD & Node.DOCUMENT_POSITION_PRECEDING) || !(cD & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      vD = (DD, ED) => {
        var aD;
        return null !== (aD = TD(DD.root, ED.root)) && void 0 !== aD ? aD : DD.order > ED.order
      },
      nD = (DD, ED) => ED.some((ED => !ED.contains(DD) && !DD.contains(ED) && !0 === TD(ED, DD)));
    let sD = null,
      ID = null,
      uD = -1;
    const yD = () => {
        var DD;
        const ED = null === (DD = document.timeline) || void 0 === DD ? void 0 : DD.currentTime,
          aD = "number" === typeof ED ? ED : null;
        if (null !== aD && aD === ID && uD === (0, mD.e)()) return sD;
        let kD = null;
        const TD = [],
          yD = [...document.querySelectorAll("[data-pad-covers]")].filter(cD.q);
        for (const sD of (0, mD.i)()) {
          const DD = sD.getRoot(),
            ED = !!DD && (0, cD.q)(DD) && !nD(DD, yD);
          if (sD.shown && !ED && TD.push(sD), sD.shown = ED, !DD || !ED) continue;
          const aD = {
            layer: sD,
            root: DD,
            order: sD.order
          };
          kD && !vD(aD, kD) || (kD = aD)
        }
        sD = kD, ID = aD, uD = (0, mD.e)();
        for (const cD of TD)(0, mD.m)(cD);
        return sD
      },
      SD = () => {
        const DD = yD();
        return !(null === DD || void 0 === DD || !DD.layer.close) && (DD.layer.close(), ID = null, !0)
      }
  },
  13752: (DD, ED, aD) => {
    function cD(DD, ED) {
      return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(ED * DD.length))]
    }

    function mD(DD) {
      return DD.toFixed(1)
    }
    aD.d(ED, {
      c: () => mD,
      f: () => cD
    })
  },
  13739: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => eD,
      C: () => bD,
      G: () => CD,
      J: () => JD,
      K: () => HD,
      M: () => SD,
      b: () => BD,
      e: () => jD,
      i: () => FD,
      l: () => WD,
      p: () => LD,
      q: () => VD,
      r: () => RD,
      u: () => oD,
      w: () => PD
    });
    var cD = aD(28),
      mD = aD(13744),
      kD = aD(13752),
      TD = aD(2381);
    const vD = 40;
    let nD = !1,
      sD = null,
      ID = null,
      uD = 0;

    function yD() {
      let DD = 0;
      return ED => {
        DD >= vD || (DD++, (0, TD.k)("frame", `${ED} at ${(0,kD.c)(performance.now())} ms${DD===vD?" (last of these lines)":""}`))
      }
    }

    function SD() {
      if (uD = 0, nD) return;
      nD = !0, document.hidden && (sD = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (sD = performance.now(), ID = null) : ID = performance.now()
      }));
      const DD = yD();
      cD.l.subscribe("cameraZoomSet", (ED => {
        0 === uD && ED > 0 ? DD(`zoom left first person (to ${ED.toFixed(1)})`) : uD > 0 && 0 === ED && DD("zoom back to first person"), uD = ED
      }));
      const ED = yD(),
        aD = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [mD, kD] of Object.entries(aD)) cD.l.subscribe(mD, (() => {
        ED(`emote wheel asked for (${kD})`)
      }))
    }

    function CD(DD, ED, aD) {
      (0, TD.n)("frame") && (0, TD.k)("frame", `${DD} prewarm ${ED} after ${Math.round(aD)} ms, at ${(0,kD.c)(performance.now())} ms`)
    }

    function FD(DD, ED) {
      (0, TD.n)("frame") && (0, TD.k)("frame", `chat effect prewarm scope ${DD}, worn in the room: [${ED.join(", ")}], at ${(0,kD.c)(performance.now())} ms`)
    }

    function jD(DD, ED, aD) {
      if ((0, TD.n)("frame")) {
        const cD = "menu" === aD ? "for the menu's tiles" : "for a player present";
        (0, TD.k)("frame", `chat effect prewarm drew ${DD} ${cD} after ${Math.round(ED)} ms, at ${(0,kD.c)(performance.now())} ms`)
      }
    }

    function VD(DD, ED, aD) {
      (0, TD.n)("frame") && (0, TD.k)("frame", `emote wheel drawn closed (opacity ${aD}) ${DD} after ${Math.round(ED)} ms, at ${(0,kD.c)(performance.now())} ms`)
    }

    function eD(DD, ED, aD) {
      (0, TD.n)("frame") && (0, TD.k)("frame", `join wait prewarm ${DD} ${ED} after ${Math.round(aD)} ms, at ${(0,kD.c)(performance.now())} ms`)
    }

    function bD() {
      (0, TD.n)("frame") && (0, TD.k)("frame", `join wait prewarm off (joinWarm=off), at ${(0,kD.c)(performance.now())} ms`)
    }

    function WD() {
      (0, TD.n)("frame") && (0, TD.k)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,kD.c)(performance.now())} ms`)
    }
    const wD = 1e3,
      MD = 5e3,
      AD = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function PD(DD) {
      var ED;
      AD.watching && (AD.frames++, AD.longestMs = Math.max(AD.longestMs, DD), null !== (ED = tD) && void 0 !== ED && ED.tailOver && XD())
    }
    let ND = "unknown",
      GD = null,
      tD = null,
      KD = 0;

    function HD(DD) {
      ND = DD
    }

    function QD(DD) {
      return DD.join(",")
    }
    let rD = null,
      qD = !1;

    function BD() {
      return qD
    }

    function JD(DD) {
      rD = DD
    }

    function RD(DD, ED) {
      GD = {
        atMs: performance.now(),
        by: DD,
        slots: QD(ED)
      }
    }

    function XD() {
      var DD;
      const ED = tD;
      if (null === ED) return;
      tD = null, null !== ED.timer && clearTimeout(ED.timer);
      const {
        longestMs: aD,
        frames: cD
      } = AD;
      AD.watching = !1;
      const mD = performance.now(),
        nD = null !== (DD = ED.closedMs) && void 0 !== DD ? DD : mD,
        sD = `to ${Math.round(mD-nD)} ms after its close ${Math.round(nD-ED.openedMs)} ms in`,
        ID = 0 === cD ? "no drawn frames counted" : `longest frame ${(0,kD.c)(aD)} ms of ${cD}`;
      KD++, (0, TD.k)("frame", `${ED.text}; ${ID} ${sD}${KD===vD?" (last of these lines)":""}`)
    }

    function oD(DD, ED, aD) {
      var cD;
      if (qD = !0, null === (cD = rD) || void 0 === cD || cD(null === GD ? null : performance.now() - GD.atMs), null !== tD && null === tD.closedMs) return;
      if (XD(), !(0, TD.n)("frame") || KD >= vD) return;
      const nD = performance.now(),
        uD = (0, mD.d)(),
        yD = [`emote wheel opened (${DD}) at ${(0,kD.c)(nD)} ms`];
      null === GD ? yD.push("never drawn before", null === uD ? "no render loss" : "a render loss before") : yD.push(`last drawn ${Math.round(nD-GD.atMs)} ms before (${GD.by})`, GD.slots === QD(ED) ? "slots same" : "slots changed", null !== uD && uD >= GD.atMs ? "a render loss since" : "no render loss since"), yD.push(aD ? "face drawn afresh" : "face same", function(DD) {
        return null === sD ? "page not hidden since the frame topic started" : null === ID ? `page hidden ${Math.round(DD-sD)} ms before, not shown since` : `page last hidden ${Math.round(DD-sD)} ms before (for ${Math.round(ID-sD)} ms)`
      }(nD), `backend ${ND}`), tD = {
        openedMs: nD,
        closedMs: null,
        tailOver: !1,
        text: yD.join(", "),
        timer: null
      }, AD.longestMs = 0, AD.frames = 0, AD.watching = !0
    }

    function LD(DD) {
      qD = !1, RD("open", DD);
      const ED = tD;
      null !== ED && null === ED.closedMs && (ED.closedMs = performance.now(), ED.timer = setTimeout((() => {
        ED.tailOver = !0, ED.timer = setTimeout(XD, MD)
      }), wD))
    }
  },
  13628: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      f: () => mD
    });
    var cD = aD(28);
    const mD = "localBlockBroken";

    function kD() {
      return {
        onPlayerChangeBlock(DD, ED, aD, kD, TD, vD) {
          "Air" === vD && cD.l.Ou(mD)
        }
      }
    }
  },
  13822: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      i: () => nD
    });
    var cD = aD(25),
      mD = aD(1815),
      kD = aD(104);
    const TD = {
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

    function vD() {
      return (0, kD.isMobile)() && "function" === typeof navigator.vibrate
    }
    const nD = new class {
      constructor(DD) {
        this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(DD, ED) {
        var aD;
        if (!this.deps.enabled()) return;
        const cD = TD[DD],
          mD = null !== ED && void 0 !== ED ? ED : cD.pattern;
        if (null === mD) return void console.warn("No vibration pattern for", DD);
        const kD = this.deps.now();
        kD - this.lastAnyAt < 40 && cD.priority < this.playingPriority || kD - (null !== (aD = this.lastAt.get(DD)) && void 0 !== aD ? aD : -1 / 0) < cD.minGapMs || kD < this.playingUntil && cD.priority < this.playingPriority || (this.lastAt.set(DD, kD), this.lastAnyAt = kD, this.playingUntil = kD + mD.reduce(((DD, ED) => DD + ED), 0), this.playingPriority = cD.priority, this.deps.vibrate(mD))
      }
    }({
      vibrate: DD => {
        navigator.vibrate([...DD])
      },
      now: () => performance.now(),
      enabled: () => vD() && cD.d.get("isTouchScreen") && cD.d.get("clientEscMenuOptions").vibration && !(0, mD.f)()
    })
  },
  13609: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(1564);

    function mD(DD, ED) {
      var aD, mD;
      try {
        const aD = (0, cD.c)();
        if ("function" === typeof aD) {
          const cD = new aD(DD, ED);
          if (cD.type === DD) return cD
        }
      } catch {}
      const kD = document.createEvent("Event");
      return kD.initEvent(DD, null !== (aD = null === ED || void 0 === ED ? void 0 : ED.bubbles) && void 0 !== aD && aD, null !== (mD = null === ED || void 0 === ED ? void 0 : ED.cancelable) && void 0 !== mD && mD), kD
    }
  },
  13670: (DD, ED, aD) => {
    function cD(DD, ED) {
      return !DD.hidden && (ED || !DD.isRewardedAd)
    }

    function mD(DD) {
      return "object" === typeof DD ? DD.option : DD
    }

    function kD(DD, ED) {
      var aD;
      if ("dropdown" === (null === (aD = DD.userInput) || void 0 === aD ? void 0 : aD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
        for (const aD of DD.userInput.dropdownOptions)
          if (mD(aD) === ED) return "object" === typeof aD ? aD.cost : DD.cost;
        console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", ED)
      }
      return DD.cost
    }

    function TD(DD, ED, aD) {
      var cD;
      const mD = null !== (cD = aD.excludedPlayers) && void 0 !== cD ? cD : [ED];
      return DD.filter((DD => !mD.includes(DD)))
    }
    aD.d(ED, {
      d: () => kD,
      e: () => mD,
      i: () => TD,
      m: () => cD
    })
  },
  13150: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  13154: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  13157: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13165: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13172: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  13178: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13182: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  13184: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13192: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13199: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13201: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13206: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13214: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13216: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13222: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13227: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13229: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13237: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13246: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13248: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13253: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13258: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13262: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13271: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13278: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13280: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13287: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13289: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13297: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13303: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13307: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13312: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13321: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13328: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13335: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13339: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13348: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13351: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13357: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13360: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13366: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13372: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13379: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13384: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13391: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13394: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13402: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13405: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13409: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13412: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13420: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13427: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13436: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13445: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13454: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13457: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13464: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13468: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13474: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13480: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13489: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13492: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13495: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13498: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13502: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13506: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13513: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13519: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13521: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13529: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13532: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13539: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13543: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13551: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13554: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13557: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);