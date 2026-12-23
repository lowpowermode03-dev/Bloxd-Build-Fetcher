export const id = 109;
export const ids = [109];
export const modules = {
  42451: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      g: () => kV
    });
    const kV = 3,
      iV = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42459: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      d: () => iV
    });
    let kV = () => null;

    function iV(VV) {
      kV = VV
    }

    function lV(VV, GV) {
      return kV(VV, GV)
    }
  },
  7847: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => fV,
      B: () => KV,
      F: () => TV,
      c: () => AV,
      g: () => oV,
      j: () => mV,
      l: () => BV,
      n: () => gV,
      p: () => tV,
      r: () => wV,
      s: () => OV,
      t: () => cV,
      u: () => pV,
      w: () => aV,
      z: () => YV
    });
    var kV = FV(7854);
    const iV = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let lV = iV;

    function fV(VV) {
      lV = null !== VV && void 0 !== VV ? VV : iV
    }

    function KV() {
      return lV
    }
    const yV = new Set,
      IV = new Set;
    let dV = -1;
    const XV = new Set,
      MV = new Set;
    let LV = 0,
      jV = 0;
    const RV = new Set,
      eV = new Set;

    function gV(VV) {
      return yV.add(VV), () => {
        yV.delete(VV)
      }
    }

    function YV(VV, GV) {
      for (const kV of yV) try {
        kV(VV)
      } catch (FV) {
        GV(FV)
      }
    }

    function wV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }

    function oV(VV, GV) {
      const FV = dV < 0 ? 0 : VV - dV;
      dV = VV;
      for (const iV of IV) try {
        iV(FV)
      } catch (kV) {
        GV(kV)
      }
    }

    function OV(VV) {
      return XV.add(VV), () => {
        XV.delete(VV)
      }
    }

    function tV(VV) {
      return MV.add(VV), () => {
        MV.delete(VV)
      }
    }
    let qV = 0;

    function AV(VV) {
      qV += VV
    }

    function TV() {
      const VV = qV;
      return qV = 0, VV
    }

    function cV(VV) {
      return RV.add(VV), () => {
        RV.delete(VV)
      }
    }

    function pV(VV) {
      return eV.add(VV), () => {
        eV.delete(VV)
      }
    }

    function aV() {
      LV = 0, jV = 0, dV = -1
    }

    function BV(VV, GV) {
      if ("paced" === VV) return jV += GV, null;
      if ("drawn" !== VV && "skipped" !== VV) return null;
      const FV = GV + jV;
      return jV = 0, FV
    }

    function mV(VV, GV, FV, iV) {
      const lV = (0, kV.j)(GV),
        fV = VV > 0 ? performance.now() : 0;
      for (let kV = 0; kV < VV; kV++)
        for (const VV of RV) try {
          VV()
        } catch (KV) {
          iV(KV)
        }
      if (VV > 0 && AV(performance.now() - fV), null !== FV) {
        for (const VV of XV) try {
          VV(FV)
        } catch (KV) {
          iV(KV)
        }
        LV += FV
      }
      if ("drawn" === GV) {
        const VV = LV;
        LV = 0;
        for (const GV of MV) try {
          GV(VV)
        } catch (KV) {
          iV(KV)
        }
      }
      for (const kV of eV) try {
        kV(VV, lV)
      } catch (KV) {
        iV(KV)
      }
    }
  },
  7885: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV,
      l: () => fV,
      n: () => kV,
      p: () => KV
    });
    const kV = {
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
      iV = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      lV = {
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
      fV = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      KV = [16]
  },
  7735: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => fV,
      l: () => IV
    });
    var kV = FV(4268),
      iV = FV(4277);
    const lV = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function fV(VV) {
      return VV instanceof HTMLElement && (!!(VV.isContentEditable || VV instanceof HTMLTextAreaElement || VV instanceof HTMLSelectElement) || VV instanceof HTMLInputElement && !lV.has(VV.type))
    }

    function KV(VV) {
      let GV = null;
      const FV = FV => {
          const iV = fV(FV);
          iV !== GV && (GV = iV, VV(kV.f.UiCapture, kV.w.Keyboard, 0, 0, iV ? kV.w.Keyboard : 0))
        },
        iV = VV => {
          FV(VV.target)
        },
        lV = VV => {
          FV(VV.relatedTarget)
        },
        KV = () => {
          FV(document.activeElement)
        },
        yV = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", iV, yV), document.addEventListener("focusout", lV, yV), document.addEventListener("keydown", KV, yV), FV(document.activeElement), () => {
        document.removeEventListener("focusin", iV, yV), document.removeEventListener("focusout", lV, yV), document.removeEventListener("keydown", KV, yV)
      }
    }
    const yV = new Map;

    function IV(VV, GV) {
      var FV;
      let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      yV.set(kV, (null !== (FV = yV.get(kV)) && void 0 !== FV ? FV : 0) & ~VV | GV & VV);
      let lV = 0;
      for (const iV of yV.values()) lV |= iV;
      return (0, iV.B)(VV, lV & VV)
    }
  },
  9924: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      e: () => lV
    });
    var kV = FV(9845);
    const iV = "Air",
      lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);