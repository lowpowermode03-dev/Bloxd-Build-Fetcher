export const id = 331;
export const ids = [331];
export const modules = {
  43387: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ
    });
    var aZ = QZ(7736);
    const sZ = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function GZ(ZZ) {
      return new Promise(((fZ, QZ) => {
        ZZ.onsuccess = () => {
          fZ(ZZ.result)
        }, ZZ.onerror = () => {
          QZ(ZZ.error)
        }
      }))
    }

    function pZ(ZZ) {
      return new Promise(((fZ, QZ) => {
        ZZ.oncomplete = () => {
          fZ()
        }, ZZ.onerror = () => {
          QZ(ZZ.error)
        }, ZZ.onabort = () => {
          var fZ;
          QZ(null !== (fZ = ZZ.error) && void 0 !== fZ ? fZ : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function yZ(ZZ) {
      return IDBKeyRange.bound([ZZ], [ZZ, []])
    }

    function rZ(ZZ, fZ) {
      return IDBKeyRange.bound([ZZ, fZ], [ZZ, fZ, []])
    }
    class NZ {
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
      putRecording(ZZ) {
        this.write(["recordings"], (fZ => {
          fZ.objectStore("recordings").put(ZZ)
        }))
      }
      putVideoSequence(ZZ, fZ, QZ) {
        this.write(["recordings", "videoSequences"], (aZ => {
          aZ.objectStore("recordings").put(ZZ), aZ.objectStore("videoSequences").put({
            recordingId: ZZ.recordingId,
            segmentId: fZ,
            sequence: QZ
          })
        }))
      }
      appendVideo(ZZ, fZ) {
        this.write(["videoHeaders", "videoChunks"], (QZ => {
          QZ.objectStore("videoHeaders").put(ZZ);
          const aZ = QZ.objectStore("videoChunks");
          for (const ZZ of fZ) aZ.put(ZZ)
        }))
      }
      putVideoProgress(ZZ, fZ) {
        this.write(["videoProgress", "videoChunks"], (QZ => {
          if (QZ.objectStore("videoProgress").put(ZZ), fZ > 0) {
            const {
              recordingId: aZ,
              segmentId: sZ
            } = ZZ;
            QZ.objectStore("videoChunks").delete(IDBKeyRange.bound([aZ, sZ, 0], [aZ, sZ, fZ], !1, !0))
          }
        }))
      }
      removeVideoChunks(ZZ, fZ) {
        this.write(["videoChunks"], (QZ => {
          QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ))
        }))
      }
      removeVideo(ZZ, fZ) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (QZ => {
          QZ.objectStore("videoHeaders").delete([ZZ, fZ]), QZ.objectStore("videoChunks").delete(rZ(ZZ, fZ)), QZ.objectStore("videoSequences").delete([ZZ, fZ]), QZ.objectStore("videoProgress").delete([ZZ, fZ])
        }))
      }
      putTelemetry(ZZ) {
        this.write(["telemetry"], (fZ => {
          fZ.objectStore("telemetry").put(ZZ)
        }))
      }
      removeTelemetry(ZZ, fZ) {
        this.write(["telemetry"], (QZ => {
          QZ.objectStore("telemetry").delete([ZZ, fZ])
        }))
      }
      putDom(ZZ) {
        this.write(["dom"], (fZ => {
          fZ.objectStore("dom").put(ZZ)
        }))
      }
      queueDom(ZZ, fZ, QZ) {
        this.write(["recordings", "dom", "domTail"], (aZ => {
          aZ.objectStore("recordings").put(ZZ), aZ.objectStore("dom").put(fZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
        }), (aZ => {
          console.warn(`Session replay couldn't journal page recording chunk ${fZ.sequence}; a closing tab may lose it.`, aZ), this.write(["recordings", "domTail"], (aZ => {
            aZ.objectStore("recordings").put(ZZ), aZ.objectStore("domTail").delete(rZ(fZ.recordingId, QZ))
          }))
        }))
      }
      putDomTail(ZZ) {
        this.tailRecordings.add(ZZ.recordingId), this.write(["domTail"], (fZ => {
          fZ.objectStore("domTail").put(ZZ)
        }))
      }
      removeDomTail(ZZ, fZ) {
        this.write(["domTail"], (QZ => {
          QZ.objectStore("domTail").delete(rZ(ZZ, fZ))
        }))
      }
      removeDom(ZZ, fZ) {
        this.write(["dom"], (QZ => {
          QZ.objectStore("dom").delete([ZZ, fZ])
        }))
      }
      putTimeline(ZZ) {
        this.write(["timeline"], (fZ => {
          fZ.objectStore("timeline").put(ZZ)
        }))
      }
      removeTimeline(ZZ, fZ) {
        0 !== fZ.length && this.write(["timeline"], (QZ => {
          const aZ = QZ.objectStore("timeline");
          for (const sZ of fZ) aZ.delete([ZZ, sZ])
        }))
      }
      async listRecordings() {
        const ZZ = await this.open();
        return await GZ(ZZ.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ZZ) {
        const fZ = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          QZ = yZ(ZZ.recordingId),
          aZ = ZZ => GZ(fZ.objectStore(ZZ).getAll(QZ)),
          [sZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ] = await Promise.all([aZ("videoHeaders"), aZ("videoChunks"), aZ("videoSequences"), aZ("videoProgress"), aZ("telemetry"), aZ("dom"), aZ("domTail"), aZ("timeline")]);
        return {
          recording: ZZ,
          telemetry: gZ,
          dom: IZ,
          domTails: CZ,
          timeline: KZ,
          video: sZ.map((ZZ => {
            var fZ, QZ, aZ;
            return {
              header: ZZ,
              sequence: null !== (fZ = null === (QZ = rZ.find((fZ => fZ.segmentId === ZZ.segmentId))) || void 0 === QZ ? void 0 : QZ.sequence) && void 0 !== fZ ? fZ : null,
              progress: null !== (aZ = NZ.find((fZ => fZ.segmentId === ZZ.segmentId))) && void 0 !== aZ ? aZ : null,
              chunks: pZ.filter((fZ => fZ.segmentId === ZZ.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ZZ) {
        const fZ = (await this.open()).transaction([...sZ], "readwrite");
        fZ.objectStore("recordings").delete(ZZ);
        for (const QZ of sZ.slice(1)) fZ.objectStore(QZ).delete(yZ(ZZ));
        await pZ(fZ)
      }
      async forgetSent(ZZ, fZ) {
        const QZ = (await this.open()).transaction([...sZ], "readwrite"),
          {
            recordingId: aZ
          } = ZZ;
        QZ.objectStore("recordings").put(ZZ);
        for (const sZ of fZ.videoSegmentIds) QZ.objectStore("videoHeaders").delete([aZ, sZ]), QZ.objectStore("videoChunks").delete(rZ(aZ, sZ)), QZ.objectStore("videoSequences").delete([aZ, sZ]), QZ.objectStore("videoProgress").delete([aZ, sZ]);
        for (const sZ of fZ.telemetrySequences) QZ.objectStore("telemetry").delete([aZ, sZ]);
        for (const sZ of fZ.domSequences) QZ.objectStore("dom").delete([aZ, sZ]);
        for (const sZ of fZ.domTailChunks) QZ.objectStore("domTail").delete(rZ(aZ, sZ));
        for (const sZ of fZ.timelineUuids) QZ.objectStore("timeline").delete([aZ, sZ]);
        await pZ(QZ)
      }
      write(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZZ => {
          this.fail(ZZ)
        };
        if (this.failed) return;
        const aZ = aZ => {
          try {
            var sZ;
            const GZ = aZ.transaction(ZZ, "readwrite");
            fZ(GZ), null === (sZ = GZ.commit) || void 0 === sZ || sZ.call(GZ), pZ(GZ).catch(QZ)
          } catch (GZ) {
            QZ(GZ)
          }
        };
        null === this.db ? this.open().then(aZ, (ZZ => {
          this.fail(ZZ)
        })) : aZ(this.db)
      }
      fail(ZZ) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ZZ), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ZZ = ZZ => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ZZ)
        };
        try {
          const fZ = this.db.transaction(["domTail"], "readwrite");
          for (const ZZ of this.tailRecordings) fZ.objectStore("domTail").delete(yZ(ZZ));
          pZ(fZ).catch(ZZ)
        } catch (fZ) {
          ZZ(fZ)
        }
      }
      open() {
        return this.opening ??= new Promise(((ZZ, fZ) => {
          const QZ = indexedDB.open(aZ.i, 5);
          QZ.onupgradeneeded = ZZ => {
            const fZ = QZ.result;
            ZZ.oldVersion < 1 && (fZ.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), fZ.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), fZ.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), fZ.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), fZ.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ZZ.oldVersion < 2 && fZ.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ZZ.oldVersion < 3 && fZ.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ZZ.oldVersion < 4 && fZ.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), fZ.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let sZ = !1;
          QZ.onblocked = () => {
            sZ = !0, fZ(new Error("An older tab holds the upload journal at an earlier version"))
          }, QZ.onsuccess = () => {
            sZ ? QZ.result.close() : (this.db = QZ.result, this.db.onversionchange = () => {
              var ZZ;
              this.dropTails(), null === (ZZ = this.db) || void 0 === ZZ || ZZ.close(), this.db = null, this.opening = null
            }, ZZ(QZ.result))
          }, QZ.onerror = () => {
            fZ(QZ.error)
          }
        })), this.opening
      }
    }
  },
  43347: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => rZ,
      d: () => GZ,
      f: () => yZ
    });
    var aZ = QZ(43336);
    const sZ = new TextEncoder;

    function GZ(ZZ, fZ) {
      return new Blob([sZ.encode(`${JSON.stringify(ZZ)}\n`), fZ], {
        type: "text/plain"
      })
    }
    class pZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ZZ, this.relay = fZ, this.nowMs = QZ, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ZZ, fZ, QZ, sZ, pZ) {
        if (this.goesDirect(fZ, QZ)) return null;
        const yZ = GZ({
            token: this.token,
            contentType: QZ,
            target: ZZ
          }, fZ),
          rZ = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: yZ,
            signal: sZ
          };
        let NZ;
        try {
          const ZZ = fZ.byteLength <= aZ.b ? await aZ.e.fetch(this.relay.url, rZ, yZ.size, QZ) : await fetch(this.relay.url, rZ);
          if (!ZZ.ok) throw new Error(`HTTP ${ZZ.status}`);
          if (NZ = await ZZ.json(), "refused" !== NZ.outcome && ("forwarded" !== NZ.outcome || !Number.isInteger(NZ.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(NZ)}`)
        } catch (gZ) {
          if (!0 === (null === pZ || void 0 === pZ ? void 0 : pZ.aborted)) throw gZ;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", gZ), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === NZ.outcome ? (console.info(`Session replay's part joiner refused to relay (${NZ.reason}); uploading straight to storage.`), this.refused = !0, null) : NZ.status
      }
      beacon(ZZ, fZ, QZ, aZ) {
        if (this.goesDirect(fZ, QZ)) return null;
        const sZ = GZ({
          token: this.token,
          contentType: QZ,
          target: ZZ
        }, fZ);
        return aZ.sendUploadBeacon(this.relay.url, sZ, sZ.size)
      }
      goesDirect(ZZ, fZ) {
        return this.refused || this.nowMs() < this.skipUntilMs || ZZ.byteLength > this.relay.maxBytes || "video/mp4" === fZ
      }
    }

    function yZ(ZZ) {
      return void 0 === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.relay) ? null : new pZ(ZZ.token, ZZ.relay)
    }
    class rZ {
      constructor() {
        this.relays = new Map
      }
      for (ZZ) {
        let fZ = this.relays.get(ZZ.recordingId);
        return void 0 === fZ && (fZ = yZ(ZZ.partJoiner), this.relays.set(ZZ.recordingId, fZ)), fZ
      }
    }
  },
  43360: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => vZ,
      h: () => KZ,
      i: () => rZ
    });
    var aZ = QZ(43336),
      sZ = QZ(1532),
      GZ = QZ(43354);
    const pZ = 1024;

    function yZ(ZZ) {
      return 6e4 + Math.ceil(ZZ / 16384 * 1e3)
    }

    function rZ(ZZ, fZ, QZ) {
      const sZ = new FormData;
      let GZ = fZ.byteLength + pZ;
      for (const [pZ, yZ] of Object.entries(ZZ.fields)) sZ.append(pZ, yZ), GZ += (0, aZ.f)(pZ) + (0, aZ.f)(yZ);
      return sZ.append("file", new Blob([fZ], {
        type: QZ
      })), {
        form: sZ,
        byteLength: GZ
      }
    }

    function NZ(ZZ, fZ, QZ) {
      return new GZ.c(`Segment ${ZZ} failed with ${fZ}${null===QZ?"":` (${QZ})`}`, fZ, QZ)
    }

    function gZ(ZZ) {
      if (ZZ < 200 || ZZ > 299) throw NZ("POST", ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function IZ(ZZ, fZ) {
      if ((ZZ < 200 || ZZ > 299) && (!fZ || 412 !== ZZ)) throw NZ("PUT", ZZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function CZ(ZZ) {
      var fZ, QZ;
      if (ZZ.ok) return null;
      let aZ;
      try {
        aZ = await ZZ.text()
      } catch (sZ) {
        return console.warn("Session replay couldn't read storage's error answer", sZ), null
      }
      return null !== (fZ = null === (QZ = /<Code>([^<]+)<\/Code>/.exec(aZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
    }
    class KZ {
      constructor(ZZ) {
        var fZ;
        let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ZZ, this.deadline = void 0, this.relay = void 0, this.deadline = QZ.deadline, this.relay = null !== (fZ = QZ.relay) && void 0 !== fZ ? fZ : null
      }
      requestPutUrl(ZZ) {
        return this.presign(ZZ)
      }
      requestPostTargets(ZZ) {
        return this.presign(ZZ)
      }
      async presign(ZZ) {
        const fZ = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ZZ),
          signal: this.signal(6e4)
        });
        if (!fZ.ok) throw new GZ.c(`Segment presign failed with ${fZ.status}`, fZ.status);
        return await fZ.json()
      }
      async put(ZZ, fZ, QZ, sZ) {
        const GZ = await this.sendThroughRelay({
          method: "PUT",
          url: ZZ,
          ifNoneMatch: sZ
        }, fZ, QZ);
        if (null !== GZ) return void IZ(GZ, sZ);
        const pZ = {
            method: "PUT",
            headers: {
              "Content-Type": QZ,
              ...sZ ? {
                "If-None-Match": "*"
              } : {}
            },
            body: fZ,
            signal: this.signal(yZ(fZ.byteLength))
          },
          rZ = fZ.byteLength <= aZ.b ? await aZ.e.fetch(ZZ, pZ, fZ.byteLength, QZ) : await fetch(ZZ, pZ);
        IZ(rZ.status, sZ, await CZ(rZ))
      }
      async post(ZZ, fZ, QZ) {
        const sZ = await this.sendThroughRelay({
          method: "POST",
          url: ZZ.url,
          fields: ZZ.fields
        }, fZ, QZ);
        if (null !== sZ) return void gZ(sZ);
        const {
          form: GZ,
          byteLength: pZ
        } = rZ(ZZ, fZ, QZ), NZ = {
          method: "POST",
          body: GZ,
          signal: this.signal(yZ(pZ))
        }, IZ = pZ <= aZ.b ? await aZ.e.fetch(ZZ.url, NZ, pZ, QZ) : await fetch(ZZ.url, NZ);
        gZ(IZ.status, await CZ(IZ))
      }
      async sendThroughRelay(ZZ, fZ, QZ) {
        return null === this.relay ? null : await this.relay.send(ZZ, fZ, QZ, this.signal(yZ(fZ.byteLength)), this.deadline)
      }
      signal(ZZ) {
        const fZ = (0, sZ.v)(ZZ);
        return void 0 === this.deadline ? fZ : (0, sZ.m)([this.deadline, fZ])
      }
    }
    class vZ {
      async requestPutUrl(ZZ) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ZZ) {
        return {
          targets: Array.from({
            length: ZZ.parts.count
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
  43308: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(42033),
      sZ = QZ.n(aZ);

    function GZ() {
      return sZ()('(()=>{var ZZ={16:(ZZ,fZ,QZ)=>{function aZ(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sZ(ZZ){return ZZ instanceof Uint8Array&&(!aZ()||!Buffer.isBuffer(ZZ))}function GZ(ZZ){return ZZ instanceof ArrayBuffer}function pZ(ZZ){return!!aZ()&&Buffer.isBuffer(ZZ)}var yZ=QZ(20).b,rZ=QZ(29).e,NZ="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";fZ.e=function(ZZ){if(!sZ(ZZ)&&!GZ(ZZ)&&!pZ(ZZ))throw new TypeError(NZ);var fZ=!1,QZ=!1;sZ(ZZ)?fZ=!0:GZ(ZZ)&&(QZ=!0,ZZ=new Uint8Array(ZZ));var aZ,yZ,gZ,IZ=new rZ(ZZ),CZ=IZ.maxCompressedLength();if(fZ?(aZ=new Uint8Array(CZ),gZ=IZ.compressToBuffer(aZ)):QZ?(aZ=new ArrayBuffer(CZ),yZ=new Uint8Array(aZ),gZ=IZ.compressToBuffer(yZ)):(aZ=Buffer.alloc(CZ),gZ=IZ.compressToBuffer(aZ)),!aZ.slice){var KZ=new Uint8Array(Array.prototype.slice.call(aZ,0,gZ));if(fZ)return KZ;if(QZ)return KZ.buffer;throw new Error("Not implemented")}return aZ.slice(0,gZ)}},29:(ZZ,fZ)=>{var QZ=new Array(15);function aZ(ZZ,fZ){return 506832829*ZZ>>>fZ}function sZ(ZZ,fZ){return ZZ[fZ]+(ZZ[fZ+1]<<8)+(ZZ[fZ+2]<<16)+(ZZ[fZ+3]<<24)}function GZ(ZZ,fZ,QZ){return ZZ[fZ]===ZZ[QZ]&&ZZ[fZ+1]===ZZ[QZ+1]&&ZZ[fZ+2]===ZZ[QZ+2]&&ZZ[fZ+3]===ZZ[QZ+3]}function pZ(ZZ,fZ,QZ,aZ,sZ){return QZ<=60?(aZ[sZ]=QZ-1<<2,sZ+=1):QZ<256?(aZ[sZ]=240,aZ[sZ+1]=QZ-1,sZ+=2):(aZ[sZ]=244,aZ[sZ+1]=QZ-1&255,aZ[sZ+2]=QZ-1>>>8,sZ+=3),function(ZZ,fZ,QZ,aZ,sZ){var GZ;for(GZ=0;GZ<sZ;GZ++)QZ[aZ+GZ]=ZZ[fZ+GZ]}(ZZ,fZ,aZ,sZ,QZ),sZ+QZ}function yZ(ZZ,fZ,QZ,aZ){return aZ<12&&QZ<2048?(ZZ[fZ]=1+(aZ-4<<2)+(QZ>>>8<<5),ZZ[fZ+1]=255&QZ,fZ+2):(ZZ[fZ]=2+(aZ-1<<2),ZZ[fZ+1]=255&QZ,ZZ[fZ+2]=QZ>>>8,fZ+3)}function rZ(ZZ,fZ,QZ,aZ){for(;aZ>=68;)fZ=yZ(ZZ,fZ,QZ,64),aZ-=64;return aZ>64&&(fZ=yZ(ZZ,fZ,QZ,60),aZ-=60),yZ(ZZ,fZ,QZ,aZ)}function NZ(ZZ,fZ,yZ,NZ,gZ){for(var IZ=1;1<<IZ<=yZ&&IZ<=14;)IZ+=1;var CZ=32-(IZ-=1);"undefined"===typeof QZ[IZ]&&(QZ[IZ]=new Uint16Array(1<<IZ));var KZ,vZ=QZ[IZ];for(KZ=0;KZ<vZ.length;KZ++)vZ[KZ]=0;var uZ,qZ,zZ,hZ,oZ,nZ,JZ,cZ,bZ,AZ,WZ=fZ+yZ,SZ=fZ,LZ=fZ,eZ=!0;if(yZ>=15)for(uZ=WZ-15,zZ=aZ(sZ(ZZ,fZ+=1),CZ);eZ;){nZ=32,hZ=fZ;do{if(qZ=zZ,JZ=nZ>>>5,nZ+=1,hZ=(fZ=hZ)+JZ,fZ>uZ){eZ=!1;break}zZ=aZ(sZ(ZZ,hZ),CZ),oZ=SZ+vZ[qZ],vZ[qZ]=fZ-SZ}while(!GZ(ZZ,fZ,oZ));if(!eZ)break;gZ=pZ(ZZ,LZ,fZ-LZ,NZ,gZ);do{for(cZ=fZ,bZ=4;fZ+bZ<WZ&&ZZ[fZ+bZ]===ZZ[oZ+bZ];)bZ+=1;if(fZ+=bZ,gZ=rZ(NZ,gZ,cZ-oZ,bZ),LZ=fZ,fZ>=uZ){eZ=!1;break}vZ[aZ(sZ(ZZ,fZ-1),CZ)]=fZ-1-SZ,oZ=SZ+vZ[AZ=aZ(sZ(ZZ,fZ),CZ)],vZ[AZ]=fZ-SZ}while(GZ(ZZ,fZ,oZ));if(!eZ)break;zZ=aZ(sZ(ZZ,fZ+=1),CZ)}return LZ<WZ&&(gZ=pZ(ZZ,LZ,WZ-LZ,NZ,gZ)),gZ}function gZ(ZZ){this.array=ZZ}gZ.prototype.maxCompressedLength=function(){var ZZ=this.array.length;return 32+ZZ+Math.floor(ZZ/6)},gZ.prototype.compressToBuffer=function(ZZ){var fZ,QZ=this.array,aZ=QZ.length,sZ=0,GZ=0;for(GZ=function(ZZ,fZ,QZ){do{fZ[QZ]=127&ZZ,(ZZ>>>=7)>0&&(fZ[QZ]+=128),QZ+=1}while(ZZ>0);return QZ}(aZ,ZZ,GZ);sZ<aZ;)GZ=NZ(QZ,sZ,fZ=Math.min(aZ-sZ,65536),ZZ,GZ),sZ+=fZ;return GZ},fZ.e=gZ},20:(ZZ,fZ)=>{var QZ=[0,255,65535,16777215,4294967295];function aZ(ZZ,fZ,QZ,aZ,sZ){var GZ;for(GZ=0;GZ<sZ;GZ++)QZ[aZ+GZ]=ZZ[fZ+GZ]}function sZ(ZZ,fZ,QZ,aZ){var sZ;for(sZ=0;sZ<aZ;sZ++)ZZ[fZ+sZ]=ZZ[fZ-QZ+sZ]}function GZ(ZZ){this.array=ZZ,this.pos=0}GZ.prototype.readUncompressedLength=function(){for(var ZZ,fZ,QZ=0,aZ=0;aZ<32&&this.pos<this.array.length;){if(ZZ=this.array[this.pos],this.pos+=1,(fZ=127&ZZ)<<aZ>>>aZ!==fZ)return-1;if(QZ|=fZ<<aZ,ZZ<128)return QZ;aZ+=7}return-1},GZ.prototype.uncompressToBuffer=function(ZZ){for(var fZ,GZ,pZ,yZ,rZ=this.array,NZ=rZ.length,gZ=this.pos,IZ=0;gZ<rZ.length;)if(fZ=rZ[gZ],gZ+=1,0===(3&fZ)){if((GZ=1+(fZ>>>2))>60){if(gZ+3>=NZ)return!1;pZ=GZ-60,GZ=1+((GZ=rZ[gZ]+(rZ[gZ+1]<<8)+(rZ[gZ+2]<<16)+(rZ[gZ+3]<<24))&QZ[pZ]),gZ+=pZ}if(gZ+GZ>NZ)return!1;aZ(rZ,gZ,ZZ,IZ,GZ),gZ+=GZ,IZ+=GZ}else{switch(3&fZ){case 1:GZ=4+(fZ>>>2&7),yZ=rZ[gZ]+(fZ>>>5<<8),gZ+=1;break;case 2:if(gZ+1>=NZ)return!1;GZ=1+(fZ>>>2),yZ=rZ[gZ]+(rZ[gZ+1]<<8),gZ+=2;break;case 3:if(gZ+3>=NZ)return!1;GZ=1+(fZ>>>2),yZ=rZ[gZ]+(rZ[gZ+1]<<8)+(rZ[gZ+2]<<16)+(rZ[gZ+3]<<24),gZ+=4}if(0===yZ||yZ>IZ)return!1;sZ(ZZ,IZ,yZ,GZ),IZ+=GZ}return!0},fZ.b=GZ}},fZ={};var QZ=function QZ(aZ){var sZ=fZ[aZ];if(void 0!==sZ)return sZ.exports;var GZ=fZ[aZ]={exports:{}};return ZZ[aZ](GZ,GZ.exports,QZ),GZ.exports}(16);function aZ(ZZ){const fZ=(new TextEncoder).encode(ZZ);return{bytes:(0,QZ.e)(fZ),inflatedBytes:fZ.byteLength}}const sZ=self;self.onmessage=ZZ=>{const{id:fZ,text:QZ}=ZZ.data,GZ={id:fZ,...aZ(QZ)};sZ.postMessage(GZ,[GZ.bytes.buffer])}})();', "Worker", void 0, QZ.p + "replayDomChunk.worker.2c045a2e.worker.js")
    }
    class pZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ZZ, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ZZ) {
        return new Promise(((fZ, QZ) => {
          var aZ;
          const sZ = null !== (aZ = this.worker) && void 0 !== aZ ? aZ : this.start();
          if (null === sZ) return void QZ(this.failure);
          const GZ = this.nextId++;
          this.waiting.set(GZ, {
            resolve: fZ,
            reject: QZ
          });
          const pZ = {
            id: GZ,
            text: ZZ
          };
          sZ.postMessage(pZ), this.watchdog ??= this.startWatchdog()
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
          this.worker = new GZ
        } catch (ZZ) {
          return this.broke(`didn't start: ${String(ZZ)}`), null
        }
        return this.worker.onmessage = ZZ => {
          const {
            id: fZ,
            bytes: QZ,
            inflatedBytes: aZ
          } = ZZ.data, sZ = this.waiting.get(fZ);
          this.waiting.delete(fZ), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sZ || void 0 === sZ || sZ.resolve({
            bytes: QZ,
            inflatedBytes: aZ
          })
        }, this.worker.onerror = ZZ => {
          this.broke(ZZ.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ZZ = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ZZ > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ZZ) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ZZ}`), this.fail(new Error(`page recording worker failed: ${ZZ}`))
      }
      fail(ZZ) {
        var fZ;
        this.failure ??= ZZ, this.stopWatchdog(), null === (fZ = this.worker) || void 0 === fZ || fZ.terminate(), this.worker = null;
        for (const {
            reject: QZ
          }
          of this.waiting.values()) QZ(ZZ);
        this.waiting.clear()
      }
    }
  },
  43288: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(43296);

    function sZ(ZZ) {
      const fZ = (new TextEncoder).encode(ZZ);
      return {
        bytes: (0, aZ.c)(fZ),
        inflatedBytes: fZ.byteLength
      }
    }
  },
  43311: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    const aZ = 20;
    let sZ = Date.now() - performance.now();

    function GZ() {
      const ZZ = performance.now(),
        fZ = Date.now();
      return Math.abs(fZ - (ZZ + sZ)) > aZ && (sZ = fZ - ZZ), ZZ + sZ
    }
  },
  43316: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(43323),
      sZ = QZ(43329),
      GZ = QZ(1514);

    function pZ() {
      return {
        segmentUploadUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.k}`,
        manifestUrl: `${GZ.clientSideServerUrls.indexUrl}${aZ.i}`,
        timeline: {
          url: `${GZ.clientSideServerUrls.indexUrl}${sZ.m}`,
          maxEvents: sZ.g,
          maxBodyBytes: sZ.d
        }
      }
    }
  },
  43336: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      e: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(2198);
    const sZ = 32768;

    function GZ(ZZ) {
      return (new TextEncoder).encode(ZZ).byteLength
    }
    const pZ = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ZZ, fZ, QZ, sZ, GZ) {
        if (this.inFlightBytes + QZ > 49152) return await fetch(ZZ, fZ);
        this.inFlightBytes += QZ, this.countLabel(sZ, 1), null === GZ || void 0 === GZ || GZ(!0);
        const pZ = () => {
          this.inFlightBytes -= QZ, this.countLabel(sZ, -1)
        };
        let yZ;
        try {
          yZ = await fetch(ZZ, {
            ...fZ,
            keepalive: !0
          })
        } catch (NZ) {
          var rZ;
          if (pZ(), null !== (rZ = fZ.signal) && void 0 !== rZ && rZ.aborted || (0, aZ.c)()) throw NZ;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", NZ), null === GZ || void 0 === GZ || GZ(!1), await fetch(ZZ, fZ)
        }
        return pZ(), yZ
      }
      isInFlight(ZZ) {
        var fZ;
        return (null !== (fZ = this.inFlightLabels.get(ZZ)) && void 0 !== fZ ? fZ : 0) > 0
      }
      sendBeacon(ZZ, fZ) {
        const QZ = GZ(fZ);
        return !(this.inFlightBytes + QZ > 57344) && this.beaconSent(navigator.sendBeacon(ZZ, new Blob([fZ], {
          type: "text/plain"
        })), QZ)
      }
      sendUploadBeacon(ZZ, fZ, QZ) {
        return !(this.inFlightBytes + QZ > 40960) && this.beaconSent(navigator.sendBeacon(ZZ, fZ), QZ)
      }
      countLabel(ZZ, fZ) {
        var QZ;
        void 0 !== ZZ && this.inFlightLabels.set(ZZ, (null !== (QZ = this.inFlightLabels.get(ZZ)) && void 0 !== QZ ? QZ : 0) + fZ)
      }
      beaconSent(ZZ, fZ) {
        return ZZ && (this.inFlightBytes += fZ, setTimeout((() => {
          this.inFlightBytes -= fZ
        }), 1e4)), ZZ
      }
    }
  },
  43338: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => pZ
    });
    var aZ = QZ(43336),
      sZ = QZ(1532);
    const GZ = 6e4;
    async function pZ(ZZ, fZ) {
      const QZ = JSON.stringify(fZ);
      try {
        const fZ = await aZ.e.fetch(ZZ, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: QZ,
          signal: (0, sZ.v)(GZ)
        }, (0, aZ.f)(QZ));
        return await async function(ZZ) {
          if (!ZZ.ok) return 413 === ZZ.status ? "refused" : "retryLater";
          const fZ = await ZZ.json();
          return "rejected" in fZ ? (console.warn(`Session replay manifest refused: ${fZ.reason}`), fZ.retryable ? "retryLater" : "refused") : "uploaded"
        }(fZ)
      } catch (pZ) {
        return console.warn("Session replay manifest upload failed.", pZ), "retryLater"
      }
    }
  },
  43344: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      g: () => rZ
    });
    var aZ = QZ(43336);
    const sZ = 16384,
      GZ = 100,
      pZ = (0, aZ.f)(',"domSegments":[]');

    function yZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sZ;
      const {
        domSegments: yZ,
        ...rZ
      } = ZZ.manifest, NZ = () => ({
        ...ZZ,
        manifest: {
          ...rZ,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), gZ = (0, aZ.f)(JSON.stringify(NZ())), IZ = [];
      let CZ = {
          request: NZ(),
          items: []
        },
        KZ = gZ;
      const vZ = (ZZ, fZ) => {
          var QZ;
          return "domSegments" === fZ ? null !== (QZ = ZZ.manifest.domSegments) && void 0 !== QZ ? QZ : [] : "creatorGrants" === fZ ? ZZ.creatorGrants : ZZ.manifest[fZ]
        },
        uZ = (ZZ, fZ, QZ) => QZ + (ZZ.length > 0 ? 1 : "domSegments" === fZ.list ? pZ : 0);
      for (const sZ of fZ) {
        const ZZ = (0, aZ.f)(JSON.stringify(sZ.value));
        let fZ = vZ(CZ.request, sZ.list);
        CZ.items.length > 0 && (KZ + uZ(fZ, sZ, ZZ) > QZ || fZ.length >= GZ) && (IZ.push(CZ), CZ = {
          request: NZ(),
          items: []
        }, KZ = gZ, fZ = vZ(CZ.request, sZ.list)), KZ += uZ(fZ, sZ, ZZ), "domSegments" === sZ.list && (CZ.request.manifest.domSegments = fZ), fZ.push(sZ.value), CZ.items.push(sZ)
      }
      return IZ.push(CZ), IZ
    }

    function rZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ;
      return yZ(ZZ, function(ZZ) {
        var fZ;
        return [...ZZ.creatorGrants.map((ZZ => ({
          list: "creatorGrants",
          value: ZZ
        }))), ...ZZ.manifest.games.map((ZZ => ({
          list: "games",
          value: ZZ
        }))), ...ZZ.manifest.videoSegments.map((ZZ => ({
          list: "videoSegments",
          value: ZZ
        }))), ...ZZ.manifest.telemetrySegments.map((ZZ => ({
          list: "telemetrySegments",
          value: ZZ
        }))), ...(null !== (fZ = ZZ.manifest.domSegments) && void 0 !== fZ ? fZ : []).map((ZZ => ({
          list: "domSegments",
          value: ZZ
        })))]
      }(ZZ), fZ).map((ZZ => {
        let {
          request: fZ
        } = ZZ;
        return fZ
      }))
    }
  },
  43354: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ
    });
    class aZ extends Error {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ZZ), this.status = fZ, this.storageCode = QZ
      }
    }
  },
  43329: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ,
      g: () => GZ,
      h: () => pZ,
      i: () => yZ,
      m: () => aZ
    });
    const aZ = "/index/replay/timeline",
      sZ = 102400,
      GZ = 100,
      pZ = 64,
      yZ = 32768
  },
  43323: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ,
      g: () => rZ,
      i: () => sZ,
      j: () => GZ,
      k: () => aZ,
      l: () => pZ
    });
    const aZ = "/index/replay/segment-upload-url",
      sZ = "/index/replay/manifest";
    const GZ = 65536;

    function pZ(ZZ) {
      return {
        count: Math.ceil(ZZ.segmentDurationMs / ZZ.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ZZ.bitrate / 8 * (ZZ.partDurationMs / 1e3)) + 32768
      }
    }
    const yZ = 24576,
      rZ = (Math.ceil(yZ / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);