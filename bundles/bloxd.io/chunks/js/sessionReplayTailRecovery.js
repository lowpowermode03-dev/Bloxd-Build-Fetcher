export const id = 73;
export const ids = [73];
export const modules = {
  43003: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      recoverReplayTails: () => KF
    });
    var EF = yF(42888),
      VF = yF(36),
      UF = yF(42870),
      ZF = yF(42848),
      pF = yF(42879),
      uF = yF(1494);
    const HF = 35e3;
    async function NF(FF, LF, yF) {
      const EF = {
          token: FF.token,
          sequence: LF
        },
        VF = (0, uF.C)(HF),
        UF = void 0 === yF ? VF : (0, uF.n)([yF, VF]);
      let ZF = !1;
      try {
        const LF = await fetch(FF.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(EF),
          signal: UF
        });
        if (503 === LF.status) {
          const {
            reason: FF
          } = await LF.json();
          ZF = "release_retrying" === FF || "shutting_down" === FF
        }
        if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
        const yF = await LF.json();
        return "stored" === yF.outcome ? yF.stored : null
      } catch (pF) {
        if (UF.aborted || ZF) throw pF;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${LF}; uploading it from the journal.`, pF), null
      }
    }
    var rF = yF(42906),
      AF = yF(42967),
      CF = yF(7256),
      JF = yF(42998);
    var GF = yF(42911);
    async function eF(FF, LF, yF) {
      if (!FF.mayStartUpload()) return "retryLater";
      const {
        kind: EF,
        sequence: VF,
        contentType: UF
      } = yF;
      let ZF;
      try {
        ZF = await yF.bytes()
      } catch (pF) {
        return console.warn(`Session replay couldn't mux late ${EF} segment ${VF}; skipping it.`, pF), "refused"
      }
      try {
        const yF = FF.transportFor(LF),
          pF = await yF.requestPutUrl({
            uploadToken: LF.uploadToken,
            kind: EF,
            sequence: VF,
            contentType: UF,
            byteLength: ZF.byteLength,
            late: !0
          });
        return "rejected" in pF ? (console.warn(`Session replay late ${EF} segment ${VF} refused: ${pF.reason}`), pF.retryable ? "retryLater" : "refused") : (await yF.put(pF.uploadUrl, ZF, UF, pF.ifNoneMatch), "uploaded")
      } catch (pF) {
        return console.warn(`Session replay late ${EF} segment ${VF} upload failed; trying again later.`, pF), "retryLater"
      }
    }
    async function bF(FF, LF, yF) {
      var EF;
      const VF = FF.nowMs(),
        UF = (null !== (EF = yF.domSegments) && void 0 !== EF ? EF : []).filter((FF => FF.endMs <= VF));
      for (const ZF of [...yF.videoSegments, ...yF.telemetrySegments, ...UF]) yF.endedAtMs = Math.max(yF.endedAtMs, ZF.endMs);
      for (const ZF of (0, GF.g)({
          uploadToken: LF.uploadToken,
          manifest: yF,
          creatorGrants: [],
          late: !0
        })) {
        const yF = await FF.postManifest(LF, ZF);
        if ("uploaded" !== yF) return yF
      }
      return "uploaded"
    }
    var vF = yF(43010),
      QF = yF(43026),
      MF = yF(43075),
      wF = yF(43106),
      aF = yF(43087);
    class RF {
      constructor(FF, LF, yF, EF, VF) {
        this.frameDurationS = yF, this.onFragment = VF, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = LF, this.lastTimestampUs = LF;
        const UF = FF => {
          this.boxes.push(FF)
        };
        this.output = new vF.e({
          format: new QF.j({
            fastStart: "fragmented",
            minimumFragmentDuration: EF,
            onFtyp: UF,
            onMoov: UF,
            onMoof: UF,
            onMdat: FF => {
              UF(FF), this.fragmentDone()
            }
          }),
          target: new MF.g
        }), this.source = new wF.i(FF), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(FF, LF) {
        const yF = new Uint8Array(FF.byteLength);
        FF.copyTo(yF), this.addData(yF, FF.type, FF.timestamp, LF)
      }
      addData(FF, LF, yF, EF) {
        const VF = new aF.d(FF, LF, (yF - this.firstTimestampUs) / 1e6, this.frameDurationS),
          UF = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, yF), this.pending = this.pending.then((() => (this.addingTimestampUs = yF, this.source.add(VF, UF ? {
          decoderConfig: EF
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var FF;
        const LF = qF(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: LF,
          endUs: null !== (FF = this.addingTimestampUs) && void 0 !== FF ? FF : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function qF(FF) {
      const LF = new Uint8Array(FF.reduce(((FF, LF) => FF + LF.byteLength), 0));
      let yF = 0;
      for (const EF of FF) LF.set(EF, yF), yF += EF.byteLength;
      return LF
    }
    yF(42873);

    function gF(FF, LF, yF, EF) {
      const VF = FF / 1e3 + yF;
      return {
        startMs: VF,
        endMs: VF + LF / 1e3 + 1e3 / EF
      }
    }
    const fF = 2,
      tF = 18e5;

    function XF(FF, LF) {
      const yF = LF[LF.length - 1].timestampUs - FF.firstTimestampUs,
        {
          startMs: EF,
          endMs: VF
        } = gF(FF.firstTimestampUs, yF, FF.epochOffsetMs, FF.fps);
      return {
        startMs: Math.round(EF),
        endMs: Math.round(VF),
        width: FF.width,
        height: FF.height,
        codec: FF.codec
      }
    }
    async function kF(FF, LF) {
      const yF = [],
        EF = new RF(FF.containerCodec, FF.firstTimestampUs, 1 / FF.fps, fF, (FF => {
          let {
            bytes: LF
          } = FF;
          yF.push(LF)
        }));
      for (const VF of LF) EF.addData(VF.data, VF.key ? "key" : "delta", VF.timestampUs, FF.decoderConfig);
      return await EF.finish(), qF(yF).buffer
    }

    function PF(FF, LF, yF) {
      var EF;
      const VF = null === (EF = FF.videoProgress) || void 0 === EF ? void 0 : EF.find((FF => FF.segmentId === LF));
      return void 0 !== VF && (null === yF || VF.partsLanded > yF.partsLanded) ? VF : yF
    }
    const nF = 6e5;
    async function IF(FF, LF) {
      const yF = {
        recordingId: LF.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (FF.nowMs() > FF.lateUploadUntilMs(LF) - nF) return {
        ...yF,
        outcome: "expired"
      };
      const EF = new Set;
      let VF;
      try {
        VF = await async function(FF, LF, yF, EF) {
          const {
            partJoiner: VF
          } = LF;
          if (void 0 === VF) return yF;
          const UF = FF.nowMs() > LF.manifest.endedAtMs + tF,
            ZF = new Map;
          for (const {
              header: uF,
              sequence: HF,
              progress: NF
            }
            of yF.video)
            if (null !== HF && null === PF(LF, uF.segmentId, NF)) {
              let LF;
              try {
                LF = await FF.releaseJoined(VF, HF)
              } catch (pF) {
                if (!UF) {
                  EF.add(uF.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${HF} in time; uploading it from the journal.`, pF), LF = null
              }
              null !== LF && ZF.set(uF.segmentId, LF)
            } return {
            ...yF,
            joined: ZF
          }
        }(FF, LF, await FF.store.read(LF), EF)
      } catch (wF) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${LF.recordingId}; trying again later.`, wF), {
          ...yF,
          outcome: "retryLater"
        }
      }
      const UF = [],
        ZF = {
          ...LF.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...VF.dom.length + VF.domTails.length > 0 ? {
            domSegments: UF
          } : {}
        },
        pF = () => ZF.videoSegments.length + ZF.telemetrySegments.length + UF.length > 0,
        uF = function(FF, LF) {
          let yF = FF.video.reduce(((FF, LF) => {
            let {
              sequence: yF
            } = LF;
            return null === yF ? FF : Math.max(FF, yF + 1)
          }), LF.nextVideoSequence);
          return {
            segments: [...FF.video].sort(((FF, LF) => FF.header.segmentId - LF.header.segmentId)).map((EF => {
              var VF, UF, ZF;
              let {
                header: pF,
                sequence: uF,
                progress: HF,
                chunks: NF
              } = EF;
              const rF = PF(LF, pF.segmentId, HF),
                AF = null === (VF = FF.joined) || void 0 === VF ? void 0 : VF.get(pF.segmentId),
                CF = null !== uF && void 0 !== AF ? {
                  sequence: uF,
                  ...AF.meta
                } : null !== uF && null !== rF ? {
                  sequence: uF,
                  ...rF.meta,
                  startMs: Math.round(rF.meta.startMs),
                  endMs: Math.round(rF.meta.endMs),
                  parts: rF.partsLanded
                } : null,
                JF = null !== (UF = null !== (ZF = null === AF || void 0 === AF ? void 0 : AF.completeUntilUs) && void 0 !== ZF ? ZF : null === rF || void 0 === rF ? void 0 : rF.completeUntilUs) && void 0 !== UF ? UF : null,
                GF = function(FF) {
                  const LF = [...FF].sort(((FF, LF) => FF.index - LF.index)),
                    yF = [];
                  for (const EF of LF) {
                    if (0 === yF.length ? !EF.key : EF.index !== yF[0].index + yF.length) break;
                    yF.push(EF)
                  }
                  return yF
                }(null === JF ? NF : NF.filter((FF => FF.timestampUs >= JF))),
                eF = 0 === GF.length ? null : {
                  sequence: yF++,
                  header: {
                    ...pF,
                    firstTimestampUs: GF[0].timestampUs
                  },
                  chunks: GF
                };
              return {
                segmentId: pF.segmentId,
                landed: CF,
                tail: eF
              }
            })),
            nextSequence: yF
          }
        }(VF, LF),
        HF = function(FF, LF) {
          var yF;
          let EF = FF.dom.reduce(((FF, LF) => {
            let {
              sequence: yF
            } = LF;
            return Math.max(FF, yF + 1)
          }), null !== (yF = LF.nextDomSequence) && void 0 !== yF ? yF : 0);
          const VF = [...FF.domTails].sort(((FF, LF) => FF.chunkIndex - LF.chunkIndex || FF.fromChar - LF.fromChar)),
            UF = [];
          for (const ZF of VF) {
            const FF = UF[UF.length - 1],
              LF = (null === FF || void 0 === FF ? void 0 : FF.chunkIndex) === ZF.chunkIndex;
            ZF.fromChar === (LF ? FF.text.length : 0) && (LF ? (FF.text += ZF.text, FF.last = ZF) : UF.push({
              chunkIndex: ZF.chunkIndex,
              sequence: EF++,
              text: ZF.text,
              last: ZF
            }))
          }
          return {
            tails: UF,
            nextSequence: EF
          }
        }(VF, LF),
        NF = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let rF = !1;
      const AF = async () => {
        if (0 !== NF.timelineUuids.length) try {
          await FF.store.forgetSent(LF, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: NF.timelineUuids
          })
        } catch (wF) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${LF.recordingId} from its journal.`, wF)
        }
      }, CF = async VF => {
        let UF = !1;
        if (pF()) {
          const pF = await bF(FF, LF, ZF);
          if ("retryLater" === VF && "uploaded" === pF) {
            UF = !0;
            try {
              var rF;
              const yF = HF.tails.find((FF => {
                  let {
                    chunkIndex: LF
                  } = FF;
                  return !NF.domTailChunks.includes(LF)
                })),
                EF = null !== (rF = null === yF || void 0 === yF ? void 0 : yF.sequence) && void 0 !== rF ? rF : HF.nextSequence;
              await FF.store.forgetSent({
                ...LF,
                nextVideoSequence: uF.nextSequence,
                nextDomSequence: EF
              }, NF)
            } catch (wF) {
              console.warn(`Session replay couldn't drop what it sent of ${LF.recordingId} from its journal.`, wF)
            }
          }
          if ("refused" === pF && EF.size > 0) return {
            ...yF,
            outcome: "refused"
          }
        }
        return "retryLater" !== VF || UF || await AF(), {
          ...yF,
          outcome: VF
        }
      };
      for (const {
          segmentId: JF,
          landed: bF,
          tail: aF
        }
        of uF.segments)
        if (!EF.has(JF)) {
          if (null !== bF && ZF.videoSegments.push(bF), null !== aF) {
            const EF = await eF(FF, LF, {
              kind: "video",
              sequence: aF.sequence,
              contentType: "video/mp4",
              bytes: () => FF.mux(aF.header, aF.chunks)
            });
            if ("retryLater" === EF) return await CF(EF);
            "refused" === EF ? rF = !0 : (ZF.videoSegments.push({
              sequence: aF.sequence,
              ...XF(aF.header, aF.chunks)
            }), yF.videoSegments++)
          }
          NF.videoSegmentIds.push(JF)
        } const GF = [...VF.telemetry].sort(((FF, LF) => FF.sequence - LF.sequence));
      for (const JF of GF) {
        const EF = JF.landed ? "uploaded" : await eF(FF, LF, {
          kind: "telemetry",
          sequence: JF.sequence,
          contentType: "application/octet-stream",
          bytes: async () => JF.bytes
        });
        if ("retryLater" === EF) return await CF(EF);
        NF.telemetrySequences.push(JF.sequence), "refused" !== EF ? (ZF.telemetrySegments.push({
          sequence: JF.sequence,
          startMs: Math.round(JF.startMs),
          endMs: Math.round(JF.endMs)
        }), yF.telemetrySegments++) : rF = !0
      }
      const vF = [...VF.dom].sort(((FF, LF) => FF.sequence - LF.sequence));
      for (const {
          sequence: JF,
          chunk: bF,
          bytes: aF
        }
        of vF) {
        const EF = null === aF ? "uploaded" : await eF(FF, LF, {
          kind: "dom",
          sequence: JF,
          contentType: "application/octet-stream",
          bytes: async () => aF
        });
        if ("retryLater" === EF) return await CF(EF);
        NF.domSequences.push(JF), UF.push({
          sequence: JF,
          ...bF
        }), "uploaded" === EF && yF.domSegments++
      }
      for (const {
          chunkIndex: JF,
          sequence: bF,
          text: aF,
          last: RF
        }
        of HF.tails) {
        let EF;
        const VF = await eF(FF, LF, {
          kind: "dom",
          sequence: bF,
          contentType: "application/octet-stream",
          bytes: async () => (EF = await FF.packDom(aF), EF.bytes.buffer)
        });
        if ("retryLater" === VF) return await CF(VF);
        if (NF.domTailChunks.push(JF), "refused" === VF) {
          rF = !0;
          continue
        }
        const {
          bytes: ZF,
          inflatedBytes: pF
        } = EF, {
          startMs: uF,
          endMs: HF,
          summary: AF
        } = RF;
        UF.push({
          sequence: bF,
          startMs: uF,
          endMs: HF,
          byteLength: ZF.byteLength,
          summary: {
            ...AF,
            size: pF
          }
        }), yF.domSegments++
      }
      const QF = await async function(FF, LF, yF, EF) {
        var VF;
        const UF = null === (VF = LF.endpoints) || void 0 === VF ? void 0 : VF.timeline;
        let ZF = 0;
        if (void 0 === UF || 0 === yF.timeline.length) return {
          outcome: "done",
          sentEvents: ZF
        };
        const pF = [...yF.timeline].sort(((FF, LF) => FF.event.timestampMs - LF.event.timestampMs)).map((FF => {
            let {
              event: LF
            } = FF;
            return LF
          })),
          uF = (0, JF.k)(LF.uploadToken, pF, UF, FF.nowMs());
        for (const [HF, NF] of uF.entries()) {
          if (!FF.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: ZF
          };
          const LF = await FF.postTimeline(UF.url, {
            ...NF,
            sentAtMs: FF.nowMs()
          });
          if ("retryLater" === LF) return {
            outcome: LF,
            sentEvents: ZF
          };
          if ("refused" === LF) {
            for (const {
                uuid: FF
              }
              of uF.slice(HF).flatMap((FF => FF.events))) EF.timelineUuids.push(FF);
            return {
              outcome: "done",
              sentEvents: ZF
            }
          }
          for (const {
              uuid: FF
            }
            of NF.events) EF.timelineUuids.push(FF);
          "uploaded" === LF && (ZF += NF.events.length)
        }
        return {
          outcome: "done",
          sentEvents: ZF
        }
      }(FF, LF, VF, NF);
      if (yF.timelineEvents = QF.sentEvents, EF.size > 0 || "retryLater" === QF.outcome) return await CF("retryLater");
      if (!pF()) return rF ? {
        ...yF,
        outcome: "refused"
      } : QF.sentEvents > 0 ? {
        ...yF,
        outcome: "uploaded"
      } : yF;
      const MF = await bF(FF, LF, ZF);
      return "retryLater" === MF && await AF(), {
        ...yF,
        outcome: MF
      }
    }
    var DF = yF(42919),
      WF = yF(42930);
    async function KF() {
      const FF = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!AF.b.supported || void 0 === FF) return;
      const LF = new AF.b,
        yF = new DF.c,
        uF = new UF.e,
        HF = await async function(FF) {
          const LF = [];
          for (const EF of await FF.store.listRecordings()) {
            let VF = {
              recordingId: EF.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await FF.withLock(EF.recordingId, (async () => {
                const LF = (await FF.store.listRecordings()).find((FF => {
                  let {
                    recordingId: LF
                  } = FF;
                  return LF === EF.recordingId
                }));
                if (void 0 !== LF) {
                  try {
                    VF = await IF(FF, LF)
                  } catch (yF) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${EF.recordingId}; forgetting it.`, yF), VF = {
                      ...VF,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== VF.outcome && await FF.store.deleteRecording(EF.recordingId)
                } else VF = {
                  ...VF,
                  outcome: "nothing"
                }
              }))
            } catch (yF) {
              console.warn(`Session replay couldn't forget ${EF.recordingId}'s journal.`, yF)
            }
            LF.push(VF)
          }
          return LF
        }({
          store: LF,
          transportFor: FF => {
            var LF;
            return new WF.g((null !== (LF = FF.endpoints) && void 0 !== LF ? LF : (0, pF.b)()).segmentUploadUrl, {
              relay: yF.for(FF)
            })
          },
          postManifest: (FF, LF) => {
            var yF;
            return (0, rF.e)((null !== (yF = FF.endpoints) && void 0 !== yF ? yF : (0, pF.b)()).manifestUrl, LF)
          },
          withLock: async (LF, yF) => {
            await FF.request((0, CF.r)(LF), {
              ifAvailable: !0
            }, (async FF => {
              null !== FF && await yF()
            }))
          },
          postTimeline: JF.e,
          mux: kF,
          packDom: FF => uF.pack(FF).catch((() => (0, ZF.c)(FF))),
          releaseJoined: NF,
          nowMs: Date.now,
          lateUploadUntilMs: FF => {
            var LF;
            return null !== (LF = FF.lateUploadUntilMs) && void 0 !== LF ? LF : FF.expiresAtMs + EF.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          uF.close()
        }));
      for (const EF of HF) "live" !== EF.outcome && console.info(`Session replay: ${EF.outcome} what an earlier page load left of ${EF.recordingId} (${EF.videoSegments} video, ${EF.telemetrySegments} telemetry, ${EF.domSegments} page recording, ${EF.timelineEvents} timeline events).`);
      0 === (await LF.listRecordings()).length && VF.g.removeItem(CF.j)
    }
  },
  42998: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => uF,
      h: () => pF,
      k: () => ZF
    });
    var EF = yF(42897),
      VF = yF(1494);
    const UF = 3e4;

    function ZF(FF, LF, yF, VF) {
      const UF = (0, EF.f)(JSON.stringify({
          uploadToken: FF,
          sentAtMs: VF,
          events: []
        })),
        ZF = [];
      let pF = [],
        uF = UF;
      for (const HF of LF) {
        const LF = (0, EF.f)(JSON.stringify(HF)) + 1;
        pF.length > 0 && (pF.length >= yF.maxEvents || uF + LF > yF.maxBodyBytes) && (ZF.push({
          uploadToken: FF,
          sentAtMs: VF,
          events: pF
        }), pF = [], uF = UF), pF.push(HF), uF += LF
      }
      return pF.length > 0 && ZF.push({
        uploadToken: FF,
        sentAtMs: VF,
        events: pF
      }), ZF
    }
    async function pF(FF) {
      if (!FF.ok) return {
        outcome: 408 === FF.status || 429 === FF.status || FF.status >= 500 ? "retryLater" : "dropped"
      };
      const LF = await FF.json();
      return "rejected" in LF ? {
        outcome: LF.retryable ? "retryLater" : "refused",
        reason: LF.reason
      } : {
        outcome: "sent"
      }
    }
    async function uF(FF, LF, yF) {
      const EF = (0, VF.C)(UF);
      try {
        const UF = await fetch(FF, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(LF),
            signal: void 0 === yF ? EF : (0, VF.n)([EF, yF])
          }),
          {
            outcome: ZF,
            reason: uF
          } = await pF(UF);
        return "refused" === ZF || "dropped" === ZF ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uF&&void 0!==uF?uF:UF.status}`), ZF) : "sent" === ZF ? "uploaded" : "retryLater"
      } catch (ZF) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", ZF), "retryLater"
      }
    }
  },
  43081: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);