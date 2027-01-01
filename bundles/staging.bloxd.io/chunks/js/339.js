export const id = 339;
export const ids = [339];
export const modules = {
  44744: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC,
      g: () => wC
    });
    const IC = "The world isn't loaded, so no blocks can be seen.",
      wC = "The world isn't loaded, so nothing in it can be seen."
  },
  44868: (CC, FC, zC) => {
    zC.d(FC, {
      $: () => BC,
      B: () => QC,
      C: () => mC,
      G: () => ZC,
      J: () => KC,
      M: () => qC,
      N: () => TC,
      O: () => hC,
      Q: () => kF,
      T: () => uC,
      X: () => XC,
      db: () => DC,
      e: () => wF,
      eb: () => oC,
      g: () => rC,
      h: () => EC,
      ib: () => IF,
      jb: () => zF,
      k: () => cF,
      nb: () => dC,
      o: () => LC,
      p: () => lC,
      t: () => sC,
      x: () => eC
    });
    var IC = zC(1930),
      wC = zC(1252),
      cC = zC(37),
      gC = zC(1694),
      yC = zC(5071),
      kC = zC(8506),
      GC = zC(8695),
      vC = zC(1059),
      pC = zC(7260);
    let nC, MC = !1,
      NC = !1,
      iC = !1,
      tC = !1;
    const JC = 1300,
      fC = 3e3;
    let UC = 0,
      SC = !1;
    const PC = new pC.d(zF);
    let WC = !1,
      VC = 0;
    const aC = 2;
    let HC = !1,
      RC = !1,
      OC = !1;
    const bC = new Set,
      xC = new Set;

    function ZC() {
      return MC
    }

    function EC() {
      return WC
    }

    function QC() {
      return OC
    }

    function DC() {
      return (0, gC.y)() && !OC
    }

    function uC(CC) {
      let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (CC !== OC) {
        OC = CC;
        for (const CC of [...xC]) CC(OC);
        FC && zF()
      }
    }

    function qC(CC) {
      return xC.add(CC), () => {
        xC.delete(CC)
      }
    }

    function dC() {
      (0, kC.g)(yC.z.Menu, (0, gC.y)() ? 0 : yC.z.Menu)
    }

    function hC() {
      WC = !1, VC = 0, dC(), zF()
    }

    function TC(CC) {
      return bC.add(CC), () => {
        bC.delete(CC)
      }
    }

    function BC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      NC = !1, CC !== MC && (MC = CC, YC(), iC = !MC && HC, MC ? (sC(), WC = !1, VC = 0) : DC() && !HC && (WC = !0), HC = !1, MC && !DC() && yF(), GF(FC), iC && zF())
    }

    function XC(CC) {
      RC = CC
    }

    function mC() {
      return RC
    }

    function LC() {
      SC = !0
    }

    function lC() {
      SC = !1, PC.start()
    }

    function eC() {
      document.fullscreenElement ? (WC = !1, zF()) : SC = !1
    }

    function sC() {
      SC = !1, PC.cancel()
    }

    function jC() {
      return SC || PC.isPending()
    }

    function KC() {
      NC = !1, tC || !0 !== (0, pC.i)() || (tC = !0, nC = setTimeout(AC, JC))
    }

    function YC() {
      tC = !1, clearTimeout(nC), nC = void 0
    }

    function rC() {
      return (!NC || performance.now() - UC > fC) && (NC = (0, GC.J)().lockPointer(), UC = performance.now()), NC
    }

    function AC() {
      nC = void 0, CF() && FF() && rC()
    }
    async function oC() {
      if ((0, pC.h)()) return;
      const CC = performance.now() + fC;
      for (;
        (NC || jC() || void 0 !== nC) && performance.now() < CC;) await (0, wC.d)()
    }

    function CF() {
      return DC() && !MC && !jC() && !RC && !(0, IC.n)()
    }

    function FF() {
      return ((0, vC.f)(navigator.userAgent) ? Boolean(document.fullscreenElement) : iC) || (0, pC.e)()
    }

    function zF() {
      DC() ? CF() && !WC && FF() && rC() : MC && !HC && yF()
    }

    function IF() {
      WC ? (0, pC.h)() ? gF() : VC = aC : zF()
    }

    function wF() {
      VC > 0 && 0 === --VC && gF()
    }

    function cF() {
      VC = 0
    }

    function gF() {
      CF() && !0 === (0, pC.i)() && rC()
    }

    function yF() {
      HC = !0, (0, GC.J)().unlockPointer()
    }

    function kF() {
      NC = !1, iC = !1, YC(), sC(), RC = !1, WC = !1, VC = 0, HC = !1;
      const CC = MC;
      MC = !1, CC && GF(performance.now())
    }

    function GF(CC) {
      for (const FC of [...bC]) FC(MC, CC);
      cC.k.sp("pointerLockUpdate", MC)
    }
  },
  43602: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => pC,
      c: () => iC,
      g: () => JC,
      k: () => fC,
      o: () => vC,
      q: () => NC,
      s: () => tC,
      t: () => nC,
      v: () => GC,
      y: () => MC
    });
    var IC = zC(42280);
    const wC = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let cC = null,
      gC = null,
      yC = null,
      kC = wC;

    function GC(CC) {
      cC = CC
    }

    function vC() {
      return cC
    }

    function pC(CC) {
      gC = CC, kC = null === CC ? wC : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC
    }

    function nC() {
      return gC
    }

    function MC(CC) {
      yC = CC
    }

    function NC() {
      return yC
    }

    function iC() {
      var CC, FC;
      return !0 === (null === (CC = gC) || void 0 === CC || null === (FC = CC.currentViewer) || void 0 === FC ? void 0 : FC.inPlayback)
    }

    function tC() {
      return iC() || kC.busy()
    }

    function JC(CC, FC, zC) {
      let wC = "off";
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.recording) ? wC = "rec" : FC ? wC = "busy" : !0 === (null === CC || void 0 === CC ? void 0 : CC.clipping) && (wC = "clip"), "off" === wC && 0 === zC ? null : {
        recState: wC,
        recorderMiB: Math.round(zC / IC.d)
      }
    }

    function fC() {
      var CC, FC;
      return JC(null !== (CC = null === (FC = gC) || void 0 === FC ? void 0 : FC.recorder.current) && void 0 !== CC ? CC : null, kC.busy(), kC.memoryBytes())
    }
  },
  44737: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC
    });
    var IC = zC(44744),
      wC = zC(43204);

    function cC(CC) {
      return {
        current: () => CC,
        watch: () => () => {}
      }
    }

    function gC() {}
    const yC = Object.freeze([0, 0, 0]),
      kC = {
        states: {
          health: cC({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: cC({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: cC({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: cC({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: cC({}),
          creativeVisibility: cC({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: cC(null),
          heldItemAim: cC({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: cC(!1),
          gliderBoostFuel: cC(0),
          flight: cC({
            canFly: !1,
            flying: !1
          }),
          crafting: cC({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: cC({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: cC({}),
          fullInventory: cC(!1),
          crosshairTarget: cC({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: cC(!0),
          freeCamera: cC({
            allowed: !1,
            movesFly: !1
          }),
          replay: cC(null),
          replayEdits: cC(null),
          replayRecorder: cC(wC.d),
          replayVideoExporting: cC(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: gC,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: gC,
          setInventoryOpen: gC,
          changeIronChestPasskey: gC,
          dragReplayCamera: gC,
          applyTemporaryThirdPerson: gC,
          holdEmoteWheel: gC,
          recordFlyingMiddleText: gC,
          focusCrafting: gC,
          craftRecipe: () => ({
            kk: 0,
            Zg: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: gC,
          setShopOpen: gC,
          buyShopItem: gC,
          saveBedwarsQuickBuy: gC,
          setLobbyPromoShown: gC,
          lobbyManage: gC,
          sendChatMessage: () => !1,
          ignorePlayer: gC,
          reportPlayer: gC,
          reportWorldCodeChat: gC,
          requestDiscordReportKey: gC,
          reportLobbyOrGame: gC,
          playEmote: gC,
          updateMyCosmetic: gC,
          writeOnBoard: gC,
          writeBook: gC,
          writeNameTag: gC,
          setCustomLobbyBlock: gC,
          openIronChest: gC,
          sendCodeCollab: gC,
          clickCodeBlock: gC,
          bindCustomButtonKeys: gC,
          pressCustomButton: gC,
          moveReplayFreecam: gC,
          holdReplayFreecamVertical: gC,
          respawn: gC,
          wakeUp: gC,
          requestLeaderboard: gC,
          completeTask: gC,
          setServerCookie: gC,
          achievementRequest: gC,
          answerUiRequest: gC,
          chooseRewardedAd: gC,
          answerCreatorPurchase: gC,
          setCameraZoom: gC,
          setFreeCameraMovesFly: gC,
          setBlockHighlight: gC,
          setCrosshairInteractPrompt: gC,
          setLookSensitivity: gC,
          replayAction: gC,
          setReplayPlaying: gC,
          seekReplay: gC,
          setReplayCameraMode: gC,
          syncReplayCameraMode: gC,
          setReplayCameraKeyframe: gC,
          moveReplayCameraKeyframe: gC,
          deleteReplayCameraKeyframes: gC,
          setReplayPlaybackMark: gC,
          playReplayFromStart: gC,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: gC,
          exportReplayVideo: gC,
          toggleRecording: gC,
          saveClip: gC,
          setReplayViewerOpen: gC
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => IC.c,
          worldCodeAiGameState: () => IC.g
        },
        lookups: {
          localPos: () => yC,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  44684: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => uC,
      D: () => OC,
      F: () => HC,
      I: () => VC,
      J: () => xC,
      L: () => SC,
      O: () => PC,
      P: () => tC,
      T: () => RC,
      X: () => EC,
      Z: () => NC,
      _: () => dC,
      cb: () => fC,
      d: () => wC,
      eb: () => JC,
      fb: () => UC,
      g: () => DC,
      gb: () => WC,
      j: () => QC,
      m: () => ZC,
      q: () => MC,
      t: () => iC,
      w: () => bC,
      x: () => qC,
      z: () => aC
    });
    var IC = zC(4793);
    const wC = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      CreatorPurchaseAnswer: 99,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function cC(CC, FC) {
      return !ArrayBuffer.isView(CC) || CC instanceof DataView ? Array.isArray(CC) ? CC.map((CC => FC(CC))) : CC : Array.from(CC, (CC => FC(CC)))
    }

    function gC(CC) {
      if ("string" !== typeof CC) return CC;
      for (let FC = 0; FC < CC.length; FC++) {
        const zC = CC.charCodeAt(FC);
        if (zC >= 55296 && zC <= 57343) return kC.decode(yC.encode(CC))
      }
      return CC
    }
    const yC = new TextEncoder,
      kC = new TextDecoder;

    function GC(CC) {
      return CC
    }
    let vC;

    function pC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [gC(CC.policy), gC(CC.Hy)]
    }

    function nC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [cC(CC.Jg, GC), cC(CC.zy, GC)]
    }

    function MC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.ty), gC(FC.Jy)];
      var FC
    }

    function NC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [FC.id, FC.accepted];
      var FC
    }

    function iC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [FC.QF, gC(FC.DF), FC.uF, gC(FC.hF), FC.mF, FC.LF, FC.Lp, gC(FC.lp), gC(FC.ep)];
      var FC
    }

    function tC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [cC(FC.Wy, GC), FC.Vy];
      var FC
    }

    function JC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [cC(FC.py, (CC => gC(CC))), gC(FC.ny), FC.My];
      var FC
    }

    function fC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [cC(FC.yG, GC), gC(FC.kG), gC(FC.GG), FC.vG];
      var FC
    }

    function UC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Pc), gC(FC.Wc)];
      var FC
    }

    function SC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Wk)];
      var FC
    }

    function PC(CC) {
      return gC(CC)
    }

    function WC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Ry), gC(FC.Oy), gC(FC.policy), gC(FC.Hy), cC(FC.xy, (CC => gC(CC)))];
      var FC
    }

    function VC(CC) {
      return pC(CC)
    }

    function aC(CC) {
      return pC(CC)
    }

    function HC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Gk)];
      var FC
    }

    function RC(CC) {
      return CC
    }

    function OC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Tg), gC(FC.Bg)];
      var FC
    }

    function bC(CC) {
      return gC(CC)
    }

    function xC(CC) {
      return nC(CC)
    }

    function ZC(CC) {
      return nC(CC)
    }

    function EC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Og)];
      var FC
    }

    function QC(CC) {
      return (vC ??= (0, IC.f)().map((CC => CC.name)), vC).map((FC => {
        return "string" === typeof(zC = CC[FC]) ? gC(zC) : cC(zC, GC);
        var zC
      }))
    }

    function DC(CC) {
      return gC(CC)
    }

    function uC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.Dy), gC(FC.uy)];
      var FC
    }

    function qC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [gC(FC.By), FC.accepted, FC.Xy];
      var FC
    }

    function dC(CC) {
      return null === (FC = CC) || "object" !== typeof FC ? FC : [FC.og, FC.Cy, FC.Fy];
      var FC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);