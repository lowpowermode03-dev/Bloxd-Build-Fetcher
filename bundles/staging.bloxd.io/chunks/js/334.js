export const id = 334;
export const ids = [334];
export const modules = {
  43345: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(7910);
    const Kw = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function ow(ww) {
      return new Promise(((dw, xw) => {
        ww.onsuccess = () => {
          dw(ww.result)
        }, ww.onerror = () => {
          xw(ww.error)
        }
      }))
    }

    function vw(ww) {
      return new Promise(((dw, xw) => {
        ww.oncomplete = () => {
          dw()
        }, ww.onerror = () => {
          xw(ww.error)
        }, ww.onabort = () => {
          var dw;
          xw(null !== (dw = ww.error) && void 0 !== dw ? dw : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Ow(ww) {
      return IDBKeyRange.bound([ww], [ww, []])
    }

    function Ww(ww, dw) {
      return IDBKeyRange.bound([ww, dw], [ww, dw, []])
    }
    class Sw {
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
      putRecording(ww) {
        this.write(["recordings"], (dw => {
          dw.objectStore("recordings").put(ww)
        }))
      }
      putVideoSequence(ww, dw, xw) {
        this.write(["recordings", "videoSequences"], (sw => {
          sw.objectStore("recordings").put(ww), sw.objectStore("videoSequences").put({
            recordingId: ww.recordingId,
            segmentId: dw,
            sequence: xw
          })
        }))
      }
      appendVideo(ww, dw) {
        this.write(["videoHeaders", "videoChunks"], (xw => {
          xw.objectStore("videoHeaders").put(ww);
          const sw = xw.objectStore("videoChunks");
          for (const ww of dw) sw.put(ww)
        }))
      }
      putVideoProgress(ww, dw) {
        this.write(["videoProgress", "videoChunks"], (xw => {
          if (xw.objectStore("videoProgress").put(ww), dw > 0) {
            const {
              recordingId: sw,
              segmentId: Kw
            } = ww;
            xw.objectStore("videoChunks").delete(IDBKeyRange.bound([sw, Kw, 0], [sw, Kw, dw], !1, !0))
          }
        }))
      }
      removeVideoChunks(ww, dw) {
        this.write(["videoChunks"], (xw => {
          xw.objectStore("videoChunks").delete(Ww(ww, dw))
        }))
      }
      removeVideo(ww, dw) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (xw => {
          xw.objectStore("videoHeaders").delete([ww, dw]), xw.objectStore("videoChunks").delete(Ww(ww, dw)), xw.objectStore("videoSequences").delete([ww, dw]), xw.objectStore("videoProgress").delete([ww, dw])
        }))
      }
      putTelemetry(ww) {
        this.write(["telemetry"], (dw => {
          dw.objectStore("telemetry").put(ww)
        }))
      }
      removeTelemetry(ww, dw) {
        this.write(["telemetry"], (xw => {
          xw.objectStore("telemetry").delete([ww, dw])
        }))
      }
      putDom(ww) {
        this.write(["dom"], (dw => {
          dw.objectStore("dom").put(ww)
        }))
      }
      queueDom(ww, dw, xw) {
        this.write(["recordings", "dom", "domTail"], (sw => {
          sw.objectStore("recordings").put(ww), sw.objectStore("dom").put(dw), sw.objectStore("domTail").delete(Ww(dw.recordingId, xw))
        }), (sw => {
          console.warn(`Session replay couldn't journal page recording chunk ${dw.sequence}; a closing tab may lose it.`, sw), this.write(["recordings", "domTail"], (sw => {
            sw.objectStore("recordings").put(ww), sw.objectStore("domTail").delete(Ww(dw.recordingId, xw))
          }))
        }))
      }
      putDomTail(ww) {
        this.tailRecordings.add(ww.recordingId), this.write(["domTail"], (dw => {
          dw.objectStore("domTail").put(ww)
        }))
      }
      removeDomTail(ww, dw) {
        this.write(["domTail"], (xw => {
          xw.objectStore("domTail").delete(Ww(ww, dw))
        }))
      }
      removeDom(ww, dw) {
        this.write(["dom"], (xw => {
          xw.objectStore("dom").delete([ww, dw])
        }))
      }
      putTimeline(ww) {
        this.write(["timeline"], (dw => {
          dw.objectStore("timeline").put(ww)
        }))
      }
      removeTimeline(ww, dw) {
        0 !== dw.length && this.write(["timeline"], (xw => {
          const sw = xw.objectStore("timeline");
          for (const Kw of dw) sw.delete([ww, Kw])
        }))
      }
      async listRecordings() {
        const ww = await this.open();
        return await ow(ww.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ww) {
        const dw = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          xw = Ow(ww.recordingId),
          sw = ww => ow(dw.objectStore(ww).getAll(xw)),
          [Kw, vw, Ww, Sw, Cw, Hw, bw, mw] = await Promise.all([sw("videoHeaders"), sw("videoChunks"), sw("videoSequences"), sw("videoProgress"), sw("telemetry"), sw("dom"), sw("domTail"), sw("timeline")]);
        return {
          recording: ww,
          telemetry: Cw,
          dom: Hw,
          domTails: bw,
          timeline: mw,
          video: Kw.map((ww => {
            var dw, xw, sw;
            return {
              header: ww,
              sequence: null !== (dw = null === (xw = Ww.find((dw => dw.segmentId === ww.segmentId))) || void 0 === xw ? void 0 : xw.sequence) && void 0 !== dw ? dw : null,
              progress: null !== (sw = Sw.find((dw => dw.segmentId === ww.segmentId))) && void 0 !== sw ? sw : null,
              chunks: vw.filter((dw => dw.segmentId === ww.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ww) {
        const dw = (await this.open()).transaction([...Kw], "readwrite");
        dw.objectStore("recordings").delete(ww);
        for (const xw of Kw.slice(1)) dw.objectStore(xw).delete(Ow(ww));
        await vw(dw)
      }
      async forgetSent(ww, dw) {
        const xw = (await this.open()).transaction([...Kw], "readwrite"),
          {
            recordingId: sw
          } = ww;
        xw.objectStore("recordings").put(ww);
        for (const Kw of dw.videoSegmentIds) xw.objectStore("videoHeaders").delete([sw, Kw]), xw.objectStore("videoChunks").delete(Ww(sw, Kw)), xw.objectStore("videoSequences").delete([sw, Kw]), xw.objectStore("videoProgress").delete([sw, Kw]);
        for (const Kw of dw.telemetrySequences) xw.objectStore("telemetry").delete([sw, Kw]);
        for (const Kw of dw.domSequences) xw.objectStore("dom").delete([sw, Kw]);
        for (const Kw of dw.domTailChunks) xw.objectStore("domTail").delete(Ww(sw, Kw));
        for (const Kw of dw.timelineUuids) xw.objectStore("timeline").delete([sw, Kw]);
        await vw(xw)
      }
      write(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ww => {
          this.fail(ww)
        };
        if (this.failed) return;
        const sw = sw => {
          try {
            var Kw;
            const ow = sw.transaction(ww, "readwrite");
            dw(ow), null === (Kw = ow.commit) || void 0 === Kw || Kw.call(ow), vw(ow).catch(xw)
          } catch (ow) {
            xw(ow)
          }
        };
        null === this.db ? this.open().then(sw, (ww => {
          this.fail(ww)
        })) : sw(this.db)
      }
      fail(ww) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ww), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ww = ww => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ww)
        };
        try {
          const dw = this.db.transaction(["domTail"], "readwrite");
          for (const ww of this.tailRecordings) dw.objectStore("domTail").delete(Ow(ww));
          vw(dw).catch(ww)
        } catch (dw) {
          ww(dw)
        }
      }
      open() {
        return this.opening ??= new Promise(((ww, dw) => {
          const xw = indexedDB.open(sw.l, 5);
          xw.onupgradeneeded = ww => {
            const dw = xw.result;
            ww.oldVersion < 1 && (dw.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), dw.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), dw.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), dw.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), dw.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ww.oldVersion < 2 && dw.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ww.oldVersion < 3 && dw.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ww.oldVersion < 4 && dw.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), dw.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Kw = !1;
          xw.onblocked = () => {
            Kw = !0, dw(new Error("An older tab holds the upload journal at an earlier version"))
          }, xw.onsuccess = () => {
            Kw ? xw.result.close() : (this.db = xw.result, this.db.onversionchange = () => {
              var ww;
              this.dropTails(), null === (ww = this.db) || void 0 === ww || ww.close(), this.db = null, this.opening = null
            }, ww(xw.result))
          }, xw.onerror = () => {
            dw(xw.error)
          }
        })), this.opening
      }
    }
  },
  43300: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww,
      e: () => ow,
      h: () => Ow
    });
    var sw = xw(43282);
    const Kw = new TextEncoder;

    function ow(ww, dw) {
      return new Blob([Kw.encode(`${JSON.stringify(ww)}\n`), dw], {
        type: "text/plain"
      })
    }
    class vw {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ww, this.relay = dw, this.nowMs = xw, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ww, dw, xw, Kw, vw) {
        if (this.goesDirect(dw, xw)) return null;
        const Ow = ow({
            token: this.token,
            contentType: xw,
            target: ww
          }, dw),
          Ww = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Ow,
            signal: Kw
          };
        let Sw;
        try {
          const ww = dw.byteLength <= sw.c ? await sw.e.fetch(this.relay.url, Ww, Ow.size, xw) : await fetch(this.relay.url, Ww);
          if (!ww.ok) throw new Error(`HTTP ${ww.status}`);
          if (Sw = await ww.json(), "refused" !== Sw.outcome && ("forwarded" !== Sw.outcome || !Number.isInteger(Sw.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Sw)}`)
        } catch (Cw) {
          if (!0 === (null === vw || void 0 === vw ? void 0 : vw.aborted)) throw Cw;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Cw), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Sw.outcome ? (console.info(`Session replay's part joiner refused to relay (${Sw.reason}); uploading straight to storage.`), this.refused = !0, null) : Sw.status
      }
      beacon(ww, dw, xw, sw) {
        if (this.goesDirect(dw, xw)) return null;
        const Kw = ow({
          token: this.token,
          contentType: xw,
          target: ww
        }, dw);
        return sw.sendUploadBeacon(this.relay.url, Kw, Kw.size)
      }
      goesDirect(ww, dw) {
        return this.refused || this.nowMs() < this.skipUntilMs || ww.byteLength > this.relay.maxBytes || "video/mp4" === dw
      }
    }

    function Ow(ww) {
      return void 0 === (null === ww || void 0 === ww ? void 0 : ww.relay) ? null : new vw(ww.token, ww.relay)
    }
    class Ww {
      constructor() {
        this.relays = new Map
      }
      for (ww) {
        let dw = this.relays.get(ww.recordingId);
        return void 0 === dw && (dw = Ow(ww.partJoiner), this.relays.set(ww.recordingId, dw)), dw
      }
    }
  },
  43315: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Dw,
      h: () => mw,
      i: () => Ww
    });
    var sw = xw(43282),
      Kw = xw(1600),
      ow = xw(43306);
    const vw = 1024;

    function Ow(ww) {
      return 6e4 + Math.ceil(ww / 16384 * 1e3)
    }

    function Ww(ww, dw, xw) {
      const Kw = new FormData;
      let ow = dw.byteLength + vw;
      for (const [vw, Ow] of Object.entries(ww.fields)) Kw.append(vw, Ow), ow += (0, sw.h)(vw) + (0, sw.h)(Ow);
      return Kw.append("file", new Blob([dw], {
        type: xw
      })), {
        form: Kw,
        byteLength: ow
      }
    }

    function Sw(ww, dw, xw) {
      return new ow.d(`Segment ${ww} failed with ${dw}${null===xw?"":` (${xw})`}`, dw, xw)
    }

    function Cw(ww) {
      if (ww < 200 || ww > 299) throw Sw("POST", ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Hw(ww, dw) {
      if ((ww < 200 || ww > 299) && (!dw || 412 !== ww)) throw Sw("PUT", ww, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function bw(ww) {
      var dw, xw;
      if (ww.ok) return null;
      let sw;
      try {
        sw = await ww.text()
      } catch (Kw) {
        return console.warn("Session replay couldn't read storage's error answer", Kw), null
      }
      return null !== (dw = null === (xw = /<Code>([^<]+)<\/Code>/.exec(sw)) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : null
    }
    class mw {
      constructor(ww) {
        var dw;
        let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ww, this.deadline = void 0, this.relay = void 0, this.deadline = xw.deadline, this.relay = null !== (dw = xw.relay) && void 0 !== dw ? dw : null
      }
      requestPutUrl(ww) {
        return this.presign(ww)
      }
      requestPostTargets(ww) {
        return this.presign(ww)
      }
      async presign(ww) {
        const dw = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ww),
          signal: this.signal(6e4)
        });
        if (!dw.ok) throw new ow.d(`Segment presign failed with ${dw.status}`, dw.status);
        return await dw.json()
      }
      async put(ww, dw, xw, Kw) {
        const ow = await this.sendThroughRelay({
          method: "PUT",
          url: ww,
          ifNoneMatch: Kw
        }, dw, xw);
        if (null !== ow) return void Hw(ow, Kw);
        const vw = {
            method: "PUT",
            headers: {
              "Content-Type": xw,
              ...Kw ? {
                "If-None-Match": "*"
              } : {}
            },
            body: dw,
            signal: this.signal(Ow(dw.byteLength))
          },
          Ww = dw.byteLength <= sw.c ? await sw.e.fetch(ww, vw, dw.byteLength, xw) : await fetch(ww, vw);
        Hw(Ww.status, Kw, await bw(Ww))
      }
      async post(ww, dw, xw) {
        const Kw = await this.sendThroughRelay({
          method: "POST",
          url: ww.url,
          fields: ww.fields
        }, dw, xw);
        if (null !== Kw) return void Cw(Kw);
        const {
          form: ow,
          byteLength: vw
        } = Ww(ww, dw, xw), Sw = {
          method: "POST",
          body: ow,
          signal: this.signal(Ow(vw))
        }, Hw = vw <= sw.c ? await sw.e.fetch(ww.url, Sw, vw, xw) : await fetch(ww.url, Sw);
        Cw(Hw.status, await bw(Hw))
      }
      async sendThroughRelay(ww, dw, xw) {
        return null === this.relay ? null : await this.relay.send(ww, dw, xw, this.signal(Ow(dw.byteLength)), this.deadline)
      }
      signal(ww) {
        const dw = (0, Kw.q)(ww);
        return void 0 === this.deadline ? dw : (0, Kw.k)([this.deadline, dw])
      }
    }
    class Dw {
      async requestPutUrl(ww) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ww) {
        return {
          targets: Array.from({
            length: ww.parts.count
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
  43249: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(42081),
      Kw = xw.n(sw);

    function ow() {
      return Kw()('(()=>{var ww={11:(ww,dw,xw)=>{function sw(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Kw(ww){return ww instanceof Uint8Array&&(!sw()||!Buffer.isBuffer(ww))}function ow(ww){return ww instanceof ArrayBuffer}function vw(ww){return!!sw()&&Buffer.isBuffer(ww)}var Ow=xw(19).e,Ww=xw(27).d,Sw="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";dw.e=function(ww){if(!Kw(ww)&&!ow(ww)&&!vw(ww))throw new TypeError(Sw);var dw=!1,xw=!1;Kw(ww)?dw=!0:ow(ww)&&(xw=!0,ww=new Uint8Array(ww));var sw,Ow,Cw,Hw=new Ww(ww),bw=Hw.maxCompressedLength();if(dw?(sw=new Uint8Array(bw),Cw=Hw.compressToBuffer(sw)):xw?(sw=new ArrayBuffer(bw),Ow=new Uint8Array(sw),Cw=Hw.compressToBuffer(Ow)):(sw=Buffer.alloc(bw),Cw=Hw.compressToBuffer(sw)),!sw.slice){var mw=new Uint8Array(Array.prototype.slice.call(sw,0,Cw));if(dw)return mw;if(xw)return mw.buffer;throw new Error("Not implemented")}return sw.slice(0,Cw)}},27:(ww,dw)=>{var xw=new Array(15);function sw(ww,dw){return 506832829*ww>>>dw}function Kw(ww,dw){return ww[dw]+(ww[dw+1]<<8)+(ww[dw+2]<<16)+(ww[dw+3]<<24)}function ow(ww,dw,xw){return ww[dw]===ww[xw]&&ww[dw+1]===ww[xw+1]&&ww[dw+2]===ww[xw+2]&&ww[dw+3]===ww[xw+3]}function vw(ww,dw,xw,sw,Kw){return xw<=60?(sw[Kw]=xw-1<<2,Kw+=1):xw<256?(sw[Kw]=240,sw[Kw+1]=xw-1,Kw+=2):(sw[Kw]=244,sw[Kw+1]=xw-1&255,sw[Kw+2]=xw-1>>>8,Kw+=3),function(ww,dw,xw,sw,Kw){var ow;for(ow=0;ow<Kw;ow++)xw[sw+ow]=ww[dw+ow]}(ww,dw,sw,Kw,xw),Kw+xw}function Ow(ww,dw,xw,sw){return sw<12&&xw<2048?(ww[dw]=1+(sw-4<<2)+(xw>>>8<<5),ww[dw+1]=255&xw,dw+2):(ww[dw]=2+(sw-1<<2),ww[dw+1]=255&xw,ww[dw+2]=xw>>>8,dw+3)}function Ww(ww,dw,xw,sw){for(;sw>=68;)dw=Ow(ww,dw,xw,64),sw-=64;return sw>64&&(dw=Ow(ww,dw,xw,60),sw-=60),Ow(ww,dw,xw,sw)}function Sw(ww,dw,Ow,Sw,Cw){for(var Hw=1;1<<Hw<=Ow&&Hw<=14;)Hw+=1;var bw=32-(Hw-=1);"undefined"===typeof xw[Hw]&&(xw[Hw]=new Uint16Array(1<<Hw));var mw,Dw=xw[Hw];for(mw=0;mw<Dw.length;mw++)Dw[mw]=0;var Yw,tw,Mw,nw,Vw,Iw,Nw,Pw,yw,Ew,fw=dw+Ow,Jw=dw,pw=dw,Tw=!0;if(Ow>=15)for(Yw=fw-15,Mw=sw(Kw(ww,dw+=1),bw);Tw;){Iw=32,nw=dw;do{if(tw=Mw,Nw=Iw>>>5,Iw+=1,nw=(dw=nw)+Nw,dw>Yw){Tw=!1;break}Mw=sw(Kw(ww,nw),bw),Vw=Jw+Dw[tw],Dw[tw]=dw-Jw}while(!ow(ww,dw,Vw));if(!Tw)break;Cw=vw(ww,pw,dw-pw,Sw,Cw);do{for(Pw=dw,yw=4;dw+yw<fw&&ww[dw+yw]===ww[Vw+yw];)yw+=1;if(dw+=yw,Cw=Ww(Sw,Cw,Pw-Vw,yw),pw=dw,dw>=Yw){Tw=!1;break}Dw[sw(Kw(ww,dw-1),bw)]=dw-1-Jw,Vw=Jw+Dw[Ew=sw(Kw(ww,dw),bw)],Dw[Ew]=dw-Jw}while(ow(ww,dw,Vw));if(!Tw)break;Mw=sw(Kw(ww,dw+=1),bw)}return pw<fw&&(Cw=vw(ww,pw,fw-pw,Sw,Cw)),Cw}function Cw(ww){this.array=ww}Cw.prototype.maxCompressedLength=function(){var ww=this.array.length;return 32+ww+Math.floor(ww/6)},Cw.prototype.compressToBuffer=function(ww){var dw,xw=this.array,sw=xw.length,Kw=0,ow=0;for(ow=function(ww,dw,xw){do{dw[xw]=127&ww,(ww>>>=7)>0&&(dw[xw]+=128),xw+=1}while(ww>0);return xw}(sw,ww,ow);Kw<sw;)ow=Sw(xw,Kw,dw=Math.min(sw-Kw,65536),ww,ow),Kw+=dw;return ow},dw.d=Cw},19:(ww,dw)=>{var xw=[0,255,65535,16777215,4294967295];function sw(ww,dw,xw,sw,Kw){var ow;for(ow=0;ow<Kw;ow++)xw[sw+ow]=ww[dw+ow]}function Kw(ww,dw,xw,sw){var Kw;for(Kw=0;Kw<sw;Kw++)ww[dw+Kw]=ww[dw-xw+Kw]}function ow(ww){this.array=ww,this.pos=0}ow.prototype.readUncompressedLength=function(){for(var ww,dw,xw=0,sw=0;sw<32&&this.pos<this.array.length;){if(ww=this.array[this.pos],this.pos+=1,(dw=127&ww)<<sw>>>sw!==dw)return-1;if(xw|=dw<<sw,ww<128)return xw;sw+=7}return-1},ow.prototype.uncompressToBuffer=function(ww){for(var dw,ow,vw,Ow,Ww=this.array,Sw=Ww.length,Cw=this.pos,Hw=0;Cw<Ww.length;)if(dw=Ww[Cw],Cw+=1,0===(3&dw)){if((ow=1+(dw>>>2))>60){if(Cw+3>=Sw)return!1;vw=ow-60,ow=1+((ow=Ww[Cw]+(Ww[Cw+1]<<8)+(Ww[Cw+2]<<16)+(Ww[Cw+3]<<24))&xw[vw]),Cw+=vw}if(Cw+ow>Sw)return!1;sw(Ww,Cw,ww,Hw,ow),Cw+=ow,Hw+=ow}else{switch(3&dw){case 1:ow=4+(dw>>>2&7),Ow=Ww[Cw]+(dw>>>5<<8),Cw+=1;break;case 2:if(Cw+1>=Sw)return!1;ow=1+(dw>>>2),Ow=Ww[Cw]+(Ww[Cw+1]<<8),Cw+=2;break;case 3:if(Cw+3>=Sw)return!1;ow=1+(dw>>>2),Ow=Ww[Cw]+(Ww[Cw+1]<<8)+(Ww[Cw+2]<<16)+(Ww[Cw+3]<<24),Cw+=4}if(0===Ow||Ow>Hw)return!1;Kw(ww,Hw,Ow,ow),Hw+=ow}return!0},dw.e=ow}},dw={};var xw=function xw(sw){var Kw=dw[sw];if(void 0!==Kw)return Kw.exports;var ow=dw[sw]={exports:{}};return ww[sw](ow,ow.exports,xw),ow.exports}(11);function sw(ww){const dw=(new TextEncoder).encode(ww);return{bytes:(0,xw.e)(dw),inflatedBytes:dw.byteLength}}const Kw=self;self.onmessage=ww=>{const{id:dw,text:xw}=ww.data,ow={id:dw,...sw(xw)};Kw.postMessage(ow,[ow.bytes.buffer])}})();', "Worker", void 0, xw.p + "replayDomChunk.worker.274eecf0.worker.js")
    }
    class vw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ww, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ww) {
        return new Promise(((dw, xw) => {
          var sw;
          const Kw = null !== (sw = this.worker) && void 0 !== sw ? sw : this.start();
          if (null === Kw) return void xw(this.failure);
          const ow = this.nextId++;
          this.waiting.set(ow, {
            resolve: dw,
            reject: xw
          });
          const vw = {
            id: ow,
            text: ww
          };
          Kw.postMessage(vw), this.watchdog ??= this.startWatchdog()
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
          this.worker = new ow
        } catch (ww) {
          return this.broke(`didn't start: ${String(ww)}`), null
        }
        return this.worker.onmessage = ww => {
          const {
            id: dw,
            bytes: xw,
            inflatedBytes: sw
          } = ww.data, Kw = this.waiting.get(dw);
          this.waiting.delete(dw), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Kw || void 0 === Kw || Kw.resolve({
            bytes: xw,
            inflatedBytes: sw
          })
        }, this.worker.onerror = ww => {
          this.broke(ww.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ww = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ww > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ww) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ww}`), this.fail(new Error(`page recording worker failed: ${ww}`))
      }
      fail(ww) {
        var dw;
        this.failure ??= ww, this.stopWatchdog(), null === (dw = this.worker) || void 0 === dw || dw.terminate(), this.worker = null;
        for (const {
            reject: xw
          }
          of this.waiting.values()) xw(ww);
        this.waiting.clear()
      }
    }
  },
  43230: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(43239);

    function Kw(ww) {
      const dw = (new TextEncoder).encode(ww);
      return {
        bytes: (0, sw.d)(dw),
        inflatedBytes: dw.byteLength
      }
    }
  },
  43257: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    const sw = 20;
    let Kw = Date.now() - performance.now();

    function ow() {
      const ww = performance.now(),
        dw = Date.now();
      return Math.abs(dw - (ww + Kw)) > sw && (Kw = dw - ww), ww + Kw
    }
  },
  43264: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(43270),
      Kw = xw(43279),
      ow = xw(1584);

    function vw() {
      return {
        segmentUploadUrl: `${ow.clientSideServerUrls.indexUrl}${sw.p}`,
        manifestUrl: `${ow.clientSideServerUrls.indexUrl}${sw.j}`,
        timeline: {
          url: `${ow.clientSideServerUrls.indexUrl}${Kw.n}`,
          maxEvents: Kw.f,
          maxBodyBytes: Kw.d
        }
      }
    }
  },
  43282: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => vw,
      h: () => ow
    });
    var sw = xw(2399);
    const Kw = 32768;

    function ow(ww) {
      return (new TextEncoder).encode(ww).byteLength
    }
    const vw = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ww, dw, xw, Kw, ow) {
        if (this.inFlightBytes + xw > 49152) return await fetch(ww, dw);
        this.inFlightBytes += xw, this.countLabel(Kw, 1), null === ow || void 0 === ow || ow(!0);
        const vw = () => {
          this.inFlightBytes -= xw, this.countLabel(Kw, -1)
        };
        let Ow;
        try {
          Ow = await fetch(ww, {
            ...dw,
            keepalive: !0
          })
        } catch (Sw) {
          var Ww;
          if (vw(), null !== (Ww = dw.signal) && void 0 !== Ww && Ww.aborted || (0, sw.d)()) throw Sw;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Sw), null === ow || void 0 === ow || ow(!1), await fetch(ww, dw)
        }
        return vw(), Ow
      }
      isInFlight(ww) {
        var dw;
        return (null !== (dw = this.inFlightLabels.get(ww)) && void 0 !== dw ? dw : 0) > 0
      }
      sendBeacon(ww, dw) {
        const xw = ow(dw);
        return !(this.inFlightBytes + xw > 57344) && this.beaconSent(navigator.sendBeacon(ww, new Blob([dw], {
          type: "text/plain"
        })), xw)
      }
      sendUploadBeacon(ww, dw, xw) {
        return !(this.inFlightBytes + xw > 40960) && this.beaconSent(navigator.sendBeacon(ww, dw), xw)
      }
      countLabel(ww, dw) {
        var xw;
        void 0 !== ww && this.inFlightLabels.set(ww, (null !== (xw = this.inFlightLabels.get(ww)) && void 0 !== xw ? xw : 0) + dw)
      }
      beaconSent(ww, dw) {
        return ww && (this.inFlightBytes += dw, setTimeout((() => {
          this.inFlightBytes -= dw
        }), 1e4)), ww
      }
    }
  },
  43291: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw
    });
    var sw = xw(43282),
      Kw = xw(1600);
    const ow = 6e4;
    async function vw(ww, dw) {
      const xw = JSON.stringify(dw);
      try {
        const dw = await sw.e.fetch(ww, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: xw,
          signal: (0, Kw.q)(ow)
        }, (0, sw.h)(xw));
        return await async function(ww) {
          if (!ww.ok) return 413 === ww.status ? "refused" : "retryLater";
          const dw = await ww.json();
          return "rejected" in dw ? (console.warn(`Session replay manifest refused: ${dw.reason}`), dw.retryable ? "retryLater" : "refused") : "uploaded"
        }(dw)
      } catch (vw) {
        return console.warn("Session replay manifest upload failed.", vw), "retryLater"
      }
    }
  },
  43298: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      f: () => Ww
    });
    var sw = xw(43282);
    const Kw = 16384,
      ow = 100,
      vw = (0, sw.h)(',"domSegments":[]');

    function Ow(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kw;
      const {
        domSegments: Ow,
        ...Ww
      } = ww.manifest, Sw = () => ({
        ...ww,
        manifest: {
          ...Ww,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Cw = (0, sw.h)(JSON.stringify(Sw())), Hw = [];
      let bw = {
          request: Sw(),
          items: []
        },
        mw = Cw;
      const Dw = (ww, dw) => {
          var xw;
          return "domSegments" === dw ? null !== (xw = ww.manifest.domSegments) && void 0 !== xw ? xw : [] : "creatorGrants" === dw ? ww.creatorGrants : ww.manifest[dw]
        },
        Yw = (ww, dw, xw) => xw + (ww.length > 0 ? 1 : "domSegments" === dw.list ? vw : 0);
      for (const Kw of dw) {
        const ww = (0, sw.h)(JSON.stringify(Kw.value));
        let dw = Dw(bw.request, Kw.list);
        bw.items.length > 0 && (mw + Yw(dw, Kw, ww) > xw || dw.length >= ow) && (Hw.push(bw), bw = {
          request: Sw(),
          items: []
        }, mw = Cw, dw = Dw(bw.request, Kw.list)), mw += Yw(dw, Kw, ww), "domSegments" === Kw.list && (bw.request.manifest.domSegments = dw), dw.push(Kw.value), bw.items.push(Kw)
      }
      return Hw.push(bw), Hw
    }

    function Ww(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kw;
      return Ow(ww, function(ww) {
        var dw;
        return [...ww.creatorGrants.map((ww => ({
          list: "creatorGrants",
          value: ww
        }))), ...ww.manifest.games.map((ww => ({
          list: "games",
          value: ww
        }))), ...ww.manifest.videoSegments.map((ww => ({
          list: "videoSegments",
          value: ww
        }))), ...ww.manifest.telemetrySegments.map((ww => ({
          list: "telemetrySegments",
          value: ww
        }))), ...(null !== (dw = ww.manifest.domSegments) && void 0 !== dw ? dw : []).map((ww => ({
          list: "domSegments",
          value: ww
        })))]
      }(ww), dw).map((ww => {
        let {
          request: dw
        } = ww;
        return dw
      }))
    }
  },
  43306: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw
    });
    class sw extends Error {
      constructor(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ww), this.status = dw, this.storageCode = xw
      }
    }
  },
  43279: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw,
      f: () => ow,
      i: () => vw,
      l: () => Ow,
      n: () => sw
    });
    const sw = "/index/replay/timeline",
      Kw = 102400,
      ow = 100,
      vw = 64,
      Ow = 32768
  },
  43270: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      g: () => Ww,
      j: () => Kw,
      n: () => ow,
      p: () => sw,
      q: () => vw
    });
    const sw = "/index/replay/segment-upload-url",
      Kw = "/index/replay/manifest";
    const ow = 65536;

    function vw(ww) {
      return {
        count: Math.ceil(ww.segmentDurationMs / ww.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ww.bitrate / 8 * (ww.partDurationMs / 1e3)) + 32768
      }
    }
    const Ow = 24576,
      Ww = (Math.ceil(Ow / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);