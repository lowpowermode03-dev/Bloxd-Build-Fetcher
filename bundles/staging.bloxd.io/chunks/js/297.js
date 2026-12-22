export const id = 297;
export const ids = [297];
export const modules = {
  39545: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => UF
    });
    var EF = yF(6263);

    function VF() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const LF = new BroadcastChannel(EF.n);
        LF.postMessage({
          stored: FF
        }), LF.close()
      } catch {
        return null
      }
      return FF
    }

    function UF(FF) {
      const LF = "object" === typeof FF && null !== FF ? FF.stored : null;
      return "string" === typeof LF ? LF : null
    }
  },
  39541: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      g: () => VF,
      j: () => UF
    });
    var EF = yF(6263);
    async function VF(FF, LF, yF) {
      let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const UF = ZF(await FF.getItem(EF.h, LF));
      if (null === UF || VF()) return null;
      const pF = await FF.getItem(EF.l, LF);
      return VF() ? null : (await async function(FF) {
        await Promise.all([FF.removeItem(EF.h), FF.removeItem(EF.l)])
      }(FF).catch(yF), {
        pack: UF,
        source: "string" === typeof pF ? pF : null
      })
    }

    function UF(FF) {
      return (0, EF.y)() ? Promise.resolve(null) : VF(FF, !1, (FF => {
        console.error("Error removing temporary texture pack: ", FF)
      }), EF.y)
    }

    function ZF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const LF = FF.metaData;
      return "object" !== typeof LF || null === LF || "string" !== typeof LF.id ? null : FF
    }
  },
  55405: (FF, LF, yF) => {
    function EF(FF) {
      return null === FF.gameSource ? "player" : "customGame"
    }
    yF.d(LF, {
      b: () => UF,
      e: () => GF,
      h: () => JF,
      l: () => EF
    });
    const VF = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function UF(FF) {
      return "" === FF || "string" === typeof FF && VF.test(FF)
    }

    function ZF(FF) {
      return "object" === typeof FF && null !== FF && ("earth" === FF.type || Object.entries(FF).every((FF => {
        let [LF, yF] = FF;
        return "type" === LF || UF(yF)
      })))
    }
    const pF = /(?:src|image|image-set|cross-fade)\(/i,
      uF = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      HF = /url\(/gi,
      NF = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      rF = new Set([...NF.map((FF => new URL(FF).origin)), "https://fonts.gstatic.com"]),
      AF = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function CF(FF) {
      var LF, yF;
      if (FF.includes("\\") || pF.test(FF)) return !0;
      const EF = [...FF.matchAll(uF)];
      return EF.length !== (null !== (LF = null === (yF = FF.match(HF)) || void 0 === yF ? void 0 : yF.length) && void 0 !== LF ? LF : 0) || !EF.every((FF => {
        var LF, yF, EF;
        let {
          groups: VF
        } = FF;
        return function(FF) {
          try {
            return NF.every((LF => {
              const yF = new URL(FF, LF);
              return "data:" === yF.protocol || rF.has(yF.origin) || AF.has(yF.href)
            }))
          } catch {
            return !1
          }
        }(null !== (LF = null !== (yF = null !== (EF = null === VF || void 0 === VF ? void 0 : VF.doubleQuoted) && void 0 !== EF ? EF : null === VF || void 0 === VF ? void 0 : VF.singleQuoted) && void 0 !== yF ? yF : null === VF || void 0 === VF ? void 0 : VF.unquoted) && void 0 !== LF ? LF : "")
      }))
    }

    function JF(FF) {
      var LF, yF, EF, VF, pF, uF, HF;
      const NF = [...Object.values(null !== (LF = FF.textureOverrides) && void 0 !== LF ? LF : {}), ...Object.values(null !== (yF = FF.modelOverrides) && void 0 !== yF ? yF : {})],
        rF = [...Object.values(null !== (EF = null === (VF = FF.customCss) || void 0 === VF ? void 0 : VF.fontFaces) && void 0 !== EF ? EF : {}), ...Object.values(null !== (pF = null === (uF = FF.customCss) || void 0 === uF ? void 0 : uF.classStyles) && void 0 !== pF ? pF : {})].flatMap((FF => Object.values(null !== FF && void 0 !== FF ? FF : {})));
      return !NF.every(UF) || !Object.values(null !== (HF = FF.skyBoxes) && void 0 !== HF ? HF : {}).every(ZF) || rF.some((FF => "string" === typeof FF && CF(FF)))
    }

    function GF(FF, LF) {
      if (null === FF || "player" === LF || !JF(FF)) return FF;
      const yF = {
        ...FF
      };
      return FF.textureOverrides && (yF.textureOverrides = bF(FF.textureOverrides, UF, "texture")), FF.modelOverrides && (yF.modelOverrides = bF(FF.modelOverrides, UF, "model")), FF.skyBoxes && (yF.skyBoxes = bF(FF.skyBoxes, ZF, "sky")), FF.customCss && (yF.customCss = function(FF) {
        const LF = FF => bF(FF, (FF => "string" === typeof FF && !CF(FF)), "CSS"),
          {
            fontFaces: yF,
            classStyles: EF
          } = eF(FF) ? FF : {},
          VF = {};
        for (const [UF, ZF] of Object.entries(eF(EF) ? EF : {})) VF[UF] = LF(ZF);
        return {
          fontFaces: (Array.isArray(yF) ? yF : []).map(LF),
          classStyles: VF
        }
      }(FF.customCss)), yF
    }

    function eF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function bF(FF, LF, yF) {
      const EF = Object.entries(eF(FF) ? FF : {}),
        VF = EF.filter((FF => {
          let [, yF] = FF;
          return !LF(yF)
        }));
      if (VF.length > 0) {
        const FF = VF.map((FF => {
          let [LF] = FF;
          return LF
        }));
        console.warn(`Ignoring a custom game texture pack's ${yF} files that name another site: ${FF.join(", ")}`)
      }
      return Object.fromEntries(EF.filter((FF => {
        let [, yF] = FF;
        return LF(yF)
      })))
    }
  },
  55408: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => JF,
      f: () => QF,
      j: () => vF
    });
    var EF = yF(713),
      VF = yF(3029),
      UF = yF(6256),
      ZF = yF(6263),
      pF = yF(39545),
      uF = yF(39541),
      HF = yF(55405),
      NF = yF(44386),
      rF = yF(44368),
      AF = yF(8041);
    const CF = {
      pack: null,
      gameSource: null
    };
    class JF {
      constructor(FF) {
        this.host = FF, this.ready = void 0, this.state = CF, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.yJ = !1, (0, ZF.r)(), this.ready = this.readStored()
      }
      readyWithin(FF) {
        return Promise.race([this.ready, new Promise((LF => {
          setTimeout(LF, FF)
        }))])
      }
      current() {
        return this.state
      }
      playerState() {
        return {
          pack: this.playerPack,
          gameSource: null
        }
      }
      onPlayerPackChange(FF) {
        return this.ownListeners.add(FF), () => {
          this.ownListeners.delete(FF)
        }
      }
      isUsingCustomGameTexturePack(FF) {
        return (0, rF.f)(this.state, FF)
      }
      setGamePackConfirm(FF) {
        this.confirmGamePack = FF
      }
      subscribe(FF) {
        return this.listeners.set(FF, null), this.ready.then((() => {
          this.deliver(FF)
        })), () => {
          this.listeners.delete(FF)
        }
      }
      async setPlayerPack(FF) {
        const LF = eF(FF) ? null : FF;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(LF), this.change({
          pack: LF,
          gameSource: null
        }, !1);
        const yF = await this.storePlayerPack(LF);
        return yF && this.announce(), yF
      }
      async packForGame(FF, LF, yF) {
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== yF && void 0 !== yF ? yF : performance.now() + NF.e) - performance.now()));
        const UF = ++this.picks,
          ZF = () => this.yJ || this.picks !== UF || !VF(),
          pF = () => {
            this.yJ || this.picks !== UF || VF() || this.usePlayerPack()
          },
          uF = (0, EF.e)(FF) ? (0, EF.k)(FF) : null;
        if (null === uF) return void this.usePlayerPack();
        let rF = null,
          CF = null;
        const JF = function(FF) {
          let LF;
          const yF = new Promise(((yF, EF) => {
            LF = setTimeout((() => {
              EF(new Error(`no answer in ${FF} ms`))
            }), FF)
          }));
          return yF.catch((() => {})), {
            passed: yF,
            clear: () => {
              clearTimeout(LF)
            }
          }
        }(2e4);
        try {
          const FF = await Promise.race([LF.packKey(uF), JF.passed]);
          if (null !== FF && this.onGamePack && this.state.gameSource === FF) return void pF();
          if (null !== FF && FF === this.skippedKey) return void(this.yJ || this.picks !== UF || this.usePlayerPack());
          rF = null === FF ? null : await Promise.race([GF(uF, FF, LF), JF.passed])
        } catch (vF) {
          const FF = !this.yJ && this.picks === UF && this.holdsOtherGamePack(uF);
          this.host.warn(`the texture pack of ${uF} didn't load: ${FF?"the player's own shows":"the pack in play stays"}`, vF), FF && this.usePlayerPack(), pF(), CF = {
            error: vF
          }
        } finally {
          JF.clear()
        }
        if (null !== CF) return void(ZF() || this.isUsingCustomGameTexturePack(uF) || !await this.retryAfterFailure(uF, CF.error) || ZF() || await this.packForGame(FF, LF, void 0, VF));
        if (ZF()) return void pF();
        null !== rF && (0, HF.h)(rF.pack) && (this.host.warn(`the texture pack of ${uF} names files on other sites: the player's own shows`, null), rF = null);
        const eF = null !== rF && null !== this.playerPack && (0, AF.b)(rF.pack, this.playerPack),
          bF = null === rF || eF || await this.confirmed(rF.pack, uF) ? null : rF.key;
        ZF() ? pF() : (null !== bF && (this.skippedKey = bF, rF = null), null === rF ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: rF.pack,
          gameSource: rF.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(FF) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(FF)
      }
      async confirmed(FF, LF) {
        const yF = this.confirmGamePack;
        if (null === yF) return !0;
        try {
          return await yF(FF, LF)
        } catch (EF) {
          return this.host.warn(`the texture pack prompt of ${LF} failed: the pack is skipped`, EF), !1
        }
      }
      async retryAfterFailure(FF, LF) {
        var yF;
        const EF = null === (yF = this.confirmGamePack) || void 0 === yF ? void 0 : yF.failed;
        if (void 0 === EF) return !1;
        try {
          return await EF(FF, LF)
        } catch (LF) {
          return this.host.warn(`the texture pack failure prompt of ${FF} failed: the pack is skipped`, LF), !1
        }
      }
      async readPlayerPack() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== FF && this.ownAnnouncements.delete(FF)) return;
        await this.ready;
        const LF = this.ownChanges;
        let yF;
        try {
          yF = await this.host.store.getItem(ZF.e, !0)
        } catch (VF) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", VF)
        }
        if (this.yJ || this.ownChanges !== LF) return;
        const EF = bF(yF);
        (0, AF.d)(EF, this.playerPack) || (this.ownChanges++, this.setOwn(EF), this.onGamePack || this.change({
          pack: EF,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.yJ = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: FF,
          warn: LF
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, uF.g)(FF, !0, (FF => {
          LF("the custom game's texture pack wasn't removed from storage", FF)
        })).then((FF => {
          this.takeOneShot(FF)
        }), (FF => {
          LF("the custom game's texture pack didn't read: the player's own shows", FF)
        })), FF.getItem(ZF.e, !0).then((FF => {
          this.takeStoredOwn(FF)
        }), (FF => {
          LF("the stored texture pack didn't read: the default pack shows", FF), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(FF) {
        var LF;
        null === FF || this.yJ || this.changes > 0 || this.picks > 0 || ((0, HF.h)(FF.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: FF.pack,
          gameSource: null !== (LF = FF.source) && void 0 !== LF ? LF : ""
        }))
      }
      takeStoredOwn(FF) {
        if (this.playerPicked || this.yJ) return;
        if (this.ownChanges++, this.setOwn(bF(FF)), this.onGamePack) return;
        const LF = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = LF : this.change(LF, !1)
      }
      async update() {
        const FF = this.playerPack,
          LF = null === FF || void 0 === FF ? void 0 : FF.metaData.id;
        if (!FF || !LF || !this.host.fetchLatest || LF === VF.e || LF === VF.n.CUSTOM) return;
        const yF = VF.r[LF];
        if (void 0 === yF || FF.metaData.version >= yF) return;
        let EF;
        try {
          EF = bF(await this.host.fetchLatest(LF))
        } catch (UF) {
          return void this.host.warn(`texture pack ${LF} didn't update to version ${yF}`, UF)
        }
        null === EF || this.yJ || this.playerPack !== FF || (this.ownChanges++, this.setOwn(EF), this.onGamePack || this.change({
          pack: EF,
          gameSource: null
        }, !1), await this.storePlayerPack(EF) && this.announce())
      }
      announce() {
        const FF = (0, pF.c)();
        null !== FF && this.ownAnnouncements.add(FF)
      }
      setOwn(FF) {
        this.playerPack = FF;
        for (const yF of [...this.ownListeners]) try {
          yF()
        } catch (LF) {
          this.host.warn("a texture pack listener threw", LF)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(FF) {
        try {
          return null === FF ? (await this.host.store.removeItem(ZF.e), !0) : await this.host.store.setItem(ZF.e, FF)
        } catch (LF) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", LF), !1
        }
      }
      change(FF, LF) {
        if (!this.yJ) {
          this.changes++, this.onGamePack = LF, this.state = FF;
          for (const FF of [...this.listeners.keys()]) this.deliver(FF)
        }
      }
      deliver(FF) {
        if (!this.yJ && this.listeners.has(FF) && this.listeners.get(FF) !== this.state) {
          this.listeners.set(FF, this.state);
          try {
            FF(this.state)
          } catch (LF) {
            this.host.warn("a texture pack listener threw", LF)
          }
        }
      }
    }
    async function GF(FF, LF, yF) {
      const EF = (0, uF.d)(await yF.fetchPack(LF));
      if (null !== EF) return {
        pack: EF,
        key: LF
      };
      const VF = await yF.packKey(FF);
      if (null === VF) return null;
      const UF = (0, uF.d)(await yF.fetchPack(VF));
      if (null === UF) throw new Error(`no texture pack at ${VF}`);
      return {
        pack: UF,
        key: VF
      }
    }

    function eF(FF) {
      return null === FF || FF.metaData.id === VF.e
    }

    function bF(FF) {
      const LF = (0, uF.d)(FF);
      return eF(LF) ? null : LF
    }
    async function vF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.e;
      if (null === FF.pack) return null;
      const {
        packAssets: EF
      } = await yF.e(61).then((() => yF(66324)));
      return EF(FF, LF)
    }

    function QF(FF) {
      const LF = (0, ZF.B)();
      return null === LF ? () => {} : (LF.onmessage = LF => {
        FF.readPlayerPack((0, pF.e)(LF.data))
      }, () => {
        LF.close()
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);