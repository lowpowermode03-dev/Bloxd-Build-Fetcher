export const id = 298;
export const ids = [298];
export const modules = {
  40074: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      g: () => GZ
    });
    var aZ = QZ(6689);

    function sZ() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const fZ = new BroadcastChannel(aZ.i);
        fZ.postMessage({
          stored: ZZ
        }), fZ.close()
      } catch {
        return null
      }
      return ZZ
    }

    function GZ(ZZ) {
      const fZ = "object" === typeof ZZ && null !== ZZ ? ZZ.stored : null;
      return "string" === typeof fZ ? fZ : null
    }
  },
  40068: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      e: () => sZ,
      i: () => GZ
    });
    var aZ = QZ(6689);
    async function sZ(ZZ, fZ, QZ) {
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const GZ = pZ(await ZZ.getItem(aZ.d, fZ));
      if (null === GZ || sZ()) return null;
      const yZ = await ZZ.getItem(aZ.h, fZ);
      return sZ() ? null : (await async function(ZZ) {
        await Promise.all([ZZ.removeItem(aZ.d), ZZ.removeItem(aZ.h)])
      }(ZZ).catch(QZ), {
        pack: GZ,
        source: "string" === typeof yZ ? yZ : null
      })
    }

    function GZ(ZZ) {
      return (0, aZ.t)() ? Promise.resolve(null) : sZ(ZZ, !1, (ZZ => {
        console.error("Error removing temporary texture pack: ", ZZ)
      }), aZ.t)
    }

    function pZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ) return null;
      const fZ = ZZ.metaData;
      return "object" !== typeof fZ || null === fZ || "string" !== typeof fZ.id ? null : ZZ
    }
  },
  55961: (ZZ, fZ, QZ) => {
    function aZ(ZZ) {
      return null === ZZ.gameSource ? "player" : "customGame"
    }
    QZ.d(fZ, {
      c: () => GZ,
      e: () => uZ,
      g: () => vZ,
      h: () => aZ
    });
    const sZ = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function GZ(ZZ) {
      return "" === ZZ || "string" === typeof ZZ && sZ.test(ZZ)
    }

    function pZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && ("earth" === ZZ.type || Object.entries(ZZ).every((ZZ => {
        let [fZ, QZ] = ZZ;
        return "type" === fZ || GZ(QZ)
      })))
    }
    const yZ = /(?:src|image|image-set|cross-fade)\(/i,
      rZ = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      NZ = /url\(/gi,
      gZ = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      IZ = new Set([...gZ.map((ZZ => new URL(ZZ).origin)), "https://fonts.gstatic.com"]),
      CZ = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function KZ(ZZ) {
      var fZ, QZ;
      if (ZZ.includes("\\") || yZ.test(ZZ)) return !0;
      const aZ = [...ZZ.matchAll(rZ)];
      return aZ.length !== (null !== (fZ = null === (QZ = ZZ.match(NZ)) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0) || !aZ.every((ZZ => {
        var fZ, QZ, aZ;
        let {
          groups: sZ
        } = ZZ;
        return function(ZZ) {
          try {
            return gZ.every((fZ => {
              const QZ = new URL(ZZ, fZ);
              return "data:" === QZ.protocol || IZ.has(QZ.origin) || CZ.has(QZ.href)
            }))
          } catch {
            return !1
          }
        }(null !== (fZ = null !== (QZ = null !== (aZ = null === sZ || void 0 === sZ ? void 0 : sZ.doubleQuoted) && void 0 !== aZ ? aZ : null === sZ || void 0 === sZ ? void 0 : sZ.singleQuoted) && void 0 !== QZ ? QZ : null === sZ || void 0 === sZ ? void 0 : sZ.unquoted) && void 0 !== fZ ? fZ : "")
      }))
    }

    function vZ(ZZ) {
      var fZ, QZ, aZ, sZ, yZ, rZ, NZ;
      const gZ = [...Object.values(null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {}), ...Object.values(null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {})],
        IZ = [...Object.values(null !== (aZ = null === (sZ = ZZ.customCss) || void 0 === sZ ? void 0 : sZ.fontFaces) && void 0 !== aZ ? aZ : {}), ...Object.values(null !== (yZ = null === (rZ = ZZ.customCss) || void 0 === rZ ? void 0 : rZ.classStyles) && void 0 !== yZ ? yZ : {})].flatMap((ZZ => Object.values(null !== ZZ && void 0 !== ZZ ? ZZ : {})));
      return !gZ.every(GZ) || !Object.values(null !== (NZ = ZZ.skyBoxes) && void 0 !== NZ ? NZ : {}).every(pZ) || IZ.some((ZZ => "string" === typeof ZZ && KZ(ZZ)))
    }

    function uZ(ZZ, fZ) {
      if (null === ZZ || "player" === fZ || !vZ(ZZ)) return ZZ;
      const QZ = {
        ...ZZ
      };
      return ZZ.textureOverrides && (QZ.textureOverrides = zZ(ZZ.textureOverrides, GZ, "texture")), ZZ.modelOverrides && (QZ.modelOverrides = zZ(ZZ.modelOverrides, GZ, "model")), ZZ.skyBoxes && (QZ.skyBoxes = zZ(ZZ.skyBoxes, pZ, "sky")), ZZ.customCss && (QZ.customCss = function(ZZ) {
        const fZ = ZZ => zZ(ZZ, (ZZ => "string" === typeof ZZ && !KZ(ZZ)), "CSS"),
          {
            fontFaces: QZ,
            classStyles: aZ
          } = qZ(ZZ) ? ZZ : {},
          sZ = {};
        for (const [GZ, pZ] of Object.entries(qZ(aZ) ? aZ : {})) sZ[GZ] = fZ(pZ);
        return {
          fontFaces: (Array.isArray(QZ) ? QZ : []).map(fZ),
          classStyles: sZ
        }
      }(ZZ.customCss)), QZ
    }

    function qZ(ZZ) {
      return "object" === typeof ZZ && null !== ZZ && !Array.isArray(ZZ)
    }

    function zZ(ZZ, fZ, QZ) {
      const aZ = Object.entries(qZ(ZZ) ? ZZ : {}),
        sZ = aZ.filter((ZZ => {
          let [, QZ] = ZZ;
          return !fZ(QZ)
        }));
      if (sZ.length > 0) {
        const ZZ = sZ.map((ZZ => {
          let [fZ] = ZZ;
          return fZ
        }));
        console.warn(`Ignoring a custom game texture pack's ${QZ} files that name another site: ${ZZ.join(", ")}`)
      }
      return Object.fromEntries(aZ.filter((ZZ => {
        let [, QZ] = ZZ;
        return fZ(QZ)
      })))
    }
  },
  55969: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => vZ,
      e: () => oZ,
      g: () => hZ
    });
    var aZ = QZ(164),
      sZ = QZ(3085),
      GZ = QZ(6675),
      pZ = QZ(6689),
      yZ = QZ(40074),
      rZ = QZ(40068),
      NZ = QZ(55961),
      gZ = QZ(44838),
      IZ = QZ(44805),
      CZ = QZ(8626);
    const KZ = {
      pack: null,
      gameSource: null
    };
    class vZ {
      constructor(ZZ) {
        this.host = ZZ, this.ready = void 0, this.state = KZ, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Jv = !1, (0, pZ.m)(), this.ready = this.readStored()
      }
      readyWithin(ZZ) {
        return Promise.race([this.ready, new Promise((fZ => {
          setTimeout(fZ, ZZ)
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
      onPlayerPackChange(ZZ) {
        return this.ownListeners.add(ZZ), () => {
          this.ownListeners.delete(ZZ)
        }
      }
      isUsingCustomGameTexturePack(ZZ) {
        return (0, IZ.e)(this.state, ZZ)
      }
      setGamePackConfirm(ZZ) {
        this.confirmGamePack = ZZ
      }
      subscribe(ZZ) {
        return this.listeners.set(ZZ, null), this.ready.then((() => {
          this.deliver(ZZ)
        })), () => {
          this.listeners.delete(ZZ)
        }
      }
      async setPlayerPack(ZZ) {
        const fZ = qZ(ZZ) ? null : ZZ;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(fZ), this.change({
          pack: fZ,
          gameSource: null
        }, !1);
        const QZ = await this.storePlayerPack(fZ);
        return QZ && this.announce(), QZ
      }
      async packForGame(ZZ, fZ, QZ) {
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== QZ && void 0 !== QZ ? QZ : performance.now() + gZ.d) - performance.now()));
        const GZ = ++this.picks,
          pZ = () => this.Jv || this.picks !== GZ || !sZ(),
          yZ = () => {
            this.Jv || this.picks !== GZ || sZ() || this.usePlayerPack()
          },
          rZ = (0, aZ.l)(ZZ) ? (0, aZ.v)(ZZ) : null;
        if (null === rZ) return void this.usePlayerPack();
        let IZ = null,
          KZ = null;
        const vZ = function(ZZ) {
          let fZ;
          const QZ = new Promise(((QZ, aZ) => {
            fZ = setTimeout((() => {
              aZ(new Error(`no answer in ${ZZ} ms`))
            }), ZZ)
          }));
          return QZ.catch((() => {})), {
            passed: QZ,
            clear: () => {
              clearTimeout(fZ)
            }
          }
        }(2e4);
        try {
          const ZZ = await Promise.race([fZ.packKey(rZ), vZ.passed]);
          if (null !== ZZ && this.onGamePack && this.state.gameSource === ZZ) return void yZ();
          if (null !== ZZ && ZZ === this.skippedKey) return void(this.Jv || this.picks !== GZ || this.usePlayerPack());
          IZ = null === ZZ ? null : await Promise.race([uZ(rZ, ZZ, fZ), vZ.passed])
        } catch (hZ) {
          const ZZ = !this.Jv && this.picks === GZ && this.holdsOtherGamePack(rZ);
          this.host.warn(`the texture pack of ${rZ} didn't load: ${ZZ?"the player's own shows":"the pack in play stays"}`, hZ), ZZ && this.usePlayerPack(), yZ(), KZ = {
            error: hZ
          }
        } finally {
          vZ.clear()
        }
        if (null !== KZ) return void(pZ() || this.isUsingCustomGameTexturePack(rZ) || !await this.retryAfterFailure(rZ, KZ.error) || pZ() || await this.packForGame(ZZ, fZ, void 0, sZ));
        if (pZ()) return void yZ();
        null !== IZ && (0, NZ.g)(IZ.pack) && (this.host.warn(`the texture pack of ${rZ} names files on other sites: the player's own shows`, null), IZ = null);
        const qZ = null !== IZ && null !== this.playerPack && (0, CZ.d)(IZ.pack, this.playerPack),
          zZ = null === IZ || qZ || await this.confirmed(IZ.pack, rZ) ? null : IZ.key;
        pZ() ? yZ() : (null !== zZ && (this.skippedKey = zZ, IZ = null), null === IZ ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: IZ.pack,
          gameSource: IZ.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ZZ) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ZZ)
      }
      async confirmed(ZZ, fZ) {
        const QZ = this.confirmGamePack;
        if (null === QZ) return !0;
        try {
          return await QZ(ZZ, fZ)
        } catch (aZ) {
          return this.host.warn(`the texture pack prompt of ${fZ} failed: the pack is skipped`, aZ), !1
        }
      }
      async retryAfterFailure(ZZ, fZ) {
        var QZ;
        const aZ = null === (QZ = this.confirmGamePack) || void 0 === QZ ? void 0 : QZ.failed;
        if (void 0 === aZ) return !1;
        try {
          return await aZ(ZZ, fZ)
        } catch (fZ) {
          return this.host.warn(`the texture pack failure prompt of ${ZZ} failed: the pack is skipped`, fZ), !1
        }
      }
      async readPlayerPack() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ZZ && this.ownAnnouncements.delete(ZZ)) return;
        await this.ready;
        const fZ = this.ownChanges;
        let QZ;
        try {
          QZ = await this.host.store.getItem(pZ.b, !0)
        } catch (sZ) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", sZ)
        }
        if (this.Jv || this.ownChanges !== fZ) return;
        const aZ = zZ(QZ);
        (0, CZ.e)(aZ, this.playerPack) || (this.ownChanges++, this.setOwn(aZ), this.onGamePack || this.change({
          pack: aZ,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Jv = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ZZ,
          warn: fZ
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, rZ.e)(ZZ, !0, (ZZ => {
          fZ("the custom game's texture pack wasn't removed from storage", ZZ)
        })).then((ZZ => {
          this.takeOneShot(ZZ)
        }), (ZZ => {
          fZ("the custom game's texture pack didn't read: the player's own shows", ZZ)
        })), ZZ.getItem(pZ.b, !0).then((ZZ => {
          this.takeStoredOwn(ZZ)
        }), (ZZ => {
          fZ("the stored texture pack didn't read: the default pack shows", ZZ), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ZZ) {
        var fZ;
        null === ZZ || this.Jv || this.changes > 0 || this.picks > 0 || ((0, NZ.g)(ZZ.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ZZ.pack,
          gameSource: null !== (fZ = ZZ.source) && void 0 !== fZ ? fZ : ""
        }))
      }
      takeStoredOwn(ZZ) {
        if (this.playerPicked || this.Jv) return;
        if (this.ownChanges++, this.setOwn(zZ(ZZ)), this.onGamePack) return;
        const fZ = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = fZ : this.change(fZ, !1)
      }
      async update() {
        const ZZ = this.playerPack,
          fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.metaData.id;
        if (!ZZ || !fZ || !this.host.fetchLatest || fZ === sZ.e || fZ === sZ.r.CUSTOM) return;
        const QZ = sZ.t[fZ];
        if (void 0 === QZ || ZZ.metaData.version >= QZ) return;
        let aZ;
        try {
          aZ = zZ(await this.host.fetchLatest(fZ))
        } catch (GZ) {
          return void this.host.warn(`texture pack ${fZ} didn't update to version ${QZ}`, GZ)
        }
        null === aZ || this.Jv || this.playerPack !== ZZ || (this.ownChanges++, this.setOwn(aZ), this.onGamePack || this.change({
          pack: aZ,
          gameSource: null
        }, !1), await this.storePlayerPack(aZ) && this.announce())
      }
      announce() {
        const ZZ = (0, yZ.c)();
        null !== ZZ && this.ownAnnouncements.add(ZZ)
      }
      setOwn(ZZ) {
        this.playerPack = ZZ;
        for (const QZ of [...this.ownListeners]) try {
          QZ()
        } catch (fZ) {
          this.host.warn("a texture pack listener threw", fZ)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ZZ) {
        try {
          return null === ZZ ? (await this.host.store.removeItem(pZ.b), !0) : await this.host.store.setItem(pZ.b, ZZ)
        } catch (fZ) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", fZ), !1
        }
      }
      change(ZZ, fZ) {
        if (!this.Jv) {
          this.changes++, this.onGamePack = fZ, this.state = ZZ;
          for (const ZZ of [...this.listeners.keys()]) this.deliver(ZZ)
        }
      }
      deliver(ZZ) {
        if (!this.Jv && this.listeners.has(ZZ) && this.listeners.get(ZZ) !== this.state) {
          this.listeners.set(ZZ, this.state);
          try {
            ZZ(this.state)
          } catch (fZ) {
            this.host.warn("a texture pack listener threw", fZ)
          }
        }
      }
    }
    async function uZ(ZZ, fZ, QZ) {
      const aZ = (0, rZ.c)(await QZ.fetchPack(fZ));
      if (null !== aZ) return {
        pack: aZ,
        key: fZ
      };
      const sZ = await QZ.packKey(ZZ);
      if (null === sZ) return null;
      const GZ = (0, rZ.c)(await QZ.fetchPack(sZ));
      if (null === GZ) throw new Error(`no texture pack at ${sZ}`);
      return {
        pack: GZ,
        key: sZ
      }
    }

    function qZ(ZZ) {
      return null === ZZ || ZZ.metaData.id === sZ.e
    }

    function zZ(ZZ) {
      const fZ = (0, rZ.c)(ZZ);
      return qZ(fZ) ? null : fZ
    }
    async function hZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.c;
      if (null === ZZ.pack) return null;
      const {
        packAssets: aZ
      } = await QZ.e(62).then((() => QZ(67091)));
      return aZ(ZZ, fZ)
    }

    function oZ(ZZ) {
      const fZ = (0, pZ.x)();
      return null === fZ ? () => {} : (fZ.onmessage = fZ => {
        ZZ.readPlayerPack((0, yZ.g)(fZ.data))
      }, () => {
        fZ.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);