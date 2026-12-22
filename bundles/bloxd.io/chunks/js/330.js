export const id = 330;
export const ids = [330];
export const modules = {
  42848: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI
    });
    var AI = eI(7120);
    const XI = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function aI(II) {
      return new Promise(((LI, eI) => {
        II.onsuccess = () => {
          LI(II.result)
        }, II.onerror = () => {
          eI(II.error)
        }
      }))
    }

    function KI(II) {
      return new Promise(((LI, eI) => {
        II.oncomplete = () => {
          LI()
        }, II.onerror = () => {
          eI(II.error)
        }, II.onabort = () => {
          var LI;
          eI(null !== (LI = II.error) && void 0 !== LI ? LI : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function SI(II) {
      return IDBKeyRange.bound([II], [II, []])
    }

    function fI(II, LI) {
      return IDBKeyRange.bound([II, LI], [II, LI, []])
    }
    class GI {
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
      putRecording(II) {
        this.write(["recordings"], (LI => {
          LI.objectStore("recordings").put(II)
        }))
      }
      putVideoSequence(II, LI, eI) {
        this.write(["recordings", "videoSequences"], (AI => {
          AI.objectStore("recordings").put(II), AI.objectStore("videoSequences").put({
            recordingId: II.recordingId,
            segmentId: LI,
            sequence: eI
          })
        }))
      }
      appendVideo(II, LI) {
        this.write(["videoHeaders", "videoChunks"], (eI => {
          eI.objectStore("videoHeaders").put(II);
          const AI = eI.objectStore("videoChunks");
          for (const II of LI) AI.put(II)
        }))
      }
      putVideoProgress(II, LI) {
        this.write(["videoProgress", "videoChunks"], (eI => {
          if (eI.objectStore("videoProgress").put(II), LI > 0) {
            const {
              recordingId: AI,
              segmentId: XI
            } = II;
            eI.objectStore("videoChunks").delete(IDBKeyRange.bound([AI, XI, 0], [AI, XI, LI], !1, !0))
          }
        }))
      }
      removeVideoChunks(II, LI) {
        this.write(["videoChunks"], (eI => {
          eI.objectStore("videoChunks").delete(fI(II, LI))
        }))
      }
      removeVideo(II, LI) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (eI => {
          eI.objectStore("videoHeaders").delete([II, LI]), eI.objectStore("videoChunks").delete(fI(II, LI)), eI.objectStore("videoSequences").delete([II, LI]), eI.objectStore("videoProgress").delete([II, LI])
        }))
      }
      putTelemetry(II) {
        this.write(["telemetry"], (LI => {
          LI.objectStore("telemetry").put(II)
        }))
      }
      removeTelemetry(II, LI) {
        this.write(["telemetry"], (eI => {
          eI.objectStore("telemetry").delete([II, LI])
        }))
      }
      putDom(II) {
        this.write(["dom"], (LI => {
          LI.objectStore("dom").put(II)
        }))
      }
      queueDom(II, LI, eI) {
        this.write(["recordings", "dom", "domTail"], (AI => {
          AI.objectStore("recordings").put(II), AI.objectStore("dom").put(LI), AI.objectStore("domTail").delete(fI(LI.recordingId, eI))
        }), (AI => {
          console.warn(`Session replay couldn't journal page recording chunk ${LI.sequence}; a closing tab may lose it.`, AI), this.write(["recordings", "domTail"], (AI => {
            AI.objectStore("recordings").put(II), AI.objectStore("domTail").delete(fI(LI.recordingId, eI))
          }))
        }))
      }
      putDomTail(II) {
        this.tailRecordings.add(II.recordingId), this.write(["domTail"], (LI => {
          LI.objectStore("domTail").put(II)
        }))
      }
      removeDomTail(II, LI) {
        this.write(["domTail"], (eI => {
          eI.objectStore("domTail").delete(fI(II, LI))
        }))
      }
      removeDom(II, LI) {
        this.write(["dom"], (eI => {
          eI.objectStore("dom").delete([II, LI])
        }))
      }
      putTimeline(II) {
        this.write(["timeline"], (LI => {
          LI.objectStore("timeline").put(II)
        }))
      }
      removeTimeline(II, LI) {
        0 !== LI.length && this.write(["timeline"], (eI => {
          const AI = eI.objectStore("timeline");
          for (const XI of LI) AI.delete([II, XI])
        }))
      }
      async listRecordings() {
        const II = await this.open();
        return await aI(II.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(II) {
        const LI = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          eI = SI(II.recordingId),
          AI = II => aI(LI.objectStore(II).getAll(eI)),
          [XI, KI, fI, GI, uI, yI, TI, HI] = await Promise.all([AI("videoHeaders"), AI("videoChunks"), AI("videoSequences"), AI("videoProgress"), AI("telemetry"), AI("dom"), AI("domTail"), AI("timeline")]);
        return {
          recording: II,
          telemetry: uI,
          dom: yI,
          domTails: TI,
          timeline: HI,
          video: XI.map((II => {
            var LI, eI, AI;
            return {
              header: II,
              sequence: null !== (LI = null === (eI = fI.find((LI => LI.segmentId === II.segmentId))) || void 0 === eI ? void 0 : eI.sequence) && void 0 !== LI ? LI : null,
              progress: null !== (AI = GI.find((LI => LI.segmentId === II.segmentId))) && void 0 !== AI ? AI : null,
              chunks: KI.filter((LI => LI.segmentId === II.segmentId))
            }
          }))
        }
      }
      async deleteRecording(II) {
        const LI = (await this.open()).transaction([...XI], "readwrite");
        LI.objectStore("recordings").delete(II);
        for (const eI of XI.slice(1)) LI.objectStore(eI).delete(SI(II));
        await KI(LI)
      }
      async forgetSent(II, LI) {
        const eI = (await this.open()).transaction([...XI], "readwrite"),
          {
            recordingId: AI
          } = II;
        eI.objectStore("recordings").put(II);
        for (const XI of LI.videoSegmentIds) eI.objectStore("videoHeaders").delete([AI, XI]), eI.objectStore("videoChunks").delete(fI(AI, XI)), eI.objectStore("videoSequences").delete([AI, XI]), eI.objectStore("videoProgress").delete([AI, XI]);
        for (const XI of LI.telemetrySequences) eI.objectStore("telemetry").delete([AI, XI]);
        for (const XI of LI.domSequences) eI.objectStore("dom").delete([AI, XI]);
        for (const XI of LI.domTailChunks) eI.objectStore("domTail").delete(fI(AI, XI));
        for (const XI of LI.timelineUuids) eI.objectStore("timeline").delete([AI, XI]);
        await KI(eI)
      }
      write(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II => {
          this.fail(II)
        };
        if (this.failed) return;
        const AI = AI => {
          try {
            var XI;
            const aI = AI.transaction(II, "readwrite");
            LI(aI), null === (XI = aI.commit) || void 0 === XI || XI.call(aI), KI(aI).catch(eI)
          } catch (aI) {
            eI(aI)
          }
        };
        null === this.db ? this.open().then(AI, (II => {
          this.fail(II)
        })) : AI(this.db)
      }
      fail(II) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", II), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const II = II => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", II)
        };
        try {
          const LI = this.db.transaction(["domTail"], "readwrite");
          for (const II of this.tailRecordings) LI.objectStore("domTail").delete(SI(II));
          KI(LI).catch(II)
        } catch (LI) {
          II(LI)
        }
      }
      open() {
        return this.opening ??= new Promise(((II, LI) => {
          const eI = indexedDB.open(AI.l, 5);
          eI.onupgradeneeded = II => {
            const LI = eI.result;
            II.oldVersion < 1 && (LI.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), LI.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), LI.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), LI.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), LI.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), II.oldVersion < 2 && LI.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), II.oldVersion < 3 && LI.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), II.oldVersion < 4 && LI.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), LI.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let XI = !1;
          eI.onblocked = () => {
            XI = !0, LI(new Error("An older tab holds the upload journal at an earlier version"))
          }, eI.onsuccess = () => {
            XI ? eI.result.close() : (this.db = eI.result, this.db.onversionchange = () => {
              var II;
              this.dropTails(), null === (II = this.db) || void 0 === II || II.close(), this.db = null, this.opening = null
            }, II(eI.result))
          }, eI.onerror = () => {
            LI(eI.error)
          }
        })), this.opening
      }
    }
  },
  42807: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      c: () => aI,
      f: () => SI
    });
    var AI = eI(42796);
    const XI = new TextEncoder;

    function aI(II, LI) {
      return new Blob([XI.encode(`${JSON.stringify(II)}\n`), LI], {
        type: "text/plain"
      })
    }
    class KI {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = II, this.relay = LI, this.nowMs = eI, this.refused = !1, this.skipUntilMs = 0
      }
      async send(II, LI, eI, XI, KI) {
        if (this.goesDirect(LI, eI)) return null;
        const SI = aI({
            token: this.token,
            contentType: eI,
            target: II
          }, LI),
          fI = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: SI,
            signal: XI
          };
        let GI;
        try {
          const II = LI.byteLength <= AI.c ? await AI.g.fetch(this.relay.url, fI, SI.size, eI) : await fetch(this.relay.url, fI);
          if (!II.ok) throw new Error(`HTTP ${II.status}`);
          if (GI = await II.json(), "refused" !== GI.outcome && ("forwarded" !== GI.outcome || !Number.isInteger(GI.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(GI)}`)
        } catch (uI) {
          if (!0 === (null === KI || void 0 === KI ? void 0 : KI.aborted)) throw uI;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", uI), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === GI.outcome ? (console.info(`Session replay's part joiner refused to relay (${GI.reason}); uploading straight to storage.`), this.refused = !0, null) : GI.status
      }
      beacon(II, LI, eI, AI) {
        if (this.goesDirect(LI, eI)) return null;
        const XI = aI({
          token: this.token,
          contentType: eI,
          target: II
        }, LI);
        return AI.sendUploadBeacon(this.relay.url, XI, XI.size)
      }
      goesDirect(II, LI) {
        return this.refused || this.nowMs() < this.skipUntilMs || II.byteLength > this.relay.maxBytes || "video/mp4" === LI
      }
    }

    function SI(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.relay) ? null : new KI(II.token, II.relay)
    }
    class fI {
      constructor() {
        this.relays = new Map
      }
      for (II) {
        let LI = this.relays.get(II.recordingId);
        return void 0 === LI && (LI = SI(II.partJoiner), this.relays.set(II.recordingId, LI)), LI
      }
    }
  },
  42819: (II, LI, eI) => {
    eI.d(LI, {
      b: () => vI,
      c: () => HI,
      d: () => fI
    });
    var AI = eI(42796),
      XI = eI(1464),
      aI = eI(42813);
    const KI = 1024;

    function SI(II) {
      return 6e4 + Math.ceil(II / 16384 * 1e3)
    }

    function fI(II, LI, eI) {
      const XI = new FormData;
      let aI = LI.byteLength + KI;
      for (const [KI, SI] of Object.entries(II.fields)) XI.append(KI, SI), aI += (0, AI.j)(KI) + (0, AI.j)(SI);
      return XI.append("file", new Blob([LI], {
        type: eI
      })), {
        form: XI,
        byteLength: aI
      }
    }

    function GI(II, LI, eI) {
      return new aI.b(`Segment ${II} failed with ${LI}${null===eI?"":` (${eI})`}`, LI, eI)
    }

    function uI(II) {
      if (II < 200 || II > 299) throw GI("POST", II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function yI(II, LI) {
      if ((II < 200 || II > 299) && (!LI || 412 !== II)) throw GI("PUT", II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function TI(II) {
      var LI, eI;
      if (II.ok) return null;
      let AI;
      try {
        AI = await II.text()
      } catch (XI) {
        return console.warn("Session replay couldn't read storage's error answer", XI), null
      }
      return null !== (LI = null === (eI = /<Code>([^<]+)<\/Code>/.exec(AI)) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : null
    }
    class HI {
      constructor(II) {
        var LI;
        let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = II, this.deadline = void 0, this.relay = void 0, this.deadline = eI.deadline, this.relay = null !== (LI = eI.relay) && void 0 !== LI ? LI : null
      }
      requestPutUrl(II) {
        return this.presign(II)
      }
      requestPostTargets(II) {
        return this.presign(II)
      }
      async presign(II) {
        const LI = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(II),
          signal: this.signal(6e4)
        });
        if (!LI.ok) throw new aI.b(`Segment presign failed with ${LI.status}`, LI.status);
        return await LI.json()
      }
      async put(II, LI, eI, XI) {
        const aI = await this.sendThroughRelay({
          method: "PUT",
          url: II,
          ifNoneMatch: XI
        }, LI, eI);
        if (null !== aI) return void yI(aI, XI);
        const KI = {
            method: "PUT",
            headers: {
              "Content-Type": eI,
              ...XI ? {
                "If-None-Match": "*"
              } : {}
            },
            body: LI,
            signal: this.signal(SI(LI.byteLength))
          },
          fI = LI.byteLength <= AI.c ? await AI.g.fetch(II, KI, LI.byteLength, eI) : await fetch(II, KI);
        yI(fI.status, XI, await TI(fI))
      }
      async post(II, LI, eI) {
        const XI = await this.sendThroughRelay({
          method: "POST",
          url: II.url,
          fields: II.fields
        }, LI, eI);
        if (null !== XI) return void uI(XI);
        const {
          form: aI,
          byteLength: KI
        } = fI(II, LI, eI), GI = {
          method: "POST",
          body: aI,
          signal: this.signal(SI(KI))
        }, yI = KI <= AI.c ? await AI.g.fetch(II.url, GI, KI, eI) : await fetch(II.url, GI);
        uI(yI.status, await TI(yI))
      }
      async sendThroughRelay(II, LI, eI) {
        return null === this.relay ? null : await this.relay.send(II, LI, eI, this.signal(SI(LI.byteLength)), this.deadline)
      }
      signal(II) {
        const LI = (0, XI.t)(II);
        return void 0 === this.deadline ? LI : (0, XI.o)([this.deadline, LI])
      }
    }
    class vI {
      async requestPutUrl(II) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(II) {
        return {
          targets: Array.from({
            length: II.parts.count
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
  42772: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI
    });
    var AI = eI(41428),
      XI = eI.n(AI);

    function aI() {
      return XI()('(()=>{var II={9:(II,LI,eI)=>{function AI(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function XI(II){return II instanceof Uint8Array&&(!AI()||!Buffer.isBuffer(II))}function aI(II){return II instanceof ArrayBuffer}function KI(II){return!!AI()&&Buffer.isBuffer(II)}var SI=eI(18).e,fI=eI(26).d,GI="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";LI.c=function(II){if(!XI(II)&&!aI(II)&&!KI(II))throw new TypeError(GI);var LI=!1,eI=!1;XI(II)?LI=!0:aI(II)&&(eI=!0,II=new Uint8Array(II));var AI,SI,uI,yI=new fI(II),TI=yI.maxCompressedLength();if(LI?(AI=new Uint8Array(TI),uI=yI.compressToBuffer(AI)):eI?(AI=new ArrayBuffer(TI),SI=new Uint8Array(AI),uI=yI.compressToBuffer(SI)):(AI=Buffer.alloc(TI),uI=yI.compressToBuffer(AI)),!AI.slice){var HI=new Uint8Array(Array.prototype.slice.call(AI,0,uI));if(LI)return HI;if(eI)return HI.buffer;throw new Error("Not implemented")}return AI.slice(0,uI)}},26:(II,LI)=>{var eI=new Array(15);function AI(II,LI){return 506832829*II>>>LI}function XI(II,LI){return II[LI]+(II[LI+1]<<8)+(II[LI+2]<<16)+(II[LI+3]<<24)}function aI(II,LI,eI){return II[LI]===II[eI]&&II[LI+1]===II[eI+1]&&II[LI+2]===II[eI+2]&&II[LI+3]===II[eI+3]}function KI(II,LI,eI,AI,XI){return eI<=60?(AI[XI]=eI-1<<2,XI+=1):eI<256?(AI[XI]=240,AI[XI+1]=eI-1,XI+=2):(AI[XI]=244,AI[XI+1]=eI-1&255,AI[XI+2]=eI-1>>>8,XI+=3),function(II,LI,eI,AI,XI){var aI;for(aI=0;aI<XI;aI++)eI[AI+aI]=II[LI+aI]}(II,LI,AI,XI,eI),XI+eI}function SI(II,LI,eI,AI){return AI<12&&eI<2048?(II[LI]=1+(AI-4<<2)+(eI>>>8<<5),II[LI+1]=255&eI,LI+2):(II[LI]=2+(AI-1<<2),II[LI+1]=255&eI,II[LI+2]=eI>>>8,LI+3)}function fI(II,LI,eI,AI){for(;AI>=68;)LI=SI(II,LI,eI,64),AI-=64;return AI>64&&(LI=SI(II,LI,eI,60),AI-=60),SI(II,LI,eI,AI)}function GI(II,LI,SI,GI,uI){for(var yI=1;1<<yI<=SI&&yI<=14;)yI+=1;var TI=32-(yI-=1);"undefined"===typeof eI[yI]&&(eI[yI]=new Uint16Array(1<<yI));var HI,vI=eI[yI];for(HI=0;HI<vI.length;HI++)vI[HI]=0;var cI,JI,BI,hI,pI,zI,dI,CI,wI,mI,UI=LI+SI,sI=LI,WI=LI,FI=!0;if(SI>=15)for(cI=UI-15,BI=AI(XI(II,LI+=1),TI);FI;){zI=32,hI=LI;do{if(JI=BI,dI=zI>>>5,zI+=1,hI=(LI=hI)+dI,LI>cI){FI=!1;break}BI=AI(XI(II,hI),TI),pI=sI+vI[JI],vI[JI]=LI-sI}while(!aI(II,LI,pI));if(!FI)break;uI=KI(II,WI,LI-WI,GI,uI);do{for(CI=LI,wI=4;LI+wI<UI&&II[LI+wI]===II[pI+wI];)wI+=1;if(LI+=wI,uI=fI(GI,uI,CI-pI,wI),WI=LI,LI>=cI){FI=!1;break}vI[AI(XI(II,LI-1),TI)]=LI-1-sI,pI=sI+vI[mI=AI(XI(II,LI),TI)],vI[mI]=LI-sI}while(aI(II,LI,pI));if(!FI)break;BI=AI(XI(II,LI+=1),TI)}return WI<UI&&(uI=KI(II,WI,UI-WI,GI,uI)),uI}function uI(II){this.array=II}uI.prototype.maxCompressedLength=function(){var II=this.array.length;return 32+II+Math.floor(II/6)},uI.prototype.compressToBuffer=function(II){var LI,eI=this.array,AI=eI.length,XI=0,aI=0;for(aI=function(II,LI,eI){do{LI[eI]=127&II,(II>>>=7)>0&&(LI[eI]+=128),eI+=1}while(II>0);return eI}(AI,II,aI);XI<AI;)aI=GI(eI,XI,LI=Math.min(AI-XI,65536),II,aI),XI+=LI;return aI},LI.d=uI},18:(II,LI)=>{var eI=[0,255,65535,16777215,4294967295];function AI(II,LI,eI,AI,XI){var aI;for(aI=0;aI<XI;aI++)eI[AI+aI]=II[LI+aI]}function XI(II,LI,eI,AI){var XI;for(XI=0;XI<AI;XI++)II[LI+XI]=II[LI-eI+XI]}function aI(II){this.array=II,this.pos=0}aI.prototype.readUncompressedLength=function(){for(var II,LI,eI=0,AI=0;AI<32&&this.pos<this.array.length;){if(II=this.array[this.pos],this.pos+=1,(LI=127&II)<<AI>>>AI!==LI)return-1;if(eI|=LI<<AI,II<128)return eI;AI+=7}return-1},aI.prototype.uncompressToBuffer=function(II){for(var LI,aI,KI,SI,fI=this.array,GI=fI.length,uI=this.pos,yI=0;uI<fI.length;)if(LI=fI[uI],uI+=1,0===(3&LI)){if((aI=1+(LI>>>2))>60){if(uI+3>=GI)return!1;KI=aI-60,aI=1+((aI=fI[uI]+(fI[uI+1]<<8)+(fI[uI+2]<<16)+(fI[uI+3]<<24))&eI[KI]),uI+=KI}if(uI+aI>GI)return!1;AI(fI,uI,II,yI,aI),uI+=aI,yI+=aI}else{switch(3&LI){case 1:aI=4+(LI>>>2&7),SI=fI[uI]+(LI>>>5<<8),uI+=1;break;case 2:if(uI+1>=GI)return!1;aI=1+(LI>>>2),SI=fI[uI]+(fI[uI+1]<<8),uI+=2;break;case 3:if(uI+3>=GI)return!1;aI=1+(LI>>>2),SI=fI[uI]+(fI[uI+1]<<8)+(fI[uI+2]<<16)+(fI[uI+3]<<24),uI+=4}if(0===SI||SI>yI)return!1;XI(II,yI,SI,aI),yI+=aI}return!0},LI.e=aI}},LI={};var eI=function eI(AI){var XI=LI[AI];if(void 0!==XI)return XI.exports;var aI=LI[AI]={exports:{}};return II[AI](aI,aI.exports,eI),aI.exports}(9);function AI(II){const LI=(new TextEncoder).encode(II);return{bytes:(0,eI.c)(LI),inflatedBytes:LI.byteLength}}const XI=self;self.onmessage=II=>{const{id:LI,text:eI}=II.data,aI={id:LI,...AI(eI)};XI.postMessage(aI,[aI.bytes.buffer])}})();', "Worker", void 0, eI.p + "replayDomChunk.worker.4eb081d8.worker.js")
    }
    class KI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = II, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(II) {
        return new Promise(((LI, eI) => {
          var AI;
          const XI = null !== (AI = this.worker) && void 0 !== AI ? AI : this.start();
          if (null === XI) return void eI(this.failure);
          const aI = this.nextId++;
          this.waiting.set(aI, {
            resolve: LI,
            reject: eI
          });
          const KI = {
            id: aI,
            text: II
          };
          XI.postMessage(KI), this.watchdog ??= this.startWatchdog()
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
          this.worker = new aI
        } catch (II) {
          return this.broke(`didn't start: ${String(II)}`), null
        }
        return this.worker.onmessage = II => {
          const {
            id: LI,
            bytes: eI,
            inflatedBytes: AI
          } = II.data, XI = this.waiting.get(LI);
          this.waiting.delete(LI), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === XI || void 0 === XI || XI.resolve({
            bytes: eI,
            inflatedBytes: AI
          })
        }, this.worker.onerror = II => {
          this.broke(II.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const II = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - II > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(II) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${II}`), this.fail(new Error(`page recording worker failed: ${II}`))
      }
      fail(II) {
        var LI;
        this.failure ??= II, this.stopWatchdog(), null === (LI = this.worker) || void 0 === LI || LI.terminate(), this.worker = null;
        for (const {
            reject: eI
          }
          of this.waiting.values()) eI(II);
        this.waiting.clear()
      }
    }
  },
  42750: (II, LI, eI) => {
    eI.d(LI, {
      e: () => XI
    });
    var AI = eI(42759);

    function XI(II) {
      const LI = (new TextEncoder).encode(II);
      return {
        bytes: (0, AI.d)(LI),
        inflatedBytes: LI.byteLength
      }
    }
  },
  42774: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    const AI = 20;
    let XI = Date.now() - performance.now();

    function aI() {
      const II = performance.now(),
        LI = Date.now();
      return Math.abs(LI - (II + XI)) > AI && (XI = LI - II), II + XI
    }
  },
  42778: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI
    });
    var AI = eI(42783),
      XI = eI(42791),
      aI = eI(1451);

    function KI() {
      return {
        segmentUploadUrl: `${aI.clientSideServerUrls.indexUrl}${AI.m}`,
        manifestUrl: `${aI.clientSideServerUrls.indexUrl}${AI.h}`,
        timeline: {
          url: `${aI.clientSideServerUrls.indexUrl}${XI.j}`,
          maxEvents: XI.d,
          maxBodyBytes: XI.b
        }
      }
    }
  },
  42796: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      g: () => KI,
      j: () => aI
    });
    var AI = eI(2159);
    const XI = 32768;

    function aI(II) {
      return (new TextEncoder).encode(II).byteLength
    }
    const KI = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(II, LI, eI, XI, aI) {
        if (this.inFlightBytes + eI > 49152) return await fetch(II, LI);
        this.inFlightBytes += eI, this.countLabel(XI, 1), null === aI || void 0 === aI || aI(!0);
        const KI = () => {
          this.inFlightBytes -= eI, this.countLabel(XI, -1)
        };
        let SI;
        try {
          SI = await fetch(II, {
            ...LI,
            keepalive: !0
          })
        } catch (GI) {
          var fI;
          if (KI(), null !== (fI = LI.signal) && void 0 !== fI && fI.aborted || (0, AI.e)()) throw GI;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", GI), null === aI || void 0 === aI || aI(!1), await fetch(II, LI)
        }
        return KI(), SI
      }
      isInFlight(II) {
        var LI;
        return (null !== (LI = this.inFlightLabels.get(II)) && void 0 !== LI ? LI : 0) > 0
      }
      sendBeacon(II, LI) {
        const eI = aI(LI);
        return !(this.inFlightBytes + eI > 57344) && this.beaconSent(navigator.sendBeacon(II, new Blob([LI], {
          type: "text/plain"
        })), eI)
      }
      sendUploadBeacon(II, LI, eI) {
        return !(this.inFlightBytes + eI > 40960) && this.beaconSent(navigator.sendBeacon(II, LI), eI)
      }
      countLabel(II, LI) {
        var eI;
        void 0 !== II && this.inFlightLabels.set(II, (null !== (eI = this.inFlightLabels.get(II)) && void 0 !== eI ? eI : 0) + LI)
      }
      beaconSent(II, LI) {
        return II && (this.inFlightBytes += LI, setTimeout((() => {
          this.inFlightBytes -= LI
        }), 1e4)), II
      }
    }
  },
  42802: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI
    });
    var AI = eI(42796),
      XI = eI(1464);
    const aI = 6e4;
    async function KI(II, LI) {
      const eI = JSON.stringify(LI);
      try {
        const LI = await AI.g.fetch(II, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: eI,
          signal: (0, XI.t)(aI)
        }, (0, AI.j)(eI));
        return await async function(II) {
          if (!II.ok) return 413 === II.status ? "refused" : "retryLater";
          const LI = await II.json();
          return "rejected" in LI ? (console.warn(`Session replay manifest refused: ${LI.reason}`), LI.retryable ? "retryLater" : "refused") : "uploaded"
        }(LI)
      } catch (KI) {
        return console.warn("Session replay manifest upload failed.", KI), "retryLater"
      }
    }
  },
  42805: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      f: () => fI
    });
    var AI = eI(42796);
    const XI = 16384,
      aI = 100,
      KI = (0, AI.j)(',"domSegments":[]');

    function SI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI;
      const {
        domSegments: SI,
        ...fI
      } = II.manifest, GI = () => ({
        ...II,
        manifest: {
          ...fI,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), uI = (0, AI.j)(JSON.stringify(GI())), yI = [];
      let TI = {
          request: GI(),
          items: []
        },
        HI = uI;
      const vI = (II, LI) => {
          var eI;
          return "domSegments" === LI ? null !== (eI = II.manifest.domSegments) && void 0 !== eI ? eI : [] : "creatorGrants" === LI ? II.creatorGrants : II.manifest[LI]
        },
        cI = (II, LI, eI) => eI + (II.length > 0 ? 1 : "domSegments" === LI.list ? KI : 0);
      for (const XI of LI) {
        const II = (0, AI.j)(JSON.stringify(XI.value));
        let LI = vI(TI.request, XI.list);
        TI.items.length > 0 && (HI + cI(LI, XI, II) > eI || LI.length >= aI) && (yI.push(TI), TI = {
          request: GI(),
          items: []
        }, HI = uI, LI = vI(TI.request, XI.list)), HI += cI(LI, XI, II), "domSegments" === XI.list && (TI.request.manifest.domSegments = LI), LI.push(XI.value), TI.items.push(XI)
      }
      return yI.push(TI), yI
    }

    function fI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI;
      return SI(II, function(II) {
        var LI;
        return [...II.creatorGrants.map((II => ({
          list: "creatorGrants",
          value: II
        }))), ...II.manifest.games.map((II => ({
          list: "games",
          value: II
        }))), ...II.manifest.videoSegments.map((II => ({
          list: "videoSegments",
          value: II
        }))), ...II.manifest.telemetrySegments.map((II => ({
          list: "telemetrySegments",
          value: II
        }))), ...(null !== (LI = II.manifest.domSegments) && void 0 !== LI ? LI : []).map((II => ({
          list: "domSegments",
          value: II
        })))]
      }(II), LI).map((II => {
        let {
          request: LI
        } = II;
        return LI
      }))
    }
  },
  42813: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    class AI extends Error {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(II), this.status = LI, this.storageCode = eI
      }
    }
  },
  42791: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI,
      d: () => aI,
      f: () => KI,
      i: () => SI,
      j: () => AI
    });
    const AI = "/index/replay/timeline",
      XI = 102400,
      aI = 100,
      KI = 64,
      SI = 32768
  },
  42783: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      f: () => fI,
      h: () => XI,
      j: () => aI,
      m: () => AI,
      n: () => KI
    });
    const AI = "/index/replay/segment-upload-url",
      XI = "/index/replay/manifest";
    const aI = 65536;

    function KI(II) {
      return {
        count: Math.ceil(II.segmentDurationMs / II.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * II.bitrate / 8 * (II.partDurationMs / 1e3)) + 32768
      }
    }
    const SI = 24576,
      fI = (Math.ceil(SI / 3), 432e5)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);