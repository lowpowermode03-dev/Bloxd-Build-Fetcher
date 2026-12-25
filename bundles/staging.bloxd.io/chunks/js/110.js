export const id = 110;
export const ids = [110];
export const modules = {
  42542: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      h: () => kt
    });
    const kt = 3,
      St = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42548: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt,
      f: () => St
    });
    let kt = () => null;

    function St(tt) {
      kt = tt
    }

    function Nt(tt, rt) {
      return kt(tt, rt)
    }
  },
  8079: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Kt,
      E: () => gt,
      G: () => Lt,
      J: () => jt,
      d: () => Ot,
      f: () => Xt,
      g: () => yt,
      h: () => mt,
      l: () => ft,
      n: () => wt,
      o: () => Zt,
      r: () => Qt,
      u: () => Pt,
      y: () => ct,
      z: () => bt
    });
    var kt = Bt(8083);
    const St = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Nt = St;

    function gt(tt) {
      Nt = null !== tt && void 0 !== tt ? tt : St
    }

    function Lt() {
      return Nt
    }
    const Yt = new Set,
      Dt = new Set;
    let dt = -1;
    const xt = new Set,
      nt = new Set;
    let Ut = 0,
      Mt = 0;
    const it = new Set,
      Wt = new Set;

    function ft(tt) {
      return Yt.add(tt), () => {
        Yt.delete(tt)
      }
    }

    function Kt(tt, rt) {
      for (const kt of Yt) try {
        kt(tt)
      } catch (Bt) {
        rt(Bt)
      }
    }

    function Zt(tt) {
      return Dt.add(tt), () => {
        Dt.delete(tt)
      }
    }

    function Xt(tt, rt) {
      const Bt = dt < 0 ? 0 : tt - dt;
      dt = tt;
      for (const St of Dt) try {
        St(Bt)
      } catch (kt) {
        rt(kt)
      }
    }

    function Qt(tt) {
      return xt.add(tt), () => {
        xt.delete(tt)
      }
    }

    function wt(tt) {
      return nt.add(tt), () => {
        nt.delete(tt)
      }
    }
    let ht = 0;

    function Ot(tt) {
      ht += tt
    }

    function jt() {
      const tt = ht;
      return ht = 0, tt
    }

    function Pt(tt) {
      return it.add(tt), () => {
        it.delete(tt)
      }
    }

    function ct(tt) {
      return Wt.add(tt), () => {
        Wt.delete(tt)
      }
    }

    function bt() {
      Ut = 0, Mt = 0, dt = -1
    }

    function mt(tt, rt) {
      if ("paced" === tt) return Mt += rt, null;
      if ("drawn" !== tt && "skipped" !== tt) return null;
      const Bt = rt + Mt;
      return Mt = 0, Bt
    }

    function yt(tt, rt, Bt, St) {
      const Nt = (0, kt.h)(rt),
        gt = tt > 0 ? performance.now() : 0;
      for (let kt = 0; kt < tt; kt++)
        for (const tt of it) try {
          tt()
        } catch (Lt) {
          St(Lt)
        }
      if (tt > 0 && Ot(performance.now() - gt), null !== Bt) {
        for (const tt of xt) try {
          tt(Bt)
        } catch (Lt) {
          St(Lt)
        }
        Ut += Bt
      }
      if ("drawn" === rt) {
        const tt = Ut;
        Ut = 0;
        for (const rt of nt) try {
          rt(tt)
        } catch (Lt) {
          St(Lt)
        }
      }
      for (const kt of Wt) try {
        kt(tt, Nt)
      } catch (Lt) {
        St(Lt)
      }
    }
  },
  8108: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt,
      j: () => gt,
      m: () => kt,
      o: () => Lt
    });
    const kt = {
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
      St = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Nt = {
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
      gt = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      Lt = [16]
  },
  7870: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      d: () => gt,
      g: () => Dt
    });
    var kt = Bt(4381),
      St = Bt(4383);
    const Nt = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function gt(tt) {
      return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !Nt.has(tt.type))
    }

    function Lt(tt) {
      let rt = null;
      const Bt = Bt => {
          const St = gt(Bt);
          St !== rt && (rt = St, tt(kt.g.UiCapture, kt.r.Keyboard, 0, 0, St ? kt.r.Keyboard : 0))
        },
        St = tt => {
          Bt(tt.target)
        },
        Nt = tt => {
          Bt(tt.relatedTarget)
        },
        Lt = () => {
          Bt(document.activeElement)
        },
        Yt = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", St, Yt), document.addEventListener("focusout", Nt, Yt), document.addEventListener("keydown", Lt, Yt), Bt(document.activeElement), () => {
        document.removeEventListener("focusin", St, Yt), document.removeEventListener("focusout", Nt, Yt), document.removeEventListener("keydown", Lt, Yt)
      }
    }
    const Yt = new Map;

    function Dt(tt, rt) {
      var Bt;
      let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Yt.set(kt, (null !== (Bt = Yt.get(kt)) && void 0 !== Bt ? Bt : 0) & ~tt | rt & tt);
      let Nt = 0;
      for (const St of Yt.values()) Nt |= St;
      return (0, St.x)(tt, Nt & tt)
    }
  },
  10115: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      e: () => Nt
    });
    var kt = Bt(10033);
    const St = "Air",
      Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);