export const id = 311;
export const ids = [311];
export const modules = {
  44035: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk,
      c: () => hk
    });
    const Qk = "The world isn't loaded, so no blocks can be seen.",
      hk = "The world isn't loaded, so nothing in it can be seen."
  },
  43981: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Xk,
      h: () => pk,
      i: () => lk,
      j: () => Uk
    });
    var Qk = Gk(27),
      hk = Gk(43988),
      ck = Gk(41787),
      xk = Gk(43995),
      Hk = Gk(43975),
      Jk = Gk(44002),
      dk = Gk(44010);

    function Zk(kk) {
      var mk, Gk;
      const Qk = (0, ck.i)();
      return Qk ? null === (mk = (0, hk.d)(Qk.api, kk[0], kk[1], kk[2])) || void 0 === mk || null === (Gk = mk.persisted) || void 0 === Gk ? void 0 : Gk.shared : void 0
    }

    function jk(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }
    const Mk = new Map;
    let nk = null,
      ek = 0;

    function Xk() {
      return ek
    }

    function Uk(kk) {
      const mk = null !== nk && nk.key === jk(kk.pos) ? nk.type : null;
      if (null === mk) return kk;
      let Gk = null;
      if ("Iron" === mk) {
        const {
          cachedPasskey: mk,
          ...Qk
        } = gk(kk.pos);
        Gk = {
          IH: null !== mk && void 0 !== mk ? mk : [0, 0, 0, 0],
          ...Qk
        }
      }
      return {
        ...kk,
        type: mk,
        ironChest: Gk
      }
    }

    function gk(kk) {
      const mk = Zk(kk),
        Gk = null === mk || void 0 === mk ? void 0 : mk.ownerDbId,
        Qk = function(kk) {
          var mk;
          let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zk(kk);
          const Qk = jk(kk),
            hk = Mk.get(Qk);
          return hk ? hk.lastOpened < (null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.passkeyLastUpdated) && void 0 !== mk ? mk : 0) ? (Mk.delete(Qk), null) : [...hk.IH] : null
        }(kk, mk);
      return void 0 === Gk ? {
        cachedPasskey: Qk
      } : {
        ownerDbId: Gk,
        cachedPasskey: Qk
      }
    }(0, dk.p)(xk.e, (kk => {
      const mk = (0, Jk.d)(xk.e, kk);
      if (!(0, Jk.b)(mk) || mk.Em) return;
      if (ek++, !mk.Sm || null === mk.am) return void(nk = null);
      const Gk = jk(mk.am);
      nk = {
        key: Gk,
        type: mk.Dm
      }, null !== mk.wm && Mk.set(Gk, {
        IH: [...mk.wm],
        lastOpened: Date.now()
      })
    })), (0, dk.h)((() => {
      Mk.clear(), nk = null, ek++
    })), (0, dk.l)((() => {
      Qk.l.Ij("gameConnectionResumed"), null !== nk && (nk = null, ek++, Qk.l.Ij("chestToggleFromServer", !1, !0))
    }));
    const lk = {
        boardEditRequested: {
          watch: kk => (0, Qk.n)("EditBoard", (mk => {
            let {
              pos: Gk
            } = mk;
            if (null === Gk) return void kk(null);
            const Qk = (0, ck.i)(),
              hk = (0, ck.p)();
            Qk && hk && kk(hk.readBoardToEdit(Qk.api, Qk.chunks, Gk))
          }))
        },
        ironChestOpenRequested: {
          watch: kk => (0, Qk.n)("OpenIronChest", (mk => {
            let {
              pos: Gk
            } = mk;
            kk(function(kk) {
              return {
                pos: kk,
                ...gk(kk)
              }
            }(Gk))
          }))
        }
      },
      pk = {
        writeOnBoard(kk) {
          var mk;
          let {
            pos: Gk,
            text: Qk,
            wJ: hk,
            textSize: xk
          } = kk;
          null === (mk = (0, ck.i)()) || void 0 === mk || mk.send(Hk.b.UpdateBoard, (0, Hk.V)({
            DJ: Gk,
            aJ: Qk,
            wJ: hk,
            EJ: xk
          }))
        },
        writeBook(kk) {
          var mk;
          let {
            pages: Gk,
            title: Qk,
            published: hk
          } = kk;
          null === (mk = (0, ck.i)()) || void 0 === mk || mk.send(Hk.b.UpdateBook, (0, Hk.Z)({
            Zj: Gk,
            jj: Qk,
            Mj: hk
          }))
        },
        writeNameTag(kk) {
          var mk;
          null === (mk = (0, ck.i)()) || void 0 === mk || mk.send(Hk.b.UpdateNameTag, kk)
        },
        setCustomLobbyBlock(kk) {
          let {
            pos: mk,
            blockName: Gk
          } = kk;
          const Qk = (0, ck.p)(),
            hk = (0, ck.i)();
          Qk && hk && hk.send(Hk.b.SetCustomLobbyBlock, (0, Hk.J)({
            vH: Qk.blockIdOf(Gk),
            TH: mk
          }))
        }
      }
  },
  44026: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => jk,
      e: () => xk,
      h: () => Zk
    });
    var Qk = Gk(43969),
      hk = Gk(7773),
      ck = Gk(41787);

    function xk() {
      var kk;
      const mk = null === (kk = (0, ck.i)()) || void 0 === kk ? void 0 : kk.api.localId;
      return void 0 === mk || mk === Qk._c ? null : String(mk)
    }
    const Hk = new Set;
    let Jk = null;

    function dk() {
      const kk = (0, ck.i)();
      if (null === kk) return;
      let mk = null;
      for (const Qk of Hk) try {
        Qk.follow(kk)
      } catch (Gk) {
        mk ??= {
          error: Gk
        }
      }
      if (null !== mk) throw mk.error
    }

    function Zk(kk) {
      let mk = null,
        Gk = null,
        Qk = !1;
      const xk = {
        follow(hk) {
          if (Qk || hk === mk) return;
          const ck = Gk;
          if (mk = hk, Gk = null, null === ck || void 0 === ck || ck(), Qk) return;
          const xk = kk(hk);
          Qk ? xk() : Gk = xk
        }
      };
      Hk.add(xk), Jk ??= (0, hk.u)(dk);
      const Zk = () => {
          var kk;
          (Qk = !0, Hk.delete(xk), 0 === Hk.size) && (null === (kk = Jk) || void 0 === kk || kk(), Jk = null);
          const hk = Gk;
          mk = null, Gk = null, null === hk || void 0 === hk || hk()
        },
        jk = (0, ck.i)();
      if (null !== jk) try {
        xk.follow(jk)
      } catch (Mk) {
        throw Zk(), Mk
      }
      return Zk
    }

    function jk(kk, mk, Gk) {
      return {
        current: () => {
          const Gk = (0, ck.i)();
          return null === Gk ? mk : kk(Gk)()
        },
        watch: mk => Zk((Qk => {
          const hk = kk(Qk);
          let ck = hk();
          return mk(ck), Gk((() => {
            const kk = hk();
            kk !== ck && (ck = kk, mk(kk))
          }))
        }))
      }
    }
  },
  44019: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk
    });
    var Qk = Gk(41787),
      hk = Gk(44026),
      ck = Gk(44031);

    function xk() {
      var kk, mk;
      return null !== (kk = null === (mk = (0, Qk.i)()) || void 0 === mk ? void 0 : mk.itemBridgeSources) && void 0 !== kk ? kk : ck.b
    }

    function Hk(kk) {
      return {
        current: () => xk().states[kk].current(),
        watch: mk => (0, hk.h)((Gk => {
          const Qk = Gk.itemBridgeSources.states[kk];
          return mk(Qk.current()), Qk.watch(mk)
        }))
      }
    }

    function Jk(kk) {
      return {
        watch: mk => (0, hk.h)((Gk => Gk.itemBridgeSources.events[kk].watch(mk)))
      }
    }
    const dk = {
      states: {
        inventory: Hk("inventory"),
        hotbar: Hk("hotbar"),
        crafting: Hk("crafting"),
        heldItemAim: Hk("heldItemAim")
      },
      events: {
        hotbarSlotRequested: Jk("hotbarSlotRequested"),
        hotbarScrolled: Jk("hotbarScrolled"),
        numberKeyPressed: Jk("numberKeyPressed"),
        inventoryDropRequested: Jk("inventoryDropRequested"),
        chestToggled: Jk("chestToggled"),
        chestRefreshed: Jk("chestRefreshed"),
        inventorySynced: Jk("inventorySynced"),
        enchantingTableOpened: Jk("enchantingTableOpened")
      },
      commands: {
        selectHotbarSlot: kk => xk().commands.selectHotbarSlot(kk),
        removeInventoryItem: kk => xk().commands.removeInventoryItem(kk),
        swapInventorySlots: kk => xk().commands.swapInventorySlots(kk),
        moveInventoryItem: kk => xk().commands.moveInventoryItem(kk),
        quickMoveInventoryItem: kk => xk().commands.quickMoveInventoryItem(kk),
        closeChest: kk => xk().commands.closeChest(kk),
        focusCrafting: kk => xk().commands.focusCrafting(kk),
        craftRecipe: kk => xk().commands.craftRecipe(kk),
        salvageItem: kk => xk().commands.salvageItem(kk),
        enchantItem: kk => xk().commands.enchantItem(kk)
      },
      queries: {
        enchantingOffer: kk => xk().queries.enchantingOffer(kk)
      }
    }
  },
  44031: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Jk
    });
    var Qk = Gk(44035),
      hk = Gk(42455);

    function ck(kk) {
      return {
        current: () => kk,
        watch: () => () => {}
      }
    }

    function xk() {}
    const Hk = Object.freeze([0, 0, 0]),
      Jk = {
        states: {
          health: ck({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: ck({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: ck({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: ck({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: ck({}),
          creativeVisibility: ck({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: ck(null),
          heldItemAim: ck({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: ck(!1),
          gliderBoostFuel: ck(0),
          flight: ck({
            canFly: !1,
            flying: !1
          }),
          crafting: ck({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: ck({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: ck({}),
          fullInventory: ck(!1),
          crosshairTarget: ck({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: ck(!0),
          freeCamera: ck({
            allowed: !1,
            movesFly: !1
          }),
          replay: ck(null),
          replayEdits: ck(null),
          replayRecorder: ck(hk.c),
          replayVideoExporting: ck(!1)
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
          selectHotbarSlot: xk,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: xk,
          setInventoryOpen: xk,
          changeIronChestPasskey: xk,
          dragReplayCamera: xk,
          applyTemporaryThirdPerson: xk,
          holdEmoteWheel: xk,
          recordFlyingMiddleText: xk,
          focusCrafting: xk,
          craftRecipe: () => ({
            UH: 0,
            AJ: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: xk,
          setShopOpen: xk,
          buyShopItem: xk,
          saveBedwarsQuickBuy: xk,
          setLobbyPromoShown: xk,
          lobbyManage: xk,
          sendChatMessage: () => !1,
          ignorePlayer: xk,
          reportPlayer: xk,
          reportWorldCodeChat: xk,
          requestDiscordReportKey: xk,
          reportLobbyOrGame: xk,
          playEmote: xk,
          updateMyCosmetic: xk,
          writeOnBoard: xk,
          writeBook: xk,
          writeNameTag: xk,
          setCustomLobbyBlock: xk,
          openIronChest: xk,
          sendCodeCollab: xk,
          clickCodeBlock: xk,
          bindCustomButtonKeys: xk,
          pressCustomButton: xk,
          moveReplayFreecam: xk,
          holdReplayFreecamVertical: xk,
          respawn: xk,
          wakeUp: xk,
          requestLeaderboard: xk,
          completeTask: xk,
          setServerCookie: xk,
          achievementRequest: xk,
          answerUiRequest: xk,
          chooseRewardedAd: xk,
          answerCreatorPurchase: xk,
          setCameraZoom: xk,
          setFreeCameraMovesFly: xk,
          setBlockHighlight: xk,
          setCrosshairInteractPrompt: xk,
          setLookSensitivity: xk,
          replayAction: xk,
          setReplayPlaying: xk,
          seekReplay: xk,
          setReplayCameraMode: xk,
          syncReplayCameraMode: xk,
          setReplayCameraKeyframe: xk,
          moveReplayCameraKeyframe: xk,
          deleteReplayCameraKeyframes: xk,
          setReplayPlaybackMark: xk,
          playReplayFromStart: xk,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: xk,
          exportReplayVideo: xk,
          toggleRecording: xk,
          saveClip: xk,
          setRecorderPrefs: xk,
          setReplayViewerOpen: xk
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => Qk.b,
          worldCodeAiGameState: () => Qk.c
        },
        lookups: {
          localPos: () => Hk,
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
  43971: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => ik,
      c: () => Lk,
      d: () => Ik,
      e: () => Pk,
      f: () => Ck
    });
    var Qk = Gk(44042),
      hk = Gk(434),
      ck = Gk(2600),
      xk = Gk(2612),
      Hk = Gk(6291),
      Jk = Gk(42463),
      dk = Gk(1724),
      Zk = Gk(41787),
      jk = Gk(7637),
      Mk = Gk(4210),
      nk = Gk(43975),
      ek = Gk(43981),
      Xk = Gk(44019);
    let Uk = null;

    function gk(kk) {
      const mk = new Map,
        Gk = Gk => {
          if ("string" !== typeof Gk) return;
          let Qk = mk.get(Gk);
          return void 0 === Qk && (Qk = kk(Gk), void 0 !== Qk && mk.set(Gk, Qk)), Qk
        };
      return new Proxy({}, {
        get: (kk, mk) => Gk(mk),
        has: (kk, mk) => void 0 !== Gk(mk)
      })
    }

    function lk(kk) {
      const mk = (0, Hk.e)(kk);
      return void 0 !== mk && (0, Hk.f)(mk) === kk
    }

    function pk(kk) {
      var mk;
      const Gk = null === (mk = (0, Zk.i)()) || void 0 === mk ? void 0 : mk.tables;
      if (void 0 === Gk || !lk(kk)) return;
      const Qk = {
          displayName: Gk.getDisplayName(kk)
        },
        hk = Gk.getItemStat(kk, "description");
      void 0 !== hk && null !== hk && (Qk.description = hk);
      const {
        rootName: ck
      } = Gk.getMetaInfo(kk);
      ck !== kk && (Qk.rootName = ck);
      const xk = Gk.getItemStat(kk, "armourReduction");
      return void 0 !== xk && null !== xk && (Qk.armourReduction = xk), Qk
    }(0, Zk.s)((kk => {
      Uk = kk
    }));
    const qk = (0, xk.g)("DisplayName", "Description");

    function Ck() {
      return Boolean(ck.c.get("useInventory") && ck.c.get("useFullInventory"))
    }
    let Rk = null;
    const Pk = {
        inventory: function() {
          const kk = Xk.b.states.inventory;
          let mk = null;
          const Gk = kk => {
            var Gk;
            return null === kk.chest ? kk : ((null === (Gk = mk) || void 0 === Gk ? void 0 : Gk.from) === kk && mk.chestVersion === (0, ek.d)() || (mk = {
              from: kk,
              chestVersion: (0, ek.d)(),
              view: {
                ...kk,
                chest: (0, ek.j)(kk.chest)
              }
            }), mk.view)
          };
          return {
            current: () => Gk(kk.current()),
            watch: mk => kk.watch((kk => {
              mk(Gk(kk))
            }))
          }
        }(),
        crafting: Xk.b.states.crafting,
        stationItems: {
          current() {
            var kk;
            return (null === (kk = Rk) || void 0 === kk ? void 0 : kk.namesVersion) !== (0, Hk.j)() && (Rk = {
              namesVersion: (0, Hk.j)(),
              items: {
                enchantable: gk((kk => {
                  const mk = (0, Hk.e)(kk);
                  return void 0 !== mk && null !== Uk && Uk.enchantmentPerksOf(mk).length > 0 || void 0
                })),
                salvageable: gk((kk => !(!lk(kk) || null === (0, Jk.b)(kk)) || void 0))
              }
            }), Rk.items
          },
          watch: () => () => {}
        },
        itemInfo: function() {
          let kk = null;
          const mk = () => {
            var mk;
            return (null === (mk = kk) || void 0 === mk ? void 0 : mk.namesVersion) !== (0, Hk.j)() && (kk = {
              namesVersion: (0, Hk.j)(),
              infos: gk(pk)
            }), kk.infos
          };
          return {
            current: mk,
            watch: Gk => (0, xk.s)((Qk => {
              Qk.some(qk) && (kk = null, Gk(mk()))
            }))
          }
        }(),
        creativeVisibility: (0, xk.l)((function() {
          const kk = {};
          for (const hk of null !== (mk = null === (Gk = Uk) || void 0 === Gk ? void 0 : Gk.creativeItemIds()) && void 0 !== mk ? mk : []) {
            var mk, Gk, xk, Jk;
            const dk = (0, Hk.f)(hk);
            if (void 0 === dk) continue;
            const Zk = null !== (xk = ck.c.get((0, Qk.f)(dk, "showInCreativeInven"))) && void 0 !== xk ? xk : null === (Jk = Uk) || void 0 === Jk ? void 0 : Jk.showInCreativeInvenOf(hk);
            "boolean" === typeof Zk && (kk[dk] = Zk)
          }
          return {
            publicLobby: (0, hk.t)((0, dk.c)().lobbyName),
            shownInGame: kk
          }
        }), ["connectedGameChanged"], (0, xk.g)("ShowInCreativeInven")),
        fullInventory: (0, xk.l)(Ck, [], (0, xk.k)("useInventory", "useFullInventory"))
      },
      Lk = {
        inventoryDropRequested: Xk.b.events.inventoryDropRequested,
        chestToggled: Xk.b.events.chestToggled,
        chestRefreshed: Xk.b.events.chestRefreshed,
        inventorySynced: Xk.b.events.inventorySynced,
        enchantingTableOpened: Xk.b.events.enchantingTableOpened
      },
      ik = {
        removeInventoryItem: Xk.b.commands.removeInventoryItem,
        swapInventorySlots: Xk.b.commands.swapInventorySlots,
        moveInventoryItem: Xk.b.commands.moveInventoryItem,
        quickMoveInventoryItem: Xk.b.commands.quickMoveInventoryItem,
        closeChest: Xk.b.commands.closeChest,
        setInventoryOpen(kk) {
          (0, jk.j)(Mk.z.InventoryOpen, kk ? Mk.z.InventoryOpen : 0)
        },
        focusCrafting: Xk.b.commands.focusCrafting,
        craftRecipe: Xk.b.commands.craftRecipe,
        salvageItem: Xk.b.commands.salvageItem,
        enchantItem: Xk.b.commands.enchantItem,
        changeIronChestPasskey(kk) {
          var mk;
          let {
            pos: Gk,
            IH: Qk
          } = kk;
          null === (mk = (0, Zk.i)()) || void 0 === mk || mk.send(nk.b.ChangeIronChestPasskey, (0, nk.i)({
            am: Gk,
            IH: Qk
          }))
        },
        openIronChest(kk) {
          var mk;
          let {
            pos: Gk,
            IH: Qk
          } = kk;
          null === (mk = (0, Zk.i)()) || void 0 === mk || mk.send(nk.b.OpenIronChest, (0, nk.A)({
            am: Gk,
            IH: Qk
          }))
        }
      },
      Ik = {
        enchantingOffer: Xk.b.queries.enchantingOffer
      }
  },
  43988: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => dk,
      f: () => Jk,
      g: () => Hk
    });
    var Qk = Gk(1494),
      hk = Gk(43969);
    const ck = new TextDecoder,
      xk = new TextEncoder;

    function Hk(kk, mk) {
      const Gk = kk.queries.entityName(mk);
      if (Gk === hk.Hc) return;
      const xk = kk.memoryData(kk.scratch(), 4 + Gk, 4, "entity_name's answer");
      if (!xk) return;
      const Hk = xk.getUint32(0, !0),
        Jk = ck.decode(new Uint8Array(xk.buffer, xk.byteOffset + 4, Gk));
      return (0, Qk.c)(Jk, !1, Hk === hk.Ld ? null : Hk)
    }

    function Jk(kk, mk, Gk) {
      const Qk = xk.encode(Gk);
      if (Qk.length > hk.Gb) return !1;
      const ck = kk.memoryView(Uint8Array, kk.scratch(), Qk.length, "has_effect's name");
      return !!ck && (ck.set(Qk), 1 === kk.queries.hasEffect(mk, Qk.length))
    }

    function dk(kk, mk, Gk, Qk) {
      const xk = kk.queries.blockData(mk, Gk, Qk);
      if (xk === hk.Hc) return;
      const Hk = kk.memoryView(Uint8Array, kk.scratch(), xk, "block_data's answer");
      return Hk ? JSON.parse(ck.decode(Hk)) : void 0
    }
  },
  41746: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => Zk,
      h: () => xk,
      l: () => hk,
      o: () => Hk,
      r: () => dk
    });
    class Qk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function hk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const ck = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function xk(kk) {
      var mk;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof Qk || hk(kk) && ck.test(null !== (mk = kk.stack) && void 0 !== mk ? mk : "")
    }

    function Hk(kk, mk) {
      if (xk(kk)) throw kk;
      console.error(mk, kk)
    }

    function Jk(kk, mk, Gk, hk, ck) {
      if (mk % hk !== 0 || mk + Gk > kk.byteLength) throw new Qk(`${ck}: ${Gk} bytes at ${mk}, ${hk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function dk(kk, mk, Gk, Qk, hk) {
      return 0 === Gk ? null : (Jk(mk, Gk, Qk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, hk), new kk(mk, Gk, Qk))
    }

    function Zk(kk, mk, Gk, Qk, hk) {
      return 0 === mk ? null : (Jk(kk, mk, Gk, Qk, hk), new DataView(kk, mk, Gk))
    }
  },
  41787: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk,
      g: () => gk,
      i: () => Xk,
      j: () => Uk,
      k: () => Mk,
      m: () => nk,
      p: () => Zk,
      s: () => jk,
      t: () => ek
    });
    class Qk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let hk = null,
      ck = null,
      xk = null;
    const Hk = [];
    let Jk = null;

    function dk(kk, mk) {
      try {
        kk(mk)
      } catch (Gk) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Gk)
      }
    }

    function Zk() {
      return Jk
    }

    function jk(kk) {
      null === Jk ? Hk.push(kk) : dk(kk, Jk)
    }

    function Mk(kk) {
      return hk ??= Promise.all([Gk.e(100), Gk.e(133), Gk.e(221), Gk.e(104), Gk.e(259), Gk.e(162), Gk.e(303), Gk.e(288), Gk.e(131), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(110), Gk.e(285), Gk.e(166), Gk.e(263), Gk.e(58), Gk.e(122), Gk.e(345), Gk.e(331), Gk.e(302), Gk.e(346), Gk.e(80)]).then((() => Gk(45242))).then((mk => {
        mk.loadAudio(kk), Jk = mk;
        for (const kk of Hk.splice(0)) dk(kk, mk);
        return mk
      })).catch((kk => {
        throw hk = null, kk
      })), hk
    }
    async function nk(kk, mk) {
      try {
        const Gk = await Mk(kk);
        await Gk.loadClientGame(mk)
      } catch (Gk) {
        throw new Qk(Gk)
      }
    }

    function ek(kk, mk) {
      ck = {
        running: kk,
        shell: mk
      }
    }

    function Xk() {
      return xk
    }
    async function Uk(kk) {
      const mk = ck;
      if ((null === mk || void 0 === mk ? void 0 : mk.running) !== kk) throw new Error("the core's session has ended");
      const Gk = await Mk(mk.shell.audio).catch((kk => {
        throw new Qk(kk)
      }));
      if (null !== xk) return xk;
      if (ck !== mk || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (xk = Gk.startGameHost(kk, mk.shell), null === xk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return xk
    }

    function gk() {
      null !== xk && (null !== Jk ? Jk.endGameHost(xk) : xk.closeGame()), xk = null, ck = null
    }
  },
  44042: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck,
      f: () => Hk
    });
    var Qk = Gk(450),
      hk = Gk(9852);
    const ck = new Set(hk.k),
      xk = new Map;

    function Hk(kk, mk) {
      let Gk = xk.get(mk);
      void 0 === Gk && (Gk = new Map, xk.set(mk, Gk));
      let hk = Gk.get(kk);
      return void 0 === hk && (hk = `${kk}${(0,Qk.o)(mk)}`, Gk.set(kk, hk)), hk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);