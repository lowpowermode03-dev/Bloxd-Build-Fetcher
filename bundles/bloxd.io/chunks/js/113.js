export const id = 113;
export const ids = [113];
export const modules = {
  43204: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      f: () => IC
    });
    const IC = 3,
      wC = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  43206: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => wC
    });
    let IC = () => null;

    function wC(CC) {
      IC = CC
    }

    function cC(CC, FC) {
      return IC(CC, FC)
    }
  },
  8695: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => OC,
      D: () => bC,
      F: () => fC,
      H: () => gC,
      J: () => yC,
      N: () => HC,
      c: () => aC,
      g: () => SC,
      h: () => ZC,
      l: () => xC,
      m: () => JC,
      o: () => WC,
      q: () => UC,
      t: () => PC,
      w: () => RC
    });
    var IC = zC(8702);
    const wC = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let cC = wC;

    function gC(CC) {
      cC = null !== CC && void 0 !== CC ? CC : wC
    }

    function yC() {
      return cC
    }
    const kC = new Set,
      GC = new Set;
    let vC = -1;
    const pC = new Set,
      nC = new Set;
    let MC = 0,
      NC = 0;
    const iC = new Set,
      tC = new Set;

    function JC(CC) {
      return kC.add(CC), () => {
        kC.delete(CC)
      }
    }

    function fC(CC, FC) {
      for (const IC of kC) try {
        IC(CC)
      } catch (zC) {
        FC(zC)
      }
    }

    function UC(CC) {
      return GC.add(CC), () => {
        GC.delete(CC)
      }
    }

    function SC(CC, FC) {
      const zC = vC < 0 ? 0 : CC - vC;
      vC = CC;
      for (const wC of GC) try {
        wC(zC)
      } catch (IC) {
        FC(IC)
      }
    }

    function PC(CC) {
      return pC.add(CC), () => {
        pC.delete(CC)
      }
    }

    function WC(CC) {
      return nC.add(CC), () => {
        nC.delete(CC)
      }
    }
    let VC = 0;

    function aC(CC) {
      VC += CC
    }

    function HC() {
      const CC = VC;
      return VC = 0, CC
    }

    function RC(CC) {
      return iC.add(CC), () => {
        iC.delete(CC)
      }
    }

    function OC(CC) {
      return tC.add(CC), () => {
        tC.delete(CC)
      }
    }

    function bC() {
      MC = 0, NC = 0, vC = -1
    }

    function xC(CC, FC) {
      if ("paced" === CC) return NC += FC, null;
      if ("drawn" !== CC && "skipped" !== CC) return null;
      const zC = FC + NC;
      return NC = 0, zC
    }

    function ZC(CC, FC, zC, wC) {
      const cC = (0, IC.e)(FC),
        gC = CC > 0 ? performance.now() : 0;
      for (let IC = 0; IC < CC; IC++)
        for (const CC of iC) try {
          CC()
        } catch (yC) {
          wC(yC)
        }
      if (CC > 0 && aC(performance.now() - gC), null !== zC) {
        for (const CC of pC) try {
          CC(zC)
        } catch (yC) {
          wC(yC)
        }
        MC += zC
      }
      if ("drawn" === FC) {
        const CC = MC;
        MC = 0;
        for (const FC of nC) try {
          FC(CC)
        } catch (yC) {
          wC(yC)
        }
      }
      for (const IC of tC) try {
        IC(CC, cC)
      } catch (yC) {
        wC(yC)
      }
    }
  },
  8724: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      d: () => cC,
      g: () => gC,
      k: () => IC,
      m: () => yC
    });
    const IC = {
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
      wC = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      cC = {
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
      gC = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      yC = [16]
  },
  8506: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC,
      e: () => gC,
      g: () => GC
    });
    var IC = zC(5071),
      wC = zC(5074);
    const cC = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function gC(CC) {
      return CC instanceof HTMLElement && (!!(CC.isContentEditable || CC instanceof HTMLTextAreaElement || CC instanceof HTMLSelectElement) || CC instanceof HTMLInputElement && !cC.has(CC.type))
    }

    function yC(CC) {
      let FC = null;
      const zC = zC => {
          const wC = gC(zC);
          wC !== FC && (FC = wC, CC(IC.m.UiCapture, IC.z.Keyboard, 0, 0, wC ? IC.z.Keyboard : 0))
        },
        wC = CC => {
          zC(CC.target)
        },
        cC = CC => {
          zC(CC.relatedTarget)
        },
        yC = () => {
          zC(document.activeElement)
        },
        kC = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", wC, kC), document.addEventListener("focusout", cC, kC), document.addEventListener("keydown", yC, kC), zC(document.activeElement), () => {
        document.removeEventListener("focusin", wC, kC), document.removeEventListener("focusout", cC, kC), document.removeEventListener("keydown", yC, kC)
      }
    }
    const kC = new Map;

    function GC(CC, FC) {
      var zC;
      let IC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      kC.set(IC, (null !== (zC = kC.get(IC)) && void 0 !== zC ? zC : 0) & ~CC | FC & CC);
      let cC = 0;
      for (const wC of kC.values()) cC |= wC;
      return (0, wC.x)(CC, cC & CC)
    }
  },
  10830: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      f: () => cC
    });
    var IC = zC(10723);
    const wC = "Air",
      cC = new IC.f(wC, 0, "", (0, IC.s)(""))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);