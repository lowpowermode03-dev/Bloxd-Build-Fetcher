export const id = 74;
export const ids = [74];
export const modules = {
  43408: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      recoverReplayTails: () => HZ
    });
    var aZ = QZ(43323),
      sZ = QZ(34),
      GZ = QZ(43308),
      pZ = QZ(43288),
      yZ = QZ(43316),
      rZ = QZ(1532);
    const NZ = 35e3;
    async function gZ(ZZ, fZ, QZ) {
      const aZ = {
          token: ZZ.token,
          sequence: fZ
        },
        sZ = (0, rZ.v)(NZ),
        GZ = void 0 === QZ ? sZ : (0, rZ.m)([QZ, sZ]);
      let pZ = !1;
      try {
        const fZ = await fetch(ZZ.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(aZ),
          signal: GZ
        });
        if (503 === fZ.status) {
          const {
            reason: ZZ
          } = await fZ.json();
          pZ = "release_retrying" === ZZ || "shutting_down" === ZZ
        }
        if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
        const QZ = await fZ.json();
        return "stored" === QZ.outcome ? QZ.stored : null
      } catch (yZ) {
        if (GZ.aborted || pZ) throw yZ;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${fZ}; uploading it from the journal.`, yZ), null
      }
    }
    var IZ = QZ(43338),
      CZ = QZ(43387),
      KZ = QZ(7736),
      vZ = QZ(43402);
    var uZ = QZ(43344);
    async function qZ(ZZ, fZ, QZ) {
      if (!ZZ.mayStartUpload()) return "retryLater";
      const {
        kind: aZ,
        sequence: sZ,
        contentType: GZ
      } = QZ;
      let pZ;
      try {
        pZ = await QZ.bytes()
      } catch (yZ) {
        return console.warn(`Session replay couldn't mux late ${aZ} segment ${sZ}; skipping it.`, yZ), "refused"
      }
      try {
        const QZ = ZZ.transportFor(fZ),
          yZ = await QZ.requestPutUrl({
            uploadToken: fZ.uploadToken,
            kind: aZ,
            sequence: sZ,
            contentType: GZ,
            byteLength: pZ.byteLength,
            late: !0
          });
        return "rejected" in yZ ? (console.warn(`Session replay late ${aZ} segment ${sZ} refused: ${yZ.reason}`), yZ.retryable ? "retryLater" : "refused") : (await QZ.put(yZ.uploadUrl, pZ, GZ, yZ.ifNoneMatch), "uploaded")
      } catch (yZ) {
        return console.warn(`Session replay late ${aZ} segment ${sZ} upload failed; trying again later.`, yZ), "retryLater"
      }
    }
    async function zZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = ZZ.nowMs(),
        GZ = (null !== (aZ = QZ.domSegments) && void 0 !== aZ ? aZ : []).filter((ZZ => ZZ.endMs <= sZ));
      for (const pZ of [...QZ.videoSegments, ...QZ.telemetrySegments, ...GZ]) QZ.endedAtMs = Math.max(QZ.endedAtMs, pZ.endMs);
      for (const pZ of (0, uZ.g)({
          uploadToken: fZ.uploadToken,
          manifest: QZ,
          creatorGrants: [],
          late: !0
        })) {
        const QZ = await ZZ.postManifest(fZ, pZ);
        if ("uploaded" !== QZ) return QZ
      }
      return "uploaded"
    }
    var hZ = QZ(43412),
      oZ = QZ(43432),
      nZ = QZ(43480),
      JZ = QZ(43513),
      cZ = QZ(43494);
    class bZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.frameDurationS = QZ, this.onFragment = sZ, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = fZ, this.lastTimestampUs = fZ;
        const GZ = ZZ => {
          this.boxes.push(ZZ)
        };
        this.output = new hZ.b({
          format: new oZ.h({
            fastStart: "fragmented",
            minimumFragmentDuration: aZ,
            onFtyp: GZ,
            onMoov: GZ,
            onMoof: GZ,
            onMdat: ZZ => {
              GZ(ZZ), this.fragmentDone()
            }
          }),
          target: new nZ.f
        }), this.source = new JZ.k(ZZ), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ZZ, fZ) {
        const QZ = new Uint8Array(ZZ.byteLength);
        ZZ.copyTo(QZ), this.addData(QZ, ZZ.type, ZZ.timestamp, fZ)
      }
      addData(ZZ, fZ, QZ, aZ) {
        const sZ = new cZ.e(ZZ, fZ, (QZ - this.firstTimestampUs) / 1e6, this.frameDurationS),
          GZ = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, QZ), this.pending = this.pending.then((() => (this.addingTimestampUs = QZ, this.source.add(sZ, GZ ? {
          decoderConfig: aZ
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ZZ;
        const fZ = AZ(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: fZ,
          endUs: null !== (ZZ = this.addingTimestampUs) && void 0 !== ZZ ? ZZ : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function AZ(ZZ) {
      const fZ = new Uint8Array(ZZ.reduce(((ZZ, fZ) => ZZ + fZ.byteLength), 0));
      let QZ = 0;
      for (const aZ of ZZ) fZ.set(aZ, QZ), QZ += aZ.byteLength;
      return fZ
    }
    QZ(43311);

    function WZ(ZZ, fZ, QZ, aZ) {
      const sZ = ZZ / 1e3 + QZ;
      return {
        startMs: sZ,
        endMs: sZ + fZ / 1e3 + 1e3 / aZ
      }
    }
    const SZ = 2,
      LZ = 18e5;

    function eZ(ZZ, fZ) {
      const QZ = fZ[fZ.length - 1].timestampUs - ZZ.firstTimestampUs,
        {
          startMs: aZ,
          endMs: sZ
        } = WZ(ZZ.firstTimestampUs, QZ, ZZ.epochOffsetMs, ZZ.fps);
      return {
        startMs: Math.round(aZ),
        endMs: Math.round(sZ),
        width: ZZ.width,
        height: ZZ.height,
        codec: ZZ.codec
      }
    }
    async function MZ(ZZ, fZ) {
      const QZ = [],
        aZ = new bZ(ZZ.containerCodec, ZZ.firstTimestampUs, 1 / ZZ.fps, SZ, (ZZ => {
          let {
            bytes: fZ
          } = ZZ;
          QZ.push(fZ)
        }));
      for (const sZ of fZ) aZ.addData(sZ.data, sZ.key ? "key" : "delta", sZ.timestampUs, ZZ.decoderConfig);
      return await aZ.finish(), AZ(QZ).buffer
    }

    function XZ(ZZ, fZ, QZ) {
      var aZ;
      const sZ = null === (aZ = ZZ.videoProgress) || void 0 === aZ ? void 0 : aZ.find((ZZ => ZZ.segmentId === fZ));
      return void 0 !== sZ && (null === QZ || sZ.partsLanded > QZ.partsLanded) ? sZ : QZ
    }
    const dZ = 6e5;
    async function EZ(ZZ, fZ) {
      const QZ = {
        recordingId: fZ.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ZZ.nowMs() > ZZ.lateUploadUntilMs(fZ) - dZ) return {
        ...QZ,
        outcome: "expired"
      };
      const aZ = new Set;
      let sZ;
      try {
        sZ = await async function(ZZ, fZ, QZ, aZ) {
          const {
            partJoiner: sZ
          } = fZ;
          if (void 0 === sZ) return QZ;
          const GZ = ZZ.nowMs() > fZ.manifest.endedAtMs + LZ,
            pZ = new Map;
          for (const {
              header: rZ,
              sequence: NZ,
              progress: gZ
            }
            of QZ.video)
            if (null !== NZ && null === XZ(fZ, rZ.segmentId, gZ)) {
              let fZ;
              try {
                fZ = await ZZ.releaseJoined(sZ, NZ)
              } catch (yZ) {
                if (!GZ) {
                  aZ.add(rZ.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${NZ} in time; uploading it from the journal.`, yZ), fZ = null
              }
              null !== fZ && pZ.set(rZ.segmentId, fZ)
            } return {
            ...QZ,
            joined: pZ
          }
        }(ZZ, fZ, await ZZ.store.read(fZ), aZ)
      } catch (JZ) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${fZ.recordingId}; trying again later.`, JZ), {
          ...QZ,
          outcome: "retryLater"
        }
      }
      const GZ = [],
        pZ = {
          ...fZ.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...sZ.dom.length + sZ.domTails.length > 0 ? {
            domSegments: GZ
          } : {}
        },
        yZ = () => pZ.videoSegments.length + pZ.telemetrySegments.length + GZ.length > 0,
        rZ = function(ZZ, fZ) {
          let QZ = ZZ.video.reduce(((ZZ, fZ) => {
            let {
              sequence: QZ
            } = fZ;
            return null === QZ ? ZZ : Math.max(ZZ, QZ + 1)
          }), fZ.nextVideoSequence);
          return {
            segments: [...ZZ.video].sort(((ZZ, fZ) => ZZ.header.segmentId - fZ.header.segmentId)).map((aZ => {
              var sZ, GZ, pZ;
              let {
                header: yZ,
                sequence: rZ,
                progress: NZ,
                chunks: gZ
              } = aZ;
              const IZ = XZ(fZ, yZ.segmentId, NZ),
                CZ = null === (sZ = ZZ.joined) || void 0 === sZ ? void 0 : sZ.get(yZ.segmentId),
                KZ = null !== rZ && void 0 !== CZ ? {
                  sequence: rZ,
                  ...CZ.meta
                } : null !== rZ && null !== IZ ? {
                  sequence: rZ,
                  ...IZ.meta,
                  startMs: Math.round(IZ.meta.startMs),
                  endMs: Math.round(IZ.meta.endMs),
                  parts: IZ.partsLanded
                } : null,
                vZ = null !== (GZ = null !== (pZ = null === CZ || void 0 === CZ ? void 0 : CZ.completeUntilUs) && void 0 !== pZ ? pZ : null === IZ || void 0 === IZ ? void 0 : IZ.completeUntilUs) && void 0 !== GZ ? GZ : null,
                uZ = function(ZZ) {
                  const fZ = [...ZZ].sort(((ZZ, fZ) => ZZ.index - fZ.index)),
                    QZ = [];
                  for (const aZ of fZ) {
                    if (0 === QZ.length ? !aZ.key : aZ.index !== QZ[0].index + QZ.length) break;
                    QZ.push(aZ)
                  }
                  return QZ
                }(null === vZ ? gZ : gZ.filter((ZZ => ZZ.timestampUs >= vZ))),
                qZ = 0 === uZ.length ? null : {
                  sequence: QZ++,
                  header: {
                    ...yZ,
                    firstTimestampUs: uZ[0].timestampUs
                  },
                  chunks: uZ
                };
              return {
                segmentId: yZ.segmentId,
                landed: KZ,
                tail: qZ
              }
            })),
            nextSequence: QZ
          }
        }(sZ, fZ),
        NZ = function(ZZ, fZ) {
          var QZ;
          let aZ = ZZ.dom.reduce(((ZZ, fZ) => {
            let {
              sequence: QZ
            } = fZ;
            return Math.max(ZZ, QZ + 1)
          }), null !== (QZ = fZ.nextDomSequence) && void 0 !== QZ ? QZ : 0);
          const sZ = [...ZZ.domTails].sort(((ZZ, fZ) => ZZ.chunkIndex - fZ.chunkIndex || ZZ.fromChar - fZ.fromChar)),
            GZ = [];
          for (const pZ of sZ) {
            const ZZ = GZ[GZ.length - 1],
              fZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.chunkIndex) === pZ.chunkIndex;
            pZ.fromChar === (fZ ? ZZ.text.length : 0) && (fZ ? (ZZ.text += pZ.text, ZZ.last = pZ) : GZ.push({
              chunkIndex: pZ.chunkIndex,
              sequence: aZ++,
              text: pZ.text,
              last: pZ
            }))
          }
          return {
            tails: GZ,
            nextSequence: aZ
          }
        }(sZ, fZ),
        gZ = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let IZ = !1;
      const CZ = async () => {
        if (0 !== gZ.timelineUuids.length) try {
          await ZZ.store.forgetSent(fZ, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: gZ.timelineUuids
          })
        } catch (JZ) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${fZ.recordingId} from its journal.`, JZ)
        }
      }, KZ = async sZ => {
        let GZ = !1;
        if (yZ()) {
          const yZ = await zZ(ZZ, fZ, pZ);
          if ("retryLater" === sZ && "uploaded" === yZ) {
            GZ = !0;
            try {
              var IZ;
              const QZ = NZ.tails.find((ZZ => {
                  let {
                    chunkIndex: fZ
                  } = ZZ;
                  return !gZ.domTailChunks.includes(fZ)
                })),
                aZ = null !== (IZ = null === QZ || void 0 === QZ ? void 0 : QZ.sequence) && void 0 !== IZ ? IZ : NZ.nextSequence;
              await ZZ.store.forgetSent({
                ...fZ,
                nextVideoSequence: rZ.nextSequence,
                nextDomSequence: aZ
              }, gZ)
            } catch (JZ) {
              console.warn(`Session replay couldn't drop what it sent of ${fZ.recordingId} from its journal.`, JZ)
            }
          }
          if ("refused" === yZ && aZ.size > 0) return {
            ...QZ,
            outcome: "refused"
          }
        }
        return "retryLater" !== sZ || GZ || await CZ(), {
          ...QZ,
          outcome: sZ
        }
      };
      for (const {
          segmentId: vZ,
          landed: zZ,
          tail: cZ
        }
        of rZ.segments)
        if (!aZ.has(vZ)) {
          if (null !== zZ && pZ.videoSegments.push(zZ), null !== cZ) {
            const aZ = await qZ(ZZ, fZ, {
              kind: "video",
              sequence: cZ.sequence,
              contentType: "video/mp4",
              bytes: () => ZZ.mux(cZ.header, cZ.chunks)
            });
            if ("retryLater" === aZ) return await KZ(aZ);
            "refused" === aZ ? IZ = !0 : (pZ.videoSegments.push({
              sequence: cZ.sequence,
              ...eZ(cZ.header, cZ.chunks)
            }), QZ.videoSegments++)
          }
          gZ.videoSegmentIds.push(vZ)
        } const uZ = [...sZ.telemetry].sort(((ZZ, fZ) => ZZ.sequence - fZ.sequence));
      for (const vZ of uZ) {
        const aZ = vZ.landed ? "uploaded" : await qZ(ZZ, fZ, {
          kind: "telemetry",
          sequence: vZ.sequence,
          contentType: "application/octet-stream",
          bytes: async () => vZ.bytes
        });
        if ("retryLater" === aZ) return await KZ(aZ);
        gZ.telemetrySequences.push(vZ.sequence), "refused" !== aZ ? (pZ.telemetrySegments.push({
          sequence: vZ.sequence,
          startMs: Math.round(vZ.startMs),
          endMs: Math.round(vZ.endMs)
        }), QZ.telemetrySegments++) : IZ = !0
      }
      const hZ = [...sZ.dom].sort(((ZZ, fZ) => ZZ.sequence - fZ.sequence));
      for (const {
          sequence: vZ,
          chunk: zZ,
          bytes: cZ
        }
        of hZ) {
        const aZ = null === cZ ? "uploaded" : await qZ(ZZ, fZ, {
          kind: "dom",
          sequence: vZ,
          contentType: "application/octet-stream",
          bytes: async () => cZ
        });
        if ("retryLater" === aZ) return await KZ(aZ);
        gZ.domSequences.push(vZ), GZ.push({
          sequence: vZ,
          ...zZ
        }), "uploaded" === aZ && QZ.domSegments++
      }
      for (const {
          chunkIndex: vZ,
          sequence: zZ,
          text: cZ,
          last: bZ
        }
        of NZ.tails) {
        let aZ;
        const sZ = await qZ(ZZ, fZ, {
          kind: "dom",
          sequence: zZ,
          contentType: "application/octet-stream",
          bytes: async () => (aZ = await ZZ.packDom(cZ), aZ.bytes.buffer)
        });
        if ("retryLater" === sZ) return await KZ(sZ);
        if (gZ.domTailChunks.push(vZ), "refused" === sZ) {
          IZ = !0;
          continue
        }
        const {
          bytes: pZ,
          inflatedBytes: yZ
        } = aZ, {
          startMs: rZ,
          endMs: NZ,
          summary: CZ
        } = bZ;
        GZ.push({
          sequence: zZ,
          startMs: rZ,
          endMs: NZ,
          byteLength: pZ.byteLength,
          summary: {
            ...CZ,
            size: yZ
          }
        }), QZ.domSegments++
      }
      const oZ = await async function(ZZ, fZ, QZ, aZ) {
        var sZ;
        const GZ = null === (sZ = fZ.endpoints) || void 0 === sZ ? void 0 : sZ.timeline;
        let pZ = 0;
        if (void 0 === GZ || 0 === QZ.timeline.length) return {
          outcome: "done",
          sentEvents: pZ
        };
        const yZ = [...QZ.timeline].sort(((ZZ, fZ) => ZZ.event.timestampMs - fZ.event.timestampMs)).map((ZZ => {
            let {
              event: fZ
            } = ZZ;
            return fZ
          })),
          rZ = (0, vZ.g)(fZ.uploadToken, yZ, GZ, ZZ.nowMs());
        for (const [NZ, gZ] of rZ.entries()) {
          if (!ZZ.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: pZ
          };
          const fZ = await ZZ.postTimeline(GZ.url, {
            ...gZ,
            sentAtMs: ZZ.nowMs()
          });
          if ("retryLater" === fZ) return {
            outcome: fZ,
            sentEvents: pZ
          };
          if ("refused" === fZ) {
            for (const {
                uuid: ZZ
              }
              of rZ.slice(NZ).flatMap((ZZ => ZZ.events))) aZ.timelineUuids.push(ZZ);
            return {
              outcome: "done",
              sentEvents: pZ
            }
          }
          for (const {
              uuid: ZZ
            }
            of gZ.events) aZ.timelineUuids.push(ZZ);
          "uploaded" === fZ && (pZ += gZ.events.length)
        }
        return {
          outcome: "done",
          sentEvents: pZ
        }
      }(ZZ, fZ, sZ, gZ);
      if (QZ.timelineEvents = oZ.sentEvents, aZ.size > 0 || "retryLater" === oZ.outcome) return await KZ("retryLater");
      if (!yZ()) return IZ ? {
        ...QZ,
        outcome: "refused"
      } : oZ.sentEvents > 0 ? {
        ...QZ,
        outcome: "uploaded"
      } : QZ;
      const nZ = await zZ(ZZ, fZ, pZ);
      return "retryLater" === nZ && await CZ(), {
        ...QZ,
        outcome: nZ
      }
    }
    var tZ = QZ(43347),
      iZ = QZ(43360);
    async function HZ() {
      const ZZ = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!CZ.d.supported || void 0 === ZZ) return;
      const fZ = new CZ.d,
        QZ = new tZ.c,
        rZ = new GZ.d,
        NZ = await async function(ZZ) {
          const fZ = [];
          for (const aZ of await ZZ.store.listRecordings()) {
            let sZ = {
              recordingId: aZ.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ZZ.withLock(aZ.recordingId, (async () => {
                const fZ = (await ZZ.store.listRecordings()).find((ZZ => {
                  let {
                    recordingId: fZ
                  } = ZZ;
                  return fZ === aZ.recordingId
                }));
                if (void 0 !== fZ) {
                  try {
                    sZ = await EZ(ZZ, fZ)
                  } catch (QZ) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${aZ.recordingId}; forgetting it.`, QZ), sZ = {
                      ...sZ,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== sZ.outcome && await ZZ.store.deleteRecording(aZ.recordingId)
                } else sZ = {
                  ...sZ,
                  outcome: "nothing"
                }
              }))
            } catch (QZ) {
              console.warn(`Session replay couldn't forget ${aZ.recordingId}'s journal.`, QZ)
            }
            fZ.push(sZ)
          }
          return fZ
        }({
          store: fZ,
          transportFor: ZZ => {
            var fZ;
            return new iZ.h((null !== (fZ = ZZ.endpoints) && void 0 !== fZ ? fZ : (0, yZ.e)()).segmentUploadUrl, {
              relay: QZ.for(ZZ)
            })
          },
          postManifest: (ZZ, fZ) => {
            var QZ;
            return (0, IZ.b)((null !== (QZ = ZZ.endpoints) && void 0 !== QZ ? QZ : (0, yZ.e)()).manifestUrl, fZ)
          },
          withLock: async (fZ, QZ) => {
            await ZZ.request((0, KZ.r)(fZ), {
              ifAvailable: !0
            }, (async ZZ => {
              null !== ZZ && await QZ()
            }))
          },
          postTimeline: vZ.c,
          mux: MZ,
          packDom: ZZ => rZ.pack(ZZ).catch((() => (0, pZ.d)(ZZ))),
          releaseJoined: gZ,
          nowMs: Date.now,
          lateUploadUntilMs: ZZ => {
            var fZ;
            return null !== (fZ = ZZ.lateUploadUntilMs) && void 0 !== fZ ? fZ : ZZ.expiresAtMs + aZ.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          rZ.close()
        }));
      for (const aZ of NZ) "live" !== aZ.outcome && console.info(`Session replay: ${aZ.outcome} what an earlier page load left of ${aZ.recordingId} (${aZ.videoSegments} video, ${aZ.telemetrySegments} telemetry, ${aZ.domSegments} page recording, ${aZ.timelineEvents} timeline events).`);
      0 === (await fZ.listRecordings()).length && sZ.j.removeItem(KZ.l)
    }
  },
  43402: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      e: () => yZ,
      g: () => pZ
    });
    var aZ = QZ(43336),
      sZ = QZ(1532);
    const GZ = 3e4;

    function pZ(ZZ, fZ, QZ, sZ) {
      const GZ = (0, aZ.f)(JSON.stringify({
          uploadToken: ZZ,
          sentAtMs: sZ,
          events: []
        })),
        pZ = [];
      let yZ = [],
        rZ = GZ;
      for (const NZ of fZ) {
        const fZ = (0, aZ.f)(JSON.stringify(NZ)) + 1;
        yZ.length > 0 && (yZ.length >= QZ.maxEvents || rZ + fZ > QZ.maxBodyBytes) && (pZ.push({
          uploadToken: ZZ,
          sentAtMs: sZ,
          events: yZ
        }), yZ = [], rZ = GZ), yZ.push(NZ), rZ += fZ
      }
      return yZ.length > 0 && pZ.push({
        uploadToken: ZZ,
        sentAtMs: sZ,
        events: yZ
      }), pZ
    }
    async function yZ(ZZ) {
      if (!ZZ.ok) return {
        outcome: 408 === ZZ.status || 429 === ZZ.status || ZZ.status >= 500 ? "retryLater" : "dropped"
      };
      const fZ = await ZZ.json();
      return "rejected" in fZ ? {
        outcome: fZ.retryable ? "retryLater" : "refused",
        reason: fZ.reason
      } : {
        outcome: "sent"
      }
    }
    async function rZ(ZZ, fZ, QZ) {
      const aZ = (0, sZ.v)(GZ);
      try {
        const GZ = await fetch(ZZ, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(fZ),
            signal: void 0 === QZ ? aZ : (0, sZ.m)([aZ, QZ])
          }),
          {
            outcome: pZ,
            reason: rZ
          } = await yZ(GZ);
        return "refused" === pZ || "dropped" === pZ ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==rZ&&void 0!==rZ?rZ:GZ.status}`), pZ) : "sent" === pZ ? "uploaded" : "retryLater"
      } catch (pZ) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", pZ), "retryLater"
      }
    }
  },
  43485: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);