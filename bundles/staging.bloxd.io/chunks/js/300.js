export const id = 300;
export const ids = [300];
export const modules = {
  40057: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      e: () => AK
    });
    var pK = iK(6891);

    function aK() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const KK = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const wK = new BroadcastChannel(pK.n);
        wK.postMessage({
          stored: KK
        }), wK.close()
      } catch {
        return null
      }
      return KK
    }

    function AK(KK) {
      const wK = "object" === typeof KK && null !== KK ? KK.stored : null;
      return "string" === typeof wK ? wK : null
    }
  },
  40052: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => aK,
      g: () => AK
    });
    var pK = iK(6891);
    async function aK(KK, wK, iK) {
      let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const AK = XK(await KK.getItem(pK.h, wK));
      if (null === AK || aK()) return null;
      const VK = await KK.getItem(pK.k, wK);
      return aK() ? null : (await async function(KK) {
        await Promise.all([KK.removeItem(pK.h), KK.removeItem(pK.k)])
      }(KK).catch(iK), {
        pack: AK,
        source: "string" === typeof VK ? VK : null
      })
    }

    function AK(KK) {
      return (0, pK.w)() ? Promise.resolve(null) : aK(KK, !1, (KK => {
        console.error("Error removing temporary texture pack: ", KK)
      }), pK.w)
    }

    function XK(KK) {
      if ("object" !== typeof KK || null === KK) return null;
      const wK = KK.metaData;
      return "object" !== typeof wK || null === wK || "string" !== typeof wK.id ? null : KK
    }
  },
  56137: (KK, wK, iK) => {
    function pK(KK) {
      return null === KK.gameSource ? "player" : "customGame"
    }
    iK.d(wK, {
      d: () => AK,
      h: () => tK,
      i: () => jK,
      m: () => pK
    });
    const aK = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function AK(KK) {
      return "" === KK || "string" === typeof KK && aK.test(KK)
    }

    function XK(KK) {
      return "object" === typeof KK && null !== KK && ("earth" === KK.type || Object.entries(KK).every((KK => {
        let [wK, iK] = KK;
        return "type" === wK || AK(iK)
      })))
    }
    const VK = /(?:src|image|image-set|cross-fade)\(/i,
      rK = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      QK = /url\(/gi,
      WK = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      UK = new Set([...WK.map((KK => new URL(KK).origin)), "https://fonts.gstatic.com"]),
      vK = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function sK(KK) {
      var wK, iK;
      if (KK.includes("\\") || VK.test(KK)) return !0;
      const pK = [...KK.matchAll(rK)];
      return pK.length !== (null !== (wK = null === (iK = KK.match(QK)) || void 0 === iK ? void 0 : iK.length) && void 0 !== wK ? wK : 0) || !pK.every((KK => {
        var wK, iK, pK;
        let {
          groups: aK
        } = KK;
        return function(KK) {
          try {
            return WK.every((wK => {
              const iK = new URL(KK, wK);
              return "data:" === iK.protocol || UK.has(iK.origin) || vK.has(iK.href)
            }))
          } catch {
            return !1
          }
        }(null !== (wK = null !== (iK = null !== (pK = null === aK || void 0 === aK ? void 0 : aK.doubleQuoted) && void 0 !== pK ? pK : null === aK || void 0 === aK ? void 0 : aK.singleQuoted) && void 0 !== iK ? iK : null === aK || void 0 === aK ? void 0 : aK.unquoted) && void 0 !== wK ? wK : "")
      }))
    }

    function jK(KK) {
      var wK, iK, pK, aK, VK, rK, QK;
      const WK = [...Object.values(null !== (wK = KK.textureOverrides) && void 0 !== wK ? wK : {}), ...Object.values(null !== (iK = KK.modelOverrides) && void 0 !== iK ? iK : {})],
        UK = [...Object.values(null !== (pK = null === (aK = KK.customCss) || void 0 === aK ? void 0 : aK.fontFaces) && void 0 !== pK ? pK : {}), ...Object.values(null !== (VK = null === (rK = KK.customCss) || void 0 === rK ? void 0 : rK.classStyles) && void 0 !== VK ? VK : {})].flatMap((KK => Object.values(null !== KK && void 0 !== KK ? KK : {})));
      return !WK.every(AK) || !Object.values(null !== (QK = KK.skyBoxes) && void 0 !== QK ? QK : {}).every(XK) || UK.some((KK => "string" === typeof KK && sK(KK)))
    }

    function tK(KK, wK) {
      if (null === KK || "player" === wK || !jK(KK)) return KK;
      const iK = {
        ...KK
      };
      return KK.textureOverrides && (iK.textureOverrides = cK(KK.textureOverrides, AK, "texture")), KK.modelOverrides && (iK.modelOverrides = cK(KK.modelOverrides, AK, "model")), KK.skyBoxes && (iK.skyBoxes = cK(KK.skyBoxes, XK, "sky")), KK.customCss && (iK.customCss = function(KK) {
        const wK = KK => cK(KK, (KK => "string" === typeof KK && !sK(KK)), "CSS"),
          {
            fontFaces: iK,
            classStyles: pK
          } = RK(KK) ? KK : {},
          aK = {};
        for (const [AK, XK] of Object.entries(RK(pK) ? pK : {})) aK[AK] = wK(XK);
        return {
          fontFaces: (Array.isArray(iK) ? iK : []).map(wK),
          classStyles: aK
        }
      }(KK.customCss)), iK
    }

    function RK(KK) {
      return "object" === typeof KK && null !== KK && !Array.isArray(KK)
    }

    function cK(KK, wK, iK) {
      const pK = Object.entries(RK(KK) ? KK : {}),
        aK = pK.filter((KK => {
          let [, iK] = KK;
          return !wK(iK)
        }));
      if (aK.length > 0) {
        const KK = aK.map((KK => {
          let [wK] = KK;
          return wK
        }));
        console.warn(`Ignoring a custom game texture pack's ${iK} files that name another site: ${KK.join(", ")}`)
      }
      return Object.fromEntries(pK.filter((KK => {
        let [, iK] = KK;
        return wK(iK)
      })))
    }
  },
  56144: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => jK,
      e: () => uK,
      h: () => PK
    });
    var pK = iK(140),
      aK = iK(3196),
      AK = iK(6880),
      XK = iK(6891),
      VK = iK(40057),
      rK = iK(40052),
      QK = iK(56137),
      WK = iK(44808),
      UK = iK(44782),
      vK = iK(8895);
    const sK = {
      pack: null,
      gameSource: null
    };
    class jK {
      constructor(KK) {
        this.host = KK, this.ready = void 0, this.state = sK, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Ij = !1, (0, XK.q)(), this.ready = this.readStored()
      }
      readyWithin(KK) {
        return Promise.race([this.ready, new Promise((wK => {
          setTimeout(wK, KK)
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
      onPlayerPackChange(KK) {
        return this.ownListeners.add(KK), () => {
          this.ownListeners.delete(KK)
        }
      }
      isUsingCustomGameTexturePack(KK) {
        return (0, UK.f)(this.state, KK)
      }
      setGamePackConfirm(KK) {
        this.confirmGamePack = KK
      }
      subscribe(KK) {
        return this.listeners.set(KK, null), this.ready.then((() => {
          this.deliver(KK)
        })), () => {
          this.listeners.delete(KK)
        }
      }
      async setPlayerPack(KK) {
        const wK = RK(KK) ? null : KK;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(wK), this.change({
          pack: wK,
          gameSource: null
        }, !1);
        const iK = await this.storePlayerPack(wK);
        return iK && this.announce(), iK
      }
      async packForGame(KK, wK, iK) {
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== iK && void 0 !== iK ? iK : performance.now() + WK.b) - performance.now()));
        const AK = ++this.picks,
          XK = () => this.Ij || this.picks !== AK || !aK(),
          VK = () => {
            this.Ij || this.picks !== AK || aK() || this.usePlayerPack()
          },
          rK = (0, pK.l)(KK) ? (0, pK.w)(KK) : null;
        if (null === rK) return void this.usePlayerPack();
        let UK = null,
          sK = null;
        const jK = function(KK) {
          let wK;
          const iK = new Promise(((iK, pK) => {
            wK = setTimeout((() => {
              pK(new Error(`no answer in ${KK} ms`))
            }), KK)
          }));
          return iK.catch((() => {})), {
            passed: iK,
            clear: () => {
              clearTimeout(wK)
            }
          }
        }(2e4);
        try {
          const KK = await Promise.race([wK.packKey(rK), jK.passed]);
          if (null !== KK && this.onGamePack && this.state.gameSource === KK) return void VK();
          if (null !== KK && KK === this.skippedKey) return void(this.Ij || this.picks !== AK || this.usePlayerPack());
          UK = null === KK ? null : await Promise.race([tK(rK, KK, wK), jK.passed])
        } catch (PK) {
          const KK = !this.Ij && this.picks === AK && this.holdsOtherGamePack(rK);
          this.host.warn(`the texture pack of ${rK} didn't load: ${KK?"the player's own shows":"the pack in play stays"}`, PK), KK && this.usePlayerPack(), VK(), sK = {
            error: PK
          }
        } finally {
          jK.clear()
        }
        if (null !== sK) return void(XK() || this.isUsingCustomGameTexturePack(rK) || !await this.retryAfterFailure(rK, sK.error) || XK() || await this.packForGame(KK, wK, void 0, aK));
        if (XK()) return void VK();
        null !== UK && (0, QK.i)(UK.pack) && (this.host.warn(`the texture pack of ${rK} names files on other sites: the player's own shows`, null), UK = null);
        const RK = null !== UK && null !== this.playerPack && (0, vK.b)(UK.pack, this.playerPack),
          cK = null === UK || RK || await this.confirmed(UK.pack, rK) ? null : UK.key;
        XK() ? VK() : (null !== cK && (this.skippedKey = cK, UK = null), null === UK ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: UK.pack,
          gameSource: UK.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(KK) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(KK)
      }
      async confirmed(KK, wK) {
        const iK = this.confirmGamePack;
        if (null === iK) return !0;
        try {
          return await iK(KK, wK)
        } catch (pK) {
          return this.host.warn(`the texture pack prompt of ${wK} failed: the pack is skipped`, pK), !1
        }
      }
      async retryAfterFailure(KK, wK) {
        var iK;
        const pK = null === (iK = this.confirmGamePack) || void 0 === iK ? void 0 : iK.failed;
        if (void 0 === pK) return !1;
        try {
          return await pK(KK, wK)
        } catch (wK) {
          return this.host.warn(`the texture pack failure prompt of ${KK} failed: the pack is skipped`, wK), !1
        }
      }
      async readPlayerPack() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== KK && this.ownAnnouncements.delete(KK)) return;
        await this.ready;
        const wK = this.ownChanges;
        let iK;
        try {
          iK = await this.host.store.getItem(XK.e, !0)
        } catch (aK) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", aK)
        }
        if (this.Ij || this.ownChanges !== wK) return;
        const pK = cK(iK);
        (0, vK.d)(pK, this.playerPack) || (this.ownChanges++, this.setOwn(pK), this.onGamePack || this.change({
          pack: pK,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Ij = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: KK,
          warn: wK
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, rK.f)(KK, !0, (KK => {
          wK("the custom game's texture pack wasn't removed from storage", KK)
        })).then((KK => {
          this.takeOneShot(KK)
        }), (KK => {
          wK("the custom game's texture pack didn't read: the player's own shows", KK)
        })), KK.getItem(XK.e, !0).then((KK => {
          this.takeStoredOwn(KK)
        }), (KK => {
          wK("the stored texture pack didn't read: the default pack shows", KK), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(KK) {
        var wK;
        null === KK || this.Ij || this.changes > 0 || this.picks > 0 || ((0, QK.i)(KK.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: KK.pack,
          gameSource: null !== (wK = KK.source) && void 0 !== wK ? wK : ""
        }))
      }
      takeStoredOwn(KK) {
        if (this.playerPicked || this.Ij) return;
        if (this.ownChanges++, this.setOwn(cK(KK)), this.onGamePack) return;
        const wK = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = wK : this.change(wK, !1)
      }
      async update() {
        const KK = this.playerPack,
          wK = null === KK || void 0 === KK ? void 0 : KK.metaData.id;
        if (!KK || !wK || !this.host.fetchLatest || wK === aK.d || wK === aK.n.CUSTOM) return;
        const iK = aK.r[wK];
        if (void 0 === iK || KK.metaData.version >= iK) return;
        let pK;
        try {
          pK = cK(await this.host.fetchLatest(wK))
        } catch (AK) {
          return void this.host.warn(`texture pack ${wK} didn't update to version ${iK}`, AK)
        }
        null === pK || this.Ij || this.playerPack !== KK || (this.ownChanges++, this.setOwn(pK), this.onGamePack || this.change({
          pack: pK,
          gameSource: null
        }, !1), await this.storePlayerPack(pK) && this.announce())
      }
      announce() {
        const KK = (0, VK.b)();
        null !== KK && this.ownAnnouncements.add(KK)
      }
      setOwn(KK) {
        this.playerPack = KK;
        for (const iK of [...this.ownListeners]) try {
          iK()
        } catch (wK) {
          this.host.warn("a texture pack listener threw", wK)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(KK) {
        try {
          return null === KK ? (await this.host.store.removeItem(XK.e), !0) : await this.host.store.setItem(XK.e, KK)
        } catch (wK) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", wK), !1
        }
      }
      change(KK, wK) {
        if (!this.Ij) {
          this.changes++, this.onGamePack = wK, this.state = KK;
          for (const KK of [...this.listeners.keys()]) this.deliver(KK)
        }
      }
      deliver(KK) {
        if (!this.Ij && this.listeners.has(KK) && this.listeners.get(KK) !== this.state) {
          this.listeners.set(KK, this.state);
          try {
            KK(this.state)
          } catch (wK) {
            this.host.warn("a texture pack listener threw", wK)
          }
        }
      }
    }
    async function tK(KK, wK, iK) {
      const pK = (0, rK.d)(await iK.fetchPack(wK));
      if (null !== pK) return {
        pack: pK,
        key: wK
      };
      const aK = await iK.packKey(KK);
      if (null === aK) return null;
      const AK = (0, rK.d)(await iK.fetchPack(aK));
      if (null === AK) throw new Error(`no texture pack at ${aK}`);
      return {
        pack: AK,
        key: aK
      }
    }

    function RK(KK) {
      return null === KK || KK.metaData.id === aK.d
    }

    function cK(KK) {
      const wK = (0, rK.d)(KK);
      return RK(wK) ? null : wK
    }
    async function PK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK.d;
      if (null === KK.pack) return null;
      const {
        packAssets: pK
      } = await iK.e(63).then((() => iK(67094)));
      return pK(KK, wK)
    }

    function uK(KK) {
      const wK = (0, XK.y)();
      return null === wK ? () => {} : (wK.onmessage = wK => {
        KK.readPlayerPack((0, VK.e)(wK.data))
      }, () => {
        wK.close()
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);