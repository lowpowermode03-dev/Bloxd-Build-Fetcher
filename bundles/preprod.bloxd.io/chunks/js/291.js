export const id = 291;
export const ids = [291];
export const modules = {
  39099: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE,
      h: () => pE
    });
    var uE = XE(6316);

    function OE() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const EE = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const mE = new BroadcastChannel(uE.h);
        mE.postMessage({
          stored: EE
        }), mE.close()
      } catch {
        return null
      }
      return EE
    }

    function pE(EE) {
      const mE = "object" === typeof EE && null !== EE ? EE.stored : null;
      return "string" === typeof mE ? mE : null
    }
  },
  39092: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE,
      f: () => OE,
      g: () => pE
    });
    var uE = XE(6316);
    async function OE(EE, mE, XE) {
      let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const pE = lE(await EE.getItem(uE.e, mE));
      if (null === pE || OE()) return null;
      const UE = await EE.getItem(uE.g, mE);
      return OE() ? null : (await async function(EE) {
        await Promise.all([EE.removeItem(uE.e), EE.removeItem(uE.g)])
      }(EE).catch(XE), {
        pack: pE,
        source: "string" === typeof UE ? UE : null
      })
    }

    function pE(EE) {
      return (0, uE.n)() ? Promise.resolve(null) : OE(EE, !1, (EE => {
        console.error("Error removing temporary texture pack: ", EE)
      }), uE.n)
    }

    function lE(EE) {
      if ("object" !== typeof EE || null === EE) return null;
      const mE = EE.metaData;
      return "object" !== typeof mE || null === mE || "string" !== typeof mE.id ? null : EE
    }
  },
  54818: (EE, mE, XE) => {
    function uE(EE) {
      return null === EE.gameSource ? "player" : "customGame"
    }
    XE.d(mE, {
      b: () => pE,
      e: () => eE,
      h: () => ME,
      k: () => uE
    });
    const OE = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function pE(EE) {
      return "" === EE || "string" === typeof EE && OE.test(EE)
    }

    function lE(EE) {
      return "object" === typeof EE && null !== EE && ("earth" === EE.type || Object.entries(EE).every((EE => {
        let [mE, XE] = EE;
        return "type" === mE || pE(XE)
      })))
    }
    const UE = /(?:src|image|image-set|cross-fade)\(/i,
      DE = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      qE = /url\(/gi,
      CE = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      IE = new Set([...CE.map((EE => new URL(EE).origin)), "https://fonts.gstatic.com"]),
      cE = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function LE(EE) {
      var mE, XE;
      if (EE.includes("\\") || UE.test(EE)) return !0;
      const uE = [...EE.matchAll(DE)];
      return uE.length !== (null !== (mE = null === (XE = EE.match(qE)) || void 0 === XE ? void 0 : XE.length) && void 0 !== mE ? mE : 0) || !uE.every((EE => {
        var mE, XE, uE;
        let {
          groups: OE
        } = EE;
        return function(EE) {
          try {
            return CE.every((mE => {
              const XE = new URL(EE, mE);
              return "data:" === XE.protocol || IE.has(XE.origin) || cE.has(XE.href)
            }))
          } catch {
            return !1
          }
        }(null !== (mE = null !== (XE = null !== (uE = null === OE || void 0 === OE ? void 0 : OE.doubleQuoted) && void 0 !== uE ? uE : null === OE || void 0 === OE ? void 0 : OE.singleQuoted) && void 0 !== XE ? XE : null === OE || void 0 === OE ? void 0 : OE.unquoted) && void 0 !== mE ? mE : "")
      }))
    }

    function ME(EE) {
      var mE, XE, uE, OE, UE, DE, qE;
      const CE = [...Object.values(null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {}), ...Object.values(null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {})],
        IE = [...Object.values(null !== (uE = null === (OE = EE.customCss) || void 0 === OE ? void 0 : OE.fontFaces) && void 0 !== uE ? uE : {}), ...Object.values(null !== (UE = null === (DE = EE.customCss) || void 0 === DE ? void 0 : DE.classStyles) && void 0 !== UE ? UE : {})].flatMap((EE => Object.values(null !== EE && void 0 !== EE ? EE : {})));
      return !CE.every(pE) || !Object.values(null !== (qE = EE.skyBoxes) && void 0 !== qE ? qE : {}).every(lE) || IE.some((EE => "string" === typeof EE && LE(EE)))
    }

    function eE(EE, mE) {
      if (null === EE || "player" === mE || !ME(EE)) return EE;
      const XE = {
        ...EE
      };
      return EE.textureOverrides && (XE.textureOverrides = PE(EE.textureOverrides, pE, "texture")), EE.modelOverrides && (XE.modelOverrides = PE(EE.modelOverrides, pE, "model")), EE.skyBoxes && (XE.skyBoxes = PE(EE.skyBoxes, lE, "sky")), EE.customCss && (XE.customCss = function(EE) {
        const mE = EE => PE(EE, (EE => "string" === typeof EE && !LE(EE)), "CSS"),
          {
            fontFaces: XE,
            classStyles: uE
          } = AE(EE) ? EE : {},
          OE = {};
        for (const [pE, lE] of Object.entries(AE(uE) ? uE : {})) OE[pE] = mE(lE);
        return {
          fontFaces: (Array.isArray(XE) ? XE : []).map(mE),
          classStyles: OE
        }
      }(EE.customCss)), XE
    }

    function AE(EE) {
      return "object" === typeof EE && null !== EE && !Array.isArray(EE)
    }

    function PE(EE, mE, XE) {
      const uE = Object.entries(AE(EE) ? EE : {}),
        OE = uE.filter((EE => {
          let [, XE] = EE;
          return !mE(XE)
        }));
      if (OE.length > 0) {
        const EE = OE.map((EE => {
          let [mE] = EE;
          return mE
        }));
        console.warn(`Ignoring a custom game texture pack's ${XE} files that name another site: ${EE.join(", ")}`)
      }
      return Object.fromEntries(uE.filter((EE => {
        let [, XE] = EE;
        return mE(XE)
      })))
    }
  },
  54824: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => ME,
      g: () => JE,
      h: () => oE
    });
    var uE = XE(769),
      OE = XE(3007),
      pE = XE(6308),
      lE = XE(6316),
      UE = XE(39099),
      DE = XE(39092),
      qE = XE(54818),
      CE = XE(43861),
      IE = XE(43848),
      cE = XE(8105);
    const LE = {
      pack: null,
      gameSource: null
    };
    class ME {
      constructor(EE) {
        this.host = EE, this.ready = void 0, this.state = LE, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.KL = !1, (0, lE.i)(), this.ready = this.readStored()
      }
      readyWithin(EE) {
        return Promise.race([this.ready, new Promise((mE => {
          setTimeout(mE, EE)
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
      onPlayerPackChange(EE) {
        return this.ownListeners.add(EE), () => {
          this.ownListeners.delete(EE)
        }
      }
      isUsingCustomGameTexturePack(EE) {
        return (0, IE.f)(this.state, EE)
      }
      setGamePackConfirm(EE) {
        this.confirmGamePack = EE
      }
      subscribe(EE) {
        return this.listeners.set(EE, null), this.ready.then((() => {
          this.deliver(EE)
        })), () => {
          this.listeners.delete(EE)
        }
      }
      async setPlayerPack(EE) {
        const mE = AE(EE) ? null : EE;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(mE), this.change({
          pack: mE,
          gameSource: null
        }, !1);
        const XE = await this.storePlayerPack(mE);
        return XE && this.announce(), XE
      }
      async packForGame(EE, mE, XE) {
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== XE && void 0 !== XE ? XE : performance.now() + CE.b) - performance.now()));
        const pE = ++this.picks,
          lE = () => this.KL || this.picks !== pE || !OE(),
          UE = () => {
            this.KL || this.picks !== pE || OE() || this.usePlayerPack()
          },
          DE = (0, uE.k)(EE) ? (0, uE.u)(EE) : null;
        if (null === DE) return void this.usePlayerPack();
        let IE = null,
          LE = null;
        const ME = function(EE) {
          let mE;
          const XE = new Promise(((XE, uE) => {
            mE = setTimeout((() => {
              uE(new Error(`no answer in ${EE} ms`))
            }), EE)
          }));
          return XE.catch((() => {})), {
            passed: XE,
            clear: () => {
              clearTimeout(mE)
            }
          }
        }(2e4);
        try {
          const EE = await Promise.race([mE.packKey(DE), ME.passed]);
          if (null !== EE && this.onGamePack && this.state.gameSource === EE) return void UE();
          if (null !== EE && EE === this.skippedKey) return void(this.KL || this.picks !== pE || this.usePlayerPack());
          IE = null === EE ? null : await Promise.race([eE(DE, EE, mE), ME.passed])
        } catch (oE) {
          const EE = !this.KL && this.picks === pE && this.holdsOtherGamePack(DE);
          this.host.warn(`the texture pack of ${DE} didn't load: ${EE?"the player's own shows":"the pack in play stays"}`, oE), EE && this.usePlayerPack(), UE(), LE = {
            error: oE
          }
        } finally {
          ME.clear()
        }
        if (null !== LE) return void(lE() || this.isUsingCustomGameTexturePack(DE) || !await this.retryAfterFailure(DE, LE.error) || lE() || await this.packForGame(EE, mE, void 0, OE));
        if (lE()) return void UE();
        null !== IE && (0, qE.h)(IE.pack) && (this.host.warn(`the texture pack of ${DE} names files on other sites: the player's own shows`, null), IE = null);
        const AE = null !== IE && null !== this.playerPack && (0, cE.c)(IE.pack, this.playerPack),
          PE = null === IE || AE || await this.confirmed(IE.pack, DE) ? null : IE.key;
        lE() ? UE() : (null !== PE && (this.skippedKey = PE, IE = null), null === IE ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: IE.pack,
          gameSource: IE.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(EE) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(EE)
      }
      async confirmed(EE, mE) {
        const XE = this.confirmGamePack;
        if (null === XE) return !0;
        try {
          return await XE(EE, mE)
        } catch (uE) {
          return this.host.warn(`the texture pack prompt of ${mE} failed: the pack is skipped`, uE), !1
        }
      }
      async retryAfterFailure(EE, mE) {
        var XE;
        const uE = null === (XE = this.confirmGamePack) || void 0 === XE ? void 0 : XE.failed;
        if (void 0 === uE) return !1;
        try {
          return await uE(EE, mE)
        } catch (mE) {
          return this.host.warn(`the texture pack failure prompt of ${EE} failed: the pack is skipped`, mE), !1
        }
      }
      async readPlayerPack() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== EE && this.ownAnnouncements.delete(EE)) return;
        await this.ready;
        const mE = this.ownChanges;
        let XE;
        try {
          XE = await this.host.store.getItem(lE.d, !0)
        } catch (OE) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", OE)
        }
        if (this.KL || this.ownChanges !== mE) return;
        const uE = PE(XE);
        (0, cE.g)(uE, this.playerPack) || (this.ownChanges++, this.setOwn(uE), this.onGamePack || this.change({
          pack: uE,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.KL = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: EE,
          warn: mE
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, DE.f)(EE, !0, (EE => {
          mE("the custom game's texture pack wasn't removed from storage", EE)
        })).then((EE => {
          this.takeOneShot(EE)
        }), (EE => {
          mE("the custom game's texture pack didn't read: the player's own shows", EE)
        })), EE.getItem(lE.d, !0).then((EE => {
          this.takeStoredOwn(EE)
        }), (EE => {
          mE("the stored texture pack didn't read: the default pack shows", EE), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(EE) {
        var mE;
        null === EE || this.KL || this.changes > 0 || this.picks > 0 || ((0, qE.h)(EE.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: EE.pack,
          gameSource: null !== (mE = EE.source) && void 0 !== mE ? mE : ""
        }))
      }
      takeStoredOwn(EE) {
        if (this.playerPicked || this.KL) return;
        if (this.ownChanges++, this.setOwn(PE(EE)), this.onGamePack) return;
        const mE = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = mE : this.change(mE, !1)
      }
      async update() {
        const EE = this.playerPack,
          mE = null === EE || void 0 === EE ? void 0 : EE.metaData.id;
        if (!EE || !mE || !this.host.fetchLatest || mE === OE.e || mE === OE.q.CUSTOM) return;
        const XE = OE.s[mE];
        if (void 0 === XE || EE.metaData.version >= XE) return;
        let uE;
        try {
          uE = PE(await this.host.fetchLatest(mE))
        } catch (pE) {
          return void this.host.warn(`texture pack ${mE} didn't update to version ${XE}`, pE)
        }
        null === uE || this.KL || this.playerPack !== EE || (this.ownChanges++, this.setOwn(uE), this.onGamePack || this.change({
          pack: uE,
          gameSource: null
        }, !1), await this.storePlayerPack(uE) && this.announce())
      }
      announce() {
        const EE = (0, UE.e)();
        null !== EE && this.ownAnnouncements.add(EE)
      }
      setOwn(EE) {
        this.playerPack = EE;
        for (const XE of [...this.ownListeners]) try {
          XE()
        } catch (mE) {
          this.host.warn("a texture pack listener threw", mE)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(EE) {
        try {
          return null === EE ? (await this.host.store.removeItem(lE.d), !0) : await this.host.store.setItem(lE.d, EE)
        } catch (mE) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", mE), !1
        }
      }
      change(EE, mE) {
        if (!this.KL) {
          this.changes++, this.onGamePack = mE, this.state = EE;
          for (const EE of [...this.listeners.keys()]) this.deliver(EE)
        }
      }
      deliver(EE) {
        if (!this.KL && this.listeners.has(EE) && this.listeners.get(EE) !== this.state) {
          this.listeners.set(EE, this.state);
          try {
            EE(this.state)
          } catch (mE) {
            this.host.warn("a texture pack listener threw", mE)
          }
        }
      }
    }
    async function eE(EE, mE, XE) {
      const uE = (0, DE.d)(await XE.fetchPack(mE));
      if (null !== uE) return {
        pack: uE,
        key: mE
      };
      const OE = await XE.packKey(EE);
      if (null === OE) return null;
      const pE = (0, DE.d)(await XE.fetchPack(OE));
      if (null === pE) throw new Error(`no texture pack at ${OE}`);
      return {
        pack: pE,
        key: OE
      }
    }

    function AE(EE) {
      return null === EE || EE.metaData.id === OE.e
    }

    function PE(EE) {
      const mE = (0, DE.d)(EE);
      return AE(mE) ? null : mE
    }
    async function oE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.b;
      if (null === EE.pack) return null;
      const {
        packAssets: uE
      } = await XE.e(61).then((() => XE(65451)));
      return uE(EE, mE)
    }

    function JE(EE) {
      const mE = (0, lE.p)();
      return null === mE ? () => {} : (mE.onmessage = mE => {
        EE.readPlayerPack((0, UE.h)(mE.data))
      }, () => {
        mE.close()
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);