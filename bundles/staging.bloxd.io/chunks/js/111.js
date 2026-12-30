export const id = 111;
export const ids = [111];
export const modules = {
  43242: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => dm
    });
    const dm = 3,
      xm = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  43245: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am,
      d: () => xm
    });
    let dm = () => null;

    function xm(mm) {
      dm = mm
    }

    function Am(mm, Hm) {
      return dm(mm, Hm)
    }
  },
  8555: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => tm,
      E: () => jm,
      H: () => Nm,
      I: () => Dm,
      K: () => Bm,
      O: () => cm,
      c: () => qm,
      e: () => pm,
      g: () => Cm,
      k: () => Zm,
      o: () => Im,
      p: () => Km,
      t: () => sm,
      v: () => Mm,
      z: () => Xm
    });
    var dm = Um(8564);
    const xm = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Am = xm;

    function Dm(mm) {
      Am = null !== mm && void 0 !== mm ? mm : xm
    }

    function Bm() {
      return Am
    }
    const Pm = new Set,
      Lm = new Set;
    let Fm = -1;
    const hm = new Set,
      bm = new Set;
    let am = 0,
      km = 0;
    const Rm = new Set,
      lm = new Set;

    function Im(mm) {
      return Pm.add(mm), () => {
        Pm.delete(mm)
      }
    }

    function Nm(mm, Hm) {
      for (const dm of Pm) try {
        dm(mm)
      } catch (Um) {
        Hm(Um)
      }
    }

    function sm(mm) {
      return Lm.add(mm), () => {
        Lm.delete(mm)
      }
    }

    function pm(mm, Hm) {
      const Um = Fm < 0 ? 0 : mm - Fm;
      Fm = mm;
      for (const xm of Lm) try {
        xm(Um)
      } catch (dm) {
        Hm(dm)
      }
    }

    function Mm(mm) {
      return hm.add(mm), () => {
        hm.delete(mm)
      }
    }

    function Km(mm) {
      return bm.add(mm), () => {
        bm.delete(mm)
      }
    }
    let Qm = 0;

    function qm(mm) {
      Qm += mm
    }

    function cm() {
      const mm = Qm;
      return Qm = 0, mm
    }

    function Xm(mm) {
      return Rm.add(mm), () => {
        Rm.delete(mm)
      }
    }

    function tm(mm) {
      return lm.add(mm), () => {
        lm.delete(mm)
      }
    }

    function jm() {
      am = 0, km = 0, Fm = -1
    }

    function Zm(mm, Hm) {
      if ("paced" === mm) return km += Hm, null;
      if ("drawn" !== mm && "skipped" !== mm) return null;
      const Um = Hm + km;
      return km = 0, Um
    }

    function Cm(mm, Hm, Um, xm) {
      const Am = (0, dm.i)(Hm),
        Dm = mm > 0 ? performance.now() : 0;
      for (let dm = 0; dm < mm; dm++)
        for (const mm of Rm) try {
          mm()
        } catch (Bm) {
          xm(Bm)
        }
      if (mm > 0 && qm(performance.now() - Dm), null !== Um) {
        for (const mm of hm) try {
          mm(Um)
        } catch (Bm) {
          xm(Bm)
        }
        am += Um
      }
      if ("drawn" === Hm) {
        const mm = am;
        am = 0;
        for (const Hm of bm) try {
          Hm(mm)
        } catch (Bm) {
          xm(Bm)
        }
      }
      for (const dm of lm) try {
        dm(mm, Am)
      } catch (Bm) {
        xm(Bm)
      }
    }
  },
  8588: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm,
      g: () => Am,
      j: () => Dm,
      k: () => dm,
      l: () => Bm
    });
    const dm = {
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
      xm = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Am = {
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
      Dm = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Bm = [16]
  },
  8343: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      i: () => Dm,
      j: () => Lm
    });
    var dm = Um(4938),
      xm = Um(4943);
    const Am = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Dm(mm) {
      return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Am.has(mm.type))
    }

    function Bm(mm) {
      let Hm = null;
      const Um = Um => {
          const xm = Dm(Um);
          xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
        },
        xm = mm => {
          Um(mm.target)
        },
        Am = mm => {
          Um(mm.relatedTarget)
        },
        Bm = () => {
          Um(document.activeElement)
        },
        Pm = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", xm, Pm), document.addEventListener("focusout", Am, Pm), document.addEventListener("keydown", Bm, Pm), Um(document.activeElement), () => {
        document.removeEventListener("focusin", xm, Pm), document.removeEventListener("focusout", Am, Pm), document.removeEventListener("keydown", Bm, Pm)
      }
    }
    const Pm = new Map;

    function Lm(mm, Hm) {
      var Um;
      let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
      let Am = 0;
      for (const xm of Pm.values()) Am |= xm;
      return (0, xm.r)(mm, Am & mm)
    }
  },
  10594: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      e: () => Am
    });
    var dm = Um(10508);
    const xm = "Air",
      Am = new dm.h(xm, 0, "", (0, dm.t)(""))
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);