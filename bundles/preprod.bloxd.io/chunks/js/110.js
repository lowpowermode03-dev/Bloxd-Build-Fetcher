export const id = 110;
export const ids = [110];
export const modules = {
  42990: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => aZ
    });
    const aZ = 3,
      sZ = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42994: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ,
      f: () => sZ
    });
    let aZ = () => null;

    function sZ(ZZ) {
      aZ = ZZ
    }

    function GZ(ZZ, fZ) {
      return aZ(ZZ, fZ)
    }
  },
  8367: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => LZ,
      F: () => eZ,
      J: () => hZ,
      K: () => pZ,
      N: () => yZ,
      P: () => WZ,
      c: () => AZ,
      e: () => nZ,
      f: () => XZ,
      j: () => MZ,
      l: () => zZ,
      n: () => cZ,
      p: () => oZ,
      t: () => JZ,
      x: () => SZ
    });
    var aZ = QZ(8376);
    const sZ = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let GZ = sZ;

    function pZ(ZZ) {
      GZ = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
    }

    function yZ() {
      return GZ
    }
    const rZ = new Set,
      NZ = new Set;
    let gZ = -1;
    const IZ = new Set,
      CZ = new Set;
    let KZ = 0,
      vZ = 0;
    const uZ = new Set,
      qZ = new Set;

    function zZ(ZZ) {
      return rZ.add(ZZ), () => {
        rZ.delete(ZZ)
      }
    }

    function hZ(ZZ, fZ) {
      for (const aZ of rZ) try {
        aZ(ZZ)
      } catch (QZ) {
        fZ(QZ)
      }
    }

    function oZ(ZZ) {
      return NZ.add(ZZ), () => {
        NZ.delete(ZZ)
      }
    }

    function nZ(ZZ, fZ) {
      const QZ = gZ < 0 ? 0 : ZZ - gZ;
      gZ = ZZ;
      for (const sZ of NZ) try {
        sZ(QZ)
      } catch (aZ) {
        fZ(aZ)
      }
    }

    function JZ(ZZ) {
      return IZ.add(ZZ), () => {
        IZ.delete(ZZ)
      }
    }

    function cZ(ZZ) {
      return CZ.add(ZZ), () => {
        CZ.delete(ZZ)
      }
    }
    let bZ = 0;

    function AZ(ZZ) {
      bZ += ZZ
    }

    function WZ() {
      const ZZ = bZ;
      return bZ = 0, ZZ
    }

    function SZ(ZZ) {
      return uZ.add(ZZ), () => {
        uZ.delete(ZZ)
      }
    }

    function LZ(ZZ) {
      return qZ.add(ZZ), () => {
        qZ.delete(ZZ)
      }
    }

    function eZ() {
      KZ = 0, vZ = 0, gZ = -1
    }

    function MZ(ZZ, fZ) {
      if ("paced" === ZZ) return vZ += fZ, null;
      if ("drawn" !== ZZ && "skipped" !== ZZ) return null;
      const QZ = fZ + vZ;
      return vZ = 0, QZ
    }

    function XZ(ZZ, fZ, QZ, sZ) {
      const GZ = (0, aZ.f)(fZ),
        pZ = ZZ > 0 ? performance.now() : 0;
      for (let aZ = 0; aZ < ZZ; aZ++)
        for (const ZZ of uZ) try {
          ZZ()
        } catch (yZ) {
          sZ(yZ)
        }
      if (ZZ > 0 && AZ(performance.now() - pZ), null !== QZ) {
        for (const ZZ of IZ) try {
          ZZ(QZ)
        } catch (yZ) {
          sZ(yZ)
        }
        KZ += QZ
      }
      if ("drawn" === fZ) {
        const ZZ = KZ;
        KZ = 0;
        for (const fZ of CZ) try {
          fZ(ZZ)
        } catch (yZ) {
          sZ(yZ)
        }
      }
      for (const aZ of qZ) try {
        aZ(ZZ, GZ)
      } catch (yZ) {
        sZ(yZ)
      }
    }
  },
  8393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      h: () => GZ,
      j: () => pZ,
      l: () => aZ,
      p: () => yZ
    });
    const aZ = {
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
      sZ = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      GZ = {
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
      pZ = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      yZ = [16]
  },
  8169: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => yZ,
      d: () => pZ,
      e: () => NZ
    });
    var aZ = QZ(4543),
      sZ = QZ(4548);
    const GZ = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function pZ(ZZ) {
      return ZZ instanceof HTMLElement && (!!(ZZ.isContentEditable || ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLSelectElement) || ZZ instanceof HTMLInputElement && !GZ.has(ZZ.type))
    }

    function yZ(ZZ) {
      let fZ = null;
      const QZ = QZ => {
          const sZ = pZ(QZ);
          sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
        },
        sZ = ZZ => {
          QZ(ZZ.target)
        },
        GZ = ZZ => {
          QZ(ZZ.relatedTarget)
        },
        yZ = () => {
          QZ(document.activeElement)
        },
        rZ = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
        document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
      }
    }
    const rZ = new Map;

    function NZ(ZZ, fZ) {
      var QZ;
      let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
      let GZ = 0;
      for (const sZ of rZ.values()) GZ |= sZ;
      return (0, sZ.u)(ZZ, GZ & ZZ)
    }
  },
  10380: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(10310);
    const sZ = "Air",
      GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);