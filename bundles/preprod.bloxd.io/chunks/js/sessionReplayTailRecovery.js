export const id = 73;
export const ids = [73];
export const modules = {
  42894: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      recoverReplayTails: () => Yk
    });
    var Qk = Gk(42811),
      hk = Gk(39),
      ck = Gk(42794),
      xk = Gk(42774),
      Hk = Gk(42804),
      Jk = Gk(1450);
    const dk = 35e3;
    async function Zk(kk, mk, Gk) {
      const Qk = {
          token: kk.token,
          sequence: mk
        },
        hk = (0, Jk.A)(dk),
        ck = void 0 === Gk ? hk : (0, Jk.q)([Gk, hk]);
      let xk = !1;
      try {
        const mk = await fetch(kk.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Qk),
          signal: ck
        });
        if (503 === mk.status) {
          const {
            reason: kk
          } = await mk.json();
          xk = "release_retrying" === kk || "shutting_down" === kk
        }
        if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
        const Gk = await mk.json();
        return "stored" === Gk.outcome ? Gk.stored : null
      } catch (Hk) {
        if (ck.aborted || xk) throw Hk;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${mk}; uploading it from the journal.`, Hk), null
      }
    }
    var jk = Gk(42825),
      Mk = Gk(42862),
      nk = Gk(7258),
      ek = Gk(42887);
    var Xk = Gk(42827);
    async function Uk(kk, mk, Gk) {
      if (!kk.mayStartUpload()) return "retryLater";
      const {
        kind: Qk,
        sequence: hk,
        contentType: ck
      } = Gk;
      let xk;
      try {
        xk = await Gk.bytes()
      } catch (Hk) {
        return console.warn(`Session replay couldn't mux late ${Qk} segment ${hk}; skipping it.`, Hk), "refused"
      }
      try {
        const Gk = kk.transportFor(mk),
          Hk = await Gk.requestPutUrl({
            uploadToken: mk.uploadToken,
            kind: Qk,
            sequence: hk,
            contentType: ck,
            byteLength: xk.byteLength,
            late: !0
          });
        return "rejected" in Hk ? (console.warn(`Session replay late ${Qk} segment ${hk} refused: ${Hk.reason}`), Hk.retryable ? "retryLater" : "refused") : (await Gk.put(Hk.uploadUrl, xk, ck, Hk.ifNoneMatch), "uploaded")
      } catch (Hk) {
        return console.warn(`Session replay late ${Qk} segment ${hk} upload failed; trying again later.`, Hk), "retryLater"
      }
    }
    async function gk(kk, mk, Gk) {
      var Qk;
      const hk = kk.nowMs(),
        ck = (null !== (Qk = Gk.domSegments) && void 0 !== Qk ? Qk : []).filter((kk => kk.endMs <= hk));
      for (const xk of [...Gk.videoSegments, ...Gk.telemetrySegments, ...ck]) Gk.endedAtMs = Math.max(Gk.endedAtMs, xk.endMs);
      for (const xk of (0, Xk.e)({
          uploadToken: mk.uploadToken,
          manifest: Gk,
          creatorGrants: [],
          late: !0
        })) {
        const Gk = await kk.postManifest(mk, xk);
        if ("uploaded" !== Gk) return Gk
      }
      return "uploaded"
    }
    var lk = Gk(42896),
      pk = Gk(42912),
      qk = Gk(42971),
      Ck = Gk(43001),
      Rk = Gk(42984);
    class Pk {
      constructor(kk, mk, Gk, Qk, hk) {
        this.frameDurationS = Gk, this.onFragment = hk, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = mk, this.lastTimestampUs = mk;
        const ck = kk => {
          this.boxes.push(kk)
        };
        this.output = new lk.e({
          format: new pk.h({
            fastStart: "fragmented",
            minimumFragmentDuration: Qk,
            onFtyp: ck,
            onMoov: ck,
            onMoof: ck,
            onMdat: kk => {
              ck(kk), this.fragmentDone()
            }
          }),
          target: new qk.f
        }), this.source = new Ck.g(kk), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(kk, mk) {
        const Gk = new Uint8Array(kk.byteLength);
        kk.copyTo(Gk), this.addData(Gk, kk.type, kk.timestamp, mk)
      }
      addData(kk, mk, Gk, Qk) {
        const hk = new Rk.d(kk, mk, (Gk - this.firstTimestampUs) / 1e6, this.frameDurationS),
          ck = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Gk), this.pending = this.pending.then((() => (this.addingTimestampUs = Gk, this.source.add(hk, ck ? {
          decoderConfig: Qk
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var kk;
        const mk = Lk(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: mk,
          endUs: null !== (kk = this.addingTimestampUs) && void 0 !== kk ? kk : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Lk(kk) {
      const mk = new Uint8Array(kk.reduce(((kk, mk) => kk + mk.byteLength), 0));
      let Gk = 0;
      for (const Qk of kk) mk.set(Qk, Gk), Gk += Qk.byteLength;
      return mk
    }
    Gk(42802);

    function ik(kk, mk, Gk, Qk) {
      const hk = kk / 1e3 + Gk;
      return {
        startMs: hk,
        endMs: hk + mk / 1e3 + 1e3 / Qk
      }
    }
    const Ik = 2,
      Tk = 18e5;

    function vk(kk, mk) {
      const Gk = mk[mk.length - 1].timestampUs - kk.firstTimestampUs,
        {
          startMs: Qk,
          endMs: hk
        } = ik(kk.firstTimestampUs, Gk, kk.epochOffsetMs, kk.fps);
      return {
        startMs: Math.round(Qk),
        endMs: Math.round(hk),
        width: kk.width,
        height: kk.height,
        codec: kk.codec
      }
    }
    async function Sk(kk, mk) {
      const Gk = [],
        Qk = new Pk(kk.containerCodec, kk.firstTimestampUs, 1 / kk.fps, Ik, (kk => {
          let {
            bytes: mk
          } = kk;
          Gk.push(mk)
        }));
      for (const hk of mk) Qk.addData(hk.data, hk.key ? "key" : "delta", hk.timestampUs, kk.decoderConfig);
      return await Qk.finish(), Lk(Gk).buffer
    }

    function uk(kk, mk, Gk) {
      var Qk;
      const hk = null === (Qk = kk.videoProgress) || void 0 === Qk ? void 0 : Qk.find((kk => kk.segmentId === mk));
      return void 0 !== hk && (null === Gk || hk.partsLanded > Gk.partsLanded) ? hk : Gk
    }
    const Dk = 6e5;
    async function ak(kk, mk) {
      const Gk = {
        recordingId: mk.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (kk.nowMs() > kk.lateUploadUntilMs(mk) - Dk) return {
        ...Gk,
        outcome: "expired"
      };
      const Qk = new Set;
      let hk;
      try {
        hk = await async function(kk, mk, Gk, Qk) {
          const {
            partJoiner: hk
          } = mk;
          if (void 0 === hk) return Gk;
          const ck = kk.nowMs() > mk.manifest.endedAtMs + Tk,
            xk = new Map;
          for (const {
              header: Jk,
              sequence: dk,
              progress: Zk
            }
            of Gk.video)
            if (null !== dk && null === uk(mk, Jk.segmentId, Zk)) {
              let mk;
              try {
                mk = await kk.releaseJoined(hk, dk)
              } catch (Hk) {
                if (!ck) {
                  Qk.add(Jk.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${dk} in time; uploading it from the journal.`, Hk), mk = null
              }
              null !== mk && xk.set(Jk.segmentId, mk)
            } return {
            ...Gk,
            joined: xk
          }
        }(kk, mk, await kk.store.read(mk), Qk)
      } catch (Ck) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${mk.recordingId}; trying again later.`, Ck), {
          ...Gk,
          outcome: "retryLater"
        }
      }
      const ck = [],
        xk = {
          ...mk.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...hk.dom.length + hk.domTails.length > 0 ? {
            domSegments: ck
          } : {}
        },
        Hk = () => xk.videoSegments.length + xk.telemetrySegments.length + ck.length > 0,
        Jk = function(kk, mk) {
          let Gk = kk.video.reduce(((kk, mk) => {
            let {
              sequence: Gk
            } = mk;
            return null === Gk ? kk : Math.max(kk, Gk + 1)
          }), mk.nextVideoSequence);
          return {
            segments: [...kk.video].sort(((kk, mk) => kk.header.segmentId - mk.header.segmentId)).map((Qk => {
              var hk, ck, xk;
              let {
                header: Hk,
                sequence: Jk,
                progress: dk,
                chunks: Zk
              } = Qk;
              const jk = uk(mk, Hk.segmentId, dk),
                Mk = null === (hk = kk.joined) || void 0 === hk ? void 0 : hk.get(Hk.segmentId),
                nk = null !== Jk && void 0 !== Mk ? {
                  sequence: Jk,
                  ...Mk.meta
                } : null !== Jk && null !== jk ? {
                  sequence: Jk,
                  ...jk.meta,
                  startMs: Math.round(jk.meta.startMs),
                  endMs: Math.round(jk.meta.endMs),
                  parts: jk.partsLanded
                } : null,
                ek = null !== (ck = null !== (xk = null === Mk || void 0 === Mk ? void 0 : Mk.completeUntilUs) && void 0 !== xk ? xk : null === jk || void 0 === jk ? void 0 : jk.completeUntilUs) && void 0 !== ck ? ck : null,
                Xk = function(kk) {
                  const mk = [...kk].sort(((kk, mk) => kk.index - mk.index)),
                    Gk = [];
                  for (const Qk of mk) {
                    if (0 === Gk.length ? !Qk.key : Qk.index !== Gk[0].index + Gk.length) break;
                    Gk.push(Qk)
                  }
                  return Gk
                }(null === ek ? Zk : Zk.filter((kk => kk.timestampUs >= ek))),
                Uk = 0 === Xk.length ? null : {
                  sequence: Gk++,
                  header: {
                    ...Hk,
                    firstTimestampUs: Xk[0].timestampUs
                  },
                  chunks: Xk
                };
              return {
                segmentId: Hk.segmentId,
                landed: nk,
                tail: Uk
              }
            })),
            nextSequence: Gk
          }
        }(hk, mk),
        dk = function(kk, mk) {
          var Gk;
          let Qk = kk.dom.reduce(((kk, mk) => {
            let {
              sequence: Gk
            } = mk;
            return Math.max(kk, Gk + 1)
          }), null !== (Gk = mk.nextDomSequence) && void 0 !== Gk ? Gk : 0);
          const hk = [...kk.domTails].sort(((kk, mk) => kk.chunkIndex - mk.chunkIndex || kk.fromChar - mk.fromChar)),
            ck = [];
          for (const xk of hk) {
            const kk = ck[ck.length - 1],
              mk = (null === kk || void 0 === kk ? void 0 : kk.chunkIndex) === xk.chunkIndex;
            xk.fromChar === (mk ? kk.text.length : 0) && (mk ? (kk.text += xk.text, kk.last = xk) : ck.push({
              chunkIndex: xk.chunkIndex,
              sequence: Qk++,
              text: xk.text,
              last: xk
            }))
          }
          return {
            tails: ck,
            nextSequence: Qk
          }
        }(hk, mk),
        Zk = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let jk = !1;
      const Mk = async () => {
        if (0 !== Zk.timelineUuids.length) try {
          await kk.store.forgetSent(mk, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Zk.timelineUuids
          })
        } catch (Ck) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${mk.recordingId} from its journal.`, Ck)
        }
      }, nk = async hk => {
        let ck = !1;
        if (Hk()) {
          const Hk = await gk(kk, mk, xk);
          if ("retryLater" === hk && "uploaded" === Hk) {
            ck = !0;
            try {
              var jk;
              const Gk = dk.tails.find((kk => {
                  let {
                    chunkIndex: mk
                  } = kk;
                  return !Zk.domTailChunks.includes(mk)
                })),
                Qk = null !== (jk = null === Gk || void 0 === Gk ? void 0 : Gk.sequence) && void 0 !== jk ? jk : dk.nextSequence;
              await kk.store.forgetSent({
                ...mk,
                nextVideoSequence: Jk.nextSequence,
                nextDomSequence: Qk
              }, Zk)
            } catch (Ck) {
              console.warn(`Session replay couldn't drop what it sent of ${mk.recordingId} from its journal.`, Ck)
            }
          }
          if ("refused" === Hk && Qk.size > 0) return {
            ...Gk,
            outcome: "refused"
          }
        }
        return "retryLater" !== hk || ck || await Mk(), {
          ...Gk,
          outcome: hk
        }
      };
      for (const {
          segmentId: ek,
          landed: gk,
          tail: Rk
        }
        of Jk.segments)
        if (!Qk.has(ek)) {
          if (null !== gk && xk.videoSegments.push(gk), null !== Rk) {
            const Qk = await Uk(kk, mk, {
              kind: "video",
              sequence: Rk.sequence,
              contentType: "video/mp4",
              bytes: () => kk.mux(Rk.header, Rk.chunks)
            });
            if ("retryLater" === Qk) return await nk(Qk);
            "refused" === Qk ? jk = !0 : (xk.videoSegments.push({
              sequence: Rk.sequence,
              ...vk(Rk.header, Rk.chunks)
            }), Gk.videoSegments++)
          }
          Zk.videoSegmentIds.push(ek)
        } const Xk = [...hk.telemetry].sort(((kk, mk) => kk.sequence - mk.sequence));
      for (const ek of Xk) {
        const Qk = ek.landed ? "uploaded" : await Uk(kk, mk, {
          kind: "telemetry",
          sequence: ek.sequence,
          contentType: "application/octet-stream",
          bytes: async () => ek.bytes
        });
        if ("retryLater" === Qk) return await nk(Qk);
        Zk.telemetrySequences.push(ek.sequence), "refused" !== Qk ? (xk.telemetrySegments.push({
          sequence: ek.sequence,
          startMs: Math.round(ek.startMs),
          endMs: Math.round(ek.endMs)
        }), Gk.telemetrySegments++) : jk = !0
      }
      const lk = [...hk.dom].sort(((kk, mk) => kk.sequence - mk.sequence));
      for (const {
          sequence: ek,
          chunk: gk,
          bytes: Rk
        }
        of lk) {
        const Qk = null === Rk ? "uploaded" : await Uk(kk, mk, {
          kind: "dom",
          sequence: ek,
          contentType: "application/octet-stream",
          bytes: async () => Rk
        });
        if ("retryLater" === Qk) return await nk(Qk);
        Zk.domSequences.push(ek), ck.push({
          sequence: ek,
          ...gk
        }), "uploaded" === Qk && Gk.domSegments++
      }
      for (const {
          chunkIndex: ek,
          sequence: gk,
          text: Rk,
          last: Pk
        }
        of dk.tails) {
        let Qk;
        const hk = await Uk(kk, mk, {
          kind: "dom",
          sequence: gk,
          contentType: "application/octet-stream",
          bytes: async () => (Qk = await kk.packDom(Rk), Qk.bytes.buffer)
        });
        if ("retryLater" === hk) return await nk(hk);
        if (Zk.domTailChunks.push(ek), "refused" === hk) {
          jk = !0;
          continue
        }
        const {
          bytes: xk,
          inflatedBytes: Hk
        } = Qk, {
          startMs: Jk,
          endMs: dk,
          summary: Mk
        } = Pk;
        ck.push({
          sequence: gk,
          startMs: Jk,
          endMs: dk,
          byteLength: xk.byteLength,
          summary: {
            ...Mk,
            size: Hk
          }
        }), Gk.domSegments++
      }
      const pk = await async function(kk, mk, Gk, Qk) {
        var hk;
        const ck = null === (hk = mk.endpoints) || void 0 === hk ? void 0 : hk.timeline;
        let xk = 0;
        if (void 0 === ck || 0 === Gk.timeline.length) return {
          outcome: "done",
          sentEvents: xk
        };
        const Hk = [...Gk.timeline].sort(((kk, mk) => kk.event.timestampMs - mk.event.timestampMs)).map((kk => {
            let {
              event: mk
            } = kk;
            return mk
          })),
          Jk = (0, ek.j)(mk.uploadToken, Hk, ck, kk.nowMs());
        for (const [dk, Zk] of Jk.entries()) {
          if (!kk.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: xk
          };
          const mk = await kk.postTimeline(ck.url, {
            ...Zk,
            sentAtMs: kk.nowMs()
          });
          if ("retryLater" === mk) return {
            outcome: mk,
            sentEvents: xk
          };
          if ("refused" === mk) {
            for (const {
                uuid: kk
              }
              of Jk.slice(dk).flatMap((kk => kk.events))) Qk.timelineUuids.push(kk);
            return {
              outcome: "done",
              sentEvents: xk
            }
          }
          for (const {
              uuid: kk
            }
            of Zk.events) Qk.timelineUuids.push(kk);
          "uploaded" === mk && (xk += Zk.events.length)
        }
        return {
          outcome: "done",
          sentEvents: xk
        }
      }(kk, mk, hk, Zk);
      if (Gk.timelineEvents = pk.sentEvents, Qk.size > 0 || "retryLater" === pk.outcome) return await nk("retryLater");
      if (!Hk()) return jk ? {
        ...Gk,
        outcome: "refused"
      } : pk.sentEvents > 0 ? {
        ...Gk,
        outcome: "uploaded"
      } : Gk;
      const qk = await gk(kk, mk, xk);
      return "retryLater" === qk && await Mk(), {
        ...Gk,
        outcome: qk
      }
    }
    var wk = Gk(42829),
      Ek = Gk(42843);
    async function Yk() {
      const kk = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Mk.b.supported || void 0 === kk) return;
      const mk = new Mk.b,
        Gk = new wk.c,
        Jk = new ck.e,
        dk = await async function(kk) {
          const mk = [];
          for (const Qk of await kk.store.listRecordings()) {
            let hk = {
              recordingId: Qk.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await kk.withLock(Qk.recordingId, (async () => {
                const mk = (await kk.store.listRecordings()).find((kk => {
                  let {
                    recordingId: mk
                  } = kk;
                  return mk === Qk.recordingId
                }));
                if (void 0 !== mk) {
                  try {
                    hk = await ak(kk, mk)
                  } catch (Gk) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Qk.recordingId}; forgetting it.`, Gk), hk = {
                      ...hk,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== hk.outcome && await kk.store.deleteRecording(Qk.recordingId)
                } else hk = {
                  ...hk,
                  outcome: "nothing"
                }
              }))
            } catch (Gk) {
              console.warn(`Session replay couldn't forget ${Qk.recordingId}'s journal.`, Gk)
            }
            mk.push(hk)
          }
          return mk
        }({
          store: mk,
          transportFor: kk => {
            var mk;
            return new Ek.g((null !== (mk = kk.endpoints) && void 0 !== mk ? mk : (0, Hk.c)()).segmentUploadUrl, {
              relay: Gk.for(kk)
            })
          },
          postManifest: (kk, mk) => {
            var Gk;
            return (0, jk.d)((null !== (Gk = kk.endpoints) && void 0 !== Gk ? Gk : (0, Hk.c)()).manifestUrl, mk)
          },
          withLock: async (mk, Gk) => {
            await kk.request((0, nk.r)(mk), {
              ifAvailable: !0
            }, (async kk => {
              null !== kk && await Gk()
            }))
          },
          postTimeline: ek.d,
          mux: Sk,
          packDom: kk => Jk.pack(kk).catch((() => (0, xk.c)(kk))),
          releaseJoined: Zk,
          nowMs: Date.now,
          lateUploadUntilMs: kk => {
            var mk;
            return null !== (mk = kk.lateUploadUntilMs) && void 0 !== mk ? mk : kk.expiresAtMs + Qk.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Jk.close()
        }));
      for (const Qk of dk) "live" !== Qk.outcome && console.info(`Session replay: ${Qk.outcome} what an earlier page load left of ${Qk.recordingId} (${Qk.videoSegments} video, ${Qk.telemetrySegments} telemetry, ${Qk.domSegments} page recording, ${Qk.timelineEvents} timeline events).`);
      0 === (await mk.listRecordings()).length && hk.j.removeItem(nk.k)
    }
  },
  42887: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => Hk,
      j: () => xk
    });
    var Qk = Gk(42820),
      hk = Gk(1450);
    const ck = 3e4;

    function xk(kk, mk, Gk, hk) {
      const ck = (0, Qk.f)(JSON.stringify({
          uploadToken: kk,
          sentAtMs: hk,
          events: []
        })),
        xk = [];
      let Hk = [],
        Jk = ck;
      for (const dk of mk) {
        const mk = (0, Qk.f)(JSON.stringify(dk)) + 1;
        Hk.length > 0 && (Hk.length >= Gk.maxEvents || Jk + mk > Gk.maxBodyBytes) && (xk.push({
          uploadToken: kk,
          sentAtMs: hk,
          events: Hk
        }), Hk = [], Jk = ck), Hk.push(dk), Jk += mk
      }
      return Hk.length > 0 && xk.push({
        uploadToken: kk,
        sentAtMs: hk,
        events: Hk
      }), xk
    }
    async function Hk(kk) {
      if (!kk.ok) return {
        outcome: 408 === kk.status || 429 === kk.status || kk.status >= 500 ? "retryLater" : "dropped"
      };
      const mk = await kk.json();
      return "rejected" in mk ? {
        outcome: mk.retryable ? "retryLater" : "refused",
        reason: mk.reason
      } : {
        outcome: "sent"
      }
    }
    async function Jk(kk, mk, Gk) {
      const Qk = (0, hk.A)(ck);
      try {
        const ck = await fetch(kk, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(mk),
            signal: void 0 === Gk ? Qk : (0, hk.q)([Qk, Gk])
          }),
          {
            outcome: xk,
            reason: Jk
          } = await Hk(ck);
        return "refused" === xk || "dropped" === xk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Jk&&void 0!==Jk?Jk:ck.status}`), xk) : "sent" === xk ? "uploaded" : "retryLater"
      } catch (xk) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", xk), "retryLater"
      }
    }
  },
  42978: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);