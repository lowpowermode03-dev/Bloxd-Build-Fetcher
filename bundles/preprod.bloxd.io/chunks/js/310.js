export const id = 310;
export const ids = [310];
export const modules = {
  44008: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => iV
    });
    const kV = "The world isn't loaded, so no blocks can be seen.",
      iV = "The world isn't loaded, so nothing in it can be seen."
  },
  43961: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => RV,
      e: () => wV,
      g: () => YV,
      i: () => eV
    });
    var kV = FV(27),
      iV = FV(43963),
      lV = FV(41823),
      fV = FV(43966),
      KV = FV(43954),
      yV = FV(43970),
      IV = FV(43980);

    function dV(VV) {
      var GV, FV;
      const kV = (0, lV.g)();
      return kV ? null === (GV = (0, iV.e)(kV.api, VV[0], VV[1], VV[2])) || void 0 === GV || null === (FV = GV.persisted) || void 0 === FV ? void 0 : FV.shared : void 0
    }

    function XV(VV) {
      return `${VV[0]},${VV[1]},${VV[2]}`
    }
    const MV = new Map;
    let LV = null,
      jV = 0;

    function RV() {
      return jV
    }

    function eV(VV) {
      const GV = null !== LV && LV.key === XV(VV.pos) ? LV.type : null;
      if (null === GV) return VV;
      let FV = null;
      if ("Iron" === GV) {
        const {
          cachedPasskey: GV,
          ...kV
        } = gV(VV.pos);
        FV = {
          WK: null !== GV && void 0 !== GV ? GV : [0, 0, 0, 0],
          ...kV
        }
      }
      return {
        ...VV,
        type: GV,
        ironChest: FV
      }
    }

    function gV(VV) {
      const GV = dV(VV),
        FV = null === GV || void 0 === GV ? void 0 : GV.ownerDbId,
        kV = function(VV) {
          var GV;
          let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dV(VV);
          const kV = XV(VV),
            iV = MV.get(kV);
          return iV ? iV.lastOpened < (null !== (GV = null === FV || void 0 === FV ? void 0 : FV.passkeyLastUpdated) && void 0 !== GV ? GV : 0) ? (MV.delete(kV), null) : [...iV.WK] : null
        }(VV, GV);
      return void 0 === FV ? {
        cachedPasskey: kV
      } : {
        ownerDbId: FV,
        cachedPasskey: kV
      }
    }(0, IV.o)(fV.d, (VV => {
      const GV = (0, yV.h)(fV.d, VV);
      if (!(0, yV.d)(GV) || GV.nG) return;
      if (jV++, !GV.WG || null === GV.PG) return void(LV = null);
      const FV = XV(GV.PG);
      LV = {
        key: FV,
        type: GV.SG
      }, null !== GV.HG && MV.set(FV, {
        WK: [...GV.HG],
        lastOpened: Date.now()
      })
    })), (0, IV.i)((() => {
      MV.clear(), LV = null, jV++
    })), (0, IV.l)((() => {
      kV.i.wX("gameConnectionResumed"), null !== LV && (LV = null, jV++, kV.i.wX("chestToggleFromServer", !1, !0))
    }));
    const YV = {
        boardEditRequested: {
          watch: VV => (0, kV.m)("EditBoard", (GV => {
            let {
              pos: FV
            } = GV;
            if (null === FV) return void VV(null);
            const kV = (0, lV.g)(),
              iV = (0, lV.u)();
            kV && iV && VV(iV.readBoardToEdit(kV.api, kV.chunks, FV))
          }))
        },
        ironChestOpenRequested: {
          watch: VV => (0, kV.m)("OpenIronChest", (GV => {
            let {
              pos: FV
            } = GV;
            VV(function(VV) {
              return {
                pos: VV,
                ...gV(VV)
              }
            }(FV))
          }))
        }
      },
      wV = {
        writeOnBoard(VV) {
          var GV;
          let {
            pos: FV,
            text: kV,
            Rf: iV,
            textSize: fV
          } = VV;
          null === (GV = (0, lV.g)()) || void 0 === GV || GV.send(KV.e.UpdateBoard, (0, KV.ab)({
            Lf: FV,
            jf: kV,
            Rf: iV,
            ef: fV
          }))
        },
        writeBook(VV) {
          var GV;
          let {
            pages: FV,
            title: kV,
            published: iV
          } = VV;
          null === (GV = (0, lV.g)()) || void 0 === GV || GV.send(KV.e.UpdateBook, (0, KV.bb)({
            Pf: FV,
            Hf: kV,
            nf: iV
          }))
        },
        writeNameTag(VV) {
          var GV;
          null === (GV = (0, lV.g)()) || void 0 === GV || GV.send(KV.e.UpdateNameTag, VV)
        },
        setCustomLobbyBlock(VV) {
          let {
            pos: GV,
            blockName: FV
          } = VV;
          const kV = (0, lV.u)(),
            iV = (0, lV.g)();
          kV && iV && iV.send(KV.e.SetCustomLobbyBlock, (0, KV.P)({
            Af: kV.blockIdOf(FV),
            qf: GV
          }))
        }
      }
  },
  43996: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV,
      e: () => fV,
      f: () => dV
    });
    var kV = FV(43945),
      iV = FV(7847),
      lV = FV(41823);

    function fV() {
      var VV;
      const GV = null === (VV = (0, lV.g)()) || void 0 === VV ? void 0 : VV.api.localId;
      return void 0 === GV || GV === kV.Uc ? null : String(GV)
    }
    const KV = new Set;
    let yV = null;

    function IV() {
      const VV = (0, lV.g)();
      if (null === VV) return;
      let GV = null;
      for (const kV of KV) try {
        kV.follow(VV)
      } catch (FV) {
        GV ??= {
          error: FV
        }
      }
      if (null !== GV) throw GV.error
    }

    function dV(VV) {
      let GV = null,
        FV = null,
        kV = !1;
      const fV = {
        follow(iV) {
          if (kV || iV === GV) return;
          const lV = FV;
          if (GV = iV, FV = null, null === lV || void 0 === lV || lV(), kV) return;
          const fV = VV(iV);
          kV ? fV() : FV = fV
        }
      };
      KV.add(fV), yV ??= (0, iV.s)(IV);
      const dV = () => {
          var VV;
          (kV = !0, KV.delete(fV), 0 === KV.size) && (null === (VV = yV) || void 0 === VV || VV(), yV = null);
          const iV = FV;
          GV = null, FV = null, null === iV || void 0 === iV || iV()
        },
        XV = (0, lV.g)();
      if (null !== XV) try {
        fV.follow(XV)
      } catch (MV) {
        throw dV(), MV
      }
      return dV
    }

    function XV(VV, GV, FV) {
      return {
        current: () => {
          const FV = (0, lV.g)();
          return null === FV ? GV : VV(FV)()
        },
        watch: GV => dV((kV => {
          const iV = VV(kV);
          let lV = iV();
          return GV(lV), FV((() => {
            const VV = iV();
            VV !== lV && (lV = VV, GV(VV))
          }))
        }))
      }
    }
  },
  43988: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => IV
    });
    var kV = FV(41823),
      iV = FV(43996),
      lV = FV(44004);

    function fV() {
      var VV, GV;
      return null !== (VV = null === (GV = (0, kV.g)()) || void 0 === GV ? void 0 : GV.itemBridgeSources) && void 0 !== VV ? VV : lV.c
    }

    function KV(VV) {
      return {
        current: () => fV().states[VV].current(),
        watch: GV => (0, iV.f)((FV => {
          const kV = FV.itemBridgeSources.states[VV];
          return GV(kV.current()), kV.watch(GV)
        }))
      }
    }

    function yV(VV) {
      return {
        watch: GV => (0, iV.f)((FV => FV.itemBridgeSources.events[VV].watch(GV)))
      }
    }
    const IV = {
      states: {
        inventory: KV("inventory"),
        hotbar: KV("hotbar"),
        crafting: KV("crafting"),
        heldItemAim: KV("heldItemAim")
      },
      events: {
        hotbarSlotRequested: yV("hotbarSlotRequested"),
        hotbarScrolled: yV("hotbarScrolled"),
        numberKeyPressed: yV("numberKeyPressed"),
        inventoryDropRequested: yV("inventoryDropRequested"),
        chestToggled: yV("chestToggled"),
        chestRefreshed: yV("chestRefreshed"),
        inventorySynced: yV("inventorySynced"),
        enchantingTableOpened: yV("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: VV => fV().commands.selectHotbarSlot(VV),
        removeInventoryItem: VV => fV().commands.removeInventoryItem(VV),
        swapInventorySlots: VV => fV().commands.swapInventorySlots(VV),
        moveInventoryItem: VV => fV().commands.moveInventoryItem(VV),
        quickMoveInventoryItem: VV => fV().commands.quickMoveInventoryItem(VV),
        closeChest: VV => fV().commands.closeChest(VV),
        focusCrafting: VV => fV().commands.focusCrafting(VV),
        craftRecipe: VV => fV().commands.craftRecipe(VV),
        salvageItem: VV => fV().commands.salvageItem(VV),
        enchantItem: VV => fV().commands.enchantItem(VV)
      },
      queries: {
        enchantingOffer: VV => fV().queries.enchantingOffer(VV)
      }
    }
  },
  44004: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV
    });
    var kV = FV(44008),
      iV = FV(42451);

    function lV(VV) {
      return {
        current: () => VV,
        watch: () => () => {}
      }
    }

    function fV() {}
    const KV = Object.freeze([0, 0, 0]),
      yV = {
        states: {
          health: lV({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: lV({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: lV({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: lV({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: lV({}),
          creativeVisibility: lV({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: lV(null),
          heldItemAim: lV({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: lV(!1),
          gliderBoostFuel: lV(0),
          flight: lV({
            canFly: !1,
            flying: !1
          }),
          crafting: lV({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: lV({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: lV({}),
          fullInventory: lV(!1),
          crosshairTarget: lV({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: lV(!0),
          freeCamera: lV({
            allowed: !1,
            movesFly: !1
          }),
          replay: lV(null),
          replayEdits: lV(null),
          replayRecorder: lV(iV.e),
          replayVideoExporting: lV(!1)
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
          selectHotbarSlot: fV,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: fV,
          setInventoryOpen: fV,
          changeIronChestPasskey: fV,
          dragReplayCamera: fV,
          applyTemporaryThirdPerson: fV,
          holdEmoteWheel: fV,
          recordFlyingMiddleText: fV,
          focusCrafting: fV,
          craftRecipe: () => ({
            sd: 0,
            Df: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: fV,
          setShopOpen: fV,
          buyShopItem: fV,
          saveBedwarsQuickBuy: fV,
          setLobbyPromoShown: fV,
          lobbyManage: fV,
          sendChatMessage: () => !1,
          ignorePlayer: fV,
          reportPlayer: fV,
          reportWorldCodeChat: fV,
          requestDiscordReportKey: fV,
          reportLobbyOrGame: fV,
          playEmote: fV,
          updateMyCosmetic: fV,
          writeOnBoard: fV,
          writeBook: fV,
          writeNameTag: fV,
          setCustomLobbyBlock: fV,
          openIronChest: fV,
          sendCodeCollab: fV,
          clickCodeBlock: fV,
          bindCustomButtonKeys: fV,
          pressCustomButton: fV,
          moveReplayFreecam: fV,
          holdReplayFreecamVertical: fV,
          respawn: fV,
          wakeUp: fV,
          requestLeaderboard: fV,
          completeTask: fV,
          setServerCookie: fV,
          achievementRequest: fV,
          answerUiRequest: fV,
          chooseRewardedAd: fV,
          answerCreatorPurchase: fV,
          setCameraZoom: fV,
          setFreeCameraMovesFly: fV,
          setBlockHighlight: fV,
          setCrosshairInteractPrompt: fV,
          setLookSensitivity: fV,
          replayAction: fV,
          setReplayPlaying: fV,
          seekReplay: fV,
          setReplayCameraMode: fV,
          syncReplayCameraMode: fV,
          setReplayCameraKeyframe: fV,
          moveReplayCameraKeyframe: fV,
          deleteReplayCameraKeyframes: fV,
          setReplayPlaybackMark: fV,
          playReplayFromStart: fV,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: fV,
          exportReplayVideo: fV,
          toggleRecording: fV,
          saveClip: fV,
          setRecorderPrefs: fV,
          setReplayViewerOpen: fV
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => kV.d,
          worldCodeAiGameState: () => kV.h
        },
        lookups: {
          localPos: () => KV,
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
  43949: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => TV,
      g: () => AV,
      k: () => cV,
      o: () => qV,
      s: () => OV
    });
    var kV = FV(44016),
      iV = FV(786),
      lV = FV(2674),
      fV = FV(2682),
      KV = FV(6317),
      yV = FV(42459),
      IV = FV(1837),
      dV = FV(41823),
      XV = FV(7735),
      MV = FV(4268),
      LV = FV(43954),
      jV = FV(43961),
      RV = FV(43988);
    let eV = null;

    function gV(VV) {
      const GV = new Map,
        FV = FV => {
          if ("string" !== typeof FV) return;
          let kV = GV.get(FV);
          return void 0 === kV && (kV = VV(FV), void 0 !== kV && GV.set(FV, kV)), kV
        };
      return new Proxy({}, {
        get: (VV, GV) => FV(GV),
        has: (VV, GV) => void 0 !== FV(GV)
      })
    }

    function YV(VV) {
      const GV = (0, KV.b)(VV);
      return void 0 !== GV && (0, KV.f)(GV) === VV
    }

    function wV(VV) {
      var GV;
      const FV = null === (GV = (0, dV.g)()) || void 0 === GV ? void 0 : GV.tables;
      if (void 0 === FV || !YV(VV)) return;
      const kV = {
          displayName: FV.getDisplayName(VV)
        },
        iV = FV.getItemStat(VV, "description");
      void 0 !== iV && null !== iV && (kV.description = iV);
      const {
        rootName: lV
      } = FV.getMetaInfo(VV);
      lV !== VV && (kV.rootName = lV);
      const fV = FV.getItemStat(VV, "armourReduction");
      return void 0 !== fV && null !== fV && (kV.armourReduction = fV), kV
    }(0, dV.y)((VV => {
      eV = VV
    }));
    const oV = (0, fV.e)("DisplayName", "Description");

    function OV() {
      return Boolean(lV.b.get("useInventory") && lV.b.get("useFullInventory"))
    }
    let tV = null;
    const qV = {
        inventory: function() {
          const VV = RV.d.states.inventory;
          let GV = null;
          const FV = VV => {
            var FV;
            return null === VV.chest ? VV : ((null === (FV = GV) || void 0 === FV ? void 0 : FV.from) === VV && GV.chestVersion === (0, jV.c)() || (GV = {
              from: VV,
              chestVersion: (0, jV.c)(),
              view: {
                ...VV,
                chest: (0, jV.i)(VV.chest)
              }
            }), GV.view)
          };
          return {
            current: () => FV(VV.current()),
            watch: GV => VV.watch((VV => {
              GV(FV(VV))
            }))
          }
        }(),
        crafting: RV.d.states.crafting,
        stationItems: {
          current() {
            var VV;
            return (null === (VV = tV) || void 0 === VV ? void 0 : VV.namesVersion) !== (0, KV.i)() && (tV = {
              namesVersion: (0, KV.i)(),
              items: {
                enchantable: gV((VV => {
                  const GV = (0, KV.b)(VV);
                  return void 0 !== GV && null !== eV && eV.enchantmentPerksOf(GV).length > 0 || void 0
                })),
                salvageable: gV((VV => !(!YV(VV) || null === (0, yV.c)(VV)) || void 0))
              }
            }), tV.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let VV = null;
          const GV = () => {
            var GV;
            return (null === (GV = VV) || void 0 === GV ? void 0 : GV.namesVersion) !== (0, KV.i)() && (VV = {
              namesVersion: (0, KV.i)(),
              infos: gV(wV)
            }), VV.infos
          };
          return {
            current: GV,
            watch: FV => (0, fV.o)((kV => {
              kV.some(oV) && (VV = null, FV(GV()))
            }))
          }
        }(),
        creativeVisibility: (0, fV.j)((function() {
          const VV = {};
          for (const iV of null !== (GV = null === (FV = eV) || void 0 === FV ? void 0 : FV.creativeItemIds()) && void 0 !== GV ? GV : []) {
            var GV, FV, fV, yV;
            const IV = (0, KV.f)(iV);
            if (void 0 === IV) continue;
            const dV = null !== (fV = lV.b.get((0, kV.f)(IV, "showInCreativeInven"))) && void 0 !== fV ? fV : null === (yV = eV) || void 0 === yV ? void 0 : yV.showInCreativeInvenOf(iV);
            "boolean" === typeof dV && (VV[IV] = dV)
          }
          return {
            publicLobby: (0, iV.B)((0, IV.b)().lobbyName),
            shownInGame: VV
          }
        }), ["connectedGameChanged"], (0, fV.e)("ShowInCreativeInven")),
        fullInventory: (0, fV.j)(OV, [], (0, fV.h)("useInventory", "useFullInventory"))
      },
      AV = {
        inventoryDropRequested: RV.d.events.inventoryDropRequested,
        chestToggled: RV.d.events.chestToggled,
        chestRefreshed: RV.d.events.chestRefreshed,
        inventorySynced: RV.d.events.inventorySynced,
        enchantingTableOpened: RV.d.events.enchantingTableOpened
      },
      TV = {
        removeInventoryItem: RV.d.commands.removeInventoryItem,
        swapInventorySlots: RV.d.commands.swapInventorySlots,
        moveInventoryItem: RV.d.commands.moveInventoryItem,
        quickMoveInventoryItem: RV.d.commands.quickMoveInventoryItem,
        closeChest: RV.d.commands.closeChest,
        setInventoryOpen(VV) {
          (0, XV.l)(MV.w.InventoryOpen, VV ? MV.w.InventoryOpen : 0)
        },
        focusCrafting: RV.d.commands.focusCrafting,
        craftRecipe: RV.d.commands.craftRecipe,
        salvageItem: RV.d.commands.salvageItem,
        enchantItem: RV.d.commands.enchantItem,
        changeIronChestPasskey(VV) {
          var GV;
          let {
            pos: FV,
            WK: kV
          } = VV;
          null === (GV = (0, dV.g)()) || void 0 === GV || GV.send(LV.e.ChangeIronChestPasskey, (0, LV.l)({
            PG: FV,
            WK: kV
          }))
        },
        openIronChest(VV) {
          var GV;
          let {
            pos: FV,
            WK: kV
          } = VV;
          null === (GV = (0, dV.g)()) || void 0 === GV || GV.send(LV.e.OpenIronChest, (0, LV.H)({
            PG: FV,
            WK: kV
          }))
        }
      },
      cV = {
        enchantingOffer: RV.d.queries.enchantingOffer
      }
  },
  43963: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => IV,
      f: () => yV,
      g: () => KV
    });
    var kV = FV(1634),
      iV = FV(43945);
    const lV = new TextDecoder,
      fV = new TextEncoder;

    function KV(VV, GV) {
      const FV = VV.queries.entityName(GV);
      if (FV === iV.Ec) return;
      const fV = VV.memoryData(VV.scratch(), 4 + FV, 4, "entity_name's answer");
      if (!fV) return;
      const KV = fV.getUint32(0, !0),
        yV = lV.decode(new Uint8Array(fV.buffer, fV.byteOffset + 4, FV));
      return (0, kV.d)(yV, !1, KV === iV.Hd ? null : KV)
    }

    function yV(VV, GV, FV) {
      const kV = fV.encode(FV);
      if (kV.length > iV.Fb) return !1;
      const lV = VV.memoryView(Uint8Array, VV.scratch(), kV.length, "has_effect's name");
      return !!lV && (lV.set(kV), 1 === VV.queries.hasEffect(GV, kV.length))
    }

    function IV(VV, GV, FV, kV) {
      const fV = VV.queries.blockData(GV, FV, kV);
      if (fV === iV.Ec) return;
      const KV = VV.memoryView(Uint8Array, VV.scratch(), fV, "block_data's answer");
      return KV ? JSON.parse(lV.decode(KV)) : void 0
    }
  },
  41782: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => dV,
      i: () => fV,
      m: () => iV,
      p: () => KV,
      r: () => IV
    });
    class kV extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function iV(VV) {
      return VV instanceof RangeError && /call stack/i.test(VV.message) || VV instanceof Error && "InternalError" === VV.name && /recursion/i.test(VV.message)
    }
    const lV = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function fV(VV) {
      var GV;
      return VV instanceof WebAssembly.RuntimeError || VV instanceof kV || iV(VV) && lV.test(null !== (GV = VV.stack) && void 0 !== GV ? GV : "")
    }

    function KV(VV, GV) {
      if (fV(VV)) throw VV;
      console.error(GV, VV)
    }

    function yV(VV, GV, FV, iV, lV) {
      if (GV % iV !== 0 || GV + FV > VV.byteLength) throw new kV(`${lV}: ${FV} bytes at ${GV}, ${iV}-aligned, outside ${VV.byteLength} bytes of memory`)
    }

    function IV(VV, GV, FV, kV, iV) {
      return 0 === FV ? null : (yV(GV, FV, kV * VV.BYTES_PER_ELEMENT, VV.BYTES_PER_ELEMENT, iV), new VV(GV, FV, kV))
    }

    function dV(VV, GV, FV, kV, iV) {
      return 0 === GV ? null : (yV(VV, GV, FV, kV, iV), new DataView(VV, GV, FV))
    }
  },
  41823: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      f: () => gV,
      g: () => RV,
      i: () => eV,
      m: () => MV,
      q: () => LV,
      u: () => dV,
      y: () => XV,
      z: () => jV
    });
    class kV extends Error {
      constructor(VV) {
        super(`the join's code did not load: ${VV instanceof Error?VV.message:String(VV)}`, {
          cause: VV
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === VV || void 0 === VV ? void 0 : VV.request
      }
    }
    let iV = null,
      lV = null,
      fV = null;
    const KV = [];
    let yV = null;

    function IV(VV, GV) {
      try {
        VV(GV)
      } catch (FV) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", FV)
      }
    }

    function dV() {
      return yV
    }

    function XV(VV) {
      null === yV ? KV.push(VV) : IV(VV, yV)
    }

    function MV(VV) {
      return iV ??= Promise.all([FV.e(100), FV.e(134), FV.e(222), FV.e(104), FV.e(260), FV.e(164), FV.e(302), FV.e(287), FV.e(132), FV.e(342), FV.e(343), FV.e(109), FV.e(110), FV.e(285), FV.e(168), FV.e(264), FV.e(58), FV.e(122), FV.e(344), FV.e(330), FV.e(301), FV.e(345), FV.e(80)]).then((() => FV(45263))).then((GV => {
        GV.loadAudio(VV), yV = GV;
        for (const VV of KV.splice(0)) IV(VV, GV);
        return GV
      })).catch((VV => {
        throw iV = null, VV
      })), iV
    }
    async function LV(VV, GV) {
      try {
        const FV = await MV(VV);
        await FV.loadClientGame(GV)
      } catch (FV) {
        throw new kV(FV)
      }
    }

    function jV(VV, GV) {
      lV = {
        running: VV,
        shell: GV
      }
    }

    function RV() {
      return fV
    }
    async function eV(VV) {
      const GV = lV;
      if ((null === GV || void 0 === GV ? void 0 : GV.running) !== VV) throw new Error("the core's session has ended");
      const FV = await MV(GV.shell.audio).catch((VV => {
        throw new kV(VV)
      }));
      if (null !== fV) return fV;
      if (lV !== GV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
      if (fV = FV.startGameHost(VV, GV.shell), null === fV) throw new Error("the core's shared tables didn't read, so the game can't start");
      return fV
    }

    function gV() {
      null !== fV && (null !== yV ? yV.endGameHost(fV) : fV.closeGame()), fV = null, lV = null
    }
  },
  44016: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => lV,
      f: () => KV
    });
    var kV = FV(169),
      iV = FV(9874);
    const lV = new Set(iV.m),
      fV = new Map;

    function KV(VV, GV) {
      let FV = fV.get(GV);
      void 0 === FV && (FV = new Map, fV.set(GV, FV));
      let iV = FV.get(VV);
      return void 0 === iV && (iV = `${VV}${(0,kV.o)(GV)}`, FV.set(VV, iV)), iV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);