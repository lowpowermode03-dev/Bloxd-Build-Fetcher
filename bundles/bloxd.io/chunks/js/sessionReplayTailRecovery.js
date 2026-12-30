export const id = 75;
export const ids = [75];
export const modules = {
  43316: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      recoverReplayTails: () => wm
    });
    var am = Qm(43219),
      Xm = Qm(32),
      Om = Qm(43203),
      nm = Qm(43175),
      gm = Qm(43212),
      Ym = Qm(1493);
    const cm = 35e3;
    async function Km(mm, xm, Qm) {
      const am = {
          token: mm.token,
          sequence: xm
        },
        Xm = (0, Ym.y)(cm),
        Om = void 0 === Qm ? Xm : (0, Ym.o)([Qm, Xm]);
      let nm = !1;
      try {
        const xm = await fetch(mm.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(am),
          signal: Om
        });
        if (503 === xm.status) {
          const {
            reason: mm
          } = await xm.json();
          nm = "release_retrying" === mm || "shutting_down" === mm
        }
        if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
        const Qm = await xm.json();
        return "stored" === Qm.outcome ? Qm.stored : null
      } catch (gm) {
        if (Om.aborted || nm) throw gm;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${xm}; uploading it from the journal.`, gm), null
      }
    }
    var ym = Qm(43237),
      em = Qm(43276),
      Fm = Qm(7934),
      bm = Qm(43313);
    var Vm = Qm(43243);
    async function Dm(mm, xm, Qm) {
      if (!mm.mayStartUpload()) return "retryLater";
      const {
        kind: am,
        sequence: Xm,
        contentType: Om
      } = Qm;
      let nm;
      try {
        nm = await Qm.bytes()
      } catch (gm) {
        return console.warn(`Session replay couldn't mux late ${am} segment ${Xm}; skipping it.`, gm), "refused"
      }
      try {
        const Qm = mm.transportFor(xm),
          gm = await Qm.requestPutUrl({
            uploadToken: xm.uploadToken,
            kind: am,
            sequence: Xm,
            contentType: Om,
            byteLength: nm.byteLength,
            late: !0
          });
        return "rejected" in gm ? (console.warn(`Session replay late ${am} segment ${Xm} refused: ${gm.reason}`), gm.retryable ? "retryLater" : "refused") : (await Qm.put(gm.uploadUrl, nm, Om, gm.ifNoneMatch), "uploaded")
      } catch (gm) {
        return console.warn(`Session replay late ${am} segment ${Xm} upload failed; trying again later.`, gm), "retryLater"
      }
    }
    async function um(mm, xm, Qm) {
      var am;
      const Xm = mm.nowMs(),
        Om = (null !== (am = Qm.domSegments) && void 0 !== am ? am : []).filter((mm => mm.endMs <= Xm));
      for (const nm of [...Qm.videoSegments, ...Qm.telemetrySegments, ...Om]) Qm.endedAtMs = Math.max(Qm.endedAtMs, nm.endMs);
      for (const nm of (0, Vm.h)({
          uploadToken: xm.uploadToken,
          manifest: Qm,
          creatorGrants: [],
          late: !0
        })) {
        const Qm = await mm.postManifest(xm, nm);
        if ("uploaded" !== Qm) return Qm
      }
      return "uploaded"
    }
    var Pm = Qm(43321),
      tm = Qm(43338),
      Jm = Qm(43394),
      Am = Qm(43417),
      Zm = Qm(43401);
    class km {
      constructor(mm, xm, Qm, am, Xm) {
        this.frameDurationS = Qm, this.onFragment = Xm, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = xm, this.lastTimestampUs = xm;
        const Om = mm => {
          this.boxes.push(mm)
        };
        this.output = new Pm.d({
          format: new tm.h({
            fastStart: "fragmented",
            minimumFragmentDuration: am,
            onFtyp: Om,
            onMoov: Om,
            onMoof: Om,
            onMdat: mm => {
              Om(mm), this.fragmentDone()
            }
          }),
          target: new Jm.i
        }), this.source = new Am.k(mm), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(mm, xm) {
        const Qm = new Uint8Array(mm.byteLength);
        mm.copyTo(Qm), this.addData(Qm, mm.type, mm.timestamp, xm)
      }
      addData(mm, xm, Qm, am) {
        const Xm = new Zm.e(mm, xm, (Qm - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Om = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Qm), this.pending = this.pending.then((() => (this.addingTimestampUs = Qm, this.source.add(Xm, Om ? {
          decoderConfig: am
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var mm;
        const xm = om(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: xm,
          endUs: null !== (mm = this.addingTimestampUs) && void 0 !== mm ? mm : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function om(mm) {
      const xm = new Uint8Array(mm.reduce(((mm, xm) => mm + xm.byteLength), 0));
      let Qm = 0;
      for (const am of mm) xm.set(am, Qm), Qm += am.byteLength;
      return xm
    }
    Qm(43207);

    function Sm(mm, xm, Qm, am) {
      const Xm = mm / 1e3 + Qm;
      return {
        startMs: Xm,
        endMs: Xm + xm / 1e3 + 1e3 / am
      }
    }
    const Tm = 2,
      rm = 18e5;

    function dm(mm, xm) {
      const Qm = xm[xm.length - 1].timestampUs - mm.firstTimestampUs,
        {
          startMs: am,
          endMs: Xm
        } = Sm(mm.firstTimestampUs, Qm, mm.epochOffsetMs, mm.fps);
      return {
        startMs: Math.round(am),
        endMs: Math.round(Xm),
        width: mm.width,
        height: mm.height,
        codec: mm.codec
      }
    }
    async function sm(mm, xm) {
      const Qm = [],
        am = new km(mm.containerCodec, mm.firstTimestampUs, 1 / mm.fps, Tm, (mm => {
          let {
            bytes: xm
          } = mm;
          Qm.push(xm)
        }));
      for (const Xm of xm) am.addData(Xm.data, Xm.key ? "key" : "delta", Xm.timestampUs, mm.decoderConfig);
      return await am.finish(), om(Qm).buffer
    }

    function Gm(mm, xm, Qm) {
      var am;
      const Xm = null === (am = mm.videoProgress) || void 0 === am ? void 0 : am.find((mm => mm.segmentId === xm));
      return void 0 !== Xm && (null === Qm || Xm.partsLanded > Qm.partsLanded) ? Xm : Qm
    }
    const fm = 6e5;
    async function hm(mm, xm) {
      const Qm = {
        recordingId: xm.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (mm.nowMs() > mm.lateUploadUntilMs(xm) - fm) return {
        ...Qm,
        outcome: "expired"
      };
      const am = new Set;
      let Xm;
      try {
        Xm = await async function(mm, xm, Qm, am) {
          const {
            partJoiner: Xm
          } = xm;
          if (void 0 === Xm) return Qm;
          const Om = mm.nowMs() > xm.manifest.endedAtMs + rm,
            nm = new Map;
          for (const {
              header: Ym,
              sequence: cm,
              progress: Km
            }
            of Qm.video)
            if (null !== cm && null === Gm(xm, Ym.segmentId, Km)) {
              let xm;
              try {
                xm = await mm.releaseJoined(Xm, cm)
              } catch (gm) {
                if (!Om) {
                  am.add(Ym.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${cm} in time; uploading it from the journal.`, gm), xm = null
              }
              null !== xm && nm.set(Ym.segmentId, xm)
            } return {
            ...Qm,
            joined: nm
          }
        }(mm, xm, await mm.store.read(xm), am)
      } catch (Am) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${xm.recordingId}; trying again later.`, Am), {
          ...Qm,
          outcome: "retryLater"
        }
      }
      const Om = [],
        nm = {
          ...xm.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Xm.dom.length + Xm.domTails.length > 0 ? {
            domSegments: Om
          } : {}
        },
        gm = () => nm.videoSegments.length + nm.telemetrySegments.length + Om.length > 0,
        Ym = function(mm, xm) {
          let Qm = mm.video.reduce(((mm, xm) => {
            let {
              sequence: Qm
            } = xm;
            return null === Qm ? mm : Math.max(mm, Qm + 1)
          }), xm.nextVideoSequence);
          return {
            segments: [...mm.video].sort(((mm, xm) => mm.header.segmentId - xm.header.segmentId)).map((am => {
              var Xm, Om, nm;
              let {
                header: gm,
                sequence: Ym,
                progress: cm,
                chunks: Km
              } = am;
              const ym = Gm(xm, gm.segmentId, cm),
                em = null === (Xm = mm.joined) || void 0 === Xm ? void 0 : Xm.get(gm.segmentId),
                Fm = null !== Ym && void 0 !== em ? {
                  sequence: Ym,
                  ...em.meta
                } : null !== Ym && null !== ym ? {
                  sequence: Ym,
                  ...ym.meta,
                  startMs: Math.round(ym.meta.startMs),
                  endMs: Math.round(ym.meta.endMs),
                  parts: ym.partsLanded
                } : null,
                bm = null !== (Om = null !== (nm = null === em || void 0 === em ? void 0 : em.completeUntilUs) && void 0 !== nm ? nm : null === ym || void 0 === ym ? void 0 : ym.completeUntilUs) && void 0 !== Om ? Om : null,
                Vm = function(mm) {
                  const xm = [...mm].sort(((mm, xm) => mm.index - xm.index)),
                    Qm = [];
                  for (const am of xm) {
                    if (0 === Qm.length ? !am.key : am.index !== Qm[0].index + Qm.length) break;
                    Qm.push(am)
                  }
                  return Qm
                }(null === bm ? Km : Km.filter((mm => mm.timestampUs >= bm))),
                Dm = 0 === Vm.length ? null : {
                  sequence: Qm++,
                  header: {
                    ...gm,
                    firstTimestampUs: Vm[0].timestampUs
                  },
                  chunks: Vm
                };
              return {
                segmentId: gm.segmentId,
                landed: Fm,
                tail: Dm
              }
            })),
            nextSequence: Qm
          }
        }(Xm, xm),
        cm = function(mm, xm) {
          var Qm;
          let am = mm.dom.reduce(((mm, xm) => {
            let {
              sequence: Qm
            } = xm;
            return Math.max(mm, Qm + 1)
          }), null !== (Qm = xm.nextDomSequence) && void 0 !== Qm ? Qm : 0);
          const Xm = [...mm.domTails].sort(((mm, xm) => mm.chunkIndex - xm.chunkIndex || mm.fromChar - xm.fromChar)),
            Om = [];
          for (const nm of Xm) {
            const mm = Om[Om.length - 1],
              xm = (null === mm || void 0 === mm ? void 0 : mm.chunkIndex) === nm.chunkIndex;
            nm.fromChar === (xm ? mm.text.length : 0) && (xm ? (mm.text += nm.text, mm.last = nm) : Om.push({
              chunkIndex: nm.chunkIndex,
              sequence: am++,
              text: nm.text,
              last: nm
            }))
          }
          return {
            tails: Om,
            nextSequence: am
          }
        }(Xm, xm),
        Km = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let ym = !1;
      const em = async () => {
        if (0 !== Km.timelineUuids.length) try {
          await mm.store.forgetSent(xm, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Km.timelineUuids
          })
        } catch (Am) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${xm.recordingId} from its journal.`, Am)
        }
      }, Fm = async Xm => {
        let Om = !1;
        if (gm()) {
          const gm = await um(mm, xm, nm);
          if ("retryLater" === Xm && "uploaded" === gm) {
            Om = !0;
            try {
              var ym;
              const Qm = cm.tails.find((mm => {
                  let {
                    chunkIndex: xm
                  } = mm;
                  return !Km.domTailChunks.includes(xm)
                })),
                am = null !== (ym = null === Qm || void 0 === Qm ? void 0 : Qm.sequence) && void 0 !== ym ? ym : cm.nextSequence;
              await mm.store.forgetSent({
                ...xm,
                nextVideoSequence: Ym.nextSequence,
                nextDomSequence: am
              }, Km)
            } catch (Am) {
              console.warn(`Session replay couldn't drop what it sent of ${xm.recordingId} from its journal.`, Am)
            }
          }
          if ("refused" === gm && am.size > 0) return {
            ...Qm,
            outcome: "refused"
          }
        }
        return "retryLater" !== Xm || Om || await em(), {
          ...Qm,
          outcome: Xm
        }
      };
      for (const {
          segmentId: bm,
          landed: um,
          tail: Zm
        }
        of Ym.segments)
        if (!am.has(bm)) {
          if (null !== um && nm.videoSegments.push(um), null !== Zm) {
            const am = await Dm(mm, xm, {
              kind: "video",
              sequence: Zm.sequence,
              contentType: "video/mp4",
              bytes: () => mm.mux(Zm.header, Zm.chunks)
            });
            if ("retryLater" === am) return await Fm(am);
            "refused" === am ? ym = !0 : (nm.videoSegments.push({
              sequence: Zm.sequence,
              ...dm(Zm.header, Zm.chunks)
            }), Qm.videoSegments++)
          }
          Km.videoSegmentIds.push(bm)
        } const Vm = [...Xm.telemetry].sort(((mm, xm) => mm.sequence - xm.sequence));
      for (const bm of Vm) {
        const am = bm.landed ? "uploaded" : await Dm(mm, xm, {
          kind: "telemetry",
          sequence: bm.sequence,
          contentType: "application/octet-stream",
          bytes: async () => bm.bytes
        });
        if ("retryLater" === am) return await Fm(am);
        Km.telemetrySequences.push(bm.sequence), "refused" !== am ? (nm.telemetrySegments.push({
          sequence: bm.sequence,
          startMs: Math.round(bm.startMs),
          endMs: Math.round(bm.endMs)
        }), Qm.telemetrySegments++) : ym = !0
      }
      const Pm = [...Xm.dom].sort(((mm, xm) => mm.sequence - xm.sequence));
      for (const {
          sequence: bm,
          chunk: um,
          bytes: Zm
        }
        of Pm) {
        const am = null === Zm ? "uploaded" : await Dm(mm, xm, {
          kind: "dom",
          sequence: bm,
          contentType: "application/octet-stream",
          bytes: async () => Zm
        });
        if ("retryLater" === am) return await Fm(am);
        Km.domSequences.push(bm), Om.push({
          sequence: bm,
          ...um
        }), "uploaded" === am && Qm.domSegments++
      }
      for (const {
          chunkIndex: bm,
          sequence: um,
          text: Zm,
          last: km
        }
        of cm.tails) {
        let am;
        const Xm = await Dm(mm, xm, {
          kind: "dom",
          sequence: um,
          contentType: "application/octet-stream",
          bytes: async () => (am = await mm.packDom(Zm), am.bytes.buffer)
        });
        if ("retryLater" === Xm) return await Fm(Xm);
        if (Km.domTailChunks.push(bm), "refused" === Xm) {
          ym = !0;
          continue
        }
        const {
          bytes: nm,
          inflatedBytes: gm
        } = am, {
          startMs: Ym,
          endMs: cm,
          summary: em
        } = km;
        Om.push({
          sequence: um,
          startMs: Ym,
          endMs: cm,
          byteLength: nm.byteLength,
          summary: {
            ...em,
            size: gm
          }
        }), Qm.domSegments++
      }
      const tm = await async function(mm, xm, Qm, am) {
        var Xm;
        const Om = null === (Xm = xm.endpoints) || void 0 === Xm ? void 0 : Xm.timeline;
        let nm = 0;
        if (void 0 === Om || 0 === Qm.timeline.length) return {
          outcome: "done",
          sentEvents: nm
        };
        const gm = [...Qm.timeline].sort(((mm, xm) => mm.event.timestampMs - xm.event.timestampMs)).map((mm => {
            let {
              event: xm
            } = mm;
            return xm
          })),
          Ym = (0, bm.j)(xm.uploadToken, gm, Om, mm.nowMs());
        for (const [cm, Km] of Ym.entries()) {
          if (!mm.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: nm
          };
          const xm = await mm.postTimeline(Om.url, {
            ...Km,
            sentAtMs: mm.nowMs()
          });
          if ("retryLater" === xm) return {
            outcome: xm,
            sentEvents: nm
          };
          if ("refused" === xm) {
            for (const {
                uuid: mm
              }
              of Ym.slice(cm).flatMap((mm => mm.events))) am.timelineUuids.push(mm);
            return {
              outcome: "done",
              sentEvents: nm
            }
          }
          for (const {
              uuid: mm
            }
            of Km.events) am.timelineUuids.push(mm);
          "uploaded" === xm && (nm += Km.events.length)
        }
        return {
          outcome: "done",
          sentEvents: nm
        }
      }(mm, xm, Xm, Km);
      if (Qm.timelineEvents = tm.sentEvents, am.size > 0 || "retryLater" === tm.outcome) return await Fm("retryLater");
      if (!gm()) return ym ? {
        ...Qm,
        outcome: "refused"
      } : tm.sentEvents > 0 ? {
        ...Qm,
        outcome: "uploaded"
      } : Qm;
      const Jm = await um(mm, xm, nm);
      return "retryLater" === Jm && await em(), {
        ...Qm,
        outcome: Jm
      }
    }
    var Um = Qm(43246),
      Nm = Qm(43252);
    async function wm() {
      const mm = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!em.d.supported || void 0 === mm) return;
      const xm = new em.d,
        Qm = new Um.c,
        Ym = new Om.d,
        cm = await async function(mm) {
          const xm = [];
          for (const am of await mm.store.listRecordings()) {
            let Xm = {
              recordingId: am.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await mm.withLock(am.recordingId, (async () => {
                const xm = (await mm.store.listRecordings()).find((mm => {
                  let {
                    recordingId: xm
                  } = mm;
                  return xm === am.recordingId
                }));
                if (void 0 !== xm) {
                  try {
                    Xm = await hm(mm, xm)
                  } catch (Qm) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${am.recordingId}; forgetting it.`, Qm), Xm = {
                      ...Xm,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Xm.outcome && await mm.store.deleteRecording(am.recordingId)
                } else Xm = {
                  ...Xm,
                  outcome: "nothing"
                }
              }))
            } catch (Qm) {
              console.warn(`Session replay couldn't forget ${am.recordingId}'s journal.`, Qm)
            }
            xm.push(Xm)
          }
          return xm
        }({
          store: xm,
          transportFor: mm => {
            var xm;
            return new Nm.f((null !== (xm = mm.endpoints) && void 0 !== xm ? xm : (0, gm.b)()).segmentUploadUrl, {
              relay: Qm.for(mm)
            })
          },
          postManifest: (mm, xm) => {
            var Qm;
            return (0, ym.b)((null !== (Qm = mm.endpoints) && void 0 !== Qm ? Qm : (0, gm.b)()).manifestUrl, xm)
          },
          withLock: async (xm, Qm) => {
            await mm.request((0, Fm.s)(xm), {
              ifAvailable: !0
            }, (async mm => {
              null !== mm && await Qm()
            }))
          },
          postTimeline: bm.d,
          mux: sm,
          packDom: mm => Ym.pack(mm).catch((() => (0, nm.c)(mm))),
          releaseJoined: Km,
          nowMs: Date.now,
          lateUploadUntilMs: mm => {
            var xm;
            return null !== (xm = mm.lateUploadUntilMs) && void 0 !== xm ? xm : mm.expiresAtMs + am.h
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Ym.close()
        }));
      for (const am of cm) "live" !== am.outcome && console.info(`Session replay: ${am.outcome} what an earlier page load left of ${am.recordingId} (${am.videoSegments} video, ${am.telemetrySegments} telemetry, ${am.domSegments} page recording, ${am.timelineEvents} timeline events).`);
      0 === (await xm.listRecordings()).length && Xm.f.removeItem(Fm.l)
    }
  },
  43313: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      h: () => gm,
      j: () => nm
    });
    var am = Qm(43233),
      Xm = Qm(1493);
    const Om = 3e4;

    function nm(mm, xm, Qm, Xm) {
      const Om = (0, am.i)(JSON.stringify({
          uploadToken: mm,
          sentAtMs: Xm,
          events: []
        })),
        nm = [];
      let gm = [],
        Ym = Om;
      for (const cm of xm) {
        const xm = (0, am.i)(JSON.stringify(cm)) + 1;
        gm.length > 0 && (gm.length >= Qm.maxEvents || Ym + xm > Qm.maxBodyBytes) && (nm.push({
          uploadToken: mm,
          sentAtMs: Xm,
          events: gm
        }), gm = [], Ym = Om), gm.push(cm), Ym += xm
      }
      return gm.length > 0 && nm.push({
        uploadToken: mm,
        sentAtMs: Xm,
        events: gm
      }), nm
    }
    async function gm(mm) {
      if (!mm.ok) return {
        outcome: 408 === mm.status || 429 === mm.status || mm.status >= 500 ? "retryLater" : "dropped"
      };
      const xm = await mm.json();
      return "rejected" in xm ? {
        outcome: xm.retryable ? "retryLater" : "refused",
        reason: xm.reason
      } : {
        outcome: "sent"
      }
    }
    async function Ym(mm, xm, Qm) {
      const am = (0, Xm.y)(Om);
      try {
        const Om = await fetch(mm, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(xm),
            signal: void 0 === Qm ? am : (0, Xm.o)([am, Qm])
          }),
          {
            outcome: nm,
            reason: Ym
          } = await gm(Om);
        return "refused" === nm || "dropped" === nm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ym&&void 0!==Ym?Ym:Om.status}`), nm) : "sent" === nm ? "uploaded" : "retryLater"
      } catch (nm) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", nm), "retryLater"
      }
    }
  },
  43399: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);