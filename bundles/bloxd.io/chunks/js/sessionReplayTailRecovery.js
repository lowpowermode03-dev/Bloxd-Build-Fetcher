export const id = 74;
export const ids = [74];
export const modules = {
  42947: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      recoverReplayTails: () => Vt
    });
    var kt = Bt(42852),
      St = Bt(31),
      Nt = Bt(42831),
      gt = Bt(42812),
      Lt = Bt(42843),
      Yt = Bt(1487);
    const Dt = 35e3;
    async function dt(tt, rt, Bt) {
      const kt = {
          token: tt.token,
          sequence: rt
        },
        St = (0, Yt.t)(Dt),
        Nt = void 0 === Bt ? St : (0, Yt.l)([Bt, St]);
      let gt = !1;
      try {
        const rt = await fetch(tt.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(kt),
          signal: Nt
        });
        if (503 === rt.status) {
          const {
            reason: tt
          } = await rt.json();
          gt = "release_retrying" === tt || "shutting_down" === tt
        }
        if (!rt.ok) throw new Error(`HTTP ${rt.status}`);
        const Bt = await rt.json();
        return "stored" === Bt.outcome ? Bt.stored : null
      } catch (Lt) {
        if (Nt.aborted || gt) throw Lt;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${rt}; uploading it from the journal.`, Lt), null
      }
    }
    var xt = Bt(42868),
      nt = Bt(42914),
      Ut = Bt(7440),
      Mt = Bt(42943);
    var it = Bt(42873);
    async function Wt(tt, rt, Bt) {
      if (!tt.mayStartUpload()) return "retryLater";
      const {
        kind: kt,
        sequence: St,
        contentType: Nt
      } = Bt;
      let gt;
      try {
        gt = await Bt.bytes()
      } catch (Lt) {
        return console.warn(`Session replay couldn't mux late ${kt} segment ${St}; skipping it.`, Lt), "refused"
      }
      try {
        const Bt = tt.transportFor(rt),
          Lt = await Bt.requestPutUrl({
            uploadToken: rt.uploadToken,
            kind: kt,
            sequence: St,
            contentType: Nt,
            byteLength: gt.byteLength,
            late: !0
          });
        return "rejected" in Lt ? (console.warn(`Session replay late ${kt} segment ${St} refused: ${Lt.reason}`), Lt.retryable ? "retryLater" : "refused") : (await Bt.put(Lt.uploadUrl, gt, Nt, Lt.ifNoneMatch), "uploaded")
      } catch (Lt) {
        return console.warn(`Session replay late ${kt} segment ${St} upload failed; trying again later.`, Lt), "retryLater"
      }
    }
    async function ft(tt, rt, Bt) {
      var kt;
      const St = tt.nowMs(),
        Nt = (null !== (kt = Bt.domSegments) && void 0 !== kt ? kt : []).filter((tt => tt.endMs <= St));
      for (const gt of [...Bt.videoSegments, ...Bt.telemetrySegments, ...Nt]) Bt.endedAtMs = Math.max(Bt.endedAtMs, gt.endMs);
      for (const gt of (0, it.e)({
          uploadToken: rt.uploadToken,
          manifest: Bt,
          creatorGrants: [],
          late: !0
        })) {
        const Bt = await tt.postManifest(rt, gt);
        if ("uploaded" !== Bt) return Bt
      }
      return "uploaded"
    }
    var Kt = Bt(42949),
      Zt = Bt(42970),
      Xt = Bt(43020),
      Qt = Bt(43041),
      wt = Bt(43032);
    class ht {
      constructor(tt, rt, Bt, kt, St) {
        this.frameDurationS = Bt, this.onFragment = St, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = rt, this.lastTimestampUs = rt;
        const Nt = tt => {
          this.boxes.push(tt)
        };
        this.output = new Kt.d({
          format: new Zt.k({
            fastStart: "fragmented",
            minimumFragmentDuration: kt,
            onFtyp: Nt,
            onMoov: Nt,
            onMoof: Nt,
            onMdat: tt => {
              Nt(tt), this.fragmentDone()
            }
          }),
          target: new Xt.h
        }), this.source = new Qt.i(tt), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(tt, rt) {
        const Bt = new Uint8Array(tt.byteLength);
        tt.copyTo(Bt), this.addData(Bt, tt.type, tt.timestamp, rt)
      }
      addData(tt, rt, Bt, kt) {
        const St = new wt.c(tt, rt, (Bt - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Nt = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Bt), this.pending = this.pending.then((() => (this.addingTimestampUs = Bt, this.source.add(St, Nt ? {
          decoderConfig: kt
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var tt;
        const rt = Ot(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: rt,
          endUs: null !== (tt = this.addingTimestampUs) && void 0 !== tt ? tt : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Ot(tt) {
      const rt = new Uint8Array(tt.reduce(((tt, rt) => tt + rt.byteLength), 0));
      let Bt = 0;
      for (const kt of tt) rt.set(kt, Bt), Bt += kt.byteLength;
      return rt
    }
    Bt(42835);

    function jt(tt, rt, Bt, kt) {
      const St = tt / 1e3 + Bt;
      return {
        startMs: St,
        endMs: St + rt / 1e3 + 1e3 / kt
      }
    }
    const Pt = 2,
      ct = 18e5;

    function bt(tt, rt) {
      const Bt = rt[rt.length - 1].timestampUs - tt.firstTimestampUs,
        {
          startMs: kt,
          endMs: St
        } = jt(tt.firstTimestampUs, Bt, tt.epochOffsetMs, tt.fps);
      return {
        startMs: Math.round(kt),
        endMs: Math.round(St),
        width: tt.width,
        height: tt.height,
        codec: tt.codec
      }
    }
    async function mt(tt, rt) {
      const Bt = [],
        kt = new ht(tt.containerCodec, tt.firstTimestampUs, 1 / tt.fps, Pt, (tt => {
          let {
            bytes: rt
          } = tt;
          Bt.push(rt)
        }));
      for (const St of rt) kt.addData(St.data, St.key ? "key" : "delta", St.timestampUs, tt.decoderConfig);
      return await kt.finish(), Ot(Bt).buffer
    }

    function yt(tt, rt, Bt) {
      var kt;
      const St = null === (kt = tt.videoProgress) || void 0 === kt ? void 0 : kt.find((tt => tt.segmentId === rt));
      return void 0 !== St && (null === Bt || St.partsLanded > Bt.partsLanded) ? St : Bt
    }
    const Ft = 6e5;
    async function pt(tt, rt) {
      const Bt = {
        recordingId: rt.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (tt.nowMs() > tt.lateUploadUntilMs(rt) - Ft) return {
        ...Bt,
        outcome: "expired"
      };
      const kt = new Set;
      let St;
      try {
        St = await async function(tt, rt, Bt, kt) {
          const {
            partJoiner: St
          } = rt;
          if (void 0 === St) return Bt;
          const Nt = tt.nowMs() > rt.manifest.endedAtMs + ct,
            gt = new Map;
          for (const {
              header: Yt,
              sequence: Dt,
              progress: dt
            }
            of Bt.video)
            if (null !== Dt && null === yt(rt, Yt.segmentId, dt)) {
              let rt;
              try {
                rt = await tt.releaseJoined(St, Dt)
              } catch (Lt) {
                if (!Nt) {
                  kt.add(Yt.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Dt} in time; uploading it from the journal.`, Lt), rt = null
              }
              null !== rt && gt.set(Yt.segmentId, rt)
            } return {
            ...Bt,
            joined: gt
          }
        }(tt, rt, await tt.store.read(rt), kt)
      } catch (Qt) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${rt.recordingId}; trying again later.`, Qt), {
          ...Bt,
          outcome: "retryLater"
        }
      }
      const Nt = [],
        gt = {
          ...rt.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...St.dom.length + St.domTails.length > 0 ? {
            domSegments: Nt
          } : {}
        },
        Lt = () => gt.videoSegments.length + gt.telemetrySegments.length + Nt.length > 0,
        Yt = function(tt, rt) {
          let Bt = tt.video.reduce(((tt, rt) => {
            let {
              sequence: Bt
            } = rt;
            return null === Bt ? tt : Math.max(tt, Bt + 1)
          }), rt.nextVideoSequence);
          return {
            segments: [...tt.video].sort(((tt, rt) => tt.header.segmentId - rt.header.segmentId)).map((kt => {
              var St, Nt, gt;
              let {
                header: Lt,
                sequence: Yt,
                progress: Dt,
                chunks: dt
              } = kt;
              const xt = yt(rt, Lt.segmentId, Dt),
                nt = null === (St = tt.joined) || void 0 === St ? void 0 : St.get(Lt.segmentId),
                Ut = null !== Yt && void 0 !== nt ? {
                  sequence: Yt,
                  ...nt.meta
                } : null !== Yt && null !== xt ? {
                  sequence: Yt,
                  ...xt.meta,
                  startMs: Math.round(xt.meta.startMs),
                  endMs: Math.round(xt.meta.endMs),
                  parts: xt.partsLanded
                } : null,
                Mt = null !== (Nt = null !== (gt = null === nt || void 0 === nt ? void 0 : nt.completeUntilUs) && void 0 !== gt ? gt : null === xt || void 0 === xt ? void 0 : xt.completeUntilUs) && void 0 !== Nt ? Nt : null,
                it = function(tt) {
                  const rt = [...tt].sort(((tt, rt) => tt.index - rt.index)),
                    Bt = [];
                  for (const kt of rt) {
                    if (0 === Bt.length ? !kt.key : kt.index !== Bt[0].index + Bt.length) break;
                    Bt.push(kt)
                  }
                  return Bt
                }(null === Mt ? dt : dt.filter((tt => tt.timestampUs >= Mt))),
                Wt = 0 === it.length ? null : {
                  sequence: Bt++,
                  header: {
                    ...Lt,
                    firstTimestampUs: it[0].timestampUs
                  },
                  chunks: it
                };
              return {
                segmentId: Lt.segmentId,
                landed: Ut,
                tail: Wt
              }
            })),
            nextSequence: Bt
          }
        }(St, rt),
        Dt = function(tt, rt) {
          var Bt;
          let kt = tt.dom.reduce(((tt, rt) => {
            let {
              sequence: Bt
            } = rt;
            return Math.max(tt, Bt + 1)
          }), null !== (Bt = rt.nextDomSequence) && void 0 !== Bt ? Bt : 0);
          const St = [...tt.domTails].sort(((tt, rt) => tt.chunkIndex - rt.chunkIndex || tt.fromChar - rt.fromChar)),
            Nt = [];
          for (const gt of St) {
            const tt = Nt[Nt.length - 1],
              rt = (null === tt || void 0 === tt ? void 0 : tt.chunkIndex) === gt.chunkIndex;
            gt.fromChar === (rt ? tt.text.length : 0) && (rt ? (tt.text += gt.text, tt.last = gt) : Nt.push({
              chunkIndex: gt.chunkIndex,
              sequence: kt++,
              text: gt.text,
              last: gt
            }))
          }
          return {
            tails: Nt,
            nextSequence: kt
          }
        }(St, rt),
        dt = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let xt = !1;
      const nt = async () => {
        if (0 !== dt.timelineUuids.length) try {
          await tt.store.forgetSent(rt, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: dt.timelineUuids
          })
        } catch (Qt) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${rt.recordingId} from its journal.`, Qt)
        }
      }, Ut = async St => {
        let Nt = !1;
        if (Lt()) {
          const Lt = await ft(tt, rt, gt);
          if ("retryLater" === St && "uploaded" === Lt) {
            Nt = !0;
            try {
              var xt;
              const Bt = Dt.tails.find((tt => {
                  let {
                    chunkIndex: rt
                  } = tt;
                  return !dt.domTailChunks.includes(rt)
                })),
                kt = null !== (xt = null === Bt || void 0 === Bt ? void 0 : Bt.sequence) && void 0 !== xt ? xt : Dt.nextSequence;
              await tt.store.forgetSent({
                ...rt,
                nextVideoSequence: Yt.nextSequence,
                nextDomSequence: kt
              }, dt)
            } catch (Qt) {
              console.warn(`Session replay couldn't drop what it sent of ${rt.recordingId} from its journal.`, Qt)
            }
          }
          if ("refused" === Lt && kt.size > 0) return {
            ...Bt,
            outcome: "refused"
          }
        }
        return "retryLater" !== St || Nt || await nt(), {
          ...Bt,
          outcome: St
        }
      };
      for (const {
          segmentId: Mt,
          landed: ft,
          tail: wt
        }
        of Yt.segments)
        if (!kt.has(Mt)) {
          if (null !== ft && gt.videoSegments.push(ft), null !== wt) {
            const kt = await Wt(tt, rt, {
              kind: "video",
              sequence: wt.sequence,
              contentType: "video/mp4",
              bytes: () => tt.mux(wt.header, wt.chunks)
            });
            if ("retryLater" === kt) return await Ut(kt);
            "refused" === kt ? xt = !0 : (gt.videoSegments.push({
              sequence: wt.sequence,
              ...bt(wt.header, wt.chunks)
            }), Bt.videoSegments++)
          }
          dt.videoSegmentIds.push(Mt)
        } const it = [...St.telemetry].sort(((tt, rt) => tt.sequence - rt.sequence));
      for (const Mt of it) {
        const kt = Mt.landed ? "uploaded" : await Wt(tt, rt, {
          kind: "telemetry",
          sequence: Mt.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Mt.bytes
        });
        if ("retryLater" === kt) return await Ut(kt);
        dt.telemetrySequences.push(Mt.sequence), "refused" !== kt ? (gt.telemetrySegments.push({
          sequence: Mt.sequence,
          startMs: Math.round(Mt.startMs),
          endMs: Math.round(Mt.endMs)
        }), Bt.telemetrySegments++) : xt = !0
      }
      const Kt = [...St.dom].sort(((tt, rt) => tt.sequence - rt.sequence));
      for (const {
          sequence: Mt,
          chunk: ft,
          bytes: wt
        }
        of Kt) {
        const kt = null === wt ? "uploaded" : await Wt(tt, rt, {
          kind: "dom",
          sequence: Mt,
          contentType: "application/octet-stream",
          bytes: async () => wt
        });
        if ("retryLater" === kt) return await Ut(kt);
        dt.domSequences.push(Mt), Nt.push({
          sequence: Mt,
          ...ft
        }), "uploaded" === kt && Bt.domSegments++
      }
      for (const {
          chunkIndex: Mt,
          sequence: ft,
          text: wt,
          last: ht
        }
        of Dt.tails) {
        let kt;
        const St = await Wt(tt, rt, {
          kind: "dom",
          sequence: ft,
          contentType: "application/octet-stream",
          bytes: async () => (kt = await tt.packDom(wt), kt.bytes.buffer)
        });
        if ("retryLater" === St) return await Ut(St);
        if (dt.domTailChunks.push(Mt), "refused" === St) {
          xt = !0;
          continue
        }
        const {
          bytes: gt,
          inflatedBytes: Lt
        } = kt, {
          startMs: Yt,
          endMs: Dt,
          summary: nt
        } = ht;
        Nt.push({
          sequence: ft,
          startMs: Yt,
          endMs: Dt,
          byteLength: gt.byteLength,
          summary: {
            ...nt,
            size: Lt
          }
        }), Bt.domSegments++
      }
      const Zt = await async function(tt, rt, Bt, kt) {
        var St;
        const Nt = null === (St = rt.endpoints) || void 0 === St ? void 0 : St.timeline;
        let gt = 0;
        if (void 0 === Nt || 0 === Bt.timeline.length) return {
          outcome: "done",
          sentEvents: gt
        };
        const Lt = [...Bt.timeline].sort(((tt, rt) => tt.event.timestampMs - rt.event.timestampMs)).map((tt => {
            let {
              event: rt
            } = tt;
            return rt
          })),
          Yt = (0, Mt.h)(rt.uploadToken, Lt, Nt, tt.nowMs());
        for (const [Dt, dt] of Yt.entries()) {
          if (!tt.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: gt
          };
          const rt = await tt.postTimeline(Nt.url, {
            ...dt,
            sentAtMs: tt.nowMs()
          });
          if ("retryLater" === rt) return {
            outcome: rt,
            sentEvents: gt
          };
          if ("refused" === rt) {
            for (const {
                uuid: tt
              }
              of Yt.slice(Dt).flatMap((tt => tt.events))) kt.timelineUuids.push(tt);
            return {
              outcome: "done",
              sentEvents: gt
            }
          }
          for (const {
              uuid: tt
            }
            of dt.events) kt.timelineUuids.push(tt);
          "uploaded" === rt && (gt += dt.events.length)
        }
        return {
          outcome: "done",
          sentEvents: gt
        }
      }(tt, rt, St, dt);
      if (Bt.timelineEvents = Zt.sentEvents, kt.size > 0 || "retryLater" === Zt.outcome) return await Ut("retryLater");
      if (!Lt()) return xt ? {
        ...Bt,
        outcome: "refused"
      } : Zt.sentEvents > 0 ? {
        ...Bt,
        outcome: "uploaded"
      } : Bt;
      const Xt = await ft(tt, rt, gt);
      return "retryLater" === Xt && await nt(), {
        ...Bt,
        outcome: Xt
      }
    }
    var st = Bt(42876),
      Ct = Bt(42893);
    async function Vt() {
      const tt = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!nt.d.supported || void 0 === tt) return;
      const rt = new nt.d,
        Bt = new st.c,
        Yt = new Nt.c,
        Dt = await async function(tt) {
          const rt = [];
          for (const kt of await tt.store.listRecordings()) {
            let St = {
              recordingId: kt.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await tt.withLock(kt.recordingId, (async () => {
                const rt = (await tt.store.listRecordings()).find((tt => {
                  let {
                    recordingId: rt
                  } = tt;
                  return rt === kt.recordingId
                }));
                if (void 0 !== rt) {
                  try {
                    St = await pt(tt, rt)
                  } catch (Bt) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${kt.recordingId}; forgetting it.`, Bt), St = {
                      ...St,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== St.outcome && await tt.store.deleteRecording(kt.recordingId)
                } else St = {
                  ...St,
                  outcome: "nothing"
                }
              }))
            } catch (Bt) {
              console.warn(`Session replay couldn't forget ${kt.recordingId}'s journal.`, Bt)
            }
            rt.push(St)
          }
          return rt
        }({
          store: rt,
          transportFor: tt => {
            var rt;
            return new Ct.f((null !== (rt = tt.endpoints) && void 0 !== rt ? rt : (0, Lt.c)()).segmentUploadUrl, {
              relay: Bt.for(tt)
            })
          },
          postManifest: (tt, rt) => {
            var Bt;
            return (0, xt.c)((null !== (Bt = tt.endpoints) && void 0 !== Bt ? Bt : (0, Lt.c)()).manifestUrl, rt)
          },
          withLock: async (rt, Bt) => {
            await tt.request((0, Ut.w)(rt), {
              ifAvailable: !0
            }, (async tt => {
              null !== tt && await Bt()
            }))
          },
          postTimeline: Mt.b,
          mux: mt,
          packDom: tt => Yt.pack(tt).catch((() => (0, gt.b)(tt))),
          releaseJoined: dt,
          nowMs: Date.now,
          lateUploadUntilMs: tt => {
            var rt;
            return null !== (rt = tt.lateUploadUntilMs) && void 0 !== rt ? rt : tt.expiresAtMs + kt.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Yt.close()
        }));
      for (const kt of Dt) "live" !== kt.outcome && console.info(`Session replay: ${kt.outcome} what an earlier page load left of ${kt.recordingId} (${kt.videoSegments} video, ${kt.telemetrySegments} telemetry, ${kt.domSegments} page recording, ${kt.timelineEvents} timeline events).`);
      0 === (await rt.listRecordings()).length && St.i.removeItem(Ut.n)
    }
  },
  42943: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      d: () => Lt,
      h: () => gt
    });
    var kt = Bt(42864),
      St = Bt(1487);
    const Nt = 3e4;

    function gt(tt, rt, Bt, St) {
      const Nt = (0, kt.i)(JSON.stringify({
          uploadToken: tt,
          sentAtMs: St,
          events: []
        })),
        gt = [];
      let Lt = [],
        Yt = Nt;
      for (const Dt of rt) {
        const rt = (0, kt.i)(JSON.stringify(Dt)) + 1;
        Lt.length > 0 && (Lt.length >= Bt.maxEvents || Yt + rt > Bt.maxBodyBytes) && (gt.push({
          uploadToken: tt,
          sentAtMs: St,
          events: Lt
        }), Lt = [], Yt = Nt), Lt.push(Dt), Yt += rt
      }
      return Lt.length > 0 && gt.push({
        uploadToken: tt,
        sentAtMs: St,
        events: Lt
      }), gt
    }
    async function Lt(tt) {
      if (!tt.ok) return {
        outcome: 408 === tt.status || 429 === tt.status || tt.status >= 500 ? "retryLater" : "dropped"
      };
      const rt = await tt.json();
      return "rejected" in rt ? {
        outcome: rt.retryable ? "retryLater" : "refused",
        reason: rt.reason
      } : {
        outcome: "sent"
      }
    }
    async function Yt(tt, rt, Bt) {
      const kt = (0, St.t)(Nt);
      try {
        const Nt = await fetch(tt, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(rt),
            signal: void 0 === Bt ? kt : (0, St.l)([kt, Bt])
          }),
          {
            outcome: gt,
            reason: Yt
          } = await Lt(Nt);
        return "refused" === gt || "dropped" === gt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Yt&&void 0!==Yt?Yt:Nt.status}`), gt) : "sent" === gt ? "uploaded" : "retryLater"
      } catch (gt) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", gt), "retryLater"
      }
    }
  },
  43023: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);