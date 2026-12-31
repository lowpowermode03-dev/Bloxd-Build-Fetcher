export const id = 339;
export const ids = [339];
export const modules = {
  44990: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      d: () => cU
    });
    const EU = "The world isn't loaded, so no blocks can be seen.",
      cU = "The world isn't loaded, so nothing in it can be seen."
  },
  45120: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => oU,
      C: () => NU,
      D: () => SU,
      G: () => GU,
      H: () => sp,
      J: () => YU,
      L: () => jU,
      O: () => iU,
      P: () => uU,
      Q: () => OU,
      U: () => Ep,
      V: () => ap,
      Z: () => LU,
      b: () => cp,
      f: () => mU,
      h: () => zU,
      j: () => Xp,
      k: () => QU,
      m: () => tU,
      q: () => yU,
      s: () => JU,
      u: () => BU,
      w: () => eU,
      z: () => xU
    });
    var EU = aU(1944),
      cU = aU(1203),
      XU = aU(31),
      dU = aU(1705),
      HU = aU(5061),
      sU = aU(8477),
      hU = aU(8660),
      DU = aU(1023),
      vU = aU(7246);
    let AU, nU = !1,
      MU = !1,
      KU = !1,
      VU = !1;
    const bU = 1300,
      CU = 3e3;
    let rU = 0,
      TU = !1;
    const fU = new vU.e(ap);
    let WU = !1,
      qU = 0;
    const lU = 2;
    let RU = !1,
      FU = !1,
      PU = !1;
    const IU = new Set,
      ZU = new Set;

    function xU() {
      return nU
    }

    function zU() {
      return WU
    }

    function BU() {
      return PU
    }

    function uU() {
      return (0, dU.C)() && !PU
    }

    function YU(UU) {
      let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (UU !== PU) {
        PU = UU;
        for (const UU of [...ZU]) UU(PU);
        pU && ap()
      }
    }

    function NU(UU) {
      return ZU.add(UU), () => {
        ZU.delete(UU)
      }
    }

    function LU() {
      (0, sU.i)(HU.s.Menu, (0, dU.C)() ? 0 : HU.s.Menu)
    }

    function GU() {
      WU = !1, qU = 0, LU(), ap()
    }

    function SU(UU) {
      return IU.add(UU), () => {
        IU.delete(UU)
      }
    }

    function iU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      MU = !1, UU !== nU && (nU = UU, gU(), KU = !nU && RU, nU ? (yU(), WU = !1, qU = 0) : uU() && !RU && (WU = !0), RU = !1, nU && !uU() && Hp(), hp(pU), KU && ap())
    }

    function jU(UU) {
      FU = UU
    }

    function eU() {
      return FU
    }

    function QU() {
      TU = !0
    }

    function tU() {
      TU = !1, fU.start()
    }

    function JU() {
      document.fullscreenElement ? (WU = !1, ap()) : TU = !1
    }

    function yU() {
      TU = !1, fU.cancel()
    }

    function kU() {
      return TU || fU.isPending()
    }

    function oU() {
      MU = !1, VU || !0 !== (0, vU.n)() || (VU = !0, AU = setTimeout(wU, bU))
    }

    function gU() {
      VU = !1, clearTimeout(AU), AU = void 0
    }

    function mU() {
      return (!MU || performance.now() - rU > CU) && (MU = (0, hU.Q)().lockPointer(), rU = performance.now()), MU
    }

    function wU() {
      AU = void 0, Up() && pp() && mU()
    }
    async function OU() {
      if ((0, vU.j)()) return;
      const UU = performance.now() + CU;
      for (;
        (MU || kU() || void 0 !== AU) && performance.now() < UU;) await (0, cU.f)()
    }

    function Up() {
      return uU() && !nU && !kU() && !FU && !(0, EU.m)()
    }

    function pp() {
      return ((0, DU.g)(navigator.userAgent) ? Boolean(document.fullscreenElement) : KU) || (0, vU.f)()
    }

    function ap() {
      uU() ? Up() && !WU && pp() && mU() : nU && !RU && Hp()
    }

    function Ep() {
      WU ? (0, vU.j)() ? dp() : qU = lU : ap()
    }

    function cp() {
      qU > 0 && 0 === --qU && dp()
    }

    function Xp() {
      qU = 0
    }

    function dp() {
      Up() && !0 === (0, vU.n)() && mU()
    }

    function Hp() {
      RU = !0, (0, hU.Q)().unlockPointer()
    }

    function sp() {
      MU = !1, KU = !1, gU(), yU(), FU = !1, WU = !1, qU = 0, RU = !1;
      const UU = nU;
      nU = !1, UU && hp(performance.now())
    }

    function hp(UU) {
      for (const pU of [...IU]) pU(nU, UU);
      XU.n.Ov("pointerLockUpdate", nU)
    }
  },
  43811: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU,
      c: () => bU,
      d: () => CU,
      f: () => DU,
      i: () => MU,
      k: () => VU,
      o: () => AU,
      p: () => hU,
      t: () => nU,
      x: () => vU
    });
    var EU = aU(42514);
    const cU = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let XU = null,
      dU = null,
      HU = null,
      sU = cU;

    function hU(UU) {
      XU = UU
    }

    function DU() {
      return XU
    }

    function vU(UU) {
      dU = UU, sU = null === UU ? cU : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU
    }

    function AU() {
      return dU
    }

    function nU(UU) {
      HU = UU
    }

    function MU() {
      return HU
    }

    function KU() {
      var UU, pU;
      return !0 === (null === (UU = dU) || void 0 === UU || null === (pU = UU.currentViewer) || void 0 === pU ? void 0 : pU.inPlayback)
    }

    function VU() {
      return KU() || sU.busy()
    }

    function bU(UU, pU, aU) {
      let cU = "off";
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.recording) ? cU = "rec" : pU ? cU = "busy" : !0 === (null === UU || void 0 === UU ? void 0 : UU.clipping) && (cU = "clip"), "off" === cU && 0 === aU ? null : {
        recState: cU,
        recorderMiB: Math.round(aU / EU.e)
      }
    }

    function CU() {
      var UU, pU;
      return bU(null !== (UU = null === (pU = dU) || void 0 === pU ? void 0 : pU.recorder.current) && void 0 !== UU ? UU : null, sU.busy(), sU.memoryBytes())
    }
  },
  44984: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU
    });
    var EU = aU(44990),
      cU = aU(43475);

    function XU(UU) {
      return {
        current: () => UU,
        watch: () => () => {}
      }
    }

    function dU() {}
    const HU = Object.freeze([0, 0, 0]),
      sU = {
        states: {
          health: XU({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: XU({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: XU({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: XU({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: XU({}),
          creativeVisibility: XU({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: XU(null),
          heldItemAim: XU({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: XU(!1),
          gliderBoostFuel: XU(0),
          flight: XU({
            canFly: !1,
            flying: !1
          }),
          crafting: XU({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: XU({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: XU({}),
          fullInventory: XU(!1),
          crosshairTarget: XU({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: XU(!0),
          freeCamera: XU({
            allowed: !1,
            movesFly: !1
          }),
          replay: XU(null),
          replayEdits: XU(null),
          replayRecorder: XU(cU.e),
          replayVideoExporting: XU(!1)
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
          selectHotbarSlot: dU,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: dU,
          setInventoryOpen: dU,
          changeIronChestPasskey: dU,
          dragReplayCamera: dU,
          applyTemporaryThirdPerson: dU,
          holdEmoteWheel: dU,
          recordFlyingMiddleText: dU,
          focusCrafting: dU,
          craftRecipe: () => ({
            Es: 0,
            Pd: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: dU,
          setShopOpen: dU,
          buyShopItem: dU,
          saveBedwarsQuickBuy: dU,
          setLobbyPromoShown: dU,
          lobbyManage: dU,
          sendChatMessage: () => !1,
          ignorePlayer: dU,
          reportPlayer: dU,
          reportWorldCodeChat: dU,
          requestDiscordReportKey: dU,
          reportLobbyOrGame: dU,
          playEmote: dU,
          updateMyCosmetic: dU,
          writeOnBoard: dU,
          writeBook: dU,
          writeNameTag: dU,
          setCustomLobbyBlock: dU,
          openIronChest: dU,
          sendCodeCollab: dU,
          clickCodeBlock: dU,
          bindCustomButtonKeys: dU,
          pressCustomButton: dU,
          moveReplayFreecam: dU,
          holdReplayFreecamVertical: dU,
          respawn: dU,
          wakeUp: dU,
          requestLeaderboard: dU,
          completeTask: dU,
          setServerCookie: dU,
          achievementRequest: dU,
          answerUiRequest: dU,
          chooseRewardedAd: dU,
          answerCreatorPurchase: dU,
          setCameraZoom: dU,
          setFreeCameraMovesFly: dU,
          setBlockHighlight: dU,
          setCrosshairInteractPrompt: dU,
          setLookSensitivity: dU,
          replayAction: dU,
          setReplayPlaying: dU,
          seekReplay: dU,
          setReplayCameraMode: dU,
          syncReplayCameraMode: dU,
          setReplayCameraKeyframe: dU,
          moveReplayCameraKeyframe: dU,
          deleteReplayCameraKeyframes: dU,
          setReplayPlaybackMark: dU,
          playReplayFromStart: dU,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: dU,
          exportReplayVideo: dU,
          toggleRecording: dU,
          saveClip: dU,
          setReplayViewerOpen: dU
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => EU.c,
          worldCodeAiGameState: () => EU.d
        },
        lookups: {
          localPos: () => HU,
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
  44930: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => lU,
      B: () => YU,
      F: () => PU,
      H: () => RU,
      L: () => qU,
      O: () => ZU,
      S: () => TU,
      T: () => fU,
      X: () => VU,
      _: () => FU,
      c: () => cU,
      cb: () => zU,
      db: () => MU,
      fb: () => LU,
      g: () => uU,
      gb: () => CU,
      hb: () => bU,
      ib: () => rU,
      j: () => BU,
      jb: () => WU,
      n: () => xU,
      p: () => nU,
      r: () => KU,
      u: () => IU,
      y: () => NU
    });
    var EU = aU(4782);
    const cU = {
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

    function XU(UU, pU) {
      return !ArrayBuffer.isView(UU) || UU instanceof DataView ? Array.isArray(UU) ? UU.map((UU => pU(UU))) : UU : Array.from(UU, (UU => pU(UU)))
    }

    function dU(UU) {
      if ("string" !== typeof UU) return UU;
      for (let pU = 0; pU < UU.length; pU++) {
        const aU = UU.charCodeAt(pU);
        if (aU >= 55296 && aU <= 57343) return sU.decode(HU.encode(UU))
      }
      return UU
    }
    const HU = new TextEncoder,
      sU = new TextDecoder;

    function hU(UU) {
      return UU
    }
    let DU;

    function vU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [dU(UU.policy), dU(UU.WH)]
    }

    function AU(UU) {
      return null === UU || "object" !== typeof UU ? UU : [XU(UU.Md, hU), XU(UU.pH, hU)]
    }

    function nU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.KH), dU(pU.VH)];
      var pU
    }

    function MU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [pU.id, pU.accepted];
      var pU
    }

    function KU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [pU.Pp, dU(pU.Ip), pU.Zp, dU(pU.Bp), pU.Gp, pU.Sp, pU.gv, dU(pU.mv), dU(pU.wv)];
      var pU
    }

    function VU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [XU(pU.TH, hU), pU.fH];
      var pU
    }

    function bU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [XU(pU.hH, (UU => dU(UU))), dU(pU.DH), pU.vH];
      var pU
    }

    function CU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [XU(pU.Ah, hU), dU(pU.nh), dU(pU.Mh), pU.Kh];
      var pU
    }

    function rU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.rX), dU(pU.TX)];
      var pU
    }

    function TU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.rs)];
      var pU
    }

    function fU(UU) {
      return dU(UU)
    }

    function WU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.qH), dU(pU.lH), dU(pU.policy), dU(pU.WH), XU(pU.RH, (UU => dU(UU)))];
      var pU
    }

    function qU(UU) {
      return vU(UU)
    }

    function lU(UU) {
      return vU(UU)
    }

    function RU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.cs)];
      var pU
    }

    function FU(UU) {
      return UU
    }

    function PU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.Nd), dU(pU.Ld)];
      var pU
    }

    function IU(UU) {
      return dU(UU)
    }

    function ZU(UU) {
      return AU(UU)
    }

    function xU(UU) {
      return AU(UU)
    }

    function zU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.ld)];
      var pU
    }

    function BU(UU) {
      return (DU ??= (0, EU.f)().map((UU => UU.name)), DU).map((pU => {
        return "string" === typeof(aU = UU[pU]) ? dU(aU) : XU(aU, hU);
        var aU
      }))
    }

    function uU(UU) {
      return dU(UU)
    }

    function YU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.ZH), dU(pU.xH)];
      var pU
    }

    function NU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [dU(pU.YH), pU.accepted, pU.NH];
      var pU
    }

    function LU(UU) {
      return null === (pU = UU) || "object" !== typeof pU ? pU : [pU.wd, pU.Od, pU.UH];
      var pU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);