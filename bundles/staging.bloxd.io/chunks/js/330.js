export const id = 330;
export const ids = [330];
export const modules = {
  42967: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF
    });
    var EF = yF(7256);
    const VF = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function UF(FF) {
      return new Promise(((LF, yF) => {
        FF.onsuccess = () => {
          LF(FF.result)
        }, FF.onerror = () => {
          yF(FF.error)
        }
      }))
    }

    function ZF(FF) {
      return new Promise(((LF, yF) => {
        FF.oncomplete = () => {
          LF()
        }, FF.onerror = () => {
          yF(FF.error)
        }, FF.onabort = () => {
          var LF;
          yF(null !== (LF = FF.error) && void 0 !== LF ? LF : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function pF(FF) {
      return IDBKeyRange.bound([FF], [FF, []])
    }

    function uF(FF, LF) {
      return IDBKeyRange.bound([FF, LF], [FF, LF, []])
    }
    class HF {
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
      putRecording(FF) {
        this.write(["recordings"], (LF => {
          LF.objectStore("recordings").put(FF)
        }))
      }
      putVideoSequence(FF, LF, yF) {
        this.write(["recordings", "videoSequences"], (EF => {
          EF.objectStore("recordings").put(FF), EF.objectStore("videoSequences").put({
            recordingId: FF.recordingId,
            segmentId: LF,
            sequence: yF
          })
        }))
      }
      appendVideo(FF, LF) {
        this.write(["videoHeaders", "videoChunks"], (yF => {
          yF.objectStore("videoHeaders").put(FF);
          const EF = yF.objectStore("videoChunks");
          for (const FF of LF) EF.put(FF)
        }))
      }
      putVideoProgress(FF, LF) {
        this.write(["videoProgress", "videoChunks"], (yF => {
          if (yF.objectStore("videoProgress").put(FF), LF > 0) {
            const {
              recordingId: EF,
              segmentId: VF
            } = FF;
            yF.objectStore("videoChunks").delete(IDBKeyRange.bound([EF, VF, 0], [EF, VF, LF], !1, !0))
          }
        }))
      }
      removeVideoChunks(FF, LF) {
        this.write(["videoChunks"], (yF => {
          yF.objectStore("videoChunks").delete(uF(FF, LF))
        }))
      }
      removeVideo(FF, LF) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (yF => {
          yF.objectStore("videoHeaders").delete([FF, LF]), yF.objectStore("videoChunks").delete(uF(FF, LF)), yF.objectStore("videoSequences").delete([FF, LF]), yF.objectStore("videoProgress").delete([FF, LF])
        }))
      }
      putTelemetry(FF) {
        this.write(["telemetry"], (LF => {
          LF.objectStore("telemetry").put(FF)
        }))
      }
      removeTelemetry(FF, LF) {
        this.write(["telemetry"], (yF => {
          yF.objectStore("telemetry").delete([FF, LF])
        }))
      }
      putDom(FF) {
        this.write(["dom"], (LF => {
          LF.objectStore("dom").put(FF)
        }))
      }
      queueDom(FF, LF, yF) {
        this.write(["recordings", "dom", "domTail"], (EF => {
          EF.objectStore("recordings").put(FF), EF.objectStore("dom").put(LF), EF.objectStore("domTail").delete(uF(LF.recordingId, yF))
        }), (EF => {
          console.warn(`Session replay couldn't journal page recording chunk ${LF.sequence}; a closing tab may lose it.`, EF), this.write(["recordings", "domTail"], (EF => {
            EF.objectStore("recordings").put(FF), EF.objectStore("domTail").delete(uF(LF.recordingId, yF))
          }))
        }))
      }
      putDomTail(FF) {
        this.tailRecordings.add(FF.recordingId), this.write(["domTail"], (LF => {
          LF.objectStore("domTail").put(FF)
        }))
      }
      removeDomTail(FF, LF) {
        this.write(["domTail"], (yF => {
          yF.objectStore("domTail").delete(uF(FF, LF))
        }))
      }
      removeDom(FF, LF) {
        this.write(["dom"], (yF => {
          yF.objectStore("dom").delete([FF, LF])
        }))
      }
      putTimeline(FF) {
        this.write(["timeline"], (LF => {
          LF.objectStore("timeline").put(FF)
        }))
      }
      removeTimeline(FF, LF) {
        0 !== LF.length && this.write(["timeline"], (yF => {
          const EF = yF.objectStore("timeline");
          for (const VF of LF) EF.delete([FF, VF])
        }))
      }
      async listRecordings() {
        const FF = await this.open();
        return await UF(FF.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(FF) {
        const LF = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          yF = pF(FF.recordingId),
          EF = FF => UF(LF.objectStore(FF).getAll(yF)),
          [VF, ZF, uF, HF, NF, rF, AF, CF] = await Promise.all([EF("videoHeaders"), EF("videoChunks"), EF("videoSequences"), EF("videoProgress"), EF("telemetry"), EF("dom"), EF("domTail"), EF("timeline")]);
        return {
          recording: FF,
          telemetry: NF,
          dom: rF,
          domTails: AF,
          timeline: CF,
          video: VF.map((FF => {
            var LF, yF, EF;
            return {
              header: FF,
              sequence: null !== (LF = null === (yF = uF.find((LF => LF.segmentId === FF.segmentId))) || void 0 === yF ? void 0 : yF.sequence) && void 0 !== LF ? LF : null,
              progress: null !== (EF = HF.find((LF => LF.segmentId === FF.segmentId))) && void 0 !== EF ? EF : null,
              chunks: ZF.filter((LF => LF.segmentId === FF.segmentId))
            }
          }))
        }
      }
      async deleteRecording(FF) {
        const LF = (await this.open()).transaction([...VF], "readwrite");
        LF.objectStore("recordings").delete(FF);
        for (const yF of VF.slice(1)) LF.objectStore(yF).delete(pF(FF));
        await ZF(LF)
      }
      async forgetSent(FF, LF) {
        const yF = (await this.open()).transaction([...VF], "readwrite"),
          {
            recordingId: EF
          } = FF;
        yF.objectStore("recordings").put(FF);
        for (const VF of LF.videoSegmentIds) yF.objectStore("videoHeaders").delete([EF, VF]), yF.objectStore("videoChunks").delete(uF(EF, VF)), yF.objectStore("videoSequences").delete([EF, VF]), yF.objectStore("videoProgress").delete([EF, VF]);
        for (const VF of LF.telemetrySequences) yF.objectStore("telemetry").delete([EF, VF]);
        for (const VF of LF.domSequences) yF.objectStore("dom").delete([EF, VF]);
        for (const VF of LF.domTailChunks) yF.objectStore("domTail").delete(uF(EF, VF));
        for (const VF of LF.timelineUuids) yF.objectStore("timeline").delete([EF, VF]);
        await ZF(yF)
      }
      write(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF => {
          this.fail(FF)
        };
        if (this.failed) return;
        const EF = EF => {
          try {
            var VF;
            const UF = EF.transaction(FF, "readwrite");
            LF(UF), null === (VF = UF.commit) || void 0 === VF || VF.call(UF), ZF(UF).catch(yF)
          } catch (UF) {
            yF(UF)
          }
        };
        null === this.db ? this.open().then(EF, (FF => {
          this.fail(FF)
        })) : EF(this.db)
      }
      fail(FF) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", FF), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const FF = FF => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", FF)
        };
        try {
          const LF = this.db.transaction(["domTail"], "readwrite");
          for (const FF of this.tailRecordings) LF.objectStore("domTail").delete(pF(FF));
          ZF(LF).catch(FF)
        } catch (LF) {
          FF(LF)
        }
      }
      open() {
        return this.opening ??= new Promise(((FF, LF) => {
          const yF = indexedDB.open(EF.i, 5);
          yF.onupgradeneeded = FF => {
            const LF = yF.result;
            FF.oldVersion < 1 && (LF.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), LF.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), LF.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), LF.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), LF.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), FF.oldVersion < 2 && LF.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), FF.oldVersion < 3 && LF.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), FF.oldVersion < 4 && LF.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), LF.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let VF = !1;
          yF.onblocked = () => {
            VF = !0, LF(new Error("An older tab holds the upload journal at an earlier version"))
          }, yF.onsuccess = () => {
            VF ? yF.result.close() : (this.db = yF.result, this.db.onversionchange = () => {
              var FF;
              this.dropTails(), null === (FF = this.db) || void 0 === FF || FF.close(), this.db = null, this.opening = null
            }, FF(yF.result))
          }, yF.onerror = () => {
            LF(yF.error)
          }
        })), this.opening
      }
    }
  },
  42919: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      d: () => UF,
      e: () => pF
    });
    var EF = yF(42897);
    const VF = new TextEncoder;

    function UF(FF, LF) {
      return new Blob([VF.encode(`${JSON.stringify(FF)}\n`), LF], {
        type: "text/plain"
      })
    }
    class ZF {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = FF, this.relay = LF, this.nowMs = yF, this.refused = !1, this.skipUntilMs = 0
      }
      async send(FF, LF, yF, VF, ZF) {
        if (this.goesDirect(LF, yF)) return null;
        const pF = UF({
            token: this.token,
            contentType: yF,
            target: FF
          }, LF),
          uF = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: pF,
            signal: VF
          };
        let HF;
        try {
          const FF = LF.byteLength <= EF.c ? await EF.e.fetch(this.relay.url, uF, pF.size, yF) : await fetch(this.relay.url, uF);
          if (!FF.ok) throw new Error(`HTTP ${FF.status}`);
          if (HF = await FF.json(), "refused" !== HF.outcome && ("forwarded" !== HF.outcome || !Number.isInteger(HF.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(HF)}`)
        } catch (NF) {
          if (!0 === (null === ZF || void 0 === ZF ? void 0 : ZF.aborted)) throw NF;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", NF), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === HF.outcome ? (console.info(`Session replay's part joiner refused to relay (${HF.reason}); uploading straight to storage.`), this.refused = !0, null) : HF.status
      }
      beacon(FF, LF, yF, EF) {
        if (this.goesDirect(LF, yF)) return null;
        const VF = UF({
          token: this.token,
          contentType: yF,
          target: FF
        }, LF);
        return EF.sendUploadBeacon(this.relay.url, VF, VF.size)
      }
      goesDirect(FF, LF) {
        return this.refused || this.nowMs() < this.skipUntilMs || FF.byteLength > this.relay.maxBytes || "video/mp4" === LF
      }
    }

    function pF(FF) {
      return void 0 === (null === FF || void 0 === FF ? void 0 : FF.relay) ? null : new ZF(FF.token, FF.relay)
    }
    class uF {
      constructor() {
        this.relays = new Map
      }
      for (FF) {
        let LF = this.relays.get(FF.recordingId);
        return void 0 === LF && (LF = pF(FF.partJoiner), this.relays.set(FF.recordingId, LF)), LF
      }
    }
  },
  42930: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => JF,
      g: () => CF,
      h: () => uF
    });
    var EF = yF(42897),
      VF = yF(1494),
      UF = yF(42927);
    const ZF = 1024;

    function pF(FF) {
      return 6e4 + Math.ceil(FF / 16384 * 1e3)
    }

    function uF(FF, LF, yF) {
      const VF = new FormData;
      let UF = LF.byteLength + ZF;
      for (const [ZF, pF] of Object.entries(FF.fields)) VF.append(ZF, pF), UF += (0, EF.f)(ZF) + (0, EF.f)(pF);
      return VF.append("file", new Blob([LF], {
        type: yF
      })), {
        form: VF,
        byteLength: UF
      }
    }

    function HF(FF, LF, yF) {
      return new UF.b(`Segment ${FF} failed with ${LF}${null===yF?"":` (${yF})`}`, LF, yF)
    }

    function NF(FF) {
      if (FF < 200 || FF > 299) throw HF("POST", FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function rF(FF, LF) {
      if ((FF < 200 || FF > 299) && (!LF || 412 !== FF)) throw HF("PUT", FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function AF(FF) {
      var LF, yF;
      if (FF.ok) return null;
      let EF;
      try {
        EF = await FF.text()
      } catch (VF) {
        return console.warn("Session replay couldn't read storage's error answer", VF), null
      }
      return null !== (LF = null === (yF = /<Code>([^<]+)<\/Code>/.exec(EF)) || void 0 === yF ? void 0 : yF[1]) && void 0 !== LF ? LF : null
    }
    class CF {
      constructor(FF) {
        var LF;
        let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = FF, this.deadline = void 0, this.relay = void 0, this.deadline = yF.deadline, this.relay = null !== (LF = yF.relay) && void 0 !== LF ? LF : null
      }
      requestPutUrl(FF) {
        return this.presign(FF)
      }
      requestPostTargets(FF) {
        return this.presign(FF)
      }
      async presign(FF) {
        const LF = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(FF),
          signal: this.signal(6e4)
        });
        if (!LF.ok) throw new UF.b(`Segment presign failed with ${LF.status}`, LF.status);
        return await LF.json()
      }
      async put(FF, LF, yF, VF) {
        const UF = await this.sendThroughRelay({
          method: "PUT",
          url: FF,
          ifNoneMatch: VF
        }, LF, yF);
        if (null !== UF) return void rF(UF, VF);
        const ZF = {
            method: "PUT",
            headers: {
              "Content-Type": yF,
              ...VF ? {
                "If-None-Match": "*"
              } : {}
            },
            body: LF,
            signal: this.signal(pF(LF.byteLength))
          },
          uF = LF.byteLength <= EF.c ? await EF.e.fetch(FF, ZF, LF.byteLength, yF) : await fetch(FF, ZF);
        rF(uF.status, VF, await AF(uF))
      }
      async post(FF, LF, yF) {
        const VF = await this.sendThroughRelay({
          method: "POST",
          url: FF.url,
          fields: FF.fields
        }, LF, yF);
        if (null !== VF) return void NF(VF);
        const {
          form: UF,
          byteLength: ZF
        } = uF(FF, LF, yF), HF = {
          method: "POST",
          body: UF,
          signal: this.signal(pF(ZF))
        }, rF = ZF <= EF.c ? await EF.e.fetch(FF.url, HF, ZF, yF) : await fetch(FF.url, HF);
        NF(rF.status, await AF(rF))
      }
      async sendThroughRelay(FF, LF, yF) {
        return null === this.relay ? null : await this.relay.send(FF, LF, yF, this.signal(pF(LF.byteLength)), this.deadline)
      }
      signal(FF) {
        const LF = (0, VF.C)(FF);
        return void 0 === this.deadline ? LF : (0, VF.n)([this.deadline, LF])
      }
    }
    class JF {
      async requestPutUrl(FF) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(FF) {
        return {
          targets: Array.from({
            length: FF.parts.count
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
  42870: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(41546),
      VF = yF.n(EF);

    function UF() {
      return VF()('(()=>{var FF={11:(FF,LF,yF)=>{function EF(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function VF(FF){return FF instanceof Uint8Array&&(!EF()||!Buffer.isBuffer(FF))}function UF(FF){return FF instanceof ArrayBuffer}function ZF(FF){return!!EF()&&Buffer.isBuffer(FF)}var pF=yF(16).c,uF=yF(20).b,HF="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";LF.d=function(FF){if(!VF(FF)&&!UF(FF)&&!ZF(FF))throw new TypeError(HF);var LF=!1,yF=!1;VF(FF)?LF=!0:UF(FF)&&(yF=!0,FF=new Uint8Array(FF));var EF,pF,NF,rF=new uF(FF),AF=rF.maxCompressedLength();if(LF?(EF=new Uint8Array(AF),NF=rF.compressToBuffer(EF)):yF?(EF=new ArrayBuffer(AF),pF=new Uint8Array(EF),NF=rF.compressToBuffer(pF)):(EF=Buffer.alloc(AF),NF=rF.compressToBuffer(EF)),!EF.slice){var CF=new Uint8Array(Array.prototype.slice.call(EF,0,NF));if(LF)return CF;if(yF)return CF.buffer;throw new Error("Not implemented")}return EF.slice(0,NF)}},20:(FF,LF)=>{var yF=new Array(15);function EF(FF,LF){return 506832829*FF>>>LF}function VF(FF,LF){return FF[LF]+(FF[LF+1]<<8)+(FF[LF+2]<<16)+(FF[LF+3]<<24)}function UF(FF,LF,yF){return FF[LF]===FF[yF]&&FF[LF+1]===FF[yF+1]&&FF[LF+2]===FF[yF+2]&&FF[LF+3]===FF[yF+3]}function ZF(FF,LF,yF,EF,VF){return yF<=60?(EF[VF]=yF-1<<2,VF+=1):yF<256?(EF[VF]=240,EF[VF+1]=yF-1,VF+=2):(EF[VF]=244,EF[VF+1]=yF-1&255,EF[VF+2]=yF-1>>>8,VF+=3),function(FF,LF,yF,EF,VF){var UF;for(UF=0;UF<VF;UF++)yF[EF+UF]=FF[LF+UF]}(FF,LF,EF,VF,yF),VF+yF}function pF(FF,LF,yF,EF){return EF<12&&yF<2048?(FF[LF]=1+(EF-4<<2)+(yF>>>8<<5),FF[LF+1]=255&yF,LF+2):(FF[LF]=2+(EF-1<<2),FF[LF+1]=255&yF,FF[LF+2]=yF>>>8,LF+3)}function uF(FF,LF,yF,EF){for(;EF>=68;)LF=pF(FF,LF,yF,64),EF-=64;return EF>64&&(LF=pF(FF,LF,yF,60),EF-=60),pF(FF,LF,yF,EF)}function HF(FF,LF,pF,HF,NF){for(var rF=1;1<<rF<=pF&&rF<=14;)rF+=1;var AF=32-(rF-=1);"undefined"===typeof yF[rF]&&(yF[rF]=new Uint16Array(1<<rF));var CF,JF=yF[rF];for(CF=0;CF<JF.length;CF++)JF[CF]=0;var GF,eF,bF,vF,QF,MF,wF,aF,RF,qF,gF=LF+pF,fF=LF,tF=LF,XF=!0;if(pF>=15)for(GF=gF-15,bF=EF(VF(FF,LF+=1),AF);XF;){MF=32,vF=LF;do{if(eF=bF,wF=MF>>>5,MF+=1,vF=(LF=vF)+wF,LF>GF){XF=!1;break}bF=EF(VF(FF,vF),AF),QF=fF+JF[eF],JF[eF]=LF-fF}while(!UF(FF,LF,QF));if(!XF)break;NF=ZF(FF,tF,LF-tF,HF,NF);do{for(aF=LF,RF=4;LF+RF<gF&&FF[LF+RF]===FF[QF+RF];)RF+=1;if(LF+=RF,NF=uF(HF,NF,aF-QF,RF),tF=LF,LF>=GF){XF=!1;break}JF[EF(VF(FF,LF-1),AF)]=LF-1-fF,QF=fF+JF[qF=EF(VF(FF,LF),AF)],JF[qF]=LF-fF}while(UF(FF,LF,QF));if(!XF)break;bF=EF(VF(FF,LF+=1),AF)}return tF<gF&&(NF=ZF(FF,tF,gF-tF,HF,NF)),NF}function NF(FF){this.array=FF}NF.prototype.maxCompressedLength=function(){var FF=this.array.length;return 32+FF+Math.floor(FF/6)},NF.prototype.compressToBuffer=function(FF){var LF,yF=this.array,EF=yF.length,VF=0,UF=0;for(UF=function(FF,LF,yF){do{LF[yF]=127&FF,(FF>>>=7)>0&&(LF[yF]+=128),yF+=1}while(FF>0);return yF}(EF,FF,UF);VF<EF;)UF=HF(yF,VF,LF=Math.min(EF-VF,65536),FF,UF),VF+=LF;return UF},LF.b=NF},16:(FF,LF)=>{var yF=[0,255,65535,16777215,4294967295];function EF(FF,LF,yF,EF,VF){var UF;for(UF=0;UF<VF;UF++)yF[EF+UF]=FF[LF+UF]}function VF(FF,LF,yF,EF){var VF;for(VF=0;VF<EF;VF++)FF[LF+VF]=FF[LF-yF+VF]}function UF(FF){this.array=FF,this.pos=0}UF.prototype.readUncompressedLength=function(){for(var FF,LF,yF=0,EF=0;EF<32&&this.pos<this.array.length;){if(FF=this.array[this.pos],this.pos+=1,(LF=127&FF)<<EF>>>EF!==LF)return-1;if(yF|=LF<<EF,FF<128)return yF;EF+=7}return-1},UF.prototype.uncompressToBuffer=function(FF){for(var LF,UF,ZF,pF,uF=this.array,HF=uF.length,NF=this.pos,rF=0;NF<uF.length;)if(LF=uF[NF],NF+=1,0===(3&LF)){if((UF=1+(LF>>>2))>60){if(NF+3>=HF)return!1;ZF=UF-60,UF=1+((UF=uF[NF]+(uF[NF+1]<<8)+(uF[NF+2]<<16)+(uF[NF+3]<<24))&yF[ZF]),NF+=ZF}if(NF+UF>HF)return!1;EF(uF,NF,FF,rF,UF),NF+=UF,rF+=UF}else{switch(3&LF){case 1:UF=4+(LF>>>2&7),pF=uF[NF]+(LF>>>5<<8),NF+=1;break;case 2:if(NF+1>=HF)return!1;UF=1+(LF>>>2),pF=uF[NF]+(uF[NF+1]<<8),NF+=2;break;case 3:if(NF+3>=HF)return!1;UF=1+(LF>>>2),pF=uF[NF]+(uF[NF+1]<<8)+(uF[NF+2]<<16)+(uF[NF+3]<<24),NF+=4}if(0===pF||pF>rF)return!1;VF(FF,rF,pF,UF),rF+=UF}return!0},LF.c=UF}},LF={};var yF=function yF(EF){var VF=LF[EF];if(void 0!==VF)return VF.exports;var UF=LF[EF]={exports:{}};return FF[EF](UF,UF.exports,yF),UF.exports}(11);function EF(FF){const LF=(new TextEncoder).encode(FF);return{bytes:(0,yF.d)(LF),inflatedBytes:LF.byteLength}}const VF=self;self.onmessage=FF=>{const{id:LF,text:yF}=FF.data,UF={id:LF,...EF(yF)};VF.postMessage(UF,[UF.bytes.buffer])}})();', "Worker", void 0, yF.p + "replayDomChunk.worker.f027437b.worker.js")
    }
    class ZF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = FF, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(FF) {
        return new Promise(((LF, yF) => {
          var EF;
          const VF = null !== (EF = this.worker) && void 0 !== EF ? EF : this.start();
          if (null === VF) return void yF(this.failure);
          const UF = this.nextId++;
          this.waiting.set(UF, {
            resolve: LF,
            reject: yF
          });
          const ZF = {
            id: UF,
            text: FF
          };
          VF.postMessage(ZF), this.watchdog ??= this.startWatchdog()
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
          this.worker = new UF
        } catch (FF) {
          return this.broke(`didn't start: ${String(FF)}`), null
        }
        return this.worker.onmessage = FF => {
          const {
            id: LF,
            bytes: yF,
            inflatedBytes: EF
          } = FF.data, VF = this.waiting.get(LF);
          this.waiting.delete(LF), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === VF || void 0 === VF || VF.resolve({
            bytes: yF,
            inflatedBytes: EF
          })
        }, this.worker.onerror = FF => {
          this.broke(FF.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const FF = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - FF > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(FF) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${FF}`), this.fail(new Error(`page recording worker failed: ${FF}`))
      }
      fail(FF) {
        var LF;
        this.failure ??= FF, this.stopWatchdog(), null === (LF = this.worker) || void 0 === LF || LF.terminate(), this.worker = null;
        for (const {
            reject: yF
          }
          of this.waiting.values()) yF(FF);
        this.waiting.clear()
      }
    }
  },
  42848: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF
    });
    var EF = yF(42851);

    function VF(FF) {
      const LF = (new TextEncoder).encode(FF);
      return {
        bytes: (0, EF.e)(LF),
        inflatedBytes: LF.byteLength
      }
    }
  },
  42873: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => UF
    });
    const EF = 20;
    let VF = Date.now() - performance.now();

    function UF() {
      const FF = performance.now(),
        LF = Date.now();
      return Math.abs(LF - (FF + VF)) > EF && (VF = LF - FF), FF + VF
    }
  },
  42879: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => ZF
    });
    var EF = yF(42888),
      VF = yF(42891),
      UF = yF(1484);

    function ZF() {
      return {
        segmentUploadUrl: `${UF.clientSideServerUrls.indexUrl}${EF.j}`,
        manifestUrl: `${UF.clientSideServerUrls.indexUrl}${EF.h}`,
        timeline: {
          url: `${UF.clientSideServerUrls.indexUrl}${VF.q}`,
          maxEvents: VF.i,
          maxBodyBytes: VF.e
        }
      }
    }
  },
  42897: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => VF,
      e: () => ZF,
      f: () => UF
    });
    var EF = yF(2243);
    const VF = 32768;

    function UF(FF) {
      return (new TextEncoder).encode(FF).byteLength
    }
    const ZF = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(FF, LF, yF, VF, UF) {
        if (this.inFlightBytes + yF > 49152) return await fetch(FF, LF);
        this.inFlightBytes += yF, this.countLabel(VF, 1), null === UF || void 0 === UF || UF(!0);
        const ZF = () => {
          this.inFlightBytes -= yF, this.countLabel(VF, -1)
        };
        let pF;
        try {
          pF = await fetch(FF, {
            ...LF,
            keepalive: !0
          })
        } catch (HF) {
          var uF;
          if (ZF(), null !== (uF = LF.signal) && void 0 !== uF && uF.aborted || (0, EF.c)()) throw HF;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", HF), null === UF || void 0 === UF || UF(!1), await fetch(FF, LF)
        }
        return ZF(), pF
      }
      isInFlight(FF) {
        var LF;
        return (null !== (LF = this.inFlightLabels.get(FF)) && void 0 !== LF ? LF : 0) > 0
      }
      sendBeacon(FF, LF) {
        const yF = UF(LF);
        return !(this.inFlightBytes + yF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([LF], {
          type: "text/plain"
        })), yF)
      }
      sendUploadBeacon(FF, LF, yF) {
        return !(this.inFlightBytes + yF > 40960) && this.beaconSent(navigator.sendBeacon(FF, LF), yF)
      }
      countLabel(FF, LF) {
        var yF;
        void 0 !== FF && this.inFlightLabels.set(FF, (null !== (yF = this.inFlightLabels.get(FF)) && void 0 !== yF ? yF : 0) + LF)
      }
      beaconSent(FF, LF) {
        return FF && (this.inFlightBytes += LF, setTimeout((() => {
          this.inFlightBytes -= LF
        }), 1e4)), FF
      }
    }
  },
  42906: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(42897),
      VF = yF(1494);
    const UF = 6e4;
    async function ZF(FF, LF) {
      const yF = JSON.stringify(LF);
      try {
        const LF = await EF.e.fetch(FF, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: yF,
          signal: (0, VF.C)(UF)
        }, (0, EF.f)(yF));
        return await async function(FF) {
          if (!FF.ok) return 413 === FF.status ? "refused" : "retryLater";
          const LF = await FF.json();
          return "rejected" in LF ? (console.warn(`Session replay manifest refused: ${LF.reason}`), LF.retryable ? "retryLater" : "refused") : "uploaded"
        }(LF)
      } catch (ZF) {
        return console.warn("Session replay manifest upload failed.", ZF), "retryLater"
      }
    }
  },
  42911: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      g: () => uF
    });
    var EF = yF(42897);
    const VF = 16384,
      UF = 100,
      ZF = (0, EF.f)(',"domSegments":[]');

    function pF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VF;
      const {
        domSegments: pF,
        ...uF
      } = FF.manifest, HF = () => ({
        ...FF,
        manifest: {
          ...uF,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), NF = (0, EF.f)(JSON.stringify(HF())), rF = [];
      let AF = {
          request: HF(),
          items: []
        },
        CF = NF;
      const JF = (FF, LF) => {
          var yF;
          return "domSegments" === LF ? null !== (yF = FF.manifest.domSegments) && void 0 !== yF ? yF : [] : "creatorGrants" === LF ? FF.creatorGrants : FF.manifest[LF]
        },
        GF = (FF, LF, yF) => yF + (FF.length > 0 ? 1 : "domSegments" === LF.list ? ZF : 0);
      for (const VF of LF) {
        const FF = (0, EF.f)(JSON.stringify(VF.value));
        let LF = JF(AF.request, VF.list);
        AF.items.length > 0 && (CF + GF(LF, VF, FF) > yF || LF.length >= UF) && (rF.push(AF), AF = {
          request: HF(),
          items: []
        }, CF = NF, LF = JF(AF.request, VF.list)), CF += GF(LF, VF, FF), "domSegments" === VF.list && (AF.request.manifest.domSegments = LF), LF.push(VF.value), AF.items.push(VF)
      }
      return rF.push(AF), rF
    }

    function uF(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF;
      return pF(FF, function(FF) {
        var LF;
        return [...FF.creatorGrants.map((FF => ({
          list: "creatorGrants",
          value: FF
        }))), ...FF.manifest.games.map((FF => ({
          list: "games",
          value: FF
        }))), ...FF.manifest.videoSegments.map((FF => ({
          list: "videoSegments",
          value: FF
        }))), ...FF.manifest.telemetrySegments.map((FF => ({
          list: "telemetrySegments",
          value: FF
        }))), ...(null !== (LF = FF.manifest.domSegments) && void 0 !== LF ? LF : []).map((FF => ({
          list: "domSegments",
          value: FF
        })))]
      }(FF), LF).map((FF => {
        let {
          request: LF
        } = FF;
        return LF
      }))
    }
  },
  42927: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    class EF extends Error {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(FF), this.status = LF, this.storageCode = yF
      }
    }
  },
  42891: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => VF,
      i: () => UF,
      m: () => ZF,
      p: () => pF,
      q: () => EF
    });
    const EF = "/index/replay/timeline",
      VF = 102400,
      UF = 100,
      ZF = 64,
      pF = 32768
  },
  42888: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => uF,
      h: () => VF,
      i: () => UF,
      j: () => EF,
      l: () => ZF
    });
    const EF = "/index/replay/segment-upload-url",
      VF = "/index/replay/manifest";
    const UF = 65536;

    function ZF(FF) {
      return {
        count: Math.ceil(FF.segmentDurationMs / FF.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * FF.bitrate / 8 * (FF.partDurationMs / 1e3)) + 32768
      }
    }
    const pF = 24576,
      uF = (Math.ceil(pF / 3), 432e5)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);