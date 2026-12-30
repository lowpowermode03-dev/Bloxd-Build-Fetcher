export const id = 300;
export const ids = [300];
export const modules = {
  40289: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      f: () => Am
    });
    var dm = Um(6866);

    function xm() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Hm = new BroadcastChannel(dm.h);
        Hm.postMessage({
          stored: mm
        }), Hm.close()
      } catch {
        return null
      }
      return mm
    }

    function Am(mm) {
      const Hm = "object" === typeof mm && null !== mm ? mm.stored : null;
      return "string" === typeof Hm ? Hm : null
    }
  },
  40280: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      h: () => xm,
      i: () => Am
    });
    var dm = Um(6866);
    async function xm(mm, Hm, Um) {
      let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Am = Dm(await mm.getItem(dm.f, Hm));
      if (null === Am || xm()) return null;
      const Bm = await mm.getItem(dm.g, Hm);
      return xm() ? null : (await async function(mm) {
        await Promise.all([mm.removeItem(dm.f), mm.removeItem(dm.g)])
      }(mm).catch(Um), {
        pack: Am,
        source: "string" === typeof Bm ? Bm : null
      })
    }

    function Am(mm) {
      return (0, dm.o)() ? Promise.resolve(null) : xm(mm, !1, (mm => {
        console.error("Error removing temporary texture pack: ", mm)
      }), dm.o)
    }

    function Dm(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const Hm = mm.metaData;
      return "object" !== typeof Hm || null === Hm || "string" !== typeof Hm.id ? null : mm
    }
  },
  56188: (mm, Hm, Um) => {
    function dm(mm) {
      return null === mm.gameSource ? "player" : "customGame"
    }
    Um.d(Hm, {
      e: () => Am,
      i: () => Rm,
      k: () => km,
      o: () => dm
    });
    const xm = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Am(mm) {
      return "" === mm || "string" === typeof mm && xm.test(mm)
    }

    function Dm(mm) {
      return "object" === typeof mm && null !== mm && ("earth" === mm.type || Object.entries(mm).every((mm => {
        let [Hm, Um] = mm;
        return "type" === Hm || Am(Um)
      })))
    }
    const Bm = /(?:src|image|image-set|cross-fade)\(/i,
      Pm = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Lm = /url\(/gi,
      Fm = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      hm = new Set([...Fm.map((mm => new URL(mm).origin)), "https://fonts.gstatic.com"]),
      bm = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function am(mm) {
      var Hm, Um;
      if (mm.includes("\\") || Bm.test(mm)) return !0;
      const dm = [...mm.matchAll(Pm)];
      return dm.length !== (null !== (Hm = null === (Um = mm.match(Lm)) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0) || !dm.every((mm => {
        var Hm, Um, dm;
        let {
          groups: xm
        } = mm;
        return function(mm) {
          try {
            return Fm.every((Hm => {
              const Um = new URL(mm, Hm);
              return "data:" === Um.protocol || hm.has(Um.origin) || bm.has(Um.href)
            }))
          } catch {
            return !1
          }
        }(null !== (Hm = null !== (Um = null !== (dm = null === xm || void 0 === xm ? void 0 : xm.doubleQuoted) && void 0 !== dm ? dm : null === xm || void 0 === xm ? void 0 : xm.singleQuoted) && void 0 !== Um ? Um : null === xm || void 0 === xm ? void 0 : xm.unquoted) && void 0 !== Hm ? Hm : "")
      }))
    }

    function km(mm) {
      var Hm, Um, dm, xm, Bm, Pm, Lm;
      const Fm = [...Object.values(null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {}), ...Object.values(null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {})],
        hm = [...Object.values(null !== (dm = null === (xm = mm.customCss) || void 0 === xm ? void 0 : xm.fontFaces) && void 0 !== dm ? dm : {}), ...Object.values(null !== (Bm = null === (Pm = mm.customCss) || void 0 === Pm ? void 0 : Pm.classStyles) && void 0 !== Bm ? Bm : {})].flatMap((mm => Object.values(null !== mm && void 0 !== mm ? mm : {})));
      return !Fm.every(Am) || !Object.values(null !== (Lm = mm.skyBoxes) && void 0 !== Lm ? Lm : {}).every(Dm) || hm.some((mm => "string" === typeof mm && am(mm)))
    }

    function Rm(mm, Hm) {
      if (null === mm || "player" === Hm || !km(mm)) return mm;
      const Um = {
        ...mm
      };
      return mm.textureOverrides && (Um.textureOverrides = Im(mm.textureOverrides, Am, "texture")), mm.modelOverrides && (Um.modelOverrides = Im(mm.modelOverrides, Am, "model")), mm.skyBoxes && (Um.skyBoxes = Im(mm.skyBoxes, Dm, "sky")), mm.customCss && (Um.customCss = function(mm) {
        const Hm = mm => Im(mm, (mm => "string" === typeof mm && !am(mm)), "CSS"),
          {
            fontFaces: Um,
            classStyles: dm
          } = lm(mm) ? mm : {},
          xm = {};
        for (const [Am, Dm] of Object.entries(lm(dm) ? dm : {})) xm[Am] = Hm(Dm);
        return {
          fontFaces: (Array.isArray(Um) ? Um : []).map(Hm),
          classStyles: xm
        }
      }(mm.customCss)), Um
    }

    function lm(mm) {
      return "object" === typeof mm && null !== mm && !Array.isArray(mm)
    }

    function Im(mm, Hm, Um) {
      const dm = Object.entries(lm(mm) ? mm : {}),
        xm = dm.filter((mm => {
          let [, Um] = mm;
          return !Hm(Um)
        }));
      if (xm.length > 0) {
        const mm = xm.map((mm => {
          let [Hm] = mm;
          return Hm
        }));
        console.warn(`Ignoring a custom game texture pack's ${Um} files that name another site: ${mm.join(", ")}`)
      }
      return Object.fromEntries(dm.filter((mm => {
        let [, Um] = mm;
        return Hm(Um)
      })))
    }
  },
  56190: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => km,
      g: () => sm,
      j: () => Nm
    });
    var dm = Um(144),
      xm = Um(3181),
      Am = Um(6859),
      Dm = Um(6866),
      Bm = Um(40289),
      Pm = Um(40280),
      Lm = Um(56188),
      Fm = Um(45113),
      hm = Um(45089),
      bm = Um(8830);
    const am = {
      pack: null,
      gameSource: null
    };
    class km {
      constructor(mm) {
        this.host = mm, this.ready = void 0, this.state = am, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.pk = !1, (0, Dm.l)(), this.ready = this.readStored()
      }
      readyWithin(mm) {
        return Promise.race([this.ready, new Promise((Hm => {
          setTimeout(Hm, mm)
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
      onPlayerPackChange(mm) {
        return this.ownListeners.add(mm), () => {
          this.ownListeners.delete(mm)
        }
      }
      isUsingCustomGameTexturePack(mm) {
        return (0, hm.d)(this.state, mm)
      }
      setGamePackConfirm(mm) {
        this.confirmGamePack = mm
      }
      subscribe(mm) {
        return this.listeners.set(mm, null), this.ready.then((() => {
          this.deliver(mm)
        })), () => {
          this.listeners.delete(mm)
        }
      }
      async setPlayerPack(mm) {
        const Hm = lm(mm) ? null : mm;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Hm), this.change({
          pack: Hm,
          gameSource: null
        }, !1);
        const Um = await this.storePlayerPack(Hm);
        return Um && this.announce(), Um
      }
      async packForGame(mm, Hm, Um) {
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Um && void 0 !== Um ? Um : performance.now() + Fm.b) - performance.now()));
        const Am = ++this.picks,
          Dm = () => this.pk || this.picks !== Am || !xm(),
          Bm = () => {
            this.pk || this.picks !== Am || xm() || this.usePlayerPack()
          },
          Pm = (0, dm.i)(mm) ? (0, dm.r)(mm) : null;
        if (null === Pm) return void this.usePlayerPack();
        let hm = null,
          am = null;
        const km = function(mm) {
          let Hm;
          const Um = new Promise(((Um, dm) => {
            Hm = setTimeout((() => {
              dm(new Error(`no answer in ${mm} ms`))
            }), mm)
          }));
          return Um.catch((() => {})), {
            passed: Um,
            clear: () => {
              clearTimeout(Hm)
            }
          }
        }(2e4);
        try {
          const mm = await Promise.race([Hm.packKey(Pm), km.passed]);
          if (null !== mm && this.onGamePack && this.state.gameSource === mm) return void Bm();
          if (null !== mm && mm === this.skippedKey) return void(this.pk || this.picks !== Am || this.usePlayerPack());
          hm = null === mm ? null : await Promise.race([Rm(Pm, mm, Hm), km.passed])
        } catch (Nm) {
          const mm = !this.pk && this.picks === Am && this.holdsOtherGamePack(Pm);
          this.host.warn(`the texture pack of ${Pm} didn't load: ${mm?"the player's own shows":"the pack in play stays"}`, Nm), mm && this.usePlayerPack(), Bm(), am = {
            error: Nm
          }
        } finally {
          km.clear()
        }
        if (null !== am) return void(Dm() || this.isUsingCustomGameTexturePack(Pm) || !await this.retryAfterFailure(Pm, am.error) || Dm() || await this.packForGame(mm, Hm, void 0, xm));
        if (Dm()) return void Bm();
        null !== hm && (0, Lm.k)(hm.pack) && (this.host.warn(`the texture pack of ${Pm} names files on other sites: the player's own shows`, null), hm = null);
        const lm = null !== hm && null !== this.playerPack && (0, bm.e)(hm.pack, this.playerPack),
          Im = null === hm || lm || await this.confirmed(hm.pack, Pm) ? null : hm.key;
        Dm() ? Bm() : (null !== Im && (this.skippedKey = Im, hm = null), null === hm ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: hm.pack,
          gameSource: hm.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(mm) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(mm)
      }
      async confirmed(mm, Hm) {
        const Um = this.confirmGamePack;
        if (null === Um) return !0;
        try {
          return await Um(mm, Hm)
        } catch (dm) {
          return this.host.warn(`the texture pack prompt of ${Hm} failed: the pack is skipped`, dm), !1
        }
      }
      async retryAfterFailure(mm, Hm) {
        var Um;
        const dm = null === (Um = this.confirmGamePack) || void 0 === Um ? void 0 : Um.failed;
        if (void 0 === dm) return !1;
        try {
          return await dm(mm, Hm)
        } catch (Hm) {
          return this.host.warn(`the texture pack failure prompt of ${mm} failed: the pack is skipped`, Hm), !1
        }
      }
      async readPlayerPack() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== mm && this.ownAnnouncements.delete(mm)) return;
        await this.ready;
        const Hm = this.ownChanges;
        let Um;
        try {
          Um = await this.host.store.getItem(Dm.c, !0)
        } catch (xm) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", xm)
        }
        if (this.pk || this.ownChanges !== Hm) return;
        const dm = Im(Um);
        (0, bm.f)(dm, this.playerPack) || (this.ownChanges++, this.setOwn(dm), this.onGamePack || this.change({
          pack: dm,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.pk = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: mm,
          warn: Hm
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Pm.h)(mm, !0, (mm => {
          Hm("the custom game's texture pack wasn't removed from storage", mm)
        })).then((mm => {
          this.takeOneShot(mm)
        }), (mm => {
          Hm("the custom game's texture pack didn't read: the player's own shows", mm)
        })), mm.getItem(Dm.c, !0).then((mm => {
          this.takeStoredOwn(mm)
        }), (mm => {
          Hm("the stored texture pack didn't read: the default pack shows", mm), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(mm) {
        var Hm;
        null === mm || this.pk || this.changes > 0 || this.picks > 0 || ((0, Lm.k)(mm.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: mm.pack,
          gameSource: null !== (Hm = mm.source) && void 0 !== Hm ? Hm : ""
        }))
      }
      takeStoredOwn(mm) {
        if (this.playerPicked || this.pk) return;
        if (this.ownChanges++, this.setOwn(Im(mm)), this.onGamePack) return;
        const Hm = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = Hm : this.change(Hm, !1)
      }
      async update() {
        const mm = this.playerPack,
          Hm = null === mm || void 0 === mm ? void 0 : mm.metaData.id;
        if (!mm || !Hm || !this.host.fetchLatest || Hm === xm.e || Hm === xm.n.CUSTOM) return;
        const Um = xm.r[Hm];
        if (void 0 === Um || mm.metaData.version >= Um) return;
        let dm;
        try {
          dm = Im(await this.host.fetchLatest(Hm))
        } catch (Am) {
          return void this.host.warn(`texture pack ${Hm} didn't update to version ${Um}`, Am)
        }
        null === dm || this.pk || this.playerPack !== mm || (this.ownChanges++, this.setOwn(dm), this.onGamePack || this.change({
          pack: dm,
          gameSource: null
        }, !1), await this.storePlayerPack(dm) && this.announce())
      }
      announce() {
        const mm = (0, Bm.d)();
        null !== mm && this.ownAnnouncements.add(mm)
      }
      setOwn(mm) {
        this.playerPack = mm;
        for (const Um of [...this.ownListeners]) try {
          Um()
        } catch (Hm) {
          this.host.warn("a texture pack listener threw", Hm)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(mm) {
        try {
          return null === mm ? (await this.host.store.removeItem(Dm.c), !0) : await this.host.store.setItem(Dm.c, mm)
        } catch (Hm) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Hm), !1
        }
      }
      change(mm, Hm) {
        if (!this.pk) {
          this.changes++, this.onGamePack = Hm, this.state = mm;
          for (const mm of [...this.listeners.keys()]) this.deliver(mm)
        }
      }
      deliver(mm) {
        if (!this.pk && this.listeners.has(mm) && this.listeners.get(mm) !== this.state) {
          this.listeners.set(mm, this.state);
          try {
            mm(this.state)
          } catch (Hm) {
            this.host.warn("a texture pack listener threw", Hm)
          }
        }
      }
    }
    async function Rm(mm, Hm, Um) {
      const dm = (0, Pm.d)(await Um.fetchPack(Hm));
      if (null !== dm) return {
        pack: dm,
        key: Hm
      };
      const xm = await Um.packKey(mm);
      if (null === xm) return null;
      const Am = (0, Pm.d)(await Um.fetchPack(xm));
      if (null === Am) throw new Error(`no texture pack at ${xm}`);
      return {
        pack: Am,
        key: xm
      }
    }

    function lm(mm) {
      return null === mm || mm.metaData.id === xm.e
    }

    function Im(mm) {
      const Hm = (0, Pm.d)(mm);
      return lm(Hm) ? null : Hm
    }
    async function Nm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.e;
      if (null === mm.pack) return null;
      const {
        packAssets: dm
      } = await Um.e(63).then((() => Um(67052)));
      return dm(mm, Hm)
    }

    function sm(mm) {
      const Hm = (0, Dm.q)();
      return null === Hm ? () => {} : (Hm.onmessage = Hm => {
        mm.readPlayerPack((0, Bm.f)(Hm.data))
      }, () => {
        Hm.close()
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);