export const id = 37;
export const ids = [37];
export const modules = {
  12049: (EE, mE, XE) => {
    var uE = {
      "./nintendo/A.svg": 12058,
      "./nintendo/B.svg": 12066,
      "./nintendo/Down.svg": 12074,
      "./nintendo/Home.svg": 12079,
      "./nintendo/LB.svg": 12085,
      "./nintendo/LS.svg": 12091,
      "./nintendo/LT.svg": 12095,
      "./nintendo/Left.svg": 12100,
      "./nintendo/LeftStick.svg": 12103,
      "./nintendo/Menu.svg": 12109,
      "./nintendo/RB.svg": 12117,
      "./nintendo/RS.svg": 12121,
      "./nintendo/RT.svg": 12128,
      "./nintendo/Right.svg": 12135,
      "./nintendo/RightStick.svg": 12140,
      "./nintendo/Up.svg": 12144,
      "./nintendo/View.svg": 12147,
      "./nintendo/X.svg": 12154,
      "./nintendo/Y.svg": 12163,
      "./playstation/A.svg": 12171,
      "./playstation/B.svg": 12177,
      "./playstation/Down.svg": 12179,
      "./playstation/Home.svg": 12183,
      "./playstation/LB.svg": 12192,
      "./playstation/LS.svg": 12198,
      "./playstation/LT.svg": 12207,
      "./playstation/Left.svg": 12214,
      "./playstation/LeftStick.svg": 12223,
      "./playstation/Menu.svg": 12226,
      "./playstation/RB.svg": 12231,
      "./playstation/RS.svg": 12240,
      "./playstation/RT.svg": 12242,
      "./playstation/Right.svg": 12245,
      "./playstation/RightStick.svg": 12252,
      "./playstation/Up.svg": 12255,
      "./playstation/View.svg": 12259,
      "./playstation/X.svg": 12263,
      "./playstation/Y.svg": 12266,
      "./steamdeck/A.svg": 12269,
      "./steamdeck/B.svg": 12276,
      "./steamdeck/Down.svg": 12280,
      "./steamdeck/Home.svg": 12286,
      "./steamdeck/LB.svg": 12294,
      "./steamdeck/LS.svg": 12296,
      "./steamdeck/LT.svg": 12304,
      "./steamdeck/Left.svg": 12307,
      "./steamdeck/LeftStick.svg": 12310,
      "./steamdeck/Menu.svg": 12316,
      "./steamdeck/RB.svg": 12323,
      "./steamdeck/RS.svg": 12327,
      "./steamdeck/RT.svg": 12332,
      "./steamdeck/Right.svg": 12337,
      "./steamdeck/RightStick.svg": 12342,
      "./steamdeck/Up.svg": 12350,
      "./steamdeck/View.svg": 12352,
      "./steamdeck/X.svg": 12359,
      "./steamdeck/Y.svg": 12364,
      "./xbox/A.svg": 12372,
      "./xbox/B.svg": 12381,
      "./xbox/Down.svg": 12385,
      "./xbox/Home.svg": 12387,
      "./xbox/LB.svg": 12389,
      "./xbox/LS.svg": 12393,
      "./xbox/LT.svg": 12400,
      "./xbox/Left.svg": 12405,
      "./xbox/LeftStick.svg": 12410,
      "./xbox/Menu.svg": 12413,
      "./xbox/RB.svg": 12416,
      "./xbox/RS.svg": 12424,
      "./xbox/RT.svg": 12427,
      "./xbox/Right.svg": 12433,
      "./xbox/RightStick.svg": 12436,
      "./xbox/Up.svg": 12439,
      "./xbox/View.svg": 12448,
      "./xbox/X.svg": 12452,
      "./xbox/Y.svg": 12457
    };

    function OE(EE) {
      var mE = pE(EE);
      return XE(mE)
    }

    function pE(EE) {
      if (!XE.o(uE, EE)) {
        var mE = new Error("Cannot find module '" + EE + "'");
        throw mE.code = "MODULE_NOT_FOUND", mE
      }
      return uE[EE]
    }
    OE.keys = function() {
      return Object.keys(uE)
    }, OE.resolve = pE, EE.exports = OE, OE.id = 12049
  },
  12805: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => HE,
      E: () => hE,
      F: () => jE,
      I: () => AE,
      M: () => iE,
      P: () => ME,
      c: () => bE,
      g: () => yE,
      j: () => LE,
      m: () => JE,
      o: () => TE,
      p: () => CE,
      r: () => DE,
      s: () => qE,
      v: () => IE,
      x: () => cE,
      z: () => eE
    });
    var uE = XE(86),
      OE = XE(4989),
      pE = XE(4396),
      lE = XE(33),
      UE = XE(6663);
    const DE = 8,
      qE = "InGameHeaderContainer",
      CE = "TopLeftStack",
      IE = `.${qE}, .${CE}`,
      cE = "TopRightElements",
      LE = "--InGameHeaderRowsHeight";

    function ME(EE, mE, XE) {
      const uE = new ResizeObserver((() => {
        const uE = `${EE.offsetHeight}px`;
        mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
      }));
      return uE.observe(EE), () => {
        uE.disconnect(), mE.style.removeProperty(XE)
      }
    }
    const eE = "TopRightAlerts";

    function AE(EE) {
      const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const mE = document.querySelector(IE),
          XE = document.querySelector(`.${cE}`),
          uE = () => {
            const uE = EE.getBoundingClientRect(),
              OE = mE ? mE.getBoundingClientRect().right : 0,
              lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
              UE = uE.left < OE + DE,
              qE = uE.right > lE - DE;
            pE(UE || qE)
          };
        uE();
        const OE = new ResizeObserver(uE);
        return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
          OE.disconnect()
        }
      }), [EE, mE]), XE
    }
    const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
      oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      JE = `.InGameUi .${cE}`,
      TE = `${JE} .${UE.b}`,
      yE = "cornerPushed",
      bE = 1e3;

    function HE(EE, mE, XE) {
      for (const uE of XE) mE.includes(uE) || EE.observe(uE);
      for (const uE of mE) XE.includes(uE) || EE.unobserve(uE);
      return XE
    }

    function hE(EE, mE) {
      return zE(EE).some((EE => QE(EE, mE)))
    }

    function jE(EE, mE) {
      return zE(EE).some((EE => {
        var XE;
        return EE.getBoundingClientRect().bottom > mE.top && 0 !== (null === (XE = EE.closest(`.${UE.i}-exit`)) || void 0 === XE ? void 0 : XE.getBoundingClientRect().height) && QE(EE, mE)
      }))
    }

    function zE(EE) {
      return Array.from(EE.querySelectorAll(`:scope > .${UE.i} .NotificationToast`))
    }

    function QE(EE, mE) {
      const XE = EE.getBoundingClientRect(),
        uE = new DOMMatrixReadOnly(getComputedStyle(EE).transform).m41;
      return XE.width > 0 && mE.left < XE.right - uE + DE && mE.right > XE.left - uE - DE
    }
    const SE = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function iE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
        XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        if (!EE) return;
        const uE = new ResizeObserver((() => {
          ME()
        }));
        uE.observe(EE), mE && mE !== EE && uE.observe(mE);
        let UE = [],
          IE = null;

        function cE(EE, mE, XE) {
          qE((uE => uE.top === EE && uE.bottom === mE && uE.belowToasts === XE ? uE : {
            top: EE,
            bottom: mE,
            belowToasts: XE
          }))
        }

        function LE(EE) {
          var XE, uE;
          const OE = null !== (XE = null === mE || void 0 === mE || null === (uE = mE.offsetParent) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : 0;
          return Math.ceil(EE + DE / 2) - Math.round(OE)
        }

        function ME() {
          var mE;
          const pE = EE.getBoundingClientRect(),
            lE = Math.ceil(pE.bottom),
            qE = function() {
              var EE, mE;
              const XE = oE.map((EE => document.querySelector(EE))).filter((EE => null !== EE));
              IE = OE ? document.querySelector(TE) : null;
              const pE = null === (EE = IE) || void 0 === EE ? void 0 : EE.closest(JE),
                lE = null === (mE = IE) || void 0 === mE ? void 0 : mE.closest(`.${eE}`);
              return UE = HE(uE, UE, IE && pE && lE ? [...XE, IE, pE, lE] : XE), XE
            }(),
            CE = function(EE) {
              if (!IE) return null;
              const mE = IE.getBoundingClientRect();
              return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
            }(pE),
            ME = qE.filter((EE => {
              const mE = EE.getBoundingClientRect();
              return mE.width > 0 && mE.height > 0 && pE.left < mE.right + DE && pE.right > mE.left - DE
            }));
          if (0 === ME.length && !XE) return void cE(null, lE, CE);
          const AE = qE.find((EE => EE.matches(PE)));
          cE(LE(Math.max(null !== (mE = null === AE || void 0 === AE ? void 0 : AE.getBoundingClientRect().bottom) && void 0 !== mE ? mE : 0, ...ME.map((EE => EE.getBoundingClientRect().bottom)))), lE, CE)
        }
        CE.current = ME;
        const AE = setInterval(ME, bE);
        ME(), window.addEventListener("resize", ME);
        const yE = (0, lE.q)(pE.d, ME);
        return () => {
          CE.current = null, uE.disconnect(), clearInterval(AE), window.removeEventListener("resize", ME), yE()
        }
      }), [EE, mE, XE, OE]), (0, uE.useLayoutEffect)((() => {
        var EE;
        null === (EE = CE.current) || void 0 === EE || EE.call(CE)
      }), [UE.top, UE.belowToasts]), UE
    }
  },
  12553: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      d: () => pE,
      f: () => lE,
      i: () => DE
    });
    var uE = XE(2656);

    function OE() {
      var EE, mE;
      return null !== (EE = null === (mE = uE.d.get("_spectatorHud")) || void 0 === mE ? void 0 : mE.watchingId) && void 0 !== EE ? EE : null
    }

    function pE() {
      return null !== OE()
    }

    function lE(EE) {
      return function() {
        pE() || EE(...arguments)
      }
    }

    function UE(EE, mE) {
      if (null === EE || void 0 === EE) return !1;
      const XE = OE();
      return null === XE ? mE(EE) : `${EE}` === `${XE}`
    }

    function DE(EE) {
      let mE = OE();
      return uE.d.subscribe("_spectatorHud", (() => {
        const XE = OE();
        XE !== mE && (mE = XE, EE(XE))
      }))
    }
  },
  12004: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => LE,
      G: () => ME,
      c: () => lE,
      d: () => OE,
      g: () => pE,
      k: () => cE,
      o: () => IE,
      r: () => qE,
      v: () => UE,
      z: () => uE
    });
    const uE = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      OE = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: uE
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      pE = {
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
      lE = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      UE = EE => {
        var mE;
        return null !== (mE = lE.find((mE => mE.includes(EE)))) && void 0 !== mE ? mE : [EE]
      },
      DE = Object.fromEntries(OE.flatMap((EE => {
        let {
          group: mE,
          actions: XE
        } = EE;
        return XE.map((EE => [EE, mE]))
      }))),
      qE = EE => DE[EE],
      CE = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      IE = EE => {
        var mE;
        return [qE(EE), ...null !== (mE = CE[EE]) && void 0 !== mE ? mE : []]
      },
      cE = new Set(["menu", "inventory", "keyboard"]),
      LE = {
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
      ME = new Set(["forward", "backward", "left", "right"])
  },
  11997: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => jE,
      E: () => iE,
      d: () => oE,
      f: () => yE,
      g: () => cE,
      h: () => LE,
      i: () => RE,
      m: () => SE,
      o: () => QE,
      p: () => TE,
      t: () => sE,
      u: () => hE,
      w: () => JE,
      y: () => zE,
      z: () => CE
    });
    var uE = XE(12004),
      OE = XE(12011),
      pE = XE(11971),
      lE = XE(12028);
    const UE = EE => {
        var mE, XE;
        return null !== (mE = null === (XE = uE.c.find((mE => {
          let [XE] = mE;
          return XE === EE
        }))) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : EE
      },
      DE = (EE, mE) => {
        var XE;
        const OE = UE(mE);
        return null !== (XE = EE[OE]) && void 0 !== XE ? XE : uE.g[OE]
      },
      qE = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((EE => {
        let [mE, XE] = EE;
        return [
          [mE, XE],
          [XE, mE]
        ]
      }))),
      CE = (EE, mE) => null !== EE && void 0 !== EE ? EE : "nintendo" === mE,
      IE = EE => CE((0, OE.i)().swapConfirmBack, (0, OE.k)()) && qE.get(EE) || EE,
      cE = EE => DE((0, OE.i)().bindings, IE(EE)),
      LE = EE => uE.g[UE(IE(EE))],
      ME = Object.keys(uE.g),
      eE = EE => "gameplay" === (0, uE.r)(EE) ? ["gameplay"] : (0, uE.o)(EE),
      AE = (EE, mE) => {
        const XE = eE(mE);
        return eE(EE).some((EE => XE.includes(EE)))
      },
      PE = (EE, mE, XE) => {
        const OE = DE(EE, mE),
          lE = new Set((0, uE.v)(mE)),
          qE = [...lE];
        for (let uE = qE.pop(); uE; uE = qE.pop())
          for (const mE of ME) {
            const pE = DE(EE, mE);
            lE.has(mE) || pE !== XE && pE !== OE || !AE(uE, mE) || (lE.add(mE), qE.push(mE))
          }
        const CE = {
          ...EE
        };
        for (const IE of lE) {
          const mE = DE(EE, IE) === OE ? XE : OE,
            lE = (0, uE.o)(IE).some((EE => uE.k.has(EE)));
          if ((0, pE.B)(mE) && lE) return null;
          CE[UE(IE)] = mE
        }
        for (const pE of Object.keys(CE)) CE[pE] === uE.g[pE] && delete CE[pE];
        return CE
      },
      oE = (EE, mE) => null !== PE((0, OE.i)().bindings, IE(EE), mE),
      JE = (EE, mE) => {
        if (cE(EE) === mE) return !0;
        const XE = PE((0, OE.i)().bindings, IE(EE), mE);
        return !!XE && ((0, OE.m)({
          bindings: XE
        }), !0)
      },
      TE = (EE, mE) => {
        const XE = (0, uE.v)(mE);
        return ME.filter((mE => UE(mE) === mE && !XE.includes(mE) && DE(EE, IE(mE)) !== cE(mE)))
      },
      yE = ["southpaw", "triggersSwapped"],
      bE = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      HE = EE => Object.keys(bE[EE]),
      hE = (EE, mE) => "southpaw" === EE ? mE.swapSticks : HE(EE).every((XE => DE(mE.bindings, XE) === bE[EE][XE])),
      jE = (EE, mE) => {
        const XE = (0, OE.i)();
        let pE = XE.bindings;
        for (const OE of HE(EE)) {
          const XE = mE ? bE[EE][OE] : uE.g[OE];
          if (pE = PE(pE, OE, XE), !pE) return !1
        }
        return (0, OE.m)({
          swapSticks: "southpaw" === EE ? mE : XE.swapSticks,
          bindings: pE
        }), !0
      },
      zE = () => {
        (0, OE.m)({
          swapSticks: !1,
          bindings: {}
        })
      },
      QE = () => (0, OE.i)().swapSticks ? "RightStick" : "LeftStick",
      SE = () => (0, OE.i)().swapSticks ? "LeftStick" : "RightStick",
      iE = EE => (0, OE.i)().swapSticks && (0, pE.B)(EE),
      sE = EE => iE(EE) ? QE() : SE(),
      RE = EE => {
        if (uE.G.has(EE)) return QE();
        const mE = uE.D[EE];
        return mE && ("leaderboard" !== mE || (0, lE.g)(EE, (0, lE.d)())) ? cE(mE) : null
      }
  },
  11960: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      ControllerCategory: () => oU,
      ControllerGlyph: () => TO,
      ControllerRoot: () => Pl,
      PadLobbyShortcuts: () => Kl,
      PadSneakChip: () => hl,
      PadTooltip: () => zl,
      attachPressToContinue: () => vl,
      getBoundButton: () => CE.g,
      getControllerSettings: () => cE.i,
      getGlyphForNoaAction: () => CE.i,
      getInventoryCursorState: () => TU,
      getMenuShortcutButton: () => dX,
      getPadGlyphIconName: () => yl,
      getPadGlyphIconUrl: () => bl,
      getPadRepeatTiming: () => eE.e,
      handOverPadFocus: () => bU,
      hasActivePad: () => JU,
      isPadSteppingSlots: () => yU
    });
    const uE = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var OE = XE(1530),
      pE = XE(1931),
      lE = XE(11968),
      UE = XE(105),
      DE = XE(25),
      qE = XE(33),
      CE = XE(11997),
      IE = XE(12033),
      cE = XE(12011),
      LE = XE(12041),
      ME = XE(11971),
      eE = XE(12468),
      AE = XE(12477),
      PE = XE(2288);
    const oE = (EE, mE, XE) => Math.max(mE, Math.min(XE, EE)),
      JE = EE => Math.min(EE.width, EE.height) / 720,
      TE = EE => Math.max(.15, EE);
    class yE {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(EE, mE) {
        const XE = Math.hypot(EE.x, EE.y) >= (EE => Math.max(.3, EE))(mE);
        return this.locked ? (this.locked = XE, !1) : XE
      }
    }
    const bE = (EE, mE) => {
        const XE = oE(mE.dtMs, 0, 100),
          uE = XE / 1e3,
          OE = JE(mE.viewport) * (mE.cursorSpeedPercent / 100),
          pE = (0, ME.g)(mE.stick, TE(mE.moveDeadzone)),
          lE = Math.hypot(pE.x, pE.y),
          UE = ((EE, mE, XE) => {
            if (mE < .3) return 0;
            const uE = XE / 350;
            return mE >= .85 ? Math.min(1, EE + uE) : Math.max(0, EE - uE)
          })(EE.speedRamp, lE, XE);
        let DE = EE.x,
          qE = EE.y;
        if (lE > 0) {
          const EE = .45 + .55 * UE,
            XE = mE.context.overInteractive ? .45 : 1,
            CE = 1400 * (EE => {
              const mE = oE(EE, 0, 1);
              return .3 * mE + .7 * mE * mE
            })(lE) * OE * EE * XE;
          DE += pE.x / lE * CE * uE, qE += pE.y / lE * CE * uE
        }
        const CE = Math.hypot(mE.dpad.x, mE.dpad.y);
        if (CE > 0) {
          const EE = 500 * OE;
          DE += mE.dpad.x / CE * EE * uE, qE += mE.dpad.y / CE * EE * uE
        }
        const IE = mE.context.magnetTarget;
        if (IE && lE < .3 && 0 === CE) {
          const EE = ((EE, mE, XE, uE, OE) => {
            const pE = mE.x - EE.x,
              lE = mE.y - EE.y,
              UE = Math.hypot(pE, lE);
            if (0 === UE) return {
              x: 0,
              y: 0
            };
            const DE = Math.min(UE, OE * (1 - uE / .3));
            let qE = pE / UE * DE,
              CE = lE / UE * DE;
            if (uE > 0) {
              const EE = XE.x / uE,
                mE = XE.y / uE,
                OE = qE * EE + CE * mE;
              OE < 0 && (qE -= OE * EE, CE -= OE * mE)
            }
            return {
              x: qE,
              y: CE
            }
          })({
            x: DE,
            y: qE
          }, IE, pE, lE, 120 * JE(mE.viewport) * uE);
          DE += EE.x, qE += EE.y
        }
        return {
          x: oE(DE, 0, Math.max(0, mE.viewport.width - 1)),
          y: oE(qE, 0, Math.max(0, mE.viewport.height - 1)),
          speedRamp: UE
        }
      },
      HE = EE => {
        const mE = (0, ME.g)(EE, .2);
        return 0 !== mE.x || 0 !== mE.y
      },
      hE = (EE, mE) => {
        const XE = (0, ME.g)(EE, .2),
          uE = Math.hypot(XE.x, XE.y);
        if (0 === uE) return {
          x: 0,
          y: 0
        };
        const OE = uE * uE * 1600,
          pE = oE(mE, 0, 100) / 1e3;
        return {
          x: XE.x / uE * OE * pE,
          y: XE.y / uE * OE * pE
        }
      },
      jE = (EE, mE) => "y" === mE ? EE.scrollHeight > EE.clientHeight + 1 : EE.scrollWidth > EE.clientWidth + 1,
      zE = (EE, mE) => {
        if (!jE(EE, mE)) return !1;
        const XE = getComputedStyle(EE),
          uE = "y" === mE ? XE.overflowY : XE.overflowX;
        return "auto" === uE || "scroll" === uE
      },
      QE = (EE, mE, XE) => {
        for (let pE = EE instanceof HTMLElement ? EE : null !== (uE = null === EE || void 0 === EE ? void 0 : EE.parentElement) && void 0 !== uE ? uE : null; pE; pE = pE.parentElement) {
          var uE;
          if (zE(pE, mE)) return pE;
          if (pE === XE) return null
        }
        if (XE) return null;
        const OE = document.scrollingElement;
        return OE instanceof HTMLElement && jE(OE, mE) ? OE : null
      },
      SE = new WeakMap,
      iE = (EE, mE) => {
        const XE = performance.now(),
          uE = SE.get(EE);
        if (uE && uE.axis === mE && XE - uE.atMs < 500 && (!uE.container || uE.container.isConnected)) return uE.container;
        const OE = sE(EE, mE);
        return SE.set(EE, {
          axis: mE,
          atMs: XE,
          container: OE
        }), OE
      },
      sE = (EE, mE) => {
        let XE = zE(EE, mE) ? EE : null,
          uE = XE ? XE.clientWidth * XE.clientHeight : 0;
        for (const OE of EE.querySelectorAll("*")) {
          const EE = OE.clientWidth * OE.clientHeight;
          EE > uE && zE(OE, mE) && (XE = OE, uE = EE)
        }
        return XE
      },
      RE = (EE, mE, XE) => "y" === mE ? XE < 0 ? EE.scrollTop > 0 : EE.scrollTop + EE.clientHeight < EE.scrollHeight - 1 : XE < 0 ? EE.scrollLeft > 0 : EE.scrollLeft + EE.clientWidth < EE.scrollWidth - 1,
      BE = (EE, mE, XE) => {
        "y" === mE ? EE.scrollBy({
          top: XE,
          behavior: "instant"
        }) : EE.scrollBy({
          left: XE,
          behavior: "instant"
        })
      },
      fE = EE => {
        if (!EE || EE === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const mE = EE.getBoundingClientRect(),
          XE = Math.max(0, mE.left),
          uE = Math.max(0, mE.top);
        return new DOMRect(XE, uE, Math.min(window.innerWidth, mE.right) - XE, Math.min(window.innerHeight, mE.bottom) - uE)
      },
      KE = (EE, mE) => EE.left < mE.right && mE.left < EE.right && EE.top < mE.bottom && mE.top < EE.bottom;
    var gE = XE(86),
      WE = XE(1392),
      xE = XE.n(WE),
      NE = XE(1412);
    let FE = 0,
      wE = !1;
    class GE {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(EE) {
        this.element = EE, this.shownKey = "", this.gap = null
      }
      show(EE) {
        const mE = this.element;
        if (!mE) return;
        const XE = EE ? this.keepOnScreen(mE, EE) : null,
          uE = XE ? `${XE.left},${XE.top},${XE.width},${XE.height}` : "";
        if (uE === this.shownKey) return;
        const OE = "" === this.shownKey;
        this.shownKey = uE, mE.classList.toggle("Visible", null !== XE), XE && (mE.classList.toggle("Snap", OE), mE.style.width = `${XE.width}px`, mE.style.height = `${XE.height}px`, mE.style.transform = `translate(${XE.left}px, ${XE.top}px)`, OE && (mE.offsetWidth, mE.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(EE, mE) {
        var XE;
        const uE = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!wE){wE=!0;const EE=document.createElement("div");EE.setAttribute("aria-hidden","true"),EE.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(EE),new ResizeObserver((()=>{FE++})).observe(EE)}return String(FE)})()}`;
        (null === (XE = this.gap) || void 0 === XE ? void 0 : XE.key) !== uE && (this.gap = {
          px: parseFloat(getComputedStyle(EE).paddingLeft) || 0,
          key: uE
        });
        const OE = this.gap.px + 2,
          pE = Math.max(mE.left, OE),
          lE = Math.max(mE.top, OE),
          UE = Math.min(mE.left + mE.width, window.innerWidth - OE),
          DE = Math.min(mE.top + mE.height, window.innerHeight - OE);
        return UE <= pE || DE <= lE ? mE : {
          left: pE,
          top: lE,
          width: UE - pE,
          height: DE - lE
        }
      }
    }
    const vE = EE => {
      let {
        placer: mE,
        className: XE
      } = EE;
      const uE = (0, gE.useCallback)((EE => {
        mE.setElement(EE)
      }), [mE]);
      return (0, NE.jsx)("div", {
        ref: uE,
        className: xE()("PadReticle", XE),
        "aria-hidden": !0
      })
    };
    var nE = XE(12485);
    const VE = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const YE = new class {
      constructor() {
        this.state = VE, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(EE) {
        if (mE = this.state, XE = EE, (mE.visible || XE.visible) && (mE.visible !== XE.visible || mE.x !== XE.x || mE.y !== XE.y || mE.pressed !== XE.pressed)) {
          var mE, XE;
          this.state = EE;
          for (const mE of this.listeners) mE(EE)
        }
      }
      hide() {
        this.set(VE)
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
    };
    var kE = XE(12496);
    const rE = (EE, mE) => {
        let {
          kind: XE,
          holding: uE,
          hasPress: OE,
          hasBack: pE,
          slotHasItem: lE
        } = mE;
        switch (EE) {
          case "primary":
            return "slot" === XE ? "slotPrimary" : "recipe" === XE || "button" === XE ? OE ? "pressPrimary" : "click" : "textField" === XE ? "openKeyboard" : null;
          case "secondary":
            return "slot" === XE ? "slotSecondary" : "button" !== XE && "recipe" !== XE || !OE ? null : "pressSecondary";
          case "quickMove":
            return "slot" === XE && lE ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === XE && lE && !uE ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return uE ? "cancel" : pE ? "pressBack" : "close"
        }
      },
      ZE = EE => {
        const mE = [];
        if (EE.hotbarPicking) return mE.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), mE.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), mE;
        if (EE.holding) "slot" === EE.kind ? (mE.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), mE.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === EE.kind && mE.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), mE.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), mE.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), EE.openButtonCloses && mE.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var XE;
          "slot" === EE.kind && EE.slotHasItem ? (mE.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), mE.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), mE.push({
            actions: ["inventoryQuickMove"],
            labelKey: EE.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), mE.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), mE.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== EE.kind && "recipe" !== EE.kind || !EE.pressHints ? "button" === EE.kind || "recipe" === EE.kind ? mE.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === EE.kind && mE.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (EE.pressHints.primary && mE.push({
            actions: ["inventoryPrimary"],
            labelKey: EE.pressHints.primary
          }), EE.pressHints.secondary && mE.push({
            actions: ["inventorySecondary"],
            labelKey: EE.pressHints.secondary
          }));
          const uE = null === (XE = EE.pressHints) || void 0 === XE ? void 0 : XE.back;
          uE && mE.push({
            actions: ["inventoryClose"],
            labelKey: uE
          });
          const OE = [];
          EE.openButtonCloses && OE.push("inventory"), uE || OE.push("inventoryClose"), OE.length > 0 && mE.push({
            actions: OE,
            labelKey: "inventoryClose"
          })
        }
        return mE.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), EE.hasCategories ? mE.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : EE.hasList && mE.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), mE
      };
    var dE = XE(12502),
      aE = XE(3152);
    class tE {
      constructor(EE) {
        this.probes = EE, this.byContainer = new Map, this.byParent = new Map
      }
      find(EE, mE) {
        const XE = QE(EE, "y", mE);
        if (!XE) return null;
        let uE = this.byContainer.get(XE);
        return uE || (this.probes.push({
          element: XE,
          rect: um(XE.getBoundingClientRect())
        }), uE = {
          container: XE,
          box: fE(XE),
          group: Xm(XE)
        }, this.byContainer.set(XE, uE)), uE
      }
      findForParent(EE, mE) {
        let XE = this.byParent.get(EE);
        return void 0 === XE && (XE = this.find(EE, mE), this.byParent.set(EE, XE)), XE
      }
    }
    const Em = new WeakMap;
    let mm = 0;
    const Xm = EE => {
        let mE = Em.get(EE);
        return mE || (mE = "el:" + mm++, Em.set(EE, mE)), mE
      },
      um = EE => ({
        left: EE.left,
        top: EE.top,
        width: EE.width,
        height: EE.height
      }),
      Om = EE => EE.width > 0 && EE.height > 0,
      pm = (EE, mE) => Om(EE) && EE.left + EE.width > 0 && EE.top + EE.height > 0 && EE.left < mE.width && EE.top < mE.height,
      lm = (EE, mE, XE) => {
        const uE = EE.top + EE.height / 2;
        return pm(EE, mE) && (!XE || uE >= XE.top && uE <= XE.bottom)
      },
      Um = EE => ({
        x: EE.left + EE.width / 2,
        y: EE.top + EE.height / 2
      }),
      Dm = (EE, mE, XE) => EE < 0 ? XE >= 0 ? 0 : mE - 1 : ((EE + XE) % mE + mE) % mE,
      qm = EE => "Left" === EE || "Right" === EE,
      Cm = (EE, mE, XE) => {
        const uE = qm(XE),
          OE = uE ? EE.top : EE.left,
          pE = uE ? EE.height : EE.width,
          lE = uE ? mE.top : mE.left,
          UE = uE ? mE.height : mE.width,
          DE = Math.max(0, Math.max(lE - (OE + pE), OE - (lE + UE)));
        return pE > 1.5 * UE ? {
          gap: DE,
          offset: Math.max(0, lE - OE) + .1 * Math.max(0, OE - lE)
        } : {
          gap: DE,
          offset: Math.abs(lE + UE / 2 - (OE + pE / 2))
        }
      },
      Im = (EE, mE, XE) => {
        const uE = ((EE, mE, XE) => {
          const uE = Um(EE),
            OE = Um(mE),
            pE = qm(XE) ? Math.min(EE.width, mE.width) / 4 : Math.min(EE.height, mE.height) / 4;
          switch (XE) {
            case "Right":
              return OE.x - uE.x >= pE ? Math.max(0, mE.left - (EE.left + EE.width)) : null;
            case "Left":
              return uE.x - OE.x >= pE ? Math.max(0, EE.left - (mE.left + mE.width)) : null;
            case "Down":
              return OE.y - uE.y >= pE ? Math.max(0, mE.top - (EE.top + EE.height)) : null;
            case "Up":
              return uE.y - OE.y >= pE ? Math.max(0, EE.top - (mE.top + mE.height)) : null
          }
        })(EE, mE, XE);
        if (null === uE) return null;
        const OE = Cm(EE, mE, XE);
        return uE + 3 * OE.gap + .5 * OE.offset
      },
      cm = (EE, mE) => mE.visible || null !== mE.scrollGroup && mE.scrollGroup === EE.scrollGroup,
      Lm = (EE, mE, XE, uE) => {
        let OE = null,
          pE = 1 / 0;
        for (const lE of mE) {
          if (lE.key === EE.key || !cm(EE, lE) || !uE(lE)) continue;
          const mE = Im(EE.rect, lE.rect, XE);
          null !== mE && mE < pE && (OE = lE, pE = mE)
        }
        return OE
      },
      Mm = (EE, mE, XE) => {
        const uE = Lm(EE, mE, XE, (() => !0));
        if (!uE || qm(XE) || null === EE.scrollGroup || uE.scrollGroup === EE.scrollGroup) return uE;
        const OE = Lm(EE, mE, XE, (mE => 0 === Cm(EE.rect, mE.rect, XE).gap));
        return null !== OE && void 0 !== OE ? OE : uE
      },
      em = (EE, mE, XE) => {
        let uE = null,
          OE = 1 / 0;
        for (const pE of mE) {
          if (!pE.visible || XE && !XE(pE)) continue;
          const mE = Um(pE.rect),
            lE = Math.hypot(mE.x - EE.x, mE.y - EE.y);
          lE < OE && (uE = pE, OE = lE)
        }
        return uE
      },
      Am = EE => {
        const {
          rect: mE,
          clip: XE
        } = EE;
        if (!XE) return mE;
        const uE = Math.max(mE.left, XE.left),
          OE = Math.max(mE.top, XE.top);
        return {
          left: uE,
          top: OE,
          width: Math.min(mE.left + mE.width, XE.left + XE.width) - uE,
          height: Math.min(mE.top + mE.height, XE.top + XE.height) - OE
        }
      },
      Pm = (EE, mE) => mE.x >= EE.left && mE.x < EE.left + EE.width && mE.y >= EE.top && mE.y < EE.top + EE.height,
      om = (EE, mE) => {
        let XE = null,
          uE = 1 / 0;
        for (const OE of mE) {
          const mE = Am(OE);
          (OE.visible || OE.clip) && Pm(mE, EE) && (mE.width * mE.height < uE && (XE = OE, uE = mE.width * mE.height))
        }
        return XE
      },
      Jm = EE => {
        let mE = null;
        for (const XE of EE) {
          if (!XE.visible) continue;
          if (!mE) {
            mE = XE;
            continue
          }
          const EE = Math.min(mE.rect.height, XE.rect.height) / 2,
            uE = XE.rect.top - mE.rect.top;
          (uE < -EE || Math.abs(uE) <= EE && XE.rect.left < mE.rect.left) && (mE = XE)
        }
        return mE
      },
      Tm = (EE, mE, XE, uE, OE) => {
        const pE = OE % mE,
          lE = Math.floor(OE / mE);
        return {
          left: EE.left + pE * XE,
          top: EE.top + lE * uE,
          width: EE.width,
          height: EE.height
        }
      },
      ym = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      bm = ".LazyLoadedItemWrapper",
      Hm = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      hm = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      jm = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      zm = EE => EE.hasAttribute("data-inven-idx") ? "slot" : EE.hasAttribute("data-recipe-key") ? "recipe" : EE.hasAttribute("data-craft-ingredient") || (0, aE.t)(EE) ? "info" : (0, nE.R)(EE) ? "textField" : "button",
      Qm = (EE, mE) => "slot" === mE ? Number(EE.getAttribute("data-inven-idx")) : null,
      Sm = EE => EE.matches(bm) ? EE.querySelector(Hm) : EE,
      im = EE => {
        var mE, XE;
        return {
          element: EE,
          recipe: null !== (mE = EE && (null === (XE = Sm(EE)) || void 0 === XE ? void 0 : XE.getAttribute("data-recipe-key"))) && void 0 !== mE ? mE : null
        }
      },
      sm = EE => {
        const mE = Sm(EE);
        if (!mE) return {
          kind: "pending",
          idx: null
        };
        const XE = zm(mE);
        return {
          kind: XE,
          idx: Qm(mE, XE)
        }
      },
      Rm = EE => {
        const mE = [];
        for (const [XE, uE] of hm) {
          EE.matches(uE) && mE.push([XE, EE]);
          for (const OE of EE.querySelectorAll(uE)) mE.push([XE, OE])
        }
        return mE
      },
      Bm = (EE, mE) => {
        for (const [XE, uE] of EE)
          if (uE.contains(mE)) return XE;
        return "other"
      },
      fm = (EE, mE, XE, uE, OE, pE, lE, UE) => {
        var DE;
        const qE = EE.children,
          CE = um(qE[0].getBoundingClientRect()),
          IE = [{
            element: qE[0],
            rect: CE
          }];
        if (pE.push(IE[0]), 0 === CE.width || 0 === CE.height) return;
        let cE = 1;
        for (; cE < qE.length && Math.abs(qE[cE].getBoundingClientRect().top - CE.top) < 1;) cE++;
        const LE = EE => {
            const mE = {
              element: qE[EE],
              rect: um(qE[EE].getBoundingClientRect())
            };
            return pE.push(mE), IE.push(mE), mE.rect
          },
          ME = cE > 1 ? LE(1).left - CE.left : CE.width,
          eE = qE.length > cE ? LE(cE).top - CE.top : CE.height,
          AE = lE.find(EE, mE);
        let PE = null;
        if (AE) {
          var oE;
          const {
            container: EE,
            box: mE
          } = AE;
          PE = null !== (oE = UE.get(EE)) && void 0 !== oE ? oE : null, PE || (PE = {
            top: EE.scrollTop,
            left: EE.scrollLeft,
            box: mE,
            viewport: uE,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, UE.set(EE, PE)), PE.probes.push(...IE)
        }
        const JE = OE.length;
        for (let HE = 0; HE < qE.length; HE++) {
          var TE, yE, bE;
          const EE = qE[HE],
            mE = Tm(CE, cE, ME, eE, HE),
            pE = EE.firstElementChild ? EE.querySelector(Hm) : null,
            lE = pE ? zm(pE) : "pending";
          OE.push({
            key: Xm(EE),
            rect: mE,
            panel: XE,
            scrollGroup: null !== (TE = null === AE || void 0 === AE ? void 0 : AE.group) && void 0 !== TE ? TE : null,
            visible: lm(mE, uE, null === AE || void 0 === AE ? void 0 : AE.box),
            clip: null !== (yE = null === AE || void 0 === AE ? void 0 : AE.box) && void 0 !== yE ? yE : null,
            element: EE,
            kind: lE,
            idx: pE ? Qm(pE, lE) : null,
            scrollContainer: null !== (bE = null === AE || void 0 === AE ? void 0 : AE.container) && void 0 !== bE ? bE : null
          })
        }
        null === (DE = PE) || void 0 === DE || DE.targets.push(...OE.slice(JE))
      },
      Km = EE => EE instanceof Element && null !== EE.closest(bm),
      gm = EE => null !== EE.scrollContainer && Km(EE.element);
    class Wm {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(EE, mE, XE, uE) {
        this.latched = {
          source: EE,
          focusKey: mE,
          sinceMs: XE,
          hold: {
            id: ++this.presses,
            holdMs: uE
          }
        }
      }
      update(EE, mE, XE) {
        const uE = this.latched;
        return uE ? EE && mE === uE.focusKey ? XE - uE.sinceMs < uE.hold.holdMs ? null : (this.latched = null, uE.source) : (this.latched = null, null) : null
      }
      getHold() {
        var EE, mE;
        return null !== (EE = null === (mE = this.latched) || void 0 === mE ? void 0 : mE.hold) && void 0 !== EE ? EE : null
      }
      reset() {
        this.latched = null
      }
    }
    var xm = XE(12504);
    const Nm = {
        kind: "none"
      },
      Fm = EE => ({
        x: EE.clientX,
        y: EE.clientY
      }),
      wm = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class Gm {
      constructor() {
        this.hovered = Nm, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(EE, mE, XE, uE, OE) {
        const pE = null !== mE ? {
            kind: "slot",
            idx: mE
          } : XE ? {
            kind: "element",
            element: XE
          } : Nm,
          lE = `${OE}|${Math.round(uE.clientX)},${Math.round(uE.clientY)}`,
          UE = (DE = this.hovered, qE = pE, "slot" === DE.kind && "slot" === qE.kind ? DE.idx === qE.idx : "element" === DE.kind && "element" === qE.kind ? DE.element === qE.element : DE.kind === qE.kind);
        var DE, qE;
        if (UE && lE === this.signature) return;
        const CE = !UE || OE !== this.holding || "" === this.signature;
        this.signature = lE, this.holding = OE, this.lastPoint = uE;
        const IE = this.hovered;
        if (this.hovered = pE, "slot" === pE.kind) return this.leaveElement(IE, null, uE), void(CE ? EE.hover(pE.idx, uE) : EE.moveTo(uE));
        if (UE) return void("element" === pE.kind ? (0, nE.t)(pE.element, pE.element, Fm(uE)) : EE.hover(null, uE));
        EE.hover(null, uE);
        const cE = "element" === pE.kind ? pE.element : null;
        "element" === IE.kind ? (0, nE.t)(IE.element, cE, Fm(uE)) : cE && (0, nE.t)(null, cE, Fm(uE))
      }
      invalidate() {
        this.signature = ""
      }
      clear(EE) {
        const mE = this.hovered;
        this.hovered = Nm, this.signature = "", "none" !== mE.kind && (this.leaveElement(mE, null, this.lastPoint), EE && "slot" === mE.kind && EE.hover(null, this.lastPoint))
      }
      leaveElement(EE, mE, XE) {
        "element" === EE.kind && (0, nE.t)(EE.element, mE, Fm(XE))
      }
    }
    class nm {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(EE, mE) {
        HE(EE) && (this.lastTiltedMs = mE)
      }
      allowsClick(EE) {
        return EE - this.lastTiltedMs > 150
      }
    }
    class Vm {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(EE) {
        return 0 !== (0, ME.g)(EE, .2).y
      }
      step(EE, mE, XE) {
        EE !== this.container && (this.container = EE, this.remainder = 0);
        const uE = hE(mE, XE).y;
        if (0 === uE) return this.remainder = 0, !1;
        const OE = this.remainder + uE,
          pE = Math.trunc(OE);
        if (this.remainder = OE - pE, 0 === pE) return !1;
        const lE = EE.scrollTop;
        return EE.scrollTop = lE + pE, EE.scrollTop !== lE
      }
      current() {
        var EE;
        return null !== (EE = this.container) && void 0 !== EE && EE.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var Ym = XE(12508);
    const km = "[data-pad-inventory-default]",
      rm = ".HotBarGameItemsContainer .InvenItem.Selected",
      Zm = {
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
      dm = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      am = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      tm = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      EX = [...am, ...tm],
      mX = () => {
        return EE = (0, CE.g)("inventory"), !EX.map(CE.g).includes(EE) && !(0, ME.B)(EE);
        var EE
      },
      XX = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      uX = (EE, mE) => {
        const XE = !(null === mE || void 0 === mE || !mE.isHolding());
        return function(EE, mE) {
          const XE = EE.find((EE => EE.visible && mE(EE)));
          if (XE) return XE;
          for (var uE = arguments.length, OE = new Array(uE > 2 ? uE - 2 : 0), pE = 2; pE < uE; pE++) OE[pE - 2] = arguments[pE];
          for (const lE of OE) {
            const mE = Jm(EE.filter(lE));
            if (mE) return mE
          }
          return Jm(EE)
        }(EE, (EE => {
          const {
            element: mE
          } = EE;
          return mE.matches(km) || null !== mE.querySelector(km) || mE.matches(rm)
        }), (EE => "slot" === EE.kind ? XE || null !== EE.idx && !(null === mE || void 0 === mE || !mE.hasItemAt(EE.idx)) : "recipe" === EE.kind || "pending" === EE.kind), (EE => "slot" === EE.kind || "button" === EE.kind))
      };
    class OX {
      constructor() {
        this.set = null, this.observer = new MutationObserver((EE => {
          EE.some((EE => !Km(EE.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = EE => {
          this.scrolled(EE.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const EE = [],
              mE = [];
            let XE = !1;
            const uE = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              OE = new Map,
              pE = new tE(mE);
            for (const IE of document.querySelectorAll(ym)) {
              const CE = Rm(IE);
              XE ||= null !== IE.querySelector(".CreativeCategoryTab");
              for (const XE of IE.querySelectorAll(`${bm}:first-child`)) {
                const lE = XE.parentElement;
                fm(lE, IE, Bm(CE, lE), uE, EE, mE, pE, OE)
              }
              for (const XE of IE.querySelectorAll(Hm)) {
                var lE, UE, DE, qE;
                if (XE.closest(bm) || XE.closest("[data-pad-ignore]")) continue;
                const cE = null === (lE = XE.parentElement) || void 0 === lE ? void 0 : lE.closest(Hm);
                if (cE && IE.contains(cE)) continue;
                const LE = zm(XE),
                  ME = Qm(XE, LE);
                if (-1 === ME) continue;
                const eE = um(XE.getBoundingClientRect());
                mE.push({
                  element: XE,
                  rect: eE
                });
                const AE = pE.findForParent(XE.parentElement, IE),
                  PE = AE && !OE.has(AE.container) ? AE : null;
                (PE ? Om(eE) : pm(eE, uE)) && EE.push({
                  key: Xm(XE),
                  rect: eE,
                  panel: Bm(CE, XE),
                  scrollGroup: null !== (UE = null === PE || void 0 === PE ? void 0 : PE.group) && void 0 !== UE ? UE : null,
                  visible: lm(eE, uE, null === PE || void 0 === PE ? void 0 : PE.box),
                  clip: null !== (DE = null === PE || void 0 === PE ? void 0 : PE.box) && void 0 !== DE ? DE : null,
                  element: XE,
                  kind: LE,
                  idx: ME,
                  scrollContainer: null !== (qE = null === PE || void 0 === PE ? void 0 : PE.container) && void 0 !== qE ? qE : null
                })
              }
            }
            for (const [IE, cE] of OE) cE.holdsOthers = mE.some((EE => EE.element !== IE && IE.contains(EE.element) && !EE.element.closest(bm)));
            const CE = new Map;
            for (const IE of EE) CE.set(IE.element, IE);
            return {
              targets: EE,
              byElement: CE,
              hasCategories: XE,
              probes: mE,
              scrollers: OE
            }
          })(), this.observer.disconnect();
          for (const EE of document.querySelectorAll(ym)) this.observer.observe(EE, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(EE) {
        !this.set || EE instanceof Element && ((EE, mE) => {
          const XE = EE.scrollers.get(mE);
          if (!XE || XE.holdsOthers || mE.scrollLeft !== XE.left) return !1;
          const uE = mE.scrollTop - XE.top;
          if (0 === uE) return !0;
          XE.top = mE.scrollTop;
          for (const OE of XE.probes) OE.rect.top -= uE;
          for (const OE of XE.targets) OE.rect.top -= uE, OE.visible = lm(OE.rect, XE.viewport, XE.box);
          return !0
        })(this.set, EE) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((EE => {
          return mE = EE.rect, XE = EE.element.getBoundingClientRect(), !(mE.left === XE.left && mE.top === XE.top && mE.width === XE.width && mE.height === XE.height);
          var mE, XE
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const pX = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(ME.u.map((EE => [EE, (0, eE.d)(ME.x)]))), this.stickRepeat = new ME.d((0, eE.d)(ME.Z)), this.pageUpTimer = (0, eE.d)(ME.V), this.pageDownTimer = (0, eE.d)(ME.V), this.stickGate = new yE, this.pointer = null, this.activePress = null, this.dropLatch = new Wm, this.scroller = new Vm, this.scrollStickClick = new nm, this.hover = new Gm, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new GE, this.targets = new OX, this.hasCategories = !1, this.wasShowing = !1, this.state = xm.b, this.isActive = () => (0, dE.i)(), this.isShowing = () => "inventory" === IE.e.getActiveConsumerName() && (0, LE.m)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, dE.e)()), (0, dE.i)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var EE;
            this.reopenSlotIdx = null !== (EE = this.focused ? sm(this.focused).idx : null) && void 0 !== EE ? EE : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, dE.s)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = EE => {
            (0, UE.unstable_batchedUpdates)((() => {
              this.frame(EE)
            }))
          }, this.shouldBlockRealPointer = EE => EE.isTrusted && !(0, PE.p)(EE) && this.isShowing(), this.noteRealPointer = EE => {
            EE instanceof MouseEvent && EE.isTrusted && !(0, PE.p)(EE) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = EE.clientX, this.lastRealPointer.y = EE.clientY)
          }, this.wakePressActs = EE => {
            var mE;
            return EE === (0, CE.g)("inventoryClose") ? !(null !== (mE = (0, dE.e)()) && void 0 !== mE && mE.isHolding()) : !(EE !== (0, CE.g)("inventory") || !mX()) || ((0, ME.B)(EE) ? this.isNavButton(EE) : tm.some((mE => (0, CE.g)(mE) === EE)))
          }
        }
        frame(EE) {
          var mE, XE, uE, OE, pE;
          const lE = (0, dE.e)();
          if (!(0, LE.m)()) return void(this.wasShowing && (this.endInteraction(lE), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), EE.wokeDevice && this.focusWakePointer(!(null === lE || void 0 === lE || !lE.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, cE.i)().inventoryNavigation || this.pointer || this.engagePointer();
          const UE = performance.now();
          this.handleNavigation(EE, UE), this.handlePanels(EE), this.handlePaging(EE, UE), this.handleScroll(EE), this.handleButtons(EE, UE, lE), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const DE = this.ensureFocus(),
            qE = this.focusContext(lE);
          this.ring.show(DE);
          const IE = "slot" === qE.kind ? qE.idx : null,
            ME = null !== (mE = null === (XE = qE.actionElement) || void 0 === XE ? void 0 : XE.querySelector(".DoCraftItem")) && void 0 !== mE ? mE : qE.actionElement;
          this.pointer ? (this.hover.sync(lE, IE, ME, ((EE, mE) => {
            const XE = mE ? wm() : 0;
            return {
              clientX: EE.x - XE,
              clientY: EE.y - XE
            }
          })(this.pointer, qE.holding), qE.holding), YE.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: EE.isHeld((0, CE.g)("inventoryPrimary"))
          })) : DE && this.focused && this.hover.sync(lE, IE, ME, ((EE, mE) => {
            if (!mE) return {
              clientX: EE.left + EE.width - 10,
              clientY: EE.top + EE.height / 2 - 10
            };
            const XE = wm();
            return {
              clientX: EE.left + EE.width / 2 - XE,
              clientY: EE.top + EE.height / 2 - XE
            }
          })(DE, qE.holding), qE.holding), this.publishState({
            showing: !0,
            kind: qE.kind,
            holding: qE.holding,
            slotHasItem: qE.slotHasItem,
            pressHints: null !== (uE = null === (OE = qE.press) || void 0 === OE ? void 0 : OE.hints) && void 0 !== uE ? uE : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && gm(this.focusTarget),
            openButtonCloses: mX(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === qE.kind && !(null === (pE = qE.actionElement) || void 0 === pE || !pE.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(EE) {
          var mE;
          const XE = (0, LE.e)();
          if (!XE) return;
          this.targets.revalidate();
          const uE = this.getTargets().targets;
          this.setFocus(null !== (mE = om(XE, uE)) && void 0 !== mE ? mE : EE ? em(XE, uE, (EE => {
            let {
              rect: mE
            } = EE;
            const uE = Math.max(mE.left - XE.x, 0, XE.x - (mE.left + mE.width)),
              OE = Math.max(mE.top - XE.y, 0, XE.y - (mE.top + mE.height));
            return Math.hypot(uE, OE) <= Math.min(mE.width, mE.height) / 2
          })) : null, !1), "cursor" === (0, cE.i)().inventoryNavigation && (this.pointer = {
            x: XE.x,
            y: XE.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const EE = this.lastRealPointer;
          if (!EE || "keyboardMouse" !== DE.e.get("activeInputDevice")) return;
          const mE = document.elementFromPoint(EE.x, EE.y);
          mE && (0, nE.t)(null, mE, EE)
        }
        endInteraction(EE) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const mE of this.dpadTimers.values()) mE.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(EE), this.ring.hide(), this.releasePointer(), this.publishState(xm.b)
        }
        getTargets() {
          const EE = this.targets.get();
          return this.hasCategories = EE.hasCategories, EE
        }
        currentTarget() {
          var EE;
          return this.focused && null !== (EE = this.getTargets().byElement.get(this.focused)) && void 0 !== EE ? EE : null
        }
        readFocusRect() {
          const EE = this.focused;
          if (null === EE || void 0 === EE || !EE.isConnected || !EE.closest(ym)) return null;
          const mE = EE.getBoundingClientRect();
          return mE.width > 0 && mE.height > 0 ? {
            left: mE.left,
            top: mE.top,
            width: mE.width,
            height: mE.height
          } : null
        }
        ensureFocus() {
          const EE = this.readFocusRect();
          if (EE || this.pointer) return EE;
          const {
            targets: mE,
            byElement: XE
          } = this.getTargets();
          let uE = null,
            OE = !1;
          if (this.lastRect) uE = em(Um(this.lastRect), mE);
          else {
            var pE, lE;
            const EE = ((EE, mE) => {
                const XE = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return XE ? uX(EE.filter((EE => XE.contains(EE.element))), mE) : null
              })(mE, (0, dE.e)()),
              UE = mE.find((EE => null !== EE.idx && EE.idx === this.reopenSlotIdx)),
              DE = document.querySelector(rm);
            OE = null !== EE || void 0 !== UE, uE = null !== (pE = null !== (lE = null !== EE && void 0 !== EE ? EE : UE) && void 0 !== lE ? lE : DE && XE.get(DE)) && void 0 !== pE ? pE : Jm(mE)
          }
          return this.setFocus(uE, OE), this.lastRect
        }
        setFocus(EE) {
          let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          EE && (this.focused = EE.element, this.focusTarget = EE, this.panelMemory.set(EE.panel, EE.element), mE && EE.scrollContainer && ((EE, mE) => {
            const XE = EE.getBoundingClientRect(),
              uE = fE(mE),
              OE = mE.scrollTop;
            return XE.top < uE.top ? mE.scrollTop -= uE.top - XE.top : XE.bottom > uE.bottom && (mE.scrollTop += XE.bottom - uE.bottom), mE.scrollTop !== OE
          })(EE.element, EE.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, cE.i)().inventoryNavigation) {
              if (this.lastRect) {
                const EE = Um(this.lastRect);
                this.pointer = {
                  x: EE.x,
                  y: EE.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const EE = this.lastRect ? Um(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: EE.x,
            y: EE.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, YE.hide()
        }
        hoverAtPointer() {
          var EE;
          const mE = om(this.pointer, this.getTargets().targets);
          this.focusTarget = mE, (null === mE || void 0 === mE ? void 0 : mE.element) !== this.focused && (this.focused = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.element) && void 0 !== EE ? EE : null, mE && (this.panelMemory.set(mE.panel, mE.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(EE, mE) {
          const XE = this.focusTarget,
            uE = XE && (0, cE.i)().cursorMagnetism ? Um(Am(XE)) : null;
          this.pointer = bE(this.pointer, {
            stick: EE.leftStick,
            moveDeadzone: (0, cE.i)().moveDeadzone,
            dpad: mE,
            dtMs: EE.dtMs,
            cursorSpeedPercent: (0, cE.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: uE
            }
          })
        }
        move(EE) {
          this.targets.revalidate();
          const mE = this.currentTarget();
          mE && this.setFocus(Mm(mE, this.getTargets().targets, EE))
        }
        step(EE) {
          const mE = this.pointer;
          if (mE && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((EE, mE, XE) => {
            var uE;
            const OE = {
              key: "",
              rect: {
                left: EE.x,
                top: EE.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (uE = Mm(OE, mE, XE)) && void 0 !== uE ? uE : em(EE, mE)
          })(mE, this.getTargets().targets, EE));
          this.move(EE)
        }
        isNavButton(EE) {
          return !am.some((mE => (0, CE.g)(mE) === EE)) && !(EE === (0, CE.g)("inventory") && mX())
        }
        handleNavigation(EE, mE) {
          const XE = (0, cE.i)().inventoryNavigation,
            uE = {
              x: 0,
              y: 0
            };
          let OE = null;
          for (const DE of ME.u) {
            const pE = this.isNavButton(DE) && EE.isHeld(DE);
            pE && (uE.x += Zm[DE].x, uE.y += Zm[DE].y), this.dpadTimers.get(DE).update(pE, mE) && "cursor" !== XE && (OE ??= DE)
          }
          const pE = this.stickGate.update(EE.leftStick, (0, cE.i)().moveDeadzone);
          if (OE && (this.step(OE), this.stickGate.lock()), "slot" !== XE) {
            const mE = ((EE, mE, XE, uE) => "hybrid" !== EE ? "cursor" === EE : !uE && (mE || XE))(XE, null !== this.pointer, pE, null !== OE);
            return mE && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(EE, "cursor" === XE ? uE : {
              x: 0,
              y: 0
            }))
          }
          const lE = (0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone),
            UE = this.stickRepeat.update(pE ? (0, ME._)(lE) : null, mE);
          UE && this.move(UE)
        }
        applyCategoryPlace() {
          const EE = this.placeAfterCategory;
          if (!EE) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const mE = em(Um(EE.rect), this.getTargets().targets, (mE => mE.scrollGroup === EE.scrollGroup));
          this.setFocus(mE, !1)
        }
        applyFocusRequest() {
          const EE = (0, dE.s)();
          EE && (this.targets.invalidate(), this.setFocus((0, dE.b)(this.getTargets().targets, EE)))
        }
        handlePanels(EE) {
          var mE, XE, uE;
          const OE = EE.wasPressed((0, CE.g)("inventoryPanelPrevious")),
            pE = EE.wasPressed((0, CE.g)("inventoryPanelNext"));
          if (!OE && !pE) return;
          const {
            targets: lE
          } = this.getTargets(), UE = (DE = ((EE, mE) => {
            const XE = [];
            for (const OE of EE) OE.visible && !XE.includes(OE.panel) && XE.push(OE.panel);
            const uE = EE => {
              const uE = mE.indexOf(EE);
              return -1 === uE ? mE.length + XE.indexOf(EE) : uE
            };
            return XE.sort(((EE, mE) => uE(EE) - uE(mE)))
          })(lE, jm), qE = null !== (mE = null === (XE = this.focusTarget) || void 0 === XE ? void 0 : XE.panel) && void 0 !== mE ? mE : null, IE = pE ? 1 : -1, 0 === DE.length ? null : DE[Dm(null === qE ? -1 : DE.indexOf(qE), DE.length, IE)]);
          var DE, qE, IE;
          if (null === UE) return;
          const cE = this.panelMemory.get(UE),
            LE = lE.filter((EE => EE.panel === UE)),
            ME = null !== (uE = LE.find((EE => EE.element === cE && EE.visible))) && void 0 !== uE ? uE : uX(LE, (0, dE.e)());
          this.setFocus(ME)
        }
        handlePaging(EE, mE) {
          const XE = (0, CE.g)("menuPageUp"),
            uE = (0, CE.g)("menuPageDown"),
            OE = this.pageUpTimer.update(EE.isHeld(XE), mE),
            pE = this.pageDownTimer.update(EE.isHeld(uE), mE);
          if (!OE && !pE) return;
          const lE = pE ? 1 : -1;
          if (!EE.wasPressed(pE ? uE : XE) && this.hasCategories) return;
          if ((EE => {
              const mE = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === mE.length) return !1;
              const XE = mE.findIndex((EE => EE.classList.contains("Selected"))),
                uE = mE[Dm(XE, mE.length, EE)];
              return (0, nE.p)(uE, (0, nE.D)(uE)), !0
            })(lE)) {
            var UE, DE;
            this.targets.invalidate();
            const EE = null !== (UE = null === (DE = this.focusTarget) || void 0 === DE ? void 0 : DE.scrollGroup) && void 0 !== UE ? UE : null,
              mE = this.readFocusRect();
            return void(this.placeAfterCategory = null !== EE && mE && !this.pointer ? {
              rect: mE,
              scrollGroup: EE
            } : null)
          }
          const {
            targets: qE
          } = this.getTargets(), IE = this.currentTarget(), cE = IE && gm(IE) ? IE : qE.find((EE => gm(EE) && EE.visible));
          if (!cE) return;
          const LE = ((EE, mE, XE, uE) => {
            if (null === EE.scrollGroup) return null;
            const OE = Um(EE.rect),
              pE = OE.x,
              lE = OE.y + ("Down" === XE ? uE : -uE);
            let UE = null,
              DE = 1 / 0;
            for (const qE of mE) {
              if (qE.scrollGroup !== EE.scrollGroup || qE.key === EE.key) continue;
              const mE = Um(qE.rect);
              if ("Down" === XE ? mE.y <= OE.y : mE.y >= OE.y) continue;
              const uE = Math.hypot(mE.x - pE, mE.y - lE);
              uE < DE && (UE = qE, DE = uE)
            }
            return UE
          })(cE, qE, lE > 0 ? "Down" : "Up", cE.scrollContainer.clientHeight);
          this.setFocus(null !== LE && void 0 !== LE ? LE : cE)
        }
        handleScroll(EE) {
          var mE, XE, uE, OE, pE, lE;
          if (!this.scroller.isScrolling(EE.rightStick)) return void this.scroller.reset();
          const {
            targets: UE
          } = this.getTargets(), DE = this.pointer, qE = !DE && this.focusTarget && gm(this.focusTarget) ? this.focusTarget.scrollContainer : null, CE = DE && (null === (mE = UE.find((EE => EE.clip && Pm(EE.clip, DE)))) || void 0 === mE ? void 0 : mE.scrollContainer), IE = null !== (XE = null !== (uE = null !== (OE = this.scroller.current()) && void 0 !== OE ? OE : CE) && void 0 !== uE ? uE : qE) && void 0 !== XE ? XE : null === (pE = UE.find(gm)) || void 0 === pE ? void 0 : pE.scrollContainer;
          if (!IE || !this.scroller.step(IE, EE.rightStick, EE.dtMs)) return;
          this.targets.scrolled(IE);
          const cE = DE || (null === (lE = this.focusTarget) || void 0 === lE ? void 0 : lE.scrollContainer) !== IE ? null : this.readFocusRect();
          if (!cE) return;
          const LE = fE(IE),
            ME = Um(cE);
          if (ME.y < LE.top || ME.y > LE.bottom) {
            const EE = this.focusTarget.scrollGroup,
              mE = em(ME, this.getTargets().targets, (mE => mE.scrollGroup === EE));
            this.setFocus(mE, !1)
          }
        }
        focusContext(EE) {
          const {
            kind: mE,
            idx: XE
          } = this.focused ? sm(this.focused) : {
            kind: null,
            idx: null
          }, uE = this.focused ? Sm(this.focused) : null, OE = uE ? (0, Ym.e)(uE) : null;
          return {
            kind: mE,
            idx: XE,
            actionElement: uE,
            press: OE,
            hasPress: null !== OE,
            hasBack: !(null === OE || void 0 === OE || !OE.back),
            holding: EE.isHolding(),
            slotHasItem: null !== XE && EE.hasItemAt(XE)
          }
        }
        handleButtons(EE, mE, XE) {
          var uE, OE;
          if (!this.activePress || EE.isHeld(this.activePress.button) && (uE = this.activePress.target, OE = this.focused, null !== uE.recipe ? im(OE).recipe === uE.recipe : OE === uE.element) || this.releasePress(), this.scrollStickClick.update(EE.rightStick, mE), !this.handleHotbarPick(EE, XE)) {
            for (const [uE, OE] of dm) {
              const pE = (0, CE.g)(OE);
              if (!EE.wasPressed(pE) || "openButton" === uE && !mX()) continue;
              if ("RS" === pE && !this.scrollStickClick.allowsClick(mE)) continue;
              const lE = this.focusContext(XE),
                UE = rE(uE, lE);
              UE && this.runIntent(UE, lE, pE, XE)
            }
            this.handleDrop(EE, mE, XE)
          }
        }
        handleHotbarPick(EE, mE) {
          const XE = this.hotbarPick;
          if (!XE) return !1;
          const uE = EE.wasPressed((0, CE.g)("inventoryPrimary")) || EE.wasPressed((0, CE.g)("inventoryHotbarSwap"));
          if (!uE && !EE.wasPressed((0, CE.g)("inventoryClose")) && !mE.isHolding()) return !(EE.wasPressed((0, CE.g)("inventory")) && mX());
          const OE = this.focusTarget;
          uE && "hotbar" === (null === OE || void 0 === OE ? void 0 : OE.panel) && null !== OE.idx && OE.idx !== XE.idx && (mE.swapWithHotbar(OE.idx, XE.idx), this.afterAction()), this.hotbarPick = null;
          const pE = XE.element.isConnected ? this.getTargets().byElement.get(XE.element) : void 0;
          return pE && this.setFocus(pE), !0
        }
        startHotbarPick(EE) {
          var mE;
          const {
            targets: XE,
            byElement: uE
          } = this.getTargets(), OE = document.querySelector(rm), pE = null !== (mE = OE && uE.get(OE)) && void 0 !== mE ? mE : XE.find((EE => "hotbar" === EE.panel));
          pE && this.focused && (this.hotbarPick = {
            idx: EE,
            element: this.focused
          }, this.setFocus(pE))
        }
        focusKey() {
          return this.focused ? Xm(this.focused) : null
        }
        handleDrop(EE, mE, XE) {
          const uE = (0, CE.g)("inventoryDrop");
          if (EE.wasPressed(uE)) {
            const EE = (OE = this.focusContext(XE)).holding ? {
              kind: "held"
            } : "slot" === OE.kind && OE.slotHasItem && null !== OE.idx ? {
              kind: "slot",
              idx: OE.idx
            } : null;
            return void(EE && (this.dropFrom(EE, !1, XE), this.dropLatch.press(EE, this.focusKey(), mE, AE.b[(0, cE.i)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var OE;
          const pE = this.dropLatch.update(EE.isHeld(uE), this.focusKey(), mE);
          pE && ((EE, mE, XE) => "held" === EE.kind ? mE : !mE && XE(EE.idx))(pE, XE.isHolding(), XE.hasItemAt) && (this.dropFrom(pE, !0, XE), this.afterAction())
        }
        dropFrom(EE, mE, XE) {
          "held" === EE.kind ? XE.dropHeld(mE, this.slotPoint()) : XE.dropSlot(EE.idx, mE)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (EE => {
            const mE = Um(EE);
            return {
              clientX: mE.x,
              clientY: mE.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(EE, mE, XE, uE) {
          const OE = mE.idx,
            pE = mE.actionElement;
          switch (pE && XX.has(EE) && (0, PE.x)(pE), EE) {
            case "slotPrimary":
              uE.primary(OE, this.slotPoint());
              break;
            case "slotSecondary":
              uE.secondary(OE, this.slotPoint());
              break;
            case "slotQuickMove":
              uE.quickMove(OE, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(OE);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(mE.press, "pressPrimary" === EE ? "primary" : "secondary", XE);
              break;
            case "click":
              (0, nE.p)(pE, (0, nE.D)(pE));
              break;
            case "openKeyboard":
              (0, nE.R)(pE) && (0, nE.P)(pE);
              break;
            case "pressBack":
              mE.press.back();
              break;
            case "cancel":
              uE.cancel();
              break;
            case "close":
              return this.releasePress(), void uE.close()
          }
          this.afterAction()
        }
        startPress(EE, mE, XE) {
          this.releasePress(), EE.press(mE) && (this.activePress = {
            handlers: EE,
            button: XE,
            target: im(this.focused)
          })
        }
        releasePress() {
          var EE, mE, XE;
          null === (EE = this.activePress) || void 0 === EE || null === (mE = (XE = EE.handlers).release) || void 0 === mE || mE.call(XE), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(EE) {
          ((EE, mE) => {
            var XE, uE, OE, pE, lE, UE;
            return EE.showing === mE.showing && EE.kind === mE.kind && EE.holding === mE.holding && EE.slotHasItem === mE.slotHasItem && (null === (XE = EE.pressHints) || void 0 === XE ? void 0 : XE.primary) === (null === (uE = mE.pressHints) || void 0 === uE ? void 0 : uE.primary) && (null === (OE = EE.pressHints) || void 0 === OE ? void 0 : OE.secondary) === (null === (pE = mE.pressHints) || void 0 === pE ? void 0 : pE.secondary) && (null === (lE = EE.pressHints) || void 0 === lE ? void 0 : lE.back) === (null === (UE = mE.pressHints) || void 0 === UE ? void 0 : UE.back) && EE.hasCategories === mE.hasCategories && EE.hasList === mE.hasList && EE.openButtonCloses === mE.openButtonCloses && EE.steppingSlots === mE.steppingSlots && EE.hotbarPicking === mE.hotbarPicking && EE.quickMoveToHotbar === mE.quickMoveToHotbar && EE.dropStackHold === mE.dropStackHold
          })(EE, this.state) || (this.state = EE, qE.n.DI(xm.c, EE))
        }
      },
      lX = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var UX = XE(12513),
      DX = XE(452),
      qX = XE(2200),
      CX = XE(1394),
      IX = XE(1401),
      cX = XE(2656),
      LX = XE(4300),
      MX = XE(4274),
      eX = XE(12004);
    const AX = "[data-pad-secondary]",
      PX = EE => EE instanceof HTMLElement && (0, aE.p)(EE) && !(0, aE.t)(EE),
      oX = EE => {
        const mE = EE.querySelector(AX);
        if (mE && PX(mE)) return mE;
        for (const OE of null !== (XE = null === (uE = EE.parentElement) || void 0 === uE ? void 0 : uE.children) && void 0 !== XE ? XE : []) {
          var XE, uE;
          if (OE !== EE && OE.matches(AX) && PX(OE)) return OE
        }
        return null
      },
      JX = (EE, mE, XE, uE) => Math.max(0, Math.max(EE, XE) - Math.min(mE, uE)),
      TX = (EE, mE, XE, uE) => Math.max(0, Math.min(mE, uE) - Math.max(EE, XE)),
      yX = (EE, mE, XE) => {
        const uE = (EE.left + EE.right) / 2,
          OE = (EE.top + EE.bottom) / 2,
          pE = (mE.left + mE.right) / 2,
          lE = (mE.top + mE.bottom) / 2;
        if ("Left" === XE || "Right" === XE) {
          const UE = "Right" === XE ? 1 : -1;
          return {
            forwardGap: "Right" === XE ? mE.left - EE.right : EE.left - mE.right,
            centreForward: (pE - uE) * UE,
            sidewaysGap: JX(EE.top, EE.bottom, mE.top, mE.bottom),
            sidewaysOverlap: TX(EE.top, EE.bottom, mE.top, mE.bottom),
            centreSideways: Math.abs(lE - OE),
            startSideways: Math.abs(mE.top - EE.top),
            fromSidewaysSize: EE.bottom - EE.top,
            toSidewaysSize: mE.bottom - mE.top,
            toLength: mE.right - mE.left
          }
        }
        const UE = "Down" === XE ? 1 : -1;
        return {
          forwardGap: "Down" === XE ? mE.top - EE.bottom : EE.top - mE.bottom,
          centreForward: (lE - OE) * UE,
          sidewaysGap: JX(EE.left, EE.right, mE.left, mE.right),
          sidewaysOverlap: TX(EE.left, EE.right, mE.left, mE.right),
          centreSideways: Math.abs(pE - uE),
          startSideways: Math.abs(mE.left - EE.left),
          fromSidewaysSize: EE.right - EE.left,
          toSidewaysSize: mE.right - mE.left,
          toLength: mE.bottom - mE.top
        }
      },
      bX = EE => EE.centreForward > .5 && EE.forwardGap >= -EE.toLength / 2,
      HX = EE => {
        const mE = EE.sidewaysOverlap > 0 ? 0 : 2 * EE.fromSidewaysSize,
          XE = EE.fromSidewaysSize > 1.5 * EE.toSidewaysSize ? EE.startSideways : EE.centreSideways;
        return Math.max(0, EE.forwardGap) + 3 * EE.sidewaysGap + mE + .1 * XE
      },
      hX = (EE, mE) => TX(EE.top, EE.bottom, mE.top, mE.bottom) > 0 || mE.bottom - mE.top > mE.right - mE.left,
      jX = (EE, mE, XE, uE, OE, pE) => {
        const lE = OE ? QX(EE, mE, XE, OE) : new Set,
          UE = iX(EE, mE, XE, lE);
        return UE < 0 && lE.size > 0 && pE ? zX(EE, mE, XE, pE) : uE && UE >= 0 ? SX(EE, mE, XE, uE, UE, lE) : UE
      },
      zX = (EE, mE, XE, uE) => {
        const OE = new Set,
          pE = iX(EE, mE, "Up", OE) >= 0,
          lE = iX(EE, mE, "Down", OE) >= 0,
          UE = new Set;
        return mE.forEach(((mE, XE) => {
          const OE = mE.top + mE.bottom < EE.top + EE.bottom;
          uE[XE] && !(OE ? pE : lE) || UE.add(XE)
        })), iX(EE, mE, XE, UE)
      },
      QX = (EE, mE, XE, uE) => {
        const OE = new Set;
        return "Left" !== XE && "Right" !== XE || mE.forEach(((mE, XE) => {
          uE[XE] && TX(EE.top, EE.bottom, mE.top, mE.bottom) <= 0 && OE.add(XE)
        })), OE
      },
      SX = (EE, mE, XE, uE, OE, pE) => {
        const lE = yX(EE, mE[OE], XE).forwardGap;
        let UE = OE,
          DE = uE[OE],
          qE = 1 / 0;
        return mE.forEach(((mE, CE) => {
          const IE = uE[CE];
          if (pE.has(CE) || IE < DE || IE === DE && UE === OE) return;
          const cE = yX(EE, mE, XE);
          if (!bX(cE) || cE.forwardGap < 0 || cE.forwardGap >= lE) return;
          const LE = HX(cE);
          (IE > DE || LE < qE) && (UE = CE, DE = IE, qE = LE)
        })), UE
      },
      iX = (EE, mE, XE, uE) => {
        let OE = -1,
          pE = 1 / 0;
        if (mE.forEach(((mE, lE) => {
            const UE = ((EE, mE, XE) => {
              const uE = yX(EE, mE, XE);
              if (!bX(uE)) return null;
              const OE = Math.max(0, uE.forwardGap);
              return uE.sidewaysOverlap <= 0 && uE.sidewaysGap > 2 * (OE + 1) ? null : HX(uE)
            })(EE, mE, XE);
            null !== UE && UE < pE && !uE.has(lE) && (pE = UE, OE = lE)
          })), OE < 0) return -1;
        const lE = mE[OE],
          UE = yX(EE, lE, XE).forwardGap;
        let DE = UE,
          qE = OE;
        return mE.forEach(((mE, pE) => {
          if (pE === OE || uE.has(pE) || !((EE, mE, XE) => {
              const uE = "Left" === XE || "Right" === XE,
                OE = uE ? TX(EE.top, EE.bottom, mE.top, mE.bottom) : TX(EE.left, EE.right, mE.left, mE.right),
                pE = uE ? Math.min(EE.bottom - EE.top, mE.bottom - mE.top) : Math.min(EE.right - EE.left, mE.right - mE.left);
              return OE > 0 && OE >= pE / 2
            })(mE, lE, XE)) return;
          const CE = yX(EE, mE, XE);
          bX(CE) && CE.forwardGap + CE.toLength <= UE + 1 && CE.forwardGap < DE && (DE = CE.forwardGap, qE = pE)
        })), qE
      },
      sX = (EE, mE) => {
        let XE = -1,
          uE = 1 / 0;
        return mE.forEach(((mE, OE) => {
          const pE = Math.max(mE.left - EE.x, 0, EE.x - mE.right),
            lE = Math.max(mE.top - EE.y, 0, EE.y - mE.bottom),
            UE = Math.hypot(pE, lE);
          UE < uE && (uE = UE, XE = OE)
        })), XE
      },
      RX = (EE, mE) => {
        const XE = Math.min(EE.bottom - EE.top, mE.bottom - mE.top) / 2;
        return Math.abs(EE.top - mE.top) > XE ? EE.top - mE.top : EE.left - mE.left
      },
      BX = EE => {
        let mE = -1;
        for (let XE = 0; XE < EE.length; XE++)(mE < 0 || RX(EE[XE], EE[mE]) < 0) && (mE = XE);
        return mE
      };
    var fX = XE(2312),
      KX = XE(12517),
      gX = XE(12525);
    const WX = EE => {
        if ("death" !== EE || "inGame" !== DE.e.get("gameState") || "off" === (0, cE.i)().quickChat || null === (0, fX.c)()) return !1;
        const mE = (0, CE.g)("chat");
        return mE !== (0, CE.g)("menuConfirm") && mE !== (0, CE.g)("menuBack")
      },
      xX = new KX.b;
    var NX = XE(6655),
      FX = XE(12529),
      wX = XE(12535);
    const GX = EE => {
        let mE = null;
        for (const XE of EE.querySelectorAll("[data-pad-tabs]"))(0, aE.p)(XE) && (!mE || Number(XE.dataset.padTabs) < Number(mE.dataset.padTabs)) && (mE = XE);
        return mE
      },
      vX = (EE, mE, XE, uE) => {
        EE.focusWhenFound((() => {
          const OE = EE.pickInitial(mE);
          if (OE && !XE.has(OE) && (null === uE || void 0 === uE || !uE.contains(OE))) return OE;
          const pE = ((EE, mE) => {
              const XE = mE => EE.getEnabledCandidates(mE).filter((EE => !EE.closest("[data-pad-tabs]")));
              for (const uE of (0, aE.h)(mE)) {
                const EE = XE(uE);
                if (EE.length > 0) return EE
              }
              return XE(mE)
            })(EE, mE).filter((EE => !XE.has(EE))),
            lE = BX(pE.map((EE => EE.getBoundingClientRect())));
          return lE >= 0 ? pE[lE] : null
        }), 3e3)
      },
      nX = (EE, mE, XE, uE) => {
        var OE;
        const pE = ((EE, mE) => {
          if (0 === EE.length) return null;
          const XE = EE.findIndex((EE => "true" === EE.dataset.padSelected));
          return XE < 0 ? mE > 0 ? EE[0] : EE[EE.length - 1] : EE[(XE + mE + EE.length) % EE.length]
        })([...XE.querySelectorAll("[data-pad-tab]")].filter((EE => (0, aE.p)(EE) && !(0, aE.t)(EE))), uE);
        if (!pE) return;
        const lE = null !== (OE = null === EE || void 0 === EE ? void 0 : EE.getFocused()) && void 0 !== OE ? OE : null,
          UE = !(null === lE || void 0 === lE || !lE.isConnected) && XE.contains(lE),
          DE = EE && !UE ? new Set(EE.getEnabledCandidates(mE)) : null;
        (0, nE.d)(pE), EE && (DE ? vX(EE, mE, DE, XE) : EE.setFocus(pE, {
          byUser: !0
        }))
      },
      VX = EE => {
        var mE;
        const XE = fE(null !== (mE = QE(EE, "x")) && void 0 !== mE ? mE : EE),
          uE = (0, aE.d)(EE).filter((EE => !(0, aE.t)(EE))),
          OE = uE.filter((EE => KE(EE.getBoundingClientRect(), XE)));
        return (OE.length > 0 ? OE : uE).sort(((EE, mE) => RX(EE.getBoundingClientRect(), mE.getBoundingClientRect())))
      },
      YX = (EE, mE, XE) => {
        const uE = [...mE.querySelectorAll("[data-pad-row]")].filter(aE.p),
          OE = EE.getFocused(),
          pE = OE ? uE.findIndex((EE => EE.contains(OE))) : -1;
        let lE = 0,
          UE = XE > 0 ? 0 : uE.length - 1;
        if (pE >= 0 && OE) lE = Math.max(0, VX(uE[pE]).indexOf(OE)), UE = pE + XE;
        else if (OE) {
          const EE = OE.getBoundingClientRect(),
            mE = uE.map((mE => {
              const uE = mE.getBoundingClientRect();
              return XE > 0 ? uE.top >= EE.top : uE.bottom <= EE.bottom
            }));
          UE = XE > 0 ? mE.indexOf(!0) : mE.lastIndexOf(!0)
        }
        for (let DE = UE; DE >= 0 && DE < uE.length; DE += XE) {
          const mE = VX(uE[DE]);
          if (mE.length > 0) return void EE.setFocus(mE[Math.min(lE, mE.length - 1)], {
            byUser: !0
          })
        }
      },
      kX = (EE, mE, XE) => {
        var uE, OE;
        const pE = null !== (uE = null === EE || void 0 === EE ? void 0 : EE.getFocused()) && void 0 !== uE ? uE : null,
          lE = null !== pE && void 0 !== pE && pE.closest("[data-pad-row]") ? "x" : "y",
          UE = null !== (OE = pE ? QE(pE, lE, mE) : null) && void 0 !== OE ? OE : iE(mE, lE);
        if (!UE) return;
        const DE = pE ? (0, nE.D)(pE) : null;
        if (BE(UE, lE, XE * ("y" === lE ? UE.clientHeight : UE.clientWidth) * .85), !EE || !DE) return;
        const qE = fE(UE),
          CE = EE.getEnabledCandidates(mE).filter((EE => UE.contains(EE) && KE(EE.getBoundingClientRect(), qE))),
          IE = sX(DE, CE.map((EE => EE.getBoundingClientRect())));
        IE >= 0 && EE.setFocus(CE[IE], {
          scroll: !1,
          byUser: !0
        })
      };
    let rX = null;
    const ZX = (EE, mE) => {
        var XE, uE;
        const OE = mE.querySelector("[data-pad-friends-column]"),
          pE = EE.getFocused();
        if (!OE || !pE || !OE.contains(pE)) return !1;
        const lE = EE.getEnabledCandidates(mE).filter((EE => !OE.contains(EE))),
          UE = sX((0, nE.D)(pE), lE.map((EE => EE.getBoundingClientRect()))),
          DE = null === (XE = rX) || void 0 === XE ? void 0 : XE.deref();
        return EE.setFocus(null !== DE && void 0 !== DE && DE.isConnected ? DE : null !== (uE = lE[UE]) && void 0 !== uE ? uE : null, {
          byUser: !0
        }), !0
      },
      dX = EE => {
        const mE = (0, CE.g)(EE);
        return (0, ME.B)(mE) || eX.z.some((EE => (0, CE.g)(EE) === mE)) ? null : mE
      },
      aX = (EE, mE) => {
        const XE = dX(mE);
        return null !== XE && EE.wasPressed(XE)
      },
      tX = () => ((0, UX.c)(), (0, wX.c)("padMenuShortcut")),
      Eu = () => (0, LX.e)(DE.e.get("gameState"), {
        lobbyLeaderboardInfo: cX.d.get("lobbyLeaderboardInfo"),
        lobbyManage: cX.d.get("lobbyManage")
      }),
      mu = EE => null !== EE.closest(".Dropdown-root") || null !== EE.querySelector(".Dropdown-root.is-open"),
      Xu = EE => null !== (0, FX.e)() && "popup" !== EE.layer.kind && !GX(EE.root) && !mu(EE.root),
      uu = (0, eE.d)(ME.V),
      Ou = (0, eE.d)(ME.V),
      pu = (EE, mE, XE) => {
        if (((EE, mE) => {
            const XE = (0, CE.g)("chat");
            return WX(mE) && EE.isHeld(XE) ? "hold" === xX.update(EE.wasPressed(XE), EE.isHeld(XE), performance.now(), AE.b[(0, cE.i)().tapHoldTime].wheelMs) && (IE.e.consumeButton(XE), qE.n.DI(gX.o), !0) : (xX.release(), !1)
          })(mE, XE.layer.kind)) return !0;
        const uE = XE.root;
        for (const [lE, UE] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (mE.wasPressed((0, CE.g)(lE))) {
            const mE = mu(uE) ? null : GX(uE);
            if (mE) nX(EE, uE, mE, UE);
            else if (Xu(XE)) {
              var OE;
              const mE = EE ? new Set(EE.getEnabledCandidates(uE)) : null;
              null !== (OE = (0, FX.e)()) && void 0 !== OE && OE(UE) && EE && mE && vX(EE, uE, mE, null)
            } else EE && YX(EE, uE, UE);
            return !0
          } for (const [lE, UE, DE] of [
            ["menuPageUp", -1, uu],
            ["menuPageDown", 1, Ou]
          ]) {
          const XE = (0, CE.g)(lE);
          if (mE.wasPressed(XE) && DE.reset(), DE.update(mE.isHeld(XE), performance.now())) return kX(EE, uE, UE), !0
        }
        const pE = "popup" === XE.layer.kind;
        if (aX(mE, "pause")) return pE || (0, qX.y)() && "menu" !== XE.layer.kind || (0, NX.g)(tX()), !0;
        if (aX(mE, "leaderboard")) {
          if ("home" === XE.layer.kind)(EE => {
            const mE = [...EE.querySelectorAll("[data-pad-notifications]")].find(aE.p);
            mE && (0, nE.d)(mE)
          })(uE);
          else if (!pE) {
            const mE = Eu(),
              XE = mE ? (0, MX.w)() : null,
              OE = EE && mE && null === XE && (0, IX.p)(CX.f.stack()) ? new Set(EE.getEnabledCandidates(uE)) : null;
            (0, qX.W)(tX(), mE, XE), EE && OE && vX(EE, uE, OE, null)
          }
          return !0
        }
        return !1
      },
      lu = (EE, mE, XE) => {
        if (pu(EE, mE, XE)) return !0;
        const uE = "home" === XE.layer.kind;
        if (mE.wasPressed((0, CE.g)("menuSecondary"))) {
          const mE = EE.getFocused(),
            OE = mE ? oX(mE) : null;
          if (OE) return (0, nE.d)(OE), !0;
          if (uE) {
            const mE = XE.root.querySelector("[data-pad-search] input");
            return mE && (0, aE.r)(mE, XE.root) ? (EE.setFocus(mE, {
              byUser: !0
            }), (0, nE.d)(mE)) : DE.e.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!uE || !aX(mE, "inventory")) && (((EE, mE) => {
          var XE, uE;
          const OE = mE.querySelector("[data-pad-friends-column]");
          if (!OE || !(0, aE.p)(OE)) return void(0, qX.T)((0, wX.c)("padMenuShortcut"), DX.o.SOCIAL);
          if (ZX(EE, mE)) return;
          const pE = null !== (XE = null === (uE = OE.querySelector("[data-pad-friends-start]")) || void 0 === uE ? void 0 : uE.getBoundingClientRect().top) && void 0 !== XE ? XE : -1 / 0,
            lE = EE.getEnabledCandidates(OE),
            UE = lE.filter((EE => EE.getBoundingClientRect().top >= pE)),
            DE = UE.length > 0 ? UE : lE,
            qE = BX(DE.map((EE => EE.getBoundingClientRect())));
          EE.setFocus(qE >= 0 ? DE[qE] : null, {
            byUser: !0
          })
        })(EE, XE.root), !0)
      },
      Uu = EE => {
        var mE, XE, uE;
        const OE = (0, nE.F)(EE);
        if (null !== OE) return OE;
        const pE = (null !== (mE = null !== (XE = null !== (uE = EE.getAttribute("aria-label")) && void 0 !== uE ? uE : EE.getAttribute("title")) && void 0 !== XE ? XE : EE.textContent) && void 0 !== mE ? mE : "").replace(/\s+/g, " ").trim();
        return pE ? `${EE.tagName}:${pE.slice(0,100)}` : null
      };
    class Du {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(EE) {
        const mE = this.history.indexOf(EE);
        if (mE >= 0) {
          for (const EE of this.history.splice(mE + 1)) this.remembered.delete(EE);
          return !0
        }
        return this.remembered.delete(EE), this.history.push(EE), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(EE) {
        this.remembered.delete(EE);
        const mE = this.history.indexOf(EE);
        mE >= 0 && this.history.splice(mE, 1)
      }
      remember(EE, mE, XE, uE) {
        const OE = Uu(mE),
          pE = (0, nE.F)(mE),
          lE = null !== pE && ((EE, mE) => {
            let XE = 0;
            for (const uE of EE.querySelectorAll("[data-pad-key], [href]"))
              if ((uE.getAttribute("data-pad-key") === mE || uE.getAttribute("href") === mE) && (XE++, XE > 1)) return !0;
            return !1
          })(XE, pE) ? Math.max(0, this.twins(uE(), pE).indexOf(mE)) : 0;
        this.remembered.set(EE, {
          element: new WeakRef(mE),
          identity: OE,
          ordinal: lE
        })
      }
      has(EE) {
        return this.remembered.has(EE)
      }
      recall(EE, mE) {
        var XE, uE;
        const OE = this.remembered.get(EE);
        if (!OE) return null;
        const pE = OE.element.deref();
        if (pE && mE.includes(pE)) return pE;
        if (null === OE.identity) return null;
        const lE = this.twins(mE, OE.identity);
        return null !== (XE = null !== (uE = lE[OE.ordinal]) && void 0 !== uE ? uE : lE[0]) && void 0 !== XE ? XE : null
      }
      twins(EE, mE) {
        return EE.filter((EE => Uu(EE) === mE))
      }
    }
    var qu = XE(12544);
    const Cu = () => {
        var EE, mE;
        return null !== (EE = null === (mE = (0, qu.d)()) || void 0 === mE ? void 0 : mE.root) && void 0 !== EE ? EE : null
      },
      Iu = EE => EE ? {
        ...EE,
        root: Cu()
      } : null;
    let cu = null,
      Lu = null,
      Mu = (0, cE.i)().menuNavigation,
      eu = null;
    const Au = new yE;
    let Pu = null;
    qE.n.subscribe(cE.f, (() => {
      const EE = (0, cE.i)().menuNavigation;
      EE !== Mu && (Mu = EE, cu = null, Lu = null)
    }));
    const ou = () => {
        var EE;
        return null !== (EE = cu) && void 0 !== EE ? EE : (0, cE.i)().menuNavigation
      },
      Ju = EE => {
        if (Hu()) {
          if (eu = Iu(EE), "hybrid" === ou()) return Au.lock(), void(Lu = Lu ? null : Cu());
          cu = "focus" === ou() ? "cursor" : "focus"
        }
      },
      Tu = () => {
        const EE = eu;
        return eu = null, EE
      };
    let yu = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const bu = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const XE = yu.root === EE,
          uE = XE ? yu.firstSeenMs : mE,
          OE = yu.has || mE - uE > 1e3;
        return (!XE || !OE || mE - yu.atMs > 250) && (yu = {
          root: EE,
          firstSeenMs: uE,
          atMs: mE,
          has: (0, aE.j)(EE)
        }), yu.has
      },
      Hu = () => {
        const EE = Cu();
        return null !== EE && bu(EE)
      },
      hu = () => {
        const EE = (0, qu.d)();
        return Lu && (null === EE || void 0 === EE ? void 0 : EE.root) !== Lu && (Lu = null), (EE => {
          let {
            mode: mE,
            hasLayer: XE,
            hasCandidates: uE,
            hybridCursorEngaged: OE
          } = EE;
          return XE ? "cursor" !== mE && uE() ? "hybrid" === mE && OE ? "cursor" : "focus" : "cursor" : null
        })({
          mode: ou(),
          hasLayer: null !== EE,
          hasCandidates: () => null !== EE && bu(EE.root),
          hybridCursorEngaged: null !== Lu
        })
      },
      ju = () => "hybrid" === ou() && Hu(),
      zu = "pad-focused";
    var Qu = XE(7022),
      Su = XE(10151);
    const iu = "[data-pad-destructive]",
      su = `${iu}, [data-pad-back]`,
      Ru = EE => ({
        rect: EE.getBoundingClientRect(),
        destructive: EE.matches(iu),
        closes: null !== EE.closest("[data-pad-close-button]"),
        unavailable: EE.matches("[data-pad-unavailable]")
      }),
      Bu = EE => {
        let {
          destructive: mE,
          closes: XE,
          unavailable: uE
        } = EE;
        return mE ? XE ? 2 : 3 : uE ? 1 : 0
      },
      fu = EE => {
        let mE = -1;
        for (let XE = 0; XE < EE.length; XE++) {
          if (mE < 0) {
            mE = XE;
            continue
          }
          const uE = EE[XE],
            OE = EE[mE];
          Bu(uE) === Bu(OE) ? RX(uE.rect, OE.rect) < 0 && (mE = XE) : Bu(uE) < Bu(OE) && (mE = XE)
        }
        return mE
      },
      Ku = "[data-pad-tabs]",
      gu = "[data-pad-tab]",
      Wu = (EE, mE) => {
        const XE = EE.querySelector(`${gu}[data-pad-selected='true']`);
        return XE && mE.includes(XE) ? XE : null
      },
      xu = (EE, mE) => {
        for (let XE = EE.parentElement; XE && mE.contains(XE); XE = XE.parentElement)
          for (const mE of XE.querySelectorAll("[data-pad-tab-panel]"))
            if (!mE.contains(EE)) return mE;
        return null
      };
    class Nu {
      constructor() {
        this.contentReturn = null
      }
      redirect(EE, mE, XE, uE) {
        var OE, pE;
        const lE = EE.closest(Ku),
          UE = mE.closest(Ku);
        var DE;
        if (UE && UE !== lE) return lE || (this.contentReturn = new WeakRef(EE)), null !== (DE = Wu(UE, XE)) && void 0 !== DE ? DE : mE;
        const qE = lE && !UE ? xu(lE, uE) : null;
        if (null === qE || void 0 === qE || !qE.contains(mE)) return mE;
        const CE = null === (OE = this.contentReturn) || void 0 === OE ? void 0 : OE.deref();
        return CE && qE.contains(CE) && XE.includes(CE) ? CE : null !== (pE = this.pickRegionStart(qE, QE(mE, "y", uE), XE)) && void 0 !== pE ? pE : mE
      }
      findTabContent(EE, mE, XE) {
        const uE = EE.closest(Ku);
        if (!uE || !EE.matches(gu) || uE.contains(mE)) return null;
        const OE = xu(uE, XE);
        return null !== OE && void 0 !== OE && OE.contains(mE) ? OE : null
      }
      pickContentStart(EE, mE, XE) {
        return this.contentReturn = null, this.pickRegionStart(EE, QE(EE, "y", XE), mE)
      }
      backToStrip(EE, mE, XE) {
        if (EE.closest(Ku)) return null;
        const uE = GX(XE);
        for (const pE of XE.querySelectorAll(Ku)) {
          var OE;
          if (Number(pE.dataset.padTabs) <= 1 || pE === uE) continue;
          const lE = Wu(pE, mE);
          if (lE && null !== (OE = xu(pE, XE)) && void 0 !== OE && OE.contains(EE)) return this.contentReturn = new WeakRef(EE), lE
        }
        return null
      }
      pickRegionStart(EE, mE, XE) {
        const uE = fE(mE),
          OE = EE => {
            const mE = XE.filter((mE => EE.contains(mE) && !mE.closest(Ku) && KE(mE.getBoundingClientRect(), uE))),
              OE = fu(mE.map(Ru));
            return OE >= 0 ? mE[OE] : null
          };
        for (const pE of (0, aE.h)(EE)) {
          const EE = OE(pE);
          if (EE) return EE
        }
        for (const pE of EE.querySelectorAll(Ku)) {
          const EE = Wu(pE, XE);
          if (EE) return EE
        }
        return OE(EE)
      }
    }
    const Fu = "[data-pad-default-focus], .Dropdown-option.is-selected",
      wu = ".Dropdown-root.is-open > .Dropdown-menu",
      Gu = "[data-pad-no-step-in]",
      vu = "[data-pad-tabs]",
      nu = "[data-pad-press-area]",
      Vu = EE => {
        let mE = EE;
        for (let XE = 0; mE && XE <= 4; XE++, mE = mE.parentElement) {
          const XE = mE.querySelector(".CircleInfo");
          if (XE) return mE === EE || mE.querySelectorAll(aE.b).length <= 1 ? XE : null;
          if (mE !== EE && mE.querySelectorAll(aE.b).length > 1) return null
        }
        return null
      },
      Yu = (EE, mE, XE) => {
        (0, nE.t)(EE, mE, XE);
        const uE = null !== EE && void 0 !== EE && EE.isConnected ? Vu(EE) : null,
          OE = Vu(mE);
        uE !== OE && (0, nE.t)(uE, OE, OE ? (0, nE.D)(OE) : XE, {
          leaveBelow: EE,
          enterBelow: mE
        })
      },
      ku = EE => EE.getBoundingClientRect(),
      ru = (EE, mE, XE) => {
        const uE = new Set(XE);
        for (let OE = EE; OE; OE = OE === mE ? null : OE.parentElement)
          if (uE.has(OE)) return OE;
        return null
      },
      Zu = (EE, mE) => !EE.root || EE.root === mE || mE.matches(wu) && EE.root.contains(mE);
    const du = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Du, this.tabStripNav = new Nu, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, eE.d)(ME.o), this.dpadRepeats = new Map(ME.u.map((EE => [EE, (0, eE.d)(ME.x)]))), this.stickRepeat = new ME.d((0, eE.d)(ME.Z)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const EE = IE.e.register({
            name: "focus",
            isActive: () => (0, LE.m)() && "focus" === hu(),
            onFrame: EE => {
              this.onFrame(EE)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: EE => (0, IE.h)(EE) || EE === (0, CE.g)("menuConfirm") && (0, nE.L)((0, LE.e)())
          }),
          mE = (0, qu.g)((EE => {
            const mE = (0, qu.j)(EE);
            null === EE.memoryKey && this.memory.forget(mE), mE === this.layerKey && (this.layerKey = null)
          }));
        let XE = -1 / 0;
        const uE = lE.d.onFrame((EE => {
            (0, LE.m)() || EE.timestampMs - XE < 100 || (XE = EE.timestampMs, (0, qu.d)())
          })),
          OE = EE => {
            EE.isTrusted && EE.target instanceof Element && lE.d.getActivePad() && this.noteChosenStop(EE.target)
          };
        return document.addEventListener("click", OE, !0), () => {
          EE(), mE(), uE(), document.removeEventListener("click", OE, !0), this.deactivate()
        }
      }
      noteChosenStop(EE) {
        var mE, XE;
        const uE = (0, qu.d)();
        if (!uE || !uE.root.contains(EE)) return;
        const OE = null !== (mE = null === (XE = EE.closest(".Dropdown-root")) || void 0 === XE ? void 0 : XE.querySelector(".Dropdown-control")) && void 0 !== mE ? mE : EE,
          pE = ru(OE, uE.root, this.getEnabledCandidates(uE.root));
        if (!pE) return;
        const lE = (0, qu.j)(uE.layer);
        lE === this.layerKey && uE.root === this.layerRoot || this.beginLayer(uE, lE), this.wasActive ? this.setFocus(pE, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = pE, this.lastFocusedCentre = (0, nE.D)(pE), this.rememberFocus(pE), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      notify() {
        for (const EE of this.listeners) EE()
      }
      deactivate() {
        var EE;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const EE of this.dpadRepeats.values()) EE.reset();
          this.stickRepeat.reset(), null !== (EE = this.focused) && void 0 !== EE && EE.isConnected && Yu(this.focused, null, (0, nE.D)(this.focused)), this.notify()
        }
      }
      setFocus(EE) {
        var mE;
        let {
          scroll: XE = !0,
          byUser: uE = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (uE && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), EE === this.focused) return;
        const OE = null !== (mE = this.focused) && void 0 !== mE && mE.isConnected ? this.focused : null;
        if (this.focused = EE, EE) {
          XE && (EE.classList.add(zu), EE.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), uE && ((EE, mE) => {
            const XE = mE.closest("[data-pad-friends-column]");
            XE && EE && !XE.contains(EE) && (rX = new WeakRef(EE))
          })(OE, EE);
          const mE = (0, nE.D)(EE);
          this.lastFocusedCentre = mE, this.movedInLayer && this.rememberFocus(EE), Yu(OE, EE, mE), "false" === EE.getAttribute("aria-pressed") && EE.closest("[data-pad-select-on-focus]") && (0, nE.d)(EE)
        } else OE && Yu(OE, null, (0, nE.D)(OE));
        this.notify()
      }
      rememberFocus(EE) {
        const mE = this.layerRoot;
        this.layerKey && mE && this.memory.remember(this.layerKey, EE, mE, (() => this.getEnabledCandidates(mE)))
      }
      noteCursorActivation(EE) {
        const mE = (0, qu.d)();
        if (!mE || !mE.root.contains(EE)) return;
        const XE = this.getEnabledCandidates(mE.root),
          uE = new Set(XE);
        let OE = EE;
        for (; OE && !uE.has(OE);) OE = OE === mE.root ? null : OE.parentElement;
        if (!(OE instanceof HTMLElement)) return;
        const pE = (0, qu.j)(mE.layer);
        this.memory.enter(pE), this.memory.remember(pE, OE, mE.root, (() => XE))
      }
      notePageEnteredByCursor(EE) {
        return this.memory.enter(EE)
      }
      recallStop(EE, mE) {
        return this.findRemembered(EE, mE)
      }
      focusWhenFound(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: EE,
          untilMs: performance.now() + mE,
          holdWhile: XE
        }
      }
      getEnabledCandidates(EE) {
        return (0, aE.d)(EE).filter((EE => !(0, aE.t)(EE)))
      }
      onFrame(EE) {
        var mE;
        const XE = (0, qu.d)();
        if (!XE) return;
        const uE = null !== (mE = this.findOpenDropdown(XE)) && void 0 !== mE ? mE : XE,
          OE = performance.now(),
          pE = (0, qu.j)(uE.layer);
        if (pE !== this.layerKey || uE.root !== this.layerRoot) {
          const mE = this.focused;
          if (null !== this.layerKey && uE.root === this.layerRoot && mE && (0, aE.r)(mE, uE.root)) this.continueLayer(pE, mE), this.wasActive || this.resume(uE.root, OE);
          else {
            const mE = !this.wasActive && !EE.wokeDevice,
              lE = "death" === this.layerKind || mE,
              UE = this.enterLayer(uE, pE);
            "popup" !== uE.layer.kind || uE !== XE || UE ? "menu" === uE.layer.kind && lE && "inGame" === DE.e.get("gameState") && !(0, UX.d)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = OE + Qu.c) : (this.pressGuardExtends = mE, this.pressGuardUntilMs = OE + (mE ? Qu.c : lE ? 500 : 250))
          }
        } else this.wasActive || this.resume(uE.root, OE);
        if (this.layerKind = uE.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), EE.wokeDevice && this.focusPointedStop(uE.root), this.validateFocus(uE, OE), OE < this.pressGuardUntilMs && this.pressGuardExtends && (EE.wasPressed((0, CE.g)("menuConfirm")) || EE.wasPressed((0, CE.g)("menuBack"))) && (this.pressGuardUntilMs = OE + Qu.c), OE >= this.pressGuardUntilMs && this.handleButtons(EE, uE)) return;
        const lE = "hybrid" === ou();
        if (lE && (EE => {
            const mE = Cu();
            return mE !== Pu && (Pu = mE, Au.lock()), Au.update(EE, (0, cE.i)().moveDeadzone)
          })(EE.leftStick)) return UE = this.getHandoff(), eu = Iu(UE), Lu = Cu(), void IE.e.handOffHeldInput();
        var UE;
        this.handleDirections(EE, uE, OE, !lE), this.handleScroll(EE, uE)
      }
      findOpenDropdown(EE) {
        const mE = EE.root.querySelector(wu);
        if (!mE || !(0, aE.p)(mE)) return null;
        let XE = this.dropdownLayers.get(mE);
        return XE || (this.dropdownLayerCounter++, XE = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: EE.layer.kind,
          getRoot: () => mE,
          close: () => {
            (0, nE.m)(mE)
          },
          memoryKey: null
        }, this.dropdownLayers.set(mE, XE)), {
          layer: XE,
          root: mE,
          order: EE.order
        }
      }
      focusPointedStop(EE) {
        const mE = (0, LE.e)(),
          XE = mE ? document.elementFromPoint(mE.x, mE.y) : null;
        if (!XE || !EE.contains(XE)) return;
        const uE = ru(XE, EE, this.getEnabledCandidates(EE));
        uE && this.setFocus(uE, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(EE, mE) {
        const XE = this.beginLayer(EE, mE),
          uE = Tu();
        return uE && Zu(uE, EE.root) ? (this.takeOver(EE.root, uE, this.enteredLayerAtMs), XE) : (this.restoreLayerFocus(EE.root, XE), XE)
      }
      beginLayer(EE, mE) {
        return this.layerKey = mE, this.layerRoot = EE.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(mE)
      }
      restoreLayerFocus(EE, mE) {
        const XE = mE && this.layerKey ? this.findRemembered(EE, this.layerKey) : null;
        this.restoredFromMemory = null !== XE, this.setFocus(null !== XE && void 0 !== XE ? XE : this.pickInitial(EE, {
          waitForContent: !0
        }))
      }
      continueLayer(EE, mE) {
        this.layerKey = EE;
        const XE = this.memory.enter(EE);
        this.restoreOnFocusLoss = XE, this.movedInLayer && !XE && this.rememberFocus(mE)
      }
      resume(EE, mE) {
        var XE;
        const uE = Tu();
        uE && Zu(uE, EE) ? this.takeOver(EE, uE, mE) : null !== (XE = this.focused) && void 0 !== XE && XE.isConnected && Yu(null, this.focused, (0, nE.D)(this.focused))
      }
      pickPreferred(EE) {
        var mE;
        return null !== (mE = this.layerKey ? this.findRemembered(EE, this.layerKey) : null) && void 0 !== mE ? mE : this.pickInitial(EE, {
          waitForContent: !0
        })
      }
      findRemembered(EE, mE) {
        return this.memory.has(mE) ? this.memory.recall(mE, this.getEnabledCandidates(EE)) : null
      }
      getHandoff() {
        var EE, mE, XE;
        const uE = null !== (EE = this.focused) && void 0 !== EE && EE.isConnected ? this.focused : null,
          OE = null !== (mE = this.layerRoot) && void 0 !== mE && mE.isConnected ? this.layerRoot : null;
        return {
          point: uE ? (0, nE.D)(uE) : null !== (XE = this.lastFocusedCentre) && void 0 !== XE ? XE : this.getLayerStartPoint(OE),
          element: uE,
          direction: null
        }
      }
      getLayerStartPoint(EE) {
        if (!EE) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const mE = this.pickInitial(EE, {
          includeDisabled: !0
        });
        return (0, nE.D)(null !== mE && void 0 !== mE ? mE : EE)
      }
      takeOver(EE, mE, XE) {
        const {
          element: uE,
          direction: OE,
          point: pE
        } = mE, lE = uE instanceof HTMLElement && (0, aE.r)(uE, EE) ? uE : null;
        if (!OE) {
          const mE = this.focused;
          return lE ? this.setFocus(lE, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(EE, pE), void(this.focused && this.focused === mE && this.focused.isConnected && Yu(null, this.focused, (0, nE.D)(this.focused)))
        }
        if (this.dpadRepeats.get(OE).update(!0, XE), lE) return this.setFocus(lE, {
          scroll: !1,
          byUser: !0
        }), void this.move(EE, OE, XE, !0);
        const UE = this.getEnabledCandidates(EE),
          DE = UE.map(ku),
          qE = jX(new DOMRect(pE.x, pE.y, 0, 0), DE, OE),
          CE = qE >= 0 ? qE : sX(pE, DE);
        this.setFocus(CE >= 0 ? UE[CE] : this.pickInitial(EE), {
          byUser: !0
        })
      }
      focusNearest(EE, mE) {
        const XE = this.getEnabledCandidates(EE),
          uE = sX(mE, XE.map(ku));
        this.setFocus(uE >= 0 ? XE[uE] : this.pickInitial(EE), {
          byUser: !0
        })
      }
      pickDefault(EE) {
        let {
          includeDisabled: mE = !1,
          exclude: XE = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const uE = [...EE.querySelectorAll(Fu)].filter((uE => (null === XE || void 0 === XE || !XE.has(uE)) && (mE ? (0, aE.x)(uE, EE) : (0, aE.r)(uE, EE)))),
          OE = fu(uE.map(Ru));
        return OE >= 0 ? uE[OE] : null
      }
      pickNewAreaStart(EE, mE) {
        const XE = [...EE.querySelectorAll(nu)].filter(aE.p);
        for (const uE of [...(0, aE.h)(EE), ...XE]) {
          if (mE.has(uE)) continue;
          const EE = this.getEnabledCandidates(uE),
            XE = fu(EE.map(Ru));
          if (XE >= 0) return EE[XE]
        }
        return null
      }
      pickInitial(EE) {
        let {
          includeDisabled: mE = !1,
          waitForContent: XE = !1,
          enteredAtMs: uE = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const OE = this.pickDefault(EE, {
          includeDisabled: mE
        });
        if (OE) return OE;
        const pE = EE => mE ? (0, aE.d)(EE) : this.getEnabledCandidates(EE);
        let lE = [];
        for (const cE of (0, aE.h)(EE))
          if (lE = pE(cE), lE.length > 0) break;
        if (0 === lE.length) {
          if (XE && performance.now() - uE < 1e4 && (0, aE.m)(EE)) return null;
          lE = pE(EE)
        }
        const UE = lE.map(ku),
          DE = fE(null),
          qE = lE.filter(((EE, mE) => KE(UE[mE], DE))),
          CE = qE.length > 0 ? qE : lE,
          IE = fu(CE.map(Ru));
        return IE >= 0 ? CE[IE] : null
      }
      validateFocus(EE, mE) {
        if (this.pendingFocus) {
          var XE, uE;
          const OE = this.pendingFocus.find();
          if (OE && (0, aE.r)(OE, EE.root)) return this.pendingFocus = null, void this.setFocus(OE, {
            byUser: !0
          });
          mE > this.pendingFocus.untilMs && (null === (XE = (uE = this.pendingFocus).holdWhile) || void 0 === XE || !XE.call(uE)) && (this.pendingFocus = null)
        }
        const OE = this.focused,
          pE = !!OE && (0, aE.r)(OE, EE.root);
        if (!(!pE && OE && OE === this.lastActivated && mE - this.lastActivatedAtMs < 5e3 && EE.root.contains(OE) && (0, aE.p)(OE) && (0, aE.t)(OE))) {
          if (!pE && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = mE, void this.restoreLayerFocus(EE.root, !0);
          if ((!pE || !this.movedInLayer && !this.scrolledInLayer) && !(mE - this.lastRefocusCheckMs < (pE ? 200 : 50)))
            if (this.lastRefocusCheckMs = mE, pE) {
              const XE = mE - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(EE.root) : null,
                uE = null !== XE && void 0 !== XE ? XE : this.restoredFromMemory ? null : this.pickDefault(EE.root);
              uE && uE !== OE && this.setFocus(uE)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const mE = this.pendingFocus;
                return this.focusNearest(EE.root, this.lastFocusedCentre), void(this.pendingFocus = mE)
              }
              this.setFocus(this.pickPreferred(EE.root))
            }
        }
      }
      handleButtons(EE, mE) {
        if (EE.wasPressed((0, CE.g)("menuToggleCursor"))) return Ju(this.getHandoff()), !0;
        if (EE.wasPressed((0, CE.g)("menuBack"))) {
          const EE = (0, nE.m)(mE.root);
          return EE ? this.setFocus(EE, {
            byUser: !0
          }) : ZX(this, mE.root) || ((0, nE.h)(mE.root) ? this.returnToOpener(mE.root) : this.backToStrip(mE.root) || (0, qu.c)()), !0
        }
        const XE = (0, CE.g)("menuConfirm");
        var uE, OE, pE;
        EE.wasPressed(XE) && (this.confirmPressedOn = null !== (uE = this.focused) && void 0 !== uE && uE.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (OE = null === (pE = this.focused) || void 0 === pE ? void 0 : pE.getAttribute("data-pad-repeat")) && void 0 !== OE ? OE : null, this.confirmRepeated = EE.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (EE.wasReleased(XE)) {
          const EE = this.confirmPressedOn;
          if (this.confirmPressedOn = null, EE && !this.confirmRepeated && EE === this.focused && EE.isConnected && !(0, aE.t)(EE)) {
            const XE = EE.matches("[data-pad-tab]") ? EE.closest(vu) : null;
            XE ? this.enterTab(EE, XE, mE.root, performance.now()) : this.activate(EE)
          }
          return !0
        }
        return this.repeatConfirm(EE, XE), lu(this, EE, mE)
      }
      repeatConfirm(EE, mE) {
        const XE = this.confirmPressedOn;
        XE && null !== this.confirmRepeatKey && EE.isHeld(mE) && (XE === this.focused && XE.isConnected && !(0, aE.t)(XE) && XE.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? XE.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(XE)) : this.confirmRepeatKey = null)
      }
      backToStrip(EE) {
        const mE = this.focused;
        if (!(0, cE.i)().menuBackToCategories) return !1;
        const XE = null !== mE && void 0 !== mE && mE.isConnected ? this.tabStripNav.backToStrip(mE, this.getEnabledCandidates(EE), EE) : null;
        return XE && this.setFocus(XE, {
          byUser: !0
        }), null !== XE
      }
      returnToOpener(EE) {
        const mE = this.lastActivatedKey;
        mE && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var XE;
          return null !== (XE = this.getEnabledCandidates(EE).find((EE => (0, nE.F)(EE) === mE))) && void 0 !== XE ? XE : null
        })))
      }
      activate(EE) {
        var mE;
        if ((0, Su.d)(EE) || (0, nE.J)(EE)) return;
        this.lastActivatedKey = null !== (mE = (0, nE.F)(EE)) && void 0 !== mE ? mE : this.lastActivatedKey, this.lastActivated = EE, this.lastActivatedAtMs = performance.now(), this.rememberFocus(EE);
        const XE = this.layerRoot;
        if (XE) {
          const mE = new Set(XE.querySelectorAll(Fu)),
            uE = new Set(XE.querySelectorAll(`[data-pad-initial-area], ${nu}`)),
            OE = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var OE;
            return (0, aE.r)(EE, XE) ? null : null !== (OE = this.pickDefault(XE, {
              exclude: mE
            })) && void 0 !== OE ? OE : this.pickNewAreaStart(XE, uE)
          }), 5e3, (() => EE.isConnected && (0, aE.t)(EE) && performance.now() - OE < 6e4))
        }(0, nE.d)(EE), (0, nE.i)(EE)
      }
      handleDirections(EE, mE, XE, uE) {
        const OE = WX(mE.layer.kind) ? (0, CE.g)("chat") : null;
        for (const UE of ME.u) {
          this.dpadRepeats.get(UE).update(EE.isHeld(UE), XE) && (UE !== OE || EE.wasPressed(UE)) && this.move(mE.root, UE, XE, !0)
        }
        const pE = uE ? (0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          lE = this.stickRepeat.update((0, ME._)(pE), XE);
        if (lE && this.move(mE.root, lE, XE, !0), this.retryMove && XE >= this.retryMove.atMs) {
          const {
            direction: EE
          } = this.retryMove;
          this.retryMove = null, this.move(mE.root, EE, XE, !1)
        }
      }
      move(EE, mE, XE, uE) {
        var OE;
        let pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (OE = this.tabOpenWait) || void 0 === OE ? void 0 : OE.wait) && mE === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const lE = this.focused;
        if (!lE || !lE.isConnected) {
          const mE = this.pickInitial(EE);
          return void(mE && this.setFocus(mE, {
            byUser: !0
          }))
        }
        const UE = "Left" === mE || "Right" === mE,
          DE = UE ? (0, Su.d)(lE) : null;
        if (DE) return void DE.adjust("Left" === mE ? -1 : 1);
        const qE = EE => null !== EE.closest("[data-pad-friends-column]"),
          CE = qE(lE),
          IE = ku(lE),
          cE = UE || lE.closest(vu) ? null : (EE => {
            const mE = new Map;
            return XE => {
              const uE = XE.closest(vu);
              if (!uE) return !1;
              let OE = mE.get(uE);
              if (void 0 === OE) {
                const XE = ku(uE);
                OE = hX(EE, XE) && (XE.right <= EE.left || XE.left >= EE.right), mE.set(uE, OE)
              }
              return OE
            }
          })(IE),
          LE = null !== lE.closest(Gu),
          ME = this.getEnabledCandidates(EE).filter((EE => EE !== lE && (UE || qE(EE) === CE) && !(null !== cE && void 0 !== cE && cE(EE)) && (LE || !EE.closest(Gu)))),
          eE = ME.map(ku),
          AE = QE(lE, "y", EE),
          PE = fE(AE);
        if (!pE && !KE(IE, PE)) {
          const EE = ME.filter(((EE, mE) => KE(eE[mE], PE)));
          if (EE.length > 0) {
            const mE = {
              x: PE.left + PE.width / 2,
              y: PE.top + PE.height / 2
            };
            return void this.setFocus(EE[sX(mE, EE.map(ku))], {
              byUser: !0
            })
          }
        }
        const oE = UE ? ((EE, mE, XE) => {
            const uE = ku(EE),
              OE = EE.closest(vu),
              pE = OE ? ku(OE) : null;
            return mE.map(((mE, lE) => {
              const UE = XE[lE];
              if (UE.bottom > uE.top && UE.top < uE.bottom) return !0;
              const DE = mE.closest(vu);
              if (OE && pE) return DE !== OE && (null !== DE || UE.bottom <= pE.top || UE.top >= pE.bottom);
              if (DE) return !hX(uE, ku(DE));
              let qE = EE;
              for (let XE = EE.parentElement; XE && !XE.contains(mE); XE = XE.parentElement) qE = XE;
              const CE = ku(qE);
              return UE.right > CE.left && UE.left < CE.right
            }))
          })(lE, ME, eE) : void 0,
          JE = UE && !lE.closest(vu) ? (EE => EE.map((EE => !EE.closest(su))))(ME) : void 0,
          TE = ((EE, mE) => {
            const XE = [];
            for (let OE = EE; OE; OE = OE.parentElement) XE.push(OE);
            const uE = new Map;
            return XE.forEach(((EE, mE) => {
              uE.set(EE, XE.length - 1 - mE)
            })), mE.map((EE => {
              for (let mE = EE; mE; mE = mE.parentElement) {
                const EE = uE.get(mE);
                if (void 0 !== EE) return EE
              }
              return -1
            }))
          })(lE, ME),
          yE = UE ? "x" : "y",
          bE = QE(lE, yE, EE);
        let HE = jX(IE, eE, mE, TE, oE, JE);
        if (HE >= 0 && bE && !bE.contains(ME[HE])) {
          const EE = ME.flatMap(((EE, mE) => bE.contains(EE) ? [mE] : [])),
            XE = mE => mE && EE.map((EE => mE[EE])),
            uE = jX(IE, EE.map((EE => eE[EE])), mE, EE.map((EE => TE[EE])), XE(oE), XE(JE));
          HE = uE >= 0 ? EE[uE] : HE
        }
        if (HE >= 0) return void this.moveTo(lE, ME[HE], ME, EE, mE, pE);
        if (!uE) return;
        const hE = "Right" === mE || "Down" === mE ? 1 : -1;
        if (bE && RE(bE, yE, hE)) {
          const EE = "y" === yE ? bE.clientHeight : bE.clientWidth;
          BE(bE, yE, hE * EE * .5), this.retryMove = {
            direction: mE,
            atMs: XE + 80
          }
        }
      }
      moveTo(EE, mE, XE, uE, OE, pE) {
        const lE = this.tabStripNav.findTabContent(EE, mE, uE);
        lE && "true" !== EE.dataset.padSelected ? this.openTab(EE, lE, uE, OE) : pE && !lE || this.setFocus(this.tabStripNav.redirect(EE, mE, XE, uE), {
          byUser: !0
        })
      }
      openTab(EE, mE, XE, uE) {
        (0, nE.d)(EE), this.focusWhenFound((() => "true" !== EE.dataset.padSelected ? null : this.tabStripNav.pickContentStart(mE, this.getEnabledCandidates(XE), XE)), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: uE
        }
      }
      enterTab(EE, mE, XE, uE) {
        this.move(XE, (EE => {
          const mE = [...EE.querySelectorAll(gu)].filter((mE => mE.closest(Ku) === EE));
          if (mE.length >= 2) {
            const EE = mE[0].getBoundingClientRect(),
              XE = mE[1].getBoundingClientRect();
            return Math.abs(XE.top - EE.top) > Math.abs(XE.left - EE.left) ? "Right" : "Down"
          }
          const XE = EE.getBoundingClientRect();
          return XE.height > XE.width ? "Right" : "Down"
        })(mE), uE, !1, !0), this.focused !== EE || this.pendingFocus || this.activate(EE)
      }
      handleScroll(EE, mE) {
        const XE = (0, ME.g)(EE.rightStick, .2);
        if (0 === XE.x && 0 === XE.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const uE = EE.dtMs / 1e3;
        for (const pE of ["x", "y"]) {
          var OE;
          const EE = XE[pE];
          if (0 === EE) continue;
          const lE = null !== (OE = QE(this.focused, pE, mE.root)) && void 0 !== OE ? OE : iE(mE.root, pE);
          if (!lE) continue;
          const UE = Math.sign(EE) * EE * EE * 1500 * uE + this.scrollRemainder[pE],
            DE = Math.trunc(UE);
          this.scrollRemainder[pE] = UE - DE, 0 !== DE && (BE(lE, pE, DE), this.scrolledInLayer = !0)
        }
      }
    };
    var au = XE(12044);
    var tu = XE(12553),
      EO = XE(12558);
    const mO = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      XO = {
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
          ...mO,
          minIntervalMs: 1e3
        },
        preview: {
          ...mO,
          minIntervalMs: 0
        }
      };
    const uO = new class {
        constructor(EE) {
          this.deps = EE, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = EE => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", EE))
          }
        }
        play(EE, mE) {
          const XE = XO[EE];
          if (!this.deps.isVibrationOn() || XE.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const uE = this.lastPlayedMs[EE];
          if (void 0 !== uE && mE - uE < XE.minIntervalMs) return !1;
          const OE = this.deps.getActuator();
          if (!OE) return !1;
          this.lastPlayedMs[EE] = mE;
          const {
            duration: pE,
            strongMagnitude: lE,
            weakMagnitude: UE
          } = XE;
          try {
            OE.playEffect("dual-rumble", {
              duration: pE,
              strongMagnitude: lE,
              weakMagnitude: UE
            }).catch(this.logFailure)
          } catch (DE) {
            this.logFailure(DE)
          }
          return !0
        }
      }({
        getActuator: () => (EE => {
          const mE = null === EE || void 0 === EE ? void 0 : EE.vibrationActuator;
          return "function" === typeof(null === mE || void 0 === mE ? void 0 : mE.playEffect) ? mE : null
        })(lE.d.getActiveGamepad()),
        isVibrationOn: () => (0, cE.i)().vibration,
        isPadInUse: LE.m
      }),
      OO = EE => {
        uO.play(EE, performance.now())
      };
    var pO = XE(12046),
      lO = XE(5875),
      UO = XE(799),
      DO = XE(51),
      qO = XE(1246);
    class CO {
      constructor(EE) {
        this.deps = EE
      }
      check() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const mE = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!mE) return "skipped";
        const XE = EE ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === XE || this.deps.readReportedVisitId() === XE ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(XE), this.deps.AI(mE, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const IO = "controllerUsageReportedVisit";
    var cO = XE(1850),
      LO = XE(2391),
      MO = XE(1979),
      eO = XE(1580);
    const AO = EE => ({
        translationKey: `controller:${EE}`
      }),
      PO = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: AO("padButtonView"),
        Menu: AO("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: AO("padButtonDpadUp"),
        Down: AO("padButtonDpadDown"),
        Left: AO("padButtonDpadLeft"),
        Right: AO("padButtonDpadRight"),
        Home: AO("padButtonHome"),
        LeftStick: AO("padButtonLeftStick"),
        RightStick: AO("padButtonRightStick")
      },
      oO = {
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
          View: AO("padButtonCreate"),
          Menu: AO("padButtonOptions")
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
      JO = (EE, mE) => {
        var XE;
        const uE = null !== (XE = oO[EE][mE]) && void 0 !== XE ? XE : PO[mE];
        return "string" === typeof uE ? uE : (0, OE.A)(eO.c.get().getCurrentLanguageCode(), uE.translationKey)
      },
      TO = EE => {
        let {
          glyph: mE,
          family: XE,
          className: uE
        } = EE;
        const OE = (0, LE.D)(),
          pE = null !== XE && void 0 !== XE ? XE : OE,
          lE = (0, pO.c)(pE, mE);
        return (0, NE.jsx)("span", {
          className: xE()("ControllerGlyph", uE),
          role: "img",
          "aria-label": JO(pE, mE),
          style: {
            "--pad-glyph-mask": `url(${lE})`,
            "--pad-glyph-aspect": (0, pO.b)(pE, mE)
          }
        })
      };
    var yO = XE(2599);
    const bO = EE => {
      let {
        action: mE
      } = EE;
      const {
        t: XE
      } = (0, OE.F)();
      switch (mE.kind) {
        case "reload":
          return (0, NE.jsx)("span", {
            children: XE("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, NE.jsx)(yO.c, {
            text: mE.description ? [{
              icon: mE.icon
            }, ` ${mE.description}`] : [{
              icon: mE.icon
            }]
          });
        case "touchButton":
          return (0, NE.jsx)(yO.c, {
            text: mE.label
          })
      }
    };
    var HO = XE(12562);
    const hO = EE => {
      let {
        hold: mE
      } = EE;
      return (0, NE.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${mE.holdMs}ms`
        },
        children: (0, NE.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, mE.id)
    };
    var jO = XE(12583),
      zO = XE(12592),
      QO = XE(12597),
      SO = XE(12580);
    const iO = () => {
        const {
          gameState: EE
        } = (0, DE.m)(["gameState"]), mE = (0, LE.A)(), [uE, OE] = (0, gE.useState)(!1), [pE, lE] = (0, gE.useState)(!1);
        return (0, gE.useEffect)((() => {
          "inGame" === EE && OE(!0)
        }), [EE]), (0, gE.useEffect)((() => {
          if (!uE) return;
          let EE = null,
            mE = !1;
          return Promise.all([XE.e(100), XE.e(119), XE.e(337), XE.e(338), XE.e(109), XE.e(304), XE.e(322)]).then((() => XE(43520))).then((EE => EE.startWasmPadGameplay)).then((XE => {
            mE || (EE = XE())
          })).catch((EE => {
            console.error("Pad gameplay failed to load", EE), mE || lE(!0)
          })), () => {
            var XE;
            mE = !0, null === (XE = EE) || void 0 === XE || XE()
          }
        }), [uE]), (0, gE.useEffect)((() => {
          pE && mE && (lE(!1), cO.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((EE => {
            !0 === EE && (0, LO.reloadBloxd)()
          })))
        }), [pE, mE]), (0, NE.jsxs)(NE.Fragment, {
          children: [(0, NE.jsx)(sO, {}), (0, NE.jsx)(RO, {}), (0, NE.jsx)(BO, {})]
        })
      },
      sO = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, LE.A)(), {
          gameState: XE,
          isUiHidden: uE
        } = (0, DE.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: pE
        } = (0, cE.p)(), lE = (0, HO.h)(), UE = (0, HO.j)(), [qE, IE] = (0, gE.useState)(QO.c);
        return (0, MO.c)(SO.r, IE), !mE || pE || uE || "inGame" !== XE || !lE && !qE ? null : (0, NE.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [lE && (0, NE.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, NE.jsx)(TO, {
              glyph: (0, CE.g)("actionButton")
            }), (0, NE.jsx)(bO, {
              action: lE
            }), UE && (0, NE.jsx)("span", {
              className: "PadActionHintMore",
              children: EE("controller:gameplayActionWheelHint")
            })]
          }), qE && (0, NE.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, NE.jsx)(TO, {
              glyph: (0, CE.g)("pickBlock")
            }), (0, NE.jsx)("span", {
              children: EE("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      RO = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, LE.A)(), {
          gameState: XE,
          isUiHidden: uE
        } = (0, DE.m)(["gameState", "isUiHidden"]), [pE, lE] = (0, gE.useState)(jO.b);
        return (0, MO.c)(SO.n, lE), mE && !uE && "inGame" === XE && pE ? (0, NE.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, NE.jsx)("span", {
            children: EE("controller:gameplayDropStack")
          }), (0, NE.jsx)(hO, {
            hold: pE
          })]
        }) : null
      },
      BO = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, LE.A)(), {
          gameState: XE,
          isUiHidden: uE
        } = (0, DE.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: pE
        } = (0, cE.p)(), [lE, UE] = (0, gE.useState)(zO.e);
        return (0, MO.c)(SO.j, UE), mE && !uE && "inGame" === XE && lE ? (0, NE.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!pE && (0, NE.jsx)(TO, {
            glyph: (0, CE.g)("attack")
          }), (0, NE.jsx)("span", {
            children: EE("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var fO = XE(12604),
      KO = XE(4247),
      gO = XE(12028);
    const WO = EE => EE && !(0, fO.e)(cX.d.get("shopInfo")),
      xO = () => {
        const EE = "inGame" === (0, DE.m)(["gameState"]).gameState;
        return (0, KO.h)("shopInfo", (() => {
          (0, gO.h)(WO(EE))
        })), (0, gE.useEffect)((() => {
          (0, gO.h)(WO(EE))
        }), [EE]), null
      },
      NO = () => {
        const {
          t: EE
        } = (0, OE.F)(), {
          hideButtonHints: mE
        } = (0, cE.p)();
        (0, LE.D)();
        const XE = (0, xm.j)();
        return (0, gE.useEffect)((() => (() => {
          const EE = IE.e.register({
              name: "inventory",
              isActive: pX.isActive,
              onFrame: pX.onFrame,
              onDeactivate: pX.onDeactivate,
              wakePressActs: pX.wakePressActs
            }),
            mE = EE => {
              pX.noteRealPointer(EE), pX.shouldBlockRealPointer(EE) && EE.stopPropagation()
            };
          for (const lE of lX) window.addEventListener(lE, mE, !0);
          const XE = (0, dE.l)((() => {
              "inventory" !== IE.e.getActiveConsumerName() && pX.forgetSurface()
            })),
            uE = EE => {
              const mE = EE.target;
              (0, LE.m)() && (0, kE.g)(mE) && mE.closest(ym) && (0, dE.i)() && (0, dE.q)(mE)
            };
          document.addEventListener("focusout", uE, !0);
          const {
            invalidate: OE,
            onScroll: pE
          } = pX.targets;
          return document.addEventListener("scroll", pE, !0), window.addEventListener("resize", OE), () => {
            EE(), XE();
            for (const EE of lX) window.removeEventListener(EE, mE, !0);
            document.removeEventListener("scroll", pE, !0), document.removeEventListener("focusout", uE, !0), window.removeEventListener("resize", OE), pX.targets.disconnect()
          }
        })()), []), (0, NE.jsxs)(NE.Fragment, {
          children: [(0, NE.jsx)(vE, {
            placer: pX.ring,
            className: "InventorySlotCursorRing"
          }), XE.showing && !mE && (0, NE.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: ZE(XE).map((mE => {
              let {
                actions: uE,
                labelKey: OE
              } = mE;
              return (0, NE.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [uE.map((EE => (0, NE.jsx)(TO, {
                  glyph: (0, CE.g)(EE)
                }, EE))), (0, NE.jsx)("span", {
                  children: EE(`controller:${OE}`)
                }), "inventoryDrop" === OE && XE.dropStackHold && (0, NE.jsx)(hO, {
                  hold: XE.dropStackHold
                })]
              }, OE)
            }))
          })]
        })
      },
      FO = [{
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
      wO = EE => Array.from(EE).map((EE => ({
        type: "char",
        char: EE,
        width: 1
      }))),
      GO = function(EE) {
        return {
          type: "command",
          command: EE,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      vO = [GO("page", 2), GO("otherPage"), GO("caretLeft"), GO("space", 3), GO("caretRight"), GO("close", 1.5), GO("submit", 1.5)],
      nO = [GO("page", 2), GO("otherPage"), GO("caretLeft"), GO("space", 2), GO("caretRight"), GO("newline"), GO("close", 1.5), GO("submit", 1.5)],
      VO = [
        [...wO("1234567890"), GO("backspace")], wO("qwertyuiop/"), wO("asdfghjkl'?"), [GO("shift", 2), ...wO("zxcvbnm,.")]
      ],
      YO = [
        [...wO("1234567890"), GO("backspace")], wO("!@#$%^&*()/"), wO('-_=+[]{};:"'), wO("~`|\\<>'\u20ac\xa3,.")
      ],
      kO = {
        letters: VO,
        accents: [
          [...wO("1234567890"), GO("backspace")], wO("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), wO("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [GO("shift", 2), ...wO("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: YO
      },
      rO = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      ZO = (EE, mE) => "letters" === EE ? mE ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === EE ? "symbols" : "accents"
      },
      dO = function(EE, mE) {
        const XE = ((EE, mE) => [...kO[EE], mE ? nO : vO])(EE, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === mE) return XE;
        const uE = Math.min(2, aO(XE[0]) / mE);
        return [Array.from({
          length: mE
        }, ((EE, mE) => ({
          type: "phrase",
          phraseIndex: mE,
          width: uE
        }))), ...XE]
      },
      aO = EE => EE.reduce(((EE, mE) => EE + mE.width), 0),
      tO = EE => Math.max(...EE.map(aO)),
      Ep = (EE, mE) => {
        const XE = EE[mE.row];
        let uE = (tO(EE) - aO(XE)) / 2;
        for (let OE = 0; OE < mE.col; OE++) uE += XE[OE].width;
        return uE + XE[mE.col].width / 2
      },
      mp = (EE, mE, XE) => {
        let uE = 0,
          OE = 1 / 0;
        for (let pE = 0; pE < EE[mE].length; pE++) {
          const lE = Math.abs(Ep(EE, {
            row: mE,
            col: pE
          }) - XE);
          lE < OE - 1e-9 && (uE = pE, OE = lE)
        }
        return uE
      },
      Xp = (EE, mE) => {
        const XE = Math.max(0, Math.min(EE.length - 1, mE.row));
        return {
          row: XE,
          col: Math.max(0, Math.min(EE[XE].length - 1, mE.col))
        }
      },
      Op = (EE, mE, XE) => "once" === EE && mE - XE <= 400 ? "caps" : "off" === EE ? "once" : "off",
      pp = (EE, mE) => "once" === EE && (EE => EE.toLowerCase() !== EE.toUpperCase())(mE) ? "off" : EE,
      lp = (EE, mE, XE) => {
        if ("symbols" === mE || "off" === XE) return EE;
        const uE = EE.toUpperCase();
        return 1 === uE.length ? uE : EE
      };
    var Up = XE(12463),
      Dp = XE(12621);
    const qp = {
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
      Cp = ["PD", "nameTag"],
      Ip = EE => {
        const mE = EE.target instanceof HTMLTextAreaElement && !Cp.includes(EE.kind);
        return dO(EE.page, "chat" === EE.kind ? Dp.g.length : 0, mE)
      },
      cp = EE => {
        const mE = EE.getBoundingClientRect(),
          XE = window.innerHeight,
          uE = mE.top + mE.height / 2 < XE / 2 ? "bottom" : "top",
          OE = "bottom" === uE ? XE - mE.bottom - 6 : mE.top - 6;
        return {
          placement: uE,
          maxHeightPx: Math.min(.46 * XE, Math.max(.3 * XE, OE))
        }
      },
      Lp = EE => {
        (0, fX.i)(EE) ? (0, fX.c)().close(): (du.noteChosenStop(EE), EE.blur())
      };
    class Mp {
      constructor(EE) {
        this.host = EE, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(EE, mE) {
        this.phraseTexts = EE, this.phrasesFill = mE
      }
      pressKey(EE) {
        const mE = this.host.getState(),
          XE = Ip(mE),
          uE = XE[EE.row][EE.col];
        this.host.setState({
          ...mE,
          focus: EE,
          preferredX: Ep(XE, EE)
        }), "char" === uE.type ? this.typeChar(uE.char) : "command" === uE.type ? this.runCommand(uE.command) : this.sendPhrase(uE.phraseIndex)
      }
      runCommand(EE) {
        const mE = this.host.getState();
        switch (EE) {
          case "backspace":
            (0, kE.c)(mE.target);
            break;
          case "space":
            (0, kE.f)(mE.target, " ");
            break;
          case "newline":
            (0, kE.f)(mE.target, "\n");
            break;
          case "caretLeft":
            (0, kE.i)(mE.target, -1);
            break;
          case "caretRight":
            (0, kE.i)(mE.target, 1);
            break;
          case "shift": {
            const EE = performance.now();
            this.host.setState({
              ...mE,
              shift: Op(mE.shift, EE, this.lastShiftPressMs)
            }), this.lastShiftPressMs = EE;
            break
          }
          case "page":
          case "otherPage": {
            const XE = ZO(mE.page, mE.accentsFirst)[EE];
            this.host.setState({
              ...mE,
              page: XE,
              focus: Xp(Ip({
                ...mE,
                page: XE
              }), mE.focus)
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
            (0, fX.i)(mE.target) && (0, fX.c)().selectNextChannel()
        }
      }
      submit() {
        var EE, mE;
        const {
          target: XE
        } = this.host.getState();
        this.host.hide(), (0, fX.i)(XE) ? (0, fX.c)().submit() : (du.noteChosenStop(XE), null === (EE = (mE = (0, fX.e)(XE)).submit) || void 0 === EE || EE.call(mE), document.activeElement === XE && XE.blur())
      }
      close() {
        const {
          target: EE
        } = this.host.getState();
        this.host.hide(), Lp(EE)
      }
      typeChar(EE) {
        const {
          target: mE,
          page: XE,
          shift: uE
        } = this.host.getState();
        (0, kE.f)(mE, lp(EE, XE, uE)), this.host.setState({
          ...this.host.getState(),
          shift: pp(uE, EE)
        })
      }
      sendPhrase(EE) {
        if (this.phrasesFill) {
          const {
            target: mE
          } = this.host.getState(), XE = this.phraseTexts[EE];
          XE && (mE.setSelectionRange(0, mE.value.length), (0, kE.f)(mE, XE))
        } else Dp.j.claim(performance.now()) && (this.host.hide(), (0, fX.c)().sendLine(this.phraseTexts[EE]))
      }
    }
    var ep = XE(12491);
    const Ap = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      Pp = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class op {
      constructor(EE, mE) {
        this.host = EE, this.editor = mE, this.lastDirection = null, this.navRepeat = new ME.d((0, eE.d)(Ap)), this.commandRepeats = new Map(FO.filter((EE => {
          let {
            repeats: mE
          } = EE;
          return mE
        })).map((EE => {
          let {
            command: mE
          } = EE;
          return [mE, (0, eE.d)(Pp)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const EE of this.commandRepeats.values()) EE.reset()
      }
      onVisibleFrame(EE) {
        const mE = performance.now();
        for (const {
            command: OE,
            action: pE
          }
          of FO) {
          const XE = (0, CE.g)(pE),
            uE = this.commandRepeats.get(OE);
          if ((uE ? uE.update(EE.isHeld(XE), mE) : EE.wasPressed(XE)) && (this.editor.runCommand(OE), !this.host.getState().visible)) return
        }
        if (EE.wasPressed((0, CE.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const XE = this.readNavDirection(EE);
        this.lastDirection = XE;
        const uE = this.navRepeat.update(XE, mE);
        uE && this.navigate(uE)
      }
      onHiddenFrame(EE, mE) {
        var XE;
        if (EE.wasPressed((0, CE.g)("keyboardClose"))) return void Lp(mE);
        const uE = (0, CE.g)("keyboardType");
        if (EE.wasPressed(uE)) return IE.e.consumeButton(uE), void this.host.open(mE);
        const OE = this.readNavDirection(EE),
          pE = null !== OE && OE !== this.lastDirection;
        if (this.lastDirection = OE, !pE || (0, fX.i)(mE)) return;
        const lE = (null === (XE = (0, qu.d)()) || void 0 === XE ? void 0 : XE.root.contains(mE)) || null !== mE.closest(".EntireInventoryWrapper");
        Lp(mE), lE && IE.e.handOffHeldInput()
      }
      navigate(EE) {
        const mE = this.host.getState();
        if ("Up" === EE && 0 === mE.focus.row && "chat" === mE.kind) return (0, fX.c)().stepHistory(), void this.host.setState({
          ...mE
        });
        const XE = ((EE, mE, XE, uE) => {
          if ("Left" === XE || "Right" === XE) {
            const uE = EE[mE.row].length,
              OE = (mE.col + ("Right" === XE ? 1 : -1) + uE) % uE,
              pE = {
                row: mE.row,
                col: OE
              };
            return {
              pos: pE,
              preferredX: Ep(EE, pE)
            }
          }
          const OE = (mE.row + ("Down" === XE ? 1 : -1) + EE.length) % EE.length;
          return {
            pos: {
              row: OE,
              col: mp(EE, OE, uE)
            },
            preferredX: uE
          }
        })(Ip(mE), mE.focus, EE, mE.preferredX);
        this.host.setState({
          ...mE,
          focus: XE.pos,
          preferredX: XE.preferredX
        })
      }
      readNavDirection(EE) {
        for (const mE of ME.u)
          if (EE.isHeld(mE)) return mE;
        return (0, ME._)((0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone))
      }
    }
    const Jp = ["Up", "Down", "Left", "Right"],
      Tp = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const yp = new class {
      constructor() {
        this.state = qp, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new Mp(this), this.padInput = new op(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(EE) {
        const mE = EE.visible !== this.state.visible;
        this.state = EE;
        for (const XE of this.listeners) XE();
        mE && qE.n.DI(ep.e, EE.visible)
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      install() {
        const EE = IE.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, kE.g)(document.activeElement),
            onFrame: EE => {
              this.onFrame(EE)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: EE => Jp.includes(EE) || !this.state.visible && EE === (0, CE.g)("keyboardType")
          }),
          mE = EE => {
            const mE = EE.target;
            (0, kE.g)(mE) && (mE === this.pendingChatInput || (0, LE.m)() ? this.open(mE) : this.state.visible && mE !== this.state.target && (this.ownedField = null, this.hide()))
          },
          XE = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          uE = EE => {
            EE.isTrusted && this.state.visible && (EE => !EE.repeat && !Tp.has(EE.key) && !(0, Up.c)(EE.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(EE.key))(EE) && this.hide()
          },
          OE = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...cp(this.state.target)
            })
          };
        document.addEventListener("focusin", mE, !0), document.addEventListener("focusout", XE, !0), window.addEventListener("keydown", uE, !0), window.addEventListener("resize", OE);
        const pE = qE.n.subscribe(SO.b, (() => {
            this.openChat()
          })),
          lE = qE.n.subscribe(ep.h, (EE => {
            this.openForField(EE)
          }));
        return () => {
          EE(), document.removeEventListener("focusin", mE, !0), document.removeEventListener("focusout", XE, !0), window.removeEventListener("keydown", uE, !0), window.removeEventListener("resize", OE), qE.n.unsubscribe(pE), qE.n.unsubscribe(lE), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const EE = (0, fX.c)();
        EE ? document.activeElement !== EE.input ? (this.clearPendingChat(), this.pendingChatInput = EE.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), EE.open()) : this.open(EE.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(EE) {
        (0, kE.g)(EE) ? (document.activeElement !== EE && EE.focus(), document.activeElement === EE && this.open(EE)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", EE)
      }
      open(EE) {
        var mE;
        if (this.clearPendingChat(), this.ownedField = EE, this.state.visible && this.state.target === EE) return;
        this.restoreInputMode(), (0, kE.j)(EE), this.savedInputMode = EE.getAttribute("inputmode"), EE.setAttribute("inputmode", "none");
        const XE = {
          ...qp,
          visible: !0,
          target: EE,
          kind: (0, fX.i)(EE) ? "chat" : null !== (mE = (0, fX.e)(EE).kind) && void 0 !== mE ? mE : null,
          accentsFirst: (uE = eO.c.get().getCurrentLanguageCode(), rO.has(uE)),
          ...cp(EE)
        };
        var uE;
        const OE = Ip(XE),
          pE = ((EE, mE) => {
            for (let XE = 0; XE < EE.length; XE++) {
              const uE = EE[XE].findIndex((EE => "char" === EE.type && EE.char === mE));
              if (-1 !== uE) return {
                row: XE,
                col: uE
              }
            }
            return null
          })(OE, "q");
        this.padInput.reset(), this.setState({
          ...XE,
          focus: pE,
          preferredX: Ep(OE, pE)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(qp))
      }
      onFrame(EE) {
        if (this.releaseLostField()) return;
        const mE = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(EE) : (0, kE.g)(mE) && this.padInput.onHiddenFrame(EE, mE)
      }
      releaseLostField() {
        const EE = this.ownedField;
        return !(null === EE || EE.isConnected && document.activeElement === EE) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: EE
        } = this.state;
        EE && (null === this.savedInputMode ? EE.removeAttribute("inputmode") : EE.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var bp = XE(12630),
      Hp = XE(5582),
      hp = XE(1607);
    const jp = new Map(FO.map((EE => {
        let {
          command: mE,
          action: XE
        } = EE;
        return [mE, XE]
      }))),
      zp = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      Qp = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        PD: "controller:keyboardTargetBookTitle"
      },
      Sp = EE => {
        const mE = (() => {
          const [, EE] = (0, gE.useReducer)((EE => EE + 1), 0);
          return EE
        })();
        (0, gE.useEffect)((() => {
          if (!EE) return;
          const XE = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const OE of XE) EE.addEventListener(OE, mE);
          document.addEventListener("selectionchange", mE);
          const uE = new MutationObserver(mE);
          return uE.observe(EE, {
            attributeFilter: ["placeholder"]
          }), () => {
            uE.disconnect();
            for (const uE of XE) EE.removeEventListener(uE, mE);
            document.removeEventListener("selectionchange", mE)
          }
        }), [EE, mE])
      },
      ip = EE => {
        EE.preventDefault()
      },
      sp = EE => {
        "mouse" !== EE.pointerType && EE.preventDefault()
      },
      Rp = () => {
        var EE;
        const {
          t: mE
        } = (0, OE.F)(), XE = (() => {
          const [EE, mE] = (0, gE.useState)(yp.getState());
          return (0, gE.useEffect)((() => yp.subscribe((() => {
            mE(yp.getState())
          }))), []), EE
        })(), uE = (0, LE.A)(), pE = (0, gE.useRef)(null);
        (0, cE.p)(), (0, LE.D)(), (0, gE.useEffect)((() => {
          const EE = yp.install(),
            mE = null;
          return () => {
            EE(), null === mE || void 0 === mE || mE()
          }
        }), []);
        const lE = (0, bp.q)(),
          UE = XE.visible && "chat" === XE.kind ? XE.target : null;
        Sp(UE);
        const DE = null !== (EE = null === UE || void 0 === UE ? void 0 : UE.value) && void 0 !== EE ? EE : "",
          qE = (0, Dp.c)(DE, DE.startsWith("/") ? (0, Hp.e)() : [], Dp.g.length),
          IE = DE.startsWith("/"),
          ME = IE ? Dp.g.map(((EE, mE) => {
            var XE;
            return null !== (XE = qE[mE]) && void 0 !== XE ? XE : ""
          })) : lE;
        if ((0, gE.useEffect)((() => {
            yp.editor.setPhraseRow(ME, IE)
          })), (0, gE.useEffect)((() => {
            const EE = pE.current;
            if (EE) return EE.addEventListener("touchstart", ip, {
              passive: !1
            }), () => {
              EE.removeEventListener("touchstart", ip)
            }
          }), [XE.visible]), !XE.visible) return null;
        const eE = Ip(XE),
          AE = tO(eE),
          PE = EE => "char" === EE.type ? lp(EE.char, XE.page, XE.shift) : "phrase" === EE.type ? ME[EE.phraseIndex] : (EE => {
            switch (EE) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === XE.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return zp[ZO(XE.page, XE.accentsFirst)[EE]];
              case "space":
                return mE("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return mE("chat" === XE.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(EE.command),
          oE = EE => {
            yp.editor.pressKey(EE)
          };
        return (0, NE.jsxs)(hp.e, {
          level: 3,
          ref: pE,
          className: xE()(fX.p, "top" === XE.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: XE.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": eE.length,
            "--pad-keyboard-height": `${XE.maxHeightPx}px`
          },
          onPointerDown: sp,
          onMouseDown: ip,
          children: [(0, NE.jsx)(Bp, {
            target: XE.target,
            label: XE.kind ? mE(Qp[XE.kind]) : XE.target.placeholder || mE("controller:keyboardTargetText")
          }), (0, NE.jsx)("div", {
            className: "PadKeyboardRows",
            children: eE.map(((EE, mE) => (0, NE.jsx)("div", {
              className: xE()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === EE[0].type
              }),
              children: EE.map(((EE, OE) => {
                const pE = uE && XE.focus.row === mE && XE.focus.col === OE,
                  lE = "command" === EE.type ? jp.get(EE.command) : void 0;
                return (0, NE.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: EE.width / AE * 100 + "%"
                  },
                  children: (0, NE.jsxs)(hp.e, {
                    level: 2,
                    className: xE()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: pE,
                      PadKeyboardKeyCommand: "command" === EE.type,
                      PadKeyboardKeyPhrase: "phrase" === EE.type,
                      PadKeyboardKeyActive: "command" === EE.type && "shift" === EE.command && "off" !== XE.shift,
                      PadKeyboardKeySubmit: "command" === EE.type && "submit" === EE.command
                    }),
                    role: "button",
                    onClick: () => {
                      oE({
                        row: mE,
                        col: OE
                      })
                    },
                    onTouchEnd: EE => {
                      var XE, uE;
                      EE.preventDefault(), XE = EE.changedTouches[0], uE = EE.currentTarget.getBoundingClientRect(), XE && XE.clientX >= uE.left && XE.clientX <= uE.right && XE.clientY >= uE.top && XE.clientY <= uE.bottom && oE({
                        row: mE,
                        col: OE
                      })
                    },
                    children: [(0, NE.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: PE(EE)
                    }), uE && lE && (0, NE.jsx)(TO, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, CE.g)(lE)
                    })]
                  })
                }, OE)
              }))
            }, mE)))
          })]
        })
      },
      Bp = EE => {
        let {
          target: mE,
          label: XE
        } = EE;
        Sp(mE);
        const uE = (0, gE.useRef)(null),
          OE = (0, gE.useRef)(null),
          pE = mE instanceof HTMLTextAreaElement;
        (0, gE.useLayoutEffect)((() => {
          const EE = uE.current,
            mE = OE.current;
          pE ? EE.scrollTop = mE.offsetTop - EE.clientHeight / 2 : EE.scrollLeft = mE.offsetLeft - EE.clientWidth / 2
        }));
        const {
          value: lE,
          start: UE,
          end: DE
        } = (0, kE.k)(mE), qE = "password" === mE.type ? "\u2022".repeat(lE.length) : lE;
        return (0, NE.jsxs)(hp.e, {
          level: 2,
          className: "PadKeyboardPreview",
          children: [(0, NE.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: XE
          }), (0, NE.jsxs)("div", {
            ref: uE,
            className: xE()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: pE
            }),
            children: [(0, NE.jsx)("span", {
              children: qE.slice(0, UE)
            }), (0, NE.jsx)("span", {
              ref: OE,
              className: "PadKeyboardCaret"
            }), UE !== DE && (0, NE.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: qE.slice(UE, DE)
            }), (0, NE.jsx)("span", {
              children: qE.slice(DE)
            }), 0 === qE.length && mE.placeholder && mE.placeholder !== XE && (0, NE.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: mE.placeholder
            })]
          })]
        })
      };
    var fp = XE(1912),
      Kp = XE(6464);
    const gp = function() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return mE.map(CE.g)
      },
      Wp = (EE, mE) => {
        const XE = dX(EE);
        return XE ? [{
          glyphs: [XE],
          labelKey: mE
        }] : []
      },
      xp = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      Np = "--pad-hint-bar-clearance",
      Fp = "[data-pad-hint-bar-avoid]",
      wp = EE => {
        const mE = [];
        for (const XE of EE)(0, aE.p)(XE) && mE.push(XE.getBoundingClientRect());
        return mE
      },
      Gp = EE => {
        if (!EE) return null;
        const mE = (0, qu.d)(),
          XE = mE ? wp(((EE, mE) => {
            const XE = EE.closest(Fp);
            return XE ? [XE] : ("popup" === mE ? document : EE).querySelectorAll(Fp)
          })(mE.root, mE.layer.kind)) : [],
          uE = !mE || mE.root.hasAttribute("data-pad-shows-hud");
        if (((0, Kp.i)(null === mE || void 0 === mE ? void 0 : mE.layer.kind, (0, Kp.m)()) || uE) && XE.push(...wp(document.querySelectorAll(xp.join(",")))), 0 === XE.length) return null;
        const {
          width: OE,
          height: pE
        } = EE.getBoundingClientRect(), lE = window.innerHeight - 8, UE = (0, Kp.p)(lE, {
          width: OE,
          height: pE
        }, window.innerWidth / 2, XE, 8);
        return UE === lE ? null : Math.round(window.innerHeight - UE)
      },
      vp = EE => {
        const mE = document.documentElement.style,
          XE = EE ? `${Math.round(window.innerHeight-EE.getBoundingClientRect().top)}px` : "";
        mE.getPropertyValue(Np) !== XE && (XE ? mE.setProperty(Np, XE) : mE.removeProperty(Np))
      },
      np = () => {
        const {
          t: EE
        } = (0, OE.F)(), {
          hideButtonHints: mE
        } = (0, cE.p)(), XE = (0, LE.A)(), [uE, pE] = (0, gE.useState)(!1), [lE, qE] = (0, gE.useState)([]), [eE, AE] = (0, gE.useState)(null), PE = (0, gE.useRef)(null), oE = (0, gE.useRef)(null);
        (0, MO.c)(ep.e, (EE => {
          pE(EE)
        })), (0, MO.c)(Kp.n, (() => {
          var EE;
          null === (EE = oE.current) || void 0 === EE || EE.call(oE)
        }));
        const JE = XE && !mE && !uE;
        return (0, gE.useEffect)((() => {
          if (!JE) return;
          let EE = null;
          const mE = () => {
            const mE = (() => {
                var EE;
                const mE = IE.e.getActiveConsumerName(),
                  XE = (0, Kp.h)();
                if (XE) {
                  const EE = (0, CE.g)(XE),
                    mE = "emoteWheel" === XE && "wheel" === (0, cE.i)().emoteButton || !(0, ME.D)(IE.e.getLastFrame().values, EE) ? {
                      glyphs: gp("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [EE],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, CE.t)(EE)],
                    labelKey: "controller:wheelChoose"
                  }, mE, {
                    glyphs: gp("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const uE = (0, qu.d)();
                if (!uE || "focus" !== mE && "cursor" !== mE) return (0, Kp.e)(CE.g);
                const OE = [],
                  pE = {
                    glyphs: gp("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  lE = (0, nE.B)(uE.root),
                  UE = lE ? !(0, aE.t)(lE) : Boolean(uE.layer.close),
                  qE = !lE && uE.layer.closeLabelKey ? uE.layer.closeLabelKey : pE.labelKey,
                  LE = UE ? [{
                    ...pE,
                    labelKey: qE
                  }] : [],
                  eE = WX(uE.layer.kind) ? [{
                    glyphs: gp("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === mE) return OE.push({
                  glyphs: gp("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), OE.push({
                  glyphs: gp("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), OE.push(...LE), OE.push(...eE), OE.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Hu() && OE.push({
                  glyphs: gp("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), OE;
                const AE = du.getFocused();
                AE && (0, Su.d)(AE) ? OE.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : AE && (0, nE.J)(AE) ? OE.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : OE.push({
                  glyphs: gp("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const PE = AE ? null === (EE = oX(AE)) || void 0 === EE ? void 0 : EE.dataset.padSecondary : void 0;
                PE && OE.push({
                  glyphs: gp("menuSecondary"),
                  labelKey: PE
                }), OE.push(...null !== AE && void 0 !== AE && AE.closest("[data-pad-friends-column]") ? [pE] : LE), OE.push(...eE);
                const oE = "home" === uE.layer.kind;
                if (mu(uE.root) || !GX(uE.root) && !Xu(uE) ? oE && OE.push({
                    glyphs: gp("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusRows"
                  }) : OE.push({
                    glyphs: gp("menuTabPrevious", "menuTabNext"),
                    labelKey: "controller:menusTabs"
                  }), oE && (OE.push(...Wp("inventory", "controller:menusFriends")), PE || OE.push({
                    glyphs: gp("menuSecondary"),
                    labelKey: "controller:menusSearch"
                  }), OE.push(...Wp("pause", "general:menu")), OE.push(...Wp("leaderboard", "controller:menusNotifications"))), "inGame" === DE.e.get("gameState") && "popup" !== uE.layer.kind && (0, qX.y)()) {
                  const EE = (0, IX.p)(CX.f.stack()) && Eu();
                  OE.push(...Wp("leaderboard", EE ? "controller:menusLobby" : "controller:menusClose"))
                }
                return OE.push({
                  glyphs: gp("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), OE
              })(),
              XE = Gp(PE.current),
              uE = ((EE, mE) => `${EE.map((EE=>`${EE.glyphs.join("+")}:${EE.labelKey}`)).join("|")}@${mE}`)(mE, XE);
            uE !== EE && (EE = uE, (0, UE.unstable_batchedUpdates)((() => {
              qE(mE), AE(XE)
            }))), vp(PE.current)
          };
          mE(), oE.current = mE;
          const XE = requestAnimationFrame(mE),
            uE = setInterval(mE, 150);
          return () => {
            oE.current = null, cancelAnimationFrame(XE), clearInterval(uE), vp(null)
          }
        }), [JE]), (0, gE.useLayoutEffect)((() => {
          if (!JE) return;
          if (0 === lE.length) return void vp(null);
          const EE = Gp(PE.current);
          EE === eE ? vp(PE.current) : AE(EE)
        }), [JE, lE, eE]), JE && 0 !== lE.length ? (0, NE.jsx)("div", {
          ref: PE,
          className: "PadButtonHintBar SmallTextBold",
          style: null === eE ? void 0 : {
            bottom: eE
          },
          "aria-hidden": !0,
          children: lE.map((mE => (0, NE.jsxs)("div", {
            className: "PadButtonHint",
            children: [mE.glyphs.map((EE => (0, NE.jsx)(TO, {
              glyph: EE,
              className: "PadButtonHintGlyph"
            }, EE))), (0, NE.jsx)("span", {
              children: EE(mE.labelKey)
            })]
          }, mE.labelKey)))
        }) : null
      };
    var Vp = XE(2394);
    const Yp = [aE.b, "label", "[data-pad-slider]"].join(","),
      kp = "data-pad-cursor-probe",
      rp = EE => {
        var mE;
        const XE = (EE => {
          const mE = [];
          for (let uE = EE; uE && uE !== document.body && uE !== document.documentElement && (mE.push(uE), !(mE.length > 8)); uE = uE.parentElement);
          const XE = document.documentElement.classList.contains(LE.u) ? mE[mE.length - 1] : void 0;
          null === XE || void 0 === XE || XE.setAttribute(kp, "");
          try {
            return mE.map((EE => ({
              element: EE,
              cursor: getComputedStyle(EE).cursor
            })))
          } finally {
            null === XE || void 0 === XE || XE.removeAttribute(kp)
          }
        })(EE);
        if ("pointer" !== (null === (mE = XE[0]) || void 0 === mE ? void 0 : mE.cursor)) return null;
        let uE = 0;
        for (; uE + 1 < XE.length && "pointer" === XE[uE + 1].cursor;) uE++;
        return XE[uE].element
      },
      Zp = (EE, mE, XE, uE) => {
        const OE = uE.root.contains(EE) ? uE.root : null;
        for (let pE = EE; pE && pE !== document.body && pE !== document.documentElement; pE = pE.parentElement) {
          if (pE instanceof HTMLElement && zE(pE, mE) && RE(pE, mE, XE)) return pE;
          if (pE === OE) break
        }
        return "home" === uE.layer.kind || "gamePage" === uE.layer.kind ? ((EE, mE) => {
          const XE = document.scrollingElement;
          return XE instanceof HTMLElement && ![document.documentElement, document.body].some((mE => {
            const XE = getComputedStyle(mE),
              uE = "y" === EE ? XE.overflowY : XE.overflowX;
            return "hidden" === uE || "clip" === uE
          })) && RE(XE, EE, mE) ? XE : null
        })(mE, XE) : null
      };
    const dp = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, eE.d)(ME.o), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const EE = IE.e.register({
              name: "cursor",
              isActive: () => "cursor" === hu(),
              onFrame: EE => {
                this.onFrame(EE)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: EE => (0, IE.h)(EE) || EE === (0, CE.g)("menuConfirm") && (0, nE.L)((0, LE.e)())
            }),
            mE = (0, qu.g)((EE => {
              const mE = EE.getRoot();
              mE && this.layerPoints.delete(mE), mE === this.layerRoot && (this.layerRoot = null)
            })),
            XE = qE.n.subscribe("appManagerUpdated|activeInputDevice", (EE => {
              "gamepad" !== EE && this.active && !this.hidden && this.hide()
            }));
          return () => {
            EE(), mE(), qE.n.unsubscribe(XE), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, LE.m)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.DI()
        }
        activate(EE) {
          this.active = !0, this.hidden = !1;
          const mE = Tu();
          !mE || mE.root && mE.root !== EE.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(EE), this.jumpTo(mE.point))
        }
        jumpTo(EE) {
          this.state = {
            x: EE.x,
            y: EE.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.DI())
        }
        onFrame(EE) {
          const mE = (0, qu.d)();
          if (!mE) return;
          if (this.active || this.activate(mE), this.followPage(mE)) return;
          this.followLayer(mE);
          const XE = EE.wokeDevice ? (0, LE.e)() : null;
          if (XE && this.jumpTo(XE), !(0, LE.m)()) return void this.hide();
          const uE = (0, CE.g)("menuToggleCursor");
          if (EE.wasPressed(uE)) return IE.e.consumeButton(uE), void Ju(this.getHandoff(null));
          if (this.handBackToFocus(EE)) return;
          const OE = (0, CE.g)("menuConfirm"),
            pE = (0, CE.g)("menuSecondary");
          if (EE.wasPressed((0, CE.g)("menuBack"))) return (0, nE.m)(mE.root) || (0, nE.h)(mE.root) || (0, qu.c)(), void this.DI();
          if (pu(null, EE, mE)) return EE.wasReleased(OE) && this.press && (this.updateHit(!1), this.updateConfirm(EE, OE)), void this.DI();
          if (document.pointerLockElement) return void this.hide();
          const lE = ju() ? {
              x: 0,
              y: 0
            } : (EE => {
              const mE = (EE, mE) => (EE ? 1 : 0) - (mE ? 1 : 0);
              return {
                x: mE(EE.isHeld("Right"), EE.isHeld("Left")),
                y: mE(EE.isHeld("Down"), EE.isHeld("Up"))
              }
            })(EE),
            UE = (0, cE.i)().moveDeadzone,
            DE = ((EE, mE) => {
              const XE = (0, ME.g)(EE, TE(mE));
              return Math.hypot(XE.x, XE.y)
            })(EE.leftStick, UE) > 0 || 0 !== lE.x || 0 !== lE.y;
          if (this.hidden) {
            const mE = EE.wasPressed(OE),
              XE = EE.wasPressed(pE);
            if (!DE && !HE(EE.rightStick) && !mE && !XE && !EE.wokeDevice) return void this.DI();
            if (this.hidden = !1, this.updateHit(!1), mE || XE) return mE && (this.press = {
              kind: "ignored"
            }, EE.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.DI()
          }
          this.movePendingPageStart(DE);
          const qE = this.getPoint();
          this.state = bE(this.state, {
            stick: EE.leftStick,
            moveDeadzone: UE,
            dpad: lE,
            dtMs: EE.dtMs,
            cursorSpeedPercent: (0, cE.i)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const eE = this.state.x !== qE.x || this.state.y !== qE.y,
            AE = [OE, pE].some((mE => EE.wasPressed(mE) || EE.wasReleased(mE)));
          (eE || AE || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(eE), this.updateConfirm(EE, OE), this.updateSecondary(EE, pE), this.updateScroll(EE, mE), this.DI()
        }
        followPage(EE) {
          const mE = "home" === EE.layer.kind || "gamePage" === EE.layer.kind,
            XE = this.page;
          if (this.page = mE ? {
              key: (0, qu.j)(EE.layer),
              root: EE.root
            } : null, !this.page || !XE || XE.root !== EE.root || XE.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(EE), "hybrid" === ou()) return eu = null, Lu = null, Au.lock(), !0;
          const {
            key: uE
          } = this.page;
          return this.pendingPageStart = {
            root: EE.root,
            key: uE,
            returning: du.notePageEnteredByCursor(uE),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(EE) {
          const mE = this.pendingPageStart;
          if (!mE) return;
          if (EE || mE.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const XE = mE.returning ? du.recallStop(mE.root, mE.key) : null;
          if (!XE && mE.returning && performance.now() - mE.enteredAtMs < 1e3) return;
          const uE = null !== XE && void 0 !== XE ? XE : du.pickInitial(mE.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: mE.enteredAtMs
          });
          uE && (this.pendingPageStart = null, this.jumpTo((0, nE.D)(uE)))
        }
        setLayer(EE) {
          this.layerRoot = EE.root, this.layerOrder = EE.order
        }
        followLayer(EE) {
          var mE;
          if (EE.root === this.layerRoot) return;
          null !== (mE = this.layerRoot) && void 0 !== mE && mE.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const XE = this.layerPoints.get(EE.root),
            uE = XE && EE.order <= this.layerOrder ? XE : du.getLayerStartPoint(EE.root);
          this.setLayer(EE), this.jumpTo(uE)
        }
        getHandoff(EE) {
          var mE;
          return {
            point: this.getPoint(),
            element: null !== (mE = this.interactive) && void 0 !== mE ? mE : this.findDraggedSliderNearby(),
            direction: EE
          }
        }
        findDraggedSliderNearby() {
          const EE = this.draggedSlider;
          if (null === EE || void 0 === EE || !EE.isConnected) return null;
          const mE = EE.getBoundingClientRect(),
            {
              y: XE
            } = this.getPoint();
          return XE >= mE.top - 40 && XE <= mE.bottom + 40 ? EE : null
        }
        handBackToFocus(EE) {
          if (!ju()) return !1;
          const mE = ME.u.find((mE => EE.wasPressed(mE)));
          return !!mE && (XE = this.getHandoff(mE), eu = Iu(XE), Lu = null, Au.lock(), IE.e.handOffHeldInput(), !0);
          var XE
        }
        getAssistContext() {
          const EE = this.interactive;
          if (null === EE || void 0 === EE || !EE.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const mE = EE.getBoundingClientRect();
          if (mE.width > .4 * window.innerWidth || mE.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const XE = (0, cE.i)().cursorMagnetism && !(0, Vp.f)(EE) && !EE.closest("[data-pad-slider]"),
            uE = this.magnet && this.magnet !== EE && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : mE;
          return {
            overInteractive: !0,
            magnetTarget: XE ? {
              x: uE.left + uE.width / 2,
              y: uE.top + uE.height / 2
            } : null
          }
        }
        updateHit(EE) {
          this.lastHitTestMs = performance.now();
          const mE = this.getPoint(),
            XE = document.elementFromPoint(mE.x, mE.y),
            uE = XE && !(0, PE.n)(XE) && (EE => {
              var mE;
              const XE = (0, qu.d)();
              return !(XE && !XE.root.contains(EE) && !EE.closest(".tooltip-container")) || !(null !== (mE = document.getElementById("root")) && void 0 !== mE && mE.contains(EE))
            })(XE) ? XE : null;
          if (uE !== this.hit) return (0, nE.t)(this.hit, uE, mE), this.hit = uE, void this.setInteractive(uE ? (EE => {
            const mE = EE.closest(Yp);
            if (mE) {
              var XE, uE;
              const EE = null !== (XE = null === (uE = mE.parentElement) || void 0 === uE ? void 0 : uE.closest("[data-pad-focusable]")) && void 0 !== XE ? XE : mE;
              return (0, aE.t)(EE) ? {
                element: null,
                magnet: null
              } : {
                element: EE,
                magnet: mE
              }
            }
            const OE = rp(EE);
            return {
              element: OE,
              magnet: OE
            }
          })(uE) : {
            element: null,
            magnet: null
          });
          EE && uE && (0, nE.t)(uE, uE, mE)
        }
        setInteractive(EE) {
          let {
            element: mE,
            magnet: XE
          } = EE;
          this.interactive = mE, this.magnet = XE
        }
        clearHover() {
          this.hit && (0, nE.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const EE = this.hit;
          if (!EE || (0, nE.J)(EE)) return {
            kind: "ignored"
          };
          const mE = (0, Su.d)(EE),
            XE = EE.closest("[data-pad-slider]");
          return mE && XE ? {
            kind: "slider",
            slider: XE,
            adjuster: mE
          } : ((0, nE.v)(EE, this.getPoint()), {
            kind: "pointer",
            target: EE
          })
        }
        applySliderFraction(EE) {
          var mE;
          const XE = EE.slider.getBoundingClientRect(),
            uE = XE.height > XE.width,
            OE = null === (mE = EE.slider.querySelector("[data-pad-slider-handle]")) || void 0 === mE ? void 0 : mE.getBoundingClientRect(),
            pE = OE ? uE ? OE.height : OE.width : 0,
            lE = (uE ? XE.height : XE.width) - pE;
          if (lE <= 0) return;
          const UE = uE ? XE.bottom - pE / 2 - this.state.y : this.state.x - XE.left - pE / 2;
          EE.adjuster.setFraction(Math.max(0, Math.min(1, UE / lE)))
        }
        updateConfirm(EE, mE) {
          EE.wasPressed(mE) && (this.press = EE.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const XE = this.press;
          if (!XE) return;
          if (EE.isHeld(mE)) return "slider" === XE.kind && this.applySliderFraction(XE), void this.updateRepeat();
          this.press = null;
          const uE = this.repeated;
          if (this.endRepeat(), !EE.wasReleased(mE)) return void this.endPressWithoutClick(XE);
          const OE = this.getPoint(),
            pE = this.hit;
          if ("slider" === XE.kind && XE.adjuster.endDrag(), "pointer" === XE.kind) {
            const EE = null !== pE && void 0 !== pE ? pE : XE.target.isConnected ? XE.target : null;
            EE && (0, nE.x)(EE, OE);
            const mE = pE && XE.target.isConnected && !uE ? ((EE, mE) => {
              for (let XE = EE; XE; XE = XE.parentElement)
                if (XE.contains(mE)) return XE;
              return null
            })(XE.target, pE) : null;
            mE && (du.noteCursorActivation(mE), (0, PE.e)(mE, new MouseEvent("click", (0, nE.V)(OE, 0, 0))), (0, nE.i)(mE), (0, nE.R)(mE) && (0, nE.P)(mE))
          }
        }
        beginRepeat() {
          var EE, mE, XE;
          const uE = null !== (EE = null === (mE = this.hit) || void 0 === mE ? void 0 : mE.closest("[data-pad-repeat]")) && void 0 !== EE ? EE : null;
          this.repeatStop = uE, this.repeatKey = null !== (XE = null === uE || void 0 === uE ? void 0 : uE.getAttribute("data-pad-repeat")) && void 0 !== XE ? XE : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const EE = this.repeatStop;
          if (!EE) return;
          const mE = this.hit;
          EE.isConnected && !(0, aE.t)(EE) && EE.getAttribute("data-pad-repeat") === this.repeatKey && mE && EE.contains(mE) ? EE.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, du.noteCursorActivation(EE), (0, PE.e)(EE, new MouseEvent("click", (0, nE.V)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(EE) {
          "slider" === EE.kind && EE.adjuster.endDrag(), "pointer" === EE.kind && EE.target.isConnected && (0, nE.x)(EE.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(EE, mE) {
          EE.wasPressed(mE) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !EE.isHeld(mE) && (this.secondaryArmed = !1, EE.wasReleased(mE) && this.hit && (0, nE.p)(this.hit, this.getPoint(), 2))
        }
        updateScroll(EE, mE) {
          const XE = hE(EE.rightStick, EE.dtMs);
          if (0 === XE.x && 0 === XE.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + XE.x,
            y: this.scrollRemainder.y + XE.y
          };
          const uE = Math.trunc(this.scrollRemainder.x),
            OE = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - uE,
            y: this.scrollRemainder.y - OE
          };
          const pE = this.hit;
          if (!pE) return;
          let lE = !1;
          if (0 !== OE) {
            const EE = Zp(pE, "y", OE > 0 ? 1 : -1, mE);
            EE && (EE.scrollBy({
              top: OE,
              behavior: "instant"
            }), lE = !0)
          }
          if (0 !== uE) {
            const EE = Zp(pE, "x", uE > 0 ? 1 : -1, mE);
            EE && (EE.scrollBy({
              left: uE,
              behavior: "instant"
            }), lE = !0)
          }
          lE && (this.lastHitTestMs = -1 / 0)
        }
        DI() {
          YE.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      ap = () => {
        const EE = (0, gE.useMemo)((() => new GE), []),
          mE = (0, LE.A)();
        return (0, gE.useEffect)((() => {
          if (!mE) return;
          let XE = 0,
            uE = {
              of: null,
              atMs: 0,
              list: []
            };
          const OE = document.getElementsByClassName(zu),
            pE = EE => {
              for (const mE of [...OE]) mE !== EE && mE.classList.remove(zu)
            },
            lE = () => {
              var mE;
              XE = requestAnimationFrame(lE);
              const OE = (() => {
                const EE = du.getFocused();
                if (du.isActive() && null !== EE && void 0 !== EE && EE.isConnected) return EE;
                const mE = dp.getHighlighted();
                return null !== mE && void 0 !== mE && mE.isConnected ? mE : null
              })();
              pE(OE), OE && !OE.classList.contains(zu) && OE.classList.add(zu);
              const UE = null !== (mE = null === OE || void 0 === OE ? void 0 : OE.closest("[data-pad-reticle-box]")) && void 0 !== mE ? mE : OE;
              EE.show(UE ? ((EE, mE) => {
                let XE = EE.left,
                  uE = EE.top,
                  OE = EE.right,
                  pE = EE.bottom;
                for (const lE of mE) {
                  if (!lE) continue;
                  const EE = fE(lE);
                  XE = Math.max(XE, EE.left), uE = Math.max(uE, EE.top), OE = Math.min(OE, EE.right), pE = Math.min(pE, EE.bottom)
                }
                return OE <= XE || pE <= uE ? null : {
                  left: XE,
                  top: uE,
                  width: OE - XE,
                  height: pE - uE
                }
              })(UE.getBoundingClientRect(), (EE => {
                const mE = performance.now();
                return (uE.of !== EE || mE - uE.atMs > 500) && (uE = {
                  of: EE,
                  atMs: mE,
                  list: [QE(EE, "y"), QE(EE, "x")]
                }), uE.list
              })(UE)) : null)
            };
          return XE = requestAnimationFrame(lE), () => {
            cancelAnimationFrame(XE), pE(null), EE.hide()
          }
        }), [mE, EE]), (0, NE.jsx)(vE, {
          placer: EE,
          className: "PadFocusRing"
        })
      },
      tp = (EE, mE) => {
        EE.style.transform = `translate3d(${mE.x}px, ${mE.y}px, 0)`, EE.classList.toggle("Visible", mE.visible), EE.classList.toggle("Pressed", mE.pressed)
      },
      El = () => {
        const EE = (0, gE.useRef)(null);
        return (0, gE.useEffect)((() => {
          const mE = YE.subscribe((mE => {
            EE.current && tp(EE.current, mE)
          }));
          return EE.current && tp(EE.current, YE.get()), mE
        }), []), (0, NE.jsx)("div", {
          ref: EE,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, NE.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      ml = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      Xl = "PadOverThirdParty",
      ul = new Set(ml.map((EE => EE.id))),
      Ol = () => {
        const EE = ml.map((EE => {
            let {
              id: mE,
              find: XE,
              startSelectors: uE
            } = EE;
            return (0, qu.i)({
              id: mE,
              kind: "popup",
              getRoot: () => {
                const EE = XE(),
                  mE = EE ? ((EE, mE) => {
                    var XE;
                    for (const uE of mE) {
                      const mE = EE.querySelector(uE);
                      if (mE) return mE
                    }
                    return null !== (XE = [...EE.querySelectorAll("button")].find((EE => !EE.matches(".fc-cta-consent")))) && void 0 !== XE ? XE : null
                  })(EE, uE) : null;
                if (EE && mE && !mE.hasAttribute("data-pad-default-focus")) {
                  for (const mE of EE.querySelectorAll("[data-pad-default-focus]")) mE.removeAttribute("data-pad-default-focus");
                  for (const mE of EE.querySelectorAll("[data-pad-hint-bar-avoid]")) mE.removeAttribute("data-pad-hint-bar-avoid");
                  mE.setAttribute("data-pad-default-focus", ""), ((EE, mE) => {
                    let XE = EE;
                    for (let uE = EE.parentElement; uE && mE.contains(uE) && !(uE.getBoundingClientRect().height >= window.innerHeight / 2); uE = uE.parentElement) XE = uE;
                    return XE
                  })(mE, EE).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return EE
              },
              close: null,
              memoryKey: null
            })
          })),
          mE = document.documentElement,
          XE = lE.d.onFrame((() => {
            const EE = (0, LE.m)() ? (0, qu.d)() : null,
              XE = !!EE && (uE = EE.layer, ul.has(uE.id));
            var uE;
            mE.classList.contains(Xl) !== XE && mE.classList.toggle(Xl, XE)
          }));
        return () => {
          for (const mE of EE) mE();
          XE(), mE.classList.remove(Xl)
        }
      },
      pl = "PadLargePointer",
      ll = () => {
        (0, gE.useEffect)((() => {
          const EE = (0, PE.l)(document.body),
            mE = du.install(),
            XE = dp.install(),
            uE = Ol();
          return () => {
            EE(), mE(), XE(), uE()
          }
        }), []);
        const {
          largePointer: EE
        } = (0, cE.p)(), mE = (0, fp.w)() && EE;
        return (0, gE.useEffect)((() => {
          if (mE) return document.documentElement.classList.add(pl), () => {
            document.documentElement.classList.remove(pl)
          }
        }), [mE]), (0, UE.createPortal)((0, NE.jsxs)(NE.Fragment, {
          children: [(0, NE.jsx)(np, {}), (0, NE.jsx)(ap, {}), (0, NE.jsx)(El, {})]
        }), document.body)
      };
    var Ul = XE(12636),
      Dl = XE(12667),
      ql = XE(12642);
    XE(12706);
    const Cl = (EE, mE) => {
        const [XE, uE] = (0, gE.useState)(!1), [OE, pE] = (0, gE.useState)(null), lE = (0, gE.useRef)(null), UE = (0, gE.useCallback)((EE => {
          lE.current = EE, pE(EE)
        }), []), DE = (0, gE.useCallback)((() => {
          uE(!1), UE(null)
        }), [UE]), CE = (0, gE.useCallback)((() => {
          uE(!0)
        }), []), IE = (0, gE.useCallback)(((EE, mE) => {
          UE((0, ql.F)(EE, mE, lE.current))
        }), [UE]);
        return (0, gE.useLayoutEffect)((() => (mE(XE), (0, Kp.u)(EE, XE), qE.n.DI(Kp.n), () => {
          mE(!1), (0, Kp.u)(EE, !1), qE.n.DI(Kp.n)
        })), [XE, EE, mE]), (0, MO.c)("appManagerUpdated|activeInputDevice", (EE => {
          "gamepad" !== EE && DE()
        })), (0, MO.c)("appManagerUpdated|gameState", (EE => {
          "inGame" !== EE && DE()
        })), (0, MO.c)("appManagerUpdated|menuStack", (() => {
          (0, qX.v)() && DE()
        })), {
          open: XE,
          picked: OE,
          pickedRef: lE,
          show: CE,
          aim: IE,
          close: DE
        }
      },
      Il = EE => {
        let {
          className: mE,
          slotCount: XE,
          picked: uE,
          slotLabel: OE,
          renderSlot: pE,
          centre: lE,
          maskedSlot: UE
        } = EE;
        const DE = Array.from({
          length: XE
        }, ((EE, mE) => mE));
        return (0, NE.jsx)("div", {
          className: xE()("EmoteWheelOverlay PadRadialWheel", mE),
          children: (0, NE.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * ql.q + "rem",
              height: 2 * ql.q + "rem"
            },
            children: [(0, NE.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${ql.m} ${ql.m}`,
              children: [DE.map((EE => (0, NE.jsx)("path", {
                d: (0, ql.u)(EE, XE, ql.d, ql.g, ql.i),
                className: xE()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: EE === uE
                }),
                "aria-label": OE(EE),
                "data-replay-mask-text": (null === UE || void 0 === UE ? void 0 : UE(EE)) || void 0
              }, EE))), (0, NE.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: ql.d,
                cy: ql.d,
                r: ql.i
              }), (0, NE.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: ql.d,
                cy: ql.d,
                r: ql.g
              }), null !== uE && (0, NE.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, ql.u)(uE, XE, ql.d, ql.g, ql.i)
              })]
            }), DE.map((EE => {
              const mE = (0, ql.x)(EE, XE);
              return (0, NE.jsx)("div", {
                className: xE()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: EE === uE
                }),
                style: {
                  left: `calc(50% + ${ql.c*Math.cos(mE)}rem)`,
                  top: `calc(50% + ${ql.c*Math.sin(mE)}rem)`
                },
                "aria-hidden": !0,
                "data-replay-mask-text": (null === UE || void 0 === UE ? void 0 : UE(EE)) || void 0,
                children: pE(EE)
              }, EE)
            })), (0, NE.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: lE
            })]
          })
        })
      },
      cl = Dp.g.length,
      Ll = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = Cl("chat", gX.r), XE = (0, bp.q)(), uE = (0, bp.m)(), pE = EE => void 0 !== uE[Dp.g[EE]];
        return (0, MO.c)(gX.o, (() => {
          mE.open || (0, Ul.e)() || (0, Dl.s)() || "inGame" !== DE.e.get("gameState") || (0, qX.v)() || !(0, fX.c)() || mE.show()
        })), (0, MO.c)(gX.f, (EE => {
          mE.open && mE.aim(EE, cl)
        })), (0, MO.c)(gX.l, (() => {
          var EE;
          if (!mE.open) return;
          const uE = mE.pickedRef.current;
          null !== uE ? Dp.j.claim(performance.now()) && (mE.close(), null === (EE = (0, fX.c)()) || void 0 === EE || EE.sendLine(XE[uE])) : mE.close()
        })), (0, MO.c)(gX.i, mE.close), mE.open ? (0, NE.jsx)(Il, {
          className: "QuickChatWheel",
          slotCount: cl,
          picked: mE.picked,
          slotLabel: EE => XE[EE],
          renderSlot: EE => XE[EE],
          maskedSlot: pE,
          centre: null === mE.picked ? EE("controller:quickChatPick") : (0, NE.jsx)("span", {
            "data-replay-mask-text": pE(mE.picked) || void 0,
            children: XE[mE.picked]
          })
        }) : null
      },
      Ml = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = Cl("actionButton", Dl.u), [XE, uE] = (0, gE.useState)([]);
        if ((0, MO.c)(Dl.m, (EE => {
            mE.open || (0, Ul.e)() || (0, gX.d)() || "inGame" !== DE.e.get("gameState") || (0, qX.v)() || (uE(EE), mE.show())
          })), (0, MO.c)(Dl.e, (EE => {
            mE.open && mE.aim(EE, XE.length)
          })), (0, MO.c)(Dl.i, (() => {
            if (!mE.open) return;
            const EE = mE.pickedRef.current;
            mE.close(), null !== EE && qE.n.DI(Dl.p, XE[EE])
          })), (0, MO.c)(Dl.g, mE.close), !mE.open) return null;
        const pE = null !== mE.picked ? XE[mE.picked] : null;
        return (0, NE.jsx)(Il, {
          className: "ActionWheel",
          slotCount: XE.length,
          picked: mE.picked,
          slotLabel: mE => {
            const uE = XE[mE];
            return "reload" === uE.kind ? EE("controller:gameplayReload") : "customButton" === uE.kind ? uE.description || uE.icon : "touchButton" === uE.kind && "string" === typeof uE.label ? uE.label : ""
          },
          renderSlot: EE => (0, NE.jsx)(bO, {
            action: XE[EE]
          }),
          centre: pE ? (0, NE.jsx)(bO, {
            action: pE
          }) : EE("controller:actionWheelPick")
        })
      };
    var el = XE(129);
    const Al = () => ((0, gE.useEffect)((() => {
        var EE, mE;
        const XE = (0, PE.l)(document.getElementById("root")),
          uE = (0, LE.h)(),
          OE = (() => {
            const EE = [qE.n.subscribe(EO.d, (() => {
                OO("blockBreak")
              })), qE.n.subscribe("damagedByOtherPlayer", (0, tu.f)((() => {
                OO("damage")
              }))), qE.n.subscribe("yourAttackHit", (0, tu.f)((EE => {
                let {
                  hitSelf: mE
                } = EE;
                mE || OO("hit")
              })))],
              mE = lE.d.onActivePadChanged((EE => {
                EE && OO("connect")
              }));
            return () => {
              for (const mE of EE) qE.n.unsubscribe(mE);
              mE()
            }
          })(),
          pE = (() => {
            const EE = new CO({
              getVisitId: qO.getVisitSessionId,
              peekVisitId: qO.peekVisitSessionId,
              readReportedVisitId: () => {
                const EE = DO.j.getItem(IO);
                return "string" === typeof EE ? EE : null
              },
              writeReportedVisitId: EE => {
                DO.j.setItem(IO, EE)
              },
              isPadActive: LE.m,
              getPadFamily: () => {
                var EE, mE;
                return null !== (EE = null === (mE = lE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : null
              },
              canReport: lO.isBloxdGa4Ready,
              getInputType: UO.d,
              AI: lO.logControllerUsedToGtag
            });
            let mE = 0,
              XE = null;
            const uE = OE => {
                null === XE && ("notReady" !== EE.check(OE) || null !== XE || mE >= 20 || (mE++, XE = setTimeout((() => {
                  XE = null, uE(!1)
                }), 3e3)))
              },
              OE = qE.n.subscribe("appManagerUpdated|activeInputDevice", (() => {
                uE(!0)
              })),
              pE = (0, qO.onVisitStarted)((() => {
                mE = 0, uE(!0)
              }));
            return () => {
              qE.n.unsubscribe(OE), pE(), null !== XE && clearTimeout(XE)
            }
          })(),
          UE = lE.d.onFrame(((EE, mE, XE) => {
            const uE = (0, LE.t)(EE, XE);
            IE.e.dispatch(EE, mE, uE)
          }));
        let CE = null !== (EE = null === (mE = lE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : null;
        const ME = lE.d.onActivePadChanged((EE => {
            var mE, XE;
            (IE.e.reset(), (0, LE.x)(), qE.n.DI(lE.c, EE), (null !== (mE = null === EE || void 0 === EE ? void 0 : EE.family) && void 0 !== mE ? mE : null) !== CE) && (CE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.family) && void 0 !== XE ? XE : null, qE.n.DI(cE.e, (0, cE.i)()));
            !EE && (0, LE.m)() && (0, LE.z)(DE.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          eE = () => {
            "visible" !== document.visibilityState && IE.e.clear()
          },
          AE = () => {
            IE.e.clear()
          };
        document.addEventListener("visibilitychange", eE), window.addEventListener("blur", AE), lE.d.start(), (0, pO.e)();
        const oE = null;
        return () => {
          XE(), uE(), OE(), pE(), UE(), ME(), document.removeEventListener("visibilitychange", eE), window.removeEventListener("blur", AE), lE.d.stop(), null === oE || void 0 === oE || oE()
        }
      }), []), (0, NE.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, NE.jsx)(iO, {}), (0, NE.jsx)(xO, {}), (0, NE.jsx)(NO, {}), (0, NE.jsx)(Rp, {}), (0, NE.jsx)(ll, {}), (0, NE.jsx)(Ll, {}), (0, NE.jsx)(Ml, {})]
      })),
      Pl = () => el.featureFlags.useControllerSupport ? (0, NE.jsx)(Al, {}) : null;
    var ol = XE(12013),
      Jl = XE(12713);
    const Tl = new Set(pO.d),
      yl = EE => `${Jl.i}${(0,cE.k)()}/${EE}`,
      bl = EE => {
        if (!(0, Jl.g)(EE)) return null;
        const [mE, XE] = EE.slice(Jl.i.length).split("/");
        return (0, ol.e)(mE) && Tl.has(XE) ? (0, pO.c)(mE, XE) : null
      };
    var Hl = XE(12720);
    const hl = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, LE.A)(), {
          gameState: XE,
          isUiHidden: uE
        } = (0, DE.m)(["gameState", "isUiHidden"]), {
          hideButtonHints: pE,
          sneakMode: lE
        } = (0, cE.p)(), [UE, qE] = (0, gE.useState)(Hl.b);
        return (0, MO.c)(SO.t, qE), mE && !uE && "inGame" === XE && UE ? (0, NE.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!pE && (0, NE.jsx)(TO, {
            glyph: (0, CE.g)("toggle" === lE ? "sneak" : "sneakToggle")
          }), (0, NE.jsx)("span", {
            children: EE("controller:gameplaySneaking")
          })]
        }) : null
      },
      jl = 12,
      zl = EE => {
        let {
          trigger: mE,
          className: XE,
          children: uE
        } = EE;
        const OE = (0, gE.useRef)(null);
        return (0, gE.useEffect)((() => {
          let EE = 0;
          const XE = QE(mE, "y"),
            uE = () => {
              EE = requestAnimationFrame(uE);
              const pE = OE.current;
              if (!pE || null === mE || void 0 === mE || !mE.isConnected) return;
              const {
                left: lE,
                top: UE
              } = function(EE, mE, XE) {
                let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const pE = EE.left + EE.width / 2,
                  lE = Math.max(jl, XE.width - jl - mE.width),
                  UE = Math.min(Math.max(pE - mE.width / 2, jl), lE),
                  DE = XE.height - uE;
                let qE = 0,
                  CE = DE;
                if (OE) {
                  const EE = Math.max(0, OE.top),
                    uE = Math.min(DE, OE.bottom);
                  uE - EE >= Math.max(XE.height / 2, mE.height + 24) && (qE = EE, CE = uE)
                }
                const IE = EE.top + EE.height / 2 < (qE + CE) / 2 ? CE - jl - mE.height : qE + jl;
                return {
                  left: UE,
                  top: Math.max(jl, IE)
                }
              }(mE.getBoundingClientRect(), {
                width: pE.offsetWidth,
                height: pE.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(Np)) || 0, null !== XE && void 0 !== XE && XE.isConnected ? XE.getBoundingClientRect() : null);
              pE.style.transform = `translate3d(${Math.round(lE)}px, ${Math.round(UE)}px, 0)`, pE.style.visibility = "visible"
            };
          return uE(), () => {
            cancelAnimationFrame(EE)
          }
        }), [mE]), (0, NE.jsx)("div", {
          ref: OE,
          className: XE,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: uE
        })
      };
    var Ql = XE(1897),
      Sl = XE(12726),
      il = XE(1991),
      sl = XE(4282),
      Rl = XE(12735),
      Bl = XE(12742);
    const fl = {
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
      Kl = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, LE.A)(), XE = (0, Sl.b)(), uE = (0, KO.l)("_tasks"), pE = (0, KO.l)("_availableLeaderboards");
        if (!mE) return null;
        const lE = (EE => {
          let {
            hasShop: mE,
            hasTasksOrLeaderboards: XE,
            canInvite: uE
          } = EE;
          const OE = [];
          return mE && OE.push("shop"), XE && OE.push("tasks"), uE && OE.push("invite"), OE.push("leave"), OE
        })({
          hasShop: XE,
          hasTasksOrLeaderboards: !(!uE && !pE),
          canInvite: (0, sl.e)()
        });
        return (0, NE.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: lE.map((mE => {
            const {
              icon: XE,
              labelKey: uE
            } = fl[mE], OE = "leave" === mE ? il.P : il.f;
            return (0, NE.jsx)(OE, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (EE => {
                  switch (EE) {
                    case "shop":
                      return qE.n.DI(Bl.p), void CX.f.openPage(DX.o.SHOP);
                    case "tasks":
                      return void CX.f.toggleDialog("retentionFeatures");
                    case "invite":
                      return void(0, sl.i)();
                    case "leave":
                      (0, Rl.d)()
                  }
                })(mE)
              },
              children: (0, NE.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, NE.jsx)(Ql.d, {
                  name: XE
                }), (0, NE.jsx)("span", {
                  children: EE(uE)
                })]
              })
            }, mE)
          }))
        })
      };
    var gl = XE(2605);
    const Wl = ME.r,
      xl = ["forward", "backward", "left", "right", "sprint"],
      Nl = EE => EE.ctrlKey || EE.altKey || "Alt" === EE.key || "ArrowUp" === EE.key || "ArrowDown" === EE.key || "Tab" === EE.code || "/" === EE.key || "Slash" === EE.code;
    class Fl {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(ME.P).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(EE) {
        this.armed = EE
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || mE ? !EE.repeat && this.swallowedKeys.delete(EE.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(EE.code),
          continues: !1
        } : "Escape" === EE.key || EE.repeat && !this.swallowedKeys.has(EE.code) ? {
          swallow: !1,
          continues: !1
        } : XE ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(EE.code), {
          swallow: !0,
          continues: (0, LE.i)(EE)
        })
      }
      onKeyUp(EE) {
        return this.swallowedKeys.delete(EE.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const OE = (0, ME.n)(EE.values, this.previousHeld),
          pE = null === XE ? -1 : (0, ME.k)(XE),
          lE = pE >= 0 && OE[pE] && !this.previousHeld[pE],
          UE = OE.some(((EE, mE) => EE && !this.previousHeld[mE] && mE !== pE)),
          DE = Math.hypot(EE.leftStick.x, EE.leftStick.y) >= Wl,
          qE = Math.hypot(EE.rightStick.x, EE.rightStick.y) >= Wl,
          CE = DE && !this.leftStickWasPressed || qE && !this.rightStickWasPressed;
        this.previousHeld = OE, this.leftStickWasPressed = DE, this.rightStickWasPressed = qE;
        let IE = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, IE = !0);
        const cE = !mE && lE && !uE,
          LE = !cE && this.armed && !mE && (UE || CE);
        return (cE || LE) && (this.consumeNextFrame = !0, this.consumeAfterContinue = LE, IE = !0), {
          continues: LE,
          back: cE,
          consumeHeld: IE
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const wl = new Set([...gl.k, ...gl.C]),
      Gl = EE => ((EE, mE, XE) => {
        const uE = Object.keys(mE).filter((uE => !XE.has(uE) && mE[uE].includes(EE)));
        return uE.length > 0 && uE.every((EE => xl.includes(EE)))
      })(EE, gl.v, wl),
      vl = (EE, mE, XE) => {
        const uE = new Fl,
          OE = EE => {
            if (!EE.isTrusted) return;
            const {
              swallow: XE,
              continues: OE
            } = uE.onKeyDown(EE, !(0, LE.E)(EE) || (0, au.g)() || (0, qX.v)(), Gl(EE.code));
            XE && (EE.stopImmediatePropagation(), Nl(EE) && EE.preventDefault()), OE && ((0, LE.z)("keyboardMouse"), mE())
          },
          pE = EE => {
            EE.isTrusted && uE.onKeyUp(EE) && (EE.stopImmediatePropagation(), Nl(EE) && EE.preventDefault())
          },
          UE = () => {
            uE.forgetKeys()
          };
        window.addEventListener("keydown", OE, !0), window.addEventListener("keyup", pE, !0), window.addEventListener("blur", UE);
        const DE = lE.d.onFrame((EE => {
            const OE = IE.e.getActiveConsumerName(),
              pE = XE(),
              lE = pE ? (0, CE.g)("menuBack") : null,
              UE = null !== OE && "gameplay" !== OE,
              {
                continues: DE,
                back: qE,
                consumeHeld: ME
              } = uE.onPadFrame(EE, UE, lE, (0, LE.p)(EE));
            if (ME) {
              const EE = (0, cE.i)().swapSticks ? "right" : "left";
              IE.e.consumeAllHeld(uE.consumeLeavesMoveStick() ? EE : null)
            }
            qE ? null === pE || void 0 === pE || pE() : DE && mE()
          })),
          qE = (0, au.j)(`pressToContinue:${EE}`, (() => uE.blocksGameplay()));
        return {
          setArmed: EE => {
            uE.setArmed(EE)
          },
          dispose: () => {
            window.removeEventListener("keydown", OE, !0), window.removeEventListener("keyup", pE, !0), window.removeEventListener("blur", UE), DE(), qE()
          }
        }
      };
    var nl = XE(10156),
      Vl = XE(6466),
      Yl = XE(5262),
      kl = XE(12021);
    const rl = EE => {
        let {
          text: mE
        } = EE;
        return (0, NE.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: mE
        })
      },
      Zl = EE => {
        let {
          label: mE,
          hint: XE,
          options: uE,
          value: pE,
          onChange: lE
        } = EE;
        const {
          t: UE
        } = (0, OE.F)();
        return (0, NE.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, NE.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, NE.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, NE.jsx)("div", {
                className: "SliderText",
                children: mE
              }), XE && (0, NE.jsx)("div", {
                className: "ControllerSettingsHint",
                children: XE
              })]
            }), (0, NE.jsx)(Yl.e, {
              options: uE.map((EE => ({
                label: "label" in EE ? EE.label : UE(EE.labelKey),
                value: EE.value
              }))),
              value: pE,
              onChange: EE => {
                lE(EE.value)
              }
            })]
          })
        })
      },
      dl = EE => {
        let {
          settingKey: mE,
          label: XE,
          range: uE,
          format: OE
        } = EE;
        const pE = (0, cE.p)();
        return (0, NE.jsx)(nl.j, {
          name: XE,
          min: uE.min,
          max: uE.max,
          step: uE.step,
          padStep: uE.step,
          initValue: pE[mE],
          format: OE,
          onChange: EE => {
            (0, cE.m)({
              [mE]: (0, kl.u)(EE, uE)
            })
          }
        })
      };
    var al = XE(12746),
      tl = XE(12749);
    const EU = EE => EE instanceof DOMException && ("SecurityError" === EE.name || "NotAllowedError" === EE.name),
      mU = EE => {
        const [mE] = [...EE.controllers].sort(((EE, mE) => tl.p[EE] - tl.p[mE]));
        return tl.n[mE]
      },
      XU = EE => {
        (0, al.e)().allowPhoneMotion().catch((mE => {
          EE && EU(mE) ? EE() : console.warn("Could not enable the motion sensor", mE)
        }))
      },
      uU = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      OU = EE => {
        let {
          status: mE
        } = EE;
        const {
          t: XE
        } = (0, OE.F)(), [uE, pE] = (0, gE.useState)(null), lE = `${mE.controllers.join(",")}|${mE.phoneMotion}`;
        (0, gE.useEffect)((() => {
          pE(null)
        }), [lE]);
        const UE = () => {
          (0, al.e)().connectController().then((EE => {
            pE(EE > 0 ? "openFailed" : null)
          })).catch((EE => {
            EU(EE) ? pE("needsClick") : console.warn("Could not connect motion controller", EE)
          }))
        };
        if (mE.hidSupported) {
          let EE = XE("controller:settingsGyroConnectHint");
          return "needsClick" === uE ? EE = XE("controller:settingsGyroConnectNeedsClick") : "openFailed" === uE ? EE = XE("controller:settingsGyroOpenFailed") : mE.controllers.length > 0 && (EE = XE("controller:settingsGyroConnected", {
            name: mU(mE)
          })), (0, NE.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, NE.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, NE.jsx)("div", {
                className: "ControllerSettingsHint",
                children: EE
              }), (0, NE.jsx)(il.f, {
                onClick: UE,
                children: XE("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === mE.phoneMotion) return (0, NE.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, NE.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === uE && (0, NE.jsx)("div", {
              className: "ControllerSettingsHint",
              children: XE("controller:settingsGyroAllowNeedsTap")
            }), (0, NE.jsx)(il.f, {
              onClick: () => {
                XU((() => {
                  pE("needsTap")
                }))
              },
              children: XE("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const DE = uU[mE.phoneMotion];
        return DE ? (0, NE.jsx)("div", {
          className: "ControllerSettingsHint",
          children: XE(DE)
        }) : null
      },
      pU = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, cE.p)(), XE = (0, al.f)(), uE = (0, LE.D)(), pE = !XE.hidSupported && XE.phoneSupported && !XE.padConnected, lE = (XE.hidSupported || XE.phoneSupported) && !pE, UE = (0, CE.g)("pause");
        return (0, NE.jsxs)(NE.Fragment, {
          children: [(0, NE.jsx)(rl, {
            text: EE("controller:settingsGyro")
          }), pE && (0, NE.jsx)("div", {
            className: "ControllerSettingsHint",
            children: EE("controller:settingsGyroPhoneNeedsController")
          }), !lE && !pE && (0, NE.jsx)("div", {
            className: "ControllerSettingsHint",
            children: EE(XE.hidBlocked || XE.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), lE && (0, NE.jsx)(nl.d, {
            label: EE(XE.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: mE.gyroAiming,
            onClick: EE => {
              var mE, XE;
              (0, cE.m)({
                gyroAiming: EE
              });
              const uE = null === (mE = null === (XE = navigator.userActivation) || void 0 === XE ? void 0 : XE.isActive) || void 0 === mE || mE;
              if (!EE || !uE) return;
              const OE = (0, al.e)(),
                pE = OE.getStatus();
              pE.hidSupported ? OE.connectControllerIfNoneGranted().catch((EE => {
                console.warn("Motion controller picker unavailable", EE)
              })) : "needsPermission" === pE.phoneMotion && XU()
            },
            circleInfoText: EE(XE.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), lE && XE.hidSupported && (0, NE.jsx)("div", {
            className: "ControllerSettingsHint",
            children: EE("controller:settingsGyroSteamHint")
          }), lE && mE.gyroAiming && (0, NE.jsxs)(NE.Fragment, {
            children: [(0, NE.jsx)(OU, {
              status: XE
            }), (0, NE.jsx)(dl, {
              settingKey: "gyroSensitivity",
              label: EE("controller:settingsGyroSensitivity"),
              range: kl.P,
              format: kl.I
            }), (0, NE.jsx)(Zl, {
              label: EE("controller:settingsGyroActivation"),
              hint: "aiming" === mE.gyroActivation && (0, NE.jsx)(Vl.b, {
                text: EE("controller:settingsGyroAimingHint", {
                  button: Vl.f
                }),
                glyph: (0, CE.g)("use")
              }),
              options: kl.M,
              value: mE.gyroActivation,
              onChange: EE => {
                (0, cE.m)({
                  gyroActivation: EE
                })
              }
            }), "button" === mE.gyroActivation && (0, NE.jsx)(Zl, {
              label: EE("controller:settingsGyroButton"),
              hint: EE("controller:settingsGyroButtonHint"),
              options: kl.o.filter((EE => EE !== UE || EE === mE.gyroButton)).map((EE => ({
                label: JO(uE, EE),
                value: EE
              }))),
              value: mE.gyroButton,
              onChange: EE => {
                (0, cE.m)({
                  gyroButton: EE
                })
              }
            })]
          })]
        })
      };
    var lU = XE(2219);
    const UU = () => {
      const {
        t: EE
      } = (0, OE.F)(), mE = (0, cE.p)(), XE = (0, LE.D)();
      return (0, NE.jsxs)(NE.Fragment, {
        children: [(0, NE.jsx)(rl, {
          text: EE("controller:settingsAccessibility")
        }), (0, NE.jsx)(nl.d, {
          label: EE("controller:settingsSwapConfirmBack"),
          checked: (0, CE.z)(mE.swapConfirmBack, XE),
          onClick: EE => {
            (0, cE.m)({
              swapConfirmBack: EE === (0, CE.z)(null, XE) ? null : EE
            }), lU.g.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: EE("controller:settingsSwapConfirmBackInfo")
        }), (0, NE.jsx)(Zl, {
          label: EE("controller:settingsButtonRepeat"),
          hint: EE("controller:settingsButtonRepeatHint"),
          options: kl.n,
          value: mE.buttonRepeat,
          onChange: EE => {
            (0, cE.m)({
              buttonRepeat: EE
            })
          }
        }), (0, NE.jsx)(Zl, {
          label: EE("controller:settingsTapHoldTime"),
          hint: EE("controller:settingsTapHoldTimeHint"),
          options: kl.nb,
          value: mE.tapHoldTime,
          onChange: EE => {
            (0, cE.m)({
              tapHoldTime: EE
            })
          }
        }), (0, NE.jsx)(Zl, {
          label: EE("controller:settingsEmoteButton"),
          hint: EE("wheel" === mE.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: kl.D,
          value: mE.emoteButton,
          onChange: EE => {
            (0, cE.m)({
              emoteButton: EE
            })
          }
        }), (0, NE.jsx)(Zl, {
          label: EE("controller:settingsAttackMode"),
          hint: EE("toggle" === mE.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: kl.l,
          value: mE.attackMode,
          onChange: EE => {
            (0, cE.m)({
              attackMode: EE
            })
          }
        }), (0, NE.jsx)(nl.d, {
          label: EE("controller:settingsLargePointer"),
          checked: mE.largePointer,
          onClick: EE => {
            (0, cE.m)({
              largePointer: EE
            })
          },
          circleInfoText: EE("controller:settingsLargePointerInfo")
        })]
      })
    };
    var DU = XE(12752);
    const qU = new class {
        constructor(EE) {
          this.router = EE, this.current = null
        }
        claim(EE, mE) {
          const XE = this.current;
          XE && (this.current = null, XE.release(), XE.onTakenOver());
          const uE = this.router.register({
              ...EE,
              name: "capture"
            }),
            OE = {
              release: uE,
              onTakenOver: mE
            };
          return this.current = OE, () => {
            this.current === OE && (this.current = null), uE()
          }
        }
      }(IE.e),
      CU = EE => {
        (0, gE.useEffect)((() => {
          if (!EE) return;
          const mE = EE();
          let XE = !1;
          const uE = () => {
              XE || (XE = !0, mE.onEnd())
            },
            OE = qU.claim({
              isActive: () => !XE,
              onFrame: EE => {
                mE.onFrame(EE, uE)
              }
            }, uE),
            pE = void 0 === mE.timeoutMs ? void 0 : window.setTimeout(uE, mE.timeoutMs),
            lE = EE => {
              "Escape" === EE.key && (EE.preventDefault(), EE.stopPropagation(), uE())
            };
          return window.addEventListener("keydown", lE, !0), () => {
            XE = !0, OE(), window.clearTimeout(pE), window.removeEventListener("keydown", lE, !0)
          }
        }), [EE])
      },
      IU = EE => {
        let {
          row: mE,
          capturing: XE,
          onCapture: uE,
          holdFillRef: pE,
          onRebind: lE,
          swapped: UE
        } = EE;
        const {
          t: DE
        } = (0, OE.F)();
        if ("fixed" === mE.kind) return (0, NE.jsx)(hp.e, {
          level: 2,
          surface: "panel",
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, NE.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, NE.jsx)("div", {
              className: "ControlName",
              children: DE(mE.labelKey)
            }), (0, NE.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, NE.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, NE.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, NE.jsx)(TO, {
                    glyph: "move" === mE.stick ? (0, CE.o)() : (0, CE.m)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: qE
        } = mE, IE = (0, CE.g)(qE), cE = (0, CE.h)(qE), LE = IE !== cE && (0, CE.d)(qE, cE);
        return (0, NE.jsxs)(hp.e, {
          level: 2,
          surface: "panel",
          className: xE()("ControlRow PadControlRow", {
            Capturing: XE
          }),
          children: [(0, NE.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, NE.jsx)("div", {
              className: "ControlName",
              children: DE(kl.i[qE])
            }), (0, NE.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!XE && (0, NE.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, NE.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    uE(qE)
                  },
                  children: (0, NE.jsx)(TO, {
                    glyph: IE
                  })
                }), LE && (0, NE.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: DE("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    lE(qE, cE)
                  },
                  children: (0, NE.jsx)(Ql.d, {
                    name: "arrows-rotate"
                  })
                })]
              }), XE && (0, NE.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, NE.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, NE.jsx)("span", {
                    children: DE("controller:settingsCapturePrompt")
                  }), (0, NE.jsx)("div", {
                    ref: pE,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, NE.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    uE(null)
                  },
                  children: "\xd7"
                })]
              }), XE && (0, NE.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, NE.jsx)(Vl.b, {
                  text: DE((0, CE.d)(qE, (0, CE.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: Vl.f
                  }),
                  glyph: (0, CE.g)("menuBack")
                })
              })]
            })]
          }), UE.map((EE => (0, NE.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, NE.jsx)(Vl.b, {
              text: DE("controller:settingsSwapNotice", {
                action: DE(kl.i[EE]),
                button: Vl.f
              }),
              glyph: (0, CE.g)(EE)
            })
          }, EE))), XE && (0, NE.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${kl.s}ms`
            }
          })]
        })
      },
      cU = [],
      LU = EE => {
        let {
          layoutSetting: mE
        } = EE;
        const {
          t: XE
        } = (0, OE.F)(), uE = (0, cE.p)();
        (0, LE.D)();
        const pE = (0, gE.useRef)(null),
          [lE, UE] = (0, gE.useState)(null),
          DE = (0, gE.useCallback)(((EE, mE) => {
            const XE = (0, cE.i)().bindings;
            (0, CE.w)(EE, mE);
            const uE = (0, CE.p)(XE, EE);
            UE(uE.length > 0 ? {
              action: EE,
              swapped: uE
            } : null)
          }), []),
          [qE, eE] = ((EE, mE) => {
            const [XE, uE] = (0, gE.useState)(null), OE = (0, gE.useMemo)((() => XE ? () => {
              const OE = (0, CE.g)("menuBack"),
                pE = new kl.b(OE, (0, CE.g)("menuConfirm"), (EE => (0, CE.d)(XE, EE)));
              return {
                onFrame: (uE, lE) => {
                  var UE;
                  const DE = uE.frame.timestampMs,
                    qE = pE.update({
                      ...uE,
                      isDown: EE => (0, ME.D)(uE.frame.values, EE)
                    }, DE);
                  null === (UE = EE.current) || void 0 === UE || UE.style.setProperty("width", 100 * pE.getBindHoldProgress(DE) + "%"), qE && ("bind" === qE.kind ? (IE.e.consumeButton(qE.button), mE(XE, qE.button)) : IE.e.consumeButton(OE), lE())
                },
                onEnd: () => {
                  uE(null)
                },
                timeoutMs: kl.s
              }
            } : null), [XE, EE, mE]);
            return CU(OE), [XE, uE]
          })(pE, DE),
          AE = EE => {
            EE && UE(null), eE(EE)
          };
        (0, gE.useEffect)((() => {
          if (!lE) return;
          const EE = window.setTimeout((() => {
            UE(null)
          }), kl.mb);
          return () => {
            window.clearTimeout(EE)
          }
        }), [lE]);
        const PE = !uE.swapSticks && 0 === Object.keys(uE.bindings).length;
        return (0, NE.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, NE.jsx)("div", {
            className: "SliderText",
            children: XE("controller:settingsRemap")
          }), (0, NE.jsx)("div", {
            className: "ControllerSettingsHint",
            children: XE("controller:settingsRemapHint")
          }), (0, NE.jsx)(il.P, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: PE,
            onClick: () => {
              AE(null), UE(null), (0, CE.y)()
            },
            children: XE("controller:settingsResetAll")
          }), mE, kl.fb.map(((EE, mE) => (0, NE.jsx)(DU.e, {
            title: XE(EE.titleKey),
            defaultOpen: 0 === mE,
            children: EE.rows.map((EE => (0, NE.jsx)(IU, {
              row: EE,
              capturing: "action" === EE.kind && EE.action === qE,
              onCapture: AE,
              holdFillRef: pE,
              onRebind: DE,
              swapped: "action" === EE.kind && (null === lE || void 0 === lE ? void 0 : lE.action) === EE.action ? lE.swapped : cU
            }, "action" === EE.kind ? EE.action : EE.labelKey)))
          }, EE.titleKey)))]
        })
      },
      MU = EE => {
        let {
          deadzone: mE,
          dotRef: XE,
          labelKey: uE
        } = EE;
        const {
          t: pE
        } = (0, OE.F)();
        return (0, NE.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, NE.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, NE.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * mE + "%",
                height: 100 * mE + "%"
              }
            }), (0, NE.jsx)("div", {
              ref: XE,
              className: "ControllerTesterDot"
            })]
          }), (0, NE.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: pE(uE)
          })]
        })
      },
      eU = (EE, mE, XE, uE) => {
        var OE;
        EE && (EE.style.left = 50 + 50 * Math.max(-1, Math.min(1, mE.x)) + "%", EE.style.top = 50 + 50 * Math.max(-1, Math.min(1, mE.y)) + "%", null === (OE = EE.parentElement) || void 0 === OE || OE.classList.toggle("Active", uE || Math.hypot(mE.x, mE.y) > XE))
      },
      AU = EE => {
        const mE = {
            deadzone: EE.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          XE = {
            deadzone: EE.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return EE.swapSticks ? {
          left: XE,
          right: mE
        } : {
          left: mE,
          right: XE
        }
      },
      PU = () => {
        const {
          t: EE
        } = (0, OE.F)(), mE = (() => {
          const [EE, mE] = (0, gE.useState)((() => lE.d.getActivePad()));
          return (0, MO.c)(lE.c, (() => {
            mE(lE.d.getActivePad())
          })), EE
        })(), XE = AU((0, cE.p)()), uE = (0, gE.useRef)(null), pE = (0, gE.useRef)(null), UE = (0, gE.useRef)([]), DE = (0, gE.useRef)(null), qE = (0, gE.useRef)(null), [LE, eE] = (EE => {
          const [mE, XE] = (0, gE.useState)(!1), uE = (0, gE.useMemo)((() => mE ? () => {
            const mE = (0, CE.g)("menuBack"),
              uE = new kl.f;
            return {
              onFrame: (XE, OE) => {
                var pE;
                const lE = uE.update({
                  pressed: XE.wasPressed(mE),
                  held: XE.isHeld(mE)
                }, XE.frame.timestampMs);
                null === (pE = EE.current) || void 0 === pE || pE.style.setProperty("width", 100 * lE + "%"), lE >= 1 && (IE.e.consumeButton(mE), OE())
              },
              onEnd: () => {
                XE(!1)
              }
            }
          } : null), [mE, EE]);
          return CU(uE), [mE, XE]
        })(pE);
        (0, gE.useEffect)((() => {
          const EE = EE => {
            for (const XE of ME.T) {
              const mE = (0, ME.k)(XE),
                uE = UE.current[mE];
              if (!uE) continue;
              const OE = EE.values[mE];
              uE.classList.toggle("Pressed", OE >= ME.r), (0, ME.F)(mE) && uE.style.setProperty("--trigger-fill", `${Math.round(100*OE)}%`)
            }
            const mE = AU((0, cE.i)());
            eU(DE.current, EE.leftStick, mE.left.deadzone, EE.values[(0, ME.k)("LS")] >= ME.r), eU(qE.current, EE.rightStick, mE.right.deadzone, EE.values[(0, ME.k)("RS")] >= ME.r)
          };
          return mE || EE((0, ME.p)()), lE.d.onFrame(EE)
        }), [mE]), (0, gE.useEffect)((() => {
          mE || eE(!1)
        }), [mE, eE]), (0, gE.useEffect)((() => {
          var EE;
          LE && (null === (EE = uE.current) || void 0 === EE || EE.scrollIntoView({
            block: "nearest"
          }))
        }), [LE]);
        const AE = kl.cb.find((EE => EE.value === (null === mE || void 0 === mE ? void 0 : mE.family)));
        return (0, NE.jsxs)("div", {
          ref: uE,
          className: xE()("SettingBox ControllerTester", {
            Testing: LE
          }),
          children: [(0, NE.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, NE.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [mE && (0, NE.jsx)("div", {
                children: EE("controller:settingsTesterFamily", {
                  family: AE ? EE(AE.labelKey) : mE.family
                })
              }), mE && (0, NE.jsx)("div", {
                className: "ControllerTesterPadId",
                children: mE.id
              }), !mE && (0, NE.jsx)("div", {
                children: EE("controller:settingsTesterNoPad")
              })]
            }), (mE || LE) && (0, NE.jsx)(il.f, {
              className: "ControllerTesterToggle",
              onClick: () => {
                eE(!LE)
              },
              children: EE(LE ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), mE && !LE && (0, NE.jsx)("div", {
            className: "ControllerSettingsHint",
            children: EE("controller:settingsTesterHint")
          }), LE && (0, NE.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, NE.jsx)(Vl.b, {
              text: EE("controller:settingsTesterTesting", {
                button: Vl.f
              }),
              glyph: (0, CE.g)("menuBack")
            }), (0, NE.jsx)("div", {
              ref: pE,
              className: "ControllerTesterExitFill"
            })]
          }), (0, NE.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, NE.jsx)(MU, {
              deadzone: XE.left.deadzone,
              dotRef: DE,
              labelKey: XE.left.labelKey
            }), (0, NE.jsx)("div", {
              className: "ControllerTesterButtons",
              children: ME.T.map((EE => {
                const XE = (0, ME.k)(EE);
                return (0, NE.jsx)(hp.e, {
                  level: 2,
                  ref: EE => {
                    UE.current[XE] = EE
                  },
                  className: (0, ME.F)(XE) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, NE.jsx)(TO, {
                    glyph: EE,
                    family: null === mE || void 0 === mE ? void 0 : mE.family
                  })
                }, EE)
              }))
            }), (0, NE.jsx)(MU, {
              deadzone: XE.right.deadzone,
              dotRef: qE,
              labelKey: XE.right.labelKey
            })]
          })]
        })
      },
      oU = (0, gE.memo)((function() {
        const {
          t: EE
        } = (0, OE.F)(), mE = (0, cE.p)(), [XE, uE] = (0, gE.useState)(!1);
        return (0, gE.useEffect)((() => {
          if (!XE) return;
          const EE = window.setTimeout((() => {
            uE(!1)
          }), kl.mb);
          return () => {
            window.clearTimeout(EE)
          }
        }), [XE]), (0, NE.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, NE.jsx)(rl, {
            text: EE("controller:settingsLook")
          }), (0, NE.jsx)(dl, {
            settingKey: "lookSensitivityX",
            label: EE("controller:settingsLookSensitivityX"),
            range: kl.gb,
            format: kl.L
          }), (0, NE.jsx)(dl, {
            settingKey: "lookSensitivityY",
            label: EE("controller:settingsLookSensitivityY"),
            range: kl.gb,
            format: kl.L
          }), (0, NE.jsx)(dl, {
            settingKey: "aimLookSensitivity",
            label: EE("controller:settingsAimLookSensitivity"),
            range: kl.k,
            format: kl.L
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsLookCurve"),
            hint: EE("controller:settingsLookCurveHint"),
            options: kl.Z,
            value: mE.lookCurve,
            onChange: EE => {
              (0, cE.m)({
                lookCurve: EE
              })
            }
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsInvertLookX"),
            checked: mE.invertLookX,
            onClick: EE => {
              (0, cE.m)({
                invertLookX: EE
              })
            }
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsInvertLookY"),
            checked: mE.invertLookY,
            onClick: EE => {
              (0, cE.m)({
                invertLookY: EE
              })
            }
          }), (0, NE.jsx)(dl, {
            settingKey: "lookDeadzone",
            label: EE("controller:settingsLookDeadzone"),
            range: kl.B,
            format: kl.G
          }), (0, NE.jsx)(pU, {}), (0, NE.jsx)(rl, {
            text: EE("controller:settingsMovement")
          }), (0, NE.jsx)(dl, {
            settingKey: "moveDeadzone",
            label: EE("controller:settingsMoveDeadzone"),
            range: kl.B,
            format: kl.G
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsAutoSprint"),
            checked: mE.autoSprint,
            onClick: EE => {
              (0, cE.m)({
                autoSprint: EE
              })
            },
            circleInfoText: EE("controller:settingsAutoSprintInfo")
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsSneak"),
            options: kl.jb,
            value: mE.sneakMode,
            onChange: EE => {
              (0, cE.m)({
                sneakMode: EE
              })
            }
          }), (0, NE.jsx)(rl, {
            text: EE("controller:settingsButtons")
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsPromptFamily"),
            options: kl.cb,
            value: mE.promptFamily,
            onChange: EE => {
              (0, cE.m)({
                promptFamily: EE
              })
            }
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsHideButtonHints"),
            checked: mE.hideButtonHints,
            onClick: EE => {
              (0, cE.m)({
                hideButtonHints: EE
              })
            }
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsVibration"),
            checked: mE.vibration,
            onClick: EE => {
              (0, cE.m)({
                vibration: EE
              }), EE && OO("preview")
            }
          }), (0, NE.jsx)(dl, {
            settingKey: "cursorSpeed",
            label: EE("controller:settingsCursorSpeed"),
            range: kl.y,
            format: kl.L
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsCursorMagnetism"),
            checked: mE.cursorMagnetism,
            onClick: EE => {
              (0, cE.m)({
                cursorMagnetism: EE
              })
            }
          }), (0, NE.jsx)(nl.d, {
            label: EE("controller:settingsMenuBackToCategories"),
            checked: mE.menuBackToCategories,
            onClick: EE => {
              (0, cE.m)({
                menuBackToCategories: EE
              })
            }
          }), (0, NE.jsx)(LU, {
            layoutSetting: (0, NE.jsxs)(NE.Fragment, {
              children: [CE.f.map((XE => (0, NE.jsx)(nl.d, {
                label: EE(kl.T[XE]),
                checked: (0, CE.u)(XE, mE),
                onClick: EE => {
                  uE(!(0, CE.B)(XE, EE))
                }
              }, XE))), XE && (0, NE.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: EE("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, NE.jsx)(UU, {}), (0, NE.jsx)(rl, {
            text: EE("controller:settingsAlternatives")
          }), (0, NE.jsx)("div", {
            className: "ControllerSettingsHint",
            children: EE("controller:settingsAlternativesHint")
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsMenuNavigation"),
            hint: EE("controller:settingsMenuNavigationHint"),
            options: kl.$,
            value: mE.menuNavigation,
            onChange: EE => {
              (0, cE.m)({
                menuNavigation: EE
              })
            }
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsInventoryNavigation"),
            hint: EE("controller:settingsInventoryNavigationHint"),
            options: kl.S,
            value: mE.inventoryNavigation,
            onChange: EE => {
              (0, cE.m)({
                inventoryNavigation: EE
              })
            }
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsQuickChat"),
            hint: EE("controller:settingsQuickChatHint"),
            options: kl.eb,
            value: mE.quickChat,
            onChange: EE => {
              (0, cE.m)({
                quickChat: EE
              })
            }
          }), (0, NE.jsx)(Zl, {
            label: EE("controller:settingsLeaderboardButton"),
            hint: EE("controller:settingsLeaderboardButtonHint"),
            options: kl.X,
            value: mE.leaderboardButton,
            onChange: EE => {
              (0, cE.m)({
                leaderboardButton: EE
              })
            }
          }), (0, NE.jsx)(rl, {
            text: EE("controller:settingsTester")
          }), (0, NE.jsx)(PU, {})]
        })
      }));
    (0, OE.c)(uE);
    for (const HU of (0, pE.o)()) HU.connected ? lE.d.handleConnectionEvent(HU) : lE.d.handleDisconnectionEvent(HU);
    const JU = () => null !== lE.d.getActivePad(),
      TU = () => pX.getState(),
      yU = () => pX.isSteppingSlots(),
      bU = (EE, mE) => {
        const XE = du.getFocused();
        du.isActive() && XE && EE.contains(XE) && du.setFocus(mE, {
          scroll: !1
        })
      }
  },
  11974: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      i: () => qE
    });
    var uE = XE(1955),
      OE = XE(1947);
    const pE = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      lE = "28de",
      UE = new Set(["1205"]),
      DE = (EE, mE) => {
        const XE = (0, uE.b)(EE);
        if ((null === XE || void 0 === XE ? void 0 : XE.vendor) === lE) return UE.has(XE.product) ? "steamdeck" : "xbox";
        if (XE && pE[XE.vendor]) return pE[XE.vendor];
        if ((0, OE.d)(EE)) return "nintendo";
        const DE = `${EE} ${null!==mE&&void 0!==mE?mE:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(DE) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(DE) ? "nintendo" : /steam deck/.test(DE) ? "steamdeck" : "xbox"
      },
      qE = EE => {
        var mE;
        return (null === (mE = (0, uE.b)(EE)) || void 0 === mE ? void 0 : mE.vendor) === lE
      }
  },
  12033: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      h: () => UE
    });
    var uE = XE(11971);
    const OE = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      pE = new Set(["capture", "gameplay"]),
      lE = ["Up", "Down", "Left", "Right"],
      UE = EE => lE.includes(EE),
      DE = .25;
    const qE = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.held = new Array(uE.P).fill(!1), this.previousHeld = new Array(uE.P).fill(!1), this.consumedButtons = new Array(uE.P).fill(!1), this.suppressedReleases = new Array(uE.P).fill(!1), this.wakeOwned = new Array(uE.P).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, uE.p)()
      }
      register(EE) {
        return this.consumers.has(EE.name) && console.warn(`Controller consumer "${EE.name}" registered twice; the newer one replaces it.`), this.consumers.set(EE.name, EE), () => {
          var mE;
          this.consumers.get(EE.name) === EE && (this.activeName === EE.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (mE = this.peek) || void 0 === mE ? void 0 : mE.over) === EE.name && (this.peek = null), this.consumers.delete(EE.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(EE) {
        return this.held[(0, uE.k)(EE)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.held = new Array(uE.P).fill(!1), this.previousHeld = new Array(uE.P).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, uE.p)()
      }
      dispatch(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = EE, this.previousHeld = this.held, this.held = (0, uE.n)(EE.values, this.previousHeld);
        for (let pE = 0; pE < uE.P; pE++) this.suppressedReleases[pE] = !this.held[pE] && this.consumedButtons[pE], this.held[pE] || (this.consumedButtons[pE] = !1), this.wakeOwned[pE] && (this.held[pE] ? (this.consumedButtons[pE] = !0, this.wakeOwned[pE] = !1) : EE.values[pE] < uE.L && (this.wakeOwned[pE] = !1));
        Math.hypot(EE.leftStick.x, EE.leftStick.y) < DE && (this.leftStickConsumed = !1), Math.hypot(EE.rightStick.x, EE.rightStick.y) < DE && (this.rightStickConsumed = !1);
        const OE = this.pickActive();
        if ((null === OE || void 0 === OE ? void 0 : OE.name) !== this.activeName) {
          var lE, UE, qE, CE, IE, cE;
          const EE = this.activeName,
            mE = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            XE = null !== (lE = null === OE || void 0 === OE || null === (UE = OE.peek) || void 0 === UE ? void 0 : UE.call(OE)) && void 0 !== lE ? lE : null,
            pE = null === EE && !!XE && !(null === (qE = this.consumers.get(XE.over)) || void 0 === qE || !qE.onPeekFrame),
            DE = XE && (XE.over === EE || pE) ? XE : null,
            LE = null !== this.peek && this.peek.over === (null === OE || void 0 === OE ? void 0 : OE.name) ? this.peek : null;
          this.deactivateCurrent(null !== DE, null !== LE), this.activeName = null !== (CE = null === OE || void 0 === OE ? void 0 : OE.name) && void 0 !== CE ? CE : null, null === EE || this.handOffPending || this.consumeAllHeld();
          const ME = null === (IE = null !== DE && void 0 !== DE ? DE : LE) || void 0 === IE ? void 0 : IE.stick;
          "left" === ME && mE.left ? this.leftStickConsumed = !1 : "right" === ME && mE.right && (this.rightStickConsumed = !1), this.peek = DE, OE || null === EE ? OE && (null === (cE = this.idleResume) || void 0 === cE ? void 0 : cE.name) === OE.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: EE,
            left: mE.left && this.leftStickConsumed,
            right: mE.right && this.rightStickConsumed
          }, OE && (this.idleResume = null);
          for (let OE = 0; OE < uE.P; OE++) this.previousHeld[OE] && !this.held[OE] && (this.suppressedReleases[OE] = !0)
        }
        var LE, ME;
        (this.handOffPending = !1, OE) && (XE && !pE.has(OE.name) && this.consumeWakePress(OE), OE.onFrame(this.buildInput(EE, mE, XE)), this.peek && (null === (LE = this.consumers.get(this.peek.over)) || void 0 === LE || null === (ME = LE.onPeekFrame) || void 0 === ME || ME.call(LE, this.buildInput(EE, mE, !1, this.peek.stick))))
      }
      consumeWakePress(EE) {
        for (let OE = 0; OE < uE.P; OE++) {
          var mE, XE;
          const pE = uE.T[OE];
          (null !== (mE = null === (XE = EE.wakePressActs) || void 0 === XE ? void 0 : XE.call(EE, pE)) && void 0 !== mE ? mE : lE.includes(pE)) || (this.held[OE] ? this.consumedButtons[OE] = !0 : this.lastFrame.values[OE] >= uE.K && (this.wakeOwned[OE] = !0))
        }
      }
      pickActive() {
        for (const EE of OE) {
          const mE = this.consumers.get(EE);
          if (mE && mE.isActive()) return mE
        }
        return null
      }
      deactivateCurrent() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var XE, uE, OE, pE;
        this.activeName && (null === (XE = this.consumers.get(this.activeName)) || void 0 === XE || null === (uE = XE.onDeactivate) || void 0 === uE || uE.call(XE, EE));
        this.peek && !mE && (null === (OE = this.consumers.get(this.peek.over)) || void 0 === OE || null === (pE = OE.onDeactivate) || void 0 === pE || pE.call(OE, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let OE = 0; OE < uE.P; OE++) this.held[OE] && (this.consumedButtons[OE] = !0);
        const {
          leftStick: mE,
          rightStick: XE
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== EE && (this.leftStickConsumed || Math.hypot(mE.x, mE.y) >= DE), this.rightStickConsumed = "right" !== EE && (this.rightStickConsumed || Math.hypot(XE.x, XE.y) >= DE)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(EE) {
        const mE = (0, uE.k)(EE);
        this.held[mE] && (this.consumedButtons[mE] = !0)
      }
      buildInput(EE, mE, XE, OE) {
        const pE = this.held,
          lE = this.previousHeld,
          UE = OE ? new Array(uE.P).fill(!0) : [...this.consumedButtons],
          DE = OE ? UE : [...this.suppressedReleases],
          qE = !this.leftStickConsumed && (!OE || "left" === OE),
          CE = !this.rightStickConsumed && (!OE || "right" === OE);
        return {
          frame: EE,
          dtMs: mE,
          isHeld: EE => {
            const mE = (0, uE.k)(EE);
            return pE[mE] && !UE[mE]
          },
          wasPressed: EE => {
            const mE = (0, uE.k)(EE);
            return pE[mE] && !lE[mE] && !UE[mE]
          },
          wasReleased: EE => {
            const mE = (0, uE.k)(EE);
            return !pE[mE] && lE[mE] && !DE[mE]
          },
          value: mE => {
            const XE = (0, uE.k)(mE);
            return UE[XE] ? 0 : EE.values[XE]
          },
          leftStick: qE ? EE.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: CE ? EE.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: XE
        }
      }
    }
  },
  12011: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE.d,
      f: () => cE.e,
      i: () => QE,
      k: () => SE,
      m: () => iE,
      p: () => sE
    });
    var uE = XE(86),
      OE = XE(1109),
      pE = XE(33),
      lE = XE(1979),
      UE = XE(51),
      DE = XE(12013),
      qE = XE(11971),
      CE = XE(12004),
      IE = XE(11968),
      cE = XE(2628),
      LE = XE(12021);
    const ME = {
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
      eE = "controllerSettings",
      AE = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      PE = ["auto", ...DE.d],
      oE = EE => mE => "number" === typeof mE && Number.isFinite(mE) ? (0, LE.u)(mE, EE) : void 0,
      JE = EE => "boolean" === typeof EE ? EE : void 0,
      TE = EE => mE => (0, OE.i)(EE, mE) ? mE : void 0,
      yE = {
        lookSensitivityX: oE(LE.gb),
        lookSensitivityY: oE(LE.gb),
        aimLookSensitivity: oE(LE.k),
        invertLookX: JE,
        invertLookY: JE,
        lookCurve: TE(qE.G),
        lookDeadzone: oE(LE.B),
        moveDeadzone: oE(LE.B),
        swapSticks: JE,
        autoSprint: JE,
        sneakMode: TE(["toggle", "hold"]),
        tapHoldTime: TE(["short", "medium", "long"]),
        attackMode: TE(["hold", "toggle"]),
        promptFamily: TE(PE),
        hideButtonHints: JE,
        vibration: JE,
        cursorSpeed: oE(LE.y),
        cursorMagnetism: JE,
        buttonRepeat: TE(qE.l),
        largePointer: JE,
        menuBackToCategories: JE,
        swapConfirmBack: JE,
        menuNavigation: TE(["hybrid", "focus", "cursor"]),
        inventoryNavigation: TE(["hybrid", "slot", "cursor"]),
        quickChat: TE(["wheel", "off"]),
        leaderboardButton: TE(["shop", "leaderboard"]),
        gyroAiming: JE,
        gyroSensitivity: oE(LE.P),
        gyroActivation: TE(["always", "aiming", "button"]),
        gyroButton: TE(qE.T),
        emoteButton: TE(["tapHold", "wheel"])
      },
      bE = [{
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
      HE = EE => {
        const mE = {};
        if ("object" !== typeof EE || null === EE) return mE;
        for (const [XE, uE] of Object.entries(EE)) Object.prototype.hasOwnProperty.call(CE.g, XE) && (0, OE.i)(qE.T, uE) && (mE[XE] = uE);
        return mE
      },
      hE = EE => {
        const mE = {};
        for (const XE of Object.keys(ME))("bindings" === XE ? Object.keys(EE.bindings).length > 0 : EE[XE] !== ME[XE]) && (mE[XE] = EE[XE]);
        0 !== Object.keys(mE).length ? UE.f.setItem(eE, mE) : UE.f.removeItem(eE)
      };
    let jE = (() => {
        const EE = UE.f.getItem(eE),
          mE = (EE => {
            const mE = "object" === typeof EE && null !== EE ? EE : {},
              XE = {
                ...ME,
                bindings: HE(mE.bindings)
              };
            for (const OE of Object.keys(yE)) {
              const EE = yE[OE](mE[OE]);
              void 0 !== EE && (XE[OE] = EE)
            }
            const uE = Object.keys(mE).filter((EE => !!Object.prototype.hasOwnProperty.call(ME, EE) && ("bindings" === EE ? "object" !== typeof mE.bindings || null === mE.bindings || Object.keys(mE.bindings).length !== Object.keys(XE.bindings).length : XE[EE] !== mE[EE])));
            return uE.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${uE.join(", ")}`), XE
          })(EE);
        return null !== EE && void 0 !== EE && hE(mE), mE
      })(),
      zE = {
        ...jE,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const EE = {},
            mE = new URLSearchParams(window.location.search);
          for (const {
              param: XE,
              key: uE
            }
            of bE) {
            const OE = yE[uE](mE.get(XE));
            void 0 !== OE && (EE[uE] = OE)
          }
          return EE
        })()
      };
    const QE = () => zE,
      SE = () => {
        var EE, mE;
        const XE = QE().promptFamily;
        return "auto" !== XE ? XE : null !== (EE = null === (mE = IE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : "xbox"
      },
      iE = EE => {
        const mE = zE;
        jE = {
          ...jE,
          ...EE
        }, hE(jE), zE = {
          ...zE,
          ...EE
        }, (EE => {
          pE.n.DI(cE.e, zE), AE.some((mE => EE[mE] !== zE[mE])) && pE.n.DI(cE.d, zE)
        })(mE)
      },
      sE = () => {
        const [EE, mE] = (0, uE.useState)(zE);
        return (0, lE.c)(cE.e, mE), EE
      }
  },
  12463: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    const uE = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      OE = EE => uE.has(EE)
  },
  11968: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => IE.b,
      d: () => eE
    });
    var uE = XE(11971),
      OE = XE(11974),
      pE = XE(11977),
      lE = XE(11983),
      UE = XE(1937),
      DE = XE(1962),
      qE = XE(1947),
      CE = XE(11988),
      IE = XE(2628);
    const cE = pE.h.max,
      LE = EE => {
        const mE = new Array(uE.P).fill(0);
        for (let XE = 0; XE < uE.P && XE < EE.buttons.length; XE++) {
          const OE = EE.buttons[XE];
          mE[XE] = OE.pressed && !(0, uE.F)(XE) ? Math.max(OE.value, uE.r) : OE.value
        }
        return mE
      },
      ME = (EE, mE) => {
        var XE, uE;
        return {
          x: null !== (XE = EE.axes[mE]) && void 0 !== XE ? XE : 0,
          y: null !== (uE = EE.axes[mE + 1]) && void 0 !== uE ? uE : 0
        }
      };
    const eE = new class {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lE.c;
        this.readGamepads = EE, this.requireTrustedPads = mE, this.nativeReader = XE, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.androidChromium = (0, UE.f)(), this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = EE => {
          EE.isTrusted && this.trustedIndices.add(EE.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = EE => {
          this.trustedIndices.delete(EE.gamepad.index)
        }, this.KI = EE => {
          if (this.rafId = 0, !this.running) return;
          const mE = 0 === this.lastTimestampMs ? 16 : Math.min(100, EE - this.lastTimestampMs);
          this.lastTimestampMs = EE;
          try {
            this.poll(EE, mE)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.KI))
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
      onFrame(EE) {
        return this.frameListeners.add(EE), () => {
          this.frameListeners.delete(EE)
        }
      }
      onActivePadChanged(EE) {
        return this.connectionListeners.add(EE), () => {
          this.connectionListeners.delete(EE)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(EE) {
        return this.connectedListeners.add(EE), () => {
          this.connectedListeners.delete(EE)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const EE = this.readPads()[this.activeInfo.index],
          mE = EE ? this.readPad(EE) : null;
        return mE && mE.id === this.activeInfo.id ? EE : null
      }
      poll(EE, mE) {
        var XE, OE;
        const lE = this.readPads();
        let UE = null,
          DE = !1;
        const qE = [],
          CE = Math.max(lE.length, this.slots.length);
        for (let JE = 0; JE < CE; JE++) {
          var IE;
          const mE = JE < lE.length ? lE[JE] : null,
            XE = mE ? this.readPad(mE) : null;
          if (!XE || !XE.connected || !this.isUsable(XE)) {
            this.slots[JE] = null;
            continue
          }
          let OE = this.slots[JE];
          OE && OE.id === XE.id || (OE = {
            id: XE.id,
            held: [],
            leftSettled: !1,
            rightSettled: !1,
            leftInBandMs: null,
            rightInBandMs: null,
            lastPollMs: null,
            leftRest: new pE.d,
            rightRest: new pE.d
          }, this.slots[JE] = OE);
          const CE = ME(XE, 0),
            eE = ME(XE, 2),
            AE = "standard" === XE.mapping ? 0 : pE.n,
            PE = null === OE.lastPollMs ? 0 : Math.min(Math.max(0, EE - OE.lastPollMs), pE.l);
          OE.lastPollMs = EE, OE.leftInBandMs = Math.hypot(CE.x, CE.y) < cE ? null === OE.leftInBandMs ? 0 : OE.leftInBandMs + PE : null, OE.rightInBandMs = Math.hypot(eE.x, eE.y) < cE ? null === OE.rightInBandMs ? 0 : OE.rightInBandMs + PE : null, !OE.leftSettled && null !== OE.leftInBandMs && OE.leftInBandMs >= AE && (OE.leftSettled = !0), !OE.rightSettled && null !== OE.rightInBandMs && OE.rightInBandMs >= AE && (OE.rightSettled = !0), OE.leftRest.observe(CE, EE), OE.rightRest.observe(eE, EE);
          const oE = LE(XE),
            TE = (0, uE.n)(oE, OE.held),
            yE = OE.held,
            bE = TE.map(((EE, mE) => EE && !yE[mE]));
          OE.held = TE;
          const HE = {
            pad: XE,
            slot: OE,
            values: oE
          };
          JE === (null === (IE = this.activeInfo) || void 0 === IE ? void 0 : IE.index) && XE.id === this.activeInfo.id ? (UE = HE, DE = bE.includes(!0)) : bE.includes(!0) && qE.push({
            polled: HE,
            rose: bE
          })
        }
        const eE = this.slots.some((EE => null !== EE));
        if (eE !== this.anyPadConnected) {
          this.anyPadConnected = eE;
          for (const EE of this.connectedListeners) EE()
        }
        const AE = null !== (XE = null === (OE = UE) || void 0 === OE ? void 0 : OE.slot.held) && void 0 !== XE ? XE : [],
          PE = DE ? void 0 : qE.find((EE => {
            let {
              rose: mE
            } = EE;
            return mE.some(((EE, mE) => EE && !AE[mE]))
          }));
        if (PE ? (UE = PE.polled, this.setActive(PE.polled.pad)) : this.activeInfo && !UE && this.setActive(null), !UE || !this.activeInfo) return;
        const oE = ((EE, mE) => {
          let {
            pad: XE,
            slot: OE,
            values: pE
          } = EE;
          const lE = (0, uE.p)(mE);
          return lE.values = pE, OE.leftSettled && (lE.leftStick = OE.leftRest.apply(ME(XE, 0))), OE.rightSettled && (lE.rightStick = OE.rightRest.apply(ME(XE, 2))), lE
        })(UE, EE);
        for (const uE of this.frameListeners) uE(oE, mE, this.activeInfo)
      }
      readPad(EE) {
        const mE = this.readSnapshot(EE);
        return mE && (0, qE.g)(mE) ? (0, CE.d)(mE) : mE
      }
      readSnapshot(EE) {
        if (this.nativeReader) try {
          return this.nativeReader(EE)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (0, lE.i)(EE)
      }
      isUsable(EE) {
        if ((0, UE.j)(EE.id)) return !1;
        const mE = !this.requireTrustedPads || this.trustedIndices.has(EE.index);
        return (0, UE.d)(EE, this.androidChromium) ? mE : (this.warnedNonStandardIds.has(EE.id) || (this.warnedNonStandardIds.add(EE.id), console.warn(`Controller "${EE.id}" has no standard button mapping, so it is ignored.`)), mE && (0, DE.d)(EE), !1)
      }
      setActive(EE) {
        this.activeInfo = EE ? {
          index: EE.index,
          id: EE.id,
          family: (0, OE.e)(EE.id, EE.vendorName)
        } : null;
        for (const mE of this.connectionListeners) mE(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (EE) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", EE)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.KI))
      }
    }(lE.g, !0);
    eE.listenForConnections()
  },
  12477: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    const uE = {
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
  12592: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => UE
    });
    var uE = XE(33),
      OE = XE(12580);
    let pE = !1;
    const lE = () => pE,
      UE = EE => {
        EE !== pE && (pE = EE, uE.n.DI(OE.j, pE))
      }
  },
  12583: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      c: () => DE
    });
    var uE = XE(33),
      OE = XE(12580);
    let pE = null,
      lE = 0;
    const UE = () => pE,
      DE = EE => {
        null === EE && null === pE || (pE = null === EE ? null : {
          id: ++lE,
          holdMs: EE
        }, uE.n.DI(OE.n, pE))
      }
  },
  12597: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      e: () => UE
    });
    var uE = XE(33),
      OE = XE(12580);
    let pE = !1;
    const lE = () => pE,
      UE = EE => {
        EE !== pE && (pE = EE, uE.n.DI(OE.r, pE))
      }
  },
  12720: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE,
      c: () => UE
    });
    var uE = XE(33),
      OE = XE(12580);
    let pE = !1;
    const lE = () => pE,
      UE = EE => {
        EE !== pE && (pE = EE, uE.n.DI(OE.t, pE))
      }
  },
  12517: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    class uE {
      constructor() {
        this.downAtMs = null
      }
      update(EE, mE, XE, uE) {
        if (EE) return this.downAtMs = XE, null;
        if (null === this.downAtMs) return null;
        const OE = XE - this.downAtMs >= uE;
        return mE ? OE ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, OE ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  12046: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      c: () => cE,
      d: () => UE,
      e: () => JE,
      g: () => oE
    });
    var uE = XE(51),
      OE = XE(12013),
      pE = XE(11971);
    const lE = (() => {
        try {
          return XE(12049)
        } catch {
          return null
        }
      })(),
      UE = [...pE.T, "LeftStick", "RightStick"],
      DE = new Map,
      qE = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      CE = (new Set(Object.values(qE)), {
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
      IE = (EE, mE) => {
        var XE, uE;
        return null !== (XE = null === (uE = CE[qE[EE]]) || void 0 === uE ? void 0 : uE[mE]) && void 0 !== XE ? XE : 1
      },
      cE = (EE, mE) => {
        const XE = `./${qE[EE]}/${mE}.svg`;
        let uE = DE.get(XE);
        return void 0 === uE && (uE = lE ? lE(XE) : "", DE.set(XE, uE)), uE
      },
      LE = new Set,
      ME = [],
      eE = EE => {
        if (!LE.has(EE)) {
          LE.add(EE);
          for (const mE of UE) {
            const XE = cE(EE, mE);
            if (XE) {
              const EE = new Image;
              EE.crossOrigin = "anonymous", EE.src = XE, ME.push(EE)
            }
          }
        }
      },
      AE = "controllerGlyphFamily";
    let PE = null;
    const oE = EE => {
        EE !== PE && (PE = EE, uE.f.setItem(AE, EE), eE(EE))
      },
      JE = () => {
        const EE = uE.f.getItem(AE);
        (0, OE.e)(EE) && EE !== PE && (PE = EE, eE(EE))
      }
  },
  12746: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => xE,
      f: () => NE
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(1979),
      lE = XE(11997),
      UE = XE(11968),
      DE = XE(12033),
      qE = XE(12011);
    const CE = {
        x: 0,
        y: 0,
        z: 0
      },
      IE = Math.PI / 180,
      cE = EE => Math.hypot(EE.x, EE.y, EE.z),
      LE = (EE, mE) => ({
        x: EE.x * mE,
        y: EE.y * mE,
        z: EE.z * mE
      }),
      ME = (EE, mE) => ({
        x: EE.x + mE.x,
        y: EE.y + mE.y,
        z: EE.z + mE.z
      }),
      eE = (EE, mE) => ({
        x: EE.x - mE.x,
        y: EE.y - mE.y,
        z: EE.z - mE.z
      }),
      AE = EE => {
        const mE = cE(EE);
        return 0 === mE ? CE : LE(EE, 1 / mE)
      },
      PE = EE => ({
        min: {
          ...EE
        },
        max: {
          ...EE
        }
      }),
      oE = (EE, mE) => ({
        min: {
          x: Math.min(EE.min.x, mE.x),
          y: Math.min(EE.min.y, mE.y),
          z: Math.min(EE.min.z, mE.z)
        },
        max: {
          x: Math.max(EE.max.x, mE.x),
          y: Math.max(EE.max.y, mE.y),
          z: Math.max(EE.max.z, mE.z)
        }
      }),
      JE = (EE, mE) => EE.max.x - EE.min.x <= mE && EE.max.y - EE.min.y <= mE && EE.max.z - EE.min.z <= mE;
    class TE {
      constructor() {
        this.bias = CE, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = CE, this.windowSec = 0
      }
      update(EE) {
        const mE = this.gyroRange ? oE(this.gyroRange, EE.gyro) : PE(EE.gyro),
          XE = EE.accel ? this.accelRange ? oE(this.accelRange, EE.accel) : PE(EE.accel) : null;
        if (!JE(mE, 1) || XE && !JE(XE, .01)) return void this.restartWindow(EE);
        if (this.gyroRange = mE, this.accelRange = XE, this.sum = ME(this.sum, LE(EE.gyro, EE.dtSec)), this.windowSec += EE.dtSec, this.windowSec < 1) return;
        const uE = LE(this.sum, 1 / this.windowSec);
        if (cE(uE) > 5) return;
        const OE = eE(uE, this.bias);
        let pE = 0;
        !this.calibrated || this.windowSec >= 3 ? pE = 1 : cE(OE) <= 1 && (pE = Math.min(1, EE.dtSec / 1)), this.bias = ME(this.bias, LE(OE, pE)), this.calibrated = this.calibrated || pE > 0
      }
      correct(EE) {
        return eE(EE, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = CE, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = CE, this.windowSec = 0
      }
      restartWindow(EE) {
        this.gyroRange = PE(EE.gyro), this.accelRange = EE.accel ? PE(EE.accel) : null, this.sum = CE, this.windowSec = 0
      }
    }
    class yE {
      constructor() {
        this.down = null
      }
      update(EE, mE, XE) {
        const uE = AE(LE(mE, -1));
        if (!this.down) return this.down = uE, uE;
        const OE = LE(EE, IE * XE),
          pE = this.down,
          lE = {
            x: pE.x - (OE.y * pE.z - OE.z * pE.y),
            y: pE.y - (OE.z * pE.x - OE.x * pE.z),
            z: pE.z - (OE.x * pE.y - OE.y * pE.x)
          },
          UE = 0 === cE(uE) ? 0 : Math.min(1, XE / .25);
        var DE, qE;
        return this.down = AE((qE = UE, ME(DE = lE, LE(eE(uE, DE), qE)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class bE {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(EE, mE, XE) {
        const uE = Math.hypot(EE, mE),
          OE = Math.max(0, Math.min(1, (uE - 2) / 2)),
          pE = {
            yaw: EE * (1 - OE),
            pitch: mE * (1 - OE),
            dtSec: XE
          };
        for (this.entries.push(pE), this.windowSec += XE; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let lE = 0,
          UE = 0;
        for (const qE of this.entries) lE += qE.yaw * qE.dtSec, UE += qE.pitch * qE.dtSec;
        const DE = this.windowSec > 0 ? {
          yaw: lE / this.windowSec,
          pitch: UE / this.windowSec
        } : {
          yaw: pE.yaw,
          pitch: pE.pitch
        };
        return {
          yaw: EE * OE + DE.yaw,
          pitch: mE * OE + DE.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class HE {
      constructor() {
        this.calibrator = new TE, this.gravity = new yE, this.smoother = new bE
      }
      process(EE, mE, XE) {
        const uE = Math.max(0, Math.min(.05, mE));
        this.calibrator.update({
          ...EE,
          dtSec: uE
        });
        const OE = this.calibrator.correct(EE.gyro);
        let pE = OE.y;
        "player" === XE && EE.accel && (pE = ((EE, mE) => {
          const XE = EE.y * mE.y + EE.z * mE.z;
          return -Math.sign(XE) * Math.min(1.41 * Math.abs(XE), Math.hypot(EE.y, EE.z))
        })(OE, this.gravity.update(OE, EE.accel, uE)));
        const lE = this.smoother.apply(pE, OE.x, uE),
          UE = ((EE, mE) => {
            const XE = Math.hypot(EE, mE);
            if (XE >= 1) return {
              yaw: EE,
              pitch: mE
            };
            const uE = XE / 1;
            return {
              yaw: EE * uE,
              pitch: mE * uE
            }
          })(lE.yaw, lE.pitch);
        return {
          yawDeg: UE.yaw * uE,
          pitchDeg: UE.pitch * uE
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
    const hE = (EE, mE) => {
      var XE, uE, OE;
      const pE = mE * IE,
        lE = null !== (XE = EE.beta) && void 0 !== XE ? XE : 0,
        UE = null !== (uE = EE.gamma) && void 0 !== uE ? uE : 0;
      return {
        x: lE * Math.cos(pE) - UE * Math.sin(pE),
        y: lE * Math.sin(pE) + UE * Math.cos(pE),
        z: null !== (OE = EE.alpha) && void 0 !== OE ? OE : 0
      }
    };
    var jE = XE(12749);
    class zE {
      constructor(EE, mE, XE) {
        this.hid = EE, this.sink = mE, this.onControllersChanged = XE, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = EE => {
          this.openController(EE.device).catch((EE => {
            console.warn("Could not open motion controller", EE)
          }))
        }, this.onDisconnect = EE => {
          this.opening.has(EE.device) && this.disconnectedWhileOpening.add(EE.device);
          const mE = this.controllers.get(EE.device);
          mE && (this.forget(mE), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const EE = await this.hid.getDevices();
        for (const mE of EE) await this.openController(mE).catch((EE => {
          console.warn("Could not open motion controller", EE)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const EE of [...this.controllers.values()]) this.forget(EE);
        this.onControllersChanged()
      }
      async request() {
        const EE = await this.hid.requestDevice({
          filters: jE.m
        });
        let mE = 0;
        for (const XE of EE) await this.openController(XE).catch((EE => {
          console.warn("Could not open motion controller", EE), mE++
        }));
        return mE
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((EE => null !== (0, jE.g)(EE.vendorId, EE.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((EE => EE.kind))
      }
      forget(EE) {
        EE.device.removeEventListener("inputreport", EE.onReport), this.controllers.get(EE.device) === EE && this.controllers.delete(EE.device)
      }
      async openController(EE) {
        const mE = (0, jE.g)(EE.vendorId, EE.productId);
        if (!mE || !this.running || this.controllers.has(EE) || this.opening.has(EE)) return;
        this.opening.add(EE);
        let XE = !1;
        try {
          EE.opened || await EE.open()
        } finally {
          this.opening.delete(EE), XE = this.disconnectedWhileOpening.delete(EE)
        }
        if (XE) return void EE.close().catch((EE => {
          console.debug("Could not close an unplugged motion controller", EE)
        }));
        if (!this.running) return;
        const uE = {
          device: EE,
          kind: mE,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: EE => {
            this.onReport(uE, EE)
          }
        };
        this.controllers.set(EE, uE), EE.addEventListener("inputreport", uE.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(uE)
        } catch (OE) {
          console.warn(`Could not turn on motion for ${mE}`, OE), this.controllers.get(EE) === uE && (this.forget(uE), this.onControllersChanged())
        }
      }
      async enableMotion(EE) {
        let {
          device: mE,
          kind: XE
        } = EE;
        if ((0, jE.i)(XE))
          for (const uE of jE.z[XE]) await mE.receiveFeatureReport(uE).catch((EE => {
            console.debug(`Motion controller feature report ${uE} unavailable`, EE)
          }));
        else
          for (let uE = 0; uE < 2; uE++)
            for (const {
                subcommand: EE,
                args: XE
              }
              of jE.C) await mE.sendReport(jE.E, (0, jE.c)(this.switchPacketCounter++, EE, XE)), await new Promise((EE => {
              setTimeout(EE, 60)
            }))
      }
      onReport(EE, mE) {
        const XE = (0, jE.t)(EE.kind, mE.reportId, mE.data, EE.device.productId);
        if (!XE) return;
        const uE = null === EE.lastEventMs ? 0 : (mE.timeStamp - EE.lastEventMs) / 1e3;
        EE.lastEventMs = mE.timeStamp;
        let OE = XE.dtSec;
        if (null !== OE && uE > 0 && (OE = Math.max(.001, Math.min(.017, uE / XE.readings.length))), null === OE && null !== XE.sensorClock && (0, jE.i)(EE.kind)) {
          const mE = (0, jE.v)(EE.kind, EE.lastClock, XE.sensorClock);
          EE.lastClock = XE.sensorClock, OE = 0 === mE ? null : mE
        }
        if (EE.lastReadingMs = mE.timeStamp, this.isPreferred(EE, mE.timeStamp))
          for (const lE of XE.readings) {
            var pE;
            this.sink(lE, null !== (pE = OE) && void 0 !== pE ? pE : uE, `hid${EE.openedOrder}`)
          }
      }
      isPreferred(EE, mE) {
        const XE = EE => 1e6 * jE.p[EE.kind] + EE.openedOrder;
        for (const uE of this.controllers.values())
          if (uE !== EE && mE - uE.lastReadingMs < 500 && XE(uE) < XE(EE)) return !1;
        return !0
      }
    }
    var QE = XE(129);
    const SE = () => DeviceMotionEvent,
      iE = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, QE.isMobile)(),
      sE = () => {
        var EE;
        const mE = null === (EE = window.screen.orientation) || void 0 === EE ? void 0 : EE.angle;
        return "number" === typeof mE ? mE : "number" === typeof window.orientation ? window.orientation : 0
      };
    class RE {
      constructor(EE, mE) {
        this.sink = EE, this.onStateChanged = mE, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((EE => {
            console.warn("Could not enable the motion sensor", EE)
          }))
        }, this.onMotion = EE => {
          const mE = EE.rotationRate;
          if (!mE || null === mE.alpha && null === mE.beta && null === mE.gamma) return;
          const XE = null === this.lastEventMs ? 0 : (EE.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = EE.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: hE(mE, sE()),
            accel: null
          }, XE, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof SE().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const EE = SE().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof EE) return void this.listen();
        let mE;
        this.disarmGestureRequest();
        try {
          mE = await EE.call(DeviceMotionEvent)
        } catch (XE) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), XE
        }
        this.wanted && ("granted" === mE ? (this.granted = !0, this.listen()) : this.setState("denied"))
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
      setState(EE) {
        this.state !== EE && (this.state = EE, this.onStateChanged())
      }
    }
    const BE = "controllerGyroStatusChanged",
      fE = {
        Gw: 0,
        mG: 0
      },
      KE = EE => {
        var mE, XE;
        return "undefined" === typeof document || (null === (mE = null === (XE = document.featurePolicy) || void 0 === XE ? void 0 : XE.allowsFeature(EE)) || void 0 === mE || mE)
      };
    class gE {
      constructor() {
        this.processor = new HE, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = EE => {
          const mE = EE.gyroAiming && UE.d.hasConnectedPad();
          var XE, uE;
          mE !== this.phoneRunning && (this.phoneRunning = mE, mE ? null === (XE = this.phone) || void 0 === XE || XE.start() : null === (uE = this.phone) || void 0 === uE || uE.stop());
          if (EE.gyroAiming !== this.running) {
            var OE, pE;
            if (this.running = EE.gyroAiming, this.running) null === (OE = this.hid) || void 0 === OE || OE.start().catch((EE => {
              console.warn("Could not open motion controllers", EE)
            }));
            else null === (pE = this.hid) || void 0 === pE || pE.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          OE.n.DI(BE, this.getStatus())
        };
        const EE = (() => {
            var EE;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (EE = navigator.hid) && void 0 !== EE ? EE : null
          })(),
          mE = KE("hid");
        this.hidBlocked = null !== EE && !mE, this.hid = EE && mE ? new zE(EE, ((EE, mE, XE) => {
          this.lastHidReadingMs = performance.now(), this.feed(EE, mE, "player", XE)
        }), this.publishStatus) : null;
        const XE = KE("accelerometer") && KE("gyroscope");
        this.phoneBlocked = iE() && !XE, this.phone = iE() && XE ? new RE(((EE, mE, XE) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(EE, mE, "local", XE)
        }), this.publishStatus) : null, OE.n.subscribe(qE.f, this.syncWithSettings), UE.d.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, qE.i)()), this.publishStatus()
        })), this.syncWithSettings((0, qE.i)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var EE, mE, XE, uE;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (EE = null === (mE = this.hid) || void 0 === mE ? void 0 : mE.getConnectedKinds()) && void 0 !== EE ? EE : [],
          phoneMotion: null !== (XE = null === (uE = this.phone) || void 0 === uE ? void 0 : uE.getState()) && void 0 !== XE ? XE : "off",
          padConnected: UE.d.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var EE;
        await (null === (EE = this.phone) || void 0 === EE ? void 0 : EE.requestPermission())
      }
      drainLookDelta() {
        const EE = performance.now();
        EE - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = EE;
        const mE = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const XE = (0, qE.i)();
        return XE.gyroAiming && (EE => {
          let {
            activation: mE,
            isHeld: XE,
            useButton: uE,
            gyroButton: OE
          } = EE;
          return "always" === mE || XE("aiming" === mE ? uE : OE)
        })({
          activation: XE.gyroActivation,
          isHeld: EE => DE.e.isButtonHeld(EE),
          useButton: (0, lE.g)("use"),
          gyroButton: XE.gyroButton
        }) ? ((EE, mE) => ({
          Gw: -EE.yawDeg * mE * IE,
          mG: -EE.pitchDeg * mE * IE
        }))(mE, XE.gyroSensitivity) : fE
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(EE, mE) {
        this.feed(EE, mE, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(EE, mE, XE, uE) {
        this.source !== uE && (this.processor.reset(), this.source = uE);
        const OE = this.processor.process(EE, mE, XE);
        this.pendingYawDeg += OE.yawDeg, this.pendingPitchDeg += OE.pitchDeg
      }
    }
    let WE = null;
    const xE = () => (WE || (WE = new gE), WE),
      NE = () => {
        const [EE, mE] = (0, uE.useState)((() => xE().getStatus()));
        return (0, pE.c)(BE, mE), (0, uE.useEffect)((() => {
          mE(xE().getStatus())
        }), []), EE
      }
  },
  12749: (EE, mE, XE) => {
    XE.d(mE, {
      C: () => bE,
      E: () => JE,
      c: () => yE,
      g: () => DE,
      i: () => uE,
      m: () => UE,
      n: () => qE,
      p: () => CE,
      t: () => oE,
      v: () => AE,
      z: () => HE
    });
    const uE = EE => "dualShock4" === EE || "dualSense" === EE,
      OE = 1356,
      pE = 1406,
      lE = [{
        vendorId: OE,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: OE,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: OE,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: OE,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: OE,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: pE,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: pE,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: pE,
        productId: 8199,
        kind: "joyConRight"
      }],
      UE = lE.map((EE => {
        let {
          vendorId: mE,
          productId: XE
        } = EE;
        return {
          vendorId: mE,
          productId: XE
        }
      })),
      DE = (EE, mE) => {
        var XE, uE;
        return null !== (XE = null === (uE = lE.find((XE => XE.vendorId === EE && XE.productId === mE))) || void 0 === uE ? void 0 : uE.kind) && void 0 !== XE ? XE : null
      },
      qE = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      CE = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      IE = 2e3 / 32767,
      cE = 1 / 8192,
      LE = 936 / 13371,
      ME = (EE, mE, XE) => ({
        x: EE.getInt16(mE, !0) * XE,
        y: EE.getInt16(mE + 2, !0) * XE,
        z: EE.getInt16(mE + 4, !0) * XE
      }),
      eE = EE => 0 === EE.x && 0 === EE.y && 0 === EE.z,
      AE = (EE, mE, XE) => null === mE ? null : "dualShock4" === EE ? 16 * (XE - mE & 65535) / 3 / 1e6 : (XE - mE >>> 0) / 3 / 1e6,
      PE = (EE, mE) => "joyConRight" === mE ? {
        x: EE.y,
        y: -EE.z,
        z: -EE.x
      } : {
        x: -EE.y,
        y: EE.z,
        z: -EE.x
      },
      oE = (EE, mE, XE, OE) => uE(EE) ? ((EE, mE, XE, uE) => {
        const OE = ((EE, mE, XE) => "dualShock4" === EE ? 1 === mE && XE >= 63 ? 0 : 17 === mE && XE >= 65 ? 2 : null : 1 === mE && XE >= 62 ? 0 : 49 === mE && XE >= 63 ? 1 : null)(EE, mE, XE.byteLength);
        if (null === OE) return null;
        if (2976 === uE && 1 === mE && 0 !== (4 & XE.getUint8(30))) return null;
        const pE = OE + ("dualShock4" === EE ? 12 : 15),
          lE = ME(XE, pE, IE),
          UE = ME(XE, pE + 6, cE);
        return eE(lE) && eE(UE) ? null : {
          readings: [{
            gyro: lE,
            accel: UE
          }],
          dtSec: null,
          sensorClock: "dualShock4" === EE ? XE.getUint16(OE + 9, !0) : XE.getUint32(OE + 27, !0)
        }
      })(EE, mE, XE, OE) : ((EE, mE, XE) => {
        if (48 !== mE && 49 !== mE || XE.byteLength < 48) return null;
        const uE = [];
        for (let OE = 0; OE < 3; OE++) {
          const mE = ME(XE, 12 + 12 * OE, 244e-6),
            pE = ME(XE, 18 + 12 * OE, LE);
          if (eE(pE) && eE(mE)) return null;
          uE.push({
            gyro: PE(pE, EE),
            accel: PE(mE, EE)
          })
        }
        return {
          readings: uE,
          dtSec: .005,
          sensorClock: null
        }
      })(EE, mE, XE),
      JE = 1,
      TE = [0, 1, 64, 64, 0, 1, 64, 64],
      yE = (EE, mE, XE) => new Uint8Array([15 & EE, ...TE, mE, ...XE]),
      bE = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      HE = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  12041: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => gE,
      h: () => vE,
      i: () => bE,
      m: () => LE.k,
      p: () => NE,
      t: () => xE,
      u: () => HE,
      x: () => FE,
      z: () => LE.s,
      A: () => LE.w,
      D: () => nE,
      E: () => LE.C,
      H: () => RE
    });
    var uE = XE(86),
      OE = XE(25),
      pE = XE(33),
      lE = XE(1979),
      UE = XE(1649),
      DE = XE(12011),
      qE = XE(12044),
      CE = XE(11974),
      IE = XE(11968),
      cE = XE(12046),
      LE = XE(1912),
      ME = XE(11971),
      eE = XE(12463),
      AE = XE(6841),
      PE = XE(799);
    class oE {
      constructor(EE) {
        this.deps = EE, this.pads = new Map
      }
      observe(EE, mE, XE) {
        if (!this.deps.touchOnly) return;
        const uE = this.pads.get(mE.id);
        "proven" !== uE && XE ? (this.pads.set(mE.id, "proven"), void 0 !== uE && this.deps.onReleased(mE, EE, EE.timestampMs - uE)) : void 0 === uE && (this.pads.set(mE.id, EE.timestampMs), this.deps.onHeld(mE, EE)), this.deps.setMayHide("proven" === this.pads.get(mE.id))
      }
    }
    const JE = EE => EE.values.flatMap(((EE, mE) => EE >= ME.K ? [String(mE)] : [])).join(",") || "none",
      TE = (EE, mE, uE, OE, pE) => {
        const lE = (0, LE.e)(),
          UE = document.visibilityState,
          DE = document.hasFocus(),
          qE = "held" === EE ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => XE(5875))), Promise.resolve().then((() => XE(1663))), Promise.resolve().then((() => XE(848)))]).then((XE => {
          let [{
            logControllerHudHoldToGtag: CE
          }, {
            logClientLineFromEveryPage: IE
          }, {
            siteUsed: cE
          }] = XE;
          CE(EE, mE.family, null === pE ? void 0 : Math.round(pE / 1e3)), IE(qE, yE(mE, uE, OE, pE, lE, UE, DE, cE))
        }), (() => {}))
      },
      yE = (EE, mE, XE, uE, OE, pE, lE, UE) => {
        var DE;
        const qE = {
          pad_id: EE.id.slice(0, 120),
          pad_family: EE.family,
          pad_mapping: null !== (DE = null === XE || void 0 === XE ? void 0 : XE.mapping) && void 0 !== DE ? DE : "unread",
          pad_axes: XE ? String(XE.axes.length) : "unread",
          pad_buttons: XE ? String(XE.buttons.length) : "unread",
          pressed: JE(mE),
          ms_since_touch: null === OE ? "none" : String(Math.round(mE.timestampMs - OE)),
          visibility: pE,
          focused: String(lE),
          site: UE
        };
        return null !== uE && (qE.held_ms = String(Math.round(uE))), qE
      };
    const bE = EE => !EE.repeat && !(0, eE.c)(EE.key),
      HE = "PadHidesCursor";
    let hE = !1;
    const jE = EE => {
        EE !== hE && (hE = EE, document.documentElement.classList.toggle(HE, EE))
      },
      zE = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(EE) {
          let mE = !1,
            XE = !1;
          EE.values.forEach(((EE, uE) => {
            const OE = EE >= (this.buttonsDown[uE] ? ME.L : ME.K);
            OE && !this.buttonsDown[uE] && (mE = !0, XE = !0), this.buttonsDown[uE] = OE
          }));
          return [EE.leftStick, EE.rightStick].forEach(((EE, uE) => {
            const OE = this.stickAnchors[uE];
            Math.hypot(EE.x, EE.y) < (OE ? ME.L : .3) ? this.stickAnchors[uE] = null : (!OE || Math.hypot(EE.x - OE.x, EE.y - OE.y) >= .3) && (this.stickAnchors[uE] = {
              x: EE.x,
              y: EE.y
            }, mE = !0, XE ||= !OE)
          })), mE && (this.lastActivityMs = EE.timestampMs), this.onlyMovedOn = mE && !XE, mE
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(EE) {
          return !(EE - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((EE => EE)) || this.stickAnchors.some((EE => null !== EE)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((EE => null !== EE))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      QE = (SE = () => IE.d.getActiveGamepad(), new oE({
        touchOnly: "touchOnly" === (0, PE.d)(),
        setMayHide: LE.v,
        onHeld: (EE, mE) => {
          TE("held", EE, mE, SE(), null)
        },
        onReleased: (EE, mE, XE) => {
          TE("released", EE, mE, SE(), XE)
        }
      }));
    var SE;
    let iE = null,
      sE = !1;
    const RE = () => sE;
    let BE = null,
      fE = !1,
      KE = null;
    const gE = () => KE;
    let WE = !1;
    const xE = (EE, mE) => {
        if (!zE.observe(EE)) return !1;
        if (QE.observe(EE, mE, zE.isStickOffRest()), WE && zE.wasOnlyMoveOn() && !(0, LE.k)()) return !1;
        WE = !1, sE = !1;
        const XE = !(0, LE.k)();
        return XE && (iE = EE, KE = !hE && fE && BE ? {
          ...BE
        } : null), fE = !1, (0, LE.s)("gamepad"), jE(!0), (0, cE.g)((0, DE.k)()), XE
      },
      NE = EE => !(0, LE.k)() || EE === iE,
      FE = () => {
        zE.reset()
      },
      wE = () => {
        const EE = OE.e.get("activeInputDevice"),
          mE = "gamepad" === EE ? IE.d.getActivePad() : null;
        return {
          device: EE,
          inGame: (0, UE.u)(),
          padMovesMouse: null !== mE && (0, CE.i)(mE.id)
        }
      },
      GE = EE => {
        document.pointerLockElement ? BE = null : (BE ??= {
          x: 0,
          y: 0
        }, BE.x = EE.clientX, BE.y = EE.clientY)
      },
      vE = () => {
        const EE = new AE.b,
          mE = mE => {
            EE.reset(), WE = !1, (0, LE.s)(mE)
          },
          XE = EE => {
            if (EE.isTrusted) {
              if (EE instanceof KeyboardEvent) {
                if ((0, LE.p)(EE), !bE(EE)) return;
                sE = !0
              }
              if (EE instanceof PointerEvent && "touch" === EE.pointerType) return BE = null, void mE("touch");
              EE instanceof PointerEvent && (GE(EE), fE = !0), ("pointerdown" !== EE.type || (EE => {
                let {
                  device: mE,
                  inGame: XE,
                  padMovesMouse: uE
                } = EE;
                return !("gamepad" === mE && uE && XE)
              })(wE())) && mE("keyboardMouse")
            }
          },
          uE = EE => {
            EE.isTrusted && (BE = null, mE("touch"))
          },
          lE = EE => {
            EE.isTrusted && "touch" !== EE.pointerType && !EE.relatedTarget && (BE = null)
          },
          UE = XE => {
            if (!XE.isTrusted || "touch" === XE.pointerType) return;
            GE(XE);
            const uE = XE.movementX || 0,
              pE = XE.movementY || 0;
            if (0 === uE && 0 === pE) return;
            if (fE = !0, jE(!1), "keyboardMouse" === OE.e.get("activeInputDevice")) return;
            const lE = zE.isHolding(XE.timeStamp),
              UE = wE(),
              DE = (EE => {
                let {
                  device: mE,
                  inGame: XE,
                  padMovesMouse: uE,
                  padHolding: OE
                } = EE;
                return ("gamepad" !== mE || !uE) && "keyboardMouse" !== mE && (XE || !OE)
              })({
                ...UE,
                inGame: UE.inGame && (0, qE.d)(),
                padHolding: lE
              });
            DE && EE.add(uE, pE, XE.timeStamp) && (mE("keyboardMouse"), WE = zE.isStickOffRest())
          },
          DE = EE => {
            jE("gamepad" === EE)
          },
          CE = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", XE, CE), window.addEventListener("pointerdown", XE, CE), window.addEventListener("wheel", XE, CE), window.addEventListener("touchstart", uE, CE), window.addEventListener("pointermove", UE, CE), window.addEventListener("pointerout", lE, CE);
        const IE = pE.n.subscribe("appManagerUpdated|activeInputDevice", DE);
        return DE(OE.e.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", XE, CE), window.removeEventListener("pointerdown", XE, CE), window.removeEventListener("wheel", XE, CE), window.removeEventListener("touchstart", uE, CE), window.removeEventListener("pointermove", UE, CE), window.removeEventListener("pointerout", lE, CE), BE = null, pE.n.unsubscribe(IE), jE(!1)
        }
      },
      nE = () => {
        const [EE, mE] = (0, uE.useState)(DE.k);
        return (0, lE.c)(DE.e, (() => {
          mE((0, DE.k)())
        })), (0, lE.c)(IE.c, (() => {
          mE((0, DE.k)())
        })), EE
      }
  },
  12013: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      e: () => OE
    });
    const uE = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      OE = EE => uE.includes(EE)
  },
  12044: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      d: () => CE,
      g: () => DE,
      j: () => UE
    });
    var uE = XE(25),
      OE = XE(2200),
      pE = XE(2394);
    const lE = new Map,
      UE = (EE, mE) => (lE.has(EE) && console.warn(`Gameplay blocker "${EE}" registered twice; the newer one replaces it.`), lE.set(EE, mE), () => {
        lE.get(EE) === mE && lE.delete(EE)
      }),
      DE = () => (0, pE.f)(document.activeElement),
      qE = function() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [mE, XE] of lE)
          if (!EE.includes(mE) && XE()) return mE;
        return null
      },
      CE = function() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === uE.e.get("gameState") && (!(0, OE.v)() && (!DE() && null === qE(EE)))
      }
  },
  12735: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE
    });
    var uE = XE(25),
      OE = XE(2992),
      pE = XE(1850),
      lE = XE(1912),
      UE = XE(6700);
    const DE = async () => {
      if ((0, lE.k)()) {
        if (!0 !== await pE.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== uE.e.get("gameState")) return
      }
      const EE = await (0, UE.e)();
      "stay" !== EE && "inGame" === uE.e.get("gameState") && ("save" === EE && (0, UE.j)(), (0, OE.d)())
    }
  },
  11971: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => TE,
      D: () => PE,
      F: () => AE,
      G: () => qE,
      K: () => cE,
      L: () => LE,
      P: () => OE,
      T: () => uE,
      V: () => bE,
      Y: () => QE,
      Z: () => sE,
      _: () => yE,
      d: () => RE,
      e: () => SE,
      f: () => CE,
      g: () => DE,
      k: () => UE,
      l: () => hE,
      n: () => oE,
      o: () => HE,
      p: () => pE,
      r: () => IE,
      u: () => JE,
      x: () => iE
    });
    const uE = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      OE = uE.length,
      pE = function() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(OE).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: EE
        }
      },
      lE = Object.fromEntries(uE.map(((EE, mE) => [EE, mE]))),
      UE = EE => lE[EE],
      DE = function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const uE = Math.hypot(EE.x, EE.y);
        if (uE <= mE) return {
          x: 0,
          y: 0
        };
        const OE = Math.min(1, (uE - mE) / Math.max(1e-4, XE - mE));
        return {
          x: EE.x / uE * OE,
          y: EE.y / uE * OE
        }
      },
      qE = ["exponential", "linear", "boost"],
      CE = (EE, mE) => {
        const XE = Math.hypot(EE.x, EE.y);
        if (0 === XE) return {
          x: 0,
          y: 0
        };
        const uE = ((EE, mE) => {
          const XE = Math.max(0, Math.min(1, EE));
          return "linear" === mE ? XE : XE * XE
        })(XE, mE);
        return {
          x: EE.x / XE * uE,
          y: EE.y / XE * uE
        }
      },
      IE = .5,
      cE = .3,
      LE = .2,
      ME = UE("LT"),
      eE = UE("RT"),
      AE = EE => EE === ME || EE === eE,
      PE = (EE, mE) => {
        const XE = UE(mE);
        return AE(XE) ? EE[XE] > .35 : EE[XE] >= IE
      },
      oE = (EE, mE) => EE.map(((EE, XE) => AE(XE) ? mE[XE] ? EE > .35 : EE >= .55 : EE >= IE)),
      JE = ["Up", "Down", "Left", "Right"],
      TE = EE => JE.includes(EE),
      yE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(EE.x, EE.y) < mE ? null : Math.abs(EE.x) > Math.abs(EE.y) ? EE.x > 0 ? "Right" : "Left" : EE.y > 0 ? "Down" : "Up"
      },
      bE = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      HE = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      hE = ["default", "slow", "off"],
      jE = 800,
      zE = 250,
      QE = (EE, mE) => "off" === mE ? null : "slow" === mE ? {
        initialDelayMs: Math.max(EE.initialDelayMs, jE),
        intervalMs: Math.max(EE.intervalMs, zE)
      } : EE;
    class SE {
      constructor(EE) {
        this.readTiming = EE, this.held = !1, this.timing = null, this.nextFireMs = 0
      }
      update(EE, mE) {
        return EE ? this.held ? !!(this.timing && mE >= this.nextFireMs) && (this.nextFireMs = mE + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = mE + (null !== (XE = null === (uE = this.timing) || void 0 === uE ? void 0 : uE.initialDelayMs) && void 0 !== XE ? XE : 0), !0) : (this.held = !1, !1);
        var XE, uE
      }
      reset() {
        this.held = !1
      }
    }
    const iE = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      sE = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class RE {
      constructor(EE) {
        this.timer = EE, this.direction = null
      }
      update(EE, mE) {
        return EE !== this.direction && (this.timer.reset(), this.direction = EE), this.timer.update(null !== EE, mE) ? EE : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  12513: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      d: () => pE
    });
    let uE = -1 / 0;
    const OE = () => {
        uE = performance.now()
      },
      pE = EE => performance.now() - uE < EE
  },
  12468: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      e: () => pE
    });
    var uE = XE(12011),
      OE = XE(11971);
    const pE = EE => (0, OE.Y)(EE, (0, uE.i)().buttonRepeat),
      lE = EE => new OE.e((() => pE(EE)))
  },
  12028: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => DE,
      g: () => pE,
      h: () => UE
    });
    var uE = XE(33),
      OE = XE(12011);
    const pE = (EE, mE) => "OpenShop" === EE ? "shop" === mE : "OpenLobbyLeaderboard" !== EE || "leaderboard" === mE;
    let lE = !1;
    const UE = EE => {
        EE !== lE && (lE = EE, uE.n.DI(OE.e, (0, OE.i)()))
      },
      DE = () => ((EE, mE) => "shop" === EE && mE ? "shop" : "leaderboard")((0, OE.i)().leaderboardButton, lE)
  },
  12021: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => AE,
      B: () => UE,
      D: () => yE,
      G: () => cE,
      I: () => LE,
      L: () => IE,
      M: () => TE,
      P: () => qE,
      S: () => PE,
      T: () => zE,
      X: () => JE,
      Z: () => eE,
      b: () => fE,
      cb: () => ME,
      eb: () => oE,
      f: () => gE,
      fb: () => sE,
      gb: () => pE,
      i: () => QE,
      jb: () => bE,
      k: () => lE,
      l: () => jE,
      mb: () => KE,
      n: () => HE,
      nb: () => hE,
      o: () => RE,
      s: () => BE,
      u: () => CE,
      y: () => DE
    });
    var uE = XE(12004),
      OE = XE(11971);
    const pE = {
        min: 25,
        max: 500,
        step: 5
      },
      lE = {
        min: 25,
        max: 100,
        step: 5
      },
      UE = {
        min: 0,
        max: .4,
        step: .01
      },
      DE = {
        min: 25,
        max: 300,
        step: 5
      },
      qE = {
        min: .5,
        max: 6,
        step: .1
      },
      CE = (EE, mE) => {
        if (!Number.isFinite(EE)) return mE.min;
        const XE = mE.min + Math.round((EE - mE.min) / mE.step) * mE.step,
          uE = Math.min(mE.max, Math.max(mE.min, XE));
        return Math.round(1e3 * uE) / 1e3
      },
      IE = EE => `${Math.round(EE)}%`,
      cE = EE => IE(100 * EE),
      LE = EE => `${EE.toFixed(1)}\xd7`,
      ME = [{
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
      eE = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      AE = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      PE = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      oE = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      JE = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      TE = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      yE = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      bE = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      HE = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      hE = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      jE = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      zE = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      QE = {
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
      SE = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      iE = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      sE = uE.d.map((EE => {
        let {
          group: mE,
          actions: XE
        } = EE;
        const uE = XE.map((EE => ({
          kind: "action",
          action: EE
        })));
        return {
          titleKey: SE[mE],
          rows: "gameplay" === mE ? [...iE, ...uE] : uE
        }
      })),
      RE = OE.T.filter((EE => "Home" !== EE)),
      BE = 1e4;
    class fE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = EE, this.openButton = mE, this.accepts = XE, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(EE, mE) {
        var XE;
        this.updateIgnored(EE, mE);
        const uE = mE - (null !== (XE = this.startMs) && void 0 !== XE ? XE : mE) >= 250;
        for (const OE of RE)
          if (OE !== this.cancelButton && uE && !this.ignoredUntilMs.has(OE) && EE.wasPressed(OE) && this.accepts(OE)) return {
            kind: "bind",
            button: OE
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (EE.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = mE
        }
        return null === this.cancelDownAtMs ? null : EE.isHeld(this.cancelButton) && mE - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : EE.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(EE) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (EE - this.cancelDownAtMs) / 700)
      }
      updateIgnored(EE, mE) {
        if (null === this.startMs) {
          this.startMs = mE;
          for (const mE of RE) EE.isDown(mE) && this.ignoredUntilMs.set(mE, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, mE + 250)
        }
        for (const [XE, uE] of this.ignoredUntilMs) {
          const OE = EE.isDown(XE);
          uE === 1 / 0 ? OE || XE !== this.openButton ? OE || this.ignoredUntilMs.delete(XE) : this.ignoredUntilMs.set(XE, mE + 250) : mE >= uE ? this.ignoredUntilMs.delete(XE) : OE && this.ignoredUntilMs.set(XE, 1 / 0)
        }
      }
    }
    const KE = 6e3;
    class gE {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(EE, mE) {
        let {
          pressed: XE,
          held: uE
        } = EE;
        if (XE) {
          const EE = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== EE && mE - EE < 1500 ? [...this.pressesAtMs, mE] : [mE], this.pressesAtMs.length >= 3) return 1
        }
        return uE ? (this.downAtMs ??= mE, Math.min(1, (mE - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  12544: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => LE,
      d: () => cE,
      g: () => OE.k,
      i: () => OE.m,
      j: () => OE.n,
      m: () => OE.q
    });
    var uE = XE(3152),
      OE = XE(1623);
    const pE = EE => {
        const mE = [];
        let XE = EE;
        for (; XE && XE !== document.body;) {
          const EE = getComputedStyle(XE).zIndex;
          "auto" !== EE && mE.push(Number(EE) || 0), XE = XE.parentElement
        }
        return mE.reverse()
      },
      lE = (EE, mE) => {
        const XE = ((EE, mE) => {
          const XE = Math.max(EE.length, mE.length);
          for (let pE = 0; pE < XE; pE++) {
            var uE, OE;
            const XE = (null !== (uE = EE[pE]) && void 0 !== uE ? uE : 0) - (null !== (OE = mE[pE]) && void 0 !== OE ? OE : 0);
            if (0 !== XE) return XE
          }
          return 0
        })(pE(EE), pE(mE));
        if (0 !== XE) return XE > 0;
        if (EE.contains(mE)) return !1;
        if (mE.contains(EE)) return !0;
        const uE = EE.compareDocumentPosition(mE);
        return !!(uE & Node.DOCUMENT_POSITION_PRECEDING) || !(uE & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      UE = (EE, mE) => {
        var XE;
        return null !== (XE = lE(EE.root, mE.root)) && void 0 !== XE ? XE : EE.order > mE.order
      },
      DE = (EE, mE) => mE.some((mE => !mE.contains(EE) && !EE.contains(mE) && !0 === lE(mE, EE)));
    let qE = null,
      CE = null,
      IE = -1;
    const cE = () => {
        var EE;
        const mE = null === (EE = document.timeline) || void 0 === EE ? void 0 : EE.currentTime,
          XE = "number" === typeof mE ? mE : null;
        if (null !== XE && XE === CE && IE === (0, OE.e)()) return qE;
        let pE = null;
        const lE = [],
          cE = [...document.querySelectorAll("[data-pad-covers]")].filter(uE.p);
        for (const qE of (0, OE.i)()) {
          const EE = qE.getRoot(),
            mE = !!EE && (0, uE.p)(EE) && !DE(EE, cE);
          if (qE.shown && !mE && lE.push(qE), qE.shown = mE, !EE || !mE) continue;
          const XE = {
            layer: qE,
            root: EE,
            order: qE.order
          };
          pE && !UE(XE, pE) || (pE = XE)
        }
        qE = pE, CE = XE, IE = (0, OE.e)();
        for (const uE of lE)(0, OE.j)(uE);
        return qE
      },
      LE = () => {
        const EE = cE();
        return !(null === EE || void 0 === EE || !EE.layer.close) && (EE.layer.close(), CE = null, !0)
      }
  },
  12558: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      d: () => OE
    });
    var uE = XE(33);
    const OE = "localBlockBroken";

    function pE() {
      return {
        onPlayerChangeBlock(EE, mE, XE, pE, lE, UE) {
          "Air" === UE && uE.n.DI(OE)
        }
      }
    }
  },
  12535: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE
    });
    var uE = XE(1588);

    function OE(EE, mE) {
      var XE, OE;
      try {
        const XE = (0, uE.d)();
        if ("function" === typeof XE) {
          const uE = new XE(EE, mE);
          if (uE.type === EE) return uE
        }
      } catch {}
      const pE = document.createEvent("Event");
      return pE.initEvent(EE, null !== (XE = null === mE || void 0 === mE ? void 0 : mE.bubbles) && void 0 !== XE && XE, null !== (OE = null === mE || void 0 === mE ? void 0 : mE.cancelable) && void 0 !== OE && OE), pE
    }
  },
  12058: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  12066: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  12074: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12079: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12085: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  12091: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12095: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  12100: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12103: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12109: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  12117: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  12121: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12128: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  12135: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12140: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12144: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12147: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  12154: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  12163: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  12171: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  12177: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  12179: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  12183: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  12192: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  12198: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  12207: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  12214: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  12223: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12226: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  12231: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  12240: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  12242: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  12245: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  12252: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12255: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  12259: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  12263: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  12266: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  12269: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12276: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12280: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12286: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  12294: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  12296: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12304: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  12307: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12310: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12316: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  12323: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  12327: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12332: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RT.a0523211130959598bed.svg"
  },
  12337: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12342: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12350: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12352: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  12359: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12364: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  12372: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  12381: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  12385: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  12387: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  12389: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  12393: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  12400: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  12405: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  12410: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  12413: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  12416: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  12424: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  12427: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  12433: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  12436: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  12439: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  12448: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  12452: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  12457: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);