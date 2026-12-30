export const id = 302;
export const ids = [302];
export const modules = {
  40323: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      f: () => kD
    });
    var cD = aD(6942);

    function mD() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ED = new BroadcastChannel(cD.i);
        ED.postMessage({
          stored: DD
        }), ED.close()
      } catch {
        return null
      }
      return DD
    }

    function kD(DD) {
      const ED = "object" === typeof DD && null !== DD ? DD.stored : null;
      return "string" === typeof ED ? ED : null
    }
  },
  40319: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      g: () => mD,
      k: () => kD
    });
    var cD = aD(6942);
    async function mD(DD, ED, aD) {
      let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const kD = TD(await DD.getItem(cD.g, ED));
      if (null === kD || mD()) return null;
      const vD = await DD.getItem(cD.h, ED);
      return mD() ? null : (await async function(DD) {
        await Promise.all([DD.removeItem(cD.g), DD.removeItem(cD.h)])
      }(DD).catch(aD), {
        pack: kD,
        source: "string" === typeof vD ? vD : null
      })
    }

    function kD(DD) {
      return (0, cD.s)() ? Promise.resolve(null) : mD(DD, !1, (DD => {
        console.error("Error removing temporary texture pack: ", DD)
      }), cD.s)
    }

    function TD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const ED = DD.metaData;
      return "object" !== typeof ED || null === ED || "string" !== typeof ED.id ? null : DD
    }
  },
  56346: (DD, ED, aD) => {
    function cD(DD) {
      return null === DD.gameSource ? "player" : "customGame"
    }
    aD.d(ED, {
      b: () => kD,
      d: () => FD,
      f: () => CD,
      i: () => cD
    });
    const mD = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function kD(DD) {
      return "" === DD || "string" === typeof DD && mD.test(DD)
    }

    function TD(DD) {
      return "object" === typeof DD && null !== DD && ("earth" === DD.type || Object.entries(DD).every((DD => {
        let [ED, aD] = DD;
        return "type" === ED || kD(aD)
      })))
    }
    const vD = /(?:src|image|image-set|cross-fade)\(/i,
      nD = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      sD = /url\(/gi,
      ID = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      uD = new Set([...ID.map((DD => new URL(DD).origin)), "https://fonts.gstatic.com"]),
      yD = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function SD(DD) {
      var ED, aD;
      if (DD.includes("\\") || vD.test(DD)) return !0;
      const cD = [...DD.matchAll(nD)];
      return cD.length !== (null !== (ED = null === (aD = DD.match(sD)) || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0) || !cD.every((DD => {
        var ED, aD, cD;
        let {
          groups: mD
        } = DD;
        return function(DD) {
          try {
            return ID.every((ED => {
              const aD = new URL(DD, ED);
              return "data:" === aD.protocol || uD.has(aD.origin) || yD.has(aD.href)
            }))
          } catch {
            return !1
          }
        }(null !== (ED = null !== (aD = null !== (cD = null === mD || void 0 === mD ? void 0 : mD.doubleQuoted) && void 0 !== cD ? cD : null === mD || void 0 === mD ? void 0 : mD.singleQuoted) && void 0 !== aD ? aD : null === mD || void 0 === mD ? void 0 : mD.unquoted) && void 0 !== ED ? ED : "")
      }))
    }

    function CD(DD) {
      var ED, aD, cD, mD, vD, nD, sD;
      const ID = [...Object.values(null !== (ED = DD.textureOverrides) && void 0 !== ED ? ED : {}), ...Object.values(null !== (aD = DD.modelOverrides) && void 0 !== aD ? aD : {})],
        uD = [...Object.values(null !== (cD = null === (mD = DD.customCss) || void 0 === mD ? void 0 : mD.fontFaces) && void 0 !== cD ? cD : {}), ...Object.values(null !== (vD = null === (nD = DD.customCss) || void 0 === nD ? void 0 : nD.classStyles) && void 0 !== vD ? vD : {})].flatMap((DD => Object.values(null !== DD && void 0 !== DD ? DD : {})));
      return !ID.every(kD) || !Object.values(null !== (sD = DD.skyBoxes) && void 0 !== sD ? sD : {}).every(TD) || uD.some((DD => "string" === typeof DD && SD(DD)))
    }

    function FD(DD, ED) {
      if (null === DD || "player" === ED || !CD(DD)) return DD;
      const aD = {
        ...DD
      };
      return DD.textureOverrides && (aD.textureOverrides = VD(DD.textureOverrides, kD, "texture")), DD.modelOverrides && (aD.modelOverrides = VD(DD.modelOverrides, kD, "model")), DD.skyBoxes && (aD.skyBoxes = VD(DD.skyBoxes, TD, "sky")), DD.customCss && (aD.customCss = function(DD) {
        const ED = DD => VD(DD, (DD => "string" === typeof DD && !SD(DD)), "CSS"),
          {
            fontFaces: aD,
            classStyles: cD
          } = jD(DD) ? DD : {},
          mD = {};
        for (const [kD, TD] of Object.entries(jD(cD) ? cD : {})) mD[kD] = ED(TD);
        return {
          fontFaces: (Array.isArray(aD) ? aD : []).map(ED),
          classStyles: mD
        }
      }(DD.customCss)), aD
    }

    function jD(DD) {
      return "object" === typeof DD && null !== DD && !Array.isArray(DD)
    }

    function VD(DD, ED, aD) {
      const cD = Object.entries(jD(DD) ? DD : {}),
        mD = cD.filter((DD => {
          let [, aD] = DD;
          return !ED(aD)
        }));
      if (mD.length > 0) {
        const DD = mD.map((DD => {
          let [ED] = DD;
          return ED
        }));
        console.warn(`Ignoring a custom game texture pack's ${aD} files that name another site: ${DD.join(", ")}`)
      }
      return Object.fromEntries(cD.filter((DD => {
        let [, aD] = DD;
        return ED(aD)
      })))
    }
  },
  56348: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => CD,
      f: () => bD,
      j: () => eD
    });
    var cD = aD(144),
      mD = aD(3196),
      kD = aD(6930),
      TD = aD(6942),
      vD = aD(40323),
      nD = aD(40319),
      sD = aD(56346),
      ID = aD(45155),
      uD = aD(45134),
      yD = aD(8836);
    const SD = {
      pack: null,
      gameSource: null
    };
    class CD {
      constructor(DD) {
        this.host = DD, this.ready = void 0, this.state = SD, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKeys = new Set, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.ZC = !1, (0, TD.k)(), this.ready = this.readStored()
      }
      readyWithin(DD) {
        return Promise.race([this.ready, new Promise((ED => {
          setTimeout(ED, DD)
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
      onPlayerPackChange(DD) {
        return this.ownListeners.add(DD), () => {
          this.ownListeners.delete(DD)
        }
      }
      isUsingCustomGameTexturePack(DD) {
        return (0, uD.e)(this.state, DD)
      }
      setGamePackConfirm(DD) {
        this.confirmGamePack = DD
      }
      subscribe(DD) {
        return this.listeners.set(DD, null), this.ready.then((() => {
          this.deliver(DD)
        })), () => {
          this.listeners.delete(DD)
        }
      }
      async setPlayerPack(DD) {
        const ED = jD(DD) ? null : DD;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ED), this.change({
          pack: ED,
          gameSource: null
        }, !1);
        const aD = await this.storePlayerPack(ED);
        return aD && this.announce(), aD
      }
      async packForGame(DD, ED, aD) {
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
          kD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        await this.readyWithin(Math.max(0, (null !== aD && void 0 !== aD ? aD : performance.now() + ID.c) - performance.now()));
        const TD = ++this.picks,
          vD = () => this.ZC || this.picks !== TD || !mD(),
          nD = () => {
            this.ZC || this.picks !== TD || mD() || this.usePlayerPack()
          },
          uD = (0, cD.k)(DD) ? (0, cD.r)(DD) : null;
        if (null === uD) return void this.usePlayerPack();
        let SD = null,
          CD = null;
        const jD = function(DD) {
          let ED;
          const aD = new Promise(((aD, cD) => {
            ED = setTimeout((() => {
              cD(new Error(`no answer in ${DD} ms`))
            }), DD)
          }));
          return aD.catch((() => {})), {
            passed: aD,
            clear: () => {
              clearTimeout(ED)
            }
          }
        }(2e4);
        try {
          const DD = await Promise.race([ED.packKey(uD), jD.passed]);
          if (null !== DD && this.onGamePack && this.state.gameSource === DD) return void nD();
          if (null !== DD && this.skippedKeys.has(DD) && !kD) return void(this.ZC || this.picks !== TD || this.usePlayerPack());
          SD = null === DD ? null : await Promise.race([FD(uD, DD, ED), jD.passed])
        } catch (bD) {
          const DD = !this.ZC && this.picks === TD && this.holdsOtherGamePack(uD);
          this.host.warn(`the texture pack of ${uD} didn't load: ${DD?"the player's own shows":"the pack in play stays"}`, bD), DD && this.usePlayerPack(), nD(), CD = {
            error: bD
          }
        } finally {
          jD.clear()
        }
        if (null !== CD) return void(vD() || this.isUsingCustomGameTexturePack(uD) || !await this.retryAfterFailure(uD, CD.error) || vD() || await this.packForGame(DD, ED, void 0, mD, kD));
        if (vD()) return void nD();
        null !== SD && (0, sD.f)(SD.pack) && (this.host.warn(`the texture pack of ${uD} names files on other sites: the player's own shows`, null), SD = null);
        const VD = null !== SD && null !== this.playerPack && (0, yD.e)(SD.pack, this.playerPack),
          eD = null === SD || VD || await this.confirmed(SD.pack, uD) ? null : SD.key;
        vD() ? nD() : (null !== eD && (this.skippedKeys.add(eD), SD = null), null === SD ? this.usePlayerPack() : (this.skippedKeys.delete(SD.key), this.onGamePack = !0, this.change({
          pack: SD.pack,
          gameSource: SD.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(DD) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(DD)
      }
      async confirmed(DD, ED) {
        const aD = this.confirmGamePack;
        if (null === aD) return !0;
        try {
          return await aD(DD, ED)
        } catch (cD) {
          return this.host.warn(`the texture pack prompt of ${ED} failed: the pack is skipped`, cD), !1
        }
      }
      async retryAfterFailure(DD, ED) {
        var aD;
        const cD = null === (aD = this.confirmGamePack) || void 0 === aD ? void 0 : aD.failed;
        if (void 0 === cD) return !1;
        try {
          return await cD(DD, ED)
        } catch (ED) {
          return this.host.warn(`the texture pack failure prompt of ${DD} failed: the pack is skipped`, ED), !1
        }
      }
      async readPlayerPack() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== DD && this.ownAnnouncements.delete(DD)) return;
        await this.ready;
        const ED = this.ownChanges;
        let aD;
        try {
          aD = await this.host.store.getItem(TD.c, !0)
        } catch (mD) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", mD)
        }
        if (this.ZC || this.ownChanges !== ED) return;
        const cD = VD(aD);
        (0, yD.h)(cD, this.playerPack) || (this.ownChanges++, this.setOwn(cD), this.onGamePack || this.change({
          pack: cD,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.ZC = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: DD,
          warn: ED
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, nD.g)(DD, !0, (DD => {
          ED("the custom game's texture pack wasn't removed from storage", DD)
        })).then((DD => {
          this.takeOneShot(DD)
        }), (DD => {
          ED("the custom game's texture pack didn't read: the player's own shows", DD)
        })), DD.getItem(TD.c, !0).then((DD => {
          this.takeStoredOwn(DD)
        }), (DD => {
          ED("the stored texture pack didn't read: the default pack shows", DD), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(DD) {
        var ED;
        null === DD || this.ZC || this.changes > 0 || this.picks > 0 || ((0, sD.f)(DD.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: DD.pack,
          gameSource: null !== (ED = DD.source) && void 0 !== ED ? ED : ""
        }))
      }
      takeStoredOwn(DD) {
        if (this.playerPicked || this.ZC) return;
        if (this.ownChanges++, this.setOwn(VD(DD)), this.onGamePack) return;
        const ED = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = ED : this.change(ED, !1)
      }
      async update() {
        const DD = this.playerPack,
          ED = null === DD || void 0 === DD ? void 0 : DD.metaData.id;
        if (!DD || !ED || !this.host.fetchLatest || ED === mD.d || ED === mD.q.CUSTOM) return;
        const aD = mD.r[ED];
        if (void 0 === aD || DD.metaData.version >= aD) return;
        let cD;
        try {
          cD = VD(await this.host.fetchLatest(ED))
        } catch (kD) {
          return void this.host.warn(`texture pack ${ED} didn't update to version ${aD}`, kD)
        }
        null === cD || this.ZC || this.playerPack !== DD || (this.ownChanges++, this.setOwn(cD), this.onGamePack || this.change({
          pack: cD,
          gameSource: null
        }, !1), await this.storePlayerPack(cD) && this.announce())
      }
      announce() {
        const DD = (0, vD.d)();
        null !== DD && this.ownAnnouncements.add(DD)
      }
      setOwn(DD) {
        this.playerPack = DD;
        for (const aD of [...this.ownListeners]) try {
          aD()
        } catch (ED) {
          this.host.warn("a texture pack listener threw", ED)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(DD) {
        try {
          return null === DD ? (await this.host.store.removeItem(TD.c), !0) : await this.host.store.setItem(TD.c, DD)
        } catch (ED) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ED), !1
        }
      }
      change(DD, ED) {
        if (!this.ZC) {
          this.changes++, this.onGamePack = ED, this.state = DD;
          for (const DD of [...this.listeners.keys()]) this.deliver(DD)
        }
      }
      deliver(DD) {
        if (!this.ZC && this.listeners.has(DD) && this.listeners.get(DD) !== this.state) {
          this.listeners.set(DD, this.state);
          try {
            DD(this.state)
          } catch (ED) {
            this.host.warn("a texture pack listener threw", ED)
          }
        }
      }
    }
    async function FD(DD, ED, aD) {
      const cD = (0, nD.e)(await aD.fetchPack(ED));
      if (null !== cD) return {
        pack: cD,
        key: ED
      };
      const mD = await aD.packKey(DD);
      if (null === mD) return null;
      const kD = (0, nD.e)(await aD.fetchPack(mD));
      if (null === kD) throw new Error(`no texture pack at ${mD}`);
      return {
        pack: kD,
        key: mD
      }
    }

    function jD(DD) {
      return null === DD || DD.metaData.id === mD.d
    }

    function VD(DD) {
      const ED = (0, nD.e)(DD);
      return jD(ED) ? null : ED
    }
    async function eD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.d;
      if (null === DD.pack) return null;
      const {
        packAssets: cD
      } = await aD.e(63).then((() => aD(67283)));
      return cD(DD, ED)
    }

    function bD(DD) {
      const ED = (0, TD.t)();
      return null === ED ? () => {} : (ED.onmessage = ED => {
        DD.readPlayerPack((0, vD.f)(ED.data))
      }, () => {
        ED.close()
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);