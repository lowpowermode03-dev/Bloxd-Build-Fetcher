export const id = 1;
export const ids = [1];
export const modules = {
  44467: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      drawBlockIcon: () => OV,
      drawBlockIconUrl: () => tV,
      getDrawnBlockIcon: () => oV,
      resetBlockIconDrawingForTests: () => gV
    });
    var kV = FV(44476);
    const iV = {
        boxes: [
          [0, 0, 0, 1, 1, 1]
        ],
        cropFaces: !1
      },
      lV = {
        boxes: [
          [0, 0, 0, 1, .5, 1]
        ],
        cropFaces: !1
      },
      fV = {
        boxes: [
          [0, 0, 0, 1, .5, 1],
          [0, .5, 0, .5, 1, 1]
        ],
        cropFaces: !0
      },
      KV = {
        boxes: [
          [0, 0, 7 / 16, 1, 1, 9 / 16]
        ],
        cropFaces: !0,
        frameEdges: !0
      },
      yV = 1 / 32;
    const IV = 1e-6;

    function dV(VV, GV, FV, kV) {
      let {
        origin: iV,
        across: lV,
        down: fV,
        texture: KV,
        rect: [yV, dV, XV, MV],
        shade: LV
      } = kV;
      const jV = lV.x * fV.y - lV.y * fV.x;
      if (Math.abs(jV) < 1e-9) return;
      const RV = [iV.x, iV.x + lV.x, iV.x + fV.x, iV.x + lV.x + fV.x],
        eV = [iV.y, iV.y + lV.y, iV.y + fV.y, iV.y + lV.y + fV.y],
        gV = Math.max(0, Math.floor(Math.min(...RV))),
        YV = Math.min(FV - 1, Math.ceil(Math.max(...RV))),
        wV = Math.max(0, Math.floor(Math.min(...eV))),
        oV = Math.min(FV - 1, Math.ceil(Math.max(...eV)));
      for (let OV = wV; OV <= oV; OV++)
        for (let kV = gV; kV <= YV; kV++) {
          const RV = kV + .5 - iV.x,
            eV = OV + .5 - iV.y,
            gV = (RV * fV.y - eV * fV.x) / jV,
            YV = (lV.x * eV - lV.y * RV) / jV;
          if (gV < -IV || gV > 1 + IV || YV < -IV || YV > 1 + IV) continue;
          const wV = OV * FV + kV;
          GV[wV] = 1;
          const oV = yV + Math.min(Math.max(gV, 0), 1) * (XV - yV),
            tV = dV + Math.min(Math.max(YV, 0), 1) * (MV - dV),
            qV = Math.min(KV.width - 1, Math.floor(oV * KV.width)),
            AV = 4 * (Math.min(KV.height - 1, Math.floor(tV * KV.height)) * KV.width + qV),
            TV = KV.pixels[AV + 3] / 255;
          if (0 === TV) continue;
          const cV = 4 * wV,
            pV = VV[cV + 3] / 255 * (1 - TV),
            aV = TV + pV;
          for (let GV = 0; GV < 3; GV++) VV[cV + GV] = (KV.pixels[AV + GV] * LV * TV + VV[cV + GV] * pV) / aV;
          VV[cV + 3] = 255 * aV
        }
    }
    var XV = FV(44312),
      MV = FV(44317);
    const LV = new Map,
      jV = new Map,
      RV = new Map,
      eV = new Map;

    function gV() {
      LV.clear(), jV.clear(), RV.clear(), eV.clear()
    }

    function YV(VV, GV, FV) {
      return `${GV}|${FV}|${VV}`
    }

    function wV(VV, GV, FV) {
      let kV = VV.get(GV);
      return void 0 === kV && (kV = FV().catch((FV => {
        throw VV.delete(GV), FV
      })), VV.set(GV, kV)), kV
    }

    function oV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return jV.get(YV(VV, GV, FV))
    }

    function OV(VV, GV, FV, kV) {
      const iV = YV(VV, GV, FV);
      return wV(LV, iV, (async () => {
        const lV = await qV(kV(VV), GV, FV);
        return jV.set(iV, lV), lV
      }))
    }

    function tV(VV, GV, FV, kV) {
      return wV(RV, YV(VV, GV, FV), (async () => {
        const iV = kV(VV),
          lV = await (0, XV.b)(iV, GV, FV);
        if (null !== lV) return lV;
        const fV = await qV(iV, GV, FV);
        return (0, MV.r)("encodeMs", (() => fV.toDataURL()))
      }))
    }
    async function qV(VV, GV, FV) {
      let {
        top: IV,
        left: XV,
        right: LV,
        itemType: jV
      } = VV;
      const [RV, eV, gV] = await Promise.all([AV(IV), AV(XV), AV(LV)]);
      return (0, MV.m)(!1), (0, MV.r)("rasterMs", (() => {
        const VV = function(VV, GV, FV, iV) {
            const lV = (0, kV.k)(FV, iV),
              fV = lV * kV.c.across,
              KV = lV * kV.c.down,
              IV = lV * kV.c.up,
              XV = Math.max(...GV.boxes.map((VV => VV[4]))),
              MV = FV / 2,
              LV = KV + (FV - KV - KV - XV * IV) / 2,
              jV = (VV, GV, FV) => ({
                x: MV + (VV - FV) * fV,
                y: LV - KV + (VV + FV) * KV + (XV - GV) * IV
              }),
              RV = (VV, FV, kV, iV, lV, fV) => ({
                origin: VV,
                across: {
                  x: FV.x - VV.x,
                  y: FV.y - VV.y
                },
                down: {
                  x: kV.x - VV.x,
                  y: kV.y - VV.y
                },
                texture: iV,
                rect: GV.cropFaces ? lV : [0, 0, 1, 1],
                shade: fV
              }),
              eV = new Uint8ClampedArray(FV * FV * 4),
              gV = new Uint8Array(FV * FV),
              YV = kV.g;
            for (const [kV, wV, oV, OV, tV, qV] of GV.boxes) {
              const iV = RV(jV(OV, tV, qV), jV(OV, tV, oV), jV(OV, wV, qV), VV.right, GV.frameEdges ? [0, 1 - tV, yV, 1 - wV] : [1 - qV, 1 - tV, 1 - oV, 1 - wV], YV.right),
                lV = RV(jV(kV, tV, qV), jV(OV, tV, qV), jV(kV, wV, qV), VV.left, [kV, 1 - tV, OV, 1 - wV], YV.left),
                fV = RV(jV(kV, tV, oV), jV(OV, tV, oV), jV(kV, tV, qV), VV.top, GV.frameEdges ? [kV, 1 - yV, OV, 1] : [kV, oV, OV, qV], YV.top);
              for (const VV of [iV, lV, fV]) dV(eV, gV, FV, VV)
            }
            return (0, kV.o)(eV, FV, iV, (VV => 1 === gV[VV])), eV
          }({
            top: RV,
            left: eV,
            right: gV
          }, function(VV) {
            return "SlabBlock" === VV ? lV : "PaneBlock" === VV ? KV : "StairsBlock" === VV ? fV : iV
          }(jV), GV, FV),
          IV = document.createElement("canvas");
        IV.width = GV, IV.height = GV;
        const XV = IV.getContext("2d", {
          willReadFrequently: !0
        });
        if (!XV) throw new Error("Failed to get 2D context");
        return XV.putImageData(new ImageData(VV, GV, GV), 0, 0), IV
      }))
    }

    function AV(VV) {
      return wV(eV, VV, (async () => {
        const GV = await (0, XV.g)(VV);
        return (0, MV.r)("textureMs", (() => {
          const VV = document.createElement("canvas");
          VV.width = GV.width, VV.height = GV.height;
          const FV = VV.getContext("2d", {
            willReadFrequently: !0
          });
          if (!FV) throw new Error("Failed to get 2D context");
          return FV.drawImage(GV, 0, 0), {
            width: GV.width,
            height: GV.height,
            pixels: FV.getImageData(0, 0, GV.width, GV.height).data
          }
        }))
      }))
    }
  },
  44317: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      g: () => LV,
      h: () => dV,
      l: () => XV,
      m: () => yV,
      n: () => IV,
      r: () => KV
    });
    var kV = FV(1754),
      iV = FV(27);
    const lV = {
      pageDraws: 0,
      modelPageDraws: 0,
      textureMs: 0,
      rasterMs: 0,
      encodeMs: 0,
      modelMs: 0,
      maxMs: 0,
      workerDraws: 0,
      workerAskedMs: -1,
      workerStartedMs: -1
    };

    function fV() {
      return (0, kV.o)("frame")
    }

    function KV(VV, GV) {
      if (!fV()) return GV();
      const FV = performance.now();
      try {
        return GV()
      } finally {
        const GV = performance.now() - FV;
        lV[VV] += GV, lV.maxMs = Math.max(lV.maxMs, GV)
      }
    }

    function yV(VV) {
      fV() && (VV ? lV.modelPageDraws++ : lV.pageDraws++)
    }

    function IV() {
      fV() && lV.workerDraws++
    }

    function dV() {
      fV() && lV.workerAskedMs < 0 && (lV.workerAskedMs = performance.now())
    }

    function XV() {
      fV() && lV.workerStartedMs < 0 && (lV.workerStartedMs = performance.now())
    }
    let MV = null;

    function LV() {
      return MV
    }

    function jV() {
      return {
        ...lV
      }
    }
    iV.i.subscribe("gameJoined", (() => {
      fV() && (lV.maxMs = 0, MV = {
        atJoin: jV(),
        joinedMs: performance.now()
      })
    }))
  },
  44312: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => aV,
      c: () => BV,
      e: () => tV,
      g: () => oV,
      i: () => qV
    });
    var kV = FV(838),
      iV = FV(116);
    const lV = new(FV(41513).d)(new URL(FV.p + FV.u(2), FV.b), {
      name: "blockIconWorker",
      type: "module"
    });
    var fV = FV(1173),
      KV = FV(3040),
      yV = FV(44317);
    const IV = 1e4,
      dV = 3e4;
    let XV = null,
      MV = null,
      LV = null,
      jV = !1,
      RV = 0;
    const eV = new Map;
    let gV = null;
    const YV = new Map,
      wV = new Map;

    function oV(VV) {
      const GV = new Promise(((GV, FV) => {
        const kV = new Image;
        kV.crossOrigin = "anonymous", kV.fetchPriority = "high", kV.onload = () => {
          GV(kV)
        }, kV.onerror = () => {
          FV(new Error(`A block icon's texture did not load: ${VV.slice(0,100)}`))
        }, kV.src = VV
      }));
      return (0, KV.g)(GV)
    }

    function OV(VV) {
      var GV, FV;
      jV || console.warn(`[blockIconWorker] block icons draw on the page, as the worker ${VV}`), jV = !0, null === (GV = XV) || void 0 === GV || GV.terminate(), XV = null, MV = null, YV.clear(), wV.clear();
      for (const kV of eV.values()) kV(null);
      eV.clear(), null === (FV = gV) || void 0 === FV || FV()
    }

    function tV() {
      return null !== MV
    }

    function qV() {
      return (0, yV.h)(), LV ??= async function() {
        if ("undefined" === typeof Worker || "undefined" === typeof OffscreenCanvas || "undefined" === typeof createImageBitmap) return;
        if ("page" === kV.e.ios_icon_worker_v1 && (0, iV.isWebKit)()) return;
        try {
          XV = await async function() {
            return await lV.ready(), lV.start()
          }()
        } catch (KV) {
          return void OV(`did not start (${String(KV)})`)
        }
        let VV = () => {};
        const GV = new Promise((GV => {
          VV = GV
        }));
        XV.onmessage = GV => {
          let {
            data: FV
          } = GV;
          if ("started" === FV.type) MV = XV, (0, yV.l)(), VV();
          else if ("failed" === FV.type) OV(`failed a draw (${FV.message})`);
          else {
            var kV;
            const VV = eV.get(FV.id);
            VV && ((0, yV.n)(), VV(FV.url), eV.delete(FV.id)), null === (kV = gV) || void 0 === kV || kV()
          }
        }, XV.onerror = GV => {
          GV.preventDefault(), OV(`stopped (${GV.message||"its script did not load or run"})`), VV()
        };
        const FV = `did not start in ${dV/1e3} s`;
        await (0, fV.l)(GV, dV, FV).catch((() => {
          OV(FV)
        }))
      }(), LV
    }

    function AV() {
      if (null !== gV || 0 === eV.size) return;
      const VV = new Promise((VV => {
          gV = VV
        })),
        GV = `did not answer in ${IV/1e3} s`;
      (0, fV.l)(VV, IV, GV).then((() => {
        gV = null, AV()
      }), (() => {
        gV = null, OV(GV)
      }))
    }

    function TV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      VV.postMessage(GV, FV)
    }

    function cV(VV, GV, FV, kV) {
      let iV = GV.get(FV);
      return void 0 === iV && (iV = kV().then((async GV => {
        let {
          image: FV,
          request: kV
        } = GV;
        try {
          const GV = await createImageBitmap(FV);
          TV(VV, kV(GV), [GV])
        } catch (iV) {
          OV(`could not take an image (${String(iV)})`)
        }
      })), iV.catch((() => {
        GV.get(FV) === iV && GV.delete(FV)
      })), GV.set(FV, iV)), iV
    }
    async function pV(VV, GV) {
      qV();
      const FV = MV;
      if (null === FV) return null;
      if (await VV(FV), MV !== FV) return null;
      const kV = ++RV;
      return new Promise((VV => {
        eV.set(kV, VV), TV(FV, GV(kV)), AV()
      }))
    }

    function aV(VV, GV, FV) {
      return pV((GV => Promise.all([VV.top, VV.left, VV.right].map((VV => function(VV, GV) {
        return cV(VV, YV, GV, (async () => ({
          image: await oV(GV),
          request: VV => ({
            type: "texture",
            url: GV,
            bitmap: VV
          })
        })))
      }(GV, VV))))), (kV => ({
        type: "draw",
        id: kV,
        ...VV,
        size: GV,
        outlineWidth: FV
      })))
    }

    function BV(VV, GV, FV, kV) {
      return pV((FV => function(VV, GV, FV) {
        return cV(VV, wV, GV, (async () => {
          const {
            texture: VV,
            ...kV
          } = await FV();
          return {
            image: await oV(VV),
            request: VV => ({
              type: "model",
              name: GV,
              bitmap: VV,
              geometry: kV
            })
          }
        }))
      }(FV, VV, GV)), (GV => ({
        type: "drawModel",
        id: GV,
        name: VV,
        size: FV,
        outlineWidth: kV
      })))
    }
  },
  44476: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV,
      g: () => yV,
      k: () => fV,
      o: () => MV,
      r: () => IV
    });
    const kV = {
        across: Math.SQRT1_2,
        down: Math.SQRT1_2 / 2,
        up: Math.sqrt(3) / 2
      },
      iV = .6,
      lV = {
        width: 2 * kV.across,
        height: 2 * kV.down + kV.up
      };

    function fV(VV, GV) {
      const FV = GV > 0 ? GV + 1 : 0,
        fV = VV * iV - GV / kV.across;
      return Math.max(0, Math.min(fV, (VV - 2 * FV) / lV.height))
    }
    const KV = [15, 15, 15],
      yV = {
        top: 1,
        left: .85,
        right: .7
      };

    function IV(VV, GV, FV, kV) {
      const {
        vertices: iV,
        uvs: KV,
        indices: yV,
        shades: IV
      } = VV, dV = function(VV, GV) {
        const FV = fV(VV, GV),
          kV = lV.width * FV,
          iV = lV.height * FV;
        return {
          left: (VV - kV) / 2,
          top: (VV - iV) / 2,
          width: kV,
          height: iV
        }
      }(FV, kV), XV = new Float32Array(iV.length);
      for (let lV = 0; lV < iV.length; lV += 3) XV[lV] = dV.left + iV[lV] * dV.width, XV[lV + 1] = dV.top + iV[lV + 1] * dV.height, XV[lV + 2] = iV[lV + 2];
      const LV = new Float32Array(FV * FV).fill(-1 / 0),
        jV = new Uint8ClampedArray(FV * FV * 4),
        RV = 255 * VV.alphaCutoff;
      for (let lV = 0; lV < yV.length; lV += 3) {
        const [VV, kV, iV] = [yV[lV], yV[lV + 1], yV[lV + 2]], [fV, dV, MV] = [3 * VV, 3 * kV, 3 * iV], [eV, gV, YV, wV, oV, OV] = [XV[fV], XV[fV + 1], XV[dV], XV[dV + 1], XV[MV], XV[MV + 1]], tV = (YV - eV) * (OV - gV) - (oV - eV) * (wV - gV);
        if (Math.abs(tV) < 1e-9) continue;
        const qV = IV[lV / 3],
          [AV, TV, cV, pV, aV, BV] = [KV[2 * VV], KV[2 * VV + 1], KV[2 * kV], KV[2 * kV + 1], KV[2 * iV], KV[2 * iV + 1]],
          mV = Math.max(0, Math.floor(Math.min(eV, YV, oV))),
          DV = Math.min(FV - 1, Math.ceil(Math.max(eV, YV, oV))),
          CV = Math.max(0, Math.floor(Math.min(gV, wV, OV))),
          UV = Math.min(FV - 1, Math.ceil(Math.max(gV, wV, OV)));
        for (let lV = CV; lV <= UV; lV++)
          for (let VV = mV; VV <= DV; VV++) {
            const [kV, iV] = [VV + .5, lV + .5], KV = ((kV - eV) * (OV - gV) - (oV - eV) * (iV - gV)) / tV, yV = ((YV - eV) * (iV - gV) - (kV - eV) * (wV - gV)) / tV, IV = 1 - KV - yV;
            if (IV < 0 || KV < 0 || yV < 0) continue;
            const mV = IV * XV[fV + 2] + KV * XV[dV + 2] + yV * XV[MV + 2],
              DV = lV * FV + VV;
            if (mV <= LV[DV]) continue;
            const CV = Math.max(0, Math.min(GV.width - 1, Math.floor((IV * AV + KV * cV + yV * aV) * GV.width))),
              UV = 4 * (Math.max(0, Math.min(GV.height - 1, Math.floor((IV * TV + KV * pV + yV * BV) * GV.height))) * GV.width + CV);
            GV.pixels[UV + 3] < RV || (LV[DV] = mV, jV[4 * DV] = GV.pixels[UV] * qV, jV[4 * DV + 1] = GV.pixels[UV + 1] * qV, jV[4 * DV + 2] = GV.pixels[UV + 2] * qV, jV[4 * DV + 3] = 255)
          }
      }
      return MV(jV, FV, kV), jV
    }
    let dV = NaN,
      XV = new Int32Array(0);

    function MV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GV => 0 !== VV[4 * GV + 3];
      const iV = new Uint8Array(GV * GV);
      for (let KV = 0; KV < GV * GV; KV++) iV[KV] = kV(KV) ? 1 : 0;
      const lV = (VV, FV) => VV >= 0 && FV >= 0 && VV < GV && FV < GV && 0 === iV[FV * GV + VV],
        fV = new Float32Array(GV * GV).fill(1 / 0),
        yV = function(VV) {
          if (VV !== dV) {
            const GV = Math.ceil(VV + 1),
              FV = [];
            for (let kV = -GV; kV <= GV; kV++)
              for (let iV = -GV; iV <= GV; iV++) {
                const GV = iV * iV + kV * kV;
                GV > 0 && GV < (VV + 1) ** 2 && FV.push(iV, kV, GV)
              }
            dV = VV, XV = Int32Array.from(FV)
          }
          return XV
        }(FV);
      for (let KV = 0; KV < GV; KV++)
        for (let VV = 0; VV < GV; VV++) {
          if (1 === iV[KV * GV + VV] && (lV(VV - 1, KV) || lV(VV + 1, KV) || lV(VV, KV - 1) || lV(VV, KV + 1)))
            for (let FV = 0; FV < yV.length; FV += 3) {
              const kV = VV + yV[FV],
                iV = KV + yV[FV + 1];
              if (kV >= 0 && iV >= 0 && kV < GV && iV < GV) {
                const VV = iV * GV + kV;
                fV[VV] = Math.min(fV[VV], yV[FV + 2])
              }
            }
        }
      for (let IV = 0; IV < GV * GV; IV++) 1 !== iV[IV] && fV[IV] !== 1 / 0 && (VV.set(KV, 4 * IV), VV[4 * IV + 3] = Math.round(255 * Math.min(1, FV + 1 - Math.sqrt(fV[IV]))))
    }
  },
  41513: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV
    });
    const kV = {
      wait: function(VV) {
        return new Promise((GV => {
          setTimeout(GV, VV)
        }))
      },
      stallMs: 2e4
    };
    class iV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV;
        this.url = VV, this.options = GV, this.timing = FV, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = VV
      }
      ready() {
        if (null === this.fetched) {
          const VV = new AbortController;
          this.fetchAbort = VV, this.fetched = this.fetchWithRetries(VV.signal).then((GV => (this.fetchAbort === VV && (this.fetchAbort = null), GV)))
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
      async fetchWithRetries(VV) {
        for (let GV = 0;; GV++) {
          const FV = new URL(this.url);
          if (GV > 0 && FV.searchParams.set("cache-bust", `${Date.now()}-${GV}`), await this.fetchWhole(FV, VV)) return this.scriptUrl = FV, !0;
          if (GV >= 3 || VV.aborted) return !1;
          if (await this.timing.wait(500 * 2 ** GV), VV.aborted) return !1
        }
      }
      async fetchWhole(VV, GV) {
        const FV = new AbortController;
        let kV;
        const iV = () => {
            clearTimeout(kV), kV = setTimeout((() => {
              FV.abort()
            }), this.timing.stallMs)
          },
          lV = () => {
            FV.abort()
          };
        GV.addEventListener("abort", lV, {
          once: !0
        }), iV();
        try {
          var fV;
          const GV = await fetch(VV, {
            signal: FV.signal
          });
          if (!GV.ok) return !1;
          const kV = null === (fV = GV.body) || void 0 === fV ? void 0 : fV.getReader();
          if (!kV) return !1;
          for (;;) {
            const {
              done: VV
            } = await kV.read();
            if (VV) return !0;
            iV()
          }
        } catch {
          return !1
        } finally {
          clearTimeout(kV), GV.removeEventListener("abort", lV)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);