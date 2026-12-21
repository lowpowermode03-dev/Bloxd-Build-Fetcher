export const id = 73;
export const ids = [73];
export const modules = {
  42460: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      recoverReplayTails: () => gE
    });
    var uE = XE(42362),
      OE = XE(51),
      pE = XE(42346),
      lE = XE(42331),
      UE = XE(42357),
      DE = XE(1562);
    const qE = 35e3;
    async function CE(EE, mE, XE) {
      const uE = {
          token: EE.token,
          sequence: mE
        },
        OE = (0, DE.y)(qE),
        pE = void 0 === XE ? OE : (0, DE.q)([XE, OE]);
      let lE = !1;
      try {
        const mE = await fetch(EE.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(uE),
          signal: pE
        });
        if (503 === mE.status) {
          const {
            reason: EE
          } = await mE.json();
          lE = "release_retrying" === EE || "shutting_down" === EE
        }
        if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
        const XE = await mE.json();
        return "stored" === XE.outcome ? XE.stored : null
      } catch (UE) {
        if (pE.aborted || lE) throw UE;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${mE}; uploading it from the journal.`, UE), null
      }
    }
    var IE = XE(42383),
      cE = XE(42430),
      LE = XE(7302),
      ME = XE(42452);
    var eE = XE(42391);
    async function AE(EE, mE, XE) {
      if (!EE.mayStartUpload()) return "retryLater";
      const {
        kind: uE,
        sequence: OE,
        contentType: pE
      } = XE;
      let lE;
      try {
        lE = await XE.bytes()
      } catch (UE) {
        return console.warn(`Session replay couldn't mux late ${uE} segment ${OE}; skipping it.`, UE), "refused"
      }
      try {
        const XE = EE.transportFor(mE),
          UE = await XE.requestPutUrl({
            uploadToken: mE.uploadToken,
            kind: uE,
            sequence: OE,
            contentType: pE,
            byteLength: lE.byteLength,
            late: !0
          });
        return "rejected" in UE ? (console.warn(`Session replay late ${uE} segment ${OE} refused: ${UE.reason}`), UE.retryable ? "retryLater" : "refused") : (await XE.put(UE.uploadUrl, lE, pE, UE.ifNoneMatch), "uploaded")
      } catch (UE) {
        return console.warn(`Session replay late ${uE} segment ${OE} upload failed; trying again later.`, UE), "retryLater"
      }
    }
    async function PE(EE, mE, XE) {
      var uE;
      const OE = EE.nowMs(),
        pE = (null !== (uE = XE.domSegments) && void 0 !== uE ? uE : []).filter((EE => EE.endMs <= OE));
      for (const lE of [...XE.videoSegments, ...XE.telemetrySegments, ...pE]) XE.endedAtMs = Math.max(XE.endedAtMs, lE.endMs);
      for (const lE of (0, eE.e)({
          uploadToken: mE.uploadToken,
          manifest: XE,
          creatorGrants: [],
          late: !0
        })) {
        const XE = await EE.postManifest(mE, lE);
        if ("uploaded" !== XE) return XE
      }
      return "uploaded"
    }
    var oE = XE(42467),
      JE = XE(42482),
      TE = XE(42544),
      yE = XE(42575),
      bE = XE(42558);
    class HE {
      constructor(EE, mE, XE, uE, OE) {
        this.frameDurationS = XE, this.onFragment = OE, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = mE, this.lastTimestampUs = mE;
        const pE = EE => {
          this.boxes.push(EE)
        };
        this.output = new oE.e({
          format: new JE.h({
            fastStart: "fragmented",
            minimumFragmentDuration: uE,
            onFtyp: pE,
            onMoov: pE,
            onMoof: pE,
            onMdat: EE => {
              pE(EE), this.fragmentDone()
            }
          }),
          target: new TE.e
        }), this.source = new yE.i(EE), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(EE, mE) {
        const XE = new Uint8Array(EE.byteLength);
        EE.copyTo(XE), this.addData(XE, EE.type, EE.timestamp, mE)
      }
      addData(EE, mE, XE, uE) {
        const OE = new bE.e(EE, mE, (XE - this.firstTimestampUs) / 1e6, this.frameDurationS),
          pE = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, XE), this.pending = this.pending.then((() => (this.addingTimestampUs = XE, this.source.add(OE, pE ? {
          decoderConfig: uE
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var EE;
        const mE = hE(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: mE,
          endUs: null !== (EE = this.addingTimestampUs) && void 0 !== EE ? EE : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function hE(EE) {
      const mE = new Uint8Array(EE.reduce(((EE, mE) => EE + mE.byteLength), 0));
      let XE = 0;
      for (const uE of EE) mE.set(uE, XE), XE += uE.byteLength;
      return mE
    }
    XE(42353);

    function jE(EE, mE, XE, uE) {
      const OE = EE / 1e3 + XE;
      return {
        startMs: OE,
        endMs: OE + mE / 1e3 + 1e3 / uE
      }
    }
    const zE = 2,
      QE = 18e5;

    function SE(EE, mE) {
      const XE = mE[mE.length - 1].timestampUs - EE.firstTimestampUs,
        {
          startMs: uE,
          endMs: OE
        } = jE(EE.firstTimestampUs, XE, EE.epochOffsetMs, EE.fps);
      return {
        startMs: Math.round(uE),
        endMs: Math.round(OE),
        width: EE.width,
        height: EE.height,
        codec: EE.codec
      }
    }
    async function iE(EE, mE) {
      const XE = [],
        uE = new HE(EE.containerCodec, EE.firstTimestampUs, 1 / EE.fps, zE, (EE => {
          let {
            bytes: mE
          } = EE;
          XE.push(mE)
        }));
      for (const OE of mE) uE.addData(OE.data, OE.key ? "key" : "delta", OE.timestampUs, EE.decoderConfig);
      return await uE.finish(), hE(XE).buffer
    }

    function sE(EE, mE, XE) {
      var uE;
      const OE = null === (uE = EE.videoProgress) || void 0 === uE ? void 0 : uE.find((EE => EE.segmentId === mE));
      return void 0 !== OE && (null === XE || OE.partsLanded > XE.partsLanded) ? OE : XE
    }
    const RE = 6e5;
    async function BE(EE, mE) {
      const XE = {
        recordingId: mE.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (EE.nowMs() > EE.lateUploadUntilMs(mE) - RE) return {
        ...XE,
        outcome: "expired"
      };
      const uE = new Set;
      let OE;
      try {
        OE = await async function(EE, mE, XE, uE) {
          const {
            partJoiner: OE
          } = mE;
          if (void 0 === OE) return XE;
          const pE = EE.nowMs() > mE.manifest.endedAtMs + QE,
            lE = new Map;
          for (const {
              header: DE,
              sequence: qE,
              progress: CE
            }
            of XE.video)
            if (null !== qE && null === sE(mE, DE.segmentId, CE)) {
              let mE;
              try {
                mE = await EE.releaseJoined(OE, qE)
              } catch (UE) {
                if (!pE) {
                  uE.add(DE.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${qE} in time; uploading it from the journal.`, UE), mE = null
              }
              null !== mE && lE.set(DE.segmentId, mE)
            } return {
            ...XE,
            joined: lE
          }
        }(EE, mE, await EE.store.read(mE), uE)
      } catch (yE) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${mE.recordingId}; trying again later.`, yE), {
          ...XE,
          outcome: "retryLater"
        }
      }
      const pE = [],
        lE = {
          ...mE.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...OE.dom.length + OE.domTails.length > 0 ? {
            domSegments: pE
          } : {}
        },
        UE = () => lE.videoSegments.length + lE.telemetrySegments.length + pE.length > 0,
        DE = function(EE, mE) {
          let XE = EE.video.reduce(((EE, mE) => {
            let {
              sequence: XE
            } = mE;
            return null === XE ? EE : Math.max(EE, XE + 1)
          }), mE.nextVideoSequence);
          return {
            segments: [...EE.video].sort(((EE, mE) => EE.header.segmentId - mE.header.segmentId)).map((uE => {
              var OE, pE, lE;
              let {
                header: UE,
                sequence: DE,
                progress: qE,
                chunks: CE
              } = uE;
              const IE = sE(mE, UE.segmentId, qE),
                cE = null === (OE = EE.joined) || void 0 === OE ? void 0 : OE.get(UE.segmentId),
                LE = null !== DE && void 0 !== cE ? {
                  sequence: DE,
                  ...cE.meta
                } : null !== DE && null !== IE ? {
                  sequence: DE,
                  ...IE.meta,
                  startMs: Math.round(IE.meta.startMs),
                  endMs: Math.round(IE.meta.endMs),
                  parts: IE.partsLanded
                } : null,
                ME = null !== (pE = null !== (lE = null === cE || void 0 === cE ? void 0 : cE.completeUntilUs) && void 0 !== lE ? lE : null === IE || void 0 === IE ? void 0 : IE.completeUntilUs) && void 0 !== pE ? pE : null,
                eE = function(EE) {
                  const mE = [...EE].sort(((EE, mE) => EE.index - mE.index)),
                    XE = [];
                  for (const uE of mE) {
                    if (0 === XE.length ? !uE.key : uE.index !== XE[0].index + XE.length) break;
                    XE.push(uE)
                  }
                  return XE
                }(null === ME ? CE : CE.filter((EE => EE.timestampUs >= ME))),
                AE = 0 === eE.length ? null : {
                  sequence: XE++,
                  header: {
                    ...UE,
                    firstTimestampUs: eE[0].timestampUs
                  },
                  chunks: eE
                };
              return {
                segmentId: UE.segmentId,
                landed: LE,
                tail: AE
              }
            })),
            nextSequence: XE
          }
        }(OE, mE),
        qE = function(EE, mE) {
          var XE;
          let uE = EE.dom.reduce(((EE, mE) => {
            let {
              sequence: XE
            } = mE;
            return Math.max(EE, XE + 1)
          }), null !== (XE = mE.nextDomSequence) && void 0 !== XE ? XE : 0);
          const OE = [...EE.domTails].sort(((EE, mE) => EE.chunkIndex - mE.chunkIndex || EE.fromChar - mE.fromChar)),
            pE = [];
          for (const lE of OE) {
            const EE = pE[pE.length - 1],
              mE = (null === EE || void 0 === EE ? void 0 : EE.chunkIndex) === lE.chunkIndex;
            lE.fromChar === (mE ? EE.text.length : 0) && (mE ? (EE.text += lE.text, EE.last = lE) : pE.push({
              chunkIndex: lE.chunkIndex,
              sequence: uE++,
              text: lE.text,
              last: lE
            }))
          }
          return {
            tails: pE,
            nextSequence: uE
          }
        }(OE, mE),
        CE = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let IE = !1;
      const cE = async () => {
        if (0 !== CE.timelineUuids.length) try {
          await EE.store.forgetSent(mE, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: CE.timelineUuids
          })
        } catch (yE) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${mE.recordingId} from its journal.`, yE)
        }
      }, LE = async OE => {
        let pE = !1;
        if (UE()) {
          const UE = await PE(EE, mE, lE);
          if ("retryLater" === OE && "uploaded" === UE) {
            pE = !0;
            try {
              var IE;
              const XE = qE.tails.find((EE => {
                  let {
                    chunkIndex: mE
                  } = EE;
                  return !CE.domTailChunks.includes(mE)
                })),
                uE = null !== (IE = null === XE || void 0 === XE ? void 0 : XE.sequence) && void 0 !== IE ? IE : qE.nextSequence;
              await EE.store.forgetSent({
                ...mE,
                nextVideoSequence: DE.nextSequence,
                nextDomSequence: uE
              }, CE)
            } catch (yE) {
              console.warn(`Session replay couldn't drop what it sent of ${mE.recordingId} from its journal.`, yE)
            }
          }
          if ("refused" === UE && uE.size > 0) return {
            ...XE,
            outcome: "refused"
          }
        }
        return "retryLater" !== OE || pE || await cE(), {
          ...XE,
          outcome: OE
        }
      };
      for (const {
          segmentId: ME,
          landed: PE,
          tail: bE
        }
        of DE.segments)
        if (!uE.has(ME)) {
          if (null !== PE && lE.videoSegments.push(PE), null !== bE) {
            const uE = await AE(EE, mE, {
              kind: "video",
              sequence: bE.sequence,
              contentType: "video/mp4",
              bytes: () => EE.mux(bE.header, bE.chunks)
            });
            if ("retryLater" === uE) return await LE(uE);
            "refused" === uE ? IE = !0 : (lE.videoSegments.push({
              sequence: bE.sequence,
              ...SE(bE.header, bE.chunks)
            }), XE.videoSegments++)
          }
          CE.videoSegmentIds.push(ME)
        } const eE = [...OE.telemetry].sort(((EE, mE) => EE.sequence - mE.sequence));
      for (const ME of eE) {
        const uE = ME.landed ? "uploaded" : await AE(EE, mE, {
          kind: "telemetry",
          sequence: ME.sequence,
          contentType: "application/octet-stream",
          bytes: async () => ME.bytes
        });
        if ("retryLater" === uE) return await LE(uE);
        CE.telemetrySequences.push(ME.sequence), "refused" !== uE ? (lE.telemetrySegments.push({
          sequence: ME.sequence,
          startMs: Math.round(ME.startMs),
          endMs: Math.round(ME.endMs)
        }), XE.telemetrySegments++) : IE = !0
      }
      const oE = [...OE.dom].sort(((EE, mE) => EE.sequence - mE.sequence));
      for (const {
          sequence: ME,
          chunk: PE,
          bytes: bE
        }
        of oE) {
        const uE = null === bE ? "uploaded" : await AE(EE, mE, {
          kind: "dom",
          sequence: ME,
          contentType: "application/octet-stream",
          bytes: async () => bE
        });
        if ("retryLater" === uE) return await LE(uE);
        CE.domSequences.push(ME), pE.push({
          sequence: ME,
          ...PE
        }), "uploaded" === uE && XE.domSegments++
      }
      for (const {
          chunkIndex: ME,
          sequence: PE,
          text: bE,
          last: HE
        }
        of qE.tails) {
        let uE;
        const OE = await AE(EE, mE, {
          kind: "dom",
          sequence: PE,
          contentType: "application/octet-stream",
          bytes: async () => (uE = await EE.packDom(bE), uE.bytes.buffer)
        });
        if ("retryLater" === OE) return await LE(OE);
        if (CE.domTailChunks.push(ME), "refused" === OE) {
          IE = !0;
          continue
        }
        const {
          bytes: lE,
          inflatedBytes: UE
        } = uE, {
          startMs: DE,
          endMs: qE,
          summary: cE
        } = HE;
        pE.push({
          sequence: PE,
          startMs: DE,
          endMs: qE,
          byteLength: lE.byteLength,
          summary: {
            ...cE,
            size: UE
          }
        }), XE.domSegments++
      }
      const JE = await async function(EE, mE, XE, uE) {
        var OE;
        const pE = null === (OE = mE.endpoints) || void 0 === OE ? void 0 : OE.timeline;
        let lE = 0;
        if (void 0 === pE || 0 === XE.timeline.length) return {
          outcome: "done",
          sentEvents: lE
        };
        const UE = [...XE.timeline].sort(((EE, mE) => EE.event.timestampMs - mE.event.timestampMs)).map((EE => {
            let {
              event: mE
            } = EE;
            return mE
          })),
          DE = (0, ME.g)(mE.uploadToken, UE, pE, EE.nowMs());
        for (const [qE, CE] of DE.entries()) {
          if (!EE.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: lE
          };
          const mE = await EE.postTimeline(pE.url, {
            ...CE,
            sentAtMs: EE.nowMs()
          });
          if ("retryLater" === mE) return {
            outcome: mE,
            sentEvents: lE
          };
          if ("refused" === mE) {
            for (const {
                uuid: EE
              }
              of DE.slice(qE).flatMap((EE => EE.events))) uE.timelineUuids.push(EE);
            return {
              outcome: "done",
              sentEvents: lE
            }
          }
          for (const {
              uuid: EE
            }
            of CE.events) uE.timelineUuids.push(EE);
          "uploaded" === mE && (lE += CE.events.length)
        }
        return {
          outcome: "done",
          sentEvents: lE
        }
      }(EE, mE, OE, CE);
      if (XE.timelineEvents = JE.sentEvents, uE.size > 0 || "retryLater" === JE.outcome) return await LE("retryLater");
      if (!UE()) return IE ? {
        ...XE,
        outcome: "refused"
      } : JE.sentEvents > 0 ? {
        ...XE,
        outcome: "uploaded"
      } : XE;
      const TE = await PE(EE, mE, lE);
      return "retryLater" === TE && await cE(), {
        ...XE,
        outcome: TE
      }
    }
    var fE = XE(42393),
      KE = XE(42400);
    async function gE() {
      const EE = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!cE.d.supported || void 0 === EE) return;
      const mE = new cE.d,
        XE = new fE.e,
        DE = new pE.e,
        qE = await async function(EE) {
          const mE = [];
          for (const uE of await EE.store.listRecordings()) {
            let OE = {
              recordingId: uE.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await EE.withLock(uE.recordingId, (async () => {
                const mE = (await EE.store.listRecordings()).find((EE => {
                  let {
                    recordingId: mE
                  } = EE;
                  return mE === uE.recordingId
                }));
                if (void 0 !== mE) {
                  try {
                    OE = await BE(EE, mE)
                  } catch (XE) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${uE.recordingId}; forgetting it.`, XE), OE = {
                      ...OE,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== OE.outcome && await EE.store.deleteRecording(uE.recordingId)
                } else OE = {
                  ...OE,
                  outcome: "nothing"
                }
              }))
            } catch (XE) {
              console.warn(`Session replay couldn't forget ${uE.recordingId}'s journal.`, XE)
            }
            mE.push(OE)
          }
          return mE
        }({
          store: mE,
          transportFor: EE => {
            var mE;
            return new KE.g((null !== (mE = EE.endpoints) && void 0 !== mE ? mE : (0, UE.c)()).segmentUploadUrl, {
              relay: XE.for(EE)
            })
          },
          postManifest: (EE, mE) => {
            var XE;
            return (0, IE.e)((null !== (XE = EE.endpoints) && void 0 !== XE ? XE : (0, UE.c)()).manifestUrl, mE)
          },
          withLock: async (mE, XE) => {
            await EE.request((0, LE.s)(mE), {
              ifAvailable: !0
            }, (async EE => {
              null !== EE && await XE()
            }))
          },
          postTimeline: ME.c,
          mux: iE,
          packDom: EE => DE.pack(EE).catch((() => (0, lE.d)(EE))),
          releaseJoined: CE,
          nowMs: Date.now,
          lateUploadUntilMs: EE => {
            var mE;
            return null !== (mE = EE.lateUploadUntilMs) && void 0 !== mE ? mE : EE.expiresAtMs + uE.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          DE.close()
        }));
      for (const uE of qE) "live" !== uE.outcome && console.info(`Session replay: ${uE.outcome} what an earlier page load left of ${uE.recordingId} (${uE.videoSegments} video, ${uE.telemetrySegments} telemetry, ${uE.domSegments} page recording, ${uE.timelineEvents} timeline events).`);
      0 === (await mE.listRecordings()).length && OE.f.removeItem(LE.l)
    }
  },
  42452: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      e: () => UE,
      g: () => lE
    });
    var uE = XE(42376),
      OE = XE(1562);
    const pE = 3e4;

    function lE(EE, mE, XE, OE) {
      const pE = (0, uE.i)(JSON.stringify({
          uploadToken: EE,
          sentAtMs: OE,
          events: []
        })),
        lE = [];
      let UE = [],
        DE = pE;
      for (const qE of mE) {
        const mE = (0, uE.i)(JSON.stringify(qE)) + 1;
        UE.length > 0 && (UE.length >= XE.maxEvents || DE + mE > XE.maxBodyBytes) && (lE.push({
          uploadToken: EE,
          sentAtMs: OE,
          events: UE
        }), UE = [], DE = pE), UE.push(qE), DE += mE
      }
      return UE.length > 0 && lE.push({
        uploadToken: EE,
        sentAtMs: OE,
        events: UE
      }), lE
    }
    async function UE(EE) {
      if (!EE.ok) return {
        outcome: 408 === EE.status || 429 === EE.status || EE.status >= 500 ? "retryLater" : "dropped"
      };
      const mE = await EE.json();
      return "rejected" in mE ? {
        outcome: mE.retryable ? "retryLater" : "refused",
        reason: mE.reason
      } : {
        outcome: "sent"
      }
    }
    async function DE(EE, mE, XE) {
      const uE = (0, OE.y)(pE);
      try {
        const pE = await fetch(EE, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(mE),
            signal: void 0 === XE ? uE : (0, OE.q)([uE, XE])
          }),
          {
            outcome: lE,
            reason: DE
          } = await UE(pE);
        return "refused" === lE || "dropped" === lE ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==DE&&void 0!==DE?DE:pE.status}`), lE) : "sent" === lE ? "uploaded" : "retryLater"
      } catch (lE) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", lE), "retryLater"
      }
    }
  },
  42553: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);