export const id = 75;
export const ids = [75];
export const modules = {
  43379: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      recoverReplayTails: () => qw
    });
    var sw = xw(43270),
      Kw = xw(30),
      ow = xw(43249),
      vw = xw(43230),
      Ow = xw(43264),
      Ww = xw(1600);
    const Sw = 35e3;
    async function Cw(ww, dw, xw) {
      const sw = {
          token: ww.token,
          sequence: dw
        },
        Kw = (0, Ww.q)(Sw),
        ow = void 0 === xw ? Kw : (0, Ww.k)([xw, Kw]);
      let vw = !1;
      try {
        const dw = await fetch(ww.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(sw),
          signal: ow
        });
        if (503 === dw.status) {
          const {
            reason: ww
          } = await dw.json();
          vw = "release_retrying" === ww || "shutting_down" === ww
        }
        if (!dw.ok) throw new Error(`HTTP ${dw.status}`);
        const xw = await dw.json();
        return "stored" === xw.outcome ? xw.stored : null
      } catch (Ow) {
        if (ow.aborted || vw) throw Ow;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${dw}; uploading it from the journal.`, Ow), null
      }
    }
    var Hw = xw(43291),
      bw = xw(43345),
      mw = xw(7910),
      Dw = xw(43374);
    var Yw = xw(43298);
    async function tw(ww, dw, xw) {
      if (!ww.mayStartUpload()) return "retryLater";
      const {
        kind: sw,
        sequence: Kw,
        contentType: ow
      } = xw;
      let vw;
      try {
        vw = await xw.bytes()
      } catch (Ow) {
        return console.warn(`Session replay couldn't mux late ${sw} segment ${Kw}; skipping it.`, Ow), "refused"
      }
      try {
        const xw = ww.transportFor(dw),
          Ow = await xw.requestPutUrl({
            uploadToken: dw.uploadToken,
            kind: sw,
            sequence: Kw,
            contentType: ow,
            byteLength: vw.byteLength,
            late: !0
          });
        return "rejected" in Ow ? (console.warn(`Session replay late ${sw} segment ${Kw} refused: ${Ow.reason}`), Ow.retryable ? "retryLater" : "refused") : (await xw.put(Ow.uploadUrl, vw, ow, Ow.ifNoneMatch), "uploaded")
      } catch (Ow) {
        return console.warn(`Session replay late ${sw} segment ${Kw} upload failed; trying again later.`, Ow), "retryLater"
      }
    }
    async function Mw(ww, dw, xw) {
      var sw;
      const Kw = ww.nowMs(),
        ow = (null !== (sw = xw.domSegments) && void 0 !== sw ? sw : []).filter((ww => ww.endMs <= Kw));
      for (const vw of [...xw.videoSegments, ...xw.telemetrySegments, ...ow]) xw.endedAtMs = Math.max(xw.endedAtMs, vw.endMs);
      for (const vw of (0, Yw.f)({
          uploadToken: dw.uploadToken,
          manifest: xw,
          creatorGrants: [],
          late: !0
        })) {
        const xw = await ww.postManifest(dw, vw);
        if ("uploaded" !== xw) return xw
      }
      return "uploaded"
    }
    var nw = xw(43385),
      Vw = xw(43402),
      Iw = xw(43449),
      Nw = xw(43475),
      Pw = xw(43458);
    class yw {
      constructor(ww, dw, xw, sw, Kw) {
        this.frameDurationS = xw, this.onFragment = Kw, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = dw, this.lastTimestampUs = dw;
        const ow = ww => {
          this.boxes.push(ww)
        };
        this.output = new nw.b({
          format: new Vw.h({
            fastStart: "fragmented",
            minimumFragmentDuration: sw,
            onFtyp: ow,
            onMoov: ow,
            onMoof: ow,
            onMdat: ww => {
              ow(ww), this.fragmentDone()
            }
          }),
          target: new Iw.d
        }), this.source = new Nw.j(ww), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ww, dw) {
        const xw = new Uint8Array(ww.byteLength);
        ww.copyTo(xw), this.addData(xw, ww.type, ww.timestamp, dw)
      }
      addData(ww, dw, xw, sw) {
        const Kw = new Pw.b(ww, dw, (xw - this.firstTimestampUs) / 1e6, this.frameDurationS),
          ow = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, xw), this.pending = this.pending.then((() => (this.addingTimestampUs = xw, this.source.add(Kw, ow ? {
          decoderConfig: sw
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ww;
        const dw = Ew(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: dw,
          endUs: null !== (ww = this.addingTimestampUs) && void 0 !== ww ? ww : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Ew(ww) {
      const dw = new Uint8Array(ww.reduce(((ww, dw) => ww + dw.byteLength), 0));
      let xw = 0;
      for (const sw of ww) dw.set(sw, xw), xw += sw.byteLength;
      return dw
    }
    xw(43257);

    function fw(ww, dw, xw, sw) {
      const Kw = ww / 1e3 + xw;
      return {
        startMs: Kw,
        endMs: Kw + dw / 1e3 + 1e3 / sw
      }
    }
    const Jw = 2,
      pw = 18e5;

    function Tw(ww, dw) {
      const xw = dw[dw.length - 1].timestampUs - ww.firstTimestampUs,
        {
          startMs: sw,
          endMs: Kw
        } = fw(ww.firstTimestampUs, xw, ww.epochOffsetMs, ww.fps);
      return {
        startMs: Math.round(sw),
        endMs: Math.round(Kw),
        width: ww.width,
        height: ww.height,
        codec: ww.codec
      }
    }
    async function Uw(ww, dw) {
      const xw = [],
        sw = new yw(ww.containerCodec, ww.firstTimestampUs, 1 / ww.fps, Jw, (ww => {
          let {
            bytes: dw
          } = ww;
          xw.push(dw)
        }));
      for (const Kw of dw) sw.addData(Kw.data, Kw.key ? "key" : "delta", Kw.timestampUs, ww.decoderConfig);
      return await sw.finish(), Ew(xw).buffer
    }

    function iw(ww, dw, xw) {
      var sw;
      const Kw = null === (sw = ww.videoProgress) || void 0 === sw ? void 0 : sw.find((ww => ww.segmentId === dw));
      return void 0 !== Kw && (null === xw || Kw.partsLanded > xw.partsLanded) ? Kw : xw
    }
    const aw = 6e5;
    async function Aw(ww, dw) {
      const xw = {
        recordingId: dw.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ww.nowMs() > ww.lateUploadUntilMs(dw) - aw) return {
        ...xw,
        outcome: "expired"
      };
      const sw = new Set;
      let Kw;
      try {
        Kw = await async function(ww, dw, xw, sw) {
          const {
            partJoiner: Kw
          } = dw;
          if (void 0 === Kw) return xw;
          const ow = ww.nowMs() > dw.manifest.endedAtMs + pw,
            vw = new Map;
          for (const {
              header: Ww,
              sequence: Sw,
              progress: Cw
            }
            of xw.video)
            if (null !== Sw && null === iw(dw, Ww.segmentId, Cw)) {
              let dw;
              try {
                dw = await ww.releaseJoined(Kw, Sw)
              } catch (Ow) {
                if (!ow) {
                  sw.add(Ww.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Sw} in time; uploading it from the journal.`, Ow), dw = null
              }
              null !== dw && vw.set(Ww.segmentId, dw)
            } return {
            ...xw,
            joined: vw
          }
        }(ww, dw, await ww.store.read(dw), sw)
      } catch (Nw) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${dw.recordingId}; trying again later.`, Nw), {
          ...xw,
          outcome: "retryLater"
        }
      }
      const ow = [],
        vw = {
          ...dw.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Kw.dom.length + Kw.domTails.length > 0 ? {
            domSegments: ow
          } : {}
        },
        Ow = () => vw.videoSegments.length + vw.telemetrySegments.length + ow.length > 0,
        Ww = function(ww, dw) {
          let xw = ww.video.reduce(((ww, dw) => {
            let {
              sequence: xw
            } = dw;
            return null === xw ? ww : Math.max(ww, xw + 1)
          }), dw.nextVideoSequence);
          return {
            segments: [...ww.video].sort(((ww, dw) => ww.header.segmentId - dw.header.segmentId)).map((sw => {
              var Kw, ow, vw;
              let {
                header: Ow,
                sequence: Ww,
                progress: Sw,
                chunks: Cw
              } = sw;
              const Hw = iw(dw, Ow.segmentId, Sw),
                bw = null === (Kw = ww.joined) || void 0 === Kw ? void 0 : Kw.get(Ow.segmentId),
                mw = null !== Ww && void 0 !== bw ? {
                  sequence: Ww,
                  ...bw.meta
                } : null !== Ww && null !== Hw ? {
                  sequence: Ww,
                  ...Hw.meta,
                  startMs: Math.round(Hw.meta.startMs),
                  endMs: Math.round(Hw.meta.endMs),
                  parts: Hw.partsLanded
                } : null,
                Dw = null !== (ow = null !== (vw = null === bw || void 0 === bw ? void 0 : bw.completeUntilUs) && void 0 !== vw ? vw : null === Hw || void 0 === Hw ? void 0 : Hw.completeUntilUs) && void 0 !== ow ? ow : null,
                Yw = function(ww) {
                  const dw = [...ww].sort(((ww, dw) => ww.index - dw.index)),
                    xw = [];
                  for (const sw of dw) {
                    if (0 === xw.length ? !sw.key : sw.index !== xw[0].index + xw.length) break;
                    xw.push(sw)
                  }
                  return xw
                }(null === Dw ? Cw : Cw.filter((ww => ww.timestampUs >= Dw))),
                tw = 0 === Yw.length ? null : {
                  sequence: xw++,
                  header: {
                    ...Ow,
                    firstTimestampUs: Yw[0].timestampUs
                  },
                  chunks: Yw
                };
              return {
                segmentId: Ow.segmentId,
                landed: mw,
                tail: tw
              }
            })),
            nextSequence: xw
          }
        }(Kw, dw),
        Sw = function(ww, dw) {
          var xw;
          let sw = ww.dom.reduce(((ww, dw) => {
            let {
              sequence: xw
            } = dw;
            return Math.max(ww, xw + 1)
          }), null !== (xw = dw.nextDomSequence) && void 0 !== xw ? xw : 0);
          const Kw = [...ww.domTails].sort(((ww, dw) => ww.chunkIndex - dw.chunkIndex || ww.fromChar - dw.fromChar)),
            ow = [];
          for (const vw of Kw) {
            const ww = ow[ow.length - 1],
              dw = (null === ww || void 0 === ww ? void 0 : ww.chunkIndex) === vw.chunkIndex;
            vw.fromChar === (dw ? ww.text.length : 0) && (dw ? (ww.text += vw.text, ww.last = vw) : ow.push({
              chunkIndex: vw.chunkIndex,
              sequence: sw++,
              text: vw.text,
              last: vw
            }))
          }
          return {
            tails: ow,
            nextSequence: sw
          }
        }(Kw, dw),
        Cw = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Hw = !1;
      const bw = async () => {
        if (0 !== Cw.timelineUuids.length) try {
          await ww.store.forgetSent(dw, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Cw.timelineUuids
          })
        } catch (Nw) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${dw.recordingId} from its journal.`, Nw)
        }
      }, mw = async Kw => {
        let ow = !1;
        if (Ow()) {
          const Ow = await Mw(ww, dw, vw);
          if ("retryLater" === Kw && "uploaded" === Ow) {
            ow = !0;
            try {
              var Hw;
              const xw = Sw.tails.find((ww => {
                  let {
                    chunkIndex: dw
                  } = ww;
                  return !Cw.domTailChunks.includes(dw)
                })),
                sw = null !== (Hw = null === xw || void 0 === xw ? void 0 : xw.sequence) && void 0 !== Hw ? Hw : Sw.nextSequence;
              await ww.store.forgetSent({
                ...dw,
                nextVideoSequence: Ww.nextSequence,
                nextDomSequence: sw
              }, Cw)
            } catch (Nw) {
              console.warn(`Session replay couldn't drop what it sent of ${dw.recordingId} from its journal.`, Nw)
            }
          }
          if ("refused" === Ow && sw.size > 0) return {
            ...xw,
            outcome: "refused"
          }
        }
        return "retryLater" !== Kw || ow || await bw(), {
          ...xw,
          outcome: Kw
        }
      };
      for (const {
          segmentId: Dw,
          landed: Mw,
          tail: Pw
        }
        of Ww.segments)
        if (!sw.has(Dw)) {
          if (null !== Mw && vw.videoSegments.push(Mw), null !== Pw) {
            const sw = await tw(ww, dw, {
              kind: "video",
              sequence: Pw.sequence,
              contentType: "video/mp4",
              bytes: () => ww.mux(Pw.header, Pw.chunks)
            });
            if ("retryLater" === sw) return await mw(sw);
            "refused" === sw ? Hw = !0 : (vw.videoSegments.push({
              sequence: Pw.sequence,
              ...Tw(Pw.header, Pw.chunks)
            }), xw.videoSegments++)
          }
          Cw.videoSegmentIds.push(Dw)
        } const Yw = [...Kw.telemetry].sort(((ww, dw) => ww.sequence - dw.sequence));
      for (const Dw of Yw) {
        const sw = Dw.landed ? "uploaded" : await tw(ww, dw, {
          kind: "telemetry",
          sequence: Dw.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Dw.bytes
        });
        if ("retryLater" === sw) return await mw(sw);
        Cw.telemetrySequences.push(Dw.sequence), "refused" !== sw ? (vw.telemetrySegments.push({
          sequence: Dw.sequence,
          startMs: Math.round(Dw.startMs),
          endMs: Math.round(Dw.endMs)
        }), xw.telemetrySegments++) : Hw = !0
      }
      const nw = [...Kw.dom].sort(((ww, dw) => ww.sequence - dw.sequence));
      for (const {
          sequence: Dw,
          chunk: Mw,
          bytes: Pw
        }
        of nw) {
        const sw = null === Pw ? "uploaded" : await tw(ww, dw, {
          kind: "dom",
          sequence: Dw,
          contentType: "application/octet-stream",
          bytes: async () => Pw
        });
        if ("retryLater" === sw) return await mw(sw);
        Cw.domSequences.push(Dw), ow.push({
          sequence: Dw,
          ...Mw
        }), "uploaded" === sw && xw.domSegments++
      }
      for (const {
          chunkIndex: Dw,
          sequence: Mw,
          text: Pw,
          last: yw
        }
        of Sw.tails) {
        let sw;
        const Kw = await tw(ww, dw, {
          kind: "dom",
          sequence: Mw,
          contentType: "application/octet-stream",
          bytes: async () => (sw = await ww.packDom(Pw), sw.bytes.buffer)
        });
        if ("retryLater" === Kw) return await mw(Kw);
        if (Cw.domTailChunks.push(Dw), "refused" === Kw) {
          Hw = !0;
          continue
        }
        const {
          bytes: vw,
          inflatedBytes: Ow
        } = sw, {
          startMs: Ww,
          endMs: Sw,
          summary: bw
        } = yw;
        ow.push({
          sequence: Mw,
          startMs: Ww,
          endMs: Sw,
          byteLength: vw.byteLength,
          summary: {
            ...bw,
            size: Ow
          }
        }), xw.domSegments++
      }
      const Vw = await async function(ww, dw, xw, sw) {
        var Kw;
        const ow = null === (Kw = dw.endpoints) || void 0 === Kw ? void 0 : Kw.timeline;
        let vw = 0;
        if (void 0 === ow || 0 === xw.timeline.length) return {
          outcome: "done",
          sentEvents: vw
        };
        const Ow = [...xw.timeline].sort(((ww, dw) => ww.event.timestampMs - dw.event.timestampMs)).map((ww => {
            let {
              event: dw
            } = ww;
            return dw
          })),
          Ww = (0, Dw.i)(dw.uploadToken, Ow, ow, ww.nowMs());
        for (const [Sw, Cw] of Ww.entries()) {
          if (!ww.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: vw
          };
          const dw = await ww.postTimeline(ow.url, {
            ...Cw,
            sentAtMs: ww.nowMs()
          });
          if ("retryLater" === dw) return {
            outcome: dw,
            sentEvents: vw
          };
          if ("refused" === dw) {
            for (const {
                uuid: ww
              }
              of Ww.slice(Sw).flatMap((ww => ww.events))) sw.timelineUuids.push(ww);
            return {
              outcome: "done",
              sentEvents: vw
            }
          }
          for (const {
              uuid: ww
            }
            of Cw.events) sw.timelineUuids.push(ww);
          "uploaded" === dw && (vw += Cw.events.length)
        }
        return {
          outcome: "done",
          sentEvents: vw
        }
      }(ww, dw, Kw, Cw);
      if (xw.timelineEvents = Vw.sentEvents, sw.size > 0 || "retryLater" === Vw.outcome) return await mw("retryLater");
      if (!Ow()) return Hw ? {
        ...xw,
        outcome: "refused"
      } : Vw.sentEvents > 0 ? {
        ...xw,
        outcome: "uploaded"
      } : xw;
      const Iw = await Mw(ww, dw, vw);
      return "retryLater" === Iw && await bw(), {
        ...xw,
        outcome: Iw
      }
    }
    var jw = xw(43300),
      hw = xw(43315);
    async function qw() {
      const ww = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!bw.b.supported || void 0 === ww) return;
      const dw = new bw.b,
        xw = new jw.b,
        Ww = new ow.e,
        Sw = await async function(ww) {
          const dw = [];
          for (const sw of await ww.store.listRecordings()) {
            let Kw = {
              recordingId: sw.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ww.withLock(sw.recordingId, (async () => {
                const dw = (await ww.store.listRecordings()).find((ww => {
                  let {
                    recordingId: dw
                  } = ww;
                  return dw === sw.recordingId
                }));
                if (void 0 !== dw) {
                  try {
                    Kw = await Aw(ww, dw)
                  } catch (xw) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${sw.recordingId}; forgetting it.`, xw), Kw = {
                      ...Kw,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Kw.outcome && await ww.store.deleteRecording(sw.recordingId)
                } else Kw = {
                  ...Kw,
                  outcome: "nothing"
                }
              }))
            } catch (xw) {
              console.warn(`Session replay couldn't forget ${sw.recordingId}'s journal.`, xw)
            }
            dw.push(Kw)
          }
          return dw
        }({
          store: dw,
          transportFor: ww => {
            var dw;
            return new hw.h((null !== (dw = ww.endpoints) && void 0 !== dw ? dw : (0, Ow.c)()).segmentUploadUrl, {
              relay: xw.for(ww)
            })
          },
          postManifest: (ww, dw) => {
            var xw;
            return (0, Hw.d)((null !== (xw = ww.endpoints) && void 0 !== xw ? xw : (0, Ow.c)()).manifestUrl, dw)
          },
          withLock: async (dw, xw) => {
            await ww.request((0, mw.u)(dw), {
              ifAvailable: !0
            }, (async ww => {
              null !== ww && await xw()
            }))
          },
          postTimeline: Dw.d,
          mux: Uw,
          packDom: ww => Ww.pack(ww).catch((() => (0, vw.c)(ww))),
          releaseJoined: Cw,
          nowMs: Date.now,
          lateUploadUntilMs: ww => {
            var dw;
            return null !== (dw = ww.lateUploadUntilMs) && void 0 !== dw ? dw : ww.expiresAtMs + sw.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Ww.close()
        }));
      for (const sw of Sw) "live" !== sw.outcome && console.info(`Session replay: ${sw.outcome} what an earlier page load left of ${sw.recordingId} (${sw.videoSegments} video, ${sw.telemetrySegments} telemetry, ${sw.domSegments} page recording, ${sw.timelineEvents} timeline events).`);
      0 === (await dw.listRecordings()).length && Kw.k.removeItem(mw.n)
    }
  },
  43374: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => Ow,
      i: () => vw
    });
    var sw = xw(43282),
      Kw = xw(1600);
    const ow = 3e4;

    function vw(ww, dw, xw, Kw) {
      const ow = (0, sw.h)(JSON.stringify({
          uploadToken: ww,
          sentAtMs: Kw,
          events: []
        })),
        vw = [];
      let Ow = [],
        Ww = ow;
      for (const Sw of dw) {
        const dw = (0, sw.h)(JSON.stringify(Sw)) + 1;
        Ow.length > 0 && (Ow.length >= xw.maxEvents || Ww + dw > xw.maxBodyBytes) && (vw.push({
          uploadToken: ww,
          sentAtMs: Kw,
          events: Ow
        }), Ow = [], Ww = ow), Ow.push(Sw), Ww += dw
      }
      return Ow.length > 0 && vw.push({
        uploadToken: ww,
        sentAtMs: Kw,
        events: Ow
      }), vw
    }
    async function Ow(ww) {
      if (!ww.ok) return {
        outcome: 408 === ww.status || 429 === ww.status || ww.status >= 500 ? "retryLater" : "dropped"
      };
      const dw = await ww.json();
      return "rejected" in dw ? {
        outcome: dw.retryable ? "retryLater" : "refused",
        reason: dw.reason
      } : {
        outcome: "sent"
      }
    }
    async function Ww(ww, dw, xw) {
      const sw = (0, Kw.q)(ow);
      try {
        const ow = await fetch(ww, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(dw),
            signal: void 0 === xw ? sw : (0, Kw.k)([sw, xw])
          }),
          {
            outcome: vw,
            reason: Ww
          } = await Ow(ow);
        return "refused" === vw || "dropped" === vw ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ww&&void 0!==Ww?Ww:ow.status}`), vw) : "sent" === vw ? "uploaded" : "retryLater"
      } catch (vw) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", vw), "retryLater"
      }
    }
  },
  43454: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);