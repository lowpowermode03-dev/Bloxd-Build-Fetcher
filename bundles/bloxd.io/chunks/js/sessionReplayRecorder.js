export const id = 74;
export const ids = [74];
export const modules = {
  43508: (DD, ED, aD) => {
    function cD() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function mD(DD) {
      return DD instanceof Uint8Array && (!cD() || !Buffer.isBuffer(DD))
    }

    function kD(DD) {
      return DD instanceof ArrayBuffer
    }

    function TD(DD) {
      return !!cD() && Buffer.isBuffer(DD)
    }
    var vD = aD(43513).b,
      nD = aD(43517).d,
      sD = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    ED.b = function(DD) {
      if (!mD(DD) && !kD(DD) && !TD(DD)) throw new TypeError(sD);
      var ED = !1,
        aD = !1;
      mD(DD) ? ED = !0 : kD(DD) && (aD = !0, DD = new Uint8Array(DD));
      var cD, vD, ID, uD = new nD(DD),
        yD = uD.maxCompressedLength();
      if (ED ? (cD = new Uint8Array(yD), ID = uD.compressToBuffer(cD)) : aD ? (cD = new ArrayBuffer(yD), vD = new Uint8Array(cD), ID = uD.compressToBuffer(vD)) : (cD = Buffer.alloc(yD), ID = uD.compressToBuffer(cD)), !cD.slice) {
        var SD = new Uint8Array(Array.prototype.slice.call(cD, 0, ID));
        if (ED) return SD;
        if (aD) return SD.buffer;
        throw new Error("Not implemented")
      }
      return cD.slice(0, ID)
    }
  },
  43517: (DD, ED) => {
    var aD = new Array(15);

    function cD(DD, ED) {
      return 506832829 * DD >>> ED
    }

    function mD(DD, ED) {
      return DD[ED] + (DD[ED + 1] << 8) + (DD[ED + 2] << 16) + (DD[ED + 3] << 24)
    }

    function kD(DD, ED, aD) {
      return DD[ED] === DD[aD] && DD[ED + 1] === DD[aD + 1] && DD[ED + 2] === DD[aD + 2] && DD[ED + 3] === DD[aD + 3]
    }

    function TD(DD, ED, aD, cD, mD) {
      return aD <= 60 ? (cD[mD] = aD - 1 << 2, mD += 1) : aD < 256 ? (cD[mD] = 240, cD[mD + 1] = aD - 1, mD += 2) : (cD[mD] = 244, cD[mD + 1] = aD - 1 & 255, cD[mD + 2] = aD - 1 >>> 8, mD += 3),
        function(DD, ED, aD, cD, mD) {
          var kD;
          for (kD = 0; kD < mD; kD++) aD[cD + kD] = DD[ED + kD]
        }(DD, ED, cD, mD, aD), mD + aD
    }

    function vD(DD, ED, aD, cD) {
      return cD < 12 && aD < 2048 ? (DD[ED] = 1 + (cD - 4 << 2) + (aD >>> 8 << 5), DD[ED + 1] = 255 & aD, ED + 2) : (DD[ED] = 2 + (cD - 1 << 2), DD[ED + 1] = 255 & aD, DD[ED + 2] = aD >>> 8, ED + 3)
    }

    function nD(DD, ED, aD, cD) {
      for (; cD >= 68;) ED = vD(DD, ED, aD, 64), cD -= 64;
      return cD > 64 && (ED = vD(DD, ED, aD, 60), cD -= 60), vD(DD, ED, aD, cD)
    }

    function sD(DD, ED, vD, sD, ID) {
      for (var uD = 1; 1 << uD <= vD && uD <= 14;) uD += 1;
      var yD = 32 - (uD -= 1);
      "undefined" === typeof aD[uD] && (aD[uD] = new Uint16Array(1 << uD));
      var SD, CD = aD[uD];
      for (SD = 0; SD < CD.length; SD++) CD[SD] = 0;
      var FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND = ED + vD,
        GD = ED,
        tD = ED,
        KD = !0;
      if (vD >= 15)
        for (FD = ND - 15, VD = cD(mD(DD, ED += 1), yD); KD;) {
          WD = 32, eD = ED;
          do {
            if (jD = VD, wD = WD >>> 5, WD += 1, eD = (ED = eD) + wD, ED > FD) {
              KD = !1;
              break
            }
            VD = cD(mD(DD, eD), yD), bD = GD + CD[jD], CD[jD] = ED - GD
          } while (!kD(DD, ED, bD));
          if (!KD) break;
          ID = TD(DD, tD, ED - tD, sD, ID);
          do {
            for (MD = ED, AD = 4; ED + AD < ND && DD[ED + AD] === DD[bD + AD];) AD += 1;
            if (ED += AD, ID = nD(sD, ID, MD - bD, AD), tD = ED, ED >= FD) {
              KD = !1;
              break
            }
            CD[cD(mD(DD, ED - 1), yD)] = ED - 1 - GD, bD = GD + CD[PD = cD(mD(DD, ED), yD)], CD[PD] = ED - GD
          } while (kD(DD, ED, bD));
          if (!KD) break;
          VD = cD(mD(DD, ED += 1), yD)
        }
      return tD < ND && (ID = TD(DD, tD, ND - tD, sD, ID)), ID
    }

    function ID(DD) {
      this.array = DD
    }
    ID.prototype.maxCompressedLength = function() {
      var DD = this.array.length;
      return 32 + DD + Math.floor(DD / 6)
    }, ID.prototype.compressToBuffer = function(DD) {
      var ED, aD = this.array,
        cD = aD.length,
        mD = 0,
        kD = 0;
      for (kD = function(DD, ED, aD) {
          do {
            ED[aD] = 127 & DD, (DD >>>= 7) > 0 && (ED[aD] += 128), aD += 1
          } while (DD > 0);
          return aD
        }(cD, DD, kD); mD < cD;) kD = sD(aD, mD, ED = Math.min(cD - mD, 65536), DD, kD), mD += ED;
      return kD
    }, ED.d = ID
  },
  43513: (DD, ED) => {
    var aD = [0, 255, 65535, 16777215, 4294967295];

    function cD(DD, ED, aD, cD, mD) {
      var kD;
      for (kD = 0; kD < mD; kD++) aD[cD + kD] = DD[ED + kD]
    }

    function mD(DD, ED, aD, cD) {
      var mD;
      for (mD = 0; mD < cD; mD++) DD[ED + mD] = DD[ED - aD + mD]
    }

    function kD(DD) {
      this.array = DD, this.pos = 0
    }
    kD.prototype.readUncompressedLength = function() {
      for (var DD, ED, aD = 0, cD = 0; cD < 32 && this.pos < this.array.length;) {
        if (DD = this.array[this.pos], this.pos += 1, (ED = 127 & DD) << cD >>> cD !== ED) return -1;
        if (aD |= ED << cD, DD < 128) return aD;
        cD += 7
      }
      return -1
    }, kD.prototype.uncompressToBuffer = function(DD) {
      for (var ED, kD, TD, vD, nD = this.array, sD = nD.length, ID = this.pos, uD = 0; ID < nD.length;)
        if (ED = nD[ID], ID += 1, 0 === (3 & ED)) {
          if ((kD = 1 + (ED >>> 2)) > 60) {
            if (ID + 3 >= sD) return !1;
            TD = kD - 60, kD = 1 + ((kD = nD[ID] + (nD[ID + 1] << 8) + (nD[ID + 2] << 16) + (nD[ID + 3] << 24)) & aD[TD]), ID += TD
          }
          if (ID + kD > sD) return !1;
          cD(nD, ID, DD, uD, kD), ID += kD, uD += kD
        } else {
          switch (3 & ED) {
            case 1:
              kD = 4 + (ED >>> 2 & 7), vD = nD[ID] + (ED >>> 5 << 8), ID += 1;
              break;
            case 2:
              if (ID + 1 >= sD) return !1;
              kD = 1 + (ED >>> 2), vD = nD[ID] + (nD[ID + 1] << 8), ID += 2;
              break;
            case 3:
              if (ID + 3 >= sD) return !1;
              kD = 1 + (ED >>> 2), vD = nD[ID] + (nD[ID + 1] << 8) + (nD[ID + 2] << 16) + (nD[ID + 3] << 24), ID += 4
          }
          if (0 === vD || vD > uD) return !1;
          mD(DD, uD, vD, kD), uD += kD
        } return !0
    }, ED.b = kD
  },
  43500: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      SessionReplayRecorder: () => sa
    });
    const cD = {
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
      mD = {
        ...cD,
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
      kD = {
        desktop: cD,
        mobile: {
          ...mD,
          maxFps: 5
        },
        tablet: mD
      };
    var TD = aD(6374),
      vD = aD(1819),
      nD = aD(28),
      sD = aD(40044);
    const ID = [2, 4, 9, 3],
      uD = TD.f,
      yD = [uD.MouseInteraction, uD.MouseMove, uD.TouchMove],
      SD = [uD.MouseMove, uD.MouseInteraction, uD.Scroll, uD.ViewportResize, uD.Input, uD.TouchMove, uD.MediaInteraction, uD.Drag],
      CD = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function FD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return !1;
      const ED = DD.timestamp;
      return "number" === typeof ED && ED > 0 && ED <= 864e13
    }

    function jD(DD) {
      var ED;
      return DD.type === TD.c.IncrementalSnapshot ? null === (ED = DD.data) || void 0 === ED ? void 0 : ED.source : void 0
    }
    class VD {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(DD) {
        this.eventCount++;
        const ED = jD(DD);
        this.timestamps.push(DD.timestamp), this.active.push(function(DD) {
          var ED;
          return SD.includes(jD(DD)) || DD.type === TD.c.Custom && (null === (ED = DD.data) || void 0 === ED ? void 0 : ED.tag) === TD.t.active
        }(DD));
        const aD = function(DD) {
          var ED;
          const aD = DD.data;
          if (DD.type === TD.c.Custom && "$json_ld" === (null === aD || void 0 === aD ? void 0 : aD.tag)) return;
          const cD = "string" === typeof(null === aD || void 0 === aD ? void 0 : aD.href) ? aD.href.trim() : void 0,
            mD = "string" === typeof(null === aD || void 0 === aD || null === (ED = aD.payload) || void 0 === ED ? void 0 : ED.href) ? aD.payload.href.trim() : void 0;
          return cD || mD || void 0
        }(DD);
        aD && this.addUrl(aD), ED === uD.MouseInteraction && ID.includes(DD.data.type) && this.clickCount++, ED === uD.Input && this.keypressCount++, yD.includes(ED) && this.mouseActivityCount++;
        const cD = DD.data;
        if (DD.type === TD.c.Plugin && "rrweb/console@1" === (null === cD || void 0 === cD ? void 0 : cD.plugin)) {
          var mD;
          const DD = CD.get(null === (mD = cD.payload) || void 0 === mD ? void 0 : mD.level);
          "warn" === DD ? this.consoleWarnCount++ : "error" === DD ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(DD) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: DD,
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
      addUrl(DD) {
        const ED = DD.slice(0, sD.n);
        this.firstUrl ??= ED, this.urls.size < sD.j && !this.urls.has(ED) && this.urlsLength + ED.length <= sD.i && (this.urls.add(ED), this.urlsLength += ED.length)
      }
      activeMs() {
        var DD;
        const ED = this.timestamps.map(((DD, ED) => ED)).sort(((DD, ED) => this.timestamps[DD] - this.timestamps[ED]));
        let aD = 0,
          cD = null,
          mD = 0;
        for (const TD of ED) {
          const DD = this.timestamps[TD],
            ED = this.active[TD],
            vD = !cD || ED && !cD.isActive || cD.isActive && mD + 5e3 < DD;
          var kD;
          if (mD = ED ? DD : mD, vD) null !== (kD = cD) && void 0 !== kD && kD.isActive && (aD += Math.max(1, cD.end - cD.start)), cD = {
            start: DD,
            end: DD,
            isActive: ED
          };
          else cD.end = DD
        }
        return null !== (DD = cD) && void 0 !== DD && DD.isActive && (aD += Math.max(1, cD.end - cD.start)), Math.floor(aD)
      }
    }
    const eD = sD.e / 3;
    class bD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = DD, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new VD, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(DD) {
        const ED = DD.events.filter(FD),
          aD = ED.map((ED => JSON.stringify([DD.windowId, ED]) + "\n"));
        if (0 === aD.length) return [];
        const cD = [],
          mD = aD.reduce(((DD, ED) => DD + ED.length), 0);
        !this.isEmpty && this.chars + mD > this.chunkChars && cD.push(this.finish());
        let kD = !1;
        return ED.forEach(((DD, ED) => {
          const mD = aD[ED];
          !this.isEmpty && this.chars + mD.length > this.chunkChars && (cD.push(this.finish()), kD = !1), kD || (this.counter.addMessage(), kD = !0), this.counter.addEvent(DD), this.lines.push(mD), this.chars += mD.length, this.startMs = Math.min(this.startMs, DD.timestamp), this.endMs = Math.max(this.endMs, DD.timestamp), this.holdsSnapshot ||= DD.type === TD.c.FullSnapshot || DD.type === TD.c.Meta
        })), cD.filter((DD => null !== DD))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: DD,
          endMs: ED,
          counter: aD,
          holdsSnapshot: cD,
          chunkIndex: mD,
          tailedChars: kD
        } = this, TD = {
          text: this.lines.join(""),
          startMs: DD,
          endMs: ED,
          counter: aD,
          holdsSnapshot: cD,
          chunkIndex: mD,
          tailedChars: kD
        };
        return this.reset(), TD
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > eD) return null;
        const DD = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, DD
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new VD, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function WD(DD) {
      let {
        text: ED
      } = DD;
      return ED.length <= eD
    }

    function wD(DD) {
      const {
        text: ED,
        startMs: aD,
        endMs: cD,
        counter: mD,
        chunkIndex: kD,
        tailedChars: TD
      } = DD;
      return TD !== ED.length && WD(DD) ? {
        chunkIndex: kD,
        fromChar: TD,
        text: ED.slice(TD),
        startMs: aD,
        endMs: cD,
        summary: mD.finish(0)
      } : null
    }

    function MD(DD, ED) {
      let {
        startMs: aD,
        endMs: cD,
        counter: mD,
        holdsSnapshot: kD
      } = DD, {
        bytes: TD,
        inflatedBytes: vD
      } = ED;
      return TD.byteLength > sD.b || vD > sD.e ? (console.warn(`Session replay: dropped a ${vD}-byte page recording chunk, over the size limits`), null) : {
        bytes: TD,
        startMs: aD,
        endMs: cD,
        summary: mD.finish(vD),
        holdsSnapshot: kD
      }
    }
    var AD = aD(43506);
    class PD {
      constructor(DD, ED, aD, cD, mD) {
        this.uploader = DD, this.timing = ED, this.journal = aD, this.packer = cD, this.exit = mD, this.writer = new bD, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(DD) {
        this.pack(this.writer.add(DD)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const ED = this.journal;
        null === ED || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const DD = this.writer.takeTail();
          null !== DD && ED.domTail(DD)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const DD = this.writer.finish();
        this.pack(null === DD ? [] : [DD])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const DD = this.packing[this.packing.length - 1];
        return void 0 !== DD ? new Promise((ED => {
          const aD = DD.onQueued;
          DD.onQueued = () => {
            null === aD || void 0 === aD || aD(), ED()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(DD) {
        const ED = DD.filter((DD => {
            const ED = function(DD) {
              let {
                text: ED
              } = DD;
              return ED.length <= sD.e || (console.warn(`Session replay: dropped a page recording chunk of ${ED.length} characters, over the size limits`), !1)
            }(DD);
            var aD;
            ED || (null === (aD = this.journal) || void 0 === aD || aD.domTailDropped(DD.chunkIndex));
            return ED
          })),
          aD = this.journalWorks() && ED.every((DD => WD(DD))) && this.packing.every((DD => DD.journalled));
        if (this.timing.packsNow(aD)) {
          for (const DD of ED) this.packing.push({
            text: DD,
            packed: null,
            journalled: this.tailHolds(DD)
          });
          for (const DD of [...this.packing]) this.packHere(DD);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const cD of ED) {
          const DD = null === this.journal ? null : wD(cD);
          null !== DD && this.journal.domTail(DD);
          const ED = {
            text: cD,
            packed: null,
            journalled: this.tailHolds(cD)
          };
          this.packing.push(ED), this.packer.pack(cD.text).then((DD => {
            ED.packed = DD, this.queuePacked()
          }), (() => {
            this.packHere(ED), this.queuePacked()
          }))
        }
      }
      packHere(DD) {
        const ED = this.packing.indexOf(DD);
        if (!(ED < 0)) try {
          DD.packed ??= (0, AD.e)(DD.text.text)
        } catch (mD) {
          var aD, cD;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", mD), this.packing.splice(ED, 1), null === (aD = this.journal) || void 0 === aD || aD.domTailDropped(DD.text.chunkIndex), null === (cD = DD.onQueued) || void 0 === cD || cD.call(DD)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(DD) {
        return this.journalWorks() && WD(DD)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: DD,
            packed: ED,
            onQueued: aD
          } = this.packing.shift();
          this.enqueue(DD.chunkIndex, MD(DD, ED)), null === aD || void 0 === aD || aD()
        }
      }
      enqueue(DD, ED) {
        var aD, cD;
        if (null === ED) return void(null === (cD = this.journal) || void 0 === cD || cD.domTailDropped(DD));
        const {
          startMs: mD,
          endMs: kD,
          summary: TD,
          holdsSnapshot: vD
        } = ED, nD = ED.bytes.buffer, sD = {
          startMs: mD,
          endMs: kD,
          byteLength: nD.byteLength,
          summary: TD
        }, ID = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: nD,
          meta: {
            type: "dom",
            chunk: sD
          },
          dropLast: vD
        };
        if (null !== (aD = this.exit) && void 0 !== aD && aD.takes(nD.byteLength)) return void this.exit.send(ID, DD);
        const uD = this.uploader.enqueue(ID);
        var yD, SD;
        null === uD ? null === (yD = this.journal) || void 0 === yD || yD.domTailDropped(DD) : null === (SD = this.journal) || void 0 === SD || SD.domQueued(uD, nD, sD, DD)
      }
    }
    var ND = aD(43525),
      GD = aD(43543),
      tD = aD(6888),
      KD = aD(43530),
      HD = aD(10390),
      QD = aD(43536),
      rD = aD(43553),
      qD = aD(43562),
      BD = aD(43570);

    function JD() {
      return (0, QD.b)().manifestUrl
    }
    const RD = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class XD {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = ED, this.sendEnabled = aD, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...RD,
          ...cD
        };
        const mD = Math.round((0, KD.c)());
        this.manifest = {
          recordingId: DD,
          startedAtMs: mD,
          endedAtMs: mD,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(DD, ED, aD) {
        const cD = {
            sequence: DD,
            ...ED,
            startMs: Math.round(ED.startMs),
            endMs: Math.round(ED.endMs),
            ...null === aD ? {} : {
              parts: aD
            }
          },
          mD = this.manifest.videoSegments.findIndex((ED => ED.sequence === DD)); - 1 === mD ? this.manifest.videoSegments.push(cD) : this.manifest.videoSegments[mD] = cD, this.sendSoon()
      }
      setStill(DD, ED) {
        var aD, cD;
        DD > (null !== (aD = null === (cD = this.manifest.still) || void 0 === cD ? void 0 : cD.atMs) && void 0 !== aD ? aD : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(DD),
          sequence: ED
        }, this.sendSoon())
      }
      addTelemetrySegment(DD, ED, aD) {
        this.manifest.telemetrySegments.push({
          sequence: DD,
          startMs: Math.round(ED),
          endMs: Math.round(aD)
        }), this.sendSoon()
      }
      addDomSegment(DD) {
        this.pendingDom.add(DD), this.sendSoon(2e3)
      }
      addCreatorGrant(DD, ED) {
        this.creatorGrants.set(DD, ED)
      }
      gameJoined(DD) {
        this.gameLeft(), this.manifest.games.push({
          ...DD,
          joinedAtMs: Math.round((0, KD.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(DD) {
        const ED = this.manifest.games.at(-1);
        return !(!ED || (null === DD ? null !== ED.leftAtMs : ED.gameNameWithVariation !== DD)) && (ED.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(DD) {
        const ED = this.manifest.games.at(-1);
        ED && null === ED.leftAtMs && (ED[DD] = !0)
      }
      updateCurrentStay(DD) {
        var ED, aD, cD;
        const mD = this.manifest.games.at(-1);
        if (!mD || null !== mD.leftAtMs) return !1;
        const kD = (0, HD.k)(mD.furthestStep, DD.furthestStep),
          TD = Math.max(null !== (ED = mD.unboundKeyPresses) && void 0 !== ED ? ED : 0, null !== (aD = DD.unboundKeyPresses) && void 0 !== aD ? aD : 0);
        return (kD !== mD.furthestStep || TD !== (null !== (cD = mD.unboundKeyPresses) && void 0 !== cD ? cD : 0)) && (void 0 !== kD && (mD.furthestStep = kD), TD > 0 && (mD.unboundKeyPresses = TD), !0)
      }
      gameLeft() {
        const DD = this.manifest.games.at(-1);
        DD && null === DD.leftAtMs && (DD.leftAtMs = Math.round((0, KD.c)()))
      }
      sendSoon() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(DD, (() => []))
      }
      sendShortly(DD) {
        this.schedule(1e3, DD)
      }
      send() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var ED;
        if (this.sending) return void(this.queuedSend = oD(null !== (ED = this.queuedSend) && void 0 !== ED ? ED : [], DD));
        const aD = this.prepareSend(DD);
        null !== aD && (this.sending = !0, this.postInTurn(aD).then((DD => {
          this.sending = !1, this.retries = "retryLater" === DD ? this.retries + 1 : 0;
          const ED = this.queuedSend;
          null !== ED ? (this.queuedSend = null, this.send(ED)) : "retryLater" === DD && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: aD
          }
          of null !== (ED = this.prepareSend(DD)) && void 0 !== ED ? ED : []) {
          var ED;
          rD.f.sendBeacon(JD(), JSON.stringify(aD)) || (0, qD.e)(JD(), aD)
        }
      }
      async postInTurn(DD) {
        for (const {
            request: ED,
            items: aD
          }
          of DD) {
          const DD = await (0, qD.e)(JD(), ED);
          if ("retryLater" === DD) return DD;
          for (const ED of aD) ED.ack("uploaded" === DD);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(DD, ED) {
        const aD = Date.now() + DD;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= aD) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const cD = setTimeout((() => {
          this.send(ED())
        }), DD);
        this.sendTimer = {
          timer: cD,
          dueMs: aD
        }
      }
      prepareSend(DD) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, KD.c)());
        const ED = this.pendingItems(DD);
        return this.options.onSend({
          ...this.manifest,
          games: ED.flatMap((DD => "games" === DD.list ? [DD.value] : []))
        }), (0, BD.c)(this.requestBase(this.manifest.endedAtMs), ED)
      }
      requestBase(DD) {
        const {
          recordingId: ED,
          startedAtMs: aD,
          still: cD
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: ED,
            startedAtMs: aD,
            endedAtMs: DD,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === cD ? {} : {
              still: cD
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(DD) {
        const ED = [];
        for (const cD of this.creatorGrants.values()) this.ackedGrants.has(cD) || ED.push({
          list: "creatorGrants",
          value: cD,
          ack: () => {
            this.ackedGrants.add(cD)
          }
        });
        for (const cD of this.manifest.games) {
          const DD = JSON.stringify(cD);
          this.ackedGames.get(cD) !== DD && ED.push({
            list: "games",
            value: {
              ...cD
            },
            ack: () => {
              this.ackedGames.set(cD, DD)
            }
          })
        }
        for (const cD of this.manifest.videoSegments) this.ackedVideo.get(cD.sequence) !== cD && ED.push({
          list: "videoSegments",
          value: cD,
          ack: DD => {
            this.ackedVideo.set(cD.sequence, cD), DD && this.options.onListed({
              list: "videoSegments",
              value: cD
            })
          }
        });
        const aD = new Set;
        for (const cD of this.manifest.telemetrySegments) aD.add(cD.sequence), this.ackedTelemetry.has(cD) || ED.push({
          list: "telemetrySegments",
          value: cD,
          ack: DD => {
            this.ackedTelemetry.add(cD), DD && this.options.onListed({
              list: "telemetrySegments",
              value: cD
            })
          }
        });
        for (const cD of this.pendingDom) ED.push({
          list: "domSegments",
          value: cD,
          ack: DD => {
            this.pendingDom.delete(cD), DD && this.options.onListed({
              list: "domSegments",
              value: cD
            })
          }
        });
        for (const cD of oD([], DD)) aD.has(cD.sequence) || ED.push({
          list: "telemetrySegments",
          value: cD,
          ack: () => {}
        });
        return ED
      }
    }

    function oD(DD, ED) {
      const aD = [...DD];
      for (const cD of ED) aD.some((DD => DD.sequence === cD.sequence)) || aD.push({
        sequence: cD.sequence,
        startMs: Math.round(cD.startMs),
        endMs: Math.round(cD.endMs)
      });
      return aD
    }
    class LD {
      constructor(DD, ED, aD, cD) {
        this.manifest = DD, this.uploader = ED, this.journal = aD, this.leaving = cD
      }
      takes(DD) {
        return this.leaving() && DD <= GD.b
      }
      send(DD, ED) {
        var aD;
        const cD = this.uploader.takeSequence("dom"),
          {
            chunk: mD
          } = DD.meta;
        null === (aD = this.journal) || void 0 === aD || aD.domQueued(cD, DD.bytes, mD, ED);
        const kD = this.manifest.requestBase(Math.max(Math.round((0, KD.c)()), mD.endMs)),
          TD = {
            ...kD,
            manifest: {
              ...kD.manifest,
              domSegments: [{
                sequence: cD,
                ...mD
              }]
            },
            domChunks: [(0, tD.g)(new Uint8Array(DD.bytes))]
          };
        (0, qD.e)(JD(), TD).then((ED => {
          var aD;
          "uploaded" === ED ? null === (aD = this.journal) || void 0 === aD || aD.domSettled(cD) : this.uploader.enqueue({
            ...DD,
            sequence: cD
          })
        }))
      }
    }
    var xD = aD(6510),
      iD = aD(104),
      zD = aD(117),
      fD = aD(44),
      lD = aD(7948);
    const hD = {
      logStats: !1
    };

    function YD(DD) {
      const ED = fD.h.getItem(DD);
      return "number" === typeof ED && Number.isFinite(ED) ? ED : null
    }

    function UD(DD, ED, aD, cD) {
      const mD = fD.h.getItem(DD);
      return mD === ED ? [(0, iD.getOperatingSystem)()] : mD === aD ? [] : cD
    }

    function pD(DD) {
      const ED = fD.h.getItem("replayGrab");
      return "stream" === ED ? [(0, xD.d)()] : "videoFrame" === ED || "bitmap" === ED ? [] : DD
    }
    var gD = aD(40036),
      ZD = aD(1546),
      OD = aD(43577),
      dD = aD(43580);

    function DE(DD) {
      return `replayJoiner/${DD}`
    }
    class EE {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rD.f;
        this.baseUrl = DD, this.keepalive = ED
      }
      postPart(DD, ED) {
        const aD = (0, OD.g)(DD, ED),
          cD = gD.q + (0, gD.u)(aD.size);
        return this.post(gD.j, aD, aD.size, cD, DD.sequence)
      }
      finish(DD) {
        const ED = JSON.stringify(DD);
        return this.post(gD.e, ED, (0, rD.g)(ED), 2 * gD.q, DD.sequence)
      }
      release(DD) {
        return !this.keepalive.isInFlight(DE(DD.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${gD.m}`, JSON.stringify(DD))
      }
      async post(DD, ED, aD, cD, mD) {
        const kD = `${this.baseUrl}${DD}`,
          TD = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: ED,
            signal: (0, ZD.F)(cD)
          },
          vD = aD <= rD.d ? await this.keepalive.fetch(kD, TD, aD, DE(mD)) : await fetch(kD, TD);
        if (!vD.ok) throw new dD.d(`Part joiner ${DD} failed with ${vD.status}`, vD.status);
        return await vD.json()
      }
    }

    function aE(DD) {
      return {
        releaseUrl: `${DD.url}${gD.m}`,
        token: DD.token,
        relay: {
          url: `${DD.url}${gD.l}`,
          maxBytes: gD.h
        }
      }
    }
    var cE = aD(7954);

    function mE(DD) {
      return {
        ...DD,
        videoSegments: [],
        telemetrySegments: [],
        games: DD.games.map((DD => ({
          ...DD
        })))
      }
    }
    class kE {
      constructor(DD, ED, aD, cD) {
        var mD;
        this.journal = DD, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: ED.recordingId,
          uploadToken: ED.uploadToken,
          expiresAtMs: ED.expiresAtMs,
          nextVideoSequence: 0,
          manifest: mE(aD),
          endpoints: cD,
          lateUploadUntilMs: ED.expiresAtMs + GD.e,
          ...void 0 === ED.partJoiner ? {} : {
            partJoiner: aE(ED.partJoiner)
          }
        }, null === (mD = navigator.locks) || void 0 === mD || mD.request((0, cE.s)(ED.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(DD) {
        this.record.manifest = mE(DD), this.putRecording()
      }
      videoQueued(DD, ED) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, ED + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), DD, ED)
      }
      videoPartLanded(DD, ED, aD) {
        this.landedVideo.set(DD, {
          segmentId: DD,
          ...ED
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: DD,
          ...ED
        }, aD)
      }
      telemetryQueued(DD, ED, aD, cD) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: DD,
          startMs: aD,
          endMs: cD,
          bytes: ED
        })
      }
      videoUploaded(DD) {
        this.journal.removeVideoChunks(this.record.recordingId, DD)
      }
      videoSettled(DD) {
        this.landedVideo.delete(DD), this.journal.removeVideo(this.record.recordingId, DD)
      }
      telemetryLanded(DD, ED, aD, cD) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: DD,
          startMs: aD,
          endMs: cD,
          bytes: ED,
          landed: !0
        })
      }
      telemetrySettled(DD) {
        this.journal.removeTelemetry(this.record.recordingId, DD)
      }
      domQueued(DD, ED, aD, cD) {
        var mD;
        this.record.nextDomSequence = Math.max(null !== (mD = this.record.nextDomSequence) && void 0 !== mD ? mD : 0, DD + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: DD,
          chunk: aD,
          bytes: ED
        }, cD)
      }
      domTail(DD) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...DD
        })
      }
      domTailDropped(DD) {
        this.journal.removeDomTail(this.record.recordingId, DD)
      }
      domLanded(DD, ED) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: DD,
          chunk: ED,
          bytes: null
        })
      }
      domSettled(DD) {
        this.journal.removeDom(this.record.recordingId, DD)
      }
      timelineQueued(DD) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: DD.uuid,
          event: DD
        })
      }
      timelineSettled(DD) {
        this.journal.removeTimeline(this.record.recordingId, DD)
      }
      setMarker() {
        fD.h.setItem(cE.n, !0)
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
    class TE {
      constructor(DD) {
        this.deps = DD, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(DD) {
        document.addEventListener("visibilitychange", (() => {
          const DD = document.hidden;
          this.deps.writeEvent(DD ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: DD
          }), DD ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: DD
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: DD
        }), window.addEventListener("pagehide", (DD => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), DD.persisted || this.deps.releaseJoined()
        }), {
          signal: DD
        })
      }
      flushTelemetryOnExit() {
        const DD = performance.now();
        DD - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = DD)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((DD => {
          let {
            sequence: ED,
            meta: aD
          } = DD;
          return "telemetry" === aD.type ? [{
            sequence: ED,
            startMs: aD.startMs,
            endMs: aD.endMs
          }] : []
        }))
      }
    }
    var vE = aD(42301),
      nE = aD.n(vE);

    function sE() {
      return nE()('/*! For license information please see sessionReplayVideo.worker.04efeff1.worker.js.LICENSE.txt */\n(()=>{var DD={10:()=>{}},ED={};function aD(cD){var mD=ED[cD];if(void 0!==mD)return mD.exports;var kD=ED[cD]={exports:{}};return DD[cD](kD,kD.exports,aD),kD.exports}(()=>{var DD,ED=Object.getPrototypeOf?DD=>Object.getPrototypeOf(DD):DD=>DD.__proto__;aD.t=function(cD,mD){if(1&mD&&(cD=this(cD)),8&mD)return cD;if("object"===typeof cD&&cD){if(4&mD&&cD.__esModule)return cD;if(16&mD&&"function"===typeof cD.then)return cD}var kD=Object.create(null);aD.r(kD);var TD={};DD=DD||[null,ED({}),ED([]),ED(ED)];for(var vD=2&mD&&cD;"object"==typeof vD&&!~DD.indexOf(vD);vD=ED(vD))Object.getOwnPropertyNames(vD).forEach((DD=>TD[DD]=()=>cD[DD]));return TD.default=()=>cD,aD.d(kD,TD),kD}})(),aD.d=(DD,ED)=>{for(var cD in ED)aD.o(ED,cD)&&!aD.o(DD,cD)&&Object.defineProperty(DD,cD,{enumerable:!0,get:ED[cD]})},aD.o=(DD,ED)=>Object.prototype.hasOwnProperty.call(DD,ED),aD.r=DD=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(DD,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(DD,"__esModule",{value:!0})};let cD=Date.now()-performance.now();function mD(){const DD=performance.now(),ED=Date.now();return Math.abs(ED-(DD+cD))>20&&(cD=ED-DD),DD+cD}class kD{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(DD){const ED=mD()-DD;(ED<this.offsetMs||ED-this.offsetMs>1e3)&&(this.offsetMs=ED)}recordingMs(DD){return DD/1e3+this.offsetMs}}const TD=[66,88,70,80];function vD(DD){return 8+DD}function nD(DD){const ED=new Uint8Array(function(DD){return DD.reduce(((DD,ED)=>DD+vD(ED.bytes.byteLength)),9)}(DD)),aD=new DataView(ED.buffer);ED.set(TD,0),aD.setUint8(4,1),aD.setUint32(5,DD.length,!0);let cD=9,mD=9+8*DD.length;for(const kD of DD)aD.setUint32(cD,Math.max(0,Math.round(kD.offsetMs)),!0),aD.setUint32(cD+4,kD.bytes.byteLength,!0),ED.set(new Uint8Array(kD.bytes),mD),cD+=8,mD+=kD.bytes.byteLength;return ED.buffer}const sD=[...[.7,.6,.5,.42,.35].map((DD=>({width:640,quality:DD}))),{width:480,quality:.35},{width:360,quality:.35}],ID=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function uD(){return new yD(sD,28e3)}class yD{constructor(DD,ED){this.steps=DD,this.targetBytes=ED,this.index=0}get step(){return this.steps[this.index]}record(DD){DD>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):DD<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class SD{constructor(DD){this.post=DD,this.full=uD(),this.small=new yD(ID,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(DD,ED){if(this.due(DD.timestamp))try{this.start(CD(DD,DD.displayWidth,DD.displayHeight,this.full.step.width),null,ED)}catch(aD){this.fail(aD)}}offerEncoded(DD,ED,aD,cD){if(this.due(aD))try{this.start(DD,ED.slice(0),cD)}catch(mD){this.fail(mD)}}due(DD){return!(this.failed||this.encoding||DD-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=DD,!0)}start(DD,ED,aD){const cD=CD(DD,DD.width,DD.height,this.small.step.width);this.encoding=!0,this.encode(DD,ED,cD,aD).finally((()=>{this.encoding=!1}))}async encode(DD,ED,aD,cD){try{const[mD,kD]=await Promise.all([null!==ED&&void 0!==ED?ED:this.encodeFull(DD),aD.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(kD.size);const TD=kD.size<=8192?await kD.arrayBuffer():null;this.post({type:"still",bytes:mD,small:TD,atMs:cD},null===TD?[mD]:[mD,TD])}catch(mD){this.fail(mD)}}async encodeFull(DD){const ED=await DD.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(ED.size),ED.arrayBuffer()}fail(DD){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",DD)}}function CD(DD,ED,aD,cD){const mD=Math.min(cD,ED),kD=Math.max(1,Math.round(aD*mD/ED)),TD=new OffscreenCanvas(mD,kD),vD=TD.getContext("2d");if(null===vD)throw new Error("no 2D context");return vD.drawImage(DD,0,0,mD,kD),TD}class FD{constructor(DD,ED){this.plan=DD,this.post=ED,this.ladder=uD(),this.clock=new kD,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new SD(ED)}handleFrame(DD,ED,aD){if(this.clock.noteArrival(ED/1e3),this.stopped||this.encoding||this.hidden)return void DD.close();const cD=this.clock.recordingMs(ED),mD=this.pack,kD=null===mD||this.endsPack(mD,cD)?this.ladder.step.width:mD.maxWidth;let TD;try{if(TD=CD(DD,DD.width,DD.height,kD),function(DD){const ED=CD(DD,DD.width,DD.height,16),aD=ED.getContext("2d");if(null===aD)return!1;const{data:cD}=aD.getImageData(0,0,ED.width,ED.height);for(let mD=0;mD<cD.length;mD+=4)if(0!==cD[mD]||0!==cD[mD+1]||0!==cD[mD+2])return!1;return!0}(TD))return void(null!==mD&&this.endsPack(mD,cD)&&this.flush())}catch(vD){return void this.fail(vD)}finally{DD.close()}this.encoding=!0,this.encode(TD,{atMs:cD,timestampUs:ED,maxWidth:kD,generation:this.generation},aD).finally((()=>{this.encoding=!1}))}setHidden(DD){this.hidden=DD,DD&&this.flush()}flush(){this.generation++;const DD=this.pack;if(this.pack=null,null===DD||0===DD.frames.length)return;const ED=this.nextJournalId++,aD=nD(DD.frames);this.post({type:"videoSegmentOpened",journalId:ED}),this.post({type:"videoPart",journalId:ED,index:0,bytes:aD,meta:{startMs:DD.startMs,endMs:DD.lastMs+DD.frameMs,width:DD.width,height:DD.height,codec:"jpeg"},completeUntilUs:DD.lastUs,completeUntilIndex:null},[aD]),this.post({type:"videoSegmentClosed",journalId:ED,parts:1})}endsPack(DD,ED){return ED-DD.startMs>=this.plan.segmentDurationMs||DD.frames.length>=this.plan.maxFrames}async encode(DD,ED,aD){try{const cD=await DD.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});ED.maxWidth===this.ladder.step.width&&this.ladder.record(cD.size);const mD=await cD.arrayBuffer();if(this.stopped)return;null===aD||this.hidden||ED.generation!==this.generation?null===aD&&null!==this.pack&&this.endsPack(this.pack,ED.atMs)&&this.flush():this.add(mD,ED,aD,DD),this.still.offerEncoded(DD,mD,ED.timestampUs,ED.atMs)}catch(cD){this.fail(cD)}}add(DD,ED,aD,cD){var mD;let{atMs:kD,timestampUs:TD,maxWidth:nD}=ED;const sD=vD(DD.byteLength),ID=this.pack;if(null!==ID&&(ID.width!==cD.width||ID.height!==cD.height||this.endsPack(ID,kD)||ID.bytes+sD>this.plan.maxBytes)&&this.flush(),9+sD>this.plan.maxBytes)return;const uD=null!==(mD=this.pack)&&void 0!==mD?mD:{startMs:kD,lastMs:kD,lastUs:TD,frameMs:0,maxWidth:nD,width:cD.width,height:cD.height,bytes:9,frames:[]};uD.frames.push({offsetMs:kD-uD.startMs,bytes:DD}),uD.bytes+=sD,uD.lastMs=kD,uD.lastUs=TD,uD.frameMs=1e3/aD,this.pack=uD}fail(DD){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${DD instanceof Error?DD.message:String(DD)}`}))}}const jD="bloxdSessionReplayTails";const VD=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function eD(DD){return new Promise(((ED,aD)=>{DD.onsuccess=()=>{ED(DD.result)},DD.onerror=()=>{aD(DD.error)}}))}function bD(DD){return new Promise(((ED,aD)=>{DD.oncomplete=()=>{ED()},DD.onerror=()=>{aD(DD.error)},DD.onabort=()=>{var ED;aD(null!==(ED=DD.error)&&void 0!==ED?ED:new Error("IndexedDB transaction aborted"))}}))}function WD(DD){return IDBKeyRange.bound([DD],[DD,[]])}function wD(DD,ED){return IDBKeyRange.bound([DD,ED],[DD,ED,[]])}class MD{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(DD){this.write(["recordings"],(ED=>{ED.objectStore("recordings").put(DD)}))}putVideoSequence(DD,ED,aD){this.write(["recordings","videoSequences"],(cD=>{cD.objectStore("recordings").put(DD),cD.objectStore("videoSequences").put({recordingId:DD.recordingId,segmentId:ED,sequence:aD})}))}appendVideo(DD,ED){this.write(["videoHeaders","videoChunks"],(aD=>{aD.objectStore("videoHeaders").put(DD);const cD=aD.objectStore("videoChunks");for(const DD of ED)cD.put(DD)}))}putVideoProgress(DD,ED){this.write(["videoProgress","videoChunks"],(aD=>{if(aD.objectStore("videoProgress").put(DD),ED>0){const{recordingId:cD,segmentId:mD}=DD;aD.objectStore("videoChunks").delete(IDBKeyRange.bound([cD,mD,0],[cD,mD,ED],!1,!0))}}))}removeVideoChunks(DD,ED){this.write(["videoChunks"],(aD=>{aD.objectStore("videoChunks").delete(wD(DD,ED))}))}removeVideo(DD,ED){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(aD=>{aD.objectStore("videoHeaders").delete([DD,ED]),aD.objectStore("videoChunks").delete(wD(DD,ED)),aD.objectStore("videoSequences").delete([DD,ED]),aD.objectStore("videoProgress").delete([DD,ED])}))}putTelemetry(DD){this.write(["telemetry"],(ED=>{ED.objectStore("telemetry").put(DD)}))}removeTelemetry(DD,ED){this.write(["telemetry"],(aD=>{aD.objectStore("telemetry").delete([DD,ED])}))}putDom(DD){this.write(["dom"],(ED=>{ED.objectStore("dom").put(DD)}))}queueDom(DD,ED,aD){this.write(["recordings","dom","domTail"],(cD=>{cD.objectStore("recordings").put(DD),cD.objectStore("dom").put(ED),cD.objectStore("domTail").delete(wD(ED.recordingId,aD))}),(cD=>{console.warn(`Session replay couldn\'t journal page recording chunk ${ED.sequence}; a closing tab may lose it.`,cD),this.write(["recordings","domTail"],(cD=>{cD.objectStore("recordings").put(DD),cD.objectStore("domTail").delete(wD(ED.recordingId,aD))}))}))}putDomTail(DD){this.tailRecordings.add(DD.recordingId),this.write(["domTail"],(ED=>{ED.objectStore("domTail").put(DD)}))}removeDomTail(DD,ED){this.write(["domTail"],(aD=>{aD.objectStore("domTail").delete(wD(DD,ED))}))}removeDom(DD,ED){this.write(["dom"],(aD=>{aD.objectStore("dom").delete([DD,ED])}))}putTimeline(DD){this.write(["timeline"],(ED=>{ED.objectStore("timeline").put(DD)}))}removeTimeline(DD,ED){0!==ED.length&&this.write(["timeline"],(aD=>{const cD=aD.objectStore("timeline");for(const mD of ED)cD.delete([DD,mD])}))}async listRecordings(){const DD=await this.open();return await eD(DD.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(DD){const ED=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),aD=WD(DD.recordingId),cD=DD=>eD(ED.objectStore(DD).getAll(aD)),[mD,kD,TD,vD,nD,sD,ID,uD]=await Promise.all([cD("videoHeaders"),cD("videoChunks"),cD("videoSequences"),cD("videoProgress"),cD("telemetry"),cD("dom"),cD("domTail"),cD("timeline")]);return{recording:DD,telemetry:nD,dom:sD,domTails:ID,timeline:uD,video:mD.map((DD=>{var ED,aD,cD;return{header:DD,sequence:null!==(ED=null===(aD=TD.find((ED=>ED.segmentId===DD.segmentId)))||void 0===aD?void 0:aD.sequence)&&void 0!==ED?ED:null,progress:null!==(cD=vD.find((ED=>ED.segmentId===DD.segmentId)))&&void 0!==cD?cD:null,chunks:kD.filter((ED=>ED.segmentId===DD.segmentId))}}))}}async deleteRecording(DD){const ED=(await this.open()).transaction([...VD],"readwrite");ED.objectStore("recordings").delete(DD);for(const aD of VD.slice(1))ED.objectStore(aD).delete(WD(DD));await bD(ED)}async forgetSent(DD,ED){const aD=(await this.open()).transaction([...VD],"readwrite"),{recordingId:cD}=DD;aD.objectStore("recordings").put(DD);for(const mD of ED.videoSegmentIds)aD.objectStore("videoHeaders").delete([cD,mD]),aD.objectStore("videoChunks").delete(wD(cD,mD)),aD.objectStore("videoSequences").delete([cD,mD]),aD.objectStore("videoProgress").delete([cD,mD]);for(const mD of ED.telemetrySequences)aD.objectStore("telemetry").delete([cD,mD]);for(const mD of ED.domSequences)aD.objectStore("dom").delete([cD,mD]);for(const mD of ED.domTailChunks)aD.objectStore("domTail").delete(wD(cD,mD));for(const mD of ED.timelineUuids)aD.objectStore("timeline").delete([cD,mD]);await bD(aD)}write(DD,ED){let aD=arguments.length>2&&void 0!==arguments[2]?arguments[2]:DD=>{this.fail(DD)};if(this.failed)return;const cD=cD=>{try{var mD;const kD=cD.transaction(DD,"readwrite");ED(kD),null===(mD=kD.commit)||void 0===mD||mD.call(kD),bD(kD).catch(aD)}catch(kD){aD(kD)}};null===this.db?this.open().then(cD,(DD=>{this.fail(DD)})):cD(this.db)}fail(DD){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",DD),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const DD=DD=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",DD)};try{const ED=this.db.transaction(["domTail"],"readwrite");for(const DD of this.tailRecordings)ED.objectStore("domTail").delete(WD(DD));bD(ED).catch(DD)}catch(ED){DD(ED)}}open(){return this.opening??=new Promise(((DD,ED)=>{const aD=indexedDB.open(jD,5);aD.onupgradeneeded=DD=>{const ED=aD.result;DD.oldVersion<1&&(ED.createObjectStore("recordings",{keyPath:"recordingId"}),ED.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),ED.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),ED.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),ED.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),DD.oldVersion<2&&ED.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),DD.oldVersion<3&&ED.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),DD.oldVersion<4&&ED.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),ED.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let cD=!1;aD.onblocked=()=>{cD=!0,ED(new Error("An older tab holds the upload journal at an earlier version"))},aD.onsuccess=()=>{cD?aD.result.close():(this.db=aD.result,this.db.onversionchange=()=>{var DD;this.dropTails(),null===(DD=this.db)||void 0===DD||DD.close(),this.db=null,this.opening=null},DD(aD.result))},aD.onerror=()=>{ED(aD.error)}})),this.opening}}const AD=.56,PD=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:AD},{fpsScale:.5,areaScale:AD},{fpsScale:1/3,areaScale:AD},{fpsScale:1/6,areaScale:AD},{fpsScale:0,areaScale:AD}];function ND(DD,ED){const{maxFps:aD,maxMacroblocks:cD}=DD;return{maxFps:Math.max(Math.min(2,aD),Math.round(aD*ED.fpsScale)),maxMacroblocks:Math.max(Math.min(510,cD),Math.floor(cD*ED.areaScale))}}class GD{constructor(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:PD.length-1;this.lowestLevel=DD,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return PD[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(DD){this.firstSampleMs??=DD.nowMs;const ED=null!==DD.pingMs&&DD.pingMs>300,aD=DD.nowMs-this.firstSampleMs>=3e4;aD&&(null!==DD.gameFps&&DD.gameFps<24||ED)?this.gameStrugglingSinceMs??=DD.nowMs:this.gameStrugglingSinceMs=null,aD&&DD.encoderBackpressureDrops>0?this.backpressureSinceMs??=DD.nowMs:this.backpressureSinceMs=null;const cD=null!==this.backpressureSinceMs&&DD.nowMs-this.backpressureSinceMs>=3e3,mD=cD||null!==this.gameStrugglingSinceMs&&DD.nowMs-this.gameStrugglingSinceMs>=1e4,kD=this.steppedDownForGameFps?45:24,TD=0===DD.encoderBackpressureDrops&&!ED&&(null===DD.gameFps||DD.gameFps>=kD);return mD?(this.healthySinceMs=null,this.level<this.lowestLevel&&DD.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=DD.nowMs,this.lastChangeReason=cD?"encoderBackpressure":ED?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):TD&&0!==this.level?(this.healthySinceMs??=DD.nowMs,DD.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=DD.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function tD(DD,ED){return DD.width===ED.width&&DD.height===ED.height}function KD(DD){return Math.max(2,2*Math.floor(DD/2))}function HD(DD){return Math.ceil(DD.width/16)*Math.ceil(DD.height/16)}function QD(DD,ED,aD){const cD=DD.bitrate*HD(ED)/DD.maxMacroblocks;return aD*Math.min(DD.bitrate,Math.max(DD.minBitrate,cD/aD))}class rD{constructor(DD){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/DD}setMaxFps(DD){const ED=1e3/DD;this.nextDueMs+=ED-this.intervalMs,this.intervalMs=ED}shouldKeep(DD){return!(DD<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=DD-this.nextDueMs>this.intervalMs?DD+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const qD=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],BD=["variable","constant"],JD=["realtime","quality"],RD=["quality","realtime"];class XD{constructor(){this.canvas=null,this.context=null}scale(DD,ED){if(DD.displayWidth===ED.width&&DD.displayHeight===ED.height)return DD;return this.contextFor(ED).drawImage(DD,0,0,ED.width,ED.height),new VideoFrame(this.canvas,{timestamp:DD.timestamp,alpha:"discard"})}contextFor(DD){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(DD.width,DD.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===DD.width&&this.canvas.height===DD.height||(this.canvas.width=DD.width,this.canvas.height=DD.height),this.context}}function oD(DD){if(!DD)throw new Error("Assertion failed.")}const LD=Math.PI/180,xD=(Math.PI,[1,0,0,0,1,0,0,0,1]),iD=DD=>{const ED=DD*LD,aD=Math.round(Math.cos(ED)),cD=Math.round(Math.sin(ED));return[aD,cD,0,-cD,aD,0,0,0,1]},zD=(DD,ED)=>[1,0,0,0,1,0,DD,ED,1],fD=(DD,ED)=>{const aD=new Array(9);for(let cD=0;cD<3;cD++)for(let mD=0;mD<3;mD++)aD[3*cD+mD]=DD[3*cD]*ED[mD]+DD[3*cD+1]*ED[3+mD]+DD[3*cD+2]*ED[6+mD];return aD},lD=DD=>DD&&DD[DD.length-1],hD=DD=>DD>=0&&DD<2**32,YD=DD=>{let ED=0;for(;0===DD.readBits(1)&&ED<32;)ED++;if(ED>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<ED)-1+DD.readBits(ED)},UD=DD=>{const ED=YD(DD);return 0===(1&ED)?-(ED>>1):ED+1>>1},pD=DD=>DD.constructor===Uint8Array?DD:ArrayBuffer.isView(DD)?new Uint8Array(DD.buffer,DD.byteOffset,DD.byteLength):new Uint8Array(DD),gD=DD=>DD.constructor===DataView?DD:ArrayBuffer.isView(DD)?new DataView(DD.buffer,DD.byteOffset,DD.byteLength):new DataView(DD),ZD="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const ED=new Uint8Array(3*DD.length);let aD=0;for(let cD=0;cD<DD.length;cD++){let mD=DD.charCodeAt(cD);if(mD<128)ED[aD++]=mD;else if(mD<2048)ED[aD++]=192|mD>>6,ED[aD++]=128|63&mD;else if(mD<55296||mD>57343)ED[aD++]=224|mD>>12,ED[aD++]=128|mD>>6&63,ED[aD++]=128|63&mD;else{const kD=cD+1<DD.length?DD.charCodeAt(cD+1):0;mD<56320&&kD>=56320&&kD<=57343?(mD=65536+(mD-55296<<10)+(kD-56320),cD++,ED[aD++]=240|mD>>18,ED[aD++]=128|mD>>12&63,ED[aD++]=128|mD>>6&63,ED[aD++]=128|63&mD):(ED[aD++]=239,ED[aD++]=191,ED[aD++]=189)}}return ED.slice(0,aD)}},OD=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new ZD),dD={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},DE={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},EE={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},aE=DD=>!DD||null==DD.primaries&&null==DD.transfer&&null==DD.matrix&&null==DD.fullRange,cE=DD=>DD instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&DD instanceof SharedArrayBuffer||ArrayBuffer.isView(DD);class mE{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let DD;const ED=new Promise((ED=>{let aD=!1;DD=()=>{aD||(ED(),this.pending--,aD=!0)}})),aD=this.currentPromise;return this.currentPromise=ED,this.pending++,await aD,DD}}const kE=()=>{let DD,ED;return{promise:new Promise(((aD,cD)=>{DD=aD,ED=cD})),resolve:DD,reject:ED}},TE=DD=>{throw new Error(`Unexpected value: ${DD}`)},vE=(DD,ED,aD,cD)=>{aD>>>=0,aD&=16777215,cD?(DD.setUint8(ED,255&aD),DD.setUint8(ED+1,aD>>>8&255),DD.setUint8(ED+2,aD>>>16&255)):(DD.setUint8(ED,aD>>>16&255),DD.setUint8(ED+1,aD>>>8&255),DD.setUint8(ED+2,255&aD))},nE="und",sE=DD=>{let ED=0;for(;0!==DD;)DD&=DD-1,ED++;return ED},IE=/^[a-z]{3}$/,uE=1e6*(1+Number.EPSILON);const yE=(async()=>{})().constructor,SE=DD=>DD instanceof yE||DD instanceof Promise||"function"===typeof DD?.then,CE=function*(DD){for(const ED in DD){const aD=DD[ED];void 0!==aD&&(yield{key:ED,value:aD})}},FE=DD=>"number"===typeof DD&&!Number.isNaN(DD),jE=DD=>{oD(Number.isInteger(DD.num)),oD(Number.isInteger(DD.den)),oD(0!==DD.den);let ED=Math.abs(DD.num),aD=Math.abs(DD.den);for(;0!==aD;){const DD=ED%aD;ED=aD,aD=DD}const cD=ED||1;return{num:DD.num/cD,den:DD.den/cD}};new Map,new Map;const VE=DD=>Array.isArray(DD)?DD:[DD];class eE{constructor(){this._listeners=new Map}on(DD,ED,aD){this._listeners.has(DD)||this._listeners.set(DD,new Set);const cD={fn:ED,once:aD?.once??!1};return this._listeners.get(DD).add(cD),()=>{this._listeners.get(DD)?.delete(cD)}}_emit(){for(var DD=arguments.length,ED=new Array(DD),aD=0;aD<DD;aD++)ED[aD]=arguments[aD];const[cD,mD]=ED,kD=this._listeners.get(cD);if(kD)for(const vD of kD){try{vD.fn(mD)}catch(TD){console.error(TD)}vD.once&&kD.delete(vD)}}}const bE=DD=>null!==DD&&"object"===typeof DD&&Object.getPrototypeOf(DD)===Object.prototype&&Object.values(DD).every((DD=>"string"===typeof DD));class WE{constructor(DD,ED){if(this.data=DD,this.mimeType=ED,!(DD instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof ED)throw new TypeError("mimeType must be a string.")}}class wE{constructor(DD,ED,aD,cD){if(this.data=DD,this.mimeType=ED,this.name=aD,this.description=cD,!(DD instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==ED&&"string"!==typeof ED)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==aD&&"string"!==typeof aD)throw new TypeError("name, when provided, must be a string.");if(void 0!==cD&&"string"!==typeof cD)throw new TypeError("description, when provided, must be a string.")}}class ME{constructor(DD){this.bytes=DD,this.pos=0}seekToByte(DD){this.pos=8*DD}readBit(){const DD=Math.floor(this.pos/8),ED=this.bytes[DD]??0,aD=7-(7&this.pos),cD=(ED&1<<aD)>>aD;return this.pos++,cD}readBits(DD){if(1===DD)return this.readBit();let ED=0;for(let aD=0;aD<DD;aD++)ED<<=1,ED|=this.readBit();return ED}writeBits(DD,ED){const aD=this.pos+DD;for(let cD=this.pos;cD<aD;cD++){const DD=Math.floor(cD/8);let mD=this.bytes[DD];const kD=7-(7&cD);mD&=~(1<<kD),mD|=(ED&1<<aD-cD-1)>>aD-cD-1<<kD,this.bytes[DD]=mD}this.pos=aD}copyBits(DD,ED){let aD=0;for(;aD<DD-7;aD+=8)this.writeBits(8,ED.readBits(8));const cD=DD-aD;cD>0&&this.writeBits(cD,ED.readBits(cD))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const DD=this.pos/8,ED=this.bytes[DD]??0;return this.pos+=8,ED}skipBits(DD){this.pos+=DD}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const DD=new ME(this.bytes);return DD.pos=this.pos,DD}}const AE=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],PE=[-1,1,2,3,4,5,6,8],NE=DD=>{const ED=5===DD.objectType||29===DD.objectType,aD=29===DD.objectType,cD=ED?DD.outputSampleRate/2:DD.outputSampleRate,mD=aD?1:DD.outputNumberOfChannels,kD=PE.indexOf(mD);if(-1===kD)throw new TypeError(`Unsupported number of channels: ${DD.outputNumberOfChannels}`);let TD=16;DD.objectType>=32&&(TD+=6),15===KE(cD)&&(TD+=24),ED&&(TD+=9,15===KE(DD.outputSampleRate)&&(TD+=24));const vD=Math.ceil(TD/8),nD=new Uint8Array(vD),sD=new ME(nD);return GE(sD,DD.objectType),tE(sD,cD),sD.writeBits(4,kD),ED&&(tE(sD,DD.outputSampleRate),GE(sD,2)),sD.writeBits(3,0),nD},GE=(DD,ED)=>{ED<32?DD.writeBits(5,ED):(DD.writeBits(5,31),DD.writeBits(6,ED-32))},tE=(DD,ED)=>{const aD=KE(ED);DD.writeBits(4,aD),15===aD&&DD.writeBits(24,ED)},KE=DD=>{const ED=AE.indexOf(DD);return-1===ED?15:ED};var HE;!function(DD){DD[DD.Silent=0]="Silent",DD[DD.Errors=1]="Errors",DD[DD.Warnings=2]="Warnings",DD[DD.Info=3]="Info"}(HE||(HE={}));class QE{constructor(){}static get level(){return QE._level}static set level(DD){if(DD!==HE.Silent&&DD!==HE.Errors&&DD!==HE.Warnings&&DD!==HE.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");QE._level=DD}static get _emitter(){return QE._emitterInstance??=new eE}static on(DD,ED,aD){return QE._emitter.on(DD,ED,aD)}static _error(){for(var DD=arguments.length,ED=new Array(DD),aD=0;aD<DD;aD++)ED[aD]=arguments[aD];QE._emitter._emit("error",ED),QE._level>=HE.Errors&&console.error(...ED)}static _warn(){for(var DD=arguments.length,ED=new Array(DD),aD=0;aD<DD;aD++)ED[aD]=arguments[aD];QE._emitter._emit("warn",ED),QE._level>=HE.Warnings&&console.warn(...ED)}static _info(){for(var DD=arguments.length,ED=new Array(DD),aD=0;aD<DD;aD++)ED[aD]=arguments[aD];QE._emitter._emit("info",ED),QE._level>=HE.Info&&console.info(...ED)}}QE._level=HE.Info,QE._emitterInstance=null;const rE=[48e3,44100,32e3],qE=[24e3,22050,16e3],BE="Mediabunny v1.61.3";var JE,RE;!function(DD){DD[DD.NON_IDR_SLICE=1]="NON_IDR_SLICE",DD[DD.SLICE_DPA=2]="SLICE_DPA",DD[DD.SLICE_DPB=3]="SLICE_DPB",DD[DD.SLICE_DPC=4]="SLICE_DPC",DD[DD.IDR=5]="IDR",DD[DD.SEI=6]="SEI",DD[DD.SPS=7]="SPS",DD[DD.PPS=8]="PPS",DD[DD.AUD=9]="AUD",DD[DD.SPS_EXT=13]="SPS_EXT"}(JE||(JE={})),function(DD){DD[DD.RASL_N=8]="RASL_N",DD[DD.RASL_R=9]="RASL_R",DD[DD.BLA_W_LP=16]="BLA_W_LP",DD[DD.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",DD[DD.VPS_NUT=32]="VPS_NUT",DD[DD.SPS_NUT=33]="SPS_NUT",DD[DD.PPS_NUT=34]="PPS_NUT",DD[DD.AUD_NUT=35]="AUD_NUT",DD[DD.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",DD[DD.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(RE||(RE={}));const XE=function*(DD){let ED=0,aD=-1;for(;ED<DD.length-2;){const cD=DD.indexOf(0,ED);if(-1===cD||cD>=DD.length-2)break;ED=cD;let mD=0;ED+3<DD.length&&0===DD[ED+1]&&0===DD[ED+2]&&1===DD[ED+3]?mD=4:0===DD[ED+1]&&1===DD[ED+2]&&(mD=3),0!==mD?(-1!==aD&&ED>aD&&(yield{offset:aD,length:ED-aD}),aD=ED+mD,ED=aD):ED++}-1!==aD&&aD<DD.length&&(yield{offset:aD,length:DD.length-aD})},oE=DD=>31&DD,LE=DD=>{const ED=[],aD=DD.length;for(let cD=0;cD<aD;cD++)cD+2<aD&&0===DD[cD]&&0===DD[cD+1]&&3===DD[cD+2]?(ED.push(0,0),cD+=2):ED.push(DD[cD]);return new Uint8Array(ED)},xE=(new Uint8Array([0,0,0,1]),(DD,ED)=>{const aD=DD.reduce(((DD,aD)=>DD+ED+aD.byteLength),0),cD=new Uint8Array(aD);let mD=0;for(const kD of DD){const DD=new DataView(cD.buffer,cD.byteOffset,cD.byteLength);switch(ED){case 1:DD.setUint8(mD,kD.byteLength);break;case 2:DD.setUint16(mD,kD.byteLength,!1);break;case 3:vE(DD,mD,kD.byteLength,!1);break;case 4:DD.setUint32(mD,kD.byteLength,!1)}mD+=ED,cD.set(kD,mD),mD+=kD.byteLength}return cD}),iE=DD=>{try{const ED=[],aD=[],cD=[];for(const vD of XE(DD)){const mD=DD.subarray(vD.offset,vD.offset+vD.length),kD=oE(mD[0]);kD===JE.SPS?ED.push(mD):kD===JE.PPS?aD.push(mD):kD===JE.SPS_EXT&&cD.push(mD)}if(0===ED.length)return null;if(0===aD.length)return null;const mD=ED[0],kD=fE(mD);oD(null!==kD);const TD=100===kD.profileIdc||110===kD.profileIdc||122===kD.profileIdc||144===kD.profileIdc;return{configurationVersion:1,avcProfileIndication:kD.profileIdc,profileCompatibility:kD.constraintFlags,avcLevelIndication:kD.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:ED,pictureParameterSets:aD,chromaFormat:TD?kD.chromaFormatIdc:null,bitDepthLumaMinus8:TD?kD.bitDepthLumaMinus8:null,bitDepthChromaMinus8:TD?kD.bitDepthChromaMinus8:null,sequenceParameterSetExt:TD?cD:null}}catch(ED){return QE._error("Error building AVC Decoder Configuration Record:",ED),null}},zE={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},fE=DD=>{try{const ED=LE(DD),aD=new ME(ED);aD.skipBits(1),aD.skipBits(2);if(7!==aD.readBits(5))return null;const cD=aD.readAlignedByte(),mD=aD.readAlignedByte(),kD=aD.readAlignedByte();YD(aD);let TD=1,vD=0,nD=0,sD=0;if(100===cD||110===cD||122===cD||244===cD||44===cD||83===cD||86===cD||118===cD||128===cD){TD=YD(aD),3===TD&&(sD=aD.readBits(1)),vD=YD(aD),nD=YD(aD),aD.skipBits(1);if(aD.readBits(1))for(let DD=0;DD<(3!==TD?8:12);DD++){if(aD.readBits(1)){const ED=DD<6?16:64;let cD=8,mD=8;for(let DD=0;DD<ED;DD++){if(0!==mD){mD=(cD+UD(aD)+256)%256}cD=0===mD?cD:mD}}}}YD(aD);const ID=YD(aD);if(0===ID)YD(aD);else if(1===ID){aD.skipBits(1),UD(aD),UD(aD);const DD=YD(aD);for(let ED=0;ED<DD;ED++)UD(aD)}YD(aD),aD.skipBits(1);const uD=YD(aD),yD=YD(aD),SD=16*(uD+1),CD=16*(yD+1);let FD=SD,jD=CD;const VD=aD.readBits(1);VD||aD.skipBits(1),aD.skipBits(1);if(aD.readBits(1)){const DD=YD(aD),ED=YD(aD),cD=YD(aD),mD=YD(aD);let kD,vD;if(0===(0===sD?TD:0))kD=1,vD=2-VD;else{kD=3===TD?1:2,vD=(1===TD?2:1)*(2-VD)}FD-=kD*(DD+ED),jD-=vD*(cD+mD)}let eD=2,bD=2,WD=2,wD=0,MD={num:1,den:1},AD=null,PD=null,ND=null,GD=null;const tD=aD.pos;if(aD.readBits(1)){if(aD.readBits(1)){const DD=aD.readBits(8);if(255===DD)MD={num:aD.readBits(16),den:aD.readBits(16)};else{const ED=zE[DD];ED&&(MD=ED)}}aD.readBits(1)&&aD.skipBits(1);if(aD.readBits(1)){aD.skipBits(3),wD=aD.readBits(1);aD.readBits(1)&&(eD=aD.readBits(8),bD=aD.readBits(8),WD=aD.readBits(8))}aD.readBits(1)&&(YD(aD),YD(aD));aD.readBits(1)&&(aD.skipBits(32),aD.skipBits(32),aD.skipBits(1));const DD=aD.readBits(1);DD&&lE(aD);const ED=aD.readBits(1);ED&&lE(aD),(DD||ED)&&aD.skipBits(1),aD.skipBits(1),ND=aD.pos,GD=aD.readBits(1),GD&&(aD.skipBits(1),YD(aD),YD(aD),YD(aD),YD(aD),AD=YD(aD),PD=YD(aD))}if(null===AD){oD(null===PD);if(44!==cD&&86!==cD&&100!==cD&&110!==cD&&122!==cD&&244!==cD||!(16&mD)){const DD=uD+1,ED=(2-VD)*(yD+1),aD=Ma.find((DD=>DD.level>=kD))??lD(Ma),cD=Math.min(Math.floor(aD.maxDpbMbs/(DD*ED)),16);AD=cD,PD=cD}else AD=0,PD=0}return oD(null!==PD),{emulationUnpreventedBytes:ED,profileIdc:cD,constraintFlags:mD,levelIdc:kD,frameMbsOnlyFlag:VD,chromaFormatIdc:TD,bitDepthLumaMinus8:vD,bitDepthChromaMinus8:nD,codedWidth:SD,codedHeight:CD,displayWidth:FD,displayHeight:jD,pixelAspectRatio:MD,colourPrimaries:eD,matrixCoefficients:WD,transferCharacteristics:bD,fullRangeFlag:wD,numReorderFrames:AD,maxDecFrameBuffering:PD,vuiParametersFlagBitOffset:tD,bitstreamRestrictionFlagBitOffset:ND,bitstreamRestrictionFlag:GD}}catch(ED){return QE._error("Error parsing AVC SPS:",ED),null}},lE=DD=>{const ED=YD(DD);DD.skipBits(4),DD.skipBits(4);for(let aD=0;aD<=ED;aD++)YD(DD),YD(DD),DD.skipBits(1);DD.skipBits(5),DD.skipBits(5),DD.skipBits(5),DD.skipBits(5)},hE=DD=>DD>>1&63,YE=DD=>{try{const ED=[],aD=[],cD=[],mD=[];for(const nD of XE(DD)){const kD=DD.subarray(nD.offset,nD.offset+nD.length),TD=hE(kD[0]);TD===RE.VPS_NUT?ED.push(kD):TD===RE.SPS_NUT?aD.push(kD):TD===RE.PPS_NUT?cD.push(kD):TD!==RE.PREFIX_SEI_NUT&&TD!==RE.SUFFIX_SEI_NUT||mD.push(kD)}if(0===aD.length||0===cD.length)return null;const kD=(DD=>{try{const ED=new ME(LE(DD));ED.skipBits(16),ED.readBits(4);const aD=ED.readBits(3),cD=ED.readBits(1),{general_profile_space:mD,general_tier_flag:kD,general_profile_idc:TD,general_profile_compatibility_flags:vD,general_constraint_indicator_flags:nD,general_level_idc:sD}=UE(ED,aD);YD(ED);const ID=YD(ED);let uD=0;3===ID&&(uD=ED.readBits(1));const yD=YD(ED),SD=YD(ED);let CD=yD,FD=SD;if(ED.readBits(1)){const DD=YD(ED),aD=YD(ED),cD=YD(ED),mD=YD(ED);let kD=1,TD=1;const vD=0===uD?ID:0;1===vD?(kD=2,TD=2):2===vD&&(kD=2,TD=1),CD-=(DD+aD)*kD,FD-=(cD+mD)*TD}const jD=YD(ED),VD=YD(ED);YD(ED);const eD=ED.readBits(1);let bD=0;for(let DD=eD?0:aD;DD<=aD;DD++)YD(ED),bD=YD(ED),YD(ED);YD(ED),YD(ED),YD(ED),YD(ED),YD(ED),YD(ED),ED.readBits(1)&&ED.readBits(1)&&pE(ED),ED.skipBits(1),ED.skipBits(1),ED.readBits(1)&&(ED.skipBits(4),ED.skipBits(4),YD(ED),YD(ED),ED.skipBits(1));const WD=YD(ED);if(gE(ED,WD),ED.readBits(1)){const DD=YD(ED);for(let aD=0;aD<DD;aD++)YD(ED),ED.skipBits(1)}ED.skipBits(1),ED.skipBits(1);let wD=2,MD=2,AD=2,PD=0,ND=0,GD={num:1,den:1};if(ED.readBits(1)){const DD=OE(ED,aD);GD=DD.pixelAspectRatio,wD=DD.colourPrimaries,MD=DD.transferCharacteristics,AD=DD.matrixCoefficients,PD=DD.fullRangeFlag,ND=DD.minSpatialSegmentationIdc}return{displayWidth:CD,displayHeight:FD,pixelAspectRatio:GD,colourPrimaries:wD,transferCharacteristics:MD,matrixCoefficients:AD,fullRangeFlag:PD,maxDecFrameBuffering:bD+1,spsMaxSubLayersMinus1:aD,spsTemporalIdNestingFlag:cD,generalProfileSpace:mD,generalTierFlag:kD,generalProfileIdc:TD,generalProfileCompatibilityFlags:vD,generalConstraintIndicatorFlags:nD,generalLevelIdc:sD,chromaFormatIdc:ID,bitDepthLumaMinus8:jD,bitDepthChromaMinus8:VD,minSpatialSegmentationIdc:ND}}catch(ED){return QE._error("Error parsing HEVC SPS:",ED),null}})(aD[0]);if(!kD)return null;let TD=0;if(cD.length>0){const DD=cD[0],ED=new ME(LE(DD));ED.skipBits(16),YD(ED),YD(ED),ED.skipBits(1),ED.skipBits(1),ED.skipBits(3),ED.skipBits(1),ED.skipBits(1),YD(ED),YD(ED),UD(ED),ED.skipBits(1),ED.skipBits(1),ED.readBits(1)&&YD(ED),UD(ED),UD(ED),ED.skipBits(1),ED.skipBits(1),ED.skipBits(1),ED.skipBits(1);const aD=ED.readBits(1),mD=ED.readBits(1);TD=aD||mD?aD&&!mD?2:!aD&&mD?3:0:0}const vD=[...ED.length?[{arrayCompleteness:1,nalUnitType:RE.VPS_NUT,nalUnits:ED}]:[],...aD.length?[{arrayCompleteness:1,nalUnitType:RE.SPS_NUT,nalUnits:aD}]:[],...cD.length?[{arrayCompleteness:1,nalUnitType:RE.PPS_NUT,nalUnits:cD}]:[],...mD.length?[{arrayCompleteness:1,nalUnitType:hE(mD[0][0]),nalUnits:mD}]:[]];return{configurationVersion:1,generalProfileSpace:kD.generalProfileSpace,generalTierFlag:kD.generalTierFlag,generalProfileIdc:kD.generalProfileIdc,generalProfileCompatibilityFlags:kD.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:kD.generalConstraintIndicatorFlags,generalLevelIdc:kD.generalLevelIdc,minSpatialSegmentationIdc:kD.minSpatialSegmentationIdc,parallelismType:TD,chromaFormatIdc:kD.chromaFormatIdc,bitDepthLumaMinus8:kD.bitDepthLumaMinus8,bitDepthChromaMinus8:kD.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:kD.spsMaxSubLayersMinus1+1,temporalIdNested:kD.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:vD}}catch(ED){return QE._error("Error building HEVC Decoder Configuration Record:",ED),null}},UE=(DD,ED)=>{const aD=DD.readBits(2),cD=DD.readBits(1),mD=DD.readBits(5);let kD=0;for(let ID=0;ID<32;ID++)kD=kD<<1|DD.readBits(1);const TD=new Uint8Array(6);for(let ID=0;ID<6;ID++)TD[ID]=DD.readBits(8);const vD=DD.readBits(8),nD=[],sD=[];for(let ID=0;ID<ED;ID++)nD.push(DD.readBits(1)),sD.push(DD.readBits(1));if(ED>0)for(let ID=ED;ID<8;ID++)DD.skipBits(2);for(let ID=0;ID<ED;ID++)nD[ID]&&DD.skipBits(88),sD[ID]&&DD.skipBits(8);return{general_profile_space:aD,general_tier_flag:cD,general_profile_idc:mD,general_profile_compatibility_flags:kD,general_constraint_indicator_flags:TD,general_level_idc:vD}},pE=DD=>{for(let ED=0;ED<4;ED++)for(let aD=0;aD<(3===ED?2:6);aD++){if(DD.readBits(1)){const aD=Math.min(64,1<<4+(ED<<1));ED>1&&UD(DD);for(let ED=0;ED<aD;ED++)UD(DD)}else YD(DD)}},gE=(DD,ED)=>{const aD=[];for(let cD=0;cD<ED;cD++)aD[cD]=ZE(DD,cD,ED,aD)},ZE=(DD,ED,aD,cD)=>{let mD=0,kD=0,TD=0;if(0!==ED&&(kD=DD.readBits(1)),kD){if(ED===aD){TD=ED-(YD(DD)+1)}else TD=ED-1;DD.readBits(1),YD(DD);const kD=cD[TD]??0;for(let ED=0;ED<=kD;ED++){DD.readBits(1)||DD.readBits(1)}mD=cD[TD]}else{const ED=YD(DD),aD=YD(DD);for(let cD=0;cD<ED;cD++)YD(DD),DD.readBits(1);for(let cD=0;cD<aD;cD++)YD(DD),DD.readBits(1);mD=ED+aD}return mD},OE=(DD,ED)=>{let aD=2,cD=2,mD=2,kD=0,TD=0,vD={num:1,den:1};if(DD.readBits(1)){const ED=DD.readBits(8);if(255===ED)vD={num:DD.readBits(16),den:DD.readBits(16)};else{const DD=zE[ED];DD&&(vD=DD)}}return DD.readBits(1)&&DD.readBits(1),DD.readBits(1)&&(DD.readBits(3),kD=DD.readBits(1),DD.readBits(1)&&(aD=DD.readBits(8),cD=DD.readBits(8),mD=DD.readBits(8))),DD.readBits(1)&&(YD(DD),YD(DD)),DD.readBits(1),DD.readBits(1),DD.readBits(1),DD.readBits(1)&&(YD(DD),YD(DD),YD(DD),YD(DD)),DD.readBits(1)&&(DD.readBits(32),DD.readBits(32),DD.readBits(1)&&YD(DD),DD.readBits(1)&&dE(DD,!0,ED)),DD.readBits(1)&&(DD.readBits(1),DD.readBits(1),DD.readBits(1),TD=YD(DD),YD(DD),YD(DD),YD(DD),YD(DD)),{pixelAspectRatio:vD,colourPrimaries:aD,transferCharacteristics:cD,matrixCoefficients:mD,fullRangeFlag:kD,minSpatialSegmentationIdc:TD}},dE=(DD,ED,aD)=>{let cD=!1,mD=!1,kD=!1;ED&&(cD=1===DD.readBits(1),mD=1===DD.readBits(1),(cD||mD)&&(kD=1===DD.readBits(1),kD&&(DD.readBits(8),DD.readBits(5),DD.readBits(1),DD.readBits(5)),DD.readBits(4),DD.readBits(4),kD&&DD.readBits(4),DD.readBits(5),DD.readBits(5),DD.readBits(5)));for(let TD=0;TD<=aD;TD++){let ED=!0;1===DD.readBits(1)||(ED=1===DD.readBits(1));let aD=!1;ED?YD(DD):aD=1===DD.readBits(1);let TD=1;if(!aD){TD=YD(DD)+1}cD&&Da(DD,TD,kD),mD&&Da(DD,TD,kD)}},Da=(DD,ED,aD)=>{for(let cD=0;cD<ED;cD++)YD(DD),YD(DD),aD&&(YD(DD),YD(DD)),DD.readBits(1)};var Ea;!function(DD){DD[DD.audAllowed=0]="audAllowed",DD[DD.beforeFirstVcl=1]="beforeFirstVcl",DD[DD.afterFirstVcl=2]="afterFirstVcl",DD[DD.eoBitstreamAllowed=3]="eoBitstreamAllowed",DD[DD.noMoreDataAllowed=4]="noMoreDataAllowed"}(Ea||(Ea={}));const aa=DD=>{const ED=gD(DD),aD=ED.getUint8(9),cD=ED.getUint16(10,!0),mD=ED.getUint32(12,!0),kD=ED.getInt16(16,!0),TD=ED.getUint8(18);let vD=null;return TD&&(vD=DD.subarray(19,21+aD)),{outputChannelCount:aD,preSkip:cD,inputSampleRate:mD,outputGain:kD,channelMappingFamily:TD,channelMappingTable:vD}};var ca;!function(DD){DD[DD.STREAMINFO=0]="STREAMINFO",DD[DD.VORBIS_COMMENT=4]="VORBIS_COMMENT",DD[DD.PICTURE=6]="PICTURE"}(ca||(ca={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const ma=[1,2,3,6],ka=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Ta=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],va=[16,16,20,20,0,24,24,0],na=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],sa=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Ia=[32e3,44100,48e3,0],ua=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],ya=[512,1024,2048,4096],Sa=DD=>{const ED=Ca(DD),aD=gD(DD);let cD=ED?4*Math.ceil(ED.frameSize/4):0,mD=null;for(;cD+4<=DD.length&&1683496997===aD.getUint32(cD);){const ED=Fa(DD.subarray(cD));if(!ED)break;mD??=ED,cD+=ED.frameSize}if(ED)return{frameSize:mD?cD:ED.frameSize,sampleRate:ED.sampleRate,numberOfChannels:ED.numberOfChannels,sampleCount:ED.sampleCount,channelLayout:ED.channelLayout,pcmResolution:ED.pcmResolution,bitRate:ED.bitRate,core:ED,hasExtensions:null!==mD};if(!mD?.asset)return null;const{asset:kD}=mD;return{frameSize:cD,sampleRate:kD.sampleRate,numberOfChannels:kD.numberOfChannels,sampleCount:kD.sampleCount,channelLayout:kD.channelLayout,pcmResolution:kD.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Ca=DD=>{if(DD.length<18)return null;if(127!==DD[0]||254!==DD[1]||128!==DD[2]||1!==DD[3])return null;const ED=new ME(DD);if(ED.skipBits(32),ED.skipBits(1),31!==ED.readBits(5))return null;const aD=ED.readBits(1),cD=ED.readBits(7)+1;if(cD%8!==0)return null;const mD=ED.readBits(14)+1;if(mD<96)return null;const kD=ED.readBits(6);if(kD>=na.length)return null;const TD=ka[ED.readBits(4)];if(0===TD)return null;const vD=Ta[ED.readBits(5)];if(0!==ED.readBits(1))return null;ED.skipBits(4),ED.skipBits(5);const nD=ED.readBits(2);if(3===nD)return null;ED.skipBits(1),aD&&ED.skipBits(16),ED.skipBits(7);const sD=va[ED.readBits(3)];if(0===sD)return null;const ID=0!==nD;return{frameSize:mD,sampleRate:TD,numberOfChannels:na[kD]+(ID?1:0),sampleCount:32*cD,channelLayout:sa[kD]|(ID?8:0),amode:kD,lfePresent:ID,bitRate:vD,pcmResolution:sD}},Fa=DD=>{if(DD.length<10)return null;if(100!==DD[0]||88!==DD[1]||32!==DD[2]||37!==DD[3])return null;const ED=new ME(DD);ED.skipBits(32),ED.skipBits(8);const aD=ED.readBits(2),cD=ED.readBits(1),mD=8+4*cD,kD=16+4*cD;ED.skipBits(mD);const TD=ED.readBits(kD)+1,vD={frameSize:TD,asset:null};if(!ED.readBits(1))return vD;const nD=Ia[ED.readBits(2)],sD=512*(ED.readBits(3)+1);ED.readBits(1)&&ED.skipBits(36);const ID=ED.readBits(3)+1,uD=ED.readBits(3)+1,yD=[];for(let VD=0;VD<ID;VD++)yD.push(ED.readBits(aD+1));for(const VD of yD)ED.skipBits(8*sE(VD));if(ED.readBits(1)){ED.skipBits(2);const DD=ED.readBits(2)+1<<2,aD=ED.readBits(2)+1;ED.skipBits(aD*DD)}for(let VD=0;VD<uD;VD++)ED.skipBits(kD);ED.skipBits(9),ED.skipBits(3),ED.readBits(1)&&ED.skipBits(4),ED.readBits(1)&&ED.skipBits(24),ED.readBits(1)&&ED.skipBits(8*(ED.readBits(10)+1));const SD=ED.readBits(5)+1,CD=ua[ED.readBits(4)],FD=ED.readBits(8)+1;let jD=0;if(ED.readBits(1)&&(FD>2&&ED.skipBits(1),FD>6&&ED.skipBits(1),ED.readBits(1))){const DD=ED.readBits(2)+1<<2;jD=ED.readBits(DD)}return 0===nD||ED.getBitsLeft()<0?vD:{frameSize:TD,asset:{sampleRate:CD,numberOfChannels:FD,sampleCount:Math.round(sD*CD/nD),channelLayout:jD,pcmResolution:SD}}},ja=DD=>{const ED=new Uint8Array(20),aD=gD(ED);aD.setUint32(0,DD.sampleRate),aD.setUint32(4,DD.bitRate),aD.setUint32(8,DD.bitRate),ED[12]=DD.pcmResolution;const cD=DD.core&&!DD.hasExtensions?1:0,mD=new ME(ED);return mD.seekToByte(13),mD.writeBits(2,Math.max(ya.indexOf(DD.sampleCount),0)),mD.writeBits(5,cD),mD.writeBits(1,DD.core?.lfePresent?1:0),mD.writeBits(6,DD.core?.amode??0),mD.writeBits(14,DD.core?DD.core.frameSize-1:0),mD.writeBits(1,0),mD.writeBits(3,0),mD.writeBits(16,DD.channelLayout),mD.writeBits(1,0),mD.writeBits(1,0),mD.writeBits(1,0),mD.writeBits(5,0),ED},Va=["avc","hevc","vp9","av1","vp8","prores"],ea=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],ba=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],Wa=[...ba,...ea],wa=["webvtt"],Ma=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Aa=["ap4x","ap4h","apch","apcn","apcs","apco"],Pa=["dtsc","dtsh","dtsl","dtse"],Na=DD=>{const ED=DD.split("."),aD=Number(ED[1]),cD=ED[2],mD=(aD<<5)+Number(cD.slice(0,-1)),kD="H"===cD.slice(-1)?1:0,TD=Number(ED[3]);return[129,mD,(kD<<7)+((8===TD?0:1)<<6)+((12===TD?1:0)<<5)+((ED[4]?Number(ED[4]):0)<<4)+((ED[5]?Number(ED[5][0]):1)<<3)+((ED[5]?Number(ED[5][1]):1)<<2)+(ED[5]?Number(ED[5][2]):0),0]},Ga=/^pcm-([usf])(\\d+)(be)?$/,ta=DD=>{if(oD(ea.includes(DD)),"ulaw"===DD)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===DD)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const ED=Ga.exec(DD);let aD;oD(ED),aD="u"===ED[1]?"unsigned":"s"===ED[1]?"signed":"float";return{dataType:aD,sampleSize:Number(ED[2])/8,littleEndian:"be"!==ED[3],silentValue:"pcm-u8"===DD?128:0}},Ka=DD=>DD.startsWith("avc1")||DD.startsWith("avc3")?"avc":DD.startsWith("hev1")||DD.startsWith("hvc1")?"hevc":"vp8"===DD?"vp8":DD.startsWith("vp09")?"vp9":DD.startsWith("av01")?"av1":Aa.includes(DD)?"prores":"mp3"===DD||"mp4a.69"===DD||"mp4a.6B"===DD||"mp4a.6b"===DD||"mp4a.40.34"===DD?"mp3":DD.startsWith("mp4a.40.")||"mp4a.67"===DD?"aac":"opus"===DD||"Opus"===DD?"opus":"vorbis"===DD?"vorbis":"flac"===DD?"flac":"ac-3"===DD||"ac3"===DD?"ac3":"ec-3"===DD||"eac3"===DD?"eac3":Pa.includes(DD)?"dts":"ulaw"===DD?"ulaw":"alaw"===DD?"alaw":Ga.test(DD)?DD:"webvtt"===DD?"webvtt":null,Ha=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Aa],Qa=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,ra=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,qa=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,Ba=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Ja=(DD,ED)=>{if(!DD)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof DD)throw new TypeError("Video chunk metadata must be an object.");if(!DD.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof DD.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof DD.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!Ha.some((ED=>DD.decoderConfig.codec.startsWith(ED))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(DD.decoderConfig.codedWidth)||DD.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(DD.decoderConfig.codedHeight)||DD.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==DD.decoderConfig.displayAspectWidth&&(!Number.isInteger(DD.decoderConfig.displayAspectWidth)||DD.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==DD.decoderConfig.displayAspectHeight&&(!Number.isInteger(DD.decoderConfig.displayAspectHeight)||DD.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==DD.decoderConfig.displayAspectWidth!==(void 0!==DD.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==DD.decoderConfig.description&&!cE(DD.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==DD.decoderConfig.colorSpace){const{colorSpace:ED}=DD.decoderConfig;if("object"!==typeof ED)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const aD=Object.keys(dD);if(null!=ED.primaries&&!aD.includes(ED.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${aD.join(", ")}.`);const cD=Object.keys(DE);if(null!=ED.transfer&&!cD.includes(ED.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${cD.join(", ")}.`);const mD=Object.keys(EE);if(null!=ED.matrix&&!mD.includes(ED.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${mD.join(", ")}.`);if(null!=ED.fullRange&&"boolean"!==typeof ED.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(DD.decoderConfig.codec.startsWith("avc1")||DD.decoderConfig.codec.startsWith("avc3")){if(!Qa.test(DD.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(DD.decoderConfig.codec.startsWith("hev1")||DD.decoderConfig.codec.startsWith("hvc1")){if(!ra.test(DD.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(DD.decoderConfig.codec.startsWith("vp8")){if("vp8"!==DD.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(DD.decoderConfig.codec.startsWith("vp09")){if(!qa.test(DD.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(DD.decoderConfig.codec.startsWith("av01")){if(!Ba.test(DD.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Aa.some((ED=>DD.decoderConfig.codec.startsWith(ED)))&&!Aa.some((ED=>DD.decoderConfig.codec===ED)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Aa.join(", ")}.`);if(null!==ED&&Ka(DD.decoderConfig.codec)!==ED)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${DD.decoderConfig.codec}\' does not fit to the track codec \'${ED}\'.`)},Ra=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],Xa=(DD,ED)=>{if(!DD)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof DD)throw new TypeError("Audio chunk metadata must be an object.");if(!DD.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof DD.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof DD.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!Ra.some((ED=>DD.decoderConfig.codec.startsWith(ED))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(DD.decoderConfig.sampleRate)||DD.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(DD.decoderConfig.numberOfChannels)||DD.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==DD.decoderConfig.description&&!cE(DD.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(DD.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==DD.decoderConfig.codec&&"mp4a.6B"!==DD.decoderConfig.codec&&"mp4a.6b"!==DD.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(DD.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(DD.decoderConfig.codec.startsWith("mp3")||DD.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==DD.decoderConfig.codec&&"mp4a.69"!==DD.decoderConfig.codec&&"mp4a.6B"!==DD.decoderConfig.codec&&"mp4a.6b"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(DD.decoderConfig.codec.startsWith("opus")){if("opus"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(DD.decoderConfig.description&&DD.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(DD.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!DD.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(DD.decoderConfig.codec.startsWith("flac")){if("flac"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const ED=42;if(!DD.decoderConfig.description||DD.decoderConfig.description.byteLength<ED)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(DD.decoderConfig.codec.startsWith("ac-3")||DD.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(DD.decoderConfig.codec.startsWith("ec-3")||DD.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==DD.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(DD.decoderConfig.codec.startsWith("dts")){if(!Pa.includes(DD.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Pa.join(", ")}.`)}else if((DD.decoderConfig.codec.startsWith("pcm")||DD.decoderConfig.codec.startsWith("ulaw")||DD.decoderConfig.codec.startsWith("alaw"))&&!ea.includes(DD.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${ea.join(", ")}).`);if(null!==ED&&Ka(DD.decoderConfig.codec)!==ED)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${DD.decoderConfig.codec}\' does not fit to the track codec \'${ED}\'.`)},oa=DD=>{if(!DD)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof DD)throw new TypeError("Subtitle metadata must be an object.");if(!DD.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof DD.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof DD.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var La;!function(DD){DD[DD.FrameCount=1]="FrameCount",DD[DD.FileSize=2]="FileSize",DD[DD.Toc=4]="Toc"}(La||(La={}));class xa{constructor(DD,ED,aD,cD,mD){this.bytes=DD,this.view=ED,this.offset=aD,this.start=cD,this.end=mD,this.bufferPos=cD-aD}static tempFromBytes(DD){return new xa(DD,gD(DD),0,0,DD.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(DD){this.bufferPos=DD-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(DD){this.bufferPos+=DD}slice(DD){let ED=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-DD;if(DD<this.start||DD+ED>this.end)throw new RangeError("Slicing outside of original slice.");return new xa(this.bytes,this.view,this.offset,DD,DD+ED)}}const ia=(DD,ED)=>{if(DD.filePos<DD.start||DD.filePos+ED>DD.end)throw new RangeError(`Tried reading [${DD.filePos}, ${DD.filePos+ED}), but slice is [${DD.start}, ${DD.end}). This is likely an internal error, please report it alongside the file that caused it.`)},za=(DD,ED)=>{ia(DD,ED);const aD=DD.bytes.subarray(DD.bufferPos,DD.bufferPos+ED);return DD.bufferPos+=ED,aD};var fa,la;!function(DD){DD[DD.Unsynchronisation=128]="Unsynchronisation",DD[DD.ExtendedHeader=64]="ExtendedHeader",DD[DD.ExperimentalIndicator=32]="ExperimentalIndicator",DD[DD.Footer=16]="Footer"}(fa||(fa={})),function(DD){DD[DD.ISO_8859_1=0]="ISO_8859_1",DD[DD.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",DD[DD.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",DD[DD.UTF_8=3]="UTF_8"}(la||(la={}));class ha{constructor(DD){this.mutex=new mE,this.trackTimestampInfo=new WeakMap,this.output=DD}onTrackClose(DD){}validateTimestamp(DD,ED,aD){let cD=this.trackTimestampInfo.get(DD);if(cD){if(aD&&(cD.maxTimestampBeforeLastKeyPacket=cD.maxTimestamp),null!==cD.maxTimestampBeforeLastKeyPacket&&ED<cD.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${ED}s, but largest timestamp is ${cD.maxTimestampBeforeLastKeyPacket}s.`);cD.maxTimestamp=Math.max(cD.maxTimestamp,ED)}else{if(!aD)throw new Error("First packet must be a key packet.");cD={maxTimestamp:ED,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(DD,cD)}}}const Ya=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const Ua=DD=>{const ED=Math.floor(DD/36e5),aD=Math.floor(DD%36e5/6e4),cD=Math.floor(DD%6e4/1e3),mD=DD%1e3;return ED.toString().padStart(2,"0")+":"+aD.toString().padStart(2,"0")+":"+cD.toString().padStart(2,"0")+"."+mD.toString().padStart(3,"0")};class pa{constructor(DD){this.writer=DD,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(DD){this.helperView.setUint32(0,DD,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(DD){this.helperView.setUint32(0,Math.floor(DD/2**32),!1),this.helperView.setUint32(4,DD,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(DD){for(let ED=0;ED<DD.length;ED++)this.helperView.setUint8(ED%8,DD.charCodeAt(ED)),ED%8===7&&this.writer.write(this.helper);DD.length%8!==0&&this.writer.write(this.helper.subarray(0,DD.length%8))}writeBox(DD){if(this.offsets.set(DD,this.writer.getPos()),DD.contents&&!DD.children)this.writeBoxHeader(DD,DD.size??DD.contents.byteLength+8),this.writer.write(DD.contents);else{const ED=this.writer.getPos();if(this.writeBoxHeader(DD,0),DD.contents&&this.writer.write(DD.contents),DD.children)for(const mD of DD.children)mD&&this.writeBox(mD);const aD=this.writer.getPos(),cD=DD.size??aD-ED;this.writer.seek(ED),this.writeBoxHeader(DD,cD),this.writer.seek(aD)}}writeBoxHeader(DD,ED){this.writeU32(DD.largeSize?1:ED),this.writeAscii(DD.type),DD.largeSize&&this.writeU64(ED)}measureBoxHeader(DD){return 8+(DD.largeSize?8:0)}patchBox(DD){const ED=this.offsets.get(DD);oD(void 0!==ED);const aD=this.writer.getPos();this.writer.seek(ED),this.writeBox(DD),this.writer.seek(aD)}measureBox(DD){if(DD.contents&&!DD.children){return this.measureBoxHeader(DD)+DD.contents.byteLength}{let ED=this.measureBoxHeader(DD);if(DD.contents&&(ED+=DD.contents.byteLength),DD.children)for(const aD of DD.children)aD&&(ED+=this.measureBox(aD));return ED}}}const ga=new Uint8Array(8),Za=new DataView(ga.buffer),Oa=DD=>[(DD%256+256)%256],da=DD=>(Za.setUint16(0,DD,!1),[ga[0],ga[1]]),Dc=DD=>(Za.setInt16(0,DD,!1),[ga[0],ga[1]]),Ec=DD=>(Za.setUint32(0,DD,!1),[ga[1],ga[2],ga[3]]),ac=DD=>(Za.setUint32(0,DD,!1),[ga[0],ga[1],ga[2],ga[3]]),cc=DD=>(Za.setInt32(0,DD,!1),[ga[0],ga[1],ga[2],ga[3]]),mc=DD=>(Za.setUint32(0,Math.floor(DD/2**32),!1),Za.setUint32(4,DD,!1),[ga[0],ga[1],ga[2],ga[3],ga[4],ga[5],ga[6],ga[7]]),kc=DD=>(Za.setInt32(0,Math.floor(DD/2**32),!1),Za.setUint32(4,DD,!1),[ga[0],ga[1],ga[2],ga[3],ga[4],ga[5],ga[6],ga[7]]),Tc=DD=>(Za.setInt16(0,256*DD,!1),[ga[0],ga[1]]),vc=DD=>(Za.setInt32(0,65536*DD,!1),[ga[0],ga[1],ga[2],ga[3]]),nc=DD=>(Za.setInt32(0,2**30*DD,!1),[ga[0],ga[1],ga[2],ga[3]]),sc=(DD,ED)=>{const aD=[];let cD=DD;do{let DD=127&cD;cD>>=7,aD.length>0&&(DD|=128),aD.push(DD),void 0!==ED&&ED--}while(cD>0||ED);return aD.reverse()},Ic=function(DD){let ED=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const aD=Array(DD.length).fill(null).map(((ED,aD)=>DD.charCodeAt(aD)));return ED&&aD.push(0),aD},uc=DD=>[vc(DD[0]),vc(DD[1]),nc(DD[2]),vc(DD[3]),vc(DD[4]),nc(DD[5]),vc(DD[6]),vc(DD[7]),nc(DD[8])],yc=(DD,ED,aD)=>({type:DD,contents:ED&&new Uint8Array(ED.flat(10)),children:aD}),Sc=(DD,ED,aD,cD,mD)=>yc(DD,[Oa(ED),Ec(aD),cD??[]],mD),Cc=()=>yc("styp",[Ic("iso5"),ac(0),Ic("iso5"),Ic("iso6"),Ic("mp41"),Ic("cmfc"),Ic("dash")]),Fc=(DD,ED)=>{const aD=Math.max(0,DD.minWrittenTimestamp);let cD=Math.max(0,DD.maxWrittenEndTimestamp-aD);return Number.isFinite(cD)||(cD=0),Sc("sidx",1,0,[ac(1),ac(Ym),mc(pm(aD,Ym)),mc(0),da(0),da(1),ac(2147483647&ED),ac(pm(cD,Ym)),ac(0)])},jc=DD=>({type:"mdat",largeSize:DD}),Vc=DD=>yc("moov",void 0,[ec(DD.creationTime,DD.trackDatas),...DD.trackDatas.map((ED=>bc(ED,DD.creationTime))),DD.isFragmented?Tm(DD.trackDatas):null,wm(DD)]),ec=(DD,ED)=>{const aD=Math.max(0,...ED.map((DD=>Math.max(0,pm(gm(DD),Ym)+pm(DD.startTimestampOffset??0,Ym))))),cD=Math.max(0,...ED.map((DD=>DD.track.id)))+1,mD=!hD(DD)||!hD(aD),kD=mD?mc:ac;return Sc("mvhd",+mD,0,[kD(DD),kD(DD),ac(Ym),kD(aD),vc(1),Tc(1),Array(10).fill(0),uc(xD),Array(24).fill(0),ac(cD)])},bc=(DD,ED)=>{const aD=Um(DD),cD=null!==DD.startTimestampOffset&&0!==DD.startTimestampOffset;return yc("trak",void 0,[Wc(DD,ED),cD?wc(DD):null,Mc(DD,ED),void 0!==aD.name?yc("udta",void 0,[yc("name",[...OD.encode(aD.name)])]):null])},Wc=(DD,ED)=>{const aD=Math.max(0,pm(gm(DD),Ym)+pm(DD.startTimestampOffset??0,Ym)),cD=!hD(ED)||!hD(aD),mD=cD?mc:ac;let kD;if("video"===DD.type&&DD.track.metadata.transformationMatrix)kD=DD.track.metadata.transformationMatrix;else if("video"===DD.type){const{rotation:ED,flip:aD}=DD.track.metadata;kD=((DD,ED,aD)=>{const[cD,mD,,kD,TD]=DD,vD=Math.abs(cD)*ED+Math.abs(kD)*aD,nD=Math.abs(mD)*ED+Math.abs(TD)*aD;return fD(fD(zD(-ED/2,-aD/2),DD),zD(vD/2,nD/2))})(fD(iD(ED??0),[aD?-1:1,0,0,0,1,0,0,0,1]),DD.info.width,DD.info.height)}else kD=xD;let TD=2;!1!==DD.track.metadata.disposition?.default&&(TD|=1);const vD="video"===DD.type?0:"audio"===DD.type?1:"subtitle"===DD.type?2:TE(DD);return Sc("tkhd",+cD,TD,[mD(ED),mD(ED),ac(DD.track.id),ac(0),mD(aD),Array(8).fill(0),da(0),da(vD),Tc("audio"===DD.type?1:0),da(0),uc(kD),vc("video"===DD.type?DD.info.width:0),vc("video"===DD.type?DD.info.height:0)])},wc=DD=>{const ED=DD.startTimestampOffset;if(oD(null!==ED),ED>0){const aD=pm(ED,Ym),cD=pm(gm(DD),Ym),mD=!hD(aD)||!hD(cD),kD=mD?mc:ac,TD=mD?kc:cc;return yc("edts",void 0,[Sc("elst",mD?1:0,0,[ac(2),kD(aD),TD(-1),vc(1),kD(cD),TD(0),vc(1)])])}{const cD=pm(-ED,DD.timescale),mD=Math.max(0,pm(gm(DD),Ym)+pm(ED,Ym)),kD=!((aD=cD)>=-(2**31)&&aD<2**31)||!hD(mD),TD=kD?mc:ac,vD=kD?kc:cc;return yc("edts",void 0,[Sc("elst",kD?1:0,0,[ac(1),TD(mD),vD(cD),vc(1)])])}var aD},Mc=(DD,ED)=>yc("mdia",void 0,[Ac(DD,ED),Gc(!0,Pc[DD.type],Nc[DD.type]),tc(DD)]),Ac=(DD,ED)=>{const aD=pm(gm(DD),DD.timescale),cD=!hD(ED)||!hD(aD),mD=cD?mc:ac;return Sc("mdhd",+cD,0,[mD(ED),mD(ED),ac(DD.timescale),mD(aD),da(Rm(DD.track.metadata.languageCode??nE)),da(0)])},Pc={video:"vide",audio:"soun",subtitle:"text"},Nc={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Gc=function(DD,ED,aD){let cD=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Sc("hdlr",0,0,[DD?Ic("mhlr"):ac(0),Ic(ED),Ic(cD),ac(0),ac(0),Ic(aD,!0)])},tc=DD=>yc("minf",void 0,[Kc[DD.type](),Hc(),qc(DD)]),Kc={video:()=>Sc("vmhd",0,1,[da(0),da(0),da(0),da(0)]),audio:()=>Sc("smhd",0,0,[da(0),da(0)]),subtitle:()=>Sc("nmhd",0,0)},Hc=()=>yc("dinf",void 0,[Qc()]),Qc=()=>Sc("dref",0,0,[ac(1)],[rc()]),rc=()=>Sc("url ",0,1),qc=DD=>{const ED=DD.compositionTimeOffsetTable.length>1||DD.compositionTimeOffsetTable.some((DD=>0!==DD.sampleCompositionTimeOffset));return yc("stbl",void 0,[Bc(DD),dc(DD),ED?mm(DD):null,ED?km(DD):null,Em(DD),am(DD),cm(DD),Dm(DD)])},Bc=DD=>{let ED;if("video"===DD.type)ED=Jc(Hm(DD.track.source._codec,DD.info.decoderConfig.codec),DD);else if("audio"===DD.type){const aD=rm(DD.track.source._codec,DD.info.decoderConfig.codec,DD.muxer.isQuickTime);oD(aD),ED=xc(aD,DD)}else"subtitle"===DD.type&&(ED=Oc(Bm[DD.track.source._codec],DD));return oD(ED),Sc("stsd",0,0,[ac(1)],[ED])},Jc=(DD,ED)=>yc(DD,[Array(6).fill(0),da(1),da(0),da(0),Array(12).fill(0),da(ED.info.width),da(ED.info.height),ac(4718592),ac(4718592),ac(0),da(1),Oa(18),Ic(BE),Array(13).fill(0),da(ED.info.hasAlphaChannel?32:24),Dc(65535)],[Qm[ED.track.source._codec]?.(ED)??null,Xc(ED),aE(ED.info.decoderConfig.colorSpace)?null:oc(ED),Rc(ED)]),Rc=DD=>0===DD.avgBitrate&&0===DD.maxBitrate?null:yc("btrt",[ac(0),ac(DD.maxBitrate),ac(DD.avgBitrate)]),Xc=DD=>DD.info.pixelAspectRatio.num===DD.info.pixelAspectRatio.den?null:yc("pasp",[ac(DD.info.pixelAspectRatio.num),ac(DD.info.pixelAspectRatio.den)]),oc=DD=>{const ED=DD.info.decoderConfig.colorSpace;return yc("colr",[Ic(DD.muxer.isQuickTime?"nclc":"nclx"),da(null!=ED?.primaries?dD[ED.primaries]:2),da(null!=ED?.transfer?DE[ED.transfer]:2),da(null!=ED?.matrix?EE[ED.matrix]:2),DD.muxer.isQuickTime?[]:Oa((ED?.fullRange?1:0)<<7)])},Lc=DD=>{if(!DD.info.decoderConfig)return null;const ED=DD.info.decoderConfig,aD=ED.codec.split("."),cD=Number(aD[1]),mD=Number(aD[2]),kD=(Number(aD[3])<<4)+((aD[4]?Number(aD[4]):1)<<1)+(aD[8]?Number(aD[8]):Number(ED.colorSpace?.fullRange??0)),TD=aD[5]?Number(aD[5]):ED.colorSpace?.primaries?dD[ED.colorSpace.primaries]:1,vD=aD[6]?Number(aD[6]):ED.colorSpace?.transfer?DE[ED.colorSpace.transfer]:1,nD=aD[7]?Number(aD[7]):ED.colorSpace?.matrix?EE[ED.colorSpace.matrix]:1;return Sc("vpcC",1,0,[Oa(cD),Oa(mD),Oa(kD),Oa(TD),Oa(vD),Oa(nD),da(0)])},xc=(DD,ED)=>{let aD,cD=0,mD=16;const kD=ea.includes(ED.track.source._codec);if(kD){const DD=ED.track.source._codec,{sampleSize:aD}=ta(DD);mD=8*aD,mD>16&&(cD=1)}if(ED.muxer.isQuickTime&&(cD=1),0===cD)aD=[Array(6).fill(0),da(1),da(cD),da(0),ac(0),da(ED.info.numberOfChannels),da(mD),da(0),da(0),da(ED.info.sampleRate<65536?ED.info.sampleRate:0),da(0)];else{const DD=kD?0:-2;aD=[Array(6).fill(0),da(1),da(cD),da(0),ac(0),da(ED.info.numberOfChannels),da(Math.min(mD,16)),Dc(DD),da(0),da(ED.info.sampleRate<65536?ED.info.sampleRate:0),da(0),kD?[ac(1),ac(mD/8),ac(ED.info.numberOfChannels*mD/8)]:[ac(0),ac(0),ac(0)],ac(2)]}return yc(DD,aD,[qm(ED.track.source._codec,ED.muxer.isQuickTime)?.(ED)??null,Rc(ED)])},ic=DD=>{let ED;switch(DD.track.source._codec){case"aac":ED=64;break;case"mp3":ED=107;break;case"vorbis":ED=221;break;default:throw new Error(`Unhandled audio codec: ${DD.track.source._codec}`)}let aD=[...Oa(ED),...Oa(21),...Ec(0),...ac(DD.maxBitrate),...ac(DD.avgBitrate)];if(DD.info.decoderConfig.description){const ED=pD(DD.info.decoderConfig.description);aD=[...aD,...Oa(5),...sc(ED.byteLength),...ED]}return aD=[...da(1),...Oa(0),...Oa(4),...sc(aD.length),...aD,...Oa(6),...Oa(1),...Oa(2)],aD=[...Oa(3),...sc(aD.length),...aD],Sc("esds",0,0,aD)},zc=DD=>yc("wave",void 0,[fc(DD),lc(DD),yc("\\0\\0\\0\\0")]),fc=DD=>yc("frma",[Ic(rm(DD.track.source._codec,DD.info.decoderConfig.codec,DD.muxer.isQuickTime))]),lc=DD=>{const{littleEndian:ED}=ta(DD.track.source._codec);return yc("enda",[da(+ED)])},hc=DD=>{let ED=DD.info.numberOfChannels,aD=3840,cD=DD.info.sampleRate,mD=0,kD=0,TD=new Uint8Array(0);const vD=DD.info.decoderConfig?.description;if(vD){oD(vD.byteLength>=18);const DD=pD(vD),nD=aa(DD);ED=nD.outputChannelCount,aD=nD.preSkip,cD=nD.inputSampleRate,mD=nD.outputGain,kD=nD.channelMappingFamily,nD.channelMappingTable&&(TD=nD.channelMappingTable)}return yc("dOps",[Oa(0),Oa(ED),da(aD),ac(cD),Dc(mD),Oa(kD),...TD])},Yc=DD=>{const ED=DD.info.decoderConfig?.description;oD(ED);const aD=pD(ED);return Sc("dfLa",0,0,[...aD.subarray(4)])},Uc=DD=>{const{littleEndian:ED,sampleSize:aD}=ta(DD.track.source._codec);return Sc("pcmC",0,0,[Oa(+ED),Oa(8*aD)])},pc=DD=>{oD(DD.info.primingPacket);const ED=(DD=>{if(DD.length<7)return null;if(11!==DD[0]||119!==DD[1])return null;const ED=new ME(DD);ED.skipBits(16),ED.skipBits(16);const aD=ED.readBits(2);if(3===aD)return null;const cD=ED.readBits(6),mD=ED.readBits(5);if(mD>8)return null;const kD=ED.readBits(3),TD=ED.readBits(3);return 0!==(1&TD)&&1!==TD&&ED.skipBits(2),0!==(4&TD)&&ED.skipBits(2),2===TD&&ED.skipBits(2),{fscod:aD,bsid:mD,bsmod:kD,acmod:TD,lfeon:ED.readBits(1),bitRateCode:Math.floor(cD/2)}})(DD.info.primingPacket.data);if(!ED)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const aD=new Uint8Array(3),cD=new ME(aD);return cD.writeBits(2,ED.fscod),cD.writeBits(5,ED.bsid),cD.writeBits(3,ED.bsmod),cD.writeBits(3,ED.acmod),cD.writeBits(1,ED.lfeon),cD.writeBits(5,ED.bitRateCode),cD.writeBits(5,0),yc("dac3",[...aD])},gc=DD=>{oD(DD.info.primingPacket);const ED=(DD=>{if(DD.length<6)return null;if(11!==DD[0]||119!==DD[1])return null;const ED=new ME(DD);ED.skipBits(16);const aD=ED.readBits(2);if(ED.skipBits(3),0!==aD&&2!==aD)return null;const cD=ED.readBits(11),mD=ED.readBits(2);let kD,TD=0;3===mD?(TD=ED.readBits(2),kD=3):kD=ED.readBits(2);const vD=ED.readBits(3),nD=ED.readBits(1),sD=ED.readBits(5);if(sD<11||sD>16)return null;const ID=ma[kD];let uD;return uD=mD<3?rE[mD]/1e3:qE[TD]/1e3,{dataRate:Math.round((cD+1)*uD/(16*ID)),substreams:[{fscod:mD,fscod2:TD,bsid:sD,bsmod:0,acmod:vD,lfeon:nD,numDepSub:0,chanLoc:0}]}})(DD.info.primingPacket.data);if(!ED)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let aD=16;for(const TD of ED.substreams)aD+=23,TD.numDepSub>0?aD+=9:aD+=1;const cD=Math.ceil(aD/8),mD=new Uint8Array(cD),kD=new ME(mD);kD.writeBits(13,ED.dataRate),kD.writeBits(3,ED.substreams.length-1);for(const TD of ED.substreams)kD.writeBits(2,TD.fscod),kD.writeBits(5,TD.bsid),kD.writeBits(1,0),kD.writeBits(1,0),kD.writeBits(3,TD.bsmod),kD.writeBits(3,TD.acmod),kD.writeBits(1,TD.lfeon),kD.writeBits(3,0),kD.writeBits(4,TD.numDepSub),TD.numDepSub>0?kD.writeBits(9,TD.chanLoc):kD.writeBits(1,0);return yc("dec3",[...mD])},Zc=DD=>{oD(DD.info.primingPacket);const ED=Sa(DD.info.primingPacket.data);if(!ED)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return yc("ddts",[...ja(ED)])},Oc=(DD,ED)=>yc(DD,[Array(6).fill(0),da(1)],[Jm[ED.track.source._codec](ED),Rc(ED)]),dc=DD=>Sc("stts",0,0,[ac(DD.timeToSampleTable.length),DD.timeToSampleTable.map((DD=>[ac(DD.sampleCount),ac(DD.sampleDelta)]))]),Dm=DD=>{if(DD.samples.every((DD=>"key"===DD.type)))return null;const ED=[...DD.samples.entries()].filter((DD=>{let[,ED]=DD;return"key"===ED.type}));return Sc("stss",0,0,[ac(ED.length),ED.map((DD=>{let[ED]=DD;return ac(ED+1)}))])},Em=DD=>Sc("stsc",0,0,[ac(DD.compactlyCodedChunkTable.length),DD.compactlyCodedChunkTable.map((DD=>[ac(DD.firstChunk),ac(DD.samplesPerChunk),ac(1)]))]),am=DD=>{if("audio"===DD.type&&DD.info.requiresPcmTransformation){const{sampleSize:ED}=ta(DD.track.source._codec);return Sc("stsz",0,0,[ac(ED*DD.info.numberOfChannels),ac(DD.samples.reduce(((ED,aD)=>ED+pm(aD.duration,DD.timescale)),0))])}return Sc("stsz",0,0,[ac(0),ac(DD.samples.length),DD.samples.map((DD=>ac(DD.size)))])},cm=DD=>DD.finalizedChunks.length>0&&lD(DD.finalizedChunks).offset>=2**32?Sc("co64",0,0,[ac(DD.finalizedChunks.length),DD.finalizedChunks.map((DD=>mc(DD.offset)))]):Sc("stco",0,0,[ac(DD.finalizedChunks.length),DD.finalizedChunks.map((DD=>ac(DD.offset)))]),mm=DD=>Sc("ctts",1,0,[ac(DD.compositionTimeOffsetTable.length),DD.compositionTimeOffsetTable.map((DD=>[ac(DD.sampleCount),cc(DD.sampleCompositionTimeOffset)]))]),km=DD=>{let ED=1/0,aD=-1/0,cD=1/0,mD=-1/0;oD(DD.compositionTimeOffsetTable.length>0),oD(DD.samples.length>0);for(let TD=0;TD<DD.compositionTimeOffsetTable.length;TD++){const cD=DD.compositionTimeOffsetTable[TD];ED=Math.min(ED,cD.sampleCompositionTimeOffset),aD=Math.max(aD,cD.sampleCompositionTimeOffset)}for(let TD=0;TD<DD.samples.length;TD++){const ED=DD.samples[TD];cD=Math.min(cD,pm(ED.timestamp,DD.timescale)),mD=Math.max(mD,pm(ED.timestamp+ED.duration,DD.timescale))}const kD=Math.max(-ED,0);return mD>=2**31?null:Sc("cslg",0,0,[cc(kD),cc(ED),cc(aD),cc(cD),cc(mD)])},Tm=DD=>yc("mvex",void 0,DD.map(nm)),nm=DD=>Sc("trex",0,0,[ac(DD.track.id),ac(1),ac(0),ac(0),ac(0)]),sm=(DD,ED)=>yc("moof",void 0,[Im(DD),...ED.map(ym)]),Im=DD=>Sc("mfhd",0,0,[ac(DD)]),um=DD=>{let ED=0,aD=0;const cD="delta"===DD.type;return aD|=+cD,ED|=cD?1:2,ED<<24|aD<<16},ym=DD=>yc("traf",void 0,[Sm(DD),Cm(DD),Fm(DD)]),Sm=DD=>{oD(DD.currentChunk);let ED=0;ED|=8,ED|=16,ED|=32,ED|=131072;const aD=DD.currentChunk.samples[1]??DD.currentChunk.samples[0],cD={duration:aD.timescaleUnitsToNextSample,size:aD.size,flags:um(aD)};return Sc("tfhd",0,131128,[ac(DD.track.id),ac(cD.duration),ac(cD.size),ac(cD.flags)])},Cm=DD=>(oD(DD.currentChunk),Sc("tfdt",1,0,[mc(pm(DD.currentChunk.startTimestamp,DD.timescale))])),Fm=DD=>{oD(DD.currentChunk);const ED=DD.currentChunk.samples.map((DD=>DD.timescaleUnitsToNextSample)),aD=DD.currentChunk.samples.map((DD=>DD.size)),cD=DD.currentChunk.samples.map(um),mD=DD.currentChunk.samples.map((ED=>pm(ED.timestamp-ED.decodeTimestamp,DD.timescale))),kD=new Set(ED),TD=new Set(aD),vD=new Set(cD),nD=new Set(mD),sD=2===vD.size&&cD[0]!==cD[1],ID=kD.size>1,uD=TD.size>1,yD=!sD&&vD.size>1,SD=nD.size>1||[...nD].some((DD=>0!==DD));let CD=0;return CD|=1,CD|=4*+sD,CD|=256*+ID,CD|=512*+uD,CD|=1024*+yD,CD|=2048*+SD,Sc("trun",1,CD,[ac(DD.currentChunk.samples.length),ac(DD.currentChunk.offset-DD.currentChunk.moofOffset||0),sD?ac(cD[0]):[],DD.currentChunk.samples.map(((DD,kD)=>[ID?ac(ED[kD]):[],uD?ac(aD[kD]):[],yD?ac(cD[kD]):[],SD?cc(mD[kD]):[]]))])},jm=DD=>Sc("tfra",1,0,[ac(DD.track.id),ac(63),ac(DD.finalizedChunks.length),DD.finalizedChunks.map((ED=>[mc(pm(ED.samples[0].timestamp,DD.timescale)),mc(ED.moofOffset),ac(ED.trafIndex+1),ac(1),ac(1)]))]),Vm=()=>Sc("mfro",0,0,[ac(0)]),em=()=>yc("vtte"),bm=(DD,ED,aD,cD,mD)=>yc("vttc",void 0,[null!==mD?yc("vsid",[cc(mD)]):null,null!==aD?yc("iden",[...OD.encode(aD)]):null,null!==ED?yc("ctim",[...OD.encode(Ua(ED))]):null,null!==cD?yc("sttg",[...OD.encode(cD)]):null,yc("payl",[...OD.encode(DD)])]),Wm=DD=>yc("vtta",[...OD.encode(DD)]),wm=DD=>{const ED=[],aD=DD.format._options.metadataFormat??"auto",cD=DD.output._metadataTags;if("mdir"===aD||"auto"===aD&&!DD.isQuickTime){const DD=Gm(cD);DD&&ED.push(DD)}else if("mdta"===aD){const DD=tm(cD);DD&&ED.push(DD)}else("udta"===aD||"auto"===aD&&DD.isQuickTime)&&Mm(ED,DD.output._metadataTags);return 0===ED.length?null:yc("udta",void 0,ED)},Mm=(DD,ED)=>{for(const{key:aD,value:cD}of CE(ED))switch(aD){case"title":DD.push(Am("\\xa9nam",cD));break;case"description":DD.push(Am("\\xa9des",cD));break;case"artist":DD.push(Am("\\xa9ART",cD));break;case"album":DD.push(Am("\\xa9alb",cD));break;case"albumArtist":DD.push(Am("albr",cD));break;case"genre":DD.push(Am("\\xa9gen",cD));break;case"date":DD.push(Am("\\xa9day",cD.toISOString().slice(0,10)));break;case"comment":DD.push(Am("\\xa9cmt",cD));break;case"lyrics":DD.push(Am("\\xa9lyr",cD));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:TE(aD)}if(ED.raw)for(const aD in ED.raw){const cD=ED.raw[aD];null==cD||4!==aD.length||DD.some((DD=>DD.type===aD))||("string"===typeof cD?DD.push(Am(aD,cD)):cD instanceof Uint8Array&&DD.push(yc(aD,Array.from(cD))))}},Am=(DD,ED)=>{const aD=OD.encode(ED);return yc(DD,[da(aD.length),da(Rm("und")),Array.from(aD)])},Pm={"image/jpeg":13,"image/png":14,"image/bmp":27},Nm=(DD,ED)=>{const aD=[];for(const{key:cD,value:mD}of CE(DD))switch(cD){case"title":aD.push({key:ED?"title":"\\xa9nam",value:Km(mD)});break;case"description":aD.push({key:ED?"description":"\\xa9des",value:Km(mD)});break;case"artist":aD.push({key:ED?"artist":"\\xa9ART",value:Km(mD)});break;case"album":aD.push({key:ED?"album":"\\xa9alb",value:Km(mD)});break;case"albumArtist":aD.push({key:ED?"album_artist":"aART",value:Km(mD)});break;case"comment":aD.push({key:ED?"comment":"\\xa9cmt",value:Km(mD)});break;case"genre":aD.push({key:ED?"genre":"\\xa9gen",value:Km(mD)});break;case"beatsPerMinute":ED||aD.push({key:"tmpo",value:yc("data",[ac(21),ac(0),da(mD)])});break;case"lyrics":aD.push({key:ED?"lyrics":"\\xa9lyr",value:Km(mD)});break;case"date":aD.push({key:ED?"date":"\\xa9day",value:Km(mD.toISOString().slice(0,10))});break;case"images":for(const DD of mD)"coverFront"===DD.kind&&aD.push({key:"covr",value:yc("data",[ac(Pm[DD.mimeType]??0),ac(0),Array.from(DD.data)])});break;case"trackNumber":if(ED){const ED=void 0!==DD.tracksTotal?`${mD}/${DD.tracksTotal}`:mD.toString();aD.push({key:"track",value:Km(ED)})}else aD.push({key:"trkn",value:yc("data",[ac(0),ac(0),da(0),da(mD),da(DD.tracksTotal??0),da(0)])});break;case"discNumber":ED||aD.push({key:"disc",value:yc("data",[ac(0),ac(0),da(0),da(mD),da(DD.discsTotal??0),da(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:TE(cD)}if(DD.raw)for(const cD in DD.raw){const mD=DD.raw[cD];null==mD||!ED&&4!==cD.length||aD.some((DD=>DD.key===cD))||("string"===typeof mD?aD.push({key:cD,value:Km(mD)}):mD instanceof Uint8Array?aD.push({key:cD,value:yc("data",[ac(0),ac(0),Array.from(mD)])}):mD instanceof WE&&aD.push({key:cD,value:yc("data",[ac(Pm[mD.mimeType]??0),ac(0),Array.from(mD.data)])}))}return aD},Gm=DD=>{const ED=Nm(DD,!1);return 0===ED.length?null:Sc("meta",0,0,void 0,[Gc(!1,"mdir","","appl"),yc("ilst",void 0,ED.map((DD=>yc(DD.key,void 0,[DD.value]))))])},tm=DD=>{const ED=Nm(DD,!0);return 0===ED.length?null:yc("meta",void 0,[Gc(!1,"mdta",""),Sc("keys",0,0,[ac(ED.length)],ED.map((DD=>yc("mdta",[...OD.encode(DD.key)])))),yc("ilst",void 0,ED.map(((DD,ED)=>{const aD=String.fromCharCode(...ac(ED+1));return yc(aD,void 0,[DD.value])})))])},Km=DD=>yc("data",[ac(1),ac(0),...OD.encode(DD)]),Hm=(DD,ED)=>{switch(DD){case"avc":return ED.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return ED}},Qm={avc:DD=>DD.info.decoderConfig&&yc("avcC",[...pD(DD.info.decoderConfig.description)]),hevc:DD=>DD.info.decoderConfig&&yc("hvcC",[...pD(DD.info.decoderConfig.description)]),vp8:Lc,vp9:Lc,av1:DD=>yc("av1C",Na(DD.info.decoderConfig.codec)),prores:null},rm=(DD,ED,aD)=>{switch(DD){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return ED}if(aD)switch(DD){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(DD){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},qm=(DD,ED)=>{switch(DD){case"aac":case"mp3":case"vorbis":return ic;case"opus":return hc;case"flac":return Yc;case"ac3":return pc;case"eac3":return gc;case"dts":return Zc}if(ED)switch(DD){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return zc}else switch(DD){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Uc}return null},Bm={webvtt:"wvtt"},Jm={webvtt:DD=>yc("vttC",[...OD.encode(DD.info.config.description)])},Rm=DD=>{oD(3===DD.length);let ED=0;for(let aD=0;aD<3;aD++)ED<<=5,ED+=DD.charCodeAt(aD)-96;return ED};class Xm{constructor(DD,ED){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,DD._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=DD,DD._setMonotonicity(ED),DD._writerAcquired=!0}start(){oD(!this.started),this.target._start(),this.started=!0}write(DD){oD(this.started&&!this.finalized),this.maybeTrackWrites(DD),this.target._write(DD,this.pos),this.pos+=DD.byteLength}seek(DD){this.pos=DD}getPos(){return this.pos}async flush(){return oD(this.started&&!this.finalized),this.target._flush()}async finalize(){oD(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(DD){if(!this.trackedWrites)return;let ED=this.getPos();if(ED<this.trackedStart){if(ED+DD.byteLength<=this.trackedStart)return;DD=DD.subarray(this.trackedStart-ED),ED=0}const aD=ED+DD.byteLength-this.trackedStart;let cD=this.trackedWrites.byteLength;for(;cD<aD;)cD*=2;if(cD!==this.trackedWrites.byteLength){const DD=new Uint8Array(cD);DD.set(this.trackedWrites,0),this.trackedWrites=DD}this.trackedWrites.set(DD,ED-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,ED+DD.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const DD={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,DD}}aD(10);class om extends eE{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(DD){!1!==this._monotonicity&&(this._monotonicity=DD)}_dispatchWrite(DD,ED){this.onwrite?.(DD,ED),this._emit("write",{start:DD,end:ED})}slice(DD){if(!Number.isInteger(DD)||DD<0)throw new TypeError("offset must be a non-negative integer.");return new fm(this,DD)}}const Lm=65536,xm=2**32;class im extends om{constructor(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!DD||"object"!==typeof DD)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==DD.onFinalize&&"function"!==typeof DD.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=DD,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Lm,{maxByteLength:xm})}catch{this._buffer=new ArrayBuffer(Lm),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Lm);this._bytes=new Uint8Array(this._buffer)}_ensureSize(DD){let ED=this._buffer.byteLength;for(;ED<DD;)ED*=2;if(ED!==this._buffer.byteLength){if(ED>xm)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(ED);else{const DD=new ArrayBuffer(ED),aD=new Uint8Array(DD);aD.set(this._bytes,0),this._buffer=DD,this._bytes=aD}}}_start(){}_write(DD,ED){this._ensureSize(ED+DD.byteLength),this._bytes.set(DD,ED),this._maxPos=Math.max(this._maxPos,ED+DD.byteLength),this._dispatchWrite(ED,ED+DD.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(DD,ED){return this._bytes.slice(DD,ED)}}class zm extends om{_start(){}_write(DD,ED){this._dispatchWrite(ED,ED+DD.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class fm extends om{constructor(DD,ED){super(),this._baseTarget=DD,this._offset=ED}_start(){}_write(DD,ED){this._baseTarget._write(DD,this._offset+ED),this._dispatchWrite(ED,ED+DD.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(DD){super._setMonotonicity(DD),this._baseTarget._setMonotonicity(DD)}}class lm{constructor(DD,ED){if(this.rootPath=DD,this.getTarget=ED,"string"!==typeof DD)throw new TypeError("rootPath must be a string.");if("function"!==typeof ED)throw new TypeError("getTarget must be a function.")}}const hm=DD=>{const ED=DD.filePos,aD=za(DD,9),cD=new ME(aD);if(4095!==cD.readBits(12))return null;cD.skipBits(1);if(0!==cD.readBits(2))return null;const mD=cD.readBits(1),kD=cD.readBits(2)+1,TD=cD.readBits(4);if(15===TD)return null;cD.skipBits(1);const vD=cD.readBits(3);if(0===vD)throw new Error("ADTS frames with channel configuration 0 are not supported.");cD.skipBits(1),cD.skipBits(1),cD.skipBits(1),cD.skipBits(1);const nD=cD.readBits(13);cD.skipBits(11);const sD=cD.readBits(2)+1;if(1!==sD)throw new Error("ADTS frames with more than one AAC frame are not supported.");let ID=null;return 1===mD?DD.filePos-=2:ID=cD.readBits(16),{objectType:kD,samplingFrequencyIndex:TD,channelConfiguration:vD,frameLength:nD,numberOfAacFrames:sD,crcCheck:ID,startPos:ED}},Ym=57600,Um=DD=>{const ED={},aD=DD.track;return void 0!==aD.metadata.name&&(ED.name=aD.metadata.name),ED},pm=function(DD,ED){const aD=DD*ED;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(aD):aD},gm=DD=>{if(0===DD.samples.length)return 0;let ED=1/0,aD=-1/0;for(let cD=0;cD<DD.samples.length;cD++){const mD=DD.samples[cD];mD.timestamp<ED&&(ED=mD.timestamp),mD.timestamp+mD.duration>aD&&(aD=mD.timestamp+mD.duration)}return ED===1/0?0:aD-ED};class Zm extends ha{constructor(DD,ED){super(DD),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new im,this.auxWriter=new Xm(this.auxTarget,!1),this.auxBoxWriter=new pa(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=kE(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=ED,this.formatOptions={...ED._options},this.isQuickTime=ED instanceof Wk,this.isCmaf=ED instanceof bk,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(ED instanceof bk?1/0:1),this.auxWriter.start()}async start(){const DD=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((DD=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:DD instanceof im)),this.boxWriter=new pa(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof im&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const DD=await this.output._getInitTarget(),ED=new Xm(DD,!0);ED.start(),this.initWriter=ED,this.initBoxWriter=new pa(ED)}const ED=this.output.tracks.some((DD=>DD.isVideoTrack()&&"avc"===DD.source._codec));{const DD=this.initBoxWriter??this.boxWriter;if(oD(DD),this.formatOptions.onFtyp&&DD.writer.startTrackingWrites(),DD.writeBox((DD=>{const ED=512;return DD.isQuickTime?yc("ftyp",[Ic("qt  "),ac(ED),Ic("qt  ")]):DD.fragmented?DD.cmaf?yc("ftyp",[Ic("iso5"),ac(ED),Ic("iso5"),Ic("iso6"),Ic("mp41"),Ic("cmfc"),Ic("dash")]):yc("ftyp",[Ic("iso5"),ac(ED),Ic("iso5"),Ic("iso6"),Ic("mp41")]):yc("ftyp",[Ic("isom"),ac(ED),Ic("isom"),DD.holdsAvc?Ic("avc1"):[],Ic("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:ED,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:ED,start:aD}=DD.writer.stopTrackingWrites();this.formatOptions.onFtyp(ED,aD)}this.ftypSize=DD.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const aD of this.output.tracks)if(void 0===aD.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(oD(this.writer),oD(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=jc(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const aD of this.output.tracks)aD.isVideoTrack()&&aD.metadata.decoderConfig?this.getVideoTrackData(aD,aD.metadata.primingPacket??null,{decoderConfig:aD.metadata.decoderConfig}):aD.isAudioTrack()&&aD.metadata.decoderConfig&&this.getAudioTrackData(aD,aD.metadata.primingPacket??null,{decoderConfig:aD.metadata.decoderConfig});DD()}allTracksAreKnown(){for(const DD of this.output.tracks)if(!DD.source._closed&&!this.trackDatas.some((ED=>ED.track===DD)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const DD=this.trackDatas.map((DD=>{if("video"===DD.type)return DD.info.decoderConfig.codec;if("audio"===DD.type)return DD.info.decoderConfig.codec;return{webvtt:"wvtt"}[DD.track.source._codec]}));return(DD=>{let ED=(DD.hasVideo?"video/":DD.hasAudio?"audio/":"application/")+(DD.isQuickTime?"quicktime":"mp4");DD.codecStrings.length>0&&(ED+=`; codecs="${[...new Set(DD.codecStrings)].join(", ")}"`);return ED})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((DD=>"video"===DD.type)),hasAudio:this.trackDatas.some((DD=>"audio"===DD.type)),codecStrings:DD})}getVideoTrackData(DD,ED,aD){const cD=this.trackDatas.find((ED=>ED.track===DD));if(cD)return cD;Ja(aD,DD.source._codec),oD(aD),oD(aD.decoderConfig);const mD={...aD.decoderConfig};oD(void 0!==mD.codedWidth),oD(void 0!==mD.codedHeight);let kD=!1;if("avc"!==DD.source._codec||mD.description){if("hevc"===DD.source._codec&&!mD.description){if(!ED)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const DD=YE(ED.data);if(!DD)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");mD.description=(DD=>{const ED=[];ED.push(DD.configurationVersion),ED.push((3&DD.generalProfileSpace)<<6|(1&DD.generalTierFlag)<<5|31&DD.generalProfileIdc),ED.push(DD.generalProfileCompatibilityFlags>>>24&255),ED.push(DD.generalProfileCompatibilityFlags>>>16&255),ED.push(DD.generalProfileCompatibilityFlags>>>8&255),ED.push(255&DD.generalProfileCompatibilityFlags),ED.push(...DD.generalConstraintIndicatorFlags),ED.push(255&DD.generalLevelIdc),ED.push(240|DD.minSpatialSegmentationIdc>>8&15),ED.push(255&DD.minSpatialSegmentationIdc),ED.push(252|3&DD.parallelismType),ED.push(252|3&DD.chromaFormatIdc),ED.push(248|7&DD.bitDepthLumaMinus8),ED.push(248|7&DD.bitDepthChromaMinus8),ED.push(DD.avgFrameRate>>8&255),ED.push(255&DD.avgFrameRate),ED.push((3&DD.constantFrameRate)<<6|(7&DD.numTemporalLayers)<<3|(1&DD.temporalIdNested)<<2|3&DD.lengthSizeMinusOne),ED.push(255&DD.arrays.length);for(const aD of DD.arrays){ED.push((1&aD.arrayCompleteness)<<7|63&aD.nalUnitType),ED.push(aD.nalUnits.length>>8&255),ED.push(255&aD.nalUnits.length);for(const DD of aD.nalUnits){ED.push(DD.length>>8&255),ED.push(255&DD.length);for(let aD=0;aD<DD.length;aD++)ED.push(DD[aD])}}return new Uint8Array(ED)})(DD),kD=!0}}else{if(!ED)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const DD=iE(ED.data);if(!DD)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");mD.description=(DD=>{const ED=[];ED.push(DD.configurationVersion),ED.push(DD.avcProfileIndication),ED.push(DD.profileCompatibility),ED.push(DD.avcLevelIndication),ED.push(252|3&DD.lengthSizeMinusOne),ED.push(224|31&DD.sequenceParameterSets.length);for(const aD of DD.sequenceParameterSets){const DD=aD.byteLength;ED.push(DD>>8),ED.push(255&DD);for(let cD=0;cD<DD;cD++)ED.push(aD[cD])}ED.push(DD.pictureParameterSets.length);for(const aD of DD.pictureParameterSets){const DD=aD.byteLength;ED.push(DD>>8),ED.push(255&DD);for(let cD=0;cD<DD;cD++)ED.push(aD[cD])}if((100===DD.avcProfileIndication||110===DD.avcProfileIndication||122===DD.avcProfileIndication||144===DD.avcProfileIndication)&&null!==DD.chromaFormat){oD(null!==DD.bitDepthLumaMinus8),oD(null!==DD.bitDepthChromaMinus8),oD(null!==DD.sequenceParameterSetExt),ED.push(252|3&DD.chromaFormat),ED.push(248|7&DD.bitDepthLumaMinus8),ED.push(248|7&DD.bitDepthChromaMinus8),ED.push(DD.sequenceParameterSetExt.length);for(const aD of DD.sequenceParameterSetExt){const DD=aD.byteLength;ED.push(DD>>8),ED.push(255&DD);for(let cD=0;cD<DD;cD++)ED.push(aD[cD])}}return new Uint8Array(ED)})(DD),kD=!0}const TD=((DD,ED)=>{const aD=DD<0?-1:1;let cD=0,mD=1,kD=1,TD=0,vD=DD=Math.abs(DD);for(;;){const DD=Math.floor(vD),nD=DD*kD+cD,sD=DD*TD+mD;if(sD>ED)return{num:aD*kD,den:TD};if(cD=kD,mD=TD,kD=nD,TD=sD,vD=1/(vD-DD),!isFinite(vD))break}return{num:aD*kD,den:TD}})(1/(DD.metadata.frameRate??Ym),1e6).den,vD=mD.displayAspectWidth,nD=mD.displayAspectHeight,sD=void 0===vD||void 0===nD?{num:1,den:1}:jE({num:vD*mD.codedHeight,den:nD*mD.codedWidth}),ID="ap4h"===mD.codec||"ap4x"===mD.codec,uD={muxer:this,track:DD,type:"video",info:{width:mD.codedWidth,height:mD.codedHeight,pixelAspectRatio:sD,decoderConfig:mD,requiresAnnexBTransformation:kD,hasAlphaChannel:ID},timescale:TD,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:DD.source._nominalBitrate??DD.metadata.averageBitrate??0,maxBitrate:DD.source._nominalBitrate??DD.metadata.bitrate??0};return this.trackDatas.push(uD),this.trackDatas.sort(((DD,ED)=>DD.track.id-ED.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),uD}getAudioTrackData(DD,ED,aD){const cD=this.trackDatas.find((ED=>ED.track===DD));if(cD)return cD;Xa(aD,DD.source._codec),oD(aD),oD(aD.decoderConfig);const mD={...aD.decoderConfig};let kD=!1;if("aac"===DD.source._codec&&!mD.description){if(!ED)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const DD=hm(xa.tempFromBytes(ED.data));if(!DD)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const aD=AE[DD.samplingFrequencyIndex],cD=PE[DD.channelConfiguration];if(void 0===aD||void 0===cD)throw new Error("Invalid ADTS frame header.");mD.description=NE({objectType:DD.objectType,outputSampleRate:aD,outputNumberOfChannels:cD}),kD=!0}if(!ED){if("ac3"===DD.source._codec||"eac3"===DD.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===DD.source._codec)throw new Error("DTS requires a priming packet.")}const TD={muxer:this,track:DD,type:"audio",info:{numberOfChannels:aD.decoderConfig.numberOfChannels,sampleRate:aD.decoderConfig.sampleRate,decoderConfig:mD,requiresPcmTransformation:!this.isFragmented&&ea.includes(DD.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:kD,primingPacket:ED},timescale:mD.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:DD.source._nominalBitrate??DD.metadata.averageBitrate??0,maxBitrate:DD.source._nominalBitrate??DD.metadata.bitrate??0};return this.trackDatas.push(TD),this.trackDatas.sort(((DD,ED)=>DD.track.id-ED.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),TD}getSubtitleTrackData(DD,ED){const aD=this.trackDatas.find((ED=>ED.track===DD));if(aD)return aD;oa(ED),oD(ED),oD(ED.config);const cD={muxer:this,track:DD,type:"subtitle",info:{config:ED.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:DD.source._nominalBitrate??DD.metadata.averageBitrate??0,maxBitrate:DD.source._nominalBitrate??DD.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(cD),this.trackDatas.sort(((DD,ED)=>DD.track.id-ED.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),cD}async addEncodedVideoPacket(DD,ED,aD){const cD=await this.mutex.acquire();try{const cD=this.getVideoTrackData(DD,ED,aD);let mD=ED.data;if(cD.info.requiresAnnexBTransformation){const DD=[...XE(mD)].map((DD=>mD.subarray(DD.offset,DD.offset+DD.length)));if(0===DD.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");mD=xE(DD,4)}this.validateTimestamp(cD.track,ED.timestamp,"key"===ED.type);const kD=this.createSampleForTrack(cD,mD,ED.timestamp,ED.duration,ED.type);await this.registerSample(cD,kD)}finally{cD()}}async addEncodedAudioPacket(DD,ED,aD){const cD=await this.mutex.acquire();try{const cD=this.getAudioTrackData(DD,ED,aD);let mD=ED.data;if(cD.info.requiresAdtsStripping){const DD=hm(xa.tempFromBytes(mD));if(!DD)throw new Error("Expected ADTS frame, didn\'t get one.");const ED=null===DD.crcCheck?7:9;mD=mD.subarray(ED)}this.validateTimestamp(cD.track,ED.timestamp,"key"===ED.type);let kD=ED.timestamp,TD=ED.duration;if(cD.info.requiresPcmTransformation){const DD=ta(cD.info.decoderConfig.codec).sampleSize*cD.info.numberOfChannels;if(TD=mD.byteLength/DD/cD.info.sampleRate,null!==cD.info.expectedNextPcmPacketTimestamp){const DD=kD-cD.info.expectedNextPcmPacketTimestamp;if(DD<.01)kD=cD.info.expectedNextPcmPacketTimestamp;else{const ED=await this.padWithSilence(cD,cD.info.expectedNextPcmPacketTimestamp,DD);kD=cD.info.expectedNextPcmPacketTimestamp+ED}}cD.info.expectedNextPcmPacketTimestamp=kD+TD}const vD=this.createSampleForTrack(cD,mD,kD,TD,ED.type);await this.registerSample(cD,vD)}finally{cD()}}async padWithSilence(DD,ED,aD){const cD=pm(aD,DD.timescale);if(aD=cD/DD.timescale,cD>0){const{sampleSize:mD,silentValue:kD}=ta(DD.info.decoderConfig.codec),TD=cD*DD.info.numberOfChannels,vD=new Uint8Array(mD*TD).fill(kD),nD=this.createSampleForTrack(DD,new Uint8Array(vD.buffer),ED,aD,"key");await this.registerSample(DD,nD)}return aD}async addSubtitleCue(DD,ED,aD){const cD=await this.mutex.acquire();try{const cD=this.getSubtitleTrackData(DD,aD);this.validateTimestamp(cD.track,ED.timestamp,!0),"webvtt"===DD.source._codec&&(cD.cueQueue.push(ED),await this.processWebVTTCues(cD,ED.timestamp))}finally{cD()}}async processWebVTTCues(DD,ED){for(;DD.cueQueue.length>0;){DD.lastCueEndTimestamp??=Math.min(0,DD.cueQueue[0].timestamp);const aD=new Set([]);for(const nD of DD.cueQueue)oD(nD.timestamp<=ED),oD(DD.lastCueEndTimestamp<=nD.timestamp+nD.duration),aD.add(Math.max(nD.timestamp,DD.lastCueEndTimestamp)),aD.add(nD.timestamp+nD.duration);const cD=[...aD].sort(((DD,ED)=>DD-ED)),mD=cD[0],kD=cD[1]??mD;if(ED<kD)break;if(DD.lastCueEndTimestamp<mD){this.auxWriter.seek(0);const ED=em();this.auxBoxWriter.writeBox(ED);const aD=this.auxTarget._getSlice(0,this.auxWriter.getPos()),cD=this.createSampleForTrack(DD,aD,DD.lastCueEndTimestamp,mD-DD.lastCueEndTimestamp,"key");await this.registerSample(DD,cD),DD.lastCueEndTimestamp=mD}this.auxWriter.seek(0);for(let ED=0;ED<DD.cueQueue.length;ED++){const aD=DD.cueQueue[ED];if(aD.timestamp>=kD)break;Ya.lastIndex=0;const cD=Ya.test(aD.text),TD=aD.timestamp+aD.duration;let vD=DD.cueToSourceId.get(aD);if(void 0===vD&&kD<TD&&(vD=DD.nextSourceId++,DD.cueToSourceId.set(aD,vD)),aD.notes){const DD=Wm(aD.notes);this.auxBoxWriter.writeBox(DD)}const nD=bm(aD.text,cD?mD:null,aD.identifier??null,aD.settings??null,vD??null);this.auxBoxWriter.writeBox(nD),TD===kD&&DD.cueQueue.splice(ED--,1)}const TD=this.auxTarget._getSlice(0,this.auxWriter.getPos()),vD=this.createSampleForTrack(DD,TD,mD,kD-mD,"key");await this.registerSample(DD,vD),DD.lastCueEndTimestamp=kD}}createSampleForTrack(DD,ED,aD,cD,mD){return{timestamp:aD,decodeTimestamp:aD,duration:cD,data:ED,size:ED.byteLength,type:mD,timescaleUnitsToNextSample:pm(cD,DD.timescale)}}processTimestamps(DD,ED){if(0===DD.timestampProcessingQueue.length)return;if("audio"===DD.type&&DD.info.requiresPcmTransformation){oD(!this.isFragmented),DD.startTimestampOffset??=DD.timestampProcessingQueue[0].timestamp;let ED=0;for(let aD=0;aD<DD.timestampProcessingQueue.length;aD++){const cD=DD.timestampProcessingQueue[aD];ED+=pm(cD.duration,DD.timescale)}if(0===DD.timeToSampleTable.length)DD.timeToSampleTable.push({sampleCount:ED,sampleDelta:1});else{lD(DD.timeToSampleTable).sampleCount+=ED}return void(DD.timestampProcessingQueue.length=0)}const aD=DD.timestampProcessingQueue.map((DD=>DD.timestamp)).sort(((DD,ED)=>DD-ED));this.isFragmented?DD.startTimestampOffset??=Math.min(aD[0],0):DD.startTimestampOffset??=aD[0];for(let cD=0;cD<DD.timestampProcessingQueue.length;cD++){const ED=DD.timestampProcessingQueue[cD];ED.decodeTimestamp=aD[cD];const mD=pm(ED.timestamp-ED.decodeTimestamp,DD.timescale),kD=pm(ED.duration,DD.timescale);if(null!==DD.lastTimescaleUnits){oD(DD.lastSample);const aD=pm(ED.decodeTimestamp,DD.timescale,!1),cD=Math.round(aD-DD.lastTimescaleUnits);if(oD(cD>=0),DD.lastTimescaleUnits+=cD,DD.lastSample.timescaleUnitsToNextSample=cD,!this.isFragmented){let ED=lD(DD.timeToSampleTable);if(oD(ED),1===ED.sampleCount){ED.sampleDelta=cD;const aD=DD.timeToSampleTable[DD.timeToSampleTable.length-2];aD&&aD.sampleDelta===cD&&(aD.sampleCount++,DD.timeToSampleTable.pop(),ED=aD)}else ED.sampleDelta!==cD&&(ED.sampleCount--,DD.timeToSampleTable.push(ED={sampleCount:1,sampleDelta:cD}));ED.sampleDelta===kD?ED.sampleCount++:DD.timeToSampleTable.push({sampleCount:1,sampleDelta:kD});const aD=lD(DD.compositionTimeOffsetTable);oD(aD),aD.sampleCompositionTimeOffset===mD?aD.sampleCount++:DD.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:mD})}}else DD.lastTimescaleUnits=pm(ED.decodeTimestamp,DD.timescale,!1),this.isFragmented||(DD.timeToSampleTable.push({sampleCount:1,sampleDelta:kD}),DD.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:mD}));DD.lastSample=ED}if(DD.timestampProcessingQueue.length=0,oD(DD.lastSample),oD(null!==DD.lastTimescaleUnits),void 0!==ED&&0===DD.lastSample.timescaleUnitsToNextSample){oD("key"===ED.type);const aD=pm(ED.timestamp,DD.timescale,!1),cD=Math.round(aD-DD.lastTimescaleUnits);DD.lastSample.timescaleUnitsToNextSample=cD}}async registerSample(DD,ED){"key"===ED.type&&this.processTimestamps(DD,ED),DD.timestampProcessingQueue.push(ED),this.isFragmented?(DD.sampleQueue.push(ED),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(DD,ED):await this.addSampleToTrack(DD,ED)}async addSampleToTrack(DD,ED){if(!this.isFragmented&&(DD.samples.push(ED),"reserve"===this.fastStart)){const ED=DD.track.metadata.maximumPacketCount;if(oD(void 0!==ED),DD.samples.length>ED)throw new Error(`Track #${DD.track.id} has already reached the maximum packet count (${ED}). Either add less packets or increase the maximum packet count.`)}let aD=!1;if(DD.currentChunk){DD.currentChunk.startTimestamp=Math.min(DD.currentChunk.startTimestamp,ED.timestamp);const cD=ED.timestamp-DD.currentChunk.startTimestamp;if(this.isFragmented){const mD=this.trackDatas.every((aD=>{if(DD===aD)return"key"===ED.type;const cD=aD.sampleQueue[0];return cD?"key"===cD.type:aD.closed}));cD>=this.minimumFragmentDuration&&mD&&ED.timestamp>this.maxWrittenTimestamp&&(aD=!0,await this.finalizeFragment())}else aD=cD>=.5}else aD=!0;aD&&(DD.currentChunk&&await this.finalizeCurrentChunk(DD),DD.currentChunk={startTimestamp:ED.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),oD(DD.currentChunk),DD.currentChunk.samples.push(ED),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,ED.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,ED.timestamp+ED.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,ED.timestamp))}async finalizeCurrentChunk(DD){if(oD(!this.isFragmented),oD(this.writer),!DD.currentChunk)return;DD.finalizedChunks.push(DD.currentChunk),this.finalizedChunks.push(DD.currentChunk);let ED=DD.currentChunk.samples.length;if("audio"===DD.type&&DD.info.requiresPcmTransformation&&(ED=DD.currentChunk.samples.reduce(((ED,aD)=>ED+pm(aD.duration,DD.timescale)),0)),0!==DD.compactlyCodedChunkTable.length&&lD(DD.compactlyCodedChunkTable).samplesPerChunk===ED||DD.compactlyCodedChunkTable.push({firstChunk:DD.finalizedChunks.length,samplesPerChunk:ED}),"in-memory"!==this.fastStart){DD.currentChunk.offset=this.writer.getPos();for(const ED of DD.currentChunk.samples)oD(ED.data),this.writer.write(ED.data),ED.data=null;await this.writer.flush()}else DD.currentChunk.offset=0}async interleaveSamples(){let DD=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(oD(this.isFragmented),DD||this.allTracksAreKnown())DD:for(;;){let ED=null,aD=1/0;for(const mD of this.trackDatas){if(!DD&&0===mD.sampleQueue.length&&!mD.closed)break DD;mD.sampleQueue.length>0&&mD.sampleQueue[0].timestamp<aD&&(ED=mD,aD=mD.sampleQueue[0].timestamp)}if(!ED)break;const cD=ED.sampleQueue.shift();await this.addSampleToTrack(ED,cD)}}async finalizeFragment(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(oD(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const DD=this.initBoxWriter??this.boxWriter;oD(DD),this.formatOptions.onMoov&&DD.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const ED=Vc(this);if(DD.writeBox(ED),this.formatOptions.onMoov){const{data:ED,start:aD}=DD.writer.stopTrackingWrites();this.formatOptions.onMoov(ED,aD)}if(this.isCmaf){oD(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new pa(this.writer);const DD=this.boxWriter.measureBox(Cc()),ED=this.boxWriter.measureBox(Fc(this,0));this.segmentHeaderSize=DD+ED,this.writer.seek(this.segmentHeaderSize)}}oD(this.writer),oD(this.boxWriter);const ED=this.trackDatas.filter((DD=>DD.currentChunk));if(0===ED.length)return void(DD&&await this.writer.flush());const aD=this.nextFragmentNumber++,cD=sm(aD,ED),mD=this.writer.getPos(),kD=mD+this.boxWriter.measureBox(cD);let TD=kD+8,vD=1/0;for(let yD=0;yD<ED.length;yD++){const DD=ED[yD];oD(DD.currentChunk),oD(null!==DD.startTimestampOffset),DD.currentChunk.offset=TD,DD.currentChunk.moofOffset=mD,DD.currentChunk.trafIndex=yD,DD.currentChunk.startTimestamp-=DD.startTimestampOffset;for(const ED of DD.currentChunk.samples)TD+=ED.size,ED.timestamp-=DD.startTimestampOffset,ED.decodeTimestamp-=DD.startTimestampOffset;vD=Math.min(vD,DD.currentChunk.startTimestamp)}const nD=TD-kD,sD=nD>=2**32;if(sD)for(const yD of ED)yD.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const ID=sm(aD,ED);if(this.boxWriter.writeBox(ID),this.formatOptions.onMoof){const{data:DD,start:ED}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(DD,ED,vD)}oD(this.writer.getPos()===kD),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const uD=jc(sD);uD.size=nD,this.boxWriter.writeBox(uD),this.writer.seek(kD+(sD?16:8));for(const yD of ED)for(const DD of yD.currentChunk.samples)this.writer.write(DD.data),DD.data=null;if(this.formatOptions.onMdat){const{data:DD,start:ED}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(DD,ED)}for(const yD of ED)yD.finalizedChunks.push(yD.currentChunk),this.finalizedChunks.push(yD.currentChunk),yD.currentChunk=null;DD&&await this.writer.flush()}async registerSampleFastStartReserve(DD,ED){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(DD,ED)):DD.sampleQueue.push(ED)}async createFastStartReserveMdat(){oD(this.writer),oD(this.boxWriter),this.ensureOneEnabledTrack();const DD=Vc(this),ED=this.boxWriter.measureBox(DD)+this.computeSampleTableSizeUpperBound()+4096;oD(null!==this.ftypSize),this.writer.seek(this.ftypSize+ED),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=jc(!0),this.boxWriter.writeBox(this.mdat);for(const aD of this.trackDatas){for(const DD of aD.sampleQueue)await this.addSampleToTrack(aD,DD);aD.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){oD("reserve"===this.fastStart);let DD=0;for(const ED of this.trackDatas){const aD=ED.track.metadata.maximumPacketCount;oD(void 0!==aD),DD+=8*Math.ceil(2/3*aD),DD+=4*aD,DD+=8*Math.ceil(2/3*aD),DD+=12*Math.ceil(2/3*aD),DD+=4*aD,DD+=8*aD}return DD}async onTrackClose(DD){const ED=await this.mutex.acquire(),aD=this.trackDatas.find((ED=>ED.track===DD));aD&&(aD.closed=!0,"subtitle"===aD.type&&"webvtt"===DD.source._codec&&await this.processWebVTTCues(aD,1/0),this.processTimestamps(aD)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),ED()}ensureOneEnabledTrack(){for(const DD of["video","audio","subtitle"]){const ED=this.trackDatas.filter((ED=>ED.type===DD));if(0===ED.length)continue;if(!ED.some((DD=>!1!==DD.track.metadata.disposition?.default))){const DD=ED[0];DD.track.metadata.disposition={...DD.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){oD(this.isFragmented);const DD=await this.mutex.acquire();try{for(const DD of this.trackDatas)"subtitle"===DD.type&&"webvtt"===DD.track.source._codec&&await this.processWebVTTCues(DD,1/0),this.processTimestamps(DD);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{DD()}}async finalize(){const DD=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const aD of this.trackDatas)aD.closed=!0,"subtitle"===aD.type&&"webvtt"===aD.track.source._codec&&await this.processWebVTTCues(aD,1/0),this.processTimestamps(aD);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const aD of this.trackDatas){await this.finalizeCurrentChunk(aD);const DD=gm(aD);if(DD>0){let ED=0;for(const DD of aD.samples)ED+=DD.size;aD.avgBitrate=Math.round(8*ED/DD)}else aD.avgBitrate=0;let ED=0,cD=0,mD=0;for(let kD=0;kD<aD.samples.length;kD++){const DD=aD.samples[kD];for(cD+=DD.size;DD.decodeTimestamp-aD.samples[ED].decodeTimestamp>=1;)cD-=aD.samples[ED].size,ED++;mD=Math.max(mD,cD)}if(aD.maxBitrate=8*mD,null!==aD.startTimestampOffset)for(let kD=0;kD<aD.samples.length;kD++){const DD=aD.samples[kD];DD.timestamp-=aD.startTimestampOffset,DD.decodeTimestamp-=aD.startTimestampOffset}}if(oD(this.writer),oD(this.boxWriter),"in-memory"===this.fastStart){let DD;this.mdat=jc(!1);for(let aD=0;aD<2;aD++){const ED=Vc(this),aD=this.boxWriter.measureBox(ED);DD=this.boxWriter.measureBox(this.mdat);let cD=this.writer.getPos()+aD+DD;for(const mD of this.finalizedChunks){mD.offset=cD;for(const{data:ED}of mD.samples)oD(ED),cD+=ED.byteLength,DD+=ED.byteLength}if(cD<2**32)break;DD>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const ED=Vc(this);if(this.boxWriter.writeBox(ED),this.formatOptions.onMoov){const{data:DD,start:ED}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(DD,ED)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=DD,this.boxWriter.writeBox(this.mdat);for(const aD of this.finalizedChunks)for(const DD of aD.samples)oD(DD.data),this.writer.write(DD.data),DD.data=null;if(this.formatOptions.onMdat){const{data:DD,start:ED}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(DD,ED)}}else if(this.isFragmented)if(this.isCmaf){const DD=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(Cc()),this.boxWriter.writeBox(Fc(this,DD))}else{const DD=this.writer.getPos(),aD=(ED=this.trackDatas,yc("mfra",void 0,[...ED.map(jm),Vm()]));this.boxWriter.writeBox(aD);const cD=this.writer.getPos()-DD;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(cD)}else{oD(this.mdat);const DD=this.boxWriter.offsets.get(this.mdat);oD(void 0!==DD);const ED=this.writer.getPos()-DD;if(this.mdat.size=ED,this.mdat.largeSize=ED>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:DD,start:ED}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(DD,ED)}const aD=Vc(this);if("reserve"===this.fastStart){oD(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(aD);const DD=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:DD})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(aD);if(this.formatOptions.onMoov){const{data:DD,start:ED}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(DD,ED)}}var ED;DD()}}var Om;!function(DD){DD[DD.EBML=440786851]="EBML",DD[DD.EBMLVersion=17030]="EBMLVersion",DD[DD.EBMLReadVersion=17143]="EBMLReadVersion",DD[DD.EBMLMaxIDLength=17138]="EBMLMaxIDLength",DD[DD.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",DD[DD.DocType=17026]="DocType",DD[DD.DocTypeVersion=17031]="DocTypeVersion",DD[DD.DocTypeReadVersion=17029]="DocTypeReadVersion",DD[DD.Void=236]="Void",DD[DD.Segment=408125543]="Segment",DD[DD.SeekHead=290298740]="SeekHead",DD[DD.Seek=19899]="Seek",DD[DD.SeekID=21419]="SeekID",DD[DD.SeekPosition=21420]="SeekPosition",DD[DD.Duration=17545]="Duration",DD[DD.Info=357149030]="Info",DD[DD.TimestampScale=2807729]="TimestampScale",DD[DD.MuxingApp=19840]="MuxingApp",DD[DD.WritingApp=22337]="WritingApp",DD[DD.Tracks=374648427]="Tracks",DD[DD.TrackEntry=174]="TrackEntry",DD[DD.TrackNumber=215]="TrackNumber",DD[DD.TrackUID=29637]="TrackUID",DD[DD.TrackType=131]="TrackType",DD[DD.FlagEnabled=185]="FlagEnabled",DD[DD.FlagDefault=136]="FlagDefault",DD[DD.FlagForced=21930]="FlagForced",DD[DD.FlagOriginal=21934]="FlagOriginal",DD[DD.FlagHearingImpaired=21931]="FlagHearingImpaired",DD[DD.FlagVisualImpaired=21932]="FlagVisualImpaired",DD[DD.FlagCommentary=21935]="FlagCommentary",DD[DD.FlagLacing=156]="FlagLacing",DD[DD.Name=21358]="Name",DD[DD.Language=2274716]="Language",DD[DD.LanguageBCP47=2274717]="LanguageBCP47",DD[DD.CodecID=134]="CodecID",DD[DD.CodecPrivate=25506]="CodecPrivate",DD[DD.CodecDelay=22186]="CodecDelay",DD[DD.SeekPreRoll=22203]="SeekPreRoll",DD[DD.DefaultDuration=2352003]="DefaultDuration",DD[DD.Video=224]="Video",DD[DD.PixelWidth=176]="PixelWidth",DD[DD.PixelHeight=186]="PixelHeight",DD[DD.DisplayWidth=21680]="DisplayWidth",DD[DD.DisplayHeight=21690]="DisplayHeight",DD[DD.DisplayUnit=21682]="DisplayUnit",DD[DD.AlphaMode=21440]="AlphaMode",DD[DD.Audio=225]="Audio",DD[DD.SamplingFrequency=181]="SamplingFrequency",DD[DD.Channels=159]="Channels",DD[DD.BitDepth=25188]="BitDepth",DD[DD.SimpleBlock=163]="SimpleBlock",DD[DD.BlockGroup=160]="BlockGroup",DD[DD.Block=161]="Block",DD[DD.BlockAdditions=30113]="BlockAdditions",DD[DD.BlockMore=166]="BlockMore",DD[DD.BlockAdditional=165]="BlockAdditional",DD[DD.BlockAddID=238]="BlockAddID",DD[DD.BlockDuration=155]="BlockDuration",DD[DD.ReferenceBlock=251]="ReferenceBlock",DD[DD.Cluster=524531317]="Cluster",DD[DD.Timestamp=231]="Timestamp",DD[DD.Cues=475249515]="Cues",DD[DD.CuePoint=187]="CuePoint",DD[DD.CueTime=179]="CueTime",DD[DD.CueTrackPositions=183]="CueTrackPositions",DD[DD.CueTrack=247]="CueTrack",DD[DD.CueClusterPosition=241]="CueClusterPosition",DD[DD.Colour=21936]="Colour",DD[DD.MatrixCoefficients=21937]="MatrixCoefficients",DD[DD.TransferCharacteristics=21946]="TransferCharacteristics",DD[DD.Primaries=21947]="Primaries",DD[DD.Range=21945]="Range",DD[DD.Projection=30320]="Projection",DD[DD.ProjectionType=30321]="ProjectionType",DD[DD.ProjectionPoseYaw=30323]="ProjectionPoseYaw",DD[DD.ProjectionPosePitch=30324]="ProjectionPosePitch",DD[DD.ProjectionPoseRoll=30325]="ProjectionPoseRoll",DD[DD.Attachments=423732329]="Attachments",DD[DD.AttachedFile=24999]="AttachedFile",DD[DD.FileDescription=18046]="FileDescription",DD[DD.FileName=18030]="FileName",DD[DD.FileMediaType=18016]="FileMediaType",DD[DD.FileData=18012]="FileData",DD[DD.FileUID=18094]="FileUID",DD[DD.Chapters=272869232]="Chapters",DD[DD.Tags=307544935]="Tags",DD[DD.Tag=29555]="Tag",DD[DD.Targets=25536]="Targets",DD[DD.TargetTypeValue=26826]="TargetTypeValue",DD[DD.TargetType=25546]="TargetType",DD[DD.TagTrackUID=25541]="TagTrackUID",DD[DD.TagEditionUID=25545]="TagEditionUID",DD[DD.TagChapterUID=25540]="TagChapterUID",DD[DD.TagAttachmentUID=25542]="TagAttachmentUID",DD[DD.SimpleTag=26568]="SimpleTag",DD[DD.TagName=17827]="TagName",DD[DD.TagLanguage=17530]="TagLanguage",DD[DD.TagString=17543]="TagString",DD[DD.TagBinary=17541]="TagBinary",DD[DD.ContentEncodings=28032]="ContentEncodings",DD[DD.ContentEncoding=25152]="ContentEncoding",DD[DD.ContentEncodingOrder=20529]="ContentEncodingOrder",DD[DD.ContentEncodingScope=20530]="ContentEncodingScope",DD[DD.ContentCompression=20532]="ContentCompression",DD[DD.ContentCompAlgo=16980]="ContentCompAlgo",DD[DD.ContentCompSettings=16981]="ContentCompSettings",DD[DD.ContentEncryption=20533]="ContentEncryption"}(Om||(Om={}));Om.EBML,Om.Segment,Om.SeekHead,Om.Info,Om.Cluster,Om.Tracks,Om.Cues,Om.Attachments,Om.Chapters,Om.Tags;const dm=new Uint32Array(256);for(let ik=0;ik<256;ik++){let DD=ik<<24;for(let ED=0;ED<8;ED++)DD=2147483648&DD?DD<<1^79764919:DD<<1;dm[ik]=DD>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const Dk=new Uint32Array(256);for(let ik=0;ik<256;ik++){let DD=ik<<24;for(let ED=0;ED<8;ED++)DD=2147483648&DD?DD<<1^79764919:DD<<1;Dk[ik]=DD>>>0&4294967295}const Ek=DD=>{let ED=4294967295;for(let aD=0;aD<DD.length;aD++){const cD=DD[aD];ED=(ED<<8^Dk[ED>>>24^cD])>>>0}return ED},ak=new Uint8Array(16);{const DD=gD(ak);ak[0]=0,DD.setUint16(1,45069,!1),DD.setUint16(3,1,!1),ak[5]=193,ak[6]=0,ak[7]=0,DD.setUint16(8,1,!1),DD.setUint16(10,61440,!1),DD.setUint32(12,Ek(ak.subarray(0,12)),!1)}const ck=new Uint8Array(0);class mk{constructor(DD,ED,aD,cD){let mD=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,kD=arguments.length>5?arguments[5]:void 0,TD=arguments.length>6?arguments[6]:void 0;if(this.data=DD,this.type=ED,this.timestamp=aD,this.duration=cD,this.sequenceNumber=mD,DD===ck&&void 0===kD)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===kD&&(kD=DD.byteLength),!(DD instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==ED&&"delta"!==ED)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(aD))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(cD)||cD<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(mD))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(kD)||kD<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==TD&&("object"!==typeof TD||!TD))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==TD?.alpha&&!(TD.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==TD?.alphaByteLength&&(!Number.isInteger(TD.alphaByteLength)||TD.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=kD,this.sideData=TD??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===ck}get microsecondTimestamp(){return Math.trunc(uE*this.timestamp)}get microsecondDuration(){return Math.trunc(uE*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:DD,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(DD,ED){if(!(DD instanceof EncodedVideoChunk||DD instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const aD=new Uint8Array(DD.byteLength);return DD.copyTo(aD),new mk(aD,DD.type,DD.timestamp/1e6,(DD.duration??0)/1e6,void 0,void 0,ED)}clone(DD){if(void 0!==DD&&("object"!==typeof DD||null===DD))throw new TypeError("options, when provided, must be an object.");if(void 0!==DD?.data&&!(DD.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==DD?.type&&"key"!==DD.type&&"delta"!==DD.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==DD?.timestamp&&!Number.isFinite(DD.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==DD?.duration&&!Number.isFinite(DD.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==DD?.sequenceNumber&&!Number.isFinite(DD.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==DD?.sideData&&("object"!==typeof DD.sideData||null===DD.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new mk(DD?.data??this.data,DD?.type??this.type,DD?.timestamp??this.timestamp,DD?.duration??this.duration,DD?.sequenceNumber??this.sequenceNumber,this.byteLength,DD?.sideData??this.sideData)}}var kk;!function(DD){DD[DD.PCM=1]="PCM",DD[DD.IEEE_FLOAT=3]="IEEE_FLOAT",DD[DD.ALAW=6]="ALAW",DD[DD.MULAW=7]="MULAW",DD[DD.EXTENSIBLE=65534]="EXTENSIBLE"}(kk||(kk={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let Tk=-1/0,vk=-1/0,nk=null;"undefined"!==typeof FinalizationRegistry&&(nk=new FinalizationRegistry((DD=>{const ED=performance.now();"video"===DD.type?(ED-Tk>=1e3&&(QE._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),Tk=ED),"undefined"!==typeof VideoFrame&&DD.data instanceof VideoFrame&&DD.data.close()):(ED-vk>=1e3&&(QE._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),vk=ED),"undefined"!==typeof AudioData&&DD.data instanceof AudioData&&DD.data.close())})));const sk=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(sk);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class Ik{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(DD){}close(){if(this._closingPromise)return;const DD=this._connectedTrack;if(!DD)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===DD.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==DD.output.state&&"finalized"!==DD.output.state&&DD.output._muxer.onTrackClose(DD)})()}async _flushOrWaitForOngoingClose(DD){return this._closingPromise??=(async()=>{await this._flushAndClose(DD),this._closed=!0})()}}class uk extends Ik{constructor(DD){if(super(),!Va.includes(DD))throw new TypeError(`Invalid video codec \'${DD}\'. Must be one of: ${Va.join(", ")}.`);this._codec=DD}}const yk=(DD,ED)=>{if(DD.metadata.hasOnlyKeyPackets&&"key"!==ED.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Sk extends uk{constructor(DD){super(DD)}add(DD,ED){if(!(DD instanceof mk))throw new TypeError("packet must be an EncodedPacket.");if(DD.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==ED&&(!ED||"object"!==typeof ED))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),yk(this._connectedTrack,DD),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,DD,ED)}}class Ck extends Ik{constructor(DD){if(super(),!Wa.includes(DD))throw new TypeError(`Invalid audio codec \'${DD}\'. Must be one of: ${Wa.join(", ")}.`);this._codec=DD}}class Fk extends Ik{constructor(DD){if(super(),!wa.includes(DD))throw new TypeError(`Invalid subtitle codec \'${DD}\'. Must be one of: ${wa.join(", ")}.`);this._codec=DD}}class jk{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((DD=>Va.includes(DD)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((DD=>Wa.includes(DD)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((DD=>wa.includes(DD)))}_codecUnsupportedHint(DD){return""}_isFragmentedIsobmff(){return!1}}class Vk extends jk{constructor(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!DD||"object"!==typeof DD)throw new TypeError("options must be an object.");if(void 0!==DD.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(DD.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==DD.minimumFragmentDuration&&(!FE(DD.minimumFragmentDuration)||DD.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==DD.onFtyp&&"function"!==typeof DD.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==DD.onMoov&&"function"!==typeof DD.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==DD.onMdat&&"function"!==typeof DD.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==DD.onMoof&&"function"!==typeof DD.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==DD.metadataFormat&&!["mdir","mdta","udta","auto"].includes(DD.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=DD}getSupportedTrackCounts(){const DD=2**32-1;return{video:{min:0,max:DD},audio:{min:0,max:DD},subtitle:{min:0,max:DD},total:{min:0,max:DD}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(DD){return new Zm(DD,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class ek extends Vk{constructor(DD){super(DD)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Va,...ba,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...wa]}_codecUnsupportedHint(DD){return(new Wk).getSupportedCodecs().includes(DD)?" Switching to MOV will grant support for this codec.":""}}class bk extends Vk{constructor(DD){super(DD)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Va,...ba,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...wa]}}class Wk extends Vk{constructor(DD){super(DD)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Va,...Wa]}_codecUnsupportedHint(DD){return(new ek).getSupportedCodecs().includes(DD)?" Switching to MP4 will grant support for this codec.":""}}const wk=["video","audio","subtitle"];class Mk{constructor(DD,ED,aD,cD,mD){this.id=DD,this.output=ED,this.type=aD,this.source=cD,this.metadata=mD}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(DD){if(!(DD instanceof Mk))throw new TypeError("other must be an OutputTrack.");if(this===DD)return!1;const ED=VE(this.metadata.group),aD=VE(DD.metadata.group);for(const cD of ED){if(this.type!==DD.type&&aD.some((DD=>cD===DD)))return!0;if(aD.some((DD=>cD._pairedGroups.has(DD))))return!0}return!1}}class Ak extends Mk{constructor(DD,ED,aD,cD){super(DD,ED,"video",aD,cD)}}class Pk extends Mk{constructor(DD,ED,aD,cD){super(DD,ED,"audio",aD,cD)}}class Nk extends Mk{constructor(DD,ED,aD,cD){super(DD,ED,"subtitle",aD,cD)}}class Gk{constructor(){this._pairedGroups=new Set}pairWith(DD){if(!(DD instanceof Gk))throw new TypeError("other must be an OutputTrackGroup.");if(this===DD)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(DD),DD._pairedGroups.add(this)}}const tk=DD=>{if(!DD||"object"!==typeof DD)throw new TypeError("metadata must be an object.");if(void 0!==DD.languageCode&&(ED=DD.languageCode,!IE.test(ED)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var ED;if(void 0!==DD.name&&"string"!==typeof DD.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==DD.disposition&&(DD=>{if(!DD||"object"!==typeof DD)throw new TypeError("disposition must be an object.");if(void 0!==DD.default&&"boolean"!==typeof DD.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==DD.primary&&"boolean"!==typeof DD.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==DD.forced&&"boolean"!==typeof DD.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==DD.original&&"boolean"!==typeof DD.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==DD.commentary&&"boolean"!==typeof DD.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==DD.hearingImpaired&&"boolean"!==typeof DD.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==DD.visuallyImpaired&&"boolean"!==typeof DD.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(DD.disposition),void 0!==DD.maximumPacketCount&&(!Number.isInteger(DD.maximumPacketCount)||DD.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==DD.bitrate&&(!Number.isFinite(DD.bitrate)||DD.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==DD.averageBitrate&&(!Number.isFinite(DD.averageBitrate)||DD.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==DD.group&&!(DD.group instanceof Gk)&&(!Array.isArray(DD.group)||DD.group.some((DD=>!(DD instanceof Gk)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class Kk extends eE{get target(){const DD="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(DD);const ED=this._getRootTarget();if(SE(ED))throw new TypeError(DD);return ED}constructor(DD){if(super(),this.state="pending",this.defaultTrackGroup=new Gk,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new mE,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!DD||"object"!==typeof DD)throw new TypeError("options must be an object.");if(!(DD.format instanceof jk))throw new TypeError("options.format must be an OutputFormat.");if(!(DD.target instanceof om||DD.target instanceof lm))throw new TypeError("options.target must be a Target or a PathedTarget.");if(DD.target instanceof om&&this._rememberTarget(DD.target),void 0!==DD.initTarget&&!(DD.initTarget instanceof om)&&"function"!==typeof DD.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==DD.onFinalize&&"function"!==typeof DD.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=DD.format,this._target=DD.target,this._onFinalize=DD.onFinalize??null,this._initTarget=DD.initTarget??null,this._initTarget instanceof om&&this._rememberTarget(this._initTarget),this._muxer=DD.format._createMuxer(this)}_getTargetValidated(DD){oD(this._target instanceof lm);const ED=this._target.getTarget(DD),aD=DD=>{if(!(DD instanceof om))throw new TypeError("getTarget must return a Target.");return DD};return SE(ED)?ED.then(aD):aD(ED)}async _getTarget(DD){oD(this._target instanceof lm);const ED=await this._getTargetValidated(DD);return this._emit("target",{target:ED,request:DD,isRoot:DD.isRoot}),"canceled"===this.state?await ED._close():this._rememberTarget(ED),ED}_rememberTarget(DD){this._unfinalizedTargets.add(DD),DD.on("finalized",(()=>this._unfinalizedTargets.delete(DD)),{once:!0})}async _getInitTarget(){if(oD(null!==this._initTarget),this._initTarget instanceof om)return this._initTarget;const DD=await this._initTarget();return"canceled"===this.state?await DD._close():this._rememberTarget(DD),DD}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof om)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const DD={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},ED=this._getTargetValidated(DD),aD=ED=>("canceled"===this.state?ED._close():this._rememberTarget(ED),this._emit("target",{target:ED,request:DD,isRoot:!0}),this._rootTarget=ED,ED);return SE(ED)?this._rootTargetPromise=ED.then(aD):aD(ED)}_getRootWriter(DD){return this._rootWriterPromise??=(async()=>{const ED=await this._getRootTarget(),aD=new Xm(ED,"boolean"===typeof DD?DD:DD(ED));return aD.start(),aD})()}addVideoTrack(DD){let ED=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(DD instanceof uk))throw new TypeError("source must be a VideoSource.");if(tk(ED),void 0!==ED.rotation&&![0,90,180,270].includes(ED.rotation))throw new TypeError(`Invalid video rotation: ${ED.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==ED.flip&&"boolean"!==typeof ED.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==ED.transformationMatrix&&(!Array.isArray(ED.transformationMatrix)||9!==ED.transformationMatrix.length||!ED.transformationMatrix.every((DD=>Number.isFinite(DD)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==ED.frameRate&&(!Number.isFinite(ED.frameRate)||ED.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${ED.frameRate}. Must be a positive number.`);if(void 0!==ED.hasOnlyKeyPackets&&"boolean"!==typeof ED.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==ED.canBeTransparent&&"boolean"!==typeof ED.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==ED.decoderConfig&&Ja({decoderConfig:ED.decoderConfig},DD._codec),void 0!==ED.primingPacket){if(!(ED.primingPacket instanceof mk))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ED.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const aD={...ED};return aD.group??=this.defaultTrackGroup,this._addTrack(new Ak(this.tracks.length+1,this,DD,aD))}addAudioTrack(DD){let ED=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(DD instanceof Ck))throw new TypeError("source must be an AudioSource.");if(tk(ED),void 0!==ED.decoderConfig&&Xa({decoderConfig:ED.decoderConfig},DD._codec),void 0!==ED.primingPacket){if(!(ED.primingPacket instanceof mk))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===ED.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const aD={...ED};return aD.group??=this.defaultTrackGroup,this._addTrack(new Pk(this.tracks.length+1,this,DD,aD))}addSubtitleTrack(DD){let ED=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(DD instanceof Fk))throw new TypeError("source must be a SubtitleSource.");tk(ED);const aD={...ED};return aD.group??=this.defaultTrackGroup,this._addTrack(new Nk(this.tracks.length+1,this,DD,aD))}setMetadataTags(DD){if((DD=>{if(!DD||"object"!==typeof DD)throw new TypeError("tags must be an object.");if(void 0!==DD.title&&"string"!==typeof DD.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==DD.description&&"string"!==typeof DD.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==DD.artist&&"string"!==typeof DD.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==DD.album&&"string"!==typeof DD.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==DD.albumArtist&&"string"!==typeof DD.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==DD.trackNumber&&(!Number.isInteger(DD.trackNumber)||DD.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==DD.tracksTotal&&(!Number.isInteger(DD.tracksTotal)||DD.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==DD.discNumber&&(!Number.isInteger(DD.discNumber)||DD.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==DD.discsTotal&&(!Number.isInteger(DD.discsTotal)||DD.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==DD.genre&&"string"!==typeof DD.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==DD.date&&(!(DD.date instanceof Date)||Number.isNaN(DD.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==DD.beatsPerMinute&&(!Number.isInteger(DD.beatsPerMinute)||DD.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==DD.lyrics&&"string"!==typeof DD.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==DD.images){if(!Array.isArray(DD.images))throw new TypeError("tags.images, when provided, must be an array.");for(const ED of DD.images){if(!ED||"object"!==typeof ED)throw new TypeError("Each image in tags.images must be an object.");if(!(ED.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof ED.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(ED.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==DD.comment&&"string"!==typeof DD.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==DD.raw){if(!DD.raw||"object"!==typeof DD.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const ED of Object.values(DD.raw))if(null!==ED&&"string"!==typeof ED&&(!Array.isArray(ED)||!ED.every((DD=>"string"===typeof DD)))&&!(ED instanceof Uint8Array)&&!(ED instanceof WE)&&!(ED instanceof wE)&&!bE(ED))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(DD),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=DD}_addTrack(DD){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(DD.source._connectedTrack)throw new Error("Source is already used for a track.");const ED=this.format.getSupportedTrackCounts(),aD=this.tracks.reduce(((ED,aD)=>ED+(aD.type===DD.type?1:0)),0),cD=ED[DD.type].max;if(aD===cD)throw new Error(0===cD?`${this.format._name} does not support ${DD.type} tracks.`:`${this.format._name} does not support more than ${cD} ${DD.type} track`+(1===cD?"":"s")+".");const mD=ED.total.max;if(this.tracks.length===mD)throw new Error(`${this.format._name} does not support more than ${mD} tracks`+(1===mD?"":"s")+" in total.");if(DD.isVideoTrack()){const ED=this.format.getSupportedVideoCodecs();if(0===ED.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(DD.source._codec));if(!ED.includes(DD.source._codec))throw new Error(`Codec \'${DD.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${ED.map((DD=>`\'${DD}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(DD.source._codec))}else if(DD.isAudioTrack()){const ED=this.format.getSupportedAudioCodecs();if(0===ED.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(DD.source._codec));if(!ED.includes(DD.source._codec))throw new Error(`Codec \'${DD.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${ED.map((DD=>`\'${DD}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(DD.source._codec))}else if(DD.isSubtitleTrack()){const ED=this.format.getSupportedSubtitleCodecs();if(0===ED.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(DD.source._codec));if(!ED.includes(DD.source._codec))throw new Error(`Codec \'${DD.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${ED.map((DD=>`\'${DD}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(DD.source._codec))}return this.tracks.push(DD),DD.source._connectedTrack=DD,DD}hasEnoughTracks(){const DD=this.format.getSupportedTrackCounts();for(const aD of wk){if(this.tracks.reduce(((DD,ED)=>DD+(ED.type===aD?1:0)),0)<DD[aD].min)return!1}const ED=DD.total.min;return!(this.tracks.length<ED)}async start(){const DD=this.format.getSupportedTrackCounts();for(const aD of wk){const ED=this.tracks.reduce(((DD,ED)=>DD+(ED.type===aD?1:0)),0),cD=DD[aD].min;if(ED<cD)throw new Error(cD===DD[aD].max?`${this.format._name} requires exactly ${cD} ${aD} track${1===cD?"":"s"}.`:`${this.format._name} requires at least ${cD} ${aD} track${1===cD?"":"s"}.`)}const ED=DD.total.min;if(this.tracks.length<ED)throw new Error(ED===DD.total.max?`${this.format._name} requires exactly ${ED} track`+(1===ED?"":"s")+".":`${this.format._name} requires at least ${ED} track`+(1===ED?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(QE._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const DD=this._mutex.acquire();try{await this._muxer.start();const DD=this.tracks.map((DD=>DD.source._start()));await Promise.all(DD)}finally{(await DD)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const DD=await this._mutex.acquire();try{const DD=this.tracks.map((DD=>DD.source._flushOrWaitForOngoingClose(!0)));await Promise.all(DD),await Promise.all([...this._unfinalizedTargets].map((DD=>DD._close()))),this._unfinalizedTargets.clear()}finally{DD()}})():void("finalized"===this.state&&QE._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(QE._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const DD=await this._mutex.acquire();try{const DD=this.tracks.map((DD=>DD.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(DD),await this._muxer.finalize(),this._rootWriterPromise){const DD=await this._rootWriterPromise;DD.finalized||(await DD.flush(),await DD.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(ED){throw this.state="canceled",ED}finally{await Promise.all([...this._unfinalizedTargets].map((DD=>DD._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),DD()}})()}}class Hk{constructor(DD,ED,aD,cD,mD){this.frameDurationS=aD,this.onFragment=mD,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=ED,this.lastTimestampUs=ED;const kD=DD=>{this.boxes.push(DD)};this.output=new Kk({format:new ek({fastStart:"fragmented",minimumFragmentDuration:cD,onFtyp:kD,onMoov:kD,onMoof:kD,onMdat:DD=>{kD(DD),this.fragmentDone()}}),target:new zm}),this.source=new Sk(DD),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(DD,ED){const aD=new Uint8Array(DD.byteLength);DD.copyTo(aD),this.addData(aD,DD.type,DD.timestamp,ED)}addData(DD,ED,aD,cD){const mD=new mk(DD,ED,(aD-this.firstTimestampUs)/1e6,this.frameDurationS),kD=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,aD),this.pending=this.pending.then((()=>(this.addingTimestampUs=aD,this.source.add(mD,kD?{decoderConfig:cD}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var DD;const ED=Qk(this.boxes);this.boxes=[],this.onFragment({bytes:ED,endUs:null!==(DD=this.addingTimestampUs)&&void 0!==DD?DD:this.lastTimestampUs+1e6*this.frameDurationS})}}function Qk(DD){const ED=new Uint8Array(DD.reduce(((DD,ED)=>DD+ED.byteLength),0));let aD=0;for(const cD of DD)ED.set(cD,aD),aD+=cD.byteLength;return ED}class rk{constructor(DD,ED,aD,cD){this.plan=DD,this.emit=aD,this.onSlotsLow=cD,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=ED}get partCount(){return this.nextIndex}addFragment(DD){let{bytes:ED,endUs:aD}=DD;this.pendingBytes>0&&this.pendingBytes+ED.byteLength>this.plan.maxBytes&&this.emitPending();let cD=0;for(;ED.byteLength-cD>this.plan.maxBytes-this.pendingBytes;){const DD=this.plan.maxBytes-this.pendingBytes;this.hold(ED.subarray(cD,cD+DD)),cD+=DD,this.emitPending()}this.hold(ED.subarray(cD)),this.completeUntilUs=aD,aD-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(DD){this.pending.push(DD),this.pendingBytes+=DD.byteLength}emitPending(){var DD;const ED=Qk(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(DD=this.completeUntilUs)&&void 0!==DD?DD:this.partStartUs,this.emit({index:this.nextIndex++,bytes:ED,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class qk{constructor(DD,ED,aD,cD){let mD=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,TD=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=DD,this.partPlan=ED,this.post=aD,this.onSegmentEncoded=cD,this.journal=mD,this.onMuxFailed=TD,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new kD,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(DD){this.clock.noteArrival(DD)}recordingMs(DD){return this.clock.recordingMs(DD)}requestCut(){this.cutRequested=!0}needsKeyFrame(DD){const ED=null===this.segment?0:(DD-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||ED>=this.segmentDurationMs))&&(this.pendingCutUs=DD);const aD=this.keyFrameMissed||this.pendingCutUs===DD;return this.cutRequested=!1,this.keyFrameMissed=!1,aD}onChunk(DD,ED,aD){if(null!==ED&&void 0!==ED&&ED.decoderConfig&&(this.decoderConfig=ED.decoderConfig),null!==this.pendingCutUs&&DD.timestamp>=this.pendingCutUs){if("key"!==DD.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(DD.timestamp,aD),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const cD=this.segment;if(null===cD.journalHeader)return cD.mp4.add(DD,this.decoderConfig),DD.byteLength;const mD=new Uint8Array(DD.byteLength);return DD.copyTo(mD),cD.mp4.addData(mD,DD.type,DD.timestamp,this.decoderConfig),cD.chunkTimestampsUs.push(DD.timestamp),cD.unjournaled.push({recordingId:cD.journalHeader.recordingId,segmentId:cD.journalId,index:cD.chunkCount++,timestampUs:DD.timestamp,key:"key"===DD.type,data:mD}),performance.now()-cD.lastJournalMs>=250&&this.journalChunks(cD),DD.byteLength}openSegment(DD,ED){const aD=this.nextJournalId++,cD=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:aD,containerCodec:ED.containerCodec,codec:ED.codec,width:ED.width,height:ED.height,fps:ED.fps,decoderConfig:this.decoderConfig,firstTimestampUs:DD,epochOffsetMs:this.clock.epochOffsetMs}:null,mD=[],kD=new rk(this.partPlan,DD,(kD=>{this.postPart(aD,ED,DD,kD,null===cD?null:mD)}),(()=>{var DD;(null===(DD=this.segment)||void 0===DD?void 0:DD.journalId)===aD&&this.requestCut()})),TD=this.partPlan.keyframeIntervalMs/1e3*.9,vD=new Hk(ED.containerCodec,DD,1/ED.fps,TD,(DD=>{kD.addFragment(DD)}));return this.post({type:"videoSegmentOpened",journalId:aD}),{mp4:vD,parts:kD,format:ED,journalId:aD,journalHeader:cD,unjournaled:[],chunkTimestampsUs:mD,chunkCount:0,lastJournalMs:performance.now()}}postPart(DD,ED,aD,cD,mD){const{width:kD,height:TD,codec:vD,fps:nD}=ED,{startMs:sD}=function(DD,ED,aD,cD){const mD=DD/1e3+aD;return{startMs:mD,endMs:mD+ED/1e3+1e3/cD}}(aD,0,this.clock.epochOffsetMs,nD),{completeUntilUs:ID}=cD,uD=null===ID?sD:this.recordingMs(ID),yD=cD.bytes.buffer,SD=null===mD||null===ID?null:function(DD,ED){let aD=0,cD=DD.length;for(;aD<cD;){const mD=aD+cD>>1;DD[mD]<ED?aD=mD+1:cD=mD}return aD}(mD,ID);this.post({type:"videoPart",journalId:DD,index:cD.index,bytes:yD,meta:{startMs:sD,endMs:uD,width:kD,height:TD,codec:vD},completeUntilUs:ID,completeUntilIndex:SD},[yD])}journalChunks(DD){const ED=DD.journalHeader;null!==this.journal&&null!==ED&&0!==DD.unjournaled.length&&(ED.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...ED},DD.unjournaled),DD.unjournaled=[],DD.lastJournalMs=performance.now())}closeSegment(DD){const ED=this.segment;this.segment=null,this.pendingCutUs=null,null!==ED&&(DD&&this.onSegmentEncoded(),this.journalChunks(ED),this.finishing=this.finishing.then((async()=>{let DD=null;try{await ED.mp4.finish()}catch(aD){DD=aD}ED.parts.finish(),this.post({type:"videoSegmentClosed",journalId:ED.journalId,parts:ED.parts.partCount}),null!==DD&&(console.error("Failed to finish a session replay video segment.",DD),this.onMuxFailed(DD instanceof Error?DD.message:String(DD)))})).catch((DD=>{console.error("Failed to close a session replay video segment.",DD)})))}whenFinished(){return this.finishing}}function Bk(DD,ED){return null!==DD&&ED>=DD}class Jk{constructor(DD,ED,aD,cD,mD){let kD=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=DD,this.cssSize=aD,this.post=cD,this.encoderPreference=mD,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new XD,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new GD(function(DD){const ED=PD.map((ED=>ND(DD,ED)));let aD=ED.length-1;for(;aD>0&&ED[aD].maxFps===ED[aD-1].maxFps&&ED[aD].maxMacroblocks===ED[aD-1].maxMacroblocks;)aD--;return aD}(DD)),this.limiter=new rD(DD.maxFps),this.captureFps=DD.maxFps,this.segmenter=new qk(DD.segmentDurationMs,ED,cD,(()=>{this.encoderFailures=0}),kD,(DD=>{this.stopVideo(`Muxer failed: ${DD}`)})),this.still=new SD(cD),this.stats=this.emptyStats()}handleFrame(DD,ED,aD){const cD=performance.now();try{this.stats.deliveredFrames++;const mD=DD.timestamp/1e3;if(this.segmenter.noteFrameArrival(mD),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(mD))return void this.stats.droppedForFpsCap++;if(this.still.offer(DD,this.segmenter.recordingMs(DD.timestamp)),null===aD)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(ED),this.noteCaptureFps(aD,cD),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Bk(this.rebuildDueMs,cD)||Bk(this.fpsRebuildDueMs,cD)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Bk(this.rebuildDueMs,cD)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Bk(this.fpsRebuildDueMs,cD)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,DD)}finally{DD.close();const ED=performance.now()-cD;this.stats.workerBusyMs+=ED,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,ED),this.maybePostStats(cD)}}resize(DD){0!==DD.width&&0!==DD.height&&(this.cssSize=DD,this.scheduleRebuildIfSizeChanged())}updateHealth(DD,ED){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const aD=this.quality.getLevelIndex(),cD=this.levelLimits().maxMacroblocks,mD=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:DD,pingMs:ED});if(this.backpressureDropsSinceHealth=0,mD){const{maxFps:DD,maxMacroblocks:ED}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:DD,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(DD),this.quality.getLevelIndex()<aD?this.rebuildDueMs=performance.now()+2e3:(null===this.active||ED!==cD||DD<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(DD){return this.hidden=DD,DD?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(DD){this.suspended=!0;const ED=this.operations.then(DD).catch((DD=>{console.error("Session replay encoder operation failed.",DD)})).finally((()=>{this.operations===ED&&(this.suspended=!1)}));return this.operations=ED,ED}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var DD;null===(DD=this.active)||void 0===DD||DD.encoder.close(),this.active=null}async drainAndCloseSegment(){const DD=this.active;null===DD||await async function(DD,ED){let aD;const cD=new Promise((DD=>{aD=setTimeout((()=>{DD(!1)}),ED)}));try{return await Promise.race([DD.then((()=>!0)),cD])}finally{clearTimeout(aD)}}(DD.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(DD,"flush timed out")}encode(DD,ED){const aD=this.segmenter.needsKeyFrame(ED.timestamp)||ED.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;aD&&(this.lastKeyframeUs=ED.timestamp);const cD=this.scaleToEncoder(DD,ED);try{DD.encoder.encode(cD,{keyFrame:aD})}catch(mD){return void(mD instanceof DOMException&&("InvalidStateError"===mD.name||"EncodingError"===mD.name)?this.failEncoder(DD,mD.message):++this.refusedFrames>=30?this.failEncoder(DD,`refused 30 frames in a row: ${String(mD)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",mD))}finally{cD!==ED&&cD.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(DD,ED){let aD=ED;if(!this.scalerFailed)try{aD=this.scaler.scale(ED,DD.size)}catch(cD){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",cD)}return aD.displayWidth===DD.size.width&&aD.displayHeight===DD.size.height||(DD.sentMismatchedFrame=!0),aD}onEncoderOutput(DD,ED,aD){const cD=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(DD,ED,{containerCodec:aD.candidate.containerCodec,codec:aD.candidate.config.codec,width:aD.size.width,height:aD.size.height,fps:aD.fps}),this.stats.workerBusyMs+=performance.now()-cD}noteBackingSize(DD){null!==this.backingSize&&tD(this.backingSize,DD)||(this.backingSize=DD,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(DD,ED){this.captureFps=DD,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=ED+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(DD){return!tD(DD.size,this.targetSize())||DD.maxMacroblocks!==this.levelLimits().maxMacroblocks||DD.fps!==this.encodeFps()}targetSize(){var DD;return function(DD,ED,aD){const cD=ED.width*ED.height<DD.width*DD.height?ED:DD;let mD=KD(Math.max(cD.width,64)),kD=KD(Math.max(cD.height,64));if(HD({width:mD,height:kD})>aD){const DD=mD,ED=kD;for(mD=KD(mD*Math.sqrt(16*aD*16/(mD*kD))),kD=KD(mD*ED/DD);HD({width:mD,height:kD})>aD;)mD-=2,kD=KD(mD*ED/DD)}return{width:mD,height:kD}}(this.cssSize,null!==(DD=this.backingSize)&&void 0!==DD?DD:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||tD(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const DD=performance.now(),ED=this.encodeFps(),aD=this.targetSize(),{maxMacroblocks:cD}=this.levelLimits(),mD=cD/this.config.maxMacroblocks,kD=function(DD){const ED={width:DD.width,height:DD.height,bitrate:DD.bitrate,framerate:DD.maxFps},aD=[],cD=[DD.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],mD=DD.preferQualityLatency?RD:JD;for(const kD of cD)for(const DD of qD)for(const cD of BD)for(const TD of mD)aD.push({config:{...ED,codec:DD,hardwareAcceleration:kD,bitrateMode:cD,latencyMode:TD,avc:{format:"avc"}},containerCodec:"avc"});return aD.push({config:{...ED,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),aD}({...aD,bitrate:Math.round(QD(this.config,aD,mD)*ED/this.config.maxFps),maxFps:ED,...this.encoderPreference});let TD=null,vD=0;for(let uD=this.firstViableCandidate;uD<kD.length&&null===TD;uD++){const DD=await VideoEncoder.isConfigSupported(kD[uD].config).catch((DD=>(console.warn("VideoEncoder.isConfigSupported threw.",kD[uD].config,DD),null)));null!==DD&&void 0!==DD&&DD.supported&&(TD=kD[uD],vD=uD,this.firstViableCandidate=uD)}if(null===TD)return void this.markUnavailable(`No supported encoder config at ${aD.width}x${aD.height}`);const nD=new VideoEncoder({output:(DD,ED)=>{this.onEncoderOutput(DD,ED,sD)},error:DD=>{this.failEncoder(sD,DD.message)}}),sD={encoder:nD,candidates:kD,candidateIndex:vD,candidate:TD,size:aD,fps:ED,maxMacroblocks:cD,sentMismatchedFrame:!1};this.active=sD,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Bk(this.rebuildDueMs,DD)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{nD.configure(TD.config)}catch(ID){return void this.failEncoder(sD,ID instanceof Error?ID.message:String(ID))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return ND(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(DD,ED){console.error("Session replay encoder failed.",DD.candidate.config,ED),this.active===DD&&(this.active=null,"closed"!==DD.encoder.state&&DD.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(DD,ED,aD){var cD;let mD=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const kD=null===(cD=DD[ED])||void 0===cD?void 0:cD.config.hardwareAcceleration;if(!("prefer-hardware"===kD&&aD||"no-preference"!==kD&&mD))return ED+1;for(let TD=ED+1;TD<DD.length;TD++)if(DD[TD].config.hardwareAcceleration!==kD)return TD;return DD.length}(DD.candidates,DD.candidateIndex,DD.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${ED}`))}stopVideo(DD){if(this.unavailable)return;const ED=this.active;this.active=null,null!==ED&&"closed"!==ED.encoder.state&&ED.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(DD)}markUnavailable(DD){console.warn(`Session replay video stopped: ${DD}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:DD})}))}maybePostStats(DD){var ED,aD,cD,mD;const kD=DD-this.statsWindowStartMs;if(kD<5e3)return;const TD=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:kD,qualityLevel:this.quality.getLevelIndex(),codec:null!==(ED=null===TD||void 0===TD?void 0:TD.candidate.config.codec)&&void 0!==ED?ED:null,hardwareAcceleration:null!==(aD=null===TD||void 0===TD?void 0:TD.candidate.config.hardwareAcceleration)&&void 0!==aD?aD:null,encodeWidth:null!==(cD=null===TD||void 0===TD?void 0:TD.size.width)&&void 0!==cD?cD:0,encodeHeight:null!==(mD=null===TD||void 0===TD?void 0:TD.size.height)&&void 0!==mD?mD:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=DD}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Rk=null,Xk=null,Lk=0;function xk(DD){let ED=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(DD,{transfer:ED})}self.onmessage=DD=>{const ED=DD.data;if("stillsInit"!==ED.type)if(null===Xk)switch(ED.type){case"init":Rk=new Jk(ED.videoConfig,ED.partPlan,ED.cssSize,xk,ED.encoderPreference,ED.journalRecordingId&&MD.supported?{recordingId:ED.journalRecordingId,journal:new MD}:null);break;case"frame":if(null===Rk){console.warn("Session replay video worker got a frame before its pipeline started"),ED.image.close();break}!function(DD,ED,aD,cD,mD){if(ED instanceof VideoFrame)return void DD.handleFrame(ED,cD,mD);let kD;try{kD=new VideoFrame(ED,{timestamp:aD})}catch(TD){return 0===Lk++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",TD),void(30===Lk&&DD.stopVideo(`Bitmap frames keep failing: ${TD instanceof Error?TD.message:String(TD)}`))}finally{ED.close()}Lk=0,DD.handleFrame(kD,cD,mD)}(Rk,ED.image,ED.timestampUs,ED.ty,ED.captureFps);break;case"resize":Rk.resize(ED.cssSize);break;case"health":Rk.updateHealth(ED.gameFps,ED.pingMs);break;case"hidden":Rk.setHidden(ED.hidden);break;case"flush":Rk.flushSegment();break;case"cut":Rk.cutAtNextFrame();break;case"gameJoined":Rk.gameJoined()}else!function(DD,ED){switch(ED.type){case"frame":ED.image instanceof ImageBitmap?DD.handleFrame(ED.image,ED.timestampUs,ED.captureFps):ED.image.close();break;case"hidden":DD.setHidden(ED.hidden);break;case"flush":case"cut":case"gameJoined":DD.flush()}}(Xk,ED);else Xk=new FD(ED.plan,xk)}})();', "Worker", void 0, aD.p + "sessionReplayVideo.worker.04efeff1.worker.js")
    }

    function IE(DD) {
      return Math.max(2, 2 * Math.floor(DD / 2))
    }

    function uE(DD) {
      return Math.ceil(DD.width / 16) * Math.ceil(DD.height / 16)
    }
    class yE {
      constructor(DD) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / DD
      }
      setMaxFps(DD) {
        const ED = 1e3 / DD;
        this.nextDueMs += ED - this.intervalMs, this.intervalMs = ED
      }
      shouldKeep(DD) {
        return !(DD < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = DD - this.nextDueMs > this.intervalMs ? DD + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class SE {
      constructor(DD, ED, aD) {
        this.budgetMsPerSecond = DD, this.minFps = ED, this.smoothedCostMs = aD
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(DD) {
        const ED = this.paused ? .5 : .05;
        this.smoothedCostMs += (DD - this.smoothedCostMs) * ED
      }
      maxFps(DD) {
        return this.paused ? .1 : Math.min(DD, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class CE {
      static isSupported() {
        const DD = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== DD && "requestFrame" in DD.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(DD, ED, aD) {
        this.onFrame = ED, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = DD.captureStream(0);
        const cD = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in cD ? cD : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(aD), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const DD of this.stream.getTracks()) DD.stop();
        this.video.srcObject = null
      }
    }
    class FE {
      constructor(DD, ED, aD, cD, mD) {
        this.worker = DD, this.grab = cD, this.events = mD, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = aD.msPerSecond, this.frameCostFloorMs = aD.frameCostFloorMs, this.budget = new SE(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = ED, this.captureFps = this.budgetedFps(), this.frameLimiter = new yE(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(DD) {
        if (this.stop(), this.render = DD, "stream" === this.grab.path) {
          const ED = new CE(DD.canvas, (DD => {
            this.onStreamFrame(DD)
          }), (DD => {
            this.stream === ED && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${DD instanceof Error?DD.message:String(DD)}`))
          }));
          this.stream = ED
        }
      }
      stop() {
        var DD;
        this.render = null, this.pendingGrab = null, null === (DD = this.stream) || void 0 === DD || DD.close(), this.stream = null
      }
      setMaxFps(DD) {
        this.wantedFps = DD, this.applyFps()
      }
      onAfterRender() {
        const DD = performance.timeOrigin + performance.now(),
          ED = this.render;
        if (null === ED) return;
        const aD = performance.now();
        if (null !== this.pendingGrab) {
          if (aD - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(DD)) return;
        const cD = {
          startMs: aD,
          timestampUs: Math.round(1e3 * DD),
          ty: {
            width: ED.canvas.width,
            height: ED.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, cD) : "bitmap" === this.grab.path ? this.grabBitmap(ED.canvas, cD) : this.grabVideoFrame(ED.canvas, cD)
      }
      requestStreamFrame(DD, ED) {
        this.pendingGrab = ED;
        try {
          DD.request()
        } catch (aD) {
          return this.pendingGrab = null, void this.grabFailed(aD)
        }
        ED.syncMs = performance.now() - ED.startMs
      }
      grabVideoFrame(DD, ED) {
        let aD;
        try {
          aD = new VideoFrame(DD, {
            timestamp: ED.timestampUs
          })
        } catch (cD) {
          return void this.grabFailed(cD)
        }
        this.deliver(aD, ED), this.recordCost(Math.max(2 * (performance.now() - ED.startMs), this.frameCostFloorMs))
      }
      grabBitmap(DD, ED) {
        const aD = this.grab.cssSize(),
          cD = function(DD, ED, aD) {
            const cD = ED.width * ED.height < DD.width * DD.height ? ED : DD;
            let mD = IE(Math.max(cD.width, 64)),
              kD = IE(Math.max(cD.height, 64));
            if (uE({
                width: mD,
                height: kD
              }) > aD) {
              const DD = mD,
                ED = kD;
              for (mD = IE(mD * Math.sqrt(16 * aD * 16 / (mD * kD))), kD = IE(mD * ED / DD); uE({
                  width: mD,
                  height: kD
                }) > aD;) mD -= 2, kD = IE(mD * ED / DD)
            }
            return {
              width: mD,
              height: kD
            }
          }(0 === aD.width ? ED.ty : aD, ED.ty, this.grab.maxMacroblocks);
        this.pendingGrab = ED, createImageBitmap(DD, {
          resizeWidth: cD.width,
          resizeHeight: cD.height,
          resizeQuality: "low"
        }).then((DD => {
          this.pendingGrab === ED ? (this.pendingGrab = null, this.deliverMeasured(DD, ED)) : DD.close()
        }), (DD => {
          this.pendingGrab === ED && (this.pendingGrab = null, this.grabFailed(DD))
        })), ED.syncMs = performance.now() - ED.startMs
      }
      onStreamFrame(DD) {
        const ED = this.pendingGrab;
        if (null === ED) return;
        this.pendingGrab = null;
        const aD = performance.now();
        let cD;
        try {
          cD = new VideoFrame(DD, {
            timestamp: ED.timestampUs
          })
        } catch (mD) {
          return void this.grabFailed(mD)
        }
        ED.syncMs += performance.now() - aD, this.deliverMeasured(cD, ED)
      }
      deliverMeasured(DD, ED) {
        const aD = performance.now();
        this.deliver(DD, ED), this.recordCost(Math.max(ED.syncMs + performance.now() - aD, this.frameCostFloorMs))
      }
      deliver(DD, ED) {
        const aD = {
          type: "frame",
          image: DD,
          timestampUs: ED.timestampUs,
          ty: ED.ty,
          captureFps: ED.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(aD, [DD])
        } catch (cD) {
          return DD.close(), void this.grabFailed(cD)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(DD) {
        this.budget.record(DD), this.applyFps()
      }
      grabFailed(DD) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", DD);
        !(DD instanceof DOMException && "InvalidStateError" === DD.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${DD instanceof Error?DD.message:String(DD)}`))
      }
      applyFps() {
        const DD = this.budgetedFps();
        if (DD === this.captureFps) return;
        this.captureFps = DD, this.frameLimiter.setMaxFps(DD);
        const ED = this.budgetMsPerSecond > 0 && this.budget.paused;
        ED !== this.paused && (this.paused = ED, this.events.pausedChanged(ED, this.budget.averageCostMs), ED && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var jE = aD(1656);
    class VE {
      constructor(DD) {
        this.events = DD, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var DD;
        const ED = (0, jE.zb)().gameRender();
        if (null === ED || ED.canvas === this.canvas) return ED;
        const aD = null !== this.canvas;
        return this.canvas = ED.canvas, this.observe(ED.canvas, null !== (DD = ED.contextEvents) && void 0 !== DD ? DD : ED.canvas), aD ? this.events.onCanvasSwapped(ED) : this.events.onFirstCanvas(ED), ED
      }
      stop() {
        var DD, ED;
        null === (DD = this.resizeObserver) || void 0 === DD || DD.disconnect(), null === (ED = this.listeners) || void 0 === ED || ED.abort()
      }
      observe(DD, ED) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: aD
        } = this.listeners;
        ED.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: aD
        }), ED.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: aD
        });
        const cD = DD.getBoundingClientRect();
        this.size = {
          width: Math.round(cD.width),
          height: Math.round(cD.height)
        }, this.resizeObserver = new ResizeObserver((DD => {
          const ED = DD[DD.length - 1].contentRect,
            aD = {
              width: Math.round(ED.width),
              height: Math.round(ED.height)
            };
          0 !== aD.width && 0 !== aD.height && (this.size = aD, this.events.onResized(aD))
        })), this.resizeObserver.observe(DD)
      }
    }
    const eE = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      bE = 12e4;
    class WE extends Error {
      constructor(DD, ED) {
        super(ED), this.reason = DD
      }
    }
    class wE {
      constructor(DD, ED, aD, cD, mD) {
        this.access = DD, this.uploadToken = ED, this.transport = aD, this.callbacks = cD, this.options = mD, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(DD) {
        return this.segments.has(DD)
      }
      open(DD, ED) {
        this.segments.set(DD, {
          journalId: DD,
          sequence: ED,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(DD, ED) {
        const aD = this.segments.get(DD);
        if (void 0 !== aD) {
          aD.parts.push(ED), aD.bytes += ED.bytes.byteLength, !aD.cut && null === aD.totalParts && aD.bytes > this.options.maxHeldBytes / 2 && (aD.cut = !0, this.callbacks.cut());
          for (const DD of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(DD, "byteCap"), this.downUntilMs = this.options.nowMs() + bE
          }
          this.pump()
        }
      }
      close(DD, ED) {
        const aD = this.segments.get(DD);
        void 0 !== aD && (aD.totalParts = ED, this.pump())
      }
      forget(DD) {
        this.segments.delete(DD)
      }
      releaseAll() {
        for (const DD of this.segments.values()) DD.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: DD.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let DD = 0;
        for (const ED of this.segments.values()) DD += ED.bytes;
        return DD
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let ED = this.nextWork(); null !== ED; ED = this.nextWork()) try {
            await this.advance(ED)
          } catch (DD) {
            const aD = DD instanceof WE ? DD.reason : "unreachable",
              cD = "unreachable" === aD || "refused" === aD;
            console.warn(`Session replay part joiner failed on video segment ${ED.sequence}; uploading ${cD?"every held segment":"it"} straight to storage.`, DD), "unreachable" === aD && (this.downUntilMs = this.options.nowMs() + bE);
            for (const mD of cD ? [...this.segments.values()] : [ED]) this.handBack(mD, aD)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const DD of this.segments.values())
          if (DD.sentParts < DD.parts.length || DD.totalParts === DD.parts.length) return DD;
        return null
      }
      async advance(DD) {
        if (DD.sentParts < DD.parts.length) return this.expectHeld(await this.sendPart(DD, DD.parts[DD.sentParts])), void DD.sentParts++;
        for (let ED = 0; this.owns(DD.journalId); ED++) {
          const aD = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: DD.sequence,
            parts: DD.parts.length
          })));
          if (!this.owns(DD.journalId)) return;
          if ("stored" === aD.outcome && aD.stored.parts === DD.parts.length) return this.segments.delete(DD.journalId), void this.callbacks.stored(DD.journalId, DD.sequence, aD.stored);
          if ("missing" !== aD.outcome || ED >= 2) throw this.failure(aD);
          for (const ED of aD.parts) {
            if (!this.owns(DD.journalId)) return;
            const aD = DD.parts[ED];
            if (void 0 === aD) throw new WE("missing", `the joiner asked for part ${ED} of ${DD.parts.length}`);
            this.expectHeld(await this.sendPart(DD, aD))
          }
        }
      }
      sendPart(DD, ED) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: DD.sequence,
          index: ED.index,
          meta: {
            ...ED.meta,
            startMs: Math.round(ED.meta.startMs),
            endMs: Math.round(ED.meta.endMs)
          },
          completeUntilUs: ED.completeUntilUs
        }, ED.bytes)))
      }
      expectHeld(DD) {
        if ("buffered" !== DD.outcome) throw this.failure(DD)
      }
      failure(DD) {
        if ("refused" === DD.outcome) return this.refused = !0, new WE("refused", `refused: ${DD.reason}`);
        const ED = "stored" === DD.outcome ? "shortStored" : "missing" === DD.outcome ? "missing" : "closed";
        return new WE(ED, `answered ${DD.outcome}`)
      }
      async request(DD) {
        for (let aD = 1;; aD++) {
          try {
            return await DD()
          } catch (ED) {
            if (aD >= 3) throw ED
          }
          await this.options.wait(1e3 * 2 ** (aD - 1))
        }
      }
      handBack(DD, ED) {
        this.segments.delete(DD.journalId) && (this.stats.handBacks[ED]++, this.callbacks.handBack(DD.journalId, DD.sequence, DD.parts, DD.totalParts))
      }
    }
    const ME = rD.d;
    class AE {
      constructor(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = DD, this.uploadToken = ED, this.nextTelemetrySequence = aD, this.queuedDomAfter = cD, this.nowMs = mD, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(DD, ED, aD, cD, mD) {
        const kD = this.segment(DD, ED, aD, cD);
        if (void 0 === mD) return void this.request(kD, 0);
        const TD = mD.then((() => {
          this.stopped || this.segments.get(NE(DD, ED)) !== kD || kD.requested || this.request(kD, 0), this.videoDue === TD && (this.videoDue = null)
        }));
        this.videoDue = TD
      }
      async takeDom(DD) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, DD);
        const ED = this.dom;
        if ((null === ED || void 0 === ED ? void 0 : ED.sequence) !== DD) return;
        this.dom = null;
        const aD = await ED.upload;
        return void 0 !== aD && PE(aD, this.nowMs()) ? aD.upload : void 0
      }
      async get(DD, ED, aD, cD, mD) {
        const kD = this.segment(DD, ED, aD, mD),
          TD = kD.requests.find((DD => cD >= DD.first && cD < DD.end));
        if (void 0 === this.valid(kD, cD) && void 0 !== TD) {
          const DD = await TD.answer.catch((() => null));
          if (null !== DD && "rejected" in DD) return DD
        }
        let vD = this.valid(kD, cD);
        if (void 0 === vD) {
          const DD = await this.request(kD, cD).answer;
          if ("rejected" in DD) return DD;
          vD = DD[0]
        }
        return vD
      }
      takeTelemetry(DD) {
        const ED = this.telemetry;
        if ((null === ED || void 0 === ED ? void 0 : ED.sequence) === DD) return this.telemetry = null, PE(ED.held, this.nowMs()) ? ED.held.target : void 0
      }
      peek(DD, ED, aD) {
        const cD = this.segments.get(NE(DD, ED));
        return void 0 === cD ? void 0 : this.valid(cD, aD)
      }
      expire(DD, ED, aD) {
        const cD = this.segments.get(NE(DD, ED)),
          mD = null === cD || void 0 === cD ? void 0 : cD.held.get(aD);
        if (void 0 !== cD && void 0 !== mD)
          for (const [kD, TD] of cD.held) TD.expiresAtMs <= mD.expiresAtMs && cD.held.delete(kD)
      }
      stop() {
        this.stopped = !0
      }
      forget(DD, ED) {
        this.segments.delete(NE(DD, ED))
      }
      segment(DD, ED, aD, cD) {
        const mD = NE(DD, ED);
        let kD = this.segments.get(mD);
        return void 0 === kD && (kD = {
          kind: DD,
          sequence: ED,
          contentType: aD,
          slots: cD,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(mD, kD)), kD
      }
      valid(DD, ED) {
        const aD = DD.held.get(ED);
        return void 0 !== aD && PE(aD, this.nowMs()) ? aD.target : void 0
      }
      telemetryToAskFor() {
        const DD = this.nextTelemetrySequence(),
          ED = this.telemetry;
        return this.telemetryAsked === DD || null !== ED && ED.sequence === DD && PE(ED.held, this.nowMs()) ? null : DD
      }
      domToAskFor() {
        var DD;
        const ED = this.queuedDomAfter(this.domTaken);
        return null === ED || ED.sequence === (null === (DD = this.dom) || void 0 === DD ? void 0 : DD.sequence) ? null : ED
      }
      request(DD, ED) {
        const aD = ED < DD.slots.count ? DD.slots.count : ED + 1,
          cD = this.nowMs();
        DD.requested = !0;
        const mD = "video" === DD.kind ? this.telemetryToAskFor() : null;
        null !== mD && (this.telemetryAsked = mD);
        const kD = "video" === DD.kind ? this.domToAskFor() : null,
          TD = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: DD.kind,
            sequence: DD.sequence,
            contentType: DD.contentType,
            parts: {
              first: ED,
              count: aD - ED,
              maxBytes: DD.slots.maxBytes
            },
            ...null === mD ? {} : {
              nextTelemetry: {
                sequence: mD,
                maxBytes: ME
              }
            },
            ...null === kD ? {} : {
              dom: kD
            }
          });
        if (null !== kD) {
          const DD = TD.then((DD => {
            if ("rejected" in DD || void 0 === DD.domUpload) return;
            const {
              expiresInSecs: ED,
              ...aD
            } = DD.domUpload;
            return {
              upload: aD,
              expiresAtMs: cD + 1e3 * ED
            }
          }), (() => {
            var DD;
            (null === (DD = this.dom) || void 0 === DD ? void 0 : DD.sequence) === kD.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: kD.sequence,
            upload: DD
          }
        }
        const vD = TD.then((aD => {
            var kD, TD;
            if ("rejected" in aD) return aD;
            const vD = cD + 1e3 * aD.expiresInSecs;
            aD.targets.forEach(((aD, cD) => {
              DD.held.set(ED + cD, {
                target: aD,
                expiresAtMs: vD
              })
            }));
            return null !== mD && mD >= this.nextTelemetrySequence() && (null !== (kD = null === (TD = this.telemetry) || void 0 === TD ? void 0 : TD.sequence) && void 0 !== kD ? kD : -1) <= mD && void 0 !== aD.telemetryTarget && (this.telemetry = {
              sequence: mD,
              held: {
                target: aD.telemetryTarget,
                expiresAtMs: vD
              }
            }), aD.targets
          })),
          nD = {
            first: ED,
            end: aD,
            answer: vD
          };
        DD.requests.push(nD);
        const sD = () => {
          DD.requests.splice(DD.requests.indexOf(nD), 1), null !== mD && this.telemetryAsked === mD && (this.telemetryAsked = null)
        };
        return vD.then(sD, sD), nD
      }
    }

    function PE(DD, ED) {
      return DD.expiresAtMs - 6e4 > ED
    }

    function NE(DD, ED) {
      return `${DD}:${ED}`
    }
    const GE = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function tE(DD) {
      return new Promise((ED => {
        const aD = () => {
            clearTimeout(cD), window.removeEventListener("online", aD), ED()
          },
          cD = setTimeout(aD, DD);
        window.addEventListener("online", aD)
      }))
    }
    const KE = ["video", "dom"],
      HE = "video",
      QE = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      rE = "an earlier part of its segment was dropped",
      qE = new Set([403, 408, 409, 429]),
      BE = new Set(["RequestTimeout", "IncompleteBody"]);
    class JE {
      constructor(DD, ED, aD, cD) {
        this.transport = DD, this.uploadToken = ED, this.options = aD, this.callbacks = cD, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new AE(DD, ED, (() => {
          var DD;
          return null !== (DD = this.nextSequence.get("telemetry")) && void 0 !== DD ? DD : 0
        }), (DD => {
          const ED = this.queue.find((ED => "dom" === ED.kind && ED.sequence > DD));
          return void 0 === ED ? null : {
            sequence: ED.sequence,
            byteLength: ED.bytes.byteLength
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
        return this.queue.map((DD => {
          let {
            kind: ED,
            sequence: aD,
            meta: cD
          } = DD;
          return {
            kind: ED,
            sequence: aD,
            meta: cD
          }
        }))
      }
      openSegment(DD, ED, aD, cD) {
        const mD = this.takeSequence(DD);
        return this.prefetchTargets(DD, mD, ED, aD, cD), mD
      }
      prefetchTargets(DD, ED, aD, cD, mD) {
        this.stopped || this.targets.prefetch(DD, ED, aD, cD, mD)
      }
      peekTarget(DD, ED, aD) {
        return this.targets.peek(DD, ED, aD)
      }
      closeSegment(DD, ED) {
        this.targets.forget(DD, ED), DD === HE && this.brokenSegments.delete(ED)
      }
      enqueue(DD) {
        var ED, aD, cD;
        const mD = null !== (ED = null !== (aD = null === (cD = DD.part) || void 0 === cD ? void 0 : cD.sequence) && void 0 !== aD ? aD : DD.sequence) && void 0 !== ED ? ED : null;
        if (this.stopped) return this.callbacks.onDropped(DD, "uploader stopped", mD), null;
        if (null !== mD && DD.kind === HE && this.brokenSegments.has(mD)) return this.callbacks.onDropped(DD, rE, mD), null;
        "still" === DD.kind && this.removeQueued(DD.kind);
        const kD = {
            ...DD,
            sequence: null !== mD && void 0 !== mD ? mD : this.takeSequence(DD.kind)
          },
          TD = this.queue.findIndex(((ED, aD) => (aD > 0 || !this.uploadInFlight) && QE[ED.kind] > QE[DD.kind]));
        return this.queue.splice(-1 === TD ? this.queue.length : TD, 0, kD), this.queuedBytes += DD.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(kD) ? kD.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const DD of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= DD.bytes.byteLength, this.callbacks.onDropped(DD, "uploader stopped", DD.sequence)
      }
      takeSequence(DD) {
        var ED;
        const aD = null !== (ED = this.nextSequence.get(DD)) && void 0 !== ED ? ED : 0;
        return this.nextSequence.set(DD, aD + 1), aD
      }
      removeQueued(DD) {
        for (let ED = this.queue.length - 1; ED >= (this.uploadInFlight ? 1 : 0); ED--)
          if (this.queue[ED].kind === DD) {
            const [DD] = this.queue.splice(ED, 1);
            this.queuedBytes -= DD.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const DD of KE)
          for (const ED of [!1, !0])
            for (let aD = this.uploadInFlight ? 1 : 0; aD < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const cD = this.queue[aD];
              if (cD.kind !== DD || !0 === cD.dropLast && !ED) {
                aD++;
                continue
              }
              const [mD] = this.queue.splice(aD, 1);
              this.queuedBytes -= mD.bytes.byteLength, this.callbacks.onDropped(mD, "backlog over cap", mD.sequence), this.segmentBroken(mD)
            }
      }
      segmentBroken(DD) {
        if (void 0 !== DD.part && DD.kind === HE) {
          this.brokenSegments.add(DD.sequence);
          for (let ED = this.queue.length - 1; ED >= (this.uploadInFlight ? 1 : 0); ED--) {
            const aD = this.queue[ED];
            aD.kind === HE && void 0 !== aD.part && aD.sequence === DD.sequence && (this.queue.splice(ED, 1), this.queuedBytes -= aD.bytes.byteLength, this.callbacks.onDropped(aD, rE, aD.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const DD = this.queue[0];
            this.uploadInFlight = !0;
            const ED = await this.upload(DD);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= DD.bytes.byteLength, "uploaded" !== ED.type ? (this.callbacks.onDropped(DD, ED.reason, DD.sequence), this.segmentBroken(DD), "refused" !== ED.type || this.stopped || "telemetry" !== DD.kind || (console.warn(`Session replay uploads refused (${ED.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(ED.reason))) : this.callbacks.onUploaded(DD, DD.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(DD) {
        let ED = null,
          aD = 0;
        for (let mD = 1;; mD++) {
          try {
            if (null === ED) {
              const aD = await this.requestTarget(DD);
              if ("rejected" in aD) {
                if (!aD.retryable) return {
                  type: "refused",
                  reason: aD.reason
                };
                throw new Error(`rejected for now: ${aD.reason}`)
              }
              ED = aD
            }
            try {
              "put" === ED.type ? await this.transport.put(ED.url, DD.bytes, DD.contentType, ED.ifNoneMatch) : await this.transport.post(ED.target, DD.bytes, DD.contentType)
            } catch (cD) {
              if (cD instanceof dD.d && null !== cD.status && cD.status < 500 && !qE.has(cD.status) && (null === cD.storageCode || !BE.has(cD.storageCode))) return console.warn(`Session replay ${DD.kind} segment ${DD.sequence} refused by storage:`, cD), {
                type: "dropped",
                reason: cD.message
              };
              throw cD
            }
            return {
              type: "uploaded"
            }
          } catch (cD) {
            const mD = cD instanceof Error ? cD.message : String(cD),
              kD = void 0 === DD.part ? "" : ` part ${DD.part.index}`;
            if (console.warn(`Session replay ${DD.kind} segment ${DD.sequence}${kD} upload failed:`, cD), cD instanceof dD.d && (403 === cD.status && (ED = null, void 0 !== DD.part && this.targets.expire(DD.kind, DD.sequence, DD.part.index)), ++aD >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: mD
            }
          }
          const kD = Math.min(3e4, this.options.baseBackoffMs * 2 ** (mD - 1));
          if (await this.options.wait(kD * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(DD) {
        const {
          part: ED
        } = DD;
        if (void 0 !== ED) {
          const aD = await this.targets.get(DD.kind, DD.sequence, DD.contentType, ED.index, ED.slots);
          return "rejected" in aD ? aD : {
            type: "post",
            target: aD
          }
        }
        const aD = "dom" === DD.kind ? await this.targets.takeDom(DD.sequence) : void 0;
        if (void 0 !== aD) return {
          type: "put",
          url: aD.uploadUrl,
          ifNoneMatch: aD.ifNoneMatch
        };
        const cD = "telemetry" === DD.kind && DD.bytes.byteLength <= ME ? this.targets.takeTelemetry(DD.sequence) : void 0;
        if (void 0 !== cD) return {
          type: "post",
          target: cD
        };
        const mD = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: DD.kind,
          sequence: DD.sequence,
          contentType: DD.contentType,
          byteLength: DD.bytes.byteLength
        });
        return "rejected" in mD ? mD : {
          type: "put",
          url: mD.uploadUrl,
          ifNoneMatch: mD.ifNoneMatch
        }
      }
    }

    function RE(DD) {
      return 8 + DD
    }
    class XE {
      constructor(DD, ED, aD, cD, mD) {
        let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = DD, this.slots = ED, this.manifest = aD, this.journal = cD, this.cut = mD, this.joiner = kD, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(DD, ED) {
        switch (DD.type) {
          case "videoSegmentOpened": {
            var aD, cD;
            if (null !== (aD = this.joiner) && void 0 !== aD && aD.accepting) {
              var mD;
              const ED = this.uploader.takeSequence("video");
              this.joiner.open(DD.journalId, ED), this.openJournalId = DD.journalId, null === (mD = this.journal) || void 0 === mD || mD.videoQueued(DD.journalId, ED);
              break
            }
            const kD = this.uploader.openSegment("video", "video/mp4", this.slots, ED);
            this.segments.set(DD.journalId, {
              sequence: kD,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = DD.journalId, null === (cD = this.journal) || void 0 === cD || cD.videoQueued(DD.journalId, kD);
            break
          }
          case "videoPart": {
            var kD;
            if (null !== (kD = this.joiner) && void 0 !== kD && kD.owns(DD.journalId)) {
              const {
                index: ED,
                bytes: aD,
                meta: cD,
                completeUntilUs: mD,
                completeUntilIndex: kD
              } = DD;
              this.joiner.addPart(DD.journalId, {
                index: ED,
                bytes: aD,
                meta: cD,
                completeUntilUs: mD,
                completeUntilIndex: kD
              });
              break
            }
            const ED = this.segments.get(DD.journalId);
            void 0 !== ED && this.enqueuePart(DD.journalId, ED.sequence, DD);
            break
          }
          case "videoSegmentClosed": {
            var TD;
            if (null !== (TD = this.joiner) && void 0 !== TD && TD.owns(DD.journalId)) {
              var vD;
              if (this.openJournalId === DD.journalId && (this.openJournalId = null), DD.parts > 0) this.joiner.close(DD.journalId, DD.parts);
              else this.joiner.forget(DD.journalId), null === (vD = this.journal) || void 0 === vD || vD.videoSettled(DD.journalId);
              break
            }
            const ED = this.segments.get(DD.journalId);
            if (void 0 === ED) break;
            ED.totalParts = DD.parts, this.openJournalId === DD.journalId && (this.openJournalId = null), this.maybeDone(DD.journalId, ED);
            break
          }
        }
      }
      joinedStored(DD, ED, aD) {
        this.manifest.setVideoSegment(ED, aD.meta, null), this.storedWhole.set(ED, DD)
      }
      joinedHandedBack(DD, ED, aD, cD) {
        const mD = {
          sequence: ED,
          settledParts: 0,
          totalParts: cD,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(DD, mD), this.uploader.prefetchTargets("video", ED, "video/mp4", this.slots);
        for (const kD of aD) this.enqueuePart(DD, ED, kD)
      }
      enqueuePart(DD, ED, aD) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: aD.bytes,
          meta: {
            type: "video",
            meta: aD.meta,
            journalId: DD,
            index: aD.index,
            completeUntilUs: aD.completeUntilUs,
            completeUntilIndex: aD.completeUntilIndex
          },
          part: {
            sequence: ED,
            index: aD.index,
            slots: this.slots
          }
        })
      }
      landed(DD, ED) {
        if (null !== DD.completeUntilUs && DD.meta.endMs > DD.meta.startMs) {
          var aD, cD;
          const mD = this.segments.get(DD.journalId);
          void 0 !== mD && (mD.landedParts = DD.index + 1), this.manifest.setVideoSegment(ED, DD.meta, DD.index + 1), null === (aD = this.journal) || void 0 === aD || aD.videoPartLanded(DD.journalId, {
            partsLanded: DD.index + 1,
            completeUntilUs: DD.completeUntilUs,
            meta: DD.meta
          }, null !== (cD = DD.completeUntilIndex) && void 0 !== cD ? cD : 0)
        }
        this.settled(DD)
      }
      dropped(DD) {
        this.settled(DD), DD.journalId === this.openJournalId && DD.journalId !== this.cutJournalId && (this.cutJournalId = DD.journalId, this.cut())
      }
      listed(DD, ED) {
        if (null !== ED)
          for (const [cD, mD] of this.segments) mD.sequence === DD && (mD.listedParts = Math.max(mD.listedParts, ED), this.maybeDone(cD, mD));
        else {
          const ED = this.storedWhole.get(DD);
          var aD;
          void 0 !== ED && (this.storedWhole.delete(DD), null === (aD = this.journal) || void 0 === aD || aD.videoSettled(ED))
        }
      }
      settled(DD) {
        const ED = this.segments.get(DD.journalId);
        void 0 !== ED && (ED.settledParts++, this.maybeDone(DD.journalId, ED))
      }
      maybeDone(DD, ED) {
        if (null === ED.totalParts || ED.settledParts < ED.totalParts) return;
        const aD = ED.listedParts >= ED.landedParts;
        var cD, mD;
        ED.uploaded || (ED.uploaded = !0, this.uploader.closeSegment("video", ED.sequence), aD || null === (cD = this.journal) || void 0 === cD || cD.videoUploaded(DD));
        aD && (this.segments.delete(DD), null === (mD = this.journal) || void 0 === mD || mD.videoSettled(DD))
      }
    }
    var oE = aD(7967),
      LE = aD(7956),
      xE = aD(7945);
    const iE = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (zE = 64, fE = GD.k, 9 + zE * RE(fE))
    };
    var zE, fE;
    const lE = {
        msPerSecond: kD.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: kD.desktop.captureFrameCostFloorMs
      },
      hE = {
        count: 1,
        maxBytes: iE.maxBytes
      };
    class YE {
      constructor(DD, ED) {
        this.deps = DD, this.videoStatus = ED, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new VE({
          onFirstCanvas: DD => {
            void 0 === DD.noVideo ? this.attachToCanvas(DD) : (0, LE.j)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = DD.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: DD => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== DD.noVideo ? this.videoUnavailable(DD.noVideo) : null !== this.capture && (this.capture.start(DD), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: DD => {
            this.postToWorker({
              type: "resize",
              cssSize: DD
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
      attachToCanvas(DD) {
        const ED = this.deps.videoConfig;
        let aD = null,
          cD = "video";
        if ("recorded_stills" === this.videoStatus ? (aD = () => {
            this.startStills(DD)
          }, cD = "stills") : "no_game" === this.videoStatus && null !== ED && (aD = () => {
            this.startVideo(DD, ED), this.setVideoStatus("not_filmed", null)
          }), null !== aD) try {
          aD()
        } catch (mD) {
          console.warn(`Session replay couldn't start its ${cD}; recording DOM and events without it.`, mD), this.videoUnavailable(`${cD} couldn't start: ${mD instanceof Error?mD.message:String(mD)}`)
        }
      }
      startVideo(DD, ED) {
        var aD, cD, mD;
        const kD = new sE,
          TD = (0, GD.q)(ED),
          vD = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          nD = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => sD), vD),
          sD = new XE(this.deps.uploader, TD, this.deps.manifest, this.deps.journal, vD, nD);
        this.beginCapture(kD, sD), this.joiner = nD, this.deps.debug.joiner = null !== (aD = null === nD || void 0 === nD ? void 0 : nD.stats) && void 0 !== aD ? aD : null;
        const ID = (0, iD.getOperatingSystem)(),
          uD = (0, xD.d)();
        this.postToWorker({
          type: "init",
          videoConfig: ED,
          partPlan: {
            ...TD,
            partDurationMs: ED.partDurationMs,
            keyframeIntervalMs: ED.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: ED.softwareEncoderPlatforms.includes(ID),
            preferQualityLatency: "ios" === ID
          },
          journalRecordingId: null !== (cD = null === (mD = this.deps.journal) || void 0 === mD ? void 0 : mD.recordingId) && void 0 !== cD ? cD : null
        });
        const yD = function(DD, ED, aD, cD) {
          const mD = cD && DD.streamGrabEngines.includes(aD) ? "stream" : DD.videoFrameGrabPlatforms.includes(ED) ? "videoFrame" : "bitmap";
          return {
            path: mD,
            frameCostFloorMs: Math.max(DD.captureFrameCostFloorMs, "stream" === mD ? 2.5 : 0, "ios" === ED ? 3.5 : 0)
          }
        }(ED, ID, uD, CE.isSupported() && !DD.renderer.endsWith("webgpu"));
        this.capture = new FE(kD, ED.maxFps, {
          msPerSecond: ED.captureBudgetMsPerSecond,
          frameCostFloorMs: yD.frameCostFloorMs
        }, {
          path: yD.path,
          maxMacroblocks: ED.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: DD => {
            this.endVideo(), this.videoStopped("stopped_error", DD)
          },
          pausedChanged: xE.j
        }), this.capture.start(DD)
      }
      startStills(DD) {
        const ED = new sE,
          aD = new XE(this.deps.uploader, hE, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(ED, aD), this.postToWorker({
          type: "stillsInit",
          plan: iE
        }), this.capture = new FE(ED, 2, lE, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: DD => {
            this.endVideo(), this.videoStopped("stopped_error", DD)
          },
          pausedChanged: xE.j
        }), this.capture.start(DD)
      }
      beginCapture(DD, ED) {
        DD.onmessage = DD => {
          this.onWorkerMessage(DD.data, ED)
        }, DD.onerror = ED => {
          console.error("Session replay video worker error.", ED.message), this.worker === DD && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ED.message||"it didn't load"}`))
        }, this.worker = DD, this.uploads = ED, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(DD, ED, aD) {
        return new wE(DD, this.deps.recording.uploadToken, new EE(DD.url), {
          stored: (DD, aD, cD) => {
            ED().joinedStored(DD, aD, cD), this.deps.pageExit.segmentLanded()
          },
          handBack: (DD, aD, cD, mD) => {
            ED().joinedHandedBack(DD, aD, cD, mD)
          },
          cut: aD
        }, {
          wait: tE,
          nowMs: Date.now,
          maxHeldBytes: eE[this.deps.platformType]
        })
      }
      onWorkerMessage(DD, ED) {
        var aD, cD, mD, kD;
        switch (DD.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), ED.onWorkerMessage(DD, "videoSegmentOpened" === DD.type ? null === (aD = this.deps.dom()) || void 0 === aD ? void 0 : aD.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(DD, document.hidden);
            break;
          case "stats":
            mD = this.deps.debug, kD = DD.stats, mD.workerStats.push(kD), mD.workerStats.length > 120 && mD.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(DD.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = DD.level, null === (cD = this.capture) || void 0 === cD || cD.setMaxFps(DD.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, KD.c)(),
              level: DD.level,
              maxFps: DD.maxFps,
              reason: DD.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${DD.level} (${DD.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(DD.reason)
        }
      }
      videoUnavailable(DD) {
        var ED, aD;
        null === (ED = this.capture) || void 0 === ED || ED.stop(), this.capture = null, null === (aD = this.worker) || void 0 === aD || aD.terminate(), this.worker = null, this.videoStopped("stopped_error", DD)
      }
      videoStopped(DD, ED) {
        (0, LE.j)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = ED, "stopped_error" === DD && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(DD, ED))
      }
      setVideoStatus(DD, ED) {
        this.videoStatus = DD, (0, LE.j)(DD) || (0, oE.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, xE.n)(DD, ED)
      }
      maybeLogStats(DD) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const ED = Math.round(1e3 * DD.encodedFrames / DD.windowMs);
        console.warn(`Session replay stats: ${ED} fps encoded, ${DD.encodeWidth}x${DD.encodeHeight} ${DD.hardwareAcceleration}`)
      }
      onCellular() {
        (0, LE.j)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var DD;
        null === (DD = this.capture) || void 0 === DD || DD.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const ED = this.worker;
        this.worker = null, setTimeout((() => {
          null === ED || void 0 === ED || ED.terminate()
        }), 15e3)
      }
      postToWorker(DD) {
        var ED;
        null === (ED = this.worker) || void 0 === ED || ED.postMessage(DD)
      }
    }
    const UE = 3 * rD.d / 4,
      pE = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var gE = aD(43584);
    const ZE = {
        count: 1,
        maxBytes: GD.k
      },
      OE = "image/jpeg";
    class dE {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rD.f;
        this.uploader = DD, this.manifest = ED, this.relay = aD, this.keepalive = cD, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(DD, ED) {
        let {
          bytes: aD,
          small: cD,
          atMs: mD
        } = DD;
        const kD = aD.byteLength <= ZE.maxBytes ? aD : cD;
        null !== kD && (this.latest = {
          bytes: kD,
          small: cD,
          atMs: mD
        }, ED && this.upload())
      }
      upload() {
        var DD, ED;
        const aD = this.latest;
        if (this.stopped || null === aD || aD.atMs <= (null !== (DD = null === (ED = this.queued) || void 0 === ED ? void 0 : ED.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
        const cD = this.takeSequence();
        this.queued = {
          atMs: aD.atMs,
          sequence: cD
        }, this.uploader.enqueue({
          kind: "still",
          contentType: OE,
          bytes: aD.bytes,
          meta: {
            type: "still",
            atMs: aD.atMs,
            sequence: cD
          },
          part: {
            sequence: cD,
            index: 0,
            slots: ZE
          }
        })
      }
      landed(DD) {
        this.manifest.setStill(DD.atMs, DD.sequence), this.uploader.closeSegment("still", DD.sequence)
      }
      dropped(DD) {
        this.uploader.closeSegment("still", DD.sequence)
      }
      beacon() {
        var DD, ED, aD, cD;
        const mD = this.latest;
        if (this.stopped || null === mD || mD.atMs <= (null !== (DD = null === (ED = this.manifest.contents.still) || void 0 === ED ? void 0 : ED.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
        const kD = (null === (aD = this.queued) || void 0 === aD ? void 0 : aD.atMs) === mD.atMs ? this.queued : null;
        if (null !== kD && this.keepalive.isInFlight(OE)) return void this.manifest.setStill(mD.atMs, kD.sequence);
        const TD = null !== (cD = null === kD || void 0 === kD ? void 0 : kD.sequence) && void 0 !== cD ? cD : this.nextSequence,
          vD = this.uploader.peekTarget("still", TD, 0);
        if (void 0 !== vD)
          for (const nD of [mD.bytes, mD.small])
            if (null !== nD && this.sendBeacon(vD, nD)) return null === kD && this.takeSequence(), void this.manifest.setStill(mD.atMs, TD)
      }
      sendBeacon(DD, ED) {
        var aD, cD;
        const mD = null !== (aD = null === (cD = this.relay) || void 0 === cD ? void 0 : cD.beacon({
          method: "POST",
          url: DD.url,
          fields: DD.fields
        }, ED, OE, this.keepalive)) && void 0 !== aD ? aD : null;
        if (null !== mD) return mD;
        const {
          form: kD,
          byteLength: TD
        } = (0, gE.g)(DD, ED, OE);
        return this.keepalive.sendUploadBeacon(DD.url, kD, TD)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const DD = this.nextSequence++;
        return this.prefetchNext(), DD
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, OE, ZE)
      }
    }
    var Da = aD(7951),
      Ea = aD(43591),
      aa = aD(43598),
      ca = aD(43618),
      ma = aD(10396),
      ka = aD(10402);

    function Ta(DD) {
      return 50 * Math.floor(DD / 50)
    }
    class va {
      constructor() {
        this.writer = new ma.e((0, KD.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(DD, ED, aD) {
        null !== DD && (this.setActionBits(DD.getActionBits(), (0, KD.c)()), this.setPointerLocked(DD.isPointerLocked(), (0, KD.c)()), this.unsubscribers.push(DD.onKey(((DD, ED, cD, mD, kD, TD) => {
          const vD = (0, ka.d)(DD);
          kD || !aD ? this.writer.writeKey(Ta(TD), vD, ED, cD, mD) : 0 !== vD && null === (0, ka.e)(DD) && this.writer.writeKey(Ta(TD), 0, ED, cD, mD)
        })), DD.onActions(((DD, ED) => {
          this.setActionBits(DD, ED)
        })), DD.onPointerLock(((DD, ED) => {
          this.setPointerLocked(DD, ED)
        })))), this.unsubscribers.push((0, jE.pb)((() => {
          const DD = (0, jE.h)();
          this.writer.writeFrame((0, KD.c)() - DD, DD), this.framesSinceFpsSample++, ED()
        })))
      }
      writeState(DD, ED) {
        this.writer.writeState((0, KD.c)(), {
          backingWidth: DD.canvas.width,
          backingHeight: DD.canvas.height,
          cssWidth: DD.cssWidth,
          cssHeight: DD.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: DD.renderer,
          pingMs: DD.pingMs,
          hidden: ED,
          qualityLevel: DD.qualityLevel
        })
      }
      writeEvent(DD) {
        this.writer.writeEvent((0, KD.c)(), DD)
      }
      sampleFps() {
        const DD = performance.now(),
          ED = DD - this.lastFpsSampleMs,
          aD = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = DD, this.framesSinceFpsSample = 0, 0 === aD || ED <= 0 ? null : 1e3 * aD / ED
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const DD = this.writer.chunkStartMs,
          ED = (0, KD.c)(),
          aD = this.writer.takeChunk(ED);
        return 0 !== this.actionBits && this.writer.writeActions(ED, this.actionBits), this.pointerLocked && this.writer.writeEvent(ED, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: aD,
          startMs: DD,
          endMs: ED
        }
      }
      stop() {
        for (const DD of this.unsubscribers) DD();
        this.unsubscribers = []
      }
      setPointerLocked(DD, ED) {
        DD !== this.pointerLocked && (this.pointerLocked = DD, this.writer.writeEvent(ED, DD ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(DD, ED) {
        DD !== this.actionBits && (this.actionBits = DD, this.writer.writeActions(Ta(ED), DD))
      }
    }
    var na = aD(43623);
    class sa {
      constructor(DD, ED) {
        var aD;
        this.recording = DD, this.telemetry = new va, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const cD = ED.dryRun ? null : null !== (aD = DD.partJoiner) && void 0 !== aD ? aD : null,
          mD = null === cD ? null : (0, OD.k)(aE(cD)),
          TD = ED.dryRun ? new gE.c : new gE.f((0, QD.b)().segmentUploadUrl, {
            relay: mD
          }),
          vD = ED.dryRun ? function(DD) {
            var ED, aD, cD, mD;
            const TD = kD[DD],
              vD = YD("replayLowMemoryFps");
            return {
              ...TD,
              maxFps: null !== (ED = YD("replayMaxFps")) && void 0 !== ED ? ED : TD.maxFps,
              maxMacroblocks: null !== (aD = YD("replayMaxMacroblocks")) && void 0 !== aD ? aD : TD.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (cD = YD("replayCaptureBudgetMs")) && void 0 !== cD ? cD : TD.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (mD = YD("replayCaptureCostFloorMs")) && void 0 !== mD ? mD : TD.captureFrameCostFloorMs,
              softwareEncoderPlatforms: UD("replayEncoder", "software", "hardware", TD.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: UD("replayGrab", "videoFrame", "bitmap", TD.videoFrameGrabPlatforms),
              streamGrabEngines: pD(TD.streamGrabEngines),
              lowMemoryVideo: null === vD ? TD.lowMemoryVideo : {
                ...TD.lowMemoryVideo,
                maxFps: vD
              }
            }
          }(ED.platformType) : DD.videoConfig && (sD = DD.videoConfig, ID = ED.platformType, {
            ...kD[ID],
            ...sD
          });
        var sD, ID;
        const uD = (0, LE.c)(vD);
        this.videoConfig = vD && (0, LE.h)(vD), (0, oE.m)((0, LE.j)(uD) ? "video" : "dom_only", DD), this.manifest = new XD(DD.recordingId, DD.uploadToken, !ED.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: DD.expiresAtMs - 6e4,
          onSend: DD => {
            var ED;
            null === (ED = this.journal) || void 0 === ED || ED.manifestSent(DD)
          },
          onListed: DD => {
            let {
              list: ED,
              value: aD
            } = DD;
            var cD, mD;
            if ("videoSegments" === ED) null === (cD = this.video.uploads) || void 0 === cD || cD.listed(aD.sequence, null !== (mD = aD.parts) && void 0 !== mD ? mD : null);
            else if ("telemetrySegments" === ED) {
              var kD;
              null === (kD = this.journal) || void 0 === kD || kD.telemetrySettled(aD.sequence)
            } else {
              var TD;
              null === (TD = this.journal) || void 0 === TD || TD.domSettled(aD.sequence)
            }
          }
        }), !ED.dryRun && ca.c.supported && (this.journal = new kE(new ca.c, DD, this.manifest.contents, (0, QD.b)())), this.debug = function() {
          const DD = {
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
          return window.sessionReplayDebug = DD, DD
        }(), this.uploader = new JE(TD, DD.uploadToken, {
          ...GE,
          maxBacklogBytes: pE[ED.platformType],
          wait: tE
        }, {
          onUploaded: (DD, ED) => {
            var aD;
            this.debug.uploadedBytesByKind[DD.kind] = (null !== (aD = this.debug.uploadedBytesByKind[DD.kind]) && void 0 !== aD ? aD : 0) + DD.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(DD.meta, ED, DD.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (DD, ED, aD) => {
            var cD;
            if (console.warn(`Session replay dropped a ${DD.kind} segment: ${ED}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === DD.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (cD = this.video.uploads) || void 0 === cD || cD.dropped(DD.meta);
            else if ("still" === DD.meta.type) this.stills.dropped(DD.meta);
            else if ("telemetry" === DD.meta.type && null !== aD) {
              var mD;
              null === (mD = this.journal) || void 0 === mD || mD.telemetrySettled(aD)
            } else if ("dom" === DD.meta.type && null !== aD) {
              var kD;
              null === (kD = this.journal) || void 0 === kD || kD.domSettled(aD)
            }
          },
          onStopped: DD => {
            this.stop(`uploads refused: ${DD}`)
          }
        }), this.stills = new dE(this.uploader, this.manifest, mD), this.pageExit = new TE({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var DD, ED;
            null === (DD = this.dom) || void 0 === DD || DD.cut(), null === (ED = this.dom) || void 0 === ED || ED.cutAfterNextBatch()
          },
          postToWorker: DD => {
            this.video.postToWorker(DD)
          },
          writeEvent: DD => {
            this.telemetry.writeEvent(DD)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var DD;
            null === (DD = this.video.joiner) || void 0 === DD || DD.releaseAll()
          }
        }), this.video = new YE({
          recording: DD,
          videoConfig: this.videoConfig,
          joinerAccess: cD,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: ED.dryRun ? {
            logStats: !0 === fD.h.getItem("replayLogStats")
          } : hD,
          platformType: ED.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, uD);
        const yD = ED.dryRun ? function() {
          var DD;
          const ED = null !== (DD = (0, lD.d)() ? zD.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== DD ? DD : fD.h.getItem("replayPostHogHost");
          return "string" === typeof ED && ED.length > 0 ? {
            apiHost: ED,
            projectApiKey: "dry-run"
          } : null
        }() : DD.posthog;
        if (this.ownFpsMonitor = null === yD ? new na.c({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, nD.l.subscribe("sessionReplayLowFps", (DD => {
            let {
              low: ED
            } = DD;
            this.isStopped || this.onLowFps(ED)
          })), nD.l.subscribe("sessionReplayStayProgress", (DD => {
            !this.isStopped && this.manifest.updateCurrentStay(DD) && this.manifest.sendSoon()
          })), nD.l.subscribe("sessionReplayGameQuit", (DD => {
            let {
              reasons: ED,
              gameName: aD
            } = DD;
            ED.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(aD) && this.pageExit.sendManifest()
          })), null !== ED.currentGame && (this.listStay(ED.currentGame), nD.l.Ou("sessionReplayStayOpened", ED.currentGame.gameNameWithVariation)), this.start(DD.expiresAtMs), this.dom = null, null !== yD) {
          const aD = new PD(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: DD => this.isStopped || this.pageExit.isHiding || document.hidden && !DD
          }, this.journal, new ND.d, ED.dryRun ? null : new LD(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = aD, (0, xE.c)({
            recording: DD,
            posthog: yD,
            videoStatus: this.video.videoStatus,
            dryRun: ED.dryRun,
            timelineJournal: this.journal,
            onDomBatch: DD => {
              aD.add(DD)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var DD, ED;
        return null !== (DD = null === (ED = this.videoConfig) || void 0 === ED ? void 0 : ED.manifestIntervalMs) && void 0 !== DD ? DD : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(DD) {
        const {
          lobbyName: ED,
          ...aD
        } = DD;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ED ? aD : {
          ...aD,
          lobbyName: ED
        })
      }
      gameJoined(DD) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(DD), nD.l.Ou("sessionReplayStayOpened", DD.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(DD, ED) {
        this.isStopped || (this.manifest.addCreatorGrant(DD, ED), this.manifest.send())
      }
      onLowFps(DD) {
        this.lowFpsOpen = DD, DD && this.manifest.flagCurrentGame("lowFps")
      }
      start(DD) {
        const ED = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var DD;
          this.flushTelemetry(), null === (DD = this.dom) || void 0 === DD || DD.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, DD - Date.now() - 6e4))), this.pageExit.listen(ED), this.telemetry.attach((0, aa.d)(), (() => {
          var DD;
          null === (DD = this.video.capture) || void 0 === DD || DD.onAfterRender()
        }), (0, TD.B)(this.recording));
        for (const aD of ["error", "unhandledrejection"]) window.addEventListener(aD, (DD => {
          (0, Ea.d)(DD) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: ED
        });
        (0, LE.f)((() => {
          this.video.onCellular()
        }), ED), null !== this.journal && (0, Da.d)(ED)
      }
      stop(DD) {
        var ED, aD;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${DD}`), this.debug.stoppedReason = DD, this.lifetime.abort();
          for (const DD of this.timers) clearTimeout(DD);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, xE.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (ED = this.dom) || void 0 === ED || ED.cut(), null === (aD = this.dom) || void 0 === aD || aD.close(), this.video.endVideo(), this.manifest.send(), (0, oE.m)("events_only", this.recording)
        }
      }
      onStateTick() {
        var DD, ED;
        const aD = this.video.canvasWatch.check();
        if (null === aD) return;
        const {
          cssSize: cD
        } = this.video.canvasWatch, mD = (0, vD.f)();
        this.telemetry.writeState({
          canvas: null !== (DD = aD.backing) && void 0 !== DD ? DD : aD.canvas,
          cssWidth: cD.width,
          cssHeight: cD.height,
          renderer: aD.renderer,
          pingMs: mD,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= UE && this.flushTelemetry();
        const kD = this.telemetry.sampleFps(),
          TD = document.hidden ? null : kD;
        if (null === (ED = this.ownFpsMonitor) || void 0 === ED || ED.addSample(TD, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: TD,
            pingMs: mD
          }), null !== this.video.capture) {
          const {
            averageMs: DD,
            fps: ED,
            grabPath: aD
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: DD,
            budgetFps: ED,
            grabPath: aD
          }
        }
      }
      onSegmentUploaded(DD, ED, aD) {
        var cD;
        if ("video" === DD.type) null === (cD = this.video.uploads) || void 0 === cD || cD.landed(DD, ED);
        else if ("still" === DD.type) this.stills.landed(DD);
        else if ("dom" === DD.type) {
          var mD;
          null === (mD = this.journal) || void 0 === mD || mD.domLanded(ED, DD.chunk), this.manifest.addDomSegment({
            sequence: ED,
            ...DD.chunk
          })
        } else {
          var kD;
          null === (kD = this.journal) || void 0 === kD || kD.telemetryLanded(ED, aD, DD.startMs, DD.endMs), this.manifest.addTelemetrySegment(ED, DD.startMs, DD.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: DD,
          startMs: ED,
          endMs: aD
        } = this.telemetry.takeChunk(), cD = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: DD,
          meta: {
            type: "telemetry",
            startMs: ED,
            endMs: aD
          }
        });
        var mD;
        null !== cD && (null === (mD = this.journal) || void 0 === mD || mD.telemetryQueued(cD, DD, ED, aD));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  40044: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      i: () => vD,
      j: () => kD,
      n: () => TD
    });
    const cD = 4194304,
      mD = 16777216,
      kD = 25,
      TD = 4096,
      vD = 8192
  },
  40036: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => kD,
      h: () => nD,
      j: () => mD,
      l: () => vD,
      m: () => TD,
      q: () => ID,
      s: () => sD,
      u: () => uD
    });
    var cD = aD(40044);
    const mD = "/v1/part",
      kD = "/v1/finish",
      TD = "/v1/release",
      vD = "/v1/relay",
      nD = cD.b,
      sD = 6e4,
      ID = 15e3;

    function uD(DD) {
      return Math.ceil(DD / 16384 * 1e3)
    }
  },
  10396: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => GD,
      i: () => tD
    });
    var cD = aD(10402);
    const mD = 827609666,
      kD = 2,
      TD = 1,
      vD = 13,
      nD = 1,
      sD = 2,
      ID = 3,
      uD = 4,
      yD = 5,
      SD = 7,
      CD = 19,
      FD = 6,
      jD = 7,
      VD = 7,
      eD = 1,
      bD = 2,
      WD = 4,
      wD = 65535,
      MD = 10,
      AD = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      PD = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function ND(DD) {
      return Math.max(0, Math.min(wD, Math.round(DD)))
    }
    class GD {
      constructor(DD) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(DD)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - vD
      }
      writeFrame(DD, ED) {
        this.reserve(SD);
        const aD = this.view,
          cD = this.length;
        aD.setUint8(cD, nD), aD.setUint32(cD + 1, this.timeUnits(DD), !0), aD.setUint16(cD + 5, ND(100 * ED), !0), this.length += SD
      }
      writeState(DD, ED) {
        this.reserve(CD);
        const aD = this.view,
          cD = this.length;
        aD.setUint8(cD, sD), aD.setUint32(cD + 1, this.timeUnits(DD), !0), aD.setUint16(cD + 5, ND(ED.backingWidth), !0), aD.setUint16(cD + 7, ND(ED.backingHeight), !0), aD.setUint16(cD + 9, ND(ED.cssWidth), !0), aD.setUint16(cD + 11, ND(ED.cssHeight), !0), aD.setUint16(cD + 13, ND(100 * ED.devicePixelRatio), !0), aD.setUint8(cD + 15, AD.indexOf(ED.renderer)), aD.setUint16(cD + 16, null === ED.pingMs ? wD : ND(Math.min(ED.pingMs, wD - 1)), !0), aD.setUint8(cD + 18, (ED.hidden ? 1 : 0) | (7 & ED.qualityLevel) << 1), this.length += CD
      }
      writeEvent(DD, ED) {
        this.reserve(FD);
        const aD = this.length;
        this.view.setUint8(aD, ID), this.view.setUint32(aD + 1, this.timeUnits(DD), !0), this.view.setUint8(aD + 5, PD.indexOf(ED)), this.length += FD
      }
      writeActions(DD, ED) {
        this.reserve(jD);
        const aD = this.length;
        this.view.setUint8(aD, uD), this.view.setUint32(aD + 1, this.timeUnits(DD), !0), this.view.setUint16(aD + 5, ED, !0), this.length += jD
      }
      writeKey(DD, ED, aD, cD, mD) {
        this.reserve(VD);
        const kD = this.length;
        this.view.setUint8(kD, yD), this.view.setUint32(kD + 1, this.timeUnits(DD), !0), this.view.setUint8(kD + 5, ED), this.view.setUint8(kD + 6, (aD ? eD : 0) | (cD ? bD : 0) | (mD ? WD : 0)), this.length += VD
      }
      takeChunk(DD) {
        const ED = this.buffer.slice(0, this.length);
        return this.startChunk(DD), ED
      }
      startChunk(DD) {
        this.baseEpochMs = DD, this.view.setUint32(0, mD, !0), this.view.setUint8(4, kD), this.view.setFloat64(5, DD, !0), this.length = vD
      }
      timeUnits(DD) {
        return Math.max(0, Math.round((DD - this.baseEpochMs) * MD))
      }
      reserve(DD) {
        if (this.length + DD <= this.buffer.byteLength) return;
        const ED = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(ED).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = ED, this.view = new DataView(ED)
      }
    }

    function tD(DD) {
      const ED = new DataView(DD),
        aD = DD.byteLength < vD ? 0 : ED.getUint8(4);
      if (aD < TD || aD > kD || ED.getUint32(0, !0) !== mD) throw new Error(`Not a version ${TD}-${kD} replay telemetry chunk`);
      const ND = ED.getFloat64(5, !0),
        GD = {
          baseEpochMs: ND,
          inputRecorded: aD >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        tD = DD => ND + ED.getUint32(DD, !0) / MD;
      let KD = vD;
      for (; KD < DD.byteLength;) {
        const DD = ED.getUint8(KD);
        if (DD === nD) GD.frames.push({
          atMs: tD(KD + 1),
          cpuFrameMs: ED.getUint16(KD + 5, !0) / 100
        }), KD += SD;
        else if (DD === sD) {
          var HD;
          const DD = ED.getUint16(KD + 16, !0),
            aD = ED.getUint8(KD + 18);
          GD.states.push({
            atMs: tD(KD + 1),
            backingWidth: ED.getUint16(KD + 5, !0),
            backingHeight: ED.getUint16(KD + 7, !0),
            cssWidth: ED.getUint16(KD + 9, !0),
            cssHeight: ED.getUint16(KD + 11, !0),
            devicePixelRatio: ED.getUint16(KD + 13, !0) / 100,
            renderer: null !== (HD = AD[ED.getUint8(KD + 15)]) && void 0 !== HD ? HD : "unknown",
            pingMs: DD === wD ? null : DD,
            hidden: 1 === (1 & aD),
            qualityLevel: aD >> 1 & 7
          }), KD += CD
        } else if (DD === ID) {
          var QD;
          GD.events.push({
            atMs: tD(KD + 1),
            event: null !== (QD = PD[ED.getUint8(KD + 5)]) && void 0 !== QD ? QD : "none"
          }), KD += FD
        } else if (DD === uD && GD.inputRecorded) GD.actions.push({
          atMs: tD(KD + 1),
          bits: ED.getUint16(KD + 5, !0)
        }), KD += jD;
        else {
          if (DD !== yD || !GD.inputRecorded) throw new Error(`Unknown replay telemetry record type ${DD} at byte ${KD}`);
          {
            var rD;
            const DD = ED.getUint8(KD + 6);
            GD.keys.push({
              atMs: tD(KD + 1),
              code: null !== (rD = cD.b[ED.getUint8(KD + 5)]) && void 0 !== rD ? rD : cD.b[0],
              down: 0 !== (DD & eD),
              bound: 0 !== (DD & bD),
              inPlay: 0 !== (DD & WD)
            }), KD += VD
          }
        }
      }
      return GD
    }
  },
  42301: DD => {
    DD.exports = function(DD, ED, aD, cD) {
      var mD = self || window;
      try {
        try {
          var kD;
          try {
            kD = new mD.Blob([DD])
          } catch (sD) {
            (kD = new(mD.BlobBuilder || mD.WebKitBlobBuilder || mD.MozBlobBuilder || mD.MSBlobBuilder)).append(DD), kD = kD.getBlob()
          }
          var TD = mD.URL || mD.webkitURL,
            vD = TD.createObjectURL(kD),
            nD = new mD[ED](vD, aD);
          return TD.revokeObjectURL(vD), nD
        } catch (sD) {
          return new mD[ED]("data:application/javascript,".concat(encodeURIComponent(DD)), aD)
        }
      } catch (sD) {
        if (!cD) throw Error("Inline worker is not supported");
        return new mD[ED](cD, aD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);