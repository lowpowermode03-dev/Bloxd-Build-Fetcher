export const id = 75;
export const ids = [75];
export const modules = {
  43317: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      recoverReplayTails: () => fK
    });
    var pK = iK(43219),
      aK = iK(36),
      AK = iK(43201),
      XK = iK(43183),
      VK = iK(43212),
      rK = iK(1517);
    const QK = 35e3;
    async function WK(KK, wK, iK) {
      const pK = {
          token: KK.token,
          sequence: wK
        },
        aK = (0, rK.v)(QK),
        AK = void 0 === iK ? aK : (0, rK.n)([iK, aK]);
      let XK = !1;
      try {
        const wK = await fetch(KK.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(pK),
          signal: AK
        });
        if (503 === wK.status) {
          const {
            reason: KK
          } = await wK.json();
          XK = "release_retrying" === KK || "shutting_down" === KK
        }
        if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
        const iK = await wK.json();
        return "stored" === iK.outcome ? iK.stored : null
      } catch (VK) {
        if (AK.aborted || XK) throw VK;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${wK}; uploading it from the journal.`, VK), null
      }
    }
    var UK = iK(43234),
      vK = iK(43287),
      sK = iK(7981),
      jK = iK(43314);
    var tK = iK(43242);
    async function RK(KK, wK, iK) {
      if (!KK.mayStartUpload()) return "retryLater";
      const {
        kind: pK,
        sequence: aK,
        contentType: AK
      } = iK;
      let XK;
      try {
        XK = await iK.bytes()
      } catch (VK) {
        return console.warn(`Session replay couldn't mux late ${pK} segment ${aK}; skipping it.`, VK), "refused"
      }
      try {
        const iK = KK.transportFor(wK),
          VK = await iK.requestPutUrl({
            uploadToken: wK.uploadToken,
            kind: pK,
            sequence: aK,
            contentType: AK,
            byteLength: XK.byteLength,
            late: !0
          });
        return "rejected" in VK ? (console.warn(`Session replay late ${pK} segment ${aK} refused: ${VK.reason}`), VK.retryable ? "retryLater" : "refused") : (await iK.put(VK.uploadUrl, XK, AK, VK.ifNoneMatch), "uploaded")
      } catch (VK) {
        return console.warn(`Session replay late ${pK} segment ${aK} upload failed; trying again later.`, VK), "retryLater"
      }
    }
    async function cK(KK, wK, iK) {
      var pK;
      const aK = KK.nowMs(),
        AK = (null !== (pK = iK.domSegments) && void 0 !== pK ? pK : []).filter((KK => KK.endMs <= aK));
      for (const XK of [...iK.videoSegments, ...iK.telemetrySegments, ...AK]) iK.endedAtMs = Math.max(iK.endedAtMs, XK.endMs);
      for (const XK of (0, tK.e)({
          uploadToken: wK.uploadToken,
          manifest: iK,
          creatorGrants: [],
          late: !0
        })) {
        const iK = await KK.postManifest(wK, XK);
        if ("uploaded" !== iK) return iK
      }
      return "uploaded"
    }
    var PK = iK(43320),
      uK = iK(43335),
      YK = iK(43392),
      qK = iK(43417),
      gK = iK(43402);
    class IK {
      constructor(KK, wK, iK, pK, aK) {
        this.frameDurationS = iK, this.onFragment = aK, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = wK, this.lastTimestampUs = wK;
        const AK = KK => {
          this.boxes.push(KK)
        };
        this.output = new PK.b({
          format: new uK.i({
            fastStart: "fragmented",
            minimumFragmentDuration: pK,
            onFtyp: AK,
            onMoov: AK,
            onMoof: AK,
            onMdat: KK => {
              AK(KK), this.fragmentDone()
            }
          }),
          target: new YK.e
        }), this.source = new qK.k(KK), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(KK, wK) {
        const iK = new Uint8Array(KK.byteLength);
        KK.copyTo(iK), this.addData(iK, KK.type, KK.timestamp, wK)
      }
      addData(KK, wK, iK, pK) {
        const aK = new gK.d(KK, wK, (iK - this.firstTimestampUs) / 1e6, this.frameDurationS),
          AK = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, iK), this.pending = this.pending.then((() => (this.addingTimestampUs = iK, this.source.add(aK, AK ? {
          decoderConfig: pK
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var KK;
        const wK = LK(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: wK,
          endUs: null !== (KK = this.addingTimestampUs) && void 0 !== KK ? KK : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function LK(KK) {
      const wK = new Uint8Array(KK.reduce(((KK, wK) => KK + wK.byteLength), 0));
      let iK = 0;
      for (const pK of KK) wK.set(pK, iK), iK += pK.byteLength;
      return wK
    }
    iK(43205);

    function HK(KK, wK, iK, pK) {
      const aK = KK / 1e3 + iK;
      return {
        startMs: aK,
        endMs: aK + wK / 1e3 + 1e3 / pK
      }
    }
    const hK = 2,
      NK = 18e5;

    function bK(KK, wK) {
      const iK = wK[wK.length - 1].timestampUs - KK.firstTimestampUs,
        {
          startMs: pK,
          endMs: aK
        } = HK(KK.firstTimestampUs, iK, KK.epochOffsetMs, KK.fps);
      return {
        startMs: Math.round(pK),
        endMs: Math.round(aK),
        width: KK.width,
        height: KK.height,
        codec: KK.codec
      }
    }
    async function CK(KK, wK) {
      const iK = [],
        pK = new IK(KK.containerCodec, KK.firstTimestampUs, 1 / KK.fps, hK, (KK => {
          let {
            bytes: wK
          } = KK;
          iK.push(wK)
        }));
      for (const aK of wK) pK.addData(aK.data, aK.key ? "key" : "delta", aK.timestampUs, KK.decoderConfig);
      return await pK.finish(), LK(iK).buffer
    }

    function DK(KK, wK, iK) {
      var pK;
      const aK = null === (pK = KK.videoProgress) || void 0 === pK ? void 0 : pK.find((KK => KK.segmentId === wK));
      return void 0 !== aK && (null === iK || aK.partsLanded > iK.partsLanded) ? aK : iK
    }
    const JK = 6e5;
    async function MK(KK, wK) {
      const iK = {
        recordingId: wK.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (KK.nowMs() > KK.lateUploadUntilMs(wK) - JK) return {
        ...iK,
        outcome: "expired"
      };
      const pK = new Set;
      let aK;
      try {
        aK = await async function(KK, wK, iK, pK) {
          const {
            partJoiner: aK
          } = wK;
          if (void 0 === aK) return iK;
          const AK = KK.nowMs() > wK.manifest.endedAtMs + NK,
            XK = new Map;
          for (const {
              header: rK,
              sequence: QK,
              progress: WK
            }
            of iK.video)
            if (null !== QK && null === DK(wK, rK.segmentId, WK)) {
              let wK;
              try {
                wK = await KK.releaseJoined(aK, QK)
              } catch (VK) {
                if (!AK) {
                  pK.add(rK.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${QK} in time; uploading it from the journal.`, VK), wK = null
              }
              null !== wK && XK.set(rK.segmentId, wK)
            } return {
            ...iK,
            joined: XK
          }
        }(KK, wK, await KK.store.read(wK), pK)
      } catch (qK) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${wK.recordingId}; trying again later.`, qK), {
          ...iK,
          outcome: "retryLater"
        }
      }
      const AK = [],
        XK = {
          ...wK.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...aK.dom.length + aK.domTails.length > 0 ? {
            domSegments: AK
          } : {}
        },
        VK = () => XK.videoSegments.length + XK.telemetrySegments.length + AK.length > 0,
        rK = function(KK, wK) {
          let iK = KK.video.reduce(((KK, wK) => {
            let {
              sequence: iK
            } = wK;
            return null === iK ? KK : Math.max(KK, iK + 1)
          }), wK.nextVideoSequence);
          return {
            segments: [...KK.video].sort(((KK, wK) => KK.header.segmentId - wK.header.segmentId)).map((pK => {
              var aK, AK, XK;
              let {
                header: VK,
                sequence: rK,
                progress: QK,
                chunks: WK
              } = pK;
              const UK = DK(wK, VK.segmentId, QK),
                vK = null === (aK = KK.joined) || void 0 === aK ? void 0 : aK.get(VK.segmentId),
                sK = null !== rK && void 0 !== vK ? {
                  sequence: rK,
                  ...vK.meta
                } : null !== rK && null !== UK ? {
                  sequence: rK,
                  ...UK.meta,
                  startMs: Math.round(UK.meta.startMs),
                  endMs: Math.round(UK.meta.endMs),
                  parts: UK.partsLanded
                } : null,
                jK = null !== (AK = null !== (XK = null === vK || void 0 === vK ? void 0 : vK.completeUntilUs) && void 0 !== XK ? XK : null === UK || void 0 === UK ? void 0 : UK.completeUntilUs) && void 0 !== AK ? AK : null,
                tK = function(KK) {
                  const wK = [...KK].sort(((KK, wK) => KK.index - wK.index)),
                    iK = [];
                  for (const pK of wK) {
                    if (0 === iK.length ? !pK.key : pK.index !== iK[0].index + iK.length) break;
                    iK.push(pK)
                  }
                  return iK
                }(null === jK ? WK : WK.filter((KK => KK.timestampUs >= jK))),
                RK = 0 === tK.length ? null : {
                  sequence: iK++,
                  header: {
                    ...VK,
                    firstTimestampUs: tK[0].timestampUs
                  },
                  chunks: tK
                };
              return {
                segmentId: VK.segmentId,
                landed: sK,
                tail: RK
              }
            })),
            nextSequence: iK
          }
        }(aK, wK),
        QK = function(KK, wK) {
          var iK;
          let pK = KK.dom.reduce(((KK, wK) => {
            let {
              sequence: iK
            } = wK;
            return Math.max(KK, iK + 1)
          }), null !== (iK = wK.nextDomSequence) && void 0 !== iK ? iK : 0);
          const aK = [...KK.domTails].sort(((KK, wK) => KK.chunkIndex - wK.chunkIndex || KK.fromChar - wK.fromChar)),
            AK = [];
          for (const XK of aK) {
            const KK = AK[AK.length - 1],
              wK = (null === KK || void 0 === KK ? void 0 : KK.chunkIndex) === XK.chunkIndex;
            XK.fromChar === (wK ? KK.text.length : 0) && (wK ? (KK.text += XK.text, KK.last = XK) : AK.push({
              chunkIndex: XK.chunkIndex,
              sequence: pK++,
              text: XK.text,
              last: XK
            }))
          }
          return {
            tails: AK,
            nextSequence: pK
          }
        }(aK, wK),
        WK = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let UK = !1;
      const vK = async () => {
        if (0 !== WK.timelineUuids.length) try {
          await KK.store.forgetSent(wK, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: WK.timelineUuids
          })
        } catch (qK) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${wK.recordingId} from its journal.`, qK)
        }
      }, sK = async aK => {
        let AK = !1;
        if (VK()) {
          const VK = await cK(KK, wK, XK);
          if ("retryLater" === aK && "uploaded" === VK) {
            AK = !0;
            try {
              var UK;
              const iK = QK.tails.find((KK => {
                  let {
                    chunkIndex: wK
                  } = KK;
                  return !WK.domTailChunks.includes(wK)
                })),
                pK = null !== (UK = null === iK || void 0 === iK ? void 0 : iK.sequence) && void 0 !== UK ? UK : QK.nextSequence;
              await KK.store.forgetSent({
                ...wK,
                nextVideoSequence: rK.nextSequence,
                nextDomSequence: pK
              }, WK)
            } catch (qK) {
              console.warn(`Session replay couldn't drop what it sent of ${wK.recordingId} from its journal.`, qK)
            }
          }
          if ("refused" === VK && pK.size > 0) return {
            ...iK,
            outcome: "refused"
          }
        }
        return "retryLater" !== aK || AK || await vK(), {
          ...iK,
          outcome: aK
        }
      };
      for (const {
          segmentId: jK,
          landed: cK,
          tail: gK
        }
        of rK.segments)
        if (!pK.has(jK)) {
          if (null !== cK && XK.videoSegments.push(cK), null !== gK) {
            const pK = await RK(KK, wK, {
              kind: "video",
              sequence: gK.sequence,
              contentType: "video/mp4",
              bytes: () => KK.mux(gK.header, gK.chunks)
            });
            if ("retryLater" === pK) return await sK(pK);
            "refused" === pK ? UK = !0 : (XK.videoSegments.push({
              sequence: gK.sequence,
              ...bK(gK.header, gK.chunks)
            }), iK.videoSegments++)
          }
          WK.videoSegmentIds.push(jK)
        } const tK = [...aK.telemetry].sort(((KK, wK) => KK.sequence - wK.sequence));
      for (const jK of tK) {
        const pK = jK.landed ? "uploaded" : await RK(KK, wK, {
          kind: "telemetry",
          sequence: jK.sequence,
          contentType: "application/octet-stream",
          bytes: async () => jK.bytes
        });
        if ("retryLater" === pK) return await sK(pK);
        WK.telemetrySequences.push(jK.sequence), "refused" !== pK ? (XK.telemetrySegments.push({
          sequence: jK.sequence,
          startMs: Math.round(jK.startMs),
          endMs: Math.round(jK.endMs)
        }), iK.telemetrySegments++) : UK = !0
      }
      const PK = [...aK.dom].sort(((KK, wK) => KK.sequence - wK.sequence));
      for (const {
          sequence: jK,
          chunk: cK,
          bytes: gK
        }
        of PK) {
        const pK = null === gK ? "uploaded" : await RK(KK, wK, {
          kind: "dom",
          sequence: jK,
          contentType: "application/octet-stream",
          bytes: async () => gK
        });
        if ("retryLater" === pK) return await sK(pK);
        WK.domSequences.push(jK), AK.push({
          sequence: jK,
          ...cK
        }), "uploaded" === pK && iK.domSegments++
      }
      for (const {
          chunkIndex: jK,
          sequence: cK,
          text: gK,
          last: IK
        }
        of QK.tails) {
        let pK;
        const aK = await RK(KK, wK, {
          kind: "dom",
          sequence: cK,
          contentType: "application/octet-stream",
          bytes: async () => (pK = await KK.packDom(gK), pK.bytes.buffer)
        });
        if ("retryLater" === aK) return await sK(aK);
        if (WK.domTailChunks.push(jK), "refused" === aK) {
          UK = !0;
          continue
        }
        const {
          bytes: XK,
          inflatedBytes: VK
        } = pK, {
          startMs: rK,
          endMs: QK,
          summary: vK
        } = IK;
        AK.push({
          sequence: cK,
          startMs: rK,
          endMs: QK,
          byteLength: XK.byteLength,
          summary: {
            ...vK,
            size: VK
          }
        }), iK.domSegments++
      }
      const uK = await async function(KK, wK, iK, pK) {
        var aK;
        const AK = null === (aK = wK.endpoints) || void 0 === aK ? void 0 : aK.timeline;
        let XK = 0;
        if (void 0 === AK || 0 === iK.timeline.length) return {
          outcome: "done",
          sentEvents: XK
        };
        const VK = [...iK.timeline].sort(((KK, wK) => KK.event.timestampMs - wK.event.timestampMs)).map((KK => {
            let {
              event: wK
            } = KK;
            return wK
          })),
          rK = (0, jK.d)(wK.uploadToken, VK, AK, KK.nowMs());
        for (const [QK, WK] of rK.entries()) {
          if (!KK.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: XK
          };
          const wK = await KK.postTimeline(AK.url, {
            ...WK,
            sentAtMs: KK.nowMs()
          });
          if ("retryLater" === wK) return {
            outcome: wK,
            sentEvents: XK
          };
          if ("refused" === wK) {
            for (const {
                uuid: KK
              }
              of rK.slice(QK).flatMap((KK => KK.events))) pK.timelineUuids.push(KK);
            return {
              outcome: "done",
              sentEvents: XK
            }
          }
          for (const {
              uuid: KK
            }
            of WK.events) pK.timelineUuids.push(KK);
          "uploaded" === wK && (XK += WK.events.length)
        }
        return {
          outcome: "done",
          sentEvents: XK
        }
      }(KK, wK, aK, WK);
      if (iK.timelineEvents = uK.sentEvents, pK.size > 0 || "retryLater" === uK.outcome) return await sK("retryLater");
      if (!VK()) return UK ? {
        ...iK,
        outcome: "refused"
      } : uK.sentEvents > 0 ? {
        ...iK,
        outcome: "uploaded"
      } : iK;
      const YK = await cK(KK, wK, XK);
      return "retryLater" === YK && await vK(), {
        ...iK,
        outcome: YK
      }
    }
    var OK = iK(43251),
      dK = iK(43259);
    async function fK() {
      const KK = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!vK.d.supported || void 0 === KK) return;
      const wK = new vK.d,
        iK = new OK.d,
        rK = new AK.b,
        QK = await async function(KK) {
          const wK = [];
          for (const pK of await KK.store.listRecordings()) {
            let aK = {
              recordingId: pK.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await KK.withLock(pK.recordingId, (async () => {
                const wK = (await KK.store.listRecordings()).find((KK => {
                  let {
                    recordingId: wK
                  } = KK;
                  return wK === pK.recordingId
                }));
                if (void 0 !== wK) {
                  try {
                    aK = await MK(KK, wK)
                  } catch (iK) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${pK.recordingId}; forgetting it.`, iK), aK = {
                      ...aK,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== aK.outcome && await KK.store.deleteRecording(pK.recordingId)
                } else aK = {
                  ...aK,
                  outcome: "nothing"
                }
              }))
            } catch (iK) {
              console.warn(`Session replay couldn't forget ${pK.recordingId}'s journal.`, iK)
            }
            wK.push(aK)
          }
          return wK
        }({
          store: wK,
          transportFor: KK => {
            var wK;
            return new dK.e((null !== (wK = KK.endpoints) && void 0 !== wK ? wK : (0, VK.c)()).segmentUploadUrl, {
              relay: iK.for(KK)
            })
          },
          postManifest: (KK, wK) => {
            var iK;
            return (0, UK.b)((null !== (iK = KK.endpoints) && void 0 !== iK ? iK : (0, VK.c)()).manifestUrl, wK)
          },
          withLock: async (wK, iK) => {
            await KK.request((0, sK.p)(wK), {
              ifAvailable: !0
            }, (async KK => {
              null !== KK && await iK()
            }))
          },
          postTimeline: jK.b,
          mux: CK,
          packDom: KK => rK.pack(KK).catch((() => (0, XK.b)(KK))),
          releaseJoined: WK,
          nowMs: Date.now,
          lateUploadUntilMs: KK => {
            var wK;
            return null !== (wK = KK.lateUploadUntilMs) && void 0 !== wK ? wK : KK.expiresAtMs + pK.h
          },
          mayStartUpload: () => !0
        }).finally((() => {
          rK.close()
        }));
      for (const pK of QK) "live" !== pK.outcome && console.info(`Session replay: ${pK.outcome} what an earlier page load left of ${pK.recordingId} (${pK.videoSegments} video, ${pK.telemetrySegments} telemetry, ${pK.domSegments} page recording, ${pK.timelineEvents} timeline events).`);
      0 === (await wK.listRecordings()).length && aK.f.removeItem(sK.j)
    }
  },
  43314: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => VK,
      d: () => XK
    });
    var pK = iK(43229),
      aK = iK(1517);
    const AK = 3e4;

    function XK(KK, wK, iK, aK) {
      const AK = (0, pK.h)(JSON.stringify({
          uploadToken: KK,
          sentAtMs: aK,
          events: []
        })),
        XK = [];
      let VK = [],
        rK = AK;
      for (const QK of wK) {
        const wK = (0, pK.h)(JSON.stringify(QK)) + 1;
        VK.length > 0 && (VK.length >= iK.maxEvents || rK + wK > iK.maxBodyBytes) && (XK.push({
          uploadToken: KK,
          sentAtMs: aK,
          events: VK
        }), VK = [], rK = AK), VK.push(QK), rK += wK
      }
      return VK.length > 0 && XK.push({
        uploadToken: KK,
        sentAtMs: aK,
        events: VK
      }), XK
    }
    async function VK(KK) {
      if (!KK.ok) return {
        outcome: 408 === KK.status || 429 === KK.status || KK.status >= 500 ? "retryLater" : "dropped"
      };
      const wK = await KK.json();
      return "rejected" in wK ? {
        outcome: wK.retryable ? "retryLater" : "refused",
        reason: wK.reason
      } : {
        outcome: "sent"
      }
    }
    async function rK(KK, wK, iK) {
      const pK = (0, aK.v)(AK);
      try {
        const AK = await fetch(KK, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(wK),
            signal: void 0 === iK ? pK : (0, aK.n)([pK, iK])
          }),
          {
            outcome: XK,
            reason: rK
          } = await VK(AK);
        return "refused" === XK || "dropped" === XK ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==rK&&void 0!==rK?rK:AK.status}`), XK) : "sent" === XK ? "uploaded" : "retryLater"
      } catch (XK) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", XK), "retryLater"
      }
    }
  },
  43394: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);