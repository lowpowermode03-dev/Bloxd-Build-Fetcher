export const id = 72;
export const ids = [72];
export const modules = {
  42333: (EE, mE, XE) => {
    function uE() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function OE(EE) {
      return EE instanceof Uint8Array && (!uE() || !Buffer.isBuffer(EE))
    }

    function pE(EE) {
      return EE instanceof ArrayBuffer
    }

    function lE(EE) {
      return !!uE() && Buffer.isBuffer(EE)
    }
    var UE = XE(42337).e,
      DE = XE(42342).e,
      qE = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    mE.b = function(EE) {
      if (!OE(EE) && !pE(EE) && !lE(EE)) throw new TypeError(qE);
      var mE = !1,
        XE = !1;
      OE(EE) ? mE = !0 : pE(EE) && (XE = !0, EE = new Uint8Array(EE));
      var uE, UE, CE, IE = new DE(EE),
        cE = IE.maxCompressedLength();
      if (mE ? (uE = new Uint8Array(cE), CE = IE.compressToBuffer(uE)) : XE ? (uE = new ArrayBuffer(cE), UE = new Uint8Array(uE), CE = IE.compressToBuffer(UE)) : (uE = Buffer.alloc(cE), CE = IE.compressToBuffer(uE)), !uE.slice) {
        var LE = new Uint8Array(Array.prototype.slice.call(uE, 0, CE));
        if (mE) return LE;
        if (XE) return LE.buffer;
        throw new Error("Not implemented")
      }
      return uE.slice(0, CE)
    }
  },
  42342: (EE, mE) => {
    var XE = new Array(15);

    function uE(EE, mE) {
      return 506832829 * EE >>> mE
    }

    function OE(EE, mE) {
      return EE[mE] + (EE[mE + 1] << 8) + (EE[mE + 2] << 16) + (EE[mE + 3] << 24)
    }

    function pE(EE, mE, XE) {
      return EE[mE] === EE[XE] && EE[mE + 1] === EE[XE + 1] && EE[mE + 2] === EE[XE + 2] && EE[mE + 3] === EE[XE + 3]
    }

    function lE(EE, mE, XE, uE, OE) {
      return XE <= 60 ? (uE[OE] = XE - 1 << 2, OE += 1) : XE < 256 ? (uE[OE] = 240, uE[OE + 1] = XE - 1, OE += 2) : (uE[OE] = 244, uE[OE + 1] = XE - 1 & 255, uE[OE + 2] = XE - 1 >>> 8, OE += 3),
        function(EE, mE, XE, uE, OE) {
          var pE;
          for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
        }(EE, mE, uE, OE, XE), OE + XE
    }

    function UE(EE, mE, XE, uE) {
      return uE < 12 && XE < 2048 ? (EE[mE] = 1 + (uE - 4 << 2) + (XE >>> 8 << 5), EE[mE + 1] = 255 & XE, mE + 2) : (EE[mE] = 2 + (uE - 1 << 2), EE[mE + 1] = 255 & XE, EE[mE + 2] = XE >>> 8, mE + 3)
    }

    function DE(EE, mE, XE, uE) {
      for (; uE >= 68;) mE = UE(EE, mE, XE, 64), uE -= 64;
      return uE > 64 && (mE = UE(EE, mE, XE, 60), uE -= 60), UE(EE, mE, XE, uE)
    }

    function qE(EE, mE, UE, qE, CE) {
      for (var IE = 1; 1 << IE <= UE && IE <= 14;) IE += 1;
      var cE = 32 - (IE -= 1);
      "undefined" === typeof XE[IE] && (XE[IE] = new Uint16Array(1 << IE));
      var LE, ME = XE[IE];
      for (LE = 0; LE < ME.length; LE++) ME[LE] = 0;
      var eE, AE, PE, oE, JE, TE, yE, bE, HE, hE, jE = mE + UE,
        zE = mE,
        QE = mE,
        SE = !0;
      if (UE >= 15)
        for (eE = jE - 15, PE = uE(OE(EE, mE += 1), cE); SE;) {
          TE = 32, oE = mE;
          do {
            if (AE = PE, yE = TE >>> 5, TE += 1, oE = (mE = oE) + yE, mE > eE) {
              SE = !1;
              break
            }
            PE = uE(OE(EE, oE), cE), JE = zE + ME[AE], ME[AE] = mE - zE
          } while (!pE(EE, mE, JE));
          if (!SE) break;
          CE = lE(EE, QE, mE - QE, qE, CE);
          do {
            for (bE = mE, HE = 4; mE + HE < jE && EE[mE + HE] === EE[JE + HE];) HE += 1;
            if (mE += HE, CE = DE(qE, CE, bE - JE, HE), QE = mE, mE >= eE) {
              SE = !1;
              break
            }
            ME[uE(OE(EE, mE - 1), cE)] = mE - 1 - zE, JE = zE + ME[hE = uE(OE(EE, mE), cE)], ME[hE] = mE - zE
          } while (pE(EE, mE, JE));
          if (!SE) break;
          PE = uE(OE(EE, mE += 1), cE)
        }
      return QE < jE && (CE = lE(EE, QE, jE - QE, qE, CE)), CE
    }

    function CE(EE) {
      this.array = EE
    }
    CE.prototype.maxCompressedLength = function() {
      var EE = this.array.length;
      return 32 + EE + Math.floor(EE / 6)
    }, CE.prototype.compressToBuffer = function(EE) {
      var mE, XE = this.array,
        uE = XE.length,
        OE = 0,
        pE = 0;
      for (pE = function(EE, mE, XE) {
          do {
            mE[XE] = 127 & EE, (EE >>>= 7) > 0 && (mE[XE] += 128), XE += 1
          } while (EE > 0);
          return XE
        }(uE, EE, pE); OE < uE;) pE = qE(XE, OE, mE = Math.min(uE - OE, 65536), EE, pE), OE += mE;
      return pE
    }, mE.e = CE
  },
  42337: (EE, mE) => {
    var XE = [0, 255, 65535, 16777215, 4294967295];

    function uE(EE, mE, XE, uE, OE) {
      var pE;
      for (pE = 0; pE < OE; pE++) XE[uE + pE] = EE[mE + pE]
    }

    function OE(EE, mE, XE, uE) {
      var OE;
      for (OE = 0; OE < uE; OE++) EE[mE + OE] = EE[mE - XE + OE]
    }

    function pE(EE) {
      this.array = EE, this.pos = 0
    }
    pE.prototype.readUncompressedLength = function() {
      for (var EE, mE, XE = 0, uE = 0; uE < 32 && this.pos < this.array.length;) {
        if (EE = this.array[this.pos], this.pos += 1, (mE = 127 & EE) << uE >>> uE !== mE) return -1;
        if (XE |= mE << uE, EE < 128) return XE;
        uE += 7
      }
      return -1
    }, pE.prototype.uncompressToBuffer = function(EE) {
      for (var mE, pE, lE, UE, DE = this.array, qE = DE.length, CE = this.pos, IE = 0; CE < DE.length;)
        if (mE = DE[CE], CE += 1, 0 === (3 & mE)) {
          if ((pE = 1 + (mE >>> 2)) > 60) {
            if (CE + 3 >= qE) return !1;
            lE = pE - 60, pE = 1 + ((pE = DE[CE] + (DE[CE + 1] << 8) + (DE[CE + 2] << 16) + (DE[CE + 3] << 24)) & XE[lE]), CE += lE
          }
          if (CE + pE > qE) return !1;
          uE(DE, CE, EE, IE, pE), CE += pE, IE += pE
        } else {
          switch (3 & mE) {
            case 1:
              pE = 4 + (mE >>> 2 & 7), UE = DE[CE] + (mE >>> 5 << 8), CE += 1;
              break;
            case 2:
              if (CE + 1 >= qE) return !1;
              pE = 1 + (mE >>> 2), UE = DE[CE] + (DE[CE + 1] << 8), CE += 2;
              break;
            case 3:
              if (CE + 3 >= qE) return !1;
              pE = 1 + (mE >>> 2), UE = DE[CE] + (DE[CE + 1] << 8) + (DE[CE + 2] << 16) + (DE[CE + 3] << 24), CE += 4
          }
          if (0 === UE || UE > IE) return !1;
          OE(EE, IE, UE, pE), IE += pE
        } return !0
    }, mE.e = pE
  },
  42327: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      SessionReplayRecorder: () => CX
    });
    const uE = {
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
      OE = {
        ...uE,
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
      pE = {
        desktop: uE,
        mobile: {
          ...OE,
          maxFps: 5
        },
        tablet: OE
      };
    var lE = XE(5659),
      UE = XE(1824),
      DE = XE(33),
      qE = XE(38584);
    const CE = [2, 4, 9, 3],
      IE = lE.h,
      cE = [IE.MouseInteraction, IE.MouseMove, IE.TouchMove],
      LE = [IE.MouseMove, IE.MouseInteraction, IE.Scroll, IE.ViewportResize, IE.Input, IE.TouchMove, IE.MediaInteraction, IE.Drag],
      ME = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function eE(EE) {
      if ("object" !== typeof EE || null === EE || Array.isArray(EE)) return !1;
      const mE = EE.timestamp;
      return "number" === typeof mE && mE > 0 && mE <= 864e13
    }

    function AE(EE) {
      var mE;
      return EE.type === lE.d.IncrementalSnapshot ? null === (mE = EE.data) || void 0 === mE ? void 0 : mE.source : void 0
    }
    class PE {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(EE) {
        this.eventCount++;
        const mE = AE(EE);
        this.timestamps.push(EE.timestamp), this.active.push(function(EE) {
          var mE;
          return LE.includes(AE(EE)) || EE.type === lE.d.Custom && (null === (mE = EE.data) || void 0 === mE ? void 0 : mE.tag) === lE.s.active
        }(EE));
        const XE = function(EE) {
          var mE;
          const XE = EE.data;
          if (EE.type === lE.d.Custom && "$json_ld" === (null === XE || void 0 === XE ? void 0 : XE.tag)) return;
          const uE = "string" === typeof(null === XE || void 0 === XE ? void 0 : XE.href) ? XE.href.trim() : void 0,
            OE = "string" === typeof(null === XE || void 0 === XE || null === (mE = XE.payload) || void 0 === mE ? void 0 : mE.href) ? XE.payload.href.trim() : void 0;
          return uE || OE || void 0
        }(EE);
        XE && this.addUrl(XE), mE === IE.MouseInteraction && CE.includes(EE.data.type) && this.clickCount++, mE === IE.Input && this.keypressCount++, cE.includes(mE) && this.mouseActivityCount++;
        const uE = EE.data;
        if (EE.type === lE.d.Plugin && "rrweb/console@1" === (null === uE || void 0 === uE ? void 0 : uE.plugin)) {
          var OE;
          const EE = ME.get(null === (OE = uE.payload) || void 0 === OE ? void 0 : OE.level);
          "warn" === EE ? this.consoleWarnCount++ : "error" === EE ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(EE) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: EE,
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
      addUrl(EE) {
        const mE = EE.slice(0, qE.h);
        this.firstUrl ??= mE, this.urls.size < qE.f && !this.urls.has(mE) && this.urlsLength + mE.length <= qE.e && (this.urls.add(mE), this.urlsLength += mE.length)
      }
      activeMs() {
        var EE;
        const mE = this.timestamps.map(((EE, mE) => mE)).sort(((EE, mE) => this.timestamps[EE] - this.timestamps[mE]));
        let XE = 0,
          uE = null,
          OE = 0;
        for (const lE of mE) {
          const EE = this.timestamps[lE],
            mE = this.active[lE],
            UE = !uE || mE && !uE.isActive || uE.isActive && OE + 5e3 < EE;
          var pE;
          if (OE = mE ? EE : OE, UE) null !== (pE = uE) && void 0 !== pE && pE.isActive && (XE += Math.max(1, uE.end - uE.start)), uE = {
            start: EE,
            end: EE,
            isActive: mE
          };
          else uE.end = EE
        }
        return null !== (EE = uE) && void 0 !== EE && EE.isActive && (XE += Math.max(1, uE.end - uE.start)), Math.floor(XE)
      }
    }
    const oE = qE.d / 3;
    class JE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = EE, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new PE, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(EE) {
        const mE = EE.events.filter(eE),
          XE = mE.map((mE => JSON.stringify([EE.windowId, mE]) + "\n"));
        if (0 === XE.length) return [];
        const uE = [],
          OE = XE.reduce(((EE, mE) => EE + mE.length), 0);
        !this.isEmpty && this.chars + OE > this.chunkChars && uE.push(this.finish());
        let pE = !1;
        return mE.forEach(((EE, mE) => {
          const OE = XE[mE];
          !this.isEmpty && this.chars + OE.length > this.chunkChars && (uE.push(this.finish()), pE = !1), pE || (this.counter.addMessage(), pE = !0), this.counter.addEvent(EE), this.lines.push(OE), this.chars += OE.length, this.startMs = Math.min(this.startMs, EE.timestamp), this.endMs = Math.max(this.endMs, EE.timestamp), this.holdsSnapshot ||= EE.type === lE.d.FullSnapshot || EE.type === lE.d.Meta
        })), uE.filter((EE => null !== EE))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: EE,
          endMs: mE,
          counter: XE,
          holdsSnapshot: uE,
          chunkIndex: OE,
          tailedChars: pE
        } = this, lE = {
          text: this.lines.join(""),
          startMs: EE,
          endMs: mE,
          counter: XE,
          holdsSnapshot: uE,
          chunkIndex: OE,
          tailedChars: pE
        };
        return this.reset(), lE
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > oE) return null;
        const EE = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, EE
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new PE, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function TE(EE) {
      let {
        text: mE
      } = EE;
      return mE.length <= oE
    }

    function yE(EE) {
      const {
        text: mE,
        startMs: XE,
        endMs: uE,
        counter: OE,
        chunkIndex: pE,
        tailedChars: lE
      } = EE;
      return lE !== mE.length && TE(EE) ? {
        chunkIndex: pE,
        fromChar: lE,
        text: mE.slice(lE),
        startMs: XE,
        endMs: uE,
        summary: OE.finish(0)
      } : null
    }

    function bE(EE, mE) {
      let {
        startMs: XE,
        endMs: uE,
        counter: OE,
        holdsSnapshot: pE
      } = EE, {
        bytes: lE,
        inflatedBytes: UE
      } = mE;
      return lE.byteLength > qE.b || UE > qE.d ? (console.warn(`Session replay: dropped a ${UE}-byte page recording chunk, over the size limits`), null) : {
        bytes: lE,
        startMs: XE,
        endMs: uE,
        summary: OE.finish(UE),
        holdsSnapshot: pE
      }
    }
    var HE = XE(42331);
    class hE {
      constructor(EE, mE, XE, uE, OE) {
        this.uploader = EE, this.timing = mE, this.journal = XE, this.packer = uE, this.exit = OE, this.writer = new JE, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(EE) {
        this.pack(this.writer.add(EE)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const mE = this.journal;
        null === mE || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const EE = this.writer.takeTail();
          null !== EE && mE.domTail(EE)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const EE = this.writer.finish();
        this.pack(null === EE ? [] : [EE])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const EE = this.packing[this.packing.length - 1];
        return void 0 !== EE ? new Promise((mE => {
          const XE = EE.onQueued;
          EE.onQueued = () => {
            null === XE || void 0 === XE || XE(), mE()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(EE) {
        const mE = EE.filter((EE => {
            const mE = function(EE) {
              let {
                text: mE
              } = EE;
              return mE.length <= qE.d || (console.warn(`Session replay: dropped a page recording chunk of ${mE.length} characters, over the size limits`), !1)
            }(EE);
            var XE;
            mE || (null === (XE = this.journal) || void 0 === XE || XE.domTailDropped(EE.chunkIndex));
            return mE
          })),
          XE = this.journalWorks() && mE.every((EE => TE(EE))) && this.packing.every((EE => EE.journalled));
        if (this.timing.packsNow(XE)) {
          for (const EE of mE) this.packing.push({
            text: EE,
            packed: null,
            journalled: this.tailHolds(EE)
          });
          for (const EE of [...this.packing]) this.packHere(EE);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const uE of mE) {
          const EE = null === this.journal ? null : yE(uE);
          null !== EE && this.journal.domTail(EE);
          const mE = {
            text: uE,
            packed: null,
            journalled: this.tailHolds(uE)
          };
          this.packing.push(mE), this.packer.pack(uE.text).then((EE => {
            mE.packed = EE, this.queuePacked()
          }), (() => {
            this.packHere(mE), this.queuePacked()
          }))
        }
      }
      packHere(EE) {
        const mE = this.packing.indexOf(EE);
        if (!(mE < 0)) try {
          EE.packed ??= (0, HE.d)(EE.text.text)
        } catch (OE) {
          var XE, uE;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", OE), this.packing.splice(mE, 1), null === (XE = this.journal) || void 0 === XE || XE.domTailDropped(EE.text.chunkIndex), null === (uE = EE.onQueued) || void 0 === uE || uE.call(EE)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(EE) {
        return this.journalWorks() && TE(EE)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: EE,
            packed: mE,
            onQueued: XE
          } = this.packing.shift();
          this.enqueue(EE.chunkIndex, bE(EE, mE)), null === XE || void 0 === XE || XE()
        }
      }
      enqueue(EE, mE) {
        var XE, uE;
        if (null === mE) return void(null === (uE = this.journal) || void 0 === uE || uE.domTailDropped(EE));
        const {
          startMs: OE,
          endMs: pE,
          summary: lE,
          holdsSnapshot: UE
        } = mE, DE = mE.bytes.buffer, qE = {
          startMs: OE,
          endMs: pE,
          byteLength: DE.byteLength,
          summary: lE
        }, CE = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: DE,
          meta: {
            type: "dom",
            chunk: qE
          },
          dropLast: UE
        };
        if (null !== (XE = this.exit) && void 0 !== XE && XE.takes(DE.byteLength)) return void this.exit.send(CE, EE);
        const IE = this.uploader.enqueue(CE);
        var cE, LE;
        null === IE ? null === (cE = this.journal) || void 0 === cE || cE.domTailDropped(EE) : null === (LE = this.journal) || void 0 === LE || LE.domQueued(IE, DE, qE, EE)
      }
    }
    var jE = XE(42346),
      zE = XE(42362),
      QE = XE(6256),
      SE = XE(42353),
      iE = XE(9625),
      sE = XE(42357),
      RE = XE(42376),
      BE = XE(42383),
      fE = XE(42391);

    function KE() {
      return (0, sE.c)().manifestUrl
    }
    const gE = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class WE {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = mE, this.sendEnabled = XE, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...gE,
          ...uE
        };
        const OE = Math.round((0, SE.b)());
        this.manifest = {
          recordingId: EE,
          startedAtMs: OE,
          endedAtMs: OE,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(EE, mE, XE) {
        const uE = {
            sequence: EE,
            ...mE,
            startMs: Math.round(mE.startMs),
            endMs: Math.round(mE.endMs),
            ...null === XE ? {} : {
              parts: XE
            }
          },
          OE = this.manifest.videoSegments.findIndex((mE => mE.sequence === EE)); - 1 === OE ? this.manifest.videoSegments.push(uE) : this.manifest.videoSegments[OE] = uE, this.sendSoon()
      }
      setStill(EE, mE) {
        var XE, uE;
        EE > (null !== (XE = null === (uE = this.manifest.still) || void 0 === uE ? void 0 : uE.atMs) && void 0 !== XE ? XE : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(EE),
          sequence: mE
        }, this.sendSoon())
      }
      addTelemetrySegment(EE, mE, XE) {
        this.manifest.telemetrySegments.push({
          sequence: EE,
          startMs: Math.round(mE),
          endMs: Math.round(XE)
        }), this.sendSoon()
      }
      addDomSegment(EE) {
        this.pendingDom.add(EE), this.sendSoon(2e3)
      }
      addCreatorGrant(EE, mE) {
        this.creatorGrants.set(EE, mE)
      }
      gameJoined(EE) {
        this.gameLeft(), this.manifest.games.push({
          ...EE,
          joinedAtMs: Math.round((0, SE.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(EE) {
        const mE = this.manifest.games.at(-1);
        return !(!mE || (null === EE ? null !== mE.leftAtMs : mE.gameNameWithVariation !== EE)) && (mE.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(EE) {
        const mE = this.manifest.games.at(-1);
        mE && null === mE.leftAtMs && (mE[EE] = !0)
      }
      updateCurrentStay(EE) {
        var mE, XE, uE;
        const OE = this.manifest.games.at(-1);
        if (!OE || null !== OE.leftAtMs) return !1;
        const pE = (0, iE.q)(OE.furthestStep, EE.furthestStep),
          lE = Math.max(null !== (mE = OE.unboundKeyPresses) && void 0 !== mE ? mE : 0, null !== (XE = EE.unboundKeyPresses) && void 0 !== XE ? XE : 0);
        return (pE !== OE.furthestStep || lE !== (null !== (uE = OE.unboundKeyPresses) && void 0 !== uE ? uE : 0)) && (void 0 !== pE && (OE.furthestStep = pE), lE > 0 && (OE.unboundKeyPresses = lE), !0)
      }
      gameLeft() {
        const EE = this.manifest.games.at(-1);
        EE && null === EE.leftAtMs && (EE.leftAtMs = Math.round((0, SE.b)()))
      }
      sendSoon() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(EE, (() => []))
      }
      sendShortly(EE) {
        this.schedule(1e3, EE)
      }
      send() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var mE;
        if (this.sending) return void(this.queuedSend = xE(null !== (mE = this.queuedSend) && void 0 !== mE ? mE : [], EE));
        const XE = this.prepareSend(EE);
        null !== XE && (this.sending = !0, this.postInTurn(XE).then((EE => {
          this.sending = !1, this.retries = "retryLater" === EE ? this.retries + 1 : 0;
          const mE = this.queuedSend;
          null !== mE ? (this.queuedSend = null, this.send(mE)) : "retryLater" === EE && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: XE
          }
          of null !== (mE = this.prepareSend(EE)) && void 0 !== mE ? mE : []) {
          var mE;
          RE.g.sendBeacon(KE(), JSON.stringify(XE)) || (0, BE.e)(KE(), XE)
        }
      }
      async postInTurn(EE) {
        for (const {
            request: mE,
            items: XE
          }
          of EE) {
          const EE = await (0, BE.e)(KE(), mE);
          if ("retryLater" === EE) return EE;
          for (const mE of XE) mE.ack("uploaded" === EE);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(EE, mE) {
        const XE = Date.now() + EE;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= XE) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const uE = setTimeout((() => {
          this.send(mE())
        }), EE);
        this.sendTimer = {
          timer: uE,
          dueMs: XE
        }
      }
      prepareSend(EE) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, SE.b)());
        const mE = this.pendingItems(EE);
        return this.options.onSend({
          ...this.manifest,
          games: mE.flatMap((EE => "games" === EE.list ? [EE.value] : []))
        }), (0, fE.c)(this.requestBase(this.manifest.endedAtMs), mE)
      }
      requestBase(EE) {
        const {
          recordingId: mE,
          startedAtMs: XE,
          still: uE
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: mE,
            startedAtMs: XE,
            endedAtMs: EE,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === uE ? {} : {
              still: uE
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(EE) {
        const mE = [];
        for (const uE of this.creatorGrants.values()) this.ackedGrants.has(uE) || mE.push({
          list: "creatorGrants",
          value: uE,
          ack: () => {
            this.ackedGrants.add(uE)
          }
        });
        for (const uE of this.manifest.games) {
          const EE = JSON.stringify(uE);
          this.ackedGames.get(uE) !== EE && mE.push({
            list: "games",
            value: {
              ...uE
            },
            ack: () => {
              this.ackedGames.set(uE, EE)
            }
          })
        }
        for (const uE of this.manifest.videoSegments) this.ackedVideo.get(uE.sequence) !== uE && mE.push({
          list: "videoSegments",
          value: uE,
          ack: EE => {
            this.ackedVideo.set(uE.sequence, uE), EE && this.options.onListed({
              list: "videoSegments",
              value: uE
            })
          }
        });
        const XE = new Set;
        for (const uE of this.manifest.telemetrySegments) XE.add(uE.sequence), this.ackedTelemetry.has(uE) || mE.push({
          list: "telemetrySegments",
          value: uE,
          ack: EE => {
            this.ackedTelemetry.add(uE), EE && this.options.onListed({
              list: "telemetrySegments",
              value: uE
            })
          }
        });
        for (const uE of this.pendingDom) mE.push({
          list: "domSegments",
          value: uE,
          ack: EE => {
            this.pendingDom.delete(uE), EE && this.options.onListed({
              list: "domSegments",
              value: uE
            })
          }
        });
        for (const uE of xE([], EE)) XE.has(uE.sequence) || mE.push({
          list: "telemetrySegments",
          value: uE,
          ack: () => {}
        });
        return mE
      }
    }

    function xE(EE, mE) {
      const XE = [...EE];
      for (const uE of mE) XE.some((EE => EE.sequence === uE.sequence)) || XE.push({
        sequence: uE.sequence,
        startMs: Math.round(uE.startMs),
        endMs: Math.round(uE.endMs)
      });
      return XE
    }
    class NE {
      constructor(EE, mE, XE, uE) {
        this.manifest = EE, this.uploader = mE, this.journal = XE, this.leaving = uE
      }
      takes(EE) {
        return this.leaving() && EE <= zE.c
      }
      send(EE, mE) {
        var XE;
        const uE = this.uploader.takeSequence("dom"),
          {
            chunk: OE
          } = EE.meta;
        null === (XE = this.journal) || void 0 === XE || XE.domQueued(uE, EE.bytes, OE, mE);
        const pE = this.manifest.requestBase(Math.max(Math.round((0, SE.b)()), OE.endMs)),
          lE = {
            ...pE,
            manifest: {
              ...pE.manifest,
              domSegments: [{
                sequence: uE,
                ...OE
              }]
            },
            domChunks: [(0, QE.f)(new Uint8Array(EE.bytes))]
          };
        (0, BE.e)(KE(), lE).then((mE => {
          var XE;
          "uploaded" === mE ? null === (XE = this.journal) || void 0 === XE || XE.domSettled(uE) : this.uploader.enqueue({
            ...EE,
            sequence: uE
          })
        }))
      }
    }
    var FE = XE(5744),
      wE = XE(129),
      GE = XE(140),
      vE = XE(51),
      nE = XE(7296);
    const VE = {
      logStats: !1
    };

    function YE(EE) {
      const mE = vE.f.getItem(EE);
      return "number" === typeof mE && Number.isFinite(mE) ? mE : null
    }

    function kE(EE, mE, XE, uE) {
      const OE = vE.f.getItem(EE);
      return OE === mE ? [(0, wE.getOperatingSystem)()] : OE === XE ? [] : uE
    }

    function rE(EE) {
      const mE = vE.f.getItem("replayGrab");
      return "stream" === mE ? [(0, FE.d)()] : "videoFrame" === mE || "bitmap" === mE ? [] : EE
    }
    var ZE = XE(38576),
      dE = XE(1562),
      aE = XE(42393),
      tE = XE(42398);

    function Em(EE) {
      return `replayJoiner/${EE}`
    }
    class mm {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RE.g;
        this.baseUrl = EE, this.keepalive = mE
      }
      postPart(EE, mE) {
        const XE = (0, aE.h)(EE, mE),
          uE = ZE.q + (0, ZE.y)(XE.size);
        return this.post(ZE.h, XE, XE.size, uE, EE.sequence)
      }
      finish(EE) {
        const mE = JSON.stringify(EE);
        return this.post(ZE.e, mE, (0, RE.i)(mE), 2 * ZE.q, EE.sequence)
      }
      release(EE) {
        return !this.keepalive.isInFlight(Em(EE.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${ZE.n}`, JSON.stringify(EE))
      }
      async post(EE, mE, XE, uE, OE) {
        const pE = `${this.baseUrl}${EE}`,
          lE = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: mE,
            signal: (0, dE.y)(uE)
          },
          UE = XE <= RE.d ? await this.keepalive.fetch(pE, lE, XE, Em(OE)) : await fetch(pE, lE);
        if (!UE.ok) throw new tE.b(`Part joiner ${EE} failed with ${UE.status}`, UE.status);
        return await UE.json()
      }
    }

    function Xm(EE) {
      return {
        releaseUrl: `${EE.url}${ZE.n}`,
        token: EE.token,
        relay: {
          url: `${EE.url}${ZE.k}`,
          maxBytes: ZE.f
        }
      }
    }
    var um = XE(7302);

    function Om(EE) {
      return {
        ...EE,
        videoSegments: [],
        telemetrySegments: [],
        games: EE.games.map((EE => ({
          ...EE
        })))
      }
    }
    class pm {
      constructor(EE, mE, XE, uE) {
        var OE;
        this.journal = EE, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: mE.recordingId,
          uploadToken: mE.uploadToken,
          expiresAtMs: mE.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Om(XE),
          endpoints: uE,
          lateUploadUntilMs: mE.expiresAtMs + zE.f,
          ...void 0 === mE.partJoiner ? {} : {
            partJoiner: Xm(mE.partJoiner)
          }
        }, null === (OE = navigator.locks) || void 0 === OE || OE.request((0, um.s)(mE.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(EE) {
        this.record.manifest = Om(EE), this.putRecording()
      }
      videoQueued(EE, mE) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, mE + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), EE, mE)
      }
      videoPartLanded(EE, mE, XE) {
        this.landedVideo.set(EE, {
          segmentId: EE,
          ...mE
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: EE,
          ...mE
        }, XE)
      }
      telemetryQueued(EE, mE, XE, uE) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: EE,
          startMs: XE,
          endMs: uE,
          bytes: mE
        })
      }
      videoUploaded(EE) {
        this.journal.removeVideoChunks(this.record.recordingId, EE)
      }
      videoSettled(EE) {
        this.landedVideo.delete(EE), this.journal.removeVideo(this.record.recordingId, EE)
      }
      telemetryLanded(EE, mE, XE, uE) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: EE,
          startMs: XE,
          endMs: uE,
          bytes: mE,
          landed: !0
        })
      }
      telemetrySettled(EE) {
        this.journal.removeTelemetry(this.record.recordingId, EE)
      }
      domQueued(EE, mE, XE, uE) {
        var OE;
        this.record.nextDomSequence = Math.max(null !== (OE = this.record.nextDomSequence) && void 0 !== OE ? OE : 0, EE + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: EE,
          chunk: XE,
          bytes: mE
        }, uE)
      }
      domTail(EE) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...EE
        })
      }
      domTailDropped(EE) {
        this.journal.removeDomTail(this.record.recordingId, EE)
      }
      domLanded(EE, mE) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: EE,
          chunk: mE,
          bytes: null
        })
      }
      domSettled(EE) {
        this.journal.removeDom(this.record.recordingId, EE)
      }
      timelineQueued(EE) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: EE.uuid,
          event: EE
        })
      }
      timelineSettled(EE) {
        this.journal.removeTimeline(this.record.recordingId, EE)
      }
      setMarker() {
        vE.f.setItem(um.l, !0)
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
    class lm {
      constructor(EE) {
        this.deps = EE, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(EE) {
        document.addEventListener("visibilitychange", (() => {
          const EE = document.hidden;
          this.deps.writeEvent(EE ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: EE
          }), EE ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: EE
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: EE
        }), window.addEventListener("pagehide", (EE => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), EE.persisted || this.deps.releaseJoined()
        }), {
          signal: EE
        })
      }
      flushTelemetryOnExit() {
        const EE = performance.now();
        EE - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = EE)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((EE => {
          let {
            sequence: mE,
            meta: XE
          } = EE;
          return "telemetry" === XE.type ? [{
            sequence: mE,
            startMs: XE.startMs,
            endMs: XE.endMs
          }] : []
        }))
      }
    }
    var Um = XE(41081),
      Dm = XE.n(Um);

    function qm() {
      return Dm()('/*! For license information please see sessionReplayVideo.worker.9ea60e77.worker.js.LICENSE.txt */\n(()=>{var EE={10:()=>{}},mE={};function XE(uE){var OE=mE[uE];if(void 0!==OE)return OE.exports;var pE=mE[uE]={exports:{}};return EE[uE](pE,pE.exports,XE),pE.exports}(()=>{var EE,mE=Object.getPrototypeOf?EE=>Object.getPrototypeOf(EE):EE=>EE.__proto__;XE.t=function(uE,OE){if(1&OE&&(uE=this(uE)),8&OE)return uE;if("object"===typeof uE&&uE){if(4&OE&&uE.__esModule)return uE;if(16&OE&&"function"===typeof uE.then)return uE}var pE=Object.create(null);XE.r(pE);var lE={};EE=EE||[null,mE({}),mE([]),mE(mE)];for(var UE=2&OE&&uE;"object"==typeof UE&&!~EE.indexOf(UE);UE=mE(UE))Object.getOwnPropertyNames(UE).forEach((EE=>lE[EE]=()=>uE[EE]));return lE.default=()=>uE,XE.d(pE,lE),pE}})(),XE.d=(EE,mE)=>{for(var uE in mE)XE.o(mE,uE)&&!XE.o(EE,uE)&&Object.defineProperty(EE,uE,{enumerable:!0,get:mE[uE]})},XE.o=(EE,mE)=>Object.prototype.hasOwnProperty.call(EE,mE),XE.r=EE=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(EE,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(EE,"__esModule",{value:!0})};let uE=Date.now()-performance.now();function OE(){const EE=performance.now(),mE=Date.now();return Math.abs(mE-(EE+uE))>20&&(uE=mE-EE),EE+uE}class pE{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(EE){const mE=OE()-EE;(mE<this.offsetMs||mE-this.offsetMs>1e3)&&(this.offsetMs=mE)}recordingMs(EE){return EE/1e3+this.offsetMs}}const lE=[66,88,70,80];function UE(EE){return 8+EE}function DE(EE){const mE=new Uint8Array(function(EE){return EE.reduce(((EE,mE)=>EE+UE(mE.bytes.byteLength)),9)}(EE)),XE=new DataView(mE.buffer);mE.set(lE,0),XE.setUint8(4,1),XE.setUint32(5,EE.length,!0);let uE=9,OE=9+8*EE.length;for(const pE of EE)XE.setUint32(uE,Math.max(0,Math.round(pE.offsetMs)),!0),XE.setUint32(uE+4,pE.bytes.byteLength,!0),mE.set(new Uint8Array(pE.bytes),OE),uE+=8,OE+=pE.bytes.byteLength;return mE.buffer}const qE=[...[.7,.6,.5,.42,.35].map((EE=>({width:640,quality:EE}))),{width:480,quality:.35},{width:360,quality:.35}],CE=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function IE(){return new cE(qE,28e3)}class cE{constructor(EE,mE){this.steps=EE,this.targetBytes=mE,this.index=0}get step(){return this.steps[this.index]}record(EE){EE>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):EE<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class LE{constructor(EE){this.post=EE,this.full=IE(),this.small=new cE(CE,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(EE,mE){if(this.due(EE.timestamp))try{this.start(ME(EE,EE.displayWidth,EE.displayHeight,this.full.step.width),null,mE)}catch(XE){this.fail(XE)}}offerEncoded(EE,mE,XE,uE){if(this.due(XE))try{this.start(EE,mE.slice(0),uE)}catch(OE){this.fail(OE)}}due(EE){return!(this.failed||this.encoding||EE-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=EE,!0)}start(EE,mE,XE){const uE=ME(EE,EE.width,EE.height,this.small.step.width);this.encoding=!0,this.encode(EE,mE,uE,XE).finally((()=>{this.encoding=!1}))}async encode(EE,mE,XE,uE){try{const[OE,pE]=await Promise.all([null!==mE&&void 0!==mE?mE:this.encodeFull(EE),XE.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(pE.size);const lE=pE.size<=8192?await pE.arrayBuffer():null;this.post({type:"still",bytes:OE,small:lE,atMs:uE},null===lE?[OE]:[OE,lE])}catch(OE){this.fail(OE)}}async encodeFull(EE){const mE=await EE.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(mE.size),mE.arrayBuffer()}fail(EE){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",EE)}}function ME(EE,mE,XE,uE){const OE=Math.min(uE,mE),pE=Math.max(1,Math.round(XE*OE/mE)),lE=new OffscreenCanvas(OE,pE),UE=lE.getContext("2d");if(null===UE)throw new Error("no 2D context");return UE.drawImage(EE,0,0,OE,pE),lE}class eE{constructor(EE,mE){this.plan=EE,this.post=mE,this.ladder=IE(),this.clock=new pE,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new LE(mE)}handleFrame(EE,mE,XE){if(this.clock.noteArrival(mE/1e3),this.stopped||this.encoding||this.hidden)return void EE.close();const uE=this.clock.recordingMs(mE),OE=this.pack,pE=null===OE||this.endsPack(OE,uE)?this.ladder.step.width:OE.maxWidth;let lE;try{if(lE=ME(EE,EE.width,EE.height,pE),function(EE){const mE=ME(EE,EE.width,EE.height,16),XE=mE.getContext("2d");if(null===XE)return!1;const{data:uE}=XE.getImageData(0,0,mE.width,mE.height);for(let OE=0;OE<uE.length;OE+=4)if(0!==uE[OE]||0!==uE[OE+1]||0!==uE[OE+2])return!1;return!0}(lE))return void(null!==OE&&this.endsPack(OE,uE)&&this.flush())}catch(UE){return void this.fail(UE)}finally{EE.close()}this.encoding=!0,this.encode(lE,{atMs:uE,timestampUs:mE,maxWidth:pE,generation:this.generation},XE).finally((()=>{this.encoding=!1}))}setHidden(EE){this.hidden=EE,EE&&this.flush()}flush(){this.generation++;const EE=this.pack;if(this.pack=null,null===EE||0===EE.frames.length)return;const mE=this.nextJournalId++,XE=DE(EE.frames);this.post({type:"videoSegmentOpened",journalId:mE}),this.post({type:"videoPart",journalId:mE,index:0,bytes:XE,meta:{startMs:EE.startMs,endMs:EE.lastMs+EE.frameMs,width:EE.width,height:EE.height,codec:"jpeg"},completeUntilUs:EE.lastUs,completeUntilIndex:null},[XE]),this.post({type:"videoSegmentClosed",journalId:mE,parts:1})}endsPack(EE,mE){return mE-EE.startMs>=this.plan.segmentDurationMs||EE.frames.length>=this.plan.maxFrames}async encode(EE,mE,XE){try{const uE=await EE.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});mE.maxWidth===this.ladder.step.width&&this.ladder.record(uE.size);const OE=await uE.arrayBuffer();if(this.stopped)return;null===XE||this.hidden||mE.generation!==this.generation?null===XE&&null!==this.pack&&this.endsPack(this.pack,mE.atMs)&&this.flush():this.add(OE,mE,XE,EE),this.still.offerEncoded(EE,OE,mE.timestampUs,mE.atMs)}catch(uE){this.fail(uE)}}add(EE,mE,XE,uE){var OE;let{atMs:pE,timestampUs:lE,maxWidth:DE}=mE;const qE=UE(EE.byteLength),CE=this.pack;if(null!==CE&&(CE.width!==uE.width||CE.height!==uE.height||this.endsPack(CE,pE)||CE.bytes+qE>this.plan.maxBytes)&&this.flush(),9+qE>this.plan.maxBytes)return;const IE=null!==(OE=this.pack)&&void 0!==OE?OE:{startMs:pE,lastMs:pE,lastUs:lE,frameMs:0,maxWidth:DE,width:uE.width,height:uE.height,bytes:9,frames:[]};IE.frames.push({offsetMs:pE-IE.startMs,bytes:EE}),IE.bytes+=qE,IE.lastMs=pE,IE.lastUs=lE,IE.frameMs=1e3/XE,this.pack=IE}fail(EE){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${EE instanceof Error?EE.message:String(EE)}`}))}}const AE="bloxdSessionReplayTails";const PE=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function oE(EE){return new Promise(((mE,XE)=>{EE.onsuccess=()=>{mE(EE.result)},EE.onerror=()=>{XE(EE.error)}}))}function JE(EE){return new Promise(((mE,XE)=>{EE.oncomplete=()=>{mE()},EE.onerror=()=>{XE(EE.error)},EE.onabort=()=>{var mE;XE(null!==(mE=EE.error)&&void 0!==mE?mE:new Error("IndexedDB transaction aborted"))}}))}function TE(EE){return IDBKeyRange.bound([EE],[EE,[]])}function yE(EE,mE){return IDBKeyRange.bound([EE,mE],[EE,mE,[]])}class bE{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(EE){this.write(["recordings"],(mE=>{mE.objectStore("recordings").put(EE)}))}putVideoSequence(EE,mE,XE){this.write(["recordings","videoSequences"],(uE=>{uE.objectStore("recordings").put(EE),uE.objectStore("videoSequences").put({recordingId:EE.recordingId,segmentId:mE,sequence:XE})}))}appendVideo(EE,mE){this.write(["videoHeaders","videoChunks"],(XE=>{XE.objectStore("videoHeaders").put(EE);const uE=XE.objectStore("videoChunks");for(const EE of mE)uE.put(EE)}))}putVideoProgress(EE,mE){this.write(["videoProgress","videoChunks"],(XE=>{if(XE.objectStore("videoProgress").put(EE),mE>0){const{recordingId:uE,segmentId:OE}=EE;XE.objectStore("videoChunks").delete(IDBKeyRange.bound([uE,OE,0],[uE,OE,mE],!1,!0))}}))}removeVideoChunks(EE,mE){this.write(["videoChunks"],(XE=>{XE.objectStore("videoChunks").delete(yE(EE,mE))}))}removeVideo(EE,mE){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(XE=>{XE.objectStore("videoHeaders").delete([EE,mE]),XE.objectStore("videoChunks").delete(yE(EE,mE)),XE.objectStore("videoSequences").delete([EE,mE]),XE.objectStore("videoProgress").delete([EE,mE])}))}putTelemetry(EE){this.write(["telemetry"],(mE=>{mE.objectStore("telemetry").put(EE)}))}removeTelemetry(EE,mE){this.write(["telemetry"],(XE=>{XE.objectStore("telemetry").delete([EE,mE])}))}putDom(EE){this.write(["dom"],(mE=>{mE.objectStore("dom").put(EE)}))}queueDom(EE,mE,XE){this.write(["recordings","dom","domTail"],(uE=>{uE.objectStore("recordings").put(EE),uE.objectStore("dom").put(mE),uE.objectStore("domTail").delete(yE(mE.recordingId,XE))}),(uE=>{console.warn(`Session replay couldn\'t journal page recording chunk ${mE.sequence}; a closing tab may lose it.`,uE),this.write(["recordings","domTail"],(uE=>{uE.objectStore("recordings").put(EE),uE.objectStore("domTail").delete(yE(mE.recordingId,XE))}))}))}putDomTail(EE){this.tailRecordings.add(EE.recordingId),this.write(["domTail"],(mE=>{mE.objectStore("domTail").put(EE)}))}removeDomTail(EE,mE){this.write(["domTail"],(XE=>{XE.objectStore("domTail").delete(yE(EE,mE))}))}removeDom(EE,mE){this.write(["dom"],(XE=>{XE.objectStore("dom").delete([EE,mE])}))}putTimeline(EE){this.write(["timeline"],(mE=>{mE.objectStore("timeline").put(EE)}))}removeTimeline(EE,mE){0!==mE.length&&this.write(["timeline"],(XE=>{const uE=XE.objectStore("timeline");for(const OE of mE)uE.delete([EE,OE])}))}async listRecordings(){const EE=await this.open();return await oE(EE.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(EE){const mE=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),XE=TE(EE.recordingId),uE=EE=>oE(mE.objectStore(EE).getAll(XE)),[OE,pE,lE,UE,DE,qE,CE,IE]=await Promise.all([uE("videoHeaders"),uE("videoChunks"),uE("videoSequences"),uE("videoProgress"),uE("telemetry"),uE("dom"),uE("domTail"),uE("timeline")]);return{recording:EE,telemetry:DE,dom:qE,domTails:CE,timeline:IE,video:OE.map((EE=>{var mE,XE,uE;return{header:EE,sequence:null!==(mE=null===(XE=lE.find((mE=>mE.segmentId===EE.segmentId)))||void 0===XE?void 0:XE.sequence)&&void 0!==mE?mE:null,progress:null!==(uE=UE.find((mE=>mE.segmentId===EE.segmentId)))&&void 0!==uE?uE:null,chunks:pE.filter((mE=>mE.segmentId===EE.segmentId))}}))}}async deleteRecording(EE){const mE=(await this.open()).transaction([...PE],"readwrite");mE.objectStore("recordings").delete(EE);for(const XE of PE.slice(1))mE.objectStore(XE).delete(TE(EE));await JE(mE)}async forgetSent(EE,mE){const XE=(await this.open()).transaction([...PE],"readwrite"),{recordingId:uE}=EE;XE.objectStore("recordings").put(EE);for(const OE of mE.videoSegmentIds)XE.objectStore("videoHeaders").delete([uE,OE]),XE.objectStore("videoChunks").delete(yE(uE,OE)),XE.objectStore("videoSequences").delete([uE,OE]),XE.objectStore("videoProgress").delete([uE,OE]);for(const OE of mE.telemetrySequences)XE.objectStore("telemetry").delete([uE,OE]);for(const OE of mE.domSequences)XE.objectStore("dom").delete([uE,OE]);for(const OE of mE.domTailChunks)XE.objectStore("domTail").delete(yE(uE,OE));for(const OE of mE.timelineUuids)XE.objectStore("timeline").delete([uE,OE]);await JE(XE)}write(EE,mE){let XE=arguments.length>2&&void 0!==arguments[2]?arguments[2]:EE=>{this.fail(EE)};if(this.failed)return;const uE=uE=>{try{var OE;const pE=uE.transaction(EE,"readwrite");mE(pE),null===(OE=pE.commit)||void 0===OE||OE.call(pE),JE(pE).catch(XE)}catch(pE){XE(pE)}};null===this.db?this.open().then(uE,(EE=>{this.fail(EE)})):uE(this.db)}fail(EE){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",EE),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const EE=EE=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",EE)};try{const mE=this.db.transaction(["domTail"],"readwrite");for(const EE of this.tailRecordings)mE.objectStore("domTail").delete(TE(EE));JE(mE).catch(EE)}catch(mE){EE(mE)}}open(){return this.opening??=new Promise(((EE,mE)=>{const XE=indexedDB.open(AE,5);XE.onupgradeneeded=EE=>{const mE=XE.result;EE.oldVersion<1&&(mE.createObjectStore("recordings",{keyPath:"recordingId"}),mE.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),mE.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),mE.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),mE.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),EE.oldVersion<2&&mE.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),EE.oldVersion<3&&mE.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),EE.oldVersion<4&&mE.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),mE.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let uE=!1;XE.onblocked=()=>{uE=!0,mE(new Error("An older tab holds the upload journal at an earlier version"))},XE.onsuccess=()=>{uE?XE.result.close():(this.db=XE.result,this.db.onversionchange=()=>{var EE;this.dropTails(),null===(EE=this.db)||void 0===EE||EE.close(),this.db=null,this.opening=null},EE(XE.result))},XE.onerror=()=>{mE(XE.error)}})),this.opening}}const HE=.56,hE=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:HE},{fpsScale:.5,areaScale:HE},{fpsScale:1/3,areaScale:HE},{fpsScale:1/6,areaScale:HE},{fpsScale:0,areaScale:HE}];function jE(EE,mE){const{maxFps:XE,maxMacroblocks:uE}=EE;return{maxFps:Math.max(Math.min(2,XE),Math.round(XE*mE.fpsScale)),maxMacroblocks:Math.max(Math.min(510,uE),Math.floor(uE*mE.areaScale))}}class zE{constructor(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:hE.length-1;this.lowestLevel=EE,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return hE[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(EE){this.firstSampleMs??=EE.nowMs;const mE=null!==EE.pingMs&&EE.pingMs>300,XE=EE.nowMs-this.firstSampleMs>=3e4;XE&&(null!==EE.gameFps&&EE.gameFps<24||mE)?this.gameStrugglingSinceMs??=EE.nowMs:this.gameStrugglingSinceMs=null,XE&&EE.encoderBackpressureDrops>0?this.backpressureSinceMs??=EE.nowMs:this.backpressureSinceMs=null;const uE=null!==this.backpressureSinceMs&&EE.nowMs-this.backpressureSinceMs>=3e3,OE=uE||null!==this.gameStrugglingSinceMs&&EE.nowMs-this.gameStrugglingSinceMs>=1e4,pE=this.steppedDownForGameFps?45:24,lE=0===EE.encoderBackpressureDrops&&!mE&&(null===EE.gameFps||EE.gameFps>=pE);return OE?(this.healthySinceMs=null,this.level<this.lowestLevel&&EE.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=EE.nowMs,this.lastChangeReason=uE?"encoderBackpressure":mE?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):lE&&0!==this.level?(this.healthySinceMs??=EE.nowMs,EE.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=EE.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function QE(EE,mE){return EE.width===mE.width&&EE.height===mE.height}function SE(EE){return Math.max(2,2*Math.floor(EE/2))}function iE(EE){return Math.ceil(EE.width/16)*Math.ceil(EE.height/16)}function sE(EE,mE,XE){const uE=EE.bitrate*iE(mE)/EE.maxMacroblocks;return XE*Math.min(EE.bitrate,Math.max(EE.minBitrate,uE/XE))}class RE{constructor(EE){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/EE}setMaxFps(EE){const mE=1e3/EE;this.nextDueMs+=mE-this.intervalMs,this.intervalMs=mE}shouldKeep(EE){return!(EE<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=EE-this.nextDueMs>this.intervalMs?EE+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const BE=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],fE=["variable","constant"],KE=["realtime","quality"],gE=["quality","realtime"];class WE{constructor(){this.canvas=null,this.context=null}scale(EE,mE){if(EE.displayWidth===mE.width&&EE.displayHeight===mE.height)return EE;return this.contextFor(mE).drawImage(EE,0,0,mE.width,mE.height),new VideoFrame(this.canvas,{timestamp:EE.timestamp,alpha:"discard"})}contextFor(EE){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(EE.width,EE.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===EE.width&&this.canvas.height===EE.height||(this.canvas.width=EE.width,this.canvas.height=EE.height),this.context}}function xE(EE){if(!EE)throw new Error("Assertion failed.")}const NE=Math.PI/180,FE=(Math.PI,[1,0,0,0,1,0,0,0,1]),wE=EE=>{const mE=EE*NE,XE=Math.round(Math.cos(mE)),uE=Math.round(Math.sin(mE));return[XE,uE,0,-uE,XE,0,0,0,1]},GE=(EE,mE)=>[1,0,0,0,1,0,EE,mE,1],vE=(EE,mE)=>{const XE=new Array(9);for(let uE=0;uE<3;uE++)for(let OE=0;OE<3;OE++)XE[3*uE+OE]=EE[3*uE]*mE[OE]+EE[3*uE+1]*mE[3+OE]+EE[3*uE+2]*mE[6+OE];return XE},nE=EE=>EE&&EE[EE.length-1],VE=EE=>EE>=0&&EE<2**32,YE=EE=>{let mE=0;for(;0===EE.readBits(1)&&mE<32;)mE++;if(mE>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<mE)-1+EE.readBits(mE)},kE=EE=>{const mE=YE(EE);return 0===(1&mE)?-(mE>>1):mE+1>>1},rE=EE=>EE.constructor===Uint8Array?EE:ArrayBuffer.isView(EE)?new Uint8Array(EE.buffer,EE.byteOffset,EE.byteLength):new Uint8Array(EE),ZE=EE=>EE.constructor===DataView?EE:ArrayBuffer.isView(EE)?new DataView(EE.buffer,EE.byteOffset,EE.byteLength):new DataView(EE),dE="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const mE=new Uint8Array(3*EE.length);let XE=0;for(let uE=0;uE<EE.length;uE++){let OE=EE.charCodeAt(uE);if(OE<128)mE[XE++]=OE;else if(OE<2048)mE[XE++]=192|OE>>6,mE[XE++]=128|63&OE;else if(OE<55296||OE>57343)mE[XE++]=224|OE>>12,mE[XE++]=128|OE>>6&63,mE[XE++]=128|63&OE;else{const pE=uE+1<EE.length?EE.charCodeAt(uE+1):0;OE<56320&&pE>=56320&&pE<=57343?(OE=65536+(OE-55296<<10)+(pE-56320),uE++,mE[XE++]=240|OE>>18,mE[XE++]=128|OE>>12&63,mE[XE++]=128|OE>>6&63,mE[XE++]=128|63&OE):(mE[XE++]=239,mE[XE++]=191,mE[XE++]=189)}}return mE.slice(0,XE)}},aE=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new dE),tE={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},Em={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},mm={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},Xm=EE=>!EE||null==EE.primaries&&null==EE.transfer&&null==EE.matrix&&null==EE.fullRange,um=EE=>EE instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&EE instanceof SharedArrayBuffer||ArrayBuffer.isView(EE);class Om{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let EE;const mE=new Promise((mE=>{let XE=!1;EE=()=>{XE||(mE(),this.pending--,XE=!0)}})),XE=this.currentPromise;return this.currentPromise=mE,this.pending++,await XE,EE}}const pm=()=>{let EE,mE;return{promise:new Promise(((XE,uE)=>{EE=XE,mE=uE})),resolve:EE,reject:mE}},lm=EE=>{throw new Error(`Unexpected value: ${EE}`)},Um=(EE,mE,XE,uE)=>{XE>>>=0,XE&=16777215,uE?(EE.setUint8(mE,255&XE),EE.setUint8(mE+1,XE>>>8&255),EE.setUint8(mE+2,XE>>>16&255)):(EE.setUint8(mE,XE>>>16&255),EE.setUint8(mE+1,XE>>>8&255),EE.setUint8(mE+2,255&XE))},Dm="und",qm=EE=>{let mE=0;for(;0!==EE;)EE&=EE-1,mE++;return mE},Cm=/^[a-z]{3}$/,Im=1e6*(1+Number.EPSILON);const cm=(async()=>{})().constructor,Lm=EE=>EE instanceof cm||EE instanceof Promise||"function"===typeof EE?.then,Mm=function*(EE){for(const mE in EE){const XE=EE[mE];void 0!==XE&&(yield{key:mE,value:XE})}},em=EE=>"number"===typeof EE&&!Number.isNaN(EE),Am=EE=>{xE(Number.isInteger(EE.num)),xE(Number.isInteger(EE.den)),xE(0!==EE.den);let mE=Math.abs(EE.num),XE=Math.abs(EE.den);for(;0!==XE;){const EE=mE%XE;mE=XE,XE=EE}const uE=mE||1;return{num:EE.num/uE,den:EE.den/uE}};new Map,new Map;const Pm=EE=>Array.isArray(EE)?EE:[EE];class om{constructor(){this._listeners=new Map}on(EE,mE,XE){this._listeners.has(EE)||this._listeners.set(EE,new Set);const uE={eI:mE,once:XE?.once??!1};return this._listeners.get(EE).add(uE),()=>{this._listeners.get(EE)?.delete(uE)}}_emit(){for(var EE=arguments.length,mE=new Array(EE),XE=0;XE<EE;XE++)mE[XE]=arguments[XE];const[uE,OE]=mE,pE=this._listeners.get(uE);if(pE)for(const UE of pE){try{UE.eI(OE)}catch(lE){console.error(lE)}UE.once&&pE.delete(UE)}}}const Jm=EE=>null!==EE&&"object"===typeof EE&&Object.getPrototypeOf(EE)===Object.prototype&&Object.values(EE).every((EE=>"string"===typeof EE));class Tm{constructor(EE,mE){if(this.data=EE,this.mimeType=mE,!(EE instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof mE)throw new TypeError("mimeType must be a string.")}}class ym{constructor(EE,mE,XE,uE){if(this.data=EE,this.mimeType=mE,this.name=XE,this.description=uE,!(EE instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==mE&&"string"!==typeof mE)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==XE&&"string"!==typeof XE)throw new TypeError("name, when provided, must be a string.");if(void 0!==uE&&"string"!==typeof uE)throw new TypeError("description, when provided, must be a string.")}}class bm{constructor(EE){this.bytes=EE,this.pos=0}seekToByte(EE){this.pos=8*EE}readBit(){const EE=Math.floor(this.pos/8),mE=this.bytes[EE]??0,XE=7-(7&this.pos),uE=(mE&1<<XE)>>XE;return this.pos++,uE}readBits(EE){if(1===EE)return this.readBit();let mE=0;for(let XE=0;XE<EE;XE++)mE<<=1,mE|=this.readBit();return mE}writeBits(EE,mE){const XE=this.pos+EE;for(let uE=this.pos;uE<XE;uE++){const EE=Math.floor(uE/8);let OE=this.bytes[EE];const pE=7-(7&uE);OE&=~(1<<pE),OE|=(mE&1<<XE-uE-1)>>XE-uE-1<<pE,this.bytes[EE]=OE}this.pos=XE}copyBits(EE,mE){let XE=0;for(;XE<EE-7;XE+=8)this.writeBits(8,mE.readBits(8));const uE=EE-XE;uE>0&&this.writeBits(uE,mE.readBits(uE))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const EE=this.pos/8,mE=this.bytes[EE]??0;return this.pos+=8,mE}skipBits(EE){this.pos+=EE}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const EE=new bm(this.bytes);return EE.pos=this.pos,EE}}const Hm=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],hm=[-1,1,2,3,4,5,6,8],jm=EE=>{const mE=5===EE.objectType||29===EE.objectType,XE=29===EE.objectType,uE=mE?EE.outputSampleRate/2:EE.outputSampleRate,OE=XE?1:EE.outputNumberOfChannels,pE=hm.indexOf(OE);if(-1===pE)throw new TypeError(`Unsupported number of channels: ${EE.outputNumberOfChannels}`);let lE=16;EE.objectType>=32&&(lE+=6),15===Sm(uE)&&(lE+=24),mE&&(lE+=9,15===Sm(EE.outputSampleRate)&&(lE+=24));const UE=Math.ceil(lE/8),DE=new Uint8Array(UE),qE=new bm(DE);return zm(qE,EE.objectType),Qm(qE,uE),qE.writeBits(4,pE),mE&&(Qm(qE,EE.outputSampleRate),zm(qE,2)),qE.writeBits(3,0),DE},zm=(EE,mE)=>{mE<32?EE.writeBits(5,mE):(EE.writeBits(5,31),EE.writeBits(6,mE-32))},Qm=(EE,mE)=>{const XE=Sm(mE);EE.writeBits(4,XE),15===XE&&EE.writeBits(24,mE)},Sm=EE=>{const mE=Hm.indexOf(EE);return-1===mE?15:mE};var im;!function(EE){EE[EE.Silent=0]="Silent",EE[EE.Errors=1]="Errors",EE[EE.Warnings=2]="Warnings",EE[EE.Info=3]="Info"}(im||(im={}));class sm{constructor(){}static get level(){return sm._level}static set level(EE){if(EE!==im.Silent&&EE!==im.Errors&&EE!==im.Warnings&&EE!==im.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");sm._level=EE}static get _emitter(){return sm._emitterInstance??=new om}static on(EE,mE,XE){return sm._emitter.on(EE,mE,XE)}static _error(){for(var EE=arguments.length,mE=new Array(EE),XE=0;XE<EE;XE++)mE[XE]=arguments[XE];sm._emitter._emit("error",mE),sm._level>=im.Errors&&console.error(...mE)}static _warn(){for(var EE=arguments.length,mE=new Array(EE),XE=0;XE<EE;XE++)mE[XE]=arguments[XE];sm._emitter._emit("warn",mE),sm._level>=im.Warnings&&console.warn(...mE)}static _info(){for(var EE=arguments.length,mE=new Array(EE),XE=0;XE<EE;XE++)mE[XE]=arguments[XE];sm._emitter._emit("info",mE),sm._level>=im.Info&&console.info(...mE)}}sm._level=im.Info,sm._emitterInstance=null;const Rm=[48e3,44100,32e3],Bm=[24e3,22050,16e3],fm="Mediabunny v1.61.3";var Km,gm;!function(EE){EE[EE.NON_IDR_SLICE=1]="NON_IDR_SLICE",EE[EE.SLICE_DPA=2]="SLICE_DPA",EE[EE.SLICE_DPB=3]="SLICE_DPB",EE[EE.SLICE_DPC=4]="SLICE_DPC",EE[EE.IDR=5]="IDR",EE[EE.SEI=6]="SEI",EE[EE.SPS=7]="SPS",EE[EE.PPS=8]="PPS",EE[EE.AUD=9]="AUD",EE[EE.SPS_EXT=13]="SPS_EXT"}(Km||(Km={})),function(EE){EE[EE.RASL_N=8]="RASL_N",EE[EE.RASL_R=9]="RASL_R",EE[EE.BLA_W_LP=16]="BLA_W_LP",EE[EE.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",EE[EE.VPS_NUT=32]="VPS_NUT",EE[EE.SPS_NUT=33]="SPS_NUT",EE[EE.PPS_NUT=34]="PPS_NUT",EE[EE.AUD_NUT=35]="AUD_NUT",EE[EE.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",EE[EE.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(gm||(gm={}));const Wm=function*(EE){let mE=0,XE=-1;for(;mE<EE.length-2;){const uE=EE.indexOf(0,mE);if(-1===uE||uE>=EE.length-2)break;mE=uE;let OE=0;mE+3<EE.length&&0===EE[mE+1]&&0===EE[mE+2]&&1===EE[mE+3]?OE=4:0===EE[mE+1]&&1===EE[mE+2]&&(OE=3),0!==OE?(-1!==XE&&mE>XE&&(yield{offset:XE,length:mE-XE}),XE=mE+OE,mE=XE):mE++}-1!==XE&&XE<EE.length&&(yield{offset:XE,length:EE.length-XE})},xm=EE=>31&EE,Nm=EE=>{const mE=[],XE=EE.length;for(let uE=0;uE<XE;uE++)uE+2<XE&&0===EE[uE]&&0===EE[uE+1]&&3===EE[uE+2]?(mE.push(0,0),uE+=2):mE.push(EE[uE]);return new Uint8Array(mE)},Fm=(new Uint8Array([0,0,0,1]),(EE,mE)=>{const XE=EE.reduce(((EE,XE)=>EE+mE+XE.byteLength),0),uE=new Uint8Array(XE);let OE=0;for(const pE of EE){const EE=new DataView(uE.buffer,uE.byteOffset,uE.byteLength);switch(mE){case 1:EE.setUint8(OE,pE.byteLength);break;case 2:EE.setUint16(OE,pE.byteLength,!1);break;case 3:Um(EE,OE,pE.byteLength,!1);break;case 4:EE.setUint32(OE,pE.byteLength,!1)}OE+=mE,uE.set(pE,OE),OE+=pE.byteLength}return uE}),wm=EE=>{try{const mE=[],XE=[],uE=[];for(const UE of Wm(EE)){const OE=EE.subarray(UE.offset,UE.offset+UE.length),pE=xm(OE[0]);pE===Km.SPS?mE.push(OE):pE===Km.PPS?XE.push(OE):pE===Km.SPS_EXT&&uE.push(OE)}if(0===mE.length)return null;if(0===XE.length)return null;const OE=mE[0],pE=nm(OE);xE(null!==pE);const lE=100===pE.profileIdc||110===pE.profileIdc||122===pE.profileIdc||144===pE.profileIdc;return{configurationVersion:1,avcProfileIndication:pE.profileIdc,profileCompatibility:pE.constraintFlags,avcLevelIndication:pE.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:mE,pictureParameterSets:XE,chromaFormat:lE?pE.chromaFormatIdc:null,bitDepthLumaMinus8:lE?pE.bitDepthLumaMinus8:null,bitDepthChromaMinus8:lE?pE.bitDepthChromaMinus8:null,sequenceParameterSetExt:lE?uE:null}}catch(mE){return sm._error("Error building AVC Decoder Configuration Record:",mE),null}},Gm={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},nm=EE=>{try{const mE=Nm(EE),XE=new bm(mE);XE.skipBits(1),XE.skipBits(2);if(7!==XE.readBits(5))return null;const uE=XE.readAlignedByte(),OE=XE.readAlignedByte(),pE=XE.readAlignedByte();YE(XE);let lE=1,UE=0,DE=0,qE=0;if(100===uE||110===uE||122===uE||244===uE||44===uE||83===uE||86===uE||118===uE||128===uE){lE=YE(XE),3===lE&&(qE=XE.readBits(1)),UE=YE(XE),DE=YE(XE),XE.skipBits(1);if(XE.readBits(1))for(let EE=0;EE<(3!==lE?8:12);EE++){if(XE.readBits(1)){const mE=EE<6?16:64;let uE=8,OE=8;for(let EE=0;EE<mE;EE++){if(0!==OE){OE=(uE+kE(XE)+256)%256}uE=0===OE?uE:OE}}}}YE(XE);const CE=YE(XE);if(0===CE)YE(XE);else if(1===CE){XE.skipBits(1),kE(XE),kE(XE);const EE=YE(XE);for(let mE=0;mE<EE;mE++)kE(XE)}YE(XE),XE.skipBits(1);const IE=YE(XE),cE=YE(XE),LE=16*(IE+1),ME=16*(cE+1);let eE=LE,AE=ME;const PE=XE.readBits(1);PE||XE.skipBits(1),XE.skipBits(1);if(XE.readBits(1)){const EE=YE(XE),mE=YE(XE),uE=YE(XE),OE=YE(XE);let pE,UE;if(0===(0===qE?lE:0))pE=1,UE=2-PE;else{pE=3===lE?1:2,UE=(1===lE?2:1)*(2-PE)}eE-=pE*(EE+mE),AE-=UE*(uE+OE)}let oE=2,JE=2,TE=2,yE=0,bE={num:1,den:1},HE=null,hE=null,jE=null,zE=null;const QE=XE.pos;if(XE.readBits(1)){if(XE.readBits(1)){const EE=XE.readBits(8);if(255===EE)bE={num:XE.readBits(16),den:XE.readBits(16)};else{const mE=Gm[EE];mE&&(bE=mE)}}XE.readBits(1)&&XE.skipBits(1);if(XE.readBits(1)){XE.skipBits(3),yE=XE.readBits(1);XE.readBits(1)&&(oE=XE.readBits(8),JE=XE.readBits(8),TE=XE.readBits(8))}XE.readBits(1)&&(YE(XE),YE(XE));XE.readBits(1)&&(XE.skipBits(32),XE.skipBits(32),XE.skipBits(1));const EE=XE.readBits(1);EE&&Vm(XE);const mE=XE.readBits(1);mE&&Vm(XE),(EE||mE)&&XE.skipBits(1),XE.skipBits(1),jE=XE.pos,zE=XE.readBits(1),zE&&(XE.skipBits(1),YE(XE),YE(XE),YE(XE),YE(XE),HE=YE(XE),hE=YE(XE))}if(null===HE){xE(null===hE);if(44!==uE&&86!==uE&&100!==uE&&110!==uE&&122!==uE&&244!==uE||!(16&OE)){const EE=IE+1,mE=(2-PE)*(cE+1),XE=HX.find((EE=>EE.level>=pE))??nE(HX),uE=Math.min(Math.floor(XE.maxDpbMbs/(EE*mE)),16);HE=uE,hE=uE}else HE=0,hE=0}return xE(null!==hE),{emulationUnpreventedBytes:mE,profileIdc:uE,constraintFlags:OE,levelIdc:pE,frameMbsOnlyFlag:PE,chromaFormatIdc:lE,bitDepthLumaMinus8:UE,bitDepthChromaMinus8:DE,codedWidth:LE,codedHeight:ME,displayWidth:eE,displayHeight:AE,pixelAspectRatio:bE,colourPrimaries:oE,matrixCoefficients:TE,transferCharacteristics:JE,fullRangeFlag:yE,numReorderFrames:HE,maxDecFrameBuffering:hE,vuiParametersFlagBitOffset:QE,bitstreamRestrictionFlagBitOffset:jE,bitstreamRestrictionFlag:zE}}catch(mE){return sm._error("Error parsing AVC SPS:",mE),null}},Vm=EE=>{const mE=YE(EE);EE.skipBits(4),EE.skipBits(4);for(let XE=0;XE<=mE;XE++)YE(EE),YE(EE),EE.skipBits(1);EE.skipBits(5),EE.skipBits(5),EE.skipBits(5),EE.skipBits(5)},Ym=EE=>EE>>1&63,km=EE=>{try{const mE=[],XE=[],uE=[],OE=[];for(const DE of Wm(EE)){const pE=EE.subarray(DE.offset,DE.offset+DE.length),lE=Ym(pE[0]);lE===gm.VPS_NUT?mE.push(pE):lE===gm.SPS_NUT?XE.push(pE):lE===gm.PPS_NUT?uE.push(pE):lE!==gm.PREFIX_SEI_NUT&&lE!==gm.SUFFIX_SEI_NUT||OE.push(pE)}if(0===XE.length||0===uE.length)return null;const pE=(EE=>{try{const mE=new bm(Nm(EE));mE.skipBits(16),mE.readBits(4);const XE=mE.readBits(3),uE=mE.readBits(1),{general_profile_space:OE,general_tier_flag:pE,general_profile_idc:lE,general_profile_compatibility_flags:UE,general_constraint_indicator_flags:DE,general_level_idc:qE}=rm(mE,XE);YE(mE);const CE=YE(mE);let IE=0;3===CE&&(IE=mE.readBits(1));const cE=YE(mE),LE=YE(mE);let ME=cE,eE=LE;if(mE.readBits(1)){const EE=YE(mE),XE=YE(mE),uE=YE(mE),OE=YE(mE);let pE=1,lE=1;const UE=0===IE?CE:0;1===UE?(pE=2,lE=2):2===UE&&(pE=2,lE=1),ME-=(EE+XE)*pE,eE-=(uE+OE)*lE}const AE=YE(mE),PE=YE(mE);YE(mE);const oE=mE.readBits(1);let JE=0;for(let EE=oE?0:XE;EE<=XE;EE++)YE(mE),JE=YE(mE),YE(mE);YE(mE),YE(mE),YE(mE),YE(mE),YE(mE),YE(mE),mE.readBits(1)&&mE.readBits(1)&&Zm(mE),mE.skipBits(1),mE.skipBits(1),mE.readBits(1)&&(mE.skipBits(4),mE.skipBits(4),YE(mE),YE(mE),mE.skipBits(1));const TE=YE(mE);if(dm(mE,TE),mE.readBits(1)){const EE=YE(mE);for(let XE=0;XE<EE;XE++)YE(mE),mE.skipBits(1)}mE.skipBits(1),mE.skipBits(1);let yE=2,bE=2,HE=2,hE=0,jE=0,zE={num:1,den:1};if(mE.readBits(1)){const EE=tm(mE,XE);zE=EE.pixelAspectRatio,yE=EE.colourPrimaries,bE=EE.transferCharacteristics,HE=EE.matrixCoefficients,hE=EE.fullRangeFlag,jE=EE.minSpatialSegmentationIdc}return{displayWidth:ME,displayHeight:eE,pixelAspectRatio:zE,colourPrimaries:yE,transferCharacteristics:bE,matrixCoefficients:HE,fullRangeFlag:hE,maxDecFrameBuffering:JE+1,spsMaxSubLayersMinus1:XE,spsTemporalIdNestingFlag:uE,generalProfileSpace:OE,generalTierFlag:pE,generalProfileIdc:lE,generalProfileCompatibilityFlags:UE,generalConstraintIndicatorFlags:DE,generalLevelIdc:qE,chromaFormatIdc:CE,bitDepthLumaMinus8:AE,bitDepthChromaMinus8:PE,minSpatialSegmentationIdc:jE}}catch(mE){return sm._error("Error parsing HEVC SPS:",mE),null}})(XE[0]);if(!pE)return null;let lE=0;if(uE.length>0){const EE=uE[0],mE=new bm(Nm(EE));mE.skipBits(16),YE(mE),YE(mE),mE.skipBits(1),mE.skipBits(1),mE.skipBits(3),mE.skipBits(1),mE.skipBits(1),YE(mE),YE(mE),kE(mE),mE.skipBits(1),mE.skipBits(1),mE.readBits(1)&&YE(mE),kE(mE),kE(mE),mE.skipBits(1),mE.skipBits(1),mE.skipBits(1),mE.skipBits(1);const XE=mE.readBits(1),OE=mE.readBits(1);lE=XE||OE?XE&&!OE?2:!XE&&OE?3:0:0}const UE=[...mE.length?[{arrayCompleteness:1,nalUnitType:gm.VPS_NUT,nalUnits:mE}]:[],...XE.length?[{arrayCompleteness:1,nalUnitType:gm.SPS_NUT,nalUnits:XE}]:[],...uE.length?[{arrayCompleteness:1,nalUnitType:gm.PPS_NUT,nalUnits:uE}]:[],...OE.length?[{arrayCompleteness:1,nalUnitType:Ym(OE[0][0]),nalUnits:OE}]:[]];return{configurationVersion:1,generalProfileSpace:pE.generalProfileSpace,generalTierFlag:pE.generalTierFlag,generalProfileIdc:pE.generalProfileIdc,generalProfileCompatibilityFlags:pE.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:pE.generalConstraintIndicatorFlags,generalLevelIdc:pE.generalLevelIdc,minSpatialSegmentationIdc:pE.minSpatialSegmentationIdc,parallelismType:lE,chromaFormatIdc:pE.chromaFormatIdc,bitDepthLumaMinus8:pE.bitDepthLumaMinus8,bitDepthChromaMinus8:pE.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:pE.spsMaxSubLayersMinus1+1,temporalIdNested:pE.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:UE}}catch(mE){return sm._error("Error building HEVC Decoder Configuration Record:",mE),null}},rm=(EE,mE)=>{const XE=EE.readBits(2),uE=EE.readBits(1),OE=EE.readBits(5);let pE=0;for(let CE=0;CE<32;CE++)pE=pE<<1|EE.readBits(1);const lE=new Uint8Array(6);for(let CE=0;CE<6;CE++)lE[CE]=EE.readBits(8);const UE=EE.readBits(8),DE=[],qE=[];for(let CE=0;CE<mE;CE++)DE.push(EE.readBits(1)),qE.push(EE.readBits(1));if(mE>0)for(let CE=mE;CE<8;CE++)EE.skipBits(2);for(let CE=0;CE<mE;CE++)DE[CE]&&EE.skipBits(88),qE[CE]&&EE.skipBits(8);return{general_profile_space:XE,general_tier_flag:uE,general_profile_idc:OE,general_profile_compatibility_flags:pE,general_constraint_indicator_flags:lE,general_level_idc:UE}},Zm=EE=>{for(let mE=0;mE<4;mE++)for(let XE=0;XE<(3===mE?2:6);XE++){if(EE.readBits(1)){const XE=Math.min(64,1<<4+(mE<<1));mE>1&&kE(EE);for(let mE=0;mE<XE;mE++)kE(EE)}else YE(EE)}},dm=(EE,mE)=>{const XE=[];for(let uE=0;uE<mE;uE++)XE[uE]=am(EE,uE,mE,XE)},am=(EE,mE,XE,uE)=>{let OE=0,pE=0,lE=0;if(0!==mE&&(pE=EE.readBits(1)),pE){if(mE===XE){lE=mE-(YE(EE)+1)}else lE=mE-1;EE.readBits(1),YE(EE);const pE=uE[lE]??0;for(let mE=0;mE<=pE;mE++){EE.readBits(1)||EE.readBits(1)}OE=uE[lE]}else{const mE=YE(EE),XE=YE(EE);for(let uE=0;uE<mE;uE++)YE(EE),EE.readBits(1);for(let uE=0;uE<XE;uE++)YE(EE),EE.readBits(1);OE=mE+XE}return OE},tm=(EE,mE)=>{let XE=2,uE=2,OE=2,pE=0,lE=0,UE={num:1,den:1};if(EE.readBits(1)){const mE=EE.readBits(8);if(255===mE)UE={num:EE.readBits(16),den:EE.readBits(16)};else{const EE=Gm[mE];EE&&(UE=EE)}}return EE.readBits(1)&&EE.readBits(1),EE.readBits(1)&&(EE.readBits(3),pE=EE.readBits(1),EE.readBits(1)&&(XE=EE.readBits(8),uE=EE.readBits(8),OE=EE.readBits(8))),EE.readBits(1)&&(YE(EE),YE(EE)),EE.readBits(1),EE.readBits(1),EE.readBits(1),EE.readBits(1)&&(YE(EE),YE(EE),YE(EE),YE(EE)),EE.readBits(1)&&(EE.readBits(32),EE.readBits(32),EE.readBits(1)&&YE(EE),EE.readBits(1)&&EX(EE,!0,mE)),EE.readBits(1)&&(EE.readBits(1),EE.readBits(1),EE.readBits(1),lE=YE(EE),YE(EE),YE(EE),YE(EE),YE(EE)),{pixelAspectRatio:UE,colourPrimaries:XE,transferCharacteristics:uE,matrixCoefficients:OE,fullRangeFlag:pE,minSpatialSegmentationIdc:lE}},EX=(EE,mE,XE)=>{let uE=!1,OE=!1,pE=!1;mE&&(uE=1===EE.readBits(1),OE=1===EE.readBits(1),(uE||OE)&&(pE=1===EE.readBits(1),pE&&(EE.readBits(8),EE.readBits(5),EE.readBits(1),EE.readBits(5)),EE.readBits(4),EE.readBits(4),pE&&EE.readBits(4),EE.readBits(5),EE.readBits(5),EE.readBits(5)));for(let lE=0;lE<=XE;lE++){let mE=!0;1===EE.readBits(1)||(mE=1===EE.readBits(1));let XE=!1;mE?YE(EE):XE=1===EE.readBits(1);let lE=1;if(!XE){lE=YE(EE)+1}uE&&mX(EE,lE,pE),OE&&mX(EE,lE,pE)}},mX=(EE,mE,XE)=>{for(let uE=0;uE<mE;uE++)YE(EE),YE(EE),XE&&(YE(EE),YE(EE)),EE.readBits(1)};var XX;!function(EE){EE[EE.audAllowed=0]="audAllowed",EE[EE.beforeFirstVcl=1]="beforeFirstVcl",EE[EE.afterFirstVcl=2]="afterFirstVcl",EE[EE.eoBitstreamAllowed=3]="eoBitstreamAllowed",EE[EE.noMoreDataAllowed=4]="noMoreDataAllowed"}(XX||(XX={}));const uX=EE=>{const mE=ZE(EE),XE=mE.getUint8(9),uE=mE.getUint16(10,!0),OE=mE.getUint32(12,!0),pE=mE.getInt16(16,!0),lE=mE.getUint8(18);let UE=null;return lE&&(UE=EE.subarray(19,21+XE)),{outputChannelCount:XE,preSkip:uE,inputSampleRate:OE,outputGain:pE,channelMappingFamily:lE,channelMappingTable:UE}};var OX;!function(EE){EE[EE.STREAMINFO=0]="STREAMINFO",EE[EE.VORBIS_COMMENT=4]="VORBIS_COMMENT",EE[EE.PICTURE=6]="PICTURE"}(OX||(OX={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const pX=[1,2,3,6],lX=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],UX=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],DX=[16,16,20,20,0,24,24,0],qX=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],CX=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],IX=[32e3,44100,48e3,0],cX=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],LX=[512,1024,2048,4096],MX=EE=>{const mE=eX(EE),XE=ZE(EE);let uE=mE?4*Math.ceil(mE.frameSize/4):0,OE=null;for(;uE+4<=EE.length&&1683496997===XE.getUint32(uE);){const mE=AX(EE.subarray(uE));if(!mE)break;OE??=mE,uE+=mE.frameSize}if(mE)return{frameSize:OE?uE:mE.frameSize,sampleRate:mE.sampleRate,numberOfChannels:mE.numberOfChannels,sampleCount:mE.sampleCount,channelLayout:mE.channelLayout,pcmResolution:mE.pcmResolution,bitRate:mE.bitRate,core:mE,hasExtensions:null!==OE};if(!OE?.asset)return null;const{asset:pE}=OE;return{frameSize:uE,sampleRate:pE.sampleRate,numberOfChannels:pE.numberOfChannels,sampleCount:pE.sampleCount,channelLayout:pE.channelLayout,pcmResolution:pE.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},eX=EE=>{if(EE.length<18)return null;if(127!==EE[0]||254!==EE[1]||128!==EE[2]||1!==EE[3])return null;const mE=new bm(EE);if(mE.skipBits(32),mE.skipBits(1),31!==mE.readBits(5))return null;const XE=mE.readBits(1),uE=mE.readBits(7)+1;if(uE%8!==0)return null;const OE=mE.readBits(14)+1;if(OE<96)return null;const pE=mE.readBits(6);if(pE>=qX.length)return null;const lE=lX[mE.readBits(4)];if(0===lE)return null;const UE=UX[mE.readBits(5)];if(0!==mE.readBits(1))return null;mE.skipBits(4),mE.skipBits(5);const DE=mE.readBits(2);if(3===DE)return null;mE.skipBits(1),XE&&mE.skipBits(16),mE.skipBits(7);const qE=DX[mE.readBits(3)];if(0===qE)return null;const CE=0!==DE;return{frameSize:OE,sampleRate:lE,numberOfChannels:qX[pE]+(CE?1:0),sampleCount:32*uE,channelLayout:CX[pE]|(CE?8:0),amode:pE,lfePresent:CE,bitRate:UE,pcmResolution:qE}},AX=EE=>{if(EE.length<10)return null;if(100!==EE[0]||88!==EE[1]||32!==EE[2]||37!==EE[3])return null;const mE=new bm(EE);mE.skipBits(32),mE.skipBits(8);const XE=mE.readBits(2),uE=mE.readBits(1),OE=8+4*uE,pE=16+4*uE;mE.skipBits(OE);const lE=mE.readBits(pE)+1,UE={frameSize:lE,asset:null};if(!mE.readBits(1))return UE;const DE=IX[mE.readBits(2)],qE=512*(mE.readBits(3)+1);mE.readBits(1)&&mE.skipBits(36);const CE=mE.readBits(3)+1,IE=mE.readBits(3)+1,cE=[];for(let PE=0;PE<CE;PE++)cE.push(mE.readBits(XE+1));for(const PE of cE)mE.skipBits(8*qm(PE));if(mE.readBits(1)){mE.skipBits(2);const EE=mE.readBits(2)+1<<2,XE=mE.readBits(2)+1;mE.skipBits(XE*EE)}for(let PE=0;PE<IE;PE++)mE.skipBits(pE);mE.skipBits(9),mE.skipBits(3),mE.readBits(1)&&mE.skipBits(4),mE.readBits(1)&&mE.skipBits(24),mE.readBits(1)&&mE.skipBits(8*(mE.readBits(10)+1));const LE=mE.readBits(5)+1,ME=cX[mE.readBits(4)],eE=mE.readBits(8)+1;let AE=0;if(mE.readBits(1)&&(eE>2&&mE.skipBits(1),eE>6&&mE.skipBits(1),mE.readBits(1))){const EE=mE.readBits(2)+1<<2;AE=mE.readBits(EE)}return 0===DE||mE.getBitsLeft()<0?UE:{frameSize:lE,asset:{sampleRate:ME,numberOfChannels:eE,sampleCount:Math.round(qE*ME/DE),channelLayout:AE,pcmResolution:LE}}},PX=EE=>{const mE=new Uint8Array(20),XE=ZE(mE);XE.setUint32(0,EE.sampleRate),XE.setUint32(4,EE.bitRate),XE.setUint32(8,EE.bitRate),mE[12]=EE.pcmResolution;const uE=EE.core&&!EE.hasExtensions?1:0,OE=new bm(mE);return OE.seekToByte(13),OE.writeBits(2,Math.max(LX.indexOf(EE.sampleCount),0)),OE.writeBits(5,uE),OE.writeBits(1,EE.core?.lfePresent?1:0),OE.writeBits(6,EE.core?.amode??0),OE.writeBits(14,EE.core?EE.core.frameSize-1:0),OE.writeBits(1,0),OE.writeBits(3,0),OE.writeBits(16,EE.channelLayout),OE.writeBits(1,0),OE.writeBits(1,0),OE.writeBits(1,0),OE.writeBits(5,0),mE},oX=["avc","hevc","vp9","av1","vp8","prores"],JX=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],TX=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],yX=[...TX,...JX],bX=["webvtt"],HX=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],hX=["ap4x","ap4h","apch","apcn","apcs","apco"],jX=["dtsc","dtsh","dtsl","dtse"],zX=EE=>{const mE=EE.split("."),XE=Number(mE[1]),uE=mE[2],OE=(XE<<5)+Number(uE.slice(0,-1)),pE="H"===uE.slice(-1)?1:0,lE=Number(mE[3]);return[129,OE,(pE<<7)+((8===lE?0:1)<<6)+((12===lE?1:0)<<5)+((mE[4]?Number(mE[4]):0)<<4)+((mE[5]?Number(mE[5][0]):1)<<3)+((mE[5]?Number(mE[5][1]):1)<<2)+(mE[5]?Number(mE[5][2]):0),0]},QX=/^pcm-([usf])(\\d+)(be)?$/,SX=EE=>{if(xE(JX.includes(EE)),"ulaw"===EE)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===EE)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const mE=QX.exec(EE);let XE;xE(mE),XE="u"===mE[1]?"unsigned":"s"===mE[1]?"signed":"float";return{dataType:XE,sampleSize:Number(mE[2])/8,littleEndian:"be"!==mE[3],silentValue:"pcm-u8"===EE?128:0}},iX=EE=>EE.startsWith("avc1")||EE.startsWith("avc3")?"avc":EE.startsWith("hev1")||EE.startsWith("hvc1")?"hevc":"vp8"===EE?"vp8":EE.startsWith("vp09")?"vp9":EE.startsWith("av01")?"av1":hX.includes(EE)?"prores":"mp3"===EE||"mp4a.69"===EE||"mp4a.6B"===EE||"mp4a.6b"===EE||"mp4a.40.34"===EE?"mp3":EE.startsWith("mp4a.40.")||"mp4a.67"===EE?"aac":"opus"===EE||"Opus"===EE?"opus":"vorbis"===EE?"vorbis":"flac"===EE?"flac":"ac-3"===EE||"ac3"===EE?"ac3":"ec-3"===EE||"eac3"===EE?"eac3":jX.includes(EE)?"dts":"ulaw"===EE?"ulaw":"alaw"===EE?"alaw":QX.test(EE)?EE:"webvtt"===EE?"webvtt":null,sX=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...hX],RX=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,BX=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,fX=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,KX=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,gX=(EE,mE)=>{if(!EE)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof EE)throw new TypeError("Video chunk metadata must be an object.");if(!EE.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof EE.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof EE.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!sX.some((mE=>EE.decoderConfig.codec.startsWith(mE))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(EE.decoderConfig.codedWidth)||EE.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(EE.decoderConfig.codedHeight)||EE.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==EE.decoderConfig.displayAspectWidth&&(!Number.isInteger(EE.decoderConfig.displayAspectWidth)||EE.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==EE.decoderConfig.displayAspectHeight&&(!Number.isInteger(EE.decoderConfig.displayAspectHeight)||EE.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==EE.decoderConfig.displayAspectWidth!==(void 0!==EE.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==EE.decoderConfig.description&&!um(EE.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==EE.decoderConfig.colorSpace){const{colorSpace:mE}=EE.decoderConfig;if("object"!==typeof mE)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const XE=Object.keys(tE);if(null!=mE.primaries&&!XE.includes(mE.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${XE.join(", ")}.`);const uE=Object.keys(Em);if(null!=mE.transfer&&!uE.includes(mE.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${uE.join(", ")}.`);const OE=Object.keys(mm);if(null!=mE.matrix&&!OE.includes(mE.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${OE.join(", ")}.`);if(null!=mE.fullRange&&"boolean"!==typeof mE.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(EE.decoderConfig.codec.startsWith("avc1")||EE.decoderConfig.codec.startsWith("avc3")){if(!RX.test(EE.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(EE.decoderConfig.codec.startsWith("hev1")||EE.decoderConfig.codec.startsWith("hvc1")){if(!BX.test(EE.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(EE.decoderConfig.codec.startsWith("vp8")){if("vp8"!==EE.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(EE.decoderConfig.codec.startsWith("vp09")){if(!fX.test(EE.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(EE.decoderConfig.codec.startsWith("av01")){if(!KX.test(EE.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(hX.some((mE=>EE.decoderConfig.codec.startsWith(mE)))&&!hX.some((mE=>EE.decoderConfig.codec===mE)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${hX.join(", ")}.`);if(null!==mE&&iX(EE.decoderConfig.codec)!==mE)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${EE.decoderConfig.codec}\' does not fit to the track codec \'${mE}\'.`)},WX=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],xX=(EE,mE)=>{if(!EE)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof EE)throw new TypeError("Audio chunk metadata must be an object.");if(!EE.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof EE.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof EE.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!WX.some((mE=>EE.decoderConfig.codec.startsWith(mE))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(EE.decoderConfig.sampleRate)||EE.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(EE.decoderConfig.numberOfChannels)||EE.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==EE.decoderConfig.description&&!um(EE.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(EE.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==EE.decoderConfig.codec&&"mp4a.6B"!==EE.decoderConfig.codec&&"mp4a.6b"!==EE.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(EE.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(EE.decoderConfig.codec.startsWith("mp3")||EE.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==EE.decoderConfig.codec&&"mp4a.69"!==EE.decoderConfig.codec&&"mp4a.6B"!==EE.decoderConfig.codec&&"mp4a.6b"!==EE.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(EE.decoderConfig.codec.startsWith("opus")){if("opus"!==EE.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(EE.decoderConfig.description&&EE.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(EE.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==EE.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!EE.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(EE.decoderConfig.codec.startsWith("flac")){if("flac"!==EE.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const mE=42;if(!EE.decoderConfig.description||EE.decoderConfig.description.byteLength<mE)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(EE.decoderConfig.codec.startsWith("ac-3")||EE.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==EE.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(EE.decoderConfig.codec.startsWith("ec-3")||EE.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==EE.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(EE.decoderConfig.codec.startsWith("dts")){if(!jX.includes(EE.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${jX.join(", ")}.`)}else if((EE.decoderConfig.codec.startsWith("pcm")||EE.decoderConfig.codec.startsWith("ulaw")||EE.decoderConfig.codec.startsWith("alaw"))&&!JX.includes(EE.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${JX.join(", ")}).`);if(null!==mE&&iX(EE.decoderConfig.codec)!==mE)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${EE.decoderConfig.codec}\' does not fit to the track codec \'${mE}\'.`)},NX=EE=>{if(!EE)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof EE)throw new TypeError("Subtitle metadata must be an object.");if(!EE.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof EE.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof EE.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var FX;!function(EE){EE[EE.FrameCount=1]="FrameCount",EE[EE.FileSize=2]="FileSize",EE[EE.Toc=4]="Toc"}(FX||(FX={}));class wX{constructor(EE,mE,XE,uE,OE){this.bytes=EE,this.view=mE,this.offset=XE,this.start=uE,this.end=OE,this.bufferPos=uE-XE}static tempFromBytes(EE){return new wX(EE,ZE(EE),0,0,EE.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(EE){this.bufferPos=EE-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(EE){this.bufferPos+=EE}slice(EE){let mE=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-EE;if(EE<this.start||EE+mE>this.end)throw new RangeError("Slicing outside of original slice.");return new wX(this.bytes,this.view,this.offset,EE,EE+mE)}}const GX=(EE,mE)=>{if(EE.filePos<EE.start||EE.filePos+mE>EE.end)throw new RangeError(`Tried reading [${EE.filePos}, ${EE.filePos+mE}), but slice is [${EE.start}, ${EE.end}). This is likely an internal error, please report it alongside the file that caused it.`)},vX=(EE,mE)=>{GX(EE,mE);const XE=EE.bytes.subarray(EE.bufferPos,EE.bufferPos+mE);return EE.bufferPos+=mE,XE};var nX,VX;!function(EE){EE[EE.Unsynchronisation=128]="Unsynchronisation",EE[EE.ExtendedHeader=64]="ExtendedHeader",EE[EE.ExperimentalIndicator=32]="ExperimentalIndicator",EE[EE.Footer=16]="Footer"}(nX||(nX={})),function(EE){EE[EE.ISO_8859_1=0]="ISO_8859_1",EE[EE.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",EE[EE.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",EE[EE.UTF_8=3]="UTF_8"}(VX||(VX={}));class YX{constructor(EE){this.mutex=new Om,this.trackTimestampInfo=new WeakMap,this.output=EE}onTrackClose(EE){}validateTimestamp(EE,mE,XE){let uE=this.trackTimestampInfo.get(EE);if(uE){if(XE&&(uE.maxTimestampBeforeLastKeyPacket=uE.maxTimestamp),null!==uE.maxTimestampBeforeLastKeyPacket&&mE<uE.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${mE}s, but largest timestamp is ${uE.maxTimestampBeforeLastKeyPacket}s.`);uE.maxTimestamp=Math.max(uE.maxTimestamp,mE)}else{if(!XE)throw new Error("First packet must be a key packet.");uE={maxTimestamp:mE,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(EE,uE)}}}const kX=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const rX=EE=>{const mE=Math.floor(EE/36e5),XE=Math.floor(EE%36e5/6e4),uE=Math.floor(EE%6e4/1e3),OE=EE%1e3;return mE.toString().padStart(2,"0")+":"+XE.toString().padStart(2,"0")+":"+uE.toString().padStart(2,"0")+"."+OE.toString().padStart(3,"0")};class ZX{constructor(EE){this.writer=EE,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(EE){this.helperView.setUint32(0,EE,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(EE){this.helperView.setUint32(0,Math.floor(EE/2**32),!1),this.helperView.setUint32(4,EE,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(EE){for(let mE=0;mE<EE.length;mE++)this.helperView.setUint8(mE%8,EE.charCodeAt(mE)),mE%8===7&&this.writer.write(this.helper);EE.length%8!==0&&this.writer.write(this.helper.subarray(0,EE.length%8))}writeBox(EE){if(this.offsets.set(EE,this.writer.getPos()),EE.contents&&!EE.children)this.writeBoxHeader(EE,EE.size??EE.contents.byteLength+8),this.writer.write(EE.contents);else{const mE=this.writer.getPos();if(this.writeBoxHeader(EE,0),EE.contents&&this.writer.write(EE.contents),EE.children)for(const OE of EE.children)OE&&this.writeBox(OE);const XE=this.writer.getPos(),uE=EE.size??XE-mE;this.writer.seek(mE),this.writeBoxHeader(EE,uE),this.writer.seek(XE)}}writeBoxHeader(EE,mE){this.writeU32(EE.largeSize?1:mE),this.writeAscii(EE.type),EE.largeSize&&this.writeU64(mE)}measureBoxHeader(EE){return 8+(EE.largeSize?8:0)}patchBox(EE){const mE=this.offsets.get(EE);xE(void 0!==mE);const XE=this.writer.getPos();this.writer.seek(mE),this.writeBox(EE),this.writer.seek(XE)}measureBox(EE){if(EE.contents&&!EE.children){return this.measureBoxHeader(EE)+EE.contents.byteLength}{let mE=this.measureBoxHeader(EE);if(EE.contents&&(mE+=EE.contents.byteLength),EE.children)for(const XE of EE.children)XE&&(mE+=this.measureBox(XE));return mE}}}const dX=new Uint8Array(8),aX=new DataView(dX.buffer),tX=EE=>[(EE%256+256)%256],Eu=EE=>(aX.setUint16(0,EE,!1),[dX[0],dX[1]]),mu=EE=>(aX.setInt16(0,EE,!1),[dX[0],dX[1]]),Xu=EE=>(aX.setUint32(0,EE,!1),[dX[1],dX[2],dX[3]]),uu=EE=>(aX.setUint32(0,EE,!1),[dX[0],dX[1],dX[2],dX[3]]),Ou=EE=>(aX.setInt32(0,EE,!1),[dX[0],dX[1],dX[2],dX[3]]),pu=EE=>(aX.setUint32(0,Math.floor(EE/2**32),!1),aX.setUint32(4,EE,!1),[dX[0],dX[1],dX[2],dX[3],dX[4],dX[5],dX[6],dX[7]]),lu=EE=>(aX.setInt32(0,Math.floor(EE/2**32),!1),aX.setUint32(4,EE,!1),[dX[0],dX[1],dX[2],dX[3],dX[4],dX[5],dX[6],dX[7]]),Uu=EE=>(aX.setInt16(0,256*EE,!1),[dX[0],dX[1]]),Du=EE=>(aX.setInt32(0,65536*EE,!1),[dX[0],dX[1],dX[2],dX[3]]),qu=EE=>(aX.setInt32(0,2**30*EE,!1),[dX[0],dX[1],dX[2],dX[3]]),Cu=(EE,mE)=>{const XE=[];let uE=EE;do{let EE=127&uE;uE>>=7,XE.length>0&&(EE|=128),XE.push(EE),void 0!==mE&&mE--}while(uE>0||mE);return XE.reverse()},Iu=function(EE){let mE=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const XE=Array(EE.length).fill(null).map(((mE,XE)=>EE.charCodeAt(XE)));return mE&&XE.push(0),XE},cu=EE=>[Du(EE[0]),Du(EE[1]),qu(EE[2]),Du(EE[3]),Du(EE[4]),qu(EE[5]),Du(EE[6]),Du(EE[7]),qu(EE[8])],Lu=(EE,mE,XE)=>({type:EE,contents:mE&&new Uint8Array(mE.flat(10)),children:XE}),Mu=(EE,mE,XE,uE,OE)=>Lu(EE,[tX(mE),Xu(XE),uE??[]],OE),eu=()=>Lu("styp",[Iu("iso5"),uu(0),Iu("iso5"),Iu("iso6"),Iu("mp41"),Iu("cmfc"),Iu("dash")]),Au=(EE,mE)=>{const XE=Math.max(0,EE.minWrittenTimestamp);let uE=Math.max(0,EE.maxWrittenEndTimestamp-XE);return Number.isFinite(uE)||(uE=0),Mu("sidx",1,0,[uu(1),uu(YO),pu(rO(XE,YO)),pu(0),Eu(0),Eu(1),uu(2147483647&mE),uu(rO(uE,YO)),uu(0)])},Pu=EE=>({type:"mdat",largeSize:EE}),ou=EE=>Lu("moov",void 0,[Ju(EE.creationTime,EE.trackDatas),...EE.trackDatas.map((mE=>Tu(mE,EE.creationTime))),EE.isFragmented?UO(EE.trackDatas):null,yO(EE)]),Ju=(EE,mE)=>{const XE=Math.max(0,...mE.map((EE=>Math.max(0,rO(ZO(EE),YO)+rO(EE.startTimestampOffset??0,YO))))),uE=Math.max(0,...mE.map((EE=>EE.track.id)))+1,OE=!VE(EE)||!VE(XE),pE=OE?pu:uu;return Mu("mvhd",+OE,0,[pE(EE),pE(EE),uu(YO),pE(XE),Du(1),Uu(1),Array(10).fill(0),cu(FE),Array(24).fill(0),uu(uE)])},Tu=(EE,mE)=>{const XE=kO(EE),uE=null!==EE.startTimestampOffset&&0!==EE.startTimestampOffset;return Lu("trak",void 0,[yu(EE,mE),uE?bu(EE):null,Hu(EE,mE),void 0!==XE.name?Lu("udta",void 0,[Lu("name",[...aE.encode(XE.name)])]):null])},yu=(EE,mE)=>{const XE=Math.max(0,rO(ZO(EE),YO)+rO(EE.startTimestampOffset??0,YO)),uE=!VE(mE)||!VE(XE),OE=uE?pu:uu;let pE;if("video"===EE.type&&EE.track.metadata.transformationMatrix)pE=EE.track.metadata.transformationMatrix;else if("video"===EE.type){const{rotation:mE,flip:XE}=EE.track.metadata;pE=((EE,mE,XE)=>{const[uE,OE,,pE,lE]=EE,UE=Math.abs(uE)*mE+Math.abs(pE)*XE,DE=Math.abs(OE)*mE+Math.abs(lE)*XE;return vE(vE(GE(-mE/2,-XE/2),EE),GE(UE/2,DE/2))})(vE(wE(mE??0),[XE?-1:1,0,0,0,1,0,0,0,1]),EE.info.width,EE.info.height)}else pE=FE;let lE=2;!1!==EE.track.metadata.disposition?.default&&(lE|=1);const UE="video"===EE.type?0:"audio"===EE.type?1:"subtitle"===EE.type?2:lm(EE);return Mu("tkhd",+uE,lE,[OE(mE),OE(mE),uu(EE.track.id),uu(0),OE(XE),Array(8).fill(0),Eu(0),Eu(UE),Uu("audio"===EE.type?1:0),Eu(0),cu(pE),Du("video"===EE.type?EE.info.width:0),Du("video"===EE.type?EE.info.height:0)])},bu=EE=>{const mE=EE.startTimestampOffset;if(xE(null!==mE),mE>0){const XE=rO(mE,YO),uE=rO(ZO(EE),YO),OE=!VE(XE)||!VE(uE),pE=OE?pu:uu,lE=OE?lu:Ou;return Lu("edts",void 0,[Mu("elst",OE?1:0,0,[uu(2),pE(XE),lE(-1),Du(1),pE(uE),lE(0),Du(1)])])}{const uE=rO(-mE,EE.timescale),OE=Math.max(0,rO(ZO(EE),YO)+rO(mE,YO)),pE=!((XE=uE)>=-(2**31)&&XE<2**31)||!VE(OE),lE=pE?pu:uu,UE=pE?lu:Ou;return Lu("edts",void 0,[Mu("elst",pE?1:0,0,[uu(1),lE(OE),UE(uE),Du(1)])])}var XE},Hu=(EE,mE)=>Lu("mdia",void 0,[hu(EE,mE),Qu(!0,ju[EE.type],zu[EE.type]),Su(EE)]),hu=(EE,mE)=>{const XE=rO(ZO(EE),EE.timescale),uE=!VE(mE)||!VE(XE),OE=uE?pu:uu;return Mu("mdhd",+uE,0,[OE(mE),OE(mE),uu(EE.timescale),OE(XE),Eu(gO(EE.track.metadata.languageCode??Dm)),Eu(0)])},ju={video:"vide",audio:"soun",subtitle:"text"},zu={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Qu=function(EE,mE,XE){let uE=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Mu("hdlr",0,0,[EE?Iu("mhlr"):uu(0),Iu(mE),Iu(uE),uu(0),uu(0),Iu(XE,!0)])},Su=EE=>Lu("minf",void 0,[iu[EE.type](),su(),fu(EE)]),iu={video:()=>Mu("vmhd",0,1,[Eu(0),Eu(0),Eu(0),Eu(0)]),audio:()=>Mu("smhd",0,0,[Eu(0),Eu(0)]),subtitle:()=>Mu("nmhd",0,0)},su=()=>Lu("dinf",void 0,[Ru()]),Ru=()=>Mu("dref",0,0,[uu(1)],[Bu()]),Bu=()=>Mu("url ",0,1),fu=EE=>{const mE=EE.compositionTimeOffsetTable.length>1||EE.compositionTimeOffsetTable.some((EE=>0!==EE.sampleCompositionTimeOffset));return Lu("stbl",void 0,[Ku(EE),EO(EE),mE?pO(EE):null,mE?lO(EE):null,XO(EE),uO(EE),OO(EE),mO(EE)])},Ku=EE=>{let mE;if("video"===EE.type)mE=gu(iO(EE.track.source._codec,EE.info.decoderConfig.codec),EE);else if("audio"===EE.type){const XE=RO(EE.track.source._codec,EE.info.decoderConfig.codec,EE.muxer.isQuickTime);xE(XE),mE=wu(XE,EE)}else"subtitle"===EE.type&&(mE=tu(fO[EE.track.source._codec],EE));return xE(mE),Mu("stsd",0,0,[uu(1)],[mE])},gu=(EE,mE)=>Lu(EE,[Array(6).fill(0),Eu(1),Eu(0),Eu(0),Array(12).fill(0),Eu(mE.info.width),Eu(mE.info.height),uu(4718592),uu(4718592),uu(0),Eu(1),tX(18),Iu(fm),Array(13).fill(0),Eu(mE.info.hasAlphaChannel?32:24),mu(65535)],[sO[mE.track.source._codec]?.(mE)??null,xu(mE),Xm(mE.info.decoderConfig.colorSpace)?null:Nu(mE),Wu(mE)]),Wu=EE=>0===EE.avgBitrate&&0===EE.maxBitrate?null:Lu("btrt",[uu(0),uu(EE.maxBitrate),uu(EE.avgBitrate)]),xu=EE=>EE.info.pixelAspectRatio.num===EE.info.pixelAspectRatio.den?null:Lu("pasp",[uu(EE.info.pixelAspectRatio.num),uu(EE.info.pixelAspectRatio.den)]),Nu=EE=>{const mE=EE.info.decoderConfig.colorSpace;return Lu("colr",[Iu(EE.muxer.isQuickTime?"nclc":"nclx"),Eu(null!=mE?.primaries?tE[mE.primaries]:2),Eu(null!=mE?.transfer?Em[mE.transfer]:2),Eu(null!=mE?.matrix?mm[mE.matrix]:2),EE.muxer.isQuickTime?[]:tX((mE?.fullRange?1:0)<<7)])},Fu=EE=>{if(!EE.info.decoderConfig)return null;const mE=EE.info.decoderConfig,XE=mE.codec.split("."),uE=Number(XE[1]),OE=Number(XE[2]),pE=(Number(XE[3])<<4)+((XE[4]?Number(XE[4]):1)<<1)+(XE[8]?Number(XE[8]):Number(mE.colorSpace?.fullRange??0)),lE=XE[5]?Number(XE[5]):mE.colorSpace?.primaries?tE[mE.colorSpace.primaries]:1,UE=XE[6]?Number(XE[6]):mE.colorSpace?.transfer?Em[mE.colorSpace.transfer]:1,DE=XE[7]?Number(XE[7]):mE.colorSpace?.matrix?mm[mE.colorSpace.matrix]:1;return Mu("vpcC",1,0,[tX(uE),tX(OE),tX(pE),tX(lE),tX(UE),tX(DE),Eu(0)])},wu=(EE,mE)=>{let XE,uE=0,OE=16;const pE=JX.includes(mE.track.source._codec);if(pE){const EE=mE.track.source._codec,{sampleSize:XE}=SX(EE);OE=8*XE,OE>16&&(uE=1)}if(mE.muxer.isQuickTime&&(uE=1),0===uE)XE=[Array(6).fill(0),Eu(1),Eu(uE),Eu(0),uu(0),Eu(mE.info.numberOfChannels),Eu(OE),Eu(0),Eu(0),Eu(mE.info.sampleRate<65536?mE.info.sampleRate:0),Eu(0)];else{const EE=pE?0:-2;XE=[Array(6).fill(0),Eu(1),Eu(uE),Eu(0),uu(0),Eu(mE.info.numberOfChannels),Eu(Math.min(OE,16)),mu(EE),Eu(0),Eu(mE.info.sampleRate<65536?mE.info.sampleRate:0),Eu(0),pE?[uu(1),uu(OE/8),uu(mE.info.numberOfChannels*OE/8)]:[uu(0),uu(0),uu(0)],uu(2)]}return Lu(EE,XE,[BO(mE.track.source._codec,mE.muxer.isQuickTime)?.(mE)??null,Wu(mE)])},Gu=EE=>{let mE;switch(EE.track.source._codec){case"aac":mE=64;break;case"mp3":mE=107;break;case"vorbis":mE=221;break;default:throw new Error(`Unhandled audio codec: ${EE.track.source._codec}`)}let XE=[...tX(mE),...tX(21),...Xu(0),...uu(EE.maxBitrate),...uu(EE.avgBitrate)];if(EE.info.decoderConfig.description){const mE=rE(EE.info.decoderConfig.description);XE=[...XE,...tX(5),...Cu(mE.byteLength),...mE]}return XE=[...Eu(1),...tX(0),...tX(4),...Cu(XE.length),...XE,...tX(6),...tX(1),...tX(2)],XE=[...tX(3),...Cu(XE.length),...XE],Mu("esds",0,0,XE)},vu=EE=>Lu("wave",void 0,[nu(EE),Vu(EE),Lu("\\0\\0\\0\\0")]),nu=EE=>Lu("frma",[Iu(RO(EE.track.source._codec,EE.info.decoderConfig.codec,EE.muxer.isQuickTime))]),Vu=EE=>{const{littleEndian:mE}=SX(EE.track.source._codec);return Lu("enda",[Eu(+mE)])},Yu=EE=>{let mE=EE.info.numberOfChannels,XE=3840,uE=EE.info.sampleRate,OE=0,pE=0,lE=new Uint8Array(0);const UE=EE.info.decoderConfig?.description;if(UE){xE(UE.byteLength>=18);const EE=rE(UE),DE=uX(EE);mE=DE.outputChannelCount,XE=DE.preSkip,uE=DE.inputSampleRate,OE=DE.outputGain,pE=DE.channelMappingFamily,DE.channelMappingTable&&(lE=DE.channelMappingTable)}return Lu("dOps",[tX(0),tX(mE),Eu(XE),uu(uE),mu(OE),tX(pE),...lE])},ku=EE=>{const mE=EE.info.decoderConfig?.description;xE(mE);const XE=rE(mE);return Mu("dfLa",0,0,[...XE.subarray(4)])},ru=EE=>{const{littleEndian:mE,sampleSize:XE}=SX(EE.track.source._codec);return Mu("pcmC",0,0,[tX(+mE),tX(8*XE)])},Zu=EE=>{xE(EE.info.primingPacket);const mE=(EE=>{if(EE.length<7)return null;if(11!==EE[0]||119!==EE[1])return null;const mE=new bm(EE);mE.skipBits(16),mE.skipBits(16);const XE=mE.readBits(2);if(3===XE)return null;const uE=mE.readBits(6),OE=mE.readBits(5);if(OE>8)return null;const pE=mE.readBits(3),lE=mE.readBits(3);return 0!==(1&lE)&&1!==lE&&mE.skipBits(2),0!==(4&lE)&&mE.skipBits(2),2===lE&&mE.skipBits(2),{fscod:XE,bsid:OE,bsmod:pE,acmod:lE,lfeon:mE.readBits(1),bitRateCode:Math.floor(uE/2)}})(EE.info.primingPacket.data);if(!mE)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const XE=new Uint8Array(3),uE=new bm(XE);return uE.writeBits(2,mE.fscod),uE.writeBits(5,mE.bsid),uE.writeBits(3,mE.bsmod),uE.writeBits(3,mE.acmod),uE.writeBits(1,mE.lfeon),uE.writeBits(5,mE.bitRateCode),uE.writeBits(5,0),Lu("dac3",[...XE])},du=EE=>{xE(EE.info.primingPacket);const mE=(EE=>{if(EE.length<6)return null;if(11!==EE[0]||119!==EE[1])return null;const mE=new bm(EE);mE.skipBits(16);const XE=mE.readBits(2);if(mE.skipBits(3),0!==XE&&2!==XE)return null;const uE=mE.readBits(11),OE=mE.readBits(2);let pE,lE=0;3===OE?(lE=mE.readBits(2),pE=3):pE=mE.readBits(2);const UE=mE.readBits(3),DE=mE.readBits(1),qE=mE.readBits(5);if(qE<11||qE>16)return null;const CE=pX[pE];let IE;return IE=OE<3?Rm[OE]/1e3:Bm[lE]/1e3,{dataRate:Math.round((uE+1)*IE/(16*CE)),substreams:[{fscod:OE,fscod2:lE,bsid:qE,bsmod:0,acmod:UE,lfeon:DE,numDepSub:0,chanLoc:0}]}})(EE.info.primingPacket.data);if(!mE)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let XE=16;for(const lE of mE.substreams)XE+=23,lE.numDepSub>0?XE+=9:XE+=1;const uE=Math.ceil(XE/8),OE=new Uint8Array(uE),pE=new bm(OE);pE.writeBits(13,mE.dataRate),pE.writeBits(3,mE.substreams.length-1);for(const lE of mE.substreams)pE.writeBits(2,lE.fscod),pE.writeBits(5,lE.bsid),pE.writeBits(1,0),pE.writeBits(1,0),pE.writeBits(3,lE.bsmod),pE.writeBits(3,lE.acmod),pE.writeBits(1,lE.lfeon),pE.writeBits(3,0),pE.writeBits(4,lE.numDepSub),lE.numDepSub>0?pE.writeBits(9,lE.chanLoc):pE.writeBits(1,0);return Lu("dec3",[...OE])},au=EE=>{xE(EE.info.primingPacket);const mE=MX(EE.info.primingPacket.data);if(!mE)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return Lu("ddts",[...PX(mE)])},tu=(EE,mE)=>Lu(EE,[Array(6).fill(0),Eu(1)],[KO[mE.track.source._codec](mE),Wu(mE)]),EO=EE=>Mu("stts",0,0,[uu(EE.timeToSampleTable.length),EE.timeToSampleTable.map((EE=>[uu(EE.sampleCount),uu(EE.sampleDelta)]))]),mO=EE=>{if(EE.samples.every((EE=>"key"===EE.type)))return null;const mE=[...EE.samples.entries()].filter((EE=>{let[,mE]=EE;return"key"===mE.type}));return Mu("stss",0,0,[uu(mE.length),mE.map((EE=>{let[mE]=EE;return uu(mE+1)}))])},XO=EE=>Mu("stsc",0,0,[uu(EE.compactlyCodedChunkTable.length),EE.compactlyCodedChunkTable.map((EE=>[uu(EE.firstChunk),uu(EE.samplesPerChunk),uu(1)]))]),uO=EE=>{if("audio"===EE.type&&EE.info.requiresPcmTransformation){const{sampleSize:mE}=SX(EE.track.source._codec);return Mu("stsz",0,0,[uu(mE*EE.info.numberOfChannels),uu(EE.samples.reduce(((mE,XE)=>mE+rO(XE.duration,EE.timescale)),0))])}return Mu("stsz",0,0,[uu(0),uu(EE.samples.length),EE.samples.map((EE=>uu(EE.size)))])},OO=EE=>EE.finalizedChunks.length>0&&nE(EE.finalizedChunks).offset>=2**32?Mu("co64",0,0,[uu(EE.finalizedChunks.length),EE.finalizedChunks.map((EE=>pu(EE.offset)))]):Mu("stco",0,0,[uu(EE.finalizedChunks.length),EE.finalizedChunks.map((EE=>uu(EE.offset)))]),pO=EE=>Mu("ctts",1,0,[uu(EE.compositionTimeOffsetTable.length),EE.compositionTimeOffsetTable.map((EE=>[uu(EE.sampleCount),Ou(EE.sampleCompositionTimeOffset)]))]),lO=EE=>{let mE=1/0,XE=-1/0,uE=1/0,OE=-1/0;xE(EE.compositionTimeOffsetTable.length>0),xE(EE.samples.length>0);for(let lE=0;lE<EE.compositionTimeOffsetTable.length;lE++){const uE=EE.compositionTimeOffsetTable[lE];mE=Math.min(mE,uE.sampleCompositionTimeOffset),XE=Math.max(XE,uE.sampleCompositionTimeOffset)}for(let lE=0;lE<EE.samples.length;lE++){const mE=EE.samples[lE];uE=Math.min(uE,rO(mE.timestamp,EE.timescale)),OE=Math.max(OE,rO(mE.timestamp+mE.duration,EE.timescale))}const pE=Math.max(-mE,0);return OE>=2**31?null:Mu("cslg",0,0,[Ou(pE),Ou(mE),Ou(XE),Ou(uE),Ou(OE)])},UO=EE=>Lu("mvex",void 0,EE.map(DO)),DO=EE=>Mu("trex",0,0,[uu(EE.track.id),uu(1),uu(0),uu(0),uu(0)]),qO=(EE,mE)=>Lu("moof",void 0,[CO(EE),...mE.map(cO)]),CO=EE=>Mu("mfhd",0,0,[uu(EE)]),IO=EE=>{let mE=0,XE=0;const uE="delta"===EE.type;return XE|=+uE,mE|=uE?1:2,mE<<24|XE<<16},cO=EE=>Lu("traf",void 0,[LO(EE),MO(EE),eO(EE)]),LO=EE=>{xE(EE.currentChunk);let mE=0;mE|=8,mE|=16,mE|=32,mE|=131072;const XE=EE.currentChunk.samples[1]??EE.currentChunk.samples[0],uE={duration:XE.timescaleUnitsToNextSample,size:XE.size,flags:IO(XE)};return Mu("tfhd",0,131128,[uu(EE.track.id),uu(uE.duration),uu(uE.size),uu(uE.flags)])},MO=EE=>(xE(EE.currentChunk),Mu("tfdt",1,0,[pu(rO(EE.currentChunk.startTimestamp,EE.timescale))])),eO=EE=>{xE(EE.currentChunk);const mE=EE.currentChunk.samples.map((EE=>EE.timescaleUnitsToNextSample)),XE=EE.currentChunk.samples.map((EE=>EE.size)),uE=EE.currentChunk.samples.map(IO),OE=EE.currentChunk.samples.map((mE=>rO(mE.timestamp-mE.decodeTimestamp,EE.timescale))),pE=new Set(mE),lE=new Set(XE),UE=new Set(uE),DE=new Set(OE),qE=2===UE.size&&uE[0]!==uE[1],CE=pE.size>1,IE=lE.size>1,cE=!qE&&UE.size>1,LE=DE.size>1||[...DE].some((EE=>0!==EE));let ME=0;return ME|=1,ME|=4*+qE,ME|=256*+CE,ME|=512*+IE,ME|=1024*+cE,ME|=2048*+LE,Mu("trun",1,ME,[uu(EE.currentChunk.samples.length),uu(EE.currentChunk.offset-EE.currentChunk.moofOffset||0),qE?uu(uE[0]):[],EE.currentChunk.samples.map(((EE,pE)=>[CE?uu(mE[pE]):[],IE?uu(XE[pE]):[],cE?uu(uE[pE]):[],LE?Ou(OE[pE]):[]]))])},AO=EE=>Mu("tfra",1,0,[uu(EE.track.id),uu(63),uu(EE.finalizedChunks.length),EE.finalizedChunks.map((mE=>[pu(rO(mE.samples[0].timestamp,EE.timescale)),pu(mE.moofOffset),uu(mE.trafIndex+1),uu(1),uu(1)]))]),PO=()=>Mu("mfro",0,0,[uu(0)]),oO=()=>Lu("vtte"),JO=(EE,mE,XE,uE,OE)=>Lu("vttc",void 0,[null!==OE?Lu("vsid",[Ou(OE)]):null,null!==XE?Lu("iden",[...aE.encode(XE)]):null,null!==mE?Lu("ctim",[...aE.encode(rX(mE))]):null,null!==uE?Lu("sttg",[...aE.encode(uE)]):null,Lu("payl",[...aE.encode(EE)])]),TO=EE=>Lu("vtta",[...aE.encode(EE)]),yO=EE=>{const mE=[],XE=EE.format._options.metadataFormat??"auto",uE=EE.output._metadataTags;if("mdir"===XE||"auto"===XE&&!EE.isQuickTime){const EE=zO(uE);EE&&mE.push(EE)}else if("mdta"===XE){const EE=QO(uE);EE&&mE.push(EE)}else("udta"===XE||"auto"===XE&&EE.isQuickTime)&&bO(mE,EE.output._metadataTags);return 0===mE.length?null:Lu("udta",void 0,mE)},bO=(EE,mE)=>{for(const{key:XE,value:uE}of Mm(mE))switch(XE){case"title":EE.push(HO("\\xa9nam",uE));break;case"description":EE.push(HO("\\xa9des",uE));break;case"artist":EE.push(HO("\\xa9ART",uE));break;case"album":EE.push(HO("\\xa9alb",uE));break;case"albumArtist":EE.push(HO("albr",uE));break;case"genre":EE.push(HO("\\xa9gen",uE));break;case"date":EE.push(HO("\\xa9day",uE.toISOString().slice(0,10)));break;case"comment":EE.push(HO("\\xa9cmt",uE));break;case"lyrics":EE.push(HO("\\xa9lyr",uE));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:lm(XE)}if(mE.raw)for(const XE in mE.raw){const uE=mE.raw[XE];null==uE||4!==XE.length||EE.some((EE=>EE.type===XE))||("string"===typeof uE?EE.push(HO(XE,uE)):uE instanceof Uint8Array&&EE.push(Lu(XE,Array.from(uE))))}},HO=(EE,mE)=>{const XE=aE.encode(mE);return Lu(EE,[Eu(XE.length),Eu(gO("und")),Array.from(XE)])},hO={"image/jpeg":13,"image/png":14,"image/bmp":27},jO=(EE,mE)=>{const XE=[];for(const{key:uE,value:OE}of Mm(EE))switch(uE){case"title":XE.push({key:mE?"title":"\\xa9nam",value:SO(OE)});break;case"description":XE.push({key:mE?"description":"\\xa9des",value:SO(OE)});break;case"artist":XE.push({key:mE?"artist":"\\xa9ART",value:SO(OE)});break;case"album":XE.push({key:mE?"album":"\\xa9alb",value:SO(OE)});break;case"albumArtist":XE.push({key:mE?"album_artist":"aART",value:SO(OE)});break;case"comment":XE.push({key:mE?"comment":"\\xa9cmt",value:SO(OE)});break;case"genre":XE.push({key:mE?"genre":"\\xa9gen",value:SO(OE)});break;case"beatsPerMinute":mE||XE.push({key:"tmpo",value:Lu("data",[uu(21),uu(0),Eu(OE)])});break;case"lyrics":XE.push({key:mE?"lyrics":"\\xa9lyr",value:SO(OE)});break;case"date":XE.push({key:mE?"date":"\\xa9day",value:SO(OE.toISOString().slice(0,10))});break;case"images":for(const EE of OE)"coverFront"===EE.kind&&XE.push({key:"covr",value:Lu("data",[uu(hO[EE.mimeType]??0),uu(0),Array.from(EE.data)])});break;case"trackNumber":if(mE){const mE=void 0!==EE.tracksTotal?`${OE}/${EE.tracksTotal}`:OE.toString();XE.push({key:"track",value:SO(mE)})}else XE.push({key:"trkn",value:Lu("data",[uu(0),uu(0),Eu(0),Eu(OE),Eu(EE.tracksTotal??0),Eu(0)])});break;case"discNumber":mE||XE.push({key:"disc",value:Lu("data",[uu(0),uu(0),Eu(0),Eu(OE),Eu(EE.discsTotal??0),Eu(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:lm(uE)}if(EE.raw)for(const uE in EE.raw){const OE=EE.raw[uE];null==OE||!mE&&4!==uE.length||XE.some((EE=>EE.key===uE))||("string"===typeof OE?XE.push({key:uE,value:SO(OE)}):OE instanceof Uint8Array?XE.push({key:uE,value:Lu("data",[uu(0),uu(0),Array.from(OE)])}):OE instanceof Tm&&XE.push({key:uE,value:Lu("data",[uu(hO[OE.mimeType]??0),uu(0),Array.from(OE.data)])}))}return XE},zO=EE=>{const mE=jO(EE,!1);return 0===mE.length?null:Mu("meta",0,0,void 0,[Qu(!1,"mdir","","appl"),Lu("ilst",void 0,mE.map((EE=>Lu(EE.key,void 0,[EE.value]))))])},QO=EE=>{const mE=jO(EE,!0);return 0===mE.length?null:Lu("meta",void 0,[Qu(!1,"mdta",""),Mu("keys",0,0,[uu(mE.length)],mE.map((EE=>Lu("mdta",[...aE.encode(EE.key)])))),Lu("ilst",void 0,mE.map(((EE,mE)=>{const XE=String.fromCharCode(...uu(mE+1));return Lu(XE,void 0,[EE.value])})))])},SO=EE=>Lu("data",[uu(1),uu(0),...aE.encode(EE)]),iO=(EE,mE)=>{switch(EE){case"avc":return mE.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return mE}},sO={avc:EE=>EE.info.decoderConfig&&Lu("avcC",[...rE(EE.info.decoderConfig.description)]),hevc:EE=>EE.info.decoderConfig&&Lu("hvcC",[...rE(EE.info.decoderConfig.description)]),vp8:Fu,vp9:Fu,av1:EE=>Lu("av1C",zX(EE.info.decoderConfig.codec)),prores:null},RO=(EE,mE,XE)=>{switch(EE){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return mE}if(XE)switch(EE){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(EE){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},BO=(EE,mE)=>{switch(EE){case"aac":case"mp3":case"vorbis":return Gu;case"opus":return Yu;case"flac":return ku;case"ac3":return Zu;case"eac3":return du;case"dts":return au}if(mE)switch(EE){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return vu}else switch(EE){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return ru}return null},fO={webvtt:"wvtt"},KO={webvtt:EE=>Lu("vttC",[...aE.encode(EE.info.config.description)])},gO=EE=>{xE(3===EE.length);let mE=0;for(let XE=0;XE<3;XE++)mE<<=5,mE+=EE.charCodeAt(XE)-96;return mE};class WO{constructor(EE,mE){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,EE._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=EE,EE._setMonotonicity(mE),EE._writerAcquired=!0}start(){xE(!this.started),this.target._start(),this.started=!0}write(EE){xE(this.started&&!this.finalized),this.maybeTrackWrites(EE),this.target._write(EE,this.pos),this.pos+=EE.byteLength}seek(EE){this.pos=EE}getPos(){return this.pos}async flush(){return xE(this.started&&!this.finalized),this.target._flush()}async finalize(){xE(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(EE){if(!this.trackedWrites)return;let mE=this.getPos();if(mE<this.trackedStart){if(mE+EE.byteLength<=this.trackedStart)return;EE=EE.subarray(this.trackedStart-mE),mE=0}const XE=mE+EE.byteLength-this.trackedStart;let uE=this.trackedWrites.byteLength;for(;uE<XE;)uE*=2;if(uE!==this.trackedWrites.byteLength){const EE=new Uint8Array(uE);EE.set(this.trackedWrites,0),this.trackedWrites=EE}this.trackedWrites.set(EE,mE-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,mE+EE.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const EE={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,EE}}XE(10);class xO extends om{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(EE){!1!==this._monotonicity&&(this._monotonicity=EE)}_dispatchWrite(EE,mE){this.onwrite?.(EE,mE),this._emit("write",{start:EE,end:mE})}slice(EE){if(!Number.isInteger(EE)||EE<0)throw new TypeError("offset must be a non-negative integer.");return new vO(this,EE)}}const NO=65536,FO=2**32;class wO extends xO{constructor(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!EE||"object"!==typeof EE)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==EE.onFinalize&&"function"!==typeof EE.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=EE,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(NO,{maxByteLength:FO})}catch{this._buffer=new ArrayBuffer(NO),this._supportsResize=!1}else this._buffer=new ArrayBuffer(NO);this._bytes=new Uint8Array(this._buffer)}_ensureSize(EE){let mE=this._buffer.byteLength;for(;mE<EE;)mE*=2;if(mE!==this._buffer.byteLength){if(mE>FO)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(mE);else{const EE=new ArrayBuffer(mE),XE=new Uint8Array(EE);XE.set(this._bytes,0),this._buffer=EE,this._bytes=XE}}}_start(){}_write(EE,mE){this._ensureSize(mE+EE.byteLength),this._bytes.set(EE,mE),this._maxPos=Math.max(this._maxPos,mE+EE.byteLength),this._dispatchWrite(mE,mE+EE.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(EE,mE){return this._bytes.slice(EE,mE)}}class GO extends xO{_start(){}_write(EE,mE){this._dispatchWrite(mE,mE+EE.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class vO extends xO{constructor(EE,mE){super(),this._baseTarget=EE,this._offset=mE}_start(){}_write(EE,mE){this._baseTarget._write(EE,this._offset+mE),this._dispatchWrite(mE,mE+EE.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(EE){super._setMonotonicity(EE),this._baseTarget._setMonotonicity(EE)}}class nO{constructor(EE,mE){if(this.rootPath=EE,this.getTarget=mE,"string"!==typeof EE)throw new TypeError("rootPath must be a string.");if("function"!==typeof mE)throw new TypeError("getTarget must be a function.")}}const VO=EE=>{const mE=EE.filePos,XE=vX(EE,9),uE=new bm(XE);if(4095!==uE.readBits(12))return null;uE.skipBits(1);if(0!==uE.readBits(2))return null;const OE=uE.readBits(1),pE=uE.readBits(2)+1,lE=uE.readBits(4);if(15===lE)return null;uE.skipBits(1);const UE=uE.readBits(3);if(0===UE)throw new Error("ADTS frames with channel configuration 0 are not supported.");uE.skipBits(1),uE.skipBits(1),uE.skipBits(1),uE.skipBits(1);const DE=uE.readBits(13);uE.skipBits(11);const qE=uE.readBits(2)+1;if(1!==qE)throw new Error("ADTS frames with more than one AAC frame are not supported.");let CE=null;return 1===OE?EE.filePos-=2:CE=uE.readBits(16),{objectType:pE,samplingFrequencyIndex:lE,channelConfiguration:UE,frameLength:DE,numberOfAacFrames:qE,crcCheck:CE,startPos:mE}},YO=57600,kO=EE=>{const mE={},XE=EE.track;return void 0!==XE.metadata.name&&(mE.name=XE.metadata.name),mE},rO=function(EE,mE){const XE=EE*mE;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(XE):XE},ZO=EE=>{if(0===EE.samples.length)return 0;let mE=1/0,XE=-1/0;for(let uE=0;uE<EE.samples.length;uE++){const OE=EE.samples[uE];OE.timestamp<mE&&(mE=OE.timestamp),OE.timestamp+OE.duration>XE&&(XE=OE.timestamp+OE.duration)}return mE===1/0?0:XE-mE};class dO extends YX{constructor(EE,mE){super(EE),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new wO,this.auxWriter=new WO(this.auxTarget,!1),this.auxBoxWriter=new ZX(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=pm(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=mE,this.formatOptions={...mE._options},this.isQuickTime=mE instanceof yp,this.isCmaf=mE instanceof Tp,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(mE instanceof Tp?1/0:1),this.auxWriter.start()}async start(){const EE=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((EE=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:EE instanceof wO)),this.boxWriter=new ZX(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof wO&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const EE=await this.output._getInitTarget(),mE=new WO(EE,!0);mE.start(),this.initWriter=mE,this.initBoxWriter=new ZX(mE)}const mE=this.output.tracks.some((EE=>EE.isVideoTrack()&&"avc"===EE.source._codec));{const EE=this.initBoxWriter??this.boxWriter;if(xE(EE),this.formatOptions.onFtyp&&EE.writer.startTrackingWrites(),EE.writeBox((EE=>{const mE=512;return EE.isQuickTime?Lu("ftyp",[Iu("qt  "),uu(mE),Iu("qt  ")]):EE.fragmented?EE.cmaf?Lu("ftyp",[Iu("iso5"),uu(mE),Iu("iso5"),Iu("iso6"),Iu("mp41"),Iu("cmfc"),Iu("dash")]):Lu("ftyp",[Iu("iso5"),uu(mE),Iu("iso5"),Iu("iso6"),Iu("mp41")]):Lu("ftyp",[Iu("isom"),uu(mE),Iu("isom"),EE.holdsAvc?Iu("avc1"):[],Iu("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:mE,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:mE,start:XE}=EE.writer.stopTrackingWrites();this.formatOptions.onFtyp(mE,XE)}this.ftypSize=EE.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const XE of this.output.tracks)if(void 0===XE.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(xE(this.writer),xE(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Pu(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const XE of this.output.tracks)XE.isVideoTrack()&&XE.metadata.decoderConfig?this.getVideoTrackData(XE,XE.metadata.primingPacket??null,{decoderConfig:XE.metadata.decoderConfig}):XE.isAudioTrack()&&XE.metadata.decoderConfig&&this.getAudioTrackData(XE,XE.metadata.primingPacket??null,{decoderConfig:XE.metadata.decoderConfig});EE()}allTracksAreKnown(){for(const EE of this.output.tracks)if(!EE.source._closed&&!this.trackDatas.some((mE=>mE.track===EE)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const EE=this.trackDatas.map((EE=>{if("video"===EE.type)return EE.info.decoderConfig.codec;if("audio"===EE.type)return EE.info.decoderConfig.codec;return{webvtt:"wvtt"}[EE.track.source._codec]}));return(EE=>{let mE=(EE.hasVideo?"video/":EE.hasAudio?"audio/":"application/")+(EE.isQuickTime?"quicktime":"mp4");EE.codecStrings.length>0&&(mE+=`; codecs="${[...new Set(EE.codecStrings)].join(", ")}"`);return mE})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((EE=>"video"===EE.type)),hasAudio:this.trackDatas.some((EE=>"audio"===EE.type)),codecStrings:EE})}getVideoTrackData(EE,mE,XE){const uE=this.trackDatas.find((mE=>mE.track===EE));if(uE)return uE;gX(XE,EE.source._codec),xE(XE),xE(XE.decoderConfig);const OE={...XE.decoderConfig};xE(void 0!==OE.codedWidth),xE(void 0!==OE.codedHeight);let pE=!1;if("avc"!==EE.source._codec||OE.description){if("hevc"===EE.source._codec&&!OE.description){if(!mE)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const EE=km(mE.data);if(!EE)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");OE.description=(EE=>{const mE=[];mE.push(EE.configurationVersion),mE.push((3&EE.generalProfileSpace)<<6|(1&EE.generalTierFlag)<<5|31&EE.generalProfileIdc),mE.push(EE.generalProfileCompatibilityFlags>>>24&255),mE.push(EE.generalProfileCompatibilityFlags>>>16&255),mE.push(EE.generalProfileCompatibilityFlags>>>8&255),mE.push(255&EE.generalProfileCompatibilityFlags),mE.push(...EE.generalConstraintIndicatorFlags),mE.push(255&EE.generalLevelIdc),mE.push(240|EE.minSpatialSegmentationIdc>>8&15),mE.push(255&EE.minSpatialSegmentationIdc),mE.push(252|3&EE.parallelismType),mE.push(252|3&EE.chromaFormatIdc),mE.push(248|7&EE.bitDepthLumaMinus8),mE.push(248|7&EE.bitDepthChromaMinus8),mE.push(EE.avgFrameRate>>8&255),mE.push(255&EE.avgFrameRate),mE.push((3&EE.constantFrameRate)<<6|(7&EE.numTemporalLayers)<<3|(1&EE.temporalIdNested)<<2|3&EE.lengthSizeMinusOne),mE.push(255&EE.arrays.length);for(const XE of EE.arrays){mE.push((1&XE.arrayCompleteness)<<7|63&XE.nalUnitType),mE.push(XE.nalUnits.length>>8&255),mE.push(255&XE.nalUnits.length);for(const EE of XE.nalUnits){mE.push(EE.length>>8&255),mE.push(255&EE.length);for(let XE=0;XE<EE.length;XE++)mE.push(EE[XE])}}return new Uint8Array(mE)})(EE),pE=!0}}else{if(!mE)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const EE=wm(mE.data);if(!EE)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");OE.description=(EE=>{const mE=[];mE.push(EE.configurationVersion),mE.push(EE.avcProfileIndication),mE.push(EE.profileCompatibility),mE.push(EE.avcLevelIndication),mE.push(252|3&EE.lengthSizeMinusOne),mE.push(224|31&EE.sequenceParameterSets.length);for(const XE of EE.sequenceParameterSets){const EE=XE.byteLength;mE.push(EE>>8),mE.push(255&EE);for(let uE=0;uE<EE;uE++)mE.push(XE[uE])}mE.push(EE.pictureParameterSets.length);for(const XE of EE.pictureParameterSets){const EE=XE.byteLength;mE.push(EE>>8),mE.push(255&EE);for(let uE=0;uE<EE;uE++)mE.push(XE[uE])}if((100===EE.avcProfileIndication||110===EE.avcProfileIndication||122===EE.avcProfileIndication||144===EE.avcProfileIndication)&&null!==EE.chromaFormat){xE(null!==EE.bitDepthLumaMinus8),xE(null!==EE.bitDepthChromaMinus8),xE(null!==EE.sequenceParameterSetExt),mE.push(252|3&EE.chromaFormat),mE.push(248|7&EE.bitDepthLumaMinus8),mE.push(248|7&EE.bitDepthChromaMinus8),mE.push(EE.sequenceParameterSetExt.length);for(const XE of EE.sequenceParameterSetExt){const EE=XE.byteLength;mE.push(EE>>8),mE.push(255&EE);for(let uE=0;uE<EE;uE++)mE.push(XE[uE])}}return new Uint8Array(mE)})(EE),pE=!0}const lE=((EE,mE)=>{const XE=EE<0?-1:1;let uE=0,OE=1,pE=1,lE=0,UE=EE=Math.abs(EE);for(;;){const EE=Math.floor(UE),DE=EE*pE+uE,qE=EE*lE+OE;if(qE>mE)return{num:XE*pE,den:lE};if(uE=pE,OE=lE,pE=DE,lE=qE,UE=1/(UE-EE),!isFinite(UE))break}return{num:XE*pE,den:lE}})(1/(EE.metadata.frameRate??YO),1e6).den,UE=OE.displayAspectWidth,DE=OE.displayAspectHeight,qE=void 0===UE||void 0===DE?{num:1,den:1}:Am({num:UE*OE.codedHeight,den:DE*OE.codedWidth}),CE="ap4h"===OE.codec||"ap4x"===OE.codec,IE={muxer:this,track:EE,type:"video",info:{width:OE.codedWidth,height:OE.codedHeight,pixelAspectRatio:qE,decoderConfig:OE,requiresAnnexBTransformation:pE,hasAlphaChannel:CE},timescale:lE,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:EE.source._nominalBitrate??EE.metadata.averageBitrate??0,maxBitrate:EE.source._nominalBitrate??EE.metadata.bitrate??0};return this.trackDatas.push(IE),this.trackDatas.sort(((EE,mE)=>EE.track.id-mE.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),IE}getAudioTrackData(EE,mE,XE){const uE=this.trackDatas.find((mE=>mE.track===EE));if(uE)return uE;xX(XE,EE.source._codec),xE(XE),xE(XE.decoderConfig);const OE={...XE.decoderConfig};let pE=!1;if("aac"===EE.source._codec&&!OE.description){if(!mE)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const EE=VO(wX.tempFromBytes(mE.data));if(!EE)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const XE=Hm[EE.samplingFrequencyIndex],uE=hm[EE.channelConfiguration];if(void 0===XE||void 0===uE)throw new Error("Invalid ADTS frame header.");OE.description=jm({objectType:EE.objectType,outputSampleRate:XE,outputNumberOfChannels:uE}),pE=!0}if(!mE){if("ac3"===EE.source._codec||"eac3"===EE.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===EE.source._codec)throw new Error("DTS requires a priming packet.")}const lE={muxer:this,track:EE,type:"audio",info:{numberOfChannels:XE.decoderConfig.numberOfChannels,sampleRate:XE.decoderConfig.sampleRate,decoderConfig:OE,requiresPcmTransformation:!this.isFragmented&&JX.includes(EE.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:pE,primingPacket:mE},timescale:OE.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:EE.source._nominalBitrate??EE.metadata.averageBitrate??0,maxBitrate:EE.source._nominalBitrate??EE.metadata.bitrate??0};return this.trackDatas.push(lE),this.trackDatas.sort(((EE,mE)=>EE.track.id-mE.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),lE}getSubtitleTrackData(EE,mE){const XE=this.trackDatas.find((mE=>mE.track===EE));if(XE)return XE;NX(mE),xE(mE),xE(mE.config);const uE={muxer:this,track:EE,type:"subtitle",info:{config:mE.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:EE.source._nominalBitrate??EE.metadata.averageBitrate??0,maxBitrate:EE.source._nominalBitrate??EE.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(uE),this.trackDatas.sort(((EE,mE)=>EE.track.id-mE.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),uE}async addEncodedVideoPacket(EE,mE,XE){const uE=await this.mutex.acquire();try{const uE=this.getVideoTrackData(EE,mE,XE);let OE=mE.data;if(uE.info.requiresAnnexBTransformation){const EE=[...Wm(OE)].map((EE=>OE.subarray(EE.offset,EE.offset+EE.length)));if(0===EE.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");OE=Fm(EE,4)}this.validateTimestamp(uE.track,mE.timestamp,"key"===mE.type);const pE=this.createSampleForTrack(uE,OE,mE.timestamp,mE.duration,mE.type);await this.registerSample(uE,pE)}finally{uE()}}async addEncodedAudioPacket(EE,mE,XE){const uE=await this.mutex.acquire();try{const uE=this.getAudioTrackData(EE,mE,XE);let OE=mE.data;if(uE.info.requiresAdtsStripping){const EE=VO(wX.tempFromBytes(OE));if(!EE)throw new Error("Expected ADTS frame, didn\'t get one.");const mE=null===EE.crcCheck?7:9;OE=OE.subarray(mE)}this.validateTimestamp(uE.track,mE.timestamp,"key"===mE.type);let pE=mE.timestamp,lE=mE.duration;if(uE.info.requiresPcmTransformation){const EE=SX(uE.info.decoderConfig.codec).sampleSize*uE.info.numberOfChannels;if(lE=OE.byteLength/EE/uE.info.sampleRate,null!==uE.info.expectedNextPcmPacketTimestamp){const EE=pE-uE.info.expectedNextPcmPacketTimestamp;if(EE<.01)pE=uE.info.expectedNextPcmPacketTimestamp;else{const mE=await this.padWithSilence(uE,uE.info.expectedNextPcmPacketTimestamp,EE);pE=uE.info.expectedNextPcmPacketTimestamp+mE}}uE.info.expectedNextPcmPacketTimestamp=pE+lE}const UE=this.createSampleForTrack(uE,OE,pE,lE,mE.type);await this.registerSample(uE,UE)}finally{uE()}}async padWithSilence(EE,mE,XE){const uE=rO(XE,EE.timescale);if(XE=uE/EE.timescale,uE>0){const{sampleSize:OE,silentValue:pE}=SX(EE.info.decoderConfig.codec),lE=uE*EE.info.numberOfChannels,UE=new Uint8Array(OE*lE).fill(pE),DE=this.createSampleForTrack(EE,new Uint8Array(UE.buffer),mE,XE,"key");await this.registerSample(EE,DE)}return XE}async addSubtitleCue(EE,mE,XE){const uE=await this.mutex.acquire();try{const uE=this.getSubtitleTrackData(EE,XE);this.validateTimestamp(uE.track,mE.timestamp,!0),"webvtt"===EE.source._codec&&(uE.cueQueue.push(mE),await this.processWebVTTCues(uE,mE.timestamp))}finally{uE()}}async processWebVTTCues(EE,mE){for(;EE.cueQueue.length>0;){EE.lastCueEndTimestamp??=Math.min(0,EE.cueQueue[0].timestamp);const XE=new Set([]);for(const DE of EE.cueQueue)xE(DE.timestamp<=mE),xE(EE.lastCueEndTimestamp<=DE.timestamp+DE.duration),XE.add(Math.max(DE.timestamp,EE.lastCueEndTimestamp)),XE.add(DE.timestamp+DE.duration);const uE=[...XE].sort(((EE,mE)=>EE-mE)),OE=uE[0],pE=uE[1]??OE;if(mE<pE)break;if(EE.lastCueEndTimestamp<OE){this.auxWriter.seek(0);const mE=oO();this.auxBoxWriter.writeBox(mE);const XE=this.auxTarget._getSlice(0,this.auxWriter.getPos()),uE=this.createSampleForTrack(EE,XE,EE.lastCueEndTimestamp,OE-EE.lastCueEndTimestamp,"key");await this.registerSample(EE,uE),EE.lastCueEndTimestamp=OE}this.auxWriter.seek(0);for(let mE=0;mE<EE.cueQueue.length;mE++){const XE=EE.cueQueue[mE];if(XE.timestamp>=pE)break;kX.lastIndex=0;const uE=kX.test(XE.text),lE=XE.timestamp+XE.duration;let UE=EE.cueToSourceId.get(XE);if(void 0===UE&&pE<lE&&(UE=EE.nextSourceId++,EE.cueToSourceId.set(XE,UE)),XE.notes){const EE=TO(XE.notes);this.auxBoxWriter.writeBox(EE)}const DE=JO(XE.text,uE?OE:null,XE.identifier??null,XE.settings??null,UE??null);this.auxBoxWriter.writeBox(DE),lE===pE&&EE.cueQueue.splice(mE--,1)}const lE=this.auxTarget._getSlice(0,this.auxWriter.getPos()),UE=this.createSampleForTrack(EE,lE,OE,pE-OE,"key");await this.registerSample(EE,UE),EE.lastCueEndTimestamp=pE}}createSampleForTrack(EE,mE,XE,uE,OE){return{timestamp:XE,decodeTimestamp:XE,duration:uE,data:mE,size:mE.byteLength,type:OE,timescaleUnitsToNextSample:rO(uE,EE.timescale)}}processTimestamps(EE,mE){if(0===EE.timestampProcessingQueue.length)return;if("audio"===EE.type&&EE.info.requiresPcmTransformation){xE(!this.isFragmented),EE.startTimestampOffset??=EE.timestampProcessingQueue[0].timestamp;let mE=0;for(let XE=0;XE<EE.timestampProcessingQueue.length;XE++){const uE=EE.timestampProcessingQueue[XE];mE+=rO(uE.duration,EE.timescale)}if(0===EE.timeToSampleTable.length)EE.timeToSampleTable.push({sampleCount:mE,sampleDelta:1});else{nE(EE.timeToSampleTable).sampleCount+=mE}return void(EE.timestampProcessingQueue.length=0)}const XE=EE.timestampProcessingQueue.map((EE=>EE.timestamp)).sort(((EE,mE)=>EE-mE));this.isFragmented?EE.startTimestampOffset??=Math.min(XE[0],0):EE.startTimestampOffset??=XE[0];for(let uE=0;uE<EE.timestampProcessingQueue.length;uE++){const mE=EE.timestampProcessingQueue[uE];mE.decodeTimestamp=XE[uE];const OE=rO(mE.timestamp-mE.decodeTimestamp,EE.timescale),pE=rO(mE.duration,EE.timescale);if(null!==EE.lastTimescaleUnits){xE(EE.lastSample);const XE=rO(mE.decodeTimestamp,EE.timescale,!1),uE=Math.round(XE-EE.lastTimescaleUnits);if(xE(uE>=0),EE.lastTimescaleUnits+=uE,EE.lastSample.timescaleUnitsToNextSample=uE,!this.isFragmented){let mE=nE(EE.timeToSampleTable);if(xE(mE),1===mE.sampleCount){mE.sampleDelta=uE;const XE=EE.timeToSampleTable[EE.timeToSampleTable.length-2];XE&&XE.sampleDelta===uE&&(XE.sampleCount++,EE.timeToSampleTable.pop(),mE=XE)}else mE.sampleDelta!==uE&&(mE.sampleCount--,EE.timeToSampleTable.push(mE={sampleCount:1,sampleDelta:uE}));mE.sampleDelta===pE?mE.sampleCount++:EE.timeToSampleTable.push({sampleCount:1,sampleDelta:pE});const XE=nE(EE.compositionTimeOffsetTable);xE(XE),XE.sampleCompositionTimeOffset===OE?XE.sampleCount++:EE.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:OE})}}else EE.lastTimescaleUnits=rO(mE.decodeTimestamp,EE.timescale,!1),this.isFragmented||(EE.timeToSampleTable.push({sampleCount:1,sampleDelta:pE}),EE.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:OE}));EE.lastSample=mE}if(EE.timestampProcessingQueue.length=0,xE(EE.lastSample),xE(null!==EE.lastTimescaleUnits),void 0!==mE&&0===EE.lastSample.timescaleUnitsToNextSample){xE("key"===mE.type);const XE=rO(mE.timestamp,EE.timescale,!1),uE=Math.round(XE-EE.lastTimescaleUnits);EE.lastSample.timescaleUnitsToNextSample=uE}}async registerSample(EE,mE){"key"===mE.type&&this.processTimestamps(EE,mE),EE.timestampProcessingQueue.push(mE),this.isFragmented?(EE.sampleQueue.push(mE),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(EE,mE):await this.addSampleToTrack(EE,mE)}async addSampleToTrack(EE,mE){if(!this.isFragmented&&(EE.samples.push(mE),"reserve"===this.fastStart)){const mE=EE.track.metadata.maximumPacketCount;if(xE(void 0!==mE),EE.samples.length>mE)throw new Error(`Track #${EE.track.id} has already reached the maximum packet count (${mE}). Either add less packets or increase the maximum packet count.`)}let XE=!1;if(EE.currentChunk){EE.currentChunk.startTimestamp=Math.min(EE.currentChunk.startTimestamp,mE.timestamp);const uE=mE.timestamp-EE.currentChunk.startTimestamp;if(this.isFragmented){const OE=this.trackDatas.every((XE=>{if(EE===XE)return"key"===mE.type;const uE=XE.sampleQueue[0];return uE?"key"===uE.type:XE.closed}));uE>=this.minimumFragmentDuration&&OE&&mE.timestamp>this.maxWrittenTimestamp&&(XE=!0,await this.finalizeFragment())}else XE=uE>=.5}else XE=!0;XE&&(EE.currentChunk&&await this.finalizeCurrentChunk(EE),EE.currentChunk={startTimestamp:mE.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),xE(EE.currentChunk),EE.currentChunk.samples.push(mE),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,mE.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,mE.timestamp+mE.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,mE.timestamp))}async finalizeCurrentChunk(EE){if(xE(!this.isFragmented),xE(this.writer),!EE.currentChunk)return;EE.finalizedChunks.push(EE.currentChunk),this.finalizedChunks.push(EE.currentChunk);let mE=EE.currentChunk.samples.length;if("audio"===EE.type&&EE.info.requiresPcmTransformation&&(mE=EE.currentChunk.samples.reduce(((mE,XE)=>mE+rO(XE.duration,EE.timescale)),0)),0!==EE.compactlyCodedChunkTable.length&&nE(EE.compactlyCodedChunkTable).samplesPerChunk===mE||EE.compactlyCodedChunkTable.push({firstChunk:EE.finalizedChunks.length,samplesPerChunk:mE}),"in-memory"!==this.fastStart){EE.currentChunk.offset=this.writer.getPos();for(const mE of EE.currentChunk.samples)xE(mE.data),this.writer.write(mE.data),mE.data=null;await this.writer.flush()}else EE.currentChunk.offset=0}async interleaveSamples(){let EE=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(xE(this.isFragmented),EE||this.allTracksAreKnown())EE:for(;;){let mE=null,XE=1/0;for(const OE of this.trackDatas){if(!EE&&0===OE.sampleQueue.length&&!OE.closed)break EE;OE.sampleQueue.length>0&&OE.sampleQueue[0].timestamp<XE&&(mE=OE,XE=OE.sampleQueue[0].timestamp)}if(!mE)break;const uE=mE.sampleQueue.shift();await this.addSampleToTrack(mE,uE)}}async finalizeFragment(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(xE(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const EE=this.initBoxWriter??this.boxWriter;xE(EE),this.formatOptions.onMoov&&EE.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const mE=ou(this);if(EE.writeBox(mE),this.formatOptions.onMoov){const{data:mE,start:XE}=EE.writer.stopTrackingWrites();this.formatOptions.onMoov(mE,XE)}if(this.isCmaf){xE(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new ZX(this.writer);const EE=this.boxWriter.measureBox(eu()),mE=this.boxWriter.measureBox(Au(this,0));this.segmentHeaderSize=EE+mE,this.writer.seek(this.segmentHeaderSize)}}xE(this.writer),xE(this.boxWriter);const mE=this.trackDatas.filter((EE=>EE.currentChunk));if(0===mE.length)return void(EE&&await this.writer.flush());const XE=this.nextFragmentNumber++,uE=qO(XE,mE),OE=this.writer.getPos(),pE=OE+this.boxWriter.measureBox(uE);let lE=pE+8,UE=1/0;for(let cE=0;cE<mE.length;cE++){const EE=mE[cE];xE(EE.currentChunk),xE(null!==EE.startTimestampOffset),EE.currentChunk.offset=lE,EE.currentChunk.moofOffset=OE,EE.currentChunk.trafIndex=cE,EE.currentChunk.startTimestamp-=EE.startTimestampOffset;for(const mE of EE.currentChunk.samples)lE+=mE.size,mE.timestamp-=EE.startTimestampOffset,mE.decodeTimestamp-=EE.startTimestampOffset;UE=Math.min(UE,EE.currentChunk.startTimestamp)}const DE=lE-pE,qE=DE>=2**32;if(qE)for(const cE of mE)cE.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const CE=qO(XE,mE);if(this.boxWriter.writeBox(CE),this.formatOptions.onMoof){const{data:EE,start:mE}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(EE,mE,UE)}xE(this.writer.getPos()===pE),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const IE=Pu(qE);IE.size=DE,this.boxWriter.writeBox(IE),this.writer.seek(pE+(qE?16:8));for(const cE of mE)for(const EE of cE.currentChunk.samples)this.writer.write(EE.data),EE.data=null;if(this.formatOptions.onMdat){const{data:EE,start:mE}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(EE,mE)}for(const cE of mE)cE.finalizedChunks.push(cE.currentChunk),this.finalizedChunks.push(cE.currentChunk),cE.currentChunk=null;EE&&await this.writer.flush()}async registerSampleFastStartReserve(EE,mE){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(EE,mE)):EE.sampleQueue.push(mE)}async createFastStartReserveMdat(){xE(this.writer),xE(this.boxWriter),this.ensureOneEnabledTrack();const EE=ou(this),mE=this.boxWriter.measureBox(EE)+this.computeSampleTableSizeUpperBound()+4096;xE(null!==this.ftypSize),this.writer.seek(this.ftypSize+mE),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Pu(!0),this.boxWriter.writeBox(this.mdat);for(const XE of this.trackDatas){for(const EE of XE.sampleQueue)await this.addSampleToTrack(XE,EE);XE.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){xE("reserve"===this.fastStart);let EE=0;for(const mE of this.trackDatas){const XE=mE.track.metadata.maximumPacketCount;xE(void 0!==XE),EE+=8*Math.ceil(2/3*XE),EE+=4*XE,EE+=8*Math.ceil(2/3*XE),EE+=12*Math.ceil(2/3*XE),EE+=4*XE,EE+=8*XE}return EE}async onTrackClose(EE){const mE=await this.mutex.acquire(),XE=this.trackDatas.find((mE=>mE.track===EE));XE&&(XE.closed=!0,"subtitle"===XE.type&&"webvtt"===EE.source._codec&&await this.processWebVTTCues(XE,1/0),this.processTimestamps(XE)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),mE()}ensureOneEnabledTrack(){for(const EE of["video","audio","subtitle"]){const mE=this.trackDatas.filter((mE=>mE.type===EE));if(0===mE.length)continue;if(!mE.some((EE=>!1!==EE.track.metadata.disposition?.default))){const EE=mE[0];EE.track.metadata.disposition={...EE.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){xE(this.isFragmented);const EE=await this.mutex.acquire();try{for(const EE of this.trackDatas)"subtitle"===EE.type&&"webvtt"===EE.track.source._codec&&await this.processWebVTTCues(EE,1/0),this.processTimestamps(EE);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{EE()}}async finalize(){const EE=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const XE of this.trackDatas)XE.closed=!0,"subtitle"===XE.type&&"webvtt"===XE.track.source._codec&&await this.processWebVTTCues(XE,1/0),this.processTimestamps(XE);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const XE of this.trackDatas){await this.finalizeCurrentChunk(XE);const EE=ZO(XE);if(EE>0){let mE=0;for(const EE of XE.samples)mE+=EE.size;XE.avgBitrate=Math.round(8*mE/EE)}else XE.avgBitrate=0;let mE=0,uE=0,OE=0;for(let pE=0;pE<XE.samples.length;pE++){const EE=XE.samples[pE];for(uE+=EE.size;EE.decodeTimestamp-XE.samples[mE].decodeTimestamp>=1;)uE-=XE.samples[mE].size,mE++;OE=Math.max(OE,uE)}if(XE.maxBitrate=8*OE,null!==XE.startTimestampOffset)for(let pE=0;pE<XE.samples.length;pE++){const EE=XE.samples[pE];EE.timestamp-=XE.startTimestampOffset,EE.decodeTimestamp-=XE.startTimestampOffset}}if(xE(this.writer),xE(this.boxWriter),"in-memory"===this.fastStart){let EE;this.mdat=Pu(!1);for(let XE=0;XE<2;XE++){const mE=ou(this),XE=this.boxWriter.measureBox(mE);EE=this.boxWriter.measureBox(this.mdat);let uE=this.writer.getPos()+XE+EE;for(const OE of this.finalizedChunks){OE.offset=uE;for(const{data:mE}of OE.samples)xE(mE),uE+=mE.byteLength,EE+=mE.byteLength}if(uE<2**32)break;EE>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const mE=ou(this);if(this.boxWriter.writeBox(mE),this.formatOptions.onMoov){const{data:EE,start:mE}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(EE,mE)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=EE,this.boxWriter.writeBox(this.mdat);for(const XE of this.finalizedChunks)for(const EE of XE.samples)xE(EE.data),this.writer.write(EE.data),EE.data=null;if(this.formatOptions.onMdat){const{data:EE,start:mE}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(EE,mE)}}else if(this.isFragmented)if(this.isCmaf){const EE=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(eu()),this.boxWriter.writeBox(Au(this,EE))}else{const EE=this.writer.getPos(),XE=(mE=this.trackDatas,Lu("mfra",void 0,[...mE.map(AO),PO()]));this.boxWriter.writeBox(XE);const uE=this.writer.getPos()-EE;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(uE)}else{xE(this.mdat);const EE=this.boxWriter.offsets.get(this.mdat);xE(void 0!==EE);const mE=this.writer.getPos()-EE;if(this.mdat.size=mE,this.mdat.largeSize=mE>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:EE,start:mE}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(EE,mE)}const XE=ou(this);if("reserve"===this.fastStart){xE(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(XE);const EE=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:EE})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(XE);if(this.formatOptions.onMoov){const{data:EE,start:mE}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(EE,mE)}}var mE;EE()}}var aO;!function(EE){EE[EE.EBML=440786851]="EBML",EE[EE.EBMLVersion=17030]="EBMLVersion",EE[EE.EBMLReadVersion=17143]="EBMLReadVersion",EE[EE.EBMLMaxIDLength=17138]="EBMLMaxIDLength",EE[EE.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",EE[EE.DocType=17026]="DocType",EE[EE.DocTypeVersion=17031]="DocTypeVersion",EE[EE.DocTypeReadVersion=17029]="DocTypeReadVersion",EE[EE.Void=236]="Void",EE[EE.Segment=408125543]="Segment",EE[EE.SeekHead=290298740]="SeekHead",EE[EE.Seek=19899]="Seek",EE[EE.SeekID=21419]="SeekID",EE[EE.SeekPosition=21420]="SeekPosition",EE[EE.Duration=17545]="Duration",EE[EE.Info=357149030]="Info",EE[EE.TimestampScale=2807729]="TimestampScale",EE[EE.MuxingApp=19840]="MuxingApp",EE[EE.WritingApp=22337]="WritingApp",EE[EE.Tracks=374648427]="Tracks",EE[EE.TrackEntry=174]="TrackEntry",EE[EE.TrackNumber=215]="TrackNumber",EE[EE.TrackUID=29637]="TrackUID",EE[EE.TrackType=131]="TrackType",EE[EE.FlagEnabled=185]="FlagEnabled",EE[EE.FlagDefault=136]="FlagDefault",EE[EE.FlagForced=21930]="FlagForced",EE[EE.FlagOriginal=21934]="FlagOriginal",EE[EE.FlagHearingImpaired=21931]="FlagHearingImpaired",EE[EE.FlagVisualImpaired=21932]="FlagVisualImpaired",EE[EE.FlagCommentary=21935]="FlagCommentary",EE[EE.FlagLacing=156]="FlagLacing",EE[EE.Name=21358]="Name",EE[EE.Language=2274716]="Language",EE[EE.LanguageBCP47=2274717]="LanguageBCP47",EE[EE.CodecID=134]="CodecID",EE[EE.CodecPrivate=25506]="CodecPrivate",EE[EE.CodecDelay=22186]="CodecDelay",EE[EE.SeekPreRoll=22203]="SeekPreRoll",EE[EE.DefaultDuration=2352003]="DefaultDuration",EE[EE.Video=224]="Video",EE[EE.PixelWidth=176]="PixelWidth",EE[EE.PixelHeight=186]="PixelHeight",EE[EE.DisplayWidth=21680]="DisplayWidth",EE[EE.DisplayHeight=21690]="DisplayHeight",EE[EE.DisplayUnit=21682]="DisplayUnit",EE[EE.AlphaMode=21440]="AlphaMode",EE[EE.Audio=225]="Audio",EE[EE.SamplingFrequency=181]="SamplingFrequency",EE[EE.Channels=159]="Channels",EE[EE.BitDepth=25188]="BitDepth",EE[EE.SimpleBlock=163]="SimpleBlock",EE[EE.BlockGroup=160]="BlockGroup",EE[EE.Block=161]="Block",EE[EE.BlockAdditions=30113]="BlockAdditions",EE[EE.BlockMore=166]="BlockMore",EE[EE.BlockAdditional=165]="BlockAdditional",EE[EE.BlockAddID=238]="BlockAddID",EE[EE.BlockDuration=155]="BlockDuration",EE[EE.ReferenceBlock=251]="ReferenceBlock",EE[EE.Cluster=524531317]="Cluster",EE[EE.Timestamp=231]="Timestamp",EE[EE.Cues=475249515]="Cues",EE[EE.CuePoint=187]="CuePoint",EE[EE.CueTime=179]="CueTime",EE[EE.CueTrackPositions=183]="CueTrackPositions",EE[EE.CueTrack=247]="CueTrack",EE[EE.CueClusterPosition=241]="CueClusterPosition",EE[EE.Colour=21936]="Colour",EE[EE.MatrixCoefficients=21937]="MatrixCoefficients",EE[EE.TransferCharacteristics=21946]="TransferCharacteristics",EE[EE.Primaries=21947]="Primaries",EE[EE.Range=21945]="Range",EE[EE.Projection=30320]="Projection",EE[EE.ProjectionType=30321]="ProjectionType",EE[EE.ProjectionPoseYaw=30323]="ProjectionPoseYaw",EE[EE.ProjectionPosePitch=30324]="ProjectionPosePitch",EE[EE.ProjectionPoseRoll=30325]="ProjectionPoseRoll",EE[EE.Attachments=423732329]="Attachments",EE[EE.AttachedFile=24999]="AttachedFile",EE[EE.FileDescription=18046]="FileDescription",EE[EE.FileName=18030]="FileName",EE[EE.FileMediaType=18016]="FileMediaType",EE[EE.FileData=18012]="FileData",EE[EE.FileUID=18094]="FileUID",EE[EE.Chapters=272869232]="Chapters",EE[EE.Tags=307544935]="Tags",EE[EE.Tag=29555]="Tag",EE[EE.Targets=25536]="Targets",EE[EE.TargetTypeValue=26826]="TargetTypeValue",EE[EE.TargetType=25546]="TargetType",EE[EE.TagTrackUID=25541]="TagTrackUID",EE[EE.TagEditionUID=25545]="TagEditionUID",EE[EE.TagChapterUID=25540]="TagChapterUID",EE[EE.TagAttachmentUID=25542]="TagAttachmentUID",EE[EE.SimpleTag=26568]="SimpleTag",EE[EE.TagName=17827]="TagName",EE[EE.TagLanguage=17530]="TagLanguage",EE[EE.TagString=17543]="TagString",EE[EE.TagBinary=17541]="TagBinary",EE[EE.ContentEncodings=28032]="ContentEncodings",EE[EE.ContentEncoding=25152]="ContentEncoding",EE[EE.ContentEncodingOrder=20529]="ContentEncodingOrder",EE[EE.ContentEncodingScope=20530]="ContentEncodingScope",EE[EE.ContentCompression=20532]="ContentCompression",EE[EE.ContentCompAlgo=16980]="ContentCompAlgo",EE[EE.ContentCompSettings=16981]="ContentCompSettings",EE[EE.ContentEncryption=20533]="ContentEncryption"}(aO||(aO={}));aO.EBML,aO.Segment,aO.SeekHead,aO.Info,aO.Cluster,aO.Tracks,aO.Cues,aO.Attachments,aO.Chapters,aO.Tags;const tO=new Uint32Array(256);for(let wp=0;wp<256;wp++){let EE=wp<<24;for(let mE=0;mE<8;mE++)EE=2147483648&EE?EE<<1^79764919:EE<<1;tO[wp]=EE>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Ep=new Uint32Array(256);for(let wp=0;wp<256;wp++){let EE=wp<<24;for(let mE=0;mE<8;mE++)EE=2147483648&EE?EE<<1^79764919:EE<<1;Ep[wp]=EE>>>0&4294967295}const mp=EE=>{let mE=4294967295;for(let XE=0;XE<EE.length;XE++){const uE=EE[XE];mE=(mE<<8^Ep[mE>>>24^uE])>>>0}return mE},Xp=new Uint8Array(16);{const EE=ZE(Xp);Xp[0]=0,EE.setUint16(1,45069,!1),EE.setUint16(3,1,!1),Xp[5]=193,Xp[6]=0,Xp[7]=0,EE.setUint16(8,1,!1),EE.setUint16(10,61440,!1),EE.setUint32(12,mp(Xp.subarray(0,12)),!1)}const Op=new Uint8Array(0);class pp{constructor(EE,mE,XE,uE){let OE=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,pE=arguments.length>5?arguments[5]:void 0,lE=arguments.length>6?arguments[6]:void 0;if(this.data=EE,this.type=mE,this.timestamp=XE,this.duration=uE,this.sequenceNumber=OE,EE===Op&&void 0===pE)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===pE&&(pE=EE.byteLength),!(EE instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==mE&&"delta"!==mE)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(XE))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(uE)||uE<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(OE))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(pE)||pE<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==lE&&("object"!==typeof lE||!lE))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==lE?.alpha&&!(lE.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==lE?.alphaByteLength&&(!Number.isInteger(lE.alphaByteLength)||lE.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=pE,this.sideData=lE??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Op}get microsecondTimestamp(){return Math.trunc(Im*this.timestamp)}get microsecondDuration(){return Math.trunc(Im*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:EE,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(EE,mE){if(!(EE instanceof EncodedVideoChunk||EE instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const XE=new Uint8Array(EE.byteLength);return EE.copyTo(XE),new pp(XE,EE.type,EE.timestamp/1e6,(EE.duration??0)/1e6,void 0,void 0,mE)}clone(EE){if(void 0!==EE&&("object"!==typeof EE||null===EE))throw new TypeError("options, when provided, must be an object.");if(void 0!==EE?.data&&!(EE.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==EE?.type&&"key"!==EE.type&&"delta"!==EE.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==EE?.timestamp&&!Number.isFinite(EE.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==EE?.duration&&!Number.isFinite(EE.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==EE?.sequenceNumber&&!Number.isFinite(EE.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==EE?.sideData&&("object"!==typeof EE.sideData||null===EE.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new pp(EE?.data??this.data,EE?.type??this.type,EE?.timestamp??this.timestamp,EE?.duration??this.duration,EE?.sequenceNumber??this.sequenceNumber,this.byteLength,EE?.sideData??this.sideData)}}var lp;!function(EE){EE[EE.PCM=1]="PCM",EE[EE.IEEE_FLOAT=3]="IEEE_FLOAT",EE[EE.ALAW=6]="ALAW",EE[EE.MULAW=7]="MULAW",EE[EE.EXTENSIBLE=65534]="EXTENSIBLE"}(lp||(lp={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Up=-1/0,Dp=-1/0,qp=null;"undefined"!==typeof FinalizationRegistry&&(qp=new FinalizationRegistry((EE=>{const mE=performance.now();"video"===EE.type?(mE-Up>=1e3&&(sm._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Up=mE),"undefined"!==typeof VideoFrame&&EE.data instanceof VideoFrame&&EE.data.close()):(mE-Dp>=1e3&&(sm._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Dp=mE),"undefined"!==typeof AudioData&&EE.data instanceof AudioData&&EE.data.close())})));const Cp=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Cp);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Ip{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(EE){}close(){if(this._closingPromise)return;const EE=this._connectedTrack;if(!EE)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===EE.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==EE.output.state&&"finalized"!==EE.output.state&&EE.output._muxer.onTrackClose(EE)})()}async _flushOrWaitForOngoingClose(EE){return this._closingPromise??=(async()=>{await this._flushAndClose(EE),this._closed=!0})()}}class cp extends Ip{constructor(EE){if(super(),!oX.includes(EE))throw new TypeError(`Invalid video codec \'${EE}\'. Must be one of: ${oX.join(", ")}.`);this._codec=EE}}const Lp=(EE,mE)=>{if(EE.metadata.hasOnlyKeyPackets&&"key"!==mE.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Mp extends cp{constructor(EE){super(EE)}add(EE,mE){if(!(EE instanceof pp))throw new TypeError("packet must be an EncodedPacket.");if(EE.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==mE&&(!mE||"object"!==typeof mE))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Lp(this._connectedTrack,EE),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,EE,mE)}}class ep extends Ip{constructor(EE){if(super(),!yX.includes(EE))throw new TypeError(`Invalid audio codec \'${EE}\'. Must be one of: ${yX.join(", ")}.`);this._codec=EE}}class Ap extends Ip{constructor(EE){if(super(),!bX.includes(EE))throw new TypeError(`Invalid subtitle codec \'${EE}\'. Must be one of: ${bX.join(", ")}.`);this._codec=EE}}class Pp{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((EE=>oX.includes(EE)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((EE=>yX.includes(EE)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((EE=>bX.includes(EE)))}_codecUnsupportedHint(EE){return""}_isFragmentedIsobmff(){return!1}}class op extends Pp{constructor(){let EE=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!EE||"object"!==typeof EE)throw new TypeError("options must be an object.");if(void 0!==EE.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(EE.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==EE.minimumFragmentDuration&&(!em(EE.minimumFragmentDuration)||EE.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==EE.onFtyp&&"function"!==typeof EE.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==EE.onMoov&&"function"!==typeof EE.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==EE.onMdat&&"function"!==typeof EE.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==EE.onMoof&&"function"!==typeof EE.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==EE.metadataFormat&&!["mdir","mdta","udta","auto"].includes(EE.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=EE}getSupportedTrackCounts(){const EE=2**32-1;return{video:{min:0,max:EE},audio:{min:0,max:EE},subtitle:{min:0,max:EE},total:{min:0,max:EE}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(EE){return new dO(EE,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class Jp extends op{constructor(EE){super(EE)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oX,...TX,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...bX]}_codecUnsupportedHint(EE){return(new yp).getSupportedCodecs().includes(EE)?" Switching to MOV will grant support for this codec.":""}}class Tp extends op{constructor(EE){super(EE)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...oX,...TX,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...bX]}}class yp extends op{constructor(EE){super(EE)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...oX,...yX]}_codecUnsupportedHint(EE){return(new Jp).getSupportedCodecs().includes(EE)?" Switching to MP4 will grant support for this codec.":""}}const bp=["video","audio","subtitle"];class Hp{constructor(EE,mE,XE,uE,OE){this.id=EE,this.output=mE,this.type=XE,this.source=uE,this.metadata=OE}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(EE){if(!(EE instanceof Hp))throw new TypeError("other must be an OutputTrack.");if(this===EE)return!1;const mE=Pm(this.metadata.group),XE=Pm(EE.metadata.group);for(const uE of mE){if(this.type!==EE.type&&XE.some((EE=>uE===EE)))return!0;if(XE.some((EE=>uE._pairedGroups.has(EE))))return!0}return!1}}class hp extends Hp{constructor(EE,mE,XE,uE){super(EE,mE,"video",XE,uE)}}class jp extends Hp{constructor(EE,mE,XE,uE){super(EE,mE,"audio",XE,uE)}}class zp extends Hp{constructor(EE,mE,XE,uE){super(EE,mE,"subtitle",XE,uE)}}class Qp{constructor(){this._pairedGroups=new Set}pairWith(EE){if(!(EE instanceof Qp))throw new TypeError("other must be an OutputTrackGroup.");if(this===EE)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(EE),EE._pairedGroups.add(this)}}const Sp=EE=>{if(!EE||"object"!==typeof EE)throw new TypeError("metadata must be an object.");if(void 0!==EE.languageCode&&(mE=EE.languageCode,!Cm.test(mE)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var mE;if(void 0!==EE.name&&"string"!==typeof EE.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==EE.disposition&&(EE=>{if(!EE||"object"!==typeof EE)throw new TypeError("disposition must be an object.");if(void 0!==EE.default&&"boolean"!==typeof EE.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==EE.primary&&"boolean"!==typeof EE.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==EE.forced&&"boolean"!==typeof EE.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==EE.original&&"boolean"!==typeof EE.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==EE.commentary&&"boolean"!==typeof EE.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==EE.hearingImpaired&&"boolean"!==typeof EE.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==EE.visuallyImpaired&&"boolean"!==typeof EE.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(EE.disposition),void 0!==EE.maximumPacketCount&&(!Number.isInteger(EE.maximumPacketCount)||EE.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==EE.bitrate&&(!Number.isFinite(EE.bitrate)||EE.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==EE.averageBitrate&&(!Number.isFinite(EE.averageBitrate)||EE.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==EE.group&&!(EE.group instanceof Qp)&&(!Array.isArray(EE.group)||EE.group.some((EE=>!(EE instanceof Qp)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class ip extends om{get target(){const EE="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(EE);const mE=this._getRootTarget();if(Lm(mE))throw new TypeError(EE);return mE}constructor(EE){if(super(),this.state="pending",this.defaultTrackGroup=new Qp,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Om,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!EE||"object"!==typeof EE)throw new TypeError("options must be an object.");if(!(EE.format instanceof Pp))throw new TypeError("options.format must be an OutputFormat.");if(!(EE.target instanceof xO||EE.target instanceof nO))throw new TypeError("options.target must be a Target or a PathedTarget.");if(EE.target instanceof xO&&this._rememberTarget(EE.target),void 0!==EE.initTarget&&!(EE.initTarget instanceof xO)&&"function"!==typeof EE.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==EE.onFinalize&&"function"!==typeof EE.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=EE.format,this.gI=EE.target,this._onFinalize=EE.onFinalize??null,this._initTarget=EE.initTarget??null,this._initTarget instanceof xO&&this._rememberTarget(this._initTarget),this._muxer=EE.format._createMuxer(this)}_getTargetValidated(EE){xE(this.gI instanceof nO);const mE=this.gI.getTarget(EE),XE=EE=>{if(!(EE instanceof xO))throw new TypeError("getTarget must return a Target.");return EE};return Lm(mE)?mE.then(XE):XE(mE)}async _getTarget(EE){xE(this.gI instanceof nO);const mE=await this._getTargetValidated(EE);return this._emit("target",{target:mE,request:EE,isRoot:EE.isRoot}),"canceled"===this.state?await mE._close():this._rememberTarget(mE),mE}_rememberTarget(EE){this._unfinalizedTargets.add(EE),EE.on("finalized",(()=>this._unfinalizedTargets.delete(EE)),{once:!0})}async _getInitTarget(){if(xE(null!==this._initTarget),this._initTarget instanceof xO)return this._initTarget;const EE=await this._initTarget();return"canceled"===this.state?await EE._close():this._rememberTarget(EE),EE}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this.gI instanceof xO)return this._emit("target",{target:this.gI,request:null,isRoot:!0}),this._rootTarget=this.gI,this.gI;const EE={path:this.gI.rootPath,isRoot:!0,mimeType:this.format.mimeType},mE=this._getTargetValidated(EE),XE=mE=>("canceled"===this.state?mE._close():this._rememberTarget(mE),this._emit("target",{target:mE,request:EE,isRoot:!0}),this._rootTarget=mE,mE);return Lm(mE)?this._rootTargetPromise=mE.then(XE):XE(mE)}_getRootWriter(EE){return this._rootWriterPromise??=(async()=>{const mE=await this._getRootTarget(),XE=new WO(mE,"boolean"===typeof EE?EE:EE(mE));return XE.start(),XE})()}addVideoTrack(EE){let mE=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(EE instanceof cp))throw new TypeError("source must be a VideoSource.");if(Sp(mE),void 0!==mE.rotation&&![0,90,180,270].includes(mE.rotation))throw new TypeError(`Invalid video rotation: ${mE.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==mE.flip&&"boolean"!==typeof mE.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==mE.transformationMatrix&&(!Array.isArray(mE.transformationMatrix)||9!==mE.transformationMatrix.length||!mE.transformationMatrix.every((EE=>Number.isFinite(EE)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==mE.frameRate&&(!Number.isFinite(mE.frameRate)||mE.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${mE.frameRate}. Must be a positive number.`);if(void 0!==mE.hasOnlyKeyPackets&&"boolean"!==typeof mE.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==mE.canBeTransparent&&"boolean"!==typeof mE.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==mE.decoderConfig&&gX({decoderConfig:mE.decoderConfig},EE._codec),void 0!==mE.primingPacket){if(!(mE.primingPacket instanceof pp))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===mE.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const XE={...mE};return XE.group??=this.defaultTrackGroup,this._addTrack(new hp(this.tracks.length+1,this,EE,XE))}addAudioTrack(EE){let mE=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(EE instanceof ep))throw new TypeError("source must be an AudioSource.");if(Sp(mE),void 0!==mE.decoderConfig&&xX({decoderConfig:mE.decoderConfig},EE._codec),void 0!==mE.primingPacket){if(!(mE.primingPacket instanceof pp))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===mE.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const XE={...mE};return XE.group??=this.defaultTrackGroup,this._addTrack(new jp(this.tracks.length+1,this,EE,XE))}addSubtitleTrack(EE){let mE=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(EE instanceof Ap))throw new TypeError("source must be a SubtitleSource.");Sp(mE);const XE={...mE};return XE.group??=this.defaultTrackGroup,this._addTrack(new zp(this.tracks.length+1,this,EE,XE))}setMetadataTags(EE){if((EE=>{if(!EE||"object"!==typeof EE)throw new TypeError("tags must be an object.");if(void 0!==EE.title&&"string"!==typeof EE.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==EE.description&&"string"!==typeof EE.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==EE.artist&&"string"!==typeof EE.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==EE.album&&"string"!==typeof EE.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==EE.albumArtist&&"string"!==typeof EE.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==EE.trackNumber&&(!Number.isInteger(EE.trackNumber)||EE.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==EE.tracksTotal&&(!Number.isInteger(EE.tracksTotal)||EE.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==EE.discNumber&&(!Number.isInteger(EE.discNumber)||EE.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==EE.discsTotal&&(!Number.isInteger(EE.discsTotal)||EE.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==EE.genre&&"string"!==typeof EE.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==EE.date&&(!(EE.date instanceof Date)||Number.isNaN(EE.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==EE.beatsPerMinute&&(!Number.isInteger(EE.beatsPerMinute)||EE.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==EE.lyrics&&"string"!==typeof EE.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==EE.images){if(!Array.isArray(EE.images))throw new TypeError("tags.images, when provided, must be an array.");for(const mE of EE.images){if(!mE||"object"!==typeof mE)throw new TypeError("Each image in tags.images must be an object.");if(!(mE.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof mE.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(mE.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==EE.comment&&"string"!==typeof EE.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==EE.raw){if(!EE.raw||"object"!==typeof EE.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const mE of Object.values(EE.raw))if(null!==mE&&"string"!==typeof mE&&(!Array.isArray(mE)||!mE.every((EE=>"string"===typeof EE)))&&!(mE instanceof Uint8Array)&&!(mE instanceof Tm)&&!(mE instanceof ym)&&!Jm(mE))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(EE),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=EE}_addTrack(EE){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(EE.source._connectedTrack)throw new Error("Source is already used for a track.");const mE=this.format.getSupportedTrackCounts(),XE=this.tracks.reduce(((mE,XE)=>mE+(XE.type===EE.type?1:0)),0),uE=mE[EE.type].max;if(XE===uE)throw new Error(0===uE?`${this.format._name} does not support ${EE.type} tracks.`:`${this.format._name} does not support more than ${uE} ${EE.type} track`+(1===uE?"":"s")+".");const OE=mE.total.max;if(this.tracks.length===OE)throw new Error(`${this.format._name} does not support more than ${OE} tracks`+(1===OE?"":"s")+" in total.");if(EE.isVideoTrack()){const mE=this.format.getSupportedVideoCodecs();if(0===mE.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(EE.source._codec));if(!mE.includes(EE.source._codec))throw new Error(`Codec \'${EE.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${mE.map((EE=>`\'${EE}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(EE.source._codec))}else if(EE.isAudioTrack()){const mE=this.format.getSupportedAudioCodecs();if(0===mE.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(EE.source._codec));if(!mE.includes(EE.source._codec))throw new Error(`Codec \'${EE.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${mE.map((EE=>`\'${EE}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(EE.source._codec))}else if(EE.isSubtitleTrack()){const mE=this.format.getSupportedSubtitleCodecs();if(0===mE.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(EE.source._codec));if(!mE.includes(EE.source._codec))throw new Error(`Codec \'${EE.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${mE.map((EE=>`\'${EE}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(EE.source._codec))}return this.tracks.push(EE),EE.source._connectedTrack=EE,EE}hasEnoughTracks(){const EE=this.format.getSupportedTrackCounts();for(const XE of bp){if(this.tracks.reduce(((EE,mE)=>EE+(mE.type===XE?1:0)),0)<EE[XE].min)return!1}const mE=EE.total.min;return!(this.tracks.length<mE)}async start(){const EE=this.format.getSupportedTrackCounts();for(const XE of bp){const mE=this.tracks.reduce(((EE,mE)=>EE+(mE.type===XE?1:0)),0),uE=EE[XE].min;if(mE<uE)throw new Error(uE===EE[XE].max?`${this.format._name} requires exactly ${uE} ${XE} track${1===uE?"":"s"}.`:`${this.format._name} requires at least ${uE} ${XE} track${1===uE?"":"s"}.`)}const mE=EE.total.min;if(this.tracks.length<mE)throw new Error(mE===EE.total.max?`${this.format._name} requires exactly ${mE} track`+(1===mE?"":"s")+".":`${this.format._name} requires at least ${mE} track`+(1===mE?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(sm._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const EE=this._mutex.acquire();try{await this._muxer.start();const EE=this.tracks.map((EE=>EE.source._start()));await Promise.all(EE)}finally{(await EE)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const EE=await this._mutex.acquire();try{const EE=this.tracks.map((EE=>EE.source._flushOrWaitForOngoingClose(!0)));await Promise.all(EE),await Promise.all([...this._unfinalizedTargets].map((EE=>EE._close()))),this._unfinalizedTargets.clear()}finally{EE()}})():void("finalized"===this.state&&sm._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(sm._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const EE=await this._mutex.acquire();try{const EE=this.tracks.map((EE=>EE.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(EE),await this._muxer.finalize(),this._rootWriterPromise){const EE=await this._rootWriterPromise;EE.finalized||(await EE.flush(),await EE.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(mE){throw this.state="canceled",mE}finally{await Promise.all([...this._unfinalizedTargets].map((EE=>EE._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),EE()}})()}}class sp{constructor(EE,mE,XE,uE,OE){this.frameDurationS=XE,this.onFragment=OE,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=mE,this.lastTimestampUs=mE;const pE=EE=>{this.boxes.push(EE)};this.output=new ip({format:new Jp({fastStart:"fragmented",minimumFragmentDuration:uE,onFtyp:pE,onMoov:pE,onMoof:pE,onMdat:EE=>{pE(EE),this.fragmentDone()}}),target:new GO}),this.source=new Mp(EE),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(EE,mE){const XE=new Uint8Array(EE.byteLength);EE.copyTo(XE),this.addData(XE,EE.type,EE.timestamp,mE)}addData(EE,mE,XE,uE){const OE=new pp(EE,mE,(XE-this.firstTimestampUs)/1e6,this.frameDurationS),pE=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,XE),this.pending=this.pending.then((()=>(this.addingTimestampUs=XE,this.source.add(OE,pE?{decoderConfig:uE}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var EE;const mE=Rp(this.boxes);this.boxes=[],this.onFragment({bytes:mE,endUs:null!==(EE=this.addingTimestampUs)&&void 0!==EE?EE:this.lastTimestampUs+1e6*this.frameDurationS})}}function Rp(EE){const mE=new Uint8Array(EE.reduce(((EE,mE)=>EE+mE.byteLength),0));let XE=0;for(const uE of EE)mE.set(uE,XE),XE+=uE.byteLength;return mE}class Bp{constructor(EE,mE,XE,uE){this.plan=EE,this.emit=XE,this.onSlotsLow=uE,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=mE}get partCount(){return this.nextIndex}addFragment(EE){let{bytes:mE,endUs:XE}=EE;this.pendingBytes>0&&this.pendingBytes+mE.byteLength>this.plan.maxBytes&&this.emitPending();let uE=0;for(;mE.byteLength-uE>this.plan.maxBytes-this.pendingBytes;){const EE=this.plan.maxBytes-this.pendingBytes;this.hold(mE.subarray(uE,uE+EE)),uE+=EE,this.emitPending()}this.hold(mE.subarray(uE)),this.completeUntilUs=XE,XE-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(EE){this.pending.push(EE),this.pendingBytes+=EE.byteLength}emitPending(){var EE;const mE=Rp(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(EE=this.completeUntilUs)&&void 0!==EE?EE:this.partStartUs,this.emit({index:this.nextIndex++,bytes:mE,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class fp{constructor(EE,mE,XE,uE){let OE=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,lE=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=EE,this.partPlan=mE,this.post=XE,this.onSegmentEncoded=uE,this.journal=OE,this.onMuxFailed=lE,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new pE,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(EE){this.clock.noteArrival(EE)}recordingMs(EE){return this.clock.recordingMs(EE)}requestCut(){this.cutRequested=!0}needsKeyFrame(EE){const mE=null===this.segment?0:(EE-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||mE>=this.segmentDurationMs))&&(this.pendingCutUs=EE);const XE=this.keyFrameMissed||this.pendingCutUs===EE;return this.cutRequested=!1,this.keyFrameMissed=!1,XE}onChunk(EE,mE,XE){if(null!==mE&&void 0!==mE&&mE.decoderConfig&&(this.decoderConfig=mE.decoderConfig),null!==this.pendingCutUs&&EE.timestamp>=this.pendingCutUs){if("key"!==EE.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(EE.timestamp,XE),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const uE=this.segment;if(null===uE.journalHeader)return uE.mp4.add(EE,this.decoderConfig),EE.byteLength;const OE=new Uint8Array(EE.byteLength);return EE.copyTo(OE),uE.mp4.addData(OE,EE.type,EE.timestamp,this.decoderConfig),uE.chunkTimestampsUs.push(EE.timestamp),uE.unjournaled.push({recordingId:uE.journalHeader.recordingId,segmentId:uE.journalId,index:uE.chunkCount++,timestampUs:EE.timestamp,key:"key"===EE.type,data:OE}),performance.now()-uE.lastJournalMs>=250&&this.journalChunks(uE),EE.byteLength}openSegment(EE,mE){const XE=this.nextJournalId++,uE=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:XE,containerCodec:mE.containerCodec,codec:mE.codec,width:mE.width,height:mE.height,fps:mE.fps,decoderConfig:this.decoderConfig,firstTimestampUs:EE,epochOffsetMs:this.clock.epochOffsetMs}:null,OE=[],pE=new Bp(this.partPlan,EE,(pE=>{this.postPart(XE,mE,EE,pE,null===uE?null:OE)}),(()=>{var EE;(null===(EE=this.segment)||void 0===EE?void 0:EE.journalId)===XE&&this.requestCut()})),lE=this.partPlan.keyframeIntervalMs/1e3*.9,UE=new sp(mE.containerCodec,EE,1/mE.fps,lE,(EE=>{pE.addFragment(EE)}));return this.post({type:"videoSegmentOpened",journalId:XE}),{mp4:UE,parts:pE,format:mE,journalId:XE,journalHeader:uE,unjournaled:[],chunkTimestampsUs:OE,chunkCount:0,lastJournalMs:performance.now()}}postPart(EE,mE,XE,uE,OE){const{width:pE,height:lE,codec:UE,fps:DE}=mE,{startMs:qE}=function(EE,mE,XE,uE){const OE=EE/1e3+XE;return{startMs:OE,endMs:OE+mE/1e3+1e3/uE}}(XE,0,this.clock.epochOffsetMs,DE),{completeUntilUs:CE}=uE,IE=null===CE?qE:this.recordingMs(CE),cE=uE.bytes.buffer,LE=null===OE||null===CE?null:function(EE,mE){let XE=0,uE=EE.length;for(;XE<uE;){const OE=XE+uE>>1;EE[OE]<mE?XE=OE+1:uE=OE}return XE}(OE,CE);this.post({type:"videoPart",journalId:EE,index:uE.index,bytes:cE,meta:{startMs:qE,endMs:IE,width:pE,height:lE,codec:UE},completeUntilUs:CE,completeUntilIndex:LE},[cE])}journalChunks(EE){const mE=EE.journalHeader;null!==this.journal&&null!==mE&&0!==EE.unjournaled.length&&(mE.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...mE},EE.unjournaled),EE.unjournaled=[],EE.lastJournalMs=performance.now())}closeSegment(EE){const mE=this.segment;this.segment=null,this.pendingCutUs=null,null!==mE&&(EE&&this.onSegmentEncoded(),this.journalChunks(mE),this.finishing=this.finishing.then((async()=>{let EE=null;try{await mE.mp4.finish()}catch(XE){EE=XE}mE.parts.finish(),this.post({type:"videoSegmentClosed",journalId:mE.journalId,parts:mE.parts.partCount}),null!==EE&&(console.error("Failed to finish a session replay video segment.",EE),this.onMuxFailed(EE instanceof Error?EE.message:String(EE)))})).catch((EE=>{console.error("Failed to close a session replay video segment.",EE)})))}whenFinished(){return this.finishing}}function Kp(EE,mE){return null!==EE&&mE>=EE}class gp{constructor(EE,mE,XE,uE,OE){let pE=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=EE,this.cssSize=XE,this.post=uE,this.encoderPreference=OE,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new WE,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new zE(function(EE){const mE=hE.map((mE=>jE(EE,mE)));let XE=mE.length-1;for(;XE>0&&mE[XE].maxFps===mE[XE-1].maxFps&&mE[XE].maxMacroblocks===mE[XE-1].maxMacroblocks;)XE--;return XE}(EE)),this.limiter=new RE(EE.maxFps),this.captureFps=EE.maxFps,this.segmenter=new fp(EE.segmentDurationMs,mE,uE,(()=>{this.encoderFailures=0}),pE,(EE=>{this.stopVideo(`Muxer failed: ${EE}`)})),this.still=new LE(uE),this.stats=this.emptyStats()}handleFrame(EE,mE,XE){const uE=performance.now();try{this.stats.deliveredFrames++;const OE=EE.timestamp/1e3;if(this.segmenter.noteFrameArrival(OE),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(OE))return void this.stats.droppedForFpsCap++;if(this.still.offer(EE,this.segmenter.recordingMs(EE.timestamp)),null===XE)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(mE),this.noteCaptureFps(XE,uE),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Kp(this.rebuildDueMs,uE)||Kp(this.fpsRebuildDueMs,uE)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Kp(this.rebuildDueMs,uE)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Kp(this.fpsRebuildDueMs,uE)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,EE)}finally{EE.close();const mE=performance.now()-uE;this.stats.workerBusyMs+=mE,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,mE),this.maybePostStats(uE)}}resize(EE){0!==EE.width&&0!==EE.height&&(this.cssSize=EE,this.scheduleRebuildIfSizeChanged())}updateHealth(EE,mE){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const XE=this.quality.getLevelIndex(),uE=this.levelLimits().maxMacroblocks,OE=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:EE,pingMs:mE});if(this.backpressureDropsSinceHealth=0,OE){const{maxFps:EE,maxMacroblocks:mE}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:EE,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(EE),this.quality.getLevelIndex()<XE?this.rebuildDueMs=performance.now()+2e3:(null===this.active||mE!==uE||EE<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(EE){return this.hidden=EE,EE?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(EE){this.suspended=!0;const mE=this.operations.then(EE).catch((EE=>{console.error("Session replay encoder operation failed.",EE)})).finally((()=>{this.operations===mE&&(this.suspended=!1)}));return this.operations=mE,mE}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var EE;null===(EE=this.active)||void 0===EE||EE.encoder.close(),this.active=null}async drainAndCloseSegment(){const EE=this.active;null===EE||await async function(EE,mE){let XE;const uE=new Promise((EE=>{XE=setTimeout((()=>{EE(!1)}),mE)}));try{return await Promise.race([EE.then((()=>!0)),uE])}finally{clearTimeout(XE)}}(EE.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(EE,"flush timed out")}encode(EE,mE){const XE=this.segmenter.needsKeyFrame(mE.timestamp)||mE.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;XE&&(this.lastKeyframeUs=mE.timestamp);const uE=this.scaleToEncoder(EE,mE);try{EE.encoder.encode(uE,{keyFrame:XE})}catch(OE){return void(OE instanceof DOMException&&("InvalidStateError"===OE.name||"EncodingError"===OE.name)?this.failEncoder(EE,OE.message):++this.refusedFrames>=30?this.failEncoder(EE,`refused 30 frames in a row: ${String(OE)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",OE))}finally{uE!==mE&&uE.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(EE,mE){let XE=mE;if(!this.scalerFailed)try{XE=this.scaler.scale(mE,EE.size)}catch(uE){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",uE)}return XE.displayWidth===EE.size.width&&XE.displayHeight===EE.size.height||(EE.sentMismatchedFrame=!0),XE}onEncoderOutput(EE,mE,XE){const uE=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(EE,mE,{containerCodec:XE.candidate.containerCodec,codec:XE.candidate.config.codec,width:XE.size.width,height:XE.size.height,fps:XE.fps}),this.stats.workerBusyMs+=performance.now()-uE}noteBackingSize(EE){null!==this.backingSize&&QE(this.backingSize,EE)||(this.backingSize=EE,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(EE,mE){this.captureFps=EE,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=mE+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(EE){return!QE(EE.size,this.targetSize())||EE.maxMacroblocks!==this.levelLimits().maxMacroblocks||EE.fps!==this.encodeFps()}targetSize(){var EE;return function(EE,mE,XE){const uE=mE.width*mE.height<EE.width*EE.height?mE:EE;let OE=SE(Math.max(uE.width,64)),pE=SE(Math.max(uE.height,64));if(iE({width:OE,height:pE})>XE){const EE=OE,mE=pE;for(OE=SE(OE*Math.sqrt(16*XE*16/(OE*pE))),pE=SE(OE*mE/EE);iE({width:OE,height:pE})>XE;)OE-=2,pE=SE(OE*mE/EE)}return{width:OE,height:pE}}(this.cssSize,null!==(EE=this.backingSize)&&void 0!==EE?EE:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||QE(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const EE=performance.now(),mE=this.encodeFps(),XE=this.targetSize(),{maxMacroblocks:uE}=this.levelLimits(),OE=uE/this.config.maxMacroblocks,pE=function(EE){const mE={width:EE.width,height:EE.height,bitrate:EE.bitrate,framerate:EE.maxFps},XE=[],uE=[EE.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],OE=EE.preferQualityLatency?gE:KE;for(const pE of uE)for(const EE of BE)for(const uE of fE)for(const lE of OE)XE.push({config:{...mE,codec:EE,hardwareAcceleration:pE,bitrateMode:uE,latencyMode:lE,avc:{format:"avc"}},containerCodec:"avc"});return XE.push({config:{...mE,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),XE}({...XE,bitrate:Math.round(sE(this.config,XE,OE)*mE/this.config.maxFps),maxFps:mE,...this.encoderPreference});let lE=null,UE=0;for(let IE=this.firstViableCandidate;IE<pE.length&&null===lE;IE++){const EE=await VideoEncoder.isConfigSupported(pE[IE].config).catch((EE=>(console.warn("VideoEncoder.isConfigSupported threw.",pE[IE].config,EE),null)));null!==EE&&void 0!==EE&&EE.supported&&(lE=pE[IE],UE=IE,this.firstViableCandidate=IE)}if(null===lE)return void this.markUnavailable(`No supported encoder config at ${XE.width}x${XE.height}`);const DE=new VideoEncoder({output:(EE,mE)=>{this.onEncoderOutput(EE,mE,qE)},error:EE=>{this.failEncoder(qE,EE.message)}}),qE={encoder:DE,candidates:pE,candidateIndex:UE,candidate:lE,size:XE,fps:mE,maxMacroblocks:uE,sentMismatchedFrame:!1};this.active=qE,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Kp(this.rebuildDueMs,EE)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{DE.configure(lE.config)}catch(CE){return void this.failEncoder(qE,CE instanceof Error?CE.message:String(CE))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return jE(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(EE,mE){console.error("Session replay encoder failed.",EE.candidate.config,mE),this.active===EE&&(this.active=null,"closed"!==EE.encoder.state&&EE.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(EE,mE,XE){var uE;let OE=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const pE=null===(uE=EE[mE])||void 0===uE?void 0:uE.config.hardwareAcceleration;if(!("prefer-hardware"===pE&&XE||"no-preference"!==pE&&OE))return mE+1;for(let lE=mE+1;lE<EE.length;lE++)if(EE[lE].config.hardwareAcceleration!==pE)return lE;return EE.length}(EE.candidates,EE.candidateIndex,EE.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${mE}`))}stopVideo(EE){if(this.unavailable)return;const mE=this.active;this.active=null,null!==mE&&"closed"!==mE.encoder.state&&mE.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(EE)}markUnavailable(EE){console.warn(`Session replay video stopped: ${EE}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:EE})}))}maybePostStats(EE){var mE,XE,uE,OE;const pE=EE-this.statsWindowStartMs;if(pE<5e3)return;const lE=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:pE,qualityLevel:this.quality.getLevelIndex(),codec:null!==(mE=null===lE||void 0===lE?void 0:lE.candidate.config.codec)&&void 0!==mE?mE:null,hardwareAcceleration:null!==(XE=null===lE||void 0===lE?void 0:lE.candidate.config.hardwareAcceleration)&&void 0!==XE?XE:null,encodeWidth:null!==(uE=null===lE||void 0===lE?void 0:lE.size.width)&&void 0!==uE?uE:0,encodeHeight:null!==(OE=null===lE||void 0===lE?void 0:lE.size.height)&&void 0!==OE?OE:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=EE}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Wp=null,xp=null,Np=0;function Fp(EE){let mE=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(EE,{transfer:mE})}self.onmessage=EE=>{const mE=EE.data;if("stillsInit"!==mE.type)if(null===xp)switch(mE.type){case"init":Wp=new gp(mE.videoConfig,mE.partPlan,mE.cssSize,Fp,mE.encoderPreference,mE.journalRecordingId&&bE.supported?{recordingId:mE.journalRecordingId,journal:new bE}:null);break;case"frame":if(null===Wp){console.warn("Session replay video worker got a frame before its pipeline started"),mE.image.close();break}!function(EE,mE,XE,uE,OE){if(mE instanceof VideoFrame)return void EE.handleFrame(mE,uE,OE);let pE;try{pE=new VideoFrame(mE,{timestamp:XE})}catch(lE){return 0===Np++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",lE),void(30===Np&&EE.stopVideo(`Bitmap frames keep failing: ${lE instanceof Error?lE.message:String(lE)}`))}finally{mE.close()}Np=0,EE.handleFrame(pE,uE,OE)}(Wp,mE.image,mE.timestampUs,mE.ip,mE.captureFps);break;case"resize":Wp.resize(mE.cssSize);break;case"health":Wp.updateHealth(mE.gameFps,mE.pingMs);break;case"hidden":Wp.setHidden(mE.hidden);break;case"flush":Wp.flushSegment();break;case"cut":Wp.cutAtNextFrame();break;case"gameJoined":Wp.gameJoined()}else!function(EE,mE){switch(mE.type){case"frame":mE.image instanceof ImageBitmap?EE.handleFrame(mE.image,mE.timestampUs,mE.captureFps):mE.image.close();break;case"hidden":EE.setHidden(mE.hidden);break;case"flush":case"cut":case"gameJoined":EE.flush()}}(xp,mE);else xp=new eE(mE.plan,Fp)}})();', "Worker", void 0, XE.p + "sessionReplayVideo.worker.9ea60e77.worker.js")
    }

    function Cm(EE) {
      return Math.max(2, 2 * Math.floor(EE / 2))
    }

    function Im(EE) {
      return Math.ceil(EE.width / 16) * Math.ceil(EE.height / 16)
    }
    class cm {
      constructor(EE) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / EE
      }
      setMaxFps(EE) {
        const mE = 1e3 / EE;
        this.nextDueMs += mE - this.intervalMs, this.intervalMs = mE
      }
      shouldKeep(EE) {
        return !(EE < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = EE - this.nextDueMs > this.intervalMs ? EE + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Lm {
      constructor(EE, mE, XE) {
        this.budgetMsPerSecond = EE, this.minFps = mE, this.smoothedCostMs = XE
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(EE) {
        const mE = this.paused ? .5 : .05;
        this.smoothedCostMs += (EE - this.smoothedCostMs) * mE
      }
      maxFps(EE) {
        return this.paused ? .1 : Math.min(EE, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class Mm {
      static isSupported() {
        const EE = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== EE && "requestFrame" in EE.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(EE, mE, XE) {
        this.onFrame = mE, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = EE.captureStream(0);
        const uE = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in uE ? uE : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(XE), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const EE of this.stream.getTracks()) EE.stop();
        this.video.srcObject = null
      }
    }
    class em {
      constructor(EE, mE, XE, uE, OE) {
        this.worker = EE, this.grab = uE, this.events = OE, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = XE.msPerSecond, this.frameCostFloorMs = XE.frameCostFloorMs, this.budget = new Lm(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = mE, this.captureFps = this.budgetedFps(), this.frameLimiter = new cm(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(EE) {
        if (this.stop(), this.render = EE, "stream" === this.grab.path) {
          const mE = new Mm(EE.canvas, (EE => {
            this.onStreamFrame(EE)
          }), (EE => {
            this.stream === mE && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${EE instanceof Error?EE.message:String(EE)}`))
          }));
          this.stream = mE
        }
      }
      stop() {
        var EE;
        this.render = null, this.pendingGrab = null, null === (EE = this.stream) || void 0 === EE || EE.close(), this.stream = null
      }
      setMaxFps(EE) {
        this.wantedFps = EE, this.applyFps()
      }
      onAfterRender() {
        const EE = performance.timeOrigin + performance.now(),
          mE = this.render;
        if (null === mE) return;
        const XE = performance.now();
        if (null !== this.pendingGrab) {
          if (XE - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(EE)) return;
        const uE = {
          startMs: XE,
          timestampUs: Math.round(1e3 * EE),
          ip: {
            width: mE.canvas.width,
            height: mE.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, uE) : "bitmap" === this.grab.path ? this.grabBitmap(mE.canvas, uE) : this.grabVideoFrame(mE.canvas, uE)
      }
      requestStreamFrame(EE, mE) {
        this.pendingGrab = mE;
        try {
          EE.request()
        } catch (XE) {
          return this.pendingGrab = null, void this.grabFailed(XE)
        }
        mE.syncMs = performance.now() - mE.startMs
      }
      grabVideoFrame(EE, mE) {
        let XE;
        try {
          XE = new VideoFrame(EE, {
            timestamp: mE.timestampUs
          })
        } catch (uE) {
          return void this.grabFailed(uE)
        }
        this.deliver(XE, mE), this.recordCost(Math.max(2 * (performance.now() - mE.startMs), this.frameCostFloorMs))
      }
      grabBitmap(EE, mE) {
        const XE = this.grab.cssSize(),
          uE = function(EE, mE, XE) {
            const uE = mE.width * mE.height < EE.width * EE.height ? mE : EE;
            let OE = Cm(Math.max(uE.width, 64)),
              pE = Cm(Math.max(uE.height, 64));
            if (Im({
                width: OE,
                height: pE
              }) > XE) {
              const EE = OE,
                mE = pE;
              for (OE = Cm(OE * Math.sqrt(16 * XE * 16 / (OE * pE))), pE = Cm(OE * mE / EE); Im({
                  width: OE,
                  height: pE
                }) > XE;) OE -= 2, pE = Cm(OE * mE / EE)
            }
            return {
              width: OE,
              height: pE
            }
          }(0 === XE.width ? mE.ip : XE, mE.ip, this.grab.maxMacroblocks);
        this.pendingGrab = mE, createImageBitmap(EE, {
          resizeWidth: uE.width,
          resizeHeight: uE.height,
          resizeQuality: "low"
        }).then((EE => {
          this.pendingGrab === mE ? (this.pendingGrab = null, this.deliverMeasured(EE, mE)) : EE.close()
        }), (EE => {
          this.pendingGrab === mE && (this.pendingGrab = null, this.grabFailed(EE))
        })), mE.syncMs = performance.now() - mE.startMs
      }
      onStreamFrame(EE) {
        const mE = this.pendingGrab;
        if (null === mE) return;
        this.pendingGrab = null;
        const XE = performance.now();
        let uE;
        try {
          uE = new VideoFrame(EE, {
            timestamp: mE.timestampUs
          })
        } catch (OE) {
          return void this.grabFailed(OE)
        }
        mE.syncMs += performance.now() - XE, this.deliverMeasured(uE, mE)
      }
      deliverMeasured(EE, mE) {
        const XE = performance.now();
        this.deliver(EE, mE), this.recordCost(Math.max(mE.syncMs + performance.now() - XE, this.frameCostFloorMs))
      }
      deliver(EE, mE) {
        const XE = {
          type: "frame",
          image: EE,
          timestampUs: mE.timestampUs,
          ip: mE.ip,
          captureFps: mE.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(XE, [EE])
        } catch (uE) {
          return EE.close(), void this.grabFailed(uE)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(EE) {
        this.budget.record(EE), this.applyFps()
      }
      grabFailed(EE) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", EE);
        !(EE instanceof DOMException && "InvalidStateError" === EE.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${EE instanceof Error?EE.message:String(EE)}`))
      }
      applyFps() {
        const EE = this.budgetedFps();
        if (EE === this.captureFps) return;
        this.captureFps = EE, this.frameLimiter.setMaxFps(EE);
        const mE = this.budgetMsPerSecond > 0 && this.budget.paused;
        mE !== this.paused && (this.paused = mE, this.events.pausedChanged(mE, this.budget.averageCostMs), mE && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Am = XE(1661);
    class Pm {
      constructor(EE) {
        this.events = EE, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var EE;
        const mE = (0, Am.fb)().gameRender();
        if (null === mE || mE.canvas === this.canvas) return mE;
        const XE = null !== this.canvas;
        return this.canvas = mE.canvas, this.observe(mE.canvas, null !== (EE = mE.contextEvents) && void 0 !== EE ? EE : mE.canvas), XE ? this.events.onCanvasSwapped(mE) : this.events.onFirstCanvas(mE), mE
      }
      stop() {
        var EE, mE;
        null === (EE = this.resizeObserver) || void 0 === EE || EE.disconnect(), null === (mE = this.listeners) || void 0 === mE || mE.abort()
      }
      observe(EE, mE) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: XE
        } = this.listeners;
        mE.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: XE
        }), mE.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: XE
        });
        const uE = EE.getBoundingClientRect();
        this.size = {
          width: Math.round(uE.width),
          height: Math.round(uE.height)
        }, this.resizeObserver = new ResizeObserver((EE => {
          const mE = EE[EE.length - 1].contentRect,
            XE = {
              width: Math.round(mE.width),
              height: Math.round(mE.height)
            };
          0 !== XE.width && 0 !== XE.height && (this.size = XE, this.events.onResized(XE))
        })), this.resizeObserver.observe(EE)
      }
    }
    const om = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      Jm = 12e4;
    class Tm extends Error {
      constructor(EE, mE) {
        super(mE), this.reason = EE
      }
    }
    class ym {
      constructor(EE, mE, XE, uE, OE) {
        this.access = EE, this.uploadToken = mE, this.transport = XE, this.callbacks = uE, this.options = OE, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(EE) {
        return this.segments.has(EE)
      }
      open(EE, mE) {
        this.segments.set(EE, {
          journalId: EE,
          sequence: mE,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(EE, mE) {
        const XE = this.segments.get(EE);
        if (void 0 !== XE) {
          XE.parts.push(mE), XE.bytes += mE.bytes.byteLength, !XE.cut && null === XE.totalParts && XE.bytes > this.options.maxHeldBytes / 2 && (XE.cut = !0, this.callbacks.cut());
          for (const EE of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(EE, "byteCap"), this.downUntilMs = this.options.nowMs() + Jm
          }
          this.pump()
        }
      }
      close(EE, mE) {
        const XE = this.segments.get(EE);
        void 0 !== XE && (XE.totalParts = mE, this.pump())
      }
      forget(EE) {
        this.segments.delete(EE)
      }
      releaseAll() {
        for (const EE of this.segments.values()) EE.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: EE.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let EE = 0;
        for (const mE of this.segments.values()) EE += mE.bytes;
        return EE
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let mE = this.nextWork(); null !== mE; mE = this.nextWork()) try {
            await this.advance(mE)
          } catch (EE) {
            const XE = EE instanceof Tm ? EE.reason : "unreachable",
              uE = "unreachable" === XE || "refused" === XE;
            console.warn(`Session replay part joiner failed on video segment ${mE.sequence}; uploading ${uE?"every held segment":"it"} straight to storage.`, EE), "unreachable" === XE && (this.downUntilMs = this.options.nowMs() + Jm);
            for (const OE of uE ? [...this.segments.values()] : [mE]) this.handBack(OE, XE)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const EE of this.segments.values())
          if (EE.sentParts < EE.parts.length || EE.totalParts === EE.parts.length) return EE;
        return null
      }
      async advance(EE) {
        if (EE.sentParts < EE.parts.length) return this.expectHeld(await this.sendPart(EE, EE.parts[EE.sentParts])), void EE.sentParts++;
        for (let mE = 0; this.owns(EE.journalId); mE++) {
          const XE = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: EE.sequence,
            parts: EE.parts.length
          })));
          if (!this.owns(EE.journalId)) return;
          if ("stored" === XE.outcome && XE.stored.parts === EE.parts.length) return this.segments.delete(EE.journalId), void this.callbacks.stored(EE.journalId, EE.sequence, XE.stored);
          if ("missing" !== XE.outcome || mE >= 2) throw this.failure(XE);
          for (const mE of XE.parts) {
            if (!this.owns(EE.journalId)) return;
            const XE = EE.parts[mE];
            if (void 0 === XE) throw new Tm("missing", `the joiner asked for part ${mE} of ${EE.parts.length}`);
            this.expectHeld(await this.sendPart(EE, XE))
          }
        }
      }
      sendPart(EE, mE) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: EE.sequence,
          index: mE.index,
          meta: {
            ...mE.meta,
            startMs: Math.round(mE.meta.startMs),
            endMs: Math.round(mE.meta.endMs)
          },
          completeUntilUs: mE.completeUntilUs
        }, mE.bytes)))
      }
      expectHeld(EE) {
        if ("buffered" !== EE.outcome) throw this.failure(EE)
      }
      failure(EE) {
        if ("refused" === EE.outcome) return this.refused = !0, new Tm("refused", `refused: ${EE.reason}`);
        const mE = "stored" === EE.outcome ? "shortStored" : "missing" === EE.outcome ? "missing" : "closed";
        return new Tm(mE, `answered ${EE.outcome}`)
      }
      async request(EE) {
        for (let XE = 1;; XE++) {
          try {
            return await EE()
          } catch (mE) {
            if (XE >= 3) throw mE
          }
          await this.options.wait(1e3 * 2 ** (XE - 1))
        }
      }
      handBack(EE, mE) {
        this.segments.delete(EE.journalId) && (this.stats.handBacks[mE]++, this.callbacks.handBack(EE.journalId, EE.sequence, EE.parts, EE.totalParts))
      }
    }
    const bm = RE.d;
    class Hm {
      constructor(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = EE, this.uploadToken = mE, this.nextTelemetrySequence = XE, this.queuedDomAfter = uE, this.nowMs = OE, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(EE, mE, XE, uE, OE) {
        const pE = this.segment(EE, mE, XE, uE);
        if (void 0 === OE) return void this.request(pE, 0);
        const lE = OE.then((() => {
          this.stopped || this.segments.get(jm(EE, mE)) !== pE || pE.requested || this.request(pE, 0), this.videoDue === lE && (this.videoDue = null)
        }));
        this.videoDue = lE
      }
      async takeDom(EE) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, EE);
        const mE = this.dom;
        if ((null === mE || void 0 === mE ? void 0 : mE.sequence) !== EE) return;
        this.dom = null;
        const XE = await mE.upload;
        return void 0 !== XE && hm(XE, this.nowMs()) ? XE.upload : void 0
      }
      async get(EE, mE, XE, uE, OE) {
        const pE = this.segment(EE, mE, XE, OE),
          lE = pE.requests.find((EE => uE >= EE.first && uE < EE.end));
        if (void 0 === this.valid(pE, uE) && void 0 !== lE) {
          const EE = await lE.answer.catch((() => null));
          if (null !== EE && "rejected" in EE) return EE
        }
        let UE = this.valid(pE, uE);
        if (void 0 === UE) {
          const EE = await this.request(pE, uE).answer;
          if ("rejected" in EE) return EE;
          UE = EE[0]
        }
        return UE
      }
      takeTelemetry(EE) {
        const mE = this.telemetry;
        if ((null === mE || void 0 === mE ? void 0 : mE.sequence) === EE) return this.telemetry = null, hm(mE.held, this.nowMs()) ? mE.held.target : void 0
      }
      peek(EE, mE, XE) {
        const uE = this.segments.get(jm(EE, mE));
        return void 0 === uE ? void 0 : this.valid(uE, XE)
      }
      expire(EE, mE, XE) {
        const uE = this.segments.get(jm(EE, mE)),
          OE = null === uE || void 0 === uE ? void 0 : uE.held.get(XE);
        if (void 0 !== uE && void 0 !== OE)
          for (const [pE, lE] of uE.held) lE.expiresAtMs <= OE.expiresAtMs && uE.held.delete(pE)
      }
      stop() {
        this.stopped = !0
      }
      forget(EE, mE) {
        this.segments.delete(jm(EE, mE))
      }
      segment(EE, mE, XE, uE) {
        const OE = jm(EE, mE);
        let pE = this.segments.get(OE);
        return void 0 === pE && (pE = {
          kind: EE,
          sequence: mE,
          contentType: XE,
          slots: uE,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(OE, pE)), pE
      }
      valid(EE, mE) {
        const XE = EE.held.get(mE);
        return void 0 !== XE && hm(XE, this.nowMs()) ? XE.target : void 0
      }
      telemetryToAskFor() {
        const EE = this.nextTelemetrySequence(),
          mE = this.telemetry;
        return this.telemetryAsked === EE || null !== mE && mE.sequence === EE && hm(mE.held, this.nowMs()) ? null : EE
      }
      domToAskFor() {
        var EE;
        const mE = this.queuedDomAfter(this.domTaken);
        return null === mE || mE.sequence === (null === (EE = this.dom) || void 0 === EE ? void 0 : EE.sequence) ? null : mE
      }
      request(EE, mE) {
        const XE = mE < EE.slots.count ? EE.slots.count : mE + 1,
          uE = this.nowMs();
        EE.requested = !0;
        const OE = "video" === EE.kind ? this.telemetryToAskFor() : null;
        null !== OE && (this.telemetryAsked = OE);
        const pE = "video" === EE.kind ? this.domToAskFor() : null,
          lE = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: EE.kind,
            sequence: EE.sequence,
            contentType: EE.contentType,
            parts: {
              first: mE,
              count: XE - mE,
              maxBytes: EE.slots.maxBytes
            },
            ...null === OE ? {} : {
              nextTelemetry: {
                sequence: OE,
                maxBytes: bm
              }
            },
            ...null === pE ? {} : {
              dom: pE
            }
          });
        if (null !== pE) {
          const EE = lE.then((EE => {
            if ("rejected" in EE || void 0 === EE.domUpload) return;
            const {
              expiresInSecs: mE,
              ...XE
            } = EE.domUpload;
            return {
              upload: XE,
              expiresAtMs: uE + 1e3 * mE
            }
          }), (() => {
            var EE;
            (null === (EE = this.dom) || void 0 === EE ? void 0 : EE.sequence) === pE.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: pE.sequence,
            upload: EE
          }
        }
        const UE = lE.then((XE => {
            var pE, lE;
            if ("rejected" in XE) return XE;
            const UE = uE + 1e3 * XE.expiresInSecs;
            XE.targets.forEach(((XE, uE) => {
              EE.held.set(mE + uE, {
                target: XE,
                expiresAtMs: UE
              })
            }));
            return null !== OE && OE >= this.nextTelemetrySequence() && (null !== (pE = null === (lE = this.telemetry) || void 0 === lE ? void 0 : lE.sequence) && void 0 !== pE ? pE : -1) <= OE && void 0 !== XE.telemetryTarget && (this.telemetry = {
              sequence: OE,
              held: {
                target: XE.telemetryTarget,
                expiresAtMs: UE
              }
            }), XE.targets
          })),
          DE = {
            first: mE,
            end: XE,
            answer: UE
          };
        EE.requests.push(DE);
        const qE = () => {
          EE.requests.splice(EE.requests.indexOf(DE), 1), null !== OE && this.telemetryAsked === OE && (this.telemetryAsked = null)
        };
        return UE.then(qE, qE), DE
      }
    }

    function hm(EE, mE) {
      return EE.expiresAtMs - 6e4 > mE
    }

    function jm(EE, mE) {
      return `${EE}:${mE}`
    }
    const zm = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function Qm(EE) {
      return new Promise((mE => {
        const XE = () => {
            clearTimeout(uE), window.removeEventListener("online", XE), mE()
          },
          uE = setTimeout(XE, EE);
        window.addEventListener("online", XE)
      }))
    }
    const Sm = ["video", "dom"],
      im = "video",
      sm = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      Rm = "an earlier part of its segment was dropped",
      Bm = new Set([403, 408, 409, 429]),
      fm = new Set(["RequestTimeout", "IncompleteBody"]);
    class Km {
      constructor(EE, mE, XE, uE) {
        this.transport = EE, this.uploadToken = mE, this.options = XE, this.callbacks = uE, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new Hm(EE, mE, (() => {
          var EE;
          return null !== (EE = this.nextSequence.get("telemetry")) && void 0 !== EE ? EE : 0
        }), (EE => {
          const mE = this.queue.find((mE => "dom" === mE.kind && mE.sequence > EE));
          return void 0 === mE ? null : {
            sequence: mE.sequence,
            byteLength: mE.bytes.byteLength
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
        return this.queue.map((EE => {
          let {
            kind: mE,
            sequence: XE,
            meta: uE
          } = EE;
          return {
            kind: mE,
            sequence: XE,
            meta: uE
          }
        }))
      }
      openSegment(EE, mE, XE, uE) {
        const OE = this.takeSequence(EE);
        return this.prefetchTargets(EE, OE, mE, XE, uE), OE
      }
      prefetchTargets(EE, mE, XE, uE, OE) {
        this.stopped || this.targets.prefetch(EE, mE, XE, uE, OE)
      }
      peekTarget(EE, mE, XE) {
        return this.targets.peek(EE, mE, XE)
      }
      closeSegment(EE, mE) {
        this.targets.forget(EE, mE), EE === im && this.brokenSegments.delete(mE)
      }
      enqueue(EE) {
        var mE, XE, uE;
        const OE = null !== (mE = null !== (XE = null === (uE = EE.part) || void 0 === uE ? void 0 : uE.sequence) && void 0 !== XE ? XE : EE.sequence) && void 0 !== mE ? mE : null;
        if (this.stopped) return this.callbacks.onDropped(EE, "uploader stopped", OE), null;
        if (null !== OE && EE.kind === im && this.brokenSegments.has(OE)) return this.callbacks.onDropped(EE, Rm, OE), null;
        "still" === EE.kind && this.removeQueued(EE.kind);
        const pE = {
            ...EE,
            sequence: null !== OE && void 0 !== OE ? OE : this.takeSequence(EE.kind)
          },
          lE = this.queue.findIndex(((mE, XE) => (XE > 0 || !this.uploadInFlight) && sm[mE.kind] > sm[EE.kind]));
        return this.queue.splice(-1 === lE ? this.queue.length : lE, 0, pE), this.queuedBytes += EE.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(pE) ? pE.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const EE of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= EE.bytes.byteLength, this.callbacks.onDropped(EE, "uploader stopped", EE.sequence)
      }
      takeSequence(EE) {
        var mE;
        const XE = null !== (mE = this.nextSequence.get(EE)) && void 0 !== mE ? mE : 0;
        return this.nextSequence.set(EE, XE + 1), XE
      }
      removeQueued(EE) {
        for (let mE = this.queue.length - 1; mE >= (this.uploadInFlight ? 1 : 0); mE--)
          if (this.queue[mE].kind === EE) {
            const [EE] = this.queue.splice(mE, 1);
            this.queuedBytes -= EE.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const EE of Sm)
          for (const mE of [!1, !0])
            for (let XE = this.uploadInFlight ? 1 : 0; XE < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const uE = this.queue[XE];
              if (uE.kind !== EE || !0 === uE.dropLast && !mE) {
                XE++;
                continue
              }
              const [OE] = this.queue.splice(XE, 1);
              this.queuedBytes -= OE.bytes.byteLength, this.callbacks.onDropped(OE, "backlog over cap", OE.sequence), this.segmentBroken(OE)
            }
      }
      segmentBroken(EE) {
        if (void 0 !== EE.part && EE.kind === im) {
          this.brokenSegments.add(EE.sequence);
          for (let mE = this.queue.length - 1; mE >= (this.uploadInFlight ? 1 : 0); mE--) {
            const XE = this.queue[mE];
            XE.kind === im && void 0 !== XE.part && XE.sequence === EE.sequence && (this.queue.splice(mE, 1), this.queuedBytes -= XE.bytes.byteLength, this.callbacks.onDropped(XE, Rm, XE.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const EE = this.queue[0];
            this.uploadInFlight = !0;
            const mE = await this.upload(EE);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= EE.bytes.byteLength, "uploaded" !== mE.type ? (this.callbacks.onDropped(EE, mE.reason, EE.sequence), this.segmentBroken(EE), "refused" !== mE.type || this.stopped || "telemetry" !== EE.kind || (console.warn(`Session replay uploads refused (${mE.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(mE.reason))) : this.callbacks.onUploaded(EE, EE.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(EE) {
        let mE = null,
          XE = 0;
        for (let OE = 1;; OE++) {
          try {
            if (null === mE) {
              const XE = await this.requestTarget(EE);
              if ("rejected" in XE) {
                if (!XE.retryable) return {
                  type: "refused",
                  reason: XE.reason
                };
                throw new Error(`rejected for now: ${XE.reason}`)
              }
              mE = XE
            }
            try {
              "put" === mE.type ? await this.transport.put(mE.url, EE.bytes, EE.contentType, mE.ifNoneMatch) : await this.transport.post(mE.target, EE.bytes, EE.contentType)
            } catch (uE) {
              if (uE instanceof tE.b && null !== uE.status && uE.status < 500 && !Bm.has(uE.status) && (null === uE.storageCode || !fm.has(uE.storageCode))) return console.warn(`Session replay ${EE.kind} segment ${EE.sequence} refused by storage:`, uE), {
                type: "dropped",
                reason: uE.message
              };
              throw uE
            }
            return {
              type: "uploaded"
            }
          } catch (uE) {
            const OE = uE instanceof Error ? uE.message : String(uE),
              pE = void 0 === EE.part ? "" : ` part ${EE.part.index}`;
            if (console.warn(`Session replay ${EE.kind} segment ${EE.sequence}${pE} upload failed:`, uE), uE instanceof tE.b && (403 === uE.status && (mE = null, void 0 !== EE.part && this.targets.expire(EE.kind, EE.sequence, EE.part.index)), ++XE >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: OE
            }
          }
          const pE = Math.min(3e4, this.options.baseBackoffMs * 2 ** (OE - 1));
          if (await this.options.wait(pE * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(EE) {
        const {
          part: mE
        } = EE;
        if (void 0 !== mE) {
          const XE = await this.targets.get(EE.kind, EE.sequence, EE.contentType, mE.index, mE.slots);
          return "rejected" in XE ? XE : {
            type: "post",
            target: XE
          }
        }
        const XE = "dom" === EE.kind ? await this.targets.takeDom(EE.sequence) : void 0;
        if (void 0 !== XE) return {
          type: "put",
          url: XE.uploadUrl,
          ifNoneMatch: XE.ifNoneMatch
        };
        const uE = "telemetry" === EE.kind && EE.bytes.byteLength <= bm ? this.targets.takeTelemetry(EE.sequence) : void 0;
        if (void 0 !== uE) return {
          type: "post",
          target: uE
        };
        const OE = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: EE.kind,
          sequence: EE.sequence,
          contentType: EE.contentType,
          byteLength: EE.bytes.byteLength
        });
        return "rejected" in OE ? OE : {
          type: "put",
          url: OE.uploadUrl,
          ifNoneMatch: OE.ifNoneMatch
        }
      }
    }

    function gm(EE) {
      return 8 + EE
    }
    class Wm {
      constructor(EE, mE, XE, uE, OE) {
        let pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = EE, this.slots = mE, this.manifest = XE, this.journal = uE, this.cut = OE, this.joiner = pE, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(EE, mE) {
        switch (EE.type) {
          case "videoSegmentOpened": {
            var XE, uE;
            if (null !== (XE = this.joiner) && void 0 !== XE && XE.accepting) {
              var OE;
              const mE = this.uploader.takeSequence("video");
              this.joiner.open(EE.journalId, mE), this.openJournalId = EE.journalId, null === (OE = this.journal) || void 0 === OE || OE.videoQueued(EE.journalId, mE);
              break
            }
            const pE = this.uploader.openSegment("video", "video/mp4", this.slots, mE);
            this.segments.set(EE.journalId, {
              sequence: pE,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = EE.journalId, null === (uE = this.journal) || void 0 === uE || uE.videoQueued(EE.journalId, pE);
            break
          }
          case "videoPart": {
            var pE;
            if (null !== (pE = this.joiner) && void 0 !== pE && pE.owns(EE.journalId)) {
              const {
                index: mE,
                bytes: XE,
                meta: uE,
                completeUntilUs: OE,
                completeUntilIndex: pE
              } = EE;
              this.joiner.addPart(EE.journalId, {
                index: mE,
                bytes: XE,
                meta: uE,
                completeUntilUs: OE,
                completeUntilIndex: pE
              });
              break
            }
            const mE = this.segments.get(EE.journalId);
            void 0 !== mE && this.enqueuePart(EE.journalId, mE.sequence, EE);
            break
          }
          case "videoSegmentClosed": {
            var lE;
            if (null !== (lE = this.joiner) && void 0 !== lE && lE.owns(EE.journalId)) {
              var UE;
              if (this.openJournalId === EE.journalId && (this.openJournalId = null), EE.parts > 0) this.joiner.close(EE.journalId, EE.parts);
              else this.joiner.forget(EE.journalId), null === (UE = this.journal) || void 0 === UE || UE.videoSettled(EE.journalId);
              break
            }
            const mE = this.segments.get(EE.journalId);
            if (void 0 === mE) break;
            mE.totalParts = EE.parts, this.openJournalId === EE.journalId && (this.openJournalId = null), this.maybeDone(EE.journalId, mE);
            break
          }
        }
      }
      joinedStored(EE, mE, XE) {
        this.manifest.setVideoSegment(mE, XE.meta, null), this.storedWhole.set(mE, EE)
      }
      joinedHandedBack(EE, mE, XE, uE) {
        const OE = {
          sequence: mE,
          settledParts: 0,
          totalParts: uE,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(EE, OE), this.uploader.prefetchTargets("video", mE, "video/mp4", this.slots);
        for (const pE of XE) this.enqueuePart(EE, mE, pE)
      }
      enqueuePart(EE, mE, XE) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: XE.bytes,
          meta: {
            type: "video",
            meta: XE.meta,
            journalId: EE,
            index: XE.index,
            completeUntilUs: XE.completeUntilUs,
            completeUntilIndex: XE.completeUntilIndex
          },
          part: {
            sequence: mE,
            index: XE.index,
            slots: this.slots
          }
        })
      }
      landed(EE, mE) {
        if (null !== EE.completeUntilUs && EE.meta.endMs > EE.meta.startMs) {
          var XE, uE;
          const OE = this.segments.get(EE.journalId);
          void 0 !== OE && (OE.landedParts = EE.index + 1), this.manifest.setVideoSegment(mE, EE.meta, EE.index + 1), null === (XE = this.journal) || void 0 === XE || XE.videoPartLanded(EE.journalId, {
            partsLanded: EE.index + 1,
            completeUntilUs: EE.completeUntilUs,
            meta: EE.meta
          }, null !== (uE = EE.completeUntilIndex) && void 0 !== uE ? uE : 0)
        }
        this.settled(EE)
      }
      dropped(EE) {
        this.settled(EE), EE.journalId === this.openJournalId && EE.journalId !== this.cutJournalId && (this.cutJournalId = EE.journalId, this.cut())
      }
      listed(EE, mE) {
        if (null !== mE)
          for (const [uE, OE] of this.segments) OE.sequence === EE && (OE.listedParts = Math.max(OE.listedParts, mE), this.maybeDone(uE, OE));
        else {
          const mE = this.storedWhole.get(EE);
          var XE;
          void 0 !== mE && (this.storedWhole.delete(EE), null === (XE = this.journal) || void 0 === XE || XE.videoSettled(mE))
        }
      }
      settled(EE) {
        const mE = this.segments.get(EE.journalId);
        void 0 !== mE && (mE.settledParts++, this.maybeDone(EE.journalId, mE))
      }
      maybeDone(EE, mE) {
        if (null === mE.totalParts || mE.settledParts < mE.totalParts) return;
        const XE = mE.listedParts >= mE.landedParts;
        var uE, OE;
        mE.uploaded || (mE.uploaded = !0, this.uploader.closeSegment("video", mE.sequence), XE || null === (uE = this.journal) || void 0 === uE || uE.videoUploaded(EE));
        XE && (this.segments.delete(EE), null === (OE = this.journal) || void 0 === OE || OE.videoSettled(EE))
      }
    }
    var xm = XE(6082),
      Nm = XE(7304),
      Fm = XE(7287);
    const wm = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Gm = 64, nm = zE.l, 9 + Gm * gm(nm))
    };
    var Gm, nm;
    const Vm = {
        msPerSecond: pE.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: pE.desktop.captureFrameCostFloorMs
      },
      Ym = {
        count: 1,
        maxBytes: wm.maxBytes
      };
    class km {
      constructor(EE, mE) {
        this.deps = EE, this.videoStatus = mE, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new Pm({
          onFirstCanvas: EE => {
            void 0 === EE.noVideo ? this.attachToCanvas(EE) : (0, Nm.n)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = EE.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: EE => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== EE.noVideo ? this.videoUnavailable(EE.noVideo) : null !== this.capture && (this.capture.start(EE), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: EE => {
            this.postToWorker({
              type: "resize",
              cssSize: EE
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
      attachToCanvas(EE) {
        const mE = this.deps.videoConfig;
        let XE = null,
          uE = "video";
        if ("recorded_stills" === this.videoStatus ? (XE = () => {
            this.startStills(EE)
          }, uE = "stills") : "no_game" === this.videoStatus && null !== mE && (XE = () => {
            this.startVideo(EE, mE), this.setVideoStatus("not_filmed", null)
          }), null !== XE) try {
          XE()
        } catch (OE) {
          console.warn(`Session replay couldn't start its ${uE}; recording DOM and events without it.`, OE), this.videoUnavailable(`${uE} couldn't start: ${OE instanceof Error?OE.message:String(OE)}`)
        }
      }
      startVideo(EE, mE) {
        var XE, uE, OE;
        const pE = new qm,
          lE = (0, zE.p)(mE),
          UE = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          DE = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => qE), UE),
          qE = new Wm(this.deps.uploader, lE, this.deps.manifest, this.deps.journal, UE, DE);
        this.beginCapture(pE, qE), this.joiner = DE, this.deps.debug.joiner = null !== (XE = null === DE || void 0 === DE ? void 0 : DE.stats) && void 0 !== XE ? XE : null;
        const CE = (0, wE.getOperatingSystem)(),
          IE = (0, FE.d)();
        this.postToWorker({
          type: "init",
          videoConfig: mE,
          partPlan: {
            ...lE,
            partDurationMs: mE.partDurationMs,
            keyframeIntervalMs: mE.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: mE.softwareEncoderPlatforms.includes(CE),
            preferQualityLatency: "ios" === CE
          },
          journalRecordingId: null !== (uE = null === (OE = this.deps.journal) || void 0 === OE ? void 0 : OE.recordingId) && void 0 !== uE ? uE : null
        });
        const cE = function(EE, mE, XE, uE) {
          const OE = uE && EE.streamGrabEngines.includes(XE) ? "stream" : EE.videoFrameGrabPlatforms.includes(mE) ? "videoFrame" : "bitmap";
          return {
            path: OE,
            frameCostFloorMs: Math.max(EE.captureFrameCostFloorMs, "stream" === OE ? 2.5 : 0, "ios" === mE ? 3.5 : 0)
          }
        }(mE, CE, IE, Mm.isSupported() && !EE.renderer.endsWith("webgpu"));
        this.capture = new em(pE, mE.maxFps, {
          msPerSecond: mE.captureBudgetMsPerSecond,
          frameCostFloorMs: cE.frameCostFloorMs
        }, {
          path: cE.path,
          maxMacroblocks: mE.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: EE => {
            this.endVideo(), this.videoStopped("stopped_error", EE)
          },
          pausedChanged: Fm.l
        }), this.capture.start(EE)
      }
      startStills(EE) {
        const mE = new qm,
          XE = new Wm(this.deps.uploader, Ym, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(mE, XE), this.postToWorker({
          type: "stillsInit",
          plan: wm
        }), this.capture = new em(mE, 2, Vm, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: EE => {
            this.endVideo(), this.videoStopped("stopped_error", EE)
          },
          pausedChanged: Fm.l
        }), this.capture.start(EE)
      }
      beginCapture(EE, mE) {
        EE.onmessage = EE => {
          this.onWorkerMessage(EE.data, mE)
        }, EE.onerror = mE => {
          console.error("Session replay video worker error.", mE.message), this.worker === EE && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${mE.message||"it didn't load"}`))
        }, this.worker = EE, this.uploads = mE, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(EE, mE, XE) {
        return new ym(EE, this.deps.recording.uploadToken, new mm(EE.url), {
          stored: (EE, XE, uE) => {
            mE().joinedStored(EE, XE, uE), this.deps.pageExit.segmentLanded()
          },
          handBack: (EE, XE, uE, OE) => {
            mE().joinedHandedBack(EE, XE, uE, OE)
          },
          cut: XE
        }, {
          wait: Qm,
          nowMs: Date.now,
          maxHeldBytes: om[this.deps.platformType]
        })
      }
      onWorkerMessage(EE, mE) {
        var XE, uE, OE, pE;
        switch (EE.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), mE.onWorkerMessage(EE, "videoSegmentOpened" === EE.type ? null === (XE = this.deps.dom()) || void 0 === XE ? void 0 : XE.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(EE, document.hidden);
            break;
          case "stats":
            OE = this.deps.debug, pE = EE.stats, OE.workerStats.push(pE), OE.workerStats.length > 120 && OE.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(EE.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = EE.level, null === (uE = this.capture) || void 0 === uE || uE.setMaxFps(EE.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, SE.b)(),
              level: EE.level,
              maxFps: EE.maxFps,
              reason: EE.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${EE.level} (${EE.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(EE.reason)
        }
      }
      videoUnavailable(EE) {
        var mE, XE;
        null === (mE = this.capture) || void 0 === mE || mE.stop(), this.capture = null, null === (XE = this.worker) || void 0 === XE || XE.terminate(), this.worker = null, this.videoStopped("stopped_error", EE)
      }
      videoStopped(EE, mE) {
        (0, Nm.n)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = mE, "stopped_error" === EE && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(EE, mE))
      }
      setVideoStatus(EE, mE) {
        this.videoStatus = EE, (0, Nm.n)(EE) || (0, xm.f)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, Fm.p)(EE, mE)
      }
      maybeLogStats(EE) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const mE = Math.round(1e3 * EE.encodedFrames / EE.windowMs);
        console.warn(`Session replay stats: ${mE} fps encoded, ${EE.encodeWidth}x${EE.encodeHeight} ${EE.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Nm.n)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var EE;
        null === (EE = this.capture) || void 0 === EE || EE.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const mE = this.worker;
        this.worker = null, setTimeout((() => {
          null === mE || void 0 === mE || mE.terminate()
        }), 15e3)
      }
      postToWorker(EE) {
        var mE;
        null === (mE = this.worker) || void 0 === mE || mE.postMessage(EE)
      }
    }
    const rm = 3 * RE.d / 4,
      Zm = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var dm = XE(42400);
    const am = {
        count: 1,
        maxBytes: zE.l
      },
      tm = "image/jpeg";
    class EX {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RE.g;
        this.uploader = EE, this.manifest = mE, this.relay = XE, this.keepalive = uE, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(EE, mE) {
        let {
          bytes: XE,
          small: uE,
          atMs: OE
        } = EE;
        const pE = XE.byteLength <= am.maxBytes ? XE : uE;
        null !== pE && (this.latest = {
          bytes: pE,
          small: uE,
          atMs: OE
        }, mE && this.upload())
      }
      upload() {
        var EE, mE;
        const XE = this.latest;
        if (this.stopped || null === XE || XE.atMs <= (null !== (EE = null === (mE = this.queued) || void 0 === mE ? void 0 : mE.atMs) && void 0 !== EE ? EE : -1 / 0)) return;
        const uE = this.takeSequence();
        this.queued = {
          atMs: XE.atMs,
          sequence: uE
        }, this.uploader.enqueue({
          kind: "still",
          contentType: tm,
          bytes: XE.bytes,
          meta: {
            type: "still",
            atMs: XE.atMs,
            sequence: uE
          },
          part: {
            sequence: uE,
            index: 0,
            slots: am
          }
        })
      }
      landed(EE) {
        this.manifest.setStill(EE.atMs, EE.sequence), this.uploader.closeSegment("still", EE.sequence)
      }
      dropped(EE) {
        this.uploader.closeSegment("still", EE.sequence)
      }
      beacon() {
        var EE, mE, XE, uE;
        const OE = this.latest;
        if (this.stopped || null === OE || OE.atMs <= (null !== (EE = null === (mE = this.manifest.contents.still) || void 0 === mE ? void 0 : mE.atMs) && void 0 !== EE ? EE : -1 / 0)) return;
        const pE = (null === (XE = this.queued) || void 0 === XE ? void 0 : XE.atMs) === OE.atMs ? this.queued : null;
        if (null !== pE && this.keepalive.isInFlight(tm)) return void this.manifest.setStill(OE.atMs, pE.sequence);
        const lE = null !== (uE = null === pE || void 0 === pE ? void 0 : pE.sequence) && void 0 !== uE ? uE : this.nextSequence,
          UE = this.uploader.peekTarget("still", lE, 0);
        if (void 0 !== UE)
          for (const DE of [OE.bytes, OE.small])
            if (null !== DE && this.sendBeacon(UE, DE)) return null === pE && this.takeSequence(), void this.manifest.setStill(OE.atMs, lE)
      }
      sendBeacon(EE, mE) {
        var XE, uE;
        const OE = null !== (XE = null === (uE = this.relay) || void 0 === uE ? void 0 : uE.beacon({
          method: "POST",
          url: EE.url,
          fields: EE.fields
        }, mE, tm, this.keepalive)) && void 0 !== XE ? XE : null;
        if (null !== OE) return OE;
        const {
          form: pE,
          byteLength: lE
        } = (0, dm.j)(EE, mE, tm);
        return this.keepalive.sendUploadBeacon(EE.url, pE, lE)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const EE = this.nextSequence++;
        return this.prefetchNext(), EE
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, tm, am)
      }
    }
    var mX = XE(7300),
      XX = XE(42403),
      uX = XE(42411),
      OX = XE(42430),
      pX = XE(9628),
      lX = XE(9635);

    function UX(EE) {
      return 50 * Math.floor(EE / 50)
    }
    class DX {
      constructor() {
        this.writer = new pX.e((0, SE.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(EE, mE, XE) {
        null !== EE && (this.setActionBits(EE.getActionBits(), (0, SE.b)()), this.setPointerLocked(EE.isPointerLocked(), (0, SE.b)()), this.unsubscribers.push(EE.onKey(((EE, mE, uE, OE, pE, lE) => {
          const UE = (0, lX.c)(EE);
          pE || !XE ? this.writer.writeKey(UX(lE), UE, mE, uE, OE) : 0 !== UE && null === (0, lX.f)(EE) && this.writer.writeKey(UX(lE), 0, mE, uE, OE)
        })), EE.onActions(((EE, mE) => {
          this.setActionBits(EE, mE)
        })), EE.onPointerLock(((EE, mE) => {
          this.setPointerLocked(EE, mE)
        })))), this.unsubscribers.push((0, Am.W)((() => {
          const EE = (0, Am.i)();
          this.writer.writeFrame((0, SE.b)() - EE, EE), this.framesSinceFpsSample++, mE()
        })))
      }
      writeState(EE, mE) {
        this.writer.writeState((0, SE.b)(), {
          backingWidth: EE.canvas.width,
          backingHeight: EE.canvas.height,
          cssWidth: EE.cssWidth,
          cssHeight: EE.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: EE.renderer,
          pingMs: EE.pingMs,
          hidden: mE,
          qualityLevel: EE.qualityLevel
        })
      }
      writeEvent(EE) {
        this.writer.writeEvent((0, SE.b)(), EE)
      }
      sampleFps() {
        const EE = performance.now(),
          mE = EE - this.lastFpsSampleMs,
          XE = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = EE, this.framesSinceFpsSample = 0, 0 === XE || mE <= 0 ? null : 1e3 * XE / mE
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const EE = this.writer.chunkStartMs,
          mE = (0, SE.b)(),
          XE = this.writer.takeChunk(mE);
        return 0 !== this.actionBits && this.writer.writeActions(mE, this.actionBits), this.pointerLocked && this.writer.writeEvent(mE, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: XE,
          startMs: EE,
          endMs: mE
        }
      }
      stop() {
        for (const EE of this.unsubscribers) EE();
        this.unsubscribers = []
      }
      setPointerLocked(EE, mE) {
        EE !== this.pointerLocked && (this.pointerLocked = EE, this.writer.writeEvent(mE, EE ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(EE, mE) {
        EE !== this.actionBits && (this.actionBits = EE, this.writer.writeActions(UX(mE), EE))
      }
    }
    var qX = XE(42438);
    class CX {
      constructor(EE, mE) {
        var XE;
        this.recording = EE, this.telemetry = new DX, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const uE = mE.dryRun ? null : null !== (XE = EE.partJoiner) && void 0 !== XE ? XE : null,
          OE = null === uE ? null : (0, aE.i)(Xm(uE)),
          lE = mE.dryRun ? new dm.e : new dm.g((0, sE.c)().segmentUploadUrl, {
            relay: OE
          }),
          UE = mE.dryRun ? function(EE) {
            var mE, XE, uE, OE;
            const lE = pE[EE],
              UE = YE("replayLowMemoryFps");
            return {
              ...lE,
              maxFps: null !== (mE = YE("replayMaxFps")) && void 0 !== mE ? mE : lE.maxFps,
              maxMacroblocks: null !== (XE = YE("replayMaxMacroblocks")) && void 0 !== XE ? XE : lE.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (uE = YE("replayCaptureBudgetMs")) && void 0 !== uE ? uE : lE.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (OE = YE("replayCaptureCostFloorMs")) && void 0 !== OE ? OE : lE.captureFrameCostFloorMs,
              softwareEncoderPlatforms: kE("replayEncoder", "software", "hardware", lE.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: kE("replayGrab", "videoFrame", "bitmap", lE.videoFrameGrabPlatforms),
              streamGrabEngines: rE(lE.streamGrabEngines),
              lowMemoryVideo: null === UE ? lE.lowMemoryVideo : {
                ...lE.lowMemoryVideo,
                maxFps: UE
              }
            }
          }(mE.platformType) : EE.videoConfig && (qE = EE.videoConfig, CE = mE.platformType, {
            ...pE[CE],
            ...qE
          });
        var qE, CE;
        const IE = (0, Nm.e)(UE);
        this.videoConfig = UE && (0, Nm.k)(UE), (0, xm.f)((0, Nm.n)(IE) ? "video" : "dom_only", EE), this.manifest = new WE(EE.recordingId, EE.uploadToken, !mE.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: EE.expiresAtMs - 6e4,
          onSend: EE => {
            var mE;
            null === (mE = this.journal) || void 0 === mE || mE.manifestSent(EE)
          },
          onListed: EE => {
            let {
              list: mE,
              value: XE
            } = EE;
            var uE, OE;
            if ("videoSegments" === mE) null === (uE = this.video.uploads) || void 0 === uE || uE.listed(XE.sequence, null !== (OE = XE.parts) && void 0 !== OE ? OE : null);
            else if ("telemetrySegments" === mE) {
              var pE;
              null === (pE = this.journal) || void 0 === pE || pE.telemetrySettled(XE.sequence)
            } else {
              var lE;
              null === (lE = this.journal) || void 0 === lE || lE.domSettled(XE.sequence)
            }
          }
        }), !mE.dryRun && OX.d.supported && (this.journal = new pm(new OX.d, EE, this.manifest.contents, (0, sE.c)())), this.debug = function() {
          const EE = {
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
          return window.sessionReplayDebug = EE, EE
        }(), this.uploader = new Km(lE, EE.uploadToken, {
          ...zm,
          maxBacklogBytes: Zm[mE.platformType],
          wait: Qm
        }, {
          onUploaded: (EE, mE) => {
            var XE;
            this.debug.uploadedBytesByKind[EE.kind] = (null !== (XE = this.debug.uploadedBytesByKind[EE.kind]) && void 0 !== XE ? XE : 0) + EE.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(EE.meta, mE, EE.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (EE, mE, XE) => {
            var uE;
            if (console.warn(`Session replay dropped a ${EE.kind} segment: ${mE}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === EE.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (uE = this.video.uploads) || void 0 === uE || uE.dropped(EE.meta);
            else if ("still" === EE.meta.type) this.stills.dropped(EE.meta);
            else if ("telemetry" === EE.meta.type && null !== XE) {
              var OE;
              null === (OE = this.journal) || void 0 === OE || OE.telemetrySettled(XE)
            } else if ("dom" === EE.meta.type && null !== XE) {
              var pE;
              null === (pE = this.journal) || void 0 === pE || pE.domSettled(XE)
            }
          },
          onStopped: EE => {
            this.stop(`uploads refused: ${EE}`)
          }
        }), this.stills = new EX(this.uploader, this.manifest, OE), this.pageExit = new lm({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var EE, mE;
            null === (EE = this.dom) || void 0 === EE || EE.cut(), null === (mE = this.dom) || void 0 === mE || mE.cutAfterNextBatch()
          },
          postToWorker: EE => {
            this.video.postToWorker(EE)
          },
          writeEvent: EE => {
            this.telemetry.writeEvent(EE)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var EE;
            null === (EE = this.video.joiner) || void 0 === EE || EE.releaseAll()
          }
        }), this.video = new km({
          recording: EE,
          videoConfig: this.videoConfig,
          joinerAccess: uE,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: mE.dryRun ? {
            logStats: !0 === vE.f.getItem("replayLogStats")
          } : VE,
          platformType: mE.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, IE);
        const cE = mE.dryRun ? function() {
          var EE;
          const mE = null !== (EE = (0, nE.i)() ? GE.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== EE ? EE : vE.f.getItem("replayPostHogHost");
          return "string" === typeof mE && mE.length > 0 ? {
            apiHost: mE,
            projectApiKey: "dry-run"
          } : null
        }() : EE.posthog;
        if (this.ownFpsMonitor = null === cE ? new qX.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, DE.n.subscribe("sessionReplayLowFps", (EE => {
            let {
              low: mE
            } = EE;
            this.isStopped || this.onLowFps(mE)
          })), DE.n.subscribe("sessionReplayStayProgress", (EE => {
            !this.isStopped && this.manifest.updateCurrentStay(EE) && this.manifest.sendSoon()
          })), DE.n.subscribe("sessionReplayGameQuit", (EE => {
            let {
              reasons: mE,
              gameName: XE
            } = EE;
            mE.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(XE) && this.pageExit.sendManifest()
          })), null !== mE.currentGame && (this.listStay(mE.currentGame), DE.n.DI("sessionReplayStayOpened", mE.currentGame.gameNameWithVariation)), this.start(EE.expiresAtMs), this.dom = null, null !== cE) {
          const XE = new hE(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: EE => this.isStopped || this.pageExit.isHiding || document.hidden && !EE
          }, this.journal, new jE.e, mE.dryRun ? null : new NE(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = XE, (0, Fm.c)({
            recording: EE,
            posthog: cE,
            videoStatus: this.video.videoStatus,
            dryRun: mE.dryRun,
            timelineJournal: this.journal,
            onDomBatch: EE => {
              XE.add(EE)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var EE, mE;
        return null !== (EE = null === (mE = this.videoConfig) || void 0 === mE ? void 0 : mE.manifestIntervalMs) && void 0 !== EE ? EE : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(EE) {
        const {
          lobbyName: mE,
          ...XE
        } = EE;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === mE ? XE : {
          ...XE,
          lobbyName: mE
        })
      }
      gameJoined(EE) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(EE), DE.n.DI("sessionReplayStayOpened", EE.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(EE, mE) {
        this.isStopped || (this.manifest.addCreatorGrant(EE, mE), this.manifest.send())
      }
      onLowFps(EE) {
        this.lowFpsOpen = EE, EE && this.manifest.flagCurrentGame("lowFps")
      }
      start(EE) {
        const mE = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var EE;
          this.flushTelemetry(), null === (EE = this.dom) || void 0 === EE || EE.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, EE - Date.now() - 6e4))), this.pageExit.listen(mE), this.telemetry.attach((0, uX.c)(), (() => {
          var EE;
          null === (EE = this.video.capture) || void 0 === EE || EE.onAfterRender()
        }), (0, lE.x)(this.recording));
        for (const XE of ["error", "unhandledrejection"]) window.addEventListener(XE, (EE => {
          (0, XX.b)(EE) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: mE
        });
        (0, Nm.i)((() => {
          this.video.onCellular()
        }), mE), null !== this.journal && (0, mX.e)(mE)
      }
      stop(EE) {
        var mE, XE;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${EE}`), this.debug.stoppedReason = EE, this.lifetime.abort();
          for (const EE of this.timers) clearTimeout(EE);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, Fm.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (mE = this.dom) || void 0 === mE || mE.cut(), null === (XE = this.dom) || void 0 === XE || XE.close(), this.video.endVideo(), this.manifest.send(), (0, xm.f)("events_only", this.recording)
        }
      }
      onStateTick() {
        var EE, mE;
        const XE = this.video.canvasWatch.check();
        if (null === XE) return;
        const {
          cssSize: uE
        } = this.video.canvasWatch, OE = (0, UE.f)();
        this.telemetry.writeState({
          canvas: null !== (EE = XE.backing) && void 0 !== EE ? EE : XE.canvas,
          cssWidth: uE.width,
          cssHeight: uE.height,
          renderer: XE.renderer,
          pingMs: OE,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= rm && this.flushTelemetry();
        const pE = this.telemetry.sampleFps(),
          lE = document.hidden ? null : pE;
        if (null === (mE = this.ownFpsMonitor) || void 0 === mE || mE.addSample(lE, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: lE,
            pingMs: OE
          }), null !== this.video.capture) {
          const {
            averageMs: EE,
            fps: mE,
            grabPath: XE
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: EE,
            budgetFps: mE,
            grabPath: XE
          }
        }
      }
      onSegmentUploaded(EE, mE, XE) {
        var uE;
        if ("video" === EE.type) null === (uE = this.video.uploads) || void 0 === uE || uE.landed(EE, mE);
        else if ("still" === EE.type) this.stills.landed(EE);
        else if ("dom" === EE.type) {
          var OE;
          null === (OE = this.journal) || void 0 === OE || OE.domLanded(mE, EE.chunk), this.manifest.addDomSegment({
            sequence: mE,
            ...EE.chunk
          })
        } else {
          var pE;
          null === (pE = this.journal) || void 0 === pE || pE.telemetryLanded(mE, XE, EE.startMs, EE.endMs), this.manifest.addTelemetrySegment(mE, EE.startMs, EE.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: EE,
          startMs: mE,
          endMs: XE
        } = this.telemetry.takeChunk(), uE = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: EE,
          meta: {
            type: "telemetry",
            startMs: mE,
            endMs: XE
          }
        });
        var OE;
        null !== uE && (null === (OE = this.journal) || void 0 === OE || OE.telemetryQueued(uE, EE, mE, XE));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  38584: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE,
      d: () => OE,
      e: () => UE,
      f: () => pE,
      h: () => lE
    });
    const uE = 4194304,
      OE = 16777216,
      pE = 25,
      lE = 4096,
      UE = 8192
  },
  38576: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      f: () => DE,
      h: () => OE,
      k: () => UE,
      n: () => lE,
      q: () => CE,
      u: () => qE,
      y: () => IE
    });
    var uE = XE(38584);
    const OE = "/v1/part",
      pE = "/v1/finish",
      lE = "/v1/release",
      UE = "/v1/relay",
      DE = uE.b,
      qE = 6e4,
      CE = 15e3;

    function IE(EE) {
      return Math.ceil(EE / 16384 * 1e3)
    }
  },
  9628: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => zE,
      f: () => QE
    });
    var uE = XE(9635);
    const OE = 827609666,
      pE = 2,
      lE = 1,
      UE = 13,
      DE = 1,
      qE = 2,
      CE = 3,
      IE = 4,
      cE = 5,
      LE = 7,
      ME = 19,
      eE = 6,
      AE = 7,
      PE = 7,
      oE = 1,
      JE = 2,
      TE = 4,
      yE = 65535,
      bE = 10,
      HE = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      hE = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function jE(EE) {
      return Math.max(0, Math.min(yE, Math.round(EE)))
    }
    class zE {
      constructor(EE) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(EE)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - UE
      }
      writeFrame(EE, mE) {
        this.reserve(LE);
        const XE = this.view,
          uE = this.length;
        XE.setUint8(uE, DE), XE.setUint32(uE + 1, this.timeUnits(EE), !0), XE.setUint16(uE + 5, jE(100 * mE), !0), this.length += LE
      }
      writeState(EE, mE) {
        this.reserve(ME);
        const XE = this.view,
          uE = this.length;
        XE.setUint8(uE, qE), XE.setUint32(uE + 1, this.timeUnits(EE), !0), XE.setUint16(uE + 5, jE(mE.backingWidth), !0), XE.setUint16(uE + 7, jE(mE.backingHeight), !0), XE.setUint16(uE + 9, jE(mE.cssWidth), !0), XE.setUint16(uE + 11, jE(mE.cssHeight), !0), XE.setUint16(uE + 13, jE(100 * mE.devicePixelRatio), !0), XE.setUint8(uE + 15, HE.indexOf(mE.renderer)), XE.setUint16(uE + 16, null === mE.pingMs ? yE : jE(Math.min(mE.pingMs, yE - 1)), !0), XE.setUint8(uE + 18, (mE.hidden ? 1 : 0) | (7 & mE.qualityLevel) << 1), this.length += ME
      }
      writeEvent(EE, mE) {
        this.reserve(eE);
        const XE = this.length;
        this.view.setUint8(XE, CE), this.view.setUint32(XE + 1, this.timeUnits(EE), !0), this.view.setUint8(XE + 5, hE.indexOf(mE)), this.length += eE
      }
      writeActions(EE, mE) {
        this.reserve(AE);
        const XE = this.length;
        this.view.setUint8(XE, IE), this.view.setUint32(XE + 1, this.timeUnits(EE), !0), this.view.setUint16(XE + 5, mE, !0), this.length += AE
      }
      writeKey(EE, mE, XE, uE, OE) {
        this.reserve(PE);
        const pE = this.length;
        this.view.setUint8(pE, cE), this.view.setUint32(pE + 1, this.timeUnits(EE), !0), this.view.setUint8(pE + 5, mE), this.view.setUint8(pE + 6, (XE ? oE : 0) | (uE ? JE : 0) | (OE ? TE : 0)), this.length += PE
      }
      takeChunk(EE) {
        const mE = this.buffer.slice(0, this.length);
        return this.startChunk(EE), mE
      }
      startChunk(EE) {
        this.baseEpochMs = EE, this.view.setUint32(0, OE, !0), this.view.setUint8(4, pE), this.view.setFloat64(5, EE, !0), this.length = UE
      }
      timeUnits(EE) {
        return Math.max(0, Math.round((EE - this.baseEpochMs) * bE))
      }
      reserve(EE) {
        if (this.length + EE <= this.buffer.byteLength) return;
        const mE = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(mE).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = mE, this.view = new DataView(mE)
      }
    }

    function QE(EE) {
      const mE = new DataView(EE),
        XE = EE.byteLength < UE ? 0 : mE.getUint8(4);
      if (XE < lE || XE > pE || mE.getUint32(0, !0) !== OE) throw new Error(`Not a version ${lE}-${pE} replay telemetry chunk`);
      const jE = mE.getFloat64(5, !0),
        zE = {
          baseEpochMs: jE,
          inputRecorded: XE >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        QE = EE => jE + mE.getUint32(EE, !0) / bE;
      let SE = UE;
      for (; SE < EE.byteLength;) {
        const EE = mE.getUint8(SE);
        if (EE === DE) zE.frames.push({
          atMs: QE(SE + 1),
          cpuFrameMs: mE.getUint16(SE + 5, !0) / 100
        }), SE += LE;
        else if (EE === qE) {
          var iE;
          const EE = mE.getUint16(SE + 16, !0),
            XE = mE.getUint8(SE + 18);
          zE.states.push({
            atMs: QE(SE + 1),
            backingWidth: mE.getUint16(SE + 5, !0),
            backingHeight: mE.getUint16(SE + 7, !0),
            cssWidth: mE.getUint16(SE + 9, !0),
            cssHeight: mE.getUint16(SE + 11, !0),
            devicePixelRatio: mE.getUint16(SE + 13, !0) / 100,
            renderer: null !== (iE = HE[mE.getUint8(SE + 15)]) && void 0 !== iE ? iE : "unknown",
            pingMs: EE === yE ? null : EE,
            hidden: 1 === (1 & XE),
            qualityLevel: XE >> 1 & 7
          }), SE += ME
        } else if (EE === CE) {
          var sE;
          zE.events.push({
            atMs: QE(SE + 1),
            event: null !== (sE = hE[mE.getUint8(SE + 5)]) && void 0 !== sE ? sE : "none"
          }), SE += eE
        } else if (EE === IE && zE.inputRecorded) zE.actions.push({
          atMs: QE(SE + 1),
          bits: mE.getUint16(SE + 5, !0)
        }), SE += AE;
        else {
          if (EE !== cE || !zE.inputRecorded) throw new Error(`Unknown replay telemetry record type ${EE} at byte ${SE}`);
          {
            var RE;
            const EE = mE.getUint8(SE + 6);
            zE.keys.push({
              atMs: QE(SE + 1),
              code: null !== (RE = uE.b[mE.getUint8(SE + 5)]) && void 0 !== RE ? RE : uE.b[0],
              down: 0 !== (EE & oE),
              bound: 0 !== (EE & JE),
              inPlay: 0 !== (EE & TE)
            }), SE += PE
          }
        }
      }
      return zE
    }
  },
  41081: EE => {
    EE.exports = function(EE, mE, XE, uE) {
      var OE = self || window;
      try {
        try {
          var pE;
          try {
            pE = new OE.Blob([EE])
          } catch (qE) {
            (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
          }
          var lE = OE.URL || OE.webkitURL,
            UE = lE.createObjectURL(pE),
            DE = new OE[mE](UE, XE);
          return lE.revokeObjectURL(UE), DE
        } catch (qE) {
          return new OE[mE]("data:application/javascript,".concat(encodeURIComponent(EE)), XE)
        }
      } catch (qE) {
        if (!uE) throw Error("Inline worker is not supported");
        return new OE[mE](uE, XE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);