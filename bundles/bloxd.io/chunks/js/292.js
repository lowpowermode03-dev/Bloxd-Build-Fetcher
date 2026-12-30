export const id = 292;
export const ids = [292];
export const modules = {
  42130: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => yw,
      e: () => Ew,
      g: () => Jw
    });
    var sw = xw(42121),
      Kw = xw(7057),
      ow = xw(42136),
      vw = xw(7065);
    const Ow = new(xw(42138).d)(new URL(xw.p + xw.u(43), xw.b), {
      name: "figurePictureWorker",
      type: "module"
    });
    var Ww = xw(1173),
      Sw = xw(106);
    const Cw = 3e4,
      Hw = 1e4;
    let bw = null,
      mw = !1,
      Dw = 0;
    const Yw = new Map;
    const tw = !1;

    function Mw() {
      return !mw && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Sw.isWebKit)()
    }

    function nw(ww) {
      var dw;
      mw || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ww}`), mw = !0, null === (dw = bw) || void 0 === dw || dw.then((ww => {
        ww.terminate()
      }), (() => {})), bw = null;
      for (const xw of Yw.values()) xw("failed");
      Yw.clear()
    }

    function Vw() {
      return bw ??= (async () => {
        const ww = await async function() {
          return await Ow.ready(), Ow.start()
        }(), dw = new Promise(((dw, xw) => {
          ww.onmessage = xw => {
            var sw;
            let {
              data: Kw
            } = xw;
            "started" !== Kw.type ? "failed" !== Kw.type ? (null === (sw = Yw.get(Kw.id)) || void 0 === sw || sw(Kw.url), Yw.delete(Kw.id)) : nw(`failed a picture (${Kw.message})`) : dw(ww)
          }, ww.onerror = ww => {
            ww.preventDefault();
            const dw = ww.message || "its script did not load or run";
            nw(`stopped (${dw})`), xw(new Error(dw))
          }
        }));
        return (0, Ww.m)(dw, Cw, `did not start in ${Cw/1e3} s`).catch((dw => {
          throw ww.terminate(), dw
        }))
      })(), bw
    }
    const Iw = 480,
      Nw = {
        page: "bloxd-figure-picture-page",
        snapshot: "bloxd-figure-picture-snapshot",
        worker: "bloxd-figure-picture-worker",
        keep: "bloxd-figure-picture-keep"
      };

    function Pw(ww, dw) {
      try {
        performance.measure(ww, {
          start: dw,
          end: performance.now()
        })
      } catch {}
    }

    function yw(ww) {
      const dw = Math.min(ww.width, Math.round(ww.height * Kw.e));
      return {
        canvas: ww,
        x: Math.round((ww.width - dw) / 2),
        width: dw,
        y: 0,
        height: ww.height
      }
    }

    function Ew(ww, dw, xw, Kw) {
      let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw.d;
      return new Promise((sw => {
        let Ow = !1;
        const Cw = Kw => {
          ow((() => {
            if (!dw() || !ww.isConnected) return void sw();
            const ow = yw(ww),
              bw = fw(ow);
            if (null === bw) return void sw();
            if ("Vb" === xw.wanted(bw.height)) return xw.Vb(), void sw();
            const Iw = (0, vw.l)(),
              Ew = () => {
                Kw > 1 && dw() ? Cw(Kw - 1) : sw()
              },
              pw = ww => {
                const dw = performance.now();
                xw.taken(ww, bw.height, Iw), Pw(Nw.keep, dw)
              },
              Tw = performance.now(),
              Uw = !Ow && tw && Mw() ? function(ww, dw) {
                const {
                  canvas: xw,
                  x: sw,
                  width: Kw
                } = ww;
                try {
                  if ((0, Sw.isBlink)()) {
                    const ww = {
                      resizeWidth: dw.width,
                      resizeHeight: dw.height,
                      resizeQuality: "low"
                    };
                    return createImageBitmap(xw, sw, 0, Kw, xw.height, ww).then((ww => ({
                      bitmap: ww,
                      crop: {
                        x: 0,
                        width: ww.width
                      }
                    })))
                  }
                  return createImageBitmap(xw).then((ww => ({
                    bitmap: ww,
                    crop: {
                      x: sw,
                      width: Kw
                    }
                  })))
                } catch {
                  return null
                }
              }(ow, bw) : null;
            if (null === Uw) {
              const ww = Jw(ow);
              return Pw(Nw.page, Tw), null === ww ? void Ew() : (pw(ww), void sw())
            }
            Pw(Nw.snapshot, Tw);
            (async () => {
              let ww;
              try {
                ww = await Uw
              } catch {
                return Ow = !0, void Ew()
              }
              const dw = await async function(ww, dw, xw, sw) {
                let Kw = null;
                if (!mw) try {
                  Kw = await Vw()
                } catch (Cw) {
                  nw(`did not start (${String(Cw)})`)
                }
                if (null === Kw || mw) return ww.close(), "failed";
                const ow = ++Dw,
                  vw = new Promise((ww => {
                    Yw.set(ow, ww)
                  })),
                  Ow = {
                    type: "picture",
                    id: ow,
                    bitmap: ww,
                    crop: dw,
                    width: xw,
                    height: sw
                  };
                try {
                  Kw.postMessage(Ow, [ww])
                } catch (Cw) {
                  return Yw.delete(ow), ww.close(), nw(`refused a picture (${String(Cw)})`), "failed"
                }
                const Sw = `did not answer in ${Hw/1e3} s`;
                return (0, Ww.m)(vw, Hw, Sw).catch((() => (nw(Sw), "failed")))
              }(ww.bitmap, ww.crop, bw.width, bw.height).catch((() => "failed"));
              Pw(Nw.worker, Tw), null !== dw && "failed" !== dw ? (pw(dw), sw()) : Ew()
            })()
          }))
        };
        Cw(Kw)
      }))
    }

    function fw(ww) {
      let {
        width: dw,
        height: xw
      } = ww;
      if (dw <= 0 || xw <= 0) return null;
      const sw = Math.min(1, Iw / xw);
      return {
        width: Math.max(1, Math.round(dw * sw)),
        height: Math.max(1, Math.round(xw * sw))
      }
    }

    function Jw(ww) {
      const dw = fw(ww);
      if (null === dw) return null;
      const {
        canvas: xw,
        x: sw,
        width: Kw,
        y: vw,
        height: Ow
      } = ww, Ww = document.createElement("canvas");
      Ww.width = dw.width, Ww.height = dw.height;
      const Sw = Ww.getContext("2d", {
        willReadFrequently: !0
      });
      return Sw ? (Sw.drawImage(xw, sw, vw, Kw, Ow, 0, 0, Ww.width, Ww.height), (0, ow.b)(Sw.getImageData(0, 0, Ww.width, Ww.height).data) ? Ww.toDataURL("image/webp", .85) : null) : null
    }
  },
  42136: (ww, dw, xw) => {
    function sw(ww) {
      for (let dw = 3; dw < ww.length; dw += 4)
        if (0 !== ww[dw]) return !0;
      return !1
    }
    xw.d(dw, {
      b: () => sw
    })
  },
  39979: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => ow,
      e: () => Sw
    });
    var sw = xw(2185),
      Kw = xw(3805);

    function ow(ww) {
      var dw;
      return {
        ...Kw.c.store,
        yaw: Kw.c.store.yaw + (null !== (dw = sw.b[ww].previewYaw) && void 0 !== dw ? dw : 0)
      }
    }

    function vw(ww, dw) {
      ww instanceof Promise ? ww.then(dw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : dw(ww)
    }
    class Ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, vw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var dw;
        this.view = ww, null === (dw = this.opened) || void 0 === dw || dw.show(ww)
      }
      resize(ww, dw) {
        var xw;
        this.size = {
          width: ww,
          height: dw
        }, null === (xw = this.opened) || void 0 === xw || xw.resize(ww, dw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Ww {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), vw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [dw, xw] of this.cosmetics) ww.setCosmetic(dw, xw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.sceneShown && ww.showScene(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, dw) {
        var xw;
        this.cosmetics.set(ww, dw), null === (xw = this.opened) || void 0 === xw || xw.setCosmetic(ww, dw)
      }
      setNametag(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setNametag(ww)
      }
      playEmote(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.playEmote(ww)
      }
      setArmour(ww) {
        var dw;
        this.armour = ww, null === (dw = this.opened) || void 0 === dw || dw.setArmour(ww)
      }
      showScene(ww) {
        var dw;
        this.sceneShown = ww, null === (dw = this.opened) || void 0 === dw || dw.showScene(ww)
      }
      setParked(ww) {
        var dw;
        this.parked = ww, null === (dw = this.opened) || void 0 === dw || dw.setParked(ww)
      }
      setStill(ww) {
        var dw;
        this.still = ww, null === (dw = this.opened) || void 0 === dw || dw.setStill(ww)
      }
      setOrbit(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var dw;
        null === (dw = this.opened) || void 0 === dw || dw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var dw;
        await this.ready, await (null === (dw = this.opened) || void 0 === dw ? void 0 : dw.untilDrawn(ww))
      }
      async untilShown() {
        var ww, dw;
        await this.ready, await (null === (ww = this.opened) || void 0 === ww || null === (dw = ww.untilShown) || void 0 === dw ? void 0 : dw.call(ww))
      }
      lastShown() {
        var ww, dw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw ? void 0 : dw.lastShown()) && void 0 !== ww ? ww : null
      }
      drawWaitState() {
        var ww, dw, xw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (dw = (xw = this.opened).drawWaitState) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, dw, xw;
        return null !== (ww = null === (dw = this.opened) || void 0 === dw || null === (xw = dw.cantDraw) || void 0 === xw ? void 0 : xw.call(dw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, dw = arguments.length, xw = new Array(dw), sw = 0; sw < dw; sw++) xw[sw] = arguments[sw];
        this.size = xw, null === (ww = this.opened) || void 0 === ww || ww.resize(...xw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Sw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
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
      openMob(ww) {
        return new Ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new Ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new Ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      openCharacter(ww, dw) {
        return new Ww(this.current().openCharacter(ww, dw))
      }
    }
  },
  39971: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw.b,
      h: () => ow,
      l: () => sw.e
    });
    var sw = xw(39979);
    class Kw {
      constructor() {
        this.client = "wasm"
      }
      open(ww) {
        return xw.e(234).then((() => xw(13719))).then((ww => ww.loadWasmPreviews())).then((() => {
          const dw = sw.e.hostNow();
          if (dw === this) throw new Error("the wasm client's previews set no host");
          return ww(dw)
        }))
      }
      openMob(ww) {
        return this.open((dw => dw.openMob(ww)))
      }
      openPet(ww) {
        return this.open((dw => dw.openPet(ww)))
      }
      openMobLineup(ww) {
        return this.open((dw => dw.openMobLineup(ww)))
      }
      openCharacter(ww, dw) {
        return this.open((xw => xw.openCharacter(ww, dw)))
      }
    }

    function ow(ww) {
      return sw.e.openMobLineup(ww)
    }
    sw.e.setDefaultHost((() => new Kw))
  },
  42121: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Pw,
      E: () => Ew,
      d: () => aw,
      f: () => Vw,
      h: () => iw,
      i: () => fw,
      j: () => Nw,
      l: () => yw,
      n: () => Iw,
      q: () => Aw,
      t: () => Jw,
      x: () => pw
    });
    var sw = xw(7783);
    const Kw = 30,
      ow = 4,
      vw = 10,
      Ow = 5,
      Ww = 3;
    let Sw = 0,
      Cw = [],
      Hw = !1,
      bw = !1,
      mw = null,
      Dw = !1,
      Yw = Number.NEGATIVE_INFINITY,
      tw = [],
      Mw = [],
      nw = [];

    function Vw() {
      0 === Sw && (Hw = !1, bw = !1, mw = null, Dw = !1), Sw++;
      let ww = !1;
      return () => {
        ww || (ww = !0, Sw--)
      }
    }

    function Iw() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw,
        xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Sw + Cw.length === 0 && (Hw = !1);
      const sw = {
        fps: dw,
        costAware: null !== (ww = xw.costAware) && void 0 !== ww && ww
      };
      return sw.costAware && !Cw.some(Tw) && (Mw = []), Cw.push(sw), () => {
        const ww = Cw.indexOf(sw);
        ww >= 0 && Cw.splice(ww, 1)
      }
    }

    function Nw(ww) {
      ww && !bw && (bw = !0, mw = performance.now())
    }

    function Pw() {
      return mw
    }

    function yw(ww) {
      Dw = ww
    }

    function Ew() {
      return Dw
    }

    function fw(ww) {
      Hw = ww
    }

    function Jw() {
      return Sw > 0
    }

    function pw(ww) {
      if ((0, sw.d)(ww), Sw + Cw.length > 0) {
        const dw = Uw() ? Mw.length < Ww ? 0 : Math.min(...Mw) : 0;
        if (Hw || ww - Yw < function(ww, dw) {
            return Math.max(1e3 / ww, vw * dw)
          }(Math.min(Sw > 0 ? Kw : 1 / 0, ...Cw.map((ww => ww.fps))), dw) - ow) return !1
      }
      return Yw = ww, !0
    }

    function Tw(ww) {
      return ww.costAware
    }

    function Uw() {
      return 0 === Sw && Cw.length > 0 && Cw.every(Tw)
    }

    function iw() {
      const ww = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return nw.push(ww), () => (nw = nw.filter((dw => dw !== ww)), ww)
    }

    function aw(ww) {
      return tw.push(ww), () => {
        tw = tw.filter((dw => dw !== ww))
      }
    }

    function Aw(ww) {
      Uw() && (Mw.push(ww), Mw.length > Ow && Mw.shift());
      for (const sw of nw) sw.draws++, sw.costMs += ww, sw.maxMs = Math.max(sw.maxMs, ww);
      if (0 === tw.length) return;
      const dw = tw;
      tw = [];
      for (const sw of dw) try {
        sw()
      } catch (xw) {
        console.warn("[bloxd-previews] an after-draw callback threw", xw)
      }
    }
  },
  42138: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    const sw = {
      wait: function(ww) {
        return new Promise((dw => {
          setTimeout(dw, ww)
        }))
      },
      stallMs: 2e4
    };
    class Kw {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sw;
        this.url = ww, this.options = dw, this.timing = xw, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ww
      }
      ready() {
        if (null === this.fetched) {
          const ww = new AbortController;
          this.fetchAbort = ww, this.fetched = this.fetchWithRetries(ww.signal).then((dw => (this.fetchAbort === ww && (this.fetchAbort = null), dw)))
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
      async fetchWithRetries(ww) {
        for (let dw = 0;; dw++) {
          const xw = new URL(this.url);
          if (dw > 0 && xw.searchParams.set("cache-bust", `${Date.now()}-${dw}`), await this.fetchWhole(xw, ww)) return this.scriptUrl = xw, !0;
          if (dw >= 3 || ww.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** dw), ww.aborted) return !1
        }
      }
      async fetchWhole(ww, dw) {
        const xw = new AbortController;
        let sw;
        const Kw = () => {
            clearTimeout(sw), sw = setTimeout((() => {
              xw.abort()
            }), this.timing.stallMs)
          },
          ow = () => {
            xw.abort()
          };
        dw.addEventListener("abort", ow, {
          once: !0
        }), Kw();
        try {
          var vw;
          const dw = await fetch(ww, {
            signal: xw.signal
          });
          if (!dw.ok) return !1;
          const sw = null === (vw = dw.body) || void 0 === vw ? void 0 : vw.getReader();
          if (!sw) return !1;
          for (;;) {
            const {
              done: ww
            } = await sw.read();
            if (ww) return !0;
            Kw()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(sw), dw.removeEventListener("abort", ow)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);