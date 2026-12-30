export const id = 336;
export const ids = [336];
export const modules = {
  43276: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm
    });
    var am = Qm(7934);
    const Xm = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Om(mm) {
      return new Promise(((xm, Qm) => {
        mm.onsuccess = () => {
          xm(mm.result)
        }, mm.onerror = () => {
          Qm(mm.error)
        }
      }))
    }

    function nm(mm) {
      return new Promise(((xm, Qm) => {
        mm.oncomplete = () => {
          xm()
        }, mm.onerror = () => {
          Qm(mm.error)
        }, mm.onabort = () => {
          var xm;
          Qm(null !== (xm = mm.error) && void 0 !== xm ? xm : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function gm(mm) {
      return IDBKeyRange.bound([mm], [mm, []])
    }

    function Ym(mm, xm) {
      return IDBKeyRange.bound([mm, xm], [mm, xm, []])
    }
    class cm {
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
        this.write(["recordings"], (xm => {
          xm.objectStore("recordings").put(mm)
        }))
      }
      putVideoSequence(mm, xm, Qm) {
        this.write(["recordings", "videoSequences"], (am => {
          am.objectStore("recordings").put(mm), am.objectStore("videoSequences").put({
            recordingId: mm.recordingId,
            segmentId: xm,
            sequence: Qm
          })
        }))
      }
      appendVideo(mm, xm) {
        this.write(["videoHeaders", "videoChunks"], (Qm => {
          Qm.objectStore("videoHeaders").put(mm);
          const am = Qm.objectStore("videoChunks");
          for (const mm of xm) am.put(mm)
        }))
      }
      putVideoProgress(mm, xm) {
        this.write(["videoProgress", "videoChunks"], (Qm => {
          if (Qm.objectStore("videoProgress").put(mm), xm > 0) {
            const {
              recordingId: am,
              segmentId: Xm
            } = mm;
            Qm.objectStore("videoChunks").delete(IDBKeyRange.bound([am, Xm, 0], [am, Xm, xm], !1, !0))
          }
        }))
      }
      removeVideoChunks(mm, xm) {
        this.write(["videoChunks"], (Qm => {
          Qm.objectStore("videoChunks").delete(Ym(mm, xm))
        }))
      }
      removeVideo(mm, xm) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Qm => {
          Qm.objectStore("videoHeaders").delete([mm, xm]), Qm.objectStore("videoChunks").delete(Ym(mm, xm)), Qm.objectStore("videoSequences").delete([mm, xm]), Qm.objectStore("videoProgress").delete([mm, xm])
        }))
      }
      putTelemetry(mm) {
        this.write(["telemetry"], (xm => {
          xm.objectStore("telemetry").put(mm)
        }))
      }
      removeTelemetry(mm, xm) {
        this.write(["telemetry"], (Qm => {
          Qm.objectStore("telemetry").delete([mm, xm])
        }))
      }
      putDom(mm) {
        this.write(["dom"], (xm => {
          xm.objectStore("dom").put(mm)
        }))
      }
      queueDom(mm, xm, Qm) {
        this.write(["recordings", "dom", "domTail"], (am => {
          am.objectStore("recordings").put(mm), am.objectStore("dom").put(xm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
        }), (am => {
          console.warn(`Session replay couldn't journal page recording chunk ${xm.sequence}; a closing tab may lose it.`, am), this.write(["recordings", "domTail"], (am => {
            am.objectStore("recordings").put(mm), am.objectStore("domTail").delete(Ym(xm.recordingId, Qm))
          }))
        }))
      }
      putDomTail(mm) {
        this.tailRecordings.add(mm.recordingId), this.write(["domTail"], (xm => {
          xm.objectStore("domTail").put(mm)
        }))
      }
      removeDomTail(mm, xm) {
        this.write(["domTail"], (Qm => {
          Qm.objectStore("domTail").delete(Ym(mm, xm))
        }))
      }
      removeDom(mm, xm) {
        this.write(["dom"], (Qm => {
          Qm.objectStore("dom").delete([mm, xm])
        }))
      }
      putTimeline(mm) {
        this.write(["timeline"], (xm => {
          xm.objectStore("timeline").put(mm)
        }))
      }
      removeTimeline(mm, xm) {
        0 !== xm.length && this.write(["timeline"], (Qm => {
          const am = Qm.objectStore("timeline");
          for (const Xm of xm) am.delete([mm, Xm])
        }))
      }
      async listRecordings() {
        const mm = await this.open();
        return await Om(mm.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(mm) {
        const xm = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Qm = gm(mm.recordingId),
          am = mm => Om(xm.objectStore(mm).getAll(Qm)),
          [Xm, nm, Ym, cm, Km, ym, em, Fm] = await Promise.all([am("videoHeaders"), am("videoChunks"), am("videoSequences"), am("videoProgress"), am("telemetry"), am("dom"), am("domTail"), am("timeline")]);
        return {
          recording: mm,
          telemetry: Km,
          dom: ym,
          domTails: em,
          timeline: Fm,
          video: Xm.map((mm => {
            var xm, Qm, am;
            return {
              header: mm,
              sequence: null !== (xm = null === (Qm = Ym.find((xm => xm.segmentId === mm.segmentId))) || void 0 === Qm ? void 0 : Qm.sequence) && void 0 !== xm ? xm : null,
              progress: null !== (am = cm.find((xm => xm.segmentId === mm.segmentId))) && void 0 !== am ? am : null,
              chunks: nm.filter((xm => xm.segmentId === mm.segmentId))
            }
          }))
        }
      }
      async deleteRecording(mm) {
        const xm = (await this.open()).transaction([...Xm], "readwrite");
        xm.objectStore("recordings").delete(mm);
        for (const Qm of Xm.slice(1)) xm.objectStore(Qm).delete(gm(mm));
        await nm(xm)
      }
      async forgetSent(mm, xm) {
        const Qm = (await this.open()).transaction([...Xm], "readwrite"),
          {
            recordingId: am
          } = mm;
        Qm.objectStore("recordings").put(mm);
        for (const Xm of xm.videoSegmentIds) Qm.objectStore("videoHeaders").delete([am, Xm]), Qm.objectStore("videoChunks").delete(Ym(am, Xm)), Qm.objectStore("videoSequences").delete([am, Xm]), Qm.objectStore("videoProgress").delete([am, Xm]);
        for (const Xm of xm.telemetrySequences) Qm.objectStore("telemetry").delete([am, Xm]);
        for (const Xm of xm.domSequences) Qm.objectStore("dom").delete([am, Xm]);
        for (const Xm of xm.domTailChunks) Qm.objectStore("domTail").delete(Ym(am, Xm));
        for (const Xm of xm.timelineUuids) Qm.objectStore("timeline").delete([am, Xm]);
        await nm(Qm)
      }
      write(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mm => {
          this.fail(mm)
        };
        if (this.failed) return;
        const am = am => {
          try {
            var Xm;
            const Om = am.transaction(mm, "readwrite");
            xm(Om), null === (Xm = Om.commit) || void 0 === Xm || Xm.call(Om), nm(Om).catch(Qm)
          } catch (Om) {
            Qm(Om)
          }
        };
        null === this.db ? this.open().then(am, (mm => {
          this.fail(mm)
        })) : am(this.db)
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
          const xm = this.db.transaction(["domTail"], "readwrite");
          for (const mm of this.tailRecordings) xm.objectStore("domTail").delete(gm(mm));
          nm(xm).catch(mm)
        } catch (xm) {
          mm(xm)
        }
      }
      open() {
        return this.opening ??= new Promise(((mm, xm) => {
          const Qm = indexedDB.open(am.k, 5);
          Qm.onupgradeneeded = mm => {
            const xm = Qm.result;
            mm.oldVersion < 1 && (xm.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), xm.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), xm.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), xm.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), xm.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), mm.oldVersion < 2 && xm.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), mm.oldVersion < 3 && xm.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), mm.oldVersion < 4 && xm.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), xm.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Xm = !1;
          Qm.onblocked = () => {
            Xm = !0, xm(new Error("An older tab holds the upload journal at an earlier version"))
          }, Qm.onsuccess = () => {
            Xm ? Qm.result.close() : (this.db = Qm.result, this.db.onversionchange = () => {
              var mm;
              this.dropTails(), null === (mm = this.db) || void 0 === mm || mm.close(), this.db = null, this.opening = null
            }, mm(Qm.result))
          }, Qm.onerror = () => {
            xm(Qm.error)
          }
        })), this.opening
      }
    }
  },
  43246: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      e: () => Om,
      h: () => gm
    });
    var am = Qm(43233);
    const Xm = new TextEncoder;

    function Om(mm, xm) {
      return new Blob([Xm.encode(`${JSON.stringify(mm)}\n`), xm], {
        type: "text/plain"
      })
    }
    class nm {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = mm, this.relay = xm, this.nowMs = Qm, this.refused = !1, this.skipUntilMs = 0
      }
      async send(mm, xm, Qm, Xm, nm) {
        if (this.goesDirect(xm, Qm)) return null;
        const gm = Om({
            token: this.token,
            contentType: Qm,
            target: mm
          }, xm),
          Ym = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: gm,
            signal: Xm
          };
        let cm;
        try {
          const mm = xm.byteLength <= am.e ? await am.g.fetch(this.relay.url, Ym, gm.size, Qm) : await fetch(this.relay.url, Ym);
          if (!mm.ok) throw new Error(`HTTP ${mm.status}`);
          if (cm = await mm.json(), "refused" !== cm.outcome && ("forwarded" !== cm.outcome || !Number.isInteger(cm.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(cm)}`)
        } catch (Km) {
          if (!0 === (null === nm || void 0 === nm ? void 0 : nm.aborted)) throw Km;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Km), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === cm.outcome ? (console.info(`Session replay's part joiner refused to relay (${cm.reason}); uploading straight to storage.`), this.refused = !0, null) : cm.status
      }
      beacon(mm, xm, Qm, am) {
        if (this.goesDirect(xm, Qm)) return null;
        const Xm = Om({
          token: this.token,
          contentType: Qm,
          target: mm
        }, xm);
        return am.sendUploadBeacon(this.relay.url, Xm, Xm.size)
      }
      goesDirect(mm, xm) {
        return this.refused || this.nowMs() < this.skipUntilMs || mm.byteLength > this.relay.maxBytes || "video/mp4" === xm
      }
    }

    function gm(mm) {
      return void 0 === (null === mm || void 0 === mm ? void 0 : mm.relay) ? null : new nm(mm.token, mm.relay)
    }
    class Ym {
      constructor() {
        this.relays = new Map
      }
      for (mm) {
        let xm = this.relays.get(mm.recordingId);
        return void 0 === xm && (xm = gm(mm.partJoiner), this.relays.set(mm.recordingId, xm)), xm
      }
    }
  },
  43252: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => bm,
      f: () => Fm,
      g: () => Ym
    });
    var am = Qm(43233),
      Xm = Qm(1493),
      Om = Qm(43249);
    const nm = 1024;

    function gm(mm) {
      return 6e4 + Math.ceil(mm / 16384 * 1e3)
    }

    function Ym(mm, xm, Qm) {
      const Xm = new FormData;
      let Om = xm.byteLength + nm;
      for (const [nm, gm] of Object.entries(mm.fields)) Xm.append(nm, gm), Om += (0, am.i)(nm) + (0, am.i)(gm);
      return Xm.append("file", new Blob([xm], {
        type: Qm
      })), {
        form: Xm,
        byteLength: Om
      }
    }

    function cm(mm, xm, Qm) {
      return new Om.b(`Segment ${mm} failed with ${xm}${null===Qm?"":` (${Qm})`}`, xm, Qm)
    }

    function Km(mm) {
      if (mm < 200 || mm > 299) throw cm("POST", mm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function ym(mm, xm) {
      if ((mm < 200 || mm > 299) && (!xm || 412 !== mm)) throw cm("PUT", mm, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function em(mm) {
      var xm, Qm;
      if (mm.ok) return null;
      let am;
      try {
        am = await mm.text()
      } catch (Xm) {
        return console.warn("Session replay couldn't read storage's error answer", Xm), null
      }
      return null !== (xm = null === (Qm = /<Code>([^<]+)<\/Code>/.exec(am)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : null
    }
    class Fm {
      constructor(mm) {
        var xm;
        let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = mm, this.deadline = void 0, this.relay = void 0, this.deadline = Qm.deadline, this.relay = null !== (xm = Qm.relay) && void 0 !== xm ? xm : null
      }
      requestPutUrl(mm) {
        return this.presign(mm)
      }
      requestPostTargets(mm) {
        return this.presign(mm)
      }
      async presign(mm) {
        const xm = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(mm),
          signal: this.signal(6e4)
        });
        if (!xm.ok) throw new Om.b(`Segment presign failed with ${xm.status}`, xm.status);
        return await xm.json()
      }
      async put(mm, xm, Qm, Xm) {
        const Om = await this.sendThroughRelay({
          method: "PUT",
          url: mm,
          ifNoneMatch: Xm
        }, xm, Qm);
        if (null !== Om) return void ym(Om, Xm);
        const nm = {
            method: "PUT",
            headers: {
              "Content-Type": Qm,
              ...Xm ? {
                "If-None-Match": "*"
              } : {}
            },
            body: xm,
            signal: this.signal(gm(xm.byteLength))
          },
          Ym = xm.byteLength <= am.e ? await am.g.fetch(mm, nm, xm.byteLength, Qm) : await fetch(mm, nm);
        ym(Ym.status, Xm, await em(Ym))
      }
      async post(mm, xm, Qm) {
        const Xm = await this.sendThroughRelay({
          method: "POST",
          url: mm.url,
          fields: mm.fields
        }, xm, Qm);
        if (null !== Xm) return void Km(Xm);
        const {
          form: Om,
          byteLength: nm
        } = Ym(mm, xm, Qm), cm = {
          method: "POST",
          body: Om,
          signal: this.signal(gm(nm))
        }, ym = nm <= am.e ? await am.g.fetch(mm.url, cm, nm, Qm) : await fetch(mm.url, cm);
        Km(ym.status, await em(ym))
      }
      async sendThroughRelay(mm, xm, Qm) {
        return null === this.relay ? null : await this.relay.send(mm, xm, Qm, this.signal(gm(xm.byteLength)), this.deadline)
      }
      signal(mm) {
        const xm = (0, Xm.y)(mm);
        return void 0 === this.deadline ? xm : (0, Xm.o)([this.deadline, xm])
      }
    }
    class bm {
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
  43203: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(41921),
      Xm = Qm.n(am);

    function Om() {
      return Xm()('(()=>{var mm={4:(mm,xm,Qm)=>{function am(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Xm(mm){return mm instanceof Uint8Array&&(!am()||!Buffer.isBuffer(mm))}function Om(mm){return mm instanceof ArrayBuffer}function nm(mm){return!!am()&&Buffer.isBuffer(mm)}var gm=Qm(12).b,Ym=Qm(17).c,cm="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";xm.d=function(mm){if(!Xm(mm)&&!Om(mm)&&!nm(mm))throw new TypeError(cm);var xm=!1,Qm=!1;Xm(mm)?xm=!0:Om(mm)&&(Qm=!0,mm=new Uint8Array(mm));var am,gm,Km,ym=new Ym(mm),em=ym.maxCompressedLength();if(xm?(am=new Uint8Array(em),Km=ym.compressToBuffer(am)):Qm?(am=new ArrayBuffer(em),gm=new Uint8Array(am),Km=ym.compressToBuffer(gm)):(am=Buffer.alloc(em),Km=ym.compressToBuffer(am)),!am.slice){var Fm=new Uint8Array(Array.prototype.slice.call(am,0,Km));if(xm)return Fm;if(Qm)return Fm.buffer;throw new Error("Not implemented")}return am.slice(0,Km)}},17:(mm,xm)=>{var Qm=new Array(15);function am(mm,xm){return 506832829*mm>>>xm}function Xm(mm,xm){return mm[xm]+(mm[xm+1]<<8)+(mm[xm+2]<<16)+(mm[xm+3]<<24)}function Om(mm,xm,Qm){return mm[xm]===mm[Qm]&&mm[xm+1]===mm[Qm+1]&&mm[xm+2]===mm[Qm+2]&&mm[xm+3]===mm[Qm+3]}function nm(mm,xm,Qm,am,Xm){return Qm<=60?(am[Xm]=Qm-1<<2,Xm+=1):Qm<256?(am[Xm]=240,am[Xm+1]=Qm-1,Xm+=2):(am[Xm]=244,am[Xm+1]=Qm-1&255,am[Xm+2]=Qm-1>>>8,Xm+=3),function(mm,xm,Qm,am,Xm){var Om;for(Om=0;Om<Xm;Om++)Qm[am+Om]=mm[xm+Om]}(mm,xm,am,Xm,Qm),Xm+Qm}function gm(mm,xm,Qm,am){return am<12&&Qm<2048?(mm[xm]=1+(am-4<<2)+(Qm>>>8<<5),mm[xm+1]=255&Qm,xm+2):(mm[xm]=2+(am-1<<2),mm[xm+1]=255&Qm,mm[xm+2]=Qm>>>8,xm+3)}function Ym(mm,xm,Qm,am){for(;am>=68;)xm=gm(mm,xm,Qm,64),am-=64;return am>64&&(xm=gm(mm,xm,Qm,60),am-=60),gm(mm,xm,Qm,am)}function cm(mm,xm,gm,cm,Km){for(var ym=1;1<<ym<=gm&&ym<=14;)ym+=1;var em=32-(ym-=1);"undefined"===typeof Qm[ym]&&(Qm[ym]=new Uint16Array(1<<ym));var Fm,bm=Qm[ym];for(Fm=0;Fm<bm.length;Fm++)bm[Fm]=0;var Vm,Dm,um,Pm,tm,Jm,Am,Zm,km,om,Sm=xm+gm,Tm=xm,rm=xm,dm=!0;if(gm>=15)for(Vm=Sm-15,um=am(Xm(mm,xm+=1),em);dm;){Jm=32,Pm=xm;do{if(Dm=um,Am=Jm>>>5,Jm+=1,Pm=(xm=Pm)+Am,xm>Vm){dm=!1;break}um=am(Xm(mm,Pm),em),tm=Tm+bm[Dm],bm[Dm]=xm-Tm}while(!Om(mm,xm,tm));if(!dm)break;Km=nm(mm,rm,xm-rm,cm,Km);do{for(Zm=xm,km=4;xm+km<Sm&&mm[xm+km]===mm[tm+km];)km+=1;if(xm+=km,Km=Ym(cm,Km,Zm-tm,km),rm=xm,xm>=Vm){dm=!1;break}bm[am(Xm(mm,xm-1),em)]=xm-1-Tm,tm=Tm+bm[om=am(Xm(mm,xm),em)],bm[om]=xm-Tm}while(Om(mm,xm,tm));if(!dm)break;um=am(Xm(mm,xm+=1),em)}return rm<Sm&&(Km=nm(mm,rm,Sm-rm,cm,Km)),Km}function Km(mm){this.array=mm}Km.prototype.maxCompressedLength=function(){var mm=this.array.length;return 32+mm+Math.floor(mm/6)},Km.prototype.compressToBuffer=function(mm){var xm,Qm=this.array,am=Qm.length,Xm=0,Om=0;for(Om=function(mm,xm,Qm){do{xm[Qm]=127&mm,(mm>>>=7)>0&&(xm[Qm]+=128),Qm+=1}while(mm>0);return Qm}(am,mm,Om);Xm<am;)Om=cm(Qm,Xm,xm=Math.min(am-Xm,65536),mm,Om),Xm+=xm;return Om},xm.c=Km},12:(mm,xm)=>{var Qm=[0,255,65535,16777215,4294967295];function am(mm,xm,Qm,am,Xm){var Om;for(Om=0;Om<Xm;Om++)Qm[am+Om]=mm[xm+Om]}function Xm(mm,xm,Qm,am){var Xm;for(Xm=0;Xm<am;Xm++)mm[xm+Xm]=mm[xm-Qm+Xm]}function Om(mm){this.array=mm,this.pos=0}Om.prototype.readUncompressedLength=function(){for(var mm,xm,Qm=0,am=0;am<32&&this.pos<this.array.length;){if(mm=this.array[this.pos],this.pos+=1,(xm=127&mm)<<am>>>am!==xm)return-1;if(Qm|=xm<<am,mm<128)return Qm;am+=7}return-1},Om.prototype.uncompressToBuffer=function(mm){for(var xm,Om,nm,gm,Ym=this.array,cm=Ym.length,Km=this.pos,ym=0;Km<Ym.length;)if(xm=Ym[Km],Km+=1,0===(3&xm)){if((Om=1+(xm>>>2))>60){if(Km+3>=cm)return!1;nm=Om-60,Om=1+((Om=Ym[Km]+(Ym[Km+1]<<8)+(Ym[Km+2]<<16)+(Ym[Km+3]<<24))&Qm[nm]),Km+=nm}if(Km+Om>cm)return!1;am(Ym,Km,mm,ym,Om),Km+=Om,ym+=Om}else{switch(3&xm){case 1:Om=4+(xm>>>2&7),gm=Ym[Km]+(xm>>>5<<8),Km+=1;break;case 2:if(Km+1>=cm)return!1;Om=1+(xm>>>2),gm=Ym[Km]+(Ym[Km+1]<<8),Km+=2;break;case 3:if(Km+3>=cm)return!1;Om=1+(xm>>>2),gm=Ym[Km]+(Ym[Km+1]<<8)+(Ym[Km+2]<<16)+(Ym[Km+3]<<24),Km+=4}if(0===gm||gm>ym)return!1;Xm(mm,ym,gm,Om),ym+=Om}return!0},xm.b=Om}},xm={};var Qm=function Qm(am){var Xm=xm[am];if(void 0!==Xm)return Xm.exports;var Om=xm[am]={exports:{}};return mm[am](Om,Om.exports,Qm),Om.exports}(4);function am(mm){const xm=(new TextEncoder).encode(mm);return{bytes:(0,Qm.d)(xm),inflatedBytes:xm.byteLength}}const Xm=self;self.onmessage=mm=>{const{id:xm,text:Qm}=mm.data,Om={id:xm,...am(Qm)};Xm.postMessage(Om,[Om.bytes.buffer])}})();', "Worker", void 0, Qm.p + "replayDomChunk.worker.5a01d778.worker.js")
    }
    class nm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = mm, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(mm) {
        return new Promise(((xm, Qm) => {
          var am;
          const Xm = null !== (am = this.worker) && void 0 !== am ? am : this.start();
          if (null === Xm) return void Qm(this.failure);
          const Om = this.nextId++;
          this.waiting.set(Om, {
            resolve: xm,
            reject: Qm
          });
          const nm = {
            id: Om,
            text: mm
          };
          Xm.postMessage(nm), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Om
        } catch (mm) {
          return this.broke(`didn't start: ${String(mm)}`), null
        }
        return this.worker.onmessage = mm => {
          const {
            id: xm,
            bytes: Qm,
            inflatedBytes: am
          } = mm.data, Xm = this.waiting.get(xm);
          this.waiting.delete(xm), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Xm || void 0 === Xm || Xm.resolve({
            bytes: Qm,
            inflatedBytes: am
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
        var xm;
        this.failure ??= mm, this.stopWatchdog(), null === (xm = this.worker) || void 0 === xm || xm.terminate(), this.worker = null;
        for (const {
            reject: Qm
          }
          of this.waiting.values()) Qm(mm);
        this.waiting.clear()
      }
    }
  },
  43175: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(43182);

    function Xm(mm) {
      const xm = (new TextEncoder).encode(mm);
      return {
        bytes: (0, am.c)(xm),
        inflatedBytes: xm.byteLength
      }
    }
  },
  43207: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    const am = 20;
    let Xm = Date.now() - performance.now();

    function Om() {
      const mm = performance.now(),
        xm = Date.now();
      return Math.abs(xm - (mm + Xm)) > am && (Xm = xm - mm), mm + Xm
    }
  },
  43212: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(43219),
      Xm = Qm(43224),
      Om = Qm(1485);

    function nm() {
      return {
        segmentUploadUrl: `${Om.clientSideServerUrls.indexUrl}${am.n}`,
        manifestUrl: `${Om.clientSideServerUrls.indexUrl}${am.k}`,
        timeline: {
          url: `${Om.clientSideServerUrls.indexUrl}${Xm.q}`,
          maxEvents: Xm.e,
          maxBodyBytes: Xm.d
        }
      }
    }
  },
  43233: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm,
      g: () => nm,
      i: () => Om
    });
    var am = Qm(2253);
    const Xm = 32768;

    function Om(mm) {
      return (new TextEncoder).encode(mm).byteLength
    }
    const nm = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(mm, xm, Qm, Xm, Om) {
        if (this.inFlightBytes + Qm > 49152) return await fetch(mm, xm);
        this.inFlightBytes += Qm, this.countLabel(Xm, 1), null === Om || void 0 === Om || Om(!0);
        const nm = () => {
          this.inFlightBytes -= Qm, this.countLabel(Xm, -1)
        };
        let gm;
        try {
          gm = await fetch(mm, {
            ...xm,
            keepalive: !0
          })
        } catch (cm) {
          var Ym;
          if (nm(), null !== (Ym = xm.signal) && void 0 !== Ym && Ym.aborted || (0, am.e)()) throw cm;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", cm), null === Om || void 0 === Om || Om(!1), await fetch(mm, xm)
        }
        return nm(), gm
      }
      isInFlight(mm) {
        var xm;
        return (null !== (xm = this.inFlightLabels.get(mm)) && void 0 !== xm ? xm : 0) > 0
      }
      sendBeacon(mm, xm) {
        const Qm = Om(xm);
        return !(this.inFlightBytes + Qm > 57344) && this.beaconSent(navigator.sendBeacon(mm, new Blob([xm], {
          type: "text/plain"
        })), Qm)
      }
      sendUploadBeacon(mm, xm, Qm) {
        return !(this.inFlightBytes + Qm > 40960) && this.beaconSent(navigator.sendBeacon(mm, xm), Qm)
      }
      countLabel(mm, xm) {
        var Qm;
        void 0 !== mm && this.inFlightLabels.set(mm, (null !== (Qm = this.inFlightLabels.get(mm)) && void 0 !== Qm ? Qm : 0) + xm)
      }
      beaconSent(mm, xm) {
        return mm && (this.inFlightBytes += xm, setTimeout((() => {
          this.inFlightBytes -= xm
        }), 1e4)), mm
      }
    }
  },
  43237: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(43233),
      Xm = Qm(1493);
    const Om = 6e4;
    async function nm(mm, xm) {
      const Qm = JSON.stringify(xm);
      try {
        const xm = await am.g.fetch(mm, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Qm,
          signal: (0, Xm.y)(Om)
        }, (0, am.i)(Qm));
        return await async function(mm) {
          if (!mm.ok) return 413 === mm.status ? "refused" : "retryLater";
          const xm = await mm.json();
          return "rejected" in xm ? (console.warn(`Session replay manifest refused: ${xm.reason}`), xm.retryable ? "retryLater" : "refused") : "uploaded"
        }(xm)
      } catch (nm) {
        return console.warn("Session replay manifest upload failed.", nm), "retryLater"
      }
    }
  },
  43243: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => Ym
    });
    var am = Qm(43233);
    const Xm = 16384,
      Om = 100,
      nm = (0, am.i)(',"domSegments":[]');

    function gm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xm;
      const {
        domSegments: gm,
        ...Ym
      } = mm.manifest, cm = () => ({
        ...mm,
        manifest: {
          ...Ym,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Km = (0, am.i)(JSON.stringify(cm())), ym = [];
      let em = {
          request: cm(),
          items: []
        },
        Fm = Km;
      const bm = (mm, xm) => {
          var Qm;
          return "domSegments" === xm ? null !== (Qm = mm.manifest.domSegments) && void 0 !== Qm ? Qm : [] : "creatorGrants" === xm ? mm.creatorGrants : mm.manifest[xm]
        },
        Vm = (mm, xm, Qm) => Qm + (mm.length > 0 ? 1 : "domSegments" === xm.list ? nm : 0);
      for (const Xm of xm) {
        const mm = (0, am.i)(JSON.stringify(Xm.value));
        let xm = bm(em.request, Xm.list);
        em.items.length > 0 && (Fm + Vm(xm, Xm, mm) > Qm || xm.length >= Om) && (ym.push(em), em = {
          request: cm(),
          items: []
        }, Fm = Km, xm = bm(em.request, Xm.list)), Fm += Vm(xm, Xm, mm), "domSegments" === Xm.list && (em.request.manifest.domSegments = xm), xm.push(Xm.value), em.items.push(Xm)
      }
      return ym.push(em), ym
    }

    function Ym(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm;
      return gm(mm, function(mm) {
        var xm;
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
        }))), ...(null !== (xm = mm.manifest.domSegments) && void 0 !== xm ? xm : []).map((mm => ({
          list: "domSegments",
          value: mm
        })))]
      }(mm), xm).map((mm => {
        let {
          request: xm
        } = mm;
        return xm
      }))
    }
  },
  43249: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    class am extends Error {
      constructor(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(mm), this.status = xm, this.storageCode = Qm
      }
    }
  },
  43224: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Xm,
      e: () => Om,
      i: () => nm,
      m: () => gm,
      q: () => am
    });
    const am = "/index/replay/timeline",
      Xm = 102400,
      Om = 100,
      nm = 64,
      gm = 32768
  },
  43219: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => Ym,
      k: () => Xm,
      m: () => Om,
      n: () => am,
      o: () => nm
    });
    const am = "/index/replay/segment-upload-url",
      Xm = "/index/replay/manifest";
    const Om = 65536;

    function nm(mm) {
      return {
        count: Math.ceil(mm.segmentDurationMs / mm.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * mm.bitrate / 8 * (mm.partDurationMs / 1e3)) + 32768
      }
    }
    const gm = 24576,
      Ym = (Math.ceil(gm / 3), 432e5)
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);