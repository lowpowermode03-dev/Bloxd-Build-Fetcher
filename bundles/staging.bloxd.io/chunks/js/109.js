export const id = 109;
export const ids = [109];
export const modules = {
  42555: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => EF
    });
    const EF = 3,
      VF = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42561: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF,
      f: () => VF
    });
    let EF = () => null;

    function VF(FF) {
      EF = FF
    }

    function UF(FF, LF) {
      return EF(FF, LF)
    }
  },
  7739: (FF, LF, yF) => {
    yF.d(LF, {
      C: () => fF,
      G: () => tF,
      H: () => XF,
      J: () => vF,
      K: () => ZF,
      N: () => pF,
      O: () => gF,
      e: () => qF,
      g: () => MF,
      h: () => PF,
      k: () => kF,
      o: () => bF,
      r: () => aF,
      u: () => QF,
      y: () => wF
    });
    var EF = yF(7747);
    const VF = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let UF = VF;

    function ZF(FF) {
      UF = null !== FF && void 0 !== FF ? FF : VF
    }

    function pF() {
      return UF
    }
    const uF = new Set,
      HF = new Set;
    let NF = -1;
    const rF = new Set,
      AF = new Set;
    let CF = 0,
      JF = 0;
    const GF = new Set,
      eF = new Set;

    function bF(FF) {
      return uF.add(FF), () => {
        uF.delete(FF)
      }
    }

    function vF(FF, LF) {
      for (const EF of uF) try {
        EF(FF)
      } catch (yF) {
        LF(yF)
      }
    }

    function QF(FF) {
      return HF.add(FF), () => {
        HF.delete(FF)
      }
    }

    function MF(FF, LF) {
      const yF = NF < 0 ? 0 : FF - NF;
      NF = FF;
      for (const VF of HF) try {
        VF(yF)
      } catch (EF) {
        LF(EF)
      }
    }

    function wF(FF) {
      return rF.add(FF), () => {
        rF.delete(FF)
      }
    }

    function aF(FF) {
      return AF.add(FF), () => {
        AF.delete(FF)
      }
    }
    let RF = 0;

    function qF(FF) {
      RF += FF
    }

    function gF() {
      const FF = RF;
      return RF = 0, FF
    }

    function fF(FF) {
      return GF.add(FF), () => {
        GF.delete(FF)
      }
    }

    function tF(FF) {
      return eF.add(FF), () => {
        eF.delete(FF)
      }
    }

    function XF() {
      CF = 0, JF = 0, NF = -1
    }

    function kF(FF, LF) {
      if ("paced" === FF) return JF += LF, null;
      if ("drawn" !== FF && "skipped" !== FF) return null;
      const yF = LF + JF;
      return JF = 0, yF
    }

    function PF(FF, LF, yF, VF) {
      const UF = (0, EF.i)(LF),
        ZF = FF > 0 ? performance.now() : 0;
      for (let EF = 0; EF < FF; EF++)
        for (const FF of GF) try {
          FF()
        } catch (pF) {
          VF(pF)
        }
      if (FF > 0 && qF(performance.now() - ZF), null !== yF) {
        for (const FF of rF) try {
          FF(yF)
        } catch (pF) {
          VF(pF)
        }
        CF += yF
      }
      if ("drawn" === LF) {
        const FF = CF;
        CF = 0;
        for (const LF of AF) try {
          LF(FF)
        } catch (pF) {
          VF(pF)
        }
      }
      for (const EF of eF) try {
        EF(FF, UF)
      } catch (pF) {
        VF(pF)
      }
    }
  },
  7774: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      f: () => UF,
      g: () => ZF,
      j: () => EF,
      m: () => pF
    });
    const EF = {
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
      VF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      UF = {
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
      ZF = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      pF = [16]
  },
  7639: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      c: () => ZF,
      e: () => HF
    });
    var EF = yF(4195),
      VF = yF(4200);
    const UF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function ZF(FF) {
      return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !UF.has(FF.type))
    }

    function pF(FF) {
      let LF = null;
      const yF = yF => {
          const VF = ZF(yF);
          VF !== LF && (LF = VF, FF(EF.g.UiCapture, EF.s.Keyboard, 0, 0, VF ? EF.s.Keyboard : 0))
        },
        VF = FF => {
          yF(FF.target)
        },
        UF = FF => {
          yF(FF.relatedTarget)
        },
        pF = () => {
          yF(document.activeElement)
        },
        uF = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", VF, uF), document.addEventListener("focusout", UF, uF), document.addEventListener("keydown", pF, uF), yF(document.activeElement), () => {
        document.removeEventListener("focusin", VF, uF), document.removeEventListener("focusout", UF, uF), document.removeEventListener("keydown", pF, uF)
      }
    }
    const uF = new Map;

    function HF(FF, LF) {
      var yF;
      let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      uF.set(EF, (null !== (yF = uF.get(EF)) && void 0 !== yF ? yF : 0) & ~FF | LF & FF);
      let UF = 0;
      for (const VF of uF.values()) UF |= VF;
      return (0, VF.z)(FF, UF & FF)
    }
  },
  9810: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      e: () => UF
    });
    var EF = yF(9733);
    const VF = "Air",
      UF = Object.freeze(new EF.e(VF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);