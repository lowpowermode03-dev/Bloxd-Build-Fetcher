export const id = 74;
export const ids = [74];
export const modules = {
  42844: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      recoverReplayTails: () => yi
    });
    var ei = Ui(42767),
      Ri = Ui(45),
      Wi = Ui(42753),
      mi = Ui(42730),
      li = Ui(42762),
      Gi = Ui(1495);
    const Ii = 35e3;
    async function vi(ii, ui, Ui) {
      const ei = {
          token: ii.token,
          sequence: ui
        },
        Ri = (0, Gi.o)(Ii),
        Wi = void 0 === Ui ? Ri : (0, Gi.k)([Ui, Ri]);
      let mi = !1;
      try {
        const ui = await fetch(ii.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(ei),
          signal: Wi
        });
        if (503 === ui.status) {
          const {
            reason: ii
          } = await ui.json();
          mi = "release_retrying" === ii || "shutting_down" === ii
        }
        if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
        const Ui = await ui.json();
        return "stored" === Ui.outcome ? Ui.stored : null
      } catch (li) {
        if (Wi.aborted || mi) throw li;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${ui}; uploading it from the journal.`, li), null
      }
    }
    var Si = Ui(42775),
      Pi = Ui(42817),
      Di = Ui(7554),
      Zi = Ui(42841);
    var Xi = Ui(42781);
    async function Qi(ii, ui, Ui) {
      if (!ii.mayStartUpload()) return "retryLater";
      const {
        kind: ei,
        sequence: Ri,
        contentType: Wi
      } = Ui;
      let mi;
      try {
        mi = await Ui.bytes()
      } catch (li) {
        return console.warn(`Session replay couldn't mux late ${ei} segment ${Ri}; skipping it.`, li), "refused"
      }
      try {
        const Ui = ii.transportFor(ui),
          li = await Ui.requestPutUrl({
            uploadToken: ui.uploadToken,
            kind: ei,
            sequence: Ri,
            contentType: Wi,
            byteLength: mi.byteLength,
            late: !0
          });
        return "rejected" in li ? (console.warn(`Session replay late ${ei} segment ${Ri} refused: ${li.reason}`), li.retryable ? "retryLater" : "refused") : (await Ui.put(li.uploadUrl, mi, Wi, li.ifNoneMatch), "uploaded")
      } catch (li) {
        return console.warn(`Session replay late ${ei} segment ${Ri} upload failed; trying again later.`, li), "retryLater"
      }
    }
    async function zi(ii, ui, Ui) {
      var ei;
      const Ri = ii.nowMs(),
        Wi = (null !== (ei = Ui.domSegments) && void 0 !== ei ? ei : []).filter((ii => ii.endMs <= Ri));
      for (const mi of [...Ui.videoSegments, ...Ui.telemetrySegments, ...Wi]) Ui.endedAtMs = Math.max(Ui.endedAtMs, mi.endMs);
      for (const mi of (0, Xi.f)({
          uploadToken: ui.uploadToken,
          manifest: Ui,
          creatorGrants: [],
          late: !0
        })) {
        const Ui = await ii.postManifest(ui, mi);
        if ("uploaded" !== Ui) return Ui
      }
      return "uploaded"
    }
    var Yi = Ui(42851),
      di = Ui(42863),
      si = Ui(42918),
      Oi = Ui(42948),
      ti = Ui(42925);
    class Ti {
      constructor(ii, ui, Ui, ei, Ri) {
        this.frameDurationS = Ui, this.onFragment = Ri, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = ui, this.lastTimestampUs = ui;
        const Wi = ii => {
          this.boxes.push(ii)
        };
        this.output = new Yi.c({
          format: new di.i({
            fastStart: "fragmented",
            minimumFragmentDuration: ei,
            onFtyp: Wi,
            onMoov: Wi,
            onMoof: Wi,
            onMdat: ii => {
              Wi(ii), this.fragmentDone()
            }
          }),
          target: new si.f
        }), this.source = new Oi.g(ii), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ii, ui) {
        const Ui = new Uint8Array(ii.byteLength);
        ii.copyTo(Ui), this.addData(Ui, ii.type, ii.timestamp, ui)
      }
      addData(ii, ui, Ui, ei) {
        const Ri = new ti.b(ii, ui, (Ui - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Wi = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Ui), this.pending = this.pending.then((() => (this.addingTimestampUs = Ui, this.source.add(Ri, Wi ? {
          decoderConfig: ei
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ii;
        const ui = qi(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: ui,
          endUs: null !== (ii = this.addingTimestampUs) && void 0 !== ii ? ii : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function qi(ii) {
      const ui = new Uint8Array(ii.reduce(((ii, ui) => ii + ui.byteLength), 0));
      let Ui = 0;
      for (const ei of ii) ui.set(ei, Ui), Ui += ei.byteLength;
      return ui
    }
    Ui(42757);

    function gi(ii, ui, Ui, ei) {
      const Ri = ii / 1e3 + Ui;
      return {
        startMs: Ri,
        endMs: Ri + ui / 1e3 + 1e3 / ei
      }
    }
    const ri = 2,
      ki = 18e5;

    function ji(ii, ui) {
      const Ui = ui[ui.length - 1].timestampUs - ii.firstTimestampUs,
        {
          startMs: ei,
          endMs: Ri
        } = gi(ii.firstTimestampUs, Ui, ii.epochOffsetMs, ii.fps);
      return {
        startMs: Math.round(ei),
        endMs: Math.round(Ri),
        width: ii.width,
        height: ii.height,
        codec: ii.codec
      }
    }
    async function ni(ii, ui) {
      const Ui = [],
        ei = new Ti(ii.containerCodec, ii.firstTimestampUs, 1 / ii.fps, ri, (ii => {
          let {
            bytes: ui
          } = ii;
          Ui.push(ui)
        }));
      for (const Ri of ui) ei.addData(Ri.data, Ri.key ? "key" : "delta", Ri.timestampUs, ii.decoderConfig);
      return await ei.finish(), qi(Ui).buffer
    }

    function Vi(ii, ui, Ui) {
      var ei;
      const Ri = null === (ei = ii.videoProgress) || void 0 === ei ? void 0 : ei.find((ii => ii.segmentId === ui));
      return void 0 !== Ri && (null === Ui || Ri.partsLanded > Ui.partsLanded) ? Ri : Ui
    }
    const Hi = 6e5;
    async function Ei(ii, ui) {
      const Ui = {
        recordingId: ui.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ii.nowMs() > ii.lateUploadUntilMs(ui) - Hi) return {
        ...Ui,
        outcome: "expired"
      };
      const ei = new Set;
      let Ri;
      try {
        Ri = await async function(ii, ui, Ui, ei) {
          const {
            partJoiner: Ri
          } = ui;
          if (void 0 === Ri) return Ui;
          const Wi = ii.nowMs() > ui.manifest.endedAtMs + ki,
            mi = new Map;
          for (const {
              header: Gi,
              sequence: Ii,
              progress: vi
            }
            of Ui.video)
            if (null !== Ii && null === Vi(ui, Gi.segmentId, vi)) {
              let ui;
              try {
                ui = await ii.releaseJoined(Ri, Ii)
              } catch (li) {
                if (!Wi) {
                  ei.add(Gi.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Ii} in time; uploading it from the journal.`, li), ui = null
              }
              null !== ui && mi.set(Gi.segmentId, ui)
            } return {
            ...Ui,
            joined: mi
          }
        }(ii, ui, await ii.store.read(ui), ei)
      } catch (Oi) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${ui.recordingId}; trying again later.`, Oi), {
          ...Ui,
          outcome: "retryLater"
        }
      }
      const Wi = [],
        mi = {
          ...ui.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Ri.dom.length + Ri.domTails.length > 0 ? {
            domSegments: Wi
          } : {}
        },
        li = () => mi.videoSegments.length + mi.telemetrySegments.length + Wi.length > 0,
        Gi = function(ii, ui) {
          let Ui = ii.video.reduce(((ii, ui) => {
            let {
              sequence: Ui
            } = ui;
            return null === Ui ? ii : Math.max(ii, Ui + 1)
          }), ui.nextVideoSequence);
          return {
            segments: [...ii.video].sort(((ii, ui) => ii.header.segmentId - ui.header.segmentId)).map((ei => {
              var Ri, Wi, mi;
              let {
                header: li,
                sequence: Gi,
                progress: Ii,
                chunks: vi
              } = ei;
              const Si = Vi(ui, li.segmentId, Ii),
                Pi = null === (Ri = ii.joined) || void 0 === Ri ? void 0 : Ri.get(li.segmentId),
                Di = null !== Gi && void 0 !== Pi ? {
                  sequence: Gi,
                  ...Pi.meta
                } : null !== Gi && null !== Si ? {
                  sequence: Gi,
                  ...Si.meta,
                  startMs: Math.round(Si.meta.startMs),
                  endMs: Math.round(Si.meta.endMs),
                  parts: Si.partsLanded
                } : null,
                Zi = null !== (Wi = null !== (mi = null === Pi || void 0 === Pi ? void 0 : Pi.completeUntilUs) && void 0 !== mi ? mi : null === Si || void 0 === Si ? void 0 : Si.completeUntilUs) && void 0 !== Wi ? Wi : null,
                Xi = function(ii) {
                  const ui = [...ii].sort(((ii, ui) => ii.index - ui.index)),
                    Ui = [];
                  for (const ei of ui) {
                    if (0 === Ui.length ? !ei.key : ei.index !== Ui[0].index + Ui.length) break;
                    Ui.push(ei)
                  }
                  return Ui
                }(null === Zi ? vi : vi.filter((ii => ii.timestampUs >= Zi))),
                Qi = 0 === Xi.length ? null : {
                  sequence: Ui++,
                  header: {
                    ...li,
                    firstTimestampUs: Xi[0].timestampUs
                  },
                  chunks: Xi
                };
              return {
                segmentId: li.segmentId,
                landed: Di,
                tail: Qi
              }
            })),
            nextSequence: Ui
          }
        }(Ri, ui),
        Ii = function(ii, ui) {
          var Ui;
          let ei = ii.dom.reduce(((ii, ui) => {
            let {
              sequence: Ui
            } = ui;
            return Math.max(ii, Ui + 1)
          }), null !== (Ui = ui.nextDomSequence) && void 0 !== Ui ? Ui : 0);
          const Ri = [...ii.domTails].sort(((ii, ui) => ii.chunkIndex - ui.chunkIndex || ii.fromChar - ui.fromChar)),
            Wi = [];
          for (const mi of Ri) {
            const ii = Wi[Wi.length - 1],
              ui = (null === ii || void 0 === ii ? void 0 : ii.chunkIndex) === mi.chunkIndex;
            mi.fromChar === (ui ? ii.text.length : 0) && (ui ? (ii.text += mi.text, ii.last = mi) : Wi.push({
              chunkIndex: mi.chunkIndex,
              sequence: ei++,
              text: mi.text,
              last: mi
            }))
          }
          return {
            tails: Wi,
            nextSequence: ei
          }
        }(Ri, ui),
        vi = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Si = !1;
      const Pi = async () => {
        if (0 !== vi.timelineUuids.length) try {
          await ii.store.forgetSent(ui, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: vi.timelineUuids
          })
        } catch (Oi) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${ui.recordingId} from its journal.`, Oi)
        }
      }, Di = async Ri => {
        let Wi = !1;
        if (li()) {
          const li = await zi(ii, ui, mi);
          if ("retryLater" === Ri && "uploaded" === li) {
            Wi = !0;
            try {
              var Si;
              const Ui = Ii.tails.find((ii => {
                  let {
                    chunkIndex: ui
                  } = ii;
                  return !vi.domTailChunks.includes(ui)
                })),
                ei = null !== (Si = null === Ui || void 0 === Ui ? void 0 : Ui.sequence) && void 0 !== Si ? Si : Ii.nextSequence;
              await ii.store.forgetSent({
                ...ui,
                nextVideoSequence: Gi.nextSequence,
                nextDomSequence: ei
              }, vi)
            } catch (Oi) {
              console.warn(`Session replay couldn't drop what it sent of ${ui.recordingId} from its journal.`, Oi)
            }
          }
          if ("refused" === li && ei.size > 0) return {
            ...Ui,
            outcome: "refused"
          }
        }
        return "retryLater" !== Ri || Wi || await Pi(), {
          ...Ui,
          outcome: Ri
        }
      };
      for (const {
          segmentId: Zi,
          landed: zi,
          tail: ti
        }
        of Gi.segments)
        if (!ei.has(Zi)) {
          if (null !== zi && mi.videoSegments.push(zi), null !== ti) {
            const ei = await Qi(ii, ui, {
              kind: "video",
              sequence: ti.sequence,
              contentType: "video/mp4",
              bytes: () => ii.mux(ti.header, ti.chunks)
            });
            if ("retryLater" === ei) return await Di(ei);
            "refused" === ei ? Si = !0 : (mi.videoSegments.push({
              sequence: ti.sequence,
              ...ji(ti.header, ti.chunks)
            }), Ui.videoSegments++)
          }
          vi.videoSegmentIds.push(Zi)
        } const Xi = [...Ri.telemetry].sort(((ii, ui) => ii.sequence - ui.sequence));
      for (const Zi of Xi) {
        const ei = Zi.landed ? "uploaded" : await Qi(ii, ui, {
          kind: "telemetry",
          sequence: Zi.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Zi.bytes
        });
        if ("retryLater" === ei) return await Di(ei);
        vi.telemetrySequences.push(Zi.sequence), "refused" !== ei ? (mi.telemetrySegments.push({
          sequence: Zi.sequence,
          startMs: Math.round(Zi.startMs),
          endMs: Math.round(Zi.endMs)
        }), Ui.telemetrySegments++) : Si = !0
      }
      const Yi = [...Ri.dom].sort(((ii, ui) => ii.sequence - ui.sequence));
      for (const {
          sequence: Zi,
          chunk: zi,
          bytes: ti
        }
        of Yi) {
        const ei = null === ti ? "uploaded" : await Qi(ii, ui, {
          kind: "dom",
          sequence: Zi,
          contentType: "application/octet-stream",
          bytes: async () => ti
        });
        if ("retryLater" === ei) return await Di(ei);
        vi.domSequences.push(Zi), Wi.push({
          sequence: Zi,
          ...zi
        }), "uploaded" === ei && Ui.domSegments++
      }
      for (const {
          chunkIndex: Zi,
          sequence: zi,
          text: ti,
          last: Ti
        }
        of Ii.tails) {
        let ei;
        const Ri = await Qi(ii, ui, {
          kind: "dom",
          sequence: zi,
          contentType: "application/octet-stream",
          bytes: async () => (ei = await ii.packDom(ti), ei.bytes.buffer)
        });
        if ("retryLater" === Ri) return await Di(Ri);
        if (vi.domTailChunks.push(Zi), "refused" === Ri) {
          Si = !0;
          continue
        }
        const {
          bytes: mi,
          inflatedBytes: li
        } = ei, {
          startMs: Gi,
          endMs: Ii,
          summary: Pi
        } = Ti;
        Wi.push({
          sequence: zi,
          startMs: Gi,
          endMs: Ii,
          byteLength: mi.byteLength,
          summary: {
            ...Pi,
            size: li
          }
        }), Ui.domSegments++
      }
      const di = await async function(ii, ui, Ui, ei) {
        var Ri;
        const Wi = null === (Ri = ui.endpoints) || void 0 === Ri ? void 0 : Ri.timeline;
        let mi = 0;
        if (void 0 === Wi || 0 === Ui.timeline.length) return {
          outcome: "done",
          sentEvents: mi
        };
        const li = [...Ui.timeline].sort(((ii, ui) => ii.event.timestampMs - ui.event.timestampMs)).map((ii => {
            let {
              event: ui
            } = ii;
            return ui
          })),
          Gi = (0, Zi.f)(ui.uploadToken, li, Wi, ii.nowMs());
        for (const [Ii, vi] of Gi.entries()) {
          if (!ii.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: mi
          };
          const ui = await ii.postTimeline(Wi.url, {
            ...vi,
            sentAtMs: ii.nowMs()
          });
          if ("retryLater" === ui) return {
            outcome: ui,
            sentEvents: mi
          };
          if ("refused" === ui) {
            for (const {
                uuid: ii
              }
              of Gi.slice(Ii).flatMap((ii => ii.events))) ei.timelineUuids.push(ii);
            return {
              outcome: "done",
              sentEvents: mi
            }
          }
          for (const {
              uuid: ii
            }
            of vi.events) ei.timelineUuids.push(ii);
          "uploaded" === ui && (mi += vi.events.length)
        }
        return {
          outcome: "done",
          sentEvents: mi
        }
      }(ii, ui, Ri, vi);
      if (Ui.timelineEvents = di.sentEvents, ei.size > 0 || "retryLater" === di.outcome) return await Di("retryLater");
      if (!li()) return Si ? {
        ...Ui,
        outcome: "refused"
      } : di.sentEvents > 0 ? {
        ...Ui,
        outcome: "uploaded"
      } : Ui;
      const si = await zi(ii, ui, mi);
      return "retryLater" === si && await Pi(), {
        ...Ui,
        outcome: si
      }
    }
    var fi = Ui(42785),
      Ni = Ui(42796);
    async function yi() {
      const ii = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Pi.b.supported || void 0 === ii) return;
      const ui = new Pi.b,
        Ui = new fi.e,
        Gi = new Wi.b,
        Ii = await async function(ii) {
          const ui = [];
          for (const ei of await ii.store.listRecordings()) {
            let Ri = {
              recordingId: ei.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ii.withLock(ei.recordingId, (async () => {
                const ui = (await ii.store.listRecordings()).find((ii => {
                  let {
                    recordingId: ui
                  } = ii;
                  return ui === ei.recordingId
                }));
                if (void 0 !== ui) {
                  try {
                    Ri = await Ei(ii, ui)
                  } catch (Ui) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${ei.recordingId}; forgetting it.`, Ui), Ri = {
                      ...Ri,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Ri.outcome && await ii.store.deleteRecording(ei.recordingId)
                } else Ri = {
                  ...Ri,
                  outcome: "nothing"
                }
              }))
            } catch (Ui) {
              console.warn(`Session replay couldn't forget ${ei.recordingId}'s journal.`, Ui)
            }
            ui.push(Ri)
          }
          return ui
        }({
          store: ui,
          transportFor: ii => {
            var ui;
            return new Ni.d((null !== (ui = ii.endpoints) && void 0 !== ui ? ui : (0, li.c)()).segmentUploadUrl, {
              relay: Ui.for(ii)
            })
          },
          postManifest: (ii, ui) => {
            var Ui;
            return (0, Si.e)((null !== (Ui = ii.endpoints) && void 0 !== Ui ? Ui : (0, li.c)()).manifestUrl, ui)
          },
          withLock: async (ui, Ui) => {
            await ii.request((0, Di.t)(ui), {
              ifAvailable: !0
            }, (async ii => {
              null !== ii && await Ui()
            }))
          },
          postTimeline: Zi.b,
          mux: ni,
          packDom: ii => Gi.pack(ii).catch((() => (0, mi.e)(ii))),
          releaseJoined: vi,
          nowMs: Date.now,
          lateUploadUntilMs: ii => {
            var ui;
            return null !== (ui = ii.lateUploadUntilMs) && void 0 !== ui ? ui : ii.expiresAtMs + ei.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Gi.close()
        }));
      for (const ei of Ii) "live" !== ei.outcome && console.info(`Session replay: ${ei.outcome} what an earlier page load left of ${ei.recordingId} (${ei.videoSegments} video, ${ei.telemetrySegments} telemetry, ${ei.domSegments} page recording, ${ei.timelineEvents} timeline events).`);
      0 === (await ui.listRecordings()).length && Ri.i.removeItem(Di.m)
    }
  },
  42841: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      e: () => li,
      f: () => mi
    });
    var ei = Ui(42773),
      Ri = Ui(1495);
    const Wi = 3e4;

    function mi(ii, ui, Ui, Ri) {
      const Wi = (0, ei.j)(JSON.stringify({
          uploadToken: ii,
          sentAtMs: Ri,
          events: []
        })),
        mi = [];
      let li = [],
        Gi = Wi;
      for (const Ii of ui) {
        const ui = (0, ei.j)(JSON.stringify(Ii)) + 1;
        li.length > 0 && (li.length >= Ui.maxEvents || Gi + ui > Ui.maxBodyBytes) && (mi.push({
          uploadToken: ii,
          sentAtMs: Ri,
          events: li
        }), li = [], Gi = Wi), li.push(Ii), Gi += ui
      }
      return li.length > 0 && mi.push({
        uploadToken: ii,
        sentAtMs: Ri,
        events: li
      }), mi
    }
    async function li(ii) {
      if (!ii.ok) return {
        outcome: 408 === ii.status || 429 === ii.status || ii.status >= 500 ? "retryLater" : "dropped"
      };
      const ui = await ii.json();
      return "rejected" in ui ? {
        outcome: ui.retryable ? "retryLater" : "refused",
        reason: ui.reason
      } : {
        outcome: "sent"
      }
    }
    async function Gi(ii, ui, Ui) {
      const ei = (0, Ri.o)(Wi);
      try {
        const Wi = await fetch(ii, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ui),
            signal: void 0 === Ui ? ei : (0, Ri.k)([ei, Ui])
          }),
          {
            outcome: mi,
            reason: Gi
          } = await li(Wi);
        return "refused" === mi || "dropped" === mi ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gi&&void 0!==Gi?Gi:Wi.status}`), mi) : "sent" === mi ? "uploaded" : "retryLater"
      } catch (mi) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", mi), "retryLater"
      }
    }
  },
  42920: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);