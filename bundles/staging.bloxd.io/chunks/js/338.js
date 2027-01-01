export const id = 338;
export const ids = [338];
export const modules = {
  43610: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => GC
    });
    var IC = zC(8099);
    const wC = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function cC(CC) {
      return new Promise(((FC, zC) => {
        CC.onsuccess = () => {
          FC(CC.result)
        }, CC.onerror = () => {
          zC(CC.error)
        }
      }))
    }

    function gC(CC) {
      return new Promise(((FC, zC) => {
        CC.oncomplete = () => {
          FC()
        }, CC.onerror = () => {
          zC(CC.error)
        }, CC.onabort = () => {
          var FC;
          zC(null !== (FC = CC.error) && void 0 !== FC ? FC : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function yC(CC) {
      return IDBKeyRange.bound([CC], [CC, []])
    }

    function kC(CC, FC) {
      return IDBKeyRange.bound([CC, FC], [CC, FC, []])
    }
    class GC {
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
      putRecording(CC) {
        this.write(["recordings"], (FC => {
          FC.objectStore("recordings").put(CC)
        }))
      }
      putVideoSequence(CC, FC, zC) {
        this.write(["recordings", "videoSequences"], (IC => {
          IC.objectStore("recordings").put(CC), IC.objectStore("videoSequences").put({
            recordingId: CC.recordingId,
            segmentId: FC,
            sequence: zC
          })
        }))
      }
      appendVideo(CC, FC) {
        this.write(["videoHeaders", "videoChunks"], (zC => {
          zC.objectStore("videoHeaders").put(CC);
          const IC = zC.objectStore("videoChunks");
          for (const CC of FC) IC.put(CC)
        }))
      }
      putVideoProgress(CC, FC) {
        this.write(["videoProgress", "videoChunks"], (zC => {
          if (zC.objectStore("videoProgress").put(CC), FC > 0) {
            const {
              recordingId: IC,
              segmentId: wC
            } = CC;
            zC.objectStore("videoChunks").delete(IDBKeyRange.bound([IC, wC, 0], [IC, wC, FC], !1, !0))
          }
        }))
      }
      removeVideoChunks(CC, FC) {
        this.write(["videoChunks"], (zC => {
          zC.objectStore("videoChunks").delete(kC(CC, FC))
        }))
      }
      removeVideo(CC, FC) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (zC => {
          zC.objectStore("videoHeaders").delete([CC, FC]), zC.objectStore("videoChunks").delete(kC(CC, FC)), zC.objectStore("videoSequences").delete([CC, FC]), zC.objectStore("videoProgress").delete([CC, FC])
        }))
      }
      putTelemetry(CC) {
        this.write(["telemetry"], (FC => {
          FC.objectStore("telemetry").put(CC)
        }))
      }
      removeTelemetry(CC, FC) {
        this.write(["telemetry"], (zC => {
          zC.objectStore("telemetry").delete([CC, FC])
        }))
      }
      putDom(CC) {
        this.write(["dom"], (FC => {
          FC.objectStore("dom").put(CC)
        }))
      }
      queueDom(CC, FC, zC) {
        this.write(["recordings", "dom", "domTail"], (IC => {
          IC.objectStore("recordings").put(CC), IC.objectStore("dom").put(FC), IC.objectStore("domTail").delete(kC(FC.recordingId, zC))
        }), (IC => {
          console.warn(`Session replay couldn't journal page recording chunk ${FC.sequence}; a closing tab may lose it.`, IC), this.write(["recordings", "domTail"], (IC => {
            IC.objectStore("recordings").put(CC), IC.objectStore("domTail").delete(kC(FC.recordingId, zC))
          }))
        }))
      }
      putDomTail(CC) {
        this.tailRecordings.add(CC.recordingId), this.write(["domTail"], (FC => {
          FC.objectStore("domTail").put(CC)
        }))
      }
      removeDomTail(CC, FC) {
        this.write(["domTail"], (zC => {
          zC.objectStore("domTail").delete(kC(CC, FC))
        }))
      }
      removeDom(CC, FC) {
        this.write(["dom"], (zC => {
          zC.objectStore("dom").delete([CC, FC])
        }))
      }
      putTimeline(CC) {
        this.write(["timeline"], (FC => {
          FC.objectStore("timeline").put(CC)
        }))
      }
      removeTimeline(CC, FC) {
        0 !== FC.length && this.write(["timeline"], (zC => {
          const IC = zC.objectStore("timeline");
          for (const wC of FC) IC.delete([CC, wC])
        }))
      }
      async listRecordings() {
        const CC = await this.open();
        return await cC(CC.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(CC) {
        const FC = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          zC = yC(CC.recordingId),
          IC = CC => cC(FC.objectStore(CC).getAll(zC)),
          [wC, gC, kC, GC, vC, pC, nC, MC] = await Promise.all([IC("videoHeaders"), IC("videoChunks"), IC("videoSequences"), IC("videoProgress"), IC("telemetry"), IC("dom"), IC("domTail"), IC("timeline")]);
        return {
          recording: CC,
          telemetry: vC,
          dom: pC,
          domTails: nC,
          timeline: MC,
          video: wC.map((CC => {
            var FC, zC, IC;
            return {
              header: CC,
              sequence: null !== (FC = null === (zC = kC.find((FC => FC.segmentId === CC.segmentId))) || void 0 === zC ? void 0 : zC.sequence) && void 0 !== FC ? FC : null,
              progress: null !== (IC = GC.find((FC => FC.segmentId === CC.segmentId))) && void 0 !== IC ? IC : null,
              chunks: gC.filter((FC => FC.segmentId === CC.segmentId))
            }
          }))
        }
      }
      async deleteRecording(CC) {
        const FC = (await this.open()).transaction([...wC], "readwrite");
        FC.objectStore("recordings").delete(CC);
        for (const zC of wC.slice(1)) FC.objectStore(zC).delete(yC(CC));
        await gC(FC)
      }
      async forgetSent(CC, FC) {
        const zC = (await this.open()).transaction([...wC], "readwrite"),
          {
            recordingId: IC
          } = CC;
        zC.objectStore("recordings").put(CC);
        for (const wC of FC.videoSegmentIds) zC.objectStore("videoHeaders").delete([IC, wC]), zC.objectStore("videoChunks").delete(kC(IC, wC)), zC.objectStore("videoSequences").delete([IC, wC]), zC.objectStore("videoProgress").delete([IC, wC]);
        for (const wC of FC.telemetrySequences) zC.objectStore("telemetry").delete([IC, wC]);
        for (const wC of FC.domSequences) zC.objectStore("dom").delete([IC, wC]);
        for (const wC of FC.domTailChunks) zC.objectStore("domTail").delete(kC(IC, wC));
        for (const wC of FC.timelineUuids) zC.objectStore("timeline").delete([IC, wC]);
        await gC(zC)
      }
      write(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC => {
          this.fail(CC)
        };
        if (this.failed) return;
        const IC = IC => {
          try {
            var wC;
            const cC = IC.transaction(CC, "readwrite");
            FC(cC), null === (wC = cC.commit) || void 0 === wC || wC.call(cC), gC(cC).catch(zC)
          } catch (cC) {
            zC(cC)
          }
        };
        null === this.db ? this.open().then(IC, (CC => {
          this.fail(CC)
        })) : IC(this.db)
      }
      fail(CC) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", CC), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const CC = CC => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", CC)
        };
        try {
          const FC = this.db.transaction(["domTail"], "readwrite");
          for (const CC of this.tailRecordings) FC.objectStore("domTail").delete(yC(CC));
          gC(FC).catch(CC)
        } catch (FC) {
          CC(FC)
        }
      }
      open() {
        return this.opening ??= new Promise(((CC, FC) => {
          const zC = indexedDB.open(IC.i, 5);
          zC.onupgradeneeded = CC => {
            const FC = zC.result;
            CC.oldVersion < 1 && (FC.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), FC.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), FC.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), FC.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), FC.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), CC.oldVersion < 2 && FC.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), CC.oldVersion < 3 && FC.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), CC.oldVersion < 4 && FC.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), FC.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let wC = !1;
          zC.onblocked = () => {
            wC = !0, FC(new Error("An older tab holds the upload journal at an earlier version"))
          }, zC.onsuccess = () => {
            wC ? zC.result.close() : (this.db = zC.result, this.db.onversionchange = () => {
              var CC;
              this.dropTails(), null === (CC = this.db) || void 0 === CC || CC.close(), this.db = null, this.opening = null
            }, CC(zC.result))
          }, zC.onerror = () => {
            FC(zC.error)
          }
        })), this.opening
      }
    }
  },
  43572: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => kC,
      e: () => cC,
      h: () => yC
    });
    var IC = zC(43555);
    const wC = new TextEncoder;

    function cC(CC, FC) {
      return new Blob([wC.encode(`${JSON.stringify(CC)}\n`), FC], {
        type: "text/plain"
      })
    }
    class gC {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = CC, this.relay = FC, this.nowMs = zC, this.refused = !1, this.skipUntilMs = 0
      }
      async send(CC, FC, zC, wC, gC) {
        if (this.goesDirect(FC, zC)) return null;
        const yC = cC({
            token: this.token,
            contentType: zC,
            target: CC
          }, FC),
          kC = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: yC,
            signal: wC
          };
        let GC;
        try {
          const CC = FC.byteLength <= IC.d ? await IC.h.fetch(this.relay.url, kC, yC.size, zC) : await fetch(this.relay.url, kC);
          if (!CC.ok) throw new Error(`HTTP ${CC.status}`);
          if (GC = await CC.json(), "refused" !== GC.outcome && ("forwarded" !== GC.outcome || !Number.isInteger(GC.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(GC)}`)
        } catch (vC) {
          if (!0 === (null === gC || void 0 === gC ? void 0 : gC.aborted)) throw vC;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", vC), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === GC.outcome ? (console.info(`Session replay's part joiner refused to relay (${GC.reason}); uploading straight to storage.`), this.refused = !0, null) : GC.status
      }
      beacon(CC, FC, zC, IC) {
        if (this.goesDirect(FC, zC)) return null;
        const wC = cC({
          token: this.token,
          contentType: zC,
          target: CC
        }, FC);
        return IC.sendUploadBeacon(this.relay.url, wC, wC.size)
      }
      goesDirect(CC, FC) {
        return this.refused || this.nowMs() < this.skipUntilMs || CC.byteLength > this.relay.maxBytes || "video/mp4" === FC
      }
    }

    function yC(CC) {
      return void 0 === (null === CC || void 0 === CC ? void 0 : CC.relay) ? null : new gC(CC.token, CC.relay)
    }
    class kC {
      constructor() {
        this.relays = new Map
      }
      for (CC) {
        let FC = this.relays.get(CC.recordingId);
        return void 0 === FC && (FC = yC(CC.partJoiner), this.relays.set(CC.recordingId, FC)), FC
      }
    }
  },
  43580: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => NC,
      d: () => MC,
      f: () => kC
    });
    var IC = zC(43555),
      wC = zC(1555),
      cC = zC(43578);
    const gC = 1024;

    function yC(CC) {
      return 6e4 + Math.ceil(CC / 16384 * 1e3)
    }

    function kC(CC, FC, zC) {
      const wC = new FormData;
      let cC = FC.byteLength + gC;
      for (const [gC, yC] of Object.entries(CC.fields)) wC.append(gC, yC), cC += (0, IC.j)(gC) + (0, IC.j)(yC);
      return wC.append("file", new Blob([FC], {
        type: zC
      })), {
        form: wC,
        byteLength: cC
      }
    }

    function GC(CC, FC, zC) {
      return new cC.e(`Segment ${CC} failed with ${FC}${null===zC?"":` (${zC})`}`, FC, zC)
    }

    function vC(CC) {
      if (CC < 200 || CC > 299) throw GC("POST", CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function pC(CC, FC) {
      if ((CC < 200 || CC > 299) && (!FC || 412 !== CC)) throw GC("PUT", CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function nC(CC) {
      var FC, zC;
      if (CC.ok) return null;
      let IC;
      try {
        IC = await CC.text()
      } catch (wC) {
        return console.warn("Session replay couldn't read storage's error answer", wC), null
      }
      return null !== (FC = null === (zC = /<Code>([^<]+)<\/Code>/.exec(IC)) || void 0 === zC ? void 0 : zC[1]) && void 0 !== FC ? FC : null
    }
    class MC {
      constructor(CC) {
        var FC;
        let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = CC, this.deadline = void 0, this.relay = void 0, this.deadline = zC.deadline, this.relay = null !== (FC = zC.relay) && void 0 !== FC ? FC : null
      }
      requestPutUrl(CC) {
        return this.presign(CC)
      }
      requestPostTargets(CC) {
        return this.presign(CC)
      }
      async presign(CC) {
        const FC = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(CC),
          signal: this.signal(6e4)
        });
        if (!FC.ok) throw new cC.e(`Segment presign failed with ${FC.status}`, FC.status);
        return await FC.json()
      }
      async put(CC, FC, zC, wC) {
        const cC = await this.sendThroughRelay({
          method: "PUT",
          url: CC,
          ifNoneMatch: wC
        }, FC, zC);
        if (null !== cC) return void pC(cC, wC);
        const gC = {
            method: "PUT",
            headers: {
              "Content-Type": zC,
              ...wC ? {
                "If-None-Match": "*"
              } : {}
            },
            body: FC,
            signal: this.signal(yC(FC.byteLength))
          },
          kC = FC.byteLength <= IC.d ? await IC.h.fetch(CC, gC, FC.byteLength, zC) : await fetch(CC, gC);
        pC(kC.status, wC, await nC(kC))
      }
      async post(CC, FC, zC) {
        const wC = await this.sendThroughRelay({
          method: "POST",
          url: CC.url,
          fields: CC.fields
        }, FC, zC);
        if (null !== wC) return void vC(wC);
        const {
          form: cC,
          byteLength: gC
        } = kC(CC, FC, zC), GC = {
          method: "POST",
          body: cC,
          signal: this.signal(yC(gC))
        }, pC = gC <= IC.d ? await IC.h.fetch(CC.url, GC, gC, zC) : await fetch(CC.url, GC);
        vC(pC.status, await nC(pC))
      }
      async sendThroughRelay(CC, FC, zC) {
        return null === this.relay ? null : await this.relay.send(CC, FC, zC, this.signal(yC(FC.byteLength)), this.deadline)
      }
      signal(CC) {
        const FC = (0, wC.n)(CC);
        return void 0 === this.deadline ? FC : (0, wC.g)([this.deadline, FC])
      }
    }
    class NC {
      async requestPutUrl(CC) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(CC) {
        return {
          targets: Array.from({
            length: CC.parts.count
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
  43527: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(42269),
      wC = zC.n(IC);

    function cC() {
      return wC()('(()=>{var CC={6:(CC,FC,zC)=>{function IC(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function wC(CC){return CC instanceof Uint8Array&&(!IC()||!Buffer.isBuffer(CC))}function cC(CC){return CC instanceof ArrayBuffer}function gC(CC){return!!IC()&&Buffer.isBuffer(CC)}var yC=zC(13).b,kC=zC(22).c,GC="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";FC.b=function(CC){if(!wC(CC)&&!cC(CC)&&!gC(CC))throw new TypeError(GC);var FC=!1,zC=!1;wC(CC)?FC=!0:cC(CC)&&(zC=!0,CC=new Uint8Array(CC));var IC,yC,vC,pC=new kC(CC),nC=pC.maxCompressedLength();if(FC?(IC=new Uint8Array(nC),vC=pC.compressToBuffer(IC)):zC?(IC=new ArrayBuffer(nC),yC=new Uint8Array(IC),vC=pC.compressToBuffer(yC)):(IC=Buffer.alloc(nC),vC=pC.compressToBuffer(IC)),!IC.slice){var MC=new Uint8Array(Array.prototype.slice.call(IC,0,vC));if(FC)return MC;if(zC)return MC.buffer;throw new Error("Not implemented")}return IC.slice(0,vC)}},22:(CC,FC)=>{var zC=new Array(15);function IC(CC,FC){return 506832829*CC>>>FC}function wC(CC,FC){return CC[FC]+(CC[FC+1]<<8)+(CC[FC+2]<<16)+(CC[FC+3]<<24)}function cC(CC,FC,zC){return CC[FC]===CC[zC]&&CC[FC+1]===CC[zC+1]&&CC[FC+2]===CC[zC+2]&&CC[FC+3]===CC[zC+3]}function gC(CC,FC,zC,IC,wC){var cC;for(cC=0;cC<wC;cC++)zC[IC+cC]=CC[FC+cC]}function yC(CC,FC,zC,IC,wC){return zC<=60?(IC[wC]=zC-1<<2,wC+=1):zC<256?(IC[wC]=240,IC[wC+1]=zC-1,wC+=2):(IC[wC]=244,IC[wC+1]=zC-1&255,IC[wC+2]=zC-1>>>8,wC+=3),gC(CC,FC,IC,wC,zC),wC+zC}function kC(CC,FC,zC,IC){return IC<12&&zC<2048?(CC[FC]=1+(IC-4<<2)+(zC>>>8<<5),CC[FC+1]=255&zC,FC+2):(CC[FC]=2+(IC-1<<2),CC[FC+1]=255&zC,CC[FC+2]=zC>>>8,FC+3)}function GC(CC,FC,zC,IC){for(;IC>=68;)FC=kC(CC,FC,zC,64),IC-=64;return IC>64&&(FC=kC(CC,FC,zC,60),IC-=60),kC(CC,FC,zC,IC)}function vC(CC,FC,gC,kC,vC){for(var pC=1;1<<pC<=gC&&pC<=14;)pC+=1;var nC=32-(pC-=1);"undefined"===typeof zC[pC]&&(zC[pC]=new Uint16Array(1<<pC));var MC,NC=zC[pC];for(MC=0;MC<NC.length;MC++)NC[MC]=0;var iC,tC,JC,fC,UC,SC,PC,WC,VC,aC,HC=FC+gC,RC=FC,OC=FC,bC=!0;if(gC>=15)for(iC=HC-15,JC=IC(wC(CC,FC+=1),nC);bC;){SC=32,fC=FC;do{if(tC=JC,PC=SC>>>5,SC+=1,fC=(FC=fC)+PC,FC>iC){bC=!1;break}JC=IC(wC(CC,fC),nC),UC=RC+NC[tC],NC[tC]=FC-RC}while(!cC(CC,FC,UC));if(!bC)break;vC=yC(CC,OC,FC-OC,kC,vC);do{for(WC=FC,VC=4;FC+VC<HC&&CC[FC+VC]===CC[UC+VC];)VC+=1;if(FC+=VC,vC=GC(kC,vC,WC-UC,VC),OC=FC,FC>=iC){bC=!1;break}NC[IC(wC(CC,FC-1),nC)]=FC-1-RC,UC=RC+NC[aC=IC(wC(CC,FC),nC)],NC[aC]=FC-RC}while(cC(CC,FC,UC));if(!bC)break;JC=IC(wC(CC,FC+=1),nC)}return OC<HC&&(vC=yC(CC,OC,HC-OC,kC,vC)),vC}function pC(CC,FC,zC){do{FC[zC]=127&CC,(CC>>>=7)>0&&(FC[zC]+=128),zC+=1}while(CC>0);return zC}function nC(CC){this.array=CC}nC.prototype.maxCompressedLength=function(){var CC=this.array.length;return 32+CC+Math.floor(CC/6)},nC.prototype.compressToBuffer=function(CC){var FC,zC=this.array,IC=zC.length,wC=0,cC=0;for(cC=pC(IC,CC,cC);wC<IC;)cC=vC(zC,wC,FC=Math.min(IC-wC,65536),CC,cC),wC+=FC;return cC},FC.c=nC},13:(CC,FC)=>{var zC=[0,255,65535,16777215,4294967295];function IC(CC,FC,zC,IC,wC){var cC;for(cC=0;cC<wC;cC++)zC[IC+cC]=CC[FC+cC]}function wC(CC,FC,zC,IC){var wC;for(wC=0;wC<IC;wC++)CC[FC+wC]=CC[FC-zC+wC]}function cC(CC){this.array=CC,this.pos=0}cC.prototype.readUncompressedLength=function(){for(var CC,FC,zC=0,IC=0;IC<32&&this.pos<this.array.length;){if(CC=this.array[this.pos],this.pos+=1,(FC=127&CC)<<IC>>>IC!==FC)return-1;if(zC|=FC<<IC,CC<128)return zC;IC+=7}return-1},cC.prototype.uncompressToBuffer=function(CC){for(var FC,cC,gC,yC,kC=this.array,GC=kC.length,vC=this.pos,pC=0;vC<kC.length;)if(FC=kC[vC],vC+=1,0===(3&FC)){if((cC=1+(FC>>>2))>60){if(vC+3>=GC)return!1;gC=cC-60,cC=1+((cC=kC[vC]+(kC[vC+1]<<8)+(kC[vC+2]<<16)+(kC[vC+3]<<24))&zC[gC]),vC+=gC}if(vC+cC>GC)return!1;IC(kC,vC,CC,pC,cC),vC+=cC,pC+=cC}else{switch(3&FC){case 1:cC=4+(FC>>>2&7),yC=kC[vC]+(FC>>>5<<8),vC+=1;break;case 2:if(vC+1>=GC)return!1;cC=1+(FC>>>2),yC=kC[vC]+(kC[vC+1]<<8),vC+=2;break;case 3:if(vC+3>=GC)return!1;cC=1+(FC>>>2),yC=kC[vC]+(kC[vC+1]<<8)+(kC[vC+2]<<16)+(kC[vC+3]<<24),vC+=4}if(0===yC||yC>pC)return!1;wC(CC,pC,yC,cC),pC+=cC}return!0},FC.b=cC}},FC={};var zC=function zC(IC){var wC=FC[IC];if(void 0!==wC)return wC.exports;var cC=FC[IC]={exports:{}};return CC[IC](cC,cC.exports,zC),cC.exports}(6);function IC(CC){const FC=(new TextEncoder).encode(CC);return{bytes:(0,zC.b)(FC),inflatedBytes:FC.byteLength}}const wC=self;self.onmessage=CC=>{const{id:FC,text:zC}=CC.data,cC={id:FC,...IC(zC)};wC.postMessage(cC,[cC.bytes.buffer])}})();', "Worker", void 0, zC.p + "replayDomChunk.worker.c80659c0.worker.js")
    }
    class gC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = CC, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(CC) {
        return new Promise(((FC, zC) => {
          var IC;
          const wC = null !== (IC = this.worker) && void 0 !== IC ? IC : this.start();
          if (null === wC) return void zC(this.failure);
          const cC = this.nextId++;
          this.waiting.set(cC, {
            resolve: FC,
            reject: zC
          });
          const gC = {
            id: cC,
            text: CC
          };
          wC.postMessage(gC), this.watchdog ??= this.startWatchdog()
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
          this.worker = new cC
        } catch (CC) {
          return this.broke(`didn't start: ${String(CC)}`), null
        }
        return this.worker.onmessage = CC => {
          const {
            id: FC,
            bytes: zC,
            inflatedBytes: IC
          } = CC.data, wC = this.waiting.get(FC);
          this.waiting.delete(FC), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === wC || void 0 === wC || wC.resolve({
            bytes: zC,
            inflatedBytes: IC
          })
        }, this.worker.onerror = CC => {
          this.broke(CC.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const CC = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - CC > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(CC) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${CC}`), this.fail(new Error(`page recording worker failed: ${CC}`))
      }
      fail(CC) {
        var FC;
        this.failure ??= CC, this.stopWatchdog(), null === (FC = this.worker) || void 0 === FC || FC.terminate(), this.worker = null;
        for (const {
            reject: zC
          }
          of this.waiting.values()) zC(CC);
        this.waiting.clear()
      }
    }
  },
  43498: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(43503);

    function wC(CC) {
      const FC = (new TextEncoder).encode(CC);
      return {
        bytes: (0, IC.b)(FC),
        inflatedBytes: FC.byteLength
      }
    }
  },
  43530: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => cC
    });
    const IC = 20;
    let wC = Date.now() - performance.now();

    function cC() {
      const CC = performance.now(),
        FC = Date.now();
      return Math.abs(FC - (CC + wC)) > IC && (wC = FC - CC), CC + wC
    }
  },
  43537: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(43541),
      wC = zC(43548),
      cC = zC(1558);

    function gC() {
      return {
        segmentUploadUrl: `${cC.clientSideServerUrls.indexUrl}${IC.q}`,
        manifestUrl: `${cC.clientSideServerUrls.indexUrl}${IC.l}`,
        timeline: {
          url: `${cC.clientSideServerUrls.indexUrl}${wC.j}`,
          maxEvents: wC.c,
          maxBodyBytes: wC.b
        }
      }
    }
  },
  43555: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => wC,
      h: () => gC,
      j: () => cC
    });
    var IC = zC(2295);
    const wC = 32768;

    function cC(CC) {
      return (new TextEncoder).encode(CC).byteLength
    }
    const gC = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(CC, FC, zC, wC, cC) {
        if (this.inFlightBytes + zC > 49152) return await fetch(CC, FC);
        this.inFlightBytes += zC, this.countLabel(wC, 1), null === cC || void 0 === cC || cC(!0);
        const gC = () => {
          this.inFlightBytes -= zC, this.countLabel(wC, -1)
        };
        let yC;
        try {
          yC = await fetch(CC, {
            ...FC,
            keepalive: !0
          })
        } catch (GC) {
          var kC;
          if (gC(), null !== (kC = FC.signal) && void 0 !== kC && kC.aborted || (0, IC.c)()) throw GC;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", GC), null === cC || void 0 === cC || cC(!1), await fetch(CC, FC)
        }
        return gC(), yC
      }
      isInFlight(CC) {
        var FC;
        return (null !== (FC = this.inFlightLabels.get(CC)) && void 0 !== FC ? FC : 0) > 0
      }
      sendBeacon(CC, FC) {
        const zC = cC(FC);
        return !(this.inFlightBytes + zC > 57344) && this.beaconSent(navigator.sendBeacon(CC, new Blob([FC], {
          type: "text/plain"
        })), zC)
      }
      sendUploadBeacon(CC, FC, zC) {
        return !(this.inFlightBytes + zC > 40960) && this.beaconSent(navigator.sendBeacon(CC, FC), zC)
      }
      countLabel(CC, FC) {
        var zC;
        void 0 !== CC && this.inFlightLabels.set(CC, (null !== (zC = this.inFlightLabels.get(CC)) && void 0 !== zC ? zC : 0) + FC)
      }
      beaconSent(CC, FC) {
        return CC && (this.inFlightBytes += FC, setTimeout((() => {
          this.inFlightBytes -= FC
        }), 1e4)), CC
      }
    }
  },
  43561: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(43555),
      wC = zC(1555);
    const cC = 6e4;
    async function gC(CC) {
      if (!CC.ok) return 413 === CC.status ? "refused" : "retryLater";
      const FC = await CC.json();
      return "rejected" in FC ? (console.warn(`Session replay manifest refused: ${FC.reason}`), FC.retryable ? "retryLater" : "refused") : "uploaded"
    }
    async function yC(CC, FC) {
      const zC = JSON.stringify(FC);
      try {
        const FC = await IC.h.fetch(CC, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: zC,
          signal: (0, wC.n)(cC)
        }, (0, IC.j)(zC));
        return await gC(FC)
      } catch (yC) {
        return console.warn("Session replay manifest upload failed.", yC), "retryLater"
      }
    }
  },
  43564: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => GC
    });
    var IC = zC(43555);
    const wC = 16384,
      cC = 100,
      gC = (0, IC.j)(',"domSegments":[]');

    function yC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wC;
      const {
        domSegments: yC,
        ...kC
      } = CC.manifest, GC = () => ({
        ...CC,
        manifest: {
          ...kC,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), vC = (0, IC.j)(JSON.stringify(GC())), pC = [];
      let nC = {
          request: GC(),
          items: []
        },
        MC = vC;
      const NC = (CC, FC) => {
          var zC;
          return "domSegments" === FC ? null !== (zC = CC.manifest.domSegments) && void 0 !== zC ? zC : [] : "creatorGrants" === FC ? CC.creatorGrants : CC.manifest[FC]
        },
        iC = (CC, FC, zC) => zC + (CC.length > 0 ? 1 : "domSegments" === FC.list ? gC : 0);
      for (const wC of FC) {
        const CC = (0, IC.j)(JSON.stringify(wC.value));
        let FC = NC(nC.request, wC.list);
        nC.items.length > 0 && (MC + iC(FC, wC, CC) > zC || FC.length >= cC) && (pC.push(nC), nC = {
          request: GC(),
          items: []
        }, MC = vC, FC = NC(nC.request, wC.list)), MC += iC(FC, wC, CC), "domSegments" === wC.list && (nC.request.manifest.domSegments = FC), FC.push(wC.value), nC.items.push(wC)
      }
      return pC.push(nC), pC
    }

    function kC(CC) {
      var FC;
      return [...CC.creatorGrants.map((CC => ({
        list: "creatorGrants",
        value: CC
      }))), ...CC.manifest.games.map((CC => ({
        list: "games",
        value: CC
      }))), ...CC.manifest.videoSegments.map((CC => ({
        list: "videoSegments",
        value: CC
      }))), ...CC.manifest.telemetrySegments.map((CC => ({
        list: "telemetrySegments",
        value: CC
      }))), ...(null !== (FC = CC.manifest.domSegments) && void 0 !== FC ? FC : []).map((CC => ({
        list: "domSegments",
        value: CC
      })))]
    }

    function GC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC;
      return yC(CC, kC(CC), FC).map((CC => {
        let {
          request: FC
        } = CC;
        return FC
      }))
    }
  },
  43578: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    class IC extends Error {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(CC), this.status = FC, this.storageCode = zC
      }
    }
  },
  43548: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => cC,
      d: () => gC,
      h: () => yC,
      j: () => IC
    });
    const IC = "/index/replay/timeline",
      wC = 102400,
      cC = 100,
      gC = 64,
      yC = 32768
  },
  43541: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      h: () => kC,
      l: () => wC,
      o: () => cC,
      q: () => IC,
      u: () => gC
    });
    const IC = "/index/replay/segment-upload-url",
      wC = "/index/replay/manifest";
    const cC = 65536;

    function gC(CC) {
      return {
        count: Math.ceil(CC.segmentDurationMs / CC.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * CC.bitrate / 8 * (CC.partDurationMs / 1e3)) + 32768
      }
    }
    const yC = 24576,
      kC = (Math.ceil(yC / 3), 432e5)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);