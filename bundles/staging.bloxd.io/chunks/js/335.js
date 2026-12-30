export const id = 335;
export const ids = [335];
export const modules = {
  44474: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      h: () => aK
    });
    const pK = "The world isn't loaded, so no blocks can be seen.",
      aK = "The world isn't loaded, so nothing in it can be seen."
  },
  44618: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => MK,
      D: () => yK,
      F: () => DK,
      G: () => EK,
      J: () => fK,
      K: () => FK,
      N: () => oK,
      R: () => rw,
      S: () => dK,
      V: () => xK,
      Y: () => ZK,
      Z: () => OK,
      _: () => BK,
      ab: () => pw,
      d: () => aw,
      eb: () => iw,
      fb: () => eK,
      g: () => lK,
      h: () => JK,
      l: () => Aw,
      n: () => zK,
      r: () => SK,
      v: () => TK,
      z: () => mK
    });
    var pK = iK(1904),
      aK = iK(1143),
      AK = iK(29),
      XK = iK(1610),
      VK = iK(4964),
      rK = iK(8414),
      QK = iK(8627),
      WK = iK(951),
      UK = iK(7095);
    let vK, sK = !1,
      jK = !1,
      tK = !1,
      RK = !1;
    const cK = 1300,
      PK = 3e3;
    let uK = 0,
      YK = !1;
    const qK = new UK.c(iw);
    let gK = !1,
      IK = 0;
    const LK = 2;
    let HK = !1,
      hK = !1,
      NK = !1;
    const bK = new Set,
      CK = new Set;

    function DK() {
      return sK
    }

    function JK() {
      return gK
    }

    function MK() {
      return NK
    }

    function OK() {
      return (0, XK.z)() && !NK
    }

    function dK(KK) {
      let wK = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (KK !== NK) {
        NK = KK;
        for (const KK of [...CK]) KK(NK);
        wK && iw()
      }
    }

    function fK(KK) {
      return CK.add(KK), () => {
        CK.delete(KK)
      }
    }

    function eK() {
      (0, rK.g)(VK.u.Menu, (0, XK.z)() ? 0 : VK.u.Menu)
    }

    function oK() {
      gK = !1, IK = 0, eK(), iw()
    }

    function FK(KK) {
      return bK.add(KK), () => {
        bK.delete(KK)
      }
    }

    function ZK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      jK = !1, KK !== sK && (sK = KK, kK(), tK = !sK && HK, sK ? (TK(), gK = !1, IK = 0) : OK() && !HK && (gK = !0), HK = !1, sK && !OK() && Vw(), Qw(wK), tK && iw())
    }

    function xK(KK) {
      hK = KK
    }

    function yK() {
      return hK
    }

    function zK() {
      YK = !0
    }

    function SK() {
      YK = !1, qK.start()
    }

    function mK() {
      document.fullscreenElement ? (gK = !1, iw()) : YK = !1
    }

    function TK() {
      YK = !1, qK.cancel()
    }

    function GK() {
      return YK || qK.isPending()
    }

    function EK() {
      jK = !1, RK || !0 !== (0, UK.m)() || (RK = !0, vK = setTimeout(nK, cK))
    }

    function kK() {
      RK = !1, clearTimeout(vK), vK = void 0
    }

    function lK() {
      return (!jK || performance.now() - uK > PK) && (jK = (0, QK.E)().lockPointer(), uK = performance.now()), jK
    }

    function nK() {
      vK = void 0, Kw() && ww() && lK()
    }
    async function BK() {
      if ((0, UK.i)()) return;
      const KK = performance.now() + PK;
      for (;
        (jK || GK() || void 0 !== vK) && performance.now() < KK;) await (0, aK.i)()
    }

    function Kw() {
      return OK() && !sK && !GK() && !hK && !(0, pK.p)()
    }

    function ww() {
      return ((0, WK.g)(navigator.userAgent) ? Boolean(document.fullscreenElement) : tK) || (0, UK.g)()
    }

    function iw() {
      OK() ? Kw() && !gK && ww() && lK() : sK && !HK && Vw()
    }

    function pw() {
      gK ? (0, UK.i)() ? Xw() : IK = LK : iw()
    }

    function aw() {
      IK > 0 && 0 === --IK && Xw()
    }

    function Aw() {
      IK = 0
    }

    function Xw() {
      Kw() && !0 === (0, UK.m)() && lK()
    }

    function Vw() {
      HK = !0, (0, QK.E)().unlockPointer()
    }

    function rw() {
      jK = !1, tK = !1, kK(), TK(), hK = !1, gK = !1, IK = 0, HK = !1;
      const KK = sK;
      sK = !1, KK && Qw(performance.now())
    }

    function Qw(KK) {
      for (const wK of [...bK]) wK(sK, KK);
      AK.m.OU("pointerLockUpdate", sK)
    }
  },
  43284: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      g: () => RK,
      j: () => cK,
      n: () => WK,
      o: () => jK,
      p: () => vK,
      s: () => QK,
      v: () => sK,
      y: () => UK
    });
    var pK = iK(42027);
    const aK = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let AK = null,
      XK = null,
      VK = null,
      rK = aK;

    function QK(KK) {
      AK = KK
    }

    function WK() {
      return AK
    }

    function UK(KK) {
      XK = KK, rK = null === KK ? aK : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK
    }

    function vK() {
      return XK
    }

    function sK(KK) {
      VK = KK
    }

    function jK() {
      return VK
    }

    function tK() {
      var KK, wK;
      return !0 === (null === (KK = XK) || void 0 === KK || null === (wK = KK.currentViewer) || void 0 === wK ? void 0 : wK.inPlayback)
    }

    function RK(KK, wK, iK) {
      let aK = "off";
      return !0 === (null === KK || void 0 === KK ? void 0 : KK.recording) ? aK = "rec" : wK ? aK = "busy" : !0 === (null === KK || void 0 === KK ? void 0 : KK.clipping) && (aK = "clip"), "off" === aK && 0 === iK ? null : {
        recState: aK,
        recorderMiB: Math.round(iK / pK.e)
      }
    }

    function cK() {
      var KK, wK;
      return RK(null !== (KK = null === (wK = XK) || void 0 === wK ? void 0 : wK.recorder.current) && void 0 !== KK ? KK : null, rK.busy(), rK.memoryBytes())
    }
  },
  44467: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK
    });
    var pK = iK(44474),
      aK = iK(42909);

    function AK(KK) {
      return {
        current: () => KK,
        watch: () => () => {}
      }
    }

    function XK() {}
    const VK = Object.freeze([0, 0, 0]),
      rK = {
        states: {
          health: AK({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: AK({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: AK({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: AK({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: AK({}),
          creativeVisibility: AK({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: AK(null),
          heldItemAim: AK({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: AK(!1),
          gliderBoostFuel: AK(0),
          flight: AK({
            canFly: !1,
            flying: !1
          }),
          crafting: AK({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: AK({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: AK({}),
          fullInventory: AK(!1),
          crosshairTarget: AK({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: AK(!0),
          freeCamera: AK({
            allowed: !1,
            movesFly: !1
          }),
          replay: AK(null),
          replayEdits: AK(null),
          replayRecorder: AK(aK.b),
          replayVideoExporting: AK(!1)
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
          selectHotbarSlot: XK,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: XK,
          setInventoryOpen: XK,
          changeIronChestPasskey: XK,
          dragReplayCamera: XK,
          applyTemporaryThirdPerson: XK,
          holdEmoteWheel: XK,
          recordFlyingMiddleText: XK,
          focusCrafting: XK,
          craftRecipe: () => ({
            br: 0,
            cr: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: XK,
          setShopOpen: XK,
          buyShopItem: XK,
          saveBedwarsQuickBuy: XK,
          setLobbyPromoShown: XK,
          lobbyManage: XK,
          sendChatMessage: () => !1,
          ignorePlayer: XK,
          reportPlayer: XK,
          reportWorldCodeChat: XK,
          requestDiscordReportKey: XK,
          reportLobbyOrGame: XK,
          playEmote: XK,
          updateMyCosmetic: XK,
          writeOnBoard: XK,
          writeBook: XK,
          writeNameTag: XK,
          setCustomLobbyBlock: XK,
          openIronChest: XK,
          sendCodeCollab: XK,
          clickCodeBlock: XK,
          bindCustomButtonKeys: XK,
          pressCustomButton: XK,
          moveReplayFreecam: XK,
          holdReplayFreecamVertical: XK,
          respawn: XK,
          wakeUp: XK,
          requestLeaderboard: XK,
          completeTask: XK,
          setServerCookie: XK,
          achievementRequest: XK,
          answerUiRequest: XK,
          chooseRewardedAd: XK,
          answerCreatorPurchase: XK,
          setCameraZoom: XK,
          setFreeCameraMovesFly: XK,
          setBlockHighlight: XK,
          setCrosshairInteractPrompt: XK,
          setLookSensitivity: XK,
          replayAction: XK,
          setReplayPlaying: XK,
          seekReplay: XK,
          setReplayCameraMode: XK,
          syncReplayCameraMode: XK,
          setReplayCameraKeyframe: XK,
          moveReplayCameraKeyframe: XK,
          deleteReplayCameraKeyframes: XK,
          setReplayPlaybackMark: XK,
          playReplayFromStart: XK,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: XK,
          exportReplayVideo: XK,
          toggleRecording: XK,
          saveClip: XK,
          setRecorderPrefs: XK,
          setReplayViewerOpen: XK
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => pK.d,
          worldCodeAiGameState: () => pK.h
        },
        lookups: {
          localPos: () => VK,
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
  44417: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => LK,
      D: () => dK,
      E: () => NK,
      F: () => HK,
      G: () => IK,
      J: () => CK,
      L: () => YK,
      N: () => qK,
      O: () => RK,
      Q: () => hK,
      R: () => JK,
      T: () => jK,
      X: () => eK,
      _: () => PK,
      c: () => aK,
      cb: () => cK,
      fb: () => uK,
      g: () => OK,
      gb: () => gK,
      j: () => MK,
      m: () => DK,
      o: () => sK,
      q: () => tK,
      u: () => bK,
      y: () => fK
    });
    var pK = iK(4701);
    const aK = {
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

    function AK(KK, wK) {
      return !ArrayBuffer.isView(KK) || KK instanceof DataView ? Array.isArray(KK) ? KK.map((KK => wK(KK))) : KK : Array.from(KK, (KK => wK(KK)))
    }

    function XK(KK) {
      if ("string" !== typeof KK) return KK;
      for (let wK = 0; wK < KK.length; wK++) {
        const iK = KK.charCodeAt(wK);
        if (iK >= 55296 && iK <= 57343) return rK.decode(VK.encode(KK))
      }
      return KK
    }
    const VK = new TextEncoder,
      rK = new TextDecoder;

    function QK(KK) {
      return KK
    }
    let WK;

    function UK(KK) {
      return null === KK || "object" !== typeof KK ? KK : [XK(KK.policy), XK(KK.vr)]
    }

    function vK(KK) {
      return null === KK || "object" !== typeof KK ? KK : [AK(KK.eA, QK), AK(KK.Vr, QK)]
    }

    function sK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.EX), XK(wK.kX)];
      var wK
    }

    function jK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [wK.id, wK.accepted];
      var wK
    }

    function tK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [wK.Vp, XK(wK.rp), wK.Qp, XK(wK.vp), wK.Rp, wK.cp, wK.cQ, XK(wK.uQ), XK(wK.YQ)];
      var wK
    }

    function RK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [AK(wK.sr, QK), wK.jr];
      var wK
    }

    function cK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [AK(wK.nX, (KK => XK(KK))), XK(wK.BX), wK.KV];
      var wK
    }

    function PK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [AK(wK.Mr, QK), XK(wK.dr), XK(wK.er), wK.Fr];
      var wK
    }

    function uK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.wa), XK(wK.ia)];
      var wK
    }

    function YK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.Tr)];
      var wK
    }

    function qK(KK) {
      return XK(KK)
    }

    function gK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.Pr), XK(wK.ur), XK(wK.policy), XK(wK.vr), AK(wK.Yr, (KK => XK(KK)))];
      var wK
    }

    function IK(KK) {
      return UK(KK)
    }

    function LK(KK) {
      return UK(KK)
    }

    function HK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.lX)];
      var wK
    }

    function hK(KK) {
      return KK
    }

    function NK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.qr), XK(wK.gr)];
      var wK
    }

    function bK(KK) {
      return XK(KK)
    }

    function CK(KK) {
      return vK(KK)
    }

    function DK(KK) {
      return vK(KK)
    }

    function JK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.bU)];
      var wK
    }

    function MK(KK) {
      return (WK ??= (0, pK.g)().map((KK => KK.name)), WK).map((wK => {
        return "string" === typeof(iK = KK[wK]) ? XK(iK) : AK(iK, QK);
        var iK
      }))
    }

    function OK(KK) {
      return XK(KK)
    }

    function dK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.wV), XK(wK.iV)];
      var wK
    }

    function fK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [XK(wK.gV), wK.accepted, wK.IV];
      var wK
    }

    function eK(KK) {
      return null === (wK = KK) || "object" !== typeof wK ? wK : [wK.pV, wK.aV, wK.AV];
      var wK
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);