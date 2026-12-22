export const id = 109;
export const ids = [109];
export const modules = {
  42455: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => Qk
    });
    const Qk = 3,
      hk = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42463: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ck,
      d: () => hk
    });
    let Qk = () => null;

    function hk(kk) {
      Qk = kk
    }

    function ck(kk, mk) {
      return Qk(kk, mk)
    }
  },
  7773: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Tk,
      F: () => vk,
      I: () => lk,
      L: () => xk,
      O: () => Hk,
      Q: () => ik,
      d: () => Lk,
      e: () => qk,
      f: () => uk,
      j: () => Sk,
      n: () => gk,
      r: () => Rk,
      s: () => pk,
      u: () => Ck,
      x: () => Ik
    });
    var Qk = Gk(7777);
    const hk = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let ck = hk;

    function xk(kk) {
      ck = null !== kk && void 0 !== kk ? kk : hk
    }

    function Hk() {
      return ck
    }
    const Jk = new Set,
      dk = new Set;
    let Zk = -1;
    const jk = new Set,
      Mk = new Set;
    let nk = 0,
      ek = 0;
    const Xk = new Set,
      Uk = new Set;

    function gk(kk) {
      return Jk.add(kk), () => {
        Jk.delete(kk)
      }
    }

    function lk(kk, mk) {
      for (const Qk of Jk) try {
        Qk(kk)
      } catch (Gk) {
        mk(Gk)
      }
    }

    function pk(kk) {
      return dk.add(kk), () => {
        dk.delete(kk)
      }
    }

    function qk(kk, mk) {
      const Gk = Zk < 0 ? 0 : kk - Zk;
      Zk = kk;
      for (const hk of dk) try {
        hk(Gk)
      } catch (Qk) {
        mk(Qk)
      }
    }

    function Ck(kk) {
      return jk.add(kk), () => {
        jk.delete(kk)
      }
    }

    function Rk(kk) {
      return Mk.add(kk), () => {
        Mk.delete(kk)
      }
    }
    let Pk = 0;

    function Lk(kk) {
      Pk += kk
    }

    function ik() {
      const kk = Pk;
      return Pk = 0, kk
    }

    function Ik(kk) {
      return Xk.add(kk), () => {
        Xk.delete(kk)
      }
    }

    function Tk(kk) {
      return Uk.add(kk), () => {
        Uk.delete(kk)
      }
    }

    function vk() {
      nk = 0, ek = 0, Zk = -1
    }

    function Sk(kk, mk) {
      if ("paced" === kk) return ek += mk, null;
      if ("drawn" !== kk && "skipped" !== kk) return null;
      const Gk = mk + ek;
      return ek = 0, Gk
    }

    function uk(kk, mk, Gk, hk) {
      const ck = (0, Qk.k)(mk),
        xk = kk > 0 ? performance.now() : 0;
      for (let Qk = 0; Qk < kk; Qk++)
        for (const kk of Xk) try {
          kk()
        } catch (Hk) {
          hk(Hk)
        }
      if (kk > 0 && Lk(performance.now() - xk), null !== Gk) {
        for (const kk of jk) try {
          kk(Gk)
        } catch (Hk) {
          hk(Hk)
        }
        nk += Gk
      }
      if ("drawn" === mk) {
        const kk = nk;
        nk = 0;
        for (const mk of Mk) try {
          mk(kk)
        } catch (Hk) {
          hk(Hk)
        }
      }
      for (const Qk of Uk) try {
        Qk(kk, ck)
      } catch (Hk) {
        hk(Hk)
      }
    }
  },
  7801: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk,
      f: () => ck,
      h: () => xk,
      i: () => Qk,
      m: () => Hk
    });
    const Qk = {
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
      hk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      ck = {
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
      xk = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Hk = [16]
  },
  7637: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      f: () => xk,
      j: () => dk
    });
    var Qk = Gk(4210),
      hk = Gk(4216);
    const ck = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function xk(kk) {
      return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !ck.has(kk.type))
    }

    function Hk(kk) {
      let mk = null;
      const Gk = Gk => {
          const hk = xk(Gk);
          hk !== mk && (mk = hk, kk(Qk.j.UiCapture, Qk.z.Keyboard, 0, 0, hk ? Qk.z.Keyboard : 0))
        },
        hk = kk => {
          Gk(kk.target)
        },
        ck = kk => {
          Gk(kk.relatedTarget)
        },
        Hk = () => {
          Gk(document.activeElement)
        },
        Jk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", hk, Jk), document.addEventListener("focusout", ck, Jk), document.addEventListener("keydown", Hk, Jk), Gk(document.activeElement), () => {
        document.removeEventListener("focusin", hk, Jk), document.removeEventListener("focusout", ck, Jk), document.removeEventListener("keydown", Hk, Jk)
      }
    }
    const Jk = new Map;

    function dk(kk, mk) {
      var Gk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Jk.set(Qk, (null !== (Gk = Jk.get(Qk)) && void 0 !== Gk ? Gk : 0) & ~kk | mk & kk);
      let ck = 0;
      for (const hk of Jk.values()) ck |= hk;
      return (0, hk.n)(kk, ck & kk)
    }
  },
  9886: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck
    });
    var Qk = Gk(9799);
    const hk = "Air",
      ck = Object.freeze(new Qk.d(hk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);