export const id = 37;
export const ids = [37];
export const modules = {
  12939: (hh, bh, Bh) => {
    var xh = {
      "./nintendo/A.svg": 12946,
      "./nintendo/B.svg": 12950,
      "./nintendo/Down.svg": 12953,
      "./nintendo/Home.svg": 12962,
      "./nintendo/LB.svg": 12971,
      "./nintendo/LS.svg": 12977,
      "./nintendo/LT.svg": 12984,
      "./nintendo/Left.svg": 12992,
      "./nintendo/LeftStick.svg": 12997,
      "./nintendo/Menu.svg": 13001,
      "./nintendo/RB.svg": 13007,
      "./nintendo/RS.svg": 13015,
      "./nintendo/RT.svg": 13024,
      "./nintendo/Right.svg": 13030,
      "./nintendo/RightStick.svg": 13035,
      "./nintendo/Up.svg": 13041,
      "./nintendo/View.svg": 13043,
      "./nintendo/X.svg": 13045,
      "./nintendo/Y.svg": 13048,
      "./playstation/A.svg": 13057,
      "./playstation/B.svg": 13065,
      "./playstation/Down.svg": 13067,
      "./playstation/Home.svg": 13073,
      "./playstation/LB.svg": 13080,
      "./playstation/LS.svg": 13088,
      "./playstation/LT.svg": 13090,
      "./playstation/Left.svg": 13099,
      "./playstation/LeftStick.svg": 13107,
      "./playstation/Menu.svg": 13114,
      "./playstation/RB.svg": 13116,
      "./playstation/RS.svg": 13120,
      "./playstation/RT.svg": 13122,
      "./playstation/Right.svg": 13124,
      "./playstation/RightStick.svg": 13126,
      "./playstation/Up.svg": 13134,
      "./playstation/View.svg": 13136,
      "./playstation/X.svg": 13145,
      "./playstation/Y.svg": 13151,
      "./steamdeck/A.svg": 13154,
      "./steamdeck/B.svg": 13158,
      "./steamdeck/Down.svg": 13162,
      "./steamdeck/Home.svg": 13171,
      "./steamdeck/LB.svg": 13177,
      "./steamdeck/LS.svg": 13179,
      "./steamdeck/LT.svg": 13185,
      "./steamdeck/Left.svg": 13192,
      "./steamdeck/LeftStick.svg": 13201,
      "./steamdeck/Menu.svg": 13209,
      "./steamdeck/RB.svg": 13213,
      "./steamdeck/RS.svg": 13221,
      "./steamdeck/RT.svg": 13227,
      "./steamdeck/Right.svg": 13233,
      "./steamdeck/RightStick.svg": 13242,
      "./steamdeck/Up.svg": 13249,
      "./steamdeck/View.svg": 13253,
      "./steamdeck/X.svg": 13261,
      "./steamdeck/Y.svg": 13263,
      "./xbox/A.svg": 13269,
      "./xbox/B.svg": 13277,
      "./xbox/Down.svg": 13283,
      "./xbox/Home.svg": 13292,
      "./xbox/LB.svg": 13296,
      "./xbox/LS.svg": 13304,
      "./xbox/LT.svg": 13310,
      "./xbox/Left.svg": 13319,
      "./xbox/LeftStick.svg": 13325,
      "./xbox/Menu.svg": 13331,
      "./xbox/RB.svg": 13337,
      "./xbox/RS.svg": 13345,
      "./xbox/RT.svg": 13353,
      "./xbox/Right.svg": 13355,
      "./xbox/RightStick.svg": 13358,
      "./xbox/Up.svg": 13363,
      "./xbox/View.svg": 13368,
      "./xbox/X.svg": 13373,
      "./xbox/Y.svg": 13377
    };

    function Vh(hh) {
      var bh = kh(hh);
      return Bh(bh)
    }

    function kh(hh) {
      if (!Bh.o(xh, hh)) {
        var bh = new Error("Cannot find module '" + hh + "'");
        throw bh.code = "MODULE_NOT_FOUND", bh
      }
      return xh[hh]
    }
    Vh.keys = function() {
      return Object.keys(xh)
    }, Vh.resolve = kh, hh.exports = Vh, Vh.id = 12939
  },
  10981: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      f: () => oh
    });
    var xh = Bh(52);
    const Vh = "data-tab-swipe-ignore",
      kh = {
        [Vh]: ""
      },
      Oh = 60,
      vh = 2.5,
      Zh = 700,
      Rh = 24,
      nh = `input, textarea, select, [contenteditable], [${Vh}]`;

    function oh(hh, bh, Bh) {
      const Vh = (0, xh.useRef)(Bh);
      Vh.current = Bh, (0, xh.useEffect)((() => {
        const Bh = hh.current;
        if (!bh || null === Bh) return;
        let xh = null;
        const kh = hh => {
            xh = null;
            const bh = hh.touches[0];
            1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
              x: bh.clientX,
              y: bh.clientY,
              time: hh.timeStamp,
              target: hh.target
            })
          },
          oh = hh => {
            const bh = xh;
            if (xh = null, null === bh || hh.touches.length > 0 || hh.timeStamp - bh.time > Zh) return;
            const kh = hh.changedTouches[0],
              Rh = kh.clientX - bh.x,
              nh = kh.clientY - bh.y;
            Math.abs(Rh) >= Oh && Math.abs(Rh) >= vh * Math.abs(nh) && ! function(hh, bh) {
              for (let Bh = hh; null !== Bh && Bh !== bh; Bh = Bh.parentElement)
                if (Bh.scrollWidth > Bh.clientWidth + 1) {
                  const hh = getComputedStyle(Bh).overflowX;
                  if ("auto" === hh || "scroll" === hh) return !0
                } return !1
            }(bh.target, Bh) && Vh.current(Rh < 0 ? 1 : -1)
          },
          Wh = () => {
            xh = null
          };
        return Bh.addEventListener("touchstart", kh, {
          passive: !0
        }), Bh.addEventListener("touchend", oh, {
          passive: !0
        }), Bh.addEventListener("touchcancel", Wh, {
          passive: !0
        }), () => {
          Bh.removeEventListener("touchstart", kh), Bh.removeEventListener("touchend", oh), Bh.removeEventListener("touchcancel", Wh)
        }
      }), [hh, bh])
    }
  },
  13467: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      h: () => nh,
      k: () => Oh,
      m: () => Zh,
      o: () => Rh,
      s: () => oh
    });
    var xh = Bh(23),
      Vh = Bh(2678);

    function kh() {
      var hh, bh;
      return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
    }

    function Oh() {
      return null !== kh()
    }

    function vh() {
      var hh;
      return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
    }

    function Zh(hh) {
      return function() {
        Oh() || hh(...arguments)
      }
    }

    function Rh(hh) {
      const bh = Zh(hh),
        Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
      return () => {
        for (const hh of Bh) hh()
      }
    }

    function nh(hh, bh) {
      if (null === hh || void 0 === hh) return !1;
      const Bh = kh();
      return null === Bh ? bh(hh) : `${hh}` === `${Bh}`
    }

    function oh(hh) {
      let bh = kh();
      return Vh.c.subscribe("_spectatorHud", (() => {
        const Bh = kh();
        Bh !== bh && (bh = Bh, hh(Bh))
      }))
    }
  },
  12898: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => xh,
      D: () => Th,
      F: () => Hh,
      b: () => Oh,
      f: () => Vh,
      j: () => kh,
      m: () => Wh,
      q: () => oh,
      u: () => Rh,
      y: () => vh
    });
    const xh = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      Vh = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: xh
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      kh = {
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
      Oh = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      vh = hh => {
        var bh;
        return null !== (bh = Oh.find((bh => bh.includes(hh)))) && void 0 !== bh ? bh : [hh]
      },
      Zh = Object.fromEntries(Vh.flatMap((hh => {
        let {
          group: bh,
          actions: Bh
        } = hh;
        return Bh.map((hh => [hh, bh]))
      }))),
      Rh = hh => Zh[hh],
      nh = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      oh = hh => {
        var bh;
        return [Rh(hh), ...null !== (bh = nh[hh]) && void 0 !== bh ? bh : []]
      },
      Wh = new Set(["menu", "inventory", "keyboard"]),
      Th = {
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
      Hh = new Set(["forward", "backward", "left", "right"])
  },
  12890: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Yh,
      E: () => mh,
      I: () => Lh,
      K: () => nh,
      M: () => Qh,
      P: () => Ih,
      d: () => Kh,
      f: () => lh,
      j: () => Wh,
      k: () => Th,
      o: () => Sh,
      q: () => dh,
      s: () => ph,
      v: () => wh,
      x: () => Jh
    });
    var xh = Bh(12898),
      Vh = Bh(12900),
      kh = Bh(12860),
      Oh = Bh(12909);
    const vh = hh => {
        var bh, Bh;
        return null !== (bh = null === (Bh = xh.b.find((bh => {
          let [Bh] = bh;
          return Bh === hh
        }))) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : hh
      },
      Zh = (hh, bh) => {
        var Bh;
        const Vh = vh(bh);
        return null !== (Bh = hh[Vh]) && void 0 !== Bh ? Bh : xh.j[Vh]
      },
      Rh = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((hh => {
        let [bh, Bh] = hh;
        return [
          [bh, Bh],
          [Bh, bh]
        ]
      }))),
      nh = (hh, bh) => null !== hh && void 0 !== hh ? hh : "nintendo" === bh,
      oh = hh => nh((0, Vh.g)().swapConfirmBack, (0, Vh.i)()) && Rh.get(hh) || hh,
      Wh = hh => Zh((0, Vh.g)().bindings, oh(hh)),
      Th = hh => xh.j[vh(oh(hh))],
      Hh = Object.keys(xh.j),
      th = hh => "gameplay" === (0, xh.u)(hh) ? ["gameplay"] : (0, xh.q)(hh),
      fh = (hh, bh) => {
        const Bh = th(bh);
        return th(hh).some((hh => Bh.includes(hh)))
      },
      Xh = (hh, bh, Bh) => {
        const Vh = Zh(hh, bh),
          Oh = new Set((0, xh.y)(bh)),
          Rh = [...Oh];
        for (let xh = Rh.pop(); xh; xh = Rh.pop())
          for (const bh of Hh) {
            const kh = Zh(hh, bh);
            Oh.has(bh) || kh !== Bh && kh !== Vh || !fh(xh, bh) || (Oh.add(bh), Rh.push(bh))
          }
        const nh = {
          ...hh
        };
        for (const oh of Oh) {
          const bh = Zh(hh, oh) === Vh ? Bh : Vh,
            Oh = (0, xh.q)(oh).some((hh => xh.m.has(hh)));
          if ((0, kh.A)(bh) && Oh) return null;
          nh[vh(oh)] = bh
        }
        for (const kh of Object.keys(nh)) nh[kh] === xh.j[kh] && delete nh[kh];
        return nh
      },
      Kh = (hh, bh) => null !== Xh((0, Vh.g)().bindings, oh(hh), bh),
      mh = (hh, bh) => {
        if (Wh(hh) === bh) return !0;
        const Bh = Xh((0, Vh.g)().bindings, oh(hh), bh);
        return !!Bh && ((0, Vh.j)({
          bindings: Bh
        }), !0)
      },
      wh = (hh, bh) => {
        const Bh = (0, xh.y)(bh);
        return Hh.filter((bh => vh(bh) === bh && !Bh.includes(bh) && Zh(hh, oh(bh)) !== Wh(bh)))
      },
      lh = ["southpaw", "triggersSwapped"],
      Ch = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      ih = hh => Object.keys(Ch[hh]),
      Yh = (hh, bh) => "southpaw" === hh ? bh.swapSticks : ih(hh).every((Bh => Zh(bh.bindings, Bh) === Ch[hh][Bh])),
      Qh = (hh, bh) => {
        const Bh = (0, Vh.g)();
        let kh = Bh.bindings;
        for (const Vh of ih(hh)) {
          const Bh = bh ? Ch[hh][Vh] : xh.j[Vh];
          if (kh = Xh(kh, Vh, Bh), !kh) return !1
        }
        return (0, Vh.j)({
          swapSticks: "southpaw" === hh ? bh : Bh.swapSticks,
          bindings: kh
        }), !0
      },
      Lh = () => {
        (0, Vh.j)({
          swapSticks: !1,
          bindings: {}
        })
      },
      ph = () => (0, Vh.g)().swapSticks ? "RightStick" : "LeftStick",
      dh = () => (0, Vh.g)().swapSticks ? "LeftStick" : "RightStick",
      Ih = hh => (0, Vh.g)().swapSticks && (0, kh.A)(hh),
      Jh = hh => Ih(hh) ? ph() : dh(),
      Sh = hh => {
        if (xh.F.has(hh)) return ph();
        const bh = xh.D[hh];
        return bh && ("leaderboard" !== bh || (0, Oh.d)(hh, (0, Oh.b)())) ? Wh(bh) : null
      }
  },
  12848: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ControllerCategory: () => nv,
      ControllerGlyph: () => oV,
      ControllerRoot: () => RO,
      PadLobbyShortcuts: () => LO,
      PadSneakChip: () => fO,
      PadTooltip: () => KO,
      attachPressToContinue: () => gO,
      getBoundButton: () => nh.j,
      getControllerSettings: () => Wh.g,
      getGlyphForNoaAction: () => nh.o,
      getInventoryCursorState: () => Wv,
      getMenuShortcutButton: () => DB,
      getPadGlyphIconName: () => TO,
      getPadGlyphIconUrl: () => HO,
      getPadRepeatTiming: () => th.h,
      handOverPadFocus: () => Hv,
      hasActivePad: () => ov,
      isPadSteppingSlots: () => Tv
    });
    const xh = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var Vh = Bh(1467),
      kh = Bh(1867),
      Oh = Bh(12855),
      vh = Bh(66),
      Zh = Bh(19),
      Rh = Bh(23),
      nh = Bh(12890),
      oh = Bh(12915),
      Wh = Bh(12900),
      Th = Bh(12918),
      Hh = Bh(12860),
      th = Bh(13389),
      fh = Bh(13393),
      Xh = Bh(2226);
    const Kh = (hh, bh, Bh) => Math.max(bh, Math.min(Bh, hh)),
      mh = hh => Math.min(hh.width, hh.height) / 720,
      wh = hh => Math.max(.15, hh);
    class lh {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(hh, bh) {
        const Bh = Math.hypot(hh.x, hh.y) >= (hh => Math.max(.3, hh))(bh);
        return this.locked ? (this.locked = Bh, !1) : Bh
      }
    }
    const Ch = (hh, bh) => {
        const Bh = Kh(bh.dtMs, 0, 100),
          xh = Bh / 1e3,
          Vh = mh(bh.viewport) * (bh.cursorSpeedPercent / 100),
          kh = (0, Hh.h)(bh.stick, wh(bh.moveDeadzone)),
          Oh = Math.hypot(kh.x, kh.y),
          vh = ((hh, bh, Bh) => {
            if (bh < .3) return 0;
            const xh = Bh / 350;
            return bh >= .85 ? Math.min(1, hh + xh) : Math.max(0, hh - xh)
          })(hh.speedRamp, Oh, Bh);
        let Zh = hh.x,
          Rh = hh.y;
        if (Oh > 0) {
          const hh = .45 + .55 * vh,
            Bh = bh.context.overInteractive ? .45 : 1,
            nh = 1400 * (hh => {
              const bh = Kh(hh, 0, 1);
              return .3 * bh + .7 * bh * bh
            })(Oh) * Vh * hh * Bh;
          Zh += kh.x / Oh * nh * xh, Rh += kh.y / Oh * nh * xh
        }
        const nh = Math.hypot(bh.dpad.x, bh.dpad.y);
        if (nh > 0) {
          const hh = 500 * Vh;
          Zh += bh.dpad.x / nh * hh * xh, Rh += bh.dpad.y / nh * hh * xh
        }
        const oh = bh.context.magnetTarget;
        if (oh && Oh < .3 && 0 === nh) {
          const hh = ((hh, bh, Bh, xh, Vh) => {
            const kh = bh.x - hh.x,
              Oh = bh.y - hh.y,
              vh = Math.hypot(kh, Oh);
            if (0 === vh) return {
              x: 0,
              y: 0
            };
            const Zh = Math.min(vh, Vh * (1 - xh / .3));
            let Rh = kh / vh * Zh,
              nh = Oh / vh * Zh;
            if (xh > 0) {
              const hh = Bh.x / xh,
                bh = Bh.y / xh,
                Vh = Rh * hh + nh * bh;
              Vh < 0 && (Rh -= Vh * hh, nh -= Vh * bh)
            }
            return {
              x: Rh,
              y: nh
            }
          })({
            x: Zh,
            y: Rh
          }, oh, kh, Oh, 120 * mh(bh.viewport) * xh);
          Zh += hh.x, Rh += hh.y
        }
        return {
          x: Kh(Zh, 0, Math.max(0, bh.viewport.width - 1)),
          y: Kh(Rh, 0, Math.max(0, bh.viewport.height - 1)),
          speedRamp: vh
        }
      },
      ih = hh => {
        const bh = (0, Hh.h)(hh, .2);
        return 0 !== bh.x || 0 !== bh.y
      },
      Yh = (hh, bh) => {
        const Bh = (0, Hh.h)(hh, .2),
          xh = Math.hypot(Bh.x, Bh.y);
        if (0 === xh) return {
          x: 0,
          y: 0
        };
        const Vh = xh * xh * 1600,
          kh = Kh(bh, 0, 100) / 1e3;
        return {
          x: Bh.x / xh * Vh * kh,
          y: Bh.y / xh * Vh * kh
        }
      };
    var Qh = Bh(5840),
      Lh = Bh(52),
      ph = Bh(1326),
      dh = Bh.n(ph),
      Ih = Bh(1364);
    let Jh = 0,
      Sh = !1;
    class ah {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(hh) {
        this.element = hh, this.shownKey = "", this.gap = null
      }
      show(hh) {
        const bh = this.element;
        if (!bh) return;
        const Bh = hh ? this.keepOnScreen(bh, hh) : null,
          xh = Bh ? `${Bh.left},${Bh.top},${Bh.width},${Bh.height}` : "";
        if (xh === this.shownKey) return;
        const Vh = "" === this.shownKey;
        this.shownKey = xh, bh.classList.toggle("Visible", null !== Bh), Bh && (bh.classList.toggle("Snap", Vh), bh.style.width = `${Bh.width}px`, bh.style.height = `${Bh.height}px`, bh.style.transform = `translate(${Bh.left}px, ${Bh.top}px)`, Vh && (bh.offsetWidth, bh.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(hh, bh) {
        var Bh;
        const xh = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!Sh){Sh=!0;const hh=document.createElement("div");hh.setAttribute("aria-hidden","true"),hh.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(hh),new ResizeObserver((()=>{Jh++})).observe(hh)}return String(Jh)})()}`;
        (null === (Bh = this.gap) || void 0 === Bh ? void 0 : Bh.key) !== xh && (this.gap = {
          px: parseFloat(getComputedStyle(hh).paddingLeft) || 0,
          key: xh
        });
        const Vh = this.gap.px + 2,
          kh = Math.max(bh.left, Vh),
          Oh = Math.max(bh.top, Vh),
          vh = Math.min(bh.left + bh.width, window.innerWidth - Vh),
          Zh = Math.min(bh.top + bh.height, window.innerHeight - Vh);
        return vh <= kh || Zh <= Oh ? bh : {
          left: kh,
          top: Oh,
          width: vh - kh,
          height: Zh - Oh
        }
      }
    }
    const Nh = hh => {
      let {
        placer: bh,
        className: Bh
      } = hh;
      const xh = (0, Lh.useCallback)((hh => {
        bh.setElement(hh)
      }), [bh]);
      return (0, Ih.jsx)("div", {
        ref: xh,
        className: dh()("PadReticle", Bh),
        "aria-hidden": !0
      })
    };
    var gh = Bh(13400);
    const Fh = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const sh = new class {
      constructor() {
        this.state = Fh, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(hh) {
        if (bh = this.state, Bh = hh, (bh.visible || Bh.visible) && (bh.visible !== Bh.visible || bh.x !== Bh.x || bh.y !== Bh.y || bh.pressed !== Bh.pressed)) {
          var bh, Bh;
          this.state = hh;
          for (const bh of this.listeners) bh(hh)
        }
      }
      hide() {
        this.set(Fh)
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
    };
    var qh = Bh(13409);
    const zh = (hh, bh) => {
        let {
          kind: Bh,
          holding: xh,
          hasPress: Vh,
          hasBack: kh,
          slotHasItem: Oh
        } = bh;
        switch (hh) {
          case "primary":
            return "slot" === Bh ? "slotPrimary" : "recipe" === Bh || "button" === Bh ? Vh ? "pressPrimary" : "click" : "textField" === Bh ? "openKeyboard" : null;
          case "secondary":
            return "slot" === Bh ? "slotSecondary" : "button" !== Bh && "recipe" !== Bh || !Vh ? null : "pressSecondary";
          case "quickMove":
            return "slot" === Bh && Oh ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === Bh && Oh && !xh ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return xh ? "cancel" : kh ? "pressBack" : "close"
        }
      },
      ch = hh => {
        const bh = [];
        if (hh.hotbarPicking) return bh.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), bh.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), bh;
        if (hh.holding) "slot" === hh.kind ? (bh.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), bh.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === hh.kind && bh.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), bh.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), bh.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), hh.openButtonCloses && bh.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var Bh;
          "slot" === hh.kind && hh.slotHasItem ? (bh.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), bh.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), bh.push({
            actions: ["inventoryQuickMove"],
            labelKey: hh.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), bh.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), bh.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== hh.kind && "recipe" !== hh.kind || !hh.pressHints ? "button" === hh.kind || "recipe" === hh.kind ? bh.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === hh.kind && bh.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (hh.pressHints.primary && bh.push({
            actions: ["inventoryPrimary"],
            labelKey: hh.pressHints.primary
          }), hh.pressHints.secondary && bh.push({
            actions: ["inventorySecondary"],
            labelKey: hh.pressHints.secondary
          }));
          const xh = null === (Bh = hh.pressHints) || void 0 === Bh ? void 0 : Bh.back;
          xh && bh.push({
            actions: ["inventoryClose"],
            labelKey: xh
          });
          const Vh = [];
          hh.openButtonCloses && Vh.push("inventory"), xh || Vh.push("inventoryClose"), Vh.length > 0 && bh.push({
            actions: Vh,
            labelKey: "inventoryClose"
          })
        }
        return bh.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), hh.hasCategories ? bh.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : hh.hasList && bh.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), bh
      };
    var Dh = Bh(13412),
      jh = Bh(3212);
    class eh {
      constructor(hh) {
        this.probes = hh, this.byContainer = new Map, this.byParent = new Map
      }
      find(hh, bh) {
        const Bh = (0, Qh.i)(hh, "y", bh);
        if (!Bh) return null;
        let xh = this.byContainer.get(Bh);
        return xh || (this.probes.push({
          element: Bh,
          rect: rh(Bh.getBoundingClientRect())
        }), xh = {
          container: Bh,
          box: (0, Qh.m)(Bh),
          group: Ph(Bh)
        }, this.byContainer.set(Bh, xh)), xh
      }
      findForParent(hh, bh) {
        let Bh = this.byParent.get(hh);
        return void 0 === Bh && (Bh = this.find(hh, bh), this.byParent.set(hh, Bh)), Bh
      }
    }
    const Gh = new WeakMap;
    let yh = 0;
    const Ph = hh => {
        let bh = Gh.get(hh);
        return bh || (bh = "el:" + yh++, Gh.set(hh, bh)), bh
      },
      rh = hh => ({
        left: hh.left,
        top: hh.top,
        width: hh.width,
        height: hh.height
      }),
      Uh = hh => hh.width > 0 && hh.height > 0,
      Ah = (hh, bh) => Uh(hh) && hh.left + hh.width > 0 && hh.top + hh.height > 0 && hh.left < bh.width && hh.top < bh.height,
      Mh = (hh, bh, Bh) => {
        const xh = hh.top + hh.height / 2;
        return Ah(hh, bh) && (!Bh || xh >= Bh.top && xh <= Bh.bottom)
      },
      Eh = hh => ({
        x: hh.left + hh.width / 2,
        y: hh.top + hh.height / 2
      }),
      uh = (hh, bh, Bh) => hh < 0 ? Bh >= 0 ? 0 : bh - 1 : ((hh + Bh) % bh + bh) % bh,
      hb = hh => "Left" === hh || "Right" === hh,
      bb = (hh, bh, Bh) => {
        const xh = hb(Bh),
          Vh = xh ? hh.top : hh.left,
          kh = xh ? hh.height : hh.width,
          Oh = xh ? bh.top : bh.left,
          vh = xh ? bh.height : bh.width,
          Zh = Math.max(0, Math.max(Oh - (Vh + kh), Vh - (Oh + vh)));
        return kh > 1.5 * vh ? {
          gap: Zh,
          offset: Math.max(0, Oh - Vh) + .1 * Math.max(0, Vh - Oh)
        } : {
          gap: Zh,
          offset: Math.abs(Oh + vh / 2 - (Vh + kh / 2))
        }
      },
      Bb = (hh, bh, Bh) => {
        const xh = ((hh, bh, Bh) => {
          const xh = Eh(hh),
            Vh = Eh(bh),
            kh = hb(Bh) ? Math.min(hh.width, bh.width) / 4 : Math.min(hh.height, bh.height) / 4;
          switch (Bh) {
            case "Right":
              return Vh.x - xh.x >= kh ? Math.max(0, bh.left - (hh.left + hh.width)) : null;
            case "Left":
              return xh.x - Vh.x >= kh ? Math.max(0, hh.left - (bh.left + bh.width)) : null;
            case "Down":
              return Vh.y - xh.y >= kh ? Math.max(0, bh.top - (hh.top + hh.height)) : null;
            case "Up":
              return xh.y - Vh.y >= kh ? Math.max(0, hh.top - (bh.top + bh.height)) : null
          }
        })(hh, bh, Bh);
        if (null === xh) return null;
        const Vh = bb(hh, bh, Bh);
        return xh + 3 * Vh.gap + .5 * Vh.offset
      },
      xb = (hh, bh) => bh.visible || null !== bh.scrollGroup && bh.scrollGroup === hh.scrollGroup,
      Vb = (hh, bh, Bh, xh) => {
        let Vh = null,
          kh = 1 / 0;
        for (const Oh of bh) {
          if (Oh.key === hh.key || !xb(hh, Oh) || !xh(Oh)) continue;
          const bh = Bb(hh.rect, Oh.rect, Bh);
          null !== bh && bh < kh && (Vh = Oh, kh = bh)
        }
        return Vh
      },
      kb = (hh, bh, Bh) => {
        const xh = Vb(hh, bh, Bh, (() => !0));
        if (!xh || hb(Bh) || null === hh.scrollGroup || xh.scrollGroup === hh.scrollGroup) return xh;
        const Vh = Vb(hh, bh, Bh, (bh => 0 === bb(hh.rect, bh.rect, Bh).gap));
        return null !== Vh && void 0 !== Vh ? Vh : xh
      },
      Ob = (hh, bh, Bh) => {
        let xh = null,
          Vh = 1 / 0;
        for (const kh of bh) {
          if (!kh.visible || Bh && !Bh(kh)) continue;
          const bh = Eh(kh.rect),
            Oh = Math.hypot(bh.x - hh.x, bh.y - hh.y);
          Oh < Vh && (xh = kh, Vh = Oh)
        }
        return xh
      },
      vb = hh => {
        const {
          rect: bh,
          clip: Bh
        } = hh;
        if (!Bh) return bh;
        const xh = Math.max(bh.left, Bh.left),
          Vh = Math.max(bh.top, Bh.top);
        return {
          left: xh,
          top: Vh,
          width: Math.min(bh.left + bh.width, Bh.left + Bh.width) - xh,
          height: Math.min(bh.top + bh.height, Bh.top + Bh.height) - Vh
        }
      },
      Zb = (hh, bh) => bh.x >= hh.left && bh.x < hh.left + hh.width && bh.y >= hh.top && bh.y < hh.top + hh.height,
      Rb = (hh, bh) => {
        let Bh = null,
          xh = 1 / 0;
        for (const Vh of bh) {
          const bh = vb(Vh);
          (Vh.visible || Vh.clip) && Zb(bh, hh) && (bh.width * bh.height < xh && (Bh = Vh, xh = bh.width * bh.height))
        }
        return Bh
      },
      nb = hh => {
        let bh = null;
        for (const Bh of hh) {
          if (!Bh.visible) continue;
          if (!bh) {
            bh = Bh;
            continue
          }
          const hh = Math.min(bh.rect.height, Bh.rect.height) / 2,
            xh = Bh.rect.top - bh.rect.top;
          (xh < -hh || Math.abs(xh) <= hh && Bh.rect.left < bh.rect.left) && (bh = Bh)
        }
        return bh
      },
      ob = (hh, bh, Bh, xh, Vh) => {
        const kh = Vh % bh,
          Oh = Math.floor(Vh / bh);
        return {
          left: hh.left + kh * Bh,
          top: hh.top + Oh * xh,
          width: hh.width,
          height: hh.height
        }
      },
      Wb = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Tb = ".LazyLoadedItemWrapper",
      Hb = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      tb = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      fb = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      Xb = hh => hh.hasAttribute("data-inven-idx") ? "slot" : hh.hasAttribute("data-recipe-key") ? "recipe" : hh.hasAttribute("data-craft-ingredient") || (0, jh.u)(hh) ? "info" : (0, gh.O)(hh) ? "textField" : "button",
      Kb = (hh, bh) => "slot" === bh ? Number(hh.getAttribute("data-inven-idx")) : null,
      mb = hh => hh.matches(Tb) ? hh.querySelector(Hb) : hh,
      wb = hh => {
        var bh, Bh;
        return {
          element: hh,
          recipe: null !== (bh = hh && (null === (Bh = mb(hh)) || void 0 === Bh ? void 0 : Bh.getAttribute("data-recipe-key"))) && void 0 !== bh ? bh : null
        }
      },
      lb = hh => {
        const bh = mb(hh);
        if (!bh) return {
          kind: "pending",
          idx: null
        };
        const Bh = Xb(bh);
        return {
          kind: Bh,
          idx: Kb(bh, Bh)
        }
      },
      Cb = hh => {
        const bh = [];
        for (const [Bh, xh] of tb) {
          hh.matches(xh) && bh.push([Bh, hh]);
          for (const Vh of hh.querySelectorAll(xh)) bh.push([Bh, Vh])
        }
        return bh
      },
      ib = (hh, bh) => {
        for (const [Bh, xh] of hh)
          if (xh.contains(bh)) return Bh;
        return "other"
      },
      Yb = (hh, bh, Bh, xh, Vh, kh, Oh, vh) => {
        var Zh;
        const Rh = hh.children,
          nh = rh(Rh[0].getBoundingClientRect()),
          oh = [{
            element: Rh[0],
            rect: nh
          }];
        if (kh.push(oh[0]), 0 === nh.width || 0 === nh.height) return;
        let Wh = 1;
        for (; Wh < Rh.length && Math.abs(Rh[Wh].getBoundingClientRect().top - nh.top) < 1;) Wh++;
        const Th = hh => {
            const bh = {
              element: Rh[hh],
              rect: rh(Rh[hh].getBoundingClientRect())
            };
            return kh.push(bh), oh.push(bh), bh.rect
          },
          Hh = Wh > 1 ? Th(1).left - nh.left : nh.width,
          th = Rh.length > Wh ? Th(Wh).top - nh.top : nh.height,
          fh = Oh.find(hh, bh);
        let Xh = null;
        if (fh) {
          var Kh;
          const {
            container: hh,
            box: bh
          } = fh;
          Xh = null !== (Kh = vh.get(hh)) && void 0 !== Kh ? Kh : null, Xh || (Xh = {
            top: hh.scrollTop,
            left: hh.scrollLeft,
            box: bh,
            viewport: xh,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, vh.set(hh, Xh)), Xh.probes.push(...oh)
        }
        const mh = Vh.length;
        for (let ih = 0; ih < Rh.length; ih++) {
          var wh, lh, Ch;
          const hh = Rh[ih],
            bh = ob(nh, Wh, Hh, th, ih),
            kh = hh.firstElementChild ? hh.querySelector(Hb) : null,
            Oh = kh ? Xb(kh) : "pending";
          Vh.push({
            key: Ph(hh),
            rect: bh,
            panel: Bh,
            scrollGroup: null !== (wh = null === fh || void 0 === fh ? void 0 : fh.group) && void 0 !== wh ? wh : null,
            visible: Mh(bh, xh, null === fh || void 0 === fh ? void 0 : fh.box),
            clip: null !== (lh = null === fh || void 0 === fh ? void 0 : fh.box) && void 0 !== lh ? lh : null,
            element: hh,
            kind: Oh,
            idx: kh ? Kb(kh, Oh) : null,
            scrollContainer: null !== (Ch = null === fh || void 0 === fh ? void 0 : fh.container) && void 0 !== Ch ? Ch : null
          })
        }
        null === (Zh = Xh) || void 0 === Zh || Zh.targets.push(...Vh.slice(mh))
      },
      Qb = hh => hh instanceof Element && null !== hh.closest(Tb),
      Lb = hh => null !== hh.scrollContainer && Qb(hh.element);
    class pb {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(hh, bh, Bh, xh) {
        this.latched = {
          source: hh,
          focusKey: bh,
          sinceMs: Bh,
          hold: {
            id: ++this.presses,
            holdMs: xh
          }
        }
      }
      update(hh, bh, Bh) {
        const xh = this.latched;
        return xh ? hh && bh === xh.focusKey ? Bh - xh.sinceMs < xh.hold.holdMs ? null : (this.latched = null, xh.source) : (this.latched = null, null) : null
      }
      getHold() {
        var hh, bh;
        return null !== (hh = null === (bh = this.latched) || void 0 === bh ? void 0 : bh.hold) && void 0 !== hh ? hh : null
      }
      reset() {
        this.latched = null
      }
    }
    var db = Bh(13417);
    const Ib = {
        kind: "none"
      },
      Jb = hh => ({
        x: hh.clientX,
        y: hh.clientY
      }),
      Sb = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class ab {
      constructor() {
        this.hovered = Ib, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(hh, bh, Bh, xh, Vh) {
        const kh = null !== bh ? {
            kind: "slot",
            idx: bh
          } : Bh ? {
            kind: "element",
            element: Bh
          } : Ib,
          Oh = `${Vh}|${Math.round(xh.clientX)},${Math.round(xh.clientY)}`,
          vh = (Zh = this.hovered, Rh = kh, "slot" === Zh.kind && "slot" === Rh.kind ? Zh.idx === Rh.idx : "element" === Zh.kind && "element" === Rh.kind ? Zh.element === Rh.element : Zh.kind === Rh.kind);
        var Zh, Rh;
        if (vh && Oh === this.signature) return;
        const nh = !vh || Vh !== this.holding || "" === this.signature;
        this.signature = Oh, this.holding = Vh, this.lastPoint = xh;
        const oh = this.hovered;
        if (this.hovered = kh, "slot" === kh.kind) return this.leaveElement(oh, null, xh), void(nh ? hh.hover(kh.idx, xh) : hh.moveTo(xh));
        if (vh) return void("element" === kh.kind ? (0, gh.o)(kh.element, kh.element, Jb(xh)) : hh.hover(null, xh));
        hh.hover(null, xh);
        const Wh = "element" === kh.kind ? kh.element : null;
        "element" === oh.kind ? (0, gh.o)(oh.element, Wh, Jb(xh)) : Wh && (0, gh.o)(null, Wh, Jb(xh))
      }
      invalidate() {
        this.signature = ""
      }
      clear(hh) {
        const bh = this.hovered;
        this.hovered = Ib, this.signature = "", "none" !== bh.kind && (this.leaveElement(bh, null, this.lastPoint), hh && "slot" === bh.kind && hh.hover(null, this.lastPoint))
      }
      leaveElement(hh, bh, Bh) {
        "element" === hh.kind && (0, gh.o)(hh.element, bh, Jb(Bh))
      }
    }
    class Nb {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(hh, bh) {
        ih(hh) && (this.lastTiltedMs = bh)
      }
      allowsClick(hh) {
        return hh - this.lastTiltedMs > 150
      }
    }
    class gb {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(hh) {
        return 0 !== (0, Hh.h)(hh, .2).y
      }
      step(hh, bh, Bh) {
        hh !== this.container && (this.container = hh, this.remainder = 0);
        const xh = Yh(bh, Bh).y;
        if (0 === xh) return this.remainder = 0, !1;
        const Vh = this.remainder + xh,
          kh = Math.trunc(Vh);
        if (this.remainder = Vh - kh, 0 === kh) return !1;
        const Oh = hh.scrollTop;
        return hh.scrollTop = Oh + kh, hh.scrollTop !== Oh
      }
      current() {
        var hh;
        return null !== (hh = this.container) && void 0 !== hh && hh.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Fb = Bh(13426);
    const sb = "[data-pad-inventory-default]",
      qb = ".HotBarGameItemsContainer .InvenItem.Selected",
      zb = {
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
      cb = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Db = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      jb = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      eb = [...Db, ...jb],
      Gb = () => {
        return hh = (0, nh.j)("inventory"), !eb.map(nh.j).includes(hh) && !(0, Hh.A)(hh);
        var hh
      },
      yb = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      Pb = (hh, bh) => {
        const Bh = !(null === bh || void 0 === bh || !bh.isHolding());
        return function(hh, bh) {
          const Bh = hh.find((hh => hh.visible && bh(hh)));
          if (Bh) return Bh;
          for (var xh = arguments.length, Vh = new Array(xh > 2 ? xh - 2 : 0), kh = 2; kh < xh; kh++) Vh[kh - 2] = arguments[kh];
          for (const Oh of Vh) {
            const bh = nb(hh.filter(Oh));
            if (bh) return bh
          }
          return nb(hh)
        }(hh, (hh => {
          const {
            element: bh
          } = hh;
          return bh.matches(sb) || null !== bh.querySelector(sb) || bh.matches(qb)
        }), (hh => "slot" === hh.kind ? Bh || null !== hh.idx && !(null === bh || void 0 === bh || !bh.hasItemAt(hh.idx)) : "recipe" === hh.kind || "pending" === hh.kind), (hh => "slot" === hh.kind || "button" === hh.kind))
      };
    class rb {
      constructor() {
        this.set = null, this.observer = new MutationObserver((hh => {
          hh.some((hh => !Qb(hh.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = hh => {
          this.scrolled(hh.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const hh = [],
              bh = [];
            let Bh = !1;
            const xh = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              Vh = new Map,
              kh = new eh(bh);
            for (const oh of document.querySelectorAll(Wb)) {
              const nh = Cb(oh);
              Bh ||= null !== oh.querySelector(".CreativeCategoryTab");
              for (const Bh of oh.querySelectorAll(`${Tb}:first-child`)) {
                const Oh = Bh.parentElement;
                Yb(Oh, oh, ib(nh, Oh), xh, hh, bh, kh, Vh)
              }
              for (const Bh of oh.querySelectorAll(Hb)) {
                var Oh, vh, Zh, Rh;
                if (Bh.closest(Tb) || Bh.closest("[data-pad-ignore]")) continue;
                const Wh = null === (Oh = Bh.parentElement) || void 0 === Oh ? void 0 : Oh.closest(Hb);
                if (Wh && oh.contains(Wh)) continue;
                const Th = Xb(Bh),
                  Hh = Kb(Bh, Th);
                if (-1 === Hh) continue;
                const th = rh(Bh.getBoundingClientRect());
                bh.push({
                  element: Bh,
                  rect: th
                });
                const fh = kh.findForParent(Bh.parentElement, oh),
                  Xh = fh && !Vh.has(fh.container) ? fh : null;
                (Xh ? Uh(th) : Ah(th, xh)) && hh.push({
                  key: Ph(Bh),
                  rect: th,
                  panel: ib(nh, Bh),
                  scrollGroup: null !== (vh = null === Xh || void 0 === Xh ? void 0 : Xh.group) && void 0 !== vh ? vh : null,
                  visible: Mh(th, xh, null === Xh || void 0 === Xh ? void 0 : Xh.box),
                  clip: null !== (Zh = null === Xh || void 0 === Xh ? void 0 : Xh.box) && void 0 !== Zh ? Zh : null,
                  element: Bh,
                  kind: Th,
                  idx: Hh,
                  scrollContainer: null !== (Rh = null === Xh || void 0 === Xh ? void 0 : Xh.container) && void 0 !== Rh ? Rh : null
                })
              }
            }
            for (const [oh, Wh] of Vh) Wh.holdsOthers = bh.some((hh => hh.element !== oh && oh.contains(hh.element) && !hh.element.closest(Tb)));
            const nh = new Map;
            for (const oh of hh) nh.set(oh.element, oh);
            return {
              targets: hh,
              byElement: nh,
              hasCategories: Bh,
              probes: bh,
              scrollers: Vh
            }
          })(), this.observer.disconnect();
          for (const hh of document.querySelectorAll(Wb)) this.observer.observe(hh, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(hh) {
        !this.set || hh instanceof Element && ((hh, bh) => {
          const Bh = hh.scrollers.get(bh);
          if (!Bh || Bh.holdsOthers || bh.scrollLeft !== Bh.left) return !1;
          const xh = bh.scrollTop - Bh.top;
          if (0 === xh) return !0;
          Bh.top = bh.scrollTop;
          for (const Vh of Bh.probes) Vh.rect.top -= xh;
          for (const Vh of Bh.targets) Vh.rect.top -= xh, Vh.visible = Mh(Vh.rect, Bh.viewport, Bh.box);
          return !0
        })(this.set, hh) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((hh => {
          return bh = hh.rect, Bh = hh.element.getBoundingClientRect(), !(bh.left === Bh.left && bh.top === Bh.top && bh.width === Bh.width && bh.height === Bh.height);
          var bh, Bh
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Ub = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(Hh.x.map((hh => [hh, (0, th.e)(Hh.y)]))), this.stickRepeat = new Hh.c((0, th.e)(Hh.bb)), this.pageUpTimer = (0, th.e)(Hh.Y), this.pageDownTimer = (0, th.e)(Hh.Y), this.stickGate = new lh, this.pointer = null, this.activePress = null, this.dropLatch = new pb, this.scroller = new gb, this.scrollStickClick = new Nb, this.hover = new ab, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new ah, this.targets = new rb, this.hasCategories = !1, this.wasShowing = !1, this.state = db.e, this.isActive = () => (0, Dh.h)(), this.isShowing = () => "inventory" === oh.b.getActiveConsumerName() && (0, Th.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, Dh.f)()), (0, Dh.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var hh;
            this.reopenSlotIdx = null !== (hh = this.focused ? lb(this.focused).idx : null) && void 0 !== hh ? hh : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, Dh.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = hh => {
            (0, vh.unstable_batchedUpdates)((() => {
              this.frame(hh)
            }))
          }, this.shouldBlockRealPointer = hh => hh.isTrusted && !(0, Xh.o)(hh) && this.isShowing(), this.noteRealPointer = hh => {
            hh instanceof MouseEvent && hh.isTrusted && !(0, Xh.o)(hh) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = hh.clientX, this.lastRealPointer.y = hh.clientY)
          }, this.wakePressActs = hh => {
            var bh;
            return hh === (0, nh.j)("inventoryClose") ? !(null !== (bh = (0, Dh.f)()) && void 0 !== bh && bh.isHolding()) : !(hh !== (0, nh.j)("inventory") || !Gb()) || ((0, Hh.A)(hh) ? this.isNavButton(hh) : jb.some((bh => (0, nh.j)(bh) === hh)))
          }
        }
        frame(hh) {
          var bh, Bh, xh, Vh, kh;
          const Oh = (0, Dh.f)();
          if (!(0, Th.h)()) return void(this.wasShowing && (this.endInteraction(Oh), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), hh.wokeDevice && this.focusWakePointer(!(null === Oh || void 0 === Oh || !Oh.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Wh.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const vh = performance.now();
          this.handleNavigation(hh, vh), this.handlePanels(hh), this.handlePaging(hh, vh), this.handleScroll(hh), this.handleButtons(hh, vh, Oh), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const Zh = this.ensureFocus(),
            Rh = this.focusContext(Oh);
          this.ring.show(Zh);
          const oh = "slot" === Rh.kind ? Rh.idx : null,
            Hh = null !== (bh = null === (Bh = Rh.actionElement) || void 0 === Bh ? void 0 : Bh.querySelector(".DoCraftItem")) && void 0 !== bh ? bh : Rh.actionElement;
          this.pointer ? (this.hover.sync(Oh, oh, Hh, ((hh, bh) => {
            const Bh = bh ? Sb() : 0;
            return {
              clientX: hh.x - Bh,
              clientY: hh.y - Bh
            }
          })(this.pointer, Rh.holding), Rh.holding), sh.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: hh.isHeld((0, nh.j)("inventoryPrimary"))
          })) : Zh && this.focused && this.hover.sync(Oh, oh, Hh, ((hh, bh) => {
            if (!bh) return {
              clientX: hh.left + hh.width - 10,
              clientY: hh.top + hh.height / 2 - 10
            };
            const Bh = Sb();
            return {
              clientX: hh.left + hh.width / 2 - Bh,
              clientY: hh.top + hh.height / 2 - Bh
            }
          })(Zh, Rh.holding), Rh.holding), this.publishState({
            showing: !0,
            kind: Rh.kind,
            holding: Rh.holding,
            slotHasItem: Rh.slotHasItem,
            pressHints: null !== (xh = null === (Vh = Rh.press) || void 0 === Vh ? void 0 : Vh.hints) && void 0 !== xh ? xh : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Lb(this.focusTarget),
            openButtonCloses: Gb(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === Rh.kind && !(null === (kh = Rh.actionElement) || void 0 === kh || !kh.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(hh) {
          var bh;
          const Bh = (0, Th.b)();
          if (!Bh) return;
          this.targets.revalidate();
          const xh = this.getTargets().targets;
          this.setFocus(null !== (bh = Rb(Bh, xh)) && void 0 !== bh ? bh : hh ? Ob(Bh, xh, (hh => {
            let {
              rect: bh
            } = hh;
            const xh = Math.max(bh.left - Bh.x, 0, Bh.x - (bh.left + bh.width)),
              Vh = Math.max(bh.top - Bh.y, 0, Bh.y - (bh.top + bh.height));
            return Math.hypot(xh, Vh) <= Math.min(bh.width, bh.height) / 2
          })) : null, !1), "cursor" === (0, Wh.g)().inventoryNavigation && (this.pointer = {
            x: Bh.x,
            y: Bh.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const hh = this.lastRealPointer;
          if (!hh || "keyboardMouse" !== Zh.d.get("activeInputDevice")) return;
          const bh = document.elementFromPoint(hh.x, hh.y);
          bh && (0, gh.o)(null, bh, hh)
        }
        endInteraction(hh) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const bh of this.dpadTimers.values()) bh.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(hh), this.ring.hide(), this.releasePointer(), this.publishState(db.e)
        }
        getTargets() {
          const hh = this.targets.get();
          return this.hasCategories = hh.hasCategories, hh
        }
        currentTarget() {
          var hh;
          return this.focused && null !== (hh = this.getTargets().byElement.get(this.focused)) && void 0 !== hh ? hh : null
        }
        readFocusRect() {
          const hh = this.focused;
          if (null === hh || void 0 === hh || !hh.isConnected || !hh.closest(Wb)) return null;
          const bh = hh.getBoundingClientRect();
          return bh.width > 0 && bh.height > 0 ? {
            left: bh.left,
            top: bh.top,
            width: bh.width,
            height: bh.height
          } : null
        }
        ensureFocus() {
          const hh = this.readFocusRect();
          if (hh || this.pointer) return hh;
          const {
            targets: bh,
            byElement: Bh
          } = this.getTargets();
          let xh = null,
            Vh = !1;
          if (this.lastRect) xh = Ob(Eh(this.lastRect), bh);
          else {
            var kh, Oh;
            const hh = ((hh, bh) => {
                const Bh = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return Bh ? Pb(hh.filter((hh => Bh.contains(hh.element))), bh) : null
              })(bh, (0, Dh.f)()),
              vh = bh.find((hh => null !== hh.idx && hh.idx === this.reopenSlotIdx)),
              Zh = document.querySelector(qb);
            Vh = null !== hh || void 0 !== vh, xh = null !== (kh = null !== (Oh = null !== hh && void 0 !== hh ? hh : vh) && void 0 !== Oh ? Oh : Zh && Bh.get(Zh)) && void 0 !== kh ? kh : nb(bh)
          }
          return this.setFocus(xh, Vh), this.lastRect
        }
        setFocus(hh) {
          let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          hh && (this.focused = hh.element, this.focusTarget = hh, this.panelMemory.set(hh.panel, hh.element), bh && hh.scrollContainer && ((hh, bh) => {
            const Bh = hh.getBoundingClientRect(),
              xh = (0, Qh.m)(bh),
              Vh = bh.scrollTop;
            return Bh.top < xh.top ? bh.scrollTop -= xh.top - Bh.top : Bh.bottom > xh.bottom && (bh.scrollTop += Bh.bottom - xh.bottom), bh.scrollTop !== Vh
          })(hh.element, hh.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Wh.g)().inventoryNavigation) {
              if (this.lastRect) {
                const hh = Eh(this.lastRect);
                this.pointer = {
                  x: hh.x,
                  y: hh.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const hh = this.lastRect ? Eh(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: hh.x,
            y: hh.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, sh.hide()
        }
        hoverAtPointer() {
          var hh;
          const bh = Rb(this.pointer, this.getTargets().targets);
          this.focusTarget = bh, (null === bh || void 0 === bh ? void 0 : bh.element) !== this.focused && (this.focused = null !== (hh = null === bh || void 0 === bh ? void 0 : bh.element) && void 0 !== hh ? hh : null, bh && (this.panelMemory.set(bh.panel, bh.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(hh, bh) {
          const Bh = this.focusTarget,
            xh = Bh && (0, Wh.g)().cursorMagnetism ? Eh(vb(Bh)) : null;
          this.pointer = Ch(this.pointer, {
            stick: hh.leftStick,
            moveDeadzone: (0, Wh.g)().moveDeadzone,
            dpad: bh,
            dtMs: hh.dtMs,
            cursorSpeedPercent: (0, Wh.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: xh
            }
          })
        }
        move(hh) {
          this.targets.revalidate();
          const bh = this.currentTarget();
          bh && this.setFocus(kb(bh, this.getTargets().targets, hh))
        }
        step(hh) {
          const bh = this.pointer;
          if (bh && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((hh, bh, Bh) => {
            var xh;
            const Vh = {
              key: "",
              rect: {
                left: hh.x,
                top: hh.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (xh = kb(Vh, bh, Bh)) && void 0 !== xh ? xh : Ob(hh, bh)
          })(bh, this.getTargets().targets, hh));
          this.move(hh)
        }
        isNavButton(hh) {
          return !Db.some((bh => (0, nh.j)(bh) === hh)) && !(hh === (0, nh.j)("inventory") && Gb())
        }
        handleNavigation(hh, bh) {
          const Bh = (0, Wh.g)().inventoryNavigation,
            xh = {
              x: 0,
              y: 0
            };
          let Vh = null;
          for (const Zh of Hh.x) {
            const kh = this.isNavButton(Zh) && hh.isHeld(Zh);
            kh && (xh.x += zb[Zh].x, xh.y += zb[Zh].y), this.dpadTimers.get(Zh).update(kh, bh) && "cursor" !== Bh && (Vh ??= Zh)
          }
          const kh = this.stickGate.update(hh.leftStick, (0, Wh.g)().moveDeadzone);
          if (Vh && (this.step(Vh), this.stickGate.lock()), "slot" !== Bh) {
            const bh = ((hh, bh, Bh, xh) => "hybrid" !== hh ? "cursor" === hh : !xh && (bh || Bh))(Bh, null !== this.pointer, kh, null !== Vh);
            return bh && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(hh, "cursor" === Bh ? xh : {
              x: 0,
              y: 0
            }))
          }
          const Oh = (0, Hh.h)(hh.leftStick, (0, Wh.g)().moveDeadzone),
            vh = this.stickRepeat.update(kh ? (0, Hh.eb)(Oh) : null, bh);
          vh && this.move(vh)
        }
        applyCategoryPlace() {
          const hh = this.placeAfterCategory;
          if (!hh) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const bh = Ob(Eh(hh.rect), this.getTargets().targets, (bh => bh.scrollGroup === hh.scrollGroup));
          this.setFocus(bh, !1)
        }
        applyFocusRequest() {
          const hh = (0, Dh.p)();
          hh && (this.targets.invalidate(), this.setFocus((0, Dh.e)(this.getTargets().targets, hh)))
        }
        handlePanels(hh) {
          var bh, Bh, xh;
          const Vh = hh.wasPressed((0, nh.j)("inventoryPanelPrevious")),
            kh = hh.wasPressed((0, nh.j)("inventoryPanelNext"));
          if (!Vh && !kh) return;
          const {
            targets: Oh
          } = this.getTargets(), vh = (Zh = ((hh, bh) => {
            const Bh = [];
            for (const Vh of hh) Vh.visible && !Bh.includes(Vh.panel) && Bh.push(Vh.panel);
            const xh = hh => {
              const xh = bh.indexOf(hh);
              return -1 === xh ? bh.length + Bh.indexOf(hh) : xh
            };
            return Bh.sort(((hh, bh) => xh(hh) - xh(bh)))
          })(Oh, fb), Rh = null !== (bh = null === (Bh = this.focusTarget) || void 0 === Bh ? void 0 : Bh.panel) && void 0 !== bh ? bh : null, oh = kh ? 1 : -1, 0 === Zh.length ? null : Zh[uh(null === Rh ? -1 : Zh.indexOf(Rh), Zh.length, oh)]);
          var Zh, Rh, oh;
          if (null === vh) return;
          const Wh = this.panelMemory.get(vh),
            Th = Oh.filter((hh => hh.panel === vh)),
            Hh = null !== (xh = Th.find((hh => hh.element === Wh && hh.visible))) && void 0 !== xh ? xh : Pb(Th, (0, Dh.f)());
          this.setFocus(Hh)
        }
        handlePaging(hh, bh) {
          const Bh = (0, nh.j)("menuPageUp"),
            xh = (0, nh.j)("menuPageDown"),
            Vh = this.pageUpTimer.update(hh.isHeld(Bh), bh),
            kh = this.pageDownTimer.update(hh.isHeld(xh), bh);
          if (!Vh && !kh) return;
          const Oh = kh ? 1 : -1;
          if (!hh.wasPressed(kh ? xh : Bh) && this.hasCategories) return;
          if ((hh => {
              const bh = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === bh.length) return !1;
              const Bh = bh.findIndex((hh => hh.classList.contains("Selected"))),
                xh = bh[uh(Bh, bh.length, hh)];
              return (0, gh.n)(xh, (0, gh.C)(xh)), !0
            })(Oh)) {
            var vh, Zh;
            this.targets.invalidate();
            const hh = null !== (vh = null === (Zh = this.focusTarget) || void 0 === Zh ? void 0 : Zh.scrollGroup) && void 0 !== vh ? vh : null,
              bh = this.readFocusRect();
            return void(this.placeAfterCategory = null !== hh && bh && !this.pointer ? {
              rect: bh,
              scrollGroup: hh
            } : null)
          }
          const {
            targets: Rh
          } = this.getTargets(), oh = this.currentTarget(), Wh = oh && Lb(oh) ? oh : Rh.find((hh => Lb(hh) && hh.visible));
          if (!Wh) return;
          const Th = ((hh, bh, Bh, xh) => {
            if (null === hh.scrollGroup) return null;
            const Vh = Eh(hh.rect),
              kh = Vh.x,
              Oh = Vh.y + ("Down" === Bh ? xh : -xh);
            let vh = null,
              Zh = 1 / 0;
            for (const Rh of bh) {
              if (Rh.scrollGroup !== hh.scrollGroup || Rh.key === hh.key) continue;
              const bh = Eh(Rh.rect);
              if ("Down" === Bh ? bh.y <= Vh.y : bh.y >= Vh.y) continue;
              const xh = Math.hypot(bh.x - kh, bh.y - Oh);
              xh < Zh && (vh = Rh, Zh = xh)
            }
            return vh
          })(Wh, Rh, Oh > 0 ? "Down" : "Up", Wh.scrollContainer.clientHeight);
          this.setFocus(null !== Th && void 0 !== Th ? Th : Wh)
        }
        handleScroll(hh) {
          var bh, Bh, xh, Vh, kh, Oh;
          if (!this.scroller.isScrolling(hh.rightStick)) return void this.scroller.reset();
          const {
            targets: vh
          } = this.getTargets(), Zh = this.pointer, Rh = !Zh && this.focusTarget && Lb(this.focusTarget) ? this.focusTarget.scrollContainer : null, nh = Zh && (null === (bh = vh.find((hh => hh.clip && Zb(hh.clip, Zh)))) || void 0 === bh ? void 0 : bh.scrollContainer), oh = null !== (Bh = null !== (xh = null !== (Vh = this.scroller.current()) && void 0 !== Vh ? Vh : nh) && void 0 !== xh ? xh : Rh) && void 0 !== Bh ? Bh : null === (kh = vh.find(Lb)) || void 0 === kh ? void 0 : kh.scrollContainer;
          if (!oh || !this.scroller.step(oh, hh.rightStick, hh.dtMs)) return;
          this.targets.scrolled(oh);
          const Wh = Zh || (null === (Oh = this.focusTarget) || void 0 === Oh ? void 0 : Oh.scrollContainer) !== oh ? null : this.readFocusRect();
          if (!Wh) return;
          const Th = (0, Qh.m)(oh),
            Hh = Eh(Wh);
          if (Hh.y < Th.top || Hh.y > Th.bottom) {
            const hh = this.focusTarget.scrollGroup,
              bh = Ob(Hh, this.getTargets().targets, (bh => bh.scrollGroup === hh));
            this.setFocus(bh, !1)
          }
        }
        focusContext(hh) {
          const {
            kind: bh,
            idx: Bh
          } = this.focused ? lb(this.focused) : {
            kind: null,
            idx: null
          }, xh = this.focused ? mb(this.focused) : null, Vh = xh ? (0, Fb.d)(xh) : null;
          return {
            kind: bh,
            idx: Bh,
            actionElement: xh,
            press: Vh,
            hasPress: null !== Vh,
            hasBack: !(null === Vh || void 0 === Vh || !Vh.back),
            holding: hh.isHolding(),
            slotHasItem: null !== Bh && hh.hasItemAt(Bh)
          }
        }
        handleButtons(hh, bh, Bh) {
          var xh, Vh;
          if (!this.activePress || hh.isHeld(this.activePress.button) && (xh = this.activePress.target, Vh = this.focused, null !== xh.recipe ? wb(Vh).recipe === xh.recipe : Vh === xh.element) || this.releasePress(), this.scrollStickClick.update(hh.rightStick, bh), !this.handleHotbarPick(hh, Bh)) {
            for (const [xh, Vh] of cb) {
              const kh = (0, nh.j)(Vh);
              if (!hh.wasPressed(kh) || "openButton" === xh && !Gb()) continue;
              if ("RS" === kh && !this.scrollStickClick.allowsClick(bh)) continue;
              const Oh = this.focusContext(Bh),
                vh = zh(xh, Oh);
              vh && this.runIntent(vh, Oh, kh, Bh)
            }
            this.handleDrop(hh, bh, Bh)
          }
        }
        handleHotbarPick(hh, bh) {
          const Bh = this.hotbarPick;
          if (!Bh) return !1;
          const xh = hh.wasPressed((0, nh.j)("inventoryPrimary")) || hh.wasPressed((0, nh.j)("inventoryHotbarSwap"));
          if (!xh && !hh.wasPressed((0, nh.j)("inventoryClose")) && !bh.isHolding()) return !(hh.wasPressed((0, nh.j)("inventory")) && Gb());
          const Vh = this.focusTarget;
          xh && "hotbar" === (null === Vh || void 0 === Vh ? void 0 : Vh.panel) && null !== Vh.idx && Vh.idx !== Bh.idx && (bh.swapWithHotbar(Vh.idx, Bh.idx), this.afterAction()), this.hotbarPick = null;
          const kh = Bh.element.isConnected ? this.getTargets().byElement.get(Bh.element) : void 0;
          return kh && this.setFocus(kh), !0
        }
        startHotbarPick(hh) {
          var bh;
          const {
            targets: Bh,
            byElement: xh
          } = this.getTargets(), Vh = document.querySelector(qb), kh = null !== (bh = Vh && xh.get(Vh)) && void 0 !== bh ? bh : Bh.find((hh => "hotbar" === hh.panel));
          kh && this.focused && (this.hotbarPick = {
            idx: hh,
            element: this.focused
          }, this.setFocus(kh))
        }
        focusKey() {
          return this.focused ? Ph(this.focused) : null
        }
        handleDrop(hh, bh, Bh) {
          const xh = (0, nh.j)("inventoryDrop");
          if (hh.wasPressed(xh)) {
            const hh = (Vh = this.focusContext(Bh)).holding ? {
              kind: "held"
            } : "slot" === Vh.kind && Vh.slotHasItem && null !== Vh.idx ? {
              kind: "slot",
              idx: Vh.idx
            } : null;
            return void(hh && (this.dropFrom(hh, !1, Bh), this.dropLatch.press(hh, this.focusKey(), bh, fh.e[(0, Wh.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var Vh;
          const kh = this.dropLatch.update(hh.isHeld(xh), this.focusKey(), bh);
          kh && ((hh, bh, Bh) => "held" === hh.kind ? bh : !bh && Bh(hh.idx))(kh, Bh.isHolding(), Bh.hasItemAt) && (this.dropFrom(kh, !0, Bh), this.afterAction())
        }
        dropFrom(hh, bh, Bh) {
          "held" === hh.kind ? Bh.dropHeld(bh, this.slotPoint()) : Bh.dropSlot(hh.idx, bh)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (hh => {
            const bh = Eh(hh);
            return {
              clientX: bh.x,
              clientY: bh.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(hh, bh, Bh, xh) {
          const Vh = bh.idx,
            kh = bh.actionElement;
          switch (kh && yb.has(hh) && (0, Xh.u)(kh), hh) {
            case "slotPrimary":
              xh.primary(Vh, this.slotPoint());
              break;
            case "slotSecondary":
              xh.secondary(Vh, this.slotPoint());
              break;
            case "slotQuickMove":
              xh.quickMove(Vh, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(Vh);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(bh.press, "pressPrimary" === hh ? "primary" : "secondary", Bh);
              break;
            case "click":
              (0, gh.n)(kh, (0, gh.C)(kh));
              break;
            case "openKeyboard":
              (0, gh.O)(kh) && (0, gh.K)(kh);
              break;
            case "pressBack":
              bh.press.back();
              break;
            case "cancel":
              xh.cancel();
              break;
            case "close":
              return this.releasePress(), void xh.close()
          }
          this.afterAction()
        }
        startPress(hh, bh, Bh) {
          this.releasePress(), hh.press(bh) && (this.activePress = {
            handlers: hh,
            button: Bh,
            target: wb(this.focused)
          })
        }
        releasePress() {
          var hh, bh, Bh;
          null === (hh = this.activePress) || void 0 === hh || null === (bh = (Bh = hh.handlers).release) || void 0 === bh || bh.call(Bh), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(hh) {
          ((hh, bh) => {
            var Bh, xh, Vh, kh, Oh, vh;
            return hh.showing === bh.showing && hh.kind === bh.kind && hh.holding === bh.holding && hh.slotHasItem === bh.slotHasItem && (null === (Bh = hh.pressHints) || void 0 === Bh ? void 0 : Bh.primary) === (null === (xh = bh.pressHints) || void 0 === xh ? void 0 : xh.primary) && (null === (Vh = hh.pressHints) || void 0 === Vh ? void 0 : Vh.secondary) === (null === (kh = bh.pressHints) || void 0 === kh ? void 0 : kh.secondary) && (null === (Oh = hh.pressHints) || void 0 === Oh ? void 0 : Oh.back) === (null === (vh = bh.pressHints) || void 0 === vh ? void 0 : vh.back) && hh.hasCategories === bh.hasCategories && hh.hasList === bh.hasList && hh.openButtonCloses === bh.openButtonCloses && hh.steppingSlots === bh.steppingSlots && hh.hotbarPicking === bh.hotbarPicking && hh.quickMoveToHotbar === bh.quickMoveToHotbar && hh.dropStackHold === bh.dropStackHold
          })(hh, this.state) || (this.state = hh, Rh.i.OW(db.g, hh))
        }
      },
      Ab = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Mb = Bh(13429),
      Eb = Bh(2236),
      ub = Bh(429),
      hB = Bh(2129),
      bB = Bh(1334),
      BB = Bh(1342),
      xB = Bh(2678),
      VB = Bh(4922),
      kB = Bh(4905),
      OB = Bh(12898);
    const vB = "[data-pad-secondary]",
      ZB = hh => hh instanceof HTMLElement && (0, jh.p)(hh) && !(0, jh.u)(hh),
      RB = hh => {
        const bh = hh.querySelector(vB);
        if (bh && ZB(bh)) return bh;
        for (const Vh of null !== (Bh = null === (xh = hh.parentElement) || void 0 === xh ? void 0 : xh.children) && void 0 !== Bh ? Bh : []) {
          var Bh, xh;
          if (Vh !== hh && Vh.matches(vB) && ZB(Vh)) return Vh
        }
        return null
      },
      nB = (hh, bh, Bh, xh) => Math.max(0, Math.max(hh, Bh) - Math.min(bh, xh)),
      oB = (hh, bh, Bh, xh) => Math.max(0, Math.min(bh, xh) - Math.max(hh, Bh)),
      WB = (hh, bh, Bh) => {
        const xh = (hh.left + hh.right) / 2,
          Vh = (hh.top + hh.bottom) / 2,
          kh = (bh.left + bh.right) / 2,
          Oh = (bh.top + bh.bottom) / 2;
        if ("Left" === Bh || "Right" === Bh) {
          const vh = "Right" === Bh ? 1 : -1;
          return {
            forwardGap: "Right" === Bh ? bh.left - hh.right : hh.left - bh.right,
            centreForward: (kh - xh) * vh,
            sidewaysGap: nB(hh.top, hh.bottom, bh.top, bh.bottom),
            sidewaysOverlap: oB(hh.top, hh.bottom, bh.top, bh.bottom),
            centreSideways: Math.abs(Oh - Vh),
            startSideways: Math.abs(bh.top - hh.top),
            fromSidewaysSize: hh.bottom - hh.top,
            toSidewaysSize: bh.bottom - bh.top,
            toLength: bh.right - bh.left
          }
        }
        const vh = "Down" === Bh ? 1 : -1;
        return {
          forwardGap: "Down" === Bh ? bh.top - hh.bottom : hh.top - bh.bottom,
          centreForward: (Oh - Vh) * vh,
          sidewaysGap: nB(hh.left, hh.right, bh.left, bh.right),
          sidewaysOverlap: oB(hh.left, hh.right, bh.left, bh.right),
          centreSideways: Math.abs(kh - xh),
          startSideways: Math.abs(bh.left - hh.left),
          fromSidewaysSize: hh.right - hh.left,
          toSidewaysSize: bh.right - bh.left,
          toLength: bh.bottom - bh.top
        }
      },
      TB = hh => hh.centreForward > .5 && hh.forwardGap >= -hh.toLength / 2,
      HB = hh => {
        const bh = hh.sidewaysOverlap > 0 ? 0 : 2 * hh.fromSidewaysSize,
          Bh = hh.fromSidewaysSize > 1.5 * hh.toSidewaysSize ? hh.startSideways : hh.centreSideways;
        return Math.max(0, hh.forwardGap) + 3 * hh.sidewaysGap + bh + .1 * Bh
      },
      tB = (hh, bh) => oB(hh.top, hh.bottom, bh.top, bh.bottom) > 0 || bh.bottom - bh.top > bh.right - bh.left,
      fB = (hh, bh, Bh, xh, Vh, kh) => {
        const Oh = Vh ? KB(hh, bh, Bh, Vh) : new Set,
          vh = wB(hh, bh, Bh, Oh);
        return vh < 0 && Oh.size > 0 && kh ? XB(hh, bh, Bh, kh) : xh && vh >= 0 ? mB(hh, bh, Bh, xh, vh, Oh) : vh
      },
      XB = (hh, bh, Bh, xh) => {
        const Vh = new Set,
          kh = wB(hh, bh, "Up", Vh) >= 0,
          Oh = wB(hh, bh, "Down", Vh) >= 0,
          vh = new Set;
        return bh.forEach(((bh, Bh) => {
          const Vh = bh.top + bh.bottom < hh.top + hh.bottom;
          xh[Bh] && !(Vh ? kh : Oh) || vh.add(Bh)
        })), wB(hh, bh, Bh, vh)
      },
      KB = (hh, bh, Bh, xh) => {
        const Vh = new Set;
        return "Left" !== Bh && "Right" !== Bh || bh.forEach(((bh, Bh) => {
          xh[Bh] && oB(hh.top, hh.bottom, bh.top, bh.bottom) <= 0 && Vh.add(Bh)
        })), Vh
      },
      mB = (hh, bh, Bh, xh, Vh, kh) => {
        const Oh = WB(hh, bh[Vh], Bh).forwardGap;
        let vh = Vh,
          Zh = xh[Vh],
          Rh = 1 / 0;
        return bh.forEach(((bh, nh) => {
          const oh = xh[nh];
          if (kh.has(nh) || oh < Zh || oh === Zh && vh === Vh) return;
          const Wh = WB(hh, bh, Bh);
          if (!TB(Wh) || Wh.forwardGap < 0 || Wh.forwardGap >= Oh) return;
          const Th = HB(Wh);
          (oh > Zh || Th < Rh) && (vh = nh, Zh = oh, Rh = Th)
        })), vh
      },
      wB = (hh, bh, Bh, xh) => {
        let Vh = -1,
          kh = 1 / 0;
        if (bh.forEach(((bh, Oh) => {
            const vh = ((hh, bh, Bh) => {
              const xh = WB(hh, bh, Bh);
              if (!TB(xh)) return null;
              const Vh = Math.max(0, xh.forwardGap);
              return xh.sidewaysOverlap <= 0 && xh.sidewaysGap > 2 * (Vh + 1) ? null : HB(xh)
            })(hh, bh, Bh);
            null !== vh && vh < kh && !xh.has(Oh) && (kh = vh, Vh = Oh)
          })), Vh < 0) return -1;
        const Oh = bh[Vh],
          vh = WB(hh, Oh, Bh).forwardGap;
        let Zh = vh,
          Rh = Vh;
        return bh.forEach(((bh, kh) => {
          if (kh === Vh || xh.has(kh) || !((hh, bh, Bh) => {
              const xh = "Left" === Bh || "Right" === Bh,
                Vh = xh ? oB(hh.top, hh.bottom, bh.top, bh.bottom) : oB(hh.left, hh.right, bh.left, bh.right),
                kh = xh ? Math.min(hh.bottom - hh.top, bh.bottom - bh.top) : Math.min(hh.right - hh.left, bh.right - bh.left);
              return Vh > 0 && Vh >= kh / 2
            })(bh, Oh, Bh)) return;
          const nh = WB(hh, bh, Bh);
          TB(nh) && nh.forwardGap + nh.toLength <= vh + 1 && nh.forwardGap < Zh && (Zh = nh.forwardGap, Rh = kh)
        })), Rh
      },
      lB = (hh, bh) => {
        let Bh = -1,
          xh = 1 / 0;
        return bh.forEach(((bh, Vh) => {
          const kh = Math.max(bh.left - hh.x, 0, hh.x - bh.right),
            Oh = Math.max(bh.top - hh.y, 0, hh.y - bh.bottom),
            vh = Math.hypot(kh, Oh);
          vh < xh && (xh = vh, Bh = Vh)
        })), Bh
      },
      CB = (hh, bh) => {
        const Bh = Math.min(hh.bottom - hh.top, bh.bottom - bh.top) / 2;
        return Math.abs(hh.top - bh.top) > Bh ? hh.top - bh.top : hh.left - bh.left
      },
      iB = hh => {
        let bh = -1;
        for (let Bh = 0; Bh < hh.length; Bh++)(bh < 0 || CB(hh[Bh], hh[bh]) < 0) && (bh = Bh);
        return bh
      };
    var YB = Bh(2249),
      QB = Bh(13432),
      LB = Bh(13438);
    const pB = hh => {
        if ("death" !== hh || "inGame" !== Zh.d.get("gameState") || "off" === (0, Wh.g)().quickChat || null === (0, YB.e)()) return !1;
        const bh = (0, nh.j)("chat");
        return bh !== (0, nh.j)("menuConfirm") && bh !== (0, nh.j)("menuBack")
      },
      dB = new QB.e;
    var IB = Bh(7139),
      JB = Bh(13446),
      SB = Bh(13452);
    const aB = hh => {
        let bh = null;
        for (const Bh of hh.querySelectorAll("[data-pad-tabs]"))(0, jh.p)(Bh) && (!bh || Number(Bh.dataset.padTabs) < Number(bh.dataset.padTabs)) && (bh = Bh);
        return bh
      },
      NB = (hh, bh, Bh, xh) => {
        hh.focusWhenFound((() => {
          const Vh = hh.pickInitial(bh);
          if (Vh && !Bh.has(Vh) && (null === xh || void 0 === xh || !xh.contains(Vh))) return Vh;
          const kh = ((hh, bh) => {
              const Bh = bh => hh.getEnabledCandidates(bh).filter((hh => !hh.closest("[data-pad-tabs]")));
              for (const xh of (0, jh.i)(bh)) {
                const hh = Bh(xh);
                if (hh.length > 0) return hh
              }
              return Bh(bh)
            })(hh, bh).filter((hh => !Bh.has(hh))),
            Oh = iB(kh.map((hh => hh.getBoundingClientRect())));
          return Oh >= 0 ? kh[Oh] : null
        }), 3e3)
      },
      gB = (hh, bh, Bh, xh) => {
        var Vh;
        const kh = ((hh, bh) => {
          if (0 === hh.length) return null;
          const Bh = hh.findIndex((hh => "true" === hh.dataset.padSelected));
          return Bh < 0 ? bh > 0 ? hh[0] : hh[hh.length - 1] : hh[(Bh + bh + hh.length) % hh.length]
        })([...Bh.querySelectorAll("[data-pad-tab]")].filter((hh => (0, jh.p)(hh) && !(0, jh.u)(hh))), xh);
        if (!kh) return;
        const Oh = null !== (Vh = null === hh || void 0 === hh ? void 0 : hh.getFocused()) && void 0 !== Vh ? Vh : null,
          vh = !(null === Oh || void 0 === Oh || !Oh.isConnected) && Bh.contains(Oh),
          Zh = hh && !vh ? new Set(hh.getEnabledCandidates(bh)) : null;
        (0, gh.e)(kh), hh && (Zh ? NB(hh, bh, Zh, Bh) : hh.setFocus(kh, {
          byUser: !0
        }))
      },
      FB = hh => {
        var bh;
        const Bh = (0, Qh.m)(null !== (bh = (0, Qh.i)(hh, "x")) && void 0 !== bh ? bh : hh),
          xh = (0, jh.g)(hh).filter((hh => !(0, jh.u)(hh))),
          Vh = xh.filter((hh => (0, Qh.q)(hh.getBoundingClientRect(), Bh)));
        return (Vh.length > 0 ? Vh : xh).sort(((hh, bh) => CB(hh.getBoundingClientRect(), bh.getBoundingClientRect())))
      },
      sB = (hh, bh, Bh) => {
        const xh = [...bh.querySelectorAll("[data-pad-row]")].filter(jh.p),
          Vh = hh.getFocused(),
          kh = Vh ? xh.findIndex((hh => hh.contains(Vh))) : -1;
        let Oh = 0,
          vh = Bh > 0 ? 0 : xh.length - 1;
        if (kh >= 0 && Vh) Oh = Math.max(0, FB(xh[kh]).indexOf(Vh)), vh = kh + Bh;
        else if (Vh) {
          const hh = Vh.getBoundingClientRect(),
            bh = xh.map((bh => {
              const xh = bh.getBoundingClientRect();
              return Bh > 0 ? xh.top >= hh.top : xh.bottom <= hh.bottom
            }));
          vh = Bh > 0 ? bh.indexOf(!0) : bh.lastIndexOf(!0)
        }
        for (let Zh = vh; Zh >= 0 && Zh < xh.length; Zh += Bh) {
          const bh = FB(xh[Zh]);
          if (bh.length > 0) return void hh.setFocus(bh[Math.min(Oh, bh.length - 1)], {
            byUser: !0
          })
        }
      },
      qB = (hh, bh, Bh) => {
        var xh, Vh;
        const kh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.getFocused()) && void 0 !== xh ? xh : null,
          Oh = null !== kh && void 0 !== kh && kh.closest("[data-pad-row]") ? "x" : "y",
          vh = null !== (Vh = kh ? (0, Qh.i)(kh, Oh, bh) : null) && void 0 !== Vh ? Vh : (0, Qh.f)(bh, Oh);
        if (!vh) return;
        const Zh = kh ? (0, gh.C)(kh) : null;
        if ((0, Qh.u)(vh, Oh, Bh * ("y" === Oh ? vh.clientHeight : vh.clientWidth) * .85), !hh || !Zh) return;
        const Rh = (0, Qh.m)(vh),
          nh = hh.getEnabledCandidates(bh).filter((hh => vh.contains(hh) && (0, Qh.q)(hh.getBoundingClientRect(), Rh))),
          oh = lB(Zh, nh.map((hh => hh.getBoundingClientRect())));
        oh >= 0 && hh.setFocus(nh[oh], {
          scroll: !1,
          byUser: !0
        })
      };
    let zB = null;
    const cB = (hh, bh) => {
        var Bh, xh;
        const Vh = bh.querySelector("[data-pad-friends-column]"),
          kh = hh.getFocused();
        if (!Vh || !kh || !Vh.contains(kh)) return !1;
        const Oh = hh.getEnabledCandidates(bh).filter((hh => !Vh.contains(hh))),
          vh = lB((0, gh.C)(kh), Oh.map((hh => hh.getBoundingClientRect()))),
          Zh = null === (Bh = zB) || void 0 === Bh ? void 0 : Bh.deref();
        return hh.setFocus(null !== Zh && void 0 !== Zh && Zh.isConnected ? Zh : null !== (xh = Oh[vh]) && void 0 !== xh ? xh : null, {
          byUser: !0
        }), !0
      },
      DB = hh => {
        const bh = (0, nh.j)(hh);
        return (0, Hh.A)(bh) || OB.A.some((hh => (0, nh.j)(hh) === bh)) ? null : bh
      },
      jB = (hh, bh) => {
        const Bh = DB(bh);
        return null !== Bh && hh.wasPressed(Bh)
      },
      eB = () => ((0, Mb.c)(), (0, SB.c)("padMenuShortcut")),
      GB = () => (0, VB.f)(Zh.d.get("gameState"), {
        lobbyLeaderboardInfo: xB.c.get("lobbyLeaderboardInfo"),
        lobbyManage: xB.c.get("lobbyManage")
      }),
      yB = hh => null !== hh.closest(".Dropdown-root") || null !== hh.querySelector(".Dropdown-root.is-open"),
      PB = hh => null !== (0, JB.e)() && "popup" !== hh.layer.kind && !aB(hh.root) && !yB(hh.root),
      rB = (0, th.e)(Hh.Y),
      UB = (0, th.e)(Hh.Y),
      AB = (hh, bh, Bh) => {
        if (((hh, bh) => {
            const Bh = (0, nh.j)("chat");
            return pB(bh) && hh.isHeld(Bh) ? "hold" === dB.update(hh.wasPressed(Bh), hh.isHeld(Bh), performance.now(), fh.e[(0, Wh.g)().tapHoldTime].wheelMs) && (oh.b.consumeButton(Bh), Rh.i.OW(LB.g), !0) : (dB.release(), !1)
          })(bh, Bh.layer.kind)) return !0;
        const xh = Bh.root;
        for (const [Oh, vh] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (bh.wasPressed((0, nh.j)(Oh))) {
            const bh = yB(xh) ? null : aB(xh);
            if (bh) gB(hh, xh, bh, vh);
            else if (PB(Bh)) {
              var Vh;
              const bh = hh ? new Set(hh.getEnabledCandidates(xh)) : null;
              null !== (Vh = (0, JB.e)()) && void 0 !== Vh && Vh(vh) && hh && bh && NB(hh, xh, bh, null)
            } else hh && sB(hh, xh, vh);
            return !0
          } for (const [Oh, vh, Zh] of [
            ["menuPageUp", -1, rB],
            ["menuPageDown", 1, UB]
          ]) {
          const Bh = (0, nh.j)(Oh);
          if (bh.wasPressed(Bh) && Zh.reset(), Zh.update(bh.isHeld(Bh), performance.now())) return qB(hh, xh, vh), !0
        }
        const kh = "popup" === Bh.layer.kind;
        if (jB(bh, "pause")) return kh || (0, hB.u)() && "menu" !== Bh.layer.kind || (0, IB.c)(eB()), !0;
        if (jB(bh, "leaderboard")) {
          if ("home" === Bh.layer.kind)(hh => {
            const bh = [...hh.querySelectorAll("[data-pad-notifications]")].find(jh.p);
            bh && (0, gh.e)(bh)
          })(xh);
          else if (!kh) {
            const bh = GB(),
              Bh = bh ? (0, kB.x)() : null,
              Vh = hh && bh && null === Bh && (0, BB.o)(bB.f.stack()) ? new Set(hh.getEnabledCandidates(xh)) : null;
            (0, hB.S)(eB(), bh, Bh), hh && Vh && NB(hh, xh, Vh, null)
          }
          return !0
        }
        return !1
      },
      MB = (hh, bh, Bh) => {
        if (AB(hh, bh, Bh)) return !0;
        const xh = "home" === Bh.layer.kind;
        if (bh.wasPressed((0, nh.j)("menuSecondary"))) {
          const bh = hh.getFocused(),
            Vh = bh ? RB(bh) : null;
          if (Vh) return (0, gh.e)(Vh), !0;
          if (xh) {
            const bh = Bh.root.querySelector("[data-pad-search] input");
            return bh && (0, jh.t)(bh, Bh.root) ? (hh.setFocus(bh, {
              byUser: !0
            }), (0, gh.e)(bh)) : Zh.d.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!xh || !jB(bh, "inventory")) && (((hh, bh) => {
          var Bh, xh;
          const Vh = bh.querySelector("[data-pad-friends-column]");
          if (!Vh || !(0, jh.p)(Vh)) return void(0, hB.R)((0, SB.c)("padMenuShortcut"), ub.o.SOCIAL);
          if (cB(hh, bh)) return;
          const kh = null !== (Bh = null === (xh = Vh.querySelector("[data-pad-friends-start]")) || void 0 === xh ? void 0 : xh.getBoundingClientRect().top) && void 0 !== Bh ? Bh : -1 / 0,
            Oh = hh.getEnabledCandidates(Vh),
            vh = Oh.filter((hh => hh.getBoundingClientRect().top >= kh)),
            Zh = vh.length > 0 ? vh : Oh,
            Rh = iB(Zh.map((hh => hh.getBoundingClientRect())));
          hh.setFocus(Rh >= 0 ? Zh[Rh] : null, {
            byUser: !0
          })
        })(hh, Bh.root), !0)
      },
      EB = hh => {
        var bh, Bh, xh;
        const Vh = (0, gh.D)(hh);
        if (null !== Vh) return Vh;
        const kh = (null !== (bh = null !== (Bh = null !== (xh = hh.getAttribute("aria-label")) && void 0 !== xh ? xh : hh.getAttribute("title")) && void 0 !== Bh ? Bh : hh.textContent) && void 0 !== bh ? bh : "").replace(/\s+/g, " ").trim();
        return kh ? `${hh.tagName}:${kh.slice(0,100)}` : null
      };
    class uB {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(hh) {
        const bh = this.history.indexOf(hh);
        if (bh >= 0) {
          for (const hh of this.history.splice(bh + 1)) this.remembered.delete(hh);
          return !0
        }
        return this.remembered.delete(hh), this.history.push(hh), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(hh) {
        this.remembered.delete(hh);
        const bh = this.history.indexOf(hh);
        bh >= 0 && this.history.splice(bh, 1)
      }
      remember(hh, bh, Bh, xh) {
        const Vh = EB(bh),
          kh = (0, gh.D)(bh),
          Oh = null !== kh && ((hh, bh) => {
            let Bh = 0;
            for (const xh of hh.querySelectorAll("[data-pad-key], [href]"))
              if ((xh.getAttribute("data-pad-key") === bh || xh.getAttribute("href") === bh) && (Bh++, Bh > 1)) return !0;
            return !1
          })(Bh, kh) ? Math.max(0, this.twins(xh(), kh).indexOf(bh)) : 0;
        this.remembered.set(hh, {
          element: new WeakRef(bh),
          identity: Vh,
          ordinal: Oh
        })
      }
      has(hh) {
        return this.remembered.has(hh)
      }
      recall(hh, bh) {
        var Bh, xh;
        const Vh = this.remembered.get(hh);
        if (!Vh) return null;
        const kh = Vh.element.deref();
        if (kh && bh.includes(kh)) return kh;
        if (null === Vh.identity) return null;
        const Oh = this.twins(bh, Vh.identity);
        return null !== (Bh = null !== (xh = Oh[Vh.ordinal]) && void 0 !== xh ? xh : Oh[0]) && void 0 !== Bh ? Bh : null
      }
      twins(hh, bh) {
        return hh.filter((hh => EB(hh) === bh))
      }
    }
    var hx = Bh(13460);
    const bx = () => {
        var hh, bh;
        return null !== (hh = null === (bh = (0, hx.f)()) || void 0 === bh ? void 0 : bh.root) && void 0 !== hh ? hh : null
      },
      Bx = hh => hh ? {
        ...hh,
        root: bx()
      } : null;
    let xx = null,
      Vx = null,
      kx = (0, Wh.g)().menuNavigation,
      Ox = null;
    const vx = new lh;
    let Zx = null;
    Rh.i.subscribe(Wh.e, (() => {
      const hh = (0, Wh.g)().menuNavigation;
      hh !== kx && (kx = hh, xx = null, Vx = null)
    }));
    const Rx = () => {
        var hh;
        return null !== (hh = xx) && void 0 !== hh ? hh : (0, Wh.g)().menuNavigation
      },
      nx = hh => {
        if (Hx()) {
          if (Ox = Bx(hh), "hybrid" === Rx()) return vx.lock(), void(Vx = Vx ? null : bx());
          xx = "focus" === Rx() ? "cursor" : "focus"
        }
      },
      ox = () => {
        const hh = Ox;
        return Ox = null, hh
      };
    let Wx = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const Tx = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Bh = Wx.root === hh,
          xh = Bh ? Wx.firstSeenMs : bh,
          Vh = Wx.has || bh - xh > 1e3;
        return (!Bh || !Vh || bh - Wx.atMs > 250) && (Wx = {
          root: hh,
          firstSeenMs: xh,
          atMs: bh,
          has: (0, jh.k)(hh)
        }), Wx.has
      },
      Hx = () => {
        const hh = bx();
        return null !== hh && Tx(hh)
      },
      tx = () => {
        const hh = (0, hx.f)();
        return Vx && (null === hh || void 0 === hh ? void 0 : hh.root) !== Vx && (Vx = null), (hh => {
          let {
            mode: bh,
            hasLayer: Bh,
            hasCandidates: xh,
            hybridCursorEngaged: Vh
          } = hh;
          return Bh ? "cursor" !== bh && xh() ? "hybrid" === bh && Vh ? "cursor" : "focus" : "cursor" : null
        })({
          mode: Rx(),
          hasLayer: null !== hh,
          hasCandidates: () => null !== hh && Tx(hh.root),
          hybridCursorEngaged: null !== Vx
        })
      },
      fx = () => "hybrid" === Rx() && Hx(),
      Xx = "pad-focused";
    var Kx = Bh(7510),
      mx = Bh(10945);
    const wx = "[data-pad-destructive]",
      lx = `${wx}, [data-pad-back]`,
      Cx = hh => ({
        rect: hh.getBoundingClientRect(),
        destructive: hh.matches(wx),
        closes: null !== hh.closest("[data-pad-close-button]"),
        unavailable: hh.matches("[data-pad-unavailable]")
      }),
      ix = hh => {
        let {
          destructive: bh,
          closes: Bh,
          unavailable: xh
        } = hh;
        return bh ? Bh ? 2 : 3 : xh ? 1 : 0
      },
      Yx = hh => {
        let bh = -1;
        for (let Bh = 0; Bh < hh.length; Bh++) {
          if (bh < 0) {
            bh = Bh;
            continue
          }
          const xh = hh[Bh],
            Vh = hh[bh];
          ix(xh) === ix(Vh) ? CB(xh.rect, Vh.rect) < 0 && (bh = Bh) : ix(xh) < ix(Vh) && (bh = Bh)
        }
        return bh
      },
      Qx = "[data-pad-tabs]",
      Lx = "[data-pad-tab]",
      px = (hh, bh) => {
        const Bh = hh.querySelector(`${Lx}[data-pad-selected='true']`);
        return Bh && bh.includes(Bh) ? Bh : null
      },
      dx = (hh, bh) => {
        for (let Bh = hh.parentElement; Bh && bh.contains(Bh); Bh = Bh.parentElement)
          for (const bh of Bh.querySelectorAll("[data-pad-tab-panel]"))
            if (!bh.contains(hh)) return bh;
        return null
      };
    class Ix {
      constructor() {
        this.contentReturn = null
      }
      redirect(hh, bh, Bh, xh) {
        var Vh, kh;
        const Oh = hh.closest(Qx),
          vh = bh.closest(Qx);
        var Zh;
        if (vh && vh !== Oh) return Oh || (this.contentReturn = new WeakRef(hh)), null !== (Zh = px(vh, Bh)) && void 0 !== Zh ? Zh : bh;
        const Rh = Oh && !vh ? dx(Oh, xh) : null;
        if (null === Rh || void 0 === Rh || !Rh.contains(bh)) return bh;
        const nh = null === (Vh = this.contentReturn) || void 0 === Vh ? void 0 : Vh.deref();
        return nh && Rh.contains(nh) && Bh.includes(nh) ? nh : null !== (kh = this.pickRegionStart(Rh, (0, Qh.i)(bh, "y", xh), Bh)) && void 0 !== kh ? kh : bh
      }
      findTabContent(hh, bh, Bh) {
        const xh = hh.closest(Qx);
        if (!xh || !hh.matches(Lx) || xh.contains(bh)) return null;
        const Vh = dx(xh, Bh);
        return null !== Vh && void 0 !== Vh && Vh.contains(bh) ? Vh : null
      }
      pickContentStart(hh, bh, Bh) {
        return this.contentReturn = null, this.pickRegionStart(hh, (0, Qh.i)(hh, "y", Bh), bh)
      }
      backToStrip(hh, bh, Bh) {
        if (hh.closest(Qx)) return null;
        const xh = aB(Bh);
        for (const kh of Bh.querySelectorAll(Qx)) {
          var Vh;
          if (Number(kh.dataset.padTabs) <= 1 || kh === xh) continue;
          const Oh = px(kh, bh);
          if (Oh && null !== (Vh = dx(kh, Bh)) && void 0 !== Vh && Vh.contains(hh)) return this.contentReturn = new WeakRef(hh), Oh
        }
        return null
      }
      pickRegionStart(hh, bh, Bh) {
        const xh = (0, Qh.m)(bh),
          Vh = hh => {
            const bh = Bh.filter((bh => hh.contains(bh) && !bh.closest(Qx) && (0, Qh.q)(bh.getBoundingClientRect(), xh))),
              Vh = Yx(bh.map(Cx));
            return Vh >= 0 ? bh[Vh] : null
          };
        for (const kh of (0, jh.i)(hh)) {
          const hh = Vh(kh);
          if (hh) return hh
        }
        for (const kh of hh.querySelectorAll(Qx)) {
          const hh = px(kh, Bh);
          if (hh) return hh
        }
        return Vh(hh)
      }
    }
    const Jx = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Sx = ".Dropdown-root.is-open > .Dropdown-menu",
      ax = "[data-pad-no-step-in]",
      Nx = "[data-pad-tabs]",
      gx = "[data-pad-press-area]",
      Fx = hh => {
        let bh = hh;
        for (let Bh = 0; bh && Bh <= 4; Bh++, bh = bh.parentElement) {
          const Bh = bh.querySelector(".CircleInfo");
          if (Bh) return bh === hh || bh.querySelectorAll(jh.d).length <= 1 ? Bh : null;
          if (bh !== hh && bh.querySelectorAll(jh.d).length > 1) return null
        }
        return null
      },
      sx = (hh, bh, Bh) => {
        (0, gh.o)(hh, bh, Bh);
        const xh = null !== hh && void 0 !== hh && hh.isConnected ? Fx(hh) : null,
          Vh = Fx(bh);
        xh !== Vh && (0, gh.o)(xh, Vh, Vh ? (0, gh.C)(Vh) : Bh, {
          leaveBelow: hh,
          enterBelow: bh
        })
      },
      qx = hh => hh.getBoundingClientRect(),
      zx = (hh, bh, Bh) => {
        const xh = new Set(Bh);
        for (let Vh = hh; Vh; Vh = Vh === bh ? null : Vh.parentElement)
          if (xh.has(Vh)) return Vh;
        return null
      },
      cx = (hh, bh) => !hh.root || hh.root === bh || bh.matches(Sx) && hh.root.contains(bh);
    const Dx = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new uB, this.tabStripNav = new Ix, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, th.e)(Hh.t), this.dpadRepeats = new Map(Hh.x.map((hh => [hh, (0, th.e)(Hh.y)]))), this.stickRepeat = new Hh.c((0, th.e)(Hh.bb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const hh = oh.b.register({
            name: "focus",
            isActive: () => (0, Th.h)() && "focus" === tx(),
            onFrame: hh => {
              this.onFrame(hh)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: hh => (0, oh.c)(hh) || hh === (0, nh.j)("menuConfirm") && (0, gh.J)((0, Th.b)())
          }),
          bh = (0, hx.g)((hh => {
            const bh = (0, hx.j)(hh);
            null === hh.memoryKey && this.memory.forget(bh), bh === this.layerKey && (this.layerKey = null)
          }));
        let Bh = -1 / 0;
        const xh = Oh.g.onFrame((hh => {
            (0, Th.h)() || hh.timestampMs - Bh < 100 || (Bh = hh.timestampMs, (0, hx.f)())
          })),
          Vh = hh => {
            hh.isTrusted && hh.target instanceof Element && Oh.g.getActivePad() && this.noteChosenStop(hh.target)
          };
        return document.addEventListener("click", Vh, !0), () => {
          hh(), bh(), xh(), document.removeEventListener("click", Vh, !0), this.deactivate()
        }
      }
      noteChosenStop(hh) {
        var bh, Bh;
        const xh = (0, hx.f)();
        if (!xh || !xh.root.contains(hh)) return;
        const Vh = null !== (bh = null === (Bh = hh.closest(".Dropdown-root")) || void 0 === Bh ? void 0 : Bh.querySelector(".Dropdown-control")) && void 0 !== bh ? bh : hh,
          kh = zx(Vh, xh.root, this.getEnabledCandidates(xh.root));
        if (!kh) return;
        const Oh = (0, hx.j)(xh.layer);
        Oh === this.layerKey && xh.root === this.layerRoot || this.beginLayer(xh, Oh), this.wasActive ? this.setFocus(kh, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = kh, this.lastFocusedCentre = (0, gh.C)(kh), this.rememberFocus(kh), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      notify() {
        for (const hh of this.listeners) hh()
      }
      deactivate() {
        var hh;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const hh of this.dpadRepeats.values()) hh.reset();
          this.stickRepeat.reset(), null !== (hh = this.focused) && void 0 !== hh && hh.isConnected && sx(this.focused, null, (0, gh.C)(this.focused)), this.notify()
        }
      }
      setFocus(hh) {
        var bh;
        let {
          scroll: Bh = !0,
          byUser: xh = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (xh && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), hh === this.focused) return;
        const Vh = null !== (bh = this.focused) && void 0 !== bh && bh.isConnected ? this.focused : null;
        if (this.focused = hh, hh) {
          Bh && (hh.classList.add(Xx), hh.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), xh && ((hh, bh) => {
            const Bh = bh.closest("[data-pad-friends-column]");
            Bh && hh && !Bh.contains(hh) && (zB = new WeakRef(hh))
          })(Vh, hh);
          const bh = (0, gh.C)(hh);
          this.lastFocusedCentre = bh, this.movedInLayer && this.rememberFocus(hh), sx(Vh, hh, bh), "false" === hh.getAttribute("aria-pressed") && hh.closest("[data-pad-select-on-focus]") && (0, gh.e)(hh)
        } else Vh && sx(Vh, null, (0, gh.C)(Vh));
        this.notify()
      }
      rememberFocus(hh) {
        const bh = this.layerRoot;
        this.layerKey && bh && this.memory.remember(this.layerKey, hh, bh, (() => this.getEnabledCandidates(bh)))
      }
      noteCursorActivation(hh) {
        const bh = (0, hx.f)();
        if (!bh || !bh.root.contains(hh)) return;
        const Bh = this.getEnabledCandidates(bh.root),
          xh = new Set(Bh);
        let Vh = hh;
        for (; Vh && !xh.has(Vh);) Vh = Vh === bh.root ? null : Vh.parentElement;
        if (!(Vh instanceof HTMLElement)) return;
        const kh = (0, hx.j)(bh.layer);
        this.memory.enter(kh), this.memory.remember(kh, Vh, bh.root, (() => Bh))
      }
      notePageEnteredByCursor(hh) {
        return this.memory.enter(hh)
      }
      recallStop(hh, bh) {
        return this.findRemembered(hh, bh)
      }
      focusWhenFound(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: hh,
          untilMs: performance.now() + bh,
          holdWhile: Bh
        }
      }
      getEnabledCandidates(hh) {
        return (0, jh.g)(hh).filter((hh => !(0, jh.u)(hh)))
      }
      onFrame(hh) {
        var bh;
        const Bh = (0, hx.f)();
        if (!Bh) return;
        const xh = null !== (bh = this.findOpenDropdown(Bh)) && void 0 !== bh ? bh : Bh,
          Vh = performance.now(),
          kh = (0, hx.j)(xh.layer);
        if (kh !== this.layerKey || xh.root !== this.layerRoot) {
          const bh = this.focused;
          if (null !== this.layerKey && xh.root === this.layerRoot && bh && (0, jh.t)(bh, xh.root)) this.continueLayer(kh, bh), this.wasActive || this.resume(xh.root, Vh);
          else {
            const bh = !this.wasActive && !hh.wokeDevice,
              Oh = "death" === this.layerKind || bh,
              vh = this.enterLayer(xh, kh);
            "popup" !== xh.layer.kind || xh !== Bh || vh ? "menu" === xh.layer.kind && Oh && "inGame" === Zh.d.get("gameState") && !(0, Mb.g)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Vh + Kx.d) : (this.pressGuardExtends = bh, this.pressGuardUntilMs = Vh + (bh ? Kx.d : Oh ? 500 : 250))
          }
        } else this.wasActive || this.resume(xh.root, Vh);
        if (this.layerKind = xh.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), hh.wokeDevice && this.focusPointedStop(xh.root), this.validateFocus(xh, Vh), Vh < this.pressGuardUntilMs && this.pressGuardExtends && (hh.wasPressed((0, nh.j)("menuConfirm")) || hh.wasPressed((0, nh.j)("menuBack"))) && (this.pressGuardUntilMs = Vh + Kx.d), Vh >= this.pressGuardUntilMs && this.handleButtons(hh, xh)) return;
        const Oh = "hybrid" === Rx();
        if (Oh && (hh => {
            const bh = bx();
            return bh !== Zx && (Zx = bh, vx.lock()), vx.update(hh, (0, Wh.g)().moveDeadzone)
          })(hh.leftStick)) return vh = this.getHandoff(), Ox = Bx(vh), Vx = bx(), void oh.b.handOffHeldInput();
        var vh;
        this.handleDirections(hh, xh, Vh, !Oh), this.handleScroll(hh, xh)
      }
      findOpenDropdown(hh) {
        const bh = hh.root.querySelector(Sx);
        if (!bh || !(0, jh.p)(bh)) return null;
        let Bh = this.dropdownLayers.get(bh);
        return Bh || (this.dropdownLayerCounter++, Bh = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: hh.layer.kind,
          getRoot: () => bh,
          close: () => {
            (0, gh.m)(bh)
          },
          memoryKey: null
        }, this.dropdownLayers.set(bh, Bh)), {
          layer: Bh,
          root: bh,
          order: hh.order
        }
      }
      focusPointedStop(hh) {
        const bh = (0, Th.b)(),
          Bh = bh ? document.elementFromPoint(bh.x, bh.y) : null;
        if (!Bh || !hh.contains(Bh)) return;
        const xh = zx(Bh, hh, this.getEnabledCandidates(hh));
        xh && this.setFocus(xh, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(hh, bh) {
        const Bh = this.beginLayer(hh, bh),
          xh = ox();
        return xh && cx(xh, hh.root) ? (this.takeOver(hh.root, xh, this.enteredLayerAtMs), Bh) : (this.restoreLayerFocus(hh.root, Bh), Bh)
      }
      beginLayer(hh, bh) {
        return this.layerKey = bh, this.layerRoot = hh.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(bh)
      }
      restoreLayerFocus(hh, bh) {
        const Bh = bh && this.layerKey ? this.findRemembered(hh, this.layerKey) : null;
        this.restoredFromMemory = null !== Bh, this.setFocus(null !== Bh && void 0 !== Bh ? Bh : this.pickInitial(hh, {
          waitForContent: !0
        }))
      }
      continueLayer(hh, bh) {
        this.layerKey = hh;
        const Bh = this.memory.enter(hh);
        this.restoreOnFocusLoss = Bh, this.movedInLayer && !Bh && this.rememberFocus(bh)
      }
      resume(hh, bh) {
        var Bh;
        const xh = ox();
        xh && cx(xh, hh) ? this.takeOver(hh, xh, bh) : null !== (Bh = this.focused) && void 0 !== Bh && Bh.isConnected && sx(null, this.focused, (0, gh.C)(this.focused))
      }
      pickPreferred(hh) {
        var bh;
        return null !== (bh = this.layerKey ? this.findRemembered(hh, this.layerKey) : null) && void 0 !== bh ? bh : this.pickInitial(hh, {
          waitForContent: !0
        })
      }
      findRemembered(hh, bh) {
        return this.memory.has(bh) ? this.memory.recall(bh, this.getEnabledCandidates(hh)) : null
      }
      getHandoff() {
        var hh, bh, Bh;
        const xh = null !== (hh = this.focused) && void 0 !== hh && hh.isConnected ? this.focused : null,
          Vh = null !== (bh = this.layerRoot) && void 0 !== bh && bh.isConnected ? this.layerRoot : null;
        return {
          point: xh ? (0, gh.C)(xh) : null !== (Bh = this.lastFocusedCentre) && void 0 !== Bh ? Bh : this.getLayerStartPoint(Vh),
          element: xh,
          direction: null
        }
      }
      getLayerStartPoint(hh) {
        if (!hh) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const bh = this.pickInitial(hh, {
          includeDisabled: !0
        });
        return (0, gh.C)(null !== bh && void 0 !== bh ? bh : hh)
      }
      takeOver(hh, bh, Bh) {
        const {
          element: xh,
          direction: Vh,
          point: kh
        } = bh, Oh = xh instanceof HTMLElement && (0, jh.t)(xh, hh) ? xh : null;
        if (!Vh) {
          const bh = this.focused;
          return Oh ? this.setFocus(Oh, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(hh, kh), void(this.focused && this.focused === bh && this.focused.isConnected && sx(null, this.focused, (0, gh.C)(this.focused)))
        }
        if (this.dpadRepeats.get(Vh).update(!0, Bh), Oh) return this.setFocus(Oh, {
          scroll: !1,
          byUser: !0
        }), void this.move(hh, Vh, Bh, !0);
        const vh = this.getEnabledCandidates(hh),
          Zh = vh.map(qx),
          Rh = fB(new DOMRect(kh.x, kh.y, 0, 0), Zh, Vh),
          nh = Rh >= 0 ? Rh : lB(kh, Zh);
        this.setFocus(nh >= 0 ? vh[nh] : this.pickInitial(hh), {
          byUser: !0
        })
      }
      focusNearest(hh, bh) {
        const Bh = this.getEnabledCandidates(hh),
          xh = lB(bh, Bh.map(qx));
        this.setFocus(xh >= 0 ? Bh[xh] : this.pickInitial(hh), {
          byUser: !0
        })
      }
      pickDefault(hh) {
        let {
          includeDisabled: bh = !1,
          exclude: Bh = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xh = [...hh.querySelectorAll(Jx)].filter((xh => (null === Bh || void 0 === Bh || !Bh.has(xh)) && (bh ? (0, jh.x)(xh, hh) : (0, jh.t)(xh, hh)))),
          Vh = Yx(xh.map(Cx));
        return Vh >= 0 ? xh[Vh] : null
      }
      pickNewAreaStart(hh, bh) {
        const Bh = [...hh.querySelectorAll(gx)].filter(jh.p);
        for (const xh of [...(0, jh.i)(hh), ...Bh]) {
          if (bh.has(xh)) continue;
          const hh = this.getEnabledCandidates(xh),
            Bh = Yx(hh.map(Cx));
          if (Bh >= 0) return hh[Bh]
        }
        return null
      }
      pickInitial(hh) {
        let {
          includeDisabled: bh = !1,
          waitForContent: Bh = !1,
          enteredAtMs: xh = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Vh = this.pickDefault(hh, {
          includeDisabled: bh
        });
        if (Vh) return Vh;
        const kh = hh => bh ? (0, jh.g)(hh) : this.getEnabledCandidates(hh);
        let Oh = [];
        for (const Wh of (0, jh.i)(hh))
          if (Oh = kh(Wh), Oh.length > 0) break;
        if (0 === Oh.length) {
          if (Bh && performance.now() - xh < 1e4 && (0, jh.n)(hh)) return null;
          Oh = kh(hh)
        }
        const vh = Oh.map(qx),
          Zh = (0, Qh.m)(null),
          Rh = Oh.filter(((hh, bh) => (0, Qh.q)(vh[bh], Zh))),
          nh = Rh.length > 0 ? Rh : Oh,
          oh = Yx(nh.map(Cx));
        return oh >= 0 ? nh[oh] : null
      }
      validateFocus(hh, bh) {
        if (this.pendingFocus) {
          var Bh, xh;
          const Vh = this.pendingFocus.find();
          if (Vh && (0, jh.t)(Vh, hh.root)) return this.pendingFocus = null, void this.setFocus(Vh, {
            byUser: !0
          });
          bh > this.pendingFocus.untilMs && (null === (Bh = (xh = this.pendingFocus).holdWhile) || void 0 === Bh || !Bh.call(xh)) && (this.pendingFocus = null)
        }
        const Vh = this.focused,
          kh = !!Vh && (0, jh.t)(Vh, hh.root);
        if (!(!kh && Vh && Vh === this.lastActivated && bh - this.lastActivatedAtMs < 5e3 && hh.root.contains(Vh) && (0, jh.p)(Vh) && (0, jh.u)(Vh))) {
          if (!kh && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = bh, void this.restoreLayerFocus(hh.root, !0);
          if ((!kh || !this.movedInLayer && !this.scrolledInLayer) && !(bh - this.lastRefocusCheckMs < (kh ? 200 : 50)))
            if (this.lastRefocusCheckMs = bh, kh) {
              const Bh = bh - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(hh.root) : null,
                xh = null !== Bh && void 0 !== Bh ? Bh : this.restoredFromMemory ? null : this.pickDefault(hh.root);
              xh && xh !== Vh && this.setFocus(xh)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const bh = this.pendingFocus;
                return this.focusNearest(hh.root, this.lastFocusedCentre), void(this.pendingFocus = bh)
              }
              this.setFocus(this.pickPreferred(hh.root))
            }
        }
      }
      handleButtons(hh, bh) {
        if (hh.wasPressed((0, nh.j)("menuToggleCursor"))) return nx(this.getHandoff()), !0;
        if (hh.wasPressed((0, nh.j)("menuBack"))) {
          const hh = (0, gh.m)(bh.root);
          return hh ? this.setFocus(hh, {
            byUser: !0
          }) : cB(this, bh.root) || ((0, gh.f)(bh.root) ? this.returnToOpener(bh.root) : this.backToStrip(bh.root) || (0, hx.e)()), !0
        }
        const Bh = (0, nh.j)("menuConfirm");
        var xh, Vh, kh;
        hh.wasPressed(Bh) && (this.confirmPressedOn = null !== (xh = this.focused) && void 0 !== xh && xh.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Vh = null === (kh = this.focused) || void 0 === kh ? void 0 : kh.getAttribute("data-pad-repeat")) && void 0 !== Vh ? Vh : null, this.confirmRepeated = hh.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (hh.wasReleased(Bh)) {
          const hh = this.confirmPressedOn;
          if (this.confirmPressedOn = null, hh && !this.confirmRepeated && hh === this.focused && hh.isConnected && !(0, jh.u)(hh)) {
            const Bh = hh.matches("[data-pad-tab]") ? hh.closest(Nx) : null;
            Bh ? this.enterTab(hh, Bh, bh.root, performance.now()) : this.activate(hh)
          }
          return !0
        }
        return this.repeatConfirm(hh, Bh), MB(this, hh, bh)
      }
      repeatConfirm(hh, bh) {
        const Bh = this.confirmPressedOn;
        Bh && null !== this.confirmRepeatKey && hh.isHeld(bh) && (Bh === this.focused && Bh.isConnected && !(0, jh.u)(Bh) && Bh.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Bh.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, (0, Eb.f)((() => {
          this.activate(Bh)
        }))) : this.confirmRepeatKey = null)
      }
      backToStrip(hh) {
        const bh = this.focused;
        if (!(0, Wh.g)().menuBackToCategories) return !1;
        const Bh = null !== bh && void 0 !== bh && bh.isConnected ? this.tabStripNav.backToStrip(bh, this.getEnabledCandidates(hh), hh) : null;
        return Bh && this.setFocus(Bh, {
          byUser: !0
        }), null !== Bh
      }
      returnToOpener(hh) {
        const bh = this.lastActivatedKey;
        bh && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var Bh;
          return null !== (Bh = this.getEnabledCandidates(hh).find((hh => (0, gh.D)(hh) === bh))) && void 0 !== Bh ? Bh : null
        })))
      }
      activate(hh) {
        var bh;
        if ((0, mx.b)(hh) || (0, gh.G)(hh)) return;
        this.lastActivatedKey = null !== (bh = (0, gh.D)(hh)) && void 0 !== bh ? bh : this.lastActivatedKey, this.lastActivated = hh, this.lastActivatedAtMs = performance.now(), this.rememberFocus(hh);
        const Bh = this.layerRoot;
        if (Bh) {
          const bh = new Set(Bh.querySelectorAll(Jx)),
            xh = new Set(Bh.querySelectorAll(`[data-pad-initial-area], ${gx}`)),
            Vh = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var Vh;
            return (0, jh.t)(hh, Bh) ? null : null !== (Vh = this.pickDefault(Bh, {
              exclude: bh
            })) && void 0 !== Vh ? Vh : this.pickNewAreaStart(Bh, xh)
          }), 5e3, (() => hh.isConnected && (0, jh.u)(hh) && performance.now() - Vh < 6e4))
        }(0, gh.e)(hh), (0, gh.i)(hh)
      }
      handleDirections(hh, bh, Bh, xh) {
        const Vh = pB(bh.layer.kind) ? (0, nh.j)("chat") : null;
        for (const vh of Hh.x) {
          this.dpadRepeats.get(vh).update(hh.isHeld(vh), Bh) && (vh !== Vh || hh.wasPressed(vh)) && this.move(bh.root, vh, Bh, !0)
        }
        const kh = xh ? (0, Hh.h)(hh.leftStick, (0, Wh.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Oh = this.stickRepeat.update((0, Hh.eb)(kh), Bh);
        if (Oh && this.move(bh.root, Oh, Bh, !0), this.retryMove && Bh >= this.retryMove.atMs) {
          const {
            direction: hh
          } = this.retryMove;
          this.retryMove = null, this.move(bh.root, hh, Bh, !1)
        }
      }
      move(hh, bh, Bh, xh) {
        var Vh;
        let kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (Vh = this.tabOpenWait) || void 0 === Vh ? void 0 : Vh.wait) && bh === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Oh = this.focused;
        if (!Oh || !Oh.isConnected) {
          const bh = this.pickInitial(hh);
          return void(bh && this.setFocus(bh, {
            byUser: !0
          }))
        }
        const vh = "Left" === bh || "Right" === bh,
          Zh = vh ? (0, mx.b)(Oh) : null;
        if (Zh) return void Zh.adjust("Left" === bh ? -1 : 1);
        const Rh = hh => null !== hh.closest("[data-pad-friends-column]"),
          nh = Rh(Oh),
          oh = qx(Oh),
          Wh = vh || Oh.closest(Nx) ? null : (hh => {
            const bh = new Map;
            return Bh => {
              const xh = Bh.closest(Nx);
              if (!xh) return !1;
              let Vh = bh.get(xh);
              if (void 0 === Vh) {
                const Bh = qx(xh);
                Vh = tB(hh, Bh) && (Bh.right <= hh.left || Bh.left >= hh.right), bh.set(xh, Vh)
              }
              return Vh
            }
          })(oh),
          Th = null !== Oh.closest(ax),
          Hh = this.getEnabledCandidates(hh).filter((hh => hh !== Oh && (vh || Rh(hh) === nh) && !(null !== Wh && void 0 !== Wh && Wh(hh)) && (Th || !hh.closest(ax)))),
          th = Hh.map(qx),
          fh = (0, Qh.i)(Oh, "y", hh),
          Xh = (0, Qh.m)(fh);
        if (!kh && !(0, Qh.q)(oh, Xh)) {
          const hh = Hh.filter(((hh, bh) => (0, Qh.q)(th[bh], Xh)));
          if (hh.length > 0) {
            const bh = {
              x: Xh.left + Xh.width / 2,
              y: Xh.top + Xh.height / 2
            };
            return void this.setFocus(hh[lB(bh, hh.map(qx))], {
              byUser: !0
            })
          }
        }
        const Kh = vh ? ((hh, bh, Bh) => {
            const xh = qx(hh),
              Vh = hh.closest(Nx),
              kh = Vh ? qx(Vh) : null;
            return bh.map(((bh, Oh) => {
              const vh = Bh[Oh];
              if (vh.bottom > xh.top && vh.top < xh.bottom) return !0;
              const Zh = bh.closest(Nx);
              if (Vh && kh) return Zh !== Vh && (null !== Zh || vh.bottom <= kh.top || vh.top >= kh.bottom);
              if (Zh) return !tB(xh, qx(Zh));
              let Rh = hh;
              for (let Bh = hh.parentElement; Bh && !Bh.contains(bh); Bh = Bh.parentElement) Rh = Bh;
              const nh = qx(Rh);
              return vh.right > nh.left && vh.left < nh.right
            }))
          })(Oh, Hh, th) : void 0,
          mh = vh && !Oh.closest(Nx) ? (hh => hh.map((hh => !hh.closest(lx))))(Hh) : void 0,
          wh = ((hh, bh) => {
            const Bh = [];
            for (let Vh = hh; Vh; Vh = Vh.parentElement) Bh.push(Vh);
            const xh = new Map;
            return Bh.forEach(((hh, bh) => {
              xh.set(hh, Bh.length - 1 - bh)
            })), bh.map((hh => {
              for (let bh = hh; bh; bh = bh.parentElement) {
                const hh = xh.get(bh);
                if (void 0 !== hh) return hh
              }
              return -1
            }))
          })(Oh, Hh),
          lh = vh ? "x" : "y",
          Ch = (0, Qh.i)(Oh, lh, hh);
        let ih = fB(oh, th, bh, wh, Kh, mh);
        if (ih >= 0 && Ch && !Ch.contains(Hh[ih])) {
          const hh = Hh.flatMap(((hh, bh) => Ch.contains(hh) ? [bh] : [])),
            Bh = bh => bh && hh.map((hh => bh[hh])),
            xh = fB(oh, hh.map((hh => th[hh])), bh, hh.map((hh => wh[hh])), Bh(Kh), Bh(mh));
          ih = xh >= 0 ? hh[xh] : ih
        }
        if (ih >= 0) return void this.moveTo(Oh, Hh[ih], Hh, hh, bh, kh);
        if (!xh) return;
        const Yh = "Right" === bh || "Down" === bh ? 1 : -1;
        if (Ch && (0, Qh.b)(Ch, lh, Yh)) {
          const hh = "y" === lh ? Ch.clientHeight : Ch.clientWidth;
          (0, Qh.u)(Ch, lh, Yh * hh * .5), this.retryMove = {
            direction: bh,
            atMs: Bh + 80
          }
        }
      }
      moveTo(hh, bh, Bh, xh, Vh, kh) {
        const Oh = this.tabStripNav.findTabContent(hh, bh, xh);
        Oh && "true" !== hh.dataset.padSelected ? this.openTab(hh, Oh, xh, Vh) : kh && !Oh || this.setFocus(this.tabStripNav.redirect(hh, bh, Bh, xh), {
          byUser: !0
        })
      }
      openTab(hh, bh, Bh, xh) {
        (0, gh.e)(hh), this.focusWhenFound((() => "true" !== hh.dataset.padSelected ? null : this.tabStripNav.pickContentStart(bh, this.getEnabledCandidates(Bh), Bh)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: xh
        }
      }
      enterTab(hh, bh, Bh, xh) {
        this.move(Bh, (hh => {
          const bh = [...hh.querySelectorAll(Lx)].filter((bh => bh.closest(Qx) === hh));
          if (bh.length >= 2) {
            const hh = bh[0].getBoundingClientRect(),
              Bh = bh[1].getBoundingClientRect();
            return Math.abs(Bh.top - hh.top) > Math.abs(Bh.left - hh.left) ? "Right" : "Down"
          }
          const Bh = hh.getBoundingClientRect();
          return Bh.height > Bh.width ? "Right" : "Down"
        })(bh), xh, !1, !0), this.focused !== hh || this.pendingFocus || this.activate(hh)
      }
      handleScroll(hh, bh) {
        const Bh = (0, Hh.h)(hh.rightStick, .2);
        if (0 === Bh.x && 0 === Bh.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const xh = hh.dtMs / 1e3;
        for (const kh of ["x", "y"]) {
          var Vh;
          const hh = Bh[kh];
          if (0 === hh) continue;
          const Oh = null !== (Vh = (0, Qh.i)(this.focused, kh, bh.root)) && void 0 !== Vh ? Vh : (0, Qh.f)(bh.root, kh);
          if (!Oh) continue;
          const vh = Math.sign(hh) * hh * hh * 1500 * xh + this.scrollRemainder[kh],
            Zh = Math.trunc(vh);
          this.scrollRemainder[kh] = vh - Zh, 0 !== Zh && ((0, Qh.u)(Oh, kh, Zh), this.scrolledInLayer = !0)
        }
      }
    };
    var jx = Bh(12927);
    var ex = Bh(13467),
      Gx = Bh(13471);
    const yx = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Px = {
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
          ...yx,
          minIntervalMs: 1e3
        },
        preview: {
          ...yx,
          minIntervalMs: 0
        }
      };
    const rx = new class {
        constructor(hh) {
          this.deps = hh, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = hh => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", hh))
          }
        }
        play(hh, bh) {
          const Bh = Px[hh];
          if (!this.deps.isVibrationOn() || Bh.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const xh = this.lastPlayedMs[hh];
          if (void 0 !== xh && bh - xh < Bh.minIntervalMs) return !1;
          const Vh = this.deps.getActuator();
          if (!Vh) return !1;
          this.lastPlayedMs[hh] = bh;
          const {
            duration: kh,
            strongMagnitude: Oh,
            weakMagnitude: vh
          } = Bh;
          try {
            Vh.playEffect("dual-rumble", {
              duration: kh,
              strongMagnitude: Oh,
              weakMagnitude: vh
            }).catch(this.logFailure)
          } catch (Zh) {
            this.logFailure(Zh)
          }
          return !0
        }
      }({
        getActuator: () => (hh => {
          const bh = null === hh || void 0 === hh ? void 0 : hh.vibrationActuator;
          return "function" === typeof(null === bh || void 0 === bh ? void 0 : bh.playEffect) ? bh : null
        })(Oh.g.getActiveGamepad()),
        isVibrationOn: () => (0, Wh.g)().vibration,
        isPadInUse: Th.h
      }),
      Ux = hh => {
        rx.play(hh, performance.now())
      };
    var Ax = Bh(12936),
      Mx = Bh(6229),
      Ex = Bh(757),
      ux = Bh(34),
      hV = Bh(1189);
    class bV {
      constructor(hh) {
        this.deps = hh
      }
      check() {
        let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const bh = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!bh) return "skipped";
        const Bh = hh ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === Bh || this.deps.readReportedVisitId() === Bh ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Bh), this.deps.report(bh, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const BV = "controllerUsageReportedVisit";
    var xV = Bh(1804),
      VV = Bh(2374),
      kV = Bh(1910),
      OV = Bh(1514);
    const vV = hh => ({
        translationKey: `controller:${hh}`
      }),
      ZV = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: vV("padButtonView"),
        Menu: vV("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: vV("padButtonDpadUp"),
        Down: vV("padButtonDpadDown"),
        Left: vV("padButtonDpadLeft"),
        Right: vV("padButtonDpadRight"),
        Home: vV("padButtonHome"),
        LeftStick: vV("padButtonLeftStick"),
        RightStick: vV("padButtonRightStick")
      },
      RV = {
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
          View: vV("padButtonCreate"),
          Menu: vV("padButtonOptions")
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
      nV = (hh, bh) => {
        var Bh;
        const xh = null !== (Bh = RV[hh][bh]) && void 0 !== Bh ? Bh : ZV[bh];
        return "string" === typeof xh ? xh : (0, Vh.w)(OV.f.get().getCurrentLanguageCode(), xh.translationKey)
      },
      oV = hh => {
        let {
          glyph: bh,
          family: Bh,
          className: xh
        } = hh;
        const Vh = (0, Th.w)(),
          kh = null !== Bh && void 0 !== Bh ? Bh : Vh,
          Oh = (0, Ax.f)(kh, bh);
        return (0, Ih.jsx)("span", {
          className: dh()("ControllerGlyph", xh),
          role: "img",
          "aria-label": nV(kh, bh),
          style: {
            "--pad-glyph-mask": `url(${Oh})`,
            "--pad-glyph-aspect": (0, Ax.e)(kh, bh)
          }
        })
      };
    var WV = Bh(2601);
    const TV = hh => {
      let {
        action: bh
      } = hh;
      const {
        t: Bh
      } = (0, Vh.D)();
      switch (bh.kind) {
        case "reload":
          return (0, Ih.jsx)("span", {
            children: Bh("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, Ih.jsx)(WV.c, {
            text: bh.description ? [{
              icon: bh.icon
            }, ` ${bh.description}`] : [{
              icon: bh.icon
            }]
          });
        case "touchButton":
          return (0, Ih.jsx)(WV.c, {
            text: bh.label
          })
      }
    };
    var HV = Bh(13476);
    const tV = hh => {
      let {
        hold: bh
      } = hh;
      return (0, Ih.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${bh.holdMs}ms`
        },
        children: (0, Ih.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, bh.id)
    };
    var fV = Bh(13490),
      XV = Bh(13492),
      KV = Bh(13496),
      mV = Bh(13487);
    const wV = () => {
        const {
          gameState: hh
        } = (0, Zh.m)(["gameState"]), bh = (0, Th.u)(), [xh, Vh] = (0, Lh.useState)(!1), [kh, Oh] = (0, Lh.useState)(!1);
        return (0, Lh.useEffect)((() => {
          "inGame" === hh && Vh(!0)
        }), [hh]), (0, Lh.useEffect)((() => {
          if (!xh) return;
          let hh = null,
            bh = !1;
          return Promise.all([Bh.e(102), Bh.e(122), Bh.e(347), Bh.e(348), Bh.e(111), Bh.e(124), Bh.e(331)]).then((() => Bh(44379))).then((hh => hh.startWasmPadGameplay)).then((Bh => {
            bh || (hh = Bh())
          })).catch((hh => {
            console.error("Pad gameplay failed to load", hh), bh || Oh(!0)
          })), () => {
            var Bh;
            bh = !0, null === (Bh = hh) || void 0 === Bh || Bh()
          }
        }), [xh]), (0, Lh.useEffect)((() => {
          kh && bh && (Oh(!1), xV.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((hh => {
            !0 === hh && (0, VV.reloadBloxd)()
          })))
        }), [kh, bh]), (0, Ih.jsxs)(Ih.Fragment, {
          children: [(0, Ih.jsx)(lV, {}), (0, Ih.jsx)(CV, {}), (0, Ih.jsx)(iV, {})]
        })
      },
      lV = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Th.u)(), {
          gameState: Bh,
          isUiHidden: xh
        } = (0, Zh.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: kh
        } = (0, Wh.m)(), Oh = (0, HV.k)(), vh = (0, HV.o)(), [Rh, oh] = (0, Lh.useState)(KV.e);
        return (0, kV.h)(mV.p, oh), !bh || kh || xh || "inGame" !== Bh || !Oh && !Rh ? null : (0, Ih.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Oh && (0, Ih.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ih.jsx)(oV, {
              glyph: (0, nh.j)("actionButton")
            }), (0, Ih.jsx)(TV, {
              action: Oh
            }), vh && (0, Ih.jsx)("span", {
              className: "PadActionHintMore",
              children: hh("controller:gameplayActionWheelHint")
            })]
          }), Rh && (0, Ih.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, Ih.jsx)(oV, {
              glyph: (0, nh.j)("pickBlock")
            }), (0, Ih.jsx)("span", {
              children: hh("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      CV = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Th.u)(), {
          gameState: Bh,
          isUiHidden: xh
        } = (0, Zh.m)(["gameState", "isUiHidden"]), [kh, Oh] = (0, Lh.useState)(fV.b);
        return (0, kV.h)(mV.n, Oh), bh && !xh && "inGame" === Bh && kh ? (0, Ih.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, Ih.jsx)("span", {
            children: hh("controller:gameplayDropStack")
          }), (0, Ih.jsx)(tV, {
            hold: kh
          })]
        }) : null
      },
      iV = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Th.u)(), {
          gameState: Bh,
          isUiHidden: xh
        } = (0, Zh.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: kh
        } = (0, Wh.m)(), [Oh, vh] = (0, Lh.useState)(XV.d);
        return (0, kV.h)(mV.k, vh), bh && !xh && "inGame" === Bh && Oh ? (0, Ih.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!kh && (0, Ih.jsx)(oV, {
            glyph: (0, nh.j)("attack")
          }), (0, Ih.jsx)("span", {
            children: hh("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var YV = Bh(13501),
      QV = Bh(4869),
      LV = Bh(12909);
    const pV = hh => hh && !(0, YV.c)(xB.c.get("shopInfo")),
      dV = () => {
        const hh = "inGame" === (0, Zh.m)(["gameState"]).gameState;
        return (0, QV.g)("shopInfo", (() => {
          (0, LV.f)(pV(hh))
        })), (0, Lh.useEffect)((() => {
          (0, LV.f)(pV(hh))
        }), [hh]), null
      },
      IV = () => {
        const {
          t: hh
        } = (0, Vh.D)(), {
          hideButtonHints: bh
        } = (0, Wh.m)();
        (0, Th.w)();
        const Bh = (0, db.l)();
        return (0, Lh.useEffect)((() => (() => {
          const hh = oh.b.register({
              name: "inventory",
              isActive: Ub.isActive,
              onFrame: Ub.onFrame,
              onDeactivate: Ub.onDeactivate,
              wakePressActs: Ub.wakePressActs
            }),
            bh = hh => {
              Ub.noteRealPointer(hh), Ub.shouldBlockRealPointer(hh) && hh.stopPropagation()
            };
          for (const Oh of Ab) window.addEventListener(Oh, bh, !0);
          const Bh = (0, Dh.l)((() => {
              "inventory" !== oh.b.getActiveConsumerName() && Ub.forgetSurface()
            })),
            xh = hh => {
              const bh = hh.target;
              (0, Th.h)() && (0, qh.h)(bh) && bh.closest(Wb) && (0, Dh.h)() && (0, Dh.o)(bh)
            };
          document.addEventListener("focusout", xh, !0);
          const {
            invalidate: Vh,
            onScroll: kh
          } = Ub.targets;
          return document.addEventListener("scroll", kh, !0), window.addEventListener("resize", Vh), () => {
            hh(), Bh();
            for (const hh of Ab) window.removeEventListener(hh, bh, !0);
            document.removeEventListener("scroll", kh, !0), document.removeEventListener("focusout", xh, !0), window.removeEventListener("resize", Vh), Ub.targets.disconnect()
          }
        })()), []), (0, Ih.jsxs)(Ih.Fragment, {
          children: [(0, Ih.jsx)(Nh, {
            placer: Ub.ring,
            className: "InventorySlotCursorRing"
          }), Bh.showing && !bh && (0, Ih.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: ch(Bh).map((bh => {
              let {
                actions: xh,
                labelKey: Vh
              } = bh;
              return (0, Ih.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [xh.map((hh => (0, Ih.jsx)(oV, {
                  glyph: (0, nh.j)(hh)
                }, hh))), (0, Ih.jsx)("span", {
                  children: hh(`controller:${Vh}`)
                }), "inventoryDrop" === Vh && Bh.dropStackHold && (0, Ih.jsx)(tV, {
                  hold: Bh.dropStackHold
                })]
              }, Vh)
            }))
          })]
        })
      },
      JV = [{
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
      SV = hh => Array.from(hh).map((hh => ({
        type: "char",
        char: hh,
        width: 1
      }))),
      aV = function(hh) {
        return {
          type: "command",
          command: hh,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      NV = [aV("page", 2), aV("otherPage"), aV("caretLeft"), aV("space", 3), aV("caretRight"), aV("close", 1.5), aV("submit", 1.5)],
      gV = [aV("page", 2), aV("otherPage"), aV("caretLeft"), aV("space", 2), aV("caretRight"), aV("newline"), aV("close", 1.5), aV("submit", 1.5)],
      FV = [
        [...SV("1234567890"), aV("backspace")], SV("qwertyuiop/"), SV("asdfghjkl'?"), [aV("shift", 2), ...SV("zxcvbnm,.")]
      ],
      sV = [
        [...SV("1234567890"), aV("backspace")], SV("!@#$%^&*()/"), SV('-_=+[]{};:"'), SV("~`|\\<>'\u20ac\xa3,.")
      ],
      qV = {
        letters: FV,
        accents: [
          [...SV("1234567890"), aV("backspace")], SV("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), SV("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [aV("shift", 2), ...SV("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: sV
      },
      zV = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      cV = (hh, bh) => "letters" === hh ? bh ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === hh ? "symbols" : "accents"
      },
      DV = function(hh, bh) {
        const Bh = ((hh, bh) => [...qV[hh], bh ? gV : NV])(hh, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === bh) return Bh;
        const xh = Math.min(2, jV(Bh[0]) / bh);
        return [Array.from({
          length: bh
        }, ((hh, bh) => ({
          type: "phrase",
          phraseIndex: bh,
          width: xh
        }))), ...Bh]
      },
      jV = hh => hh.reduce(((hh, bh) => hh + bh.width), 0),
      eV = hh => Math.max(...hh.map(jV)),
      GV = (hh, bh) => {
        const Bh = hh[bh.row];
        let xh = (eV(hh) - jV(Bh)) / 2;
        for (let Vh = 0; Vh < bh.col; Vh++) xh += Bh[Vh].width;
        return xh + Bh[bh.col].width / 2
      },
      yV = (hh, bh, Bh) => {
        let xh = 0,
          Vh = 1 / 0;
        for (let kh = 0; kh < hh[bh].length; kh++) {
          const Oh = Math.abs(GV(hh, {
            row: bh,
            col: kh
          }) - Bh);
          Oh < Vh - 1e-9 && (xh = kh, Vh = Oh)
        }
        return xh
      },
      PV = (hh, bh) => {
        const Bh = Math.max(0, Math.min(hh.length - 1, bh.row));
        return {
          row: Bh,
          col: Math.max(0, Math.min(hh[Bh].length - 1, bh.col))
        }
      },
      rV = (hh, bh, Bh) => "once" === hh && bh - Bh <= 400 ? "caps" : "off" === hh ? "once" : "off",
      UV = (hh, bh) => "once" === hh && (hh => hh.toLowerCase() !== hh.toUpperCase())(bh) ? "off" : hh,
      AV = (hh, bh, Bh) => {
        if ("symbols" === bh || "off" === Bh) return hh;
        const xh = hh.toUpperCase();
        return 1 === xh.length ? xh : hh
      };
    var MV = Bh(13383),
      EV = Bh(13511);
    const uV = {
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
      hk = ["Rv", "nameTag"],
      bk = hh => {
        const bh = hh.target instanceof HTMLTextAreaElement && !hk.includes(hh.kind);
        return DV(hh.page, "chat" === hh.kind ? EV.i.length : 0, bh)
      },
      Bk = hh => {
        const bh = hh.getBoundingClientRect(),
          Bh = window.innerHeight,
          xh = bh.top + bh.height / 2 < Bh / 2 ? "bottom" : "top",
          Vh = "bottom" === xh ? Bh - bh.bottom - 6 : bh.top - 6;
        return {
          placement: xh,
          maxHeightPx: Math.min(.46 * Bh, Math.max(.3 * Bh, Vh))
        }
      },
      xk = hh => {
        (0, YB.j)(hh) ? (0, YB.e)().close(): (Dx.noteChosenStop(hh), hh.blur())
      };
    class Vk {
      constructor(hh) {
        this.host = hh, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(hh, bh) {
        this.phraseTexts = hh, this.phrasesFill = bh
      }
      pressKey(hh) {
        const bh = this.host.getState(),
          Bh = bk(bh),
          xh = Bh[hh.row][hh.col];
        this.host.setState({
          ...bh,
          focus: hh,
          preferredX: GV(Bh, hh)
        }), "char" === xh.type ? this.typeChar(xh.char) : "command" === xh.type ? this.runCommand(xh.command) : this.sendPhrase(xh.phraseIndex)
      }
      runCommand(hh) {
        const bh = this.host.getState();
        switch (hh) {
          case "backspace":
            (0, qh.d)(bh.target);
            break;
          case "space":
            (0, qh.g)(bh.target, " ");
            break;
          case "newline":
            (0, qh.g)(bh.target, "\n");
            break;
          case "caretLeft":
            (0, qh.j)(bh.target, -1);
            break;
          case "caretRight":
            (0, qh.j)(bh.target, 1);
            break;
          case "shift": {
            const hh = performance.now();
            this.host.setState({
              ...bh,
              shift: rV(bh.shift, hh, this.lastShiftPressMs)
            }), this.lastShiftPressMs = hh;
            break
          }
          case "page":
          case "otherPage": {
            const Bh = cV(bh.page, bh.accentsFirst)[hh];
            this.host.setState({
              ...bh,
              page: Bh,
              focus: PV(bk({
                ...bh,
                page: Bh
              }), bh.focus)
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
            (0, YB.j)(bh.target) && (0, YB.e)().selectNextChannel()
        }
      }
      submit() {
        var hh, bh;
        const {
          target: Bh
        } = this.host.getState();
        this.host.hide(), (0, YB.j)(Bh) ? (0, YB.e)().submit() : (Dx.noteChosenStop(Bh), null === (hh = (bh = (0, YB.h)(Bh)).submit) || void 0 === hh || hh.call(bh), document.activeElement === Bh && Bh.blur())
      }
      close() {
        const {
          target: hh
        } = this.host.getState();
        this.host.hide(), xk(hh)
      }
      typeChar(hh) {
        const {
          target: bh,
          page: Bh,
          shift: xh
        } = this.host.getState();
        (0, qh.g)(bh, AV(hh, Bh, xh)), this.host.setState({
          ...this.host.getState(),
          shift: UV(xh, hh)
        })
      }
      sendPhrase(hh) {
        if (this.phrasesFill) {
          const {
            target: bh
          } = this.host.getState(), Bh = this.phraseTexts[hh];
          Bh && (bh.setSelectionRange(0, bh.value.length), (0, qh.g)(bh, Bh))
        } else EV.j.claim(performance.now()) && (this.host.hide(), (0, YB.e)().sendLine(this.phraseTexts[hh]))
      }
    }
    var kk = Bh(13402);
    const Ok = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      vk = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class Zk {
      constructor(hh, bh) {
        this.host = hh, this.editor = bh, this.lastDirection = null, this.navRepeat = new Hh.c((0, th.e)(Ok)), this.commandRepeats = new Map(JV.filter((hh => {
          let {
            repeats: bh
          } = hh;
          return bh
        })).map((hh => {
          let {
            command: bh
          } = hh;
          return [bh, (0, th.e)(vk)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const hh of this.commandRepeats.values()) hh.reset()
      }
      onVisibleFrame(hh) {
        const bh = performance.now();
        for (const {
            command: Vh,
            action: kh
          }
          of JV) {
          const Bh = (0, nh.j)(kh),
            xh = this.commandRepeats.get(Vh);
          if ((xh ? xh.update(hh.isHeld(Bh), bh) : hh.wasPressed(Bh)) && (this.editor.runCommand(Vh), !this.host.getState().visible)) return
        }
        if (hh.wasPressed((0, nh.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const Bh = this.readNavDirection(hh);
        this.lastDirection = Bh;
        const xh = this.navRepeat.update(Bh, bh);
        xh && this.navigate(xh)
      }
      onHiddenFrame(hh, bh) {
        var Bh;
        if (hh.wasPressed((0, nh.j)("keyboardClose"))) return void xk(bh);
        const xh = (0, nh.j)("keyboardType");
        if (hh.wasPressed(xh)) return oh.b.consumeButton(xh), void this.host.open(bh);
        const Vh = this.readNavDirection(hh),
          kh = null !== Vh && Vh !== this.lastDirection;
        if (this.lastDirection = Vh, !kh || (0, YB.j)(bh)) return;
        const Oh = (null === (Bh = (0, hx.f)()) || void 0 === Bh ? void 0 : Bh.root.contains(bh)) || null !== bh.closest(".EntireInventoryWrapper");
        xk(bh), Oh && oh.b.handOffHeldInput()
      }
      navigate(hh) {
        const bh = this.host.getState();
        if ("Up" === hh && 0 === bh.focus.row && "chat" === bh.kind) return (0, YB.e)().stepHistory(), void this.host.setState({
          ...bh
        });
        const Bh = ((hh, bh, Bh, xh) => {
          if ("Left" === Bh || "Right" === Bh) {
            const xh = hh[bh.row].length,
              Vh = (bh.col + ("Right" === Bh ? 1 : -1) + xh) % xh,
              kh = {
                row: bh.row,
                col: Vh
              };
            return {
              pos: kh,
              preferredX: GV(hh, kh)
            }
          }
          const Vh = (bh.row + ("Down" === Bh ? 1 : -1) + hh.length) % hh.length;
          return {
            pos: {
              row: Vh,
              col: yV(hh, Vh, xh)
            },
            preferredX: xh
          }
        })(bk(bh), bh.focus, hh, bh.preferredX);
        this.host.setState({
          ...bh,
          focus: Bh.pos,
          preferredX: Bh.preferredX
        })
      }
      readNavDirection(hh) {
        for (const bh of Hh.x)
          if (hh.isHeld(bh)) return bh;
        return (0, Hh.eb)((0, Hh.h)(hh.leftStick, (0, Wh.g)().moveDeadzone))
      }
    }
    const Rk = ["Up", "Down", "Left", "Right"],
      nk = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const Wk = new class {
      constructor() {
        this.state = uV, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Vk(this), this.padInput = new Zk(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(hh) {
        const bh = hh.visible !== this.state.visible;
        this.state = hh;
        for (const Bh of this.listeners) Bh();
        bh && Rh.i.OW(kk.b, hh.visible)
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      install() {
        const hh = oh.b.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, qh.h)(document.activeElement),
            onFrame: hh => {
              this.onFrame(hh)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: hh => Rk.includes(hh) || !this.state.visible && hh === (0, nh.j)("keyboardType")
          }),
          bh = hh => {
            const bh = hh.target;
            (0, qh.h)(bh) && (bh === this.pendingChatInput || (0, Th.h)() ? this.open(bh) : this.state.visible && bh !== this.state.target && (this.ownedField = null, this.hide()))
          },
          Bh = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          xh = hh => {
            hh.isTrusted && this.state.visible && (hh => !hh.repeat && !nk.has(hh.key) && !(0, MV.d)(hh.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(hh.key))(hh) && this.hide()
          },
          Vh = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...Bk(this.state.target)
            })
          };
        document.addEventListener("focusin", bh, !0), document.addEventListener("focusout", Bh, !0), window.addEventListener("keydown", xh, !0), window.addEventListener("resize", Vh);
        const kh = Rh.i.subscribe(mV.e, (() => {
            this.openChat()
          })),
          Oh = Rh.i.subscribe(kk.e, (hh => {
            this.openForField(hh)
          }));
        return () => {
          hh(), document.removeEventListener("focusin", bh, !0), document.removeEventListener("focusout", Bh, !0), window.removeEventListener("keydown", xh, !0), window.removeEventListener("resize", Vh), Rh.i.unsubscribe(kh), Rh.i.unsubscribe(Oh), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const hh = (0, YB.e)();
        hh ? document.activeElement !== hh.input ? (this.clearPendingChat(), this.pendingChatInput = hh.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), hh.open()) : this.open(hh.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(hh) {
        (0, qh.h)(hh) ? (document.activeElement !== hh && hh.focus(), document.activeElement === hh && this.open(hh)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", hh)
      }
      open(hh) {
        var bh;
        if (this.clearPendingChat(), this.ownedField = hh, this.state.visible && this.state.target === hh) return;
        this.restoreInputMode(), (0, qh.m)(hh), this.savedInputMode = hh.getAttribute("inputmode"), hh.setAttribute("inputmode", "none");
        const Bh = {
          ...uV,
          visible: !0,
          target: hh,
          kind: (0, YB.j)(hh) ? "chat" : null !== (bh = (0, YB.h)(hh).kind) && void 0 !== bh ? bh : null,
          accentsFirst: (xh = OV.f.get().getCurrentLanguageCode(), zV.has(xh)),
          ...Bk(hh)
        };
        var xh;
        const Vh = bk(Bh),
          kh = ((hh, bh) => {
            for (let Bh = 0; Bh < hh.length; Bh++) {
              const xh = hh[Bh].findIndex((hh => "char" === hh.type && hh.char === bh));
              if (-1 !== xh) return {
                row: Bh,
                col: xh
              }
            }
            return null
          })(Vh, "q");
        this.padInput.reset(), this.setState({
          ...Bh,
          focus: kh,
          preferredX: GV(Vh, kh)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(uV))
      }
      onFrame(hh) {
        if (this.releaseLostField()) return;
        const bh = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(hh) : (0, qh.h)(bh) && this.padInput.onHiddenFrame(hh, bh)
      }
      releaseLostField() {
        const hh = this.ownedField;
        return !(null === hh || hh.isConnected && document.activeElement === hh) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: hh
        } = this.state;
        hh && (null === this.savedInputMode ? hh.removeAttribute("inputmode") : hh.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var Tk = Bh(13517),
      Hk = Bh(3770),
      tk = Bh(1546);
    const fk = new Map(JV.map((hh => {
        let {
          command: bh,
          action: Bh
        } = hh;
        return [bh, Bh]
      }))),
      Xk = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Kk = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        Rv: "controller:keyboardTargetBookTitle"
      },
      mk = hh => {
        const bh = (() => {
          const [, hh] = (0, Lh.useReducer)((hh => hh + 1), 0);
          return hh
        })();
        (0, Lh.useEffect)((() => {
          if (!hh) return;
          const Bh = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const Vh of Bh) hh.addEventListener(Vh, bh);
          document.addEventListener("selectionchange", bh);
          const xh = new MutationObserver(bh);
          return xh.observe(hh, {
            attributeFilter: ["placeholder"]
          }), () => {
            xh.disconnect();
            for (const xh of Bh) hh.removeEventListener(xh, bh);
            document.removeEventListener("selectionchange", bh)
          }
        }), [hh, bh])
      },
      wk = hh => {
        hh.preventDefault()
      },
      lk = hh => {
        "mouse" !== hh.pointerType && hh.preventDefault()
      },
      Ck = () => {
        var hh;
        const {
          t: bh
        } = (0, Vh.D)(), Bh = (() => {
          const [hh, bh] = (0, Lh.useState)(Wk.getState());
          return (0, Lh.useEffect)((() => Wk.subscribe((() => {
            bh(Wk.getState())
          }))), []), hh
        })(), xh = (0, Th.u)(), kh = (0, Lh.useRef)(null);
        (0, Wh.m)(), (0, Th.w)(), (0, Lh.useEffect)((() => {
          const hh = Wk.install(),
            bh = null;
          return () => {
            hh(), null === bh || void 0 === bh || bh()
          }
        }), []);
        const Oh = (0, Tk.q)(),
          vh = Bh.visible && "chat" === Bh.kind ? Bh.target : null;
        mk(vh);
        const Zh = null !== (hh = null === vh || void 0 === vh ? void 0 : vh.value) && void 0 !== hh ? hh : "",
          Rh = (0, EV.e)(Zh, Zh.startsWith("/") ? (0, Hk.e)() : [], EV.i.length),
          oh = Zh.startsWith("/"),
          Hh = oh ? EV.i.map(((hh, bh) => {
            var Bh;
            return null !== (Bh = Rh[bh]) && void 0 !== Bh ? Bh : ""
          })) : Oh;
        if ((0, Lh.useEffect)((() => {
            Wk.editor.setPhraseRow(Hh, oh)
          })), (0, Lh.useEffect)((() => {
            const hh = kh.current;
            if (hh) return hh.addEventListener("touchstart", wk, {
              passive: !1
            }), () => {
              hh.removeEventListener("touchstart", wk)
            }
          }), [Bh.visible]), !Bh.visible) return null;
        const th = bk(Bh),
          fh = eV(th),
          Xh = hh => "char" === hh.type ? AV(hh.char, Bh.page, Bh.shift) : "phrase" === hh.type ? Hh[hh.phraseIndex] : (hh => {
            switch (hh) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === Bh.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return Xk[cV(Bh.page, Bh.accentsFirst)[hh]];
              case "space":
                return bh("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return bh("chat" === Bh.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(hh.command),
          Kh = hh => {
            Wk.editor.pressKey(hh)
          };
        return (0, Ih.jsxs)(tk.c, {
          level: 3,
          ref: kh,
          className: dh()(YB.l, "top" === Bh.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: Bh.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": th.length,
            "--pad-keyboard-height": `${Bh.maxHeightPx}px`
          },
          onPointerDown: lk,
          onMouseDown: wk,
          children: [(0, Ih.jsx)(ik, {
            target: Bh.target,
            label: Bh.kind ? bh(Kk[Bh.kind]) : Bh.target.placeholder || bh("controller:keyboardTargetText")
          }), (0, Ih.jsx)("div", {
            className: "PadKeyboardRows",
            children: th.map(((hh, bh) => (0, Ih.jsx)("div", {
              className: dh()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === hh[0].type
              }),
              children: hh.map(((hh, Vh) => {
                const kh = xh && Bh.focus.row === bh && Bh.focus.col === Vh,
                  Oh = "command" === hh.type ? fk.get(hh.command) : void 0;
                return (0, Ih.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: hh.width / fh * 100 + "%"
                  },
                  children: (0, Ih.jsxs)(tk.c, {
                    level: 2,
                    className: dh()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: kh,
                      PadKeyboardKeyCommand: "command" === hh.type,
                      PadKeyboardKeyPhrase: "phrase" === hh.type,
                      PadKeyboardKeyActive: "command" === hh.type && "shift" === hh.command && "off" !== Bh.shift,
                      PadKeyboardKeySubmit: "command" === hh.type && "submit" === hh.command
                    }),
                    role: "button",
                    "data-click-sound": "off",
                    onClick: () => {
                      Kh({
                        row: bh,
                        col: Vh
                      })
                    },
                    onTouchEnd: hh => {
                      var Bh, xh;
                      hh.preventDefault(), Bh = hh.changedTouches[0], xh = hh.currentTarget.getBoundingClientRect(), Bh && Bh.clientX >= xh.left && Bh.clientX <= xh.right && Bh.clientY >= xh.top && Bh.clientY <= xh.bottom && Kh({
                        row: bh,
                        col: Vh
                      })
                    },
                    children: [(0, Ih.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Xh(hh)
                    }), xh && Oh && (0, Ih.jsx)(oV, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, nh.j)(Oh)
                    })]
                  })
                }, Vh)
              }))
            }, bh)))
          })]
        })
      },
      ik = hh => {
        let {
          target: bh,
          label: Bh
        } = hh;
        mk(bh);
        const xh = (0, Lh.useRef)(null),
          Vh = (0, Lh.useRef)(null),
          kh = bh instanceof HTMLTextAreaElement;
        (0, Lh.useLayoutEffect)((() => {
          const hh = xh.current,
            bh = Vh.current;
          kh ? hh.scrollTop = bh.offsetTop - hh.clientHeight / 2 : hh.scrollLeft = bh.offsetLeft - hh.clientWidth / 2
        }));
        const {
          value: Oh,
          start: vh,
          end: Zh
        } = (0, qh.q)(bh), Rh = "password" === bh.type ? "\u2022".repeat(Oh.length) : Oh;
        return (0, Ih.jsxs)(tk.c, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, Ih.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: Bh
          }), (0, Ih.jsxs)("div", {
            ref: xh,
            className: dh()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: kh
            }),
            children: [(0, Ih.jsx)("span", {
              children: Rh.slice(0, vh)
            }), (0, Ih.jsx)("span", {
              ref: Vh,
              className: "PadKeyboardCaret"
            }), vh !== Zh && (0, Ih.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: Rh.slice(vh, Zh)
            }), (0, Ih.jsx)("span", {
              children: Rh.slice(Zh)
            }), 0 === Rh.length && bh.placeholder && bh.placeholder !== Bh && (0, Ih.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: bh.placeholder
            })]
          })]
        })
      };
    var Yk = Bh(1851),
      Qk = Bh(6928);
    const Lk = function() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return bh.map(nh.j)
      },
      pk = (hh, bh) => {
        const Bh = DB(hh);
        return Bh ? [{
          glyphs: [Bh],
          labelKey: bh
        }] : []
      },
      dk = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Ik = "--pad-hint-bar-clearance",
      Jk = "[data-pad-hint-bar-avoid]",
      Sk = hh => {
        const bh = [];
        for (const Bh of hh)(0, jh.p)(Bh) && bh.push(Bh.getBoundingClientRect());
        return bh
      },
      ak = hh => {
        if (!hh) return null;
        const bh = (0, hx.f)(),
          Bh = bh ? Sk(((hh, bh) => {
            const Bh = hh.closest(Jk);
            return Bh ? [Bh] : ("popup" === bh ? document : hh).querySelectorAll(Jk)
          })(bh.root, bh.layer.kind)) : [],
          xh = !bh || bh.root.hasAttribute("data-pad-shows-hud");
        if (((0, Qk.k)(null === bh || void 0 === bh ? void 0 : bh.layer.kind, (0, Qk.n)()) || xh) && Bh.push(...Sk(document.querySelectorAll(dk.join(",")))), 0 === Bh.length) return null;
        const {
          width: Vh,
          height: kh
        } = hh.getBoundingClientRect(), Oh = window.innerHeight - 8, vh = (0, Qk.v)(Oh, {
          width: Vh,
          height: kh
        }, window.innerWidth / 2, Bh, 8);
        return vh === Oh ? null : Math.round(window.innerHeight - vh)
      },
      Nk = hh => {
        const bh = document.documentElement.style,
          Bh = hh ? `${Math.round(window.innerHeight-hh.getBoundingClientRect().top)}px` : "";
        bh.getPropertyValue(Ik) !== Bh && (Bh ? bh.setProperty(Ik, Bh) : bh.removeProperty(Ik))
      },
      gk = () => {
        const {
          t: hh
        } = (0, Vh.D)(), {
          hideButtonHints: bh
        } = (0, Wh.m)(), Bh = (0, Th.u)(), [xh, kh] = (0, Lh.useState)(!1), [Oh, Rh] = (0, Lh.useState)([]), [th, fh] = (0, Lh.useState)(null), Xh = (0, Lh.useRef)(null), Kh = (0, Lh.useRef)(null);
        (0, kV.h)(kk.b, (hh => {
          kh(hh)
        })), (0, kV.h)(Qk.r, (() => {
          var hh;
          null === (hh = Kh.current) || void 0 === hh || hh.call(Kh)
        }));
        const mh = Bh && !bh && !xh;
        return (0, Lh.useEffect)((() => {
          if (!mh) return;
          let hh = null;
          const bh = () => {
            const bh = (() => {
                var hh;
                const bh = oh.b.getActiveConsumerName(),
                  Bh = (0, Qk.i)();
                if (Bh) {
                  const hh = (0, nh.j)(Bh),
                    bh = "emoteWheel" === Bh && "wheel" === (0, Wh.g)().emoteButton || !(0, Hh.C)(oh.b.getLastFrame().values, hh) ? {
                      glyphs: Lk("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [hh],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, nh.x)(hh)],
                    labelKey: "controller:wheelChoose"
                  }, bh, {
                    glyphs: Lk("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const xh = (0, hx.f)();
                if (!xh || "focus" !== bh && "cursor" !== bh) return (0, Qk.e)(nh.j);
                const Vh = [],
                  kh = {
                    glyphs: Lk("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Oh = (0, gh.A)(xh.root),
                  vh = Oh ? !(0, jh.u)(Oh) : Boolean(xh.layer.close),
                  Rh = !Oh && xh.layer.closeLabelKey ? xh.layer.closeLabelKey : kh.labelKey,
                  Th = vh ? [{
                    ...kh,
                    labelKey: Rh
                  }] : [],
                  th = pB(xh.layer.kind) ? [{
                    glyphs: Lk("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === bh) return Vh.push({
                  glyphs: Lk("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), Vh.push({
                  glyphs: Lk("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), Vh.push(...Th), Vh.push(...th), Vh.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Hx() && Vh.push({
                  glyphs: Lk("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), Vh;
                const fh = Dx.getFocused();
                fh && (0, mx.b)(fh) ? Vh.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : fh && (0, gh.G)(fh) ? Vh.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : null !== fh && void 0 !== fh && fh.matches("[data-pad-no-action]") || Vh.push({
                  glyphs: Lk("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Xh = fh ? null === (hh = RB(fh)) || void 0 === hh ? void 0 : hh.dataset.padSecondary : void 0;
                Xh && Vh.push({
                  glyphs: Lk("menuSecondary"),
                  labelKey: Xh
                }), Vh.push(...null !== fh && void 0 !== fh && fh.closest("[data-pad-friends-column]") ? [kh] : Th), Vh.push(...th);
                const Kh = "home" === xh.layer.kind;
                if (yB(xh.root) || !aB(xh.root) && !PB(xh) ? Kh && Vh.push({
                    glyphs: Lk("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : Vh.push({
                    glyphs: Lk("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), Kh && (Vh.push(...pk("inventory", "controller:menusFriends")), Xh || Vh.push({
                    glyphs: Lk("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), Vh.push(...pk("pause", "general:menu")), Vh.push(...pk("leaderboard", "controller:menusNotifications"))), "inGame" === Zh.d.get("gameState") && "popup" !== xh.layer.kind && (0, hB.u)()) {
                  const hh = (0, BB.o)(bB.f.stack()) && GB();
                  Vh.push(...pk("leaderboard", hh ? "controller:menusLobby" : "controller:menusClose"))
                }
                return Vh.push({
                  glyphs: Lk("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), Vh
              })(),
              Bh = ak(Xh.current),
              xh = ((hh, bh) => `${hh.map((hh=>`${hh.glyphs.join("+")}:${hh.labelKey}`)).join("|")}@${bh}`)(bh, Bh);
            xh !== hh && (hh = xh, (0, vh.unstable_batchedUpdates)((() => {
              Rh(bh), fh(Bh)
            }))), Nk(Xh.current)
          };
          bh(), Kh.current = bh;
          const Bh = requestAnimationFrame(bh),
            xh = setInterval(bh, 150);
          return () => {
            Kh.current = null, cancelAnimationFrame(Bh), clearInterval(xh), Nk(null)
          }
        }), [mh]), (0, Lh.useLayoutEffect)((() => {
          if (!mh) return;
          if (0 === Oh.length) return void Nk(null);
          const hh = ak(Xh.current);
          hh === th ? Nk(Xh.current) : fh(hh)
        }), [mh, Oh, th]), mh && 0 !== Oh.length ? (0, Ih.jsx)("div", {
          ref: Xh,
          className: "PadButtonHintBar SmallTextBold",
          style: null === th ? void 0 : {
            bottom: th
          },
          "aria-hidden": !0,
          children: Oh.map((bh => (0, Ih.jsxs)("div", {
            className: "PadButtonHint",
            children: [bh.glyphs.map((hh => (0, Ih.jsx)(oV, {
              glyph: hh,
              className: "PadButtonHintGlyph"
            }, hh))), (0, Ih.jsx)("span", {
              children: hh(bh.labelKey)
            })]
          }, bh.labelKey)))
        }) : null
      };
    var Fk = Bh(7411);
    const sk = [jh.d, "label", "[data-pad-slider]"].join(","),
      qk = "data-pad-cursor-probe",
      zk = hh => {
        var bh;
        const Bh = (hh => {
          const bh = [];
          for (let xh = hh; xh && xh !== document.body && xh !== document.documentElement && (bh.push(xh), !(bh.length > 8)); xh = xh.parentElement);
          const Bh = document.documentElement.classList.contains(Th.n) ? bh[bh.length - 1] : void 0;
          null === Bh || void 0 === Bh || Bh.setAttribute(qk, "");
          try {
            return bh.map((hh => ({
              element: hh,
              cursor: getComputedStyle(hh).cursor
            })))
          } finally {
            null === Bh || void 0 === Bh || Bh.removeAttribute(qk)
          }
        })(hh);
        if ("pointer" !== (null === (bh = Bh[0]) || void 0 === bh ? void 0 : bh.cursor)) return null;
        let xh = 0;
        for (; xh + 1 < Bh.length && "pointer" === Bh[xh + 1].cursor;) xh++;
        return Bh[xh].element
      },
      ck = (hh, bh, Bh, xh) => {
        const Vh = xh.root.contains(hh) ? xh.root : null;
        for (let kh = hh; kh && kh !== document.body && kh !== document.documentElement; kh = kh.parentElement) {
          if (kh instanceof HTMLElement && (0, Qh.n)(kh, bh) && (0, Qh.b)(kh, bh, Bh)) return kh;
          if (kh === Vh) break
        }
        return "home" === xh.layer.kind || "gamePage" === xh.layer.kind ? ((hh, bh) => {
          const Bh = document.scrollingElement;
          return Bh instanceof HTMLElement && ![document.documentElement, document.body].some((bh => {
            const Bh = getComputedStyle(bh),
              xh = "y" === hh ? Bh.overflowY : Bh.overflowX;
            return "hidden" === xh || "clip" === xh
          })) && (0, Qh.b)(Bh, hh, bh) ? Bh : null
        })(bh, Bh) : null
      };
    const Dk = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, th.e)(Hh.t), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const hh = oh.b.register({
              name: "cursor",
              isActive: () => "cursor" === tx(),
              onFrame: hh => {
                this.onFrame(hh)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: hh => (0, oh.c)(hh) || hh === (0, nh.j)("menuConfirm") && (0, gh.J)((0, Th.b)())
            }),
            bh = (0, hx.g)((hh => {
              const bh = hh.getRoot();
              bh && this.layerPoints.delete(bh), bh === this.layerRoot && (this.layerRoot = null)
            })),
            Bh = Rh.i.subscribe("appManagerUpdated|activeInputDevice", (hh => {
              "gamepad" !== hh && this.active && !this.hidden && this.hide()
            }));
          return () => {
            hh(), bh(), Rh.i.unsubscribe(Bh), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, Th.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.OW()
        }
        activate(hh) {
          this.active = !0, this.hidden = !1;
          const bh = ox();
          !bh || bh.root && bh.root !== hh.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(hh), this.jumpTo(bh.point))
        }
        jumpTo(hh) {
          this.state = {
            x: hh.x,
            y: hh.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.OW())
        }
        onFrame(hh) {
          const bh = (0, hx.f)();
          if (!bh) return;
          if (this.active || this.activate(bh), this.followPage(bh)) return;
          this.followLayer(bh);
          const Bh = hh.wokeDevice ? (0, Th.b)() : null;
          if (Bh && this.jumpTo(Bh), !(0, Th.h)()) return void this.hide();
          const xh = (0, nh.j)("menuToggleCursor");
          if (hh.wasPressed(xh)) return oh.b.consumeButton(xh), void nx(this.getHandoff(null));
          if (this.handBackToFocus(hh)) return;
          const Vh = (0, nh.j)("menuConfirm"),
            kh = (0, nh.j)("menuSecondary");
          if (hh.wasPressed((0, nh.j)("menuBack"))) return (0, gh.m)(bh.root) || (0, gh.f)(bh.root) || (0, hx.e)(), void this.OW();
          if (AB(null, hh, bh)) return hh.wasReleased(Vh) && this.press && (this.updateHit(!1), this.updateConfirm(hh, Vh)), void this.OW();
          if (document.pointerLockElement) return void this.hide();
          const Oh = fx() ? {
              x: 0,
              y: 0
            } : (hh => {
              const bh = (hh, bh) => (hh ? 1 : 0) - (bh ? 1 : 0);
              return {
                x: bh(hh.isHeld("Right"), hh.isHeld("Left")),
                y: bh(hh.isHeld("Down"), hh.isHeld("Up"))
              }
            })(hh),
            vh = (0, Wh.g)().moveDeadzone,
            Zh = ((hh, bh) => {
              const Bh = (0, Hh.h)(hh, wh(bh));
              return Math.hypot(Bh.x, Bh.y)
            })(hh.leftStick, vh) > 0 || 0 !== Oh.x || 0 !== Oh.y;
          if (this.hidden) {
            const bh = hh.wasPressed(Vh),
              Bh = hh.wasPressed(kh);
            if (!Zh && !ih(hh.rightStick) && !bh && !Bh && !hh.wokeDevice) return void this.OW();
            if (this.hidden = !1, this.updateHit(!1), bh || Bh) return bh && (this.press = {
              kind: "ignored"
            }, hh.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.OW()
          }
          this.movePendingPageStart(Zh);
          const Rh = this.getPoint();
          this.state = Ch(this.state, {
            stick: hh.leftStick,
            moveDeadzone: vh,
            dpad: Oh,
            dtMs: hh.dtMs,
            cursorSpeedPercent: (0, Wh.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const th = this.state.x !== Rh.x || this.state.y !== Rh.y,
            fh = [Vh, kh].some((bh => hh.wasPressed(bh) || hh.wasReleased(bh)));
          (th || fh || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(th), this.updateConfirm(hh, Vh), this.updateSecondary(hh, kh), this.updateScroll(hh, bh), this.OW()
        }
        followPage(hh) {
          const bh = "home" === hh.layer.kind || "gamePage" === hh.layer.kind,
            Bh = this.page;
          if (this.page = bh ? {
              key: (0, hx.j)(hh.layer),
              root: hh.root
            } : null, !this.page || !Bh || Bh.root !== hh.root || Bh.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(hh), "hybrid" === Rx()) return Ox = null, Vx = null, vx.lock(), !0;
          const {
            key: xh
          } = this.page;
          return this.pendingPageStart = {
            root: hh.root,
            key: xh,
            returning: Dx.notePageEnteredByCursor(xh),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(hh) {
          const bh = this.pendingPageStart;
          if (!bh) return;
          if (hh || bh.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const Bh = bh.returning ? Dx.recallStop(bh.root, bh.key) : null;
          if (!Bh && bh.returning && performance.now() - bh.enteredAtMs < 1e3) return;
          const xh = null !== Bh && void 0 !== Bh ? Bh : Dx.pickInitial(bh.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: bh.enteredAtMs
          });
          xh && (this.pendingPageStart = null, this.jumpTo((0, gh.C)(xh)))
        }
        setLayer(hh) {
          this.layerRoot = hh.root, this.layerOrder = hh.order
        }
        followLayer(hh) {
          var bh;
          if (hh.root === this.layerRoot) return;
          null !== (bh = this.layerRoot) && void 0 !== bh && bh.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const Bh = this.layerPoints.get(hh.root),
            xh = Bh && hh.order <= this.layerOrder ? Bh : Dx.getLayerStartPoint(hh.root);
          this.setLayer(hh), this.jumpTo(xh)
        }
        getHandoff(hh) {
          var bh;
          return {
            point: this.getPoint(),
            element: null !== (bh = this.interactive) && void 0 !== bh ? bh : this.findDraggedSliderNearby(),
            direction: hh
          }
        }
        findDraggedSliderNearby() {
          const hh = this.draggedSlider;
          if (null === hh || void 0 === hh || !hh.isConnected) return null;
          const bh = hh.getBoundingClientRect(),
            {
              y: Bh
            } = this.getPoint();
          return Bh >= bh.top - 40 && Bh <= bh.bottom + 40 ? hh : null
        }
        handBackToFocus(hh) {
          if (!fx()) return !1;
          const bh = Hh.x.find((bh => hh.wasPressed(bh)));
          return !!bh && (Bh = this.getHandoff(bh), Ox = Bx(Bh), Vx = null, vx.lock(), oh.b.handOffHeldInput(), !0);
          var Bh
        }
        getAssistContext() {
          const hh = this.interactive;
          if (null === hh || void 0 === hh || !hh.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const bh = hh.getBoundingClientRect();
          if (bh.width > .4 * window.innerWidth || bh.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Bh = (0, Wh.g)().cursorMagnetism && !(0, Fk.i)(hh) && !hh.closest("[data-pad-slider]"),
            xh = this.magnet && this.magnet !== hh && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : bh;
          return {
            overInteractive: !0,
            magnetTarget: Bh ? {
              x: xh.left + xh.width / 2,
              y: xh.top + xh.height / 2
            } : null
          }
        }
        updateHit(hh) {
          this.lastHitTestMs = performance.now();
          const bh = this.getPoint(),
            Bh = document.elementFromPoint(bh.x, bh.y),
            xh = Bh && !(0, Xh.n)(Bh) && (hh => {
              var bh;
              const Bh = (0, hx.f)();
              return !(Bh && !Bh.root.contains(hh) && !hh.closest(".tooltip-container")) || !(null !== (bh = document.getElementById("root")) && void 0 !== bh && bh.contains(hh))
            })(Bh) ? Bh : null;
          if (xh !== this.hit) return (0, gh.o)(this.hit, xh, bh), this.hit = xh, void this.setInteractive(xh ? (hh => {
            const bh = hh.closest(sk);
            if (bh) {
              var Bh, xh;
              const hh = null !== (Bh = null === (xh = bh.parentElement) || void 0 === xh ? void 0 : xh.closest("[data-pad-focusable]")) && void 0 !== Bh ? Bh : bh;
              return (0, jh.u)(hh) ? {
                element: null,
                magnet: null
              } : {
                element: hh,
                magnet: bh
              }
            }
            const Vh = zk(hh);
            return {
              element: Vh,
              magnet: Vh
            }
          })(xh) : {
            element: null,
            magnet: null
          });
          hh && xh && (0, gh.o)(xh, xh, bh)
        }
        setInteractive(hh) {
          let {
            element: bh,
            magnet: Bh
          } = hh;
          this.interactive = bh, this.magnet = Bh
        }
        clearHover() {
          this.hit && (0, gh.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const hh = this.hit;
          if (!hh || (0, gh.G)(hh)) return {
            kind: "ignored"
          };
          const bh = (0, mx.b)(hh),
            Bh = hh.closest("[data-pad-slider]");
          return bh && Bh ? {
            kind: "slider",
            slider: Bh,
            adjuster: bh
          } : ((0, gh.s)(hh, this.getPoint()), {
            kind: "pointer",
            target: hh
          })
        }
        applySliderFraction(hh) {
          var bh;
          const Bh = hh.slider.getBoundingClientRect(),
            xh = Bh.height > Bh.width,
            Vh = null === (bh = hh.slider.querySelector("[data-pad-slider-handle]")) || void 0 === bh ? void 0 : bh.getBoundingClientRect(),
            kh = Vh ? xh ? Vh.height : Vh.width : 0,
            Oh = (xh ? Bh.height : Bh.width) - kh;
          if (Oh <= 0) return;
          const vh = xh ? Bh.bottom - kh / 2 - this.state.y : this.state.x - Bh.left - kh / 2;
          hh.adjuster.setFraction(Math.max(0, Math.min(1, vh / Oh)))
        }
        updateConfirm(hh, bh) {
          hh.wasPressed(bh) && (this.press = hh.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const Bh = this.press;
          if (!Bh) return;
          if (hh.isHeld(bh)) return "slider" === Bh.kind && this.applySliderFraction(Bh), void this.updateRepeat();
          this.press = null;
          const xh = this.repeated;
          if (this.endRepeat(), !hh.wasReleased(bh)) return void this.endPressWithoutClick(Bh);
          const Vh = this.getPoint(),
            kh = this.hit;
          if ("slider" === Bh.kind && Bh.adjuster.endDrag(), "pointer" === Bh.kind) {
            const hh = null !== kh && void 0 !== kh ? kh : Bh.target.isConnected ? Bh.target : null;
            hh && (0, gh.w)(hh, Vh);
            const bh = kh && Bh.target.isConnected && !xh ? ((hh, bh) => {
              for (let Bh = hh; Bh; Bh = Bh.parentElement)
                if (Bh.contains(bh)) return Bh;
              return null
            })(Bh.target, kh) : null;
            bh && (Dx.noteCursorActivation(bh), (0, Xh.f)(bh, new MouseEvent("click", (0, gh.P)(Vh, 0, 0))), (0, gh.i)(bh), (0, gh.O)(bh) && (0, gh.K)(bh))
          }
        }
        beginRepeat() {
          var hh, bh, Bh;
          const xh = null !== (hh = null === (bh = this.hit) || void 0 === bh ? void 0 : bh.closest("[data-pad-repeat]")) && void 0 !== hh ? hh : null;
          this.repeatStop = xh, this.repeatKey = null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.getAttribute("data-pad-repeat")) && void 0 !== Bh ? Bh : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const hh = this.repeatStop;
          if (!hh) return;
          const bh = this.hit;
          hh.isConnected && !(0, jh.u)(hh) && hh.getAttribute("data-pad-repeat") === this.repeatKey && bh && hh.contains(bh) ? hh.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Dx.noteCursorActivation(hh), (0, Eb.f)((() => {
            (0, Xh.f)(hh, new MouseEvent("click", (0, gh.P)(this.getPoint(), 0, 0)))
          }))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(hh) {
          "slider" === hh.kind && hh.adjuster.endDrag(), "pointer" === hh.kind && hh.target.isConnected && (0, gh.w)(hh.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(hh, bh) {
          hh.wasPressed(bh) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !hh.isHeld(bh) && (this.secondaryArmed = !1, hh.wasReleased(bh) && this.hit && (0, gh.n)(this.hit, this.getPoint(), 2))
        }
        updateScroll(hh, bh) {
          const Bh = Yh(hh.rightStick, hh.dtMs);
          if (0 === Bh.x && 0 === Bh.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + Bh.x,
            y: this.scrollRemainder.y + Bh.y
          };
          const xh = Math.trunc(this.scrollRemainder.x),
            Vh = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - xh,
            y: this.scrollRemainder.y - Vh
          };
          const kh = this.hit;
          if (!kh) return;
          let Oh = !1;
          if (0 !== Vh) {
            const hh = ck(kh, "y", Vh > 0 ? 1 : -1, bh);
            hh && (hh.scrollBy({
              top: Vh,
              behavior: "instant"
            }), Oh = !0)
          }
          if (0 !== xh) {
            const hh = ck(kh, "x", xh > 0 ? 1 : -1, bh);
            hh && (hh.scrollBy({
              left: xh,
              behavior: "instant"
            }), Oh = !0)
          }
          Oh && (this.lastHitTestMs = -1 / 0)
        }
        OW() {
          sh.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      jk = () => {
        const hh = (0, Lh.useMemo)((() => new ah), []),
          bh = (0, Th.u)();
        return (0, Lh.useEffect)((() => {
          if (!bh) return;
          let Bh = 0,
            xh = {
              of: null,
              atMs: 0,
              list: []
            };
          const Vh = document.getElementsByClassName(Xx),
            kh = hh => {
              for (const bh of [...Vh]) bh !== hh && bh.classList.remove(Xx)
            },
            Oh = () => {
              var bh;
              Bh = requestAnimationFrame(Oh);
              const Vh = (() => {
                const hh = Dx.getFocused();
                if (Dx.isActive() && null !== hh && void 0 !== hh && hh.isConnected) return hh;
                const bh = Dk.getHighlighted();
                return null !== bh && void 0 !== bh && bh.isConnected ? bh : null
              })();
              kh(Vh), Vh && !Vh.classList.contains(Xx) && Vh.classList.add(Xx);
              const vh = null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.closest("[data-pad-reticle-box]")) && void 0 !== bh ? bh : Vh;
              hh.show(vh ? ((hh, bh) => {
                let Bh = hh.left,
                  xh = hh.top,
                  Vh = hh.right,
                  kh = hh.bottom;
                for (const Oh of bh) {
                  if (!Oh) continue;
                  const hh = (0, Qh.m)(Oh);
                  Bh = Math.max(Bh, hh.left), xh = Math.max(xh, hh.top), Vh = Math.min(Vh, hh.right), kh = Math.min(kh, hh.bottom)
                }
                return Vh <= Bh || kh <= xh ? null : {
                  left: Bh,
                  top: xh,
                  width: Vh - Bh,
                  height: kh - xh
                }
              })(vh.getBoundingClientRect(), (hh => {
                const bh = performance.now();
                return (xh.of !== hh || bh - xh.atMs > 500) && (xh = {
                  of: hh,
                  atMs: bh,
                  list: [(0, Qh.i)(hh, "y"), (0, Qh.i)(hh, "x")]
                }), xh.list
              })(vh)) : null)
            };
          return Bh = requestAnimationFrame(Oh), () => {
            cancelAnimationFrame(Bh), kh(null), hh.hide()
          }
        }), [bh, hh]), (0, Ih.jsx)(Nh, {
          placer: hh,
          className: "PadFocusRing"
        })
      },
      ek = (hh, bh) => {
        hh.style.transform = `translate3d(${bh.x}px, ${bh.y}px, 0)`, hh.classList.toggle("Visible", bh.visible), hh.classList.toggle("Pressed", bh.pressed)
      },
      Gk = () => {
        const hh = (0, Lh.useRef)(null);
        return (0, Lh.useEffect)((() => {
          const bh = sh.subscribe((bh => {
            hh.current && ek(hh.current, bh)
          }));
          return hh.current && ek(hh.current, sh.get()), bh
        }), []), (0, Ih.jsx)("div", {
          ref: hh,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, Ih.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      yk = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Pk = "PadOverThirdParty",
      rk = new Set(yk.map((hh => hh.id))),
      Uk = () => {
        const hh = yk.map((hh => {
            let {
              id: bh,
              find: Bh,
              startSelectors: xh
            } = hh;
            return (0, hx.h)({
              id: bh,
              kind: "popup",
              getRoot: () => {
                const hh = Bh(),
                  bh = hh ? ((hh, bh) => {
                    var Bh;
                    for (const xh of bh) {
                      const bh = hh.querySelector(xh);
                      if (bh) return bh
                    }
                    return null !== (Bh = [...hh.querySelectorAll("button")].find((hh => !hh.matches(".fc-cta-consent")))) && void 0 !== Bh ? Bh : null
                  })(hh, xh) : null;
                if (hh && bh && !bh.hasAttribute("data-pad-default-focus")) {
                  for (const bh of hh.querySelectorAll("[data-pad-default-focus]")) bh.removeAttribute("data-pad-default-focus");
                  for (const bh of hh.querySelectorAll("[data-pad-hint-bar-avoid]")) bh.removeAttribute("data-pad-hint-bar-avoid");
                  bh.setAttribute("data-pad-default-focus", ""), ((hh, bh) => {
                    let Bh = hh;
                    for (let xh = hh.parentElement; xh && bh.contains(xh) && !(xh.getBoundingClientRect().height >= window.innerHeight / 2); xh = xh.parentElement) Bh = xh;
                    return Bh
                  })(bh, hh).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return hh
              },
              close: null,
              memoryKey: null
            })
          })),
          bh = document.documentElement,
          Bh = Oh.g.onFrame((() => {
            const hh = (0, Th.h)() ? (0, hx.f)() : null,
              Bh = !!hh && (xh = hh.layer, rk.has(xh.id));
            var xh;
            bh.classList.contains(Pk) !== Bh && bh.classList.toggle(Pk, Bh)
          }));
        return () => {
          for (const bh of hh) bh();
          Bh(), bh.classList.remove(Pk)
        }
      };
    var Ak = Bh(1916);
    const Mk = "PadLargePointer",
      Ek = () => {
        (0, Lh.useEffect)((() => {
          const hh = (0, Xh.m)(document.body),
            bh = Dx.install(),
            Bh = Dk.install(),
            xh = Uk();
          return () => {
            hh(), bh(), Bh(), xh()
          }
        }), []);
        const {
          largePointer: hh
        } = (0, Wh.m)(), bh = (0, Yk.w)() && hh;
        return (0, Lh.useEffect)((() => {
          if (bh) return document.documentElement.classList.add(Mk), () => {
            document.documentElement.classList.remove(Mk)
          }
        }), [bh]), (0, vh.createPortal)((0, Ih.jsxs)(Ih.Fragment, {
          children: [(0, Ih.jsx)(gk, {}), (0, Ih.jsx)(jk, {}), (0, Ih.jsx)(Gk, {})]
        }), (0, Ak.e)())
      };
    var uk = Bh(13525),
      hO = Bh(13553),
      bO = Bh(13536);
    Bh(13595);
    const BO = (hh, bh) => {
        const [Bh, xh] = (0, Lh.useState)(!1), [Vh, kh] = (0, Lh.useState)(null), Oh = (0, Lh.useRef)(null), vh = (0, Lh.useCallback)((hh => {
          Oh.current = hh, kh(hh)
        }), []), Zh = (0, Lh.useCallback)((() => {
          xh(!1), vh(null)
        }), [vh]), nh = (0, Lh.useCallback)((() => {
          xh(!0)
        }), []), oh = (0, Lh.useCallback)(((hh, bh) => {
          vh((0, bO.M)(hh, bh, Oh.current))
        }), [vh]);
        return (0, Lh.useLayoutEffect)((() => (bh(Bh), (0, Qk.z)(hh, Bh), Rh.i.OW(Qk.r), () => {
          bh(!1), (0, Qk.z)(hh, !1), Rh.i.OW(Qk.r)
        })), [Bh, hh, bh]), (0, kV.h)("appManagerUpdated|activeInputDevice", (hh => {
          "gamepad" !== hh && Zh()
        })), (0, kV.h)("appManagerUpdated|gameState", (hh => {
          "inGame" !== hh && Zh()
        })), (0, kV.h)("appManagerUpdated|menuStack", (() => {
          (0, hB.t)() && Zh()
        })), {
          open: Bh,
          picked: Vh,
          pickedRef: Oh,
          show: nh,
          aim: oh,
          close: Zh
        }
      },
      xO = hh => {
        let {
          className: bh,
          slotCount: Bh,
          picked: xh,
          slotLabel: Vh,
          renderSlot: kh,
          centre: Oh,
          maskedSlot: vh
        } = hh;
        const Zh = Array.from({
          length: Bh
        }, ((hh, bh) => bh));
        return (0, Ih.jsx)("div", {
          className: dh()("EmoteWheelOverlay PadRadialWheel", bh),
          children: (0, Ih.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * bO.w + "rem",
              height: 2 * bO.w + "rem"
            },
            children: [(0, Ih.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${bO.q} ${bO.q}`,
              children: [Zh.map((hh => (0, Ih.jsx)("path", {
                d: (0, bO.A)(hh, Bh, bO.i, bO.m, bO.o),
                className: dh()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: hh === xh
                }),
                "aria-label": Vh(hh),
                "data-replay-mask-text": (null === vh || void 0 === vh ? void 0 : vh(hh)) || void 0
              }, hh))), (0, Ih.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: bO.i,
                cy: bO.i,
                r: bO.o
              }), (0, Ih.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: bO.i,
                cy: bO.i,
                r: bO.m
              }), null !== xh && (0, Ih.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, bO.A)(xh, Bh, bO.i, bO.m, bO.o)
              })]
            }), Zh.map((hh => {
              const bh = (0, bO.H)(hh, Bh);
              return (0, Ih.jsx)("div", {
                className: dh()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: hh === xh
                }),
                style: {
                  left: `calc(50% + ${bO.e*Math.cos(bh)}rem)`,
                  top: `calc(50% + ${bO.e*Math.sin(bh)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === vh || void 0 === vh ? void 0 : vh(hh)) || void 0,
                children: kh(hh)
              }, hh)
            })), (0, Ih.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Oh
            })]
          })
        })
      },
      VO = EV.i.length,
      kO = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = BO("chat", LB.j), Bh = (0, Tk.q)(), xh = (0, Tk.p)(), kh = hh => void 0 !== xh[EV.i[hh]];
        return (0, kV.h)(LB.g, (() => {
          bh.open || (0, uk.g)() || (0, hO.p)() || "inGame" !== Zh.d.get("gameState") || (0, hB.t)() || !(0, YB.e)() || bh.show()
        })), (0, kV.h)(LB.c, (hh => {
          bh.open && bh.aim(hh, VO)
        })), (0, kV.h)(LB.e, (() => {
          var hh;
          if (!bh.open) return;
          const xh = bh.pickedRef.current;
          null !== xh ? EV.j.claim(performance.now()) && (bh.close(), null === (hh = (0, YB.e)()) || void 0 === hh || hh.sendLine(Bh[xh])) : bh.close()
        })), (0, kV.h)(LB.d, bh.close), bh.open ? (0, Ih.jsx)(xO, {
          className: "QuickChatWheel",
          slotCount: VO,
          picked: bh.picked,
          slotLabel: hh => Bh[hh],
          renderSlot: hh => Bh[hh],
          maskedSlot: kh,
          centre: null === bh.picked ? hh("controller:quickChatPick") : (0, Ih.jsx)("span", {
            "data-replay-mask-text": kh(bh.picked) || void 0,
            children: Bh[bh.picked]
          })
        }) : null
      },
      OO = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = BO("actionButton", hO.r), [Bh, xh] = (0, Lh.useState)([]);
        if ((0, kV.h)(hO.l, (hh => {
            bh.open || (0, uk.g)() || (0, LB.b)() || "inGame" !== Zh.d.get("gameState") || (0, hB.t)() || (xh(hh), bh.show())
          })), (0, kV.h)(hO.e, (hh => {
            bh.open && bh.aim(hh, Bh.length)
          })), (0, kV.h)(hO.i, (() => {
            if (!bh.open) return;
            const hh = bh.pickedRef.current;
            bh.close(), null !== hh && Rh.i.OW(hO.n, Bh[hh])
          })), (0, kV.h)(hO.h, bh.close), !bh.open) return null;
        const kh = null !== bh.picked ? Bh[bh.picked] : null;
        return (0, Ih.jsx)(xO, {
          className: "ActionWheel",
          slotCount: Bh.length,
          picked: bh.picked,
          slotLabel: bh => {
            const xh = Bh[bh];
            return "reload" === xh.kind ? hh("controller:gameplayReload") : "customButton" === xh.kind ? xh.description || xh.icon : "touchButton" === xh.kind && "string" === typeof xh.label ? xh.label : ""
          },
          renderSlot: hh => (0, Ih.jsx)(TV, {
            action: Bh[hh]
          }),
          centre: kh ? (0, Ih.jsx)(TV, {
            action: kh
          }) : hh("controller:actionWheelPick")
        })
      };
    var vO = Bh(87);
    const ZO = () => ((0, Lh.useEffect)((() => {
        var hh, bh;
        const Bh = (0, Xh.m)(document.getElementById("root")),
          xh = (0, Th.d)(),
          Vh = (() => {
            const hh = [Rh.i.subscribe(Gx.d, (() => {
                Ux("blockBreak")
              })), Rh.i.subscribe("damagedByOtherPlayer", (0, ex.m)((() => {
                Ux("damage")
              }))), Rh.i.subscribe("yourAttackHit", (0, ex.m)((hh => {
                let {
                  hitSelf: bh
                } = hh;
                bh || Ux("hit")
              })))],
              bh = Oh.g.onActivePadChanged((hh => {
                hh && Ux("connect")
              }));
            return () => {
              for (const bh of hh) Rh.i.unsubscribe(bh);
              bh()
            }
          })(),
          kh = (() => {
            const hh = new bV({
              getVisitId: hV.m,
              peekVisitId: hV.B,
              readReportedVisitId: () => {
                const hh = ux.g.getItem(BV);
                return "string" === typeof hh ? hh : null
              },
              writeReportedVisitId: hh => {
                ux.g.setItem(BV, hh)
              },
              isPadActive: Th.h,
              getPadFamily: () => {
                var hh, bh;
                return null !== (hh = null === (bh = Oh.g.getActivePad()) || void 0 === bh ? void 0 : bh.family) && void 0 !== hh ? hh : null
              },
              canReport: Mx.isBloxdGa4Ready,
              getInputType: Ex.b,
              report: Mx.logControllerUsedToGtag
            });
            let bh = 0,
              Bh = null;
            const xh = Vh => {
                null === Bh && ("notReady" !== hh.check(Vh) || null !== Bh || bh >= 20 || (bh++, Bh = setTimeout((() => {
                  Bh = null, xh(!1)
                }), 3e3)))
              },
              Vh = Rh.i.subscribe("appManagerUpdated|activeInputDevice", (() => {
                xh(!0)
              })),
              kh = (0, hV.y)((() => {
                bh = 0, xh(!0)
              }));
            return () => {
              Rh.i.unsubscribe(Vh), kh(), null !== Bh && clearTimeout(Bh)
            }
          })(),
          vh = Oh.g.onFrame(((hh, bh, Bh) => {
            const xh = (0, Th.m)(hh, Bh);
            oh.b.dispatch(hh, bh, xh)
          }));
        let nh = null !== (hh = null === (bh = Oh.g.getActivePad()) || void 0 === bh ? void 0 : bh.family) && void 0 !== hh ? hh : null;
        const Hh = Oh.g.onActivePadChanged((hh => {
            var bh, Bh;
            (oh.b.reset(), (0, Th.q)(), Rh.i.OW(Oh.c, hh), (null !== (bh = null === hh || void 0 === hh ? void 0 : hh.family) && void 0 !== bh ? bh : null) !== nh) && (nh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.family) && void 0 !== Bh ? Bh : null, Rh.i.OW(Wh.b, (0, Wh.g)()));
            !hh && (0, Th.h)() && (0, Th.r)(Zh.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          th = () => {
            "visible" !== document.visibilityState && oh.b.clear()
          },
          fh = () => {
            oh.b.clear()
          };
        document.addEventListener("visibilitychange", th), window.addEventListener("blur", fh), Oh.g.start(), (0, Ax.k)();
        const Kh = null;
        return () => {
          Bh(), xh(), Vh(), kh(), vh(), Hh(), document.removeEventListener("visibilitychange", th), window.removeEventListener("blur", fh), Oh.g.stop(), null === Kh || void 0 === Kh || Kh()
        }
      }), []), (0, Ih.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, Ih.jsx)(wV, {}), (0, Ih.jsx)(dV, {}), (0, Ih.jsx)(IV, {}), (0, Ih.jsx)(Ck, {}), (0, Ih.jsx)(Ek, {}), (0, Ih.jsx)(kO, {}), (0, Ih.jsx)(OO, {})]
      })),
      RO = () => vO.featureFlags.useControllerSupport ? (0, Ih.jsx)(ZO, {}) : null;
    var nO = Bh(12902),
      oO = Bh(13600);
    const WO = new Set(Ax.h),
      TO = hh => `${oO.i}${(0,Wh.i)()}/${hh}`,
      HO = hh => {
        if (!(0, oO.h)(hh)) return null;
        const [bh, Bh] = hh.slice(oO.i.length).split("/");
        return (0, nO.d)(bh) && WO.has(Bh) ? (0, Ax.f)(bh, Bh) : null
      };
    var tO = Bh(13602);
    const fO = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Th.u)(), {
          gameState: Bh,
          isUiHidden: xh
        } = (0, Zh.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: kh,
          sneakMode: Oh
        } = (0, Wh.m)(), [vh, Rh] = (0, Lh.useState)(tO.b);
        return (0, kV.h)(mV.r, Rh), bh && !xh && "inGame" === Bh && vh ? (0, Ih.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!kh && (0, Ih.jsx)(oV, {
            glyph: (0, nh.j)("toggle" === Oh ? "sneak" : "sneakToggle")
          }), (0, Ih.jsx)("span", {
            children: hh("controller:gameplaySneaking")
          })]
        }) : null
      },
      XO = 12,
      KO = hh => {
        let {
          trigger: bh,
          className: Bh,
          children: xh
        } = hh;
        const Vh = (0, Lh.useRef)(null);
        return (0, Lh.useEffect)((() => {
          let hh = 0;
          const Bh = (0, Qh.i)(bh, "y"),
            xh = () => {
              hh = requestAnimationFrame(xh);
              const kh = Vh.current;
              if (!kh || null === bh || void 0 === bh || !bh.isConnected) return;
              const {
                left: Oh,
                top: vh
              } = function(hh, bh, Bh) {
                let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const kh = hh.left + hh.width / 2,
                  Oh = Math.max(XO, Bh.width - XO - bh.width),
                  vh = Math.min(Math.max(kh - bh.width / 2, XO), Oh),
                  Zh = Bh.height - xh;
                let Rh = 0,
                  nh = Zh;
                if (Vh) {
                  const hh = Math.max(0, Vh.top),
                    xh = Math.min(Zh, Vh.bottom);
                  xh - hh >= Math.max(Bh.height / 2, bh.height + 24) && (Rh = hh, nh = xh)
                }
                const oh = hh.top + hh.height / 2 < (Rh + nh) / 2 ? nh - XO - bh.height : Rh + XO;
                return {
                  left: vh,
                  top: Math.max(XO, oh)
                }
              }(bh.getBoundingClientRect(), {
                width: kh.offsetWidth,
                height: kh.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Ik)) || 0, null !== Bh && void 0 !== Bh && Bh.isConnected ? Bh.getBoundingClientRect() : null);
              kh.style.transform = `translate3d(${Math.round(Oh)}px, ${Math.round(vh)}px, 0)`, kh.style.visibility = "visible"
            };
          return xh(), () => {
            cancelAnimationFrame(hh)
          }
        }), [bh]), (0, Ih.jsx)("div", {
          ref: Vh,
          className: Bh,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: xh
        })
      };
    var mO = Bh(1835),
      wO = Bh(13611),
      lO = Bh(1924),
      CO = Bh(4909),
      iO = Bh(13616),
      YO = Bh(13621);
    const QO = {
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
      LO = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Th.u)(), Bh = (0, wO.c)(), xh = (0, QV.h)("_tasks"), kh = (0, QV.h)("_availableLeaderboards");
        if (!bh) return null;
        const Oh = (hh => {
          let {
            hasShop: bh,
            hasTasksOrLeaderboards: Bh,
            canInvite: xh
          } = hh;
          const Vh = [];
          return bh && Vh.push("shop"), Bh && Vh.push("tasks"), xh && Vh.push("invite"), Vh.push("leave"), Vh
        })({
          hasShop: Bh,
          hasTasksOrLeaderboards: !(!xh && !kh),
          canInvite: (0, CO.c)()
        });
        return (0, Ih.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Oh.map((bh => {
            const {
              icon: Bh,
              labelKey: xh
            } = QO[bh], Vh = "leave" === bh ? lO.R : lO.c;
            return (0, Ih.jsx)(Vh, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (hh => {
                  switch (hh) {
                    case "shop":
                      return Rh.i.OW(YO.l), void bB.f.openPage(ub.o.SHOP);
                    case "tasks":
                      return void bB.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, CO.i)();
                    case "leave":
                      (0, iO.d)()
                  }
                })(bh)
              },
              children: (0, Ih.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, Ih.jsx)(mO.b, {
                  name: Bh
                }), (0, Ih.jsx)("span", {
                  children: hh(xh)
                })]
              })
            }, bh)
          }))
        })
      };
    var pO = Bh(2610);
    const dO = Hh.v,
      IO = ["forward", "backward", "left", "right", "sprint"],
      JO = hh => hh.ctrlKey || hh.altKey || "Alt" === hh.key || "ArrowUp" === hh.key || "ArrowDown" === hh.key || "Tab" === hh.code || "/" === hh.key || "Slash" === hh.code;
    class SO {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Hh.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(hh) {
        this.armed = hh
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || bh ? !hh.repeat && this.swallowedKeys.delete(hh.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(hh.code),
          continues: !1
        } : "Escape" === hh.key || hh.repeat && !this.swallowedKeys.has(hh.code) ? {
          swallow: !1,
          continues: !1
        } : Bh ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(hh.code), {
          swallow: !0,
          continues: (0, Th.e)(hh)
        })
      }
      onKeyUp(hh) {
        return this.swallowedKeys.delete(hh.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Vh = (0, Hh.q)(hh.values, this.previousHeld),
          kh = null === Bh ? -1 : (0, Hh.l)(Bh),
          Oh = kh >= 0 && Vh[kh] && !this.previousHeld[kh],
          vh = Vh.some(((hh, bh) => hh && !this.previousHeld[bh] && bh !== kh)),
          Zh = Math.hypot(hh.leftStick.x, hh.leftStick.y) >= dO,
          Rh = Math.hypot(hh.rightStick.x, hh.rightStick.y) >= dO,
          nh = Zh && !this.leftStickWasPressed || Rh && !this.rightStickWasPressed;
        this.previousHeld = Vh, this.leftStickWasPressed = Zh, this.rightStickWasPressed = Rh;
        let oh = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, oh = !0);
        const Wh = !bh && Oh && !xh,
          Th = !Wh && this.armed && !bh && (vh || nh);
        return (Wh || Th) && (this.consumeNextFrame = !0, this.consumeAfterContinue = Th, oh = !0), {
          continues: Th,
          back: Wh,
          consumeHeld: oh
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const aO = new Set([...pO.l, ...pO.H]),
      NO = hh => ((hh, bh, Bh) => {
        const xh = Object.keys(bh).filter((xh => !Bh.has(xh) && bh[xh].includes(hh)));
        return xh.length > 0 && xh.every((hh => IO.includes(hh)))
      })(hh, pO.A, aO),
      gO = (hh, bh, Bh) => {
        const xh = new SO,
          Vh = hh => {
            if (!hh.isTrusted) return;
            const {
              swallow: Bh,
              continues: Vh
            } = xh.onKeyDown(hh, !(0, Th.z)(hh) || (0, jx.e)() || (0, hB.t)(), NO(hh.code));
            Bh && (hh.stopImmediatePropagation(), JO(hh) && hh.preventDefault()), Vh && ((0, Th.r)("keyboardMouse"), bh())
          },
          kh = hh => {
            hh.isTrusted && xh.onKeyUp(hh) && (hh.stopImmediatePropagation(), JO(hh) && hh.preventDefault())
          },
          vh = () => {
            xh.forgetKeys()
          };
        window.addEventListener("keydown", Vh, !0), window.addEventListener("keyup", kh, !0), window.addEventListener("blur", vh);
        const Zh = Oh.g.onFrame((hh => {
            const Vh = oh.b.getActiveConsumerName(),
              kh = Bh(),
              Oh = kh ? (0, nh.j)("menuBack") : null,
              vh = null !== Vh && "gameplay" !== Vh,
              {
                continues: Zh,
                back: Rh,
                consumeHeld: Hh
              } = xh.onPadFrame(hh, vh, Oh, (0, Th.k)(hh));
            if (Hh) {
              const hh = (0, Wh.g)().swapSticks ? "right" : "left";
              oh.b.consumeAllHeld(xh.consumeLeavesMoveStick() ? hh : null)
            }
            Rh ? null === kh || void 0 === kh || kh() : Zh && bh()
          })),
          Rh = (0, jx.i)(`pressToContinue:${hh}`, (() => xh.blocksGameplay()));
        return {
          setArmed: hh => {
            xh.setArmed(hh)
          },
          dispose: () => {
            window.removeEventListener("keydown", Vh, !0), window.removeEventListener("keyup", kh, !0), window.removeEventListener("blur", vh), Zh(), Rh()
          }
        }
      };
    var FO = Bh(10949),
      sO = Bh(6930),
      qO = Bh(5858),
      zO = Bh(12906);
    const cO = hh => {
        let {
          text: bh
        } = hh;
        return (0, Ih.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: bh
        })
      },
      DO = hh => {
        let {
          label: bh,
          hint: Bh,
          options: xh,
          value: kh,
          onChange: Oh
        } = hh;
        const {
          t: vh
        } = (0, Vh.D)();
        return (0, Ih.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ih.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, Ih.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, Ih.jsx)("div", {
                className: "SliderText",
                children: bh
              }), Bh && (0, Ih.jsx)("div", {
                className: "ControllerSettingsHint",
                children: Bh
              })]
            }), (0, Ih.jsx)(qO.e, {
              options: xh.map((hh => ({
                label: "label" in hh ? hh.label : vh(hh.labelKey),
                value: hh.value
              }))),
              value: kh,
              onChange: hh => {
                Oh(hh.value)
              }
            })]
          })
        })
      },
      jO = hh => {
        let {
          settingKey: bh,
          label: Bh,
          range: xh,
          format: Vh
        } = hh;
        const kh = (0, Wh.m)();
        return (0, Ih.jsx)(FO.i, {
          name: Bh,
          min: xh.min,
          max: xh.max,
          step: xh.step,
          padStep: xh.step,
          initValue: kh[bh],
          format: Vh,
          onChange: hh => {
            (0, Wh.j)({
              [bh]: (0, zO.u)(hh, xh)
            })
          }
        })
      };
    var eO = Bh(13629),
      GO = Bh(13638);
    const yO = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      PO = hh => hh instanceof DOMException && ("SecurityError" === hh.name || "NotAllowedError" === hh.name),
      rO = hh => {
        const [bh] = [...hh.controllers].sort(((hh, bh) => GO.u[hh] - GO.u[bh]));
        return GO.r[bh]
      },
      UO = hh => {
        (0, eO.c)().allowPhoneMotion().catch((bh => {
          hh && PO(bh) ? hh() : console.warn("Could not enable the motion sensor", bh)
        }))
      },
      AO = hh => {
        let {
          status: bh
        } = hh;
        const {
          t: Bh
        } = (0, Vh.D)(), [xh, kh] = (0, Lh.useState)(null), Oh = `${bh.controllers.join(",")}|${bh.phoneMotion}`;
        (0, Lh.useEffect)((() => {
          kh(null)
        }), [Oh]);
        const vh = () => {
          (0, eO.c)().connectController().then((hh => {
            kh(hh > 0 ? "openFailed" : null)
          })).catch((hh => {
            PO(hh) ? kh("needsClick") : console.warn("Could not connect motion controller", hh)
          }))
        };
        if (bh.hidSupported) {
          let hh = Bh("controller:settingsGyroConnectHint");
          return "needsClick" === xh ? hh = Bh("controller:settingsGyroConnectNeedsClick") : "openFailed" === xh ? hh = Bh("controller:settingsGyroOpenFailed") : bh.controllers.length > 0 && (hh = Bh("controller:settingsGyroConnected", {
            name: rO(bh)
          })), (0, Ih.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, Ih.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, Ih.jsx)("div", {
                className: "ControllerSettingsHint",
                children: hh
              }), (0, Ih.jsx)(lO.c, {
                onClick: vh,
                children: Bh("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === bh.phoneMotion) return (0, Ih.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, Ih.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === xh && (0, Ih.jsx)("div", {
              className: "ControllerSettingsHint",
              children: Bh("controller:settingsGyroAllowNeedsTap")
            }), (0, Ih.jsx)(lO.c, {
              onClick: () => {
                UO((() => {
                  kh("needsTap")
                }))
              },
              children: Bh("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const Zh = "denied" === (Rh = bh.phoneMotion) && (0, vO.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : yO[Rh];
        var Rh;
        return Zh ? (0, Ih.jsx)("div", {
          className: "ControllerSettingsHint",
          children: Bh(Zh)
        }) : null
      },
      MO = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Wh.m)(), Bh = (0, eO.e)(), xh = (0, Th.w)(), kh = !Bh.hidSupported && Bh.phoneSupported && !Bh.padConnected, Oh = (Bh.hidSupported || Bh.phoneSupported) && !kh, vh = (0, nh.j)("pause");
        return (0, Ih.jsxs)(Ih.Fragment, {
          children: [(0, Ih.jsx)(cO, {
            text: hh("controller:settingsGyro")
          }), kh && (0, Ih.jsx)("div", {
            className: "ControllerSettingsHint",
            children: hh("controller:settingsGyroPhoneNeedsController")
          }), !Oh && !kh && (0, Ih.jsx)("div", {
            className: "ControllerSettingsHint",
            children: hh(Bh.hidBlocked || Bh.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Oh && (0, Ih.jsx)(FO.b, {
            label: hh(Bh.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: bh.gyroAiming,
            onClick: hh => {
              var bh, Bh;
              (0, Wh.j)({
                gyroAiming: hh
              });
              const xh = null === (bh = null === (Bh = navigator.userActivation) || void 0 === Bh ? void 0 : Bh.isActive) || void 0 === bh || bh;
              if (!hh || !xh) return;
              const Vh = (0, eO.c)(),
                kh = Vh.getStatus();
              kh.hidSupported ? Vh.connectControllerIfNoneGranted().catch((hh => {
                console.warn("Motion controller picker unavailable", hh)
              })) : "needsPermission" === kh.phoneMotion && UO()
            },
            circleInfoText: hh(Bh.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Oh && Bh.hidSupported && (0, Ih.jsx)("div", {
            className: "ControllerSettingsHint",
            children: hh("controller:settingsGyroSteamHint")
          }), Oh && bh.gyroAiming && (0, Ih.jsxs)(Ih.Fragment, {
            children: [(0, Ih.jsx)(AO, {
              status: Bh
            }), (0, Ih.jsx)(jO, {
              settingKey: "gyroSensitivity",
              label: hh("controller:settingsGyroSensitivity"),
              range: zO.R,
              format: zO.G
            }), (0, Ih.jsx)(DO, {
              label: hh("controller:settingsGyroActivation"),
              hint: "aiming" === bh.gyroActivation && (0, Ih.jsx)(sO.b, {
                text: hh("controller:settingsGyroAimingHint", {
                  button: sO.d
                }),
                glyph: (0, nh.j)("use")
              }),
              options: zO.O,
              value: bh.gyroActivation,
              onChange: hh => {
                (0, Wh.j)({
                  gyroActivation: hh
                })
              }
            }), "button" === bh.gyroActivation && (0, Ih.jsx)(DO, {
              label: hh("controller:settingsGyroButton"),
              hint: hh("controller:settingsGyroButtonHint"),
              options: zO.r.filter((hh => hh !== vh || hh === bh.gyroButton)).map((hh => ({
                label: nV(xh, hh),
                value: hh
              }))),
              value: bh.gyroButton,
              onChange: hh => {
                (0, Wh.j)({
                  gyroButton: hh
                })
              }
            })]
          })]
        })
      };
    var EO = Bh(2150);
    const uO = () => {
      const {
        t: hh
      } = (0, Vh.D)(), bh = (0, Wh.m)(), Bh = (0, Th.w)();
      return (0, Ih.jsxs)(Ih.Fragment, {
        children: [(0, Ih.jsx)(cO, {
          text: hh("controller:settingsAccessibility")
        }), (0, Ih.jsx)(FO.b, {
          label: hh("controller:settingsSwapConfirmBack"),
          checked: (0, nh.K)(bh.swapConfirmBack, Bh),
          onClick: hh => {
            (0, Wh.j)({
              swapConfirmBack: hh === (0, nh.K)(null, Bh) ? null : hh
            }), EO.f.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: hh("controller:settingsSwapConfirmBackInfo")
        }), (0, Ih.jsx)(DO, {
          label: hh("controller:settingsButtonRepeat"),
          hint: hh("controller:settingsButtonRepeatHint"),
          options: zO.o,
          value: bh.buttonRepeat,
          onChange: hh => {
            (0, Wh.j)({
              buttonRepeat: hh
            })
          }
        }), (0, Ih.jsx)(DO, {
          label: hh("controller:settingsTapHoldTime"),
          hint: hh("controller:settingsTapHoldTimeHint"),
          options: zO.sb,
          value: bh.tapHoldTime,
          onChange: hh => {
            (0, Wh.j)({
              tapHoldTime: hh
            })
          }
        }), (0, Ih.jsx)(DO, {
          label: hh("controller:settingsEmoteButton"),
          hint: hh("wheel" === bh.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: zO.B,
          value: bh.emoteButton,
          onChange: hh => {
            (0, Wh.j)({
              emoteButton: hh
            })
          }
        }), (0, Ih.jsx)(DO, {
          label: hh("controller:settingsAttackMode"),
          hint: hh("toggle" === bh.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: zO.m,
          value: bh.attackMode,
          onChange: hh => {
            (0, Wh.j)({
              attackMode: hh
            })
          }
        }), (0, Ih.jsx)(FO.b, {
          label: hh("controller:settingsLargePointer"),
          checked: bh.largePointer,
          onClick: hh => {
            (0, Wh.j)({
              largePointer: hh
            })
          },
          circleInfoText: hh("controller:settingsLargePointerInfo")
        })]
      })
    };
    var hv = Bh(13644);
    const bv = new class {
        constructor(hh) {
          this.router = hh, this.current = null
        }
        claim(hh, bh) {
          const Bh = this.current;
          Bh && (this.current = null, Bh.release(), Bh.onTakenOver());
          const xh = this.router.register({
              ...hh,
              name: "capture"
            }),
            Vh = {
              release: xh,
              onTakenOver: bh
            };
          return this.current = Vh, () => {
            this.current === Vh && (this.current = null), xh()
          }
        }
      }(oh.b),
      Bv = hh => {
        (0, Lh.useEffect)((() => {
          if (!hh) return;
          const bh = hh();
          let Bh = !1;
          const xh = () => {
              Bh || (Bh = !0, bh.onEnd())
            },
            Vh = bv.claim({
              isActive: () => !Bh,
              onFrame: hh => {
                bh.onFrame(hh, xh)
              }
            }, xh),
            kh = void 0 === bh.timeoutMs ? void 0 : window.setTimeout(xh, bh.timeoutMs),
            Oh = hh => {
              "Escape" === hh.key && (hh.preventDefault(), hh.stopPropagation(), xh())
            };
          return window.addEventListener("keydown", Oh, !0), () => {
            Bh = !0, Vh(), window.clearTimeout(kh), window.removeEventListener("keydown", Oh, !0)
          }
        }), [hh])
      },
      xv = hh => {
        let {
          row: bh,
          capturing: Bh,
          onCapture: xh,
          holdFillRef: kh,
          onRebind: Oh,
          swapped: vh
        } = hh;
        const {
          t: Zh
        } = (0, Vh.D)();
        if ("fixed" === bh.kind) return (0, Ih.jsx)(tk.c, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, Ih.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ih.jsx)("div", {
              className: "ControlName",
              children: Zh(bh.labelKey)
            }), (0, Ih.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, Ih.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, Ih.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, Ih.jsx)(oV, {
                    glyph: "move" === bh.stick ? (0, nh.s)() : (0, nh.q)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: Rh
        } = bh, oh = (0, nh.j)(Rh), Wh = (0, nh.k)(Rh), Th = oh !== Wh && (0, nh.d)(Rh, Wh);
        return (0, Ih.jsxs)(tk.c, {
          level: 2,
          surface: "panel",
          className: dh()("ControlRow PadControlRow", {
            Capturing: Bh
          }),
          children: [(0, Ih.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, Ih.jsx)("div", {
              className: "ControlName",
              children: Zh(zO.g[Rh])
            }), (0, Ih.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!Bh && (0, Ih.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, Ih.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    xh(Rh)
                  },
                  children: (0, Ih.jsx)(oV, {
                    glyph: oh
                  })
                }), Th && (0, Ih.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: Zh("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Oh(Rh, Wh)
                  },
                  children: (0, Ih.jsx)(mO.b, {
                    name: "arrows-rotate"
                  })
                })]
              }), Bh && (0, Ih.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, Ih.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, Ih.jsx)("span", {
                    children: Zh("controller:settingsCapturePrompt")
                  }), (0, Ih.jsx)("div", {
                    ref: kh,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, Ih.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    xh(null)
                  },
                  children: "\xd7"
                })]
              }), Bh && (0, Ih.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, Ih.jsx)(sO.b, {
                  text: Zh((0, nh.d)(Rh, (0, nh.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: sO.d
                  }),
                  glyph: (0, nh.j)("menuBack")
                })
              })]
            })]
          }), vh.map((hh => (0, Ih.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, Ih.jsx)(sO.b, {
              text: Zh("controller:settingsSwapNotice", {
                action: Zh(zO.g[hh]),
                button: sO.d
              }),
              glyph: (0, nh.j)(hh)
            })
          }, hh))), Bh && (0, Ih.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${zO.s}ms`
            }
          })]
        })
      },
      Vv = [],
      kv = hh => {
        let {
          layoutSetting: bh
        } = hh;
        const {
          t: Bh
        } = (0, Vh.D)(), xh = (0, Wh.m)();
        (0, Th.w)();
        const kh = (0, Lh.useRef)(null),
          [Oh, vh] = (0, Lh.useState)(null),
          Zh = (0, Lh.useCallback)(((hh, bh) => {
            const Bh = (0, Wh.g)().bindings;
            (0, nh.E)(hh, bh);
            const xh = (0, nh.v)(Bh, hh);
            vh(xh.length > 0 ? {
              action: hh,
              swapped: xh
            } : null)
          }), []),
          [Rh, th] = ((hh, bh) => {
            const [Bh, xh] = (0, Lh.useState)(null), Vh = (0, Lh.useMemo)((() => Bh ? () => {
              const Vh = (0, nh.j)("menuBack"),
                kh = new zO.d(Vh, (0, nh.j)("menuConfirm"), (hh => (0, nh.d)(Bh, hh)));
              return {
                onFrame: (xh, Oh) => {
                  var vh;
                  const Zh = xh.frame.timestampMs,
                    Rh = kh.update({
                      ...xh,
                      isDown: hh => (0, Hh.C)(xh.frame.values, hh)
                    }, Zh);
                  null === (vh = hh.current) || void 0 === vh || vh.style.setProperty("width", 100 * kh.getBindHoldProgress(Zh) + "%"), Rh && ("bind" === Rh.kind ? (oh.b.consumeButton(Rh.button), bh(Bh, Rh.button)) : oh.b.consumeButton(Vh), Oh())
                },
                onEnd: () => {
                  xh(null)
                },
                timeoutMs: zO.s
              }
            } : null), [Bh, hh, bh]);
            return Bv(Vh), [Bh, xh]
          })(kh, Zh),
          fh = hh => {
            hh && vh(null), th(hh)
          };
        (0, Lh.useEffect)((() => {
          if (!Oh) return;
          const hh = window.setTimeout((() => {
            vh(null)
          }), zO.ob);
          return () => {
            window.clearTimeout(hh)
          }
        }), [Oh]);
        const Xh = !xh.swapSticks && 0 === Object.keys(xh.bindings).length;
        return (0, Ih.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, Ih.jsx)("div", {
            className: "SliderText",
            children: Bh("controller:settingsRemap")
          }), (0, Ih.jsx)("div", {
            className: "ControllerSettingsHint",
            children: Bh("controller:settingsRemapHint")
          }), (0, Ih.jsx)(lO.R, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Xh,
            onClick: () => {
              fh(null), vh(null), (0, nh.I)()
            },
            children: Bh("controller:settingsResetAll")
          }), bh, zO.jb.map(((hh, bh) => (0, Ih.jsx)(hv.d, {
            title: Bh(hh.titleKey),
            defaultOpen: 0 === bh,
            children: hh.rows.map((hh => (0, Ih.jsx)(xv, {
              row: hh,
              capturing: "action" === hh.kind && hh.action === Rh,
              onCapture: fh,
              holdFillRef: kh,
              onRebind: Zh,
              swapped: "action" === hh.kind && (null === Oh || void 0 === Oh ? void 0 : Oh.action) === hh.action ? Oh.swapped : Vv
            }, "action" === hh.kind ? hh.action : hh.labelKey)))
          }, hh.titleKey)))]
        })
      },
      Ov = hh => {
        let {
          deadzone: bh,
          dotRef: Bh,
          labelKey: xh
        } = hh;
        const {
          t: kh
        } = (0, Vh.D)();
        return (0, Ih.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, Ih.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, Ih.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * bh + "%",
                height: 100 * bh + "%"
              }
            }), (0, Ih.jsx)("div", {
              ref: Bh,
              className: "ControllerTesterDot"
            })]
          }), (0, Ih.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: kh(xh)
          })]
        })
      },
      vv = (hh, bh, Bh, xh) => {
        var Vh;
        hh && (hh.style.left = 50 + 50 * Math.max(-1, Math.min(1, bh.x)) + "%", hh.style.top = 50 + 50 * Math.max(-1, Math.min(1, bh.y)) + "%", null === (Vh = hh.parentElement) || void 0 === Vh || Vh.classList.toggle("Active", xh || Math.hypot(bh.x, bh.y) > Bh))
      },
      Zv = hh => {
        const bh = {
            deadzone: hh.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          Bh = {
            deadzone: hh.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return hh.swapSticks ? {
          left: Bh,
          right: bh
        } : {
          left: bh,
          right: Bh
        }
      },
      Rv = () => {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (() => {
          const [hh, bh] = (0, Lh.useState)((() => Oh.g.getActivePad()));
          return (0, kV.h)(Oh.c, (() => {
            bh(Oh.g.getActivePad())
          })), hh
        })(), Bh = Zv((0, Wh.m)()), xh = (0, Lh.useRef)(null), kh = (0, Lh.useRef)(null), vh = (0, Lh.useRef)([]), Zh = (0, Lh.useRef)(null), Rh = (0, Lh.useRef)(null), [Th, th] = (hh => {
          const [bh, Bh] = (0, Lh.useState)(!1), xh = (0, Lh.useMemo)((() => bh ? () => {
            const bh = (0, nh.j)("menuBack"),
              xh = new zO.f;
            return {
              onFrame: (Bh, Vh) => {
                var kh;
                const Oh = xh.update({
                  pressed: Bh.wasPressed(bh),
                  held: Bh.isHeld(bh)
                }, Bh.frame.timestampMs);
                null === (kh = hh.current) || void 0 === kh || kh.style.setProperty("width", 100 * Oh + "%"), Oh >= 1 && (oh.b.consumeButton(bh), Vh())
              },
              onEnd: () => {
                Bh(!1)
              }
            }
          } : null), [bh, hh]);
          return Bv(xh), [bh, Bh]
        })(kh);
        (0, Lh.useEffect)((() => {
          const hh = hh => {
            for (const Bh of Hh.U) {
              const bh = (0, Hh.l)(Bh),
                xh = vh.current[bh];
              if (!xh) continue;
              const Vh = hh.values[bh];
              xh.classList.toggle("Pressed", Vh >= Hh.v), (0, Hh.F)(bh) && xh.style.setProperty("--trigger-fill", `${Math.round(100*Vh)}%`)
            }
            const bh = Zv((0, Wh.g)());
            vv(Zh.current, hh.leftStick, bh.left.deadzone, hh.values[(0, Hh.l)("LS")] >= Hh.v), vv(Rh.current, hh.rightStick, bh.right.deadzone, hh.values[(0, Hh.l)("RS")] >= Hh.v)
          };
          return bh || hh((0, Hh.u)()), Oh.g.onFrame(hh)
        }), [bh]), (0, Lh.useEffect)((() => {
          bh || th(!1)
        }), [bh, th]), (0, Lh.useEffect)((() => {
          var hh;
          Th && (null === (hh = xh.current) || void 0 === hh || hh.scrollIntoView({
            block: "nearest"
          }))
        }), [Th]);
        const fh = zO.eb.find((hh => hh.value === (null === bh || void 0 === bh ? void 0 : bh.family)));
        return (0, Ih.jsxs)("div", {
          ref: xh,
          className: dh()("SettingBox ControllerTester", {
            Testing: Th
          }),
          children: [(0, Ih.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, Ih.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [bh && (0, Ih.jsx)("div", {
                children: hh("controller:settingsTesterFamily", {
                  family: fh ? hh(fh.labelKey) : bh.family
                })
              }), bh && (0, Ih.jsx)("div", {
                className: "ControllerTesterPadId",
                children: bh.id
              }), !bh && (0, Ih.jsx)("div", {
                children: hh("controller:settingsTesterNoPad")
              })]
            }), (bh || Th) && (0, Ih.jsx)(lO.c, {
              className: "ControllerTesterToggle",
              onClick: () => {
                th(!Th)
              },
              children: hh(Th ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), bh && !Th && (0, Ih.jsx)("div", {
            className: "ControllerSettingsHint",
            children: hh("controller:settingsTesterHint")
          }), Th && (0, Ih.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, Ih.jsx)(sO.b, {
              text: hh("controller:settingsTesterTesting", {
                button: sO.d
              }),
              glyph: (0, nh.j)("menuBack")
            }), (0, Ih.jsx)("div", {
              ref: kh,
              className: "ControllerTesterExitFill"
            })]
          }), (0, Ih.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, Ih.jsx)(Ov, {
              deadzone: Bh.left.deadzone,
              dotRef: Zh,
              labelKey: Bh.left.labelKey
            }), (0, Ih.jsx)("div", {
              className: "ControllerTesterButtons",
              children: Hh.U.map((hh => {
                const Bh = (0, Hh.l)(hh);
                return (0, Ih.jsx)(tk.c, {
                  level: 2,
                  ref: hh => {
                    vh.current[Bh] = hh
                  },
                  className: (0, Hh.F)(Bh) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, Ih.jsx)(oV, {
                    glyph: hh,
                    family: null === bh || void 0 === bh ? void 0 : bh.family
                  })
                }, hh)
              }))
            }), (0, Ih.jsx)(Ov, {
              deadzone: Bh.right.deadzone,
              dotRef: Rh,
              labelKey: Bh.right.labelKey
            })]
          })]
        })
      },
      nv = (0, Lh.memo)((function() {
        const {
          t: hh
        } = (0, Vh.D)(), bh = (0, Wh.m)(), [Bh, xh] = (0, Lh.useState)(!1);
        return (0, Lh.useEffect)((() => {
          if (!Bh) return;
          const hh = window.setTimeout((() => {
            xh(!1)
          }), zO.ob);
          return () => {
            window.clearTimeout(hh)
          }
        }), [Bh]), (0, Ih.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, Ih.jsx)(cO, {
            text: hh("controller:settingsLook")
          }), (0, Ih.jsx)(jO, {
            settingKey: "lookSensitivityX",
            label: hh("controller:settingsLookSensitivityX"),
            range: zO.mb,
            format: zO.K
          }), (0, Ih.jsx)(jO, {
            settingKey: "lookSensitivityY",
            label: hh("controller:settingsLookSensitivityY"),
            range: zO.mb,
            format: zO.K
          }), (0, Ih.jsx)(jO, {
            settingKey: "aimLookSensitivity",
            label: hh("controller:settingsAimLookSensitivity"),
            range: zO.j,
            format: zO.K
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsLookCurve"),
            hint: hh("controller:settingsLookCurveHint"),
            options: zO._,
            value: bh.lookCurve,
            onChange: hh => {
              (0, Wh.j)({
                lookCurve: hh
              })
            }
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsInvertLookX"),
            checked: bh.invertLookX,
            onClick: hh => {
              (0, Wh.j)({
                invertLookX: hh
              })
            }
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsInvertLookY"),
            checked: bh.invertLookY,
            onClick: hh => {
              (0, Wh.j)({
                invertLookY: hh
              })
            }
          }), (0, Ih.jsx)(jO, {
            settingKey: "lookDeadzone",
            label: hh("controller:settingsLookDeadzone"),
            range: zO.y,
            format: zO.D
          }), (0, Ih.jsx)(MO, {}), (0, Ih.jsx)(cO, {
            text: hh("controller:settingsMovement")
          }), (0, Ih.jsx)(jO, {
            settingKey: "moveDeadzone",
            label: hh("controller:settingsMoveDeadzone"),
            range: zO.y,
            format: zO.D
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsAutoSprint"),
            checked: bh.autoSprint,
            onClick: hh => {
              (0, Wh.j)({
                autoSprint: hh
              })
            },
            circleInfoText: hh("controller:settingsAutoSprintInfo")
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsSneak"),
            options: zO.nb,
            value: bh.sneakMode,
            onChange: hh => {
              (0, Wh.j)({
                sneakMode: hh
              })
            }
          }), (0, Ih.jsx)(cO, {
            text: hh("controller:settingsButtons")
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsPromptFamily"),
            options: zO.eb,
            value: bh.promptFamily,
            onChange: hh => {
              (0, Wh.j)({
                promptFamily: hh
              })
            }
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsHideButtonHints"),
            checked: bh.hideButtonHints,
            onClick: hh => {
              (0, Wh.j)({
                hideButtonHints: hh
              })
            }
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsVibration"),
            checked: bh.vibration,
            onClick: hh => {
              (0, Wh.j)({
                vibration: hh
              }), hh && Ux("preview")
            }
          }), (0, Ih.jsx)(jO, {
            settingKey: "cursorSpeed",
            label: hh("controller:settingsCursorSpeed"),
            range: zO.v,
            format: zO.K
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsCursorMagnetism"),
            checked: bh.cursorMagnetism,
            onClick: hh => {
              (0, Wh.j)({
                cursorMagnetism: hh
              })
            }
          }), (0, Ih.jsx)(FO.b, {
            label: hh("controller:settingsMenuBackToCategories"),
            checked: bh.menuBackToCategories,
            onClick: hh => {
              (0, Wh.j)({
                menuBackToCategories: hh
              })
            }
          }), (0, Ih.jsx)(kv, {
            layoutSetting: (0, Ih.jsxs)(Ih.Fragment, {
              children: [nh.f.map((Bh => (0, Ih.jsx)(FO.b, {
                label: hh(zO.U[Bh]),
                checked: (0, nh.B)(Bh, bh),
                onClick: hh => {
                  xh(!(0, nh.M)(Bh, hh))
                }
              }, Bh))), Bh && (0, Ih.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: hh("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, Ih.jsx)(uO, {}), (0, Ih.jsx)(cO, {
            text: hh("controller:settingsAlternatives")
          }), (0, Ih.jsx)("div", {
            className: "ControllerSettingsHint",
            children: hh("controller:settingsAlternativesHint")
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsMenuNavigation"),
            hint: hh("controller:settingsMenuNavigationHint"),
            options: zO.cb,
            value: bh.menuNavigation,
            onChange: hh => {
              (0, Wh.j)({
                menuNavigation: hh
              })
            }
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsInventoryNavigation"),
            hint: hh("controller:settingsInventoryNavigationHint"),
            options: zO.S,
            value: bh.inventoryNavigation,
            onChange: hh => {
              (0, Wh.j)({
                inventoryNavigation: hh
              })
            }
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsQuickChat"),
            hint: hh("controller:settingsQuickChatHint"),
            options: zO.gb,
            value: bh.quickChat,
            onChange: hh => {
              (0, Wh.j)({
                quickChat: hh
              })
            }
          }), (0, Ih.jsx)(DO, {
            label: hh("controller:settingsLeaderboardButton"),
            hint: hh("controller:settingsLeaderboardButtonHint"),
            options: zO.W,
            value: bh.leaderboardButton,
            onChange: hh => {
              (0, Wh.j)({
                leaderboardButton: hh
              })
            }
          }), (0, Ih.jsx)(cO, {
            text: hh("controller:settingsTester")
          }), (0, Ih.jsx)(Rv, {})]
        })
      }));
    (0, Vh.c)(xh);
    for (const tv of (0, kh.s)()) tv.connected ? Oh.g.handleConnectionEvent(tv) : Oh.g.handleDisconnectionEvent(tv);
    const ov = () => null !== Oh.g.getActivePad(),
      Wv = () => Ub.getState(),
      Tv = () => Ub.isSteppingSlots(),
      Hv = (hh, bh) => {
        const Bh = Dx.getFocused();
        Dx.isActive() && Bh && hh.contains(Bh) && Dx.setFocus(bh, {
          scroll: !1
        })
      }
  },
  12868: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      e: () => Rh
    });
    var xh = Bh(1886),
      Vh = Bh(1883);
    const kh = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Oh = "28de",
      vh = new Set(["1205"]),
      Zh = (hh, bh) => {
        const Bh = (0, xh.c)(hh);
        if ((null === Bh || void 0 === Bh ? void 0 : Bh.vendor) === Oh) return vh.has(Bh.product) ? "steamdeck" : "xbox";
        if (Bh && kh[Bh.vendor]) return kh[Bh.vendor];
        if ((0, Vh.e)(hh)) return "nintendo";
        const Zh = `${hh} ${null!==bh&&void 0!==bh?bh:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(Zh) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(Zh) ? "nintendo" : /steam deck/.test(Zh) ? "steamdeck" : "xbox"
      },
      Rh = hh => {
        var bh;
        return (null === (bh = (0, xh.c)(hh)) || void 0 === bh ? void 0 : bh.vendor) === Oh
      }
  },
  12915: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      c: () => vh
    });
    var xh = Bh(12860);
    const Vh = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      kh = new Set(["capture", "gameplay"]),
      Oh = ["Up", "Down", "Left", "Right"],
      vh = hh => Oh.includes(hh),
      Zh = .25;
    const Rh = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(xh.R).fill(!1), this.previousHeld = new Array(xh.R).fill(!1), this.consumedButtons = new Array(xh.R).fill(!1), this.suppressedReleases = new Array(xh.R).fill(!1), this.wakeOwned = new Array(xh.R).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, xh.u)()
      }
      register(hh) {
        return this.consumers.has(hh.name) && console.warn(`Controller consumer "${hh.name}" registered twice; the newer one replaces it.`), this.consumers.set(hh.name, hh), () => {
          var bh;
          this.consumers.get(hh.name) === hh && (this.activeName === hh.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (bh = this.peek) || void 0 === bh ? void 0 : bh.over) === hh.name && (this.peek = null), this.consumers.delete(hh.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(hh) {
        return this.held[(0, xh.l)(hh)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(xh.R).fill(!1), this.previousHeld = new Array(xh.R).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, xh.u)()
      }
      dispatch(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = hh, this.previousHeld = this.held, this.held = (0, xh.q)(hh.values, this.previousHeld);
        for (let kh = 0; kh < xh.R; kh++) this.suppressedReleases[kh] = !this.held[kh] && this.consumedButtons[kh], this.held[kh] || (this.consumedButtons[kh] = !1), this.wakeOwned[kh] && (this.held[kh] ? (this.consumedButtons[kh] = !0, this.wakeOwned[kh] = !1) : hh.values[kh] < xh.N && (this.wakeOwned[kh] = !1));
        Math.hypot(hh.leftStick.x, hh.leftStick.y) < Zh && (this.leftStickConsumed = !1), Math.hypot(hh.rightStick.x, hh.rightStick.y) < Zh && (this.rightStickConsumed = !1);
        const Vh = this.pickActive();
        if ((null === Vh || void 0 === Vh ? void 0 : Vh.name) !== this.activeName) {
          var Oh, vh, Rh, nh, oh, Wh;
          const hh = this.activeName,
            bh = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            Bh = null !== (Oh = null === Vh || void 0 === Vh || null === (vh = Vh.peek) || void 0 === vh ? void 0 : vh.call(Vh)) && void 0 !== Oh ? Oh : null,
            kh = null === hh && !!Bh && !(null === (Rh = this.consumers.get(Bh.over)) || void 0 === Rh || !Rh.onPeekFrame),
            Zh = Bh && (Bh.over === hh || kh) ? Bh : null,
            Th = null !== this.peek && this.peek.over === (null === Vh || void 0 === Vh ? void 0 : Vh.name) ? this.peek : null;
          this.deactivateCurrent(null !== Zh, null !== Th), this.activeName = null !== (nh = null === Vh || void 0 === Vh ? void 0 : Vh.name) && void 0 !== nh ? nh : null, null === hh || this.handOffPending || this.consumeAllHeld();
          const Hh = null === (oh = null !== Zh && void 0 !== Zh ? Zh : Th) || void 0 === oh ? void 0 : oh.stick;
          "left" === Hh && bh.left ? this.leftStickConsumed = !1 : "right" === Hh && bh.right && (this.rightStickConsumed = !1), this.peek = Zh, Vh || null === hh ? Vh && (null === (Wh = this.idleResume) || void 0 === Wh ? void 0 : Wh.name) === Vh.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: hh,
            left: bh.left && this.leftStickConsumed,
            right: bh.right && this.rightStickConsumed
          }, Vh && (this.idleResume = null);
          for (let Vh = 0; Vh < xh.R; Vh++) this.previousHeld[Vh] && !this.held[Vh] && (this.suppressedReleases[Vh] = !0)
        }
        var Th, Hh;
        (this.handOffPending = !1, Vh) && (Bh && !kh.has(Vh.name) && this.consumeWakePress(Vh), Vh.onFrame(this.buildInput(hh, bh, Bh)), this.peek && (null === (Th = this.consumers.get(this.peek.over)) || void 0 === Th || null === (Hh = Th.onPeekFrame) || void 0 === Hh || Hh.call(Th, this.buildInput(hh, bh, !1, this.peek.stick))))
      }
      consumeWakePress(hh) {
        for (let Vh = 0; Vh < xh.R; Vh++) {
          var bh, Bh;
          const kh = xh.U[Vh];
          (null !== (bh = null === (Bh = hh.wakePressActs) || void 0 === Bh ? void 0 : Bh.call(hh, kh)) && void 0 !== bh ? bh : Oh.includes(kh)) || (this.held[Vh] ? this.consumedButtons[Vh] = !0 : this.lastFrame.values[Vh] >= xh.K && (this.wakeOwned[Vh] = !0))
        }
      }
      pickActive() {
        for (const hh of Vh) {
          const bh = this.consumers.get(hh);
          if (bh && bh.isActive()) return bh
        }
        return null
      }
      deactivateCurrent() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Bh, xh, Vh, kh;
        this.activeName && (null === (Bh = this.consumers.get(this.activeName)) || void 0 === Bh || null === (xh = Bh.onDeactivate) || void 0 === xh || xh.call(Bh, hh));
        this.peek && !bh && (null === (Vh = this.consumers.get(this.peek.over)) || void 0 === Vh || null === (kh = Vh.onDeactivate) || void 0 === kh || kh.call(Vh, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let Vh = 0; Vh < xh.R; Vh++) this.held[Vh] && (this.consumedButtons[Vh] = !0);
        const {
          leftStick: bh,
          rightStick: Bh
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== hh && (this.leftStickConsumed || Math.hypot(bh.x, bh.y) >= Zh), this.rightStickConsumed = "right" !== hh && (this.rightStickConsumed || Math.hypot(Bh.x, Bh.y) >= Zh)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(hh) {
        const bh = (0, xh.l)(hh);
        this.held[bh] && (this.consumedButtons[bh] = !0)
      }
      buildInput(hh, bh, Bh, Vh) {
        const kh = this.held,
          Oh = this.previousHeld,
          vh = Vh ? new Array(xh.R).fill(!0) : [...this.consumedButtons],
          Zh = Vh ? vh : [...this.suppressedReleases],
          Rh = !this.leftStickConsumed && (!Vh || "left" === Vh),
          nh = !this.rightStickConsumed && (!Vh || "right" === Vh);
        return {
          frame: hh,
          dtMs: bh,
          isHeld: hh => {
            const bh = (0, xh.l)(hh);
            return kh[bh] && !vh[bh]
          },
          wasPressed: hh => {
            const bh = (0, xh.l)(hh);
            return kh[bh] && !Oh[bh] && !vh[bh]
          },
          wasReleased: hh => {
            const bh = (0, xh.l)(hh);
            return !kh[bh] && Oh[bh] && !Zh[bh]
          },
          value: bh => {
            const Bh = (0, xh.l)(bh);
            return vh[Bh] ? 0 : hh.values[Bh]
          },
          leftStick: Rh ? hh.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: nh ? hh.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: Bh
        }
      }
    }
  },
  12900: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh.f,
      e: () => Wh.i,
      g: () => ph,
      i: () => dh,
      j: () => Ih,
      m: () => Jh
    });
    var xh = Bh(52),
      Vh = Bh(1046),
      kh = Bh(23),
      Oh = Bh(1910),
      vh = Bh(34),
      Zh = Bh(12902),
      Rh = Bh(12860),
      nh = Bh(12898),
      oh = Bh(12855),
      Wh = Bh(2634),
      Th = Bh(12906);
    const Hh = {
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
      th = "controllerSettings",
      fh = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Xh = ["auto", ...Zh.b],
      Kh = hh => bh => "number" === typeof bh && Number.isFinite(bh) ? (0, Th.u)(bh, hh) : void 0,
      mh = hh => "boolean" === typeof hh ? hh : void 0,
      wh = hh => bh => (0, Vh.h)(hh, bh) ? bh : void 0,
      lh = {
        lookSensitivityX: Kh(Th.mb),
        lookSensitivityY: Kh(Th.mb),
        aimLookSensitivity: Kh(Th.j),
        invertLookX: mh,
        invertLookY: mh,
        lookCurve: wh(Rh.I),
        lookDeadzone: Kh(Th.y),
        moveDeadzone: Kh(Th.y),
        swapSticks: mh,
        autoSprint: mh,
        sneakMode: wh(["toggle", "hold"]),
        tapHoldTime: wh(["short", "medium", "long"]),
        attackMode: wh(["hold", "toggle"]),
        promptFamily: wh(Xh),
        hideButtonHints: mh,
        vibration: mh,
        cursorSpeed: Kh(Th.v),
        cursorMagnetism: mh,
        buttonRepeat: wh(Rh.m),
        largePointer: mh,
        menuBackToCategories: mh,
        swapConfirmBack: mh,
        menuNavigation: wh(["hybrid", "focus", "cursor"]),
        inventoryNavigation: wh(["hybrid", "slot", "cursor"]),
        quickChat: wh(["wheel", "off"]),
        leaderboardButton: wh(["shop", "leaderboard"]),
        gyroAiming: mh,
        gyroSensitivity: Kh(Th.R),
        gyroActivation: wh(["always", "aiming", "button"]),
        gyroButton: wh(Rh.U),
        emoteButton: wh(["tapHold", "wheel"])
      },
      Ch = [{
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
      ih = hh => {
        const bh = {};
        if ("object" !== typeof hh || null === hh) return bh;
        for (const [Bh, xh] of Object.entries(hh)) Object.prototype.hasOwnProperty.call(nh.j, Bh) && (0, Vh.h)(Rh.U, xh) && (bh[Bh] = xh);
        return bh
      },
      Yh = hh => {
        const bh = {};
        for (const Bh of Object.keys(Hh))("bindings" === Bh ? Object.keys(hh.bindings).length > 0 : hh[Bh] !== Hh[Bh]) && (bh[Bh] = hh[Bh]);
        0 !== Object.keys(bh).length ? vh.e.setItem(th, bh) : vh.e.removeItem(th)
      };
    let Qh = (() => {
        const hh = vh.e.getItem(th),
          bh = (hh => {
            const bh = "object" === typeof hh && null !== hh ? hh : {},
              Bh = {
                ...Hh,
                bindings: ih(bh.bindings)
              };
            for (const Vh of Object.keys(lh)) {
              const hh = lh[Vh](bh[Vh]);
              void 0 !== hh && (Bh[Vh] = hh)
            }
            const xh = Object.keys(bh).filter((hh => !!Object.prototype.hasOwnProperty.call(Hh, hh) && ("bindings" === hh ? "object" !== typeof bh.bindings || null === bh.bindings || Object.keys(bh.bindings).length !== Object.keys(Bh.bindings).length : Bh[hh] !== bh[hh])));
            return xh.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${xh.join(", ")}`), Bh
          })(hh);
        return null !== hh && void 0 !== hh && Yh(bh), bh
      })(),
      Lh = {
        ...Qh,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const hh = {},
            bh = new URLSearchParams(window.location.search);
          for (const {
              param: Bh,
              key: xh
            }
            of Ch) {
            const Vh = lh[xh](bh.get(Bh));
            void 0 !== Vh && (hh[xh] = Vh)
          }
          return hh
        })()
      };
    const ph = () => Lh,
      dh = () => {
        var hh, bh;
        const Bh = ph().promptFamily;
        return "auto" !== Bh ? Bh : null !== (hh = null === (bh = oh.g.getActivePad()) || void 0 === bh ? void 0 : bh.family) && void 0 !== hh ? hh : "xbox"
      },
      Ih = hh => {
        const bh = Lh;
        Qh = {
          ...Qh,
          ...hh
        }, Yh(Qh), Lh = {
          ...Lh,
          ...hh
        }, (hh => {
          kh.i.OW(Wh.i, Lh), fh.some((bh => hh[bh] !== Lh[bh])) && kh.i.OW(Wh.f, Lh)
        })(bh)
      },
      Jh = () => {
        const [hh, bh] = (0, xh.useState)(Lh);
        return (0, Oh.h)(Wh.i, bh), hh
      }
  },
  13383: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    const xh = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      Vh = hh => xh.has(hh)
  },
  12855: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh.c,
      g: () => th
    });
    var xh = Bh(12860),
      Vh = Bh(12868),
      kh = Bh(12872),
      Oh = Bh(12881),
      vh = Bh(1869),
      Zh = Bh(1899),
      Rh = Bh(1883),
      nh = Bh(12883),
      oh = Bh(2634);
    const Wh = kh.f.max,
      Th = hh => {
        const bh = new Array(xh.R).fill(0);
        for (let Bh = 0; Bh < xh.R && Bh < hh.buttons.length; Bh++) {
          const Vh = hh.buttons[Bh];
          bh[Bh] = Vh.pressed && !(0, xh.F)(Bh) ? Math.max(Vh.value, xh.v) : Vh.value
        }
        return bh
      },
      Hh = (hh, bh) => {
        var Bh, xh;
        return {
          x: null !== (Bh = hh.axes[bh]) && void 0 !== Bh ? Bh : 0,
          y: null !== (xh = hh.axes[bh + 1]) && void 0 !== xh ? xh : 0
        }
      };
    const th = new class {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oh.e;
        this.readGamepads = hh, this.requireTrustedPads = bh, this.nativeReader = Bh, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, vh.h)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = hh => {
          hh.isTrusted && this.trustedIndices.add(hh.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = hh => {
          this.trustedIndices.delete(hh.gamepad.index)
        }, this.pW = hh => {
          if (this.rafId = 0, !this.running) return;
          const bh = 0 === this.lastTimestampMs ? 16 : Math.min(100, hh - this.lastTimestampMs);
          this.lastTimestampMs = hh;
          try {
            this.poll(hh, bh)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.pW))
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
      onFrame(hh) {
        return this.frameListeners.add(hh), () => {
          this.frameListeners.delete(hh)
        }
      }
      onActivePadChanged(hh) {
        return this.connectionListeners.add(hh), () => {
          this.connectionListeners.delete(hh)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(hh) {
        return this.connectedListeners.add(hh), () => {
          this.connectedListeners.delete(hh)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const hh = this.readPads()[this.activeInfo.index],
          bh = hh ? this.readPad(hh) : null;
        return bh && bh.id === this.activeInfo.id ? hh : null
      }
      poll(hh, bh) {
        var Bh, Vh;
        const Oh = this.readPads();
        let vh = null,
          Zh = !1;
        const Rh = [],
          nh = Math.max(Oh.length, this.slots.length);
        for (let mh = 0; mh < nh; mh++) {
          var oh;
          const bh = mh < Oh.length ? Oh[mh] : null,
            Bh = bh ? this.readPad(bh) : null;
          if (!Bh || !Bh.connected || !this.isUsable(Bh)) {
            this.slots[mh] = null;
            continue
          }
          let Vh = this.slots[mh];
          Vh && Vh.id === Bh.id || (Vh = {
            id: Bh.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new kh.b,
            rightRest: new kh.b
          }, this.slots[mh] = Vh);
          const nh = Hh(Bh, 0),
            th = Hh(Bh, 2),
            fh = "standard" === Bh.mapping ? 0 : kh.i,
            Xh = null === Vh.lastPollMs ? 0 : Math.min(Math.max(0, hh - Vh.lastPollMs), kh.h);
          Vh.lastPollMs = hh, Vh.leftInBandMs = Math.hypot(nh.x, nh.y) < Wh ? null === Vh.leftInBandMs ? 0 : Vh.leftInBandMs + Xh : null, Vh.rightInBandMs = Math.hypot(th.x, th.y) < Wh ? null === Vh.rightInBandMs ? 0 : Vh.rightInBandMs + Xh : null, !Vh.leftSettled && null !== Vh.leftInBandMs && Vh.leftInBandMs >= fh && (Vh.leftSettled = !0), !Vh.rightSettled && null !== Vh.rightInBandMs && Vh.rightInBandMs >= fh && (Vh.rightSettled = !0), Vh.leftRest.observe(nh, hh), Vh.rightRest.observe(th, hh);
          const Kh = Th(Bh),
            wh = (0, xh.q)(Kh, Vh.held),
            lh = Vh.held,
            Ch = wh.map(((hh, bh) => hh && !lh[bh]));
          Vh.held = wh;
          const ih = {
            pad: Bh,
            slot: Vh,
            values: Kh
          };
          mh === (null === (oh = this.activeInfo) || void 0 === oh ? void 0 : oh.index) && Bh.id === this.activeInfo.id ? (vh = ih, Zh = Ch.includes(!0)) : Ch.includes(!0) && Rh.push({
            polled: ih,
            rose: Ch
          })
        }
        const th = this.slots.some((hh => null !== hh));
        if (th !== this.anyPadConnected) {
          this.anyPadConnected = th;
          for (const hh of this.connectedListeners) hh()
        }
        const fh = null !== (Bh = null === (Vh = vh) || void 0 === Vh ? void 0 : Vh.slot.held) && void 0 !== Bh ? Bh : [],
          Xh = Zh ? void 0 : Rh.find((hh => {
            let {
              rose: bh
            } = hh;
            return bh.some(((hh, bh) => hh && !fh[bh]))
          }));
        if (Xh ? (vh = Xh.polled, this.setActive(Xh.polled.pad)) : this.activeInfo && !vh && this.setActive(null), !vh || !this.activeInfo) return;
        const Kh = ((hh, bh) => {
          let {
            pad: Bh,
            slot: Vh,
            values: kh
          } = hh;
          const Oh = (0, xh.u)(bh);
          return Oh.values = kh, Vh.leftSettled && (Oh.leftStick = Vh.leftRest.apply(Hh(Bh, 0))), Vh.rightSettled && (Oh.rightStick = Vh.rightRest.apply(Hh(Bh, 2))), Oh
        })(vh, hh);
        for (const xh of this.frameListeners) xh(Kh, bh, this.activeInfo)
      }
      readPad(hh) {
        const bh = this.readSnapshot(hh);
        return bh && (0, Rh.f)(bh) ? (0, nh.d)(bh) : bh
      }
      readSnapshot(hh) {
        if (this.nativeReader) try {
          return this.nativeReader(hh)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, Oh.k)(hh)
      }
      isUsable(hh) {
        if ((0, vh.k)(hh.id)) return !1;
        const bh = !this.requireTrustedPads || this.trustedIndices.has(hh.index);
        return (0, vh.d)(hh, this.androidChromium) ? bh : (this.warnedNonStandardIds.has(hh.id) || (this.warnedNonStandardIds.add(hh.id), console.warn(`Controller "${hh.id}" has no standard button mapping, so it is ignored.`)), bh && (0, Zh.e)(hh), !1)
      }
      setActive(hh) {
        this.activeInfo = hh ? {
          index: hh.index,
          id: hh.id,
          family: (0, Vh.d)(hh.id, hh.vendorName)
        } : null;
        for (const bh of this.connectionListeners) bh(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (hh) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", hh)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.pW))
      }
    }(Oh.i, !0);
    th.listenForConnections()
  },
  13393: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = {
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
  13492: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh
    });
    var xh = Bh(23),
      Vh = Bh(13487);
    let kh = !1;
    const Oh = () => kh,
      vh = hh => {
        hh !== kh && (kh = hh, xh.i.OW(Vh.k, kh))
      }
  },
  13490: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Zh
    });
    var xh = Bh(23),
      Vh = Bh(13487);
    let kh = null,
      Oh = 0;
    const vh = () => kh,
      Zh = hh => {
        null === hh && null === kh || (kh = null === hh ? null : {
          id: ++Oh,
          holdMs: hh
        }, xh.i.OW(Vh.n, kh))
      }
  },
  13496: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      i: () => vh
    });
    var xh = Bh(23),
      Vh = Bh(13487);
    let kh = !1;
    const Oh = () => kh,
      vh = hh => {
        hh !== kh && (kh = hh, xh.i.OW(Vh.p, kh))
      }
  },
  13602: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      f: () => vh
    });
    var xh = Bh(23),
      Vh = Bh(13487);
    let kh = !1;
    const Oh = () => kh,
      vh = hh => {
        hh !== kh && (kh = hh, xh.i.OW(Vh.r, kh))
      }
  },
  13432: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    class xh {
      constructor() {
        this.downAtMs = null
      }
      update(hh, bh, Bh, xh) {
        if (hh) return this.downAtMs = Bh, null;
        if (null === this.downAtMs) return null;
        const Vh = Bh - this.downAtMs >= xh;
        return bh ? Vh ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, Vh ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12936: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh,
      f: () => Wh,
      h: () => vh,
      k: () => mh,
      l: () => Kh
    });
    var xh = Bh(34),
      Vh = Bh(12902),
      kh = Bh(12860);
    const Oh = (() => {
        try {
          return Bh(12939)
        } catch {
          return null
        }
      })(),
      vh = [...kh.U, "LeftStick", "RightStick"],
      Zh = new Map,
      Rh = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      nh = (new Set(Object.values(Rh)), {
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
      oh = (hh, bh) => {
        var Bh, xh;
        return null !== (Bh = null === (xh = nh[Rh[hh]]) || void 0 === xh ? void 0 : xh[bh]) && void 0 !== Bh ? Bh : 1
      },
      Wh = (hh, bh) => {
        const Bh = `./${Rh[hh]}/${bh}.svg`;
        let xh = Zh.get(Bh);
        return void 0 === xh && (xh = Oh ? Oh(Bh) : "", Zh.set(Bh, xh)), xh
      },
      Th = new Set,
      Hh = [],
      th = hh => {
        if (!Th.has(hh)) {
          Th.add(hh);
          for (const bh of vh) {
            const Bh = Wh(hh, bh);
            if (Bh) {
              const hh = new Image;
              hh.crossOrigin = "anonymous", hh.src = Bh, Hh.push(hh)
            }
          }
        }
      },
      fh = "controllerGlyphFamily";
    let Xh = null;
    const Kh = hh => {
        hh !== Xh && (Xh = hh, xh.e.setItem(fh, hh), th(hh))
      },
      mh = () => {
        const hh = xh.e.getItem(fh);
        (0, Vh.d)(hh) && hh !== Xh && (Xh = hh, th(hh))
      }
  },
  13629: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => qh,
      e: () => zh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(1910),
      Oh = Bh(12890),
      vh = Bh(12855),
      Zh = Bh(12915),
      Rh = Bh(12900);
    const nh = {
        x: 0,
        y: 0,
        z: 0
      },
      oh = Math.PI / 180,
      Wh = hh => Math.hypot(hh.x, hh.y, hh.z),
      Th = (hh, bh) => ({
        x: hh.x * bh,
        y: hh.y * bh,
        z: hh.z * bh
      }),
      Hh = (hh, bh) => ({
        x: hh.x + bh.x,
        y: hh.y + bh.y,
        z: hh.z + bh.z
      }),
      th = (hh, bh) => ({
        x: hh.x - bh.x,
        y: hh.y - bh.y,
        z: hh.z - bh.z
      }),
      fh = hh => {
        const bh = Wh(hh);
        return 0 === bh ? nh : Th(hh, 1 / bh)
      },
      Xh = hh => ({
        min: {
          ...hh
        },
        max: {
          ...hh
        }
      }),
      Kh = (hh, bh) => ({
        min: {
          x: Math.min(hh.min.x, bh.x),
          y: Math.min(hh.min.y, bh.y),
          z: Math.min(hh.min.z, bh.z)
        },
        max: {
          x: Math.max(hh.max.x, bh.x),
          y: Math.max(hh.max.y, bh.y),
          z: Math.max(hh.max.z, bh.z)
        }
      }),
      mh = (hh, bh) => hh.max.x - hh.min.x <= bh && hh.max.y - hh.min.y <= bh && hh.max.z - hh.min.z <= bh;
    class wh {
      constructor() {
        this.bias = nh, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = nh, this.windowSec = 0
      }
      update(hh) {
        const bh = this.gyroRange ? Kh(this.gyroRange, hh.gyro) : Xh(hh.gyro),
          Bh = hh.accel ? this.accelRange ? Kh(this.accelRange, hh.accel) : Xh(hh.accel) : null;
        if (!mh(bh, 1) || Bh && !mh(Bh, .01)) return void this.restartWindow(hh);
        if (this.gyroRange = bh, this.accelRange = Bh, this.sum = Hh(this.sum, Th(hh.gyro, hh.dtSec)), this.windowSec += hh.dtSec, this.windowSec < 1) return;
        const xh = Th(this.sum, 1 / this.windowSec);
        if (Wh(xh) > 5) return;
        const Vh = th(xh, this.bias);
        let kh = 0;
        !this.calibrated || this.windowSec >= 3 ? kh = 1 : Wh(Vh) <= 1 && (kh = Math.min(1, hh.dtSec / 1)), this.bias = Hh(this.bias, Th(Vh, kh)), this.calibrated = this.calibrated || kh > 0
      }
      correct(hh) {
        return th(hh, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = nh, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = nh, this.windowSec = 0
      }
      restartWindow(hh) {
        this.gyroRange = Xh(hh.gyro), this.accelRange = hh.accel ? Xh(hh.accel) : null, this.sum = nh, this.windowSec = 0
      }
    }
    class lh {
      constructor() {
        this.down = null
      }
      update(hh, bh, Bh) {
        const xh = fh(Th(bh, -1));
        if (!this.down) return this.down = xh, xh;
        const Vh = Th(hh, oh * Bh),
          kh = this.down,
          Oh = {
            x: kh.x - (Vh.y * kh.z - Vh.z * kh.y),
            y: kh.y - (Vh.z * kh.x - Vh.x * kh.z),
            z: kh.z - (Vh.x * kh.y - Vh.y * kh.x)
          },
          vh = 0 === Wh(xh) ? 0 : Math.min(1, Bh / .25);
        var Zh, Rh;
        return this.down = fh((Rh = vh, Hh(Zh = Oh, Th(th(xh, Zh), Rh)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class Ch {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(hh, bh, Bh) {
        const xh = Math.hypot(hh, bh),
          Vh = Math.max(0, Math.min(1, (xh - 2) / 2)),
          kh = {
            yaw: hh * (1 - Vh),
            pitch: bh * (1 - Vh),
            dtSec: Bh
          };
        for (this.entries.push(kh), this.windowSec += Bh; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Oh = 0,
          vh = 0;
        for (const Rh of this.entries) Oh += Rh.yaw * Rh.dtSec, vh += Rh.pitch * Rh.dtSec;
        const Zh = this.windowSec > 0 ? {
          yaw: Oh / this.windowSec,
          pitch: vh / this.windowSec
        } : {
          yaw: kh.yaw,
          pitch: kh.pitch
        };
        return {
          yaw: hh * Vh + Zh.yaw,
          pitch: bh * Vh + Zh.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class ih {
      constructor() {
        this.calibrator = new wh, this.gravity = new lh, this.smoother = new Ch
      }
      process(hh, bh, Bh) {
        const xh = Math.max(0, Math.min(.05, bh));
        this.calibrator.update({
          ...hh,
          dtSec: xh
        });
        const Vh = this.calibrator.correct(hh.gyro);
        let kh = Vh.y;
        "player" === Bh && hh.accel && (kh = ((hh, bh) => {
          const Bh = hh.y * bh.y + hh.z * bh.z;
          return -Math.sign(Bh) * Math.min(1.41 * Math.abs(Bh), Math.hypot(hh.y, hh.z))
        })(Vh, this.gravity.update(Vh, hh.accel, xh)));
        const Oh = this.smoother.apply(kh, Vh.x, xh),
          vh = ((hh, bh) => {
            const Bh = Math.hypot(hh, bh);
            if (Bh >= 1) return {
              yaw: hh,
              pitch: bh
            };
            const xh = Bh / 1;
            return {
              yaw: hh * xh,
              pitch: bh * xh
            }
          })(Oh.yaw, Oh.pitch);
        return {
          yawDeg: vh.yaw * xh,
          pitchDeg: vh.pitch * xh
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
    const Yh = (hh, bh) => {
      var Bh, xh, Vh;
      const kh = bh * oh,
        Oh = null !== (Bh = hh.beta) && void 0 !== Bh ? Bh : 0,
        vh = null !== (xh = hh.gamma) && void 0 !== xh ? xh : 0;
      return {
        x: Oh * Math.cos(kh) - vh * Math.sin(kh),
        y: Oh * Math.sin(kh) + vh * Math.cos(kh),
        z: null !== (Vh = hh.alpha) && void 0 !== Vh ? Vh : 0
      }
    };
    var Qh = Bh(13638);
    class Lh {
      constructor(hh, bh, Bh) {
        this.hid = hh, this.sink = bh, this.onControllersChanged = Bh, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = hh => {
          this.openController(hh.device).catch((hh => {
            console.warn("Could not open motion controller", hh)
          }))
        }, this.onDisconnect = hh => {
          this.opening.has(hh.device) && this.disconnectedWhileOpening.add(hh.device);
          const bh = this.controllers.get(hh.device);
          bh && (this.forget(bh), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const hh = await this.hid.getDevices();
        for (const bh of hh) await this.openController(bh).catch((hh => {
          console.warn("Could not open motion controller", hh)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const hh of [...this.controllers.values()]) this.forget(hh);
        this.onControllersChanged()
      }
      async request() {
        const hh = await this.hid.requestDevice({
          filters: Qh.n
        });
        let bh = 0;
        for (const Bh of hh) await this.openController(Bh).catch((hh => {
          console.warn("Could not open motion controller", hh), bh++
        }));
        return bh
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((hh => null !== (0, Qh.g)(hh.vendorId, hh.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((hh => hh.kind))
      }
      forget(hh) {
        hh.device.removeEventListener("inputreport", hh.onReport), this.controllers.get(hh.device) === hh && this.controllers.delete(hh.device)
      }
      async openController(hh) {
        const bh = (0, Qh.g)(hh.vendorId, hh.productId);
        if (!bh || !this.running || this.controllers.has(hh) || this.opening.has(hh)) return;
        this.opening.add(hh);
        let Bh = !1;
        try {
          hh.opened || await hh.open()
        } finally {
          this.opening.delete(hh), Bh = this.disconnectedWhileOpening.delete(hh)
        }
        if (Bh) return void hh.close().catch((hh => {
          console.debug("Could not close an unplugged motion controller", hh)
        }));
        if (!this.running) return;
        const xh = {
          device: hh,
          kind: bh,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: hh => {
            this.onReport(xh, hh)
          }
        };
        this.controllers.set(hh, xh), hh.addEventListener("inputreport", xh.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(xh)
        } catch (Vh) {
          console.warn(`Could not turn on motion for ${bh}`, Vh), this.controllers.get(hh) === xh && (this.forget(xh), this.onControllersChanged())
        }
      }
      async enableMotion(hh) {
        let {
          device: bh,
          kind: Bh
        } = hh;
        if ((0, Qh.j)(Bh))
          for (const xh of Qh.B[Bh]) await bh.receiveFeatureReport(xh).catch((hh => {
            console.debug(`Motion controller feature report ${xh} unavailable`, hh)
          }));
        else
          for (let xh = 0; xh < 2; xh++)
            for (const {
                subcommand: hh,
                args: Bh
              }
              of Qh.D) await bh.sendReport(Qh.E, (0, Qh.e)(this.switchPacketCounter++, hh, Bh)), await new Promise((hh => {
              setTimeout(hh, 60)
            }))
      }
      onReport(hh, bh) {
        const Bh = (0, Qh.w)(hh.kind, bh.reportId, bh.data, hh.device.productId);
        if (!Bh) return;
        const xh = null === hh.lastEventMs ? 0 : (bh.timeStamp - hh.lastEventMs) / 1e3;
        hh.lastEventMs = bh.timeStamp;
        let Vh = Bh.dtSec;
        if (null !== Vh && xh > 0 && (Vh = Math.max(.001, Math.min(.017, xh / Bh.readings.length))), null === Vh && null !== Bh.sensorClock && (0, Qh.j)(hh.kind)) {
          const bh = (0, Qh.y)(hh.kind, hh.lastClock, Bh.sensorClock);
          hh.lastClock = Bh.sensorClock, Vh = 0 === bh ? null : bh
        }
        if (hh.lastReadingMs = bh.timeStamp, this.isPreferred(hh, bh.timeStamp))
          for (const Oh of Bh.readings) {
            var kh;
            this.sink(Oh, null !== (kh = Vh) && void 0 !== kh ? kh : xh, `hid${hh.openedOrder}`)
          }
      }
      isPreferred(hh, bh) {
        const Bh = hh => 1e6 * Qh.u[hh.kind] + hh.openedOrder;
        for (const xh of this.controllers.values())
          if (xh !== hh && bh - xh.lastReadingMs < 500 && Bh(xh) < Bh(hh)) return !1;
        return !0
      }
    }
    var ph = Bh(87);
    const dh = () => DeviceMotionEvent,
      Ih = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, ph.isMobile)(),
      Jh = () => {
        var hh;
        const bh = null === (hh = window.screen.orientation) || void 0 === hh ? void 0 : hh.angle;
        return "number" === typeof bh ? bh : "number" === typeof window.orientation ? window.orientation : 0
      };
    class Sh {
      constructor(hh, bh) {
        this.sink = hh, this.onStateChanged = bh, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((hh => {
            console.warn("Could not enable the motion sensor", hh)
          }))
        }, this.onMotion = hh => {
          const bh = hh.rotationRate;
          if (!bh || null === bh.alpha && null === bh.beta && null === bh.gamma) return;
          const Bh = null === this.lastEventMs ? 0 : (hh.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = hh.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: Yh(bh, Jh()),
            accel: null
          }, Bh, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof dh().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const hh = dh().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof hh) return void this.listen();
        let bh;
        this.disarmGestureRequest();
        try {
          bh = await hh.call(DeviceMotionEvent)
        } catch (Bh) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), Bh
        }
        this.wanted && ("granted" === bh ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(hh) {
        this.state !== hh && (this.state = hh, this.onStateChanged())
      }
    }
    const ah = "controllerGyroStatusChanged",
      Nh = {
        YF: 0,
        SF: 0
      },
      gh = hh => {
        var bh, Bh;
        return "undefined" === typeof document || (null === (bh = null === (Bh = document.featurePolicy) || void 0 === Bh ? void 0 : Bh.allowsFeature(hh)) || void 0 === bh || bh)
      };
    class Fh {
      constructor() {
        this.processor = new ih, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = hh => {
          const bh = hh.gyroAiming && vh.g.hasConnectedPad();
          var Bh, xh;
          bh !== this.phoneRunning && (this.phoneRunning = bh, bh ? null === (Bh = this.phone) || void 0 === Bh || Bh.start() : null === (xh = this.phone) || void 0 === xh || xh.stop());
          if (hh.gyroAiming !== this.running) {
            var Vh, kh;
            if (this.running = hh.gyroAiming, this.running) null === (Vh = this.hid) || void 0 === Vh || Vh.start().catch((hh => {
              console.warn("Could not open motion controllers", hh)
            }));
            else null === (kh = this.hid) || void 0 === kh || kh.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          Vh.i.OW(ah, this.getStatus())
        };
        const hh = (() => {
            var hh;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (hh = navigator.hid) && void 0 !== hh ? hh : null
          })(),
          bh = gh("hid");
        this.hidBlocked = null !== hh && !bh, this.hid = hh && bh ? new Lh(hh, ((hh, bh, Bh) => {
          this.lastHidReadingMs = performance.now(), this.feed(hh, bh, "player", Bh)
        }), this.publishStatus) : null;
        const Bh = gh("accelerometer") && gh("gyroscope");
        this.phoneBlocked = Ih() && !Bh, this.phone = Ih() && Bh ? new Sh(((hh, bh, Bh) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(hh, bh, "local", Bh)
        }), this.publishStatus) : null, Vh.i.subscribe(Rh.e, this.syncWithSettings), vh.g.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, Rh.g)()), this.publishStatus()
        })), this.syncWithSettings((0, Rh.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var hh, bh, Bh, xh;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (hh = null === (bh = this.hid) || void 0 === bh ? void 0 : bh.getConnectedKinds()) && void 0 !== hh ? hh : [],
          phoneMotion: null !== (Bh = null === (xh = this.phone) || void 0 === xh ? void 0 : xh.getState()) && void 0 !== Bh ? Bh : "off",
          padConnected: vh.g.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var hh;
        await (null === (hh = this.phone) || void 0 === hh ? void 0 : hh.requestPermission())
      }
      drainLookDelta() {
        const hh = performance.now();
        hh - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = hh;
        const bh = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const Bh = (0, Rh.g)();
        return Bh.gyroAiming && (hh => {
          let {
            activation: bh,
            isHeld: Bh,
            useButton: xh,
            gyroButton: Vh
          } = hh;
          return "always" === bh || Bh("aiming" === bh ? xh : Vh)
        })({
          activation: Bh.gyroActivation,
          isHeld: hh => Zh.b.isButtonHeld(hh),
          useButton: (0, Oh.j)("use"),
          gyroButton: Bh.gyroButton
        }) ? ((hh, bh) => ({
          YF: -hh.yawDeg * bh * oh,
          SF: -hh.pitchDeg * bh * oh
        }))(bh, Bh.gyroSensitivity) : Nh
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(hh, bh) {
        this.feed(hh, bh, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(hh, bh, Bh, xh) {
        this.source !== xh && (this.processor.reset(), this.source = xh);
        const Vh = this.processor.process(hh, bh, Bh);
        this.pendingYawDeg += Vh.yawDeg, this.pendingPitchDeg += Vh.pitchDeg
      }
    }
    let sh = null;
    const qh = () => (sh || (sh = new Fh), sh),
      zh = () => {
        const [hh, bh] = (0, xh.useState)((() => qh().getStatus()));
        return (0, kh.h)(ah, bh), (0, xh.useEffect)((() => {
          bh(qh().getStatus())
        }), []), hh
      }
  },
  13638: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => ih,
      D: () => Ch,
      E: () => mh,
      e: () => lh,
      g: () => Zh,
      j: () => xh,
      n: () => vh,
      r: () => Rh,
      u: () => nh,
      w: () => Kh,
      y: () => fh
    });
    const xh = hh => "dualShock4" === hh || "dualSense" === hh,
      Vh = 1356,
      kh = 1406,
      Oh = [{
        vendorId: Vh,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: Vh,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: Vh,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: Vh,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: Vh,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: kh,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: kh,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: kh,
        productId: 8199,
        kind: "joyConRight"
      }],
      vh = Oh.map((hh => {
        let {
          vendorId: bh,
          productId: Bh
        } = hh;
        return {
          vendorId: bh,
          productId: Bh
        }
      })),
      Zh = (hh, bh) => {
        var Bh, xh;
        return null !== (Bh = null === (xh = Oh.find((Bh => Bh.vendorId === hh && Bh.productId === bh))) || void 0 === xh ? void 0 : xh.kind) && void 0 !== Bh ? Bh : null
      },
      Rh = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      nh = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      oh = 2e3 / 32767,
      Wh = 1 / 8192,
      Th = 936 / 13371,
      Hh = (hh, bh, Bh) => ({
        x: hh.getInt16(bh, !0) * Bh,
        y: hh.getInt16(bh + 2, !0) * Bh,
        z: hh.getInt16(bh + 4, !0) * Bh
      }),
      th = hh => 0 === hh.x && 0 === hh.y && 0 === hh.z,
      fh = (hh, bh, Bh) => null === bh ? null : "dualShock4" === hh ? 16 * (Bh - bh & 65535) / 3 / 1e6 : (Bh - bh >>> 0) / 3 / 1e6,
      Xh = (hh, bh) => "joyConRight" === bh ? {
        x: hh.y,
        y: -hh.z,
        z: -hh.x
      } : {
        x: -hh.y,
        y: hh.z,
        z: -hh.x
      },
      Kh = (hh, bh, Bh, Vh) => xh(hh) ? ((hh, bh, Bh, xh) => {
        const Vh = ((hh, bh, Bh) => "dualShock4" === hh ? 1 === bh && Bh >= 63 ? 0 : 17 === bh && Bh >= 65 ? 2 : null : 1 === bh && Bh >= 62 ? 0 : 49 === bh && Bh >= 63 ? 1 : null)(hh, bh, Bh.byteLength);
        if (null === Vh) return null;
        if (2976 === xh && 1 === bh && 0 !== (4 & Bh.getUint8(30))) return null;
        const kh = Vh + ("dualShock4" === hh ? 12 : 15),
          Oh = Hh(Bh, kh, oh),
          vh = Hh(Bh, kh + 6, Wh);
        return th(Oh) && th(vh) ? null : {
          readings: [{
            gyro: Oh,
            accel: vh
          }],
          dtSec: null,
          sensorClock: "dualShock4" === hh ? Bh.getUint16(Vh + 9, !0) : Bh.getUint32(Vh + 27, !0)
        }
      })(hh, bh, Bh, Vh) : ((hh, bh, Bh) => {
        if (48 !== bh && 49 !== bh || Bh.byteLength < 48) return null;
        const xh = [];
        for (let Vh = 0; Vh < 3; Vh++) {
          const bh = Hh(Bh, 12 + 12 * Vh, 244e-6),
            kh = Hh(Bh, 18 + 12 * Vh, Th);
          if (th(kh) && th(bh)) return null;
          xh.push({
            gyro: Xh(kh, hh),
            accel: Xh(bh, hh)
          })
        }
        return {
          readings: xh,
          dtSec: .005,
          sensorClock: null
        }
      })(hh, bh, Bh),
      mh = 1,
      wh = [0, 1, 64, 64, 0, 1, 64, 64],
      lh = (hh, bh, Bh) => new Uint8Array([15 & hh, ...wh, bh, ...Bh]),
      Ch = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      ih = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12918: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Fh,
      d: () => eh,
      e: () => Ch,
      h: () => Th.i,
      k: () => zh,
      m: () => qh,
      n: () => ih,
      q: () => ch,
      r: () => Th.o,
      u: () => Th.w,
      w: () => Gh,
      z: () => Th.B,
      D: () => Sh
    });
    var xh = Bh(52),
      Vh = Bh(19),
      kh = Bh(23),
      Oh = Bh(1910),
      vh = Bh(1578),
      Zh = Bh(12900),
      Rh = Bh(12927),
      nh = Bh(12868),
      oh = Bh(12855),
      Wh = Bh(12936),
      Th = Bh(1851),
      Hh = Bh(12860),
      th = Bh(13383),
      fh = Bh(7297),
      Xh = Bh(757);
    class Kh {
      constructor(hh) {
        this.deps = hh, this.pads = new Map
      }
      observe(hh, bh, Bh) {
        if (!this.deps.touchOnly) return;
        const xh = this.pads.get(bh.id);
        "proven" !== xh && Bh ? (this.pads.set(bh.id, "proven"), void 0 !== xh && this.deps.onReleased(bh, hh, hh.timestampMs - xh)) : void 0 === xh && (this.pads.set(bh.id, hh.timestampMs), this.deps.onHeld(bh, hh)), this.deps.setMayHide("proven" === this.pads.get(bh.id))
      }
    }
    const mh = hh => hh.values.flatMap(((hh, bh) => hh >= Hh.K ? [String(bh)] : [])).join(",") || "none",
      wh = (hh, bh, xh, Vh, kh) => {
        const Oh = (0, Th.e)(),
          vh = document.visibilityState,
          Zh = document.hasFocus(),
          Rh = "held" === hh ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => Bh(6229))), Promise.resolve().then((() => Bh(1600))), Promise.resolve().then((() => Bh(810)))]).then((Bh => {
          let [{
            logControllerHudHoldToGtag: nh
          }, {
            logClientLineFromEveryPage: oh
          }, {
            siteUsed: Wh
          }] = Bh;
          nh(hh, bh.family, null === kh ? void 0 : Math.round(kh / 1e3)), oh(Rh, lh(bh, xh, Vh, kh, Oh, vh, Zh, Wh))
        }), (() => {}))
      },
      lh = (hh, bh, Bh, xh, Vh, kh, Oh, vh) => {
        var Zh;
        const Rh = {
          pad_id: hh.id.slice(0, 120),
          pad_family: hh.family,
          pad_mapping: null !== (Zh = null === Bh || void 0 === Bh ? void 0 : Bh.mapping) && void 0 !== Zh ? Zh : "unread",
          pad_axes: Bh ? String(Bh.axes.length) : "unread",
          pad_buttons: Bh ? String(Bh.buttons.length) : "unread",
          pressed: mh(bh),
          ms_since_touch: null === Vh ? "none" : String(Math.round(bh.timestampMs - Vh)),
          visibility: kh,
          focused: String(Oh),
          site: vh
        };
        return null !== xh && (Rh.held_ms = String(Math.round(xh))), Rh
      };
    const Ch = hh => !hh.repeat && !(0, th.d)(hh.key),
      ih = "PadHidesCursor";
    let Yh = !1;
    const Qh = hh => {
        hh !== Yh && (Yh = hh, document.documentElement.classList.toggle(ih, hh))
      },
      Lh = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(hh) {
          let bh = !1,
            Bh = !1;
          hh.values.forEach(((hh, xh) => {
            const Vh = hh >= (this.buttonsDown[xh] ? Hh.N : Hh.K);
            Vh && !this.buttonsDown[xh] && (bh = !0, Bh = !0), this.buttonsDown[xh] = Vh
          }));
          return [hh.leftStick, hh.rightStick].forEach(((hh, xh) => {
            const Vh = this.stickAnchors[xh];
            Math.hypot(hh.x, hh.y) < (Vh ? Hh.N : .3) ? this.stickAnchors[xh] = null : (!Vh || Math.hypot(hh.x - Vh.x, hh.y - Vh.y) >= .3) && (this.stickAnchors[xh] = {
              x: hh.x,
              y: hh.y
            }, bh = !0, Bh ||= !Vh)
          })), bh && (this.lastActivityMs = hh.timestampMs), this.onlyMovedOn = bh && !Bh, bh
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(hh) {
          return !(hh - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((hh => hh)) || this.stickAnchors.some((hh => null !== hh)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((hh => null !== hh))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      ph = (dh = () => oh.g.getActiveGamepad(), new Kh({
        touchOnly: "touchOnly" === (0, Xh.b)(),
        setMayHide: Th.s,
        onHeld: (hh, bh) => {
          wh("held", hh, bh, dh(), null)
        },
        onReleased: (hh, bh, Bh) => {
          wh("released", hh, bh, dh(), Bh)
        }
      }));
    var dh;
    let Ih = null,
      Jh = !1;
    const Sh = () => Jh;
    let ah = null,
      Nh = !1,
      gh = null;
    const Fh = () => gh;
    let sh = !1;
    const qh = (hh, bh) => {
        if (!Lh.observe(hh)) return !1;
        if (ph.observe(hh, bh, Lh.isStickOffRest()), sh && Lh.wasOnlyMoveOn() && !(0, Th.i)()) return !1;
        sh = !1, Jh = !1;
        const Bh = !(0, Th.i)();
        return Bh && (Ih = hh, gh = !Yh && Nh && ah ? {
          ...ah
        } : null), Nh = !1, (0, Th.o)("gamepad"), Qh(!0), (0, Wh.l)((0, Zh.i)()), Bh
      },
      zh = hh => !(0, Th.i)() || hh === Ih,
      ch = () => {
        Lh.reset()
      },
      Dh = () => {
        const hh = Vh.d.get("activeInputDevice"),
          bh = "gamepad" === hh ? oh.g.getActivePad() : null;
        return {
          device: hh,
          inGame: (0, vh.E)(),
          padMovesMouse: null !== bh && (0, nh.e)(bh.id)
        }
      },
      jh = hh => {
        document.pointerLockElement ? ah = null : (ah ??= {
          x: 0,
          y: 0
        }, ah.x = hh.clientX, ah.y = hh.clientY)
      },
      eh = () => {
        const hh = new fh.b,
          bh = bh => {
            hh.reset(), sh = !1, (0, Th.o)(bh)
          },
          Bh = hh => {
            if (hh.isTrusted) {
              if (hh instanceof KeyboardEvent) {
                if ((0, Th.m)(hh), !Ch(hh)) return;
                Jh = !0
              }
              if (hh instanceof PointerEvent && "touch" === hh.pointerType) return ah = null, void bh("touch");
              hh instanceof PointerEvent && (jh(hh), Nh = !0), ("pointerdown" !== hh.type || (hh => {
                let {
                  device: bh,
                  inGame: Bh,
                  padMovesMouse: xh
                } = hh;
                return !("gamepad" === bh && xh && Bh)
              })(Dh())) && bh("keyboardMouse")
            }
          },
          xh = hh => {
            hh.isTrusted && (ah = null, bh("touch"))
          },
          Oh = hh => {
            hh.isTrusted && "touch" !== hh.pointerType && !hh.relatedTarget && (ah = null)
          },
          vh = Bh => {
            if (!Bh.isTrusted || "touch" === Bh.pointerType) return;
            jh(Bh);
            const xh = Bh.movementX || 0,
              kh = Bh.movementY || 0;
            if (0 === xh && 0 === kh) return;
            if (Nh = !0, Qh(!1), "keyboardMouse" === Vh.d.get("activeInputDevice")) return;
            const Oh = Lh.isHolding(Bh.timeStamp),
              vh = Dh(),
              Zh = (hh => {
                let {
                  device: bh,
                  inGame: Bh,
                  padMovesMouse: xh,
                  padHolding: Vh
                } = hh;
                return ("gamepad" !== bh || !xh) && "keyboardMouse" !== bh && (Bh || !Vh)
              })({
                ...vh,
                inGame: vh.inGame && (0, Rh.d)(),
                padHolding: Oh
              });
            Zh && hh.add(xh, kh, Bh.timeStamp) && (bh("keyboardMouse"), sh = Lh.isStickOffRest())
          },
          Zh = hh => {
            Qh("gamepad" === hh)
          },
          nh = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", Bh, nh), window.addEventListener("pointerdown", Bh, nh), window.addEventListener("wheel", Bh, nh), window.addEventListener("touchstart", xh, nh), window.addEventListener("pointermove", vh, nh), window.addEventListener("pointerout", Oh, nh);
        const oh = kh.i.subscribe("appManagerUpdated|activeInputDevice", Zh);
        return Zh(Vh.d.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", Bh, nh), window.removeEventListener("pointerdown", Bh, nh), window.removeEventListener("wheel", Bh, nh), window.removeEventListener("touchstart", xh, nh), window.removeEventListener("pointermove", vh, nh), window.removeEventListener("pointerout", Oh, nh), ah = null, kh.i.unsubscribe(oh), Qh(!1)
        }
      },
      Gh = () => {
        const [hh, bh] = (0, xh.useState)(Zh.i);
        return (0, Oh.h)(Zh.b, (() => {
          bh((0, Zh.i)())
        })), (0, Oh.h)(oh.c, (() => {
          bh((0, Zh.i)())
        })), hh
      }
  },
  12902: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      d: () => Vh
    });
    const xh = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      Vh = hh => xh.includes(hh)
  },
  13402: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => xh
    });
    const xh = "controllerOpenKeyboard",
      Vh = "controllerKeyboardVisible"
  },
  13517: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Xh,
      h: () => lh,
      j: () => wh,
      n: () => mh,
      p: () => Ch,
      q: () => ih
    });
    var xh = Bh(133),
      Vh = Bh(52),
      kh = Bh(1910),
      Oh = Bh(1467),
      vh = Bh(23),
      Zh = Bh(34),
      Rh = Bh(13511);
    const nh = "quickChatPhrases",
      oh = "quickChatCustomPhrasesChanged",
      Wh = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Th = hh => {
        if ("string" !== typeof hh) return null;
        const bh = hh.trim().slice(0, xh.pc).trim();
        return "" === bh || bh.startsWith("/") ? null : bh
      },
      Hh = hh => {
        const bh = {};
        if (!Array.isArray(hh)) return bh;
        for (const Bh of hh) {
          if (!Array.isArray(Bh)) continue;
          const hh = Rh.i.find((hh => Wh[hh] === Bh[0])),
            xh = Th(Bh[1]);
          void 0 !== hh && null !== xh && (bh[hh] = xh)
        }
        return bh
      };
    let th = Hh(Zh.e.getItem(nh));
    const fh = () => {
      th = Hh(Zh.e.getItem(nh))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (hh => {
      hh.key !== Zh.e.userKeyToStorageKey(nh) && null !== hh.key || (fh(), vh.i.OW(oh, th))
    }));
    const Xh = () => th,
      Kh = hh => {
        th = hh;
        const bh = (hh => Rh.i.flatMap((bh => {
          const Bh = hh[bh];
          return void 0 === Bh ? [] : [
            [Wh[bh], Bh]
          ]
        })))(hh);
        0 === bh.length ? Zh.e.removeItem(nh) : Zh.e.setItem(nh, bh), vh.i.OW(oh, hh)
      },
      mh = (hh, bh, Bh) => {
        const xh = Th(bh),
          Vh = {
            ...th
          };
        null === xh || xh === Bh ? delete Vh[hh] : Vh[hh] = xh, Vh[hh] !== th[hh] && Kh(Vh)
      },
      wh = hh => {
        if (void 0 !== th[hh]) {
          const bh = {
            ...th
          };
          delete bh[hh], Kh(bh)
        }
      },
      lh = () => {
        Object.keys(th).length > 0 && Kh({})
      },
      Ch = () => (0, kh.i)(oh, th),
      ih = () => {
        const {
          t: hh
        } = (0, Oh.D)(), bh = Ch();
        return (0, Vh.useMemo)((() => Rh.i.map((Bh => {
          var xh;
          return null !== (xh = bh[Bh]) && void 0 !== xh ? xh : hh(Bh)
        }))), [hh, bh])
      }
  },
  13511: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => kh,
      i: () => xh,
      j: () => Vh
    });
    const xh = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Vh = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(hh) {
          return !(hh - this.lastSendMs < 2e3) && (this.lastSendMs = hh, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      kh = (hh, bh, Bh) => {
        if (!hh.startsWith("/")) return [];
        const xh = [];
        for (let Vh = bh.length - 1; Vh >= 0 && xh.length < Bh; Vh--) {
          const Bh = bh[Vh].trim();
          Bh.startsWith(hh) && Bh !== hh && !xh.includes(Bh) && xh.push(Bh)
        }
        return xh
      }
  },
  12927: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      d: () => nh,
      e: () => Zh,
      i: () => vh
    });
    var xh = Bh(19),
      Vh = Bh(2129),
      kh = Bh(7411);
    const Oh = new Map,
      vh = (hh, bh) => (Oh.has(hh) && console.warn(`Gameplay blocker "${hh}" registered twice; the newer one replaces it.`), Oh.set(hh, bh), () => {
        Oh.get(hh) === bh && Oh.delete(hh)
      }),
      Zh = () => (0, kh.i)(document.activeElement),
      Rh = function() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [bh, Bh] of Oh)
          if (!hh.includes(bh) && Bh()) return bh;
        return null
      },
      nh = function() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === xh.d.get("gameState") && (!(0, Vh.t)() && (!Zh() && null === Rh(hh)))
      }
  },
  13616: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(3046),
      kh = Bh(1804),
      Oh = Bh(1851),
      vh = Bh(7191);
    const Zh = async () => {
      if ((0, Oh.i)()) {
        if (!0 !== await kh.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== xh.d.get("gameState")) return
      }
      const hh = await (0, vh.b)();
      "stay" !== hh && "inGame" === xh.d.get("gameState") && ("save" === hh && (0, vh.g)(), (0, Vh.f)())
    }
  },
  12860: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => wh,
      C: () => Xh,
      F: () => fh,
      I: () => Rh,
      K: () => Wh,
      N: () => Th,
      R: () => Vh,
      U: () => xh,
      Y: () => Ch,
      _: () => ph,
      bb: () => Jh,
      c: () => Sh,
      e: () => dh,
      eb: () => lh,
      f: () => nh,
      h: () => Zh,
      l: () => vh,
      m: () => Yh,
      q: () => Kh,
      t: () => ih,
      u: () => kh,
      v: () => oh,
      x: () => mh,
      y: () => Ih
    });
    const xh = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      Vh = xh.length,
      kh = function() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(Vh).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: hh
        }
      },
      Oh = Object.fromEntries(xh.map(((hh, bh) => [hh, bh]))),
      vh = hh => Oh[hh],
      Zh = function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const xh = Math.hypot(hh.x, hh.y);
        if (xh <= bh) return {
          x: 0,
          y: 0
        };
        const Vh = Math.min(1, (xh - bh) / Math.max(1e-4, Bh - bh));
        return {
          x: hh.x / xh * Vh,
          y: hh.y / xh * Vh
        }
      },
      Rh = ["exponential", "linear", "boost"],
      nh = (hh, bh) => {
        const Bh = Math.hypot(hh.x, hh.y);
        if (0 === Bh) return {
          x: 0,
          y: 0
        };
        const xh = ((hh, bh) => {
          const Bh = Math.max(0, Math.min(1, hh));
          return "linear" === bh ? Bh : Bh * Bh
        })(Bh, bh);
        return {
          x: hh.x / Bh * xh,
          y: hh.y / Bh * xh
        }
      },
      oh = .5,
      Wh = .3,
      Th = .2,
      Hh = vh("LT"),
      th = vh("RT"),
      fh = hh => hh === Hh || hh === th,
      Xh = (hh, bh) => {
        const Bh = vh(bh);
        return fh(Bh) ? hh[Bh] > .35 : hh[Bh] >= oh
      },
      Kh = (hh, bh) => hh.map(((hh, Bh) => fh(Bh) ? bh[Bh] ? hh > .35 : hh >= .55 : hh >= oh)),
      mh = ["Up", "Down", "Left", "Right"],
      wh = hh => mh.includes(hh),
      lh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(hh.x, hh.y) < bh ? null : Math.abs(hh.x) > Math.abs(hh.y) ? hh.x > 0 ? "Right" : "Left" : hh.y > 0 ? "Down" : "Up"
      },
      Ch = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      ih = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      Yh = ["default", "slow", "off"],
      Qh = 800,
      Lh = 250,
      ph = (hh, bh) => "off" === bh ? null : "slow" === bh ? {
        initialDelayMs: Math.max(hh.initialDelayMs, Qh),
        intervalMs: Math.max(hh.intervalMs, Lh)
      } : hh;
    class dh {
      constructor(hh) {
        this.readTiming = hh, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(hh, bh) {
        return hh ? this.held ? !!(this.timing && bh >= this.nextFireMs) && (this.nextFireMs = bh + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = bh + (null !== (Bh = null === (xh = this.timing) || void 0 === xh ? void 0 : xh.initialDelayMs) && void 0 !== Bh ? Bh : 0), !0) : (this.held = !1, !1);
        var Bh, xh
      }
      reset() {
        this.held = !1
      }
    }
    const Ih = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Jh = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class Sh {
      constructor(hh) {
        this.timer = hh, this.direction = null
      }
      update(hh, bh) {
        return hh !== this.direction && (this.timer.reset(), this.direction = hh), this.timer.update(null !== hh, bh) ? hh : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13429: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      g: () => kh
    });
    let xh = -1 / 0;
    const Vh = () => {
        xh = performance.now()
      },
      kh = hh => performance.now() - xh < hh
  },
  13389: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      h: () => kh
    });
    var xh = Bh(12900),
      Vh = Bh(12860);
    const kh = hh => (0, Vh._)(hh, (0, xh.g)().buttonRepeat),
      Oh = hh => new Vh.e((() => kh(hh)))
  },
  12909: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      d: () => kh,
      f: () => vh
    });
    var xh = Bh(23),
      Vh = Bh(12900);
    const kh = (hh, bh) => "OpenShop" === hh ? "shop" === bh : "OpenLobbyLeaderboard" !== hh || "leaderboard" === bh;
    let Oh = !1;
    const vh = hh => {
        hh !== Oh && (Oh = hh, xh.i.OW(Vh.b, (0, Vh.g)()))
      },
      Zh = () => ((hh, bh) => "shop" === hh && bh ? "shop" : "leaderboard")((0, Vh.g)().leaderboardButton, Oh)
  },
  12906: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => lh,
      D: () => Wh,
      G: () => Th,
      K: () => oh,
      O: () => wh,
      R: () => Rh,
      S: () => Xh,
      U: () => Lh,
      W: () => mh,
      _: () => th,
      cb: () => fh,
      d: () => Nh,
      eb: () => Hh,
      f: () => Fh,
      g: () => ph,
      gb: () => Kh,
      j: () => Oh,
      jb: () => Jh,
      m: () => Qh,
      mb: () => kh,
      nb: () => Ch,
      o: () => ih,
      ob: () => gh,
      r: () => Sh,
      s: () => ah,
      sb: () => Yh,
      u: () => nh,
      v: () => Zh,
      y: () => vh
    });
    var xh = Bh(12898),
      Vh = Bh(12860);
    const kh = {
        min: 25,
        max: 500,
        step: 5
      },
      Oh = {
        min: 25,
        max: 100,
        step: 5
      },
      vh = {
        min: 0,
        max: .4,
        step: .01
      },
      Zh = {
        min: 25,
        max: 300,
        step: 5
      },
      Rh = {
        min: .5,
        max: 6,
        step: .1
      },
      nh = (hh, bh) => {
        if (!Number.isFinite(hh)) return bh.min;
        const Bh = bh.min + Math.round((hh - bh.min) / bh.step) * bh.step,
          xh = Math.min(bh.max, Math.max(bh.min, Bh));
        return Math.round(1e3 * xh) / 1e3
      },
      oh = hh => `${Math.round(hh)}%`,
      Wh = hh => oh(100 * hh),
      Th = hh => `${hh.toFixed(1)}\xd7`,
      Hh = [{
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
      th = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      fh = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Xh = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Kh = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      mh = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      wh = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      lh = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      Ch = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      ih = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      Yh = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      Qh = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Lh = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      ph = {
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
      dh = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Ih = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Jh = xh.f.map((hh => {
        let {
          group: bh,
          actions: Bh
        } = hh;
        const xh = Bh.map((hh => ({
          kind: "action",
          action: hh
        })));
        return {
          titleKey: dh[bh],
          rows: "gameplay" === bh ? [...Ih, ...xh] : xh
        }
      })),
      Sh = Vh.U.filter((hh => "Home" !== hh)),
      ah = 1e4;
    class Nh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = hh, this.openButton = bh, this.accepts = Bh, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(hh, bh) {
        var Bh;
        this.updateIgnored(hh, bh);
        const xh = bh - (null !== (Bh = this.startMs) && void 0 !== Bh ? Bh : bh) >= 250;
        for (const Vh of Sh)
          if (Vh !== this.cancelButton && xh && !this.ignoredUntilMs.has(Vh) && hh.wasPressed(Vh) && this.accepts(Vh)) return {
            kind: "bind",
            button: Vh
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (hh.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = bh
        }
        return null === this.cancelDownAtMs ? null : hh.isHeld(this.cancelButton) && bh - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : hh.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(hh) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (hh - this.cancelDownAtMs) / 700)
      }
      updateIgnored(hh, bh) {
        if (null === this.startMs) {
          this.startMs = bh;
          for (const bh of Sh) hh.isDown(bh) && this.ignoredUntilMs.set(bh, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, bh + 250)
        }
        for (const [Bh, xh] of this.ignoredUntilMs) {
          const Vh = hh.isDown(Bh);
          xh === 1 / 0 ? Vh || Bh !== this.openButton ? Vh || this.ignoredUntilMs.delete(Bh) : this.ignoredUntilMs.set(Bh, bh + 250) : bh >= xh ? this.ignoredUntilMs.delete(Bh) : Vh && this.ignoredUntilMs.set(Bh, 1 / 0)
        }
      }
    }
    const gh = 6e3;
    class Fh {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(hh, bh) {
        let {
          pressed: Bh,
          held: xh
        } = hh;
        if (Bh) {
          const hh = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== hh && bh - hh < 1500 ? [...this.pressesAtMs, bh] : [bh], this.pressesAtMs.length >= 3) return 1
        }
        return xh ? (this.downAtMs ??= bh, Math.min(1, (bh - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13460: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Th,
      f: () => Wh,
      g: () => Vh.m,
      h: () => Vh.n,
      j: () => Vh.r,
      l: () => Vh.t
    });
    var xh = Bh(3212),
      Vh = Bh(1559);
    const kh = hh => {
        const bh = [];
        let Bh = hh;
        for (; Bh && Bh !== document.body;) {
          const hh = getComputedStyle(Bh).zIndex;
          "auto" !== hh && bh.push(Number(hh) || 0), Bh = Bh.parentElement
        }
        return bh.reverse()
      },
      Oh = (hh, bh) => {
        const Bh = ((hh, bh) => {
          const Bh = Math.max(hh.length, bh.length);
          for (let kh = 0; kh < Bh; kh++) {
            var xh, Vh;
            const Bh = (null !== (xh = hh[kh]) && void 0 !== xh ? xh : 0) - (null !== (Vh = bh[kh]) && void 0 !== Vh ? Vh : 0);
            if (0 !== Bh) return Bh
          }
          return 0
        })(kh(hh), kh(bh));
        if (0 !== Bh) return Bh > 0;
        if (hh.contains(bh)) return !1;
        if (bh.contains(hh)) return !0;
        const xh = hh.compareDocumentPosition(bh);
        return !!(xh & Node.DOCUMENT_POSITION_PRECEDING) || !(xh & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      vh = (hh, bh) => {
        var Bh;
        return null !== (Bh = Oh(hh.root, bh.root)) && void 0 !== Bh ? Bh : hh.order > bh.order
      },
      Zh = (hh, bh) => bh.some((bh => !bh.contains(hh) && !hh.contains(bh) && !0 === Oh(bh, hh)));
    let Rh = null,
      nh = null,
      oh = -1;
    const Wh = () => {
        var hh;
        const bh = null === (hh = document.timeline) || void 0 === hh ? void 0 : hh.currentTime,
          Bh = "number" === typeof bh ? bh : null;
        if (null !== Bh && Bh === nh && oh === (0, Vh.b)()) return Rh;
        let kh = null;
        const Oh = [],
          Wh = [...document.querySelectorAll("[data-pad-covers]")].filter(xh.p);
        for (const Rh of (0, Vh.f)()) {
          const hh = Rh.getRoot(),
            bh = !!hh && (0, xh.p)(hh) && !Zh(hh, Wh);
          if (Rh.shown && !bh && Oh.push(Rh), Rh.shown = bh, !hh || !bh) continue;
          const Bh = {
            layer: Rh,
            root: hh,
            order: Rh.order
          };
          kh && !vh(Bh, kh) || (kh = Bh)
        }
        Rh = kh, nh = Bh, oh = (0, Vh.b)();
        for (const xh of Oh)(0, Vh.i)(xh);
        return Rh
      },
      Th = () => {
        const hh = Wh();
        return !(null === hh || void 0 === hh || !hh.layer.close) && (hh.layer.close(), nh = null, !0)
      }
  },
  13590: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return 0 === hh.length ? 0 : hh[Math.min(hh.length - 1, Math.floor(bh * hh.length))]
    }

    function Vh(hh) {
      return hh.toFixed(1)
    }
    Bh.d(bh, {
      b: () => Vh,
      d: () => xh
    })
  },
  13577: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => ah,
      G: () => Ih,
      J: () => Th,
      b: () => fh,
      c: () => th,
      d: () => wh,
      g: () => sh,
      j: () => Xh,
      m: () => Nh,
      o: () => Fh,
      p: () => Yh,
      t: () => Kh,
      u: () => mh,
      y: () => Hh
    });
    var xh = Bh(23),
      Vh = Bh(13586),
      kh = Bh(13590),
      Oh = Bh(2275);
    const vh = 40;
    let Zh = !1,
      Rh = null,
      nh = null,
      oh = 0;

    function Wh() {
      let hh = 0;
      return bh => {
        hh >= vh || (hh++, (0, Oh.h)("frame", `${bh} at ${(0,kh.b)(performance.now())} ms${hh===vh?" (last of these lines)":""}`))
      }
    }

    function Th() {
      if (oh = 0, Zh) return;
      Zh = !0, document.hidden && (Rh = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Rh = performance.now(), nh = null) : nh = performance.now()
      }));
      const hh = Wh();
      xh.i.subscribe("cameraZoomSet", (bh => {
        0 === oh && bh > 0 ? hh(`zoom left first person (to ${bh.toFixed(1)})`) : oh > 0 && 0 === bh && hh("zoom back to first person"), oh = bh
      }));
      const bh = Wh(),
        Bh = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Vh, kh] of Object.entries(Bh)) xh.i.subscribe(Vh, (() => {
        bh(`emote wheel asked for (${kh})`)
      }))
    }

    function Hh(hh, bh, Bh) {
      (0, Oh.m)("frame") && (0, Oh.h)("frame", `${hh} prewarm ${bh} after ${Math.round(Bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
    }

    function th(hh, bh) {
      (0, Oh.m)("frame") && (0, Oh.h)("frame", `chat effect prewarm scope ${hh}, worn in the room: [${bh.join(", ")}], at ${(0,kh.b)(performance.now())} ms`)
    }

    function fh(hh, bh, Bh) {
      if ((0, Oh.m)("frame")) {
        const xh = "menu" === Bh ? "for the menu's tiles" : "for a player present";
        (0, Oh.h)("frame", `chat effect prewarm drew ${hh} ${xh} after ${Math.round(bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
      }
    }

    function Xh(hh, bh, Bh) {
      (0, Oh.m)("frame") && (0, Oh.h)("frame", `emote wheel drawn closed (opacity ${Bh}) ${hh} after ${Math.round(bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
    }

    function Kh(hh, bh, Bh) {
      (0, Oh.m)("frame") && (0, Oh.h)("frame", `join wait prewarm ${hh} ${bh} after ${Math.round(Bh)} ms, at ${(0,kh.b)(performance.now())} ms`)
    }

    function mh() {
      (0, Oh.m)("frame") && (0, Oh.h)("frame", `join wait prewarm off (joinWarm=off), at ${(0,kh.b)(performance.now())} ms`)
    }

    function wh() {
      (0, Oh.m)("frame") && (0, Oh.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,kh.b)(performance.now())} ms`)
    }
    const lh = 1e3,
      Ch = 5e3,
      ih = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Yh(hh) {
      var bh;
      ih.watching && (ih.frames++, ih.longestMs = Math.max(ih.longestMs, hh), null !== (bh = ph) && void 0 !== bh && bh.tailOver && gh())
    }
    let Qh = "unknown",
      Lh = null,
      ph = null,
      dh = 0;

    function Ih(hh) {
      Qh = hh
    }

    function Jh(hh) {
      return hh.join(",")
    }
    let Sh = null;

    function ah(hh) {
      Sh = hh
    }

    function Nh(hh, bh) {
      Lh = {
        atMs: performance.now(),
        by: hh,
        slots: Jh(bh)
      }
    }

    function gh() {
      var hh;
      const bh = ph;
      if (null === bh) return;
      ph = null, null !== bh.timer && clearTimeout(bh.timer);
      const {
        longestMs: Bh,
        frames: xh
      } = ih;
      ih.watching = !1;
      const Vh = performance.now(),
        Zh = null !== (hh = bh.closedMs) && void 0 !== hh ? hh : Vh,
        Rh = `to ${Math.round(Vh-Zh)} ms after its close ${Math.round(Zh-bh.openedMs)} ms in`,
        nh = 0 === xh ? "no drawn frames counted" : `longest frame ${(0,kh.b)(Bh)} ms of ${xh}`;
      dh++, (0, Oh.h)("frame", `${bh.text}; ${nh} ${Rh}${dh===vh?" (last of these lines)":""}`)
    }

    function Fh(hh, bh, Bh) {
      var xh;
      if (null === (xh = Sh) || void 0 === xh || xh(null === Lh ? null : performance.now() - Lh.atMs), null !== ph && null === ph.closedMs) return;
      if (gh(), !(0, Oh.m)("frame") || dh >= vh) return;
      const Zh = performance.now(),
        oh = (0, Vh.d)(),
        Wh = [`emote wheel opened (${hh}) at ${(0,kh.b)(Zh)} ms`];
      null === Lh ? Wh.push("never drawn before", null === oh ? "no render loss" : "a render loss before") : Wh.push(`last drawn ${Math.round(Zh-Lh.atMs)} ms before (${Lh.by})`, Lh.slots === Jh(bh) ? "slots same" : "slots changed", null !== oh && oh >= Lh.atMs ? "a render loss since" : "no render loss since"), Wh.push(Bh ? "face drawn afresh" : "face same", function(hh) {
        return null === Rh ? "page not hidden since the frame topic started" : null === nh ? `page hidden ${Math.round(hh-Rh)} ms before, not shown since` : `page last hidden ${Math.round(hh-Rh)} ms before (for ${Math.round(nh-Rh)} ms)`
      }(Zh), `backend ${Qh}`), ph = {
        openedMs: Zh,
        closedMs: null,
        tailOver: !1,
        text: Wh.join(", "),
        timer: null
      }, ih.longestMs = 0, ih.frames = 0, ih.watching = !0
    }

    function sh(hh) {
      Nh("open", hh);
      const bh = ph;
      null !== bh && null === bh.closedMs && (bh.closedMs = performance.now(), bh.timer = setTimeout((() => {
        bh.tailOver = !0, bh.timer = setTimeout(gh, Ch)
      }), lh))
    }
  },
  13471: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      d: () => Vh
    });
    var xh = Bh(23);
    const Vh = "localBlockBroken";

    function kh() {
      return {
        onPlayerChangeBlock(hh, bh, Bh, kh, Oh, vh) {
          "Air" === vh && xh.i.OW(Vh)
        }
      }
    }
  },
  13667: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Zh
    });
    var xh = Bh(19),
      Vh = Bh(1748),
      kh = Bh(87);
    const Oh = {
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

    function vh() {
      return (0, kh.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Zh = new class {
      constructor(hh) {
        this.deps = hh, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(hh, bh) {
        var Bh;
        if (!this.deps.enabled()) return;
        const xh = Oh[hh],
          Vh = null !== bh && void 0 !== bh ? bh : xh.pattern;
        if (null === Vh) return void console.warn("No vibration pattern for", hh);
        const kh = this.deps.now();
        kh - this.lastAnyAt < 40 && xh.priority < this.playingPriority || kh - (null !== (Bh = this.lastAt.get(hh)) && void 0 !== Bh ? Bh : -1 / 0) < xh.minGapMs || kh < this.playingUntil && xh.priority < this.playingPriority || (this.lastAt.set(hh, kh), this.lastAnyAt = kh, this.playingUntil = kh + Vh.reduce(((hh, bh) => hh + bh), 0), this.playingPriority = xh.priority, this.deps.vibrate(Vh))
      }
    }({
      vibrate: hh => {
        navigator.vibrate([...hh])
      },
      now: () => performance.now(),
      enabled: () => vh() && xh.d.get("isTouchScreen") && xh.d.get("clientEscMenuOptions").vibration && !(0, Vh.e)()
    })
  },
  13452: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(1519);

    function Vh(hh, bh) {
      var Bh, Vh;
      try {
        const Bh = (0, xh.d)();
        if ("function" === typeof Bh) {
          const xh = new Bh(hh, bh);
          if (xh.type === hh) return xh
        }
      } catch {}
      const kh = document.createEvent("Event");
      return kh.initEvent(hh, null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.bubbles) && void 0 !== Bh && Bh, null !== (Vh = null === bh || void 0 === bh ? void 0 : bh.cancelable) && void 0 !== Vh && Vh), kh
    }
  },
  13504: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return !hh.hidden && (bh || !hh.isRewardedAd)
    }

    function Vh(hh) {
      return "object" === typeof hh ? hh.option : hh
    }

    function kh(hh, bh) {
      var Bh;
      if ("dropdown" === (null === (Bh = hh.userInput) || void 0 === Bh ? void 0 : Bh.type) && "object" === typeof hh.userInput.dropdownOptions[0]) {
        for (const Bh of hh.userInput.dropdownOptions)
          if (Vh(Bh) === bh) return "object" === typeof Bh ? Bh.cost : hh.cost;
        console.error("Didn't find matching option for dropdown item. Item:", hh, "input:", bh)
      }
      return hh.cost
    }

    function Oh(hh, bh, Bh) {
      var xh;
      const Vh = null !== (xh = Bh.excludedPlayers) && void 0 !== xh ? xh : [bh];
      return hh.filter((hh => !Vh.includes(hh)))
    }
    Bh.d(bh, {
      c: () => kh,
      f: () => Vh,
      h: () => Oh,
      i: () => xh
    })
  },
  12946: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12950: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12953: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12962: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12971: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12977: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12984: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12992: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12997: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13001: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  13007: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  13015: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13024: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  13030: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13035: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13041: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13043: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  13045: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  13048: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  13057: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  13065: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  13067: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  13073: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  13080: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  13088: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  13090: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  13099: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  13107: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13114: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13116: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13120: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13122: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13124: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13126: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13134: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13136: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13145: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13151: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13154: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13158: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13162: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13171: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13177: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13179: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13185: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13192: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13201: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13209: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13213: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13221: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13227: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13233: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13242: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13249: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13253: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13261: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13263: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13269: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13277: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13283: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13292: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13296: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13304: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13310: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13319: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13325: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13331: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13337: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13345: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13353: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13355: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13358: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13363: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13368: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13373: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13377: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);