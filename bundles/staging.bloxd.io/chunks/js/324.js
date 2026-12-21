export const id = 324;
export const ids = [324];
export const modules = {
  42430: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => qE
    });
    var uE = XE(7302);
    const OE = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function pE(EE) {
      return new Promise(((mE, XE) => {
        EE.onsuccess = () => {
          mE(EE.result)
        }, EE.onerror = () => {
          XE(EE.error)
        }
      }))
    }

    function lE(EE) {
      return new Promise(((mE, XE) => {
        EE.oncomplete = () => {
          mE()
        }, EE.onerror = () => {
          XE(EE.error)
        }, EE.onabort = () => {
          var mE;
          XE(null !== (mE = EE.error) && void 0 !== mE ? mE : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function UE(EE) {
      return IDBKeyRange.bound([EE], [EE, []])
    }

    function DE(EE, mE) {
      return IDBKeyRange.bound([EE, mE], [EE, mE, []])
    }
    class qE {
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
      putRecording(EE) {
        this.write(["recordings"], (mE => {
          mE.objectStore("recordings").put(EE)
        }))
      }
      putVideoSequence(EE, mE, XE) {
        this.write(["recordings", "videoSequences"], (uE => {
          uE.objectStore("recordings").put(EE), uE.objectStore("videoSequences").put({
            recordingId: EE.recordingId,
            segmentId: mE,
            sequence: XE
          })
        }))
      }
      appendVideo(EE, mE) {
        this.write(["videoHeaders", "videoChunks"], (XE => {
          XE.objectStore("videoHeaders").put(EE);
          const uE = XE.objectStore("videoChunks");
          for (const EE of mE) uE.put(EE)
        }))
      }
      putVideoProgress(EE, mE) {
        this.write(["videoProgress", "videoChunks"], (XE => {
          if (XE.objectStore("videoProgress").put(EE), mE > 0) {
            const {
              recordingId: uE,
              segmentId: OE
            } = EE;
            XE.objectStore("videoChunks").delete(IDBKeyRange.bound([uE, OE, 0], [uE, OE, mE], !1, !0))
          }
        }))
      }
      removeVideoChunks(EE, mE) {
        this.write(["videoChunks"], (XE => {
          XE.objectStore("videoChunks").delete(DE(EE, mE))
        }))
      }
      removeVideo(EE, mE) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (XE => {
          XE.objectStore("videoHeaders").delete([EE, mE]), XE.objectStore("videoChunks").delete(DE(EE, mE)), XE.objectStore("videoSequences").delete([EE, mE]), XE.objectStore("videoProgress").delete([EE, mE])
        }))
      }
      putTelemetry(EE) {
        this.write(["telemetry"], (mE => {
          mE.objectStore("telemetry").put(EE)
        }))
      }
      removeTelemetry(EE, mE) {
        this.write(["telemetry"], (XE => {
          XE.objectStore("telemetry").delete([EE, mE])
        }))
      }
      putDom(EE) {
        this.write(["dom"], (mE => {
          mE.objectStore("dom").put(EE)
        }))
      }
      queueDom(EE, mE, XE) {
        this.write(["recordings", "dom", "domTail"], (uE => {
          uE.objectStore("recordings").put(EE), uE.objectStore("dom").put(mE), uE.objectStore("domTail").delete(DE(mE.recordingId, XE))
        }), (uE => {
          console.warn(`Session replay couldn't journal page recording chunk ${mE.sequence}; a closing tab may lose it.`, uE), this.write(["recordings", "domTail"], (uE => {
            uE.objectStore("recordings").put(EE), uE.objectStore("domTail").delete(DE(mE.recordingId, XE))
          }))
        }))
      }
      putDomTail(EE) {
        this.tailRecordings.add(EE.recordingId), this.write(["domTail"], (mE => {
          mE.objectStore("domTail").put(EE)
        }))
      }
      removeDomTail(EE, mE) {
        this.write(["domTail"], (XE => {
          XE.objectStore("domTail").delete(DE(EE, mE))
        }))
      }
      removeDom(EE, mE) {
        this.write(["dom"], (XE => {
          XE.objectStore("dom").delete([EE, mE])
        }))
      }
      putTimeline(EE) {
        this.write(["timeline"], (mE => {
          mE.objectStore("timeline").put(EE)
        }))
      }
      removeTimeline(EE, mE) {
        0 !== mE.length && this.write(["timeline"], (XE => {
          const uE = XE.objectStore("timeline");
          for (const OE of mE) uE.delete([EE, OE])
        }))
      }
      async listRecordings() {
        const EE = await this.open();
        return await pE(EE.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(EE) {
        const mE = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          XE = UE(EE.recordingId),
          uE = EE => pE(mE.objectStore(EE).getAll(XE)),
          [OE, lE, DE, qE, CE, IE, cE, LE] = await Promise.all([uE("videoHeaders"), uE("videoChunks"), uE("videoSequences"), uE("videoProgress"), uE("telemetry"), uE("dom"), uE("domTail"), uE("timeline")]);
        return {
          recording: EE,
          telemetry: CE,
          dom: IE,
          domTails: cE,
          timeline: LE,
          video: OE.map((EE => {
            var mE, XE, uE;
            return {
              header: EE,
              sequence: null !== (mE = null === (XE = DE.find((mE => mE.segmentId === EE.segmentId))) || void 0 === XE ? void 0 : XE.sequence) && void 0 !== mE ? mE : null,
              progress: null !== (uE = qE.find((mE => mE.segmentId === EE.segmentId))) && void 0 !== uE ? uE : null,
              chunks: lE.filter((mE => mE.segmentId === EE.segmentId))
            }
          }))
        }
      }
      async deleteRecording(EE) {
        const mE = (await this.open()).transaction([...OE], "readwrite");
        mE.objectStore("recordings").delete(EE);
        for (const XE of OE.slice(1)) mE.objectStore(XE).delete(UE(EE));
        await lE(mE)
      }
      async forgetSent(EE, mE) {
        const XE = (await this.open()).transaction([...OE], "readwrite"),
          {
            recordingId: uE
          } = EE;
        XE.objectStore("recordings").put(EE);
        for (const OE of mE.videoSegmentIds) XE.objectStore("videoHeaders").delete([uE, OE]), XE.objectStore("videoChunks").delete(DE(uE, OE)), XE.objectStore("videoSequences").delete([uE, OE]), XE.objectStore("videoProgress").delete([uE, OE]);
        for (const OE of mE.telemetrySequences) XE.objectStore("telemetry").delete([uE, OE]);
        for (const OE of mE.domSequences) XE.objectStore("dom").delete([uE, OE]);
        for (const OE of mE.domTailChunks) XE.objectStore("domTail").delete(DE(uE, OE));
        for (const OE of mE.timelineUuids) XE.objectStore("timeline").delete([uE, OE]);
        await lE(XE)
      }
      write(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EE => {
          this.fail(EE)
        };
        if (this.failed) return;
        const uE = uE => {
          try {
            var OE;
            const pE = uE.transaction(EE, "readwrite");
            mE(pE), null === (OE = pE.commit) || void 0 === OE || OE.call(pE), lE(pE).catch(XE)
          } catch (pE) {
            XE(pE)
          }
        };
        null === this.db ? this.open().then(uE, (EE => {
          this.fail(EE)
        })) : uE(this.db)
      }
      fail(EE) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", EE), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const EE = EE => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", EE)
        };
        try {
          const mE = this.db.transaction(["domTail"], "readwrite");
          for (const EE of this.tailRecordings) mE.objectStore("domTail").delete(UE(EE));
          lE(mE).catch(EE)
        } catch (mE) {
          EE(mE)
        }
      }
      open() {
        return this.opening ??= new Promise(((EE, mE) => {
          const XE = indexedDB.open(uE.k, 5);
          XE.onupgradeneeded = EE => {
            const mE = XE.result;
            EE.oldVersion < 1 && (mE.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), mE.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), mE.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), mE.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), mE.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), EE.oldVersion < 2 && mE.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), EE.oldVersion < 3 && mE.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), EE.oldVersion < 4 && mE.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), mE.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let OE = !1;
          XE.onblocked = () => {
            OE = !0, mE(new Error("An older tab holds the upload journal at an earlier version"))
          }, XE.onsuccess = () => {
            OE ? XE.result.close() : (this.db = XE.result, this.db.onversionchange = () => {
              var EE;
              this.dropTails(), null === (EE = this.db) || void 0 === EE || EE.close(), this.db = null, this.opening = null
            }, EE(XE.result))
          }, XE.onerror = () => {
            mE(XE.error)
          }
        })), this.opening
      }
    }
  },
  42393: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      h: () => pE,
      i: () => UE
    });
    var uE = XE(42376);
    const OE = new TextEncoder;

    function pE(EE, mE) {
      return new Blob([OE.encode(`${JSON.stringify(EE)}\n`), mE], {
        type: "text/plain"
      })
    }
    class lE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = EE, this.relay = mE, this.nowMs = XE, this.refused = !1, this.skipUntilMs = 0
      }
      async send(EE, mE, XE, OE, lE) {
        if (this.goesDirect(mE, XE)) return null;
        const UE = pE({
            token: this.token,
            contentType: XE,
            target: EE
          }, mE),
          DE = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: UE,
            signal: OE
          };
        let qE;
        try {
          const EE = mE.byteLength <= uE.d ? await uE.g.fetch(this.relay.url, DE, UE.size, XE) : await fetch(this.relay.url, DE);
          if (!EE.ok) throw new Error(`HTTP ${EE.status}`);
          if (qE = await EE.json(), "refused" !== qE.outcome && ("forwarded" !== qE.outcome || !Number.isInteger(qE.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(qE)}`)
        } catch (CE) {
          if (!0 === (null === lE || void 0 === lE ? void 0 : lE.aborted)) throw CE;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", CE), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === qE.outcome ? (console.info(`Session replay's part joiner refused to relay (${qE.reason}); uploading straight to storage.`), this.refused = !0, null) : qE.status
      }
      beacon(EE, mE, XE, uE) {
        if (this.goesDirect(mE, XE)) return null;
        const OE = pE({
          token: this.token,
          contentType: XE,
          target: EE
        }, mE);
        return uE.sendUploadBeacon(this.relay.url, OE, OE.size)
      }
      goesDirect(EE, mE) {
        return this.refused || this.nowMs() < this.skipUntilMs || EE.byteLength > this.relay.maxBytes || "video/mp4" === mE
      }
    }

    function UE(EE) {
      return void 0 === (null === EE || void 0 === EE ? void 0 : EE.relay) ? null : new lE(EE.token, EE.relay)
    }
    class DE {
      constructor() {
        this.relays = new Map
      }
      for (EE) {
        let mE = this.relays.get(EE.recordingId);
        return void 0 === mE && (mE = UE(EE.partJoiner), this.relays.set(EE.recordingId, mE)), mE
      }
    }
  },
  42400: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => ME,
      g: () => LE,
      j: () => DE
    });
    var uE = XE(42376),
      OE = XE(1562),
      pE = XE(42398);
    const lE = 1024;

    function UE(EE) {
      return 6e4 + Math.ceil(EE / 16384 * 1e3)
    }

    function DE(EE, mE, XE) {
      const OE = new FormData;
      let pE = mE.byteLength + lE;
      for (const [lE, UE] of Object.entries(EE.fields)) OE.append(lE, UE), pE += (0, uE.i)(lE) + (0, uE.i)(UE);
      return OE.append("file", new Blob([mE], {
        type: XE
      })), {
        form: OE,
        byteLength: pE
      }
    }

    function qE(EE, mE, XE) {
      return new pE.b(`Segment ${EE} failed with ${mE}${null===XE?"":` (${XE})`}`, mE, XE)
    }

    function CE(EE) {
      if (EE < 200 || EE > 299) throw qE("POST", EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function IE(EE, mE) {
      if ((EE < 200 || EE > 299) && (!mE || 412 !== EE)) throw qE("PUT", EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function cE(EE) {
      var mE, XE;
      if (EE.ok) return null;
      let uE;
      try {
        uE = await EE.text()
      } catch (OE) {
        return console.warn("Session replay couldn't read storage's error answer", OE), null
      }
      return null !== (mE = null === (XE = /<Code>([^<]+)<\/Code>/.exec(uE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
    }
    class LE {
      constructor(EE) {
        var mE;
        let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = EE, this.deadline = void 0, this.relay = void 0, this.deadline = XE.deadline, this.relay = null !== (mE = XE.relay) && void 0 !== mE ? mE : null
      }
      requestPutUrl(EE) {
        return this.presign(EE)
      }
      requestPostTargets(EE) {
        return this.presign(EE)
      }
      async presign(EE) {
        const mE = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(EE),
          signal: this.signal(6e4)
        });
        if (!mE.ok) throw new pE.b(`Segment presign failed with ${mE.status}`, mE.status);
        return await mE.json()
      }
      async put(EE, mE, XE, OE) {
        const pE = await this.sendThroughRelay({
          method: "PUT",
          url: EE,
          ifNoneMatch: OE
        }, mE, XE);
        if (null !== pE) return void IE(pE, OE);
        const lE = {
            method: "PUT",
            headers: {
              "Content-Type": XE,
              ...OE ? {
                "If-None-Match": "*"
              } : {}
            },
            body: mE,
            signal: this.signal(UE(mE.byteLength))
          },
          DE = mE.byteLength <= uE.d ? await uE.g.fetch(EE, lE, mE.byteLength, XE) : await fetch(EE, lE);
        IE(DE.status, OE, await cE(DE))
      }
      async post(EE, mE, XE) {
        const OE = await this.sendThroughRelay({
          method: "POST",
          url: EE.url,
          fields: EE.fields
        }, mE, XE);
        if (null !== OE) return void CE(OE);
        const {
          form: pE,
          byteLength: lE
        } = DE(EE, mE, XE), qE = {
          method: "POST",
          body: pE,
          signal: this.signal(UE(lE))
        }, IE = lE <= uE.d ? await uE.g.fetch(EE.url, qE, lE, XE) : await fetch(EE.url, qE);
        CE(IE.status, await cE(IE))
      }
      async sendThroughRelay(EE, mE, XE) {
        return null === this.relay ? null : await this.relay.send(EE, mE, XE, this.signal(UE(mE.byteLength)), this.deadline)
      }
      signal(EE) {
        const mE = (0, OE.y)(EE);
        return void 0 === this.deadline ? mE : (0, OE.q)([this.deadline, mE])
      }
    }
    class ME {
      async requestPutUrl(EE) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(EE) {
        return {
          targets: Array.from({
            length: EE.parts.count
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
  42346: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(41081),
      OE = XE.n(uE);

    function pE() {
      return OE()('(()=>{var EE={13:(EE,mE,XE)=>{function uE(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function OE(EE){return EE instanceof Uint8Array&&(!uE()||!Buffer.isBuffer(EE))}function pE(EE){return EE instanceof ArrayBuffer}function lE(EE){return!!uE()&&Buffer.isBuffer(EE)}var UE=XE(19).d,DE=XE(23).b,qE="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";mE.e=function(EE){if(!OE(EE)&&!pE(EE)&&!lE(EE))throw new TypeError(qE);var mE=!1,XE=!1;OE(EE)?mE=!0:pE(EE)&&(XE=!0,EE=new Uint8Array(EE));var uE,UE,CE,IE=new DE(EE),cE=IE.maxCompressedLength();if(mE?(uE=new Uint8Array(cE),CE=IE.compressToBuffer(uE)):XE?(uE=new ArrayBuffer(cE),UE=new Uint8Array(uE),CE=IE.compressToBuffer(UE)):(uE=Buffer.alloc(cE),CE=IE.compressToBuffer(uE)),!uE.slice){var LE=new Uint8Array(Array.prototype.slice.call(uE,0,CE));if(mE)return LE;if(XE)return LE.buffer;throw new Error("Not implemented")}return uE.slice(0,CE)}},23:(EE,mE)=>{var XE=new Array(15);function uE(EE,mE){return 506832829*EE>>>mE}function OE(EE,mE){return EE[mE]+(EE[mE+1]<<8)+(EE[mE+2]<<16)+(EE[mE+3]<<24)}function pE(EE,mE,XE){return EE[mE]===EE[XE]&&EE[mE+1]===EE[XE+1]&&EE[mE+2]===EE[XE+2]&&EE[mE+3]===EE[XE+3]}function lE(EE,mE,XE,uE,OE){return XE<=60?(uE[OE]=XE-1<<2,OE+=1):XE<256?(uE[OE]=240,uE[OE+1]=XE-1,OE+=2):(uE[OE]=244,uE[OE+1]=XE-1&255,uE[OE+2]=XE-1>>>8,OE+=3),function(EE,mE,XE,uE,OE){var pE;for(pE=0;pE<OE;pE++)XE[uE+pE]=EE[mE+pE]}(EE,mE,uE,OE,XE),OE+XE}function UE(EE,mE,XE,uE){return uE<12&&XE<2048?(EE[mE]=1+(uE-4<<2)+(XE>>>8<<5),EE[mE+1]=255&XE,mE+2):(EE[mE]=2+(uE-1<<2),EE[mE+1]=255&XE,EE[mE+2]=XE>>>8,mE+3)}function DE(EE,mE,XE,uE){for(;uE>=68;)mE=UE(EE,mE,XE,64),uE-=64;return uE>64&&(mE=UE(EE,mE,XE,60),uE-=60),UE(EE,mE,XE,uE)}function qE(EE,mE,UE,qE,CE){for(var IE=1;1<<IE<=UE&&IE<=14;)IE+=1;var cE=32-(IE-=1);"undefined"===typeof XE[IE]&&(XE[IE]=new Uint16Array(1<<IE));var LE,ME=XE[IE];for(LE=0;LE<ME.length;LE++)ME[LE]=0;var eE,AE,PE,oE,JE,TE,yE,bE,HE,hE,jE=mE+UE,zE=mE,QE=mE,SE=!0;if(UE>=15)for(eE=jE-15,PE=uE(OE(EE,mE+=1),cE);SE;){TE=32,oE=mE;do{if(AE=PE,yE=TE>>>5,TE+=1,oE=(mE=oE)+yE,mE>eE){SE=!1;break}PE=uE(OE(EE,oE),cE),JE=zE+ME[AE],ME[AE]=mE-zE}while(!pE(EE,mE,JE));if(!SE)break;CE=lE(EE,QE,mE-QE,qE,CE);do{for(bE=mE,HE=4;mE+HE<jE&&EE[mE+HE]===EE[JE+HE];)HE+=1;if(mE+=HE,CE=DE(qE,CE,bE-JE,HE),QE=mE,mE>=eE){SE=!1;break}ME[uE(OE(EE,mE-1),cE)]=mE-1-zE,JE=zE+ME[hE=uE(OE(EE,mE),cE)],ME[hE]=mE-zE}while(pE(EE,mE,JE));if(!SE)break;PE=uE(OE(EE,mE+=1),cE)}return QE<jE&&(CE=lE(EE,QE,jE-QE,qE,CE)),CE}function CE(EE){this.array=EE}CE.prototype.maxCompressedLength=function(){var EE=this.array.length;return 32+EE+Math.floor(EE/6)},CE.prototype.compressToBuffer=function(EE){var mE,XE=this.array,uE=XE.length,OE=0,pE=0;for(pE=function(EE,mE,XE){do{mE[XE]=127&EE,(EE>>>=7)>0&&(mE[XE]+=128),XE+=1}while(EE>0);return XE}(uE,EE,pE);OE<uE;)pE=qE(XE,OE,mE=Math.min(uE-OE,65536),EE,pE),OE+=mE;return pE},mE.b=CE},19:(EE,mE)=>{var XE=[0,255,65535,16777215,4294967295];function uE(EE,mE,XE,uE,OE){var pE;for(pE=0;pE<OE;pE++)XE[uE+pE]=EE[mE+pE]}function OE(EE,mE,XE,uE){var OE;for(OE=0;OE<uE;OE++)EE[mE+OE]=EE[mE-XE+OE]}function pE(EE){this.array=EE,this.pos=0}pE.prototype.readUncompressedLength=function(){for(var EE,mE,XE=0,uE=0;uE<32&&this.pos<this.array.length;){if(EE=this.array[this.pos],this.pos+=1,(mE=127&EE)<<uE>>>uE!==mE)return-1;if(XE|=mE<<uE,EE<128)return XE;uE+=7}return-1},pE.prototype.uncompressToBuffer=function(EE){for(var mE,pE,lE,UE,DE=this.array,qE=DE.length,CE=this.pos,IE=0;CE<DE.length;)if(mE=DE[CE],CE+=1,0===(3&mE)){if((pE=1+(mE>>>2))>60){if(CE+3>=qE)return!1;lE=pE-60,pE=1+((pE=DE[CE]+(DE[CE+1]<<8)+(DE[CE+2]<<16)+(DE[CE+3]<<24))&XE[lE]),CE+=lE}if(CE+pE>qE)return!1;uE(DE,CE,EE,IE,pE),CE+=pE,IE+=pE}else{switch(3&mE){case 1:pE=4+(mE>>>2&7),UE=DE[CE]+(mE>>>5<<8),CE+=1;break;case 2:if(CE+1>=qE)return!1;pE=1+(mE>>>2),UE=DE[CE]+(DE[CE+1]<<8),CE+=2;break;case 3:if(CE+3>=qE)return!1;pE=1+(mE>>>2),UE=DE[CE]+(DE[CE+1]<<8)+(DE[CE+2]<<16)+(DE[CE+3]<<24),CE+=4}if(0===UE||UE>IE)return!1;OE(EE,IE,UE,pE),IE+=pE}return!0},mE.d=pE}},mE={};var XE=function XE(uE){var OE=mE[uE];if(void 0!==OE)return OE.exports;var pE=mE[uE]={exports:{}};return EE[uE](pE,pE.exports,XE),pE.exports}(13);function uE(EE){const mE=(new TextEncoder).encode(EE);return{bytes:(0,XE.e)(mE),inflatedBytes:mE.byteLength}}const OE=self;self.onmessage=EE=>{const{id:mE,text:XE}=EE.data,pE={id:mE,...uE(XE)};OE.postMessage(pE,[pE.bytes.buffer])}})();', "Worker", void 0, XE.p + "replayDomChunk.worker.7ee77479.worker.js")
    }
    class lE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = EE, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(EE) {
        return new Promise(((mE, XE) => {
          var uE;
          const OE = null !== (uE = this.worker) && void 0 !== uE ? uE : this.start();
          if (null === OE) return void XE(this.failure);
          const pE = this.nextId++;
          this.waiting.set(pE, {
            resolve: mE,
            reject: XE
          });
          const lE = {
            id: pE,
            text: EE
          };
          OE.postMessage(lE), this.watchdog ??= this.startWatchdog()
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
          this.worker = new pE
        } catch (EE) {
          return this.broke(`didn't start: ${String(EE)}`), null
        }
        return this.worker.onmessage = EE => {
          const {
            id: mE,
            bytes: XE,
            inflatedBytes: uE
          } = EE.data, OE = this.waiting.get(mE);
          this.waiting.delete(mE), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === OE || void 0 === OE || OE.resolve({
            bytes: XE,
            inflatedBytes: uE
          })
        }, this.worker.onerror = EE => {
          this.broke(EE.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const EE = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - EE > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(EE) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${EE}`), this.fail(new Error(`page recording worker failed: ${EE}`))
      }
      fail(EE) {
        var mE;
        this.failure ??= EE, this.stopWatchdog(), null === (mE = this.worker) || void 0 === mE || mE.terminate(), this.worker = null;
        for (const {
            reject: XE
          }
          of this.waiting.values()) XE(EE);
        this.waiting.clear()
      }
    }
  },
  42331: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(42333);

    function OE(EE) {
      const mE = (new TextEncoder).encode(EE);
      return {
        bytes: (0, uE.b)(mE),
        inflatedBytes: mE.byteLength
      }
    }
  },
  42353: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE
    });
    const uE = 20;
    let OE = Date.now() - performance.now();

    function pE() {
      const EE = performance.now(),
        mE = Date.now();
      return Math.abs(mE - (EE + OE)) > uE && (OE = mE - EE), EE + OE
    }
  },
  42357: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(42362),
      OE = XE(42370),
      pE = XE(1547);

    function lE() {
      return {
        segmentUploadUrl: `${pE.clientSideServerUrls.indexUrl}${uE.m}`,
        manifestUrl: `${pE.clientSideServerUrls.indexUrl}${uE.h}`,
        timeline: {
          url: `${pE.clientSideServerUrls.indexUrl}${OE.p}`,
          maxEvents: OE.f,
          maxBodyBytes: OE.c
        }
      }
    }
  },
  42376: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      g: () => lE,
      i: () => pE
    });
    var uE = XE(2269);
    const OE = 32768;

    function pE(EE) {
      return (new TextEncoder).encode(EE).byteLength
    }
    const lE = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(EE, mE, XE, OE, pE) {
        if (this.inFlightBytes + XE > 49152) return await fetch(EE, mE);
        this.inFlightBytes += XE, this.countLabel(OE, 1), null === pE || void 0 === pE || pE(!0);
        const lE = () => {
          this.inFlightBytes -= XE, this.countLabel(OE, -1)
        };
        let UE;
        try {
          UE = await fetch(EE, {
            ...mE,
            keepalive: !0
          })
        } catch (qE) {
          var DE;
          if (lE(), null !== (DE = mE.signal) && void 0 !== DE && DE.aborted || (0, uE.c)()) throw qE;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", qE), null === pE || void 0 === pE || pE(!1), await fetch(EE, mE)
        }
        return lE(), UE
      }
      isInFlight(EE) {
        var mE;
        return (null !== (mE = this.inFlightLabels.get(EE)) && void 0 !== mE ? mE : 0) > 0
      }
      sendBeacon(EE, mE) {
        const XE = pE(mE);
        return !(this.inFlightBytes + XE > 57344) && this.beaconSent(navigator.sendBeacon(EE, new Blob([mE], {
          type: "text/plain"
        })), XE)
      }
      sendUploadBeacon(EE, mE, XE) {
        return !(this.inFlightBytes + XE > 40960) && this.beaconSent(navigator.sendBeacon(EE, mE), XE)
      }
      countLabel(EE, mE) {
        var XE;
        void 0 !== EE && this.inFlightLabels.set(EE, (null !== (XE = this.inFlightLabels.get(EE)) && void 0 !== XE ? XE : 0) + mE)
      }
      beaconSent(EE, mE) {
        return EE && (this.inFlightBytes += mE, setTimeout((() => {
          this.inFlightBytes -= mE
        }), 1e4)), EE
      }
    }
  },
  42383: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    var uE = XE(42376),
      OE = XE(1562);
    const pE = 6e4;
    async function lE(EE, mE) {
      const XE = JSON.stringify(mE);
      try {
        const mE = await uE.g.fetch(EE, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: XE,
          signal: (0, OE.y)(pE)
        }, (0, uE.i)(XE));
        return await async function(EE) {
          if (!EE.ok) return 413 === EE.status ? "refused" : "retryLater";
          const mE = await EE.json();
          return "rejected" in mE ? (console.warn(`Session replay manifest refused: ${mE.reason}`), mE.retryable ? "retryLater" : "refused") : "uploaded"
        }(mE)
      } catch (lE) {
        return console.warn("Session replay manifest upload failed.", lE), "retryLater"
      }
    }
  },
  42391: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      e: () => DE
    });
    var uE = XE(42376);
    const OE = 16384,
      pE = 100,
      lE = (0, uE.i)(',"domSegments":[]');

    function UE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OE;
      const {
        domSegments: UE,
        ...DE
      } = EE.manifest, qE = () => ({
        ...EE,
        manifest: {
          ...DE,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), CE = (0, uE.i)(JSON.stringify(qE())), IE = [];
      let cE = {
          request: qE(),
          items: []
        },
        LE = CE;
      const ME = (EE, mE) => {
          var XE;
          return "domSegments" === mE ? null !== (XE = EE.manifest.domSegments) && void 0 !== XE ? XE : [] : "creatorGrants" === mE ? EE.creatorGrants : EE.manifest[mE]
        },
        eE = (EE, mE, XE) => XE + (EE.length > 0 ? 1 : "domSegments" === mE.list ? lE : 0);
      for (const OE of mE) {
        const EE = (0, uE.i)(JSON.stringify(OE.value));
        let mE = ME(cE.request, OE.list);
        cE.items.length > 0 && (LE + eE(mE, OE, EE) > XE || mE.length >= pE) && (IE.push(cE), cE = {
          request: qE(),
          items: []
        }, LE = CE, mE = ME(cE.request, OE.list)), LE += eE(mE, OE, EE), "domSegments" === OE.list && (cE.request.manifest.domSegments = mE), mE.push(OE.value), cE.items.push(OE)
      }
      return IE.push(cE), IE
    }

    function DE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
      return UE(EE, function(EE) {
        var mE;
        return [...EE.creatorGrants.map((EE => ({
          list: "creatorGrants",
          value: EE
        }))), ...EE.manifest.games.map((EE => ({
          list: "games",
          value: EE
        }))), ...EE.manifest.videoSegments.map((EE => ({
          list: "videoSegments",
          value: EE
        }))), ...EE.manifest.telemetrySegments.map((EE => ({
          list: "telemetrySegments",
          value: EE
        }))), ...(null !== (mE = EE.manifest.domSegments) && void 0 !== mE ? mE : []).map((EE => ({
          list: "domSegments",
          value: EE
        })))]
      }(EE), mE).map((EE => {
        let {
          request: mE
        } = EE;
        return mE
      }))
    }
  },
  42398: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => uE
    });
    class uE extends Error {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(EE), this.status = mE, this.storageCode = XE
      }
    }
  },
  42370: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      f: () => pE,
      j: () => lE,
      n: () => UE,
      p: () => uE
    });
    const uE = "/index/replay/timeline",
      OE = 102400,
      pE = 100,
      lE = 64,
      UE = 32768
  },
  42362: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => DE,
      h: () => OE,
      l: () => pE,
      m: () => uE,
      p: () => lE
    });
    const uE = "/index/replay/segment-upload-url",
      OE = "/index/replay/manifest";
    const pE = 65536;

    function lE(EE) {
      return {
        count: Math.ceil(EE.segmentDurationMs / EE.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * EE.bitrate / 8 * (EE.partDurationMs / 1e3)) + 32768
      }
    }
    const UE = 24576,
      DE = (Math.ceil(UE / 3), 432e5)
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);