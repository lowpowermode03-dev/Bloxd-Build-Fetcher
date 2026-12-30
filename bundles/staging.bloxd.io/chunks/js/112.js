export const id = 112;
export const ids = [112];
export const modules = {
  43216: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      g: () => cD
    });
    const cD = 3,
      mD = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  43220: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD,
      d: () => mD
    });
    let cD = () => null;

    function mD(DD) {
      cD = DD
    }

    function kD(DD, ED) {
      return cD(DD, ED)
    }
  },
  8559: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => GD,
      E: () => tD,
      F: () => KD,
      G: () => eD,
      H: () => TD,
      I: () => vD,
      K: () => ND,
      c: () => PD,
      e: () => WD,
      h: () => QD,
      l: () => HD,
      n: () => VD,
      q: () => MD,
      s: () => bD,
      w: () => wD
    });
    var cD = aD(8568);
    const mD = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let kD = mD;

    function TD(DD) {
      kD = null !== DD && void 0 !== DD ? DD : mD
    }

    function vD() {
      return kD
    }
    const nD = new Set,
      sD = new Set;
    let ID = -1;
    const uD = new Set,
      yD = new Set;
    let SD = 0,
      CD = 0;
    const FD = new Set,
      jD = new Set;

    function VD(DD) {
      return nD.add(DD), () => {
        nD.delete(DD)
      }
    }

    function eD(DD, ED) {
      for (const cD of nD) try {
        cD(DD)
      } catch (aD) {
        ED(aD)
      }
    }

    function bD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }

    function WD(DD, ED) {
      const aD = ID < 0 ? 0 : DD - ID;
      ID = DD;
      for (const mD of sD) try {
        mD(aD)
      } catch (cD) {
        ED(cD)
      }
    }

    function wD(DD) {
      return uD.add(DD), () => {
        uD.delete(DD)
      }
    }

    function MD(DD) {
      return yD.add(DD), () => {
        yD.delete(DD)
      }
    }
    let AD = 0;

    function PD(DD) {
      AD += DD
    }

    function ND() {
      const DD = AD;
      return AD = 0, DD
    }

    function GD(DD) {
      return FD.add(DD), () => {
        FD.delete(DD)
      }
    }

    function tD(DD) {
      return jD.add(DD), () => {
        jD.delete(DD)
      }
    }

    function KD() {
      SD = 0, CD = 0, ID = -1
    }

    function HD(DD, ED) {
      if ("paced" === DD) return CD += ED, null;
      if ("drawn" !== DD && "skipped" !== DD) return null;
      const aD = ED + CD;
      return CD = 0, aD
    }

    function QD(DD, ED, aD, mD) {
      const kD = (0, cD.g)(ED),
        TD = DD > 0 ? performance.now() : 0;
      for (let cD = 0; cD < DD; cD++)
        for (const DD of FD) try {
          DD()
        } catch (vD) {
          mD(vD)
        }
      if (DD > 0 && PD(performance.now() - TD), null !== aD) {
        for (const DD of uD) try {
          DD(aD)
        } catch (vD) {
          mD(vD)
        }
        SD += aD
      }
      if ("drawn" === ED) {
        const DD = SD;
        SD = 0;
        for (const ED of yD) try {
          ED(DD)
        } catch (vD) {
          mD(vD)
        }
      }
      for (const cD of jD) try {
        cD(DD, kD)
      } catch (vD) {
        mD(vD)
      }
    }
  },
  8590: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD,
      f: () => kD,
      i: () => TD,
      j: () => cD,
      k: () => vD
    });
    const cD = {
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
      mD = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      kD = {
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
      TD = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      vD = [16]
  },
  8351: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      h: () => TD,
      l: () => sD
    });
    var cD = aD(4936),
      mD = aD(4945);
    const kD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function TD(DD) {
      return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !kD.has(DD.type))
    }

    function vD(DD) {
      let ED = null;
      const aD = aD => {
          const mD = TD(aD);
          mD !== ED && (ED = mD, DD(cD.g.UiCapture, cD.x.Keyboard, 0, 0, mD ? cD.x.Keyboard : 0))
        },
        mD = DD => {
          aD(DD.target)
        },
        kD = DD => {
          aD(DD.relatedTarget)
        },
        vD = () => {
          aD(document.activeElement)
        },
        nD = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", mD, nD), document.addEventListener("focusout", kD, nD), document.addEventListener("keydown", vD, nD), aD(document.activeElement), () => {
        document.removeEventListener("focusin", mD, nD), document.removeEventListener("focusout", kD, nD), document.removeEventListener("keydown", vD, nD)
      }
    }
    const nD = new Map;

    function sD(DD, ED) {
      var aD;
      let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      nD.set(cD, (null !== (aD = nD.get(cD)) && void 0 !== aD ? aD : 0) & ~DD | ED & DD);
      let kD = 0;
      for (const mD of nD.values()) kD |= mD;
      return (0, mD.A)(DD, kD & DD)
    }
  },
  10632: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      f: () => kD
    });
    var cD = aD(10551);
    const mD = "Air",
      kD = new cD.f(mD, 0, "", (0, cD.k)(""))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);