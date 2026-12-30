export const id = 335;
export const ids = [335];
export const modules = {
  44798: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm,
      d: () => xm
    });
    const dm = "The world isn't loaded, so no blocks can be seen.",
      xm = "The world isn't loaded, so nothing in it can be seen."
  },
  44914: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => Tm,
      D: () => Cm,
      F: () => Gm,
      G: () => um,
      K: () => Sm,
      O: () => em,
      Q: () => LH,
      S: () => Jm,
      V: () => gm,
      W: () => rm,
      X: () => zm,
      Y: () => mH,
      Z: () => xH,
      _: () => dH,
      e: () => AH,
      f: () => Ym,
      h: () => nm,
      l: () => DH,
      p: () => Em,
      r: () => Vm,
      v: () => Om,
      x: () => Wm,
      y: () => om,
      z: () => ym
    });
    var dm = Um(1867),
      xm = Um(1147),
      Am = Um(17),
      Dm = Um(1592),
      Bm = Um(4938),
      Pm = Um(8343),
      Lm = Um(8555),
      Fm = Um(961),
      hm = Um(7074);
    let bm, am = !1,
      km = !1,
      Rm = !1,
      lm = !1;
    const Im = 1300,
      Nm = 3e3;
    let sm = 0,
      pm = !1;
    const Mm = new hm.c(dH);
    let Km = !1,
      Qm = 0;
    const qm = 2;
    let cm = !1,
      Xm = !1,
      tm = !1;
    const jm = new Set,
      Zm = new Set;

    function Cm() {
      return am
    }

    function nm() {
      return Km
    }

    function om() {
      return tm
    }

    function zm() {
      return (0, Dm.A)() && !tm
    }

    function Jm(mm) {
      let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (mm !== tm) {
        tm = mm;
        for (const mm of [...Zm]) mm(tm);
        Hm && dH()
      }
    }

    function um(mm) {
      return Zm.add(mm), () => {
        Zm.delete(mm)
      }
    }

    function Tm() {
      (0, Pm.j)(Bm.z.Menu, (0, Dm.A)() ? 0 : Bm.z.Menu)
    }

    function em() {
      Km = !1, Qm = 0, Tm(), dH()
    }

    function Sm(mm) {
      return jm.add(mm), () => {
        jm.delete(mm)
      }
    }

    function rm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      km = !1, mm !== am && (am = mm, wm(), Rm = !am && cm, am ? (Om(), Km = !1, Qm = 0) : zm() && !cm && (Km = !0), cm = !1, am && !zm() && PH(), FH(Hm), Rm && dH())
    }

    function gm(mm) {
      Xm = mm
    }

    function ym() {
      return Xm
    }

    function Em() {
      pm = !0
    }

    function Vm() {
      pm = !1, Mm.start()
    }

    function Wm() {
      document.fullscreenElement ? (Km = !1, dH()) : pm = !1
    }

    function Om() {
      pm = !1, Mm.cancel()
    }

    function fm() {
      return pm || Mm.isPending()
    }

    function Gm() {
      km = !1, lm || !0 !== (0, hm.i)() || (lm = !0, bm = setTimeout(im, Im))
    }

    function wm() {
      lm = !1, clearTimeout(bm), bm = void 0
    }

    function Ym() {
      return (!km || performance.now() - sm > Nm) && (km = (0, Lm.K)().lockPointer(), sm = performance.now()), km
    }

    function im() {
      bm = void 0, HH() && UH() && Ym()
    }
    async function mH() {
      if ((0, hm.h)()) return;
      const mm = performance.now() + Nm;
      for (;
        (km || fm() || void 0 !== bm) && performance.now() < mm;) await (0, xm.g)()
    }

    function HH() {
      return zm() && !am && !fm() && !Xm && !(0, dm.n)()
    }

    function UH() {
      return ((0, Fm.c)(navigator.userAgent) ? Boolean(document.fullscreenElement) : Rm) || (0, hm.d)()
    }

    function dH() {
      zm() ? HH() && !Km && UH() && Ym() : am && !cm && PH()
    }

    function xH() {
      Km ? (0, hm.h)() ? BH() : Qm = qm : dH()
    }

    function AH() {
      Qm > 0 && 0 === --Qm && BH()
    }

    function DH() {
      Qm = 0
    }

    function BH() {
      HH() && !0 === (0, hm.i)() && Ym()
    }

    function PH() {
      cm = !0, (0, Lm.K)().unlockPointer()
    }

    function LH() {
      km = !1, Rm = !1, wm(), Om(), Xm = !1, Km = !1, Qm = 0, cm = !1;
      const mm = am;
      am = !1, mm && FH(performance.now())
    }

    function FH(mm) {
      for (const Hm of [...jm]) Hm(am, mm);
      Am.l.Oh("pointerLockUpdate", am)
    }
  },
  43633: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Rm,
      g: () => lm,
      i: () => Im,
      j: () => Fm,
      m: () => km,
      p: () => bm,
      r: () => Lm,
      s: () => am,
      t: () => hm
    });
    var dm = Um(42335);
    const xm = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Am = null,
      Dm = null,
      Bm = null,
      Pm = xm;

    function Lm(mm) {
      Am = mm
    }

    function Fm() {
      return Am
    }

    function hm(mm) {
      Dm = mm, Pm = null === mm ? xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm
    }

    function bm() {
      return Dm
    }

    function am(mm) {
      Bm = mm
    }

    function km() {
      return Bm
    }

    function Rm() {
      var mm, Hm;
      return !0 === (null === (mm = Dm) || void 0 === mm || null === (Hm = mm.currentViewer) || void 0 === Hm ? void 0 : Hm.inPlayback)
    }

    function lm(mm, Hm, Um) {
      let xm = "off";
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.recording) ? xm = "rec" : Hm ? xm = "busy" : !0 === (null === mm || void 0 === mm ? void 0 : mm.clipping) && (xm = "clip"), "off" === xm && 0 === Um ? null : {
        recState: xm,
        recorderMiB: Math.round(Um / dm.e)
      }
    }

    function Im() {
      var mm, Hm;
      return lm(null !== (mm = null === (Hm = Dm) || void 0 === Hm ? void 0 : Hm.recorder.current) && void 0 !== mm ? mm : null, Pm.busy(), Pm.memoryBytes())
    }
  },
  44792: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm
    });
    var dm = Um(44798),
      xm = Um(43242);

    function Am(mm) {
      return {
        current: () => mm,
        watch: () => () => {}
      }
    }

    function Dm() {}
    const Bm = Object.freeze([0, 0, 0]),
      Pm = {
        states: {
          health: Am({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Am({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Am({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Am({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Am({}),
          creativeVisibility: Am({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Am(null),
          heldItemAim: Am({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Am(!1),
          gliderBoostFuel: Am(0),
          flight: Am({
            canFly: !1,
            flying: !1
          }),
          crafting: Am({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Am({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Am({}),
          fullInventory: Am(!1),
          crosshairTarget: Am({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Am(!0),
          freeCamera: Am({
            allowed: !1,
            movesFly: !1
          }),
          replay: Am(null),
          replayEdits: Am(null),
          replayRecorder: Am(xm.e),
          replayVideoExporting: Am(!1)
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
          selectHotbarSlot: Dm,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Dm,
          setInventoryOpen: Dm,
          changeIronChestPasskey: Dm,
          dragReplayCamera: Dm,
          applyTemporaryThirdPerson: Dm,
          holdEmoteWheel: Dm,
          recordFlyingMiddleText: Dm,
          focusCrafting: Dm,
          craftRecipe: () => ({
            gP: 0,
            ZP: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Dm,
          setShopOpen: Dm,
          buyShopItem: Dm,
          saveBedwarsQuickBuy: Dm,
          setLobbyPromoShown: Dm,
          lobbyManage: Dm,
          sendChatMessage: () => !1,
          ignorePlayer: Dm,
          reportPlayer: Dm,
          reportWorldCodeChat: Dm,
          requestDiscordReportKey: Dm,
          reportLobbyOrGame: Dm,
          playEmote: Dm,
          updateMyCosmetic: Dm,
          writeOnBoard: Dm,
          writeBook: Dm,
          writeNameTag: Dm,
          setCustomLobbyBlock: Dm,
          openIronChest: Dm,
          sendCodeCollab: Dm,
          clickCodeBlock: Dm,
          bindCustomButtonKeys: Dm,
          pressCustomButton: Dm,
          moveReplayFreecam: Dm,
          holdReplayFreecamVertical: Dm,
          respawn: Dm,
          wakeUp: Dm,
          requestLeaderboard: Dm,
          completeTask: Dm,
          setServerCookie: Dm,
          achievementRequest: Dm,
          answerUiRequest: Dm,
          chooseRewardedAd: Dm,
          answerCreatorPurchase: Dm,
          setCameraZoom: Dm,
          setFreeCameraMovesFly: Dm,
          setBlockHighlight: Dm,
          setCrosshairInteractPrompt: Dm,
          setLookSensitivity: Dm,
          replayAction: Dm,
          setReplayPlaying: Dm,
          seekReplay: Dm,
          setReplayCameraMode: Dm,
          syncReplayCameraMode: Dm,
          setReplayCameraKeyframe: Dm,
          moveReplayCameraKeyframe: Dm,
          deleteReplayCameraKeyframes: Dm,
          setReplayPlaybackMark: Dm,
          playReplayFromStart: Dm,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Dm,
          exportReplayVideo: Dm,
          toggleRecording: Dm,
          saveClip: Dm,
          setRecorderPrefs: Dm,
          setReplayViewerOpen: Dm
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => dm.c,
          worldCodeAiGameState: () => dm.d
        },
        lookups: {
          localPos: () => Bm,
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
  44736: (mm, Hm, Um) => {
    Um.d(Hm, {
      $: () => km,
      B: () => tm,
      D: () => cm,
      G: () => Qm,
      J: () => Zm,
      M: () => pm,
      N: () => Mm,
      R: () => lm,
      T: () => Xm,
      X: () => nm,
      bb: () => Tm,
      c: () => xm,
      cb: () => Nm,
      eb: () => Im,
      f: () => zm,
      g: () => om,
      hb: () => sm,
      j: () => Cm,
      kb: () => Km,
      l: () => am,
      n: () => Rm,
      p: () => jm,
      q: () => um,
      u: () => qm,
      y: () => Jm
    });
    var dm = Um(4680);
    const xm = {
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

    function Am(mm, Hm) {
      return !ArrayBuffer.isView(mm) || mm instanceof DataView ? Array.isArray(mm) ? mm.map((mm => Hm(mm))) : mm : Array.from(mm, (mm => Hm(mm)))
    }

    function Dm(mm) {
      if ("string" !== typeof mm) return mm;
      for (let Hm = 0; Hm < mm.length; Hm++) {
        const Um = mm.charCodeAt(Hm);
        if (Um >= 55296 && Um <= 57343) return Pm.decode(Bm.encode(mm))
      }
      return mm
    }
    const Bm = new TextEncoder,
      Pm = new TextDecoder;

    function Lm(mm) {
      return mm
    }
    let Fm;

    function hm(mm) {
      return null === mm || "object" !== typeof mm ? mm : [Dm(mm.policy), Dm(mm.cP)]
    }

    function bm(mm) {
      return null === mm || "object" !== typeof mm ? mm : [Am(mm.VA, Lm), Am(mm.pP, Lm)]
    }

    function am(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.BB), Dm(Hm.PB)];
      var Hm
    }

    function km(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.id, Hm.accepted];
      var Hm
    }

    function Rm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.Ad, Dm(Hm.Dd), Hm.Bd, Dm(Hm.Fd), Hm.Rd, Hm.ld, Hm.vL, Dm(Hm.XL), Dm(Hm.tL)];
      var Hm
    }

    function lm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Am(Hm.vP, Lm), Hm.XP];
      var Hm
    }

    function Im(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Am(Hm.FB, (mm => Dm(mm))), Dm(Hm.hB), Hm.bB];
      var Hm
    }

    function Nm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Am(Hm.OP, Lm), Dm(Hm.fP), Dm(Hm.GP), Hm.wP];
      var Hm
    }

    function sm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.Hx), Dm(Hm.Ux)];
      var Hm
    }

    function pm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.dL)];
      var Hm
    }

    function Mm(mm) {
      return Dm(mm)
    }

    function Km(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.CP), Dm(Hm.nP), Dm(Hm.policy), Dm(Hm.cP), Am(Hm.oP, (mm => Dm(mm)))];
      var Hm
    }

    function Qm(mm) {
      return hm(mm)
    }

    function qm(mm) {
      return hm(mm)
    }

    function cm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.LB)];
      var Hm
    }

    function Xm(mm) {
      return mm
    }

    function tm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.zP), Dm(Hm.JP)];
      var Hm
    }

    function jm(mm) {
      return Dm(mm)
    }

    function Zm(mm) {
      return bm(mm)
    }

    function Cm(mm) {
      return bm(mm)
    }

    function nm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.gh)];
      var Hm
    }

    function om(mm) {
      return (Fm ??= (0, dm.d)().map((mm => mm.name)), Fm).map((Hm => {
        return "string" === typeof(Um = mm[Hm]) ? Dm(Um) : Am(Um, Lm);
        var Um
      }))
    }

    function zm(mm) {
      return Dm(mm)
    }

    function Jm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.aB), Dm(Hm.kB)];
      var Hm
    }

    function um(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Dm(Hm.JB), Hm.accepted, Hm.uB];
      var Hm
    }

    function Tm(mm) {
      return null === (Hm = mm) || "object" !== typeof Hm ? Hm : [Hm.RB, Hm.lB, Hm.IB];
      var Hm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);