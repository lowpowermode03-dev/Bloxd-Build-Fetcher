export const id = 75;
export const ids = [75];
export const modules = {
  43661: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      recoverReplayTails: () => um
    });
    var dm = Um(43566),
      xm = Um(25),
      Am = Um(43550),
      Dm = Um(43523),
      Bm = Um(43560),
      Pm = Um(1493);
    const Lm = 35e3;
    async function Fm(mm, Hm, Um) {
      const dm = {
          token: mm.token,
          sequence: Hm
        },
        xm = (0, Pm.D)(Lm),
        Am = void 0 === Um ? xm : (0, Pm.p)([Um, xm]);
      let Dm = !1;
      try {
        const Hm = await fetch(mm.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(dm),
          signal: Am
        });
        if (503 === Hm.status) {
          const {
            reason: mm
          } = await Hm.json();
          Dm = "release_retrying" === mm || "shutting_down" === mm
        }
        if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
        const Um = await Hm.json();
        return "stored" === Um.outcome ? Um.stored : null
      } catch (Bm) {
        if (Am.aborted || Dm) throw Bm;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Hm}; uploading it from the journal.`, Bm), null
      }
    }
    var hm = Um(43587),
      bm = Um(43636),
      am = Um(7933),
      km = Um(43655);
    var Rm = Um(43594);
    async function lm(mm, Hm, Um) {
      if (!mm.mayStartUpload()) return "retryLater";
      const {
        kind: dm,
        sequence: xm,
        contentType: Am
      } = Um;
      let Dm;
      try {
        Dm = await Um.bytes()
      } catch (Bm) {
        return console.warn(`Session replay couldn't mux late ${dm} segment ${xm}; skipping it.`, Bm), "refused"
      }
      try {
        const Um = mm.transportFor(Hm),
          Bm = await Um.requestPutUrl({
            uploadToken: Hm.uploadToken,
            kind: dm,
            sequence: xm,
            contentType: Am,
            byteLength: Dm.byteLength,
            late: !0
          });
        return "rejected" in Bm ? (console.warn(`Session replay late ${dm} segment ${xm} refused: ${Bm.reason}`), Bm.retryable ? "retryLater" : "refused") : (await Um.put(Bm.uploadUrl, Dm, Am, Bm.ifNoneMatch), "uploaded")
      } catch (Bm) {
        return console.warn(`Session replay late ${dm} segment ${xm} upload failed; trying again later.`, Bm), "retryLater"
      }
    }
    async function Im(mm, Hm, Um) {
      var dm;
      const xm = mm.nowMs(),
        Am = (null !== (dm = Um.domSegments) && void 0 !== dm ? dm : []).filter((mm => mm.endMs <= xm));
      for (const Dm of [...Um.videoSegments, ...Um.telemetrySegments, ...Am]) Um.endedAtMs = Math.max(Um.endedAtMs, Dm.endMs);
      for (const Dm of (0, Rm.f)({
          uploadToken: Hm.uploadToken,
          manifest: Um,
          creatorGrants: [],
          late: !0
        })) {
        const Um = await mm.postManifest(Hm, Dm);
        if ("uploaded" !== Um) return Um
      }
      return "uploaded"
    }
    var Nm = Um(43665),
      sm = Um(43683),
      pm = Um(43725),
      Mm = Um(43752),
      Km = Um(43734);
    class Qm {
      constructor(mm, Hm, Um, dm, xm) {
        this.frameDurationS = Um, this.onFragment = xm, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Hm, this.lastTimestampUs = Hm;
        const Am = mm => {
          this.boxes.push(mm)
        };
        this.output = new Nm.c({
          format: new sm.g({
            fastStart: "fragmented",
            minimumFragmentDuration: dm,
            onFtyp: Am,
            onMoov: Am,
            onMoof: Am,
            onMdat: mm => {
              Am(mm), this.fragmentDone()
            }
          }),
          target: new pm.d
        }), this.source = new Mm.j(mm), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(mm, Hm) {
        const Um = new Uint8Array(mm.byteLength);
        mm.copyTo(Um), this.addData(Um, mm.type, mm.timestamp, Hm)
      }
      addData(mm, Hm, Um, dm) {
        const xm = new Km.b(mm, Hm, (Um - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Am = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Um), this.pending = this.pending.then((() => (this.addingTimestampUs = Um, this.source.add(xm, Am ? {
          decoderConfig: dm
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var mm;
        const Hm = qm(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Hm,
          endUs: null !== (mm = this.addingTimestampUs) && void 0 !== mm ? mm : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function qm(mm) {
      const Hm = new Uint8Array(mm.reduce(((mm, Hm) => mm + Hm.byteLength), 0));
      let Um = 0;
      for (const dm of mm) Hm.set(dm, Um), Um += dm.byteLength;
      return Hm
    }
    Um(43554);

    function cm(mm, Hm, Um, dm) {
      const xm = mm / 1e3 + Um;
      return {
        startMs: xm,
        endMs: xm + Hm / 1e3 + 1e3 / dm
      }
    }
    const Xm = 2,
      tm = 18e5;

    function jm(mm, Hm) {
      const Um = Hm[Hm.length - 1].timestampUs - mm.firstTimestampUs,
        {
          startMs: dm,
          endMs: xm
        } = cm(mm.firstTimestampUs, Um, mm.epochOffsetMs, mm.fps);
      return {
        startMs: Math.round(dm),
        endMs: Math.round(xm),
        width: mm.width,
        height: mm.height,
        codec: mm.codec
      }
    }
    async function Zm(mm, Hm) {
      const Um = [],
        dm = new Qm(mm.containerCodec, mm.firstTimestampUs, 1 / mm.fps, Xm, (mm => {
          let {
            bytes: Hm
          } = mm;
          Um.push(Hm)
        }));
      for (const xm of Hm) dm.addData(xm.data, xm.key ? "key" : "delta", xm.timestampUs, mm.decoderConfig);
      return await dm.finish(), qm(Um).buffer
    }

    function Cm(mm, Hm, Um) {
      var dm;
      const xm = null === (dm = mm.videoProgress) || void 0 === dm ? void 0 : dm.find((mm => mm.segmentId === Hm));
      return void 0 !== xm && (null === Um || xm.partsLanded > Um.partsLanded) ? xm : Um
    }
    const nm = 6e5;
    async function om(mm, Hm) {
      const Um = {
        recordingId: Hm.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (mm.nowMs() > mm.lateUploadUntilMs(Hm) - nm) return {
        ...Um,
        outcome: "expired"
      };
      const dm = new Set;
      let xm;
      try {
        xm = await async function(mm, Hm, Um, dm) {
          const {
            partJoiner: xm
          } = Hm;
          if (void 0 === xm) return Um;
          const Am = mm.nowMs() > Hm.manifest.endedAtMs + tm,
            Dm = new Map;
          for (const {
              header: Pm,
              sequence: Lm,
              progress: Fm
            }
            of Um.video)
            if (null !== Lm && null === Cm(Hm, Pm.segmentId, Fm)) {
              let Hm;
              try {
                Hm = await mm.releaseJoined(xm, Lm)
              } catch (Bm) {
                if (!Am) {
                  dm.add(Pm.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Lm} in time; uploading it from the journal.`, Bm), Hm = null
              }
              null !== Hm && Dm.set(Pm.segmentId, Hm)
            } return {
            ...Um,
            joined: Dm
          }
        }(mm, Hm, await mm.store.read(Hm), dm)
      } catch (Mm) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Hm.recordingId}; trying again later.`, Mm), {
          ...Um,
          outcome: "retryLater"
        }
      }
      const Am = [],
        Dm = {
          ...Hm.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...xm.dom.length + xm.domTails.length > 0 ? {
            domSegments: Am
          } : {}
        },
        Bm = () => Dm.videoSegments.length + Dm.telemetrySegments.length + Am.length > 0,
        Pm = function(mm, Hm) {
          let Um = mm.video.reduce(((mm, Hm) => {
            let {
              sequence: Um
            } = Hm;
            return null === Um ? mm : Math.max(mm, Um + 1)
          }), Hm.nextVideoSequence);
          return {
            segments: [...mm.video].sort(((mm, Hm) => mm.header.segmentId - Hm.header.segmentId)).map((dm => {
              var xm, Am, Dm;
              let {
                header: Bm,
                sequence: Pm,
                progress: Lm,
                chunks: Fm
              } = dm;
              const hm = Cm(Hm, Bm.segmentId, Lm),
                bm = null === (xm = mm.joined) || void 0 === xm ? void 0 : xm.get(Bm.segmentId),
                am = null !== Pm && void 0 !== bm ? {
                  sequence: Pm,
                  ...bm.meta
                } : null !== Pm && null !== hm ? {
                  sequence: Pm,
                  ...hm.meta,
                  startMs: Math.round(hm.meta.startMs),
                  endMs: Math.round(hm.meta.endMs),
                  parts: hm.partsLanded
                } : null,
                km = null !== (Am = null !== (Dm = null === bm || void 0 === bm ? void 0 : bm.completeUntilUs) && void 0 !== Dm ? Dm : null === hm || void 0 === hm ? void 0 : hm.completeUntilUs) && void 0 !== Am ? Am : null,
                Rm = function(mm) {
                  const Hm = [...mm].sort(((mm, Hm) => mm.index - Hm.index)),
                    Um = [];
                  for (const dm of Hm) {
                    if (0 === Um.length ? !dm.key : dm.index !== Um[0].index + Um.length) break;
                    Um.push(dm)
                  }
                  return Um
                }(null === km ? Fm : Fm.filter((mm => mm.timestampUs >= km))),
                lm = 0 === Rm.length ? null : {
                  sequence: Um++,
                  header: {
                    ...Bm,
                    firstTimestampUs: Rm[0].timestampUs
                  },
                  chunks: Rm
                };
              return {
                segmentId: Bm.segmentId,
                landed: am,
                tail: lm
              }
            })),
            nextSequence: Um
          }
        }(xm, Hm),
        Lm = function(mm, Hm) {
          var Um;
          let dm = mm.dom.reduce(((mm, Hm) => {
            let {
              sequence: Um
            } = Hm;
            return Math.max(mm, Um + 1)
          }), null !== (Um = Hm.nextDomSequence) && void 0 !== Um ? Um : 0);
          const xm = [...mm.domTails].sort(((mm, Hm) => mm.chunkIndex - Hm.chunkIndex || mm.fromChar - Hm.fromChar)),
            Am = [];
          for (const Dm of xm) {
            const mm = Am[Am.length - 1],
              Hm = (null === mm || void 0 === mm ? void 0 : mm.chunkIndex) === Dm.chunkIndex;
            Dm.fromChar === (Hm ? mm.text.length : 0) && (Hm ? (mm.text += Dm.text, mm.last = Dm) : Am.push({
              chunkIndex: Dm.chunkIndex,
              sequence: dm++,
              text: Dm.text,
              last: Dm
            }))
          }
          return {
            tails: Am,
            nextSequence: dm
          }
        }(xm, Hm),
        Fm = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let hm = !1;
      const bm = async () => {
        if (0 !== Fm.timelineUuids.length) try {
          await mm.store.forgetSent(Hm, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Fm.timelineUuids
          })
        } catch (Mm) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Hm.recordingId} from its journal.`, Mm)
        }
      }, am = async xm => {
        let Am = !1;
        if (Bm()) {
          const Bm = await Im(mm, Hm, Dm);
          if ("retryLater" === xm && "uploaded" === Bm) {
            Am = !0;
            try {
              var hm;
              const Um = Lm.tails.find((mm => {
                  let {
                    chunkIndex: Hm
                  } = mm;
                  return !Fm.domTailChunks.includes(Hm)
                })),
                dm = null !== (hm = null === Um || void 0 === Um ? void 0 : Um.sequence) && void 0 !== hm ? hm : Lm.nextSequence;
              await mm.store.forgetSent({
                ...Hm,
                nextVideoSequence: Pm.nextSequence,
                nextDomSequence: dm
              }, Fm)
            } catch (Mm) {
              console.warn(`Session replay couldn't drop what it sent of ${Hm.recordingId} from its journal.`, Mm)
            }
          }
          if ("refused" === Bm && dm.size > 0) return {
            ...Um,
            outcome: "refused"
          }
        }
        return "retryLater" !== xm || Am || await bm(), {
          ...Um,
          outcome: xm
        }
      };
      for (const {
          segmentId: km,
          landed: Im,
          tail: Km
        }
        of Pm.segments)
        if (!dm.has(km)) {
          if (null !== Im && Dm.videoSegments.push(Im), null !== Km) {
            const dm = await lm(mm, Hm, {
              kind: "video",
              sequence: Km.sequence,
              contentType: "video/mp4",
              bytes: () => mm.mux(Km.header, Km.chunks)
            });
            if ("retryLater" === dm) return await am(dm);
            "refused" === dm ? hm = !0 : (Dm.videoSegments.push({
              sequence: Km.sequence,
              ...jm(Km.header, Km.chunks)
            }), Um.videoSegments++)
          }
          Fm.videoSegmentIds.push(km)
        } const Rm = [...xm.telemetry].sort(((mm, Hm) => mm.sequence - Hm.sequence));
      for (const km of Rm) {
        const dm = km.landed ? "uploaded" : await lm(mm, Hm, {
          kind: "telemetry",
          sequence: km.sequence,
          contentType: "application/octet-stream",
          bytes: async () => km.bytes
        });
        if ("retryLater" === dm) return await am(dm);
        Fm.telemetrySequences.push(km.sequence), "refused" !== dm ? (Dm.telemetrySegments.push({
          sequence: km.sequence,
          startMs: Math.round(km.startMs),
          endMs: Math.round(km.endMs)
        }), Um.telemetrySegments++) : hm = !0
      }
      const Nm = [...xm.dom].sort(((mm, Hm) => mm.sequence - Hm.sequence));
      for (const {
          sequence: km,
          chunk: Im,
          bytes: Km
        }
        of Nm) {
        const dm = null === Km ? "uploaded" : await lm(mm, Hm, {
          kind: "dom",
          sequence: km,
          contentType: "application/octet-stream",
          bytes: async () => Km
        });
        if ("retryLater" === dm) return await am(dm);
        Fm.domSequences.push(km), Am.push({
          sequence: km,
          ...Im
        }), "uploaded" === dm && Um.domSegments++
      }
      for (const {
          chunkIndex: km,
          sequence: Im,
          text: Km,
          last: Qm
        }
        of Lm.tails) {
        let dm;
        const xm = await lm(mm, Hm, {
          kind: "dom",
          sequence: Im,
          contentType: "application/octet-stream",
          bytes: async () => (dm = await mm.packDom(Km), dm.bytes.buffer)
        });
        if ("retryLater" === xm) return await am(xm);
        if (Fm.domTailChunks.push(km), "refused" === xm) {
          hm = !0;
          continue
        }
        const {
          bytes: Dm,
          inflatedBytes: Bm
        } = dm, {
          startMs: Pm,
          endMs: Lm,
          summary: bm
        } = Qm;
        Am.push({
          sequence: Im,
          startMs: Pm,
          endMs: Lm,
          byteLength: Dm.byteLength,
          summary: {
            ...bm,
            size: Bm
          }
        }), Um.domSegments++
      }
      const sm = await async function(mm, Hm, Um, dm) {
        var xm;
        const Am = null === (xm = Hm.endpoints) || void 0 === xm ? void 0 : xm.timeline;
        let Dm = 0;
        if (void 0 === Am || 0 === Um.timeline.length) return {
          outcome: "done",
          sentEvents: Dm
        };
        const Bm = [...Um.timeline].sort(((mm, Hm) => mm.event.timestampMs - Hm.event.timestampMs)).map((mm => {
            let {
              event: Hm
            } = mm;
            return Hm
          })),
          Pm = (0, km.g)(Hm.uploadToken, Bm, Am, mm.nowMs());
        for (const [Lm, Fm] of Pm.entries()) {
          if (!mm.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Dm
          };
          const Hm = await mm.postTimeline(Am.url, {
            ...Fm,
            sentAtMs: mm.nowMs()
          });
          if ("retryLater" === Hm) return {
            outcome: Hm,
            sentEvents: Dm
          };
          if ("refused" === Hm) {
            for (const {
                uuid: mm
              }
              of Pm.slice(Lm).flatMap((mm => mm.events))) dm.timelineUuids.push(mm);
            return {
              outcome: "done",
              sentEvents: Dm
            }
          }
          for (const {
              uuid: mm
            }
            of Fm.events) dm.timelineUuids.push(mm);
          "uploaded" === Hm && (Dm += Fm.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Dm
        }
      }(mm, Hm, xm, Fm);
      if (Um.timelineEvents = sm.sentEvents, dm.size > 0 || "retryLater" === sm.outcome) return await am("retryLater");
      if (!Bm()) return hm ? {
        ...Um,
        outcome: "refused"
      } : sm.sentEvents > 0 ? {
        ...Um,
        outcome: "uploaded"
      } : Um;
      const pm = await Im(mm, Hm, Dm);
      return "retryLater" === pm && await bm(), {
        ...Um,
        outcome: pm
      }
    }
    var zm = Um(43601),
      Jm = Um(43614);
    async function um() {
      const mm = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!bm.b.supported || void 0 === mm) return;
      const Hm = new bm.b,
        Um = new zm.c,
        Pm = new Am.e,
        Lm = await async function(mm) {
          const Hm = [];
          for (const dm of await mm.store.listRecordings()) {
            let xm = {
              recordingId: dm.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await mm.withLock(dm.recordingId, (async () => {
                const Hm = (await mm.store.listRecordings()).find((mm => {
                  let {
                    recordingId: Hm
                  } = mm;
                  return Hm === dm.recordingId
                }));
                if (void 0 !== Hm) {
                  try {
                    xm = await om(mm, Hm)
                  } catch (Um) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${dm.recordingId}; forgetting it.`, Um), xm = {
                      ...xm,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== xm.outcome && await mm.store.deleteRecording(dm.recordingId)
                } else xm = {
                  ...xm,
                  outcome: "nothing"
                }
              }))
            } catch (Um) {
              console.warn(`Session replay couldn't forget ${dm.recordingId}'s journal.`, Um)
            }
            Hm.push(xm)
          }
          return Hm
        }({
          store: Hm,
          transportFor: mm => {
            var Hm;
            return new Jm.g((null !== (Hm = mm.endpoints) && void 0 !== Hm ? Hm : (0, Bm.e)()).segmentUploadUrl, {
              relay: Um.for(mm)
            })
          },
          postManifest: (mm, Hm) => {
            var Um;
            return (0, hm.e)((null !== (Um = mm.endpoints) && void 0 !== Um ? Um : (0, Bm.e)()).manifestUrl, Hm)
          },
          withLock: async (Hm, Um) => {
            await mm.request((0, am.t)(Hm), {
              ifAvailable: !0
            }, (async mm => {
              null !== mm && await Um()
            }))
          },
          postTimeline: km.c,
          mux: Zm,
          packDom: mm => Pm.pack(mm).catch((() => (0, Dm.d)(mm))),
          releaseJoined: Fm,
          nowMs: Date.now,
          lateUploadUntilMs: mm => {
            var Hm;
            return null !== (Hm = mm.lateUploadUntilMs) && void 0 !== Hm ? Hm : mm.expiresAtMs + dm.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Pm.close()
        }));
      for (const dm of Lm) "live" !== dm.outcome && console.info(`Session replay: ${dm.outcome} what an earlier page load left of ${dm.recordingId} (${dm.videoSegments} video, ${dm.telemetrySegments} telemetry, ${dm.domSegments} page recording, ${dm.timelineEvents} timeline events).`);
      0 === (await Hm.listRecordings()).length && xm.f.removeItem(am.n)
    }
  },
  43655: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      e: () => Bm,
      g: () => Dm
    });
    var dm = Um(43579),
      xm = Um(1493);
    const Am = 3e4;

    function Dm(mm, Hm, Um, xm) {
      const Am = (0, dm.j)(JSON.stringify({
          uploadToken: mm,
          sentAtMs: xm,
          events: []
        })),
        Dm = [];
      let Bm = [],
        Pm = Am;
      for (const Lm of Hm) {
        const Hm = (0, dm.j)(JSON.stringify(Lm)) + 1;
        Bm.length > 0 && (Bm.length >= Um.maxEvents || Pm + Hm > Um.maxBodyBytes) && (Dm.push({
          uploadToken: mm,
          sentAtMs: xm,
          events: Bm
        }), Bm = [], Pm = Am), Bm.push(Lm), Pm += Hm
      }
      return Bm.length > 0 && Dm.push({
        uploadToken: mm,
        sentAtMs: xm,
        events: Bm
      }), Dm
    }
    async function Bm(mm) {
      if (!mm.ok) return {
        outcome: 408 === mm.status || 429 === mm.status || mm.status >= 500 ? "retryLater" : "dropped"
      };
      const Hm = await mm.json();
      return "rejected" in Hm ? {
        outcome: Hm.retryable ? "retryLater" : "refused",
        reason: Hm.reason
      } : {
        outcome: "sent"
      }
    }
    async function Pm(mm, Hm, Um) {
      const dm = (0, xm.D)(Am);
      try {
        const Am = await fetch(mm, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Hm),
            signal: void 0 === Um ? dm : (0, xm.p)([dm, Um])
          }),
          {
            outcome: Dm,
            reason: Pm
          } = await Bm(Am);
        return "refused" === Dm || "dropped" === Dm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Pm&&void 0!==Pm?Pm:Am.status}`), Dm) : "sent" === Dm ? "uploaded" : "retryLater"
      } catch (Dm) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Dm), "retryLater"
      }
    }
  },
  43729: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);