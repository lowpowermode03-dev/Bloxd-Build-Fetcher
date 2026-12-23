export const id = 73;
export const ids = [73];
export const modules = {
  42861: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      recoverReplayTails: () => EV
    });
    var kV = FV(42754),
      iV = FV(36),
      lV = FV(42742),
      fV = FV(42730),
      KV = FV(42749),
      yV = FV(1591);
    const IV = 35e3;
    async function dV(VV, GV, FV) {
      const kV = {
          token: VV.token,
          sequence: GV
        },
        iV = (0, yV.w)(IV),
        lV = void 0 === FV ? iV : (0, yV.m)([FV, iV]);
      let fV = !1;
      try {
        const GV = await fetch(VV.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(kV),
          signal: lV
        });
        if (503 === GV.status) {
          const {
            reason: VV
          } = await GV.json();
          fV = "release_retrying" === VV || "shutting_down" === VV
        }
        if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
        const FV = await GV.json();
        return "stored" === FV.outcome ? FV.stored : null
      } catch (KV) {
        if (lV.aborted || fV) throw KV;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${GV}; uploading it from the journal.`, KV), null
      }
    }
    var XV = FV(42770),
      MV = FV(42824),
      LV = FV(7312),
      jV = FV(42855);
    var RV = FV(42774);
    async function eV(VV, GV, FV) {
      if (!VV.mayStartUpload()) return "retryLater";
      const {
        kind: kV,
        sequence: iV,
        contentType: lV
      } = FV;
      let fV;
      try {
        fV = await FV.bytes()
      } catch (KV) {
        return console.warn(`Session replay couldn't mux late ${kV} segment ${iV}; skipping it.`, KV), "refused"
      }
      try {
        const FV = VV.transportFor(GV),
          KV = await FV.requestPutUrl({
            uploadToken: GV.uploadToken,
            kind: kV,
            sequence: iV,
            contentType: lV,
            byteLength: fV.byteLength,
            late: !0
          });
        return "rejected" in KV ? (console.warn(`Session replay late ${kV} segment ${iV} refused: ${KV.reason}`), KV.retryable ? "retryLater" : "refused") : (await FV.put(KV.uploadUrl, fV, lV, KV.ifNoneMatch), "uploaded")
      } catch (KV) {
        return console.warn(`Session replay late ${kV} segment ${iV} upload failed; trying again later.`, KV), "retryLater"
      }
    }
    async function gV(VV, GV, FV) {
      var kV;
      const iV = VV.nowMs(),
        lV = (null !== (kV = FV.domSegments) && void 0 !== kV ? kV : []).filter((VV => VV.endMs <= iV));
      for (const fV of [...FV.videoSegments, ...FV.telemetrySegments, ...lV]) FV.endedAtMs = Math.max(FV.endedAtMs, fV.endMs);
      for (const fV of (0, RV.e)({
          uploadToken: GV.uploadToken,
          manifest: FV,
          creatorGrants: [],
          late: !0
        })) {
        const FV = await VV.postManifest(GV, fV);
        if ("uploaded" !== FV) return FV
      }
      return "uploaded"
    }
    var YV = FV(42870),
      wV = FV(42889),
      oV = FV(42951),
      OV = FV(42976),
      tV = FV(42959);
    class qV {
      constructor(VV, GV, FV, kV, iV) {
        this.frameDurationS = FV, this.onFragment = iV, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = GV, this.lastTimestampUs = GV;
        const lV = VV => {
          this.boxes.push(VV)
        };
        this.output = new YV.d({
          format: new wV.h({
            fastStart: "fragmented",
            minimumFragmentDuration: kV,
            onFtyp: lV,
            onMoov: lV,
            onMoof: lV,
            onMdat: VV => {
              lV(VV), this.fragmentDone()
            }
          }),
          target: new oV.f
        }), this.source = new OV.i(VV), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(VV, GV) {
        const FV = new Uint8Array(VV.byteLength);
        VV.copyTo(FV), this.addData(FV, VV.type, VV.timestamp, GV)
      }
      addData(VV, GV, FV, kV) {
        const iV = new tV.d(VV, GV, (FV - this.firstTimestampUs) / 1e6, this.frameDurationS),
          lV = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, FV), this.pending = this.pending.then((() => (this.addingTimestampUs = FV, this.source.add(iV, lV ? {
          decoderConfig: kV
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var VV;
        const GV = AV(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: GV,
          endUs: null !== (VV = this.addingTimestampUs) && void 0 !== VV ? VV : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function AV(VV) {
      const GV = new Uint8Array(VV.reduce(((VV, GV) => VV + GV.byteLength), 0));
      let FV = 0;
      for (const kV of VV) GV.set(kV, FV), FV += kV.byteLength;
      return GV
    }
    FV(42744);

    function TV(VV, GV, FV, kV) {
      const iV = VV / 1e3 + FV;
      return {
        startMs: iV,
        endMs: iV + GV / 1e3 + 1e3 / kV
      }
    }
    const cV = 2,
      pV = 18e5;

    function aV(VV, GV) {
      const FV = GV[GV.length - 1].timestampUs - VV.firstTimestampUs,
        {
          startMs: kV,
          endMs: iV
        } = TV(VV.firstTimestampUs, FV, VV.epochOffsetMs, VV.fps);
      return {
        startMs: Math.round(kV),
        endMs: Math.round(iV),
        width: VV.width,
        height: VV.height,
        codec: VV.codec
      }
    }
    async function BV(VV, GV) {
      const FV = [],
        kV = new qV(VV.containerCodec, VV.firstTimestampUs, 1 / VV.fps, cV, (VV => {
          let {
            bytes: GV
          } = VV;
          FV.push(GV)
        }));
      for (const iV of GV) kV.addData(iV.data, iV.key ? "key" : "delta", iV.timestampUs, VV.decoderConfig);
      return await kV.finish(), AV(FV).buffer
    }

    function mV(VV, GV, FV) {
      var kV;
      const iV = null === (kV = VV.videoProgress) || void 0 === kV ? void 0 : kV.find((VV => VV.segmentId === GV));
      return void 0 !== iV && (null === FV || iV.partsLanded > FV.partsLanded) ? iV : FV
    }
    const DV = 6e5;
    async function CV(VV, GV) {
      const FV = {
        recordingId: GV.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (VV.nowMs() > VV.lateUploadUntilMs(GV) - DV) return {
        ...FV,
        outcome: "expired"
      };
      const kV = new Set;
      let iV;
      try {
        iV = await async function(VV, GV, FV, kV) {
          const {
            partJoiner: iV
          } = GV;
          if (void 0 === iV) return FV;
          const lV = VV.nowMs() > GV.manifest.endedAtMs + pV,
            fV = new Map;
          for (const {
              header: yV,
              sequence: IV,
              progress: dV
            }
            of FV.video)
            if (null !== IV && null === mV(GV, yV.segmentId, dV)) {
              let GV;
              try {
                GV = await VV.releaseJoined(iV, IV)
              } catch (KV) {
                if (!lV) {
                  kV.add(yV.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${IV} in time; uploading it from the journal.`, KV), GV = null
              }
              null !== GV && fV.set(yV.segmentId, GV)
            } return {
            ...FV,
            joined: fV
          }
        }(VV, GV, await VV.store.read(GV), kV)
      } catch (OV) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${GV.recordingId}; trying again later.`, OV), {
          ...FV,
          outcome: "retryLater"
        }
      }
      const lV = [],
        fV = {
          ...GV.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...iV.dom.length + iV.domTails.length > 0 ? {
            domSegments: lV
          } : {}
        },
        KV = () => fV.videoSegments.length + fV.telemetrySegments.length + lV.length > 0,
        yV = function(VV, GV) {
          let FV = VV.video.reduce(((VV, GV) => {
            let {
              sequence: FV
            } = GV;
            return null === FV ? VV : Math.max(VV, FV + 1)
          }), GV.nextVideoSequence);
          return {
            segments: [...VV.video].sort(((VV, GV) => VV.header.segmentId - GV.header.segmentId)).map((kV => {
              var iV, lV, fV;
              let {
                header: KV,
                sequence: yV,
                progress: IV,
                chunks: dV
              } = kV;
              const XV = mV(GV, KV.segmentId, IV),
                MV = null === (iV = VV.joined) || void 0 === iV ? void 0 : iV.get(KV.segmentId),
                LV = null !== yV && void 0 !== MV ? {
                  sequence: yV,
                  ...MV.meta
                } : null !== yV && null !== XV ? {
                  sequence: yV,
                  ...XV.meta,
                  startMs: Math.round(XV.meta.startMs),
                  endMs: Math.round(XV.meta.endMs),
                  parts: XV.partsLanded
                } : null,
                jV = null !== (lV = null !== (fV = null === MV || void 0 === MV ? void 0 : MV.completeUntilUs) && void 0 !== fV ? fV : null === XV || void 0 === XV ? void 0 : XV.completeUntilUs) && void 0 !== lV ? lV : null,
                RV = function(VV) {
                  const GV = [...VV].sort(((VV, GV) => VV.index - GV.index)),
                    FV = [];
                  for (const kV of GV) {
                    if (0 === FV.length ? !kV.key : kV.index !== FV[0].index + FV.length) break;
                    FV.push(kV)
                  }
                  return FV
                }(null === jV ? dV : dV.filter((VV => VV.timestampUs >= jV))),
                eV = 0 === RV.length ? null : {
                  sequence: FV++,
                  header: {
                    ...KV,
                    firstTimestampUs: RV[0].timestampUs
                  },
                  chunks: RV
                };
              return {
                segmentId: KV.segmentId,
                landed: LV,
                tail: eV
              }
            })),
            nextSequence: FV
          }
        }(iV, GV),
        IV = function(VV, GV) {
          var FV;
          let kV = VV.dom.reduce(((VV, GV) => {
            let {
              sequence: FV
            } = GV;
            return Math.max(VV, FV + 1)
          }), null !== (FV = GV.nextDomSequence) && void 0 !== FV ? FV : 0);
          const iV = [...VV.domTails].sort(((VV, GV) => VV.chunkIndex - GV.chunkIndex || VV.fromChar - GV.fromChar)),
            lV = [];
          for (const fV of iV) {
            const VV = lV[lV.length - 1],
              GV = (null === VV || void 0 === VV ? void 0 : VV.chunkIndex) === fV.chunkIndex;
            fV.fromChar === (GV ? VV.text.length : 0) && (GV ? (VV.text += fV.text, VV.last = fV) : lV.push({
              chunkIndex: fV.chunkIndex,
              sequence: kV++,
              text: fV.text,
              last: fV
            }))
          }
          return {
            tails: lV,
            nextSequence: kV
          }
        }(iV, GV),
        dV = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let XV = !1;
      const MV = async () => {
        if (0 !== dV.timelineUuids.length) try {
          await VV.store.forgetSent(GV, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: dV.timelineUuids
          })
        } catch (OV) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${GV.recordingId} from its journal.`, OV)
        }
      }, LV = async iV => {
        let lV = !1;
        if (KV()) {
          const KV = await gV(VV, GV, fV);
          if ("retryLater" === iV && "uploaded" === KV) {
            lV = !0;
            try {
              var XV;
              const FV = IV.tails.find((VV => {
                  let {
                    chunkIndex: GV
                  } = VV;
                  return !dV.domTailChunks.includes(GV)
                })),
                kV = null !== (XV = null === FV || void 0 === FV ? void 0 : FV.sequence) && void 0 !== XV ? XV : IV.nextSequence;
              await VV.store.forgetSent({
                ...GV,
                nextVideoSequence: yV.nextSequence,
                nextDomSequence: kV
              }, dV)
            } catch (OV) {
              console.warn(`Session replay couldn't drop what it sent of ${GV.recordingId} from its journal.`, OV)
            }
          }
          if ("refused" === KV && kV.size > 0) return {
            ...FV,
            outcome: "refused"
          }
        }
        return "retryLater" !== iV || lV || await MV(), {
          ...FV,
          outcome: iV
        }
      };
      for (const {
          segmentId: jV,
          landed: gV,
          tail: tV
        }
        of yV.segments)
        if (!kV.has(jV)) {
          if (null !== gV && fV.videoSegments.push(gV), null !== tV) {
            const kV = await eV(VV, GV, {
              kind: "video",
              sequence: tV.sequence,
              contentType: "video/mp4",
              bytes: () => VV.mux(tV.header, tV.chunks)
            });
            if ("retryLater" === kV) return await LV(kV);
            "refused" === kV ? XV = !0 : (fV.videoSegments.push({
              sequence: tV.sequence,
              ...aV(tV.header, tV.chunks)
            }), FV.videoSegments++)
          }
          dV.videoSegmentIds.push(jV)
        } const RV = [...iV.telemetry].sort(((VV, GV) => VV.sequence - GV.sequence));
      for (const jV of RV) {
        const kV = jV.landed ? "uploaded" : await eV(VV, GV, {
          kind: "telemetry",
          sequence: jV.sequence,
          contentType: "application/octet-stream",
          bytes: async () => jV.bytes
        });
        if ("retryLater" === kV) return await LV(kV);
        dV.telemetrySequences.push(jV.sequence), "refused" !== kV ? (fV.telemetrySegments.push({
          sequence: jV.sequence,
          startMs: Math.round(jV.startMs),
          endMs: Math.round(jV.endMs)
        }), FV.telemetrySegments++) : XV = !0
      }
      const YV = [...iV.dom].sort(((VV, GV) => VV.sequence - GV.sequence));
      for (const {
          sequence: jV,
          chunk: gV,
          bytes: tV
        }
        of YV) {
        const kV = null === tV ? "uploaded" : await eV(VV, GV, {
          kind: "dom",
          sequence: jV,
          contentType: "application/octet-stream",
          bytes: async () => tV
        });
        if ("retryLater" === kV) return await LV(kV);
        dV.domSequences.push(jV), lV.push({
          sequence: jV,
          ...gV
        }), "uploaded" === kV && FV.domSegments++
      }
      for (const {
          chunkIndex: jV,
          sequence: gV,
          text: tV,
          last: qV
        }
        of IV.tails) {
        let kV;
        const iV = await eV(VV, GV, {
          kind: "dom",
          sequence: gV,
          contentType: "application/octet-stream",
          bytes: async () => (kV = await VV.packDom(tV), kV.bytes.buffer)
        });
        if ("retryLater" === iV) return await LV(iV);
        if (dV.domTailChunks.push(jV), "refused" === iV) {
          XV = !0;
          continue
        }
        const {
          bytes: fV,
          inflatedBytes: KV
        } = kV, {
          startMs: yV,
          endMs: IV,
          summary: MV
        } = qV;
        lV.push({
          sequence: gV,
          startMs: yV,
          endMs: IV,
          byteLength: fV.byteLength,
          summary: {
            ...MV,
            size: KV
          }
        }), FV.domSegments++
      }
      const wV = await async function(VV, GV, FV, kV) {
        var iV;
        const lV = null === (iV = GV.endpoints) || void 0 === iV ? void 0 : iV.timeline;
        let fV = 0;
        if (void 0 === lV || 0 === FV.timeline.length) return {
          outcome: "done",
          sentEvents: fV
        };
        const KV = [...FV.timeline].sort(((VV, GV) => VV.event.timestampMs - GV.event.timestampMs)).map((VV => {
            let {
              event: GV
            } = VV;
            return GV
          })),
          yV = (0, jV.j)(GV.uploadToken, KV, lV, VV.nowMs());
        for (const [IV, dV] of yV.entries()) {
          if (!VV.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: fV
          };
          const GV = await VV.postTimeline(lV.url, {
            ...dV,
            sentAtMs: VV.nowMs()
          });
          if ("retryLater" === GV) return {
            outcome: GV,
            sentEvents: fV
          };
          if ("refused" === GV) {
            for (const {
                uuid: VV
              }
              of yV.slice(IV).flatMap((VV => VV.events))) kV.timelineUuids.push(VV);
            return {
              outcome: "done",
              sentEvents: fV
            }
          }
          for (const {
              uuid: VV
            }
            of dV.events) kV.timelineUuids.push(VV);
          "uploaded" === GV && (fV += dV.events.length)
        }
        return {
          outcome: "done",
          sentEvents: fV
        }
      }(VV, GV, iV, dV);
      if (FV.timelineEvents = wV.sentEvents, kV.size > 0 || "retryLater" === wV.outcome) return await LV("retryLater");
      if (!KV()) return XV ? {
        ...FV,
        outcome: "refused"
      } : wV.sentEvents > 0 ? {
        ...FV,
        outcome: "uploaded"
      } : FV;
      const oV = await gV(VV, GV, fV);
      return "retryLater" === oV && await MV(), {
        ...FV,
        outcome: oV
      }
    }
    var UV = FV(42778),
      JV = FV(42791);
    async function EV() {
      const VV = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!MV.b.supported || void 0 === VV) return;
      const GV = new MV.b,
        FV = new UV.e,
        yV = new lV.c,
        IV = await async function(VV) {
          const GV = [];
          for (const kV of await VV.store.listRecordings()) {
            let iV = {
              recordingId: kV.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await VV.withLock(kV.recordingId, (async () => {
                const GV = (await VV.store.listRecordings()).find((VV => {
                  let {
                    recordingId: GV
                  } = VV;
                  return GV === kV.recordingId
                }));
                if (void 0 !== GV) {
                  try {
                    iV = await CV(VV, GV)
                  } catch (FV) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${kV.recordingId}; forgetting it.`, FV), iV = {
                      ...iV,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== iV.outcome && await VV.store.deleteRecording(kV.recordingId)
                } else iV = {
                  ...iV,
                  outcome: "nothing"
                }
              }))
            } catch (FV) {
              console.warn(`Session replay couldn't forget ${kV.recordingId}'s journal.`, FV)
            }
            GV.push(iV)
          }
          return GV
        }({
          store: GV,
          transportFor: VV => {
            var GV;
            return new JV.f((null !== (GV = VV.endpoints) && void 0 !== GV ? GV : (0, KV.b)()).segmentUploadUrl, {
              relay: FV.for(VV)
            })
          },
          postManifest: (VV, GV) => {
            var FV;
            return (0, XV.d)((null !== (FV = VV.endpoints) && void 0 !== FV ? FV : (0, KV.b)()).manifestUrl, GV)
          },
          withLock: async (GV, FV) => {
            await VV.request((0, LV.q)(GV), {
              ifAvailable: !0
            }, (async VV => {
              null !== VV && await FV()
            }))
          },
          postTimeline: jV.e,
          mux: BV,
          packDom: VV => yV.pack(VV).catch((() => (0, fV.c)(VV))),
          releaseJoined: dV,
          nowMs: Date.now,
          lateUploadUntilMs: VV => {
            var GV;
            return null !== (GV = VV.lateUploadUntilMs) && void 0 !== GV ? GV : VV.expiresAtMs + kV.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          yV.close()
        }));
      for (const kV of IV) "live" !== kV.outcome && console.info(`Session replay: ${kV.outcome} what an earlier page load left of ${kV.recordingId} (${kV.videoSegments} video, ${kV.telemetrySegments} telemetry, ${kV.domSegments} page recording, ${kV.timelineEvents} timeline events).`);
      0 === (await GV.listRecordings()).length && iV.j.removeItem(LV.i)
    }
  },
  42855: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => KV,
      j: () => fV
    });
    var kV = FV(42766),
      iV = FV(1591);
    const lV = 3e4;

    function fV(VV, GV, FV, iV) {
      const lV = (0, kV.h)(JSON.stringify({
          uploadToken: VV,
          sentAtMs: iV,
          events: []
        })),
        fV = [];
      let KV = [],
        yV = lV;
      for (const IV of GV) {
        const GV = (0, kV.h)(JSON.stringify(IV)) + 1;
        KV.length > 0 && (KV.length >= FV.maxEvents || yV + GV > FV.maxBodyBytes) && (fV.push({
          uploadToken: VV,
          sentAtMs: iV,
          events: KV
        }), KV = [], yV = lV), KV.push(IV), yV += GV
      }
      return KV.length > 0 && fV.push({
        uploadToken: VV,
        sentAtMs: iV,
        events: KV
      }), fV
    }
    async function KV(VV) {
      if (!VV.ok) return {
        outcome: 408 === VV.status || 429 === VV.status || VV.status >= 500 ? "retryLater" : "dropped"
      };
      const GV = await VV.json();
      return "rejected" in GV ? {
        outcome: GV.retryable ? "retryLater" : "refused",
        reason: GV.reason
      } : {
        outcome: "sent"
      }
    }
    async function yV(VV, GV, FV) {
      const kV = (0, iV.w)(lV);
      try {
        const lV = await fetch(VV, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(GV),
            signal: void 0 === FV ? kV : (0, iV.m)([kV, FV])
          }),
          {
            outcome: fV,
            reason: yV
          } = await KV(lV);
        return "refused" === fV || "dropped" === fV ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==yV&&void 0!==yV?yV:lV.status}`), fV) : "sent" === fV ? "uploaded" : "retryLater"
      } catch (fV) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", fV), "retryLater"
      }
    }
  },
  42956: () => {}
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);