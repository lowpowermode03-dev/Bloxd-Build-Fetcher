export const id = 338;
export const ids = [338];
export const modules = {
  43817: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU
    });
    var EU = aU(8092);
    const cU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function XU(UU) {
      return new Promise(((pU, aU) => {
        UU.onsuccess = () => {
          pU(UU.result)
        }, UU.onerror = () => {
          aU(UU.error)
        }
      }))
    }

    function dU(UU) {
      return new Promise(((pU, aU) => {
        UU.oncomplete = () => {
          pU()
        }, UU.onerror = () => {
          aU(UU.error)
        }, UU.onabort = () => {
          var pU;
          aU(null !== (pU = UU.error) && void 0 !== pU ? pU : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function HU(UU) {
      return IDBKeyRange.bound([UU], [UU, []])
    }

    function sU(UU, pU) {
      return IDBKeyRange.bound([UU, pU], [UU, pU, []])
    }
    class hU {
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
      putRecording(UU) {
        this.write(["recordings"], (pU => {
          pU.objectStore("recordings").put(UU)
        }))
      }
      putVideoSequence(UU, pU, aU) {
        this.write(["recordings", "videoSequences"], (EU => {
          EU.objectStore("recordings").put(UU), EU.objectStore("videoSequences").put({
            recordingId: UU.recordingId,
            segmentId: pU,
            sequence: aU
          })
        }))
      }
      appendVideo(UU, pU) {
        this.write(["videoHeaders", "videoChunks"], (aU => {
          aU.objectStore("videoHeaders").put(UU);
          const EU = aU.objectStore("videoChunks");
          for (const UU of pU) EU.put(UU)
        }))
      }
      putVideoProgress(UU, pU) {
        this.write(["videoProgress", "videoChunks"], (aU => {
          if (aU.objectStore("videoProgress").put(UU), pU > 0) {
            const {
              recordingId: EU,
              segmentId: cU
            } = UU;
            aU.objectStore("videoChunks").delete(IDBKeyRange.bound([EU, cU, 0], [EU, cU, pU], !1, !0))
          }
        }))
      }
      removeVideoChunks(UU, pU) {
        this.write(["videoChunks"], (aU => {
          aU.objectStore("videoChunks").delete(sU(UU, pU))
        }))
      }
      removeVideo(UU, pU) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (aU => {
          aU.objectStore("videoHeaders").delete([UU, pU]), aU.objectStore("videoChunks").delete(sU(UU, pU)), aU.objectStore("videoSequences").delete([UU, pU]), aU.objectStore("videoProgress").delete([UU, pU])
        }))
      }
      putTelemetry(UU) {
        this.write(["telemetry"], (pU => {
          pU.objectStore("telemetry").put(UU)
        }))
      }
      removeTelemetry(UU, pU) {
        this.write(["telemetry"], (aU => {
          aU.objectStore("telemetry").delete([UU, pU])
        }))
      }
      putDom(UU) {
        this.write(["dom"], (pU => {
          pU.objectStore("dom").put(UU)
        }))
      }
      queueDom(UU, pU, aU) {
        this.write(["recordings", "dom", "domTail"], (EU => {
          EU.objectStore("recordings").put(UU), EU.objectStore("dom").put(pU), EU.objectStore("domTail").delete(sU(pU.recordingId, aU))
        }), (EU => {
          console.warn(`Session replay couldn't journal page recording chunk ${pU.sequence}; a closing tab may lose it.`, EU), this.write(["recordings", "domTail"], (EU => {
            EU.objectStore("recordings").put(UU), EU.objectStore("domTail").delete(sU(pU.recordingId, aU))
          }))
        }))
      }
      putDomTail(UU) {
        this.tailRecordings.add(UU.recordingId), this.write(["domTail"], (pU => {
          pU.objectStore("domTail").put(UU)
        }))
      }
      removeDomTail(UU, pU) {
        this.write(["domTail"], (aU => {
          aU.objectStore("domTail").delete(sU(UU, pU))
        }))
      }
      removeDom(UU, pU) {
        this.write(["dom"], (aU => {
          aU.objectStore("dom").delete([UU, pU])
        }))
      }
      putTimeline(UU) {
        this.write(["timeline"], (pU => {
          pU.objectStore("timeline").put(UU)
        }))
      }
      removeTimeline(UU, pU) {
        0 !== pU.length && this.write(["timeline"], (aU => {
          const EU = aU.objectStore("timeline");
          for (const cU of pU) EU.delete([UU, cU])
        }))
      }
      async listRecordings() {
        const UU = await this.open();
        return await XU(UU.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(UU) {
        const pU = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          aU = HU(UU.recordingId),
          EU = UU => XU(pU.objectStore(UU).getAll(aU)),
          [cU, dU, sU, hU, DU, vU, AU, nU] = await Promise.all([EU("videoHeaders"), EU("videoChunks"), EU("videoSequences"), EU("videoProgress"), EU("telemetry"), EU("dom"), EU("domTail"), EU("timeline")]);
        return {
          recording: UU,
          telemetry: DU,
          dom: vU,
          domTails: AU,
          timeline: nU,
          video: cU.map((UU => {
            var pU, aU, EU;
            return {
              header: UU,
              sequence: null !== (pU = null === (aU = sU.find((pU => pU.segmentId === UU.segmentId))) || void 0 === aU ? void 0 : aU.sequence) && void 0 !== pU ? pU : null,
              progress: null !== (EU = hU.find((pU => pU.segmentId === UU.segmentId))) && void 0 !== EU ? EU : null,
              chunks: dU.filter((pU => pU.segmentId === UU.segmentId))
            }
          }))
        }
      }
      async deleteRecording(UU) {
        const pU = (await this.open()).transaction([...cU], "readwrite");
        pU.objectStore("recordings").delete(UU);
        for (const aU of cU.slice(1)) pU.objectStore(aU).delete(HU(UU));
        await dU(pU)
      }
      async forgetSent(UU, pU) {
        const aU = (await this.open()).transaction([...cU], "readwrite"),
          {
            recordingId: EU
          } = UU;
        aU.objectStore("recordings").put(UU);
        for (const cU of pU.videoSegmentIds) aU.objectStore("videoHeaders").delete([EU, cU]), aU.objectStore("videoChunks").delete(sU(EU, cU)), aU.objectStore("videoSequences").delete([EU, cU]), aU.objectStore("videoProgress").delete([EU, cU]);
        for (const cU of pU.telemetrySequences) aU.objectStore("telemetry").delete([EU, cU]);
        for (const cU of pU.domSequences) aU.objectStore("dom").delete([EU, cU]);
        for (const cU of pU.domTailChunks) aU.objectStore("domTail").delete(sU(EU, cU));
        for (const cU of pU.timelineUuids) aU.objectStore("timeline").delete([EU, cU]);
        await dU(aU)
      }
      write(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU => {
          this.fail(UU)
        };
        if (this.failed) return;
        const EU = EU => {
          try {
            var cU;
            const XU = EU.transaction(UU, "readwrite");
            pU(XU), null === (cU = XU.commit) || void 0 === cU || cU.call(XU), dU(XU).catch(aU)
          } catch (XU) {
            aU(XU)
          }
        };
        null === this.db ? this.open().then(EU, (UU => {
          this.fail(UU)
        })) : EU(this.db)
      }
      fail(UU) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const UU = UU => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
        };
        try {
          const pU = this.db.transaction(["domTail"], "readwrite");
          for (const UU of this.tailRecordings) pU.objectStore("domTail").delete(HU(UU));
          dU(pU).catch(UU)
        } catch (pU) {
          UU(pU)
        }
      }
      open() {
        return this.opening ??= new Promise(((UU, pU) => {
          const aU = indexedDB.open(EU.j, 5);
          aU.onupgradeneeded = UU => {
            const pU = aU.result;
            UU.oldVersion < 1 && (pU.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), pU.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), pU.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), pU.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), pU.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), UU.oldVersion < 2 && pU.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), UU.oldVersion < 3 && pU.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), UU.oldVersion < 4 && pU.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), pU.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let cU = !1;
          aU.onblocked = () => {
            cU = !0, pU(new Error("An older tab holds the upload journal at an earlier version"))
          }, aU.onsuccess = () => {
            cU ? aU.result.close() : (this.db = aU.result, this.db.onversionchange = () => {
              var UU;
              this.dropTails(), null === (UU = this.db) || void 0 === UU || UU.close(), this.db = null, this.opening = null
            }, UU(aU.result))
          }, aU.onerror = () => {
            pU(aU.error)
          }
        })), this.opening
      }
    }
  },
  43784: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => XU,
      i: () => HU
    });
    var EU = aU(43774);
    const cU = new TextEncoder;

    function XU(UU, pU) {
      return new Blob([cU.encode(`${JSON.stringify(UU)}\n`), pU], {
        type: "text/plain"
      })
    }
    class dU {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = UU, this.relay = pU, this.nowMs = aU, this.refused = !1, this.skipUntilMs = 0
      }
      async send(UU, pU, aU, cU, dU) {
        if (this.goesDirect(pU, aU)) return null;
        const HU = XU({
            token: this.token,
            contentType: aU,
            target: UU
          }, pU),
          sU = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: HU,
            signal: cU
          };
        let hU;
        try {
          const UU = pU.byteLength <= EU.d ? await EU.e.fetch(this.relay.url, sU, HU.size, aU) : await fetch(this.relay.url, sU);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          if (hU = await UU.json(), "refused" !== hU.outcome && ("forwarded" !== hU.outcome || !Number.isInteger(hU.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(hU)}`)
        } catch (DU) {
          if (!0 === (null === dU || void 0 === dU ? void 0 : dU.aborted)) throw DU;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", DU), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === hU.outcome ? (console.info(`Session replay's part joiner refused to relay (${hU.reason}); uploading straight to storage.`), this.refused = !0, null) : hU.status
      }
      beacon(UU, pU, aU, EU) {
        if (this.goesDirect(pU, aU)) return null;
        const cU = XU({
          token: this.token,
          contentType: aU,
          target: UU
        }, pU);
        return EU.sendUploadBeacon(this.relay.url, cU, cU.size)
      }
      goesDirect(UU, pU) {
        return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === pU
      }
    }

    function HU(UU) {
      return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new dU(UU.token, UU.relay)
    }
    class sU {
      constructor() {
        this.relays = new Map
      }
      for (UU) {
        let pU = this.relays.get(UU.recordingId);
        return void 0 === pU && (pU = HU(UU.partJoiner), this.relays.set(UU.recordingId, pU)), pU
      }
    }
  },
  43789: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      g: () => nU,
      k: () => sU
    });
    var EU = aU(43774),
      cU = aU(1572),
      XU = aU(43787);
    const dU = 1024;

    function HU(UU) {
      return 6e4 + Math.ceil(UU / 16384 * 1e3)
    }

    function sU(UU, pU, aU) {
      const cU = new FormData;
      let XU = pU.byteLength + dU;
      for (const [dU, HU] of Object.entries(UU.fields)) cU.append(dU, HU), XU += (0, EU.h)(dU) + (0, EU.h)(HU);
      return cU.append("file", new Blob([pU], {
        type: aU
      })), {
        form: cU,
        byteLength: XU
      }
    }

    function hU(UU, pU, aU) {
      return new XU.d(`Segment ${UU} failed with ${pU}${null===aU?"":` (${aU})`}`, pU, aU)
    }

    function DU(UU) {
      if (UU < 200 || UU > 299) throw hU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function vU(UU, pU) {
      if ((UU < 200 || UU > 299) && (!pU || 412 !== UU)) throw hU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function AU(UU) {
      var pU, aU;
      if (UU.ok) return null;
      let EU;
      try {
        EU = await UU.text()
      } catch (cU) {
        return console.warn("Session replay couldn't read storage's error answer", cU), null
      }
      return null !== (pU = null === (aU = /<Code>([^<]+)<\/Code>/.exec(EU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
    }
    class nU {
      constructor(UU) {
        var pU;
        let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = UU, this.deadline = void 0, this.relay = void 0, this.deadline = aU.deadline, this.relay = null !== (pU = aU.relay) && void 0 !== pU ? pU : null
      }
      requestPutUrl(UU) {
        return this.presign(UU)
      }
      requestPostTargets(UU) {
        return this.presign(UU)
      }
      async presign(UU) {
        const pU = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(UU),
          signal: this.signal(6e4)
        });
        if (!pU.ok) throw new XU.d(`Segment presign failed with ${pU.status}`, pU.status);
        return await pU.json()
      }
      async put(UU, pU, aU, cU) {
        const XU = await this.sendThroughRelay({
          method: "PUT",
          url: UU,
          ifNoneMatch: cU
        }, pU, aU);
        if (null !== XU) return void vU(XU, cU);
        const dU = {
            method: "PUT",
            headers: {
              "Content-Type": aU,
              ...cU ? {
                "If-None-Match": "*"
              } : {}
            },
            body: pU,
            signal: this.signal(HU(pU.byteLength))
          },
          sU = pU.byteLength <= EU.d ? await EU.e.fetch(UU, dU, pU.byteLength, aU) : await fetch(UU, dU);
        vU(sU.status, cU, await AU(sU))
      }
      async post(UU, pU, aU) {
        const cU = await this.sendThroughRelay({
          method: "POST",
          url: UU.url,
          fields: UU.fields
        }, pU, aU);
        if (null !== cU) return void DU(cU);
        const {
          form: XU,
          byteLength: dU
        } = sU(UU, pU, aU), hU = {
          method: "POST",
          body: XU,
          signal: this.signal(HU(dU))
        }, vU = dU <= EU.d ? await EU.e.fetch(UU.url, hU, dU, aU) : await fetch(UU.url, hU);
        DU(vU.status, await AU(vU))
      }
      async sendThroughRelay(UU, pU, aU) {
        return null === this.relay ? null : await this.relay.send(UU, pU, aU, this.signal(HU(pU.byteLength)), this.deadline)
      }
      signal(UU) {
        const pU = (0, cU.A)(UU);
        return void 0 === this.deadline ? pU : (0, cU.l)([this.deadline, pU])
      }
    }
    class MU {
      async requestPutUrl(UU) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(UU) {
        return {
          targets: Array.from({
            length: UU.parts.count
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
  43748: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(42508),
      cU = aU.n(EU);

    function XU() {
      return cU()('(()=>{var UU={12:(UU,pU,aU)=>{function EU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function cU(UU){return UU instanceof Uint8Array&&(!EU()||!Buffer.isBuffer(UU))}function XU(UU){return UU instanceof ArrayBuffer}function dU(UU){return!!EU()&&Buffer.isBuffer(UU)}var HU=aU(17).e,sU=aU(26).c,hU="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";pU.b=function(UU){if(!cU(UU)&&!XU(UU)&&!dU(UU))throw new TypeError(hU);var pU=!1,aU=!1;cU(UU)?pU=!0:XU(UU)&&(aU=!0,UU=new Uint8Array(UU));var EU,HU,DU,vU=new sU(UU),AU=vU.maxCompressedLength();if(pU?(EU=new Uint8Array(AU),DU=vU.compressToBuffer(EU)):aU?(EU=new ArrayBuffer(AU),HU=new Uint8Array(EU),DU=vU.compressToBuffer(HU)):(EU=Buffer.alloc(AU),DU=vU.compressToBuffer(EU)),!EU.slice){var nU=new Uint8Array(Array.prototype.slice.call(EU,0,DU));if(pU)return nU;if(aU)return nU.buffer;throw new Error("Not implemented")}return EU.slice(0,DU)}},26:(UU,pU)=>{var aU=new Array(15);function EU(UU,pU){return 506832829*UU>>>pU}function cU(UU,pU){return UU[pU]+(UU[pU+1]<<8)+(UU[pU+2]<<16)+(UU[pU+3]<<24)}function XU(UU,pU,aU){return UU[pU]===UU[aU]&&UU[pU+1]===UU[aU+1]&&UU[pU+2]===UU[aU+2]&&UU[pU+3]===UU[aU+3]}function dU(UU,pU,aU,EU,cU){var XU;for(XU=0;XU<cU;XU++)aU[EU+XU]=UU[pU+XU]}function HU(UU,pU,aU,EU,cU){return aU<=60?(EU[cU]=aU-1<<2,cU+=1):aU<256?(EU[cU]=240,EU[cU+1]=aU-1,cU+=2):(EU[cU]=244,EU[cU+1]=aU-1&255,EU[cU+2]=aU-1>>>8,cU+=3),dU(UU,pU,EU,cU,aU),cU+aU}function sU(UU,pU,aU,EU){return EU<12&&aU<2048?(UU[pU]=1+(EU-4<<2)+(aU>>>8<<5),UU[pU+1]=255&aU,pU+2):(UU[pU]=2+(EU-1<<2),UU[pU+1]=255&aU,UU[pU+2]=aU>>>8,pU+3)}function hU(UU,pU,aU,EU){for(;EU>=68;)pU=sU(UU,pU,aU,64),EU-=64;return EU>64&&(pU=sU(UU,pU,aU,60),EU-=60),sU(UU,pU,aU,EU)}function DU(UU,pU,dU,sU,DU){for(var vU=1;1<<vU<=dU&&vU<=14;)vU+=1;var AU=32-(vU-=1);"undefined"===typeof aU[vU]&&(aU[vU]=new Uint16Array(1<<vU));var nU,MU=aU[vU];for(nU=0;nU<MU.length;nU++)MU[nU]=0;var KU,VU,bU,CU,rU,TU,fU,WU,qU,lU,RU=pU+dU,FU=pU,PU=pU,IU=!0;if(dU>=15)for(KU=RU-15,bU=EU(cU(UU,pU+=1),AU);IU;){TU=32,CU=pU;do{if(VU=bU,fU=TU>>>5,TU+=1,CU=(pU=CU)+fU,pU>KU){IU=!1;break}bU=EU(cU(UU,CU),AU),rU=FU+MU[VU],MU[VU]=pU-FU}while(!XU(UU,pU,rU));if(!IU)break;DU=HU(UU,PU,pU-PU,sU,DU);do{for(WU=pU,qU=4;pU+qU<RU&&UU[pU+qU]===UU[rU+qU];)qU+=1;if(pU+=qU,DU=hU(sU,DU,WU-rU,qU),PU=pU,pU>=KU){IU=!1;break}MU[EU(cU(UU,pU-1),AU)]=pU-1-FU,rU=FU+MU[lU=EU(cU(UU,pU),AU)],MU[lU]=pU-FU}while(XU(UU,pU,rU));if(!IU)break;bU=EU(cU(UU,pU+=1),AU)}return PU<RU&&(DU=HU(UU,PU,RU-PU,sU,DU)),DU}function vU(UU,pU,aU){do{pU[aU]=127&UU,(UU>>>=7)>0&&(pU[aU]+=128),aU+=1}while(UU>0);return aU}function AU(UU){this.array=UU}AU.prototype.maxCompressedLength=function(){var UU=this.array.length;return 32+UU+Math.floor(UU/6)},AU.prototype.compressToBuffer=function(UU){var pU,aU=this.array,EU=aU.length,cU=0,XU=0;for(XU=vU(EU,UU,XU);cU<EU;)XU=DU(aU,cU,pU=Math.min(EU-cU,65536),UU,XU),cU+=pU;return XU},pU.c=AU},17:(UU,pU)=>{var aU=[0,255,65535,16777215,4294967295];function EU(UU,pU,aU,EU,cU){var XU;for(XU=0;XU<cU;XU++)aU[EU+XU]=UU[pU+XU]}function cU(UU,pU,aU,EU){var cU;for(cU=0;cU<EU;cU++)UU[pU+cU]=UU[pU-aU+cU]}function XU(UU){this.array=UU,this.pos=0}XU.prototype.readUncompressedLength=function(){for(var UU,pU,aU=0,EU=0;EU<32&&this.pos<this.array.length;){if(UU=this.array[this.pos],this.pos+=1,(pU=127&UU)<<EU>>>EU!==pU)return-1;if(aU|=pU<<EU,UU<128)return aU;EU+=7}return-1},XU.prototype.uncompressToBuffer=function(UU){for(var pU,XU,dU,HU,sU=this.array,hU=sU.length,DU=this.pos,vU=0;DU<sU.length;)if(pU=sU[DU],DU+=1,0===(3&pU)){if((XU=1+(pU>>>2))>60){if(DU+3>=hU)return!1;dU=XU-60,XU=1+((XU=sU[DU]+(sU[DU+1]<<8)+(sU[DU+2]<<16)+(sU[DU+3]<<24))&aU[dU]),DU+=dU}if(DU+XU>hU)return!1;EU(sU,DU,UU,vU,XU),DU+=XU,vU+=XU}else{switch(3&pU){case 1:XU=4+(pU>>>2&7),HU=sU[DU]+(pU>>>5<<8),DU+=1;break;case 2:if(DU+1>=hU)return!1;XU=1+(pU>>>2),HU=sU[DU]+(sU[DU+1]<<8),DU+=2;break;case 3:if(DU+3>=hU)return!1;XU=1+(pU>>>2),HU=sU[DU]+(sU[DU+1]<<8)+(sU[DU+2]<<16)+(sU[DU+3]<<24),DU+=4}if(0===HU||HU>vU)return!1;cU(UU,vU,HU,XU),vU+=XU}return!0},pU.e=XU}},pU={};var aU=function aU(EU){var cU=pU[EU];if(void 0!==cU)return cU.exports;var XU=pU[EU]={exports:{}};return UU[EU](XU,XU.exports,aU),XU.exports}(12);function EU(UU){const pU=(new TextEncoder).encode(UU);return{bytes:(0,aU.b)(pU),inflatedBytes:pU.byteLength}}const cU=self;self.onmessage=UU=>{const{id:pU,text:aU}=UU.data,XU={id:pU,...EU(aU)};cU.postMessage(XU,[XU.bytes.buffer])}})();', "Worker", void 0, aU.p + "replayDomChunk.worker.13b5ba6a.worker.js")
    }
    class dU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(UU) {
        return new Promise(((pU, aU) => {
          var EU;
          const cU = null !== (EU = this.worker) && void 0 !== EU ? EU : this.start();
          if (null === cU) return void aU(this.failure);
          const XU = this.nextId++;
          this.waiting.set(XU, {
            resolve: pU,
            reject: aU
          });
          const dU = {
            id: XU,
            text: UU
          };
          cU.postMessage(dU), this.watchdog ??= this.startWatchdog()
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
          this.worker = new XU
        } catch (UU) {
          return this.broke(`didn't start: ${String(UU)}`), null
        }
        return this.worker.onmessage = UU => {
          const {
            id: pU,
            bytes: aU,
            inflatedBytes: EU
          } = UU.data, cU = this.waiting.get(pU);
          this.waiting.delete(pU), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === cU || void 0 === cU || cU.resolve({
            bytes: aU,
            inflatedBytes: EU
          })
        }, this.worker.onerror = UU => {
          this.broke(UU.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const UU = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - UU > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(UU) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${UU}`), this.fail(new Error(`page recording worker failed: ${UU}`))
      }
      fail(UU) {
        var pU;
        this.failure ??= UU, this.stopWatchdog(), null === (pU = this.worker) || void 0 === pU || pU.terminate(), this.worker = null;
        for (const {
            reject: aU
          }
          of this.waiting.values()) aU(UU);
        this.waiting.clear()
      }
    }
  },
  43733: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(43738);

    function cU(UU) {
      const pU = (new TextEncoder).encode(UU);
      return {
        bytes: (0, EU.b)(pU),
        inflatedBytes: pU.byteLength
      }
    }
  },
  43752: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => XU
    });
    const EU = 20;
    let cU = Date.now() - performance.now();

    function XU() {
      const UU = performance.now(),
        pU = Date.now();
      return Math.abs(pU - (UU + cU)) > EU && (cU = pU - UU), UU + cU
    }
  },
  43758: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(43766),
      cU = aU(43772),
      XU = aU(1577);

    function dU() {
      return {
        segmentUploadUrl: `${XU.clientSideServerUrls.indexUrl}${EU.m}`,
        manifestUrl: `${XU.clientSideServerUrls.indexUrl}${EU.h}`,
        timeline: {
          url: `${XU.clientSideServerUrls.indexUrl}${cU.o}`,
          maxEvents: cU.g,
          maxBodyBytes: cU.e
        }
      }
    }
  },
  43774: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => cU,
      e: () => dU,
      h: () => XU
    });
    var EU = aU(2331);
    const cU = 32768;

    function XU(UU) {
      return (new TextEncoder).encode(UU).byteLength
    }
    const dU = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(UU, pU, aU, cU, XU) {
        if (this.inFlightBytes + aU > 49152) return await fetch(UU, pU);
        this.inFlightBytes += aU, this.countLabel(cU, 1), null === XU || void 0 === XU || XU(!0);
        const dU = () => {
          this.inFlightBytes -= aU, this.countLabel(cU, -1)
        };
        let HU;
        try {
          HU = await fetch(UU, {
            ...pU,
            keepalive: !0
          })
        } catch (hU) {
          var sU;
          if (dU(), null !== (sU = pU.signal) && void 0 !== sU && sU.aborted || (0, EU.c)()) throw hU;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", hU), null === XU || void 0 === XU || XU(!1), await fetch(UU, pU)
        }
        return dU(), HU
      }
      isInFlight(UU) {
        var pU;
        return (null !== (pU = this.inFlightLabels.get(UU)) && void 0 !== pU ? pU : 0) > 0
      }
      sendBeacon(UU, pU) {
        const aU = XU(pU);
        return !(this.inFlightBytes + aU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([pU], {
          type: "text/plain"
        })), aU)
      }
      sendUploadBeacon(UU, pU, aU) {
        return !(this.inFlightBytes + aU > 40960) && this.beaconSent(navigator.sendBeacon(UU, pU), aU)
      }
      countLabel(UU, pU) {
        var aU;
        void 0 !== UU && this.inFlightLabels.set(UU, (null !== (aU = this.inFlightLabels.get(UU)) && void 0 !== aU ? aU : 0) + pU)
      }
      beaconSent(UU, pU) {
        return UU && (this.inFlightBytes += pU, setTimeout((() => {
          this.inFlightBytes -= pU
        }), 1e4)), UU
      }
    }
  },
  43776: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(43774),
      cU = aU(1572);
    const XU = 6e4;
    async function dU(UU) {
      if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
      const pU = await UU.json();
      return "rejected" in pU ? (console.warn(`Session replay manifest refused: ${pU.reason}`), pU.retryable ? "retryLater" : "refused") : "uploaded"
    }
    async function HU(UU, pU) {
      const aU = JSON.stringify(pU);
      try {
        const pU = await EU.e.fetch(UU, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: aU,
          signal: (0, cU.A)(XU)
        }, (0, EU.h)(aU));
        return await dU(pU)
      } catch (HU) {
        return console.warn("Session replay manifest upload failed.", HU), "retryLater"
      }
    }
  },
  43782: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => hU
    });
    var EU = aU(43774);
    const cU = 16384,
      XU = 100,
      dU = (0, EU.h)(',"domSegments":[]');

    function HU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cU;
      const {
        domSegments: HU,
        ...sU
      } = UU.manifest, hU = () => ({
        ...UU,
        manifest: {
          ...sU,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), DU = (0, EU.h)(JSON.stringify(hU())), vU = [];
      let AU = {
          request: hU(),
          items: []
        },
        nU = DU;
      const MU = (UU, pU) => {
          var aU;
          return "domSegments" === pU ? null !== (aU = UU.manifest.domSegments) && void 0 !== aU ? aU : [] : "creatorGrants" === pU ? UU.creatorGrants : UU.manifest[pU]
        },
        KU = (UU, pU, aU) => aU + (UU.length > 0 ? 1 : "domSegments" === pU.list ? dU : 0);
      for (const cU of pU) {
        const UU = (0, EU.h)(JSON.stringify(cU.value));
        let pU = MU(AU.request, cU.list);
        AU.items.length > 0 && (nU + KU(pU, cU, UU) > aU || pU.length >= XU) && (vU.push(AU), AU = {
          request: hU(),
          items: []
        }, nU = DU, pU = MU(AU.request, cU.list)), nU += KU(pU, cU, UU), "domSegments" === cU.list && (AU.request.manifest.domSegments = pU), pU.push(cU.value), AU.items.push(cU)
      }
      return vU.push(AU), vU
    }

    function sU(UU) {
      var pU;
      return [...UU.creatorGrants.map((UU => ({
        list: "creatorGrants",
        value: UU
      }))), ...UU.manifest.games.map((UU => ({
        list: "games",
        value: UU
      }))), ...UU.manifest.videoSegments.map((UU => ({
        list: "videoSegments",
        value: UU
      }))), ...UU.manifest.telemetrySegments.map((UU => ({
        list: "telemetrySegments",
        value: UU
      }))), ...(null !== (pU = UU.manifest.domSegments) && void 0 !== pU ? pU : []).map((UU => ({
        list: "domSegments",
        value: UU
      })))]
    }

    function hU(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
      return HU(UU, sU(UU), pU).map((UU => {
        let {
          request: pU
        } = UU;
        return pU
      }))
    }
  },
  43787: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    class EU extends Error {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(UU), this.status = pU, this.storageCode = aU
      }
    }
  },
  43772: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => XU,
      j: () => dU,
      l: () => HU,
      o: () => EU
    });
    const EU = "/index/replay/timeline",
      cU = 102400,
      XU = 100,
      dU = 64,
      HU = 32768
  },
  43766: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      f: () => sU,
      h: () => cU,
      l: () => XU,
      m: () => EU,
      n: () => dU
    });
    const EU = "/index/replay/segment-upload-url",
      cU = "/index/replay/manifest";
    const XU = 65536;

    function dU(UU) {
      return {
        count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
      }
    }
    const HU = 24576,
      sU = (Math.ceil(HU / 3), 432e5)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);