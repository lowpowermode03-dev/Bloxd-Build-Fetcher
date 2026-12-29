export const id = 111;
export const ids = [111];
export const modules = {
  42923: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      i: () => xh
    });
    const xh = 3,
      Vh = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42925: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      d: () => Vh
    });
    let xh = () => null;

    function Vh(hh) {
      xh = hh
    }

    function kh(hh, bh) {
      return xh(hh, bh)
    }
  },
  8378: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => vh,
      C: () => Qh,
      d: () => Yh,
      g: () => wh,
      h: () => Jh,
      i: () => Ih,
      l: () => Xh,
      n: () => Ch,
      o: () => mh,
      p: () => lh,
      r: () => Lh,
      u: () => ph,
      v: () => dh,
      y: () => Kh,
      z: () => Oh
    });
    var xh = Bh(8387);
    const Vh = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let kh = Vh;

    function Oh(hh) {
      kh = null !== hh && void 0 !== hh ? hh : Vh
    }

    function vh() {
      return kh
    }
    const Zh = new Set,
      Rh = new Set;
    let nh = -1;
    const oh = new Set,
      Wh = new Set;
    let Th = 0,
      Hh = 0;
    const th = new Set,
      fh = new Set;

    function Xh(hh) {
      return Zh.add(hh), () => {
        Zh.delete(hh)
      }
    }

    function Kh(hh, bh) {
      for (const xh of Zh) try {
        xh(hh)
      } catch (Bh) {
        bh(Bh)
      }
    }

    function mh(hh) {
      return Rh.add(hh), () => {
        Rh.delete(hh)
      }
    }

    function wh(hh, bh) {
      const Bh = nh < 0 ? 0 : hh - nh;
      nh = hh;
      for (const Vh of Rh) try {
        Vh(Bh)
      } catch (xh) {
        bh(xh)
      }
    }

    function lh(hh) {
      return oh.add(hh), () => {
        oh.delete(hh)
      }
    }

    function Ch(hh) {
      return Wh.add(hh), () => {
        Wh.delete(hh)
      }
    }
    let ih = 0;

    function Yh(hh) {
      ih += hh
    }

    function Qh() {
      const hh = ih;
      return ih = 0, hh
    }

    function Lh(hh) {
      return th.add(hh), () => {
        th.delete(hh)
      }
    }

    function ph(hh) {
      return fh.add(hh), () => {
        fh.delete(hh)
      }
    }

    function dh() {
      Th = 0, Hh = 0, nh = -1
    }

    function Ih(hh, bh) {
      if ("paced" === hh) return Hh += bh, null;
      if ("drawn" !== hh && "skipped" !== hh) return null;
      const Bh = bh + Hh;
      return Hh = 0, Bh
    }

    function Jh(hh, bh, Bh, Vh) {
      const kh = (0, xh.k)(bh),
        Oh = hh > 0 ? performance.now() : 0;
      for (let xh = 0; xh < hh; xh++)
        for (const hh of th) try {
          hh()
        } catch (vh) {
          Vh(vh)
        }
      if (hh > 0 && Yh(performance.now() - Oh), null !== Bh) {
        for (const hh of oh) try {
          hh(Bh)
        } catch (vh) {
          Vh(vh)
        }
        Th += Bh
      }
      if ("drawn" === bh) {
        const hh = Th;
        Th = 0;
        for (const bh of Wh) try {
          bh(hh)
        } catch (vh) {
          Vh(vh)
        }
      }
      for (const xh of fh) try {
        xh(hh, kh)
      } catch (vh) {
        Vh(vh)
      }
    }
  },
  8408: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      e: () => kh,
      h: () => Oh,
      k: () => xh,
      m: () => vh
    });
    const xh = {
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
      Vh = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      kh = {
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
      Oh = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      vh = [16]
  },
  8185: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => Rh
    });
    var xh = Bh(4835),
      Vh = Bh(4843);
    const kh = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function Oh(hh) {
      return hh instanceof HTMLElement && (!!(hh.isContentEditable || hh instanceof HTMLTextAreaElement || hh instanceof HTMLSelectElement) || hh instanceof HTMLInputElement && !kh.has(hh.type))
    }

    function vh(hh) {
      let bh = null;
      const Bh = Bh => {
          const Vh = Oh(Bh);
          Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
        },
        Vh = hh => {
          Bh(hh.target)
        },
        kh = hh => {
          Bh(hh.relatedTarget)
        },
        vh = () => {
          Bh(document.activeElement)
        },
        Zh = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Vh, Zh), document.addEventListener("focusout", kh, Zh), document.addEventListener("keydown", vh, Zh), Bh(document.activeElement), () => {
        document.removeEventListener("focusin", Vh, Zh), document.removeEventListener("focusout", kh, Zh), document.removeEventListener("keydown", vh, Zh)
      }
    }
    const Zh = new Map;

    function Rh(hh, bh) {
      var Bh;
      let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
      let kh = 0;
      for (const Vh of Zh.values()) kh |= Vh;
      return (0, Vh.E)(hh, kh & hh)
    }
  },
  10422: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh
    });
    var xh = Bh(10324);
    const Vh = "Air",
      kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);