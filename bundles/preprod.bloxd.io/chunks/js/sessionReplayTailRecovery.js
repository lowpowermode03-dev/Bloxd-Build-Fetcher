export const id = 75;
export const ids = [75];
export const modules = {
  43855: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      recoverReplayTails: () => eU
    });
    var EU = aU(43766),
      cU = aU(43),
      XU = aU(43748),
      dU = aU(43733),
      HU = aU(43758),
      sU = aU(1572);
    const hU = 35e3;
    async function DU(UU, pU, aU) {
      const EU = {
          token: UU.token,
          sequence: pU
        },
        cU = (0, sU.A)(hU),
        XU = void 0 === aU ? cU : (0, sU.l)([aU, cU]);
      let dU = !1;
      try {
        const pU = await fetch(UU.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(EU),
          signal: XU
        });
        if (503 === pU.status) {
          const {
            reason: UU
          } = await pU.json();
          dU = "release_retrying" === UU || "shutting_down" === UU
        }
        if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
        const aU = await pU.json();
        return "stored" === aU.outcome ? aU.stored : null
      } catch (HU) {
        if (XU.aborted || dU) throw HU;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${pU}; uploading it from the journal.`, HU), null
      }
    }
    var vU = aU(43776),
      AU = aU(43817),
      nU = aU(8092),
      MU = aU(43847);
    async function KU(UU, pU, aU, EU) {
      var cU;
      const XU = null === (cU = pU.endpoints) || void 0 === cU ? void 0 : cU.timeline;
      let dU = 0;
      if (void 0 === XU || 0 === aU.timeline.length) return {
        outcome: "done",
        sentEvents: dU
      };
      const HU = [...aU.timeline].sort(((UU, pU) => UU.event.timestampMs - pU.event.timestampMs)).map((UU => {
          let {
            event: pU
          } = UU;
          return pU
        })),
        sU = (0, MU.g)(pU.uploadToken, HU, XU, UU.nowMs());
      for (const [hU, DU] of sU.entries()) {
        if (!UU.mayStartUpload()) return {
          outcome: "retryLater",
          sentEvents: dU
        };
        const pU = await UU.postTimeline(XU.url, {
          ...DU,
          sentAtMs: UU.nowMs()
        });
        if ("retryLater" === pU) return {
          outcome: pU,
          sentEvents: dU
        };
        if ("refused" === pU) {
          for (const {
              uuid: UU
            }
            of sU.slice(hU).flatMap((UU => UU.events))) EU.timelineUuids.push(UU);
          return {
            outcome: "done",
            sentEvents: dU
          }
        }
        for (const {
            uuid: UU
          }
          of DU.events) EU.timelineUuids.push(UU);
        "uploaded" === pU && (dU += DU.events.length)
      }
      return {
        outcome: "done",
        sentEvents: dU
      }
    }
    var VU = aU(43782);
    async function bU(UU, pU, aU) {
      if (!UU.mayStartUpload()) return "retryLater";
      const {
        kind: EU,
        sequence: cU,
        contentType: XU
      } = aU;
      let dU;
      try {
        dU = await aU.bytes()
      } catch (HU) {
        return console.warn(`Session replay couldn't mux late ${EU} segment ${cU}; skipping it.`, HU), "refused"
      }
      try {
        const aU = UU.transportFor(pU),
          HU = await aU.requestPutUrl({
            uploadToken: pU.uploadToken,
            kind: EU,
            sequence: cU,
            contentType: XU,
            byteLength: dU.byteLength,
            late: !0
          });
        return "rejected" in HU ? (console.warn(`Session replay late ${EU} segment ${cU} refused: ${HU.reason}`), HU.retryable ? "retryLater" : "refused") : (await aU.put(HU.uploadUrl, dU, XU, HU.ifNoneMatch), "uploaded")
      } catch (HU) {
        return console.warn(`Session replay late ${EU} segment ${cU} upload failed; trying again later.`, HU), "retryLater"
      }
    }
    async function CU(UU, pU, aU) {
      var EU;
      const cU = UU.nowMs(),
        XU = (null !== (EU = aU.domSegments) && void 0 !== EU ? EU : []).filter((UU => UU.endMs <= cU));
      for (const dU of [...aU.videoSegments, ...aU.telemetrySegments, ...XU]) aU.endedAtMs = Math.max(aU.endedAtMs, dU.endMs);
      for (const dU of (0, VU.f)({
          uploadToken: pU.uploadToken,
          manifest: aU,
          creatorGrants: [],
          late: !0
        })) {
        const aU = await UU.postManifest(pU, dU);
        if ("uploaded" !== aU) return aU
      }
      return "uploaded"
    }
    var rU = aU(43862),
      TU = aU(43885),
      fU = aU(43933),
      WU = aU(43966),
      qU = aU(43946);
    class lU {
      constructor(UU, pU, aU, EU, cU) {
        this.frameDurationS = aU, this.onFragment = cU, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = pU, this.lastTimestampUs = pU;
        const XU = UU => {
          this.boxes.push(UU)
        };
        this.output = new rU.e({
          format: new TU.j({
            fastStart: "fragmented",
            minimumFragmentDuration: EU,
            onFtyp: XU,
            onMoov: XU,
            onMoof: XU,
            onMdat: UU => {
              XU(UU), this.fragmentDone()
            }
          }),
          target: new fU.g
        }), this.source = new WU.j(UU), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(UU, pU) {
        const aU = new Uint8Array(UU.byteLength);
        UU.copyTo(aU), this.addData(aU, UU.type, UU.timestamp, pU)
      }
      addData(UU, pU, aU, EU) {
        const cU = new qU.c(UU, pU, (aU - this.firstTimestampUs) / 1e6, this.frameDurationS),
          XU = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, aU), this.pending = this.pending.then((() => (this.addingTimestampUs = aU, this.source.add(cU, XU ? {
          decoderConfig: EU
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var UU;
        const pU = RU(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: pU,
          endUs: null !== (UU = this.addingTimestampUs) && void 0 !== UU ? UU : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function RU(UU) {
      const pU = new Uint8Array(UU.reduce(((UU, pU) => UU + pU.byteLength), 0));
      let aU = 0;
      for (const EU of UU) pU.set(EU, aU), aU += EU.byteLength;
      return pU
    }
    aU(43752);

    function FU(UU, pU, aU, EU) {
      const cU = UU / 1e3 + aU;
      return {
        startMs: cU,
        endMs: cU + pU / 1e3 + 1e3 / EU
      }
    }
    const PU = 2,
      IU = 18e5;

    function ZU(UU) {
      const pU = [...UU].sort(((UU, pU) => UU.index - pU.index)),
        aU = [];
      for (const EU of pU) {
        if (0 === aU.length ? !EU.key : EU.index !== aU[0].index + aU.length) break;
        aU.push(EU)
      }
      return aU
    }

    function xU(UU, pU) {
      const aU = pU[pU.length - 1].timestampUs - UU.firstTimestampUs,
        {
          startMs: EU,
          endMs: cU
        } = FU(UU.firstTimestampUs, aU, UU.epochOffsetMs, UU.fps);
      return {
        startMs: Math.round(EU),
        endMs: Math.round(cU),
        width: UU.width,
        height: UU.height,
        codec: UU.codec
      }
    }
    async function zU(UU, pU) {
      const aU = [],
        EU = new lU(UU.containerCodec, UU.firstTimestampUs, 1 / UU.fps, PU, (UU => {
          let {
            bytes: pU
          } = UU;
          aU.push(pU)
        }));
      for (const cU of pU) EU.addData(cU.data, cU.key ? "key" : "delta", cU.timestampUs, UU.decoderConfig);
      return await EU.finish(), RU(aU).buffer
    }

    function BU(UU, pU, aU) {
      var EU;
      const cU = null === (EU = UU.videoProgress) || void 0 === EU ? void 0 : EU.find((UU => UU.segmentId === pU));
      return void 0 !== cU && (null === aU || cU.partsLanded > aU.partsLanded) ? cU : aU
    }
    async function uU(UU, pU, aU, EU) {
      const {
        partJoiner: cU
      } = pU;
      if (void 0 === cU) return aU;
      const XU = UU.nowMs() > pU.manifest.endedAtMs + IU,
        dU = new Map;
      for (const {
          header: sU,
          sequence: hU,
          progress: DU
        }
        of aU.video)
        if (null !== hU && null === BU(pU, sU.segmentId, DU)) {
          let pU;
          try {
            pU = await UU.releaseJoined(cU, hU)
          } catch (HU) {
            if (!XU) {
              EU.add(sU.segmentId);
              continue
            }
            console.warn(`Session replay's part joiner didn't answer about video segment ${hU} in time; uploading it from the journal.`, HU), pU = null
          }
          null !== pU && dU.set(sU.segmentId, pU)
        } return {
        ...aU,
        joined: dU
      }
    }

    function YU(UU, pU) {
      let aU = UU.video.reduce(((UU, pU) => {
        let {
          sequence: aU
        } = pU;
        return null === aU ? UU : Math.max(UU, aU + 1)
      }), pU.nextVideoSequence);
      return {
        segments: [...UU.video].sort(((UU, pU) => UU.header.segmentId - pU.header.segmentId)).map((EU => {
          var cU, XU, dU;
          let {
            header: HU,
            sequence: sU,
            progress: hU,
            chunks: DU
          } = EU;
          const vU = BU(pU, HU.segmentId, hU),
            AU = null === (cU = UU.joined) || void 0 === cU ? void 0 : cU.get(HU.segmentId),
            nU = null !== sU && void 0 !== AU ? {
              sequence: sU,
              ...AU.meta
            } : null !== sU && null !== vU ? {
              sequence: sU,
              ...vU.meta,
              startMs: Math.round(vU.meta.startMs),
              endMs: Math.round(vU.meta.endMs),
              parts: vU.partsLanded
            } : null,
            MU = null !== (XU = null !== (dU = null === AU || void 0 === AU ? void 0 : AU.completeUntilUs) && void 0 !== dU ? dU : null === vU || void 0 === vU ? void 0 : vU.completeUntilUs) && void 0 !== XU ? XU : null,
            KU = ZU(null === MU ? DU : DU.filter((UU => UU.timestampUs >= MU))),
            VU = 0 === KU.length ? null : {
              sequence: aU++,
              header: {
                ...HU,
                firstTimestampUs: KU[0].timestampUs
              },
              chunks: KU
            };
          return {
            segmentId: HU.segmentId,
            landed: nU,
            tail: VU
          }
        })),
        nextSequence: aU
      }
    }
    const NU = 6e5;

    function LU(UU, pU) {
      var aU;
      let EU = UU.dom.reduce(((UU, pU) => {
        let {
          sequence: aU
        } = pU;
        return Math.max(UU, aU + 1)
      }), null !== (aU = pU.nextDomSequence) && void 0 !== aU ? aU : 0);
      const cU = [...UU.domTails].sort(((UU, pU) => UU.chunkIndex - pU.chunkIndex || UU.fromChar - pU.fromChar)),
        XU = [];
      for (const dU of cU) {
        const UU = XU[XU.length - 1],
          pU = (null === UU || void 0 === UU ? void 0 : UU.chunkIndex) === dU.chunkIndex;
        dU.fromChar === (pU ? UU.text.length : 0) && (pU ? (UU.text += dU.text, UU.last = dU) : XU.push({
          chunkIndex: dU.chunkIndex,
          sequence: EU++,
          text: dU.text,
          last: dU
        }))
      }
      return {
        tails: XU,
        nextSequence: EU
      }
    }
    async function GU(UU, pU) {
      const aU = {
        recordingId: pU.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (UU.nowMs() > UU.lateUploadUntilMs(pU) - NU) return {
        ...aU,
        outcome: "expired"
      };
      const EU = new Set;
      let cU;
      try {
        cU = await uU(UU, pU, await UU.store.read(pU), EU)
      } catch (fU) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${pU.recordingId}; trying again later.`, fU), {
          ...aU,
          outcome: "retryLater"
        }
      }
      const XU = [],
        dU = {
          ...pU.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...cU.dom.length + cU.domTails.length > 0 ? {
            domSegments: XU
          } : {}
        },
        HU = () => dU.videoSegments.length + dU.telemetrySegments.length + XU.length > 0,
        sU = YU(cU, pU),
        hU = LU(cU, pU),
        DU = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let vU = !1;
      const AU = async () => {
        if (0 !== DU.timelineUuids.length) try {
          await UU.store.forgetSent(pU, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: DU.timelineUuids
          })
        } catch (fU) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${pU.recordingId} from its journal.`, fU)
        }
      }, nU = async cU => {
        let XU = !1;
        if (HU()) {
          const HU = await CU(UU, pU, dU);
          if ("retryLater" === cU && "uploaded" === HU) {
            XU = !0;
            try {
              var vU;
              const aU = hU.tails.find((UU => {
                  let {
                    chunkIndex: pU
                  } = UU;
                  return !DU.domTailChunks.includes(pU)
                })),
                EU = null !== (vU = null === aU || void 0 === aU ? void 0 : aU.sequence) && void 0 !== vU ? vU : hU.nextSequence;
              await UU.store.forgetSent({
                ...pU,
                nextVideoSequence: sU.nextSequence,
                nextDomSequence: EU
              }, DU)
            } catch (fU) {
              console.warn(`Session replay couldn't drop what it sent of ${pU.recordingId} from its journal.`, fU)
            }
          }
          if ("refused" === HU && EU.size > 0) return {
            ...aU,
            outcome: "refused"
          }
        }
        return "retryLater" !== cU || XU || await AU(), {
          ...aU,
          outcome: cU
        }
      };
      for (const {
          segmentId: KU,
          landed: CU,
          tail: WU
        }
        of sU.segments)
        if (!EU.has(KU)) {
          if (null !== CU && dU.videoSegments.push(CU), null !== WU) {
            const EU = await bU(UU, pU, {
              kind: "video",
              sequence: WU.sequence,
              contentType: "video/mp4",
              bytes: () => UU.mux(WU.header, WU.chunks)
            });
            if ("retryLater" === EU) return await nU(EU);
            "refused" === EU ? vU = !0 : (dU.videoSegments.push({
              sequence: WU.sequence,
              ...xU(WU.header, WU.chunks)
            }), aU.videoSegments++)
          }
          DU.videoSegmentIds.push(KU)
        } const MU = [...cU.telemetry].sort(((UU, pU) => UU.sequence - pU.sequence));
      for (const KU of MU) {
        const EU = KU.landed ? "uploaded" : await bU(UU, pU, {
          kind: "telemetry",
          sequence: KU.sequence,
          contentType: "application/octet-stream",
          bytes: async () => KU.bytes
        });
        if ("retryLater" === EU) return await nU(EU);
        DU.telemetrySequences.push(KU.sequence), "refused" !== EU ? (dU.telemetrySegments.push({
          sequence: KU.sequence,
          startMs: Math.round(KU.startMs),
          endMs: Math.round(KU.endMs)
        }), aU.telemetrySegments++) : vU = !0
      }
      const VU = [...cU.dom].sort(((UU, pU) => UU.sequence - pU.sequence));
      for (const {
          sequence: KU,
          chunk: CU,
          bytes: WU
        }
        of VU) {
        const EU = null === WU ? "uploaded" : await bU(UU, pU, {
          kind: "dom",
          sequence: KU,
          contentType: "application/octet-stream",
          bytes: async () => WU
        });
        if ("retryLater" === EU) return await nU(EU);
        DU.domSequences.push(KU), XU.push({
          sequence: KU,
          ...CU
        }), "uploaded" === EU && aU.domSegments++
      }
      for (const {
          chunkIndex: KU,
          sequence: CU,
          text: WU,
          last: qU
        }
        of hU.tails) {
        let EU;
        const cU = await bU(UU, pU, {
          kind: "dom",
          sequence: CU,
          contentType: "application/octet-stream",
          bytes: async () => (EU = await UU.packDom(WU), EU.bytes.buffer)
        });
        if ("retryLater" === cU) return await nU(cU);
        if (DU.domTailChunks.push(KU), "refused" === cU) {
          vU = !0;
          continue
        }
        const {
          bytes: dU,
          inflatedBytes: HU
        } = EU, {
          startMs: sU,
          endMs: hU,
          summary: AU
        } = qU;
        XU.push({
          sequence: CU,
          startMs: sU,
          endMs: hU,
          byteLength: dU.byteLength,
          summary: {
            ...AU,
            size: HU
          }
        }), aU.domSegments++
      }
      const rU = await KU(UU, pU, cU, DU);
      if (aU.timelineEvents = rU.sentEvents, EU.size > 0 || "retryLater" === rU.outcome) return await nU("retryLater");
      if (!HU()) return vU ? {
        ...aU,
        outcome: "refused"
      } : rU.sentEvents > 0 ? {
        ...aU,
        outcome: "uploaded"
      } : aU;
      const TU = await CU(UU, pU, dU);
      return "retryLater" === TU && await AU(), {
        ...aU,
        outcome: TU
      }
    }
    async function SU(UU) {
      const pU = [];
      for (const EU of await UU.store.listRecordings()) {
        let cU = {
          recordingId: EU.recordingId,
          outcome: "live",
          videoSegments: 0,
          telemetrySegments: 0,
          domSegments: 0,
          timelineEvents: 0
        };
        try {
          await UU.withLock(EU.recordingId, (async () => {
            const pU = (await UU.store.listRecordings()).find((UU => {
              let {
                recordingId: pU
              } = UU;
              return pU === EU.recordingId
            }));
            if (void 0 !== pU) {
              try {
                cU = await GU(UU, pU)
              } catch (aU) {
                console.warn(`Session replay couldn't recover what an earlier page load left of ${EU.recordingId}; forgetting it.`, aU), cU = {
                  ...cU,
                  outcome: "failed"
                }
              }
              "retryLater" !== cU.outcome && await UU.store.deleteRecording(EU.recordingId)
            } else cU = {
              ...cU,
              outcome: "nothing"
            }
          }))
        } catch (aU) {
          console.warn(`Session replay couldn't forget ${EU.recordingId}'s journal.`, aU)
        }
        pU.push(cU)
      }
      return pU
    }
    var iU = aU(43784),
      jU = aU(43789);
    async function eU() {
      const UU = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!AU.b.supported || void 0 === UU) return;
      const pU = new AU.b,
        aU = new iU.d,
        sU = new XU.c,
        hU = await SU({
          store: pU,
          transportFor: UU => {
            var pU;
            return new jU.g((null !== (pU = UU.endpoints) && void 0 !== pU ? pU : (0, HU.e)()).segmentUploadUrl, {
              relay: aU.for(UU)
            })
          },
          postManifest: (UU, pU) => {
            var aU;
            return (0, vU.e)((null !== (aU = UU.endpoints) && void 0 !== aU ? aU : (0, HU.e)()).manifestUrl, pU)
          },
          withLock: async (pU, aU) => {
            await UU.request((0, nU.s)(pU), {
              ifAvailable: !0
            }, (async UU => {
              null !== UU && await aU()
            }))
          },
          postTimeline: MU.d,
          mux: zU,
          packDom: UU => sU.pack(UU).catch((() => (0, dU.b)(UU))),
          releaseJoined: DU,
          nowMs: Date.now,
          lateUploadUntilMs: UU => {
            var pU;
            return null !== (pU = UU.lateUploadUntilMs) && void 0 !== pU ? pU : UU.expiresAtMs + EU.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          sU.close()
        }));
      for (const EU of hU) "live" !== EU.outcome && console.info(`Session replay: ${EU.outcome} what an earlier page load left of ${EU.recordingId} (${EU.videoSegments} video, ${EU.telemetrySegments} telemetry, ${EU.domSegments} page recording, ${EU.timelineEvents} timeline events).`);
      0 === (await pU.listRecordings()).length && cU.g.removeItem(nU.l)
    }
  },
  43847: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => HU,
      g: () => dU
    });
    var EU = aU(43774),
      cU = aU(1572);
    const XU = 3e4;

    function dU(UU, pU, aU, cU) {
      const XU = (0, EU.h)(JSON.stringify({
          uploadToken: UU,
          sentAtMs: cU,
          events: []
        })),
        dU = [];
      let HU = [],
        sU = XU;
      for (const hU of pU) {
        const pU = (0, EU.h)(JSON.stringify(hU)) + 1;
        HU.length > 0 && (HU.length >= aU.maxEvents || sU + pU > aU.maxBodyBytes) && (dU.push({
          uploadToken: UU,
          sentAtMs: cU,
          events: HU
        }), HU = [], sU = XU), HU.push(hU), sU += pU
      }
      return HU.length > 0 && dU.push({
        uploadToken: UU,
        sentAtMs: cU,
        events: HU
      }), dU
    }
    async function HU(UU) {
      if (!UU.ok) return {
        outcome: 408 === UU.status || 429 === UU.status || UU.status >= 500 ? "retryLater" : "dropped"
      };
      const pU = await UU.json();
      return "rejected" in pU ? {
        outcome: pU.retryable ? "retryLater" : "refused",
        reason: pU.reason
      } : {
        outcome: "sent"
      }
    }
    async function sU(UU, pU, aU) {
      const EU = (0, cU.A)(XU);
      try {
        const XU = await fetch(UU, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(pU),
            signal: void 0 === aU ? EU : (0, cU.l)([EU, aU])
          }),
          {
            outcome: dU,
            reason: sU
          } = await HU(XU);
        return "refused" === dU || "dropped" === dU ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==sU&&void 0!==sU?sU:XU.status}`), dU) : "sent" === dU ? "uploaded" : "retryLater"
      } catch (dU) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", dU), "retryLater"
      }
    }
  },
  43938: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);