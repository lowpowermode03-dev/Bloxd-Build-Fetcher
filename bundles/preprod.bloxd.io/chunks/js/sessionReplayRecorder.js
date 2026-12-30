export const id = 74;
export const ids = [74];
export const modules = {
  43182: (mm, xm, Qm) => {
    function am() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Xm(mm) {
      return mm instanceof Uint8Array && (!am() || !Buffer.isBuffer(mm))
    }

    function Om(mm) {
      return mm instanceof ArrayBuffer
    }

    function nm(mm) {
      return !!am() && Buffer.isBuffer(mm)
    }
    var gm = Qm(43188).d,
      Ym = Qm(43196).c,
      cm = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    xm.c = function(mm) {
      if (!Xm(mm) && !Om(mm) && !nm(mm)) throw new TypeError(cm);
      var xm = !1,
        Qm = !1;
      Xm(mm) ? xm = !0 : Om(mm) && (Qm = !0, mm = new Uint8Array(mm));
      var am, gm, Km, ym = new Ym(mm),
        em = ym.maxCompressedLength();
      if (xm ? (am = new Uint8Array(em), Km = ym.compressToBuffer(am)) : Qm ? (am = new ArrayBuffer(em), gm = new Uint8Array(am), Km = ym.compressToBuffer(gm)) : (am = Buffer.alloc(em), Km = ym.compressToBuffer(am)), !am.slice) {
        var Fm = new Uint8Array(Array.prototype.slice.call(am, 0, Km));
        if (xm) return Fm;
        if (Qm) return Fm.buffer;
        throw new Error("Not implemented")
      }
      return am.slice(0, Km)
    }
  },
  43196: (mm, xm) => {
    var Qm = new Array(15);

    function am(mm, xm) {
      return 506832829 * mm >>> xm
    }

    function Xm(mm, xm) {
      return mm[xm] + (mm[xm + 1] << 8) + (mm[xm + 2] << 16) + (mm[xm + 3] << 24)
    }

    function Om(mm, xm, Qm) {
      return mm[xm] === mm[Qm] && mm[xm + 1] === mm[Qm + 1] && mm[xm + 2] === mm[Qm + 2] && mm[xm + 3] === mm[Qm + 3]
    }

    function nm(mm, xm, Qm, am, Xm) {
      return Qm <= 60 ? (am[Xm] = Qm - 1 << 2, Xm += 1) : Qm < 256 ? (am[Xm] = 240, am[Xm + 1] = Qm - 1, Xm += 2) : (am[Xm] = 244, am[Xm + 1] = Qm - 1 & 255, am[Xm + 2] = Qm - 1 >>> 8, Xm += 3),
        function(mm, xm, Qm, am, Xm) {
          var Om;
          for (Om = 0; Om < Xm; Om++) Qm[am + Om] = mm[xm + Om]
        }(mm, xm, am, Xm, Qm), Xm + Qm
    }

    function gm(mm, xm, Qm, am) {
      return am < 12 && Qm < 2048 ? (mm[xm] = 1 + (am - 4 << 2) + (Qm >>> 8 << 5), mm[xm + 1] = 255 & Qm, xm + 2) : (mm[xm] = 2 + (am - 1 << 2), mm[xm + 1] = 255 & Qm, mm[xm + 2] = Qm >>> 8, xm + 3)
    }

    function Ym(mm, xm, Qm, am) {
      for (; am >= 68;) xm = gm(mm, xm, Qm, 64), am -= 64;
      return am > 64 && (xm = gm(mm, xm, Qm, 60), am -= 60), gm(mm, xm, Qm, am)
    }

    function cm(mm, xm, gm, cm, Km) {
      for (var ym = 1; 1 << ym <= gm && ym <= 14;) ym += 1;
      var em = 32 - (ym -= 1);
      "undefined" === typeof Qm[ym] && (Qm[ym] = new Uint16Array(1 << ym));
      var Fm, bm = Qm[ym];
      for (Fm = 0; Fm < bm.length; Fm++) bm[Fm] = 0;
      var Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm = xm + gm,
        Tm = xm,
        rm = xm,
        dm = !0;
      if (gm >= 15)
        for (Vm = Sm - 15, um = am(Xm(mm, xm += 1), em); dm;) {
          Jm = 32, Pm = xm;
          do {
            if (Dm = um, Am = Jm >>> 5, Jm += 1, Pm = (xm = Pm) + Am, xm > Vm) {
              dm = !1;
              break
            }
            um = am(Xm(mm, Pm), em), tm = Tm + bm[Dm], bm[Dm] = xm - Tm
          } while (!Om(mm, xm, tm));
          if (!dm) break;
          Km = nm(mm, rm, xm - rm, cm, Km);
          do {
            for (Zm = xm, km = 4; xm + km < Sm && mm[xm + km] === mm[tm + km];) km += 1;
            if (xm += km, Km = Ym(cm, Km, Zm - tm, km), rm = xm, xm >= Vm) {
              dm = !1;
              break
            }
            bm[am(Xm(mm, xm - 1), em)] = xm - 1 - Tm, tm = Tm + bm[om = am(Xm(mm, xm), em)], bm[om] = xm - Tm
          } while (Om(mm, xm, tm));
          if (!dm) break;
          um = am(Xm(mm, xm += 1), em)
        }
      return rm < Sm && (Km = nm(mm, rm, Sm - rm, cm, Km)), Km
    }

    function Km(mm) {
      this.array = mm
    }
    Km.prototype.maxCompressedLength = function() {
      var mm = this.array.length;
      return 32 + mm + Math.floor(mm / 6)
    }, Km.prototype.compressToBuffer = function(mm) {
      var xm, Qm = this.array,
        am = Qm.length,
        Xm = 0,
        Om = 0;
      for (Om = function(mm, xm, Qm) {
          do {
            xm[Qm] = 127 & mm, (mm >>>= 7) > 0 && (xm[Qm] += 128), Qm += 1
          } while (mm > 0);
          return Qm
        }(am, mm, Om); Xm < am;) Om = cm(Qm, Xm, xm = Math.min(am - Xm, 65536), mm, Om), Xm += xm;
      return Om
    }, xm.c = Km
  },
  43188: (mm, xm) => {
    var Qm = [0, 255, 65535, 16777215, 4294967295];

    function am(mm, xm, Qm, am, Xm) {
      var Om;
      for (Om = 0; Om < Xm; Om++) Qm[am + Om] = mm[xm + Om]
    }

    function Xm(mm, xm, Qm, am) {
      var Xm;
      for (Xm = 0; Xm < am; Xm++) mm[xm + Xm] = mm[xm - Qm + Xm]
    }

    function Om(mm) {
      this.array = mm, this.pos = 0
    }
    Om.prototype.readUncompressedLength = function() {
      for (var mm, xm, Qm = 0, am = 0; am < 32 && this.pos < this.array.length;) {
        if (mm = this.array[this.pos], this.pos += 1, (xm = 127 & mm) << am >>> am !== xm) return -1;
        if (Qm |= xm << am, mm < 128) return Qm;
        am += 7
      }
      return -1
    }, Om.prototype.uncompressToBuffer = function(mm) {
      for (var xm, Om, nm, gm, Ym = this.array, cm = Ym.length, Km = this.pos, ym = 0; Km < Ym.length;)
        if (xm = Ym[Km], Km += 1, 0 === (3 & xm)) {
          if ((Om = 1 + (xm >>> 2)) > 60) {
            if (Km + 3 >= cm) return !1;
            nm = Om - 60, Om = 1 + ((Om = Ym[Km] + (Ym[Km + 1] << 8) + (Ym[Km + 2] << 16) + (Ym[Km + 3] << 24)) & Qm[nm]), Km += nm
          }
          if (Km + Om > cm) return !1;
          am(Ym, Km, mm, ym, Om), Km += Om, ym += Om
        } else {
          switch (3 & xm) {
            case 1:
              Om = 4 + (xm >>> 2 & 7), gm = Ym[Km] + (xm >>> 5 << 8), Km += 1;
              break;
            case 2:
              if (Km + 1 >= cm) return !1;
              Om = 1 + (xm >>> 2), gm = Ym[Km] + (Ym[Km + 1] << 8), Km += 2;
              break;
            case 3:
              if (Km + 3 >= cm) return !1;
              Om = 1 + (xm >>> 2), gm = Ym[Km] + (Ym[Km + 1] << 8) + (Ym[Km + 2] << 16) + (Ym[Km + 3] << 24), Km += 4
          }
          if (0 === gm || gm > ym) return !1;
          Xm(mm, ym, gm, Om), ym += Om
        } return !0
    }, xm.d = Om
  },
  43169: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      SessionReplayRecorder: () => cQ
    });
    const am = {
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
      Xm = {
        ...am,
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
      Om = {
        desktop: am,
        mobile: {
          ...Xm,
          maxFps: 5
        },
        tablet: Xm
      };
    var nm = Qm(6388),
      gm = Qm(1753),
      Ym = Qm(23),
      cm = Qm(39719);
    const Km = [2, 4, 9, 3],
      ym = nm.g,
      em = [ym.MouseInteraction, ym.MouseMove, ym.TouchMove],
      Fm = [ym.MouseMove, ym.MouseInteraction, ym.Scroll, ym.ViewportResize, ym.Input, ym.TouchMove, ym.MediaInteraction, ym.Drag],
      bm = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function Vm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return !1;
      const xm = mm.timestamp;
      return "number" === typeof xm && xm > 0 && xm <= 864e13
    }

    function Dm(mm) {
      var xm;
      return mm.type === nm.d.IncrementalSnapshot ? null === (xm = mm.data) || void 0 === xm ? void 0 : xm.source : void 0
    }
    class um {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(mm) {
        this.eventCount++;
        const xm = Dm(mm);
        this.timestamps.push(mm.timestamp), this.active.push(function(mm) {
          var xm;
          return Fm.includes(Dm(mm)) || mm.type === nm.d.Custom && (null === (xm = mm.data) || void 0 === xm ? void 0 : xm.tag) === nm.r.active
        }(mm));
        const Qm = function(mm) {
          var xm;
          const Qm = mm.data;
          if (mm.type === nm.d.Custom && "$json_ld" === (null === Qm || void 0 === Qm ? void 0 : Qm.tag)) return;
          const am = "string" === typeof(null === Qm || void 0 === Qm ? void 0 : Qm.href) ? Qm.href.trim() : void 0,
            Xm = "string" === typeof(null === Qm || void 0 === Qm || null === (xm = Qm.payload) || void 0 === xm ? void 0 : xm.href) ? Qm.payload.href.trim() : void 0;
          return am || Xm || void 0
        }(mm);
        Qm && this.addUrl(Qm), xm === ym.MouseInteraction && Km.includes(mm.data.type) && this.clickCount++, xm === ym.Input && this.keypressCount++, em.includes(xm) && this.mouseActivityCount++;
        const am = mm.data;
        if (mm.type === nm.d.Plugin && "rrweb/console@1" === (null === am || void 0 === am ? void 0 : am.plugin)) {
          var Xm;
          const mm = bm.get(null === (Xm = am.payload) || void 0 === Xm ? void 0 : Xm.level);
          "warn" === mm ? this.consoleWarnCount++ : "error" === mm ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(mm) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: mm,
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
      addUrl(mm) {
        const xm = mm.slice(0, cm.i);
        this.firstUrl ??= xm, this.urls.size < cm.h && !this.urls.has(xm) && this.urlsLength + xm.length <= cm.f && (this.urls.add(xm), this.urlsLength += xm.length)
      }
      activeMs() {
        var mm;
        const xm = this.timestamps.map(((mm, xm) => xm)).sort(((mm, xm) => this.timestamps[mm] - this.timestamps[xm]));
        let Qm = 0,
          am = null,
          Xm = 0;
        for (const nm of xm) {
          const mm = this.timestamps[nm],
            xm = this.active[nm],
            gm = !am || xm && !am.isActive || am.isActive && Xm + 5e3 < mm;
          var Om;
          if (Xm = xm ? mm : Xm, gm) null !== (Om = am) && void 0 !== Om && Om.isActive && (Qm += Math.max(1, am.end - am.start)), am = {
            start: mm,
            end: mm,
            isActive: xm
          };
          else am.end = mm
        }
        return null !== (mm = am) && void 0 !== mm && mm.isActive && (Qm += Math.max(1, am.end - am.start)), Math.floor(Qm)
      }
    }
    const Pm = cm.d / 3;
    class tm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = mm, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new um, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(mm) {
        const xm = mm.events.filter(Vm),
          Qm = xm.map((xm => JSON.stringify([mm.windowId, xm]) + "\n"));
        if (0 === Qm.length) return [];
        const am = [],
          Xm = Qm.reduce(((mm, xm) => mm + xm.length), 0);
        !this.isEmpty && this.chars + Xm > this.chunkChars && am.push(this.finish());
        let Om = !1;
        return xm.forEach(((mm, xm) => {
          const Xm = Qm[xm];
          !this.isEmpty && this.chars + Xm.length > this.chunkChars && (am.push(this.finish()), Om = !1), Om || (this.counter.addMessage(), Om = !0), this.counter.addEvent(mm), this.lines.push(Xm), this.chars += Xm.length, this.startMs = Math.min(this.startMs, mm.timestamp), this.endMs = Math.max(this.endMs, mm.timestamp), this.holdsSnapshot ||= mm.type === nm.d.FullSnapshot || mm.type === nm.d.Meta
        })), am.filter((mm => null !== mm))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: mm,
          endMs: xm,
          counter: Qm,
          holdsSnapshot: am,
          chunkIndex: Xm,
          tailedChars: Om
        } = this, nm = {
          text: this.lines.join(""),
          startMs: mm,
          endMs: xm,
          counter: Qm,
          holdsSnapshot: am,
          chunkIndex: Xm,
          tailedChars: Om
        };
        return this.reset(), nm
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > Pm) return null;
        const mm = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, mm
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new um, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function Jm(mm) {
      let {
        text: xm
      } = mm;
      return xm.length <= Pm
    }

    function Am(mm) {
      const {
        text: xm,
        startMs: Qm,
        endMs: am,
        counter: Xm,
        chunkIndex: Om,
        tailedChars: nm
      } = mm;
      return nm !== xm.length && Jm(mm) ? {
        chunkIndex: Om,
        fromChar: nm,
        text: xm.slice(nm),
        startMs: Qm,
        endMs: am,
        summary: Xm.finish(0)
      } : null
    }

    function Zm(mm, xm) {
      let {
        startMs: Qm,
        endMs: am,
        counter: Xm,
        holdsSnapshot: Om
      } = mm, {
        bytes: nm,
        inflatedBytes: gm
      } = xm;
      return nm.byteLength > cm.b || gm > cm.d ? (console.warn(`Session replay: dropped a ${gm}-byte page recording chunk, over the size limits`), null) : {
        bytes: nm,
        startMs: Qm,
        endMs: am,
        summary: Xm.finish(gm),
        holdsSnapshot: Om
      }
    }
    var km = Qm(43175);
    class om {
      constructor(mm, xm, Qm, am, Xm) {
        this.uploader = mm, this.timing = xm, this.journal = Qm, this.packer = am, this.exit = Xm, this.writer = new tm, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(mm) {
        this.pack(this.writer.add(mm)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const xm = this.journal;
        null === xm || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const mm = this.writer.takeTail();
          null !== mm && xm.domTail(mm)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const mm = this.writer.finish();
        this.pack(null === mm ? [] : [mm])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const mm = this.packing[this.packing.length - 1];
        return void 0 !== mm ? new Promise((xm => {
          const Qm = mm.onQueued;
          mm.onQueued = () => {
            null === Qm || void 0 === Qm || Qm(), xm()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(mm) {
        const xm = mm.filter((mm => {
            const xm = function(mm) {
              let {
                text: xm
              } = mm;
              return xm.length <= cm.d || (console.warn(`Session replay: dropped a page recording chunk of ${xm.length} characters, over the size limits`), !1)
            }(mm);
            var Qm;
            xm || (null === (Qm = this.journal) || void 0 === Qm || Qm.domTailDropped(mm.chunkIndex));
            return xm
          })),
          Qm = this.journalWorks() && xm.every((mm => Jm(mm))) && this.packing.every((mm => mm.journalled));
        if (this.timing.packsNow(Qm)) {
          for (const mm of xm) this.packing.push({
            text: mm,
            packed: null,
            journalled: this.tailHolds(mm)
          });
          for (const mm of [...this.packing]) this.packHere(mm);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const am of xm) {
          const mm = null === this.journal ? null : Am(am);
          null !== mm && this.journal.domTail(mm);
          const xm = {
            text: am,
            packed: null,
            journalled: this.tailHolds(am)
          };
          this.packing.push(xm), this.packer.pack(am.text).then((mm => {
            xm.packed = mm, this.queuePacked()
          }), (() => {
            this.packHere(xm), this.queuePacked()
          }))
        }
      }
      packHere(mm) {
        const xm = this.packing.indexOf(mm);
        if (!(xm < 0)) try {
          mm.packed ??= (0, km.c)(mm.text.text)
        } catch (Xm) {
          var Qm, am;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", Xm), this.packing.splice(xm, 1), null === (Qm = this.journal) || void 0 === Qm || Qm.domTailDropped(mm.text.chunkIndex), null === (am = mm.onQueued) || void 0 === am || am.call(mm)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(mm) {
        return this.journalWorks() && Jm(mm)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: mm,
            packed: xm,
            onQueued: Qm
          } = this.packing.shift();
          this.enqueue(mm.chunkIndex, Zm(mm, xm)), null === Qm || void 0 === Qm || Qm()
        }
      }
      enqueue(mm, xm) {
        var Qm, am;
        if (null === xm) return void(null === (am = this.journal) || void 0 === am || am.domTailDropped(mm));
        const {
          startMs: Xm,
          endMs: Om,
          summary: nm,
          holdsSnapshot: gm
        } = xm, Ym = xm.bytes.buffer, cm = {
          startMs: Xm,
          endMs: Om,
          byteLength: Ym.byteLength,
          summary: nm
        }, Km = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: Ym,
          meta: {
            type: "dom",
            chunk: cm
          },
          dropLast: gm
        };
        if (null !== (Qm = this.exit) && void 0 !== Qm && Qm.takes(Ym.byteLength)) return void this.exit.send(Km, mm);
        const ym = this.uploader.enqueue(Km);
        var em, Fm;
        null === ym ? null === (em = this.journal) || void 0 === em || em.domTailDropped(mm) : null === (Fm = this.journal) || void 0 === Fm || Fm.domQueued(ym, Ym, cm, mm)
      }
    }
    var Sm = Qm(43203),
      Tm = Qm(43219),
      rm = Qm(6875),
      dm = Qm(43207),
      sm = Qm(10295),
      Gm = Qm(43212),
      fm = Qm(43233),
      hm = Qm(43237),
      Um = Qm(43243);

    function Nm() {
      return (0, Gm.b)().manifestUrl
    }
    const wm = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class Im {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = xm, this.sendEnabled = Qm, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...wm,
          ...am
        };
        const Xm = Math.round((0, dm.b)());
        this.manifest = {
          recordingId: mm,
          startedAtMs: Xm,
          endedAtMs: Xm,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(mm, xm, Qm) {
        const am = {
            sequence: mm,
            ...xm,
            startMs: Math.round(xm.startMs),
            endMs: Math.round(xm.endMs),
            ...null === Qm ? {} : {
              parts: Qm
            }
          },
          Xm = this.manifest.videoSegments.findIndex((xm => xm.sequence === mm)); - 1 === Xm ? this.manifest.videoSegments.push(am) : this.manifest.videoSegments[Xm] = am, this.sendSoon()
      }
      setStill(mm, xm) {
        var Qm, am;
        mm > (null !== (Qm = null === (am = this.manifest.still) || void 0 === am ? void 0 : am.atMs) && void 0 !== Qm ? Qm : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(mm),
          sequence: xm
        }, this.sendSoon())
      }
      addTelemetrySegment(mm, xm, Qm) {
        this.manifest.telemetrySegments.push({
          sequence: mm,
          startMs: Math.round(xm),
          endMs: Math.round(Qm)
        }), this.sendSoon()
      }
      addDomSegment(mm) {
        this.pendingDom.add(mm), this.sendSoon(2e3)
      }
      addCreatorGrant(mm, xm) {
        this.creatorGrants.set(mm, xm)
      }
      gameJoined(mm) {
        this.gameLeft(), this.manifest.games.push({
          ...mm,
          joinedAtMs: Math.round((0, dm.b)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(mm) {
        const xm = this.manifest.games.at(-1);
        return !(!xm || (null === mm ? null !== xm.leftAtMs : xm.gameNameWithVariation !== mm)) && (xm.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(mm) {
        const xm = this.manifest.games.at(-1);
        xm && null === xm.leftAtMs && (xm[mm] = !0)
      }
      updateCurrentStay(mm) {
        var xm, Qm, am;
        const Xm = this.manifest.games.at(-1);
        if (!Xm || null !== Xm.leftAtMs) return !1;
        const Om = (0, sm.k)(Xm.furthestStep, mm.furthestStep),
          nm = Math.max(null !== (xm = Xm.unboundKeyPresses) && void 0 !== xm ? xm : 0, null !== (Qm = mm.unboundKeyPresses) && void 0 !== Qm ? Qm : 0);
        return (Om !== Xm.furthestStep || nm !== (null !== (am = Xm.unboundKeyPresses) && void 0 !== am ? am : 0)) && (void 0 !== Om && (Xm.furthestStep = Om), nm > 0 && (Xm.unboundKeyPresses = nm), !0)
      }
      gameLeft() {
        const mm = this.manifest.games.at(-1);
        mm && null === mm.leftAtMs && (mm.leftAtMs = Math.round((0, dm.b)()))
      }
      sendSoon() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(mm, (() => []))
      }
      sendShortly(mm) {
        this.schedule(1e3, mm)
      }
      send() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var xm;
        if (this.sending) return void(this.queuedSend = Em(null !== (xm = this.queuedSend) && void 0 !== xm ? xm : [], mm));
        const Qm = this.prepareSend(mm);
        null !== Qm && (this.sending = !0, this.postInTurn(Qm).then((mm => {
          this.sending = !1, this.retries = "retryLater" === mm ? this.retries + 1 : 0;
          const xm = this.queuedSend;
          null !== xm ? (this.queuedSend = null, this.send(xm)) : "retryLater" === mm && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: Qm
          }
          of null !== (xm = this.prepareSend(mm)) && void 0 !== xm ? xm : []) {
          var xm;
          fm.g.sendBeacon(Nm(), JSON.stringify(Qm)) || (0, hm.b)(Nm(), Qm)
        }
      }
      async postInTurn(mm) {
        for (const {
            request: xm,
            items: Qm
          }
          of mm) {
          const mm = await (0, hm.b)(Nm(), xm);
          if ("retryLater" === mm) return mm;
          for (const xm of Qm) xm.ack("uploaded" === mm);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(mm, xm) {
        const Qm = Date.now() + mm;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= Qm) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const am = setTimeout((() => {
          this.send(xm())
        }), mm);
        this.sendTimer = {
          timer: am,
          dueMs: Qm
        }
      }
      prepareSend(mm) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, dm.b)());
        const xm = this.pendingItems(mm);
        return this.options.onSend({
          ...this.manifest,
          games: xm.flatMap((mm => "games" === mm.list ? [mm.value] : []))
        }), (0, Um.e)(this.requestBase(this.manifest.endedAtMs), xm)
      }
      requestBase(mm) {
        const {
          recordingId: xm,
          startedAtMs: Qm,
          still: am
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: xm,
            startedAtMs: Qm,
            endedAtMs: mm,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === am ? {} : {
              still: am
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(mm) {
        const xm = [];
        for (const am of this.creatorGrants.values()) this.ackedGrants.has(am) || xm.push({
          list: "creatorGrants",
          value: am,
          ack: () => {
            this.ackedGrants.add(am)
          }
        });
        for (const am of this.manifest.games) {
          const mm = JSON.stringify(am);
          this.ackedGames.get(am) !== mm && xm.push({
            list: "games",
            value: {
              ...am
            },
            ack: () => {
              this.ackedGames.set(am, mm)
            }
          })
        }
        for (const am of this.manifest.videoSegments) this.ackedVideo.get(am.sequence) !== am && xm.push({
          list: "videoSegments",
          value: am,
          ack: mm => {
            this.ackedVideo.set(am.sequence, am), mm && this.options.onListed({
              list: "videoSegments",
              value: am
            })
          }
        });
        const Qm = new Set;
        for (const am of this.manifest.telemetrySegments) Qm.add(am.sequence), this.ackedTelemetry.has(am) || xm.push({
          list: "telemetrySegments",
          value: am,
          ack: mm => {
            this.ackedTelemetry.add(am), mm && this.options.onListed({
              list: "telemetrySegments",
              value: am
            })
          }
        });
        for (const am of this.pendingDom) xm.push({
          list: "domSegments",
          value: am,
          ack: mm => {
            this.pendingDom.delete(am), mm && this.options.onListed({
              list: "domSegments",
              value: am
            })
          }
        });
        for (const am of Em([], mm)) Qm.has(am.sequence) || xm.push({
          list: "telemetrySegments",
          value: am,
          ack: () => {}
        });
        return xm
      }
    }

    function Em(mm, xm) {
      const Qm = [...mm];
      for (const am of xm) Qm.some((mm => mm.sequence === am.sequence)) || Qm.push({
        sequence: am.sequence,
        startMs: Math.round(am.startMs),
        endMs: Math.round(am.endMs)
      });
      return Qm
    }
    class Bm {
      constructor(mm, xm, Qm, am) {
        this.manifest = mm, this.uploader = xm, this.journal = Qm, this.leaving = am
      }
      takes(mm) {
        return this.leaving() && mm <= Tm.e
      }
      send(mm, xm) {
        var Qm;
        const am = this.uploader.takeSequence("dom"),
          {
            chunk: Xm
          } = mm.meta;
        null === (Qm = this.journal) || void 0 === Qm || Qm.domQueued(am, mm.bytes, Xm, xm);
        const Om = this.manifest.requestBase(Math.max(Math.round((0, dm.b)()), Xm.endMs)),
          nm = {
            ...Om,
            manifest: {
              ...Om.manifest,
              domSegments: [{
                sequence: am,
                ...Xm
              }]
            },
            domChunks: [(0, rm.e)(new Uint8Array(mm.bytes))]
          };
        (0, hm.b)(Nm(), nm).then((xm => {
          var Qm;
          "uploaded" === xm ? null === (Qm = this.journal) || void 0 === Qm || Qm.domSettled(am) : this.uploader.enqueue({
            ...mm,
            sequence: am
          })
        }))
      }
    }
    var pm = Qm(6529),
      lm = Qm(89),
      Mm = Qm(102),
      im = Qm(32),
      Wm = Qm(7925);
    const jm = {
      logStats: !1
    };

    function qm(mm) {
      const xm = im.f.getItem(mm);
      return "number" === typeof xm && Number.isFinite(xm) ? xm : null
    }

    function zm(mm, xm, Qm, am) {
      const Xm = im.f.getItem(mm);
      return Xm === xm ? [(0, lm.getOperatingSystem)()] : Xm === Qm ? [] : am
    }

    function Lm(mm) {
      const xm = im.f.getItem("replayGrab");
      return "stream" === xm ? [(0, pm.e)()] : "videoFrame" === xm || "bitmap" === xm ? [] : mm
    }
    var Cm = Qm(39713),
      Rm = Qm(1493),
      Hm = Qm(43246),
      mx = Qm(43249);

    function xx(mm) {
      return `replayJoiner/${mm}`
    }
    class Qx {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fm.g;
        this.baseUrl = mm, this.keepalive = xm
      }
      postPart(mm, xm) {
        const Qm = (0, Hm.e)(mm, xm),
          am = Cm.s + (0, Cm.w)(Qm.size);
        return this.post(Cm.m, Qm, Qm.size, am, mm.sequence)
      }
      finish(mm) {
        const xm = JSON.stringify(mm);
        return this.post(Cm.e, xm, (0, fm.i)(xm), 2 * Cm.s, mm.sequence)
      }
      release(mm) {
        return !this.keepalive.isInFlight(xx(mm.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Cm.q}`, JSON.stringify(mm))
      }
      async post(mm, xm, Qm, am, Xm) {
        const Om = `${this.baseUrl}${mm}`,
          nm = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: xm,
            signal: (0, Rm.y)(am)
          },
          gm = Qm <= fm.e ? await this.keepalive.fetch(Om, nm, Qm, xx(Xm)) : await fetch(Om, nm);
        if (!gm.ok) throw new mx.b(`Part joiner ${mm} failed with ${gm.status}`, gm.status);
        return await gm.json()
      }
    }

    function ax(mm) {
      return {
        releaseUrl: `${mm.url}${Cm.q}`,
        token: mm.token,
        relay: {
          url: `${mm.url}${Cm.o}`,
          maxBytes: Cm.i
        }
      }
    }
    var Xx = Qm(7934);

    function Ox(mm) {
      return {
        ...mm,
        videoSegments: [],
        telemetrySegments: [],
        games: mm.games.map((mm => ({
          ...mm
        })))
      }
    }
    class nx {
      constructor(mm, xm, Qm, am) {
        var Xm;
        this.journal = mm, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: xm.recordingId,
          uploadToken: xm.uploadToken,
          expiresAtMs: xm.expiresAtMs,
          nextVideoSequence: 0,
          manifest: Ox(Qm),
          endpoints: am,
          lateUploadUntilMs: xm.expiresAtMs + Tm.h,
          ...void 0 === xm.partJoiner ? {} : {
            partJoiner: ax(xm.partJoiner)
          }
        }, null === (Xm = navigator.locks) || void 0 === Xm || Xm.request((0, Xx.s)(xm.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(mm) {
        this.record.manifest = Ox(mm), this.putRecording()
      }
      videoQueued(mm, xm) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, xm + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), mm, xm)
      }
      videoPartLanded(mm, xm, Qm) {
        this.landedVideo.set(mm, {
          segmentId: mm,
          ...xm
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: mm,
          ...xm
        }, Qm)
      }
      telemetryQueued(mm, xm, Qm, am) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: mm,
          startMs: Qm,
          endMs: am,
          bytes: xm
        })
      }
      videoUploaded(mm) {
        this.journal.removeVideoChunks(this.record.recordingId, mm)
      }
      videoSettled(mm) {
        this.landedVideo.delete(mm), this.journal.removeVideo(this.record.recordingId, mm)
      }
      telemetryLanded(mm, xm, Qm, am) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: mm,
          startMs: Qm,
          endMs: am,
          bytes: xm,
          landed: !0
        })
      }
      telemetrySettled(mm) {
        this.journal.removeTelemetry(this.record.recordingId, mm)
      }
      domQueued(mm, xm, Qm, am) {
        var Xm;
        this.record.nextDomSequence = Math.max(null !== (Xm = this.record.nextDomSequence) && void 0 !== Xm ? Xm : 0, mm + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: mm,
          chunk: Qm,
          bytes: xm
        }, am)
      }
      domTail(mm) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...mm
        })
      }
      domTailDropped(mm) {
        this.journal.removeDomTail(this.record.recordingId, mm)
      }
      domLanded(mm, xm) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: mm,
          chunk: xm,
          bytes: null
        })
      }
      domSettled(mm) {
        this.journal.removeDom(this.record.recordingId, mm)
      }
      timelineQueued(mm) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: mm.uuid,
          event: mm
        })
      }
      timelineSettled(mm) {
        this.journal.removeTimeline(this.record.recordingId, mm)
      }
      setMarker() {
        im.f.setItem(Xx.l, !0)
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
    class gx {
      constructor(mm) {
        this.deps = mm, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(mm) {
        document.addEventListener("visibilitychange", (() => {
          const mm = document.hidden;
          this.deps.writeEvent(mm ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: mm
          }), mm ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: mm
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: mm
        }), window.addEventListener("pagehide", (mm => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), mm.persisted || this.deps.releaseJoined()
        }), {
          signal: mm
        })
      }
      flushTelemetryOnExit() {
        const mm = performance.now();
        mm - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = mm)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((mm => {
          let {
            sequence: xm,
            meta: Qm
          } = mm;
          return "telemetry" === Qm.type ? [{
            sequence: xm,
            startMs: Qm.startMs,
            endMs: Qm.endMs
          }] : []
        }))
      }
    }
    var Yx = Qm(41921),
      vx = Qm.n(Yx);

    function cx() {
      return vx()('/*! For license information please see sessionReplayVideo.worker.8c370365.worker.js.LICENSE.txt */\n(()=>{var mm={8:()=>{}},xm={};function Qm(am){var Xm=xm[am];if(void 0!==Xm)return Xm.exports;var Om=xm[am]={exports:{}};return mm[am](Om,Om.exports,Qm),Om.exports}(()=>{var mm,xm=Object.getPrototypeOf?mm=>Object.getPrototypeOf(mm):mm=>mm.__proto__;Qm.t=function(am,Xm){if(1&Xm&&(am=this(am)),8&Xm)return am;if("object"===typeof am&&am){if(4&Xm&&am.__esModule)return am;if(16&Xm&&"function"===typeof am.then)return am}var Om=Object.create(null);Qm.r(Om);var nm={};mm=mm||[null,xm({}),xm([]),xm(xm)];for(var gm=2&Xm&&am;"object"==typeof gm&&!~mm.indexOf(gm);gm=xm(gm))Object.getOwnPropertyNames(gm).forEach((mm=>nm[mm]=()=>am[mm]));return nm.default=()=>am,Qm.d(Om,nm),Om}})(),Qm.d=(mm,xm)=>{for(var am in xm)Qm.o(xm,am)&&!Qm.o(mm,am)&&Object.defineProperty(mm,am,{enumerable:!0,get:xm[am]})},Qm.o=(mm,xm)=>Object.prototype.hasOwnProperty.call(mm,xm),Qm.r=mm=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(mm,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(mm,"__esModule",{value:!0})};let am=Date.now()-performance.now();function Xm(){const mm=performance.now(),xm=Date.now();return Math.abs(xm-(mm+am))>20&&(am=xm-mm),mm+am}class Om{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(mm){const xm=Xm()-mm;(xm<this.offsetMs||xm-this.offsetMs>1e3)&&(this.offsetMs=xm)}recordingMs(mm){return mm/1e3+this.offsetMs}}const nm=[66,88,70,80];function gm(mm){return 8+mm}function Ym(mm){const xm=new Uint8Array(function(mm){return mm.reduce(((mm,xm)=>mm+gm(xm.bytes.byteLength)),9)}(mm)),Qm=new DataView(xm.buffer);xm.set(nm,0),Qm.setUint8(4,1),Qm.setUint32(5,mm.length,!0);let am=9,Xm=9+8*mm.length;for(const Om of mm)Qm.setUint32(am,Math.max(0,Math.round(Om.offsetMs)),!0),Qm.setUint32(am+4,Om.bytes.byteLength,!0),xm.set(new Uint8Array(Om.bytes),Xm),am+=8,Xm+=Om.bytes.byteLength;return xm.buffer}const cm=[...[.7,.6,.5,.42,.35].map((mm=>({width:640,quality:mm}))),{width:480,quality:.35},{width:360,quality:.35}],Km=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function ym(){return new em(cm,28e3)}class em{constructor(mm,xm){this.steps=mm,this.targetBytes=xm,this.index=0}get step(){return this.steps[this.index]}record(mm){mm>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):mm<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class Fm{constructor(mm){this.post=mm,this.full=ym(),this.small=new em(Km,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(mm,xm){if(this.due(mm.timestamp))try{this.start(bm(mm,mm.displayWidth,mm.displayHeight,this.full.step.width),null,xm)}catch(Qm){this.fail(Qm)}}offerEncoded(mm,xm,Qm,am){if(this.due(Qm))try{this.start(mm,xm.slice(0),am)}catch(Xm){this.fail(Xm)}}due(mm){return!(this.failed||this.encoding||mm-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=mm,!0)}start(mm,xm,Qm){const am=bm(mm,mm.width,mm.height,this.small.step.width);this.encoding=!0,this.encode(mm,xm,am,Qm).finally((()=>{this.encoding=!1}))}async encode(mm,xm,Qm,am){try{const[Xm,Om]=await Promise.all([null!==xm&&void 0!==xm?xm:this.encodeFull(mm),Qm.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(Om.size);const nm=Om.size<=8192?await Om.arrayBuffer():null;this.post({type:"still",bytes:Xm,small:nm,atMs:am},null===nm?[Xm]:[Xm,nm])}catch(Xm){this.fail(Xm)}}async encodeFull(mm){const xm=await mm.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(xm.size),xm.arrayBuffer()}fail(mm){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",mm)}}function bm(mm,xm,Qm,am){const Xm=Math.min(am,xm),Om=Math.max(1,Math.round(Qm*Xm/xm)),nm=new OffscreenCanvas(Xm,Om),gm=nm.getContext("2d");if(null===gm)throw new Error("no 2D context");return gm.drawImage(mm,0,0,Xm,Om),nm}class Vm{constructor(mm,xm){this.plan=mm,this.post=xm,this.ladder=ym(),this.clock=new Om,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new Fm(xm)}handleFrame(mm,xm,Qm){if(this.clock.noteArrival(xm/1e3),this.stopped||this.encoding||this.hidden)return void mm.close();const am=this.clock.recordingMs(xm),Xm=this.pack,Om=null===Xm||this.endsPack(Xm,am)?this.ladder.step.width:Xm.maxWidth;let nm;try{if(nm=bm(mm,mm.width,mm.height,Om),function(mm){const xm=bm(mm,mm.width,mm.height,16),Qm=xm.getContext("2d");if(null===Qm)return!1;const{data:am}=Qm.getImageData(0,0,xm.width,xm.height);for(let Xm=0;Xm<am.length;Xm+=4)if(0!==am[Xm]||0!==am[Xm+1]||0!==am[Xm+2])return!1;return!0}(nm))return void(null!==Xm&&this.endsPack(Xm,am)&&this.flush())}catch(gm){return void this.fail(gm)}finally{mm.close()}this.encoding=!0,this.encode(nm,{atMs:am,timestampUs:xm,maxWidth:Om,generation:this.generation},Qm).finally((()=>{this.encoding=!1}))}setHidden(mm){this.hidden=mm,mm&&this.flush()}flush(){this.generation++;const mm=this.pack;if(this.pack=null,null===mm||0===mm.frames.length)return;const xm=this.nextJournalId++,Qm=Ym(mm.frames);this.post({type:"videoSegmentOpened",journalId:xm}),this.post({type:"videoPart",journalId:xm,index:0,bytes:Qm,meta:{startMs:mm.startMs,endMs:mm.lastMs+mm.frameMs,width:mm.width,height:mm.height,codec:"jpeg"},completeUntilUs:mm.lastUs,completeUntilIndex:null},[Qm]),this.post({type:"videoSegmentClosed",journalId:xm,parts:1})}endsPack(mm,xm){return xm-mm.startMs>=this.plan.segmentDurationMs||mm.frames.length>=this.plan.maxFrames}async encode(mm,xm,Qm){try{const am=await mm.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});xm.maxWidth===this.ladder.step.width&&this.ladder.record(am.size);const Xm=await am.arrayBuffer();if(this.stopped)return;null===Qm||this.hidden||xm.generation!==this.generation?null===Qm&&null!==this.pack&&this.endsPack(this.pack,xm.atMs)&&this.flush():this.add(Xm,xm,Qm,mm),this.still.offerEncoded(mm,Xm,xm.timestampUs,xm.atMs)}catch(am){this.fail(am)}}add(mm,xm,Qm,am){var Xm;let{atMs:Om,timestampUs:nm,maxWidth:Ym}=xm;const cm=gm(mm.byteLength),Km=this.pack;if(null!==Km&&(Km.width!==am.width||Km.height!==am.height||this.endsPack(Km,Om)||Km.bytes+cm>this.plan.maxBytes)&&this.flush(),9+cm>this.plan.maxBytes)return;const ym=null!==(Xm=this.pack)&&void 0!==Xm?Xm:{startMs:Om,lastMs:Om,lastUs:nm,frameMs:0,maxWidth:Ym,width:am.width,height:am.height,bytes:9,frames:[]};ym.frames.push({offsetMs:Om-ym.startMs,bytes:mm}),ym.bytes+=cm,ym.lastMs=Om,ym.lastUs=nm,ym.frameMs=1e3/Qm,this.pack=ym}fail(mm){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${mm instanceof Error?mm.message:String(mm)}`}))}}const Dm="bloxdSessionReplayTails";const um=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function Pm(mm){return new Promise(((xm,Qm)=>{mm.onsuccess=()=>{xm(mm.result)},mm.onerror=()=>{Qm(mm.error)}}))}function tm(mm){return new Promise(((xm,Qm)=>{mm.oncomplete=()=>{xm()},mm.onerror=()=>{Qm(mm.error)},mm.onabort=()=>{var xm;Qm(null!==(xm=mm.error)&&void 0!==xm?xm:new Error("IndexedDB transaction aborted"))}}))}function Jm(mm){return IDBKeyRange.bound([mm],[mm,[]])}function Am(mm,xm){return IDBKeyRange.bound([mm,xm],[mm,xm,[]])}class Zm{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(mm){this.write(["recordings"],(xm=>{xm.objectStore("recordings").put(mm)}))}putVideoSequence(mm,xm,Qm){this.write(["recordings","videoSequences"],(am=>{am.objectStore("recordings").put(mm),am.objectStore("videoSequences").put({recordingId:mm.recordingId,segmentId:xm,sequence:Qm})}))}appendVideo(mm,xm){this.write(["videoHeaders","videoChunks"],(Qm=>{Qm.objectStore("videoHeaders").put(mm);const am=Qm.objectStore("videoChunks");for(const mm of xm)am.put(mm)}))}putVideoProgress(mm,xm){this.write(["videoProgress","videoChunks"],(Qm=>{if(Qm.objectStore("videoProgress").put(mm),xm>0){const{recordingId:am,segmentId:Xm}=mm;Qm.objectStore("videoChunks").delete(IDBKeyRange.bound([am,Xm,0],[am,Xm,xm],!1,!0))}}))}removeVideoChunks(mm,xm){this.write(["videoChunks"],(Qm=>{Qm.objectStore("videoChunks").delete(Am(mm,xm))}))}removeVideo(mm,xm){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(Qm=>{Qm.objectStore("videoHeaders").delete([mm,xm]),Qm.objectStore("videoChunks").delete(Am(mm,xm)),Qm.objectStore("videoSequences").delete([mm,xm]),Qm.objectStore("videoProgress").delete([mm,xm])}))}putTelemetry(mm){this.write(["telemetry"],(xm=>{xm.objectStore("telemetry").put(mm)}))}removeTelemetry(mm,xm){this.write(["telemetry"],(Qm=>{Qm.objectStore("telemetry").delete([mm,xm])}))}putDom(mm){this.write(["dom"],(xm=>{xm.objectStore("dom").put(mm)}))}queueDom(mm,xm,Qm){this.write(["recordings","dom","domTail"],(am=>{am.objectStore("recordings").put(mm),am.objectStore("dom").put(xm),am.objectStore("domTail").delete(Am(xm.recordingId,Qm))}),(am=>{console.warn(`Session replay couldn\'t journal page recording chunk ${xm.sequence}; a closing tab may lose it.`,am),this.write(["recordings","domTail"],(am=>{am.objectStore("recordings").put(mm),am.objectStore("domTail").delete(Am(xm.recordingId,Qm))}))}))}putDomTail(mm){this.tailRecordings.add(mm.recordingId),this.write(["domTail"],(xm=>{xm.objectStore("domTail").put(mm)}))}removeDomTail(mm,xm){this.write(["domTail"],(Qm=>{Qm.objectStore("domTail").delete(Am(mm,xm))}))}removeDom(mm,xm){this.write(["dom"],(Qm=>{Qm.objectStore("dom").delete([mm,xm])}))}putTimeline(mm){this.write(["timeline"],(xm=>{xm.objectStore("timeline").put(mm)}))}removeTimeline(mm,xm){0!==xm.length&&this.write(["timeline"],(Qm=>{const am=Qm.objectStore("timeline");for(const Xm of xm)am.delete([mm,Xm])}))}async listRecordings(){const mm=await this.open();return await Pm(mm.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(mm){const xm=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),Qm=Jm(mm.recordingId),am=mm=>Pm(xm.objectStore(mm).getAll(Qm)),[Xm,Om,nm,gm,Ym,cm,Km,ym]=await Promise.all([am("videoHeaders"),am("videoChunks"),am("videoSequences"),am("videoProgress"),am("telemetry"),am("dom"),am("domTail"),am("timeline")]);return{recording:mm,telemetry:Ym,dom:cm,domTails:Km,timeline:ym,video:Xm.map((mm=>{var xm,Qm,am;return{header:mm,sequence:null!==(xm=null===(Qm=nm.find((xm=>xm.segmentId===mm.segmentId)))||void 0===Qm?void 0:Qm.sequence)&&void 0!==xm?xm:null,progress:null!==(am=gm.find((xm=>xm.segmentId===mm.segmentId)))&&void 0!==am?am:null,chunks:Om.filter((xm=>xm.segmentId===mm.segmentId))}}))}}async deleteRecording(mm){const xm=(await this.open()).transaction([...um],"readwrite");xm.objectStore("recordings").delete(mm);for(const Qm of um.slice(1))xm.objectStore(Qm).delete(Jm(mm));await tm(xm)}async forgetSent(mm,xm){const Qm=(await this.open()).transaction([...um],"readwrite"),{recordingId:am}=mm;Qm.objectStore("recordings").put(mm);for(const Xm of xm.videoSegmentIds)Qm.objectStore("videoHeaders").delete([am,Xm]),Qm.objectStore("videoChunks").delete(Am(am,Xm)),Qm.objectStore("videoSequences").delete([am,Xm]),Qm.objectStore("videoProgress").delete([am,Xm]);for(const Xm of xm.telemetrySequences)Qm.objectStore("telemetry").delete([am,Xm]);for(const Xm of xm.domSequences)Qm.objectStore("dom").delete([am,Xm]);for(const Xm of xm.domTailChunks)Qm.objectStore("domTail").delete(Am(am,Xm));for(const Xm of xm.timelineUuids)Qm.objectStore("timeline").delete([am,Xm]);await tm(Qm)}write(mm,xm){let Qm=arguments.length>2&&void 0!==arguments[2]?arguments[2]:mm=>{this.fail(mm)};if(this.failed)return;const am=am=>{try{var Xm;const Om=am.transaction(mm,"readwrite");xm(Om),null===(Xm=Om.commit)||void 0===Xm||Xm.call(Om),tm(Om).catch(Qm)}catch(Om){Qm(Om)}};null===this.db?this.open().then(am,(mm=>{this.fail(mm)})):am(this.db)}fail(mm){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",mm),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const mm=mm=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",mm)};try{const xm=this.db.transaction(["domTail"],"readwrite");for(const mm of this.tailRecordings)xm.objectStore("domTail").delete(Jm(mm));tm(xm).catch(mm)}catch(xm){mm(xm)}}open(){return this.opening??=new Promise(((mm,xm)=>{const Qm=indexedDB.open(Dm,5);Qm.onupgradeneeded=mm=>{const xm=Qm.result;mm.oldVersion<1&&(xm.createObjectStore("recordings",{keyPath:"recordingId"}),xm.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),xm.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),xm.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),xm.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),mm.oldVersion<2&&xm.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),mm.oldVersion<3&&xm.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),mm.oldVersion<4&&xm.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),xm.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let am=!1;Qm.onblocked=()=>{am=!0,xm(new Error("An older tab holds the upload journal at an earlier version"))},Qm.onsuccess=()=>{am?Qm.result.close():(this.db=Qm.result,this.db.onversionchange=()=>{var mm;this.dropTails(),null===(mm=this.db)||void 0===mm||mm.close(),this.db=null,this.opening=null},mm(Qm.result))},Qm.onerror=()=>{xm(Qm.error)}})),this.opening}}const km=.56,om=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:km},{fpsScale:.5,areaScale:km},{fpsScale:1/3,areaScale:km},{fpsScale:1/6,areaScale:km},{fpsScale:0,areaScale:km}];function Sm(mm,xm){const{maxFps:Qm,maxMacroblocks:am}=mm;return{maxFps:Math.max(Math.min(2,Qm),Math.round(Qm*xm.fpsScale)),maxMacroblocks:Math.max(Math.min(510,am),Math.floor(am*xm.areaScale))}}class Tm{constructor(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:om.length-1;this.lowestLevel=mm,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return om[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(mm){this.firstSampleMs??=mm.nowMs;const xm=null!==mm.pingMs&&mm.pingMs>300,Qm=mm.nowMs-this.firstSampleMs>=3e4;Qm&&(null!==mm.gameFps&&mm.gameFps<24||xm)?this.gameStrugglingSinceMs??=mm.nowMs:this.gameStrugglingSinceMs=null,Qm&&mm.encoderBackpressureDrops>0?this.backpressureSinceMs??=mm.nowMs:this.backpressureSinceMs=null;const am=null!==this.backpressureSinceMs&&mm.nowMs-this.backpressureSinceMs>=3e3,Xm=am||null!==this.gameStrugglingSinceMs&&mm.nowMs-this.gameStrugglingSinceMs>=1e4,Om=this.steppedDownForGameFps?45:24,nm=0===mm.encoderBackpressureDrops&&!xm&&(null===mm.gameFps||mm.gameFps>=Om);return Xm?(this.healthySinceMs=null,this.level<this.lowestLevel&&mm.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=mm.nowMs,this.lastChangeReason=am?"encoderBackpressure":xm?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):nm&&0!==this.level?(this.healthySinceMs??=mm.nowMs,mm.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=mm.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function rm(mm,xm){return mm.width===xm.width&&mm.height===xm.height}function dm(mm){return Math.max(2,2*Math.floor(mm/2))}function sm(mm){return Math.ceil(mm.width/16)*Math.ceil(mm.height/16)}function Gm(mm,xm,Qm){const am=mm.bitrate*sm(xm)/mm.maxMacroblocks;return Qm*Math.min(mm.bitrate,Math.max(mm.minBitrate,am/Qm))}class fm{constructor(mm){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/mm}setMaxFps(mm){const xm=1e3/mm;this.nextDueMs+=xm-this.intervalMs,this.intervalMs=xm}shouldKeep(mm){return!(mm<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=mm-this.nextDueMs>this.intervalMs?mm+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const hm=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],Um=["variable","constant"],Nm=["realtime","quality"],wm=["quality","realtime"];class Im{constructor(){this.canvas=null,this.context=null}scale(mm,xm){if(mm.displayWidth===xm.width&&mm.displayHeight===xm.height)return mm;return this.contextFor(xm).drawImage(mm,0,0,xm.width,xm.height),new VideoFrame(this.canvas,{timestamp:mm.timestamp,alpha:"discard"})}contextFor(mm){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(mm.width,mm.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===mm.width&&this.canvas.height===mm.height||(this.canvas.width=mm.width,this.canvas.height=mm.height),this.context}}function Em(mm){if(!mm)throw new Error("Assertion failed.")}const Bm=Math.PI/180,pm=(Math.PI,[1,0,0,0,1,0,0,0,1]),lm=mm=>{const xm=mm*Bm,Qm=Math.round(Math.cos(xm)),am=Math.round(Math.sin(xm));return[Qm,am,0,-am,Qm,0,0,0,1]},Mm=(mm,xm)=>[1,0,0,0,1,0,mm,xm,1],im=(mm,xm)=>{const Qm=new Array(9);for(let am=0;am<3;am++)for(let Xm=0;Xm<3;Xm++)Qm[3*am+Xm]=mm[3*am]*xm[Xm]+mm[3*am+1]*xm[3+Xm]+mm[3*am+2]*xm[6+Xm];return Qm},Wm=mm=>mm&&mm[mm.length-1],jm=mm=>mm>=0&&mm<2**32,qm=mm=>{let xm=0;for(;0===mm.readBits(1)&&xm<32;)xm++;if(xm>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<xm)-1+mm.readBits(xm)},zm=mm=>{const xm=qm(mm);return 0===(1&xm)?-(xm>>1):xm+1>>1},Lm=mm=>mm.constructor===Uint8Array?mm:ArrayBuffer.isView(mm)?new Uint8Array(mm.buffer,mm.byteOffset,mm.byteLength):new Uint8Array(mm),Cm=mm=>mm.constructor===DataView?mm:ArrayBuffer.isView(mm)?new DataView(mm.buffer,mm.byteOffset,mm.byteLength):new DataView(mm),Rm="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const xm=new Uint8Array(3*mm.length);let Qm=0;for(let am=0;am<mm.length;am++){let Xm=mm.charCodeAt(am);if(Xm<128)xm[Qm++]=Xm;else if(Xm<2048)xm[Qm++]=192|Xm>>6,xm[Qm++]=128|63&Xm;else if(Xm<55296||Xm>57343)xm[Qm++]=224|Xm>>12,xm[Qm++]=128|Xm>>6&63,xm[Qm++]=128|63&Xm;else{const Om=am+1<mm.length?mm.charCodeAt(am+1):0;Xm<56320&&Om>=56320&&Om<=57343?(Xm=65536+(Xm-55296<<10)+(Om-56320),am++,xm[Qm++]=240|Xm>>18,xm[Qm++]=128|Xm>>12&63,xm[Qm++]=128|Xm>>6&63,xm[Qm++]=128|63&Xm):(xm[Qm++]=239,xm[Qm++]=191,xm[Qm++]=189)}}return xm.slice(0,Qm)}},Hm=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new Rm),mx={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},xx={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},Qx={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},ax=mm=>!mm||null==mm.primaries&&null==mm.transfer&&null==mm.matrix&&null==mm.fullRange,Xx=mm=>mm instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&mm instanceof SharedArrayBuffer||ArrayBuffer.isView(mm);class Ox{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let mm;const xm=new Promise((xm=>{let Qm=!1;mm=()=>{Qm||(xm(),this.pending--,Qm=!0)}})),Qm=this.currentPromise;return this.currentPromise=xm,this.pending++,await Qm,mm}}const nx=()=>{let mm,xm;return{promise:new Promise(((Qm,am)=>{mm=Qm,xm=am})),resolve:mm,reject:xm}},gx=mm=>{throw new Error(`Unexpected value: ${mm}`)},Yx=(mm,xm,Qm,am)=>{Qm>>>=0,Qm&=16777215,am?(mm.setUint8(xm,255&Qm),mm.setUint8(xm+1,Qm>>>8&255),mm.setUint8(xm+2,Qm>>>16&255)):(mm.setUint8(xm,Qm>>>16&255),mm.setUint8(xm+1,Qm>>>8&255),mm.setUint8(xm+2,255&Qm))},vx="und",cx=mm=>{let xm=0;for(;0!==mm;)mm&=mm-1,xm++;return xm},Kx=/^[a-z]{3}$/,yx=1e6*(1+Number.EPSILON);const ex=(async()=>{})().constructor,Fx=mm=>mm instanceof ex||mm instanceof Promise||"function"===typeof mm?.then,bx=function*(mm){for(const xm in mm){const Qm=mm[xm];void 0!==Qm&&(yield{key:xm,value:Qm})}},Vx=mm=>"number"===typeof mm&&!Number.isNaN(mm),Dx=mm=>{Em(Number.isInteger(mm.num)),Em(Number.isInteger(mm.den)),Em(0!==mm.den);let xm=Math.abs(mm.num),Qm=Math.abs(mm.den);for(;0!==Qm;){const mm=xm%Qm;xm=Qm,Qm=mm}const am=xm||1;return{num:mm.num/am,den:mm.den/am}};new Map,new Map;const ux=mm=>Array.isArray(mm)?mm:[mm];class Px{constructor(){this._listeners=new Map}on(mm,xm,Qm){this._listeners.has(mm)||this._listeners.set(mm,new Set);const am={fn:xm,once:Qm?.once??!1};return this._listeners.get(mm).add(am),()=>{this._listeners.get(mm)?.delete(am)}}_emit(){for(var mm=arguments.length,xm=new Array(mm),Qm=0;Qm<mm;Qm++)xm[Qm]=arguments[Qm];const[am,Xm]=xm,Om=this._listeners.get(am);if(Om)for(const gm of Om){try{gm.fn(Xm)}catch(nm){console.error(nm)}gm.once&&Om.delete(gm)}}}const tx=mm=>null!==mm&&"object"===typeof mm&&Object.getPrototypeOf(mm)===Object.prototype&&Object.values(mm).every((mm=>"string"===typeof mm));class Jx{constructor(mm,xm){if(this.data=mm,this.mimeType=xm,!(mm instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof xm)throw new TypeError("mimeType must be a string.")}}class Ax{constructor(mm,xm,Qm,am){if(this.data=mm,this.mimeType=xm,this.name=Qm,this.description=am,!(mm instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==xm&&"string"!==typeof xm)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==Qm&&"string"!==typeof Qm)throw new TypeError("name, when provided, must be a string.");if(void 0!==am&&"string"!==typeof am)throw new TypeError("description, when provided, must be a string.")}}class Zx{constructor(mm){this.bytes=mm,this.pos=0}seekToByte(mm){this.pos=8*mm}readBit(){const mm=Math.floor(this.pos/8),xm=this.bytes[mm]??0,Qm=7-(7&this.pos),am=(xm&1<<Qm)>>Qm;return this.pos++,am}readBits(mm){if(1===mm)return this.readBit();let xm=0;for(let Qm=0;Qm<mm;Qm++)xm<<=1,xm|=this.readBit();return xm}writeBits(mm,xm){const Qm=this.pos+mm;for(let am=this.pos;am<Qm;am++){const mm=Math.floor(am/8);let Xm=this.bytes[mm];const Om=7-(7&am);Xm&=~(1<<Om),Xm|=(xm&1<<Qm-am-1)>>Qm-am-1<<Om,this.bytes[mm]=Xm}this.pos=Qm}copyBits(mm,xm){let Qm=0;for(;Qm<mm-7;Qm+=8)this.writeBits(8,xm.readBits(8));const am=mm-Qm;am>0&&this.writeBits(am,xm.readBits(am))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const mm=this.pos/8,xm=this.bytes[mm]??0;return this.pos+=8,xm}skipBits(mm){this.pos+=mm}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const mm=new Zx(this.bytes);return mm.pos=this.pos,mm}}const kx=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],ox=[-1,1,2,3,4,5,6,8],Sx=mm=>{const xm=5===mm.objectType||29===mm.objectType,Qm=29===mm.objectType,am=xm?mm.outputSampleRate/2:mm.outputSampleRate,Xm=Qm?1:mm.outputNumberOfChannels,Om=ox.indexOf(Xm);if(-1===Om)throw new TypeError(`Unsupported number of channels: ${mm.outputNumberOfChannels}`);let nm=16;mm.objectType>=32&&(nm+=6),15===dx(am)&&(nm+=24),xm&&(nm+=9,15===dx(mm.outputSampleRate)&&(nm+=24));const gm=Math.ceil(nm/8),Ym=new Uint8Array(gm),cm=new Zx(Ym);return Tx(cm,mm.objectType),rx(cm,am),cm.writeBits(4,Om),xm&&(rx(cm,mm.outputSampleRate),Tx(cm,2)),cm.writeBits(3,0),Ym},Tx=(mm,xm)=>{xm<32?mm.writeBits(5,xm):(mm.writeBits(5,31),mm.writeBits(6,xm-32))},rx=(mm,xm)=>{const Qm=dx(xm);mm.writeBits(4,Qm),15===Qm&&mm.writeBits(24,xm)},dx=mm=>{const xm=kx.indexOf(mm);return-1===xm?15:xm};var sx;!function(mm){mm[mm.Silent=0]="Silent",mm[mm.Errors=1]="Errors",mm[mm.Warnings=2]="Warnings",mm[mm.Info=3]="Info"}(sx||(sx={}));class Gx{constructor(){}static get level(){return Gx._level}static set level(mm){if(mm!==sx.Silent&&mm!==sx.Errors&&mm!==sx.Warnings&&mm!==sx.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");Gx._level=mm}static get _emitter(){return Gx._emitterInstance??=new Px}static on(mm,xm,Qm){return Gx._emitter.on(mm,xm,Qm)}static _error(){for(var mm=arguments.length,xm=new Array(mm),Qm=0;Qm<mm;Qm++)xm[Qm]=arguments[Qm];Gx._emitter._emit("error",xm),Gx._level>=sx.Errors&&console.error(...xm)}static _warn(){for(var mm=arguments.length,xm=new Array(mm),Qm=0;Qm<mm;Qm++)xm[Qm]=arguments[Qm];Gx._emitter._emit("warn",xm),Gx._level>=sx.Warnings&&console.warn(...xm)}static _info(){for(var mm=arguments.length,xm=new Array(mm),Qm=0;Qm<mm;Qm++)xm[Qm]=arguments[Qm];Gx._emitter._emit("info",xm),Gx._level>=sx.Info&&console.info(...xm)}}Gx._level=sx.Info,Gx._emitterInstance=null;const fx=[48e3,44100,32e3],hx=[24e3,22050,16e3],Ux="Mediabunny v1.61.3";var Nx,wx;!function(mm){mm[mm.NON_IDR_SLICE=1]="NON_IDR_SLICE",mm[mm.SLICE_DPA=2]="SLICE_DPA",mm[mm.SLICE_DPB=3]="SLICE_DPB",mm[mm.SLICE_DPC=4]="SLICE_DPC",mm[mm.IDR=5]="IDR",mm[mm.SEI=6]="SEI",mm[mm.SPS=7]="SPS",mm[mm.PPS=8]="PPS",mm[mm.AUD=9]="AUD",mm[mm.SPS_EXT=13]="SPS_EXT"}(Nx||(Nx={})),function(mm){mm[mm.RASL_N=8]="RASL_N",mm[mm.RASL_R=9]="RASL_R",mm[mm.BLA_W_LP=16]="BLA_W_LP",mm[mm.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",mm[mm.VPS_NUT=32]="VPS_NUT",mm[mm.SPS_NUT=33]="SPS_NUT",mm[mm.PPS_NUT=34]="PPS_NUT",mm[mm.AUD_NUT=35]="AUD_NUT",mm[mm.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",mm[mm.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(wx||(wx={}));const Ix=function*(mm){let xm=0,Qm=-1;for(;xm<mm.length-2;){const am=mm.indexOf(0,xm);if(-1===am||am>=mm.length-2)break;xm=am;let Xm=0;xm+3<mm.length&&0===mm[xm+1]&&0===mm[xm+2]&&1===mm[xm+3]?Xm=4:0===mm[xm+1]&&1===mm[xm+2]&&(Xm=3),0!==Xm?(-1!==Qm&&xm>Qm&&(yield{offset:Qm,length:xm-Qm}),Qm=xm+Xm,xm=Qm):xm++}-1!==Qm&&Qm<mm.length&&(yield{offset:Qm,length:mm.length-Qm})},Ex=mm=>31&mm,Bx=mm=>{const xm=[],Qm=mm.length;for(let am=0;am<Qm;am++)am+2<Qm&&0===mm[am]&&0===mm[am+1]&&3===mm[am+2]?(xm.push(0,0),am+=2):xm.push(mm[am]);return new Uint8Array(xm)},px=(new Uint8Array([0,0,0,1]),(mm,xm)=>{const Qm=mm.reduce(((mm,Qm)=>mm+xm+Qm.byteLength),0),am=new Uint8Array(Qm);let Xm=0;for(const Om of mm){const mm=new DataView(am.buffer,am.byteOffset,am.byteLength);switch(xm){case 1:mm.setUint8(Xm,Om.byteLength);break;case 2:mm.setUint16(Xm,Om.byteLength,!1);break;case 3:Yx(mm,Xm,Om.byteLength,!1);break;case 4:mm.setUint32(Xm,Om.byteLength,!1)}Xm+=xm,am.set(Om,Xm),Xm+=Om.byteLength}return am}),lx=mm=>{try{const xm=[],Qm=[],am=[];for(const gm of Ix(mm)){const Xm=mm.subarray(gm.offset,gm.offset+gm.length),Om=Ex(Xm[0]);Om===Nx.SPS?xm.push(Xm):Om===Nx.PPS?Qm.push(Xm):Om===Nx.SPS_EXT&&am.push(Xm)}if(0===xm.length)return null;if(0===Qm.length)return null;const Xm=xm[0],Om=ix(Xm);Em(null!==Om);const nm=100===Om.profileIdc||110===Om.profileIdc||122===Om.profileIdc||144===Om.profileIdc;return{configurationVersion:1,avcProfileIndication:Om.profileIdc,profileCompatibility:Om.constraintFlags,avcLevelIndication:Om.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:xm,pictureParameterSets:Qm,chromaFormat:nm?Om.chromaFormatIdc:null,bitDepthLumaMinus8:nm?Om.bitDepthLumaMinus8:null,bitDepthChromaMinus8:nm?Om.bitDepthChromaMinus8:null,sequenceParameterSetExt:nm?am:null}}catch(xm){return Gx._error("Error building AVC Decoder Configuration Record:",xm),null}},Mx={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},ix=mm=>{try{const xm=Bx(mm),Qm=new Zx(xm);Qm.skipBits(1),Qm.skipBits(2);if(7!==Qm.readBits(5))return null;const am=Qm.readAlignedByte(),Xm=Qm.readAlignedByte(),Om=Qm.readAlignedByte();qm(Qm);let nm=1,gm=0,Ym=0,cm=0;if(100===am||110===am||122===am||244===am||44===am||83===am||86===am||118===am||128===am){nm=qm(Qm),3===nm&&(cm=Qm.readBits(1)),gm=qm(Qm),Ym=qm(Qm),Qm.skipBits(1);if(Qm.readBits(1))for(let mm=0;mm<(3!==nm?8:12);mm++){if(Qm.readBits(1)){const xm=mm<6?16:64;let am=8,Xm=8;for(let mm=0;mm<xm;mm++){if(0!==Xm){Xm=(am+zm(Qm)+256)%256}am=0===Xm?am:Xm}}}}qm(Qm);const Km=qm(Qm);if(0===Km)qm(Qm);else if(1===Km){Qm.skipBits(1),zm(Qm),zm(Qm);const mm=qm(Qm);for(let xm=0;xm<mm;xm++)zm(Qm)}qm(Qm),Qm.skipBits(1);const ym=qm(Qm),em=qm(Qm),Fm=16*(ym+1),bm=16*(em+1);let Vm=Fm,Dm=bm;const um=Qm.readBits(1);um||Qm.skipBits(1),Qm.skipBits(1);if(Qm.readBits(1)){const mm=qm(Qm),xm=qm(Qm),am=qm(Qm),Xm=qm(Qm);let Om,gm;if(0===(0===cm?nm:0))Om=1,gm=2-um;else{Om=3===nm?1:2,gm=(1===nm?2:1)*(2-um)}Vm-=Om*(mm+xm),Dm-=gm*(am+Xm)}let Pm=2,tm=2,Jm=2,Am=0,Zm={num:1,den:1},km=null,om=null,Sm=null,Tm=null;const rm=Qm.pos;if(Qm.readBits(1)){if(Qm.readBits(1)){const mm=Qm.readBits(8);if(255===mm)Zm={num:Qm.readBits(16),den:Qm.readBits(16)};else{const xm=Mx[mm];xm&&(Zm=xm)}}Qm.readBits(1)&&Qm.skipBits(1);if(Qm.readBits(1)){Qm.skipBits(3),Am=Qm.readBits(1);Qm.readBits(1)&&(Pm=Qm.readBits(8),tm=Qm.readBits(8),Jm=Qm.readBits(8))}Qm.readBits(1)&&(qm(Qm),qm(Qm));Qm.readBits(1)&&(Qm.skipBits(32),Qm.skipBits(32),Qm.skipBits(1));const mm=Qm.readBits(1);mm&&Wx(Qm);const xm=Qm.readBits(1);xm&&Wx(Qm),(mm||xm)&&Qm.skipBits(1),Qm.skipBits(1),Sm=Qm.pos,Tm=Qm.readBits(1),Tm&&(Qm.skipBits(1),qm(Qm),qm(Qm),qm(Qm),qm(Qm),km=qm(Qm),om=qm(Qm))}if(null===km){Em(null===om);if(44!==am&&86!==am&&100!==am&&110!==am&&122!==am&&244!==am||!(16&Xm)){const mm=ym+1,xm=(2-um)*(em+1),Qm=ZQ.find((mm=>mm.level>=Om))??Wm(ZQ),am=Math.min(Math.floor(Qm.maxDpbMbs/(mm*xm)),16);km=am,om=am}else km=0,om=0}return Em(null!==om),{emulationUnpreventedBytes:xm,profileIdc:am,constraintFlags:Xm,levelIdc:Om,frameMbsOnlyFlag:um,chromaFormatIdc:nm,bitDepthLumaMinus8:gm,bitDepthChromaMinus8:Ym,codedWidth:Fm,codedHeight:bm,displayWidth:Vm,displayHeight:Dm,pixelAspectRatio:Zm,colourPrimaries:Pm,matrixCoefficients:Jm,transferCharacteristics:tm,fullRangeFlag:Am,numReorderFrames:km,maxDecFrameBuffering:om,vuiParametersFlagBitOffset:rm,bitstreamRestrictionFlagBitOffset:Sm,bitstreamRestrictionFlag:Tm}}catch(xm){return Gx._error("Error parsing AVC SPS:",xm),null}},Wx=mm=>{const xm=qm(mm);mm.skipBits(4),mm.skipBits(4);for(let Qm=0;Qm<=xm;Qm++)qm(mm),qm(mm),mm.skipBits(1);mm.skipBits(5),mm.skipBits(5),mm.skipBits(5),mm.skipBits(5)},jx=mm=>mm>>1&63,qx=mm=>{try{const xm=[],Qm=[],am=[],Xm=[];for(const Ym of Ix(mm)){const Om=mm.subarray(Ym.offset,Ym.offset+Ym.length),nm=jx(Om[0]);nm===wx.VPS_NUT?xm.push(Om):nm===wx.SPS_NUT?Qm.push(Om):nm===wx.PPS_NUT?am.push(Om):nm!==wx.PREFIX_SEI_NUT&&nm!==wx.SUFFIX_SEI_NUT||Xm.push(Om)}if(0===Qm.length||0===am.length)return null;const Om=(mm=>{try{const xm=new Zx(Bx(mm));xm.skipBits(16),xm.readBits(4);const Qm=xm.readBits(3),am=xm.readBits(1),{general_profile_space:Xm,general_tier_flag:Om,general_profile_idc:nm,general_profile_compatibility_flags:gm,general_constraint_indicator_flags:Ym,general_level_idc:cm}=zx(xm,Qm);qm(xm);const Km=qm(xm);let ym=0;3===Km&&(ym=xm.readBits(1));const em=qm(xm),Fm=qm(xm);let bm=em,Vm=Fm;if(xm.readBits(1)){const mm=qm(xm),Qm=qm(xm),am=qm(xm),Xm=qm(xm);let Om=1,nm=1;const gm=0===ym?Km:0;1===gm?(Om=2,nm=2):2===gm&&(Om=2,nm=1),bm-=(mm+Qm)*Om,Vm-=(am+Xm)*nm}const Dm=qm(xm),um=qm(xm);qm(xm);const Pm=xm.readBits(1);let tm=0;for(let mm=Pm?0:Qm;mm<=Qm;mm++)qm(xm),tm=qm(xm),qm(xm);qm(xm),qm(xm),qm(xm),qm(xm),qm(xm),qm(xm),xm.readBits(1)&&xm.readBits(1)&&Lx(xm),xm.skipBits(1),xm.skipBits(1),xm.readBits(1)&&(xm.skipBits(4),xm.skipBits(4),qm(xm),qm(xm),xm.skipBits(1));const Jm=qm(xm);if(Cx(xm,Jm),xm.readBits(1)){const mm=qm(xm);for(let Qm=0;Qm<mm;Qm++)qm(xm),xm.skipBits(1)}xm.skipBits(1),xm.skipBits(1);let Am=2,Zm=2,km=2,om=0,Sm=0,Tm={num:1,den:1};if(xm.readBits(1)){const mm=Hx(xm,Qm);Tm=mm.pixelAspectRatio,Am=mm.colourPrimaries,Zm=mm.transferCharacteristics,km=mm.matrixCoefficients,om=mm.fullRangeFlag,Sm=mm.minSpatialSegmentationIdc}return{displayWidth:bm,displayHeight:Vm,pixelAspectRatio:Tm,colourPrimaries:Am,transferCharacteristics:Zm,matrixCoefficients:km,fullRangeFlag:om,maxDecFrameBuffering:tm+1,spsMaxSubLayersMinus1:Qm,spsTemporalIdNestingFlag:am,generalProfileSpace:Xm,generalTierFlag:Om,generalProfileIdc:nm,generalProfileCompatibilityFlags:gm,generalConstraintIndicatorFlags:Ym,generalLevelIdc:cm,chromaFormatIdc:Km,bitDepthLumaMinus8:Dm,bitDepthChromaMinus8:um,minSpatialSegmentationIdc:Sm}}catch(xm){return Gx._error("Error parsing HEVC SPS:",xm),null}})(Qm[0]);if(!Om)return null;let nm=0;if(am.length>0){const mm=am[0],xm=new Zx(Bx(mm));xm.skipBits(16),qm(xm),qm(xm),xm.skipBits(1),xm.skipBits(1),xm.skipBits(3),xm.skipBits(1),xm.skipBits(1),qm(xm),qm(xm),zm(xm),xm.skipBits(1),xm.skipBits(1),xm.readBits(1)&&qm(xm),zm(xm),zm(xm),xm.skipBits(1),xm.skipBits(1),xm.skipBits(1),xm.skipBits(1);const Qm=xm.readBits(1),Xm=xm.readBits(1);nm=Qm||Xm?Qm&&!Xm?2:!Qm&&Xm?3:0:0}const gm=[...xm.length?[{arrayCompleteness:1,nalUnitType:wx.VPS_NUT,nalUnits:xm}]:[],...Qm.length?[{arrayCompleteness:1,nalUnitType:wx.SPS_NUT,nalUnits:Qm}]:[],...am.length?[{arrayCompleteness:1,nalUnitType:wx.PPS_NUT,nalUnits:am}]:[],...Xm.length?[{arrayCompleteness:1,nalUnitType:jx(Xm[0][0]),nalUnits:Xm}]:[]];return{configurationVersion:1,generalProfileSpace:Om.generalProfileSpace,generalTierFlag:Om.generalTierFlag,generalProfileIdc:Om.generalProfileIdc,generalProfileCompatibilityFlags:Om.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:Om.generalConstraintIndicatorFlags,generalLevelIdc:Om.generalLevelIdc,minSpatialSegmentationIdc:Om.minSpatialSegmentationIdc,parallelismType:nm,chromaFormatIdc:Om.chromaFormatIdc,bitDepthLumaMinus8:Om.bitDepthLumaMinus8,bitDepthChromaMinus8:Om.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:Om.spsMaxSubLayersMinus1+1,temporalIdNested:Om.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:gm}}catch(xm){return Gx._error("Error building HEVC Decoder Configuration Record:",xm),null}},zx=(mm,xm)=>{const Qm=mm.readBits(2),am=mm.readBits(1),Xm=mm.readBits(5);let Om=0;for(let Km=0;Km<32;Km++)Om=Om<<1|mm.readBits(1);const nm=new Uint8Array(6);for(let Km=0;Km<6;Km++)nm[Km]=mm.readBits(8);const gm=mm.readBits(8),Ym=[],cm=[];for(let Km=0;Km<xm;Km++)Ym.push(mm.readBits(1)),cm.push(mm.readBits(1));if(xm>0)for(let Km=xm;Km<8;Km++)mm.skipBits(2);for(let Km=0;Km<xm;Km++)Ym[Km]&&mm.skipBits(88),cm[Km]&&mm.skipBits(8);return{general_profile_space:Qm,general_tier_flag:am,general_profile_idc:Xm,general_profile_compatibility_flags:Om,general_constraint_indicator_flags:nm,general_level_idc:gm}},Lx=mm=>{for(let xm=0;xm<4;xm++)for(let Qm=0;Qm<(3===xm?2:6);Qm++){if(mm.readBits(1)){const Qm=Math.min(64,1<<4+(xm<<1));xm>1&&zm(mm);for(let xm=0;xm<Qm;xm++)zm(mm)}else qm(mm)}},Cx=(mm,xm)=>{const Qm=[];for(let am=0;am<xm;am++)Qm[am]=Rx(mm,am,xm,Qm)},Rx=(mm,xm,Qm,am)=>{let Xm=0,Om=0,nm=0;if(0!==xm&&(Om=mm.readBits(1)),Om){if(xm===Qm){nm=xm-(qm(mm)+1)}else nm=xm-1;mm.readBits(1),qm(mm);const Om=am[nm]??0;for(let xm=0;xm<=Om;xm++){mm.readBits(1)||mm.readBits(1)}Xm=am[nm]}else{const xm=qm(mm),Qm=qm(mm);for(let am=0;am<xm;am++)qm(mm),mm.readBits(1);for(let am=0;am<Qm;am++)qm(mm),mm.readBits(1);Xm=xm+Qm}return Xm},Hx=(mm,xm)=>{let Qm=2,am=2,Xm=2,Om=0,nm=0,gm={num:1,den:1};if(mm.readBits(1)){const xm=mm.readBits(8);if(255===xm)gm={num:mm.readBits(16),den:mm.readBits(16)};else{const mm=Mx[xm];mm&&(gm=mm)}}return mm.readBits(1)&&mm.readBits(1),mm.readBits(1)&&(mm.readBits(3),Om=mm.readBits(1),mm.readBits(1)&&(Qm=mm.readBits(8),am=mm.readBits(8),Xm=mm.readBits(8))),mm.readBits(1)&&(qm(mm),qm(mm)),mm.readBits(1),mm.readBits(1),mm.readBits(1),mm.readBits(1)&&(qm(mm),qm(mm),qm(mm),qm(mm)),mm.readBits(1)&&(mm.readBits(32),mm.readBits(32),mm.readBits(1)&&qm(mm),mm.readBits(1)&&mQ(mm,!0,xm)),mm.readBits(1)&&(mm.readBits(1),mm.readBits(1),mm.readBits(1),nm=qm(mm),qm(mm),qm(mm),qm(mm),qm(mm)),{pixelAspectRatio:gm,colourPrimaries:Qm,transferCharacteristics:am,matrixCoefficients:Xm,fullRangeFlag:Om,minSpatialSegmentationIdc:nm}},mQ=(mm,xm,Qm)=>{let am=!1,Xm=!1,Om=!1;xm&&(am=1===mm.readBits(1),Xm=1===mm.readBits(1),(am||Xm)&&(Om=1===mm.readBits(1),Om&&(mm.readBits(8),mm.readBits(5),mm.readBits(1),mm.readBits(5)),mm.readBits(4),mm.readBits(4),Om&&mm.readBits(4),mm.readBits(5),mm.readBits(5),mm.readBits(5)));for(let nm=0;nm<=Qm;nm++){let xm=!0;1===mm.readBits(1)||(xm=1===mm.readBits(1));let Qm=!1;xm?qm(mm):Qm=1===mm.readBits(1);let nm=1;if(!Qm){nm=qm(mm)+1}am&&xQ(mm,nm,Om),Xm&&xQ(mm,nm,Om)}},xQ=(mm,xm,Qm)=>{for(let am=0;am<xm;am++)qm(mm),qm(mm),Qm&&(qm(mm),qm(mm)),mm.readBits(1)};var QQ;!function(mm){mm[mm.audAllowed=0]="audAllowed",mm[mm.beforeFirstVcl=1]="beforeFirstVcl",mm[mm.afterFirstVcl=2]="afterFirstVcl",mm[mm.eoBitstreamAllowed=3]="eoBitstreamAllowed",mm[mm.noMoreDataAllowed=4]="noMoreDataAllowed"}(QQ||(QQ={}));const aQ=mm=>{const xm=Cm(mm),Qm=xm.getUint8(9),am=xm.getUint16(10,!0),Xm=xm.getUint32(12,!0),Om=xm.getInt16(16,!0),nm=xm.getUint8(18);let gm=null;return nm&&(gm=mm.subarray(19,21+Qm)),{outputChannelCount:Qm,preSkip:am,inputSampleRate:Xm,outputGain:Om,channelMappingFamily:nm,channelMappingTable:gm}};var XQ;!function(mm){mm[mm.STREAMINFO=0]="STREAMINFO",mm[mm.VORBIS_COMMENT=4]="VORBIS_COMMENT",mm[mm.PICTURE=6]="PICTURE"}(XQ||(XQ={}));new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const OQ=[1,2,3,6],nQ=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],gQ=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],YQ=[16,16,20,20,0,24,24,0],vQ=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],cQ=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],KQ=[32e3,44100,48e3,0],yQ=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],eQ=[512,1024,2048,4096],FQ=mm=>{const xm=bQ(mm),Qm=Cm(mm);let am=xm?4*Math.ceil(xm.frameSize/4):0,Xm=null;for(;am+4<=mm.length&&1683496997===Qm.getUint32(am);){const xm=VQ(mm.subarray(am));if(!xm)break;Xm??=xm,am+=xm.frameSize}if(xm)return{frameSize:Xm?am:xm.frameSize,sampleRate:xm.sampleRate,numberOfChannels:xm.numberOfChannels,sampleCount:xm.sampleCount,channelLayout:xm.channelLayout,pcmResolution:xm.pcmResolution,bitRate:xm.bitRate,core:xm,hasExtensions:null!==Xm};if(!Xm?.asset)return null;const{asset:Om}=Xm;return{frameSize:am,sampleRate:Om.sampleRate,numberOfChannels:Om.numberOfChannels,sampleCount:Om.sampleCount,channelLayout:Om.channelLayout,pcmResolution:Om.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},bQ=mm=>{if(mm.length<18)return null;if(127!==mm[0]||254!==mm[1]||128!==mm[2]||1!==mm[3])return null;const xm=new Zx(mm);if(xm.skipBits(32),xm.skipBits(1),31!==xm.readBits(5))return null;const Qm=xm.readBits(1),am=xm.readBits(7)+1;if(am%8!==0)return null;const Xm=xm.readBits(14)+1;if(Xm<96)return null;const Om=xm.readBits(6);if(Om>=vQ.length)return null;const nm=nQ[xm.readBits(4)];if(0===nm)return null;const gm=gQ[xm.readBits(5)];if(0!==xm.readBits(1))return null;xm.skipBits(4),xm.skipBits(5);const Ym=xm.readBits(2);if(3===Ym)return null;xm.skipBits(1),Qm&&xm.skipBits(16),xm.skipBits(7);const cm=YQ[xm.readBits(3)];if(0===cm)return null;const Km=0!==Ym;return{frameSize:Xm,sampleRate:nm,numberOfChannels:vQ[Om]+(Km?1:0),sampleCount:32*am,channelLayout:cQ[Om]|(Km?8:0),amode:Om,lfePresent:Km,bitRate:gm,pcmResolution:cm}},VQ=mm=>{if(mm.length<10)return null;if(100!==mm[0]||88!==mm[1]||32!==mm[2]||37!==mm[3])return null;const xm=new Zx(mm);xm.skipBits(32),xm.skipBits(8);const Qm=xm.readBits(2),am=xm.readBits(1),Xm=8+4*am,Om=16+4*am;xm.skipBits(Xm);const nm=xm.readBits(Om)+1,gm={frameSize:nm,asset:null};if(!xm.readBits(1))return gm;const Ym=KQ[xm.readBits(2)],cm=512*(xm.readBits(3)+1);xm.readBits(1)&&xm.skipBits(36);const Km=xm.readBits(3)+1,ym=xm.readBits(3)+1,em=[];for(let um=0;um<Km;um++)em.push(xm.readBits(Qm+1));for(const um of em)xm.skipBits(8*cx(um));if(xm.readBits(1)){xm.skipBits(2);const mm=xm.readBits(2)+1<<2,Qm=xm.readBits(2)+1;xm.skipBits(Qm*mm)}for(let um=0;um<ym;um++)xm.skipBits(Om);xm.skipBits(9),xm.skipBits(3),xm.readBits(1)&&xm.skipBits(4),xm.readBits(1)&&xm.skipBits(24),xm.readBits(1)&&xm.skipBits(8*(xm.readBits(10)+1));const Fm=xm.readBits(5)+1,bm=yQ[xm.readBits(4)],Vm=xm.readBits(8)+1;let Dm=0;if(xm.readBits(1)&&(Vm>2&&xm.skipBits(1),Vm>6&&xm.skipBits(1),xm.readBits(1))){const mm=xm.readBits(2)+1<<2;Dm=xm.readBits(mm)}return 0===Ym||xm.getBitsLeft()<0?gm:{frameSize:nm,asset:{sampleRate:bm,numberOfChannels:Vm,sampleCount:Math.round(cm*bm/Ym),channelLayout:Dm,pcmResolution:Fm}}},DQ=mm=>{const xm=new Uint8Array(20),Qm=Cm(xm);Qm.setUint32(0,mm.sampleRate),Qm.setUint32(4,mm.bitRate),Qm.setUint32(8,mm.bitRate),xm[12]=mm.pcmResolution;const am=mm.core&&!mm.hasExtensions?1:0,Xm=new Zx(xm);return Xm.seekToByte(13),Xm.writeBits(2,Math.max(eQ.indexOf(mm.sampleCount),0)),Xm.writeBits(5,am),Xm.writeBits(1,mm.core?.lfePresent?1:0),Xm.writeBits(6,mm.core?.amode??0),Xm.writeBits(14,mm.core?mm.core.frameSize-1:0),Xm.writeBits(1,0),Xm.writeBits(3,0),Xm.writeBits(16,mm.channelLayout),Xm.writeBits(1,0),Xm.writeBits(1,0),Xm.writeBits(1,0),Xm.writeBits(5,0),xm},uQ=["avc","hevc","vp9","av1","vp8","prores"],PQ=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],tQ=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],JQ=[...tQ,...PQ],AQ=["webvtt"],ZQ=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],kQ=["ap4x","ap4h","apch","apcn","apcs","apco"],oQ=["dtsc","dtsh","dtsl","dtse"],SQ=mm=>{const xm=mm.split("."),Qm=Number(xm[1]),am=xm[2],Xm=(Qm<<5)+Number(am.slice(0,-1)),Om="H"===am.slice(-1)?1:0,nm=Number(xm[3]);return[129,Xm,(Om<<7)+((8===nm?0:1)<<6)+((12===nm?1:0)<<5)+((xm[4]?Number(xm[4]):0)<<4)+((xm[5]?Number(xm[5][0]):1)<<3)+((xm[5]?Number(xm[5][1]):1)<<2)+(xm[5]?Number(xm[5][2]):0),0]},TQ=/^pcm-([usf])(\\d+)(be)?$/,rQ=mm=>{if(Em(PQ.includes(mm)),"ulaw"===mm)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===mm)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const xm=TQ.exec(mm);let Qm;Em(xm),Qm="u"===xm[1]?"unsigned":"s"===xm[1]?"signed":"float";return{dataType:Qm,sampleSize:Number(xm[2])/8,littleEndian:"be"!==xm[3],silentValue:"pcm-u8"===mm?128:0}},dQ=mm=>mm.startsWith("avc1")||mm.startsWith("avc3")?"avc":mm.startsWith("hev1")||mm.startsWith("hvc1")?"hevc":"vp8"===mm?"vp8":mm.startsWith("vp09")?"vp9":mm.startsWith("av01")?"av1":kQ.includes(mm)?"prores":"mp3"===mm||"mp4a.69"===mm||"mp4a.6B"===mm||"mp4a.6b"===mm||"mp4a.40.34"===mm?"mp3":mm.startsWith("mp4a.40.")||"mp4a.67"===mm?"aac":"opus"===mm||"Opus"===mm?"opus":"vorbis"===mm?"vorbis":"flac"===mm?"flac":"ac-3"===mm||"ac3"===mm?"ac3":"ec-3"===mm||"eac3"===mm?"eac3":oQ.includes(mm)?"dts":"ulaw"===mm?"ulaw":"alaw"===mm?"alaw":TQ.test(mm)?mm:"webvtt"===mm?"webvtt":null,sQ=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...kQ],GQ=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,fQ=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,hQ=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,UQ=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,NQ=(mm,xm)=>{if(!mm)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof mm)throw new TypeError("Video chunk metadata must be an object.");if(!mm.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof mm.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof mm.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!sQ.some((xm=>mm.decoderConfig.codec.startsWith(xm))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(mm.decoderConfig.codedWidth)||mm.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(mm.decoderConfig.codedHeight)||mm.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==mm.decoderConfig.displayAspectWidth&&(!Number.isInteger(mm.decoderConfig.displayAspectWidth)||mm.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==mm.decoderConfig.displayAspectHeight&&(!Number.isInteger(mm.decoderConfig.displayAspectHeight)||mm.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==mm.decoderConfig.displayAspectWidth!==(void 0!==mm.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==mm.decoderConfig.description&&!Xx(mm.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==mm.decoderConfig.colorSpace){const{colorSpace:xm}=mm.decoderConfig;if("object"!==typeof xm)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const Qm=Object.keys(mx);if(null!=xm.primaries&&!Qm.includes(xm.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Qm.join(", ")}.`);const am=Object.keys(xx);if(null!=xm.transfer&&!am.includes(xm.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${am.join(", ")}.`);const Xm=Object.keys(Qx);if(null!=xm.matrix&&!Xm.includes(xm.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${Xm.join(", ")}.`);if(null!=xm.fullRange&&"boolean"!==typeof xm.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(mm.decoderConfig.codec.startsWith("avc1")||mm.decoderConfig.codec.startsWith("avc3")){if(!GQ.test(mm.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(mm.decoderConfig.codec.startsWith("hev1")||mm.decoderConfig.codec.startsWith("hvc1")){if(!fQ.test(mm.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(mm.decoderConfig.codec.startsWith("vp8")){if("vp8"!==mm.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(mm.decoderConfig.codec.startsWith("vp09")){if(!hQ.test(mm.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(mm.decoderConfig.codec.startsWith("av01")){if(!UQ.test(mm.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(kQ.some((xm=>mm.decoderConfig.codec.startsWith(xm)))&&!kQ.some((xm=>mm.decoderConfig.codec===xm)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${kQ.join(", ")}.`);if(null!==xm&&dQ(mm.decoderConfig.codec)!==xm)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${mm.decoderConfig.codec}\' does not fit to the track codec \'${xm}\'.`)},wQ=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],IQ=(mm,xm)=>{if(!mm)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof mm)throw new TypeError("Audio chunk metadata must be an object.");if(!mm.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof mm.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof mm.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!wQ.some((xm=>mm.decoderConfig.codec.startsWith(xm))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(mm.decoderConfig.sampleRate)||mm.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(mm.decoderConfig.numberOfChannels)||mm.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==mm.decoderConfig.description&&!Xx(mm.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(mm.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==mm.decoderConfig.codec&&"mp4a.6B"!==mm.decoderConfig.codec&&"mp4a.6b"!==mm.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(mm.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(mm.decoderConfig.codec.startsWith("mp3")||mm.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==mm.decoderConfig.codec&&"mp4a.69"!==mm.decoderConfig.codec&&"mp4a.6B"!==mm.decoderConfig.codec&&"mp4a.6b"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(mm.decoderConfig.codec.startsWith("opus")){if("opus"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(mm.decoderConfig.description&&mm.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(mm.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!mm.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(mm.decoderConfig.codec.startsWith("flac")){if("flac"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const xm=42;if(!mm.decoderConfig.description||mm.decoderConfig.description.byteLength<xm)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(mm.decoderConfig.codec.startsWith("ac-3")||mm.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(mm.decoderConfig.codec.startsWith("ec-3")||mm.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==mm.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(mm.decoderConfig.codec.startsWith("dts")){if(!oQ.includes(mm.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${oQ.join(", ")}.`)}else if((mm.decoderConfig.codec.startsWith("pcm")||mm.decoderConfig.codec.startsWith("ulaw")||mm.decoderConfig.codec.startsWith("alaw"))&&!PQ.includes(mm.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${PQ.join(", ")}).`);if(null!==xm&&dQ(mm.decoderConfig.codec)!==xm)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${mm.decoderConfig.codec}\' does not fit to the track codec \'${xm}\'.`)},EQ=mm=>{if(!mm)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof mm)throw new TypeError("Subtitle metadata must be an object.");if(!mm.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof mm.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof mm.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var BQ;!function(mm){mm[mm.FrameCount=1]="FrameCount",mm[mm.FileSize=2]="FileSize",mm[mm.Toc=4]="Toc"}(BQ||(BQ={}));class pQ{constructor(mm,xm,Qm,am,Xm){this.bytes=mm,this.view=xm,this.offset=Qm,this.start=am,this.end=Xm,this.bufferPos=am-Qm}static tempFromBytes(mm){return new pQ(mm,Cm(mm),0,0,mm.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(mm){this.bufferPos=mm-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(mm){this.bufferPos+=mm}slice(mm){let xm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-mm;if(mm<this.start||mm+xm>this.end)throw new RangeError("Slicing outside of original slice.");return new pQ(this.bytes,this.view,this.offset,mm,mm+xm)}}const lQ=(mm,xm)=>{if(mm.filePos<mm.start||mm.filePos+xm>mm.end)throw new RangeError(`Tried reading [${mm.filePos}, ${mm.filePos+xm}), but slice is [${mm.start}, ${mm.end}). This is likely an internal error, please report it alongside the file that caused it.`)},MQ=(mm,xm)=>{lQ(mm,xm);const Qm=mm.bytes.subarray(mm.bufferPos,mm.bufferPos+xm);return mm.bufferPos+=xm,Qm};var iQ,WQ;!function(mm){mm[mm.Unsynchronisation=128]="Unsynchronisation",mm[mm.ExtendedHeader=64]="ExtendedHeader",mm[mm.ExperimentalIndicator=32]="ExperimentalIndicator",mm[mm.Footer=16]="Footer"}(iQ||(iQ={})),function(mm){mm[mm.ISO_8859_1=0]="ISO_8859_1",mm[mm.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",mm[mm.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",mm[mm.UTF_8=3]="UTF_8"}(WQ||(WQ={}));class jQ{constructor(mm){this.mutex=new Ox,this.trackTimestampInfo=new WeakMap,this.output=mm}onTrackClose(mm){}validateTimestamp(mm,xm,Qm){let am=this.trackTimestampInfo.get(mm);if(am){if(Qm&&(am.maxTimestampBeforeLastKeyPacket=am.maxTimestamp),null!==am.maxTimestampBeforeLastKeyPacket&&xm<am.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${xm}s, but largest timestamp is ${am.maxTimestampBeforeLastKeyPacket}s.`);am.maxTimestamp=Math.max(am.maxTimestamp,xm)}else{if(!Qm)throw new Error("First packet must be a key packet.");am={maxTimestamp:xm,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(mm,am)}}}const qQ=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const zQ=mm=>{const xm=Math.floor(mm/36e5),Qm=Math.floor(mm%36e5/6e4),am=Math.floor(mm%6e4/1e3),Xm=mm%1e3;return xm.toString().padStart(2,"0")+":"+Qm.toString().padStart(2,"0")+":"+am.toString().padStart(2,"0")+"."+Xm.toString().padStart(3,"0")};class LQ{constructor(mm){this.writer=mm,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(mm){this.helperView.setUint32(0,mm,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(mm){this.helperView.setUint32(0,Math.floor(mm/2**32),!1),this.helperView.setUint32(4,mm,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(mm){for(let xm=0;xm<mm.length;xm++)this.helperView.setUint8(xm%8,mm.charCodeAt(xm)),xm%8===7&&this.writer.write(this.helper);mm.length%8!==0&&this.writer.write(this.helper.subarray(0,mm.length%8))}writeBox(mm){if(this.offsets.set(mm,this.writer.getPos()),mm.contents&&!mm.children)this.writeBoxHeader(mm,mm.size??mm.contents.byteLength+8),this.writer.write(mm.contents);else{const xm=this.writer.getPos();if(this.writeBoxHeader(mm,0),mm.contents&&this.writer.write(mm.contents),mm.children)for(const Xm of mm.children)Xm&&this.writeBox(Xm);const Qm=this.writer.getPos(),am=mm.size??Qm-xm;this.writer.seek(xm),this.writeBoxHeader(mm,am),this.writer.seek(Qm)}}writeBoxHeader(mm,xm){this.writeU32(mm.largeSize?1:xm),this.writeAscii(mm.type),mm.largeSize&&this.writeU64(xm)}measureBoxHeader(mm){return 8+(mm.largeSize?8:0)}patchBox(mm){const xm=this.offsets.get(mm);Em(void 0!==xm);const Qm=this.writer.getPos();this.writer.seek(xm),this.writeBox(mm),this.writer.seek(Qm)}measureBox(mm){if(mm.contents&&!mm.children){return this.measureBoxHeader(mm)+mm.contents.byteLength}{let xm=this.measureBoxHeader(mm);if(mm.contents&&(xm+=mm.contents.byteLength),mm.children)for(const Qm of mm.children)Qm&&(xm+=this.measureBox(Qm));return xm}}}const CQ=new Uint8Array(8),RQ=new DataView(CQ.buffer),HQ=mm=>[(mm%256+256)%256],ma=mm=>(RQ.setUint16(0,mm,!1),[CQ[0],CQ[1]]),xa=mm=>(RQ.setInt16(0,mm,!1),[CQ[0],CQ[1]]),Qa=mm=>(RQ.setUint32(0,mm,!1),[CQ[1],CQ[2],CQ[3]]),aa=mm=>(RQ.setUint32(0,mm,!1),[CQ[0],CQ[1],CQ[2],CQ[3]]),Xa=mm=>(RQ.setInt32(0,mm,!1),[CQ[0],CQ[1],CQ[2],CQ[3]]),Oa=mm=>(RQ.setUint32(0,Math.floor(mm/2**32),!1),RQ.setUint32(4,mm,!1),[CQ[0],CQ[1],CQ[2],CQ[3],CQ[4],CQ[5],CQ[6],CQ[7]]),na=mm=>(RQ.setInt32(0,Math.floor(mm/2**32),!1),RQ.setUint32(4,mm,!1),[CQ[0],CQ[1],CQ[2],CQ[3],CQ[4],CQ[5],CQ[6],CQ[7]]),ga=mm=>(RQ.setInt16(0,256*mm,!1),[CQ[0],CQ[1]]),Ya=mm=>(RQ.setInt32(0,65536*mm,!1),[CQ[0],CQ[1],CQ[2],CQ[3]]),va=mm=>(RQ.setInt32(0,2**30*mm,!1),[CQ[0],CQ[1],CQ[2],CQ[3]]),ca=(mm,xm)=>{const Qm=[];let am=mm;do{let mm=127&am;am>>=7,Qm.length>0&&(mm|=128),Qm.push(mm),void 0!==xm&&xm--}while(am>0||xm);return Qm.reverse()},Ka=function(mm){let xm=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const Qm=Array(mm.length).fill(null).map(((xm,Qm)=>mm.charCodeAt(Qm)));return xm&&Qm.push(0),Qm},ya=mm=>[Ya(mm[0]),Ya(mm[1]),va(mm[2]),Ya(mm[3]),Ya(mm[4]),va(mm[5]),Ya(mm[6]),Ya(mm[7]),va(mm[8])],ea=(mm,xm,Qm)=>({type:mm,contents:xm&&new Uint8Array(xm.flat(10)),children:Qm}),Fa=(mm,xm,Qm,am,Xm)=>ea(mm,[HQ(xm),Qa(Qm),am??[]],Xm),ba=()=>ea("styp",[Ka("iso5"),aa(0),Ka("iso5"),Ka("iso6"),Ka("mp41"),Ka("cmfc"),Ka("dash")]),Va=(mm,xm)=>{const Qm=Math.max(0,mm.minWrittenTimestamp);let am=Math.max(0,mm.maxWrittenEndTimestamp-Qm);return Number.isFinite(am)||(am=0),Fa("sidx",1,0,[aa(1),aa(jX),Oa(zX(Qm,jX)),Oa(0),ma(0),ma(1),aa(2147483647&xm),aa(zX(am,jX)),aa(0)])},Da=mm=>({type:"mdat",largeSize:mm}),ua=mm=>ea("moov",void 0,[Pa(mm.creationTime,mm.trackDatas),...mm.trackDatas.map((xm=>ta(xm,mm.creationTime))),mm.isFragmented?gX(mm.trackDatas):null,JX(mm)]),Pa=(mm,xm)=>{const Qm=Math.max(0,...xm.map((mm=>Math.max(0,zX(LX(mm),jX)+zX(mm.startTimestampOffset??0,jX))))),am=Math.max(0,...xm.map((mm=>mm.track.id)))+1,Xm=!jm(mm)||!jm(Qm),Om=Xm?Oa:aa;return Fa("mvhd",+Xm,0,[Om(mm),Om(mm),aa(jX),Om(Qm),Ya(1),ga(1),Array(10).fill(0),ya(pm),Array(24).fill(0),aa(am)])},ta=(mm,xm)=>{const Qm=qX(mm),am=null!==mm.startTimestampOffset&&0!==mm.startTimestampOffset;return ea("trak",void 0,[Ja(mm,xm),am?Aa(mm):null,Za(mm,xm),void 0!==Qm.name?ea("udta",void 0,[ea("name",[...Hm.encode(Qm.name)])]):null])},Ja=(mm,xm)=>{const Qm=Math.max(0,zX(LX(mm),jX)+zX(mm.startTimestampOffset??0,jX)),am=!jm(xm)||!jm(Qm),Xm=am?Oa:aa;let Om;if("video"===mm.type&&mm.track.metadata.transformationMatrix)Om=mm.track.metadata.transformationMatrix;else if("video"===mm.type){const{rotation:xm,flip:Qm}=mm.track.metadata;Om=((mm,xm,Qm)=>{const[am,Xm,,Om,nm]=mm,gm=Math.abs(am)*xm+Math.abs(Om)*Qm,Ym=Math.abs(Xm)*xm+Math.abs(nm)*Qm;return im(im(Mm(-xm/2,-Qm/2),mm),Mm(gm/2,Ym/2))})(im(lm(xm??0),[Qm?-1:1,0,0,0,1,0,0,0,1]),mm.info.width,mm.info.height)}else Om=pm;let nm=2;!1!==mm.track.metadata.disposition?.default&&(nm|=1);const gm="video"===mm.type?0:"audio"===mm.type?1:"subtitle"===mm.type?2:gx(mm);return Fa("tkhd",+am,nm,[Xm(xm),Xm(xm),aa(mm.track.id),aa(0),Xm(Qm),Array(8).fill(0),ma(0),ma(gm),ga("audio"===mm.type?1:0),ma(0),ya(Om),Ya("video"===mm.type?mm.info.width:0),Ya("video"===mm.type?mm.info.height:0)])},Aa=mm=>{const xm=mm.startTimestampOffset;if(Em(null!==xm),xm>0){const Qm=zX(xm,jX),am=zX(LX(mm),jX),Xm=!jm(Qm)||!jm(am),Om=Xm?Oa:aa,nm=Xm?na:Xa;return ea("edts",void 0,[Fa("elst",Xm?1:0,0,[aa(2),Om(Qm),nm(-1),Ya(1),Om(am),nm(0),Ya(1)])])}{const am=zX(-xm,mm.timescale),Xm=Math.max(0,zX(LX(mm),jX)+zX(xm,jX)),Om=!((Qm=am)>=-(2**31)&&Qm<2**31)||!jm(Xm),nm=Om?Oa:aa,gm=Om?na:Xa;return ea("edts",void 0,[Fa("elst",Om?1:0,0,[aa(1),nm(Xm),gm(am),Ya(1)])])}var Qm},Za=(mm,xm)=>ea("mdia",void 0,[ka(mm,xm),Ta(!0,oa[mm.type],Sa[mm.type]),ra(mm)]),ka=(mm,xm)=>{const Qm=zX(LX(mm),mm.timescale),am=!jm(xm)||!jm(Qm),Xm=am?Oa:aa;return Fa("mdhd",+am,0,[Xm(xm),Xm(xm),aa(mm.timescale),Xm(Qm),ma(NX(mm.track.metadata.languageCode??vx)),ma(0)])},oa={video:"vide",audio:"soun",subtitle:"text"},Sa={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},Ta=function(mm,xm,Qm){let am=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return Fa("hdlr",0,0,[mm?Ka("mhlr"):aa(0),Ka(xm),Ka(am),aa(0),aa(0),Ka(Qm,!0)])},ra=mm=>ea("minf",void 0,[da[mm.type](),sa(),ha(mm)]),da={video:()=>Fa("vmhd",0,1,[ma(0),ma(0),ma(0),ma(0)]),audio:()=>Fa("smhd",0,0,[ma(0),ma(0)]),subtitle:()=>Fa("nmhd",0,0)},sa=()=>ea("dinf",void 0,[Ga()]),Ga=()=>Fa("dref",0,0,[aa(1)],[fa()]),fa=()=>Fa("url ",0,1),ha=mm=>{const xm=mm.compositionTimeOffsetTable.length>1||mm.compositionTimeOffsetTable.some((mm=>0!==mm.sampleCompositionTimeOffset));return ea("stbl",void 0,[Ua(mm),mX(mm),xm?OX(mm):null,xm?nX(mm):null,QX(mm),aX(mm),XX(mm),xX(mm)])},Ua=mm=>{let xm;if("video"===mm.type)xm=Na(dX(mm.track.source._codec,mm.info.decoderConfig.codec),mm);else if("audio"===mm.type){const Qm=GX(mm.track.source._codec,mm.info.decoderConfig.codec,mm.muxer.isQuickTime);Em(Qm),xm=pa(Qm,mm)}else"subtitle"===mm.type&&(xm=Ha(hX[mm.track.source._codec],mm));return Em(xm),Fa("stsd",0,0,[aa(1)],[xm])},Na=(mm,xm)=>ea(mm,[Array(6).fill(0),ma(1),ma(0),ma(0),Array(12).fill(0),ma(xm.info.width),ma(xm.info.height),aa(4718592),aa(4718592),aa(0),ma(1),HQ(18),Ka(Ux),Array(13).fill(0),ma(xm.info.hasAlphaChannel?32:24),xa(65535)],[sX[xm.track.source._codec]?.(xm)??null,Ia(xm),ax(xm.info.decoderConfig.colorSpace)?null:Ea(xm),wa(xm)]),wa=mm=>0===mm.avgBitrate&&0===mm.maxBitrate?null:ea("btrt",[aa(0),aa(mm.maxBitrate),aa(mm.avgBitrate)]),Ia=mm=>mm.info.pixelAspectRatio.num===mm.info.pixelAspectRatio.den?null:ea("pasp",[aa(mm.info.pixelAspectRatio.num),aa(mm.info.pixelAspectRatio.den)]),Ea=mm=>{const xm=mm.info.decoderConfig.colorSpace;return ea("colr",[Ka(mm.muxer.isQuickTime?"nclc":"nclx"),ma(null!=xm?.primaries?mx[xm.primaries]:2),ma(null!=xm?.transfer?xx[xm.transfer]:2),ma(null!=xm?.matrix?Qx[xm.matrix]:2),mm.muxer.isQuickTime?[]:HQ((xm?.fullRange?1:0)<<7)])},Ba=mm=>{if(!mm.info.decoderConfig)return null;const xm=mm.info.decoderConfig,Qm=xm.codec.split("."),am=Number(Qm[1]),Xm=Number(Qm[2]),Om=(Number(Qm[3])<<4)+((Qm[4]?Number(Qm[4]):1)<<1)+(Qm[8]?Number(Qm[8]):Number(xm.colorSpace?.fullRange??0)),nm=Qm[5]?Number(Qm[5]):xm.colorSpace?.primaries?mx[xm.colorSpace.primaries]:1,gm=Qm[6]?Number(Qm[6]):xm.colorSpace?.transfer?xx[xm.colorSpace.transfer]:1,Ym=Qm[7]?Number(Qm[7]):xm.colorSpace?.matrix?Qx[xm.colorSpace.matrix]:1;return Fa("vpcC",1,0,[HQ(am),HQ(Xm),HQ(Om),HQ(nm),HQ(gm),HQ(Ym),ma(0)])},pa=(mm,xm)=>{let Qm,am=0,Xm=16;const Om=PQ.includes(xm.track.source._codec);if(Om){const mm=xm.track.source._codec,{sampleSize:Qm}=rQ(mm);Xm=8*Qm,Xm>16&&(am=1)}if(xm.muxer.isQuickTime&&(am=1),0===am)Qm=[Array(6).fill(0),ma(1),ma(am),ma(0),aa(0),ma(xm.info.numberOfChannels),ma(Xm),ma(0),ma(0),ma(xm.info.sampleRate<65536?xm.info.sampleRate:0),ma(0)];else{const mm=Om?0:-2;Qm=[Array(6).fill(0),ma(1),ma(am),ma(0),aa(0),ma(xm.info.numberOfChannels),ma(Math.min(Xm,16)),xa(mm),ma(0),ma(xm.info.sampleRate<65536?xm.info.sampleRate:0),ma(0),Om?[aa(1),aa(Xm/8),aa(xm.info.numberOfChannels*Xm/8)]:[aa(0),aa(0),aa(0)],aa(2)]}return ea(mm,Qm,[fX(xm.track.source._codec,xm.muxer.isQuickTime)?.(xm)??null,wa(xm)])},la=mm=>{let xm;switch(mm.track.source._codec){case"aac":xm=64;break;case"mp3":xm=107;break;case"vorbis":xm=221;break;default:throw new Error(`Unhandled audio codec: ${mm.track.source._codec}`)}let Qm=[...HQ(xm),...HQ(21),...Qa(0),...aa(mm.maxBitrate),...aa(mm.avgBitrate)];if(mm.info.decoderConfig.description){const xm=Lm(mm.info.decoderConfig.description);Qm=[...Qm,...HQ(5),...ca(xm.byteLength),...xm]}return Qm=[...ma(1),...HQ(0),...HQ(4),...ca(Qm.length),...Qm,...HQ(6),...HQ(1),...HQ(2)],Qm=[...HQ(3),...ca(Qm.length),...Qm],Fa("esds",0,0,Qm)},Ma=mm=>ea("wave",void 0,[ia(mm),Wa(mm),ea("\\0\\0\\0\\0")]),ia=mm=>ea("frma",[Ka(GX(mm.track.source._codec,mm.info.decoderConfig.codec,mm.muxer.isQuickTime))]),Wa=mm=>{const{littleEndian:xm}=rQ(mm.track.source._codec);return ea("enda",[ma(+xm)])},ja=mm=>{let xm=mm.info.numberOfChannels,Qm=3840,am=mm.info.sampleRate,Xm=0,Om=0,nm=new Uint8Array(0);const gm=mm.info.decoderConfig?.description;if(gm){Em(gm.byteLength>=18);const mm=Lm(gm),Ym=aQ(mm);xm=Ym.outputChannelCount,Qm=Ym.preSkip,am=Ym.inputSampleRate,Xm=Ym.outputGain,Om=Ym.channelMappingFamily,Ym.channelMappingTable&&(nm=Ym.channelMappingTable)}return ea("dOps",[HQ(0),HQ(xm),ma(Qm),aa(am),xa(Xm),HQ(Om),...nm])},qa=mm=>{const xm=mm.info.decoderConfig?.description;Em(xm);const Qm=Lm(xm);return Fa("dfLa",0,0,[...Qm.subarray(4)])},za=mm=>{const{littleEndian:xm,sampleSize:Qm}=rQ(mm.track.source._codec);return Fa("pcmC",0,0,[HQ(+xm),HQ(8*Qm)])},La=mm=>{Em(mm.info.primingPacket);const xm=(mm=>{if(mm.length<7)return null;if(11!==mm[0]||119!==mm[1])return null;const xm=new Zx(mm);xm.skipBits(16),xm.skipBits(16);const Qm=xm.readBits(2);if(3===Qm)return null;const am=xm.readBits(6),Xm=xm.readBits(5);if(Xm>8)return null;const Om=xm.readBits(3),nm=xm.readBits(3);return 0!==(1&nm)&&1!==nm&&xm.skipBits(2),0!==(4&nm)&&xm.skipBits(2),2===nm&&xm.skipBits(2),{fscod:Qm,bsid:Xm,bsmod:Om,acmod:nm,lfeon:xm.readBits(1),bitRateCode:Math.floor(am/2)}})(mm.info.primingPacket.data);if(!xm)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const Qm=new Uint8Array(3),am=new Zx(Qm);return am.writeBits(2,xm.fscod),am.writeBits(5,xm.bsid),am.writeBits(3,xm.bsmod),am.writeBits(3,xm.acmod),am.writeBits(1,xm.lfeon),am.writeBits(5,xm.bitRateCode),am.writeBits(5,0),ea("dac3",[...Qm])},Ca=mm=>{Em(mm.info.primingPacket);const xm=(mm=>{if(mm.length<6)return null;if(11!==mm[0]||119!==mm[1])return null;const xm=new Zx(mm);xm.skipBits(16);const Qm=xm.readBits(2);if(xm.skipBits(3),0!==Qm&&2!==Qm)return null;const am=xm.readBits(11),Xm=xm.readBits(2);let Om,nm=0;3===Xm?(nm=xm.readBits(2),Om=3):Om=xm.readBits(2);const gm=xm.readBits(3),Ym=xm.readBits(1),cm=xm.readBits(5);if(cm<11||cm>16)return null;const Km=OQ[Om];let ym;return ym=Xm<3?fx[Xm]/1e3:hx[nm]/1e3,{dataRate:Math.round((am+1)*ym/(16*Km)),substreams:[{fscod:Xm,fscod2:nm,bsid:cm,bsmod:0,acmod:gm,lfeon:Ym,numDepSub:0,chanLoc:0}]}})(mm.info.primingPacket.data);if(!xm)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let Qm=16;for(const nm of xm.substreams)Qm+=23,nm.numDepSub>0?Qm+=9:Qm+=1;const am=Math.ceil(Qm/8),Xm=new Uint8Array(am),Om=new Zx(Xm);Om.writeBits(13,xm.dataRate),Om.writeBits(3,xm.substreams.length-1);for(const nm of xm.substreams)Om.writeBits(2,nm.fscod),Om.writeBits(5,nm.bsid),Om.writeBits(1,0),Om.writeBits(1,0),Om.writeBits(3,nm.bsmod),Om.writeBits(3,nm.acmod),Om.writeBits(1,nm.lfeon),Om.writeBits(3,0),Om.writeBits(4,nm.numDepSub),nm.numDepSub>0?Om.writeBits(9,nm.chanLoc):Om.writeBits(1,0);return ea("dec3",[...Xm])},Ra=mm=>{Em(mm.info.primingPacket);const xm=FQ(mm.info.primingPacket.data);if(!xm)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return ea("ddts",[...DQ(xm)])},Ha=(mm,xm)=>ea(mm,[Array(6).fill(0),ma(1)],[UX[xm.track.source._codec](xm),wa(xm)]),mX=mm=>Fa("stts",0,0,[aa(mm.timeToSampleTable.length),mm.timeToSampleTable.map((mm=>[aa(mm.sampleCount),aa(mm.sampleDelta)]))]),xX=mm=>{if(mm.samples.every((mm=>"key"===mm.type)))return null;const xm=[...mm.samples.entries()].filter((mm=>{let[,xm]=mm;return"key"===xm.type}));return Fa("stss",0,0,[aa(xm.length),xm.map((mm=>{let[xm]=mm;return aa(xm+1)}))])},QX=mm=>Fa("stsc",0,0,[aa(mm.compactlyCodedChunkTable.length),mm.compactlyCodedChunkTable.map((mm=>[aa(mm.firstChunk),aa(mm.samplesPerChunk),aa(1)]))]),aX=mm=>{if("audio"===mm.type&&mm.info.requiresPcmTransformation){const{sampleSize:xm}=rQ(mm.track.source._codec);return Fa("stsz",0,0,[aa(xm*mm.info.numberOfChannels),aa(mm.samples.reduce(((xm,Qm)=>xm+zX(Qm.duration,mm.timescale)),0))])}return Fa("stsz",0,0,[aa(0),aa(mm.samples.length),mm.samples.map((mm=>aa(mm.size)))])},XX=mm=>mm.finalizedChunks.length>0&&Wm(mm.finalizedChunks).offset>=2**32?Fa("co64",0,0,[aa(mm.finalizedChunks.length),mm.finalizedChunks.map((mm=>Oa(mm.offset)))]):Fa("stco",0,0,[aa(mm.finalizedChunks.length),mm.finalizedChunks.map((mm=>aa(mm.offset)))]),OX=mm=>Fa("ctts",1,0,[aa(mm.compositionTimeOffsetTable.length),mm.compositionTimeOffsetTable.map((mm=>[aa(mm.sampleCount),Xa(mm.sampleCompositionTimeOffset)]))]),nX=mm=>{let xm=1/0,Qm=-1/0,am=1/0,Xm=-1/0;Em(mm.compositionTimeOffsetTable.length>0),Em(mm.samples.length>0);for(let nm=0;nm<mm.compositionTimeOffsetTable.length;nm++){const am=mm.compositionTimeOffsetTable[nm];xm=Math.min(xm,am.sampleCompositionTimeOffset),Qm=Math.max(Qm,am.sampleCompositionTimeOffset)}for(let nm=0;nm<mm.samples.length;nm++){const xm=mm.samples[nm];am=Math.min(am,zX(xm.timestamp,mm.timescale)),Xm=Math.max(Xm,zX(xm.timestamp+xm.duration,mm.timescale))}const Om=Math.max(-xm,0);return Xm>=2**31?null:Fa("cslg",0,0,[Xa(Om),Xa(xm),Xa(Qm),Xa(am),Xa(Xm)])},gX=mm=>ea("mvex",void 0,mm.map(YX)),YX=mm=>Fa("trex",0,0,[aa(mm.track.id),aa(1),aa(0),aa(0),aa(0)]),vX=(mm,xm)=>ea("moof",void 0,[cX(mm),...xm.map(yX)]),cX=mm=>Fa("mfhd",0,0,[aa(mm)]),KX=mm=>{let xm=0,Qm=0;const am="delta"===mm.type;return Qm|=+am,xm|=am?1:2,xm<<24|Qm<<16},yX=mm=>ea("traf",void 0,[eX(mm),FX(mm),bX(mm)]),eX=mm=>{Em(mm.currentChunk);let xm=0;xm|=8,xm|=16,xm|=32,xm|=131072;const Qm=mm.currentChunk.samples[1]??mm.currentChunk.samples[0],am={duration:Qm.timescaleUnitsToNextSample,size:Qm.size,flags:KX(Qm)};return Fa("tfhd",0,131128,[aa(mm.track.id),aa(am.duration),aa(am.size),aa(am.flags)])},FX=mm=>(Em(mm.currentChunk),Fa("tfdt",1,0,[Oa(zX(mm.currentChunk.startTimestamp,mm.timescale))])),bX=mm=>{Em(mm.currentChunk);const xm=mm.currentChunk.samples.map((mm=>mm.timescaleUnitsToNextSample)),Qm=mm.currentChunk.samples.map((mm=>mm.size)),am=mm.currentChunk.samples.map(KX),Xm=mm.currentChunk.samples.map((xm=>zX(xm.timestamp-xm.decodeTimestamp,mm.timescale))),Om=new Set(xm),nm=new Set(Qm),gm=new Set(am),Ym=new Set(Xm),cm=2===gm.size&&am[0]!==am[1],Km=Om.size>1,ym=nm.size>1,em=!cm&&gm.size>1,Fm=Ym.size>1||[...Ym].some((mm=>0!==mm));let bm=0;return bm|=1,bm|=4*+cm,bm|=256*+Km,bm|=512*+ym,bm|=1024*+em,bm|=2048*+Fm,Fa("trun",1,bm,[aa(mm.currentChunk.samples.length),aa(mm.currentChunk.offset-mm.currentChunk.moofOffset||0),cm?aa(am[0]):[],mm.currentChunk.samples.map(((mm,Om)=>[Km?aa(xm[Om]):[],ym?aa(Qm[Om]):[],em?aa(am[Om]):[],Fm?Xa(Xm[Om]):[]]))])},VX=mm=>Fa("tfra",1,0,[aa(mm.track.id),aa(63),aa(mm.finalizedChunks.length),mm.finalizedChunks.map((xm=>[Oa(zX(xm.samples[0].timestamp,mm.timescale)),Oa(xm.moofOffset),aa(xm.trafIndex+1),aa(1),aa(1)]))]),DX=()=>Fa("mfro",0,0,[aa(0)]),uX=()=>ea("vtte"),PX=(mm,xm,Qm,am,Xm)=>ea("vttc",void 0,[null!==Xm?ea("vsid",[Xa(Xm)]):null,null!==Qm?ea("iden",[...Hm.encode(Qm)]):null,null!==xm?ea("ctim",[...Hm.encode(zQ(xm))]):null,null!==am?ea("sttg",[...Hm.encode(am)]):null,ea("payl",[...Hm.encode(mm)])]),tX=mm=>ea("vtta",[...Hm.encode(mm)]),JX=mm=>{const xm=[],Qm=mm.format._options.metadataFormat??"auto",am=mm.output._metadataTags;if("mdir"===Qm||"auto"===Qm&&!mm.isQuickTime){const mm=SX(am);mm&&xm.push(mm)}else if("mdta"===Qm){const mm=TX(am);mm&&xm.push(mm)}else("udta"===Qm||"auto"===Qm&&mm.isQuickTime)&&AX(xm,mm.output._metadataTags);return 0===xm.length?null:ea("udta",void 0,xm)},AX=(mm,xm)=>{for(const{key:Qm,value:am}of bx(xm))switch(Qm){case"title":mm.push(ZX("\\xa9nam",am));break;case"description":mm.push(ZX("\\xa9des",am));break;case"artist":mm.push(ZX("\\xa9ART",am));break;case"album":mm.push(ZX("\\xa9alb",am));break;case"albumArtist":mm.push(ZX("albr",am));break;case"genre":mm.push(ZX("\\xa9gen",am));break;case"date":mm.push(ZX("\\xa9day",am.toISOString().slice(0,10)));break;case"comment":mm.push(ZX("\\xa9cmt",am));break;case"lyrics":mm.push(ZX("\\xa9lyr",am));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:gx(Qm)}if(xm.raw)for(const Qm in xm.raw){const am=xm.raw[Qm];null==am||4!==Qm.length||mm.some((mm=>mm.type===Qm))||("string"===typeof am?mm.push(ZX(Qm,am)):am instanceof Uint8Array&&mm.push(ea(Qm,Array.from(am))))}},ZX=(mm,xm)=>{const Qm=Hm.encode(xm);return ea(mm,[ma(Qm.length),ma(NX("und")),Array.from(Qm)])},kX={"image/jpeg":13,"image/png":14,"image/bmp":27},oX=(mm,xm)=>{const Qm=[];for(const{key:am,value:Xm}of bx(mm))switch(am){case"title":Qm.push({key:xm?"title":"\\xa9nam",value:rX(Xm)});break;case"description":Qm.push({key:xm?"description":"\\xa9des",value:rX(Xm)});break;case"artist":Qm.push({key:xm?"artist":"\\xa9ART",value:rX(Xm)});break;case"album":Qm.push({key:xm?"album":"\\xa9alb",value:rX(Xm)});break;case"albumArtist":Qm.push({key:xm?"album_artist":"aART",value:rX(Xm)});break;case"comment":Qm.push({key:xm?"comment":"\\xa9cmt",value:rX(Xm)});break;case"genre":Qm.push({key:xm?"genre":"\\xa9gen",value:rX(Xm)});break;case"beatsPerMinute":xm||Qm.push({key:"tmpo",value:ea("data",[aa(21),aa(0),ma(Xm)])});break;case"lyrics":Qm.push({key:xm?"lyrics":"\\xa9lyr",value:rX(Xm)});break;case"date":Qm.push({key:xm?"date":"\\xa9day",value:rX(Xm.toISOString().slice(0,10))});break;case"images":for(const mm of Xm)"coverFront"===mm.kind&&Qm.push({key:"covr",value:ea("data",[aa(kX[mm.mimeType]??0),aa(0),Array.from(mm.data)])});break;case"trackNumber":if(xm){const xm=void 0!==mm.tracksTotal?`${Xm}/${mm.tracksTotal}`:Xm.toString();Qm.push({key:"track",value:rX(xm)})}else Qm.push({key:"trkn",value:ea("data",[aa(0),aa(0),ma(0),ma(Xm),ma(mm.tracksTotal??0),ma(0)])});break;case"discNumber":xm||Qm.push({key:"disc",value:ea("data",[aa(0),aa(0),ma(0),ma(Xm),ma(mm.discsTotal??0),ma(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:gx(am)}if(mm.raw)for(const am in mm.raw){const Xm=mm.raw[am];null==Xm||!xm&&4!==am.length||Qm.some((mm=>mm.key===am))||("string"===typeof Xm?Qm.push({key:am,value:rX(Xm)}):Xm instanceof Uint8Array?Qm.push({key:am,value:ea("data",[aa(0),aa(0),Array.from(Xm)])}):Xm instanceof Jx&&Qm.push({key:am,value:ea("data",[aa(kX[Xm.mimeType]??0),aa(0),Array.from(Xm.data)])}))}return Qm},SX=mm=>{const xm=oX(mm,!1);return 0===xm.length?null:Fa("meta",0,0,void 0,[Ta(!1,"mdir","","appl"),ea("ilst",void 0,xm.map((mm=>ea(mm.key,void 0,[mm.value]))))])},TX=mm=>{const xm=oX(mm,!0);return 0===xm.length?null:ea("meta",void 0,[Ta(!1,"mdta",""),Fa("keys",0,0,[aa(xm.length)],xm.map((mm=>ea("mdta",[...Hm.encode(mm.key)])))),ea("ilst",void 0,xm.map(((mm,xm)=>{const Qm=String.fromCharCode(...aa(xm+1));return ea(Qm,void 0,[mm.value])})))])},rX=mm=>ea("data",[aa(1),aa(0),...Hm.encode(mm)]),dX=(mm,xm)=>{switch(mm){case"avc":return xm.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return xm}},sX={avc:mm=>mm.info.decoderConfig&&ea("avcC",[...Lm(mm.info.decoderConfig.description)]),hevc:mm=>mm.info.decoderConfig&&ea("hvcC",[...Lm(mm.info.decoderConfig.description)]),vp8:Ba,vp9:Ba,av1:mm=>ea("av1C",SQ(mm.info.decoderConfig.codec)),prores:null},GX=(mm,xm,Qm)=>{switch(mm){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return xm}if(Qm)switch(mm){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(mm){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},fX=(mm,xm)=>{switch(mm){case"aac":case"mp3":case"vorbis":return la;case"opus":return ja;case"flac":return qa;case"ac3":return La;case"eac3":return Ca;case"dts":return Ra}if(xm)switch(mm){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return Ma}else switch(mm){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return za}return null},hX={webvtt:"wvtt"},UX={webvtt:mm=>ea("vttC",[...Hm.encode(mm.info.config.description)])},NX=mm=>{Em(3===mm.length);let xm=0;for(let Qm=0;Qm<3;Qm++)xm<<=5,xm+=mm.charCodeAt(Qm)-96;return xm};class wX{constructor(mm,xm){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,mm._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=mm,mm._setMonotonicity(xm),mm._writerAcquired=!0}start(){Em(!this.started),this.target._start(),this.started=!0}write(mm){Em(this.started&&!this.finalized),this.maybeTrackWrites(mm),this.target._write(mm,this.pos),this.pos+=mm.byteLength}seek(mm){this.pos=mm}getPos(){return this.pos}async flush(){return Em(this.started&&!this.finalized),this.target._flush()}async finalize(){Em(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(mm){if(!this.trackedWrites)return;let xm=this.getPos();if(xm<this.trackedStart){if(xm+mm.byteLength<=this.trackedStart)return;mm=mm.subarray(this.trackedStart-xm),xm=0}const Qm=xm+mm.byteLength-this.trackedStart;let am=this.trackedWrites.byteLength;for(;am<Qm;)am*=2;if(am!==this.trackedWrites.byteLength){const mm=new Uint8Array(am);mm.set(this.trackedWrites,0),this.trackedWrites=mm}this.trackedWrites.set(mm,xm-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,xm+mm.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const mm={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,mm}}Qm(8);class IX extends Px{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(mm){!1!==this._monotonicity&&(this._monotonicity=mm)}_dispatchWrite(mm,xm){this.onwrite?.(mm,xm),this._emit("write",{start:mm,end:xm})}slice(mm){if(!Number.isInteger(mm)||mm<0)throw new TypeError("offset must be a non-negative integer.");return new MX(this,mm)}}const EX=65536,BX=2**32;class pX extends IX{constructor(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!mm||"object"!==typeof mm)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==mm.onFinalize&&"function"!==typeof mm.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=mm,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(EX,{maxByteLength:BX})}catch{this._buffer=new ArrayBuffer(EX),this._supportsResize=!1}else this._buffer=new ArrayBuffer(EX);this._bytes=new Uint8Array(this._buffer)}_ensureSize(mm){let xm=this._buffer.byteLength;for(;xm<mm;)xm*=2;if(xm!==this._buffer.byteLength){if(xm>BX)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(xm);else{const mm=new ArrayBuffer(xm),Qm=new Uint8Array(mm);Qm.set(this._bytes,0),this._buffer=mm,this._bytes=Qm}}}_start(){}_write(mm,xm){this._ensureSize(xm+mm.byteLength),this._bytes.set(mm,xm),this._maxPos=Math.max(this._maxPos,xm+mm.byteLength),this._dispatchWrite(xm,xm+mm.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(mm,xm){return this._bytes.slice(mm,xm)}}class lX extends IX{_start(){}_write(mm,xm){this._dispatchWrite(xm,xm+mm.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class MX extends IX{constructor(mm,xm){super(),this._baseTarget=mm,this._offset=xm}_start(){}_write(mm,xm){this._baseTarget._write(mm,this._offset+xm),this._dispatchWrite(xm,xm+mm.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(mm){super._setMonotonicity(mm),this._baseTarget._setMonotonicity(mm)}}class iX{constructor(mm,xm){if(this.rootPath=mm,this.getTarget=xm,"string"!==typeof mm)throw new TypeError("rootPath must be a string.");if("function"!==typeof xm)throw new TypeError("getTarget must be a function.")}}const WX=mm=>{const xm=mm.filePos,Qm=MQ(mm,9),am=new Zx(Qm);if(4095!==am.readBits(12))return null;am.skipBits(1);if(0!==am.readBits(2))return null;const Xm=am.readBits(1),Om=am.readBits(2)+1,nm=am.readBits(4);if(15===nm)return null;am.skipBits(1);const gm=am.readBits(3);if(0===gm)throw new Error("ADTS frames with channel configuration 0 are not supported.");am.skipBits(1),am.skipBits(1),am.skipBits(1),am.skipBits(1);const Ym=am.readBits(13);am.skipBits(11);const cm=am.readBits(2)+1;if(1!==cm)throw new Error("ADTS frames with more than one AAC frame are not supported.");let Km=null;return 1===Xm?mm.filePos-=2:Km=am.readBits(16),{objectType:Om,samplingFrequencyIndex:nm,channelConfiguration:gm,frameLength:Ym,numberOfAacFrames:cm,crcCheck:Km,startPos:xm}},jX=57600,qX=mm=>{const xm={},Qm=mm.track;return void 0!==Qm.metadata.name&&(xm.name=Qm.metadata.name),xm},zX=function(mm,xm){const Qm=mm*xm;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(Qm):Qm},LX=mm=>{if(0===mm.samples.length)return 0;let xm=1/0,Qm=-1/0;for(let am=0;am<mm.samples.length;am++){const Xm=mm.samples[am];Xm.timestamp<xm&&(xm=Xm.timestamp),Xm.timestamp+Xm.duration>Qm&&(Qm=Xm.timestamp+Xm.duration)}return xm===1/0?0:Qm-xm};class CX extends jQ{constructor(mm,xm){super(mm),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new pX,this.auxWriter=new wX(this.auxTarget,!1),this.auxBoxWriter=new LQ(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=nx(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=xm,this.formatOptions={...xm._options},this.isQuickTime=xm instanceof tO,this.isCmaf=xm instanceof PO,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(xm instanceof PO?1/0:1),this.auxWriter.start()}async start(){const mm=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((mm=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:mm instanceof pX)),this.boxWriter=new LQ(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof pX&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const mm=await this.output._getInitTarget(),xm=new wX(mm,!0);xm.start(),this.initWriter=xm,this.initBoxWriter=new LQ(xm)}const xm=this.output.tracks.some((mm=>mm.isVideoTrack()&&"avc"===mm.source._codec));{const mm=this.initBoxWriter??this.boxWriter;if(Em(mm),this.formatOptions.onFtyp&&mm.writer.startTrackingWrites(),mm.writeBox((mm=>{const xm=512;return mm.isQuickTime?ea("ftyp",[Ka("qt  "),aa(xm),Ka("qt  ")]):mm.fragmented?mm.cmaf?ea("ftyp",[Ka("iso5"),aa(xm),Ka("iso5"),Ka("iso6"),Ka("mp41"),Ka("cmfc"),Ka("dash")]):ea("ftyp",[Ka("iso5"),aa(xm),Ka("iso5"),Ka("iso6"),Ka("mp41")]):ea("ftyp",[Ka("isom"),aa(xm),Ka("isom"),mm.holdsAvc?Ka("avc1"):[],Ka("mp41")])})({isQuickTime:this.isQuickTime,holdsAvc:xm,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:xm,start:Qm}=mm.writer.stopTrackingWrites();this.formatOptions.onFtyp(xm,Qm)}this.ftypSize=mm.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const Qm of this.output.tracks)if(void 0===Qm.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(Em(this.writer),Em(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Da(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const Qm of this.output.tracks)Qm.isVideoTrack()&&Qm.metadata.decoderConfig?this.getVideoTrackData(Qm,Qm.metadata.primingPacket??null,{decoderConfig:Qm.metadata.decoderConfig}):Qm.isAudioTrack()&&Qm.metadata.decoderConfig&&this.getAudioTrackData(Qm,Qm.metadata.primingPacket??null,{decoderConfig:Qm.metadata.decoderConfig});mm()}allTracksAreKnown(){for(const mm of this.output.tracks)if(!mm.source._closed&&!this.trackDatas.some((xm=>xm.track===mm)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const mm=this.trackDatas.map((mm=>{if("video"===mm.type)return mm.info.decoderConfig.codec;if("audio"===mm.type)return mm.info.decoderConfig.codec;return{webvtt:"wvtt"}[mm.track.source._codec]}));return(mm=>{let xm=(mm.hasVideo?"video/":mm.hasAudio?"audio/":"application/")+(mm.isQuickTime?"quicktime":"mp4");mm.codecStrings.length>0&&(xm+=`; codecs="${[...new Set(mm.codecStrings)].join(", ")}"`);return xm})({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((mm=>"video"===mm.type)),hasAudio:this.trackDatas.some((mm=>"audio"===mm.type)),codecStrings:mm})}getVideoTrackData(mm,xm,Qm){const am=this.trackDatas.find((xm=>xm.track===mm));if(am)return am;NQ(Qm,mm.source._codec),Em(Qm),Em(Qm.decoderConfig);const Xm={...Qm.decoderConfig};Em(void 0!==Xm.codedWidth),Em(void 0!==Xm.codedHeight);let Om=!1;if("avc"!==mm.source._codec||Xm.description){if("hevc"===mm.source._codec&&!Xm.description){if(!xm)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const mm=qx(xm.data);if(!mm)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");Xm.description=(mm=>{const xm=[];xm.push(mm.configurationVersion),xm.push((3&mm.generalProfileSpace)<<6|(1&mm.generalTierFlag)<<5|31&mm.generalProfileIdc),xm.push(mm.generalProfileCompatibilityFlags>>>24&255),xm.push(mm.generalProfileCompatibilityFlags>>>16&255),xm.push(mm.generalProfileCompatibilityFlags>>>8&255),xm.push(255&mm.generalProfileCompatibilityFlags),xm.push(...mm.generalConstraintIndicatorFlags),xm.push(255&mm.generalLevelIdc),xm.push(240|mm.minSpatialSegmentationIdc>>8&15),xm.push(255&mm.minSpatialSegmentationIdc),xm.push(252|3&mm.parallelismType),xm.push(252|3&mm.chromaFormatIdc),xm.push(248|7&mm.bitDepthLumaMinus8),xm.push(248|7&mm.bitDepthChromaMinus8),xm.push(mm.avgFrameRate>>8&255),xm.push(255&mm.avgFrameRate),xm.push((3&mm.constantFrameRate)<<6|(7&mm.numTemporalLayers)<<3|(1&mm.temporalIdNested)<<2|3&mm.lengthSizeMinusOne),xm.push(255&mm.arrays.length);for(const Qm of mm.arrays){xm.push((1&Qm.arrayCompleteness)<<7|63&Qm.nalUnitType),xm.push(Qm.nalUnits.length>>8&255),xm.push(255&Qm.nalUnits.length);for(const mm of Qm.nalUnits){xm.push(mm.length>>8&255),xm.push(255&mm.length);for(let Qm=0;Qm<mm.length;Qm++)xm.push(mm[Qm])}}return new Uint8Array(xm)})(mm),Om=!0}}else{if(!xm)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const mm=lx(xm.data);if(!mm)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");Xm.description=(mm=>{const xm=[];xm.push(mm.configurationVersion),xm.push(mm.avcProfileIndication),xm.push(mm.profileCompatibility),xm.push(mm.avcLevelIndication),xm.push(252|3&mm.lengthSizeMinusOne),xm.push(224|31&mm.sequenceParameterSets.length);for(const Qm of mm.sequenceParameterSets){const mm=Qm.byteLength;xm.push(mm>>8),xm.push(255&mm);for(let am=0;am<mm;am++)xm.push(Qm[am])}xm.push(mm.pictureParameterSets.length);for(const Qm of mm.pictureParameterSets){const mm=Qm.byteLength;xm.push(mm>>8),xm.push(255&mm);for(let am=0;am<mm;am++)xm.push(Qm[am])}if((100===mm.avcProfileIndication||110===mm.avcProfileIndication||122===mm.avcProfileIndication||144===mm.avcProfileIndication)&&null!==mm.chromaFormat){Em(null!==mm.bitDepthLumaMinus8),Em(null!==mm.bitDepthChromaMinus8),Em(null!==mm.sequenceParameterSetExt),xm.push(252|3&mm.chromaFormat),xm.push(248|7&mm.bitDepthLumaMinus8),xm.push(248|7&mm.bitDepthChromaMinus8),xm.push(mm.sequenceParameterSetExt.length);for(const Qm of mm.sequenceParameterSetExt){const mm=Qm.byteLength;xm.push(mm>>8),xm.push(255&mm);for(let am=0;am<mm;am++)xm.push(Qm[am])}}return new Uint8Array(xm)})(mm),Om=!0}const nm=((mm,xm)=>{const Qm=mm<0?-1:1;let am=0,Xm=1,Om=1,nm=0,gm=mm=Math.abs(mm);for(;;){const mm=Math.floor(gm),Ym=mm*Om+am,cm=mm*nm+Xm;if(cm>xm)return{num:Qm*Om,den:nm};if(am=Om,Xm=nm,Om=Ym,nm=cm,gm=1/(gm-mm),!isFinite(gm))break}return{num:Qm*Om,den:nm}})(1/(mm.metadata.frameRate??jX),1e6).den,gm=Xm.displayAspectWidth,Ym=Xm.displayAspectHeight,cm=void 0===gm||void 0===Ym?{num:1,den:1}:Dx({num:gm*Xm.codedHeight,den:Ym*Xm.codedWidth}),Km="ap4h"===Xm.codec||"ap4x"===Xm.codec,ym={muxer:this,track:mm,type:"video",info:{width:Xm.codedWidth,height:Xm.codedHeight,pixelAspectRatio:cm,decoderConfig:Xm,requiresAnnexBTransformation:Om,hasAlphaChannel:Km},timescale:nm,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:mm.source._nominalBitrate??mm.metadata.averageBitrate??0,maxBitrate:mm.source._nominalBitrate??mm.metadata.bitrate??0};return this.trackDatas.push(ym),this.trackDatas.sort(((mm,xm)=>mm.track.id-xm.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),ym}getAudioTrackData(mm,xm,Qm){const am=this.trackDatas.find((xm=>xm.track===mm));if(am)return am;IQ(Qm,mm.source._codec),Em(Qm),Em(Qm.decoderConfig);const Xm={...Qm.decoderConfig};let Om=!1;if("aac"===mm.source._codec&&!Xm.description){if(!xm)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const mm=WX(pQ.tempFromBytes(xm.data));if(!mm)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const Qm=kx[mm.samplingFrequencyIndex],am=ox[mm.channelConfiguration];if(void 0===Qm||void 0===am)throw new Error("Invalid ADTS frame header.");Xm.description=Sx({objectType:mm.objectType,outputSampleRate:Qm,outputNumberOfChannels:am}),Om=!0}if(!xm){if("ac3"===mm.source._codec||"eac3"===mm.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===mm.source._codec)throw new Error("DTS requires a priming packet.")}const nm={muxer:this,track:mm,type:"audio",info:{numberOfChannels:Qm.decoderConfig.numberOfChannels,sampleRate:Qm.decoderConfig.sampleRate,decoderConfig:Xm,requiresPcmTransformation:!this.isFragmented&&PQ.includes(mm.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:Om,primingPacket:xm},timescale:Xm.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:mm.source._nominalBitrate??mm.metadata.averageBitrate??0,maxBitrate:mm.source._nominalBitrate??mm.metadata.bitrate??0};return this.trackDatas.push(nm),this.trackDatas.sort(((mm,xm)=>mm.track.id-xm.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),nm}getSubtitleTrackData(mm,xm){const Qm=this.trackDatas.find((xm=>xm.track===mm));if(Qm)return Qm;EQ(xm),Em(xm),Em(xm.config);const am={muxer:this,track:mm,type:"subtitle",info:{config:xm.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:mm.source._nominalBitrate??mm.metadata.averageBitrate??0,maxBitrate:mm.source._nominalBitrate??mm.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(am),this.trackDatas.sort(((mm,xm)=>mm.track.id-xm.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),am}async addEncodedVideoPacket(mm,xm,Qm){const am=await this.mutex.acquire();try{const am=this.getVideoTrackData(mm,xm,Qm);let Xm=xm.data;if(am.info.requiresAnnexBTransformation){const mm=[...Ix(Xm)].map((mm=>Xm.subarray(mm.offset,mm.offset+mm.length)));if(0===mm.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");Xm=px(mm,4)}this.validateTimestamp(am.track,xm.timestamp,"key"===xm.type);const Om=this.createSampleForTrack(am,Xm,xm.timestamp,xm.duration,xm.type);await this.registerSample(am,Om)}finally{am()}}async addEncodedAudioPacket(mm,xm,Qm){const am=await this.mutex.acquire();try{const am=this.getAudioTrackData(mm,xm,Qm);let Xm=xm.data;if(am.info.requiresAdtsStripping){const mm=WX(pQ.tempFromBytes(Xm));if(!mm)throw new Error("Expected ADTS frame, didn\'t get one.");const xm=null===mm.crcCheck?7:9;Xm=Xm.subarray(xm)}this.validateTimestamp(am.track,xm.timestamp,"key"===xm.type);let Om=xm.timestamp,nm=xm.duration;if(am.info.requiresPcmTransformation){const mm=rQ(am.info.decoderConfig.codec).sampleSize*am.info.numberOfChannels;if(nm=Xm.byteLength/mm/am.info.sampleRate,null!==am.info.expectedNextPcmPacketTimestamp){const mm=Om-am.info.expectedNextPcmPacketTimestamp;if(mm<.01)Om=am.info.expectedNextPcmPacketTimestamp;else{const xm=await this.padWithSilence(am,am.info.expectedNextPcmPacketTimestamp,mm);Om=am.info.expectedNextPcmPacketTimestamp+xm}}am.info.expectedNextPcmPacketTimestamp=Om+nm}const gm=this.createSampleForTrack(am,Xm,Om,nm,xm.type);await this.registerSample(am,gm)}finally{am()}}async padWithSilence(mm,xm,Qm){const am=zX(Qm,mm.timescale);if(Qm=am/mm.timescale,am>0){const{sampleSize:Xm,silentValue:Om}=rQ(mm.info.decoderConfig.codec),nm=am*mm.info.numberOfChannels,gm=new Uint8Array(Xm*nm).fill(Om),Ym=this.createSampleForTrack(mm,new Uint8Array(gm.buffer),xm,Qm,"key");await this.registerSample(mm,Ym)}return Qm}async addSubtitleCue(mm,xm,Qm){const am=await this.mutex.acquire();try{const am=this.getSubtitleTrackData(mm,Qm);this.validateTimestamp(am.track,xm.timestamp,!0),"webvtt"===mm.source._codec&&(am.cueQueue.push(xm),await this.processWebVTTCues(am,xm.timestamp))}finally{am()}}async processWebVTTCues(mm,xm){for(;mm.cueQueue.length>0;){mm.lastCueEndTimestamp??=Math.min(0,mm.cueQueue[0].timestamp);const Qm=new Set([]);for(const Ym of mm.cueQueue)Em(Ym.timestamp<=xm),Em(mm.lastCueEndTimestamp<=Ym.timestamp+Ym.duration),Qm.add(Math.max(Ym.timestamp,mm.lastCueEndTimestamp)),Qm.add(Ym.timestamp+Ym.duration);const am=[...Qm].sort(((mm,xm)=>mm-xm)),Xm=am[0],Om=am[1]??Xm;if(xm<Om)break;if(mm.lastCueEndTimestamp<Xm){this.auxWriter.seek(0);const xm=uX();this.auxBoxWriter.writeBox(xm);const Qm=this.auxTarget._getSlice(0,this.auxWriter.getPos()),am=this.createSampleForTrack(mm,Qm,mm.lastCueEndTimestamp,Xm-mm.lastCueEndTimestamp,"key");await this.registerSample(mm,am),mm.lastCueEndTimestamp=Xm}this.auxWriter.seek(0);for(let xm=0;xm<mm.cueQueue.length;xm++){const Qm=mm.cueQueue[xm];if(Qm.timestamp>=Om)break;qQ.lastIndex=0;const am=qQ.test(Qm.text),nm=Qm.timestamp+Qm.duration;let gm=mm.cueToSourceId.get(Qm);if(void 0===gm&&Om<nm&&(gm=mm.nextSourceId++,mm.cueToSourceId.set(Qm,gm)),Qm.notes){const mm=tX(Qm.notes);this.auxBoxWriter.writeBox(mm)}const Ym=PX(Qm.text,am?Xm:null,Qm.identifier??null,Qm.settings??null,gm??null);this.auxBoxWriter.writeBox(Ym),nm===Om&&mm.cueQueue.splice(xm--,1)}const nm=this.auxTarget._getSlice(0,this.auxWriter.getPos()),gm=this.createSampleForTrack(mm,nm,Xm,Om-Xm,"key");await this.registerSample(mm,gm),mm.lastCueEndTimestamp=Om}}createSampleForTrack(mm,xm,Qm,am,Xm){return{timestamp:Qm,decodeTimestamp:Qm,duration:am,data:xm,size:xm.byteLength,type:Xm,timescaleUnitsToNextSample:zX(am,mm.timescale)}}processTimestamps(mm,xm){if(0===mm.timestampProcessingQueue.length)return;if("audio"===mm.type&&mm.info.requiresPcmTransformation){Em(!this.isFragmented),mm.startTimestampOffset??=mm.timestampProcessingQueue[0].timestamp;let xm=0;for(let Qm=0;Qm<mm.timestampProcessingQueue.length;Qm++){const am=mm.timestampProcessingQueue[Qm];xm+=zX(am.duration,mm.timescale)}if(0===mm.timeToSampleTable.length)mm.timeToSampleTable.push({sampleCount:xm,sampleDelta:1});else{Wm(mm.timeToSampleTable).sampleCount+=xm}return void(mm.timestampProcessingQueue.length=0)}const Qm=mm.timestampProcessingQueue.map((mm=>mm.timestamp)).sort(((mm,xm)=>mm-xm));this.isFragmented?mm.startTimestampOffset??=Math.min(Qm[0],0):mm.startTimestampOffset??=Qm[0];for(let am=0;am<mm.timestampProcessingQueue.length;am++){const xm=mm.timestampProcessingQueue[am];xm.decodeTimestamp=Qm[am];const Xm=zX(xm.timestamp-xm.decodeTimestamp,mm.timescale),Om=zX(xm.duration,mm.timescale);if(null!==mm.lastTimescaleUnits){Em(mm.lastSample);const Qm=zX(xm.decodeTimestamp,mm.timescale,!1),am=Math.round(Qm-mm.lastTimescaleUnits);if(Em(am>=0),mm.lastTimescaleUnits+=am,mm.lastSample.timescaleUnitsToNextSample=am,!this.isFragmented){let xm=Wm(mm.timeToSampleTable);if(Em(xm),1===xm.sampleCount){xm.sampleDelta=am;const Qm=mm.timeToSampleTable[mm.timeToSampleTable.length-2];Qm&&Qm.sampleDelta===am&&(Qm.sampleCount++,mm.timeToSampleTable.pop(),xm=Qm)}else xm.sampleDelta!==am&&(xm.sampleCount--,mm.timeToSampleTable.push(xm={sampleCount:1,sampleDelta:am}));xm.sampleDelta===Om?xm.sampleCount++:mm.timeToSampleTable.push({sampleCount:1,sampleDelta:Om});const Qm=Wm(mm.compositionTimeOffsetTable);Em(Qm),Qm.sampleCompositionTimeOffset===Xm?Qm.sampleCount++:mm.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Xm})}}else mm.lastTimescaleUnits=zX(xm.decodeTimestamp,mm.timescale,!1),this.isFragmented||(mm.timeToSampleTable.push({sampleCount:1,sampleDelta:Om}),mm.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:Xm}));mm.lastSample=xm}if(mm.timestampProcessingQueue.length=0,Em(mm.lastSample),Em(null!==mm.lastTimescaleUnits),void 0!==xm&&0===mm.lastSample.timescaleUnitsToNextSample){Em("key"===xm.type);const Qm=zX(xm.timestamp,mm.timescale,!1),am=Math.round(Qm-mm.lastTimescaleUnits);mm.lastSample.timescaleUnitsToNextSample=am}}async registerSample(mm,xm){"key"===xm.type&&this.processTimestamps(mm,xm),mm.timestampProcessingQueue.push(xm),this.isFragmented?(mm.sampleQueue.push(xm),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(mm,xm):await this.addSampleToTrack(mm,xm)}async addSampleToTrack(mm,xm){if(!this.isFragmented&&(mm.samples.push(xm),"reserve"===this.fastStart)){const xm=mm.track.metadata.maximumPacketCount;if(Em(void 0!==xm),mm.samples.length>xm)throw new Error(`Track #${mm.track.id} has already reached the maximum packet count (${xm}). Either add less packets or increase the maximum packet count.`)}let Qm=!1;if(mm.currentChunk){mm.currentChunk.startTimestamp=Math.min(mm.currentChunk.startTimestamp,xm.timestamp);const am=xm.timestamp-mm.currentChunk.startTimestamp;if(this.isFragmented){const Xm=this.trackDatas.every((Qm=>{if(mm===Qm)return"key"===xm.type;const am=Qm.sampleQueue[0];return am?"key"===am.type:Qm.closed}));am>=this.minimumFragmentDuration&&Xm&&xm.timestamp>this.maxWrittenTimestamp&&(Qm=!0,await this.finalizeFragment())}else Qm=am>=.5}else Qm=!0;Qm&&(mm.currentChunk&&await this.finalizeCurrentChunk(mm),mm.currentChunk={startTimestamp:xm.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),Em(mm.currentChunk),mm.currentChunk.samples.push(xm),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,xm.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,xm.timestamp+xm.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,xm.timestamp))}async finalizeCurrentChunk(mm){if(Em(!this.isFragmented),Em(this.writer),!mm.currentChunk)return;mm.finalizedChunks.push(mm.currentChunk),this.finalizedChunks.push(mm.currentChunk);let xm=mm.currentChunk.samples.length;if("audio"===mm.type&&mm.info.requiresPcmTransformation&&(xm=mm.currentChunk.samples.reduce(((xm,Qm)=>xm+zX(Qm.duration,mm.timescale)),0)),0!==mm.compactlyCodedChunkTable.length&&Wm(mm.compactlyCodedChunkTable).samplesPerChunk===xm||mm.compactlyCodedChunkTable.push({firstChunk:mm.finalizedChunks.length,samplesPerChunk:xm}),"in-memory"!==this.fastStart){mm.currentChunk.offset=this.writer.getPos();for(const xm of mm.currentChunk.samples)Em(xm.data),this.writer.write(xm.data),xm.data=null;await this.writer.flush()}else mm.currentChunk.offset=0}async interleaveSamples(){let mm=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(Em(this.isFragmented),mm||this.allTracksAreKnown())mm:for(;;){let xm=null,Qm=1/0;for(const Xm of this.trackDatas){if(!mm&&0===Xm.sampleQueue.length&&!Xm.closed)break mm;Xm.sampleQueue.length>0&&Xm.sampleQueue[0].timestamp<Qm&&(xm=Xm,Qm=Xm.sampleQueue[0].timestamp)}if(!xm)break;const am=xm.sampleQueue.shift();await this.addSampleToTrack(xm,am)}}async finalizeFragment(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(Em(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const mm=this.initBoxWriter??this.boxWriter;Em(mm),this.formatOptions.onMoov&&mm.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const xm=ua(this);if(mm.writeBox(xm),this.formatOptions.onMoov){const{data:xm,start:Qm}=mm.writer.stopTrackingWrites();this.formatOptions.onMoov(xm,Qm)}if(this.isCmaf){Em(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new LQ(this.writer);const mm=this.boxWriter.measureBox(ba()),xm=this.boxWriter.measureBox(Va(this,0));this.segmentHeaderSize=mm+xm,this.writer.seek(this.segmentHeaderSize)}}Em(this.writer),Em(this.boxWriter);const xm=this.trackDatas.filter((mm=>mm.currentChunk));if(0===xm.length)return void(mm&&await this.writer.flush());const Qm=this.nextFragmentNumber++,am=vX(Qm,xm),Xm=this.writer.getPos(),Om=Xm+this.boxWriter.measureBox(am);let nm=Om+8,gm=1/0;for(let em=0;em<xm.length;em++){const mm=xm[em];Em(mm.currentChunk),Em(null!==mm.startTimestampOffset),mm.currentChunk.offset=nm,mm.currentChunk.moofOffset=Xm,mm.currentChunk.trafIndex=em,mm.currentChunk.startTimestamp-=mm.startTimestampOffset;for(const xm of mm.currentChunk.samples)nm+=xm.size,xm.timestamp-=mm.startTimestampOffset,xm.decodeTimestamp-=mm.startTimestampOffset;gm=Math.min(gm,mm.currentChunk.startTimestamp)}const Ym=nm-Om,cm=Ym>=2**32;if(cm)for(const em of xm)em.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const Km=vX(Qm,xm);if(this.boxWriter.writeBox(Km),this.formatOptions.onMoof){const{data:mm,start:xm}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(mm,xm,gm)}Em(this.writer.getPos()===Om),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const ym=Da(cm);ym.size=Ym,this.boxWriter.writeBox(ym),this.writer.seek(Om+(cm?16:8));for(const em of xm)for(const mm of em.currentChunk.samples)this.writer.write(mm.data),mm.data=null;if(this.formatOptions.onMdat){const{data:mm,start:xm}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(mm,xm)}for(const em of xm)em.finalizedChunks.push(em.currentChunk),this.finalizedChunks.push(em.currentChunk),em.currentChunk=null;mm&&await this.writer.flush()}async registerSampleFastStartReserve(mm,xm){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(mm,xm)):mm.sampleQueue.push(xm)}async createFastStartReserveMdat(){Em(this.writer),Em(this.boxWriter),this.ensureOneEnabledTrack();const mm=ua(this),xm=this.boxWriter.measureBox(mm)+this.computeSampleTableSizeUpperBound()+4096;Em(null!==this.ftypSize),this.writer.seek(this.ftypSize+xm),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=Da(!0),this.boxWriter.writeBox(this.mdat);for(const Qm of this.trackDatas){for(const mm of Qm.sampleQueue)await this.addSampleToTrack(Qm,mm);Qm.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){Em("reserve"===this.fastStart);let mm=0;for(const xm of this.trackDatas){const Qm=xm.track.metadata.maximumPacketCount;Em(void 0!==Qm),mm+=8*Math.ceil(2/3*Qm),mm+=4*Qm,mm+=8*Math.ceil(2/3*Qm),mm+=12*Math.ceil(2/3*Qm),mm+=4*Qm,mm+=8*Qm}return mm}async onTrackClose(mm){const xm=await this.mutex.acquire(),Qm=this.trackDatas.find((xm=>xm.track===mm));Qm&&(Qm.closed=!0,"subtitle"===Qm.type&&"webvtt"===mm.source._codec&&await this.processWebVTTCues(Qm,1/0),this.processTimestamps(Qm)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),xm()}ensureOneEnabledTrack(){for(const mm of["video","audio","subtitle"]){const xm=this.trackDatas.filter((xm=>xm.type===mm));if(0===xm.length)continue;if(!xm.some((mm=>!1!==mm.track.metadata.disposition?.default))){const mm=xm[0];mm.track.metadata.disposition={...mm.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){Em(this.isFragmented);const mm=await this.mutex.acquire();try{for(const mm of this.trackDatas)"subtitle"===mm.type&&"webvtt"===mm.track.source._codec&&await this.processWebVTTCues(mm,1/0),this.processTimestamps(mm);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{mm()}}async finalize(){const mm=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const Qm of this.trackDatas)Qm.closed=!0,"subtitle"===Qm.type&&"webvtt"===Qm.track.source._codec&&await this.processWebVTTCues(Qm,1/0),this.processTimestamps(Qm);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const Qm of this.trackDatas){await this.finalizeCurrentChunk(Qm);const mm=LX(Qm);if(mm>0){let xm=0;for(const mm of Qm.samples)xm+=mm.size;Qm.avgBitrate=Math.round(8*xm/mm)}else Qm.avgBitrate=0;let xm=0,am=0,Xm=0;for(let Om=0;Om<Qm.samples.length;Om++){const mm=Qm.samples[Om];for(am+=mm.size;mm.decodeTimestamp-Qm.samples[xm].decodeTimestamp>=1;)am-=Qm.samples[xm].size,xm++;Xm=Math.max(Xm,am)}if(Qm.maxBitrate=8*Xm,null!==Qm.startTimestampOffset)for(let Om=0;Om<Qm.samples.length;Om++){const mm=Qm.samples[Om];mm.timestamp-=Qm.startTimestampOffset,mm.decodeTimestamp-=Qm.startTimestampOffset}}if(Em(this.writer),Em(this.boxWriter),"in-memory"===this.fastStart){let mm;this.mdat=Da(!1);for(let Qm=0;Qm<2;Qm++){const xm=ua(this),Qm=this.boxWriter.measureBox(xm);mm=this.boxWriter.measureBox(this.mdat);let am=this.writer.getPos()+Qm+mm;for(const Xm of this.finalizedChunks){Xm.offset=am;for(const{data:xm}of Xm.samples)Em(xm),am+=xm.byteLength,mm+=xm.byteLength}if(am<2**32)break;mm>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const xm=ua(this);if(this.boxWriter.writeBox(xm),this.formatOptions.onMoov){const{data:mm,start:xm}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(mm,xm)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=mm,this.boxWriter.writeBox(this.mdat);for(const Qm of this.finalizedChunks)for(const mm of Qm.samples)Em(mm.data),this.writer.write(mm.data),mm.data=null;if(this.formatOptions.onMdat){const{data:mm,start:xm}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(mm,xm)}}else if(this.isFragmented)if(this.isCmaf){const mm=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(ba()),this.boxWriter.writeBox(Va(this,mm))}else{const mm=this.writer.getPos(),Qm=(xm=this.trackDatas,ea("mfra",void 0,[...xm.map(VX),DX()]));this.boxWriter.writeBox(Qm);const am=this.writer.getPos()-mm;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(am)}else{Em(this.mdat);const mm=this.boxWriter.offsets.get(this.mdat);Em(void 0!==mm);const xm=this.writer.getPos()-mm;if(this.mdat.size=xm,this.mdat.largeSize=xm>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:mm,start:xm}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(mm,xm)}const Qm=ua(this);if("reserve"===this.fastStart){Em(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Qm);const mm=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:mm})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(Qm);if(this.formatOptions.onMoov){const{data:mm,start:xm}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(mm,xm)}}var xm;mm()}}var RX;!function(mm){mm[mm.EBML=440786851]="EBML",mm[mm.EBMLVersion=17030]="EBMLVersion",mm[mm.EBMLReadVersion=17143]="EBMLReadVersion",mm[mm.EBMLMaxIDLength=17138]="EBMLMaxIDLength",mm[mm.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",mm[mm.DocType=17026]="DocType",mm[mm.DocTypeVersion=17031]="DocTypeVersion",mm[mm.DocTypeReadVersion=17029]="DocTypeReadVersion",mm[mm.Void=236]="Void",mm[mm.Segment=408125543]="Segment",mm[mm.SeekHead=290298740]="SeekHead",mm[mm.Seek=19899]="Seek",mm[mm.SeekID=21419]="SeekID",mm[mm.SeekPosition=21420]="SeekPosition",mm[mm.Duration=17545]="Duration",mm[mm.Info=357149030]="Info",mm[mm.TimestampScale=2807729]="TimestampScale",mm[mm.MuxingApp=19840]="MuxingApp",mm[mm.WritingApp=22337]="WritingApp",mm[mm.Tracks=374648427]="Tracks",mm[mm.TrackEntry=174]="TrackEntry",mm[mm.TrackNumber=215]="TrackNumber",mm[mm.TrackUID=29637]="TrackUID",mm[mm.TrackType=131]="TrackType",mm[mm.FlagEnabled=185]="FlagEnabled",mm[mm.FlagDefault=136]="FlagDefault",mm[mm.FlagForced=21930]="FlagForced",mm[mm.FlagOriginal=21934]="FlagOriginal",mm[mm.FlagHearingImpaired=21931]="FlagHearingImpaired",mm[mm.FlagVisualImpaired=21932]="FlagVisualImpaired",mm[mm.FlagCommentary=21935]="FlagCommentary",mm[mm.FlagLacing=156]="FlagLacing",mm[mm.Name=21358]="Name",mm[mm.Language=2274716]="Language",mm[mm.LanguageBCP47=2274717]="LanguageBCP47",mm[mm.CodecID=134]="CodecID",mm[mm.CodecPrivate=25506]="CodecPrivate",mm[mm.CodecDelay=22186]="CodecDelay",mm[mm.SeekPreRoll=22203]="SeekPreRoll",mm[mm.DefaultDuration=2352003]="DefaultDuration",mm[mm.Video=224]="Video",mm[mm.PixelWidth=176]="PixelWidth",mm[mm.PixelHeight=186]="PixelHeight",mm[mm.DisplayWidth=21680]="DisplayWidth",mm[mm.DisplayHeight=21690]="DisplayHeight",mm[mm.DisplayUnit=21682]="DisplayUnit",mm[mm.AlphaMode=21440]="AlphaMode",mm[mm.Audio=225]="Audio",mm[mm.SamplingFrequency=181]="SamplingFrequency",mm[mm.Channels=159]="Channels",mm[mm.BitDepth=25188]="BitDepth",mm[mm.SimpleBlock=163]="SimpleBlock",mm[mm.BlockGroup=160]="BlockGroup",mm[mm.Block=161]="Block",mm[mm.BlockAdditions=30113]="BlockAdditions",mm[mm.BlockMore=166]="BlockMore",mm[mm.BlockAdditional=165]="BlockAdditional",mm[mm.BlockAddID=238]="BlockAddID",mm[mm.BlockDuration=155]="BlockDuration",mm[mm.ReferenceBlock=251]="ReferenceBlock",mm[mm.Cluster=524531317]="Cluster",mm[mm.Timestamp=231]="Timestamp",mm[mm.Cues=475249515]="Cues",mm[mm.CuePoint=187]="CuePoint",mm[mm.CueTime=179]="CueTime",mm[mm.CueTrackPositions=183]="CueTrackPositions",mm[mm.CueTrack=247]="CueTrack",mm[mm.CueClusterPosition=241]="CueClusterPosition",mm[mm.Colour=21936]="Colour",mm[mm.MatrixCoefficients=21937]="MatrixCoefficients",mm[mm.TransferCharacteristics=21946]="TransferCharacteristics",mm[mm.Primaries=21947]="Primaries",mm[mm.Range=21945]="Range",mm[mm.Projection=30320]="Projection",mm[mm.ProjectionType=30321]="ProjectionType",mm[mm.ProjectionPoseYaw=30323]="ProjectionPoseYaw",mm[mm.ProjectionPosePitch=30324]="ProjectionPosePitch",mm[mm.ProjectionPoseRoll=30325]="ProjectionPoseRoll",mm[mm.Attachments=423732329]="Attachments",mm[mm.AttachedFile=24999]="AttachedFile",mm[mm.FileDescription=18046]="FileDescription",mm[mm.FileName=18030]="FileName",mm[mm.FileMediaType=18016]="FileMediaType",mm[mm.FileData=18012]="FileData",mm[mm.FileUID=18094]="FileUID",mm[mm.Chapters=272869232]="Chapters",mm[mm.Tags=307544935]="Tags",mm[mm.Tag=29555]="Tag",mm[mm.Targets=25536]="Targets",mm[mm.TargetTypeValue=26826]="TargetTypeValue",mm[mm.TargetType=25546]="TargetType",mm[mm.TagTrackUID=25541]="TagTrackUID",mm[mm.TagEditionUID=25545]="TagEditionUID",mm[mm.TagChapterUID=25540]="TagChapterUID",mm[mm.TagAttachmentUID=25542]="TagAttachmentUID",mm[mm.SimpleTag=26568]="SimpleTag",mm[mm.TagName=17827]="TagName",mm[mm.TagLanguage=17530]="TagLanguage",mm[mm.TagString=17543]="TagString",mm[mm.TagBinary=17541]="TagBinary",mm[mm.ContentEncodings=28032]="ContentEncodings",mm[mm.ContentEncoding=25152]="ContentEncoding",mm[mm.ContentEncodingOrder=20529]="ContentEncodingOrder",mm[mm.ContentEncodingScope=20530]="ContentEncodingScope",mm[mm.ContentCompression=20532]="ContentCompression",mm[mm.ContentCompAlgo=16980]="ContentCompAlgo",mm[mm.ContentCompSettings=16981]="ContentCompSettings",mm[mm.ContentEncryption=20533]="ContentEncryption"}(RX||(RX={}));RX.EBML,RX.Segment,RX.SeekHead,RX.Info,RX.Cluster,RX.Tracks,RX.Cues,RX.Attachments,RX.Chapters,RX.Tags;const HX=new Uint32Array(256);for(let BO=0;BO<256;BO++){let mm=BO<<24;for(let xm=0;xm<8;xm++)mm=2147483648&mm?mm<<1^79764919:mm<<1;HX[BO]=mm>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const mO=new Uint32Array(256);for(let BO=0;BO<256;BO++){let mm=BO<<24;for(let xm=0;xm<8;xm++)mm=2147483648&mm?mm<<1^79764919:mm<<1;mO[BO]=mm>>>0&4294967295}const xO=mm=>{let xm=4294967295;for(let Qm=0;Qm<mm.length;Qm++){const am=mm[Qm];xm=(xm<<8^mO[xm>>>24^am])>>>0}return xm},QO=new Uint8Array(16);{const mm=Cm(QO);QO[0]=0,mm.setUint16(1,45069,!1),mm.setUint16(3,1,!1),QO[5]=193,QO[6]=0,QO[7]=0,mm.setUint16(8,1,!1),mm.setUint16(10,61440,!1),mm.setUint32(12,xO(QO.subarray(0,12)),!1)}const aO=new Uint8Array(0);class XO{constructor(mm,xm,Qm,am){let Xm=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,Om=arguments.length>5?arguments[5]:void 0,nm=arguments.length>6?arguments[6]:void 0;if(this.data=mm,this.type=xm,this.timestamp=Qm,this.duration=am,this.sequenceNumber=Xm,mm===aO&&void 0===Om)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===Om&&(Om=mm.byteLength),!(mm instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==xm&&"delta"!==xm)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(Qm))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(am)||am<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(Xm))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(Om)||Om<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==nm&&("object"!==typeof nm||!nm))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==nm?.alpha&&!(nm.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==nm?.alphaByteLength&&(!Number.isInteger(nm.alphaByteLength)||nm.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=Om,this.sideData=nm??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===aO}get microsecondTimestamp(){return Math.trunc(yx*this.timestamp)}get microsecondDuration(){return Math.trunc(yx*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:mm,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(mm,xm){if(!(mm instanceof EncodedVideoChunk||mm instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const Qm=new Uint8Array(mm.byteLength);return mm.copyTo(Qm),new XO(Qm,mm.type,mm.timestamp/1e6,(mm.duration??0)/1e6,void 0,void 0,xm)}clone(mm){if(void 0!==mm&&("object"!==typeof mm||null===mm))throw new TypeError("options, when provided, must be an object.");if(void 0!==mm?.data&&!(mm.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==mm?.type&&"key"!==mm.type&&"delta"!==mm.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==mm?.timestamp&&!Number.isFinite(mm.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==mm?.duration&&!Number.isFinite(mm.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==mm?.sequenceNumber&&!Number.isFinite(mm.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==mm?.sideData&&("object"!==typeof mm.sideData||null===mm.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new XO(mm?.data??this.data,mm?.type??this.type,mm?.timestamp??this.timestamp,mm?.duration??this.duration,mm?.sequenceNumber??this.sequenceNumber,this.byteLength,mm?.sideData??this.sideData)}}var OO;!function(mm){mm[mm.PCM=1]="PCM",mm[mm.IEEE_FLOAT=3]="IEEE_FLOAT",mm[mm.ALAW=6]="ALAW",mm[mm.MULAW=7]="MULAW",mm[mm.EXTENSIBLE=65534]="EXTENSIBLE"}(OO||(OO={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let nO=-1/0,gO=-1/0,YO=null;"undefined"!==typeof FinalizationRegistry&&(YO=new FinalizationRegistry((mm=>{const xm=performance.now();"video"===mm.type?(xm-nO>=1e3&&(Gx._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),nO=xm),"undefined"!==typeof VideoFrame&&mm.data instanceof VideoFrame&&mm.data.close()):(xm-gO>=1e3&&(Gx._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),gO=xm),"undefined"!==typeof AudioData&&mm.data instanceof AudioData&&mm.data.close())})));const vO=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(vO);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class cO{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(mm){}close(){if(this._closingPromise)return;const mm=this._connectedTrack;if(!mm)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===mm.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==mm.output.state&&"finalized"!==mm.output.state&&mm.output._muxer.onTrackClose(mm)})()}async _flushOrWaitForOngoingClose(mm){return this._closingPromise??=(async()=>{await this._flushAndClose(mm),this._closed=!0})()}}class KO extends cO{constructor(mm){if(super(),!uQ.includes(mm))throw new TypeError(`Invalid video codec \'${mm}\'. Must be one of: ${uQ.join(", ")}.`);this._codec=mm}}const yO=(mm,xm)=>{if(mm.metadata.hasOnlyKeyPackets&&"key"!==xm.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class eO extends KO{constructor(mm){super(mm)}add(mm,xm){if(!(mm instanceof XO))throw new TypeError("packet must be an EncodedPacket.");if(mm.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==xm&&(!xm||"object"!==typeof xm))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),yO(this._connectedTrack,mm),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,mm,xm)}}class FO extends cO{constructor(mm){if(super(),!JQ.includes(mm))throw new TypeError(`Invalid audio codec \'${mm}\'. Must be one of: ${JQ.join(", ")}.`);this._codec=mm}}class bO extends cO{constructor(mm){if(super(),!AQ.includes(mm))throw new TypeError(`Invalid subtitle codec \'${mm}\'. Must be one of: ${AQ.join(", ")}.`);this._codec=mm}}class VO{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((mm=>uQ.includes(mm)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((mm=>JQ.includes(mm)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((mm=>AQ.includes(mm)))}_codecUnsupportedHint(mm){return""}_isFragmentedIsobmff(){return!1}}class DO extends VO{constructor(){let mm=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!mm||"object"!==typeof mm)throw new TypeError("options must be an object.");if(void 0!==mm.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(mm.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==mm.minimumFragmentDuration&&(!Vx(mm.minimumFragmentDuration)||mm.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==mm.onFtyp&&"function"!==typeof mm.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==mm.onMoov&&"function"!==typeof mm.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==mm.onMdat&&"function"!==typeof mm.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==mm.onMoof&&"function"!==typeof mm.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==mm.metadataFormat&&!["mdir","mdta","udta","auto"].includes(mm.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=mm}getSupportedTrackCounts(){const mm=2**32-1;return{video:{min:0,max:mm},audio:{min:0,max:mm},subtitle:{min:0,max:mm},total:{min:0,max:mm}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(mm){return new CX(mm,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class uO extends DO{constructor(mm){super(mm)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...uQ,...tQ,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...AQ]}_codecUnsupportedHint(mm){return(new tO).getSupportedCodecs().includes(mm)?" Switching to MOV will grant support for this codec.":""}}class PO extends DO{constructor(mm){super(mm)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...uQ,...tQ,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...AQ]}}class tO extends DO{constructor(mm){super(mm)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...uQ,...JQ]}_codecUnsupportedHint(mm){return(new uO).getSupportedCodecs().includes(mm)?" Switching to MP4 will grant support for this codec.":""}}const JO=["video","audio","subtitle"];class AO{constructor(mm,xm,Qm,am,Xm){this.id=mm,this.output=xm,this.type=Qm,this.source=am,this.metadata=Xm}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(mm){if(!(mm instanceof AO))throw new TypeError("other must be an OutputTrack.");if(this===mm)return!1;const xm=ux(this.metadata.group),Qm=ux(mm.metadata.group);for(const am of xm){if(this.type!==mm.type&&Qm.some((mm=>am===mm)))return!0;if(Qm.some((mm=>am._pairedGroups.has(mm))))return!0}return!1}}class ZO extends AO{constructor(mm,xm,Qm,am){super(mm,xm,"video",Qm,am)}}class kO extends AO{constructor(mm,xm,Qm,am){super(mm,xm,"audio",Qm,am)}}class oO extends AO{constructor(mm,xm,Qm,am){super(mm,xm,"subtitle",Qm,am)}}class SO{constructor(){this._pairedGroups=new Set}pairWith(mm){if(!(mm instanceof SO))throw new TypeError("other must be an OutputTrackGroup.");if(this===mm)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(mm),mm._pairedGroups.add(this)}}const TO=mm=>{if(!mm||"object"!==typeof mm)throw new TypeError("metadata must be an object.");if(void 0!==mm.languageCode&&(xm=mm.languageCode,!Kx.test(xm)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var xm;if(void 0!==mm.name&&"string"!==typeof mm.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==mm.disposition&&(mm=>{if(!mm||"object"!==typeof mm)throw new TypeError("disposition must be an object.");if(void 0!==mm.default&&"boolean"!==typeof mm.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==mm.primary&&"boolean"!==typeof mm.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==mm.forced&&"boolean"!==typeof mm.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==mm.original&&"boolean"!==typeof mm.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==mm.commentary&&"boolean"!==typeof mm.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==mm.hearingImpaired&&"boolean"!==typeof mm.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==mm.visuallyImpaired&&"boolean"!==typeof mm.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")})(mm.disposition),void 0!==mm.maximumPacketCount&&(!Number.isInteger(mm.maximumPacketCount)||mm.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==mm.bitrate&&(!Number.isFinite(mm.bitrate)||mm.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==mm.averageBitrate&&(!Number.isFinite(mm.averageBitrate)||mm.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==mm.group&&!(mm.group instanceof SO)&&(!Array.isArray(mm.group)||mm.group.some((mm=>!(mm instanceof SO)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class rO extends Px{get target(){const mm="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(mm);const xm=this._getRootTarget();if(Fx(xm))throw new TypeError(mm);return xm}constructor(mm){if(super(),this.state="pending",this.defaultTrackGroup=new SO,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new Ox,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!mm||"object"!==typeof mm)throw new TypeError("options must be an object.");if(!(mm.format instanceof VO))throw new TypeError("options.format must be an OutputFormat.");if(!(mm.target instanceof IX||mm.target instanceof iX))throw new TypeError("options.target must be a Target or a PathedTarget.");if(mm.target instanceof IX&&this._rememberTarget(mm.target),void 0!==mm.initTarget&&!(mm.initTarget instanceof IX)&&"function"!==typeof mm.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==mm.onFinalize&&"function"!==typeof mm.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=mm.format,this._target=mm.target,this._onFinalize=mm.onFinalize??null,this._initTarget=mm.initTarget??null,this._initTarget instanceof IX&&this._rememberTarget(this._initTarget),this._muxer=mm.format._createMuxer(this)}_getTargetValidated(mm){Em(this._target instanceof iX);const xm=this._target.getTarget(mm),Qm=mm=>{if(!(mm instanceof IX))throw new TypeError("getTarget must return a Target.");return mm};return Fx(xm)?xm.then(Qm):Qm(xm)}async _getTarget(mm){Em(this._target instanceof iX);const xm=await this._getTargetValidated(mm);return this._emit("target",{target:xm,request:mm,isRoot:mm.isRoot}),"canceled"===this.state?await xm._close():this._rememberTarget(xm),xm}_rememberTarget(mm){this._unfinalizedTargets.add(mm),mm.on("finalized",(()=>this._unfinalizedTargets.delete(mm)),{once:!0})}async _getInitTarget(){if(Em(null!==this._initTarget),this._initTarget instanceof IX)return this._initTarget;const mm=await this._initTarget();return"canceled"===this.state?await mm._close():this._rememberTarget(mm),mm}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof IX)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const mm={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},xm=this._getTargetValidated(mm),Qm=xm=>("canceled"===this.state?xm._close():this._rememberTarget(xm),this._emit("target",{target:xm,request:mm,isRoot:!0}),this._rootTarget=xm,xm);return Fx(xm)?this._rootTargetPromise=xm.then(Qm):Qm(xm)}_getRootWriter(mm){return this._rootWriterPromise??=(async()=>{const xm=await this._getRootTarget(),Qm=new wX(xm,"boolean"===typeof mm?mm:mm(xm));return Qm.start(),Qm})()}addVideoTrack(mm){let xm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(mm instanceof KO))throw new TypeError("source must be a VideoSource.");if(TO(xm),void 0!==xm.rotation&&![0,90,180,270].includes(xm.rotation))throw new TypeError(`Invalid video rotation: ${xm.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==xm.flip&&"boolean"!==typeof xm.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==xm.transformationMatrix&&(!Array.isArray(xm.transformationMatrix)||9!==xm.transformationMatrix.length||!xm.transformationMatrix.every((mm=>Number.isFinite(mm)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==xm.frameRate&&(!Number.isFinite(xm.frameRate)||xm.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${xm.frameRate}. Must be a positive number.`);if(void 0!==xm.hasOnlyKeyPackets&&"boolean"!==typeof xm.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==xm.canBeTransparent&&"boolean"!==typeof xm.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==xm.decoderConfig&&NQ({decoderConfig:xm.decoderConfig},mm._codec),void 0!==xm.primingPacket){if(!(xm.primingPacket instanceof XO))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===xm.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Qm={...xm};return Qm.group??=this.defaultTrackGroup,this._addTrack(new ZO(this.tracks.length+1,this,mm,Qm))}addAudioTrack(mm){let xm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(mm instanceof FO))throw new TypeError("source must be an AudioSource.");if(TO(xm),void 0!==xm.decoderConfig&&IQ({decoderConfig:xm.decoderConfig},mm._codec),void 0!==xm.primingPacket){if(!(xm.primingPacket instanceof XO))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===xm.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const Qm={...xm};return Qm.group??=this.defaultTrackGroup,this._addTrack(new kO(this.tracks.length+1,this,mm,Qm))}addSubtitleTrack(mm){let xm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(mm instanceof bO))throw new TypeError("source must be a SubtitleSource.");TO(xm);const Qm={...xm};return Qm.group??=this.defaultTrackGroup,this._addTrack(new oO(this.tracks.length+1,this,mm,Qm))}setMetadataTags(mm){if((mm=>{if(!mm||"object"!==typeof mm)throw new TypeError("tags must be an object.");if(void 0!==mm.title&&"string"!==typeof mm.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==mm.description&&"string"!==typeof mm.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==mm.artist&&"string"!==typeof mm.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==mm.album&&"string"!==typeof mm.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==mm.albumArtist&&"string"!==typeof mm.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==mm.trackNumber&&(!Number.isInteger(mm.trackNumber)||mm.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==mm.tracksTotal&&(!Number.isInteger(mm.tracksTotal)||mm.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==mm.discNumber&&(!Number.isInteger(mm.discNumber)||mm.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==mm.discsTotal&&(!Number.isInteger(mm.discsTotal)||mm.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==mm.genre&&"string"!==typeof mm.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==mm.date&&(!(mm.date instanceof Date)||Number.isNaN(mm.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==mm.beatsPerMinute&&(!Number.isInteger(mm.beatsPerMinute)||mm.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==mm.lyrics&&"string"!==typeof mm.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==mm.images){if(!Array.isArray(mm.images))throw new TypeError("tags.images, when provided, must be an array.");for(const xm of mm.images){if(!xm||"object"!==typeof xm)throw new TypeError("Each image in tags.images must be an object.");if(!(xm.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof xm.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(xm.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==mm.comment&&"string"!==typeof mm.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==mm.raw){if(!mm.raw||"object"!==typeof mm.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const xm of Object.values(mm.raw))if(null!==xm&&"string"!==typeof xm&&(!Array.isArray(xm)||!xm.every((mm=>"string"===typeof mm)))&&!(xm instanceof Uint8Array)&&!(xm instanceof Jx)&&!(xm instanceof Ax)&&!tx(xm))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}})(mm),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=mm}_addTrack(mm){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(mm.source._connectedTrack)throw new Error("Source is already used for a track.");const xm=this.format.getSupportedTrackCounts(),Qm=this.tracks.reduce(((xm,Qm)=>xm+(Qm.type===mm.type?1:0)),0),am=xm[mm.type].max;if(Qm===am)throw new Error(0===am?`${this.format._name} does not support ${mm.type} tracks.`:`${this.format._name} does not support more than ${am} ${mm.type} track`+(1===am?"":"s")+".");const Xm=xm.total.max;if(this.tracks.length===Xm)throw new Error(`${this.format._name} does not support more than ${Xm} tracks`+(1===Xm?"":"s")+" in total.");if(mm.isVideoTrack()){const xm=this.format.getSupportedVideoCodecs();if(0===xm.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(mm.source._codec));if(!xm.includes(mm.source._codec))throw new Error(`Codec \'${mm.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${xm.map((mm=>`\'${mm}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(mm.source._codec))}else if(mm.isAudioTrack()){const xm=this.format.getSupportedAudioCodecs();if(0===xm.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(mm.source._codec));if(!xm.includes(mm.source._codec))throw new Error(`Codec \'${mm.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${xm.map((mm=>`\'${mm}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(mm.source._codec))}else if(mm.isSubtitleTrack()){const xm=this.format.getSupportedSubtitleCodecs();if(0===xm.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(mm.source._codec));if(!xm.includes(mm.source._codec))throw new Error(`Codec \'${mm.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${xm.map((mm=>`\'${mm}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(mm.source._codec))}return this.tracks.push(mm),mm.source._connectedTrack=mm,mm}hasEnoughTracks(){const mm=this.format.getSupportedTrackCounts();for(const Qm of JO){if(this.tracks.reduce(((mm,xm)=>mm+(xm.type===Qm?1:0)),0)<mm[Qm].min)return!1}const xm=mm.total.min;return!(this.tracks.length<xm)}async start(){const mm=this.format.getSupportedTrackCounts();for(const Qm of JO){const xm=this.tracks.reduce(((mm,xm)=>mm+(xm.type===Qm?1:0)),0),am=mm[Qm].min;if(xm<am)throw new Error(am===mm[Qm].max?`${this.format._name} requires exactly ${am} ${Qm} track${1===am?"":"s"}.`:`${this.format._name} requires at least ${am} ${Qm} track${1===am?"":"s"}.`)}const xm=mm.total.min;if(this.tracks.length<xm)throw new Error(xm===mm.total.max?`${this.format._name} requires exactly ${xm} track`+(1===xm?"":"s")+".":`${this.format._name} requires at least ${xm} track`+(1===xm?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(Gx._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const mm=this._mutex.acquire();try{await this._muxer.start();const mm=this.tracks.map((mm=>mm.source._start()));await Promise.all(mm)}finally{(await mm)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const mm=await this._mutex.acquire();try{const mm=this.tracks.map((mm=>mm.source._flushOrWaitForOngoingClose(!0)));await Promise.all(mm),await Promise.all([...this._unfinalizedTargets].map((mm=>mm._close()))),this._unfinalizedTargets.clear()}finally{mm()}})():void("finalized"===this.state&&Gx._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(Gx._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const mm=await this._mutex.acquire();try{const mm=this.tracks.map((mm=>mm.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(mm),await this._muxer.finalize(),this._rootWriterPromise){const mm=await this._rootWriterPromise;mm.finalized||(await mm.flush(),await mm.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(xm){throw this.state="canceled",xm}finally{await Promise.all([...this._unfinalizedTargets].map((mm=>mm._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),mm()}})()}}class dO{constructor(mm,xm,Qm,am,Xm){this.frameDurationS=Qm,this.onFragment=Xm,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=xm,this.lastTimestampUs=xm;const Om=mm=>{this.boxes.push(mm)};this.output=new rO({format:new uO({fastStart:"fragmented",minimumFragmentDuration:am,onFtyp:Om,onMoov:Om,onMoof:Om,onMdat:mm=>{Om(mm),this.fragmentDone()}}),target:new lX}),this.source=new eO(mm),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(mm,xm){const Qm=new Uint8Array(mm.byteLength);mm.copyTo(Qm),this.addData(Qm,mm.type,mm.timestamp,xm)}addData(mm,xm,Qm,am){const Xm=new XO(mm,xm,(Qm-this.firstTimestampUs)/1e6,this.frameDurationS),Om=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,Qm),this.pending=this.pending.then((()=>(this.addingTimestampUs=Qm,this.source.add(Xm,Om?{decoderConfig:am}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var mm;const xm=sO(this.boxes);this.boxes=[],this.onFragment({bytes:xm,endUs:null!==(mm=this.addingTimestampUs)&&void 0!==mm?mm:this.lastTimestampUs+1e6*this.frameDurationS})}}function sO(mm){const xm=new Uint8Array(mm.reduce(((mm,xm)=>mm+xm.byteLength),0));let Qm=0;for(const am of mm)xm.set(am,Qm),Qm+=am.byteLength;return xm}class GO{constructor(mm,xm,Qm,am){this.plan=mm,this.emit=Qm,this.onSlotsLow=am,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=xm}get partCount(){return this.nextIndex}addFragment(mm){let{bytes:xm,endUs:Qm}=mm;this.pendingBytes>0&&this.pendingBytes+xm.byteLength>this.plan.maxBytes&&this.emitPending();let am=0;for(;xm.byteLength-am>this.plan.maxBytes-this.pendingBytes;){const mm=this.plan.maxBytes-this.pendingBytes;this.hold(xm.subarray(am,am+mm)),am+=mm,this.emitPending()}this.hold(xm.subarray(am)),this.completeUntilUs=Qm,Qm-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(mm){this.pending.push(mm),this.pendingBytes+=mm.byteLength}emitPending(){var mm;const xm=sO(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(mm=this.completeUntilUs)&&void 0!==mm?mm:this.partStartUs,this.emit({index:this.nextIndex++,bytes:xm,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}class fO{constructor(mm,xm,Qm,am){let Xm=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,nm=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=mm,this.partPlan=xm,this.post=Qm,this.onSegmentEncoded=am,this.journal=Xm,this.onMuxFailed=nm,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new Om,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(mm){this.clock.noteArrival(mm)}recordingMs(mm){return this.clock.recordingMs(mm)}requestCut(){this.cutRequested=!0}needsKeyFrame(mm){const xm=null===this.segment?0:(mm-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||xm>=this.segmentDurationMs))&&(this.pendingCutUs=mm);const Qm=this.keyFrameMissed||this.pendingCutUs===mm;return this.cutRequested=!1,this.keyFrameMissed=!1,Qm}onChunk(mm,xm,Qm){if(null!==xm&&void 0!==xm&&xm.decoderConfig&&(this.decoderConfig=xm.decoderConfig),null!==this.pendingCutUs&&mm.timestamp>=this.pendingCutUs){if("key"!==mm.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(mm.timestamp,Qm),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const am=this.segment;if(null===am.journalHeader)return am.mp4.add(mm,this.decoderConfig),mm.byteLength;const Xm=new Uint8Array(mm.byteLength);return mm.copyTo(Xm),am.mp4.addData(Xm,mm.type,mm.timestamp,this.decoderConfig),am.chunkTimestampsUs.push(mm.timestamp),am.unjournaled.push({recordingId:am.journalHeader.recordingId,segmentId:am.journalId,index:am.chunkCount++,timestampUs:mm.timestamp,key:"key"===mm.type,data:Xm}),performance.now()-am.lastJournalMs>=250&&this.journalChunks(am),mm.byteLength}openSegment(mm,xm){const Qm=this.nextJournalId++,am=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:Qm,containerCodec:xm.containerCodec,codec:xm.codec,width:xm.width,height:xm.height,fps:xm.fps,decoderConfig:this.decoderConfig,firstTimestampUs:mm,epochOffsetMs:this.clock.epochOffsetMs}:null,Xm=[],Om=new GO(this.partPlan,mm,(Om=>{this.postPart(Qm,xm,mm,Om,null===am?null:Xm)}),(()=>{var mm;(null===(mm=this.segment)||void 0===mm?void 0:mm.journalId)===Qm&&this.requestCut()})),nm=this.partPlan.keyframeIntervalMs/1e3*.9,gm=new dO(xm.containerCodec,mm,1/xm.fps,nm,(mm=>{Om.addFragment(mm)}));return this.post({type:"videoSegmentOpened",journalId:Qm}),{mp4:gm,parts:Om,format:xm,journalId:Qm,journalHeader:am,unjournaled:[],chunkTimestampsUs:Xm,chunkCount:0,lastJournalMs:performance.now()}}postPart(mm,xm,Qm,am,Xm){const{width:Om,height:nm,codec:gm,fps:Ym}=xm,{startMs:cm}=function(mm,xm,Qm,am){const Xm=mm/1e3+Qm;return{startMs:Xm,endMs:Xm+xm/1e3+1e3/am}}(Qm,0,this.clock.epochOffsetMs,Ym),{completeUntilUs:Km}=am,ym=null===Km?cm:this.recordingMs(Km),em=am.bytes.buffer,Fm=null===Xm||null===Km?null:function(mm,xm){let Qm=0,am=mm.length;for(;Qm<am;){const Xm=Qm+am>>1;mm[Xm]<xm?Qm=Xm+1:am=Xm}return Qm}(Xm,Km);this.post({type:"videoPart",journalId:mm,index:am.index,bytes:em,meta:{startMs:cm,endMs:ym,width:Om,height:nm,codec:gm},completeUntilUs:Km,completeUntilIndex:Fm},[em])}journalChunks(mm){const xm=mm.journalHeader;null!==this.journal&&null!==xm&&0!==mm.unjournaled.length&&(xm.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...xm},mm.unjournaled),mm.unjournaled=[],mm.lastJournalMs=performance.now())}closeSegment(mm){const xm=this.segment;this.segment=null,this.pendingCutUs=null,null!==xm&&(mm&&this.onSegmentEncoded(),this.journalChunks(xm),this.finishing=this.finishing.then((async()=>{let mm=null;try{await xm.mp4.finish()}catch(Qm){mm=Qm}xm.parts.finish(),this.post({type:"videoSegmentClosed",journalId:xm.journalId,parts:xm.parts.partCount}),null!==mm&&(console.error("Failed to finish a session replay video segment.",mm),this.onMuxFailed(mm instanceof Error?mm.message:String(mm)))})).catch((mm=>{console.error("Failed to close a session replay video segment.",mm)})))}whenFinished(){return this.finishing}}function hO(mm,xm){return null!==mm&&xm>=mm}class UO{constructor(mm,xm,Qm,am,Xm){let Om=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=mm,this.cssSize=Qm,this.post=am,this.encoderPreference=Xm,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new Im,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new Tm(function(mm){const xm=om.map((xm=>Sm(mm,xm)));let Qm=xm.length-1;for(;Qm>0&&xm[Qm].maxFps===xm[Qm-1].maxFps&&xm[Qm].maxMacroblocks===xm[Qm-1].maxMacroblocks;)Qm--;return Qm}(mm)),this.limiter=new fm(mm.maxFps),this.captureFps=mm.maxFps,this.segmenter=new fO(mm.segmentDurationMs,xm,am,(()=>{this.encoderFailures=0}),Om,(mm=>{this.stopVideo(`Muxer failed: ${mm}`)})),this.still=new Fm(am),this.stats=this.emptyStats()}handleFrame(mm,xm,Qm){const am=performance.now();try{this.stats.deliveredFrames++;const Xm=mm.timestamp/1e3;if(this.segmenter.noteFrameArrival(Xm),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(Xm))return void this.stats.droppedForFpsCap++;if(this.still.offer(mm,this.segmenter.recordingMs(mm.timestamp)),null===Qm)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(xm),this.noteCaptureFps(Qm,am),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(hO(this.rebuildDueMs,am)||hO(this.fpsRebuildDueMs,am)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=hO(this.rebuildDueMs,am)?null:this.rebuildDueMs,this.fpsRebuildDueMs=hO(this.fpsRebuildDueMs,am)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,mm)}finally{mm.close();const xm=performance.now()-am;this.stats.workerBusyMs+=xm,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,xm),this.maybePostStats(am)}}resize(mm){0!==mm.width&&0!==mm.height&&(this.cssSize=mm,this.scheduleRebuildIfSizeChanged())}updateHealth(mm,xm){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const Qm=this.quality.getLevelIndex(),am=this.levelLimits().maxMacroblocks,Xm=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:mm,pingMs:xm});if(this.backpressureDropsSinceHealth=0,Xm){const{maxFps:mm,maxMacroblocks:xm}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:mm,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(mm),this.quality.getLevelIndex()<Qm?this.rebuildDueMs=performance.now()+2e3:(null===this.active||xm!==am||mm<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(mm){return this.hidden=mm,mm?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(mm){this.suspended=!0;const xm=this.operations.then(mm).catch((mm=>{console.error("Session replay encoder operation failed.",mm)})).finally((()=>{this.operations===xm&&(this.suspended=!1)}));return this.operations=xm,xm}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var mm;null===(mm=this.active)||void 0===mm||mm.encoder.close(),this.active=null}async drainAndCloseSegment(){const mm=this.active;null===mm||await async function(mm,xm){let Qm;const am=new Promise((mm=>{Qm=setTimeout((()=>{mm(!1)}),xm)}));try{return await Promise.race([mm.then((()=>!0)),am])}finally{clearTimeout(Qm)}}(mm.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(mm,"flush timed out")}encode(mm,xm){const Qm=this.segmenter.needsKeyFrame(xm.timestamp)||xm.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;Qm&&(this.lastKeyframeUs=xm.timestamp);const am=this.scaleToEncoder(mm,xm);try{mm.encoder.encode(am,{keyFrame:Qm})}catch(Xm){return void(Xm instanceof DOMException&&("InvalidStateError"===Xm.name||"EncodingError"===Xm.name)?this.failEncoder(mm,Xm.message):++this.refusedFrames>=30?this.failEncoder(mm,`refused 30 frames in a row: ${String(Xm)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",Xm))}finally{am!==xm&&am.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(mm,xm){let Qm=xm;if(!this.scalerFailed)try{Qm=this.scaler.scale(xm,mm.size)}catch(am){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",am)}return Qm.displayWidth===mm.size.width&&Qm.displayHeight===mm.size.height||(mm.sentMismatchedFrame=!0),Qm}onEncoderOutput(mm,xm,Qm){const am=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(mm,xm,{containerCodec:Qm.candidate.containerCodec,codec:Qm.candidate.config.codec,width:Qm.size.width,height:Qm.size.height,fps:Qm.fps}),this.stats.workerBusyMs+=performance.now()-am}noteBackingSize(mm){null!==this.backingSize&&rm(this.backingSize,mm)||(this.backingSize=mm,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(mm,xm){this.captureFps=mm,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=xm+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(mm){return!rm(mm.size,this.targetSize())||mm.maxMacroblocks!==this.levelLimits().maxMacroblocks||mm.fps!==this.encodeFps()}targetSize(){var mm;return function(mm,xm,Qm){const am=xm.width*xm.height<mm.width*mm.height?xm:mm;let Xm=dm(Math.max(am.width,64)),Om=dm(Math.max(am.height,64));if(sm({width:Xm,height:Om})>Qm){const mm=Xm,xm=Om;for(Xm=dm(Xm*Math.sqrt(16*Qm*16/(Xm*Om))),Om=dm(Xm*xm/mm);sm({width:Xm,height:Om})>Qm;)Xm-=2,Om=dm(Xm*xm/mm)}return{width:Xm,height:Om}}(this.cssSize,null!==(mm=this.backingSize)&&void 0!==mm?mm:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||rm(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const mm=performance.now(),xm=this.encodeFps(),Qm=this.targetSize(),{maxMacroblocks:am}=this.levelLimits(),Xm=am/this.config.maxMacroblocks,Om=function(mm){const xm={width:mm.width,height:mm.height,bitrate:mm.bitrate,framerate:mm.maxFps},Qm=[],am=[mm.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],Xm=mm.preferQualityLatency?wm:Nm;for(const Om of am)for(const mm of hm)for(const am of Um)for(const nm of Xm)Qm.push({config:{...xm,codec:mm,hardwareAcceleration:Om,bitrateMode:am,latencyMode:nm,avc:{format:"avc"}},containerCodec:"avc"});return Qm.push({config:{...xm,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),Qm}({...Qm,bitrate:Math.round(Gm(this.config,Qm,Xm)*xm/this.config.maxFps),maxFps:xm,...this.encoderPreference});let nm=null,gm=0;for(let ym=this.firstViableCandidate;ym<Om.length&&null===nm;ym++){const mm=await VideoEncoder.isConfigSupported(Om[ym].config).catch((mm=>(console.warn("VideoEncoder.isConfigSupported threw.",Om[ym].config,mm),null)));null!==mm&&void 0!==mm&&mm.supported&&(nm=Om[ym],gm=ym,this.firstViableCandidate=ym)}if(null===nm)return void this.markUnavailable(`No supported encoder config at ${Qm.width}x${Qm.height}`);const Ym=new VideoEncoder({output:(mm,xm)=>{this.onEncoderOutput(mm,xm,cm)},error:mm=>{this.failEncoder(cm,mm.message)}}),cm={encoder:Ym,candidates:Om,candidateIndex:gm,candidate:nm,size:Qm,fps:xm,maxMacroblocks:am,sentMismatchedFrame:!1};this.active=cm,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=hO(this.rebuildDueMs,mm)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{Ym.configure(nm.config)}catch(Km){return void this.failEncoder(cm,Km instanceof Error?Km.message:String(Km))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return Sm(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(mm,xm){console.error("Session replay encoder failed.",mm.candidate.config,xm),this.active===mm&&(this.active=null,"closed"!==mm.encoder.state&&mm.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=function(mm,xm,Qm){var am;let Xm=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const Om=null===(am=mm[xm])||void 0===am?void 0:am.config.hardwareAcceleration;if(!("prefer-hardware"===Om&&Qm||"no-preference"!==Om&&Xm))return xm+1;for(let nm=xm+1;nm<mm.length;nm++)if(mm[nm].config.hardwareAcceleration!==Om)return nm;return mm.length}(mm.candidates,mm.candidateIndex,mm.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${xm}`))}stopVideo(mm){if(this.unavailable)return;const xm=this.active;this.active=null,null!==xm&&"closed"!==xm.encoder.state&&xm.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(mm)}markUnavailable(mm){console.warn(`Session replay video stopped: ${mm}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:mm})}))}maybePostStats(mm){var xm,Qm,am,Xm;const Om=mm-this.statsWindowStartMs;if(Om<5e3)return;const nm=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:Om,qualityLevel:this.quality.getLevelIndex(),codec:null!==(xm=null===nm||void 0===nm?void 0:nm.candidate.config.codec)&&void 0!==xm?xm:null,hardwareAcceleration:null!==(Qm=null===nm||void 0===nm?void 0:nm.candidate.config.hardwareAcceleration)&&void 0!==Qm?Qm:null,encodeWidth:null!==(am=null===nm||void 0===nm?void 0:nm.size.width)&&void 0!==am?am:0,encodeHeight:null!==(Xm=null===nm||void 0===nm?void 0:nm.size.height)&&void 0!==Xm?Xm:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=mm}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let NO=null,wO=null,IO=0;function EO(mm){let xm=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(mm,{transfer:xm})}self.onmessage=mm=>{const xm=mm.data;if("stillsInit"!==xm.type)if(null===wO)switch(xm.type){case"init":NO=new UO(xm.videoConfig,xm.partPlan,xm.cssSize,EO,xm.encoderPreference,xm.journalRecordingId&&Zm.supported?{recordingId:xm.journalRecordingId,journal:new Zm}:null);break;case"frame":if(null===NO){console.warn("Session replay video worker got a frame before its pipeline started"),xm.image.close();break}!function(mm,xm,Qm,am,Xm){if(xm instanceof VideoFrame)return void mm.handleFrame(xm,am,Xm);let Om;try{Om=new VideoFrame(xm,{timestamp:Qm})}catch(nm){return 0===IO++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",nm),void(30===IO&&mm.stopVideo(`Bitmap frames keep failing: ${nm instanceof Error?nm.message:String(nm)}`))}finally{xm.close()}IO=0,mm.handleFrame(Om,am,Xm)}(NO,xm.image,xm.timestampUs,xm.NO,xm.captureFps);break;case"resize":NO.resize(xm.cssSize);break;case"health":NO.updateHealth(xm.gameFps,xm.pingMs);break;case"hidden":NO.setHidden(xm.hidden);break;case"flush":NO.flushSegment();break;case"cut":NO.cutAtNextFrame();break;case"gameJoined":NO.gameJoined()}else!function(mm,xm){switch(xm.type){case"frame":xm.image instanceof ImageBitmap?mm.handleFrame(xm.image,xm.timestampUs,xm.captureFps):xm.image.close();break;case"hidden":mm.setHidden(xm.hidden);break;case"flush":case"cut":case"gameJoined":mm.flush()}}(wO,xm);else wO=new Vm(xm.plan,EO)}})();', "Worker", void 0, Qm.p + "sessionReplayVideo.worker.8c370365.worker.js")
    }

    function Kx(mm) {
      return Math.max(2, 2 * Math.floor(mm / 2))
    }

    function yx(mm) {
      return Math.ceil(mm.width / 16) * Math.ceil(mm.height / 16)
    }
    class ex {
      constructor(mm) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / mm
      }
      setMaxFps(mm) {
        const xm = 1e3 / mm;
        this.nextDueMs += xm - this.intervalMs, this.intervalMs = xm
      }
      shouldKeep(mm) {
        return !(mm < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = mm - this.nextDueMs > this.intervalMs ? mm + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class Fx {
      constructor(mm, xm, Qm) {
        this.budgetMsPerSecond = mm, this.minFps = xm, this.smoothedCostMs = Qm
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(mm) {
        const xm = this.paused ? .5 : .05;
        this.smoothedCostMs += (mm - this.smoothedCostMs) * xm
      }
      maxFps(mm) {
        return this.paused ? .1 : Math.min(mm, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }
    class bx {
      static isSupported() {
        const mm = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== mm && "requestFrame" in mm.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(mm, xm, Qm) {
        this.onFrame = xm, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = mm.captureStream(0);
        const am = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in am ? am : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Qm), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const mm of this.stream.getTracks()) mm.stop();
        this.video.srcObject = null
      }
    }
    class Vx {
      constructor(mm, xm, Qm, am, Xm) {
        this.worker = mm, this.grab = am, this.events = Xm, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = Qm.msPerSecond, this.frameCostFloorMs = Qm.frameCostFloorMs, this.budget = new Fx(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = xm, this.captureFps = this.budgetedFps(), this.frameLimiter = new ex(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(mm) {
        if (this.stop(), this.render = mm, "stream" === this.grab.path) {
          const xm = new bx(mm.canvas, (mm => {
            this.onStreamFrame(mm)
          }), (mm => {
            this.stream === xm && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${mm instanceof Error?mm.message:String(mm)}`))
          }));
          this.stream = xm
        }
      }
      stop() {
        var mm;
        this.render = null, this.pendingGrab = null, null === (mm = this.stream) || void 0 === mm || mm.close(), this.stream = null
      }
      setMaxFps(mm) {
        this.wantedFps = mm, this.applyFps()
      }
      onAfterRender() {
        const mm = performance.timeOrigin + performance.now(),
          xm = this.render;
        if (null === xm) return;
        const Qm = performance.now();
        if (null !== this.pendingGrab) {
          if (Qm - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(mm)) return;
        const am = {
          startMs: Qm,
          timestampUs: Math.round(1e3 * mm),
          NO: {
            width: xm.canvas.width,
            height: xm.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, am) : "bitmap" === this.grab.path ? this.grabBitmap(xm.canvas, am) : this.grabVideoFrame(xm.canvas, am)
      }
      requestStreamFrame(mm, xm) {
        this.pendingGrab = xm;
        try {
          mm.request()
        } catch (Qm) {
          return this.pendingGrab = null, void this.grabFailed(Qm)
        }
        xm.syncMs = performance.now() - xm.startMs
      }
      grabVideoFrame(mm, xm) {
        let Qm;
        try {
          Qm = new VideoFrame(mm, {
            timestamp: xm.timestampUs
          })
        } catch (am) {
          return void this.grabFailed(am)
        }
        this.deliver(Qm, xm), this.recordCost(Math.max(2 * (performance.now() - xm.startMs), this.frameCostFloorMs))
      }
      grabBitmap(mm, xm) {
        const Qm = this.grab.cssSize(),
          am = function(mm, xm, Qm) {
            const am = xm.width * xm.height < mm.width * mm.height ? xm : mm;
            let Xm = Kx(Math.max(am.width, 64)),
              Om = Kx(Math.max(am.height, 64));
            if (yx({
                width: Xm,
                height: Om
              }) > Qm) {
              const mm = Xm,
                xm = Om;
              for (Xm = Kx(Xm * Math.sqrt(16 * Qm * 16 / (Xm * Om))), Om = Kx(Xm * xm / mm); yx({
                  width: Xm,
                  height: Om
                }) > Qm;) Xm -= 2, Om = Kx(Xm * xm / mm)
            }
            return {
              width: Xm,
              height: Om
            }
          }(0 === Qm.width ? xm.NO : Qm, xm.NO, this.grab.maxMacroblocks);
        this.pendingGrab = xm, createImageBitmap(mm, {
          resizeWidth: am.width,
          resizeHeight: am.height,
          resizeQuality: "low"
        }).then((mm => {
          this.pendingGrab === xm ? (this.pendingGrab = null, this.deliverMeasured(mm, xm)) : mm.close()
        }), (mm => {
          this.pendingGrab === xm && (this.pendingGrab = null, this.grabFailed(mm))
        })), xm.syncMs = performance.now() - xm.startMs
      }
      onStreamFrame(mm) {
        const xm = this.pendingGrab;
        if (null === xm) return;
        this.pendingGrab = null;
        const Qm = performance.now();
        let am;
        try {
          am = new VideoFrame(mm, {
            timestamp: xm.timestampUs
          })
        } catch (Xm) {
          return void this.grabFailed(Xm)
        }
        xm.syncMs += performance.now() - Qm, this.deliverMeasured(am, xm)
      }
      deliverMeasured(mm, xm) {
        const Qm = performance.now();
        this.deliver(mm, xm), this.recordCost(Math.max(xm.syncMs + performance.now() - Qm, this.frameCostFloorMs))
      }
      deliver(mm, xm) {
        const Qm = {
          type: "frame",
          image: mm,
          timestampUs: xm.timestampUs,
          NO: xm.NO,
          captureFps: xm.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(Qm, [mm])
        } catch (am) {
          return mm.close(), void this.grabFailed(am)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(mm) {
        this.budget.record(mm), this.applyFps()
      }
      grabFailed(mm) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", mm);
        !(mm instanceof DOMException && "InvalidStateError" === mm.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${mm instanceof Error?mm.message:String(mm)}`))
      }
      applyFps() {
        const mm = this.budgetedFps();
        if (mm === this.captureFps) return;
        this.captureFps = mm, this.frameLimiter.setMaxFps(mm);
        const xm = this.budgetMsPerSecond > 0 && this.budget.paused;
        xm !== this.paused && (this.paused = xm, this.events.pausedChanged(xm, this.budget.averageCostMs), xm && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var Dx = Qm(1588);
    class ux {
      constructor(mm) {
        this.events = mm, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var mm;
        const xm = (0, Dx.vb)().gameRender();
        if (null === xm || xm.canvas === this.canvas) return xm;
        const Qm = null !== this.canvas;
        return this.canvas = xm.canvas, this.observe(xm.canvas, null !== (mm = xm.contextEvents) && void 0 !== mm ? mm : xm.canvas), Qm ? this.events.onCanvasSwapped(xm) : this.events.onFirstCanvas(xm), xm
      }
      stop() {
        var mm, xm;
        null === (mm = this.resizeObserver) || void 0 === mm || mm.disconnect(), null === (xm = this.listeners) || void 0 === xm || xm.abort()
      }
      observe(mm, xm) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: Qm
        } = this.listeners;
        xm.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: Qm
        }), xm.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: Qm
        });
        const am = mm.getBoundingClientRect();
        this.size = {
          width: Math.round(am.width),
          height: Math.round(am.height)
        }, this.resizeObserver = new ResizeObserver((mm => {
          const xm = mm[mm.length - 1].contentRect,
            Qm = {
              width: Math.round(xm.width),
              height: Math.round(xm.height)
            };
          0 !== Qm.width && 0 !== Qm.height && (this.size = Qm, this.events.onResized(Qm))
        })), this.resizeObserver.observe(mm)
      }
    }
    const Px = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      tx = 12e4;
    class Jx extends Error {
      constructor(mm, xm) {
        super(xm), this.reason = mm
      }
    }
    class Ax {
      constructor(mm, xm, Qm, am, Xm) {
        this.access = mm, this.uploadToken = xm, this.transport = Qm, this.callbacks = am, this.options = Xm, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(mm) {
        return this.segments.has(mm)
      }
      open(mm, xm) {
        this.segments.set(mm, {
          journalId: mm,
          sequence: xm,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(mm, xm) {
        const Qm = this.segments.get(mm);
        if (void 0 !== Qm) {
          Qm.parts.push(xm), Qm.bytes += xm.bytes.byteLength, !Qm.cut && null === Qm.totalParts && Qm.bytes > this.options.maxHeldBytes / 2 && (Qm.cut = !0, this.callbacks.cut());
          for (const mm of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(mm, "byteCap"), this.downUntilMs = this.options.nowMs() + tx
          }
          this.pump()
        }
      }
      close(mm, xm) {
        const Qm = this.segments.get(mm);
        void 0 !== Qm && (Qm.totalParts = xm, this.pump())
      }
      forget(mm) {
        this.segments.delete(mm)
      }
      releaseAll() {
        for (const mm of this.segments.values()) mm.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: mm.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let mm = 0;
        for (const xm of this.segments.values()) mm += xm.bytes;
        return mm
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let xm = this.nextWork(); null !== xm; xm = this.nextWork()) try {
            await this.advance(xm)
          } catch (mm) {
            const Qm = mm instanceof Jx ? mm.reason : "unreachable",
              am = "unreachable" === Qm || "refused" === Qm;
            console.warn(`Session replay part joiner failed on video segment ${xm.sequence}; uploading ${am?"every held segment":"it"} straight to storage.`, mm), "unreachable" === Qm && (this.downUntilMs = this.options.nowMs() + tx);
            for (const Xm of am ? [...this.segments.values()] : [xm]) this.handBack(Xm, Qm)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const mm of this.segments.values())
          if (mm.sentParts < mm.parts.length || mm.totalParts === mm.parts.length) return mm;
        return null
      }
      async advance(mm) {
        if (mm.sentParts < mm.parts.length) return this.expectHeld(await this.sendPart(mm, mm.parts[mm.sentParts])), void mm.sentParts++;
        for (let xm = 0; this.owns(mm.journalId); xm++) {
          const Qm = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: mm.sequence,
            parts: mm.parts.length
          })));
          if (!this.owns(mm.journalId)) return;
          if ("stored" === Qm.outcome && Qm.stored.parts === mm.parts.length) return this.segments.delete(mm.journalId), void this.callbacks.stored(mm.journalId, mm.sequence, Qm.stored);
          if ("missing" !== Qm.outcome || xm >= 2) throw this.failure(Qm);
          for (const xm of Qm.parts) {
            if (!this.owns(mm.journalId)) return;
            const Qm = mm.parts[xm];
            if (void 0 === Qm) throw new Jx("missing", `the joiner asked for part ${xm} of ${mm.parts.length}`);
            this.expectHeld(await this.sendPart(mm, Qm))
          }
        }
      }
      sendPart(mm, xm) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: mm.sequence,
          index: xm.index,
          meta: {
            ...xm.meta,
            startMs: Math.round(xm.meta.startMs),
            endMs: Math.round(xm.meta.endMs)
          },
          completeUntilUs: xm.completeUntilUs
        }, xm.bytes)))
      }
      expectHeld(mm) {
        if ("buffered" !== mm.outcome) throw this.failure(mm)
      }
      failure(mm) {
        if ("refused" === mm.outcome) return this.refused = !0, new Jx("refused", `refused: ${mm.reason}`);
        const xm = "stored" === mm.outcome ? "shortStored" : "missing" === mm.outcome ? "missing" : "closed";
        return new Jx(xm, `answered ${mm.outcome}`)
      }
      async request(mm) {
        for (let Qm = 1;; Qm++) {
          try {
            return await mm()
          } catch (xm) {
            if (Qm >= 3) throw xm
          }
          await this.options.wait(1e3 * 2 ** (Qm - 1))
        }
      }
      handBack(mm, xm) {
        this.segments.delete(mm.journalId) && (this.stats.handBacks[xm]++, this.callbacks.handBack(mm.journalId, mm.sequence, mm.parts, mm.totalParts))
      }
    }
    const Zx = fm.e;
    class kx {
      constructor(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = mm, this.uploadToken = xm, this.nextTelemetrySequence = Qm, this.queuedDomAfter = am, this.nowMs = Xm, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(mm, xm, Qm, am, Xm) {
        const Om = this.segment(mm, xm, Qm, am);
        if (void 0 === Xm) return void this.request(Om, 0);
        const nm = Xm.then((() => {
          this.stopped || this.segments.get(Sx(mm, xm)) !== Om || Om.requested || this.request(Om, 0), this.videoDue === nm && (this.videoDue = null)
        }));
        this.videoDue = nm
      }
      async takeDom(mm) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, mm);
        const xm = this.dom;
        if ((null === xm || void 0 === xm ? void 0 : xm.sequence) !== mm) return;
        this.dom = null;
        const Qm = await xm.upload;
        return void 0 !== Qm && ox(Qm, this.nowMs()) ? Qm.upload : void 0
      }
      async get(mm, xm, Qm, am, Xm) {
        const Om = this.segment(mm, xm, Qm, Xm),
          nm = Om.requests.find((mm => am >= mm.first && am < mm.end));
        if (void 0 === this.valid(Om, am) && void 0 !== nm) {
          const mm = await nm.answer.catch((() => null));
          if (null !== mm && "rejected" in mm) return mm
        }
        let gm = this.valid(Om, am);
        if (void 0 === gm) {
          const mm = await this.request(Om, am).answer;
          if ("rejected" in mm) return mm;
          gm = mm[0]
        }
        return gm
      }
      takeTelemetry(mm) {
        const xm = this.telemetry;
        if ((null === xm || void 0 === xm ? void 0 : xm.sequence) === mm) return this.telemetry = null, ox(xm.held, this.nowMs()) ? xm.held.target : void 0
      }
      peek(mm, xm, Qm) {
        const am = this.segments.get(Sx(mm, xm));
        return void 0 === am ? void 0 : this.valid(am, Qm)
      }
      expire(mm, xm, Qm) {
        const am = this.segments.get(Sx(mm, xm)),
          Xm = null === am || void 0 === am ? void 0 : am.held.get(Qm);
        if (void 0 !== am && void 0 !== Xm)
          for (const [Om, nm] of am.held) nm.expiresAtMs <= Xm.expiresAtMs && am.held.delete(Om)
      }
      stop() {
        this.stopped = !0
      }
      forget(mm, xm) {
        this.segments.delete(Sx(mm, xm))
      }
      segment(mm, xm, Qm, am) {
        const Xm = Sx(mm, xm);
        let Om = this.segments.get(Xm);
        return void 0 === Om && (Om = {
          kind: mm,
          sequence: xm,
          contentType: Qm,
          slots: am,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(Xm, Om)), Om
      }
      valid(mm, xm) {
        const Qm = mm.held.get(xm);
        return void 0 !== Qm && ox(Qm, this.nowMs()) ? Qm.target : void 0
      }
      telemetryToAskFor() {
        const mm = this.nextTelemetrySequence(),
          xm = this.telemetry;
        return this.telemetryAsked === mm || null !== xm && xm.sequence === mm && ox(xm.held, this.nowMs()) ? null : mm
      }
      domToAskFor() {
        var mm;
        const xm = this.queuedDomAfter(this.domTaken);
        return null === xm || xm.sequence === (null === (mm = this.dom) || void 0 === mm ? void 0 : mm.sequence) ? null : xm
      }
      request(mm, xm) {
        const Qm = xm < mm.slots.count ? mm.slots.count : xm + 1,
          am = this.nowMs();
        mm.requested = !0;
        const Xm = "video" === mm.kind ? this.telemetryToAskFor() : null;
        null !== Xm && (this.telemetryAsked = Xm);
        const Om = "video" === mm.kind ? this.domToAskFor() : null,
          nm = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: mm.kind,
            sequence: mm.sequence,
            contentType: mm.contentType,
            parts: {
              first: xm,
              count: Qm - xm,
              maxBytes: mm.slots.maxBytes
            },
            ...null === Xm ? {} : {
              nextTelemetry: {
                sequence: Xm,
                maxBytes: Zx
              }
            },
            ...null === Om ? {} : {
              dom: Om
            }
          });
        if (null !== Om) {
          const mm = nm.then((mm => {
            if ("rejected" in mm || void 0 === mm.domUpload) return;
            const {
              expiresInSecs: xm,
              ...Qm
            } = mm.domUpload;
            return {
              upload: Qm,
              expiresAtMs: am + 1e3 * xm
            }
          }), (() => {
            var mm;
            (null === (mm = this.dom) || void 0 === mm ? void 0 : mm.sequence) === Om.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: Om.sequence,
            upload: mm
          }
        }
        const gm = nm.then((Qm => {
            var Om, nm;
            if ("rejected" in Qm) return Qm;
            const gm = am + 1e3 * Qm.expiresInSecs;
            Qm.targets.forEach(((Qm, am) => {
              mm.held.set(xm + am, {
                target: Qm,
                expiresAtMs: gm
              })
            }));
            return null !== Xm && Xm >= this.nextTelemetrySequence() && (null !== (Om = null === (nm = this.telemetry) || void 0 === nm ? void 0 : nm.sequence) && void 0 !== Om ? Om : -1) <= Xm && void 0 !== Qm.telemetryTarget && (this.telemetry = {
              sequence: Xm,
              held: {
                target: Qm.telemetryTarget,
                expiresAtMs: gm
              }
            }), Qm.targets
          })),
          Ym = {
            first: xm,
            end: Qm,
            answer: gm
          };
        mm.requests.push(Ym);
        const cm = () => {
          mm.requests.splice(mm.requests.indexOf(Ym), 1), null !== Xm && this.telemetryAsked === Xm && (this.telemetryAsked = null)
        };
        return gm.then(cm, cm), Ym
      }
    }

    function ox(mm, xm) {
      return mm.expiresAtMs - 6e4 > xm
    }

    function Sx(mm, xm) {
      return `${mm}:${xm}`
    }
    const Tx = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function rx(mm) {
      return new Promise((xm => {
        const Qm = () => {
            clearTimeout(am), window.removeEventListener("online", Qm), xm()
          },
          am = setTimeout(Qm, mm);
        window.addEventListener("online", Qm)
      }))
    }
    const dx = ["video", "dom"],
      sx = "video",
      Gx = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      fx = "an earlier part of its segment was dropped",
      hx = new Set([403, 408, 409, 429]),
      Ux = new Set(["RequestTimeout", "IncompleteBody"]);
    class Nx {
      constructor(mm, xm, Qm, am) {
        this.transport = mm, this.uploadToken = xm, this.options = Qm, this.callbacks = am, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new kx(mm, xm, (() => {
          var mm;
          return null !== (mm = this.nextSequence.get("telemetry")) && void 0 !== mm ? mm : 0
        }), (mm => {
          const xm = this.queue.find((xm => "dom" === xm.kind && xm.sequence > mm));
          return void 0 === xm ? null : {
            sequence: xm.sequence,
            byteLength: xm.bytes.byteLength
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
        return this.queue.map((mm => {
          let {
            kind: xm,
            sequence: Qm,
            meta: am
          } = mm;
          return {
            kind: xm,
            sequence: Qm,
            meta: am
          }
        }))
      }
      openSegment(mm, xm, Qm, am) {
        const Xm = this.takeSequence(mm);
        return this.prefetchTargets(mm, Xm, xm, Qm, am), Xm
      }
      prefetchTargets(mm, xm, Qm, am, Xm) {
        this.stopped || this.targets.prefetch(mm, xm, Qm, am, Xm)
      }
      peekTarget(mm, xm, Qm) {
        return this.targets.peek(mm, xm, Qm)
      }
      closeSegment(mm, xm) {
        this.targets.forget(mm, xm), mm === sx && this.brokenSegments.delete(xm)
      }
      enqueue(mm) {
        var xm, Qm, am;
        const Xm = null !== (xm = null !== (Qm = null === (am = mm.part) || void 0 === am ? void 0 : am.sequence) && void 0 !== Qm ? Qm : mm.sequence) && void 0 !== xm ? xm : null;
        if (this.stopped) return this.callbacks.onDropped(mm, "uploader stopped", Xm), null;
        if (null !== Xm && mm.kind === sx && this.brokenSegments.has(Xm)) return this.callbacks.onDropped(mm, fx, Xm), null;
        "still" === mm.kind && this.removeQueued(mm.kind);
        const Om = {
            ...mm,
            sequence: null !== Xm && void 0 !== Xm ? Xm : this.takeSequence(mm.kind)
          },
          nm = this.queue.findIndex(((xm, Qm) => (Qm > 0 || !this.uploadInFlight) && Gx[xm.kind] > Gx[mm.kind]));
        return this.queue.splice(-1 === nm ? this.queue.length : nm, 0, Om), this.queuedBytes += mm.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(Om) ? Om.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const mm of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= mm.bytes.byteLength, this.callbacks.onDropped(mm, "uploader stopped", mm.sequence)
      }
      takeSequence(mm) {
        var xm;
        const Qm = null !== (xm = this.nextSequence.get(mm)) && void 0 !== xm ? xm : 0;
        return this.nextSequence.set(mm, Qm + 1), Qm
      }
      removeQueued(mm) {
        for (let xm = this.queue.length - 1; xm >= (this.uploadInFlight ? 1 : 0); xm--)
          if (this.queue[xm].kind === mm) {
            const [mm] = this.queue.splice(xm, 1);
            this.queuedBytes -= mm.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const mm of dx)
          for (const xm of [!1, !0])
            for (let Qm = this.uploadInFlight ? 1 : 0; Qm < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const am = this.queue[Qm];
              if (am.kind !== mm || !0 === am.dropLast && !xm) {
                Qm++;
                continue
              }
              const [Xm] = this.queue.splice(Qm, 1);
              this.queuedBytes -= Xm.bytes.byteLength, this.callbacks.onDropped(Xm, "backlog over cap", Xm.sequence), this.segmentBroken(Xm)
            }
      }
      segmentBroken(mm) {
        if (void 0 !== mm.part && mm.kind === sx) {
          this.brokenSegments.add(mm.sequence);
          for (let xm = this.queue.length - 1; xm >= (this.uploadInFlight ? 1 : 0); xm--) {
            const Qm = this.queue[xm];
            Qm.kind === sx && void 0 !== Qm.part && Qm.sequence === mm.sequence && (this.queue.splice(xm, 1), this.queuedBytes -= Qm.bytes.byteLength, this.callbacks.onDropped(Qm, fx, Qm.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const mm = this.queue[0];
            this.uploadInFlight = !0;
            const xm = await this.upload(mm);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= mm.bytes.byteLength, "uploaded" !== xm.type ? (this.callbacks.onDropped(mm, xm.reason, mm.sequence), this.segmentBroken(mm), "refused" !== xm.type || this.stopped || "telemetry" !== mm.kind || (console.warn(`Session replay uploads refused (${xm.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(xm.reason))) : this.callbacks.onUploaded(mm, mm.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(mm) {
        let xm = null,
          Qm = 0;
        for (let Xm = 1;; Xm++) {
          try {
            if (null === xm) {
              const Qm = await this.requestTarget(mm);
              if ("rejected" in Qm) {
                if (!Qm.retryable) return {
                  type: "refused",
                  reason: Qm.reason
                };
                throw new Error(`rejected for now: ${Qm.reason}`)
              }
              xm = Qm
            }
            try {
              "put" === xm.type ? await this.transport.put(xm.url, mm.bytes, mm.contentType, xm.ifNoneMatch) : await this.transport.post(xm.target, mm.bytes, mm.contentType)
            } catch (am) {
              if (am instanceof mx.b && null !== am.status && am.status < 500 && !hx.has(am.status) && (null === am.storageCode || !Ux.has(am.storageCode))) return console.warn(`Session replay ${mm.kind} segment ${mm.sequence} refused by storage:`, am), {
                type: "dropped",
                reason: am.message
              };
              throw am
            }
            return {
              type: "uploaded"
            }
          } catch (am) {
            const Xm = am instanceof Error ? am.message : String(am),
              Om = void 0 === mm.part ? "" : ` part ${mm.part.index}`;
            if (console.warn(`Session replay ${mm.kind} segment ${mm.sequence}${Om} upload failed:`, am), am instanceof mx.b && (403 === am.status && (xm = null, void 0 !== mm.part && this.targets.expire(mm.kind, mm.sequence, mm.part.index)), ++Qm >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: Xm
            }
          }
          const Om = Math.min(3e4, this.options.baseBackoffMs * 2 ** (Xm - 1));
          if (await this.options.wait(Om * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(mm) {
        const {
          part: xm
        } = mm;
        if (void 0 !== xm) {
          const Qm = await this.targets.get(mm.kind, mm.sequence, mm.contentType, xm.index, xm.slots);
          return "rejected" in Qm ? Qm : {
            type: "post",
            target: Qm
          }
        }
        const Qm = "dom" === mm.kind ? await this.targets.takeDom(mm.sequence) : void 0;
        if (void 0 !== Qm) return {
          type: "put",
          url: Qm.uploadUrl,
          ifNoneMatch: Qm.ifNoneMatch
        };
        const am = "telemetry" === mm.kind && mm.bytes.byteLength <= Zx ? this.targets.takeTelemetry(mm.sequence) : void 0;
        if (void 0 !== am) return {
          type: "post",
          target: am
        };
        const Xm = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: mm.kind,
          sequence: mm.sequence,
          contentType: mm.contentType,
          byteLength: mm.bytes.byteLength
        });
        return "rejected" in Xm ? Xm : {
          type: "put",
          url: Xm.uploadUrl,
          ifNoneMatch: Xm.ifNoneMatch
        }
      }
    }

    function wx(mm) {
      return 8 + mm
    }
    class Ix {
      constructor(mm, xm, Qm, am, Xm) {
        let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = mm, this.slots = xm, this.manifest = Qm, this.journal = am, this.cut = Xm, this.joiner = Om, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(mm, xm) {
        switch (mm.type) {
          case "videoSegmentOpened": {
            var Qm, am;
            if (null !== (Qm = this.joiner) && void 0 !== Qm && Qm.accepting) {
              var Xm;
              const xm = this.uploader.takeSequence("video");
              this.joiner.open(mm.journalId, xm), this.openJournalId = mm.journalId, null === (Xm = this.journal) || void 0 === Xm || Xm.videoQueued(mm.journalId, xm);
              break
            }
            const Om = this.uploader.openSegment("video", "video/mp4", this.slots, xm);
            this.segments.set(mm.journalId, {
              sequence: Om,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = mm.journalId, null === (am = this.journal) || void 0 === am || am.videoQueued(mm.journalId, Om);
            break
          }
          case "videoPart": {
            var Om;
            if (null !== (Om = this.joiner) && void 0 !== Om && Om.owns(mm.journalId)) {
              const {
                index: xm,
                bytes: Qm,
                meta: am,
                completeUntilUs: Xm,
                completeUntilIndex: Om
              } = mm;
              this.joiner.addPart(mm.journalId, {
                index: xm,
                bytes: Qm,
                meta: am,
                completeUntilUs: Xm,
                completeUntilIndex: Om
              });
              break
            }
            const xm = this.segments.get(mm.journalId);
            void 0 !== xm && this.enqueuePart(mm.journalId, xm.sequence, mm);
            break
          }
          case "videoSegmentClosed": {
            var nm;
            if (null !== (nm = this.joiner) && void 0 !== nm && nm.owns(mm.journalId)) {
              var gm;
              if (this.openJournalId === mm.journalId && (this.openJournalId = null), mm.parts > 0) this.joiner.close(mm.journalId, mm.parts);
              else this.joiner.forget(mm.journalId), null === (gm = this.journal) || void 0 === gm || gm.videoSettled(mm.journalId);
              break
            }
            const xm = this.segments.get(mm.journalId);
            if (void 0 === xm) break;
            xm.totalParts = mm.parts, this.openJournalId === mm.journalId && (this.openJournalId = null), this.maybeDone(mm.journalId, xm);
            break
          }
        }
      }
      joinedStored(mm, xm, Qm) {
        this.manifest.setVideoSegment(xm, Qm.meta, null), this.storedWhole.set(xm, mm)
      }
      joinedHandedBack(mm, xm, Qm, am) {
        const Xm = {
          sequence: xm,
          settledParts: 0,
          totalParts: am,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(mm, Xm), this.uploader.prefetchTargets("video", xm, "video/mp4", this.slots);
        for (const Om of Qm) this.enqueuePart(mm, xm, Om)
      }
      enqueuePart(mm, xm, Qm) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: Qm.bytes,
          meta: {
            type: "video",
            meta: Qm.meta,
            journalId: mm,
            index: Qm.index,
            completeUntilUs: Qm.completeUntilUs,
            completeUntilIndex: Qm.completeUntilIndex
          },
          part: {
            sequence: xm,
            index: Qm.index,
            slots: this.slots
          }
        })
      }
      landed(mm, xm) {
        if (null !== mm.completeUntilUs && mm.meta.endMs > mm.meta.startMs) {
          var Qm, am;
          const Xm = this.segments.get(mm.journalId);
          void 0 !== Xm && (Xm.landedParts = mm.index + 1), this.manifest.setVideoSegment(xm, mm.meta, mm.index + 1), null === (Qm = this.journal) || void 0 === Qm || Qm.videoPartLanded(mm.journalId, {
            partsLanded: mm.index + 1,
            completeUntilUs: mm.completeUntilUs,
            meta: mm.meta
          }, null !== (am = mm.completeUntilIndex) && void 0 !== am ? am : 0)
        }
        this.settled(mm)
      }
      dropped(mm) {
        this.settled(mm), mm.journalId === this.openJournalId && mm.journalId !== this.cutJournalId && (this.cutJournalId = mm.journalId, this.cut())
      }
      listed(mm, xm) {
        if (null !== xm)
          for (const [am, Xm] of this.segments) Xm.sequence === mm && (Xm.listedParts = Math.max(Xm.listedParts, xm), this.maybeDone(am, Xm));
        else {
          const xm = this.storedWhole.get(mm);
          var Qm;
          void 0 !== xm && (this.storedWhole.delete(mm), null === (Qm = this.journal) || void 0 === Qm || Qm.videoSettled(xm))
        }
      }
      settled(mm) {
        const xm = this.segments.get(mm.journalId);
        void 0 !== xm && (xm.settledParts++, this.maybeDone(mm.journalId, xm))
      }
      maybeDone(mm, xm) {
        if (null === xm.totalParts || xm.settledParts < xm.totalParts) return;
        const Qm = xm.listedParts >= xm.landedParts;
        var am, Xm;
        xm.uploaded || (xm.uploaded = !0, this.uploader.closeSegment("video", xm.sequence), Qm || null === (am = this.journal) || void 0 === am || am.videoUploaded(mm));
        Qm && (this.segments.delete(mm), null === (Xm = this.journal) || void 0 === Xm || Xm.videoSettled(mm))
      }
    }
    var Ex = Qm(7954),
      Bx = Qm(7943),
      px = Qm(7920);
    const lx = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (Mx = 64, ix = Tm.m, 9 + Mx * wx(ix))
    };
    var Mx, ix;
    const Wx = {
        msPerSecond: Om.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: Om.desktop.captureFrameCostFloorMs
      },
      jx = {
        count: 1,
        maxBytes: lx.maxBytes
      };
    class qx {
      constructor(mm, xm) {
        this.deps = mm, this.videoStatus = xm, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new ux({
          onFirstCanvas: mm => {
            void 0 === mm.noVideo ? this.attachToCanvas(mm) : (0, Bx.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = mm.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: mm => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== mm.noVideo ? this.videoUnavailable(mm.noVideo) : null !== this.capture && (this.capture.start(mm), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: mm => {
            this.postToWorker({
              type: "resize",
              cssSize: mm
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
      attachToCanvas(mm) {
        const xm = this.deps.videoConfig;
        let Qm = null,
          am = "video";
        if ("recorded_stills" === this.videoStatus ? (Qm = () => {
            this.startStills(mm)
          }, am = "stills") : "no_game" === this.videoStatus && null !== xm && (Qm = () => {
            this.startVideo(mm, xm), this.setVideoStatus("not_filmed", null)
          }), null !== Qm) try {
          Qm()
        } catch (Xm) {
          console.warn(`Session replay couldn't start its ${am}; recording DOM and events without it.`, Xm), this.videoUnavailable(`${am} couldn't start: ${Xm instanceof Error?Xm.message:String(Xm)}`)
        }
      }
      startVideo(mm, xm) {
        var Qm, am, Xm;
        const Om = new cx,
          nm = (0, Tm.o)(xm),
          gm = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          Ym = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => cm), gm),
          cm = new Ix(this.deps.uploader, nm, this.deps.manifest, this.deps.journal, gm, Ym);
        this.beginCapture(Om, cm), this.joiner = Ym, this.deps.debug.joiner = null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.stats) && void 0 !== Qm ? Qm : null;
        const Km = (0, lm.getOperatingSystem)(),
          ym = (0, pm.e)();
        this.postToWorker({
          type: "init",
          videoConfig: xm,
          partPlan: {
            ...nm,
            partDurationMs: xm.partDurationMs,
            keyframeIntervalMs: xm.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: xm.softwareEncoderPlatforms.includes(Km),
            preferQualityLatency: "ios" === Km
          },
          journalRecordingId: null !== (am = null === (Xm = this.deps.journal) || void 0 === Xm ? void 0 : Xm.recordingId) && void 0 !== am ? am : null
        });
        const em = function(mm, xm, Qm, am) {
          const Xm = am && mm.streamGrabEngines.includes(Qm) ? "stream" : mm.videoFrameGrabPlatforms.includes(xm) ? "videoFrame" : "bitmap";
          return {
            path: Xm,
            frameCostFloorMs: Math.max(mm.captureFrameCostFloorMs, "stream" === Xm ? 2.5 : 0, "ios" === xm ? 3.5 : 0)
          }
        }(xm, Km, ym, bx.isSupported() && !mm.renderer.endsWith("webgpu"));
        this.capture = new Vx(Om, xm.maxFps, {
          msPerSecond: xm.captureBudgetMsPerSecond,
          frameCostFloorMs: em.frameCostFloorMs
        }, {
          path: em.path,
          maxMacroblocks: xm.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: mm => {
            this.endVideo(), this.videoStopped("stopped_error", mm)
          },
          pausedChanged: px.j
        }), this.capture.start(mm)
      }
      startStills(mm) {
        const xm = new cx,
          Qm = new Ix(this.deps.uploader, jx, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(xm, Qm), this.postToWorker({
          type: "stillsInit",
          plan: lx
        }), this.capture = new Vx(xm, 2, Wx, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: mm => {
            this.endVideo(), this.videoStopped("stopped_error", mm)
          },
          pausedChanged: px.j
        }), this.capture.start(mm)
      }
      beginCapture(mm, xm) {
        mm.onmessage = mm => {
          this.onWorkerMessage(mm.data, xm)
        }, mm.onerror = xm => {
          console.error("Session replay video worker error.", xm.message), this.worker === mm && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${xm.message||"it didn't load"}`))
        }, this.worker = mm, this.uploads = xm, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(mm, xm, Qm) {
        return new Ax(mm, this.deps.recording.uploadToken, new Qx(mm.url), {
          stored: (mm, Qm, am) => {
            xm().joinedStored(mm, Qm, am), this.deps.pageExit.segmentLanded()
          },
          handBack: (mm, Qm, am, Xm) => {
            xm().joinedHandedBack(mm, Qm, am, Xm)
          },
          cut: Qm
        }, {
          wait: rx,
          nowMs: Date.now,
          maxHeldBytes: Px[this.deps.platformType]
        })
      }
      onWorkerMessage(mm, xm) {
        var Qm, am, Xm, Om;
        switch (mm.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), xm.onWorkerMessage(mm, "videoSegmentOpened" === mm.type ? null === (Qm = this.deps.dom()) || void 0 === Qm ? void 0 : Qm.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(mm, document.hidden);
            break;
          case "stats":
            Xm = this.deps.debug, Om = mm.stats, Xm.workerStats.push(Om), Xm.workerStats.length > 120 && Xm.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(mm.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = mm.level, null === (am = this.capture) || void 0 === am || am.setMaxFps(mm.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, dm.b)(),
              level: mm.level,
              maxFps: mm.maxFps,
              reason: mm.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${mm.level} (${mm.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(mm.reason)
        }
      }
      videoUnavailable(mm) {
        var xm, Qm;
        null === (xm = this.capture) || void 0 === xm || xm.stop(), this.capture = null, null === (Qm = this.worker) || void 0 === Qm || Qm.terminate(), this.worker = null, this.videoStopped("stopped_error", mm)
      }
      videoStopped(mm, xm) {
        (0, Bx.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = xm, "stopped_error" === mm && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(mm, xm))
      }
      setVideoStatus(mm, xm) {
        this.videoStatus = mm, (0, Bx.p)(mm) || (0, Ex.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, px.m)(mm, xm)
      }
      maybeLogStats(mm) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const xm = Math.round(1e3 * mm.encodedFrames / mm.windowMs);
        console.warn(`Session replay stats: ${xm} fps encoded, ${mm.encodeWidth}x${mm.encodeHeight} ${mm.hardwareAcceleration}`)
      }
      onCellular() {
        (0, Bx.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var mm;
        null === (mm = this.capture) || void 0 === mm || mm.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const xm = this.worker;
        this.worker = null, setTimeout((() => {
          null === xm || void 0 === xm || xm.terminate()
        }), 15e3)
      }
      postToWorker(mm) {
        var xm;
        null === (xm = this.worker) || void 0 === xm || xm.postMessage(mm)
      }
    }
    const zx = 3 * fm.e / 4,
      Lx = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var Cx = Qm(43252);
    const Rx = {
        count: 1,
        maxBytes: Tm.m
      },
      Hx = "image/jpeg";
    class mQ {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fm.g;
        this.uploader = mm, this.manifest = xm, this.relay = Qm, this.keepalive = am, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(mm, xm) {
        let {
          bytes: Qm,
          small: am,
          atMs: Xm
        } = mm;
        const Om = Qm.byteLength <= Rx.maxBytes ? Qm : am;
        null !== Om && (this.latest = {
          bytes: Om,
          small: am,
          atMs: Xm
        }, xm && this.upload())
      }
      upload() {
        var mm, xm;
        const Qm = this.latest;
        if (this.stopped || null === Qm || Qm.atMs <= (null !== (mm = null === (xm = this.queued) || void 0 === xm ? void 0 : xm.atMs) && void 0 !== mm ? mm : -1 / 0)) return;
        const am = this.takeSequence();
        this.queued = {
          atMs: Qm.atMs,
          sequence: am
        }, this.uploader.enqueue({
          kind: "still",
          contentType: Hx,
          bytes: Qm.bytes,
          meta: {
            type: "still",
            atMs: Qm.atMs,
            sequence: am
          },
          part: {
            sequence: am,
            index: 0,
            slots: Rx
          }
        })
      }
      landed(mm) {
        this.manifest.setStill(mm.atMs, mm.sequence), this.uploader.closeSegment("still", mm.sequence)
      }
      dropped(mm) {
        this.uploader.closeSegment("still", mm.sequence)
      }
      beacon() {
        var mm, xm, Qm, am;
        const Xm = this.latest;
        if (this.stopped || null === Xm || Xm.atMs <= (null !== (mm = null === (xm = this.manifest.contents.still) || void 0 === xm ? void 0 : xm.atMs) && void 0 !== mm ? mm : -1 / 0)) return;
        const Om = (null === (Qm = this.queued) || void 0 === Qm ? void 0 : Qm.atMs) === Xm.atMs ? this.queued : null;
        if (null !== Om && this.keepalive.isInFlight(Hx)) return void this.manifest.setStill(Xm.atMs, Om.sequence);
        const nm = null !== (am = null === Om || void 0 === Om ? void 0 : Om.sequence) && void 0 !== am ? am : this.nextSequence,
          gm = this.uploader.peekTarget("still", nm, 0);
        if (void 0 !== gm)
          for (const Ym of [Xm.bytes, Xm.small])
            if (null !== Ym && this.sendBeacon(gm, Ym)) return null === Om && this.takeSequence(), void this.manifest.setStill(Xm.atMs, nm)
      }
      sendBeacon(mm, xm) {
        var Qm, am;
        const Xm = null !== (Qm = null === (am = this.relay) || void 0 === am ? void 0 : am.beacon({
          method: "POST",
          url: mm.url,
          fields: mm.fields
        }, xm, Hx, this.keepalive)) && void 0 !== Qm ? Qm : null;
        if (null !== Xm) return Xm;
        const {
          form: Om,
          byteLength: nm
        } = (0, Cx.g)(mm, xm, Hx);
        return this.keepalive.sendUploadBeacon(mm.url, Om, nm)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const mm = this.nextSequence++;
        return this.prefetchNext(), mm
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, Hx, Rx)
      }
    }
    var xQ = Qm(7930),
      QQ = Qm(43254),
      aQ = Qm(43262),
      XQ = Qm(43276),
      OQ = Qm(10302),
      nQ = Qm(10308);

    function gQ(mm) {
      return 50 * Math.floor(mm / 50)
    }
    class YQ {
      constructor() {
        this.writer = new OQ.d((0, dm.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(mm, xm, Qm) {
        null !== mm && (this.setActionBits(mm.getActionBits(), (0, dm.b)()), this.setPointerLocked(mm.isPointerLocked(), (0, dm.b)()), this.unsubscribers.push(mm.onKey(((mm, xm, am, Xm, Om, nm) => {
          const gm = (0, nQ.e)(mm);
          Om || !Qm ? this.writer.writeKey(gQ(nm), gm, xm, am, Xm) : 0 !== gm && null === (0, nQ.f)(mm) && this.writer.writeKey(gQ(nm), 0, xm, am, Xm)
        })), mm.onActions(((mm, xm) => {
          this.setActionBits(mm, xm)
        })), mm.onPointerLock(((mm, xm) => {
          this.setPointerLocked(mm, xm)
        })))), this.unsubscribers.push((0, Dx.lb)((() => {
          const mm = (0, Dx.g)();
          this.writer.writeFrame((0, dm.b)() - mm, mm), this.framesSinceFpsSample++, xm()
        })))
      }
      writeState(mm, xm) {
        this.writer.writeState((0, dm.b)(), {
          backingWidth: mm.canvas.width,
          backingHeight: mm.canvas.height,
          cssWidth: mm.cssWidth,
          cssHeight: mm.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: mm.renderer,
          pingMs: mm.pingMs,
          hidden: xm,
          qualityLevel: mm.qualityLevel
        })
      }
      writeEvent(mm) {
        this.writer.writeEvent((0, dm.b)(), mm)
      }
      sampleFps() {
        const mm = performance.now(),
          xm = mm - this.lastFpsSampleMs,
          Qm = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = mm, this.framesSinceFpsSample = 0, 0 === Qm || xm <= 0 ? null : 1e3 * Qm / xm
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const mm = this.writer.chunkStartMs,
          xm = (0, dm.b)(),
          Qm = this.writer.takeChunk(xm);
        return 0 !== this.actionBits && this.writer.writeActions(xm, this.actionBits), this.pointerLocked && this.writer.writeEvent(xm, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: Qm,
          startMs: mm,
          endMs: xm
        }
      }
      stop() {
        for (const mm of this.unsubscribers) mm();
        this.unsubscribers = []
      }
      setPointerLocked(mm, xm) {
        mm !== this.pointerLocked && (this.pointerLocked = mm, this.writer.writeEvent(xm, mm ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(mm, xm) {
        mm !== this.actionBits && (this.actionBits = mm, this.writer.writeActions(gQ(xm), mm))
      }
    }
    var vQ = Qm(43283);
    class cQ {
      constructor(mm, xm) {
        var Qm;
        this.recording = mm, this.telemetry = new YQ, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const am = xm.dryRun ? null : null !== (Qm = mm.partJoiner) && void 0 !== Qm ? Qm : null,
          Xm = null === am ? null : (0, Hm.h)(ax(am)),
          nm = xm.dryRun ? new Cx.e : new Cx.f((0, Gm.b)().segmentUploadUrl, {
            relay: Xm
          }),
          gm = xm.dryRun ? function(mm) {
            var xm, Qm, am, Xm;
            const nm = Om[mm],
              gm = qm("replayLowMemoryFps");
            return {
              ...nm,
              maxFps: null !== (xm = qm("replayMaxFps")) && void 0 !== xm ? xm : nm.maxFps,
              maxMacroblocks: null !== (Qm = qm("replayMaxMacroblocks")) && void 0 !== Qm ? Qm : nm.maxMacroblocks,
              captureBudgetMsPerSecond: null !== (am = qm("replayCaptureBudgetMs")) && void 0 !== am ? am : nm.captureBudgetMsPerSecond,
              captureFrameCostFloorMs: null !== (Xm = qm("replayCaptureCostFloorMs")) && void 0 !== Xm ? Xm : nm.captureFrameCostFloorMs,
              softwareEncoderPlatforms: zm("replayEncoder", "software", "hardware", nm.softwareEncoderPlatforms),
              videoFrameGrabPlatforms: zm("replayGrab", "videoFrame", "bitmap", nm.videoFrameGrabPlatforms),
              streamGrabEngines: Lm(nm.streamGrabEngines),
              lowMemoryVideo: null === gm ? nm.lowMemoryVideo : {
                ...nm.lowMemoryVideo,
                maxFps: gm
              }
            }
          }(xm.platformType) : mm.videoConfig && (cm = mm.videoConfig, Km = xm.platformType, {
            ...Om[Km],
            ...cm
          });
        var cm, Km;
        const ym = (0, Bx.e)(gm);
        this.videoConfig = gm && (0, Bx.l)(gm), (0, Ex.i)((0, Bx.p)(ym) ? "video" : "dom_only", mm), this.manifest = new Im(mm.recordingId, mm.uploadToken, !xm.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: mm.expiresAtMs - 6e4,
          onSend: mm => {
            var xm;
            null === (xm = this.journal) || void 0 === xm || xm.manifestSent(mm)
          },
          onListed: mm => {
            let {
              list: xm,
              value: Qm
            } = mm;
            var am, Xm;
            if ("videoSegments" === xm) null === (am = this.video.uploads) || void 0 === am || am.listed(Qm.sequence, null !== (Xm = Qm.parts) && void 0 !== Xm ? Xm : null);
            else if ("telemetrySegments" === xm) {
              var Om;
              null === (Om = this.journal) || void 0 === Om || Om.telemetrySettled(Qm.sequence)
            } else {
              var nm;
              null === (nm = this.journal) || void 0 === nm || nm.domSettled(Qm.sequence)
            }
          }
        }), !xm.dryRun && XQ.d.supported && (this.journal = new nx(new XQ.d, mm, this.manifest.contents, (0, Gm.b)())), this.debug = function() {
          const mm = {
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
          return window.sessionReplayDebug = mm, mm
        }(), this.uploader = new Nx(nm, mm.uploadToken, {
          ...Tx,
          maxBacklogBytes: Lx[xm.platformType],
          wait: rx
        }, {
          onUploaded: (mm, xm) => {
            var Qm;
            this.debug.uploadedBytesByKind[mm.kind] = (null !== (Qm = this.debug.uploadedBytesByKind[mm.kind]) && void 0 !== Qm ? Qm : 0) + mm.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(mm.meta, xm, mm.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (mm, xm, Qm) => {
            var am;
            if (console.warn(`Session replay dropped a ${mm.kind} segment: ${xm}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === mm.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (am = this.video.uploads) || void 0 === am || am.dropped(mm.meta);
            else if ("still" === mm.meta.type) this.stills.dropped(mm.meta);
            else if ("telemetry" === mm.meta.type && null !== Qm) {
              var Xm;
              null === (Xm = this.journal) || void 0 === Xm || Xm.telemetrySettled(Qm)
            } else if ("dom" === mm.meta.type && null !== Qm) {
              var Om;
              null === (Om = this.journal) || void 0 === Om || Om.domSettled(Qm)
            }
          },
          onStopped: mm => {
            this.stop(`uploads refused: ${mm}`)
          }
        }), this.stills = new mQ(this.uploader, this.manifest, Xm), this.pageExit = new gx({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var mm, xm;
            null === (mm = this.dom) || void 0 === mm || mm.cut(), null === (xm = this.dom) || void 0 === xm || xm.cutAfterNextBatch()
          },
          postToWorker: mm => {
            this.video.postToWorker(mm)
          },
          writeEvent: mm => {
            this.telemetry.writeEvent(mm)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var mm;
            null === (mm = this.video.joiner) || void 0 === mm || mm.releaseAll()
          }
        }), this.video = new qx({
          recording: mm,
          videoConfig: this.videoConfig,
          joinerAccess: am,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: xm.dryRun ? {
            logStats: !0 === im.f.getItem("replayLogStats")
          } : jm,
          platformType: xm.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, ym);
        const em = xm.dryRun ? function() {
          var mm;
          const xm = null !== (mm = (0, Wm.e)() ? Mm.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== mm ? mm : im.f.getItem("replayPostHogHost");
          return "string" === typeof xm && xm.length > 0 ? {
            apiHost: xm,
            projectApiKey: "dry-run"
          } : null
        }() : mm.posthog;
        if (this.ownFpsMonitor = null === em ? new vQ.b({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, Ym.k.subscribe("sessionReplayLowFps", (mm => {
            let {
              low: xm
            } = mm;
            this.isStopped || this.onLowFps(xm)
          })), Ym.k.subscribe("sessionReplayStayProgress", (mm => {
            !this.isStopped && this.manifest.updateCurrentStay(mm) && this.manifest.sendSoon()
          })), Ym.k.subscribe("sessionReplayGameQuit", (mm => {
            let {
              reasons: xm,
              gameName: Qm
            } = mm;
            xm.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(Qm) && this.pageExit.sendManifest()
          })), null !== xm.currentGame && (this.listStay(xm.currentGame), Ym.k.LK("sessionReplayStayOpened", xm.currentGame.gameNameWithVariation)), this.start(mm.expiresAtMs), this.dom = null, null !== em) {
          const Qm = new om(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: mm => this.isStopped || this.pageExit.isHiding || document.hidden && !mm
          }, this.journal, new Sm.d, xm.dryRun ? null : new Bm(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = Qm, (0, px.c)({
            recording: mm,
            posthog: em,
            videoStatus: this.video.videoStatus,
            dryRun: xm.dryRun,
            timelineJournal: this.journal,
            onDomBatch: mm => {
              Qm.add(mm)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var mm, xm;
        return null !== (mm = null === (xm = this.videoConfig) || void 0 === xm ? void 0 : xm.manifestIntervalMs) && void 0 !== mm ? mm : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(mm) {
        const {
          lobbyName: xm,
          ...Qm
        } = mm;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === xm ? Qm : {
          ...Qm,
          lobbyName: xm
        })
      }
      gameJoined(mm) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(mm), Ym.k.LK("sessionReplayStayOpened", mm.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(mm, xm) {
        this.isStopped || (this.manifest.addCreatorGrant(mm, xm), this.manifest.send())
      }
      onLowFps(mm) {
        this.lowFpsOpen = mm, mm && this.manifest.flagCurrentGame("lowFps")
      }
      start(mm) {
        const xm = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var mm;
          this.flushTelemetry(), null === (mm = this.dom) || void 0 === mm || mm.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, mm - Date.now() - 6e4))), this.pageExit.listen(xm), this.telemetry.attach((0, aQ.b)(), (() => {
          var mm;
          null === (mm = this.video.capture) || void 0 === mm || mm.onAfterRender()
        }), (0, nm.w)(this.recording));
        for (const Qm of ["error", "unhandledrejection"]) window.addEventListener(Qm, (mm => {
          (0, QQ.b)(mm) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: xm
        });
        (0, Bx.i)((() => {
          this.video.onCellular()
        }), xm), null !== this.journal && (0, xQ.e)(xm)
      }
      stop(mm) {
        var xm, Qm;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${mm}`), this.debug.stoppedReason = mm, this.lifetime.abort();
          for (const mm of this.timers) clearTimeout(mm);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, px.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (xm = this.dom) || void 0 === xm || xm.cut(), null === (Qm = this.dom) || void 0 === Qm || Qm.close(), this.video.endVideo(), this.manifest.send(), (0, Ex.i)("events_only", this.recording)
        }
      }
      onStateTick() {
        var mm, xm;
        const Qm = this.video.canvasWatch.check();
        if (null === Qm) return;
        const {
          cssSize: am
        } = this.video.canvasWatch, Xm = (0, gm.f)();
        this.telemetry.writeState({
          canvas: null !== (mm = Qm.backing) && void 0 !== mm ? mm : Qm.canvas,
          cssWidth: am.width,
          cssHeight: am.height,
          renderer: Qm.renderer,
          pingMs: Xm,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= zx && this.flushTelemetry();
        const Om = this.telemetry.sampleFps(),
          nm = document.hidden ? null : Om;
        if (null === (xm = this.ownFpsMonitor) || void 0 === xm || xm.addSample(nm, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: nm,
            pingMs: Xm
          }), null !== this.video.capture) {
          const {
            averageMs: mm,
            fps: xm,
            grabPath: Qm
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: mm,
            budgetFps: xm,
            grabPath: Qm
          }
        }
      }
      onSegmentUploaded(mm, xm, Qm) {
        var am;
        if ("video" === mm.type) null === (am = this.video.uploads) || void 0 === am || am.landed(mm, xm);
        else if ("still" === mm.type) this.stills.landed(mm);
        else if ("dom" === mm.type) {
          var Xm;
          null === (Xm = this.journal) || void 0 === Xm || Xm.domLanded(xm, mm.chunk), this.manifest.addDomSegment({
            sequence: xm,
            ...mm.chunk
          })
        } else {
          var Om;
          null === (Om = this.journal) || void 0 === Om || Om.telemetryLanded(xm, Qm, mm.startMs, mm.endMs), this.manifest.addTelemetrySegment(xm, mm.startMs, mm.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: mm,
          startMs: xm,
          endMs: Qm
        } = this.telemetry.takeChunk(), am = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: mm,
          meta: {
            type: "telemetry",
            startMs: xm,
            endMs: Qm
          }
        });
        var Xm;
        null !== am && (null === (Xm = this.journal) || void 0 === Xm || Xm.telemetryQueued(am, mm, xm, Qm));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  39719: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      d: () => Xm,
      f: () => gm,
      h: () => Om,
      i: () => nm
    });
    const am = 4194304,
      Xm = 16777216,
      Om = 25,
      nm = 4096,
      gm = 8192
  },
  39713: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Om,
      i: () => Ym,
      m: () => Xm,
      o: () => gm,
      q: () => nm,
      s: () => Km,
      v: () => cm,
      w: () => ym
    });
    var am = Qm(39719);
    const Xm = "/v1/part",
      Om = "/v1/finish",
      nm = "/v1/release",
      gm = "/v1/relay",
      Ym = am.b,
      cm = 6e4,
      Km = 15e3;

    function ym(mm) {
      return Math.ceil(mm / 16384 * 1e3)
    }
  },
  10302: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Tm,
      g: () => rm
    });
    var am = Qm(10308);
    const Xm = 827609666,
      Om = 2,
      nm = 1,
      gm = 13,
      Ym = 1,
      cm = 2,
      Km = 3,
      ym = 4,
      em = 5,
      Fm = 7,
      bm = 19,
      Vm = 6,
      Dm = 7,
      um = 7,
      Pm = 1,
      tm = 2,
      Jm = 4,
      Am = 65535,
      Zm = 10,
      km = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      om = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function Sm(mm) {
      return Math.max(0, Math.min(Am, Math.round(mm)))
    }
    class Tm {
      constructor(mm) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(mm)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - gm
      }
      writeFrame(mm, xm) {
        this.reserve(Fm);
        const Qm = this.view,
          am = this.length;
        Qm.setUint8(am, Ym), Qm.setUint32(am + 1, this.timeUnits(mm), !0), Qm.setUint16(am + 5, Sm(100 * xm), !0), this.length += Fm
      }
      writeState(mm, xm) {
        this.reserve(bm);
        const Qm = this.view,
          am = this.length;
        Qm.setUint8(am, cm), Qm.setUint32(am + 1, this.timeUnits(mm), !0), Qm.setUint16(am + 5, Sm(xm.backingWidth), !0), Qm.setUint16(am + 7, Sm(xm.backingHeight), !0), Qm.setUint16(am + 9, Sm(xm.cssWidth), !0), Qm.setUint16(am + 11, Sm(xm.cssHeight), !0), Qm.setUint16(am + 13, Sm(100 * xm.devicePixelRatio), !0), Qm.setUint8(am + 15, km.indexOf(xm.renderer)), Qm.setUint16(am + 16, null === xm.pingMs ? Am : Sm(Math.min(xm.pingMs, Am - 1)), !0), Qm.setUint8(am + 18, (xm.hidden ? 1 : 0) | (7 & xm.qualityLevel) << 1), this.length += bm
      }
      writeEvent(mm, xm) {
        this.reserve(Vm);
        const Qm = this.length;
        this.view.setUint8(Qm, Km), this.view.setUint32(Qm + 1, this.timeUnits(mm), !0), this.view.setUint8(Qm + 5, om.indexOf(xm)), this.length += Vm
      }
      writeActions(mm, xm) {
        this.reserve(Dm);
        const Qm = this.length;
        this.view.setUint8(Qm, ym), this.view.setUint32(Qm + 1, this.timeUnits(mm), !0), this.view.setUint16(Qm + 5, xm, !0), this.length += Dm
      }
      writeKey(mm, xm, Qm, am, Xm) {
        this.reserve(um);
        const Om = this.length;
        this.view.setUint8(Om, em), this.view.setUint32(Om + 1, this.timeUnits(mm), !0), this.view.setUint8(Om + 5, xm), this.view.setUint8(Om + 6, (Qm ? Pm : 0) | (am ? tm : 0) | (Xm ? Jm : 0)), this.length += um
      }
      takeChunk(mm) {
        const xm = this.buffer.slice(0, this.length);
        return this.startChunk(mm), xm
      }
      startChunk(mm) {
        this.baseEpochMs = mm, this.view.setUint32(0, Xm, !0), this.view.setUint8(4, Om), this.view.setFloat64(5, mm, !0), this.length = gm
      }
      timeUnits(mm) {
        return Math.max(0, Math.round((mm - this.baseEpochMs) * Zm))
      }
      reserve(mm) {
        if (this.length + mm <= this.buffer.byteLength) return;
        const xm = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(xm).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = xm, this.view = new DataView(xm)
      }
    }

    function rm(mm) {
      const xm = new DataView(mm),
        Qm = mm.byteLength < gm ? 0 : xm.getUint8(4);
      if (Qm < nm || Qm > Om || xm.getUint32(0, !0) !== Xm) throw new Error(`Not a version ${nm}-${Om} replay telemetry chunk`);
      const Sm = xm.getFloat64(5, !0),
        Tm = {
          baseEpochMs: Sm,
          inputRecorded: Qm >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        rm = mm => Sm + xm.getUint32(mm, !0) / Zm;
      let dm = gm;
      for (; dm < mm.byteLength;) {
        const mm = xm.getUint8(dm);
        if (mm === Ym) Tm.frames.push({
          atMs: rm(dm + 1),
          cpuFrameMs: xm.getUint16(dm + 5, !0) / 100
        }), dm += Fm;
        else if (mm === cm) {
          var sm;
          const mm = xm.getUint16(dm + 16, !0),
            Qm = xm.getUint8(dm + 18);
          Tm.states.push({
            atMs: rm(dm + 1),
            backingWidth: xm.getUint16(dm + 5, !0),
            backingHeight: xm.getUint16(dm + 7, !0),
            cssWidth: xm.getUint16(dm + 9, !0),
            cssHeight: xm.getUint16(dm + 11, !0),
            devicePixelRatio: xm.getUint16(dm + 13, !0) / 100,
            renderer: null !== (sm = km[xm.getUint8(dm + 15)]) && void 0 !== sm ? sm : "unknown",
            pingMs: mm === Am ? null : mm,
            hidden: 1 === (1 & Qm),
            qualityLevel: Qm >> 1 & 7
          }), dm += bm
        } else if (mm === Km) {
          var Gm;
          Tm.events.push({
            atMs: rm(dm + 1),
            event: null !== (Gm = om[xm.getUint8(dm + 5)]) && void 0 !== Gm ? Gm : "none"
          }), dm += Vm
        } else if (mm === ym && Tm.inputRecorded) Tm.actions.push({
          atMs: rm(dm + 1),
          bits: xm.getUint16(dm + 5, !0)
        }), dm += Dm;
        else {
          if (mm !== em || !Tm.inputRecorded) throw new Error(`Unknown replay telemetry record type ${mm} at byte ${dm}`);
          {
            var fm;
            const mm = xm.getUint8(dm + 6);
            Tm.keys.push({
              atMs: rm(dm + 1),
              code: null !== (fm = am.d[xm.getUint8(dm + 5)]) && void 0 !== fm ? fm : am.d[0],
              down: 0 !== (mm & Pm),
              bound: 0 !== (mm & tm),
              inPlay: 0 !== (mm & Jm)
            }), dm += um
          }
        }
      }
      return Tm
    }
  },
  41921: mm => {
    mm.exports = function(mm, xm, Qm, am) {
      var Xm = self || window;
      try {
        try {
          var Om;
          try {
            Om = new Xm.Blob([mm])
          } catch (cm) {
            (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
          }
          var nm = Xm.URL || Xm.webkitURL,
            gm = nm.createObjectURL(Om),
            Ym = new Xm[xm](gm, Qm);
          return nm.revokeObjectURL(gm), Ym
        } catch (cm) {
          return new Xm[xm]("data:application/javascript,".concat(encodeURIComponent(mm)), Qm)
        }
      } catch (cm) {
        if (!am) throw Error("Inline worker is not supported");
        return new Xm[xm](am, Qm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);