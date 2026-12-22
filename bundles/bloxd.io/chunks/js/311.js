export const id = 311;
export const ids = [311];
export const modules = {
  44116: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      e: () => VF
    });
    const EF = "The world isn't loaded, so no blocks can be seen.",
      VF = "The world isn't loaded, so nothing in it can be seen."
  },
  44063: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => GF,
      d: () => QF,
      e: () => vF,
      g: () => eF
    });
    var EF = yF(22),
      VF = yF(44070),
      UF = yF(41917),
      ZF = yF(44074),
      pF = yF(44061),
      uF = yF(44080),
      HF = yF(44092);

    function NF(FF) {
      var LF, yF;
      const EF = (0, UF.h)();
      return EF ? null === (LF = (0, VF.b)(EF.api, FF[0], FF[1], FF[2])) || void 0 === LF || null === (yF = LF.persisted) || void 0 === yF ? void 0 : yF.shared : void 0
    }

    function rF(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }
    const AF = new Map;
    let CF = null,
      JF = 0;

    function GF() {
      return JF
    }

    function eF(FF) {
      const LF = null !== CF && CF.key === rF(FF.pos) ? CF.type : null;
      if (null === LF) return FF;
      let yF = null;
      if ("Iron" === LF) {
        const {
          cachedPasskey: LF,
          ...EF
        } = bF(FF.pos);
        yF = {
          Zp: null !== LF && void 0 !== LF ? LF : [0, 0, 0, 0],
          ...EF
        }
      }
      return {
        ...FF,
        type: LF,
        ironChest: yF
      }
    }

    function bF(FF) {
      const LF = NF(FF),
        yF = null === LF || void 0 === LF ? void 0 : LF.ownerDbId,
        EF = function(FF) {
          var LF;
          let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NF(FF);
          const EF = rF(FF),
            VF = AF.get(EF);
          return VF ? VF.lastOpened < (null !== (LF = null === yF || void 0 === yF ? void 0 : yF.passkeyLastUpdated) && void 0 !== LF ? LF : 0) ? (AF.delete(EF), null) : [...VF.Zp] : null
        }(FF, LF);
      return void 0 === yF ? {
        cachedPasskey: EF
      } : {
        ownerDbId: yF,
        cachedPasskey: EF
      }
    }(0, HF.l)(ZF.b, (FF => {
      const LF = (0, uF.g)(ZF.b, FF);
      if (!(0, uF.c)(LF) || LF.nL) return;
      if (JF++, !LF.fL || null === LF.kL) return void(CF = null);
      const yF = rF(LF.kL);
      CF = {
        key: yF,
        type: LF.XL
      }, null !== LF.PL && AF.set(yF, {
        Zp: [...LF.PL],
        lastOpened: Date.now()
      })
    })), (0, HF.h)((() => {
      AF.clear(), CF = null, JF++
    })), (0, HF.k)((() => {
      EF.j.Hr("gameConnectionResumed"), null !== CF && (CF = null, JF++, EF.j.Hr("chestToggleFromServer", !1, !0))
    }));
    const vF = {
        boardEditRequested: {
          watch: FF => (0, EF.l)("EditBoard", (LF => {
            let {
              pos: yF
            } = LF;
            if (null === yF) return void FF(null);
            const EF = (0, UF.h)(),
              VF = (0, UF.x)();
            EF && VF && FF(VF.readBoardToEdit(EF.api, EF.chunks, yF))
          }))
        },
        ironChestOpenRequested: {
          watch: FF => (0, EF.l)("OpenIronChest", (LF => {
            let {
              pos: yF
            } = LF;
            FF(function(FF) {
              return {
                pos: FF,
                ...bF(FF)
              }
            }(yF))
          }))
        }
      },
      QF = {
        writeOnBoard(FF) {
          var LF;
          let {
            pos: yF,
            text: EF,
            bu: VF,
            textSize: ZF
          } = FF;
          null === (LF = (0, UF.h)()) || void 0 === LF || LF.send(pF.d.UpdateBoard, (0, pF._)({
            Gu: yF,
            eu: EF,
            bu: VF,
            vu: ZF
          }))
        },
        writeBook(FF) {
          var LF;
          let {
            pages: yF,
            title: EF,
            published: VF
          } = FF;
          null === (LF = (0, UF.h)()) || void 0 === LF || LF.send(pF.d.UpdateBook, (0, pF.ab)({
            lN: yF,
            ON: EF,
            jN: VF
          }))
        },
        writeNameTag(FF) {
          var LF;
          null === (LF = (0, UF.h)()) || void 0 === LF || LF.send(pF.d.UpdateNameTag, FF)
        },
        setCustomLobbyBlock(FF) {
          let {
            pos: LF,
            blockName: yF
          } = FF;
          const EF = (0, UF.x)(),
            VF = (0, UF.h)();
          EF && VF && VF.send(pF.d.SetCustomLobbyBlock, (0, pF.S)({
            Hp: EF.blockIdOf(yF),
            pp: LF
          }))
        }
      }
  },
  44106: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => rF,
      f: () => ZF,
      i: () => NF
    });
    var EF = yF(44048),
      VF = yF(7739),
      UF = yF(41917);

    function ZF() {
      var FF;
      const LF = null === (FF = (0, UF.h)()) || void 0 === FF ? void 0 : FF.api.localId;
      return void 0 === LF || LF === EF.Wc ? null : String(LF)
    }
    const pF = new Set;
    let uF = null;

    function HF() {
      const FF = (0, UF.h)();
      if (null === FF) return;
      let LF = null;
      for (const EF of pF) try {
        EF.follow(FF)
      } catch (yF) {
        LF ??= {
          error: yF
        }
      }
      if (null !== LF) throw LF.error
    }

    function NF(FF) {
      let LF = null,
        yF = null,
        EF = !1;
      const ZF = {
        follow(VF) {
          if (EF || VF === LF) return;
          const UF = yF;
          if (LF = VF, yF = null, null === UF || void 0 === UF || UF(), EF) return;
          const ZF = FF(VF);
          EF ? ZF() : yF = ZF
        }
      };
      pF.add(ZF), uF ??= (0, VF.y)(HF);
      const NF = () => {
          var FF;
          (EF = !0, pF.delete(ZF), 0 === pF.size) && (null === (FF = uF) || void 0 === FF || FF(), uF = null);
          const VF = yF;
          LF = null, yF = null, null === VF || void 0 === VF || VF()
        },
        rF = (0, UF.h)();
      if (null !== rF) try {
        ZF.follow(rF)
      } catch (AF) {
        throw NF(), AF
      }
      return NF
    }

    function rF(FF, LF, yF) {
      return {
        current: () => {
          const yF = (0, UF.h)();
          return null === yF ? LF : FF(yF)()
        },
        watch: LF => NF((EF => {
          const VF = FF(EF);
          let UF = VF();
          return LF(UF), yF((() => {
            const FF = VF();
            FF !== UF && (UF = FF, LF(FF))
          }))
        }))
      }
    }
  },
  44097: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF
    });
    var EF = yF(41917),
      VF = yF(44106),
      UF = yF(44113);

    function ZF() {
      var FF, LF;
      return null !== (FF = null === (LF = (0, EF.h)()) || void 0 === LF ? void 0 : LF.itemBridgeSources) && void 0 !== FF ? FF : UF.b
    }

    function pF(FF) {
      return {
        current: () => ZF().states[FF].current(),
        watch: LF => (0, VF.i)((yF => {
          const EF = yF.itemBridgeSources.states[FF];
          return LF(EF.current()), EF.watch(LF)
        }))
      }
    }

    function uF(FF) {
      return {
        watch: LF => (0, VF.i)((yF => yF.itemBridgeSources.events[FF].watch(LF)))
      }
    }
    const HF = {
      states: {
        inventory: pF("inventory"),
        hotbar: pF("hotbar"),
        crafting: pF("crafting"),
        heldItemAim: pF("heldItemAim")
      },
      events: {
        hotbarSlotRequested: uF("hotbarSlotRequested"),
        hotbarScrolled: uF("hotbarScrolled"),
        numberKeyPressed: uF("numberKeyPressed"),
        inventoryDropRequested: uF("inventoryDropRequested"),
        chestToggled: uF("chestToggled"),
        chestRefreshed: uF("chestRefreshed"),
        inventorySynced: uF("inventorySynced"),
        enchantingTableOpened: uF("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: FF => ZF().commands.selectHotbarSlot(FF),
        removeInventoryItem: FF => ZF().commands.removeInventoryItem(FF),
        swapInventorySlots: FF => ZF().commands.swapInventorySlots(FF),
        moveInventoryItem: FF => ZF().commands.moveInventoryItem(FF),
        quickMoveInventoryItem: FF => ZF().commands.quickMoveInventoryItem(FF),
        closeChest: FF => ZF().commands.closeChest(FF),
        focusCrafting: FF => ZF().commands.focusCrafting(FF),
        craftRecipe: FF => ZF().commands.craftRecipe(FF),
        salvageItem: FF => ZF().commands.salvageItem(FF),
        enchantItem: FF => ZF().commands.enchantItem(FF)
      },
      queries: {
        enchantingOffer: FF => ZF().queries.enchantingOffer(FF)
      }
    }
  },
  44113: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF
    });
    var EF = yF(44116),
      VF = yF(42555);

    function UF(FF) {
      return {
        current: () => FF,
        watch: () => () => {}
      }
    }

    function ZF() {}
    const pF = Object.freeze([0, 0, 0]),
      uF = {
        states: {
          health: UF({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: UF({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: UF({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: UF({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: UF({}),
          creativeVisibility: UF({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: UF(null),
          heldItemAim: UF({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: UF(!1),
          gliderBoostFuel: UF(0),
          flight: UF({
            canFly: !1,
            flying: !1
          }),
          crafting: UF({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: UF({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: UF({}),
          fullInventory: UF(!1),
          crosshairTarget: UF({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: UF(!0),
          freeCamera: UF({
            allowed: !1,
            movesFly: !1
          }),
          replay: UF(null),
          replayEdits: UF(null),
          replayRecorder: UF(VF.b),
          replayVideoExporting: UF(!1)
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
          selectHotbarSlot: ZF,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: ZF,
          setInventoryOpen: ZF,
          changeIronChestPasskey: ZF,
          dragReplayCamera: ZF,
          applyTemporaryThirdPerson: ZF,
          holdEmoteWheel: ZF,
          recordFlyingMiddleText: ZF,
          focusCrafting: ZF,
          craftRecipe: () => ({
            xZ: 0,
            ku: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: ZF,
          setShopOpen: ZF,
          buyShopItem: ZF,
          saveBedwarsQuickBuy: ZF,
          setLobbyPromoShown: ZF,
          lobbyManage: ZF,
          sendChatMessage: () => !1,
          ignorePlayer: ZF,
          reportPlayer: ZF,
          reportWorldCodeChat: ZF,
          requestDiscordReportKey: ZF,
          reportLobbyOrGame: ZF,
          playEmote: ZF,
          updateMyCosmetic: ZF,
          writeOnBoard: ZF,
          writeBook: ZF,
          writeNameTag: ZF,
          setCustomLobbyBlock: ZF,
          openIronChest: ZF,
          sendCodeCollab: ZF,
          clickCodeBlock: ZF,
          bindCustomButtonKeys: ZF,
          pressCustomButton: ZF,
          moveReplayFreecam: ZF,
          holdReplayFreecamVertical: ZF,
          respawn: ZF,
          wakeUp: ZF,
          requestLeaderboard: ZF,
          completeTask: ZF,
          setServerCookie: ZF,
          achievementRequest: ZF,
          answerUiRequest: ZF,
          chooseRewardedAd: ZF,
          answerCreatorPurchase: ZF,
          setCameraZoom: ZF,
          setFreeCameraMovesFly: ZF,
          setBlockHighlight: ZF,
          setCrosshairInteractPrompt: ZF,
          setLookSensitivity: ZF,
          replayAction: ZF,
          setReplayPlaying: ZF,
          seekReplay: ZF,
          setReplayCameraMode: ZF,
          syncReplayCameraMode: ZF,
          setReplayCameraKeyframe: ZF,
          moveReplayCameraKeyframe: ZF,
          deleteReplayCameraKeyframes: ZF,
          setReplayPlaybackMark: ZF,
          playReplayFromStart: ZF,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: ZF,
          exportReplayVideo: ZF,
          toggleRecording: ZF,
          saveClip: ZF,
          setRecorderPrefs: ZF,
          setReplayViewerOpen: ZF
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => EF.b,
          worldCodeAiGameState: () => EF.e
        },
        lookups: {
          localPos: () => pF,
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
  44053: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => gF,
      g: () => qF,
      h: () => fF,
      i: () => RF,
      k: () => wF
    });
    var EF = yF(44121),
      VF = yF(419),
      UF = yF(2669),
      ZF = yF(2679),
      pF = yF(6283),
      uF = yF(42561),
      HF = yF(1765),
      NF = yF(41917),
      rF = yF(7639),
      AF = yF(4195),
      CF = yF(44061),
      JF = yF(44063),
      GF = yF(44097);
    let eF = null;

    function bF(FF) {
      const LF = new Map,
        yF = yF => {
          if ("string" !== typeof yF) return;
          let EF = LF.get(yF);
          return void 0 === EF && (EF = FF(yF), void 0 !== EF && LF.set(yF, EF)), EF
        };
      return new Proxy({}, {
        get: (FF, LF) => yF(LF),
        has: (FF, LF) => void 0 !== yF(LF)
      })
    }

    function vF(FF) {
      const LF = (0, pF.e)(FF);
      return void 0 !== LF && (0, pF.h)(LF) === FF
    }

    function QF(FF) {
      var LF;
      const yF = null === (LF = (0, NF.h)()) || void 0 === LF ? void 0 : LF.tables;
      if (void 0 === yF || !vF(FF)) return;
      const EF = {
          displayName: yF.getDisplayName(FF)
        },
        VF = yF.getItemStat(FF, "description");
      void 0 !== VF && null !== VF && (EF.description = VF);
      const {
        rootName: UF
      } = yF.getMetaInfo(FF);
      UF !== FF && (EF.rootName = UF);
      const ZF = yF.getItemStat(FF, "armourReduction");
      return void 0 !== ZF && null !== ZF && (EF.armourReduction = ZF), EF
    }(0, NF.A)((FF => {
      eF = FF
    }));
    const MF = (0, ZF.g)("DisplayName", "Description");

    function wF() {
      return Boolean(UF.c.get("useInventory") && UF.c.get("useFullInventory"))
    }
    let aF = null;
    const RF = {
        inventory: function() {
          const FF = GF.e.states.inventory;
          let LF = null;
          const yF = FF => {
            var yF;
            return null === FF.chest ? FF : ((null === (yF = LF) || void 0 === yF ? void 0 : yF.from) === FF && LF.chestVersion === (0, JF.b)() || (LF = {
              from: FF,
              chestVersion: (0, JF.b)(),
              view: {
                ...FF,
                chest: (0, JF.g)(FF.chest)
              }
            }), LF.view)
          };
          return {
            current: () => yF(FF.current()),
            watch: LF => FF.watch((FF => {
              LF(yF(FF))
            }))
          }
        }(),
        crafting: GF.e.states.crafting,
        stationItems: {
          current() {
            var FF;
            return (null === (FF = aF) || void 0 === FF ? void 0 : FF.namesVersion) !== (0, pF.l)() && (aF = {
              namesVersion: (0, pF.l)(),
              items: {
                enchantable: bF((FF => {
                  const LF = (0, pF.e)(FF);
                  return void 0 !== LF && null !== eF && eF.enchantmentPerksOf(LF).length > 0 || void 0
                })),
                salvageable: bF((FF => !(!vF(FF) || null === (0, uF.c)(FF)) || void 0))
              }
            }), aF.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let FF = null;
          const LF = () => {
            var LF;
            return (null === (LF = FF) || void 0 === LF ? void 0 : LF.namesVersion) !== (0, pF.l)() && (FF = {
              namesVersion: (0, pF.l)(),
              infos: bF(QF)
            }), FF.infos
          };
          return {
            current: LF,
            watch: yF => (0, ZF.t)((EF => {
              EF.some(MF) && (FF = null, yF(LF()))
            }))
          }
        }(),
        creativeVisibility: (0, ZF.l)((function() {
          const FF = {};
          for (const VF of null !== (LF = null === (yF = eF) || void 0 === yF ? void 0 : yF.creativeItemIds()) && void 0 !== LF ? LF : []) {
            var LF, yF, ZF, uF;
            const HF = (0, pF.h)(VF);
            if (void 0 === HF) continue;
            const NF = null !== (ZF = UF.c.get((0, EF.i)(HF, "showInCreativeInven"))) && void 0 !== ZF ? ZF : null === (uF = eF) || void 0 === uF ? void 0 : uF.showInCreativeInvenOf(VF);
            "boolean" === typeof NF && (FF[HF] = NF)
          }
          return {
            publicLobby: (0, VF.v)((0, HF.b)().lobbyName),
            shownInGame: FF
          }
        }), ["connectedGameChanged"], (0, ZF.g)("ShowInCreativeInven")),
        fullInventory: (0, ZF.l)(wF, [], (0, ZF.i)("useInventory", "useFullInventory"))
      },
      qF = {
        inventoryDropRequested: GF.e.events.inventoryDropRequested,
        chestToggled: GF.e.events.chestToggled,
        chestRefreshed: GF.e.events.chestRefreshed,
        inventorySynced: GF.e.events.inventorySynced,
        enchantingTableOpened: GF.e.events.enchantingTableOpened
      },
      gF = {
        removeInventoryItem: GF.e.commands.removeInventoryItem,
        swapInventorySlots: GF.e.commands.swapInventorySlots,
        moveInventoryItem: GF.e.commands.moveInventoryItem,
        quickMoveInventoryItem: GF.e.commands.quickMoveInventoryItem,
        closeChest: GF.e.commands.closeChest,
        setInventoryOpen(FF) {
          (0, rF.e)(AF.s.InventoryOpen, FF ? AF.s.InventoryOpen : 0)
        },
        focusCrafting: GF.e.commands.focusCrafting,
        craftRecipe: GF.e.commands.craftRecipe,
        salvageItem: GF.e.commands.salvageItem,
        enchantItem: GF.e.commands.enchantItem,
        changeIronChestPasskey(FF) {
          var LF;
          let {
            pos: yF,
            Zp: EF
          } = FF;
          null === (LF = (0, NF.h)()) || void 0 === LF || LF.send(CF.d.ChangeIronChestPasskey, (0, CF.m)({
            kL: yF,
            Zp: EF
          }))
        },
        openIronChest(FF) {
          var LF;
          let {
            pos: yF,
            Zp: EF
          } = FF;
          null === (LF = (0, NF.h)()) || void 0 === LF || LF.send(CF.d.OpenIronChest, (0, CF.L)({
            kL: yF,
            Zp: EF
          }))
        }
      },
      fF = {
        enchantingOffer: GF.e.queries.enchantingOffer
      }
  },
  44070: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      e: () => uF,
      f: () => pF
    });
    var EF = yF(1533),
      VF = yF(44048);
    const UF = new TextDecoder,
      ZF = new TextEncoder;

    function pF(FF, LF) {
      const yF = FF.queries.entityName(LF);
      if (yF === VF.Ac) return;
      const ZF = FF.memoryData(FF.scratch(), 4 + yF, 4, "entity_name's answer");
      if (!ZF) return;
      const pF = ZF.getUint32(0, !0),
        uF = UF.decode(new Uint8Array(ZF.buffer, ZF.byteOffset + 4, yF));
      return (0, EF.e)(uF, !1, pF === VF.Ld ? null : pF)
    }

    function uF(FF, LF, yF) {
      const EF = ZF.encode(yF);
      if (EF.length > VF.xb) return !1;
      const UF = FF.memoryView(Uint8Array, FF.scratch(), EF.length, "has_effect's name");
      return !!UF && (UF.set(EF), 1 === FF.queries.hasEffect(LF, EF.length))
    }

    function HF(FF, LF, yF, EF) {
      const ZF = FF.queries.blockData(LF, yF, EF);
      if (ZF === VF.Ac) return;
      const pF = FF.memoryView(Uint8Array, FF.scratch(), ZF, "block_data's answer");
      return pF ? JSON.parse(UF.decode(pF)) : void 0
    }
  },
  41883: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      f: () => NF,
      i: () => ZF,
      m: () => VF,
      p: () => pF,
      q: () => HF
    });
    class EF extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function VF(FF) {
      return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
    }
    const UF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function ZF(FF) {
      var LF;
      return FF instanceof WebAssembly.RuntimeError || FF instanceof EF || VF(FF) && UF.test(null !== (LF = FF.stack) && void 0 !== LF ? LF : "")
    }

    function pF(FF, LF) {
      if (ZF(FF)) throw FF;
      console.error(LF, FF)
    }

    function uF(FF, LF, yF, VF, UF) {
      if (LF % VF !== 0 || LF + yF > FF.byteLength) throw new EF(`${UF}: ${yF} bytes at ${LF}, ${VF}-aligned, outside ${FF.byteLength} bytes of memory`)
    }

    function HF(FF, LF, yF, EF, VF) {
      return 0 === yF ? null : (uF(LF, yF, EF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, VF), new FF(LF, yF, EF))
    }

    function NF(FF, LF, yF, EF, VF) {
      return 0 === LF ? null : (uF(FF, LF, yF, EF, VF), new DataView(FF, LF, yF))
    }
  },
  41917: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => rF,
      D: () => JF,
      d: () => EF,
      f: () => bF,
      h: () => GF,
      l: () => eF,
      p: () => AF,
      t: () => CF,
      x: () => NF
    });
    class EF extends Error {
      constructor(FF) {
        super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
          cause: FF
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
      }
    }
    let VF = null,
      UF = null,
      ZF = null;
    const pF = [];
    let uF = null;

    function HF(FF, LF) {
      try {
        FF(LF)
      } catch (yF) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", yF)
      }
    }

    function NF() {
      return uF
    }

    function rF(FF) {
      null === uF ? pF.push(FF) : HF(FF, uF)
    }

    function AF(FF) {
      return VF ??= Promise.all([yF.e(100), yF.e(133), yF.e(221), yF.e(104), yF.e(259), yF.e(162), yF.e(303), yF.e(288), yF.e(131), yF.e(343), yF.e(344), yF.e(109), yF.e(110), yF.e(285), yF.e(166), yF.e(263), yF.e(58), yF.e(122), yF.e(345), yF.e(331), yF.e(302), yF.e(346), yF.e(80)]).then((() => yF(45379))).then((LF => {
        LF.loadAudio(FF), uF = LF;
        for (const FF of pF.splice(0)) HF(FF, LF);
        return LF
      })).catch((FF => {
        throw VF = null, FF
      })), VF
    }
    async function CF(FF, LF) {
      try {
        const yF = await AF(FF);
        await yF.loadClientGame(LF)
      } catch (yF) {
        throw new EF(yF)
      }
    }

    function JF(FF, LF) {
      UF = {
        running: FF,
        shell: LF
      }
    }

    function GF() {
      return ZF
    }
    async function eF(FF) {
      const LF = UF;
      if ((null === LF || void 0 === LF ? void 0 : LF.running) !== FF) throw new Error("the core's session has ended");
      const yF = await AF(LF.shell.audio).catch((FF => {
        throw new EF(FF)
      }));
      if (null !== ZF) return ZF;
      if (UF !== LF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
      if (ZF = yF.startGameHost(FF, LF.shell), null === ZF) throw new Error("the core's shared tables didn't read, so the game can't start");
      return ZF
    }

    function bF() {
      null !== ZF && (null !== uF ? uF.endGameHost(ZF) : ZF.closeGame()), ZF = null, UF = null
    }
  },
  44121: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF,
      i: () => pF
    });
    var EF = yF(439),
      VF = yF(9769);
    const UF = new Set(VF.i),
      ZF = new Map;

    function pF(FF, LF) {
      let yF = ZF.get(LF);
      void 0 === yF && (yF = new Map, ZF.set(LF, yF));
      let VF = yF.get(FF);
      return void 0 === VF && (VF = `${FF}${(0,EF.q)(LF)}`, yF.set(FF, VF)), VF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);