export const id = 292;
export const ids = [292];
export const modules = {
  42041: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => ih,
      f: () => Yh,
      g: () => Lh
    });
    var xh = Bh(42027),
      Vh = Bh(6950),
      kh = Bh(42048),
      Oh = Bh(6954);
    const vh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(43), Bh.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Zh = Bh(1093),
      Rh = Bh(87);
    const nh = 3e4,
      oh = 1e4;
    let Wh = null,
      Th = !1,
      Hh = 0;
    const th = new Map;
    const fh = !1;

    function Xh() {
      return !Th && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Rh.isWebKit)()
    }

    function Kh(hh) {
      var bh;
      Th || console.warn(`[loading-character] pictures are taken on the page, as their worker ${hh}`), Th = !0, null === (bh = Wh) || void 0 === bh || bh.then((hh => {
        hh.terminate()
      }), (() => {})), Wh = null;
      for (const Bh of th.values()) Bh("failed");
      th.clear()
    }

    function mh() {
      return Wh ??= (async () => {
        const hh = await async function() {
          return await vh.ready(), vh.start()
        }(), bh = new Promise(((bh, Bh) => {
          hh.onmessage = Bh => {
            var xh;
            let {
              data: Vh
            } = Bh;
            "started" !== Vh.type ? "failed" !== Vh.type ? (null === (xh = th.get(Vh.id)) || void 0 === xh || xh(Vh.url), th.delete(Vh.id)) : Kh(`failed a picture (${Vh.message})`) : bh(hh)
          }, hh.onerror = hh => {
            hh.preventDefault();
            const bh = hh.message || "its script did not load or run";
            Kh(`stopped (${bh})`), Bh(new Error(bh))
          }
        }));
        return (0, Zh.k)(bh, nh, `did not start in ${nh/1e3} s`).catch((bh => {
          throw hh.terminate(), bh
        }))
      })(), Wh
    }
    const wh = 480,
      lh = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Ch(hh, bh) {
      try {
        performance.measure(hh, {
          start: bh,
          end: performance.now()
        })
      } catch {}
    }

    function ih(hh) {
      const bh = Math.min(hh.width, Math.round(hh.height * Vh.e));
      return {
        canvas: hh,
        x: Math.round((hh.width - bh) / 2),
        width: bh,
        y: 0,
        height: hh.height
      }
    }

    function Yh(hh, bh, Bh, Vh) {
      let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh.c;
      return new Promise((xh => {
        let vh = !1;
        const nh = Vh => {
          kh((() => {
            if (!bh() || !hh.isConnected) return void xh();
            const kh = ih(hh),
              Wh = Qh(kh);
            if (null === Wh) return void xh();
            if ("ZW" === Bh.wanted(Wh.height)) return Bh.ZW(), void xh();
            const wh = (0, Oh.l)(),
              Yh = () => {
                Vh > 1 && bh() ? nh(Vh - 1) : xh()
              },
              ph = hh => {
                const bh = performance.now();
                Bh.taken(hh, Wh.height, wh), Ch(lh.keep, bh)
              },
              dh = performance.now(),
              Ih = !vh && fh && Xh() ? function(hh, bh) {
                const {
                  canvas: Bh,
                  x: xh,
                  width: Vh
                } = hh;
                try {
                  if ((0, Rh.isBlink)()) {
                    const hh = {
                      resizeWidth: bh.width,
                      resizeHeight: bh.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(Bh, xh, 0, Vh, Bh.height, hh).then((hh => ({
                      bitmap: hh,
                      crop: {
                        x: 0,
                        width: hh.width
                      }
                    })))
                  }
                  return createImageBitmap(Bh).then((hh => ({
                    bitmap: hh,
                    crop: {
                      x: xh,
                      width: Vh
                    }
                  })))
                } catch {
                  return null
                }
              }(kh, Wh) : null;
            if (null === Ih) {
              const hh = Lh(kh);
              return Ch(lh.page, dh), null === hh ? void Yh() : (ph(hh), void xh())
            }
            Ch(lh.snapshot, dh);
            (async () => {
              let hh;
              try {
                hh = await Ih
              } catch {
                return vh = !0, void Yh()
              }
              const bh = await async function(hh, bh, Bh, xh) {
                let Vh = null;
                if (!Th) try {
                  Vh = await mh()
                } catch (nh) {
                  Kh(`did not start (${String(nh)})`)
                }
                if (null === Vh || Th) return hh.close(), "failed";
                const kh = ++Hh,
                  Oh = new Promise((hh => {
                    th.set(kh, hh)
                  })),
                  vh = {
                    type: "picture",
                    id: kh,
                    bitmap: hh,
                    crop: bh,
                    width: Bh,
                    height: xh
                  };
                try {
                  Vh.postMessage(vh, [hh])
                } catch (nh) {
                  return th.delete(kh), hh.close(), Kh(`refused a picture (${String(nh)})`), "failed"
                }
                const Rh = `did not answer in ${oh/1e3} s`;
                return (0, Zh.k)(Oh, oh, Rh).catch((() => (Kh(Rh), "failed")))
              }(hh.bitmap, hh.crop, Wh.width, Wh.height).catch((() => "failed"));
              Ch(lh.worker, dh), null !== bh && "failed" !== bh ? (ph(bh), xh()) : Yh()
            })()
          }))
        };
        nh(Vh)
      }))
    }

    function Qh(hh) {
      let {
        width: bh,
        height: Bh
      } = hh;
      if (bh <= 0 || Bh <= 0) return null;
      const xh = Math.min(1, wh / Bh);
      return {
        width: Math.max(1, Math.round(bh * xh)),
        height: Math.max(1, Math.round(Bh * xh))
      }
    }

    function Lh(hh) {
      const bh = Qh(hh);
      if (null === bh) return null;
      const {
        canvas: Bh,
        x: xh,
        width: Vh,
        y: Oh,
        height: vh
      } = hh, Zh = document.createElement("canvas");
      Zh.width = bh.width, Zh.height = bh.height;
      const Rh = Zh.getContext("2d", {
        willReadFrequently: !0
      });
      return Rh ? (Rh.drawImage(Bh, xh, Oh, Vh, vh, 0, 0, Zh.width, Zh.height), (0, kh.e)(Rh.getImageData(0, 0, Zh.width, Zh.height).data) ? Zh.toDataURL("image/webp", .85) : null) : null
    }
  },
  42048: (hh, bh, Bh) => {
    function xh(hh) {
      for (let bh = 3; bh < hh.length; bh += 4)
        if (0 !== hh[bh]) return !0;
      return !1
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  39872: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => Rh
    });
    var xh = Bh(2022),
      Vh = Bh(3675);

    function kh(hh) {
      var bh;
      return {
        ...Vh.e.store,
        yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
      }
    }

    function Oh(hh, bh) {
      hh instanceof Promise ? hh.then(bh).catch((hh => {
        console.error("Couldn't open the preview", hh)
      })) : bh(hh)
    }
    class vh {
      constructor(hh) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Oh(hh, (hh => {
          this.closed ? hh.close() : (this.opened = hh, null !== this.size && hh.resize(this.size.width, this.size.height), null !== this.view && hh.show(this.view))
        }))
      }
      show(hh) {
        var bh;
        this.view = hh, null === (bh = this.opened) || void 0 === bh || bh.show(hh)
      }
      resize(hh, bh) {
        var Bh;
        this.size = {
          width: hh,
          height: bh
        }, null === (Bh = this.opened) || void 0 === Bh || Bh.resize(hh, bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    class Zh {
      constructor(hh) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(hh).then((hh => hh.ready)), Oh(hh, (hh => {
          if (this.closed) hh.close();
          else {
            this.opened = hh, null !== this.size && hh.resize(...this.size);
            for (const [bh, Bh] of this.cosmetics) hh.setCosmetic(bh, Bh);
            null !== this.armour && hh.setArmour(this.armour), this.still && hh.setStill(!0), this.sceneShown && hh.showScene(!0), this.parked && hh.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.isReady()) && void 0 !== hh && hh
      }
      setCosmetic(hh, bh) {
        var Bh;
        this.cosmetics.set(hh, bh), null === (Bh = this.opened) || void 0 === Bh || Bh.setCosmetic(hh, bh)
      }
      setNametag(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setNametag(hh)
      }
      playEmote(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.playEmote(hh)
      }
      setArmour(hh) {
        var bh;
        this.armour = hh, null === (bh = this.opened) || void 0 === bh || bh.setArmour(hh)
      }
      showScene(hh) {
        var bh;
        this.sceneShown = hh, null === (bh = this.opened) || void 0 === bh || bh.showScene(hh)
      }
      setParked(hh) {
        var bh;
        this.parked = hh, null === (bh = this.opened) || void 0 === bh || bh.setParked(hh)
      }
      setStill(hh) {
        var bh;
        this.still = hh, null === (bh = this.opened) || void 0 === bh || bh.setStill(hh)
      }
      setOrbit(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setOrbit(hh)
      }
      resetCamera() {
        var hh;
        null === (hh = this.opened) || void 0 === hh || hh.resetCamera()
      }
      setZoom(hh) {
        var bh;
        null === (bh = this.opened) || void 0 === bh || bh.setZoom(hh)
      }
      async untilDrawn(hh) {
        var bh;
        await this.ready, await (null === (bh = this.opened) || void 0 === bh ? void 0 : bh.untilDrawn(hh))
      }
      async untilShown() {
        var hh, bh;
        await this.ready, await (null === (hh = this.opened) || void 0 === hh || null === (bh = hh.untilShown) || void 0 === bh ? void 0 : bh.call(hh))
      }
      lastShown() {
        var hh, bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
      }
      drawWaitState() {
        var hh, bh, Bh;
        return null === this.opened ? {
          opened: "false"
        } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
      }
      cantDraw() {
        var hh, bh, Bh;
        return null !== (hh = null === (bh = this.opened) || void 0 === bh || null === (Bh = bh.cantDraw) || void 0 === Bh ? void 0 : Bh.call(bh)) && void 0 !== hh && hh
      }
      resize() {
        for (var hh, bh = arguments.length, Bh = new Array(bh), xh = 0; xh < bh; xh++) Bh[xh] = arguments[xh];
        this.size = Bh, null === (hh = this.opened) || void 0 === hh || hh.resize(...Bh)
      }
      close() {
        var hh;
        this.closed = !0, null === (hh = this.opened) || void 0 === hh || hh.close(), this.opened = null
      }
    }
    const Rh = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(hh) {
        this.host = hh
      }
      setDefaultHost(hh) {
        this.makeDefault = hh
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
      openMob(hh) {
        return new vh(this.current().openMob(hh))
      }
      openPet(hh) {
        return new vh(this.current().openPet(hh))
      }
      openMobLineup(hh) {
        return new vh(this.current().openMobLineup(hh))
      }
      client() {
        return this.current().client
      }
      openCharacter(hh, bh) {
        return new Zh(this.current().openCharacter(hh, bh))
      }
    }
  },
  39863: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh.c,
      f: () => kh,
      i: () => xh.g
    });
    var xh = Bh(39872);
    class Vh {
      constructor() {
        this.client = "wasm"
      }
      open(hh) {
        return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
          const bh = xh.g.hostNow();
          if (bh === this) throw new Error("the wasm client's previews set no host");
          return hh(bh)
        }))
      }
      openMob(hh) {
        return this.open((bh => bh.openMob(hh)))
      }
      openPet(hh) {
        return this.open((bh => bh.openPet(hh)))
      }
      openMobLineup(hh) {
        return this.open((bh => bh.openMobLineup(hh)))
      }
      openCharacter(hh, bh) {
        return this.open((Bh => Bh.openCharacter(hh, bh)))
      }
    }

    function kh(hh) {
      return xh.g.openMobLineup(hh)
    }
    xh.g.setDefaultHost((() => new Vh))
  },
  42027: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => ph,
      B: () => Ch,
      F: () => Yh,
      c: () => Sh,
      g: () => mh,
      j: () => Jh,
      l: () => Qh,
      n: () => lh,
      q: () => ih,
      s: () => wh,
      t: () => ah,
      w: () => Lh
    });
    var xh = Bh(7639);
    const Vh = 30,
      kh = 4,
      Oh = 10,
      vh = 5,
      Zh = 3;
    let Rh = 0,
      nh = [],
      oh = !1,
      Wh = !1,
      Th = null,
      Hh = !1,
      th = Number.NEGATIVE_INFINITY,
      fh = [],
      Xh = [],
      Kh = [];

    function mh() {
      0 === Rh && (oh = !1, Wh = !1, Th = null, Hh = !1), Rh++;
      let hh = !1;
      return () => {
        hh || (hh = !0, Rh--)
      }
    }

    function wh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh,
        Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Rh + nh.length === 0 && (oh = !1);
      const xh = {
        fps: bh,
        costAware: null !== (hh = Bh.costAware) && void 0 !== hh && hh
      };
      return xh.costAware && !nh.some(dh) && (Xh = []), nh.push(xh), () => {
        const hh = nh.indexOf(xh);
        hh >= 0 && nh.splice(hh, 1)
      }
    }

    function lh(hh) {
      hh && !Wh && (Wh = !0, Th = performance.now())
    }

    function Ch() {
      return Th
    }

    function ih(hh) {
      Hh = hh
    }

    function Yh() {
      return Hh
    }

    function Qh(hh) {
      oh = hh
    }

    function Lh() {
      return Rh > 0
    }

    function ph(hh) {
      if ((0, xh.c)(hh), Rh + nh.length > 0) {
        const bh = Ih() ? Xh.length < Zh ? 0 : Math.min(...Xh) : 0;
        if (oh || hh - th < function(hh, bh) {
            return Math.max(1e3 / hh, Oh * bh)
          }(Math.min(Rh > 0 ? Vh : 1 / 0, ...nh.map((hh => hh.fps))), bh) - kh) return !1
      }
      return th = hh, !0
    }

    function dh(hh) {
      return hh.costAware
    }

    function Ih() {
      return 0 === Rh && nh.length > 0 && nh.every(dh)
    }

    function Jh() {
      const hh = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Kh.push(hh), () => (Kh = Kh.filter((bh => bh !== hh)), hh)
    }

    function Sh(hh) {
      return fh.push(hh), () => {
        fh = fh.filter((bh => bh !== hh))
      }
    }

    function ah(hh) {
      Ih() && (Xh.push(hh), Xh.length > vh && Xh.shift());
      for (const xh of Kh) xh.draws++, xh.costMs += hh, xh.maxMs = Math.max(xh.maxMs, hh);
      if (0 === fh.length) return;
      const bh = fh;
      fh = [];
      for (const xh of bh) try {
        xh()
      } catch (Bh) {
        console.warn("[bloxd-previews] an after-draw callback threw", Bh)
      }
    }
  },
  42054: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    const xh = {
      wait: function(hh) {
        return new Promise((bh => {
          setTimeout(bh, hh)
        }))
      },
      stallMs: 2e4
    };
    class Vh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh;
        this.url = hh, this.options = bh, this.timing = Bh, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = hh
      }
      ready() {
        if (null === this.fetched) {
          const hh = new AbortController;
          this.fetchAbort = hh, this.fetched = this.fetchWithRetries(hh.signal).then((bh => (this.fetchAbort === hh && (this.fetchAbort = null), bh)))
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
      async fetchWithRetries(hh) {
        for (let bh = 0;; bh++) {
          const Bh = new URL(this.url);
          if (bh > 0 && Bh.searchParams.set("cache-bust", `${Date.now()}-${bh}`), await this.fetchWhole(Bh, hh)) return this.scriptUrl = Bh, !0;
          if (bh >= 3 || hh.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** bh), hh.aborted) return !1
        }
      }
      async fetchWhole(hh, bh) {
        const Bh = new AbortController;
        let xh;
        const Vh = () => {
            clearTimeout(xh), xh = setTimeout((() => {
              Bh.abort()
            }), this.timing.stallMs)
          },
          kh = () => {
            Bh.abort()
          };
        bh.addEventListener("abort", kh, {
          once: !0
        }), Vh();
        try {
          var Oh;
          const bh = await fetch(hh, {
            signal: Bh.signal
          });
          if (!bh.ok) return !1;
          const xh = null === (Oh = bh.body) || void 0 === Oh ? void 0 : Oh.getReader();
          if (!xh) return !1;
          for (;;) {
            const {
              done: hh
            } = await xh.read();
            if (hh) return !0;
            Vh()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(xh), bh.removeEventListener("abort", kh)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);