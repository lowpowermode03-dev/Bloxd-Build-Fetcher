export const id = 336;
export const ids = [336];
export const modules = {
  43618: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => sD
    });
    var cD = aD(7954);
    const mD = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function kD(DD) {
      return new Promise(((ED, aD) => {
        DD.onsuccess = () => {
          ED(DD.result)
        }, DD.onerror = () => {
          aD(DD.error)
        }
      }))
    }

    function TD(DD) {
      return new Promise(((ED, aD) => {
        DD.oncomplete = () => {
          ED()
        }, DD.onerror = () => {
          aD(DD.error)
        }, DD.onabort = () => {
          var ED;
          aD(null !== (ED = DD.error) && void 0 !== ED ? ED : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function vD(DD) {
      return IDBKeyRange.bound([DD], [DD, []])
    }

    function nD(DD, ED) {
      return IDBKeyRange.bound([DD, ED], [DD, ED, []])
    }
    class sD {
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
      putRecording(DD) {
        this.write(["recordings"], (ED => {
          ED.objectStore("recordings").put(DD)
        }))
      }
      putVideoSequence(DD, ED, aD) {
        this.write(["recordings", "videoSequences"], (cD => {
          cD.objectStore("recordings").put(DD), cD.objectStore("videoSequences").put({
            recordingId: DD.recordingId,
            segmentId: ED,
            sequence: aD
          })
        }))
      }
      appendVideo(DD, ED) {
        this.write(["videoHeaders", "videoChunks"], (aD => {
          aD.objectStore("videoHeaders").put(DD);
          const cD = aD.objectStore("videoChunks");
          for (const DD of ED) cD.put(DD)
        }))
      }
      putVideoProgress(DD, ED) {
        this.write(["videoProgress", "videoChunks"], (aD => {
          if (aD.objectStore("videoProgress").put(DD), ED > 0) {
            const {
              recordingId: cD,
              segmentId: mD
            } = DD;
            aD.objectStore("videoChunks").delete(IDBKeyRange.bound([cD, mD, 0], [cD, mD, ED], !1, !0))
          }
        }))
      }
      removeVideoChunks(DD, ED) {
        this.write(["videoChunks"], (aD => {
          aD.objectStore("videoChunks").delete(nD(DD, ED))
        }))
      }
      removeVideo(DD, ED) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (aD => {
          aD.objectStore("videoHeaders").delete([DD, ED]), aD.objectStore("videoChunks").delete(nD(DD, ED)), aD.objectStore("videoSequences").delete([DD, ED]), aD.objectStore("videoProgress").delete([DD, ED])
        }))
      }
      putTelemetry(DD) {
        this.write(["telemetry"], (ED => {
          ED.objectStore("telemetry").put(DD)
        }))
      }
      removeTelemetry(DD, ED) {
        this.write(["telemetry"], (aD => {
          aD.objectStore("telemetry").delete([DD, ED])
        }))
      }
      putDom(DD) {
        this.write(["dom"], (ED => {
          ED.objectStore("dom").put(DD)
        }))
      }
      queueDom(DD, ED, aD) {
        this.write(["recordings", "dom", "domTail"], (cD => {
          cD.objectStore("recordings").put(DD), cD.objectStore("dom").put(ED), cD.objectStore("domTail").delete(nD(ED.recordingId, aD))
        }), (cD => {
          console.warn(`Session replay couldn't journal page recording chunk ${ED.sequence}; a closing tab may lose it.`, cD), this.write(["recordings", "domTail"], (cD => {
            cD.objectStore("recordings").put(DD), cD.objectStore("domTail").delete(nD(ED.recordingId, aD))
          }))
        }))
      }
      putDomTail(DD) {
        this.tailRecordings.add(DD.recordingId), this.write(["domTail"], (ED => {
          ED.objectStore("domTail").put(DD)
        }))
      }
      removeDomTail(DD, ED) {
        this.write(["domTail"], (aD => {
          aD.objectStore("domTail").delete(nD(DD, ED))
        }))
      }
      removeDom(DD, ED) {
        this.write(["dom"], (aD => {
          aD.objectStore("dom").delete([DD, ED])
        }))
      }
      putTimeline(DD) {
        this.write(["timeline"], (ED => {
          ED.objectStore("timeline").put(DD)
        }))
      }
      removeTimeline(DD, ED) {
        0 !== ED.length && this.write(["timeline"], (aD => {
          const cD = aD.objectStore("timeline");
          for (const mD of ED) cD.delete([DD, mD])
        }))
      }
      async listRecordings() {
        const DD = await this.open();
        return await kD(DD.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(DD) {
        const ED = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          aD = vD(DD.recordingId),
          cD = DD => kD(ED.objectStore(DD).getAll(aD)),
          [mD, TD, nD, sD, ID, uD, yD, SD] = await Promise.all([cD("videoHeaders"), cD("videoChunks"), cD("videoSequences"), cD("videoProgress"), cD("telemetry"), cD("dom"), cD("domTail"), cD("timeline")]);
        return {
          recording: DD,
          telemetry: ID,
          dom: uD,
          domTails: yD,
          timeline: SD,
          video: mD.map((DD => {
            var ED, aD, cD;
            return {
              header: DD,
              sequence: null !== (ED = null === (aD = nD.find((ED => ED.segmentId === DD.segmentId))) || void 0 === aD ? void 0 : aD.sequence) && void 0 !== ED ? ED : null,
              progress: null !== (cD = sD.find((ED => ED.segmentId === DD.segmentId))) && void 0 !== cD ? cD : null,
              chunks: TD.filter((ED => ED.segmentId === DD.segmentId))
            }
          }))
        }
      }
      async deleteRecording(DD) {
        const ED = (await this.open()).transaction([...mD], "readwrite");
        ED.objectStore("recordings").delete(DD);
        for (const aD of mD.slice(1)) ED.objectStore(aD).delete(vD(DD));
        await TD(ED)
      }
      async forgetSent(DD, ED) {
        const aD = (await this.open()).transaction([...mD], "readwrite"),
          {
            recordingId: cD
          } = DD;
        aD.objectStore("recordings").put(DD);
        for (const mD of ED.videoSegmentIds) aD.objectStore("videoHeaders").delete([cD, mD]), aD.objectStore("videoChunks").delete(nD(cD, mD)), aD.objectStore("videoSequences").delete([cD, mD]), aD.objectStore("videoProgress").delete([cD, mD]);
        for (const mD of ED.telemetrySequences) aD.objectStore("telemetry").delete([cD, mD]);
        for (const mD of ED.domSequences) aD.objectStore("dom").delete([cD, mD]);
        for (const mD of ED.domTailChunks) aD.objectStore("domTail").delete(nD(cD, mD));
        for (const mD of ED.timelineUuids) aD.objectStore("timeline").delete([cD, mD]);
        await TD(aD)
      }
      write(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DD => {
          this.fail(DD)
        };
        if (this.failed) return;
        const cD = cD => {
          try {
            var mD;
            const kD = cD.transaction(DD, "readwrite");
            ED(kD), null === (mD = kD.commit) || void 0 === mD || mD.call(kD), TD(kD).catch(aD)
          } catch (kD) {
            aD(kD)
          }
        };
        null === this.db ? this.open().then(cD, (DD => {
          this.fail(DD)
        })) : cD(this.db)
      }
      fail(DD) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", DD), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const DD = DD => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", DD)
        };
        try {
          const ED = this.db.transaction(["domTail"], "readwrite");
          for (const DD of this.tailRecordings) ED.objectStore("domTail").delete(vD(DD));
          TD(ED).catch(DD)
        } catch (ED) {
          DD(ED)
        }
      }
      open() {
        return this.opening ??= new Promise(((DD, ED) => {
          const aD = indexedDB.open(cD.m, 5);
          aD.onupgradeneeded = DD => {
            const ED = aD.result;
            DD.oldVersion < 1 && (ED.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), ED.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), ED.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), ED.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), ED.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), DD.oldVersion < 2 && ED.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), DD.oldVersion < 3 && ED.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), DD.oldVersion < 4 && ED.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), ED.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let mD = !1;
          aD.onblocked = () => {
            mD = !0, ED(new Error("An older tab holds the upload journal at an earlier version"))
          }, aD.onsuccess = () => {
            mD ? aD.result.close() : (this.db = aD.result, this.db.onversionchange = () => {
              var DD;
              this.dropTails(), null === (DD = this.db) || void 0 === DD || DD.close(), this.db = null, this.opening = null
            }, DD(aD.result))
          }, aD.onerror = () => {
            ED(aD.error)
          }
        })), this.opening
      }
    }
  },
  43577: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      g: () => kD,
      k: () => vD
    });
    var cD = aD(43553);
    const mD = new TextEncoder;

    function kD(DD, ED) {
      return new Blob([mD.encode(`${JSON.stringify(DD)}\n`), ED], {
        type: "text/plain"
      })
    }
    class TD {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = DD, this.relay = ED, this.nowMs = aD, this.refused = !1, this.skipUntilMs = 0
      }
      async send(DD, ED, aD, mD, TD) {
        if (this.goesDirect(ED, aD)) return null;
        const vD = kD({
            token: this.token,
            contentType: aD,
            target: DD
          }, ED),
          nD = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: vD,
            signal: mD
          };
        let sD;
        try {
          const DD = ED.byteLength <= cD.d ? await cD.f.fetch(this.relay.url, nD, vD.size, aD) : await fetch(this.relay.url, nD);
          if (!DD.ok) throw new Error(`HTTP ${DD.status}`);
          if (sD = await DD.json(), "refused" !== sD.outcome && ("forwarded" !== sD.outcome || !Number.isInteger(sD.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(sD)}`)
        } catch (ID) {
          if (!0 === (null === TD || void 0 === TD ? void 0 : TD.aborted)) throw ID;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", ID), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === sD.outcome ? (console.info(`Session replay's part joiner refused to relay (${sD.reason}); uploading straight to storage.`), this.refused = !0, null) : sD.status
      }
      beacon(DD, ED, aD, cD) {
        if (this.goesDirect(ED, aD)) return null;
        const mD = kD({
          token: this.token,
          contentType: aD,
          target: DD
        }, ED);
        return cD.sendUploadBeacon(this.relay.url, mD, mD.size)
      }
      goesDirect(DD, ED) {
        return this.refused || this.nowMs() < this.skipUntilMs || DD.byteLength > this.relay.maxBytes || "video/mp4" === ED
      }
    }

    function vD(DD) {
      return void 0 === (null === DD || void 0 === DD ? void 0 : DD.relay) ? null : new TD(DD.token, DD.relay)
    }
    class nD {
      constructor() {
        this.relays = new Map
      }
      for (DD) {
        let ED = this.relays.get(DD.recordingId);
        return void 0 === ED && (ED = vD(DD.partJoiner), this.relays.set(DD.recordingId, ED)), ED
      }
    }
  },
  43584: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => CD,
      f: () => SD,
      g: () => nD
    });
    var cD = aD(43553),
      mD = aD(1546),
      kD = aD(43580);
    const TD = 1024;

    function vD(DD) {
      return 6e4 + Math.ceil(DD / 16384 * 1e3)
    }

    function nD(DD, ED, aD) {
      const mD = new FormData;
      let kD = ED.byteLength + TD;
      for (const [TD, vD] of Object.entries(DD.fields)) mD.append(TD, vD), kD += (0, cD.g)(TD) + (0, cD.g)(vD);
      return mD.append("file", new Blob([ED], {
        type: aD
      })), {
        form: mD,
        byteLength: kD
      }
    }

    function sD(DD, ED, aD) {
      return new kD.d(`Segment ${DD} failed with ${ED}${null===aD?"":` (${aD})`}`, ED, aD)
    }

    function ID(DD) {
      if (DD < 200 || DD > 299) throw sD("POST", DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function uD(DD, ED) {
      if ((DD < 200 || DD > 299) && (!ED || 412 !== DD)) throw sD("PUT", DD, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function yD(DD) {
      var ED, aD;
      if (DD.ok) return null;
      let cD;
      try {
        cD = await DD.text()
      } catch (mD) {
        return console.warn("Session replay couldn't read storage's error answer", mD), null
      }
      return null !== (ED = null === (aD = /<Code>([^<]+)<\/Code>/.exec(cD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
    }
    class SD {
      constructor(DD) {
        var ED;
        let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = DD, this.deadline = void 0, this.relay = void 0, this.deadline = aD.deadline, this.relay = null !== (ED = aD.relay) && void 0 !== ED ? ED : null
      }
      requestPutUrl(DD) {
        return this.presign(DD)
      }
      requestPostTargets(DD) {
        return this.presign(DD)
      }
      async presign(DD) {
        const ED = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(DD),
          signal: this.signal(6e4)
        });
        if (!ED.ok) throw new kD.d(`Segment presign failed with ${ED.status}`, ED.status);
        return await ED.json()
      }
      async put(DD, ED, aD, mD) {
        const kD = await this.sendThroughRelay({
          method: "PUT",
          url: DD,
          ifNoneMatch: mD
        }, ED, aD);
        if (null !== kD) return void uD(kD, mD);
        const TD = {
            method: "PUT",
            headers: {
              "Content-Type": aD,
              ...mD ? {
                "If-None-Match": "*"
              } : {}
            },
            body: ED,
            signal: this.signal(vD(ED.byteLength))
          },
          nD = ED.byteLength <= cD.d ? await cD.f.fetch(DD, TD, ED.byteLength, aD) : await fetch(DD, TD);
        uD(nD.status, mD, await yD(nD))
      }
      async post(DD, ED, aD) {
        const mD = await this.sendThroughRelay({
          method: "POST",
          url: DD.url,
          fields: DD.fields
        }, ED, aD);
        if (null !== mD) return void ID(mD);
        const {
          form: kD,
          byteLength: TD
        } = nD(DD, ED, aD), sD = {
          method: "POST",
          body: kD,
          signal: this.signal(vD(TD))
        }, uD = TD <= cD.d ? await cD.f.fetch(DD.url, sD, TD, aD) : await fetch(DD.url, sD);
        ID(uD.status, await yD(uD))
      }
      async sendThroughRelay(DD, ED, aD) {
        return null === this.relay ? null : await this.relay.send(DD, ED, aD, this.signal(vD(ED.byteLength)), this.deadline)
      }
      signal(DD) {
        const ED = (0, mD.F)(DD);
        return void 0 === this.deadline ? ED : (0, mD.r)([this.deadline, ED])
      }
    }
    class CD {
      async requestPutUrl(DD) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(DD) {
        return {
          targets: Array.from({
            length: DD.parts.count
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
  43525: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(42301),
      mD = aD.n(cD);

    function kD() {
      return mD()('(()=>{var DD={16:(DD,ED,aD)=>{function cD(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function mD(DD){return DD instanceof Uint8Array&&(!cD()||!Buffer.isBuffer(DD))}function kD(DD){return DD instanceof ArrayBuffer}function TD(DD){return!!cD()&&Buffer.isBuffer(DD)}var vD=aD(21).c,nD=aD(24).b,sD="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";ED.b=function(DD){if(!mD(DD)&&!kD(DD)&&!TD(DD))throw new TypeError(sD);var ED=!1,aD=!1;mD(DD)?ED=!0:kD(DD)&&(aD=!0,DD=new Uint8Array(DD));var cD,vD,ID,uD=new nD(DD),yD=uD.maxCompressedLength();if(ED?(cD=new Uint8Array(yD),ID=uD.compressToBuffer(cD)):aD?(cD=new ArrayBuffer(yD),vD=new Uint8Array(cD),ID=uD.compressToBuffer(vD)):(cD=Buffer.alloc(yD),ID=uD.compressToBuffer(cD)),!cD.slice){var SD=new Uint8Array(Array.prototype.slice.call(cD,0,ID));if(ED)return SD;if(aD)return SD.buffer;throw new Error("Not implemented")}return cD.slice(0,ID)}},24:(DD,ED)=>{var aD=new Array(15);function cD(DD,ED){return 506832829*DD>>>ED}function mD(DD,ED){return DD[ED]+(DD[ED+1]<<8)+(DD[ED+2]<<16)+(DD[ED+3]<<24)}function kD(DD,ED,aD){return DD[ED]===DD[aD]&&DD[ED+1]===DD[aD+1]&&DD[ED+2]===DD[aD+2]&&DD[ED+3]===DD[aD+3]}function TD(DD,ED,aD,cD,mD){return aD<=60?(cD[mD]=aD-1<<2,mD+=1):aD<256?(cD[mD]=240,cD[mD+1]=aD-1,mD+=2):(cD[mD]=244,cD[mD+1]=aD-1&255,cD[mD+2]=aD-1>>>8,mD+=3),function(DD,ED,aD,cD,mD){var kD;for(kD=0;kD<mD;kD++)aD[cD+kD]=DD[ED+kD]}(DD,ED,cD,mD,aD),mD+aD}function vD(DD,ED,aD,cD){return cD<12&&aD<2048?(DD[ED]=1+(cD-4<<2)+(aD>>>8<<5),DD[ED+1]=255&aD,ED+2):(DD[ED]=2+(cD-1<<2),DD[ED+1]=255&aD,DD[ED+2]=aD>>>8,ED+3)}function nD(DD,ED,aD,cD){for(;cD>=68;)ED=vD(DD,ED,aD,64),cD-=64;return cD>64&&(ED=vD(DD,ED,aD,60),cD-=60),vD(DD,ED,aD,cD)}function sD(DD,ED,vD,sD,ID){for(var uD=1;1<<uD<=vD&&uD<=14;)uD+=1;var yD=32-(uD-=1);"undefined"===typeof aD[uD]&&(aD[uD]=new Uint16Array(1<<uD));var SD,CD=aD[uD];for(SD=0;SD<CD.length;SD++)CD[SD]=0;var FD,jD,VD,eD,bD,WD,wD,MD,AD,PD,ND=ED+vD,GD=ED,tD=ED,KD=!0;if(vD>=15)for(FD=ND-15,VD=cD(mD(DD,ED+=1),yD);KD;){WD=32,eD=ED;do{if(jD=VD,wD=WD>>>5,WD+=1,eD=(ED=eD)+wD,ED>FD){KD=!1;break}VD=cD(mD(DD,eD),yD),bD=GD+CD[jD],CD[jD]=ED-GD}while(!kD(DD,ED,bD));if(!KD)break;ID=TD(DD,tD,ED-tD,sD,ID);do{for(MD=ED,AD=4;ED+AD<ND&&DD[ED+AD]===DD[bD+AD];)AD+=1;if(ED+=AD,ID=nD(sD,ID,MD-bD,AD),tD=ED,ED>=FD){KD=!1;break}CD[cD(mD(DD,ED-1),yD)]=ED-1-GD,bD=GD+CD[PD=cD(mD(DD,ED),yD)],CD[PD]=ED-GD}while(kD(DD,ED,bD));if(!KD)break;VD=cD(mD(DD,ED+=1),yD)}return tD<ND&&(ID=TD(DD,tD,ND-tD,sD,ID)),ID}function ID(DD){this.array=DD}ID.prototype.maxCompressedLength=function(){var DD=this.array.length;return 32+DD+Math.floor(DD/6)},ID.prototype.compressToBuffer=function(DD){var ED,aD=this.array,cD=aD.length,mD=0,kD=0;for(kD=function(DD,ED,aD){do{ED[aD]=127&DD,(DD>>>=7)>0&&(ED[aD]+=128),aD+=1}while(DD>0);return aD}(cD,DD,kD);mD<cD;)kD=sD(aD,mD,ED=Math.min(cD-mD,65536),DD,kD),mD+=ED;return kD},ED.b=ID},21:(DD,ED)=>{var aD=[0,255,65535,16777215,4294967295];function cD(DD,ED,aD,cD,mD){var kD;for(kD=0;kD<mD;kD++)aD[cD+kD]=DD[ED+kD]}function mD(DD,ED,aD,cD){var mD;for(mD=0;mD<cD;mD++)DD[ED+mD]=DD[ED-aD+mD]}function kD(DD){this.array=DD,this.pos=0}kD.prototype.readUncompressedLength=function(){for(var DD,ED,aD=0,cD=0;cD<32&&this.pos<this.array.length;){if(DD=this.array[this.pos],this.pos+=1,(ED=127&DD)<<cD>>>cD!==ED)return-1;if(aD|=ED<<cD,DD<128)return aD;cD+=7}return-1},kD.prototype.uncompressToBuffer=function(DD){for(var ED,kD,TD,vD,nD=this.array,sD=nD.length,ID=this.pos,uD=0;ID<nD.length;)if(ED=nD[ID],ID+=1,0===(3&ED)){if((kD=1+(ED>>>2))>60){if(ID+3>=sD)return!1;TD=kD-60,kD=1+((kD=nD[ID]+(nD[ID+1]<<8)+(nD[ID+2]<<16)+(nD[ID+3]<<24))&aD[TD]),ID+=TD}if(ID+kD>sD)return!1;cD(nD,ID,DD,uD,kD),ID+=kD,uD+=kD}else{switch(3&ED){case 1:kD=4+(ED>>>2&7),vD=nD[ID]+(ED>>>5<<8),ID+=1;break;case 2:if(ID+1>=sD)return!1;kD=1+(ED>>>2),vD=nD[ID]+(nD[ID+1]<<8),ID+=2;break;case 3:if(ID+3>=sD)return!1;kD=1+(ED>>>2),vD=nD[ID]+(nD[ID+1]<<8)+(nD[ID+2]<<16)+(nD[ID+3]<<24),ID+=4}if(0===vD||vD>uD)return!1;mD(DD,uD,vD,kD),uD+=kD}return!0},ED.c=kD}},ED={};var aD=function aD(cD){var mD=ED[cD];if(void 0!==mD)return mD.exports;var kD=ED[cD]={exports:{}};return DD[cD](kD,kD.exports,aD),kD.exports}(16);function cD(DD){const ED=(new TextEncoder).encode(DD);return{bytes:(0,aD.b)(ED),inflatedBytes:ED.byteLength}}const mD=self;self.onmessage=DD=>{const{id:ED,text:aD}=DD.data,kD={id:ED,...cD(aD)};mD.postMessage(kD,[kD.bytes.buffer])}})();', "Worker", void 0, aD.p + "replayDomChunk.worker.76451a94.worker.js")
    }
    class TD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = DD, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(DD) {
        return new Promise(((ED, aD) => {
          var cD;
          const mD = null !== (cD = this.worker) && void 0 !== cD ? cD : this.start();
          if (null === mD) return void aD(this.failure);
          const kD = this.nextId++;
          this.waiting.set(kD, {
            resolve: ED,
            reject: aD
          });
          const TD = {
            id: kD,
            text: DD
          };
          mD.postMessage(TD), this.watchdog ??= this.startWatchdog()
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
          this.worker = new kD
        } catch (DD) {
          return this.broke(`didn't start: ${String(DD)}`), null
        }
        return this.worker.onmessage = DD => {
          const {
            id: ED,
            bytes: aD,
            inflatedBytes: cD
          } = DD.data, mD = this.waiting.get(ED);
          this.waiting.delete(ED), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === mD || void 0 === mD || mD.resolve({
            bytes: aD,
            inflatedBytes: cD
          })
        }, this.worker.onerror = DD => {
          this.broke(DD.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const DD = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - DD > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(DD) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${DD}`), this.fail(new Error(`page recording worker failed: ${DD}`))
      }
      fail(DD) {
        var ED;
        this.failure ??= DD, this.stopWatchdog(), null === (ED = this.worker) || void 0 === ED || ED.terminate(), this.worker = null;
        for (const {
            reject: aD
          }
          of this.waiting.values()) aD(DD);
        this.waiting.clear()
      }
    }
  },
  43506: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(43508);

    function mD(DD) {
      const ED = (new TextEncoder).encode(DD);
      return {
        bytes: (0, cD.b)(ED),
        inflatedBytes: ED.byteLength
      }
    }
  },
  43530: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => kD
    });
    const cD = 20;
    let mD = Date.now() - performance.now();

    function kD() {
      const DD = performance.now(),
        ED = Date.now();
      return Math.abs(ED - (DD + mD)) > cD && (mD = ED - DD), DD + mD
    }
  },
  43536: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(43543),
      mD = aD(43551),
      kD = aD(1530);

    function TD() {
      return {
        segmentUploadUrl: `${kD.clientSideServerUrls.indexUrl}${cD.m}`,
        manifestUrl: `${kD.clientSideServerUrls.indexUrl}${cD.i}`,
        timeline: {
          url: `${kD.clientSideServerUrls.indexUrl}${mD.r}`,
          maxEvents: mD.i,
          maxBodyBytes: mD.e
        }
      }
    }
  },
  43553: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD,
      f: () => TD,
      g: () => kD
    });
    var cD = aD(2320);
    const mD = 32768;

    function kD(DD) {
      return (new TextEncoder).encode(DD).byteLength
    }
    const TD = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(DD, ED, aD, mD, kD) {
        if (this.inFlightBytes + aD > 49152) return await fetch(DD, ED);
        this.inFlightBytes += aD, this.countLabel(mD, 1), null === kD || void 0 === kD || kD(!0);
        const TD = () => {
          this.inFlightBytes -= aD, this.countLabel(mD, -1)
        };
        let vD;
        try {
          vD = await fetch(DD, {
            ...ED,
            keepalive: !0
          })
        } catch (sD) {
          var nD;
          if (TD(), null !== (nD = ED.signal) && void 0 !== nD && nD.aborted || (0, cD.b)()) throw sD;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", sD), null === kD || void 0 === kD || kD(!1), await fetch(DD, ED)
        }
        return TD(), vD
      }
      isInFlight(DD) {
        var ED;
        return (null !== (ED = this.inFlightLabels.get(DD)) && void 0 !== ED ? ED : 0) > 0
      }
      sendBeacon(DD, ED) {
        const aD = kD(ED);
        return !(this.inFlightBytes + aD > 57344) && this.beaconSent(navigator.sendBeacon(DD, new Blob([ED], {
          type: "text/plain"
        })), aD)
      }
      sendUploadBeacon(DD, ED, aD) {
        return !(this.inFlightBytes + aD > 40960) && this.beaconSent(navigator.sendBeacon(DD, ED), aD)
      }
      countLabel(DD, ED) {
        var aD;
        void 0 !== DD && this.inFlightLabels.set(DD, (null !== (aD = this.inFlightLabels.get(DD)) && void 0 !== aD ? aD : 0) + ED)
      }
      beaconSent(DD, ED) {
        return DD && (this.inFlightBytes += ED, setTimeout((() => {
          this.inFlightBytes -= ED
        }), 1e4)), DD
      }
    }
  },
  43562: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD
    });
    var cD = aD(43553),
      mD = aD(1546);
    const kD = 6e4;
    async function TD(DD, ED) {
      const aD = JSON.stringify(ED);
      try {
        const ED = await cD.f.fetch(DD, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: aD,
          signal: (0, mD.F)(kD)
        }, (0, cD.g)(aD));
        return await async function(DD) {
          if (!DD.ok) return 413 === DD.status ? "refused" : "retryLater";
          const ED = await DD.json();
          return "rejected" in ED ? (console.warn(`Session replay manifest refused: ${ED.reason}`), ED.retryable ? "retryLater" : "refused") : "uploaded"
        }(ED)
      } catch (TD) {
        return console.warn("Session replay manifest upload failed.", TD), "retryLater"
      }
    }
  },
  43570: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      f: () => nD
    });
    var cD = aD(43553);
    const mD = 16384,
      kD = 100,
      TD = (0, cD.g)(',"domSegments":[]');

    function vD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mD;
      const {
        domSegments: vD,
        ...nD
      } = DD.manifest, sD = () => ({
        ...DD,
        manifest: {
          ...nD,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), ID = (0, cD.g)(JSON.stringify(sD())), uD = [];
      let yD = {
          request: sD(),
          items: []
        },
        SD = ID;
      const CD = (DD, ED) => {
          var aD;
          return "domSegments" === ED ? null !== (aD = DD.manifest.domSegments) && void 0 !== aD ? aD : [] : "creatorGrants" === ED ? DD.creatorGrants : DD.manifest[ED]
        },
        FD = (DD, ED, aD) => aD + (DD.length > 0 ? 1 : "domSegments" === ED.list ? TD : 0);
      for (const mD of ED) {
        const DD = (0, cD.g)(JSON.stringify(mD.value));
        let ED = CD(yD.request, mD.list);
        yD.items.length > 0 && (SD + FD(ED, mD, DD) > aD || ED.length >= kD) && (uD.push(yD), yD = {
          request: sD(),
          items: []
        }, SD = ID, ED = CD(yD.request, mD.list)), SD += FD(ED, mD, DD), "domSegments" === mD.list && (yD.request.manifest.domSegments = ED), ED.push(mD.value), yD.items.push(mD)
      }
      return uD.push(yD), uD
    }

    function nD(DD) {
      let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mD;
      return vD(DD, function(DD) {
        var ED;
        return [...DD.creatorGrants.map((DD => ({
          list: "creatorGrants",
          value: DD
        }))), ...DD.manifest.games.map((DD => ({
          list: "games",
          value: DD
        }))), ...DD.manifest.videoSegments.map((DD => ({
          list: "videoSegments",
          value: DD
        }))), ...DD.manifest.telemetrySegments.map((DD => ({
          list: "telemetrySegments",
          value: DD
        }))), ...(null !== (ED = DD.manifest.domSegments) && void 0 !== ED ? ED : []).map((DD => ({
          list: "domSegments",
          value: DD
        })))]
      }(DD), ED).map((DD => {
        let {
          request: ED
        } = DD;
        return ED
      }))
    }
  },
  43580: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => cD
    });
    class cD extends Error {
      constructor(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(DD), this.status = ED, this.storageCode = aD
      }
    }
  },
  43551: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD,
      i: () => kD,
      l: () => TD,
      n: () => vD,
      r: () => cD
    });
    const cD = "/index/replay/timeline",
      mD = 102400,
      kD = 100,
      TD = 64,
      vD = 32768
  },
  43543: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      e: () => nD,
      i: () => mD,
      k: () => kD,
      m: () => cD,
      q: () => TD
    });
    const cD = "/index/replay/segment-upload-url",
      mD = "/index/replay/manifest";
    const kD = 65536;

    function TD(DD) {
      return {
        count: Math.ceil(DD.segmentDurationMs / DD.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * DD.bitrate / 8 * (DD.partDurationMs / 1e3)) + 32768
      }
    }
    const vD = 24576,
      nD = (Math.ceil(vD / 3), 432e5)
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);