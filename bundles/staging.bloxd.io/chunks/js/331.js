export const id = 331;
export const ids = [331];
export const modules = {
  42817: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii
    });
    var ei = Ui(7554);
    const Ri = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];

    function Wi(ii) {
      return new Promise(((ui, Ui) => {
        ii.onsuccess = () => {
          ui(ii.result)
        }, ii.onerror = () => {
          Ui(ii.error)
        }
      }))
    }

    function mi(ii) {
      return new Promise(((ui, Ui) => {
        ii.oncomplete = () => {
          ui()
        }, ii.onerror = () => {
          Ui(ii.error)
        }, ii.onabort = () => {
          var ui;
          Ui(null !== (ui = ii.error) && void 0 !== ui ? ui : new Error("IndexedDB transaction aborted"))
        }
      }))
    }

    function li(ii) {
      return IDBKeyRange.bound([ii], [ii, []])
    }

    function Gi(ii, ui) {
      return IDBKeyRange.bound([ii, ui], [ii, ui, []])
    }
    class Ii {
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
      putRecording(ii) {
        this.write(["recordings"], (ui => {
          ui.objectStore("recordings").put(ii)
        }))
      }
      putVideoSequence(ii, ui, Ui) {
        this.write(["recordings", "videoSequences"], (ei => {
          ei.objectStore("recordings").put(ii), ei.objectStore("videoSequences").put({
            recordingId: ii.recordingId,
            segmentId: ui,
            sequence: Ui
          })
        }))
      }
      appendVideo(ii, ui) {
        this.write(["videoHeaders", "videoChunks"], (Ui => {
          Ui.objectStore("videoHeaders").put(ii);
          const ei = Ui.objectStore("videoChunks");
          for (const ii of ui) ei.put(ii)
        }))
      }
      putVideoProgress(ii, ui) {
        this.write(["videoProgress", "videoChunks"], (Ui => {
          if (Ui.objectStore("videoProgress").put(ii), ui > 0) {
            const {
              recordingId: ei,
              segmentId: Ri
            } = ii;
            Ui.objectStore("videoChunks").delete(IDBKeyRange.bound([ei, Ri, 0], [ei, Ri, ui], !1, !0))
          }
        }))
      }
      removeVideoChunks(ii, ui) {
        this.write(["videoChunks"], (Ui => {
          Ui.objectStore("videoChunks").delete(Gi(ii, ui))
        }))
      }
      removeVideo(ii, ui) {
        this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (Ui => {
          Ui.objectStore("videoHeaders").delete([ii, ui]), Ui.objectStore("videoChunks").delete(Gi(ii, ui)), Ui.objectStore("videoSequences").delete([ii, ui]), Ui.objectStore("videoProgress").delete([ii, ui])
        }))
      }
      putTelemetry(ii) {
        this.write(["telemetry"], (ui => {
          ui.objectStore("telemetry").put(ii)
        }))
      }
      removeTelemetry(ii, ui) {
        this.write(["telemetry"], (Ui => {
          Ui.objectStore("telemetry").delete([ii, ui])
        }))
      }
      putDom(ii) {
        this.write(["dom"], (ui => {
          ui.objectStore("dom").put(ii)
        }))
      }
      queueDom(ii, ui, Ui) {
        this.write(["recordings", "dom", "domTail"], (ei => {
          ei.objectStore("recordings").put(ii), ei.objectStore("dom").put(ui), ei.objectStore("domTail").delete(Gi(ui.recordingId, Ui))
        }), (ei => {
          console.warn(`Session replay couldn't journal page recording chunk ${ui.sequence}; a closing tab may lose it.`, ei), this.write(["recordings", "domTail"], (ei => {
            ei.objectStore("recordings").put(ii), ei.objectStore("domTail").delete(Gi(ui.recordingId, Ui))
          }))
        }))
      }
      putDomTail(ii) {
        this.tailRecordings.add(ii.recordingId), this.write(["domTail"], (ui => {
          ui.objectStore("domTail").put(ii)
        }))
      }
      removeDomTail(ii, ui) {
        this.write(["domTail"], (Ui => {
          Ui.objectStore("domTail").delete(Gi(ii, ui))
        }))
      }
      removeDom(ii, ui) {
        this.write(["dom"], (Ui => {
          Ui.objectStore("dom").delete([ii, ui])
        }))
      }
      putTimeline(ii) {
        this.write(["timeline"], (ui => {
          ui.objectStore("timeline").put(ii)
        }))
      }
      removeTimeline(ii, ui) {
        0 !== ui.length && this.write(["timeline"], (Ui => {
          const ei = Ui.objectStore("timeline");
          for (const Ri of ui) ei.delete([ii, Ri])
        }))
      }
      async listRecordings() {
        const ii = await this.open();
        return await Wi(ii.transaction("recordings", "readonly").objectStore("recordings").getAll())
      }
      async read(ii) {
        const ui = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
          Ui = li(ii.recordingId),
          ei = ii => Wi(ui.objectStore(ii).getAll(Ui)),
          [Ri, mi, Gi, Ii, vi, Si, Pi, Di] = await Promise.all([ei("videoHeaders"), ei("videoChunks"), ei("videoSequences"), ei("videoProgress"), ei("telemetry"), ei("dom"), ei("domTail"), ei("timeline")]);
        return {
          recording: ii,
          telemetry: vi,
          dom: Si,
          domTails: Pi,
          timeline: Di,
          video: Ri.map((ii => {
            var ui, Ui, ei;
            return {
              header: ii,
              sequence: null !== (ui = null === (Ui = Gi.find((ui => ui.segmentId === ii.segmentId))) || void 0 === Ui ? void 0 : Ui.sequence) && void 0 !== ui ? ui : null,
              progress: null !== (ei = Ii.find((ui => ui.segmentId === ii.segmentId))) && void 0 !== ei ? ei : null,
              chunks: mi.filter((ui => ui.segmentId === ii.segmentId))
            }
          }))
        }
      }
      async deleteRecording(ii) {
        const ui = (await this.open()).transaction([...Ri], "readwrite");
        ui.objectStore("recordings").delete(ii);
        for (const Ui of Ri.slice(1)) ui.objectStore(Ui).delete(li(ii));
        await mi(ui)
      }
      async forgetSent(ii, ui) {
        const Ui = (await this.open()).transaction([...Ri], "readwrite"),
          {
            recordingId: ei
          } = ii;
        Ui.objectStore("recordings").put(ii);
        for (const Ri of ui.videoSegmentIds) Ui.objectStore("videoHeaders").delete([ei, Ri]), Ui.objectStore("videoChunks").delete(Gi(ei, Ri)), Ui.objectStore("videoSequences").delete([ei, Ri]), Ui.objectStore("videoProgress").delete([ei, Ri]);
        for (const Ri of ui.telemetrySequences) Ui.objectStore("telemetry").delete([ei, Ri]);
        for (const Ri of ui.domSequences) Ui.objectStore("dom").delete([ei, Ri]);
        for (const Ri of ui.domTailChunks) Ui.objectStore("domTail").delete(Gi(ei, Ri));
        for (const Ri of ui.timelineUuids) Ui.objectStore("timeline").delete([ei, Ri]);
        await mi(Ui)
      }
      write(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ii => {
          this.fail(ii)
        };
        if (this.failed) return;
        const ei = ei => {
          try {
            var Ri;
            const Wi = ei.transaction(ii, "readwrite");
            ui(Wi), null === (Ri = Wi.commit) || void 0 === Ri || Ri.call(Wi), mi(Wi).catch(Ui)
          } catch (Wi) {
            Ui(Wi)
          }
        };
        null === this.db ? this.open().then(ei, (ii => {
          this.fail(ii)
        })) : ei(this.db)
      }
      fail(ii) {
        this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ii), this.dropTails())
      }
      dropTails() {
        if (null === this.db || 0 === this.tailRecordings.size) return;
        const ii = ii => {
          console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ii)
        };
        try {
          const ui = this.db.transaction(["domTail"], "readwrite");
          for (const ii of this.tailRecordings) ui.objectStore("domTail").delete(li(ii));
          mi(ui).catch(ii)
        } catch (ui) {
          ii(ui)
        }
      }
      open() {
        return this.opening ??= new Promise(((ii, ui) => {
          const Ui = indexedDB.open(ei.k, 5);
          Ui.onupgradeneeded = ii => {
            const ui = Ui.result;
            ii.oldVersion < 1 && (ui.createObjectStore("recordings", {
              keyPath: "recordingId"
            }), ui.createObjectStore("videoHeaders", {
              keyPath: ["recordingId", "segmentId"]
            }), ui.createObjectStore("videoChunks", {
              keyPath: ["recordingId", "segmentId", "index"]
            }), ui.createObjectStore("videoSequences", {
              keyPath: ["recordingId", "segmentId"]
            }), ui.createObjectStore("telemetry", {
              keyPath: ["recordingId", "sequence"]
            })), ii.oldVersion < 2 && ui.createObjectStore("videoProgress", {
              keyPath: ["recordingId", "segmentId"]
            }), ii.oldVersion < 3 && ui.createObjectStore("dom", {
              keyPath: ["recordingId", "sequence"]
            }), ii.oldVersion < 4 && ui.createObjectStore("domTail", {
              keyPath: ["recordingId", "chunkIndex", "fromChar"]
            }), ui.createObjectStore("timeline", {
              keyPath: ["recordingId", "uuid"]
            })
          };
          let Ri = !1;
          Ui.onblocked = () => {
            Ri = !0, ui(new Error("An older tab holds the upload journal at an earlier version"))
          }, Ui.onsuccess = () => {
            Ri ? Ui.result.close() : (this.db = Ui.result, this.db.onversionchange = () => {
              var ii;
              this.dropTails(), null === (ii = this.db) || void 0 === ii || ii.close(), this.db = null, this.opening = null
            }, ii(Ui.result))
          }, Ui.onerror = () => {
            ui(Ui.error)
          }
        })), this.opening
      }
    }
  },
  42785: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Wi,
      j: () => li
    });
    var ei = Ui(42773);
    const Ri = new TextEncoder;

    function Wi(ii, ui) {
      return new Blob([Ri.encode(`${JSON.stringify(ii)}\n`), ui], {
        type: "text/plain"
      })
    }
    class mi {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.token = ii, this.relay = ui, this.nowMs = Ui, this.refused = !1, this.skipUntilMs = 0
      }
      async send(ii, ui, Ui, Ri, mi) {
        if (this.goesDirect(ui, Ui)) return null;
        const li = Wi({
            token: this.token,
            contentType: Ui,
            target: ii
          }, ui),
          Gi = {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: li,
            signal: Ri
          };
        let Ii;
        try {
          const ii = ui.byteLength <= ei.c ? await ei.f.fetch(this.relay.url, Gi, li.size, Ui) : await fetch(this.relay.url, Gi);
          if (!ii.ok) throw new Error(`HTTP ${ii.status}`);
          if (Ii = await ii.json(), "refused" !== Ii.outcome && ("forwarded" !== Ii.outcome || !Number.isInteger(Ii.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Ii)}`)
        } catch (vi) {
          if (!0 === (null === mi || void 0 === mi ? void 0 : mi.aborted)) throw vi;
          return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", vi), this.skipUntilMs = this.nowMs() + 12e4, null
        }
        return "refused" === Ii.outcome ? (console.info(`Session replay's part joiner refused to relay (${Ii.reason}); uploading straight to storage.`), this.refused = !0, null) : Ii.status
      }
      beacon(ii, ui, Ui, ei) {
        if (this.goesDirect(ui, Ui)) return null;
        const Ri = Wi({
          token: this.token,
          contentType: Ui,
          target: ii
        }, ui);
        return ei.sendUploadBeacon(this.relay.url, Ri, Ri.size)
      }
      goesDirect(ii, ui) {
        return this.refused || this.nowMs() < this.skipUntilMs || ii.byteLength > this.relay.maxBytes || "video/mp4" === ui
      }
    }

    function li(ii) {
      return void 0 === (null === ii || void 0 === ii ? void 0 : ii.relay) ? null : new mi(ii.token, ii.relay)
    }
    class Gi {
      constructor() {
        this.relays = new Map
      }
      for (ii) {
        let ui = this.relays.get(ii.recordingId);
        return void 0 === ui && (ui = li(ii.partJoiner), this.relays.set(ii.recordingId, ui)), ui
      }
    }
  },
  42796: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Zi,
      d: () => Di,
      e: () => Gi
    });
    var ei = Ui(42773),
      Ri = Ui(1495),
      Wi = Ui(42791);
    const mi = 1024;

    function li(ii) {
      return 6e4 + Math.ceil(ii / 16384 * 1e3)
    }

    function Gi(ii, ui, Ui) {
      const Ri = new FormData;
      let Wi = ui.byteLength + mi;
      for (const [mi, li] of Object.entries(ii.fields)) Ri.append(mi, li), Wi += (0, ei.j)(mi) + (0, ei.j)(li);
      return Ri.append("file", new Blob([ui], {
        type: Ui
      })), {
        form: Ri,
        byteLength: Wi
      }
    }

    function Ii(ii, ui, Ui) {
      return new Wi.c(`Segment ${ii} failed with ${ui}${null===Ui?"":` (${Ui})`}`, ui, Ui)
    }

    function vi(ii) {
      if (ii < 200 || ii > 299) throw Ii("POST", ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
    }

    function Si(ii, ui) {
      if ((ii < 200 || ii > 299) && (!ui || 412 !== ii)) throw Ii("PUT", ii, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }
    async function Pi(ii) {
      var ui, Ui;
      if (ii.ok) return null;
      let ei;
      try {
        ei = await ii.text()
      } catch (Ri) {
        return console.warn("Session replay couldn't read storage's error answer", Ri), null
      }
      return null !== (ui = null === (Ui = /<Code>([^<]+)<\/Code>/.exec(ei)) || void 0 === Ui ? void 0 : Ui[1]) && void 0 !== ui ? ui : null
    }
    class Di {
      constructor(ii) {
        var ui;
        let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.segmentUploadUrl = ii, this.deadline = void 0, this.relay = void 0, this.deadline = Ui.deadline, this.relay = null !== (ui = Ui.relay) && void 0 !== ui ? ui : null
      }
      requestPutUrl(ii) {
        return this.presign(ii)
      }
      requestPostTargets(ii) {
        return this.presign(ii)
      }
      async presign(ii) {
        const ui = await fetch(this.segmentUploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(ii),
          signal: this.signal(6e4)
        });
        if (!ui.ok) throw new Wi.c(`Segment presign failed with ${ui.status}`, ui.status);
        return await ui.json()
      }
      async put(ii, ui, Ui, Ri) {
        const Wi = await this.sendThroughRelay({
          method: "PUT",
          url: ii,
          ifNoneMatch: Ri
        }, ui, Ui);
        if (null !== Wi) return void Si(Wi, Ri);
        const mi = {
            method: "PUT",
            headers: {
              "Content-Type": Ui,
              ...Ri ? {
                "If-None-Match": "*"
              } : {}
            },
            body: ui,
            signal: this.signal(li(ui.byteLength))
          },
          Gi = ui.byteLength <= ei.c ? await ei.f.fetch(ii, mi, ui.byteLength, Ui) : await fetch(ii, mi);
        Si(Gi.status, Ri, await Pi(Gi))
      }
      async post(ii, ui, Ui) {
        const Ri = await this.sendThroughRelay({
          method: "POST",
          url: ii.url,
          fields: ii.fields
        }, ui, Ui);
        if (null !== Ri) return void vi(Ri);
        const {
          form: Wi,
          byteLength: mi
        } = Gi(ii, ui, Ui), Ii = {
          method: "POST",
          body: Wi,
          signal: this.signal(li(mi))
        }, Si = mi <= ei.c ? await ei.f.fetch(ii.url, Ii, mi, Ui) : await fetch(ii.url, Ii);
        vi(Si.status, await Pi(Si))
      }
      async sendThroughRelay(ii, ui, Ui) {
        return null === this.relay ? null : await this.relay.send(ii, ui, Ui, this.signal(li(ui.byteLength)), this.deadline)
      }
      signal(ii) {
        const ui = (0, Ri.o)(ii);
        return void 0 === this.deadline ? ui : (0, Ri.k)([this.deadline, ui])
      }
    }
    class Zi {
      async requestPutUrl(ii) {
        return {
          uploadUrl: "",
          ifNoneMatch: !1
        }
      }
      async requestPostTargets(ii) {
        return {
          targets: Array.from({
            length: ii.parts.count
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
  42753: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi
    });
    var ei = Ui(41539),
      Ri = Ui.n(ei);

    function Wi() {
      return Ri()('(()=>{var ii={8:(ii,ui,Ui)=>{function ei(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Ri(ii){return ii instanceof Uint8Array&&(!ei()||!Buffer.isBuffer(ii))}function Wi(ii){return ii instanceof ArrayBuffer}function mi(ii){return!!ei()&&Buffer.isBuffer(ii)}var li=Ui(10).d,Gi=Ui(14).e,Ii="Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";ui.c=function(ii){if(!Ri(ii)&&!Wi(ii)&&!mi(ii))throw new TypeError(Ii);var ui=!1,Ui=!1;Ri(ii)?ui=!0:Wi(ii)&&(Ui=!0,ii=new Uint8Array(ii));var ei,li,vi,Si=new Gi(ii),Pi=Si.maxCompressedLength();if(ui?(ei=new Uint8Array(Pi),vi=Si.compressToBuffer(ei)):Ui?(ei=new ArrayBuffer(Pi),li=new Uint8Array(ei),vi=Si.compressToBuffer(li)):(ei=Buffer.alloc(Pi),vi=Si.compressToBuffer(ei)),!ei.slice){var Di=new Uint8Array(Array.prototype.slice.call(ei,0,vi));if(ui)return Di;if(Ui)return Di.buffer;throw new Error("Not implemented")}return ei.slice(0,vi)}},14:(ii,ui)=>{var Ui=new Array(15);function ei(ii,ui){return 506832829*ii>>>ui}function Ri(ii,ui){return ii[ui]+(ii[ui+1]<<8)+(ii[ui+2]<<16)+(ii[ui+3]<<24)}function Wi(ii,ui,Ui){return ii[ui]===ii[Ui]&&ii[ui+1]===ii[Ui+1]&&ii[ui+2]===ii[Ui+2]&&ii[ui+3]===ii[Ui+3]}function mi(ii,ui,Ui,ei,Ri){return Ui<=60?(ei[Ri]=Ui-1<<2,Ri+=1):Ui<256?(ei[Ri]=240,ei[Ri+1]=Ui-1,Ri+=2):(ei[Ri]=244,ei[Ri+1]=Ui-1&255,ei[Ri+2]=Ui-1>>>8,Ri+=3),function(ii,ui,Ui,ei,Ri){var Wi;for(Wi=0;Wi<Ri;Wi++)Ui[ei+Wi]=ii[ui+Wi]}(ii,ui,ei,Ri,Ui),Ri+Ui}function li(ii,ui,Ui,ei){return ei<12&&Ui<2048?(ii[ui]=1+(ei-4<<2)+(Ui>>>8<<5),ii[ui+1]=255&Ui,ui+2):(ii[ui]=2+(ei-1<<2),ii[ui+1]=255&Ui,ii[ui+2]=Ui>>>8,ui+3)}function Gi(ii,ui,Ui,ei){for(;ei>=68;)ui=li(ii,ui,Ui,64),ei-=64;return ei>64&&(ui=li(ii,ui,Ui,60),ei-=60),li(ii,ui,Ui,ei)}function Ii(ii,ui,li,Ii,vi){for(var Si=1;1<<Si<=li&&Si<=14;)Si+=1;var Pi=32-(Si-=1);"undefined"===typeof Ui[Si]&&(Ui[Si]=new Uint16Array(1<<Si));var Di,Zi=Ui[Si];for(Di=0;Di<Zi.length;Di++)Zi[Di]=0;var Xi,Qi,zi,Yi,di,si,Oi,ti,Ti,qi,gi=ui+li,ri=ui,ki=ui,ji=!0;if(li>=15)for(Xi=gi-15,zi=ei(Ri(ii,ui+=1),Pi);ji;){si=32,Yi=ui;do{if(Qi=zi,Oi=si>>>5,si+=1,Yi=(ui=Yi)+Oi,ui>Xi){ji=!1;break}zi=ei(Ri(ii,Yi),Pi),di=ri+Zi[Qi],Zi[Qi]=ui-ri}while(!Wi(ii,ui,di));if(!ji)break;vi=mi(ii,ki,ui-ki,Ii,vi);do{for(ti=ui,Ti=4;ui+Ti<gi&&ii[ui+Ti]===ii[di+Ti];)Ti+=1;if(ui+=Ti,vi=Gi(Ii,vi,ti-di,Ti),ki=ui,ui>=Xi){ji=!1;break}Zi[ei(Ri(ii,ui-1),Pi)]=ui-1-ri,di=ri+Zi[qi=ei(Ri(ii,ui),Pi)],Zi[qi]=ui-ri}while(Wi(ii,ui,di));if(!ji)break;zi=ei(Ri(ii,ui+=1),Pi)}return ki<gi&&(vi=mi(ii,ki,gi-ki,Ii,vi)),vi}function vi(ii){this.array=ii}vi.prototype.maxCompressedLength=function(){var ii=this.array.length;return 32+ii+Math.floor(ii/6)},vi.prototype.compressToBuffer=function(ii){var ui,Ui=this.array,ei=Ui.length,Ri=0,Wi=0;for(Wi=function(ii,ui,Ui){do{ui[Ui]=127&ii,(ii>>>=7)>0&&(ui[Ui]+=128),Ui+=1}while(ii>0);return Ui}(ei,ii,Wi);Ri<ei;)Wi=Ii(Ui,Ri,ui=Math.min(ei-Ri,65536),ii,Wi),Ri+=ui;return Wi},ui.e=vi},10:(ii,ui)=>{var Ui=[0,255,65535,16777215,4294967295];function ei(ii,ui,Ui,ei,Ri){var Wi;for(Wi=0;Wi<Ri;Wi++)Ui[ei+Wi]=ii[ui+Wi]}function Ri(ii,ui,Ui,ei){var Ri;for(Ri=0;Ri<ei;Ri++)ii[ui+Ri]=ii[ui-Ui+Ri]}function Wi(ii){this.array=ii,this.pos=0}Wi.prototype.readUncompressedLength=function(){for(var ii,ui,Ui=0,ei=0;ei<32&&this.pos<this.array.length;){if(ii=this.array[this.pos],this.pos+=1,(ui=127&ii)<<ei>>>ei!==ui)return-1;if(Ui|=ui<<ei,ii<128)return Ui;ei+=7}return-1},Wi.prototype.uncompressToBuffer=function(ii){for(var ui,Wi,mi,li,Gi=this.array,Ii=Gi.length,vi=this.pos,Si=0;vi<Gi.length;)if(ui=Gi[vi],vi+=1,0===(3&ui)){if((Wi=1+(ui>>>2))>60){if(vi+3>=Ii)return!1;mi=Wi-60,Wi=1+((Wi=Gi[vi]+(Gi[vi+1]<<8)+(Gi[vi+2]<<16)+(Gi[vi+3]<<24))&Ui[mi]),vi+=mi}if(vi+Wi>Ii)return!1;ei(Gi,vi,ii,Si,Wi),vi+=Wi,Si+=Wi}else{switch(3&ui){case 1:Wi=4+(ui>>>2&7),li=Gi[vi]+(ui>>>5<<8),vi+=1;break;case 2:if(vi+1>=Ii)return!1;Wi=1+(ui>>>2),li=Gi[vi]+(Gi[vi+1]<<8),vi+=2;break;case 3:if(vi+3>=Ii)return!1;Wi=1+(ui>>>2),li=Gi[vi]+(Gi[vi+1]<<8)+(Gi[vi+2]<<16)+(Gi[vi+3]<<24),vi+=4}if(0===li||li>Si)return!1;Ri(ii,Si,li,Wi),Si+=Wi}return!0},ui.d=Wi}},ui={};var Ui=function Ui(ei){var Ri=ui[ei];if(void 0!==Ri)return Ri.exports;var Wi=ui[ei]={exports:{}};return ii[ei](Wi,Wi.exports,Ui),Wi.exports}(8);function ei(ii){const ui=(new TextEncoder).encode(ii);return{bytes:(0,Ui.c)(ui),inflatedBytes:ui.byteLength}}const Ri=self;self.onmessage=ii=>{const{id:ui,text:Ui}=ii.data,Wi={id:ui,...ei(Ui)};Ri.postMessage(Wi,[Wi.bytes.buffer])}})();', "Worker", void 0, Ui.p + "replayDomChunk.worker.84bb4b38.worker.js")
    }
    class mi {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
        this.quietMs = ii, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
      }
      pack(ii) {
        return new Promise(((ui, Ui) => {
          var ei;
          const Ri = null !== (ei = this.worker) && void 0 !== ei ? ei : this.start();
          if (null === Ri) return void Ui(this.failure);
          const Wi = this.nextId++;
          this.waiting.set(Wi, {
            resolve: ui,
            reject: Ui
          });
          const mi = {
            id: Wi,
            text: ii
          };
          Ri.postMessage(mi), this.watchdog ??= this.startWatchdog()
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
          this.worker = new Wi
        } catch (ii) {
          return this.broke(`didn't start: ${String(ii)}`), null
        }
        return this.worker.onmessage = ii => {
          const {
            id: ui,
            bytes: Ui,
            inflatedBytes: ei
          } = ii.data, Ri = this.waiting.get(ui);
          this.waiting.delete(ui), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === Ri || void 0 === Ri || Ri.resolve({
            bytes: Ui,
            inflatedBytes: ei
          })
        }, this.worker.onerror = ii => {
          this.broke(ii.message || "it didn't load")
        }, this.worker.onmessageerror = () => {
          this.broke("a reply couldn't be read")
        }, this.worker
      }
      startWatchdog() {
        const ii = performance.now();
        return setTimeout((() => {
          if (!this.rearmed && performance.now() - ii > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
          this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
        }), this.quietMs)
      }
      stopWatchdog() {
        this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
      }
      broke(ii) {
        console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ii}`), this.fail(new Error(`page recording worker failed: ${ii}`))
      }
      fail(ii) {
        var ui;
        this.failure ??= ii, this.stopWatchdog(), null === (ui = this.worker) || void 0 === ui || ui.terminate(), this.worker = null;
        for (const {
            reject: Ui
          }
          of this.waiting.values()) Ui(ii);
        this.waiting.clear()
      }
    }
  },
  42730: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(42734);

    function Ri(ii) {
      const ui = (new TextEncoder).encode(ii);
      return {
        bytes: (0, ei.c)(ui),
        inflatedBytes: ui.byteLength
      }
    }
  },
  42757: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    const ei = 20;
    let Ri = Date.now() - performance.now();

    function Wi() {
      const ii = performance.now(),
        ui = Date.now();
      return Math.abs(ui - (ii + Ri)) > ei && (Ri = ui - ii), ii + Ri
    }
  },
  42762: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(42767),
      Ri = Ui(42769),
      Wi = Ui(1478);

    function mi() {
      return {
        segmentUploadUrl: `${Wi.clientSideServerUrls.indexUrl}${ei.j}`,
        manifestUrl: `${Wi.clientSideServerUrls.indexUrl}${ei.e}`,
        timeline: {
          url: `${Wi.clientSideServerUrls.indexUrl}${Ri.i}`,
          maxEvents: Ri.e,
          maxBodyBytes: Ri.d
        }
      }
    }
  },
  42773: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ri,
      f: () => mi,
      j: () => Wi
    });
    var ei = Ui(2252);
    const Ri = 32768;

    function Wi(ii) {
      return (new TextEncoder).encode(ii).byteLength
    }
    const mi = new class {
      constructor() {
        this.inFlightBytes = 0, this.inFlightLabels = new Map
      }
      async fetch(ii, ui, Ui, Ri, Wi) {
        if (this.inFlightBytes + Ui > 49152) return await fetch(ii, ui);
        this.inFlightBytes += Ui, this.countLabel(Ri, 1), null === Wi || void 0 === Wi || Wi(!0);
        const mi = () => {
          this.inFlightBytes -= Ui, this.countLabel(Ri, -1)
        };
        let li;
        try {
          li = await fetch(ii, {
            ...ui,
            keepalive: !0
          })
        } catch (Ii) {
          var Gi;
          if (mi(), null !== (Gi = ui.signal) && void 0 !== Gi && Gi.aborted || (0, ei.b)()) throw Ii;
          return console.info("Session replay keepalive request failed; retrying without keepalive.", Ii), null === Wi || void 0 === Wi || Wi(!1), await fetch(ii, ui)
        }
        return mi(), li
      }
      isInFlight(ii) {
        var ui;
        return (null !== (ui = this.inFlightLabels.get(ii)) && void 0 !== ui ? ui : 0) > 0
      }
      sendBeacon(ii, ui) {
        const Ui = Wi(ui);
        return !(this.inFlightBytes + Ui > 57344) && this.beaconSent(navigator.sendBeacon(ii, new Blob([ui], {
          type: "text/plain"
        })), Ui)
      }
      sendUploadBeacon(ii, ui, Ui) {
        return !(this.inFlightBytes + Ui > 40960) && this.beaconSent(navigator.sendBeacon(ii, ui), Ui)
      }
      countLabel(ii, ui) {
        var Ui;
        void 0 !== ii && this.inFlightLabels.set(ii, (null !== (Ui = this.inFlightLabels.get(ii)) && void 0 !== Ui ? Ui : 0) + ui)
      }
      beaconSent(ii, ui) {
        return ii && (this.inFlightBytes += ui, setTimeout((() => {
          this.inFlightBytes -= ui
        }), 1e4)), ii
      }
    }
  },
  42775: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(42773),
      Ri = Ui(1495);
    const Wi = 6e4;
    async function mi(ii, ui) {
      const Ui = JSON.stringify(ui);
      try {
        const ui = await ei.f.fetch(ii, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: Ui,
          signal: (0, Ri.o)(Wi)
        }, (0, ei.j)(Ui));
        return await async function(ii) {
          if (!ii.ok) return 413 === ii.status ? "refused" : "retryLater";
          const ui = await ii.json();
          return "rejected" in ui ? (console.warn(`Session replay manifest refused: ${ui.reason}`), ui.retryable ? "retryLater" : "refused") : "uploaded"
        }(ui)
      } catch (mi) {
        return console.warn("Session replay manifest upload failed.", mi), "retryLater"
      }
    }
  },
  42781: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      f: () => Gi
    });
    var ei = Ui(42773);
    const Ri = 16384,
      Wi = 100,
      mi = (0, ei.j)(',"domSegments":[]');

    function li(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ri;
      const {
        domSegments: li,
        ...Gi
      } = ii.manifest, Ii = () => ({
        ...ii,
        manifest: {
          ...Gi,
          videoSegments: [],
          telemetrySegments: [],
          games: []
        },
        creatorGrants: []
      }), vi = (0, ei.j)(JSON.stringify(Ii())), Si = [];
      let Pi = {
          request: Ii(),
          items: []
        },
        Di = vi;
      const Zi = (ii, ui) => {
          var Ui;
          return "domSegments" === ui ? null !== (Ui = ii.manifest.domSegments) && void 0 !== Ui ? Ui : [] : "creatorGrants" === ui ? ii.creatorGrants : ii.manifest[ui]
        },
        Xi = (ii, ui, Ui) => Ui + (ii.length > 0 ? 1 : "domSegments" === ui.list ? mi : 0);
      for (const Ri of ui) {
        const ii = (0, ei.j)(JSON.stringify(Ri.value));
        let ui = Zi(Pi.request, Ri.list);
        Pi.items.length > 0 && (Di + Xi(ui, Ri, ii) > Ui || ui.length >= Wi) && (Si.push(Pi), Pi = {
          request: Ii(),
          items: []
        }, Di = vi, ui = Zi(Pi.request, Ri.list)), Di += Xi(ui, Ri, ii), "domSegments" === Ri.list && (Pi.request.manifest.domSegments = ui), ui.push(Ri.value), Pi.items.push(Ri)
      }
      return Si.push(Pi), Si
    }

    function Gi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri;
      return li(ii, function(ii) {
        var ui;
        return [...ii.creatorGrants.map((ii => ({
          list: "creatorGrants",
          value: ii
        }))), ...ii.manifest.games.map((ii => ({
          list: "games",
          value: ii
        }))), ...ii.manifest.videoSegments.map((ii => ({
          list: "videoSegments",
          value: ii
        }))), ...ii.manifest.telemetrySegments.map((ii => ({
          list: "telemetrySegments",
          value: ii
        }))), ...(null !== (ui = ii.manifest.domSegments) && void 0 !== ui ? ui : []).map((ii => ({
          list: "domSegments",
          value: ii
        })))]
      }(ii), ui).map((ii => {
        let {
          request: ui
        } = ii;
        return ui
      }))
    }
  },
  42791: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei
    });
    class ei extends Error {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ii), this.status = ui, this.storageCode = Ui
      }
    }
  },
  42769: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      e: () => Wi,
      f: () => mi,
      h: () => li,
      i: () => ei
    });
    const ei = "/index/replay/timeline",
      Ri = 102400,
      Wi = 100,
      mi = 64,
      li = 32768
  },
  42767: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => li,
      d: () => Gi,
      e: () => Ri,
      i: () => Wi,
      j: () => ei,
      l: () => mi
    });
    const ei = "/index/replay/segment-upload-url",
      Ri = "/index/replay/manifest";
    const Wi = 65536;

    function mi(ii) {
      return {
        count: Math.ceil(ii.segmentDurationMs / ii.partDurationMs) + 1,
        maxBytes: Math.ceil(1.5 * ii.bitrate / 8 * (ii.partDurationMs / 1e3)) + 32768
      }
    }
    const li = 24576,
      Gi = (Math.ceil(li / 3), 432e5)
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);