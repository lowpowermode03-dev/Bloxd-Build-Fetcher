export const id = 74;
export const ids = [74];
export const modules = {
  43503: (CC, FC, zC) => {
    function IC() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function wC(CC) {
      return CC instanceof Uint8Array && (!IC() || !Buffer.isBuffer(CC))
    }

    function cC(CC) {
      return CC instanceof ArrayBuffer
    }

    function gC(CC) {
      return !!IC() && Buffer.isBuffer(CC)
    }
    var yC = zC(43509).b,
      kC = zC(43518).c,
      GC = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    FC.b = function(CC) {
      if (!wC(CC) && !cC(CC) && !gC(CC)) throw new TypeError(GC);
      var FC = !1,
        zC = !1;
      wC(CC) ? FC = !0 : cC(CC) && (zC = !0, CC = new Uint8Array(CC));
      var IC, yC, vC, pC = new kC(CC),
        nC = pC.maxCompressedLength();
      if (FC ? (IC = new Uint8Array(nC), vC = pC.compressToBuffer(IC)) : zC ? (IC = new ArrayBuffer(nC), yC = new Uint8Array(IC), vC = pC.compressToBuffer(yC)) : (IC = Buffer.alloc(nC), vC = pC.compressToBuffer(IC)), !IC.slice) {
        var MC = new Uint8Array(Array.prototype.slice.call(IC, 0, vC));
        if (FC) return MC;
        if (zC) return MC.buffer;
        throw new Error("Not implemented")
      }
      return IC.slice(0, vC)
    }
  },
  43518: (CC, FC) => {
    var zC = new Array(15);

    function IC(CC, FC) {
      return 506832829 * CC >>> FC
    }

    function wC(CC, FC) {
      return CC[FC] + (CC[FC + 1] << 8) + (CC[FC + 2] << 16) + (CC[FC + 3] << 24)
    }

    function cC(CC, FC, zC) {
      return CC[FC] === CC[zC] && CC[FC + 1] === CC[zC + 1] && CC[FC + 2] === CC[zC + 2] && CC[FC + 3] === CC[zC + 3]
    }

    function gC(CC, FC, zC, IC, wC) {
      var cC;
      for (cC = 0; cC < wC; cC++) zC[IC + cC] = CC[FC + cC]
    }

    function yC(CC, FC, zC, IC, wC) {
      return zC <= 60 ? (IC[wC] = zC - 1 << 2, wC += 1) : zC < 256 ? (IC[wC] = 240, IC[wC + 1] = zC - 1, wC += 2) : (IC[wC] = 244, IC[wC + 1] = zC - 1 & 255, IC[wC + 2] = zC - 1 >>> 8, wC += 3), gC(CC, FC, IC, wC, zC), wC + zC
    }

    function kC(CC, FC, zC, IC) {
      return IC < 12 && zC < 2048 ? (CC[FC] = 1 + (IC - 4 << 2) + (zC >>> 8 << 5), CC[FC + 1] = 255 & zC, FC + 2) : (CC[FC] = 2 + (IC - 1 << 2), CC[FC + 1] = 255 & zC, CC[FC + 2] = zC >>> 8, FC + 3)
    }

    function GC(CC, FC, zC, IC) {
      for (; IC >= 68;) FC = kC(CC, FC, zC, 64), IC -= 64;
      return IC > 64 && (FC = kC(CC, FC, zC, 60), IC -= 60), kC(CC, FC, zC, IC)
    }

    function vC(CC, FC, gC, kC, vC) {
      for (var pC = 1; 1 << pC <= gC && pC <= 14;) pC += 1;
      var nC = 32 - (pC -= 1);
      "undefined" === typeof zC[pC] && (zC[pC] = new Uint16Array(1 << pC));
      var MC, NC = zC[pC];
      for (MC = 0; MC < NC.length; MC++) NC[MC] = 0;
      var iC, tC, JC, fC, UC, SC, PC, WC, VC, aC, HC = FC + gC,
        RC = FC,
        OC = FC,
        bC = !0;
      if (gC >= 15)
        for (iC = HC - 15, JC = IC(wC(CC, FC += 1), nC); bC;) {
          SC = 32, fC = FC;
          do {
            if (tC = JC, PC = SC >>> 5, SC += 1, fC = (FC = fC) + PC, FC > iC) {
              bC = !1;
              break
            }
            JC = IC(wC(CC, fC), nC), UC = RC + NC[tC], NC[tC] = FC - RC
          } while (!cC(CC, FC, UC));
          if (!bC) break;
          vC = yC(CC, OC, FC - OC, kC, vC);
          do {
            for (WC = FC, VC = 4; FC + VC < HC && CC[FC + VC] === CC[UC + VC];) VC += 1;
            if (FC += VC, vC = GC(kC, vC, WC - UC, VC), OC = FC, FC >= iC) {
              bC = !1;
              break
            }
            NC[IC(wC(CC, FC - 1), nC)] = FC - 1 - RC, UC = RC + NC[aC = IC(wC(CC, FC), nC)], NC[aC] = FC - RC
          } while (cC(CC, FC, UC));
          if (!bC) break;
          JC = IC(wC(CC, FC += 1), nC)
        }
      return OC < HC && (vC = yC(CC, OC, HC - OC, kC, vC)), vC
    }

    function pC(CC, FC, zC) {
      do {
        FC[zC] = 127 & CC, (CC >>>= 7) > 0 && (FC[zC] += 128), zC += 1
      } while (CC > 0);
      return zC
    }

    function nC(CC) {
      this.array = CC
    }
    nC.prototype.maxCompressedLength = function() {
      var CC = this.array.length;
      return 32 + CC + Math.floor(CC / 6)
    }, nC.prototype.compressToBuffer = function(CC) {
      var FC, zC = this.array,
        IC = zC.length,
        wC = 0,
        cC = 0;
      for (cC = pC(IC, CC, cC); wC < IC;) cC = vC(zC, wC, FC = Math.min(IC - wC, 65536), CC, cC), wC += FC;
      return cC
    }, FC.c = nC
  },
  43509: (CC, FC) => {
    var zC = [0, 255, 65535, 16777215, 4294967295];

    function IC(CC, FC, zC, IC, wC) {
      var cC;
      for (cC = 0; cC < wC; cC++) zC[IC + cC] = CC[FC + cC]
    }

    function wC(CC, FC, zC, IC) {
      var wC;
      for (wC = 0; wC < IC; wC++) CC[FC + wC] = CC[FC - zC + wC]
    }

    function cC(CC) {
      this.array = CC, this.pos = 0
    }
    cC.prototype.readUncompressedLength = function() {
      for (var CC, FC, zC = 0, IC = 0; IC < 32 && this.pos < this.array.length;) {
        if (CC = this.array[this.pos], this.pos += 1, (FC = 127 & CC) << IC >>> IC !== FC) return -1;
        if (zC |= FC << IC, CC < 128) return zC;
        IC += 7
      }
      return -1
    }, cC.prototype.uncompressToBuffer = function(CC) {
      for (var FC, cC, gC, yC, kC = this.array, GC = kC.length, vC = this.pos, pC = 0; vC < kC.length;)
        if (FC = kC[vC], vC += 1, 0 === (3 & FC)) {
          if ((cC = 1 + (FC >>> 2)) > 60) {
            if (vC + 3 >= GC) return !1;
            gC = cC - 60, cC = 1 + ((cC = kC[vC] + (kC[vC + 1] << 8) + (kC[vC + 2] << 16) + (kC[vC + 3] << 24)) & zC[gC]), vC += gC
          }
          if (vC + cC > GC) return !1;
          IC(kC, vC, CC, pC, cC), vC += cC, pC += cC
        } else {
          switch (3 & FC) {
            case 1:
              cC = 4 + (FC >>> 2 & 7), yC = kC[vC] + (FC >>> 5 << 8), vC += 1;
              break;
            case 2:
              if (vC + 1 >= GC) return !1;
              cC = 1 + (FC >>> 2), yC = kC[vC] + (kC[vC + 1] << 8), vC += 2;
              break;
            case 3:
              if (vC + 3 >= GC) return !1;
              cC = 1 + (FC >>> 2), yC = kC[vC] + (kC[vC + 1] << 8) + (kC[vC + 2] << 16) + (kC[vC + 3] << 24), vC += 4
          }
          if (0 === yC || yC > pC) return !1;
          wC(CC, pC, yC, cC), pC += cC
        } return !0
    }, FC.b = cC
  },
  43496: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      SessionReplayRecorder: () => Jz
    });
    const IC = {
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
      wC = {
        ...IC,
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
      cC = {
        desktop: IC,
        mobile: {
          ...wC,
          maxFps: 5
        },
        tablet: wC
      };
    var gC = zC(6469),
      yC = zC(1821),
      kC = zC(37),
      GC = zC(40012);
    const vC = [2, 4, 9, 3],
      pC = gC.g,
      nC = [pC.MouseInteraction, pC.MouseMove, pC.TouchMove],
      MC = [pC.MouseMove, pC.MouseInteraction, pC.Scroll, pC.ViewportResize, pC.Input, pC.TouchMove, pC.MediaInteraction, pC.Drag],
      NC = new Map([
        ["warn", "warn"],
        ["countReset", "warn"],
        ["error", "error"],
        ["assert", "error"]
      ]);

    function iC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return !1;
      const FC = CC.timestamp;
      return "number" === typeof FC && FC > 0 && FC <= 864e13
    }

    function tC(CC) {
      var FC;
      return CC.type === gC.e.IncrementalSnapshot ? null === (FC = CC.data) || void 0 === FC ? void 0 : FC.source : void 0
    }

    function JC(CC) {
      var FC;
      return MC.includes(tC(CC)) || CC.type === gC.e.Custom && (null === (FC = CC.data) || void 0 === FC ? void 0 : FC.tag) === gC.q.active
    }

    function fC(CC) {
      var FC;
      const zC = CC.data;
      if (CC.type === gC.e.Custom && "$json_ld" === (null === zC || void 0 === zC ? void 0 : zC.tag)) return;
      const IC = "string" === typeof(null === zC || void 0 === zC ? void 0 : zC.href) ? zC.href.trim() : void 0,
        wC = "string" === typeof(null === zC || void 0 === zC || null === (FC = zC.payload) || void 0 === FC ? void 0 : FC.href) ? zC.payload.href.trim() : void 0;
      return IC || wC || void 0
    }
    class UC {
      constructor() {
        this.eventCount = 0, this.messageCount = 0, this.clickCount = 0, this.keypressCount = 0, this.mouseActivityCount = 0, this.consoleLogCount = 0, this.consoleWarnCount = 0, this.consoleErrorCount = 0, this.firstUrl = null, this.urls = new Set, this.urlsLength = 0, this.timestamps = [], this.active = []
      }
      addMessage() {
        this.messageCount++
      }
      addEvent(CC) {
        this.eventCount++;
        const FC = tC(CC);
        this.timestamps.push(CC.timestamp), this.active.push(JC(CC));
        const zC = fC(CC);
        zC && this.addUrl(zC), FC === pC.MouseInteraction && vC.includes(CC.data.type) && this.clickCount++, FC === pC.Input && this.keypressCount++, nC.includes(FC) && this.mouseActivityCount++;
        const IC = CC.data;
        if (CC.type === gC.e.Plugin && "rrweb/console@1" === (null === IC || void 0 === IC ? void 0 : IC.plugin)) {
          var wC;
          const CC = NC.get(null === (wC = IC.payload) || void 0 === wC ? void 0 : wC.level);
          "warn" === CC ? this.consoleWarnCount++ : "error" === CC ? this.consoleErrorCount++ : this.consoleLogCount++
        }
      }
      finish(CC) {
        if (0 === this.messageCount) throw new Error("A page recording chunk needs a message before its summary");
        return {
          eventCount: this.eventCount,
          messageCount: this.messageCount,
          size: CC,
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
      addUrl(CC) {
        const FC = CC.slice(0, GC.o);
        this.firstUrl ??= FC, this.urls.size < GC.n && !this.urls.has(FC) && this.urlsLength + FC.length <= GC.j && (this.urls.add(FC), this.urlsLength += FC.length)
      }
      activeMs() {
        var CC;
        const FC = this.timestamps.map(((CC, FC) => FC)).sort(((CC, FC) => this.timestamps[CC] - this.timestamps[FC]));
        let zC = 0,
          IC = null,
          wC = 0;
        for (const gC of FC) {
          const CC = this.timestamps[gC],
            FC = this.active[gC],
            yC = !IC || FC && !IC.isActive || IC.isActive && wC + 5e3 < CC;
          var cC;
          if (wC = FC ? CC : wC, yC) null !== (cC = IC) && void 0 !== cC && cC.isActive && (zC += Math.max(1, IC.end - IC.start)), IC = {
            start: CC,
            end: CC,
            isActive: FC
          };
          else IC.end = CC
        }
        return null !== (CC = IC) && void 0 !== CC && CC.isActive && (zC += Math.max(1, IC.end - IC.start)), Math.floor(zC)
      }
    }
    const SC = GC.i / 3;
    class PC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1048576;
        this.chunkChars = CC, this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new UC, this.chunkIndex = 0, this.tailedLines = 0, this.tailedChars = 0
      }
      get isEmpty() {
        return 0 === this.lines.length
      }
      get tooBigForExit() {
        return this.holdsSnapshot || this.chars >= 262144
      }
      add(CC) {
        const FC = CC.events.filter(iC),
          zC = FC.map((FC => JSON.stringify([CC.windowId, FC]) + "\n"));
        if (0 === zC.length) return [];
        const IC = [],
          wC = zC.reduce(((CC, FC) => CC + FC.length), 0);
        !this.isEmpty && this.chars + wC > this.chunkChars && IC.push(this.finish());
        let cC = !1;
        return FC.forEach(((CC, FC) => {
          const wC = zC[FC];
          !this.isEmpty && this.chars + wC.length > this.chunkChars && (IC.push(this.finish()), cC = !1), cC || (this.counter.addMessage(), cC = !0), this.counter.addEvent(CC), this.lines.push(wC), this.chars += wC.length, this.startMs = Math.min(this.startMs, CC.timestamp), this.endMs = Math.max(this.endMs, CC.timestamp), this.holdsSnapshot ||= CC.type === gC.e.FullSnapshot || CC.type === gC.e.Meta
        })), IC.filter((CC => null !== CC))
      }
      finish() {
        if (this.isEmpty) return null;
        const {
          startMs: CC,
          endMs: FC,
          counter: zC,
          holdsSnapshot: IC,
          chunkIndex: wC,
          tailedChars: cC
        } = this, gC = {
          text: this.lines.join(""),
          startMs: CC,
          endMs: FC,
          counter: zC,
          holdsSnapshot: IC,
          chunkIndex: wC,
          tailedChars: cC
        };
        return this.reset(), gC
      }
      takeTail() {
        if (this.tailedLines === this.lines.length || this.chars > SC) return null;
        const CC = {
          chunkIndex: this.chunkIndex,
          fromChar: this.tailedChars,
          text: this.lines.slice(this.tailedLines).join(""),
          startMs: this.startMs,
          endMs: this.endMs,
          summary: this.counter.finish(0)
        };
        return this.tailedLines = this.lines.length, this.tailedChars = this.chars, CC
      }
      reset() {
        this.lines = [], this.chars = 0, this.startMs = 1 / 0, this.endMs = -1 / 0, this.holdsSnapshot = !1, this.counter = new UC, this.chunkIndex++, this.tailedLines = 0, this.tailedChars = 0
      }
    }

    function WC(CC) {
      let {
        text: FC
      } = CC;
      return FC.length <= SC
    }

    function VC(CC) {
      const {
        text: FC,
        startMs: zC,
        endMs: IC,
        counter: wC,
        chunkIndex: cC,
        tailedChars: gC
      } = CC;
      return gC !== FC.length && WC(CC) ? {
        chunkIndex: cC,
        fromChar: gC,
        text: FC.slice(gC),
        startMs: zC,
        endMs: IC,
        summary: wC.finish(0)
      } : null
    }

    function aC(CC) {
      let {
        text: FC
      } = CC;
      return FC.length <= GC.i || (console.warn(`Session replay: dropped a page recording chunk of ${FC.length} characters, over the size limits`), !1)
    }

    function HC(CC, FC) {
      let {
        startMs: zC,
        endMs: IC,
        counter: wC,
        holdsSnapshot: cC
      } = CC, {
        bytes: gC,
        inflatedBytes: yC
      } = FC;
      return gC.byteLength > GC.e || yC > GC.i ? (console.warn(`Session replay: dropped a ${yC}-byte page recording chunk, over the size limits`), null) : {
        bytes: gC,
        startMs: zC,
        endMs: IC,
        summary: wC.finish(yC),
        holdsSnapshot: cC
      }
    }
    var RC = zC(43498);
    class OC {
      constructor(CC, FC, zC, IC, wC) {
        this.uploader = CC, this.timing = FC, this.journal = zC, this.packer = IC, this.exit = wC, this.writer = new PC, this.cutNext = !1, this.packing = [], this.tailTimer = null, this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      add(CC) {
        this.pack(this.writer.add(CC)), (this.cutNext || this.timing.cutsEachBatch() || this.writer.tooBigForExit) && (this.cutNext = !1, this.cut());
        const FC = this.journal;
        null === FC || null !== this.tailTimer || this.writer.isEmpty || (this.tailTimer = setTimeout((() => {
          this.tailTimer = null;
          const CC = this.writer.takeTail();
          null !== CC && FC.domTail(CC)
        }), 1e3))
      }
      cutAfterNextBatch() {
        this.cutNext = !0
      }
      cut() {
        const CC = this.writer.finish();
        this.pack(null === CC ? [] : [CC])
      }
      cutOnTimer() {
        this.cutForVideoSinceTick || this.cut(), this.cutForVideoSinceTick = !1, this.tickedSinceVideoCut = !0
      }
      cutForVideo() {
        if (!this.tickedSinceVideoCut || this.writer.isEmpty) return;
        this.tickedSinceVideoCut = !1, this.cutForVideoSinceTick = !0, this.cut();
        const CC = this.packing[this.packing.length - 1];
        return void 0 !== CC ? new Promise((FC => {
          const zC = CC.onQueued;
          CC.onQueued = () => {
            null === zC || void 0 === zC || zC(), FC()
          }
        })) : void 0
      }
      close() {
        null !== this.tailTimer && (clearTimeout(this.tailTimer), this.tailTimer = null), this.packer.close()
      }
      pack(CC) {
        const FC = CC.filter((CC => {
            const FC = aC(CC);
            var zC;
            FC || (null === (zC = this.journal) || void 0 === zC || zC.domTailDropped(CC.chunkIndex));
            return FC
          })),
          zC = this.journalWorks() && FC.every((CC => WC(CC))) && this.packing.every((CC => CC.journalled));
        if (this.timing.packsNow(zC)) {
          for (const CC of FC) this.packing.push({
            text: CC,
            packed: null,
            journalled: this.tailHolds(CC)
          });
          for (const CC of [...this.packing]) this.packHere(CC);
          return this.packer.forgetWaiting(), void this.queuePacked()
        }
        for (const IC of FC) {
          const CC = null === this.journal ? null : VC(IC);
          null !== CC && this.journal.domTail(CC);
          const FC = {
            text: IC,
            packed: null,
            journalled: this.tailHolds(IC)
          };
          this.packing.push(FC), this.packer.pack(IC.text).then((CC => {
            FC.packed = CC, this.queuePacked()
          }), (() => {
            this.packHere(FC), this.queuePacked()
          }))
        }
      }
      packHere(CC) {
        const FC = this.packing.indexOf(CC);
        if (!(FC < 0)) try {
          CC.packed ??= (0, RC.c)(CC.text.text)
        } catch (wC) {
          var zC, IC;
          console.warn("Session replay couldn't pack a page chunk, so dropped it.", wC), this.packing.splice(FC, 1), null === (zC = this.journal) || void 0 === zC || zC.domTailDropped(CC.text.chunkIndex), null === (IC = CC.onQueued) || void 0 === IC || IC.call(CC)
        }
      }
      journalWorks() {
        return null !== this.journal && this.journal.working
      }
      tailHolds(CC) {
        return this.journalWorks() && WC(CC)
      }
      queuePacked() {
        for (; this.packing.length > 0 && null !== this.packing[0].packed;) {
          const {
            text: CC,
            packed: FC,
            onQueued: zC
          } = this.packing.shift();
          this.enqueue(CC.chunkIndex, HC(CC, FC)), null === zC || void 0 === zC || zC()
        }
      }
      enqueue(CC, FC) {
        var zC, IC;
        if (null === FC) return void(null === (IC = this.journal) || void 0 === IC || IC.domTailDropped(CC));
        const {
          startMs: wC,
          endMs: cC,
          summary: gC,
          holdsSnapshot: yC
        } = FC, kC = FC.bytes.buffer, GC = {
          startMs: wC,
          endMs: cC,
          byteLength: kC.byteLength,
          summary: gC
        }, vC = {
          kind: "dom",
          contentType: "application/octet-stream",
          bytes: kC,
          meta: {
            type: "dom",
            chunk: GC
          },
          dropLast: yC
        };
        if (null !== (zC = this.exit) && void 0 !== zC && zC.takes(kC.byteLength)) return void this.exit.send(vC, CC);
        const pC = this.uploader.enqueue(vC);
        var nC, MC;
        null === pC ? null === (nC = this.journal) || void 0 === nC || nC.domTailDropped(CC) : null === (MC = this.journal) || void 0 === MC || MC.domQueued(pC, kC, GC, CC)
      }
    }
    var bC = zC(43527),
      xC = zC(43541),
      ZC = zC(7020),
      EC = zC(43530),
      QC = zC(10546),
      DC = zC(43537),
      uC = zC(43555),
      qC = zC(43561),
      dC = zC(43564);

    function hC() {
      return (0, DC.c)().manifestUrl
    }
    const TC = {
      sendIntervalMs: 3e4,
      lateFromMs: 1 / 0,
      onSend: () => {},
      onListed: () => {}
    };
    class BC {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.uploadToken = FC, this.sendEnabled = zC, this.manifest = void 0, this.creatorGrants = new Map, this.sendTimer = null, this.ackedVideo = new Map, this.ackedTelemetry = new WeakSet, this.ackedGames = new WeakMap, this.ackedGrants = new Set, this.pendingDom = new Set, this.sending = !1, this.retries = 0, this.queuedSend = null, this.options = void 0, this.options = {
          ...TC,
          ...IC
        };
        const wC = Math.round((0, EC.c)());
        this.manifest = {
          recordingId: CC,
          startedAtMs: wC,
          endedAtMs: wC,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        }
      }
      get contents() {
        return this.manifest
      }
      setVideoSegment(CC, FC, zC) {
        const IC = {
            sequence: CC,
            ...FC,
            startMs: Math.round(FC.startMs),
            endMs: Math.round(FC.endMs),
            ...null === zC ? {} : {
              parts: zC
            }
          },
          wC = this.manifest.videoSegments.findIndex((FC => FC.sequence === CC)); - 1 === wC ? this.manifest.videoSegments.push(IC) : this.manifest.videoSegments[wC] = IC, this.sendSoon()
      }
      setStill(CC, FC) {
        var zC, IC;
        CC > (null !== (zC = null === (IC = this.manifest.still) || void 0 === IC ? void 0 : IC.atMs) && void 0 !== zC ? zC : -1 / 0) && (this.manifest.still = {
          atMs: Math.round(CC),
          sequence: FC
        }, this.sendSoon())
      }
      addTelemetrySegment(CC, FC, zC) {
        this.manifest.telemetrySegments.push({
          sequence: CC,
          startMs: Math.round(FC),
          endMs: Math.round(zC)
        }), this.sendSoon()
      }
      addDomSegment(CC) {
        this.pendingDom.add(CC), this.sendSoon(2e3)
      }
      addCreatorGrant(CC, FC) {
        this.creatorGrants.set(CC, FC)
      }
      gameJoined(CC) {
        this.gameLeft(), this.manifest.games.push({
          ...CC,
          joinedAtMs: Math.round((0, EC.c)()),
          leftAtMs: null,
          lowFps: !1,
          hadError: !1
        })
      }
      flagLastGameQuitAfterDeath(CC) {
        const FC = this.manifest.games.at(-1);
        return !(!FC || (null === CC ? null !== FC.leftAtMs : FC.gameNameWithVariation !== CC)) && (FC.quitAfterDeath = !0, !0)
      }
      flagCurrentGame(CC) {
        const FC = this.manifest.games.at(-1);
        FC && null === FC.leftAtMs && (FC[CC] = !0)
      }
      updateCurrentStay(CC) {
        var FC, zC, IC;
        const wC = this.manifest.games.at(-1);
        if (!wC || null !== wC.leftAtMs) return !1;
        const cC = (0, QC.m)(wC.furthestStep, CC.furthestStep),
          gC = Math.max(null !== (FC = wC.unboundKeyPresses) && void 0 !== FC ? FC : 0, null !== (zC = CC.unboundKeyPresses) && void 0 !== zC ? zC : 0);
        return (cC !== wC.furthestStep || gC !== (null !== (IC = wC.unboundKeyPresses) && void 0 !== IC ? IC : 0)) && (void 0 !== cC && (wC.furthestStep = cC), gC > 0 && (wC.unboundKeyPresses = gC), !0)
      }
      gameLeft() {
        const CC = this.manifest.games.at(-1);
        CC && null === CC.leftAtMs && (CC.leftAtMs = Math.round((0, EC.c)()))
      }
      sendSoon() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.options.sendIntervalMs;
        this.schedule(CC, (() => []))
      }
      sendShortly(CC) {
        this.schedule(1e3, CC)
      }
      send() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        var FC;
        if (this.sending) return void(this.queuedSend = XC(null !== (FC = this.queuedSend) && void 0 !== FC ? FC : [], CC));
        const zC = this.prepareSend(CC);
        null !== zC && (this.sending = !0, this.postInTurn(zC).then((CC => {
          this.sending = !1, this.retries = "retryLater" === CC ? this.retries + 1 : 0;
          const FC = this.queuedSend;
          null !== FC ? (this.queuedSend = null, this.send(FC)) : "retryLater" === CC && this.retries <= 10 && this.sendSoon()
        })))
      }
      sendFinal() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const {
            request: zC
          }
          of null !== (FC = this.prepareSend(CC)) && void 0 !== FC ? FC : []) {
          var FC;
          uC.h.sendBeacon(hC(), JSON.stringify(zC)) || (0, qC.c)(hC(), zC)
        }
      }
      async postInTurn(CC) {
        for (const {
            request: FC,
            items: zC
          }
          of CC) {
          const CC = await (0, qC.c)(hC(), FC);
          if ("retryLater" === CC) return CC;
          for (const FC of zC) FC.ack("uploaded" === CC);
          this.retries = 0
        }
        return "uploaded"
      }
      schedule(CC, FC) {
        const zC = Date.now() + CC;
        if (!this.sendEnabled || null !== this.sendTimer && this.sendTimer.dueMs <= zC) return;
        null !== this.sendTimer && clearTimeout(this.sendTimer.timer);
        const IC = setTimeout((() => {
          this.send(FC())
        }), CC);
        this.sendTimer = {
          timer: IC,
          dueMs: zC
        }
      }
      prepareSend(CC) {
        if (null !== this.sendTimer && (clearTimeout(this.sendTimer.timer), this.sendTimer = null), !this.sendEnabled) return null;
        this.manifest.endedAtMs = Math.round((0, EC.c)());
        const FC = this.pendingItems(CC);
        return this.options.onSend({
          ...this.manifest,
          games: FC.flatMap((CC => "games" === CC.list ? [CC.value] : []))
        }), (0, dC.c)(this.requestBase(this.manifest.endedAtMs), FC)
      }
      requestBase(CC) {
        const {
          recordingId: FC,
          startedAtMs: zC,
          still: IC
        } = this.manifest;
        return {
          uploadToken: this.uploadToken,
          manifest: {
            recordingId: FC,
            startedAtMs: zC,
            endedAtMs: CC,
            videoSegments: [],
            telemetrySegments: [],
            games: [],
            ...void 0 === IC ? {} : {
              still: IC
            }
          },
          creatorGrants: [],
          ...Date.now() >= this.options.lateFromMs ? {
            late: !0
          } : {}
        }
      }
      pendingItems(CC) {
        const FC = [];
        for (const IC of this.creatorGrants.values()) this.ackedGrants.has(IC) || FC.push({
          list: "creatorGrants",
          value: IC,
          ack: () => {
            this.ackedGrants.add(IC)
          }
        });
        for (const IC of this.manifest.games) {
          const CC = JSON.stringify(IC);
          this.ackedGames.get(IC) !== CC && FC.push({
            list: "games",
            value: {
              ...IC
            },
            ack: () => {
              this.ackedGames.set(IC, CC)
            }
          })
        }
        for (const IC of this.manifest.videoSegments) this.ackedVideo.get(IC.sequence) !== IC && FC.push({
          list: "videoSegments",
          value: IC,
          ack: CC => {
            this.ackedVideo.set(IC.sequence, IC), CC && this.options.onListed({
              list: "videoSegments",
              value: IC
            })
          }
        });
        const zC = new Set;
        for (const IC of this.manifest.telemetrySegments) zC.add(IC.sequence), this.ackedTelemetry.has(IC) || FC.push({
          list: "telemetrySegments",
          value: IC,
          ack: CC => {
            this.ackedTelemetry.add(IC), CC && this.options.onListed({
              list: "telemetrySegments",
              value: IC
            })
          }
        });
        for (const IC of this.pendingDom) FC.push({
          list: "domSegments",
          value: IC,
          ack: CC => {
            this.pendingDom.delete(IC), CC && this.options.onListed({
              list: "domSegments",
              value: IC
            })
          }
        });
        for (const IC of XC([], CC)) zC.has(IC.sequence) || FC.push({
          list: "telemetrySegments",
          value: IC,
          ack: () => {}
        });
        return FC
      }
    }

    function XC(CC, FC) {
      const zC = [...CC];
      for (const IC of FC) zC.some((CC => CC.sequence === IC.sequence)) || zC.push({
        sequence: IC.sequence,
        startMs: Math.round(IC.startMs),
        endMs: Math.round(IC.endMs)
      });
      return zC
    }
    class mC {
      constructor(CC, FC, zC, IC) {
        this.manifest = CC, this.uploader = FC, this.journal = zC, this.leaving = IC
      }
      takes(CC) {
        return this.leaving() && CC <= xC.d
      }
      send(CC, FC) {
        var zC;
        const IC = this.uploader.takeSequence("dom"),
          {
            chunk: wC
          } = CC.meta;
        null === (zC = this.journal) || void 0 === zC || zC.domQueued(IC, CC.bytes, wC, FC);
        const cC = this.manifest.requestBase(Math.max(Math.round((0, EC.c)()), wC.endMs)),
          gC = {
            ...cC,
            manifest: {
              ...cC.manifest,
              domSegments: [{
                sequence: IC,
                ...wC
              }]
            },
            domChunks: [(0, ZC.h)(new Uint8Array(CC.bytes))]
          };
        (0, qC.c)(hC(), gC).then((FC => {
          var zC;
          "uploaded" === FC ? null === (zC = this.journal) || void 0 === zC || zC.domSettled(IC) : this.uploader.enqueue({
            ...CC,
            sequence: IC
          })
        }))
      }
    }

    function LC() {
      const CC = {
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
      return window.sessionReplayDebug = CC, CC
    }
    var lC = zC(6627),
      eC = zC(119),
      sC = zC(125),
      jC = zC(53),
      KC = zC(8089);
    const YC = {
      logStats: !1
    };

    function rC(CC) {
      const FC = jC.k.getItem(CC);
      return "number" === typeof FC && Number.isFinite(FC) ? FC : null
    }

    function AC(CC, FC, zC, IC) {
      const wC = jC.k.getItem(CC);
      return wC === FC ? [(0, eC.getOperatingSystem)()] : wC === zC ? [] : IC
    }

    function oC(CC) {
      const FC = jC.k.getItem("replayGrab");
      return "stream" === FC ? [(0, lC.c)()] : "videoFrame" === FC || "bitmap" === FC ? [] : CC
    }

    function CF(CC) {
      var FC, zC, IC, wC;
      const gC = cC[CC],
        yC = rC("replayLowMemoryFps");
      return {
        ...gC,
        maxFps: null !== (FC = rC("replayMaxFps")) && void 0 !== FC ? FC : gC.maxFps,
        maxMacroblocks: null !== (zC = rC("replayMaxMacroblocks")) && void 0 !== zC ? zC : gC.maxMacroblocks,
        captureBudgetMsPerSecond: null !== (IC = rC("replayCaptureBudgetMs")) && void 0 !== IC ? IC : gC.captureBudgetMsPerSecond,
        captureFrameCostFloorMs: null !== (wC = rC("replayCaptureCostFloorMs")) && void 0 !== wC ? wC : gC.captureFrameCostFloorMs,
        softwareEncoderPlatforms: AC("replayEncoder", "software", "hardware", gC.softwareEncoderPlatforms),
        videoFrameGrabPlatforms: AC("replayGrab", "videoFrame", "bitmap", gC.videoFrameGrabPlatforms),
        streamGrabEngines: oC(gC.streamGrabEngines),
        lowMemoryVideo: null === yC ? gC.lowMemoryVideo : {
          ...gC.lowMemoryVideo,
          maxFps: yC
        }
      }
    }

    function FF() {
      var CC;
      const FC = null !== (CC = (0, KC.i)() ? sC.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== CC ? CC : jC.k.getItem("replayPostHogHost");
      return "string" === typeof FC && FC.length > 0 ? {
        apiHost: FC,
        projectApiKey: "dry-run"
      } : null
    }
    var zF = zC(40006),
      IF = zC(1555),
      wF = zC(43572),
      cF = zC(43578);

    function gF(CC) {
      return `replayJoiner/${CC}`
    }
    class yF {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uC.h;
        this.baseUrl = CC, this.keepalive = FC
      }
      postPart(CC, FC) {
        const zC = (0, wF.e)(CC, FC),
          IC = zF.o + (0, zF.v)(zC.size);
        return this.post(zF.g, zC, zC.size, IC, CC.sequence)
      }
      finish(CC) {
        const FC = JSON.stringify(CC);
        return this.post(zF.b, FC, (0, uC.j)(FC), 2 * zF.o, CC.sequence)
      }
      release(CC) {
        return !this.keepalive.isInFlight(gF(CC.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${zF.l}`, JSON.stringify(CC))
      }
      async post(CC, FC, zC, IC, wC) {
        const cC = `${this.baseUrl}${CC}`,
          gC = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: FC,
            signal: (0, IF.n)(IC)
          },
          yC = zC <= uC.d ? await this.keepalive.fetch(cC, gC, zC, gF(wC)) : await fetch(cC, gC);
        if (!yC.ok) throw new cF.e(`Part joiner ${CC} failed with ${yC.status}`, yC.status);
        return await yC.json()
      }
    }

    function kF(CC) {
      return {
        releaseUrl: `${CC.url}${zF.l}`,
        token: CC.token,
        relay: {
          url: `${CC.url}${zF.h}`,
          maxBytes: zF.d
        }
      }
    }
    var GF = zC(8099);

    function vF(CC) {
      return {
        ...CC,
        videoSegments: [],
        telemetrySegments: [],
        games: CC.games.map((CC => ({
          ...CC
        })))
      }
    }
    class pF {
      constructor(CC, FC, zC, IC) {
        var wC;
        this.journal = CC, this.record = void 0, this.landedVideo = new Map, this.record = {
          recordingId: FC.recordingId,
          uploadToken: FC.uploadToken,
          expiresAtMs: FC.expiresAtMs,
          nextVideoSequence: 0,
          manifest: vF(zC),
          endpoints: IC,
          lateUploadUntilMs: FC.expiresAtMs + xC.h,
          ...void 0 === FC.partJoiner ? {} : {
            partJoiner: kF(FC.partJoiner)
          }
        }, null === (wC = navigator.locks) || void 0 === wC || wC.request((0, GF.s)(FC.recordingId), (() => new Promise((() => {})))), this.putRecording()
      }
      get recordingId() {
        return this.record.recordingId
      }
      get working() {
        return this.journal.working
      }
      manifestSent(CC) {
        this.record.manifest = vF(CC), this.putRecording()
      }
      videoQueued(CC, FC) {
        this.record.nextVideoSequence = Math.max(this.record.nextVideoSequence, FC + 1), this.setMarker(), this.journal.putVideoSequence(this.snapshot(), CC, FC)
      }
      videoPartLanded(CC, FC, zC) {
        this.landedVideo.set(CC, {
          segmentId: CC,
          ...FC
        }), this.putRecording(), this.journal.putVideoProgress({
          recordingId: this.record.recordingId,
          segmentId: CC,
          ...FC
        }, zC)
      }
      telemetryQueued(CC, FC, zC, IC) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: CC,
          startMs: zC,
          endMs: IC,
          bytes: FC
        })
      }
      videoUploaded(CC) {
        this.journal.removeVideoChunks(this.record.recordingId, CC)
      }
      videoSettled(CC) {
        this.landedVideo.delete(CC), this.journal.removeVideo(this.record.recordingId, CC)
      }
      telemetryLanded(CC, FC, zC, IC) {
        this.journal.putTelemetry({
          recordingId: this.record.recordingId,
          sequence: CC,
          startMs: zC,
          endMs: IC,
          bytes: FC,
          landed: !0
        })
      }
      telemetrySettled(CC) {
        this.journal.removeTelemetry(this.record.recordingId, CC)
      }
      domQueued(CC, FC, zC, IC) {
        var wC;
        this.record.nextDomSequence = Math.max(null !== (wC = this.record.nextDomSequence) && void 0 !== wC ? wC : 0, CC + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
          recordingId: this.record.recordingId,
          sequence: CC,
          chunk: zC,
          bytes: FC
        }, IC)
      }
      domTail(CC) {
        this.journal.putDomTail({
          recordingId: this.record.recordingId,
          ...CC
        })
      }
      domTailDropped(CC) {
        this.journal.removeDomTail(this.record.recordingId, CC)
      }
      domLanded(CC, FC) {
        this.journal.putDom({
          recordingId: this.record.recordingId,
          sequence: CC,
          chunk: FC,
          bytes: null
        })
      }
      domSettled(CC) {
        this.journal.removeDom(this.record.recordingId, CC)
      }
      timelineQueued(CC) {
        this.journal.putTimeline({
          recordingId: this.record.recordingId,
          uuid: CC.uuid,
          event: CC
        })
      }
      timelineSettled(CC) {
        this.journal.removeTimeline(this.record.recordingId, CC)
      }
      setMarker() {
        jC.k.setItem(GF.m, !0)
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
    class nF {
      constructor(CC) {
        this.deps = CC, this.pageHiding = !1, this.exitFlushedAtMs = -1 / 0
      }
      get isHiding() {
        return this.pageHiding
      }
      listen(CC) {
        document.addEventListener("visibilitychange", (() => {
          const CC = document.hidden;
          this.deps.writeEvent(CC ? "hidden" : "visible"), this.deps.postToWorker({
            type: "hidden",
            hidden: CC
          }), CC ? (this.flushTelemetryOnExit(), this.deps.stills.upload(), this.deps.manifest.send(this.uploadingTelemetry()), this.deps.cutPageRecording()) : this.exitFlushedAtMs = -1 / 0
        }), {
          signal: CC
        }), window.addEventListener("pageshow", (() => {
          this.pageHiding = !1
        }), {
          signal: CC
        }), window.addEventListener("pagehide", (CC => {
          this.pageHiding = !0, this.deps.postToWorker({
            type: "flush"
          }), this.flushTelemetryOnExit(), this.deps.cutPageRecording(), this.deps.stills.beacon(), this.sendManifest(), CC.persisted || this.deps.releaseJoined()
        }), {
          signal: CC
        })
      }
      flushTelemetryOnExit() {
        const CC = performance.now();
        CC - this.exitFlushedAtMs > 1e3 && (this.deps.flushTelemetry(), this.exitFlushedAtMs = CC)
      }
      sendManifest() {
        this.pageHiding ? this.deps.manifest.sendFinal(this.uploadingTelemetry()) : this.deps.manifest.send()
      }
      segmentLanded() {
        this.pageHiding ? this.sendManifest() : this.deps.isStopped() ? this.deps.manifest.send(this.uploadingTelemetry()) : document.hidden && this.deps.manifest.sendShortly((() => this.uploadingTelemetry()))
      }
      uploadingTelemetry() {
        return this.deps.queuedUploads().flatMap((CC => {
          let {
            sequence: FC,
            meta: zC
          } = CC;
          return "telemetry" === zC.type ? [{
            sequence: FC,
            startMs: zC.startMs,
            endMs: zC.endMs
          }] : []
        }))
      }
    }
    var MF = zC(42269),
      NF = zC.n(MF);

    function iF() {
      return NF()('/*! For license information please see sessionReplayVideo.worker.41bd3ead.worker.js.LICENSE.txt */\n(()=>{var CC={10:()=>{}},FC={};function zC(IC){var wC=FC[IC];if(void 0!==wC)return wC.exports;var cC=FC[IC]={exports:{}};return CC[IC](cC,cC.exports,zC),cC.exports}(()=>{var CC,FC=Object.getPrototypeOf?CC=>Object.getPrototypeOf(CC):CC=>CC.__proto__;zC.t=function(IC,wC){if(1&wC&&(IC=this(IC)),8&wC)return IC;if("object"===typeof IC&&IC){if(4&wC&&IC.__esModule)return IC;if(16&wC&&"function"===typeof IC.then)return IC}var cC=Object.create(null);zC.r(cC);var gC={};CC=CC||[null,FC({}),FC([]),FC(FC)];for(var yC=2&wC&&IC;"object"==typeof yC&&!~CC.indexOf(yC);yC=FC(yC))Object.getOwnPropertyNames(yC).forEach((CC=>gC[CC]=()=>IC[CC]));return gC.default=()=>IC,zC.d(cC,gC),cC}})(),zC.d=(CC,FC)=>{for(var IC in FC)zC.o(FC,IC)&&!zC.o(CC,IC)&&Object.defineProperty(CC,IC,{enumerable:!0,get:FC[IC]})},zC.o=(CC,FC)=>Object.prototype.hasOwnProperty.call(CC,FC),zC.r=CC=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(CC,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(CC,"__esModule",{value:!0})};let IC=Date.now()-performance.now();function wC(){const CC=performance.now(),FC=Date.now();return Math.abs(FC-(CC+IC))>20&&(IC=FC-CC),CC+IC}class cC{constructor(){this.offsetMs=1/0}get epochOffsetMs(){return this.offsetMs}noteArrival(CC){const FC=wC()-CC;(FC<this.offsetMs||FC-this.offsetMs>1e3)&&(this.offsetMs=FC)}recordingMs(CC){return CC/1e3+this.offsetMs}}const gC=[66,88,70,80];function yC(CC){return 8+CC}function kC(CC){return CC.reduce(((CC,FC)=>CC+yC(FC.bytes.byteLength)),9)}function GC(CC){const FC=new Uint8Array(kC(CC)),zC=new DataView(FC.buffer);FC.set(gC,0),zC.setUint8(4,1),zC.setUint32(5,CC.length,!0);let IC=9,wC=9+8*CC.length;for(const cC of CC)zC.setUint32(IC,Math.max(0,Math.round(cC.offsetMs)),!0),zC.setUint32(IC+4,cC.bytes.byteLength,!0),FC.set(new Uint8Array(cC.bytes),wC),IC+=8,wC+=cC.bytes.byteLength;return FC.buffer}const vC=[...[.7,.6,.5,.42,.35].map((CC=>({width:640,quality:CC}))),{width:480,quality:.35},{width:360,quality:.35}],pC=[{width:320,quality:.5},{width:320,quality:.35},{width:240,quality:.35},{width:160,quality:.35}];function nC(){return new MC(vC,28e3)}class MC{constructor(CC,FC){this.steps=CC,this.targetBytes=FC,this.index=0}get step(){return this.steps[this.index]}record(CC){CC>this.targetBytes?this.index=Math.min(this.index+1,this.steps.length-1):CC<.6*this.targetBytes&&(this.index=Math.max(this.index-1,0))}}class NC{constructor(CC){this.post=CC,this.full=nC(),this.small=new MC(pC,6144),this.lastTimestampUs=-1/0,this.encoding=!1,this.failed=!1}offer(CC,FC){if(this.due(CC.timestamp))try{this.start(iC(CC,CC.displayWidth,CC.displayHeight,this.full.step.width),null,FC)}catch(zC){this.fail(zC)}}offerEncoded(CC,FC,zC,IC){if(this.due(zC))try{this.start(CC,FC.slice(0),IC)}catch(wC){this.fail(wC)}}due(CC){return!(this.failed||this.encoding||CC-this.lastTimestampUs<2e6)&&(this.lastTimestampUs=CC,!0)}start(CC,FC,zC){const IC=iC(CC,CC.width,CC.height,this.small.step.width);this.encoding=!0,this.encode(CC,FC,IC,zC).finally((()=>{this.encoding=!1}))}async encode(CC,FC,zC,IC){try{const[wC,cC]=await Promise.all([null!==FC&&void 0!==FC?FC:this.encodeFull(CC),zC.convertToBlob({type:"image/jpeg",quality:this.small.step.quality})]);this.small.record(cC.size);const gC=cC.size<=8192?await cC.arrayBuffer():null;this.post({type:"still",bytes:wC,small:gC,atMs:IC},null===gC?[wC]:[wC,gC])}catch(wC){this.fail(wC)}}async encodeFull(CC){const FC=await CC.convertToBlob({type:"image/jpeg",quality:this.full.step.quality});return this.full.record(FC.size),FC.arrayBuffer()}fail(CC){this.failed=!0,console.warn("Session replay couldn\'t encode a still; recording without one.",CC)}}function iC(CC,FC,zC,IC){const wC=Math.min(IC,FC),cC=Math.max(1,Math.round(zC*wC/FC)),gC=new OffscreenCanvas(wC,cC),yC=gC.getContext("2d");if(null===yC)throw new Error("no 2D context");return yC.drawImage(CC,0,0,wC,cC),gC}function tC(CC){const FC=iC(CC,CC.width,CC.height,16),zC=FC.getContext("2d");if(null===zC)return!1;const{data:IC}=zC.getImageData(0,0,FC.width,FC.height);for(let wC=0;wC<IC.length;wC+=4)if(0!==IC[wC]||0!==IC[wC+1]||0!==IC[wC+2])return!1;return!0}class JC{constructor(CC,FC){this.plan=CC,this.post=FC,this.ladder=nC(),this.clock=new cC,this.still=void 0,this.pack=null,this.nextJournalId=0,this.generation=0,this.encoding=!1,this.hidden=!1,this.stopped=!1,this.still=new NC(FC)}handleFrame(CC,FC,zC){if(this.clock.noteArrival(FC/1e3),this.stopped||this.encoding||this.hidden)return void CC.close();const IC=this.clock.recordingMs(FC),wC=this.pack,cC=null===wC||this.endsPack(wC,IC)?this.ladder.step.width:wC.maxWidth;let gC;try{if(gC=iC(CC,CC.width,CC.height,cC),tC(gC))return void(null!==wC&&this.endsPack(wC,IC)&&this.flush())}catch(yC){return void this.fail(yC)}finally{CC.close()}this.encoding=!0,this.encode(gC,{atMs:IC,timestampUs:FC,maxWidth:cC,generation:this.generation},zC).finally((()=>{this.encoding=!1}))}setHidden(CC){this.hidden=CC,CC&&this.flush()}flush(){this.generation++;const CC=this.pack;if(this.pack=null,null===CC||0===CC.frames.length)return;const FC=this.nextJournalId++,zC=GC(CC.frames);this.post({type:"videoSegmentOpened",journalId:FC}),this.post({type:"videoPart",journalId:FC,index:0,bytes:zC,meta:{startMs:CC.startMs,endMs:CC.lastMs+CC.frameMs,width:CC.width,height:CC.height,codec:"jpeg"},completeUntilUs:CC.lastUs,completeUntilIndex:null},[zC]),this.post({type:"videoSegmentClosed",journalId:FC,parts:1})}endsPack(CC,FC){return FC-CC.startMs>=this.plan.segmentDurationMs||CC.frames.length>=this.plan.maxFrames}async encode(CC,FC,zC){try{const IC=await CC.convertToBlob({type:"image/jpeg",quality:this.ladder.step.quality});FC.maxWidth===this.ladder.step.width&&this.ladder.record(IC.size);const wC=await IC.arrayBuffer();if(this.stopped)return;null===zC||this.hidden||FC.generation!==this.generation?null===zC&&null!==this.pack&&this.endsPack(this.pack,FC.atMs)&&this.flush():this.add(wC,FC,zC,CC),this.still.offerEncoded(CC,wC,FC.timestampUs,FC.atMs)}catch(IC){this.fail(IC)}}add(CC,FC,zC,IC){var wC;let{atMs:cC,timestampUs:gC,maxWidth:kC}=FC;const GC=yC(CC.byteLength),vC=this.pack;if(null!==vC&&(vC.width!==IC.width||vC.height!==IC.height||this.endsPack(vC,cC)||vC.bytes+GC>this.plan.maxBytes)&&this.flush(),9+GC>this.plan.maxBytes)return;const pC=null!==(wC=this.pack)&&void 0!==wC?wC:{startMs:cC,lastMs:cC,lastUs:gC,frameMs:0,maxWidth:kC,width:IC.width,height:IC.height,bytes:9,frames:[]};pC.frames.push({offsetMs:cC-pC.startMs,bytes:CC}),pC.bytes+=GC,pC.lastMs=cC,pC.lastUs=gC,pC.frameMs=1e3/zC,this.pack=pC}fail(CC){this.stopped||(this.stopped=!0,this.flush(),this.post({type:"videoUnavailable",reason:`stills couldn\'t encode: ${CC instanceof Error?CC.message:String(CC)}`}))}}const fC="bloxdSessionReplayTails";const UC=["recordings","videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"];function SC(CC){return new Promise(((FC,zC)=>{CC.onsuccess=()=>{FC(CC.result)},CC.onerror=()=>{zC(CC.error)}}))}function PC(CC){return new Promise(((FC,zC)=>{CC.oncomplete=()=>{FC()},CC.onerror=()=>{zC(CC.error)},CC.onabort=()=>{var FC;zC(null!==(FC=CC.error)&&void 0!==FC?FC:new Error("IndexedDB transaction aborted"))}}))}function WC(CC){return IDBKeyRange.bound([CC],[CC,[]])}function VC(CC,FC){return IDBKeyRange.bound([CC,FC],[CC,FC,[]])}class aC{constructor(){this.db=null,this.opening=null,this.failed=!1,this.tailRecordings=new Set}get working(){return!this.failed}static get supported(){try{return"undefined"!==typeof indexedDB}catch{return!1}}putRecording(CC){this.write(["recordings"],(FC=>{FC.objectStore("recordings").put(CC)}))}putVideoSequence(CC,FC,zC){this.write(["recordings","videoSequences"],(IC=>{IC.objectStore("recordings").put(CC),IC.objectStore("videoSequences").put({recordingId:CC.recordingId,segmentId:FC,sequence:zC})}))}appendVideo(CC,FC){this.write(["videoHeaders","videoChunks"],(zC=>{zC.objectStore("videoHeaders").put(CC);const IC=zC.objectStore("videoChunks");for(const CC of FC)IC.put(CC)}))}putVideoProgress(CC,FC){this.write(["videoProgress","videoChunks"],(zC=>{if(zC.objectStore("videoProgress").put(CC),FC>0){const{recordingId:IC,segmentId:wC}=CC;zC.objectStore("videoChunks").delete(IDBKeyRange.bound([IC,wC,0],[IC,wC,FC],!1,!0))}}))}removeVideoChunks(CC,FC){this.write(["videoChunks"],(zC=>{zC.objectStore("videoChunks").delete(VC(CC,FC))}))}removeVideo(CC,FC){this.write(["videoHeaders","videoChunks","videoSequences","videoProgress"],(zC=>{zC.objectStore("videoHeaders").delete([CC,FC]),zC.objectStore("videoChunks").delete(VC(CC,FC)),zC.objectStore("videoSequences").delete([CC,FC]),zC.objectStore("videoProgress").delete([CC,FC])}))}putTelemetry(CC){this.write(["telemetry"],(FC=>{FC.objectStore("telemetry").put(CC)}))}removeTelemetry(CC,FC){this.write(["telemetry"],(zC=>{zC.objectStore("telemetry").delete([CC,FC])}))}putDom(CC){this.write(["dom"],(FC=>{FC.objectStore("dom").put(CC)}))}queueDom(CC,FC,zC){this.write(["recordings","dom","domTail"],(IC=>{IC.objectStore("recordings").put(CC),IC.objectStore("dom").put(FC),IC.objectStore("domTail").delete(VC(FC.recordingId,zC))}),(IC=>{console.warn(`Session replay couldn\'t journal page recording chunk ${FC.sequence}; a closing tab may lose it.`,IC),this.write(["recordings","domTail"],(IC=>{IC.objectStore("recordings").put(CC),IC.objectStore("domTail").delete(VC(FC.recordingId,zC))}))}))}putDomTail(CC){this.tailRecordings.add(CC.recordingId),this.write(["domTail"],(FC=>{FC.objectStore("domTail").put(CC)}))}removeDomTail(CC,FC){this.write(["domTail"],(zC=>{zC.objectStore("domTail").delete(VC(CC,FC))}))}removeDom(CC,FC){this.write(["dom"],(zC=>{zC.objectStore("dom").delete([CC,FC])}))}putTimeline(CC){this.write(["timeline"],(FC=>{FC.objectStore("timeline").put(CC)}))}removeTimeline(CC,FC){0!==FC.length&&this.write(["timeline"],(zC=>{const IC=zC.objectStore("timeline");for(const wC of FC)IC.delete([CC,wC])}))}async listRecordings(){const CC=await this.open();return await SC(CC.transaction("recordings","readonly").objectStore("recordings").getAll())}async read(CC){const FC=(await this.open()).transaction(["videoHeaders","videoChunks","videoSequences","videoProgress","telemetry","dom","domTail","timeline"],"readonly"),zC=WC(CC.recordingId),IC=CC=>SC(FC.objectStore(CC).getAll(zC)),[wC,cC,gC,yC,kC,GC,vC,pC]=await Promise.all([IC("videoHeaders"),IC("videoChunks"),IC("videoSequences"),IC("videoProgress"),IC("telemetry"),IC("dom"),IC("domTail"),IC("timeline")]);return{recording:CC,telemetry:kC,dom:GC,domTails:vC,timeline:pC,video:wC.map((CC=>{var FC,zC,IC;return{header:CC,sequence:null!==(FC=null===(zC=gC.find((FC=>FC.segmentId===CC.segmentId)))||void 0===zC?void 0:zC.sequence)&&void 0!==FC?FC:null,progress:null!==(IC=yC.find((FC=>FC.segmentId===CC.segmentId)))&&void 0!==IC?IC:null,chunks:cC.filter((FC=>FC.segmentId===CC.segmentId))}}))}}async deleteRecording(CC){const FC=(await this.open()).transaction([...UC],"readwrite");FC.objectStore("recordings").delete(CC);for(const zC of UC.slice(1))FC.objectStore(zC).delete(WC(CC));await PC(FC)}async forgetSent(CC,FC){const zC=(await this.open()).transaction([...UC],"readwrite"),{recordingId:IC}=CC;zC.objectStore("recordings").put(CC);for(const wC of FC.videoSegmentIds)zC.objectStore("videoHeaders").delete([IC,wC]),zC.objectStore("videoChunks").delete(VC(IC,wC)),zC.objectStore("videoSequences").delete([IC,wC]),zC.objectStore("videoProgress").delete([IC,wC]);for(const wC of FC.telemetrySequences)zC.objectStore("telemetry").delete([IC,wC]);for(const wC of FC.domSequences)zC.objectStore("dom").delete([IC,wC]);for(const wC of FC.domTailChunks)zC.objectStore("domTail").delete(VC(IC,wC));for(const wC of FC.timelineUuids)zC.objectStore("timeline").delete([IC,wC]);await PC(zC)}write(CC,FC){let zC=arguments.length>2&&void 0!==arguments[2]?arguments[2]:CC=>{this.fail(CC)};if(this.failed)return;const IC=IC=>{try{var wC;const cC=IC.transaction(CC,"readwrite");FC(cC),null===(wC=cC.commit)||void 0===wC||wC.call(cC),PC(cC).catch(zC)}catch(cC){zC(cC)}};null===this.db?this.open().then(IC,(CC=>{this.fail(CC)})):IC(this.db)}fail(CC){this.failed||(this.failed=!0,console.warn("Session replay can\'t keep its upload journal; what a closing tab leaves unsent will be lost.",CC),this.dropTails())}dropTails(){if(null===this.db||0===this.tailRecordings.size)return;const CC=CC=>{console.warn("Session replay couldn\'t drop its page recording tails from its upload journal.",CC)};try{const FC=this.db.transaction(["domTail"],"readwrite");for(const CC of this.tailRecordings)FC.objectStore("domTail").delete(WC(CC));PC(FC).catch(CC)}catch(FC){CC(FC)}}open(){return this.opening??=new Promise(((CC,FC)=>{const zC=indexedDB.open(fC,5);zC.onupgradeneeded=CC=>{const FC=zC.result;CC.oldVersion<1&&(FC.createObjectStore("recordings",{keyPath:"recordingId"}),FC.createObjectStore("videoHeaders",{keyPath:["recordingId","segmentId"]}),FC.createObjectStore("videoChunks",{keyPath:["recordingId","segmentId","index"]}),FC.createObjectStore("videoSequences",{keyPath:["recordingId","segmentId"]}),FC.createObjectStore("telemetry",{keyPath:["recordingId","sequence"]})),CC.oldVersion<2&&FC.createObjectStore("videoProgress",{keyPath:["recordingId","segmentId"]}),CC.oldVersion<3&&FC.createObjectStore("dom",{keyPath:["recordingId","sequence"]}),CC.oldVersion<4&&FC.createObjectStore("domTail",{keyPath:["recordingId","chunkIndex","fromChar"]}),FC.createObjectStore("timeline",{keyPath:["recordingId","uuid"]})};let IC=!1;zC.onblocked=()=>{IC=!0,FC(new Error("An older tab holds the upload journal at an earlier version"))},zC.onsuccess=()=>{IC?zC.result.close():(this.db=zC.result,this.db.onversionchange=()=>{var CC;this.dropTails(),null===(CC=this.db)||void 0===CC||CC.close(),this.db=null,this.opening=null},CC(zC.result))},zC.onerror=()=>{FC(zC.error)}})),this.opening}}const HC=.56,RC=[{fpsScale:1,areaScale:1},{fpsScale:2/3,areaScale:HC},{fpsScale:.5,areaScale:HC},{fpsScale:1/3,areaScale:HC},{fpsScale:1/6,areaScale:HC},{fpsScale:0,areaScale:HC}];function OC(CC,FC){const{maxFps:zC,maxMacroblocks:IC}=CC;return{maxFps:Math.max(Math.min(2,zC),Math.round(zC*FC.fpsScale)),maxMacroblocks:Math.max(Math.min(510,IC),Math.floor(IC*FC.areaScale))}}function bC(CC){const FC=RC.map((FC=>OC(CC,FC)));let zC=FC.length-1;for(;zC>0&&FC[zC].maxFps===FC[zC-1].maxFps&&FC[zC].maxMacroblocks===FC[zC-1].maxMacroblocks;)zC--;return zC}class xC{constructor(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:RC.length-1;this.lowestLevel=CC,this.level=0,this.lastChangeMs=-1/0,this.healthySinceMs=null,this.firstSampleMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null,this.lastChangeReason="none",this.steppedDownForGameFps=!1}getLevel(){return RC[this.level]}getLevelIndex(){return this.level}getLastChangeReason(){return this.lastChangeReason}restartWarmUp(){this.firstSampleMs=null,this.healthySinceMs=null,this.gameStrugglingSinceMs=null,this.backpressureSinceMs=null}update(CC){this.firstSampleMs??=CC.nowMs;const FC=null!==CC.pingMs&&CC.pingMs>300,zC=CC.nowMs-this.firstSampleMs>=3e4;zC&&(null!==CC.gameFps&&CC.gameFps<24||FC)?this.gameStrugglingSinceMs??=CC.nowMs:this.gameStrugglingSinceMs=null,zC&&CC.encoderBackpressureDrops>0?this.backpressureSinceMs??=CC.nowMs:this.backpressureSinceMs=null;const IC=null!==this.backpressureSinceMs&&CC.nowMs-this.backpressureSinceMs>=3e3,wC=IC||null!==this.gameStrugglingSinceMs&&CC.nowMs-this.gameStrugglingSinceMs>=1e4,cC=this.steppedDownForGameFps?45:24,gC=0===CC.encoderBackpressureDrops&&!FC&&(null===CC.gameFps||CC.gameFps>=cC);return wC?(this.healthySinceMs=null,this.level<this.lowestLevel&&CC.nowMs-this.lastChangeMs>=1e4&&(this.level++,this.lastChangeMs=CC.nowMs,this.lastChangeReason=IC?"encoderBackpressure":FC?"highPing":"lowGameFps",this.steppedDownForGameFps||="lowGameFps"===this.lastChangeReason,!0)):gC&&0!==this.level?(this.healthySinceMs??=CC.nowMs,CC.nowMs-this.healthySinceMs>=6e4&&(this.level--,this.lastChangeMs=CC.nowMs,this.lastChangeReason="recovered",this.healthySinceMs=null,this.steppedDownForGameFps&&=this.level>0,!0)):(this.healthySinceMs=null,!1)}}function ZC(CC,FC){return CC.width===FC.width&&CC.height===FC.height}function EC(CC){return Math.max(2,2*Math.floor(CC/2))}function QC(CC){return Math.ceil(CC.width/16)*Math.ceil(CC.height/16)}function DC(CC,FC,zC){const IC=FC.width*FC.height<CC.width*CC.height?FC:CC;let wC=EC(Math.max(IC.width,64)),cC=EC(Math.max(IC.height,64));if(QC({width:wC,height:cC})>zC){const CC=wC,FC=cC;for(wC=EC(wC*Math.sqrt(16*zC*16/(wC*cC))),cC=EC(wC*FC/CC);QC({width:wC,height:cC})>zC;)wC-=2,cC=EC(wC*FC/CC)}return{width:wC,height:cC}}function uC(CC,FC,zC){const IC=CC.bitrate*QC(FC)/CC.maxMacroblocks;return zC*Math.min(CC.bitrate,Math.max(CC.minBitrate,IC/zC))}class qC{constructor(CC){this.intervalMs=void 0,this.nextDueMs=-1/0,this.intervalMs=1e3/CC}setMaxFps(CC){const FC=1e3/CC;this.nextDueMs+=FC-this.intervalMs,this.intervalMs=FC}shouldKeep(CC){return!(CC<this.nextDueMs-.25*this.intervalMs)&&(this.nextDueMs=CC-this.nextDueMs>this.intervalMs?CC+this.intervalMs:this.nextDueMs+this.intervalMs,!0)}reset(){this.nextDueMs=-1/0}}const dC=["avc1.42001f","avc1.42e01f","avc1.4d001f","avc1.64001f"],hC=["variable","constant"],TC=["realtime","quality"],BC=["quality","realtime"];function XC(CC){const FC={width:CC.width,height:CC.height,bitrate:CC.bitrate,framerate:CC.maxFps},zC=[],IC=[CC.preferSoftware?"prefer-software":"prefer-hardware","no-preference"],wC=CC.preferQualityLatency?BC:TC;for(const cC of IC)for(const CC of dC)for(const IC of hC)for(const gC of wC)zC.push({config:{...FC,codec:CC,hardwareAcceleration:cC,bitrateMode:IC,latencyMode:gC,avc:{format:"avc"}},containerCodec:"avc"});return zC.push({config:{...FC,codec:"vp09.00.10.08",hardwareAcceleration:"no-preference",bitrateMode:"variable",latencyMode:"realtime"},containerCodec:"vp9"}),zC}function mC(CC,FC,zC){var IC;let wC=arguments.length>3&&void 0!==arguments[3]&&arguments[3];const cC=null===(IC=CC[FC])||void 0===IC?void 0:IC.config.hardwareAcceleration;if(!("prefer-hardware"===cC&&zC||"no-preference"!==cC&&wC))return FC+1;for(let gC=FC+1;gC<CC.length;gC++)if(CC[gC].config.hardwareAcceleration!==cC)return gC;return CC.length}class LC{constructor(){this.canvas=null,this.context=null}scale(CC,FC){if(CC.displayWidth===FC.width&&CC.displayHeight===FC.height)return CC;return this.contextFor(FC).drawImage(CC,0,0,FC.width,FC.height),new VideoFrame(this.canvas,{timestamp:CC.timestamp,alpha:"discard"})}contextFor(CC){return null===this.canvas||null===this.context?(this.canvas=new OffscreenCanvas(CC.width,CC.height),this.context=this.canvas.getContext("2d",{alpha:!1})):this.canvas.width===CC.width&&this.canvas.height===CC.height||(this.canvas.width=CC.width,this.canvas.height=CC.height),this.context}}async function lC(CC,FC){let zC;const IC=new Promise((CC=>{zC=setTimeout((()=>{CC(!1)}),FC)}));try{return await Promise.race([CC.then((()=>!0)),IC])}finally{clearTimeout(zC)}}function eC(CC){if(!CC)throw new Error("Assertion failed.")}const sC=Math.PI/180,jC=(Math.PI,[1,0,0,0,1,0,0,0,1]),KC=(CC,FC,zC)=>{const[IC,wC,,cC,gC]=CC,yC=Math.abs(IC)*FC+Math.abs(cC)*zC,kC=Math.abs(wC)*FC+Math.abs(gC)*zC;return AC(AC(rC(-FC/2,-zC/2),CC),rC(yC/2,kC/2))},YC=CC=>{const FC=CC*sC,zC=Math.round(Math.cos(FC)),IC=Math.round(Math.sin(FC));return[zC,IC,0,-IC,zC,0,0,0,1]},rC=(CC,FC)=>[1,0,0,0,1,0,CC,FC,1],AC=(CC,FC)=>{const zC=new Array(9);for(let IC=0;IC<3;IC++)for(let wC=0;wC<3;wC++)zC[3*IC+wC]=CC[3*IC]*FC[wC]+CC[3*IC+1]*FC[3+wC]+CC[3*IC+2]*FC[6+wC];return zC},oC=CC=>CC&&CC[CC.length-1],CF=CC=>CC>=0&&CC<2**32,FF=CC=>{let FC=0;for(;0===CC.readBits(1)&&FC<32;)FC++;if(FC>=32)throw new Error("Invalid exponential-Golomb code.");return(1<<FC)-1+CC.readBits(FC)},zF=CC=>{const FC=FF(CC);return 0===(1&FC)?-(FC>>1):FC+1>>1},IF=CC=>CC.constructor===Uint8Array?CC:ArrayBuffer.isView(CC)?new Uint8Array(CC.buffer,CC.byteOffset,CC.byteLength):new Uint8Array(CC),wF=CC=>CC.constructor===DataView?CC:ArrayBuffer.isView(CC)?new DataView(CC.buffer,CC.byteOffset,CC.byteLength):new DataView(CC),cF="undefined"!==typeof globalThis.TextEncoder?globalThis.TextEncoder:class{constructor(){this.encoding="utf-8"}encode(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";const FC=new Uint8Array(3*CC.length);let zC=0;for(let IC=0;IC<CC.length;IC++){let wC=CC.charCodeAt(IC);if(wC<128)FC[zC++]=wC;else if(wC<2048)FC[zC++]=192|wC>>6,FC[zC++]=128|63&wC;else if(wC<55296||wC>57343)FC[zC++]=224|wC>>12,FC[zC++]=128|wC>>6&63,FC[zC++]=128|63&wC;else{const cC=IC+1<CC.length?CC.charCodeAt(IC+1):0;wC<56320&&cC>=56320&&cC<=57343?(wC=65536+(wC-55296<<10)+(cC-56320),IC++,FC[zC++]=240|wC>>18,FC[zC++]=128|wC>>12&63,FC[zC++]=128|wC>>6&63,FC[zC++]=128|63&wC):(FC[zC++]=239,FC[zC++]=191,FC[zC++]=189)}}return FC.slice(0,zC)}},gF=("undefined"!==typeof globalThis.TextDecoder&&globalThis.TextDecoder,new cF),yF={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},kF={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},GF={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},vF=CC=>!CC||null==CC.primaries&&null==CC.transfer&&null==CC.matrix&&null==CC.fullRange,pF=CC=>CC instanceof ArrayBuffer||"undefined"!==typeof SharedArrayBuffer&&CC instanceof SharedArrayBuffer||ArrayBuffer.isView(CC);class nF{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let CC;const FC=new Promise((FC=>{let zC=!1;CC=()=>{zC||(FC(),this.pending--,zC=!0)}})),zC=this.currentPromise;return this.currentPromise=FC,this.pending++,await zC,CC}}const MF=()=>{let CC,FC;return{promise:new Promise(((zC,IC)=>{CC=zC,FC=IC})),resolve:CC,reject:FC}},NF=CC=>{throw new Error(`Unexpected value: ${CC}`)},iF=(CC,FC,zC,IC)=>{zC>>>=0,zC&=16777215,IC?(CC.setUint8(FC,255&zC),CC.setUint8(FC+1,zC>>>8&255),CC.setUint8(FC+2,zC>>>16&255)):(CC.setUint8(FC,zC>>>16&255),CC.setUint8(FC+1,zC>>>8&255),CC.setUint8(FC+2,255&zC))},tF="und",JF=CC=>{let FC=0;for(;0!==CC;)CC&=CC-1,FC++;return FC},fF=/^[a-z]{3}$/,UF=1e6*(1+Number.EPSILON),SF=(CC,FC)=>{const zC=CC<0?-1:1;let IC=0,wC=1,cC=1,gC=0,yC=CC=Math.abs(CC);for(;;){const CC=Math.floor(yC),kC=CC*cC+IC,GC=CC*gC+wC;if(GC>FC)return{num:zC*cC,den:gC};if(IC=cC,wC=gC,cC=kC,gC=GC,yC=1/(yC-CC),!isFinite(yC))break}return{num:zC*cC,den:gC}};const PF=(async()=>{})().constructor,WF=CC=>CC instanceof PF||CC instanceof Promise||"function"===typeof CC?.then,VF=function*(CC){for(const FC in CC){const zC=CC[FC];void 0!==zC&&(yield{key:FC,value:zC})}},aF=CC=>"number"===typeof CC&&!Number.isNaN(CC),HF=CC=>{eC(Number.isInteger(CC.num)),eC(Number.isInteger(CC.den)),eC(0!==CC.den);let FC=Math.abs(CC.num),zC=Math.abs(CC.den);for(;0!==zC;){const CC=FC%zC;FC=zC,zC=CC}const IC=FC||1;return{num:CC.num/IC,den:CC.den/IC}};new Map,new Map;const RF=CC=>Array.isArray(CC)?CC:[CC];class OF{constructor(){this._listeners=new Map}on(CC,FC,zC){this._listeners.has(CC)||this._listeners.set(CC,new Set);const IC={fn:FC,once:zC?.once??!1};return this._listeners.get(CC).add(IC),()=>{this._listeners.get(CC)?.delete(IC)}}_emit(){for(var CC=arguments.length,FC=new Array(CC),zC=0;zC<CC;zC++)FC[zC]=arguments[zC];const[IC,wC]=FC,cC=this._listeners.get(IC);if(cC)for(const yC of cC){try{yC.fn(wC)}catch(gC){console.error(gC)}yC.once&&cC.delete(yC)}}}const bF=CC=>null!==CC&&"object"===typeof CC&&Object.getPrototypeOf(CC)===Object.prototype&&Object.values(CC).every((CC=>"string"===typeof CC));class xF{constructor(CC,FC){if(this.data=CC,this.mimeType=FC,!(CC instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("string"!==typeof FC)throw new TypeError("mimeType must be a string.")}}class ZF{constructor(CC,FC,zC,IC){if(this.data=CC,this.mimeType=FC,this.name=zC,this.description=IC,!(CC instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if(void 0!==FC&&"string"!==typeof FC)throw new TypeError("mimeType, when provided, must be a string.");if(void 0!==zC&&"string"!==typeof zC)throw new TypeError("name, when provided, must be a string.");if(void 0!==IC&&"string"!==typeof IC)throw new TypeError("description, when provided, must be a string.")}}const EF=CC=>{if(!CC||"object"!==typeof CC)throw new TypeError("tags must be an object.");if(void 0!==CC.title&&"string"!==typeof CC.title)throw new TypeError("tags.title, when provided, must be a string.");if(void 0!==CC.description&&"string"!==typeof CC.description)throw new TypeError("tags.description, when provided, must be a string.");if(void 0!==CC.artist&&"string"!==typeof CC.artist)throw new TypeError("tags.artist, when provided, must be a string.");if(void 0!==CC.album&&"string"!==typeof CC.album)throw new TypeError("tags.album, when provided, must be a string.");if(void 0!==CC.albumArtist&&"string"!==typeof CC.albumArtist)throw new TypeError("tags.albumArtist, when provided, must be a string.");if(void 0!==CC.trackNumber&&(!Number.isInteger(CC.trackNumber)||CC.trackNumber<=0))throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");if(void 0!==CC.tracksTotal&&(!Number.isInteger(CC.tracksTotal)||CC.tracksTotal<=0))throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");if(void 0!==CC.discNumber&&(!Number.isInteger(CC.discNumber)||CC.discNumber<=0))throw new TypeError("tags.discNumber, when provided, must be a positive integer.");if(void 0!==CC.discsTotal&&(!Number.isInteger(CC.discsTotal)||CC.discsTotal<=0))throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");if(void 0!==CC.genre&&"string"!==typeof CC.genre)throw new TypeError("tags.genre, when provided, must be a string.");if(void 0!==CC.date&&(!(CC.date instanceof Date)||Number.isNaN(CC.date.getTime())))throw new TypeError("tags.date, when provided, must be a valid Date.");if(void 0!==CC.beatsPerMinute&&(!Number.isInteger(CC.beatsPerMinute)||CC.beatsPerMinute<=0))throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");if(void 0!==CC.lyrics&&"string"!==typeof CC.lyrics)throw new TypeError("tags.lyrics, when provided, must be a string.");if(void 0!==CC.images){if(!Array.isArray(CC.images))throw new TypeError("tags.images, when provided, must be an array.");for(const FC of CC.images){if(!FC||"object"!==typeof FC)throw new TypeError("Each image in tags.images must be an object.");if(!(FC.data instanceof Uint8Array))throw new TypeError("Each image.data must be a Uint8Array.");if("string"!==typeof FC.mimeType)throw new TypeError("Each image.mimeType must be a string.");if(!["coverFront","coverBack","unknown"].includes(FC.kind))throw new TypeError("Each image.kind must be \'coverFront\', \'coverBack\', or \'unknown\'.")}}if(void 0!==CC.comment&&"string"!==typeof CC.comment)throw new TypeError("tags.comment, when provided, must be a string.");if(void 0!==CC.raw){if(!CC.raw||"object"!==typeof CC.raw)throw new TypeError("tags.raw, when provided, must be an object.");for(const FC of Object.values(CC.raw))if(null!==FC&&"string"!==typeof FC&&(!Array.isArray(FC)||!FC.every((CC=>"string"===typeof CC)))&&!(FC instanceof Uint8Array)&&!(FC instanceof xF)&&!(FC instanceof ZF)&&!bF(FC))throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")}},QF=CC=>{if(!CC||"object"!==typeof CC)throw new TypeError("disposition must be an object.");if(void 0!==CC.default&&"boolean"!==typeof CC.default)throw new TypeError("disposition.default must be a boolean.");if(void 0!==CC.primary&&"boolean"!==typeof CC.primary)throw new TypeError("disposition.primary must be a boolean.");if(void 0!==CC.forced&&"boolean"!==typeof CC.forced)throw new TypeError("disposition.forced must be a boolean.");if(void 0!==CC.original&&"boolean"!==typeof CC.original)throw new TypeError("disposition.original must be a boolean.");if(void 0!==CC.commentary&&"boolean"!==typeof CC.commentary)throw new TypeError("disposition.commentary must be a boolean.");if(void 0!==CC.hearingImpaired&&"boolean"!==typeof CC.hearingImpaired)throw new TypeError("disposition.hearingImpaired must be a boolean.");if(void 0!==CC.visuallyImpaired&&"boolean"!==typeof CC.visuallyImpaired)throw new TypeError("disposition.visuallyImpaired must be a boolean.")};class DF{constructor(CC){this.bytes=CC,this.pos=0}seekToByte(CC){this.pos=8*CC}readBit(){const CC=Math.floor(this.pos/8),FC=this.bytes[CC]??0,zC=7-(7&this.pos),IC=(FC&1<<zC)>>zC;return this.pos++,IC}readBits(CC){if(1===CC)return this.readBit();let FC=0;for(let zC=0;zC<CC;zC++)FC<<=1,FC|=this.readBit();return FC}writeBits(CC,FC){const zC=this.pos+CC;for(let IC=this.pos;IC<zC;IC++){const CC=Math.floor(IC/8);let wC=this.bytes[CC];const cC=7-(7&IC);wC&=~(1<<cC),wC|=(FC&1<<zC-IC-1)>>zC-IC-1<<cC,this.bytes[CC]=wC}this.pos=zC}copyBits(CC,FC){let zC=0;for(;zC<CC-7;zC+=8)this.writeBits(8,FC.readBits(8));const IC=CC-zC;IC>0&&this.writeBits(IC,FC.readBits(IC))}readAlignedByte(){if(this.pos%8!==0)throw new Error("Bitstream is not byte-aligned.");const CC=this.pos/8,FC=this.bytes[CC]??0;return this.pos+=8,FC}skipBits(CC){this.pos+=CC}getBitsLeft(){return 8*this.bytes.length-this.pos}clone(){const CC=new DF(this.bytes);return CC.pos=this.pos,CC}}const uF=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],qF=[-1,1,2,3,4,5,6,8],dF=CC=>{const FC=5===CC.objectType||29===CC.objectType,zC=29===CC.objectType,IC=FC?CC.outputSampleRate/2:CC.outputSampleRate,wC=zC?1:CC.outputNumberOfChannels,cC=qF.indexOf(wC);if(-1===cC)throw new TypeError(`Unsupported number of channels: ${CC.outputNumberOfChannels}`);let gC=16;CC.objectType>=32&&(gC+=6),15===BF(IC)&&(gC+=24),FC&&(gC+=9,15===BF(CC.outputSampleRate)&&(gC+=24));const yC=Math.ceil(gC/8),kC=new Uint8Array(yC),GC=new DF(kC);return hF(GC,CC.objectType),TF(GC,IC),GC.writeBits(4,cC),FC&&(TF(GC,CC.outputSampleRate),hF(GC,2)),GC.writeBits(3,0),kC},hF=(CC,FC)=>{FC<32?CC.writeBits(5,FC):(CC.writeBits(5,31),CC.writeBits(6,FC-32))},TF=(CC,FC)=>{const zC=BF(FC);CC.writeBits(4,zC),15===zC&&CC.writeBits(24,FC)},BF=CC=>{const FC=uF.indexOf(CC);return-1===FC?15:FC};var XF;!function(CC){CC[CC.Silent=0]="Silent",CC[CC.Errors=1]="Errors",CC[CC.Warnings=2]="Warnings",CC[CC.Info=3]="Info"}(XF||(XF={}));class mF{constructor(){}static get level(){return mF._level}static set level(CC){if(CC!==XF.Silent&&CC!==XF.Errors&&CC!==XF.Warnings&&CC!==XF.Info)throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");mF._level=CC}static get _emitter(){return mF._emitterInstance??=new OF}static on(CC,FC,zC){return mF._emitter.on(CC,FC,zC)}static _error(){for(var CC=arguments.length,FC=new Array(CC),zC=0;zC<CC;zC++)FC[zC]=arguments[zC];mF._emitter._emit("error",FC),mF._level>=XF.Errors&&console.error(...FC)}static _warn(){for(var CC=arguments.length,FC=new Array(CC),zC=0;zC<CC;zC++)FC[zC]=arguments[zC];mF._emitter._emit("warn",FC),mF._level>=XF.Warnings&&console.warn(...FC)}static _info(){for(var CC=arguments.length,FC=new Array(CC),zC=0;zC<CC;zC++)FC[zC]=arguments[zC];mF._emitter._emit("info",FC),mF._level>=XF.Info&&console.info(...FC)}}mF._level=XF.Info,mF._emitterInstance=null;const LF=[48e3,44100,32e3],lF=[24e3,22050,16e3],eF="Mediabunny v1.61.3";var sF,jF;!function(CC){CC[CC.NON_IDR_SLICE=1]="NON_IDR_SLICE",CC[CC.SLICE_DPA=2]="SLICE_DPA",CC[CC.SLICE_DPB=3]="SLICE_DPB",CC[CC.SLICE_DPC=4]="SLICE_DPC",CC[CC.IDR=5]="IDR",CC[CC.SEI=6]="SEI",CC[CC.SPS=7]="SPS",CC[CC.PPS=8]="PPS",CC[CC.AUD=9]="AUD",CC[CC.SPS_EXT=13]="SPS_EXT"}(sF||(sF={})),function(CC){CC[CC.RASL_N=8]="RASL_N",CC[CC.RASL_R=9]="RASL_R",CC[CC.BLA_W_LP=16]="BLA_W_LP",CC[CC.RSV_IRAP_VCL23=23]="RSV_IRAP_VCL23",CC[CC.VPS_NUT=32]="VPS_NUT",CC[CC.SPS_NUT=33]="SPS_NUT",CC[CC.PPS_NUT=34]="PPS_NUT",CC[CC.AUD_NUT=35]="AUD_NUT",CC[CC.PREFIX_SEI_NUT=39]="PREFIX_SEI_NUT",CC[CC.SUFFIX_SEI_NUT=40]="SUFFIX_SEI_NUT"}(jF||(jF={}));const KF=function*(CC){let FC=0,zC=-1;for(;FC<CC.length-2;){const IC=CC.indexOf(0,FC);if(-1===IC||IC>=CC.length-2)break;FC=IC;let wC=0;FC+3<CC.length&&0===CC[FC+1]&&0===CC[FC+2]&&1===CC[FC+3]?wC=4:0===CC[FC+1]&&1===CC[FC+2]&&(wC=3),0!==wC?(-1!==zC&&FC>zC&&(yield{offset:zC,length:FC-zC}),zC=FC+wC,FC=zC):FC++}-1!==zC&&zC<CC.length&&(yield{offset:zC,length:CC.length-zC})},YF=CC=>31&CC,rF=CC=>{const FC=[],zC=CC.length;for(let IC=0;IC<zC;IC++)IC+2<zC&&0===CC[IC]&&0===CC[IC+1]&&3===CC[IC+2]?(FC.push(0,0),IC+=2):FC.push(CC[IC]);return new Uint8Array(FC)},AF=(new Uint8Array([0,0,0,1]),(CC,FC)=>{const zC=CC.reduce(((CC,zC)=>CC+FC+zC.byteLength),0),IC=new Uint8Array(zC);let wC=0;for(const cC of CC){const CC=new DataView(IC.buffer,IC.byteOffset,IC.byteLength);switch(FC){case 1:CC.setUint8(wC,cC.byteLength);break;case 2:CC.setUint16(wC,cC.byteLength,!1);break;case 3:iF(CC,wC,cC.byteLength,!1);break;case 4:CC.setUint32(wC,cC.byteLength,!1)}wC+=FC,IC.set(cC,wC),wC+=cC.byteLength}return IC}),oF=CC=>{try{const FC=[],zC=[],IC=[];for(const yC of KF(CC)){const wC=CC.subarray(yC.offset,yC.offset+yC.length),cC=YF(wC[0]);cC===sF.SPS?FC.push(wC):cC===sF.PPS?zC.push(wC):cC===sF.SPS_EXT&&IC.push(wC)}if(0===FC.length)return null;if(0===zC.length)return null;const wC=FC[0],cC=zz(wC);eC(null!==cC);const gC=100===cC.profileIdc||110===cC.profileIdc||122===cC.profileIdc||144===cC.profileIdc;return{configurationVersion:1,avcProfileIndication:cC.profileIdc,profileCompatibility:cC.constraintFlags,avcLevelIndication:cC.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:FC,pictureParameterSets:zC,chromaFormat:gC?cC.chromaFormatIdc:null,bitDepthLumaMinus8:gC?cC.bitDepthLumaMinus8:null,bitDepthChromaMinus8:gC?cC.bitDepthChromaMinus8:null,sequenceParameterSetExt:gC?IC:null}}catch(FC){return mF._error("Error building AVC Decoder Configuration Record:",FC),null}},Cz=CC=>{const FC=[];FC.push(CC.configurationVersion),FC.push(CC.avcProfileIndication),FC.push(CC.profileCompatibility),FC.push(CC.avcLevelIndication),FC.push(252|3&CC.lengthSizeMinusOne),FC.push(224|31&CC.sequenceParameterSets.length);for(const zC of CC.sequenceParameterSets){const CC=zC.byteLength;FC.push(CC>>8),FC.push(255&CC);for(let IC=0;IC<CC;IC++)FC.push(zC[IC])}FC.push(CC.pictureParameterSets.length);for(const zC of CC.pictureParameterSets){const CC=zC.byteLength;FC.push(CC>>8),FC.push(255&CC);for(let IC=0;IC<CC;IC++)FC.push(zC[IC])}if((100===CC.avcProfileIndication||110===CC.avcProfileIndication||122===CC.avcProfileIndication||144===CC.avcProfileIndication)&&null!==CC.chromaFormat){eC(null!==CC.bitDepthLumaMinus8),eC(null!==CC.bitDepthChromaMinus8),eC(null!==CC.sequenceParameterSetExt),FC.push(252|3&CC.chromaFormat),FC.push(248|7&CC.bitDepthLumaMinus8),FC.push(248|7&CC.bitDepthChromaMinus8),FC.push(CC.sequenceParameterSetExt.length);for(const zC of CC.sequenceParameterSetExt){const CC=zC.byteLength;FC.push(CC>>8),FC.push(255&CC);for(let IC=0;IC<CC;IC++)FC.push(zC[IC])}}return new Uint8Array(FC)},Fz={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},zz=CC=>{try{const FC=rF(CC),zC=new DF(FC);zC.skipBits(1),zC.skipBits(2);if(7!==zC.readBits(5))return null;const IC=zC.readAlignedByte(),wC=zC.readAlignedByte(),cC=zC.readAlignedByte();FF(zC);let gC=1,yC=0,kC=0,GC=0;if(100===IC||110===IC||122===IC||244===IC||44===IC||83===IC||86===IC||118===IC||128===IC){gC=FF(zC),3===gC&&(GC=zC.readBits(1)),yC=FF(zC),kC=FF(zC),zC.skipBits(1);if(zC.readBits(1))for(let CC=0;CC<(3!==gC?8:12);CC++){if(zC.readBits(1)){const FC=CC<6?16:64;let IC=8,wC=8;for(let CC=0;CC<FC;CC++){if(0!==wC){wC=(IC+zF(zC)+256)%256}IC=0===wC?IC:wC}}}}FF(zC);const vC=FF(zC);if(0===vC)FF(zC);else if(1===vC){zC.skipBits(1),zF(zC),zF(zC);const CC=FF(zC);for(let FC=0;FC<CC;FC++)zF(zC)}FF(zC),zC.skipBits(1);const pC=FF(zC),nC=FF(zC),MC=16*(pC+1),NC=16*(nC+1);let iC=MC,tC=NC;const JC=zC.readBits(1);JC||zC.skipBits(1),zC.skipBits(1);if(zC.readBits(1)){const CC=FF(zC),FC=FF(zC),IC=FF(zC),wC=FF(zC);let cC,yC;if(0===(0===GC?gC:0))cC=1,yC=2-JC;else{cC=3===gC?1:2,yC=(1===gC?2:1)*(2-JC)}iC-=cC*(CC+FC),tC-=yC*(IC+wC)}let fC=2,UC=2,SC=2,PC=0,WC={num:1,den:1},VC=null,aC=null,HC=null,RC=null;const OC=zC.pos;if(zC.readBits(1)){if(zC.readBits(1)){const CC=zC.readBits(8);if(255===CC)WC={num:zC.readBits(16),den:zC.readBits(16)};else{const FC=Fz[CC];FC&&(WC=FC)}}zC.readBits(1)&&zC.skipBits(1);if(zC.readBits(1)){zC.skipBits(3),PC=zC.readBits(1);zC.readBits(1)&&(fC=zC.readBits(8),UC=zC.readBits(8),SC=zC.readBits(8))}zC.readBits(1)&&(FF(zC),FF(zC));zC.readBits(1)&&(zC.skipBits(32),zC.skipBits(32),zC.skipBits(1));const CC=zC.readBits(1);CC&&Iz(zC);const FC=zC.readBits(1);FC&&Iz(zC),(CC||FC)&&zC.skipBits(1),zC.skipBits(1),HC=zC.pos,RC=zC.readBits(1),RC&&(zC.skipBits(1),FF(zC),FF(zC),FF(zC),FF(zC),VC=FF(zC),aC=FF(zC))}if(null===VC){eC(null===aC);if(44!==IC&&86!==IC&&100!==IC&&110!==IC&&122!==IC&&244!==IC||!(16&wC)){const CC=pC+1,FC=(2-JC)*(nC+1),zC=Tz.find((CC=>CC.level>=cC))??oC(Tz),IC=Math.min(Math.floor(zC.maxDpbMbs/(CC*FC)),16);VC=IC,aC=IC}else VC=0,aC=0}return eC(null!==aC),{emulationUnpreventedBytes:FC,profileIdc:IC,constraintFlags:wC,levelIdc:cC,frameMbsOnlyFlag:JC,chromaFormatIdc:gC,bitDepthLumaMinus8:yC,bitDepthChromaMinus8:kC,codedWidth:MC,codedHeight:NC,displayWidth:iC,displayHeight:tC,pixelAspectRatio:WC,colourPrimaries:fC,matrixCoefficients:SC,transferCharacteristics:UC,fullRangeFlag:PC,numReorderFrames:VC,maxDecFrameBuffering:aC,vuiParametersFlagBitOffset:OC,bitstreamRestrictionFlagBitOffset:HC,bitstreamRestrictionFlag:RC}}catch(FC){return mF._error("Error parsing AVC SPS:",FC),null}},Iz=CC=>{const FC=FF(CC);CC.skipBits(4),CC.skipBits(4);for(let zC=0;zC<=FC;zC++)FF(CC),FF(CC),CC.skipBits(1);CC.skipBits(5),CC.skipBits(5),CC.skipBits(5),CC.skipBits(5)},wz=CC=>CC>>1&63,cz=CC=>{try{const FC=new DF(rF(CC));FC.skipBits(16),FC.readBits(4);const zC=FC.readBits(3),IC=FC.readBits(1),{general_profile_space:wC,general_tier_flag:cC,general_profile_idc:gC,general_profile_compatibility_flags:yC,general_constraint_indicator_flags:kC,general_level_idc:GC}=yz(FC,zC);FF(FC);const vC=FF(FC);let pC=0;3===vC&&(pC=FC.readBits(1));const nC=FF(FC),MC=FF(FC);let NC=nC,iC=MC;if(FC.readBits(1)){const CC=FF(FC),zC=FF(FC),IC=FF(FC),wC=FF(FC);let cC=1,gC=1;const yC=0===pC?vC:0;1===yC?(cC=2,gC=2):2===yC&&(cC=2,gC=1),NC-=(CC+zC)*cC,iC-=(IC+wC)*gC}const tC=FF(FC),JC=FF(FC);FF(FC);const fC=FC.readBits(1);let UC=0;for(let CC=fC?0:zC;CC<=zC;CC++)FF(FC),UC=FF(FC),FF(FC);FF(FC),FF(FC),FF(FC),FF(FC),FF(FC),FF(FC),FC.readBits(1)&&FC.readBits(1)&&kz(FC),FC.skipBits(1),FC.skipBits(1),FC.readBits(1)&&(FC.skipBits(4),FC.skipBits(4),FF(FC),FF(FC),FC.skipBits(1));const SC=FF(FC);if(Gz(FC,SC),FC.readBits(1)){const CC=FF(FC);for(let zC=0;zC<CC;zC++)FF(FC),FC.skipBits(1)}FC.skipBits(1),FC.skipBits(1);let PC=2,WC=2,VC=2,aC=0,HC=0,RC={num:1,den:1};if(FC.readBits(1)){const CC=pz(FC,zC);RC=CC.pixelAspectRatio,PC=CC.colourPrimaries,WC=CC.transferCharacteristics,VC=CC.matrixCoefficients,aC=CC.fullRangeFlag,HC=CC.minSpatialSegmentationIdc}return{displayWidth:NC,displayHeight:iC,pixelAspectRatio:RC,colourPrimaries:PC,transferCharacteristics:WC,matrixCoefficients:VC,fullRangeFlag:aC,maxDecFrameBuffering:UC+1,spsMaxSubLayersMinus1:zC,spsTemporalIdNestingFlag:IC,generalProfileSpace:wC,generalTierFlag:cC,generalProfileIdc:gC,generalProfileCompatibilityFlags:yC,generalConstraintIndicatorFlags:kC,generalLevelIdc:GC,chromaFormatIdc:vC,bitDepthLumaMinus8:tC,bitDepthChromaMinus8:JC,minSpatialSegmentationIdc:HC}}catch(FC){return mF._error("Error parsing HEVC SPS:",FC),null}},gz=CC=>{try{const FC=[],zC=[],IC=[],wC=[];for(const kC of KF(CC)){const cC=CC.subarray(kC.offset,kC.offset+kC.length),gC=wz(cC[0]);gC===jF.VPS_NUT?FC.push(cC):gC===jF.SPS_NUT?zC.push(cC):gC===jF.PPS_NUT?IC.push(cC):gC!==jF.PREFIX_SEI_NUT&&gC!==jF.SUFFIX_SEI_NUT||wC.push(cC)}if(0===zC.length||0===IC.length)return null;const cC=cz(zC[0]);if(!cC)return null;let gC=0;if(IC.length>0){const CC=IC[0],FC=new DF(rF(CC));FC.skipBits(16),FF(FC),FF(FC),FC.skipBits(1),FC.skipBits(1),FC.skipBits(3),FC.skipBits(1),FC.skipBits(1),FF(FC),FF(FC),zF(FC),FC.skipBits(1),FC.skipBits(1),FC.readBits(1)&&FF(FC),zF(FC),zF(FC),FC.skipBits(1),FC.skipBits(1),FC.skipBits(1),FC.skipBits(1);const zC=FC.readBits(1),wC=FC.readBits(1);gC=zC||wC?zC&&!wC?2:!zC&&wC?3:0:0}const yC=[...FC.length?[{arrayCompleteness:1,nalUnitType:jF.VPS_NUT,nalUnits:FC}]:[],...zC.length?[{arrayCompleteness:1,nalUnitType:jF.SPS_NUT,nalUnits:zC}]:[],...IC.length?[{arrayCompleteness:1,nalUnitType:jF.PPS_NUT,nalUnits:IC}]:[],...wC.length?[{arrayCompleteness:1,nalUnitType:wz(wC[0][0]),nalUnits:wC}]:[]];return{configurationVersion:1,generalProfileSpace:cC.generalProfileSpace,generalTierFlag:cC.generalTierFlag,generalProfileIdc:cC.generalProfileIdc,generalProfileCompatibilityFlags:cC.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:cC.generalConstraintIndicatorFlags,generalLevelIdc:cC.generalLevelIdc,minSpatialSegmentationIdc:cC.minSpatialSegmentationIdc,parallelismType:gC,chromaFormatIdc:cC.chromaFormatIdc,bitDepthLumaMinus8:cC.bitDepthLumaMinus8,bitDepthChromaMinus8:cC.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:cC.spsMaxSubLayersMinus1+1,temporalIdNested:cC.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:yC}}catch(FC){return mF._error("Error building HEVC Decoder Configuration Record:",FC),null}},yz=(CC,FC)=>{const zC=CC.readBits(2),IC=CC.readBits(1),wC=CC.readBits(5);let cC=0;for(let vC=0;vC<32;vC++)cC=cC<<1|CC.readBits(1);const gC=new Uint8Array(6);for(let vC=0;vC<6;vC++)gC[vC]=CC.readBits(8);const yC=CC.readBits(8),kC=[],GC=[];for(let vC=0;vC<FC;vC++)kC.push(CC.readBits(1)),GC.push(CC.readBits(1));if(FC>0)for(let vC=FC;vC<8;vC++)CC.skipBits(2);for(let vC=0;vC<FC;vC++)kC[vC]&&CC.skipBits(88),GC[vC]&&CC.skipBits(8);return{general_profile_space:zC,general_tier_flag:IC,general_profile_idc:wC,general_profile_compatibility_flags:cC,general_constraint_indicator_flags:gC,general_level_idc:yC}},kz=CC=>{for(let FC=0;FC<4;FC++)for(let zC=0;zC<(3===FC?2:6);zC++){if(CC.readBits(1)){const zC=Math.min(64,1<<4+(FC<<1));FC>1&&zF(CC);for(let FC=0;FC<zC;FC++)zF(CC)}else FF(CC)}},Gz=(CC,FC)=>{const zC=[];for(let IC=0;IC<FC;IC++)zC[IC]=vz(CC,IC,FC,zC)},vz=(CC,FC,zC,IC)=>{let wC=0,cC=0,gC=0;if(0!==FC&&(cC=CC.readBits(1)),cC){if(FC===zC){gC=FC-(FF(CC)+1)}else gC=FC-1;CC.readBits(1),FF(CC);const cC=IC[gC]??0;for(let FC=0;FC<=cC;FC++){CC.readBits(1)||CC.readBits(1)}wC=IC[gC]}else{const FC=FF(CC),zC=FF(CC);for(let IC=0;IC<FC;IC++)FF(CC),CC.readBits(1);for(let IC=0;IC<zC;IC++)FF(CC),CC.readBits(1);wC=FC+zC}return wC},pz=(CC,FC)=>{let zC=2,IC=2,wC=2,cC=0,gC=0,yC={num:1,den:1};if(CC.readBits(1)){const FC=CC.readBits(8);if(255===FC)yC={num:CC.readBits(16),den:CC.readBits(16)};else{const CC=Fz[FC];CC&&(yC=CC)}}return CC.readBits(1)&&CC.readBits(1),CC.readBits(1)&&(CC.readBits(3),cC=CC.readBits(1),CC.readBits(1)&&(zC=CC.readBits(8),IC=CC.readBits(8),wC=CC.readBits(8))),CC.readBits(1)&&(FF(CC),FF(CC)),CC.readBits(1),CC.readBits(1),CC.readBits(1),CC.readBits(1)&&(FF(CC),FF(CC),FF(CC),FF(CC)),CC.readBits(1)&&(CC.readBits(32),CC.readBits(32),CC.readBits(1)&&FF(CC),CC.readBits(1)&&nz(CC,!0,FC)),CC.readBits(1)&&(CC.readBits(1),CC.readBits(1),CC.readBits(1),gC=FF(CC),FF(CC),FF(CC),FF(CC),FF(CC)),{pixelAspectRatio:yC,colourPrimaries:zC,transferCharacteristics:IC,matrixCoefficients:wC,fullRangeFlag:cC,minSpatialSegmentationIdc:gC}},nz=(CC,FC,zC)=>{let IC=!1,wC=!1,cC=!1;FC&&(IC=1===CC.readBits(1),wC=1===CC.readBits(1),(IC||wC)&&(cC=1===CC.readBits(1),cC&&(CC.readBits(8),CC.readBits(5),CC.readBits(1),CC.readBits(5)),CC.readBits(4),CC.readBits(4),cC&&CC.readBits(4),CC.readBits(5),CC.readBits(5),CC.readBits(5)));for(let gC=0;gC<=zC;gC++){let FC=!0;1===CC.readBits(1)||(FC=1===CC.readBits(1));let zC=!1;FC?FF(CC):zC=1===CC.readBits(1);let gC=1;if(!zC){gC=FF(CC)+1}IC&&Mz(CC,gC,cC),wC&&Mz(CC,gC,cC)}},Mz=(CC,FC,zC)=>{for(let IC=0;IC<FC;IC++)FF(CC),FF(CC),zC&&(FF(CC),FF(CC)),CC.readBits(1)},Nz=CC=>{const FC=[];FC.push(CC.configurationVersion),FC.push((3&CC.generalProfileSpace)<<6|(1&CC.generalTierFlag)<<5|31&CC.generalProfileIdc),FC.push(CC.generalProfileCompatibilityFlags>>>24&255),FC.push(CC.generalProfileCompatibilityFlags>>>16&255),FC.push(CC.generalProfileCompatibilityFlags>>>8&255),FC.push(255&CC.generalProfileCompatibilityFlags),FC.push(...CC.generalConstraintIndicatorFlags),FC.push(255&CC.generalLevelIdc),FC.push(240|CC.minSpatialSegmentationIdc>>8&15),FC.push(255&CC.minSpatialSegmentationIdc),FC.push(252|3&CC.parallelismType),FC.push(252|3&CC.chromaFormatIdc),FC.push(248|7&CC.bitDepthLumaMinus8),FC.push(248|7&CC.bitDepthChromaMinus8),FC.push(CC.avgFrameRate>>8&255),FC.push(255&CC.avgFrameRate),FC.push((3&CC.constantFrameRate)<<6|(7&CC.numTemporalLayers)<<3|(1&CC.temporalIdNested)<<2|3&CC.lengthSizeMinusOne),FC.push(255&CC.arrays.length);for(const zC of CC.arrays){FC.push((1&zC.arrayCompleteness)<<7|63&zC.nalUnitType),FC.push(zC.nalUnits.length>>8&255),FC.push(255&zC.nalUnits.length);for(const CC of zC.nalUnits){FC.push(CC.length>>8&255),FC.push(255&CC.length);for(let zC=0;zC<CC.length;zC++)FC.push(CC[zC])}}return new Uint8Array(FC)};var iz;!function(CC){CC[CC.audAllowed=0]="audAllowed",CC[CC.beforeFirstVcl=1]="beforeFirstVcl",CC[CC.afterFirstVcl=2]="afterFirstVcl",CC[CC.eoBitstreamAllowed=3]="eoBitstreamAllowed",CC[CC.noMoreDataAllowed=4]="noMoreDataAllowed"}(iz||(iz={}));const tz=CC=>{const FC=wF(CC),zC=FC.getUint8(9),IC=FC.getUint16(10,!0),wC=FC.getUint32(12,!0),cC=FC.getInt16(16,!0),gC=FC.getUint8(18);let yC=null;return gC&&(yC=CC.subarray(19,21+zC)),{outputChannelCount:zC,preSkip:IC,inputSampleRate:wC,outputGain:cC,channelMappingFamily:gC,channelMappingTable:yC}};var Jz;!function(CC){CC[CC.STREAMINFO=0]="STREAMINFO",CC[CC.VORBIS_COMMENT=4]="VORBIS_COMMENT",CC[CC.PICTURE=6]="PICTURE"}(Jz||(Jz={}));const fz=CC=>{if(CC.length<7)return null;if(11!==CC[0]||119!==CC[1])return null;const FC=new DF(CC);FC.skipBits(16),FC.skipBits(16);const zC=FC.readBits(2);if(3===zC)return null;const IC=FC.readBits(6),wC=FC.readBits(5);if(wC>8)return null;const cC=FC.readBits(3),gC=FC.readBits(3);0!==(1&gC)&&1!==gC&&FC.skipBits(2),0!==(4&gC)&&FC.skipBits(2),2===gC&&FC.skipBits(2);return{fscod:zC,bsid:wC,bsmod:cC,acmod:gC,lfeon:FC.readBits(1),bitRateCode:Math.floor(IC/2)}},Uz=(new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]),[1,2,3,6]),Sz=CC=>{if(CC.length<6)return null;if(11!==CC[0]||119!==CC[1])return null;const FC=new DF(CC);FC.skipBits(16);const zC=FC.readBits(2);if(FC.skipBits(3),0!==zC&&2!==zC)return null;const IC=FC.readBits(11),wC=FC.readBits(2);let cC,gC=0;3===wC?(gC=FC.readBits(2),cC=3):cC=FC.readBits(2);const yC=FC.readBits(3),kC=FC.readBits(1),GC=FC.readBits(5);if(GC<11||GC>16)return null;const vC=Uz[cC];let pC;pC=wC<3?LF[wC]/1e3:lF[gC]/1e3;return{dataRate:Math.round((IC+1)*pC/(16*vC)),substreams:[{fscod:wC,fscod2:gC,bsid:GC,bsmod:0,acmod:yC,lfeon:kC,numDepSub:0,chanLoc:0}]}},Pz=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],Wz=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],Vz=[16,16,20,20,0,24,24,0],az=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],Hz=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],Rz=[32e3,44100,48e3,0],Oz=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],bz=[512,1024,2048,4096],xz=CC=>{const FC=Zz(CC),zC=wF(CC);let IC=FC?4*Math.ceil(FC.frameSize/4):0,wC=null;for(;IC+4<=CC.length&&1683496997===zC.getUint32(IC);){const FC=Ez(CC.subarray(IC));if(!FC)break;wC??=FC,IC+=FC.frameSize}if(FC)return{frameSize:wC?IC:FC.frameSize,sampleRate:FC.sampleRate,numberOfChannels:FC.numberOfChannels,sampleCount:FC.sampleCount,channelLayout:FC.channelLayout,pcmResolution:FC.pcmResolution,bitRate:FC.bitRate,core:FC,hasExtensions:null!==wC};if(!wC?.asset)return null;const{asset:cC}=wC;return{frameSize:IC,sampleRate:cC.sampleRate,numberOfChannels:cC.numberOfChannels,sampleCount:cC.sampleCount,channelLayout:cC.channelLayout,pcmResolution:cC.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},Zz=CC=>{if(CC.length<18)return null;if(127!==CC[0]||254!==CC[1]||128!==CC[2]||1!==CC[3])return null;const FC=new DF(CC);if(FC.skipBits(32),FC.skipBits(1),31!==FC.readBits(5))return null;const zC=FC.readBits(1),IC=FC.readBits(7)+1;if(IC%8!==0)return null;const wC=FC.readBits(14)+1;if(wC<96)return null;const cC=FC.readBits(6);if(cC>=az.length)return null;const gC=Pz[FC.readBits(4)];if(0===gC)return null;const yC=Wz[FC.readBits(5)];if(0!==FC.readBits(1))return null;FC.skipBits(4),FC.skipBits(5);const kC=FC.readBits(2);if(3===kC)return null;FC.skipBits(1),zC&&FC.skipBits(16),FC.skipBits(7);const GC=Vz[FC.readBits(3)];if(0===GC)return null;const vC=0!==kC;return{frameSize:wC,sampleRate:gC,numberOfChannels:az[cC]+(vC?1:0),sampleCount:32*IC,channelLayout:Hz[cC]|(vC?8:0),amode:cC,lfePresent:vC,bitRate:yC,pcmResolution:GC}},Ez=CC=>{if(CC.length<10)return null;if(100!==CC[0]||88!==CC[1]||32!==CC[2]||37!==CC[3])return null;const FC=new DF(CC);FC.skipBits(32),FC.skipBits(8);const zC=FC.readBits(2),IC=FC.readBits(1),wC=8+4*IC,cC=16+4*IC;FC.skipBits(wC);const gC=FC.readBits(cC)+1,yC={frameSize:gC,asset:null};if(!FC.readBits(1))return yC;const kC=Rz[FC.readBits(2)],GC=512*(FC.readBits(3)+1);FC.readBits(1)&&FC.skipBits(36);const vC=FC.readBits(3)+1,pC=FC.readBits(3)+1,nC=[];for(let JC=0;JC<vC;JC++)nC.push(FC.readBits(zC+1));for(const JC of nC)FC.skipBits(8*JF(JC));if(FC.readBits(1)){FC.skipBits(2);const CC=FC.readBits(2)+1<<2,zC=FC.readBits(2)+1;FC.skipBits(zC*CC)}for(let JC=0;JC<pC;JC++)FC.skipBits(cC);FC.skipBits(9),FC.skipBits(3),FC.readBits(1)&&FC.skipBits(4),FC.readBits(1)&&FC.skipBits(24),FC.readBits(1)&&FC.skipBits(8*(FC.readBits(10)+1));const MC=FC.readBits(5)+1,NC=Oz[FC.readBits(4)],iC=FC.readBits(8)+1;let tC=0;if(FC.readBits(1)&&(iC>2&&FC.skipBits(1),iC>6&&FC.skipBits(1),FC.readBits(1))){const CC=FC.readBits(2)+1<<2;tC=FC.readBits(CC)}return 0===kC||FC.getBitsLeft()<0?yC:{frameSize:gC,asset:{sampleRate:NC,numberOfChannels:iC,sampleCount:Math.round(GC*NC/kC),channelLayout:tC,pcmResolution:MC}}},Qz=CC=>{const FC=new Uint8Array(20),zC=wF(FC);zC.setUint32(0,CC.sampleRate),zC.setUint32(4,CC.bitRate),zC.setUint32(8,CC.bitRate),FC[12]=CC.pcmResolution;const IC=CC.core&&!CC.hasExtensions?1:0,wC=new DF(FC);return wC.seekToByte(13),wC.writeBits(2,Math.max(bz.indexOf(CC.sampleCount),0)),wC.writeBits(5,IC),wC.writeBits(1,CC.core?.lfePresent?1:0),wC.writeBits(6,CC.core?.amode??0),wC.writeBits(14,CC.core?CC.core.frameSize-1:0),wC.writeBits(1,0),wC.writeBits(3,0),wC.writeBits(16,CC.channelLayout),wC.writeBits(1,0),wC.writeBits(1,0),wC.writeBits(1,0),wC.writeBits(5,0),FC},Dz=["avc","hevc","vp9","av1","vp8","prores"],uz=["pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be","pcm-u8","pcm-s8","ulaw","alaw"],qz=["aac","opus","mp3","vorbis","flac","ac3","eac3","dts"],dz=[...qz,...uz],hz=["webvtt"],Tz=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Bz=["ap4x","ap4h","apch","apcn","apcs","apco"],Xz=["dtsc","dtsh","dtsl","dtse"],mz=CC=>{const FC=CC.split("."),zC=Number(FC[1]),IC=FC[2],wC=(zC<<5)+Number(IC.slice(0,-1)),cC="H"===IC.slice(-1)?1:0,gC=Number(FC[3]);return[129,wC,(cC<<7)+((8===gC?0:1)<<6)+((12===gC?1:0)<<5)+((FC[4]?Number(FC[4]):0)<<4)+((FC[5]?Number(FC[5][0]):1)<<3)+((FC[5]?Number(FC[5][1]):1)<<2)+(FC[5]?Number(FC[5][2]):0),0]},Lz=/^pcm-([usf])(\\d+)(be)?$/,lz=CC=>{if(eC(uz.includes(CC)),"ulaw"===CC)return{dataType:"ulaw",sampleSize:1,littleEndian:!0,silentValue:255};if("alaw"===CC)return{dataType:"alaw",sampleSize:1,littleEndian:!0,silentValue:213};const FC=Lz.exec(CC);let zC;eC(FC),zC="u"===FC[1]?"unsigned":"s"===FC[1]?"signed":"float";return{dataType:zC,sampleSize:Number(FC[2])/8,littleEndian:"be"!==FC[3],silentValue:"pcm-u8"===CC?128:0}},ez=CC=>CC.startsWith("avc1")||CC.startsWith("avc3")?"avc":CC.startsWith("hev1")||CC.startsWith("hvc1")?"hevc":"vp8"===CC?"vp8":CC.startsWith("vp09")?"vp9":CC.startsWith("av01")?"av1":Bz.includes(CC)?"prores":"mp3"===CC||"mp4a.69"===CC||"mp4a.6B"===CC||"mp4a.6b"===CC||"mp4a.40.34"===CC?"mp3":CC.startsWith("mp4a.40.")||"mp4a.67"===CC?"aac":"opus"===CC||"Opus"===CC?"opus":"vorbis"===CC?"vorbis":"flac"===CC?"flac":"ac-3"===CC||"ac3"===CC?"ac3":"ec-3"===CC||"eac3"===CC?"eac3":Xz.includes(CC)?"dts":"ulaw"===CC?"ulaw":"alaw"===CC?"alaw":Lz.test(CC)?CC:"webvtt"===CC?"webvtt":null,sz=["avc1","avc3","hev1","hvc1","vp8","vp09","av01",...Bz],jz=/^(avc1|avc3)\\.[0-9a-fA-F]{6}$/,Kz=/^(hev1|hvc1)\\.(?:[ABC]?\\d+)\\.[0-9a-fA-F]{1,8}\\.[LH]\\d+(?:\\.[0-9a-fA-F]{1,2}){0,6}$/,Yz=/^vp09(?:\\.\\d{2}){3}(?:(?:\\.\\d{2}){5})?$/,rz=/^av01\\.\\d\\.\\d{2}[MH]\\.\\d{2}(?:\\.\\d\\.\\d{3}\\.\\d{2}\\.\\d{2}\\.\\d{2}\\.\\d)?$/,Az=(CC,FC)=>{if(!CC)throw new TypeError("Video chunk metadata must be provided.");if("object"!==typeof CC)throw new TypeError("Video chunk metadata must be an object.");if(!CC.decoderConfig)throw new TypeError("Video chunk metadata must include a decoder configuration.");if("object"!==typeof CC.decoderConfig)throw new TypeError("Video chunk metadata decoder configuration must be an object.");if("string"!==typeof CC.decoderConfig.codec)throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");if(!sz.some((FC=>CC.decoderConfig.codec.startsWith(FC))))throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(CC.decoderConfig.codedWidth)||CC.decoderConfig.codedWidth<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");if(!Number.isInteger(CC.decoderConfig.codedHeight)||CC.decoderConfig.codedHeight<=0)throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");if(void 0!==CC.decoderConfig.displayAspectWidth&&(!Number.isInteger(CC.decoderConfig.displayAspectWidth)||CC.decoderConfig.displayAspectWidth<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");if(void 0!==CC.decoderConfig.displayAspectHeight&&(!Number.isInteger(CC.decoderConfig.displayAspectHeight)||CC.decoderConfig.displayAspectHeight<=0))throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");if(void 0!==CC.decoderConfig.displayAspectWidth!==(void 0!==CC.decoderConfig.displayAspectHeight))throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");if(void 0!==CC.decoderConfig.description&&!pF(CC.decoderConfig.description))throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(void 0!==CC.decoderConfig.colorSpace){const{colorSpace:FC}=CC.decoderConfig;if("object"!==typeof FC)throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");const zC=Object.keys(yF);if(null!=FC.primaries&&!zC.includes(FC.primaries))throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${zC.join(", ")}.`);const IC=Object.keys(kF);if(null!=FC.transfer&&!IC.includes(FC.transfer))throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${IC.join(", ")}.`);const wC=Object.keys(GF);if(null!=FC.matrix&&!wC.includes(FC.matrix))throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${wC.join(", ")}.`);if(null!=FC.fullRange&&"boolean"!==typeof FC.fullRange)throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")}if(CC.decoderConfig.codec.startsWith("avc1")||CC.decoderConfig.codec.startsWith("avc3")){if(!jz.test(CC.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")}else if(CC.decoderConfig.codec.startsWith("hev1")||CC.decoderConfig.codec.startsWith("hvc1")){if(!Kz.test(CC.decoderConfig.codec))throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")}else if(CC.decoderConfig.codec.startsWith("vp8")){if("vp8"!==CC.decoderConfig.codec)throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP8 must be "vp8".\')}else if(CC.decoderConfig.codec.startsWith("vp09")){if(!Yz.test(CC.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.\')}else if(CC.decoderConfig.codec.startsWith("av01")){if(!rz.test(CC.decoderConfig.codec))throw new TypeError(\'Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.\')}else if(Bz.some((FC=>CC.decoderConfig.codec.startsWith(FC)))&&!Bz.some((FC=>CC.decoderConfig.codec===FC)))throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Bz.join(", ")}.`);if(null!==FC&&ez(CC.decoderConfig.codec)!==FC)throw new TypeError(`Video chunk metadata decoder configuration codec string \'${CC.decoderConfig.codec}\' does not fit to the track codec \'${FC}\'.`)},oz=["mp4a","mp3","opus","vorbis","flac","ulaw","alaw","pcm","ac-3","ec-3","dts"],CI=(CC,FC)=>{if(!CC)throw new TypeError("Audio chunk metadata must be provided.");if("object"!==typeof CC)throw new TypeError("Audio chunk metadata must be an object.");if(!CC.decoderConfig)throw new TypeError("Audio chunk metadata must include a decoder configuration.");if("object"!==typeof CC.decoderConfig)throw new TypeError("Audio chunk metadata decoder configuration must be an object.");if("string"!==typeof CC.decoderConfig.codec)throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");if(!oz.some((FC=>CC.decoderConfig.codec.startsWith(FC))))throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");if(!Number.isInteger(CC.decoderConfig.sampleRate)||CC.decoderConfig.sampleRate<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");if(!Number.isInteger(CC.decoderConfig.numberOfChannels)||CC.decoderConfig.numberOfChannels<=0)throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");if(void 0!==CC.decoderConfig.description&&!pF(CC.decoderConfig.description))throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");if(CC.decoderConfig.codec.startsWith("mp4a")&&"mp4a.69"!==CC.decoderConfig.codec&&"mp4a.6B"!==CC.decoderConfig.codec&&"mp4a.6b"!==CC.decoderConfig.codec){if(!["mp4a.40.2","mp4a.40.02","mp4a.40.5","mp4a.40.05","mp4a.40.29","mp4a.67"].includes(CC.decoderConfig.codec))throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")}else if(CC.decoderConfig.codec.startsWith("mp3")||CC.decoderConfig.codec.startsWith("mp4a")){if("mp3"!==CC.decoderConfig.codec&&"mp4a.69"!==CC.decoderConfig.codec&&"mp4a.6B"!==CC.decoderConfig.codec&&"mp4a.6b"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".\')}else if(CC.decoderConfig.codec.startsWith("opus")){if("opus"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Opus must be "opus".\');if(CC.decoderConfig.description&&CC.decoderConfig.description.byteLength<18)throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")}else if(CC.decoderConfig.codec.startsWith("vorbis")){if("vorbis"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".\');if(!CC.decoderConfig.description)throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")}else if(CC.decoderConfig.codec.startsWith("flac")){if("flac"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for FLAC must be "flac".\');const FC=42;if(!CC.decoderConfig.description||CC.decoderConfig.description.byteLength<FC)throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")}else if(CC.decoderConfig.codec.startsWith("ac-3")||CC.decoderConfig.codec.startsWith("ac3")){if("ac-3"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".\')}else if(CC.decoderConfig.codec.startsWith("ec-3")||CC.decoderConfig.codec.startsWith("eac3")){if("ec-3"!==CC.decoderConfig.codec)throw new TypeError(\'Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".\')}else if(CC.decoderConfig.codec.startsWith("dts")){if(!Xz.includes(CC.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Xz.join(", ")}.`)}else if((CC.decoderConfig.codec.startsWith("pcm")||CC.decoderConfig.codec.startsWith("ulaw")||CC.decoderConfig.codec.startsWith("alaw"))&&!uz.includes(CC.decoderConfig.codec))throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${uz.join(", ")}).`);if(null!==FC&&ez(CC.decoderConfig.codec)!==FC)throw new TypeError(`Audio chunk metadata decoder configuration codec string \'${CC.decoderConfig.codec}\' does not fit to the track codec \'${FC}\'.`)},FI=CC=>{if(!CC)throw new TypeError("Subtitle metadata must be provided.");if("object"!==typeof CC)throw new TypeError("Subtitle metadata must be an object.");if(!CC.config)throw new TypeError("Subtitle metadata must include a config object.");if("object"!==typeof CC.config)throw new TypeError("Subtitle metadata config must be an object.");if("string"!==typeof CC.config.description)throw new TypeError("Subtitle metadata config description must be a string.")};var zI;!function(CC){CC[CC.FrameCount=1]="FrameCount",CC[CC.FileSize=2]="FileSize",CC[CC.Toc=4]="Toc"}(zI||(zI={}));class II{constructor(CC,FC,zC,IC,wC){this.bytes=CC,this.view=FC,this.offset=zC,this.start=IC,this.end=wC,this.bufferPos=IC-zC}static tempFromBytes(CC){return new II(CC,wF(CC),0,0,CC.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(CC){this.bufferPos=CC-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(CC){this.bufferPos+=CC}slice(CC){let FC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.end-CC;if(CC<this.start||CC+FC>this.end)throw new RangeError("Slicing outside of original slice.");return new II(this.bytes,this.view,this.offset,CC,CC+FC)}}const wI=(CC,FC)=>{if(CC.filePos<CC.start||CC.filePos+FC>CC.end)throw new RangeError(`Tried reading [${CC.filePos}, ${CC.filePos+FC}), but slice is [${CC.start}, ${CC.end}). This is likely an internal error, please report it alongside the file that caused it.`)},cI=(CC,FC)=>{wI(CC,FC);const zC=CC.bytes.subarray(CC.bufferPos,CC.bufferPos+FC);return CC.bufferPos+=FC,zC};var gI,yI;!function(CC){CC[CC.Unsynchronisation=128]="Unsynchronisation",CC[CC.ExtendedHeader=64]="ExtendedHeader",CC[CC.ExperimentalIndicator=32]="ExperimentalIndicator",CC[CC.Footer=16]="Footer"}(gI||(gI={})),function(CC){CC[CC.ISO_8859_1=0]="ISO_8859_1",CC[CC.UTF_16_WITH_BOM=1]="UTF_16_WITH_BOM",CC[CC.UTF_16_BE_NO_BOM=2]="UTF_16_BE_NO_BOM",CC[CC.UTF_8=3]="UTF_8"}(yI||(yI={}));class kI{constructor(CC){this.mutex=new nF,this.trackTimestampInfo=new WeakMap,this.output=CC}onTrackClose(CC){}validateTimestamp(CC,FC,zC){let IC=this.trackTimestampInfo.get(CC);if(IC){if(zC&&(IC.maxTimestampBeforeLastKeyPacket=IC.maxTimestamp),null!==IC.maxTimestampBeforeLastKeyPacket&&FC<IC.maxTimestampBeforeLastKeyPacket)throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${FC}s, but largest timestamp is ${IC.maxTimestampBeforeLastKeyPacket}s.`);IC.maxTimestamp=Math.max(IC.maxTimestamp,FC)}else{if(!zC)throw new Error("First packet must be a key packet.");IC={maxTimestamp:FC,maxTimestampBeforeLastKeyPacket:null},this.trackTimestampInfo.set(CC,IC)}}}const GI=/<(?:(\\d{2}):)?(\\d{2}):(\\d{2}).(\\d{3})>/g;const vI=CC=>{const FC=Math.floor(CC/36e5),zC=Math.floor(CC%36e5/6e4),IC=Math.floor(CC%6e4/1e3),wC=CC%1e3;return FC.toString().padStart(2,"0")+":"+zC.toString().padStart(2,"0")+":"+IC.toString().padStart(2,"0")+"."+wC.toString().padStart(3,"0")};class pI{constructor(CC){this.writer=CC,this.helper=new Uint8Array(8),this.helperView=new DataView(this.helper.buffer),this.offsets=new WeakMap}writeU32(CC){this.helperView.setUint32(0,CC,!1),this.writer.write(this.helper.subarray(0,4))}writeU64(CC){this.helperView.setUint32(0,Math.floor(CC/2**32),!1),this.helperView.setUint32(4,CC,!1),this.writer.write(this.helper.subarray(0,8))}writeAscii(CC){for(let FC=0;FC<CC.length;FC++)this.helperView.setUint8(FC%8,CC.charCodeAt(FC)),FC%8===7&&this.writer.write(this.helper);CC.length%8!==0&&this.writer.write(this.helper.subarray(0,CC.length%8))}writeBox(CC){if(this.offsets.set(CC,this.writer.getPos()),CC.contents&&!CC.children)this.writeBoxHeader(CC,CC.size??CC.contents.byteLength+8),this.writer.write(CC.contents);else{const FC=this.writer.getPos();if(this.writeBoxHeader(CC,0),CC.contents&&this.writer.write(CC.contents),CC.children)for(const wC of CC.children)wC&&this.writeBox(wC);const zC=this.writer.getPos(),IC=CC.size??zC-FC;this.writer.seek(FC),this.writeBoxHeader(CC,IC),this.writer.seek(zC)}}writeBoxHeader(CC,FC){this.writeU32(CC.largeSize?1:FC),this.writeAscii(CC.type),CC.largeSize&&this.writeU64(FC)}measureBoxHeader(CC){return 8+(CC.largeSize?8:0)}patchBox(CC){const FC=this.offsets.get(CC);eC(void 0!==FC);const zC=this.writer.getPos();this.writer.seek(FC),this.writeBox(CC),this.writer.seek(zC)}measureBox(CC){if(CC.contents&&!CC.children){return this.measureBoxHeader(CC)+CC.contents.byteLength}{let FC=this.measureBoxHeader(CC);if(CC.contents&&(FC+=CC.contents.byteLength),CC.children)for(const zC of CC.children)zC&&(FC+=this.measureBox(zC));return FC}}}const nI=new Uint8Array(8),MI=new DataView(nI.buffer),NI=CC=>[(CC%256+256)%256],iI=CC=>(MI.setUint16(0,CC,!1),[nI[0],nI[1]]),tI=CC=>(MI.setInt16(0,CC,!1),[nI[0],nI[1]]),JI=CC=>(MI.setUint32(0,CC,!1),[nI[1],nI[2],nI[3]]),fI=CC=>(MI.setUint32(0,CC,!1),[nI[0],nI[1],nI[2],nI[3]]),UI=CC=>(MI.setInt32(0,CC,!1),[nI[0],nI[1],nI[2],nI[3]]),SI=CC=>(MI.setUint32(0,Math.floor(CC/2**32),!1),MI.setUint32(4,CC,!1),[nI[0],nI[1],nI[2],nI[3],nI[4],nI[5],nI[6],nI[7]]),PI=CC=>(MI.setInt32(0,Math.floor(CC/2**32),!1),MI.setUint32(4,CC,!1),[nI[0],nI[1],nI[2],nI[3],nI[4],nI[5],nI[6],nI[7]]),WI=CC=>(MI.setInt16(0,256*CC,!1),[nI[0],nI[1]]),VI=CC=>(MI.setInt32(0,65536*CC,!1),[nI[0],nI[1],nI[2],nI[3]]),aI=CC=>(MI.setInt32(0,2**30*CC,!1),[nI[0],nI[1],nI[2],nI[3]]),HI=(CC,FC)=>{const zC=[];let IC=CC;do{let CC=127&IC;IC>>=7,zC.length>0&&(CC|=128),zC.push(CC),void 0!==FC&&FC--}while(IC>0||FC);return zC.reverse()},RI=function(CC){let FC=arguments.length>1&&void 0!==arguments[1]&&arguments[1];const zC=Array(CC.length).fill(null).map(((FC,zC)=>CC.charCodeAt(zC)));return FC&&zC.push(0),zC},OI=CC=>[VI(CC[0]),VI(CC[1]),aI(CC[2]),VI(CC[3]),VI(CC[4]),aI(CC[5]),VI(CC[6]),VI(CC[7]),aI(CC[8])],bI=(CC,FC,zC)=>({type:CC,contents:FC&&new Uint8Array(FC.flat(10)),children:zC}),xI=(CC,FC,zC,IC,wC)=>bI(CC,[NI(FC),JI(zC),IC??[]],wC),ZI=CC=>{const FC=512;return CC.isQuickTime?bI("ftyp",[RI("qt  "),fI(FC),RI("qt  ")]):CC.fragmented?CC.cmaf?bI("ftyp",[RI("iso5"),fI(FC),RI("iso5"),RI("iso6"),RI("mp41"),RI("cmfc"),RI("dash")]):bI("ftyp",[RI("iso5"),fI(FC),RI("iso5"),RI("iso6"),RI("mp41")]):bI("ftyp",[RI("isom"),fI(FC),RI("isom"),CC.holdsAvc?RI("avc1"):[],RI("mp41")])},EI=()=>bI("styp",[RI("iso5"),fI(0),RI("iso5"),RI("iso6"),RI("mp41"),RI("cmfc"),RI("dash")]),QI=(CC,FC)=>{const zC=Math.max(0,CC.minWrittenTimestamp);let IC=Math.max(0,CC.maxWrittenEndTimestamp-zC);return Number.isFinite(IC)||(IC=0),xI("sidx",1,0,[fI(1),fI(pc),SI(Mc(zC,pc)),SI(0),iI(0),iI(1),fI(2147483647&FC),fI(Mc(IC,pc)),fI(0)])},DI=CC=>({type:"mdat",largeSize:CC}),uI=CC=>bI("moov",void 0,[qI(CC.creationTime,CC.trackDatas),...CC.trackDatas.map((FC=>dI(FC,CC.creationTime))),CC.isFragmented?aw(CC.trackDatas):null,Tw(CC)]),qI=(CC,FC)=>{const zC=Math.max(0,...FC.map((CC=>Math.max(0,Mc(Nc(CC),pc)+Mc(CC.startTimestampOffset??0,pc))))),IC=Math.max(0,...FC.map((CC=>CC.track.id)))+1,wC=!CF(CC)||!CF(zC),cC=wC?SI:fI;return xI("mvhd",+wC,0,[cC(CC),cC(CC),fI(pc),cC(zC),VI(1),WI(1),Array(10).fill(0),OI(jC),Array(24).fill(0),fI(IC)])},dI=(CC,FC)=>{const zC=nc(CC),IC=null!==CC.startTimestampOffset&&0!==CC.startTimestampOffset;return bI("trak",void 0,[hI(CC,FC),IC?TI(CC):null,BI(CC,FC),void 0!==zC.name?bI("udta",void 0,[bI("name",[...gF.encode(zC.name)])]):null])},hI=(CC,FC)=>{const zC=Math.max(0,Mc(Nc(CC),pc)+Mc(CC.startTimestampOffset??0,pc)),IC=!CF(FC)||!CF(zC),wC=IC?SI:fI;let cC;if("video"===CC.type&&CC.track.metadata.transformationMatrix)cC=CC.track.metadata.transformationMatrix;else if("video"===CC.type){const{rotation:FC,flip:zC}=CC.track.metadata,IC=AC(YC(FC??0),[zC?-1:1,0,0,0,1,0,0,0,1]);cC=KC(IC,CC.info.width,CC.info.height)}else cC=jC;let gC=2;!1!==CC.track.metadata.disposition?.default&&(gC|=1);const yC="video"===CC.type?0:"audio"===CC.type?1:"subtitle"===CC.type?2:NF(CC);return xI("tkhd",+IC,gC,[wC(FC),wC(FC),fI(CC.track.id),fI(0),wC(zC),Array(8).fill(0),iI(0),iI(yC),WI("audio"===CC.type?1:0),iI(0),OI(cC),VI("video"===CC.type?CC.info.width:0),VI("video"===CC.type?CC.info.height:0)])},TI=CC=>{const FC=CC.startTimestampOffset;if(eC(null!==FC),FC>0){const zC=Mc(FC,pc),IC=Mc(Nc(CC),pc),wC=!CF(zC)||!CF(IC),cC=wC?SI:fI,gC=wC?PI:UI;return bI("edts",void 0,[xI("elst",wC?1:0,0,[fI(2),cC(zC),gC(-1),VI(1),cC(IC),gC(0),VI(1)])])}{const IC=Mc(-FC,CC.timescale),wC=Math.max(0,Mc(Nc(CC),pc)+Mc(FC,pc)),cC=!((zC=IC)>=-(2**31)&&zC<2**31)||!CF(wC),gC=cC?SI:fI,yC=cC?PI:UI;return bI("edts",void 0,[xI("elst",cC?1:0,0,[fI(1),gC(wC),yC(IC),VI(1)])])}var zC},BI=(CC,FC)=>bI("mdia",void 0,[XI(CC,FC),lI(!0,mI[CC.type],LI[CC.type]),eI(CC)]),XI=(CC,FC)=>{const zC=Mc(Nc(CC),CC.timescale),IC=!CF(FC)||!CF(zC),wC=IC?SI:fI;return xI("mdhd",+IC,0,[wC(FC),wC(FC),fI(CC.timescale),wC(zC),iI(Cc(CC.track.metadata.languageCode??tF)),iI(0)])},mI={video:"vide",audio:"soun",subtitle:"text"},LI={video:"MediabunnyVideoHandler",audio:"MediabunnySoundHandler",subtitle:"MediabunnyTextHandler"},lI=function(CC,FC,zC){let IC=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"\\0\\0\\0\\0";return xI("hdlr",0,0,[CC?RI("mhlr"):fI(0),RI(FC),RI(IC),fI(0),fI(0),RI(zC,!0)])},eI=CC=>bI("minf",void 0,[sI[CC.type](),jI(),rI(CC)]),sI={video:()=>xI("vmhd",0,1,[iI(0),iI(0),iI(0),iI(0)]),audio:()=>xI("smhd",0,0,[iI(0),iI(0)]),subtitle:()=>xI("nmhd",0,0)},jI=()=>bI("dinf",void 0,[KI()]),KI=()=>xI("dref",0,0,[fI(1)],[YI()]),YI=()=>xI("url ",0,1),rI=CC=>{const FC=CC.compositionTimeOffsetTable.length>1||CC.compositionTimeOffsetTable.some((CC=>0!==CC.sampleCompositionTimeOffset));return bI("stbl",void 0,[AI(CC),Jw(CC),FC?Ww(CC):null,FC?Vw(CC):null,Uw(CC),Sw(CC),Pw(CC),fw(CC)])},AI=CC=>{let FC;if("video"===CC.type)FC=oI(jw(CC.track.source._codec,CC.info.decoderConfig.codec),CC);else if("audio"===CC.type){const zC=Yw(CC.track.source._codec,CC.info.decoderConfig.codec,CC.muxer.isQuickTime);eC(zC),FC=ww(zC,CC)}else"subtitle"===CC.type&&(FC=tw(Aw[CC.track.source._codec],CC));return eC(FC),xI("stsd",0,0,[fI(1)],[FC])},oI=(CC,FC)=>bI(CC,[Array(6).fill(0),iI(1),iI(0),iI(0),Array(12).fill(0),iI(FC.info.width),iI(FC.info.height),fI(4718592),fI(4718592),fI(0),iI(1),NI(18),RI(eF),Array(13).fill(0),iI(FC.info.hasAlphaChannel?32:24),tI(65535)],[Kw[FC.track.source._codec]?.(FC)??null,Fw(FC),vF(FC.info.decoderConfig.colorSpace)?null:zw(FC),Cw(FC)]),Cw=CC=>0===CC.avgBitrate&&0===CC.maxBitrate?null:bI("btrt",[fI(0),fI(CC.maxBitrate),fI(CC.avgBitrate)]),Fw=CC=>CC.info.pixelAspectRatio.num===CC.info.pixelAspectRatio.den?null:bI("pasp",[fI(CC.info.pixelAspectRatio.num),fI(CC.info.pixelAspectRatio.den)]),zw=CC=>{const FC=CC.info.decoderConfig.colorSpace;return bI("colr",[RI(CC.muxer.isQuickTime?"nclc":"nclx"),iI(null!=FC?.primaries?yF[FC.primaries]:2),iI(null!=FC?.transfer?kF[FC.transfer]:2),iI(null!=FC?.matrix?GF[FC.matrix]:2),CC.muxer.isQuickTime?[]:NI((FC?.fullRange?1:0)<<7)])},Iw=CC=>{if(!CC.info.decoderConfig)return null;const FC=CC.info.decoderConfig,zC=FC.codec.split("."),IC=Number(zC[1]),wC=Number(zC[2]),cC=(Number(zC[3])<<4)+((zC[4]?Number(zC[4]):1)<<1)+(zC[8]?Number(zC[8]):Number(FC.colorSpace?.fullRange??0)),gC=zC[5]?Number(zC[5]):FC.colorSpace?.primaries?yF[FC.colorSpace.primaries]:1,yC=zC[6]?Number(zC[6]):FC.colorSpace?.transfer?kF[FC.colorSpace.transfer]:1,kC=zC[7]?Number(zC[7]):FC.colorSpace?.matrix?GF[FC.colorSpace.matrix]:1;return xI("vpcC",1,0,[NI(IC),NI(wC),NI(cC),NI(gC),NI(yC),NI(kC),iI(0)])},ww=(CC,FC)=>{let zC,IC=0,wC=16;const cC=uz.includes(FC.track.source._codec);if(cC){const CC=FC.track.source._codec,{sampleSize:zC}=lz(CC);wC=8*zC,wC>16&&(IC=1)}if(FC.muxer.isQuickTime&&(IC=1),0===IC)zC=[Array(6).fill(0),iI(1),iI(IC),iI(0),fI(0),iI(FC.info.numberOfChannels),iI(wC),iI(0),iI(0),iI(FC.info.sampleRate<65536?FC.info.sampleRate:0),iI(0)];else{const CC=cC?0:-2;zC=[Array(6).fill(0),iI(1),iI(IC),iI(0),fI(0),iI(FC.info.numberOfChannels),iI(Math.min(wC,16)),tI(CC),iI(0),iI(FC.info.sampleRate<65536?FC.info.sampleRate:0),iI(0),cC?[fI(1),fI(wC/8),fI(FC.info.numberOfChannels*wC/8)]:[fI(0),fI(0),fI(0)],fI(2)]}return bI(CC,zC,[rw(FC.track.source._codec,FC.muxer.isQuickTime)?.(FC)??null,Cw(FC)])},gw=CC=>{let FC;switch(CC.track.source._codec){case"aac":FC=64;break;case"mp3":FC=107;break;case"vorbis":FC=221;break;default:throw new Error(`Unhandled audio codec: ${CC.track.source._codec}`)}let zC=[...NI(FC),...NI(21),...JI(0),...fI(CC.maxBitrate),...fI(CC.avgBitrate)];if(CC.info.decoderConfig.description){const FC=IF(CC.info.decoderConfig.description);zC=[...zC,...NI(5),...HI(FC.byteLength),...FC]}return zC=[...iI(1),...NI(0),...NI(4),...HI(zC.length),...zC,...NI(6),...NI(1),...NI(2)],zC=[...NI(3),...HI(zC.length),...zC],xI("esds",0,0,zC)},yw=CC=>bI("wave",void 0,[kw(CC),Gw(CC),bI("\\0\\0\\0\\0")]),kw=CC=>bI("frma",[RI(Yw(CC.track.source._codec,CC.info.decoderConfig.codec,CC.muxer.isQuickTime))]),Gw=CC=>{const{littleEndian:FC}=lz(CC.track.source._codec);return bI("enda",[iI(+FC)])},vw=CC=>{let FC=CC.info.numberOfChannels,zC=3840,IC=CC.info.sampleRate,wC=0,cC=0,gC=new Uint8Array(0);const yC=CC.info.decoderConfig?.description;if(yC){eC(yC.byteLength>=18);const CC=IF(yC),kC=tz(CC);FC=kC.outputChannelCount,zC=kC.preSkip,IC=kC.inputSampleRate,wC=kC.outputGain,cC=kC.channelMappingFamily,kC.channelMappingTable&&(gC=kC.channelMappingTable)}return bI("dOps",[NI(0),NI(FC),iI(zC),fI(IC),tI(wC),NI(cC),...gC])},pw=CC=>{const FC=CC.info.decoderConfig?.description;eC(FC);const zC=IF(FC);return xI("dfLa",0,0,[...zC.subarray(4)])},nw=CC=>{const{littleEndian:FC,sampleSize:zC}=lz(CC.track.source._codec);return xI("pcmC",0,0,[NI(+FC),NI(8*zC)])},Mw=CC=>{eC(CC.info.primingPacket);const FC=fz(CC.info.primingPacket.data);if(!FC)throw new Error("Couldn\'t extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");const zC=new Uint8Array(3),IC=new DF(zC);return IC.writeBits(2,FC.fscod),IC.writeBits(5,FC.bsid),IC.writeBits(3,FC.bsmod),IC.writeBits(3,FC.acmod),IC.writeBits(1,FC.lfeon),IC.writeBits(5,FC.bitRateCode),IC.writeBits(5,0),bI("dac3",[...zC])},Nw=CC=>{eC(CC.info.primingPacket);const FC=Sz(CC.info.primingPacket.data);if(!FC)throw new Error("Couldn\'t extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");let zC=16;for(const gC of FC.substreams)zC+=23,gC.numDepSub>0?zC+=9:zC+=1;const IC=Math.ceil(zC/8),wC=new Uint8Array(IC),cC=new DF(wC);cC.writeBits(13,FC.dataRate),cC.writeBits(3,FC.substreams.length-1);for(const gC of FC.substreams)cC.writeBits(2,gC.fscod),cC.writeBits(5,gC.bsid),cC.writeBits(1,0),cC.writeBits(1,0),cC.writeBits(3,gC.bsmod),cC.writeBits(3,gC.acmod),cC.writeBits(1,gC.lfeon),cC.writeBits(3,0),cC.writeBits(4,gC.numDepSub),gC.numDepSub>0?cC.writeBits(9,gC.chanLoc):cC.writeBits(1,0);return bI("dec3",[...wC])},iw=CC=>{eC(CC.info.primingPacket);const FC=xz(CC.info.primingPacket.data);if(!FC)throw new Error("Couldn\'t extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");return bI("ddts",[...Qz(FC)])},tw=(CC,FC)=>bI(CC,[Array(6).fill(0),iI(1)],[ow[FC.track.source._codec](FC),Cw(FC)]),Jw=CC=>xI("stts",0,0,[fI(CC.timeToSampleTable.length),CC.timeToSampleTable.map((CC=>[fI(CC.sampleCount),fI(CC.sampleDelta)]))]),fw=CC=>{if(CC.samples.every((CC=>"key"===CC.type)))return null;const FC=[...CC.samples.entries()].filter((CC=>{let[,FC]=CC;return"key"===FC.type}));return xI("stss",0,0,[fI(FC.length),FC.map((CC=>{let[FC]=CC;return fI(FC+1)}))])},Uw=CC=>xI("stsc",0,0,[fI(CC.compactlyCodedChunkTable.length),CC.compactlyCodedChunkTable.map((CC=>[fI(CC.firstChunk),fI(CC.samplesPerChunk),fI(1)]))]),Sw=CC=>{if("audio"===CC.type&&CC.info.requiresPcmTransformation){const{sampleSize:FC}=lz(CC.track.source._codec);return xI("stsz",0,0,[fI(FC*CC.info.numberOfChannels),fI(CC.samples.reduce(((FC,zC)=>FC+Mc(zC.duration,CC.timescale)),0))])}return xI("stsz",0,0,[fI(0),fI(CC.samples.length),CC.samples.map((CC=>fI(CC.size)))])},Pw=CC=>CC.finalizedChunks.length>0&&oC(CC.finalizedChunks).offset>=2**32?xI("co64",0,0,[fI(CC.finalizedChunks.length),CC.finalizedChunks.map((CC=>SI(CC.offset)))]):xI("stco",0,0,[fI(CC.finalizedChunks.length),CC.finalizedChunks.map((CC=>fI(CC.offset)))]),Ww=CC=>xI("ctts",1,0,[fI(CC.compositionTimeOffsetTable.length),CC.compositionTimeOffsetTable.map((CC=>[fI(CC.sampleCount),UI(CC.sampleCompositionTimeOffset)]))]),Vw=CC=>{let FC=1/0,zC=-1/0,IC=1/0,wC=-1/0;eC(CC.compositionTimeOffsetTable.length>0),eC(CC.samples.length>0);for(let gC=0;gC<CC.compositionTimeOffsetTable.length;gC++){const IC=CC.compositionTimeOffsetTable[gC];FC=Math.min(FC,IC.sampleCompositionTimeOffset),zC=Math.max(zC,IC.sampleCompositionTimeOffset)}for(let gC=0;gC<CC.samples.length;gC++){const FC=CC.samples[gC];IC=Math.min(IC,Mc(FC.timestamp,CC.timescale)),wC=Math.max(wC,Mc(FC.timestamp+FC.duration,CC.timescale))}const cC=Math.max(-FC,0);return wC>=2**31?null:xI("cslg",0,0,[UI(cC),UI(FC),UI(zC),UI(IC),UI(wC)])},aw=CC=>bI("mvex",void 0,CC.map(Hw)),Hw=CC=>xI("trex",0,0,[fI(CC.track.id),fI(1),fI(0),fI(0),fI(0)]),Rw=(CC,FC)=>bI("moof",void 0,[Ow(CC),...FC.map(xw)]),Ow=CC=>xI("mfhd",0,0,[fI(CC)]),bw=CC=>{let FC=0,zC=0;const IC="delta"===CC.type;return zC|=+IC,FC|=IC?1:2,FC<<24|zC<<16},xw=CC=>bI("traf",void 0,[Zw(CC),Ew(CC),Qw(CC)]),Zw=CC=>{eC(CC.currentChunk);let FC=0;FC|=8,FC|=16,FC|=32,FC|=131072;const zC=CC.currentChunk.samples[1]??CC.currentChunk.samples[0],IC={duration:zC.timescaleUnitsToNextSample,size:zC.size,flags:bw(zC)};return xI("tfhd",0,131128,[fI(CC.track.id),fI(IC.duration),fI(IC.size),fI(IC.flags)])},Ew=CC=>(eC(CC.currentChunk),xI("tfdt",1,0,[SI(Mc(CC.currentChunk.startTimestamp,CC.timescale))])),Qw=CC=>{eC(CC.currentChunk);const FC=CC.currentChunk.samples.map((CC=>CC.timescaleUnitsToNextSample)),zC=CC.currentChunk.samples.map((CC=>CC.size)),IC=CC.currentChunk.samples.map(bw),wC=CC.currentChunk.samples.map((FC=>Mc(FC.timestamp-FC.decodeTimestamp,CC.timescale))),cC=new Set(FC),gC=new Set(zC),yC=new Set(IC),kC=new Set(wC),GC=2===yC.size&&IC[0]!==IC[1],vC=cC.size>1,pC=gC.size>1,nC=!GC&&yC.size>1,MC=kC.size>1||[...kC].some((CC=>0!==CC));let NC=0;return NC|=1,NC|=4*+GC,NC|=256*+vC,NC|=512*+pC,NC|=1024*+nC,NC|=2048*+MC,xI("trun",1,NC,[fI(CC.currentChunk.samples.length),fI(CC.currentChunk.offset-CC.currentChunk.moofOffset||0),GC?fI(IC[0]):[],CC.currentChunk.samples.map(((CC,cC)=>[vC?fI(FC[cC]):[],pC?fI(zC[cC]):[],nC?fI(IC[cC]):[],MC?UI(wC[cC]):[]]))])},Dw=CC=>xI("tfra",1,0,[fI(CC.track.id),fI(63),fI(CC.finalizedChunks.length),CC.finalizedChunks.map((FC=>[SI(Mc(FC.samples[0].timestamp,CC.timescale)),SI(FC.moofOffset),fI(FC.trafIndex+1),fI(1),fI(1)]))]),uw=()=>xI("mfro",0,0,[fI(0)]),qw=()=>bI("vtte"),dw=(CC,FC,zC,IC,wC)=>bI("vttc",void 0,[null!==wC?bI("vsid",[UI(wC)]):null,null!==zC?bI("iden",[...gF.encode(zC)]):null,null!==FC?bI("ctim",[...gF.encode(vI(FC))]):null,null!==IC?bI("sttg",[...gF.encode(IC)]):null,bI("payl",[...gF.encode(CC)])]),hw=CC=>bI("vtta",[...gF.encode(CC)]),Tw=CC=>{const FC=[],zC=CC.format._options.metadataFormat??"auto",IC=CC.output._metadataTags;if("mdir"===zC||"auto"===zC&&!CC.isQuickTime){const CC=lw(IC);CC&&FC.push(CC)}else if("mdta"===zC){const CC=ew(IC);CC&&FC.push(CC)}else("udta"===zC||"auto"===zC&&CC.isQuickTime)&&Bw(FC,CC.output._metadataTags);return 0===FC.length?null:bI("udta",void 0,FC)},Bw=(CC,FC)=>{for(const{key:zC,value:IC}of VF(FC))switch(zC){case"title":CC.push(Xw("\\xa9nam",IC));break;case"description":CC.push(Xw("\\xa9des",IC));break;case"artist":CC.push(Xw("\\xa9ART",IC));break;case"album":CC.push(Xw("\\xa9alb",IC));break;case"albumArtist":CC.push(Xw("albr",IC));break;case"genre":CC.push(Xw("\\xa9gen",IC));break;case"date":CC.push(Xw("\\xa9day",IC.toISOString().slice(0,10)));break;case"comment":CC.push(Xw("\\xa9cmt",IC));break;case"lyrics":CC.push(Xw("\\xa9lyr",IC));break;case"raw":case"discNumber":case"discsTotal":case"trackNumber":case"tracksTotal":case"beatsPerMinute":case"images":break;default:NF(zC)}if(FC.raw)for(const zC in FC.raw){const IC=FC.raw[zC];null==IC||4!==zC.length||CC.some((CC=>CC.type===zC))||("string"===typeof IC?CC.push(Xw(zC,IC)):IC instanceof Uint8Array&&CC.push(bI(zC,Array.from(IC))))}},Xw=(CC,FC)=>{const zC=gF.encode(FC);return bI(CC,[iI(zC.length),iI(Cc("und")),Array.from(zC)])},mw={"image/jpeg":13,"image/png":14,"image/bmp":27},Lw=(CC,FC)=>{const zC=[];for(const{key:IC,value:wC}of VF(CC))switch(IC){case"title":zC.push({key:FC?"title":"\\xa9nam",value:sw(wC)});break;case"description":zC.push({key:FC?"description":"\\xa9des",value:sw(wC)});break;case"artist":zC.push({key:FC?"artist":"\\xa9ART",value:sw(wC)});break;case"album":zC.push({key:FC?"album":"\\xa9alb",value:sw(wC)});break;case"albumArtist":zC.push({key:FC?"album_artist":"aART",value:sw(wC)});break;case"comment":zC.push({key:FC?"comment":"\\xa9cmt",value:sw(wC)});break;case"genre":zC.push({key:FC?"genre":"\\xa9gen",value:sw(wC)});break;case"beatsPerMinute":FC||zC.push({key:"tmpo",value:bI("data",[fI(21),fI(0),iI(wC)])});break;case"lyrics":zC.push({key:FC?"lyrics":"\\xa9lyr",value:sw(wC)});break;case"date":zC.push({key:FC?"date":"\\xa9day",value:sw(wC.toISOString().slice(0,10))});break;case"images":for(const CC of wC)"coverFront"===CC.kind&&zC.push({key:"covr",value:bI("data",[fI(mw[CC.mimeType]??0),fI(0),Array.from(CC.data)])});break;case"trackNumber":if(FC){const FC=void 0!==CC.tracksTotal?`${wC}/${CC.tracksTotal}`:wC.toString();zC.push({key:"track",value:sw(FC)})}else zC.push({key:"trkn",value:bI("data",[fI(0),fI(0),iI(0),iI(wC),iI(CC.tracksTotal??0),iI(0)])});break;case"discNumber":FC||zC.push({key:"disc",value:bI("data",[fI(0),fI(0),iI(0),iI(wC),iI(CC.discsTotal??0),iI(0)])});break;case"tracksTotal":case"discsTotal":case"raw":break;default:NF(IC)}if(CC.raw)for(const IC in CC.raw){const wC=CC.raw[IC];null==wC||!FC&&4!==IC.length||zC.some((CC=>CC.key===IC))||("string"===typeof wC?zC.push({key:IC,value:sw(wC)}):wC instanceof Uint8Array?zC.push({key:IC,value:bI("data",[fI(0),fI(0),Array.from(wC)])}):wC instanceof xF&&zC.push({key:IC,value:bI("data",[fI(mw[wC.mimeType]??0),fI(0),Array.from(wC.data)])}))}return zC},lw=CC=>{const FC=Lw(CC,!1);return 0===FC.length?null:xI("meta",0,0,void 0,[lI(!1,"mdir","","appl"),bI("ilst",void 0,FC.map((CC=>bI(CC.key,void 0,[CC.value]))))])},ew=CC=>{const FC=Lw(CC,!0);return 0===FC.length?null:bI("meta",void 0,[lI(!1,"mdta",""),xI("keys",0,0,[fI(FC.length)],FC.map((CC=>bI("mdta",[...gF.encode(CC.key)])))),bI("ilst",void 0,FC.map(((CC,FC)=>{const zC=String.fromCharCode(...fI(FC+1));return bI(zC,void 0,[CC.value])})))])},sw=CC=>bI("data",[fI(1),fI(0),...gF.encode(CC)]),jw=(CC,FC)=>{switch(CC){case"avc":return FC.startsWith("avc3")?"avc3":"avc1";case"hevc":return"hvc1";case"vp8":return"vp08";case"vp9":return"vp09";case"av1":return"av01";case"prores":return FC}},Kw={avc:CC=>CC.info.decoderConfig&&bI("avcC",[...IF(CC.info.decoderConfig.description)]),hevc:CC=>CC.info.decoderConfig&&bI("hvcC",[...IF(CC.info.decoderConfig.description)]),vp8:Iw,vp9:Iw,av1:CC=>bI("av1C",mz(CC.info.decoderConfig.codec)),prores:null},Yw=(CC,FC,zC)=>{switch(CC){case"aac":case"mp3":case"vorbis":return"mp4a";case"opus":return"Opus";case"flac":return"fLaC";case"ulaw":return"ulaw";case"alaw":return"alaw";case"pcm-u8":return"raw ";case"pcm-s8":return"sowt";case"ac3":return"ac-3";case"eac3":return"ec-3";case"dts":return FC}if(zC)switch(CC){case"pcm-s16":return"sowt";case"pcm-s16be":return"twos";case"pcm-s24":case"pcm-s24be":return"in24";case"pcm-s32":case"pcm-s32be":return"in32";case"pcm-f32":case"pcm-f32be":return"fl32";case"pcm-f64":case"pcm-f64be":return"fl64"}else switch(CC){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":return"ipcm";case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return"fpcm"}},rw=(CC,FC)=>{switch(CC){case"aac":case"mp3":case"vorbis":return gw;case"opus":return vw;case"flac":return pw;case"ac3":return Mw;case"eac3":return Nw;case"dts":return iw}if(FC)switch(CC){case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return yw}else switch(CC){case"pcm-s16":case"pcm-s16be":case"pcm-s24":case"pcm-s24be":case"pcm-s32":case"pcm-s32be":case"pcm-f32":case"pcm-f32be":case"pcm-f64":case"pcm-f64be":return nw}return null},Aw={webvtt:"wvtt"},ow={webvtt:CC=>bI("vttC",[...gF.encode(CC.info.config.description)])},Cc=CC=>{eC(3===CC.length);let FC=0;for(let zC=0;zC<3;zC++)FC<<=5,FC+=CC.charCodeAt(zC)-96;return FC};class Fc{constructor(CC,FC){if(this.finalized=!1,this.started=!1,this.pos=0,this.trackedWrites=null,this.trackedStart=-1,this.trackedEnd=-1,CC._writerAcquired)throw new Error("Can\'t have multiple Writers for the same Target.");this.target=CC,CC._setMonotonicity(FC),CC._writerAcquired=!0}start(){eC(!this.started),this.target._start(),this.started=!0}write(CC){eC(this.started&&!this.finalized),this.maybeTrackWrites(CC),this.target._write(CC,this.pos),this.pos+=CC.byteLength}seek(CC){this.pos=CC}getPos(){return this.pos}async flush(){return eC(this.started&&!this.finalized),this.target._flush()}async finalize(){eC(this.started&&!this.finalized),await this.target._finalize(),this.finalized=!0}maybeTrackWrites(CC){if(!this.trackedWrites)return;let FC=this.getPos();if(FC<this.trackedStart){if(FC+CC.byteLength<=this.trackedStart)return;CC=CC.subarray(this.trackedStart-FC),FC=0}const zC=FC+CC.byteLength-this.trackedStart;let IC=this.trackedWrites.byteLength;for(;IC<zC;)IC*=2;if(IC!==this.trackedWrites.byteLength){const CC=new Uint8Array(IC);CC.set(this.trackedWrites,0),this.trackedWrites=CC}this.trackedWrites.set(CC,FC-this.trackedStart),this.trackedEnd=Math.max(this.trackedEnd,FC+CC.byteLength)}startTrackingWrites(){this.trackedWrites=new Uint8Array(1024),this.trackedStart=this.getPos(),this.trackedEnd=this.trackedStart}stopTrackingWrites(){if(!this.trackedWrites)throw new Error("Internal error: Can\'t get tracked writes since nothing was tracked.");const CC={data:this.trackedWrites.subarray(0,this.trackedEnd-this.trackedStart),start:this.trackedStart,end:this.trackedEnd};return this.trackedWrites=null,CC}}zC(10);class zc extends OF{constructor(){super(...arguments),this._writerAcquired=!1,this._monotonicity=null,this.onwrite=null}_setMonotonicity(CC){!1!==this._monotonicity&&(this._monotonicity=CC)}_dispatchWrite(CC,FC){this.onwrite?.(CC,FC),this._emit("write",{start:CC,end:FC})}slice(CC){if(!Number.isInteger(CC)||CC<0)throw new TypeError("offset must be a non-negative integer.");return new yc(this,CC)}}const Ic=65536,wc=2**32;class cc extends zc{constructor(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(super(),this.buffer=null,this._maxPos=0,!CC||"object"!==typeof CC)throw new TypeError("BufferTarget options, when provided, must be an object.");if(void 0!==CC.onFinalize&&"function"!==typeof CC.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");if(this._options=CC,this._supportsResize="resize"in new ArrayBuffer(0),this._supportsResize)try{this._buffer=new ArrayBuffer(Ic,{maxByteLength:wc})}catch{this._buffer=new ArrayBuffer(Ic),this._supportsResize=!1}else this._buffer=new ArrayBuffer(Ic);this._bytes=new Uint8Array(this._buffer)}_ensureSize(CC){let FC=this._buffer.byteLength;for(;FC<CC;)FC*=2;if(FC!==this._buffer.byteLength){if(FC>wc)throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");if(this._supportsResize)this._buffer.resize(FC);else{const CC=new ArrayBuffer(FC),zC=new Uint8Array(CC);zC.set(this._bytes,0),this._buffer=CC,this._bytes=zC}}}_start(){}_write(CC,FC){this._ensureSize(FC+CC.byteLength),this._bytes.set(CC,FC),this._maxPos=Math.max(this._maxPos,FC+CC.byteLength),this._dispatchWrite(FC,FC+CC.byteLength)}async _flush(){}async _finalize(){this.buffer=this._buffer.slice(0,this._maxPos),this._options.onFinalize&&await this._options.onFinalize(this.buffer),this._emit("finalized")}async _close(){}_getSlice(CC,FC){return this._bytes.slice(CC,FC)}}class gc extends zc{_start(){}_write(CC,FC){this._dispatchWrite(FC,FC+CC.byteLength)}async _flush(){}async _finalize(){this._emit("finalized")}async _close(){}}class yc extends zc{constructor(CC,FC){super(),this._baseTarget=CC,this._offset=FC}_start(){}_write(CC,FC){this._baseTarget._write(CC,this._offset+FC),this._dispatchWrite(FC,FC+CC.byteLength)}_flush(){return this._baseTarget._flush()}async _finalize(){this._emit("finalized")}async _close(){}_setMonotonicity(CC){super._setMonotonicity(CC),this._baseTarget._setMonotonicity(CC)}}class kc{constructor(CC,FC){if(this.rootPath=CC,this.getTarget=FC,"string"!==typeof CC)throw new TypeError("rootPath must be a string.");if("function"!==typeof FC)throw new TypeError("getTarget must be a function.")}}const Gc=CC=>{const FC=CC.filePos,zC=cI(CC,9),IC=new DF(zC);if(4095!==IC.readBits(12))return null;IC.skipBits(1);if(0!==IC.readBits(2))return null;const wC=IC.readBits(1),cC=IC.readBits(2)+1,gC=IC.readBits(4);if(15===gC)return null;IC.skipBits(1);const yC=IC.readBits(3);if(0===yC)throw new Error("ADTS frames with channel configuration 0 are not supported.");IC.skipBits(1),IC.skipBits(1),IC.skipBits(1),IC.skipBits(1);const kC=IC.readBits(13);IC.skipBits(11);const GC=IC.readBits(2)+1;if(1!==GC)throw new Error("ADTS frames with more than one AAC frame are not supported.");let vC=null;return 1===wC?CC.filePos-=2:vC=IC.readBits(16),{objectType:cC,samplingFrequencyIndex:gC,channelConfiguration:yC,frameLength:kC,numberOfAacFrames:GC,crcCheck:vC,startPos:FC}},vc=CC=>{let FC=(CC.hasVideo?"video/":CC.hasAudio?"audio/":"application/")+(CC.isQuickTime?"quicktime":"mp4");if(CC.codecStrings.length>0){FC+=`; codecs="${[...new Set(CC.codecStrings)].join(", ")}"`}return FC},pc=57600,nc=CC=>{const FC={},zC=CC.track;return void 0!==zC.metadata.name&&(FC.name=zC.metadata.name),FC},Mc=function(CC,FC){const zC=CC*FC;return!(arguments.length>2&&void 0!==arguments[2])||arguments[2]?Math.round(zC):zC},Nc=CC=>{if(0===CC.samples.length)return 0;let FC=1/0,zC=-1/0;for(let IC=0;IC<CC.samples.length;IC++){const wC=CC.samples[IC];wC.timestamp<FC&&(FC=wC.timestamp),wC.timestamp+wC.duration>zC&&(zC=wC.timestamp+wC.duration)}return FC===1/0?0:zC-FC};class ic extends kI{constructor(CC,FC){super(CC),this.writer=null,this.boxWriter=null,this.initWriter=null,this.initBoxWriter=null,this.auxTarget=new cc,this.auxWriter=new Fc(this.auxTarget,!1),this.auxBoxWriter=new pI(this.auxWriter),this.mdat=null,this.ftypSize=null,this.trackDatas=[],this.allTracksKnown=MF(),this.creationTime=Math.floor(Date.now()/1e3)+2082844800,this.finalizedChunks=[],this.wroteFragmentedHeader=!1,this.nextFragmentNumber=1,this.maxWrittenTimestamp=-1/0,this.minWrittenTimestamp=1/0,this.maxWrittenEndTimestamp=-1/0,this.segmentHeaderSize=null,this.format=FC,this.formatOptions={...FC._options},this.isQuickTime=FC instanceof Tc,this.isCmaf=FC instanceof hc,this.minimumFragmentDuration=this.formatOptions.minimumFragmentDuration??(FC instanceof hc?1/0:1),this.auxWriter.start()}async start(){const CC=await this.mutex.acquire();if(this.isCmaf?(this.fastStart="fragmented",this.isFragmented=!0):(this.writer=await this.output._getRootWriter((CC=>void 0!==this.formatOptions.fastStart?"fragmented"===this.formatOptions.fastStart:CC instanceof cc)),this.boxWriter=new pI(this.writer),this.fastStart=this.formatOptions.fastStart??(this.writer.target instanceof cc&&"in-memory"),this.isFragmented="fragmented"===this.fastStart),this.isCmaf){if(!this.output._hasInitTarget())throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");const CC=await this.output._getInitTarget(),FC=new Fc(CC,!0);FC.start(),this.initWriter=FC,this.initBoxWriter=new pI(FC)}const FC=this.output.tracks.some((CC=>CC.isVideoTrack()&&"avc"===CC.source._codec));{const CC=this.initBoxWriter??this.boxWriter;if(eC(CC),this.formatOptions.onFtyp&&CC.writer.startTrackingWrites(),CC.writeBox(ZI({isQuickTime:this.isQuickTime,holdsAvc:FC,fragmented:this.isFragmented,cmaf:this.isCmaf})),this.formatOptions.onFtyp){const{data:FC,start:zC}=CC.writer.stopTrackingWrites();this.formatOptions.onFtyp(FC,zC)}this.ftypSize=CC.writer.getPos(),this.isCmaf&&await this.initWriter.flush()}if("in-memory"===this.fastStart);else if("reserve"===this.fastStart){for(const zC of this.output.tracks)if(void 0===zC.metadata.maximumPacketCount)throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: \'reserve\'.")}else this.isFragmented||(eC(this.writer),eC(this.boxWriter),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=DI(!0),this.boxWriter.writeBox(this.mdat));await(this.writer?.flush());for(const zC of this.output.tracks)zC.isVideoTrack()&&zC.metadata.decoderConfig?this.getVideoTrackData(zC,zC.metadata.primingPacket??null,{decoderConfig:zC.metadata.decoderConfig}):zC.isAudioTrack()&&zC.metadata.decoderConfig&&this.getAudioTrackData(zC,zC.metadata.primingPacket??null,{decoderConfig:zC.metadata.decoderConfig});CC()}allTracksAreKnown(){for(const CC of this.output.tracks)if(!CC.source._closed&&!this.trackDatas.some((FC=>FC.track===CC)))return!1;return!0}async getMimeType(){await this.allTracksKnown.promise;const CC=this.trackDatas.map((CC=>{if("video"===CC.type)return CC.info.decoderConfig.codec;if("audio"===CC.type)return CC.info.decoderConfig.codec;return{webvtt:"wvtt"}[CC.track.source._codec]}));return vc({isQuickTime:this.isQuickTime,hasVideo:this.trackDatas.some((CC=>"video"===CC.type)),hasAudio:this.trackDatas.some((CC=>"audio"===CC.type)),codecStrings:CC})}getVideoTrackData(CC,FC,zC){const IC=this.trackDatas.find((FC=>FC.track===CC));if(IC)return IC;Az(zC,CC.source._codec),eC(zC),eC(zC.decoderConfig);const wC={...zC.decoderConfig};eC(void 0!==wC.codedWidth),eC(void 0!==wC.codedHeight);let cC=!1;if("avc"!==CC.source._codec||wC.description){if("hevc"===CC.source._codec&&!wC.description){if(!FC)throw new Error("No HEVC description provided; you must therefore provide a priming packet.");const CC=gz(FC.data);if(!CC)throw new Error("Couldn\'t extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");wC.description=Nz(CC),cC=!0}}else{if(!FC)throw new Error("No AVC description provided; you must therefore provide a priming packet.");const CC=oF(FC.data);if(!CC)throw new Error("Couldn\'t extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");wC.description=Cz(CC),cC=!0}const gC=SF(1/(CC.metadata.frameRate??pc),1e6).den,yC=wC.displayAspectWidth,kC=wC.displayAspectHeight,GC=void 0===yC||void 0===kC?{num:1,den:1}:HF({num:yC*wC.codedHeight,den:kC*wC.codedWidth}),vC="ap4h"===wC.codec||"ap4x"===wC.codec,pC={muxer:this,track:CC,type:"video",info:{width:wC.codedWidth,height:wC.codedHeight,pixelAspectRatio:GC,decoderConfig:wC,requiresAnnexBTransformation:cC,hasAlphaChannel:vC},timescale:gC,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:CC.source._nominalBitrate??CC.metadata.averageBitrate??0,maxBitrate:CC.source._nominalBitrate??CC.metadata.bitrate??0};return this.trackDatas.push(pC),this.trackDatas.sort(((CC,FC)=>CC.track.id-FC.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),pC}getAudioTrackData(CC,FC,zC){const IC=this.trackDatas.find((FC=>FC.track===CC));if(IC)return IC;CI(zC,CC.source._codec),eC(zC),eC(zC.decoderConfig);const wC={...zC.decoderConfig};let cC=!1;if("aac"===CC.source._codec&&!wC.description){if(!FC)throw new Error("No AAC description provided; you must therefore provide a priming packet.");const CC=Gc(II.tempFromBytes(FC.data));if(!CC)throw new Error("Couldn\'t parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");const zC=uF[CC.samplingFrequencyIndex],IC=qF[CC.channelConfiguration];if(void 0===zC||void 0===IC)throw new Error("Invalid ADTS frame header.");wC.description=dF({objectType:CC.objectType,outputSampleRate:zC,outputNumberOfChannels:IC}),cC=!0}if(!FC){if("ac3"===CC.source._codec||"eac3"===CC.source._codec)throw new Error("AC-3/E-AC-3 require a priming packet.");if("dts"===CC.source._codec)throw new Error("DTS requires a priming packet.")}const gC={muxer:this,track:CC,type:"audio",info:{numberOfChannels:zC.decoderConfig.numberOfChannels,sampleRate:zC.decoderConfig.sampleRate,decoderConfig:wC,requiresPcmTransformation:!this.isFragmented&&uz.includes(CC.source._codec),expectedNextPcmPacketTimestamp:null,requiresAdtsStripping:cC,primingPacket:FC},timescale:wC.sampleRate,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:CC.source._nominalBitrate??CC.metadata.averageBitrate??0,maxBitrate:CC.source._nominalBitrate??CC.metadata.bitrate??0};return this.trackDatas.push(gC),this.trackDatas.sort(((CC,FC)=>CC.track.id-FC.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),gC}getSubtitleTrackData(CC,FC){const zC=this.trackDatas.find((FC=>FC.track===CC));if(zC)return zC;FI(FC),eC(FC),eC(FC.config);const IC={muxer:this,track:CC,type:"subtitle",info:{config:FC.config},timescale:1e3,samples:[],sampleQueue:[],timestampProcessingQueue:[],timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,startTimestampOffset:null,finalizedChunks:[],currentChunk:null,compactlyCodedChunkTable:[],closed:!1,avgBitrate:CC.source._nominalBitrate??CC.metadata.averageBitrate??0,maxBitrate:CC.source._nominalBitrate??CC.metadata.bitrate??0,lastCueEndTimestamp:null,cueQueue:[],nextSourceId:0,cueToSourceId:new WeakMap};return this.trackDatas.push(IC),this.trackDatas.sort(((CC,FC)=>CC.track.id-FC.track.id)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),IC}async addEncodedVideoPacket(CC,FC,zC){const IC=await this.mutex.acquire();try{const IC=this.getVideoTrackData(CC,FC,zC);let wC=FC.data;if(IC.info.requiresAnnexBTransformation){const CC=[...KF(wC)].map((CC=>wC.subarray(CC.offset,CC.offset+CC.length)));if(0===CC.length)throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");wC=AF(CC,4)}this.validateTimestamp(IC.track,FC.timestamp,"key"===FC.type);const cC=this.createSampleForTrack(IC,wC,FC.timestamp,FC.duration,FC.type);await this.registerSample(IC,cC)}finally{IC()}}async addEncodedAudioPacket(CC,FC,zC){const IC=await this.mutex.acquire();try{const IC=this.getAudioTrackData(CC,FC,zC);let wC=FC.data;if(IC.info.requiresAdtsStripping){const CC=Gc(II.tempFromBytes(wC));if(!CC)throw new Error("Expected ADTS frame, didn\'t get one.");const FC=null===CC.crcCheck?7:9;wC=wC.subarray(FC)}this.validateTimestamp(IC.track,FC.timestamp,"key"===FC.type);let cC=FC.timestamp,gC=FC.duration;if(IC.info.requiresPcmTransformation){const CC=lz(IC.info.decoderConfig.codec).sampleSize*IC.info.numberOfChannels;if(gC=wC.byteLength/CC/IC.info.sampleRate,null!==IC.info.expectedNextPcmPacketTimestamp){const CC=cC-IC.info.expectedNextPcmPacketTimestamp;if(CC<.01)cC=IC.info.expectedNextPcmPacketTimestamp;else{const FC=await this.padWithSilence(IC,IC.info.expectedNextPcmPacketTimestamp,CC);cC=IC.info.expectedNextPcmPacketTimestamp+FC}}IC.info.expectedNextPcmPacketTimestamp=cC+gC}const yC=this.createSampleForTrack(IC,wC,cC,gC,FC.type);await this.registerSample(IC,yC)}finally{IC()}}async padWithSilence(CC,FC,zC){const IC=Mc(zC,CC.timescale);if(zC=IC/CC.timescale,IC>0){const{sampleSize:wC,silentValue:cC}=lz(CC.info.decoderConfig.codec),gC=IC*CC.info.numberOfChannels,yC=new Uint8Array(wC*gC).fill(cC),kC=this.createSampleForTrack(CC,new Uint8Array(yC.buffer),FC,zC,"key");await this.registerSample(CC,kC)}return zC}async addSubtitleCue(CC,FC,zC){const IC=await this.mutex.acquire();try{const IC=this.getSubtitleTrackData(CC,zC);this.validateTimestamp(IC.track,FC.timestamp,!0),"webvtt"===CC.source._codec&&(IC.cueQueue.push(FC),await this.processWebVTTCues(IC,FC.timestamp))}finally{IC()}}async processWebVTTCues(CC,FC){for(;CC.cueQueue.length>0;){CC.lastCueEndTimestamp??=Math.min(0,CC.cueQueue[0].timestamp);const zC=new Set([]);for(const kC of CC.cueQueue)eC(kC.timestamp<=FC),eC(CC.lastCueEndTimestamp<=kC.timestamp+kC.duration),zC.add(Math.max(kC.timestamp,CC.lastCueEndTimestamp)),zC.add(kC.timestamp+kC.duration);const IC=[...zC].sort(((CC,FC)=>CC-FC)),wC=IC[0],cC=IC[1]??wC;if(FC<cC)break;if(CC.lastCueEndTimestamp<wC){this.auxWriter.seek(0);const FC=qw();this.auxBoxWriter.writeBox(FC);const zC=this.auxTarget._getSlice(0,this.auxWriter.getPos()),IC=this.createSampleForTrack(CC,zC,CC.lastCueEndTimestamp,wC-CC.lastCueEndTimestamp,"key");await this.registerSample(CC,IC),CC.lastCueEndTimestamp=wC}this.auxWriter.seek(0);for(let FC=0;FC<CC.cueQueue.length;FC++){const zC=CC.cueQueue[FC];if(zC.timestamp>=cC)break;GI.lastIndex=0;const IC=GI.test(zC.text),gC=zC.timestamp+zC.duration;let yC=CC.cueToSourceId.get(zC);if(void 0===yC&&cC<gC&&(yC=CC.nextSourceId++,CC.cueToSourceId.set(zC,yC)),zC.notes){const CC=hw(zC.notes);this.auxBoxWriter.writeBox(CC)}const kC=dw(zC.text,IC?wC:null,zC.identifier??null,zC.settings??null,yC??null);this.auxBoxWriter.writeBox(kC),gC===cC&&CC.cueQueue.splice(FC--,1)}const gC=this.auxTarget._getSlice(0,this.auxWriter.getPos()),yC=this.createSampleForTrack(CC,gC,wC,cC-wC,"key");await this.registerSample(CC,yC),CC.lastCueEndTimestamp=cC}}createSampleForTrack(CC,FC,zC,IC,wC){return{timestamp:zC,decodeTimestamp:zC,duration:IC,data:FC,size:FC.byteLength,type:wC,timescaleUnitsToNextSample:Mc(IC,CC.timescale)}}processTimestamps(CC,FC){if(0===CC.timestampProcessingQueue.length)return;if("audio"===CC.type&&CC.info.requiresPcmTransformation){eC(!this.isFragmented),CC.startTimestampOffset??=CC.timestampProcessingQueue[0].timestamp;let FC=0;for(let zC=0;zC<CC.timestampProcessingQueue.length;zC++){const IC=CC.timestampProcessingQueue[zC];FC+=Mc(IC.duration,CC.timescale)}if(0===CC.timeToSampleTable.length)CC.timeToSampleTable.push({sampleCount:FC,sampleDelta:1});else{oC(CC.timeToSampleTable).sampleCount+=FC}return void(CC.timestampProcessingQueue.length=0)}const zC=CC.timestampProcessingQueue.map((CC=>CC.timestamp)).sort(((CC,FC)=>CC-FC));this.isFragmented?CC.startTimestampOffset??=Math.min(zC[0],0):CC.startTimestampOffset??=zC[0];for(let IC=0;IC<CC.timestampProcessingQueue.length;IC++){const FC=CC.timestampProcessingQueue[IC];FC.decodeTimestamp=zC[IC];const wC=Mc(FC.timestamp-FC.decodeTimestamp,CC.timescale),cC=Mc(FC.duration,CC.timescale);if(null!==CC.lastTimescaleUnits){eC(CC.lastSample);const zC=Mc(FC.decodeTimestamp,CC.timescale,!1),IC=Math.round(zC-CC.lastTimescaleUnits);if(eC(IC>=0),CC.lastTimescaleUnits+=IC,CC.lastSample.timescaleUnitsToNextSample=IC,!this.isFragmented){let FC=oC(CC.timeToSampleTable);if(eC(FC),1===FC.sampleCount){FC.sampleDelta=IC;const zC=CC.timeToSampleTable[CC.timeToSampleTable.length-2];zC&&zC.sampleDelta===IC&&(zC.sampleCount++,CC.timeToSampleTable.pop(),FC=zC)}else FC.sampleDelta!==IC&&(FC.sampleCount--,CC.timeToSampleTable.push(FC={sampleCount:1,sampleDelta:IC}));FC.sampleDelta===cC?FC.sampleCount++:CC.timeToSampleTable.push({sampleCount:1,sampleDelta:cC});const zC=oC(CC.compositionTimeOffsetTable);eC(zC),zC.sampleCompositionTimeOffset===wC?zC.sampleCount++:CC.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:wC})}}else CC.lastTimescaleUnits=Mc(FC.decodeTimestamp,CC.timescale,!1),this.isFragmented||(CC.timeToSampleTable.push({sampleCount:1,sampleDelta:cC}),CC.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:wC}));CC.lastSample=FC}if(CC.timestampProcessingQueue.length=0,eC(CC.lastSample),eC(null!==CC.lastTimescaleUnits),void 0!==FC&&0===CC.lastSample.timescaleUnitsToNextSample){eC("key"===FC.type);const zC=Mc(FC.timestamp,CC.timescale,!1),IC=Math.round(zC-CC.lastTimescaleUnits);CC.lastSample.timescaleUnitsToNextSample=IC}}async registerSample(CC,FC){"key"===FC.type&&this.processTimestamps(CC,FC),CC.timestampProcessingQueue.push(FC),this.isFragmented?(CC.sampleQueue.push(FC),await this.interleaveSamples()):"reserve"===this.fastStart?await this.registerSampleFastStartReserve(CC,FC):await this.addSampleToTrack(CC,FC)}async addSampleToTrack(CC,FC){if(!this.isFragmented&&(CC.samples.push(FC),"reserve"===this.fastStart)){const FC=CC.track.metadata.maximumPacketCount;if(eC(void 0!==FC),CC.samples.length>FC)throw new Error(`Track #${CC.track.id} has already reached the maximum packet count (${FC}). Either add less packets or increase the maximum packet count.`)}let zC=!1;if(CC.currentChunk){CC.currentChunk.startTimestamp=Math.min(CC.currentChunk.startTimestamp,FC.timestamp);const IC=FC.timestamp-CC.currentChunk.startTimestamp;if(this.isFragmented){const wC=this.trackDatas.every((zC=>{if(CC===zC)return"key"===FC.type;const IC=zC.sampleQueue[0];return IC?"key"===IC.type:zC.closed}));IC>=this.minimumFragmentDuration&&wC&&FC.timestamp>this.maxWrittenTimestamp&&(zC=!0,await this.finalizeFragment())}else zC=IC>=.5}else zC=!0;zC&&(CC.currentChunk&&await this.finalizeCurrentChunk(CC),CC.currentChunk={startTimestamp:FC.timestamp,samples:[],offset:null,moofOffset:null,trafIndex:null}),eC(CC.currentChunk),CC.currentChunk.samples.push(FC),this.isFragmented&&(this.maxWrittenTimestamp=Math.max(this.maxWrittenTimestamp,FC.timestamp),this.maxWrittenEndTimestamp=Math.max(this.maxWrittenEndTimestamp,FC.timestamp+FC.duration),this.minWrittenTimestamp=Math.min(this.minWrittenTimestamp,FC.timestamp))}async finalizeCurrentChunk(CC){if(eC(!this.isFragmented),eC(this.writer),!CC.currentChunk)return;CC.finalizedChunks.push(CC.currentChunk),this.finalizedChunks.push(CC.currentChunk);let FC=CC.currentChunk.samples.length;if("audio"===CC.type&&CC.info.requiresPcmTransformation&&(FC=CC.currentChunk.samples.reduce(((FC,zC)=>FC+Mc(zC.duration,CC.timescale)),0)),0!==CC.compactlyCodedChunkTable.length&&oC(CC.compactlyCodedChunkTable).samplesPerChunk===FC||CC.compactlyCodedChunkTable.push({firstChunk:CC.finalizedChunks.length,samplesPerChunk:FC}),"in-memory"!==this.fastStart){CC.currentChunk.offset=this.writer.getPos();for(const FC of CC.currentChunk.samples)eC(FC.data),this.writer.write(FC.data),FC.data=null;await this.writer.flush()}else CC.currentChunk.offset=0}async interleaveSamples(){let CC=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(eC(this.isFragmented),CC||this.allTracksAreKnown())CC:for(;;){let FC=null,zC=1/0;for(const wC of this.trackDatas){if(!CC&&0===wC.sampleQueue.length&&!wC.closed)break CC;wC.sampleQueue.length>0&&wC.sampleQueue[0].timestamp<zC&&(FC=wC,zC=wC.sampleQueue[0].timestamp)}if(!FC)break;const IC=FC.sampleQueue.shift();await this.addSampleToTrack(FC,IC)}}async finalizeFragment(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:!this.isCmaf;if(eC(this.isFragmented),!this.wroteFragmentedHeader){this.wroteFragmentedHeader=!0;const CC=this.initBoxWriter??this.boxWriter;eC(CC),this.formatOptions.onMoov&&CC.writer.startTrackingWrites(),this.ensureOneEnabledTrack();const FC=uI(this);if(CC.writeBox(FC),this.formatOptions.onMoov){const{data:FC,start:zC}=CC.writer.stopTrackingWrites();this.formatOptions.onMoov(FC,zC)}if(this.isCmaf){eC(this.initWriter),await this.initWriter.flush(),await this.initWriter.finalize(),this.writer=await this.output._getRootWriter(!0),this.boxWriter=new pI(this.writer);const CC=this.boxWriter.measureBox(EI()),FC=this.boxWriter.measureBox(QI(this,0));this.segmentHeaderSize=CC+FC,this.writer.seek(this.segmentHeaderSize)}}eC(this.writer),eC(this.boxWriter);const FC=this.trackDatas.filter((CC=>CC.currentChunk));if(0===FC.length)return void(CC&&await this.writer.flush());const zC=this.nextFragmentNumber++,IC=Rw(zC,FC),wC=this.writer.getPos(),cC=wC+this.boxWriter.measureBox(IC);let gC=cC+8,yC=1/0;for(let nC=0;nC<FC.length;nC++){const CC=FC[nC];eC(CC.currentChunk),eC(null!==CC.startTimestampOffset),CC.currentChunk.offset=gC,CC.currentChunk.moofOffset=wC,CC.currentChunk.trafIndex=nC,CC.currentChunk.startTimestamp-=CC.startTimestampOffset;for(const FC of CC.currentChunk.samples)gC+=FC.size,FC.timestamp-=CC.startTimestampOffset,FC.decodeTimestamp-=CC.startTimestampOffset;yC=Math.min(yC,CC.currentChunk.startTimestamp)}const kC=gC-cC,GC=kC>=2**32;if(GC)for(const nC of FC)nC.currentChunk.offset+=8;this.formatOptions.onMoof&&this.writer.startTrackingWrites();const vC=Rw(zC,FC);if(this.boxWriter.writeBox(vC),this.formatOptions.onMoof){const{data:CC,start:FC}=this.writer.stopTrackingWrites();this.formatOptions.onMoof(CC,FC,yC)}eC(this.writer.getPos()===cC),this.formatOptions.onMdat&&this.writer.startTrackingWrites();const pC=DI(GC);pC.size=kC,this.boxWriter.writeBox(pC),this.writer.seek(cC+(GC?16:8));for(const nC of FC)for(const CC of nC.currentChunk.samples)this.writer.write(CC.data),CC.data=null;if(this.formatOptions.onMdat){const{data:CC,start:FC}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(CC,FC)}for(const nC of FC)nC.finalizedChunks.push(nC.currentChunk),this.finalizedChunks.push(nC.currentChunk),nC.currentChunk=null;CC&&await this.writer.flush()}async registerSampleFastStartReserve(CC,FC){this.allTracksAreKnown()?(this.mdat||await this.createFastStartReserveMdat(),await this.addSampleToTrack(CC,FC)):CC.sampleQueue.push(FC)}async createFastStartReserveMdat(){eC(this.writer),eC(this.boxWriter),this.ensureOneEnabledTrack();const CC=uI(this),FC=this.boxWriter.measureBox(CC)+this.computeSampleTableSizeUpperBound()+4096;eC(null!==this.ftypSize),this.writer.seek(this.ftypSize+FC),this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat=DI(!0),this.boxWriter.writeBox(this.mdat);for(const zC of this.trackDatas){for(const CC of zC.sampleQueue)await this.addSampleToTrack(zC,CC);zC.sampleQueue.length=0}}computeSampleTableSizeUpperBound(){eC("reserve"===this.fastStart);let CC=0;for(const FC of this.trackDatas){const zC=FC.track.metadata.maximumPacketCount;eC(void 0!==zC),CC+=8*Math.ceil(2/3*zC),CC+=4*zC,CC+=8*Math.ceil(2/3*zC),CC+=12*Math.ceil(2/3*zC),CC+=4*zC,CC+=8*zC}return CC}async onTrackClose(CC){const FC=await this.mutex.acquire(),zC=this.trackDatas.find((FC=>FC.track===CC));zC&&(zC.closed=!0,"subtitle"===zC.type&&"webvtt"===CC.source._codec&&await this.processWebVTTCues(zC,1/0),this.processTimestamps(zC)),this.allTracksAreKnown()&&this.allTracksKnown.resolve(),this.isFragmented&&await this.interleaveSamples(),FC()}ensureOneEnabledTrack(){for(const CC of["video","audio","subtitle"]){const FC=this.trackDatas.filter((FC=>FC.type===CC));if(0===FC.length)continue;if(!FC.some((CC=>!1!==CC.track.metadata.disposition?.default))){const CC=FC[0];CC.track.metadata.disposition={...CC.track.metadata.disposition,default:!0}}}}async forceFragmentFinalization(){eC(this.isFragmented);const CC=await this.mutex.acquire();try{for(const CC of this.trackDatas)"subtitle"===CC.type&&"webvtt"===CC.track.source._codec&&await this.processWebVTTCues(CC,1/0),this.processTimestamps(CC);await this.interleaveSamples(!0),await this.finalizeFragment()}finally{CC()}}async finalize(){const CC=await this.mutex.acquire();this.allTracksKnown.resolve(),this.ensureOneEnabledTrack(),this.mdat||"reserve"!==this.fastStart||await this.createFastStartReserveMdat();for(const zC of this.trackDatas)zC.closed=!0,"subtitle"===zC.type&&"webvtt"===zC.track.source._codec&&await this.processWebVTTCues(zC,1/0),this.processTimestamps(zC);if(this.isFragmented)await this.interleaveSamples(!0),await this.finalizeFragment(!1);else for(const zC of this.trackDatas){await this.finalizeCurrentChunk(zC);const CC=Nc(zC);if(CC>0){let FC=0;for(const CC of zC.samples)FC+=CC.size;zC.avgBitrate=Math.round(8*FC/CC)}else zC.avgBitrate=0;let FC=0,IC=0,wC=0;for(let cC=0;cC<zC.samples.length;cC++){const CC=zC.samples[cC];for(IC+=CC.size;CC.decodeTimestamp-zC.samples[FC].decodeTimestamp>=1;)IC-=zC.samples[FC].size,FC++;wC=Math.max(wC,IC)}if(zC.maxBitrate=8*wC,null!==zC.startTimestampOffset)for(let cC=0;cC<zC.samples.length;cC++){const CC=zC.samples[cC];CC.timestamp-=zC.startTimestampOffset,CC.decodeTimestamp-=zC.startTimestampOffset}}if(eC(this.writer),eC(this.boxWriter),"in-memory"===this.fastStart){let CC;this.mdat=DI(!1);for(let zC=0;zC<2;zC++){const FC=uI(this),zC=this.boxWriter.measureBox(FC);CC=this.boxWriter.measureBox(this.mdat);let IC=this.writer.getPos()+zC+CC;for(const wC of this.finalizedChunks){wC.offset=IC;for(const{data:FC}of wC.samples)eC(FC),IC+=FC.byteLength,CC+=FC.byteLength}if(IC<2**32)break;CC>=2**32&&(this.mdat.largeSize=!0)}this.formatOptions.onMoov&&this.writer.startTrackingWrites();const FC=uI(this);if(this.boxWriter.writeBox(FC),this.formatOptions.onMoov){const{data:CC,start:FC}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(CC,FC)}this.formatOptions.onMdat&&this.writer.startTrackingWrites(),this.mdat.size=CC,this.boxWriter.writeBox(this.mdat);for(const zC of this.finalizedChunks)for(const CC of zC.samples)eC(CC.data),this.writer.write(CC.data),CC.data=null;if(this.formatOptions.onMdat){const{data:CC,start:FC}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(CC,FC)}}else if(this.isFragmented)if(this.isCmaf){const CC=null!==this.segmentHeaderSize?this.writer.getPos()-this.segmentHeaderSize:0;this.writer.seek(0),this.boxWriter.writeBox(EI()),this.boxWriter.writeBox(QI(this,CC))}else{const CC=this.writer.getPos(),zC=(FC=this.trackDatas,bI("mfra",void 0,[...FC.map(Dw),uw()]));this.boxWriter.writeBox(zC);const IC=this.writer.getPos()-CC;this.writer.seek(this.writer.getPos()-4),this.boxWriter.writeU32(IC)}else{eC(this.mdat);const CC=this.boxWriter.offsets.get(this.mdat);eC(void 0!==CC);const FC=this.writer.getPos()-CC;if(this.mdat.size=FC,this.mdat.largeSize=FC>=2**32,this.boxWriter.patchBox(this.mdat),this.formatOptions.onMdat){const{data:CC,start:FC}=this.writer.stopTrackingWrites();this.formatOptions.onMdat(CC,FC)}const zC=uI(this);if("reserve"===this.fastStart){eC(null!==this.ftypSize),this.writer.seek(this.ftypSize),this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(zC);const CC=this.boxWriter.offsets.get(this.mdat)-this.writer.getPos();this.boxWriter.writeBox({type:"free",size:CC})}else this.formatOptions.onMoov&&this.writer.startTrackingWrites(),this.boxWriter.writeBox(zC);if(this.formatOptions.onMoov){const{data:CC,start:FC}=this.writer.stopTrackingWrites();this.formatOptions.onMoov(CC,FC)}}var FC;CC()}}var tc;!function(CC){CC[CC.EBML=440786851]="EBML",CC[CC.EBMLVersion=17030]="EBMLVersion",CC[CC.EBMLReadVersion=17143]="EBMLReadVersion",CC[CC.EBMLMaxIDLength=17138]="EBMLMaxIDLength",CC[CC.EBMLMaxSizeLength=17139]="EBMLMaxSizeLength",CC[CC.DocType=17026]="DocType",CC[CC.DocTypeVersion=17031]="DocTypeVersion",CC[CC.DocTypeReadVersion=17029]="DocTypeReadVersion",CC[CC.Void=236]="Void",CC[CC.Segment=408125543]="Segment",CC[CC.SeekHead=290298740]="SeekHead",CC[CC.Seek=19899]="Seek",CC[CC.SeekID=21419]="SeekID",CC[CC.SeekPosition=21420]="SeekPosition",CC[CC.Duration=17545]="Duration",CC[CC.Info=357149030]="Info",CC[CC.TimestampScale=2807729]="TimestampScale",CC[CC.MuxingApp=19840]="MuxingApp",CC[CC.WritingApp=22337]="WritingApp",CC[CC.Tracks=374648427]="Tracks",CC[CC.TrackEntry=174]="TrackEntry",CC[CC.TrackNumber=215]="TrackNumber",CC[CC.TrackUID=29637]="TrackUID",CC[CC.TrackType=131]="TrackType",CC[CC.FlagEnabled=185]="FlagEnabled",CC[CC.FlagDefault=136]="FlagDefault",CC[CC.FlagForced=21930]="FlagForced",CC[CC.FlagOriginal=21934]="FlagOriginal",CC[CC.FlagHearingImpaired=21931]="FlagHearingImpaired",CC[CC.FlagVisualImpaired=21932]="FlagVisualImpaired",CC[CC.FlagCommentary=21935]="FlagCommentary",CC[CC.FlagLacing=156]="FlagLacing",CC[CC.Name=21358]="Name",CC[CC.Language=2274716]="Language",CC[CC.LanguageBCP47=2274717]="LanguageBCP47",CC[CC.CodecID=134]="CodecID",CC[CC.CodecPrivate=25506]="CodecPrivate",CC[CC.CodecDelay=22186]="CodecDelay",CC[CC.SeekPreRoll=22203]="SeekPreRoll",CC[CC.DefaultDuration=2352003]="DefaultDuration",CC[CC.Video=224]="Video",CC[CC.PixelWidth=176]="PixelWidth",CC[CC.PixelHeight=186]="PixelHeight",CC[CC.DisplayWidth=21680]="DisplayWidth",CC[CC.DisplayHeight=21690]="DisplayHeight",CC[CC.DisplayUnit=21682]="DisplayUnit",CC[CC.AlphaMode=21440]="AlphaMode",CC[CC.Audio=225]="Audio",CC[CC.SamplingFrequency=181]="SamplingFrequency",CC[CC.Channels=159]="Channels",CC[CC.BitDepth=25188]="BitDepth",CC[CC.SimpleBlock=163]="SimpleBlock",CC[CC.BlockGroup=160]="BlockGroup",CC[CC.Block=161]="Block",CC[CC.BlockAdditions=30113]="BlockAdditions",CC[CC.BlockMore=166]="BlockMore",CC[CC.BlockAdditional=165]="BlockAdditional",CC[CC.BlockAddID=238]="BlockAddID",CC[CC.BlockDuration=155]="BlockDuration",CC[CC.ReferenceBlock=251]="ReferenceBlock",CC[CC.Cluster=524531317]="Cluster",CC[CC.Timestamp=231]="Timestamp",CC[CC.Cues=475249515]="Cues",CC[CC.CuePoint=187]="CuePoint",CC[CC.CueTime=179]="CueTime",CC[CC.CueTrackPositions=183]="CueTrackPositions",CC[CC.CueTrack=247]="CueTrack",CC[CC.CueClusterPosition=241]="CueClusterPosition",CC[CC.Colour=21936]="Colour",CC[CC.MatrixCoefficients=21937]="MatrixCoefficients",CC[CC.TransferCharacteristics=21946]="TransferCharacteristics",CC[CC.Primaries=21947]="Primaries",CC[CC.Range=21945]="Range",CC[CC.Projection=30320]="Projection",CC[CC.ProjectionType=30321]="ProjectionType",CC[CC.ProjectionPoseYaw=30323]="ProjectionPoseYaw",CC[CC.ProjectionPosePitch=30324]="ProjectionPosePitch",CC[CC.ProjectionPoseRoll=30325]="ProjectionPoseRoll",CC[CC.Attachments=423732329]="Attachments",CC[CC.AttachedFile=24999]="AttachedFile",CC[CC.FileDescription=18046]="FileDescription",CC[CC.FileName=18030]="FileName",CC[CC.FileMediaType=18016]="FileMediaType",CC[CC.FileData=18012]="FileData",CC[CC.FileUID=18094]="FileUID",CC[CC.Chapters=272869232]="Chapters",CC[CC.Tags=307544935]="Tags",CC[CC.Tag=29555]="Tag",CC[CC.Targets=25536]="Targets",CC[CC.TargetTypeValue=26826]="TargetTypeValue",CC[CC.TargetType=25546]="TargetType",CC[CC.TagTrackUID=25541]="TagTrackUID",CC[CC.TagEditionUID=25545]="TagEditionUID",CC[CC.TagChapterUID=25540]="TagChapterUID",CC[CC.TagAttachmentUID=25542]="TagAttachmentUID",CC[CC.SimpleTag=26568]="SimpleTag",CC[CC.TagName=17827]="TagName",CC[CC.TagLanguage=17530]="TagLanguage",CC[CC.TagString=17543]="TagString",CC[CC.TagBinary=17541]="TagBinary",CC[CC.ContentEncodings=28032]="ContentEncodings",CC[CC.ContentEncoding=25152]="ContentEncoding",CC[CC.ContentEncodingOrder=20529]="ContentEncodingOrder",CC[CC.ContentEncodingScope=20530]="ContentEncodingScope",CC[CC.ContentCompression=20532]="ContentCompression",CC[CC.ContentCompAlgo=16980]="ContentCompAlgo",CC[CC.ContentCompSettings=16981]="ContentCompSettings",CC[CC.ContentEncryption=20533]="ContentEncryption"}(tc||(tc={}));tc.EBML,tc.Segment,tc.SeekHead,tc.Info,tc.Cluster,tc.Tracks,tc.Cues,tc.Attachments,tc.Chapters,tc.Tags;const Jc=new Uint32Array(256);for(let Gg=0;Gg<256;Gg++){let CC=Gg<<24;for(let FC=0;FC<8;FC++)CC=2147483648&CC?CC<<1^79764919:CC<<1;Jc[Gg]=CC>>>0&4294967295}new Uint8Array([9,240]),new Uint8Array([70,1]);const fc=new Uint32Array(256);for(let Gg=0;Gg<256;Gg++){let CC=Gg<<24;for(let FC=0;FC<8;FC++)CC=2147483648&CC?CC<<1^79764919:CC<<1;fc[Gg]=CC>>>0&4294967295}const Uc=CC=>{let FC=4294967295;for(let zC=0;zC<CC.length;zC++){const IC=CC[zC];FC=(FC<<8^fc[FC>>>24^IC])>>>0}return FC},Sc=new Uint8Array(16);{const CC=wF(Sc);Sc[0]=0,CC.setUint16(1,45069,!1),CC.setUint16(3,1,!1),Sc[5]=193,Sc[6]=0,Sc[7]=0,CC.setUint16(8,1,!1),CC.setUint16(10,61440,!1),CC.setUint32(12,Uc(Sc.subarray(0,12)),!1)}const Pc=new Uint8Array(0);class Wc{constructor(CC,FC,zC,IC){let wC=arguments.length>4&&void 0!==arguments[4]?arguments[4]:-1,cC=arguments.length>5?arguments[5]:void 0,gC=arguments.length>6?arguments[6]:void 0;if(this.data=CC,this.type=FC,this.timestamp=zC,this.duration=IC,this.sequenceNumber=wC,CC===Pc&&void 0===cC)throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");if(void 0===cC&&(cC=CC.byteLength),!(CC instanceof Uint8Array))throw new TypeError("data must be a Uint8Array.");if("key"!==FC&&"delta"!==FC)throw new TypeError(\'type must be either "key" or "delta".\');if(!Number.isFinite(zC))throw new TypeError("timestamp must be a number.");if(!Number.isFinite(IC)||IC<0)throw new TypeError("duration must be a non-negative number.");if(!Number.isFinite(wC))throw new TypeError("sequenceNumber must be a number.");if(!Number.isInteger(cC)||cC<0)throw new TypeError("byteLength must be a non-negative integer.");if(void 0!==gC&&("object"!==typeof gC||!gC))throw new TypeError("sideData, when provided, must be an object.");if(void 0!==gC?.alpha&&!(gC.alpha instanceof Uint8Array))throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");if(void 0!==gC?.alphaByteLength&&(!Number.isInteger(gC.alphaByteLength)||gC.alphaByteLength<0))throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");this.byteLength=cC,this.sideData=gC??{},this.sideData.alpha&&void 0===this.sideData.alphaByteLength&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===Pc}get microsecondTimestamp(){return Math.trunc(UF*this.timestamp)}get microsecondDuration(){return Math.trunc(UF*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.type;if(!this.sideData.alpha)throw new TypeError("This packet does not contain alpha side data.");if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");if("undefined"===typeof EncodedVideoChunk)throw new Error("EncodedVideoChunk is not available in this environment.");return new EncodedVideoChunk({data:this.sideData.alpha,type:CC,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");if("undefined"===typeof EncodedAudioChunk)throw new Error("EncodedAudioChunk is not available in this environment.");return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(CC,FC){if(!(CC instanceof EncodedVideoChunk||CC instanceof EncodedAudioChunk))throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");const zC=new Uint8Array(CC.byteLength);return CC.copyTo(zC),new Wc(zC,CC.type,CC.timestamp/1e6,(CC.duration??0)/1e6,void 0,void 0,FC)}clone(CC){if(void 0!==CC&&("object"!==typeof CC||null===CC))throw new TypeError("options, when provided, must be an object.");if(void 0!==CC?.data&&!(CC.data instanceof Uint8Array))throw new TypeError("options.data, when provided, must be a Uint8Array.");if(void 0!==CC?.type&&"key"!==CC.type&&"delta"!==CC.type)throw new TypeError(\'options.type, when provided, must be either "key" or "delta".\');if(void 0!==CC?.timestamp&&!Number.isFinite(CC.timestamp))throw new TypeError("options.timestamp, when provided, must be a number.");if(void 0!==CC?.duration&&!Number.isFinite(CC.duration))throw new TypeError("options.duration, when provided, must be a number.");if(void 0!==CC?.sequenceNumber&&!Number.isFinite(CC.sequenceNumber))throw new TypeError("options.sequenceNumber, when provided, must be a number.");if(void 0!==CC?.sideData&&("object"!==typeof CC.sideData||null===CC.sideData))throw new TypeError("options.sideData, when provided, must be an object.");return new Wc(CC?.data??this.data,CC?.type??this.type,CC?.timestamp??this.timestamp,CC?.duration??this.duration,CC?.sequenceNumber??this.sequenceNumber,this.byteLength,CC?.sideData??this.sideData)}}var Vc;!function(CC){CC[CC.PCM=1]="PCM",CC[CC.IEEE_FLOAT=3]="IEEE_FLOAT",CC[CC.ALAW=6]="ALAW",CC[CC.MULAW=7]="MULAW",CC[CC.EXTENSIBLE=65534]="EXTENSIBLE"}(Vc||(Vc={}));"function"===typeof SuppressedError&&SuppressedError;Symbol.dispose??=Symbol("Symbol.dispose");let ac=-1/0,Hc=-1/0,Rc=null;"undefined"!==typeof FinalizationRegistry&&(Rc=new FinalizationRegistry((CC=>{const FC=performance.now();"video"===CC.type?(FC-ac>=1e3&&(mF._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you\'re done using them."),ac=FC),"undefined"!==typeof VideoFrame&&CC.data instanceof VideoFrame&&CC.data.close()):(FC-Hc>=1e3&&(mF._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you\'re done using them."),Hc=FC),"undefined"!==typeof AudioData&&CC.data instanceof AudioData&&CC.data.close())})));const Oc=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"];new Set(Oc);Symbol.dispose;new Set(["f32","f32-planar","s16","s16-planar","s32","s32-planar","u8","u8-planar"]);Symbol.dispose;new Map,new Map;"function"===typeof SuppressedError&&SuppressedError;class bc{constructor(){this._connectedTrack=null,this._closingPromise=null,this._closed=!1,this._nominalBitrate=null}_ensureValidAdd(){if(!this._connectedTrack)throw new Error("Source is not connected to an output track.");if("canceled"===this._connectedTrack.output.state)throw new Error("Output has been canceled.");if("finalizing"===this._connectedTrack.output.state||"finalized"===this._connectedTrack.output.state)throw new Error("Output has been finalized.");if("pending"===this._connectedTrack.output.state)throw new Error("Output has not started.");if(this._closed)throw new Error("Source is closed.")}async _start(){}async _flushAndClose(CC){}close(){if(this._closingPromise)return;const CC=this._connectedTrack;if(!CC)throw new Error("Cannot call close without connecting the source to an output track.");if("pending"===CC.output.state)throw new Error("Cannot call close before output has been started.");this._closingPromise=(async()=>{await this._flushAndClose(!1),this._closed=!0,"finalizing"!==CC.output.state&&"finalized"!==CC.output.state&&CC.output._muxer.onTrackClose(CC)})()}async _flushOrWaitForOngoingClose(CC){return this._closingPromise??=(async()=>{await this._flushAndClose(CC),this._closed=!0})()}}class xc extends bc{constructor(CC){if(super(),!Dz.includes(CC))throw new TypeError(`Invalid video codec \'${CC}\'. Must be one of: ${Dz.join(", ")}.`);this._codec=CC}}const Zc=(CC,FC)=>{if(CC.metadata.hasOnlyKeyPackets&&"key"!==FC.type)throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")};class Ec extends xc{constructor(CC){super(CC)}add(CC,FC){if(!(CC instanceof Wc))throw new TypeError("packet must be an EncodedPacket.");if(CC.isMetadataOnly)throw new TypeError("Metadata-only packets cannot be added.");if(void 0!==FC&&(!FC||"object"!==typeof FC))throw new TypeError("meta, when provided, must be an object.");return this._ensureValidAdd(),Zc(this._connectedTrack,CC),this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack,CC,FC)}}class Qc extends bc{constructor(CC){if(super(),!dz.includes(CC))throw new TypeError(`Invalid audio codec \'${CC}\'. Must be one of: ${dz.join(", ")}.`);this._codec=CC}}class Dc extends bc{constructor(CC){if(super(),!hz.includes(CC))throw new TypeError(`Invalid subtitle codec \'${CC}\'. Must be one of: ${hz.join(", ")}.`);this._codec=CC}}class uc{get supportsVideoRotationMetadata(){return this.supportsVideoTransformationMetadata}getSupportedVideoCodecs(){return this.getSupportedCodecs().filter((CC=>Dz.includes(CC)))}getSupportedAudioCodecs(){return this.getSupportedCodecs().filter((CC=>dz.includes(CC)))}getSupportedSubtitleCodecs(){return this.getSupportedCodecs().filter((CC=>hz.includes(CC)))}_codecUnsupportedHint(CC){return""}_isFragmentedIsobmff(){return!1}}class qc extends uc{constructor(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!CC||"object"!==typeof CC)throw new TypeError("options must be an object.");if(void 0!==CC.fastStart&&![!1,"in-memory","reserve","fragmented"].includes(CC.fastStart))throw new TypeError("options.fastStart, when provided, must be false, \'in-memory\', \'reserve\', or \'fragmented\'.");if(void 0!==CC.minimumFragmentDuration&&(!aF(CC.minimumFragmentDuration)||CC.minimumFragmentDuration<0))throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");if(void 0!==CC.onFtyp&&"function"!==typeof CC.onFtyp)throw new TypeError("options.onFtyp, when provided, must be a function.");if(void 0!==CC.onMoov&&"function"!==typeof CC.onMoov)throw new TypeError("options.onMoov, when provided, must be a function.");if(void 0!==CC.onMdat&&"function"!==typeof CC.onMdat)throw new TypeError("options.onMdat, when provided, must be a function.");if(void 0!==CC.onMoof&&"function"!==typeof CC.onMoof)throw new TypeError("options.onMoof, when provided, must be a function.");if(void 0!==CC.metadataFormat&&!["mdir","mdta","udta","auto"].includes(CC.metadataFormat))throw new TypeError("options.metadataFormat, when provided, must be either \'auto\', \'mdir\', \'mdta\', or \'udta\'.");super(),this._options=CC}getSupportedTrackCounts(){const CC=2**32-1;return{video:{min:0,max:CC},audio:{min:0,max:CC},subtitle:{min:0,max:CC},total:{min:0,max:CC}}}get supportsVideoTransformationMetadata(){return!0}get supportsTimestampedMediaData(){return!0}get negativeTimestampSupport(){return"full"}_createMuxer(CC){return new ic(CC,this)}_isFragmentedIsobmff(){return"fragmented"===this._options.fastStart}}class dc extends qc{constructor(CC){super(CC)}get _name(){return"MP4"}get fileExtension(){return".mp4"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Dz,...qz,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...hz]}_codecUnsupportedHint(CC){return(new Tc).getSupportedCodecs().includes(CC)?" Switching to MOV will grant support for this codec.":""}}class hc extends qc{constructor(CC){super(CC)}get _name(){return"CMAF"}get fileExtension(){return".m4s"}get mimeType(){return"video/mp4"}getSupportedCodecs(){return[...Dz,...qz,"pcm-s16","pcm-s16be","pcm-s24","pcm-s24be","pcm-s32","pcm-s32be","pcm-f32","pcm-f32be","pcm-f64","pcm-f64be",...hz]}}class Tc extends qc{constructor(CC){super(CC)}get _name(){return"MOV"}get fileExtension(){return".mov"}get mimeType(){return"video/quicktime"}getSupportedCodecs(){return[...Dz,...dz]}_codecUnsupportedHint(CC){return(new dc).getSupportedCodecs().includes(CC)?" Switching to MP4 will grant support for this codec.":""}}const Bc=["video","audio","subtitle"];class Xc{constructor(CC,FC,zC,IC,wC){this.id=CC,this.output=FC,this.type=zC,this.source=IC,this.metadata=wC}isVideoTrack(){return"video"===this.type}isAudioTrack(){return"audio"===this.type}isSubtitleTrack(){return"subtitle"===this.type}canBePairedWith(CC){if(!(CC instanceof Xc))throw new TypeError("other must be an OutputTrack.");if(this===CC)return!1;const FC=RF(this.metadata.group),zC=RF(CC.metadata.group);for(const IC of FC){if(this.type!==CC.type&&zC.some((CC=>IC===CC)))return!0;if(zC.some((CC=>IC._pairedGroups.has(CC))))return!0}return!1}}class mc extends Xc{constructor(CC,FC,zC,IC){super(CC,FC,"video",zC,IC)}}class Lc extends Xc{constructor(CC,FC,zC,IC){super(CC,FC,"audio",zC,IC)}}class lc extends Xc{constructor(CC,FC,zC,IC){super(CC,FC,"subtitle",zC,IC)}}class ec{constructor(){this._pairedGroups=new Set}pairWith(CC){if(!(CC instanceof ec))throw new TypeError("other must be an OutputTrackGroup.");if(this===CC)throw new TypeError("Cannot pair a group with itself.");this._pairedGroups.add(CC),CC._pairedGroups.add(this)}}const sc=CC=>{if(!CC||"object"!==typeof CC)throw new TypeError("metadata must be an object.");if(void 0!==CC.languageCode&&(FC=CC.languageCode,!fF.test(FC)))throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");var FC;if(void 0!==CC.name&&"string"!==typeof CC.name)throw new TypeError("metadata.name, when provided, must be a string.");if(void 0!==CC.disposition&&QF(CC.disposition),void 0!==CC.maximumPacketCount&&(!Number.isInteger(CC.maximumPacketCount)||CC.maximumPacketCount<0))throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");if(void 0!==CC.bitrate&&(!Number.isFinite(CC.bitrate)||CC.bitrate<0))throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");if(void 0!==CC.averageBitrate&&(!Number.isFinite(CC.averageBitrate)||CC.averageBitrate<0))throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");if(void 0!==CC.group&&!(CC.group instanceof ec)&&(!Array.isArray(CC.group)||CC.group.some((CC=>!(CC instanceof ec)))))throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")};class jc extends OF{get target(){const CC="Output.target cannot be used when using PathedTarget with an async callback. Use the \'target\' event instead.";if(this._rootTargetPromise)throw new TypeError(CC);const FC=this._getRootTarget();if(WF(FC))throw new TypeError(CC);return FC}constructor(CC){if(super(),this.state="pending",this.defaultTrackGroup=new ec,this.tracks=[],this._onFinalize=null,this._unfinalizedTargets=new Set,this._rootWriterPromise=null,this._startPromise=null,this._cancelPromise=null,this._finalizePromise=null,this._mutex=new nF,this._metadataTags={},this._rootTarget=null,this._rootTargetPromise=null,this._firstMediaStreamTimestamp=null,!CC||"object"!==typeof CC)throw new TypeError("options must be an object.");if(!(CC.format instanceof uc))throw new TypeError("options.format must be an OutputFormat.");if(!(CC.target instanceof zc||CC.target instanceof kc))throw new TypeError("options.target must be a Target or a PathedTarget.");if(CC.target instanceof zc&&this._rememberTarget(CC.target),void 0!==CC.initTarget&&!(CC.initTarget instanceof zc)&&"function"!==typeof CC.initTarget)throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");if(void 0!==CC.onFinalize&&"function"!==typeof CC.onFinalize)throw new TypeError("options.onFinalize, when provided, must be a function.");this.format=CC.format,this._target=CC.target,this._onFinalize=CC.onFinalize??null,this._initTarget=CC.initTarget??null,this._initTarget instanceof zc&&this._rememberTarget(this._initTarget),this._muxer=CC.format._createMuxer(this)}_getTargetValidated(CC){eC(this._target instanceof kc);const FC=this._target.getTarget(CC),zC=CC=>{if(!(CC instanceof zc))throw new TypeError("getTarget must return a Target.");return CC};return WF(FC)?FC.then(zC):zC(FC)}async _getTarget(CC){eC(this._target instanceof kc);const FC=await this._getTargetValidated(CC);return this._emit("target",{target:FC,request:CC,isRoot:CC.isRoot}),"canceled"===this.state?await FC._close():this._rememberTarget(FC),FC}_rememberTarget(CC){this._unfinalizedTargets.add(CC),CC.on("finalized",(()=>this._unfinalizedTargets.delete(CC)),{once:!0})}async _getInitTarget(){if(eC(null!==this._initTarget),this._initTarget instanceof zc)return this._initTarget;const CC=await this._initTarget();return"canceled"===this.state?await CC._close():this._rememberTarget(CC),CC}_hasInitTarget(){return null!==this._initTarget}_getRootTarget(){if(this._rootTarget)return this._rootTarget;if(this._rootTargetPromise)return this._rootTargetPromise;if(this._target instanceof zc)return this._emit("target",{target:this._target,request:null,isRoot:!0}),this._rootTarget=this._target,this._target;const CC={path:this._target.rootPath,isRoot:!0,mimeType:this.format.mimeType},FC=this._getTargetValidated(CC),zC=FC=>("canceled"===this.state?FC._close():this._rememberTarget(FC),this._emit("target",{target:FC,request:CC,isRoot:!0}),this._rootTarget=FC,FC);return WF(FC)?this._rootTargetPromise=FC.then(zC):zC(FC)}_getRootWriter(CC){return this._rootWriterPromise??=(async()=>{const FC=await this._getRootTarget(),zC=new Fc(FC,"boolean"===typeof CC?CC:CC(FC));return zC.start(),zC})()}addVideoTrack(CC){let FC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(CC instanceof xc))throw new TypeError("source must be a VideoSource.");if(sc(FC),void 0!==FC.rotation&&![0,90,180,270].includes(FC.rotation))throw new TypeError(`Invalid video rotation: ${FC.rotation}. Has to be 0, 90, 180 or 270.`);if(void 0!==FC.flip&&"boolean"!==typeof FC.flip)throw new TypeError("metadata.flip, when provided, must be a boolean.");if(void 0!==FC.transformationMatrix&&(!Array.isArray(FC.transformationMatrix)||9!==FC.transformationMatrix.length||!FC.transformationMatrix.every((CC=>Number.isFinite(CC)))))throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");if(void 0!==FC.frameRate&&(!Number.isFinite(FC.frameRate)||FC.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${FC.frameRate}. Must be a positive number.`);if(void 0!==FC.hasOnlyKeyPackets&&"boolean"!==typeof FC.hasOnlyKeyPackets)throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");if(void 0!==FC.canBeTransparent&&"boolean"!==typeof FC.canBeTransparent)throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");if(void 0!==FC.decoderConfig&&Az({decoderConfig:FC.decoderConfig},CC._codec),void 0!==FC.primingPacket){if(!(FC.primingPacket instanceof Wc))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===FC.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const zC={...FC};return zC.group??=this.defaultTrackGroup,this._addTrack(new mc(this.tracks.length+1,this,CC,zC))}addAudioTrack(CC){let FC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(CC instanceof Qc))throw new TypeError("source must be an AudioSource.");if(sc(FC),void 0!==FC.decoderConfig&&CI({decoderConfig:FC.decoderConfig},CC._codec),void 0!==FC.primingPacket){if(!(FC.primingPacket instanceof Wc))throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");if(void 0===FC.decoderConfig)throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")}const zC={...FC};return zC.group??=this.defaultTrackGroup,this._addTrack(new Lc(this.tracks.length+1,this,CC,zC))}addSubtitleTrack(CC){let FC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!(CC instanceof Dc))throw new TypeError("source must be a SubtitleSource.");sc(FC);const zC={...FC};return zC.group??=this.defaultTrackGroup,this._addTrack(new lc(this.tracks.length+1,this,CC,zC))}setMetadataTags(CC){if(EF(CC),"pending"!==this.state)throw new Error("Cannot set metadata tags after output has been started or canceled.");this._metadataTags=CC}_addTrack(CC){if("pending"!==this.state)throw new Error("Cannot add track after output has been started or canceled.");if(CC.source._connectedTrack)throw new Error("Source is already used for a track.");const FC=this.format.getSupportedTrackCounts(),zC=this.tracks.reduce(((FC,zC)=>FC+(zC.type===CC.type?1:0)),0),IC=FC[CC.type].max;if(zC===IC)throw new Error(0===IC?`${this.format._name} does not support ${CC.type} tracks.`:`${this.format._name} does not support more than ${IC} ${CC.type} track`+(1===IC?"":"s")+".");const wC=FC.total.max;if(this.tracks.length===wC)throw new Error(`${this.format._name} does not support more than ${wC} tracks`+(1===wC?"":"s")+" in total.");if(CC.isVideoTrack()){const FC=this.format.getSupportedVideoCodecs();if(0===FC.length)throw new Error(`${this.format._name} does not support video tracks.`+this.format._codecUnsupportedHint(CC.source._codec));if(!FC.includes(CC.source._codec))throw new Error(`Codec \'${CC.source._codec}\' cannot be contained within ${this.format._name}. Supported video codecs are: ${FC.map((CC=>`\'${CC}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(CC.source._codec))}else if(CC.isAudioTrack()){const FC=this.format.getSupportedAudioCodecs();if(0===FC.length)throw new Error(`${this.format._name} does not support audio tracks.`+this.format._codecUnsupportedHint(CC.source._codec));if(!FC.includes(CC.source._codec))throw new Error(`Codec \'${CC.source._codec}\' cannot be contained within ${this.format._name}. Supported audio codecs are: ${FC.map((CC=>`\'${CC}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(CC.source._codec))}else if(CC.isSubtitleTrack()){const FC=this.format.getSupportedSubtitleCodecs();if(0===FC.length)throw new Error(`${this.format._name} does not support subtitle tracks.`+this.format._codecUnsupportedHint(CC.source._codec));if(!FC.includes(CC.source._codec))throw new Error(`Codec \'${CC.source._codec}\' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${FC.map((CC=>`\'${CC}\'`)).join(", ")}.`+this.format._codecUnsupportedHint(CC.source._codec))}return this.tracks.push(CC),CC.source._connectedTrack=CC,CC}hasEnoughTracks(){const CC=this.format.getSupportedTrackCounts();for(const zC of Bc){if(this.tracks.reduce(((CC,FC)=>CC+(FC.type===zC?1:0)),0)<CC[zC].min)return!1}const FC=CC.total.min;return!(this.tracks.length<FC)}async start(){const CC=this.format.getSupportedTrackCounts();for(const zC of Bc){const FC=this.tracks.reduce(((CC,FC)=>CC+(FC.type===zC?1:0)),0),IC=CC[zC].min;if(FC<IC)throw new Error(IC===CC[zC].max?`${this.format._name} requires exactly ${IC} ${zC} track${1===IC?"":"s"}.`:`${this.format._name} requires at least ${IC} ${zC} track${1===IC?"":"s"}.`)}const FC=CC.total.min;if(this.tracks.length<FC)throw new Error(FC===CC.total.max?`${this.format._name} requires exactly ${FC} track`+(1===FC?"":"s")+".":`${this.format._name} requires at least ${FC} track`+(1===FC?"":"s")+".");if("canceled"===this.state)throw new Error("Output has been canceled.");return this._startPromise?(mF._warn("Output has already been started."),this._startPromise):this._startPromise=(async()=>{this.state="started";const CC=this._mutex.acquire();try{await this._muxer.start();const CC=this.tracks.map((CC=>CC.source._start()));await Promise.all(CC)}finally{(await CC)()}})()}getMimeType(){return this._muxer.getMimeType()}async cancel(){return"canceled"===this.state?this._cancelPromise??void 0:"finalizing"!==this.state&&"finalized"!==this.state?this._cancelPromise=(async()=>{this.state="canceled";const CC=await this._mutex.acquire();try{const CC=this.tracks.map((CC=>CC.source._flushOrWaitForOngoingClose(!0)));await Promise.all(CC),await Promise.all([...this._unfinalizedTargets].map((CC=>CC._close()))),this._unfinalizedTargets.clear()}finally{CC()}})():void("finalized"===this.state&&mF._warn("Output has already been finalized."))}async finalize(){if("pending"===this.state)throw new Error("Cannot finalize before starting.");if("canceled"===this.state)throw new Error("Cannot finalize after canceling.");return this._finalizePromise?(mF._warn("Output has already been finalized."),this._finalizePromise):this._finalizePromise=(async()=>{this.state="finalizing";const CC=await this._mutex.acquire();try{const CC=this.tracks.map((CC=>CC.source._flushOrWaitForOngoingClose(!1)));if(await Promise.all(CC),await this._muxer.finalize(),this._rootWriterPromise){const CC=await this._rootWriterPromise;CC.finalized||(await CC.flush(),await CC.finalize())}this._onFinalize&&await this._onFinalize(),this.state="finalized"}catch(FC){throw this.state="canceled",FC}finally{await Promise.all([...this._unfinalizedTargets].map((CC=>CC._close().catch((()=>{}))))),this._unfinalizedTargets.clear(),CC()}})()}}class Kc{constructor(CC,FC,zC,IC,wC){this.frameDurationS=zC,this.onFragment=wC,this.firstTimestampUs=void 0,this.lastTimestampUs=void 0,this.output=void 0,this.source=void 0,this.pending=void 0,this.chunkCount=0,this.boxes=[],this.addingTimestampUs=null,this.firstTimestampUs=FC,this.lastTimestampUs=FC;const cC=CC=>{this.boxes.push(CC)};this.output=new jc({format:new dc({fastStart:"fragmented",minimumFragmentDuration:IC,onFtyp:cC,onMoov:cC,onMoof:cC,onMdat:CC=>{cC(CC),this.fragmentDone()}}),target:new gc}),this.source=new Ec(CC),this.output.addVideoTrack(this.source),this.pending=this.output.start()}get durationUs(){return this.lastTimestampUs-this.firstTimestampUs}add(CC,FC){const zC=new Uint8Array(CC.byteLength);CC.copyTo(zC),this.addData(zC,CC.type,CC.timestamp,FC)}addData(CC,FC,zC,IC){const wC=new Wc(CC,FC,(zC-this.firstTimestampUs)/1e6,this.frameDurationS),cC=0===this.chunkCount++;this.lastTimestampUs=Math.max(this.lastTimestampUs,zC),this.pending=this.pending.then((()=>(this.addingTimestampUs=zC,this.source.add(wC,cC?{decoderConfig:IC}:void 0))))}async finish(){await this.pending,this.addingTimestampUs=null,await this.output.finalize()}fragmentDone(){var CC;const FC=Yc(this.boxes);this.boxes=[],this.onFragment({bytes:FC,endUs:null!==(CC=this.addingTimestampUs)&&void 0!==CC?CC:this.lastTimestampUs+1e6*this.frameDurationS})}}function Yc(CC){const FC=new Uint8Array(CC.reduce(((CC,FC)=>CC+FC.byteLength),0));let zC=0;for(const IC of CC)FC.set(IC,zC),zC+=IC.byteLength;return FC}class rc{constructor(CC,FC,zC,IC){this.plan=CC,this.emit=zC,this.onSlotsLow=IC,this.pending=[],this.pendingBytes=0,this.completeUntilUs=null,this.partStartUs=void 0,this.nextIndex=0,this.partStartUs=FC}get partCount(){return this.nextIndex}addFragment(CC){let{bytes:FC,endUs:zC}=CC;this.pendingBytes>0&&this.pendingBytes+FC.byteLength>this.plan.maxBytes&&this.emitPending();let IC=0;for(;FC.byteLength-IC>this.plan.maxBytes-this.pendingBytes;){const CC=this.plan.maxBytes-this.pendingBytes;this.hold(FC.subarray(IC,IC+CC)),IC+=CC,this.emitPending()}this.hold(FC.subarray(IC)),this.completeUntilUs=zC,zC-this.partStartUs>=1e3*this.plan.partDurationMs*.9&&this.emitPending()}finish(){this.pendingBytes>0&&this.emitPending()}hold(CC){this.pending.push(CC),this.pendingBytes+=CC.byteLength}emitPending(){var CC;const FC=Yc(this.pending);this.pending=[],this.pendingBytes=0,this.partStartUs=null!==(CC=this.completeUntilUs)&&void 0!==CC?CC:this.partStartUs,this.emit({index:this.nextIndex++,bytes:FC,completeUntilUs:this.completeUntilUs}),this.nextIndex===this.plan.count-1&&this.onSlotsLow()}}function Ac(CC,FC,zC,IC){const wC=CC/1e3+zC;return{startMs:wC,endMs:wC+FC/1e3+1e3/IC}}class oc{constructor(CC,FC,zC,IC){let wC=arguments.length>4&&void 0!==arguments[4]?arguments[4]:null,gC=arguments.length>5&&void 0!==arguments[5]?arguments[5]:()=>{};this.segmentDurationMs=CC,this.partPlan=FC,this.post=zC,this.onSegmentEncoded=IC,this.journal=wC,this.onMuxFailed=gC,this.segment=null,this.decoderConfig=null,this.pendingCutUs=null,this.cutRequested=!1,this.keyFrameMissed=!1,this.clock=new cC,this.finishing=Promise.resolve(),this.nextJournalId=0}noteFrameArrival(CC){this.clock.noteArrival(CC)}recordingMs(CC){return this.clock.recordingMs(CC)}requestCut(){this.cutRequested=!0}needsKeyFrame(CC){const FC=null===this.segment?0:(CC-this.segment.mp4.firstTimestampUs)/1e3;(this.cutRequested||null===this.pendingCutUs&&(null===this.segment||FC>=this.segmentDurationMs))&&(this.pendingCutUs=CC);const zC=this.keyFrameMissed||this.pendingCutUs===CC;return this.cutRequested=!1,this.keyFrameMissed=!1,zC}onChunk(CC,FC,zC){if(null!==FC&&void 0!==FC&&FC.decoderConfig&&(this.decoderConfig=FC.decoderConfig),null!==this.pendingCutUs&&CC.timestamp>=this.pendingCutUs){if("key"!==CC.type)return this.keyFrameMissed=!0,0;this.closeSegment(!0),this.segment=this.openSegment(CC.timestamp,zC),this.pendingCutUs=null}if(null===this.segment)return console.warn("Session replay chunk arrived with no open segment; dropping it."),0;const IC=this.segment;if(null===IC.journalHeader)return IC.mp4.add(CC,this.decoderConfig),CC.byteLength;const wC=new Uint8Array(CC.byteLength);return CC.copyTo(wC),IC.mp4.addData(wC,CC.type,CC.timestamp,this.decoderConfig),IC.chunkTimestampsUs.push(CC.timestamp),IC.unjournaled.push({recordingId:IC.journalHeader.recordingId,segmentId:IC.journalId,index:IC.chunkCount++,timestampUs:CC.timestamp,key:"key"===CC.type,data:wC}),performance.now()-IC.lastJournalMs>=250&&this.journalChunks(IC),CC.byteLength}openSegment(CC,FC){const zC=this.nextJournalId++,IC=null!==this.journal&&null!==this.decoderConfig?{recordingId:this.journal.recordingId,segmentId:zC,containerCodec:FC.containerCodec,codec:FC.codec,width:FC.width,height:FC.height,fps:FC.fps,decoderConfig:this.decoderConfig,firstTimestampUs:CC,epochOffsetMs:this.clock.epochOffsetMs}:null,wC=[],cC=new rc(this.partPlan,CC,(cC=>{this.postPart(zC,FC,CC,cC,null===IC?null:wC)}),(()=>{var CC;(null===(CC=this.segment)||void 0===CC?void 0:CC.journalId)===zC&&this.requestCut()})),gC=this.partPlan.keyframeIntervalMs/1e3*.9,yC=new Kc(FC.containerCodec,CC,1/FC.fps,gC,(CC=>{cC.addFragment(CC)}));return this.post({type:"videoSegmentOpened",journalId:zC}),{mp4:yC,parts:cC,format:FC,journalId:zC,journalHeader:IC,unjournaled:[],chunkTimestampsUs:wC,chunkCount:0,lastJournalMs:performance.now()}}postPart(CC,FC,zC,IC,wC){const{width:cC,height:gC,codec:yC,fps:kC}=FC,{startMs:GC}=Ac(zC,0,this.clock.epochOffsetMs,kC),{completeUntilUs:vC}=IC,pC=null===vC?GC:this.recordingMs(vC),nC=IC.bytes.buffer,MC=null===wC||null===vC?null:Cg(wC,vC);this.post({type:"videoPart",journalId:CC,index:IC.index,bytes:nC,meta:{startMs:GC,endMs:pC,width:cC,height:gC,codec:yC},completeUntilUs:vC,completeUntilIndex:MC},[nC])}journalChunks(CC){const FC=CC.journalHeader;null!==this.journal&&null!==FC&&0!==CC.unjournaled.length&&(FC.epochOffsetMs=this.clock.epochOffsetMs,this.journal.journal.appendVideo({...FC},CC.unjournaled),CC.unjournaled=[],CC.lastJournalMs=performance.now())}closeSegment(CC){const FC=this.segment;this.segment=null,this.pendingCutUs=null,null!==FC&&(CC&&this.onSegmentEncoded(),this.journalChunks(FC),this.finishing=this.finishing.then((async()=>{let CC=null;try{await FC.mp4.finish()}catch(zC){CC=zC}FC.parts.finish(),this.post({type:"videoSegmentClosed",journalId:FC.journalId,parts:FC.parts.partCount}),null!==CC&&(console.error("Failed to finish a session replay video segment.",CC),this.onMuxFailed(CC instanceof Error?CC.message:String(CC)))})).catch((CC=>{console.error("Failed to close a session replay video segment.",CC)})))}whenFinished(){return this.finishing}}function Cg(CC,FC){let zC=0,IC=CC.length;for(;zC<IC;){const wC=zC+IC>>1;CC[wC]<FC?zC=wC+1:IC=wC}return zC}function Fg(CC,FC){return null!==CC&&FC>=CC}class zg{constructor(CC,FC,zC,IC,wC){let cC=arguments.length>5&&void 0!==arguments[5]?arguments[5]:null;this.config=CC,this.cssSize=zC,this.post=IC,this.encoderPreference=wC,this.quality=void 0,this.limiter=void 0,this.segmenter=void 0,this.scaler=new LC,this.still=void 0,this.scalerFailed=!1,this.backingSize=null,this.active=null,this.operations=Promise.resolve(),this.suspended=!1,this.hidden=!1,this.unavailable=!1,this.firstViableCandidate=0,this.encoderFailures=0,this.refusedFrames=0,this.rebuildDueMs=null,this.fpsRebuildDueMs=null,this.backpressureDropsSinceHealth=0,this.captureFps=void 0,this.lastKeyframeUs=-1/0,this.capturePaused=!1,this.stats=void 0,this.statsWindowStartMs=performance.now(),this.quality=new xC(bC(CC)),this.limiter=new qC(CC.maxFps),this.captureFps=CC.maxFps,this.segmenter=new oc(CC.segmentDurationMs,FC,IC,(()=>{this.encoderFailures=0}),cC,(CC=>{this.stopVideo(`Muxer failed: ${CC}`)})),this.still=new NC(IC),this.stats=this.emptyStats()}handleFrame(CC,FC,zC){const IC=performance.now();try{this.stats.deliveredFrames++;const wC=CC.timestamp/1e3;if(this.segmenter.noteFrameArrival(wC),this.unavailable||this.hidden||this.suspended)return;if(!this.limiter.shouldKeep(wC))return void this.stats.droppedForFpsCap++;if(this.still.offer(CC,this.segmenter.recordingMs(CC.timestamp)),null===zC)return void(this.capturePaused||(this.capturePaused=!0,this.flushSegment()));if(this.capturePaused=!1,this.noteBackingSize(FC),this.noteCaptureFps(zC,IC),null===this.active)return void this.exclusive((()=>this.configureEncoder()));if(Fg(this.rebuildDueMs,IC)||Fg(this.fpsRebuildDueMs,IC)){if(this.rebuildChangesEncoder(this.active))return void this.rebuild();this.rebuildDueMs=Fg(this.rebuildDueMs,IC)?null:this.rebuildDueMs,this.fpsRebuildDueMs=Fg(this.fpsRebuildDueMs,IC)?null:this.fpsRebuildDueMs}if(this.active.encoder.encodeQueueSize>=3)return this.stats.droppedForBackpressure++,void this.backpressureDropsSinceHealth++;this.encode(this.active,CC)}finally{CC.close();const FC=performance.now()-IC;this.stats.workerBusyMs+=FC,this.stats.maxWorkerTaskMs=Math.max(this.stats.maxWorkerTaskMs,FC),this.maybePostStats(IC)}}resize(CC){0!==CC.width&&0!==CC.height&&(this.cssSize=CC,this.scheduleRebuildIfSizeChanged())}updateHealth(CC,FC){if(this.hidden)return void(this.backpressureDropsSinceHealth=0);const zC=this.quality.getLevelIndex(),IC=this.levelLimits().maxMacroblocks,wC=this.quality.update({nowMs:performance.now(),encoderBackpressureDrops:this.backpressureDropsSinceHealth,gameFps:CC,pingMs:FC});if(this.backpressureDropsSinceHealth=0,wC){const{maxFps:CC,maxMacroblocks:FC}=this.levelLimits();this.post({type:"qualityChanged",level:this.quality.getLevelIndex(),maxFps:CC,reason:this.quality.getLastChangeReason()}),this.limiter.setMaxFps(CC),this.quality.getLevelIndex()<zC?this.rebuildDueMs=performance.now()+2e3:(null===this.active||FC!==IC||CC<this.active.fps)&&(this.rebuildDueMs=performance.now())}}setHidden(CC){return this.hidden=CC,CC?this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder()})):(this.limiter.reset(),this.quality.restartWarmUp(),Promise.resolve())}cutAtNextFrame(){this.segmenter.requestCut()}gameJoined(){this.cutAtNextFrame(),this.quality.restartWarmUp()}flushSegment(){return this.exclusive((()=>this.drainAndCloseSegment()))}exclusive(CC){this.suspended=!0;const FC=this.operations.then(CC).catch((CC=>{console.error("Session replay encoder operation failed.",CC)})).finally((()=>{this.operations===FC&&(this.suspended=!1)}));return this.operations=FC,FC}rebuild(){return this.exclusive((async()=>{await this.drainAndCloseSegment(),this.closeEncoder(),await this.configureEncoder()}))}closeEncoder(){var CC;null===(CC=this.active)||void 0===CC||CC.encoder.close(),this.active=null}async drainAndCloseSegment(){const CC=this.active;null===CC||await lC(CC.encoder.flush(),5e3)?this.segmenter.closeSegment(!0):this.failEncoder(CC,"flush timed out")}encode(CC,FC){const zC=this.segmenter.needsKeyFrame(FC.timestamp)||FC.timestamp-this.lastKeyframeUs>=1e3*this.config.keyframeIntervalMs;zC&&(this.lastKeyframeUs=FC.timestamp);const IC=this.scaleToEncoder(CC,FC);try{CC.encoder.encode(IC,{keyFrame:zC})}catch(wC){return void(wC instanceof DOMException&&("InvalidStateError"===wC.name||"EncodingError"===wC.name)?this.failEncoder(CC,wC.message):++this.refusedFrames>=30?this.failEncoder(CC,`refused 30 frames in a row: ${String(wC)}`):1===this.refusedFrames&&console.warn("Session replay dropped a frame its encoder refused.",wC))}finally{IC!==FC&&IC.close()}this.refusedFrames=0,this.stats.encodedFrames++}scaleToEncoder(CC,FC){let zC=FC;if(!this.scalerFailed)try{zC=this.scaler.scale(FC,CC.size)}catch(IC){this.scalerFailed=!0,console.warn("Session replay frame scaling failed; encoding frames at the canvas size.",IC)}return zC.displayWidth===CC.size.width&&zC.displayHeight===CC.size.height||(CC.sentMismatchedFrame=!0),zC}onEncoderOutput(CC,FC,zC){const IC=performance.now();this.stats.encodedBytes+=this.segmenter.onChunk(CC,FC,{containerCodec:zC.candidate.containerCodec,codec:zC.candidate.config.codec,width:zC.size.width,height:zC.size.height,fps:zC.fps}),this.stats.workerBusyMs+=performance.now()-IC}noteBackingSize(CC){null!==this.backingSize&&ZC(this.backingSize,CC)||(this.backingSize=CC,this.scheduleRebuildIfSizeChanged())}noteCaptureFps(CC,FC){this.captureFps=CC,null!==this.active&&Math.abs(this.encodeFps()-this.active.fps)>Math.max(1,.3*this.active.fps)?this.fpsRebuildDueMs??=FC+2e3:this.fpsRebuildDueMs=null}rebuildChangesEncoder(CC){return!ZC(CC.size,this.targetSize())||CC.maxMacroblocks!==this.levelLimits().maxMacroblocks||CC.fps!==this.encodeFps()}targetSize(){var CC;return DC(this.cssSize,null!==(CC=this.backingSize)&&void 0!==CC?CC:this.cssSize,this.levelLimits().maxMacroblocks)}scheduleRebuildIfSizeChanged(){null===this.active||ZC(this.active.size,this.targetSize())||(this.rebuildDueMs=performance.now()+500)}async configureEncoder(){if(this.unavailable)return;const CC=performance.now(),FC=this.encodeFps(),zC=this.targetSize(),{maxMacroblocks:IC}=this.levelLimits(),wC=IC/this.config.maxMacroblocks,cC=XC({...zC,bitrate:Math.round(uC(this.config,zC,wC)*FC/this.config.maxFps),maxFps:FC,...this.encoderPreference});let gC=null,yC=0;for(let pC=this.firstViableCandidate;pC<cC.length&&null===gC;pC++){const CC=await VideoEncoder.isConfigSupported(cC[pC].config).catch((CC=>(console.warn("VideoEncoder.isConfigSupported threw.",cC[pC].config,CC),null)));null!==CC&&void 0!==CC&&CC.supported&&(gC=cC[pC],yC=pC,this.firstViableCandidate=pC)}if(null===gC)return void this.markUnavailable(`No supported encoder config at ${zC.width}x${zC.height}`);const kC=new VideoEncoder({output:(CC,FC)=>{this.onEncoderOutput(CC,FC,GC)},error:CC=>{this.failEncoder(GC,CC.message)}}),GC={encoder:kC,candidates:cC,candidateIndex:yC,candidate:gC,size:zC,fps:FC,maxMacroblocks:IC,sentMismatchedFrame:!1};this.active=GC,this.refusedFrames=0,this.limiter.setMaxFps(this.levelLimits().maxFps),this.rebuildDueMs=Fg(this.rebuildDueMs,CC)?null:this.rebuildDueMs,this.fpsRebuildDueMs=null,this.lastKeyframeUs=-1/0;try{kC.configure(gC.config)}catch(vC){return void this.failEncoder(GC,vC instanceof Error?vC.message:String(vC))}this.scheduleRebuildIfSizeChanged()}levelLimits(){return OC(this.config,this.quality.getLevel())}encodeFps(){return Math.max(1,Math.min(this.levelLimits().maxFps,Math.round(this.captureFps)))}failEncoder(CC,FC){console.error("Session replay encoder failed.",CC.candidate.config,FC),this.active===CC&&(this.active=null,"closed"!==CC.encoder.state&&CC.encoder.close(),this.segmenter.closeSegment(!1),this.encoderFailures++,this.firstViableCandidate=mC(CC.candidates,CC.candidateIndex,CC.sentMismatchedFrame,3===this.encoderFailures),this.encoderFailures>=4&&this.markUnavailable(`Encoder failed ${this.encoderFailures} times: ${FC}`))}stopVideo(CC){if(this.unavailable)return;const FC=this.active;this.active=null,null!==FC&&"closed"!==FC.encoder.state&&FC.encoder.close(),this.segmenter.closeSegment(!1),this.markUnavailable(CC)}markUnavailable(CC){console.warn(`Session replay video stopped: ${CC}`),this.unavailable=!0,this.segmenter.whenFinished().then((()=>{this.post({type:"videoUnavailable",reason:CC})}))}maybePostStats(CC){var FC,zC,IC,wC;const cC=CC-this.statsWindowStartMs;if(cC<5e3)return;const gC=this.active;this.post({type:"stats",stats:{...this.stats,windowMs:cC,qualityLevel:this.quality.getLevelIndex(),codec:null!==(FC=null===gC||void 0===gC?void 0:gC.candidate.config.codec)&&void 0!==FC?FC:null,hardwareAcceleration:null!==(zC=null===gC||void 0===gC?void 0:gC.candidate.config.hardwareAcceleration)&&void 0!==zC?zC:null,encodeWidth:null!==(IC=null===gC||void 0===gC?void 0:gC.size.width)&&void 0!==IC?IC:0,encodeHeight:null!==(wC=null===gC||void 0===gC?void 0:gC.size.height)&&void 0!==wC?wC:0}}),this.stats=this.emptyStats(),this.statsWindowStartMs=CC}emptyStats(){return{windowMs:0,deliveredFrames:0,encodedFrames:0,droppedForFpsCap:0,droppedForBackpressure:0,workerBusyMs:0,maxWorkerTaskMs:0,encodedBytes:0,qualityLevel:0,codec:null,hardwareAcceleration:null,encodeWidth:0,encodeHeight:0}}}let Ig=null,wg=null,cg=0;function gg(CC){let FC=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];self.postMessage(CC,{transfer:FC})}function yg(CC,FC,zC,IC,wC){if(FC instanceof VideoFrame)return void CC.handleFrame(FC,IC,wC);let cC;try{cC=new VideoFrame(FC,{timestamp:zC})}catch(gC){return 0===cg++&&console.warn("Session replay couldn\'t make a video frame of a canvas bitmap; skipping frames until it can.",gC),void(30===cg&&CC.stopVideo(`Bitmap frames keep failing: ${gC instanceof Error?gC.message:String(gC)}`))}finally{FC.close()}cg=0,CC.handleFrame(cC,IC,wC)}function kg(CC,FC){switch(FC.type){case"frame":FC.image instanceof ImageBitmap?CC.handleFrame(FC.image,FC.timestampUs,FC.captureFps):FC.image.close();break;case"hidden":CC.setHidden(FC.hidden);break;case"flush":case"cut":case"gameJoined":CC.flush()}}self.onmessage=CC=>{const FC=CC.data;if("stillsInit"!==FC.type)if(null===wg)switch(FC.type){case"init":Ig=new zg(FC.videoConfig,FC.partPlan,FC.cssSize,gg,FC.encoderPreference,FC.journalRecordingId&&aC.supported?{recordingId:FC.journalRecordingId,journal:new aC}:null);break;case"frame":if(null===Ig){console.warn("Session replay video worker got a frame before its pipeline started"),FC.image.close();break}yg(Ig,FC.image,FC.timestampUs,FC.Sn,FC.captureFps);break;case"resize":Ig.resize(FC.cssSize);break;case"health":Ig.updateHealth(FC.gameFps,FC.pingMs);break;case"hidden":Ig.setHidden(FC.hidden);break;case"flush":Ig.flushSegment();break;case"cut":Ig.cutAtNextFrame();break;case"gameJoined":Ig.gameJoined()}else kg(wg,FC);else wg=new JC(FC.plan,gg)}})();', "Worker", void 0, zC.p + "sessionReplayVideo.worker.41bd3ead.worker.js")
    }

    function tF(CC) {
      return Math.max(2, 2 * Math.floor(CC / 2))
    }

    function JF(CC) {
      return Math.ceil(CC.width / 16) * Math.ceil(CC.height / 16)
    }

    function fF(CC, FC, zC) {
      const IC = FC.width * FC.height < CC.width * CC.height ? FC : CC;
      let wC = tF(Math.max(IC.width, 64)),
        cC = tF(Math.max(IC.height, 64));
      if (JF({
          width: wC,
          height: cC
        }) > zC) {
        const CC = wC,
          FC = cC;
        for (wC = tF(wC * Math.sqrt(16 * zC * 16 / (wC * cC))), cC = tF(wC * FC / CC); JF({
            width: wC,
            height: cC
          }) > zC;) wC -= 2, cC = tF(wC * FC / CC)
      }
      return {
        width: wC,
        height: cC
      }
    }
    class UF {
      constructor(CC) {
        this.intervalMs = void 0, this.nextDueMs = -1 / 0, this.intervalMs = 1e3 / CC
      }
      setMaxFps(CC) {
        const FC = 1e3 / CC;
        this.nextDueMs += FC - this.intervalMs, this.intervalMs = FC
      }
      shouldKeep(CC) {
        return !(CC < this.nextDueMs - .25 * this.intervalMs) && (this.nextDueMs = CC - this.nextDueMs > this.intervalMs ? CC + this.intervalMs : this.nextDueMs + this.intervalMs, !0)
      }
      reset() {
        this.nextDueMs = -1 / 0
      }
    }
    class SF {
      constructor(CC, FC, zC) {
        this.budgetMsPerSecond = CC, this.minFps = FC, this.smoothedCostMs = zC
      }
      get averageCostMs() {
        return this.smoothedCostMs
      }
      get paused() {
        return this.smoothedCostMs > Math.min(16, this.budgetMsPerSecond / this.minFps)
      }
      record(CC) {
        const FC = this.paused ? .5 : .05;
        this.smoothedCostMs += (CC - this.smoothedCostMs) * FC
      }
      maxFps(CC) {
        return this.paused ? .1 : Math.min(CC, this.budgetMsPerSecond / this.smoothedCostMs)
      }
    }

    function PF(CC, FC, zC, IC) {
      const wC = IC && CC.streamGrabEngines.includes(zC) ? "stream" : CC.videoFrameGrabPlatforms.includes(FC) ? "videoFrame" : "bitmap";
      return {
        path: wC,
        frameCostFloorMs: Math.max(CC.captureFrameCostFloorMs, "stream" === wC ? 2.5 : 0, "ios" === FC ? 3.5 : 0)
      }
    }
    class WF {
      static isSupported() {
        const CC = globalThis.CanvasCaptureMediaStream;
        return ("undefined" !== typeof CanvasCaptureMediaStreamTrack && "requestFrame" in CanvasCaptureMediaStreamTrack.prototype || void 0 !== CC && "requestFrame" in CC.prototype) && "function" === typeof HTMLCanvasElement.prototype.captureStream && "requestVideoFrameCallback" in HTMLVideoElement.prototype
      }
      constructor(CC, FC, zC) {
        this.onFrame = FC, this.stream = void 0, this.requester = void 0, this.video = document.createElement("video"), this.closed = !1, this.onVideoFrame = () => {
          this.closed || (this.onFrame(this.video), this.video.requestVideoFrameCallback(this.onVideoFrame))
        }, this.stream = CC.captureStream(0);
        const IC = this.stream.getVideoTracks()[0];
        this.requester = "requestFrame" in IC ? IC : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(zC), this.video.requestVideoFrameCallback(this.onVideoFrame)
      }
      request() {
        this.requester.requestFrame()
      }
      close() {
        this.closed = !0;
        for (const CC of this.stream.getTracks()) CC.stop();
        this.video.srcObject = null
      }
    }
    class VF {
      constructor(CC, FC, zC, IC, wC) {
        this.worker = CC, this.grab = IC, this.events = wC, this.render = null, this.stream = null, this.frameLimiter = void 0, this.budget = void 0, this.wantedFps = void 0, this.captureFps = void 0, this.failedGrabs = 0, this.unrecoverableGrabFailures = 0, this.pendingGrab = null, this.loggedPause = !1, this.paused = !1, this.budgetMsPerSecond = void 0, this.frameCostFloorMs = void 0, this.budgetMsPerSecond = zC.msPerSecond, this.frameCostFloorMs = zC.frameCostFloorMs, this.budget = new SF(this.budgetMsPerSecond, 1, this.frameCostFloorMs), this.wantedFps = FC, this.captureFps = this.budgetedFps(), this.frameLimiter = new UF(this.captureFps)
      }
      get frameCost() {
        return {
          averageMs: this.budget.averageCostMs,
          fps: this.captureFps,
          grabPath: this.grab.path
        }
      }
      start(CC) {
        if (this.stop(), this.render = CC, "stream" === this.grab.path) {
          const FC = new WF(CC.canvas, (CC => {
            this.onStreamFrame(CC)
          }), (CC => {
            this.stream === FC && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${CC instanceof Error?CC.message:String(CC)}`))
          }));
          this.stream = FC
        }
      }
      stop() {
        var CC;
        this.render = null, this.pendingGrab = null, null === (CC = this.stream) || void 0 === CC || CC.close(), this.stream = null
      }
      setMaxFps(CC) {
        this.wantedFps = CC, this.applyFps()
      }
      onAfterRender() {
        const CC = performance.timeOrigin + performance.now(),
          FC = this.render;
        if (null === FC) return;
        const zC = performance.now();
        if (null !== this.pendingGrab) {
          if (zC - this.pendingGrab.startMs < 1e3) return;
          return this.pendingGrab = null, void this.grabFailed(new Error("A canvas grab didn't settle within a second"))
        }
        if (!this.frameLimiter.shouldKeep(CC)) return;
        const IC = {
          startMs: zC,
          timestampUs: Math.round(1e3 * CC),
          Sn: {
            width: FC.canvas.width,
            height: FC.canvas.height
          },
          syncMs: 0,
          paused: this.paused
        };
        null !== this.stream ? this.requestStreamFrame(this.stream, IC) : "bitmap" === this.grab.path ? this.grabBitmap(FC.canvas, IC) : this.grabVideoFrame(FC.canvas, IC)
      }
      requestStreamFrame(CC, FC) {
        this.pendingGrab = FC;
        try {
          CC.request()
        } catch (zC) {
          return this.pendingGrab = null, void this.grabFailed(zC)
        }
        FC.syncMs = performance.now() - FC.startMs
      }
      grabVideoFrame(CC, FC) {
        let zC;
        try {
          zC = new VideoFrame(CC, {
            timestamp: FC.timestampUs
          })
        } catch (IC) {
          return void this.grabFailed(IC)
        }
        this.deliver(zC, FC), this.recordCost(Math.max(2 * (performance.now() - FC.startMs), this.frameCostFloorMs))
      }
      grabBitmap(CC, FC) {
        const zC = this.grab.cssSize(),
          IC = fF(0 === zC.width ? FC.Sn : zC, FC.Sn, this.grab.maxMacroblocks);
        this.pendingGrab = FC, createImageBitmap(CC, {
          resizeWidth: IC.width,
          resizeHeight: IC.height,
          resizeQuality: "low"
        }).then((CC => {
          this.pendingGrab === FC ? (this.pendingGrab = null, this.deliverMeasured(CC, FC)) : CC.close()
        }), (CC => {
          this.pendingGrab === FC && (this.pendingGrab = null, this.grabFailed(CC))
        })), FC.syncMs = performance.now() - FC.startMs
      }
      onStreamFrame(CC) {
        const FC = this.pendingGrab;
        if (null === FC) return;
        this.pendingGrab = null;
        const zC = performance.now();
        let IC;
        try {
          IC = new VideoFrame(CC, {
            timestamp: FC.timestampUs
          })
        } catch (wC) {
          return void this.grabFailed(wC)
        }
        FC.syncMs += performance.now() - zC, this.deliverMeasured(IC, FC)
      }
      deliverMeasured(CC, FC) {
        const zC = performance.now();
        this.deliver(CC, FC), this.recordCost(Math.max(FC.syncMs + performance.now() - zC, this.frameCostFloorMs))
      }
      deliver(CC, FC) {
        const zC = {
          type: "frame",
          image: CC,
          timestampUs: FC.timestampUs,
          Sn: FC.Sn,
          captureFps: FC.paused ? null : this.captureFps
        };
        try {
          this.worker.postMessage(zC, [CC])
        } catch (IC) {
          return CC.close(), void this.grabFailed(IC)
        }
        this.failedGrabs = 0, this.unrecoverableGrabFailures = 0
      }
      recordCost(CC) {
        this.budget.record(CC), this.applyFps()
      }
      grabFailed(CC) {
        0 === this.failedGrabs++ && console.warn("Session replay couldn't grab a canvas frame; skipping frames until it can.", CC);
        !(CC instanceof DOMException && "InvalidStateError" === CC.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${CC instanceof Error?CC.message:String(CC)}`))
      }
      applyFps() {
        const CC = this.budgetedFps();
        if (CC === this.captureFps) return;
        this.captureFps = CC, this.frameLimiter.setMaxFps(CC);
        const FC = this.budgetMsPerSecond > 0 && this.budget.paused;
        FC !== this.paused && (this.paused = FC, this.events.pausedChanged(FC, this.budget.averageCostMs), FC && !this.loggedPause && (this.loggedPause = !0, console.warn(`Session replay paused video: ${this.grab.path} grabs cost ${this.budget.averageCostMs.toFixed(1)} ms, over 16 ms or a budget of ${this.budgetMsPerSecond} ms/s at 1 fps.`)))
      }
      budgetedFps() {
        return this.budgetMsPerSecond > 0 ? this.budget.maxFps(this.wantedFps) : this.wantedFps
      }
    }
    var aF = zC(1701);
    class HF {
      constructor(CC) {
        this.events = CC, this.canvas = null, this.resizeObserver = null, this.listeners = null, this.size = {
          width: 0,
          height: 0
        }
      }
      get cssSize() {
        return this.size
      }
      check() {
        var CC;
        const FC = (0, aF.xb)().gameRender();
        if (null === FC || FC.canvas === this.canvas) return FC;
        const zC = null !== this.canvas;
        return this.canvas = FC.canvas, this.observe(FC.canvas, null !== (CC = FC.contextEvents) && void 0 !== CC ? CC : FC.canvas), zC ? this.events.onCanvasSwapped(FC) : this.events.onFirstCanvas(FC), FC
      }
      stop() {
        var CC, FC;
        null === (CC = this.resizeObserver) || void 0 === CC || CC.disconnect(), null === (FC = this.listeners) || void 0 === FC || FC.abort()
      }
      observe(CC, FC) {
        this.stop(), this.listeners = new AbortController;
        const {
          signal: zC
        } = this.listeners;
        FC.addEventListener("webglcontextlost", (() => {
          this.events.onContextLost()
        }), {
          signal: zC
        }), FC.addEventListener("webglcontextrestored", (() => {
          this.events.onContextRestored()
        }), {
          signal: zC
        });
        const IC = CC.getBoundingClientRect();
        this.size = {
          width: Math.round(IC.width),
          height: Math.round(IC.height)
        }, this.resizeObserver = new ResizeObserver((CC => {
          const FC = CC[CC.length - 1].contentRect,
            zC = {
              width: Math.round(FC.width),
              height: Math.round(FC.height)
            };
          0 !== zC.width && 0 !== zC.height && (this.size = zC, this.events.onResized(zC))
        })), this.resizeObserver.observe(CC)
      }
    }
    const RF = {
        desktop: 12582912,
        mobile: 6291456,
        tablet: 6291456
      },
      OF = 12e4;
    class bF extends Error {
      constructor(CC, FC) {
        super(FC), this.reason = CC
      }
    }
    class xF {
      constructor(CC, FC, zC, IC, wC) {
        this.access = CC, this.uploadToken = FC, this.transport = zC, this.callbacks = IC, this.options = wC, this.segments = new Map, this.sending = !1, this.refused = !1, this.downUntilMs = -1 / 0, this.stats = {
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
      owns(CC) {
        return this.segments.has(CC)
      }
      open(CC, FC) {
        this.segments.set(CC, {
          journalId: CC,
          sequence: FC,
          parts: [],
          sentParts: 0,
          totalParts: null,
          bytes: 0,
          cut: !1
        })
      }
      addPart(CC, FC) {
        const zC = this.segments.get(CC);
        if (void 0 !== zC) {
          zC.parts.push(FC), zC.bytes += FC.bytes.byteLength, !zC.cut && null === zC.totalParts && zC.bytes > this.options.maxHeldBytes / 2 && (zC.cut = !0, this.callbacks.cut());
          for (const CC of this.segments.values()) {
            if (this.heldBytes() <= this.options.maxHeldBytes) break;
            this.handBack(CC, "byteCap"), this.downUntilMs = this.options.nowMs() + OF
          }
          this.pump()
        }
      }
      close(CC, FC) {
        const zC = this.segments.get(CC);
        void 0 !== zC && (zC.totalParts = FC, this.pump())
      }
      forget(CC) {
        this.segments.delete(CC)
      }
      releaseAll() {
        for (const CC of this.segments.values()) CC.sentParts > 0 && this.transport.release({
          token: this.access.token,
          sequence: CC.sequence
        }) && this.stats.releases++
      }
      heldBytes() {
        let CC = 0;
        for (const FC of this.segments.values()) CC += FC.bytes;
        return CC
      }
      async pump() {
        if (!this.sending) {
          this.sending = !0;
          for (let FC = this.nextWork(); null !== FC; FC = this.nextWork()) try {
            await this.advance(FC)
          } catch (CC) {
            const zC = CC instanceof bF ? CC.reason : "unreachable",
              IC = "unreachable" === zC || "refused" === zC;
            console.warn(`Session replay part joiner failed on video segment ${FC.sequence}; uploading ${IC?"every held segment":"it"} straight to storage.`, CC), "unreachable" === zC && (this.downUntilMs = this.options.nowMs() + OF);
            for (const wC of IC ? [...this.segments.values()] : [FC]) this.handBack(wC, zC)
          }
          this.sending = !1
        }
      }
      nextWork() {
        for (const CC of this.segments.values())
          if (CC.sentParts < CC.parts.length || CC.totalParts === CC.parts.length) return CC;
        return null
      }
      async advance(CC) {
        if (CC.sentParts < CC.parts.length) return this.expectHeld(await this.sendPart(CC, CC.parts[CC.sentParts])), void CC.sentParts++;
        for (let FC = 0; this.owns(CC.journalId); FC++) {
          const zC = await this.request((() => this.transport.finish({
            token: this.access.token,
            uploadToken: this.uploadToken,
            sequence: CC.sequence,
            parts: CC.parts.length
          })));
          if (!this.owns(CC.journalId)) return;
          if ("stored" === zC.outcome && zC.stored.parts === CC.parts.length) return this.segments.delete(CC.journalId), void this.callbacks.stored(CC.journalId, CC.sequence, zC.stored);
          if ("missing" !== zC.outcome || FC >= 2) throw this.failure(zC);
          for (const FC of zC.parts) {
            if (!this.owns(CC.journalId)) return;
            const zC = CC.parts[FC];
            if (void 0 === zC) throw new bF("missing", `the joiner asked for part ${FC} of ${CC.parts.length}`);
            this.expectHeld(await this.sendPart(CC, zC))
          }
        }
      }
      sendPart(CC, FC) {
        return this.request((() => this.transport.postPart({
          token: this.access.token,
          uploadToken: this.uploadToken,
          sequence: CC.sequence,
          index: FC.index,
          meta: {
            ...FC.meta,
            startMs: Math.round(FC.meta.startMs),
            endMs: Math.round(FC.meta.endMs)
          },
          completeUntilUs: FC.completeUntilUs
        }, FC.bytes)))
      }
      expectHeld(CC) {
        if ("buffered" !== CC.outcome) throw this.failure(CC)
      }
      failure(CC) {
        if ("refused" === CC.outcome) return this.refused = !0, new bF("refused", `refused: ${CC.reason}`);
        const FC = "stored" === CC.outcome ? "shortStored" : "missing" === CC.outcome ? "missing" : "closed";
        return new bF(FC, `answered ${CC.outcome}`)
      }
      async request(CC) {
        for (let zC = 1;; zC++) {
          try {
            return await CC()
          } catch (FC) {
            if (zC >= 3) throw FC
          }
          await this.options.wait(1e3 * 2 ** (zC - 1))
        }
      }
      handBack(CC, FC) {
        this.segments.delete(CC.journalId) && (this.stats.handBacks[FC]++, this.callbacks.handBack(CC.journalId, CC.sequence, CC.parts, CC.totalParts))
      }
    }
    const ZF = uC.d;
    class EF {
      constructor(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        this.transport = CC, this.uploadToken = FC, this.nextTelemetrySequence = zC, this.queuedDomAfter = IC, this.nowMs = wC, this.segments = new Map, this.telemetry = null, this.telemetryAsked = null, this.dom = null, this.domTaken = -1, this.videoDue = null, this.stopped = !1
      }
      prefetch(CC, FC, zC, IC, wC) {
        const cC = this.segment(CC, FC, zC, IC);
        if (void 0 === wC) return void this.request(cC, 0);
        const gC = wC.then((() => {
          this.stopped || this.segments.get(DF(CC, FC)) !== cC || cC.requested || this.request(cC, 0), this.videoDue === gC && (this.videoDue = null)
        }));
        this.videoDue = gC
      }
      async takeDom(CC) {
        await this.videoDue, this.domTaken = Math.max(this.domTaken, CC);
        const FC = this.dom;
        if ((null === FC || void 0 === FC ? void 0 : FC.sequence) !== CC) return;
        this.dom = null;
        const zC = await FC.upload;
        return void 0 !== zC && QF(zC, this.nowMs()) ? zC.upload : void 0
      }
      async get(CC, FC, zC, IC, wC) {
        const cC = this.segment(CC, FC, zC, wC),
          gC = cC.requests.find((CC => IC >= CC.first && IC < CC.end));
        if (void 0 === this.valid(cC, IC) && void 0 !== gC) {
          const CC = await gC.answer.catch((() => null));
          if (null !== CC && "rejected" in CC) return CC
        }
        let yC = this.valid(cC, IC);
        if (void 0 === yC) {
          const CC = await this.request(cC, IC).answer;
          if ("rejected" in CC) return CC;
          yC = CC[0]
        }
        return yC
      }
      takeTelemetry(CC) {
        const FC = this.telemetry;
        if ((null === FC || void 0 === FC ? void 0 : FC.sequence) === CC) return this.telemetry = null, QF(FC.held, this.nowMs()) ? FC.held.target : void 0
      }
      peek(CC, FC, zC) {
        const IC = this.segments.get(DF(CC, FC));
        return void 0 === IC ? void 0 : this.valid(IC, zC)
      }
      expire(CC, FC, zC) {
        const IC = this.segments.get(DF(CC, FC)),
          wC = null === IC || void 0 === IC ? void 0 : IC.held.get(zC);
        if (void 0 !== IC && void 0 !== wC)
          for (const [cC, gC] of IC.held) gC.expiresAtMs <= wC.expiresAtMs && IC.held.delete(cC)
      }
      stop() {
        this.stopped = !0
      }
      forget(CC, FC) {
        this.segments.delete(DF(CC, FC))
      }
      segment(CC, FC, zC, IC) {
        const wC = DF(CC, FC);
        let cC = this.segments.get(wC);
        return void 0 === cC && (cC = {
          kind: CC,
          sequence: FC,
          contentType: zC,
          slots: IC,
          held: new Map,
          requests: [],
          requested: !1
        }, this.segments.set(wC, cC)), cC
      }
      valid(CC, FC) {
        const zC = CC.held.get(FC);
        return void 0 !== zC && QF(zC, this.nowMs()) ? zC.target : void 0
      }
      telemetryToAskFor() {
        const CC = this.nextTelemetrySequence(),
          FC = this.telemetry;
        return this.telemetryAsked === CC || null !== FC && FC.sequence === CC && QF(FC.held, this.nowMs()) ? null : CC
      }
      domToAskFor() {
        var CC;
        const FC = this.queuedDomAfter(this.domTaken);
        return null === FC || FC.sequence === (null === (CC = this.dom) || void 0 === CC ? void 0 : CC.sequence) ? null : FC
      }
      request(CC, FC) {
        const zC = FC < CC.slots.count ? CC.slots.count : FC + 1,
          IC = this.nowMs();
        CC.requested = !0;
        const wC = "video" === CC.kind ? this.telemetryToAskFor() : null;
        null !== wC && (this.telemetryAsked = wC);
        const cC = "video" === CC.kind ? this.domToAskFor() : null,
          gC = this.transport.requestPostTargets({
            uploadToken: this.uploadToken,
            kind: CC.kind,
            sequence: CC.sequence,
            contentType: CC.contentType,
            parts: {
              first: FC,
              count: zC - FC,
              maxBytes: CC.slots.maxBytes
            },
            ...null === wC ? {} : {
              nextTelemetry: {
                sequence: wC,
                maxBytes: ZF
              }
            },
            ...null === cC ? {} : {
              dom: cC
            }
          });
        if (null !== cC) {
          const CC = gC.then((CC => {
            if ("rejected" in CC || void 0 === CC.domUpload) return;
            const {
              expiresInSecs: FC,
              ...zC
            } = CC.domUpload;
            return {
              upload: zC,
              expiresAtMs: IC + 1e3 * FC
            }
          }), (() => {
            var CC;
            (null === (CC = this.dom) || void 0 === CC ? void 0 : CC.sequence) === cC.sequence && (this.dom = null)
          }));
          this.dom = {
            sequence: cC.sequence,
            upload: CC
          }
        }
        const yC = gC.then((zC => {
            var cC, gC;
            if ("rejected" in zC) return zC;
            const yC = IC + 1e3 * zC.expiresInSecs;
            zC.targets.forEach(((zC, IC) => {
              CC.held.set(FC + IC, {
                target: zC,
                expiresAtMs: yC
              })
            }));
            return null !== wC && wC >= this.nextTelemetrySequence() && (null !== (cC = null === (gC = this.telemetry) || void 0 === gC ? void 0 : gC.sequence) && void 0 !== cC ? cC : -1) <= wC && void 0 !== zC.telemetryTarget && (this.telemetry = {
              sequence: wC,
              held: {
                target: zC.telemetryTarget,
                expiresAtMs: yC
              }
            }), zC.targets
          })),
          kC = {
            first: FC,
            end: zC,
            answer: yC
          };
        CC.requests.push(kC);
        const GC = () => {
          CC.requests.splice(CC.requests.indexOf(kC), 1), null !== wC && this.telemetryAsked === wC && (this.telemetryAsked = null)
        };
        return yC.then(GC, GC), kC
      }
    }

    function QF(CC, FC) {
      return CC.expiresAtMs - 6e4 > FC
    }

    function DF(CC, FC) {
      return `${CC}:${FC}`
    }
    const uF = {
      maxAttempts: 10,
      baseBackoffMs: 1e3
    };

    function qF(CC) {
      return new Promise((FC => {
        const zC = () => {
            clearTimeout(IC), window.removeEventListener("online", zC), FC()
          },
          IC = setTimeout(zC, CC);
        window.addEventListener("online", zC)
      }))
    }
    const dF = ["video", "dom"],
      hF = "video",
      TF = {
        telemetry: 0,
        dom: 1,
        still: 2,
        video: 3
      },
      BF = "an earlier part of its segment was dropped",
      XF = new Set([403, 408, 409, 429]),
      mF = new Set(["RequestTimeout", "IncompleteBody"]);
    class LF {
      constructor(CC, FC, zC, IC) {
        this.transport = CC, this.uploadToken = FC, this.options = zC, this.callbacks = IC, this.queue = [], this.nextSequence = new Map, this.targets = void 0, this.brokenSegments = new Set, this.queuedBytes = 0, this.pumping = !1, this.uploadInFlight = !1, this.stopped = !1, this.targets = new EF(CC, FC, (() => {
          var CC;
          return null !== (CC = this.nextSequence.get("telemetry")) && void 0 !== CC ? CC : 0
        }), (CC => {
          const FC = this.queue.find((FC => "dom" === FC.kind && FC.sequence > CC));
          return void 0 === FC ? null : {
            sequence: FC.sequence,
            byteLength: FC.bytes.byteLength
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
        return this.queue.map((CC => {
          let {
            kind: FC,
            sequence: zC,
            meta: IC
          } = CC;
          return {
            kind: FC,
            sequence: zC,
            meta: IC
          }
        }))
      }
      openSegment(CC, FC, zC, IC) {
        const wC = this.takeSequence(CC);
        return this.prefetchTargets(CC, wC, FC, zC, IC), wC
      }
      prefetchTargets(CC, FC, zC, IC, wC) {
        this.stopped || this.targets.prefetch(CC, FC, zC, IC, wC)
      }
      peekTarget(CC, FC, zC) {
        return this.targets.peek(CC, FC, zC)
      }
      closeSegment(CC, FC) {
        this.targets.forget(CC, FC), CC === hF && this.brokenSegments.delete(FC)
      }
      enqueue(CC) {
        var FC, zC, IC;
        const wC = null !== (FC = null !== (zC = null === (IC = CC.part) || void 0 === IC ? void 0 : IC.sequence) && void 0 !== zC ? zC : CC.sequence) && void 0 !== FC ? FC : null;
        if (this.stopped) return this.callbacks.onDropped(CC, "uploader stopped", wC), null;
        if (null !== wC && CC.kind === hF && this.brokenSegments.has(wC)) return this.callbacks.onDropped(CC, BF, wC), null;
        "still" === CC.kind && this.removeQueued(CC.kind);
        const cC = {
            ...CC,
            sequence: null !== wC && void 0 !== wC ? wC : this.takeSequence(CC.kind)
          },
          gC = this.queue.findIndex(((FC, zC) => (zC > 0 || !this.uploadInFlight) && TF[FC.kind] > TF[CC.kind]));
        return this.queue.splice(-1 === gC ? this.queue.length : gC, 0, cC), this.queuedBytes += CC.bytes.byteLength, this.enforceBacklogCap(), this.pump(), this.queue.includes(cC) ? cC.sequence : null
      }
      stop() {
        this.stopped = !0, this.targets.stop();
        for (const CC of this.queue.splice(this.uploadInFlight ? 1 : 0)) this.queuedBytes -= CC.bytes.byteLength, this.callbacks.onDropped(CC, "uploader stopped", CC.sequence)
      }
      takeSequence(CC) {
        var FC;
        const zC = null !== (FC = this.nextSequence.get(CC)) && void 0 !== FC ? FC : 0;
        return this.nextSequence.set(CC, zC + 1), zC
      }
      removeQueued(CC) {
        for (let FC = this.queue.length - 1; FC >= (this.uploadInFlight ? 1 : 0); FC--)
          if (this.queue[FC].kind === CC) {
            const [CC] = this.queue.splice(FC, 1);
            this.queuedBytes -= CC.bytes.byteLength
          }
      }
      enforceBacklogCap() {
        for (const CC of dF)
          for (const FC of [!1, !0])
            for (let zC = this.uploadInFlight ? 1 : 0; zC < this.queue.length && this.queuedBytes > this.options.maxBacklogBytes;) {
              const IC = this.queue[zC];
              if (IC.kind !== CC || !0 === IC.dropLast && !FC) {
                zC++;
                continue
              }
              const [wC] = this.queue.splice(zC, 1);
              this.queuedBytes -= wC.bytes.byteLength, this.callbacks.onDropped(wC, "backlog over cap", wC.sequence), this.segmentBroken(wC)
            }
      }
      segmentBroken(CC) {
        if (void 0 !== CC.part && CC.kind === hF) {
          this.brokenSegments.add(CC.sequence);
          for (let FC = this.queue.length - 1; FC >= (this.uploadInFlight ? 1 : 0); FC--) {
            const zC = this.queue[FC];
            zC.kind === hF && void 0 !== zC.part && zC.sequence === CC.sequence && (this.queue.splice(FC, 1), this.queuedBytes -= zC.bytes.byteLength, this.callbacks.onDropped(zC, BF, zC.sequence))
          }
        }
      }
      async pump() {
        if (!this.pumping) {
          for (this.pumping = !0; this.queue.length > 0 && !this.stopped;) {
            const CC = this.queue[0];
            this.uploadInFlight = !0;
            const FC = await this.upload(CC);
            this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= CC.bytes.byteLength, "uploaded" !== FC.type ? (this.callbacks.onDropped(CC, FC.reason, CC.sequence), this.segmentBroken(CC), "refused" !== FC.type || this.stopped || "telemetry" !== CC.kind || (console.warn(`Session replay uploads refused (${FC.reason}); stopping uploads for this page load.`), this.stop(), this.callbacks.onStopped(FC.reason))) : this.callbacks.onUploaded(CC, CC.sequence)
          }
          this.pumping = !1
        }
      }
      async upload(CC) {
        let FC = null,
          zC = 0;
        for (let wC = 1;; wC++) {
          try {
            if (null === FC) {
              const zC = await this.requestTarget(CC);
              if ("rejected" in zC) {
                if (!zC.retryable) return {
                  type: "refused",
                  reason: zC.reason
                };
                throw new Error(`rejected for now: ${zC.reason}`)
              }
              FC = zC
            }
            try {
              "put" === FC.type ? await this.transport.put(FC.url, CC.bytes, CC.contentType, FC.ifNoneMatch) : await this.transport.post(FC.target, CC.bytes, CC.contentType)
            } catch (IC) {
              if (IC instanceof cF.e && null !== IC.status && IC.status < 500 && !XF.has(IC.status) && (null === IC.storageCode || !mF.has(IC.storageCode))) return console.warn(`Session replay ${CC.kind} segment ${CC.sequence} refused by storage:`, IC), {
                type: "dropped",
                reason: IC.message
              };
              throw IC
            }
            return {
              type: "uploaded"
            }
          } catch (IC) {
            const wC = IC instanceof Error ? IC.message : String(IC),
              cC = void 0 === CC.part ? "" : ` part ${CC.part.index}`;
            if (console.warn(`Session replay ${CC.kind} segment ${CC.sequence}${cC} upload failed:`, IC), IC instanceof cF.e && (403 === IC.status && (FC = null, void 0 !== CC.part && this.targets.expire(CC.kind, CC.sequence, CC.part.index)), ++zC >= this.options.maxAttempts)) return {
              type: "dropped",
              reason: wC
            }
          }
          const cC = Math.min(3e4, this.options.baseBackoffMs * 2 ** (wC - 1));
          if (await this.options.wait(cC * (.75 + .5 * Math.random())), this.stopped) return {
            type: "dropped",
            reason: "uploader stopped"
          }
        }
      }
      async requestTarget(CC) {
        const {
          part: FC
        } = CC;
        if (void 0 !== FC) {
          const zC = await this.targets.get(CC.kind, CC.sequence, CC.contentType, FC.index, FC.slots);
          return "rejected" in zC ? zC : {
            type: "post",
            target: zC
          }
        }
        const zC = "dom" === CC.kind ? await this.targets.takeDom(CC.sequence) : void 0;
        if (void 0 !== zC) return {
          type: "put",
          url: zC.uploadUrl,
          ifNoneMatch: zC.ifNoneMatch
        };
        const IC = "telemetry" === CC.kind && CC.bytes.byteLength <= ZF ? this.targets.takeTelemetry(CC.sequence) : void 0;
        if (void 0 !== IC) return {
          type: "post",
          target: IC
        };
        const wC = await this.transport.requestPutUrl({
          uploadToken: this.uploadToken,
          kind: CC.kind,
          sequence: CC.sequence,
          contentType: CC.contentType,
          byteLength: CC.bytes.byteLength
        });
        return "rejected" in wC ? wC : {
          type: "put",
          url: wC.uploadUrl,
          ifNoneMatch: wC.ifNoneMatch
        }
      }
    }

    function lF(CC) {
      return 8 + CC
    }
    class eF {
      constructor(CC, FC, zC, IC, wC) {
        let cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
        this.uploader = CC, this.slots = FC, this.manifest = zC, this.journal = IC, this.cut = wC, this.joiner = cC, this.segments = new Map, this.storedWhole = new Map, this.openJournalId = null, this.cutJournalId = null
      }
      onWorkerMessage(CC, FC) {
        switch (CC.type) {
          case "videoSegmentOpened": {
            var zC, IC;
            if (null !== (zC = this.joiner) && void 0 !== zC && zC.accepting) {
              var wC;
              const FC = this.uploader.takeSequence("video");
              this.joiner.open(CC.journalId, FC), this.openJournalId = CC.journalId, null === (wC = this.journal) || void 0 === wC || wC.videoQueued(CC.journalId, FC);
              break
            }
            const cC = this.uploader.openSegment("video", "video/mp4", this.slots, FC);
            this.segments.set(CC.journalId, {
              sequence: cC,
              settledParts: 0,
              totalParts: null,
              landedParts: 0,
              listedParts: 0,
              uploaded: !1
            }), this.openJournalId = CC.journalId, null === (IC = this.journal) || void 0 === IC || IC.videoQueued(CC.journalId, cC);
            break
          }
          case "videoPart": {
            var cC;
            if (null !== (cC = this.joiner) && void 0 !== cC && cC.owns(CC.journalId)) {
              const {
                index: FC,
                bytes: zC,
                meta: IC,
                completeUntilUs: wC,
                completeUntilIndex: cC
              } = CC;
              this.joiner.addPart(CC.journalId, {
                index: FC,
                bytes: zC,
                meta: IC,
                completeUntilUs: wC,
                completeUntilIndex: cC
              });
              break
            }
            const FC = this.segments.get(CC.journalId);
            void 0 !== FC && this.enqueuePart(CC.journalId, FC.sequence, CC);
            break
          }
          case "videoSegmentClosed": {
            var gC;
            if (null !== (gC = this.joiner) && void 0 !== gC && gC.owns(CC.journalId)) {
              var yC;
              if (this.openJournalId === CC.journalId && (this.openJournalId = null), CC.parts > 0) this.joiner.close(CC.journalId, CC.parts);
              else this.joiner.forget(CC.journalId), null === (yC = this.journal) || void 0 === yC || yC.videoSettled(CC.journalId);
              break
            }
            const FC = this.segments.get(CC.journalId);
            if (void 0 === FC) break;
            FC.totalParts = CC.parts, this.openJournalId === CC.journalId && (this.openJournalId = null), this.maybeDone(CC.journalId, FC);
            break
          }
        }
      }
      joinedStored(CC, FC, zC) {
        this.manifest.setVideoSegment(FC, zC.meta, null), this.storedWhole.set(FC, CC)
      }
      joinedHandedBack(CC, FC, zC, IC) {
        const wC = {
          sequence: FC,
          settledParts: 0,
          totalParts: IC,
          landedParts: 0,
          listedParts: 0,
          uploaded: !1
        };
        this.segments.set(CC, wC), this.uploader.prefetchTargets("video", FC, "video/mp4", this.slots);
        for (const cC of zC) this.enqueuePart(CC, FC, cC)
      }
      enqueuePart(CC, FC, zC) {
        this.uploader.enqueue({
          kind: "video",
          contentType: "video/mp4",
          bytes: zC.bytes,
          meta: {
            type: "video",
            meta: zC.meta,
            journalId: CC,
            index: zC.index,
            completeUntilUs: zC.completeUntilUs,
            completeUntilIndex: zC.completeUntilIndex
          },
          part: {
            sequence: FC,
            index: zC.index,
            slots: this.slots
          }
        })
      }
      landed(CC, FC) {
        if (null !== CC.completeUntilUs && CC.meta.endMs > CC.meta.startMs) {
          var zC, IC;
          const wC = this.segments.get(CC.journalId);
          void 0 !== wC && (wC.landedParts = CC.index + 1), this.manifest.setVideoSegment(FC, CC.meta, CC.index + 1), null === (zC = this.journal) || void 0 === zC || zC.videoPartLanded(CC.journalId, {
            partsLanded: CC.index + 1,
            completeUntilUs: CC.completeUntilUs,
            meta: CC.meta
          }, null !== (IC = CC.completeUntilIndex) && void 0 !== IC ? IC : 0)
        }
        this.settled(CC)
      }
      dropped(CC) {
        this.settled(CC), CC.journalId === this.openJournalId && CC.journalId !== this.cutJournalId && (this.cutJournalId = CC.journalId, this.cut())
      }
      listed(CC, FC) {
        if (null !== FC)
          for (const [IC, wC] of this.segments) wC.sequence === CC && (wC.listedParts = Math.max(wC.listedParts, FC), this.maybeDone(IC, wC));
        else {
          const FC = this.storedWhole.get(CC);
          var zC;
          void 0 !== FC && (this.storedWhole.delete(CC), null === (zC = this.journal) || void 0 === zC || zC.videoSettled(FC))
        }
      }
      settled(CC) {
        const FC = this.segments.get(CC.journalId);
        void 0 !== FC && (FC.settledParts++, this.maybeDone(CC.journalId, FC))
      }
      maybeDone(CC, FC) {
        if (null === FC.totalParts || FC.settledParts < FC.totalParts) return;
        const zC = FC.listedParts >= FC.landedParts;
        var IC, wC;
        FC.uploaded || (FC.uploaded = !0, this.uploader.closeSegment("video", FC.sequence), zC || null === (IC = this.journal) || void 0 === IC || IC.videoUploaded(CC));
        zC && (this.segments.delete(CC), null === (wC = this.journal) || void 0 === wC || wC.videoSettled(CC))
      }
    }
    var sF = zC(8116),
      jF = zC(8107),
      KF = zC(8080);
    const YF = {
      segmentDurationMs: 3e4,
      maxFrames: 64,
      maxBytes: (rF = 64, AF = xC.o, 9 + rF * lF(AF))
    };
    var rF, AF;
    const oF = {
        msPerSecond: cC.desktop.captureBudgetMsPerSecond,
        frameCostFloorMs: cC.desktop.captureFrameCostFloorMs
      },
      Cz = {
        count: 1,
        maxBytes: YF.maxBytes
      };
    class Fz {
      constructor(CC, FC) {
        this.deps = CC, this.videoStatus = FC, this.worker = null, this.capture = null, this.uploads = null, this.joiner = null, this.qualityLevel = 0, this.statsWindows = 0, this.videoStarted = !1, this.canvasWatch = new HF({
          onFirstCanvas: CC => {
            void 0 === CC.noVideo ? this.attachToCanvas(CC) : (0, jF.m)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = CC.noVideo, this.setVideoStatus("unsupported", null))
          },
          onCanvasSwapped: CC => {
            this.deps.telemetry.writeEvent("canvasSwapped"), null !== this.capture && void 0 !== CC.noVideo ? this.videoUnavailable(CC.noVideo) : null !== this.capture && (this.capture.start(CC), this.postToWorker({
              type: "cut"
            }))
          },
          onResized: CC => {
            this.postToWorker({
              type: "resize",
              cssSize: CC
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
      attachToCanvas(CC) {
        const FC = this.deps.videoConfig;
        let zC = null,
          IC = "video";
        if ("recorded_stills" === this.videoStatus ? (zC = () => {
            this.startStills(CC)
          }, IC = "stills") : "no_game" === this.videoStatus && null !== FC && (zC = () => {
            this.startVideo(CC, FC), this.setVideoStatus("not_filmed", null)
          }), null !== zC) try {
          zC()
        } catch (wC) {
          console.warn(`Session replay couldn't start its ${IC}; recording DOM and events without it.`, wC), this.videoUnavailable(`${IC} couldn't start: ${wC instanceof Error?wC.message:String(wC)}`)
        }
      }
      startVideo(CC, FC) {
        var zC, IC, wC;
        const cC = new iF,
          gC = (0, xC.u)(FC),
          yC = () => {
            this.postToWorker({
              type: "cut"
            })
          },
          kC = null === this.deps.joinerAccess ? null : this.createJoiner(this.deps.joinerAccess, (() => GC), yC),
          GC = new eF(this.deps.uploader, gC, this.deps.manifest, this.deps.journal, yC, kC);
        this.beginCapture(cC, GC), this.joiner = kC, this.deps.debug.joiner = null !== (zC = null === kC || void 0 === kC ? void 0 : kC.stats) && void 0 !== zC ? zC : null;
        const vC = (0, eC.getOperatingSystem)(),
          pC = (0, lC.c)();
        this.postToWorker({
          type: "init",
          videoConfig: FC,
          partPlan: {
            ...gC,
            partDurationMs: FC.partDurationMs,
            keyframeIntervalMs: FC.keyframeIntervalMs
          },
          cssSize: this.canvasWatch.cssSize,
          encoderPreference: {
            preferSoftware: FC.softwareEncoderPlatforms.includes(vC),
            preferQualityLatency: "ios" === vC
          },
          journalRecordingId: null !== (IC = null === (wC = this.deps.journal) || void 0 === wC ? void 0 : wC.recordingId) && void 0 !== IC ? IC : null
        });
        const nC = PF(FC, vC, pC, WF.isSupported() && !CC.renderer.endsWith("webgpu"));
        this.capture = new VF(cC, FC.maxFps, {
          msPerSecond: FC.captureBudgetMsPerSecond,
          frameCostFloorMs: nC.frameCostFloorMs
        }, {
          path: nC.path,
          maxMacroblocks: FC.maxMacroblocks,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: CC => {
            this.endVideo(), this.videoStopped("stopped_error", CC)
          },
          pausedChanged: KF.k
        }), this.capture.start(CC)
      }
      startStills(CC) {
        const FC = new iF,
          zC = new eF(this.deps.uploader, Cz, this.deps.manifest, null, (() => {
            this.postToWorker({
              type: "cut"
            })
          }));
        this.beginCapture(FC, zC), this.postToWorker({
          type: "stillsInit",
          plan: YF
        }), this.capture = new VF(FC, 2, oF, {
          path: "bitmap",
          maxMacroblocks: 920,
          cssSize: () => this.canvasWatch.cssSize
        }, {
          unavailable: CC => {
            this.endVideo(), this.videoStopped("stopped_error", CC)
          },
          pausedChanged: KF.k
        }), this.capture.start(CC)
      }
      beginCapture(CC, FC) {
        CC.onmessage = CC => {
          this.onWorkerMessage(CC.data, FC)
        }, CC.onerror = FC => {
          console.error("Session replay video worker error.", FC.message), this.worker === CC && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${FC.message||"it didn't load"}`))
        }, this.worker = CC, this.uploads = FC, this.videoStarted = !0, this.deps.stills.start()
      }
      createJoiner(CC, FC, zC) {
        return new xF(CC, this.deps.recording.uploadToken, new yF(CC.url), {
          stored: (CC, zC, IC) => {
            FC().joinedStored(CC, zC, IC), this.deps.pageExit.segmentLanded()
          },
          handBack: (CC, zC, IC, wC) => {
            FC().joinedHandedBack(CC, zC, IC, wC)
          },
          cut: zC
        }, {
          wait: qF,
          nowMs: Date.now,
          maxHeldBytes: RF[this.deps.platformType]
        })
      }
      onWorkerMessage(CC, FC) {
        var zC, IC, wC, cC;
        switch (CC.type) {
          case "videoSegmentOpened":
          case "videoPart":
          case "videoSegmentClosed":
            "not_filmed" === this.videoStatus && this.setVideoStatus("recorded", null), FC.onWorkerMessage(CC, "videoSegmentOpened" === CC.type ? null === (zC = this.deps.dom()) || void 0 === zC ? void 0 : zC.cutForVideo() : void 0), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes;
            break;
          case "still":
            this.deps.stills.received(CC, document.hidden);
            break;
          case "stats":
            wC = this.deps.debug, cC = CC.stats, wC.workerStats.push(cC), wC.workerStats.length > 120 && wC.workerStats.shift(), this.deps.debug.uploadBacklogBytes = this.deps.uploader.backlogBytes, this.maybeLogStats(CC.stats);
            break;
          case "qualityChanged":
            this.qualityLevel = CC.level, null === (IC = this.capture) || void 0 === IC || IC.setMaxFps(CC.maxFps), this.deps.debug.qualityChanges.push({
              atMs: (0, EC.c)(),
              level: CC.level,
              maxFps: CC.maxFps,
              reason: CC.reason
            }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${CC.level} (${CC.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
            break;
          case "videoUnavailable":
            this.videoUnavailable(CC.reason)
        }
      }
      videoUnavailable(CC) {
        var FC, zC;
        null === (FC = this.capture) || void 0 === FC || FC.stop(), this.capture = null, null === (zC = this.worker) || void 0 === zC || zC.terminate(), this.worker = null, this.videoStopped("stopped_error", CC)
      }
      videoStopped(CC, FC) {
        (0, jF.m)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = FC, "stopped_error" === CC && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(CC, FC))
      }
      setVideoStatus(CC, FC) {
        this.videoStatus = CC, (0, jF.m)(CC) || (0, sF.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, KF.n)(CC, FC)
      }
      maybeLogStats(CC) {
        if (!this.deps.experiment.logStats || ++this.statsWindows % 6 !== 0) return;
        const FC = Math.round(1e3 * CC.encodedFrames / CC.windowMs);
        console.warn(`Session replay stats: ${FC} fps encoded, ${CC.encodeWidth}x${CC.encodeHeight} ${CC.hardwareAcceleration}`)
      }
      onCellular() {
        (0, jF.m)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
      }
      endVideo() {
        var CC;
        null === (CC = this.capture) || void 0 === CC || CC.stop(), this.capture = null, this.postToWorker({
          type: "flush"
        });
        const FC = this.worker;
        this.worker = null, setTimeout((() => {
          null === FC || void 0 === FC || FC.terminate()
        }), 15e3)
      }
      postToWorker(CC) {
        var FC;
        null === (FC = this.worker) || void 0 === FC || FC.postMessage(CC)
      }
    }
    const zz = 3 * uC.d / 4,
      Iz = {
        desktop: 88080384,
        mobile: 16777216,
        tablet: 16777216
      };
    var wz = zC(43580);
    const cz = {
        count: 1,
        maxBytes: xC.o
      },
      gz = "image/jpeg";
    class yz {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uC.h;
        this.uploader = CC, this.manifest = FC, this.relay = zC, this.keepalive = IC, this.latest = null, this.queued = null, this.nextSequence = 0, this.refreshTimer = null, this.stopped = !1
      }
      start() {
        this.prefetchNext(), this.refreshTimer = setInterval((() => {
          this.prefetchNext()
        }), 15e5)
      }
      received(CC, FC) {
        let {
          bytes: zC,
          small: IC,
          atMs: wC
        } = CC;
        const cC = zC.byteLength <= cz.maxBytes ? zC : IC;
        null !== cC && (this.latest = {
          bytes: cC,
          small: IC,
          atMs: wC
        }, FC && this.upload())
      }
      upload() {
        var CC, FC;
        const zC = this.latest;
        if (this.stopped || null === zC || zC.atMs <= (null !== (CC = null === (FC = this.queued) || void 0 === FC ? void 0 : FC.atMs) && void 0 !== CC ? CC : -1 / 0)) return;
        const IC = this.takeSequence();
        this.queued = {
          atMs: zC.atMs,
          sequence: IC
        }, this.uploader.enqueue({
          kind: "still",
          contentType: gz,
          bytes: zC.bytes,
          meta: {
            type: "still",
            atMs: zC.atMs,
            sequence: IC
          },
          part: {
            sequence: IC,
            index: 0,
            slots: cz
          }
        })
      }
      landed(CC) {
        this.manifest.setStill(CC.atMs, CC.sequence), this.uploader.closeSegment("still", CC.sequence)
      }
      dropped(CC) {
        this.uploader.closeSegment("still", CC.sequence)
      }
      beacon() {
        var CC, FC, zC, IC;
        const wC = this.latest;
        if (this.stopped || null === wC || wC.atMs <= (null !== (CC = null === (FC = this.manifest.contents.still) || void 0 === FC ? void 0 : FC.atMs) && void 0 !== CC ? CC : -1 / 0)) return;
        const cC = (null === (zC = this.queued) || void 0 === zC ? void 0 : zC.atMs) === wC.atMs ? this.queued : null;
        if (null !== cC && this.keepalive.isInFlight(gz)) return void this.manifest.setStill(wC.atMs, cC.sequence);
        const gC = null !== (IC = null === cC || void 0 === cC ? void 0 : cC.sequence) && void 0 !== IC ? IC : this.nextSequence,
          yC = this.uploader.peekTarget("still", gC, 0);
        if (void 0 !== yC)
          for (const kC of [wC.bytes, wC.small])
            if (null !== kC && this.sendBeacon(yC, kC)) return null === cC && this.takeSequence(), void this.manifest.setStill(wC.atMs, gC)
      }
      sendBeacon(CC, FC) {
        var zC, IC;
        const wC = null !== (zC = null === (IC = this.relay) || void 0 === IC ? void 0 : IC.beacon({
          method: "POST",
          url: CC.url,
          fields: CC.fields
        }, FC, gz, this.keepalive)) && void 0 !== zC ? zC : null;
        if (null !== wC) return wC;
        const {
          form: cC,
          byteLength: gC
        } = (0, wz.f)(CC, FC, gz);
        return this.keepalive.sendUploadBeacon(CC.url, cC, gC)
      }
      stop() {
        this.stopped = !0, null !== this.refreshTimer && clearInterval(this.refreshTimer)
      }
      takeSequence() {
        const CC = this.nextSequence++;
        return this.prefetchNext(), CC
      }
      prefetchNext() {
        this.stopped || this.uploader.prefetchTargets("still", this.nextSequence, gz, cz)
      }
    }
    var kz = zC(8096),
      Gz = zC(43584),
      vz = zC(43592),
      pz = zC(43610),
      nz = zC(10549),
      Mz = zC(10555);

    function Nz(CC) {
      return 50 * Math.floor(CC / 50)
    }
    class iz {
      constructor() {
        this.writer = new nz.d((0, EC.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
      }
      attach(CC, FC, zC) {
        null !== CC && (this.setActionBits(CC.getActionBits(), (0, EC.c)()), this.setPointerLocked(CC.isPointerLocked(), (0, EC.c)()), this.unsubscribers.push(CC.onKey(((CC, FC, IC, wC, cC, gC) => {
          const yC = (0, Mz.i)(CC);
          cC || !zC ? this.writer.writeKey(Nz(gC), yC, FC, IC, wC) : 0 !== yC && null === (0, Mz.m)(CC) && this.writer.writeKey(Nz(gC), 0, FC, IC, wC)
        })), CC.onActions(((CC, FC) => {
          this.setActionBits(CC, FC)
        })), CC.onPointerLock(((CC, FC) => {
          this.setPointerLocked(CC, FC)
        })))), this.unsubscribers.push((0, aF.pb)((() => {
          const CC = (0, aF.i)();
          this.writer.writeFrame((0, EC.c)() - CC, CC), this.framesSinceFpsSample++, FC()
        })))
      }
      writeState(CC, FC) {
        this.writer.writeState((0, EC.c)(), {
          backingWidth: CC.canvas.width,
          backingHeight: CC.canvas.height,
          cssWidth: CC.cssWidth,
          cssHeight: CC.cssHeight,
          devicePixelRatio: window.devicePixelRatio,
          renderer: CC.renderer,
          pingMs: CC.pingMs,
          hidden: FC,
          qualityLevel: CC.qualityLevel
        })
      }
      writeEvent(CC) {
        this.writer.writeEvent((0, EC.c)(), CC)
      }
      sampleFps() {
        const CC = performance.now(),
          FC = CC - this.lastFpsSampleMs,
          zC = this.framesSinceFpsSample;
        return this.lastFpsSampleMs = CC, this.framesSinceFpsSample = 0, 0 === zC || FC <= 0 ? null : 1e3 * zC / FC
      }
      get recordBytes() {
        return this.writer.recordBytes
      }
      hasRecords() {
        return this.writer.recordBytes > this.carriedBytes
      }
      takeChunk() {
        const CC = this.writer.chunkStartMs,
          FC = (0, EC.c)(),
          zC = this.writer.takeChunk(FC);
        return 0 !== this.actionBits && this.writer.writeActions(FC, this.actionBits), this.pointerLocked && this.writer.writeEvent(FC, "pointerLocked"), this.carriedBytes = this.writer.recordBytes, {
          bytes: zC,
          startMs: CC,
          endMs: FC
        }
      }
      stop() {
        for (const CC of this.unsubscribers) CC();
        this.unsubscribers = []
      }
      setPointerLocked(CC, FC) {
        CC !== this.pointerLocked && (this.pointerLocked = CC, this.writer.writeEvent(FC, CC ? "pointerLocked" : "pointerUnlocked"))
      }
      setActionBits(CC, FC) {
        CC !== this.actionBits && (this.actionBits = CC, this.writer.writeActions(Nz(FC), CC))
      }
    }
    var tz = zC(43615);
    class Jz {
      constructor(CC, FC) {
        var zC;
        this.recording = CC, this.telemetry = new iz, this.manifest = void 0, this.journal = null, this.uploader = void 0, this.video = void 0, this.stills = void 0, this.videoConfig = void 0, this.debug = void 0, this.lifetime = new AbortController, this.timers = [], this.ownFpsMonitor = void 0, this.lowFpsOpen = !1, this.pageExit = void 0, this.dom = void 0;
        const IC = FC.dryRun ? null : null !== (zC = CC.partJoiner) && void 0 !== zC ? zC : null,
          wC = null === IC ? null : (0, wF.h)(kF(IC)),
          gC = FC.dryRun ? new wz.c : new wz.d((0, DC.c)().segmentUploadUrl, {
            relay: wC
          }),
          yC = FC.dryRun ? CF(FC.platformType) : CC.videoConfig && (GC = CC.videoConfig, vC = FC.platformType, {
            ...cC[vC],
            ...GC
          });
        var GC, vC;
        const pC = (0, jF.c)(yC);
        this.videoConfig = yC && (0, jF.g)(yC), (0, sF.l)((0, jF.m)(pC) ? "video" : "dom_only", CC), this.manifest = new BC(CC.recordingId, CC.uploadToken, !FC.dryRun, {
          sendIntervalMs: this.manifestIntervalMs,
          lateFromMs: CC.expiresAtMs - 6e4,
          onSend: CC => {
            var FC;
            null === (FC = this.journal) || void 0 === FC || FC.manifestSent(CC)
          },
          onListed: CC => {
            let {
              list: FC,
              value: zC
            } = CC;
            var IC, wC;
            if ("videoSegments" === FC) null === (IC = this.video.uploads) || void 0 === IC || IC.listed(zC.sequence, null !== (wC = zC.parts) && void 0 !== wC ? wC : null);
            else if ("telemetrySegments" === FC) {
              var cC;
              null === (cC = this.journal) || void 0 === cC || cC.telemetrySettled(zC.sequence)
            } else {
              var gC;
              null === (gC = this.journal) || void 0 === gC || gC.domSettled(zC.sequence)
            }
          }
        }), !FC.dryRun && pz.c.supported && (this.journal = new pF(new pz.c, CC, this.manifest.contents, (0, DC.c)())), this.debug = LC(), this.uploader = new LF(gC, CC.uploadToken, {
          ...uF,
          maxBacklogBytes: Iz[FC.platformType],
          wait: qF
        }, {
          onUploaded: (CC, FC) => {
            var zC;
            this.debug.uploadedBytesByKind[CC.kind] = (null !== (zC = this.debug.uploadedBytesByKind[CC.kind]) && void 0 !== zC ? zC : 0) + CC.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(CC.meta, FC, CC.bytes), this.pageExit.segmentLanded()
          },
          onDropped: (CC, FC, zC) => {
            var IC;
            if (console.warn(`Session replay dropped a ${CC.kind} segment: ${FC}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === CC.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (IC = this.video.uploads) || void 0 === IC || IC.dropped(CC.meta);
            else if ("still" === CC.meta.type) this.stills.dropped(CC.meta);
            else if ("telemetry" === CC.meta.type && null !== zC) {
              var wC;
              null === (wC = this.journal) || void 0 === wC || wC.telemetrySettled(zC)
            } else if ("dom" === CC.meta.type && null !== zC) {
              var cC;
              null === (cC = this.journal) || void 0 === cC || cC.domSettled(zC)
            }
          },
          onStopped: CC => {
            this.stop(`uploads refused: ${CC}`)
          }
        }), this.stills = new yz(this.uploader, this.manifest, wC), this.pageExit = new nF({
          manifest: this.manifest,
          stills: this.stills,
          queuedUploads: () => this.uploader.queued(),
          flushTelemetry: () => {
            this.flushTelemetry()
          },
          cutPageRecording: () => {
            var CC, FC;
            null === (CC = this.dom) || void 0 === CC || CC.cut(), null === (FC = this.dom) || void 0 === FC || FC.cutAfterNextBatch()
          },
          postToWorker: CC => {
            this.video.postToWorker(CC)
          },
          writeEvent: CC => {
            this.telemetry.writeEvent(CC)
          },
          isStopped: () => this.isStopped,
          releaseJoined: () => {
            var CC;
            null === (CC = this.video.joiner) || void 0 === CC || CC.releaseAll()
          }
        }), this.video = new Fz({
          recording: CC,
          videoConfig: this.videoConfig,
          joinerAccess: IC,
          uploader: this.uploader,
          manifest: this.manifest,
          journal: this.journal,
          stills: this.stills,
          pageExit: this.pageExit,
          telemetry: this.telemetry,
          debug: this.debug,
          experiment: FC.dryRun ? {
            logStats: !0 === jC.k.getItem("replayLogStats")
          } : YC,
          platformType: FC.platformType,
          isStopped: () => this.isStopped,
          dom: () => this.dom
        }, pC);
        const nC = FC.dryRun ? FF() : CC.posthog;
        if (this.ownFpsMonitor = null === nC ? new tz.e({
            onEpisodeStarted: () => {
              this.onLowFps(!0)
            },
            onEpisodeEnded: () => {
              this.onLowFps(!1)
            }
          }) : null, kC.k.subscribe("sessionReplayLowFps", (CC => {
            let {
              low: FC
            } = CC;
            this.isStopped || this.onLowFps(FC)
          })), kC.k.subscribe("sessionReplayStayProgress", (CC => {
            !this.isStopped && this.manifest.updateCurrentStay(CC) && this.manifest.sendSoon()
          })), kC.k.subscribe("sessionReplayGameQuit", (CC => {
            let {
              reasons: FC,
              gameName: zC
            } = CC;
            FC.includes("quit_after_death") && !this.isStopped && this.manifest.flagLastGameQuitAfterDeath(zC) && this.pageExit.sendManifest()
          })), null !== FC.currentGame && (this.listStay(FC.currentGame), kC.k.sp("sessionReplayStayOpened", FC.currentGame.gameNameWithVariation)), this.start(CC.expiresAtMs), this.dom = null, null !== nC) {
          const zC = new OC(this.uploader, {
            cutsEachBatch: () => this.isStopped || this.pageExit.isHiding,
            packsNow: CC => this.isStopped || this.pageExit.isHiding || document.hidden && !CC
          }, this.journal, new bC.c, FC.dryRun ? null : new mC(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
          this.dom = zC, (0, KF.e)({
            recording: CC,
            posthog: nC,
            videoStatus: this.video.videoStatus,
            dryRun: FC.dryRun,
            timelineJournal: this.journal,
            onDomBatch: CC => {
              zC.add(CC)
            }
          })
        }
      }
      get manifestIntervalMs() {
        var CC, FC;
        return null !== (CC = null === (FC = this.videoConfig) || void 0 === FC ? void 0 : FC.manifestIntervalMs) && void 0 !== CC ? CC : 3e4
      }
      get isStopped() {
        return this.lifetime.signal.aborted
      }
      listStay(CC) {
        const {
          lobbyName: FC,
          ...zC
        } = CC;
        this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === FC ? zC : {
          ...zC,
          lobbyName: FC
        })
      }
      gameJoined(CC) {
        this.isStopped || (this.video.postToWorker({
          type: "gameJoined"
        }), this.flushTelemetry(), this.listStay(CC), kC.k.sp("sessionReplayStayOpened", CC.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
      }
      gameLeft() {
        this.isStopped || (this.video.postToWorker({
          type: "flush"
        }), this.flushTelemetry(), this.manifest.gameLeft(), this.manifest.send())
      }
      addCreatorGrant(CC, FC) {
        this.isStopped || (this.manifest.addCreatorGrant(CC, FC), this.manifest.send())
      }
      onLowFps(CC) {
        this.lowFpsOpen = CC, CC && this.manifest.flagCurrentGame("lowFps")
      }
      start(CC) {
        const FC = this.lifetime.signal;
        this.timers.push(setInterval((() => {
          this.onStateTick()
        }), 1e3), setInterval((() => {
          var CC;
          this.flushTelemetry(), null === (CC = this.dom) || void 0 === CC || CC.cutOnTimer()
        }), this.manifestIntervalMs), setTimeout((() => {
          this.stop("upload token expiring")
        }), Math.max(0, CC - Date.now() - 6e4))), this.pageExit.listen(FC), this.telemetry.attach((0, vz.b)(), (() => {
          var CC;
          null === (CC = this.video.capture) || void 0 === CC || CC.onAfterRender()
        }), (0, gC.w)(this.recording));
        for (const zC of ["error", "unhandledrejection"]) window.addEventListener(zC, (CC => {
          (0, Gz.b)(CC) && this.manifest.flagCurrentGame("hadError")
        }), {
          signal: FC
        });
        (0, jF.e)((() => {
          this.video.onCellular()
        }), FC), null !== this.journal && (0, kz.b)(FC)
      }
      stop(CC) {
        var FC, zC;
        if (!this.isStopped) {
          console.warn(`Session replay stopped recording: ${CC}`), this.debug.stoppedReason = CC, this.lifetime.abort();
          for (const CC of this.timers) clearTimeout(CC);
          this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, KF.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (FC = this.dom) || void 0 === FC || FC.cut(), null === (zC = this.dom) || void 0 === zC || zC.close(), this.video.endVideo(), this.manifest.send(), (0, sF.l)("events_only", this.recording)
        }
      }
      onStateTick() {
        var CC, FC;
        const zC = this.video.canvasWatch.check();
        if (null === zC) return;
        const {
          cssSize: IC
        } = this.video.canvasWatch, wC = (0, yC.e)();
        this.telemetry.writeState({
          canvas: null !== (CC = zC.backing) && void 0 !== CC ? CC : zC.canvas,
          cssWidth: IC.width,
          cssHeight: IC.height,
          renderer: zC.renderer,
          pingMs: wC,
          qualityLevel: this.video.qualityLevel
        }, document.hidden), this.telemetry.recordBytes >= zz && this.flushTelemetry();
        const cC = this.telemetry.sampleFps(),
          gC = document.hidden ? null : cC;
        if (null === (FC = this.ownFpsMonitor) || void 0 === FC || FC.addSample(gC, Date.now()), document.hidden || this.video.postToWorker({
            type: "health",
            gameFps: gC,
            pingMs: wC
          }), null !== this.video.capture) {
          const {
            averageMs: CC,
            fps: FC,
            grabPath: zC
          } = this.video.capture.frameCost;
          this.debug.captureFrameCost = {
            averageMs: CC,
            budgetFps: FC,
            grabPath: zC
          }
        }
      }
      onSegmentUploaded(CC, FC, zC) {
        var IC;
        if ("video" === CC.type) null === (IC = this.video.uploads) || void 0 === IC || IC.landed(CC, FC);
        else if ("still" === CC.type) this.stills.landed(CC);
        else if ("dom" === CC.type) {
          var wC;
          null === (wC = this.journal) || void 0 === wC || wC.domLanded(FC, CC.chunk), this.manifest.addDomSegment({
            sequence: FC,
            ...CC.chunk
          })
        } else {
          var cC;
          null === (cC = this.journal) || void 0 === cC || cC.telemetryLanded(FC, zC, CC.startMs, CC.endMs), this.manifest.addTelemetrySegment(FC, CC.startMs, CC.endMs)
        }
      }
      flushTelemetry() {
        if (!this.telemetry.hasRecords()) return;
        const {
          bytes: CC,
          startMs: FC,
          endMs: zC
        } = this.telemetry.takeChunk(), IC = this.uploader.enqueue({
          kind: "telemetry",
          contentType: "application/octet-stream",
          bytes: CC,
          meta: {
            type: "telemetry",
            startMs: FC,
            endMs: zC
          }
        });
        var wC;
        null !== IC && (null === (wC = this.journal) || void 0 === wC || wC.telemetryQueued(IC, CC, FC, zC));
        this.debug.uploadBacklogBytes = this.uploader.backlogBytes
      }
    }
  },
  40012: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => wC,
      j: () => yC,
      n: () => cC,
      o: () => gC
    });
    const IC = 4194304,
      wC = 16777216,
      cC = 25,
      gC = 4096,
      yC = 8192
  },
  40006: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => cC,
      d: () => kC,
      g: () => wC,
      h: () => yC,
      l: () => gC,
      o: () => vC,
      r: () => GC,
      v: () => pC
    });
    var IC = zC(40012);
    const wC = "/v1/part",
      cC = "/v1/finish",
      gC = "/v1/release",
      yC = "/v1/relay",
      kC = IC.e,
      GC = 6e4,
      vC = 15e3;

    function pC(CC) {
      return Math.ceil(CC / 16384 * 1e3)
    }
  },
  10549: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => RC,
      e: () => OC
    });
    var IC = zC(10555);
    const wC = 827609666,
      cC = 2,
      gC = 1,
      yC = 13,
      kC = 1,
      GC = 2,
      vC = 3,
      pC = 4,
      nC = 5,
      MC = 7,
      NC = 19,
      iC = 6,
      tC = 7,
      JC = 7,
      fC = 1,
      UC = 2,
      SC = 4,
      PC = 65535,
      WC = 10,
      VC = ["unknown", "webgl1", "webgl2", "webgpu", "rust_webgl1", "rust_webgl2", "rust_webgpu"],
      aC = ["none", "contextLost", "contextRestored", "canvasSwapped", "videoSegmentDropped", "qualityChanged", "captureFailed", "hidden", "visible", "pointerLocked", "pointerUnlocked"];

    function HC(CC) {
      return Math.max(0, Math.min(PC, Math.round(CC)))
    }
    class RC {
      constructor(CC) {
        this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(CC)
      }
      get chunkStartMs() {
        return this.baseEpochMs
      }
      get recordBytes() {
        return this.length - yC
      }
      writeFrame(CC, FC) {
        this.reserve(MC);
        const zC = this.view,
          IC = this.length;
        zC.setUint8(IC, kC), zC.setUint32(IC + 1, this.timeUnits(CC), !0), zC.setUint16(IC + 5, HC(100 * FC), !0), this.length += MC
      }
      writeState(CC, FC) {
        this.reserve(NC);
        const zC = this.view,
          IC = this.length;
        zC.setUint8(IC, GC), zC.setUint32(IC + 1, this.timeUnits(CC), !0), zC.setUint16(IC + 5, HC(FC.backingWidth), !0), zC.setUint16(IC + 7, HC(FC.backingHeight), !0), zC.setUint16(IC + 9, HC(FC.cssWidth), !0), zC.setUint16(IC + 11, HC(FC.cssHeight), !0), zC.setUint16(IC + 13, HC(100 * FC.devicePixelRatio), !0), zC.setUint8(IC + 15, VC.indexOf(FC.renderer)), zC.setUint16(IC + 16, null === FC.pingMs ? PC : HC(Math.min(FC.pingMs, PC - 1)), !0), zC.setUint8(IC + 18, (FC.hidden ? 1 : 0) | (7 & FC.qualityLevel) << 1), this.length += NC
      }
      writeEvent(CC, FC) {
        this.reserve(iC);
        const zC = this.length;
        this.view.setUint8(zC, vC), this.view.setUint32(zC + 1, this.timeUnits(CC), !0), this.view.setUint8(zC + 5, aC.indexOf(FC)), this.length += iC
      }
      writeActions(CC, FC) {
        this.reserve(tC);
        const zC = this.length;
        this.view.setUint8(zC, pC), this.view.setUint32(zC + 1, this.timeUnits(CC), !0), this.view.setUint16(zC + 5, FC, !0), this.length += tC
      }
      writeKey(CC, FC, zC, IC, wC) {
        this.reserve(JC);
        const cC = this.length;
        this.view.setUint8(cC, nC), this.view.setUint32(cC + 1, this.timeUnits(CC), !0), this.view.setUint8(cC + 5, FC), this.view.setUint8(cC + 6, (zC ? fC : 0) | (IC ? UC : 0) | (wC ? SC : 0)), this.length += JC
      }
      takeChunk(CC) {
        const FC = this.buffer.slice(0, this.length);
        return this.startChunk(CC), FC
      }
      startChunk(CC) {
        this.baseEpochMs = CC, this.view.setUint32(0, wC, !0), this.view.setUint8(4, cC), this.view.setFloat64(5, CC, !0), this.length = yC
      }
      timeUnits(CC) {
        return Math.max(0, Math.round((CC - this.baseEpochMs) * WC))
      }
      reserve(CC) {
        if (this.length + CC <= this.buffer.byteLength) return;
        const FC = new ArrayBuffer(2 * this.buffer.byteLength);
        new Uint8Array(FC).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = FC, this.view = new DataView(FC)
      }
    }

    function OC(CC) {
      const FC = new DataView(CC),
        zC = CC.byteLength < yC ? 0 : FC.getUint8(4);
      if (zC < gC || zC > cC || FC.getUint32(0, !0) !== wC) throw new Error(`Not a version ${gC}-${cC} replay telemetry chunk`);
      const HC = FC.getFloat64(5, !0),
        RC = {
          baseEpochMs: HC,
          inputRecorded: zC >= 2,
          frames: [],
          states: [],
          events: [],
          actions: [],
          keys: []
        },
        OC = CC => HC + FC.getUint32(CC, !0) / WC;
      let bC = yC;
      for (; bC < CC.byteLength;) {
        const CC = FC.getUint8(bC);
        if (CC === kC) RC.frames.push({
          atMs: OC(bC + 1),
          cpuFrameMs: FC.getUint16(bC + 5, !0) / 100
        }), bC += MC;
        else if (CC === GC) {
          var xC;
          const CC = FC.getUint16(bC + 16, !0),
            zC = FC.getUint8(bC + 18);
          RC.states.push({
            atMs: OC(bC + 1),
            backingWidth: FC.getUint16(bC + 5, !0),
            backingHeight: FC.getUint16(bC + 7, !0),
            cssWidth: FC.getUint16(bC + 9, !0),
            cssHeight: FC.getUint16(bC + 11, !0),
            devicePixelRatio: FC.getUint16(bC + 13, !0) / 100,
            renderer: null !== (xC = VC[FC.getUint8(bC + 15)]) && void 0 !== xC ? xC : "unknown",
            pingMs: CC === PC ? null : CC,
            hidden: 1 === (1 & zC),
            qualityLevel: zC >> 1 & 7
          }), bC += NC
        } else if (CC === vC) {
          var ZC;
          RC.events.push({
            atMs: OC(bC + 1),
            event: null !== (ZC = aC[FC.getUint8(bC + 5)]) && void 0 !== ZC ? ZC : "none"
          }), bC += iC
        } else if (CC === pC && RC.inputRecorded) RC.actions.push({
          atMs: OC(bC + 1),
          bits: FC.getUint16(bC + 5, !0)
        }), bC += tC;
        else {
          if (CC !== nC || !RC.inputRecorded) throw new Error(`Unknown replay telemetry record type ${CC} at byte ${bC}`);
          {
            var EC;
            const CC = FC.getUint8(bC + 6);
            RC.keys.push({
              atMs: OC(bC + 1),
              code: null !== (EC = IC.e[FC.getUint8(bC + 5)]) && void 0 !== EC ? EC : IC.e[0],
              down: 0 !== (CC & fC),
              bound: 0 !== (CC & UC),
              inPlay: 0 !== (CC & SC)
            }), bC += JC
          }
        }
      }
      return RC
    }
  },
  42269: CC => {
    CC.exports = function(CC, FC, zC, IC) {
      var wC = self || window;
      try {
        try {
          var cC;
          try {
            cC = new wC.Blob([CC])
          } catch (GC) {
            (cC = new(wC.BlobBuilder || wC.WebKitBlobBuilder || wC.MozBlobBuilder || wC.MSBlobBuilder)).append(CC), cC = cC.getBlob()
          }
          var gC = wC.URL || wC.webkitURL,
            yC = gC.createObjectURL(cC),
            kC = new wC[FC](yC, zC);
          return gC.revokeObjectURL(yC), kC
        } catch (GC) {
          return new wC[FC]("data:application/javascript,".concat(encodeURIComponent(CC)), zC)
        }
      } catch (GC) {
        if (!IC) throw Error("Inline worker is not supported");
        return new wC[FC](IC, zC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);