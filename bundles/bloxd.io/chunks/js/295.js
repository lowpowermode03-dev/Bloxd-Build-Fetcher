export const id = 295;
export const ids = [295];
export const modules = {
  42320: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => VC,
      h: () => aC,
      k: () => OC
    });
    var IC = zC(42308),
      wC = zC(7273),
      cC = zC(42328),
      gC = zC(7278);
    const yC = new(zC(42332).c)(new URL(zC.p + zC.u(43), zC.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    async function kC() {
      return await yC.ready(), yC.start()
    }
    var GC = zC(1229),
      vC = zC(119);
    const pC = 3e4,
      nC = 1e4;
    let MC = null,
      NC = !1,
      iC = 0;
    const tC = new Map;
    const JC = !1;

    function fC(CC) {
      var FC;
      NC || console.warn(`[loading-character] pictures are taken on the page, as their worker ${CC}`), NC = !0, null === (FC = MC) || void 0 === FC || FC.then((CC => {
        CC.terminate()
      }), (() => {})), MC = null;
      for (const zC of tC.values()) zC("failed");
      tC.clear()
    }
    async function UC(CC, FC, zC, IC) {
      let wC = null;
      if (!NC) try {
        wC = await (MC ??= (async () => {
          const CC = await kC(),
            FC = new Promise(((FC, zC) => {
              CC.onmessage = zC => {
                var IC;
                let {
                  data: wC
                } = zC;
                "started" !== wC.type ? "failed" !== wC.type ? (null === (IC = tC.get(wC.id)) || void 0 === IC || IC(wC.url), tC.delete(wC.id)) : fC(`failed a picture (${wC.message})`) : FC(CC)
              }, CC.onerror = CC => {
                CC.preventDefault();
                const FC = CC.message || "its script did not load or run";
                fC(`stopped (${FC})`), zC(new Error(FC))
              }
            }));
          return (0, GC.p)(FC, pC, `did not start in ${pC/1e3} s`).catch((FC => {
            throw CC.terminate(), FC
          }))
        })(), MC)
      } catch (JC) {
        fC(`did not start (${String(JC)})`)
      }
      if (null === wC || NC) return CC.close(), "failed";
      const cC = ++iC,
        gC = new Promise((CC => {
          tC.set(cC, CC)
        })),
        yC = {
          type: "picture",
          id: cC,
          bitmap: CC,
          crop: FC,
          width: zC,
          height: IC
        };
      try {
        wC.postMessage(yC, [CC])
      } catch (JC) {
        return tC.delete(cC), CC.close(), fC(`refused a picture (${String(JC)})`), "failed"
      }
      const vC = `did not answer in ${nC/1e3} s`;
      return (0, GC.p)(gC, nC, vC).catch((() => (fC(vC), "failed")))
    }
    const SC = 480,
      PC = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function WC(CC, FC) {
      try {
        performance.measure(CC, {
          start: FC,
          end: performance.now()
        })
      } catch {}
    }

    function VC(CC) {
      const FC = Math.min(CC.width, Math.round(CC.height * wC.e));
      return {
        canvas: CC,
        x: Math.round((CC.width - FC) / 2),
        width: FC,
        y: 0,
        height: CC.height
      }
    }

    function aC(CC, FC, zC, wC) {
      let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : IC.e;
      return new Promise((IC => {
        let yC = !1;
        const kC = wC => {
          cC((() => {
            if (!FC() || !CC.isConnected) return void IC();
            const cC = VC(CC),
              GC = RC(cC);
            if (null === GC) return void IC();
            if ("Kp" === zC.wanted(GC.height)) return zC.Kp(), void IC();
            const pC = (0, gC.q)(),
              nC = () => {
                wC > 1 && FC() ? kC(wC - 1) : IC()
              },
              MC = CC => {
                const FC = performance.now();
                zC.taken(CC, GC.height, pC), WC(PC.keep, FC)
              },
              iC = performance.now(),
              tC = yC || !JC || NC || "undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "function" !== typeof OffscreenCanvas.prototype.convertToBlob || "function" !== typeof createImageBitmap || "undefined" === typeof FileReader || (0, vC.isWebKit)() ? null : HC(cC, GC);
            if (null === tC) {
              const CC = OC(cC);
              return WC(PC.page, iC), null === CC ? void nC() : (MC(CC), void IC())
            }
            WC(PC.snapshot, iC);
            (async () => {
              let CC;
              try {
                CC = await tC
              } catch {
                return yC = !0, void nC()
              }
              const FC = await UC(CC.bitmap, CC.crop, GC.width, GC.height).catch((() => "failed"));
              WC(PC.worker, iC), null !== FC && "failed" !== FC ? (MC(FC), IC()) : nC()
            })()
          }))
        };
        kC(wC)
      }))
    }

    function HC(CC, FC) {
      const {
        canvas: zC,
        x: IC,
        width: wC
      } = CC;
      try {
        if ((0, vC.isBlink)()) {
          const CC = {
            resizeWidth: FC.width,
            resizeHeight: FC.height,
            resizeQuality: "low"
          };
          return createImageBitmap(zC, IC, 0, wC, zC.height, CC).then((CC => ({
            bitmap: CC,
            crop: {
              x: 0,
              width: CC.width
            }
          })))
        }
        return createImageBitmap(zC).then((CC => ({
          bitmap: CC,
          crop: {
            x: IC,
            width: wC
          }
        })))
      } catch {
        return null
      }
    }

    function RC(CC) {
      let {
        width: FC,
        height: zC
      } = CC;
      if (FC <= 0 || zC <= 0) return null;
      const IC = Math.min(1, SC / zC);
      return {
        width: Math.max(1, Math.round(FC * IC)),
        height: Math.max(1, Math.round(zC * IC))
      }
    }

    function OC(CC) {
      const FC = RC(CC);
      if (null === FC) return null;
      const {
        canvas: zC,
        x: IC,
        width: wC,
        y: gC,
        height: yC
      } = CC, kC = document.createElement("canvas");
      kC.width = FC.width, kC.height = FC.height;
      const GC = kC.getContext("2d", {
        willReadFrequently: !0
      });
      return GC ? (GC.drawImage(zC, IC, gC, wC, yC, 0, 0, kC.width, kC.height), (0, cC.d)(GC.getImageData(0, 0, kC.width, kC.height).data) ? kC.toDataURL("image/webp", .85) : null) : null
    }
  },
  42328: (CC, FC, zC) => {
    function IC(CC) {
      for (let FC = 3; FC < CC.length; FC += 4)
        if (0 !== CC[FC]) return !0;
      return !1
    }
    zC.d(FC, {
      d: () => IC
    })
  },
  40126: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC,
      d: () => GC
    });
    var IC = zC(2124),
      wC = zC(3857);

    function cC(CC) {
      var FC;
      return {
        ...wC.c.store,
        yaw: wC.c.store.yaw + (null !== (FC = IC.c[CC].previewYaw) && void 0 !== FC ? FC : 0)
      }
    }

    function gC(CC, FC) {
      CC instanceof Promise ? CC.then(FC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : FC(CC)
    }
    class yC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var FC;
        this.view = CC, null === (FC = this.opened) || void 0 === FC || FC.show(CC)
      }
      resize(CC, FC) {
        var zC;
        this.size = {
          width: CC,
          height: FC
        }, null === (zC = this.opened) || void 0 === zC || zC.resize(CC, FC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class kC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), gC(CC, (CC => {
          if (this.closed) CC.close();
          else {
            this.opened = CC, null !== this.size && CC.resize(...this.size);
            for (const [FC, zC] of this.cosmetics) CC.setCosmetic(FC, zC);
            null !== this.armour && CC.setArmour(this.armour), this.still && CC.setStill(!0), this.sceneShown && CC.showScene(!0), this.parked && CC.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, FC) {
        var zC;
        this.cosmetics.set(CC, FC), null === (zC = this.opened) || void 0 === zC || zC.setCosmetic(CC, FC)
      }
      setNametag(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setNametag(CC)
      }
      async untilNametagSet() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilNametagSet) || void 0 === FC ? void 0 : FC.call(CC))
      }
      playEmote(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.playEmote(CC)
      }
      setArmour(CC) {
        var FC;
        this.armour = CC, null === (FC = this.opened) || void 0 === FC || FC.setArmour(CC)
      }
      showScene(CC) {
        var FC;
        this.sceneShown = CC, null === (FC = this.opened) || void 0 === FC || FC.showScene(CC)
      }
      setParked(CC) {
        var FC;
        this.parked = CC, null === (FC = this.opened) || void 0 === FC || FC.setParked(CC)
      }
      setStill(CC) {
        var FC;
        this.still = CC, null === (FC = this.opened) || void 0 === FC || FC.setStill(CC)
      }
      setOrbit(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      setZoom(CC) {
        var FC;
        null === (FC = this.opened) || void 0 === FC || FC.setZoom(CC)
      }
      async untilDrawn(CC) {
        var FC;
        await this.ready, await (null === (FC = this.opened) || void 0 === FC ? void 0 : FC.untilDrawn(CC))
      }
      async untilShown() {
        var CC, FC;
        await this.ready, await (null === (CC = this.opened) || void 0 === CC || null === (FC = CC.untilShown) || void 0 === FC ? void 0 : FC.call(CC))
      }
      lastShown() {
        var CC, FC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC ? void 0 : FC.lastShown()) && void 0 !== CC ? CC : null
      }
      drawWaitState() {
        var CC, FC, zC;
        return null === this.opened ? {
          opened: "false"
        } : null !== (CC = null === (FC = (zC = this.opened).drawWaitState) || void 0 === FC ? void 0 : FC.call(zC)) && void 0 !== CC ? CC : {}
      }
      cantDraw() {
        var CC, FC, zC;
        return null !== (CC = null === (FC = this.opened) || void 0 === FC || null === (zC = FC.cantDraw) || void 0 === zC ? void 0 : zC.call(FC)) && void 0 !== CC && CC
      }
      resize() {
        for (var CC, FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
        this.size = zC, null === (CC = this.opened) || void 0 === CC || CC.resize(...zC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const GC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new yC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new yC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new yC(this.current().openMobLineup(CC))
      }
      client() {
        return this.current().client
      }
      openCharacter(CC, FC) {
        return new kC(this.current().openCharacter(CC, FC))
      }
    }
  },
  40123: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC.c,
      f: () => cC,
      h: () => IC.d
    });
    var IC = zC(40126);
    class wC {
      constructor() {
        this.client = "wasm"
      }
      open(CC) {
        return zC.e(236).then((() => zC(14047))).then((CC => CC.loadWasmPreviews())).then((() => {
          const FC = IC.d.hostNow();
          if (FC === this) throw new Error("the wasm client's previews set no host");
          return CC(FC)
        }))
      }
      openMob(CC) {
        return this.open((FC => FC.openMob(CC)))
      }
      openPet(CC) {
        return this.open((FC => FC.openPet(CC)))
      }
      openMobLineup(CC) {
        return this.open((FC => FC.openMobLineup(CC)))
      }
      openCharacter(CC, FC) {
        return this.open((zC => zC.openCharacter(CC, FC)))
      }
    }

    function cC(CC) {
      return IC.d.openMobLineup(CC)
    }
    IC.d.setDefaultHost((() => new wC))
  },
  42308: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => OC,
      E: () => WC,
      F: () => aC,
      e: () => QC,
      i: () => UC,
      k: () => EC,
      l: () => HC,
      o: () => PC,
      q: () => VC,
      r: () => SC,
      u: () => DC,
      x: () => RC
    });
    var IC = zC(7978);
    const wC = 30,
      cC = 4,
      gC = 10,
      yC = 5,
      kC = 3;
    let GC = 0,
      vC = [],
      pC = !1,
      nC = !1,
      MC = null,
      NC = !1,
      iC = Number.NEGATIVE_INFINITY,
      tC = [],
      JC = [],
      fC = [];

    function UC() {
      0 === GC && (pC = !1, nC = !1, MC = null, NC = !1), GC++;
      let CC = !1;
      return () => {
        CC || (CC = !0, GC--)
      }
    }

    function SC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC,
        zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      GC + vC.length === 0 && (pC = !1);
      const IC = {
        fps: FC,
        costAware: null !== (CC = zC.costAware) && void 0 !== CC && CC
      };
      return IC.costAware && !vC.some(xC) && (JC = []), vC.push(IC), () => {
        const CC = vC.indexOf(IC);
        CC >= 0 && vC.splice(CC, 1)
      }
    }

    function PC(CC) {
      CC && !nC && (nC = !0, MC = performance.now())
    }

    function WC() {
      return MC
    }

    function VC(CC) {
      NC = CC
    }

    function aC() {
      return NC
    }

    function HC(CC) {
      pC = CC
    }

    function RC() {
      return GC > 0
    }

    function OC(CC) {
      if ((0, IC.d)(CC), GC + vC.length > 0) {
        const FC = ZC() ? JC.length < kC ? 0 : Math.min(...JC) : 0;
        if (pC || CC - iC < bC(Math.min(GC > 0 ? wC : 1 / 0, ...vC.map((CC => CC.fps))), FC) - cC) return !1
      }
      return iC = CC, !0
    }

    function bC(CC, FC) {
      return Math.max(1e3 / CC, gC * FC)
    }

    function xC(CC) {
      return CC.costAware
    }

    function ZC() {
      return 0 === GC && vC.length > 0 && vC.every(xC)
    }

    function EC() {
      const CC = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return fC.push(CC), () => (fC = fC.filter((FC => FC !== CC)), CC)
    }

    function QC(CC) {
      return tC.push(CC), () => {
        tC = tC.filter((FC => FC !== CC))
      }
    }

    function DC(CC) {
      ZC() && (JC.push(CC), JC.length > yC && JC.shift());
      for (const IC of fC) IC.draws++, IC.costMs += CC, IC.maxMs = Math.max(IC.maxMs, CC);
      if (0 === tC.length) return;
      const FC = tC;
      tC = [];
      for (const IC of FC) try {
        IC()
      } catch (zC) {
        console.warn("[bloxd-previews] an after-draw callback threw", zC)
      }
    }
  },
  42332: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    const IC = {
      wait: function(CC) {
        return new Promise((FC => {
          setTimeout(FC, CC)
        }))
      },
      stallMs: 2e4
    };
    class wC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IC;
        this.url = CC, this.options = FC, this.timing = zC, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = CC
      }
      ready() {
        if (null === this.fetched) {
          const CC = new AbortController;
          this.fetchAbort = CC, this.fetched = this.fetchWithRetries(CC.signal).then((FC => (this.fetchAbort === CC && (this.fetchAbort = null), FC)))
        }
        return this.fetched
      }
      cancel() {
        null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
      }
      forgetFailedFetch() {
        this.fetched = null
      }
      get href() {
        return this.url.href
      }
      start() {
        return new Worker(this.scriptUrl, this.options)
      }
      async fetchWithRetries(CC) {
        for (let FC = 0;; FC++) {
          const zC = new URL(this.url);
          if (FC > 0 && zC.searchParams.set("cache-bust", `${Date.now()}-${FC}`), await this.fetchWhole(zC, CC)) return this.scriptUrl = zC, !0;
          if (FC >= 3 || CC.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** FC), CC.aborted) return !1
        }
      }
      async fetchWhole(CC, FC) {
        const zC = new AbortController;
        let IC;
        const wC = () => {
            clearTimeout(IC), IC = setTimeout((() => {
              zC.abort()
            }), this.timing.stallMs)
          },
          cC = () => {
            zC.abort()
          };
        FC.addEventListener("abort", cC, {
          once: !0
        }), wC();
        try {
          var gC;
          const FC = await fetch(CC, {
            signal: zC.signal
          });
          if (!FC.ok) return !1;
          const IC = null === (gC = FC.body) || void 0 === gC ? void 0 : gC.getReader();
          if (!IC) return !1;
          for (;;) {
            const {
              done: CC
            } = await IC.read();
            if (CC) return !0;
            wC()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(IC), FC.removeEventListener("abort", cC)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);