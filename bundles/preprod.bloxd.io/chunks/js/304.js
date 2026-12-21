export const id = 304;
export const ids = [304];
export const modules = {
  43592: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      g: () => OE
    });
    const uE = "The world isn't loaded, so no blocks can be seen.",
      OE = "The world isn't loaded, so nothing in it can be seen."
  },
  43540: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => eE,
      d: () => JE,
      g: () => oE,
      k: () => AE
    });
    var uE = XE(33),
      OE = XE(43542),
      pE = XE(41428),
      lE = XE(43546),
      UE = XE(43536),
      DE = XE(43553),
      qE = XE(43571);

    function CE(EE) {
      var mE, XE;
      const uE = (0, pE.f)();
      return uE ? null === (mE = (0, OE.d)(uE.api, EE[0], EE[1], EE[2])) || void 0 === mE || null === (XE = mE.persisted) || void 0 === XE ? void 0 : XE.shared : void 0
    }

    function IE(EE) {
      return `${EE[0]},${EE[1]},${EE[2]}`
    }
    const cE = new Map;
    let LE = null,
      ME = 0;

    function eE() {
      return ME
    }

    function AE(EE) {
      const mE = null !== LE && LE.key === IE(EE.pos) ? LE.type : null;
      if (null === mE) return EE;
      let XE = null;
      if ("Iron" === mE) {
        const {
          cachedPasskey: mE,
          ...uE
        } = PE(EE.pos);
        XE = {
          yD: null !== mE && void 0 !== mE ? mE : [0, 0, 0, 0],
          ...uE
        }
      }
      return {
        ...EE,
        type: mE,
        ironChest: XE
      }
    }

    function PE(EE) {
      const mE = CE(EE),
        XE = null === mE || void 0 === mE ? void 0 : mE.ownerDbId,
        uE = function(EE) {
          var mE;
          let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CE(EE);
          const uE = IE(EE),
            OE = cE.get(uE);
          return OE ? OE.lastOpened < (null !== (mE = null === XE || void 0 === XE ? void 0 : XE.passkeyLastUpdated) && void 0 !== mE ? mE : 0) ? (cE.delete(uE), null) : [...OE.yD] : null
        }(EE, mE);
      return void 0 === XE ? {
        cachedPasskey: uE
      } : {
        ownerDbId: XE,
        cachedPasskey: uE
      }
    }(0, qE.o)(lE.b, (EE => {
      const mE = (0, DE.f)(lE.b, EE);
      if (!(0, DE.b)(mE) || mE.Wm) return;
      if (ME++, !mE.Rm || null === mE.Km) return void(LE = null);
      const XE = IE(mE.Km);
      LE = {
        key: XE,
        type: mE.fm
      }, null !== mE.gm && cE.set(XE, {
        yD: [...mE.gm],
        lastOpened: Date.now()
      })
    })), (0, qE.g)((() => {
      cE.clear(), LE = null, ME++
    })), (0, qE.k)((() => {
      uE.n.DI("gameConnectionResumed"), null !== LE && (LE = null, ME++, uE.n.DI("chestToggleFromServer", !1, !0))
    }));
    const oE = {
        boardEditRequested: {
          watch: EE => (0, uE.q)("EditBoard", (mE => {
            let {
              pos: XE
            } = mE;
            if (null === XE) return void EE(null);
            const uE = (0, pE.f)(),
              OE = (0, pE.q)();
            uE && OE && EE(OE.readBoardToEdit(uE.api, uE.chunks, XE))
          }))
        },
        ironChestOpenRequested: {
          watch: EE => (0, uE.q)("OpenIronChest", (mE => {
            let {
              pos: XE
            } = mE;
            EE(function(EE) {
              return {
                pos: EE,
                ...PE(EE)
              }
            }(XE))
          }))
        }
      },
      JE = {
        writeOnBoard(EE) {
          var mE;
          let {
            pos: XE,
            text: uE,
            EI: OE,
            textSize: lE
          } = EE;
          null === (mE = (0, pE.f)()) || void 0 === mE || mE.send(UE.d.UpdateBoard, (0, UE.lb)({
            aC: XE,
            tC: uE,
            EI: OE,
            mI: lE
          }))
        },
        writeBook(EE) {
          var mE;
          let {
            pages: XE,
            title: uE,
            published: OE
          } = EE;
          null === (mE = (0, pE.f)()) || void 0 === mE || mE.send(UE.d.UpdateBook, (0, UE.nb)({
            AD: XE,
            PD: uE,
            oD: OE
          }))
        },
        writeNameTag(EE) {
          var mE;
          null === (mE = (0, pE.f)()) || void 0 === mE || mE.send(UE.d.UpdateNameTag, EE)
        },
        setCustomLobbyBlock(EE) {
          let {
            pos: mE,
            blockName: XE
          } = EE;
          const uE = (0, pE.q)(),
            OE = (0, pE.f)();
          uE && OE && OE.send(UE.d.SetCustomLobbyBlock, (0, UE.X)({
            TD: uE.blockIdOf(XE),
            JD: mE
          }))
        }
      }
  },
  43584: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE,
      d: () => lE,
      e: () => CE
    });
    var uE = XE(43524),
      OE = XE(7832),
      pE = XE(41428);

    function lE() {
      var EE;
      const mE = null === (EE = (0, pE.f)()) || void 0 === EE ? void 0 : EE.api.localId;
      return void 0 === mE || mE === uE.fd ? null : String(mE)
    }
    const UE = new Set;
    let DE = null;

    function qE() {
      const EE = (0, pE.f)();
      if (null === EE) return;
      let mE = null;
      for (const uE of UE) try {
        uE.follow(EE)
      } catch (XE) {
        mE ??= {
          error: XE
        }
      }
      if (null !== mE) throw mE.error
    }

    function CE(EE) {
      let mE = null,
        XE = null,
        uE = !1;
      const lE = {
        follow(OE) {
          if (uE || OE === mE) return;
          const pE = XE;
          if (mE = OE, XE = null, null === pE || void 0 === pE || pE(), uE) return;
          const lE = EE(OE);
          uE ? lE() : XE = lE
        }
      };
      UE.add(lE), DE ??= (0, OE.v)(qE);
      const CE = () => {
          var EE;
          (uE = !0, UE.delete(lE), 0 === UE.size) && (null === (EE = DE) || void 0 === EE || EE(), DE = null);
          const OE = XE;
          mE = null, XE = null, null === OE || void 0 === OE || OE()
        },
        IE = (0, pE.f)();
      if (null !== IE) try {
        lE.follow(IE)
      } catch (cE) {
        throw CE(), cE
      }
      return CE
    }

    function IE(EE, mE, XE) {
      return {
        current: () => {
          const XE = (0, pE.f)();
          return null === XE ? mE : EE(XE)()
        },
        watch: mE => CE((uE => {
          const OE = EE(uE);
          let pE = OE();
          return mE(pE), XE((() => {
            const EE = OE();
            EE !== pE && (pE = EE, mE(EE))
          }))
        }))
      }
    }
  },
  43580: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE
    });
    var uE = XE(41428),
      OE = XE(43584),
      pE = XE(43589);

    function lE() {
      var EE, mE;
      return null !== (EE = null === (mE = (0, uE.f)()) || void 0 === mE ? void 0 : mE.itemBridgeSources) && void 0 !== EE ? EE : pE.e
    }

    function UE(EE) {
      return {
        current: () => lE().states[EE].current(),
        watch: mE => (0, OE.e)((XE => {
          const uE = XE.itemBridgeSources.states[EE];
          return mE(uE.current()), uE.watch(mE)
        }))
      }
    }

    function DE(EE) {
      return {
        watch: mE => (0, OE.e)((XE => XE.itemBridgeSources.events[EE].watch(mE)))
      }
    }
    const qE = {
      states: {
        inventory: UE("inventory"),
        hotbar: UE("hotbar"),
        crafting: UE("crafting"),
        heldItemAim: UE("heldItemAim")
      },
      events: {
        hotbarSlotRequested: DE("hotbarSlotRequested"),
        hotbarScrolled: DE("hotbarScrolled"),
        numberKeyPressed: DE("numberKeyPressed"),
        inventoryDropRequested: DE("inventoryDropRequested"),
        chestToggled: DE("chestToggled"),
        chestRefreshed: DE("chestRefreshed"),
        inventorySynced: DE("inventorySynced"),
        enchantingTableOpened: DE("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: EE => lE().commands.selectHotbarSlot(EE),
        removeInventoryItem: EE => lE().commands.removeInventoryItem(EE),
        swapInventorySlots: EE => lE().commands.swapInventorySlots(EE),
        moveInventoryItem: EE => lE().commands.moveInventoryItem(EE),
        quickMoveInventoryItem: EE => lE().commands.quickMoveInventoryItem(EE),
        closeChest: EE => lE().commands.closeChest(EE),
        focusCrafting: EE => lE().commands.focusCrafting(EE),
        craftRecipe: EE => lE().commands.craftRecipe(EE),
        salvageItem: EE => lE().commands.salvageItem(EE),
        enchantItem: EE => lE().commands.enchantItem(EE)
      },
      queries: {
        enchantingOffer: EE => lE().queries.enchantingOffer(EE)
      }
    }
  },
  43589: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE
    });
    var uE = XE(43592),
      OE = XE(42052);

    function pE(EE) {
      return {
        current: () => EE,
        watch: () => () => {}
      }
    }

    function lE() {}
    const UE = Object.freeze([0, 0, 0]),
      DE = {
        states: {
          health: pE({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: pE({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: pE({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: pE({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: pE({}),
          creativeVisibility: pE({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: pE(null),
          heldItemAim: pE({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: pE(!1),
          gliderBoostFuel: pE(0),
          flight: pE({
            canFly: !1,
            flying: !1
          }),
          crafting: pE({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: pE({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: pE({}),
          fullInventory: pE(!1),
          crosshairTarget: pE({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: pE(!0),
          freeCamera: pE({
            allowed: !1,
            movesFly: !1
          }),
          replay: pE(null),
          replayEdits: pE(null),
          replayRecorder: pE(OE.b),
          replayVideoExporting: pE(!1)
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
          selectHotbarSlot: lE,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: lE,
          setInventoryOpen: lE,
          changeIronChestPasskey: lE,
          dragReplayCamera: lE,
          applyTemporaryThirdPerson: lE,
          holdEmoteWheel: lE,
          recordFlyingMiddleText: lE,
          focusCrafting: lE,
          craftRecipe: () => ({
            VC: 0,
            yC: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: lE,
          setShopOpen: lE,
          buyShopItem: lE,
          saveBedwarsQuickBuy: lE,
          setLobbyPromoShown: lE,
          lobbyManage: lE,
          sendChatMessage: () => !1,
          ignorePlayer: lE,
          reportPlayer: lE,
          reportWorldCodeChat: lE,
          requestDiscordReportKey: lE,
          reportLobbyOrGame: lE,
          playEmote: lE,
          updateMyCosmetic: lE,
          writeOnBoard: lE,
          writeBook: lE,
          writeNameTag: lE,
          setCustomLobbyBlock: lE,
          openIronChest: lE,
          sendCodeCollab: lE,
          clickCodeBlock: lE,
          bindCustomButtonKeys: lE,
          pressCustomButton: lE,
          moveReplayFreecam: lE,
          holdReplayFreecamVertical: lE,
          respawn: lE,
          wakeUp: lE,
          requestLeaderboard: lE,
          completeTask: lE,
          setServerCookie: lE,
          achievementRequest: lE,
          answerUiRequest: lE,
          chooseRewardedAd: lE,
          answerCreatorPurchase: lE,
          setCameraZoom: lE,
          setFreeCameraMovesFly: lE,
          setBlockHighlight: lE,
          setCrosshairInteractPrompt: lE,
          setLookSensitivity: lE,
          replayAction: lE,
          setReplayPlaying: lE,
          seekReplay: lE,
          setReplayCameraMode: lE,
          syncReplayCameraMode: lE,
          setReplayCameraKeyframe: lE,
          moveReplayCameraKeyframe: lE,
          deleteReplayCameraKeyframes: lE,
          setReplayPlaybackMark: lE,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: lE,
          exportReplayVideo: lE,
          toggleRecording: lE,
          saveClip: lE,
          setRecorderPrefs: lE,
          setReplayViewerOpen: lE
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => uE.c,
          worldCodeAiGameState: () => uE.g
        },
        lookups: {
          localPos: () => UE,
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
  43531: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => jE,
      c: () => hE,
      f: () => zE,
      j: () => HE,
      l: () => yE
    });
    var uE = XE(43598),
      OE = XE(441),
      pE = XE(2656),
      lE = XE(2669),
      UE = XE(6334),
      DE = XE(42057),
      qE = XE(1817),
      CE = XE(41428),
      IE = XE(7710),
      cE = XE(4218),
      LE = XE(43536),
      ME = XE(43540),
      eE = XE(43580);
    let AE = null;

    function PE(EE) {
      const mE = new Map,
        XE = XE => {
          if ("string" !== typeof XE) return;
          let uE = mE.get(XE);
          return void 0 === uE && (uE = EE(XE), void 0 !== uE && mE.set(XE, uE)), uE
        };
      return new Proxy({}, {
        get: (EE, mE) => XE(mE),
        has: (EE, mE) => void 0 !== XE(mE)
      })
    }

    function oE(EE) {
      const mE = (0, UE.c)(EE);
      return void 0 !== mE && (0, UE.d)(mE) === EE
    }

    function JE(EE) {
      var mE;
      const XE = null === (mE = (0, CE.f)()) || void 0 === mE ? void 0 : mE.tables;
      if (void 0 === XE || !oE(EE)) return;
      const uE = {
          displayName: XE.getDisplayName(EE)
        },
        OE = XE.getItemStat(EE, "description");
      void 0 !== OE && null !== OE && (uE.description = OE);
      const {
        rootName: pE
      } = XE.getMetaInfo(EE);
      pE !== EE && (uE.rootName = pE);
      const lE = XE.getItemStat(EE, "armourReduction");
      return void 0 !== lE && null !== lE && (uE.armourReduction = lE), uE
    }(0, CE.r)((EE => {
      AE = EE
    }));
    const TE = (0, lE.e)("DisplayName", "Description");

    function yE() {
      return Boolean(pE.d.get("useInventory") && pE.d.get("useFullInventory"))
    }
    let bE = null;
    const HE = {
        inventory: function() {
          const EE = eE.b.states.inventory;
          let mE = null;
          const XE = EE => {
            var XE;
            return null === EE.chest ? EE : ((null === (XE = mE) || void 0 === XE ? void 0 : XE.from) === EE && mE.chestVersion === (0, ME.c)() || (mE = {
              from: EE,
              chestVersion: (0, ME.c)(),
              view: {
                ...EE,
                chest: (0, ME.k)(EE.chest)
              }
            }), mE.view)
          };
          return {
            current: () => XE(EE.current()),
            watch: mE => EE.watch((EE => {
              mE(XE(EE))
            }))
          }
        }(),
        crafting: eE.b.states.crafting,
        stationItems: {
          current() {
            var EE;
            return (null === (EE = bE) || void 0 === EE ? void 0 : EE.namesVersion) !== (0, UE.g)() && (bE = {
              namesVersion: (0, UE.g)(),
              items: {
                enchantable: PE((EE => {
                  const mE = (0, UE.c)(EE);
                  return void 0 !== mE && null !== AE && AE.enchantmentPerksOf(mE).length > 0 || void 0
                })),
                salvageable: PE((EE => !(!oE(EE) || null === (0, DE.d)(EE)) || void 0))
              }
            }), bE.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let EE = null;
          const mE = () => {
            var mE;
            return (null === (mE = EE) || void 0 === mE ? void 0 : mE.namesVersion) !== (0, UE.g)() && (EE = {
              namesVersion: (0, UE.g)(),
              infos: PE(JE)
            }), EE.infos
          };
          return {
            current: mE,
            watch: XE => (0, lE.n)((uE => {
              uE.some(TE) && (EE = null, XE(mE()))
            }))
          }
        }(),
        creativeVisibility: (0, lE.i)((function() {
          const EE = {};
          for (const OE of null !== (mE = null === (XE = AE) || void 0 === XE ? void 0 : XE.creativeItemIds()) && void 0 !== mE ? mE : []) {
            var mE, XE, lE, DE;
            const qE = (0, UE.d)(OE);
            if (void 0 === qE) continue;
            const CE = null !== (lE = pE.d.get((0, uE.h)(qE, "showInCreativeInven"))) && void 0 !== lE ? lE : null === (DE = AE) || void 0 === DE ? void 0 : DE.showInCreativeInvenOf(OE);
            "boolean" === typeof CE && (EE[qE] = CE)
          }
          return {
            publicLobby: (0, OE.y)((0, qE.d)().lobbyName),
            shownInGame: EE
          }
        }), ["connectedGameChanged"], (0, lE.e)("ShowInCreativeInven")),
        fullInventory: (0, lE.i)(yE, [], (0, lE.f)("useInventory", "useFullInventory"))
      },
      hE = {
        inventoryDropRequested: eE.b.events.inventoryDropRequested,
        chestToggled: eE.b.events.chestToggled,
        chestRefreshed: eE.b.events.chestRefreshed,
        inventorySynced: eE.b.events.inventorySynced,
        enchantingTableOpened: eE.b.events.enchantingTableOpened
      },
      jE = {
        removeInventoryItem: eE.b.commands.removeInventoryItem,
        swapInventorySlots: eE.b.commands.swapInventorySlots,
        moveInventoryItem: eE.b.commands.moveInventoryItem,
        quickMoveInventoryItem: eE.b.commands.quickMoveInventoryItem,
        closeChest: eE.b.commands.closeChest,
        setInventoryOpen(EE) {
          (0, IE.j)(cE.A.InventoryOpen, EE ? cE.A.InventoryOpen : 0)
        },
        focusCrafting: eE.b.commands.focusCrafting,
        craftRecipe: eE.b.commands.craftRecipe,
        salvageItem: eE.b.commands.salvageItem,
        enchantItem: eE.b.commands.enchantItem,
        changeIronChestPasskey(EE) {
          var mE;
          let {
            pos: XE,
            yD: uE
          } = EE;
          null === (mE = (0, CE.f)()) || void 0 === mE || mE.send(LE.d.ChangeIronChestPasskey, (0, LE.k)({
            Km: XE,
            yD: uE
          }))
        },
        openIronChest(EE) {
          var mE;
          let {
            pos: XE,
            yD: uE
          } = EE;
          null === (mE = (0, CE.f)()) || void 0 === mE || mE.send(LE.d.OpenIronChest, (0, LE.N)({
            Km: XE,
            yD: uE
          }))
        }
      },
      zE = {
        enchantingOffer: eE.b.queries.enchantingOffer
      }
  },
  43542: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE,
      g: () => DE,
      h: () => UE
    });
    var uE = XE(1595),
      OE = XE(43524);
    const pE = new TextDecoder,
      lE = new TextEncoder;

    function UE(EE, mE) {
      const XE = EE.queries.entityName(mE);
      if (XE === OE.Oc) return;
      const lE = EE.memoryData(EE.scratch(), 4 + XE, 4, "entity_name's answer");
      if (!lE) return;
      const UE = lE.getUint32(0, !0),
        DE = pE.decode(new Uint8Array(lE.buffer, lE.byteOffset + 4, XE));
      return (0, uE.e)(DE, !1, UE === OE._d ? null : UE)
    }

    function DE(EE, mE, XE) {
      const uE = lE.encode(XE);
      if (uE.length > OE.Cb) return !1;
      const pE = EE.memoryView(Uint8Array, EE.scratch(), uE.length, "has_effect's name");
      return !!pE && (pE.set(uE), 1 === EE.queries.hasEffect(mE, uE.length))
    }

    function qE(EE, mE, XE, uE) {
      const lE = EE.queries.blockData(mE, XE, uE);
      if (lE === OE.Oc) return;
      const UE = EE.memoryView(Uint8Array, EE.scratch(), lE, "block_data's answer");
      return UE ? JSON.parse(pE.decode(UE)) : void 0
    }
  },
  41392: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      d: () => CE,
      h: () => lE,
      i: () => OE,
      l: () => UE,
      m: () => qE
    });
    class uE extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function OE(EE) {
      return EE instanceof RangeError && /call stack/i.test(EE.message) || EE instanceof Error && "InternalError" === EE.name && /recursion/i.test(EE.message)
    }
    const pE = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function lE(EE) {
      var mE;
      return EE instanceof WebAssembly.RuntimeError || EE instanceof uE || OE(EE) && pE.test(null !== (mE = EE.stack) && void 0 !== mE ? mE : "")
    }

    function UE(EE, mE) {
      if (lE(EE)) throw EE;
      console.error(mE, EE)
    }

    function DE(EE, mE, XE, OE, pE) {
      if (mE % OE !== 0 || mE + XE > EE.byteLength) throw new uE(`${pE}: ${XE} bytes at ${mE}, ${OE}-aligned, outside ${EE.byteLength} bytes of memory`)
    }

    function qE(EE, mE, XE, uE, OE) {
      return 0 === XE ? null : (DE(mE, XE, uE * EE.BYTES_PER_ELEMENT, EE.BYTES_PER_ELEMENT, OE), new EE(mE, XE, uE))
    }

    function CE(EE, mE, XE, uE, OE) {
      return 0 === mE ? null : (DE(EE, mE, XE, uE, OE), new DataView(EE, mE, XE))
    }
  },
  41428: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => PE,
      f: () => eE,
      h: () => AE,
      l: () => cE,
      m: () => LE,
      q: () => CE,
      r: () => IE,
      u: () => ME
    });
    class uE extends Error {
      constructor(EE) {
        super(`the join's code did not load: ${EE instanceof Error?EE.message:String(EE)}`, {
          cause: EE
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === EE || void 0 === EE ? void 0 : EE.request
      }
    }
    let OE = null,
      pE = null,
      lE = null;
    const UE = [];
    let DE = null;

    function qE(EE, mE) {
      try {
        EE(mE)
      } catch (XE) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", XE)
      }
    }

    function CE() {
      return DE
    }

    function IE(EE) {
      null === DE ? UE.push(EE) : qE(EE, DE)
    }

    function cE(EE) {
      return OE ??= Promise.all([XE.e(100), XE.e(131), XE.e(208), XE.e(104), XE.e(249), XE.e(296), XE.e(281), XE.e(129), XE.e(337), XE.e(338), XE.e(109), XE.e(110), XE.e(279), XE.e(253), XE.e(58), XE.e(121), XE.e(340), XE.e(325), XE.e(160), XE.e(295), XE.e(341), XE.e(80)]).then((() => XE(44816))).then((mE => {
        mE.loadAudio(EE), DE = mE;
        for (const EE of UE.splice(0)) qE(EE, mE);
        return mE
      })).catch((EE => {
        throw OE = null, EE
      })), OE
    }
    async function LE(EE, mE) {
      try {
        const XE = await cE(EE);
        await XE.loadClientGame(mE)
      } catch (XE) {
        throw new uE(XE)
      }
    }

    function ME(EE, mE) {
      pE = {
        running: EE,
        shell: mE
      }
    }

    function eE() {
      return lE
    }
    async function AE(EE) {
      const mE = pE;
      if ((null === mE || void 0 === mE ? void 0 : mE.running) !== EE) throw new Error("the core's session has ended");
      const XE = await cE(mE.shell.audio).catch((EE => {
        throw new uE(EE)
      }));
      if (null !== lE) return lE;
      if (pE !== mE || EE.isStopped) throw new Error("the core stopped while the game code loaded");
      if (lE = XE.startGameHost(EE, mE.shell), null === lE) throw new Error("the core's shared tables didn't read, so the game can't start");
      return lE
    }

    function PE() {
      null !== lE && (null !== DE ? DE.endGameHost(lE) : lE.closeGame()), lE = null, pE = null
    }
  },
  43598: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      h: () => UE
    });
    var uE = XE(460),
      OE = XE(9778);
    const pE = new Set(OE.j),
      lE = new Map;

    function UE(EE, mE) {
      let XE = lE.get(mE);
      void 0 === XE && (XE = new Map, lE.set(mE, XE));
      let OE = XE.get(EE);
      return void 0 === OE && (OE = `${EE}${(0,uE.n)(mE)}`, XE.set(EE, OE)), OE
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);