export const id = 329;
export const ids = [329];
export const modules = {
  42824: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => IV
    });
    var kV = FV(7312);
    const iV = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function lV(VV) {
      return new Promise(((GV, FV) => {
        VV.onsuccess = () => {
          GV(VV.result)
        }, VV.onerror = () => {
          FV(VV.error)
        }
      }))
    }

    function fV(VV) {
      return new Promise(((GV, FV) => {
        VV.oncomplete = () => {
          GV()
        }, VV.onerror = () => {
          FV(VV.error)
        }, VV.onabort = () => {
          var GV;
          FV(null !== (GV = VV.error) && void 0 !== GV ? GV : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function KV(VV) {
      return IDBKeyRange.bound([VV], [VV, []])
    }

    function yV(VV, GV) {
      return IDBKeyRange.bound([VV, GV], [VV, GV, []])
    }
    class IV {
      constructor() {
        this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
      }
      get working() {
        return !this.failed
      }
      static get supported() {
        try {
          return "undefined" !== typeof indexedDB
        } catch {
          return !1
        }
      }
      putRecording(VV) {
        this.write(["recordings"], (GV => {
          GV.objectStore("recordings").put(VV)
        }))
      }
      putVideoSequence(VV, GV, FV) {
        this.write(["recordings", "videoSequences"], (kV => {
          kV.objectStore("recordings").put(VV), kV.objectStore("videoSequences").put({
            recordingId: VV.recordingId,
            segmentId: GV,
            sequence: FV
          })
        }))
      }
      appendVideo(VV, GV) {
        this.write(["videoHeaders", "videoChunks"], (FV => {
          FV.objectStore("videoHeaders").put(VV);
          const kV = FV.objectStore("videoChunks");
          for (const VV of GV) kV.put(VV)
        }))
      }
      putVideoProgress(VV, GV) {
        this.write(["videoProgress", "videoChunks"], (FV => {
          if (FV.objectStore("videoProgress").put(VV), GV > 0) {
            const {
              recordingId: kV,
              segmentId: iV
            } = VV;
            FV.objectStore("videoChunks").delete(IDBKeyRange.bound([kV, iV, 0], [kV, iV, GV], !1, !0))
          }
        }))
      }
      removeVideoChunks(VV, GV) {
        this.write(["videoChunks"], (FV => {
          FV.objectStore("videoChunks").delete(yV(VV, GV))
        }))
      }
      removeVideo(VV, GV) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (FV => {
          FV.objectStore("videoHeaders").delete([VV, GV]), FV.objectStore("videoChunks").delete(yV(VV, GV)), FV.objectStore("videoSequences").delete([VV, GV]), FV.objectStore("videoProgress").delete([VV, GV])
        }))
      }
      putTelemetry(VV) {
        this.write(["telemetry"], (GV => {
          GV.objectStore("telemetry").put(VV)
        }))
      }
      removeTelemetry(VV, GV) {
        this.write(["telemetry"], (FV => {
          FV.objectStore("telemetry").delete([VV, GV])
        }))
      }
      putDom(VV) {
        this.write(["dom"], (GV => {
          GV.objectStore("dom").put(VV)
        }))
      }
      queueDom(VV, GV, FV) {
        this.write(["recordings", "dom", "domTail"], (kV => {
          kV.objectStore("recordings").put(VV), kV.objectStore("dom").put(GV), kV.objectStore("domTail").delete(yV(GV.recordingId, FV))
        }), (kV => {
          console.warn(`Session replay couldn't journal page recording chunk ${GV.sequence}; a closing tab may lose it.`, kV), this.write(["recordings", "domTail"], (kV => {
            kV.objectStore("recordings").put(VV), kV.objectStore("domTail").delete(yV(GV.recordingId, FV))
          }))
        }))
      }
      putDomTail(VV) {
        this.tailRecordings.add(VV.recordingId), this.write(["domTail"], (GV => {
          GV.objectStore("domTail").put(VV)
        }))
      }
      removeDomTail(VV, GV) {
        this.write(["domTail"], (FV => {
          FV.objectStore("domTail").delete(yV(VV, GV))
        }))
      }
      removeDom(VV, GV) {
        this.write(["dom"], (FV => {
          FV.objectStore("dom").delete([VV, GV])
        }))
      }
      putTimeline(VV) {
        this.write(["timeline"], (GV => {
          GV.objectStore("timeline").put(VV)
        }))
      }
      removeTimeline(VV, GV) {
        0 !== GV.length && this.write(["timeline"], (FV => {
          const kV = FV.objectStore("timeline");
          for (const iV of GV) kV.delete([VV, iV])
        }))
      }
      async listRecordings() {
        const VV = await this.open();
        return await lV(VV.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(VV) {
        const GV = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          FV = KV(VV.recordingId),
          kV = VV => lV(GV.objectStore(VV).getAll(FV)),
          [iV, fV, yV, IV, dV, XV, MV, LV] = await Promise.all([kV("videoHeaders"), kV("videoChunks"), kV("videoSequences"), kV("videoProgress"), kV("telemetry"), kV("dom"), kV("domTail"), kV("timeline")]);
        return {
          recording: VV,
          telemetry: dV,
          dom: XV,
          domTails: MV,
          timeline: LV,
          video: iV.map((VV => {
            var GV, FV, kV;
            return {
              header: VV,
              sequence: null !== (GV = null === (FV = yV.find((GV => GV.segmentId === VV.segmentId))) || void 0 === FV ? void 0 : FV.sequence) && void 0 !== GV ? GV : null,
              progress: null !== (kV = IV.find((GV => GV.segmentId === VV.segmentId))) && void 0 !== kV ? kV : null,
              chunks: fV.filter((GV => GV.segmentId === VV.segmentId))
            }
          }))
        }
      }
      async deleteRecording(VV) {
        const GV = (await this.open()).transaction([...iV], "readwrite");
        GV.objectStore("recordings").delete(VV);
        for (const FV of iV.slice(1)) GV.objectStore(FV).delete(KV(VV));
        await fV(GV)
      }
      async forgetSent(VV, GV) {
        const FV = (await this.open()).transaction([...iV], "readwrite"),
          {
            recordingId: kV
          } = VV;
        FV.objectStore("recordings").put(VV);
        for (const iV of GV.videoSegmentIds) FV.objectStore("videoHeaders").delete([kV, iV]), FV.objectStore("videoChunks").delete(yV(kV, iV)), FV.objectStore("videoSequences").delete([kV, iV]), FV.objectStore("videoProgress").delete([kV, iV]);
        for (const iV of GV.telemetrySequences) FV.objectStore("telemetry").delete([kV, iV]);
        for (const iV of GV.domSequences) FV.objectStore("dom").delete([kV, iV]);
        for (const iV of GV.domTailChunks) FV.objectStore("domTail").delete(yV(kV, iV));
        for (const iV of GV.timelineUuids) FV.objectStore("timeline").delete([kV, iV]);
        await fV(FV)
      }
      write(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV => {
          this.fail(VV)
        };
        if (this.failed) return;
        const kV = kV => {
          try {
            var iV;
            const lV = kV.transaction(VV, "readwrite");
            GV(lV), null === (iV = lV.commit) || void 0 === iV || iV.call(lV), fV(lV).catch(FV)
          } catch (lV) {
            FV(lV)
          }
        };
        null === this.db ? this.open().then(kV, (VV => {
          this.fail(VV)
        })) : kV(this.db)
      }
      fail(VV) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", VV), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const VV = VV => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", VV)
        };
        try {
          const GV = this.db.transaction(["domTail"], "readwrite");
          for (const VV of this.tailRecordings) GV.objectStore("domTail").delete(KV(VV));
          fV(GV).catch(VV)
        } catch (GV) {
          VV(GV)
        }
      }
      open() {
        return this.opening ??= new Promise(((VV, GV) => {
          const FV = indexedDB.open(kV.g, 5);
          FV.onupgradeneeded = VV => {
            const GV = FV.result;
            VV.oldVersion < 1 && (GV.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), GV.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), GV.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), GV.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), GV.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), VV.oldVersion < 2 && GV.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), VV.oldVersion < 3 && GV.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), VV.oldVersion < 4 && GV.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), GV.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let iV = !1;
          FV.onblocked = () => {
            iV = !0, GV(new Error("An older tab holds the upload journal at an earlier version"))
          }, FV.onsuccess = () => {
            iV ? FV.result.close() : (this.db = FV.result, this.db.onversionchange = () => {
              var VV;
              this.dropTails(), null === (VV = this.db) || void 0 === VV || VV.close(), this.db = null, this.opening = null
            }, VV(FV.result))
          }, FV.onerror = () => {
            GV(FV.error)
          }
        })), this.opening
      }
    }
  },
  42778: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      g: () => lV,
      h: () => KV
    });
    var kV = FV(42766);
    const iV = new TextEncoder;

    function lV(VV, GV) {
      return new Blob([iV.encode(`${JSON.stringify(VV)}\n`), GV], {
        type: "text/plain"
      })
    }
    class fV {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = VV, this.relay = GV, this.nowMs = FV, this.refused = !1, this.skipUntilMs = 0
      }
      async send(VV, GV, FV, iV, fV) {
        if (this.goesDirect(GV, FV)) return null;
        const KV = lV({
            token: this.token,
            contentType: FV,
            target: VV
          }, GV),
          yV = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: KV,
            signal: iV
          };
        let IV;
        try {
          const VV = GV.byteLength <= kV.d ? await kV.f.fetch(this.relay.url, yV, KV.size, FV) : await fetch(this.relay.url, yV);
          if (!VV.ok) throw new Error(`HTTP ${VV.status}`);
          if (IV = await VV.json(), "refused" !== IV.outcome && ("forwarded" !== IV.outcome || !Number.isInteger(IV.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(IV)}`)
        } catch (dV) {
          if (!0 === (null === fV || void 0 === fV ? void 0 : fV.aborted)) throw dV;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", dV), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === IV.outcome ? (console.info(`Session replay's part joiner refused to relay (${IV.reason}); uploading straight to storage.`), this.refused = !0, null) : IV.status
      }
      beacon(VV, GV, FV, kV) {
        if (this.goesDirect(GV, FV)) return null;
        const iV = lV({
          token: this.token,
          contentType: FV,
          target: VV
        }, GV);
        return kV.sendUploadBeacon(this.relay.url, iV, iV.size)
      }
      goesDirect(VV, GV) {
        return this.refused || this.nowMs() < this.skipUntilMs || VV.byteLength > this.relay.maxBytes || "video/mp4" === GV
      }
    }

    function KV(VV) {
      return void 0 === (null === VV || void 0 === VV ? void 0 : VV.relay) ? null : new fV(VV.token, VV.relay)
    }
    class yV {
      constructor() {
        this.relays = new Map
      }
      for (VV) {
        let GV = this.relays.get(VV.recordingId);
        return void 0 === GV && (GV = KV(VV.partJoiner), this.relays.set(VV.recordingId, GV)), GV
      }
    }
  },
  42791: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => jV,
      f: () => LV,
      j: () => yV
    });
    var kV = FV(42766),
      iV = FV(1591),
      lV = FV(42783);
    const fV = 1024;

    function KV(VV) {
      return 6e4 + Math.ceil(VV / 16384 * 1e3)
    }

    function yV(VV, GV, FV) {
      const iV = new FormData;
      let lV = GV.byteLength + fV;
      for (const [fV, KV] of Object.entries(VV.fields)) iV.append(fV, KV), lV += (0, kV.h)(fV) + (0, kV.h)(KV);
      return iV.append("file", new Blob([GV], {
        type: FV
      })), {
        form: iV,
        byteLength: lV
      }
    }

    function IV(VV, GV, FV) {
      return new lV.d(`Segment ${VV} failed with ${GV}${null===FV?"":` (${FV})`}`, GV, FV)
    }

    function dV(VV) {
      if (VV < 200 || VV > 299) throw IV("POST", VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function XV(VV, GV) {
      if ((VV < 200 || VV > 299) && (!GV || 412 !== VV)) throw IV("PUT", VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function MV(VV) {
      var GV, FV;
      if (VV.ok) return null;
      let kV;
      try {
        kV = await VV.text()
      } catch (iV) {
        return console.warn("Session replay couldn't read storage's error answer", iV), null
      }
      return null !== (GV = null === (FV = /<Code>([^<]+)<\/Code>/.exec(kV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
    }
    class LV {
      constructor(VV) {
        var GV;
        let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = VV, this.deadline = void 0, this.relay = void 0, this.deadline = FV.deadline, this.relay = null !== (GV = FV.relay) && void 0 !== GV ? GV : null
      }
      requestPutUrl(VV) {
        return this.presign(VV)
      }
      requestPostTargets(VV) {
        return this.presign(VV)
      }
      async presign(VV) {
        const GV = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(VV),
          signal: this.signal(6e4)
        });
        if (!GV.ok) throw new lV.d(`Segment presign failed with ${GV.status}`, GV.status);
        return await GV.json()
      }
      async put(VV, GV, FV, iV) {
        const lV = await this.sendThroughRelay({
          method: "PUT",
          url: VV,
          ifNoneMatch: iV
        }, GV, FV);
        if (null !== lV) return void XV(lV, iV);
        const fV = {
            method: "PUT",
            headers: {
              "Content-Type": FV,
              ...iV ? {
                "If-None-Match": "*"
              } : {}
            },
            body: GV,
            signal: this.signal(KV(GV.byteLength))
          },
          yV = GV.byteLength <= kV.d ? await kV.f.fetch(VV, fV, GV.byteLength, FV) : await fetch(VV, fV);
        XV(yV.status, iV, await MV(yV))
      }
      async post(VV, GV, FV) {
        const iV = await this.sendThroughRelay({
          method: "POST",
          url: VV.url,
          fields: VV.fields
        }, GV, FV);
        if (null !== iV) return void dV(iV);
        const {
          form: lV,
          byteLength: fV
        } = yV(VV, GV, FV), IV = {
          method: "POST",
          body: lV,
          signal: this.signal(KV(fV))
        }, XV = fV <= kV.d ? await kV.f.fetch(VV.url, IV, fV, FV) : await fetch(VV.url, IV);
        dV(XV.status, await MV(XV))
      }
      async sendThroughRelay(VV, GV, FV) {
        return null === this.relay ? null : await this.relay.send(VV, GV, FV, this.signal(KV(GV.byteLength)), this.deadline)
      }
      signal(VV) {
        const GV = (0, iV.w)(VV);
        return void 0 === this.deadline ? GV : (0, iV.m)([this.deadline, GV])
      }
    }
    class jV {
      async requestPutUrl(VV) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(VV) {
        return {
          targets: Array.from({
            length: VV.parts.count
          }, (() => ({
            url: "",
            fields: {}
          }))),
          expiresInSecs: 900
        }
      }
      put() {
        return Promise.resolve()
      }
      post() {
        return Promise.resolve()
      }
    }
  },
  42742: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(41449),
      iV = FV.n(kV);

    function lV() {
      return iV()('(()=>{var VV={11:(VV,GV,FV)=>{function kV(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function iV(VV){return VV instanceof Uint8Array&&(!kV()||!Buffer.isBuffer(VV))}function lV(VV){return VV instanceof ArrayBuffer}function fV(VV){return!!kV()&&Buffer.isBuffer(VV)}var KV=FV(19).e,yV=FV(25).d,IV="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";GV.e=function(VV){if(!iV(VV)&&!lV(VV)&&!fV(VV))throw new TypeError(IV);var GV=!1,FV=!1;iV(VV)?GV=!0:lV(VV)&&(FV=!0,VV=new Uint8Array(VV));var kV,KV,dV,XV=new yV(VV),MV=XV.maxCompressedLength();if(GV?(kV=new Uint8Array(MV),dV=XV.compressToBuffer(kV)):FV?(kV=new ArrayBuffer(MV),KV=new Uint8Array(kV),dV=XV.compressToBuffer(KV)):(kV=Buffer.alloc(MV),dV=XV.compressToBuffer(kV)),!kV.slice){var LV=new Uint8Array(Array.prototype.slice.call(kV,0,dV));if(GV)return LV;if(FV)return LV.buffer;throw new Error("Not implemented")}return kV.slice(0,dV)}},25:(VV,GV)=>{var FV=new Array(15);function kV(VV,GV){return 506832829*VV>>>GV}function iV(VV,GV){return VV[GV]+(VV[GV+1]<<8)+(VV[GV+2]<<16)+(VV[GV+3]<<24)}function lV(VV,GV,FV){return VV[GV]===VV[FV]&&VV[GV+1]===VV[FV+1]&&VV[GV+2]===VV[FV+2]&&VV[GV+3]===VV[FV+3]}function fV(VV,GV,FV,kV,iV){return FV<=60?(kV[iV]=FV-1<<2,iV+=1):FV<256?(kV[iV]=240,kV[iV+1]=FV-1,iV+=2):(kV[iV]=244,kV[iV+1]=FV-1&255,kV[iV+2]=FV-1>>>8,iV+=3),function(VV,GV,FV,kV,iV){var lV;for(lV=0;lV<iV;lV++)FV[kV+lV]=VV[GV+lV]}(VV,GV,kV,iV,FV),iV+FV}function KV(VV,GV,FV,kV){return kV<12&&FV<2048?(VV[GV]=1+(kV-4<<2)+(FV>>>8<<5),VV[GV+1]=255&FV,GV+2):(VV[GV]=2+(kV-1<<2),VV[GV+1]=255&FV,VV[GV+2]=FV>>>8,GV+3)}function yV(VV,GV,FV,kV){for(;kV>=68;)GV=KV(VV,GV,FV,64),kV-=64;return kV>64&&(GV=KV(VV,GV,FV,60),kV-=60),KV(VV,GV,FV,kV)}function IV(VV,GV,KV,IV,dV){for(var XV=1;1<<XV<=KV&&XV<=14;)XV+=1;var MV=32-(XV-=1);"undefined"===typeof FV[XV]&&(FV[XV]=new Uint16Array(1<<XV));var LV,jV=FV[XV];for(LV=0;LV<jV.length;LV++)jV[LV]=0;var RV,eV,gV,YV,wV,oV,OV,tV,qV,AV,TV=GV+KV,cV=GV,pV=GV,aV=!0;if(KV>=15)for(RV=TV-15,gV=kV(iV(VV,GV+=1),MV);aV;){oV=32,YV=GV;do{if(eV=gV,OV=oV>>>5,oV+=1,YV=(GV=YV)+OV,GV>RV){aV=!1;break}gV=kV(iV(VV,YV),MV),wV=cV+jV[eV],jV[eV]=GV-cV}while(!lV(VV,GV,wV));if(!aV)break;dV=fV(VV,pV,GV-pV,IV,dV);do{for(tV=GV,qV=4;GV+qV<TV&&VV[GV+qV]===VV[wV+qV];)qV+=1;if(GV+=qV,dV=yV(IV,dV,tV-wV,qV),pV=GV,GV>=RV){aV=!1;break}jV[kV(iV(VV,GV-1),MV)]=GV-1-cV,wV=cV+jV[AV=kV(iV(VV,GV),MV)],jV[AV]=GV-cV}while(lV(VV,GV,wV));if(!aV)break;gV=kV(iV(VV,GV+=1),MV)}return pV<TV&&(dV=fV(VV,pV,TV-pV,IV,dV)),dV}function dV(VV){this.array=VV}dV.prototype.maxCompressedLength=function(){var VV=this.array.length;return 32+VV+Math.floor(VV/6)},dV.prototype.compressToBuffer=function(VV){var GV,FV=this.array,kV=FV.length,iV=0,lV=0;for(lV=function(VV,GV,FV){do{GV[FV]=127&VV,(VV>>>=7)>0&&(GV[FV]+=128),FV+=1}while(VV>0);return FV}(kV,VV,lV);iV<kV;)lV=IV(FV,iV,GV=Math.min(kV-iV,65536),VV,lV),iV+=GV;return lV},GV.d=dV},19:(VV,GV)=>{var FV=[0,255,65535,16777215,4294967295];function kV(VV,GV,FV,kV,iV){var lV;for(lV=0;lV<iV;lV++)FV[kV+lV]=VV[GV+lV]}function iV(VV,GV,FV,kV){var iV;for(iV=0;iV<kV;iV++)VV[GV+iV]=VV[GV-FV+iV]}function lV(VV){this.array=VV,this.pos=0}lV.prototype.readUncompressedLength=function(){for(var VV,GV,FV=0,kV=0;kV<32&&this.pos<this.array.length;){if(VV=this.array[this.pos],this.pos+=1,(GV=127&VV)<<kV>>>kV!==GV)return-1;if(FV|=GV<<kV,VV<128)return FV;kV+=7}return-1},lV.prototype.uncompressToBuffer=function(VV){for(var GV,lV,fV,KV,yV=this.array,IV=yV.length,dV=this.pos,XV=0;dV<yV.length;)if(GV=yV[dV],dV+=1,0===(3&GV)){if((lV=1+(GV>>>2))>60){if(dV+3>=IV)return!1;fV=lV-60,lV=1+((lV=yV[dV]+(yV[dV+1]<<8)+(yV[dV+2]<<16)+(yV[dV+3]<<24))&FV[fV]),dV+=fV}if(dV+lV>IV)return!1;kV(yV,dV,VV,XV,lV),dV+=lV,XV+=lV}else{switch(3&GV){case 1:lV=4+(GV>>>2&7),KV=yV[dV]+(GV>>>5<<8),dV+=1;break;case 2:if(dV+1>=IV)return!1;lV=1+(GV>>>2),KV=yV[dV]+(yV[dV+1]<<8),dV+=2;break;case 3:if(dV+3>=IV)return!1;lV=1+(GV>>>2),KV=yV[dV]+(yV[dV+1]<<8)+(yV[dV+2]<<16)+(yV[dV+3]<<24),dV+=4}if(0===KV||KV>XV)return!1;iV(VV,XV,KV,lV),XV+=lV}return!0},GV.e=lV}},GV={};var FV=function FV(kV){var iV=GV[kV];if(void 0!==iV)return iV.exports;var lV=GV[kV]={exports:{}};return VV[kV](lV,lV.exports,FV),lV.exports}(11);function kV(VV){const GV=(new TextEncoder).encode(VV);return{bytes:(0,FV.e)(GV),inflatedBytes:GV.byteLength}}const iV=self;self.onmessage=VV=>{const{id:GV,text:FV}=VV.data,lV={id:GV,...kV(FV)};iV.postMessage(lV,[lV.bytes.buffer])}})();', "Worker", void 0, FV.p + "replayDomChunk.worker.964611a7.worker.js")
    }
    class fV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = VV, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(VV) {
        return new Promise(((GV, FV) => {
          var kV;
          const iV = null !== (kV = this.worker) && void 0 !== kV ? kV : this.start();
          if (null === iV) return void FV(this.failure);
          const lV = this.nextId++;
          this.waiting.set(lV, {
            resolve: GV,
            reject: FV
          });
          const fV = {
            id: lV,
            text: VV
          };
          iV.postMessage(fV), this.watchdog ??= this.startWatchdog()
        }))
      }
      forgetWaiting() {
        this.waiting.clear(), this.stopWatchdog()
      }
      close() {
        this.fail(new Error("page recording packer closed"))
      }
      start() {
        if (null !== this.failure) return null;
        try {
          this.worker = new lV
        } catch (VV) {
          return this.broke(`didn't start: ${String(VV)}`), null
        }
        return this.worker.onmessage = VV => {
          const {
            id: GV,
            bytes: FV,
            inflatedBytes: kV
          } = VV.data, iV = this.waiting.get(GV);
          this.waiting.delete(GV), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === iV || void 0 === iV || iV.resolve({
            bytes: FV,
            inflatedBytes: kV
          })
        }, this.worker.onerror = VV => {
          this.broke(VV.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const VV = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - VV > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(VV) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${VV}`), this.fail(new Error(`page recording worker failed: ${VV}`))
      }
      fail(VV) {
        var GV;
        this.failure ??= VV, this.stopWatchdog(), null === (GV = this.worker) || void 0 === GV || GV.terminate(), this.worker = null;
        for (const {
            reject: FV
          }
          of this.waiting.values()) FV(VV);
        this.waiting.clear()
      }
    }
  },
  42730: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(42732);

    function iV(VV) {
      const GV = (new TextEncoder).encode(VV);
      return {
        bytes: (0, kV.b)(GV),
        inflatedBytes: GV.byteLength
      }
    }
  },
  42744: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => lV
    });
    const kV = 20;
    let iV = Date.now() - performance.now();

    function lV() {
      const VV = performance.now(),
        GV = Date.now();
      return Math.abs(GV - (VV + iV)) > kV && (iV = GV - VV), VV + iV
    }
  },
  42749: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV
    });
    var kV = FV(42754),
      iV = FV(42759),
      lV = FV(1572);

    function fV() {
      return {
        segmentUploadUrl: `${lV.clientSideServerUrls.indexUrl}${kV.o}`,
        manifestUrl: `${lV.clientSideServerUrls.indexUrl}${kV.i}`,
        timeline: {
          url: `${lV.clientSideServerUrls.indexUrl}${iV.k}`,
          maxEvents: iV.d,
          maxBodyBytes: iV.b
        }
      }
    }
  },
  42766: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => iV,
      f: () => fV,
      h: () => lV
    });
    var kV = FV(2290);
    const iV = 32768;

    function lV(VV) {
      return (new TextEncoder).encode(VV).byteLength
    }
    const fV = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(VV, GV, FV, iV, lV) {
        if (this.inFlightBytes + FV > 49152) return await fetch(VV, GV);
        this.inFlightBytes += FV, this.countLabel(iV, 1), null === lV || void 0 === lV || lV(!0);
        const fV = () => {
          this.inFlightBytes -= FV, this.countLabel(iV, -1)
        };
        let KV;
        try {
          KV = await fetch(VV, {
            ...GV,
            keepalive: !0
          })
        } catch (IV) {
          var yV;
          if (fV(), null !== (yV = GV.signal) && void 0 !== yV && yV.aborted || (0, kV.e)()) throw IV;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", IV), null === lV || void 0 === lV || lV(!1), await fetch(VV, GV)
        }
        return fV(), KV
      }
      isInFlight(VV) {
        var GV;
        return (null !== (GV = this.inFlightLabels.get(VV)) && void 0 !== GV ? GV : 0) > 0
      }
      sendBeacon(VV, GV) {
        const FV = lV(GV);
        return !(this.inFlightBytes + FV > 57344) && this.beaconSent(navigator.sendBeacon(VV, new Blob([GV], {
          type: "text/plain"
        })), FV)
      }
      sendUploadBeacon(VV, GV, FV) {
        return !(this.inFlightBytes + FV > 40960) && this.beaconSent(navigator.sendBeacon(VV, GV), FV)
      }
      countLabel(VV, GV) {
        var FV;
        void 0 !== VV && this.inFlightLabels.set(VV, (null !== (FV = this.inFlightLabels.get(VV)) && void 0 !== FV ? FV : 0) + GV)
      }
      beaconSent(VV, GV) {
        return VV && (this.inFlightBytes += GV, setTimeout((() => {
          this.inFlightBytes -= GV
        }), 1e4)), VV
      }
    }
  },
  42770: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(42766),
      iV = FV(1591);
    const lV = 6e4;
    async function fV(VV, GV) {
      const FV = JSON.stringify(GV);
      try {
        const GV = await kV.f.fetch(VV, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: FV,
          signal: (0, iV.w)(lV)
        }, (0, kV.h)(FV));
        return await async function(VV) {
          if (!VV.ok) return 413 === VV.status ? "refused" : "retryLater";
          const GV = await VV.json();
          return "rejected" in GV ? (console.warn(`Session replay manifest refused: ${GV.reason}`), GV.retryable ? "retryLater" : "refused") : "uploaded"
        }(GV)
      } catch (fV) {
        return console.warn("Session replay manifest upload failed.", fV), "retryLater"
      }
    }
  },
  42774: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      e: () => yV
    });
    var kV = FV(42766);
    const iV = 16384,
      lV = 100,
      fV = (0, kV.h)(',"domSegments":[]');

    function KV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iV;
      const {
        domSegments: KV,
        ...yV
      } = VV.manifest, IV = () => ({
        ...VV,
        manifest: {
          ...yV,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), dV = (0, kV.h)(JSON.stringify(IV())), XV = [];
      let MV = {
          request: IV(),
          items: []
        },
        LV = dV;
      const jV = (VV, GV) => {
          var FV;
          return "domSegments" === GV ? null !== (FV = VV.manifest.domSegments) && void 0 !== FV ? FV : [] : "creatorGrants" === GV ? VV.creatorGrants : VV.manifest[GV]
        },
        RV = (VV, GV, FV) => FV + (VV.length > 0 ? 1 : "domSegments" === GV.list ? fV : 0);
      for (const iV of GV) {
        const VV = (0, kV.h)(JSON.stringify(iV.value));
        let GV = jV(MV.request, iV.list);
        MV.items.length > 0 && (LV + RV(GV, iV, VV) > FV || GV.length >= lV) && (XV.push(MV), MV = {
          request: IV(),
          items: []
        }, LV = dV, GV = jV(MV.request, iV.list)), LV += RV(GV, iV, VV), "domSegments" === iV.list && (MV.request.manifest.domSegments = GV), GV.push(iV.value), MV.items.push(iV)
      }
      return XV.push(MV), XV
    }

    function yV(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV;
      return KV(VV, function(VV) {
        var GV;
        return [...VV.creatorGrants.map((VV => ({
          list: "creatorGrants",
          value: VV
        }))), ...VV.manifest.games.map((VV => ({
          list: "games",
          value: VV
        }))), ...VV.manifest.videoSegments.map((VV => ({
          list: "videoSegments",
          value: VV
        }))), ...VV.manifest.telemetrySegments.map((VV => ({
          list: "telemetrySegments",
          value: VV
        }))), ...(null !== (GV = VV.manifest.domSegments) && void 0 !== GV ? GV : []).map((VV => ({
          list: "domSegments",
          value: VV
        })))]
      }(VV), GV).map((VV => {
        let {
          request: GV
        } = VV;
        return GV
      }))
    }
  },
  42783: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    class kV extends Error {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(VV), this.status = GV, this.storageCode = FV
      }
    }
  },
  42759: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => iV,
      d: () => lV,
      g: () => fV,
      i: () => KV,
      k: () => kV
    });
    const kV = "/index/replay/timeline",
      iV = 102400,
      lV = 100,
      fV = 64,
      KV = 32768
  },
  42754: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => yV,
      i: () => iV,
      m: () => lV,
      o: () => kV,
      q: () => fV
    });
    const kV = "/index/replay/segment-upload-url",
      iV = "/index/replay/manifest";
    const lV = 65536;

    function fV(VV) {
      return {
        count: Math.ceil(VV.segmentDurationMs / VV.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * VV.bitrate / 8 * (VV.partDurationMs / 1e3)) + 32768
      }
    }
    const KV = 24576,
      yV = (Math.ceil(KV / 3), 432e5)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);