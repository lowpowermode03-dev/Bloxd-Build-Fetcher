export const id = 337;
export const ids = [337];
export const modules = {
  44826: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      f: () => mD
    });
    const cD = "The world isn't loaded, so no blocks can be seen.",
      mD = "The world isn't loaded, so nothing in it can be seen."
  },
  44964: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => aE,
      A: () => pD,
      C: () => RD,
      D: () => LD,
      E: () => oD,
      H: () => nE,
      L: () => JD,
      P: () => iD,
      S: () => xD,
      T: () => BD,
      X: () => dD,
      _: () => cE,
      db: () => XD,
      e: () => mE,
      g: () => ZD,
      i: () => rD,
      k: () => kE,
      m: () => fD,
      o: () => lD,
      r: () => YD,
      t: () => hD,
      u: () => qD,
      w: () => zD,
      x: () => QD
    });
    var cD = aD(1934),
      mD = aD(1178),
      kD = aD(28),
      TD = aD(1645),
      vD = aD(4936),
      nD = aD(8351),
      sD = aD(8559),
      ID = aD(963),
      uD = aD(7159);
    let yD, SD = !1,
      CD = !1,
      FD = !1,
      jD = !1;
    const VD = 1300,
      eD = 3e3;
    let bD = 0,
      WD = !1;
    const wD = new uD.e(aE);
    let MD = !1,
      AD = 0;
    const PD = 2;
    let ND = !1,
      GD = !1,
      tD = !1;
    const KD = new Set,
      HD = new Set;

    function QD() {
      return SD
    }

    function rD() {
      return MD
    }

    function qD() {
      return tD
    }

    function BD() {
      return (0, TD.y)() && !tD
    }

    function JD(DD) {
      let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (DD !== tD) {
        tD = DD;
        for (const DD of [...HD]) DD(tD);
        ED && aE()
      }
    }

    function RD(DD) {
      return HD.add(DD), () => {
        HD.delete(DD)
      }
    }

    function XD() {
      (0, nD.l)(vD.x.Menu, (0, TD.y)() ? 0 : vD.x.Menu)
    }

    function oD() {
      MD = !1, AD = 0, XD(), aE()
    }

    function LD(DD) {
      return KD.add(DD), () => {
        KD.delete(DD)
      }
    }

    function xD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      CD = !1, DD !== SD && (SD = DD, gD(), FD = !SD && ND, SD ? (YD(), MD = !1, AD = 0) : BD() && !ND && (MD = !0), ND = !1, SD && !BD() && vE(), sE(ED), FD && aE())
    }

    function iD(DD) {
      GD = DD
    }

    function zD() {
      return GD
    }

    function fD() {
      WD = !0
    }

    function lD() {
      WD = !1, wD.start()
    }

    function hD() {
      document.fullscreenElement ? (MD = !1, aE()) : WD = !1
    }

    function YD() {
      WD = !1, wD.cancel()
    }

    function UD() {
      return WD || wD.isPending()
    }

    function pD() {
      CD = !1, jD || !0 !== (0, uD.i)() || (jD = !0, yD = setTimeout(OD, VD))
    }

    function gD() {
      jD = !1, clearTimeout(yD), yD = void 0
    }

    function ZD() {
      return (!CD || performance.now() - bD > eD) && (CD = (0, sD.I)().lockPointer(), bD = performance.now()), CD
    }

    function OD() {
      yD = void 0, DE() && EE() && ZD()
    }
    async function dD() {
      if ((0, uD.h)()) return;
      const DD = performance.now() + eD;
      for (;
        (CD || UD() || void 0 !== yD) && performance.now() < DD;) await (0, mD.d)()
    }

    function DE() {
      return BD() && !SD && !UD() && !GD && !(0, cD.j)()
    }

    function EE() {
      return ((0, ID.f)(navigator.userAgent) ? Boolean(document.fullscreenElement) : FD) || (0, uD.g)()
    }

    function aE() {
      BD() ? DE() && !MD && EE() && ZD() : SD && !ND && vE()
    }

    function cE() {
      MD ? (0, uD.h)() ? TE() : AD = PD : aE()
    }

    function mE() {
      AD > 0 && 0 === --AD && TE()
    }

    function kE() {
      AD = 0
    }

    function TE() {
      DE() && !0 === (0, uD.i)() && ZD()
    }

    function vE() {
      ND = !0, (0, sD.I)().unlockPointer()
    }

    function nE() {
      CD = !1, FD = !1, gD(), YD(), GD = !1, MD = !1, AD = 0, ND = !1;
      const DD = SD;
      SD = !1, DD && sE(performance.now())
    }

    function sE(DD) {
      for (const ED of [...KD]) ED(SD, DD);
      kD.l.Ou("pointerLockUpdate", SD)
    }
  },
  43610: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      g: () => VD,
      j: () => eD,
      m: () => ID,
      n: () => CD,
      p: () => jD,
      r: () => yD,
      v: () => sD,
      y: () => SD,
      z: () => uD
    });
    var cD = aD(42308);
    const mD = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let kD = null,
      TD = null,
      vD = null,
      nD = mD;

    function sD(DD) {
      kD = DD
    }

    function ID() {
      return kD
    }

    function uD(DD) {
      TD = DD, nD = null === DD ? mD : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD
    }

    function yD() {
      return TD
    }

    function SD(DD) {
      vD = DD
    }

    function CD() {
      return vD
    }

    function FD() {
      var DD, ED;
      return !0 === (null === (DD = TD) || void 0 === DD || null === (ED = DD.currentViewer) || void 0 === ED ? void 0 : ED.inPlayback)
    }

    function jD() {
      return FD() || nD.busy()
    }

    function VD(DD, ED, aD) {
      let mD = "off";
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.recording) ? mD = "rec" : ED ? mD = "busy" : !0 === (null === DD || void 0 === DD ? void 0 : DD.clipping) && (mD = "clip"), "off" === mD && 0 === aD ? null : {
        recState: mD,
        recorderMiB: Math.round(aD / cD.e)
      }
    }

    function eD() {
      var DD, ED;
      return VD(null !== (DD = null === (ED = TD) || void 0 === ED ? void 0 : ED.recorder.current) && void 0 !== DD ? DD : null, nD.busy(), nD.memoryBytes())
    }
  },
  44817: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD
    });
    var cD = aD(44826),
      mD = aD(43216);

    function kD(DD) {
      return {
        current: () => DD,
        watch: () => () => {}
      }
    }

    function TD() {}
    const vD = Object.freeze([0, 0, 0]),
      nD = {
        states: {
          health: kD({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: kD({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: kD({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: kD({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: kD({}),
          creativeVisibility: kD({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: kD(null),
          heldItemAim: kD({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: kD(!1),
          gliderBoostFuel: kD(0),
          flight: kD({
            canFly: !1,
            flying: !1
          }),
          crafting: kD({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: kD({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: kD({}),
          fullInventory: kD(!1),
          crosshairTarget: kD({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: kD(!0),
          freeCamera: kD({
            allowed: !1,
            movesFly: !1
          }),
          replay: kD(null),
          replayEdits: kD(null),
          replayRecorder: kD(mD.e),
          replayVideoExporting: kD(!1)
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
          selectHotbarSlot: TD,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: TD,
          setInventoryOpen: TD,
          changeIronChestPasskey: TD,
          dragReplayCamera: TD,
          applyTemporaryThirdPerson: TD,
          holdEmoteWheel: TD,
          recordFlyingMiddleText: TD,
          focusCrafting: TD,
          craftRecipe: () => ({
            pv: 0,
            yn: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: TD,
          setShopOpen: TD,
          buyShopItem: TD,
          saveBedwarsQuickBuy: TD,
          setLobbyPromoShown: TD,
          lobbyManage: TD,
          sendChatMessage: () => !1,
          ignorePlayer: TD,
          reportPlayer: TD,
          reportWorldCodeChat: TD,
          requestDiscordReportKey: TD,
          reportLobbyOrGame: TD,
          playEmote: TD,
          updateMyCosmetic: TD,
          writeOnBoard: TD,
          writeBook: TD,
          writeNameTag: TD,
          setCustomLobbyBlock: TD,
          openIronChest: TD,
          sendCodeCollab: TD,
          clickCodeBlock: TD,
          bindCustomButtonKeys: TD,
          pressCustomButton: TD,
          moveReplayFreecam: TD,
          holdReplayFreecamVertical: TD,
          respawn: TD,
          wakeUp: TD,
          requestLeaderboard: TD,
          completeTask: TD,
          setServerCookie: TD,
          achievementRequest: TD,
          answerUiRequest: TD,
          chooseRewardedAd: TD,
          answerCreatorPurchase: TD,
          setCameraZoom: TD,
          setFreeCameraMovesFly: TD,
          setBlockHighlight: TD,
          setCrosshairInteractPrompt: TD,
          setLookSensitivity: TD,
          replayAction: TD,
          setReplayPlaying: TD,
          seekReplay: TD,
          setReplayCameraMode: TD,
          syncReplayCameraMode: TD,
          setReplayCameraKeyframe: TD,
          moveReplayCameraKeyframe: TD,
          deleteReplayCameraKeyframes: TD,
          setReplayPlaybackMark: TD,
          playReplayFromStart: TD,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: TD,
          exportReplayVideo: TD,
          toggleRecording: TD,
          saveClip: TD,
          setRecorderPrefs: TD,
          setReplayViewerOpen: TD
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => cD.e,
          worldCodeAiGameState: () => cD.f
        },
        lookups: {
          localPos: () => vD,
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
  44758: (DD, ED, aD) => {
    aD.d(ED, {
      $: () => VD,
      A: () => ND,
      D: () => AD,
      E: () => HD,
      I: () => WD,
      L: () => wD,
      P: () => jD,
      T: () => GD,
      U: () => rD,
      W: () => CD,
      X: () => XD,
      Z: () => eD,
      b: () => mD,
      c: () => BD,
      db: () => bD,
      e: () => qD,
      gb: () => MD,
      h: () => QD,
      k: () => SD,
      o: () => FD,
      p: () => KD,
      r: () => RD,
      u: () => PD,
      y: () => JD,
      z: () => tD
    });
    var cD = aD(4669);
    const mD = {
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

    function kD(DD, ED) {
      return !ArrayBuffer.isView(DD) || DD instanceof DataView ? Array.isArray(DD) ? DD.map((DD => ED(DD))) : DD : Array.from(DD, (DD => ED(DD)))
    }

    function TD(DD) {
      if ("string" !== typeof DD) return DD;
      for (let ED = 0; ED < DD.length; ED++) {
        const aD = DD.charCodeAt(ED);
        if (aD >= 55296 && aD <= 57343) return nD.decode(vD.encode(DD))
      }
      return DD
    }
    const vD = new TextEncoder,
      nD = new TextDecoder;

    function sD(DD) {
      return DD
    }
    let ID;

    function uD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [TD(DD.policy), TD(DD.Vv)]
    }

    function yD(DD) {
      return null === DD || "object" !== typeof DD ? DD : [kD(DD.ba, sD), kD(DD.Rv, sD)]
    }

    function SD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.eu), TD(ED.bu)];
      var ED
    }

    function CD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [ED.id, ED.accepted];
      var ED
    }

    function FD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [ED.ST, TD(ED.CT), ED.FT, TD(ED.eT), ED.MT, ED.AT, ED.Pu, TD(ED.Gu), TD(ED.tu)];
      var ED
    }

    function jD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [kD(ED.Xn, sD), ED.Ln];
      var ED
    }

    function VD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [kD(ED.iu, (DD => TD(DD))), TD(ED.zu), ED.fu];
      var ED
    }

    function eD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [kD(ED.qT, sD), TD(ED.JT), TD(ED.RT), ED.XT];
      var ED
    }

    function bD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.La), TD(ED.xa)];
      var ED
    }

    function WD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.nn)];
      var ED
    }

    function wD(DD) {
      return TD(DD)
    }

    function MD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.ku), TD(ED.Tu), TD(ED.policy), TD(ED.Vv), kD(ED.vu, (DD => TD(DD)))];
      var ED
    }

    function AD(DD) {
      return uD(DD)
    }

    function PD(DD) {
      return uD(DD)
    }

    function ND(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.Au)];
      var ED
    }

    function GD(DD) {
      return DD
    }

    function tD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.gv), TD(ED.Zv)];
      var ED
    }

    function KD(DD) {
      return TD(DD)
    }

    function HD(DD) {
      return yD(DD)
    }

    function QD(DD) {
      return yD(DD)
    }

    function rD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.Sv)];
      var ED
    }

    function qD(DD) {
      return (ID ??= (0, cD.h)().map((DD => DD.name)), ID).map((ED => {
        return "string" === typeof(aD = DD[ED]) ? TD(aD) : kD(aD, sD);
        var aD
      }))
    }

    function BD(DD) {
      return TD(DD)
    }

    function JD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.bn), TD(ED.Wn)];
      var ED
    }

    function RD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [TD(ED.lv), ED.accepted, ED.hv];
      var ED
    }

    function XD(DD) {
      return null === (ED = DD) || "object" !== typeof ED ? ED : [ED.Wu, ED.wu, ED.Mu];
      var ED
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);