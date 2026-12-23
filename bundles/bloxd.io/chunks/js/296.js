export const id = 296;
export const ids = [296];
export const modules = {
  39528: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      c: () => lV
    });
    var kV = FV(6291);

    function iV() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const VV = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const GV = new BroadcastChannel(kV.k);
        GV.postMessage({
          stored: VV
        }), GV.close()
      } catch {
        return null
      }
      return VV
    }

    function lV(VV) {
      const GV = "object" === typeof VV && null !== VV ? VV.stored : null;
      return "string" === typeof GV ? GV : null
    }
  },
  39525: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      c: () => iV,
      g: () => lV
    });
    var kV = FV(6291);
    async function iV(VV, GV, FV) {
      let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const lV = fV(await VV.getItem(kV.f, GV));
      if (null === lV || iV()) return null;
      const KV = await VV.getItem(kV.i, GV);
      return iV() ? null : (await async function(VV) {
        await Promise.all([VV.removeItem(kV.f), VV.removeItem(kV.i)])
      }(VV).catch(FV), {
        pack: lV,
        source: "string" === typeof KV ? KV : null
      })
    }

    function lV(VV) {
      return (0, kV.s)() ? Promise.resolve(null) : iV(VV, !1, (VV => {
        console.error("Error removing temporary texture pack: ", VV)
      }), kV.s)
    }

    function fV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const GV = VV.metaData;
      return "object" !== typeof GV || null === GV || "string" !== typeof GV.id ? null : VV
    }
  },
  55267: (VV, GV, FV) => {
    function kV(VV) {
      return null === VV.gameSource ? "player" : "customGame"
    }
    FV.d(GV, {
      e: () => lV,
      h: () => RV,
      k: () => jV,
      o: () => kV
    });
    const iV = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function lV(VV) {
      return "" === VV || "string" === typeof VV && iV.test(VV)
    }

    function fV(VV) {
      return "object" === typeof VV && null !== VV && ("earth" === VV.type || Object.entries(VV).every((VV => {
        let [GV, FV] = VV;
        return "type" === GV || lV(FV)
      })))
    }
    const KV = /(?:src|image|image-set|cross-fade)\(/i,
      yV = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      IV = /url\(/gi,
      dV = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      XV = new Set([...dV.map((VV => new URL(VV).origin)), "https://fonts.gstatic.com"]),
      MV = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function LV(VV) {
      var GV, FV;
      if (VV.includes("\\") || KV.test(VV)) return !0;
      const kV = [...VV.matchAll(yV)];
      return kV.length !== (null !== (GV = null === (FV = VV.match(IV)) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0) || !kV.every((VV => {
        var GV, FV, kV;
        let {
          groups: iV
        } = VV;
        return function(VV) {
          try {
            return dV.every((GV => {
              const FV = new URL(VV, GV);
              return "data:" === FV.protocol || XV.has(FV.origin) || MV.has(FV.href)
            }))
          } catch {
            return !1
          }
        }(null !== (GV = null !== (FV = null !== (kV = null === iV || void 0 === iV ? void 0 : iV.doubleQuoted) && void 0 !== kV ? kV : null === iV || void 0 === iV ? void 0 : iV.singleQuoted) && void 0 !== FV ? FV : null === iV || void 0 === iV ? void 0 : iV.unquoted) && void 0 !== GV ? GV : "")
      }))
    }

    function jV(VV) {
      var GV, FV, kV, iV, KV, yV, IV;
      const dV = [...Object.values(null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {}), ...Object.values(null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {})],
        XV = [...Object.values(null !== (kV = null === (iV = VV.customCss) || void 0 === iV ? void 0 : iV.fontFaces) && void 0 !== kV ? kV : {}), ...Object.values(null !== (KV = null === (yV = VV.customCss) || void 0 === yV ? void 0 : yV.classStyles) && void 0 !== KV ? KV : {})].flatMap((VV => Object.values(null !== VV && void 0 !== VV ? VV : {})));
      return !dV.every(lV) || !Object.values(null !== (IV = VV.skyBoxes) && void 0 !== IV ? IV : {}).every(fV) || XV.some((VV => "string" === typeof VV && LV(VV)))
    }

    function RV(VV, GV) {
      if (null === VV || "player" === GV || !jV(VV)) return VV;
      const FV = {
        ...VV
      };
      return VV.textureOverrides && (FV.textureOverrides = gV(VV.textureOverrides, lV, "texture")), VV.modelOverrides && (FV.modelOverrides = gV(VV.modelOverrides, lV, "model")), VV.skyBoxes && (FV.skyBoxes = gV(VV.skyBoxes, fV, "sky")), VV.customCss && (FV.customCss = function(VV) {
        const GV = VV => gV(VV, (VV => "string" === typeof VV && !LV(VV)), "CSS"),
          {
            fontFaces: FV,
            classStyles: kV
          } = eV(VV) ? VV : {},
          iV = {};
        for (const [lV, fV] of Object.entries(eV(kV) ? kV : {})) iV[lV] = GV(fV);
        return {
          fontFaces: (Array.isArray(FV) ? FV : []).map(GV),
          classStyles: iV
        }
      }(VV.customCss)), FV
    }

    function eV(VV) {
      return "object" === typeof VV && null !== VV && !Array.isArray(VV)
    }

    function gV(VV, GV, FV) {
      const kV = Object.entries(eV(VV) ? VV : {}),
        iV = kV.filter((VV => {
          let [, FV] = VV;
          return !GV(FV)
        }));
      if (iV.length > 0) {
        const VV = iV.map((VV => {
          let [GV] = VV;
          return GV
        }));
        console.warn(`Ignoring a custom game texture pack's ${FV} files that name another site: ${VV.join(", ")}`)
      }
      return Object.fromEntries(kV.filter((VV => {
        let [, FV] = VV;
        return GV(FV)
      })))
    }
  },
  55270: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => jV,
      f: () => wV,
      j: () => YV
    });
    var kV = FV(167),
      iV = FV(3054),
      lV = FV(6276),
      fV = FV(6291),
      KV = FV(39528),
      yV = FV(39525),
      IV = FV(55267),
      dV = FV(44282),
      XV = FV(44253),
      MV = FV(8143);
    const LV = {
      pack: null,
      gameSource: null
    };
    class jV {
      constructor(VV) {
        this.host = VV, this.ready = void 0, this.state = LV, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.jj = !1, (0, fV.m)(), this.ready = this.readStored()
      }
      readyWithin(VV) {
        return Promise.race([this.ready, new Promise((GV => {
          setTimeout(GV, VV)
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
      onPlayerPackChange(VV) {
        return this.ownListeners.add(VV), () => {
          this.ownListeners.delete(VV)
        }
      }
      isUsingCustomGameTexturePack(VV) {
        return (0, XV.d)(this.state, VV)
      }
      setGamePackConfirm(VV) {
        this.confirmGamePack = VV
      }
      subscribe(VV) {
        return this.listeners.set(VV, null), this.ready.then((() => {
          this.deliver(VV)
        })), () => {
          this.listeners.delete(VV)
        }
      }
      async setPlayerPack(VV) {
        const GV = eV(VV) ? null : VV;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(GV), this.change({
          pack: GV,
          gameSource: null
        }, !1);
        const FV = await this.storePlayerPack(GV);
        return FV && this.announce(), FV
      }
      async packForGame(VV, GV, FV) {
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== FV && void 0 !== FV ? FV : performance.now() + dV.b) - performance.now()));
        const lV = ++this.picks,
          fV = () => this.jj || this.picks !== lV || !iV(),
          KV = () => {
            this.jj || this.picks !== lV || iV() || this.usePlayerPack()
          },
          yV = (0, kV.j)(VV) ? (0, kV.v)(VV) : null;
        if (null === yV) return void this.usePlayerPack();
        let XV = null,
          LV = null;
        const jV = function(VV) {
          let GV;
          const FV = new Promise(((FV, kV) => {
            GV = setTimeout((() => {
              kV(new Error(`no answer in ${VV} ms`))
            }), VV)
          }));
          return FV.catch((() => {})), {
            passed: FV,
            clear: () => {
              clearTimeout(GV)
            }
          }
        }(2e4);
        try {
          const VV = await Promise.race([GV.packKey(yV), jV.passed]);
          if (null !== VV && this.onGamePack && this.state.gameSource === VV) return void KV();
          if (null !== VV && VV === this.skippedKey) return void(this.jj || this.picks !== lV || this.usePlayerPack());
          XV = null === VV ? null : await Promise.race([RV(yV, VV, GV), jV.passed])
        } catch (YV) {
          const VV = !this.jj && this.picks === lV && this.holdsOtherGamePack(yV);
          this.host.warn(`the texture pack of ${yV} didn't load: ${VV?"the player's own shows":"the pack in play stays"}`, YV), VV && this.usePlayerPack(), KV(), LV = {
            error: YV
          }
        } finally {
          jV.clear()
        }
        if (null !== LV) return void(fV() || this.isUsingCustomGameTexturePack(yV) || !await this.retryAfterFailure(yV, LV.error) || fV() || await this.packForGame(VV, GV, void 0, iV));
        if (fV()) return void KV();
        null !== XV && (0, IV.k)(XV.pack) && (this.host.warn(`the texture pack of ${yV} names files on other sites: the player's own shows`, null), XV = null);
        const eV = null !== XV && null !== this.playerPack && (0, MV.b)(XV.pack, this.playerPack),
          gV = null === XV || eV || await this.confirmed(XV.pack, yV) ? null : XV.key;
        fV() ? KV() : (null !== gV && (this.skippedKey = gV, XV = null), null === XV ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: XV.pack,
          gameSource: XV.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(VV) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(VV)
      }
      async confirmed(VV, GV) {
        const FV = this.confirmGamePack;
        if (null === FV) return !0;
        try {
          return await FV(VV, GV)
        } catch (kV) {
          return this.host.warn(`the texture pack prompt of ${GV} failed: the pack is skipped`, kV), !1
        }
      }
      async retryAfterFailure(VV, GV) {
        var FV;
        const kV = null === (FV = this.confirmGamePack) || void 0 === FV ? void 0 : FV.failed;
        if (void 0 === kV) return !1;
        try {
          return await kV(VV, GV)
        } catch (GV) {
          return this.host.warn(`the texture pack failure prompt of ${VV} failed: the pack is skipped`, GV), !1
        }
      }
      async readPlayerPack() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== VV && this.ownAnnouncements.delete(VV)) return;
        await this.ready;
        const GV = this.ownChanges;
        let FV;
        try {
          FV = await this.host.store.getItem(fV.e, !0)
        } catch (iV) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", iV)
        }
        if (this.jj || this.ownChanges !== GV) return;
        const kV = gV(FV);
        (0, MV.c)(kV, this.playerPack) || (this.ownChanges++, this.setOwn(kV), this.onGamePack || this.change({
          pack: kV,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.jj = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: VV,
          warn: GV
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, yV.c)(VV, !0, (VV => {
          GV("the custom game's texture pack wasn't removed from storage", VV)
        })).then((VV => {
          this.takeOneShot(VV)
        }), (VV => {
          GV("the custom game's texture pack didn't read: the player's own shows", VV)
        })), VV.getItem(fV.e, !0).then((VV => {
          this.takeStoredOwn(VV)
        }), (VV => {
          GV("the stored texture pack didn't read: the default pack shows", VV), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(VV) {
        var GV;
        null === VV || this.jj || this.changes > 0 || this.picks > 0 || ((0, IV.k)(VV.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: VV.pack,
          gameSource: null !== (GV = VV.source) && void 0 !== GV ? GV : ""
        }))
      }
      takeStoredOwn(VV) {
        if (this.playerPicked || this.jj) return;
        if (this.ownChanges++, this.setOwn(gV(VV)), this.onGamePack) return;
        const GV = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = GV : this.change(GV, !1)
      }
      async update() {
        const VV = this.playerPack,
          GV = null === VV || void 0 === VV ? void 0 : VV.metaData.id;
        if (!VV || !GV || !this.host.fetchLatest || GV === iV.d || GV === iV.r.CUSTOM) return;
        const FV = iV.u[GV];
        if (void 0 === FV || VV.metaData.version >= FV) return;
        let kV;
        try {
          kV = gV(await this.host.fetchLatest(GV))
        } catch (lV) {
          return void this.host.warn(`texture pack ${GV} didn't update to version ${FV}`, lV)
        }
        null === kV || this.jj || this.playerPack !== VV || (this.ownChanges++, this.setOwn(kV), this.onGamePack || this.change({
          pack: kV,
          gameSource: null
        }, !1), await this.storePlayerPack(kV) && this.announce())
      }
      announce() {
        const VV = (0, KV.b)();
        null !== VV && this.ownAnnouncements.add(VV)
      }
      setOwn(VV) {
        this.playerPack = VV;
        for (const FV of [...this.ownListeners]) try {
          FV()
        } catch (GV) {
          this.host.warn("a texture pack listener threw", GV)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(VV) {
        try {
          return null === VV ? (await this.host.store.removeItem(fV.e), !0) : await this.host.store.setItem(fV.e, VV)
        } catch (GV) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", GV), !1
        }
      }
      change(VV, GV) {
        if (!this.jj) {
          this.changes++, this.onGamePack = GV, this.state = VV;
          for (const VV of [...this.listeners.keys()]) this.deliver(VV)
        }
      }
      deliver(VV) {
        if (!this.jj && this.listeners.has(VV) && this.listeners.get(VV) !== this.state) {
          this.listeners.set(VV, this.state);
          try {
            VV(this.state)
          } catch (GV) {
            this.host.warn("a texture pack listener threw", GV)
          }
        }
      }
    }
    async function RV(VV, GV, FV) {
      const kV = (0, yV.b)(await FV.fetchPack(GV));
      if (null !== kV) return {
        pack: kV,
        key: GV
      };
      const iV = await FV.packKey(VV);
      if (null === iV) return null;
      const lV = (0, yV.b)(await FV.fetchPack(iV));
      if (null === lV) throw new Error(`no texture pack at ${iV}`);
      return {
        pack: lV,
        key: iV
      }
    }

    function eV(VV) {
      return null === VV || VV.metaData.id === iV.d
    }

    function gV(VV) {
      const GV = (0, yV.b)(VV);
      return eV(GV) ? null : GV
    }
    async function YV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.b;
      if (null === VV.pack) return null;
      const {
        packAssets: kV
      } = await FV.e(61).then((() => FV(66233)));
      return kV(VV, GV)
    }

    function wV(VV) {
      const GV = (0, fV.w)();
      return null === GV ? () => {} : (GV.onmessage = GV => {
        VV.readPlayerPack((0, KV.c)(GV.data))
      }, () => {
        GV.close()
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);