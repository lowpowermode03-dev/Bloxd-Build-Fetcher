export const id = 334;
export const ids = [334];
export const modules = {
  43282: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Rh
    });
    var xh = Bh(7757);
    const Vh = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function kh(hh) {
      return new Promise(((bh, Bh) => {
        hh.onsuccess = () => {
          bh(hh.result)
        }, hh.onerror = () => {
          Bh(hh.error)
        }
      }))
    }

    function Oh(hh) {
      return new Promise(((bh, Bh) => {
        hh.oncomplete = () => {
          bh()
        }, hh.onerror = () => {
          Bh(hh.error)
        }, hh.onabort = () => {
          var bh;
          Bh(null !== (bh = hh.error) && void 0 !== bh ? bh : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function vh(hh) {
      return IDBKeyRange.bound([hh], [hh, []])
    }

    function Zh(hh, bh) {
      return IDBKeyRange.bound([hh, bh], [hh, bh, []])
    }
    class Rh {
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
      putRecording(hh) {
        this.write(["recordings"], (bh => {
          bh.objectStore("recordings").put(hh)
        }))
      }
      putVideoSequence(hh, bh, Bh) {
        this.write(["recordings", "videoSequences"], (xh => {
          xh.objectStore("recordings").put(hh), xh.objectStore("videoSequences").put({
            recordingId: hh.recordingId,
            segmentId: bh,
            sequence: Bh
          })
        }))
      }
      appendVideo(hh, bh) {
        this.write(["videoHeaders", "videoChunks"], (Bh => {
          Bh.objectStore("videoHeaders").put(hh);
          const xh = Bh.objectStore("videoChunks");
          for (const hh of bh) xh.put(hh)
        }))
      }
      putVideoProgress(hh, bh) {
        this.write(["videoProgress", "videoChunks"], (Bh => {
          if (Bh.objectStore("videoProgress").put(hh), bh > 0) {
            const {
              recordingId: xh,
              segmentId: Vh
            } = hh;
            Bh.objectStore("videoChunks").delete(IDBKeyRange.bound([xh, Vh, 0], [xh, Vh, bh], !1, !0))
          }
        }))
      }
      removeVideoChunks(hh, bh) {
        this.write(["videoChunks"], (Bh => {
          Bh.objectStore("videoChunks").delete(Zh(hh, bh))
        }))
      }
      removeVideo(hh, bh) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Bh => {
          Bh.objectStore("videoHeaders").delete([hh, bh]), Bh.objectStore("videoChunks").delete(Zh(hh, bh)), Bh.objectStore("videoSequences").delete([hh, bh]), Bh.objectStore("videoProgress").delete([hh, bh])
        }))
      }
      putTelemetry(hh) {
        this.write(["telemetry"], (bh => {
          bh.objectStore("telemetry").put(hh)
        }))
      }
      removeTelemetry(hh, bh) {
        this.write(["telemetry"], (Bh => {
          Bh.objectStore("telemetry").delete([hh, bh])
        }))
      }
      putDom(hh) {
        this.write(["dom"], (bh => {
          bh.objectStore("dom").put(hh)
        }))
      }
      queueDom(hh, bh, Bh) {
        this.write(["recordings", "dom", "domTail"], (xh => {
          xh.objectStore("recordings").put(hh), xh.objectStore("dom").put(bh), xh.objectStore("domTail").delete(Zh(bh.recordingId, Bh))
        }), (xh => {
          console.warn(`Session replay couldn't journal page recording chunk ${bh.sequence}; a closing tab may lose it.`, xh), this.write(["recordings", "domTail"], (xh => {
            xh.objectStore("recordings").put(hh), xh.objectStore("domTail").delete(Zh(bh.recordingId, Bh))
          }))
        }))
      }
      putDomTail(hh) {
        this.tailRecordings.add(hh.recordingId), this.write(["domTail"], (bh => {
          bh.objectStore("domTail").put(hh)
        }))
      }
      removeDomTail(hh, bh) {
        this.write(["domTail"], (Bh => {
          Bh.objectStore("domTail").delete(Zh(hh, bh))
        }))
      }
      removeDom(hh, bh) {
        this.write(["dom"], (Bh => {
          Bh.objectStore("dom").delete([hh, bh])
        }))
      }
      putTimeline(hh) {
        this.write(["timeline"], (bh => {
          bh.objectStore("timeline").put(hh)
        }))
      }
      removeTimeline(hh, bh) {
        0 !== bh.length && this.write(["timeline"], (Bh => {
          const xh = Bh.objectStore("timeline");
          for (const Vh of bh) xh.delete([hh, Vh])
        }))
      }
      async listRecordings() {
        const hh = await this.open();
        return await kh(hh.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(hh) {
        const bh = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Bh = vh(hh.recordingId),
          xh = hh => kh(bh.objectStore(hh).getAll(Bh)),
          [Vh, Oh, Zh, Rh, nh, oh, Wh, Th] = await Promise.all([xh("videoHeaders"), xh("videoChunks"), xh("videoSequences"), xh("videoProgress"), xh("telemetry"), xh("dom"), xh("domTail"), xh("timeline")]);
        return {
          recording: hh,
          telemetry: nh,
          dom: oh,
          domTails: Wh,
          timeline: Th,
          video: Vh.map((hh => {
            var bh, Bh, xh;
            return {
              header: hh,
              sequence: null !== (bh = null === (Bh = Zh.find((bh => bh.segmentId === hh.segmentId))) || void 0 === Bh ? void 0 : Bh.sequence) && void 0 !== bh ? bh : null,
              progress: null !== (xh = Rh.find((bh => bh.segmentId === hh.segmentId))) && void 0 !== xh ? xh : null,
              chunks: Oh.filter((bh => bh.segmentId === hh.segmentId))
            }
          }))
        }
      }
      async deleteRecording(hh) {
        const bh = (await this.open()).transaction([...Vh], "readwrite");
        bh.objectStore("recordings").delete(hh);
        for (const Bh of Vh.slice(1)) bh.objectStore(Bh).delete(vh(hh));
        await Oh(bh)
      }
      async forgetSent(hh, bh) {
        const Bh = (await this.open()).transaction([...Vh], "readwrite"),
          {
            recordingId: xh
          } = hh;
        Bh.objectStore("recordings").put(hh);
        for (const Vh of bh.videoSegmentIds) Bh.objectStore("videoHeaders").delete([xh, Vh]), Bh.objectStore("videoChunks").delete(Zh(xh, Vh)), Bh.objectStore("videoSequences").delete([xh, Vh]), Bh.objectStore("videoProgress").delete([xh, Vh]);
        for (const Vh of bh.telemetrySequences) Bh.objectStore("telemetry").delete([xh, Vh]);
        for (const Vh of bh.domSequences) Bh.objectStore("dom").delete([xh, Vh]);
        for (const Vh of bh.domTailChunks) Bh.objectStore("domTail").delete(Zh(xh, Vh));
        for (const Vh of bh.timelineUuids) Bh.objectStore("timeline").delete([xh, Vh]);
        await Oh(Bh)
      }
      write(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hh => {
          this.fail(hh)
        };
        if (this.failed) return;
        const xh = xh => {
          try {
            var Vh;
            const kh = xh.transaction(hh, "readwrite");
            bh(kh), null === (Vh = kh.commit) || void 0 === Vh || Vh.call(kh), Oh(kh).catch(Bh)
          } catch (kh) {
            Bh(kh)
          }
        };
        null === this.db ? this.open().then(xh, (hh => {
          this.fail(hh)
        })) : xh(this.db)
      }
      fail(hh) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", hh), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const hh = hh => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", hh)
        };
        try {
          const bh = this.db.transaction(["domTail"], "readwrite");
          for (const hh of this.tailRecordings) bh.objectStore("domTail").delete(vh(hh));
          Oh(bh).catch(hh)
        } catch (bh) {
          hh(bh)
        }
      }
      open() {
        return this.opening ??= new Promise(((hh, bh) => {
          const Bh = indexedDB.open(xh.j, 5);
          Bh.onupgradeneeded = hh => {
            const bh = Bh.result;
            hh.oldVersion < 1 && (bh.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), bh.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), bh.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), bh.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), bh.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), hh.oldVersion < 2 && bh.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), hh.oldVersion < 3 && bh.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), hh.oldVersion < 4 && bh.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), bh.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Vh = !1;
          Bh.onblocked = () => {
            Vh = !0, bh(new Error("An older tab holds the upload journal at an earlier version"))
          }, Bh.onsuccess = () => {
            Vh ? Bh.result.close() : (this.db = Bh.result, this.db.onversionchange = () => {
              var hh;
              this.dropTails(), null === (hh = this.db) || void 0 === hh || hh.close(), this.db = null, this.opening = null
            }, hh(Bh.result))
          }, Bh.onerror = () => {
            bh(Bh.error)
          }
        })), this.opening
      }
    }
  },
  43253: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      i: () => kh,
      j: () => vh
    });
    var xh = Bh(43237);
    const Vh = new TextEncoder;

    function kh(hh, bh) {
      return new Blob([Vh.encode(`${JSON.stringify(hh)}\n`), bh], {
        type: "text/plain"
      })
    }
    class Oh {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = hh, this.relay = bh, this.nowMs = Bh, this.refused = !1, this.skipUntilMs = 0
      }
      async send(hh, bh, Bh, Vh, Oh) {
        if (this.goesDirect(bh, Bh)) return null;
        const vh = kh({
            token: this.token,
            contentType: Bh,
            target: hh
          }, bh),
          Zh = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: vh,
            signal: Vh
          };
        let Rh;
        try {
          const hh = bh.byteLength <= xh.c ? await xh.e.fetch(this.relay.url, Zh, vh.size, Bh) : await fetch(this.relay.url, Zh);
          if (!hh.ok) throw new Error(`HTTP ${hh.status}`);
          if (Rh = await hh.json(), "refused" !== Rh.outcome && ("forwarded" !== Rh.outcome || !Number.isInteger(Rh.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Rh)}`)
        } catch (nh) {
          if (!0 === (null === Oh || void 0 === Oh ? void 0 : Oh.aborted)) throw nh;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", nh), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Rh.outcome ? (console.info(`Session replay's part joiner refused to relay (${Rh.reason}); uploading straight to storage.`), this.refused = !0, null) : Rh.status
      }
      beacon(hh, bh, Bh, xh) {
        if (this.goesDirect(bh, Bh)) return null;
        const Vh = kh({
          token: this.token,
          contentType: Bh,
          target: hh
        }, bh);
        return xh.sendUploadBeacon(this.relay.url, Vh, Vh.size)
      }
      goesDirect(hh, bh) {
        return this.refused || this.nowMs() < this.skipUntilMs || hh.byteLength > this.relay.maxBytes || "video/mp4" === bh
      }
    }

    function vh(hh) {
      return void 0 === (null === hh || void 0 === hh ? void 0 : hh.relay) ? null : new Oh(hh.token, hh.relay)
    }
    class Zh {
      constructor() {
        this.relays = new Map
      }
      for (hh) {
        let bh = this.relays.get(hh.recordingId);
        return void 0 === bh && (bh = vh(hh.partJoiner), this.relays.set(hh.recordingId, bh)), bh
      }
    }
  },
  43258: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh,
      f: () => Th,
      j: () => Zh
    });
    var xh = Bh(43237),
      Vh = Bh(1493),
      kh = Bh(43255);
    const Oh = 1024;

    function vh(hh) {
      return 6e4 + Math.ceil(hh / 16384 * 1e3)
    }

    function Zh(hh, bh, Bh) {
      const Vh = new FormData;
      let kh = bh.byteLength + Oh;
      for (const [Oh, vh] of Object.entries(hh.fields)) Vh.append(Oh, vh), kh += (0, xh.g)(Oh) + (0, xh.g)(vh);
      return Vh.append("file", new Blob([bh], {
        type: Bh
      })), {
        form: Vh,
        byteLength: kh
      }
    }

    function Rh(hh, bh, Bh) {
      return new kh.b(`Segment ${hh} failed with ${bh}${null===Bh?"":` (${Bh})`}`, bh, Bh)
    }

    function nh(hh) {
      if (hh < 200 || hh > 299) throw Rh("POST", hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function oh(hh, bh) {
      if ((hh < 200 || hh > 299) && (!bh || 412 !== hh)) throw Rh("PUT", hh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Wh(hh) {
      var bh, Bh;
      if (hh.ok) return null;
      let xh;
      try {
        xh = await hh.text()
      } catch (Vh) {
        return console.warn("Session replay couldn't read storage's error answer", Vh), null
      }
      return null !== (bh = null === (Bh = /<Code>([^<]+)<\/Code>/.exec(xh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null
    }
    class Th {
      constructor(hh) {
        var bh;
        let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = hh, this.deadline = void 0, this.relay = void 0, this.deadline = Bh.deadline, this.relay = null !== (bh = Bh.relay) && void 0 !== bh ? bh : null
      }
      requestPutUrl(hh) {
        return this.presign(hh)
      }
      requestPostTargets(hh) {
        return this.presign(hh)
      }
      async presign(hh) {
        const bh = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(hh),
          signal: this.signal(6e4)
        });
        if (!bh.ok) throw new kh.b(`Segment presign failed with ${bh.status}`, bh.status);
        return await bh.json()
      }
      async put(hh, bh, Bh, Vh) {
        const kh = await this.sendThroughRelay({
          method: "PUT",
          url: hh,
          ifNoneMatch: Vh
        }, bh, Bh);
        if (null !== kh) return void oh(kh, Vh);
        const Oh = {
            method: "PUT",
            headers: {
              "Content-Type": Bh,
              ...Vh ? {
                "If-None-Match": "*"
              } : {}
            },
            body: bh,
            signal: this.signal(vh(bh.byteLength))
          },
          Zh = bh.byteLength <= xh.c ? await xh.e.fetch(hh, Oh, bh.byteLength, Bh) : await fetch(hh, Oh);
        oh(Zh.status, Vh, await Wh(Zh))
      }
      async post(hh, bh, Bh) {
        const Vh = await this.sendThroughRelay({
          method: "POST",
          url: hh.url,
          fields: hh.fields
        }, bh, Bh);
        if (null !== Vh) return void nh(Vh);
        const {
          form: kh,
          byteLength: Oh
        } = Zh(hh, bh, Bh), Rh = {
          method: "POST",
          body: kh,
          signal: this.signal(vh(Oh))
        }, oh = Oh <= xh.c ? await xh.e.fetch(hh.url, Rh, Oh, Bh) : await fetch(hh.url, Rh);
        nh(oh.status, await Wh(oh))
      }
      async sendThroughRelay(hh, bh, Bh) {
        return null === this.relay ? null : await this.relay.send(hh, bh, Bh, this.signal(vh(bh.byteLength)), this.deadline)
      }
      signal(hh) {
        const bh = (0, Vh.z)(hh);
        return void 0 === this.deadline ? bh : (0, Vh.p)([this.deadline, bh])
      }
    }
    class Hh {
      async requestPutUrl(hh) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(hh) {
        return {
          targets: Array.from({
            length: hh.parts.count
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
  43209: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(41990),
      Vh = Bh.n(xh);

    function kh() {
      return Vh()('(()=>{var hh={15:(hh,bh,Bh)=>{function xh(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Vh(hh){return hh instanceof Uint8Array&&(!xh()||!Buffer.isBuffer(hh))}function kh(hh){return hh instanceof ArrayBuffer}function Oh(hh){return!!xh()&&Buffer.isBuffer(hh)}var vh=Bh(21).d,Zh=Bh(25).d,Rh="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";bh.d=function(hh){if(!Vh(hh)&&!kh(hh)&&!Oh(hh))throw new TypeError(Rh);var bh=!1,Bh=!1;Vh(hh)?bh=!0:kh(hh)&&(Bh=!0,hh=new Uint8Array(hh));var xh,vh,nh,oh=new Zh(hh),Wh=oh.maxCompressedLength();if(bh?(xh=new Uint8Array(Wh),nh=oh.compressToBuffer(xh)):Bh?(xh=new ArrayBuffer(Wh),vh=new Uint8Array(xh),nh=oh.compressToBuffer(vh)):(xh=Buffer.alloc(Wh),nh=oh.compressToBuffer(xh)),!xh.slice){var Th=new Uint8Array(Array.prototype.slice.call(xh,0,nh));if(bh)return Th;if(Bh)return Th.buffer;throw new Error("Not implemented")}return xh.slice(0,nh)}},25:(hh,bh)=>{var Bh=new Array(15);function xh(hh,bh){return 506832829*hh>>>bh}function Vh(hh,bh){return hh[bh]+(hh[bh+1]<<8)+(hh[bh+2]<<16)+(hh[bh+3]<<24)}function kh(hh,bh,Bh){return hh[bh]===hh[Bh]&&hh[bh+1]===hh[Bh+1]&&hh[bh+2]===hh[Bh+2]&&hh[bh+3]===hh[Bh+3]}function Oh(hh,bh,Bh,xh,Vh){return Bh<=60?(xh[Vh]=Bh-1<<2,Vh+=1):Bh<256?(xh[Vh]=240,xh[Vh+1]=Bh-1,Vh+=2):(xh[Vh]=244,xh[Vh+1]=Bh-1&255,xh[Vh+2]=Bh-1>>>8,Vh+=3),function(hh,bh,Bh,xh,Vh){var kh;for(kh=0;kh<Vh;kh++)Bh[xh+kh]=hh[bh+kh]}(hh,bh,xh,Vh,Bh),Vh+Bh}function vh(hh,bh,Bh,xh){return xh<12&&Bh<2048?(hh[bh]=1+(xh-4<<2)+(Bh>>>8<<5),hh[bh+1]=255&Bh,bh+2):(hh[bh]=2+(xh-1<<2),hh[bh+1]=255&Bh,hh[bh+2]=Bh>>>8,bh+3)}function Zh(hh,bh,Bh,xh){for(;xh>=68;)bh=vh(hh,bh,Bh,64),xh-=64;return xh>64&&(bh=vh(hh,bh,Bh,60),xh-=60),vh(hh,bh,Bh,xh)}function Rh(hh,bh,vh,Rh,nh){for(var oh=1;1<<oh<=vh&&oh<=14;)oh+=1;var Wh=32-(oh-=1);"undefined"===typeof Bh[oh]&&(Bh[oh]=new Uint16Array(1<<oh));var Th,Hh=Bh[oh];for(Th=0;Th<Hh.length;Th++)Hh[Th]=0;var th,fh,Xh,Kh,mh,wh,lh,Ch,ih,Yh,Qh=bh+vh,Lh=bh,ph=bh,dh=!0;if(vh>=15)for(th=Qh-15,Xh=xh(Vh(hh,bh+=1),Wh);dh;){wh=32,Kh=bh;do{if(fh=Xh,lh=wh>>>5,wh+=1,Kh=(bh=Kh)+lh,bh>th){dh=!1;break}Xh=xh(Vh(hh,Kh),Wh),mh=Lh+Hh[fh],Hh[fh]=bh-Lh}while(!kh(hh,bh,mh));if(!dh)break;nh=Oh(hh,ph,bh-ph,Rh,nh);do{for(Ch=bh,ih=4;bh+ih<Qh&&hh[bh+ih]===hh[mh+ih];)ih+=1;if(bh+=ih,nh=Zh(Rh,nh,Ch-mh,ih),ph=bh,bh>=th){dh=!1;break}Hh[xh(Vh(hh,bh-1),Wh)]=bh-1-Lh,mh=Lh+Hh[Yh=xh(Vh(hh,bh),Wh)],Hh[Yh]=bh-Lh}while(kh(hh,bh,mh));if(!dh)break;Xh=xh(Vh(hh,bh+=1),Wh)}return ph<Qh&&(nh=Oh(hh,ph,Qh-ph,Rh,nh)),nh}function nh(hh){this.array=hh}nh.prototype.maxCompressedLength=function(){var hh=this.array.length;return 32+hh+Math.floor(hh/6)},nh.prototype.compressToBuffer=function(hh){var bh,Bh=this.array,xh=Bh.length,Vh=0,kh=0;for(kh=function(hh,bh,Bh){do{bh[Bh]=127&hh,(hh>>>=7)>0&&(bh[Bh]+=128),Bh+=1}while(hh>0);return Bh}(xh,hh,kh);Vh<xh;)kh=Rh(Bh,Vh,bh=Math.min(xh-Vh,65536),hh,kh),Vh+=bh;return kh},bh.d=nh},21:(hh,bh)=>{var Bh=[0,255,65535,16777215,4294967295];function xh(hh,bh,Bh,xh,Vh){var kh;for(kh=0;kh<Vh;kh++)Bh[xh+kh]=hh[bh+kh]}function Vh(hh,bh,Bh,xh){var Vh;for(Vh=0;Vh<xh;Vh++)hh[bh+Vh]=hh[bh-Bh+Vh]}function kh(hh){this.array=hh,this.pos=0}kh.prototype.readUncompressedLength=function(){for(var hh,bh,Bh=0,xh=0;xh<32&&this.pos<this.array.length;){if(hh=this.array[this.pos],this.pos+=1,(bh=127&hh)<<xh>>>xh!==bh)return-1;if(Bh|=bh<<xh,hh<128)return Bh;xh+=7}return-1},kh.prototype.uncompressToBuffer=function(hh){for(var bh,kh,Oh,vh,Zh=this.array,Rh=Zh.length,nh=this.pos,oh=0;nh<Zh.length;)if(bh=Zh[nh],nh+=1,0===(3&bh)){if((kh=1+(bh>>>2))>60){if(nh+3>=Rh)return!1;Oh=kh-60,kh=1+((kh=Zh[nh]+(Zh[nh+1]<<8)+(Zh[nh+2]<<16)+(Zh[nh+3]<<24))&Bh[Oh]),nh+=Oh}if(nh+kh>Rh)return!1;xh(Zh,nh,hh,oh,kh),nh+=kh,oh+=kh}else{switch(3&bh){case 1:kh=4+(bh>>>2&7),vh=Zh[nh]+(bh>>>5<<8),nh+=1;break;case 2:if(nh+1>=Rh)return!1;kh=1+(bh>>>2),vh=Zh[nh]+(Zh[nh+1]<<8),nh+=2;break;case 3:if(nh+3>=Rh)return!1;kh=1+(bh>>>2),vh=Zh[nh]+(Zh[nh+1]<<8)+(Zh[nh+2]<<16)+(Zh[nh+3]<<24),nh+=4}if(0===vh||vh>oh)return!1;Vh(hh,oh,vh,kh),oh+=kh}return!0},bh.d=kh}},bh={};var Bh=function Bh(xh){var Vh=bh[xh];if(void 0!==Vh)return Vh.exports;var kh=bh[xh]={exports:{}};return hh[xh](kh,kh.exports,Bh),kh.exports}(15);function xh(hh){const bh=(new TextEncoder).encode(hh);return{bytes:(0,Bh.d)(bh),inflatedBytes:bh.byteLength}}const Vh=self;self.onmessage=hh=>{const{id:bh,text:Bh}=hh.data,kh={id:bh,...xh(Bh)};Vh.postMessage(kh,[kh.bytes.buffer])}})();', "Worker", void 0, Bh.p + "replayDomChunk.worker.fc2fed5e.worker.js")
    }
    class Oh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = hh, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(hh) {
        return new Promise(((bh, Bh) => {
          var xh;
          const Vh = null !== (xh = this.worker) && void 0 !== xh ? xh : this.start();
          if (null === Vh) return void Bh(this.failure);
          const kh = this.nextId++;
          this.waiting.set(kh, {
            resolve: bh,
            reject: Bh
          });
          const Oh = {
            id: kh,
            text: hh
          };
          Vh.postMessage(Oh), this.watchdog ??= this.startWatchdog()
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
          this.worker = new kh
        } catch (hh) {
          return this.broke(`didn't start: ${String(hh)}`), null
        }
        return this.worker.onmessage = hh => {
          const {
            id: bh,
            bytes: Bh,
            inflatedBytes: xh
          } = hh.data, Vh = this.waiting.get(bh);
          this.waiting.delete(bh), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Vh || void 0 === Vh || Vh.resolve({
            bytes: Bh,
            inflatedBytes: xh
          })
        }, this.worker.onerror = hh => {
          this.broke(hh.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const hh = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - hh > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(hh) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${hh}`), this.fail(new Error(`page recording worker failed: ${hh}`))
      }
      fail(hh) {
        var bh;
        this.failure ??= hh, this.stopWatchdog(), null === (bh = this.worker) || void 0 === bh || bh.terminate(), this.worker = null;
        for (const {
            reject: Bh
          }
          of this.waiting.values()) Bh(hh);
        this.waiting.clear()
      }
    }
  },
  43186: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh
    });
    var xh = Bh(43189);

    function Vh(hh) {
      const bh = (new TextEncoder).encode(hh);
      return {
        bytes: (0, xh.e)(bh),
        inflatedBytes: bh.byteLength
      }
    }
  },
  43212: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    const xh = 20;
    let Vh = Date.now() - performance.now();

    function kh() {
      const hh = performance.now(),
        bh = Date.now();
      return Math.abs(bh - (hh + Vh)) > xh && (Vh = bh - hh), hh + Vh
    }
  },
  43219: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(43225),
      Vh = Bh(43234),
      kh = Bh(1473);

    function Oh() {
      return {
        segmentUploadUrl: `${kh.clientSideServerUrls.indexUrl}${xh.l}`,
        manifestUrl: `${kh.clientSideServerUrls.indexUrl}${xh.g}`,
        timeline: {
          url: `${kh.clientSideServerUrls.indexUrl}${Vh.n}`,
          maxEvents: Vh.g,
          maxBodyBytes: Vh.d
        }
      }
    }
  },
  43237: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh,
      e: () => Oh,
      g: () => kh
    });
    var xh = Bh(2206);
    const Vh = 32768;

    function kh(hh) {
      return (new TextEncoder).encode(hh).byteLength
    }
    const Oh = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(hh, bh, Bh, Vh, kh) {
        if (this.inFlightBytes + Bh > 49152) return await fetch(hh, bh);
        this.inFlightBytes += Bh, this.countLabel(Vh, 1), null === kh || void 0 === kh || kh(!0);
        const Oh = () => {
          this.inFlightBytes -= Bh, this.countLabel(Vh, -1)
        };
        let vh;
        try {
          vh = await fetch(hh, {
            ...bh,
            keepalive: !0
          })
        } catch (Rh) {
          var Zh;
          if (Oh(), null !== (Zh = bh.signal) && void 0 !== Zh && Zh.aborted || (0, xh.d)()) throw Rh;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Rh), null === kh || void 0 === kh || kh(!1), await fetch(hh, bh)
        }
        return Oh(), vh
      }
      isInFlight(hh) {
        var bh;
        return (null !== (bh = this.inFlightLabels.get(hh)) && void 0 !== bh ? bh : 0) > 0
      }
      sendBeacon(hh, bh) {
        const Bh = kh(bh);
        return !(this.inFlightBytes + Bh > 57344) && this.beaconSent(navigator.sendBeacon(hh, new Blob([bh], {
          type: "text/plain"
        })), Bh)
      }
      sendUploadBeacon(hh, bh, Bh) {
        return !(this.inFlightBytes + Bh > 40960) && this.beaconSent(navigator.sendBeacon(hh, bh), Bh)
      }
      countLabel(hh, bh) {
        var Bh;
        void 0 !== hh && this.inFlightLabels.set(hh, (null !== (Bh = this.inFlightLabels.get(hh)) && void 0 !== Bh ? Bh : 0) + bh)
      }
      beaconSent(hh, bh) {
        return hh && (this.inFlightBytes += bh, setTimeout((() => {
          this.inFlightBytes -= bh
        }), 1e4)), hh
      }
    }
  },
  43242: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(43237),
      Vh = Bh(1493);
    const kh = 6e4;
    async function Oh(hh, bh) {
      const Bh = JSON.stringify(bh);
      try {
        const bh = await xh.e.fetch(hh, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Bh,
          signal: (0, Vh.z)(kh)
        }, (0, xh.g)(Bh));
        return await async function(hh) {
          if (!hh.ok) return 413 === hh.status ? "refused" : "retryLater";
          const bh = await hh.json();
          return "rejected" in bh ? (console.warn(`Session replay manifest refused: ${bh.reason}`), bh.retryable ? "retryLater" : "refused") : "uploaded"
        }(bh)
      } catch (Oh) {
        return console.warn("Session replay manifest upload failed.", Oh), "retryLater"
      }
    }
  },
  43248: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      f: () => Zh
    });
    var xh = Bh(43237);
    const Vh = 16384,
      kh = 100,
      Oh = (0, xh.g)(',"domSegments":[]');

    function vh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vh;
      const {
        domSegments: vh,
        ...Zh
      } = hh.manifest, Rh = () => ({
        ...hh,
        manifest: {
          ...Zh,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), nh = (0, xh.g)(JSON.stringify(Rh())), oh = [];
      let Wh = {
          request: Rh(),
          items: []
        },
        Th = nh;
      const Hh = (hh, bh) => {
          var Bh;
          return "domSegments" === bh ? null !== (Bh = hh.manifest.domSegments) && void 0 !== Bh ? Bh : [] : "creatorGrants" === bh ? hh.creatorGrants : hh.manifest[bh]
        },
        th = (hh, bh, Bh) => Bh + (hh.length > 0 ? 1 : "domSegments" === bh.list ? Oh : 0);
      for (const Vh of bh) {
        const hh = (0, xh.g)(JSON.stringify(Vh.value));
        let bh = Hh(Wh.request, Vh.list);
        Wh.items.length > 0 && (Th + th(bh, Vh, hh) > Bh || bh.length >= kh) && (oh.push(Wh), Wh = {
          request: Rh(),
          items: []
        }, Th = nh, bh = Hh(Wh.request, Vh.list)), Th += th(bh, Vh, hh), "domSegments" === Vh.list && (Wh.request.manifest.domSegments = bh), bh.push(Vh.value), Wh.items.push(Vh)
      }
      return oh.push(Wh), oh
    }

    function Zh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh;
      return vh(hh, function(hh) {
        var bh;
        return [...hh.creatorGrants.map((hh => ({
          list: "creatorGrants",
          value: hh
        }))), ...hh.manifest.games.map((hh => ({
          list: "games",
          value: hh
        }))), ...hh.manifest.videoSegments.map((hh => ({
          list: "videoSegments",
          value: hh
        }))), ...hh.manifest.telemetrySegments.map((hh => ({
          list: "telemetrySegments",
          value: hh
        }))), ...(null !== (bh = hh.manifest.domSegments) && void 0 !== bh ? bh : []).map((hh => ({
          list: "domSegments",
          value: hh
        })))]
      }(hh), bh).map((hh => {
        let {
          request: bh
        } = hh;
        return bh
      }))
    }
  },
  43255: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh
    });
    class xh extends Error {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(hh), this.status = bh, this.storageCode = Bh
      }
    }
  },
  43234: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh,
      i: () => Oh,
      m: () => vh,
      n: () => xh
    });
    const xh = "/index/replay/timeline",
      Vh = 102400,
      kh = 100,
      Oh = 64,
      vh = 32768
  },
  43225: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      e: () => Zh,
      g: () => Vh,
      j: () => kh,
      l: () => xh,
      p: () => Oh
    });
    const xh = "/index/replay/segment-upload-url",
      Vh = "/index/replay/manifest";
    const kh = 65536;

    function Oh(hh) {
      return {
        count: Math.ceil(hh.segmentDurationMs / hh.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * hh.bitrate / 8 * (hh.partDurationMs / 1e3)) + 32768
      }
    }
    const vh = 24576,
      Zh = (Math.ceil(vh / 3), 432e5)
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);