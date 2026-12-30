export const id = 302;
export const ids = [302];
export const modules = {
  39995: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      g: () => Om
    });
    var am = Qm(6928);

    function Xm() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const mm = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const xm = new BroadcastChannel(am.i);
        xm.postMessage({
          stored: mm
        }), xm.close()
      } catch {
        return null
      }
      return mm
    }

    function Om(mm) {
      const xm = "object" === typeof mm && null !== mm ? mm.stored : null;
      return "string" === typeof xm ? xm : null
    }
  },
  39993: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      g: () => Xm,
      j: () => Om
    });
    var am = Qm(6928);
    async function Xm(mm, xm, Qm) {
      let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Om = nm(await mm.getItem(am.d, xm));
      if (null === Om || Xm()) return null;
      const gm = await mm.getItem(am.f, xm);
      return Xm() ? null : (await async function(mm) {
        await Promise.all([mm.removeItem(am.d), mm.removeItem(am.f)])
      }(mm).catch(Qm), {
        pack: Om,
        source: "string" === typeof gm ? gm : null
      })
    }

    function Om(mm) {
      return (0, am.q)() ? Promise.resolve(null) : Xm(mm, !1, (mm => {
        console.error("Error removing temporary texture pack: ", mm)
      }), am.q)
    }

    function nm(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const xm = mm.metaData;
      return "object" !== typeof xm || null === xm || "string" !== typeof xm.id ? null : mm
    }
  },
  55936: (mm, xm, Qm) => {
    function am(mm) {
      return null === mm.gameSource ? "player" : "customGame"
    }
    Qm.d(xm, {
      c: () => Om,
      e: () => Vm,
      f: () => bm,
      g: () => am
    });
    const Xm = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Om(mm) {
      return "" === mm || "string" === typeof mm && Xm.test(mm)
    }

    function nm(mm) {
      return "object" === typeof mm && null !== mm && ("earth" === mm.type || Object.entries(mm).every((mm => {
        let [xm, Qm] = mm;
        return "type" === xm || Om(Qm)
      })))
    }
    const gm = /(?:src|image|image-set|cross-fade)\(/i,
      Ym = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      cm = /url\(/gi,
      Km = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      ym = new Set([...Km.map((mm => new URL(mm).origin)), "https://fonts.gstatic.com"]),
      em = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Fm(mm) {
      var xm, Qm;
      if (mm.includes("\\") || gm.test(mm)) return !0;
      const am = [...mm.matchAll(Ym)];
      return am.length !== (null !== (xm = null === (Qm = mm.match(cm)) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) || !am.every((mm => {
        var xm, Qm, am;
        let {
          groups: Xm
        } = mm;
        return function(mm) {
          try {
            return Km.every((xm => {
              const Qm = new URL(mm, xm);
              return "data:" === Qm.protocol || ym.has(Qm.origin) || em.has(Qm.href)
            }))
          } catch {
            return !1
          }
        }(null !== (xm = null !== (Qm = null !== (am = null === Xm || void 0 === Xm ? void 0 : Xm.doubleQuoted) && void 0 !== am ? am : null === Xm || void 0 === Xm ? void 0 : Xm.singleQuoted) && void 0 !== Qm ? Qm : null === Xm || void 0 === Xm ? void 0 : Xm.unquoted) && void 0 !== xm ? xm : "")
      }))
    }

    function bm(mm) {
      var xm, Qm, am, Xm, gm, Ym, cm;
      const Km = [...Object.values(null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {}), ...Object.values(null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {})],
        ym = [...Object.values(null !== (am = null === (Xm = mm.customCss) || void 0 === Xm ? void 0 : Xm.fontFaces) && void 0 !== am ? am : {}), ...Object.values(null !== (gm = null === (Ym = mm.customCss) || void 0 === Ym ? void 0 : Ym.classStyles) && void 0 !== gm ? gm : {})].flatMap((mm => Object.values(null !== mm && void 0 !== mm ? mm : {})));
      return !Km.every(Om) || !Object.values(null !== (cm = mm.skyBoxes) && void 0 !== cm ? cm : {}).every(nm) || ym.some((mm => "string" === typeof mm && Fm(mm)))
    }

    function Vm(mm, xm) {
      if (null === mm || "player" === xm || !bm(mm)) return mm;
      const Qm = {
        ...mm
      };
      return mm.textureOverrides && (Qm.textureOverrides = um(mm.textureOverrides, Om, "texture")), mm.modelOverrides && (Qm.modelOverrides = um(mm.modelOverrides, Om, "model")), mm.skyBoxes && (Qm.skyBoxes = um(mm.skyBoxes, nm, "sky")), mm.customCss && (Qm.customCss = function(mm) {
        const xm = mm => um(mm, (mm => "string" === typeof mm && !Fm(mm)), "CSS"),
          {
            fontFaces: Qm,
            classStyles: am
          } = Dm(mm) ? mm : {},
          Xm = {};
        for (const [Om, nm] of Object.entries(Dm(am) ? am : {})) Xm[Om] = xm(nm);
        return {
          fontFaces: (Array.isArray(Qm) ? Qm : []).map(xm),
          classStyles: Xm
        }
      }(mm.customCss)), Qm
    }

    function Dm(mm) {
      return "object" === typeof mm && null !== mm && !Array.isArray(mm)
    }

    function um(mm, xm, Qm) {
      const am = Object.entries(Dm(mm) ? mm : {}),
        Xm = am.filter((mm => {
          let [, Qm] = mm;
          return !xm(Qm)
        }));
      if (Xm.length > 0) {
        const mm = Xm.map((mm => {
          let [xm] = mm;
          return xm
        }));
        console.warn(`Ignoring a custom game texture pack's ${Qm} files that name another site: ${mm.join(", ")}`)
      }
      return Object.fromEntries(am.filter((mm => {
        let [, Qm] = mm;
        return xm(Qm)
      })))
    }
  },
  55940: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => bm,
      h: () => tm,
      j: () => Pm
    });
    var am = Qm(127),
      Xm = Qm(3154),
      Om = Qm(6919),
      nm = Qm(6928),
      gm = Qm(39995),
      Ym = Qm(39993),
      cm = Qm(55936),
      Km = Qm(44734),
      ym = Qm(44709),
      em = Qm(8780);
    const Fm = {
      pack: null,
      gameSource: null
    };
    class bm {
      constructor(mm) {
        this.host = mm, this.ready = void 0, this.state = Fm, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKeys = new Set, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.UF = !1, (0, nm.l)(), this.ready = this.readStored()
      }
      readyWithin(mm) {
        return Promise.race([this.ready, new Promise((xm => {
          setTimeout(xm, mm)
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
        return (0, ym.d)(this.state, mm)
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
        const xm = Dm(mm) ? null : mm;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(xm), this.change({
          pack: xm,
          gameSource: null
        }, !1);
        const Qm = await this.storePlayerPack(xm);
        return Qm && this.announce(), Qm
      }
      async packForGame(mm, xm, Qm) {
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
          Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        await this.readyWithin(Math.max(0, (null !== Qm && void 0 !== Qm ? Qm : performance.now() + Km.d) - performance.now()));
        const nm = ++this.picks,
          gm = () => this.UF || this.picks !== nm || !Xm(),
          Ym = () => {
            this.UF || this.picks !== nm || Xm() || this.usePlayerPack()
          },
          ym = (0, am.g)(mm) ? (0, am.p)(mm) : null;
        if (null === ym) return void this.usePlayerPack();
        let Fm = null,
          bm = null;
        const Dm = function(mm) {
          let xm;
          const Qm = new Promise(((Qm, am) => {
            xm = setTimeout((() => {
              am(new Error(`no answer in ${mm} ms`))
            }), mm)
          }));
          return Qm.catch((() => {})), {
            passed: Qm,
            clear: () => {
              clearTimeout(xm)
            }
          }
        }(2e4);
        try {
          const mm = await Promise.race([xm.packKey(ym), Dm.passed]);
          if (null !== mm && this.onGamePack && this.state.gameSource === mm) return void Ym();
          if (null !== mm && this.skippedKeys.has(mm) && !Om) return void(this.UF || this.picks !== nm || this.usePlayerPack());
          Fm = null === mm ? null : await Promise.race([Vm(ym, mm, xm), Dm.passed])
        } catch (tm) {
          const mm = !this.UF && this.picks === nm && this.holdsOtherGamePack(ym);
          this.host.warn(`the texture pack of ${ym} didn't load: ${mm?"the player's own shows":"the pack in play stays"}`, tm), mm && this.usePlayerPack(), Ym(), bm = {
            error: tm
          }
        } finally {
          Dm.clear()
        }
        if (null !== bm) return void(gm() || this.isUsingCustomGameTexturePack(ym) || !await this.retryAfterFailure(ym, bm.error) || gm() || await this.packForGame(mm, xm, void 0, Xm, Om));
        if (gm()) return void Ym();
        null !== Fm && (0, cm.f)(Fm.pack) && (this.host.warn(`the texture pack of ${ym} names files on other sites: the player's own shows`, null), Fm = null);
        const um = null !== Fm && null !== this.playerPack && (0, em.e)(Fm.pack, this.playerPack),
          Pm = null === Fm || um || await this.confirmed(Fm.pack, ym) ? null : Fm.key;
        gm() ? Ym() : (null !== Pm && (this.skippedKeys.add(Pm), Fm = null), null === Fm ? this.usePlayerPack() : (this.skippedKeys.delete(Fm.key), this.onGamePack = !0, this.change({
          pack: Fm.pack,
          gameSource: Fm.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(mm) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(mm)
      }
      async confirmed(mm, xm) {
        const Qm = this.confirmGamePack;
        if (null === Qm) return !0;
        try {
          return await Qm(mm, xm)
        } catch (am) {
          return this.host.warn(`the texture pack prompt of ${xm} failed: the pack is skipped`, am), !1
        }
      }
      async retryAfterFailure(mm, xm) {
        var Qm;
        const am = null === (Qm = this.confirmGamePack) || void 0 === Qm ? void 0 : Qm.failed;
        if (void 0 === am) return !1;
        try {
          return await am(mm, xm)
        } catch (xm) {
          return this.host.warn(`the texture pack failure prompt of ${mm} failed: the pack is skipped`, xm), !1
        }
      }
      async readPlayerPack() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== mm && this.ownAnnouncements.delete(mm)) return;
        await this.ready;
        const xm = this.ownChanges;
        let Qm;
        try {
          Qm = await this.host.store.getItem(nm.b, !0)
        } catch (Xm) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Xm)
        }
        if (this.UF || this.ownChanges !== xm) return;
        const am = um(Qm);
        (0, em.g)(am, this.playerPack) || (this.ownChanges++, this.setOwn(am), this.onGamePack || this.change({
          pack: am,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.UF = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: mm,
          warn: xm
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Ym.g)(mm, !0, (mm => {
          xm("the custom game's texture pack wasn't removed from storage", mm)
        })).then((mm => {
          this.takeOneShot(mm)
        }), (mm => {
          xm("the custom game's texture pack didn't read: the player's own shows", mm)
        })), mm.getItem(nm.b, !0).then((mm => {
          this.takeStoredOwn(mm)
        }), (mm => {
          xm("the stored texture pack didn't read: the default pack shows", mm), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(mm) {
        var xm;
        null === mm || this.UF || this.changes > 0 || this.picks > 0 || ((0, cm.f)(mm.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: mm.pack,
          gameSource: null !== (xm = mm.source) && void 0 !== xm ? xm : ""
        }))
      }
      takeStoredOwn(mm) {
        if (this.playerPicked || this.UF) return;
        if (this.ownChanges++, this.setOwn(um(mm)), this.onGamePack) return;
        const xm = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = xm : this.change(xm, !1)
      }
      async update() {
        const mm = this.playerPack,
          xm = null === mm || void 0 === mm ? void 0 : mm.metaData.id;
        if (!mm || !xm || !this.host.fetchLatest || xm === Xm.e || xm === Xm.r.CUSTOM) return;
        const Qm = Xm.v[xm];
        if (void 0 === Qm || mm.metaData.version >= Qm) return;
        let am;
        try {
          am = um(await this.host.fetchLatest(xm))
        } catch (Om) {
          return void this.host.warn(`texture pack ${xm} didn't update to version ${Qm}`, Om)
        }
        null === am || this.UF || this.playerPack !== mm || (this.ownChanges++, this.setOwn(am), this.onGamePack || this.change({
          pack: am,
          gameSource: null
        }, !1), await this.storePlayerPack(am) && this.announce())
      }
      announce() {
        const mm = (0, gm.e)();
        null !== mm && this.ownAnnouncements.add(mm)
      }
      setOwn(mm) {
        this.playerPack = mm;
        for (const Qm of [...this.ownListeners]) try {
          Qm()
        } catch (xm) {
          this.host.warn("a texture pack listener threw", xm)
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
          return null === mm ? (await this.host.store.removeItem(nm.b), !0) : await this.host.store.setItem(nm.b, mm)
        } catch (xm) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", xm), !1
        }
      }
      change(mm, xm) {
        if (!this.UF) {
          this.changes++, this.onGamePack = xm, this.state = mm;
          for (const mm of [...this.listeners.keys()]) this.deliver(mm)
        }
      }
      deliver(mm) {
        if (!this.UF && this.listeners.has(mm) && this.listeners.get(mm) !== this.state) {
          this.listeners.set(mm, this.state);
          try {
            mm(this.state)
          } catch (xm) {
            this.host.warn("a texture pack listener threw", xm)
          }
        }
      }
    }
    async function Vm(mm, xm, Qm) {
      const am = (0, Ym.c)(await Qm.fetchPack(xm));
      if (null !== am) return {
        pack: am,
        key: xm
      };
      const Xm = await Qm.packKey(mm);
      if (null === Xm) return null;
      const Om = (0, Ym.c)(await Qm.fetchPack(Xm));
      if (null === Om) throw new Error(`no texture pack at ${Xm}`);
      return {
        pack: Om,
        key: Xm
      }
    }

    function Dm(mm) {
      return null === mm || mm.metaData.id === Xm.e
    }

    function um(mm) {
      const xm = (0, Ym.c)(mm);
      return Dm(xm) ? null : xm
    }
    async function Pm(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.c;
      if (null === mm.pack) return null;
      const {
        packAssets: am
      } = await Qm.e(63).then((() => Qm(66814)));
      return am(mm, xm)
    }

    function tm(mm) {
      const xm = (0, nm.t)();
      return null === xm ? () => {} : (xm.onmessage = xm => {
        mm.readPlayerPack((0, gm.g)(xm.data))
      }, () => {
        xm.close()
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);