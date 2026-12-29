export const id = 335;
export const ids = [335];
export const modules = {
  44446: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      i: () => Vh
    });
    const xh = "The world isn't loaded, so no blocks can be seen.",
      Vh = "The world isn't loaded, so nothing in it can be seen."
  },
  44587: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => zh,
      E: () => qh,
      G: () => Zb,
      J: () => gh,
      K: () => Dh,
      N: () => ch,
      O: () => Nh,
      Q: () => uh,
      R: () => xb,
      S: () => Bb,
      T: () => sh,
      d: () => Vb,
      e: () => Mh,
      f: () => Sh,
      g: () => kb,
      h: () => eh,
      i: () => Gh,
      k: () => Ph,
      o: () => yh,
      q: () => ah,
      r: () => jh,
      s: () => Jh,
      w: () => Uh,
      y: () => Fh
    });
    var xh = Bh(1851),
      Vh = Bh(1123),
      kh = Bh(23),
      Oh = Bh(1578),
      vh = Bh(4835),
      Zh = Bh(8185),
      Rh = Bh(8378),
      nh = Bh(971),
      oh = Bh(6939);
    let Wh, Th = !1,
      Hh = !1,
      th = !1,
      fh = !1;
    const Xh = 1300,
      Kh = 3e3;
    let mh = 0,
      wh = !1;
    const lh = new oh.e(Bb);
    let Ch = !1,
      ih = 0;
    const Yh = 2;
    let Qh = !1,
      Lh = !1,
      ph = !1;
    const dh = new Set,
      Ih = new Set;

    function Jh() {
      return Th
    }

    function Sh() {
      return Ch
    }

    function ah() {
      return ph
    }

    function Nh() {
      return (0, Oh.E)() && !ph
    }

    function gh(hh) {
      let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (hh !== ph) {
        ph = hh;
        for (const hh of [...Ih]) hh(ph);
        bh && Bb()
      }
    }

    function Fh(hh) {
      return Ih.add(hh), () => {
        Ih.delete(hh)
      }
    }

    function sh() {
      (0, Zh.e)(vh.z.Menu, (0, Oh.E)() ? 0 : vh.z.Menu)
    }

    function qh() {
      Ch = !1, ih = 0, sh(), Bb()
    }

    function zh(hh) {
      return dh.add(hh), () => {
        dh.delete(hh)
      }
    }

    function ch(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
      Hh = !1, hh !== Th && (Th = hh, Ah(), th = !Th && Qh, Th ? (Ph(), Ch = !1, ih = 0) : Nh() && !Qh && (Ch = !0), Qh = !1, Th && !Nh() && vb(), Rb(bh), th && Bb())
    }

    function Dh(hh) {
      Lh = hh
    }

    function jh() {
      return Lh
    }

    function eh() {
      wh = !0
    }

    function Gh() {
      wh = !1, lh.start()
    }

    function yh() {
      document.fullscreenElement ? (Ch = !1, Bb()) : wh = !1
    }

    function Ph() {
      wh = !1, lh.cancel()
    }

    function rh() {
      return wh || lh.isPending()
    }

    function Uh() {
      Hh = !1, fh || !0 !== (0, oh.n)() || (fh = !0, Wh = setTimeout(Eh, Xh))
    }

    function Ah() {
      fh = !1, clearTimeout(Wh), Wh = void 0
    }

    function Mh() {
      return (!Hh || performance.now() - mh > Kh) && (Hh = (0, Rh.B)().lockPointer(), mh = performance.now()), Hh
    }

    function Eh() {
      Wh = void 0, hb() && bb() && Mh()
    }
    async function uh() {
      if ((0, oh.j)()) return;
      const hh = performance.now() + Kh;
      for (;
        (Hh || rh() || void 0 !== Wh) && performance.now() < hh;) await (0, Vh.g)()
    }

    function hb() {
      return Nh() && !Th && !rh() && !Lh && !(0, xh.i)()
    }

    function bb() {
      return ((0, nh.d)(navigator.userAgent) ? Boolean(document.fullscreenElement) : th) || (0, oh.f)()
    }

    function Bb() {
      Nh() ? hb() && !Ch && bb() && Mh() : Th && !Qh && vb()
    }

    function xb() {
      Ch ? (0, oh.j)() ? Ob() : ih = Yh : Bb()
    }

    function Vb() {
      ih > 0 && 0 === --ih && Ob()
    }

    function kb() {
      ih = 0
    }

    function Ob() {
      hb() && !0 === (0, oh.n)() && Mh()
    }

    function vb() {
      Qh = !0, (0, Rh.B)().unlockPointer()
    }

    function Zb() {
      Hh = !1, th = !1, Ah(), Ph(), Lh = !1, Ch = !1, ih = 0, Qh = !1;
      const hh = Th;
      Th = !1, hh && Rb(performance.now())
    }

    function Rb(hh) {
      for (const bh of [...dh]) bh(Th, hh);
      kh.i.OW("pointerLockUpdate", Th)
    }
  },
  43273: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => th,
      g: () => fh,
      k: () => Xh,
      o: () => nh,
      p: () => Hh,
      s: () => Wh,
      v: () => Rh,
      w: () => Th,
      y: () => oh
    });
    var xh = Bh(41996);
    const Vh = {
      memoryBytes: () => 0,
      busy: () => !1
    };
    let kh = null,
      Oh = null,
      vh = null,
      Zh = Vh;

    function Rh(hh) {
      kh = hh
    }

    function nh() {
      return kh
    }

    function oh(hh) {
      Oh = hh, Zh = null === hh ? Vh : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh
    }

    function Wh() {
      return Oh
    }

    function Th(hh) {
      vh = hh
    }

    function Hh() {
      return vh
    }

    function th() {
      var hh, bh;
      return !0 === (null === (hh = Oh) || void 0 === hh || null === (bh = hh.currentViewer) || void 0 === bh ? void 0 : bh.inPlayback)
    }

    function fh(hh, bh, Bh) {
      let Vh = "off";
      return !0 === (null === hh || void 0 === hh ? void 0 : hh.recording) ? Vh = "rec" : bh ? Vh = "busy" : !0 === (null === hh || void 0 === hh ? void 0 : hh.clipping) && (Vh = "clip"), "off" === Vh && 0 === Bh ? null : {
        recState: Vh,
        recorderMiB: Math.round(Bh / xh.c)
      }
    }

    function Xh() {
      var hh, bh;
      return fh(null !== (hh = null === (bh = Oh) || void 0 === bh ? void 0 : bh.recorder.current) && void 0 !== hh ? hh : null, Zh.busy(), Zh.memoryBytes())
    }
  },
  44440: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh
    });
    var xh = Bh(44446),
      Vh = Bh(42923);

    function kh(hh) {
      return {
        current: () => hh,
        watch: () => () => {}
      }
    }

    function Oh() {}
    const vh = Object.freeze([0, 0, 0]),
      Zh = {
        states: {
          health: kh({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: kh({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: kh({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: kh({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: kh({}),
          creativeVisibility: kh({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: kh(null),
          heldItemAim: kh({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: kh(!1),
          gliderBoostFuel: kh(0),
          flight: kh({
            canFly: !1,
            flying: !1
          }),
          crafting: kh({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: kh({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: kh({}),
          fullInventory: kh(!1),
          crosshairTarget: kh({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: kh(!0),
          freeCamera: kh({
            allowed: !1,
            movesFly: !1
          }),
          replay: kh(null),
          replayEdits: kh(null),
          replayRecorder: kh(Vh.e),
          replayVideoExporting: kh(!1)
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
          selectHotbarSlot: Oh,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: Oh,
          setInventoryOpen: Oh,
          changeIronChestPasskey: Oh,
          dragReplayCamera: Oh,
          applyTemporaryThirdPerson: Oh,
          holdEmoteWheel: Oh,
          recordFlyingMiddleText: Oh,
          focusCrafting: Oh,
          craftRecipe: () => ({
            qZ: 0,
            LZ: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: Oh,
          setShopOpen: Oh,
          buyShopItem: Oh,
          saveBedwarsQuickBuy: Oh,
          setLobbyPromoShown: Oh,
          lobbyManage: Oh,
          sendChatMessage: () => !1,
          ignorePlayer: Oh,
          reportPlayer: Oh,
          reportWorldCodeChat: Oh,
          requestDiscordReportKey: Oh,
          reportLobbyOrGame: Oh,
          playEmote: Oh,
          updateMyCosmetic: Oh,
          writeOnBoard: Oh,
          writeBook: Oh,
          writeNameTag: Oh,
          setCustomLobbyBlock: Oh,
          openIronChest: Oh,
          sendCodeCollab: Oh,
          clickCodeBlock: Oh,
          bindCustomButtonKeys: Oh,
          pressCustomButton: Oh,
          moveReplayFreecam: Oh,
          holdReplayFreecamVertical: Oh,
          respawn: Oh,
          wakeUp: Oh,
          requestLeaderboard: Oh,
          completeTask: Oh,
          setServerCookie: Oh,
          achievementRequest: Oh,
          answerUiRequest: Oh,
          chooseRewardedAd: Oh,
          answerCreatorPurchase: Oh,
          setCameraZoom: Oh,
          setFreeCameraMovesFly: Oh,
          setBlockHighlight: Oh,
          setCrosshairInteractPrompt: Oh,
          setLookSensitivity: Oh,
          replayAction: Oh,
          setReplayPlaying: Oh,
          seekReplay: Oh,
          setReplayCameraMode: Oh,
          syncReplayCameraMode: Oh,
          setReplayCameraKeyframe: Oh,
          moveReplayCameraKeyframe: Oh,
          deleteReplayCameraKeyframes: Oh,
          setReplayPlaybackMark: Oh,
          playReplayFromStart: Oh,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: Oh,
          exportReplayVideo: Oh,
          toggleRecording: Oh,
          saveClip: Oh,
          setRecorderPrefs: Oh,
          setReplayViewerOpen: Oh
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => xh.e,
          worldCodeAiGameState: () => xh.i
        },
        lookups: {
          localPos: () => vh,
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
  44393: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Qh,
      E: () => ih,
      I: () => Ih,
      J: () => wh,
      N: () => lh,
      Q: () => fh,
      R: () => Lh,
      T: () => Sh,
      W: () => Hh,
      _: () => sh,
      c: () => Vh,
      cb: () => Kh,
      d: () => Nh,
      g: () => ah,
      gb: () => Xh,
      j: () => Jh,
      jb: () => mh,
      k: () => Th,
      nb: () => Ch,
      o: () => th,
      q: () => dh,
      s: () => Fh,
      v: () => Yh,
      x: () => gh,
      z: () => ph
    });
    var xh = Bh(4579);
    const Vh = {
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

    function kh(hh, bh) {
      return !ArrayBuffer.isView(hh) || hh instanceof DataView ? Array.isArray(hh) ? hh.map((hh => bh(hh))) : hh : Array.from(hh, (hh => bh(hh)))
    }

    function Oh(hh) {
      if ("string" !== typeof hh) return hh;
      for (let bh = 0; bh < hh.length; bh++) {
        const Bh = hh.charCodeAt(bh);
        if (Bh >= 55296 && Bh <= 57343) return Zh.decode(vh.encode(hh))
      }
      return hh
    }
    const vh = new TextEncoder,
      Zh = new TextDecoder;

    function Rh(hh) {
      return hh
    }
    let nh;

    function oh(hh) {
      return null === hh || "object" !== typeof hh ? hh : [Oh(hh.policy), Oh(hh.lZ)]
    }

    function Wh(hh) {
      return null === hh || "object" !== typeof hh ? hh : [kh(hh.yk, Rh), kh(hh.fZ, Rh)]
    }

    function Th(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.kv), Oh(bh.Ov)];
      var bh
    }

    function Hh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.id, bh.accepted];
      var bh
    }

    function th(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Zx, Oh(bh.Rx), bh.nx, Oh(bh.Tx), bh.mx, bh.wx, bh.iR, Oh(bh.YR), Oh(bh.QR)];
      var bh
    }

    function fh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.CZ, Rh), bh.iZ];
      var bh
    }

    function Xh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.Zv, (hh => Oh(hh))), Oh(bh.Rv), bh.nv];
      var bh
    }

    function Kh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [kh(bh.jZ, Rh), Oh(bh.eZ), Oh(bh.GZ), bh.yZ];
      var bh
    }

    function mh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.RV), Oh(bh.nV)];
      var bh
    }

    function wh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.EZ)];
      var bh
    }

    function lh(hh) {
      return Oh(hh)
    }

    function Ch(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.pZ), Oh(bh.dZ), Oh(bh.policy), Oh(bh.lZ), kh(bh.IZ, (hh => Oh(hh)))];
      var bh
    }

    function ih(hh) {
      return oh(hh)
    }

    function Yh(hh) {
      return oh(hh)
    }

    function Qh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.vv)];
      var bh
    }

    function Lh(hh) {
      return hh
    }

    function ph(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.JZ), Oh(bh.SZ)];
      var bh
    }

    function dh(hh) {
      return Oh(hh)
    }

    function Ih(hh) {
      return Wh(hh)
    }

    function Jh(hh) {
      return Wh(hh)
    }

    function Sh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.bW)];
      var bh
    }

    function ah(hh) {
      return (nh ??= (0, xh.e)().map((hh => hh.name)), nh).map((bh => {
        return "string" === typeof(Bh = hh[bh]) ? Oh(Bh) : kh(Bh, Rh);
        var Bh
      }))
    }

    function Nh(hh) {
      return Oh(hh)
    }

    function gh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.ov), Oh(bh.Wv)];
      var bh
    }

    function Fh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [Oh(bh.Sv), bh.accepted, bh.av];
      var bh
    }

    function sh(hh) {
      return null === (bh = hh) || "object" !== typeof bh ? bh : [bh.Tv, bh.Hv, bh.tv];
      var bh
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);