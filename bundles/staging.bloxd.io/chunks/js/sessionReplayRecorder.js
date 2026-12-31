export const id = 74;
export const ids = [74];
export const modules = {
  43738: (UU, pU, aU) => {
    function EU() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function cU(UU) {
      return UU instanceof Uint8Array && (!EU() || !Buffer.isBuffer(UU))
    }

    function XU(UU) {
      return UU instanceof ArrayBuffer
    }

    function dU(UU) {
      return !!EU() && Buffer.isBuffer(UU)
    }
    var HU = aU(43743).e,
      sU = aU(43745).b,
      hU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    pU.b = function(UU) {
      if (!cU(UU) && !XU(UU) && !dU(UU)) throw new TypeError(hU);
      var pU = !1,
        aU = !1;
      cU(UU) ? pU = !0 : XU(UU) && (aU = !0, UU = new Uint8Array(UU));
      var EU, HU, DU, vU = new sU(UU),
        AU = vU.maxCompressedLength();
      if (pU ? (EU = new Uint8Array(AU), DU = vU.compressToBuffer(EU)) : aU ? (EU = new ArrayBuffer(AU), HU = new Uint8Array(EU), DU = vU.compressToBuffer(HU)) : (EU = Buffer.alloc(AU), DU = vU.compressToBuffer(EU)), !EU.slice) {
        var nU = new Uint8Array(Array.prototype.slice.call(EU, 0, DU));
        if (pU) return nU;
        if (aU) return nU.buffer;
        throw new Error("Not implemented")
      }
      return EU.slice(0, DU)
    }
  },
  43745: (UU, pU) => {
    var aU = new Array(15);

    function EU(UU, pU) {
      return 506832829 * UU >>> pU
    }

    function cU(UU, pU) {
      return UU[pU] + (UU[pU + 1] << 8) + (UU[pU + 2] << 16) + (UU[pU + 3] << 24)
    }

    function XU(UU, pU, aU) {
      return UU[pU] === UU[aU] && UU[pU + 1] === UU[aU + 1] && UU[pU + 2] === UU[aU + 2] && UU[pU + 3] === UU[aU + 3]
    }

    function dU(UU, pU, aU, EU, cU) {
      var XU;
      for (XU = 0; XU < cU; XU++) aU[EU + XU] = UU[pU + XU]
    }

    function HU(UU, pU, aU, EU, cU) {
      return aU <= 60 ? (EU[cU] = aU - 1 << 2, cU += 1) : aU < 256 ? (EU[cU] = 240, EU[cU + 1] = aU - 1, cU += 2) : (EU[cU] = 244, EU[cU + 1] = aU - 1 & 255, EU[cU + 2] = aU - 1 >>> 8, cU += 3), dU(UU, pU, EU, cU, aU), cU + aU
    }

    function sU(UU, pU, aU, EU) {
      return EU < 12 && aU < 2048 ? (UU[pU] = 1 + (EU - 4 << 2) + (aU >>> 8 << 5), UU[pU + 1] = 255 & aU, pU + 2) : (UU[pU] = 2 + (EU - 1 << 2), UU[pU + 1] = 255 & aU, UU[pU + 2] = aU >>> 8, pU + 3)
    }

    function hU(UU, pU, aU, EU) {
      for (; EU >= 68;) pU = sU(UU, pU, aU, 64), EU -= 64;
      return EU > 64 && (pU = sU(UU, pU, aU, 60), EU -= 60), sU(UU, pU, aU, EU)
    }

    function DU(UU, pU, dU, sU, DU) {
      for (var vU = 1; 1 << vU <= dU && vU <= 14;) vU += 1;
      var AU = 32 - (vU -= 1);
      "undefined" === typeof aU[vU] && (aU[vU] = new Uint16Array(1 << vU));
      var nU, MU = aU[vU];
      for (nU = 0; nU < MU.length; nU++) MU[nU] = 0;
      var KU, VU, bU, CU, rU, TU, fU, WU, qU, lU, RU = pU + dU,
        FU = pU,
        PU = pU,
        IU = !0;
      if (dU >= 15)
        for (KU = RU - 15, bU = EU(cU(UU, pU += 1), AU); IU;) {
          TU = 32, CU = pU;
          do {
            if (VU = bU, fU = TU >>> 5, TU += 1, CU = (pU = CU) + fU, pU > KU) {
              IU = !1;
              break
            }
            bU = EU(cU(UU, CU), AU), rU = FU + MU[VU], MU[VU] = pU - FU
          } while (!XU(UU, pU, rU));
          if (!IU) break;
          DU = HU(UU, PU, pU - PU, sU, DU);
          do {
            for (WU = pU, qU = 4; pU + qU < RU && UU[pU + qU] === UU[rU + qU];) qU += 1;
            if (pU += qU, DU = hU(sU, DU, WU - rU, qU), PU = pU, pU >= KU) {
              IU = !1;
              break
            }
            MU[EU(cU(UU, pU - 1), AU)] = pU - 1 - FU, rU = FU + MU[lU = EU(cU(UU, pU), AU)], MU[lU] = pU - FU
          } while (XU(UU, pU, rU));
          if (!IU) break;
          bU = EU(cU(UU, pU += 1), AU)
        }
      return PU < RU && (DU = HU(UU, PU, RU - PU, sU, DU)), DU
    }

    function vU(UU, pU, aU) {
      do {
        pU[aU] = 127 & UU, (UU >>>= 7) > 0 && (pU[aU] += 128), aU += 1
      } while (UU > 0);
      return aU
    }

    function AU(UU) {
      this.array = UU
    }
    AU.prototype.maxCompressedLength = function() {
      var UU = this.array.length;
      return 32 + UU + Math.floor(UU / 6)
    }, AU.prototype.compressToBuffer = function(UU) {
      var pU, aU = this.array,
        EU = aU.length,
        cU = 0,
        XU = 0;
      for (XU = vU(EU, UU, XU); cU < EU;) XU = DU(aU, cU, pU = Math.min(EU - cU, 65536), UU, XU), cU += pU;
      return XU
    }, pU.b = AU
  },
  43743: (UU, pU) => {
    var aU = [0, 255, 65535, 16777215, 4294967295];

    function EU(UU, pU, aU, EU, cU) {
      var XU;
      for (XU = 0; XU < cU; XU++) aU[EU + XU] = UU[pU + XU]
    }

    function cU(UU, pU, aU, EU) {
      var cU;
      for (cU = 0; cU < EU; cU++) UU[pU + cU] = UU[pU - aU + cU]
    }

    function XU(UU) {
      this.array = UU, this.pos = 0
    }
    XU.prototype.readUncompressedLength = function() {
      for (var UU, pU, aU = 0, EU = 0; EU < 32 && this.pos < this.array.length;) {
        if (UU = this.array[this.pos], this.pos += 1, (pU = 127 & UU) << EU >>> EU !== pU) return -1;
        if (aU |= pU << EU, UU < 128) return aU;
        EU += 7
      }
      return -1
    }, XU.prototype.uncompressToBuffer = function(UU) {
      for (var pU, XU, dU, HU, sU = this.array, hU = sU.length, DU = this.pos, vU = 0; DU < sU.length;)
        if (pU = sU[DU], DU += 1, 0 === (3 & pU)) {
          if ((XU = 1 + (pU >>> 2)) > 60) {
            if (DU + 3 >= hU) return !1;
            dU = XU - 60, XU = 1 + ((XU = sU[DU] + (sU[DU + 1] << 8) + (sU[DU + 2] << 16) + (sU[DU + 3] << 24)) & aU[dU]), DU += dU
          }
          if (DU + XU > hU) return !1;
          EU(sU, DU, UU, vU, XU), DU += XU, vU += XU
        } else {
          switch (3 & pU) {
            case 1:
              XU = 4 + (pU >>> 2 & 7), HU = sU[DU] + (pU >>> 5 << 8), DU += 1;
              break;
            case 2:
              if (DU + 1 >= hU) return !1;
              XU = 1 + (pU >>> 2), HU = sU[DU] + (sU[DU + 1] << 8), DU += 2;
              break;
            case 3:
              if (DU + 3 >= hU) return !1;
              XU = 1 + (pU >>> 2), HU = sU[DU] + (sU[DU + 1] << 8) + (sU[DU + 2] << 16) + (sU[DU + 3] << 24), DU += 4
          }
          if (0 === HU || HU > vU) return !1;
          cU(UU, vU, HU, XU), vU += XU
        } return !0
    }, pU.e = XU
  },
  43724: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      SessionReplayRecorder: () => Ca
    });
    const EU = {
        maxFps: 10,
        bitrate: 89e4,
        minBitrate: 5e5,
        maxMacroblocks: 3600,
        keyframeIntervalMs: 2e3,
        segmentDurationMs: 3e4,
        manifestIntervalMs: 3e4,
        partDurationMs: 4e3,
        captureBudgetMsPerSecond: 20,
        captureFrameCostFloorMs: .6,
        softwareEncoderPlatforms: ["windows", "macos"],
        videoFrameGrabPlatforms: ["android"],
        streamGrabEngines: ["gecko"],
        lowMemoryVideo: {}
      },
      cU = {
        ...EU,
        maxFps: 15,
        bitrate: 5e5,
        maxMacroblocks: 2040,
        captureBudgetMsPerSecond: 60,
        lowMemoryVideo: {
          maxFps: 4,
          bitrate: 96e3,
          minBitrate: 24e3,
          maxMacroblocks: 510
        }
      },
      XU = {
        desktop: EU,
        mobile: {
          ...cU,
          maxFps: 5
        },
        tablet: cU
      };
    var dU = aU(6496),
      HU = aU(1849),
      sU = aU(31),
      hU = aU(40310);
    const DU = [2, 4, 9, 3],
      vU = dU.g,
      AU = [vU.MouseInteraction, vU.MouseMove, vU.TouchMove],
      nU = [vU.MouseMove, vU.MouseInteraction, vU.Scroll, vU.ViewportResize, vU.Input, vU.TouchMove, vU.MediaInteraction, vU.Drag],
      MU = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function KU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return !1;
      const pU = UU.timestamp;
      return "number" === typeof pU && pU > 0 && pU <= 864e13
    }

    function VU(UU) {
      var pU;
      return UU.type === dU.e.IncrementalSnapshot ? null === (pU = UU.data) || void 0 === pU ? void 0 : pU.source : void 0
    }

    function bU(UU) {
      var pU;
      return nU.includes(VU(UU)) || UU.type === dU.e.Custom && (null === (pU = UU.data) || void 0 === pU ? void 0 : pU.tag) === dU.o.active
    }

    function CU(UU) {
      var pU;
      const aU = UU.data;
      if (UU.type === dU.e.Custom && "$json_ld" === (null === aU || void 0 === aU ? void 0 : aU.tag)) return;
      const EU = "string" === typeof(null === aU || void 0 === aU ? void 0 : aU.href) ? aU.href.trim() : void 0,
        cU = "string" === typeof(null === aU || void 0 === aU || null === (pU = aU.payload) || void 0 === pU ? void 0 : pU.href) ? aU.payload.href.trim() : void 0;
      return EU || cU || void 0
    }
    class rU {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(UU) {
        this.eventCount++;
        const pU = VU(UU);
        this.timestamps.push(UU.timestamp), this.active.push(bU(UU));
        const aU = CU(UU);
        aU && this.addUrl(aU), pU === vU.MouseInteraction && DU.includes(UU.data.type) && this.clickCount++, pU === vU.Input && this.keypressCount++, AU.includes(pU) && this.mouseActivityCount++;
        const EU = UU.data;
        if (UU.type === dU.e.Plugin && "rrweb/console@1" === (null === EU || void 0 === EU ? void 0 : EU.plugin)) {
          var cU;
          const UU = MU.get(null === (cU = EU.payload) || void 0 === cU ? void 0 : cU.level);
          "warn" === UU ? this.consoleWarnCount++ : "error" === UU ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(UU) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: UU,
          clickCount: this.clickCount,
          keypressCount: this.keypressCount,
          mouseActivityCount: this.mouseActivityCount,
          activeMs: this.activeMs(),
          consoleLogCount: this.consoleLogCount,
          consoleWarnCount: this.consoleWarnCount,
          consoleErrorCount: this.consoleErrorCount,
          firstUrl: this.firstUrl,
          urls: [...this.urls]
        }
      }
      addUrl(UU) {
        const pU = UU.slice(0, hU.k);
        this.firstUrl ??= pU, this.urls.size < hU.i && !this.urls.has(pU) && this.urlsLength + pU.length <= hU.f && (this.urls.add(pU), this.urlsLength += pU.length)
      }
      activeMs() {
        var UU;
        const pU = this.timestamps.map(((UU, pU) => pU)).sort(((UU, pU) => this.timestamps[UU] - this.timestamps[pU]));
        let aU = 0,
          EU = null,
          cU = 0;
        for (const dU of pU) {
          const UU = this.timestamps[dU],
            pU = this.active[dU],
            HU = !EU || pU && !EU.isActive || EU.isActive && cU + 5e3 < UU;
          var XU;
          if (cU = pU ? UU : cU, HU) null !== (XU = EU) && void 0 !== XU && XU.isActive && (aU += Math.max(1, EU.end - EU.start)), EU = {
            start: UU,
            end: UU,
            isActive: pU
          };
          else EU.end = UU
        }
        return null !== (UU = EU) && void 0 !== UU && UU.isActive && (aU += Math.max(1, EU.end - EU.start)), Math.floor(aU)
      }
    }
    const TU = hU.e / 3;
    class fU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = UU, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new rU, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(UU) {
        const pU = UU.events.filter(KU),
          aU = pU.map((pU => JSON.stringify([UU.windowId, pU]) + "\n"));
        if (0 === aU.length) return [];
        const EU = [],
          cU = aU.reduce(((UU, pU) => UU + pU.length), 0);
        !this.isEmpty && this.chars + cU > this.chunkChars && EU.push(this.finish());
        let XU = !1;
        return pU.forEach(((UU, pU) => {
          const cU = aU[pU];
          !this.isEmpty && this.chars + cU.length > this.chunkChars && (EU.push(this.finish()), XU = !1), XU || (this.counter.addMessage(), XU = !0), this.counter.addEvent(UU), this.lines.push(cU), this.chars += cU.length, this.startMs = Math.min(this.startMs, UU.timestamp), this.endMs = Math.max(this.endMs, UU.timestamp), this.holdsSnapshot ||= UU.type === dU.e.FullSnapshot || UU.type === dU.e.Meta
        })), EU.filter((UU => null !== UU))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: UU,
          endMs: pU,
          counter: aU,
          holdsSnapshot: EU,
          chunkIndex: cU,
          tailedChars: XU
        } = this, dU = {
          text: this.lines.join(""),
          startMs: UU,
          endMs: pU,
          counter: aU,
          holdsSnapshot: EU,
          chunkIndex: cU,
          tailedChars: XU
        };
        return this.reset(), dU
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > TU) return null;
        const UU = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, UU
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new rU, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function WU(UU) {
      let {
        text: pU
      } = UU;
      return pU.length <= TU
    }

    function qU(UU) {
      const {
        text: pU,
        startMs: aU,
        endMs: EU,
        counter: cU,
        chunkIndex: XU,
        tailedChars: dU
      } = UU;
      return dU !== pU.length && WU(UU) ? {
        chunkIndex: XU,
        fromChar: dU,
        text: pU.slice(dU),
        startMs: aU,
        endMs: EU,
        summary: cU.finish(0)
      } : null
    }

    function lU(UU) {
      let {
        text: pU
      } = UU;
      return pU.length <= hU.e || (console.warn(`Session replay: dropped a page recording chunk of ${pU.length} characters, over the size limits`), !1)
    }

    function RU(UU, pU) {
      let {
        startMs: aU,
        endMs: EU,
        counter: cU,
        holdsSnapshot: XU
      } = UU, {
        bytes: dU,
        inflatedBytes: HU
      } = pU;
      return dU.byteLength > hU.b || HU > hU.e ? (console.warn(`Session replay: dropped a ${HU}-byte page recording chunk, over the size limits`), null) : {
        bytes: dU,
        startMs: aU,
        endMs: EU,
        summary: cU.finish(HU),
        holdsSnapshot: XU
      }
    }
    var FU = aU(43733);
    class PU {
      constructor(UU, pU, aU, EU, cU) {
        this.uploader = UU, this.timing = pU, this.journal = aU, this.packer = EU, this.exit = cU, this.writer = new fU, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(UU) {
        this.pack(this.writer.add(UU)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const pU = this.journal;
        null === pU || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const UU = this.writer.takeTail();
          null !== UU && pU.domTail(UU)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const UU = this.writer.finish();
        this.pack(null === UU ? [] : [UU])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const UU = this.packing[this.packing.length - 1];
        return void 0 !== UU ? new Promise((pU => {
          const aU = UU.onQueued;
          UU.onQueued = () => {
            null === aU || void 0 === aU || aU(), pU()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(UU) {
        const pU = UU.filter((UU => {
            const pU = lU(UU);
            var aU;
            pU || (null === (aU = this.journal) || void 0 === aU || aU.domTailDropped(UU.chunkIndex));
            return pU
          })),
          aU = this.journalWorks() && pU.every((UU => WU(UU))) && this.packing.every((UU => UU.journalled));
        if (this.timing.packsNow(aU)) {
          for (const UU of pU) this.packing.push({
            text: UU,
            packed: null,
            journalled: this.tailHolds(UU)
          });
          for (const UU of [...this.packing]) this.packHere(UU);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const EU of pU) {
          const UU = null === this.journal ? null : qU(EU);
          null !== UU && this.journal.domTail(UU);
          const pU = {
            text: EU,
            packed: null,
            journalled: this.tailHolds(EU)
          };
          this.packing.push(pU), this.packer.pack(EU.text).then((UU => {
            pU.packed = UU, this.queuePacked()
          }), (() => {
            this.packHere(pU), this.queuePacked()
          }))
        }
      }
      packHere(UU) {
        const pU = this.packing.indexOf(UU);
        if (!(pU < 0)) try {
          UU.packed ??= (0, FU.b)(UU.text.text)
        } catch (cU) {
          var aU, EU;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", cU), this.packing.splice(pU, 1), null === (aU = this.journal) || void 0 === aU || aU.domTailDropped(UU.text.chunkIndex), null === (EU = UU.onQueued) || void 0 === EU || EU.call(UU)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(UU) {
        return this.journalWorks() && WU(UU)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: UU,
            packed: pU,
            onQueued: aU
          } = this.packing.shift();
          this.enqueue(UU.chunkIndex, RU(UU, pU)), null === aU || void 0 === aU || aU()
        }
      }
      enqueue(UU, pU) {
        var aU, EU;
        if (null === pU) return void(null === (EU = this.journal) || void 0 === EU || EU.domTailDropped(UU));
        const {
          startMs: cU,
          endMs: XU,
          summary: dU,
          holdsSnapshot: HU
        } = pU, sU = pU.bytes.buffer, hU = {
          startMs: cU,
          endMs: XU,
          byteLength: sU.byteLength,
          summary: dU
        }, DU = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: sU,
          meta: {
            type: "dom",
            chunk: hU
          },
          dropLast: HU
        };
        if (null !== (aU = this.exit) && void 0 !== aU && aU.takes(sU.byteLength)) return void this.exit.send(DU, UU);
        const vU = this.uploader.enqueue(DU);
        var AU, nU;
        null === vU ? null === (AU = this.journal) || void 0 === AU || AU.domTailDropped(UU) : null === (nU = this.journal) || void 0 === nU || nU.domQueued(vU, sU, hU, UU)
      }
    }
    var IU = aU(43748),
      ZU = aU(43766),
      xU = aU(7013),
      zU = aU(43752),
      BU = aU(10472),
      uU = aU(43758),
      YU = aU(43774),
      NU = aU(43776),
      LU = aU(43782);

    function GU() {
      return (0, uU.e)().manifestUrl
    }
    const SU = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class iU {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = pU, this.sendEnabled = aU, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...SU,
          ...EU
        };
        const cU = Math.round((0, zU.c)());
        this.manifest = {
          recordingId: UU,
          startedAtMs: cU,
          endedAtMs: cU,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(UU, pU, aU) {
        const EU = {
            sequence: UU,
            ...pU,
            startMs: Math.round(pU.startMs),
            endMs: Math.round(pU.endMs),
            ...null === aU ? {} : {
              parts: aU
            }
          },
          cU = this.manifest.videoSegments.findIndex((pU => pU.sequence === UU)); - 1 === cU ? this.manifest.videoSegments.push(EU) : this.manifest.videoSegments[cU] = EU, this.sendSoon()
      }
      setStill(UU, pU) {
        var aU, EU;
        UU > (null !== (aU = null === (EU = this.manifest.still) || void 0 === EU ? void 0 : EU.atMs) && void 0 !== aU ? aU : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(UU),
          sequence: pU
        }, this.sendSoon())
      }
      addTelemetrySegment(UU, pU, aU) {
        this.manifest.telemetrySegments.push({
          sequence: UU,
          startMs: Math.round(pU),
          endMs: Math.round(aU)
        }), this.sendSoon()
      }
      addDomSegment(UU) {
        this.pendingDom.add(UU), this.sendSoon(2e3)
      }
      addCreatorGrant(UU, pU) {
        this.creatorGrants.set(UU, pU)
      }
      gameJoined(UU) {
        this.gameLeft(), this.manifest.games.push({
          ...UU,
          joinedAtMs: Math.round((0, zU.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(UU) {
        const pU = this.manifest.games.at(-1);
        return !(!pU || (null === UU ? null !== pU.leftAtMs : pU.gameNameWithVariation !== UU)) && (pU.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(UU) {
        const pU = this.manifest.games.at(-1);
        pU && null === pU.leftAtMs && (pU[UU] = !0)
      }
      updateCurrentStay(UU) {
        var pU, aU, EU;
        const cU = this.manifest.games.at(-1);
        if (!cU || null !== cU.leftAtMs) return !1;
        const XU = (0, BU.h)(cU.furthestStep, UU.furthestStep),
          dU = Math.max(null !== (pU = cU.unboundKeyPresses) && void 0 !== pU ? pU : 0, null !== (aU = UU.unboundKeyPresses) && void 0 !== aU ? aU : 0);
        return (XU !== cU.furthestStep || dU !== (null !== (EU = cU.unboundKeyPresses) && void 0 !== EU ? EU : 0)) && (void 0 !== XU && (cU.furthestStep = XU), dU > 0 && (cU.unboundKeyPresses = dU), !0)
      }
      gameLeft() {
        const UU = this.manifest.games.at(-1);
        UU && null === UU.leftAtMs && (UU.leftAtMs = Math.round((0, zU.c)()))
      }
      sendSoon() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(UU, (() => []))
      }
      sendShortly(UU) {
        this.schedule(1e3, UU)
      }
      send() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var pU;
        if (this.sending) return void(this.queuedSend = jU(null !== (pU = this.queuedSend) && void 0 !== pU ? pU : [], UU));
        const aU = this.prepareSend(UU);
        null !== aU && (this.sending = !0, this.postInTurn(aU).then((UU => {
          this.sending = !1, this.retries = "retryLater" === UU ? this.retries + 1 : 0;
          const pU = this.queuedSend;
          null !== pU ? (this.queuedSend = null, this.send(pU)) : "retryLater" === UU && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: aU
          }
          of null !== (pU = this.prepareSend(UU)) && void 0 !== pU ? pU : []) {
          var pU;
          YU.e.sendBeacon(GU(), JSON.stringify(aU)) || (0, NU.e)(GU(), aU)
        }
      }
      async postInTurn(UU) {
        for (const {
            request: pU,
            items: aU
          }
          of UU) {
          const UU = await (0, NU.e)(GU(), pU);
          if ("retryLater" === UU) return UU;
          for (const pU of aU) pU.ack("uploaded" === UU);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(UU, pU) {
        const aU = Date.now() + UU;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= aU) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const EU = setTimeout((() => {
          this.send(pU())
        }), UU);
        this.sendTimer = {
          timer: EU,
          dueMs: aU
        }
      }
      prepareSend(UU) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, zU.c)());
        const pU = this.pendingItems(UU);
        return this.options.onSend({
          ...this.manifest,
          games: pU.flatMap((UU => "games" === UU.list ? [UU.value] : []))
        }), (0, LU.b)(this.requestBase(this.manifest.endedAtMs), pU)
      }
      requestBase(UU) {
        const {
          recordingId: pU,
          startedAtMs: aU,
          still: EU
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: pU,
            startedAtMs: aU,
            endedAtMs: UU,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === EU ? {} : {
              still: EU
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(UU) {
        const pU = [];
        for (const EU of this.creatorGrants.values()) this.ackedGrants.has(EU) || pU.push({
          list: "creatorGrants",
          value: EU,
          ack: () => {
            this.ackedGrants.add(EU)
          }
        });
        for (const EU of this.manifest.games) {
          const UU = JSON.stringify(EU);
          this.ackedGames.get(EU) !== UU && pU.push({
            list: "games",
            value: {
              ...EU
            },
            ack: () => {
              this.ackedGames.set(EU, UU)
            }
          })
        }
        for (const EU of this.manifest.videoSegments) this.ackedVideo.get(EU.sequence) !== EU && pU.push({
          list: "videoSegments",
          value: EU,
          ack: UU => {
            this.ackedVideo.set(EU.sequence, EU), UU && this.options.onListed({
              list: "videoSegments",
              value: EU
            })
          }
        });
        const aU = new Set;
        for (const EU of this.manifest.telemetrySegments) aU.add(EU.sequence), this.ackedTelemetry.has(EU) || pU.push({
          list: "telemetrySegments",
          value: EU,
          ack: UU => {
            this.ackedTelemetry.add(EU), UU && this.options.onListed({
              list: "telemetrySegments",
              value: EU
            })
          }
        });
        for (const EU of this.pendingDom) pU.push({
          list: "domSegments",
          value: EU,
          ack: UU => {
            this.pendingDom.delete(EU), UU && this.options.onListed({
              list: "domSegments",
              value: EU
            })
          }
        });
        for (const EU of jU([], UU)) aU.has(EU.sequence) || pU.push({
          list: "telemetrySegments",
          value: EU,
          ack: () => {}
        });
        return pU
      }
    }

    function jU(UU, pU) {
      const aU = [...UU];
      for (const EU of pU) aU.some((UU => UU.sequence === EU.sequence)) || aU.push({
        sequence: EU.sequence,
        startMs: Math.round(EU.startMs),
        endMs: Math.round(EU.endMs)
      });
      return aU
    }
    class eU {
      constructor(UU, pU, aU, EU) {
        this.manifest = UU, this.uploader = pU, this.journal = aU, this.leaving = EU
      }
      takes(UU) {
        return this.leaving() && UU <= ZU.e
      }
      send(UU, pU) {
        var aU;
        const EU = this.uploader.takeSequence("dom"),
          {
            chunk: cU
          } = UU.meta;
        null === (aU = this.journal) || void 0 === aU || aU.domQueued(EU, UU.bytes, cU, pU);
        const XU = this.manifest.requestBase(Math.max(Math.round((0, zU.c)()), cU.endMs)),
          dU = {
            ...XU,
            manifest: {
              ...XU.manifest,
              domSegments: [{
                sequence: EU,
                ...cU
              }]
            },
            domChunks: [(0, xU.i)(new Uint8Array(UU.bytes))]
          };
        (0, NU.e)(GU(), dU).then((pU => {
          var aU;
          "uploaded" === pU ? null === (aU = this.journal) || void 0 === aU || aU.domSettled(EU) : this.uploader.enqueue({
            ...UU,
            sequence: EU
          })
        }))
      }
    }

    function QU() {
      const UU = {
        stoppedReason: null,
        videoUnavailableReason: null,
        uploadBacklogBytes: 0,
        uploadedBytesByKind: {},
        droppedSegments: 0,
        workerStats: [],
        qualityChanges: [],
        captureFrameCost: null,
        joiner: null
      };
      return window.sessionReplayDebug = UU, UU
    }
    var tU = aU(6627),
      JU = aU(106),
      yU = aU(116),
      kU = aU(43),
      oU = aU(8080);
    const gU = {
      logStats: !1
    };

    function mU(UU) {
      const pU = kU.g.getItem(UU);
      return "number" === typeof pU && Number.isFinite(pU) ? pU : null
    }

    function wU(UU, pU, aU, EU) {
      const cU = kU.g.getItem(UU);
      return cU === pU ? [(0, JU.getOperatingSystem)()] : cU === aU ? [] : EU
    }

    function OU(UU) {
      const pU = kU.g.getItem("replayGrab");
      return "stream" === pU ? [(0, tU.b)()] : "videoFrame" === pU || "bitmap" === pU ? [] : UU
    }

    function Up(UU) {
      var pU, aU, EU, cU;
      const dU = XU[UU],
        HU = mU("replayLowMemoryFps");
      return {
        ...dU,
        maxFps: null !== (pU = mU("replayMaxFps")) && void 0 !== pU ? pU : dU.maxFps,
        maxMacroblocks: null !== (aU = mU("replayMaxMacroblocks")) && void 0 !== aU ? aU : dU.maxMacroblocks,
        captureBudgetMsPerSecond: null !== (EU = mU("replayCaptureBudgetMs")) && void 0 !== EU ? EU : dU.captureBudgetMsPerSecond,
        captureFrameCostFloorMs: null !== (cU = mU("replayCaptureCostFloorMs")) && void 0 !== cU ? cU : dU.captureFrameCostFloorMs,
        softwareEncoderPlatforms: wU("replayEncoder", "software", "hardware", dU.softwareEncoderPlatforms),
        videoFrameGrabPlatforms: wU("replayGrab", "videoFrame", "bitmap", dU.videoFrameGrabPlatforms),
        streamGrabEngines: OU(dU.streamGrabEngines),
        lowMemoryVideo: null === HU ? dU.lowMemoryVideo : {
          ...dU.lowMemoryVideo,
          maxFps: HU
        }
      }
    }

    function pp() {
      var UU;
      const pU = null !== (UU = (0, oU.d)() ? yU.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== UU ? UU : kU.g.getItem("replayPostHogHost");
      return "string" === typeof pU && pU.length > 0 ? {
        apiHost: pU,
        projectApiKey: "dry-run"
      } : null
    }
    var ap = aU(40301),
      Ep = aU(1572),
      cp = aU(43784),
      Xp = aU(43787);

    function dp(UU) {
      return `replayJoiner/${UU}`
    }
    class Hp {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YU.e;
        this.baseUrl = UU, this.keepalive = pU
      }
      postPart(UU, pU) {
        const aU = (0, cp.e)(UU, pU),
          EU = ap.p + (0, ap.u)(aU.size);
        return this.post(ap.g, aU, aU.size, EU, UU.sequence)
      }
      finish(UU) {
        const pU = JSON.stringify(UU);
        return this.post(ap.c, pU, (0, YU.h)(pU), 2 * ap.p, UU.sequence)
      }
      release(UU) {
        return !this.keepalive.isInFlight(dp(UU.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${ap.m}`, JSON.stringify(UU))
      }
      async post(UU, pU, aU, EU, cU) {
        const XU = `${this.baseUrl}${UU}`,
          dU = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: pU,
            signal: (0, Ep.A)(EU)
          },
          HU = aU <= YU.d ? await this.keepalive.fetch(XU, dU, aU, dp(cU)) : await fetch(XU, dU);
        if (!HU.ok) throw new Xp.d(`Part joiner ${UU} failed with ${HU.status}`, HU.status);
        return await HU.json()
      }
    }

    function sp(UU) {
      return {
        releaseUrl: `${UU.url}${ap.m}`,
        token: UU.token,
        relay: {
          url: `${UU.url}${ap.j}`,
          maxBytes: ap.f
        }
      }
    }
    var hp = aU(8092);

    function Dp(UU) {
      return {
        ...UU,
        videoSegments: [],
        telemetrySegments: [],
        games: UU.games.map((UU => ({
          ...UU
        })))
      }
    }
    class vp {
      constructor(UU, pU, aU, EU) {
        var cU;
        this.journal = UU, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: pU.recordingId,
          uploadToken: pU.uploadToken,
          expiresAtMs: pU.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Dp(aU),
          endpoints: EU,
          lateUploadUntilMs: pU.expiresAtMs + ZU.f,
          ...void 0 === pU.partJoiner ? {} : {
            partJoiner: sp(pU.partJoiner)
          }
        }, null === (cU = navigator.locks) || void 0 === cU || cU.request((0, hp.s)(pU.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(UU) {
        this.record.manifest = Dp(UU), this.putRecording()
      }
      videoQueued(UU, pU) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, pU + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), UU, pU)
      }
      videoPartLanded(UU, pU, aU) {
        this.landedVideo.set(UU, {
          segmentId: UU,
          ...pU
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: UU,
          ...pU
        }, aU)
      }
      telemetryQueued(UU, pU, aU, EU) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: UU,
          startMs: aU,
          endMs: EU,
          bytes: pU
        })
      }
      videoUploaded(UU) {
        this.journal.removeVideoChunks(this.record.recordingId, UU)
      }
      videoSettled(UU) {
        this.landedVideo.delete(UU), this.journal.removeVideo(this.record.recordingId, UU)
      }
      telemetryLanded(UU, pU, aU, EU) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: UU,
          startMs: aU,
          endMs: EU,
          bytes: pU,
          landed: !0
        })
      }
      telemetrySettled(UU) {
        this.journal.removeTelemetry(this.record.recordingId, UU)
      }
      domQueued(UU, pU, aU, EU) {
        var cU;
        this.record.nextDomSequence = Math.max(null !== (cU = this.record.nextDomSequence) && void 0 !== cU ? cU : 0, UU + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: UU,
          chunk: aU,
          bytes: pU
        }, EU)
      }
      domTail(UU) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...UU
        })
      }
      domTailDropped(UU) {
        this.journal.removeDomTail(this.record.recordingId, UU)
      }
      domLanded(UU, pU) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: UU,
          chunk: pU,
          bytes: null
        })
      }
      domSettled(UU) {
        this.journal.removeDom(this.record.recordingId, UU)
      }
      timelineQueued(UU) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: UU.uuid,
          event: UU
        })
      }
      timelineSettled(UU) {
        this.journal.removeTimeline(this.record.recordingId, UU)
      }
      setMarker() {
        kU.g.setItem(hp.l, !0)
      }
      putRecording() {
        this.setMarker(), this.journal.putRecording(this.snapshot())
      }
      snapshot() {
        return {
          ...this.record,
          videoProgress: [...this.landedVideo.values()]
        }
      }
    }
    class Ap {
      constructor(UU) {
        this.deps = UU, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(UU) {
        document.addEventListener("visibilitychange", (() => {
          const UU = document.hidden;
          this.deps.writeEvent(UU ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: UU
          }), UU ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: UU
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: UU
        }), window.addEventListener("pagehide", (UU => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), UU.persisted || this.deps.releaseJoined()
        }), {
          signal: UU
        })
      }
      flushTelemetryOnExit() {
        const UU = performance.now();
        UU - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = UU)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((UU => {
          let {
            sequence: pU,
            meta: aU
          } = UU;
          return "telemetry" === aU.type ? [{
            sequence: pU,
            startMs: aU.startMs,
            endMs: aU.endMs
          }] : []
        }))
      }
    }
    var np = aU(42508),
      Mp = aU.n(np);

    function Kp() {
      return Mp()('/*! For license information please see sessionReplayVideo.worker.35f8838a.worker.js.LICENSE.txt */\n(()=>{var UU={10:()=>{}},pU={};function aU(EU){var cU=pU[EU];if(void 0!==cU)return cU.exports;var XU=pU[EU]={exports:{}};return UU[EU](XU,XU.exports,aU),XU.exports}(()=>{var UU,pU=Object.getPrototypeOf?UU=>Object.getPrototypeOf(UU):UU=>UU.__proto__;aU.t=function(EU,cU){if(1&cU&&(EU=this(EU)),8&cU)return EU;if("object"===typeof EU&&EU){if(4&cU&&EU.__esModule)return EU;if(16&cU&&"function"===typeof EU.then)return EU}var XU=Object.create(null);aU.r(XU);var dU={};UU=UU||[null,pU({}),pU([]),pU(pU)];for(var HU=2&cU&&EU;"object"==typeof HU&&!~UU.indexOf(HU);HU=pU(HU))Object.getOwnPropertyNames(HU).forEach((UU=>dU[UU]=()=>EU[UU]));return dU.default=()=>EU,aU.d(XU,dU),XU}})(),aU.d=(UU,pU)=>{for(var EU in pU)aU.o(pU,EU)&&!aU.o(UU,EU)&&Object.defineProperty(UU,EU,{enumerable:!0,get:pU[EU]})},aU.o=(UU,pU)=>Object.prototype.hasOwnProperty.call(UU,pU),aU.r=UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(UU,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(UU,"__esModule",{value:!0})};let EU=Date.now()-performance.now();function cU(){const UU=performance.now(),pU=Date.now();return Math.abs(pU-(UU+EU))>20&&(EU=pU-UU),UU+EU}class XU{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(UU){const pU=cU()-UU;(pU<this.offsetMs||pU-this.offsetMs>1e3)&&(this.offsetMs=pU)}recordingMs(UU){return UU/1e3+this.offsetMs}}const dU=[66,88,70,80];function HU(UU){return 8+UU}function sU(UU){return UU.reduce(((UU,pU)=>UU+HU(pU.bytes.byteLength)),9)}function hU(UU){const pU=new Uint8Array(sU(UU)),aU=new DataView(pU.buffer);pU.set(dU,0),aU.setUint8(4,1),aU.setUint32(5,UU.length,!0);let EU=9,cU=9+8*UU.length;for(const XU of UU)aU.setUint32(EU,Math.max(0,Math.round(XU.offsetMs)),!0),aU.setUint32(EU+4,XU.bytes.byteLength,!0),pU.set(new Uint8Array(XU.bytes),cU),EU+=8,cU+=XU.bytes.byteLength;return pU.buffer}const DU=[...[.7,.6,.5,.42,.35].map((UU=>({width:640,quality:UU}))),{width:480,quality:.35},{width:360,quality:.35}],vU=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function AU(){return new nU(DU,28e3)}class nU{constructor(UU,pU){this.steps=UU,this.targetBytes=pU,this.index=0}get step(){return this.steps[this.index]}record(UU){UU>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):UU<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class MU{constructor(UU){this.post=UU,this.full=AU(),this.small=new nU(vU,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(UU,pU){if(this.due(UU.timestamp))try{this.start(KU(UU,UU.displayWidth,UU.displayHeight,this.full.step.width),null,pU)}catch(aU){this.fail(aU)}}offerEncoded(UU,pU,aU,EU){if(this.due(aU))try{this.start(UU,pU.slice(0),EU)}catch(cU){this.fail(cU)}}due(UU){return!(this.failed||this.encoding||UU-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=UU,!0)}start(UU,pU,aU){const EU=KU(UU,UU.width,UU.height,this.small.step.width);this.encoding=!0,this.encode(UU,pU,EU,aU).finally((()=>{this.encoding=!1}))}async encode(UU,pU,aU,EU){try{const[cU,XU]=await Promise.all([null!==pU&&void 0!==pU?pU:this.encodeFull(UU),aU.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(XU.size);const dU=XU.size<=8192?await XU.arrayBuffer():null;this.post({type:"still",bytes:cU,small:dU,atMs:EU},null===dU?[cU]:[cU,dU])}catch(cU){this.fail(cU)}}async encodeFull(UU){const pU=await UU.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(pU.size),pU.arrayBuffer()}fail(UU){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",UU)}}function KU(UU,pU,aU,EU){const cU=Math.min(EU,pU),XU=Math.max(1,Math.round(aU*cU/pU)),dU=new OffscreenCanvas(cU,XU),HU=dU.getContext("2d");if(null===HU)throw new Error("no 2D context");return HU.drawImage(UU,0,0,cU,XU),dU}function VU(UU){const pU=KU(UU,UU.width,UU.height,16),aU=pU.getContext("2d");if(null===aU)return!1;const{data:EU}=aU.getImageData(0,0,pU.width,pU.height);for(let cU=0;cU<EU.length;cU+=4)if(0!==EU[cU]||0!==EU[cU+1]||0!==EU[cU+2])return!1;return!0}class bU{constructor(UU,pU){this.plan=UU,this.post=pU,this.ladder=AU(),this.clock=new XU,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new MU(pU)}handleFrame(UU,pU,aU){if(this.clock.noteArrival(pU/1e3),this.stopped||this.encoding||this.hidden)return void UU.close();const EU=this.clock.recordingMs(pU),cU=this.pack,XU=null===cU||this.endsPack(cU,EU)?this.ladder.step.width:cU.maxWidth;let dU;try{if(dU=KU(UU,UU.width,UU.height,XU),VU(dU))return void(null!==cU&&this.endsPack(cU,EU)&&this.flush())}catch(HU){return void this.fail(HU)}finally{UU.close()}this.encoding=!0,this.encode(dU,{atMs:EU,timestampUs:pU,maxWidth:XU,generation:this.generation},aU).finally((()=>{this.encoding=!1}))}setHidden(UU){this.hidden=UU,UU&&this.flush()}flush(){this.generation++;const UU=this.pack;if(this.pack=null,null===UU||0===UU.frames.length)return;const pU=this.nextJournalId++,aU=hU(UU.frames);this.post({type:"videoSegmentOpened",journalId:pU}),this.post({type:"videoPart",journalId:pU,index:0,bytes:aU,meta:{startMs:UU.startMs,endMs:UU.lastMs+UU.frameMs,width:UU.width,height:UU.height,codec:"jpeg"},completeUntilUs:UU.lastUs,completeUntilIndex:null},[aU]),this.post({type:"videoSegmentClosed",journalId:pU,parts:1})}endsPack(UU,pU){return pU-UU.startMs>=this.plan.segmentDurationMs||UU.frames.length>=this.plan.maxFrames}async encode(UU,pU,aU){try{const EU=await UU.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});pU.maxWidth===this.ladder.step.width&&this.ladder.record(EU.size);const cU=await EU.arrayBuffer();if(this.stopped)return;null===aU||this.hidden||pU.generation!==this.generation?null===aU&&null!==this.pack&&this.endsPack(this.pack,pU.atMs)&&this.flush():this.add(cU,pU,aU,UU),this.still.offerEncoded(UU,cU,pU.timestampUs,pU.atMs)}catch(EU){this.fail(EU)}}add(UU,pU,aU,EU){var cU;let{atMs:XU,timestampUs:dU,maxWidth:sU}=pU;const hU=HU(UU.byteLength),DU=this.pack;if(null!==DU&&(DU.width!==EU.width||DU.height!==EU.height||this.endsPack(DU,XU)||DU.bytes+hU>this.plan.maxBytes)&&this.flush(),9+hU>this.plan.maxBytes)return;const vU=null!==(cU=this.pack)&&void 0!==cU?cU:{startMs:XU,lastMs:XU,lastUs:dU,frameMs:0,maxWidth:sU,width:EU.width,height:EU.height,bytes:9,frames:[]};vU.frames.push({offsetMs:XU-vU.startMs,bytes:UU}),vU.bytes+=hU,vU.lastMs=XU,vU.lastUs=dU,vU.frameMs=1e3/aU,this.pack=vU}fail(UU){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${UU instanceof Error?UU.message:String(UU)}`}))}}const CU="bloxdSessionReplayTails";const rU=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function TU(UU){return new Promise(((pU,aU)=>{UU.onsuccess=()=>{pU(UU.result)},UU.onerror=()=>{aU(UU.error)}}))}function fU(UU){return new Promise(((pU,aU)=>{UU.oncomplete=()=>{pU()},UU.onerror=()=>{aU(UU.error)},UU.onabort=()=>{var pU;aU(null!==(pU=UU.error)&&void 0!==pU?pU:new Error("IndexedDB transaction aborted"))}}))}function WU(UU){return IDBKeyRange.bound([UU],[UU,[]])}function qU(UU,pU){return IDBKeyRange.bound([UU,pU],[UU,pU,[]])}class lU{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(UU){this.write(["recordings"],(pU=>{pU.objectStore("recordings").put(UU)}))}putVideoSequence(UU,pU,aU){this.write(["recordings","videoSequences"],(EU=>{EU.objectStore("recordings").put(UU),EU.objectStore("videoSequences").put({recordingId:UU.recordingId,segmentId:pU,sequence:aU})}))}appendVideo(UU,pU){this.write(["videoHeaders","videoChunks"],(aU=>{aU.objectStore("videoHeaders").put(UU);const EU=aU.objectStore("videoChunks");for(const UU of pU)EU.put(UU)}))}putVideoProgress(UU,pU){this.write(["videoProgress","videoChunks"],(aU=>{if(aU.objectStore("videoProgress").put(UU),pU>0){const{recordingId:EU,segmentId:cU}=UU;aU.objectStore("videoChunks").delete(IDBKeyRange.bound([EU,cU,0],[EU,cU,pU],!1,!0))}}))}removeVideoChunks(UU,pU){this.write(["videoChunks"],(aU=>{aU.objectStore("videoChunks").delete(qU(UU,pU))}))}removeVideo(UU,pU){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(aU=>{aU.objectStore("videoHeaders").delete([UU,pU]),aU.objectStore("videoChunks").delete(qU(UU,pU)),aU.objectStore("videoSequences").delete([UU,pU]),aU.objectStore("videoProgress").delete([UU,pU])}))}putTelemetry(UU){this.write(["telemetry"],(pU=>{pU.objectStore("telemetry").put(UU)}))}removeTelemetry(UU,pU){this.write(["telemetry"],(aU=>{aU.objectStore("telemetry").delete([UU,pU])}))}putDom(UU){this.write(["dom"],(pU=>{pU.objectStore("dom").put(UU)}))}queueDom(UU,pU,aU){this.write(["recordings","dom","domTail"],(EU=>{EU.objectStore("recordings").put(UU),EU.objectStore("dom").put(pU),EU.objectStore("domTail").delete(qU(pU.recordingId,aU))}),(EU=>{console.warn(`Session replay couldn\'t journal page recording chunk ${pU.sequence}; a closing tab may lose it.`,EU),this.write(["recordings","domTail"],(EU=>{EU.objectStore("recordings").put(UU),EU.objectStore("domTail").delete(qU(pU.recordingId,aU))}))}))}putDomTail(UU){this.tailRecordings.add(UU.recordingId),this.write(["domTail"],(pU=>{pU.objectStore("domTail").put(UU)}))}removeDomTail(UU,pU){this.write(["domTail"],(aU=>{aU.objectStore("domTail").delete(qU(UU,pU))}))}removeDom(UU,pU){this.write(["dom"],(aU=>{aU.objectStore("dom").delete([UU,pU])}))}putTimeline(UU){this.write(["timeline"],(pU=>{pU.objectStore("timeline").put(UU)}))}removeTimeline(UU,pU){0!==pU.length&&this.write(["timeline"],(aU=>{const EU=aU.objectStore("timeline");for(const cU of pU)EU.delete([UU,cU])}))}async listRecordings(){const UU=await this.open();return await TU(UU.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(UU){const pU=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),aU=WU(UU.recordingId),EU=UU=>TU(pU.objectStore(UU).getAll(aU)),[cU,XU,dU,HU,sU,hU,DU,vU]=await Promise.all([EU("videoHeaders"),EU("videoChunks"),EU("videoSequences"),EU("videoProgress"),EU("telemetry"),EU("dom"),EU("domTail"),EU("timeline")]);return{recording:UU,telemetry:sU,dom:hU,domTails:DU,timeline:vU,video:cU.map((UU=>{var pU,aU,EU;return{header:UU,sequence:null!==(pU=null===(aU=dU.find((pU=>pU.segmentId===UU.segmentId)))||void 0===aU?void 0:aU.sequence)&&void 0!==pU?pU:null,progress:null!==(EU=HU.find((pU=>pU.segmentId===UU.segmentId)))&&void 0!==EU?EU:null,chunks:XU.filter((pU=>pU.segmentId===UU.segmentId))}}))}}async deleteRecording(UU){const pU=(await this.open()).transaction([...rU],"readwrite");pU.objectStore("recordings").delete(UU);for(const aU of rU.slice(1))pU.objectStore(aU).delete(WU(UU));await fU(pU)}async forgetSent(UU,pU){const aU=(await this.open()).transaction([...rU],"readwrite"),{recordingId:EU}=UU;aU.objectStore("recordings").put(UU);for(const cU of pU.videoSegmentIds)aU.objectStore("videoHeaders").delete([EU,cU]),aU.objectStore("videoChunks").delete(qU(EU,cU)),aU.objectStore("videoSequences").delete([EU,cU]),aU.objectStore("videoProgress").delete([EU,cU]);for(const cU of pU.telemetrySequences)aU.objectStore("telemetry").delete([EU,cU]);for(const cU of pU.domSequences)aU.objectStore("dom").delete([EU,cU]);for(const cU of pU.domTailChunks)aU.objectStore("domTail").delete(qU(EU,cU));for(const cU of pU.timelineUuids)aU.objectStore("timeline").delete([EU,cU]);await fU(aU)}write(UU,pU){let aU=arguments.length>2&&void 0!==arguments[2]?arguments[2]:UU=>{this.fail(UU)};if(this.failed)return;const EU=EU=>{try{var cU;const XU=EU.transaction(UU,"readwrite");pU(XU),null===(cU=XU.commit)||void 0===cU||cU.call(XU),fU(XU).catch(aU)}catch(XU){aU(XU)}};null===this.db?this.open().then(EU,(UU=>{this.fail(UU)})):EU(this.db)}fail(UU){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",UU),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const UU=UU=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",UU)};try{const pU=this.db.transaction(["domTail"],"readwrite");for(const UU of this.tailRecordings)pU.objectStore("domTail").delete(WU(UU));fU(pU).catch(UU)}catch(pU){UU(pU)}}open(){return this.opening??=new Promise(((UU,pU)=>{const aU=indexedDB.open(CU,5);aU.onupgradeneeded=UU=>{const pU=aU.result;UU.oldVersion<1&&(pU.createObjectStore("recordings",{keyPath:"recordingId"}),pU.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),pU.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),pU.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),pU.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),UU.oldVersion<2&&pU.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),UU.oldVersion<3&&pU.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),UU.oldVersion<4&&pU.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),pU.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let EU=!1;aU.onblocked=()=>{EU=!0,pU(new Error("An older tab holds the upload journal at an earlier version"))},aU.onsuccess=()=>{EU?aU.result.close():(this.db=aU.result,this.db.onversionchange=()=>{var UU;this.dropTails(),null===(UU=this.db)||void 0===UU||UU.close(),this.db=null,this.opening=null},UU(aU.result))},aU.onerror=()=>{pU(aU.error)}})),this.opening}}const RU=.56,FU=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:RU},{fpsScale:.5,areaScale:RU},{fpsScale:1/3,areaScale:RU},{fpsScale:1/6,areaScale:RU},{fpsScale:0,areaScale:RU}];function PU(UU,pU){const{maxFps:aU,maxMacroblocks:EU}=UU;return{maxFps:Math.max(Math.min(2,aU),Math.round(aU*pU.fpsScale)),maxMacroblocks:Math.max(Math.min(510,EU),Math.floor(EU*pU.areaScale))}}function IU(UU){const pU=FU.map((pU=>PU(UU,pU)));let aU=pU.length-1;for(;aU>0&&pU[aU].maxFps===pU[aU-1].maxFps&&pU[aU].maxMacroblocks===pU[aU-1].maxMacroblocks;)aU--;return aU}class ZU{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:FU.length-1;this.lowestLevel=UU,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return FU[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(UU){this.firstSampleMs??=UU.nowMs;const pU=null!==UU.pingMs&&UU.pingMs>300,aU=UU.nowMs-this.firstSampleMs>=3e4;aU&&(null!==UU.gameFps&&UU.gameFps<24||pU)?this.gameStrugglingSinceMs??=UU.nowMs:this.gameStrugglingSinceMs=null,aU&&UU.encoderBackpressureDrops>0?this.backpressureSinceMs??=UU.nowMs:this.backpressureSinceMs=null;const EU=null!==this.backpressureSinceMs&&UU.nowMs-this.backpressureSinceMs>=3e3,cU=EU||null!==this.gameStrugglingSinceMs&&UU.nowMs-this.gameStrugglingSinceMs>=1e4,XU=this.steppedDownForGameFps?45:24,dU=0===UU.encoderBackpressureDrops&&!pU&&(null===UU.gameFps||UU.gameFps>=XU);return cU?(this.healthySinceMs=null,this.level<this.lowestLevel&&UU.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=UU.nowMs,this.lastChangeReason=EU?"encoderBackpressure":pU?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):dU&&0!==this.level?(this.healthySinceMs??=UU.nowMs,UU.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=UU.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function xU(UU,pU){return UU.width===pU.width&&UU.height===pU.height}function zU(UU){return Math.max(2,2*Math.floor(UU/2))}function BU(UU){return Math.ceil(UU.width/16)*Math.ceil(UU.height/16)}function uU(UU,pU,aU){const EU=pU.width*pU.height<UU.width*UU.height?pU:UU;let cU=zU(Math.max(EU.width,64)),XU=zU(Math.max(EU.height,64));if(BU({width:cU,height:XU})>aU){const UU=cU,pU=XU;for(cU=zU(cU*Math.sqrt(16*aU*16/(cU*XU))),XU=zU(cU*pU/UU);BU({width:cU,height:XU})>aU;)cU-=2,XU=zU(cU*pU/UU)}return{width:cU,height:XU}}function YU(UU,pU,aU){const EU=UU.bitrate*BU(pU)/UU.maxMacroblocks;return aU*Math.min(UU.bitrate,Math.max(UU.minBitrate,EU/aU))}class NU{constructor(UU){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/UU}setMaxFps(UU){const pU=1e3/UU;this.nextDueMs+=pU-this.intervalMs,this.intervalMs=pU}shouldKeep(UU){return!(UU<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=UU-this.nextDueMs>this.intervalMs?UU+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const LU=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],GU=["variable","constant"],SU=["realtime","quality"],iU=["quality","realtime"];function jU(UU){const pU={width:UU.width,height:UU.height,bitrate:UU.bitrate,framerate:UU.maxFps},aU=[],EU=[UU.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],cU=UU.preferQualityLatency?iU:SU;for(const XU of EU)for(const UU of LU)for(const EU of GU)for(const dU of cU)aU.push({config:{...pU,codec:UU,hardwareAcceleration:XU,bitrateMode:EU,latencyMode:dU,avc:{format:"avc"}},containerCodec:"avc"});return aU.push({config:{...pU,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),aU}function eU(UU,pU,aU){var EU;let cU=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const XU=null===(EU=UU[pU])||void 0===EU?void 0:EU.config.hardwareAcceleration;if(!("prefer-hardware"===XU&&aU||"no-preference"!==XU&&cU))return pU+1;for(let dU=pU+1;dU<UU.length;dU++)if(UU[dU].config.hardwareAcceleration!==XU)return dU;return UU.length}class QU{constructor(){this.canvas=null,this.context=null}scale(UU,pU){if(UU.displayWidth===pU.width&&UU.displayHeight===pU.height)return UU;return this.contextFor(pU).drawImage(UU,0,0,pU.width,pU.height),new VideoFrame(this.canvas,{timestamp:UU.timestamp,alpha:"discard"})}contextFor(UU){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(UU.width,UU.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===UU.width&&this.canvas.height===UU.height||(this.canvas.width=UU.width,this.canvas.height=UU.height),this.context}}async function tU(UU,pU){let aU;const EU=new Promise((UU=>{aU=setTimeout((()=>{UU(!1)}),pU)}));try{return await Promise.race([UU.then((()=>!0)),EU])}finally{clearTimeout(aU)}}function JU(UU){if(!UU)throw new Error("Assertion failed.")}const yU=Math.PI/180,kU=(Math.PI,[1,0,0,0,1,0,0,0,1]),oU=(UU,pU,aU)=>{const[EU,cU,,XU,dU]=UU,HU=Math.abs(EU)*pU+Math.abs(XU)*aU,sU=Math.abs(cU)*pU+Math.abs(dU)*aU;return wU(wU(mU(-pU/2,-aU/2),UU),mU(HU/2,sU/2))},gU=UU=>{const pU=UU*yU,aU=Math.round(Math.cos(pU)),EU=Math.round(Math.sin(pU));return[aU,EU,0,-EU,aU,0,0,0,1]},mU=(UU,pU)=>[1,0,0,0,1,0,UU,pU,1],wU=(UU,pU)=>{const aU=new Array(9);for(let EU=0;EU<3;EU++)for(let cU=0;cU<3;cU++)aU[3*EU+cU]=UU[3*EU]*pU[cU]+UU[3*EU+1]*pU[3+cU]+UU[3*EU+2]*pU[6+cU];return aU},OU=UU=>UU&&UU[UU.length-1],Up=UU=>UU>=0&&UU<2**32,pp=UU=>{let pU=0;for(;0===UU.readBits(1)&&pU<32;)pU++;if(pU>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<pU)-1+UU.readBits(pU)},ap=UU=>{const pU=pp(UU);return 0===(1&pU)?-(pU>>1):pU+1>>1},Ep=UU=>UU.constructor===Uint8Array?UU:ArrayBuffer.isView(UU)?new Uint8Array(UU.buffer,UU.byteOffset,UU.byteLength):new Uint8Array(UU),cp=UU=>UU.constructor===DataView?UU:ArrayBuffer.isView(UU)?new DataView(UU.buffer,UU.byteOffset,UU.byteLength):new DataView(UU),Xp="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const pU=new Uint8Array(3*UU.length);let aU=0;for(let EU=0;EU<UU.length;EU++){let cU=UU.charCodeAt(EU);if(cU<128)pU[aU++]=cU;else if(cU<2048)pU[aU++]=192|cU>>6,pU[aU++]=128|63&cU;else if(cU<55296||cU>57343)pU[aU++]=224|cU>>12,pU[aU++]=128|cU>>6&63,pU[aU++]=128|63&cU;else{const XU=EU+1<UU.length?UU.charCodeAt(EU+1):0;cU<56320&&XU>=56320&&XU<=57343?(cU=65536+(cU-55296<<10)+(XU-56320),EU++,pU[aU++]=240|cU>>18,pU[aU++]=128|cU>>12&63,pU[aU++]=128|cU>>6&63,pU[aU++]=128|63&cU):(pU[aU++]=239,pU[aU++]=191,pU[aU++]=189)}}return pU.slice(0,aU)}},dp=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Xp),Hp={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},sp={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},hp={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Dp=UU=>!UU||null==UU.primaries&&null==UU.transfer&&null==UU.matrix&&null==UU.fullRange,vp=UU=>UU instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&UU instanceof SharedArrayBuffer||ArrayBuffer.isView(UU);class Ap{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let UU;const pU=new Promise((pU=>{let aU=!1;UU=()=>{aU||(pU(),this.pending--,aU=!0)}})),aU=this.currentPromise;return this.currentPromise=pU,this.pending++,await aU,UU}}const np=()=>{let UU,pU;return{promise:new Promise(((aU,EU)=>{UU=aU,pU=EU})),resolve:UU,reject:pU}},Mp=UU=>{throw new Error(`Unexpected value: ${UU}`)},Kp=(UU,pU,aU,EU)=>{aU>>>=0,aU&=16777215,EU?(UU.setUint8(pU,255&aU),UU.setUint8(pU+1,aU>>>8&255),UU.setUint8(pU+2,aU>>>16&255)):(UU.setUint8(pU,aU>>>16&255),UU.setUint8(pU+1,aU>>>8&255),UU.setUint8(pU+2,255&aU))},Vp="und",bp=UU=>{let pU=0;for(;0!==UU;)UU&=UU-1,pU++;return pU},Cp=/^[a-z]{3}$/,rp=1e6*(1+Number.EPSILON),Tp=(UU,pU)=>{const aU=UU<0?-1:1;let EU=0,cU=1,XU=1,dU=0,HU=UU=Math.abs(UU);for(;;){const UU=Math.floor(HU),sU=UU*XU+EU,hU=UU*dU+cU;if(hU>pU)return{num:aU*XU,den:dU};if(EU=XU,cU=dU,XU=sU,dU=hU,HU=1/(HU-UU),!isFinite(HU))break}return{num:aU*XU,den:dU}};const fp=(async()=>{})().constructor,Wp=UU=>UU instanceof fp||UU instanceof Promise||"function"===typeof UU?.then,qp=function*(UU){for(const pU in UU){const aU=UU[pU];void 0!==aU&&(yield{key:pU,value:aU})}},lp=UU=>"number"===typeof UU&&!Number.isNaN(UU),Rp=UU=>{JU(Number.isInteger(UU.num)),JU(Number.isInteger(UU.den)),JU(0!==UU.den);let pU=Math.abs(UU.num),aU=Math.abs(UU.den);for(;0!==aU;){const UU=pU%aU;pU=aU,aU=UU}const EU=pU||1;return{num:UU.num/EU,den:UU.den/EU}};new Map,new Map;const Fp=UU=>Array.isArray(UU)?UU:[UU];class Pp{constructor(){this._listeners=new Map}on(UU,pU,aU){this._listeners.has(UU)||this._listeners.set(UU,new Set);const EU={fn:pU,once:aU?.once??!1};return this._listeners.get(UU).add(EU),()=>{this._listeners.get(UU)?.delete(EU)}}_emit(){for(var UU=arguments.length,pU=new Array(UU),aU=0;aU<UU;aU++)pU[aU]=arguments[aU];const[EU,cU]=pU,XU=this._listeners.get(EU);if(XU)for(const HU of XU){try{HU.fn(cU)}catch(dU){console.error(dU)}HU.once&&XU.delete(HU)}}}const Ip=UU=>null!==UU&&"object"===typeof UU&&Object.getPrototypeOf(UU)===Object.prototype&&Object.values(UU).every((UU=>"string"===typeof UU));class Zp{constructor(UU,pU){if(this.data=UU,this.mimeType=pU,!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof pU)throw new TypeError("mimeType must be a string.")}}class xp{constructor(UU,pU,aU,EU){if(this.data=UU,this.mimeType=pU,this.name=aU,this.description=EU,!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==pU&&"string"!==typeof pU)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==aU&&"string"!==typeof aU)throw new TypeError("name, when provided, must be a string.");if(void 0!==EU&&"string"!==typeof EU)throw new TypeError("description, when provided, must be a string.")}}const zp=UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("tags must be an object.");if(void 0!==UU.title&&"string"!==typeof UU.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==UU.description&&"string"!==typeof UU.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==UU.artist&&"string"!==typeof UU.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==UU.album&&"string"!==typeof UU.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==UU.albumArtist&&"string"!==typeof UU.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==UU.trackNumber&&(!Number.isInteger(UU.trackNumber)||UU.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==UU.tracksTotal&&(!Number.isInteger(UU.tracksTotal)||UU.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==UU.discNumber&&(!Number.isInteger(UU.discNumber)||UU.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==UU.discsTotal&&(!Number.isInteger(UU.discsTotal)||UU.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==UU.genre&&"string"!==typeof UU.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==UU.date&&(!(UU.date instanceof Date)||Number.isNaN(UU.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==UU.beatsPerMinute&&(!Number.isInteger(UU.beatsPerMinute)||UU.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==UU.lyrics&&"string"!==typeof UU.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==UU.images){if(!Array.isArray(UU.images))throw new TypeError("tags.images, when provided, must be an array.");for(const pU of UU.images){if(!pU||"object"!==typeof pU)throw new TypeError("Each image in tags.images must be an object.");if(!(pU.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof pU.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(pU.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==UU.comment&&"string"!==typeof UU.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==UU.raw){if(!UU.raw||"object"!==typeof UU.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const pU of Object.values(UU.raw))if(null!==pU&&"string"!==typeof pU&&(!Array.isArray(pU)||!pU.every((UU=>"string"===typeof UU)))&&!(pU instanceof Uint8Array)&&!(pU instanceof Zp)&&!(pU instanceof xp)&&!Ip(pU))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}},Bp=UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("disposition must be an object.");if(void 0!==UU.default&&"boolean"!==typeof UU.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==UU.primary&&"boolean"!==typeof UU.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==UU.forced&&"boolean"!==typeof UU.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==UU.original&&"boolean"!==typeof UU.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==UU.commentary&&"boolean"!==typeof UU.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==UU.hearingImpaired&&"boolean"!==typeof UU.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==UU.visuallyImpaired&&"boolean"!==typeof UU.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")};class Yp{constructor(UU){this.bytes=UU,this.pos=0}seekToByte(UU){this.pos=8*UU}readBit(){const UU=Math.floor(this.pos/8),pU=this.bytes[UU]??0,aU=7-(7&this.pos),EU=(pU&1<<aU)>>aU;return this.pos++,EU}readBits(UU){if(1===UU)return this.readBit();let pU=0;for(let aU=0;aU<UU;aU++)pU<<=1,pU|=this.readBit();return pU}writeBits(UU,pU){const aU=this.pos+UU;for(let EU=this.pos;EU<aU;EU++){const UU=Math.floor(EU/8);let cU=this.bytes[UU];const XU=7-(7&EU);cU&=~(1<<XU),cU|=(pU&1<<aU-EU-1)>>aU-EU-1<<XU,this.bytes[UU]=cU}this.pos=aU}copyBits(UU,pU){let aU=0;for(;aU<UU-7;aU+=8)this.writeBits(8,pU.readBits(8));const EU=UU-aU;EU>0&&this.writeBits(EU,pU.readBits(EU))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const UU=this.pos/8,pU=this.bytes[UU]??0;return this.pos+=8,pU}skipBits(UU){this.pos+=UU}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const UU=new Yp(this.bytes);return UU.pos=this.pos,UU}}const Np=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],Lp=[-1,1,2,3,4,5,6,8],Gp=UU=>{const pU=5===UU.objectType||29===UU.objectType,aU=29===UU.objectType,EU=pU?UU.outputSampleRate/2:UU.outputSampleRate,cU=aU?1:UU.outputNumberOfChannels,XU=Lp.indexOf(cU);if(-1===XU)throw new TypeError(`Unsupported number of channels: ${UU.outputNumberOfChannels}`);let dU=16;UU.objectType>=32&&(dU+=6),15===jp(EU)&&(dU+=24),pU&&(dU+=9,15===jp(UU.outputSampleRate)&&(dU+=24));const HU=Math.ceil(dU/8),sU=new Uint8Array(HU),hU=new Yp(sU);return Sp(hU,UU.objectType),ip(hU,EU),hU.writeBits(4,XU),pU&&(ip(hU,UU.outputSampleRate),Sp(hU,2)),hU.writeBits(3,0),sU},Sp=(UU,pU)=>{pU<32?UU.writeBits(5,pU):(UU.writeBits(5,31),UU.writeBits(6,pU-32))},ip=(UU,pU)=>{const aU=jp(pU);UU.writeBits(4,aU),15===aU&&UU.writeBits(24,pU)},jp=UU=>{const pU=Np.indexOf(UU);return-1===pU?15:pU};var ep;!function(UU){UU[UU.Silent=0]="Silent",UU[UU.Errors=1]="Errors",UU[UU.Warnings=2]="Warnings",UU[UU.Info=3]="Info"}(ep||(ep={}));class Qp{constructor(){}static get level(){return Qp._level}static set level(UU){if(UU!==ep.Silent&&UU!==ep.Errors&&UU!==ep.Warnings&&UU!==ep.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Qp._level=UU}static get _emitter(){return Qp._emitterInstance??=new Pp}static on(UU,pU,aU){return Qp._emitter.on(UU,pU,aU)}static _error(){for(var UU=arguments.length,pU=new Array(UU),aU=0;aU<UU;aU++)pU[aU]=arguments[aU];Qp._emitter._emit("error",pU),Qp._level>=ep.Errors&&console.error(...pU)}static _warn(){for(var UU=arguments.length,pU=new Array(UU),aU=0;aU<UU;aU++)pU[aU]=arguments[aU];Qp._emitter._emit("warn",pU),Qp._level>=ep.Warnings&&console.warn(...pU)}static _info(){for(var UU=arguments.length,pU=new Array(UU),aU=0;aU<UU;aU++)pU[aU]=arguments[aU];Qp._emitter._emit("info",pU),Qp._level>=ep.Info&&console.info(...pU)}}Qp._level=ep.Info,Qp._emitterInstance=null;const tp=[48e3,44100,32e3],Jp=[24e3,22050,16e3],yp="Mediabunny v1.61.3";var kp,op;!function(UU){UU[UU.NON_IDR_SLICE=1]="NON_IDR_SLICE",UU[UU.SLICE_DPA=2]="SLICE_DPA",UU[UU.SLICE_DPB=3]="SLICE_DPB",UU[UU.SLICE_DPC=4]="SLICE_DPC",UU[UU.IDR=5]="IDR",UU[UU.SEI=6]="SEI",UU[UU.SPS=7]="SPS",UU[UU.PPS=8]="PPS",UU[UU.AUD=9]="AUD",UU[UU.SPS_EXT=13]="SPS_EXT"}(kp||(kp={})),function(UU){UU[UU.RASL_N=8]="RASL_N",UU[UU.RASL_R=9]="RASL_R",UU[UU.BLA_W_LP=16]="BLA_W_LP",UU[UU.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",UU[UU.VPS_NUT=32]="VPS_NUT",UU[UU.SPS_NUT=33]="SPS_NUT",UU[UU.PPS_NUT=34]="PPS_NUT",UU[UU.AUD_NUT=35]="AUD_NUT",UU[UU.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",UU[UU.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(op||(op={}));const gp=function*(UU){let pU=0,aU=-1;for(;pU<UU.length-2;){const EU=UU.indexOf(0,pU);if(-1===EU||EU>=UU.length-2)break;pU=EU;let cU=0;pU+3<UU.length&&0===UU[pU+1]&&0===UU[pU+2]&&1===UU[pU+3]?cU=4:0===UU[pU+1]&&1===UU[pU+2]&&(cU=3),0!==cU?(-1!==aU&&pU>aU&&(yield{offset:aU,length:pU-aU}),aU=pU+cU,pU=aU):pU++}-1!==aU&&aU<UU.length&&(yield{offset:aU,length:UU.length-aU})},mp=UU=>31&UU,wp=UU=>{const pU=[],aU=UU.length;for(let EU=0;EU<aU;EU++)EU+2<aU&&0===UU[EU]&&0===UU[EU+1]&&3===UU[EU+2]?(pU.push(0,0),EU+=2):pU.push(UU[EU]);return new Uint8Array(pU)},Op=(new Uint8Array([0,0,0,1]),(UU,pU)=>{const aU=UU.reduce(((UU,aU)=>UU+pU+aU.byteLength),0),EU=new Uint8Array(aU);let cU=0;for(const XU of UU){const UU=new DataView(EU.buffer,EU.byteOffset,EU.byteLength);switch(pU){case 1:UU.setUint8(cU,XU.byteLength);break;case 2:UU.setUint16(cU,XU.byteLength,!1);break;case 3:Kp(UU,cU,XU.byteLength,!1);break;case 4:UU.setUint32(cU,XU.byteLength,!1)}cU+=pU,EU.set(XU,cU),cU+=XU.byteLength}return EU}),Ua=UU=>{try{const pU=[],aU=[],EU=[];for(const HU of gp(UU)){const cU=UU.subarray(HU.offset,HU.offset+HU.length),XU=mp(cU[0]);XU===kp.SPS?pU.push(cU):XU===kp.PPS?aU.push(cU):XU===kp.SPS_EXT&&EU.push(cU)}if(0===pU.length)return null;if(0===aU.length)return null;const cU=pU[0],XU=Ea(cU);JU(null!==XU);const dU=100===XU.profileIdc||110===XU.profileIdc||122===XU.profileIdc||144===XU.profileIdc;return{configurationVersion:1,avcProfileIndication:XU.profileIdc,profileCompatibility:XU.constraintFlags,avcLevelIndication:XU.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:pU,pictureParameterSets:aU,chromaFormat:dU?XU.chromaFormatIdc:null,bitDepthLumaMinus8:dU?XU.bitDepthLumaMinus8:null,bitDepthChromaMinus8:dU?XU.bitDepthChromaMinus8:null,sequenceParameterSetExt:dU?EU:null}}catch(pU){return Qp._error("Error building AVC Decoder Configuration Record:",pU),null}},pa=UU=>{const pU=[];pU.push(UU.configurationVersion),pU.push(UU.avcProfileIndication),pU.push(UU.profileCompatibility),pU.push(UU.avcLevelIndication),pU.push(252|3&UU.lengthSizeMinusOne),pU.push(224|31&UU.sequenceParameterSets.length);for(const aU of UU.sequenceParameterSets){const UU=aU.byteLength;pU.push(UU>>8),pU.push(255&UU);for(let EU=0;EU<UU;EU++)pU.push(aU[EU])}pU.push(UU.pictureParameterSets.length);for(const aU of UU.pictureParameterSets){const UU=aU.byteLength;pU.push(UU>>8),pU.push(255&UU);for(let EU=0;EU<UU;EU++)pU.push(aU[EU])}if((100===UU.avcProfileIndication||110===UU.avcProfileIndication||122===UU.avcProfileIndication||144===UU.avcProfileIndication)&&null!==UU.chromaFormat){JU(null!==UU.bitDepthLumaMinus8),JU(null!==UU.bitDepthChromaMinus8),JU(null!==UU.sequenceParameterSetExt),pU.push(252|3&UU.chromaFormat),pU.push(248|7&UU.bitDepthLumaMinus8),pU.push(248|7&UU.bitDepthChromaMinus8),pU.push(UU.sequenceParameterSetExt.length);for(const aU of UU.sequenceParameterSetExt){const UU=aU.byteLength;pU.push(UU>>8),pU.push(255&UU);for(let EU=0;EU<UU;EU++)pU.push(aU[EU])}}return new Uint8Array(pU)},aa={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},Ea=UU=>{try{const pU=wp(UU),aU=new Yp(pU);aU.skipBits(1),aU.skipBits(2);if(7!==aU.readBits(5))return null;const EU=aU.readAlignedByte(),cU=aU.readAlignedByte(),XU=aU.readAlignedByte();pp(aU);let dU=1,HU=0,sU=0,hU=0;if(100===EU||110===EU||122===EU||244===EU||44===EU||83===EU||86===EU||118===EU||128===EU){dU=pp(aU),3===dU&&(hU=aU.readBits(1)),HU=pp(aU),sU=pp(aU),aU.skipBits(1);if(aU.readBits(1))for(let UU=0;UU<(3!==dU?8:12);UU++){if(aU.readBits(1)){const pU=UU<6?16:64;let EU=8,cU=8;for(let UU=0;UU<pU;UU++){if(0!==cU){cU=(EU+ap(aU)+256)%256}EU=0===cU?EU:cU}}}}pp(aU);const DU=pp(aU);if(0===DU)pp(aU);else if(1===DU){aU.skipBits(1),ap(aU),ap(aU);const UU=pp(aU);for(let pU=0;pU<UU;pU++)ap(aU)}pp(aU),aU.skipBits(1);const vU=pp(aU),AU=pp(aU),nU=16*(vU+1),MU=16*(AU+1);let KU=nU,VU=MU;const bU=aU.readBits(1);bU||aU.skipBits(1),aU.skipBits(1);if(aU.readBits(1)){const UU=pp(aU),pU=pp(aU),EU=pp(aU),cU=pp(aU);let XU,HU;if(0===(0===hU?dU:0))XU=1,HU=2-bU;else{XU=3===dU?1:2,HU=(1===dU?2:1)*(2-bU)}KU-=XU*(UU+pU),VU-=HU*(EU+cU)}let CU=2,rU=2,TU=2,fU=0,WU={num:1,den:1},qU=null,lU=null,RU=null,FU=null;const PU=aU.pos;if(aU.readBits(1)){if(aU.readBits(1)){const UU=aU.readBits(8);if(255===UU)WU={num:aU.readBits(16),den:aU.readBits(16)};else{const pU=aa[UU];pU&&(WU=pU)}}aU.readBits(1)&&aU.skipBits(1);if(aU.readBits(1)){aU.skipBits(3),fU=aU.readBits(1);aU.readBits(1)&&(CU=aU.readBits(8),rU=aU.readBits(8),TU=aU.readBits(8))}aU.readBits(1)&&(pp(aU),pp(aU));aU.readBits(1)&&(aU.skipBits(32),aU.skipBits(32),aU.skipBits(1));const UU=aU.readBits(1);UU&&ca(aU);const pU=aU.readBits(1);pU&&ca(aU),(UU||pU)&&aU.skipBits(1),aU.skipBits(1),RU=aU.pos,FU=aU.readBits(1),FU&&(aU.skipBits(1),pp(aU),pp(aU),pp(aU),pp(aU),qU=pp(aU),lU=pp(aU))}if(null===qU){JU(null===lU);if(44!==EU&&86!==EU&&100!==EU&&110!==EU&&122!==EU&&244!==EU||!(16&cU)){const UU=vU+1,pU=(2-bU)*(AU+1),aU=ia.find((UU=>UU.level>=XU))??OU(ia),EU=Math.min(Math.floor(aU.maxDpbMbs/(UU*pU)),16);qU=EU,lU=EU}else qU=0,lU=0}return JU(null!==lU),{emulationUnpreventedBytes:pU,profileIdc:EU,constraintFlags:cU,levelIdc:XU,frameMbsOnlyFlag:bU,chromaFormatIdc:dU,bitDepthLumaMinus8:HU,bitDepthChromaMinus8:sU,codedWidth:nU,codedHeight:MU,displayWidth:KU,displayHeight:VU,pixelAspectRatio:WU,colourPrimaries:CU,matrixCoefficients:TU,transferCharacteristics:rU,fullRangeFlag:fU,numReorderFrames:qU,maxDecFrameBuffering:lU,vuiParametersFlagBitOffset:PU,bitstreamRestrictionFlagBitOffset:RU,bitstreamRestrictionFlag:FU}}catch(pU){return Qp._error("Error parsing AVC SPS:",pU),null}},ca=UU=>{const pU=pp(UU);UU.skipBits(4),UU.skipBits(4);for(let aU=0;aU<=pU;aU++)pp(UU),pp(UU),UU.skipBits(1);UU.skipBits(5),UU.skipBits(5),UU.skipBits(5),UU.skipBits(5)},Xa=UU=>UU>>1&63,da=UU=>{try{const pU=new Yp(wp(UU));pU.skipBits(16),pU.readBits(4);const aU=pU.readBits(3),EU=pU.readBits(1),{general_profile_space:cU,general_tier_flag:XU,general_profile_idc:dU,general_profile_compatibility_flags:HU,general_constraint_indicator_flags:sU,general_level_idc:hU}=sa(pU,aU);pp(pU);const DU=pp(pU);let vU=0;3===DU&&(vU=pU.readBits(1));const AU=pp(pU),nU=pp(pU);let MU=AU,KU=nU;if(pU.readBits(1)){const UU=pp(pU),aU=pp(pU),EU=pp(pU),cU=pp(pU);let XU=1,dU=1;const HU=0===vU?DU:0;1===HU?(XU=2,dU=2):2===HU&&(XU=2,dU=1),MU-=(UU+aU)*XU,KU-=(EU+cU)*dU}const VU=pp(pU),bU=pp(pU);pp(pU);const CU=pU.readBits(1);let rU=0;for(let UU=CU?0:aU;UU<=aU;UU++)pp(pU),rU=pp(pU),pp(pU);pp(pU),pp(pU),pp(pU),pp(pU),pp(pU),pp(pU),pU.readBits(1)&&pU.readBits(1)&&ha(pU),pU.skipBits(1),pU.skipBits(1),pU.readBits(1)&&(pU.skipBits(4),pU.skipBits(4),pp(pU),pp(pU),pU.skipBits(1));const TU=pp(pU);if(Da(pU,TU),pU.readBits(1)){const UU=pp(pU);for(let aU=0;aU<UU;aU++)pp(pU),pU.skipBits(1)}pU.skipBits(1),pU.skipBits(1);let fU=2,WU=2,qU=2,lU=0,RU=0,FU={num:1,den:1};if(pU.readBits(1)){const UU=Aa(pU,aU);FU=UU.pixelAspectRatio,fU=UU.colourPrimaries,WU=UU.transferCharacteristics,qU=UU.matrixCoefficients,lU=UU.fullRangeFlag,RU=UU.minSpatialSegmentationIdc}return{displayWidth:MU,displayHeight:KU,pixelAspectRatio:FU,colourPrimaries:fU,transferCharacteristics:WU,matrixCoefficients:qU,fullRangeFlag:lU,maxDecFrameBuffering:rU+1,spsMaxSubLayersMinus1:aU,spsTemporalIdNestingFlag:EU,generalProfileSpace:cU,generalTierFlag:XU,generalProfileIdc:dU,generalProfileCompatibilityFlags:HU,generalConstraintIndicatorFlags:sU,generalLevelIdc:hU,chromaFormatIdc:DU,bitDepthLumaMinus8:VU,bitDepthChromaMinus8:bU,minSpatialSegmentationIdc:RU}}catch(pU){return Qp._error("Error parsing HEVC SPS:",pU),null}},Ha=UU=>{try{const pU=[],aU=[],EU=[],cU=[];for(const sU of gp(UU)){const XU=UU.subarray(sU.offset,sU.offset+sU.length),dU=Xa(XU[0]);dU===op.VPS_NUT?pU.push(XU):dU===op.SPS_NUT?aU.push(XU):dU===op.PPS_NUT?EU.push(XU):dU!==op.PREFIX_SEI_NUT&&dU!==op.SUFFIX_SEI_NUT||cU.push(XU)}if(0===aU.length||0===EU.length)return null;const XU=da(aU[0]);if(!XU)return null;let dU=0;if(EU.length>0){const UU=EU[0],pU=new Yp(wp(UU));pU.skipBits(16),pp(pU),pp(pU),pU.skipBits(1),pU.skipBits(1),pU.skipBits(3),pU.skipBits(1),pU.skipBits(1),pp(pU),pp(pU),ap(pU),pU.skipBits(1),pU.skipBits(1),pU.readBits(1)&&pp(pU),ap(pU),ap(pU),pU.skipBits(1),pU.skipBits(1),pU.skipBits(1),pU.skipBits(1);const aU=pU.readBits(1),cU=pU.readBits(1);dU=aU||cU?aU&&!cU?2:!aU&&cU?3:0:0}const HU=[...pU.length?[{arrayCompleteness:1,nalUnitType:op.VPS_NUT,nalUnits:pU}]:[],...aU.length?[{arrayCompleteness:1,nalUnitType:op.SPS_NUT,nalUnits:aU}]:[],...EU.length?[{arrayCompleteness:1,nalUnitType:op.PPS_NUT,nalUnits:EU}]:[],...cU.length?[{arrayCompleteness:1,nalUnitType:Xa(cU[0][0]),nalUnits:cU}]:[]];return{configurationVersion:1,generalProfileSpace:XU.generalProfileSpace,generalTierFlag:XU.generalTierFlag,generalProfileIdc:XU.generalProfileIdc,generalProfileCompatibilityFlags:XU.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:XU.generalConstraintIndicatorFlags,generalLevelIdc:XU.generalLevelIdc,minSpatialSegmentationIdc:XU.minSpatialSegmentationIdc,parallelismType:dU,chromaFormatIdc:XU.chromaFormatIdc,bitDepthLumaMinus8:XU.bitDepthLumaMinus8,bitDepthChromaMinus8:XU.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:XU.spsMaxSubLayersMinus1+1,temporalIdNested:XU.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:HU}}catch(pU){return Qp._error("Error building HEVC Decoder Configuration Record:",pU),null}},sa=(UU,pU)=>{const aU=UU.readBits(2),EU=UU.readBits(1),cU=UU.readBits(5);let XU=0;for(let DU=0;DU<32;DU++)XU=XU<<1|UU.readBits(1);const dU=new Uint8Array(6);for(let DU=0;DU<6;DU++)dU[DU]=UU.readBits(8);const HU=UU.readBits(8),sU=[],hU=[];for(let DU=0;DU<pU;DU++)sU.push(UU.readBits(1)),hU.push(UU.readBits(1));if(pU>0)for(let DU=pU;DU<8;DU++)UU.skipBits(2);for(let DU=0;DU<pU;DU++)sU[DU]&&UU.skipBits(88),hU[DU]&&UU.skipBits(8);return{general_profile_space:aU,general_tier_flag:EU,general_profile_idc:cU,general_profile_compatibility_flags:XU,general_constraint_indicator_flags:dU,general_level_idc:HU}},ha=UU=>{for(let pU=0;pU<4;pU++)for(let aU=0;aU<(3===pU?2:6);aU++){if(UU.readBits(1)){const aU=Math.min(64,1<<4+(pU<<1));pU>1&&ap(UU);for(let pU=0;pU<aU;pU++)ap(UU)}else pp(UU)}},Da=(UU,pU)=>{const aU=[];for(let EU=0;EU<pU;EU++)aU[EU]=va(UU,EU,pU,aU)},va=(UU,pU,aU,EU)=>{let cU=0,XU=0,dU=0;if(0!==pU&&(XU=UU.readBits(1)),XU){if(pU===aU){dU=pU-(pp(UU)+1)}else dU=pU-1;UU.readBits(1),pp(UU);const XU=EU[dU]??0;for(let pU=0;pU<=XU;pU++){UU.readBits(1)||UU.readBits(1)}cU=EU[dU]}else{const pU=pp(UU),aU=pp(UU);for(let EU=0;EU<pU;EU++)pp(UU),UU.readBits(1);for(let EU=0;EU<aU;EU++)pp(UU),UU.readBits(1);cU=pU+aU}return cU},Aa=(UU,pU)=>{let aU=2,EU=2,cU=2,XU=0,dU=0,HU={num:1,den:1};if(UU.readBits(1)){const pU=UU.readBits(8);if(255===pU)HU={num:UU.readBits(16),den:UU.readBits(16)};else{const UU=aa[pU];UU&&(HU=UU)}}return UU.readBits(1)&&UU.readBits(1),UU.readBits(1)&&(UU.readBits(3),XU=UU.readBits(1),UU.readBits(1)&&(aU=UU.readBits(8),EU=UU.readBits(8),cU=UU.readBits(8))),UU.readBits(1)&&(pp(UU),pp(UU)),UU.readBits(1),UU.readBits(1),UU.readBits(1),UU.readBits(1)&&(pp(UU),pp(UU),pp(UU),pp(UU)),UU.readBits(1)&&(UU.readBits(32),UU.readBits(32),UU.readBits(1)&&pp(UU),UU.readBits(1)&&na(UU,!0,pU)),UU.readBits(1)&&(UU.readBits(1),UU.readBits(1),UU.readBits(1),dU=pp(UU),pp(UU),pp(UU),pp(UU),pp(UU)),{pixelAspectRatio:HU,colourPrimaries:aU,transferCharacteristics:EU,matrixCoefficients:cU,fullRangeFlag:XU,minSpatialSegmentationIdc:dU}},na=(UU,pU,aU)=>{let EU=!1,cU=!1,XU=!1;pU&&(EU=1===UU.readBits(1),cU=1===UU.readBits(1),(EU||cU)&&(XU=1===UU.readBits(1),XU&&(UU.readBits(8),UU.readBits(5),UU.readBits(1),UU.readBits(5)),UU.readBits(4),UU.readBits(4),XU&&UU.readBits(4),UU.readBits(5),UU.readBits(5),UU.readBits(5)));for(let dU=0;dU<=aU;dU++){let pU=!0;1===UU.readBits(1)||(pU=1===UU.readBits(1));let aU=!1;pU?pp(UU):aU=1===UU.readBits(1);let dU=1;if(!aU){dU=pp(UU)+1}EU&&Ma(UU,dU,XU),cU&&Ma(UU,dU,XU)}},Ma=(UU,pU,aU)=>{for(let EU=0;EU<pU;EU++)pp(UU),pp(UU),aU&&(pp(UU),pp(UU)),UU.readBits(1)},Ka=UU=>{const pU=[];pU.push(UU.configurationVersion),pU.push((3&UU.generalProfileSpace)<<6|(1&UU.generalTierFlag)<<5|31&UU.generalProfileIdc),pU.push(UU.generalProfileCompatibilityFlags>>>24&255),pU.push(UU.generalProfileCompatibilityFlags>>>16&255),pU.push(UU.generalProfileCompatibilityFlags>>>8&255),pU.push(255&UU.generalProfileCompatibilityFlags),pU.push(...UU.generalConstraintIndicatorFlags),pU.push(255&UU.generalLevelIdc),pU.push(240|UU.minSpatialSegmentationIdc>>8&15),pU.push(255&UU.minSpatialSegmentationIdc),pU.push(252|3&UU.parallelismType),pU.push(252|3&UU.chromaFormatIdc),pU.push(248|7&UU.bitDepthLumaMinus8),pU.push(248|7&UU.bitDepthChromaMinus8),pU.push(UU.avgFrameRate>>8&255),pU.push(255&UU.avgFrameRate),pU.push((3&UU.constantFrameRate)<<6|(7&UU.numTemporalLayers)<<3|(1&UU.temporalIdNested)<<2|3&UU.lengthSizeMinusOne),pU.push(255&UU.arrays.length);for(const aU of UU.arrays){pU.push((1&aU.arrayCompleteness)<<7|63&aU.nalUnitType),pU.push(aU.nalUnits.length>>8&255),pU.push(255&aU.nalUnits.length);for(const UU of aU.nalUnits){pU.push(UU.length>>8&255),pU.push(255&UU.length);for(let aU=0;aU<UU.length;aU++)pU.push(UU[aU])}}return new Uint8Array(pU)};var Va;!function(UU){UU[UU.audAllowed=0]="audAllowed",UU[UU.beforeFirstVcl=1]="beforeFirstVcl",UU[UU.afterFirstVcl=2]="afterFirstVcl",UU[UU.eoBitstreamAllowed=3]="eoBitstreamAllowed",UU[UU.noMoreDataAllowed=4]="noMoreDataAllowed"}(Va||(Va={}));const ba=UU=>{const pU=cp(UU),aU=pU.getUint8(9),EU=pU.getUint16(10,!0),cU=pU.getUint32(12,!0),XU=pU.getInt16(16,!0),dU=pU.getUint8(18);let HU=null;return dU&&(HU=UU.subarray(19,21+aU)),{outputChannelCount:aU,preSkip:EU,inputSampleRate:cU,outputGain:XU,channelMappingFamily:dU,channelMappingTable:HU}};var Ca;!function(UU){UU[UU.STREAMINFO=0]="STREAMINFO",UU[UU.VORBIS_COMMENT=4]="VORBIS_COMMENT",UU[UU.PICTURE=6]="PICTURE"}(Ca||(Ca={}));const ra=UU=>{if(UU.length<7)return null;if(11!==UU[0]||119!==UU[1])return null;const pU=new Yp(UU);pU.skipBits(16),pU.skipBits(16);const aU=pU.readBits(2);if(3===aU)return null;const EU=pU.readBits(6),cU=pU.readBits(5);if(cU>8)return null;const XU=pU.readBits(3),dU=pU.readBits(3);0!==(1&dU)&&1!==dU&&pU.skipBits(2),0!==(4&dU)&&pU.skipBits(2),2===dU&&pU.skipBits(2);return{fscod:aU,bsid:cU,bsmod:XU,acmod:dU,lfeon:pU.readBits(1),bitRateCode:Math.floor(EU/2)}},Ta=(new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]),[1,2,3,6]),fa=UU=>{if(UU.length<6)return null;if(11!==UU[0]||119!==UU[1])return null;const pU=new Yp(UU);pU.skipBits(16);const aU=pU.readBits(2);if(pU.skipBits(3),0!==aU&&2!==aU)return null;const EU=pU.readBits(11),cU=pU.readBits(2);let XU,dU=0;3===cU?(dU=pU.readBits(2),XU=3):XU=pU.readBits(2);const HU=pU.readBits(3),sU=pU.readBits(1),hU=pU.readBits(5);if(hU<11||hU>16)return null;const DU=Ta[XU];let vU;vU=cU<3?tp[cU]/1e3:Jp[dU]/1e3;return{dataRate:Math.round((EU+1)*vU/(16*DU)),substreams:[{fscod:cU,fscod2:dU,bsid:hU,bsmod:0,acmod:HU,lfeon:sU,numDepSub:0,chanLoc:0}]}},Wa=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],qa=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],la=[16,16,20,20,0,24,24,0],Ra=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Fa=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Pa=[32e3,44100,48e3,0],Ia=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],Za=[512,1024,2048,4096],xa=UU=>{const pU=za(UU),aU=cp(UU);let EU=pU?4*Math.ceil(pU.frameSize/4):0,cU=null;for(;EU+4<=UU.length&&1683496997===aU.getUint32(EU);){const pU=Ba(UU.subarray(EU));if(!pU)break;cU??=pU,EU+=pU.frameSize}if(pU)return{frameSize:cU?EU:pU.frameSize,sampleRate:pU.sampleRate,numberOfChannels:pU.numberOfChannels,sampleCount:pU.sampleCount,channelLayout:pU.channelLayout,pcmResolution:pU.pcmResolution,bitRate:pU.bitRate,core:pU,hasExtensions:null!==cU};if(!cU?.asset)return null;const{asset:XU}=cU;return{frameSize:EU,sampleRate:XU.sampleRate,numberOfChannels:XU.numberOfChannels,sampleCount:XU.sampleCount,channelLayout:XU.channelLayout,pcmResolution:XU.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},za=UU=>{if(UU.length<18)return null;if(127!==UU[0]||254!==UU[1]||128!==UU[2]||1!==UU[3])return null;const pU=new Yp(UU);if(pU.skipBits(32),pU.skipBits(1),31!==pU.readBits(5))return null;const aU=pU.readBits(1),EU=pU.readBits(7)+1;if(EU%8!==0)return null;const cU=pU.readBits(14)+1;if(cU<96)return null;const XU=pU.readBits(6);if(XU>=Ra.length)return null;const dU=Wa[pU.readBits(4)];if(0===dU)return null;const HU=qa[pU.readBits(5)];if(0!==pU.readBits(1))return null;pU.skipBits(4),pU.skipBits(5);const sU=pU.readBits(2);if(3===sU)return null;pU.skipBits(1),aU&&pU.skipBits(16),pU.skipBits(7);const hU=la[pU.readBits(3)];if(0===hU)return null;const DU=0!==sU;return{frameSize:cU,sampleRate:dU,numberOfChannels:Ra[XU]+(DU?1:0),sampleCount:32*EU,channelLayout:Fa[XU]|(DU?8:0),amode:XU,lfePresent:DU,bitRate:HU,pcmResolution:hU}},Ba=UU=>{if(UU.length<10)return null;if(100!==UU[0]||88!==UU[1]||32!==UU[2]||37!==UU[3])return null;const pU=new Yp(UU);pU.skipBits(32),pU.skipBits(8);const aU=pU.readBits(2),EU=pU.readBits(1),cU=8+4*EU,XU=16+4*EU;pU.skipBits(cU);const dU=pU.readBits(XU)+1,HU={frameSize:dU,asset:null};if(!pU.readBits(1))return HU;const sU=Pa[pU.readBits(2)],hU=512*(pU.readBits(3)+1);pU.readBits(1)&&pU.skipBits(36);const DU=pU.readBits(3)+1,vU=pU.readBits(3)+1,AU=[];for(let bU=0;bU<DU;bU++)AU.push(pU.readBits(aU+1));for(const bU of AU)pU.skipBits(8*bp(bU));if(pU.readBits(1)){pU.skipBits(2);const UU=pU.readBits(2)+1<<2,aU=pU.readBits(2)+1;pU.skipBits(aU*UU)}for(let bU=0;bU<vU;bU++)pU.skipBits(XU);pU.skipBits(9),pU.skipBits(3),pU.readBits(1)&&pU.skipBits(4),pU.readBits(1)&&pU.skipBits(24),pU.readBits(1)&&pU.skipBits(8*(pU.readBits(10)+1));const nU=pU.readBits(5)+1,MU=Ia[pU.readBits(4)],KU=pU.readBits(8)+1;let VU=0;if(pU.readBits(1)&&(KU>2&&pU.skipBits(1),KU>6&&pU.skipBits(1),pU.readBits(1))){const UU=pU.readBits(2)+1<<2;VU=pU.readBits(UU)}return 0===sU||pU.getBitsLeft()<0?HU:{frameSize:dU,asset:{sampleRate:MU,numberOfChannels:KU,sampleCount:Math.round(hU*MU/sU),channelLayout:VU,pcmResolution:nU}}},ua=UU=>{const pU=new Uint8Array(20),aU=cp(pU);aU.setUint32(0,UU.sampleRate),aU.setUint32(4,UU.bitRate),aU.setUint32(8,UU.bitRate),pU[12]=UU.pcmResolution;const EU=UU.core&&!UU.hasExtensions?1:0,cU=new Yp(pU);return cU.seekToByte(13),cU.writeBits(2,Math.max(Za.indexOf(UU.sampleCount),0)),cU.writeBits(5,EU),cU.writeBits(1,UU.core?.lfePresent?1:0),cU.writeBits(6,UU.core?.amode??0),cU.writeBits(14,UU.core?UU.core.frameSize-1:0),cU.writeBits(1,0),cU.writeBits(3,0),cU.writeBits(16,UU.channelLayout),cU.writeBits(1,0),cU.writeBits(1,0),cU.writeBits(1,0),cU.writeBits(5,0),pU},Ya=["avc","hevc","vp9","av1","vp8","prores"],Na=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],La=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Ga=[...La,...Na],Sa=["webvtt"],ia=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],ja=["ap4x","ap4h","apch","apcn","apcs","apco"],ea=["dtsc","dtsh","dtsl","dtse"],Qa=UU=>{const pU=UU.split("."),aU=Number(pU[1]),EU=pU[2],cU=(aU<<5)+Number(EU.slice(0,-1)),XU="H"===EU.slice(-1)?1:0,dU=Number(pU[3]);return[129,cU,(XU<<7)+((8===dU?0:1)<<6)+((12===dU?1:0)<<5)+((pU[4]?Number(pU[4]):0)<<4)+((pU[5]?Number(pU[5][0]):1)<<3)+((pU[5]?Number(pU[5][1]):1)<<2)+(pU[5]?Number(pU[5][2]):0),0]},ta=/^pcm-([usf])(\\d+)(be)?$/,Ja=UU=>{if(JU(Na.includes(UU)),"ulaw"===UU)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===UU)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const pU=ta.exec(UU);let aU;JU(pU),aU="u"===pU[1]?"unsigned":"s"===pU[1]?"signed":"float";return{dataType:aU,sampleSize:Number(pU[2])/8,littleEndian:"be"!==pU[3],silentValue:"pcm-u8"===UU?128:0}},ya=UU=>UU.startsWith("avc1")||UU.startsWith("avc3")?"avc":UU.startsWith("hev1")||UU.startsWith("hvc1")?"hevc":"vp8"===UU?"vp8":UU.startsWith("vp09")?"vp9":UU.startsWith("av01")?"av1":ja.includes(UU)?"prores":"mp3"===UU||"mp4a.69"===UU||"mp4a.6B"===UU||"mp4a.6b"===UU||"mp4a.40.34"===UU?"mp3":UU.startsWith("mp4a.40.")||"mp4a.67"===UU?"aac":"opus"===UU||"Opus"===UU?"opus":"vorbis"===UU?"vorbis":"flac"===UU?"flac":"ac-3"===UU||"ac3"===UU?"ac3":"ec-3"===UU||"eac3"===UU?"eac3":ea.includes(UU)?"dts":"ulaw"===UU?"ulaw":"alaw"===UU?"alaw":ta.test(UU)?UU:"webvtt"===UU?"webvtt":null,ka=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...ja],oa=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,ga=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,ma=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,wa=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Oa=(UU,pU)=>{if(!UU)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Video chunk metadata must be an object.");if(!UU.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof UU.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof UU.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!ka.some((pU=>UU.decoderConfig.codec.startsWith(pU))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(UU.decoderConfig.codedWidth)||UU.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(UU.decoderConfig.codedHeight)||UU.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==UU.decoderConfig.displayAspectWidth&&(!Number.isInteger(UU.decoderConfig.displayAspectWidth)||UU.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==UU.decoderConfig.displayAspectHeight&&(!Number.isInteger(UU.decoderConfig.displayAspectHeight)||UU.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==UU.decoderConfig.displayAspectWidth!==(void 0!==UU.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==UU.decoderConfig.description&&!vp(UU.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==UU.decoderConfig.colorSpace){const{colorSpace:pU}=UU.decoderConfig;if("object"!==typeof pU)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const aU=Object.keys(Hp);if(null!=pU.primaries&&!aU.includes(pU.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${aU.join(", ")}.`);const EU=Object.keys(sp);if(null!=pU.transfer&&!EU.includes(pU.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${EU.join(", ")}.`);const cU=Object.keys(hp);if(null!=pU.matrix&&!cU.includes(pU.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${cU.join(", ")}.`);if(null!=pU.fullRange&&"boolean"!==typeof pU.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(UU.decoderConfig.codec.startsWith("avc1")||UU.decoderConfig.codec.startsWith("avc3")){if(!oa.test(UU.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(UU.decoderConfig.codec.startsWith("hev1")||UU.decoderConfig.codec.startsWith("hvc1")){if(!ga.test(UU.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(UU.decoderConfig.codec.startsWith("vp8")){if("vp8"!==UU.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(UU.decoderConfig.codec.startsWith("vp09")){if(!ma.test(UU.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(UU.decoderConfig.codec.startsWith("av01")){if(!wa.test(UU.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(ja.some((pU=>UU.decoderConfig.codec.startsWith(pU)))&&!ja.some((pU=>UU.decoderConfig.codec===pU)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${ja.join(", ")}.`);if(null!==pU&&ya(UU.decoderConfig.codec)!==pU)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${UU.decoderConfig.codec}\' does not fit to the track codec \'${pU}\'.`)},UE=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],pE=(UU,pU)=>{if(!UU)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Audio chunk metadata must be an object.");if(!UU.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof UU.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof UU.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!UE.some((pU=>UU.decoderConfig.codec.startsWith(pU))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(UU.decoderConfig.sampleRate)||UU.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(UU.decoderConfig.numberOfChannels)||UU.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==UU.decoderConfig.description&&!vp(UU.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(UU.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==UU.decoderConfig.codec&&"mp4a.6B"!==UU.decoderConfig.codec&&"mp4a.6b"!==UU.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(UU.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("mp3")||UU.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==UU.decoderConfig.codec&&"mp4a.69"!==UU.decoderConfig.codec&&"mp4a.6B"!==UU.decoderConfig.codec&&"mp4a.6b"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(UU.decoderConfig.codec.startsWith("opus")){if("opus"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(UU.decoderConfig.description&&UU.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(UU.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!UU.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("flac")){if("flac"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const pU=42;if(!UU.decoderConfig.description||UU.decoderConfig.description.byteLength<pU)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(UU.decoderConfig.codec.startsWith("ac-3")||UU.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(UU.decoderConfig.codec.startsWith("ec-3")||UU.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==UU.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(UU.decoderConfig.codec.startsWith("dts")){if(!ea.includes(UU.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${ea.join(", ")}.`)}else if((UU.decoderConfig.codec.startsWith("pcm")||UU.decoderConfig.codec.startsWith("ulaw")||UU.decoderConfig.codec.startsWith("alaw"))&&!Na.includes(UU.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Na.join(", ")}).`);if(null!==pU&&ya(UU.decoderConfig.codec)!==pU)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${UU.decoderConfig.codec}\' does not fit to the track codec \'${pU}\'.`)},aE=UU=>{if(!UU)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof UU)throw new TypeError("Subtitle metadata must be an object.");if(!UU.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof UU.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof UU.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var EE;!function(UU){UU[UU.FrameCount=1]="FrameCount",UU[UU.FileSize=2]="FileSize",UU[UU.Toc=4]="Toc"}(EE||(EE={}));class cE{constructor(UU,pU,aU,EU,cU){this.bytes=UU,this.view=pU,this.offset=aU,this.start=EU,this.end=cU,this.bufferPos=EU-aU}static tempFromBytes(UU){return new cE(UU,cp(UU),0,0,UU.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(UU){this.bufferPos=UU-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(UU){this.bufferPos+=UU}slice(UU){let pU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-UU;if(UU<this.start||UU+pU>this.end)throw new RangeError("Slicing outside of original slice.");return new cE(this.bytes,this.view,this.offset,UU,UU+pU)}}const XE=(UU,pU)=>{if(UU.filePos<UU.start||UU.filePos+pU>UU.end)throw new RangeError(`Tried reading [${UU.filePos}, ${UU.filePos+pU}), but slice is [${UU.start}, ${UU.end}). This is likely an internal error, please report it alongside the file that caused it.`)},dE=(UU,pU)=>{XE(UU,pU);const aU=UU.bytes.subarray(UU.bufferPos,UU.bufferPos+pU);return UU.bufferPos+=pU,aU};var HE,sE;!function(UU){UU[UU.Unsynchronisation=128]="Unsynchronisation",UU[UU.ExtendedHeader=64]="ExtendedHeader",UU[UU.ExperimentalIndicator=32]="ExperimentalIndicator",UU[UU.Footer=16]="Footer"}(HE||(HE={})),function(UU){UU[UU.ISO_8859_1=0]="ISO_8859_1",UU[UU.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",UU[UU.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",UU[UU.UTF_8=3]="UTF_8"}(sE||(sE={}));class hE{constructor(UU){this.mutex=new Ap,this.trackTimestampInfo=new WeakMap,this.output=UU}onTrackClose(UU){}validateTimestamp(UU,pU,aU){let EU=this.trackTimestampInfo.get(UU);if(EU){if(aU&&(EU.maxTimestampBeforeLastKeyPacket=EU.maxTimestamp),null!==EU.maxTimestampBeforeLastKeyPacket&&pU<EU.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${pU}s, but largest timestamp is ${EU.maxTimestampBeforeLastKeyPacket}s.`);EU.maxTimestamp=Math.max(EU.maxTimestamp,pU)}else{if(!aU)throw new Error("First packet must be a key packet.");EU={maxTimestamp:pU,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(UU,EU)}}}const DE=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const vE=UU=>{const pU=Math.floor(UU/36e5),aU=Math.floor(UU%36e5/6e4),EU=Math.floor(UU%6e4/1e3),cU=UU%1e3;return pU.toString().padStart(2,"0")+":"+aU.toString().padStart(2,"0")+":"+EU.toString().padStart(2,"0")+"."+cU.toString().padStart(3,"0")};class AE{constructor(UU){this.writer=UU,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(UU){this.helperView.setUint32(0,UU,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(UU){this.helperView.setUint32(0,Math.floor(UU/2**32),!1),this.helperView.setUint32(4,UU,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(UU){for(let pU=0;pU<UU.length;pU++)this.helperView.setUint8(pU%8,UU.charCodeAt(pU)),pU%8===7&&this.writer.write(this.helper);UU.length%8!==0&&this.writer.write(this.helper.subarray(0,UU.length%8))}writeBox(UU){if(this.offsets.set(UU,this.writer.getPos()),UU.contents&&!UU.children)this.writeBoxHeader(UU,UU.size??UU.contents.byteLength+8),this.writer.write(UU.contents);else{const pU=this.writer.getPos();if(this.writeBoxHeader(UU,0),UU.contents&&this.writer.write(UU.contents),UU.children)for(const cU of UU.children)cU&&this.writeBox(cU);const aU=this.writer.getPos(),EU=UU.size??aU-pU;this.writer.seek(pU),this.writeBoxHeader(UU,EU),this.writer.seek(aU)}}writeBoxHeader(UU,pU){this.writeU32(UU.largeSize?1:pU),this.writeAscii(UU.type),UU.largeSize&&this.writeU64(pU)}measureBoxHeader(UU){return 8+(UU.largeSize?8:0)}patchBox(UU){const pU=this.offsets.get(UU);JU(void 0!==pU);const aU=this.writer.getPos();this.writer.seek(pU),this.writeBox(UU),this.writer.seek(aU)}measureBox(UU){if(UU.contents&&!UU.children){return this.measureBoxHeader(UU)+UU.contents.byteLength}{let pU=this.measureBoxHeader(UU);if(UU.contents&&(pU+=UU.contents.byteLength),UU.children)for(const aU of UU.children)aU&&(pU+=this.measureBox(aU));return pU}}}const nE=new Uint8Array(8),ME=new DataView(nE.buffer),KE=UU=>[(UU%256+256)%256],VE=UU=>(ME.setUint16(0,UU,!1),[nE[0],nE[1]]),bE=UU=>(ME.setInt16(0,UU,!1),[nE[0],nE[1]]),CE=UU=>(ME.setUint32(0,UU,!1),[nE[1],nE[2],nE[3]]),rE=UU=>(ME.setUint32(0,UU,!1),[nE[0],nE[1],nE[2],nE[3]]),TE=UU=>(ME.setInt32(0,UU,!1),[nE[0],nE[1],nE[2],nE[3]]),fE=UU=>(ME.setUint32(0,Math.floor(UU/2**32),!1),ME.setUint32(4,UU,!1),[nE[0],nE[1],nE[2],nE[3],nE[4],nE[5],nE[6],nE[7]]),WE=UU=>(ME.setInt32(0,Math.floor(UU/2**32),!1),ME.setUint32(4,UU,!1),[nE[0],nE[1],nE[2],nE[3],nE[4],nE[5],nE[6],nE[7]]),qE=UU=>(ME.setInt16(0,256*UU,!1),[nE[0],nE[1]]),lE=UU=>(ME.setInt32(0,65536*UU,!1),[nE[0],nE[1],nE[2],nE[3]]),RE=UU=>(ME.setInt32(0,2**30*UU,!1),[nE[0],nE[1],nE[2],nE[3]]),FE=(UU,pU)=>{const aU=[];let EU=UU;do{let UU=127&EU;EU>>=7,aU.length>0&&(UU|=128),aU.push(UU),void 0!==pU&&pU--}while(EU>0||pU);return aU.reverse()},PE=function(UU){let pU=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const aU=Array(UU.length).fill(null).map(((pU,aU)=>UU.charCodeAt(aU)));return pU&&aU.push(0),aU},IE=UU=>[lE(UU[0]),lE(UU[1]),RE(UU[2]),lE(UU[3]),lE(UU[4]),RE(UU[5]),lE(UU[6]),lE(UU[7]),RE(UU[8])],ZE=(UU,pU,aU)=>({type:UU,contents:pU&&new Uint8Array(pU.flat(10)),children:aU}),xE=(UU,pU,aU,EU,cU)=>ZE(UU,[KE(pU),CE(aU),EU??[]],cU),zE=UU=>{const pU=512;return UU.isQuickTime?ZE("ftyp",[PE("qt  "),rE(pU),PE("qt  ")]):UU.fragmented?UU.cmaf?ZE("ftyp",[PE("iso5"),rE(pU),PE("iso5"),PE("iso6"),PE("mp41"),PE("cmfc"),PE("dash")]):ZE("ftyp",[PE("iso5"),rE(pU),PE("iso5"),PE("iso6"),PE("mp41")]):ZE("ftyp",[PE("isom"),rE(pU),PE("isom"),UU.holdsAvc?PE("avc1"):[],PE("mp41")])},BE=()=>ZE("styp",[PE("iso5"),rE(0),PE("iso5"),PE("iso6"),PE("mp41"),PE("cmfc"),PE("dash")]),uE=(UU,pU)=>{const aU=Math.max(0,UU.minWrittenTimestamp);let EU=Math.max(0,UU.maxWrittenEndTimestamp-aU);return Number.isFinite(EU)||(EU=0),xE("sidx",1,0,[rE(1),rE(vX),fE(nX(aU,vX)),fE(0),VE(0),VE(1),rE(2147483647&pU),rE(nX(EU,vX)),rE(0)])},YE=UU=>({type:"mdat",largeSize:UU}),NE=UU=>ZE("moov",void 0,[LE(UU.creationTime,UU.trackDatas),...UU.trackDatas.map((pU=>GE(pU,UU.creationTime))),UU.isFragmented?lc(UU.trackDatas):null,Sc(UU)]),LE=(UU,pU)=>{const aU=Math.max(0,...pU.map((UU=>Math.max(0,nX(MX(UU),vX)+nX(UU.startTimestampOffset??0,vX))))),EU=Math.max(0,...pU.map((UU=>UU.track.id)))+1,cU=!Up(UU)||!Up(aU),XU=cU?fE:rE;return xE("mvhd",+cU,0,[XU(UU),XU(UU),rE(vX),XU(aU),lE(1),qE(1),Array(10).fill(0),IE(kU),Array(24).fill(0),rE(EU)])},GE=(UU,pU)=>{const aU=AX(UU),EU=null!==UU.startTimestampOffset&&0!==UU.startTimestampOffset;return ZE("trak",void 0,[SE(UU,pU),EU?iE(UU):null,jE(UU,pU),void 0!==aU.name?ZE("udta",void 0,[ZE("name",[...dp.encode(aU.name)])]):null])},SE=(UU,pU)=>{const aU=Math.max(0,nX(MX(UU),vX)+nX(UU.startTimestampOffset??0,vX)),EU=!Up(pU)||!Up(aU),cU=EU?fE:rE;let XU;if("video"===UU.type&&UU.track.metadata.transformationMatrix)XU=UU.track.metadata.transformationMatrix;else if("video"===UU.type){const{rotation:pU,flip:aU}=UU.track.metadata,EU=wU(gU(pU??0),[aU?-1:1,0,0,0,1,0,0,0,1]);XU=oU(EU,UU.info.width,UU.info.height)}else XU=kU;let dU=2;!1!==UU.track.metadata.disposition?.default&&(dU|=1);const HU="video"===UU.type?0:"audio"===UU.type?1:"subtitle"===UU.type?2:Mp(UU);return xE("tkhd",+EU,dU,[cU(pU),cU(pU),rE(UU.track.id),rE(0),cU(aU),Array(8).fill(0),VE(0),VE(HU),qE("audio"===UU.type?1:0),VE(0),IE(XU),lE("video"===UU.type?UU.info.width:0),lE("video"===UU.type?UU.info.height:0)])},iE=UU=>{const pU=UU.startTimestampOffset;if(JU(null!==pU),pU>0){const aU=nX(pU,vX),EU=nX(MX(UU),vX),cU=!Up(aU)||!Up(EU),XU=cU?fE:rE,dU=cU?WE:TE;return ZE("edts",void 0,[xE("elst",cU?1:0,0,[rE(2),XU(aU),dU(-1),lE(1),XU(EU),dU(0),lE(1)])])}{const EU=nX(-pU,UU.timescale),cU=Math.max(0,nX(MX(UU),vX)+nX(pU,vX)),XU=!((aU=EU)>=-(2**31)&&aU<2**31)||!Up(cU),dU=XU?fE:rE,HU=XU?WE:TE;return ZE("edts",void 0,[xE("elst",XU?1:0,0,[rE(1),dU(cU),HU(EU),lE(1)])])}var aU},jE=(UU,pU)=>ZE("mdia",void 0,[eE(UU,pU),JE(!0,QE[UU.type],tE[UU.type]),yE(UU)]),eE=(UU,pU)=>{const aU=nX(MX(UU),UU.timescale),EU=!Up(pU)||!Up(aU),cU=EU?fE:rE;return xE("mdhd",+EU,0,[cU(pU),cU(pU),rE(UU.timescale),cU(aU),VE(UX(UU.track.metadata.languageCode??Vp)),VE(0)])},QE={video:"vide",audio:"soun",subtitle:"text"},tE={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},JE=function(UU,pU,aU){let EU=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return xE("hdlr",0,0,[UU?PE("mhlr"):rE(0),PE(pU),PE(EU),rE(0),rE(0),PE(aU,!0)])},yE=UU=>ZE("minf",void 0,[kE[UU.type](),oE(),wE(UU)]),kE={video:()=>xE("vmhd",0,1,[VE(0),VE(0),VE(0),VE(0)]),audio:()=>xE("smhd",0,0,[VE(0),VE(0)]),subtitle:()=>xE("nmhd",0,0)},oE=()=>ZE("dinf",void 0,[gE()]),gE=()=>xE("dref",0,0,[rE(1)],[mE()]),mE=()=>xE("url ",0,1),wE=UU=>{const pU=UU.compositionTimeOffsetTable.length>1||UU.compositionTimeOffsetTable.some((UU=>0!==UU.sampleCompositionTimeOffset));return ZE("stbl",void 0,[OE(UU),bc(UU),pU?Wc(UU):null,pU?qc(UU):null,rc(UU),Tc(UU),fc(UU),Cc(UU)])},OE=UU=>{let pU;if("video"===UU.type)pU=Uc(kc(UU.track.source._codec,UU.info.decoderConfig.codec),UU);else if("audio"===UU.type){const aU=gc(UU.track.source._codec,UU.info.decoderConfig.codec,UU.muxer.isQuickTime);JU(aU),pU=Xc(aU,UU)}else"subtitle"===UU.type&&(pU=Vc(wc[UU.track.source._codec],UU));return JU(pU),xE("stsd",0,0,[rE(1)],[pU])},Uc=(UU,pU)=>ZE(UU,[Array(6).fill(0),VE(1),VE(0),VE(0),Array(12).fill(0),VE(pU.info.width),VE(pU.info.height),rE(4718592),rE(4718592),rE(0),VE(1),KE(18),PE(yp),Array(13).fill(0),VE(pU.info.hasAlphaChannel?32:24),bE(65535)],[oc[pU.track.source._codec]?.(pU)??null,ac(pU),Dp(pU.info.decoderConfig.colorSpace)?null:Ec(pU),pc(pU)]),pc=UU=>0===UU.avgBitrate&&0===UU.maxBitrate?null:ZE("btrt",[rE(0),rE(UU.maxBitrate),rE(UU.avgBitrate)]),ac=UU=>UU.info.pixelAspectRatio.num===UU.info.pixelAspectRatio.den?null:ZE("pasp",[rE(UU.info.pixelAspectRatio.num),rE(UU.info.pixelAspectRatio.den)]),Ec=UU=>{const pU=UU.info.decoderConfig.colorSpace;return ZE("colr",[PE(UU.muxer.isQuickTime?"nclc":"nclx"),VE(null!=pU?.primaries?Hp[pU.primaries]:2),VE(null!=pU?.transfer?sp[pU.transfer]:2),VE(null!=pU?.matrix?hp[pU.matrix]:2),UU.muxer.isQuickTime?[]:KE((pU?.fullRange?1:0)<<7)])},cc=UU=>{if(!UU.info.decoderConfig)return null;const pU=UU.info.decoderConfig,aU=pU.codec.split("."),EU=Number(aU[1]),cU=Number(aU[2]),XU=(Number(aU[3])<<4)+((aU[4]?Number(aU[4]):1)<<1)+(aU[8]?Number(aU[8]):Number(pU.colorSpace?.fullRange??0)),dU=aU[5]?Number(aU[5]):pU.colorSpace?.primaries?Hp[pU.colorSpace.primaries]:1,HU=aU[6]?Number(aU[6]):pU.colorSpace?.transfer?sp[pU.colorSpace.transfer]:1,sU=aU[7]?Number(aU[7]):pU.colorSpace?.matrix?hp[pU.colorSpace.matrix]:1;return xE("vpcC",1,0,[KE(EU),KE(cU),KE(XU),KE(dU),KE(HU),KE(sU),VE(0)])},Xc=(UU,pU)=>{let aU,EU=0,cU=16;const XU=Na.includes(pU.track.source._codec);if(XU){const UU=pU.track.source._codec,{sampleSize:aU}=Ja(UU);cU=8*aU,cU>16&&(EU=1)}if(pU.muxer.isQuickTime&&(EU=1),0===EU)aU=[Array(6).fill(0),VE(1),VE(EU),VE(0),rE(0),VE(pU.info.numberOfChannels),VE(cU),VE(0),VE(0),VE(pU.info.sampleRate<65536?pU.info.sampleRate:0),VE(0)];else{const UU=XU?0:-2;aU=[Array(6).fill(0),VE(1),VE(EU),VE(0),rE(0),VE(pU.info.numberOfChannels),VE(Math.min(cU,16)),bE(UU),VE(0),VE(pU.info.sampleRate<65536?pU.info.sampleRate:0),VE(0),XU?[rE(1),rE(cU/8),rE(pU.info.numberOfChannels*cU/8)]:[rE(0),rE(0),rE(0)],rE(2)]}return ZE(UU,aU,[mc(pU.track.source._codec,pU.muxer.isQuickTime)?.(pU)??null,pc(pU)])},dc=UU=>{let pU;switch(UU.track.source._codec){case"aac":pU=64;break;case"mp3":pU=107;break;case"vorbis":pU=221;break;default:throw new Error(`Unhandled audio codec: ${UU.track.source._codec}`)}let aU=[...KE(pU),...KE(21),...CE(0),...rE(UU.maxBitrate),...rE(UU.avgBitrate)];if(UU.info.decoderConfig.description){const pU=Ep(UU.info.decoderConfig.description);aU=[...aU,...KE(5),...FE(pU.byteLength),...pU]}return aU=[...VE(1),...KE(0),...KE(4),...FE(aU.length),...aU,...KE(6),...KE(1),...KE(2)],aU=[...KE(3),...FE(aU.length),...aU],xE("esds",0,0,aU)},Hc=UU=>ZE("wave",void 0,[sc(UU),hc(UU),ZE("\\0\\0\\0\\0")]),sc=UU=>ZE("frma",[PE(gc(UU.track.source._codec,UU.info.decoderConfig.codec,UU.muxer.isQuickTime))]),hc=UU=>{const{littleEndian:pU}=Ja(UU.track.source._codec);return ZE("enda",[VE(+pU)])},Dc=UU=>{let pU=UU.info.numberOfChannels,aU=3840,EU=UU.info.sampleRate,cU=0,XU=0,dU=new Uint8Array(0);const HU=UU.info.decoderConfig?.description;if(HU){JU(HU.byteLength>=18);const UU=Ep(HU),sU=ba(UU);pU=sU.outputChannelCount,aU=sU.preSkip,EU=sU.inputSampleRate,cU=sU.outputGain,XU=sU.channelMappingFamily,sU.channelMappingTable&&(dU=sU.channelMappingTable)}return ZE("dOps",[KE(0),KE(pU),VE(aU),rE(EU),bE(cU),KE(XU),...dU])},vc=UU=>{const pU=UU.info.decoderConfig?.description;JU(pU);const aU=Ep(pU);return xE("dfLa",0,0,[...aU.subarray(4)])},Ac=UU=>{const{littleEndian:pU,sampleSize:aU}=Ja(UU.track.source._codec);return xE("pcmC",0,0,[KE(+pU),KE(8*aU)])},nc=UU=>{JU(UU.info.primingPacket);const pU=ra(UU.info.primingPacket.data);if(!pU)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const aU=new Uint8Array(3),EU=new Yp(aU);return EU.writeBits(2,pU.fscod),EU.writeBits(5,pU.bsid),EU.writeBits(3,pU.bsmod),EU.writeBits(3,pU.acmod),EU.writeBits(1,pU.lfeon),EU.writeBits(5,pU.bitRateCode),EU.writeBits(5,0),ZE("dac3",[...aU])},Mc=UU=>{JU(UU.info.primingPacket);const pU=fa(UU.info.primingPacket.data);if(!pU)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let aU=16;for(const dU of pU.substreams)aU+=23,dU.numDepSub>0?aU+=9:aU+=1;const EU=Math.ceil(aU/8),cU=new Uint8Array(EU),XU=new Yp(cU);XU.writeBits(13,pU.dataRate),XU.writeBits(3,pU.substreams.length-1);for(const dU of pU.substreams)XU.writeBits(2,dU.fscod),XU.writeBits(5,dU.bsid),XU.writeBits(1,0),XU.writeBits(1,0),XU.writeBits(3,dU.bsmod),XU.writeBits(3,dU.acmod),XU.writeBits(1,dU.lfeon),XU.writeBits(3,0),XU.writeBits(4,dU.numDepSub),dU.numDepSub>0?XU.writeBits(9,dU.chanLoc):XU.writeBits(1,0);return ZE("dec3",[...cU])},Kc=UU=>{JU(UU.info.primingPacket);const pU=xa(UU.info.primingPacket.data);if(!pU)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return ZE("ddts",[...ua(pU)])},Vc=(UU,pU)=>ZE(UU,[Array(6).fill(0),VE(1)],[Oc[pU.track.source._codec](pU),pc(pU)]),bc=UU=>xE("stts",0,0,[rE(UU.timeToSampleTable.length),UU.timeToSampleTable.map((UU=>[rE(UU.sampleCount),rE(UU.sampleDelta)]))]),Cc=UU=>{if(UU.samples.every((UU=>"key"===UU.type)))return null;const pU=[...UU.samples.entries()].filter((UU=>{let[,pU]=UU;return"key"===pU.type}));return xE("stss",0,0,[rE(pU.length),pU.map((UU=>{let[pU]=UU;return rE(pU+1)}))])},rc=UU=>xE("stsc",0,0,[rE(UU.compactlyCodedChunkTable.length),UU.compactlyCodedChunkTable.map((UU=>[rE(UU.firstChunk),rE(UU.samplesPerChunk),rE(1)]))]),Tc=UU=>{if("audio"===UU.type&&UU.info.requiresPcmTransformation){const{sampleSize:pU}=Ja(UU.track.source._codec);return xE("stsz",0,0,[rE(pU*UU.info.numberOfChannels),rE(UU.samples.reduce(((pU,aU)=>pU+nX(aU.duration,UU.timescale)),0))])}return xE("stsz",0,0,[rE(0),rE(UU.samples.length),UU.samples.map((UU=>rE(UU.size)))])},fc=UU=>UU.finalizedChunks.length>0&&OU(UU.finalizedChunks).offset>=2**32?xE("co64",0,0,[rE(UU.finalizedChunks.length),UU.finalizedChunks.map((UU=>fE(UU.offset)))]):xE("stco",0,0,[rE(UU.finalizedChunks.length),UU.finalizedChunks.map((UU=>rE(UU.offset)))]),Wc=UU=>xE("ctts",1,0,[rE(UU.compositionTimeOffsetTable.length),UU.compositionTimeOffsetTable.map((UU=>[rE(UU.sampleCount),TE(UU.sampleCompositionTimeOffset)]))]),qc=UU=>{let pU=1/0,aU=-1/0,EU=1/0,cU=-1/0;JU(UU.compositionTimeOffsetTable.length>0),JU(UU.samples.length>0);for(let dU=0;dU<UU.compositionTimeOffsetTable.length;dU++){const EU=UU.compositionTimeOffsetTable[dU];pU=Math.min(pU,EU.sampleCompositionTimeOffset),aU=Math.max(aU,EU.sampleCompositionTimeOffset)}for(let dU=0;dU<UU.samples.length;dU++){const pU=UU.samples[dU];EU=Math.min(EU,nX(pU.timestamp,UU.timescale)),cU=Math.max(cU,nX(pU.timestamp+pU.duration,UU.timescale))}const XU=Math.max(-pU,0);return cU>=2**31?null:xE("cslg",0,0,[TE(XU),TE(pU),TE(aU),TE(EU),TE(cU)])},lc=UU=>ZE("mvex",void 0,UU.map(Rc)),Rc=UU=>xE("trex",0,0,[rE(UU.track.id),rE(1),rE(0),rE(0),rE(0)]),Fc=(UU,pU)=>ZE("moof",void 0,[Pc(UU),...pU.map(Zc)]),Pc=UU=>xE("mfhd",0,0,[rE(UU)]),Ic=UU=>{let pU=0,aU=0;const EU="delta"===UU.type;return aU|=+EU,pU|=EU?1:2,pU<<24|aU<<16},Zc=UU=>ZE("traf",void 0,[xc(UU),zc(UU),Bc(UU)]),xc=UU=>{JU(UU.currentChunk);let pU=0;pU|=8,pU|=16,pU|=32,pU|=131072;const aU=UU.currentChunk.samples[1]??UU.currentChunk.samples[0],EU={duration:aU.timescaleUnitsToNextSample,size:aU.size,flags:Ic(aU)};return xE("tfhd",0,131128,[rE(UU.track.id),rE(EU.duration),rE(EU.size),rE(EU.flags)])},zc=UU=>(JU(UU.currentChunk),xE("tfdt",1,0,[fE(nX(UU.currentChunk.startTimestamp,UU.timescale))])),Bc=UU=>{JU(UU.currentChunk);const pU=UU.currentChunk.samples.map((UU=>UU.timescaleUnitsToNextSample)),aU=UU.currentChunk.samples.map((UU=>UU.size)),EU=UU.currentChunk.samples.map(Ic),cU=UU.currentChunk.samples.map((pU=>nX(pU.timestamp-pU.decodeTimestamp,UU.timescale))),XU=new Set(pU),dU=new Set(aU),HU=new Set(EU),sU=new Set(cU),hU=2===HU.size&&EU[0]!==EU[1],DU=XU.size>1,vU=dU.size>1,AU=!hU&&HU.size>1,nU=sU.size>1||[...sU].some((UU=>0!==UU));let MU=0;return MU|=1,MU|=4*+hU,MU|=256*+DU,MU|=512*+vU,MU|=1024*+AU,MU|=2048*+nU,xE("trun",1,MU,[rE(UU.currentChunk.samples.length),rE(UU.currentChunk.offset-UU.currentChunk.moofOffset||0),hU?rE(EU[0]):[],UU.currentChunk.samples.map(((UU,XU)=>[DU?rE(pU[XU]):[],vU?rE(aU[XU]):[],AU?rE(EU[XU]):[],nU?TE(cU[XU]):[]]))])},uc=UU=>xE("tfra",1,0,[rE(UU.track.id),rE(63),rE(UU.finalizedChunks.length),UU.finalizedChunks.map((pU=>[fE(nX(pU.samples[0].timestamp,UU.timescale)),fE(pU.moofOffset),rE(pU.trafIndex+1),rE(1),rE(1)]))]),Yc=()=>xE("mfro",0,0,[rE(0)]),Nc=()=>ZE("vtte"),Lc=(UU,pU,aU,EU,cU)=>ZE("vttc",void 0,[null!==cU?ZE("vsid",[TE(cU)]):null,null!==aU?ZE("iden",[...dp.encode(aU)]):null,null!==pU?ZE("ctim",[...dp.encode(vE(pU))]):null,null!==EU?ZE("sttg",[...dp.encode(EU)]):null,ZE("payl",[...dp.encode(UU)])]),Gc=UU=>ZE("vtta",[...dp.encode(UU)]),Sc=UU=>{const pU=[],aU=UU.format._options.metadataFormat??"auto",EU=UU.output._metadataTags;if("mdir"===aU||"auto"===aU&&!UU.isQuickTime){const UU=tc(EU);UU&&pU.push(UU)}else if("mdta"===aU){const UU=Jc(EU);UU&&pU.push(UU)}else("udta"===aU||"auto"===aU&&UU.isQuickTime)&&ic(pU,UU.output._metadataTags);return 0===pU.length?null:ZE("udta",void 0,pU)},ic=(UU,pU)=>{for(const{key:aU,value:EU}of qp(pU))switch(aU){case"title":UU.push(jc("\\xa9nam",EU));break;case"description":UU.push(jc("\\xa9des",EU));break;case"artist":UU.push(jc("\\xa9ART",EU));break;case"album":UU.push(jc("\\xa9alb",EU));break;case"albumArtist":UU.push(jc("albr",EU));break;case"genre":UU.push(jc("\\xa9gen",EU));break;case"date":UU.push(jc("\\xa9day",EU.toISOString().slice(0,10)));break;case"comment":UU.push(jc("\\xa9cmt",EU));break;case"lyrics":UU.push(jc("\\xa9lyr",EU));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:Mp(aU)}if(pU.raw)for(const aU in pU.raw){const EU=pU.raw[aU];null==EU||4!==aU.length||UU.some((UU=>UU.type===aU))||("string"===typeof EU?UU.push(jc(aU,EU)):EU instanceof Uint8Array&&UU.push(ZE(aU,Array.from(EU))))}},jc=(UU,pU)=>{const aU=dp.encode(pU);return ZE(UU,[VE(aU.length),VE(UX("und")),Array.from(aU)])},ec={"image/jpeg":13,"image/png":14,"image/bmp":27},Qc=(UU,pU)=>{const aU=[];for(const{key:EU,value:cU}of qp(UU))switch(EU){case"title":aU.push({key:pU?"title":"\\xa9nam",value:yc(cU)});break;case"description":aU.push({key:pU?"description":"\\xa9des",value:yc(cU)});break;case"artist":aU.push({key:pU?"artist":"\\xa9ART",value:yc(cU)});break;case"album":aU.push({key:pU?"album":"\\xa9alb",value:yc(cU)});break;case"albumArtist":aU.push({key:pU?"album_artist":"aART",value:yc(cU)});break;case"comment":aU.push({key:pU?"comment":"\\xa9cmt",value:yc(cU)});break;case"genre":aU.push({key:pU?"genre":"\\xa9gen",value:yc(cU)});break;case"beatsPerMinute":pU||aU.push({key:"tmpo",value:ZE("data",[rE(21),rE(0),VE(cU)])});break;case"lyrics":aU.push({key:pU?"lyrics":"\\xa9lyr",value:yc(cU)});break;case"date":aU.push({key:pU?"date":"\\xa9day",value:yc(cU.toISOString().slice(0,10))});break;case"images":for(const UU of cU)"coverFront"===UU.kind&&aU.push({key:"covr",value:ZE("data",[rE(ec[UU.mimeType]??0),rE(0),Array.from(UU.data)])});break;case"trackNumber":if(pU){const pU=void 0!==UU.tracksTotal?`${cU}/${UU.tracksTotal}`:cU.toString();aU.push({key:"track",value:yc(pU)})}else aU.push({key:"trkn",value:ZE("data",[rE(0),rE(0),VE(0),VE(cU),VE(UU.tracksTotal??0),VE(0)])});break;case"discNumber":pU||aU.push({key:"disc",value:ZE("data",[rE(0),rE(0),VE(0),VE(cU),VE(UU.discsTotal??0),VE(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:Mp(EU)}if(UU.raw)for(const EU in UU.raw){const cU=UU.raw[EU];null==cU||!pU&&4!==EU.length||aU.some((UU=>UU.key===EU))||("string"===typeof cU?aU.push({key:EU,value:yc(cU)}):cU instanceof Uint8Array?aU.push({key:EU,value:ZE("data",[rE(0),rE(0),Array.from(cU)])}):cU instanceof Zp&&aU.push({key:EU,value:ZE("data",[rE(ec[cU.mimeType]??0),rE(0),Array.from(cU.data)])}))}return aU},tc=UU=>{const pU=Qc(UU,!1);return 0===pU.length?null:xE("meta",0,0,void 0,[JE(!1,"mdir","","appl"),ZE("ilst",void 0,pU.map((UU=>ZE(UU.key,void 0,[UU.value]))))])},Jc=UU=>{const pU=Qc(UU,!0);return 0===pU.length?null:ZE("meta",void 0,[JE(!1,"mdta",""),xE("keys",0,0,[rE(pU.length)],pU.map((UU=>ZE("mdta",[...dp.encode(UU.key)])))),ZE("ilst",void 0,pU.map(((UU,pU)=>{const aU=String.fromCharCode(...rE(pU+1));return ZE(aU,void 0,[UU.value])})))])},yc=UU=>ZE("data",[rE(1),rE(0),...dp.encode(UU)]),kc=(UU,pU)=>{switch(UU){case"avc":return pU.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return pU}},oc={avc:UU=>UU.info.decoderConfig&&ZE("avcC",[...Ep(UU.info.decoderConfig.description)]),hevc:UU=>UU.info.decoderConfig&&ZE("hvcC",[...Ep(UU.info.decoderConfig.description)]),vp8:cc,vp9:cc,av1:UU=>ZE("av1C",Qa(UU.info.decoderConfig.codec)),prores:null},gc=(UU,pU,aU)=>{switch(UU){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return pU}if(aU)switch(UU){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(UU){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},mc=(UU,pU)=>{switch(UU){case"aac":case"mp3":case"vorbis":return dc;case"opus":return Dc;case"flac":return vc;case"ac3":return nc;case"eac3":return Mc;case"dts":return Kc}if(pU)switch(UU){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Hc}else switch(UU){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ac}return null},wc={webvtt:"wvtt"},Oc={webvtt:UU=>ZE("vttC",[...dp.encode(UU.info.config.description)])},UX=UU=>{JU(3===UU.length);let pU=0;for(let aU=0;aU<3;aU++)pU<<=5,pU+=UU.charCodeAt(aU)-96;return pU};class pX{constructor(UU,pU){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,UU._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=UU,UU._setMonotonicity(pU),UU._writerAcquired=!0}start(){JU(!this.started),this.target._start(),this.started=!0}write(UU){JU(this.started&&!this.finalized),this.maybeTrackWrites(UU),this.target._write(UU,this.pos),this.pos+=UU.byteLength}seek(UU){this.pos=UU}getPos(){return this.pos}async flush(){return JU(this.started&&!this.finalized),this.target._flush()}async finalize(){JU(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(UU){if(!this.trackedWrites)return;let pU=this.getPos();if(pU<this.trackedStart){if(pU+UU.byteLength<=this.trackedStart)return;UU=UU.subarray(this.trackedStart-pU),pU=0}const aU=pU+UU.byteLength-this.trackedStart;let EU=this.trackedWrites.byteLength;for(;EU<aU;)EU*=2;if(EU!==this.trackedWrites.byteLength){const UU=new Uint8Array(EU);UU.set(this.trackedWrites,0),this.trackedWrites=UU}this.trackedWrites.set(UU,pU-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,pU+UU.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const UU={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,UU}}aU(10);class aX extends Pp{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(UU){!1!==this._monotonicity&&(this._monotonicity=UU)}_dispatchWrite(UU,pU){this.onwrite?.(UU,pU),this._emit("write",{start:UU,end:pU})}slice(UU){if(!Number.isInteger(UU)||UU<0)throw new TypeError("offset must be a non-negative integer.");return new HX(this,UU)}}const EX=65536,cX=2**32;class XX extends aX{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!UU||"object"!==typeof UU)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==UU.onFinalize&&"function"!==typeof UU.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=UU,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(EX,{maxByteLength:cX})}catch{this._buffer=new ArrayBuffer(EX),this._supportsResize=!1}else this._buffer=new ArrayBuffer(EX);this._bytes=new Uint8Array(this._buffer)}_ensureSize(UU){let pU=this._buffer.byteLength;for(;pU<UU;)pU*=2;if(pU!==this._buffer.byteLength){if(pU>cX)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(pU);else{const UU=new ArrayBuffer(pU),aU=new Uint8Array(UU);aU.set(this._bytes,0),this._buffer=UU,this._bytes=aU}}}_start(){}_write(UU,pU){this._ensureSize(pU+UU.byteLength),this._bytes.set(UU,pU),this._maxPos=Math.max(this._maxPos,pU+UU.byteLength),this._dispatchWrite(pU,pU+UU.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(UU,pU){return this._bytes.slice(UU,pU)}}class dX extends aX{_start(){}_write(UU,pU){this._dispatchWrite(pU,pU+UU.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class HX extends aX{constructor(UU,pU){super(),this._baseTarget=UU,this._offset=pU}_start(){}_write(UU,pU){this._baseTarget._write(UU,this._offset+pU),this._dispatchWrite(pU,pU+UU.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(UU){super._setMonotonicity(UU),this._baseTarget._setMonotonicity(UU)}}class sX{constructor(UU,pU){if(this.rootPath=UU,this.getTarget=pU,"string"!==typeof UU)throw new TypeError("rootPath must be a string.");if("function"!==typeof pU)throw new TypeError("getTarget must be a function.")}}const hX=UU=>{const pU=UU.filePos,aU=dE(UU,9),EU=new Yp(aU);if(4095!==EU.readBits(12))return null;EU.skipBits(1);if(0!==EU.readBits(2))return null;const cU=EU.readBits(1),XU=EU.readBits(2)+1,dU=EU.readBits(4);if(15===dU)return null;EU.skipBits(1);const HU=EU.readBits(3);if(0===HU)throw new Error("ADTS frames with channel configuration 0 are not supported.");EU.skipBits(1),EU.skipBits(1),EU.skipBits(1),EU.skipBits(1);const sU=EU.readBits(13);EU.skipBits(11);const hU=EU.readBits(2)+1;if(1!==hU)throw new Error("ADTS frames with more than one AAC frame are not supported.");let DU=null;return 1===cU?UU.filePos-=2:DU=EU.readBits(16),{objectType:XU,samplingFrequencyIndex:dU,channelConfiguration:HU,frameLength:sU,numberOfAacFrames:hU,crcCheck:DU,startPos:pU}},DX=UU=>{let pU=(UU.hasVideo?"video/":UU.hasAudio?"audio/":"application/")+(UU.isQuickTime?"quicktime":"mp4");if(UU.codecStrings.length>0){pU+=`; codecs="${[...new Set(UU.codecStrings)].join(", ")}"`}return pU},vX=57600,AX=UU=>{const pU={},aU=UU.track;return void 0!==aU.metadata.name&&(pU.name=aU.metadata.name),pU},nX=function(UU,pU){const aU=UU*pU;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(aU):aU},MX=UU=>{if(0===UU.samples.length)return 0;let pU=1/0,aU=-1/0;for(let EU=0;EU<UU.samples.length;EU++){const cU=UU.samples[EU];cU.timestamp<pU&&(pU=cU.timestamp),cU.timestamp+cU.duration>aU&&(aU=cU.timestamp+cU.duration)}return pU===1/0?0:aU-pU};class KX extends hE{constructor(UU,pU){super(UU),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new XX,this.auxWriter=new pX(this.auxTarget,!1),this.auxBoxWriter=new AE(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=np(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=pU,this.formatOptions={...pU._options},this.isQuickTime=pU instanceof SX,this.isCmaf=pU instanceof GX,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(pU instanceof GX?1/0:1),this.auxWriter.start()}async start(){const UU=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((UU=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:UU instanceof XX)),this.boxWriter=new AE(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof XX&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const UU=await this.output._getInitTarget(),pU=new pX(UU,!0);pU.start(),this.initWriter=pU,this.initBoxWriter=new AE(pU)}const pU=this.output.tracks.some((UU=>UU.isVideoTrack()&&"avc"===UU.source._codec));{const UU=this.initBoxWriter??this.boxWriter;if(JU(UU),this.formatOptions.onFtyp&&UU.writer.startTrackingWrites(),UU.writeBox(zE({isQuickTime:this.isQuickTime,holdsAvc:pU,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:pU,start:aU}=UU.writer.stopTrackingWrites();this.formatOptions.onFtyp(pU,aU)}this.ftypSize=UU.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const aU of this.output.tracks)if(void 0===aU.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(JU(this.writer),JU(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=YE(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const aU of this.output.tracks)aU.isVideoTrack()&&aU.metadata.decoderConfig?this.getVideoTrackData(aU,aU.metadata.primingPacket??null,{decoderConfig:aU.metadata.decoderConfig}):aU.isAudioTrack()&&aU.metadata.decoderConfig&&this.getAudioTrackData(aU,aU.metadata.primingPacket??null,{decoderConfig:aU.metadata.decoderConfig});UU()}allTracksAreKnown(){for(const UU of this.output.tracks)if(!UU.source._closed&&!this.trackDatas.some((pU=>pU.track===UU)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const UU=this.trackDatas.map((UU=>{if("video"===UU.type)return UU.info.decoderConfig.codec;if("audio"===UU.type)return UU.info.decoderConfig.codec;return{webvtt:"wvtt"}[UU.track.source._codec]}));return DX({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((UU=>"video"===UU.type)),hasAudio:this.trackDatas.some((UU=>"audio"===UU.type)),codecStrings:UU})}getVideoTrackData(UU,pU,aU){const EU=this.trackDatas.find((pU=>pU.track===UU));if(EU)return EU;Oa(aU,UU.source._codec),JU(aU),JU(aU.decoderConfig);const cU={...aU.decoderConfig};JU(void 0!==cU.codedWidth),JU(void 0!==cU.codedHeight);let XU=!1;if("avc"!==UU.source._codec||cU.description){if("hevc"===UU.source._codec&&!cU.description){if(!pU)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const UU=Ha(pU.data);if(!UU)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");cU.description=Ka(UU),XU=!0}}else{if(!pU)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const UU=Ua(pU.data);if(!UU)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");cU.description=pa(UU),XU=!0}const dU=Tp(1/(UU.metadata.frameRate??vX),1e6).den,HU=cU.displayAspectWidth,sU=cU.displayAspectHeight,hU=void 0===HU||void 0===sU?{num:1,den:1}:Rp({num:HU*cU.codedHeight,den:sU*cU.codedWidth}),DU="ap4h"===cU.codec||"ap4x"===cU.codec,vU={muxer:this,track:UU,type:"video",info:{width:cU.codedWidth,height:cU.codedHeight,pixelAspectRatio:hU,decoderConfig:cU,requiresAnnexBTransformation:XU,hasAlphaChannel:DU},timescale:dU,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0};return this.trackDatas.push(vU),this.trackDatas.sort(((UU,pU)=>UU.track.id-pU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),vU}getAudioTrackData(UU,pU,aU){const EU=this.trackDatas.find((pU=>pU.track===UU));if(EU)return EU;pE(aU,UU.source._codec),JU(aU),JU(aU.decoderConfig);const cU={...aU.decoderConfig};let XU=!1;if("aac"===UU.source._codec&&!cU.description){if(!pU)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const UU=hX(cE.tempFromBytes(pU.data));if(!UU)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const aU=Np[UU.samplingFrequencyIndex],EU=Lp[UU.channelConfiguration];if(void 0===aU||void 0===EU)throw new Error("Invalid ADTS frame header.");cU.description=Gp({objectType:UU.objectType,outputSampleRate:aU,outputNumberOfChannels:EU}),XU=!0}if(!pU){if("ac3"===UU.source._codec||"eac3"===UU.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===UU.source._codec)throw new Error("DTS requires a priming packet.")}const dU={muxer:this,track:UU,type:"audio",info:{numberOfChannels:aU.decoderConfig.numberOfChannels,sampleRate:aU.decoderConfig.sampleRate,decoderConfig:cU,requiresPcmTransformation:!this.isFragmented&&Na.includes(UU.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:XU,primingPacket:pU},timescale:cU.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0};return this.trackDatas.push(dU),this.trackDatas.sort(((UU,pU)=>UU.track.id-pU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),dU}getSubtitleTrackData(UU,pU){const aU=this.trackDatas.find((pU=>pU.track===UU));if(aU)return aU;aE(pU),JU(pU),JU(pU.config);const EU={muxer:this,track:UU,type:"subtitle",info:{config:pU.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:UU.source._nominalBitrate??UU.metadata.averageBitrate??0,maxBitrate:UU.source._nominalBitrate??UU.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(EU),this.trackDatas.sort(((UU,pU)=>UU.track.id-pU.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),EU}async addEncodedVideoPacket(UU,pU,aU){const EU=await this.mutex.acquire();try{const EU=this.getVideoTrackData(UU,pU,aU);let cU=pU.data;if(EU.info.requiresAnnexBTransformation){const UU=[...gp(cU)].map((UU=>cU.subarray(UU.offset,UU.offset+UU.length)));if(0===UU.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");cU=Op(UU,4)}this.validateTimestamp(EU.track,pU.timestamp,"key"===pU.type);const XU=this.createSampleForTrack(EU,cU,pU.timestamp,pU.duration,pU.type);await this.registerSample(EU,XU)}finally{EU()}}async addEncodedAudioPacket(UU,pU,aU){const EU=await this.mutex.acquire();try{const EU=this.getAudioTrackData(UU,pU,aU);let cU=pU.data;if(EU.info.requiresAdtsStripping){const UU=hX(cE.tempFromBytes(cU));if(!UU)throw new Error("Expected ADTS frame, didn\'t get one.");const pU=null===UU.crcCheck?7:9;cU=cU.subarray(pU)}this.validateTimestamp(EU.track,pU.timestamp,"key"===pU.type);let XU=pU.timestamp,dU=pU.duration;if(EU.info.requiresPcmTransformation){const UU=Ja(EU.info.decoderConfig.codec).sampleSize*EU.info.numberOfChannels;if(dU=cU.byteLength/UU/EU.info.sampleRate,null!==EU.info.expectedNextPcmPacketTimestamp){const UU=XU-EU.info.expectedNextPcmPacketTimestamp;if(UU<.01)XU=EU.info.expectedNextPcmPacketTimestamp;else{const pU=await this.padWithSilence(EU,EU.info.expectedNextPcmPacketTimestamp,UU);XU=EU.info.expectedNextPcmPacketTimestamp+pU}}EU.info.expectedNextPcmPacketTimestamp=XU+dU}const HU=this.createSampleForTrack(EU,cU,XU,dU,pU.type);await this.registerSample(EU,HU)}finally{EU()}}async padWithSilence(UU,pU,aU){const EU=nX(aU,UU.timescale);if(aU=EU/UU.timescale,EU>0){const{sampleSize:cU,silentValue:XU}=Ja(UU.info.decoderConfig.codec),dU=EU*UU.info.numberOfChannels,HU=new Uint8Array(cU*dU).fill(XU),sU=this.createSampleForTrack(UU,new Uint8Array(HU.buffer),pU,aU,"key");await this.registerSample(UU,sU)}return aU}async addSubtitleCue(UU,pU,aU){const EU=await this.mutex.acquire();try{const EU=this.getSubtitleTrackData(UU,aU);this.validateTimestamp(EU.track,pU.timestamp,!0),"webvtt"===UU.source._codec&&(EU.cueQueue.push(pU),await this.processWebVTTCues(EU,pU.timestamp))}finally{EU()}}async processWebVTTCues(UU,pU){for(;UU.cueQueue.length>0;){UU.lastCueEndTimestamp??=Math.min(0,UU.cueQueue[0].timestamp);const aU=new Set([]);for(const sU of UU.cueQueue)JU(sU.timestamp<=pU),JU(UU.lastCueEndTimestamp<=sU.timestamp+sU.duration),aU.add(Math.max(sU.timestamp,UU.lastCueEndTimestamp)),aU.add(sU.timestamp+sU.duration);const EU=[...aU].sort(((UU,pU)=>UU-pU)),cU=EU[0],XU=EU[1]??cU;if(pU<XU)break;if(UU.lastCueEndTimestamp<cU){this.auxWriter.seek(0);const pU=Nc();this.auxBoxWriter.writeBox(pU);const aU=this.auxTarget._getSlice(0,this.auxWriter.getPos()),EU=this.createSampleForTrack(UU,aU,UU.lastCueEndTimestamp,cU-UU.lastCueEndTimestamp,"key");await this.registerSample(UU,EU),UU.lastCueEndTimestamp=cU}this.auxWriter.seek(0);for(let pU=0;pU<UU.cueQueue.length;pU++){const aU=UU.cueQueue[pU];if(aU.timestamp>=XU)break;DE.lastIndex=0;const EU=DE.test(aU.text),dU=aU.timestamp+aU.duration;let HU=UU.cueToSourceId.get(aU);if(void 0===HU&&XU<dU&&(HU=UU.nextSourceId++,UU.cueToSourceId.set(aU,HU)),aU.notes){const UU=Gc(aU.notes);this.auxBoxWriter.writeBox(UU)}const sU=Lc(aU.text,EU?cU:null,aU.identifier??null,aU.settings??null,HU??null);this.auxBoxWriter.writeBox(sU),dU===XU&&UU.cueQueue.splice(pU--,1)}const dU=this.auxTarget._getSlice(0,this.auxWriter.getPos()),HU=this.createSampleForTrack(UU,dU,cU,XU-cU,"key");await this.registerSample(UU,HU),UU.lastCueEndTimestamp=XU}}createSampleForTrack(UU,pU,aU,EU,cU){return{timestamp:aU,decodeTimestamp:aU,duration:EU,data:pU,size:pU.byteLength,type:cU,timescaleUnitsToNextSample:nX(EU,UU.timescale)}}processTimestamps(UU,pU){if(0===UU.timestampProcessingQueue.length)return;if("audio"===UU.type&&UU.info.requiresPcmTransformation){JU(!this.isFragmented),UU.startTimestampOffset??=UU.timestampProcessingQueue[0].timestamp;let pU=0;for(let aU=0;aU<UU.timestampProcessingQueue.length;aU++){const EU=UU.timestampProcessingQueue[aU];pU+=nX(EU.duration,UU.timescale)}if(0===UU.timeToSampleTable.length)UU.timeToSampleTable.push({sampleCount:pU,sampleDelta:1});else{OU(UU.timeToSampleTable).sampleCount+=pU}return void(UU.timestampProcessingQueue.length=0)}const aU=UU.timestampProcessingQueue.map((UU=>UU.timestamp)).sort(((UU,pU)=>UU-pU));this.isFragmented?UU.startTimestampOffset??=Math.min(aU[0],0):UU.startTimestampOffset??=aU[0];for(let EU=0;EU<UU.timestampProcessingQueue.length;EU++){const pU=UU.timestampProcessingQueue[EU];pU.decodeTimestamp=aU[EU];const cU=nX(pU.timestamp-pU.decodeTimestamp,UU.timescale),XU=nX(pU.duration,UU.timescale);if(null!==UU.lastTimescaleUnits){JU(UU.lastSample);const aU=nX(pU.decodeTimestamp,UU.timescale,!1),EU=Math.round(aU-UU.lastTimescaleUnits);if(JU(EU>=0),UU.lastTimescaleUnits+=EU,UU.lastSample.timescaleUnitsToNextSample=EU,!this.isFragmented){let pU=OU(UU.timeToSampleTable);if(JU(pU),1===pU.sampleCount){pU.sampleDelta=EU;const aU=UU.timeToSampleTable[UU.timeToSampleTable.length-2];aU&&aU.sampleDelta===EU&&(aU.sampleCount++,UU.timeToSampleTable.pop(),pU=aU)}else pU.sampleDelta!==EU&&(pU.sampleCount--,UU.timeToSampleTable.push(pU={sampleCount:1,sampleDelta:EU}));pU.sampleDelta===XU?pU.sampleCount++:UU.timeToSampleTable.push({sampleCount:1,sampleDelta:XU});const aU=OU(UU.compositionTimeOffsetTable);JU(aU),aU.sampleCompositionTimeOffset===cU?aU.sampleCount++:UU.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:cU})}}else UU.lastTimescaleUnits=nX(pU.decodeTimestamp,UU.timescale,!1),this.isFragmented||(UU.timeToSampleTable.push({sampleCount:1,sampleDelta:XU}),UU.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:cU}));UU.lastSample=pU}if(UU.timestampProcessingQueue.length=0,JU(UU.lastSample),JU(null!==UU.lastTimescaleUnits),void 0!==pU&&0===UU.lastSample.timescaleUnitsToNextSample){JU("key"===pU.type);const aU=nX(pU.timestamp,UU.timescale,!1),EU=Math.round(aU-UU.lastTimescaleUnits);UU.lastSample.timescaleUnitsToNextSample=EU}}async registerSample(UU,pU){"key"===pU.type&&this.processTimestamps(UU,pU),UU.timestampProcessingQueue.push(pU),this.isFragmented?(UU.sampleQueue.push(pU),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(UU,pU):await this.addSampleToTrack(UU,pU)}async addSampleToTrack(UU,pU){if(!this.isFragmented&&(UU.samples.push(pU),"reserve"===this.fastStart)){const pU=UU.track.metadata.maximumPacketCount;if(JU(void 0!==pU),UU.samples.length>pU)throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${pU}). Either add less packets or increase the maximum packet count.`)}let aU=!1;if(UU.currentChunk){UU.currentChunk.startTimestamp=Math.min(UU.currentChunk.startTimestamp,pU.timestamp);const EU=pU.timestamp-UU.currentChunk.startTimestamp;if(this.isFragmented){const cU=this.trackDatas.every((aU=>{if(UU===aU)return"key"===pU.type;const EU=aU.sampleQueue[0];return EU?"key"===EU.type:aU.closed}));EU>=this.minimumFragmentDuration&&cU&&pU.timestamp>this.maxWrittenTimestamp&&(aU=!0,await this.finalizeFragment())}else aU=EU>=.5}else aU=!0;aU&&(UU.currentChunk&&await this.finalizeCurrentChunk(UU),UU.currentChunk={startTimestamp:pU.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),JU(UU.currentChunk),UU.currentChunk.samples.push(pU),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,pU.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,pU.timestamp+pU.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,pU.timestamp))}async finalizeCurrentChunk(UU){if(JU(!this.isFragmented),JU(this.writer),!UU.currentChunk)return;UU.finalizedChunks.push(UU.currentChunk),this.finalizedChunks.push(UU.currentChunk);let pU=UU.currentChunk.samples.length;if("audio"===UU.type&&UU.info.requiresPcmTransformation&&(pU=UU.currentChunk.samples.reduce(((pU,aU)=>pU+nX(aU.duration,UU.timescale)),0)),0!==UU.compactlyCodedChunkTable.length&&OU(UU.compactlyCodedChunkTable).samplesPerChunk===pU||UU.compactlyCodedChunkTable.push({firstChunk:UU.finalizedChunks.length,samplesPerChunk:pU}),"in-memory"!==this.fastStart){UU.currentChunk.offset=this.writer.getPos();for(const pU of UU.currentChunk.samples)JU(pU.data),this.writer.write(pU.data),pU.data=null;await this.writer.flush()}else UU.currentChunk.offset=0}async interleaveSamples(){let UU=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(JU(this.isFragmented),UU||this.allTracksAreKnown())UU:for(;;){let pU=null,aU=1/0;for(const cU of this.trackDatas){if(!UU&&0===cU.sampleQueue.length&&!cU.closed)break UU;cU.sampleQueue.length>0&&cU.sampleQueue[0].timestamp<aU&&(pU=cU,aU=cU.sampleQueue[0].timestamp)}if(!pU)break;const EU=pU.sampleQueue.shift();await this.addSampleToTrack(pU,EU)}}async finalizeFragment(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(JU(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const UU=this.initBoxWriter??this.boxWriter;JU(UU),this.formatOptions.onMoov&&UU.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const pU=NE(this);if(UU.writeBox(pU),this.formatOptions.onMoov){const{data:pU,start:aU}=UU.writer.stopTrackingWrites();this.formatOptions.onMoov(pU,aU)}if(this.isCmaf){JU(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new AE(this.writer);const UU=this.boxWriter.measureBox(BE()),pU=this.boxWriter.measureBox(uE(this,0));this.segmentHeaderSize=UU+pU,this.writer.seek(this.segmentHeaderSize)}}JU(this.writer),JU(this.boxWriter);const pU=this.trackDatas.filter((UU=>UU.currentChunk));if(0===pU.length)return void(UU&&await this.writer.flush());const aU=this.nextFragmentNumber++,EU=Fc(aU,pU),cU=this.writer.getPos(),XU=cU+this.boxWriter.measureBox(EU);let dU=XU+8,HU=1/0;for(let AU=0;AU<pU.length;AU++){const UU=pU[AU];JU(UU.currentChunk),JU(null!==UU.startTimestampOffset),UU.currentChunk.offset=dU,UU.currentChunk.moofOffset=cU,UU.currentChunk.trafIndex=AU,UU.currentChunk.startTimestamp-=UU.startTimestampOffset;for(const pU of UU.currentChunk.samples)dU+=pU.size,pU.timestamp-=UU.startTimestampOffset,pU.decodeTimestamp-=UU.startTimestampOffset;HU=Math.min(HU,UU.currentChunk.startTimestamp)}const sU=dU-XU,hU=sU>=2**32;if(hU)for(const AU of pU)AU.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const DU=Fc(aU,pU);if(this.boxWriter.writeBox(DU),this.formatOptions.onMoof){const{data:UU,start:pU}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(UU,pU,HU)}JU(this.writer.getPos()===XU),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const vU=YE(hU);vU.size=sU,this.boxWriter.writeBox(vU),this.writer.seek(XU+(hU?16:8));for(const AU of pU)for(const UU of AU.currentChunk.samples)this.writer.write(UU.data),UU.data=null;if(this.formatOptions.onMdat){const{data:UU,start:pU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,pU)}for(const AU of pU)AU.finalizedChunks.push(AU.currentChunk),this.finalizedChunks.push(AU.currentChunk),AU.currentChunk=null;UU&&await this.writer.flush()}async registerSampleFastStartReserve(UU,pU){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(UU,pU)):UU.sampleQueue.push(pU)}async createFastStartReserveMdat(){JU(this.writer),JU(this.boxWriter),this.ensureOneEnabledTrack();const UU=NE(this),pU=this.boxWriter.measureBox(UU)+this.computeSampleTableSizeUpperBound()+4096;JU(null!==this.ftypSize),this.writer.seek(this.ftypSize+pU),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=YE(!0),this.boxWriter.writeBox(this.mdat);for(const aU of this.trackDatas){for(const UU of aU.sampleQueue)await this.addSampleToTrack(aU,UU);aU.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){JU("reserve"===this.fastStart);let UU=0;for(const pU of this.trackDatas){const aU=pU.track.metadata.maximumPacketCount;JU(void 0!==aU),UU+=8*Math.ceil(2/3*aU),UU+=4*aU,UU+=8*Math.ceil(2/3*aU),UU+=12*Math.ceil(2/3*aU),UU+=4*aU,UU+=8*aU}return UU}async onTrackClose(UU){const pU=await this.mutex.acquire(),aU=this.trackDatas.find((pU=>pU.track===UU));aU&&(aU.closed=!0,"subtitle"===aU.type&&"webvtt"===UU.source._codec&&await this.processWebVTTCues(aU,1/0),this.processTimestamps(aU)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),pU()}ensureOneEnabledTrack(){for(const UU of["video","audio","subtitle"]){const pU=this.trackDatas.filter((pU=>pU.type===UU));if(0===pU.length)continue;if(!pU.some((UU=>!1!==UU.track.metadata.disposition?.default))){const UU=pU[0];UU.track.metadata.disposition={...UU.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){JU(this.isFragmented);const UU=await this.mutex.acquire();try{for(const UU of this.trackDatas)"subtitle"===UU.type&&"webvtt"===UU.track.source._codec&&await this.processWebVTTCues(UU,1/0),this.processTimestamps(UU);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{UU()}}async finalize(){const UU=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const aU of this.trackDatas)aU.closed=!0,"subtitle"===aU.type&&"webvtt"===aU.track.source._codec&&await this.processWebVTTCues(aU,1/0),this.processTimestamps(aU);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const aU of this.trackDatas){await this.finalizeCurrentChunk(aU);const UU=MX(aU);if(UU>0){let pU=0;for(const UU of aU.samples)pU+=UU.size;aU.avgBitrate=Math.round(8*pU/UU)}else aU.avgBitrate=0;let pU=0,EU=0,cU=0;for(let XU=0;XU<aU.samples.length;XU++){const UU=aU.samples[XU];for(EU+=UU.size;UU.decodeTimestamp-aU.samples[pU].decodeTimestamp>=1;)EU-=aU.samples[pU].size,pU++;cU=Math.max(cU,EU)}if(aU.maxBitrate=8*cU,null!==aU.startTimestampOffset)for(let XU=0;XU<aU.samples.length;XU++){const UU=aU.samples[XU];UU.timestamp-=aU.startTimestampOffset,UU.decodeTimestamp-=aU.startTimestampOffset}}if(JU(this.writer),JU(this.boxWriter),"in-memory"===this.fastStart){let UU;this.mdat=YE(!1);for(let aU=0;aU<2;aU++){const pU=NE(this),aU=this.boxWriter.measureBox(pU);UU=this.boxWriter.measureBox(this.mdat);let EU=this.writer.getPos()+aU+UU;for(const cU of this.finalizedChunks){cU.offset=EU;for(const{data:pU}of cU.samples)JU(pU),EU+=pU.byteLength,UU+=pU.byteLength}if(EU<2**32)break;UU>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const pU=NE(this);if(this.boxWriter.writeBox(pU),this.formatOptions.onMoov){const{data:UU,start:pU}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(UU,pU)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=UU,this.boxWriter.writeBox(this.mdat);for(const aU of this.finalizedChunks)for(const UU of aU.samples)JU(UU.data),this.writer.write(UU.data),UU.data=null;if(this.formatOptions.onMdat){const{data:UU,start:pU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,pU)}}else if(this.isFragmented)if(this.isCmaf){const UU=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(BE()),this.boxWriter.writeBox(uE(this,UU))}else{const UU=this.writer.getPos(),aU=(pU=this.trackDatas,ZE("mfra",void 0,[...pU.map(uc),Yc()]));this.boxWriter.writeBox(aU);const EU=this.writer.getPos()-UU;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(EU)}else{JU(this.mdat);const UU=this.boxWriter.offsets.get(this.mdat);JU(void 0!==UU);const pU=this.writer.getPos()-UU;if(this.mdat.size=pU,this.mdat.largeSize=pU>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:UU,start:pU}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(UU,pU)}const aU=NE(this);if("reserve"===this.fastStart){JU(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(aU);const UU=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:UU})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(aU);if(this.formatOptions.onMoov){const{data:UU,start:pU}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(UU,pU)}}var pU;UU()}}var VX;!function(UU){UU[UU.EBML=440786851]="EBML",UU[UU.EBMLVersion=17030]="EBMLVersion",UU[UU.EBMLReadVersion=17143]="EBMLReadVersion",UU[UU.EBMLMaxIDLength=17138]="EBMLMaxIDLength",UU[UU.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",UU[UU.DocType=17026]="DocType",UU[UU.DocTypeVersion=17031]="DocTypeVersion",UU[UU.DocTypeReadVersion=17029]="DocTypeReadVersion",UU[UU.Void=236]="Void",UU[UU.Segment=408125543]="Segment",UU[UU.SeekHead=290298740]="SeekHead",UU[UU.Seek=19899]="Seek",UU[UU.SeekID=21419]="SeekID",UU[UU.SeekPosition=21420]="SeekPosition",UU[UU.Duration=17545]="Duration",UU[UU.Info=357149030]="Info",UU[UU.TimestampScale=2807729]="TimestampScale",UU[UU.MuxingApp=19840]="MuxingApp",UU[UU.WritingApp=22337]="WritingApp",UU[UU.Tracks=374648427]="Tracks",UU[UU.TrackEntry=174]="TrackEntry",UU[UU.TrackNumber=215]="TrackNumber",UU[UU.TrackUID=29637]="TrackUID",UU[UU.TrackType=131]="TrackType",UU[UU.FlagEnabled=185]="FlagEnabled",UU[UU.FlagDefault=136]="FlagDefault",UU[UU.FlagForced=21930]="FlagForced",UU[UU.FlagOriginal=21934]="FlagOriginal",UU[UU.FlagHearingImpaired=21931]="FlagHearingImpaired",UU[UU.FlagVisualImpaired=21932]="FlagVisualImpaired",UU[UU.FlagCommentary=21935]="FlagCommentary",UU[UU.FlagLacing=156]="FlagLacing",UU[UU.Name=21358]="Name",UU[UU.Language=2274716]="Language",UU[UU.LanguageBCP47=2274717]="LanguageBCP47",UU[UU.CodecID=134]="CodecID",UU[UU.CodecPrivate=25506]="CodecPrivate",UU[UU.CodecDelay=22186]="CodecDelay",UU[UU.SeekPreRoll=22203]="SeekPreRoll",UU[UU.DefaultDuration=2352003]="DefaultDuration",UU[UU.Video=224]="Video",UU[UU.PixelWidth=176]="PixelWidth",UU[UU.PixelHeight=186]="PixelHeight",UU[UU.DisplayWidth=21680]="DisplayWidth",UU[UU.DisplayHeight=21690]="DisplayHeight",UU[UU.DisplayUnit=21682]="DisplayUnit",UU[UU.AlphaMode=21440]="AlphaMode",UU[UU.Audio=225]="Audio",UU[UU.SamplingFrequency=181]="SamplingFrequency",UU[UU.Channels=159]="Channels",UU[UU.BitDepth=25188]="BitDepth",UU[UU.SimpleBlock=163]="SimpleBlock",UU[UU.BlockGroup=160]="BlockGroup",UU[UU.Block=161]="Block",UU[UU.BlockAdditions=30113]="BlockAdditions",UU[UU.BlockMore=166]="BlockMore",UU[UU.BlockAdditional=165]="BlockAdditional",UU[UU.BlockAddID=238]="BlockAddID",UU[UU.BlockDuration=155]="BlockDuration",UU[UU.ReferenceBlock=251]="ReferenceBlock",UU[UU.Cluster=524531317]="Cluster",UU[UU.Timestamp=231]="Timestamp",UU[UU.Cues=475249515]="Cues",UU[UU.CuePoint=187]="CuePoint",UU[UU.CueTime=179]="CueTime",UU[UU.CueTrackPositions=183]="CueTrackPositions",UU[UU.CueTrack=247]="CueTrack",UU[UU.CueClusterPosition=241]="CueClusterPosition",UU[UU.Colour=21936]="Colour",UU[UU.MatrixCoefficients=21937]="MatrixCoefficients",UU[UU.TransferCharacteristics=21946]="TransferCharacteristics",UU[UU.Primaries=21947]="Primaries",UU[UU.Range=21945]="Range",UU[UU.Projection=30320]="Projection",UU[UU.ProjectionType=30321]="ProjectionType",UU[UU.ProjectionPoseYaw=30323]="ProjectionPoseYaw",UU[UU.ProjectionPosePitch=30324]="ProjectionPosePitch",UU[UU.ProjectionPoseRoll=30325]="ProjectionPoseRoll",UU[UU.Attachments=423732329]="Attachments",UU[UU.AttachedFile=24999]="AttachedFile",UU[UU.FileDescription=18046]="FileDescription",UU[UU.FileName=18030]="FileName",UU[UU.FileMediaType=18016]="FileMediaType",UU[UU.FileData=18012]="FileData",UU[UU.FileUID=18094]="FileUID",UU[UU.Chapters=272869232]="Chapters",UU[UU.Tags=307544935]="Tags",UU[UU.Tag=29555]="Tag",UU[UU.Targets=25536]="Targets",UU[UU.TargetTypeValue=26826]="TargetTypeValue",UU[UU.TargetType=25546]="TargetType",UU[UU.TagTrackUID=25541]="TagTrackUID",UU[UU.TagEditionUID=25545]="TagEditionUID",UU[UU.TagChapterUID=25540]="TagChapterUID",UU[UU.TagAttachmentUID=25542]="TagAttachmentUID",UU[UU.SimpleTag=26568]="SimpleTag",UU[UU.TagName=17827]="TagName",UU[UU.TagLanguage=17530]="TagLanguage",UU[UU.TagString=17543]="TagString",UU[UU.TagBinary=17541]="TagBinary",UU[UU.ContentEncodings=28032]="ContentEncodings",UU[UU.ContentEncoding=25152]="ContentEncoding",UU[UU.ContentEncodingOrder=20529]="ContentEncodingOrder",UU[UU.ContentEncodingScope=20530]="ContentEncodingScope",UU[UU.ContentCompression=20532]="ContentCompression",UU[UU.ContentCompAlgo=16980]="ContentCompAlgo",UU[UU.ContentCompSettings=16981]="ContentCompSettings",UU[UU.ContentEncryption=20533]="ContentEncryption"}(VX||(VX={}));VX.EBML,VX.Segment,VX.SeekHead,VX.Info,VX.Cluster,VX.Tracks,VX.Cues,VX.Attachments,VX.Chapters,VX.Tags;const bX=new Uint32Array(256);for(let Dd=0;Dd<256;Dd++){let UU=Dd<<24;for(let pU=0;pU<8;pU++)UU=2147483648&UU?UU<<1^79764919:UU<<1;bX[Dd]=UU>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const CX=new Uint32Array(256);for(let Dd=0;Dd<256;Dd++){let UU=Dd<<24;for(let pU=0;pU<8;pU++)UU=2147483648&UU?UU<<1^79764919:UU<<1;CX[Dd]=UU>>>0&4294967295}const rX=UU=>{let pU=4294967295;for(let aU=0;aU<UU.length;aU++){const EU=UU[aU];pU=(pU<<8^CX[pU>>>24^EU])>>>0}return pU},TX=new Uint8Array(16);{const UU=cp(TX);TX[0]=0,UU.setUint16(1,45069,!1),UU.setUint16(3,1,!1),TX[5]=193,TX[6]=0,TX[7]=0,UU.setUint16(8,1,!1),UU.setUint16(10,61440,!1),UU.setUint32(12,rX(TX.subarray(0,12)),!1)}const fX=new Uint8Array(0);class WX{constructor(UU,pU,aU,EU){let cU=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,XU=arguments.length>5?arguments[5]:void 0,dU=arguments.length>6?arguments[6]:void 0;if(this.data=UU,this.type=pU,this.timestamp=aU,this.duration=EU,this.sequenceNumber=cU,UU===fX&&void 0===XU)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===XU&&(XU=UU.byteLength),!(UU instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==pU&&"delta"!==pU)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(aU))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(EU)||EU<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(cU))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(XU)||XU<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==dU&&("object"!==typeof dU||!dU))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==dU?.alpha&&!(dU.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==dU?.alphaByteLength&&(!Number.isInteger(dU.alphaByteLength)||dU.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=XU,this.sideData=dU??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===fX}get microsecondTimestamp(){return Math.trunc(rp*this.timestamp)}get microsecondDuration(){return Math.trunc(rp*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:UU,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(UU,pU){if(!(UU instanceof EncodedVideoChunk||UU instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const aU=new Uint8Array(UU.byteLength);return UU.copyTo(aU),new WX(aU,UU.type,UU.timestamp/1e6,(UU.duration??0)/1e6,void 0,void 0,pU)}clone(UU){if(void 0!==UU&&("object"!==typeof UU||null===UU))throw new TypeError("options, when provided, must be an object.");if(void 0!==UU?.data&&!(UU.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==UU?.type&&"key"!==UU.type&&"delta"!==UU.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==UU?.timestamp&&!Number.isFinite(UU.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==UU?.duration&&!Number.isFinite(UU.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==UU?.sequenceNumber&&!Number.isFinite(UU.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==UU?.sideData&&("object"!==typeof UU.sideData||null===UU.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new WX(UU?.data??this.data,UU?.type??this.type,UU?.timestamp??this.timestamp,UU?.duration??this.duration,UU?.sequenceNumber??this.sequenceNumber,this.byteLength,UU?.sideData??this.sideData)}}var qX;!function(UU){UU[UU.PCM=1]="PCM",UU[UU.IEEE_FLOAT=3]="IEEE_FLOAT",UU[UU.ALAW=6]="ALAW",UU[UU.MULAW=7]="MULAW",UU[UU.EXTENSIBLE=65534]="EXTENSIBLE"}(qX||(qX={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let lX=-1/0,RX=-1/0,FX=null;"undefined"!==typeof FinalizationRegistry&&(FX=new FinalizationRegistry((UU=>{const pU=performance.now();"video"===UU.type?(pU-lX>=1e3&&(Qp._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),lX=pU),"undefined"!==typeof VideoFrame&&UU.data instanceof VideoFrame&&UU.data.close()):(pU-RX>=1e3&&(Qp._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),RX=pU),"undefined"!==typeof AudioData&&UU.data instanceof AudioData&&UU.data.close())})));const PX=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(PX);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class IX{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(UU){}close(){if(this._closingPromise)return;const UU=this._connectedTrack;if(!UU)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===UU.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==UU.output.state&&"finalized"!==UU.output.state&&UU.output._muxer.onTrackClose(UU)})()}async _flushOrWaitForOngoingClose(UU){return this._closingPromise??=(async()=>{await this._flushAndClose(UU),this._closed=!0})()}}class ZX extends IX{constructor(UU){if(super(),!Ya.includes(UU))throw new TypeError(`Invalid video codec \'${UU}\'. Must be one of: ${Ya.join(", ")}.`);this._codec=UU}}const xX=(UU,pU)=>{if(UU.metadata.hasOnlyKeyPackets&&"key"!==pU.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class zX extends ZX{constructor(UU){super(UU)}add(UU,pU){if(!(UU instanceof WX))throw new TypeError("packet must be an EncodedPacket.");if(UU.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==pU&&(!pU||"object"!==typeof pU))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),xX(this._connectedTrack,UU),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,UU,pU)}}class BX extends IX{constructor(UU){if(super(),!Ga.includes(UU))throw new TypeError(`Invalid audio codec \'${UU}\'. Must be one of: ${Ga.join(", ")}.`);this._codec=UU}}class uX extends IX{constructor(UU){if(super(),!Sa.includes(UU))throw new TypeError(`Invalid subtitle codec \'${UU}\'. Must be one of: ${Sa.join(", ")}.`);this._codec=UU}}class YX{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((UU=>Ya.includes(UU)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((UU=>Ga.includes(UU)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((UU=>Sa.includes(UU)))}_codecUnsupportedHint(UU){return""}_isFragmentedIsobmff(){return!1}}class NX extends YX{constructor(){let UU=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!UU||"object"!==typeof UU)throw new TypeError("options must be an object.");if(void 0!==UU.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(UU.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==UU.minimumFragmentDuration&&(!lp(UU.minimumFragmentDuration)||UU.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==UU.onFtyp&&"function"!==typeof UU.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==UU.onMoov&&"function"!==typeof UU.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==UU.onMdat&&"function"!==typeof UU.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==UU.onMoof&&"function"!==typeof UU.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==UU.metadataFormat&&!["mdir","mdta","udta","auto"].includes(UU.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=UU}getSupportedTrackCounts(){const UU=2**32-1;return{video:{min:0,max:UU},audio:{min:0,max:UU},subtitle:{min:0,max:UU},total:{min:0,max:UU}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(UU){return new KX(UU,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class LX extends NX{constructor(UU){super(UU)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Ya,...La,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Sa]}_codecUnsupportedHint(UU){return(new SX).getSupportedCodecs().includes(UU)?" Switching to MOV will grant support for this codec.":""}}class GX extends NX{constructor(UU){super(UU)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Ya,...La,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...Sa]}}class SX extends NX{constructor(UU){super(UU)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Ya,...Ga]}_codecUnsupportedHint(UU){return(new LX).getSupportedCodecs().includes(UU)?" Switching to MP4 will grant support for this codec.":""}}const iX=["video","audio","subtitle"];class jX{constructor(UU,pU,aU,EU,cU){this.id=UU,this.output=pU,this.type=aU,this.source=EU,this.metadata=cU}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(UU){if(!(UU instanceof jX))throw new TypeError("other must be an OutputTrack.");if(this===UU)return!1;const pU=Fp(this.metadata.group),aU=Fp(UU.metadata.group);for(const EU of pU){if(this.type!==UU.type&&aU.some((UU=>EU===UU)))return!0;if(aU.some((UU=>EU._pairedGroups.has(UU))))return!0}return!1}}class eX extends jX{constructor(UU,pU,aU,EU){super(UU,pU,"video",aU,EU)}}class QX extends jX{constructor(UU,pU,aU,EU){super(UU,pU,"audio",aU,EU)}}class tX extends jX{constructor(UU,pU,aU,EU){super(UU,pU,"subtitle",aU,EU)}}class JX{constructor(){this._pairedGroups=new Set}pairWith(UU){if(!(UU instanceof JX))throw new TypeError("other must be an OutputTrackGroup.");if(this===UU)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(UU),UU._pairedGroups.add(this)}}const yX=UU=>{if(!UU||"object"!==typeof UU)throw new TypeError("metadata must be an object.");if(void 0!==UU.languageCode&&(pU=UU.languageCode,!Cp.test(pU)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var pU;if(void 0!==UU.name&&"string"!==typeof UU.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==UU.disposition&&Bp(UU.disposition),void 0!==UU.maximumPacketCount&&(!Number.isInteger(UU.maximumPacketCount)||UU.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==UU.bitrate&&(!Number.isFinite(UU.bitrate)||UU.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==UU.averageBitrate&&(!Number.isFinite(UU.averageBitrate)||UU.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==UU.group&&!(UU.group instanceof JX)&&(!Array.isArray(UU.group)||UU.group.some((UU=>!(UU instanceof JX)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class kX extends Pp{get target(){const UU="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(UU);const pU=this._getRootTarget();if(Wp(pU))throw new TypeError(UU);return pU}constructor(UU){if(super(),this.state="pending",this.defaultTrackGroup=new JX,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Ap,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!UU||"object"!==typeof UU)throw new TypeError("options must be an object.");if(!(UU.format instanceof YX))throw new TypeError("options.format must be an OutputFormat.");if(!(UU.target instanceof aX||UU.target instanceof sX))throw new TypeError("options.target must be a Target or a PathedTarget.");if(UU.target instanceof aX&&this._rememberTarget(UU.target),void 0!==UU.initTarget&&!(UU.initTarget instanceof aX)&&"function"!==typeof UU.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==UU.onFinalize&&"function"!==typeof UU.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=UU.format,this._target=UU.target,this._onFinalize=UU.onFinalize??null,this._initTarget=UU.initTarget??null,this._initTarget instanceof aX&&this._rememberTarget(this._initTarget),this._muxer=UU.format._createMuxer(this)}_getTargetValidated(UU){JU(this._target instanceof sX);const pU=this._target.getTarget(UU),aU=UU=>{if(!(UU instanceof aX))throw new TypeError("getTarget must return a Target.");return UU};return Wp(pU)?pU.then(aU):aU(pU)}async _getTarget(UU){JU(this._target instanceof sX);const pU=await this._getTargetValidated(UU);return this._emit("target",{target:pU,request:UU,isRoot:UU.isRoot}),"canceled"===this.state?await pU._close():this._rememberTarget(pU),pU}_rememberTarget(UU){this._unfinalizedTargets.add(UU),UU.on("finalized",(()=>this._unfinalizedTargets.delete(UU)),{once:!0})}async _getInitTarget(){if(JU(null!==this._initTarget),this._initTarget instanceof aX)return this._initTarget;const UU=await this._initTarget();return"canceled"===this.state?await UU._close():this._rememberTarget(UU),UU}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof aX)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const UU={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},pU=this._getTargetValidated(UU),aU=pU=>("canceled"===this.state?pU._close():this._rememberTarget(pU),this._emit("target",{target:pU,request:UU,isRoot:!0}),this._rootTarget=pU,pU);return Wp(pU)?this._rootTargetPromise=pU.then(aU):aU(pU)}_getRootWriter(UU){return this._rootWriterPromise??=(async()=>{const pU=await this._getRootTarget(),aU=new pX(pU,"boolean"===typeof UU?UU:UU(pU));return aU.start(),aU})()}addVideoTrack(UU){let pU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof ZX))throw new TypeError("source must be a VideoSource.");if(yX(pU),void 0!==pU.rotation&&![0,90,180,270].includes(pU.rotation))throw new TypeError(`Invalid video rotation: ${pU.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==pU.flip&&"boolean"!==typeof pU.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==pU.transformationMatrix&&(!Array.isArray(pU.transformationMatrix)||9!==pU.transformationMatrix.length||!pU.transformationMatrix.every((UU=>Number.isFinite(UU)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==pU.frameRate&&(!Number.isFinite(pU.frameRate)||pU.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${pU.frameRate}. Must be a positive number.`);if(void 0!==pU.hasOnlyKeyPackets&&"boolean"!==typeof pU.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==pU.canBeTransparent&&"boolean"!==typeof pU.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==pU.decoderConfig&&Oa({decoderConfig:pU.decoderConfig},UU._codec),void 0!==pU.primingPacket){if(!(pU.primingPacket instanceof WX))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===pU.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const aU={...pU};return aU.group??=this.defaultTrackGroup,this._addTrack(new eX(this.tracks.length+1,this,UU,aU))}addAudioTrack(UU){let pU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof BX))throw new TypeError("source must be an AudioSource.");if(yX(pU),void 0!==pU.decoderConfig&&pE({decoderConfig:pU.decoderConfig},UU._codec),void 0!==pU.primingPacket){if(!(pU.primingPacket instanceof WX))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===pU.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const aU={...pU};return aU.group??=this.defaultTrackGroup,this._addTrack(new QX(this.tracks.length+1,this,UU,aU))}addSubtitleTrack(UU){let pU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(UU instanceof uX))throw new TypeError("source must be a SubtitleSource.");yX(pU);const aU={...pU};return aU.group??=this.defaultTrackGroup,this._addTrack(new tX(this.tracks.length+1,this,UU,aU))}setMetadataTags(UU){if(zp(UU),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=UU}_addTrack(UU){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(UU.source._connectedTrack)throw new Error("Source is already used for a track.");const pU=this.format.getSupportedTrackCounts(),aU=this.tracks.reduce(((pU,aU)=>pU+(aU.type===UU.type?1:0)),0),EU=pU[UU.type].max;if(aU===EU)throw new Error(0===EU?`${this.format._name} does not support ${UU.type} tracks.`:`${this.format._name} does not support more than ${EU} ${UU.type} track`+(1===EU?"":"s")+".");const cU=pU.total.max;if(this.tracks.length===cU)throw new Error(`${this.format._name} does not support more than ${cU} tracks`+(1===cU?"":"s")+" in total.");if(UU.isVideoTrack()){const pU=this.format.getSupportedVideoCodecs();if(0===pU.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!pU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${pU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}else if(UU.isAudioTrack()){const pU=this.format.getSupportedAudioCodecs();if(0===pU.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!pU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${pU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}else if(UU.isSubtitleTrack()){const pU=this.format.getSupportedSubtitleCodecs();if(0===pU.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(UU.source._codec));if(!pU.includes(UU.source._codec))throw new Error(`Codec \'${UU.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${pU.map((UU=>`\'${UU}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(UU.source._codec))}return this.tracks.push(UU),UU.source._connectedTrack=UU,UU}hasEnoughTracks(){const UU=this.format.getSupportedTrackCounts();for(const aU of iX){if(this.tracks.reduce(((UU,pU)=>UU+(pU.type===aU?1:0)),0)<UU[aU].min)return!1}const pU=UU.total.min;return!(this.tracks.length<pU)}async start(){const UU=this.format.getSupportedTrackCounts();for(const aU of iX){const pU=this.tracks.reduce(((UU,pU)=>UU+(pU.type===aU?1:0)),0),EU=UU[aU].min;if(pU<EU)throw new Error(EU===UU[aU].max?`${this.format._name} requires exactly ${EU} ${aU} track${1===EU?"":"s"}.`:`${this.format._name} requires at least ${EU} ${aU} track${1===EU?"":"s"}.`)}const pU=UU.total.min;if(this.tracks.length<pU)throw new Error(pU===UU.total.max?`${this.format._name} requires exactly ${pU} track`+(1===pU?"":"s")+".":`${this.format._name} requires at least ${pU} track`+(1===pU?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Qp._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const UU=this._mutex.acquire();try{await this._muxer.start();const UU=this.tracks.map((UU=>UU.source._start()));await Promise.all(UU)}finally{(await UU)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const UU=await this._mutex.acquire();try{const UU=this.tracks.map((UU=>UU.source._flushOrWaitForOngoingClose(!0)));await Promise.all(UU),await Promise.all([...this._unfinalizedTargets].map((UU=>UU._close()))),this._unfinalizedTargets.clear()}finally{UU()}})():void("finalized"===this.state&&Qp._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Qp._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const UU=await this._mutex.acquire();try{const UU=this.tracks.map((UU=>UU.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(UU),await this._muxer.finalize(),this._rootWriterPromise){const UU=await this._rootWriterPromise;UU.finalized||(await UU.flush(),await UU.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(pU){throw this.state="canceled",pU}finally{await Promise.all([...this._unfinalizedTargets].map((UU=>UU._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),UU()}})()}}class oX{constructor(UU,pU,aU,EU,cU){this.frameDurationS=aU,this.onFragment=cU,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=pU,this.lastTimestampUs=pU;const XU=UU=>{this.boxes.push(UU)};this.output=new kX({format:new LX({fastStart:"fragmented",minimumFragmentDuration:EU,onFtyp:XU,onMoov:XU,onMoof:XU,onMdat:UU=>{XU(UU),this.fragmentDone()}}),target:new dX}),this.source=new zX(UU),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(UU,pU){const aU=new Uint8Array(UU.byteLength);UU.copyTo(aU),this.addData(aU,UU.type,UU.timestamp,pU)}addData(UU,pU,aU,EU){const cU=new WX(UU,pU,(aU-this.firstTimestampUs)/1e6,this.frameDurationS),XU=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,aU),this.pending=this.pending.then((()=>(this.addingTimestampUs=aU,this.source.add(cU,XU?{decoderConfig:EU}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var UU;const pU=gX(this.boxes);this.boxes=[],this.onFragment({bytes:pU,endUs:null!==(UU=this.addingTimestampUs)&&void 0!==UU?UU:this.lastTimestampUs+1e6*this.frameDurationS})}}function gX(UU){const pU=new Uint8Array(UU.reduce(((UU,pU)=>UU+pU.byteLength),0));let aU=0;for(const EU of UU)pU.set(EU,aU),aU+=EU.byteLength;return pU}class mX{constructor(UU,pU,aU,EU){this.plan=UU,this.emit=aU,this.onSlotsLow=EU,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=pU}get partCount(){return this.nextIndex}addFragment(UU){let{bytes:pU,endUs:aU}=UU;this.pendingBytes>0&&this.pendingBytes+pU.byteLength>this.plan.maxBytes&&this.emitPending();let EU=0;for(;pU.byteLength-EU>this.plan.maxBytes-this.pendingBytes;){const UU=this.plan.maxBytes-this.pendingBytes;this.hold(pU.subarray(EU,EU+UU)),EU+=UU,this.emitPending()}this.hold(pU.subarray(EU)),this.completeUntilUs=aU,aU-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(UU){this.pending.push(UU),this.pendingBytes+=UU.byteLength}emitPending(){var UU;const pU=gX(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(UU=this.completeUntilUs)&&void 0!==UU?UU:this.partStartUs,this.emit({index:this.nextIndex++,bytes:pU,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}function wX(UU,pU,aU,EU){const cU=UU/1e3+aU;return{startMs:cU,endMs:cU+pU/1e3+1e3/EU}}class OX{constructor(UU,pU,aU,EU){let cU=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,dU=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=UU,this.partPlan=pU,this.post=aU,this.onSegmentEncoded=EU,this.journal=cU,this.onMuxFailed=dU,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new XU,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(UU){this.clock.noteArrival(UU)}recordingMs(UU){return this.clock.recordingMs(UU)}requestCut(){this.cutRequested=!0}needsKeyFrame(UU){const pU=null===this.segment?0:(UU-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||pU>=this.segmentDurationMs))&&(this.pendingCutUs=UU);const aU=this.keyFrameMissed||this.pendingCutUs===UU;return this.cutRequested=!1,this.keyFrameMissed=!1,aU}onChunk(UU,pU,aU){if(null!==pU&&void 0!==pU&&pU.decoderConfig&&(this.decoderConfig=pU.decoderConfig),null!==this.pendingCutUs&&UU.timestamp>=this.pendingCutUs){if("key"!==UU.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(UU.timestamp,aU),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const EU=this.segment;if(null===EU.journalHeader)return EU.mp4.add(UU,this.decoderConfig),UU.byteLength;const cU=new Uint8Array(UU.byteLength);return UU.copyTo(cU),EU.mp4.addData(cU,UU.type,UU.timestamp,this.decoderConfig),EU.chunkTimestampsUs.push(UU.timestamp),EU.unjournaled.push({recordingId:EU.journalHeader.recordingId,segmentId:EU.journalId,index:EU.chunkCount++,timestampUs:UU.timestamp,key:"key"===UU.type,data:cU}),performance.now()-EU.lastJournalMs>=250&&this.journalChunks(EU),UU.byteLength}openSegment(UU,pU){const aU=this.nextJournalId++,EU=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:aU,containerCodec:pU.containerCodec,codec:pU.codec,width:pU.width,height:pU.height,fps:pU.fps,decoderConfig:this.decoderConfig,firstTimestampUs:UU,epochOffsetMs:this.clock.epochOffsetMs}:null,cU=[],XU=new mX(this.partPlan,UU,(XU=>{this.postPart(aU,pU,UU,XU,null===EU?null:cU)}),(()=>{var UU;(null===(UU=this.segment)||void 0===UU?void 0:UU.journalId)===aU&&this.requestCut()})),dU=this.partPlan.keyframeIntervalMs/1e3*.9,HU=new oX(pU.containerCodec,UU,1/pU.fps,dU,(UU=>{XU.addFragment(UU)}));return this.post({type:"videoSegmentOpened",journalId:aU}),{mp4:HU,parts:XU,format:pU,journalId:aU,journalHeader:EU,unjournaled:[],chunkTimestampsUs:cU,chunkCount:0,lastJournalMs:performance.now()}}postPart(UU,pU,aU,EU,cU){const{width:XU,height:dU,codec:HU,fps:sU}=pU,{startMs:hU}=wX(aU,0,this.clock.epochOffsetMs,sU),{completeUntilUs:DU}=EU,vU=null===DU?hU:this.recordingMs(DU),AU=EU.bytes.buffer,nU=null===cU||null===DU?null:Ud(cU,DU);this.post({type:"videoPart",journalId:UU,index:EU.index,bytes:AU,meta:{startMs:hU,endMs:vU,width:XU,height:dU,codec:HU},completeUntilUs:DU,completeUntilIndex:nU},[AU])}journalChunks(UU){const pU=UU.journalHeader;null!==this.journal&&null!==pU&&0!==UU.unjournaled.length&&(pU.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...pU},UU.unjournaled),UU.unjournaled=[],UU.lastJournalMs=performance.now())}closeSegment(UU){const pU=this.segment;this.segment=null,this.pendingCutUs=null,null!==pU&&(UU&&this.onSegmentEncoded(),this.journalChunks(pU),this.finishing=this.finishing.then((async()=>{let UU=null;try{await pU.mp4.finish()}catch(aU){UU=aU}pU.parts.finish(),this.post({type:"videoSegmentClosed",journalId:pU.journalId,parts:pU.parts.partCount}),null!==UU&&(console.error("Failed to finish a session replay video segment.",UU),this.onMuxFailed(UU instanceof Error?UU.message:String(UU)))})).catch((UU=>{console.error("Failed to close a session replay video segment.",UU)})))}whenFinished(){return this.finishing}}function Ud(UU,pU){let aU=0,EU=UU.length;for(;aU<EU;){const cU=aU+EU>>1;UU[cU]<pU?aU=cU+1:EU=cU}return aU}function pd(UU,pU){return null!==UU&&pU>=UU}class Ed{constructor(UU,pU,aU,EU,cU){let XU=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=UU,this.cssSize=aU,this.post=EU,this.encoderPreference=cU,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new QU,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new ZU(IU(UU)),this.limiter=new NU(UU.maxFps),this.captureFps=UU.maxFps,this.segmenter=new OX(UU.segmentDurationMs,pU,EU,(()=>{this.encoderFailures=0}),XU,(UU=>{this.stopVideo(`Muxer failed: ${UU}`)})),this.still=new MU(EU),this.stats=this.emptyStats()}handleFrame(UU,pU,aU){const EU=performance.now();try{this.stats.deliveredFrames++;const cU=UU.timestamp/1e3;if(this.segmenter.noteFrameArrival(cU),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(cU))return void this.stats.droppedForFpsCap++;if(this.still.offer(UU,this.segmenter.recordingMs(UU.timestamp)),null===aU)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(pU),this.noteCaptureFps(aU,EU),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(pd(this.rebuildDueMs,EU)||pd(this.fpsRebuildDueMs,EU)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=pd(this.rebuildDueMs,EU)?null:this.rebuildDueMs,this.fpsRebuildDueMs=pd(this.fpsRebuildDueMs,EU)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,UU)}finally{UU.close();const pU=performance.now()-EU;this.stats.workerBusyMs+=pU,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,pU),this.maybePostStats(EU)}}resize(UU){0!==UU.width&&0!==UU.height&&(this.cssSize=UU,this.scheduleRebuildIfSizeChanged())}updateHealth(UU,pU){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const aU=this.quality.getLevelIndex(),EU=this.levelLimits().maxMacroblocks,cU=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:UU,pingMs:pU});if(this.backpressureDropsSinceHealth=0,cU){const{maxFps:UU,maxMacroblocks:pU}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:UU,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(UU),this.quality.getLevelIndex()<aU?this.rebuildDueMs=performance.now()+2e3:(null===this.active||pU!==EU||UU<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(UU){return this.hidden=UU,UU?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(UU){this.suspended=!0;const pU=this.operations.then(UU).catch((UU=>{console.error("Session replay encoder operation failed.",UU)})).finally((()=>{this.operations===pU&&(this.suspended=!1)}));return this.operations=pU,pU}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var UU;null===(UU=this.active)||void 0===UU||UU.encoder.close(),this.active=null}async drainAndCloseSegment(){const UU=this.active;null===UU||await tU(UU.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(UU,"flush timed out")}encode(UU,pU){const aU=this.segmenter.needsKeyFrame(pU.timestamp)||pU.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;aU&&(this.lastKeyframeUs=pU.timestamp);const EU=this.scaleToEncoder(UU,pU);try{UU.encoder.encode(EU,{keyFrame:aU})}catch(cU){return void(cU instanceof DOMException&&("InvalidStateError"===cU.name||"EncodingError"===cU.name)?this.failEncoder(UU,cU.message):++this.refusedFrames>=30?this.failEncoder(UU,`refused 30 frames in a row: ${String(cU)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",cU))}finally{EU!==pU&&EU.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(UU,pU){let aU=pU;if(!this.scalerFailed)try{aU=this.scaler.scale(pU,UU.size)}catch(EU){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",EU)}return aU.displayWidth===UU.size.width&&aU.displayHeight===UU.size.height||(UU.sentMismatchedFrame=!0),aU}onEncoderOutput(UU,pU,aU){const EU=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(UU,pU,{containerCodec:aU.candidate.containerCodec,codec:aU.candidate.config.codec,width:aU.size.width,height:aU.size.height,fps:aU.fps}),this.stats.workerBusyMs+=performance.now()-EU}noteBackingSize(UU){null!==this.backingSize&&xU(this.backingSize,UU)||(this.backingSize=UU,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(UU,pU){this.captureFps=UU,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=pU+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(UU){return!xU(UU.size,this.targetSize())||UU.maxMacroblocks!==this.levelLimits().maxMacroblocks||UU.fps!==this.encodeFps()}targetSize(){var UU;return uU(this.cssSize,null!==(UU=this.backingSize)&&void 0!==UU?UU:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||xU(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const UU=performance.now(),pU=this.encodeFps(),aU=this.targetSize(),{maxMacroblocks:EU}=this.levelLimits(),cU=EU/this.config.maxMacroblocks,XU=jU({...aU,bitrate:Math.round(YU(this.config,aU,cU)*pU/this.config.maxFps),maxFps:pU,...this.encoderPreference});let dU=null,HU=0;for(let vU=this.firstViableCandidate;vU<XU.length&&null===dU;vU++){const UU=await VideoEncoder.isConfigSupported(XU[vU].config).catch((UU=>(console.warn("VideoEncoder.isConfigSupported threw.",XU[vU].config,UU),null)));null!==UU&&void 0!==UU&&UU.supported&&(dU=XU[vU],HU=vU,this.firstViableCandidate=vU)}if(null===dU)return void this.markUnavailable(`No supported encoder config at ${aU.width}x${aU.height}`);const sU=new VideoEncoder({output:(UU,pU)=>{this.onEncoderOutput(UU,pU,hU)},error:UU=>{this.failEncoder(hU,UU.message)}}),hU={encoder:sU,candidates:XU,candidateIndex:HU,candidate:dU,size:aU,fps:pU,maxMacroblocks:EU,sentMismatchedFrame:!1};this.active=hU,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=pd(this.rebuildDueMs,UU)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{sU.configure(dU.config)}catch(DU){return void this.failEncoder(hU,DU instanceof Error?DU.message:String(DU))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return PU(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(UU,pU){console.error("Session replay encoder failed.",UU.candidate.config,pU),this.active===UU&&(this.active=null,"closed"!==UU.encoder.state&&UU.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=eU(UU.candidates,UU.candidateIndex,UU.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${pU}`))}stopVideo(UU){if(this.unavailable)return;const pU=this.active;this.active=null,null!==pU&&"closed"!==pU.encoder.state&&pU.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(UU)}markUnavailable(UU){console.warn(`Session replay video stopped: ${UU}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:UU})}))}maybePostStats(UU){var pU,aU,EU,cU;const XU=UU-this.statsWindowStartMs;if(XU<5e3)return;const dU=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:XU,qualityLevel:this.quality.getLevelIndex(),codec:null!==(pU=null===dU||void 0===dU?void 0:dU.candidate.config.codec)&&void 0!==pU?pU:null,hardwareAcceleration:null!==(aU=null===dU||void 0===dU?void 0:dU.candidate.config.hardwareAcceleration)&&void 0!==aU?aU:null,encodeWidth:null!==(EU=null===dU||void 0===dU?void 0:dU.size.width)&&void 0!==EU?EU:0,encodeHeight:null!==(cU=null===dU||void 0===dU?void 0:dU.size.height)&&void 0!==cU?cU:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=UU}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let cd=null,Xd=null,dd=0;function Hd(UU){let pU=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(UU,{transfer:pU})}function sd(UU,pU,aU,EU,cU){if(pU instanceof VideoFrame)return void UU.handleFrame(pU,EU,cU);let XU;try{XU=new VideoFrame(pU,{timestamp:aU})}catch(dU){return 0===dd++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",dU),void(30===dd&&UU.stopVideo(`Bitmap frames keep failing: ${dU instanceof Error?dU.message:String(dU)}`))}finally{pU.close()}dd=0,UU.handleFrame(XU,EU,cU)}function hd(UU,pU){switch(pU.type){case"frame":pU.image instanceof ImageBitmap?UU.handleFrame(pU.image,pU.timestampUs,pU.captureFps):pU.image.close();break;case"hidden":UU.setHidden(pU.hidden);break;case"flush":case"cut":case"gameJoined":UU.flush()}}self.onmessage=UU=>{const pU=UU.data;if("stillsInit"!==pU.type)if(null===Xd)switch(pU.type){case"init":cd=new Ed(pU.videoConfig,pU.partPlan,pU.cssSize,Hd,pU.encoderPreference,pU.journalRecordingId&&lU.supported?{recordingId:pU.journalRecordingId,journal:new lU}:null);break;case"frame":if(null===cd){console.warn("Session replay video worker got a frame before its pipeline started"),pU.image.close();break}sd(cd,pU.image,pU.timestampUs,pU.lA,pU.captureFps);break;case"resize":cd.resize(pU.cssSize);break;case"health":cd.updateHealth(pU.gameFps,pU.pingMs);break;case"hidden":cd.setHidden(pU.hidden);break;case"flush":cd.flushSegment();break;case"cut":cd.cutAtNextFrame();break;case"gameJoined":cd.gameJoined()}else hd(Xd,pU);else Xd=new bU(pU.plan,Hd)}})();', "Worker", void 0, aU.p + "sessionReplayVideo.worker.35f8838a.worker.js")
    }

    function Vp(UU) {
      return Math.max(2, 2 * Math.floor(UU / 2))
    }

    function bp(UU) {
      return Math.ceil(UU.width / 16) * Math.ceil(UU.height / 16)
    }

    function Cp(UU, pU, aU) {
      const EU = pU.width * pU.height < UU.width * UU.height ? pU : UU;
      let cU = Vp(Math.max(EU.width, 64)),
        XU = Vp(Math.max(EU.height, 64));
      if (bp({
          width: cU,
          height: XU
        }) > aU) {
        const UU = cU,
          pU = XU;
        for (cU = Vp(cU * Math.sqrt(16 * aU * 16 / (cU * XU))), XU = Vp(cU * pU / UU); bp({
            width: cU,
            height: XU
          }) > aU;) cU -= 2, XU = Vp(cU * pU / UU)
      }
      return {
        width: cU,
        height: XU
      }
    }
    class rp {
      constructor(UU) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / UU
      }
      setMaxFps(UU) {
        const pU = 1e3 / UU;
        this.nextDueMs += pU - this.intervalMs, this.intervalMs = pU
      }
      shouldKeep(UU) {
        return !(UU < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = UU - this.nextDueMs > this.intervalMs ? UU + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Tp {
      constructor(UU, pU, aU) {
        this.budgetMsPerSecond = UU, this.minFps = pU, this.smoothedCostMs = aU
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(UU) {
        const pU = this.paused ? .5 : .05;
        this.smoothedCostMs += (UU - this.smoothedCostMs) * pU
      }
      maxFps(UU) {
        return this.paused ? .1 : Math.min(UU, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }

    function fp(UU, pU, aU, EU) {
      const cU = EU && UU.streamGrabEngines.includes(aU) ? "stream" : UU.videoFrameGrabPlatforms.includes(pU) ? "videoFrame" : "bitmap";
      return {
        path: cU,
        frameCostFloorMs: Math.max(UU.captureFrameCostFloorMs, "stream" === cU ? 2.5 : 0, "ios" === pU ? 3.5 : 0)
      }
    }
    class Wp {
      static isSupported() {
        const UU = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== UU && "requestFrame" in UU.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(UU, pU, aU) {
        this.onFrame = pU, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = UU.captureStream(0);
        const EU = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in EU ? EU : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(aU), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const UU of this.stream.getTracks()) UU.stop();
        this.video.srcObject = null
      }
    }
    class qp {
      constructor(UU, pU, aU, EU, cU) {
        this.worker = UU, this.grab = EU, this.events = cU, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = aU.msPerSecond, this.frameCostFloorMs = aU.frameCostFloorMs, this.budget = new Tp(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = pU, this.captureFps = this.budgetedFps(), this.frameLimiter = new rp(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(UU) {
        if (this.stop(), this.render = UU, "stream" === this.grab.path) {
          const pU = new Wp(UU.canvas, (UU => {
            this.onStreamFrame(UU)
          }), (UU => {
            this.stream === pU && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${UU instanceof Error?UU.message:String(UU)}`))
          }));
          this.stream = pU
        }
      }
      stop() {
        var UU;
        this.render = null, this.pendingGrab = null, null === (UU = this.stream) || void 0 === UU || UU.close(), this.stream = null
      }
      setMaxFps(UU) {
        this.wantedFps = UU, this.applyFps()
      }
      onAfterRender() {
        const UU = performance.timeOrigin + performance.now(),
          pU = this.render;
        if (null === pU) return;
        const aU = performance.now();
        if (null !== this.pendingGrab) {
          if (aU - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(UU)) return;
        const EU = {
          startMs: aU,
          timestampUs: Math.round(1e3 * UU),
          lA: {
            width: pU.canvas.width,
            height: pU.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, EU) : "bitmap" === this.grab.path ? this.grabBitmap(pU.canvas, EU) : this.grabVideoFrame(pU.canvas, EU)
      }
      requestStreamFrame(UU, pU) {
        this.pendingGrab = pU;
        try {
          UU.request()
        } catch (aU) {
          return this.pendingGrab = null, void this.grabFailed(aU)
        }
        pU.syncMs = performance.now() - pU.startMs
      }
      grabVideoFrame(UU, pU) {
        let aU;
        try {
          aU = new VideoFrame(UU, {
            timestamp: pU.timestampUs
          })
        } catch (EU) {
          return void this.grabFailed(EU)
        }
        this.deliver(aU, pU), this.recordCost(Math.max(2 * (performance.now() - pU.startMs), this.frameCostFloorMs))
      }
      grabBitmap(UU, pU) {
        const aU = this.grab.cssSize(),
          EU = Cp(0 === aU.width ? pU.lA : aU, pU.lA, this.grab.maxMacroblocks);
        this.pendingGrab = pU, createImageBitmap(UU, {
          resizeWidth: EU.width,
          resizeHeight: EU.height,
          resizeQuality: "low"
        }).then((UU => {
          this.pendingGrab === pU ? (this.pendingGrab = null, this.deliverMeasured(UU, pU)) : UU.close()
        }), (UU => {
          this.pendingGrab === pU && (this.pendingGrab = null, this.grabFailed(UU))
        })), pU.syncMs = performance.now() - pU.startMs
      }
      onStreamFrame(UU) {
        const pU = this.pendingGrab;
        if (null === pU) return;
        this.pendingGrab = null;
        const aU = performance.now();
        let EU;
        try {
          EU = new VideoFrame(UU, {
            timestamp: pU.timestampUs
          })
        } catch (cU) {
          return void this.grabFailed(cU)
        }
        pU.syncMs += performance.now() - aU, this.deliverMeasured(EU, pU)
      }
      deliverMeasured(UU, pU) {
        const aU = performance.now();
        this.deliver(UU, pU), this.recordCost(Math.max(pU.syncMs + performance.now() - aU, this.frameCostFloorMs))
      }
      deliver(UU, pU) {
        const aU = {
          type: "frame",
          image: UU,
          timestampUs: pU.timestampUs,
          lA: pU.lA,
          captureFps: pU.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(aU, [UU])
        } catch (EU) {
          return UU.close(), void this.grabFailed(EU)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(UU) {
        this.budget.record(UU), this.applyFps()
      }
      grabFailed(UU) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", UU);
        !(UU instanceof DOMException && "InvalidStateError" === UU.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${UU instanceof Error?UU.message:String(UU)}`))
      }
      applyFps() {
        const UU = this.budgetedFps();
        if (UU === this.captureFps) return;
        this.captureFps = UU, this.frameLimiter.setMaxFps(UU);
        const pU = this.budgetMsPerSecond > 0 && this.budget.paused;
        pU !== this.paused && (this.paused = pU, this.events.pausedChanged(pU, this.budget.averageCostMs), pU && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var lp = aU(1715);
    class Rp {
      constructor(UU) {
        this.events = UU, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var UU;
        const pU = (0, lp.Bb)().gameRender();
        if (null === pU || pU.canvas === this.canvas) return pU;
        const aU = null !== this.canvas;
        return this.canvas = pU.canvas, this.observe(pU.canvas, null !== (UU = pU.contextEvents) && void 0 !== UU ? UU : pU.canvas), aU ? this.events.onCanvasSwapped(pU) : this.events.onFirstCanvas(pU), pU
      }
      stop() {
        var UU, pU;
        null === (UU = this.resizeObserver) || void 0 === UU || UU.disconnect(), null === (pU = this.listeners) || void 0 === pU || pU.abort()
      }
      observe(UU, pU) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: aU
        } = this.listeners;
        pU.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: aU
        }), pU.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: aU
        });
        const EU = UU.getBoundingClientRect();
        this.size = {
          width: Math.round(EU.width),
          height: Math.round(EU.height)
        }, this.resizeObserver = new ResizeObserver((UU => {
          const pU = UU[UU.length - 1].contentRect,
            aU = {
              width: Math.round(pU.width),
              height: Math.round(pU.height)
            };
          0 !== aU.width && 0 !== aU.height && (this.size = aU, this.events.onResized(aU))
        })), this.resizeObserver.observe(UU)
      }
    }
    const Fp = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Pp = 12e4;
    class Ip extends Error {
      constructor(UU, pU) {
        super(pU), this.reason = UU
      }
    }
    class Zp {
      constructor(UU, pU, aU, EU, cU) {
        this.access = UU, this.uploadToken = pU, this.transport = aU, this.callbacks = EU, this.options = cU, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
          handBacks: {
            unreachable: 0,
            refused: 0,
            closed: 0,
            shortStored: 0,
            missing: 0,
            byteCap: 0
          },
          releases: 0
        }
      }
      get accepting() {
        return !this.refused && this.options.nowMs() >= this.downUntilMs && this.segments.size < 2 && this.heldBytes() < this.options.maxHeldBytes
      }
      owns(UU) {
        return this.segments.has(UU)
      }
      open(UU, pU) {
        this.segments.set(UU, {
          journalId: UU,
          sequence: pU,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(UU, pU) {
        const aU = this.segments.get(UU);
        if (void 0 !== aU) {
          aU.parts.push(pU), aU.bytes += pU.bytes.byteLength, !aU.cut && null === aU.totalParts && aU.bytes > this.options.maxHeldBytes / 2 && (aU.cut = !0, this.callbacks.cut());
          for (const UU of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(UU, "byteCap"), this.downUntilMs = this.options.nowMs() + Pp
          }
          this.pump()
        }
      }
      close(UU, pU) {
        const aU = this.segments.get(UU);
        void 0 !== aU && (aU.totalParts = pU, this.pump())
      }
      forget(UU) {
        this.segments.delete(UU)
      }
      releaseAll() {
        for (const UU of this.segments.values()) UU.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: UU.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let UU = 0;
        for (const pU of this.segments.values()) UU += pU.bytes;
        return UU
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let pU = this.nextWork(); null !== pU; pU = this.nextWork()) try {
            await this.advance(pU)
          } catch (UU) {
            const aU = UU instanceof Ip ? UU.reason : "unreachable",
              EU = "unreachable" === aU || "refused" === aU;
            console.warn(`Session replay part joiner failed on video segment ${pU.sequence}; uploading ${EU?"every held segment":"it"} straight to storage.`, UU), "unreachable" === aU && (this.downUntilMs = this.options.nowMs() + Pp);
            for (const cU of EU ? [...this.segments.values()] : [pU]) this.handBack(cU, aU)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const UU of this.segments.values())
          if (UU.sentParts < UU.parts.length || UU.totalParts === UU.parts.length) return UU;
        return null
      }
      async advance(UU) {
        if (UU.sentParts < UU.parts.length) return this.expectHeld(await this.sendPart(UU, UU.parts[UU.sentParts])), void UU.sentParts++;
        for (let pU = 0; this.owns(UU.journalId); pU++) {
          const aU = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: UU.sequence,
            parts: UU.parts.length
          })));
          if (!this.owns(UU.journalId)) return;
          if ("stored" === aU.outcome && aU.stored.parts === UU.parts.length) return this.segments.delete(UU.journalId), void this.callbacks.stored(UU.journalId, UU.sequence, aU.stored);
          if ("missing" !== aU.outcome || pU >= 2) throw this.failure(aU);
          for (const pU of aU.parts) {
            if (!this.owns(UU.journalId)) return;
            const aU = UU.parts[pU];
            if (void 0 === aU) throw new Ip("missing", `the joiner asked for part ${pU} of ${UU.parts.length}`);
            this.expectHeld(await this.sendPart(UU, aU))
          }
        }
      }
      sendPart(UU, pU) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: UU.sequence,
          index: pU.index,
          meta: {
            ...pU.meta,
            startMs: Math.round(pU.meta.startMs),
            endMs: Math.round(pU.meta.endMs)
          },
          completeUntilUs: pU.completeUntilUs
        }, pU.bytes)))
      }
      expectHeld(UU) {
        if ("buffered" !== UU.outcome) throw this.failure(UU)
      }
      failure(UU) {
        if ("refused" === UU.outcome) return this.refused = !0, new Ip("refused", `refused: ${UU.reason}`);
        const pU = "stored" === UU.outcome ? "shortStored" : "missing" === UU.outcome ? "missing" : "closed";
        return new Ip(pU, `answered ${UU.outcome}`)
      }
      async request(UU) {
        for (let aU = 1;; aU++) {
          try {
            return await UU()
          } catch (pU) {
            if (aU >= 3) throw pU
          }
          await this.options.wait(1e3 * 2 ** (aU - 1))
        }
      }
      handBack(UU, pU) {
        this.segments.delete(UU.journalId) && (this.stats.handBacks[pU]++, this.callbacks.handBack(UU.journalId, UU.sequence, UU.parts, UU.totalParts))
      }
    }
    const xp = YU.d;
    class zp {
      constructor(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = UU, this.uploadToken = pU, this.nextTelemetrySequence = aU, this.queuedDomAfter = EU, this.nowMs = cU, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(UU, pU, aU, EU, cU) {
        const XU = this.segment(UU, pU, aU, EU);
        if (void 0 === cU) return void this.request(XU, 0);
        const dU = cU.then((() => {
          this.stopped || this.segments.get(Yp(UU, pU)) !== XU || XU.requested || this.request(XU, 0), this.videoDue === dU && (this.videoDue = null)
        }));
        this.videoDue = dU
      }
      async takeDom(UU) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, UU);
        const pU = this.dom;
        if ((null === pU || void 0 === pU ? void 0 : pU.sequence) !== UU) return;
        this.dom = null;
        const aU = await pU.upload;
        return void 0 !== aU && Bp(aU, this.nowMs()) ? aU.upload : void 0
      }
      async get(UU, pU, aU, EU, cU) {
        const XU = this.segment(UU, pU, aU, cU),
          dU = XU.requests.find((UU => EU >= UU.first && EU < UU.end));
        if (void 0 === this.valid(XU, EU) && void 0 !== dU) {
          const UU = await dU.answer.catch((() => null));
          if (null !== UU && "rejected" in UU) return UU
        }
        let HU = this.valid(XU, EU);
        if (void 0 === HU) {
          const UU = await this.request(XU, EU).answer;
          if ("rejected" in UU) return UU;
          HU = UU[0]
        }
        return HU
      }
      takeTelemetry(UU) {
        const pU = this.telemetry;
        if ((null === pU || void 0 === pU ? void 0 : pU.sequence) === UU) return this.telemetry = null, Bp(pU.held, this.nowMs()) ? pU.held.target : void 0
      }
      peek(UU, pU, aU) {
        const EU = this.segments.get(Yp(UU, pU));
        return void 0 === EU ? void 0 : this.valid(EU, aU)
      }
      expire(UU, pU, aU) {
        const EU = this.segments.get(Yp(UU, pU)),
          cU = null === EU || void 0 === EU ? void 0 : EU.held.get(aU);
        if (void 0 !== EU && void 0 !== cU)
          for (const [XU, dU] of EU.held) dU.expiresAtMs <= cU.expiresAtMs && EU.held.delete(XU)
      }
      stop() {
        this.stopped = !0
      }
      forget(UU, pU) {
        this.segments.delete(Yp(UU, pU))
      }
      segment(UU, pU, aU, EU) {
        const cU = Yp(UU, pU);
        let XU = this.segments.get(cU);
        return void 0 === XU && (XU = {
          kind: UU,
          sequence: pU,
          contentType: aU,
          slots: EU,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(cU, XU)), XU
      }
      valid(UU, pU) {
        const aU = UU.held.get(pU);
        return void 0 !== aU && Bp(aU, this.nowMs()) ? aU.target : void 0
      }
      telemetryToAskFor() {
        const UU = this.nextTelemetrySequence(),
          pU = this.telemetry;
        return this.telemetryAsked === UU || null !== pU && pU.sequence === UU && Bp(pU.held, this.nowMs()) ? null : UU
      }
      domToAskFor() {
        var UU;
        const pU = this.queuedDomAfter(this.domTaken);
        return null === pU || pU.sequence === (null === (UU = this.dom) || void 0 === UU ? void 0 : UU.sequence) ? null : pU
      }
      request(UU, pU) {
        const aU = pU < UU.slots.count ? UU.slots.count : pU + 1,
          EU = this.nowMs();
        UU.requested = !0;
        const cU = "video" === UU.kind ? this.telemetryToAskFor() : null;
        null !== cU && (this.telemetryAsked = cU);
        const XU = "video" === UU.kind ? this.domToAskFor() : null,
          dU = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: UU.kind,
            sequence: UU.sequence,
            contentType: UU.contentType,
            parts: {
              first: pU,
              count: aU - pU,
              maxBytes: UU.slots.maxBytes
            },
            ...null === cU ? {} : {
              nextTelemetry: {
                sequence: cU,
                maxBytes: xp
              }
            },
            ...null === XU ? {} : {
              dom: XU
            }
          });
        if (null !== XU) {
          const UU = dU.then((UU => {
            if ("rejected" in UU || void 0 === UU.domUpload) return;
            const {
              expiresInSecs: pU,
              ...aU
            } = UU.domUpload;
            return {
              upload: aU,
              expiresAtMs: EU + 1e3 * pU
            }
          }), (() => {
            var UU;
            (null === (UU = this.dom) || void 0 === UU ? void 0 : UU.sequence) === XU.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: XU.sequence,
            upload: UU
          }
        }
        const HU = dU.then((aU => {
            var XU, dU;
            if ("rejected" in aU) return aU;
            const HU = EU + 1e3 * aU.expiresInSecs;
            aU.targets.forEach(((aU, EU) => {
              UU.held.set(pU + EU, {
                target: aU,
                expiresAtMs: HU
              })
            }));
            return null !== cU && cU >= this.nextTelemetrySequence() && (null !== (XU = null === (dU = this.telemetry) || void 0 === dU ? void 0 : dU.sequence) && void 0 !== XU ? XU : -1) <= cU && void 0 !== aU.telemetryTarget && (this.telemetry = {
              sequence: cU,
              held: {
                target: aU.telemetryTarget,
                expiresAtMs: HU
              }
            }), aU.targets
          })),
          sU = {
            first: pU,
            end: aU,
            answer: HU
          };
        UU.requests.push(sU);
        const hU = () => {
          UU.requests.splice(UU.requests.indexOf(sU), 1), null !== cU && this.telemetryAsked === cU && (this.telemetryAsked = null)
        };
        return HU.then(hU, hU), sU
      }
    }

    function Bp(UU, pU) {
      return UU.expiresAtMs - 6e4 > pU
    }

    function Yp(UU, pU) {
      return `${UU}:${pU}`
    }
    const Np = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Lp(UU) {
      return new Promise((pU => {
        const aU = () => {
            clearTimeout(EU), window.removeEventListener("online", aU), pU()
          },
          EU = setTimeout(aU, UU);
        window.addEventListener("online", aU)
      }))
    }
    const Gp = ["video", "dom"],
      Sp = "video",
      ip = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      jp = "an earlier part of its segment was dropped",
      ep = new Set([403, 408, 409, 429]),
      Qp = new Set(["RequestTimeout", "IncompleteBody"]);
    class tp {
      constructor(UU, pU, aU, EU) {
        this.transport = UU, this.uploadToken = pU, this.options = aU, this.callbacks = EU, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new zp(UU, pU, (() => {
          var UU;
          return null !== (UU = this.nextSequence.get("telemetry")) && void 0 !== UU ? UU : 0
        }), (UU => {
          const pU = this.queue.find((pU => "dom" === pU.kind && pU.sequence > UU));
          return void 0 === pU ? null : {
            sequence: pU.sequence,
            byteLength: pU.bytes.byteLength
          }
        }))
      }
      get backlogBytes() {
        return this.queuedBytes
      }
      get uploadingKind() {
        return this.uploadInFlight ? this.queue[0].kind : null
      }
      queued() {
        return this.queue.map((UU => {
          let {
            kind: pU,
            sequence: aU,
            meta: EU
          } = UU;
          return {
            kind: pU,
            sequence: aU,
            meta: EU
          }
        }))
      }
      openSegment(UU, pU, aU, EU) {
        const cU = this.takeSequence(UU);
        return this.prefetchTargets(UU, cU, pU, aU, EU), cU
      }
      prefetchTargets(UU, pU, aU, EU, cU) {
        this.stopped || this.targets.prefetch(UU, pU, aU, EU, cU)
      }
      peekTarget(UU, pU, aU) {
        return this.targets.peek(UU, pU, aU)
      }
      closeSegment(UU, pU) {
        this.targets.forget(UU, pU), UU === Sp && this.brokenSegments.delete(pU)
      }
      enqueue(UU) {
        var pU, aU, EU;
        const cU = null !== (pU = null !== (aU = null === (EU = UU.part) || void 0 === EU ? void 0 : EU.sequence) && void 0 !== aU ? aU : UU.sequence) && void 0 !== pU ? pU : null;
        if (this.stopped) return this.callbacks.onDropped(UU, "uploader stopped", cU), null;
        if (null !== cU && UU.kind === Sp && this.brokenSegments.has(cU)) return this.callbacks.onDropped(UU, jp, cU), null;
        "still" === UU.kind && this.removeQueued(UU.kind);
        const XU = {
            ...UU,
            sequence: null !== cU && void 0 !== cU ? cU : this.takeSequence(UU.kind)
          },
          dU = this.queue.findIndex(((pU, aU) => (aU > 0 || !this.uploadInFlight) && ip[pU.kind] > ip[UU.kind]));
        return this.queue.splice(-1 === dU ? this.queue.length : dU, 0, XU), this.queuedBytes += UU.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(XU) ? XU.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const UU of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= UU.bytes.byteLength, this.callbacks.onDropped(UU, "uploader stopped", UU.sequence)
      }
      takeSequence(UU) {
        var pU;
        const aU = null !== (pU = this.nextSequence.get(UU)) && void 0 !== pU ? pU : 0;
        return this.nextSequence.set(UU, aU + 1), aU
      }
      removeQueued(UU) {
        for (let pU = this.queue.length - 1; pU >= (this.uploadInFlight ? 1 : 0); pU--)
          if (this.queue[pU].kind === UU) {
            const [UU] = this.queue.splice(pU, 1);
            this.queuedBytes -= UU.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const UU of Gp)
          for (const pU of [!1, !0])
            for (let aU = this.uploadInFlight ? 1 : 0; aU < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const EU = this.queue[aU];
              if (EU.kind !== UU || !0 === EU.dropLast && !pU) {
                aU++;
                continue
              }
              const [cU] = this.queue.splice(aU, 1);
              this.queuedBytes -= cU.bytes.byteLength, this.callbacks.onDropped(cU, "backlog over cap", cU.sequence), this.segmentBroken(cU)
            }
      }
      segmentBroken(UU) {
        if (void 0 !== UU.part && UU.kind === Sp) {
          this.brokenSegments.add(UU.sequence);
          for (let pU = this.queue.length - 1; pU >= (this.uploadInFlight ? 1 : 0); pU--) {
            const aU = this.queue[pU];
            aU.kind === Sp && void 0 !== aU.part && aU.sequence === UU.sequence && (this.queue.splice(pU, 1), this.queuedBytes -= aU.bytes.byteLength, this.callbacks.onDropped(aU, jp, aU.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const UU = this.queue[0];
            this.uploadInFlight = !0;
            const pU = await this.upload(UU);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= UU.bytes.byteLength, "uploaded" !== pU.type ? (this.callbacks.onDropped(UU, pU.reason, UU.sequence), this.segmentBroken(UU), "refused" !== pU.type || this.stopped || "telemetry" !== UU.kind || (console.warn(`Session replay uploads refused (${pU.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(pU.reason))) : this.callbacks.onUploaded(UU, UU.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(UU) {
        let pU = null,
          aU = 0;
        for (let cU = 1;; cU++) {
          try {
            if (null === pU) {
              const aU = await this.requestTarget(UU);
              if ("rejected" in aU) {
                if (!aU.retryable) return {
                  type: "refused",
                  reason: aU.reason
                };
                throw new Error(`rejected for now: ${aU.reason}`)
              }
              pU = aU
            }
            try {
              "put" === pU.type ? await this.transport.put(pU.url, UU.bytes, UU.contentType, pU.ifNoneMatch) : await this.transport.post(pU.target, UU.bytes, UU.contentType)
            } catch (EU) {
              if (EU instanceof Xp.d && null !== EU.status && EU.status < 500 && !ep.has(EU.status) && (null === EU.storageCode || !Qp.has(EU.storageCode))) return console.warn(`Session replay ${UU.kind} segment ${UU.sequence} refused by storage:`, EU), {
                type: "dropped",
                reason: EU.message
              };
              throw EU
            }
            return {
              type: "uploaded"
            }
          } catch (EU) {
            const cU = EU instanceof Error ? EU.message : String(EU),
              XU = void 0 === UU.part ? "" : ` part ${UU.part.index}`;
            if (console.warn(`Session replay ${UU.kind} segment ${UU.sequence}${XU} upload failed:`, EU), EU instanceof Xp.d && (403 === EU.status && (pU = null, void 0 !== UU.part && this.targets.expire(UU.kind, UU.sequence, UU.part.index)), ++aU >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: cU
            }
          }
          const XU = Math.min(3e4, this.options.baseBackoffMs * 2 ** (cU - 1));
          if (await this.options.wait(XU * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(UU) {
        const {
          part: pU
        } = UU;
        if (void 0 !== pU) {
          const aU = await this.targets.get(UU.kind, UU.sequence, UU.contentType, pU.index, pU.slots);
          return "rejected" in aU ? aU : {
            type: "post",
            target: aU
          }
        }
        const aU = "dom" === UU.kind ? await this.targets.takeDom(UU.sequence) : void 0;
        if (void 0 !== aU) return {
          type: "put",
          url: aU.uploadUrl,
          ifNoneMatch: aU.ifNoneMatch
        };
        const EU = "telemetry" === UU.kind && UU.bytes.byteLength <= xp ? this.targets.takeTelemetry(UU.sequence) : void 0;
        if (void 0 !== EU) return {
          type: "post",
          target: EU
        };
        const cU = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: UU.kind,
          sequence: UU.sequence,
          contentType: UU.contentType,
          byteLength: UU.bytes.byteLength
        });
        return "rejected" in cU ? cU : {
          type: "put",
          url: cU.uploadUrl,
          ifNoneMatch: cU.ifNoneMatch
        }
      }
    }

    function Jp(UU) {
      return 8 + UU
    }
    class yp {
      constructor(UU, pU, aU, EU, cU) {
        let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = UU, this.slots = pU, this.manifest = aU, this.journal = EU, this.cut = cU, this.joiner = XU, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(UU, pU) {
        switch (UU.type) {
          case "videoSegmentOpened": {
            var aU, EU;
            if (null !== (aU = this.joiner) && void 0 !== aU && aU.accepting) {
              var cU;
              const pU = this.uploader.takeSequence("video");
              this.joiner.open(UU.journalId, pU), this.openJournalId = UU.journalId, null === (cU = this.journal) || void 0 === cU || cU.videoQueued(UU.journalId, pU);
              break
            }
            const XU = this.uploader.openSegment("video", "video/mp4", this.slots, pU);
            this.segments.set(UU.journalId, {
              sequence: XU,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = UU.journalId, null === (EU = this.journal) || void 0 === EU || EU.videoQueued(UU.journalId, XU);
            break
          }
          case "videoPart": {
            var XU;
            if (null !== (XU = this.joiner) && void 0 !== XU && XU.owns(UU.journalId)) {
              const {
                index: pU,
                bytes: aU,
                meta: EU,
                completeUntilUs: cU,
                completeUntilIndex: XU
              } = UU;
              this.joiner.addPart(UU.journalId, {
                index: pU,
                bytes: aU,
                meta: EU,
                completeUntilUs: cU,
                completeUntilIndex: XU
              });
              break
            }
            const pU = this.segments.get(UU.journalId);
            void 0 !== pU && this.enqueuePart(UU.journalId, pU.sequence, UU);
            break
          }
          case "videoSegmentClosed": {
            var dU;
            if (null !== (dU = this.joiner) && void 0 !== dU && dU.owns(UU.journalId)) {
              var HU;
              if (this.openJournalId === UU.journalId && (this.openJournalId = null), UU.parts > 0) this.joiner.close(UU.journalId, UU.parts);
              else this.joiner.forget(UU.journalId), null === (HU = this.journal) || void 0 === HU || HU.videoSettled(UU.journalId);
              break
            }
            const pU = this.segments.get(UU.journalId);
            if (void 0 === pU) break;
            pU.totalParts = UU.parts, this.openJournalId === UU.journalId && (this.openJournalId = null), this.maybeDone(UU.journalId, pU);
            break
          }
        }
      }
      joinedStored(UU, pU, aU) {
        this.manifest.setVideoSegment(pU, aU.meta, null), this.storedWhole.set(pU, UU)
      }
      joinedHandedBack(UU, pU, aU, EU) {
        const cU = {
          sequence: pU,
          settledParts: 0,
          totalParts: EU,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(UU, cU), this.uploader.prefetchTargets("video", pU, "video/mp4", this.slots);
        for (const XU of aU) this.enqueuePart(UU, pU, XU)
      }
      enqueuePart(UU, pU, aU) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: aU.bytes,
          meta: {
            type: "video",
            meta: aU.meta,
            journalId: UU,
            index: aU.index,
            completeUntilUs: aU.completeUntilUs,
            completeUntilIndex: aU.completeUntilIndex
          },
          part: {
            sequence: pU,
            index: aU.index,
            slots: this.slots
          }
        })
      }
      landed(UU, pU) {
        if (null !== UU.completeUntilUs && UU.meta.endMs > UU.meta.startMs) {
          var aU, EU;
          const cU = this.segments.get(UU.journalId);
          void 0 !== cU && (cU.landedParts = UU.index + 1), this.manifest.setVideoSegment(pU, UU.meta, UU.index + 1), null === (aU = this.journal) || void 0 === aU || aU.videoPartLanded(UU.journalId, {
            partsLanded: UU.index + 1,
            completeUntilUs: UU.completeUntilUs,
            meta: UU.meta
          }, null !== (EU = UU.completeUntilIndex) && void 0 !== EU ? EU : 0)
        }
        this.settled(UU)
      }
      dropped(UU) {
        this.settled(UU), UU.journalId === this.openJournalId && UU.journalId !== this.cutJournalId && (this.cutJournalId = UU.journalId, this.cut())
      }
      listed(UU, pU) {
        if (null !== pU)
          for (const [EU, cU] of this.segments) cU.sequence === UU && (cU.listedParts = Math.max(cU.listedParts, pU), this.maybeDone(EU, cU));
        else {
          const pU = this.storedWhole.get(UU);
          var aU;
          void 0 !== pU && (this.storedWhole.delete(UU), null === (aU = this.journal) || void 0 === aU || aU.videoSettled(pU))
        }
      }
      settled(UU) {
        const pU = this.segments.get(UU.journalId);
        void 0 !== pU && (pU.settledParts++, this.maybeDone(UU.journalId, pU))
      }
      maybeDone(UU, pU) {
        if (null === pU.totalParts || pU.settledParts < pU.totalParts) return;
        const aU = pU.listedParts >= pU.landedParts;
        var EU, cU;
        pU.uploaded || (pU.uploaded = !0, this.uploader.closeSegment("video", pU.sequence), aU || null === (EU = this.journal) || void 0 === EU || EU.videoUploaded(UU));
        aU && (this.segments.delete(UU), null === (cU = this.journal) || void 0 === cU || cU.videoSettled(UU))
      }
    }
    var kp = aU(8104),
      op = aU(8100),
      gp = aU(8078);
    const mp = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (wp = 64, Op = ZU.l, 9 + wp * Jp(Op))
    };
    var wp, Op;
    const Ua = {
        msPerSecond: XU.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: XU.desktop.captureFrameCostFloorMs
      },
      pa = {
        count: 1,
        maxBytes: mp.maxBytes
      };
    class aa {
      constructor(UU, pU) {
        this.deps = UU, this.videoStatus = pU, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Rp({
          onFirstCanvas: UU => {
            void 0 === UU.noVideo ? this.attachToCanvas(UU) : (0, op.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = UU.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: UU => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== UU.noVideo ? this.videoUnavailable(UU.noVideo) : null !== this.capture && (this.capture.start(UU), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: UU => {
            this.postToWorker({
              type: "resize",
              cssSize: UU
            })
          },
          onContextLost: () => {
            this.deps.telemetry.writeEvent("contextLost"), this.deps.manifest.flagCurrentGame("hadError")
          },
          onContextRestored: () => {
            this.deps.telemetry.writeEvent("contextRestored")
          }
        })
      }
      attachToCanvas(UU) {
        const pU = this.deps.videoConfig;
        let aU = null,
          EU = "video";
        if ("recorded_stills" === this.videoStatus ? (aU = () => {
            this.startStills(UU)
          }, EU = "stills") : "no_game" === this.videoStatus && null !== pU && (aU = () => {
            this.startVideo(UU, pU), this.setVideoStatus("not_filmed", null)
          }), null !== aU) try {
          aU()
        } catch (cU) {
          console.warn(`Session replay couldn't start its ${EU}; recording DOM and events without it.`, cU), this.videoUnavailable(`${EU} couldn't start: ${cU instanceof Error?cU.message:String(cU)}`)
        }
      }
      startVideo(UU, pU) {
        var aU, EU, cU;
        const XU = new Kp,
          dU = (0, ZU.n)(pU),
          HU = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          sU = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => hU), HU),
          hU = new yp(this.deps.uploader, dU, this.deps.manifest, this.deps.journal, HU, sU);
        this.beginCapture(XU, hU), this.joiner = sU, this.deps.debug.joiner = null !== (aU = null === sU || void 0 === sU ? void 0 : sU.stats) && void 0 !== aU ? aU : null;
        const DU = (0, JU.getOperatingSystem)(),
          vU = (0, tU.b)();
        this.postToWorker({
          type: "init",
          videoConfig: pU,
          partPlan: {
            ...dU,
            partDurationMs: pU.partDurationMs,
            keyframeIntervalMs: pU.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: pU.softwareEncoderPlatforms.includes(DU),
            preferQualityLatency: "ios" === DU
          },
          journalRecordingId: null !== (EU = null === (cU = this.deps.journal) || void 0 === cU ? void 0 : cU.recordingId) && void 0 !== EU ? EU : null
        });
        const AU = fp(pU, DU, vU, Wp.isSupported() && !UU.renderer.endsWith("webgpu"));
        this.capture = new qp(XU, pU.maxFps, {
          msPerSecond: pU.captureBudgetMsPerSecond,
          frameCostFloorMs: AU.frameCostFloorMs
        }, {
          path: AU.path,
          maxMacroblocks: pU.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: UU => {
            this.endVideo(), this.videoStopped("stopped_error", UU)
          },
          pausedChanged: gp.k
        }), this.capture.start(UU)
      }
      startStills(UU) {
        const pU = new Kp,
          aU = new yp(this.deps.uploader, pa, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(pU, aU), this.postToWorker({
          type: "stillsInit",
          plan: mp
        }), this.capture = new qp(pU, 2, Ua, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: UU => {
            this.endVideo(), this.videoStopped("stopped_error", UU)
          },
          pausedChanged: gp.k
        }), this.capture.start(UU)
      }
      beginCapture(UU, pU) {
        UU.onmessage = UU => {
          this.onWorkerMessage(UU.data, pU)
        }, UU.onerror = pU => {
          console.error("Session replay video worker error.", pU.message), this.worker === UU && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${pU.message||"it didn't load"}`))
        }, this.worker = UU, this.uploads = pU, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(UU, pU, aU) {
        return new Zp(UU, this.deps.recording.uploadToken, new Hp(UU.url), {
          stored: (UU, aU, EU) => {
            pU().joinedStored(UU, aU, EU), this.deps.pageExit.segmentLanded()
          },
          handBack: (UU, aU, EU, cU) => {
            pU().joinedHandedBack(UU, aU, EU, cU)
          },
          cut: aU
        }, {
          wait: Lp,
          nowMs: Date.now,
          maxHeldBytes: Fp[this.deps.platformType]
        })
      }
      onWorkerMessage(UU, pU) {
        var aU, EU, cU, XU;
        switch (UU.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), pU.onWorkerMessage(UU, "videoSegmentOpened" === UU.type ? null === (aU = this.deps.dom()) || void 0 === aU ? void 0 : aU.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(UU, document.hidden);
            break;
          case "stats":
            cU = this.deps.debug, XU = UU.stats, cU.workerStats.push(XU), cU.workerStats.length > 120 && cU.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(UU.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = UU.level, null === (EU = this.capture) || void 0 === EU || EU.setMaxFps(UU.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, zU.c)(),
              level: UU.level,
              maxFps: UU.maxFps,
              reason: UU.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${UU.level} (${UU.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(UU.reason)
        }
      }
      videoUnavailable(UU) {
        var pU, aU;
        null === (pU = this.capture) || void 0 === pU || pU.stop(), this.capture = null, null === (aU = this.worker) || void 0 === aU || aU.terminate(), this.worker = null, this.videoStopped("stopped_error", UU)
      }
      videoStopped(UU, pU) {
        (0, op.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = pU, "stopped_error" === UU && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(UU, pU))
      }
      setVideoStatus(UU, pU) {
        this.videoStatus = UU, (0, op.k)(UU) || (0, kp.j)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, gp.m)(UU, pU)
      }
      maybeLogStats(UU) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const pU = Math.round(1e3 * UU.encodedFrames / UU.windowMs);
        console.warn(`Session replay stats: ${pU} fps encoded, ${UU.encodeWidth}x${UU.encodeHeight} ${UU.hardwareAcceleration}`)
      }
      onCellular() {
        (0, op.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var UU;
        null === (UU = this.capture) || void 0 === UU || UU.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const pU = this.worker;
        this.worker = null, setTimeout((() => {
          null === pU || void 0 === pU || pU.terminate()
        }), 15e3)
      }
      postToWorker(UU) {
        var pU;
        null === (pU = this.worker) || void 0 === pU || pU.postMessage(UU)
      }
    }
    const Ea = 3 * YU.d / 4,
      ca = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Xa = aU(43789);
    const da = {
        count: 1,
        maxBytes: ZU.l
      },
      Ha = "image/jpeg";
    class sa {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YU.e;
        this.uploader = UU, this.manifest = pU, this.relay = aU, this.keepalive = EU, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(UU, pU) {
        let {
          bytes: aU,
          small: EU,
          atMs: cU
        } = UU;
        const XU = aU.byteLength <= da.maxBytes ? aU : EU;
        null !== XU && (this.latest = {
          bytes: XU,
          small: EU,
          atMs: cU
        }, pU && this.upload())
      }
      upload() {
        var UU, pU;
        const aU = this.latest;
        if (this.stopped || null === aU || aU.atMs <= (null !== (UU = null === (pU = this.queued) || void 0 === pU ? void 0 : pU.atMs) && void 0 !== UU ? UU : -1 / 0)) return;
        const EU = this.takeSequence();
        this.queued = {
          atMs: aU.atMs,
          sequence: EU
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Ha,
          bytes: aU.bytes,
          meta: {
            type: "still",
            atMs: aU.atMs,
            sequence: EU
          },
          part: {
            sequence: EU,
            index: 0,
            slots: da
          }
        })
      }
      landed(UU) {
        this.manifest.setStill(UU.atMs, UU.sequence), this.uploader.closeSegment("still", UU.sequence)
      }
      dropped(UU) {
        this.uploader.closeSegment("still", UU.sequence)
      }
      beacon() {
        var UU, pU, aU, EU;
        const cU = this.latest;
        if (this.stopped || null === cU || cU.atMs <= (null !== (UU = null === (pU = this.manifest.contents.still) || void 0 === pU ? void 0 : pU.atMs) && void 0 !== UU ? UU : -1 / 0)) return;
        const XU = (null === (aU = this.queued) || void 0 === aU ? void 0 : aU.atMs) === cU.atMs ? this.queued : null;
        if (null !== XU && this.keepalive.isInFlight(Ha)) return void this.manifest.setStill(cU.atMs, XU.sequence);
        const dU = null !== (EU = null === XU || void 0 === XU ? void 0 : XU.sequence) && void 0 !== EU ? EU : this.nextSequence,
          HU = this.uploader.peekTarget("still", dU, 0);
        if (void 0 !== HU)
          for (const sU of [cU.bytes, cU.small])
            if (null !== sU && this.sendBeacon(HU, sU)) return null === XU && this.takeSequence(), void this.manifest.setStill(cU.atMs, dU)
      }
      sendBeacon(UU, pU) {
        var aU, EU;
        const cU = null !== (aU = null === (EU = this.relay) || void 0 === EU ? void 0 : EU.beacon({
          method: "POST",
          url: UU.url,
          fields: UU.fields
        }, pU, Ha, this.keepalive)) && void 0 !== aU ? aU : null;
        if (null !== cU) return cU;
        const {
          form: XU,
          byteLength: dU
        } = (0, Xa.k)(UU, pU, Ha);
        return this.keepalive.sendUploadBeacon(UU.url, XU, dU)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const UU = this.nextSequence++;
        return this.prefetchNext(), UU
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Ha, da)
      }
    }
    var ha = aU(8084),
      Da = aU(43793),
      va = aU(43801),
      Aa = aU(43817),
      na = aU(10474),
      Ma = aU(10481);

    function Ka(UU) {
      return 50 * Math.floor(UU / 50)
    }
    class Va {
      constructor() {
        this.writer = new na.b((0, zU.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(UU, pU, aU) {
        null !== UU && (this.setActionBits(UU.getActionBits(), (0, zU.c)()), this.setPointerLocked(UU.isPointerLocked(), (0, zU.c)()), this.unsubscribers.push(UU.onKey(((UU, pU, EU, cU, XU, dU) => {
          const HU = (0, Ma.f)(UU);
          XU || !aU ? this.writer.writeKey(Ka(dU), HU, pU, EU, cU) : 0 !== HU && null === (0, Ma.j)(UU) && this.writer.writeKey(Ka(dU), 0, pU, EU, cU)
        })), UU.onActions(((UU, pU) => {
          this.setActionBits(UU, pU)
        })), UU.onPointerLock(((UU, pU) => {
          this.setPointerLocked(UU, pU)
        })))), this.unsubscribers.push((0, lp.sb)((() => {
          const UU = (0, lp.h)();
          this.writer.writeFrame((0, zU.c)() - UU, UU), this.framesSinceFpsSample++, pU()
        })))
      }
      writeState(UU, pU) {
        this.writer.writeState((0, zU.c)(), {
          backingWidth: UU.canvas.width,
          backingHeight: UU.canvas.height,
          cssWidth: UU.cssWidth,
          cssHeight: UU.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: UU.renderer,
          pingMs: UU.pingMs,
          hidden: pU,
          qualityLevel: UU.qualityLevel
        })
      }
      writeEvent(UU) {
        this.writer.writeEvent((0, zU.c)(), UU)
      }
      sampleFps() {
        const UU = performance.now(),
          pU = UU - this.lastFpsSampleMs,
          aU = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = UU, this.framesSinceFpsSample = 0, 0 === aU || pU <= 0 ? null : 1e3 * aU / pU
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const UU = this.writer.chunkStartMs,
          pU = (0, zU.c)(),
          aU = this.writer.takeChunk(pU);
        return 0 !== this.actionBits && this.writer.writeActions(pU, this.actionBits), this.pointerLocked && this.writer.writeEvent(pU, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: aU,
          startMs: UU,
          endMs: pU
        }
      }
      stop() {
        for (const UU of this.unsubscribers) UU();
        this.unsubscribers = []
      }
      setPointerLocked(UU, pU) {
        UU !== this.pointerLocked && (this.pointerLocked = UU, this.writer.writeEvent(pU, UU ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(UU, pU) {
        UU !== this.actionBits && (this.actionBits = UU, this.writer.writeActions(Ka(pU), UU))
      }
    }
    var ba = aU(43823);
    class Ca {
      constructor(UU, pU) {
        var aU;
        this.recording = UU, this.telemetry = new Va, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const EU = pU.dryRun ? null : null !== (aU = UU.partJoiner) && void 0 !== aU ? aU : null,
          cU = null === EU ? null : (0, cp.i)(sp(EU)),
          dU = pU.dryRun ? new Xa.c : new Xa.g((0, uU.e)().segmentUploadUrl, {
            relay: cU
          }),
          HU = pU.dryRun ? Up(pU.platformType) : UU.videoConfig && (hU = UU.videoConfig, DU = pU.platformType, {
            ...XU[DU],
            ...hU
          });
        var hU, DU;
        const vU = (0, op.b)(HU);
        this.videoConfig = HU && (0, op.f)(HU), (0, kp.j)((0, op.k)(vU) ? "video" : "dom_only", UU), this.manifest = new iU(UU.recordingId, UU.uploadToken, !pU.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: UU.expiresAtMs - 6e4,
          onSend: UU => {
            var pU;
            null === (pU = this.journal) || void 0 === pU || pU.manifestSent(UU)
          },
          onListed: UU => {
            let {
              list: pU,
              value: aU
            } = UU;
            var EU, cU;
            if ("videoSegments" === pU) null === (EU = this.video.uploads) || void 0 === EU || EU.listed(aU.sequence, null !== (cU = aU.parts) && void 0 !== cU ? cU : null);
            else if ("telemetrySegments" === pU) {
              var XU;
              null === (XU = this.journal) || void 0 === XU || XU.telemetrySettled(aU.sequence)
            } else {
              var dU;
              null === (dU = this.journal) || void 0 === dU || dU.domSettled(aU.sequence)
            }
          }
        }), !pU.dryRun && Aa.b.supported && (this.journal = new vp(new Aa.b, UU, this.manifest.contents, (0, uU.e)())), this.debug = QU(), this.uploader = new tp(dU, UU.uploadToken, {
          ...Np,
          maxBacklogBytes: ca[pU.platformType],
          wait: Lp
        }, {
          onUploaded: (UU, pU) => {
            var aU;
            this.debug.uploadedBytesByKind[UU.kind] = (null !== (aU = this.debug.uploadedBytesByKind[UU.kind]) && void 0 !== aU ? aU : 0) + UU.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(UU.meta, pU, UU.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (UU, pU, aU) => {
            var EU;
            if (console.warn(`Session replay dropped a ${UU.kind} segment: ${pU}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === UU.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (EU = this.video.uploads) || void 0 === EU || EU.dropped(UU.meta);
            else if ("still" === UU.meta.type) this.stills.dropped(UU.meta);
            else if ("telemetry" === UU.meta.type && null !== aU) {
              var cU;
              null === (cU = this.journal) || void 0 === cU || cU.telemetrySettled(aU)
            } else if ("dom" === UU.meta.type && null !== aU) {
              var XU;
              null === (XU = this.journal) || void 0 === XU || XU.domSettled(aU)
            }
          },
          onStopped: UU => {
            this.stop(`uploads refused: ${UU}`)
          }
        }), this.stills = new sa(this.uploader, this.manifest, cU), this.pageExit = new Ap({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var UU, pU;
            null === (UU = this.dom) || void 0 === UU || UU.cut(), null === (pU = this.dom) || void 0 === pU || pU.cutAfterNextBatch()
          },
          postToWorker: UU => {
            this.video.postToWorker(UU)
          },
          writeEvent: UU => {
            this.telemetry.writeEvent(UU)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var UU;
            null === (UU = this.video.joiner) || void 0 === UU || UU.releaseAll()
          }
        }), this.video = new aa({
          recording: UU,
          videoConfig: this.videoConfig,
          joinerAccess: EU,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: pU.dryRun ? {
            logStats: !0 === kU.g.getItem("replayLogStats")
          } : gU,
          platformType: pU.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, vU);
        const AU = pU.dryRun ? pp() : UU.posthog;
        if (this.ownFpsMonitor = null === AU ? new ba.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, sU.n.subscribe("sessionReplayLowFps", (UU => {
            let {
              low: pU
            } = UU;
            this.isStopped || this.onLowFps(pU)
          })), sU.n.subscribe("sessionReplayStayProgress", (UU => {
            !this.isStopped && this.manifest.updateCurrentStay(UU) && this.manifest.sendSoon()
          })), sU.n.subscribe("sessionReplayGameQuit", (UU => {
            let {
              reasons: pU,
              gameName: aU
            } = UU;
            pU.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(aU) && this.pageExit.sendManifest()
          })), null !== pU.currentGame && (this.listStay(pU.currentGame), sU.n.Ov("sessionReplayStayOpened", pU.currentGame.gameNameWithVariation)), this.start(UU.expiresAtMs), this.dom = null, null !== AU) {
          const aU = new PU(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: UU => this.isStopped || this.pageExit.isHiding || document.hidden && !UU
          }, this.journal, new IU.c, pU.dryRun ? null : new eU(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = aU, (0, gp.c)({
            recording: UU,
            posthog: AU,
            videoStatus: this.video.videoStatus,
            dryRun: pU.dryRun,
            timelineJournal: this.journal,
            onDomBatch: UU => {
              aU.add(UU)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var UU, pU;
        return null !== (UU = null === (pU = this.videoConfig) || void 0 === pU ? void 0 : pU.manifestIntervalMs) && void 0 !== UU ? UU : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(UU) {
        const {
          lobbyName: pU,
          ...aU
        } = UU;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === pU ? aU : {
          ...aU,
          lobbyName: pU
        })
      }
      gameJoined(UU) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(UU), sU.n.Ov("sessionReplayStayOpened", UU.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(UU, pU) {
        this.isStopped || (this.manifest.addCreatorGrant(UU, pU), this.manifest.send())
      }
      onLowFps(UU) {
        this.lowFpsOpen = UU, UU && this.manifest.flagCurrentGame("lowFps")
      }
      start(UU) {
        const pU = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var UU;
          this.flushTelemetry(), null === (UU = this.dom) || void 0 === UU || UU.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, UU - Date.now() - 6e4))), this.pageExit.listen(pU), this.telemetry.attach((0, va.d)(), (() => {
          var UU;
          null === (UU = this.video.capture) || void 0 === UU || UU.onAfterRender()
        }), (0, dU.w)(this.recording));
        for (const aU of ["error", "unhandledrejection"]) window.addEventListener(aU, (UU => {
          (0, Da.e)(UU) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: pU
        });
        (0, op.c)((() => {
          this.video.onCellular()
        }), pU), null !== this.journal && (0, ha.d)(pU)
      }
      stop(UU) {
        var pU, aU;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${UU}`), this.debug.stoppedReason = UU, this.lifetime.abort();
          for (const UU of this.timers) clearTimeout(UU);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, gp.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (pU = this.dom) || void 0 === pU || pU.cut(), null === (aU = this.dom) || void 0 === aU || aU.close(), this.video.endVideo(), this.manifest.send(), (0, kp.j)("events_only", this.recording)
        }
      }
      onStateTick() {
        var UU, pU;
        const aU = this.video.canvasWatch.check();
        if (null === aU) return;
        const {
          cssSize: EU
        } = this.video.canvasWatch, cU = (0, HU.c)();
        this.telemetry.writeState({
          canvas: null !== (UU = aU.backing) && void 0 !== UU ? UU : aU.canvas,
          cssWidth: EU.width,
          cssHeight: EU.height,
          renderer: aU.renderer,
          pingMs: cU,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= Ea && this.flushTelemetry();
        const XU = this.telemetry.sampleFps(),
          dU = document.hidden ? null : XU;
        if (null === (pU = this.ownFpsMonitor) || void 0 === pU || pU.addSample(dU, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: dU,
            pingMs: cU
          }), null !== this.video.capture) {
          const {
            averageMs: UU,
            fps: pU,
            grabPath: aU
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: UU,
            budgetFps: pU,
            grabPath: aU
          }
        }
      }
      onSegmentUploaded(UU, pU, aU) {
        var EU;
        if ("video" === UU.type) null === (EU = this.video.uploads) || void 0 === EU || EU.landed(UU, pU);
        else if ("still" === UU.type) this.stills.landed(UU);
        else if ("dom" === UU.type) {
          var cU;
          null === (cU = this.journal) || void 0 === cU || cU.domLanded(pU, UU.chunk), this.manifest.addDomSegment({
            sequence: pU,
            ...UU.chunk
          })
        } else {
          var XU;
          null === (XU = this.journal) || void 0 === XU || XU.telemetryLanded(pU, aU, UU.startMs, UU.endMs), this.manifest.addTelemetrySegment(pU, UU.startMs, UU.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: UU,
          startMs: pU,
          endMs: aU
        } = this.telemetry.takeChunk(), EU = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: UU,
          meta: {
            type: "telemetry",
            startMs: pU,
            endMs: aU
          }
        });
        var cU;
        null !== EU && (null === (cU = this.journal) || void 0 === cU || cU.telemetryQueued(EU, UU, pU, aU));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  40310: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      f: () => HU,
      i: () => XU,
      k: () => dU
    });
    const EU = 4194304,
      cU = 16777216,
      XU = 25,
      dU = 4096,
      HU = 8192
  },
  40301: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU,
      f: () => sU,
      g: () => cU,
      j: () => HU,
      m: () => dU,
      p: () => DU,
      s: () => hU,
      u: () => vU
    });
    var EU = aU(40310);
    const cU = "/v1/part",
      XU = "/v1/finish",
      dU = "/v1/release",
      HU = "/v1/relay",
      sU = EU.b,
      hU = 6e4,
      DU = 15e3;

    function vU(UU) {
      return Math.ceil(UU / 16384 * 1e3)
    }
  },
  10474: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => FU,
      d: () => PU
    });
    var EU = aU(10481);
    const cU = 827609666,
      XU = 2,
      dU = 1,
      HU = 13,
      sU = 1,
      hU = 2,
      DU = 3,
      vU = 4,
      AU = 5,
      nU = 7,
      MU = 19,
      KU = 6,
      VU = 7,
      bU = 7,
      CU = 1,
      rU = 2,
      TU = 4,
      fU = 65535,
      WU = 10,
      qU = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      lU = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function RU(UU) {
      return Math.max(0, Math.min(fU, Math.round(UU)))
    }
    class FU {
      constructor(UU) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(UU)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - HU
      }
      writeFrame(UU, pU) {
        this.reserve(nU);
        const aU = this.view,
          EU = this.length;
        aU.setUint8(EU, sU), aU.setUint32(EU + 1, this.timeUnits(UU), !0), aU.setUint16(EU + 5, RU(100 * pU), !0), this.length += nU
      }
      writeState(UU, pU) {
        this.reserve(MU);
        const aU = this.view,
          EU = this.length;
        aU.setUint8(EU, hU), aU.setUint32(EU + 1, this.timeUnits(UU), !0), aU.setUint16(EU + 5, RU(pU.backingWidth), !0), aU.setUint16(EU + 7, RU(pU.backingHeight), !0), aU.setUint16(EU + 9, RU(pU.cssWidth), !0), aU.setUint16(EU + 11, RU(pU.cssHeight), !0), aU.setUint16(EU + 13, RU(100 * pU.devicePixelRatio), !0), aU.setUint8(EU + 15, qU.indexOf(pU.renderer)), aU.setUint16(EU + 16, null === pU.pingMs ? fU : RU(Math.min(pU.pingMs, fU - 1)), !0), aU.setUint8(EU + 18, (pU.hidden ? 1 : 0) | (7 & pU.qualityLevel) << 1), this.length += MU
      }
      writeEvent(UU, pU) {
        this.reserve(KU);
        const aU = this.length;
        this.view.setUint8(aU, DU), this.view.setUint32(aU + 1, this.timeUnits(UU), !0), this.view.setUint8(aU + 5, lU.indexOf(pU)), this.length += KU
      }
      writeActions(UU, pU) {
        this.reserve(VU);
        const aU = this.length;
        this.view.setUint8(aU, vU), this.view.setUint32(aU + 1, this.timeUnits(UU), !0), this.view.setUint16(aU + 5, pU, !0), this.length += VU
      }
      writeKey(UU, pU, aU, EU, cU) {
        this.reserve(bU);
        const XU = this.length;
        this.view.setUint8(XU, AU), this.view.setUint32(XU + 1, this.timeUnits(UU), !0), this.view.setUint8(XU + 5, pU), this.view.setUint8(XU + 6, (aU ? CU : 0) | (EU ? rU : 0) | (cU ? TU : 0)), this.length += bU
      }
      takeChunk(UU) {
        const pU = this.buffer.slice(0, this.length);
        return this.startChunk(UU), pU
      }
      startChunk(UU) {
        this.baseEpochMs = UU, this.view.setUint32(0, cU, !0), this.view.setUint8(4, XU), this.view.setFloat64(5, UU, !0), this.length = HU
      }
      timeUnits(UU) {
        return Math.max(0, Math.round((UU - this.baseEpochMs) * WU))
      }
      reserve(UU) {
        if (this.length + UU <= this.buffer.byteLength) return;
        const pU = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(pU).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = pU, this.view = new DataView(pU)
      }
    }

    function PU(UU) {
      const pU = new DataView(UU),
        aU = UU.byteLength < HU ? 0 : pU.getUint8(4);
      if (aU < dU || aU > XU || pU.getUint32(0, !0) !== cU) throw new Error(`Not a version ${dU}-${XU} replay telemetry chunk`);
      const RU = pU.getFloat64(5, !0),
        FU = {
          baseEpochMs: RU,
          inputRecorded: aU >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        PU = UU => RU + pU.getUint32(UU, !0) / WU;
      let IU = HU;
      for (; IU < UU.byteLength;) {
        const UU = pU.getUint8(IU);
        if (UU === sU) FU.frames.push({
          atMs: PU(IU + 1),
          cpuFrameMs: pU.getUint16(IU + 5, !0) / 100
        }), IU += nU;
        else if (UU === hU) {
          var ZU;
          const UU = pU.getUint16(IU + 16, !0),
            aU = pU.getUint8(IU + 18);
          FU.states.push({
            atMs: PU(IU + 1),
            backingWidth: pU.getUint16(IU + 5, !0),
            backingHeight: pU.getUint16(IU + 7, !0),
            cssWidth: pU.getUint16(IU + 9, !0),
            cssHeight: pU.getUint16(IU + 11, !0),
            devicePixelRatio: pU.getUint16(IU + 13, !0) / 100,
            renderer: null !== (ZU = qU[pU.getUint8(IU + 15)]) && void 0 !== ZU ? ZU : "unknown",
            pingMs: UU === fU ? null : UU,
            hidden: 1 === (1 & aU),
            qualityLevel: aU >> 1 & 7
          }), IU += MU
        } else if (UU === DU) {
          var xU;
          FU.events.push({
            atMs: PU(IU + 1),
            event: null !== (xU = lU[pU.getUint8(IU + 5)]) && void 0 !== xU ? xU : "none"
          }), IU += KU
        } else if (UU === vU && FU.inputRecorded) FU.actions.push({
          atMs: PU(IU + 1),
          bits: pU.getUint16(IU + 5, !0)
        }), IU += VU;
        else {
          if (UU !== AU || !FU.inputRecorded) throw new Error(`Unknown replay telemetry record type ${UU} at byte ${IU}`);
          {
            var zU;
            const UU = pU.getUint8(IU + 6);
            FU.keys.push({
              atMs: PU(IU + 1),
              code: null !== (zU = EU.c[pU.getUint8(IU + 5)]) && void 0 !== zU ? zU : EU.c[0],
              down: 0 !== (UU & CU),
              bound: 0 !== (UU & rU),
              inPlay: 0 !== (UU & TU)
            }), IU += bU
          }
        }
      }
      return FU
    }
  },
  42508: UU => {
    UU.exports = function(UU, pU, aU, EU) {
      var cU = self || window;
      try {
        try {
          var XU;
          try {
            XU = new cU.Blob([UU])
          } catch (hU) {
            (XU = new(cU.BlobBuilder || cU.WebKitBlobBuilder || cU.MozBlobBuilder || cU.MSBlobBuilder)).append(UU), XU = XU.getBlob()
          }
          var dU = cU.URL || cU.webkitURL,
            HU = dU.createObjectURL(XU),
            sU = new cU[pU](HU, aU);
          return dU.revokeObjectURL(HU), sU
        } catch (hU) {
          return new cU[pU]("data:application/javascript,".concat(encodeURIComponent(UU)), aU)
        }
      } catch (hU) {
        if (!EU) throw Error("Inline worker is not supported");
        return new cU[pU](EU, aU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);