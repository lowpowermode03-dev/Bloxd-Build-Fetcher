export const id = 313;
export const ids = [313];
export const modules = {
  42321: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => MZ,
      e: () => mZ,
      i: () => RZ,
      j: () => TZ,
      k: () => UZ,
      l: () => FZ,
      m: () => YZ
    });
    var aZ = QZ(913),
      sZ = QZ(116),
      GZ = QZ(826),
      pZ = QZ(977),
      yZ = QZ(6341),
      rZ = QZ(7295),
      NZ = QZ(1224),
      gZ = QZ(1631),
      IZ = QZ(7301),
      CZ = QZ(3180),
      KZ = QZ(7313),
      vZ = QZ(42326),
      uZ = QZ(42335),
      qZ = QZ(42338);
    const zZ = 1048576,
      hZ = 1024 * zZ,
      oZ = 400 * zZ,
      nZ = 147456,
      JZ = .5,
      cZ = 2048,
      bZ = 1.5 * hZ,
      AZ = 768 * zZ,
      WZ = 560 * zZ;

    function SZ(ZZ, fZ) {
      const {
        os: QZ,
        deviceMemory: aZ
      } = ZZ;
      if (ZZ.oldIosLowMem) return {
        footprintBytes: WZ,
        basis: "ios-old",
        namesLimit: !0
      };
      if ("ios" === QZ) switch ((0, pZ.i)(ZZ)) {
        case "ipad_m":
          return {
            footprintBytes: eZ(vZ.c, fZ), basis: "ipad-m", namesLimit: !1
          };
        case "ipad":
          return {
            footprintBytes: AZ, basis: "ipad", namesLimit: !0
          };
        case "iphone_6gb":
          return {
            footprintBytes: bZ, basis: "iphone-6gb", namesLimit: !0
          };
        case "iphone":
          return {
            footprintBytes: AZ, basis: "iphone", namesLimit: !0
          }
      }
      return "number" === typeof aZ && Number.isFinite(aZ) && aZ > 0 ? {
        footprintBytes: aZ * hZ * JZ,
        basis: `memory-${aZ}`,
        namesLimit: !0
      } : "android" === QZ ? {
        footprintBytes: AZ,
        basis: "android",
        namesLimit: !0
      } : {
        footprintBytes: eZ(vZ.j, fZ),
        basis: "unreported",
        namesLimit: !1
      }
    }

    function LZ(ZZ) {
      var fZ;
      return oZ + (0, uZ.f)(null !== (fZ = ZZ.jsFloor) && void 0 !== fZ ? fZ : null) - uZ.e
    }

    function eZ(ZZ) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ) + ZZ * nZ
    }

    function MZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HZ(),
        fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.siteUsed;
      if ("android" !== ZZ.os || "mobileAndroid" === fZ) return !0;
      const {
        footprintBytes: QZ,
        basis: aZ
      } = SZ(ZZ, LZ(ZZ));
      return "android" === aZ || QZ > 2 * hZ
    }

    function XZ(ZZ, fZ) {
      const QZ = Math.min(ZZ, eZ(vZ.c, fZ));
      return fZ + Math.max(0, QZ - fZ) / 2
    }

    function dZ(ZZ, fZ, QZ) {
      var sZ, GZ, pZ, rZ, NZ;
      let gZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const CZ = LZ(ZZ);
      let {
        footprintBytes: uZ,
        basis: qZ,
        namesLimit: zZ
      } = SZ(ZZ, CZ);
      QZ && (uZ = XZ(uZ, CZ), qZ += "+killed", zZ = !0), null !== fZ && eZ(fZ, CZ) < uZ && (uZ = eZ(fZ, CZ), qZ += "+learned", zZ = !0), qZ += (0, KZ.A)(null !== (sZ = ZZ.x32) && void 0 !== sZ ? sZ : null) + (0, IZ.j)(null !== (GZ = ZZ.lowRam) && void 0 !== GZ ? GZ : null) + (0, yZ.f)(null !== (pZ = ZZ.jsFloor) && void 0 !== pZ ? pZ : null), "fix" === ZZ.x32 && eZ(cZ, CZ) < uZ && (uZ = eZ(cZ, CZ), zZ = !0), gZ && (uZ = XZ(uZ, CZ), qZ += "+refused", zZ = !0);
      const hZ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oZ;
          const QZ = Math.floor((ZZ - fZ) / nZ);
          return Math.min(vZ.c, Math.max(vZ.f, QZ))
        }(uZ, CZ),
        JZ = zZ && hZ < vZ.c ? Math.min(hZ, vZ.d) : hZ,
        bZ = (0, vZ.o)(JZ);
      return {
        footprintBytes: uZ,
        shedFootprintBytes: zZ ? Math.max(uZ, eZ(JZ, CZ)) : null,
        chunkCap: JZ,
        maxHorizDistance: null !== (rZ = null === bZ || void 0 === bZ ? void 0 : bZ.horizontal) && void 0 !== rZ ? rZ : aZ.h.maxChunkHorizAddDistance,
        maxVertDistance: null !== (NZ = null === bZ || void 0 === bZ ? void 0 : bZ.vertical) && void 0 !== NZ ? NZ : aZ.h.maxChunkVertAddDistance,
        basis: qZ
      }
    }
    let EZ = null,
      tZ = null,
      iZ = null;

    function HZ() {
      var ZZ, fZ, QZ;
      return EZ ??= {
        os: (0, sZ.getOperatingSystem)(),
        deviceMemory: navigator.deviceMemory,
        ...(0, pZ.l)(),
        oldIosLowMem: (0, CZ.l)()
      }, {
        ...EZ,
        x32: null !== (ZZ = (0, KZ.z)()) && void 0 !== ZZ ? ZZ : void 0,
        lowRam: null !== (fZ = (0, IZ.g)()) && void 0 !== fZ ? fZ : void 0,
        jsFloor: null !== (QZ = (0, yZ.b)()) && void 0 !== QZ ? QZ : void 0
      }
    }

    function PZ() {
      return dZ(HZ(), (0, rZ.f)(), (0, NZ.Y)("wasm").length > 0, YZ())
    }

    function UZ() {
      return iZ ??= (0, qZ.n)(dZ(HZ(), null, !1, YZ()).chunkCap), iZ
    }
    const kZ = "wasmMemoryRecord",
      VZ = {
        halvedAt: null,
        reloadSpent: !1
      };

    function DZ() {
      let ZZ = null;
      try {
        var fZ;
        ZZ = JSON.parse(null !== (fZ = (0, gZ.p)((0, gZ.v)(), kZ)) && void 0 !== fZ ? fZ : "null")
      } catch {
        return VZ
      }
      if ("object" !== typeof ZZ || null === ZZ) return VZ;
      const {
        halvedAt: QZ,
        reloadSpent: aZ
      } = ZZ;
      return {
        halvedAt: "number" === typeof QZ && Number.isFinite(QZ) ? QZ : null,
        reloadSpent: !0 === aZ
      }
    }

    function YZ() {
      return null !== DZ().halvedAt
    }

    function OZ(ZZ) {
      const fZ = (0, gZ.v)(),
        QZ = JSON.stringify(ZZ);
      try {
        null === fZ || void 0 === fZ || fZ.setItem(kZ, QZ)
      } catch {
        return !1
      }
      return (0, gZ.p)(fZ, kZ) === QZ
    }

    function FZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
        fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const QZ = DZ();
      return null === QZ.halvedAt ? OZ({
        halvedAt: ZZ,
        reloadSpent: fZ
      }) ? (iZ = null, tZ = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : QZ.reloadSpent ? "spent" : OZ({
        ...QZ,
        reloadSpent: !0
      }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
    }

    function TZ() {
      return tZ ??= PZ(), tZ
    }

    function RZ() {
      var ZZ;
      return (null !== (ZZ = tZ) && void 0 !== ZZ ? ZZ : PZ()).basis
    }

    function mZ(ZZ, fZ) {
      return ZZ.setChunkCap(fZ.chunkCap)
    }
  },
  42335: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ,
      e: () => pZ,
      f: () => gZ,
      h: () => NZ
    });
    var aZ = QZ(42048);
    const sZ = 216 * aZ.f,
      GZ = 92 * aZ.e,
      pZ = 64 * aZ.f,
      yZ = 136 * aZ.f,
      rZ = 16 * aZ.f;

    function NZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = performance.memory) || void 0 === fZ ? void 0 : fZ.mJ) && void 0 !== ZZ ? ZZ : null
    }

    function gZ(ZZ) {
      return "floor" === ZZ ? yZ : pZ
    }
    class IZ {
      constructor(ZZ, fZ) {
        this.budgetBytes = ZZ, this.reads = fZ, this.estimate = null, this.shedAt = null
      }
      read(ZZ) {
        var fZ;
        const QZ = this.reads.storedChunks(),
          aZ = this.reads.gpuBytes(),
          pZ = Math.max(null !== (fZ = this.reads.jsHeapBytes()) && void 0 !== fZ ? fZ : 0, this.reads.jsHeapFloorBytes),
          yZ = sZ + ZZ + pZ + aZ + QZ * GZ;
        this.estimate = {
          wasmBytes: ZZ,
          jsHeapBytes: pZ,
          gpuBytes: aZ,
          storedChunks: QZ,
          totalBytes: yZ
        }
      }
      last() {
        return this.estimate
      }
      takeShed() {
        const {
          estimate: ZZ,
          budgetBytes: fZ,
          shedAt: QZ
        } = this;
        return !(null === ZZ || null === fZ || ZZ.totalBytes < fZ || null !== QZ && ZZ.totalBytes < QZ + rZ) && (this.shedAt = ZZ.totalBytes, !0)
      }
      describe() {
        const {
          estimate: ZZ,
          budgetBytes: fZ
        } = this;
        return null === ZZ ? null : `estimate ${(0,aZ.h)(ZZ.totalBytes)} MiB of budget ${null===fZ?"none":(0,aZ.h)(fZ)}: wasm ${(0,aZ.h)(ZZ.wasmBytes)} js ${(0,aZ.h)(ZZ.jsHeapBytes)} gpu ${(0,aZ.h)(ZZ.gpuBytes)} chunks ${ZZ.storedChunks}`
      }
      snapshot() {
        const {
          estimate: ZZ,
          budgetBytes: fZ
        } = this;
        return {
          ...null === ZZ ? {} : {
            footprintMiB: Number((0, aZ.h)(ZZ.totalBytes)),
            footprintJsMiB: Number((0, aZ.h)(ZZ.jsHeapBytes)),
            gpuMiB: Number((0, aZ.h)(ZZ.gpuBytes)),
            storedChunks: ZZ.storedChunks
          },
          footprintBudgetMiB: null === fZ ? -1 : Number((0, aZ.h)(fZ))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);