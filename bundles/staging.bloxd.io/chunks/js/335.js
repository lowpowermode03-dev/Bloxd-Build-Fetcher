export const id = 335;
export const ids = [335];
export const modules = {
  44512: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw
    });
    const sw = "The world isn't loaded, so no blocks can be seen.",
      Kw = "The world isn't loaded, so nothing in it can be seen."
  },
  44639: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => rw,
      E: () => Sd,
      H: () => hw,
      J: () => Qw,
      L: () => kw,
      P: () => jw,
      Q: () => wd,
      R: () => Kd,
      T: () => sd,
      X: () => uw,
      b: () => od,
      c: () => Lw,
      f: () => aw,
      g: () => vd,
      k: () => zw,
      m: () => ew,
      n: () => Fw,
      p: () => Gw,
      q: () => Aw,
      r: () => Rw,
      s: () => iw,
      t: () => Xw,
      v: () => qw,
      z: () => lw
    });
    var sw = xw(1963),
      Kw = xw(1195),
      ow = xw(17),
      vw = xw(1688),
      Ow = xw(4964),
      Ww = xw(8301),
      Sw = xw(8507),
      Cw = xw(1041),
      Hw = xw(7032);
    let bw, mw = !1,
      Dw = !1,
      Yw = !1,
      tw = !1;
    const Mw = 1300,
      nw = 3e3;
    let Vw = 0,
      Iw = !1;
    const Nw = new Hw.c(sd);
    let Pw = !1,
      yw = 0;
    const Ew = 2;
    let fw = !1,
      Jw = !1,
      pw = !1;
    const Tw = new Set,
      Uw = new Set;

    function iw() {
      return mw
    }

    function aw() {
      return Pw
    }

    function Aw() {
      return pw
    }

    function jw() {
      return (0, vw.F)() && !pw
    }

    function hw(ww) {
      let dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ww !== pw) {
        pw = ww;
        for (const ww of [...Uw]) ww(pw);
        dw && sd()
      }
    }

    function qw(ww) {
      return Uw.add(ww), () => {
        Uw.delete(ww)
      }
    }

    function uw() {
      (0, Ww.j)(Ow.v.Menu, (0, vw.F)() ? 0 : Ow.v.Menu)
    }

    function rw() {
      Pw = !1, yw = 0, uw(), sd()
    }

    function lw(ww) {
      return Tw.add(ww), () => {
        Tw.delete(ww)
      }
    }

    function kw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Dw = !1, ww !== mw && (mw = ww, Bw(), Yw = !mw && fw, mw ? (Fw(), Pw = !1, yw = 0) : jw() && !fw && (Pw = !0), fw = !1, mw && !jw() && Wd(), Cd(dw), Yw && sd())
    }

    function Qw(ww) {
      Jw = ww
    }

    function Rw() {
      return Jw
    }

    function zw() {
      Iw = !0
    }

    function ew() {
      Iw = !1, Nw.start()
    }

    function Gw() {
      document.fullscreenElement ? (Pw = !1, sd()) : Iw = !1
    }

    function Fw() {
      Iw = !1, Nw.cancel()
    }

    function Zw() {
      return Iw || Nw.isPending()
    }

    function Xw() {
      Dw = !1, tw || !0 !== (0, Hw.m)() || (tw = !0, bw = setTimeout(gw, Mw))
    }

    function Bw() {
      tw = !1, clearTimeout(bw), bw = void 0
    }

    function Lw() {
      return (!Dw || performance.now() - Vw > nw) && (Dw = (0, Sw.P)().lockPointer(), Vw = performance.now()), Dw
    }

    function gw() {
      bw = void 0, dd() && xd() && Lw()
    }
    async function wd() {
      if ((0, Hw.i)()) return;
      const ww = performance.now() + nw;
      for (;
        (Dw || Zw() || void 0 !== bw) && performance.now() < ww;) await (0, Kw.f)()
    }

    function dd() {
      return jw() && !mw && !Zw() && !Jw && !(0, sw.i)()
    }

    function xd() {
      return ((0, Cw.f)(navigator.userAgent) ? Boolean(document.fullscreenElement) : Yw) || (0, Hw.g)()
    }

    function sd() {
      jw() ? dd() && !Pw && xd() && Lw() : mw && !fw && Wd()
    }

    function Kd() {
      Pw ? (0, Hw.i)() ? Od() : yw = Ew : sd()
    }

    function od() {
      yw > 0 && 0 === --yw && Od()
    }

    function vd() {
      yw = 0
    }

    function Od() {
      dd() && !0 === (0, Hw.m)() && Lw()
    }

    function Wd() {
      fw = !0, (0, Sw.P)().unlockPointer()
    }

    function Sd() {
      Dw = !1, Yw = !1, Bw(), Fw(), Jw = !1, Pw = !1, yw = 0, fw = !1;
      const ww = mw;
      mw = !1, ww && Cd(performance.now())
    }

    function Cd(ww) {
      for (const dw of [...Tw]) dw(mw, ww);
      ow.m.Mb("pointerLockUpdate", mw)
    }
  },
  43340: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Yw,
      d: () => tw,
      h: () => Mw,
      k: () => Cw,
      l: () => Dw,
      p: () => bw,
      t: () => Sw,
      x: () => mw,
      y: () => Hw
    });
    var sw = xw(42094);
    const Kw = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let ow = null,
      vw = null,
      Ow = null,
      Ww = Kw;

    function Sw(ww) {
      ow = ww
    }

    function Cw() {
      return ow
    }

    function Hw(ww) {
      vw = ww, Ww = null === ww ? Kw : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw
    }

    function bw() {
      return vw
    }

    function mw(ww) {
      Ow = ww
    }

    function Dw() {
      return Ow
    }

    function Yw() {
      var ww, dw;
      return !0 === (null === (ww = vw) || void 0 === ww || null === (dw = ww.currentViewer) || void 0 === dw ? void 0 : dw.inPlayback)
    }

    function tw(ww, dw, xw) {
      let Kw = "off";
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.recording) ? Kw = "rec" : dw ? Kw = "busy" : !0 === (null === ww || void 0 === ww ? void 0 : ww.clipping) && (Kw = "clip"), "off" === Kw && 0 === xw ? null : {
        recState: Kw,
        recorderMiB: Math.round(xw / sw.e)
      }
    }

    function Mw() {
      var ww, dw;
      return tw(null !== (ww = null === (dw = vw) || void 0 === dw ? void 0 : dw.recorder.current) && void 0 !== ww ? ww : null, Ww.busy(), Ww.memoryBytes())
    }
  },
  44507: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww
    });
    var sw = xw(44512),
      Kw = xw(42973);

    function ow(ww) {
      return {
        current: () => ww,
        watch: () => () => {}
      }
    }

    function vw() {}
    const Ow = Object.freeze([0, 0, 0]),
      Ww = {
        states: {
          health: ow({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ow({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ow({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ow({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ow({}),
          creativeVisibility: ow({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ow(null),
          heldItemAim: ow({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: ow(!1),
          gliderBoostFuel: ow(0),
          flight: ow({
            canFly: !1,
            flying: !1
          }),
          crafting: ow({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ow({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ow({}),
          fullInventory: ow(!1),
          crosshairTarget: ow({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ow(!0),
          freeCamera: ow({
            allowed: !1,
            movesFly: !1
          }),
          replay: ow(null),
          replayEdits: ow(null),
          replayRecorder: ow(Kw.e),
          replayVideoExporting: ow(!1)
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
          selectHotbarSlot: vw,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: vw,
          setInventoryOpen: vw,
          changeIronChestPasskey: vw,
          dragReplayCamera: vw,
          applyTemporaryThirdPerson: vw,
          holdEmoteWheel: vw,
          recordFlyingMiddleText: vw,
          focusCrafting: vw,
          craftRecipe: () => ({
            vS: 0,
            ZW: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: vw,
          setShopOpen: vw,
          buyShopItem: vw,
          saveBedwarsQuickBuy: vw,
          setLobbyPromoShown: vw,
          lobbyManage: vw,
          sendChatMessage: () => !1,
          ignorePlayer: vw,
          reportPlayer: vw,
          reportWorldCodeChat: vw,
          requestDiscordReportKey: vw,
          reportLobbyOrGame: vw,
          playEmote: vw,
          updateMyCosmetic: vw,
          writeOnBoard: vw,
          writeBook: vw,
          writeNameTag: vw,
          setCustomLobbyBlock: vw,
          openIronChest: vw,
          sendCodeCollab: vw,
          clickCodeBlock: vw,
          bindCustomButtonKeys: vw,
          pressCustomButton: vw,
          moveReplayFreecam: vw,
          holdReplayFreecamVertical: vw,
          respawn: vw,
          wakeUp: vw,
          requestLeaderboard: vw,
          completeTask: vw,
          setServerCookie: vw,
          achievementRequest: vw,
          answerUiRequest: vw,
          chooseRewardedAd: vw,
          answerCreatorPurchase: vw,
          setCameraZoom: vw,
          setFreeCameraMovesFly: vw,
          setBlockHighlight: vw,
          setCrosshairInteractPrompt: vw,
          setLookSensitivity: vw,
          replayAction: vw,
          setReplayPlaying: vw,
          seekReplay: vw,
          setReplayCameraMode: vw,
          syncReplayCameraMode: vw,
          setReplayCameraKeyframe: vw,
          moveReplayCameraKeyframe: vw,
          deleteReplayCameraKeyframes: vw,
          setReplayPlaybackMark: vw,
          playReplayFromStart: vw,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: vw,
          exportReplayVideo: vw,
          toggleRecording: vw,
          saveClip: vw,
          setRecorderPrefs: vw,
          setReplayViewerOpen: vw
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => sw.b,
          worldCodeAiGameState: () => sw.e
        },
        lookups: {
          localPos: () => Ow,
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
  44449: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => pw,
      D: () => fw,
      H: () => yw,
      I: () => Uw,
      J: () => Iw,
      M: () => Nw,
      Q: () => tw,
      U: () => Jw,
      Y: () => aw,
      ab: () => Dw,
      e: () => Kw,
      eb: () => uw,
      f: () => jw,
      h: () => Aw,
      hb: () => nw,
      j: () => iw,
      l: () => mw,
      lb: () => Mw,
      ob: () => Vw,
      p: () => Yw,
      pb: () => Pw,
      q: () => Tw,
      s: () => qw,
      w: () => Ew,
      y: () => hw
    });
    var sw = xw(4727);
    const Kw = {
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

    function ow(ww, dw) {
      return !ArrayBuffer.isView(ww) || ww instanceof DataView ? Array.isArray(ww) ? ww.map((ww => dw(ww))) : ww : Array.from(ww, (ww => dw(ww)))
    }

    function vw(ww) {
      if ("string" !== typeof ww) return ww;
      for (let dw = 0; dw < ww.length; dw++) {
        const xw = ww.charCodeAt(dw);
        if (xw >= 55296 && xw <= 57343) return Ww.decode(Ow.encode(ww))
      }
      return ww
    }
    const Ow = new TextEncoder,
      Ww = new TextDecoder;

    function Sw(ww) {
      return ww
    }
    let Cw;

    function Hw(ww) {
      return null === ww || "object" !== typeof ww ? ww : [vw(ww.policy), vw(ww.RW)]
    }

    function bw(ww) {
      return null === ww || "object" !== typeof ww ? ww : [ow(ww.bv, Sw), ow(ww.uW, Sw)]
    }

    function mw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.yO), vw(dw.EO)];
      var dw
    }

    function Dw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [dw.id, dw.accepted];
      var dw
    }

    function Yw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [dw.Ms, vw(dw.Vs), dw.Is, vw(dw.ys), dw.Us, dw.hs, dw.BS, vw(dw.LS), vw(dw.gS)];
      var dw
    }

    function tw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [ow(dw.zW, Sw), dw.eW];
      var dw
    }

    function Mw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [ow(dw.JO, (ww => vw(ww))), vw(dw.pO), dw.UO];
      var dw
    }

    function nw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [ow(dw.CS, Sw), vw(dw.HS), vw(dw.bS), dw.mS];
      var dw
    }

    function Vw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.nK), vw(dw.VK)];
      var dw
    }

    function Iw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.nS)];
      var dw
    }

    function Nw(ww) {
      return vw(ww)
    }

    function Pw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.XW), vw(dw.BW), vw(dw.policy), vw(dw.RW), ow(dw.LW, (ww => vw(ww)))];
      var dw
    }

    function yw(ww) {
      return Hw(ww)
    }

    function Ew(ww) {
      return Hw(ww)
    }

    function fw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.fO)];
      var dw
    }

    function Jw(ww) {
      return ww
    }

    function pw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.gW), vw(dw.wS)];
      var dw
    }

    function Tw(ww) {
      return vw(ww)
    }

    function Uw(ww) {
      return bw(ww)
    }

    function iw(ww) {
      return bw(ww)
    }

    function aw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.mb)];
      var dw
    }

    function Aw(ww) {
      return (Cw ??= (0, sw.d)().map((ww => ww.name)), Cw).map((dw => {
        return "string" === typeof(xw = ww[dw]) ? vw(xw) : ow(xw, Sw);
        var xw
      }))
    }

    function jw(ww) {
      return vw(ww)
    }

    function hw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.iO), vw(dw.aO)];
      var dw
    }

    function qw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [vw(dw.gO), dw.accepted, dw.wW];
      var dw
    }

    function uw(ww) {
      return null === (dw = ww) || "object" !== typeof dw ? dw : [dw.AO, dw.jO, dw.hO];
      var dw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);