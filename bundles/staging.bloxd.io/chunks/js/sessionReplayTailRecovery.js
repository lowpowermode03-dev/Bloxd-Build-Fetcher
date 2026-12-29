export const id = 75;
export const ids = [75];
export const modules = {
  43319: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      recoverReplayTails: () => Fh
    });
    var xh = Bh(43225),
      Vh = Bh(34),
      kh = Bh(43209),
      Oh = Bh(43186),
      vh = Bh(43219),
      Zh = Bh(1493);
    const Rh = 35e3;
    async function nh(hh, bh, Bh) {
      const xh = {
          token: hh.token,
          sequence: bh
        },
        Vh = (0, Zh.z)(Rh),
        kh = void 0 === Bh ? Vh : (0, Zh.p)([Bh, Vh]);
      let Oh = !1;
      try {
        const bh = await fetch(hh.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(xh),
          signal: kh
        });
        if (503 === bh.status) {
          const {
            reason: hh
          } = await bh.json();
          Oh = "release_retrying" === hh || "shutting_down" === hh
        }
        if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
        const Bh = await bh.json();
        return "stored" === Bh.outcome ? Bh.stored : null
      } catch (vh) {
        if (kh.aborted || Oh) throw vh;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${bh}; uploading it from the journal.`, vh), null
      }
    }
    var oh = Bh(43242),
      Wh = Bh(43282),
      Th = Bh(7757),
      Hh = Bh(43311);
    var th = Bh(43248);
    async function fh(hh, bh, Bh) {
      if (!hh.mayStartUpload()) return "retryLater";
      const {
        kind: xh,
        sequence: Vh,
        contentType: kh
      } = Bh;
      let Oh;
      try {
        Oh = await Bh.bytes()
      } catch (vh) {
        return console.warn(`Session replay couldn't mux late ${xh} segment ${Vh}; skipping it.`, vh), "refused"
      }
      try {
        const Bh = hh.transportFor(bh),
          vh = await Bh.requestPutUrl({
            uploadToken: bh.uploadToken,
            kind: xh,
            sequence: Vh,
            contentType: kh,
            byteLength: Oh.byteLength,
            late: !0
          });
        return "rejected" in vh ? (console.warn(`Session replay late ${xh} segment ${Vh} refused: ${vh.reason}`), vh.retryable ? "retryLater" : "refused") : (await Bh.put(vh.uploadUrl, Oh, kh, vh.ifNoneMatch), "uploaded")
      } catch (vh) {
        return console.warn(`Session replay late ${xh} segment ${Vh} upload failed; trying again later.`, vh), "retryLater"
      }
    }
    async function Xh(hh, bh, Bh) {
      var xh;
      const Vh = hh.nowMs(),
        kh = (null !== (xh = Bh.domSegments) && void 0 !== xh ? xh : []).filter((hh => hh.endMs <= Vh));
      for (const Oh of [...Bh.videoSegments, ...Bh.telemetrySegments, ...kh]) Bh.endedAtMs = Math.max(Bh.endedAtMs, Oh.endMs);
      for (const Oh of (0, th.f)({
          uploadToken: bh.uploadToken,
          manifest: Bh,
          creatorGrants: [],
          late: !0
        })) {
        const Bh = await hh.postManifest(bh, Oh);
        if ("uploaded" !== Bh) return Bh
      }
      return "uploaded"
    }
    var Kh = Bh(43323),
      mh = Bh(43336),
      wh = Bh(43386),
      lh = Bh(43409),
      Ch = Bh(43396);
    class ih {
      constructor(hh, bh, Bh, xh, Vh) {
        this.frameDurationS = Bh, this.onFragment = Vh, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = bh, this.lastTimestampUs = bh;
        const kh = hh => {
          this.boxes.push(hh)
        };
        this.output = new Kh.e({
          format: new mh.d({
            fastStart: "fragmented",
            minimumFragmentDuration: xh,
            onFtyp: kh,
            onMoov: kh,
            onMoof: kh,
            onMdat: hh => {
              kh(hh), this.fragmentDone()
            }
          }),
          target: new wh.e
        }), this.source = new lh.g(hh), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(hh, bh) {
        const Bh = new Uint8Array(hh.byteLength);
        hh.copyTo(Bh), this.addData(Bh, hh.type, hh.timestamp, bh)
      }
      addData(hh, bh, Bh, xh) {
        const Vh = new Ch.e(hh, bh, (Bh - this.firstTimestampUs) / 1e6, this.frameDurationS),
          kh = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Bh), this.pending = this.pending.then((() => (this.addingTimestampUs = Bh, this.source.add(Vh, kh ? {
          decoderConfig: xh
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var hh;
        const bh = Yh(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: bh,
          endUs: null !== (hh = this.addingTimestampUs) && void 0 !== hh ? hh : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Yh(hh) {
      const bh = new Uint8Array(hh.reduce(((hh, bh) => hh + bh.byteLength), 0));
      let Bh = 0;
      for (const xh of hh) bh.set(xh, Bh), Bh += xh.byteLength;
      return bh
    }
    Bh(43212);

    function Qh(hh, bh, Bh, xh) {
      const Vh = hh / 1e3 + Bh;
      return {
        startMs: Vh,
        endMs: Vh + bh / 1e3 + 1e3 / xh
      }
    }
    const Lh = 2,
      ph = 18e5;

    function dh(hh, bh) {
      const Bh = bh[bh.length - 1].timestampUs - hh.firstTimestampUs,
        {
          startMs: xh,
          endMs: Vh
        } = Qh(hh.firstTimestampUs, Bh, hh.epochOffsetMs, hh.fps);
      return {
        startMs: Math.round(xh),
        endMs: Math.round(Vh),
        width: hh.width,
        height: hh.height,
        codec: hh.codec
      }
    }
    async function Ih(hh, bh) {
      const Bh = [],
        xh = new ih(hh.containerCodec, hh.firstTimestampUs, 1 / hh.fps, Lh, (hh => {
          let {
            bytes: bh
          } = hh;
          Bh.push(bh)
        }));
      for (const Vh of bh) xh.addData(Vh.data, Vh.key ? "key" : "delta", Vh.timestampUs, hh.decoderConfig);
      return await xh.finish(), Yh(Bh).buffer
    }

    function Jh(hh, bh, Bh) {
      var xh;
      const Vh = null === (xh = hh.videoProgress) || void 0 === xh ? void 0 : xh.find((hh => hh.segmentId === bh));
      return void 0 !== Vh && (null === Bh || Vh.partsLanded > Bh.partsLanded) ? Vh : Bh
    }
    const Sh = 6e5;
    async function ah(hh, bh) {
      const Bh = {
        recordingId: bh.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (hh.nowMs() > hh.lateUploadUntilMs(bh) - Sh) return {
        ...Bh,
        outcome: "expired"
      };
      const xh = new Set;
      let Vh;
      try {
        Vh = await async function(hh, bh, Bh, xh) {
          const {
            partJoiner: Vh
          } = bh;
          if (void 0 === Vh) return Bh;
          const kh = hh.nowMs() > bh.manifest.endedAtMs + ph,
            Oh = new Map;
          for (const {
              header: Zh,
              sequence: Rh,
              progress: nh
            }
            of Bh.video)
            if (null !== Rh && null === Jh(bh, Zh.segmentId, nh)) {
              let bh;
              try {
                bh = await hh.releaseJoined(Vh, Rh)
              } catch (vh) {
                if (!kh) {
                  xh.add(Zh.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Rh} in time; uploading it from the journal.`, vh), bh = null
              }
              null !== bh && Oh.set(Zh.segmentId, bh)
            } return {
            ...Bh,
            joined: Oh
          }
        }(hh, bh, await hh.store.read(bh), xh)
      } catch (lh) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${bh.recordingId}; trying again later.`, lh), {
          ...Bh,
          outcome: "retryLater"
        }
      }
      const kh = [],
        Oh = {
          ...bh.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Vh.dom.length + Vh.domTails.length > 0 ? {
            domSegments: kh
          } : {}
        },
        vh = () => Oh.videoSegments.length + Oh.telemetrySegments.length + kh.length > 0,
        Zh = function(hh, bh) {
          let Bh = hh.video.reduce(((hh, bh) => {
            let {
              sequence: Bh
            } = bh;
            return null === Bh ? hh : Math.max(hh, Bh + 1)
          }), bh.nextVideoSequence);
          return {
            segments: [...hh.video].sort(((hh, bh) => hh.header.segmentId - bh.header.segmentId)).map((xh => {
              var Vh, kh, Oh;
              let {
                header: vh,
                sequence: Zh,
                progress: Rh,
                chunks: nh
              } = xh;
              const oh = Jh(bh, vh.segmentId, Rh),
                Wh = null === (Vh = hh.joined) || void 0 === Vh ? void 0 : Vh.get(vh.segmentId),
                Th = null !== Zh && void 0 !== Wh ? {
                  sequence: Zh,
                  ...Wh.meta
                } : null !== Zh && null !== oh ? {
                  sequence: Zh,
                  ...oh.meta,
                  startMs: Math.round(oh.meta.startMs),
                  endMs: Math.round(oh.meta.endMs),
                  parts: oh.partsLanded
                } : null,
                Hh = null !== (kh = null !== (Oh = null === Wh || void 0 === Wh ? void 0 : Wh.completeUntilUs) && void 0 !== Oh ? Oh : null === oh || void 0 === oh ? void 0 : oh.completeUntilUs) && void 0 !== kh ? kh : null,
                th = function(hh) {
                  const bh = [...hh].sort(((hh, bh) => hh.index - bh.index)),
                    Bh = [];
                  for (const xh of bh) {
                    if (0 === Bh.length ? !xh.key : xh.index !== Bh[0].index + Bh.length) break;
                    Bh.push(xh)
                  }
                  return Bh
                }(null === Hh ? nh : nh.filter((hh => hh.timestampUs >= Hh))),
                fh = 0 === th.length ? null : {
                  sequence: Bh++,
                  header: {
                    ...vh,
                    firstTimestampUs: th[0].timestampUs
                  },
                  chunks: th
                };
              return {
                segmentId: vh.segmentId,
                landed: Th,
                tail: fh
              }
            })),
            nextSequence: Bh
          }
        }(Vh, bh),
        Rh = function(hh, bh) {
          var Bh;
          let xh = hh.dom.reduce(((hh, bh) => {
            let {
              sequence: Bh
            } = bh;
            return Math.max(hh, Bh + 1)
          }), null !== (Bh = bh.nextDomSequence) && void 0 !== Bh ? Bh : 0);
          const Vh = [...hh.domTails].sort(((hh, bh) => hh.chunkIndex - bh.chunkIndex || hh.fromChar - bh.fromChar)),
            kh = [];
          for (const Oh of Vh) {
            const hh = kh[kh.length - 1],
              bh = (null === hh || void 0 === hh ? void 0 : hh.chunkIndex) === Oh.chunkIndex;
            Oh.fromChar === (bh ? hh.text.length : 0) && (bh ? (hh.text += Oh.text, hh.last = Oh) : kh.push({
              chunkIndex: Oh.chunkIndex,
              sequence: xh++,
              text: Oh.text,
              last: Oh
            }))
          }
          return {
            tails: kh,
            nextSequence: xh
          }
        }(Vh, bh),
        nh = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let oh = !1;
      const Wh = async () => {
        if (0 !== nh.timelineUuids.length) try {
          await hh.store.forgetSent(bh, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: nh.timelineUuids
          })
        } catch (lh) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${bh.recordingId} from its journal.`, lh)
        }
      }, Th = async Vh => {
        let kh = !1;
        if (vh()) {
          const vh = await Xh(hh, bh, Oh);
          if ("retryLater" === Vh && "uploaded" === vh) {
            kh = !0;
            try {
              var oh;
              const Bh = Rh.tails.find((hh => {
                  let {
                    chunkIndex: bh
                  } = hh;
                  return !nh.domTailChunks.includes(bh)
                })),
                xh = null !== (oh = null === Bh || void 0 === Bh ? void 0 : Bh.sequence) && void 0 !== oh ? oh : Rh.nextSequence;
              await hh.store.forgetSent({
                ...bh,
                nextVideoSequence: Zh.nextSequence,
                nextDomSequence: xh
              }, nh)
            } catch (lh) {
              console.warn(`Session replay couldn't drop what it sent of ${bh.recordingId} from its journal.`, lh)
            }
          }
          if ("refused" === vh && xh.size > 0) return {
            ...Bh,
            outcome: "refused"
          }
        }
        return "retryLater" !== Vh || kh || await Wh(), {
          ...Bh,
          outcome: Vh
        }
      };
      for (const {
          segmentId: Hh,
          landed: Xh,
          tail: Ch
        }
        of Zh.segments)
        if (!xh.has(Hh)) {
          if (null !== Xh && Oh.videoSegments.push(Xh), null !== Ch) {
            const xh = await fh(hh, bh, {
              kind: "video",
              sequence: Ch.sequence,
              contentType: "video/mp4",
              bytes: () => hh.mux(Ch.header, Ch.chunks)
            });
            if ("retryLater" === xh) return await Th(xh);
            "refused" === xh ? oh = !0 : (Oh.videoSegments.push({
              sequence: Ch.sequence,
              ...dh(Ch.header, Ch.chunks)
            }), Bh.videoSegments++)
          }
          nh.videoSegmentIds.push(Hh)
        } const th = [...Vh.telemetry].sort(((hh, bh) => hh.sequence - bh.sequence));
      for (const Hh of th) {
        const xh = Hh.landed ? "uploaded" : await fh(hh, bh, {
          kind: "telemetry",
          sequence: Hh.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Hh.bytes
        });
        if ("retryLater" === xh) return await Th(xh);
        nh.telemetrySequences.push(Hh.sequence), "refused" !== xh ? (Oh.telemetrySegments.push({
          sequence: Hh.sequence,
          startMs: Math.round(Hh.startMs),
          endMs: Math.round(Hh.endMs)
        }), Bh.telemetrySegments++) : oh = !0
      }
      const Kh = [...Vh.dom].sort(((hh, bh) => hh.sequence - bh.sequence));
      for (const {
          sequence: Hh,
          chunk: Xh,
          bytes: Ch
        }
        of Kh) {
        const xh = null === Ch ? "uploaded" : await fh(hh, bh, {
          kind: "dom",
          sequence: Hh,
          contentType: "application/octet-stream",
          bytes: async () => Ch
        });
        if ("retryLater" === xh) return await Th(xh);
        nh.domSequences.push(Hh), kh.push({
          sequence: Hh,
          ...Xh
        }), "uploaded" === xh && Bh.domSegments++
      }
      for (const {
          chunkIndex: Hh,
          sequence: Xh,
          text: Ch,
          last: ih
        }
        of Rh.tails) {
        let xh;
        const Vh = await fh(hh, bh, {
          kind: "dom",
          sequence: Xh,
          contentType: "application/octet-stream",
          bytes: async () => (xh = await hh.packDom(Ch), xh.bytes.buffer)
        });
        if ("retryLater" === Vh) return await Th(Vh);
        if (nh.domTailChunks.push(Hh), "refused" === Vh) {
          oh = !0;
          continue
        }
        const {
          bytes: Oh,
          inflatedBytes: vh
        } = xh, {
          startMs: Zh,
          endMs: Rh,
          summary: Wh
        } = ih;
        kh.push({
          sequence: Xh,
          startMs: Zh,
          endMs: Rh,
          byteLength: Oh.byteLength,
          summary: {
            ...Wh,
            size: vh
          }
        }), Bh.domSegments++
      }
      const mh = await async function(hh, bh, Bh, xh) {
        var Vh;
        const kh = null === (Vh = bh.endpoints) || void 0 === Vh ? void 0 : Vh.timeline;
        let Oh = 0;
        if (void 0 === kh || 0 === Bh.timeline.length) return {
          outcome: "done",
          sentEvents: Oh
        };
        const vh = [...Bh.timeline].sort(((hh, bh) => hh.event.timestampMs - bh.event.timestampMs)).map((hh => {
            let {
              event: bh
            } = hh;
            return bh
          })),
          Zh = (0, Hh.f)(bh.uploadToken, vh, kh, hh.nowMs());
        for (const [Rh, nh] of Zh.entries()) {
          if (!hh.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Oh
          };
          const bh = await hh.postTimeline(kh.url, {
            ...nh,
            sentAtMs: hh.nowMs()
          });
          if ("retryLater" === bh) return {
            outcome: bh,
            sentEvents: Oh
          };
          if ("refused" === bh) {
            for (const {
                uuid: hh
              }
              of Zh.slice(Rh).flatMap((hh => hh.events))) xh.timelineUuids.push(hh);
            return {
              outcome: "done",
              sentEvents: Oh
            }
          }
          for (const {
              uuid: hh
            }
            of nh.events) xh.timelineUuids.push(hh);
          "uploaded" === bh && (Oh += nh.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Oh
        }
      }(hh, bh, Vh, nh);
      if (Bh.timelineEvents = mh.sentEvents, xh.size > 0 || "retryLater" === mh.outcome) return await Th("retryLater");
      if (!vh()) return oh ? {
        ...Bh,
        outcome: "refused"
      } : mh.sentEvents > 0 ? {
        ...Bh,
        outcome: "uploaded"
      } : Bh;
      const wh = await Xh(hh, bh, Oh);
      return "retryLater" === wh && await Wh(), {
        ...Bh,
        outcome: wh
      }
    }
    var Nh = Bh(43253),
      gh = Bh(43258);
    async function Fh() {
      const hh = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Wh.c.supported || void 0 === hh) return;
      const bh = new Wh.c,
        Bh = new Nh.e,
        Zh = new kh.d,
        Rh = await async function(hh) {
          const bh = [];
          for (const xh of await hh.store.listRecordings()) {
            let Vh = {
              recordingId: xh.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await hh.withLock(xh.recordingId, (async () => {
                const bh = (await hh.store.listRecordings()).find((hh => {
                  let {
                    recordingId: bh
                  } = hh;
                  return bh === xh.recordingId
                }));
                if (void 0 !== bh) {
                  try {
                    Vh = await ah(hh, bh)
                  } catch (Bh) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${xh.recordingId}; forgetting it.`, Bh), Vh = {
                      ...Vh,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Vh.outcome && await hh.store.deleteRecording(xh.recordingId)
                } else Vh = {
                  ...Vh,
                  outcome: "nothing"
                }
              }))
            } catch (Bh) {
              console.warn(`Session replay couldn't forget ${xh.recordingId}'s journal.`, Bh)
            }
            bh.push(Vh)
          }
          return bh
        }({
          store: bh,
          transportFor: hh => {
            var bh;
            return new gh.f((null !== (bh = hh.endpoints) && void 0 !== bh ? bh : (0, vh.b)()).segmentUploadUrl, {
              relay: Bh.for(hh)
            })
          },
          postManifest: (hh, bh) => {
            var Bh;
            return (0, oh.d)((null !== (Bh = hh.endpoints) && void 0 !== Bh ? Bh : (0, vh.b)()).manifestUrl, bh)
          },
          withLock: async (bh, Bh) => {
            await hh.request((0, Th.u)(bh), {
              ifAvailable: !0
            }, (async hh => {
              null !== hh && await Bh()
            }))
          },
          postTimeline: Hh.d,
          mux: Ih,
          packDom: hh => Zh.pack(hh).catch((() => (0, Oh.b)(hh))),
          releaseJoined: nh,
          nowMs: Date.now,
          lateUploadUntilMs: hh => {
            var bh;
            return null !== (bh = hh.lateUploadUntilMs) && void 0 !== bh ? bh : hh.expiresAtMs + xh.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Zh.close()
        }));
      for (const xh of Rh) "live" !== xh.outcome && console.info(`Session replay: ${xh.outcome} what an earlier page load left of ${xh.recordingId} (${xh.videoSegments} video, ${xh.telemetrySegments} telemetry, ${xh.domSegments} page recording, ${xh.timelineEvents} timeline events).`);
      0 === (await bh.listRecordings()).length && Vh.e.removeItem(Th.l)
    }
  },
  43311: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh,
      e: () => vh,
      f: () => Oh
    });
    var xh = Bh(43237),
      Vh = Bh(1493);
    const kh = 3e4;

    function Oh(hh, bh, Bh, Vh) {
      const kh = (0, xh.g)(JSON.stringify({
          uploadToken: hh,
          sentAtMs: Vh,
          events: []
        })),
        Oh = [];
      let vh = [],
        Zh = kh;
      for (const Rh of bh) {
        const bh = (0, xh.g)(JSON.stringify(Rh)) + 1;
        vh.length > 0 && (vh.length >= Bh.maxEvents || Zh + bh > Bh.maxBodyBytes) && (Oh.push({
          uploadToken: hh,
          sentAtMs: Vh,
          events: vh
        }), vh = [], Zh = kh), vh.push(Rh), Zh += bh
      }
      return vh.length > 0 && Oh.push({
        uploadToken: hh,
        sentAtMs: Vh,
        events: vh
      }), Oh
    }
    async function vh(hh) {
      if (!hh.ok) return {
        outcome: 408 === hh.status || 429 === hh.status || hh.status >= 500 ? "retryLater" : "dropped"
      };
      const bh = await hh.json();
      return "rejected" in bh ? {
        outcome: bh.retryable ? "retryLater" : "refused",
        reason: bh.reason
      } : {
        outcome: "sent"
      }
    }
    async function Zh(hh, bh, Bh) {
      const xh = (0, Vh.z)(kh);
      try {
        const kh = await fetch(hh, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(bh),
            signal: void 0 === Bh ? xh : (0, Vh.p)([xh, Bh])
          }),
          {
            outcome: Oh,
            reason: Zh
          } = await vh(kh);
        return "refused" === Oh || "dropped" === Oh ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Zh&&void 0!==Zh?Zh:kh.status}`), Oh) : "sent" === Oh ? "uploaded" : "retryLater"
      } catch (Oh) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Oh), "retryLater"
      }
    }
  },
  43391: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);