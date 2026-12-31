export const id = 113;
export const ids = [113];
export const modules = {
  43475: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => EU
    });
    const EU = 3,
      cU = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  43478: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU,
      e: () => cU
    });
    let EU = () => null;

    function cU(UU) {
      EU = UU
    }

    function XU(UU, pU) {
      return EU(UU, pU)
    }
  },
  8660: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => fU,
      C: () => FU,
      F: () => PU,
      H: () => IU,
      J: () => CU,
      M: () => dU,
      Q: () => HU,
      U: () => RU,
      e: () => lU,
      g: () => TU,
      k: () => xU,
      m: () => ZU,
      q: () => bU,
      u: () => WU,
      w: () => rU
    });
    var EU = aU(8662);
    const cU = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let XU = cU;

    function dU(UU) {
      XU = null !== UU && void 0 !== UU ? UU : cU
    }

    function HU() {
      return XU
    }
    const sU = new Set,
      hU = new Set;
    let DU = -1;
    const vU = new Set,
      AU = new Set;
    let nU = 0,
      MU = 0;
    const KU = new Set,
      VU = new Set;

    function bU(UU) {
      return sU.add(UU), () => {
        sU.delete(UU)
      }
    }

    function CU(UU, pU) {
      for (const EU of sU) try {
        EU(UU)
      } catch (aU) {
        pU(aU)
      }
    }

    function rU(UU) {
      return hU.add(UU), () => {
        hU.delete(UU)
      }
    }

    function TU(UU, pU) {
      const aU = DU < 0 ? 0 : UU - DU;
      DU = UU;
      for (const cU of hU) try {
        cU(aU)
      } catch (EU) {
        pU(EU)
      }
    }

    function fU(UU) {
      return vU.add(UU), () => {
        vU.delete(UU)
      }
    }

    function WU(UU) {
      return AU.add(UU), () => {
        AU.delete(UU)
      }
    }
    let qU = 0;

    function lU(UU) {
      qU += UU
    }

    function RU() {
      const UU = qU;
      return qU = 0, UU
    }

    function FU(UU) {
      return KU.add(UU), () => {
        KU.delete(UU)
      }
    }

    function PU(UU) {
      return VU.add(UU), () => {
        VU.delete(UU)
      }
    }

    function IU() {
      nU = 0, MU = 0, DU = -1
    }

    function ZU(UU, pU) {
      if ("paced" === UU) return MU += pU, null;
      if ("drawn" !== UU && "skipped" !== UU) return null;
      const aU = pU + MU;
      return MU = 0, aU
    }

    function xU(UU, pU, aU, cU) {
      const XU = (0, EU.i)(pU),
        dU = UU > 0 ? performance.now() : 0;
      for (let EU = 0; EU < UU; EU++)
        for (const UU of KU) try {
          UU()
        } catch (HU) {
          cU(HU)
        }
      if (UU > 0 && lU(performance.now() - dU), null !== aU) {
        for (const UU of vU) try {
          UU(aU)
        } catch (HU) {
          cU(HU)
        }
        nU += aU
      }
      if ("drawn" === pU) {
        const UU = nU;
        nU = 0;
        for (const pU of AU) try {
          pU(UU)
        } catch (HU) {
          cU(HU)
        }
      }
      for (const EU of VU) try {
        EU(UU, XU)
      } catch (HU) {
        cU(HU)
      }
    }
  },
  8684: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      f: () => XU,
      j: () => dU,
      m: () => EU,
      n: () => HU
    });
    const EU = {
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
      cU = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      XU = {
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
      dU = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      HU = [16]
  },
  8477: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => dU,
      i: () => hU
    });
    var EU = aU(5061),
      cU = aU(5065);
    const XU = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function dU(UU) {
      return UU instanceof HTMLElement && (!!(UU.isContentEditable || UU instanceof HTMLTextAreaElement || UU instanceof HTMLSelectElement) || UU instanceof HTMLInputElement && !XU.has(UU.type))
    }

    function HU(UU) {
      let pU = null;
      const aU = aU => {
          const cU = dU(aU);
          cU !== pU && (pU = cU, UU(EU.f.UiCapture, EU.s.Keyboard, 0, 0, cU ? EU.s.Keyboard : 0))
        },
        cU = UU => {
          aU(UU.target)
        },
        XU = UU => {
          aU(UU.relatedTarget)
        },
        HU = () => {
          aU(document.activeElement)
        },
        sU = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", cU, sU), document.addEventListener("focusout", XU, sU), document.addEventListener("keydown", HU, sU), aU(document.activeElement), () => {
        document.removeEventListener("focusin", cU, sU), document.removeEventListener("focusout", XU, sU), document.removeEventListener("keydown", HU, sU)
      }
    }
    const sU = new Map;

    function hU(UU, pU) {
      var aU;
      let EU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      sU.set(EU, (null !== (aU = sU.get(EU)) && void 0 !== aU ? aU : 0) & ~UU | pU & UU);
      let XU = 0;
      for (const cU of sU.values()) XU |= cU;
      return (0, cU.B)(UU, XU & UU)
    }
  },
  10752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => cU,
      d: () => XU
    });
    var EU = aU(10663);
    const cU = "Air",
      XU = new EU.d(cU, 0, "", (0, EU.o)(""))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);