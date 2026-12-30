export const id = 334;
export const ids = [334];
export const modules = {
  43287: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK
    });
    var pK = iK(7981);
    const aK = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function AK(KK) {
      return new Promise(((wK, iK) => {
        KK.onsuccess = () => {
          wK(KK.result)
        }, KK.onerror = () => {
          iK(KK.error)
        }
      }))
    }

    function XK(KK) {
      return new Promise(((wK, iK) => {
        KK.oncomplete = () => {
          wK()
        }, KK.onerror = () => {
          iK(KK.error)
        }, KK.onabort = () => {
          var wK;
          iK(null !== (wK = KK.error) && void 0 !== wK ? wK : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function VK(KK) {
      return IDBKeyRange.bound([KK], [KK, []])
    }

    function rK(KK, wK) {
      return IDBKeyRange.bound([KK, wK], [KK, wK, []])
    }
    class QK {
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
      putRecording(KK) {
        this.write(["recordings"], (wK => {
          wK.objectStore("recordings").put(KK)
        }))
      }
      putVideoSequence(KK, wK, iK) {
        this.write(["recordings", "videoSequences"], (pK => {
          pK.objectStore("recordings").put(KK), pK.objectStore("videoSequences").put({
            recordingId: KK.recordingId,
            segmentId: wK,
            sequence: iK
          })
        }))
      }
      appendVideo(KK, wK) {
        this.write(["videoHeaders", "videoChunks"], (iK => {
          iK.objectStore("videoHeaders").put(KK);
          const pK = iK.objectStore("videoChunks");
          for (const KK of wK) pK.put(KK)
        }))
      }
      putVideoProgress(KK, wK) {
        this.write(["videoProgress", "videoChunks"], (iK => {
          if (iK.objectStore("videoProgress").put(KK), wK > 0) {
            const {
              recordingId: pK,
              segmentId: aK
            } = KK;
            iK.objectStore("videoChunks").delete(IDBKeyRange.bound([pK, aK, 0], [pK, aK, wK], !1, !0))
          }
        }))
      }
      removeVideoChunks(KK, wK) {
        this.write(["videoChunks"], (iK => {
          iK.objectStore("videoChunks").delete(rK(KK, wK))
        }))
      }
      removeVideo(KK, wK) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (iK => {
          iK.objectStore("videoHeaders").delete([KK, wK]), iK.objectStore("videoChunks").delete(rK(KK, wK)), iK.objectStore("videoSequences").delete([KK, wK]), iK.objectStore("videoProgress").delete([KK, wK])
        }))
      }
      putTelemetry(KK) {
        this.write(["telemetry"], (wK => {
          wK.objectStore("telemetry").put(KK)
        }))
      }
      removeTelemetry(KK, wK) {
        this.write(["telemetry"], (iK => {
          iK.objectStore("telemetry").delete([KK, wK])
        }))
      }
      putDom(KK) {
        this.write(["dom"], (wK => {
          wK.objectStore("dom").put(KK)
        }))
      }
      queueDom(KK, wK, iK) {
        this.write(["recordings", "dom", "domTail"], (pK => {
          pK.objectStore("recordings").put(KK), pK.objectStore("dom").put(wK), pK.objectStore("domTail").delete(rK(wK.recordingId, iK))
        }), (pK => {
          console.warn(`Session replay couldn't journal page recording chunk ${wK.sequence}; a closing tab may lose it.`, pK), this.write(["recordings", "domTail"], (pK => {
            pK.objectStore("recordings").put(KK), pK.objectStore("domTail").delete(rK(wK.recordingId, iK))
          }))
        }))
      }
      putDomTail(KK) {
        this.tailRecordings.add(KK.recordingId), this.write(["domTail"], (wK => {
          wK.objectStore("domTail").put(KK)
        }))
      }
      removeDomTail(KK, wK) {
        this.write(["domTail"], (iK => {
          iK.objectStore("domTail").delete(rK(KK, wK))
        }))
      }
      removeDom(KK, wK) {
        this.write(["dom"], (iK => {
          iK.objectStore("dom").delete([KK, wK])
        }))
      }
      putTimeline(KK) {
        this.write(["timeline"], (wK => {
          wK.objectStore("timeline").put(KK)
        }))
      }
      removeTimeline(KK, wK) {
        0 !== wK.length && this.write(["timeline"], (iK => {
          const pK = iK.objectStore("timeline");
          for (const aK of wK) pK.delete([KK, aK])
        }))
      }
      async listRecordings() {
        const KK = await this.open();
        return await AK(KK.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(KK) {
        const wK = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          iK = VK(KK.recordingId),
          pK = KK => AK(wK.objectStore(KK).getAll(iK)),
          [aK, XK, rK, QK, WK, UK, vK, sK] = await Promise.all([pK("videoHeaders"), pK("videoChunks"), pK("videoSequences"), pK("videoProgress"), pK("telemetry"), pK("dom"), pK("domTail"), pK("timeline")]);
        return {
          recording: KK,
          telemetry: WK,
          dom: UK,
          domTails: vK,
          timeline: sK,
          video: aK.map((KK => {
            var wK, iK, pK;
            return {
              header: KK,
              sequence: null !== (wK = null === (iK = rK.find((wK => wK.segmentId === KK.segmentId))) || void 0 === iK ? void 0 : iK.sequence) && void 0 !== wK ? wK : null,
              progress: null !== (pK = QK.find((wK => wK.segmentId === KK.segmentId))) && void 0 !== pK ? pK : null,
              chunks: XK.filter((wK => wK.segmentId === KK.segmentId))
            }
          }))
        }
      }
      async deleteRecording(KK) {
        const wK = (await this.open()).transaction([...aK], "readwrite");
        wK.objectStore("recordings").delete(KK);
        for (const iK of aK.slice(1)) wK.objectStore(iK).delete(VK(KK));
        await XK(wK)
      }
      async forgetSent(KK, wK) {
        const iK = (await this.open()).transaction([...aK], "readwrite"),
          {
            recordingId: pK
          } = KK;
        iK.objectStore("recordings").put(KK);
        for (const aK of wK.videoSegmentIds) iK.objectStore("videoHeaders").delete([pK, aK]), iK.objectStore("videoChunks").delete(rK(pK, aK)), iK.objectStore("videoSequences").delete([pK, aK]), iK.objectStore("videoProgress").delete([pK, aK]);
        for (const aK of wK.telemetrySequences) iK.objectStore("telemetry").delete([pK, aK]);
        for (const aK of wK.domSequences) iK.objectStore("dom").delete([pK, aK]);
        for (const aK of wK.domTailChunks) iK.objectStore("domTail").delete(rK(pK, aK));
        for (const aK of wK.timelineUuids) iK.objectStore("timeline").delete([pK, aK]);
        await XK(iK)
      }
      write(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KK => {
          this.fail(KK)
        };
        if (this.failed) return;
        const pK = pK => {
          try {
            var aK;
            const AK = pK.transaction(KK, "readwrite");
            wK(AK), null === (aK = AK.commit) || void 0 === aK || aK.call(AK), XK(AK).catch(iK)
          } catch (AK) {
            iK(AK)
          }
        };
        null === this.db ? this.open().then(pK, (KK => {
          this.fail(KK)
        })) : pK(this.db)
      }
      fail(KK) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", KK), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const KK = KK => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", KK)
        };
        try {
          const wK = this.db.transaction(["domTail"], "readwrite");
          for (const KK of this.tailRecordings) wK.objectStore("domTail").delete(VK(KK));
          XK(wK).catch(KK)
        } catch (wK) {
          KK(wK)
        }
      }
      open() {
        return this.opening ??= new Promise(((KK, wK) => {
          const iK = indexedDB.open(pK.g, 5);
          iK.onupgradeneeded = KK => {
            const wK = iK.result;
            KK.oldVersion < 1 && (wK.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), wK.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), wK.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), wK.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), wK.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), KK.oldVersion < 2 && wK.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), KK.oldVersion < 3 && wK.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), KK.oldVersion < 4 && wK.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), wK.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let aK = !1;
          iK.onblocked = () => {
            aK = !0, wK(new Error("An older tab holds the upload journal at an earlier version"))
          }, iK.onsuccess = () => {
            aK ? iK.result.close() : (this.db = iK.result, this.db.onversionchange = () => {
              var KK;
              this.dropTails(), null === (KK = this.db) || void 0 === KK || KK.close(), this.db = null, this.opening = null
            }, KK(iK.result))
          }, iK.onerror = () => {
            wK(iK.error)
          }
        })), this.opening
      }
    }
  },
  43251: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK,
      e: () => AK,
      g: () => VK
    });
    var pK = iK(43229);
    const aK = new TextEncoder;

    function AK(KK, wK) {
      return new Blob([aK.encode(`${JSON.stringify(KK)}\n`), wK], {
        type: "text/plain"
      })
    }
    class XK {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = KK, this.relay = wK, this.nowMs = iK, this.refused = !1, this.skipUntilMs = 0
      }
      async send(KK, wK, iK, aK, XK) {
        if (this.goesDirect(wK, iK)) return null;
        const VK = AK({
            token: this.token,
            contentType: iK,
            target: KK
          }, wK),
          rK = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: VK,
            signal: aK
          };
        let QK;
        try {
          const KK = wK.byteLength <= pK.c ? await pK.e.fetch(this.relay.url, rK, VK.size, iK) : await fetch(this.relay.url, rK);
          if (!KK.ok) throw new Error(`HTTP ${KK.status}`);
          if (QK = await KK.json(), "refused" !== QK.outcome && ("forwarded" !== QK.outcome || !Number.isInteger(QK.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(QK)}`)
        } catch (WK) {
          if (!0 === (null === XK || void 0 === XK ? void 0 : XK.aborted)) throw WK;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", WK), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === QK.outcome ? (console.info(`Session replay's part joiner refused to relay (${QK.reason}); uploading straight to storage.`), this.refused = !0, null) : QK.status
      }
      beacon(KK, wK, iK, pK) {
        if (this.goesDirect(wK, iK)) return null;
        const aK = AK({
          token: this.token,
          contentType: iK,
          target: KK
        }, wK);
        return pK.sendUploadBeacon(this.relay.url, aK, aK.size)
      }
      goesDirect(KK, wK) {
        return this.refused || this.nowMs() < this.skipUntilMs || KK.byteLength > this.relay.maxBytes || "video/mp4" === wK
      }
    }

    function VK(KK) {
      return void 0 === (null === KK || void 0 === KK ? void 0 : KK.relay) ? null : new XK(KK.token, KK.relay)
    }
    class rK {
      constructor() {
        this.relays = new Map
      }
      for (KK) {
        let wK = this.relays.get(KK.recordingId);
        return void 0 === wK && (wK = VK(KK.partJoiner), this.relays.set(KK.recordingId, wK)), wK
      }
    }
  },
  43259: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => jK,
      e: () => sK,
      g: () => rK
    });
    var pK = iK(43229),
      aK = iK(1517),
      AK = iK(43253);
    const XK = 1024;

    function VK(KK) {
      return 6e4 + Math.ceil(KK / 16384 * 1e3)
    }

    function rK(KK, wK, iK) {
      const aK = new FormData;
      let AK = wK.byteLength + XK;
      for (const [XK, VK] of Object.entries(KK.fields)) aK.append(XK, VK), AK += (0, pK.h)(XK) + (0, pK.h)(VK);
      return aK.append("file", new Blob([wK], {
        type: iK
      })), {
        form: aK,
        byteLength: AK
      }
    }

    function QK(KK, wK, iK) {
      return new AK.c(`Segment ${KK} failed with ${wK}${null===iK?"":` (${iK})`}`, wK, iK)
    }

    function WK(KK) {
      if (KK < 200 || KK > 299) throw QK("POST", KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function UK(KK, wK) {
      if ((KK < 200 || KK > 299) && (!wK || 412 !== KK)) throw QK("PUT", KK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function vK(KK) {
      var wK, iK;
      if (KK.ok) return null;
      let pK;
      try {
        pK = await KK.text()
      } catch (aK) {
        return console.warn("Session replay couldn't read storage's error answer", aK), null
      }
      return null !== (wK = null === (iK = /<Code>([^<]+)<\/Code>/.exec(pK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : null
    }
    class sK {
      constructor(KK) {
        var wK;
        let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = KK, this.deadline = void 0, this.relay = void 0, this.deadline = iK.deadline, this.relay = null !== (wK = iK.relay) && void 0 !== wK ? wK : null
      }
      requestPutUrl(KK) {
        return this.presign(KK)
      }
      requestPostTargets(KK) {
        return this.presign(KK)
      }
      async presign(KK) {
        const wK = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(KK),
          signal: this.signal(6e4)
        });
        if (!wK.ok) throw new AK.c(`Segment presign failed with ${wK.status}`, wK.status);
        return await wK.json()
      }
      async put(KK, wK, iK, aK) {
        const AK = await this.sendThroughRelay({
          method: "PUT",
          url: KK,
          ifNoneMatch: aK
        }, wK, iK);
        if (null !== AK) return void UK(AK, aK);
        const XK = {
            method: "PUT",
            headers: {
              "Content-Type": iK,
              ...aK ? {
                "If-None-Match": "*"
              } : {}
            },
            body: wK,
            signal: this.signal(VK(wK.byteLength))
          },
          rK = wK.byteLength <= pK.c ? await pK.e.fetch(KK, XK, wK.byteLength, iK) : await fetch(KK, XK);
        UK(rK.status, aK, await vK(rK))
      }
      async post(KK, wK, iK) {
        const aK = await this.sendThroughRelay({
          method: "POST",
          url: KK.url,
          fields: KK.fields
        }, wK, iK);
        if (null !== aK) return void WK(aK);
        const {
          form: AK,
          byteLength: XK
        } = rK(KK, wK, iK), QK = {
          method: "POST",
          body: AK,
          signal: this.signal(VK(XK))
        }, UK = XK <= pK.c ? await pK.e.fetch(KK.url, QK, XK, iK) : await fetch(KK.url, QK);
        WK(UK.status, await vK(UK))
      }
      async sendThroughRelay(KK, wK, iK) {
        return null === this.relay ? null : await this.relay.send(KK, wK, iK, this.signal(VK(wK.byteLength)), this.deadline)
      }
      signal(KK) {
        const wK = (0, aK.v)(KK);
        return void 0 === this.deadline ? wK : (0, aK.n)([this.deadline, wK])
      }
    }
    class jK {
      async requestPutUrl(KK) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(KK) {
        return {
          targets: Array.from({
            length: KK.parts.count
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
  43201: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(42011),
      aK = iK.n(pK);

    function AK() {
      return aK()('(()=>{var KK={12:(KK,wK,iK)=>{function pK(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aK(KK){return KK instanceof Uint8Array&&(!pK()||!Buffer.isBuffer(KK))}function AK(KK){return KK instanceof ArrayBuffer}function XK(KK){return!!pK()&&Buffer.isBuffer(KK)}var VK=iK(17).e,rK=iK(19).d,QK="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";wK.c=function(KK){if(!aK(KK)&&!AK(KK)&&!XK(KK))throw new TypeError(QK);var wK=!1,iK=!1;aK(KK)?wK=!0:AK(KK)&&(iK=!0,KK=new Uint8Array(KK));var pK,VK,WK,UK=new rK(KK),vK=UK.maxCompressedLength();if(wK?(pK=new Uint8Array(vK),WK=UK.compressToBuffer(pK)):iK?(pK=new ArrayBuffer(vK),VK=new Uint8Array(pK),WK=UK.compressToBuffer(VK)):(pK=Buffer.alloc(vK),WK=UK.compressToBuffer(pK)),!pK.slice){var sK=new Uint8Array(Array.prototype.slice.call(pK,0,WK));if(wK)return sK;if(iK)return sK.buffer;throw new Error("Not implemented")}return pK.slice(0,WK)}},19:(KK,wK)=>{var iK=new Array(15);function pK(KK,wK){return 506832829*KK>>>wK}function aK(KK,wK){return KK[wK]+(KK[wK+1]<<8)+(KK[wK+2]<<16)+(KK[wK+3]<<24)}function AK(KK,wK,iK){return KK[wK]===KK[iK]&&KK[wK+1]===KK[iK+1]&&KK[wK+2]===KK[iK+2]&&KK[wK+3]===KK[iK+3]}function XK(KK,wK,iK,pK,aK){return iK<=60?(pK[aK]=iK-1<<2,aK+=1):iK<256?(pK[aK]=240,pK[aK+1]=iK-1,aK+=2):(pK[aK]=244,pK[aK+1]=iK-1&255,pK[aK+2]=iK-1>>>8,aK+=3),function(KK,wK,iK,pK,aK){var AK;for(AK=0;AK<aK;AK++)iK[pK+AK]=KK[wK+AK]}(KK,wK,pK,aK,iK),aK+iK}function VK(KK,wK,iK,pK){return pK<12&&iK<2048?(KK[wK]=1+(pK-4<<2)+(iK>>>8<<5),KK[wK+1]=255&iK,wK+2):(KK[wK]=2+(pK-1<<2),KK[wK+1]=255&iK,KK[wK+2]=iK>>>8,wK+3)}function rK(KK,wK,iK,pK){for(;pK>=68;)wK=VK(KK,wK,iK,64),pK-=64;return pK>64&&(wK=VK(KK,wK,iK,60),pK-=60),VK(KK,wK,iK,pK)}function QK(KK,wK,VK,QK,WK){for(var UK=1;1<<UK<=VK&&UK<=14;)UK+=1;var vK=32-(UK-=1);"undefined"===typeof iK[UK]&&(iK[UK]=new Uint16Array(1<<UK));var sK,jK=iK[UK];for(sK=0;sK<jK.length;sK++)jK[sK]=0;var tK,RK,cK,PK,uK,YK,qK,gK,IK,LK,HK=wK+VK,hK=wK,NK=wK,bK=!0;if(VK>=15)for(tK=HK-15,cK=pK(aK(KK,wK+=1),vK);bK;){YK=32,PK=wK;do{if(RK=cK,qK=YK>>>5,YK+=1,PK=(wK=PK)+qK,wK>tK){bK=!1;break}cK=pK(aK(KK,PK),vK),uK=hK+jK[RK],jK[RK]=wK-hK}while(!AK(KK,wK,uK));if(!bK)break;WK=XK(KK,NK,wK-NK,QK,WK);do{for(gK=wK,IK=4;wK+IK<HK&&KK[wK+IK]===KK[uK+IK];)IK+=1;if(wK+=IK,WK=rK(QK,WK,gK-uK,IK),NK=wK,wK>=tK){bK=!1;break}jK[pK(aK(KK,wK-1),vK)]=wK-1-hK,uK=hK+jK[LK=pK(aK(KK,wK),vK)],jK[LK]=wK-hK}while(AK(KK,wK,uK));if(!bK)break;cK=pK(aK(KK,wK+=1),vK)}return NK<HK&&(WK=XK(KK,NK,HK-NK,QK,WK)),WK}function WK(KK){this.array=KK}WK.prototype.maxCompressedLength=function(){var KK=this.array.length;return 32+KK+Math.floor(KK/6)},WK.prototype.compressToBuffer=function(KK){var wK,iK=this.array,pK=iK.length,aK=0,AK=0;for(AK=function(KK,wK,iK){do{wK[iK]=127&KK,(KK>>>=7)>0&&(wK[iK]+=128),iK+=1}while(KK>0);return iK}(pK,KK,AK);aK<pK;)AK=QK(iK,aK,wK=Math.min(pK-aK,65536),KK,AK),aK+=wK;return AK},wK.d=WK},17:(KK,wK)=>{var iK=[0,255,65535,16777215,4294967295];function pK(KK,wK,iK,pK,aK){var AK;for(AK=0;AK<aK;AK++)iK[pK+AK]=KK[wK+AK]}function aK(KK,wK,iK,pK){var aK;for(aK=0;aK<pK;aK++)KK[wK+aK]=KK[wK-iK+aK]}function AK(KK){this.array=KK,this.pos=0}AK.prototype.readUncompressedLength=function(){for(var KK,wK,iK=0,pK=0;pK<32&&this.pos<this.array.length;){if(KK=this.array[this.pos],this.pos+=1,(wK=127&KK)<<pK>>>pK!==wK)return-1;if(iK|=wK<<pK,KK<128)return iK;pK+=7}return-1},AK.prototype.uncompressToBuffer=function(KK){for(var wK,AK,XK,VK,rK=this.array,QK=rK.length,WK=this.pos,UK=0;WK<rK.length;)if(wK=rK[WK],WK+=1,0===(3&wK)){if((AK=1+(wK>>>2))>60){if(WK+3>=QK)return!1;XK=AK-60,AK=1+((AK=rK[WK]+(rK[WK+1]<<8)+(rK[WK+2]<<16)+(rK[WK+3]<<24))&iK[XK]),WK+=XK}if(WK+AK>QK)return!1;pK(rK,WK,KK,UK,AK),WK+=AK,UK+=AK}else{switch(3&wK){case 1:AK=4+(wK>>>2&7),VK=rK[WK]+(wK>>>5<<8),WK+=1;break;case 2:if(WK+1>=QK)return!1;AK=1+(wK>>>2),VK=rK[WK]+(rK[WK+1]<<8),WK+=2;break;case 3:if(WK+3>=QK)return!1;AK=1+(wK>>>2),VK=rK[WK]+(rK[WK+1]<<8)+(rK[WK+2]<<16)+(rK[WK+3]<<24),WK+=4}if(0===VK||VK>UK)return!1;aK(KK,UK,VK,AK),UK+=AK}return!0},wK.e=AK}},wK={};var iK=function iK(pK){var aK=wK[pK];if(void 0!==aK)return aK.exports;var AK=wK[pK]={exports:{}};return KK[pK](AK,AK.exports,iK),AK.exports}(12);function pK(KK){const wK=(new TextEncoder).encode(KK);return{bytes:(0,iK.c)(wK),inflatedBytes:wK.byteLength}}const aK=self;self.onmessage=KK=>{const{id:wK,text:iK}=KK.data,AK={id:wK,...pK(iK)};aK.postMessage(AK,[AK.bytes.buffer])}})();', "Worker", void 0, iK.p + "replayDomChunk.worker.c18ea3ad.worker.js")
    }
    class XK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = KK, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(KK) {
        return new Promise(((wK, iK) => {
          var pK;
          const aK = null !== (pK = this.worker) && void 0 !== pK ? pK : this.start();
          if (null === aK) return void iK(this.failure);
          const AK = this.nextId++;
          this.waiting.set(AK, {
            resolve: wK,
            reject: iK
          });
          const XK = {
            id: AK,
            text: KK
          };
          aK.postMessage(XK), this.watchdog ??= this.startWatchdog()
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
          this.worker = new AK
        } catch (KK) {
          return this.broke(`didn't start: ${String(KK)}`), null
        }
        return this.worker.onmessage = KK => {
          const {
            id: wK,
            bytes: iK,
            inflatedBytes: pK
          } = KK.data, aK = this.waiting.get(wK);
          this.waiting.delete(wK), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === aK || void 0 === aK || aK.resolve({
            bytes: iK,
            inflatedBytes: pK
          })
        }, this.worker.onerror = KK => {
          this.broke(KK.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const KK = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - KK > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(KK) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${KK}`), this.fail(new Error(`page recording worker failed: ${KK}`))
      }
      fail(KK) {
        var wK;
        this.failure ??= KK, this.stopWatchdog(), null === (wK = this.worker) || void 0 === wK || wK.terminate(), this.worker = null;
        for (const {
            reject: iK
          }
          of this.waiting.values()) iK(KK);
        this.waiting.clear()
      }
    }
  },
  43183: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(43191);

    function aK(KK) {
      const wK = (new TextEncoder).encode(KK);
      return {
        bytes: (0, pK.e)(wK),
        inflatedBytes: wK.byteLength
      }
    }
  },
  43205: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK
    });
    const pK = 20;
    let aK = Date.now() - performance.now();

    function AK() {
      const KK = performance.now(),
        wK = Date.now();
      return Math.abs(wK - (KK + aK)) > pK && (aK = wK - KK), KK + aK
    }
  },
  43212: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(43219),
      aK = iK(43224),
      AK = iK(1505);

    function XK() {
      return {
        segmentUploadUrl: `${AK.clientSideServerUrls.indexUrl}${pK.p}`,
        manifestUrl: `${AK.clientSideServerUrls.indexUrl}${pK.j}`,
        timeline: {
          url: `${AK.clientSideServerUrls.indexUrl}${aK.k}`,
          maxEvents: aK.c,
          maxBodyBytes: aK.b
        }
      }
    }
  },
  43229: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => aK,
      e: () => XK,
      h: () => AK
    });
    var pK = iK(2279);
    const aK = 32768;

    function AK(KK) {
      return (new TextEncoder).encode(KK).byteLength
    }
    const XK = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(KK, wK, iK, aK, AK) {
        if (this.inFlightBytes + iK > 49152) return await fetch(KK, wK);
        this.inFlightBytes += iK, this.countLabel(aK, 1), null === AK || void 0 === AK || AK(!0);
        const XK = () => {
          this.inFlightBytes -= iK, this.countLabel(aK, -1)
        };
        let VK;
        try {
          VK = await fetch(KK, {
            ...wK,
            keepalive: !0
          })
        } catch (QK) {
          var rK;
          if (XK(), null !== (rK = wK.signal) && void 0 !== rK && rK.aborted || (0, pK.e)()) throw QK;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", QK), null === AK || void 0 === AK || AK(!1), await fetch(KK, wK)
        }
        return XK(), VK
      }
      isInFlight(KK) {
        var wK;
        return (null !== (wK = this.inFlightLabels.get(KK)) && void 0 !== wK ? wK : 0) > 0
      }
      sendBeacon(KK, wK) {
        const iK = AK(wK);
        return !(this.inFlightBytes + iK > 57344) && this.beaconSent(navigator.sendBeacon(KK, new Blob([wK], {
          type: "text/plain"
        })), iK)
      }
      sendUploadBeacon(KK, wK, iK) {
        return !(this.inFlightBytes + iK > 40960) && this.beaconSent(navigator.sendBeacon(KK, wK), iK)
      }
      countLabel(KK, wK) {
        var iK;
        void 0 !== KK && this.inFlightLabels.set(KK, (null !== (iK = this.inFlightLabels.get(KK)) && void 0 !== iK ? iK : 0) + wK)
      }
      beaconSent(KK, wK) {
        return KK && (this.inFlightBytes += wK, setTimeout((() => {
          this.inFlightBytes -= wK
        }), 1e4)), KK
      }
    }
  },
  43234: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(43229),
      aK = iK(1517);
    const AK = 6e4;
    async function XK(KK, wK) {
      const iK = JSON.stringify(wK);
      try {
        const wK = await pK.e.fetch(KK, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: iK,
          signal: (0, aK.v)(AK)
        }, (0, pK.h)(iK));
        return await async function(KK) {
          if (!KK.ok) return 413 === KK.status ? "refused" : "retryLater";
          const wK = await KK.json();
          return "rejected" in wK ? (console.warn(`Session replay manifest refused: ${wK.reason}`), wK.retryable ? "retryLater" : "refused") : "uploaded"
        }(wK)
      } catch (XK) {
        return console.warn("Session replay manifest upload failed.", XK), "retryLater"
      }
    }
  },
  43242: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      e: () => rK
    });
    var pK = iK(43229);
    const aK = 16384,
      AK = 100,
      XK = (0, pK.h)(',"domSegments":[]');

    function VK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aK;
      const {
        domSegments: VK,
        ...rK
      } = KK.manifest, QK = () => ({
        ...KK,
        manifest: {
          ...rK,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), WK = (0, pK.h)(JSON.stringify(QK())), UK = [];
      let vK = {
          request: QK(),
          items: []
        },
        sK = WK;
      const jK = (KK, wK) => {
          var iK;
          return "domSegments" === wK ? null !== (iK = KK.manifest.domSegments) && void 0 !== iK ? iK : [] : "creatorGrants" === wK ? KK.creatorGrants : KK.manifest[wK]
        },
        tK = (KK, wK, iK) => iK + (KK.length > 0 ? 1 : "domSegments" === wK.list ? XK : 0);
      for (const aK of wK) {
        const KK = (0, pK.h)(JSON.stringify(aK.value));
        let wK = jK(vK.request, aK.list);
        vK.items.length > 0 && (sK + tK(wK, aK, KK) > iK || wK.length >= AK) && (UK.push(vK), vK = {
          request: QK(),
          items: []
        }, sK = WK, wK = jK(vK.request, aK.list)), sK += tK(wK, aK, KK), "domSegments" === aK.list && (vK.request.manifest.domSegments = wK), wK.push(aK.value), vK.items.push(aK)
      }
      return UK.push(vK), UK
    }

    function rK(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK;
      return VK(KK, function(KK) {
        var wK;
        return [...KK.creatorGrants.map((KK => ({
          list: "creatorGrants",
          value: KK
        }))), ...KK.manifest.games.map((KK => ({
          list: "games",
          value: KK
        }))), ...KK.manifest.videoSegments.map((KK => ({
          list: "videoSegments",
          value: KK
        }))), ...KK.manifest.telemetrySegments.map((KK => ({
          list: "telemetrySegments",
          value: KK
        }))), ...(null !== (wK = KK.manifest.domSegments) && void 0 !== wK ? wK : []).map((KK => ({
          list: "domSegments",
          value: KK
        })))]
      }(KK), wK).map((KK => {
        let {
          request: wK
        } = KK;
        return wK
      }))
    }
  },
  43253: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => pK
    });
    class pK extends Error {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(KK), this.status = wK, this.storageCode = iK
      }
    }
  },
  43224: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      c: () => AK,
      f: () => XK,
      j: () => VK,
      k: () => pK
    });
    const pK = "/index/replay/timeline",
      aK = 102400,
      AK = 100,
      XK = 64,
      VK = 32768
  },
  43219: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => rK,
      j: () => aK,
      m: () => AK,
      p: () => pK,
      r: () => XK
    });
    const pK = "/index/replay/segment-upload-url",
      aK = "/index/replay/manifest";
    const AK = 65536;

    function XK(KK) {
      return {
        count: Math.ceil(KK.segmentDurationMs / KK.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * KK.bitrate / 8 * (KK.partDurationMs / 1e3)) + 32768
      }
    }
    const VK = 24576,
      rK = (Math.ceil(VK / 3), 432e5)
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);