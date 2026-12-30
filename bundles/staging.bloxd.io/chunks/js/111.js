export const id = 111;
export const ids = [111];
export const modules = {
  42973: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Kw,
      f: () => sw
    });
    const sw = 3,
      Kw = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42978: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      f: () => Kw
    });
    let sw = () => null;

    function Kw(ww) {
      sw = ww
    }

    function ow(ww, dw) {
      return sw(ww, dw)
    }
  },
  8507: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => pw,
      F: () => Tw,
      I: () => nw,
      L: () => vw,
      P: () => Ow,
      R: () => fw,
      e: () => Ew,
      h: () => Iw,
      i: () => iw,
      j: () => Uw,
      n: () => Mw,
      r: () => Pw,
      s: () => Vw,
      v: () => Nw,
      z: () => Jw
    });
    var sw = xw(8516);
    const Kw = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ow = Kw;

    function vw(ww) {
      ow = null !== ww && void 0 !== ww ? ww : Kw
    }

    function Ow() {
      return ow
    }
    const Ww = new Set,
      Sw = new Set;
    let Cw = -1;
    const Hw = new Set,
      bw = new Set;
    let mw = 0,
      Dw = 0;
    const Yw = new Set,
      tw = new Set;

    function Mw(ww) {
      return Ww.add(ww), () => {
        Ww.delete(ww)
      }
    }

    function nw(ww, dw) {
      for (const sw of Ww) try {
        sw(ww)
      } catch (xw) {
        dw(xw)
      }
    }

    function Vw(ww) {
      return Sw.add(ww), () => {
        Sw.delete(ww)
      }
    }

    function Iw(ww, dw) {
      const xw = Cw < 0 ? 0 : ww - Cw;
      Cw = ww;
      for (const Kw of Sw) try {
        Kw(xw)
      } catch (sw) {
        dw(sw)
      }
    }

    function Nw(ww) {
      return Hw.add(ww), () => {
        Hw.delete(ww)
      }
    }

    function Pw(ww) {
      return bw.add(ww), () => {
        bw.delete(ww)
      }
    }
    let yw = 0;

    function Ew(ww) {
      yw += ww
    }

    function fw() {
      const ww = yw;
      return yw = 0, ww
    }

    function Jw(ww) {
      return Yw.add(ww), () => {
        Yw.delete(ww)
      }
    }

    function pw(ww) {
      return tw.add(ww), () => {
        tw.delete(ww)
      }
    }

    function Tw() {
      mw = 0, Dw = 0, Cw = -1
    }

    function Uw(ww, dw) {
      if ("paced" === ww) return Dw += dw, null;
      if ("drawn" !== ww && "skipped" !== ww) return null;
      const xw = dw + Dw;
      return Dw = 0, xw
    }

    function iw(ww, dw, xw, Kw) {
      const ow = (0, sw.i)(dw),
        vw = ww > 0 ? performance.now() : 0;
      for (let sw = 0; sw < ww; sw++)
        for (const ww of Yw) try {
          ww()
        } catch (Ow) {
          Kw(Ow)
        }
      if (ww > 0 && Ew(performance.now() - vw), null !== xw) {
        for (const ww of Hw) try {
          ww(xw)
        } catch (Ow) {
          Kw(Ow)
        }
        mw += xw
      }
      if ("drawn" === dw) {
        const ww = mw;
        mw = 0;
        for (const dw of bw) try {
          dw(ww)
        } catch (Ow) {
          Kw(Ow)
        }
      }
      for (const sw of tw) try {
        sw(ww, ow)
      } catch (Ow) {
        Kw(Ow)
      }
    }
  },
  8535: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      g: () => ow,
      h: () => vw,
      l: () => sw,
      m: () => Ow
    });
    const sw = {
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
      Kw = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ow = {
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
      vw = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Ow = [16]
  },
  8301: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      f: () => vw,
      j: () => Sw
    });
    var sw = xw(4964),
      Kw = xw(4968);
    const ow = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function vw(ww) {
      return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !ow.has(ww.type))
    }

    function Ow(ww) {
      let dw = null;
      const xw = xw => {
          const Kw = vw(xw);
          Kw !== dw && (dw = Kw, ww(sw.i.UiCapture, sw.v.Keyboard, 0, 0, Kw ? sw.v.Keyboard : 0))
        },
        Kw = ww => {
          xw(ww.target)
        },
        ow = ww => {
          xw(ww.relatedTarget)
        },
        Ow = () => {
          xw(document.activeElement)
        },
        Ww = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Kw, Ww), document.addEventListener("focusout", ow, Ww), document.addEventListener("keydown", Ow, Ww), xw(document.activeElement), () => {
        document.removeEventListener("focusin", Kw, Ww), document.removeEventListener("focusout", ow, Ww), document.removeEventListener("keydown", Ow, Ww)
      }
    }
    const Ww = new Map;

    function Sw(ww, dw) {
      var xw;
      let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Ww.set(sw, (null !== (xw = Ww.get(sw)) && void 0 !== xw ? xw : 0) & ~ww | dw & ww);
      let ow = 0;
      for (const Kw of Ww.values()) ow |= Kw;
      return (0, Kw.x)(ww, ow & ww)
    }
  },
  10508: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    var sw = xw(10431);
    const Kw = "Air",
      ow = new sw.g(Kw, 0, "", (0, sw.q)(""))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);