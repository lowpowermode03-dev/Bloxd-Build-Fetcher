export const id = 109;
export const ids = [109];
export const modules = {
  42052: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      c: () => uE
    });
    const uE = 3,
      OE = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  42057: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      g: () => OE
    });
    let uE = () => null;

    function OE(EE) {
      uE = EE
    }

    function pE(EE, mE) {
      return uE(EE, mE)
    }
  },
  7832: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => QE,
      C: () => SE,
      D: () => oE,
      G: () => lE,
      H: () => UE,
      K: () => jE,
      d: () => hE,
      g: () => TE,
      h: () => sE,
      k: () => iE,
      n: () => PE,
      r: () => bE,
      s: () => JE,
      v: () => yE,
      x: () => zE
    });
    var uE = XE(7839);
    const OE = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let pE = OE;

    function lE(EE) {
      pE = null !== EE && void 0 !== EE ? EE : OE
    }

    function UE() {
      return pE
    }
    const DE = new Set,
      qE = new Set;
    let CE = -1;
    const IE = new Set,
      cE = new Set;
    let LE = 0,
      ME = 0;
    const eE = new Set,
      AE = new Set;

    function PE(EE) {
      return DE.add(EE), () => {
        DE.delete(EE)
      }
    }

    function oE(EE, mE) {
      for (const uE of DE) try {
        uE(EE)
      } catch (XE) {
        mE(XE)
      }
    }

    function JE(EE) {
      return qE.add(EE), () => {
        qE.delete(EE)
      }
    }

    function TE(EE, mE) {
      const XE = CE < 0 ? 0 : EE - CE;
      CE = EE;
      for (const OE of qE) try {
        OE(XE)
      } catch (uE) {
        mE(uE)
      }
    }

    function yE(EE) {
      return IE.add(EE), () => {
        IE.delete(EE)
      }
    }

    function bE(EE) {
      return cE.add(EE), () => {
        cE.delete(EE)
      }
    }
    let HE = 0;

    function hE(EE) {
      HE += EE
    }

    function jE() {
      const EE = HE;
      return HE = 0, EE
    }

    function zE(EE) {
      return eE.add(EE), () => {
        eE.delete(EE)
      }
    }

    function QE(EE) {
      return AE.add(EE), () => {
        AE.delete(EE)
      }
    }

    function SE() {
      LE = 0, ME = 0, CE = -1
    }

    function iE(EE, mE) {
      if ("paced" === EE) return ME += mE, null;
      if ("drawn" !== EE && "skipped" !== EE) return null;
      const XE = mE + ME;
      return ME = 0, XE
    }

    function sE(EE, mE, XE, OE) {
      const pE = (0, uE.i)(mE),
        lE = EE > 0 ? performance.now() : 0;
      for (let uE = 0; uE < EE; uE++)
        for (const EE of eE) try {
          EE()
        } catch (UE) {
          OE(UE)
        }
      if (EE > 0 && hE(performance.now() - lE), null !== XE) {
        for (const EE of IE) try {
          EE(XE)
        } catch (UE) {
          OE(UE)
        }
        LE += XE
      }
      if ("drawn" === mE) {
        const EE = LE;
        LE = 0;
        for (const mE of cE) try {
          mE(EE)
        } catch (UE) {
          OE(UE)
        }
      }
      for (const uE of AE) try {
        uE(EE, pE)
      } catch (UE) {
        OE(UE)
      }
    }
  },
  7861: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      h: () => pE,
      i: () => lE,
      k: () => uE,
      m: () => UE
    });
    const uE = {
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
      OE = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      pE = {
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
      lE = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      UE = [16]
  },
  7710: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => lE,
      j: () => qE
    });
    var uE = XE(4218),
      OE = XE(4221);
    const pE = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function lE(EE) {
      return EE instanceof HTMLElement && (!!(EE.isContentEditable || EE instanceof HTMLTextAreaElement || EE instanceof HTMLSelectElement) || EE instanceof HTMLInputElement && !pE.has(EE.type))
    }

    function UE(EE) {
      let mE = null;
      const XE = XE => {
          const OE = lE(XE);
          OE !== mE && (mE = OE, EE(uE.i.UiCapture, uE.A.Keyboard, 0, 0, OE ? uE.A.Keyboard : 0))
        },
        OE = EE => {
          XE(EE.target)
        },
        pE = EE => {
          XE(EE.relatedTarget)
        },
        UE = () => {
          XE(document.activeElement)
        },
        DE = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", OE, DE), document.addEventListener("focusout", pE, DE), document.addEventListener("keydown", UE, DE), XE(document.activeElement), () => {
        document.removeEventListener("focusin", OE, DE), document.removeEventListener("focusout", pE, DE), document.removeEventListener("keydown", UE, DE)
      }
    }
    const DE = new Map;

    function qE(EE, mE) {
      var XE;
      let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      DE.set(uE, (null !== (XE = DE.get(uE)) && void 0 !== XE ? XE : 0) & ~EE | mE & EE);
      let pE = 0;
      for (const OE of DE.values()) pE |= OE;
      return (0, OE.r)(EE, pE & EE)
    }
  },
  9813: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => pE
    });
    var uE = XE(9741);
    const OE = "Air",
      pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);