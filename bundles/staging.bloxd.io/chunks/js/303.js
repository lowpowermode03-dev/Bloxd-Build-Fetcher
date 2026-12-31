export const id = 303;
export const ids = [303];
export const modules = {
  40591: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      i: () => XU
    });
    var EU = aU(7070);

    function cU() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const pU = new BroadcastChannel(EU.p);
        pU.postMessage({
          stored: UU
        }), pU.close()
      } catch {
        return null
      }
      return UU
    }

    function XU(UU) {
      const pU = "object" === typeof UU && null !== UU ? UU.stored : null;
      return "string" === typeof pU ? pU : null
    }
  },
  40587: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      g: () => cU,
      j: () => dU
    });
    var EU = aU(7070);
    async function cU(UU, pU, aU) {
      let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const dU = HU(await UU.getItem(EU.h, pU));
      if (null === dU || cU()) return null;
      const sU = await UU.getItem(EU.l, pU);
      return cU() ? null : (await XU(UU).catch(aU), {
        pack: dU,
        source: "string" === typeof sU ? sU : null
      })
    }
    async function XU(UU) {
      await Promise.all([UU.removeItem(EU.h), UU.removeItem(EU.l)])
    }

    function dU(UU) {
      return (0, EU.y)() ? Promise.resolve(null) : cU(UU, !1, (UU => {
        console.error("Error removing temporary texture pack: ", UU)
      }), EU.y)
    }

    function HU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const pU = UU.metaData;
      return "object" !== typeof pU || null === pU || "string" !== typeof pU.id ? null : UU
    }
  },
  56627: (UU, pU, aU) => {
    function EU(UU) {
      return null === UU.gameSource ? "player" : "customGame"
    }
    aU.d(pU, {
      d: () => XU,
      h: () => VU,
      l: () => KU,
      m: () => EU
    });
    const cU = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function XU(UU) {
      return "" === UU || "string" === typeof UU && cU.test(UU)
    }

    function dU(UU) {
      return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
        let [pU, aU] = UU;
        return "type" === pU || XU(aU)
      })))
    }
    const HU = /(?:src|image|image-set|cross-fade)\(/i,
      sU = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      hU = /url\(/gi,
      DU = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      vU = new Set([...DU.map((UU => new URL(UU).origin)), "https://fonts.gstatic.com"]),
      AU = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function nU(UU) {
      try {
        return DU.every((pU => {
          const aU = new URL(UU, pU);
          return "data:" === aU.protocol || vU.has(aU.origin) || AU.has(aU.href)
        }))
      } catch {
        return !1
      }
    }

    function MU(UU) {
      var pU, aU;
      if (UU.includes("\\") || HU.test(UU)) return !0;
      const EU = [...UU.matchAll(sU)];
      return EU.length !== (null !== (pU = null === (aU = UU.match(hU)) || void 0 === aU ? void 0 : aU.length) && void 0 !== pU ? pU : 0) || !EU.every((UU => {
        var pU, aU, EU;
        let {
          groups: cU
        } = UU;
        return nU(null !== (pU = null !== (aU = null !== (EU = null === cU || void 0 === cU ? void 0 : cU.doubleQuoted) && void 0 !== EU ? EU : null === cU || void 0 === cU ? void 0 : cU.singleQuoted) && void 0 !== aU ? aU : null === cU || void 0 === cU ? void 0 : cU.unquoted) && void 0 !== pU ? pU : "")
      }))
    }

    function KU(UU) {
      var pU, aU, EU, cU, HU, sU, hU;
      const DU = [...Object.values(null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {}), ...Object.values(null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {})],
        vU = [...Object.values(null !== (EU = null === (cU = UU.customCss) || void 0 === cU ? void 0 : cU.fontFaces) && void 0 !== EU ? EU : {}), ...Object.values(null !== (HU = null === (sU = UU.customCss) || void 0 === sU ? void 0 : sU.classStyles) && void 0 !== HU ? HU : {})].flatMap((UU => Object.values(null !== UU && void 0 !== UU ? UU : {})));
      return !DU.every(XU) || !Object.values(null !== (hU = UU.skyBoxes) && void 0 !== hU ? hU : {}).every(dU) || vU.some((UU => "string" === typeof UU && MU(UU)))
    }

    function VU(UU, pU) {
      if (null === UU || "player" === pU || !KU(UU)) return UU;
      const aU = {
        ...UU
      };
      return UU.textureOverrides && (aU.textureOverrides = rU(UU.textureOverrides, XU, "texture")), UU.modelOverrides && (aU.modelOverrides = rU(UU.modelOverrides, XU, "model")), UU.skyBoxes && (aU.skyBoxes = rU(UU.skyBoxes, dU, "sky")), UU.customCss && (aU.customCss = bU(UU.customCss)), aU
    }

    function bU(UU) {
      const pU = UU => rU(UU, (UU => "string" === typeof UU && !MU(UU)), "CSS"),
        {
          fontFaces: aU,
          classStyles: EU
        } = CU(UU) ? UU : {},
        cU = {};
      for (const [XU, dU] of Object.entries(CU(EU) ? EU : {})) cU[XU] = pU(dU);
      return {
        fontFaces: (Array.isArray(aU) ? aU : []).map(pU),
        classStyles: cU
      }
    }

    function CU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function rU(UU, pU, aU) {
      const EU = Object.entries(CU(UU) ? UU : {}),
        cU = EU.filter((UU => {
          let [, aU] = UU;
          return !pU(aU)
        }));
      if (cU.length > 0) {
        const UU = cU.map((UU => {
          let [pU] = UU;
          return pU
        }));
        console.warn(`Ignoring a custom game texture pack's ${aU} files that name another site: ${UU.join(", ")}`)
      }
      return Object.fromEntries(EU.filter((UU => {
        let [, aU] = UU;
        return pU(aU)
      })))
    }
  },
  56634: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      f: () => TU,
      h: () => rU
    });
    var EU = aU(144),
      cU = aU(3255),
      XU = aU(7061),
      dU = aU(7070),
      HU = aU(40591),
      sU = aU(40587),
      hU = aU(56627),
      DU = aU(45311),
      vU = aU(45279),
      AU = aU(8923);
    const nU = {
      pack: null,
      gameSource: null
    };
    class MU {
      constructor(UU) {
        this.host = UU, this.ready = void 0, this.state = nU, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKeys = new Set, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.gM = !1, (0, dU.q)(), this.ready = this.readStored()
      }
      readyWithin(UU) {
        return Promise.race([this.ready, new Promise((pU => {
          setTimeout(pU, UU)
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
      onPlayerPackChange(UU) {
        return this.ownListeners.add(UU), () => {
          this.ownListeners.delete(UU)
        }
      }
      isUsingCustomGameTexturePack(UU) {
        return (0, vU.c)(this.state, UU)
      }
      setGamePackConfirm(UU) {
        this.confirmGamePack = UU
      }
      subscribe(UU) {
        return this.listeners.set(UU, null), this.ready.then((() => {
          this.deliver(UU)
        })), () => {
          this.listeners.delete(UU)
        }
      }
      async setPlayerPack(UU) {
        const pU = bU(UU) ? null : UU;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(pU), this.change({
          pack: pU,
          gameSource: null
        }, !1);
        const aU = await this.storePlayerPack(pU);
        return aU && this.announce(), aU
      }
      async packForGame(UU, pU, aU) {
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
          XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        await this.readyWithin(Math.max(0, (null !== aU && void 0 !== aU ? aU : performance.now() + DU.c) - performance.now()));
        const dU = ++this.picks,
          HU = () => this.gM || this.picks !== dU || !cU(),
          sU = () => {
            this.gM || this.picks !== dU || cU() || this.usePlayerPack()
          },
          vU = (0, EU.i)(UU) ? (0, EU.s)(UU) : null;
        if (null === vU) return void this.usePlayerPack();
        let nU = null,
          MU = null;
        const bU = KU(2e4);
        try {
          const UU = await Promise.race([pU.packKey(vU), bU.passed]);
          if (null !== UU && this.onGamePack && this.state.gameSource === UU) return void sU();
          if (null !== UU && this.skippedKeys.has(UU) && !XU) return void(this.gM || this.picks !== dU || this.usePlayerPack());
          nU = null === UU ? null : await Promise.race([VU(vU, UU, pU), bU.passed])
        } catch (TU) {
          const UU = !this.gM && this.picks === dU && this.holdsOtherGamePack(vU);
          this.host.warn(`the texture pack of ${vU} didn't load: ${UU?"the player's own shows":"the pack in play stays"}`, TU), UU && this.usePlayerPack(), sU(), MU = {
            error: TU
          }
        } finally {
          bU.clear()
        }
        if (null !== MU) return void(HU() || this.isUsingCustomGameTexturePack(vU) || !await this.retryAfterFailure(vU, MU.error) || HU() || await this.packForGame(UU, pU, void 0, cU, XU));
        if (HU()) return void sU();
        null !== nU && (0, hU.l)(nU.pack) && (this.host.warn(`the texture pack of ${vU} names files on other sites: the player's own shows`, null), nU = null);
        const CU = null !== nU && null !== this.playerPack && (0, AU.d)(nU.pack, this.playerPack),
          rU = null === nU || CU || await this.confirmed(nU.pack, vU) ? null : nU.key;
        HU() ? sU() : (null !== rU && (this.skippedKeys.add(rU), nU = null), null === nU ? this.usePlayerPack() : (this.skippedKeys.delete(nU.key), this.onGamePack = !0, this.change({
          pack: nU.pack,
          gameSource: nU.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(UU) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(UU)
      }
      async confirmed(UU, pU) {
        const aU = this.confirmGamePack;
        if (null === aU) return !0;
        try {
          return await aU(UU, pU)
        } catch (EU) {
          return this.host.warn(`the texture pack prompt of ${pU} failed: the pack is skipped`, EU), !1
        }
      }
      async retryAfterFailure(UU, pU) {
        var aU;
        const EU = null === (aU = this.confirmGamePack) || void 0 === aU ? void 0 : aU.failed;
        if (void 0 === EU) return !1;
        try {
          return await EU(UU, pU)
        } catch (pU) {
          return this.host.warn(`the texture pack failure prompt of ${UU} failed: the pack is skipped`, pU), !1
        }
      }
      async readPlayerPack() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== UU && this.ownAnnouncements.delete(UU)) return;
        await this.ready;
        const pU = this.ownChanges;
        let aU;
        try {
          aU = await this.host.store.getItem(dU.e, !0)
        } catch (cU) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", cU)
        }
        if (this.gM || this.ownChanges !== pU) return;
        const EU = CU(aU);
        (0, AU.g)(EU, this.playerPack) || (this.ownChanges++, this.setOwn(EU), this.onGamePack || this.change({
          pack: EU,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.gM = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: UU,
          warn: pU
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, sU.g)(UU, !0, (UU => {
          pU("the custom game's texture pack wasn't removed from storage", UU)
        })).then((UU => {
          this.takeOneShot(UU)
        }), (UU => {
          pU("the custom game's texture pack didn't read: the player's own shows", UU)
        })), UU.getItem(dU.e, !0).then((UU => {
          this.takeStoredOwn(UU)
        }), (UU => {
          pU("the stored texture pack didn't read: the default pack shows", UU), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(UU) {
        var pU;
        null === UU || this.gM || this.changes > 0 || this.picks > 0 || ((0, hU.l)(UU.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: UU.pack,
          gameSource: null !== (pU = UU.source) && void 0 !== pU ? pU : ""
        }))
      }
      takeStoredOwn(UU) {
        if (this.playerPicked || this.gM) return;
        if (this.ownChanges++, this.setOwn(CU(UU)), this.onGamePack) return;
        const pU = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = pU : this.change(pU, !1)
      }
      async update() {
        const UU = this.playerPack,
          pU = null === UU || void 0 === UU ? void 0 : UU.metaData.id;
        if (!UU || !pU || !this.host.fetchLatest || pU === cU.e || pU === cU.u.CUSTOM) return;
        const aU = cU.y[pU];
        if (void 0 === aU || UU.metaData.version >= aU) return;
        let EU;
        try {
          EU = CU(await this.host.fetchLatest(pU))
        } catch (XU) {
          return void this.host.warn(`texture pack ${pU} didn't update to version ${aU}`, XU)
        }
        null === EU || this.gM || this.playerPack !== UU || (this.ownChanges++, this.setOwn(EU), this.onGamePack || this.change({
          pack: EU,
          gameSource: null
        }, !1), await this.storePlayerPack(EU) && this.announce())
      }
      announce() {
        const UU = (0, HU.e)();
        null !== UU && this.ownAnnouncements.add(UU)
      }
      setOwn(UU) {
        this.playerPack = UU;
        for (const aU of [...this.ownListeners]) try {
          aU()
        } catch (pU) {
          this.host.warn("a texture pack listener threw", pU)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(UU) {
        try {
          return null === UU ? (await this.host.store.removeItem(dU.e), !0) : await this.host.store.setItem(dU.e, UU)
        } catch (pU) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", pU), !1
        }
      }
      change(UU, pU) {
        if (!this.gM) {
          this.changes++, this.onGamePack = pU, this.state = UU;
          for (const UU of [...this.listeners.keys()]) this.deliver(UU)
        }
      }
      deliver(UU) {
        if (!this.gM && this.listeners.has(UU) && this.listeners.get(UU) !== this.state) {
          this.listeners.set(UU, this.state);
          try {
            UU(this.state)
          } catch (pU) {
            this.host.warn("a texture pack listener threw", pU)
          }
        }
      }
    }

    function KU(UU) {
      let pU;
      const aU = new Promise(((aU, EU) => {
        pU = setTimeout((() => {
          EU(new Error(`no answer in ${UU} ms`))
        }), UU)
      }));
      return aU.catch((() => {})), {
        passed: aU,
        clear: () => {
          clearTimeout(pU)
        }
      }
    }
    async function VU(UU, pU, aU) {
      const EU = (0, sU.d)(await aU.fetchPack(pU));
      if (null !== EU) return {
        pack: EU,
        key: pU
      };
      const cU = await aU.packKey(UU);
      if (null === cU) return null;
      const XU = (0, sU.d)(await aU.fetchPack(cU));
      if (null === XU) throw new Error(`no texture pack at ${cU}`);
      return {
        pack: XU,
        key: cU
      }
    }

    function bU(UU) {
      return null === UU || UU.metaData.id === cU.e
    }

    function CU(UU) {
      const pU = (0, sU.d)(UU);
      return bU(pU) ? null : pU
    }
    async function rU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU.c;
      if (null === UU.pack) return null;
      const {
        packAssets: EU
      } = await aU.e(63).then((() => aU(67698)));
      return EU(UU, pU)
    }

    function TU(UU) {
      const pU = (0, dU.z)();
      return null === pU ? () => {} : (pU.onmessage = pU => {
        UU.readPlayerPack((0, HU.i)(pU.data))
      }, () => {
        pU.close()
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);