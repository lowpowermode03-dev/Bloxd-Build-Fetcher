export const id = 334;
export const ids = [334];
export const modules = {
  43636: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm
    });
    var dm = Um(7933);
    const xm = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Am(mm) {
      return new Promise(((Hm, Um) => {
        mm.onsuccess = () => {
          Hm(mm.result)
        }, mm.onerror = () => {
          Um(mm.error)
        }
      }))
    }

    function Dm(mm) {
      return new Promise(((Hm, Um) => {
        mm.oncomplete = () => {
          Hm()
        }, mm.onerror = () => {
          Um(mm.error)
        }, mm.onabort = () => {
          var Hm;
          Um(null !== (Hm = mm.error) && void 0 !== Hm ? Hm : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Bm(mm) {
      return IDBKeyRange.bound([mm], [mm, []])
    }

    function Pm(mm, Hm) {
      return IDBKeyRange.bound([mm, Hm], [mm, Hm, []])
    }
    class Lm {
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
      putRecording(mm) {
        this.write(["recordings"], (Hm => {
          Hm.objectStore("recordings").put(mm)
        }))
      }
      putVideoSequence(mm, Hm, Um) {
        this.write(["recordings", "videoSequences"], (dm => {
          dm.objectStore("recordings").put(mm), dm.objectStore("videoSequences").put({
            recordingId: mm.recordingId,
            segmentId: Hm,
            sequence: Um
          })
        }))
      }
      appendVideo(mm, Hm) {
        this.write(["videoHeaders", "videoChunks"], (Um => {
          Um.objectStore("videoHeaders").put(mm);
          const dm = Um.objectStore("videoChunks");
          for (const mm of Hm) dm.put(mm)
        }))
      }
      putVideoProgress(mm, Hm) {
        this.write(["videoProgress", "videoChunks"], (Um => {
          if (Um.objectStore("videoProgress").put(mm), Hm > 0) {
            const {
              recordingId: dm,
              segmentId: xm
            } = mm;
            Um.objectStore("videoChunks").delete(IDBKeyRange.bound([dm, xm, 0], [dm, xm, Hm], !1, !0))
          }
        }))
      }
      removeVideoChunks(mm, Hm) {
        this.write(["videoChunks"], (Um => {
          Um.objectStore("videoChunks").delete(Pm(mm, Hm))
        }))
      }
      removeVideo(mm, Hm) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Um => {
          Um.objectStore("videoHeaders").delete([mm, Hm]), Um.objectStore("videoChunks").delete(Pm(mm, Hm)), Um.objectStore("videoSequences").delete([mm, Hm]), Um.objectStore("videoProgress").delete([mm, Hm])
        }))
      }
      putTelemetry(mm) {
        this.write(["telemetry"], (Hm => {
          Hm.objectStore("telemetry").put(mm)
        }))
      }
      removeTelemetry(mm, Hm) {
        this.write(["telemetry"], (Um => {
          Um.objectStore("telemetry").delete([mm, Hm])
        }))
      }
      putDom(mm) {
        this.write(["dom"], (Hm => {
          Hm.objectStore("dom").put(mm)
        }))
      }
      queueDom(mm, Hm, Um) {
        this.write(["recordings", "dom", "domTail"], (dm => {
          dm.objectStore("recordings").put(mm), dm.objectStore("dom").put(Hm), dm.objectStore("domTail").delete(Pm(Hm.recordingId, Um))
        }), (dm => {
          console.warn(`Session replay couldn't journal page recording chunk ${Hm.sequence}; a closing tab may lose it.`, dm), this.write(["recordings", "domTail"], (dm => {
            dm.objectStore("recordings").put(mm), dm.objectStore("domTail").delete(Pm(Hm.recordingId, Um))
          }))
        }))
      }
      putDomTail(mm) {
        this.tailRecordings.add(mm.recordingId), this.write(["domTail"], (Hm => {
          Hm.objectStore("domTail").put(mm)
        }))
      }
      removeDomTail(mm, Hm) {
        this.write(["domTail"], (Um => {
          Um.objectStore("domTail").delete(Pm(mm, Hm))
        }))
      }
      removeDom(mm, Hm) {
        this.write(["dom"], (Um => {
          Um.objectStore("dom").delete([mm, Hm])
        }))
      }
      putTimeline(mm) {
        this.write(["timeline"], (Hm => {
          Hm.objectStore("timeline").put(mm)
        }))
      }
      removeTimeline(mm, Hm) {
        0 !== Hm.length && this.write(["timeline"], (Um => {
          const dm = Um.objectStore("timeline");
          for (const xm of Hm) dm.delete([mm, xm])
        }))
      }
      async listRecordings() {
        const mm = await this.open();
        return await Am(mm.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(mm) {
        const Hm = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Um = Bm(mm.recordingId),
          dm = mm => Am(Hm.objectStore(mm).getAll(Um)),
          [xm, Dm, Pm, Lm, Fm, hm, bm, am] = await Promise.all([dm("videoHeaders"), dm("videoChunks"), dm("videoSequences"), dm("videoProgress"), dm("telemetry"), dm("dom"), dm("domTail"), dm("timeline")]);
        return {
          recording: mm,
          telemetry: Fm,
          dom: hm,
          domTails: bm,
          timeline: am,
          video: xm.map((mm => {
            var Hm, Um, dm;
            return {
              header: mm,
              sequence: null !== (Hm = null === (Um = Pm.find((Hm => Hm.segmentId === mm.segmentId))) || void 0 === Um ? void 0 : Um.sequence) && void 0 !== Hm ? Hm : null,
              progress: null !== (dm = Lm.find((Hm => Hm.segmentId === mm.segmentId))) && void 0 !== dm ? dm : null,
              chunks: Dm.filter((Hm => Hm.segmentId === mm.segmentId))
            }
          }))
        }
      }
      async deleteRecording(mm) {
        const Hm = (await this.open()).transaction([...xm], "readwrite");
        Hm.objectStore("recordings").delete(mm);
        for (const Um of xm.slice(1)) Hm.objectStore(Um).delete(Bm(mm));
        await Dm(Hm)
      }
      async forgetSent(mm, Hm) {
        const Um = (await this.open()).transaction([...xm], "readwrite"),
          {
            recordingId: dm
          } = mm;
        Um.objectStore("recordings").put(mm);
        for (const xm of Hm.videoSegmentIds) Um.objectStore("videoHeaders").delete([dm, xm]), Um.objectStore("videoChunks").delete(Pm(dm, xm)), Um.objectStore("videoSequences").delete([dm, xm]), Um.objectStore("videoProgress").delete([dm, xm]);
        for (const xm of Hm.telemetrySequences) Um.objectStore("telemetry").delete([dm, xm]);
        for (const xm of Hm.domSequences) Um.objectStore("dom").delete([dm, xm]);
        for (const xm of Hm.domTailChunks) Um.objectStore("domTail").delete(Pm(dm, xm));
        for (const xm of Hm.timelineUuids) Um.objectStore("timeline").delete([dm, xm]);
        await Dm(Um)
      }
      write(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm => {
          this.fail(mm)
        };
        if (this.failed) return;
        const dm = dm => {
          try {
            var xm;
            const Am = dm.transaction(mm, "readwrite");
            Hm(Am), null === (xm = Am.commit) || void 0 === xm || xm.call(Am), Dm(Am).catch(Um)
          } catch (Am) {
            Um(Am)
          }
        };
        null === this.db ? this.open().then(dm, (mm => {
          this.fail(mm)
        })) : dm(this.db)
      }
      fail(mm) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", mm), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const mm = mm => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", mm)
        };
        try {
          const Hm = this.db.transaction(["domTail"], "readwrite");
          for (const mm of this.tailRecordings) Hm.objectStore("domTail").delete(Bm(mm));
          Dm(Hm).catch(mm)
        } catch (Hm) {
          mm(Hm)
        }
      }
      open() {
        return this.opening ??= new Promise(((mm, Hm) => {
          const Um = indexedDB.open(dm.j, 5);
          Um.onupgradeneeded = mm => {
            const Hm = Um.result;
            mm.oldVersion < 1 && (Hm.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), Hm.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), Hm.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), Hm.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), Hm.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), mm.oldVersion < 2 && Hm.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), mm.oldVersion < 3 && Hm.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), mm.oldVersion < 4 && Hm.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), Hm.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let xm = !1;
          Um.onblocked = () => {
            xm = !0, Hm(new Error("An older tab holds the upload journal at an earlier version"))
          }, Um.onsuccess = () => {
            xm ? Um.result.close() : (this.db = Um.result, this.db.onversionchange = () => {
              var mm;
              this.dropTails(), null === (mm = this.db) || void 0 === mm || mm.close(), this.db = null, this.opening = null
            }, mm(Um.result))
          }, Um.onerror = () => {
            Hm(Um.error)
          }
        })), this.opening
      }
    }
  },
  43601: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Am,
      i: () => Bm
    });
    var dm = Um(43579);
    const xm = new TextEncoder;

    function Am(mm, Hm) {
      return new Blob([xm.encode(`${JSON.stringify(mm)}\n`), Hm], {
        type: "text/plain"
      })
    }
    class Dm {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = mm, this.relay = Hm, this.nowMs = Um, this.refused = !1, this.skipUntilMs = 0
      }
      async send(mm, Hm, Um, xm, Dm) {
        if (this.goesDirect(Hm, Um)) return null;
        const Bm = Am({
            token: this.token,
            contentType: Um,
            target: mm
          }, Hm),
          Pm = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Bm,
            signal: xm
          };
        let Lm;
        try {
          const mm = Hm.byteLength <= dm.c ? await dm.g.fetch(this.relay.url, Pm, Bm.size, Um) : await fetch(this.relay.url, Pm);
          if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
          if (Lm = await mm.json(), "refused" !== Lm.outcome && ("forwarded" !== Lm.outcome || !Number.isInteger(Lm.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Lm)}`)
        } catch (Fm) {
          if (!0 === (null === Dm || void 0 === Dm ? void 0 : Dm.aborted)) throw Fm;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Fm), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Lm.outcome ? (console.info(`Session replay's part joiner refused to relay (${Lm.reason}); uploading straight to storage.`), this.refused = !0, null) : Lm.status
      }
      beacon(mm, Hm, Um, dm) {
        if (this.goesDirect(Hm, Um)) return null;
        const xm = Am({
          token: this.token,
          contentType: Um,
          target: mm
        }, Hm);
        return dm.sendUploadBeacon(this.relay.url, xm, xm.size)
      }
      goesDirect(mm, Hm) {
        return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === Hm
      }
    }

    function Bm(mm) {
      return void 0 === (null === mm || void 0 === mm ? void 0 : mm.relay) ? null : new Dm(mm.token, mm.relay)
    }
    class Pm {
      constructor() {
        this.relays = new Map
      }
      for (mm) {
        let Hm = this.relays.get(mm.recordingId);
        return void 0 === Hm && (Hm = Bm(mm.partJoiner), this.relays.set(mm.recordingId, Hm)), Hm
      }
    }
  },
  43614: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => km,
      g: () => am,
      j: () => Pm
    });
    var dm = Um(43579),
      xm = Um(1493),
      Am = Um(43607);
    const Dm = 1024;

    function Bm(mm) {
      return 6e4 + Math.ceil(mm / 16384 * 1e3)
    }

    function Pm(mm, Hm, Um) {
      const xm = new FormData;
      let Am = Hm.byteLength + Dm;
      for (const [Dm, Bm] of Object.entries(mm.fields)) xm.append(Dm, Bm), Am += (0, dm.j)(Dm) + (0, dm.j)(Bm);
      return xm.append("file", new Blob([Hm], {
        type: Um
      })), {
        form: xm,
        byteLength: Am
      }
    }

    function Lm(mm, Hm, Um) {
      return new Am.b(`Segment ${mm} failed with ${Hm}${null===Um?"":` (${Um})`}`, Hm, Um)
    }

    function Fm(mm) {
      if (mm < 200 || mm > 299) throw Lm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function hm(mm, Hm) {
      if ((mm < 200 || mm > 299) && (!Hm || 412 !== mm)) throw Lm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function bm(mm) {
      var Hm, Um;
      if (mm.ok) return null;
      let dm;
      try {
        dm = await mm.text()
      } catch (xm) {
        return console.warn("Session replay couldn't read storage's error answer", xm), null
      }
      return null !== (Hm = null === (Um = /<Code>([^<]+)<\/Code>/.exec(dm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
    }
    class am {
      constructor(mm) {
        var Hm;
        let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Um.deadline, this.relay = null !== (Hm = Um.relay) && void 0 !== Hm ? Hm : null
      }
      requestPutUrl(mm) {
        return this.presign(mm)
      }
      requestPostTargets(mm) {
        return this.presign(mm)
      }
      async presign(mm) {
        const Hm = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(mm),
          signal: this.signal(6e4)
        });
        if (!Hm.ok) throw new Am.b(`Segment presign failed with ${Hm.status}`, Hm.status);
        return await Hm.json()
      }
      async put(mm, Hm, Um, xm) {
        const Am = await this.sendThroughRelay({
          method: "PUT",
          url: mm,
          ifNoneMatch: xm
        }, Hm, Um);
        if (null !== Am) return void hm(Am, xm);
        const Dm = {
            method: "PUT",
            headers: {
              "Content-Type": Um,
              ...xm ? {
                "If-None-Match": "*"
              } : {}
            },
            body: Hm,
            signal: this.signal(Bm(Hm.byteLength))
          },
          Pm = Hm.byteLength <= dm.c ? await dm.g.fetch(mm, Dm, Hm.byteLength, Um) : await fetch(mm, Dm);
        hm(Pm.status, xm, await bm(Pm))
      }
      async post(mm, Hm, Um) {
        const xm = await this.sendThroughRelay({
          method: "POST",
          url: mm.url,
          fields: mm.fields
        }, Hm, Um);
        if (null !== xm) return void Fm(xm);
        const {
          form: Am,
          byteLength: Dm
        } = Pm(mm, Hm, Um), Lm = {
          method: "POST",
          body: Am,
          signal: this.signal(Bm(Dm))
        }, hm = Dm <= dm.c ? await dm.g.fetch(mm.url, Lm, Dm, Um) : await fetch(mm.url, Lm);
        Fm(hm.status, await bm(hm))
      }
      async sendThroughRelay(mm, Hm, Um) {
        return null === this.relay ? null : await this.relay.send(mm, Hm, Um, this.signal(Bm(Hm.byteLength)), this.deadline)
      }
      signal(mm) {
        const Hm = (0, xm.D)(mm);
        return void 0 === this.deadline ? Hm : (0, xm.p)([this.deadline, Hm])
      }
    }
    class km {
      async requestPutUrl(mm) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(mm) {
        return {
          targets: Array.from({
            length: mm.parts.count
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
  43550: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(42325),
      xm = Um.n(dm);

    function Am() {
      return xm()('(()=>{var mm={14:(mm,Hm,Um)=>{function dm(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function xm(mm){return mm instanceof Uint8Array&&(!dm()||!Buffer.isBuffer(mm))}function Am(mm){return mm instanceof ArrayBuffer}function Dm(mm){return!!dm()&&Buffer.isBuffer(mm)}var Bm=Um(17).b,Pm=Um(24).c,Lm="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";Hm.d=function(mm){if(!xm(mm)&&!Am(mm)&&!Dm(mm))throw new TypeError(Lm);var Hm=!1,Um=!1;xm(mm)?Hm=!0:Am(mm)&&(Um=!0,mm=new Uint8Array(mm));var dm,Bm,Fm,hm=new Pm(mm),bm=hm.maxCompressedLength();if(Hm?(dm=new Uint8Array(bm),Fm=hm.compressToBuffer(dm)):Um?(dm=new ArrayBuffer(bm),Bm=new Uint8Array(dm),Fm=hm.compressToBuffer(Bm)):(dm=Buffer.alloc(bm),Fm=hm.compressToBuffer(dm)),!dm.slice){var am=new Uint8Array(Array.prototype.slice.call(dm,0,Fm));if(Hm)return am;if(Um)return am.buffer;throw new Error("Not implemented")}return dm.slice(0,Fm)}},24:(mm,Hm)=>{var Um=new Array(15);function dm(mm,Hm){return 506832829*mm>>>Hm}function xm(mm,Hm){return mm[Hm]+(mm[Hm+1]<<8)+(mm[Hm+2]<<16)+(mm[Hm+3]<<24)}function Am(mm,Hm,Um){return mm[Hm]===mm[Um]&&mm[Hm+1]===mm[Um+1]&&mm[Hm+2]===mm[Um+2]&&mm[Hm+3]===mm[Um+3]}function Dm(mm,Hm,Um,dm,xm){return Um<=60?(dm[xm]=Um-1<<2,xm+=1):Um<256?(dm[xm]=240,dm[xm+1]=Um-1,xm+=2):(dm[xm]=244,dm[xm+1]=Um-1&255,dm[xm+2]=Um-1>>>8,xm+=3),function(mm,Hm,Um,dm,xm){var Am;for(Am=0;Am<xm;Am++)Um[dm+Am]=mm[Hm+Am]}(mm,Hm,dm,xm,Um),xm+Um}function Bm(mm,Hm,Um,dm){return dm<12&&Um<2048?(mm[Hm]=1+(dm-4<<2)+(Um>>>8<<5),mm[Hm+1]=255&Um,Hm+2):(mm[Hm]=2+(dm-1<<2),mm[Hm+1]=255&Um,mm[Hm+2]=Um>>>8,Hm+3)}function Pm(mm,Hm,Um,dm){for(;dm>=68;)Hm=Bm(mm,Hm,Um,64),dm-=64;return dm>64&&(Hm=Bm(mm,Hm,Um,60),dm-=60),Bm(mm,Hm,Um,dm)}function Lm(mm,Hm,Bm,Lm,Fm){for(var hm=1;1<<hm<=Bm&&hm<=14;)hm+=1;var bm=32-(hm-=1);"undefined"===typeof Um[hm]&&(Um[hm]=new Uint16Array(1<<hm));var am,km=Um[hm];for(am=0;am<km.length;am++)km[am]=0;var Rm,lm,Im,Nm,sm,pm,Mm,Km,Qm,qm,cm=Hm+Bm,Xm=Hm,tm=Hm,jm=!0;if(Bm>=15)for(Rm=cm-15,Im=dm(xm(mm,Hm+=1),bm);jm;){pm=32,Nm=Hm;do{if(lm=Im,Mm=pm>>>5,pm+=1,Nm=(Hm=Nm)+Mm,Hm>Rm){jm=!1;break}Im=dm(xm(mm,Nm),bm),sm=Xm+km[lm],km[lm]=Hm-Xm}while(!Am(mm,Hm,sm));if(!jm)break;Fm=Dm(mm,tm,Hm-tm,Lm,Fm);do{for(Km=Hm,Qm=4;Hm+Qm<cm&&mm[Hm+Qm]===mm[sm+Qm];)Qm+=1;if(Hm+=Qm,Fm=Pm(Lm,Fm,Km-sm,Qm),tm=Hm,Hm>=Rm){jm=!1;break}km[dm(xm(mm,Hm-1),bm)]=Hm-1-Xm,sm=Xm+km[qm=dm(xm(mm,Hm),bm)],km[qm]=Hm-Xm}while(Am(mm,Hm,sm));if(!jm)break;Im=dm(xm(mm,Hm+=1),bm)}return tm<cm&&(Fm=Dm(mm,tm,cm-tm,Lm,Fm)),Fm}function Fm(mm){this.array=mm}Fm.prototype.maxCompressedLength=function(){var mm=this.array.length;return 32+mm+Math.floor(mm/6)},Fm.prototype.compressToBuffer=function(mm){var Hm,Um=this.array,dm=Um.length,xm=0,Am=0;for(Am=function(mm,Hm,Um){do{Hm[Um]=127&mm,(mm>>>=7)>0&&(Hm[Um]+=128),Um+=1}while(mm>0);return Um}(dm,mm,Am);xm<dm;)Am=Lm(Um,xm,Hm=Math.min(dm-xm,65536),mm,Am),xm+=Hm;return Am},Hm.c=Fm},17:(mm,Hm)=>{var Um=[0,255,65535,16777215,4294967295];function dm(mm,Hm,Um,dm,xm){var Am;for(Am=0;Am<xm;Am++)Um[dm+Am]=mm[Hm+Am]}function xm(mm,Hm,Um,dm){var xm;for(xm=0;xm<dm;xm++)mm[Hm+xm]=mm[Hm-Um+xm]}function Am(mm){this.array=mm,this.pos=0}Am.prototype.readUncompressedLength=function(){for(var mm,Hm,Um=0,dm=0;dm<32&&this.pos<this.array.length;){if(mm=this.array[this.pos],this.pos+=1,(Hm=127&mm)<<dm>>>dm!==Hm)return-1;if(Um|=Hm<<dm,mm<128)return Um;dm+=7}return-1},Am.prototype.uncompressToBuffer=function(mm){for(var Hm,Am,Dm,Bm,Pm=this.array,Lm=Pm.length,Fm=this.pos,hm=0;Fm<Pm.length;)if(Hm=Pm[Fm],Fm+=1,0===(3&Hm)){if((Am=1+(Hm>>>2))>60){if(Fm+3>=Lm)return!1;Dm=Am-60,Am=1+((Am=Pm[Fm]+(Pm[Fm+1]<<8)+(Pm[Fm+2]<<16)+(Pm[Fm+3]<<24))&Um[Dm]),Fm+=Dm}if(Fm+Am>Lm)return!1;dm(Pm,Fm,mm,hm,Am),Fm+=Am,hm+=Am}else{switch(3&Hm){case 1:Am=4+(Hm>>>2&7),Bm=Pm[Fm]+(Hm>>>5<<8),Fm+=1;break;case 2:if(Fm+1>=Lm)return!1;Am=1+(Hm>>>2),Bm=Pm[Fm]+(Pm[Fm+1]<<8),Fm+=2;break;case 3:if(Fm+3>=Lm)return!1;Am=1+(Hm>>>2),Bm=Pm[Fm]+(Pm[Fm+1]<<8)+(Pm[Fm+2]<<16)+(Pm[Fm+3]<<24),Fm+=4}if(0===Bm||Bm>hm)return!1;xm(mm,hm,Bm,Am),hm+=Am}return!0},Hm.b=Am}},Hm={};var Um=function Um(dm){var xm=Hm[dm];if(void 0!==xm)return xm.exports;var Am=Hm[dm]={exports:{}};return mm[dm](Am,Am.exports,Um),Am.exports}(14);function dm(mm){const Hm=(new TextEncoder).encode(mm);return{bytes:(0,Um.d)(Hm),inflatedBytes:Hm.byteLength}}const xm=self;self.onmessage=mm=>{const{id:Hm,text:Um}=mm.data,Am={id:Hm,...dm(Um)};xm.postMessage(Am,[Am.bytes.buffer])}})();', "Worker", void 0, Um.p + "replayDomChunk.worker.6641828c.worker.js")
    }
    class Dm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = mm, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(mm) {
        return new Promise(((Hm, Um) => {
          var dm;
          const xm = null !== (dm = this.worker) && void 0 !== dm ? dm : this.start();
          if (null === xm) return void Um(this.failure);
          const Am = this.nextId++;
          this.waiting.set(Am, {
            resolve: Hm,
            reject: Um
          });
          const Dm = {
            id: Am,
            text: mm
          };
          xm.postMessage(Dm), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Am
        } catch (mm) {
          return this.broke(`didn't start: ${String(mm)}`), null
        }
        return this.worker.onmessage = mm => {
          const {
            id: Hm,
            bytes: Um,
            inflatedBytes: dm
          } = mm.data, xm = this.waiting.get(Hm);
          this.waiting.delete(Hm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === xm || void 0 === xm || xm.resolve({
            bytes: Um,
            inflatedBytes: dm
          })
        }, this.worker.onerror = mm => {
          this.broke(mm.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const mm = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - mm > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(mm) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${mm}`), this.fail(new Error(`page recording worker failed: ${mm}`))
      }
      fail(mm) {
        var Hm;
        this.failure ??= mm, this.stopWatchdog(), null === (Hm = this.worker) || void 0 === Hm || Hm.terminate(), this.worker = null;
        for (const {
            reject: Um
          }
          of this.waiting.values()) Um(mm);
        this.waiting.clear()
      }
    }
  },
  43523: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(43530);

    function xm(mm) {
      const Hm = (new TextEncoder).encode(mm);
      return {
        bytes: (0, dm.e)(Hm),
        inflatedBytes: Hm.byteLength
      }
    }
  },
  43554: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    const dm = 20;
    let xm = Date.now() - performance.now();

    function Am() {
      const mm = performance.now(),
        Hm = Date.now();
      return Math.abs(Hm - (mm + xm)) > dm && (xm = Hm - mm), mm + xm
    }
  },
  43560: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(43566),
      xm = Um(43575),
      Am = Um(1478);

    function Dm() {
      return {
        segmentUploadUrl: `${Am.clientSideServerUrls.indexUrl}${dm.r}`,
        manifestUrl: `${Am.clientSideServerUrls.indexUrl}${dm.j}`,
        timeline: {
          url: `${Am.clientSideServerUrls.indexUrl}${xm.l}`,
          maxEvents: xm.e,
          maxBodyBytes: xm.d
        }
      }
    }
  },
  43579: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm,
      g: () => Dm,
      j: () => Am
    });
    var dm = Um(2263);
    const xm = 32768;

    function Am(mm) {
      return (new TextEncoder).encode(mm).byteLength
    }
    const Dm = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(mm, Hm, Um, xm, Am) {
        if (this.inFlightBytes + Um > 49152) return await fetch(mm, Hm);
        this.inFlightBytes += Um, this.countLabel(xm, 1), null === Am || void 0 === Am || Am(!0);
        const Dm = () => {
          this.inFlightBytes -= Um, this.countLabel(xm, -1)
        };
        let Bm;
        try {
          Bm = await fetch(mm, {
            ...Hm,
            keepalive: !0
          })
        } catch (Lm) {
          var Pm;
          if (Dm(), null !== (Pm = Hm.signal) && void 0 !== Pm && Pm.aborted || (0, dm.d)()) throw Lm;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Lm), null === Am || void 0 === Am || Am(!1), await fetch(mm, Hm)
        }
        return Dm(), Bm
      }
      isInFlight(mm) {
        var Hm;
        return (null !== (Hm = this.inFlightLabels.get(mm)) && void 0 !== Hm ? Hm : 0) > 0
      }
      sendBeacon(mm, Hm) {
        const Um = Am(Hm);
        return !(this.inFlightBytes + Um > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([Hm], {
          type: "text/plain"
        })), Um)
      }
      sendUploadBeacon(mm, Hm, Um) {
        return !(this.inFlightBytes + Um > 40960) && this.beaconSent(navigator.sendBeacon(mm, Hm), Um)
      }
      countLabel(mm, Hm) {
        var Um;
        void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Um = this.inFlightLabels.get(mm)) && void 0 !== Um ? Um : 0) + Hm)
      }
      beaconSent(mm, Hm) {
        return mm && (this.inFlightBytes += Hm, setTimeout((() => {
          this.inFlightBytes -= Hm
        }), 1e4)), mm
      }
    }
  },
  43587: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(43579),
      xm = Um(1493);
    const Am = 6e4;
    async function Dm(mm, Hm) {
      const Um = JSON.stringify(Hm);
      try {
        const Hm = await dm.g.fetch(mm, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Um,
          signal: (0, xm.D)(Am)
        }, (0, dm.j)(Um));
        return await async function(mm) {
          if (!mm.ok) return 413 === mm.status ? "refused" : "retryLater";
          const Hm = await mm.json();
          return "rejected" in Hm ? (console.warn(`Session replay manifest refused: ${Hm.reason}`), Hm.retryable ? "retryLater" : "refused") : "uploaded"
        }(Hm)
      } catch (Dm) {
        return console.warn("Session replay manifest upload failed.", Dm), "retryLater"
      }
    }
  },
  43594: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      f: () => Pm
    });
    var dm = Um(43579);
    const xm = 16384,
      Am = 100,
      Dm = (0, dm.j)(',"domSegments":[]');

    function Bm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm;
      const {
        domSegments: Bm,
        ...Pm
      } = mm.manifest, Lm = () => ({
        ...mm,
        manifest: {
          ...Pm,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Fm = (0, dm.j)(JSON.stringify(Lm())), hm = [];
      let bm = {
          request: Lm(),
          items: []
        },
        am = Fm;
      const km = (mm, Hm) => {
          var Um;
          return "domSegments" === Hm ? null !== (Um = mm.manifest.domSegments) && void 0 !== Um ? Um : [] : "creatorGrants" === Hm ? mm.creatorGrants : mm.manifest[Hm]
        },
        Rm = (mm, Hm, Um) => Um + (mm.length > 0 ? 1 : "domSegments" === Hm.list ? Dm : 0);
      for (const xm of Hm) {
        const mm = (0, dm.j)(JSON.stringify(xm.value));
        let Hm = km(bm.request, xm.list);
        bm.items.length > 0 && (am + Rm(Hm, xm, mm) > Um || Hm.length >= Am) && (hm.push(bm), bm = {
          request: Lm(),
          items: []
        }, am = Fm, Hm = km(bm.request, xm.list)), am += Rm(Hm, xm, mm), "domSegments" === xm.list && (bm.request.manifest.domSegments = Hm), Hm.push(xm.value), bm.items.push(xm)
      }
      return hm.push(bm), hm
    }

    function Pm(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm;
      return Bm(mm, function(mm) {
        var Hm;
        return [...mm.creatorGrants.map((mm => ({
          list: "creatorGrants",
          value: mm
        }))), ...mm.manifest.games.map((mm => ({
          list: "games",
          value: mm
        }))), ...mm.manifest.videoSegments.map((mm => ({
          list: "videoSegments",
          value: mm
        }))), ...mm.manifest.telemetrySegments.map((mm => ({
          list: "telemetrySegments",
          value: mm
        }))), ...(null !== (Hm = mm.manifest.domSegments) && void 0 !== Hm ? Hm : []).map((mm => ({
          list: "domSegments",
          value: mm
        })))]
      }(mm), Hm).map((mm => {
        let {
          request: Hm
        } = mm;
        return Hm
      }))
    }
  },
  43607: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    class dm extends Error {
      constructor(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(mm), this.status = Hm, this.storageCode = Um
      }
    }
  },
  43575: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      e: () => Am,
      g: () => Dm,
      j: () => Bm,
      l: () => dm
    });
    const dm = "/index/replay/timeline",
      xm = 102400,
      Am = 100,
      Dm = 64,
      Bm = 32768
  },
  43566: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      g: () => Pm,
      j: () => xm,
      n: () => Am,
      r: () => dm,
      t: () => Dm
    });
    const dm = "/index/replay/segment-upload-url",
      xm = "/index/replay/manifest";
    const Am = 65536;

    function Dm(mm) {
      return {
        count: Math.ceil(mm.segmentDurationMs / mm.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * mm.bitrate / 8 * (mm.partDurationMs / 1e3)) + 32768
      }
    }
    const Bm = 24576,
      Pm = (Math.ceil(Bm / 3), 432e5)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);