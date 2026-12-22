export const id = 73;
export const ids = [73];
export const modules = {
  42878: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      recoverReplayTails: () => ZI
    });
    var AI = eI(42783),
      XI = eI(42),
      aI = eI(42772),
      KI = eI(42750),
      SI = eI(42778),
      fI = eI(1464);
    const GI = 35e3;
    async function uI(II, LI, eI) {
      const AI = {
          token: II.token,
          sequence: LI
        },
        XI = (0, fI.t)(GI),
        aI = void 0 === eI ? XI : (0, fI.o)([eI, XI]);
      let KI = !1;
      try {
        const LI = await fetch(II.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(AI),
          signal: aI
        });
        if (503 === LI.status) {
          const {
            reason: II
          } = await LI.json();
          KI = "release_retrying" === II || "shutting_down" === II
        }
        if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
        const eI = await LI.json();
        return "stored" === eI.outcome ? eI.stored : null
      } catch (SI) {
        if (aI.aborted || KI) throw SI;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${LI}; uploading it from the journal.`, SI), null
      }
    }
    var yI = eI(42802),
      TI = eI(42848),
      HI = eI(7120),
      vI = eI(42874);
    var cI = eI(42805);
    async function JI(II, LI, eI) {
      if (!II.mayStartUpload()) return "retryLater";
      const {
        kind: AI,
        sequence: XI,
        contentType: aI
      } = eI;
      let KI;
      try {
        KI = await eI.bytes()
      } catch (SI) {
        return console.warn(`Session replay couldn't mux late ${AI} segment ${XI}; skipping it.`, SI), "refused"
      }
      try {
        const eI = II.transportFor(LI),
          SI = await eI.requestPutUrl({
            uploadToken: LI.uploadToken,
            kind: AI,
            sequence: XI,
            contentType: aI,
            byteLength: KI.byteLength,
            late: !0
          });
        return "rejected" in SI ? (console.warn(`Session replay late ${AI} segment ${XI} refused: ${SI.reason}`), SI.retryable ? "retryLater" : "refused") : (await eI.put(SI.uploadUrl, KI, aI, SI.ifNoneMatch), "uploaded")
      } catch (SI) {
        return console.warn(`Session replay late ${AI} segment ${XI} upload failed; trying again later.`, SI), "retryLater"
      }
    }
    async function BI(II, LI, eI) {
      var AI;
      const XI = II.nowMs(),
        aI = (null !== (AI = eI.domSegments) && void 0 !== AI ? AI : []).filter((II => II.endMs <= XI));
      for (const KI of [...eI.videoSegments, ...eI.telemetrySegments, ...aI]) eI.endedAtMs = Math.max(eI.endedAtMs, KI.endMs);
      for (const KI of (0, cI.f)({
          uploadToken: LI.uploadToken,
          manifest: eI,
          creatorGrants: [],
          late: !0
        })) {
        const eI = await II.postManifest(LI, KI);
        if ("uploaded" !== eI) return eI
      }
      return "uploaded"
    }
    var hI = eI(42884),
      pI = eI(42904),
      zI = eI(42945),
      dI = eI(42969),
      CI = eI(42959);
    class wI {
      constructor(II, LI, eI, AI, XI) {
        this.frameDurationS = eI, this.onFragment = XI, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = LI, this.lastTimestampUs = LI;
        const aI = II => {
          this.boxes.push(II)
        };
        this.output = new hI.d({
          format: new pI.f({
            fastStart: "fragmented",
            minimumFragmentDuration: AI,
            onFtyp: aI,
            onMoov: aI,
            onMoof: aI,
            onMdat: II => {
              aI(II), this.fragmentDone()
            }
          }),
          target: new zI.h
        }), this.source = new dI.k(II), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(II, LI) {
        const eI = new Uint8Array(II.byteLength);
        II.copyTo(eI), this.addData(eI, II.type, II.timestamp, LI)
      }
      addData(II, LI, eI, AI) {
        const XI = new CI.d(II, LI, (eI - this.firstTimestampUs) / 1e6, this.frameDurationS),
          aI = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, eI), this.pending = this.pending.then((() => (this.addingTimestampUs = eI, this.source.add(XI, aI ? {
          decoderConfig: AI
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var II;
        const LI = mI(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: LI,
          endUs: null !== (II = this.addingTimestampUs) && void 0 !== II ? II : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function mI(II) {
      const LI = new Uint8Array(II.reduce(((II, LI) => II + LI.byteLength), 0));
      let eI = 0;
      for (const AI of II) LI.set(AI, eI), eI += AI.byteLength;
      return LI
    }
    eI(42774);

    function UI(II, LI, eI, AI) {
      const XI = II / 1e3 + eI;
      return {
        startMs: XI,
        endMs: XI + LI / 1e3 + 1e3 / AI
      }
    }
    const sI = 2,
      WI = 18e5;

    function FI(II, LI) {
      const eI = LI[LI.length - 1].timestampUs - II.firstTimestampUs,
        {
          startMs: AI,
          endMs: XI
        } = UI(II.firstTimestampUs, eI, II.epochOffsetMs, II.fps);
      return {
        startMs: Math.round(AI),
        endMs: Math.round(XI),
        width: II.width,
        height: II.height,
        codec: II.codec
      }
    }
    async function lI(II, LI) {
      const eI = [],
        AI = new wI(II.containerCodec, II.firstTimestampUs, 1 / II.fps, sI, (II => {
          let {
            bytes: LI
          } = II;
          eI.push(LI)
        }));
      for (const XI of LI) AI.addData(XI.data, XI.key ? "key" : "delta", XI.timestampUs, II.decoderConfig);
      return await AI.finish(), mI(eI).buffer
    }

    function nI(II, LI, eI) {
      var AI;
      const XI = null === (AI = II.videoProgress) || void 0 === AI ? void 0 : AI.find((II => II.segmentId === LI));
      return void 0 !== XI && (null === eI || XI.partsLanded > eI.partsLanded) ? XI : eI
    }
    const DI = 6e5;
    async function OI(II, LI) {
      const eI = {
        recordingId: LI.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (II.nowMs() > II.lateUploadUntilMs(LI) - DI) return {
        ...eI,
        outcome: "expired"
      };
      const AI = new Set;
      let XI;
      try {
        XI = await async function(II, LI, eI, AI) {
          const {
            partJoiner: XI
          } = LI;
          if (void 0 === XI) return eI;
          const aI = II.nowMs() > LI.manifest.endedAtMs + WI,
            KI = new Map;
          for (const {
              header: fI,
              sequence: GI,
              progress: uI
            }
            of eI.video)
            if (null !== GI && null === nI(LI, fI.segmentId, uI)) {
              let LI;
              try {
                LI = await II.releaseJoined(XI, GI)
              } catch (SI) {
                if (!aI) {
                  AI.add(fI.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${GI} in time; uploading it from the journal.`, SI), LI = null
              }
              null !== LI && KI.set(fI.segmentId, LI)
            } return {
            ...eI,
            joined: KI
          }
        }(II, LI, await II.store.read(LI), AI)
      } catch (dI) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${LI.recordingId}; trying again later.`, dI), {
          ...eI,
          outcome: "retryLater"
        }
      }
      const aI = [],
        KI = {
          ...LI.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...XI.dom.length + XI.domTails.length > 0 ? {
            domSegments: aI
          } : {}
        },
        SI = () => KI.videoSegments.length + KI.telemetrySegments.length + aI.length > 0,
        fI = function(II, LI) {
          let eI = II.video.reduce(((II, LI) => {
            let {
              sequence: eI
            } = LI;
            return null === eI ? II : Math.max(II, eI + 1)
          }), LI.nextVideoSequence);
          return {
            segments: [...II.video].sort(((II, LI) => II.header.segmentId - LI.header.segmentId)).map((AI => {
              var XI, aI, KI;
              let {
                header: SI,
                sequence: fI,
                progress: GI,
                chunks: uI
              } = AI;
              const yI = nI(LI, SI.segmentId, GI),
                TI = null === (XI = II.joined) || void 0 === XI ? void 0 : XI.get(SI.segmentId),
                HI = null !== fI && void 0 !== TI ? {
                  sequence: fI,
                  ...TI.meta
                } : null !== fI && null !== yI ? {
                  sequence: fI,
                  ...yI.meta,
                  startMs: Math.round(yI.meta.startMs),
                  endMs: Math.round(yI.meta.endMs),
                  parts: yI.partsLanded
                } : null,
                vI = null !== (aI = null !== (KI = null === TI || void 0 === TI ? void 0 : TI.completeUntilUs) && void 0 !== KI ? KI : null === yI || void 0 === yI ? void 0 : yI.completeUntilUs) && void 0 !== aI ? aI : null,
                cI = function(II) {
                  const LI = [...II].sort(((II, LI) => II.index - LI.index)),
                    eI = [];
                  for (const AI of LI) {
                    if (0 === eI.length ? !AI.key : AI.index !== eI[0].index + eI.length) break;
                    eI.push(AI)
                  }
                  return eI
                }(null === vI ? uI : uI.filter((II => II.timestampUs >= vI))),
                JI = 0 === cI.length ? null : {
                  sequence: eI++,
                  header: {
                    ...SI,
                    firstTimestampUs: cI[0].timestampUs
                  },
                  chunks: cI
                };
              return {
                segmentId: SI.segmentId,
                landed: HI,
                tail: JI
              }
            })),
            nextSequence: eI
          }
        }(XI, LI),
        GI = function(II, LI) {
          var eI;
          let AI = II.dom.reduce(((II, LI) => {
            let {
              sequence: eI
            } = LI;
            return Math.max(II, eI + 1)
          }), null !== (eI = LI.nextDomSequence) && void 0 !== eI ? eI : 0);
          const XI = [...II.domTails].sort(((II, LI) => II.chunkIndex - LI.chunkIndex || II.fromChar - LI.fromChar)),
            aI = [];
          for (const KI of XI) {
            const II = aI[aI.length - 1],
              LI = (null === II || void 0 === II ? void 0 : II.chunkIndex) === KI.chunkIndex;
            KI.fromChar === (LI ? II.text.length : 0) && (LI ? (II.text += KI.text, II.last = KI) : aI.push({
              chunkIndex: KI.chunkIndex,
              sequence: AI++,
              text: KI.text,
              last: KI
            }))
          }
          return {
            tails: aI,
            nextSequence: AI
          }
        }(XI, LI),
        uI = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let yI = !1;
      const TI = async () => {
        if (0 !== uI.timelineUuids.length) try {
          await II.store.forgetSent(LI, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: uI.timelineUuids
          })
        } catch (dI) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${LI.recordingId} from its journal.`, dI)
        }
      }, HI = async XI => {
        let aI = !1;
        if (SI()) {
          const SI = await BI(II, LI, KI);
          if ("retryLater" === XI && "uploaded" === SI) {
            aI = !0;
            try {
              var yI;
              const eI = GI.tails.find((II => {
                  let {
                    chunkIndex: LI
                  } = II;
                  return !uI.domTailChunks.includes(LI)
                })),
                AI = null !== (yI = null === eI || void 0 === eI ? void 0 : eI.sequence) && void 0 !== yI ? yI : GI.nextSequence;
              await II.store.forgetSent({
                ...LI,
                nextVideoSequence: fI.nextSequence,
                nextDomSequence: AI
              }, uI)
            } catch (dI) {
              console.warn(`Session replay couldn't drop what it sent of ${LI.recordingId} from its journal.`, dI)
            }
          }
          if ("refused" === SI && AI.size > 0) return {
            ...eI,
            outcome: "refused"
          }
        }
        return "retryLater" !== XI || aI || await TI(), {
          ...eI,
          outcome: XI
        }
      };
      for (const {
          segmentId: vI,
          landed: BI,
          tail: CI
        }
        of fI.segments)
        if (!AI.has(vI)) {
          if (null !== BI && KI.videoSegments.push(BI), null !== CI) {
            const AI = await JI(II, LI, {
              kind: "video",
              sequence: CI.sequence,
              contentType: "video/mp4",
              bytes: () => II.mux(CI.header, CI.chunks)
            });
            if ("retryLater" === AI) return await HI(AI);
            "refused" === AI ? yI = !0 : (KI.videoSegments.push({
              sequence: CI.sequence,
              ...FI(CI.header, CI.chunks)
            }), eI.videoSegments++)
          }
          uI.videoSegmentIds.push(vI)
        } const cI = [...XI.telemetry].sort(((II, LI) => II.sequence - LI.sequence));
      for (const vI of cI) {
        const AI = vI.landed ? "uploaded" : await JI(II, LI, {
          kind: "telemetry",
          sequence: vI.sequence,
          contentType: "application/octet-stream",
          bytes: async () => vI.bytes
        });
        if ("retryLater" === AI) return await HI(AI);
        uI.telemetrySequences.push(vI.sequence), "refused" !== AI ? (KI.telemetrySegments.push({
          sequence: vI.sequence,
          startMs: Math.round(vI.startMs),
          endMs: Math.round(vI.endMs)
        }), eI.telemetrySegments++) : yI = !0
      }
      const hI = [...XI.dom].sort(((II, LI) => II.sequence - LI.sequence));
      for (const {
          sequence: vI,
          chunk: BI,
          bytes: CI
        }
        of hI) {
        const AI = null === CI ? "uploaded" : await JI(II, LI, {
          kind: "dom",
          sequence: vI,
          contentType: "application/octet-stream",
          bytes: async () => CI
        });
        if ("retryLater" === AI) return await HI(AI);
        uI.domSequences.push(vI), aI.push({
          sequence: vI,
          ...BI
        }), "uploaded" === AI && eI.domSegments++
      }
      for (const {
          chunkIndex: vI,
          sequence: BI,
          text: CI,
          last: wI
        }
        of GI.tails) {
        let AI;
        const XI = await JI(II, LI, {
          kind: "dom",
          sequence: BI,
          contentType: "application/octet-stream",
          bytes: async () => (AI = await II.packDom(CI), AI.bytes.buffer)
        });
        if ("retryLater" === XI) return await HI(XI);
        if (uI.domTailChunks.push(vI), "refused" === XI) {
          yI = !0;
          continue
        }
        const {
          bytes: KI,
          inflatedBytes: SI
        } = AI, {
          startMs: fI,
          endMs: GI,
          summary: TI
        } = wI;
        aI.push({
          sequence: BI,
          startMs: fI,
          endMs: GI,
          byteLength: KI.byteLength,
          summary: {
            ...TI,
            size: SI
          }
        }), eI.domSegments++
      }
      const pI = await async function(II, LI, eI, AI) {
        var XI;
        const aI = null === (XI = LI.endpoints) || void 0 === XI ? void 0 : XI.timeline;
        let KI = 0;
        if (void 0 === aI || 0 === eI.timeline.length) return {
          outcome: "done",
          sentEvents: KI
        };
        const SI = [...eI.timeline].sort(((II, LI) => II.event.timestampMs - LI.event.timestampMs)).map((II => {
            let {
              event: LI
            } = II;
            return LI
          })),
          fI = (0, vI.i)(LI.uploadToken, SI, aI, II.nowMs());
        for (const [GI, uI] of fI.entries()) {
          if (!II.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: KI
          };
          const LI = await II.postTimeline(aI.url, {
            ...uI,
            sentAtMs: II.nowMs()
          });
          if ("retryLater" === LI) return {
            outcome: LI,
            sentEvents: KI
          };
          if ("refused" === LI) {
            for (const {
                uuid: II
              }
              of fI.slice(GI).flatMap((II => II.events))) AI.timelineUuids.push(II);
            return {
              outcome: "done",
              sentEvents: KI
            }
          }
          for (const {
              uuid: II
            }
            of uI.events) AI.timelineUuids.push(II);
          "uploaded" === LI && (KI += uI.events.length)
        }
        return {
          outcome: "done",
          sentEvents: KI
        }
      }(II, LI, XI, uI);
      if (eI.timelineEvents = pI.sentEvents, AI.size > 0 || "retryLater" === pI.outcome) return await HI("retryLater");
      if (!SI()) return yI ? {
        ...eI,
        outcome: "refused"
      } : pI.sentEvents > 0 ? {
        ...eI,
        outcome: "uploaded"
      } : eI;
      const zI = await BI(II, LI, KI);
      return "retryLater" === zI && await TI(), {
        ...eI,
        outcome: zI
      }
    }
    var MI = eI(42807),
      NI = eI(42819);
    async function ZI() {
      const II = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!TI.d.supported || void 0 === II) return;
      const LI = new TI.d,
        eI = new MI.b,
        fI = new aI.e,
        GI = await async function(II) {
          const LI = [];
          for (const AI of await II.store.listRecordings()) {
            let XI = {
              recordingId: AI.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await II.withLock(AI.recordingId, (async () => {
                const LI = (await II.store.listRecordings()).find((II => {
                  let {
                    recordingId: LI
                  } = II;
                  return LI === AI.recordingId
                }));
                if (void 0 !== LI) {
                  try {
                    XI = await OI(II, LI)
                  } catch (eI) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${AI.recordingId}; forgetting it.`, eI), XI = {
                      ...XI,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== XI.outcome && await II.store.deleteRecording(AI.recordingId)
                } else XI = {
                  ...XI,
                  outcome: "nothing"
                }
              }))
            } catch (eI) {
              console.warn(`Session replay couldn't forget ${AI.recordingId}'s journal.`, eI)
            }
            LI.push(XI)
          }
          return LI
        }({
          store: LI,
          transportFor: II => {
            var LI;
            return new NI.c((null !== (LI = II.endpoints) && void 0 !== LI ? LI : (0, SI.c)()).segmentUploadUrl, {
              relay: eI.for(II)
            })
          },
          postManifest: (II, LI) => {
            var eI;
            return (0, yI.c)((null !== (eI = II.endpoints) && void 0 !== eI ? eI : (0, SI.c)()).manifestUrl, LI)
          },
          withLock: async (LI, eI) => {
            await II.request((0, HI.u)(LI), {
              ifAvailable: !0
            }, (async II => {
              null !== II && await eI()
            }))
          },
          postTimeline: vI.b,
          mux: lI,
          packDom: II => fI.pack(II).catch((() => (0, KI.e)(II))),
          releaseJoined: uI,
          nowMs: Date.now,
          lateUploadUntilMs: II => {
            var LI;
            return null !== (LI = II.lateUploadUntilMs) && void 0 !== LI ? LI : II.expiresAtMs + AI.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          fI.close()
        }));
      for (const AI of GI) "live" !== AI.outcome && console.info(`Session replay: ${AI.outcome} what an earlier page load left of ${AI.recordingId} (${AI.videoSegments} video, ${AI.telemetrySegments} telemetry, ${AI.domSegments} page recording, ${AI.timelineEvents} timeline events).`);
      0 === (await LI.listRecordings()).length && XI.g.removeItem(HI.m)
    }
  },
  42874: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      f: () => SI,
      i: () => KI
    });
    var AI = eI(42796),
      XI = eI(1464);
    const aI = 3e4;

    function KI(II, LI, eI, XI) {
      const aI = (0, AI.j)(JSON.stringify({
          uploadToken: II,
          sentAtMs: XI,
          events: []
        })),
        KI = [];
      let SI = [],
        fI = aI;
      for (const GI of LI) {
        const LI = (0, AI.j)(JSON.stringify(GI)) + 1;
        SI.length > 0 && (SI.length >= eI.maxEvents || fI + LI > eI.maxBodyBytes) && (KI.push({
          uploadToken: II,
          sentAtMs: XI,
          events: SI
        }), SI = [], fI = aI), SI.push(GI), fI += LI
      }
      return SI.length > 0 && KI.push({
        uploadToken: II,
        sentAtMs: XI,
        events: SI
      }), KI
    }
    async function SI(II) {
      if (!II.ok) return {
        outcome: 408 === II.status || 429 === II.status || II.status >= 500 ? "retryLater" : "dropped"
      };
      const LI = await II.json();
      return "rejected" in LI ? {
        outcome: LI.retryable ? "retryLater" : "refused",
        reason: LI.reason
      } : {
        outcome: "sent"
      }
    }
    async function fI(II, LI, eI) {
      const AI = (0, XI.t)(aI);
      try {
        const aI = await fetch(II, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(LI),
            signal: void 0 === eI ? AI : (0, XI.o)([AI, eI])
          }),
          {
            outcome: KI,
            reason: fI
          } = await SI(aI);
        return "refused" === KI || "dropped" === KI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fI&&void 0!==fI?fI:aI.status}`), KI) : "sent" === KI ? "uploaded" : "retryLater"
      } catch (KI) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", KI), "retryLater"
      }
    }
  },
  42954: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);