export const id = 337;
export const ids = [337];
export const modules = {
  44448: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      f: () => Xm
    });
    const am = "The world isn't loaded, so no blocks can be seen.",
      Xm = "The world isn't loaded, so nothing in it can be seen."
  },
  44548: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Gm,
      F: () => Lm,
      H: () => wm,
      L: () => Bm,
      P: () => Em,
      R: () => vx,
      V: () => Nm,
      Z: () => lm,
      _: () => pm,
      ab: () => Um,
      d: () => Ox,
      db: () => mx,
      h: () => Rm,
      hb: () => Xx,
      l: () => fm,
      lb: () => ax,
      n: () => nx,
      nb: () => Im,
      o: () => im,
      q: () => Wm,
      u: () => qm,
      w: () => jm,
      y: () => hm,
      z: () => Mm
    });
    var am = Qm(1851),
      Xm = Qm(1139),
      Om = Qm(23),
      nm = Qm(1582),
      gm = Qm(5031),
      Ym = Qm(8336),
      cm = Qm(8514),
      Km = Qm(972),
      ym = Qm(7090);
    let em, Fm = !1,
      bm = !1,
      Vm = !1,
      Dm = !1;
    const um = 1300,
      Pm = 3e3;
    let tm = 0,
      Jm = !1;
    const Am = new ym.e(ax);
    let Zm = !1,
      km = 0;
    const om = 2;
    let Sm = !1,
      Tm = !1,
      rm = !1;
    const dm = new Set,
      sm = new Set;

    function Gm() {
      return Fm
    }

    function fm() {
      return Zm
    }

    function hm() {
      return rm
    }

    function Um() {
      return (0, nm.H)() && !rm
    }

    function Nm(mm) {
      let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (mm !== rm) {
        rm = mm;
        for (const mm of [...sm]) mm(rm);
        xm && ax()
      }
    }

    function wm(mm) {
      return sm.add(mm), () => {
        sm.delete(mm)
      }
    }

    function Im() {
      (0, Ym.e)(gm.t.Menu, (0, nm.H)() ? 0 : gm.t.Menu)
    }

    function Em() {
      Zm = !1, km = 0, Im(), ax()
    }

    function Bm(mm) {
      return dm.add(mm), () => {
        dm.delete(mm)
      }
    }

    function pm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      bm = !1, mm !== Fm && (Fm = mm, Cm(), Vm = !Fm && Sm, Fm ? (qm(), Zm = !1, km = 0) : Um() && !Sm && (Zm = !0), Sm = !1, Fm && !Um() && Yx(), cx(xm), Vm && ax())
    }

    function lm(mm) {
      Tm = mm
    }

    function Mm() {
      return Tm
    }

    function im() {
      Jm = !0
    }

    function Wm() {
      Jm = !1, Am.start()
    }

    function jm() {
      document.fullscreenElement ? (Zm = !1, ax()) : Jm = !1
    }

    function qm() {
      Jm = !1, Am.cancel()
    }

    function zm() {
      return Jm || Am.isPending()
    }

    function Lm() {
      bm = !1, Dm || !0 !== (0, ym.i)() || (Dm = !0, em = setTimeout(Hm, um))
    }

    function Cm() {
      Dm = !1, clearTimeout(em), em = void 0
    }

    function Rm() {
      return (!bm || performance.now() - tm > Pm) && (bm = (0, cm.z)().lockPointer(), tm = performance.now()), bm
    }

    function Hm() {
      em = void 0, xx() && Qx() && Rm()
    }
    async function mx() {
      if ((0, ym.g)()) return;
      const mm = performance.now() + Pm;
      for (;
        (bm || zm() || void 0 !== em) && performance.now() < mm;) await (0, Xm.c)()
    }

    function xx() {
      return Um() && !Fm && !zm() && !Tm && !(0, am.k)()
    }

    function Qx() {
      return ((0, Km.e)(navigator.userAgent) ? Boolean(document.fullscreenElement) : Vm) || (0, ym.f)()
    }

    function ax() {
      Um() ? xx() && !Zm && Qx() && Rm() : Fm && !Sm && Yx()
    }

    function Xx() {
      Zm ? (0, ym.g)() ? gx() : km = om : ax()
    }

    function Ox() {
      km > 0 && 0 === --km && gx()
    }

    function nx() {
      km = 0
    }

    function gx() {
      xx() && !0 === (0, ym.i)() && Rm()
    }

    function Yx() {
      Sm = !0, (0, cm.z)().unlockPointer()
    }

    function vx() {
      bm = !1, Vm = !1, Cm(), qm(), Tm = !1, Zm = !1, km = 0, Sm = !1;
      const mm = Fm;
      Fm = !1, mm && cx(performance.now())
    }

    function cx(mm) {
      for (const xm of [...dm]) xm(Fm, mm);
      Om.k.LK("pointerLockUpdate", Fm)
    }
  },
  43273: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      g: () => um,
      i: () => Pm,
      k: () => Km,
      l: () => bm,
      n: () => Dm,
      o: () => em,
      p: () => cm,
      r: () => Fm,
      s: () => ym
    });
    var am = Qm(41929);
    const Xm = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let Om = null,
      nm = null,
      gm = null,
      Ym = Xm;

    function cm(mm) {
      Om = mm
    }

    function Km() {
      return Om
    }

    function ym(mm) {
      nm = mm, Ym = null === mm ? Xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm
    }

    function em() {
      return nm
    }

    function Fm(mm) {
      gm = mm
    }

    function bm() {
      return gm
    }

    function Vm() {
      var mm, xm;
      return !0 === (null === (mm = nm) || void 0 === mm || null === (xm = mm.currentViewer) || void 0 === xm ? void 0 : xm.inPlayback)
    }

    function Dm() {
      return Vm() || Ym.busy()
    }

    function um(mm, xm, Qm) {
      let Xm = "off";
      return !0 === (null === mm || void 0 === mm ? void 0 : mm.recording) ? Xm = "rec" : xm ? Xm = "busy" : !0 === (null === mm || void 0 === mm ? void 0 : mm.clipping) && (Xm = "clip"), "off" === Xm && 0 === Qm ? null : {
        recState: Xm,
        recorderMiB: Math.round(Qm / am.h)
      }
    }

    function Pm() {
      var mm, xm;
      return um(null !== (mm = null === (xm = nm) || void 0 === xm ? void 0 : xm.recorder.current) && void 0 !== mm ? mm : null, Ym.busy(), Ym.memoryBytes())
    }
  },
  44439: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym
    });
    var am = Qm(44448),
      Xm = Qm(42873);

    function Om(mm) {
      return {
        current: () => mm,
        watch: () => () => {}
      }
    }

    function nm() {}
    const gm = Object.freeze([0, 0, 0]),
      Ym = {
        states: {
          health: Om({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: Om({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: Om({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: Om({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: Om({}),
          creativeVisibility: Om({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: Om(null),
          heldItemAim: Om({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: Om(!1),
          gliderBoostFuel: Om(0),
          flight: Om({
            canFly: !1,
            flying: !1
          }),
          crafting: Om({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: Om({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: Om({}),
          fullInventory: Om(!1),
          crosshairTarget: Om({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: Om(!0),
          freeCamera: Om({
            allowed: !1,
            movesFly: !1
          }),
          replay: Om(null),
          replayEdits: Om(null),
          replayRecorder: Om(Xm.b),
          replayVideoExporting: Om(!1)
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
          selectHotbarSlot: nm,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: nm,
          setInventoryOpen: nm,
          changeIronChestPasskey: nm,
          dragReplayCamera: nm,
          applyTemporaryThirdPerson: nm,
          holdEmoteWheel: nm,
          recordFlyingMiddleText: nm,
          focusCrafting: nm,
          craftRecipe: () => ({
            YY: 0,
            ZY: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: nm,
          setShopOpen: nm,
          buyShopItem: nm,
          saveBedwarsQuickBuy: nm,
          setLobbyPromoShown: nm,
          lobbyManage: nm,
          sendChatMessage: () => !1,
          ignorePlayer: nm,
          reportPlayer: nm,
          reportWorldCodeChat: nm,
          requestDiscordReportKey: nm,
          reportLobbyOrGame: nm,
          playEmote: nm,
          updateMyCosmetic: nm,
          writeOnBoard: nm,
          writeBook: nm,
          writeNameTag: nm,
          setCustomLobbyBlock: nm,
          openIronChest: nm,
          sendCodeCollab: nm,
          clickCodeBlock: nm,
          bindCustomButtonKeys: nm,
          pressCustomButton: nm,
          moveReplayFreecam: nm,
          holdReplayFreecamVertical: nm,
          respawn: nm,
          wakeUp: nm,
          requestLeaderboard: nm,
          completeTask: nm,
          setServerCookie: nm,
          achievementRequest: nm,
          answerUiRequest: nm,
          chooseRewardedAd: nm,
          answerCreatorPurchase: nm,
          setCameraZoom: nm,
          setFreeCameraMovesFly: nm,
          setBlockHighlight: nm,
          setCrosshairInteractPrompt: nm,
          setLookSensitivity: nm,
          replayAction: nm,
          setReplayPlaying: nm,
          seekReplay: nm,
          setReplayCameraMode: nm,
          syncReplayCameraMode: nm,
          setReplayCameraKeyframe: nm,
          moveReplayCameraKeyframe: nm,
          deleteReplayCameraKeyframes: nm,
          setReplayPlaybackMark: nm,
          playReplayFromStart: nm,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: nm,
          exportReplayVideo: nm,
          toggleRecording: nm,
          saveClip: nm,
          setRecorderPrefs: nm,
          setReplayViewerOpen: nm
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => am.c,
          worldCodeAiGameState: () => am.f
        },
        lookups: {
          localPos: () => gm,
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
  44387: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Nm,
      F: () => rm,
      J: () => Sm,
      N: () => km,
      R: () => sm,
      S: () => Jm,
      V: () => Am,
      X: () => Dm,
      Z: () => Tm,
      bb: () => fm,
      e: () => Xm,
      eb: () => bm,
      f: () => Um,
      i: () => hm,
      ib: () => Im,
      l: () => Gm,
      lb: () => Pm,
      m: () => Fm,
      pb: () => um,
      q: () => Vm,
      s: () => dm,
      tb: () => tm,
      w: () => wm,
      xb: () => Zm,
      y: () => om
    });
    var am = Qm(4765);
    const Xm = {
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

    function Om(mm, xm) {
      return !ArrayBuffer.isView(mm) || mm instanceof DataView ? Array.isArray(mm) ? mm.map((mm => xm(mm))) : mm : Array.from(mm, (mm => xm(mm)))
    }

    function nm(mm) {
      if ("string" !== typeof mm) return mm;
      for (let xm = 0; xm < mm.length; xm++) {
        const Qm = mm.charCodeAt(xm);
        if (Qm >= 55296 && Qm <= 57343) return Ym.decode(gm.encode(mm))
      }
      return mm
    }
    const gm = new TextEncoder,
      Ym = new TextDecoder;

    function cm(mm) {
      return mm
    }
    let Km;

    function ym(mm) {
      return null === mm || "object" !== typeof mm ? mm : [nm(mm.policy), nm(mm.dg)]
    }

    function em(mm) {
      return null === mm || "object" !== typeof mm ? mm : [Om(mm.sQ, cm), Om(mm.Lg, cm)]
    }

    function Fm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.DK), nm(xm.uK)];
      var xm
    }

    function bm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.id, xm.accepted];
      var xm
    }

    function Vm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.tn, nm(xm.Jn), xm.Zn, nm(xm.Tn), xm.Gn, xm.hn, xm.ZK, nm(xm.kK), nm(xm.oK)];
      var xm
    }

    function Dm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jY, cm), xm.qY];
      var xm
    }

    function um(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.EK, (mm => nm(mm))), nm(xm.BK), xm.pK];
      var xm
    }

    function Pm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [Om(xm.jn, cm), nm(xm.qn), nm(xm.zn), xm.Ln];
      var xm
    }

    function tm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.CQ), nm(xm.RQ)];
      var xm
    }

    function Jm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.tY)];
      var xm
    }

    function Am(mm) {
      return nm(mm)
    }

    function Zm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.aK), nm(xm.XK), nm(xm.policy), nm(xm.dg), Om(xm.nK, (mm => nm(mm)))];
      var xm
    }

    function km(mm) {
      return ym(mm)
    }

    function om(mm) {
      return ym(mm)
    }

    function Sm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.AK)];
      var xm
    }

    function Tm(mm) {
      return mm
    }

    function rm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.vY), nm(xm.cY)];
      var xm
    }

    function dm(mm) {
      return nm(mm)
    }

    function sm(mm) {
      return em(mm)
    }

    function Gm(mm) {
      return em(mm)
    }

    function fm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.og)];
      var xm
    }

    function hm(mm) {
      return (Km ??= (0, am.f)().map((mm => mm.name)), Km).map((xm => {
        return "string" === typeof(Qm = mm[xm]) ? nm(Qm) : Om(Qm, cm);
        var Qm
      }))
    }

    function Um(mm) {
      return nm(mm)
    }

    function Nm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.dY), nm(xm.sY)];
      var xm
    }

    function wm(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [nm(xm.XY), xm.accepted, xm.OY];
      var xm
    }

    function Im(mm) {
      return null === (xm = mm) || "object" !== typeof xm ? xm : [xm.PK, xm.tK, xm.JK];
      var xm
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);