export const id = 110;
export const ids = [110];
export const modules = {
  42439: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      d: () => ei
    });
    const ei = 3,
      Ri = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42444: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Wi,
      g: () => Ri
    });
    let ei = () => null;

    function Ri(ii) {
      ei = ii
    }

    function Wi(ii, ui) {
      return ei(ii, ui)
    }
  },
  8104: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => ri,
      C: () => ki,
      F: () => ji,
      J: () => Yi,
      L: () => mi,
      N: () => li,
      R: () => gi,
      e: () => qi,
      h: () => si,
      j: () => Vi,
      n: () => ni,
      r: () => zi,
      t: () => ti,
      v: () => di,
      w: () => Oi
    });
    var ei = Ui(8113);
    const Ri = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let Wi = Ri;

    function mi(ii) {
      Wi = null !== ii && void 0 !== ii ? ii : Ri
    }

    function li() {
      return Wi
    }
    const Gi = new Set,
      Ii = new Set;
    let vi = -1;
    const Si = new Set,
      Pi = new Set;
    let Di = 0,
      Zi = 0;
    const Xi = new Set,
      Qi = new Set;

    function zi(ii) {
      return Gi.add(ii), () => {
        Gi.delete(ii)
      }
    }

    function Yi(ii, ui) {
      for (const ei of Gi) try {
        ei(ii)
      } catch (Ui) {
        ui(Ui)
      }
    }

    function di(ii) {
      return Ii.add(ii), () => {
        Ii.delete(ii)
      }
    }

    function si(ii, ui) {
      const Ui = vi < 0 ? 0 : ii - vi;
      vi = ii;
      for (const Ri of Ii) try {
        Ri(Ui)
      } catch (ei) {
        ui(ei)
      }
    }

    function Oi(ii) {
      return Si.add(ii), () => {
        Si.delete(ii)
      }
    }

    function ti(ii) {
      return Pi.add(ii), () => {
        Pi.delete(ii)
      }
    }
    let Ti = 0;

    function qi(ii) {
      Ti += ii
    }

    function gi() {
      const ii = Ti;
      return Ti = 0, ii
    }

    function ri(ii) {
      return Xi.add(ii), () => {
        Xi.delete(ii)
      }
    }

    function ki(ii) {
      return Qi.add(ii), () => {
        Qi.delete(ii)
      }
    }

    function ji() {
      Di = 0, Zi = 0, vi = -1
    }

    function ni(ii, ui) {
      if ("paced" === ii) return Zi += ui, null;
      if ("drawn" !== ii && "skipped" !== ii) return null;
      const Ui = ui + Zi;
      return Zi = 0, Ui
    }

    function Vi(ii, ui, Ui, Ri) {
      const Wi = (0, ei.k)(ui),
        mi = ii > 0 ? performance.now() : 0;
      for (let ei = 0; ei < ii; ei++)
        for (const ii of Xi) try {
          ii()
        } catch (li) {
          Ri(li)
        }
      if (ii > 0 && qi(performance.now() - mi), null !== Ui) {
        for (const ii of Si) try {
          ii(Ui)
        } catch (li) {
          Ri(li)
        }
        Di += Ui
      }
      if ("drawn" === ui) {
        const ii = Di;
        Di = 0;
        for (const ui of Pi) try {
          ui(ii)
        } catch (li) {
          Ri(li)
        }
      }
      for (const ei of Qi) try {
        ei(ii, Wi)
      } catch (li) {
        Ri(li)
      }
    }
  },
  8140: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => Wi,
      g: () => mi,
      i: () => ei,
      l: () => li
    });
    const ei = {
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
      Ri = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      Wi = {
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
      mi = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      li = [16]
  },
  7912: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      c: () => mi,
      g: () => Ii
    });
    var ei = Ui(4500),
      Ri = Ui(4506);
    const Wi = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function mi(ii) {
      return ii instanceof HTMLElement && (!!(ii.isContentEditable || ii instanceof HTMLTextAreaElement || ii instanceof HTMLSelectElement) || ii instanceof HTMLInputElement && !Wi.has(ii.type))
    }

    function li(ii) {
      let ui = null;
      const Ui = Ui => {
          const Ri = mi(Ui);
          Ri !== ui && (ui = Ri, ii(ei.g.UiCapture, ei.x.Keyboard, 0, 0, Ri ? ei.x.Keyboard : 0))
        },
        Ri = ii => {
          Ui(ii.target)
        },
        Wi = ii => {
          Ui(ii.relatedTarget)
        },
        li = () => {
          Ui(document.activeElement)
        },
        Gi = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", Ri, Gi), document.addEventListener("focusout", Wi, Gi), document.addEventListener("keydown", li, Gi), Ui(document.activeElement), () => {
        document.removeEventListener("focusin", Ri, Gi), document.removeEventListener("focusout", Wi, Gi), document.removeEventListener("keydown", li, Gi)
      }
    }
    const Gi = new Map;

    function Ii(ii, ui) {
      var Ui;
      let ei = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      Gi.set(ei, (null !== (Ui = Gi.get(ei)) && void 0 !== Ui ? Ui : 0) & ~ii | ui & ii);
      let Wi = 0;
      for (const Ri of Gi.values()) Wi |= Ri;
      return (0, Ri.w)(ii, Wi & ii)
    }
  },
  10132: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      h: () => Wi
    });
    var ei = Ui(10042);
    const Ri = "Air",
      Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);