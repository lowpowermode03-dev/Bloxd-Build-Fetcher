export const id = 75;
export const ids = [75];
export const modules = {
  43647: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      recoverReplayTails: () => mC
    });
    var IC = zC(43541),
      wC = zC(53),
      cC = zC(43527),
      gC = zC(43498),
      yC = zC(43537),
      kC = zC(1555);
    const GC = 35e3;
    async function vC(CC, FC, zC) {
      const IC = {
          token: CC.token,
          sequence: FC
        },
        wC = (0, kC.n)(GC),
        cC = void 0 === zC ? wC : (0, kC.g)([zC, wC]);
      let gC = !1;
      try {
        const FC = await fetch(CC.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(IC),
          signal: cC
        });
        if (503 === FC.status) {
          const {
            reason: CC
          } = await FC.json();
          gC = "release_retrying" === CC || "shutting_down" === CC
        }
        if (!FC.ok) throw new Error(`HTTP ${FC.status}`);
        const zC = await FC.json();
        return "stored" === zC.outcome ? zC.stored : null
      } catch (yC) {
        if (cC.aborted || gC) throw yC;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${FC}; uploading it from the journal.`, yC), null
      }
    }
    var pC = zC(43561),
      nC = zC(43610),
      MC = zC(8099),
      NC = zC(43639);
    async function iC(CC, FC, zC, IC) {
      var wC;
      const cC = null === (wC = FC.endpoints) || void 0 === wC ? void 0 : wC.timeline;
      let gC = 0;
      if (void 0 === cC || 0 === zC.timeline.length) return {
        outcome: "done",
        sentEvents: gC
      };
      const yC = [...zC.timeline].sort(((CC, FC) => CC.event.timestampMs - FC.event.timestampMs)).map((CC => {
          let {
            event: FC
          } = CC;
          return FC
        })),
        kC = (0, NC.j)(FC.uploadToken, yC, cC, CC.nowMs());
      for (const [GC, vC] of kC.entries()) {
        if (!CC.mayStartUpload()) return {
          outcome: "retryLater",
          sentEvents: gC
        };
        const FC = await CC.postTimeline(cC.url, {
          ...vC,
          sentAtMs: CC.nowMs()
        });
        if ("retryLater" === FC) return {
          outcome: FC,
          sentEvents: gC
        };
        if ("refused" === FC) {
          for (const {
              uuid: CC
            }
            of kC.slice(GC).flatMap((CC => CC.events))) IC.timelineUuids.push(CC);
          return {
            outcome: "done",
            sentEvents: gC
          }
        }
        for (const {
            uuid: CC
          }
          of vC.events) IC.timelineUuids.push(CC);
        "uploaded" === FC && (gC += vC.events.length)
      }
      return {
        outcome: "done",
        sentEvents: gC
      }
    }
    var tC = zC(43564);
    async function JC(CC, FC, zC) {
      if (!CC.mayStartUpload()) return "retryLater";
      const {
        kind: IC,
        sequence: wC,
        contentType: cC
      } = zC;
      let gC;
      try {
        gC = await zC.bytes()
      } catch (yC) {
        return console.warn(`Session replay couldn't mux late ${IC} segment ${wC}; skipping it.`, yC), "refused"
      }
      try {
        const zC = CC.transportFor(FC),
          yC = await zC.requestPutUrl({
            uploadToken: FC.uploadToken,
            kind: IC,
            sequence: wC,
            contentType: cC,
            byteLength: gC.byteLength,
            late: !0
          });
        return "rejected" in yC ? (console.warn(`Session replay late ${IC} segment ${wC} refused: ${yC.reason}`), yC.retryable ? "retryLater" : "refused") : (await zC.put(yC.uploadUrl, gC, cC, yC.ifNoneMatch), "uploaded")
      } catch (yC) {
        return console.warn(`Session replay late ${IC} segment ${wC} upload failed; trying again later.`, yC), "retryLater"
      }
    }
    async function fC(CC, FC, zC) {
      var IC;
      const wC = CC.nowMs(),
        cC = (null !== (IC = zC.domSegments) && void 0 !== IC ? IC : []).filter((CC => CC.endMs <= wC));
      for (const gC of [...zC.videoSegments, ...zC.telemetrySegments, ...cC]) zC.endedAtMs = Math.max(zC.endedAtMs, gC.endMs);
      for (const gC of (0, tC.e)({
          uploadToken: FC.uploadToken,
          manifest: zC,
          creatorGrants: [],
          late: !0
        })) {
        const zC = await CC.postManifest(FC, gC);
        if ("uploaded" !== zC) return zC
      }
      return "uploaded"
    }
    var UC = zC(43656),
      SC = zC(43678),
      PC = zC(43723),
      WC = zC(43761),
      VC = zC(43741);
    class aC {
      constructor(CC, FC, zC, IC, wC) {
        this.frameDurationS = zC, this.onFragment = wC, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = FC, this.lastTimestampUs = FC;
        const cC = CC => {
          this.boxes.push(CC)
        };
        this.output = new UC.c({
          format: new SC.m({
            fastStart: "fragmented",
            minimumFragmentDuration: IC,
            onFtyp: cC,
            onMoov: cC,
            onMoof: cC,
            onMdat: CC => {
              cC(CC), this.fragmentDone()
            }
          }),
          target: new PC.f
        }), this.source = new WC.i(CC), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(CC, FC) {
        const zC = new Uint8Array(CC.byteLength);
        CC.copyTo(zC), this.addData(zC, CC.type, CC.timestamp, FC)
      }
      addData(CC, FC, zC, IC) {
        const wC = new VC.e(CC, FC, (zC - this.firstTimestampUs) / 1e6, this.frameDurationS),
          cC = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, zC), this.pending = this.pending.then((() => (this.addingTimestampUs = zC, this.source.add(wC, cC ? {
          decoderConfig: IC
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var CC;
        const FC = HC(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: FC,
          endUs: null !== (CC = this.addingTimestampUs) && void 0 !== CC ? CC : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function HC(CC) {
      const FC = new Uint8Array(CC.reduce(((CC, FC) => CC + FC.byteLength), 0));
      let zC = 0;
      for (const IC of CC) FC.set(IC, zC), zC += IC.byteLength;
      return FC
    }
    zC(43530);

    function RC(CC, FC, zC, IC) {
      const wC = CC / 1e3 + zC;
      return {
        startMs: wC,
        endMs: wC + FC / 1e3 + 1e3 / IC
      }
    }
    const OC = 2,
      bC = 18e5;

    function xC(CC) {
      const FC = [...CC].sort(((CC, FC) => CC.index - FC.index)),
        zC = [];
      for (const IC of FC) {
        if (0 === zC.length ? !IC.key : IC.index !== zC[0].index + zC.length) break;
        zC.push(IC)
      }
      return zC
    }

    function ZC(CC, FC) {
      const zC = FC[FC.length - 1].timestampUs - CC.firstTimestampUs,
        {
          startMs: IC,
          endMs: wC
        } = RC(CC.firstTimestampUs, zC, CC.epochOffsetMs, CC.fps);
      return {
        startMs: Math.round(IC),
        endMs: Math.round(wC),
        width: CC.width,
        height: CC.height,
        codec: CC.codec
      }
    }
    async function EC(CC, FC) {
      const zC = [],
        IC = new aC(CC.containerCodec, CC.firstTimestampUs, 1 / CC.fps, OC, (CC => {
          let {
            bytes: FC
          } = CC;
          zC.push(FC)
        }));
      for (const wC of FC) IC.addData(wC.data, wC.key ? "key" : "delta", wC.timestampUs, CC.decoderConfig);
      return await IC.finish(), HC(zC).buffer
    }

    function QC(CC, FC, zC) {
      var IC;
      const wC = null === (IC = CC.videoProgress) || void 0 === IC ? void 0 : IC.find((CC => CC.segmentId === FC));
      return void 0 !== wC && (null === zC || wC.partsLanded > zC.partsLanded) ? wC : zC
    }
    async function DC(CC, FC, zC, IC) {
      const {
        partJoiner: wC
      } = FC;
      if (void 0 === wC) return zC;
      const cC = CC.nowMs() > FC.manifest.endedAtMs + bC,
        gC = new Map;
      for (const {
          header: kC,
          sequence: GC,
          progress: vC
        }
        of zC.video)
        if (null !== GC && null === QC(FC, kC.segmentId, vC)) {
          let FC;
          try {
            FC = await CC.releaseJoined(wC, GC)
          } catch (yC) {
            if (!cC) {
              IC.add(kC.segmentId);
              continue
            }
            console.warn(`Session replay's part joiner didn't answer about video segment ${GC} in time; uploading it from the journal.`, yC), FC = null
          }
          null !== FC && gC.set(kC.segmentId, FC)
        } return {
        ...zC,
        joined: gC
      }
    }

    function uC(CC, FC) {
      let zC = CC.video.reduce(((CC, FC) => {
        let {
          sequence: zC
        } = FC;
        return null === zC ? CC : Math.max(CC, zC + 1)
      }), FC.nextVideoSequence);
      return {
        segments: [...CC.video].sort(((CC, FC) => CC.header.segmentId - FC.header.segmentId)).map((IC => {
          var wC, cC, gC;
          let {
            header: yC,
            sequence: kC,
            progress: GC,
            chunks: vC
          } = IC;
          const pC = QC(FC, yC.segmentId, GC),
            nC = null === (wC = CC.joined) || void 0 === wC ? void 0 : wC.get(yC.segmentId),
            MC = null !== kC && void 0 !== nC ? {
              sequence: kC,
              ...nC.meta
            } : null !== kC && null !== pC ? {
              sequence: kC,
              ...pC.meta,
              startMs: Math.round(pC.meta.startMs),
              endMs: Math.round(pC.meta.endMs),
              parts: pC.partsLanded
            } : null,
            NC = null !== (cC = null !== (gC = null === nC || void 0 === nC ? void 0 : nC.completeUntilUs) && void 0 !== gC ? gC : null === pC || void 0 === pC ? void 0 : pC.completeUntilUs) && void 0 !== cC ? cC : null,
            iC = xC(null === NC ? vC : vC.filter((CC => CC.timestampUs >= NC))),
            tC = 0 === iC.length ? null : {
              sequence: zC++,
              header: {
                ...yC,
                firstTimestampUs: iC[0].timestampUs
              },
              chunks: iC
            };
          return {
            segmentId: yC.segmentId,
            landed: MC,
            tail: tC
          }
        })),
        nextSequence: zC
      }
    }
    const qC = 6e5;

    function dC(CC, FC) {
      var zC;
      let IC = CC.dom.reduce(((CC, FC) => {
        let {
          sequence: zC
        } = FC;
        return Math.max(CC, zC + 1)
      }), null !== (zC = FC.nextDomSequence) && void 0 !== zC ? zC : 0);
      const wC = [...CC.domTails].sort(((CC, FC) => CC.chunkIndex - FC.chunkIndex || CC.fromChar - FC.fromChar)),
        cC = [];
      for (const gC of wC) {
        const CC = cC[cC.length - 1],
          FC = (null === CC || void 0 === CC ? void 0 : CC.chunkIndex) === gC.chunkIndex;
        gC.fromChar === (FC ? CC.text.length : 0) && (FC ? (CC.text += gC.text, CC.last = gC) : cC.push({
          chunkIndex: gC.chunkIndex,
          sequence: IC++,
          text: gC.text,
          last: gC
        }))
      }
      return {
        tails: cC,
        nextSequence: IC
      }
    }
    async function hC(CC, FC) {
      const zC = {
        recordingId: FC.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (CC.nowMs() > CC.lateUploadUntilMs(FC) - qC) return {
        ...zC,
        outcome: "expired"
      };
      const IC = new Set;
      let wC;
      try {
        wC = await DC(CC, FC, await CC.store.read(FC), IC)
      } catch (PC) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${FC.recordingId}; trying again later.`, PC), {
          ...zC,
          outcome: "retryLater"
        }
      }
      const cC = [],
        gC = {
          ...FC.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...wC.dom.length + wC.domTails.length > 0 ? {
            domSegments: cC
          } : {}
        },
        yC = () => gC.videoSegments.length + gC.telemetrySegments.length + cC.length > 0,
        kC = uC(wC, FC),
        GC = dC(wC, FC),
        vC = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let pC = !1;
      const nC = async () => {
        if (0 !== vC.timelineUuids.length) try {
          await CC.store.forgetSent(FC, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: vC.timelineUuids
          })
        } catch (PC) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${FC.recordingId} from its journal.`, PC)
        }
      }, MC = async wC => {
        let cC = !1;
        if (yC()) {
          const yC = await fC(CC, FC, gC);
          if ("retryLater" === wC && "uploaded" === yC) {
            cC = !0;
            try {
              var pC;
              const zC = GC.tails.find((CC => {
                  let {
                    chunkIndex: FC
                  } = CC;
                  return !vC.domTailChunks.includes(FC)
                })),
                IC = null !== (pC = null === zC || void 0 === zC ? void 0 : zC.sequence) && void 0 !== pC ? pC : GC.nextSequence;
              await CC.store.forgetSent({
                ...FC,
                nextVideoSequence: kC.nextSequence,
                nextDomSequence: IC
              }, vC)
            } catch (PC) {
              console.warn(`Session replay couldn't drop what it sent of ${FC.recordingId} from its journal.`, PC)
            }
          }
          if ("refused" === yC && IC.size > 0) return {
            ...zC,
            outcome: "refused"
          }
        }
        return "retryLater" !== wC || cC || await nC(), {
          ...zC,
          outcome: wC
        }
      };
      for (const {
          segmentId: iC,
          landed: fC,
          tail: WC
        }
        of kC.segments)
        if (!IC.has(iC)) {
          if (null !== fC && gC.videoSegments.push(fC), null !== WC) {
            const IC = await JC(CC, FC, {
              kind: "video",
              sequence: WC.sequence,
              contentType: "video/mp4",
              bytes: () => CC.mux(WC.header, WC.chunks)
            });
            if ("retryLater" === IC) return await MC(IC);
            "refused" === IC ? pC = !0 : (gC.videoSegments.push({
              sequence: WC.sequence,
              ...ZC(WC.header, WC.chunks)
            }), zC.videoSegments++)
          }
          vC.videoSegmentIds.push(iC)
        } const NC = [...wC.telemetry].sort(((CC, FC) => CC.sequence - FC.sequence));
      for (const iC of NC) {
        const IC = iC.landed ? "uploaded" : await JC(CC, FC, {
          kind: "telemetry",
          sequence: iC.sequence,
          contentType: "application/octet-stream",
          bytes: async () => iC.bytes
        });
        if ("retryLater" === IC) return await MC(IC);
        vC.telemetrySequences.push(iC.sequence), "refused" !== IC ? (gC.telemetrySegments.push({
          sequence: iC.sequence,
          startMs: Math.round(iC.startMs),
          endMs: Math.round(iC.endMs)
        }), zC.telemetrySegments++) : pC = !0
      }
      const tC = [...wC.dom].sort(((CC, FC) => CC.sequence - FC.sequence));
      for (const {
          sequence: iC,
          chunk: fC,
          bytes: WC
        }
        of tC) {
        const IC = null === WC ? "uploaded" : await JC(CC, FC, {
          kind: "dom",
          sequence: iC,
          contentType: "application/octet-stream",
          bytes: async () => WC
        });
        if ("retryLater" === IC) return await MC(IC);
        vC.domSequences.push(iC), cC.push({
          sequence: iC,
          ...fC
        }), "uploaded" === IC && zC.domSegments++
      }
      for (const {
          chunkIndex: iC,
          sequence: fC,
          text: WC,
          last: VC
        }
        of GC.tails) {
        let IC;
        const wC = await JC(CC, FC, {
          kind: "dom",
          sequence: fC,
          contentType: "application/octet-stream",
          bytes: async () => (IC = await CC.packDom(WC), IC.bytes.buffer)
        });
        if ("retryLater" === wC) return await MC(wC);
        if (vC.domTailChunks.push(iC), "refused" === wC) {
          pC = !0;
          continue
        }
        const {
          bytes: gC,
          inflatedBytes: yC
        } = IC, {
          startMs: kC,
          endMs: GC,
          summary: nC
        } = VC;
        cC.push({
          sequence: fC,
          startMs: kC,
          endMs: GC,
          byteLength: gC.byteLength,
          summary: {
            ...nC,
            size: yC
          }
        }), zC.domSegments++
      }
      const UC = await iC(CC, FC, wC, vC);
      if (zC.timelineEvents = UC.sentEvents, IC.size > 0 || "retryLater" === UC.outcome) return await MC("retryLater");
      if (!yC()) return pC ? {
        ...zC,
        outcome: "refused"
      } : UC.sentEvents > 0 ? {
        ...zC,
        outcome: "uploaded"
      } : zC;
      const SC = await fC(CC, FC, gC);
      return "retryLater" === SC && await nC(), {
        ...zC,
        outcome: SC
      }
    }
    async function TC(CC) {
      const FC = [];
      for (const IC of await CC.store.listRecordings()) {
        let wC = {
          recordingId: IC.recordingId,
          outcome: "live",
          videoSegments: 0,
          telemetrySegments: 0,
          domSegments: 0,
          timelineEvents: 0
        };
        try {
          await CC.withLock(IC.recordingId, (async () => {
            const FC = (await CC.store.listRecordings()).find((CC => {
              let {
                recordingId: FC
              } = CC;
              return FC === IC.recordingId
            }));
            if (void 0 !== FC) {
              try {
                wC = await hC(CC, FC)
              } catch (zC) {
                console.warn(`Session replay couldn't recover what an earlier page load left of ${IC.recordingId}; forgetting it.`, zC), wC = {
                  ...wC,
                  outcome: "failed"
                }
              }
              "retryLater" !== wC.outcome && await CC.store.deleteRecording(IC.recordingId)
            } else wC = {
              ...wC,
              outcome: "nothing"
            }
          }))
        } catch (zC) {
          console.warn(`Session replay couldn't forget ${IC.recordingId}'s journal.`, zC)
        }
        FC.push(wC)
      }
      return FC
    }
    var BC = zC(43572),
      XC = zC(43580);
    async function mC() {
      const CC = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!nC.c.supported || void 0 === CC) return;
      const FC = new nC.c,
        zC = new BC.d,
        kC = new cC.c,
        GC = await TC({
          store: FC,
          transportFor: CC => {
            var FC;
            return new XC.d((null !== (FC = CC.endpoints) && void 0 !== FC ? FC : (0, yC.c)()).segmentUploadUrl, {
              relay: zC.for(CC)
            })
          },
          postManifest: (CC, FC) => {
            var zC;
            return (0, pC.c)((null !== (zC = CC.endpoints) && void 0 !== zC ? zC : (0, yC.c)()).manifestUrl, FC)
          },
          withLock: async (FC, zC) => {
            await CC.request((0, MC.s)(FC), {
              ifAvailable: !0
            }, (async CC => {
              null !== CC && await zC()
            }))
          },
          postTimeline: NC.d,
          mux: EC,
          packDom: CC => kC.pack(CC).catch((() => (0, gC.c)(CC))),
          releaseJoined: vC,
          nowMs: Date.now,
          lateUploadUntilMs: CC => {
            var FC;
            return null !== (FC = CC.lateUploadUntilMs) && void 0 !== FC ? FC : CC.expiresAtMs + IC.h
          },
          mayStartUpload: () => !0
        }).finally((() => {
          kC.close()
        }));
      for (const IC of GC) "live" !== IC.outcome && console.info(`Session replay: ${IC.outcome} what an earlier page load left of ${IC.recordingId} (${IC.videoSegments} video, ${IC.telemetrySegments} telemetry, ${IC.domSegments} page recording, ${IC.timelineEvents} timeline events).`);
      0 === (await FC.listRecordings()).length && wC.k.removeItem(MC.m)
    }
  },
  43639: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      h: () => yC,
      j: () => gC
    });
    var IC = zC(43555),
      wC = zC(1555);
    const cC = 3e4;

    function gC(CC, FC, zC, wC) {
      const cC = (0, IC.j)(JSON.stringify({
          uploadToken: CC,
          sentAtMs: wC,
          events: []
        })),
        gC = [];
      let yC = [],
        kC = cC;
      for (const GC of FC) {
        const FC = (0, IC.j)(JSON.stringify(GC)) + 1;
        yC.length > 0 && (yC.length >= zC.maxEvents || kC + FC > zC.maxBodyBytes) && (gC.push({
          uploadToken: CC,
          sentAtMs: wC,
          events: yC
        }), yC = [], kC = cC), yC.push(GC), kC += FC
      }
      return yC.length > 0 && gC.push({
        uploadToken: CC,
        sentAtMs: wC,
        events: yC
      }), gC
    }
    async function yC(CC) {
      if (!CC.ok) return {
        outcome: 408 === CC.status || 429 === CC.status || CC.status >= 500 ? "retryLater" : "dropped"
      };
      const FC = await CC.json();
      return "rejected" in FC ? {
        outcome: FC.retryable ? "retryLater" : "refused",
        reason: FC.reason
      } : {
        outcome: "sent"
      }
    }
    async function kC(CC, FC, zC) {
      const IC = (0, wC.n)(cC);
      try {
        const cC = await fetch(CC, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(FC),
            signal: void 0 === zC ? IC : (0, wC.g)([IC, zC])
          }),
          {
            outcome: gC,
            reason: kC
          } = await yC(cC);
        return "refused" === gC || "dropped" === gC ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==kC&&void 0!==kC?kC:cC.status}`), gC) : "sent" === gC ? "uploaded" : "retryLater"
      } catch (gC) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", gC), "retryLater"
      }
    }
  },
  43732: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);