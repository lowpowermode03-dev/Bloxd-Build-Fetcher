export const id = 75;
export const ids = [75];
export const modules = {
  43649: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      recoverReplayTails: () => RD
    });
    var cD = aD(43543),
      mD = aD(44),
      kD = aD(43525),
      TD = aD(43506),
      vD = aD(43536),
      nD = aD(1546);
    const sD = 35e3;
    async function ID(DD, ED, aD) {
      const cD = {
          token: DD.token,
          sequence: ED
        },
        mD = (0, nD.F)(sD),
        kD = void 0 === aD ? mD : (0, nD.r)([aD, mD]);
      let TD = !1;
      try {
        const ED = await fetch(DD.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(cD),
          signal: kD
        });
        if (503 === ED.status) {
          const {
            reason: DD
          } = await ED.json();
          TD = "release_retrying" === DD || "shutting_down" === DD
        }
        if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
        const aD = await ED.json();
        return "stored" === aD.outcome ? aD.stored : null
      } catch (vD) {
        if (kD.aborted || TD) throw vD;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${ED}; uploading it from the journal.`, vD), null
      }
    }
    var uD = aD(43562),
      yD = aD(43618),
      SD = aD(7954),
      CD = aD(43646);
    var FD = aD(43570);
    async function jD(DD, ED, aD) {
      if (!DD.mayStartUpload()) return "retryLater";
      const {
        kind: cD,
        sequence: mD,
        contentType: kD
      } = aD;
      let TD;
      try {
        TD = await aD.bytes()
      } catch (vD) {
        return console.warn(`Session replay couldn't mux late ${cD} segment ${mD}; skipping it.`, vD), "refused"
      }
      try {
        const aD = DD.transportFor(ED),
          vD = await aD.requestPutUrl({
            uploadToken: ED.uploadToken,
            kind: cD,
            sequence: mD,
            contentType: kD,
            byteLength: TD.byteLength,
            late: !0
          });
        return "rejected" in vD ? (console.warn(`Session replay late ${cD} segment ${mD} refused: ${vD.reason}`), vD.retryable ? "retryLater" : "refused") : (await aD.put(vD.uploadUrl, TD, kD, vD.ifNoneMatch), "uploaded")
      } catch (vD) {
        return console.warn(`Session replay late ${cD} segment ${mD} upload failed; trying again later.`, vD), "retryLater"
      }
    }
    async function VD(DD, ED, aD) {
      var cD;
      const mD = DD.nowMs(),
        kD = (null !== (cD = aD.domSegments) && void 0 !== cD ? cD : []).filter((DD => DD.endMs <= mD));
      for (const TD of [...aD.videoSegments, ...aD.telemetrySegments, ...kD]) aD.endedAtMs = Math.max(aD.endedAtMs, TD.endMs);
      for (const TD of (0, FD.f)({
          uploadToken: ED.uploadToken,
          manifest: aD,
          creatorGrants: [],
          late: !0
        })) {
        const aD = await DD.postManifest(ED, TD);
        if ("uploaded" !== aD) return aD
      }
      return "uploaded"
    }
    var eD = aD(43652),
      bD = aD(43661),
      WD = aD(43709),
      wD = aD(43736),
      MD = aD(43718);
    class AD {
      constructor(DD, ED, aD, cD, mD) {
        this.frameDurationS = aD, this.onFragment = mD, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = ED, this.lastTimestampUs = ED;
        const kD = DD => {
          this.boxes.push(DD)
        };
        this.output = new eD.c({
          format: new bD.g({
            fastStart: "fragmented",
            minimumFragmentDuration: cD,
            onFtyp: kD,
            onMoov: kD,
            onMoof: kD,
            onMdat: DD => {
              kD(DD), this.fragmentDone()
            }
          }),
          target: new WD.c
        }), this.source = new wD.i(DD), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(DD, ED) {
        const aD = new Uint8Array(DD.byteLength);
        DD.copyTo(aD), this.addData(aD, DD.type, DD.timestamp, ED)
      }
      addData(DD, ED, aD, cD) {
        const mD = new MD.c(DD, ED, (aD - this.firstTimestampUs) / 1e6, this.frameDurationS),
          kD = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, aD), this.pending = this.pending.then((() => (this.addingTimestampUs = aD, this.source.add(mD, kD ? {
          decoderConfig: cD
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var DD;
        const ED = PD(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: ED,
          endUs: null !== (DD = this.addingTimestampUs) && void 0 !== DD ? DD : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function PD(DD) {
      const ED = new Uint8Array(DD.reduce(((DD, ED) => DD + ED.byteLength), 0));
      let aD = 0;
      for (const cD of DD) ED.set(cD, aD), aD += cD.byteLength;
      return ED
    }
    aD(43530);

    function ND(DD, ED, aD, cD) {
      const mD = DD / 1e3 + aD;
      return {
        startMs: mD,
        endMs: mD + ED / 1e3 + 1e3 / cD
      }
    }
    const GD = 2,
      tD = 18e5;

    function KD(DD, ED) {
      const aD = ED[ED.length - 1].timestampUs - DD.firstTimestampUs,
        {
          startMs: cD,
          endMs: mD
        } = ND(DD.firstTimestampUs, aD, DD.epochOffsetMs, DD.fps);
      return {
        startMs: Math.round(cD),
        endMs: Math.round(mD),
        width: DD.width,
        height: DD.height,
        codec: DD.codec
      }
    }
    async function HD(DD, ED) {
      const aD = [],
        cD = new AD(DD.containerCodec, DD.firstTimestampUs, 1 / DD.fps, GD, (DD => {
          let {
            bytes: ED
          } = DD;
          aD.push(ED)
        }));
      for (const mD of ED) cD.addData(mD.data, mD.key ? "key" : "delta", mD.timestampUs, DD.decoderConfig);
      return await cD.finish(), PD(aD).buffer
    }

    function QD(DD, ED, aD) {
      var cD;
      const mD = null === (cD = DD.videoProgress) || void 0 === cD ? void 0 : cD.find((DD => DD.segmentId === ED));
      return void 0 !== mD && (null === aD || mD.partsLanded > aD.partsLanded) ? mD : aD
    }
    const rD = 6e5;
    async function qD(DD, ED) {
      const aD = {
        recordingId: ED.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (DD.nowMs() > DD.lateUploadUntilMs(ED) - rD) return {
        ...aD,
        outcome: "expired"
      };
      const cD = new Set;
      let mD;
      try {
        mD = await async function(DD, ED, aD, cD) {
          const {
            partJoiner: mD
          } = ED;
          if (void 0 === mD) return aD;
          const kD = DD.nowMs() > ED.manifest.endedAtMs + tD,
            TD = new Map;
          for (const {
              header: nD,
              sequence: sD,
              progress: ID
            }
            of aD.video)
            if (null !== sD && null === QD(ED, nD.segmentId, ID)) {
              let ED;
              try {
                ED = await DD.releaseJoined(mD, sD)
              } catch (vD) {
                if (!kD) {
                  cD.add(nD.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${sD} in time; uploading it from the journal.`, vD), ED = null
              }
              null !== ED && TD.set(nD.segmentId, ED)
            } return {
            ...aD,
            joined: TD
          }
        }(DD, ED, await DD.store.read(ED), cD)
      } catch (wD) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${ED.recordingId}; trying again later.`, wD), {
          ...aD,
          outcome: "retryLater"
        }
      }
      const kD = [],
        TD = {
          ...ED.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...mD.dom.length + mD.domTails.length > 0 ? {
            domSegments: kD
          } : {}
        },
        vD = () => TD.videoSegments.length + TD.telemetrySegments.length + kD.length > 0,
        nD = function(DD, ED) {
          let aD = DD.video.reduce(((DD, ED) => {
            let {
              sequence: aD
            } = ED;
            return null === aD ? DD : Math.max(DD, aD + 1)
          }), ED.nextVideoSequence);
          return {
            segments: [...DD.video].sort(((DD, ED) => DD.header.segmentId - ED.header.segmentId)).map((cD => {
              var mD, kD, TD;
              let {
                header: vD,
                sequence: nD,
                progress: sD,
                chunks: ID
              } = cD;
              const uD = QD(ED, vD.segmentId, sD),
                yD = null === (mD = DD.joined) || void 0 === mD ? void 0 : mD.get(vD.segmentId),
                SD = null !== nD && void 0 !== yD ? {
                  sequence: nD,
                  ...yD.meta
                } : null !== nD && null !== uD ? {
                  sequence: nD,
                  ...uD.meta,
                  startMs: Math.round(uD.meta.startMs),
                  endMs: Math.round(uD.meta.endMs),
                  parts: uD.partsLanded
                } : null,
                CD = null !== (kD = null !== (TD = null === yD || void 0 === yD ? void 0 : yD.completeUntilUs) && void 0 !== TD ? TD : null === uD || void 0 === uD ? void 0 : uD.completeUntilUs) && void 0 !== kD ? kD : null,
                FD = function(DD) {
                  const ED = [...DD].sort(((DD, ED) => DD.index - ED.index)),
                    aD = [];
                  for (const cD of ED) {
                    if (0 === aD.length ? !cD.key : cD.index !== aD[0].index + aD.length) break;
                    aD.push(cD)
                  }
                  return aD
                }(null === CD ? ID : ID.filter((DD => DD.timestampUs >= CD))),
                jD = 0 === FD.length ? null : {
                  sequence: aD++,
                  header: {
                    ...vD,
                    firstTimestampUs: FD[0].timestampUs
                  },
                  chunks: FD
                };
              return {
                segmentId: vD.segmentId,
                landed: SD,
                tail: jD
              }
            })),
            nextSequence: aD
          }
        }(mD, ED),
        sD = function(DD, ED) {
          var aD;
          let cD = DD.dom.reduce(((DD, ED) => {
            let {
              sequence: aD
            } = ED;
            return Math.max(DD, aD + 1)
          }), null !== (aD = ED.nextDomSequence) && void 0 !== aD ? aD : 0);
          const mD = [...DD.domTails].sort(((DD, ED) => DD.chunkIndex - ED.chunkIndex || DD.fromChar - ED.fromChar)),
            kD = [];
          for (const TD of mD) {
            const DD = kD[kD.length - 1],
              ED = (null === DD || void 0 === DD ? void 0 : DD.chunkIndex) === TD.chunkIndex;
            TD.fromChar === (ED ? DD.text.length : 0) && (ED ? (DD.text += TD.text, DD.last = TD) : kD.push({
              chunkIndex: TD.chunkIndex,
              sequence: cD++,
              text: TD.text,
              last: TD
            }))
          }
          return {
            tails: kD,
            nextSequence: cD
          }
        }(mD, ED),
        ID = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let uD = !1;
      const yD = async () => {
        if (0 !== ID.timelineUuids.length) try {
          await DD.store.forgetSent(ED, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: ID.timelineUuids
          })
        } catch (wD) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${ED.recordingId} from its journal.`, wD)
        }
      }, SD = async mD => {
        let kD = !1;
        if (vD()) {
          const vD = await VD(DD, ED, TD);
          if ("retryLater" === mD && "uploaded" === vD) {
            kD = !0;
            try {
              var uD;
              const aD = sD.tails.find((DD => {
                  let {
                    chunkIndex: ED
                  } = DD;
                  return !ID.domTailChunks.includes(ED)
                })),
                cD = null !== (uD = null === aD || void 0 === aD ? void 0 : aD.sequence) && void 0 !== uD ? uD : sD.nextSequence;
              await DD.store.forgetSent({
                ...ED,
                nextVideoSequence: nD.nextSequence,
                nextDomSequence: cD
              }, ID)
            } catch (wD) {
              console.warn(`Session replay couldn't drop what it sent of ${ED.recordingId} from its journal.`, wD)
            }
          }
          if ("refused" === vD && cD.size > 0) return {
            ...aD,
            outcome: "refused"
          }
        }
        return "retryLater" !== mD || kD || await yD(), {
          ...aD,
          outcome: mD
        }
      };
      for (const {
          segmentId: CD,
          landed: VD,
          tail: MD
        }
        of nD.segments)
        if (!cD.has(CD)) {
          if (null !== VD && TD.videoSegments.push(VD), null !== MD) {
            const cD = await jD(DD, ED, {
              kind: "video",
              sequence: MD.sequence,
              contentType: "video/mp4",
              bytes: () => DD.mux(MD.header, MD.chunks)
            });
            if ("retryLater" === cD) return await SD(cD);
            "refused" === cD ? uD = !0 : (TD.videoSegments.push({
              sequence: MD.sequence,
              ...KD(MD.header, MD.chunks)
            }), aD.videoSegments++)
          }
          ID.videoSegmentIds.push(CD)
        } const FD = [...mD.telemetry].sort(((DD, ED) => DD.sequence - ED.sequence));
      for (const CD of FD) {
        const cD = CD.landed ? "uploaded" : await jD(DD, ED, {
          kind: "telemetry",
          sequence: CD.sequence,
          contentType: "application/octet-stream",
          bytes: async () => CD.bytes
        });
        if ("retryLater" === cD) return await SD(cD);
        ID.telemetrySequences.push(CD.sequence), "refused" !== cD ? (TD.telemetrySegments.push({
          sequence: CD.sequence,
          startMs: Math.round(CD.startMs),
          endMs: Math.round(CD.endMs)
        }), aD.telemetrySegments++) : uD = !0
      }
      const eD = [...mD.dom].sort(((DD, ED) => DD.sequence - ED.sequence));
      for (const {
          sequence: CD,
          chunk: VD,
          bytes: MD
        }
        of eD) {
        const cD = null === MD ? "uploaded" : await jD(DD, ED, {
          kind: "dom",
          sequence: CD,
          contentType: "application/octet-stream",
          bytes: async () => MD
        });
        if ("retryLater" === cD) return await SD(cD);
        ID.domSequences.push(CD), kD.push({
          sequence: CD,
          ...VD
        }), "uploaded" === cD && aD.domSegments++
      }
      for (const {
          chunkIndex: CD,
          sequence: VD,
          text: MD,
          last: AD
        }
        of sD.tails) {
        let cD;
        const mD = await jD(DD, ED, {
          kind: "dom",
          sequence: VD,
          contentType: "application/octet-stream",
          bytes: async () => (cD = await DD.packDom(MD), cD.bytes.buffer)
        });
        if ("retryLater" === mD) return await SD(mD);
        if (ID.domTailChunks.push(CD), "refused" === mD) {
          uD = !0;
          continue
        }
        const {
          bytes: TD,
          inflatedBytes: vD
        } = cD, {
          startMs: nD,
          endMs: sD,
          summary: yD
        } = AD;
        kD.push({
          sequence: VD,
          startMs: nD,
          endMs: sD,
          byteLength: TD.byteLength,
          summary: {
            ...yD,
            size: vD
          }
        }), aD.domSegments++
      }
      const bD = await async function(DD, ED, aD, cD) {
        var mD;
        const kD = null === (mD = ED.endpoints) || void 0 === mD ? void 0 : mD.timeline;
        let TD = 0;
        if (void 0 === kD || 0 === aD.timeline.length) return {
          outcome: "done",
          sentEvents: TD
        };
        const vD = [...aD.timeline].sort(((DD, ED) => DD.event.timestampMs - ED.event.timestampMs)).map((DD => {
            let {
              event: ED
            } = DD;
            return ED
          })),
          nD = (0, CD.j)(ED.uploadToken, vD, kD, DD.nowMs());
        for (const [sD, ID] of nD.entries()) {
          if (!DD.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: TD
          };
          const ED = await DD.postTimeline(kD.url, {
            ...ID,
            sentAtMs: DD.nowMs()
          });
          if ("retryLater" === ED) return {
            outcome: ED,
            sentEvents: TD
          };
          if ("refused" === ED) {
            for (const {
                uuid: DD
              }
              of nD.slice(sD).flatMap((DD => DD.events))) cD.timelineUuids.push(DD);
            return {
              outcome: "done",
              sentEvents: TD
            }
          }
          for (const {
              uuid: DD
            }
            of ID.events) cD.timelineUuids.push(DD);
          "uploaded" === ED && (TD += ID.events.length)
        }
        return {
          outcome: "done",
          sentEvents: TD
        }
      }(DD, ED, mD, ID);
      if (aD.timelineEvents = bD.sentEvents, cD.size > 0 || "retryLater" === bD.outcome) return await SD("retryLater");
      if (!vD()) return uD ? {
        ...aD,
        outcome: "refused"
      } : bD.sentEvents > 0 ? {
        ...aD,
        outcome: "uploaded"
      } : aD;
      const WD = await VD(DD, ED, TD);
      return "retryLater" === WD && await yD(), {
        ...aD,
        outcome: WD
      }
    }
    var BD = aD(43577),
      JD = aD(43584);
    async function RD() {
      const DD = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!yD.c.supported || void 0 === DD) return;
      const ED = new yD.c,
        aD = new BD.e,
        nD = new kD.d,
        sD = await async function(DD) {
          const ED = [];
          for (const cD of await DD.store.listRecordings()) {
            let mD = {
              recordingId: cD.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await DD.withLock(cD.recordingId, (async () => {
                const ED = (await DD.store.listRecordings()).find((DD => {
                  let {
                    recordingId: ED
                  } = DD;
                  return ED === cD.recordingId
                }));
                if (void 0 !== ED) {
                  try {
                    mD = await qD(DD, ED)
                  } catch (aD) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${cD.recordingId}; forgetting it.`, aD), mD = {
                      ...mD,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== mD.outcome && await DD.store.deleteRecording(cD.recordingId)
                } else mD = {
                  ...mD,
                  outcome: "nothing"
                }
              }))
            } catch (aD) {
              console.warn(`Session replay couldn't forget ${cD.recordingId}'s journal.`, aD)
            }
            ED.push(mD)
          }
          return ED
        }({
          store: ED,
          transportFor: DD => {
            var ED;
            return new JD.f((null !== (ED = DD.endpoints) && void 0 !== ED ? ED : (0, vD.b)()).segmentUploadUrl, {
              relay: aD.for(DD)
            })
          },
          postManifest: (DD, ED) => {
            var aD;
            return (0, uD.e)((null !== (aD = DD.endpoints) && void 0 !== aD ? aD : (0, vD.b)()).manifestUrl, ED)
          },
          withLock: async (ED, aD) => {
            await DD.request((0, SD.s)(ED), {
              ifAvailable: !0
            }, (async DD => {
              null !== DD && await aD()
            }))
          },
          postTimeline: CD.e,
          mux: HD,
          packDom: DD => nD.pack(DD).catch((() => (0, TD.e)(DD))),
          releaseJoined: ID,
          nowMs: Date.now,
          lateUploadUntilMs: DD => {
            var ED;
            return null !== (ED = DD.lateUploadUntilMs) && void 0 !== ED ? ED : DD.expiresAtMs + cD.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          nD.close()
        }));
      for (const cD of sD) "live" !== cD.outcome && console.info(`Session replay: ${cD.outcome} what an earlier page load left of ${cD.recordingId} (${cD.videoSegments} video, ${cD.telemetrySegments} telemetry, ${cD.domSegments} page recording, ${cD.timelineEvents} timeline events).`);
      0 === (await ED.listRecordings()).length && mD.h.removeItem(SD.n)
    }
  },
  43646: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      h: () => vD,
      j: () => TD
    });
    var cD = aD(43553),
      mD = aD(1546);
    const kD = 3e4;

    function TD(DD, ED, aD, mD) {
      const kD = (0, cD.g)(JSON.stringify({
          uploadToken: DD,
          sentAtMs: mD,
          events: []
        })),
        TD = [];
      let vD = [],
        nD = kD;
      for (const sD of ED) {
        const ED = (0, cD.g)(JSON.stringify(sD)) + 1;
        vD.length > 0 && (vD.length >= aD.maxEvents || nD + ED > aD.maxBodyBytes) && (TD.push({
          uploadToken: DD,
          sentAtMs: mD,
          events: vD
        }), vD = [], nD = kD), vD.push(sD), nD += ED
      }
      return vD.length > 0 && TD.push({
        uploadToken: DD,
        sentAtMs: mD,
        events: vD
      }), TD
    }
    async function vD(DD) {
      if (!DD.ok) return {
        outcome: 408 === DD.status || 429 === DD.status || DD.status >= 500 ? "retryLater" : "dropped"
      };
      const ED = await DD.json();
      return "rejected" in ED ? {
        outcome: ED.retryable ? "retryLater" : "refused",
        reason: ED.reason
      } : {
        outcome: "sent"
      }
    }
    async function nD(DD, ED, aD) {
      const cD = (0, mD.F)(kD);
      try {
        const kD = await fetch(DD, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ED),
            signal: void 0 === aD ? cD : (0, mD.r)([cD, aD])
          }),
          {
            outcome: TD,
            reason: nD
          } = await vD(kD);
        return "refused" === TD || "dropped" === TD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==nD&&void 0!==nD?nD:kD.status}`), TD) : "sent" === TD ? "uploaded" : "retryLater"
      } catch (TD) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", TD), "retryLater"
      }
    }
  },
  43716: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);