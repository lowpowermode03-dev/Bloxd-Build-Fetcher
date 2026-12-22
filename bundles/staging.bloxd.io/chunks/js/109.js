export const id = 109;
export const ids = [109];
export const modules = {
  42472: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      f: () => AI
    });
    const AI = 3,
      XI = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42481: (II, LI, eI) => {
    eI.d(LI, {
      b: () => aI,
      e: () => XI
    });
    let AI = () => null;

    function XI(II) {
      AI = II
    }

    function aI(II, LI) {
      return AI(II, LI)
    }
  },
  7662: (II, LI, eI) => {
    eI.d(LI, {
      B: () => sI,
      E: () => WI,
      H: () => FI,
      I: () => hI,
      J: () => KI,
      L: () => SI,
      N: () => UI,
      e: () => mI,
      g: () => zI,
      k: () => nI,
      n: () => lI,
      r: () => BI,
      t: () => CI,
      v: () => pI,
      x: () => dI
    });
    var AI = eI(7667);
    const XI = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let aI = XI;

    function KI(II) {
      aI = null !== II && void 0 !== II ? II : XI
    }

    function SI() {
      return aI
    }
    const fI = new Set,
      GI = new Set;
    let uI = -1;
    const yI = new Set,
      TI = new Set;
    let HI = 0,
      vI = 0;
    const cI = new Set,
      JI = new Set;

    function BI(II) {
      return fI.add(II), () => {
        fI.delete(II)
      }
    }

    function hI(II, LI) {
      for (const AI of fI) try {
        AI(II)
      } catch (eI) {
        LI(eI)
      }
    }

    function pI(II) {
      return GI.add(II), () => {
        GI.delete(II)
      }
    }

    function zI(II, LI) {
      const eI = uI < 0 ? 0 : II - uI;
      uI = II;
      for (const XI of GI) try {
        XI(eI)
      } catch (AI) {
        LI(AI)
      }
    }

    function dI(II) {
      return yI.add(II), () => {
        yI.delete(II)
      }
    }

    function CI(II) {
      return TI.add(II), () => {
        TI.delete(II)
      }
    }
    let wI = 0;

    function mI(II) {
      wI += II
    }

    function UI() {
      const II = wI;
      return wI = 0, II
    }

    function sI(II) {
      return cI.add(II), () => {
        cI.delete(II)
      }
    }

    function WI(II) {
      return JI.add(II), () => {
        JI.delete(II)
      }
    }

    function FI() {
      HI = 0, vI = 0, uI = -1
    }

    function lI(II, LI) {
      if ("paced" === II) return vI += LI, null;
      if ("drawn" !== II && "skipped" !== II) return null;
      const eI = LI + vI;
      return vI = 0, eI
    }

    function nI(II, LI, eI, XI) {
      const aI = (0, AI.f)(LI),
        KI = II > 0 ? performance.now() : 0;
      for (let AI = 0; AI < II; AI++)
        for (const II of cI) try {
          II()
        } catch (SI) {
          XI(SI)
        }
      if (II > 0 && mI(performance.now() - KI), null !== eI) {
        for (const II of yI) try {
          II(eI)
        } catch (SI) {
          XI(SI)
        }
        HI += eI
      }
      if ("drawn" === LI) {
        const II = HI;
        HI = 0;
        for (const LI of TI) try {
          LI(II)
        } catch (SI) {
          XI(SI)
        }
      }
      for (const AI of JI) try {
        AI(II, aI)
      } catch (SI) {
        XI(SI)
      }
    }
  },
  7688: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      h: () => aI,
      k: () => KI,
      l: () => AI,
      n: () => SI
    });
    const AI = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      XI = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      aI = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenSettingsPage: [],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      KI = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      SI = [16]
  },
  7548: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      i: () => KI,
      j: () => GI
    });
    var AI = eI(4100),
      XI = eI(4102);
    const aI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function KI(II) {
      return II instanceof HTMLElement && (!!(II.isContentEditable || II instanceof HTMLTextAreaElement || II instanceof HTMLSelectElement) || II instanceof HTMLInputElement && !aI.has(II.type))
    }

    function SI(II) {
      let LI = null;
      const eI = eI => {
          const XI = KI(eI);
          XI !== LI && (LI = XI, II(AI.g.UiCapture, AI.x.Keyboard, 0, 0, XI ? AI.x.Keyboard : 0))
        },
        XI = II => {
          eI(II.target)
        },
        aI = II => {
          eI(II.relatedTarget)
        },
        SI = () => {
          eI(document.activeElement)
        },
        fI = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", XI, fI), document.addEventListener("focusout", aI, fI), document.addEventListener("keydown", SI, fI), eI(document.activeElement), () => {
        document.removeEventListener("focusin", XI, fI), document.removeEventListener("focusout", aI, fI), document.removeEventListener("keydown", SI, fI)
      }
    }
    const fI = new Map;

    function GI(II, LI) {
      var eI;
      let AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      fI.set(AI, (null !== (eI = fI.get(AI)) && void 0 !== eI ? eI : 0) & ~II | LI & II);
      let aI = 0;
      for (const XI of fI.values()) aI |= XI;
      return (0, XI.n)(II, aI & II)
    }
  },
  9662: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI,
      g: () => aI
    });
    var AI = eI(9580);
    const XI = "Air",
      aI = Object.freeze(new AI.g(XI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);