export const id = 330;
export const ids = [330];
export const modules = {
  42862: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => dk
    });
    var Qk = Gk(7258);
    const hk = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function ck(kk) {
      return new Promise(((mk, Gk) => {
        kk.onsuccess = () => {
          mk(kk.result)
        }, kk.onerror = () => {
          Gk(kk.error)
        }
      }))
    }

    function xk(kk) {
      return new Promise(((mk, Gk) => {
        kk.oncomplete = () => {
          mk()
        }, kk.onerror = () => {
          Gk(kk.error)
        }, kk.onabort = () => {
          var mk;
          Gk(null !== (mk = kk.error) && void 0 !== mk ? mk : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Hk(kk) {
      return IDBKeyRange.bound([kk], [kk, []])
    }

    function Jk(kk, mk) {
      return IDBKeyRange.bound([kk, mk], [kk, mk, []])
    }
    class dk {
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
      putRecording(kk) {
        this.write(["recordings"], (mk => {
          mk.objectStore("recordings").put(kk)
        }))
      }
      putVideoSequence(kk, mk, Gk) {
        this.write(["recordings", "videoSequences"], (Qk => {
          Qk.objectStore("recordings").put(kk), Qk.objectStore("videoSequences").put({
            recordingId: kk.recordingId,
            segmentId: mk,
            sequence: Gk
          })
        }))
      }
      appendVideo(kk, mk) {
        this.write(["videoHeaders", "videoChunks"], (Gk => {
          Gk.objectStore("videoHeaders").put(kk);
          const Qk = Gk.objectStore("videoChunks");
          for (const kk of mk) Qk.put(kk)
        }))
      }
      putVideoProgress(kk, mk) {
        this.write(["videoProgress", "videoChunks"], (Gk => {
          if (Gk.objectStore("videoProgress").put(kk), mk > 0) {
            const {
              recordingId: Qk,
              segmentId: hk
            } = kk;
            Gk.objectStore("videoChunks").delete(IDBKeyRange.bound([Qk, hk, 0], [Qk, hk, mk], !1, !0))
          }
        }))
      }
      removeVideoChunks(kk, mk) {
        this.write(["videoChunks"], (Gk => {
          Gk.objectStore("videoChunks").delete(Jk(kk, mk))
        }))
      }
      removeVideo(kk, mk) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Gk => {
          Gk.objectStore("videoHeaders").delete([kk, mk]), Gk.objectStore("videoChunks").delete(Jk(kk, mk)), Gk.objectStore("videoSequences").delete([kk, mk]), Gk.objectStore("videoProgress").delete([kk, mk])
        }))
      }
      putTelemetry(kk) {
        this.write(["telemetry"], (mk => {
          mk.objectStore("telemetry").put(kk)
        }))
      }
      removeTelemetry(kk, mk) {
        this.write(["telemetry"], (Gk => {
          Gk.objectStore("telemetry").delete([kk, mk])
        }))
      }
      putDom(kk) {
        this.write(["dom"], (mk => {
          mk.objectStore("dom").put(kk)
        }))
      }
      queueDom(kk, mk, Gk) {
        this.write(["recordings", "dom", "domTail"], (Qk => {
          Qk.objectStore("recordings").put(kk), Qk.objectStore("dom").put(mk), Qk.objectStore("domTail").delete(Jk(mk.recordingId, Gk))
        }), (Qk => {
          console.warn(`Session replay couldn't journal page recording chunk ${mk.sequence}; a closing tab may lose it.`, Qk), this.write(["recordings", "domTail"], (Qk => {
            Qk.objectStore("recordings").put(kk), Qk.objectStore("domTail").delete(Jk(mk.recordingId, Gk))
          }))
        }))
      }
      putDomTail(kk) {
        this.tailRecordings.add(kk.recordingId), this.write(["domTail"], (mk => {
          mk.objectStore("domTail").put(kk)
        }))
      }
      removeDomTail(kk, mk) {
        this.write(["domTail"], (Gk => {
          Gk.objectStore("domTail").delete(Jk(kk, mk))
        }))
      }
      removeDom(kk, mk) {
        this.write(["dom"], (Gk => {
          Gk.objectStore("dom").delete([kk, mk])
        }))
      }
      putTimeline(kk) {
        this.write(["timeline"], (mk => {
          mk.objectStore("timeline").put(kk)
        }))
      }
      removeTimeline(kk, mk) {
        0 !== mk.length && this.write(["timeline"], (Gk => {
          const Qk = Gk.objectStore("timeline");
          for (const hk of mk) Qk.delete([kk, hk])
        }))
      }
      async listRecordings() {
        const kk = await this.open();
        return await ck(kk.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(kk) {
        const mk = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Gk = Hk(kk.recordingId),
          Qk = kk => ck(mk.objectStore(kk).getAll(Gk)),
          [hk, xk, Jk, dk, Zk, jk, Mk, nk] = await Promise.all([Qk("videoHeaders"), Qk("videoChunks"), Qk("videoSequences"), Qk("videoProgress"), Qk("telemetry"), Qk("dom"), Qk("domTail"), Qk("timeline")]);
        return {
          recording: kk,
          telemetry: Zk,
          dom: jk,
          domTails: Mk,
          timeline: nk,
          video: hk.map((kk => {
            var mk, Gk, Qk;
            return {
              header: kk,
              sequence: null !== (mk = null === (Gk = Jk.find((mk => mk.segmentId === kk.segmentId))) || void 0 === Gk ? void 0 : Gk.sequence) && void 0 !== mk ? mk : null,
              progress: null !== (Qk = dk.find((mk => mk.segmentId === kk.segmentId))) && void 0 !== Qk ? Qk : null,
              chunks: xk.filter((mk => mk.segmentId === kk.segmentId))
            }
          }))
        }
      }
      async deleteRecording(kk) {
        const mk = (await this.open()).transaction([...hk], "readwrite");
        mk.objectStore("recordings").delete(kk);
        for (const Gk of hk.slice(1)) mk.objectStore(Gk).delete(Hk(kk));
        await xk(mk)
      }
      async forgetSent(kk, mk) {
        const Gk = (await this.open()).transaction([...hk], "readwrite"),
          {
            recordingId: Qk
          } = kk;
        Gk.objectStore("recordings").put(kk);
        for (const hk of mk.videoSegmentIds) Gk.objectStore("videoHeaders").delete([Qk, hk]), Gk.objectStore("videoChunks").delete(Jk(Qk, hk)), Gk.objectStore("videoSequences").delete([Qk, hk]), Gk.objectStore("videoProgress").delete([Qk, hk]);
        for (const hk of mk.telemetrySequences) Gk.objectStore("telemetry").delete([Qk, hk]);
        for (const hk of mk.domSequences) Gk.objectStore("dom").delete([Qk, hk]);
        for (const hk of mk.domTailChunks) Gk.objectStore("domTail").delete(Jk(Qk, hk));
        for (const hk of mk.timelineUuids) Gk.objectStore("timeline").delete([Qk, hk]);
        await xk(Gk)
      }
      write(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk => {
          this.fail(kk)
        };
        if (this.failed) return;
        const Qk = Qk => {
          try {
            var hk;
            const ck = Qk.transaction(kk, "readwrite");
            mk(ck), null === (hk = ck.commit) || void 0 === hk || hk.call(ck), xk(ck).catch(Gk)
          } catch (ck) {
            Gk(ck)
          }
        };
        null === this.db ? this.open().then(Qk, (kk => {
          this.fail(kk)
        })) : Qk(this.db)
      }
      fail(kk) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", kk), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const kk = kk => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", kk)
        };
        try {
          const mk = this.db.transaction(["domTail"], "readwrite");
          for (const kk of this.tailRecordings) mk.objectStore("domTail").delete(Hk(kk));
          xk(mk).catch(kk)
        } catch (mk) {
          kk(mk)
        }
      }
      open() {
        return this.opening ??= new Promise(((kk, mk) => {
          const Gk = indexedDB.open(Qk.i, 5);
          Gk.onupgradeneeded = kk => {
            const mk = Gk.result;
            kk.oldVersion < 1 && (mk.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), mk.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), mk.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), mk.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), mk.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), kk.oldVersion < 2 && mk.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), kk.oldVersion < 3 && mk.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), kk.oldVersion < 4 && mk.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), mk.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let hk = !1;
          Gk.onblocked = () => {
            hk = !0, mk(new Error("An older tab holds the upload journal at an earlier version"))
          }, Gk.onsuccess = () => {
            hk ? Gk.result.close() : (this.db = Gk.result, this.db.onversionchange = () => {
              var kk;
              this.dropTails(), null === (kk = this.db) || void 0 === kk || kk.close(), this.db = null, this.opening = null
            }, kk(Gk.result))
          }, Gk.onerror = () => {
            mk(Gk.error)
          }
        })), this.opening
      }
    }
  },
  42829: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Jk,
      g: () => ck,
      h: () => Hk
    });
    var Qk = Gk(42820);
    const hk = new TextEncoder;

    function ck(kk, mk) {
      return new Blob([hk.encode(`${JSON.stringify(kk)}\n`), mk], {
        type: "text/plain"
      })
    }
    class xk {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = kk, this.relay = mk, this.nowMs = Gk, this.refused = !1, this.skipUntilMs = 0
      }
      async send(kk, mk, Gk, hk, xk) {
        if (this.goesDirect(mk, Gk)) return null;
        const Hk = ck({
            token: this.token,
            contentType: Gk,
            target: kk
          }, mk),
          Jk = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Hk,
            signal: hk
          };
        let dk;
        try {
          const kk = mk.byteLength <= Qk.b ? await Qk.e.fetch(this.relay.url, Jk, Hk.size, Gk) : await fetch(this.relay.url, Jk);
          if (!kk.ok) throw new Error(`HTTP ${kk.status}`);
          if (dk = await kk.json(), "refused" !== dk.outcome && ("forwarded" !== dk.outcome || !Number.isInteger(dk.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(dk)}`)
        } catch (Zk) {
          if (!0 === (null === xk || void 0 === xk ? void 0 : xk.aborted)) throw Zk;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", Zk), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === dk.outcome ? (console.info(`Session replay's part joiner refused to relay (${dk.reason}); uploading straight to storage.`), this.refused = !0, null) : dk.status
      }
      beacon(kk, mk, Gk, Qk) {
        if (this.goesDirect(mk, Gk)) return null;
        const hk = ck({
          token: this.token,
          contentType: Gk,
          target: kk
        }, mk);
        return Qk.sendUploadBeacon(this.relay.url, hk, hk.size)
      }
      goesDirect(kk, mk) {
        return this.refused || this.nowMs() < this.skipUntilMs || kk.byteLength > this.relay.maxBytes || "video/mp4" === mk
      }
    }

    function Hk(kk) {
      return void 0 === (null === kk || void 0 === kk ? void 0 : kk.relay) ? null : new xk(kk.token, kk.relay)
    }
    class Jk {
      constructor() {
        this.relays = new Map
      }
      for (kk) {
        let mk = this.relays.get(kk.recordingId);
        return void 0 === mk && (mk = Hk(kk.partJoiner), this.relays.set(kk.recordingId, mk)), mk
      }
    }
  },
  42843: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek,
      g: () => nk,
      h: () => Jk
    });
    var Qk = Gk(42820),
      hk = Gk(1450),
      ck = Gk(42837);
    const xk = 1024;

    function Hk(kk) {
      return 6e4 + Math.ceil(kk / 16384 * 1e3)
    }

    function Jk(kk, mk, Gk) {
      const hk = new FormData;
      let ck = mk.byteLength + xk;
      for (const [xk, Hk] of Object.entries(kk.fields)) hk.append(xk, Hk), ck += (0, Qk.f)(xk) + (0, Qk.f)(Hk);
      return hk.append("file", new Blob([mk], {
        type: Gk
      })), {
        form: hk,
        byteLength: ck
      }
    }

    function dk(kk, mk, Gk) {
      return new ck.d(`Segment ${kk} failed with ${mk}${null===Gk?"":` (${Gk})`}`, mk, Gk)
    }

    function Zk(kk) {
      if (kk < 200 || kk > 299) throw dk("POST", kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function jk(kk, mk) {
      if ((kk < 200 || kk > 299) && (!mk || 412 !== kk)) throw dk("PUT", kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Mk(kk) {
      var mk, Gk;
      if (kk.ok) return null;
      let Qk;
      try {
        Qk = await kk.text()
      } catch (hk) {
        return console.warn("Session replay couldn't read storage's error answer", hk), null
      }
      return null !== (mk = null === (Gk = /<Code>([^<]+)<\/Code>/.exec(Qk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : null
    }
    class nk {
      constructor(kk) {
        var mk;
        let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = kk, this.deadline = void 0, this.relay = void 0, this.deadline = Gk.deadline, this.relay = null !== (mk = Gk.relay) && void 0 !== mk ? mk : null
      }
      requestPutUrl(kk) {
        return this.presign(kk)
      }
      requestPostTargets(kk) {
        return this.presign(kk)
      }
      async presign(kk) {
        const mk = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(kk),
          signal: this.signal(6e4)
        });
        if (!mk.ok) throw new ck.d(`Segment presign failed with ${mk.status}`, mk.status);
        return await mk.json()
      }
      async put(kk, mk, Gk, hk) {
        const ck = await this.sendThroughRelay({
          method: "PUT",
          url: kk,
          ifNoneMatch: hk
        }, mk, Gk);
        if (null !== ck) return void jk(ck, hk);
        const xk = {
            method: "PUT",
            headers: {
              "Content-Type": Gk,
              ...hk ? {
                "If-None-Match": "*"
              } : {}
            },
            body: mk,
            signal: this.signal(Hk(mk.byteLength))
          },
          Jk = mk.byteLength <= Qk.b ? await Qk.e.fetch(kk, xk, mk.byteLength, Gk) : await fetch(kk, xk);
        jk(Jk.status, hk, await Mk(Jk))
      }
      async post(kk, mk, Gk) {
        const hk = await this.sendThroughRelay({
          method: "POST",
          url: kk.url,
          fields: kk.fields
        }, mk, Gk);
        if (null !== hk) return void Zk(hk);
        const {
          form: ck,
          byteLength: xk
        } = Jk(kk, mk, Gk), dk = {
          method: "POST",
          body: ck,
          signal: this.signal(Hk(xk))
        }, jk = xk <= Qk.b ? await Qk.e.fetch(kk.url, dk, xk, Gk) : await fetch(kk.url, dk);
        Zk(jk.status, await Mk(jk))
      }
      async sendThroughRelay(kk, mk, Gk) {
        return null === this.relay ? null : await this.relay.send(kk, mk, Gk, this.signal(Hk(mk.byteLength)), this.deadline)
      }
      signal(kk) {
        const mk = (0, hk.A)(kk);
        return void 0 === this.deadline ? mk : (0, hk.q)([this.deadline, mk])
      }
    }
    class ek {
      async requestPutUrl(kk) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(kk) {
        return {
          targets: Array.from({
            length: kk.parts.count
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
  42794: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => xk
    });
    var Qk = Gk(41397),
      hk = Gk.n(Qk);

    function ck() {
      return hk()('(()=>{var kk={8:(kk,mk,Gk)=>{function Qk(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function hk(kk){return kk instanceof Uint8Array&&(!Qk()||!Buffer.isBuffer(kk))}function ck(kk){return kk instanceof ArrayBuffer}function xk(kk){return!!Qk()&&Buffer.isBuffer(kk)}var Hk=Gk(14).b,Jk=Gk(23).c,dk="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";mk.b=function(kk){if(!hk(kk)&&!ck(kk)&&!xk(kk))throw new TypeError(dk);var mk=!1,Gk=!1;hk(kk)?mk=!0:ck(kk)&&(Gk=!0,kk=new Uint8Array(kk));var Qk,Hk,Zk,jk=new Jk(kk),Mk=jk.maxCompressedLength();if(mk?(Qk=new Uint8Array(Mk),Zk=jk.compressToBuffer(Qk)):Gk?(Qk=new ArrayBuffer(Mk),Hk=new Uint8Array(Qk),Zk=jk.compressToBuffer(Hk)):(Qk=Buffer.alloc(Mk),Zk=jk.compressToBuffer(Qk)),!Qk.slice){var nk=new Uint8Array(Array.prototype.slice.call(Qk,0,Zk));if(mk)return nk;if(Gk)return nk.buffer;throw new Error("Not implemented")}return Qk.slice(0,Zk)}},23:(kk,mk)=>{var Gk=new Array(15);function Qk(kk,mk){return 506832829*kk>>>mk}function hk(kk,mk){return kk[mk]+(kk[mk+1]<<8)+(kk[mk+2]<<16)+(kk[mk+3]<<24)}function ck(kk,mk,Gk){return kk[mk]===kk[Gk]&&kk[mk+1]===kk[Gk+1]&&kk[mk+2]===kk[Gk+2]&&kk[mk+3]===kk[Gk+3]}function xk(kk,mk,Gk,Qk,hk){return Gk<=60?(Qk[hk]=Gk-1<<2,hk+=1):Gk<256?(Qk[hk]=240,Qk[hk+1]=Gk-1,hk+=2):(Qk[hk]=244,Qk[hk+1]=Gk-1&255,Qk[hk+2]=Gk-1>>>8,hk+=3),function(kk,mk,Gk,Qk,hk){var ck;for(ck=0;ck<hk;ck++)Gk[Qk+ck]=kk[mk+ck]}(kk,mk,Qk,hk,Gk),hk+Gk}function Hk(kk,mk,Gk,Qk){return Qk<12&&Gk<2048?(kk[mk]=1+(Qk-4<<2)+(Gk>>>8<<5),kk[mk+1]=255&Gk,mk+2):(kk[mk]=2+(Qk-1<<2),kk[mk+1]=255&Gk,kk[mk+2]=Gk>>>8,mk+3)}function Jk(kk,mk,Gk,Qk){for(;Qk>=68;)mk=Hk(kk,mk,Gk,64),Qk-=64;return Qk>64&&(mk=Hk(kk,mk,Gk,60),Qk-=60),Hk(kk,mk,Gk,Qk)}function dk(kk,mk,Hk,dk,Zk){for(var jk=1;1<<jk<=Hk&&jk<=14;)jk+=1;var Mk=32-(jk-=1);"undefined"===typeof Gk[jk]&&(Gk[jk]=new Uint16Array(1<<jk));var nk,ek=Gk[jk];for(nk=0;nk<ek.length;nk++)ek[nk]=0;var Xk,Uk,gk,lk,pk,qk,Ck,Rk,Pk,Lk,ik=mk+Hk,Ik=mk,Tk=mk,vk=!0;if(Hk>=15)for(Xk=ik-15,gk=Qk(hk(kk,mk+=1),Mk);vk;){qk=32,lk=mk;do{if(Uk=gk,Ck=qk>>>5,qk+=1,lk=(mk=lk)+Ck,mk>Xk){vk=!1;break}gk=Qk(hk(kk,lk),Mk),pk=Ik+ek[Uk],ek[Uk]=mk-Ik}while(!ck(kk,mk,pk));if(!vk)break;Zk=xk(kk,Tk,mk-Tk,dk,Zk);do{for(Rk=mk,Pk=4;mk+Pk<ik&&kk[mk+Pk]===kk[pk+Pk];)Pk+=1;if(mk+=Pk,Zk=Jk(dk,Zk,Rk-pk,Pk),Tk=mk,mk>=Xk){vk=!1;break}ek[Qk(hk(kk,mk-1),Mk)]=mk-1-Ik,pk=Ik+ek[Lk=Qk(hk(kk,mk),Mk)],ek[Lk]=mk-Ik}while(ck(kk,mk,pk));if(!vk)break;gk=Qk(hk(kk,mk+=1),Mk)}return Tk<ik&&(Zk=xk(kk,Tk,ik-Tk,dk,Zk)),Zk}function Zk(kk){this.array=kk}Zk.prototype.maxCompressedLength=function(){var kk=this.array.length;return 32+kk+Math.floor(kk/6)},Zk.prototype.compressToBuffer=function(kk){var mk,Gk=this.array,Qk=Gk.length,hk=0,ck=0;for(ck=function(kk,mk,Gk){do{mk[Gk]=127&kk,(kk>>>=7)>0&&(mk[Gk]+=128),Gk+=1}while(kk>0);return Gk}(Qk,kk,ck);hk<Qk;)ck=dk(Gk,hk,mk=Math.min(Qk-hk,65536),kk,ck),hk+=mk;return ck},mk.c=Zk},14:(kk,mk)=>{var Gk=[0,255,65535,16777215,4294967295];function Qk(kk,mk,Gk,Qk,hk){var ck;for(ck=0;ck<hk;ck++)Gk[Qk+ck]=kk[mk+ck]}function hk(kk,mk,Gk,Qk){var hk;for(hk=0;hk<Qk;hk++)kk[mk+hk]=kk[mk-Gk+hk]}function ck(kk){this.array=kk,this.pos=0}ck.prototype.readUncompressedLength=function(){for(var kk,mk,Gk=0,Qk=0;Qk<32&&this.pos<this.array.length;){if(kk=this.array[this.pos],this.pos+=1,(mk=127&kk)<<Qk>>>Qk!==mk)return-1;if(Gk|=mk<<Qk,kk<128)return Gk;Qk+=7}return-1},ck.prototype.uncompressToBuffer=function(kk){for(var mk,ck,xk,Hk,Jk=this.array,dk=Jk.length,Zk=this.pos,jk=0;Zk<Jk.length;)if(mk=Jk[Zk],Zk+=1,0===(3&mk)){if((ck=1+(mk>>>2))>60){if(Zk+3>=dk)return!1;xk=ck-60,ck=1+((ck=Jk[Zk]+(Jk[Zk+1]<<8)+(Jk[Zk+2]<<16)+(Jk[Zk+3]<<24))&Gk[xk]),Zk+=xk}if(Zk+ck>dk)return!1;Qk(Jk,Zk,kk,jk,ck),Zk+=ck,jk+=ck}else{switch(3&mk){case 1:ck=4+(mk>>>2&7),Hk=Jk[Zk]+(mk>>>5<<8),Zk+=1;break;case 2:if(Zk+1>=dk)return!1;ck=1+(mk>>>2),Hk=Jk[Zk]+(Jk[Zk+1]<<8),Zk+=2;break;case 3:if(Zk+3>=dk)return!1;ck=1+(mk>>>2),Hk=Jk[Zk]+(Jk[Zk+1]<<8)+(Jk[Zk+2]<<16)+(Jk[Zk+3]<<24),Zk+=4}if(0===Hk||Hk>jk)return!1;hk(kk,jk,Hk,ck),jk+=ck}return!0},mk.b=ck}},mk={};var Gk=function Gk(Qk){var hk=mk[Qk];if(void 0!==hk)return hk.exports;var ck=mk[Qk]={exports:{}};return kk[Qk](ck,ck.exports,Gk),ck.exports}(8);function Qk(kk){const mk=(new TextEncoder).encode(kk);return{bytes:(0,Gk.b)(mk),inflatedBytes:mk.byteLength}}const hk=self;self.onmessage=kk=>{const{id:mk,text:Gk}=kk.data,ck={id:mk,...Qk(Gk)};hk.postMessage(ck,[ck.bytes.buffer])}})();', "Worker", void 0, Gk.p + "replayDomChunk.worker.451877cc.worker.js")
    }
    class xk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = kk, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(kk) {
        return new Promise(((mk, Gk) => {
          var Qk;
          const hk = null !== (Qk = this.worker) && void 0 !== Qk ? Qk : this.start();
          if (null === hk) return void Gk(this.failure);
          const ck = this.nextId++;
          this.waiting.set(ck, {
            resolve: mk,
            reject: Gk
          });
          const xk = {
            id: ck,
            text: kk
          };
          hk.postMessage(xk), this.watchdog ??= this.startWatchdog()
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
          this.worker = new ck
        } catch (kk) {
          return this.broke(`didn't start: ${String(kk)}`), null
        }
        return this.worker.onmessage = kk => {
          const {
            id: mk,
            bytes: Gk,
            inflatedBytes: Qk
          } = kk.data, hk = this.waiting.get(mk);
          this.waiting.delete(mk), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === hk || void 0 === hk || hk.resolve({
            bytes: Gk,
            inflatedBytes: Qk
          })
        }, this.worker.onerror = kk => {
          this.broke(kk.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const kk = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - kk > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(kk) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${kk}`), this.fail(new Error(`page recording worker failed: ${kk}`))
      }
      fail(kk) {
        var mk;
        this.failure ??= kk, this.stopWatchdog(), null === (mk = this.worker) || void 0 === mk || mk.terminate(), this.worker = null;
        for (const {
            reject: Gk
          }
          of this.waiting.values()) Gk(kk);
        this.waiting.clear()
      }
    }
  },
  42774: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk
    });
    var Qk = Gk(42779);

    function hk(kk) {
      const mk = (new TextEncoder).encode(kk);
      return {
        bytes: (0, Qk.e)(mk),
        inflatedBytes: mk.byteLength
      }
    }
  },
  42802: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => ck
    });
    const Qk = 20;
    let hk = Date.now() - performance.now();

    function ck() {
      const kk = performance.now(),
        mk = Date.now();
      return Math.abs(mk - (kk + hk)) > Qk && (hk = mk - kk), kk + hk
    }
  },
  42804: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(42811),
      hk = Gk(42817),
      ck = Gk(1439);

    function xk() {
      return {
        segmentUploadUrl: `${ck.clientSideServerUrls.indexUrl}${Qk.p}`,
        manifestUrl: `${ck.clientSideServerUrls.indexUrl}${Qk.i}`,
        timeline: {
          url: `${ck.clientSideServerUrls.indexUrl}${hk.m}`,
          maxEvents: hk.d,
          maxBodyBytes: hk.b
        }
      }
    }
  },
  42820: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      e: () => xk,
      f: () => ck
    });
    var Qk = Gk(2180);
    const hk = 32768;

    function ck(kk) {
      return (new TextEncoder).encode(kk).byteLength
    }
    const xk = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(kk, mk, Gk, hk, ck) {
        if (this.inFlightBytes + Gk > 49152) return await fetch(kk, mk);
        this.inFlightBytes += Gk, this.countLabel(hk, 1), null === ck || void 0 === ck || ck(!0);
        const xk = () => {
          this.inFlightBytes -= Gk, this.countLabel(hk, -1)
        };
        let Hk;
        try {
          Hk = await fetch(kk, {
            ...mk,
            keepalive: !0
          })
        } catch (dk) {
          var Jk;
          if (xk(), null !== (Jk = mk.signal) && void 0 !== Jk && Jk.aborted || (0, Qk.b)()) throw dk;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", dk), null === ck || void 0 === ck || ck(!1), await fetch(kk, mk)
        }
        return xk(), Hk
      }
      isInFlight(kk) {
        var mk;
        return (null !== (mk = this.inFlightLabels.get(kk)) && void 0 !== mk ? mk : 0) > 0
      }
      sendBeacon(kk, mk) {
        const Gk = ck(mk);
        return !(this.inFlightBytes + Gk > 57344) && this.beaconSent(navigator.sendBeacon(kk, new Blob([mk], {
          type: "text/plain"
        })), Gk)
      }
      sendUploadBeacon(kk, mk, Gk) {
        return !(this.inFlightBytes + Gk > 40960) && this.beaconSent(navigator.sendBeacon(kk, mk), Gk)
      }
      countLabel(kk, mk) {
        var Gk;
        void 0 !== kk && this.inFlightLabels.set(kk, (null !== (Gk = this.inFlightLabels.get(kk)) && void 0 !== Gk ? Gk : 0) + mk)
      }
      beaconSent(kk, mk) {
        return kk && (this.inFlightBytes += mk, setTimeout((() => {
          this.inFlightBytes -= mk
        }), 1e4)), kk
      }
    }
  },
  42825: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(42820),
      hk = Gk(1450);
    const ck = 6e4;
    async function xk(kk, mk) {
      const Gk = JSON.stringify(mk);
      try {
        const mk = await Qk.e.fetch(kk, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Gk,
          signal: (0, hk.A)(ck)
        }, (0, Qk.f)(Gk));
        return await async function(kk) {
          if (!kk.ok) return 413 === kk.status ? "refused" : "retryLater";
          const mk = await kk.json();
          return "rejected" in mk ? (console.warn(`Session replay manifest refused: ${mk.reason}`), mk.retryable ? "retryLater" : "refused") : "uploaded"
        }(mk)
      } catch (xk) {
        return console.warn("Session replay manifest upload failed.", xk), "retryLater"
      }
    }
  },
  42827: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      e: () => Jk
    });
    var Qk = Gk(42820);
    const hk = 16384,
      ck = 100,
      xk = (0, Qk.f)(',"domSegments":[]');

    function Hk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hk;
      const {
        domSegments: Hk,
        ...Jk
      } = kk.manifest, dk = () => ({
        ...kk,
        manifest: {
          ...Jk,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), Zk = (0, Qk.f)(JSON.stringify(dk())), jk = [];
      let Mk = {
          request: dk(),
          items: []
        },
        nk = Zk;
      const ek = (kk, mk) => {
          var Gk;
          return "domSegments" === mk ? null !== (Gk = kk.manifest.domSegments) && void 0 !== Gk ? Gk : [] : "creatorGrants" === mk ? kk.creatorGrants : kk.manifest[mk]
        },
        Xk = (kk, mk, Gk) => Gk + (kk.length > 0 ? 1 : "domSegments" === mk.list ? xk : 0);
      for (const hk of mk) {
        const kk = (0, Qk.f)(JSON.stringify(hk.value));
        let mk = ek(Mk.request, hk.list);
        Mk.items.length > 0 && (nk + Xk(mk, hk, kk) > Gk || mk.length >= ck) && (jk.push(Mk), Mk = {
          request: dk(),
          items: []
        }, nk = Zk, mk = ek(Mk.request, hk.list)), nk += Xk(mk, hk, kk), "domSegments" === hk.list && (Mk.request.manifest.domSegments = mk), mk.push(hk.value), Mk.items.push(hk)
      }
      return jk.push(Mk), jk
    }

    function Jk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk;
      return Hk(kk, function(kk) {
        var mk;
        return [...kk.creatorGrants.map((kk => ({
          list: "creatorGrants",
          value: kk
        }))), ...kk.manifest.games.map((kk => ({
          list: "games",
          value: kk
        }))), ...kk.manifest.videoSegments.map((kk => ({
          list: "videoSegments",
          value: kk
        }))), ...kk.manifest.telemetrySegments.map((kk => ({
          list: "telemetrySegments",
          value: kk
        }))), ...(null !== (mk = kk.manifest.domSegments) && void 0 !== mk ? mk : []).map((kk => ({
          list: "domSegments",
          value: kk
        })))]
      }(kk), mk).map((kk => {
        let {
          request: mk
        } = kk;
        return mk
      }))
    }
  },
  42837: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk
    });
    class Qk extends Error {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(kk), this.status = mk, this.storageCode = Gk
      }
    }
  },
  42817: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => hk,
      d: () => ck,
      h: () => xk,
      l: () => Hk,
      m: () => Qk
    });
    const Qk = "/index/replay/timeline",
      hk = 102400,
      ck = 100,
      xk = 64,
      Hk = 32768
  },
  42811: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      g: () => Jk,
      i: () => hk,
      m: () => ck,
      p: () => Qk,
      r: () => xk
    });
    const Qk = "/index/replay/segment-upload-url",
      hk = "/index/replay/manifest";
    const ck = 65536;

    function xk(kk) {
      return {
        count: Math.ceil(kk.segmentDurationMs / kk.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * kk.bitrate / 8 * (kk.partDurationMs / 1e3)) + 32768
      }
    }
    const Hk = 24576,
      Jk = (Math.ceil(Hk / 3), 432e5)
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);