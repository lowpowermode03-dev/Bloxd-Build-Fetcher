export const id = 111;
export const ids = [111];
export const modules = {
  42909: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => pK
    });
    const pK = 3,
      aK = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42912: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => AK,
      d: () => aK
    });
    let pK = () => null;

    function aK(KK) {
      pK = KK
    }

    function AK(KK, wK) {
      return pK(KK, wK)
    }
  },
  8627: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => XK,
      E: () => VK,
      H: () => HK,
      d: () => LK,
      f: () => YK,
      g: () => DK,
      h: () => CK,
      k: () => cK,
      n: () => gK,
      o: () => uK,
      p: () => qK,
      r: () => hK,
      u: () => NK,
      v: () => bK,
      z: () => PK
    });
    var pK = iK(8630);
    const aK = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let AK = aK;

    function XK(KK) {
      AK = null !== KK && void 0 !== KK ? KK : aK
    }

    function VK() {
      return AK
    }
    const rK = new Set,
      QK = new Set;
    let WK = -1;
    const UK = new Set,
      vK = new Set;
    let sK = 0,
      jK = 0;
    const tK = new Set,
      RK = new Set;

    function cK(KK) {
      return rK.add(KK), () => {
        rK.delete(KK)
      }
    }

    function PK(KK, wK) {
      for (const pK of rK) try {
        pK(KK)
      } catch (iK) {
        wK(iK)
      }
    }

    function uK(KK) {
      return QK.add(KK), () => {
        QK.delete(KK)
      }
    }

    function YK(KK, wK) {
      const iK = WK < 0 ? 0 : KK - WK;
      WK = KK;
      for (const aK of QK) try {
        aK(iK)
      } catch (pK) {
        wK(pK)
      }
    }

    function qK(KK) {
      return UK.add(KK), () => {
        UK.delete(KK)
      }
    }

    function gK(KK) {
      return vK.add(KK), () => {
        vK.delete(KK)
      }
    }
    let IK = 0;

    function LK(KK) {
      IK += KK
    }

    function HK() {
      const KK = IK;
      return IK = 0, KK
    }

    function hK(KK) {
      return tK.add(KK), () => {
        tK.delete(KK)
      }
    }

    function NK(KK) {
      return RK.add(KK), () => {
        RK.delete(KK)
      }
    }

    function bK() {
      sK = 0, jK = 0, WK = -1
    }

    function CK(KK, wK) {
      if ("paced" === KK) return jK += wK, null;
      if ("drawn" !== KK && "skipped" !== KK) return null;
      const iK = wK + jK;
      return jK = 0, iK
    }

    function DK(KK, wK, iK, aK) {
      const AK = (0, pK.h)(wK),
        XK = KK > 0 ? performance.now() : 0;
      for (let pK = 0; pK < KK; pK++)
        for (const KK of tK) try {
          KK()
        } catch (VK) {
          aK(VK)
        }
      if (KK > 0 && LK(performance.now() - XK), null !== iK) {
        for (const KK of UK) try {
          KK(iK)
        } catch (VK) {
          aK(VK)
        }
        sK += iK
      }
      if ("drawn" === wK) {
        const KK = sK;
        sK = 0;
        for (const wK of vK) try {
          wK(KK)
        } catch (VK) {
          aK(VK)
        }
      }
      for (const pK of RK) try {
        pK(KK, AK)
      } catch (VK) {
        aK(VK)
      }
    }
  },
  8660: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => AK,
      j: () => XK,
      l: () => pK,
      p: () => VK
    });
    const pK = {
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
      aK = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      AK = {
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
      XK = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      VK = [16]
  },
  8414: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      e: () => XK,
      g: () => QK
    });
    var pK = iK(4964),
      aK = iK(4969);
    const AK = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function XK(KK) {
      return KK instanceof HTMLElement && (!!(KK.isContentEditable || KK instanceof HTMLTextAreaElement || KK instanceof HTMLSelectElement) || KK instanceof HTMLInputElement && !AK.has(KK.type))
    }

    function VK(KK) {
      let wK = null;
      const iK = iK => {
          const aK = XK(iK);
          aK !== wK && (wK = aK, KK(pK.i.UiCapture, pK.u.Keyboard, 0, 0, aK ? pK.u.Keyboard : 0))
        },
        aK = KK => {
          iK(KK.target)
        },
        AK = KK => {
          iK(KK.relatedTarget)
        },
        VK = () => {
          iK(document.activeElement)
        },
        rK = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", aK, rK), document.addEventListener("focusout", AK, rK), document.addEventListener("keydown", VK, rK), iK(document.activeElement), () => {
        document.removeEventListener("focusin", aK, rK), document.removeEventListener("focusout", AK, rK), document.removeEventListener("keydown", VK, rK)
      }
    }
    const rK = new Map;

    function QK(KK, wK) {
      var iK;
      let pK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rK.set(pK, (null !== (iK = rK.get(pK)) && void 0 !== iK ? iK : 0) & ~KK | wK & KK);
      let AK = 0;
      for (const aK of rK.values()) AK |= aK;
      return (0, aK.B)(KK, AK & KK)
    }
  },
  10730: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      f: () => AK
    });
    var pK = iK(10646);
    const aK = "Air",
      AK = new pK.f(aK, 0, "", (0, pK.l)(""))
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);