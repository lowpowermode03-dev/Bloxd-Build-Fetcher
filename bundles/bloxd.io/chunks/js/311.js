export const id = 311;
export const ids = [311];
export const modules = {
  43970: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      h: () => XI
    });
    const AI = "The world isn't loaded, so no blocks can be seen.",
      XI = "The world isn't loaded, so nothing in it can be seen."
  },
  43907: (II, LI, eI) => {
    eI.d(LI, {
      e: () => cI,
      h: () => pI,
      k: () => hI,
      l: () => JI
    });
    var AI = eI(29),
      XI = eI(43913),
      aI = eI(41814),
      KI = eI(43921),
      SI = eI(43901),
      fI = eI(43926),
      GI = eI(43942);

    function uI(II) {
      var LI, eI;
      const AI = (0, aI.l)();
      return AI ? null === (LI = (0, XI.b)(AI.api, II[0], II[1], II[2])) || void 0 === LI || null === (eI = LI.persisted) || void 0 === eI ? void 0 : eI.shared : void 0
    }

    function yI(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }
    const TI = new Map;
    let HI = null,
      vI = 0;

    function cI() {
      return vI
    }

    function JI(II) {
      const LI = null !== HI && HI.key === yI(II.pos) ? HI.type : null;
      if (null === LI) return II;
      let eI = null;
      if ("Iron" === LI) {
        const {
          cachedPasskey: LI,
          ...AI
        } = BI(II.pos);
        eI = {
          fS: null !== LI && void 0 !== LI ? LI : [0, 0, 0, 0],
          ...AI
        }
      }
      return {
        ...II,
        type: LI,
        ironChest: eI
      }
    }

    function BI(II) {
      const LI = uI(II),
        eI = null === LI || void 0 === LI ? void 0 : LI.ownerDbId,
        AI = function(II) {
          var LI;
          let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uI(II);
          const AI = yI(II),
            XI = TI.get(AI);
          return XI ? XI.lastOpened < (null !== (LI = null === eI || void 0 === eI ? void 0 : eI.passkeyLastUpdated) && void 0 !== LI ? LI : 0) ? (TI.delete(AI), null) : [...XI.fS] : null
        }(II, LI);
      return void 0 === eI ? {
        cachedPasskey: AI
      } : {
        ownerDbId: eI,
        cachedPasskey: AI
      }
    }(0, GI.n)(KI.c, (II => {
      const LI = (0, fI.c)(KI.c, II);
      if (!(0, fI.b)(LI) || LI.OL) return;
      if (vI++, !LI.WL || null === LI.nL) return void(HI = null);
      const eI = yI(LI.nL);
      HI = {
        key: eI,
        type: LI.lL
      }, null !== LI.DL && TI.set(eI, {
        fS: [...LI.DL],
        lastOpened: Date.now()
      })
    })), (0, GI.i)((() => {
      TI.clear(), HI = null, vI++
    })), (0, GI.j)((() => {
      AI.i.zy("gameConnectionResumed"), null !== HI && (HI = null, vI++, AI.i.zy("chestToggleFromServer", !1, !0))
    }));
    const hI = {
        boardEditRequested: {
          watch: II => (0, AI.j)("EditBoard", (LI => {
            let {
              pos: eI
            } = LI;
            if (null === eI) return void II(null);
            const AI = (0, aI.l)(),
              XI = (0, aI.u)();
            AI && XI && II(XI.readBoardToEdit(AI.api, AI.chunks, eI))
          }))
        },
        ironChestOpenRequested: {
          watch: II => (0, AI.j)("OpenIronChest", (LI => {
            let {
              pos: eI
            } = LI;
            II(function(II) {
              return {
                pos: II,
                ...BI(II)
              }
            }(eI))
          }))
        }
      },
      pI = {
        writeOnBoard(II) {
          var LI;
          let {
            pos: eI,
            text: AI,
            Cf: XI,
            textSize: KI
          } = II;
          null === (LI = (0, aI.l)()) || void 0 === LI || LI.send(SI.e.UpdateBoard, (0, SI.eb)({
            zf: eI,
            df: AI,
            Cf: XI,
            wf: KI
          }))
        },
        writeBook(II) {
          var LI;
          let {
            pages: eI,
            title: AI,
            published: XI
          } = II;
          null === (LI = (0, aI.l)()) || void 0 === LI || LI.send(SI.e.UpdateBook, (0, SI.fb)({
            Iy: eI,
            Ly: AI,
            ey: XI
          }))
        },
        writeNameTag(II) {
          var LI;
          null === (LI = (0, aI.l)()) || void 0 === LI || LI.send(SI.e.UpdateNameTag, II)
        },
        setCustomLobbyBlock(II) {
          let {
            pos: LI,
            blockName: eI
          } = II;
          const AI = (0, aI.u)(),
            XI = (0, aI.l)();
          AI && XI && XI.send(SI.e.SetCustomLobbyBlock, (0, SI.T)({
            uS: AI.blockIdOf(eI),
            GS: LI
          }))
        }
      }
  },
  43953: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI,
      f: () => KI,
      g: () => uI
    });
    var AI = eI(43890),
      XI = eI(7662),
      aI = eI(41814);

    function KI() {
      var II;
      const LI = null === (II = (0, aI.l)()) || void 0 === II ? void 0 : II.api.localId;
      return void 0 === LI || LI === AI.id ? null : String(LI)
    }
    const SI = new Set;
    let fI = null;

    function GI() {
      const II = (0, aI.l)();
      if (null === II) return;
      let LI = null;
      for (const AI of SI) try {
        AI.follow(II)
      } catch (eI) {
        LI ??= {
          error: eI
        }
      }
      if (null !== LI) throw LI.error
    }

    function uI(II) {
      let LI = null,
        eI = null,
        AI = !1;
      const KI = {
        follow(XI) {
          if (AI || XI === LI) return;
          const aI = eI;
          if (LI = XI, eI = null, null === aI || void 0 === aI || aI(), AI) return;
          const KI = II(XI);
          AI ? KI() : eI = KI
        }
      };
      SI.add(KI), fI ??= (0, XI.x)(GI);
      const uI = () => {
          var II;
          (AI = !0, SI.delete(KI), 0 === SI.size) && (null === (II = fI) || void 0 === II || II(), fI = null);
          const XI = eI;
          LI = null, eI = null, null === XI || void 0 === XI || XI()
        },
        yI = (0, aI.l)();
      if (null !== yI) try {
        KI.follow(yI)
      } catch (TI) {
        throw uI(), TI
      }
      return uI
    }

    function yI(II, LI, eI) {
      return {
        current: () => {
          const eI = (0, aI.l)();
          return null === eI ? LI : II(eI)()
        },
        watch: LI => uI((AI => {
          const XI = II(AI);
          let aI = XI();
          return LI(aI), eI((() => {
            const II = XI();
            II !== aI && (aI = II, LI(II))
          }))
        }))
      }
    }
  },
  43945: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(41814),
      XI = eI(43953),
      aI = eI(43961);

    function KI() {
      var II, LI;
      return null !== (II = null === (LI = (0, AI.l)()) || void 0 === LI ? void 0 : LI.itemBridgeSources) && void 0 !== II ? II : aI.d
    }

    function SI(II) {
      return {
        current: () => KI().states[II].current(),
        watch: LI => (0, XI.g)((eI => {
          const AI = eI.itemBridgeSources.states[II];
          return LI(AI.current()), AI.watch(LI)
        }))
      }
    }

    function fI(II) {
      return {
        watch: LI => (0, XI.g)((eI => eI.itemBridgeSources.events[II].watch(LI)))
      }
    }
    const GI = {
      states: {
        inventory: SI("inventory"),
        hotbar: SI("hotbar"),
        crafting: SI("crafting"),
        heldItemAim: SI("heldItemAim")
      },
      events: {
        hotbarSlotRequested: fI("hotbarSlotRequested"),
        hotbarScrolled: fI("hotbarScrolled"),
        numberKeyPressed: fI("numberKeyPressed"),
        inventoryDropRequested: fI("inventoryDropRequested"),
        chestToggled: fI("chestToggled"),
        chestRefreshed: fI("chestRefreshed"),
        inventorySynced: fI("inventorySynced"),
        enchantingTableOpened: fI("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: II => KI().commands.selectHotbarSlot(II),
        removeInventoryItem: II => KI().commands.removeInventoryItem(II),
        swapInventorySlots: II => KI().commands.swapInventorySlots(II),
        moveInventoryItem: II => KI().commands.moveInventoryItem(II),
        quickMoveInventoryItem: II => KI().commands.quickMoveInventoryItem(II),
        closeChest: II => KI().commands.closeChest(II),
        focusCrafting: II => KI().commands.focusCrafting(II),
        craftRecipe: II => KI().commands.craftRecipe(II),
        salvageItem: II => KI().commands.salvageItem(II),
        enchantItem: II => KI().commands.enchantItem(II)
      },
      queries: {
        enchantingOffer: II => KI().queries.enchantingOffer(II)
      }
    }
  },
  43961: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI
    });
    var AI = eI(43970),
      XI = eI(42472);

    function aI(II) {
      return {
        current: () => II,
        watch: () => () => {}
      }
    }

    function KI() {}
    const SI = Object.freeze([0, 0, 0]),
      fI = {
        states: {
          health: aI({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: aI({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: aI({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: aI({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: aI({}),
          creativeVisibility: aI({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: aI(null),
          heldItemAim: aI({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: aI(!1),
          gliderBoostFuel: aI(0),
          flight: aI({
            canFly: !1,
            flying: !1
          }),
          crafting: aI({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: aI({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: aI({}),
          fullInventory: aI(!1),
          crosshairTarget: aI({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: aI(!0),
          freeCamera: aI({
            allowed: !1,
            movesFly: !1
          }),
          replay: aI(null),
          replayEdits: aI(null),
          replayRecorder: aI(XI.c),
          replayVideoExporting: aI(!1)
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
          selectHotbarSlot: KI,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: KI,
          setInventoryOpen: KI,
          changeIronChestPasskey: KI,
          dragReplayCamera: KI,
          applyTemporaryThirdPerson: KI,
          holdEmoteWheel: KI,
          recordFlyingMiddleText: KI,
          focusCrafting: KI,
          craftRecipe: () => ({
            PK: 0,
            Nf: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: KI,
          setShopOpen: KI,
          buyShopItem: KI,
          saveBedwarsQuickBuy: KI,
          setLobbyPromoShown: KI,
          lobbyManage: KI,
          sendChatMessage: () => !1,
          ignorePlayer: KI,
          reportPlayer: KI,
          reportWorldCodeChat: KI,
          requestDiscordReportKey: KI,
          reportLobbyOrGame: KI,
          playEmote: KI,
          updateMyCosmetic: KI,
          writeOnBoard: KI,
          writeBook: KI,
          writeNameTag: KI,
          setCustomLobbyBlock: KI,
          openIronChest: KI,
          sendCodeCollab: KI,
          clickCodeBlock: KI,
          bindCustomButtonKeys: KI,
          pressCustomButton: KI,
          moveReplayFreecam: KI,
          holdReplayFreecamVertical: KI,
          respawn: KI,
          wakeUp: KI,
          requestLeaderboard: KI,
          completeTask: KI,
          setServerCookie: KI,
          achievementRequest: KI,
          answerUiRequest: KI,
          chooseRewardedAd: KI,
          answerCreatorPurchase: KI,
          setCameraZoom: KI,
          setFreeCameraMovesFly: KI,
          setBlockHighlight: KI,
          setCrosshairInteractPrompt: KI,
          setLookSensitivity: KI,
          replayAction: KI,
          setReplayPlaying: KI,
          seekReplay: KI,
          setReplayCameraMode: KI,
          syncReplayCameraMode: KI,
          setReplayCameraKeyframe: KI,
          moveReplayCameraKeyframe: KI,
          deleteReplayCameraKeyframes: KI,
          setReplayPlaybackMark: KI,
          playReplayFromStart: KI,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: KI,
          exportReplayVideo: KI,
          toggleRecording: KI,
          saveClip: KI,
          setRecorderPrefs: KI,
          setReplayViewerOpen: KI
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => AI.e,
          worldCodeAiGameState: () => AI.h
        },
        lookups: {
          localPos: () => SI,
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
  43894: (II, LI, eI) => {
    eI.d(LI, {
      d: () => UI,
      g: () => mI,
      h: () => sI,
      i: () => wI,
      j: () => dI
    });
    var AI = eI(43978),
      XI = eI(424),
      aI = eI(2562),
      KI = eI(2567),
      SI = eI(6120),
      fI = eI(42481),
      GI = eI(1713),
      uI = eI(41814),
      yI = eI(7548),
      TI = eI(4100),
      HI = eI(43901),
      vI = eI(43907),
      cI = eI(43945);
    let JI = null;

    function BI(II) {
      const LI = new Map,
        eI = eI => {
          if ("string" !== typeof eI) return;
          let AI = LI.get(eI);
          return void 0 === AI && (AI = II(eI), void 0 !== AI && LI.set(eI, AI)), AI
        };
      return new Proxy({}, {
        get: (II, LI) => eI(LI),
        has: (II, LI) => void 0 !== eI(LI)
      })
    }

    function hI(II) {
      const LI = (0, SI.d)(II);
      return void 0 !== LI && (0, SI.f)(LI) === II
    }

    function pI(II) {
      var LI;
      const eI = null === (LI = (0, uI.l)()) || void 0 === LI ? void 0 : LI.tables;
      if (void 0 === eI || !hI(II)) return;
      const AI = {
          displayName: eI.getDisplayName(II)
        },
        XI = eI.getItemStat(II, "description");
      void 0 !== XI && null !== XI && (AI.description = XI);
      const {
        rootName: aI
      } = eI.getMetaInfo(II);
      aI !== II && (AI.rootName = aI);
      const KI = eI.getItemStat(II, "armourReduction");
      return void 0 !== KI && null !== KI && (AI.armourReduction = KI), AI
    }(0, uI.w)((II => {
      JI = II
    }));
    const zI = (0, KI.f)("DisplayName", "Description");

    function dI() {
      return Boolean(aI.c.get("useInventory") && aI.c.get("useFullInventory"))
    }
    let CI = null;
    const wI = {
        inventory: function() {
          const II = cI.c.states.inventory;
          let LI = null;
          const eI = II => {
            var eI;
            return null === II.chest ? II : ((null === (eI = LI) || void 0 === eI ? void 0 : eI.from) === II && LI.chestVersion === (0, vI.e)() || (LI = {
              from: II,
              chestVersion: (0, vI.e)(),
              view: {
                ...II,
                chest: (0, vI.l)(II.chest)
              }
            }), LI.view)
          };
          return {
            current: () => eI(II.current()),
            watch: LI => II.watch((II => {
              LI(eI(II))
            }))
          }
        }(),
        crafting: cI.c.states.crafting,
        stationItems: {
          current() {
            var II;
            return (null === (II = CI) || void 0 === II ? void 0 : II.namesVersion) !== (0, SI.j)() && (CI = {
              namesVersion: (0, SI.j)(),
              items: {
                enchantable: BI((II => {
                  const LI = (0, SI.d)(II);
                  return void 0 !== LI && null !== JI && JI.enchantmentPerksOf(LI).length > 0 || void 0
                })),
                salvageable: BI((II => !(!hI(II) || null === (0, fI.b)(II)) || void 0))
              }
            }), CI.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let II = null;
          const LI = () => {
            var LI;
            return (null === (LI = II) || void 0 === LI ? void 0 : LI.namesVersion) !== (0, SI.j)() && (II = {
              namesVersion: (0, SI.j)(),
              infos: BI(pI)
            }), II.infos
          };
          return {
            current: LI,
            watch: eI => (0, KI.s)((AI => {
              AI.some(zI) && (II = null, eI(LI()))
            }))
          }
        }(),
        creativeVisibility: (0, KI.n)((function() {
          const II = {};
          for (const XI of null !== (LI = null === (eI = JI) || void 0 === eI ? void 0 : eI.creativeItemIds()) && void 0 !== LI ? LI : []) {
            var LI, eI, KI, fI;
            const GI = (0, SI.f)(XI);
            if (void 0 === GI) continue;
            const uI = null !== (KI = aI.c.get((0, AI.h)(GI, "showInCreativeInven"))) && void 0 !== KI ? KI : null === (fI = JI) || void 0 === fI ? void 0 : fI.showInCreativeInvenOf(XI);
            "boolean" === typeof uI && (II[GI] = uI)
          }
          return {
            publicLobby: (0, XI.v)((0, GI.d)().lobbyName),
            shownInGame: II
          }
        }), ["connectedGameChanged"], (0, KI.f)("ShowInCreativeInven")),
        fullInventory: (0, KI.n)(dI, [], (0, KI.j)("useInventory", "useFullInventory"))
      },
      mI = {
        inventoryDropRequested: cI.c.events.inventoryDropRequested,
        chestToggled: cI.c.events.chestToggled,
        chestRefreshed: cI.c.events.chestRefreshed,
        inventorySynced: cI.c.events.inventorySynced,
        enchantingTableOpened: cI.c.events.enchantingTableOpened
      },
      UI = {
        removeInventoryItem: cI.c.commands.removeInventoryItem,
        swapInventorySlots: cI.c.commands.swapInventorySlots,
        moveInventoryItem: cI.c.commands.moveInventoryItem,
        quickMoveInventoryItem: cI.c.commands.quickMoveInventoryItem,
        closeChest: cI.c.commands.closeChest,
        setInventoryOpen(II) {
          (0, yI.j)(TI.x.InventoryOpen, II ? TI.x.InventoryOpen : 0)
        },
        focusCrafting: cI.c.commands.focusCrafting,
        craftRecipe: cI.c.commands.craftRecipe,
        salvageItem: cI.c.commands.salvageItem,
        enchantItem: cI.c.commands.enchantItem,
        changeIronChestPasskey(II) {
          var LI;
          let {
            pos: eI,
            fS: AI
          } = II;
          null === (LI = (0, uI.l)()) || void 0 === LI || LI.send(HI.e.ChangeIronChestPasskey, (0, HI.l)({
            nL: eI,
            fS: AI
          }))
        },
        openIronChest(II) {
          var LI;
          let {
            pos: eI,
            fS: AI
          } = II;
          null === (LI = (0, uI.l)()) || void 0 === LI || LI.send(HI.e.OpenIronChest, (0, HI.N)({
            nL: eI,
            fS: AI
          }))
        }
      },
      sI = {
        enchantingOffer: cI.c.queries.enchantingOffer
      }
  },
  43913: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      d: () => fI,
      h: () => SI
    });
    var AI = eI(1518),
      XI = eI(43890);
    const aI = new TextDecoder,
      KI = new TextEncoder;

    function SI(II, LI) {
      const eI = II.queries.entityName(LI);
      if (eI === XI.Sc) return;
      const KI = II.memoryData(II.scratch(), 4 + eI, 4, "entity_name's answer");
      if (!KI) return;
      const SI = KI.getUint32(0, !0),
        fI = aI.decode(new Uint8Array(KI.buffer, KI.byteOffset + 4, eI));
      return (0, AI.d)(fI, !1, SI === XI.de ? null : SI)
    }

    function fI(II, LI, eI) {
      const AI = KI.encode(eI);
      if (AI.length > XI.Eb) return !1;
      const aI = II.memoryView(Uint8Array, II.scratch(), AI.length, "has_effect's name");
      return !!aI && (aI.set(AI), 1 === II.queries.hasEffect(LI, AI.length))
    }

    function GI(II, LI, eI, AI) {
      const KI = II.queries.blockData(LI, eI, AI);
      if (KI === XI.Sc) return;
      const SI = II.memoryView(Uint8Array, II.scratch(), KI, "block_data's answer");
      return SI ? JSON.parse(aI.decode(SI)) : void 0
    }
  },
  41772: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      e: () => uI,
      i: () => KI,
      j: () => XI,
      n: () => SI,
      r: () => GI
    });
    class AI extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function XI(II) {
      return II instanceof RangeError && /call stack/i.test(II.message) || II instanceof Error && "InternalError" === II.name && /recursion/i.test(II.message)
    }
    const aI = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function KI(II) {
      var LI;
      return II instanceof WebAssembly.RuntimeError || II instanceof AI || XI(II) && aI.test(null !== (LI = II.stack) && void 0 !== LI ? LI : "")
    }

    function SI(II, LI) {
      if (KI(II)) throw II;
      console.error(LI, II)
    }

    function fI(II, LI, eI, XI, aI) {
      if (LI % XI !== 0 || LI + eI > II.byteLength) throw new AI(`${aI}: ${eI} bytes at ${LI}, ${XI}-aligned, outside ${II.byteLength} bytes of memory`)
    }

    function GI(II, LI, eI, AI, XI) {
      return 0 === eI ? null : (fI(LI, eI, AI * II.BYTES_PER_ELEMENT, II.BYTES_PER_ELEMENT, XI), new II(LI, eI, AI))
    }

    function uI(II, LI, eI, AI, XI) {
      return 0 === LI ? null : (fI(II, LI, eI, AI, XI), new DataView(II, LI, eI))
    }
  },
  41814: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI,
      h: () => BI,
      l: () => cI,
      n: () => JI,
      r: () => TI,
      s: () => HI,
      u: () => uI,
      w: () => yI,
      z: () => vI
    });
    class AI extends Error {
      constructor(II) {
        super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
          cause: II
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
      }
    }
    let XI = null,
      aI = null,
      KI = null;
    const SI = [];
    let fI = null;

    function GI(II, LI) {
      try {
        II(LI)
      } catch (eI) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", eI)
      }
    }

    function uI() {
      return fI
    }

    function yI(II) {
      null === fI ? SI.push(II) : GI(II, fI)
    }

    function TI(II) {
      return XI ??= Promise.all([eI.e(100), eI.e(133), eI.e(221), eI.e(104), eI.e(259), eI.e(162), eI.e(303), eI.e(288), eI.e(131), eI.e(343), eI.e(344), eI.e(109), eI.e(110), eI.e(285), eI.e(166), eI.e(263), eI.e(58), eI.e(122), eI.e(345), eI.e(331), eI.e(302), eI.e(346), eI.e(80)]).then((() => eI(45205))).then((LI => {
        LI.loadAudio(II), fI = LI;
        for (const II of SI.splice(0)) GI(II, LI);
        return LI
      })).catch((II => {
        throw XI = null, II
      })), XI
    }
    async function HI(II, LI) {
      try {
        const eI = await TI(II);
        await eI.loadClientGame(LI)
      } catch (eI) {
        throw new AI(eI)
      }
    }

    function vI(II, LI) {
      aI = {
        running: II,
        shell: LI
      }
    }

    function cI() {
      return KI
    }
    async function JI(II) {
      const LI = aI;
      if ((null === LI || void 0 === LI ? void 0 : LI.running) !== II) throw new Error("the core's session has ended");
      const eI = await TI(LI.shell.audio).catch((II => {
        throw new AI(II)
      }));
      if (null !== KI) return KI;
      if (aI !== LI || II.isStopped) throw new Error("the core stopped while the game code loaded");
      if (KI = eI.startGameHost(II, LI.shell), null === KI) throw new Error("the core's shared tables didn't read, so the game can't start");
      return KI
    }

    function BI() {
      null !== KI && (null !== fI ? fI.endGameHost(KI) : KI.closeGame()), KI = null, aI = null
    }
  },
  43978: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => SI
    });
    var AI = eI(441),
      XI = eI(9623);
    const aI = new Set(XI.m),
      KI = new Map;

    function SI(II, LI) {
      let eI = KI.get(LI);
      void 0 === eI && (eI = new Map, KI.set(LI, eI));
      let XI = eI.get(II);
      return void 0 === XI && (XI = `${II}${(0,AI.q)(LI)}`, eI.set(II, XI)), XI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);