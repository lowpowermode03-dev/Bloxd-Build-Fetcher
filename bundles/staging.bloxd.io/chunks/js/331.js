export const id = 331;
export const ids = [331];
export const modules = {
  42914: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt
    });
    var kt = Bt(7440);
    const St = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Nt(tt) {
      return new Promise(((rt, Bt) => {
        tt.onsuccess = () => {
          rt(tt.result)
        }, tt.onerror = () => {
          Bt(tt.error)
        }
      }))
    }

    function gt(tt) {
      return new Promise(((rt, Bt) => {
        tt.oncomplete = () => {
          rt()
        }, tt.onerror = () => {
          Bt(tt.error)
        }, tt.onabort = () => {
          var rt;
          Bt(null !== (rt = tt.error) && void 0 !== rt ? rt : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function Lt(tt) {
      return IDBKeyRange.bound([tt], [tt, []])
    }

    function Yt(tt, rt) {
      return IDBKeyRange.bound([tt, rt], [tt, rt, []])
    }
    class Dt {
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
      putRecording(tt) {
        this.write(["recordings"], (rt => {
          rt.objectStore("recordings").put(tt)
        }))
      }
      putVideoSequence(tt, rt, Bt) {
        this.write(["recordings", "videoSequences"], (kt => {
          kt.objectStore("recordings").put(tt), kt.objectStore("videoSequences").put({
            recordingId: tt.recordingId,
            segmentId: rt,
            sequence: Bt
          })
        }))
      }
      appendVideo(tt, rt) {
        this.write(["videoHeaders", "videoChunks"], (Bt => {
          Bt.objectStore("videoHeaders").put(tt);
          const kt = Bt.objectStore("videoChunks");
          for (const tt of rt) kt.put(tt)
        }))
      }
      putVideoProgress(tt, rt) {
        this.write(["videoProgress", "videoChunks"], (Bt => {
          if (Bt.objectStore("videoProgress").put(tt), rt > 0) {
            const {
              recordingId: kt,
              segmentId: St
            } = tt;
            Bt.objectStore("videoChunks").delete(IDBKeyRange.bound([kt, St, 0], [kt, St, rt], !1, !0))
          }
        }))
      }
      removeVideoChunks(tt, rt) {
        this.write(["videoChunks"], (Bt => {
          Bt.objectStore("videoChunks").delete(Yt(tt, rt))
        }))
      }
      removeVideo(tt, rt) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Bt => {
          Bt.objectStore("videoHeaders").delete([tt, rt]), Bt.objectStore("videoChunks").delete(Yt(tt, rt)), Bt.objectStore("videoSequences").delete([tt, rt]), Bt.objectStore("videoProgress").delete([tt, rt])
        }))
      }
      putTelemetry(tt) {
        this.write(["telemetry"], (rt => {
          rt.objectStore("telemetry").put(tt)
        }))
      }
      removeTelemetry(tt, rt) {
        this.write(["telemetry"], (Bt => {
          Bt.objectStore("telemetry").delete([tt, rt])
        }))
      }
      putDom(tt) {
        this.write(["dom"], (rt => {
          rt.objectStore("dom").put(tt)
        }))
      }
      queueDom(tt, rt, Bt) {
        this.write(["recordings", "dom", "domTail"], (kt => {
          kt.objectStore("recordings").put(tt), kt.objectStore("dom").put(rt), kt.objectStore("domTail").delete(Yt(rt.recordingId, Bt))
        }), (kt => {
          console.warn(`Session replay couldn't journal page recording chunk ${rt.sequence}; a closing tab may lose it.`, kt), this.write(["recordings", "domTail"], (kt => {
            kt.objectStore("recordings").put(tt), kt.objectStore("domTail").delete(Yt(rt.recordingId, Bt))
          }))
        }))
      }
      putDomTail(tt) {
        this.tailRecordings.add(tt.recordingId), this.write(["domTail"], (rt => {
          rt.objectStore("domTail").put(tt)
        }))
      }
      removeDomTail(tt, rt) {
        this.write(["domTail"], (Bt => {
          Bt.objectStore("domTail").delete(Yt(tt, rt))
        }))
      }
      removeDom(tt, rt) {
        this.write(["dom"], (Bt => {
          Bt.objectStore("dom").delete([tt, rt])
        }))
      }
      putTimeline(tt) {
        this.write(["timeline"], (rt => {
          rt.objectStore("timeline").put(tt)
        }))
      }
      removeTimeline(tt, rt) {
        0 !== rt.length && this.write(["timeline"], (Bt => {
          const kt = Bt.objectStore("timeline");
          for (const St of rt) kt.delete([tt, St])
        }))
      }
      async listRecordings() {
        const tt = await this.open();
        return await Nt(tt.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(tt) {
        const rt = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Bt = Lt(tt.recordingId),
          kt = tt => Nt(rt.objectStore(tt).getAll(Bt)),
          [St, gt, Yt, Dt, dt, xt, nt, Ut] = await Promise.all([kt("videoHeaders"), kt("videoChunks"), kt("videoSequences"), kt("videoProgress"), kt("telemetry"), kt("dom"), kt("domTail"), kt("timeline")]);
        return {
          recording: tt,
          telemetry: dt,
          dom: xt,
          domTails: nt,
          timeline: Ut,
          video: St.map((tt => {
            var rt, Bt, kt;
            return {
              header: tt,
              sequence: null !== (rt = null === (Bt = Yt.find((rt => rt.segmentId === tt.segmentId))) || void 0 === Bt ? void 0 : Bt.sequence) && void 0 !== rt ? rt : null,
              progress: null !== (kt = Dt.find((rt => rt.segmentId === tt.segmentId))) && void 0 !== kt ? kt : null,
              chunks: gt.filter((rt => rt.segmentId === tt.segmentId))
            }
          }))
        }
      }
      async deleteRecording(tt) {
        const rt = (await this.open()).transaction([...St], "readwrite");
        rt.objectStore("recordings").delete(tt);
        for (const Bt of St.slice(1)) rt.objectStore(Bt).delete(Lt(tt));
        await gt(rt)
      }
      async forgetSent(tt, rt) {
        const Bt = (await this.open()).transaction([...St], "readwrite"),
          {
            recordingId: kt
          } = tt;
        Bt.objectStore("recordings").put(tt);
        for (const St of rt.videoSegmentIds) Bt.objectStore("videoHeaders").delete([kt, St]), Bt.objectStore("videoChunks").delete(Yt(kt, St)), Bt.objectStore("videoSequences").delete([kt, St]), Bt.objectStore("videoProgress").delete([kt, St]);
        for (const St of rt.telemetrySequences) Bt.objectStore("telemetry").delete([kt, St]);
        for (const St of rt.domSequences) Bt.objectStore("dom").delete([kt, St]);
        for (const St of rt.domTailChunks) Bt.objectStore("domTail").delete(Yt(kt, St));
        for (const St of rt.timelineUuids) Bt.objectStore("timeline").delete([kt, St]);
        await gt(Bt)
      }
      write(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt => {
          this.fail(tt)
        };
        if (this.failed) return;
        const kt = kt => {
          try {
            var St;
            const Nt = kt.transaction(tt, "readwrite");
            rt(Nt), null === (St = Nt.commit) || void 0 === St || St.call(Nt), gt(Nt).catch(Bt)
          } catch (Nt) {
            Bt(Nt)
          }
        };
        null === this.db ? this.open().then(kt, (tt => {
          this.fail(tt)
        })) : kt(this.db)
      }
      fail(tt) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", tt), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const tt = tt => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", tt)
        };
        try {
          const rt = this.db.transaction(["domTail"], "readwrite");
          for (const tt of this.tailRecordings) rt.objectStore("domTail").delete(Lt(tt));
          gt(rt).catch(tt)
        } catch (rt) {
          tt(rt)
        }
      }
      open() {
        return this.opening ??= new Promise(((tt, rt) => {
          const Bt = indexedDB.open(kt.k, 5);
          Bt.onupgradeneeded = tt => {
            const rt = Bt.result;
            tt.oldVersion < 1 && (rt.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), rt.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), rt.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), rt.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), rt.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), tt.oldVersion < 2 && rt.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), tt.oldVersion < 3 && rt.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), tt.oldVersion < 4 && rt.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), rt.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let St = !1;
          Bt.onblocked = () => {
            St = !0, rt(new Error("An older tab holds the upload journal at an earlier version"))
          }, Bt.onsuccess = () => {
            St ? Bt.result.close() : (this.db = Bt.result, this.db.onversionchange = () => {
              var tt;
              this.dropTails(), null === (tt = this.db) || void 0 === tt || tt.close(), this.db = null, this.opening = null
            }, tt(Bt.result))
          }, Bt.onerror = () => {
            rt(Bt.error)
          }
        })), this.opening
      }
    }
  },
  42876: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      d: () => Nt,
      h: () => Lt
    });
    var kt = Bt(42864);
    const St = new TextEncoder;

    function Nt(tt, rt) {
      return new Blob([St.encode(`${JSON.stringify(tt)}\n`), rt], {
        type: "text/plain"
      })
    }
    class gt {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = tt, this.relay = rt, this.nowMs = Bt, this.refused = !1, this.skipUntilMs = 0
      }
      async send(tt, rt, Bt, St, gt) {
        if (this.goesDirect(rt, Bt)) return null;
        const Lt = Nt({
            token: this.token,
            contentType: Bt,
            target: tt
          }, rt),
          Yt = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: Lt,
            signal: St
          };
        let Dt;
        try {
          const tt = rt.byteLength <= kt.d ? await kt.e.fetch(this.relay.url, Yt, Lt.size, Bt) : await fetch(this.relay.url, Yt);
          if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
          if (Dt = await tt.json(), "refused" !== Dt.outcome && ("forwarded" !== Dt.outcome || !Number.isInteger(Dt.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Dt)}`)
        } catch (dt) {
          if (!0 === (null === gt || void 0 === gt ? void 0 : gt.aborted)) throw dt;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", dt), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Dt.outcome ? (console.info(`Session replay's part joiner refused to relay (${Dt.reason}); uploading straight to storage.`), this.refused = !0, null) : Dt.status
      }
      beacon(tt, rt, Bt, kt) {
        if (this.goesDirect(rt, Bt)) return null;
        const St = Nt({
          token: this.token,
          contentType: Bt,
          target: tt
        }, rt);
        return kt.sendUploadBeacon(this.relay.url, St, St.size)
      }
      goesDirect(tt, rt) {
        return this.refused || this.nowMs() < this.skipUntilMs || tt.byteLength > this.relay.maxBytes || "video/mp4" === rt
      }
    }

    function Lt(tt) {
      return void 0 === (null === tt || void 0 === tt ? void 0 : tt.relay) ? null : new gt(tt.token, tt.relay)
    }
    class Yt {
      constructor() {
        this.relays = new Map
      }
      for (tt) {
        let rt = this.relays.get(tt.recordingId);
        return void 0 === rt && (rt = Lt(tt.partJoiner), this.relays.set(tt.recordingId, rt)), rt
      }
    }
  },
  42893: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Mt,
      f: () => Ut,
      j: () => Yt
    });
    var kt = Bt(42864),
      St = Bt(1487),
      Nt = Bt(42884);
    const gt = 1024;

    function Lt(tt) {
      return 6e4 + Math.ceil(tt / 16384 * 1e3)
    }

    function Yt(tt, rt, Bt) {
      const St = new FormData;
      let Nt = rt.byteLength + gt;
      for (const [gt, Lt] of Object.entries(tt.fields)) St.append(gt, Lt), Nt += (0, kt.i)(gt) + (0, kt.i)(Lt);
      return St.append("file", new Blob([rt], {
        type: Bt
      })), {
        form: St,
        byteLength: Nt
      }
    }

    function Dt(tt, rt, Bt) {
      return new Nt.b(`Segment ${tt} failed with ${rt}${null===Bt?"":` (${Bt})`}`, rt, Bt)
    }

    function dt(tt) {
      if (tt < 200 || tt > 299) throw Dt("POST", tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function xt(tt, rt) {
      if ((tt < 200 || tt > 299) && (!rt || 412 !== tt)) throw Dt("PUT", tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function nt(tt) {
      var rt, Bt;
      if (tt.ok) return null;
      let kt;
      try {
        kt = await tt.text()
      } catch (St) {
        return console.warn("Session replay couldn't read storage's error answer", St), null
      }
      return null !== (rt = null === (Bt = /<Code>([^<]+)<\/Code>/.exec(kt)) || void 0 === Bt ? void 0 : Bt[1]) && void 0 !== rt ? rt : null
    }
    class Ut {
      constructor(tt) {
        var rt;
        let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = tt, this.deadline = void 0, this.relay = void 0, this.deadline = Bt.deadline, this.relay = null !== (rt = Bt.relay) && void 0 !== rt ? rt : null
      }
      requestPutUrl(tt) {
        return this.presign(tt)
      }
      requestPostTargets(tt) {
        return this.presign(tt)
      }
      async presign(tt) {
        const rt = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(tt),
          signal: this.signal(6e4)
        });
        if (!rt.ok) throw new Nt.b(`Segment presign failed with ${rt.status}`, rt.status);
        return await rt.json()
      }
      async put(tt, rt, Bt, St) {
        const Nt = await this.sendThroughRelay({
          method: "PUT",
          url: tt,
          ifNoneMatch: St
        }, rt, Bt);
        if (null !== Nt) return void xt(Nt, St);
        const gt = {
            method: "PUT",
            headers: {
              "Content-Type": Bt,
              ...St ? {
                "If-None-Match": "*"
              } : {}
            },
            body: rt,
            signal: this.signal(Lt(rt.byteLength))
          },
          Yt = rt.byteLength <= kt.d ? await kt.e.fetch(tt, gt, rt.byteLength, Bt) : await fetch(tt, gt);
        xt(Yt.status, St, await nt(Yt))
      }
      async post(tt, rt, Bt) {
        const St = await this.sendThroughRelay({
          method: "POST",
          url: tt.url,
          fields: tt.fields
        }, rt, Bt);
        if (null !== St) return void dt(St);
        const {
          form: Nt,
          byteLength: gt
        } = Yt(tt, rt, Bt), Dt = {
          method: "POST",
          body: Nt,
          signal: this.signal(Lt(gt))
        }, xt = gt <= kt.d ? await kt.e.fetch(tt.url, Dt, gt, Bt) : await fetch(tt.url, Dt);
        dt(xt.status, await nt(xt))
      }
      async sendThroughRelay(tt, rt, Bt) {
        return null === this.relay ? null : await this.relay.send(tt, rt, Bt, this.signal(Lt(rt.byteLength)), this.deadline)
      }
      signal(tt) {
        const rt = (0, St.t)(tt);
        return void 0 === this.deadline ? rt : (0, St.l)([this.deadline, rt])
      }
    }
    class Mt {
      async requestPutUrl(tt) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(tt) {
        return {
          targets: Array.from({
            length: tt.parts.count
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
  42831: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(41596),
      St = Bt.n(kt);

    function Nt() {
      return St()('(()=>{var tt={10:(tt,rt,Bt)=>{function kt(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function St(tt){return tt instanceof Uint8Array&&(!kt()||!Buffer.isBuffer(tt))}function Nt(tt){return tt instanceof ArrayBuffer}function gt(tt){return!!kt()&&Buffer.isBuffer(tt)}var Lt=Bt(16).b,Yt=Bt(25).b,Dt="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";rt.b=function(tt){if(!St(tt)&&!Nt(tt)&&!gt(tt))throw new TypeError(Dt);var rt=!1,Bt=!1;St(tt)?rt=!0:Nt(tt)&&(Bt=!0,tt=new Uint8Array(tt));var kt,Lt,dt,xt=new Yt(tt),nt=xt.maxCompressedLength();if(rt?(kt=new Uint8Array(nt),dt=xt.compressToBuffer(kt)):Bt?(kt=new ArrayBuffer(nt),Lt=new Uint8Array(kt),dt=xt.compressToBuffer(Lt)):(kt=Buffer.alloc(nt),dt=xt.compressToBuffer(kt)),!kt.slice){var Ut=new Uint8Array(Array.prototype.slice.call(kt,0,dt));if(rt)return Ut;if(Bt)return Ut.buffer;throw new Error("Not implemented")}return kt.slice(0,dt)}},25:(tt,rt)=>{var Bt=new Array(15);function kt(tt,rt){return 506832829*tt>>>rt}function St(tt,rt){return tt[rt]+(tt[rt+1]<<8)+(tt[rt+2]<<16)+(tt[rt+3]<<24)}function Nt(tt,rt,Bt){return tt[rt]===tt[Bt]&&tt[rt+1]===tt[Bt+1]&&tt[rt+2]===tt[Bt+2]&&tt[rt+3]===tt[Bt+3]}function gt(tt,rt,Bt,kt,St){return Bt<=60?(kt[St]=Bt-1<<2,St+=1):Bt<256?(kt[St]=240,kt[St+1]=Bt-1,St+=2):(kt[St]=244,kt[St+1]=Bt-1&255,kt[St+2]=Bt-1>>>8,St+=3),function(tt,rt,Bt,kt,St){var Nt;for(Nt=0;Nt<St;Nt++)Bt[kt+Nt]=tt[rt+Nt]}(tt,rt,kt,St,Bt),St+Bt}function Lt(tt,rt,Bt,kt){return kt<12&&Bt<2048?(tt[rt]=1+(kt-4<<2)+(Bt>>>8<<5),tt[rt+1]=255&Bt,rt+2):(tt[rt]=2+(kt-1<<2),tt[rt+1]=255&Bt,tt[rt+2]=Bt>>>8,rt+3)}function Yt(tt,rt,Bt,kt){for(;kt>=68;)rt=Lt(tt,rt,Bt,64),kt-=64;return kt>64&&(rt=Lt(tt,rt,Bt,60),kt-=60),Lt(tt,rt,Bt,kt)}function Dt(tt,rt,Lt,Dt,dt){for(var xt=1;1<<xt<=Lt&&xt<=14;)xt+=1;var nt=32-(xt-=1);"undefined"===typeof Bt[xt]&&(Bt[xt]=new Uint16Array(1<<xt));var Ut,Mt=Bt[xt];for(Ut=0;Ut<Mt.length;Ut++)Mt[Ut]=0;var it,Wt,ft,Kt,Zt,Xt,Qt,wt,ht,Ot,jt=rt+Lt,Pt=rt,ct=rt,bt=!0;if(Lt>=15)for(it=jt-15,ft=kt(St(tt,rt+=1),nt);bt;){Xt=32,Kt=rt;do{if(Wt=ft,Qt=Xt>>>5,Xt+=1,Kt=(rt=Kt)+Qt,rt>it){bt=!1;break}ft=kt(St(tt,Kt),nt),Zt=Pt+Mt[Wt],Mt[Wt]=rt-Pt}while(!Nt(tt,rt,Zt));if(!bt)break;dt=gt(tt,ct,rt-ct,Dt,dt);do{for(wt=rt,ht=4;rt+ht<jt&&tt[rt+ht]===tt[Zt+ht];)ht+=1;if(rt+=ht,dt=Yt(Dt,dt,wt-Zt,ht),ct=rt,rt>=it){bt=!1;break}Mt[kt(St(tt,rt-1),nt)]=rt-1-Pt,Zt=Pt+Mt[Ot=kt(St(tt,rt),nt)],Mt[Ot]=rt-Pt}while(Nt(tt,rt,Zt));if(!bt)break;ft=kt(St(tt,rt+=1),nt)}return ct<jt&&(dt=gt(tt,ct,jt-ct,Dt,dt)),dt}function dt(tt){this.array=tt}dt.prototype.maxCompressedLength=function(){var tt=this.array.length;return 32+tt+Math.floor(tt/6)},dt.prototype.compressToBuffer=function(tt){var rt,Bt=this.array,kt=Bt.length,St=0,Nt=0;for(Nt=function(tt,rt,Bt){do{rt[Bt]=127&tt,(tt>>>=7)>0&&(rt[Bt]+=128),Bt+=1}while(tt>0);return Bt}(kt,tt,Nt);St<kt;)Nt=Dt(Bt,St,rt=Math.min(kt-St,65536),tt,Nt),St+=rt;return Nt},rt.b=dt},16:(tt,rt)=>{var Bt=[0,255,65535,16777215,4294967295];function kt(tt,rt,Bt,kt,St){var Nt;for(Nt=0;Nt<St;Nt++)Bt[kt+Nt]=tt[rt+Nt]}function St(tt,rt,Bt,kt){var St;for(St=0;St<kt;St++)tt[rt+St]=tt[rt-Bt+St]}function Nt(tt){this.array=tt,this.pos=0}Nt.prototype.readUncompressedLength=function(){for(var tt,rt,Bt=0,kt=0;kt<32&&this.pos<this.array.length;){if(tt=this.array[this.pos],this.pos+=1,(rt=127&tt)<<kt>>>kt!==rt)return-1;if(Bt|=rt<<kt,tt<128)return Bt;kt+=7}return-1},Nt.prototype.uncompressToBuffer=function(tt){for(var rt,Nt,gt,Lt,Yt=this.array,Dt=Yt.length,dt=this.pos,xt=0;dt<Yt.length;)if(rt=Yt[dt],dt+=1,0===(3&rt)){if((Nt=1+(rt>>>2))>60){if(dt+3>=Dt)return!1;gt=Nt-60,Nt=1+((Nt=Yt[dt]+(Yt[dt+1]<<8)+(Yt[dt+2]<<16)+(Yt[dt+3]<<24))&Bt[gt]),dt+=gt}if(dt+Nt>Dt)return!1;kt(Yt,dt,tt,xt,Nt),dt+=Nt,xt+=Nt}else{switch(3&rt){case 1:Nt=4+(rt>>>2&7),Lt=Yt[dt]+(rt>>>5<<8),dt+=1;break;case 2:if(dt+1>=Dt)return!1;Nt=1+(rt>>>2),Lt=Yt[dt]+(Yt[dt+1]<<8),dt+=2;break;case 3:if(dt+3>=Dt)return!1;Nt=1+(rt>>>2),Lt=Yt[dt]+(Yt[dt+1]<<8)+(Yt[dt+2]<<16)+(Yt[dt+3]<<24),dt+=4}if(0===Lt||Lt>xt)return!1;St(tt,xt,Lt,Nt),xt+=Nt}return!0},rt.b=Nt}},rt={};var Bt=function Bt(kt){var St=rt[kt];if(void 0!==St)return St.exports;var Nt=rt[kt]={exports:{}};return tt[kt](Nt,Nt.exports,Bt),Nt.exports}(10);function kt(tt){const rt=(new TextEncoder).encode(tt);return{bytes:(0,Bt.b)(rt),inflatedBytes:rt.byteLength}}const St=self;self.onmessage=tt=>{const{id:rt,text:Bt}=tt.data,Nt={id:rt,...kt(Bt)};St.postMessage(Nt,[Nt.bytes.buffer])}})();', "Worker", void 0, Bt.p + "replayDomChunk.worker.2ef0cb14.worker.js")
    }
    class gt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = tt, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(tt) {
        return new Promise(((rt, Bt) => {
          var kt;
          const St = null !== (kt = this.worker) && void 0 !== kt ? kt : this.start();
          if (null === St) return void Bt(this.failure);
          const Nt = this.nextId++;
          this.waiting.set(Nt, {
            resolve: rt,
            reject: Bt
          });
          const gt = {
            id: Nt,
            text: tt
          };
          St.postMessage(gt), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Nt
        } catch (tt) {
          return this.broke(`didn't start: ${String(tt)}`), null
        }
        return this.worker.onmessage = tt => {
          const {
            id: rt,
            bytes: Bt,
            inflatedBytes: kt
          } = tt.data, St = this.waiting.get(rt);
          this.waiting.delete(rt), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === St || void 0 === St || St.resolve({
            bytes: Bt,
            inflatedBytes: kt
          })
        }, this.worker.onerror = tt => {
          this.broke(tt.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const tt = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - tt > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(tt) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${tt}`), this.fail(new Error(`page recording worker failed: ${tt}`))
      }
      fail(tt) {
        var rt;
        this.failure ??= tt, this.stopWatchdog(), null === (rt = this.worker) || void 0 === rt || rt.terminate(), this.worker = null;
        for (const {
            reject: Bt
          }
          of this.waiting.values()) Bt(tt);
        this.waiting.clear()
      }
    }
  },
  42812: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(42814);

    function St(tt) {
      const rt = (new TextEncoder).encode(tt);
      return {
        bytes: (0, kt.c)(rt),
        inflatedBytes: rt.byteLength
      }
    }
  },
  42835: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Nt
    });
    const kt = 20;
    let St = Date.now() - performance.now();

    function Nt() {
      const tt = performance.now(),
        rt = Date.now();
      return Math.abs(rt - (tt + St)) > kt && (St = rt - tt), tt + St
    }
  },
  42843: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(42852),
      St = Bt(42859),
      Nt = Bt(1465);

    function gt() {
      return {
        segmentUploadUrl: `${Nt.clientSideServerUrls.indexUrl}${kt.l}`,
        manifestUrl: `${Nt.clientSideServerUrls.indexUrl}${kt.i}`,
        timeline: {
          url: `${Nt.clientSideServerUrls.indexUrl}${St.l}`,
          maxEvents: St.d,
          maxBodyBytes: St.c
        }
      }
    }
  },
  42864: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      e: () => gt,
      i: () => Nt
    });
    var kt = Bt(2207);
    const St = 32768;

    function Nt(tt) {
      return (new TextEncoder).encode(tt).byteLength
    }
    const gt = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(tt, rt, Bt, St, Nt) {
        if (this.inFlightBytes + Bt > 49152) return await fetch(tt, rt);
        this.inFlightBytes += Bt, this.countLabel(St, 1), null === Nt || void 0 === Nt || Nt(!0);
        const gt = () => {
          this.inFlightBytes -= Bt, this.countLabel(St, -1)
        };
        let Lt;
        try {
          Lt = await fetch(tt, {
            ...rt,
            keepalive: !0
          })
        } catch (Dt) {
          var Yt;
          if (gt(), null !== (Yt = rt.signal) && void 0 !== Yt && Yt.aborted || (0, kt.e)()) throw Dt;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Dt), null === Nt || void 0 === Nt || Nt(!1), await fetch(tt, rt)
        }
        return gt(), Lt
      }
      isInFlight(tt) {
        var rt;
        return (null !== (rt = this.inFlightLabels.get(tt)) && void 0 !== rt ? rt : 0) > 0
      }
      sendBeacon(tt, rt) {
        const Bt = Nt(rt);
        return !(this.inFlightBytes + Bt > 57344) && this.beaconSent(navigator.sendBeacon(tt, new Blob([rt], {
          type: "text/plain"
        })), Bt)
      }
      sendUploadBeacon(tt, rt, Bt) {
        return !(this.inFlightBytes + Bt > 40960) && this.beaconSent(navigator.sendBeacon(tt, rt), Bt)
      }
      countLabel(tt, rt) {
        var Bt;
        void 0 !== tt && this.inFlightLabels.set(tt, (null !== (Bt = this.inFlightLabels.get(tt)) && void 0 !== Bt ? Bt : 0) + rt)
      }
      beaconSent(tt, rt) {
        return tt && (this.inFlightBytes += rt, setTimeout((() => {
          this.inFlightBytes -= rt
        }), 1e4)), tt
      }
    }
  },
  42868: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(42864),
      St = Bt(1487);
    const Nt = 6e4;
    async function gt(tt, rt) {
      const Bt = JSON.stringify(rt);
      try {
        const rt = await kt.e.fetch(tt, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Bt,
          signal: (0, St.t)(Nt)
        }, (0, kt.i)(Bt));
        return await async function(tt) {
          if (!tt.ok) return 413 === tt.status ? "refused" : "retryLater";
          const rt = await tt.json();
          return "rejected" in rt ? (console.warn(`Session replay manifest refused: ${rt.reason}`), rt.retryable ? "retryLater" : "refused") : "uploaded"
        }(rt)
      } catch (gt) {
        return console.warn("Session replay manifest upload failed.", gt), "retryLater"
      }
    }
  },
  42873: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      e: () => Yt
    });
    var kt = Bt(42864);
    const St = 16384,
      Nt = 100,
      gt = (0, kt.i)(',"domSegments":[]');

    function Lt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : St;
      const {
        domSegments: Lt,
        ...Yt
      } = tt.manifest, Dt = () => ({
        ...tt,
        manifest: {
          ...Yt,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), dt = (0, kt.i)(JSON.stringify(Dt())), xt = [];
      let nt = {
          request: Dt(),
          items: []
        },
        Ut = dt;
      const Mt = (tt, rt) => {
          var Bt;
          return "domSegments" === rt ? null !== (Bt = tt.manifest.domSegments) && void 0 !== Bt ? Bt : [] : "creatorGrants" === rt ? tt.creatorGrants : tt.manifest[rt]
        },
        it = (tt, rt, Bt) => Bt + (tt.length > 0 ? 1 : "domSegments" === rt.list ? gt : 0);
      for (const St of rt) {
        const tt = (0, kt.i)(JSON.stringify(St.value));
        let rt = Mt(nt.request, St.list);
        nt.items.length > 0 && (Ut + it(rt, St, tt) > Bt || rt.length >= Nt) && (xt.push(nt), nt = {
          request: Dt(),
          items: []
        }, Ut = dt, rt = Mt(nt.request, St.list)), Ut += it(rt, St, tt), "domSegments" === St.list && (nt.request.manifest.domSegments = rt), rt.push(St.value), nt.items.push(St)
      }
      return xt.push(nt), xt
    }

    function Yt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St;
      return Lt(tt, function(tt) {
        var rt;
        return [...tt.creatorGrants.map((tt => ({
          list: "creatorGrants",
          value: tt
        }))), ...tt.manifest.games.map((tt => ({
          list: "games",
          value: tt
        }))), ...tt.manifest.videoSegments.map((tt => ({
          list: "videoSegments",
          value: tt
        }))), ...tt.manifest.telemetrySegments.map((tt => ({
          list: "telemetrySegments",
          value: tt
        }))), ...(null !== (rt = tt.manifest.domSegments) && void 0 !== rt ? rt : []).map((tt => ({
          list: "domSegments",
          value: tt
        })))]
      }(tt), rt).map((tt => {
        let {
          request: rt
        } = tt;
        return rt
      }))
    }
  },
  42884: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    class kt extends Error {
      constructor(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(tt), this.status = rt, this.storageCode = Bt
      }
    }
  },
  42859: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      d: () => Nt,
      g: () => gt,
      i: () => Lt,
      l: () => kt
    });
    const kt = "/index/replay/timeline",
      St = 102400,
      Nt = 100,
      gt = 64,
      Lt = 32768
  },
  42852: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Lt,
      f: () => Yt,
      i: () => St,
      k: () => Nt,
      l: () => kt,
      o: () => gt
    });
    const kt = "/index/replay/segment-upload-url",
      St = "/index/replay/manifest";
    const Nt = 65536;

    function gt(tt) {
      return {
        count: Math.ceil(tt.segmentDurationMs / tt.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * tt.bitrate / 8 * (tt.partDurationMs / 1e3)) + 32768
      }
    }
    const Lt = 24576,
      Yt = (Math.ceil(Lt / 3), 432e5)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);