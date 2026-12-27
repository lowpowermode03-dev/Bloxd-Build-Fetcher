export const id = 37;
export const ids = [37];
export const modules = {
  12854: (ZZ, fZ, QZ) => {
    var aZ = {
      "./nintendo/A.svg": 12860,
      "./nintendo/B.svg": 12867,
      "./nintendo/Down.svg": 12869,
      "./nintendo/Home.svg": 12873,
      "./nintendo/LB.svg": 12876,
      "./nintendo/LS.svg": 12882,
      "./nintendo/LT.svg": 12886,
      "./nintendo/Left.svg": 12890,
      "./nintendo/LeftStick.svg": 12896,
      "./nintendo/Menu.svg": 12904,
      "./nintendo/RB.svg": 12906,
      "./nintendo/RS.svg": 12908,
      "./nintendo/RT.svg": 12912,
      "./nintendo/Right.svg": 12921,
      "./nintendo/RightStick.svg": 12925,
      "./nintendo/Up.svg": 12933,
      "./nintendo/View.svg": 12936,
      "./nintendo/X.svg": 12943,
      "./nintendo/Y.svg": 12946,
      "./playstation/A.svg": 12949,
      "./playstation/B.svg": 12958,
      "./playstation/Down.svg": 12966,
      "./playstation/Home.svg": 12974,
      "./playstation/LB.svg": 12977,
      "./playstation/LS.svg": 12983,
      "./playstation/LT.svg": 12987,
      "./playstation/Left.svg": 12990,
      "./playstation/LeftStick.svg": 12994,
      "./playstation/Menu.svg": 13e3,
      "./playstation/RB.svg": 13003,
      "./playstation/RS.svg": 13011,
      "./playstation/RT.svg": 13020,
      "./playstation/Right.svg": 13022,
      "./playstation/RightStick.svg": 13029,
      "./playstation/Up.svg": 13032,
      "./playstation/View.svg": 13040,
      "./playstation/X.svg": 13045,
      "./playstation/Y.svg": 13051,
      "./steamdeck/A.svg": 13055,
      "./steamdeck/B.svg": 13058,
      "./steamdeck/Down.svg": 13063,
      "./steamdeck/Home.svg": 13066,
      "./steamdeck/LB.svg": 13068,
      "./steamdeck/LS.svg": 13077,
      "./steamdeck/LT.svg": 13080,
      "./steamdeck/Left.svg": 13084,
      "./steamdeck/LeftStick.svg": 13092,
      "./steamdeck/Menu.svg": 13097,
      "./steamdeck/RB.svg": 13104,
      "./steamdeck/RS.svg": 13111,
      "./steamdeck/RT.svg": 13115,
      "./steamdeck/Right.svg": 13123,
      "./steamdeck/RightStick.svg": 13127,
      "./steamdeck/Up.svg": 13131,
      "./steamdeck/View.svg": 13133,
      "./steamdeck/X.svg": 13138,
      "./steamdeck/Y.svg": 13146,
      "./xbox/A.svg": 13150,
      "./xbox/B.svg": 13159,
      "./xbox/Down.svg": 13166,
      "./xbox/Home.svg": 13175,
      "./xbox/LB.svg": 13178,
      "./xbox/LS.svg": 13182,
      "./xbox/LT.svg": 13185,
      "./xbox/Left.svg": 13194,
      "./xbox/LeftStick.svg": 13203,
      "./xbox/Menu.svg": 13212,
      "./xbox/RB.svg": 13216,
      "./xbox/RS.svg": 13221,
      "./xbox/RT.svg": 13225,
      "./xbox/Right.svg": 13227,
      "./xbox/RightStick.svg": 13234,
      "./xbox/Up.svg": 13238,
      "./xbox/View.svg": 13244,
      "./xbox/X.svg": 13248,
      "./xbox/Y.svg": 13251
    };

    function sZ(ZZ) {
      var fZ = GZ(ZZ);
      return QZ(fZ)
    }

    function GZ(ZZ) {
      if (!QZ.o(aZ, ZZ)) {
        var fZ = new Error("Cannot find module '" + ZZ + "'");
        throw fZ.code = "MODULE_NOT_FOUND", fZ
      }
      return aZ[ZZ]
    }
    sZ.keys = function() {
      return Object.keys(aZ)
    }, sZ.resolve = GZ, ZZ.exports = sZ, sZ.id = 12854
  },
  10958: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      h: () => IZ
    });
    var aZ = QZ(74);
    const sZ = "data-tab-swipe-ignore",
      GZ = {
        [sZ]: ""
      },
      pZ = 60,
      yZ = 2.5,
      rZ = 700,
      NZ = 24,
      gZ = `input, textarea, select, [contenteditable], [${sZ}]`;

    function IZ(ZZ, fZ, QZ) {
      const sZ = (0, aZ.useRef)(QZ);
      sZ.current = QZ, (0, aZ.useEffect)((() => {
        const QZ = ZZ.current;
        if (!fZ || null === QZ) return;
        let aZ = null;
        const GZ = ZZ => {
            aZ = null;
            const fZ = ZZ.touches[0];
            1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
              x: fZ.clientX,
              y: fZ.clientY,
              time: ZZ.timeStamp,
              target: ZZ.target
            })
          },
          IZ = ZZ => {
            const fZ = aZ;
            if (aZ = null, null === fZ || ZZ.touches.length > 0 || ZZ.timeStamp - fZ.time > rZ) return;
            const GZ = ZZ.changedTouches[0],
              NZ = GZ.clientX - fZ.x,
              gZ = GZ.clientY - fZ.y;
            Math.abs(NZ) >= pZ && Math.abs(NZ) >= yZ * Math.abs(gZ) && ! function(ZZ, fZ) {
              for (let QZ = ZZ; null !== QZ && QZ !== fZ; QZ = QZ.parentElement)
                if (QZ.scrollWidth > QZ.clientWidth + 1) {
                  const ZZ = getComputedStyle(QZ).overflowX;
                  if ("auto" === ZZ || "scroll" === ZZ) return !0
                } return !1
            }(fZ.target, QZ) && sZ.current(NZ < 0 ? 1 : -1)
          },
          CZ = () => {
            aZ = null
          };
        return QZ.addEventListener("touchstart", GZ, {
          passive: !0
        }), QZ.addEventListener("touchend", IZ, {
          passive: !0
        }), QZ.addEventListener("touchcancel", CZ, {
          passive: !0
        }), () => {
          QZ.removeEventListener("touchstart", GZ), QZ.removeEventListener("touchend", IZ), QZ.removeEventListener("touchcancel", CZ)
        }
      }), [ZZ, fZ])
    }
  },
  13345: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      i: () => gZ,
      m: () => pZ,
      q: () => rZ,
      u: () => NZ,
      x: () => IZ
    });
    var aZ = QZ(23),
      sZ = QZ(2671);

    function GZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = sZ.c.get("_spectatorHud")) || void 0 === fZ ? void 0 : fZ.watchingId) && void 0 !== ZZ ? ZZ : null
    }

    function pZ() {
      return null !== GZ()
    }

    function yZ() {
      var ZZ;
      return null !== (null !== (ZZ = sZ.c.get("_spectatorHud")) && void 0 !== ZZ ? ZZ : null)
    }

    function rZ(ZZ) {
      return function() {
        pZ() || ZZ(...arguments)
      }
    }

    function NZ(ZZ) {
      const fZ = rZ(ZZ),
        QZ = [(0, aZ.p)("yourAttackHit", fZ), (0, aZ.p)("damagedByOtherPlayer", fZ), (0, aZ.p)("localGunHitmarker", ZZ)];
      return () => {
        for (const ZZ of QZ) ZZ()
      }
    }

    function gZ(ZZ, fZ) {
      if (null === ZZ || void 0 === ZZ) return !1;
      const QZ = GZ();
      return null === QZ ? fZ(ZZ) : `${ZZ}` === `${QZ}`
    }

    function IZ(ZZ) {
      let fZ = GZ();
      return sZ.c.subscribe("_spectatorHud", (() => {
        const QZ = GZ();
        QZ !== fZ && (fZ = QZ, ZZ(QZ))
      }))
    }
  },
  12804: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      f: () => sZ,
      j: () => GZ,
      k: () => CZ,
      l: () => IZ,
      o: () => NZ,
      r: () => yZ,
      s: () => aZ,
      u: () => KZ,
      x: () => vZ
    });
    const aZ = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      sZ = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: aZ
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      GZ = {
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
      pZ = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      yZ = ZZ => {
        var fZ;
        return null !== (fZ = pZ.find((fZ => fZ.includes(ZZ)))) && void 0 !== fZ ? fZ : [ZZ]
      },
      rZ = Object.fromEntries(sZ.flatMap((ZZ => {
        let {
          group: fZ,
          actions: QZ
        } = ZZ;
        return QZ.map((ZZ => [ZZ, fZ]))
      }))),
      NZ = ZZ => rZ[ZZ],
      gZ = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      IZ = ZZ => {
        var fZ;
        return [NZ(ZZ), ...null !== (fZ = gZ[ZZ]) && void 0 !== fZ ? fZ : []]
      },
      CZ = new Set(["menu", "inventory", "keyboard"]),
      KZ = {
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
      vZ = new Set(["forward", "backward", "left", "right"])
  },
  12800: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => SZ,
      C: () => gZ,
      G: () => WZ,
      J: () => MZ,
      b: () => hZ,
      d: () => JZ,
      h: () => CZ,
      l: () => KZ,
      o: () => dZ,
      s: () => eZ,
      u: () => LZ,
      w: () => nZ,
      x: () => XZ,
      y: () => AZ,
      z: () => oZ
    });
    var aZ = QZ(12804),
      sZ = QZ(12812),
      GZ = QZ(12772),
      pZ = QZ(12820);
    const yZ = ZZ => {
        var fZ, QZ;
        return null !== (fZ = null === (QZ = aZ.c.find((fZ => {
          let [QZ] = fZ;
          return QZ === ZZ
        }))) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : ZZ
      },
      rZ = (ZZ, fZ) => {
        var QZ;
        const sZ = yZ(fZ);
        return null !== (QZ = ZZ[sZ]) && void 0 !== QZ ? QZ : aZ.j[sZ]
      },
      NZ = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ZZ => {
        let [fZ, QZ] = ZZ;
        return [
          [fZ, QZ],
          [QZ, fZ]
        ]
      }))),
      gZ = (ZZ, fZ) => null !== ZZ && void 0 !== ZZ ? ZZ : "nintendo" === fZ,
      IZ = ZZ => gZ((0, sZ.g)().swapConfirmBack, (0, sZ.j)()) && NZ.get(ZZ) || ZZ,
      CZ = ZZ => rZ((0, sZ.g)().bindings, IZ(ZZ)),
      KZ = ZZ => aZ.j[yZ(IZ(ZZ))],
      vZ = Object.keys(aZ.j),
      uZ = ZZ => "gameplay" === (0, aZ.o)(ZZ) ? ["gameplay"] : (0, aZ.l)(ZZ),
      qZ = (ZZ, fZ) => {
        const QZ = uZ(fZ);
        return uZ(ZZ).some((ZZ => QZ.includes(ZZ)))
      },
      zZ = (ZZ, fZ, QZ) => {
        const sZ = rZ(ZZ, fZ),
          pZ = new Set((0, aZ.r)(fZ)),
          NZ = [...pZ];
        for (let aZ = NZ.pop(); aZ; aZ = NZ.pop())
          for (const fZ of vZ) {
            const GZ = rZ(ZZ, fZ);
            pZ.has(fZ) || GZ !== QZ && GZ !== sZ || !qZ(aZ, fZ) || (pZ.add(fZ), NZ.push(fZ))
          }
        const gZ = {
          ...ZZ
        };
        for (const IZ of pZ) {
          const fZ = rZ(ZZ, IZ) === sZ ? QZ : sZ,
            pZ = (0, aZ.l)(IZ).some((ZZ => aZ.k.has(ZZ)));
          if ((0, GZ.G)(fZ) && pZ) return null;
          gZ[yZ(IZ)] = fZ
        }
        for (const GZ of Object.keys(gZ)) gZ[GZ] === aZ.j[GZ] && delete gZ[GZ];
        return gZ
      },
      hZ = (ZZ, fZ) => null !== zZ((0, sZ.g)().bindings, IZ(ZZ), fZ),
      oZ = (ZZ, fZ) => {
        if (CZ(ZZ) === fZ) return !0;
        const QZ = zZ((0, sZ.g)().bindings, IZ(ZZ), fZ);
        return !!QZ && ((0, sZ.n)({
          bindings: QZ
        }), !0)
      },
      nZ = (ZZ, fZ) => {
        const QZ = (0, aZ.r)(fZ);
        return vZ.filter((fZ => yZ(fZ) === fZ && !QZ.includes(fZ) && rZ(ZZ, IZ(fZ)) !== CZ(fZ)))
      },
      JZ = ["southpaw", "triggersSwapped"],
      cZ = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      bZ = ZZ => Object.keys(cZ[ZZ]),
      AZ = (ZZ, fZ) => "southpaw" === ZZ ? fZ.swapSticks : bZ(ZZ).every((QZ => rZ(fZ.bindings, QZ) === cZ[ZZ][QZ])),
      WZ = (ZZ, fZ) => {
        const QZ = (0, sZ.g)();
        let GZ = QZ.bindings;
        for (const sZ of bZ(ZZ)) {
          const QZ = fZ ? cZ[ZZ][sZ] : aZ.j[sZ];
          if (GZ = zZ(GZ, sZ, QZ), !GZ) return !1
        }
        return (0, sZ.n)({
          swapSticks: "southpaw" === ZZ ? fZ : QZ.swapSticks,
          bindings: GZ
        }), !0
      },
      SZ = () => {
        (0, sZ.n)({
          swapSticks: !1,
          bindings: {}
        })
      },
      LZ = () => (0, sZ.g)().swapSticks ? "RightStick" : "LeftStick",
      eZ = () => (0, sZ.g)().swapSticks ? "LeftStick" : "RightStick",
      MZ = ZZ => (0, sZ.g)().swapSticks && (0, GZ.G)(ZZ),
      XZ = ZZ => MZ(ZZ) ? LZ() : eZ(),
      dZ = ZZ => {
        if (aZ.x.has(ZZ)) return LZ();
        const fZ = aZ.u[ZZ];
        return fZ && ("leaderboard" !== fZ || (0, pZ.e)(ZZ, (0, pZ.d)())) ? CZ(fZ) : null
      }
  },
  12760: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ControllerCategory: () => vy,
      ControllerGlyph: () => Cs,
      ControllerRoot: () => Cp,
      PadLobbyShortcuts: () => Xp,
      PadSneakChip: () => np,
      PadTooltip: () => cp,
      attachPressToContinue: () => kp,
      getBoundButton: () => gZ.h,
      getControllerSettings: () => CZ.g,
      getGlyphForNoaAction: () => gZ.o,
      getInventoryCursorState: () => qy,
      getMenuShortcutButton: () => YQ,
      getPadGlyphIconName: () => zp,
      getPadGlyphIconUrl: () => hp,
      getPadRepeatTiming: () => uZ.f,
      handOverPadFocus: () => hy,
      hasActivePad: () => uy,
      isPadSteppingSlots: () => zy
    });
    const aZ = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroPhoneDeniedApp":"Motion access is blocked. Restart the app, then allow it.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var sZ = QZ(1509),
      GZ = QZ(1857),
      pZ = QZ(12766),
      yZ = QZ(92),
      rZ = QZ(20),
      NZ = QZ(23),
      gZ = QZ(12800),
      IZ = QZ(12829),
      CZ = QZ(12812),
      KZ = QZ(12838),
      vZ = QZ(12772),
      uZ = QZ(13256),
      qZ = QZ(13264),
      zZ = QZ(2237);
    const hZ = (ZZ, fZ, QZ) => Math.max(fZ, Math.min(QZ, ZZ)),
      oZ = ZZ => Math.min(ZZ.width, ZZ.height) / 720,
      nZ = ZZ => Math.max(.15, ZZ);
    class JZ {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ZZ, fZ) {
        const QZ = Math.hypot(ZZ.x, ZZ.y) >= (ZZ => Math.max(.3, ZZ))(fZ);
        return this.locked ? (this.locked = QZ, !1) : QZ
      }
    }
    const cZ = (ZZ, fZ) => {
        const QZ = hZ(fZ.dtMs, 0, 100),
          aZ = QZ / 1e3,
          sZ = oZ(fZ.viewport) * (fZ.cursorSpeedPercent / 100),
          GZ = (0, vZ.j)(fZ.stick, nZ(fZ.moveDeadzone)),
          pZ = Math.hypot(GZ.x, GZ.y),
          yZ = ((ZZ, fZ, QZ) => {
            if (fZ < .3) return 0;
            const aZ = QZ / 350;
            return fZ >= .85 ? Math.min(1, ZZ + aZ) : Math.max(0, ZZ - aZ)
          })(ZZ.speedRamp, pZ, QZ);
        let rZ = ZZ.x,
          NZ = ZZ.y;
        if (pZ > 0) {
          const ZZ = .45 + .55 * yZ,
            QZ = fZ.context.overInteractive ? .45 : 1,
            gZ = 1400 * (ZZ => {
              const fZ = hZ(ZZ, 0, 1);
              return .3 * fZ + .7 * fZ * fZ
            })(pZ) * sZ * ZZ * QZ;
          rZ += GZ.x / pZ * gZ * aZ, NZ += GZ.y / pZ * gZ * aZ
        }
        const gZ = Math.hypot(fZ.dpad.x, fZ.dpad.y);
        if (gZ > 0) {
          const ZZ = 500 * sZ;
          rZ += fZ.dpad.x / gZ * ZZ * aZ, NZ += fZ.dpad.y / gZ * ZZ * aZ
        }
        const IZ = fZ.context.magnetTarget;
        if (IZ && pZ < .3 && 0 === gZ) {
          const ZZ = ((ZZ, fZ, QZ, aZ, sZ) => {
            const GZ = fZ.x - ZZ.x,
              pZ = fZ.y - ZZ.y,
              yZ = Math.hypot(GZ, pZ);
            if (0 === yZ) return {
              x: 0,
              y: 0
            };
            const rZ = Math.min(yZ, sZ * (1 - aZ / .3));
            let NZ = GZ / yZ * rZ,
              gZ = pZ / yZ * rZ;
            if (aZ > 0) {
              const ZZ = QZ.x / aZ,
                fZ = QZ.y / aZ,
                sZ = NZ * ZZ + gZ * fZ;
              sZ < 0 && (NZ -= sZ * ZZ, gZ -= sZ * fZ)
            }
            return {
              x: NZ,
              y: gZ
            }
          })({
            x: rZ,
            y: NZ
          }, IZ, GZ, pZ, 120 * oZ(fZ.viewport) * aZ);
          rZ += ZZ.x, NZ += ZZ.y
        }
        return {
          x: hZ(rZ, 0, Math.max(0, fZ.viewport.width - 1)),
          y: hZ(NZ, 0, Math.max(0, fZ.viewport.height - 1)),
          speedRamp: yZ
        }
      },
      bZ = ZZ => {
        const fZ = (0, vZ.j)(ZZ, .2);
        return 0 !== fZ.x || 0 !== fZ.y
      },
      AZ = (ZZ, fZ) => {
        const QZ = (0, vZ.j)(ZZ, .2),
          aZ = Math.hypot(QZ.x, QZ.y);
        if (0 === aZ) return {
          x: 0,
          y: 0
        };
        const sZ = aZ * aZ * 1600,
          GZ = hZ(fZ, 0, 100) / 1e3;
        return {
          x: QZ.x / aZ * sZ * GZ,
          y: QZ.y / aZ * sZ * GZ
        }
      };
    var WZ = QZ(5680),
      SZ = QZ(74),
      LZ = QZ(1360),
      eZ = QZ.n(LZ),
      MZ = QZ(1395);
    let XZ = 0,
      dZ = !1;
    class EZ {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ZZ) {
        this.element = ZZ, this.shownKey = "", this.gap = null
      }
      show(ZZ) {
        const fZ = this.element;
        if (!fZ) return;
        const QZ = ZZ ? this.keepOnScreen(fZ, ZZ) : null,
          aZ = QZ ? `${QZ.left},${QZ.top},${QZ.width},${QZ.height}` : "";
        if (aZ === this.shownKey) return;
        const sZ = "" === this.shownKey;
        this.shownKey = aZ, fZ.classList.toggle("Visible", null !== QZ), QZ && (fZ.classList.toggle("Snap", sZ), fZ.style.width = `${QZ.width}px`, fZ.style.height = `${QZ.height}px`, fZ.style.transform = `translate(${QZ.left}px, ${QZ.top}px)`, sZ && (fZ.offsetWidth, fZ.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ZZ, fZ) {
        var QZ;
        const aZ = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!dZ){dZ=!0;const ZZ=document.createElement("div");ZZ.setAttribute("aria-hidden","true"),ZZ.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ZZ),new ResizeObserver((()=>{XZ++})).observe(ZZ)}return String(XZ)})()}`;
        (null === (QZ = this.gap) || void 0 === QZ ? void 0 : QZ.key) !== aZ && (this.gap = {
          px: parseFloat(getComputedStyle(ZZ).paddingLeft) || 0,
          key: aZ
        });
        const sZ = this.gap.px + 2,
          GZ = Math.max(fZ.left, sZ),
          pZ = Math.max(fZ.top, sZ),
          yZ = Math.min(fZ.left + fZ.width, window.innerWidth - sZ),
          rZ = Math.min(fZ.top + fZ.height, window.innerHeight - sZ);
        return yZ <= GZ || rZ <= pZ ? fZ : {
          left: GZ,
          top: pZ,
          width: yZ - GZ,
          height: rZ - pZ
        }
      }
    }
    const tZ = ZZ => {
      let {
        placer: fZ,
        className: QZ
      } = ZZ;
      const aZ = (0, SZ.useCallback)((ZZ => {
        fZ.setElement(ZZ)
      }), [fZ]);
      return (0, MZ.jsx)("div", {
        ref: aZ,
        className: eZ()("PadReticle", QZ),
        "aria-hidden": !0
      })
    };
    var iZ = QZ(13270);
    const HZ = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const PZ = new class {
      constructor() {
        this.state = HZ, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ZZ) {
        if (fZ = this.state, QZ = ZZ, (fZ.visible || QZ.visible) && (fZ.visible !== QZ.visible || fZ.x !== QZ.x || fZ.y !== QZ.y || fZ.pressed !== QZ.pressed)) {
          var fZ, QZ;
          this.state = ZZ;
          for (const fZ of this.listeners) fZ(ZZ)
        }
      }
      hide() {
        this.set(HZ)
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
    };
    var UZ = QZ(13279);
    const kZ = (ZZ, fZ) => {
        let {
          kind: QZ,
          holding: aZ,
          hasPress: sZ,
          hasBack: GZ,
          slotHasItem: pZ
        } = fZ;
        switch (ZZ) {
          case "primary":
            return "slot" === QZ ? "slotPrimary" : "recipe" === QZ || "button" === QZ ? sZ ? "pressPrimary" : "click" : "textField" === QZ ? "openKeyboard" : null;
          case "secondary":
            return "slot" === QZ ? "slotSecondary" : "button" !== QZ && "recipe" !== QZ || !sZ ? null : "pressSecondary";
          case "quickMove":
            return "slot" === QZ && pZ ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === QZ && pZ && !aZ ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return aZ ? "cancel" : GZ ? "pressBack" : "close"
        }
      },
      VZ = ZZ => {
        const fZ = [];
        if (ZZ.hotbarPicking) return fZ.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), fZ.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), fZ;
        if (ZZ.holding) "slot" === ZZ.kind ? (fZ.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), fZ.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ZZ.kind && fZ.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), fZ.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), fZ.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ZZ.openButtonCloses && fZ.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var QZ;
          "slot" === ZZ.kind && ZZ.slotHasItem ? (fZ.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), fZ.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), fZ.push({
            actions: ["inventoryQuickMove"],
            labelKey: ZZ.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), fZ.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), fZ.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ZZ.kind && "recipe" !== ZZ.kind || !ZZ.pressHints ? "button" === ZZ.kind || "recipe" === ZZ.kind ? fZ.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ZZ.kind && fZ.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ZZ.pressHints.primary && fZ.push({
            actions: ["inventoryPrimary"],
            labelKey: ZZ.pressHints.primary
          }), ZZ.pressHints.secondary && fZ.push({
            actions: ["inventorySecondary"],
            labelKey: ZZ.pressHints.secondary
          }));
          const aZ = null === (QZ = ZZ.pressHints) || void 0 === QZ ? void 0 : QZ.back;
          aZ && fZ.push({
            actions: ["inventoryClose"],
            labelKey: aZ
          });
          const sZ = [];
          ZZ.openButtonCloses && sZ.push("inventory"), aZ || sZ.push("inventoryClose"), sZ.length > 0 && fZ.push({
            actions: sZ,
            labelKey: "inventoryClose"
          })
        }
        return fZ.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ZZ.hasCategories ? fZ.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ZZ.hasList && fZ.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), fZ
      };
    var DZ = QZ(13285),
      YZ = QZ(3227);
    class OZ {
      constructor(ZZ) {
        this.probes = ZZ, this.byContainer = new Map, this.byParent = new Map
      }
      find(ZZ, fZ) {
        const QZ = (0, WZ.e)(ZZ, "y", fZ);
        if (!QZ) return null;
        let aZ = this.byContainer.get(QZ);
        return aZ || (this.probes.push({
          element: QZ,
          rect: mZ(QZ.getBoundingClientRect())
        }), aZ = {
          container: QZ,
          box: (0, WZ.i)(QZ),
          group: RZ(QZ)
        }, this.byContainer.set(QZ, aZ)), aZ
      }
      findForParent(ZZ, fZ) {
        let QZ = this.byParent.get(ZZ);
        return void 0 === QZ && (QZ = this.find(ZZ, fZ), this.byParent.set(ZZ, QZ)), QZ
      }
    }
    const FZ = new WeakMap;
    let TZ = 0;
    const RZ = ZZ => {
        let fZ = FZ.get(ZZ);
        return fZ || (fZ = "el:" + TZ++, FZ.set(ZZ, fZ)), fZ
      },
      mZ = ZZ => ({
        left: ZZ.left,
        top: ZZ.top,
        width: ZZ.width,
        height: ZZ.height
      }),
      lZ = ZZ => ZZ.width > 0 && ZZ.height > 0,
      xZ = (ZZ, fZ) => lZ(ZZ) && ZZ.left + ZZ.width > 0 && ZZ.top + ZZ.height > 0 && ZZ.left < fZ.width && ZZ.top < fZ.height,
      wZ = (ZZ, fZ, QZ) => {
        const aZ = ZZ.top + ZZ.height / 2;
        return xZ(ZZ, fZ) && (!QZ || aZ >= QZ.top && aZ <= QZ.bottom)
      },
      jZ = ZZ => ({
        x: ZZ.left + ZZ.width / 2,
        y: ZZ.top + ZZ.height / 2
      }),
      BZ = (ZZ, fZ, QZ) => ZZ < 0 ? QZ >= 0 ? 0 : fZ - 1 : ((ZZ + QZ) % fZ + fZ) % fZ,
      Zf = ZZ => "Left" === ZZ || "Right" === ZZ,
      ff = (ZZ, fZ, QZ) => {
        const aZ = Zf(QZ),
          sZ = aZ ? ZZ.top : ZZ.left,
          GZ = aZ ? ZZ.height : ZZ.width,
          pZ = aZ ? fZ.top : fZ.left,
          yZ = aZ ? fZ.height : fZ.width,
          rZ = Math.max(0, Math.max(pZ - (sZ + GZ), sZ - (pZ + yZ)));
        return GZ > 1.5 * yZ ? {
          gap: rZ,
          offset: Math.max(0, pZ - sZ) + .1 * Math.max(0, sZ - pZ)
        } : {
          gap: rZ,
          offset: Math.abs(pZ + yZ / 2 - (sZ + GZ / 2))
        }
      },
      Qf = (ZZ, fZ, QZ) => {
        const aZ = ((ZZ, fZ, QZ) => {
          const aZ = jZ(ZZ),
            sZ = jZ(fZ),
            GZ = Zf(QZ) ? Math.min(ZZ.width, fZ.width) / 4 : Math.min(ZZ.height, fZ.height) / 4;
          switch (QZ) {
            case "Right":
              return sZ.x - aZ.x >= GZ ? Math.max(0, fZ.left - (ZZ.left + ZZ.width)) : null;
            case "Left":
              return aZ.x - sZ.x >= GZ ? Math.max(0, ZZ.left - (fZ.left + fZ.width)) : null;
            case "Down":
              return sZ.y - aZ.y >= GZ ? Math.max(0, fZ.top - (ZZ.top + ZZ.height)) : null;
            case "Up":
              return aZ.y - sZ.y >= GZ ? Math.max(0, ZZ.top - (fZ.top + fZ.height)) : null
          }
        })(ZZ, fZ, QZ);
        if (null === aZ) return null;
        const sZ = ff(ZZ, fZ, QZ);
        return aZ + 3 * sZ.gap + .5 * sZ.offset
      },
      af = (ZZ, fZ) => fZ.visible || null !== fZ.scrollGroup && fZ.scrollGroup === ZZ.scrollGroup,
      sf = (ZZ, fZ, QZ, aZ) => {
        let sZ = null,
          GZ = 1 / 0;
        for (const pZ of fZ) {
          if (pZ.key === ZZ.key || !af(ZZ, pZ) || !aZ(pZ)) continue;
          const fZ = Qf(ZZ.rect, pZ.rect, QZ);
          null !== fZ && fZ < GZ && (sZ = pZ, GZ = fZ)
        }
        return sZ
      },
      Gf = (ZZ, fZ, QZ) => {
        const aZ = sf(ZZ, fZ, QZ, (() => !0));
        if (!aZ || Zf(QZ) || null === ZZ.scrollGroup || aZ.scrollGroup === ZZ.scrollGroup) return aZ;
        const sZ = sf(ZZ, fZ, QZ, (fZ => 0 === ff(ZZ.rect, fZ.rect, QZ).gap));
        return null !== sZ && void 0 !== sZ ? sZ : aZ
      },
      pf = (ZZ, fZ, QZ) => {
        let aZ = null,
          sZ = 1 / 0;
        for (const GZ of fZ) {
          if (!GZ.visible || QZ && !QZ(GZ)) continue;
          const fZ = jZ(GZ.rect),
            pZ = Math.hypot(fZ.x - ZZ.x, fZ.y - ZZ.y);
          pZ < sZ && (aZ = GZ, sZ = pZ)
        }
        return aZ
      },
      yf = ZZ => {
        const {
          rect: fZ,
          clip: QZ
        } = ZZ;
        if (!QZ) return fZ;
        const aZ = Math.max(fZ.left, QZ.left),
          sZ = Math.max(fZ.top, QZ.top);
        return {
          left: aZ,
          top: sZ,
          width: Math.min(fZ.left + fZ.width, QZ.left + QZ.width) - aZ,
          height: Math.min(fZ.top + fZ.height, QZ.top + QZ.height) - sZ
        }
      },
      rf = (ZZ, fZ) => fZ.x >= ZZ.left && fZ.x < ZZ.left + ZZ.width && fZ.y >= ZZ.top && fZ.y < ZZ.top + ZZ.height,
      Nf = (ZZ, fZ) => {
        let QZ = null,
          aZ = 1 / 0;
        for (const sZ of fZ) {
          const fZ = yf(sZ);
          (sZ.visible || sZ.clip) && rf(fZ, ZZ) && (fZ.width * fZ.height < aZ && (QZ = sZ, aZ = fZ.width * fZ.height))
        }
        return QZ
      },
      gf = ZZ => {
        let fZ = null;
        for (const QZ of ZZ) {
          if (!QZ.visible) continue;
          if (!fZ) {
            fZ = QZ;
            continue
          }
          const ZZ = Math.min(fZ.rect.height, QZ.rect.height) / 2,
            aZ = QZ.rect.top - fZ.rect.top;
          (aZ < -ZZ || Math.abs(aZ) <= ZZ && QZ.rect.left < fZ.rect.left) && (fZ = QZ)
        }
        return fZ
      },
      If = (ZZ, fZ, QZ, aZ, sZ) => {
        const GZ = sZ % fZ,
          pZ = Math.floor(sZ / fZ);
        return {
          left: ZZ.left + GZ * QZ,
          top: ZZ.top + pZ * aZ,
          width: ZZ.width,
          height: ZZ.height
        }
      },
      Cf = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      Kf = ".LazyLoadedItemWrapper",
      vf = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      uf = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      qf = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      zf = ZZ => ZZ.hasAttribute("data-inven-idx") ? "slot" : ZZ.hasAttribute("data-recipe-key") ? "recipe" : ZZ.hasAttribute("data-craft-ingredient") || (0, YZ.u)(ZZ) ? "info" : (0, iZ.F)(ZZ) ? "textField" : "button",
      hf = (ZZ, fZ) => "slot" === fZ ? Number(ZZ.getAttribute("data-inven-idx")) : null,
      of = ZZ => ZZ.matches(Kf) ? ZZ.querySelector(vf) : ZZ,
      nf = ZZ => {
        var fZ, QZ;
        return {
          element: ZZ,
          recipe: null !== (fZ = ZZ && (null === (QZ = of(ZZ)) || void 0 === QZ ? void 0 : QZ.getAttribute("data-recipe-key"))) && void 0 !== fZ ? fZ : null
        }
      },
      Jf = ZZ => {
        const fZ = of(ZZ);
        if (!fZ) return {
          kind: "pending",
          idx: null
        };
        const QZ = zf(fZ);
        return {
          kind: QZ,
          idx: hf(fZ, QZ)
        }
      },
      bf = ZZ => {
        const fZ = [];
        for (const [QZ, aZ] of uf) {
          ZZ.matches(aZ) && fZ.push([QZ, ZZ]);
          for (const sZ of ZZ.querySelectorAll(aZ)) fZ.push([QZ, sZ])
        }
        return fZ
      },
      Af = (ZZ, fZ) => {
        for (const [QZ, aZ] of ZZ)
          if (aZ.contains(fZ)) return QZ;
        return "other"
      },
      Wf = (ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) => {
        var rZ;
        const NZ = ZZ.children,
          gZ = mZ(NZ[0].getBoundingClientRect()),
          IZ = [{
            element: NZ[0],
            rect: gZ
          }];
        if (GZ.push(IZ[0]), 0 === gZ.width || 0 === gZ.height) return;
        let CZ = 1;
        for (; CZ < NZ.length && Math.abs(NZ[CZ].getBoundingClientRect().top - gZ.top) < 1;) CZ++;
        const KZ = ZZ => {
            const fZ = {
              element: NZ[ZZ],
              rect: mZ(NZ[ZZ].getBoundingClientRect())
            };
            return GZ.push(fZ), IZ.push(fZ), fZ.rect
          },
          vZ = CZ > 1 ? KZ(1).left - gZ.left : gZ.width,
          uZ = NZ.length > CZ ? KZ(CZ).top - gZ.top : gZ.height,
          qZ = pZ.find(ZZ, fZ);
        let zZ = null;
        if (qZ) {
          var hZ;
          const {
            container: ZZ,
            box: fZ
          } = qZ;
          zZ = null !== (hZ = yZ.get(ZZ)) && void 0 !== hZ ? hZ : null, zZ || (zZ = {
            top: ZZ.scrollTop,
            left: ZZ.scrollLeft,
            box: fZ,
            viewport: aZ,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, yZ.set(ZZ, zZ)), zZ.probes.push(...IZ)
        }
        const oZ = sZ.length;
        for (let bZ = 0; bZ < NZ.length; bZ++) {
          var nZ, JZ, cZ;
          const ZZ = NZ[bZ],
            fZ = If(gZ, CZ, vZ, uZ, bZ),
            GZ = ZZ.firstElementChild ? ZZ.querySelector(vf) : null,
            pZ = GZ ? zf(GZ) : "pending";
          sZ.push({
            key: RZ(ZZ),
            rect: fZ,
            panel: QZ,
            scrollGroup: null !== (nZ = null === qZ || void 0 === qZ ? void 0 : qZ.group) && void 0 !== nZ ? nZ : null,
            visible: wZ(fZ, aZ, null === qZ || void 0 === qZ ? void 0 : qZ.box),
            clip: null !== (JZ = null === qZ || void 0 === qZ ? void 0 : qZ.box) && void 0 !== JZ ? JZ : null,
            element: ZZ,
            kind: pZ,
            idx: GZ ? hf(GZ, pZ) : null,
            scrollContainer: null !== (cZ = null === qZ || void 0 === qZ ? void 0 : qZ.container) && void 0 !== cZ ? cZ : null
          })
        }
        null === (rZ = zZ) || void 0 === rZ || rZ.targets.push(...sZ.slice(oZ))
      },
      Sf = ZZ => ZZ instanceof Element && null !== ZZ.closest(Kf),
      Lf = ZZ => null !== ZZ.scrollContainer && Sf(ZZ.element);
    class ef {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ZZ, fZ, QZ, aZ) {
        this.latched = {
          source: ZZ,
          focusKey: fZ,
          sinceMs: QZ,
          hold: {
            id: ++this.presses,
            holdMs: aZ
          }
        }
      }
      update(ZZ, fZ, QZ) {
        const aZ = this.latched;
        return aZ ? ZZ && fZ === aZ.focusKey ? QZ - aZ.sinceMs < aZ.hold.holdMs ? null : (this.latched = null, aZ.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.latched) || void 0 === fZ ? void 0 : fZ.hold) && void 0 !== ZZ ? ZZ : null
      }
      reset() {
        this.latched = null
      }
    }
    var Mf = QZ(13293);
    const Xf = {
        kind: "none"
      },
      df = ZZ => ({
        x: ZZ.clientX,
        y: ZZ.clientY
      }),
      Ef = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class tf {
      constructor() {
        this.hovered = Xf, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ZZ, fZ, QZ, aZ, sZ) {
        const GZ = null !== fZ ? {
            kind: "slot",
            idx: fZ
          } : QZ ? {
            kind: "element",
            element: QZ
          } : Xf,
          pZ = `${sZ}|${Math.round(aZ.clientX)},${Math.round(aZ.clientY)}`,
          yZ = (rZ = this.hovered, NZ = GZ, "slot" === rZ.kind && "slot" === NZ.kind ? rZ.idx === NZ.idx : "element" === rZ.kind && "element" === NZ.kind ? rZ.element === NZ.element : rZ.kind === NZ.kind);
        var rZ, NZ;
        if (yZ && pZ === this.signature) return;
        const gZ = !yZ || sZ !== this.holding || "" === this.signature;
        this.signature = pZ, this.holding = sZ, this.lastPoint = aZ;
        const IZ = this.hovered;
        if (this.hovered = GZ, "slot" === GZ.kind) return this.leaveElement(IZ, null, aZ), void(gZ ? ZZ.hover(GZ.idx, aZ) : ZZ.moveTo(aZ));
        if (yZ) return void("element" === GZ.kind ? (0, iZ.o)(GZ.element, GZ.element, df(aZ)) : ZZ.hover(null, aZ));
        ZZ.hover(null, aZ);
        const CZ = "element" === GZ.kind ? GZ.element : null;
        "element" === IZ.kind ? (0, iZ.o)(IZ.element, CZ, df(aZ)) : CZ && (0, iZ.o)(null, CZ, df(aZ))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ZZ) {
        const fZ = this.hovered;
        this.hovered = Xf, this.signature = "", "none" !== fZ.kind && (this.leaveElement(fZ, null, this.lastPoint), ZZ && "slot" === fZ.kind && ZZ.hover(null, this.lastPoint))
      }
      leaveElement(ZZ, fZ, QZ) {
        "element" === ZZ.kind && (0, iZ.o)(ZZ.element, fZ, df(QZ))
      }
    }
    class Hf {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ZZ, fZ) {
        bZ(ZZ) && (this.lastTiltedMs = fZ)
      }
      allowsClick(ZZ) {
        return ZZ - this.lastTiltedMs > 150
      }
    }
    class Pf {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ZZ) {
        return 0 !== (0, vZ.j)(ZZ, .2).y
      }
      step(ZZ, fZ, QZ) {
        ZZ !== this.container && (this.container = ZZ, this.remainder = 0);
        const aZ = AZ(fZ, QZ).y;
        if (0 === aZ) return this.remainder = 0, !1;
        const sZ = this.remainder + aZ,
          GZ = Math.trunc(sZ);
        if (this.remainder = sZ - GZ, 0 === GZ) return !1;
        const pZ = ZZ.scrollTop;
        return ZZ.scrollTop = pZ + GZ, ZZ.scrollTop !== pZ
      }
      current() {
        var ZZ;
        return null !== (ZZ = this.container) && void 0 !== ZZ && ZZ.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Uf = QZ(13302);
    const kf = "[data-pad-inventory-default]",
      Vf = ".HotBarGameItemsContainer .InvenItem.Selected",
      Df = {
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
      Yf = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      Of = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      Ff = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Tf = [...Of, ...Ff],
      Rf = () => {
        return ZZ = (0, gZ.h)("inventory"), !Tf.map(gZ.h).includes(ZZ) && !(0, vZ.G)(ZZ);
        var ZZ
      },
      mf = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      lf = (ZZ, fZ) => {
        const QZ = !(null === fZ || void 0 === fZ || !fZ.isHolding());
        return function(ZZ, fZ) {
          const QZ = ZZ.find((ZZ => ZZ.visible && fZ(ZZ)));
          if (QZ) return QZ;
          for (var aZ = arguments.length, sZ = new Array(aZ > 2 ? aZ - 2 : 0), GZ = 2; GZ < aZ; GZ++) sZ[GZ - 2] = arguments[GZ];
          for (const pZ of sZ) {
            const fZ = gf(ZZ.filter(pZ));
            if (fZ) return fZ
          }
          return gf(ZZ)
        }(ZZ, (ZZ => {
          const {
            element: fZ
          } = ZZ;
          return fZ.matches(kf) || null !== fZ.querySelector(kf) || fZ.matches(Vf)
        }), (ZZ => "slot" === ZZ.kind ? QZ || null !== ZZ.idx && !(null === fZ || void 0 === fZ || !fZ.hasItemAt(ZZ.idx)) : "recipe" === ZZ.kind || "pending" === ZZ.kind), (ZZ => "slot" === ZZ.kind || "button" === ZZ.kind))
      };
    class xf {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ZZ => {
          ZZ.some((ZZ => !Sf(ZZ.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ZZ => {
          this.scrolled(ZZ.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ZZ = [],
              fZ = [];
            let QZ = !1;
            const aZ = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              sZ = new Map,
              GZ = new OZ(fZ);
            for (const IZ of document.querySelectorAll(Cf)) {
              const gZ = bf(IZ);
              QZ ||= null !== IZ.querySelector(".CreativeCategoryTab");
              for (const QZ of IZ.querySelectorAll(`${Kf}:first-child`)) {
                const pZ = QZ.parentElement;
                Wf(pZ, IZ, Af(gZ, pZ), aZ, ZZ, fZ, GZ, sZ)
              }
              for (const QZ of IZ.querySelectorAll(vf)) {
                var pZ, yZ, rZ, NZ;
                if (QZ.closest(Kf) || QZ.closest("[data-pad-ignore]")) continue;
                const CZ = null === (pZ = QZ.parentElement) || void 0 === pZ ? void 0 : pZ.closest(vf);
                if (CZ && IZ.contains(CZ)) continue;
                const KZ = zf(QZ),
                  vZ = hf(QZ, KZ);
                if (-1 === vZ) continue;
                const uZ = mZ(QZ.getBoundingClientRect());
                fZ.push({
                  element: QZ,
                  rect: uZ
                });
                const qZ = GZ.findForParent(QZ.parentElement, IZ),
                  zZ = qZ && !sZ.has(qZ.container) ? qZ : null;
                (zZ ? lZ(uZ) : xZ(uZ, aZ)) && ZZ.push({
                  key: RZ(QZ),
                  rect: uZ,
                  panel: Af(gZ, QZ),
                  scrollGroup: null !== (yZ = null === zZ || void 0 === zZ ? void 0 : zZ.group) && void 0 !== yZ ? yZ : null,
                  visible: wZ(uZ, aZ, null === zZ || void 0 === zZ ? void 0 : zZ.box),
                  clip: null !== (rZ = null === zZ || void 0 === zZ ? void 0 : zZ.box) && void 0 !== rZ ? rZ : null,
                  element: QZ,
                  kind: KZ,
                  idx: vZ,
                  scrollContainer: null !== (NZ = null === zZ || void 0 === zZ ? void 0 : zZ.container) && void 0 !== NZ ? NZ : null
                })
              }
            }
            for (const [IZ, CZ] of sZ) CZ.holdsOthers = fZ.some((ZZ => ZZ.element !== IZ && IZ.contains(ZZ.element) && !ZZ.element.closest(Kf)));
            const gZ = new Map;
            for (const IZ of ZZ) gZ.set(IZ.element, IZ);
            return {
              targets: ZZ,
              byElement: gZ,
              hasCategories: QZ,
              probes: fZ,
              scrollers: sZ
            }
          })(), this.observer.disconnect();
          for (const ZZ of document.querySelectorAll(Cf)) this.observer.observe(ZZ, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ZZ) {
        !this.set || ZZ instanceof Element && ((ZZ, fZ) => {
          const QZ = ZZ.scrollers.get(fZ);
          if (!QZ || QZ.holdsOthers || fZ.scrollLeft !== QZ.left) return !1;
          const aZ = fZ.scrollTop - QZ.top;
          if (0 === aZ) return !0;
          QZ.top = fZ.scrollTop;
          for (const sZ of QZ.probes) sZ.rect.top -= aZ;
          for (const sZ of QZ.targets) sZ.rect.top -= aZ, sZ.visible = wZ(sZ.rect, QZ.viewport, QZ.box);
          return !0
        })(this.set, ZZ) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ZZ => {
          return fZ = ZZ.rect, QZ = ZZ.element.getBoundingClientRect(), !(fZ.left === QZ.left && fZ.top === QZ.top && fZ.width === QZ.width && fZ.height === QZ.height);
          var fZ, QZ
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const wf = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(vZ.C.map((ZZ => [ZZ, (0, uZ.e)(vZ.F)]))), this.stickRepeat = new vZ.b((0, uZ.e)(vZ.cb)), this.pageUpTimer = (0, uZ.e)(vZ.Z), this.pageDownTimer = (0, uZ.e)(vZ.Z), this.stickGate = new JZ, this.pointer = null, this.activePress = null, this.dropLatch = new ef, this.scroller = new Pf, this.scrollStickClick = new Hf, this.hover = new tf, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new EZ, this.targets = new xf, this.hasCategories = !1, this.wasShowing = !1, this.state = Mf.c, this.isActive = () => (0, DZ.g)(), this.isShowing = () => "inventory" === IZ.c.getActiveConsumerName() && (0, KZ.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, DZ.e)()), (0, DZ.g)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ZZ;
            this.reopenSlotIdx = null !== (ZZ = this.focused ? Jf(this.focused).idx : null) && void 0 !== ZZ ? ZZ : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, DZ.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ZZ => {
            (0, yZ.unstable_batchedUpdates)((() => {
              this.frame(ZZ)
            }))
          }, this.shouldBlockRealPointer = ZZ => ZZ.isTrusted && !(0, zZ.n)(ZZ) && this.isShowing(), this.noteRealPointer = ZZ => {
            ZZ instanceof MouseEvent && ZZ.isTrusted && !(0, zZ.n)(ZZ) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ZZ.clientX, this.lastRealPointer.y = ZZ.clientY)
          }, this.wakePressActs = ZZ => {
            var fZ;
            return ZZ === (0, gZ.h)("inventoryClose") ? !(null !== (fZ = (0, DZ.e)()) && void 0 !== fZ && fZ.isHolding()) : !(ZZ !== (0, gZ.h)("inventory") || !Rf()) || ((0, vZ.G)(ZZ) ? this.isNavButton(ZZ) : Ff.some((fZ => (0, gZ.h)(fZ) === ZZ)))
          }
        }
        frame(ZZ) {
          var fZ, QZ, aZ, sZ, GZ;
          const pZ = (0, DZ.e)();
          if (!(0, KZ.h)()) return void(this.wasShowing && (this.endInteraction(pZ), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ZZ.wokeDevice && this.focusWakePointer(!(null === pZ || void 0 === pZ || !pZ.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, CZ.g)().inventoryNavigation || this.pointer || this.engagePointer();
          const yZ = performance.now();
          this.handleNavigation(ZZ, yZ), this.handlePanels(ZZ), this.handlePaging(ZZ, yZ), this.handleScroll(ZZ), this.handleButtons(ZZ, yZ, pZ), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const rZ = this.ensureFocus(),
            NZ = this.focusContext(pZ);
          this.ring.show(rZ);
          const IZ = "slot" === NZ.kind ? NZ.idx : null,
            vZ = null !== (fZ = null === (QZ = NZ.actionElement) || void 0 === QZ ? void 0 : QZ.querySelector(".DoCraftItem")) && void 0 !== fZ ? fZ : NZ.actionElement;
          this.pointer ? (this.hover.sync(pZ, IZ, vZ, ((ZZ, fZ) => {
            const QZ = fZ ? Ef() : 0;
            return {
              clientX: ZZ.x - QZ,
              clientY: ZZ.y - QZ
            }
          })(this.pointer, NZ.holding), NZ.holding), PZ.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ZZ.isHeld((0, gZ.h)("inventoryPrimary"))
          })) : rZ && this.focused && this.hover.sync(pZ, IZ, vZ, ((ZZ, fZ) => {
            if (!fZ) return {
              clientX: ZZ.left + ZZ.width - 10,
              clientY: ZZ.top + ZZ.height / 2 - 10
            };
            const QZ = Ef();
            return {
              clientX: ZZ.left + ZZ.width / 2 - QZ,
              clientY: ZZ.top + ZZ.height / 2 - QZ
            }
          })(rZ, NZ.holding), NZ.holding), this.publishState({
            showing: !0,
            kind: NZ.kind,
            holding: NZ.holding,
            slotHasItem: NZ.slotHasItem,
            pressHints: null !== (aZ = null === (sZ = NZ.press) || void 0 === sZ ? void 0 : sZ.hints) && void 0 !== aZ ? aZ : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && Lf(this.focusTarget),
            openButtonCloses: Rf(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === NZ.kind && !(null === (GZ = NZ.actionElement) || void 0 === GZ || !GZ.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ZZ) {
          var fZ;
          const QZ = (0, KZ.b)();
          if (!QZ) return;
          this.targets.revalidate();
          const aZ = this.getTargets().targets;
          this.setFocus(null !== (fZ = Nf(QZ, aZ)) && void 0 !== fZ ? fZ : ZZ ? pf(QZ, aZ, (ZZ => {
            let {
              rect: fZ
            } = ZZ;
            const aZ = Math.max(fZ.left - QZ.x, 0, QZ.x - (fZ.left + fZ.width)),
              sZ = Math.max(fZ.top - QZ.y, 0, QZ.y - (fZ.top + fZ.height));
            return Math.hypot(aZ, sZ) <= Math.min(fZ.width, fZ.height) / 2
          })) : null, !1), "cursor" === (0, CZ.g)().inventoryNavigation && (this.pointer = {
            x: QZ.x,
            y: QZ.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ZZ = this.lastRealPointer;
          if (!ZZ || "keyboardMouse" !== rZ.e.get("activeInputDevice")) return;
          const fZ = document.elementFromPoint(ZZ.x, ZZ.y);
          fZ && (0, iZ.o)(null, fZ, ZZ)
        }
        endInteraction(ZZ) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const fZ of this.dpadTimers.values()) fZ.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ZZ), this.ring.hide(), this.releasePointer(), this.publishState(Mf.c)
        }
        getTargets() {
          const ZZ = this.targets.get();
          return this.hasCategories = ZZ.hasCategories, ZZ
        }
        currentTarget() {
          var ZZ;
          return this.focused && null !== (ZZ = this.getTargets().byElement.get(this.focused)) && void 0 !== ZZ ? ZZ : null
        }
        readFocusRect() {
          const ZZ = this.focused;
          if (null === ZZ || void 0 === ZZ || !ZZ.isConnected || !ZZ.closest(Cf)) return null;
          const fZ = ZZ.getBoundingClientRect();
          return fZ.width > 0 && fZ.height > 0 ? {
            left: fZ.left,
            top: fZ.top,
            width: fZ.width,
            height: fZ.height
          } : null
        }
        ensureFocus() {
          const ZZ = this.readFocusRect();
          if (ZZ || this.pointer) return ZZ;
          const {
            targets: fZ,
            byElement: QZ
          } = this.getTargets();
          let aZ = null,
            sZ = !1;
          if (this.lastRect) aZ = pf(jZ(this.lastRect), fZ);
          else {
            var GZ, pZ;
            const ZZ = ((ZZ, fZ) => {
                const QZ = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return QZ ? lf(ZZ.filter((ZZ => QZ.contains(ZZ.element))), fZ) : null
              })(fZ, (0, DZ.e)()),
              yZ = fZ.find((ZZ => null !== ZZ.idx && ZZ.idx === this.reopenSlotIdx)),
              rZ = document.querySelector(Vf);
            sZ = null !== ZZ || void 0 !== yZ, aZ = null !== (GZ = null !== (pZ = null !== ZZ && void 0 !== ZZ ? ZZ : yZ) && void 0 !== pZ ? pZ : rZ && QZ.get(rZ)) && void 0 !== GZ ? GZ : gf(fZ)
          }
          return this.setFocus(aZ, sZ), this.lastRect
        }
        setFocus(ZZ) {
          let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ZZ && (this.focused = ZZ.element, this.focusTarget = ZZ, this.panelMemory.set(ZZ.panel, ZZ.element), fZ && ZZ.scrollContainer && ((ZZ, fZ) => {
            const QZ = ZZ.getBoundingClientRect(),
              aZ = (0, WZ.i)(fZ),
              sZ = fZ.scrollTop;
            return QZ.top < aZ.top ? fZ.scrollTop -= aZ.top - QZ.top : QZ.bottom > aZ.bottom && (fZ.scrollTop += QZ.bottom - aZ.bottom), fZ.scrollTop !== sZ
          })(ZZ.element, ZZ.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, CZ.g)().inventoryNavigation) {
              if (this.lastRect) {
                const ZZ = jZ(this.lastRect);
                this.pointer = {
                  x: ZZ.x,
                  y: ZZ.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ZZ = this.lastRect ? jZ(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ZZ.x,
            y: ZZ.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, PZ.hide()
        }
        hoverAtPointer() {
          var ZZ;
          const fZ = Nf(this.pointer, this.getTargets().targets);
          this.focusTarget = fZ, (null === fZ || void 0 === fZ ? void 0 : fZ.element) !== this.focused && (this.focused = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.element) && void 0 !== ZZ ? ZZ : null, fZ && (this.panelMemory.set(fZ.panel, fZ.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ZZ, fZ) {
          const QZ = this.focusTarget,
            aZ = QZ && (0, CZ.g)().cursorMagnetism ? jZ(yf(QZ)) : null;
          this.pointer = cZ(this.pointer, {
            stick: ZZ.leftStick,
            moveDeadzone: (0, CZ.g)().moveDeadzone,
            dpad: fZ,
            dtMs: ZZ.dtMs,
            cursorSpeedPercent: (0, CZ.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: aZ
            }
          })
        }
        move(ZZ) {
          this.targets.revalidate();
          const fZ = this.currentTarget();
          fZ && this.setFocus(Gf(fZ, this.getTargets().targets, ZZ))
        }
        step(ZZ) {
          const fZ = this.pointer;
          if (fZ && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ZZ, fZ, QZ) => {
            var aZ;
            const sZ = {
              key: "",
              rect: {
                left: ZZ.x,
                top: ZZ.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (aZ = Gf(sZ, fZ, QZ)) && void 0 !== aZ ? aZ : pf(ZZ, fZ)
          })(fZ, this.getTargets().targets, ZZ));
          this.move(ZZ)
        }
        isNavButton(ZZ) {
          return !Of.some((fZ => (0, gZ.h)(fZ) === ZZ)) && !(ZZ === (0, gZ.h)("inventory") && Rf())
        }
        handleNavigation(ZZ, fZ) {
          const QZ = (0, CZ.g)().inventoryNavigation,
            aZ = {
              x: 0,
              y: 0
            };
          let sZ = null;
          for (const rZ of vZ.C) {
            const GZ = this.isNavButton(rZ) && ZZ.isHeld(rZ);
            GZ && (aZ.x += Df[rZ].x, aZ.y += Df[rZ].y), this.dpadTimers.get(rZ).update(GZ, fZ) && "cursor" !== QZ && (sZ ??= rZ)
          }
          const GZ = this.stickGate.update(ZZ.leftStick, (0, CZ.g)().moveDeadzone);
          if (sZ && (this.step(sZ), this.stickGate.lock()), "slot" !== QZ) {
            const fZ = ((ZZ, fZ, QZ, aZ) => "hybrid" !== ZZ ? "cursor" === ZZ : !aZ && (fZ || QZ))(QZ, null !== this.pointer, GZ, null !== sZ);
            return fZ && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ZZ, "cursor" === QZ ? aZ : {
              x: 0,
              y: 0
            }))
          }
          const pZ = (0, vZ.j)(ZZ.leftStick, (0, CZ.g)().moveDeadzone),
            yZ = this.stickRepeat.update(GZ ? (0, vZ.gb)(pZ) : null, fZ);
          yZ && this.move(yZ)
        }
        applyCategoryPlace() {
          const ZZ = this.placeAfterCategory;
          if (!ZZ) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const fZ = pf(jZ(ZZ.rect), this.getTargets().targets, (fZ => fZ.scrollGroup === ZZ.scrollGroup));
          this.setFocus(fZ, !1)
        }
        applyFocusRequest() {
          const ZZ = (0, DZ.s)();
          ZZ && (this.targets.invalidate(), this.setFocus((0, DZ.d)(this.getTargets().targets, ZZ)))
        }
        handlePanels(ZZ) {
          var fZ, QZ, aZ;
          const sZ = ZZ.wasPressed((0, gZ.h)("inventoryPanelPrevious")),
            GZ = ZZ.wasPressed((0, gZ.h)("inventoryPanelNext"));
          if (!sZ && !GZ) return;
          const {
            targets: pZ
          } = this.getTargets(), yZ = (rZ = ((ZZ, fZ) => {
            const QZ = [];
            for (const sZ of ZZ) sZ.visible && !QZ.includes(sZ.panel) && QZ.push(sZ.panel);
            const aZ = ZZ => {
              const aZ = fZ.indexOf(ZZ);
              return -1 === aZ ? fZ.length + QZ.indexOf(ZZ) : aZ
            };
            return QZ.sort(((ZZ, fZ) => aZ(ZZ) - aZ(fZ)))
          })(pZ, qf), NZ = null !== (fZ = null === (QZ = this.focusTarget) || void 0 === QZ ? void 0 : QZ.panel) && void 0 !== fZ ? fZ : null, IZ = GZ ? 1 : -1, 0 === rZ.length ? null : rZ[BZ(null === NZ ? -1 : rZ.indexOf(NZ), rZ.length, IZ)]);
          var rZ, NZ, IZ;
          if (null === yZ) return;
          const CZ = this.panelMemory.get(yZ),
            KZ = pZ.filter((ZZ => ZZ.panel === yZ)),
            vZ = null !== (aZ = KZ.find((ZZ => ZZ.element === CZ && ZZ.visible))) && void 0 !== aZ ? aZ : lf(KZ, (0, DZ.e)());
          this.setFocus(vZ)
        }
        handlePaging(ZZ, fZ) {
          const QZ = (0, gZ.h)("menuPageUp"),
            aZ = (0, gZ.h)("menuPageDown"),
            sZ = this.pageUpTimer.update(ZZ.isHeld(QZ), fZ),
            GZ = this.pageDownTimer.update(ZZ.isHeld(aZ), fZ);
          if (!sZ && !GZ) return;
          const pZ = GZ ? 1 : -1;
          if (!ZZ.wasPressed(GZ ? aZ : QZ) && this.hasCategories) return;
          if ((ZZ => {
              const fZ = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === fZ.length) return !1;
              const QZ = fZ.findIndex((ZZ => ZZ.classList.contains("Selected"))),
                aZ = fZ[BZ(QZ, fZ.length, ZZ)];
              return (0, iZ.l)(aZ, (0, iZ.w)(aZ)), !0
            })(pZ)) {
            var yZ, rZ;
            this.targets.invalidate();
            const ZZ = null !== (yZ = null === (rZ = this.focusTarget) || void 0 === rZ ? void 0 : rZ.scrollGroup) && void 0 !== yZ ? yZ : null,
              fZ = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ZZ && fZ && !this.pointer ? {
              rect: fZ,
              scrollGroup: ZZ
            } : null)
          }
          const {
            targets: NZ
          } = this.getTargets(), IZ = this.currentTarget(), CZ = IZ && Lf(IZ) ? IZ : NZ.find((ZZ => Lf(ZZ) && ZZ.visible));
          if (!CZ) return;
          const KZ = ((ZZ, fZ, QZ, aZ) => {
            if (null === ZZ.scrollGroup) return null;
            const sZ = jZ(ZZ.rect),
              GZ = sZ.x,
              pZ = sZ.y + ("Down" === QZ ? aZ : -aZ);
            let yZ = null,
              rZ = 1 / 0;
            for (const NZ of fZ) {
              if (NZ.scrollGroup !== ZZ.scrollGroup || NZ.key === ZZ.key) continue;
              const fZ = jZ(NZ.rect);
              if ("Down" === QZ ? fZ.y <= sZ.y : fZ.y >= sZ.y) continue;
              const aZ = Math.hypot(fZ.x - GZ, fZ.y - pZ);
              aZ < rZ && (yZ = NZ, rZ = aZ)
            }
            return yZ
          })(CZ, NZ, pZ > 0 ? "Down" : "Up", CZ.scrollContainer.clientHeight);
          this.setFocus(null !== KZ && void 0 !== KZ ? KZ : CZ)
        }
        handleScroll(ZZ) {
          var fZ, QZ, aZ, sZ, GZ, pZ;
          if (!this.scroller.isScrolling(ZZ.rightStick)) return void this.scroller.reset();
          const {
            targets: yZ
          } = this.getTargets(), rZ = this.pointer, NZ = !rZ && this.focusTarget && Lf(this.focusTarget) ? this.focusTarget.scrollContainer : null, gZ = rZ && (null === (fZ = yZ.find((ZZ => ZZ.clip && rf(ZZ.clip, rZ)))) || void 0 === fZ ? void 0 : fZ.scrollContainer), IZ = null !== (QZ = null !== (aZ = null !== (sZ = this.scroller.current()) && void 0 !== sZ ? sZ : gZ) && void 0 !== aZ ? aZ : NZ) && void 0 !== QZ ? QZ : null === (GZ = yZ.find(Lf)) || void 0 === GZ ? void 0 : GZ.scrollContainer;
          if (!IZ || !this.scroller.step(IZ, ZZ.rightStick, ZZ.dtMs)) return;
          this.targets.scrolled(IZ);
          const CZ = rZ || (null === (pZ = this.focusTarget) || void 0 === pZ ? void 0 : pZ.scrollContainer) !== IZ ? null : this.readFocusRect();
          if (!CZ) return;
          const KZ = (0, WZ.i)(IZ),
            vZ = jZ(CZ);
          if (vZ.y < KZ.top || vZ.y > KZ.bottom) {
            const ZZ = this.focusTarget.scrollGroup,
              fZ = pf(vZ, this.getTargets().targets, (fZ => fZ.scrollGroup === ZZ));
            this.setFocus(fZ, !1)
          }
        }
        focusContext(ZZ) {
          const {
            kind: fZ,
            idx: QZ
          } = this.focused ? Jf(this.focused) : {
            kind: null,
            idx: null
          }, aZ = this.focused ? of(this.focused) : null, sZ = aZ ? (0, Uf.b)(aZ) : null;
          return {
            kind: fZ,
            idx: QZ,
            actionElement: aZ,
            press: sZ,
            hasPress: null !== sZ,
            hasBack: !(null === sZ || void 0 === sZ || !sZ.back),
            holding: ZZ.isHolding(),
            slotHasItem: null !== QZ && ZZ.hasItemAt(QZ)
          }
        }
        handleButtons(ZZ, fZ, QZ) {
          var aZ, sZ;
          if (!this.activePress || ZZ.isHeld(this.activePress.button) && (aZ = this.activePress.target, sZ = this.focused, null !== aZ.recipe ? nf(sZ).recipe === aZ.recipe : sZ === aZ.element) || this.releasePress(), this.scrollStickClick.update(ZZ.rightStick, fZ), !this.handleHotbarPick(ZZ, QZ)) {
            for (const [aZ, sZ] of Yf) {
              const GZ = (0, gZ.h)(sZ);
              if (!ZZ.wasPressed(GZ) || "openButton" === aZ && !Rf()) continue;
              if ("RS" === GZ && !this.scrollStickClick.allowsClick(fZ)) continue;
              const pZ = this.focusContext(QZ),
                yZ = kZ(aZ, pZ);
              yZ && this.runIntent(yZ, pZ, GZ, QZ)
            }
            this.handleDrop(ZZ, fZ, QZ)
          }
        }
        handleHotbarPick(ZZ, fZ) {
          const QZ = this.hotbarPick;
          if (!QZ) return !1;
          const aZ = ZZ.wasPressed((0, gZ.h)("inventoryPrimary")) || ZZ.wasPressed((0, gZ.h)("inventoryHotbarSwap"));
          if (!aZ && !ZZ.wasPressed((0, gZ.h)("inventoryClose")) && !fZ.isHolding()) return !(ZZ.wasPressed((0, gZ.h)("inventory")) && Rf());
          const sZ = this.focusTarget;
          aZ && "hotbar" === (null === sZ || void 0 === sZ ? void 0 : sZ.panel) && null !== sZ.idx && sZ.idx !== QZ.idx && (fZ.swapWithHotbar(sZ.idx, QZ.idx), this.afterAction()), this.hotbarPick = null;
          const GZ = QZ.element.isConnected ? this.getTargets().byElement.get(QZ.element) : void 0;
          return GZ && this.setFocus(GZ), !0
        }
        startHotbarPick(ZZ) {
          var fZ;
          const {
            targets: QZ,
            byElement: aZ
          } = this.getTargets(), sZ = document.querySelector(Vf), GZ = null !== (fZ = sZ && aZ.get(sZ)) && void 0 !== fZ ? fZ : QZ.find((ZZ => "hotbar" === ZZ.panel));
          GZ && this.focused && (this.hotbarPick = {
            idx: ZZ,
            element: this.focused
          }, this.setFocus(GZ))
        }
        focusKey() {
          return this.focused ? RZ(this.focused) : null
        }
        handleDrop(ZZ, fZ, QZ) {
          const aZ = (0, gZ.h)("inventoryDrop");
          if (ZZ.wasPressed(aZ)) {
            const ZZ = (sZ = this.focusContext(QZ)).holding ? {
              kind: "held"
            } : "slot" === sZ.kind && sZ.slotHasItem && null !== sZ.idx ? {
              kind: "slot",
              idx: sZ.idx
            } : null;
            return void(ZZ && (this.dropFrom(ZZ, !1, QZ), this.dropLatch.press(ZZ, this.focusKey(), fZ, qZ.c[(0, CZ.g)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var sZ;
          const GZ = this.dropLatch.update(ZZ.isHeld(aZ), this.focusKey(), fZ);
          GZ && ((ZZ, fZ, QZ) => "held" === ZZ.kind ? fZ : !fZ && QZ(ZZ.idx))(GZ, QZ.isHolding(), QZ.hasItemAt) && (this.dropFrom(GZ, !0, QZ), this.afterAction())
        }
        dropFrom(ZZ, fZ, QZ) {
          "held" === ZZ.kind ? QZ.dropHeld(fZ, this.slotPoint()) : QZ.dropSlot(ZZ.idx, fZ)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ZZ => {
            const fZ = jZ(ZZ);
            return {
              clientX: fZ.x,
              clientY: fZ.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ZZ, fZ, QZ, aZ) {
          const sZ = fZ.idx,
            GZ = fZ.actionElement;
          switch (GZ && mf.has(ZZ) && (0, zZ.q)(GZ), ZZ) {
            case "slotPrimary":
              aZ.primary(sZ, this.slotPoint());
              break;
            case "slotSecondary":
              aZ.secondary(sZ, this.slotPoint());
              break;
            case "slotQuickMove":
              aZ.quickMove(sZ, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(sZ);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(fZ.press, "pressPrimary" === ZZ ? "primary" : "secondary", QZ);
              break;
            case "click":
              (0, iZ.l)(GZ, (0, iZ.w)(GZ));
              break;
            case "openKeyboard":
              (0, iZ.F)(GZ) && (0, iZ.E)(GZ);
              break;
            case "pressBack":
              fZ.press.back();
              break;
            case "cancel":
              aZ.cancel();
              break;
            case "close":
              return this.releasePress(), void aZ.close()
          }
          this.afterAction()
        }
        startPress(ZZ, fZ, QZ) {
          this.releasePress(), ZZ.press(fZ) && (this.activePress = {
            handlers: ZZ,
            button: QZ,
            target: nf(this.focused)
          })
        }
        releasePress() {
          var ZZ, fZ, QZ;
          null === (ZZ = this.activePress) || void 0 === ZZ || null === (fZ = (QZ = ZZ.handlers).release) || void 0 === fZ || fZ.call(QZ), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ZZ) {
          ((ZZ, fZ) => {
            var QZ, aZ, sZ, GZ, pZ, yZ;
            return ZZ.showing === fZ.showing && ZZ.kind === fZ.kind && ZZ.holding === fZ.holding && ZZ.slotHasItem === fZ.slotHasItem && (null === (QZ = ZZ.pressHints) || void 0 === QZ ? void 0 : QZ.primary) === (null === (aZ = fZ.pressHints) || void 0 === aZ ? void 0 : aZ.primary) && (null === (sZ = ZZ.pressHints) || void 0 === sZ ? void 0 : sZ.secondary) === (null === (GZ = fZ.pressHints) || void 0 === GZ ? void 0 : GZ.secondary) && (null === (pZ = ZZ.pressHints) || void 0 === pZ ? void 0 : pZ.back) === (null === (yZ = fZ.pressHints) || void 0 === yZ ? void 0 : yZ.back) && ZZ.hasCategories === fZ.hasCategories && ZZ.hasList === fZ.hasList && ZZ.openButtonCloses === fZ.openButtonCloses && ZZ.steppingSlots === fZ.steppingSlots && ZZ.hotbarPicking === fZ.hotbarPicking && ZZ.quickMoveToHotbar === fZ.quickMoveToHotbar && ZZ.dropStackHold === fZ.dropStackHold
          })(ZZ, this.state) || (this.state = ZZ, NZ.l.jI(Mf.e, ZZ))
        }
      },
      jf = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var Bf = QZ(13306),
      ZQ = QZ(481),
      fQ = QZ(2126),
      QQ = QZ(1364),
      aQ = QZ(1381),
      sQ = QZ(2671),
      GQ = QZ(4636),
      pQ = QZ(4607),
      yQ = QZ(12804);
    const rQ = "[data-pad-secondary]",
      NQ = ZZ => ZZ instanceof HTMLElement && (0, YZ.q)(ZZ) && !(0, YZ.u)(ZZ),
      gQ = ZZ => {
        const fZ = ZZ.querySelector(rQ);
        if (fZ && NQ(fZ)) return fZ;
        for (const sZ of null !== (QZ = null === (aZ = ZZ.parentElement) || void 0 === aZ ? void 0 : aZ.children) && void 0 !== QZ ? QZ : []) {
          var QZ, aZ;
          if (sZ !== ZZ && sZ.matches(rQ) && NQ(sZ)) return sZ
        }
        return null
      },
      IQ = (ZZ, fZ, QZ, aZ) => Math.max(0, Math.max(ZZ, QZ) - Math.min(fZ, aZ)),
      CQ = (ZZ, fZ, QZ, aZ) => Math.max(0, Math.min(fZ, aZ) - Math.max(ZZ, QZ)),
      KQ = (ZZ, fZ, QZ) => {
        const aZ = (ZZ.left + ZZ.right) / 2,
          sZ = (ZZ.top + ZZ.bottom) / 2,
          GZ = (fZ.left + fZ.right) / 2,
          pZ = (fZ.top + fZ.bottom) / 2;
        if ("Left" === QZ || "Right" === QZ) {
          const yZ = "Right" === QZ ? 1 : -1;
          return {
            forwardGap: "Right" === QZ ? fZ.left - ZZ.right : ZZ.left - fZ.right,
            centreForward: (GZ - aZ) * yZ,
            sidewaysGap: IQ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom),
            sidewaysOverlap: CQ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom),
            centreSideways: Math.abs(pZ - sZ),
            startSideways: Math.abs(fZ.top - ZZ.top),
            fromSidewaysSize: ZZ.bottom - ZZ.top,
            toSidewaysSize: fZ.bottom - fZ.top,
            toLength: fZ.right - fZ.left
          }
        }
        const yZ = "Down" === QZ ? 1 : -1;
        return {
          forwardGap: "Down" === QZ ? fZ.top - ZZ.bottom : ZZ.top - fZ.bottom,
          centreForward: (pZ - sZ) * yZ,
          sidewaysGap: IQ(ZZ.left, ZZ.right, fZ.left, fZ.right),
          sidewaysOverlap: CQ(ZZ.left, ZZ.right, fZ.left, fZ.right),
          centreSideways: Math.abs(GZ - aZ),
          startSideways: Math.abs(fZ.left - ZZ.left),
          fromSidewaysSize: ZZ.right - ZZ.left,
          toSidewaysSize: fZ.right - fZ.left,
          toLength: fZ.bottom - fZ.top
        }
      },
      vQ = ZZ => ZZ.centreForward > .5 && ZZ.forwardGap >= -ZZ.toLength / 2,
      uQ = ZZ => {
        const fZ = ZZ.sidewaysOverlap > 0 ? 0 : 2 * ZZ.fromSidewaysSize,
          QZ = ZZ.fromSidewaysSize > 1.5 * ZZ.toSidewaysSize ? ZZ.startSideways : ZZ.centreSideways;
        return Math.max(0, ZZ.forwardGap) + 3 * ZZ.sidewaysGap + fZ + .1 * QZ
      },
      qQ = (ZZ, fZ) => CQ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom) > 0 || fZ.bottom - fZ.top > fZ.right - fZ.left,
      zQ = (ZZ, fZ, QZ, aZ, sZ, GZ) => {
        const pZ = sZ ? oQ(ZZ, fZ, QZ, sZ) : new Set,
          yZ = JQ(ZZ, fZ, QZ, pZ);
        return yZ < 0 && pZ.size > 0 && GZ ? hQ(ZZ, fZ, QZ, GZ) : aZ && yZ >= 0 ? nQ(ZZ, fZ, QZ, aZ, yZ, pZ) : yZ
      },
      hQ = (ZZ, fZ, QZ, aZ) => {
        const sZ = new Set,
          GZ = JQ(ZZ, fZ, "Up", sZ) >= 0,
          pZ = JQ(ZZ, fZ, "Down", sZ) >= 0,
          yZ = new Set;
        return fZ.forEach(((fZ, QZ) => {
          const sZ = fZ.top + fZ.bottom < ZZ.top + ZZ.bottom;
          aZ[QZ] && !(sZ ? GZ : pZ) || yZ.add(QZ)
        })), JQ(ZZ, fZ, QZ, yZ)
      },
      oQ = (ZZ, fZ, QZ, aZ) => {
        const sZ = new Set;
        return "Left" !== QZ && "Right" !== QZ || fZ.forEach(((fZ, QZ) => {
          aZ[QZ] && CQ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom) <= 0 && sZ.add(QZ)
        })), sZ
      },
      nQ = (ZZ, fZ, QZ, aZ, sZ, GZ) => {
        const pZ = KQ(ZZ, fZ[sZ], QZ).forwardGap;
        let yZ = sZ,
          rZ = aZ[sZ],
          NZ = 1 / 0;
        return fZ.forEach(((fZ, gZ) => {
          const IZ = aZ[gZ];
          if (GZ.has(gZ) || IZ < rZ || IZ === rZ && yZ === sZ) return;
          const CZ = KQ(ZZ, fZ, QZ);
          if (!vQ(CZ) || CZ.forwardGap < 0 || CZ.forwardGap >= pZ) return;
          const KZ = uQ(CZ);
          (IZ > rZ || KZ < NZ) && (yZ = gZ, rZ = IZ, NZ = KZ)
        })), yZ
      },
      JQ = (ZZ, fZ, QZ, aZ) => {
        let sZ = -1,
          GZ = 1 / 0;
        if (fZ.forEach(((fZ, pZ) => {
            const yZ = ((ZZ, fZ, QZ) => {
              const aZ = KQ(ZZ, fZ, QZ);
              if (!vQ(aZ)) return null;
              const sZ = Math.max(0, aZ.forwardGap);
              return aZ.sidewaysOverlap <= 0 && aZ.sidewaysGap > 2 * (sZ + 1) ? null : uQ(aZ)
            })(ZZ, fZ, QZ);
            null !== yZ && yZ < GZ && !aZ.has(pZ) && (GZ = yZ, sZ = pZ)
          })), sZ < 0) return -1;
        const pZ = fZ[sZ],
          yZ = KQ(ZZ, pZ, QZ).forwardGap;
        let rZ = yZ,
          NZ = sZ;
        return fZ.forEach(((fZ, GZ) => {
          if (GZ === sZ || aZ.has(GZ) || !((ZZ, fZ, QZ) => {
              const aZ = "Left" === QZ || "Right" === QZ,
                sZ = aZ ? CQ(ZZ.top, ZZ.bottom, fZ.top, fZ.bottom) : CQ(ZZ.left, ZZ.right, fZ.left, fZ.right),
                GZ = aZ ? Math.min(ZZ.bottom - ZZ.top, fZ.bottom - fZ.top) : Math.min(ZZ.right - ZZ.left, fZ.right - fZ.left);
              return sZ > 0 && sZ >= GZ / 2
            })(fZ, pZ, QZ)) return;
          const gZ = KQ(ZZ, fZ, QZ);
          vQ(gZ) && gZ.forwardGap + gZ.toLength <= yZ + 1 && gZ.forwardGap < rZ && (rZ = gZ.forwardGap, NZ = GZ)
        })), NZ
      },
      cQ = (ZZ, fZ) => {
        let QZ = -1,
          aZ = 1 / 0;
        return fZ.forEach(((fZ, sZ) => {
          const GZ = Math.max(fZ.left - ZZ.x, 0, ZZ.x - fZ.right),
            pZ = Math.max(fZ.top - ZZ.y, 0, ZZ.y - fZ.bottom),
            yZ = Math.hypot(GZ, pZ);
          yZ < aZ && (aZ = yZ, QZ = sZ)
        })), QZ
      },
      bQ = (ZZ, fZ) => {
        const QZ = Math.min(ZZ.bottom - ZZ.top, fZ.bottom - fZ.top) / 2;
        return Math.abs(ZZ.top - fZ.top) > QZ ? ZZ.top - fZ.top : ZZ.left - fZ.left
      },
      AQ = ZZ => {
        let fZ = -1;
        for (let QZ = 0; QZ < ZZ.length; QZ++)(fZ < 0 || bQ(ZZ[QZ], ZZ[fZ]) < 0) && (fZ = QZ);
        return fZ
      };
    var WQ = QZ(2259),
      SQ = QZ(13313),
      LQ = QZ(13322);
    const eQ = ZZ => {
        if ("death" !== ZZ || "inGame" !== rZ.e.get("gameState") || "off" === (0, CZ.g)().quickChat || null === (0, WQ.e)()) return !1;
        const fZ = (0, gZ.h)("chat");
        return fZ !== (0, gZ.h)("menuConfirm") && fZ !== (0, gZ.h)("menuBack")
      },
      MQ = new SQ.d;
    var XQ = QZ(7067),
      dQ = QZ(13327),
      EQ = QZ(13329);
    const tQ = ZZ => {
        let fZ = null;
        for (const QZ of ZZ.querySelectorAll("[data-pad-tabs]"))(0, YZ.q)(QZ) && (!fZ || Number(QZ.dataset.padTabs) < Number(fZ.dataset.padTabs)) && (fZ = QZ);
        return fZ
      },
      iQ = (ZZ, fZ, QZ, aZ) => {
        ZZ.focusWhenFound((() => {
          const sZ = ZZ.pickInitial(fZ);
          if (sZ && !QZ.has(sZ) && (null === aZ || void 0 === aZ || !aZ.contains(sZ))) return sZ;
          const GZ = ((ZZ, fZ) => {
              const QZ = fZ => ZZ.getEnabledCandidates(fZ).filter((ZZ => !ZZ.closest("[data-pad-tabs]")));
              for (const aZ of (0, YZ.i)(fZ)) {
                const ZZ = QZ(aZ);
                if (ZZ.length > 0) return ZZ
              }
              return QZ(fZ)
            })(ZZ, fZ).filter((ZZ => !QZ.has(ZZ))),
            pZ = AQ(GZ.map((ZZ => ZZ.getBoundingClientRect())));
          return pZ >= 0 ? GZ[pZ] : null
        }), 3e3)
      },
      HQ = (ZZ, fZ, QZ, aZ) => {
        var sZ;
        const GZ = ((ZZ, fZ) => {
          if (0 === ZZ.length) return null;
          const QZ = ZZ.findIndex((ZZ => "true" === ZZ.dataset.padSelected));
          return QZ < 0 ? fZ > 0 ? ZZ[0] : ZZ[ZZ.length - 1] : ZZ[(QZ + fZ + ZZ.length) % ZZ.length]
        })([...QZ.querySelectorAll("[data-pad-tab]")].filter((ZZ => (0, YZ.q)(ZZ) && !(0, YZ.u)(ZZ))), aZ);
        if (!GZ) return;
        const pZ = null !== (sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getFocused()) && void 0 !== sZ ? sZ : null,
          yZ = !(null === pZ || void 0 === pZ || !pZ.isConnected) && QZ.contains(pZ),
          rZ = ZZ && !yZ ? new Set(ZZ.getEnabledCandidates(fZ)) : null;
        (0, iZ.b)(GZ), ZZ && (rZ ? iQ(ZZ, fZ, rZ, QZ) : ZZ.setFocus(GZ, {
          byUser: !0
        }))
      },
      PQ = ZZ => {
        var fZ;
        const QZ = (0, WZ.i)(null !== (fZ = (0, WZ.e)(ZZ, "x")) && void 0 !== fZ ? fZ : ZZ),
          aZ = (0, YZ.f)(ZZ).filter((ZZ => !(0, YZ.u)(ZZ))),
          sZ = aZ.filter((ZZ => (0, WZ.k)(ZZ.getBoundingClientRect(), QZ)));
        return (sZ.length > 0 ? sZ : aZ).sort(((ZZ, fZ) => bQ(ZZ.getBoundingClientRect(), fZ.getBoundingClientRect())))
      },
      UQ = (ZZ, fZ, QZ) => {
        const aZ = [...fZ.querySelectorAll("[data-pad-row]")].filter(YZ.q),
          sZ = ZZ.getFocused(),
          GZ = sZ ? aZ.findIndex((ZZ => ZZ.contains(sZ))) : -1;
        let pZ = 0,
          yZ = QZ > 0 ? 0 : aZ.length - 1;
        if (GZ >= 0 && sZ) pZ = Math.max(0, PQ(aZ[GZ]).indexOf(sZ)), yZ = GZ + QZ;
        else if (sZ) {
          const ZZ = sZ.getBoundingClientRect(),
            fZ = aZ.map((fZ => {
              const aZ = fZ.getBoundingClientRect();
              return QZ > 0 ? aZ.top >= ZZ.top : aZ.bottom <= ZZ.bottom
            }));
          yZ = QZ > 0 ? fZ.indexOf(!0) : fZ.lastIndexOf(!0)
        }
        for (let rZ = yZ; rZ >= 0 && rZ < aZ.length; rZ += QZ) {
          const fZ = PQ(aZ[rZ]);
          if (fZ.length > 0) return void ZZ.setFocus(fZ[Math.min(pZ, fZ.length - 1)], {
            byUser: !0
          })
        }
      },
      kQ = (ZZ, fZ, QZ) => {
        var aZ, sZ;
        const GZ = null !== (aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getFocused()) && void 0 !== aZ ? aZ : null,
          pZ = null !== GZ && void 0 !== GZ && GZ.closest("[data-pad-row]") ? "x" : "y",
          yZ = null !== (sZ = GZ ? (0, WZ.e)(GZ, pZ, fZ) : null) && void 0 !== sZ ? sZ : (0, WZ.c)(fZ, pZ);
        if (!yZ) return;
        const rZ = GZ ? (0, iZ.w)(GZ) : null;
        if ((0, WZ.m)(yZ, pZ, QZ * ("y" === pZ ? yZ.clientHeight : yZ.clientWidth) * .85), !ZZ || !rZ) return;
        const NZ = (0, WZ.i)(yZ),
          gZ = ZZ.getEnabledCandidates(fZ).filter((ZZ => yZ.contains(ZZ) && (0, WZ.k)(ZZ.getBoundingClientRect(), NZ))),
          IZ = cQ(rZ, gZ.map((ZZ => ZZ.getBoundingClientRect())));
        IZ >= 0 && ZZ.setFocus(gZ[IZ], {
          scroll: !1,
          byUser: !0
        })
      };
    let VQ = null;
    const DQ = (ZZ, fZ) => {
        var QZ, aZ;
        const sZ = fZ.querySelector("[data-pad-friends-column]"),
          GZ = ZZ.getFocused();
        if (!sZ || !GZ || !sZ.contains(GZ)) return !1;
        const pZ = ZZ.getEnabledCandidates(fZ).filter((ZZ => !sZ.contains(ZZ))),
          yZ = cQ((0, iZ.w)(GZ), pZ.map((ZZ => ZZ.getBoundingClientRect()))),
          rZ = null === (QZ = VQ) || void 0 === QZ ? void 0 : QZ.deref();
        return ZZ.setFocus(null !== rZ && void 0 !== rZ && rZ.isConnected ? rZ : null !== (aZ = pZ[yZ]) && void 0 !== aZ ? aZ : null, {
          byUser: !0
        }), !0
      },
      YQ = ZZ => {
        const fZ = (0, gZ.h)(ZZ);
        return (0, vZ.G)(fZ) || yQ.s.some((ZZ => (0, gZ.h)(ZZ) === fZ)) ? null : fZ
      },
      OQ = (ZZ, fZ) => {
        const QZ = YQ(fZ);
        return null !== QZ && ZZ.wasPressed(QZ)
      },
      FQ = () => ((0, Bf.c)(), (0, EQ.e)("padMenuShortcut")),
      TQ = () => (0, GQ.e)(rZ.e.get("gameState"), {
        lobbyLeaderboardInfo: sQ.c.get("lobbyLeaderboardInfo"),
        lobbyManage: sQ.c.get("lobbyManage")
      }),
      RQ = ZZ => null !== ZZ.closest(".Dropdown-root") || null !== ZZ.querySelector(".Dropdown-root.is-open"),
      mQ = ZZ => null !== (0, dQ.c)() && "popup" !== ZZ.layer.kind && !tQ(ZZ.root) && !RQ(ZZ.root),
      lQ = (0, uZ.e)(vZ.Z),
      xQ = (0, uZ.e)(vZ.Z),
      wQ = (ZZ, fZ, QZ) => {
        if (((ZZ, fZ) => {
            const QZ = (0, gZ.h)("chat");
            return eQ(fZ) && ZZ.isHeld(QZ) ? "hold" === MQ.update(ZZ.wasPressed(QZ), ZZ.isHeld(QZ), performance.now(), qZ.c[(0, CZ.g)().tapHoldTime].wheelMs) && (IZ.c.consumeButton(QZ), NZ.l.jI(LQ.p), !0) : (MQ.release(), !1)
          })(fZ, QZ.layer.kind)) return !0;
        const aZ = QZ.root;
        for (const [pZ, yZ] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (fZ.wasPressed((0, gZ.h)(pZ))) {
            const fZ = RQ(aZ) ? null : tQ(aZ);
            if (fZ) HQ(ZZ, aZ, fZ, yZ);
            else if (mQ(QZ)) {
              var sZ;
              const fZ = ZZ ? new Set(ZZ.getEnabledCandidates(aZ)) : null;
              null !== (sZ = (0, dQ.c)()) && void 0 !== sZ && sZ(yZ) && ZZ && fZ && iQ(ZZ, aZ, fZ, null)
            } else ZZ && UQ(ZZ, aZ, yZ);
            return !0
          } for (const [pZ, yZ, rZ] of [
            ["menuPageUp", -1, lQ],
            ["menuPageDown", 1, xQ]
          ]) {
          const QZ = (0, gZ.h)(pZ);
          if (fZ.wasPressed(QZ) && rZ.reset(), rZ.update(fZ.isHeld(QZ), performance.now())) return kQ(ZZ, aZ, yZ), !0
        }
        const GZ = "popup" === QZ.layer.kind;
        if (OQ(fZ, "pause")) return GZ || (0, fQ.s)() && "menu" !== QZ.layer.kind || (0, XQ.f)(FQ()), !0;
        if (OQ(fZ, "leaderboard")) {
          if ("home" === QZ.layer.kind)(ZZ => {
            const fZ = [...ZZ.querySelectorAll("[data-pad-notifications]")].find(YZ.q);
            fZ && (0, iZ.b)(fZ)
          })(aZ);
          else if (!GZ) {
            const fZ = TQ(),
              QZ = fZ ? (0, pQ.p)() : null,
              sZ = ZZ && fZ && null === QZ && (0, aQ.p)(QQ.f.stack()) ? new Set(ZZ.getEnabledCandidates(aZ)) : null;
            (0, fQ.K)(FQ(), fZ, QZ), ZZ && sZ && iQ(ZZ, aZ, sZ, null)
          }
          return !0
        }
        return !1
      },
      jQ = (ZZ, fZ, QZ) => {
        if (wQ(ZZ, fZ, QZ)) return !0;
        const aZ = "home" === QZ.layer.kind;
        if (fZ.wasPressed((0, gZ.h)("menuSecondary"))) {
          const fZ = ZZ.getFocused(),
            sZ = fZ ? gQ(fZ) : null;
          if (sZ) return (0, iZ.b)(sZ), !0;
          if (aZ) {
            const fZ = QZ.root.querySelector("[data-pad-search] input");
            return fZ && (0, YZ.r)(fZ, QZ.root) ? (ZZ.setFocus(fZ, {
              byUser: !0
            }), (0, iZ.b)(fZ)) : rZ.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!aZ || !OQ(fZ, "inventory")) && (((ZZ, fZ) => {
          var QZ, aZ;
          const sZ = fZ.querySelector("[data-pad-friends-column]");
          if (!sZ || !(0, YZ.q)(sZ)) return void(0, fQ.H)((0, EQ.e)("padMenuShortcut"), ZQ.s.SOCIAL);
          if (DQ(ZZ, fZ)) return;
          const GZ = null !== (QZ = null === (aZ = sZ.querySelector("[data-pad-friends-start]")) || void 0 === aZ ? void 0 : aZ.getBoundingClientRect().top) && void 0 !== QZ ? QZ : -1 / 0,
            pZ = ZZ.getEnabledCandidates(sZ),
            yZ = pZ.filter((ZZ => ZZ.getBoundingClientRect().top >= GZ)),
            rZ = yZ.length > 0 ? yZ : pZ,
            NZ = AQ(rZ.map((ZZ => ZZ.getBoundingClientRect())));
          ZZ.setFocus(NZ >= 0 ? rZ[NZ] : null, {
            byUser: !0
          })
        })(ZZ, QZ.root), !0)
      },
      BQ = ZZ => {
        var fZ, QZ, aZ;
        const sZ = (0, iZ.z)(ZZ);
        if (null !== sZ) return sZ;
        const GZ = (null !== (fZ = null !== (QZ = null !== (aZ = ZZ.getAttribute("aria-label")) && void 0 !== aZ ? aZ : ZZ.getAttribute("title")) && void 0 !== QZ ? QZ : ZZ.textContent) && void 0 !== fZ ? fZ : "").replace(/\s+/g, " ").trim();
        return GZ ? `${ZZ.tagName}:${GZ.slice(0,100)}` : null
      };
    class Za {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ZZ) {
        const fZ = this.history.indexOf(ZZ);
        if (fZ >= 0) {
          for (const ZZ of this.history.splice(fZ + 1)) this.remembered.delete(ZZ);
          return !0
        }
        return this.remembered.delete(ZZ), this.history.push(ZZ), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ZZ) {
        this.remembered.delete(ZZ);
        const fZ = this.history.indexOf(ZZ);
        fZ >= 0 && this.history.splice(fZ, 1)
      }
      remember(ZZ, fZ, QZ, aZ) {
        const sZ = BQ(fZ),
          GZ = (0, iZ.z)(fZ),
          pZ = null !== GZ && ((ZZ, fZ) => {
            let QZ = 0;
            for (const aZ of ZZ.querySelectorAll("[data-pad-key], [href]"))
              if ((aZ.getAttribute("data-pad-key") === fZ || aZ.getAttribute("href") === fZ) && (QZ++, QZ > 1)) return !0;
            return !1
          })(QZ, GZ) ? Math.max(0, this.twins(aZ(), GZ).indexOf(fZ)) : 0;
        this.remembered.set(ZZ, {
          element: new WeakRef(fZ),
          identity: sZ,
          ordinal: pZ
        })
      }
      has(ZZ) {
        return this.remembered.has(ZZ)
      }
      recall(ZZ, fZ) {
        var QZ, aZ;
        const sZ = this.remembered.get(ZZ);
        if (!sZ) return null;
        const GZ = sZ.element.deref();
        if (GZ && fZ.includes(GZ)) return GZ;
        if (null === sZ.identity) return null;
        const pZ = this.twins(fZ, sZ.identity);
        return null !== (QZ = null !== (aZ = pZ[sZ.ordinal]) && void 0 !== aZ ? aZ : pZ[0]) && void 0 !== QZ ? QZ : null
      }
      twins(ZZ, fZ) {
        return ZZ.filter((ZZ => BQ(ZZ) === fZ))
      }
    }
    var fa = QZ(13337);
    const Qa = () => {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = (0, fa.i)()) || void 0 === fZ ? void 0 : fZ.root) && void 0 !== ZZ ? ZZ : null
      },
      aa = ZZ => ZZ ? {
        ...ZZ,
        root: Qa()
      } : null;
    let sa = null,
      Ga = null,
      pa = (0, CZ.g)().menuNavigation,
      ya = null;
    const ra = new JZ;
    let Na = null;
    NZ.l.subscribe(CZ.f, (() => {
      const ZZ = (0, CZ.g)().menuNavigation;
      ZZ !== pa && (pa = ZZ, sa = null, Ga = null)
    }));
    const ga = () => {
        var ZZ;
        return null !== (ZZ = sa) && void 0 !== ZZ ? ZZ : (0, CZ.g)().menuNavigation
      },
      Ia = ZZ => {
        if (ua()) {
          if (ya = aa(ZZ), "hybrid" === ga()) return ra.lock(), void(Ga = Ga ? null : Qa());
          sa = "focus" === ga() ? "cursor" : "focus"
        }
      },
      Ca = () => {
        const ZZ = ya;
        return ya = null, ZZ
      };
    let Ka = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const va = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const QZ = Ka.root === ZZ,
          aZ = QZ ? Ka.firstSeenMs : fZ,
          sZ = Ka.has || fZ - aZ > 1e3;
        return (!QZ || !sZ || fZ - Ka.atMs > 250) && (Ka = {
          root: ZZ,
          firstSeenMs: aZ,
          atMs: fZ,
          has: (0, YZ.l)(ZZ)
        }), Ka.has
      },
      ua = () => {
        const ZZ = Qa();
        return null !== ZZ && va(ZZ)
      },
      qa = () => {
        const ZZ = (0, fa.i)();
        return Ga && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.root) !== Ga && (Ga = null), (ZZ => {
          let {
            mode: fZ,
            hasLayer: QZ,
            hasCandidates: aZ,
            hybridCursorEngaged: sZ
          } = ZZ;
          return QZ ? "cursor" !== fZ && aZ() ? "hybrid" === fZ && sZ ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ga(),
          hasLayer: null !== ZZ,
          hasCandidates: () => null !== ZZ && va(ZZ.root),
          hybridCursorEngaged: null !== Ga
        })
      },
      za = () => "hybrid" === ga() && ua(),
      ha = "pad-focused";
    var oa = QZ(7464),
      na = QZ(10918);
    const Ja = "[data-pad-destructive]",
      ca = `${Ja}, [data-pad-back]`,
      ba = ZZ => ({
        rect: ZZ.getBoundingClientRect(),
        destructive: ZZ.matches(Ja),
        closes: null !== ZZ.closest("[data-pad-close-button]"),
        unavailable: ZZ.matches("[data-pad-unavailable]")
      }),
      Aa = ZZ => {
        let {
          destructive: fZ,
          closes: QZ,
          unavailable: aZ
        } = ZZ;
        return fZ ? QZ ? 2 : 3 : aZ ? 1 : 0
      },
      Wa = ZZ => {
        let fZ = -1;
        for (let QZ = 0; QZ < ZZ.length; QZ++) {
          if (fZ < 0) {
            fZ = QZ;
            continue
          }
          const aZ = ZZ[QZ],
            sZ = ZZ[fZ];
          Aa(aZ) === Aa(sZ) ? bQ(aZ.rect, sZ.rect) < 0 && (fZ = QZ) : Aa(aZ) < Aa(sZ) && (fZ = QZ)
        }
        return fZ
      },
      Sa = "[data-pad-tabs]",
      La = "[data-pad-tab]",
      ea = (ZZ, fZ) => {
        const QZ = ZZ.querySelector(`${La}[data-pad-selected='true']`);
        return QZ && fZ.includes(QZ) ? QZ : null
      },
      Ma = (ZZ, fZ) => {
        for (let QZ = ZZ.parentElement; QZ && fZ.contains(QZ); QZ = QZ.parentElement)
          for (const fZ of QZ.querySelectorAll("[data-pad-tab-panel]"))
            if (!fZ.contains(ZZ)) return fZ;
        return null
      };
    class Xa {
      constructor() {
        this.contentReturn = null
      }
      redirect(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        const pZ = ZZ.closest(Sa),
          yZ = fZ.closest(Sa);
        var rZ;
        if (yZ && yZ !== pZ) return pZ || (this.contentReturn = new WeakRef(ZZ)), null !== (rZ = ea(yZ, QZ)) && void 0 !== rZ ? rZ : fZ;
        const NZ = pZ && !yZ ? Ma(pZ, aZ) : null;
        if (null === NZ || void 0 === NZ || !NZ.contains(fZ)) return fZ;
        const gZ = null === (sZ = this.contentReturn) || void 0 === sZ ? void 0 : sZ.deref();
        return gZ && NZ.contains(gZ) && QZ.includes(gZ) ? gZ : null !== (GZ = this.pickRegionStart(NZ, (0, WZ.e)(fZ, "y", aZ), QZ)) && void 0 !== GZ ? GZ : fZ
      }
      findTabContent(ZZ, fZ, QZ) {
        const aZ = ZZ.closest(Sa);
        if (!aZ || !ZZ.matches(La) || aZ.contains(fZ)) return null;
        const sZ = Ma(aZ, QZ);
        return null !== sZ && void 0 !== sZ && sZ.contains(fZ) ? sZ : null
      }
      pickContentStart(ZZ, fZ, QZ) {
        return this.contentReturn = null, this.pickRegionStart(ZZ, (0, WZ.e)(ZZ, "y", QZ), fZ)
      }
      backToStrip(ZZ, fZ, QZ) {
        if (ZZ.closest(Sa)) return null;
        const aZ = tQ(QZ);
        for (const GZ of QZ.querySelectorAll(Sa)) {
          var sZ;
          if (Number(GZ.dataset.padTabs) <= 1 || GZ === aZ) continue;
          const pZ = ea(GZ, fZ);
          if (pZ && null !== (sZ = Ma(GZ, QZ)) && void 0 !== sZ && sZ.contains(ZZ)) return this.contentReturn = new WeakRef(ZZ), pZ
        }
        return null
      }
      pickRegionStart(ZZ, fZ, QZ) {
        const aZ = (0, WZ.i)(fZ),
          sZ = ZZ => {
            const fZ = QZ.filter((fZ => ZZ.contains(fZ) && !fZ.closest(Sa) && (0, WZ.k)(fZ.getBoundingClientRect(), aZ))),
              sZ = Wa(fZ.map(ba));
            return sZ >= 0 ? fZ[sZ] : null
          };
        for (const GZ of (0, YZ.i)(ZZ)) {
          const ZZ = sZ(GZ);
          if (ZZ) return ZZ
        }
        for (const GZ of ZZ.querySelectorAll(Sa)) {
          const ZZ = ea(GZ, QZ);
          if (ZZ) return ZZ
        }
        return sZ(ZZ)
      }
    }
    const da = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Ea = ".Dropdown-root.is-open > .Dropdown-menu",
      ta = "[data-pad-no-step-in]",
      ia = "[data-pad-tabs]",
      Ha = "[data-pad-press-area]",
      Pa = ZZ => {
        let fZ = ZZ;
        for (let QZ = 0; fZ && QZ <= 4; QZ++, fZ = fZ.parentElement) {
          const QZ = fZ.querySelector(".CircleInfo");
          if (QZ) return fZ === ZZ || fZ.querySelectorAll(YZ.d).length <= 1 ? QZ : null;
          if (fZ !== ZZ && fZ.querySelectorAll(YZ.d).length > 1) return null
        }
        return null
      },
      Ua = (ZZ, fZ, QZ) => {
        (0, iZ.o)(ZZ, fZ, QZ);
        const aZ = null !== ZZ && void 0 !== ZZ && ZZ.isConnected ? Pa(ZZ) : null,
          sZ = Pa(fZ);
        aZ !== sZ && (0, iZ.o)(aZ, sZ, sZ ? (0, iZ.w)(sZ) : QZ, {
          leaveBelow: ZZ,
          enterBelow: fZ
        })
      },
      ka = ZZ => ZZ.getBoundingClientRect(),
      Va = (ZZ, fZ, QZ) => {
        const aZ = new Set(QZ);
        for (let sZ = ZZ; sZ; sZ = sZ === fZ ? null : sZ.parentElement)
          if (aZ.has(sZ)) return sZ;
        return null
      },
      Da = (ZZ, fZ) => !ZZ.root || ZZ.root === fZ || fZ.matches(Ea) && ZZ.root.contains(fZ);
    const Ya = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Za, this.tabStripNav = new Xa, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, uZ.e)(vZ.v), this.dpadRepeats = new Map(vZ.C.map((ZZ => [ZZ, (0, uZ.e)(vZ.F)]))), this.stickRepeat = new vZ.b((0, uZ.e)(vZ.cb)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ZZ = IZ.c.register({
            name: "focus",
            isActive: () => (0, KZ.h)() && "focus" === qa(),
            onFrame: ZZ => {
              this.onFrame(ZZ)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ZZ => (0, IZ.g)(ZZ) || ZZ === (0, gZ.h)("menuConfirm") && (0, iZ.D)((0, KZ.b)())
          }),
          fZ = (0, fa.m)((ZZ => {
            const fZ = (0, fa.r)(ZZ);
            null === ZZ.memoryKey && this.memory.forget(fZ), fZ === this.layerKey && (this.layerKey = null)
          }));
        let QZ = -1 / 0;
        const aZ = pZ.e.onFrame((ZZ => {
            (0, KZ.h)() || ZZ.timestampMs - QZ < 100 || (QZ = ZZ.timestampMs, (0, fa.i)())
          })),
          sZ = ZZ => {
            ZZ.isTrusted && ZZ.target instanceof Element && pZ.e.getActivePad() && this.noteChosenStop(ZZ.target)
          };
        return document.addEventListener("click", sZ, !0), () => {
          ZZ(), fZ(), aZ(), document.removeEventListener("click", sZ, !0), this.deactivate()
        }
      }
      noteChosenStop(ZZ) {
        var fZ, QZ;
        const aZ = (0, fa.i)();
        if (!aZ || !aZ.root.contains(ZZ)) return;
        const sZ = null !== (fZ = null === (QZ = ZZ.closest(".Dropdown-root")) || void 0 === QZ ? void 0 : QZ.querySelector(".Dropdown-control")) && void 0 !== fZ ? fZ : ZZ,
          GZ = Va(sZ, aZ.root, this.getEnabledCandidates(aZ.root));
        if (!GZ) return;
        const pZ = (0, fa.r)(aZ.layer);
        pZ === this.layerKey && aZ.root === this.layerRoot || this.beginLayer(aZ, pZ), this.wasActive ? this.setFocus(GZ, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = GZ, this.lastFocusedCentre = (0, iZ.w)(GZ), this.rememberFocus(GZ), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      notify() {
        for (const ZZ of this.listeners) ZZ()
      }
      deactivate() {
        var ZZ;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ZZ of this.dpadRepeats.values()) ZZ.reset();
          this.stickRepeat.reset(), null !== (ZZ = this.focused) && void 0 !== ZZ && ZZ.isConnected && Ua(this.focused, null, (0, iZ.w)(this.focused)), this.notify()
        }
      }
      setFocus(ZZ) {
        var fZ;
        let {
          scroll: QZ = !0,
          byUser: aZ = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (aZ && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ZZ === this.focused) return;
        const sZ = null !== (fZ = this.focused) && void 0 !== fZ && fZ.isConnected ? this.focused : null;
        if (this.focused = ZZ, ZZ) {
          QZ && (ZZ.classList.add(ha), ZZ.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), aZ && ((ZZ, fZ) => {
            const QZ = fZ.closest("[data-pad-friends-column]");
            QZ && ZZ && !QZ.contains(ZZ) && (VQ = new WeakRef(ZZ))
          })(sZ, ZZ);
          const fZ = (0, iZ.w)(ZZ);
          this.lastFocusedCentre = fZ, this.movedInLayer && this.rememberFocus(ZZ), Ua(sZ, ZZ, fZ), "false" === ZZ.getAttribute("aria-pressed") && ZZ.closest("[data-pad-select-on-focus]") && (0, iZ.b)(ZZ)
        } else sZ && Ua(sZ, null, (0, iZ.w)(sZ));
        this.notify()
      }
      rememberFocus(ZZ) {
        const fZ = this.layerRoot;
        this.layerKey && fZ && this.memory.remember(this.layerKey, ZZ, fZ, (() => this.getEnabledCandidates(fZ)))
      }
      noteCursorActivation(ZZ) {
        const fZ = (0, fa.i)();
        if (!fZ || !fZ.root.contains(ZZ)) return;
        const QZ = this.getEnabledCandidates(fZ.root),
          aZ = new Set(QZ);
        let sZ = ZZ;
        for (; sZ && !aZ.has(sZ);) sZ = sZ === fZ.root ? null : sZ.parentElement;
        if (!(sZ instanceof HTMLElement)) return;
        const GZ = (0, fa.r)(fZ.layer);
        this.memory.enter(GZ), this.memory.remember(GZ, sZ, fZ.root, (() => QZ))
      }
      notePageEnteredByCursor(ZZ) {
        return this.memory.enter(ZZ)
      }
      recallStop(ZZ, fZ) {
        return this.findRemembered(ZZ, fZ)
      }
      focusWhenFound(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ZZ,
          untilMs: performance.now() + fZ,
          holdWhile: QZ
        }
      }
      getEnabledCandidates(ZZ) {
        return (0, YZ.f)(ZZ).filter((ZZ => !(0, YZ.u)(ZZ)))
      }
      onFrame(ZZ) {
        var fZ;
        const QZ = (0, fa.i)();
        if (!QZ) return;
        const aZ = null !== (fZ = this.findOpenDropdown(QZ)) && void 0 !== fZ ? fZ : QZ,
          sZ = performance.now(),
          GZ = (0, fa.r)(aZ.layer);
        if (GZ !== this.layerKey || aZ.root !== this.layerRoot) {
          const fZ = this.focused;
          if (null !== this.layerKey && aZ.root === this.layerRoot && fZ && (0, YZ.r)(fZ, aZ.root)) this.continueLayer(GZ, fZ), this.wasActive || this.resume(aZ.root, sZ);
          else {
            const fZ = !this.wasActive && !ZZ.wokeDevice,
              pZ = "death" === this.layerKind || fZ,
              yZ = this.enterLayer(aZ, GZ);
            "popup" !== aZ.layer.kind || aZ !== QZ || yZ ? "menu" === aZ.layer.kind && pZ && "inGame" === rZ.e.get("gameState") && !(0, Bf.e)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = sZ + oa.d) : (this.pressGuardExtends = fZ, this.pressGuardUntilMs = sZ + (fZ ? oa.d : pZ ? 500 : 250))
          }
        } else this.wasActive || this.resume(aZ.root, sZ);
        if (this.layerKind = aZ.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ZZ.wokeDevice && this.focusPointedStop(aZ.root), this.validateFocus(aZ, sZ), sZ < this.pressGuardUntilMs && this.pressGuardExtends && (ZZ.wasPressed((0, gZ.h)("menuConfirm")) || ZZ.wasPressed((0, gZ.h)("menuBack"))) && (this.pressGuardUntilMs = sZ + oa.d), sZ >= this.pressGuardUntilMs && this.handleButtons(ZZ, aZ)) return;
        const pZ = "hybrid" === ga();
        if (pZ && (ZZ => {
            const fZ = Qa();
            return fZ !== Na && (Na = fZ, ra.lock()), ra.update(ZZ, (0, CZ.g)().moveDeadzone)
          })(ZZ.leftStick)) return yZ = this.getHandoff(), ya = aa(yZ), Ga = Qa(), void IZ.c.handOffHeldInput();
        var yZ;
        this.handleDirections(ZZ, aZ, sZ, !pZ), this.handleScroll(ZZ, aZ)
      }
      findOpenDropdown(ZZ) {
        const fZ = ZZ.root.querySelector(Ea);
        if (!fZ || !(0, YZ.q)(fZ)) return null;
        let QZ = this.dropdownLayers.get(fZ);
        return QZ || (this.dropdownLayerCounter++, QZ = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ZZ.layer.kind,
          getRoot: () => fZ,
          close: () => {
            (0, iZ.j)(fZ)
          },
          memoryKey: null
        }, this.dropdownLayers.set(fZ, QZ)), {
          layer: QZ,
          root: fZ,
          order: ZZ.order
        }
      }
      focusPointedStop(ZZ) {
        const fZ = (0, KZ.b)(),
          QZ = fZ ? document.elementFromPoint(fZ.x, fZ.y) : null;
        if (!QZ || !ZZ.contains(QZ)) return;
        const aZ = Va(QZ, ZZ, this.getEnabledCandidates(ZZ));
        aZ && this.setFocus(aZ, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ZZ, fZ) {
        const QZ = this.beginLayer(ZZ, fZ),
          aZ = Ca();
        return aZ && Da(aZ, ZZ.root) ? (this.takeOver(ZZ.root, aZ, this.enteredLayerAtMs), QZ) : (this.restoreLayerFocus(ZZ.root, QZ), QZ)
      }
      beginLayer(ZZ, fZ) {
        return this.layerKey = fZ, this.layerRoot = ZZ.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(fZ)
      }
      restoreLayerFocus(ZZ, fZ) {
        const QZ = fZ && this.layerKey ? this.findRemembered(ZZ, this.layerKey) : null;
        this.restoredFromMemory = null !== QZ, this.setFocus(null !== QZ && void 0 !== QZ ? QZ : this.pickInitial(ZZ, {
          waitForContent: !0
        }))
      }
      continueLayer(ZZ, fZ) {
        this.layerKey = ZZ;
        const QZ = this.memory.enter(ZZ);
        this.restoreOnFocusLoss = QZ, this.movedInLayer && !QZ && this.rememberFocus(fZ)
      }
      resume(ZZ, fZ) {
        var QZ;
        const aZ = Ca();
        aZ && Da(aZ, ZZ) ? this.takeOver(ZZ, aZ, fZ) : null !== (QZ = this.focused) && void 0 !== QZ && QZ.isConnected && Ua(null, this.focused, (0, iZ.w)(this.focused))
      }
      pickPreferred(ZZ) {
        var fZ;
        return null !== (fZ = this.layerKey ? this.findRemembered(ZZ, this.layerKey) : null) && void 0 !== fZ ? fZ : this.pickInitial(ZZ, {
          waitForContent: !0
        })
      }
      findRemembered(ZZ, fZ) {
        return this.memory.has(fZ) ? this.memory.recall(fZ, this.getEnabledCandidates(ZZ)) : null
      }
      getHandoff() {
        var ZZ, fZ, QZ;
        const aZ = null !== (ZZ = this.focused) && void 0 !== ZZ && ZZ.isConnected ? this.focused : null,
          sZ = null !== (fZ = this.layerRoot) && void 0 !== fZ && fZ.isConnected ? this.layerRoot : null;
        return {
          point: aZ ? (0, iZ.w)(aZ) : null !== (QZ = this.lastFocusedCentre) && void 0 !== QZ ? QZ : this.getLayerStartPoint(sZ),
          element: aZ,
          direction: null
        }
      }
      getLayerStartPoint(ZZ) {
        if (!ZZ) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const fZ = this.pickInitial(ZZ, {
          includeDisabled: !0
        });
        return (0, iZ.w)(null !== fZ && void 0 !== fZ ? fZ : ZZ)
      }
      takeOver(ZZ, fZ, QZ) {
        const {
          element: aZ,
          direction: sZ,
          point: GZ
        } = fZ, pZ = aZ instanceof HTMLElement && (0, YZ.r)(aZ, ZZ) ? aZ : null;
        if (!sZ) {
          const fZ = this.focused;
          return pZ ? this.setFocus(pZ, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ZZ, GZ), void(this.focused && this.focused === fZ && this.focused.isConnected && Ua(null, this.focused, (0, iZ.w)(this.focused)))
        }
        if (this.dpadRepeats.get(sZ).update(!0, QZ), pZ) return this.setFocus(pZ, {
          scroll: !1,
          byUser: !0
        }), void this.move(ZZ, sZ, QZ, !0);
        const yZ = this.getEnabledCandidates(ZZ),
          rZ = yZ.map(ka),
          NZ = zQ(new DOMRect(GZ.x, GZ.y, 0, 0), rZ, sZ),
          gZ = NZ >= 0 ? NZ : cQ(GZ, rZ);
        this.setFocus(gZ >= 0 ? yZ[gZ] : this.pickInitial(ZZ), {
          byUser: !0
        })
      }
      focusNearest(ZZ, fZ) {
        const QZ = this.getEnabledCandidates(ZZ),
          aZ = cQ(fZ, QZ.map(ka));
        this.setFocus(aZ >= 0 ? QZ[aZ] : this.pickInitial(ZZ), {
          byUser: !0
        })
      }
      pickDefault(ZZ) {
        let {
          includeDisabled: fZ = !1,
          exclude: QZ = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aZ = [...ZZ.querySelectorAll(da)].filter((aZ => (null === QZ || void 0 === QZ || !QZ.has(aZ)) && (fZ ? (0, YZ.v)(aZ, ZZ) : (0, YZ.r)(aZ, ZZ)))),
          sZ = Wa(aZ.map(ba));
        return sZ >= 0 ? aZ[sZ] : null
      }
      pickNewAreaStart(ZZ, fZ) {
        const QZ = [...ZZ.querySelectorAll(Ha)].filter(YZ.q);
        for (const aZ of [...(0, YZ.i)(ZZ), ...QZ]) {
          if (fZ.has(aZ)) continue;
          const ZZ = this.getEnabledCandidates(aZ),
            QZ = Wa(ZZ.map(ba));
          if (QZ >= 0) return ZZ[QZ]
        }
        return null
      }
      pickInitial(ZZ) {
        let {
          includeDisabled: fZ = !1,
          waitForContent: QZ = !1,
          enteredAtMs: aZ = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sZ = this.pickDefault(ZZ, {
          includeDisabled: fZ
        });
        if (sZ) return sZ;
        const GZ = ZZ => fZ ? (0, YZ.f)(ZZ) : this.getEnabledCandidates(ZZ);
        let pZ = [];
        for (const CZ of (0, YZ.i)(ZZ))
          if (pZ = GZ(CZ), pZ.length > 0) break;
        if (0 === pZ.length) {
          if (QZ && performance.now() - aZ < 1e4 && (0, YZ.m)(ZZ)) return null;
          pZ = GZ(ZZ)
        }
        const yZ = pZ.map(ka),
          rZ = (0, WZ.i)(null),
          NZ = pZ.filter(((ZZ, fZ) => (0, WZ.k)(yZ[fZ], rZ))),
          gZ = NZ.length > 0 ? NZ : pZ,
          IZ = Wa(gZ.map(ba));
        return IZ >= 0 ? gZ[IZ] : null
      }
      validateFocus(ZZ, fZ) {
        if (this.pendingFocus) {
          var QZ, aZ;
          const sZ = this.pendingFocus.find();
          if (sZ && (0, YZ.r)(sZ, ZZ.root)) return this.pendingFocus = null, void this.setFocus(sZ, {
            byUser: !0
          });
          fZ > this.pendingFocus.untilMs && (null === (QZ = (aZ = this.pendingFocus).holdWhile) || void 0 === QZ || !QZ.call(aZ)) && (this.pendingFocus = null)
        }
        const sZ = this.focused,
          GZ = !!sZ && (0, YZ.r)(sZ, ZZ.root);
        if (!(!GZ && sZ && sZ === this.lastActivated && fZ - this.lastActivatedAtMs < 5e3 && ZZ.root.contains(sZ) && (0, YZ.q)(sZ) && (0, YZ.u)(sZ))) {
          if (!GZ && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = fZ, void this.restoreLayerFocus(ZZ.root, !0);
          if ((!GZ || !this.movedInLayer && !this.scrolledInLayer) && !(fZ - this.lastRefocusCheckMs < (GZ ? 200 : 50)))
            if (this.lastRefocusCheckMs = fZ, GZ) {
              const QZ = fZ - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ZZ.root) : null,
                aZ = null !== QZ && void 0 !== QZ ? QZ : this.restoredFromMemory ? null : this.pickDefault(ZZ.root);
              aZ && aZ !== sZ && this.setFocus(aZ)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const fZ = this.pendingFocus;
                return this.focusNearest(ZZ.root, this.lastFocusedCentre), void(this.pendingFocus = fZ)
              }
              this.setFocus(this.pickPreferred(ZZ.root))
            }
        }
      }
      handleButtons(ZZ, fZ) {
        if (ZZ.wasPressed((0, gZ.h)("menuToggleCursor"))) return Ia(this.getHandoff()), !0;
        if (ZZ.wasPressed((0, gZ.h)("menuBack"))) {
          const ZZ = (0, iZ.j)(fZ.root);
          return ZZ ? this.setFocus(ZZ, {
            byUser: !0
          }) : DQ(this, fZ.root) || ((0, iZ.f)(fZ.root) ? this.returnToOpener(fZ.root) : this.backToStrip(fZ.root) || (0, fa.e)()), !0
        }
        const QZ = (0, gZ.h)("menuConfirm");
        var aZ, sZ, GZ;
        ZZ.wasPressed(QZ) && (this.confirmPressedOn = null !== (aZ = this.focused) && void 0 !== aZ && aZ.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (sZ = null === (GZ = this.focused) || void 0 === GZ ? void 0 : GZ.getAttribute("data-pad-repeat")) && void 0 !== sZ ? sZ : null, this.confirmRepeated = ZZ.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ZZ.wasReleased(QZ)) {
          const ZZ = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ZZ && !this.confirmRepeated && ZZ === this.focused && ZZ.isConnected && !(0, YZ.u)(ZZ)) {
            const QZ = ZZ.matches("[data-pad-tab]") ? ZZ.closest(ia) : null;
            QZ ? this.enterTab(ZZ, QZ, fZ.root, performance.now()) : this.activate(ZZ)
          }
          return !0
        }
        return this.repeatConfirm(ZZ, QZ), jQ(this, ZZ, fZ)
      }
      repeatConfirm(ZZ, fZ) {
        const QZ = this.confirmPressedOn;
        QZ && null !== this.confirmRepeatKey && ZZ.isHeld(fZ) && (QZ === this.focused && QZ.isConnected && !(0, YZ.u)(QZ) && QZ.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? QZ.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(QZ)) : this.confirmRepeatKey = null)
      }
      backToStrip(ZZ) {
        const fZ = this.focused;
        if (!(0, CZ.g)().menuBackToCategories) return !1;
        const QZ = null !== fZ && void 0 !== fZ && fZ.isConnected ? this.tabStripNav.backToStrip(fZ, this.getEnabledCandidates(ZZ), ZZ) : null;
        return QZ && this.setFocus(QZ, {
          byUser: !0
        }), null !== QZ
      }
      returnToOpener(ZZ) {
        const fZ = this.lastActivatedKey;
        fZ && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var QZ;
          return null !== (QZ = this.getEnabledCandidates(ZZ).find((ZZ => (0, iZ.z)(ZZ) === fZ))) && void 0 !== QZ ? QZ : null
        })))
      }
      activate(ZZ) {
        var fZ;
        if ((0, na.e)(ZZ) || (0, iZ.B)(ZZ)) return;
        this.lastActivatedKey = null !== (fZ = (0, iZ.z)(ZZ)) && void 0 !== fZ ? fZ : this.lastActivatedKey, this.lastActivated = ZZ, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ZZ);
        const QZ = this.layerRoot;
        if (QZ) {
          const fZ = new Set(QZ.querySelectorAll(da)),
            aZ = new Set(QZ.querySelectorAll(`[data-pad-initial-area], ${Ha}`)),
            sZ = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var sZ;
            return (0, YZ.r)(ZZ, QZ) ? null : null !== (sZ = this.pickDefault(QZ, {
              exclude: fZ
            })) && void 0 !== sZ ? sZ : this.pickNewAreaStart(QZ, aZ)
          }), 5e3, (() => ZZ.isConnected && (0, YZ.u)(ZZ) && performance.now() - sZ < 6e4))
        }(0, iZ.b)(ZZ), (0, iZ.g)(ZZ)
      }
      handleDirections(ZZ, fZ, QZ, aZ) {
        const sZ = eQ(fZ.layer.kind) ? (0, gZ.h)("chat") : null;
        for (const yZ of vZ.C) {
          this.dpadRepeats.get(yZ).update(ZZ.isHeld(yZ), QZ) && (yZ !== sZ || ZZ.wasPressed(yZ)) && this.move(fZ.root, yZ, QZ, !0)
        }
        const GZ = aZ ? (0, vZ.j)(ZZ.leftStick, (0, CZ.g)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          pZ = this.stickRepeat.update((0, vZ.gb)(GZ), QZ);
        if (pZ && this.move(fZ.root, pZ, QZ, !0), this.retryMove && QZ >= this.retryMove.atMs) {
          const {
            direction: ZZ
          } = this.retryMove;
          this.retryMove = null, this.move(fZ.root, ZZ, QZ, !1)
        }
      }
      move(ZZ, fZ, QZ, aZ) {
        var sZ;
        let GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (sZ = this.tabOpenWait) || void 0 === sZ ? void 0 : sZ.wait) && fZ === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const pZ = this.focused;
        if (!pZ || !pZ.isConnected) {
          const fZ = this.pickInitial(ZZ);
          return void(fZ && this.setFocus(fZ, {
            byUser: !0
          }))
        }
        const yZ = "Left" === fZ || "Right" === fZ,
          rZ = yZ ? (0, na.e)(pZ) : null;
        if (rZ) return void rZ.adjust("Left" === fZ ? -1 : 1);
        const NZ = ZZ => null !== ZZ.closest("[data-pad-friends-column]"),
          gZ = NZ(pZ),
          IZ = ka(pZ),
          CZ = yZ || pZ.closest(ia) ? null : (ZZ => {
            const fZ = new Map;
            return QZ => {
              const aZ = QZ.closest(ia);
              if (!aZ) return !1;
              let sZ = fZ.get(aZ);
              if (void 0 === sZ) {
                const QZ = ka(aZ);
                sZ = qQ(ZZ, QZ) && (QZ.right <= ZZ.left || QZ.left >= ZZ.right), fZ.set(aZ, sZ)
              }
              return sZ
            }
          })(IZ),
          KZ = null !== pZ.closest(ta),
          vZ = this.getEnabledCandidates(ZZ).filter((ZZ => ZZ !== pZ && (yZ || NZ(ZZ) === gZ) && !(null !== CZ && void 0 !== CZ && CZ(ZZ)) && (KZ || !ZZ.closest(ta)))),
          uZ = vZ.map(ka),
          qZ = (0, WZ.e)(pZ, "y", ZZ),
          zZ = (0, WZ.i)(qZ);
        if (!GZ && !(0, WZ.k)(IZ, zZ)) {
          const ZZ = vZ.filter(((ZZ, fZ) => (0, WZ.k)(uZ[fZ], zZ)));
          if (ZZ.length > 0) {
            const fZ = {
              x: zZ.left + zZ.width / 2,
              y: zZ.top + zZ.height / 2
            };
            return void this.setFocus(ZZ[cQ(fZ, ZZ.map(ka))], {
              byUser: !0
            })
          }
        }
        const hZ = yZ ? ((ZZ, fZ, QZ) => {
            const aZ = ka(ZZ),
              sZ = ZZ.closest(ia),
              GZ = sZ ? ka(sZ) : null;
            return fZ.map(((fZ, pZ) => {
              const yZ = QZ[pZ];
              if (yZ.bottom > aZ.top && yZ.top < aZ.bottom) return !0;
              const rZ = fZ.closest(ia);
              if (sZ && GZ) return rZ !== sZ && (null !== rZ || yZ.bottom <= GZ.top || yZ.top >= GZ.bottom);
              if (rZ) return !qQ(aZ, ka(rZ));
              let NZ = ZZ;
              for (let QZ = ZZ.parentElement; QZ && !QZ.contains(fZ); QZ = QZ.parentElement) NZ = QZ;
              const gZ = ka(NZ);
              return yZ.right > gZ.left && yZ.left < gZ.right
            }))
          })(pZ, vZ, uZ) : void 0,
          oZ = yZ && !pZ.closest(ia) ? (ZZ => ZZ.map((ZZ => !ZZ.closest(ca))))(vZ) : void 0,
          nZ = ((ZZ, fZ) => {
            const QZ = [];
            for (let sZ = ZZ; sZ; sZ = sZ.parentElement) QZ.push(sZ);
            const aZ = new Map;
            return QZ.forEach(((ZZ, fZ) => {
              aZ.set(ZZ, QZ.length - 1 - fZ)
            })), fZ.map((ZZ => {
              for (let fZ = ZZ; fZ; fZ = fZ.parentElement) {
                const ZZ = aZ.get(fZ);
                if (void 0 !== ZZ) return ZZ
              }
              return -1
            }))
          })(pZ, vZ),
          JZ = yZ ? "x" : "y",
          cZ = (0, WZ.e)(pZ, JZ, ZZ);
        let bZ = zQ(IZ, uZ, fZ, nZ, hZ, oZ);
        if (bZ >= 0 && cZ && !cZ.contains(vZ[bZ])) {
          const ZZ = vZ.flatMap(((ZZ, fZ) => cZ.contains(ZZ) ? [fZ] : [])),
            QZ = fZ => fZ && ZZ.map((ZZ => fZ[ZZ])),
            aZ = zQ(IZ, ZZ.map((ZZ => uZ[ZZ])), fZ, ZZ.map((ZZ => nZ[ZZ])), QZ(hZ), QZ(oZ));
          bZ = aZ >= 0 ? ZZ[aZ] : bZ
        }
        if (bZ >= 0) return void this.moveTo(pZ, vZ[bZ], vZ, ZZ, fZ, GZ);
        if (!aZ) return;
        const AZ = "Right" === fZ || "Down" === fZ ? 1 : -1;
        if (cZ && (0, WZ.b)(cZ, JZ, AZ)) {
          const ZZ = "y" === JZ ? cZ.clientHeight : cZ.clientWidth;
          (0, WZ.m)(cZ, JZ, AZ * ZZ * .5), this.retryMove = {
            direction: fZ,
            atMs: QZ + 80
          }
        }
      }
      moveTo(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const pZ = this.tabStripNav.findTabContent(ZZ, fZ, aZ);
        pZ && "true" !== ZZ.dataset.padSelected ? this.openTab(ZZ, pZ, aZ, sZ) : GZ && !pZ || this.setFocus(this.tabStripNav.redirect(ZZ, fZ, QZ, aZ), {
          byUser: !0
        })
      }
      openTab(ZZ, fZ, QZ, aZ) {
        (0, iZ.b)(ZZ), this.focusWhenFound((() => "true" !== ZZ.dataset.padSelected ? null : this.tabStripNav.pickContentStart(fZ, this.getEnabledCandidates(QZ), QZ)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: aZ
        }
      }
      enterTab(ZZ, fZ, QZ, aZ) {
        this.move(QZ, (ZZ => {
          const fZ = [...ZZ.querySelectorAll(La)].filter((fZ => fZ.closest(Sa) === ZZ));
          if (fZ.length >= 2) {
            const ZZ = fZ[0].getBoundingClientRect(),
              QZ = fZ[1].getBoundingClientRect();
            return Math.abs(QZ.top - ZZ.top) > Math.abs(QZ.left - ZZ.left) ? "Right" : "Down"
          }
          const QZ = ZZ.getBoundingClientRect();
          return QZ.height > QZ.width ? "Right" : "Down"
        })(fZ), aZ, !1, !0), this.focused !== ZZ || this.pendingFocus || this.activate(ZZ)
      }
      handleScroll(ZZ, fZ) {
        const QZ = (0, vZ.j)(ZZ.rightStick, .2);
        if (0 === QZ.x && 0 === QZ.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const aZ = ZZ.dtMs / 1e3;
        for (const GZ of ["x", "y"]) {
          var sZ;
          const ZZ = QZ[GZ];
          if (0 === ZZ) continue;
          const pZ = null !== (sZ = (0, WZ.e)(this.focused, GZ, fZ.root)) && void 0 !== sZ ? sZ : (0, WZ.c)(fZ.root, GZ);
          if (!pZ) continue;
          const yZ = Math.sign(ZZ) * ZZ * ZZ * 1500 * aZ + this.scrollRemainder[GZ],
            rZ = Math.trunc(yZ);
          this.scrollRemainder[GZ] = yZ - rZ, 0 !== rZ && ((0, WZ.m)(pZ, GZ, rZ), this.scrolledInLayer = !0)
        }
      }
    };
    var Oa = QZ(12845);
    var Fa = QZ(13345),
      Ta = QZ(13353);
    const Ra = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      ma = {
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
          ...Ra,
          minIntervalMs: 1e3
        },
        preview: {
          ...Ra,
          minIntervalMs: 0
        }
      };
    const la = new class {
        constructor(ZZ) {
          this.deps = ZZ, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ZZ => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ZZ))
          }
        }
        play(ZZ, fZ) {
          const QZ = ma[ZZ];
          if (!this.deps.isVibrationOn() || QZ.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const aZ = this.lastPlayedMs[ZZ];
          if (void 0 !== aZ && fZ - aZ < QZ.minIntervalMs) return !1;
          const sZ = this.deps.getActuator();
          if (!sZ) return !1;
          this.lastPlayedMs[ZZ] = fZ;
          const {
            duration: GZ,
            strongMagnitude: pZ,
            weakMagnitude: yZ
          } = QZ;
          try {
            sZ.playEffect("dual-rumble", {
              duration: GZ,
              strongMagnitude: pZ,
              weakMagnitude: yZ
            }).catch(this.logFailure)
          } catch (rZ) {
            this.logFailure(rZ)
          }
          return !0
        }
      }({
        getActuator: () => (ZZ => {
          const fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.vibrationActuator;
          return "function" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.playEffect) ? fZ : null
        })(pZ.e.getActiveGamepad()),
        isVibrationOn: () => (0, CZ.g)().vibration,
        isPadInUse: KZ.h
      }),
      xa = ZZ => {
        la.play(ZZ, performance.now())
      };
    var wa = QZ(12852),
      ja = QZ(6186),
      Ba = QZ(774),
      Zs = QZ(34),
      fs = QZ(1230);
    class Qs {
      constructor(ZZ) {
        this.deps = ZZ
      }
      check() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const fZ = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!fZ) return "skipped";
        const QZ = ZZ ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === QZ || this.deps.readReportedVisitId() === QZ ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(QZ), this.deps.report(fZ, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const as = "controllerUsageReportedVisit";
    var ss = QZ(1782),
      Gs = QZ(2333),
      ps = QZ(1900),
      ys = QZ(1559);
    const rs = ZZ => ({
        translationKey: `controller:${ZZ}`
      }),
      Ns = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: rs("padButtonView"),
        Menu: rs("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: rs("padButtonDpadUp"),
        Down: rs("padButtonDpadDown"),
        Left: rs("padButtonDpadLeft"),
        Right: rs("padButtonDpadRight"),
        Home: rs("padButtonHome"),
        LeftStick: rs("padButtonLeftStick"),
        RightStick: rs("padButtonRightStick")
      },
      gs = {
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
          View: rs("padButtonCreate"),
          Menu: rs("padButtonOptions")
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
      Is = (ZZ, fZ) => {
        var QZ;
        const aZ = null !== (QZ = gs[ZZ][fZ]) && void 0 !== QZ ? QZ : Ns[fZ];
        return "string" === typeof aZ ? aZ : (0, sZ.C)(ys.f.get().getCurrentLanguageCode(), aZ.translationKey)
      },
      Cs = ZZ => {
        let {
          glyph: fZ,
          family: QZ,
          className: aZ
        } = ZZ;
        const sZ = (0, KZ.u)(),
          GZ = null !== QZ && void 0 !== QZ ? QZ : sZ,
          pZ = (0, wa.f)(GZ, fZ);
        return (0, MZ.jsx)("span", {
          className: eZ()("ControllerGlyph", aZ),
          role: "img",
          "aria-label": Is(GZ, fZ),
          style: {
            "--pad-glyph-mask": `url(${pZ})`,
            "--pad-glyph-aspect": (0, wa.e)(GZ, fZ)
          }
        })
      };
    var Ks = QZ(2593);
    const vs = ZZ => {
      let {
        action: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, sZ.J)();
      switch (fZ.kind) {
        case "reload":
          return (0, MZ.jsx)("span", {
            children: QZ("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, MZ.jsx)(Ks.c, {
            text: fZ.description ? [{
              icon: fZ.icon
            }, ` ${fZ.description}`] : [{
              icon: fZ.icon
            }]
          });
        case "touchButton":
          return (0, MZ.jsx)(Ks.c, {
            text: fZ.label
          })
      }
    };
    var us = QZ(13360);
    const qs = ZZ => {
      let {
        hold: fZ
      } = ZZ;
      return (0, MZ.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${fZ.holdMs}ms`
        },
        children: (0, MZ.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, fZ.id)
    };
    var zs = QZ(13382),
      hs = QZ(13384),
      os = QZ(13392),
      ns = QZ(13375);
    const cs = () => {
        const {
          gameState: ZZ
        } = (0, rZ.p)(["gameState"]), fZ = (0, KZ.r)(), [aZ, sZ] = (0, SZ.useState)(!1), [GZ, pZ] = (0, SZ.useState)(!1);
        return (0, SZ.useEffect)((() => {
          "inGame" === ZZ && sZ(!0)
        }), [ZZ]), (0, SZ.useEffect)((() => {
          if (!aZ) return;
          let ZZ = null,
            fZ = !1;
          return Promise.all([QZ.e(101), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(110), QZ.e(123), QZ.e(328)]).then((() => QZ(44451))).then((ZZ => ZZ.startWasmPadGameplay)).then((QZ => {
            fZ || (ZZ = QZ())
          })).catch((ZZ => {
            console.error("Pad gameplay failed to load", ZZ), fZ || pZ(!0)
          })), () => {
            var QZ;
            fZ = !0, null === (QZ = ZZ) || void 0 === QZ || QZ()
          }
        }), [aZ]), (0, SZ.useEffect)((() => {
          GZ && fZ && (pZ(!1), ss.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ZZ => {
            !0 === ZZ && (0, Gs.reloadBloxd)()
          })))
        }), [GZ, fZ]), (0, MZ.jsxs)(MZ.Fragment, {
          children: [(0, MZ.jsx)(bs, {}), (0, MZ.jsx)(As, {}), (0, MZ.jsx)(Ws, {})]
        })
      },
      bs = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
          gameState: QZ,
          isUiHidden: aZ
        } = (0, rZ.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: GZ
        } = (0, CZ.p)(), pZ = (0, us.i)(), yZ = (0, us.k)(), [NZ, IZ] = (0, SZ.useState)(os.e);
        return (0, ps.i)(ns.n, IZ), !fZ || GZ || aZ || "inGame" !== QZ || !pZ && !NZ ? null : (0, MZ.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [pZ && (0, MZ.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, MZ.jsx)(Cs, {
              glyph: (0, gZ.h)("actionButton")
            }), (0, MZ.jsx)(vs, {
              action: pZ
            }), yZ && (0, MZ.jsx)("span", {
              className: "PadActionHintMore",
              children: ZZ("controller:gameplayActionWheelHint")
            })]
          }), NZ && (0, MZ.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, MZ.jsx)(Cs, {
              glyph: (0, gZ.h)("pickBlock")
            }), (0, MZ.jsx)("span", {
              children: ZZ("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      As = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
          gameState: QZ,
          isUiHidden: aZ
        } = (0, rZ.p)(["gameState", "isUiHidden"]), [GZ, pZ] = (0, SZ.useState)(zs.c);
        return (0, ps.i)(ns.j, pZ), fZ && !aZ && "inGame" === QZ && GZ ? (0, MZ.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, MZ.jsx)("span", {
            children: ZZ("controller:gameplayDropStack")
          }), (0, MZ.jsx)(qs, {
            hold: GZ
          })]
        }) : null
      },
      Ws = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
          gameState: QZ,
          isUiHidden: aZ
        } = (0, rZ.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: GZ
        } = (0, CZ.p)(), [pZ, yZ] = (0, SZ.useState)(hs.c);
        return (0, ps.i)(ns.i, yZ), fZ && !aZ && "inGame" === QZ && pZ ? (0, MZ.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!GZ && (0, MZ.jsx)(Cs, {
            glyph: (0, gZ.h)("attack")
          }), (0, MZ.jsx)("span", {
            children: ZZ("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var Ss = QZ(13394),
      Ls = QZ(4573),
      es = QZ(12820);
    const Ms = ZZ => ZZ && !(0, Ss.c)(sQ.c.get("shopInfo")),
      Xs = () => {
        const ZZ = "inGame" === (0, rZ.p)(["gameState"]).gameState;
        return (0, Ls.g)("shopInfo", (() => {
          (0, es.h)(Ms(ZZ))
        })), (0, SZ.useEffect)((() => {
          (0, es.h)(Ms(ZZ))
        }), [ZZ]), null
      },
      ds = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), {
          hideButtonHints: fZ
        } = (0, CZ.p)();
        (0, KZ.u)();
        const QZ = (0, Mf.i)();
        return (0, SZ.useEffect)((() => (() => {
          const ZZ = IZ.c.register({
              name: "inventory",
              isActive: wf.isActive,
              onFrame: wf.onFrame,
              onDeactivate: wf.onDeactivate,
              wakePressActs: wf.wakePressActs
            }),
            fZ = ZZ => {
              wf.noteRealPointer(ZZ), wf.shouldBlockRealPointer(ZZ) && ZZ.stopPropagation()
            };
          for (const pZ of jf) window.addEventListener(pZ, fZ, !0);
          const QZ = (0, DZ.j)((() => {
              "inventory" !== IZ.c.getActiveConsumerName() && wf.forgetSurface()
            })),
            aZ = ZZ => {
              const fZ = ZZ.target;
              (0, KZ.h)() && (0, UZ.i)(fZ) && fZ.closest(Cf) && (0, DZ.g)() && (0, DZ.r)(fZ)
            };
          document.addEventListener("focusout", aZ, !0);
          const {
            invalidate: sZ,
            onScroll: GZ
          } = wf.targets;
          return document.addEventListener("scroll", GZ, !0), window.addEventListener("resize", sZ), () => {
            ZZ(), QZ();
            for (const ZZ of jf) window.removeEventListener(ZZ, fZ, !0);
            document.removeEventListener("scroll", GZ, !0), document.removeEventListener("focusout", aZ, !0), window.removeEventListener("resize", sZ), wf.targets.disconnect()
          }
        })()), []), (0, MZ.jsxs)(MZ.Fragment, {
          children: [(0, MZ.jsx)(tZ, {
            placer: wf.ring,
            className: "InventorySlotCursorRing"
          }), QZ.showing && !fZ && (0, MZ.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: VZ(QZ).map((fZ => {
              let {
                actions: aZ,
                labelKey: sZ
              } = fZ;
              return (0, MZ.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [aZ.map((ZZ => (0, MZ.jsx)(Cs, {
                  glyph: (0, gZ.h)(ZZ)
                }, ZZ))), (0, MZ.jsx)("span", {
                  children: ZZ(`controller:${sZ}`)
                }), "inventoryDrop" === sZ && QZ.dropStackHold && (0, MZ.jsx)(qs, {
                  hold: QZ.dropStackHold
                })]
              }, sZ)
            }))
          })]
        })
      },
      Es = [{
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
      ts = ZZ => Array.from(ZZ).map((ZZ => ({
        type: "char",
        char: ZZ,
        width: 1
      }))),
      Hs = function(ZZ) {
        return {
          type: "command",
          command: ZZ,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      Ps = [Hs("page", 2), Hs("otherPage"), Hs("caretLeft"), Hs("space", 3), Hs("caretRight"), Hs("close", 1.5), Hs("submit", 1.5)],
      Us = [Hs("page", 2), Hs("otherPage"), Hs("caretLeft"), Hs("space", 2), Hs("caretRight"), Hs("newline"), Hs("close", 1.5), Hs("submit", 1.5)],
      ks = [
        [...ts("1234567890"), Hs("backspace")], ts("qwertyuiop/"), ts("asdfghjkl'?"), [Hs("shift", 2), ...ts("zxcvbnm,.")]
      ],
      Vs = [
        [...ts("1234567890"), Hs("backspace")], ts("!@#$%^&*()/"), ts('-_=+[]{};:"'), ts("~`|\\<>'\u20ac\xa3,.")
      ],
      Ds = {
        letters: ks,
        accents: [
          [...ts("1234567890"), Hs("backspace")], ts("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), ts("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [Hs("shift", 2), ...ts("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: Vs
      },
      Ys = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      Os = (ZZ, fZ) => "letters" === ZZ ? fZ ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ZZ ? "symbols" : "accents"
      },
      Fs = function(ZZ, fZ) {
        const QZ = ((ZZ, fZ) => [...Ds[ZZ], fZ ? Us : Ps])(ZZ, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === fZ) return QZ;
        const aZ = Math.min(2, Ts(QZ[0]) / fZ);
        return [Array.from({
          length: fZ
        }, ((ZZ, fZ) => ({
          type: "phrase",
          phraseIndex: fZ,
          width: aZ
        }))), ...QZ]
      },
      Ts = ZZ => ZZ.reduce(((ZZ, fZ) => ZZ + fZ.width), 0),
      Rs = ZZ => Math.max(...ZZ.map(Ts)),
      ms = (ZZ, fZ) => {
        const QZ = ZZ[fZ.row];
        let aZ = (Rs(ZZ) - Ts(QZ)) / 2;
        for (let sZ = 0; sZ < fZ.col; sZ++) aZ += QZ[sZ].width;
        return aZ + QZ[fZ.col].width / 2
      },
      ls = (ZZ, fZ, QZ) => {
        let aZ = 0,
          sZ = 1 / 0;
        for (let GZ = 0; GZ < ZZ[fZ].length; GZ++) {
          const pZ = Math.abs(ms(ZZ, {
            row: fZ,
            col: GZ
          }) - QZ);
          pZ < sZ - 1e-9 && (aZ = GZ, sZ = pZ)
        }
        return aZ
      },
      xs = (ZZ, fZ) => {
        const QZ = Math.max(0, Math.min(ZZ.length - 1, fZ.row));
        return {
          row: QZ,
          col: Math.max(0, Math.min(ZZ[QZ].length - 1, fZ.col))
        }
      },
      ws = (ZZ, fZ, QZ) => "once" === ZZ && fZ - QZ <= 400 ? "caps" : "off" === ZZ ? "once" : "off",
      Bs = (ZZ, fZ) => "once" === ZZ && (ZZ => ZZ.toLowerCase() !== ZZ.toUpperCase())(fZ) ? "off" : ZZ,
      ZG = (ZZ, fZ, QZ) => {
        if ("symbols" === fZ || "off" === QZ) return ZZ;
        const aZ = ZZ.toUpperCase();
        return 1 === aZ.length ? aZ : ZZ
      };
    var fG = QZ(13254),
      QG = QZ(13408);
    const aG = {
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
      sG = ["sg", "nameTag"],
      GG = ZZ => {
        const fZ = ZZ.target instanceof HTMLTextAreaElement && !sG.includes(ZZ.kind);
        return Fs(ZZ.page, "chat" === ZZ.kind ? QG.g.length : 0, fZ)
      },
      pG = ZZ => {
        const fZ = ZZ.getBoundingClientRect(),
          QZ = window.innerHeight,
          aZ = fZ.top + fZ.height / 2 < QZ / 2 ? "bottom" : "top",
          sZ = "bottom" === aZ ? QZ - fZ.bottom - 6 : fZ.top - 6;
        return {
          placement: aZ,
          maxHeightPx: Math.min(.46 * QZ, Math.max(.3 * QZ, sZ))
        }
      },
      yG = ZZ => {
        (0, WQ.k)(ZZ) ? (0, WQ.e)().close(): (Ya.noteChosenStop(ZZ), ZZ.blur())
      };
    class rG {
      constructor(ZZ) {
        this.host = ZZ, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ZZ, fZ) {
        this.phraseTexts = ZZ, this.phrasesFill = fZ
      }
      pressKey(ZZ) {
        const fZ = this.host.getState(),
          QZ = GG(fZ),
          aZ = QZ[ZZ.row][ZZ.col];
        this.host.setState({
          ...fZ,
          focus: ZZ,
          preferredX: ms(QZ, ZZ)
        }), "char" === aZ.type ? this.typeChar(aZ.char) : "command" === aZ.type ? this.runCommand(aZ.command) : this.sendPhrase(aZ.phraseIndex)
      }
      runCommand(ZZ) {
        const fZ = this.host.getState();
        switch (ZZ) {
          case "backspace":
            (0, UZ.c)(fZ.target);
            break;
          case "space":
            (0, UZ.g)(fZ.target, " ");
            break;
          case "newline":
            (0, UZ.g)(fZ.target, "\n");
            break;
          case "caretLeft":
            (0, UZ.k)(fZ.target, -1);
            break;
          case "caretRight":
            (0, UZ.k)(fZ.target, 1);
            break;
          case "shift": {
            const ZZ = performance.now();
            this.host.setState({
              ...fZ,
              shift: ws(fZ.shift, ZZ, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ZZ;
            break
          }
          case "page":
          case "otherPage": {
            const QZ = Os(fZ.page, fZ.accentsFirst)[ZZ];
            this.host.setState({
              ...fZ,
              page: QZ,
              focus: xs(GG({
                ...fZ,
                page: QZ
              }), fZ.focus)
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
            (0, WQ.k)(fZ.target) && (0, WQ.e)().selectNextChannel()
        }
      }
      submit() {
        var ZZ, fZ;
        const {
          target: QZ
        } = this.host.getState();
        this.host.hide(), (0, WQ.k)(QZ) ? (0, WQ.e)().submit() : (Ya.noteChosenStop(QZ), null === (ZZ = (fZ = (0, WQ.g)(QZ)).submit) || void 0 === ZZ || ZZ.call(fZ), document.activeElement === QZ && QZ.blur())
      }
      close() {
        const {
          target: ZZ
        } = this.host.getState();
        this.host.hide(), yG(ZZ)
      }
      typeChar(ZZ) {
        const {
          target: fZ,
          page: QZ,
          shift: aZ
        } = this.host.getState();
        (0, UZ.g)(fZ, ZG(ZZ, QZ, aZ)), this.host.setState({
          ...this.host.getState(),
          shift: Bs(aZ, ZZ)
        })
      }
      sendPhrase(ZZ) {
        if (this.phrasesFill) {
          const {
            target: fZ
          } = this.host.getState(), QZ = this.phraseTexts[ZZ];
          QZ && (fZ.setSelectionRange(0, fZ.value.length), (0, UZ.g)(fZ, QZ))
        } else QG.i.claim(performance.now()) && (this.host.hide(), (0, WQ.e)().sendLine(this.phraseTexts[ZZ]))
      }
    }
    var NG = QZ(13274);
    const gG = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      IG = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class CG {
      constructor(ZZ, fZ) {
        this.host = ZZ, this.editor = fZ, this.lastDirection = null, this.navRepeat = new vZ.b((0, uZ.e)(gG)), this.commandRepeats = new Map(Es.filter((ZZ => {
          let {
            repeats: fZ
          } = ZZ;
          return fZ
        })).map((ZZ => {
          let {
            command: fZ
          } = ZZ;
          return [fZ, (0, uZ.e)(IG)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ZZ of this.commandRepeats.values()) ZZ.reset()
      }
      onVisibleFrame(ZZ) {
        const fZ = performance.now();
        for (const {
            command: sZ,
            action: GZ
          }
          of Es) {
          const QZ = (0, gZ.h)(GZ),
            aZ = this.commandRepeats.get(sZ);
          if ((aZ ? aZ.update(ZZ.isHeld(QZ), fZ) : ZZ.wasPressed(QZ)) && (this.editor.runCommand(sZ), !this.host.getState().visible)) return
        }
        if (ZZ.wasPressed((0, gZ.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const QZ = this.readNavDirection(ZZ);
        this.lastDirection = QZ;
        const aZ = this.navRepeat.update(QZ, fZ);
        aZ && this.navigate(aZ)
      }
      onHiddenFrame(ZZ, fZ) {
        var QZ;
        if (ZZ.wasPressed((0, gZ.h)("keyboardClose"))) return void yG(fZ);
        const aZ = (0, gZ.h)("keyboardType");
        if (ZZ.wasPressed(aZ)) return IZ.c.consumeButton(aZ), void this.host.open(fZ);
        const sZ = this.readNavDirection(ZZ),
          GZ = null !== sZ && sZ !== this.lastDirection;
        if (this.lastDirection = sZ, !GZ || (0, WQ.k)(fZ)) return;
        const pZ = (null === (QZ = (0, fa.i)()) || void 0 === QZ ? void 0 : QZ.root.contains(fZ)) || null !== fZ.closest(".EntireInventoryWrapper");
        yG(fZ), pZ && IZ.c.handOffHeldInput()
      }
      navigate(ZZ) {
        const fZ = this.host.getState();
        if ("Up" === ZZ && 0 === fZ.focus.row && "chat" === fZ.kind) return (0, WQ.e)().stepHistory(), void this.host.setState({
          ...fZ
        });
        const QZ = ((ZZ, fZ, QZ, aZ) => {
          if ("Left" === QZ || "Right" === QZ) {
            const aZ = ZZ[fZ.row].length,
              sZ = (fZ.col + ("Right" === QZ ? 1 : -1) + aZ) % aZ,
              GZ = {
                row: fZ.row,
                col: sZ
              };
            return {
              pos: GZ,
              preferredX: ms(ZZ, GZ)
            }
          }
          const sZ = (fZ.row + ("Down" === QZ ? 1 : -1) + ZZ.length) % ZZ.length;
          return {
            pos: {
              row: sZ,
              col: ls(ZZ, sZ, aZ)
            },
            preferredX: aZ
          }
        })(GG(fZ), fZ.focus, ZZ, fZ.preferredX);
        this.host.setState({
          ...fZ,
          focus: QZ.pos,
          preferredX: QZ.preferredX
        })
      }
      readNavDirection(ZZ) {
        for (const fZ of vZ.C)
          if (ZZ.isHeld(fZ)) return fZ;
        return (0, vZ.gb)((0, vZ.j)(ZZ.leftStick, (0, CZ.g)().moveDeadzone))
      }
    }
    const KG = ["Up", "Down", "Left", "Right"],
      vG = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const uG = new class {
      constructor() {
        this.state = aG, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new rG(this), this.padInput = new CG(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ZZ) {
        const fZ = ZZ.visible !== this.state.visible;
        this.state = ZZ;
        for (const QZ of this.listeners) QZ();
        fZ && NZ.l.jI(NG.e, ZZ.visible)
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      install() {
        const ZZ = IZ.c.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, UZ.i)(document.activeElement),
            onFrame: ZZ => {
              this.onFrame(ZZ)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ZZ => KG.includes(ZZ) || !this.state.visible && ZZ === (0, gZ.h)("keyboardType")
          }),
          fZ = ZZ => {
            const fZ = ZZ.target;
            (0, UZ.i)(fZ) && (fZ === this.pendingChatInput || (0, KZ.h)() ? this.open(fZ) : this.state.visible && fZ !== this.state.target && (this.ownedField = null, this.hide()))
          },
          QZ = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          aZ = ZZ => {
            ZZ.isTrusted && this.state.visible && (ZZ => !ZZ.repeat && !vG.has(ZZ.key) && !(0, fG.d)(ZZ.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ZZ.key))(ZZ) && this.hide()
          },
          sZ = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...pG(this.state.target)
            })
          };
        document.addEventListener("focusin", fZ, !0), document.addEventListener("focusout", QZ, !0), window.addEventListener("keydown", aZ, !0), window.addEventListener("resize", sZ);
        const GZ = NZ.l.subscribe(ns.b, (() => {
            this.openChat()
          })),
          pZ = NZ.l.subscribe(NG.h, (ZZ => {
            this.openForField(ZZ)
          }));
        return () => {
          ZZ(), document.removeEventListener("focusin", fZ, !0), document.removeEventListener("focusout", QZ, !0), window.removeEventListener("keydown", aZ, !0), window.removeEventListener("resize", sZ), NZ.l.unsubscribe(GZ), NZ.l.unsubscribe(pZ), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ZZ = (0, WQ.e)();
        ZZ ? document.activeElement !== ZZ.input ? (this.clearPendingChat(), this.pendingChatInput = ZZ.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ZZ.open()) : this.open(ZZ.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ZZ) {
        (0, UZ.i)(ZZ) ? (document.activeElement !== ZZ && ZZ.focus(), document.activeElement === ZZ && this.open(ZZ)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ZZ)
      }
      open(ZZ) {
        var fZ;
        if (this.clearPendingChat(), this.ownedField = ZZ, this.state.visible && this.state.target === ZZ) return;
        this.restoreInputMode(), (0, UZ.o)(ZZ), this.savedInputMode = ZZ.getAttribute("inputmode"), ZZ.setAttribute("inputmode", "none");
        const QZ = {
          ...aG,
          visible: !0,
          target: ZZ,
          kind: (0, WQ.k)(ZZ) ? "chat" : null !== (fZ = (0, WQ.g)(ZZ).kind) && void 0 !== fZ ? fZ : null,
          accentsFirst: (aZ = ys.f.get().getCurrentLanguageCode(), Ys.has(aZ)),
          ...pG(ZZ)
        };
        var aZ;
        const sZ = GG(QZ),
          GZ = ((ZZ, fZ) => {
            for (let QZ = 0; QZ < ZZ.length; QZ++) {
              const aZ = ZZ[QZ].findIndex((ZZ => "char" === ZZ.type && ZZ.char === fZ));
              if (-1 !== aZ) return {
                row: QZ,
                col: aZ
              }
            }
            return null
          })(sZ, "q");
        this.padInput.reset(), this.setState({
          ...QZ,
          focus: GZ,
          preferredX: ms(sZ, GZ)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(aG))
      }
      onFrame(ZZ) {
        if (this.releaseLostField()) return;
        const fZ = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ZZ) : (0, UZ.i)(fZ) && this.padInput.onHiddenFrame(ZZ, fZ)
      }
      releaseLostField() {
        const ZZ = this.ownedField;
        return !(null === ZZ || ZZ.isConnected && document.activeElement === ZZ) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ZZ
        } = this.state;
        ZZ && (null === this.savedInputMode ? ZZ.removeAttribute("inputmode") : ZZ.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var qG = QZ(13411),
      zG = QZ(6049),
      hG = QZ(1581);
    const oG = new Map(Es.map((ZZ => {
        let {
          command: fZ,
          action: QZ
        } = ZZ;
        return [fZ, QZ]
      }))),
      nG = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      JG = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        sg: "controller:keyboardTargetBookTitle"
      },
      cG = ZZ => {
        const fZ = (() => {
          const [, ZZ] = (0, SZ.useReducer)((ZZ => ZZ + 1), 0);
          return ZZ
        })();
        (0, SZ.useEffect)((() => {
          if (!ZZ) return;
          const QZ = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const sZ of QZ) ZZ.addEventListener(sZ, fZ);
          document.addEventListener("selectionchange", fZ);
          const aZ = new MutationObserver(fZ);
          return aZ.observe(ZZ, {
            attributeFilter: ["placeholder"]
          }), () => {
            aZ.disconnect();
            for (const aZ of QZ) ZZ.removeEventListener(aZ, fZ);
            document.removeEventListener("selectionchange", fZ)
          }
        }), [ZZ, fZ])
      },
      bG = ZZ => {
        ZZ.preventDefault()
      },
      AG = ZZ => {
        "mouse" !== ZZ.pointerType && ZZ.preventDefault()
      },
      WG = () => {
        var ZZ;
        const {
          t: fZ
        } = (0, sZ.J)(), QZ = (() => {
          const [ZZ, fZ] = (0, SZ.useState)(uG.getState());
          return (0, SZ.useEffect)((() => uG.subscribe((() => {
            fZ(uG.getState())
          }))), []), ZZ
        })(), aZ = (0, KZ.r)(), GZ = (0, SZ.useRef)(null);
        (0, CZ.p)(), (0, KZ.u)(), (0, SZ.useEffect)((() => {
          const ZZ = uG.install(),
            fZ = null;
          return () => {
            ZZ(), null === fZ || void 0 === fZ || fZ()
          }
        }), []);
        const pZ = (0, qG.r)(),
          yZ = QZ.visible && "chat" === QZ.kind ? QZ.target : null;
        cG(yZ);
        const rZ = null !== (ZZ = null === yZ || void 0 === yZ ? void 0 : yZ.value) && void 0 !== ZZ ? ZZ : "",
          NZ = (0, QG.e)(rZ, rZ.startsWith("/") ? (0, zG.g)() : [], QG.g.length),
          IZ = rZ.startsWith("/"),
          vZ = IZ ? QG.g.map(((ZZ, fZ) => {
            var QZ;
            return null !== (QZ = NZ[fZ]) && void 0 !== QZ ? QZ : ""
          })) : pZ;
        if ((0, SZ.useEffect)((() => {
            uG.editor.setPhraseRow(vZ, IZ)
          })), (0, SZ.useEffect)((() => {
            const ZZ = GZ.current;
            if (ZZ) return ZZ.addEventListener("touchstart", bG, {
              passive: !1
            }), () => {
              ZZ.removeEventListener("touchstart", bG)
            }
          }), [QZ.visible]), !QZ.visible) return null;
        const uZ = GG(QZ),
          qZ = Rs(uZ),
          zZ = ZZ => "char" === ZZ.type ? ZG(ZZ.char, QZ.page, QZ.shift) : "phrase" === ZZ.type ? vZ[ZZ.phraseIndex] : (ZZ => {
            switch (ZZ) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === QZ.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return nG[Os(QZ.page, QZ.accentsFirst)[ZZ]];
              case "space":
                return fZ("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return fZ("chat" === QZ.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ZZ.command),
          hZ = ZZ => {
            uG.editor.pressKey(ZZ)
          };
        return (0, MZ.jsxs)(hG.d, {
          level: 3,
          ref: GZ,
          className: eZ()(WQ.q, "top" === QZ.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: QZ.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": uZ.length,
            "--pad-keyboard-height": `${QZ.maxHeightPx}px`
          },
          onPointerDown: AG,
          onMouseDown: bG,
          children: [(0, MZ.jsx)(SG, {
            target: QZ.target,
            label: QZ.kind ? fZ(JG[QZ.kind]) : QZ.target.placeholder || fZ("controller:keyboardTargetText")
          }), (0, MZ.jsx)("div", {
            className: "PadKeyboardRows",
            children: uZ.map(((ZZ, fZ) => (0, MZ.jsx)("div", {
              className: eZ()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ZZ[0].type
              }),
              children: ZZ.map(((ZZ, sZ) => {
                const GZ = aZ && QZ.focus.row === fZ && QZ.focus.col === sZ,
                  pZ = "command" === ZZ.type ? oG.get(ZZ.command) : void 0;
                return (0, MZ.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ZZ.width / qZ * 100 + "%"
                  },
                  children: (0, MZ.jsxs)(hG.d, {
                    level: 2,
                    className: eZ()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: GZ,
                      PadKeyboardKeyCommand: "command" === ZZ.type,
                      PadKeyboardKeyPhrase: "phrase" === ZZ.type,
                      PadKeyboardKeyActive: "command" === ZZ.type && "shift" === ZZ.command && "off" !== QZ.shift,
                      PadKeyboardKeySubmit: "command" === ZZ.type && "submit" === ZZ.command
                    }),
                    role: "button",
                    onClick: () => {
                      hZ({
                        row: fZ,
                        col: sZ
                      })
                    },
                    onTouchEnd: ZZ => {
                      var QZ, aZ;
                      ZZ.preventDefault(), QZ = ZZ.changedTouches[0], aZ = ZZ.currentTarget.getBoundingClientRect(), QZ && QZ.clientX >= aZ.left && QZ.clientX <= aZ.right && QZ.clientY >= aZ.top && QZ.clientY <= aZ.bottom && hZ({
                        row: fZ,
                        col: sZ
                      })
                    },
                    children: [(0, MZ.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: zZ(ZZ)
                    }), aZ && pZ && (0, MZ.jsx)(Cs, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, gZ.h)(pZ)
                    })]
                  })
                }, sZ)
              }))
            }, fZ)))
          })]
        })
      },
      SG = ZZ => {
        let {
          target: fZ,
          label: QZ
        } = ZZ;
        cG(fZ);
        const aZ = (0, SZ.useRef)(null),
          sZ = (0, SZ.useRef)(null),
          GZ = fZ instanceof HTMLTextAreaElement;
        (0, SZ.useLayoutEffect)((() => {
          const ZZ = aZ.current,
            fZ = sZ.current;
          GZ ? ZZ.scrollTop = fZ.offsetTop - ZZ.clientHeight / 2 : ZZ.scrollLeft = fZ.offsetLeft - ZZ.clientWidth / 2
        }));
        const {
          value: pZ,
          start: yZ,
          end: rZ
        } = (0, UZ.s)(fZ), NZ = "password" === fZ.type ? "\u2022".repeat(pZ.length) : pZ;
        return (0, MZ.jsxs)(hG.d, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, MZ.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: QZ
          }), (0, MZ.jsxs)("div", {
            ref: aZ,
            className: eZ()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: GZ
            }),
            children: [(0, MZ.jsx)("span", {
              children: NZ.slice(0, yZ)
            }), (0, MZ.jsx)("span", {
              ref: sZ,
              className: "PadKeyboardCaret"
            }), yZ !== rZ && (0, MZ.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: NZ.slice(yZ, rZ)
            }), (0, MZ.jsx)("span", {
              children: NZ.slice(rZ)
            }), 0 === NZ.length && fZ.placeholder && fZ.placeholder !== QZ && (0, MZ.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: fZ.placeholder
            })]
          })]
        })
      };
    var LG = QZ(1845),
      eG = QZ(6844);
    const MG = function() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        return fZ.map(gZ.h)
      },
      XG = (ZZ, fZ) => {
        const QZ = YQ(ZZ);
        return QZ ? [{
          glyphs: [QZ],
          labelKey: fZ
        }] : []
      },
      dG = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      EG = "--pad-hint-bar-clearance",
      tG = "[data-pad-hint-bar-avoid]",
      iG = ZZ => {
        const fZ = [];
        for (const QZ of ZZ)(0, YZ.q)(QZ) && fZ.push(QZ.getBoundingClientRect());
        return fZ
      },
      HG = ZZ => {
        if (!ZZ) return null;
        const fZ = (0, fa.i)(),
          QZ = fZ ? iG(((ZZ, fZ) => {
            const QZ = ZZ.closest(tG);
            return QZ ? [QZ] : ("popup" === fZ ? document : ZZ).querySelectorAll(tG)
          })(fZ.root, fZ.layer.kind)) : [],
          aZ = !fZ || fZ.root.hasAttribute("data-pad-shows-hud");
        if (((0, eG.i)(null === fZ || void 0 === fZ ? void 0 : fZ.layer.kind, (0, eG.k)()) || aZ) && QZ.push(...iG(document.querySelectorAll(dG.join(",")))), 0 === QZ.length) return null;
        const {
          width: sZ,
          height: GZ
        } = ZZ.getBoundingClientRect(), pZ = window.innerHeight - 8, yZ = (0, eG.r)(pZ, {
          width: sZ,
          height: GZ
        }, window.innerWidth / 2, QZ, 8);
        return yZ === pZ ? null : Math.round(window.innerHeight - yZ)
      },
      PG = ZZ => {
        const fZ = document.documentElement.style,
          QZ = ZZ ? `${Math.round(window.innerHeight-ZZ.getBoundingClientRect().top)}px` : "";
        fZ.getPropertyValue(EG) !== QZ && (QZ ? fZ.setProperty(EG, QZ) : fZ.removeProperty(EG))
      },
      UG = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), {
          hideButtonHints: fZ
        } = (0, CZ.p)(), QZ = (0, KZ.r)(), [aZ, GZ] = (0, SZ.useState)(!1), [pZ, NZ] = (0, SZ.useState)([]), [uZ, qZ] = (0, SZ.useState)(null), zZ = (0, SZ.useRef)(null), hZ = (0, SZ.useRef)(null);
        (0, ps.i)(NG.e, (ZZ => {
          GZ(ZZ)
        })), (0, ps.i)(eG.o, (() => {
          var ZZ;
          null === (ZZ = hZ.current) || void 0 === ZZ || ZZ.call(hZ)
        }));
        const oZ = QZ && !fZ && !aZ;
        return (0, SZ.useEffect)((() => {
          if (!oZ) return;
          let ZZ = null;
          const fZ = () => {
            const fZ = (() => {
                var ZZ;
                const fZ = IZ.c.getActiveConsumerName(),
                  QZ = (0, eG.g)();
                if (QZ) {
                  const ZZ = (0, gZ.h)(QZ),
                    fZ = "emoteWheel" === QZ && "wheel" === (0, CZ.g)().emoteButton || !(0, vZ.J)(IZ.c.getLastFrame().values, ZZ) ? {
                      glyphs: MG("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ZZ],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, gZ.x)(ZZ)],
                    labelKey: "controller:wheelChoose"
                  }, fZ, {
                    glyphs: MG("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const aZ = (0, fa.i)();
                if (!aZ || "focus" !== fZ && "cursor" !== fZ) return (0, eG.e)(gZ.h);
                const sZ = [],
                  GZ = {
                    glyphs: MG("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  pZ = (0, iZ.v)(aZ.root),
                  yZ = pZ ? !(0, YZ.u)(pZ) : Boolean(aZ.layer.close),
                  NZ = !pZ && aZ.layer.closeLabelKey ? aZ.layer.closeLabelKey : GZ.labelKey,
                  KZ = yZ ? [{
                    ...GZ,
                    labelKey: NZ
                  }] : [],
                  uZ = eQ(aZ.layer.kind) ? [{
                    glyphs: MG("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === fZ) return sZ.push({
                  glyphs: MG("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), sZ.push({
                  glyphs: MG("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), sZ.push(...KZ), sZ.push(...uZ), sZ.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), ua() && sZ.push({
                  glyphs: MG("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), sZ;
                const qZ = Ya.getFocused();
                qZ && (0, na.e)(qZ) ? sZ.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : qZ && (0, iZ.B)(qZ) ? sZ.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : sZ.push({
                  glyphs: MG("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const zZ = qZ ? null === (ZZ = gQ(qZ)) || void 0 === ZZ ? void 0 : ZZ.dataset.padSecondary : void 0;
                zZ && sZ.push({
                  glyphs: MG("menuSecondary"),
                  labelKey: zZ
                }), sZ.push(...null !== qZ && void 0 !== qZ && qZ.closest("[data-pad-friends-column]") ? [GZ] : KZ), sZ.push(...uZ);
                const hZ = "home" === aZ.layer.kind;
                if (RQ(aZ.root) || !tQ(aZ.root) && !mQ(aZ) ? hZ && sZ.push({
                    glyphs: MG("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : sZ.push({
                    glyphs: MG("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), hZ && (sZ.push(...XG("inventory", "controller:menusFriends")), zZ || sZ.push({
                    glyphs: MG("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), sZ.push(...XG("pause", "general:menu")), sZ.push(...XG("leaderboard", "controller:menusNotifications"))), "inGame" === rZ.e.get("gameState") && "popup" !== aZ.layer.kind && (0, fQ.s)()) {
                  const ZZ = (0, aQ.p)(QQ.f.stack()) && TQ();
                  sZ.push(...XG("leaderboard", ZZ ? "controller:menusLobby" : "controller:menusClose"))
                }
                return sZ.push({
                  glyphs: MG("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), sZ
              })(),
              QZ = HG(zZ.current),
              aZ = ((ZZ, fZ) => `${ZZ.map((ZZ=>`${ZZ.glyphs.join("+")}:${ZZ.labelKey}`)).join("|")}@${fZ}`)(fZ, QZ);
            aZ !== ZZ && (ZZ = aZ, (0, yZ.unstable_batchedUpdates)((() => {
              NZ(fZ), qZ(QZ)
            }))), PG(zZ.current)
          };
          fZ(), hZ.current = fZ;
          const QZ = requestAnimationFrame(fZ),
            aZ = setInterval(fZ, 150);
          return () => {
            hZ.current = null, cancelAnimationFrame(QZ), clearInterval(aZ), PG(null)
          }
        }), [oZ]), (0, SZ.useLayoutEffect)((() => {
          if (!oZ) return;
          if (0 === pZ.length) return void PG(null);
          const ZZ = HG(zZ.current);
          ZZ === uZ ? PG(zZ.current) : qZ(ZZ)
        }), [oZ, pZ, uZ]), oZ && 0 !== pZ.length ? (0, MZ.jsx)("div", {
          ref: zZ,
          className: "PadButtonHintBar SmallTextBold",
          style: null === uZ ? void 0 : {
            bottom: uZ
          },
          "aria-hidden": !0,
          children: pZ.map((fZ => (0, MZ.jsxs)("div", {
            className: "PadButtonHint",
            children: [fZ.glyphs.map((ZZ => (0, MZ.jsx)(Cs, {
              glyph: ZZ,
              className: "PadButtonHintGlyph"
            }, ZZ))), (0, MZ.jsx)("span", {
              children: ZZ(fZ.labelKey)
            })]
          }, fZ.labelKey)))
        }) : null
      };
    var kG = QZ(7364);
    const VG = [YZ.d, "label", "[data-pad-slider]"].join(","),
      DG = "data-pad-cursor-probe",
      YG = ZZ => {
        var fZ;
        const QZ = (ZZ => {
          const fZ = [];
          for (let aZ = ZZ; aZ && aZ !== document.body && aZ !== document.documentElement && (fZ.push(aZ), !(fZ.length > 8)); aZ = aZ.parentElement);
          const QZ = document.documentElement.classList.contains(KZ.m) ? fZ[fZ.length - 1] : void 0;
          null === QZ || void 0 === QZ || QZ.setAttribute(DG, "");
          try {
            return fZ.map((ZZ => ({
              element: ZZ,
              cursor: getComputedStyle(ZZ).cursor
            })))
          } finally {
            null === QZ || void 0 === QZ || QZ.removeAttribute(DG)
          }
        })(ZZ);
        if ("pointer" !== (null === (fZ = QZ[0]) || void 0 === fZ ? void 0 : fZ.cursor)) return null;
        let aZ = 0;
        for (; aZ + 1 < QZ.length && "pointer" === QZ[aZ + 1].cursor;) aZ++;
        return QZ[aZ].element
      },
      OG = (ZZ, fZ, QZ, aZ) => {
        const sZ = aZ.root.contains(ZZ) ? aZ.root : null;
        for (let GZ = ZZ; GZ && GZ !== document.body && GZ !== document.documentElement; GZ = GZ.parentElement) {
          if (GZ instanceof HTMLElement && (0, WZ.j)(GZ, fZ) && (0, WZ.b)(GZ, fZ, QZ)) return GZ;
          if (GZ === sZ) break
        }
        return "home" === aZ.layer.kind || "gamePage" === aZ.layer.kind ? ((ZZ, fZ) => {
          const QZ = document.scrollingElement;
          return QZ instanceof HTMLElement && ![document.documentElement, document.body].some((fZ => {
            const QZ = getComputedStyle(fZ),
              aZ = "y" === ZZ ? QZ.overflowY : QZ.overflowX;
            return "hidden" === aZ || "clip" === aZ
          })) && (0, WZ.b)(QZ, ZZ, fZ) ? QZ : null
        })(fZ, QZ) : null
      };
    const FG = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, uZ.e)(vZ.v), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ZZ = IZ.c.register({
              name: "cursor",
              isActive: () => "cursor" === qa(),
              onFrame: ZZ => {
                this.onFrame(ZZ)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ZZ => (0, IZ.g)(ZZ) || ZZ === (0, gZ.h)("menuConfirm") && (0, iZ.D)((0, KZ.b)())
            }),
            fZ = (0, fa.m)((ZZ => {
              const fZ = ZZ.getRoot();
              fZ && this.layerPoints.delete(fZ), fZ === this.layerRoot && (this.layerRoot = null)
            })),
            QZ = NZ.l.subscribe("appManagerUpdated|activeInputDevice", (ZZ => {
              "gamepad" !== ZZ && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ZZ(), fZ(), NZ.l.unsubscribe(QZ), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, KZ.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.jI()
        }
        activate(ZZ) {
          this.active = !0, this.hidden = !1;
          const fZ = Ca();
          !fZ || fZ.root && fZ.root !== ZZ.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ZZ), this.jumpTo(fZ.point))
        }
        jumpTo(ZZ) {
          this.state = {
            x: ZZ.x,
            y: ZZ.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.jI())
        }
        onFrame(ZZ) {
          const fZ = (0, fa.i)();
          if (!fZ) return;
          if (this.active || this.activate(fZ), this.followPage(fZ)) return;
          this.followLayer(fZ);
          const QZ = ZZ.wokeDevice ? (0, KZ.b)() : null;
          if (QZ && this.jumpTo(QZ), !(0, KZ.h)()) return void this.hide();
          const aZ = (0, gZ.h)("menuToggleCursor");
          if (ZZ.wasPressed(aZ)) return IZ.c.consumeButton(aZ), void Ia(this.getHandoff(null));
          if (this.handBackToFocus(ZZ)) return;
          const sZ = (0, gZ.h)("menuConfirm"),
            GZ = (0, gZ.h)("menuSecondary");
          if (ZZ.wasPressed((0, gZ.h)("menuBack"))) return (0, iZ.j)(fZ.root) || (0, iZ.f)(fZ.root) || (0, fa.e)(), void this.jI();
          if (wQ(null, ZZ, fZ)) return ZZ.wasReleased(sZ) && this.press && (this.updateHit(!1), this.updateConfirm(ZZ, sZ)), void this.jI();
          if (document.pointerLockElement) return void this.hide();
          const pZ = za() ? {
              x: 0,
              y: 0
            } : (ZZ => {
              const fZ = (ZZ, fZ) => (ZZ ? 1 : 0) - (fZ ? 1 : 0);
              return {
                x: fZ(ZZ.isHeld("Right"), ZZ.isHeld("Left")),
                y: fZ(ZZ.isHeld("Down"), ZZ.isHeld("Up"))
              }
            })(ZZ),
            yZ = (0, CZ.g)().moveDeadzone,
            rZ = ((ZZ, fZ) => {
              const QZ = (0, vZ.j)(ZZ, nZ(fZ));
              return Math.hypot(QZ.x, QZ.y)
            })(ZZ.leftStick, yZ) > 0 || 0 !== pZ.x || 0 !== pZ.y;
          if (this.hidden) {
            const fZ = ZZ.wasPressed(sZ),
              QZ = ZZ.wasPressed(GZ);
            if (!rZ && !bZ(ZZ.rightStick) && !fZ && !QZ && !ZZ.wokeDevice) return void this.jI();
            if (this.hidden = !1, this.updateHit(!1), fZ || QZ) return fZ && (this.press = {
              kind: "ignored"
            }, ZZ.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.jI()
          }
          this.movePendingPageStart(rZ);
          const NZ = this.getPoint();
          this.state = cZ(this.state, {
            stick: ZZ.leftStick,
            moveDeadzone: yZ,
            dpad: pZ,
            dtMs: ZZ.dtMs,
            cursorSpeedPercent: (0, CZ.g)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const uZ = this.state.x !== NZ.x || this.state.y !== NZ.y,
            qZ = [sZ, GZ].some((fZ => ZZ.wasPressed(fZ) || ZZ.wasReleased(fZ)));
          (uZ || qZ || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(uZ), this.updateConfirm(ZZ, sZ), this.updateSecondary(ZZ, GZ), this.updateScroll(ZZ, fZ), this.jI()
        }
        followPage(ZZ) {
          const fZ = "home" === ZZ.layer.kind || "gamePage" === ZZ.layer.kind,
            QZ = this.page;
          if (this.page = fZ ? {
              key: (0, fa.r)(ZZ.layer),
              root: ZZ.root
            } : null, !this.page || !QZ || QZ.root !== ZZ.root || QZ.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ZZ), "hybrid" === ga()) return ya = null, Ga = null, ra.lock(), !0;
          const {
            key: aZ
          } = this.page;
          return this.pendingPageStart = {
            root: ZZ.root,
            key: aZ,
            returning: Ya.notePageEnteredByCursor(aZ),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ZZ) {
          const fZ = this.pendingPageStart;
          if (!fZ) return;
          if (ZZ || fZ.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const QZ = fZ.returning ? Ya.recallStop(fZ.root, fZ.key) : null;
          if (!QZ && fZ.returning && performance.now() - fZ.enteredAtMs < 1e3) return;
          const aZ = null !== QZ && void 0 !== QZ ? QZ : Ya.pickInitial(fZ.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: fZ.enteredAtMs
          });
          aZ && (this.pendingPageStart = null, this.jumpTo((0, iZ.w)(aZ)))
        }
        setLayer(ZZ) {
          this.layerRoot = ZZ.root, this.layerOrder = ZZ.order
        }
        followLayer(ZZ) {
          var fZ;
          if (ZZ.root === this.layerRoot) return;
          null !== (fZ = this.layerRoot) && void 0 !== fZ && fZ.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const QZ = this.layerPoints.get(ZZ.root),
            aZ = QZ && ZZ.order <= this.layerOrder ? QZ : Ya.getLayerStartPoint(ZZ.root);
          this.setLayer(ZZ), this.jumpTo(aZ)
        }
        getHandoff(ZZ) {
          var fZ;
          return {
            point: this.getPoint(),
            element: null !== (fZ = this.interactive) && void 0 !== fZ ? fZ : this.findDraggedSliderNearby(),
            direction: ZZ
          }
        }
        findDraggedSliderNearby() {
          const ZZ = this.draggedSlider;
          if (null === ZZ || void 0 === ZZ || !ZZ.isConnected) return null;
          const fZ = ZZ.getBoundingClientRect(),
            {
              y: QZ
            } = this.getPoint();
          return QZ >= fZ.top - 40 && QZ <= fZ.bottom + 40 ? ZZ : null
        }
        handBackToFocus(ZZ) {
          if (!za()) return !1;
          const fZ = vZ.C.find((fZ => ZZ.wasPressed(fZ)));
          return !!fZ && (QZ = this.getHandoff(fZ), ya = aa(QZ), Ga = null, ra.lock(), IZ.c.handOffHeldInput(), !0);
          var QZ
        }
        getAssistContext() {
          const ZZ = this.interactive;
          if (null === ZZ || void 0 === ZZ || !ZZ.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const fZ = ZZ.getBoundingClientRect();
          if (fZ.width > .4 * window.innerWidth || fZ.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const QZ = (0, CZ.g)().cursorMagnetism && !(0, kG.g)(ZZ) && !ZZ.closest("[data-pad-slider]"),
            aZ = this.magnet && this.magnet !== ZZ && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : fZ;
          return {
            overInteractive: !0,
            magnetTarget: QZ ? {
              x: aZ.left + aZ.width / 2,
              y: aZ.top + aZ.height / 2
            } : null
          }
        }
        updateHit(ZZ) {
          this.lastHitTestMs = performance.now();
          const fZ = this.getPoint(),
            QZ = document.elementFromPoint(fZ.x, fZ.y),
            aZ = QZ && !(0, zZ.m)(QZ) && (ZZ => {
              var fZ;
              const QZ = (0, fa.i)();
              return !(QZ && !QZ.root.contains(ZZ) && !ZZ.closest(".tooltip-container")) || !(null !== (fZ = document.getElementById("root")) && void 0 !== fZ && fZ.contains(ZZ))
            })(QZ) ? QZ : null;
          if (aZ !== this.hit) return (0, iZ.o)(this.hit, aZ, fZ), this.hit = aZ, void this.setInteractive(aZ ? (ZZ => {
            const fZ = ZZ.closest(VG);
            if (fZ) {
              var QZ, aZ;
              const ZZ = null !== (QZ = null === (aZ = fZ.parentElement) || void 0 === aZ ? void 0 : aZ.closest("[data-pad-focusable]")) && void 0 !== QZ ? QZ : fZ;
              return (0, YZ.u)(ZZ) ? {
                element: null,
                magnet: null
              } : {
                element: ZZ,
                magnet: fZ
              }
            }
            const sZ = YG(ZZ);
            return {
              element: sZ,
              magnet: sZ
            }
          })(aZ) : {
            element: null,
            magnet: null
          });
          ZZ && aZ && (0, iZ.o)(aZ, aZ, fZ)
        }
        setInteractive(ZZ) {
          let {
            element: fZ,
            magnet: QZ
          } = ZZ;
          this.interactive = fZ, this.magnet = QZ
        }
        clearHover() {
          this.hit && (0, iZ.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ZZ = this.hit;
          if (!ZZ || (0, iZ.B)(ZZ)) return {
            kind: "ignored"
          };
          const fZ = (0, na.e)(ZZ),
            QZ = ZZ.closest("[data-pad-slider]");
          return fZ && QZ ? {
            kind: "slider",
            slider: QZ,
            adjuster: fZ
          } : ((0, iZ.q)(ZZ, this.getPoint()), {
            kind: "pointer",
            target: ZZ
          })
        }
        applySliderFraction(ZZ) {
          var fZ;
          const QZ = ZZ.slider.getBoundingClientRect(),
            aZ = QZ.height > QZ.width,
            sZ = null === (fZ = ZZ.slider.querySelector("[data-pad-slider-handle]")) || void 0 === fZ ? void 0 : fZ.getBoundingClientRect(),
            GZ = sZ ? aZ ? sZ.height : sZ.width : 0,
            pZ = (aZ ? QZ.height : QZ.width) - GZ;
          if (pZ <= 0) return;
          const yZ = aZ ? QZ.bottom - GZ / 2 - this.state.y : this.state.x - QZ.left - GZ / 2;
          ZZ.adjuster.setFraction(Math.max(0, Math.min(1, yZ / pZ)))
        }
        updateConfirm(ZZ, fZ) {
          ZZ.wasPressed(fZ) && (this.press = ZZ.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const QZ = this.press;
          if (!QZ) return;
          if (ZZ.isHeld(fZ)) return "slider" === QZ.kind && this.applySliderFraction(QZ), void this.updateRepeat();
          this.press = null;
          const aZ = this.repeated;
          if (this.endRepeat(), !ZZ.wasReleased(fZ)) return void this.endPressWithoutClick(QZ);
          const sZ = this.getPoint(),
            GZ = this.hit;
          if ("slider" === QZ.kind && QZ.adjuster.endDrag(), "pointer" === QZ.kind) {
            const ZZ = null !== GZ && void 0 !== GZ ? GZ : QZ.target.isConnected ? QZ.target : null;
            ZZ && (0, iZ.u)(ZZ, sZ);
            const fZ = GZ && QZ.target.isConnected && !aZ ? ((ZZ, fZ) => {
              for (let QZ = ZZ; QZ; QZ = QZ.parentElement)
                if (QZ.contains(fZ)) return QZ;
              return null
            })(QZ.target, GZ) : null;
            fZ && (Ya.noteCursorActivation(fZ), (0, zZ.f)(fZ, new MouseEvent("click", (0, iZ.J)(sZ, 0, 0))), (0, iZ.g)(fZ), (0, iZ.F)(fZ) && (0, iZ.E)(fZ))
          }
        }
        beginRepeat() {
          var ZZ, fZ, QZ;
          const aZ = null !== (ZZ = null === (fZ = this.hit) || void 0 === fZ ? void 0 : fZ.closest("[data-pad-repeat]")) && void 0 !== ZZ ? ZZ : null;
          this.repeatStop = aZ, this.repeatKey = null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.getAttribute("data-pad-repeat")) && void 0 !== QZ ? QZ : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ZZ = this.repeatStop;
          if (!ZZ) return;
          const fZ = this.hit;
          ZZ.isConnected && !(0, YZ.u)(ZZ) && ZZ.getAttribute("data-pad-repeat") === this.repeatKey && fZ && ZZ.contains(fZ) ? ZZ.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ya.noteCursorActivation(ZZ), (0, zZ.f)(ZZ, new MouseEvent("click", (0, iZ.J)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ZZ) {
          "slider" === ZZ.kind && ZZ.adjuster.endDrag(), "pointer" === ZZ.kind && ZZ.target.isConnected && (0, iZ.u)(ZZ.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ZZ, fZ) {
          ZZ.wasPressed(fZ) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ZZ.isHeld(fZ) && (this.secondaryArmed = !1, ZZ.wasReleased(fZ) && this.hit && (0, iZ.l)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ZZ, fZ) {
          const QZ = AZ(ZZ.rightStick, ZZ.dtMs);
          if (0 === QZ.x && 0 === QZ.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + QZ.x,
            y: this.scrollRemainder.y + QZ.y
          };
          const aZ = Math.trunc(this.scrollRemainder.x),
            sZ = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - aZ,
            y: this.scrollRemainder.y - sZ
          };
          const GZ = this.hit;
          if (!GZ) return;
          let pZ = !1;
          if (0 !== sZ) {
            const ZZ = OG(GZ, "y", sZ > 0 ? 1 : -1, fZ);
            ZZ && (ZZ.scrollBy({
              top: sZ,
              behavior: "instant"
            }), pZ = !0)
          }
          if (0 !== aZ) {
            const ZZ = OG(GZ, "x", aZ > 0 ? 1 : -1, fZ);
            ZZ && (ZZ.scrollBy({
              left: aZ,
              behavior: "instant"
            }), pZ = !0)
          }
          pZ && (this.lastHitTestMs = -1 / 0)
        }
        jI() {
          PZ.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      TG = () => {
        const ZZ = (0, SZ.useMemo)((() => new EZ), []),
          fZ = (0, KZ.r)();
        return (0, SZ.useEffect)((() => {
          if (!fZ) return;
          let QZ = 0,
            aZ = {
              of: null,
              atMs: 0,
              list: []
            };
          const sZ = document.getElementsByClassName(ha),
            GZ = ZZ => {
              for (const fZ of [...sZ]) fZ !== ZZ && fZ.classList.remove(ha)
            },
            pZ = () => {
              var fZ;
              QZ = requestAnimationFrame(pZ);
              const sZ = (() => {
                const ZZ = Ya.getFocused();
                if (Ya.isActive() && null !== ZZ && void 0 !== ZZ && ZZ.isConnected) return ZZ;
                const fZ = FG.getHighlighted();
                return null !== fZ && void 0 !== fZ && fZ.isConnected ? fZ : null
              })();
              GZ(sZ), sZ && !sZ.classList.contains(ha) && sZ.classList.add(ha);
              const yZ = null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.closest("[data-pad-reticle-box]")) && void 0 !== fZ ? fZ : sZ;
              ZZ.show(yZ ? ((ZZ, fZ) => {
                let QZ = ZZ.left,
                  aZ = ZZ.top,
                  sZ = ZZ.right,
                  GZ = ZZ.bottom;
                for (const pZ of fZ) {
                  if (!pZ) continue;
                  const ZZ = (0, WZ.i)(pZ);
                  QZ = Math.max(QZ, ZZ.left), aZ = Math.max(aZ, ZZ.top), sZ = Math.min(sZ, ZZ.right), GZ = Math.min(GZ, ZZ.bottom)
                }
                return sZ <= QZ || GZ <= aZ ? null : {
                  left: QZ,
                  top: aZ,
                  width: sZ - QZ,
                  height: GZ - aZ
                }
              })(yZ.getBoundingClientRect(), (ZZ => {
                const fZ = performance.now();
                return (aZ.of !== ZZ || fZ - aZ.atMs > 500) && (aZ = {
                  of: ZZ,
                  atMs: fZ,
                  list: [(0, WZ.e)(ZZ, "y"), (0, WZ.e)(ZZ, "x")]
                }), aZ.list
              })(yZ)) : null)
            };
          return QZ = requestAnimationFrame(pZ), () => {
            cancelAnimationFrame(QZ), GZ(null), ZZ.hide()
          }
        }), [fZ, ZZ]), (0, MZ.jsx)(tZ, {
          placer: ZZ,
          className: "PadFocusRing"
        })
      },
      RG = (ZZ, fZ) => {
        ZZ.style.transform = `translate3d(${fZ.x}px, ${fZ.y}px, 0)`, ZZ.classList.toggle("Visible", fZ.visible), ZZ.classList.toggle("Pressed", fZ.pressed)
      },
      mG = () => {
        const ZZ = (0, SZ.useRef)(null);
        return (0, SZ.useEffect)((() => {
          const fZ = PZ.subscribe((fZ => {
            ZZ.current && RG(ZZ.current, fZ)
          }));
          return ZZ.current && RG(ZZ.current, PZ.get()), fZ
        }), []), (0, MZ.jsx)("div", {
          ref: ZZ,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, MZ.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      lG = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      xG = "PadOverThirdParty",
      wG = new Set(lG.map((ZZ => ZZ.id))),
      jG = () => {
        const ZZ = lG.map((ZZ => {
            let {
              id: fZ,
              find: QZ,
              startSelectors: aZ
            } = ZZ;
            return (0, fa.n)({
              id: fZ,
              kind: "popup",
              getRoot: () => {
                const ZZ = QZ(),
                  fZ = ZZ ? ((ZZ, fZ) => {
                    var QZ;
                    for (const aZ of fZ) {
                      const fZ = ZZ.querySelector(aZ);
                      if (fZ) return fZ
                    }
                    return null !== (QZ = [...ZZ.querySelectorAll("button")].find((ZZ => !ZZ.matches(".fc-cta-consent")))) && void 0 !== QZ ? QZ : null
                  })(ZZ, aZ) : null;
                if (ZZ && fZ && !fZ.hasAttribute("data-pad-default-focus")) {
                  for (const fZ of ZZ.querySelectorAll("[data-pad-default-focus]")) fZ.removeAttribute("data-pad-default-focus");
                  for (const fZ of ZZ.querySelectorAll("[data-pad-hint-bar-avoid]")) fZ.removeAttribute("data-pad-hint-bar-avoid");
                  fZ.setAttribute("data-pad-default-focus", ""), ((ZZ, fZ) => {
                    let QZ = ZZ;
                    for (let aZ = ZZ.parentElement; aZ && fZ.contains(aZ) && !(aZ.getBoundingClientRect().height >= window.innerHeight / 2); aZ = aZ.parentElement) QZ = aZ;
                    return QZ
                  })(fZ, ZZ).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ZZ
              },
              close: null,
              memoryKey: null
            })
          })),
          fZ = document.documentElement,
          QZ = pZ.e.onFrame((() => {
            const ZZ = (0, KZ.h)() ? (0, fa.i)() : null,
              QZ = !!ZZ && (aZ = ZZ.layer, wG.has(aZ.id));
            var aZ;
            fZ.classList.contains(xG) !== QZ && fZ.classList.toggle(xG, QZ)
          }));
        return () => {
          for (const fZ of ZZ) fZ();
          QZ(), fZ.classList.remove(xG)
        }
      };
    var BG = QZ(1902);
    const Zp = "PadLargePointer",
      fp = () => {
        (0, SZ.useEffect)((() => {
          const ZZ = (0, zZ.k)(document.body),
            fZ = Ya.install(),
            QZ = FG.install(),
            aZ = jG();
          return () => {
            ZZ(), fZ(), QZ(), aZ()
          }
        }), []);
        const {
          largePointer: ZZ
        } = (0, CZ.p)(), fZ = (0, LG.w)() && ZZ;
        return (0, SZ.useEffect)((() => {
          if (fZ) return document.documentElement.classList.add(Zp), () => {
            document.documentElement.classList.remove(Zp)
          }
        }), [fZ]), (0, yZ.createPortal)((0, MZ.jsxs)(MZ.Fragment, {
          children: [(0, MZ.jsx)(UG, {}), (0, MZ.jsx)(TG, {}), (0, MZ.jsx)(mG, {})]
        }), (0, BG.f)())
      };
    var Qp = QZ(13416),
      ap = QZ(13441),
      sp = QZ(13428);
    QZ(13477);
    const Gp = (ZZ, fZ) => {
        const [QZ, aZ] = (0, SZ.useState)(!1), [sZ, GZ] = (0, SZ.useState)(null), pZ = (0, SZ.useRef)(null), yZ = (0, SZ.useCallback)((ZZ => {
          pZ.current = ZZ, GZ(ZZ)
        }), []), rZ = (0, SZ.useCallback)((() => {
          aZ(!1), yZ(null)
        }), [yZ]), gZ = (0, SZ.useCallback)((() => {
          aZ(!0)
        }), []), IZ = (0, SZ.useCallback)(((ZZ, fZ) => {
          yZ((0, sp.y)(ZZ, fZ, pZ.current))
        }), [yZ]);
        return (0, SZ.useLayoutEffect)((() => (fZ(QZ), (0, eG.y)(ZZ, QZ), NZ.l.jI(eG.o), () => {
          fZ(!1), (0, eG.y)(ZZ, !1), NZ.l.jI(eG.o)
        })), [QZ, ZZ, fZ]), (0, ps.i)("appManagerUpdated|activeInputDevice", (ZZ => {
          "gamepad" !== ZZ && rZ()
        })), (0, ps.i)("appManagerUpdated|gameState", (ZZ => {
          "inGame" !== ZZ && rZ()
        })), (0, ps.i)("appManagerUpdated|menuStack", (() => {
          (0, fQ.o)() && rZ()
        })), {
          open: QZ,
          picked: sZ,
          pickedRef: pZ,
          show: gZ,
          aim: IZ,
          close: rZ
        }
      },
      pp = ZZ => {
        let {
          className: fZ,
          slotCount: QZ,
          picked: aZ,
          slotLabel: sZ,
          renderSlot: GZ,
          centre: pZ,
          maskedSlot: yZ
        } = ZZ;
        const rZ = Array.from({
          length: QZ
        }, ((ZZ, fZ) => fZ));
        return (0, MZ.jsx)("div", {
          className: eZ()("EmoteWheelOverlay PadRadialWheel", fZ),
          children: (0, MZ.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * sp.p + "rem",
              height: 2 * sp.p + "rem"
            },
            children: [(0, MZ.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${sp.n} ${sp.n}`,
              children: [rZ.map((ZZ => (0, MZ.jsx)("path", {
                d: (0, sp.s)(ZZ, QZ, sp.d, sp.h, sp.l),
                className: eZ()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ZZ === aZ
                }),
                "aria-label": sZ(ZZ),
                "data-replay-mask-text": (null === yZ || void 0 === yZ ? void 0 : yZ(ZZ)) || void 0
              }, ZZ))), (0, MZ.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: sp.d,
                cy: sp.d,
                r: sp.l
              }), (0, MZ.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: sp.d,
                cy: sp.d,
                r: sp.h
              }), null !== aZ && (0, MZ.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, sp.s)(aZ, QZ, sp.d, sp.h, sp.l)
              })]
            }), rZ.map((ZZ => {
              const fZ = (0, sp.v)(ZZ, QZ);
              return (0, MZ.jsx)("div", {
                className: eZ()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ZZ === aZ
                }),
                style: {
                  left: `calc(50% + ${sp.b*Math.cos(fZ)}rem)`,
                  top: `calc(50% + ${sp.b*Math.sin(fZ)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === yZ || void 0 === yZ ? void 0 : yZ(ZZ)) || void 0,
                children: GZ(ZZ)
              }, ZZ)
            })), (0, MZ.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: pZ
            })]
          })
        })
      },
      yp = QG.g.length,
      rp = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = Gp("chat", LQ.r), QZ = (0, qG.r)(), aZ = (0, qG.n)(), GZ = ZZ => void 0 !== aZ[QG.g[ZZ]];
        return (0, ps.i)(LQ.p, (() => {
          fZ.open || (0, Qp.g)() || (0, ap.o)() || "inGame" !== rZ.e.get("gameState") || (0, fQ.o)() || !(0, WQ.e)() || fZ.show()
        })), (0, ps.i)(LQ.h, (ZZ => {
          fZ.open && fZ.aim(ZZ, yp)
        })), (0, ps.i)(LQ.n, (() => {
          var ZZ;
          if (!fZ.open) return;
          const aZ = fZ.pickedRef.current;
          null !== aZ ? QG.i.claim(performance.now()) && (fZ.close(), null === (ZZ = (0, WQ.e)()) || void 0 === ZZ || ZZ.sendLine(QZ[aZ])) : fZ.close()
        })), (0, ps.i)(LQ.l, fZ.close), fZ.open ? (0, MZ.jsx)(pp, {
          className: "QuickChatWheel",
          slotCount: yp,
          picked: fZ.picked,
          slotLabel: ZZ => QZ[ZZ],
          renderSlot: ZZ => QZ[ZZ],
          maskedSlot: GZ,
          centre: null === fZ.picked ? ZZ("controller:quickChatPick") : (0, MZ.jsx)("span", {
            "data-replay-mask-text": GZ(fZ.picked) || void 0,
            children: QZ[fZ.picked]
          })
        }) : null
      },
      Np = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = Gp("actionButton", ap.p), [QZ, aZ] = (0, SZ.useState)([]);
        if ((0, ps.i)(ap.h, (ZZ => {
            fZ.open || (0, Qp.g)() || (0, LQ.d)() || "inGame" !== rZ.e.get("gameState") || (0, fQ.o)() || (aZ(ZZ), fZ.show())
          })), (0, ps.i)(ap.b, (ZZ => {
            fZ.open && fZ.aim(ZZ, QZ.length)
          })), (0, ps.i)(ap.e, (() => {
            if (!fZ.open) return;
            const ZZ = fZ.pickedRef.current;
            fZ.close(), null !== ZZ && NZ.l.jI(ap.k, QZ[ZZ])
          })), (0, ps.i)(ap.c, fZ.close), !fZ.open) return null;
        const GZ = null !== fZ.picked ? QZ[fZ.picked] : null;
        return (0, MZ.jsx)(pp, {
          className: "ActionWheel",
          slotCount: QZ.length,
          picked: fZ.picked,
          slotLabel: fZ => {
            const aZ = QZ[fZ];
            return "reload" === aZ.kind ? ZZ("controller:gameplayReload") : "customButton" === aZ.kind ? aZ.description || aZ.icon : "touchButton" === aZ.kind && "string" === typeof aZ.label ? aZ.label : ""
          },
          renderSlot: ZZ => (0, MZ.jsx)(vs, {
            action: QZ[ZZ]
          }),
          centre: GZ ? (0, MZ.jsx)(vs, {
            action: GZ
          }) : ZZ("controller:actionWheelPick")
        })
      };
    var gp = QZ(116);
    const Ip = () => ((0, SZ.useEffect)((() => {
        var ZZ, fZ;
        const QZ = (0, zZ.k)(document.getElementById("root")),
          aZ = (0, KZ.d)(),
          sZ = (() => {
            const ZZ = [NZ.l.subscribe(Ta.h, (() => {
                xa("blockBreak")
              })), NZ.l.subscribe("damagedByOtherPlayer", (0, Fa.q)((() => {
                xa("damage")
              }))), NZ.l.subscribe("yourAttackHit", (0, Fa.q)((ZZ => {
                let {
                  hitSelf: fZ
                } = ZZ;
                fZ || xa("hit")
              })))],
              fZ = pZ.e.onActivePadChanged((ZZ => {
                ZZ && xa("connect")
              }));
            return () => {
              for (const fZ of ZZ) NZ.l.unsubscribe(fZ);
              fZ()
            }
          })(),
          GZ = (() => {
            const ZZ = new Qs({
              getVisitId: fs.getVisitSessionId,
              peekVisitId: fs.peekVisitSessionId,
              readReportedVisitId: () => {
                const ZZ = Zs.m.getItem(as);
                return "string" === typeof ZZ ? ZZ : null
              },
              writeReportedVisitId: ZZ => {
                Zs.m.setItem(as, ZZ)
              },
              isPadActive: KZ.h,
              getPadFamily: () => {
                var ZZ, fZ;
                return null !== (ZZ = null === (fZ = pZ.e.getActivePad()) || void 0 === fZ ? void 0 : fZ.family) && void 0 !== ZZ ? ZZ : null
              },
              canReport: ja.isBloxdGa4Ready,
              getInputType: Ba.c,
              report: ja.logControllerUsedToGtag
            });
            let fZ = 0,
              QZ = null;
            const aZ = sZ => {
                null === QZ && ("notReady" !== ZZ.check(sZ) || null !== QZ || fZ >= 20 || (fZ++, QZ = setTimeout((() => {
                  QZ = null, aZ(!1)
                }), 3e3)))
              },
              sZ = NZ.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
                aZ(!0)
              })),
              GZ = (0, fs.onVisitStarted)((() => {
                fZ = 0, aZ(!0)
              }));
            return () => {
              NZ.l.unsubscribe(sZ), GZ(), null !== QZ && clearTimeout(QZ)
            }
          })(),
          yZ = pZ.e.onFrame(((ZZ, fZ, QZ) => {
            const aZ = (0, KZ.j)(ZZ, QZ);
            IZ.c.dispatch(ZZ, fZ, aZ)
          }));
        let gZ = null !== (ZZ = null === (fZ = pZ.e.getActivePad()) || void 0 === fZ ? void 0 : fZ.family) && void 0 !== ZZ ? ZZ : null;
        const vZ = pZ.e.onActivePadChanged((ZZ => {
            var fZ, QZ;
            (IZ.c.reset(), (0, KZ.o)(), NZ.l.jI(pZ.c, ZZ), (null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.family) && void 0 !== fZ ? fZ : null) !== gZ) && (gZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.family) && void 0 !== QZ ? QZ : null, NZ.l.jI(CZ.c, (0, CZ.g)()));
            !ZZ && (0, KZ.h)() && (0, KZ.p)(rZ.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          uZ = () => {
            "visible" !== document.visibilityState && IZ.c.clear()
          },
          qZ = () => {
            IZ.c.clear()
          };
        document.addEventListener("visibilitychange", uZ), window.addEventListener("blur", qZ), pZ.e.start(), (0, wa.h)();
        const hZ = null;
        return () => {
          QZ(), aZ(), sZ(), GZ(), yZ(), vZ(), document.removeEventListener("visibilitychange", uZ), window.removeEventListener("blur", qZ), pZ.e.stop(), null === hZ || void 0 === hZ || hZ()
        }
      }), []), (0, MZ.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, MZ.jsx)(cs, {}), (0, MZ.jsx)(Xs, {}), (0, MZ.jsx)(ds, {}), (0, MZ.jsx)(WG, {}), (0, MZ.jsx)(fp, {}), (0, MZ.jsx)(rp, {}), (0, MZ.jsx)(Np, {})]
      })),
      Cp = () => gp.featureFlags.useControllerSupport ? (0, MZ.jsx)(Ip, {}) : null;
    var Kp = QZ(12814),
      vp = QZ(13483);
    const qp = new Set(wa.g),
      zp = ZZ => `${vp.m}${(0,CZ.j)()}/${ZZ}`,
      hp = ZZ => {
        if (!(0, vp.i)(ZZ)) return null;
        const [fZ, QZ] = ZZ.slice(vp.m.length).split("/");
        return (0, Kp.f)(fZ) && qp.has(QZ) ? (0, wa.f)(fZ, QZ) : null
      };
    var op = QZ(13485);
    const np = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
          gameState: QZ,
          isUiHidden: aZ
        } = (0, rZ.p)(["gameState", "isUiHidden"]), {
          hideButtonHints: GZ,
          sneakMode: pZ
        } = (0, CZ.p)(), [yZ, NZ] = (0, SZ.useState)(op.b);
        return (0, ps.i)(ns.r, NZ), fZ && !aZ && "inGame" === QZ && yZ ? (0, MZ.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!GZ && (0, MZ.jsx)(Cs, {
            glyph: (0, gZ.h)("toggle" === pZ ? "sneak" : "sneakToggle")
          }), (0, MZ.jsx)("span", {
            children: ZZ("controller:gameplaySneaking")
          })]
        }) : null
      },
      Jp = 12,
      cp = ZZ => {
        let {
          trigger: fZ,
          className: QZ,
          children: aZ
        } = ZZ;
        const sZ = (0, SZ.useRef)(null);
        return (0, SZ.useEffect)((() => {
          let ZZ = 0;
          const QZ = (0, WZ.e)(fZ, "y"),
            aZ = () => {
              ZZ = requestAnimationFrame(aZ);
              const GZ = sZ.current;
              if (!GZ || null === fZ || void 0 === fZ || !fZ.isConnected) return;
              const {
                left: pZ,
                top: yZ
              } = function(ZZ, fZ, QZ) {
                let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const GZ = ZZ.left + ZZ.width / 2,
                  pZ = Math.max(Jp, QZ.width - Jp - fZ.width),
                  yZ = Math.min(Math.max(GZ - fZ.width / 2, Jp), pZ),
                  rZ = QZ.height - aZ;
                let NZ = 0,
                  gZ = rZ;
                if (sZ) {
                  const ZZ = Math.max(0, sZ.top),
                    aZ = Math.min(rZ, sZ.bottom);
                  aZ - ZZ >= Math.max(QZ.height / 2, fZ.height + 24) && (NZ = ZZ, gZ = aZ)
                }
                const IZ = ZZ.top + ZZ.height / 2 < (NZ + gZ) / 2 ? gZ - Jp - fZ.height : NZ + Jp;
                return {
                  left: yZ,
                  top: Math.max(Jp, IZ)
                }
              }(fZ.getBoundingClientRect(), {
                width: GZ.offsetWidth,
                height: GZ.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(EG)) || 0, null !== QZ && void 0 !== QZ && QZ.isConnected ? QZ.getBoundingClientRect() : null);
              GZ.style.transform = `translate3d(${Math.round(pZ)}px, ${Math.round(yZ)}px, 0)`, GZ.style.visibility = "visible"
            };
          return aZ(), () => {
            cancelAnimationFrame(ZZ)
          }
        }), [fZ]), (0, MZ.jsx)("div", {
          ref: sZ,
          className: QZ,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: aZ
        })
      };
    var bp = QZ(1829),
      Ap = QZ(13491),
      Wp = QZ(1909),
      Sp = QZ(4618),
      Lp = QZ(13498),
      ep = QZ(13502);
    const Mp = {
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
      Xp = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, KZ.r)(), QZ = (0, Ap.c)(), aZ = (0, Ls.i)("_tasks"), GZ = (0, Ls.i)("_availableLeaderboards");
        if (!fZ) return null;
        const pZ = (ZZ => {
          let {
            hasShop: fZ,
            hasTasksOrLeaderboards: QZ,
            canInvite: aZ
          } = ZZ;
          const sZ = [];
          return fZ && sZ.push("shop"), QZ && sZ.push("tasks"), aZ && sZ.push("invite"), sZ.push("leave"), sZ
        })({
          hasShop: QZ,
          hasTasksOrLeaderboards: !(!aZ && !GZ),
          canInvite: (0, Sp.b)()
        });
        return (0, MZ.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: pZ.map((fZ => {
            const {
              icon: QZ,
              labelKey: aZ
            } = Mp[fZ], sZ = "leave" === fZ ? Wp.M : Wp.d;
            return (0, MZ.jsx)(sZ, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ZZ => {
                  switch (ZZ) {
                    case "shop":
                      return NZ.l.jI(ep.m), void QQ.f.openPage(ZQ.s.SHOP);
                    case "tasks":
                      return void QQ.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, Sp.e)();
                    case "leave":
                      (0, Lp.e)()
                  }
                })(fZ)
              },
              children: (0, MZ.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, MZ.jsx)(bp.d, {
                  name: QZ
                }), (0, MZ.jsx)("span", {
                  children: ZZ(aZ)
                })]
              })
            }, fZ)
          }))
        })
      };
    var dp = QZ(2611);
    const Ep = vZ.A,
      tp = ["forward", "backward", "left", "right", "sprint"],
      ip = ZZ => ZZ.ctrlKey || ZZ.altKey || "Alt" === ZZ.key || "ArrowUp" === ZZ.key || "ArrowDown" === ZZ.key || "Tab" === ZZ.code || "/" === ZZ.key || "Slash" === ZZ.code;
    class Hp {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(vZ.U).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ZZ) {
        this.armed = ZZ
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || fZ ? !ZZ.repeat && this.swallowedKeys.delete(ZZ.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ZZ.code),
          continues: !1
        } : "Escape" === ZZ.key || ZZ.repeat && !this.swallowedKeys.has(ZZ.code) ? {
          swallow: !1,
          continues: !1
        } : QZ ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ZZ.code), {
          swallow: !0,
          continues: (0, KZ.e)(ZZ)
        })
      }
      onKeyUp(ZZ) {
        return this.swallowedKeys.delete(ZZ.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const sZ = (0, vZ.t)(ZZ.values, this.previousHeld),
          GZ = null === QZ ? -1 : (0, vZ.n)(QZ),
          pZ = GZ >= 0 && sZ[GZ] && !this.previousHeld[GZ],
          yZ = sZ.some(((ZZ, fZ) => ZZ && !this.previousHeld[fZ] && fZ !== GZ)),
          rZ = Math.hypot(ZZ.leftStick.x, ZZ.leftStick.y) >= Ep,
          NZ = Math.hypot(ZZ.rightStick.x, ZZ.rightStick.y) >= Ep,
          gZ = rZ && !this.leftStickWasPressed || NZ && !this.rightStickWasPressed;
        this.previousHeld = sZ, this.leftStickWasPressed = rZ, this.rightStickWasPressed = NZ;
        let IZ = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, IZ = !0);
        const CZ = !fZ && pZ && !aZ,
          KZ = !CZ && this.armed && !fZ && (yZ || gZ);
        return (CZ || KZ) && (this.consumeNextFrame = !0, this.consumeAfterContinue = KZ, IZ = !0), {
          continues: KZ,
          back: CZ,
          consumeHeld: IZ
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const Pp = new Set([...dp.j, ...dp.C]),
      Up = ZZ => ((ZZ, fZ, QZ) => {
        const aZ = Object.keys(fZ).filter((aZ => !QZ.has(aZ) && fZ[aZ].includes(ZZ)));
        return aZ.length > 0 && aZ.every((ZZ => tp.includes(ZZ)))
      })(ZZ, dp.s, Pp),
      kp = (ZZ, fZ, QZ) => {
        const aZ = new Hp,
          sZ = ZZ => {
            if (!ZZ.isTrusted) return;
            const {
              swallow: QZ,
              continues: sZ
            } = aZ.onKeyDown(ZZ, !(0, KZ.v)(ZZ) || (0, Oa.i)() || (0, fQ.o)(), Up(ZZ.code));
            QZ && (ZZ.stopImmediatePropagation(), ip(ZZ) && ZZ.preventDefault()), sZ && ((0, KZ.p)("keyboardMouse"), fZ())
          },
          GZ = ZZ => {
            ZZ.isTrusted && aZ.onKeyUp(ZZ) && (ZZ.stopImmediatePropagation(), ip(ZZ) && ZZ.preventDefault())
          },
          yZ = () => {
            aZ.forgetKeys()
          };
        window.addEventListener("keydown", sZ, !0), window.addEventListener("keyup", GZ, !0), window.addEventListener("blur", yZ);
        const rZ = pZ.e.onFrame((ZZ => {
            const sZ = IZ.c.getActiveConsumerName(),
              GZ = QZ(),
              pZ = GZ ? (0, gZ.h)("menuBack") : null,
              yZ = null !== sZ && "gameplay" !== sZ,
              {
                continues: rZ,
                back: NZ,
                consumeHeld: vZ
              } = aZ.onPadFrame(ZZ, yZ, pZ, (0, KZ.i)(ZZ));
            if (vZ) {
              const ZZ = (0, CZ.g)().swapSticks ? "right" : "left";
              IZ.c.consumeAllHeld(aZ.consumeLeavesMoveStick() ? ZZ : null)
            }
            NZ ? null === GZ || void 0 === GZ || GZ() : rZ && fZ()
          })),
          NZ = (0, Oa.l)(`pressToContinue:${ZZ}`, (() => aZ.blocksGameplay()));
        return {
          setArmed: ZZ => {
            aZ.setArmed(ZZ)
          },
          dispose: () => {
            window.removeEventListener("keydown", sZ, !0), window.removeEventListener("keyup", GZ, !0), window.removeEventListener("blur", yZ), rZ(), NZ()
          }
        }
      };
    var Vp = QZ(10927),
      Dp = QZ(6848),
      Yp = QZ(5697),
      Op = QZ(12818);
    const Fp = ZZ => {
        let {
          text: fZ
        } = ZZ;
        return (0, MZ.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: fZ
        })
      },
      Tp = ZZ => {
        let {
          label: fZ,
          hint: QZ,
          options: aZ,
          value: GZ,
          onChange: pZ
        } = ZZ;
        const {
          t: yZ
        } = (0, sZ.J)();
        return (0, MZ.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, MZ.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, MZ.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, MZ.jsx)("div", {
                className: "SliderText",
                children: fZ
              }), QZ && (0, MZ.jsx)("div", {
                className: "ControllerSettingsHint",
                children: QZ
              })]
            }), (0, MZ.jsx)(Yp.c, {
              options: aZ.map((ZZ => ({
                label: "label" in ZZ ? ZZ.label : yZ(ZZ.labelKey),
                value: ZZ.value
              }))),
              value: GZ,
              onChange: ZZ => {
                pZ(ZZ.value)
              }
            })]
          })
        })
      },
      Rp = ZZ => {
        let {
          settingKey: fZ,
          label: QZ,
          range: aZ,
          format: sZ
        } = ZZ;
        const GZ = (0, CZ.p)();
        return (0, MZ.jsx)(Vp.g, {
          name: QZ,
          min: aZ.min,
          max: aZ.max,
          step: aZ.step,
          padStep: aZ.step,
          initValue: GZ[fZ],
          format: sZ,
          onChange: ZZ => {
            (0, CZ.n)({
              [fZ]: (0, Op.u)(ZZ, aZ)
            })
          }
        })
      };
    var mp = QZ(13510),
      lp = QZ(13519);
    const xp = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      wp = ZZ => ZZ instanceof DOMException && ("SecurityError" === ZZ.name || "NotAllowedError" === ZZ.name),
      jp = ZZ => {
        const [fZ] = [...ZZ.controllers].sort(((ZZ, fZ) => lp.m[ZZ] - lp.m[fZ]));
        return lp.i[fZ]
      },
      Bp = ZZ => {
        (0, mp.e)().allowPhoneMotion().catch((fZ => {
          ZZ && wp(fZ) ? ZZ() : console.warn("Could not enable the motion sensor", fZ)
        }))
      },
      Zy = ZZ => {
        let {
          status: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, sZ.J)(), [aZ, GZ] = (0, SZ.useState)(null), pZ = `${fZ.controllers.join(",")}|${fZ.phoneMotion}`;
        (0, SZ.useEffect)((() => {
          GZ(null)
        }), [pZ]);
        const yZ = () => {
          (0, mp.e)().connectController().then((ZZ => {
            GZ(ZZ > 0 ? "openFailed" : null)
          })).catch((ZZ => {
            wp(ZZ) ? GZ("needsClick") : console.warn("Could not connect motion controller", ZZ)
          }))
        };
        if (fZ.hidSupported) {
          let ZZ = QZ("controller:settingsGyroConnectHint");
          return "needsClick" === aZ ? ZZ = QZ("controller:settingsGyroConnectNeedsClick") : "openFailed" === aZ ? ZZ = QZ("controller:settingsGyroOpenFailed") : fZ.controllers.length > 0 && (ZZ = QZ("controller:settingsGyroConnected", {
            name: jp(fZ)
          })), (0, MZ.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, MZ.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, MZ.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ZZ
              }), (0, MZ.jsx)(Wp.d, {
                onClick: yZ,
                children: QZ("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === fZ.phoneMotion) return (0, MZ.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, MZ.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === aZ && (0, MZ.jsx)("div", {
              className: "ControllerSettingsHint",
              children: QZ("controller:settingsGyroAllowNeedsTap")
            }), (0, MZ.jsx)(Wp.d, {
              onClick: () => {
                Bp((() => {
                  GZ("needsTap")
                }))
              },
              children: QZ("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const rZ = "denied" === (NZ = fZ.phoneMotion) && (0, gp.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : xp[NZ];
        var NZ;
        return rZ ? (0, MZ.jsx)("div", {
          className: "ControllerSettingsHint",
          children: QZ(rZ)
        }) : null
      },
      fy = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, CZ.p)(), QZ = (0, mp.h)(), aZ = (0, KZ.u)(), GZ = !QZ.hidSupported && QZ.phoneSupported && !QZ.padConnected, pZ = (QZ.hidSupported || QZ.phoneSupported) && !GZ, yZ = (0, gZ.h)("pause");
        return (0, MZ.jsxs)(MZ.Fragment, {
          children: [(0, MZ.jsx)(Fp, {
            text: ZZ("controller:settingsGyro")
          }), GZ && (0, MZ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ZZ("controller:settingsGyroPhoneNeedsController")
          }), !pZ && !GZ && (0, MZ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ZZ(QZ.hidBlocked || QZ.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), pZ && (0, MZ.jsx)(Vp.b, {
            label: ZZ(QZ.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: fZ.gyroAiming,
            onClick: ZZ => {
              var fZ, QZ;
              (0, CZ.n)({
                gyroAiming: ZZ
              });
              const aZ = null === (fZ = null === (QZ = navigator.userActivation) || void 0 === QZ ? void 0 : QZ.isActive) || void 0 === fZ || fZ;
              if (!ZZ || !aZ) return;
              const sZ = (0, mp.e)(),
                GZ = sZ.getStatus();
              GZ.hidSupported ? sZ.connectControllerIfNoneGranted().catch((ZZ => {
                console.warn("Motion controller picker unavailable", ZZ)
              })) : "needsPermission" === GZ.phoneMotion && Bp()
            },
            circleInfoText: ZZ(QZ.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), pZ && QZ.hidSupported && (0, MZ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ZZ("controller:settingsGyroSteamHint")
          }), pZ && fZ.gyroAiming && (0, MZ.jsxs)(MZ.Fragment, {
            children: [(0, MZ.jsx)(Zy, {
              status: QZ
            }), (0, MZ.jsx)(Rp, {
              settingKey: "gyroSensitivity",
              label: ZZ("controller:settingsGyroSensitivity"),
              range: Op.J,
              format: Op.D
            }), (0, MZ.jsx)(Tp, {
              label: ZZ("controller:settingsGyroActivation"),
              hint: "aiming" === fZ.gyroActivation && (0, MZ.jsx)(Dp.b, {
                text: ZZ("controller:settingsGyroAimingHint", {
                  button: Dp.e
                }),
                glyph: (0, gZ.h)("use")
              }),
              options: Op.G,
              value: fZ.gyroActivation,
              onChange: ZZ => {
                (0, CZ.n)({
                  gyroActivation: ZZ
                })
              }
            }), "button" === fZ.gyroActivation && (0, MZ.jsx)(Tp, {
              label: ZZ("controller:settingsGyroButton"),
              hint: ZZ("controller:settingsGyroButtonHint"),
              options: Op.p.filter((ZZ => ZZ !== yZ || ZZ === fZ.gyroButton)).map((ZZ => ({
                label: Is(aZ, ZZ),
                value: ZZ
              }))),
              value: fZ.gyroButton,
              onChange: ZZ => {
                (0, CZ.n)({
                  gyroButton: ZZ
                })
              }
            })]
          })]
        })
      };
    var Qy = QZ(2158);
    const ay = () => {
      const {
        t: ZZ
      } = (0, sZ.J)(), fZ = (0, CZ.p)(), QZ = (0, KZ.u)();
      return (0, MZ.jsxs)(MZ.Fragment, {
        children: [(0, MZ.jsx)(Fp, {
          text: ZZ("controller:settingsAccessibility")
        }), (0, MZ.jsx)(Vp.b, {
          label: ZZ("controller:settingsSwapConfirmBack"),
          checked: (0, gZ.C)(fZ.swapConfirmBack, QZ),
          onClick: ZZ => {
            (0, CZ.n)({
              swapConfirmBack: ZZ === (0, gZ.C)(null, QZ) ? null : ZZ
            }), Qy.k.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ZZ("controller:settingsSwapConfirmBackInfo")
        }), (0, MZ.jsx)(Tp, {
          label: ZZ("controller:settingsButtonRepeat"),
          hint: ZZ("controller:settingsButtonRepeatHint"),
          options: Op.n,
          value: fZ.buttonRepeat,
          onChange: ZZ => {
            (0, CZ.n)({
              buttonRepeat: ZZ
            })
          }
        }), (0, MZ.jsx)(Tp, {
          label: ZZ("controller:settingsTapHoldTime"),
          hint: ZZ("controller:settingsTapHoldTimeHint"),
          options: Op.pb,
          value: fZ.tapHoldTime,
          onChange: ZZ => {
            (0, CZ.n)({
              tapHoldTime: ZZ
            })
          }
        }), (0, MZ.jsx)(Tp, {
          label: ZZ("controller:settingsEmoteButton"),
          hint: ZZ("wheel" === fZ.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: Op.A,
          value: fZ.emoteButton,
          onChange: ZZ => {
            (0, CZ.n)({
              emoteButton: ZZ
            })
          }
        }), (0, MZ.jsx)(Tp, {
          label: ZZ("controller:settingsAttackMode"),
          hint: ZZ("toggle" === fZ.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: Op.l,
          value: fZ.attackMode,
          onChange: ZZ => {
            (0, CZ.n)({
              attackMode: ZZ
            })
          }
        }), (0, MZ.jsx)(Vp.b, {
          label: ZZ("controller:settingsLargePointer"),
          checked: fZ.largePointer,
          onClick: ZZ => {
            (0, CZ.n)({
              largePointer: ZZ
            })
          },
          circleInfoText: ZZ("controller:settingsLargePointerInfo")
        })]
      })
    };
    var sy = QZ(13524);
    const Gy = new class {
        constructor(ZZ) {
          this.router = ZZ, this.current = null
        }
        claim(ZZ, fZ) {
          const QZ = this.current;
          QZ && (this.current = null, QZ.release(), QZ.onTakenOver());
          const aZ = this.router.register({
              ...ZZ,
              name: "capture"
            }),
            sZ = {
              release: aZ,
              onTakenOver: fZ
            };
          return this.current = sZ, () => {
            this.current === sZ && (this.current = null), aZ()
          }
        }
      }(IZ.c),
      py = ZZ => {
        (0, SZ.useEffect)((() => {
          if (!ZZ) return;
          const fZ = ZZ();
          let QZ = !1;
          const aZ = () => {
              QZ || (QZ = !0, fZ.onEnd())
            },
            sZ = Gy.claim({
              isActive: () => !QZ,
              onFrame: ZZ => {
                fZ.onFrame(ZZ, aZ)
              }
            }, aZ),
            GZ = void 0 === fZ.timeoutMs ? void 0 : window.setTimeout(aZ, fZ.timeoutMs),
            pZ = ZZ => {
              "Escape" === ZZ.key && (ZZ.preventDefault(), ZZ.stopPropagation(), aZ())
            };
          return window.addEventListener("keydown", pZ, !0), () => {
            QZ = !0, sZ(), window.clearTimeout(GZ), window.removeEventListener("keydown", pZ, !0)
          }
        }), [ZZ])
      },
      yy = ZZ => {
        let {
          row: fZ,
          capturing: QZ,
          onCapture: aZ,
          holdFillRef: GZ,
          onRebind: pZ,
          swapped: yZ
        } = ZZ;
        const {
          t: rZ
        } = (0, sZ.J)();
        if ("fixed" === fZ.kind) return (0, MZ.jsx)(hG.d, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, MZ.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, MZ.jsx)("div", {
              className: "ControlName",
              children: rZ(fZ.labelKey)
            }), (0, MZ.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, MZ.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, MZ.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, MZ.jsx)(Cs, {
                    glyph: "move" === fZ.stick ? (0, gZ.u)() : (0, gZ.s)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: NZ
        } = fZ, IZ = (0, gZ.h)(NZ), CZ = (0, gZ.l)(NZ), KZ = IZ !== CZ && (0, gZ.b)(NZ, CZ);
        return (0, MZ.jsxs)(hG.d, {
          level: 2,
          surface: "panel",
          className: eZ()("ControlRow PadControlRow", {
            Capturing: QZ
          }),
          children: [(0, MZ.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, MZ.jsx)("div", {
              className: "ControlName",
              children: rZ(Op.h[NZ])
            }), (0, MZ.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!QZ && (0, MZ.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, MZ.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    aZ(NZ)
                  },
                  children: (0, MZ.jsx)(Cs, {
                    glyph: IZ
                  })
                }), KZ && (0, MZ.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: rZ("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    pZ(NZ, CZ)
                  },
                  children: (0, MZ.jsx)(bp.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), QZ && (0, MZ.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, MZ.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, MZ.jsx)("span", {
                    children: rZ("controller:settingsCapturePrompt")
                  }), (0, MZ.jsx)("div", {
                    ref: GZ,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, MZ.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    aZ(null)
                  },
                  children: "\xd7"
                })]
              }), QZ && (0, MZ.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, MZ.jsx)(Dp.b, {
                  text: rZ((0, gZ.b)(NZ, (0, gZ.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Dp.e
                  }),
                  glyph: (0, gZ.h)("menuBack")
                })
              })]
            })]
          }), yZ.map((ZZ => (0, MZ.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, MZ.jsx)(Dp.b, {
              text: rZ("controller:settingsSwapNotice", {
                action: rZ(Op.h[ZZ]),
                button: Dp.e
              }),
              glyph: (0, gZ.h)(ZZ)
            })
          }, ZZ))), QZ && (0, MZ.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${Op.t}ms`
            }
          })]
        })
      },
      ry = [],
      Ny = ZZ => {
        let {
          layoutSetting: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, sZ.J)(), aZ = (0, CZ.p)();
        (0, KZ.u)();
        const GZ = (0, SZ.useRef)(null),
          [pZ, yZ] = (0, SZ.useState)(null),
          rZ = (0, SZ.useCallback)(((ZZ, fZ) => {
            const QZ = (0, CZ.g)().bindings;
            (0, gZ.z)(ZZ, fZ);
            const aZ = (0, gZ.w)(QZ, ZZ);
            yZ(aZ.length > 0 ? {
              action: ZZ,
              swapped: aZ
            } : null)
          }), []),
          [NZ, uZ] = ((ZZ, fZ) => {
            const [QZ, aZ] = (0, SZ.useState)(null), sZ = (0, SZ.useMemo)((() => QZ ? () => {
              const sZ = (0, gZ.h)("menuBack"),
                GZ = new Op.d(sZ, (0, gZ.h)("menuConfirm"), (ZZ => (0, gZ.b)(QZ, ZZ)));
              return {
                onFrame: (aZ, pZ) => {
                  var yZ;
                  const rZ = aZ.frame.timestampMs,
                    NZ = GZ.update({
                      ...aZ,
                      isDown: ZZ => (0, vZ.J)(aZ.frame.values, ZZ)
                    }, rZ);
                  null === (yZ = ZZ.current) || void 0 === yZ || yZ.style.setProperty("width", 100 * GZ.getBindHoldProgress(rZ) + "%"), NZ && ("bind" === NZ.kind ? (IZ.c.consumeButton(NZ.button), fZ(QZ, NZ.button)) : IZ.c.consumeButton(sZ), pZ())
                },
                onEnd: () => {
                  aZ(null)
                },
                timeoutMs: Op.t
              }
            } : null), [QZ, ZZ, fZ]);
            return py(sZ), [QZ, aZ]
          })(GZ, rZ),
          qZ = ZZ => {
            ZZ && yZ(null), uZ(ZZ)
          };
        (0, SZ.useEffect)((() => {
          if (!pZ) return;
          const ZZ = window.setTimeout((() => {
            yZ(null)
          }), Op.lb);
          return () => {
            window.clearTimeout(ZZ)
          }
        }), [pZ]);
        const zZ = !aZ.swapSticks && 0 === Object.keys(aZ.bindings).length;
        return (0, MZ.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, MZ.jsx)("div", {
            className: "SliderText",
            children: QZ("controller:settingsRemap")
          }), (0, MZ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: QZ("controller:settingsRemapHint")
          }), (0, MZ.jsx)(Wp.M, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: zZ,
            onClick: () => {
              qZ(null), yZ(null), (0, gZ.A)()
            },
            children: QZ("controller:settingsResetAll")
          }), fZ, Op.cb.map(((ZZ, fZ) => (0, MZ.jsx)(sy.e, {
            title: QZ(ZZ.titleKey),
            defaultOpen: 0 === fZ,
            children: ZZ.rows.map((ZZ => (0, MZ.jsx)(yy, {
              row: ZZ,
              capturing: "action" === ZZ.kind && ZZ.action === NZ,
              onCapture: qZ,
              holdFillRef: GZ,
              onRebind: rZ,
              swapped: "action" === ZZ.kind && (null === pZ || void 0 === pZ ? void 0 : pZ.action) === ZZ.action ? pZ.swapped : ry
            }, "action" === ZZ.kind ? ZZ.action : ZZ.labelKey)))
          }, ZZ.titleKey)))]
        })
      },
      gy = ZZ => {
        let {
          deadzone: fZ,
          dotRef: QZ,
          labelKey: aZ
        } = ZZ;
        const {
          t: GZ
        } = (0, sZ.J)();
        return (0, MZ.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, MZ.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, MZ.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * fZ + "%",
                height: 100 * fZ + "%"
              }
            }), (0, MZ.jsx)("div", {
              ref: QZ,
              className: "ControllerTesterDot"
            })]
          }), (0, MZ.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: GZ(aZ)
          })]
        })
      },
      Iy = (ZZ, fZ, QZ, aZ) => {
        var sZ;
        ZZ && (ZZ.style.left = 50 + 50 * Math.max(-1, Math.min(1, fZ.x)) + "%", ZZ.style.top = 50 + 50 * Math.max(-1, Math.min(1, fZ.y)) + "%", null === (sZ = ZZ.parentElement) || void 0 === sZ || sZ.classList.toggle("Active", aZ || Math.hypot(fZ.x, fZ.y) > QZ))
      },
      Cy = ZZ => {
        const fZ = {
            deadzone: ZZ.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          QZ = {
            deadzone: ZZ.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ZZ.swapSticks ? {
          left: QZ,
          right: fZ
        } : {
          left: fZ,
          right: QZ
        }
      },
      Ky = () => {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (() => {
          const [ZZ, fZ] = (0, SZ.useState)((() => pZ.e.getActivePad()));
          return (0, ps.i)(pZ.c, (() => {
            fZ(pZ.e.getActivePad())
          })), ZZ
        })(), QZ = Cy((0, CZ.p)()), aZ = (0, SZ.useRef)(null), GZ = (0, SZ.useRef)(null), yZ = (0, SZ.useRef)([]), rZ = (0, SZ.useRef)(null), NZ = (0, SZ.useRef)(null), [KZ, uZ] = (ZZ => {
          const [fZ, QZ] = (0, SZ.useState)(!1), aZ = (0, SZ.useMemo)((() => fZ ? () => {
            const fZ = (0, gZ.h)("menuBack"),
              aZ = new Op.g;
            return {
              onFrame: (QZ, sZ) => {
                var GZ;
                const pZ = aZ.update({
                  pressed: QZ.wasPressed(fZ),
                  held: QZ.isHeld(fZ)
                }, QZ.frame.timestampMs);
                null === (GZ = ZZ.current) || void 0 === GZ || GZ.style.setProperty("width", 100 * pZ + "%"), pZ >= 1 && (IZ.c.consumeButton(fZ), sZ())
              },
              onEnd: () => {
                QZ(!1)
              }
            }
          } : null), [fZ, ZZ]);
          return py(aZ), [fZ, QZ]
        })(GZ);
        (0, SZ.useEffect)((() => {
          const ZZ = ZZ => {
            for (const QZ of vZ.V) {
              const fZ = (0, vZ.n)(QZ),
                aZ = yZ.current[fZ];
              if (!aZ) continue;
              const sZ = ZZ.values[fZ];
              aZ.classList.toggle("Pressed", sZ >= vZ.A), (0, vZ.K)(fZ) && aZ.style.setProperty("--trigger-fill", `${Math.round(100*sZ)}%`)
            }
            const fZ = Cy((0, CZ.g)());
            Iy(rZ.current, ZZ.leftStick, fZ.left.deadzone, ZZ.values[(0, vZ.n)("LS")] >= vZ.A), Iy(NZ.current, ZZ.rightStick, fZ.right.deadzone, ZZ.values[(0, vZ.n)("RS")] >= vZ.A)
          };
          return fZ || ZZ((0, vZ.w)()), pZ.e.onFrame(ZZ)
        }), [fZ]), (0, SZ.useEffect)((() => {
          fZ || uZ(!1)
        }), [fZ, uZ]), (0, SZ.useEffect)((() => {
          var ZZ;
          KZ && (null === (ZZ = aZ.current) || void 0 === ZZ || ZZ.scrollIntoView({
            block: "nearest"
          }))
        }), [KZ]);
        const qZ = Op.Y.find((ZZ => ZZ.value === (null === fZ || void 0 === fZ ? void 0 : fZ.family)));
        return (0, MZ.jsxs)("div", {
          ref: aZ,
          className: eZ()("SettingBox ControllerTester", {
            Testing: KZ
          }),
          children: [(0, MZ.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, MZ.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [fZ && (0, MZ.jsx)("div", {
                children: ZZ("controller:settingsTesterFamily", {
                  family: qZ ? ZZ(qZ.labelKey) : fZ.family
                })
              }), fZ && (0, MZ.jsx)("div", {
                className: "ControllerTesterPadId",
                children: fZ.id
              }), !fZ && (0, MZ.jsx)("div", {
                children: ZZ("controller:settingsTesterNoPad")
              })]
            }), (fZ || KZ) && (0, MZ.jsx)(Wp.d, {
              className: "ControllerTesterToggle",
              onClick: () => {
                uZ(!KZ)
              },
              children: ZZ(KZ ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), fZ && !KZ && (0, MZ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ZZ("controller:settingsTesterHint")
          }), KZ && (0, MZ.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, MZ.jsx)(Dp.b, {
              text: ZZ("controller:settingsTesterTesting", {
                button: Dp.e
              }),
              glyph: (0, gZ.h)("menuBack")
            }), (0, MZ.jsx)("div", {
              ref: GZ,
              className: "ControllerTesterExitFill"
            })]
          }), (0, MZ.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, MZ.jsx)(gy, {
              deadzone: QZ.left.deadzone,
              dotRef: rZ,
              labelKey: QZ.left.labelKey
            }), (0, MZ.jsx)("div", {
              className: "ControllerTesterButtons",
              children: vZ.V.map((ZZ => {
                const QZ = (0, vZ.n)(ZZ);
                return (0, MZ.jsx)(hG.d, {
                  level: 2,
                  ref: ZZ => {
                    yZ.current[QZ] = ZZ
                  },
                  className: (0, vZ.K)(QZ) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, MZ.jsx)(Cs, {
                    glyph: ZZ,
                    family: null === fZ || void 0 === fZ ? void 0 : fZ.family
                  })
                }, ZZ)
              }))
            }), (0, MZ.jsx)(gy, {
              deadzone: QZ.right.deadzone,
              dotRef: NZ,
              labelKey: QZ.right.labelKey
            })]
          })]
        })
      },
      vy = (0, SZ.memo)((function() {
        const {
          t: ZZ
        } = (0, sZ.J)(), fZ = (0, CZ.p)(), [QZ, aZ] = (0, SZ.useState)(!1);
        return (0, SZ.useEffect)((() => {
          if (!QZ) return;
          const ZZ = window.setTimeout((() => {
            aZ(!1)
          }), Op.lb);
          return () => {
            window.clearTimeout(ZZ)
          }
        }), [QZ]), (0, MZ.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, MZ.jsx)(Fp, {
            text: ZZ("controller:settingsLook")
          }), (0, MZ.jsx)(Rp, {
            settingKey: "lookSensitivityX",
            label: ZZ("controller:settingsLookSensitivityX"),
            range: Op.fb,
            format: Op.F
          }), (0, MZ.jsx)(Rp, {
            settingKey: "lookSensitivityY",
            label: ZZ("controller:settingsLookSensitivityY"),
            range: Op.fb,
            format: Op.F
          }), (0, MZ.jsx)(Rp, {
            settingKey: "aimLookSensitivity",
            label: ZZ("controller:settingsAimLookSensitivity"),
            range: Op.i,
            format: Op.F
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsLookCurve"),
            hint: ZZ("controller:settingsLookCurveHint"),
            options: Op.T,
            value: fZ.lookCurve,
            onChange: ZZ => {
              (0, CZ.n)({
                lookCurve: ZZ
              })
            }
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsInvertLookX"),
            checked: fZ.invertLookX,
            onClick: ZZ => {
              (0, CZ.n)({
                invertLookX: ZZ
              })
            }
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsInvertLookY"),
            checked: fZ.invertLookY,
            onClick: ZZ => {
              (0, CZ.n)({
                invertLookY: ZZ
              })
            }
          }), (0, MZ.jsx)(Rp, {
            settingKey: "lookDeadzone",
            label: ZZ("controller:settingsLookDeadzone"),
            range: Op.y,
            format: Op.C
          }), (0, MZ.jsx)(fy, {}), (0, MZ.jsx)(Fp, {
            text: ZZ("controller:settingsMovement")
          }), (0, MZ.jsx)(Rp, {
            settingKey: "moveDeadzone",
            label: ZZ("controller:settingsMoveDeadzone"),
            range: Op.y,
            format: Op.C
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsAutoSprint"),
            checked: fZ.autoSprint,
            onClick: ZZ => {
              (0, CZ.n)({
                autoSprint: ZZ
              })
            },
            circleInfoText: ZZ("controller:settingsAutoSprintInfo")
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsSneak"),
            options: Op.hb,
            value: fZ.sneakMode,
            onChange: ZZ => {
              (0, CZ.n)({
                sneakMode: ZZ
              })
            }
          }), (0, MZ.jsx)(Fp, {
            text: ZZ("controller:settingsButtons")
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsPromptFamily"),
            options: Op.Y,
            value: fZ.promptFamily,
            onChange: ZZ => {
              (0, CZ.n)({
                promptFamily: ZZ
              })
            }
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsHideButtonHints"),
            checked: fZ.hideButtonHints,
            onClick: ZZ => {
              (0, CZ.n)({
                hideButtonHints: ZZ
              })
            }
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsVibration"),
            checked: fZ.vibration,
            onClick: ZZ => {
              (0, CZ.n)({
                vibration: ZZ
              }), ZZ && xa("preview")
            }
          }), (0, MZ.jsx)(Rp, {
            settingKey: "cursorSpeed",
            label: ZZ("controller:settingsCursorSpeed"),
            range: Op.w,
            format: Op.F
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsCursorMagnetism"),
            checked: fZ.cursorMagnetism,
            onClick: ZZ => {
              (0, CZ.n)({
                cursorMagnetism: ZZ
              })
            }
          }), (0, MZ.jsx)(Vp.b, {
            label: ZZ("controller:settingsMenuBackToCategories"),
            checked: fZ.menuBackToCategories,
            onClick: ZZ => {
              (0, CZ.n)({
                menuBackToCategories: ZZ
              })
            }
          }), (0, MZ.jsx)(Ny, {
            layoutSetting: (0, MZ.jsxs)(MZ.Fragment, {
              children: [gZ.d.map((QZ => (0, MZ.jsx)(Vp.b, {
                label: ZZ(Op.P[QZ]),
                checked: (0, gZ.y)(QZ, fZ),
                onClick: ZZ => {
                  aZ(!(0, gZ.G)(QZ, ZZ))
                }
              }, QZ))), QZ && (0, MZ.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ZZ("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, MZ.jsx)(ay, {}), (0, MZ.jsx)(Fp, {
            text: ZZ("controller:settingsAlternatives")
          }), (0, MZ.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ZZ("controller:settingsAlternativesHint")
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsMenuNavigation"),
            hint: ZZ("controller:settingsMenuNavigationHint"),
            options: Op.V,
            value: fZ.menuNavigation,
            onChange: ZZ => {
              (0, CZ.n)({
                menuNavigation: ZZ
              })
            }
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsInventoryNavigation"),
            hint: ZZ("controller:settingsInventoryNavigationHint"),
            options: Op.N,
            value: fZ.inventoryNavigation,
            onChange: ZZ => {
              (0, CZ.n)({
                inventoryNavigation: ZZ
              })
            }
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsQuickChat"),
            hint: ZZ("controller:settingsQuickChatHint"),
            options: Op.ab,
            value: fZ.quickChat,
            onChange: ZZ => {
              (0, CZ.n)({
                quickChat: ZZ
              })
            }
          }), (0, MZ.jsx)(Tp, {
            label: ZZ("controller:settingsLeaderboardButton"),
            hint: ZZ("controller:settingsLeaderboardButtonHint"),
            options: Op.R,
            value: fZ.leaderboardButton,
            onChange: ZZ => {
              (0, CZ.n)({
                leaderboardButton: ZZ
              })
            }
          }), (0, MZ.jsx)(Fp, {
            text: ZZ("controller:settingsTester")
          }), (0, MZ.jsx)(Ky, {})]
        })
      }));
    (0, sZ.e)(aZ);
    for (const oy of (0, GZ.r)()) oy.connected ? pZ.e.handleConnectionEvent(oy) : pZ.e.handleDisconnectionEvent(oy);
    const uy = () => null !== pZ.e.getActivePad(),
      qy = () => wf.getState(),
      zy = () => wf.isSteppingSlots(),
      hy = (ZZ, fZ) => {
        const QZ = Ya.getFocused();
        Ya.isActive() && QZ && ZZ.contains(QZ) && Ya.setFocus(fZ, {
          scroll: !1
        })
      }
  },
  12777: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      e: () => NZ
    });
    var aZ = QZ(1876),
      sZ = QZ(1872);
    const GZ = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      pZ = "28de",
      yZ = new Set(["1205"]),
      rZ = (ZZ, fZ) => {
        const QZ = (0, aZ.b)(ZZ);
        if ((null === QZ || void 0 === QZ ? void 0 : QZ.vendor) === pZ) return yZ.has(QZ.product) ? "steamdeck" : "xbox";
        if (QZ && GZ[QZ.vendor]) return GZ[QZ.vendor];
        if ((0, sZ.b)(ZZ)) return "nintendo";
        const rZ = `${ZZ} ${null!==fZ&&void 0!==fZ?fZ:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(rZ) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(rZ) ? "nintendo" : /steam deck/.test(rZ) ? "steamdeck" : "xbox"
      },
      NZ = ZZ => {
        var fZ;
        return (null === (fZ = (0, aZ.b)(ZZ)) || void 0 === fZ ? void 0 : fZ.vendor) === pZ
      }
  },
  12829: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ,
      g: () => yZ
    });
    var aZ = QZ(12772);
    const sZ = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      GZ = new Set(["capture", "gameplay"]),
      pZ = ["Up", "Down", "Left", "Right"],
      yZ = ZZ => pZ.includes(ZZ),
      rZ = .25;
    const NZ = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(aZ.U).fill(!1), this.previousHeld = new Array(aZ.U).fill(!1), this.consumedButtons = new Array(aZ.U).fill(!1), this.suppressedReleases = new Array(aZ.U).fill(!1), this.wakeOwned = new Array(aZ.U).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, aZ.w)()
      }
      register(ZZ) {
        return this.consumers.has(ZZ.name) && console.warn(`Controller consumer "${ZZ.name}" registered twice; the newer one replaces it.`), this.consumers.set(ZZ.name, ZZ), () => {
          var fZ;
          this.consumers.get(ZZ.name) === ZZ && (this.activeName === ZZ.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (fZ = this.peek) || void 0 === fZ ? void 0 : fZ.over) === ZZ.name && (this.peek = null), this.consumers.delete(ZZ.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ZZ) {
        return this.held[(0, aZ.n)(ZZ)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(aZ.U).fill(!1), this.previousHeld = new Array(aZ.U).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, aZ.w)()
      }
      dispatch(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ZZ, this.previousHeld = this.held, this.held = (0, aZ.t)(ZZ.values, this.previousHeld);
        for (let GZ = 0; GZ < aZ.U; GZ++) this.suppressedReleases[GZ] = !this.held[GZ] && this.consumedButtons[GZ], this.held[GZ] || (this.consumedButtons[GZ] = !1), this.wakeOwned[GZ] && (this.held[GZ] ? (this.consumedButtons[GZ] = !0, this.wakeOwned[GZ] = !1) : ZZ.values[GZ] < aZ.R && (this.wakeOwned[GZ] = !1));
        Math.hypot(ZZ.leftStick.x, ZZ.leftStick.y) < rZ && (this.leftStickConsumed = !1), Math.hypot(ZZ.rightStick.x, ZZ.rightStick.y) < rZ && (this.rightStickConsumed = !1);
        const sZ = this.pickActive();
        if ((null === sZ || void 0 === sZ ? void 0 : sZ.name) !== this.activeName) {
          var pZ, yZ, NZ, gZ, IZ, CZ;
          const ZZ = this.activeName,
            fZ = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            QZ = null !== (pZ = null === sZ || void 0 === sZ || null === (yZ = sZ.peek) || void 0 === yZ ? void 0 : yZ.call(sZ)) && void 0 !== pZ ? pZ : null,
            GZ = null === ZZ && !!QZ && !(null === (NZ = this.consumers.get(QZ.over)) || void 0 === NZ || !NZ.onPeekFrame),
            rZ = QZ && (QZ.over === ZZ || GZ) ? QZ : null,
            KZ = null !== this.peek && this.peek.over === (null === sZ || void 0 === sZ ? void 0 : sZ.name) ? this.peek : null;
          this.deactivateCurrent(null !== rZ, null !== KZ), this.activeName = null !== (gZ = null === sZ || void 0 === sZ ? void 0 : sZ.name) && void 0 !== gZ ? gZ : null, null === ZZ || this.handOffPending || this.consumeAllHeld();
          const vZ = null === (IZ = null !== rZ && void 0 !== rZ ? rZ : KZ) || void 0 === IZ ? void 0 : IZ.stick;
          "left" === vZ && fZ.left ? this.leftStickConsumed = !1 : "right" === vZ && fZ.right && (this.rightStickConsumed = !1), this.peek = rZ, sZ || null === ZZ ? sZ && (null === (CZ = this.idleResume) || void 0 === CZ ? void 0 : CZ.name) === sZ.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ZZ,
            left: fZ.left && this.leftStickConsumed,
            right: fZ.right && this.rightStickConsumed
          }, sZ && (this.idleResume = null);
          for (let sZ = 0; sZ < aZ.U; sZ++) this.previousHeld[sZ] && !this.held[sZ] && (this.suppressedReleases[sZ] = !0)
        }
        var KZ, vZ;
        (this.handOffPending = !1, sZ) && (QZ && !GZ.has(sZ.name) && this.consumeWakePress(sZ), sZ.onFrame(this.buildInput(ZZ, fZ, QZ)), this.peek && (null === (KZ = this.consumers.get(this.peek.over)) || void 0 === KZ || null === (vZ = KZ.onPeekFrame) || void 0 === vZ || vZ.call(KZ, this.buildInput(ZZ, fZ, !1, this.peek.stick))))
      }
      consumeWakePress(ZZ) {
        for (let sZ = 0; sZ < aZ.U; sZ++) {
          var fZ, QZ;
          const GZ = aZ.V[sZ];
          (null !== (fZ = null === (QZ = ZZ.wakePressActs) || void 0 === QZ ? void 0 : QZ.call(ZZ, GZ)) && void 0 !== fZ ? fZ : pZ.includes(GZ)) || (this.held[sZ] ? this.consumedButtons[sZ] = !0 : this.lastFrame.values[sZ] >= aZ.N && (this.wakeOwned[sZ] = !0))
        }
      }
      pickActive() {
        for (const ZZ of sZ) {
          const fZ = this.consumers.get(ZZ);
          if (fZ && fZ.isActive()) return fZ
        }
        return null
      }
      deactivateCurrent() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var QZ, aZ, sZ, GZ;
        this.activeName && (null === (QZ = this.consumers.get(this.activeName)) || void 0 === QZ || null === (aZ = QZ.onDeactivate) || void 0 === aZ || aZ.call(QZ, ZZ));
        this.peek && !fZ && (null === (sZ = this.consumers.get(this.peek.over)) || void 0 === sZ || null === (GZ = sZ.onDeactivate) || void 0 === GZ || GZ.call(sZ, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let sZ = 0; sZ < aZ.U; sZ++) this.held[sZ] && (this.consumedButtons[sZ] = !0);
        const {
          leftStick: fZ,
          rightStick: QZ
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ZZ && (this.leftStickConsumed || Math.hypot(fZ.x, fZ.y) >= rZ), this.rightStickConsumed = "right" !== ZZ && (this.rightStickConsumed || Math.hypot(QZ.x, QZ.y) >= rZ)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ZZ) {
        const fZ = (0, aZ.n)(ZZ);
        this.held[fZ] && (this.consumedButtons[fZ] = !0)
      }
      buildInput(ZZ, fZ, QZ, sZ) {
        const GZ = this.held,
          pZ = this.previousHeld,
          yZ = sZ ? new Array(aZ.U).fill(!0) : [...this.consumedButtons],
          rZ = sZ ? yZ : [...this.suppressedReleases],
          NZ = !this.leftStickConsumed && (!sZ || "left" === sZ),
          gZ = !this.rightStickConsumed && (!sZ || "right" === sZ);
        return {
          frame: ZZ,
          dtMs: fZ,
          isHeld: ZZ => {
            const fZ = (0, aZ.n)(ZZ);
            return GZ[fZ] && !yZ[fZ]
          },
          wasPressed: ZZ => {
            const fZ = (0, aZ.n)(ZZ);
            return GZ[fZ] && !pZ[fZ] && !yZ[fZ]
          },
          wasReleased: ZZ => {
            const fZ = (0, aZ.n)(ZZ);
            return !GZ[fZ] && pZ[fZ] && !rZ[fZ]
          },
          value: fZ => {
            const QZ = (0, aZ.n)(fZ);
            return yZ[QZ] ? 0 : ZZ.values[QZ]
          },
          leftStick: NZ ? ZZ.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: gZ ? ZZ.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: QZ
        }
      }
    }
  },
  12812: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ.e,
      f: () => CZ.f,
      g: () => LZ,
      j: () => eZ,
      n: () => MZ,
      p: () => XZ
    });
    var aZ = QZ(74),
      sZ = QZ(1082),
      GZ = QZ(23),
      pZ = QZ(1900),
      yZ = QZ(34),
      rZ = QZ(12814),
      NZ = QZ(12772),
      gZ = QZ(12804),
      IZ = QZ(12766),
      CZ = QZ(2631),
      KZ = QZ(12818);
    const vZ = {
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
      uZ = "controllerSettings",
      qZ = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      zZ = ["auto", ...rZ.d],
      hZ = ZZ => fZ => "number" === typeof fZ && Number.isFinite(fZ) ? (0, KZ.u)(fZ, ZZ) : void 0,
      oZ = ZZ => "boolean" === typeof ZZ ? ZZ : void 0,
      nZ = ZZ => fZ => (0, sZ.h)(ZZ, fZ) ? fZ : void 0,
      JZ = {
        lookSensitivityX: hZ(KZ.fb),
        lookSensitivityY: hZ(KZ.fb),
        aimLookSensitivity: hZ(KZ.i),
        invertLookX: oZ,
        invertLookY: oZ,
        lookCurve: nZ(NZ.L),
        lookDeadzone: hZ(KZ.y),
        moveDeadzone: hZ(KZ.y),
        swapSticks: oZ,
        autoSprint: oZ,
        sneakMode: nZ(["toggle", "hold"]),
        tapHoldTime: nZ(["short", "medium", "long"]),
        attackMode: nZ(["hold", "toggle"]),
        promptFamily: nZ(zZ),
        hideButtonHints: oZ,
        vibration: oZ,
        cursorSpeed: hZ(KZ.w),
        cursorMagnetism: oZ,
        buttonRepeat: nZ(NZ.r),
        largePointer: oZ,
        menuBackToCategories: oZ,
        swapConfirmBack: oZ,
        menuNavigation: nZ(["hybrid", "focus", "cursor"]),
        inventoryNavigation: nZ(["hybrid", "slot", "cursor"]),
        quickChat: nZ(["wheel", "off"]),
        leaderboardButton: nZ(["shop", "leaderboard"]),
        gyroAiming: oZ,
        gyroSensitivity: hZ(KZ.J),
        gyroActivation: nZ(["always", "aiming", "button"]),
        gyroButton: nZ(NZ.V),
        emoteButton: nZ(["tapHold", "wheel"])
      },
      cZ = [{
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
      bZ = ZZ => {
        const fZ = {};
        if ("object" !== typeof ZZ || null === ZZ) return fZ;
        for (const [QZ, aZ] of Object.entries(ZZ)) Object.prototype.hasOwnProperty.call(gZ.j, QZ) && (0, sZ.h)(NZ.V, aZ) && (fZ[QZ] = aZ);
        return fZ
      },
      AZ = ZZ => {
        const fZ = {};
        for (const QZ of Object.keys(vZ))("bindings" === QZ ? Object.keys(ZZ.bindings).length > 0 : ZZ[QZ] !== vZ[QZ]) && (fZ[QZ] = ZZ[QZ]);
        0 !== Object.keys(fZ).length ? yZ.j.setItem(uZ, fZ) : yZ.j.removeItem(uZ)
      };
    let WZ = (() => {
        const ZZ = yZ.j.getItem(uZ),
          fZ = (ZZ => {
            const fZ = "object" === typeof ZZ && null !== ZZ ? ZZ : {},
              QZ = {
                ...vZ,
                bindings: bZ(fZ.bindings)
              };
            for (const sZ of Object.keys(JZ)) {
              const ZZ = JZ[sZ](fZ[sZ]);
              void 0 !== ZZ && (QZ[sZ] = ZZ)
            }
            const aZ = Object.keys(fZ).filter((ZZ => !!Object.prototype.hasOwnProperty.call(vZ, ZZ) && ("bindings" === ZZ ? "object" !== typeof fZ.bindings || null === fZ.bindings || Object.keys(fZ.bindings).length !== Object.keys(QZ.bindings).length : QZ[ZZ] !== fZ[ZZ])));
            return aZ.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${aZ.join(", ")}`), QZ
          })(ZZ);
        return null !== ZZ && void 0 !== ZZ && AZ(fZ), fZ
      })(),
      SZ = {
        ...WZ,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ZZ = {},
            fZ = new URLSearchParams(window.location.search);
          for (const {
              param: QZ,
              key: aZ
            }
            of cZ) {
            const sZ = JZ[aZ](fZ.get(QZ));
            void 0 !== sZ && (ZZ[aZ] = sZ)
          }
          return ZZ
        })()
      };
    const LZ = () => SZ,
      eZ = () => {
        var ZZ, fZ;
        const QZ = LZ().promptFamily;
        return "auto" !== QZ ? QZ : null !== (ZZ = null === (fZ = IZ.e.getActivePad()) || void 0 === fZ ? void 0 : fZ.family) && void 0 !== ZZ ? ZZ : "xbox"
      },
      MZ = ZZ => {
        const fZ = SZ;
        WZ = {
          ...WZ,
          ...ZZ
        }, AZ(WZ), SZ = {
          ...SZ,
          ...ZZ
        }, (ZZ => {
          GZ.l.jI(CZ.f, SZ), qZ.some((fZ => ZZ[fZ] !== SZ[fZ])) && GZ.l.jI(CZ.e, SZ)
        })(fZ)
      },
      XZ = () => {
        const [ZZ, fZ] = (0, aZ.useState)(SZ);
        return (0, pZ.i)(CZ.f, fZ), ZZ
      }
  },
  13254: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    const aZ = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      sZ = ZZ => aZ.has(ZZ)
  },
  12766: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ.c,
      e: () => uZ
    });
    var aZ = QZ(12772),
      sZ = QZ(12777),
      GZ = QZ(12783),
      pZ = QZ(12786),
      yZ = QZ(1864),
      rZ = QZ(1886),
      NZ = QZ(1872),
      gZ = QZ(12793),
      IZ = QZ(2631);
    const CZ = GZ.g.max,
      KZ = ZZ => {
        const fZ = new Array(aZ.U).fill(0);
        for (let QZ = 0; QZ < aZ.U && QZ < ZZ.buttons.length; QZ++) {
          const sZ = ZZ.buttons[QZ];
          fZ[QZ] = sZ.pressed && !(0, aZ.K)(QZ) ? Math.max(sZ.value, aZ.A) : sZ.value
        }
        return fZ
      },
      vZ = (ZZ, fZ) => {
        var QZ, aZ;
        return {
          x: null !== (QZ = ZZ.axes[fZ]) && void 0 !== QZ ? QZ : 0,
          y: null !== (aZ = ZZ.axes[fZ + 1]) && void 0 !== aZ ? aZ : 0
        }
      };
    const uZ = new class {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pZ.b;
        this.readGamepads = ZZ, this.requireTrustedPads = fZ, this.nativeReader = QZ, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, yZ.e)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ZZ => {
          ZZ.isTrusted && this.trustedIndices.add(ZZ.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ZZ => {
          this.trustedIndices.delete(ZZ.gamepad.index)
        }, this.oC = ZZ => {
          if (this.rafId = 0, !this.running) return;
          const fZ = 0 === this.lastTimestampMs ? 16 : Math.min(100, ZZ - this.lastTimestampMs);
          this.lastTimestampMs = ZZ;
          try {
            this.poll(ZZ, fZ)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.oC))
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
      onFrame(ZZ) {
        return this.frameListeners.add(ZZ), () => {
          this.frameListeners.delete(ZZ)
        }
      }
      onActivePadChanged(ZZ) {
        return this.connectionListeners.add(ZZ), () => {
          this.connectionListeners.delete(ZZ)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ZZ) {
        return this.connectedListeners.add(ZZ), () => {
          this.connectedListeners.delete(ZZ)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ZZ = this.readPads()[this.activeInfo.index],
          fZ = ZZ ? this.readPad(ZZ) : null;
        return fZ && fZ.id === this.activeInfo.id ? ZZ : null
      }
      poll(ZZ, fZ) {
        var QZ, sZ;
        const pZ = this.readPads();
        let yZ = null,
          rZ = !1;
        const NZ = [],
          gZ = Math.max(pZ.length, this.slots.length);
        for (let oZ = 0; oZ < gZ; oZ++) {
          var IZ;
          const fZ = oZ < pZ.length ? pZ[oZ] : null,
            QZ = fZ ? this.readPad(fZ) : null;
          if (!QZ || !QZ.connected || !this.isUsable(QZ)) {
            this.slots[oZ] = null;
            continue
          }
          let sZ = this.slots[oZ];
          sZ && sZ.id === QZ.id || (sZ = {
            id: QZ.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new GZ.e,
            rightRest: new GZ.e
          }, this.slots[oZ] = sZ);
          const gZ = vZ(QZ, 0),
            uZ = vZ(QZ, 2),
            qZ = "standard" === QZ.mapping ? 0 : GZ.l,
            zZ = null === sZ.lastPollMs ? 0 : Math.min(Math.max(0, ZZ - sZ.lastPollMs), GZ.h);
          sZ.lastPollMs = ZZ, sZ.leftInBandMs = Math.hypot(gZ.x, gZ.y) < CZ ? null === sZ.leftInBandMs ? 0 : sZ.leftInBandMs + zZ : null, sZ.rightInBandMs = Math.hypot(uZ.x, uZ.y) < CZ ? null === sZ.rightInBandMs ? 0 : sZ.rightInBandMs + zZ : null, !sZ.leftSettled && null !== sZ.leftInBandMs && sZ.leftInBandMs >= qZ && (sZ.leftSettled = !0), !sZ.rightSettled && null !== sZ.rightInBandMs && sZ.rightInBandMs >= qZ && (sZ.rightSettled = !0), sZ.leftRest.observe(gZ, ZZ), sZ.rightRest.observe(uZ, ZZ);
          const hZ = KZ(QZ),
            nZ = (0, aZ.t)(hZ, sZ.held),
            JZ = sZ.held,
            cZ = nZ.map(((ZZ, fZ) => ZZ && !JZ[fZ]));
          sZ.held = nZ;
          const bZ = {
            pad: QZ,
            slot: sZ,
            values: hZ
          };
          oZ === (null === (IZ = this.activeInfo) || void 0 === IZ ? void 0 : IZ.index) && QZ.id === this.activeInfo.id ? (yZ = bZ, rZ = cZ.includes(!0)) : cZ.includes(!0) && NZ.push({
            polled: bZ,
            rose: cZ
          })
        }
        const uZ = this.slots.some((ZZ => null !== ZZ));
        if (uZ !== this.anyPadConnected) {
          this.anyPadConnected = uZ;
          for (const ZZ of this.connectedListeners) ZZ()
        }
        const qZ = null !== (QZ = null === (sZ = yZ) || void 0 === sZ ? void 0 : sZ.slot.held) && void 0 !== QZ ? QZ : [],
          zZ = rZ ? void 0 : NZ.find((ZZ => {
            let {
              rose: fZ
            } = ZZ;
            return fZ.some(((ZZ, fZ) => ZZ && !qZ[fZ]))
          }));
        if (zZ ? (yZ = zZ.polled, this.setActive(zZ.polled.pad)) : this.activeInfo && !yZ && this.setActive(null), !yZ || !this.activeInfo) return;
        const hZ = ((ZZ, fZ) => {
          let {
            pad: QZ,
            slot: sZ,
            values: GZ
          } = ZZ;
          const pZ = (0, aZ.w)(fZ);
          return pZ.values = GZ, sZ.leftSettled && (pZ.leftStick = sZ.leftRest.apply(vZ(QZ, 0))), sZ.rightSettled && (pZ.rightStick = sZ.rightRest.apply(vZ(QZ, 2))), pZ
        })(yZ, ZZ);
        for (const aZ of this.frameListeners) aZ(hZ, fZ, this.activeInfo)
      }
      readPad(ZZ) {
        const fZ = this.readSnapshot(ZZ);
        return fZ && (0, NZ.f)(fZ) ? (0, gZ.d)(fZ) : fZ
      }
      readSnapshot(ZZ) {
        if (this.nativeReader) try {
          return this.nativeReader(ZZ)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, pZ.d)(ZZ)
      }
      isUsable(ZZ) {
        if ((0, yZ.h)(ZZ.id)) return !1;
        const fZ = !this.requireTrustedPads || this.trustedIndices.has(ZZ.index);
        return (0, yZ.c)(ZZ, this.androidChromium) ? fZ : (this.warnedNonStandardIds.has(ZZ.id) || (this.warnedNonStandardIds.add(ZZ.id), console.warn(`Controller "${ZZ.id}" has no standard button mapping, so it is ignored.`)), fZ && (0, rZ.c)(ZZ), !1)
      }
      setActive(ZZ) {
        this.activeInfo = ZZ ? {
          index: ZZ.index,
          id: ZZ.id,
          family: (0, sZ.b)(ZZ.id, ZZ.vendorName)
        } : null;
        for (const fZ of this.connectionListeners) fZ(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ZZ) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ZZ)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.oC))
      }
    }(pZ.c, !0);
    uZ.listenForConnections()
  },
  13264: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    const aZ = {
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
  13384: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(23),
      sZ = QZ(13375);
    let GZ = !1;
    const pZ = () => GZ,
      yZ = ZZ => {
        ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ.i, GZ))
      }
  },
  13382: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(23),
      sZ = QZ(13375);
    let GZ = null,
      pZ = 0;
    const yZ = () => GZ,
      rZ = ZZ => {
        null === ZZ && null === GZ || (GZ = null === ZZ ? null : {
          id: ++pZ,
          holdMs: ZZ
        }, aZ.l.jI(sZ.j, GZ))
      }
  },
  13392: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      h: () => yZ
    });
    var aZ = QZ(23),
      sZ = QZ(13375);
    let GZ = !1;
    const pZ = () => GZ,
      yZ = ZZ => {
        ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ.n, GZ))
      }
  },
  13485: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ,
      d: () => yZ
    });
    var aZ = QZ(23),
      sZ = QZ(13375);
    let GZ = !1;
    const pZ = () => GZ,
      yZ = ZZ => {
        ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ.r, GZ))
      }
  },
  13313: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    class aZ {
      constructor() {
        this.downAtMs = null
      }
      update(ZZ, fZ, QZ, aZ) {
        if (ZZ) return this.downAtMs = QZ, null;
        if (null === this.downAtMs) return null;
        const sZ = QZ - this.downAtMs >= aZ;
        return fZ ? sZ ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, sZ ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12852: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => IZ,
      f: () => CZ,
      g: () => yZ,
      h: () => oZ,
      k: () => hZ
    });
    var aZ = QZ(34),
      sZ = QZ(12814),
      GZ = QZ(12772);
    const pZ = (() => {
        try {
          return QZ(12854)
        } catch {
          return null
        }
      })(),
      yZ = [...GZ.V, "LeftStick", "RightStick"],
      rZ = new Map,
      NZ = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      gZ = (new Set(Object.values(NZ)), {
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
      IZ = (ZZ, fZ) => {
        var QZ, aZ;
        return null !== (QZ = null === (aZ = gZ[NZ[ZZ]]) || void 0 === aZ ? void 0 : aZ[fZ]) && void 0 !== QZ ? QZ : 1
      },
      CZ = (ZZ, fZ) => {
        const QZ = `./${NZ[ZZ]}/${fZ}.svg`;
        let aZ = rZ.get(QZ);
        return void 0 === aZ && (aZ = pZ ? pZ(QZ) : "", rZ.set(QZ, aZ)), aZ
      },
      KZ = new Set,
      vZ = [],
      uZ = ZZ => {
        if (!KZ.has(ZZ)) {
          KZ.add(ZZ);
          for (const fZ of yZ) {
            const QZ = CZ(ZZ, fZ);
            if (QZ) {
              const ZZ = new Image;
              ZZ.crossOrigin = "anonymous", ZZ.src = QZ, vZ.push(ZZ)
            }
          }
        }
      },
      qZ = "controllerGlyphFamily";
    let zZ = null;
    const hZ = ZZ => {
        ZZ !== zZ && (zZ = ZZ, aZ.j.setItem(qZ, ZZ), uZ(ZZ))
      },
      oZ = () => {
        const ZZ = aZ.j.getItem(qZ);
        (0, sZ.f)(ZZ) && ZZ !== zZ && (zZ = ZZ, uZ(ZZ))
      }
  },
  13510: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => UZ,
      h: () => kZ
    });
    var aZ = QZ(74),
      sZ = QZ(23),
      GZ = QZ(1900),
      pZ = QZ(12800),
      yZ = QZ(12766),
      rZ = QZ(12829),
      NZ = QZ(12812);
    const gZ = {
        x: 0,
        y: 0,
        z: 0
      },
      IZ = Math.PI / 180,
      CZ = ZZ => Math.hypot(ZZ.x, ZZ.y, ZZ.z),
      KZ = (ZZ, fZ) => ({
        x: ZZ.x * fZ,
        y: ZZ.y * fZ,
        z: ZZ.z * fZ
      }),
      vZ = (ZZ, fZ) => ({
        x: ZZ.x + fZ.x,
        y: ZZ.y + fZ.y,
        z: ZZ.z + fZ.z
      }),
      uZ = (ZZ, fZ) => ({
        x: ZZ.x - fZ.x,
        y: ZZ.y - fZ.y,
        z: ZZ.z - fZ.z
      }),
      qZ = ZZ => {
        const fZ = CZ(ZZ);
        return 0 === fZ ? gZ : KZ(ZZ, 1 / fZ)
      },
      zZ = ZZ => ({
        min: {
          ...ZZ
        },
        max: {
          ...ZZ
        }
      }),
      hZ = (ZZ, fZ) => ({
        min: {
          x: Math.min(ZZ.min.x, fZ.x),
          y: Math.min(ZZ.min.y, fZ.y),
          z: Math.min(ZZ.min.z, fZ.z)
        },
        max: {
          x: Math.max(ZZ.max.x, fZ.x),
          y: Math.max(ZZ.max.y, fZ.y),
          z: Math.max(ZZ.max.z, fZ.z)
        }
      }),
      oZ = (ZZ, fZ) => ZZ.max.x - ZZ.min.x <= fZ && ZZ.max.y - ZZ.min.y <= fZ && ZZ.max.z - ZZ.min.z <= fZ;
    class nZ {
      constructor() {
        this.bias = gZ, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = gZ, this.windowSec = 0
      }
      update(ZZ) {
        const fZ = this.gyroRange ? hZ(this.gyroRange, ZZ.gyro) : zZ(ZZ.gyro),
          QZ = ZZ.accel ? this.accelRange ? hZ(this.accelRange, ZZ.accel) : zZ(ZZ.accel) : null;
        if (!oZ(fZ, 1) || QZ && !oZ(QZ, .01)) return void this.restartWindow(ZZ);
        if (this.gyroRange = fZ, this.accelRange = QZ, this.sum = vZ(this.sum, KZ(ZZ.gyro, ZZ.dtSec)), this.windowSec += ZZ.dtSec, this.windowSec < 1) return;
        const aZ = KZ(this.sum, 1 / this.windowSec);
        if (CZ(aZ) > 5) return;
        const sZ = uZ(aZ, this.bias);
        let GZ = 0;
        !this.calibrated || this.windowSec >= 3 ? GZ = 1 : CZ(sZ) <= 1 && (GZ = Math.min(1, ZZ.dtSec / 1)), this.bias = vZ(this.bias, KZ(sZ, GZ)), this.calibrated = this.calibrated || GZ > 0
      }
      correct(ZZ) {
        return uZ(ZZ, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = gZ, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = gZ, this.windowSec = 0
      }
      restartWindow(ZZ) {
        this.gyroRange = zZ(ZZ.gyro), this.accelRange = ZZ.accel ? zZ(ZZ.accel) : null, this.sum = gZ, this.windowSec = 0
      }
    }
    class JZ {
      constructor() {
        this.down = null
      }
      update(ZZ, fZ, QZ) {
        const aZ = qZ(KZ(fZ, -1));
        if (!this.down) return this.down = aZ, aZ;
        const sZ = KZ(ZZ, IZ * QZ),
          GZ = this.down,
          pZ = {
            x: GZ.x - (sZ.y * GZ.z - sZ.z * GZ.y),
            y: GZ.y - (sZ.z * GZ.x - sZ.x * GZ.z),
            z: GZ.z - (sZ.x * GZ.y - sZ.y * GZ.x)
          },
          yZ = 0 === CZ(aZ) ? 0 : Math.min(1, QZ / .25);
        var rZ, NZ;
        return this.down = qZ((NZ = yZ, vZ(rZ = pZ, KZ(uZ(aZ, rZ), NZ)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class cZ {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ZZ, fZ, QZ) {
        const aZ = Math.hypot(ZZ, fZ),
          sZ = Math.max(0, Math.min(1, (aZ - 2) / 2)),
          GZ = {
            yaw: ZZ * (1 - sZ),
            pitch: fZ * (1 - sZ),
            dtSec: QZ
          };
        for (this.entries.push(GZ), this.windowSec += QZ; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let pZ = 0,
          yZ = 0;
        for (const NZ of this.entries) pZ += NZ.yaw * NZ.dtSec, yZ += NZ.pitch * NZ.dtSec;
        const rZ = this.windowSec > 0 ? {
          yaw: pZ / this.windowSec,
          pitch: yZ / this.windowSec
        } : {
          yaw: GZ.yaw,
          pitch: GZ.pitch
        };
        return {
          yaw: ZZ * sZ + rZ.yaw,
          pitch: fZ * sZ + rZ.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class bZ {
      constructor() {
        this.calibrator = new nZ, this.gravity = new JZ, this.smoother = new cZ
      }
      process(ZZ, fZ, QZ) {
        const aZ = Math.max(0, Math.min(.05, fZ));
        this.calibrator.update({
          ...ZZ,
          dtSec: aZ
        });
        const sZ = this.calibrator.correct(ZZ.gyro);
        let GZ = sZ.y;
        "player" === QZ && ZZ.accel && (GZ = ((ZZ, fZ) => {
          const QZ = ZZ.y * fZ.y + ZZ.z * fZ.z;
          return -Math.sign(QZ) * Math.min(1.41 * Math.abs(QZ), Math.hypot(ZZ.y, ZZ.z))
        })(sZ, this.gravity.update(sZ, ZZ.accel, aZ)));
        const pZ = this.smoother.apply(GZ, sZ.x, aZ),
          yZ = ((ZZ, fZ) => {
            const QZ = Math.hypot(ZZ, fZ);
            if (QZ >= 1) return {
              yaw: ZZ,
              pitch: fZ
            };
            const aZ = QZ / 1;
            return {
              yaw: ZZ * aZ,
              pitch: fZ * aZ
            }
          })(pZ.yaw, pZ.pitch);
        return {
          yawDeg: yZ.yaw * aZ,
          pitchDeg: yZ.pitch * aZ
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
    const AZ = (ZZ, fZ) => {
      var QZ, aZ, sZ;
      const GZ = fZ * IZ,
        pZ = null !== (QZ = ZZ.beta) && void 0 !== QZ ? QZ : 0,
        yZ = null !== (aZ = ZZ.gamma) && void 0 !== aZ ? aZ : 0;
      return {
        x: pZ * Math.cos(GZ) - yZ * Math.sin(GZ),
        y: pZ * Math.sin(GZ) + yZ * Math.cos(GZ),
        z: null !== (sZ = ZZ.alpha) && void 0 !== sZ ? sZ : 0
      }
    };
    var WZ = QZ(13519);
    class SZ {
      constructor(ZZ, fZ, QZ) {
        this.hid = ZZ, this.sink = fZ, this.onControllersChanged = QZ, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ZZ => {
          this.openController(ZZ.device).catch((ZZ => {
            console.warn("Could not open motion controller", ZZ)
          }))
        }, this.onDisconnect = ZZ => {
          this.opening.has(ZZ.device) && this.disconnectedWhileOpening.add(ZZ.device);
          const fZ = this.controllers.get(ZZ.device);
          fZ && (this.forget(fZ), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ZZ = await this.hid.getDevices();
        for (const fZ of ZZ) await this.openController(fZ).catch((ZZ => {
          console.warn("Could not open motion controller", ZZ)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ZZ of [...this.controllers.values()]) this.forget(ZZ);
        this.onControllersChanged()
      }
      async request() {
        const ZZ = await this.hid.requestDevice({
          filters: WZ.h
        });
        let fZ = 0;
        for (const QZ of ZZ) await this.openController(QZ).catch((ZZ => {
          console.warn("Could not open motion controller", ZZ), fZ++
        }));
        return fZ
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ZZ => null !== (0, WZ.d)(ZZ.vendorId, ZZ.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ZZ => ZZ.kind))
      }
      forget(ZZ) {
        ZZ.device.removeEventListener("inputreport", ZZ.onReport), this.controllers.get(ZZ.device) === ZZ && this.controllers.delete(ZZ.device)
      }
      async openController(ZZ) {
        const fZ = (0, WZ.d)(ZZ.vendorId, ZZ.productId);
        if (!fZ || !this.running || this.controllers.has(ZZ) || this.opening.has(ZZ)) return;
        this.opening.add(ZZ);
        let QZ = !1;
        try {
          ZZ.opened || await ZZ.open()
        } finally {
          this.opening.delete(ZZ), QZ = this.disconnectedWhileOpening.delete(ZZ)
        }
        if (QZ) return void ZZ.close().catch((ZZ => {
          console.debug("Could not close an unplugged motion controller", ZZ)
        }));
        if (!this.running) return;
        const aZ = {
          device: ZZ,
          kind: fZ,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ZZ => {
            this.onReport(aZ, ZZ)
          }
        };
        this.controllers.set(ZZ, aZ), ZZ.addEventListener("inputreport", aZ.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(aZ)
        } catch (sZ) {
          console.warn(`Could not turn on motion for ${fZ}`, sZ), this.controllers.get(ZZ) === aZ && (this.forget(aZ), this.onControllersChanged())
        }
      }
      async enableMotion(ZZ) {
        let {
          device: fZ,
          kind: QZ
        } = ZZ;
        if ((0, WZ.g)(QZ))
          for (const aZ of WZ.s[QZ]) await fZ.receiveFeatureReport(aZ).catch((ZZ => {
            console.debug(`Motion controller feature report ${aZ} unavailable`, ZZ)
          }));
        else
          for (let aZ = 0; aZ < 2; aZ++)
            for (const {
                subcommand: ZZ,
                args: QZ
              }
              of WZ.w) await fZ.sendReport(WZ.A, (0, WZ.c)(this.switchPacketCounter++, ZZ, QZ)), await new Promise((ZZ => {
              setTimeout(ZZ, 60)
            }))
      }
      onReport(ZZ, fZ) {
        const QZ = (0, WZ.n)(ZZ.kind, fZ.reportId, fZ.data, ZZ.device.productId);
        if (!QZ) return;
        const aZ = null === ZZ.lastEventMs ? 0 : (fZ.timeStamp - ZZ.lastEventMs) / 1e3;
        ZZ.lastEventMs = fZ.timeStamp;
        let sZ = QZ.dtSec;
        if (null !== sZ && aZ > 0 && (sZ = Math.max(.001, Math.min(.017, aZ / QZ.readings.length))), null === sZ && null !== QZ.sensorClock && (0, WZ.g)(ZZ.kind)) {
          const fZ = (0, WZ.p)(ZZ.kind, ZZ.lastClock, QZ.sensorClock);
          ZZ.lastClock = QZ.sensorClock, sZ = 0 === fZ ? null : fZ
        }
        if (ZZ.lastReadingMs = fZ.timeStamp, this.isPreferred(ZZ, fZ.timeStamp))
          for (const pZ of QZ.readings) {
            var GZ;
            this.sink(pZ, null !== (GZ = sZ) && void 0 !== GZ ? GZ : aZ, `hid${ZZ.openedOrder}`)
          }
      }
      isPreferred(ZZ, fZ) {
        const QZ = ZZ => 1e6 * WZ.m[ZZ.kind] + ZZ.openedOrder;
        for (const aZ of this.controllers.values())
          if (aZ !== ZZ && fZ - aZ.lastReadingMs < 500 && QZ(aZ) < QZ(ZZ)) return !1;
        return !0
      }
    }
    var LZ = QZ(116);
    const eZ = () => DeviceMotionEvent,
      MZ = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, LZ.isMobile)(),
      XZ = () => {
        var ZZ;
        const fZ = null === (ZZ = window.screen.orientation) || void 0 === ZZ ? void 0 : ZZ.angle;
        return "number" === typeof fZ ? fZ : "number" === typeof window.orientation ? window.orientation : 0
      };
    class dZ {
      constructor(ZZ, fZ) {
        this.sink = ZZ, this.onStateChanged = fZ, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ZZ => {
            console.warn("Could not enable the motion sensor", ZZ)
          }))
        }, this.onMotion = ZZ => {
          const fZ = ZZ.rotationRate;
          if (!fZ || null === fZ.alpha && null === fZ.beta && null === fZ.gamma) return;
          const QZ = null === this.lastEventMs ? 0 : (ZZ.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ZZ.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: AZ(fZ, XZ()),
            accel: null
          }, QZ, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof eZ().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ZZ = eZ().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ZZ) return void this.listen();
        let fZ;
        this.disarmGestureRequest();
        try {
          fZ = await ZZ.call(DeviceMotionEvent)
        } catch (QZ) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), QZ
        }
        this.wanted && ("granted" === fZ ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(ZZ) {
        this.state !== ZZ && (this.state = ZZ, this.onStateChanged())
      }
    }
    const EZ = "controllerGyroStatusChanged",
      tZ = {
        Xk: 0,
        Vk: 0
      },
      iZ = ZZ => {
        var fZ, QZ;
        return "undefined" === typeof document || (null === (fZ = null === (QZ = document.featurePolicy) || void 0 === QZ ? void 0 : QZ.allowsFeature(ZZ)) || void 0 === fZ || fZ)
      };
    class HZ {
      constructor() {
        this.processor = new bZ, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ZZ => {
          const fZ = ZZ.gyroAiming && yZ.e.hasConnectedPad();
          var QZ, aZ;
          fZ !== this.phoneRunning && (this.phoneRunning = fZ, fZ ? null === (QZ = this.phone) || void 0 === QZ || QZ.start() : null === (aZ = this.phone) || void 0 === aZ || aZ.stop());
          if (ZZ.gyroAiming !== this.running) {
            var sZ, GZ;
            if (this.running = ZZ.gyroAiming, this.running) null === (sZ = this.hid) || void 0 === sZ || sZ.start().catch((ZZ => {
              console.warn("Could not open motion controllers", ZZ)
            }));
            else null === (GZ = this.hid) || void 0 === GZ || GZ.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          sZ.l.jI(EZ, this.getStatus())
        };
        const ZZ = (() => {
            var ZZ;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ZZ = navigator.hid) && void 0 !== ZZ ? ZZ : null
          })(),
          fZ = iZ("hid");
        this.hidBlocked = null !== ZZ && !fZ, this.hid = ZZ && fZ ? new SZ(ZZ, ((ZZ, fZ, QZ) => {
          this.lastHidReadingMs = performance.now(), this.feed(ZZ, fZ, "player", QZ)
        }), this.publishStatus) : null;
        const QZ = iZ("accelerometer") && iZ("gyroscope");
        this.phoneBlocked = MZ() && !QZ, this.phone = MZ() && QZ ? new dZ(((ZZ, fZ, QZ) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ZZ, fZ, "local", QZ)
        }), this.publishStatus) : null, sZ.l.subscribe(NZ.f, this.syncWithSettings), yZ.e.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, NZ.g)()), this.publishStatus()
        })), this.syncWithSettings((0, NZ.g)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ZZ, fZ, QZ, aZ;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ZZ = null === (fZ = this.hid) || void 0 === fZ ? void 0 : fZ.getConnectedKinds()) && void 0 !== ZZ ? ZZ : [],
          phoneMotion: null !== (QZ = null === (aZ = this.phone) || void 0 === aZ ? void 0 : aZ.getState()) && void 0 !== QZ ? QZ : "off",
          padConnected: yZ.e.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ZZ;
        await (null === (ZZ = this.phone) || void 0 === ZZ ? void 0 : ZZ.requestPermission())
      }
      drainLookDelta() {
        const ZZ = performance.now();
        ZZ - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ZZ;
        const fZ = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const QZ = (0, NZ.g)();
        return QZ.gyroAiming && (ZZ => {
          let {
            activation: fZ,
            isHeld: QZ,
            useButton: aZ,
            gyroButton: sZ
          } = ZZ;
          return "always" === fZ || QZ("aiming" === fZ ? aZ : sZ)
        })({
          activation: QZ.gyroActivation,
          isHeld: ZZ => rZ.c.isButtonHeld(ZZ),
          useButton: (0, pZ.h)("use"),
          gyroButton: QZ.gyroButton
        }) ? ((ZZ, fZ) => ({
          Xk: -ZZ.yawDeg * fZ * IZ,
          Vk: -ZZ.pitchDeg * fZ * IZ
        }))(fZ, QZ.gyroSensitivity) : tZ
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ZZ, fZ) {
        this.feed(ZZ, fZ, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ZZ, fZ, QZ, aZ) {
        this.source !== aZ && (this.processor.reset(), this.source = aZ);
        const sZ = this.processor.process(ZZ, fZ, QZ);
        this.pendingYawDeg += sZ.yawDeg, this.pendingPitchDeg += sZ.pitchDeg
      }
    }
    let PZ = null;
    const UZ = () => (PZ || (PZ = new HZ), PZ),
      kZ = () => {
        const [ZZ, fZ] = (0, aZ.useState)((() => UZ().getStatus()));
        return (0, GZ.i)(EZ, fZ), (0, aZ.useEffect)((() => {
          fZ(UZ().getStatus())
        }), []), ZZ
      }
  },
  13519: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => oZ,
      c: () => JZ,
      d: () => rZ,
      g: () => aZ,
      h: () => yZ,
      i: () => NZ,
      m: () => gZ,
      n: () => hZ,
      p: () => qZ,
      s: () => bZ,
      w: () => cZ
    });
    const aZ = ZZ => "dualShock4" === ZZ || "dualSense" === ZZ,
      sZ = 1356,
      GZ = 1406,
      pZ = [{
        vendorId: sZ,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: sZ,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: sZ,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: sZ,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: sZ,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: GZ,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: GZ,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: GZ,
        productId: 8199,
        kind: "joyConRight"
      }],
      yZ = pZ.map((ZZ => {
        let {
          vendorId: fZ,
          productId: QZ
        } = ZZ;
        return {
          vendorId: fZ,
          productId: QZ
        }
      })),
      rZ = (ZZ, fZ) => {
        var QZ, aZ;
        return null !== (QZ = null === (aZ = pZ.find((QZ => QZ.vendorId === ZZ && QZ.productId === fZ))) || void 0 === aZ ? void 0 : aZ.kind) && void 0 !== QZ ? QZ : null
      },
      NZ = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      gZ = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      IZ = 2e3 / 32767,
      CZ = 1 / 8192,
      KZ = 936 / 13371,
      vZ = (ZZ, fZ, QZ) => ({
        x: ZZ.getInt16(fZ, !0) * QZ,
        y: ZZ.getInt16(fZ + 2, !0) * QZ,
        z: ZZ.getInt16(fZ + 4, !0) * QZ
      }),
      uZ = ZZ => 0 === ZZ.x && 0 === ZZ.y && 0 === ZZ.z,
      qZ = (ZZ, fZ, QZ) => null === fZ ? null : "dualShock4" === ZZ ? 16 * (QZ - fZ & 65535) / 3 / 1e6 : (QZ - fZ >>> 0) / 3 / 1e6,
      zZ = (ZZ, fZ) => "joyConRight" === fZ ? {
        x: ZZ.y,
        y: -ZZ.z,
        z: -ZZ.x
      } : {
        x: -ZZ.y,
        y: ZZ.z,
        z: -ZZ.x
      },
      hZ = (ZZ, fZ, QZ, sZ) => aZ(ZZ) ? ((ZZ, fZ, QZ, aZ) => {
        const sZ = ((ZZ, fZ, QZ) => "dualShock4" === ZZ ? 1 === fZ && QZ >= 63 ? 0 : 17 === fZ && QZ >= 65 ? 2 : null : 1 === fZ && QZ >= 62 ? 0 : 49 === fZ && QZ >= 63 ? 1 : null)(ZZ, fZ, QZ.byteLength);
        if (null === sZ) return null;
        if (2976 === aZ && 1 === fZ && 0 !== (4 & QZ.getUint8(30))) return null;
        const GZ = sZ + ("dualShock4" === ZZ ? 12 : 15),
          pZ = vZ(QZ, GZ, IZ),
          yZ = vZ(QZ, GZ + 6, CZ);
        return uZ(pZ) && uZ(yZ) ? null : {
          readings: [{
            gyro: pZ,
            accel: yZ
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ZZ ? QZ.getUint16(sZ + 9, !0) : QZ.getUint32(sZ + 27, !0)
        }
      })(ZZ, fZ, QZ, sZ) : ((ZZ, fZ, QZ) => {
        if (48 !== fZ && 49 !== fZ || QZ.byteLength < 48) return null;
        const aZ = [];
        for (let sZ = 0; sZ < 3; sZ++) {
          const fZ = vZ(QZ, 12 + 12 * sZ, 244e-6),
            GZ = vZ(QZ, 18 + 12 * sZ, KZ);
          if (uZ(GZ) && uZ(fZ)) return null;
          aZ.push({
            gyro: zZ(GZ, ZZ),
            accel: zZ(fZ, ZZ)
          })
        }
        return {
          readings: aZ,
          dtSec: .005,
          sensorClock: null
        }
      })(ZZ, fZ, QZ),
      oZ = 1,
      nZ = [0, 1, 64, 64, 0, 1, 64, 64],
      JZ = (ZZ, fZ, QZ) => new Uint8Array([15 & ZZ, ...nZ, fZ, ...QZ]),
      cZ = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      bZ = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12838: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => HZ,
      d: () => OZ,
      e: () => cZ,
      h: () => KZ.k,
      i: () => kZ,
      j: () => UZ,
      m: () => bZ,
      o: () => VZ,
      p: () => KZ.r,
      r: () => KZ.w,
      u: () => FZ,
      v: () => KZ.y,
      z: () => dZ
    });
    var aZ = QZ(74),
      sZ = QZ(20),
      GZ = QZ(23),
      pZ = QZ(1900),
      yZ = QZ(1608),
      rZ = QZ(12812),
      NZ = QZ(12845),
      gZ = QZ(12777),
      IZ = QZ(12766),
      CZ = QZ(12852),
      KZ = QZ(1845),
      vZ = QZ(12772),
      uZ = QZ(13254),
      qZ = QZ(7253),
      zZ = QZ(774);
    class hZ {
      constructor(ZZ) {
        this.deps = ZZ, this.pads = new Map
      }
      observe(ZZ, fZ, QZ) {
        if (!this.deps.touchOnly) return;
        const aZ = this.pads.get(fZ.id);
        "proven" !== aZ && QZ ? (this.pads.set(fZ.id, "proven"), void 0 !== aZ && this.deps.onReleased(fZ, ZZ, ZZ.timestampMs - aZ)) : void 0 === aZ && (this.pads.set(fZ.id, ZZ.timestampMs), this.deps.onHeld(fZ, ZZ)), this.deps.setMayHide("proven" === this.pads.get(fZ.id))
      }
    }
    const oZ = ZZ => ZZ.values.flatMap(((ZZ, fZ) => ZZ >= vZ.N ? [String(fZ)] : [])).join(",") || "none",
      nZ = (ZZ, fZ, aZ, sZ, GZ) => {
        const pZ = (0, KZ.g)(),
          yZ = document.visibilityState,
          rZ = document.hasFocus(),
          NZ = "held" === ZZ ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => QZ(6186))), Promise.resolve().then((() => QZ(1621))), Promise.resolve().then((() => QZ(826)))]).then((QZ => {
          let [{
            logControllerHudHoldToGtag: gZ
          }, {
            logClientLineFromEveryPage: IZ
          }, {
            siteUsed: CZ
          }] = QZ;
          gZ(ZZ, fZ.family, null === GZ ? void 0 : Math.round(GZ / 1e3)), IZ(NZ, JZ(fZ, aZ, sZ, GZ, pZ, yZ, rZ, CZ))
        }), (() => {}))
      },
      JZ = (ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) => {
        var rZ;
        const NZ = {
          pad_id: ZZ.id.slice(0, 120),
          pad_family: ZZ.family,
          pad_mapping: null !== (rZ = null === QZ || void 0 === QZ ? void 0 : QZ.mapping) && void 0 !== rZ ? rZ : "unread",
          pad_axes: QZ ? String(QZ.axes.length) : "unread",
          pad_buttons: QZ ? String(QZ.buttons.length) : "unread",
          pressed: oZ(fZ),
          ms_since_touch: null === sZ ? "none" : String(Math.round(fZ.timestampMs - sZ)),
          visibility: GZ,
          focused: String(pZ),
          site: yZ
        };
        return null !== aZ && (NZ.held_ms = String(Math.round(aZ))), NZ
      };
    const cZ = ZZ => !ZZ.repeat && !(0, uZ.d)(ZZ.key),
      bZ = "PadHidesCursor";
    let AZ = !1;
    const WZ = ZZ => {
        ZZ !== AZ && (AZ = ZZ, document.documentElement.classList.toggle(bZ, ZZ))
      },
      SZ = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ZZ) {
          let fZ = !1,
            QZ = !1;
          ZZ.values.forEach(((ZZ, aZ) => {
            const sZ = ZZ >= (this.buttonsDown[aZ] ? vZ.R : vZ.N);
            sZ && !this.buttonsDown[aZ] && (fZ = !0, QZ = !0), this.buttonsDown[aZ] = sZ
          }));
          return [ZZ.leftStick, ZZ.rightStick].forEach(((ZZ, aZ) => {
            const sZ = this.stickAnchors[aZ];
            Math.hypot(ZZ.x, ZZ.y) < (sZ ? vZ.R : .3) ? this.stickAnchors[aZ] = null : (!sZ || Math.hypot(ZZ.x - sZ.x, ZZ.y - sZ.y) >= .3) && (this.stickAnchors[aZ] = {
              x: ZZ.x,
              y: ZZ.y
            }, fZ = !0, QZ ||= !sZ)
          })), fZ && (this.lastActivityMs = ZZ.timestampMs), this.onlyMovedOn = fZ && !QZ, fZ
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ZZ) {
          return !(ZZ - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ZZ => ZZ)) || this.stickAnchors.some((ZZ => null !== ZZ)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ZZ => null !== ZZ))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      LZ = (eZ = () => IZ.e.getActiveGamepad(), new hZ({
        touchOnly: "touchOnly" === (0, zZ.c)(),
        setMayHide: KZ.v,
        onHeld: (ZZ, fZ) => {
          nZ("held", ZZ, fZ, eZ(), null)
        },
        onReleased: (ZZ, fZ, QZ) => {
          nZ("released", ZZ, fZ, eZ(), QZ)
        }
      }));
    var eZ;
    let MZ = null,
      XZ = !1;
    const dZ = () => XZ;
    let EZ = null,
      tZ = !1,
      iZ = null;
    const HZ = () => iZ;
    let PZ = !1;
    const UZ = (ZZ, fZ) => {
        if (!SZ.observe(ZZ)) return !1;
        if (LZ.observe(ZZ, fZ, SZ.isStickOffRest()), PZ && SZ.wasOnlyMoveOn() && !(0, KZ.k)()) return !1;
        PZ = !1, XZ = !1;
        const QZ = !(0, KZ.k)();
        return QZ && (MZ = ZZ, iZ = !AZ && tZ && EZ ? {
          ...EZ
        } : null), tZ = !1, (0, KZ.r)("gamepad"), WZ(!0), (0, CZ.k)((0, rZ.j)()), QZ
      },
      kZ = ZZ => !(0, KZ.k)() || ZZ === MZ,
      VZ = () => {
        SZ.reset()
      },
      DZ = () => {
        const ZZ = sZ.e.get("activeInputDevice"),
          fZ = "gamepad" === ZZ ? IZ.e.getActivePad() : null;
        return {
          device: ZZ,
          inGame: (0, yZ.v)(),
          padMovesMouse: null !== fZ && (0, gZ.e)(fZ.id)
        }
      },
      YZ = ZZ => {
        document.pointerLockElement ? EZ = null : (EZ ??= {
          x: 0,
          y: 0
        }, EZ.x = ZZ.clientX, EZ.y = ZZ.clientY)
      },
      OZ = () => {
        const ZZ = new qZ.d,
          fZ = fZ => {
            ZZ.reset(), PZ = !1, (0, KZ.r)(fZ)
          },
          QZ = ZZ => {
            if (ZZ.isTrusted) {
              if (ZZ instanceof KeyboardEvent) {
                if ((0, KZ.o)(ZZ), !cZ(ZZ)) return;
                XZ = !0
              }
              if (ZZ instanceof PointerEvent && "touch" === ZZ.pointerType) return EZ = null, void fZ("touch");
              ZZ instanceof PointerEvent && (YZ(ZZ), tZ = !0), ("pointerdown" !== ZZ.type || (ZZ => {
                let {
                  device: fZ,
                  inGame: QZ,
                  padMovesMouse: aZ
                } = ZZ;
                return !("gamepad" === fZ && aZ && QZ)
              })(DZ())) && fZ("keyboardMouse")
            }
          },
          aZ = ZZ => {
            ZZ.isTrusted && (EZ = null, fZ("touch"))
          },
          pZ = ZZ => {
            ZZ.isTrusted && "touch" !== ZZ.pointerType && !ZZ.relatedTarget && (EZ = null)
          },
          yZ = QZ => {
            if (!QZ.isTrusted || "touch" === QZ.pointerType) return;
            YZ(QZ);
            const aZ = QZ.movementX || 0,
              GZ = QZ.movementY || 0;
            if (0 === aZ && 0 === GZ) return;
            if (tZ = !0, WZ(!1), "keyboardMouse" === sZ.e.get("activeInputDevice")) return;
            const pZ = SZ.isHolding(QZ.timeStamp),
              yZ = DZ(),
              rZ = (ZZ => {
                let {
                  device: fZ,
                  inGame: QZ,
                  padMovesMouse: aZ,
                  padHolding: sZ
                } = ZZ;
                return ("gamepad" !== fZ || !aZ) && "keyboardMouse" !== fZ && (QZ || !sZ)
              })({
                ...yZ,
                inGame: yZ.inGame && (0, NZ.f)(),
                padHolding: pZ
              });
            rZ && ZZ.add(aZ, GZ, QZ.timeStamp) && (fZ("keyboardMouse"), PZ = SZ.isStickOffRest())
          },
          rZ = ZZ => {
            WZ("gamepad" === ZZ)
          },
          gZ = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", QZ, gZ), window.addEventListener("pointerdown", QZ, gZ), window.addEventListener("wheel", QZ, gZ), window.addEventListener("touchstart", aZ, gZ), window.addEventListener("pointermove", yZ, gZ), window.addEventListener("pointerout", pZ, gZ);
        const IZ = GZ.l.subscribe("appManagerUpdated|activeInputDevice", rZ);
        return rZ(sZ.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", QZ, gZ), window.removeEventListener("pointerdown", QZ, gZ), window.removeEventListener("wheel", QZ, gZ), window.removeEventListener("touchstart", aZ, gZ), window.removeEventListener("pointermove", yZ, gZ), window.removeEventListener("pointerout", pZ, gZ), EZ = null, GZ.l.unsubscribe(IZ), WZ(!1)
        }
      },
      FZ = () => {
        const [ZZ, fZ] = (0, aZ.useState)(rZ.j);
        return (0, pZ.i)(rZ.c, (() => {
          fZ((0, rZ.j)())
        })), (0, pZ.i)(IZ.c, (() => {
          fZ((0, rZ.j)())
        })), ZZ
      }
  },
  12814: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      f: () => sZ
    });
    const aZ = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      sZ = ZZ => aZ.includes(ZZ)
  },
  13274: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ,
      h: () => aZ
    });
    const aZ = "controllerOpenKeyboard",
      sZ = "controllerKeyboardVisible"
  },
  13411: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => zZ,
      f: () => JZ,
      j: () => nZ,
      l: () => oZ,
      n: () => cZ,
      r: () => bZ
    });
    var aZ = QZ(167),
      sZ = QZ(74),
      GZ = QZ(1900),
      pZ = QZ(1509),
      yZ = QZ(23),
      rZ = QZ(34),
      NZ = QZ(13408);
    const gZ = "quickChatPhrases",
      IZ = "quickChatCustomPhrasesChanged",
      CZ = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      KZ = ZZ => {
        if ("string" !== typeof ZZ) return null;
        const fZ = ZZ.trim().slice(0, aZ.Jc).trim();
        return "" === fZ || fZ.startsWith("/") ? null : fZ
      },
      vZ = ZZ => {
        const fZ = {};
        if (!Array.isArray(ZZ)) return fZ;
        for (const QZ of ZZ) {
          if (!Array.isArray(QZ)) continue;
          const ZZ = NZ.g.find((ZZ => CZ[ZZ] === QZ[0])),
            aZ = KZ(QZ[1]);
          void 0 !== ZZ && null !== aZ && (fZ[ZZ] = aZ)
        }
        return fZ
      };
    let uZ = vZ(rZ.j.getItem(gZ));
    const qZ = () => {
      uZ = vZ(rZ.j.getItem(gZ))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ZZ => {
      ZZ.key !== rZ.j.userKeyToStorageKey(gZ) && null !== ZZ.key || (qZ(), yZ.l.jI(IZ, uZ))
    }));
    const zZ = () => uZ,
      hZ = ZZ => {
        uZ = ZZ;
        const fZ = (ZZ => NZ.g.flatMap((fZ => {
          const QZ = ZZ[fZ];
          return void 0 === QZ ? [] : [
            [CZ[fZ], QZ]
          ]
        })))(ZZ);
        0 === fZ.length ? rZ.j.removeItem(gZ) : rZ.j.setItem(gZ, fZ), yZ.l.jI(IZ, ZZ)
      },
      oZ = (ZZ, fZ, QZ) => {
        const aZ = KZ(fZ),
          sZ = {
            ...uZ
          };
        null === aZ || aZ === QZ ? delete sZ[ZZ] : sZ[ZZ] = aZ, sZ[ZZ] !== uZ[ZZ] && hZ(sZ)
      },
      nZ = ZZ => {
        if (void 0 !== uZ[ZZ]) {
          const fZ = {
            ...uZ
          };
          delete fZ[ZZ], hZ(fZ)
        }
      },
      JZ = () => {
        Object.keys(uZ).length > 0 && hZ({})
      },
      cZ = () => (0, GZ.k)(IZ, uZ),
      bZ = () => {
        const {
          t: ZZ
        } = (0, pZ.J)(), fZ = cZ();
        return (0, sZ.useMemo)((() => NZ.g.map((QZ => {
          var aZ;
          return null !== (aZ = fZ[QZ]) && void 0 !== aZ ? aZ : ZZ(QZ)
        }))), [ZZ, fZ])
      }
  },
  13408: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      g: () => aZ,
      i: () => sZ
    });
    const aZ = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const sZ = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ZZ) {
          return !(ZZ - this.lastSendMs < 2e3) && (this.lastSendMs = ZZ, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      GZ = (ZZ, fZ, QZ) => {
        if (!ZZ.startsWith("/")) return [];
        const aZ = [];
        for (let sZ = fZ.length - 1; sZ >= 0 && aZ.length < QZ; sZ--) {
          const QZ = fZ[sZ].trim();
          QZ.startsWith(ZZ) && QZ !== ZZ && !aZ.includes(QZ) && aZ.push(QZ)
        }
        return aZ
      }
  },
  12845: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      f: () => gZ,
      i: () => rZ,
      l: () => yZ
    });
    var aZ = QZ(20),
      sZ = QZ(2126),
      GZ = QZ(7364);
    const pZ = new Map,
      yZ = (ZZ, fZ) => (pZ.has(ZZ) && console.warn(`Gameplay blocker "${ZZ}" registered twice; the newer one replaces it.`), pZ.set(ZZ, fZ), () => {
        pZ.get(ZZ) === fZ && pZ.delete(ZZ)
      }),
      rZ = () => (0, GZ.g)(document.activeElement),
      NZ = function() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [fZ, QZ] of pZ)
          if (!ZZ.includes(fZ) && QZ()) return fZ;
        return null
      },
      gZ = function() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === aZ.e.get("gameState") && (!(0, sZ.o)() && (!rZ() && null === NZ(ZZ)))
      }
  },
  13498: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(3058),
      GZ = QZ(1782),
      pZ = QZ(1845),
      yZ = QZ(7125);
    const rZ = async () => {
      if ((0, pZ.k)()) {
        if (!0 !== await GZ.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== aZ.e.get("gameState")) return
      }
      const ZZ = await (0, yZ.c)();
      "stay" !== ZZ && "inGame" === aZ.e.get("gameState") && ("save" === ZZ && (0, yZ.h)(), (0, sZ.h)())
    }
  },
  12772: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => LZ,
      A: () => IZ,
      C: () => oZ,
      F: () => MZ,
      G: () => nZ,
      J: () => zZ,
      K: () => qZ,
      L: () => NZ,
      N: () => CZ,
      R: () => KZ,
      U: () => sZ,
      V: () => aZ,
      Z: () => cZ,
      b: () => dZ,
      cb: () => XZ,
      f: () => eZ,
      g: () => gZ,
      gb: () => JZ,
      j: () => rZ,
      n: () => yZ,
      r: () => AZ,
      t: () => hZ,
      v: () => bZ,
      w: () => GZ
    });
    const aZ = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      sZ = aZ.length,
      GZ = function() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(sZ).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ZZ
        }
      },
      pZ = Object.fromEntries(aZ.map(((ZZ, fZ) => [ZZ, fZ]))),
      yZ = ZZ => pZ[ZZ],
      rZ = function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const aZ = Math.hypot(ZZ.x, ZZ.y);
        if (aZ <= fZ) return {
          x: 0,
          y: 0
        };
        const sZ = Math.min(1, (aZ - fZ) / Math.max(1e-4, QZ - fZ));
        return {
          x: ZZ.x / aZ * sZ,
          y: ZZ.y / aZ * sZ
        }
      },
      NZ = ["exponential", "linear", "boost"],
      gZ = (ZZ, fZ) => {
        const QZ = Math.hypot(ZZ.x, ZZ.y);
        if (0 === QZ) return {
          x: 0,
          y: 0
        };
        const aZ = ((ZZ, fZ) => {
          const QZ = Math.max(0, Math.min(1, ZZ));
          return "linear" === fZ ? QZ : QZ * QZ
        })(QZ, fZ);
        return {
          x: ZZ.x / QZ * aZ,
          y: ZZ.y / QZ * aZ
        }
      },
      IZ = .5,
      CZ = .3,
      KZ = .2,
      vZ = yZ("LT"),
      uZ = yZ("RT"),
      qZ = ZZ => ZZ === vZ || ZZ === uZ,
      zZ = (ZZ, fZ) => {
        const QZ = yZ(fZ);
        return qZ(QZ) ? ZZ[QZ] > .35 : ZZ[QZ] >= IZ
      },
      hZ = (ZZ, fZ) => ZZ.map(((ZZ, QZ) => qZ(QZ) ? fZ[QZ] ? ZZ > .35 : ZZ >= .55 : ZZ >= IZ)),
      oZ = ["Up", "Down", "Left", "Right"],
      nZ = ZZ => oZ.includes(ZZ),
      JZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ZZ.x, ZZ.y) < fZ ? null : Math.abs(ZZ.x) > Math.abs(ZZ.y) ? ZZ.x > 0 ? "Right" : "Left" : ZZ.y > 0 ? "Down" : "Up"
      },
      cZ = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      bZ = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      AZ = ["default", "slow", "off"],
      WZ = 800,
      SZ = 250,
      LZ = (ZZ, fZ) => "off" === fZ ? null : "slow" === fZ ? {
        initialDelayMs: Math.max(ZZ.initialDelayMs, WZ),
        intervalMs: Math.max(ZZ.intervalMs, SZ)
      } : ZZ;
    class eZ {
      constructor(ZZ) {
        this.readTiming = ZZ, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ZZ, fZ) {
        return ZZ ? this.held ? !!(this.timing && fZ >= this.nextFireMs) && (this.nextFireMs = fZ + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = fZ + (null !== (QZ = null === (aZ = this.timing) || void 0 === aZ ? void 0 : aZ.initialDelayMs) && void 0 !== QZ ? QZ : 0), !0) : (this.held = !1, !1);
        var QZ, aZ
      }
      reset() {
        this.held = !1
      }
    }
    const MZ = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      XZ = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class dZ {
      constructor(ZZ) {
        this.timer = ZZ, this.direction = null
      }
      update(ZZ, fZ) {
        return ZZ !== this.direction && (this.timer.reset(), this.direction = ZZ), this.timer.update(null !== ZZ, fZ) ? ZZ : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  13306: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      e: () => GZ
    });
    let aZ = -1 / 0;
    const sZ = () => {
        aZ = performance.now()
      },
      GZ = ZZ => performance.now() - aZ < ZZ
  },
  13256: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(12812),
      sZ = QZ(12772);
    const GZ = ZZ => (0, sZ.$)(ZZ, (0, aZ.g)().buttonRepeat),
      pZ = ZZ => new sZ.f((() => GZ(ZZ)))
  },
  12820: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      e: () => GZ,
      h: () => yZ
    });
    var aZ = QZ(23),
      sZ = QZ(12812);
    const GZ = (ZZ, fZ) => "OpenShop" === ZZ ? "shop" === fZ : "OpenLobbyLeaderboard" !== ZZ || "leaderboard" === fZ;
    let pZ = !1;
    const yZ = ZZ => {
        ZZ !== pZ && (pZ = ZZ, aZ.l.jI(sZ.c, (0, sZ.g)()))
      },
      rZ = () => ((ZZ, fZ) => "shop" === ZZ && fZ ? "shop" : "leaderboard")((0, sZ.g)().leaderboardButton, pZ)
  },
  12818: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => JZ,
      C: () => CZ,
      D: () => KZ,
      F: () => IZ,
      G: () => nZ,
      J: () => NZ,
      N: () => zZ,
      P: () => SZ,
      R: () => oZ,
      T: () => uZ,
      V: () => qZ,
      Y: () => vZ,
      ab: () => hZ,
      cb: () => XZ,
      d: () => tZ,
      fb: () => GZ,
      g: () => HZ,
      h: () => LZ,
      hb: () => cZ,
      i: () => pZ,
      l: () => WZ,
      lb: () => iZ,
      n: () => bZ,
      p: () => dZ,
      pb: () => AZ,
      t: () => EZ,
      u: () => gZ,
      w: () => rZ,
      y: () => yZ
    });
    var aZ = QZ(12804),
      sZ = QZ(12772);
    const GZ = {
        min: 25,
        max: 500,
        step: 5
      },
      pZ = {
        min: 25,
        max: 100,
        step: 5
      },
      yZ = {
        min: 0,
        max: .4,
        step: .01
      },
      rZ = {
        min: 25,
        max: 300,
        step: 5
      },
      NZ = {
        min: .5,
        max: 6,
        step: .1
      },
      gZ = (ZZ, fZ) => {
        if (!Number.isFinite(ZZ)) return fZ.min;
        const QZ = fZ.min + Math.round((ZZ - fZ.min) / fZ.step) * fZ.step,
          aZ = Math.min(fZ.max, Math.max(fZ.min, QZ));
        return Math.round(1e3 * aZ) / 1e3
      },
      IZ = ZZ => `${Math.round(ZZ)}%`,
      CZ = ZZ => IZ(100 * ZZ),
      KZ = ZZ => `${ZZ.toFixed(1)}\xd7`,
      vZ = [{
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
      uZ = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      qZ = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      zZ = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      hZ = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      oZ = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      nZ = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      JZ = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      cZ = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      bZ = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      AZ = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      WZ = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      SZ = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      LZ = {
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
      eZ = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      MZ = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      XZ = aZ.f.map((ZZ => {
        let {
          group: fZ,
          actions: QZ
        } = ZZ;
        const aZ = QZ.map((ZZ => ({
          kind: "action",
          action: ZZ
        })));
        return {
          titleKey: eZ[fZ],
          rows: "gameplay" === fZ ? [...MZ, ...aZ] : aZ
        }
      })),
      dZ = sZ.V.filter((ZZ => "Home" !== ZZ)),
      EZ = 1e4;
    class tZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ZZ, this.openButton = fZ, this.accepts = QZ, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ZZ, fZ) {
        var QZ;
        this.updateIgnored(ZZ, fZ);
        const aZ = fZ - (null !== (QZ = this.startMs) && void 0 !== QZ ? QZ : fZ) >= 250;
        for (const sZ of dZ)
          if (sZ !== this.cancelButton && aZ && !this.ignoredUntilMs.has(sZ) && ZZ.wasPressed(sZ) && this.accepts(sZ)) return {
            kind: "bind",
            button: sZ
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ZZ.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = fZ
        }
        return null === this.cancelDownAtMs ? null : ZZ.isHeld(this.cancelButton) && fZ - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ZZ.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ZZ) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ZZ - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ZZ, fZ) {
        if (null === this.startMs) {
          this.startMs = fZ;
          for (const fZ of dZ) ZZ.isDown(fZ) && this.ignoredUntilMs.set(fZ, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, fZ + 250)
        }
        for (const [QZ, aZ] of this.ignoredUntilMs) {
          const sZ = ZZ.isDown(QZ);
          aZ === 1 / 0 ? sZ || QZ !== this.openButton ? sZ || this.ignoredUntilMs.delete(QZ) : this.ignoredUntilMs.set(QZ, fZ + 250) : fZ >= aZ ? this.ignoredUntilMs.delete(QZ) : sZ && this.ignoredUntilMs.set(QZ, 1 / 0)
        }
      }
    }
    const iZ = 6e3;
    class HZ {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ZZ, fZ) {
        let {
          pressed: QZ,
          held: aZ
        } = ZZ;
        if (QZ) {
          const ZZ = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ZZ && fZ - ZZ < 1500 ? [...this.pressesAtMs, fZ] : [fZ], this.pressesAtMs.length >= 3) return 1
        }
        return aZ ? (this.downAtMs ??= fZ, Math.min(1, (fZ - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  13337: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => KZ,
      i: () => CZ,
      m: () => sZ.k,
      n: () => sZ.m,
      r: () => sZ.o,
      v: () => sZ.p
    });
    var aZ = QZ(3227),
      sZ = QZ(1590);
    const GZ = ZZ => {
        const fZ = [];
        let QZ = ZZ;
        for (; QZ && QZ !== document.body;) {
          const ZZ = getComputedStyle(QZ).zIndex;
          "auto" !== ZZ && fZ.push(Number(ZZ) || 0), QZ = QZ.parentElement
        }
        return fZ.reverse()
      },
      pZ = (ZZ, fZ) => {
        const QZ = ((ZZ, fZ) => {
          const QZ = Math.max(ZZ.length, fZ.length);
          for (let GZ = 0; GZ < QZ; GZ++) {
            var aZ, sZ;
            const QZ = (null !== (aZ = ZZ[GZ]) && void 0 !== aZ ? aZ : 0) - (null !== (sZ = fZ[GZ]) && void 0 !== sZ ? sZ : 0);
            if (0 !== QZ) return QZ
          }
          return 0
        })(GZ(ZZ), GZ(fZ));
        if (0 !== QZ) return QZ > 0;
        if (ZZ.contains(fZ)) return !1;
        if (fZ.contains(ZZ)) return !0;
        const aZ = ZZ.compareDocumentPosition(fZ);
        return !!(aZ & Node.DOCUMENT_POSITION_PRECEDING) || !(aZ & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      yZ = (ZZ, fZ) => {
        var QZ;
        return null !== (QZ = pZ(ZZ.root, fZ.root)) && void 0 !== QZ ? QZ : ZZ.order > fZ.order
      },
      rZ = (ZZ, fZ) => fZ.some((fZ => !fZ.contains(ZZ) && !ZZ.contains(fZ) && !0 === pZ(fZ, ZZ)));
    let NZ = null,
      gZ = null,
      IZ = -1;
    const CZ = () => {
        var ZZ;
        const fZ = null === (ZZ = document.timeline) || void 0 === ZZ ? void 0 : ZZ.currentTime,
          QZ = "number" === typeof fZ ? fZ : null;
        if (null !== QZ && QZ === gZ && IZ === (0, sZ.b)()) return NZ;
        let GZ = null;
        const pZ = [],
          CZ = [...document.querySelectorAll("[data-pad-covers]")].filter(aZ.q);
        for (const NZ of (0, sZ.f)()) {
          const ZZ = NZ.getRoot(),
            fZ = !!ZZ && (0, aZ.q)(ZZ) && !rZ(ZZ, CZ);
          if (NZ.shown && !fZ && pZ.push(NZ), NZ.shown = fZ, !ZZ || !fZ) continue;
          const QZ = {
            layer: NZ,
            root: ZZ,
            order: NZ.order
          };
          GZ && !yZ(QZ, GZ) || (GZ = QZ)
        }
        NZ = GZ, gZ = QZ, IZ = (0, sZ.b)();
        for (const aZ of pZ)(0, sZ.j)(aZ);
        return NZ
      },
      KZ = () => {
        const ZZ = CZ();
        return !(null === ZZ || void 0 === ZZ || !ZZ.layer.close) && (ZZ.layer.close(), gZ = null, !0)
      }
  },
  13473: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return 0 === ZZ.length ? 0 : ZZ[Math.min(ZZ.length - 1, Math.floor(fZ * ZZ.length))]
    }

    function sZ(ZZ) {
      return ZZ.toFixed(1)
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => aZ
    })
  },
  13464: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => MZ,
      D: () => KZ,
      e: () => qZ,
      f: () => uZ,
      g: () => nZ,
      i: () => PZ,
      j: () => zZ,
      n: () => tZ,
      o: () => HZ,
      p: () => AZ,
      q: () => hZ,
      t: () => oZ,
      v: () => vZ,
      z: () => EZ
    });
    var aZ = QZ(23),
      sZ = QZ(13466),
      GZ = QZ(13473),
      pZ = QZ(2275);
    const yZ = 40;
    let rZ = !1,
      NZ = null,
      gZ = null,
      IZ = 0;

    function CZ() {
      let ZZ = 0;
      return fZ => {
        ZZ >= yZ || (ZZ++, (0, pZ.i)("frame", `${fZ} at ${(0,GZ.c)(performance.now())} ms${ZZ===yZ?" (last of these lines)":""}`))
      }
    }

    function KZ() {
      if (IZ = 0, rZ) return;
      rZ = !0, document.hidden && (NZ = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (NZ = performance.now(), gZ = null) : gZ = performance.now()
      }));
      const ZZ = CZ();
      aZ.l.subscribe("cameraZoomSet", (fZ => {
        0 === IZ && fZ > 0 ? ZZ(`zoom left first person (to ${fZ.toFixed(1)})`) : IZ > 0 && 0 === fZ && ZZ("zoom back to first person"), IZ = fZ
      }));
      const fZ = CZ(),
        QZ = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [sZ, GZ] of Object.entries(QZ)) aZ.l.subscribe(sZ, (() => {
        fZ(`emote wheel asked for (${GZ})`)
      }))
    }

    function vZ(ZZ, fZ, QZ) {
      (0, pZ.l)("frame") && (0, pZ.i)("frame", `${ZZ} prewarm ${fZ} after ${Math.round(QZ)} ms, at ${(0,GZ.c)(performance.now())} ms`)
    }

    function uZ(ZZ, fZ) {
      (0, pZ.l)("frame") && (0, pZ.i)("frame", `chat effect prewarm scope ${ZZ}, worn in the room: [${fZ.join(", ")}], at ${(0,GZ.c)(performance.now())} ms`)
    }

    function qZ(ZZ, fZ, QZ) {
      if ((0, pZ.l)("frame")) {
        const aZ = "menu" === QZ ? "for the menu's tiles" : "for a player present";
        (0, pZ.i)("frame", `chat effect prewarm drew ${ZZ} ${aZ} after ${Math.round(fZ)} ms, at ${(0,GZ.c)(performance.now())} ms`)
      }
    }

    function zZ(ZZ, fZ, QZ) {
      (0, pZ.l)("frame") && (0, pZ.i)("frame", `emote wheel drawn closed (opacity ${QZ}) ${ZZ} after ${Math.round(fZ)} ms, at ${(0,GZ.c)(performance.now())} ms`)
    }

    function hZ(ZZ, fZ, QZ) {
      (0, pZ.l)("frame") && (0, pZ.i)("frame", `join wait prewarm ${ZZ} ${fZ} after ${Math.round(QZ)} ms, at ${(0,GZ.c)(performance.now())} ms`)
    }

    function oZ() {
      (0, pZ.l)("frame") && (0, pZ.i)("frame", `join wait prewarm off (joinWarm=off), at ${(0,GZ.c)(performance.now())} ms`)
    }

    function nZ() {
      (0, pZ.l)("frame") && (0, pZ.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,GZ.c)(performance.now())} ms`)
    }
    const JZ = 1e3,
      cZ = 5e3,
      bZ = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function AZ(ZZ) {
      var fZ;
      bZ.watching && (bZ.frames++, bZ.longestMs = Math.max(bZ.longestMs, ZZ), null !== (fZ = LZ) && void 0 !== fZ && fZ.tailOver && iZ())
    }
    let WZ = "unknown",
      SZ = null,
      LZ = null,
      eZ = 0;

    function MZ(ZZ) {
      WZ = ZZ
    }

    function XZ(ZZ) {
      return ZZ.join(",")
    }
    let dZ = null;

    function EZ(ZZ) {
      dZ = ZZ
    }

    function tZ(ZZ, fZ) {
      SZ = {
        atMs: performance.now(),
        by: ZZ,
        slots: XZ(fZ)
      }
    }

    function iZ() {
      var ZZ;
      const fZ = LZ;
      if (null === fZ) return;
      LZ = null, null !== fZ.timer && clearTimeout(fZ.timer);
      const {
        longestMs: QZ,
        frames: aZ
      } = bZ;
      bZ.watching = !1;
      const sZ = performance.now(),
        rZ = null !== (ZZ = fZ.closedMs) && void 0 !== ZZ ? ZZ : sZ,
        NZ = `to ${Math.round(sZ-rZ)} ms after its close ${Math.round(rZ-fZ.openedMs)} ms in`,
        gZ = 0 === aZ ? "no drawn frames counted" : `longest frame ${(0,GZ.c)(QZ)} ms of ${aZ}`;
      eZ++, (0, pZ.i)("frame", `${fZ.text}; ${gZ} ${NZ}${eZ===yZ?" (last of these lines)":""}`)
    }

    function HZ(ZZ, fZ, QZ) {
      var aZ;
      if (null === (aZ = dZ) || void 0 === aZ || aZ(null === SZ ? null : performance.now() - SZ.atMs), null !== LZ && null === LZ.closedMs) return;
      if (iZ(), !(0, pZ.l)("frame") || eZ >= yZ) return;
      const rZ = performance.now(),
        IZ = (0, sZ.b)(),
        CZ = [`emote wheel opened (${ZZ}) at ${(0,GZ.c)(rZ)} ms`];
      null === SZ ? CZ.push("never drawn before", null === IZ ? "no render loss" : "a render loss before") : CZ.push(`last drawn ${Math.round(rZ-SZ.atMs)} ms before (${SZ.by})`, SZ.slots === XZ(fZ) ? "slots same" : "slots changed", null !== IZ && IZ >= SZ.atMs ? "a render loss since" : "no render loss since"), CZ.push(QZ ? "face drawn afresh" : "face same", function(ZZ) {
        return null === NZ ? "page not hidden since the frame topic started" : null === gZ ? `page hidden ${Math.round(ZZ-NZ)} ms before, not shown since` : `page last hidden ${Math.round(ZZ-NZ)} ms before (for ${Math.round(gZ-NZ)} ms)`
      }(rZ), `backend ${WZ}`), LZ = {
        openedMs: rZ,
        closedMs: null,
        tailOver: !1,
        text: CZ.join(", "),
        timer: null
      }, bZ.longestMs = 0, bZ.frames = 0, bZ.watching = !0
    }

    function PZ(ZZ) {
      tZ("open", ZZ);
      const fZ = LZ;
      null !== fZ && null === fZ.closedMs && (fZ.closedMs = performance.now(), fZ.timer = setTimeout((() => {
        fZ.tailOver = !0, fZ.timer = setTimeout(iZ, cZ)
      }), JZ))
    }
  },
  13353: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => GZ,
      h: () => sZ
    });
    var aZ = QZ(23);
    const sZ = "localBlockBroken";

    function GZ() {
      return {
        onPlayerChangeBlock(ZZ, fZ, QZ, GZ, pZ, yZ) {
          "Air" === yZ && aZ.l.jI(sZ)
        }
      }
    }
  },
  13541: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      f: () => rZ
    });
    var aZ = QZ(20),
      sZ = QZ(1756),
      GZ = QZ(116);
    const pZ = {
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

    function yZ() {
      return (0, GZ.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ZZ, fZ) {
        var QZ;
        if (!this.deps.enabled()) return;
        const aZ = pZ[ZZ],
          sZ = null !== fZ && void 0 !== fZ ? fZ : aZ.pattern;
        if (null === sZ) return void console.warn("No vibration pattern for", ZZ);
        const GZ = this.deps.now();
        GZ - this.lastAnyAt < 40 && aZ.priority < this.playingPriority || GZ - (null !== (QZ = this.lastAt.get(ZZ)) && void 0 !== QZ ? QZ : -1 / 0) < aZ.minGapMs || GZ < this.playingUntil && aZ.priority < this.playingPriority || (this.lastAt.set(ZZ, GZ), this.lastAnyAt = GZ, this.playingUntil = GZ + sZ.reduce(((ZZ, fZ) => ZZ + fZ), 0), this.playingPriority = aZ.priority, this.deps.vibrate(sZ))
      }
    }({
      vibrate: ZZ => {
        navigator.vibrate([...ZZ])
      },
      now: () => performance.now(),
      enabled: () => yZ() && aZ.e.get("isTouchScreen") && aZ.e.get("clientEscMenuOptions").vibration && !(0, sZ.f)()
    })
  },
  13329: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => sZ
    });
    var aZ = QZ(1565);

    function sZ(ZZ, fZ) {
      var QZ, sZ;
      try {
        const QZ = (0, aZ.d)();
        if ("function" === typeof QZ) {
          const aZ = new QZ(ZZ, fZ);
          if (aZ.type === ZZ) return aZ
        }
      } catch {}
      const GZ = document.createEvent("Event");
      return GZ.initEvent(ZZ, null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.bubbles) && void 0 !== QZ && QZ, null !== (sZ = null === fZ || void 0 === fZ ? void 0 : fZ.cancelable) && void 0 !== sZ && sZ), GZ
    }
  },
  13401: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return !ZZ.hidden && (fZ || !ZZ.isRewardedAd)
    }

    function sZ(ZZ) {
      return "object" === typeof ZZ ? ZZ.option : ZZ
    }

    function GZ(ZZ, fZ) {
      var QZ;
      if ("dropdown" === (null === (QZ = ZZ.userInput) || void 0 === QZ ? void 0 : QZ.type) && "object" === typeof ZZ.userInput.dropdownOptions[0]) {
        for (const QZ of ZZ.userInput.dropdownOptions)
          if (sZ(QZ) === fZ) return "object" === typeof QZ ? QZ.cost : ZZ.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ZZ, "input:", fZ)
      }
      return ZZ.cost
    }

    function pZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = null !== (aZ = QZ.excludedPlayers) && void 0 !== aZ ? aZ : [fZ];
      return ZZ.filter((ZZ => !sZ.includes(ZZ)))
    }
    QZ.d(fZ, {
      b: () => GZ,
      d: () => sZ,
      f: () => pZ,
      g: () => aZ
    })
  },
  12860: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12867: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12869: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12873: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12876: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12882: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12886: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12890: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12896: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12904: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12906: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12908: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12912: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12921: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12925: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12933: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12936: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12943: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12946: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12949: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12958: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12966: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12974: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12977: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12983: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12987: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12990: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12994: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13e3: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  13003: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  13011: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  13020: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  13022: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  13029: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13032: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  13040: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  13045: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  13051: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  13055: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13058: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13063: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13066: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  13068: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  13077: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13080: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  13084: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13092: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13097: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  13104: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  13111: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13115: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RT.a0523211130959598bed.svg"
  },
  13123: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13127: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13131: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13133: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  13138: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13146: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  13150: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  13159: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  13166: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  13175: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  13178: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  13182: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  13185: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  13194: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  13203: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  13212: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  13216: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  13221: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  13225: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  13227: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  13234: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  13238: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  13244: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  13248: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  13251: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);