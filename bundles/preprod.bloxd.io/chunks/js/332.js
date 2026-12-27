export const id = 332;
export const ids = [332];
export const modules = {
  44519: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      g: () => sZ
    });
    const aZ = "The world isn't loaded, so no blocks can be seen.",
      sZ = "The world isn't loaded, so nothing in it can be seen."
  },
  44646: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => XZ,
      D: () => lZ,
      H: () => HZ,
      L: () => kZ,
      M: () => UZ,
      P: () => rf,
      S: () => iZ,
      U: () => DZ,
      V: () => VZ,
      W: () => tZ,
      X: () => BZ,
      _: () => af,
      bb: () => Qf,
      e: () => sf,
      fb: () => PZ,
      i: () => wZ,
      l: () => dZ,
      m: () => Gf,
      q: () => OZ,
      s: () => FZ,
      w: () => RZ,
      x: () => TZ,
      y: () => EZ,
      z: () => YZ
    });
    var aZ = QZ(1845),
      sZ = QZ(1173),
      GZ = QZ(23),
      pZ = QZ(1608),
      yZ = QZ(4543),
      rZ = QZ(8169),
      NZ = QZ(8367),
      gZ = QZ(1e3),
      IZ = QZ(6863);
    let CZ, KZ = !1,
      vZ = !1,
      uZ = !1,
      qZ = !1;
    const zZ = 1300,
      hZ = 3e3;
    let oZ = 0,
      nZ = !1;
    const JZ = new IZ.e(Qf);
    let cZ = !1,
      bZ = 0;
    const AZ = 2;
    let WZ = !1,
      SZ = !1,
      LZ = !1;
    const eZ = new Set,
      MZ = new Set;

    function XZ() {
      return KZ
    }

    function dZ() {
      return cZ
    }

    function EZ() {
      return LZ
    }

    function tZ() {
      return (0, pZ.v)() && !LZ
    }

    function iZ(ZZ) {
      let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ZZ !== LZ) {
        LZ = ZZ;
        for (const ZZ of [...MZ]) ZZ(LZ);
        fZ && Qf()
      }
    }

    function HZ(ZZ) {
      return MZ.add(ZZ), () => {
        MZ.delete(ZZ)
      }
    }

    function PZ() {
      (0, rZ.e)(yZ.B.Menu, (0, pZ.v)() ? 0 : yZ.B.Menu)
    }

    function UZ() {
      cZ = !1, bZ = 0, PZ(), Qf()
    }

    function kZ(ZZ) {
      return eZ.add(ZZ), () => {
        eZ.delete(ZZ)
      }
    }

    function VZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      vZ = !1, ZZ !== KZ && (KZ = ZZ, xZ(), uZ = !KZ && WZ, KZ ? (RZ(), cZ = !1, bZ = 0) : tZ() && !WZ && (cZ = !0), WZ = !1, KZ && !tZ() && yf(), Nf(fZ), uZ && Qf())
    }

    function DZ(ZZ) {
      SZ = ZZ
    }

    function YZ() {
      return SZ
    }

    function OZ() {
      nZ = !0
    }

    function FZ() {
      nZ = !1, JZ.start()
    }

    function TZ() {
      document.fullscreenElement ? (cZ = !1, Qf()) : nZ = !1
    }

    function RZ() {
      nZ = !1, JZ.cancel()
    }

    function mZ() {
      return nZ || JZ.isPending()
    }

    function lZ() {
      vZ = !1, qZ || !0 !== (0, IZ.n)() || (qZ = !0, CZ = setTimeout(jZ, zZ))
    }

    function xZ() {
      qZ = !1, clearTimeout(CZ), CZ = void 0
    }

    function wZ() {
      return (!vZ || performance.now() - oZ > hZ) && (vZ = (0, NZ.N)().lockPointer(), oZ = performance.now()), vZ
    }

    function jZ() {
      CZ = void 0, Zf() && ff() && wZ()
    }
    async function BZ() {
      if ((0, IZ.k)()) return;
      const ZZ = performance.now() + hZ;
      for (;
        (vZ || mZ() || void 0 !== CZ) && performance.now() < ZZ;) await (0, sZ.c)()
    }

    function Zf() {
      return tZ() && !KZ && !mZ() && !SZ && !(0, aZ.k)()
    }

    function ff() {
      return ((0, gZ.c)(navigator.userAgent) ? Boolean(document.fullscreenElement) : uZ) || (0, IZ.i)()
    }

    function Qf() {
      tZ() ? Zf() && !cZ && ff() && wZ() : KZ && !WZ && yf()
    }

    function af() {
      cZ ? (0, IZ.k)() ? pf() : bZ = AZ : Qf()
    }

    function sf() {
      bZ > 0 && 0 === --bZ && pf()
    }

    function Gf() {
      bZ = 0
    }

    function pf() {
      Zf() && !0 === (0, IZ.n)() && wZ()
    }

    function yf() {
      WZ = !0, (0, NZ.N)().unlockPointer()
    }

    function rf() {
      vZ = !1, uZ = !1, xZ(), RZ(), SZ = !1, cZ = !1, bZ = 0, WZ = !1;
      const ZZ = KZ;
      KZ = !1, ZZ && Nf(performance.now())
    }

    function Nf(ZZ) {
      for (const fZ of [...eZ]) fZ(KZ, ZZ);
      GZ.l.jI("pointerLockUpdate", KZ)
    }
  },
  43382: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ,
      f: () => qZ,
      i: () => zZ,
      j: () => gZ,
      n: () => vZ,
      r: () => CZ,
      u: () => NZ,
      w: () => KZ,
      z: () => IZ
    });
    var aZ = QZ(42048);
    const sZ = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let GZ = null,
      pZ = null,
      yZ = null,
      rZ = sZ;

    function NZ(ZZ) {
      GZ = ZZ
    }

    function gZ() {
      return GZ
    }

    function IZ(ZZ) {
      pZ = ZZ, rZ = null === ZZ ? sZ : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ
    }

    function CZ() {
      return pZ
    }

    function KZ(ZZ) {
      yZ = ZZ
    }

    function vZ() {
      return yZ
    }

    function uZ() {
      var ZZ, fZ;
      return !0 === (null === (ZZ = pZ) || void 0 === ZZ || null === (fZ = ZZ.currentViewer) || void 0 === fZ ? void 0 : fZ.inPlayback)
    }

    function qZ(ZZ, fZ, QZ) {
      let sZ = "off";
      return !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.recording) ? sZ = "rec" : fZ ? sZ = "busy" : !0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.clipping) && (sZ = "clip"), "off" === sZ && 0 === QZ ? null : {
        recState: sZ,
        recorderMiB: Math.round(QZ / aZ.f)
      }
    }

    function zZ() {
      var ZZ, fZ;
      return qZ(null !== (ZZ = null === (fZ = pZ) || void 0 === fZ ? void 0 : fZ.recorder.current) && void 0 !== ZZ ? ZZ : null, rZ.busy(), rZ.memoryBytes())
    }
  },
  44516: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ
    });
    var aZ = QZ(44519),
      sZ = QZ(42990);

    function GZ(ZZ) {
      return {
        current: () => ZZ,
        watch: () => () => {}
      }
    }

    function pZ() {}
    const yZ = Object.freeze([0, 0, 0]),
      rZ = {
        states: {
          health: GZ({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: GZ({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: GZ({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: GZ({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: GZ({}),
          creativeVisibility: GZ({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: GZ(null),
          heldItemAim: GZ({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: GZ(!1),
          gliderBoostFuel: GZ(0),
          flight: GZ({
            canFly: !1,
            flying: !1
          }),
          crafting: GZ({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: GZ({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: GZ({}),
          fullInventory: GZ(!1),
          crosshairTarget: GZ({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: GZ(!0),
          freeCamera: GZ({
            allowed: !1,
            movesFly: !1
          }),
          replay: GZ(null),
          replayEdits: GZ(null),
          replayRecorder: GZ(sZ.c),
          replayVideoExporting: GZ(!1)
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
          selectHotbarSlot: pZ,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: pZ,
          setInventoryOpen: pZ,
          changeIronChestPasskey: pZ,
          dragReplayCamera: pZ,
          applyTemporaryThirdPerson: pZ,
          holdEmoteWheel: pZ,
          recordFlyingMiddleText: pZ,
          focusCrafting: pZ,
          craftRecipe: () => ({
            pI: 0,
            jN: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: pZ,
          setShopOpen: pZ,
          buyShopItem: pZ,
          saveBedwarsQuickBuy: pZ,
          setLobbyPromoShown: pZ,
          lobbyManage: pZ,
          sendChatMessage: () => !1,
          ignorePlayer: pZ,
          reportPlayer: pZ,
          reportWorldCodeChat: pZ,
          requestDiscordReportKey: pZ,
          reportLobbyOrGame: pZ,
          playEmote: pZ,
          updateMyCosmetic: pZ,
          writeOnBoard: pZ,
          writeBook: pZ,
          writeNameTag: pZ,
          setCustomLobbyBlock: pZ,
          openIronChest: pZ,
          sendCodeCollab: pZ,
          clickCodeBlock: pZ,
          bindCustomButtonKeys: pZ,
          pressCustomButton: pZ,
          moveReplayFreecam: pZ,
          holdReplayFreecamVertical: pZ,
          respawn: pZ,
          wakeUp: pZ,
          requestLeaderboard: pZ,
          completeTask: pZ,
          setServerCookie: pZ,
          achievementRequest: pZ,
          answerUiRequest: pZ,
          chooseRewardedAd: pZ,
          answerCreatorPurchase: pZ,
          setCameraZoom: pZ,
          setFreeCameraMovesFly: pZ,
          setBlockHighlight: pZ,
          setCrosshairInteractPrompt: pZ,
          setLookSensitivity: pZ,
          replayAction: pZ,
          setReplayPlaying: pZ,
          seekReplay: pZ,
          setReplayCameraMode: pZ,
          syncReplayCameraMode: pZ,
          setReplayCameraKeyframe: pZ,
          moveReplayCameraKeyframe: pZ,
          deleteReplayCameraKeyframes: pZ,
          setReplayPlaybackMark: pZ,
          playReplayFromStart: pZ,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: pZ,
          exportReplayVideo: pZ,
          toggleRecording: pZ,
          saveClip: pZ,
          setRecorderPrefs: pZ,
          setReplayViewerOpen: pZ
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => aZ.e,
          worldCodeAiGameState: () => aZ.g
        },
        lookups: {
          localPos: () => yZ,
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
  44466: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      $: () => oZ,
      C: () => LZ,
      D: () => WZ,
      H: () => bZ,
      J: () => MZ,
      K: () => nZ,
      L: () => JZ,
      N: () => qZ,
      R: () => SZ,
      U: () => dZ,
      V: () => vZ,
      X: () => PZ,
      Y: () => hZ,
      _: () => zZ,
      b: () => sZ,
      bb: () => cZ,
      c: () => tZ,
      g: () => EZ,
      j: () => XZ,
      m: () => KZ,
      n: () => uZ,
      r: () => eZ,
      t: () => HZ,
      w: () => AZ,
      z: () => iZ
    });
    var aZ = QZ(3957);
    const sZ = {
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

    function GZ(ZZ, fZ) {
      return !ArrayBuffer.isView(ZZ) || ZZ instanceof DataView ? Array.isArray(ZZ) ? ZZ.map((ZZ => fZ(ZZ))) : ZZ : Array.from(ZZ, (ZZ => fZ(ZZ)))
    }

    function pZ(ZZ) {
      if ("string" !== typeof ZZ) return ZZ;
      for (let fZ = 0; fZ < ZZ.length; fZ++) {
        const QZ = ZZ.charCodeAt(fZ);
        if (QZ >= 55296 && QZ <= 57343) return rZ.decode(yZ.encode(ZZ))
      }
      return ZZ
    }
    const yZ = new TextEncoder,
      rZ = new TextDecoder;

    function NZ(ZZ) {
      return ZZ
    }
    let gZ;

    function IZ(ZZ) {
      return null === ZZ || "object" !== typeof ZZ ? ZZ : [pZ(ZZ.policy), pZ(ZZ.Fp)]
    }

    function CZ(ZZ) {
      return null === ZZ || "object" !== typeof ZZ ? ZZ : [GZ(ZZ.Ds, NZ), GZ(ZZ.ty, NZ)]
    }

    function KZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.hg), pZ(fZ.og)];
      var fZ
    }

    function vZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.id, fZ.accepted];
      var fZ
    }

    function uZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.kf, pZ(fZ.Vf), fZ.Df, pZ(fZ.Ff), fZ.lf, fZ.wf, fZ.Mg, pZ(fZ.Xg), pZ(fZ.dg)];
      var fZ
    }

    function qZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [GZ(fZ.Bg, NZ), fZ.ZI];
      var fZ
    }

    function zZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [GZ(fZ.ag, (ZZ => pZ(ZZ))), pZ(fZ.sg), fZ.Gg];
      var fZ
    }

    function hZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [GZ(fZ.Sy, NZ), pZ(fZ.Ly), pZ(fZ.ey), fZ.My];
      var fZ
    }

    function oZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.JZ), pZ(fZ.cZ)];
      var fZ
    }

    function nZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Xy)];
      var fZ
    }

    function JZ(ZZ) {
      return pZ(ZZ)
    }

    function cZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.jp), pZ(fZ.Bp), pZ(fZ.policy), pZ(fZ.Fp), GZ(fZ.Zy, (ZZ => pZ(ZZ)))];
      var fZ
    }

    function bZ(ZZ) {
      return IZ(ZZ)
    }

    function AZ(ZZ) {
      return IZ(ZZ)
    }

    function WZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.wI)];
      var fZ
    }

    function SZ(ZZ) {
      return ZZ
    }

    function LZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.YI), pZ(fZ.OI)];
      var fZ
    }

    function eZ(ZZ) {
      return pZ(ZZ)
    }

    function MZ(ZZ) {
      return CZ(ZZ)
    }

    function XZ(ZZ) {
      return CZ(ZZ)
    }

    function dZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Hy)];
      var fZ
    }

    function EZ(ZZ) {
      return (gZ ??= (0, aZ.g)().map((ZZ => ZZ.name)), gZ).map((fZ => {
        return "string" === typeof(QZ = ZZ[fZ]) ? pZ(QZ) : GZ(QZ, NZ);
        var QZ
      }))
    }

    function tZ(ZZ) {
      return pZ(ZZ)
    }

    function iZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.Py), pZ(fZ.Uy)];
      var fZ
    }

    function HZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [pZ(fZ.tp), fZ.accepted, fZ.Hp];
      var fZ
    }

    function PZ(ZZ) {
      return null === (fZ = ZZ) || "object" !== typeof fZ ? fZ : [fZ.fI, fZ.QI, fZ.aI];
      var fZ
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);