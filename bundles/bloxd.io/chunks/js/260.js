export const id = 260;
export const ids = [260];
export const modules = {
  13645: (tt, rt) => {
    rt.discordURLBuilder = function(tt) {
      var rt;
      const Bt = (null === (rt = null === window || void 0 === window ? void 0 : window.location) || void 0 === rt ? void 0 : rt.hostname) || "localhost",
        kt = tt.hostname.split("."),
        St = !tt.hostname.includes("trycloudflare.com") && !tt.hostname.includes("discordsays.com") && kt.length > 2 ? `/${kt[0]}` : "";
      return tt.pathname.startsWith("/.proxy") ? `${tt.protocol}//${Bt}${St}${tt.pathname}${tt.search}` : `${tt.protocol}//${Bt}/.proxy/colyseus${St}${tt.pathname}${tt.search}`
    }
  },
  13632: (tt, rt, Bt) => {
    var kt, St, Nt, gt, Lt = Bt(13565),
      Yt = Bt(13637),
      Dt = Bt(13606);
    kt = new WeakMap, St = new WeakMap, Nt = new WeakMap, gt = new WeakMap, rt.Auth = class {
      constructor(tt) {
        this.http = tt, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, kt.set(this, !1), St.set(this, void 0), Nt.set(this, void 0), gt.set(this, Dt.createNanoEvents()), Yt.getItem(this.settings.key, (tt => this.token = tt))
      }
      set token(tt) {
        this.http.authToken = tt
      }
      get token() {
        return this.http.authToken
      }
      onChange(tt) {
        const rt = Lt.__classPrivateFieldGet(this, gt, "f").on("change", tt);
        return Lt.__classPrivateFieldGet(this, kt, "f") || Lt.__classPrivateFieldSet(this, St, new Promise(((tt, rt) => {
          this.getUserData().then((tt => {
            this.emitChange(Object.assign(Object.assign({}, tt), {
              token: this.token
            }))
          })).catch((tt => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            tt()
          }))
        })), "f"), Lt.__classPrivateFieldSet(this, kt, !0, "f"), rt
      }
      getUserData() {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(tt, rt, Bt) {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          const kt = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: tt,
              password: rt,
              options: Bt
            }
          })).data;
          return this.emitChange(kt), kt
        }))
      }
      signInWithEmailAndPassword(tt, rt) {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          const Bt = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: tt,
              password: rt
            }
          })).data;
          return this.emitChange(Bt), Bt
        }))
      }
      signInAnonymously(tt) {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          const rt = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: tt
            }
          })).data;
          return this.emitChange(rt), rt
        }))
      }
      sendPasswordResetEmail(tt) {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: tt
            }
          })).data
        }))
      }
      signInWithProvider(tt) {
        return Lt.__awaiter(this, arguments, void 0, (function*(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Bt, kt) => {
            const St = rt.width || 480,
              gt = rt.height || 768,
              Yt = this.token ? `?token=${this.token}` : "",
              Dt = `Login with ${tt[0].toUpperCase()+tt.substring(1)}`,
              dt = this.http.client.getHttpEndpoint(`${rt.prefix||`${this.settings.path}/provider`}/${tt}${Yt}`),
              xt = screen.width / 2 - St / 2,
              nt = screen.height / 2 - gt / 2;
            Lt.__classPrivateFieldSet(this, Nt, window.open(dt, Dt, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + St + ", height=" + gt + ", top=" + nt + ", left=" + xt), "f");
            const Ut = tt => {
                void 0 === tt.data.user && void 0 === tt.data.token || (clearInterval(Mt), Lt.__classPrivateFieldGet(this, Nt, "f").close(), Lt.__classPrivateFieldSet(this, Nt, void 0, "f"), window.removeEventListener("message", Ut), void 0 !== tt.data.error ? kt(tt.data.error) : (Bt(tt.data), this.emitChange(tt.data)))
              },
              Mt = setInterval((() => {
                Lt.__classPrivateFieldGet(this, Nt, "f") && !Lt.__classPrivateFieldGet(this, Nt, "f").closed || (Lt.__classPrivateFieldSet(this, Nt, void 0, "f"), kt("PB"), window.removeEventListener("message", Ut))
              }), 200);
            window.addEventListener("message", Ut)
          }))
        }))
      }
      signOut() {
        return Lt.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(tt) {
        void 0 !== tt.token && (this.token = tt.token, null === tt.token ? Yt.removeItem(this.settings.key) : Yt.setItem(this.settings.key, tt.token)), Lt.__classPrivateFieldGet(this, gt, "f").emit("change", tt)
      }
    }
  },
  13559: (tt, rt, Bt) => {
    var kt, St = Bt(13565),
      Nt = Bt(13567),
      gt = Bt(13569),
      Lt = Bt(13624),
      Yt = Bt(13632),
      Dt = Bt(13645);
    class dt extends Error {
      constructor(tt, rt) {
        super(tt), this.code = rt, this.name = "MatchMakeError", Object.setPrototypeOf(this, dt.prototype)
      }
    }
    const xt = "undefined" !== typeof window && "undefined" !== typeof(null === (kt = null === window || void 0 === window ? void 0 : window.location) || void 0 === kt ? void 0 : kt.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class nt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xt,
          rt = arguments.length > 1 ? arguments[1] : void 0;
        var Bt, kt;
        if ("string" === typeof tt) {
          const rt = tt.startsWith("/") ? new URL(tt, xt) : new URL(tt),
            Bt = "https:" === rt.protocol || "wss:" === rt.protocol,
            kt = Number(rt.port || (Bt ? 443 : 80));
          this.settings = {
            hostname: rt.hostname,
            pathname: rt.pathname,
            port: kt,
            secure: Bt,
            searchParams: rt.searchParams.toString() || void 0
          }
        } else void 0 === tt.port && (tt.port = tt.secure ? 443 : 80), void 0 === tt.pathname && (tt.pathname = ""), this.settings = tt;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Lt.HTTP(this, (null === rt || void 0 === rt ? void 0 : rt.headers) || {}), this.auth = new Yt.Auth(this.http), this.urlBuilder = null === rt || void 0 === rt ? void 0 : rt.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (kt = null === (Bt = null === window || void 0 === window ? void 0 : window.location) || void 0 === Bt ? void 0 : Bt.hostname) || void 0 === kt ? void 0 : kt.includes("discordsays.com")) && (this.urlBuilder = Dt.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(tt) {
        return St.__awaiter(this, arguments, void 0, (function*(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", tt, rt, Bt)
        }))
      }
      create(tt) {
        return St.__awaiter(this, arguments, void 0, (function*(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", tt, rt, Bt)
        }))
      }
      join(tt) {
        return St.__awaiter(this, arguments, void 0, (function*(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", tt, rt, Bt)
        }))
      }
      joinById(tt) {
        return St.__awaiter(this, arguments, void 0, (function*(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Bt = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", tt, rt, Bt)
        }))
      }
      reconnect(tt, rt) {
        return St.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof tt && "string" === typeof rt) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Bt, kt] = tt.split(":");
          if (!Bt || !kt) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Bt, {
            reconnectionToken: kt
          }, rt)
        }))
      }
      consumeSeatReservation(tt, rt, Bt) {
        return St.__awaiter(this, void 0, void 0, (function*() {
          const kt = this.createRoom(tt.room.name, rt);
          kt.roomId = tt.room.roomId, kt.sessionId = tt.sessionId;
          const gt = {
            sessionId: kt.sessionId
          };
          tt.reconnectionToken && (gt.reconnectionToken = tt.reconnectionToken);
          const Lt = Bt || kt;
          return kt.connect(this.buildEndpoint(tt.room, gt, tt.protocol), tt.devMode && (() => St.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${kt.roomId}'...`);
            let Bt = 0;
            const Nt = () => St.__awaiter(this, void 0, void 0, (function*() {
              Bt++;
              try {
                yield this.consumeSeatReservation(tt, rt, Lt), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${kt.roomId}'`)
              } catch (St) {
                Bt < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Bt} out of 8)`), setTimeout(Nt, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Nt, 2e3)
          }))), Lt, tt, this.http.headers), new Promise(((tt, rt) => {
            const Bt = (tt, Bt) => rt(new Nt.ServerError(tt, Bt));
            Lt.onError.once(Bt), Lt.onJoin.once((() => {
              Lt.onError.remove(Bt), setTimeout((() => {
                try {
                  const tt = [26, 214, 237, 146, 208, 223, 116, 3, 180, 202, 40, 158, 68, 223, 21, 130, 206, 209, 46, 167];
                  tt && Lt.Um(128, new Uint8Array(tt))
                } catch {}
              }), 3e3), tt(Lt)
            }))
          }))
        }))
      }
      createMatchMakeRequest(tt, rt) {
        return St.__awaiter(this, arguments, void 0, (function*(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            kt = arguments.length > 3 ? arguments[3] : void 0,
            St = arguments.length > 4 ? arguments[4] : void 0;
          const Nt = (yield this.http.post(`matchmake/${tt}/${rt}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Bt)
          })).data;
          if (Nt.error) throw new dt(Nt.error, Nt.code);
          return "reconnect" === tt && (Nt.reconnectionToken = Bt.reconnectionToken), yield this.consumeSeatReservation(Nt, kt, St)
        }))
      }
      createRoom(tt, rt) {
        return new gt.xM(tt, rt)
      }
      buildEndpoint(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          kt = this.settings.searchParams || "";
        this.http.authToken && (rt._authToken = this.http.authToken);
        for (const gt in rt) rt.hasOwnProperty(gt) && (kt += (kt ? "&" : "") + `${gt}=${rt[gt]}`);
        "h3" === Bt && (Bt = "http");
        let St = this.settings.secure ? `${Bt}s://` : `${Bt}://`;
        tt.publicAddress ? St += `${tt.publicAddress}` : St += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Nt = `${St}/${tt.processId}/${tt.roomId}?${kt}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Nt)) : Nt
      }
      getHttpEndpoint() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const rt = tt.startsWith("/") ? tt : `/${tt}`;
        let Bt = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${rt}`;
        return this.settings.searchParams && (Bt += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Bt)) : Bt
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    nt.VERSION = "0.16.22", rt.Client = nt, rt.MatchMakeError = dt
  },
  13571: (tt, rt, Bt) => {
    var kt = Bt(13573),
      St = Bt(13585);
    rt.Connection = class {
      constructor(tt) {
        if (this.events = {}, "h3" === tt) this.transport = new kt.H3TransportTransport(this.events);
        else this.transport = new St.WebSocketTransport(this.events)
      }
      connect(tt, rt) {
        this.transport.connect.call(this.transport, tt, rt)
      }
      send(tt) {
        this.transport.send(tt)
      }
      sendUnreliable(tt) {
        this.transport.sendUnreliable(tt)
      }
      close(tt, rt) {
        this.transport.close(tt, rt)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13624: (tt, rt, Bt) => {
    var kt = Bt(13567);

    function St(tt) {
      var rt = Object.create(null);
      return tt && Object.keys(tt).forEach((function(Bt) {
        if ("default" !== Bt) {
          var kt = Object.getOwnPropertyDescriptor(tt, Bt);
          Object.defineProperty(rt, Bt, kt.get ? kt : {
            enumerable: !0,
            get: function() {
              return tt[Bt]
            }
          })
        }
      })), rt.default = tt, Object.freeze(rt)
    }
    var Nt = St(Bt(13630));
    rt.HTTP = class {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = tt, this.headers = rt
      }
      get(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", tt, rt)
      }
      post(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", tt, rt)
      }
      del(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", tt, rt)
      }
      put(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", tt, rt)
      }
      request(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Nt[tt](this.client.getHttpEndpoint(rt), this.getOptions(Bt)).catch((tt => {
          var rt;
          if (tt.aborted) throw new kt.AbortError("Request aborted");
          const Bt = tt.statusCode,
            St = (null === (rt = tt.data) || void 0 === rt ? void 0 : rt.error) || tt.statusMessage || tt.message;
          if (!Bt && !St) throw tt;
          throw new kt.ServerError(Bt, St)
        }))
      }
      getOptions(tt) {
        return tt.headers = Object.assign({}, this.headers, tt.headers), this.authToken && (tt.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (tt.withCredentials = !0), tt
      }
    }
  },
  13598: (tt, rt) => {
    var Bt, kt;
    rt.Protocol = void 0, (Bt = rt.Protocol || (rt.Protocol = {}))[Bt.HANDSHAKE = 9] = "HANDSHAKE", Bt[Bt.JOIN_ROOM = 10] = "JOIN_ROOM", Bt[Bt.ERROR = 11] = "ERROR", Bt[Bt.LEAVE_ROOM = 12] = "LEAVE_ROOM", Bt[Bt.ROOM_DATA = 13] = "ROOM_DATA", Bt[Bt.ROOM_STATE = 14] = "ROOM_STATE", Bt[Bt.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Bt[Bt.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Bt[Bt.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", rt.ErrorCode = void 0, (kt = rt.ErrorCode || (rt.ErrorCode = {}))[kt.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", kt[kt.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", kt[kt.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", kt[kt.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", kt[kt.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", kt[kt.AUTH_FAILED = 4215] = "AUTH_FAILED", kt[kt.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13569: (tt, rt, Bt) => {
    var kt = Bt(13571),
      St = Bt(13598),
      Nt = Bt(13601),
      gt = Bt(13606),
      Lt = Bt(13611),
      Yt = Bt(13582),
      Dt = Bt(13615),
      dt = Bt(13567),
      xt = Bt(13622);
    class nt {
      constructor(tt, rt) {
        this.onStateChange = Lt.createSignal(), this.onError = Lt.createSignal(), this.sZ = Lt.createSignal(), this.onJoin = Lt.createSignal(), this.hasJoined = !1, this.onMessageHandlers = gt.createNanoEvents(), this.roomId = null, this.name = tt, this.packr = new xt.Packr, this.packr.encode(void 0), rt && (this.zW = new(Nt.getSerializer("schema")), this.rootSchema = rt, this.zW.state = new rt), this.onError(((tt, rt) => {
          var Bt;
          return null === (Bt = console.warn) || void 0 === Bt ? void 0 : Bt.call(console, `colyseus.js - onError => (${tt}) ${rt}`)
        })), this.sZ((() => this.Zn()))
      }
      connect(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          St = arguments.length > 3 ? arguments[3] : void 0,
          Nt = arguments.length > 4 ? arguments[4] : void 0;
        const gt = new kt.Connection(St.protocol);
        if (Bt.connection = gt, gt.events.onmessage = nt.prototype.onMessageCallback.bind(Bt), gt.events.onclose = function(tt) {
            var kt;
            if (!Bt.hasJoined) return null === (kt = console.warn) || void 0 === kt || kt.call(console, `Room connection was closed unexpectedly (${tt.code}): ${tt.reason}`), void Bt.onError.invoke(tt.code, tt.reason);
            tt.code === dt.CloseCode.DEVMODE_RESTART && rt ? rt() : (Bt.sZ.invoke(tt.code, tt.reason), Bt.destroy())
          }, gt.events.onerror = function(tt) {
            var rt;
            null === (rt = console.warn) || void 0 === rt || rt.call(console, `Room, onError (${tt.code}): ${tt.reason}`), Bt.onError.invoke(tt.code, tt.reason)
          }, "h3" === St.protocol) {
          const rt = new URL(tt);
          gt.connect(rt.origin, St)
        } else gt.connect(tt, Nt)
      }
      leave() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((rt => {
          this.sZ((tt => rt(tt))), this.connection ? tt ? (this.packr.buffer[0] = St.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.sZ.invoke(dt.CloseCode.CONSENTED)
        }))
      }
      Wn(tt, rt) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(tt), rt)
      }
      send(tt, rt) {
        const Bt = {
          offset: 1
        };
        this.packr.buffer[0] = St.Protocol.ROOM_DATA, "string" === typeof tt ? Yt.encode.string(this.packr.buffer, tt, Bt) : Yt.encode.number(this.packr.buffer, tt, Bt), this.packr.position = 0;
        const kt = void 0 !== rt ? this.packr.pack(rt, 2048 + Bt.offset) : this.packr.buffer.subarray(0, Bt.offset);
        this.connection.send(kt)
      }
      sendUnreliable(tt, rt) {
        const Bt = {
          offset: 1
        };
        this.packr.buffer[0] = St.Protocol.ROOM_DATA, "string" === typeof tt ? Yt.encode.string(this.packr.buffer, tt, Bt) : Yt.encode.number(this.packr.buffer, tt, Bt), this.packr.position = 0;
        const kt = void 0 !== rt ? this.packr.pack(rt, 2048 + Bt.offset) : this.packr.buffer.subarray(0, Bt.offset);
        this.connection.sendUnreliable(kt)
      }
      Um(tt, rt) {
        const Bt = {
          offset: 1
        };
        if (this.packr.buffer[0] = St.Protocol.ROOM_DATA_BYTES, "string" === typeof tt ? Yt.encode.string(this.packr.buffer, tt, Bt) : Yt.encode.number(this.packr.buffer, tt, Bt), rt.byteLength + Bt.offset > this.packr.buffer.byteLength) {
          const tt = new Uint8Array(Bt.offset + rt.byteLength);
          tt.set(this.packr.buffer), this.packr.useBuffer(tt)
        }
        this.packr.buffer.set(rt, Bt.offset), this.connection.send(this.packr.buffer.subarray(0, Bt.offset + rt.byteLength))
      }
      get state() {
        return this.zW.getState()
      }
      Zn() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.sZ.clear(), this.onMessageHandlers.events = {}, this.zW instanceof Dt.tV && (this.zW.Ax.root.callbacks = {})
      }
      onMessageCallback(tt) {
        const rt = new Uint8Array(tt.data),
          Bt = {
            offset: 1
          },
          kt = rt[0];
        if (kt === St.Protocol.JOIN_ROOM) {
          const tt = Yt.decode.utf8Read(rt, Bt, rt[Bt.offset++]);
          if (this.serializerId = Yt.decode.utf8Read(rt, Bt, rt[Bt.offset++]), !this.zW) {
            const tt = Nt.getSerializer(this.serializerId);
            this.zW = new tt
          }
          rt.byteLength > Bt.offset && this.zW.handshake && this.zW.handshake(rt, Bt), this.reconnectionToken = `${this.roomId}:${tt}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = St.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (kt === St.Protocol.ERROR) {
          const tt = Yt.decode.number(rt, Bt),
            kt = Yt.decode.string(rt, Bt);
          this.onError.invoke(tt, kt)
        } else if (kt === St.Protocol.LEAVE_ROOM) this.leave();
        else if (kt === St.Protocol.ROOM_STATE) this.zW.setState(rt, Bt), this.onStateChange.invoke(this.zW.getState());
        else if (kt === St.Protocol.ROOM_STATE_PATCH) this.zW.patch(rt, Bt), this.onStateChange.invoke(this.zW.getState());
        else if (kt === St.Protocol.ROOM_DATA) {
          const tt = Yt.decode.stringCheck(rt, Bt) ? Yt.decode.string(rt, Bt) : Yt.decode.number(rt, Bt),
            kt = rt.byteLength > Bt.offset ? xt.unpack(rt, {
              start: Bt.offset
            }) : void 0;
          this.dispatchMessage(tt, kt)
        } else if (kt === St.Protocol.ROOM_DATA_BYTES) {
          const tt = Yt.decode.stringCheck(rt, Bt) ? Yt.decode.string(rt, Bt) : Yt.decode.number(rt, Bt);
          this.dispatchMessage(tt, rt.subarray(Bt.offset))
        }
      }
      dispatchMessage(tt, rt) {
        var Bt;
        const kt = this.getMessageHandlerKey(tt);
        this.onMessageHandlers.events[kt] ? this.onMessageHandlers.emit(kt, rt) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", tt, rt) : null === (Bt = console.warn) || void 0 === Bt || Bt.call(console, `colyseus.js: onMessage() not registered for type '${tt}'.`)
      }
      destroy() {
        this.zW && this.zW.teardown()
      }
      getMessageHandlerKey(tt) {
        switch (typeof tt) {
          case "string":
            return tt;
          case "number":
            return `i${tt}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    rt.xM = nt
  },
  13637: (tt, rt, Bt) => {
    var kt = Bt(13565);
    let St;

    function Nt() {
      if (!St) try {
        St = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (tt) {}
      return St || "undefined" === typeof globalThis.indexedDB || (St = new gt), St || (St = {
        cache: {},
        setItem: function(tt, rt) {
          this.cache[tt] = rt
        },
        getItem: function(tt) {
          this.cache[tt]
        },
        removeItem: function(tt) {
          delete this.cache[tt]
        }
      }), St
    }
    class gt {
      constructor() {
        this.dbPromise = new Promise((tt => {
          const rt = indexedDB.open("_colyseus_storage", 1);
          rt.onupgradeneeded = () => rt.result.createObjectStore("store"), rt.onsuccess = () => tt(rt.result)
        }))
      }
      tx(tt, rt) {
        return kt.__awaiter(this, void 0, void 0, (function*() {
          const Bt = (yield this.dbPromise).transaction("store", tt).objectStore("store");
          return rt(Bt)
        }))
      }
      setItem(tt, rt) {
        return this.tx("readwrite", (Bt => Bt.put(rt, tt))).then()
      }
      getItem(tt) {
        return kt.__awaiter(this, void 0, void 0, (function*() {
          const rt = yield this.tx("readonly", (rt => rt.get(tt)));
          return new Promise((tt => {
            rt.onsuccess = () => tt(rt.result)
          }))
        }))
      }
      removeItem(tt) {
        return this.tx("readwrite", (rt => rt.delete(tt))).then()
      }
    }
    rt.getItem = function(tt, rt) {
      const Bt = Nt().getItem(tt);
      "undefined" !== typeof Promise && Bt instanceof Promise ? Bt.then((tt => rt(tt))) : rt(Bt)
    }, rt.removeItem = function(tt) {
      Nt().removeItem(tt)
    }, rt.setItem = function(tt, rt) {
      Nt().setItem(tt, rt)
    }
  },
  13606: (tt, rt) => {
    rt.createNanoEvents = () => ({
      emit(tt) {
        let rt = this.events[tt] || [];
        for (var Bt = arguments.length, kt = new Array(Bt > 1 ? Bt - 1 : 0), St = 1; St < Bt; St++) kt[St - 1] = arguments[St];
        for (let Nt = 0, gt = rt.length; Nt < gt; Nt++) rt[Nt](...kt)
      },
      events: {},
      on(tt, rt) {
        var Bt;
        return (null === (Bt = this.events[tt]) || void 0 === Bt ? void 0 : Bt.push(rt)) || (this.events[tt] = [rt]), () => {
          var Bt;
          this.events[tt] = null === (Bt = this.events[tt]) || void 0 === Bt ? void 0 : Bt.filter((tt => rt !== tt))
        }
      }
    })
  },
  13611: (tt, rt) => {
    class Bt {
      constructor() {
        this.handlers = []
      }
      register(tt) {
        return this.handlers.push(tt), this
      }
      invoke() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        this.handlers.forEach((tt => tt.apply(this, rt)))
      }
      invokeAsync() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return Promise.all(this.handlers.map((tt => tt.apply(this, rt))))
      }
      remove(tt) {
        const rt = this.handlers.indexOf(tt);
        this.handlers[rt] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    rt.EventEmitter = Bt, rt.createSignal = function() {
      const tt = new Bt;

      function rt(rt) {
        return tt.register(rt, null === this)
      }
      return rt.once = rt => {
        const Bt = function() {
          for (var kt = arguments.length, St = new Array(kt), Nt = 0; Nt < kt; Nt++) St[Nt] = arguments[Nt];
          rt.apply(this, St), tt.remove(Bt)
        };
        tt.register(Bt)
      }, rt.remove = rt => tt.remove(rt), rt.invoke = function() {
        return tt.invoke(...arguments)
      }, rt.invokeAsync = function() {
        return tt.invokeAsync(...arguments)
      }, rt.clear = () => tt.clear(), rt
    }
  },
  13567: (tt, rt) => {
    var Bt;
    rt.CloseCode = void 0, (Bt = rt.CloseCode || (rt.CloseCode = {}))[Bt.CONSENTED = 4e3] = "CONSENTED", Bt[Bt.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class kt extends Error {
      constructor(tt, rt) {
        super(rt), this.name = "ServerError", this.code = tt
      }
    }
    class St extends Error {
      constructor(tt) {
        super(tt), this.name = "AbortError"
      }
    }
    rt.AbortError = St, rt.ServerError = kt
  },
  13552: (tt, rt, Bt) => {
    Bt(13555);
    var kt = Bt(13559),
      St = Bt(13598),
      Nt = Bt(13569),
      gt = Bt(13632),
      Lt = Bt(13567),
      Yt = Bt(13615),
      Dt = Bt(13653),
      dt = Bt(13601);
    dt.registerSerializer("schema", Yt.tV), dt.registerSerializer("none", Dt.NoneSerializer), rt.Client = kt.Client, rt.MatchMakeError = kt.MatchMakeError, Object.defineProperty(rt, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return St.ErrorCode
      }
    }), Object.defineProperty(rt, "Protocol", {
      enumerable: !0,
      get: function() {
        return St.Protocol
      }
    }), rt.xM = Nt.xM, rt.Auth = gt.Auth, rt.ServerError = Lt.ServerError, rt.tV = Yt.tV, rt.getStateCallbacks = Yt.getStateCallbacks, rt.registerSerializer = dt.registerSerializer
  },
  13555: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = tt => null !== tt && "object" === typeof tt && tt.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13653: (tt, rt) => {
    rt.NoneSerializer = class {
      setState(tt) {}
      getState() {
        return null
      }
      patch(tt) {}
      teardown() {}
      handshake(tt) {}
    }
  },
  13615: (tt, rt, Bt) => {
    var kt = Bt(13582);
    rt.tV = class {
      setState(tt, rt) {
        this.Ax.decode(tt, rt)
      }
      getState() {
        return this.state
      }
      patch(tt, rt) {
        return this.Ax.decode(tt, rt)
      }
      teardown() {
        this.Ax.root.clearRefs()
      }
      handshake(tt, rt) {
        this.state ? (kt.Reflection.decode(tt, rt), this.Ax = new kt.Decoder(this.state)) : (this.Ax = kt.Reflection.decode(tt, rt), this.state = this.Ax.state)
      }
    }, rt.getStateCallbacks = function(tt) {
      try {
        return kt.getDecoderStateCallbacks(tt.zW.Ax)
      } catch (rt) {
        return
      }
    }
  },
  13601: (tt, rt) => {
    const Bt = {};
    rt.getSerializer = function(tt) {
      const rt = Bt[tt];
      if (!rt) throw new Error("missing serializer: " + tt);
      return rt
    }, rt.registerSerializer = function(tt, rt) {
      Bt[tt] = rt
    }
  },
  13573: (tt, rt, Bt) => {
    var kt = Bt(13565),
      St = Bt(13582);
    rt.H3TransportTransport = class {
      constructor(tt) {
        this.events = tt, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Bt = rt.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(rt.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(tt, Bt), this.wt.ready.then((tt => {
          console.log("WebTransport ready!", tt), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((tt => {
            this.reader = tt.value.readable.getReader(), this.writer = tt.value.writable.getWriter(), this.sendSeatReservation(rt.room.roomId, rt.sessionId, rt.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((tt => {
            console.error("failed to read incoming stream", tt), console.error("TODO: close the connection")
          }))
        })).catch((tt => {
          console.log("WebTransport not ready!", tt), this._close()
        })), this.wt.closed.then((tt => {
          console.log("WebTransport closed w/ success", tt), this.events.onclose({
            code: tt.closeCode,
            reason: tt.reason
          })
        })).catch((tt => {
          console.log("WebTransport closed w/ error", tt), this.events.onerror(tt), this.events.onclose({
            code: tt.closeCode,
            reason: tt.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(tt) {
        const rt = St.encode.number(this.lengthPrefixBuffer, tt.length, {
            offset: 0
          }),
          Bt = new Uint8Array(rt + tt.length);
        Bt.set(this.lengthPrefixBuffer.subarray(0, rt), 0), Bt.set(tt, rt), this.writer.write(Bt)
      }
      sendUnreliable(tt) {
        const rt = St.encode.number(this.lengthPrefixBuffer, tt.length, {
            offset: 0
          }),
          Bt = new Uint8Array(rt + tt.length);
        Bt.set(this.lengthPrefixBuffer.subarray(0, rt), 0), Bt.set(tt, rt), this.unreliableWriter.write(Bt)
      }
      close(tt, rt) {
        try {
          this.wt.close({
            closeCode: tt,
            reason: rt
          })
        } catch (Bt) {
          console.error(Bt)
        }
      }
      readIncomingData() {
        return kt.__awaiter(this, void 0, void 0, (function*() {
          let tt;
          for (; this.isOpen;) {
            try {
              tt = yield this.reader.read();
              const rt = tt.value,
                Bt = {
                  offset: 0
                };
              do {
                const tt = St.decode.number(rt, Bt);
                this.events.onmessage({
                  data: rt.subarray(Bt.offset, Bt.offset + tt)
                }), Bt.offset += tt
              } while (Bt.offset < rt.length)
            } catch (rt) {
              -1 === rt.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", rt);
              break
            }
            if (tt.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return kt.__awaiter(this, void 0, void 0, (function*() {
          let tt;
          for (; this.isOpen;) {
            try {
              tt = yield this.unreliableReader.read();
              const rt = tt.value,
                Bt = {
                  offset: 0
                };
              do {
                const tt = St.decode.number(rt, Bt);
                this.events.onmessage({
                  data: rt.subarray(Bt.offset, Bt.offset + tt)
                }), Bt.offset += tt
              } while (Bt.offset < rt.length)
            } catch (rt) {
              -1 === rt.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", rt);
              break
            }
            if (tt.done) break
          }
        }))
      }
      sendSeatReservation(tt, rt, Bt) {
        const kt = {
            offset: 0
          },
          Nt = [];
        St.encode.string(Nt, tt, kt), St.encode.string(Nt, rt, kt), Bt && St.encode.string(Nt, Bt, kt), this.writer.write(new Uint8Array(Nt).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13585: (tt, rt, Bt) => {
    var kt = Bt(13592);
    const St = globalThis.WebSocket || kt;
    rt.WebSocketTransport = class {
      constructor(tt) {
        this.events = tt
      }
      send(tt) {
        this.ws.send(tt)
      }
      sendUnreliable(tt) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(tt, rt) {
        try {
          this.ws = new St(tt, {
            headers: rt,
            protocols: this.protocols
          })
        } catch (Bt) {
          this.ws = new St(tt, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(tt, rt) {
        this.ws.close(tt, rt)
      }
      get isOpen() {
        return this.ws.readyState === St.OPEN
      }
    }
  },
  13592: tt => {
    tt.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13630: (tt, rt, Bt) => {
    function kt(tt, rt) {
      rt.headers = tt.headers || {}, rt.statusMessage = tt.statusText, rt.statusCode = tt.status, rt.data = tt.response
    }

    function St(tt, rt, Bt) {
      return new Promise((function(St, Nt) {
        Bt = Bt || {};
        var gt, Lt, Yt, Dt = new XMLHttpRequest,
          dt = Bt.body,
          xt = Bt.headers || {};
        for (gt in Bt.timeout && (Dt.timeout = Bt.timeout), Dt.ontimeout = Dt.onerror = function(tt) {
            tt.timeout = "timeout" == tt.type, Nt(tt)
          }, Dt.onabort = function(tt) {
            tt.aborted = !0, Nt(tt)
          }, Dt.open(tt, rt.href || rt), Dt.onload = function() {
            for (Yt = Dt.getAllResponseHeaders().trim().split(/[\r\n]+/), kt(Dt, Dt); Lt = Yt.shift();) Lt = Lt.split(": "), Dt.headers[Lt.shift().toLowerCase()] = Lt.join(": ");
            if ((Lt = Dt.headers["content-type"]) && ~Lt.indexOf("application/json")) try {
              Dt.data = JSON.parse(Dt.data, Bt.reviver)
            } catch (tt) {
              return kt(Dt, tt), Nt(tt)
            }(Dt.status >= 400 ? Nt : St)(Dt)
          }, typeof FormData < "u" && dt instanceof FormData || dt && "object" == typeof dt && (xt["content-type"] = "application/json", dt = JSON.stringify(dt)), Dt.withCredentials = !!Bt.withCredentials, xt) Dt.setRequestHeader(gt, xt[gt]);
        Dt.send(dt), Bt.signal && Bt.signal.addEventListener("abort", (function() {
          Dt.abort()
        }))
      }))
    }
    Bt.r(rt), Bt.d(rt, {
      del: () => Yt,
      get: () => Nt,
      patch: () => Lt,
      post: () => gt,
      put: () => Dt,
      send: () => St
    });
    var Nt = St.bind(St, "GET"),
      gt = St.bind(St, "POST"),
      Lt = St.bind(St, "PATCH"),
      Yt = St.bind(St, "DELETE"),
      Dt = St.bind(St, "PUT")
  },
  13622: (tt, rt, Bt) => {
    var kt, St, Nt;
    Bt.r(rt), Bt.d(rt, {
      ALWAYS: () => Hr,
      C1: () => Qt,
      DECIMAL_FIT: () => Ir,
      DECIMAL_ROUND: () => vr,
      Decoder: () => Dr,
      Encoder: () => or,
      FLOAT32_OPTIONS: () => Mr,
      NEVER: () => er,
      Packr: () => sr,
      RESERVE_START_SPACE: () => Er,
      RESET_BUFFER_MODE: () => Rr,
      REUSE_BUFFER_MODE: () => Gr,
      Unpackr: () => ct,
      addExtension: () => Jr,
      clearSource: () => Lr,
      decode: () => Ur,
      decodeIter: () => tB,
      encode: () => lr,
      encodeIter: () => rB,
      isNativeAccelerationEnabled: () => At,
      mapsAsObjects: () => kB,
      pack: () => zr,
      roundFloat32: () => Xr,
      unpack: () => xr,
      unpackMultiple: () => nr,
      useRecords: () => BB
    });
    try {
      kt = new TextDecoder
    } catch (SB) {}
    var gt = 0;
    const Lt = [];
    var Yt, Dt, dt, xt, nt, Ut = Lt,
      Mt = 0,
      it = {},
      Wt = 0,
      ft = 0,
      Kt = [],
      Zt = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Xt {}
    const Qt = new Xt;
    Qt.name = "MessagePack 0xC1";
    var wt, ht, Ot, jt = !1,
      Pt = 2;
    try {
      new Function("")
    } catch (SB) {
      Pt = 1 / 0
    }
    class ct {
      constructor(tt) {
        tt && (!1 === tt.useRecords && void 0 === tt.mapsAsObjects && (tt.mapsAsObjects = !0), tt.sequential && !1 !== tt.trusted && (tt.trusted = !0, tt.structures || 0 == tt.useRecords || (tt.structures = [], tt.maxSharedStructures || (tt.maxSharedStructures = 0))), tt.structures ? tt.structures.sharedLength = tt.structures.length : tt.getStructures && ((tt.structures = []).uninitialized = !0, tt.structures.sharedLength = 0), tt.int64AsNumber && (tt.int64AsType = "number")), Object.assign(this, tt)
      }
      unpack(tt, rt) {
        if (St) return gr((() => (Lr(), this ? this.unpack(tt, rt) : ct.prototype.unpack.call(Zt, tt, rt))));
        tt.buffer || tt.constructor !== ArrayBuffer || (tt = "undefined" !== typeof Buffer ? Buffer.from(tt) : new Uint8Array(tt)), "object" === typeof rt ? (Nt = rt.end || tt.length, gt = rt.start || 0) : (gt = 0, Nt = rt > -1 ? rt : tt.length), Mt = 0, ft = 0, Dt = null, Ut = Lt, dt = null, St = tt;
        try {
          nt = tt.dataView || (tt.dataView = new DataView(tt.buffer, tt.byteOffset, tt.byteLength))
        } catch (SB) {
          if (St = null, tt instanceof Uint8Array) throw SB;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (tt && "object" == typeof tt ? tt.constructor.name : typeof tt))
        }
        if (this instanceof ct) {
          if (it = this, this.structures) return Yt = this.structures, bt(rt);
          (!Yt || Yt.length > 0) && (Yt = [])
        } else it = Zt, (!Yt || Yt.length > 0) && (Yt = []);
        return bt(rt)
      }
      unpackMultiple(tt, rt) {
        let Bt, kt = 0;
        try {
          jt = !0;
          let St = tt.length,
            Nt = this ? this.unpack(tt, St) : dr.unpack(tt, St);
          if (!rt) {
            for (Bt = [Nt]; gt < St;) kt = gt, Bt.push(bt());
            return Bt
          }
          if (!1 === rt(Nt, kt, gt)) return;
          for (; gt < St;)
            if (kt = gt, !1 === rt(bt(), kt, gt)) return
        } catch (SB) {
          throw SB.lastPosition = kt, SB.values = Bt, SB
        } finally {
          jt = !1, Lr()
        }
      }
      _mergeStructures(tt, rt) {
        ht && (tt = ht.call(this, tt)), tt = tt || [], Object.isFrozen(tt) && (tt = tt.map((tt => tt.slice(0))));
        for (let Bt = 0, kt = tt.length; Bt < kt; Bt++) {
          let rt = tt[Bt];
          rt && (rt.isShared = !0, Bt >= 32 && (rt.highByte = Bt - 32 >> 5))
        }
        tt.sharedLength = tt.length;
        for (let Bt in rt || [])
          if (Bt >= 0) {
            let kt = tt[Bt],
              St = rt[Bt];
            St && (kt && ((tt.restoreStructures || (tt.restoreStructures = []))[Bt] = kt), tt[Bt] = St)
          } return this.structures = tt
      }
      decode(tt, rt) {
        return this.unpack(tt, rt)
      }
    }

    function bt(tt) {
      try {
        if (!it.trusted && !jt) {
          let tt = Yt.sharedLength || 0;
          tt < Yt.length && (Yt.length = tt)
        }
        let rt;
        if (it.randomAccessStructure && St[gt] < 64 && St[gt] >= 32 && wt ? (rt = wt(St, gt, Nt, it), St = null, tt && tt.lazy || !rt || (rt = rt.toJSON()), gt = Nt) : rt = yt(), dt && (gt = dt.postBundlePosition, dt = null), jt && (Yt.restoreStructures = null), gt == Nt) Yt && Yt.restoreStructures && mt(), Yt = null, St = null, xt && (xt = null);
        else {
          if (gt > Nt) throw new Error("Unexpected end of MessagePack data");
          if (!jt) {
            let tt;
            try {
              tt = JSON.stringify(rt, ((tt, rt) => "bigint" === typeof rt ? `${rt}n` : rt)).slice(0, 100)
            } catch (SB) {
              tt = "(JSON view not available " + SB + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + tt)
          }
        }
        return rt
      } catch (SB) {
        throw Yt && Yt.restoreStructures && mt(), Lr(), (SB instanceof RangeError || SB.message.startsWith("Unexpected end of buffer") || gt > Nt) && (SB.incomplete = !0), SB
      }
    }

    function mt() {
      for (let tt in Yt.restoreStructures) Yt[tt] = Yt.restoreStructures[tt];
      Yt.restoreStructures = null
    }

    function yt() {
      let tt = St[gt++];
      if (tt < 160) {
        if (tt < 128) {
          if (tt < 64) return tt;
          {
            let rt = Yt[63 & tt] || it.getStructures && Ct()[63 & tt];
            return rt ? (rt.read || (rt.read = pt(rt, 63 & tt)), rt.read()) : tt
          }
        }
        if (tt < 144) {
          if (tt -= 128, it.mapsAsObjects) {
            let rt = {};
            for (let Bt = 0; Bt < tt; Bt++) {
              let tt = Et();
              "__proto__" === tt && (tt = "__proto_"), rt[tt] = yt()
            }
            return rt
          } {
            let rt = new Map;
            for (let Bt = 0; Bt < tt; Bt++) rt.set(yt(), yt());
            return rt
          }
        } {
          tt -= 144;
          let rt = new Array(tt);
          for (let Bt = 0; Bt < tt; Bt++) rt[Bt] = yt();
          return it.freezeData ? Object.freeze(rt) : rt
        }
      }
      if (tt < 192) {
        let rt = tt - 160;
        if (ft >= gt) return Dt.slice(gt - Wt, (gt += rt) - Wt);
        if (0 == ft && Nt < 140) {
          let tt = rt < 16 ? Ht(rt) : et(rt);
          if (null != tt) return tt
        }
        return Vt(rt)
      } {
        let rt;
        switch (tt) {
          case 192:
            return null;
          case 193:
            return dt ? (rt = yt(), rt > 0 ? dt[1].slice(dt.position1, dt.position1 += rt) : dt[0].slice(dt.position0, dt.position0 -= rt)) : Qt;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (rt = St[gt++], void 0 === rt) throw new Error("Unexpected end of buffer");
            return It(rt);
          case 197:
            return rt = nt.getUint16(gt), gt += 2, It(rt);
          case 198:
            return rt = nt.getUint32(gt), gt += 4, It(rt);
          case 199:
            return Gt(St[gt++]);
          case 200:
            return rt = nt.getUint16(gt), gt += 2, Gt(rt);
          case 201:
            return rt = nt.getUint32(gt), gt += 4, Gt(rt);
          case 202:
            if (rt = nt.getFloat32(gt), it.useFloat32 > 2) {
              let tt = Yr[(127 & St[gt]) << 1 | St[gt + 1] >> 7];
              return gt += 4, (tt * rt + (rt > 0 ? .5 : -.5) | 0) / tt
            }
            return gt += 4, rt;
          case 203:
            return rt = nt.getFloat64(gt), gt += 8, rt;
          case 204:
            return St[gt++];
          case 205:
            return rt = nt.getUint16(gt), gt += 2, rt;
          case 206:
            return rt = nt.getUint32(gt), gt += 4, rt;
          case 207:
            return "number" === it.int64AsType ? (rt = 4294967296 * nt.getUint32(gt), rt += nt.getUint32(gt + 4)) : "string" === it.int64AsType ? rt = nt.getBigUint64(gt).toString() : "auto" === it.int64AsType ? (rt = nt.getBigUint64(gt), rt <= BigInt(2) << BigInt(52) && (rt = Number(rt))) : rt = nt.getBigUint64(gt), gt += 8, rt;
          case 208:
            return nt.getInt8(gt++);
          case 209:
            return rt = nt.getInt16(gt), gt += 2, rt;
          case 210:
            return rt = nt.getInt32(gt), gt += 4, rt;
          case 211:
            return "number" === it.int64AsType ? (rt = 4294967296 * nt.getInt32(gt), rt += nt.getUint32(gt + 4)) : "string" === it.int64AsType ? rt = nt.getBigInt64(gt).toString() : "auto" === it.int64AsType ? (rt = nt.getBigInt64(gt), rt >= BigInt(-2) << BigInt(52) && rt <= BigInt(2) << BigInt(52) && (rt = Number(rt))) : rt = nt.getBigInt64(gt), gt += 8, rt;
          case 212:
            if (rt = St[gt++], 114 == rt) return rr(63 & St[gt++]);
            {
              let tt = Kt[rt];
              if (tt) return tt.read ? (gt++, tt.read(yt())) : tt.noBuffer ? (gt++, tt()) : tt(St.subarray(gt, ++gt));
              throw new Error("Unknown extension " + rt)
            }
          case 213:
            return rt = St[gt], 114 == rt ? (gt++, rr(63 & St[gt++], St[gt++])) : Gt(2);
          case 214:
            return Gt(4);
          case 215:
            return Gt(8);
          case 216:
            return Gt(16);
          case 217:
            return rt = St[gt++], ft >= gt ? Dt.slice(gt - Wt, (gt += rt) - Wt) : Tt(rt);
          case 218:
            return rt = nt.getUint16(gt), ft >= (gt += 2) ? Dt.slice(gt - Wt, (gt += rt) - Wt) : ut(rt);
          case 219:
            return rt = nt.getUint32(gt), ft >= (gt += 4) ? Dt.slice(gt - Wt, (gt += rt) - Wt) : Jt(rt);
          case 220:
            return rt = nt.getUint16(gt), gt += 2, zt(rt);
          case 221:
            return rt = nt.getUint32(gt), gt += 4, zt(rt);
          case 222:
            return rt = nt.getUint16(gt), gt += 2, lt(rt);
          case 223:
            return rt = nt.getUint32(gt), gt += 4, lt(rt);
          default:
            if (tt >= 224) return tt - 256;
            if (void 0 === tt) {
              let tt = new Error("Unexpected end of MessagePack data");
              throw tt.incomplete = !0, tt
            }
            throw new Error("Unknown MessagePack token " + tt)
        }
      }
    }
    const Ft = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function pt(tt, rt) {
      function Bt() {
        if (Bt.count++ > Pt) {
          let Bt = tt.read = new Function("r", "return function(){return " + (it.freezeData ? "Object.freeze" : "") + "({" + tt.map((tt => "__proto__" === tt ? "__proto_:r()" : Ft.test(tt) ? tt + ":r()" : "[" + JSON.stringify(tt) + "]:r()")).join(",") + "})}")(yt);
          return 0 === tt.highByte && (tt.read = st(rt, tt.read)), Bt()
        }
        let kt = {};
        for (let rt = 0, Bt = tt.length; rt < Bt; rt++) {
          let Bt = tt[rt];
          "__proto__" === Bt && (Bt = "__proto_"), kt[Bt] = yt()
        }
        return it.freezeData ? Object.freeze(kt) : kt
      }
      return Bt.count = 0, 0 === tt.highByte ? st(rt, Bt) : Bt
    }
    const st = (tt, rt) => function() {
      let Bt = St[gt++];
      if (0 === Bt) return rt();
      let kt = tt < 32 ? -(tt + (Bt << 5)) : tt + (Bt << 5),
        Nt = Yt[kt] || Ct()[kt];
      if (!Nt) throw new Error("Record id is not defined for " + kt);
      return Nt.read || (Nt.read = pt(Nt, tt)), Nt.read()
    };

    function Ct() {
      let tt = gr((() => (St = null, it.getStructures())));
      return Yt = it._mergeStructures(tt, Yt)
    }
    var Vt = qt,
      Tt = qt,
      ut = qt,
      Jt = qt;
    let At = !1;

    function qt(tt) {
      let rt;
      if (tt < 16 && (rt = Ht(tt))) return rt;
      if (tt > 64 && kt) return kt.decode(St.subarray(gt, gt += tt));
      const Bt = gt + tt,
        Nt = [];
      for (rt = ""; gt < Bt;) {
        const tt = St[gt++];
        if (0 === (128 & tt)) Nt.push(tt);
        else if (192 === (224 & tt)) {
          const rt = 63 & St[gt++];
          Nt.push((31 & tt) << 6 | rt)
        } else if (224 === (240 & tt)) {
          const rt = 63 & St[gt++],
            Bt = 63 & St[gt++];
          Nt.push((31 & tt) << 12 | rt << 6 | Bt)
        } else if (240 === (248 & tt)) {
          let rt = (7 & tt) << 18 | (63 & St[gt++]) << 12 | (63 & St[gt++]) << 6 | 63 & St[gt++];
          rt > 65535 && (rt -= 65536, Nt.push(rt >>> 10 & 1023 | 55296), rt = 56320 | 1023 & rt), Nt.push(rt)
        } else Nt.push(tt);
        Nt.length >= 4096 && (rt += ot.apply(String, Nt), Nt.length = 0)
      }
      return Nt.length > 0 && (rt += ot.apply(String, Nt)), rt
    }

    function zt(tt) {
      let rt = new Array(tt);
      for (let Bt = 0; Bt < tt; Bt++) rt[Bt] = yt();
      return it.freezeData ? Object.freeze(rt) : rt
    }

    function lt(tt) {
      if (it.mapsAsObjects) {
        let rt = {};
        for (let Bt = 0; Bt < tt; Bt++) {
          let tt = Et();
          "__proto__" === tt && (tt = "__proto_"), rt[tt] = yt()
        }
        return rt
      } {
        let rt = new Map;
        for (let Bt = 0; Bt < tt; Bt++) rt.set(yt(), yt());
        return rt
      }
    }
    var ot = String.fromCharCode;

    function et(tt) {
      let rt = gt,
        Bt = new Array(tt);
      for (let kt = 0; kt < tt; kt++) {
        const tt = St[gt++];
        if ((128 & tt) > 0) return void(gt = rt);
        Bt[kt] = tt
      }
      return ot.apply(String, Bt)
    }

    function Ht(tt) {
      if (tt < 4) {
        if (tt < 2) {
          if (0 === tt) return "";
          {
            let tt = St[gt++];
            return (128 & tt) > 1 ? void(gt -= 1) : ot(tt)
          }
        } {
          let rt = St[gt++],
            Bt = St[gt++];
          if ((128 & rt) > 0 || (128 & Bt) > 0) return void(gt -= 2);
          if (tt < 3) return ot(rt, Bt);
          let kt = St[gt++];
          return (128 & kt) > 0 ? void(gt -= 3) : ot(rt, Bt, kt)
        }
      } {
        let rt = St[gt++],
          Bt = St[gt++],
          kt = St[gt++],
          Nt = St[gt++];
        if ((128 & rt) > 0 || (128 & Bt) > 0 || (128 & kt) > 0 || (128 & Nt) > 0) return void(gt -= 4);
        if (tt < 6) {
          if (4 === tt) return ot(rt, Bt, kt, Nt);
          {
            let tt = St[gt++];
            return (128 & tt) > 0 ? void(gt -= 5) : ot(rt, Bt, kt, Nt, tt)
          }
        }
        if (tt < 8) {
          let Lt = St[gt++],
            Yt = St[gt++];
          if ((128 & Lt) > 0 || (128 & Yt) > 0) return void(gt -= 6);
          if (tt < 7) return ot(rt, Bt, kt, Nt, Lt, Yt);
          let Dt = St[gt++];
          return (128 & Dt) > 0 ? void(gt -= 7) : ot(rt, Bt, kt, Nt, Lt, Yt, Dt)
        } {
          let Lt = St[gt++],
            Yt = St[gt++],
            Dt = St[gt++],
            dt = St[gt++];
          if ((128 & Lt) > 0 || (128 & Yt) > 0 || (128 & Dt) > 0 || (128 & dt) > 0) return void(gt -= 8);
          if (tt < 10) {
            if (8 === tt) return ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt);
            {
              let tt = St[gt++];
              return (128 & tt) > 0 ? void(gt -= 9) : ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, tt)
            }
          }
          if (tt < 12) {
            let xt = St[gt++],
              nt = St[gt++];
            if ((128 & xt) > 0 || (128 & nt) > 0) return void(gt -= 10);
            if (tt < 11) return ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, xt, nt);
            let Ut = St[gt++];
            return (128 & Ut) > 0 ? void(gt -= 11) : ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, xt, nt, Ut)
          } {
            let xt = St[gt++],
              nt = St[gt++],
              Ut = St[gt++],
              Mt = St[gt++];
            if ((128 & xt) > 0 || (128 & nt) > 0 || (128 & Ut) > 0 || (128 & Mt) > 0) return void(gt -= 12);
            if (tt < 14) {
              if (12 === tt) return ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt);
              {
                let tt = St[gt++];
                return (128 & tt) > 0 ? void(gt -= 13) : ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, tt)
              }
            } {
              let it = St[gt++],
                Wt = St[gt++];
              if ((128 & it) > 0 || (128 & Wt) > 0) return void(gt -= 14);
              if (tt < 15) return ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt);
              let ft = St[gt++];
              return (128 & ft) > 0 ? void(gt -= 15) : ot(rt, Bt, kt, Nt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft)
            }
          }
        }
      }
    }

    function vt() {
      let tt, rt = St[gt++];
      if (rt < 192) tt = rt - 160;
      else switch (rt) {
        case 217:
          tt = St[gt++];
          break;
        case 218:
          tt = nt.getUint16(gt), gt += 2;
          break;
        case 219:
          tt = nt.getUint32(gt), gt += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return qt(tt)
    }

    function It(tt) {
      return it.copyBuffers ? Uint8Array.prototype.slice.call(St, gt, gt += tt) : St.subarray(gt, gt += tt)
    }

    function Gt(tt) {
      let rt = St[gt++];
      if (Kt[rt]) {
        let Bt;
        return Kt[rt](St.subarray(gt, Bt = gt += tt), (tt => {
          gt = tt;
          try {
            return yt()
          } finally {
            gt = Bt
          }
        }))
      }
      throw new Error("Unknown extension type " + rt)
    }
    var Rt = new Array(4096);

    function Et() {
      let tt = St[gt++];
      if (!(tt >= 160 && tt < 192)) return gt--, tr(yt());
      if (tt -= 160, ft >= gt) return Dt.slice(gt - Wt, (gt += tt) - Wt);
      if (!(0 == ft && Nt < 180)) return Vt(tt);
      let rt, Bt = 4095 & (tt << 5 ^ (tt > 1 ? nt.getUint16(gt) : tt > 0 ? St[gt] : 0)),
        kt = Rt[Bt],
        Lt = gt,
        Yt = gt + tt - 3,
        dt = 0;
      if (kt && kt.bytes == tt) {
        for (; Lt < Yt;) {
          if (rt = nt.getUint32(Lt), rt != kt[dt++]) {
            Lt = 1879048192;
            break
          }
          Lt += 4
        }
        for (Yt += 3; Lt < Yt;)
          if (rt = St[Lt++], rt != kt[dt++]) {
            Lt = 1879048192;
            break
          } if (Lt === Yt) return gt = Lt, kt.string;
        Yt -= 3, Lt = gt
      }
      for (kt = [], Rt[Bt] = kt, kt.bytes = tt; Lt < Yt;) rt = nt.getUint32(Lt), kt.push(rt), Lt += 4;
      for (Yt += 3; Lt < Yt;) rt = St[Lt++], kt.push(rt);
      let xt = tt < 16 ? Ht(tt) : et(tt);
      return kt.string = null != xt ? xt : Vt(tt)
    }

    function tr(tt) {
      if ("string" === typeof tt) return tt;
      if ("number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt) return tt.toString();
      if (null == tt) return tt + "";
      if (it.allowArraysInMapKeys && Array.isArray(tt) && tt.flat().every((tt => ["string", "number", "boolean", "bigint"].includes(typeof tt)))) return tt.flat().toString();
      throw new Error("Invalid property type for record: " + typeof tt)
    }
    const rr = (tt, rt) => {
      let Bt = yt().map(tr),
        kt = tt;
      void 0 !== rt && (tt = tt < 32 ? -((rt << 5) + tt) : (rt << 5) + tt, Bt.highByte = rt);
      let St = Yt[tt];
      return St && (St.isShared || jt) && ((Yt.restoreStructures || (Yt.restoreStructures = []))[tt] = St), Yt[tt] = Bt, Bt.read = pt(Bt, kt), Bt.read()
    };
    Kt[0] = () => {}, Kt[0].noBuffer = !0, Kt[66] = tt => {
      let rt = tt.length,
        Bt = BigInt(128 & tt[0] ? tt[0] - 256 : tt[0]);
      for (let kt = 1; kt < rt; kt++) Bt <<= BigInt(8), Bt += BigInt(tt[kt]);
      return Bt
    };
    let Br = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Kt[101] = () => {
      let tt = yt();
      return (Br[tt[0]] || Error)(tt[1], {
        cause: tt[2]
      })
    }, Kt[105] = tt => {
      if (!1 === it.structuredClone) throw new Error("Structured clone extension is disabled");
      let rt = nt.getUint32(gt - 4);
      xt || (xt = new Map);
      let Bt, kt = St[gt];
      Bt = kt >= 144 && kt < 160 || 220 == kt || 221 == kt ? [] : {};
      let Nt = {
        target: Bt
      };
      xt.set(rt, Nt);
      let Lt = yt();
      return Nt.used ? Object.assign(Bt, Lt) : (Nt.target = Lt, Lt)
    }, Kt[112] = tt => {
      if (!1 === it.structuredClone) throw new Error("Structured clone extension is disabled");
      let rt = nt.getUint32(gt - 4),
        Bt = xt.get(rt);
      return Bt.used = !0, Bt.target
    }, Kt[115] = () => new Set(yt());
    const kr = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((tt => tt + "Array"));
    let Sr = "object" === typeof globalThis ? globalThis : window;
    Kt[116] = tt => {
      let rt = tt[0],
        Bt = kr[rt];
      if (!Bt) {
        if (16 === rt) {
          let rt = new ArrayBuffer(tt.length - 1);
          return new Uint8Array(rt).set(tt.subarray(1)), rt
        }
        throw new Error("Could not find typed array for code " + rt)
      }
      return new Sr[Bt](Uint8Array.prototype.slice.call(tt, 1).buffer)
    }, Kt[120] = () => {
      let tt = yt();
      return new RegExp(tt[0], tt[1])
    };
    const Nr = [];

    function gr(tt) {
      Ot && Ot();
      let rt = Nt,
        Bt = gt,
        kt = Mt,
        Lt = Wt,
        Kt = ft,
        Zt = Dt,
        Xt = Ut,
        Qt = xt,
        wt = dt,
        ht = new Uint8Array(St.slice(0, Nt)),
        Pt = Yt,
        ct = Yt.slice(0, Yt.length),
        bt = it,
        mt = jt,
        yt = tt();
      return Nt = rt, gt = Bt, Mt = kt, Wt = Lt, ft = Kt, Dt = Zt, Ut = Xt, xt = Qt, dt = wt, St = ht, jt = mt, (Yt = Pt).splice(0, Yt.length, ...ct), it = bt, nt = new DataView(St.buffer, St.byteOffset, St.byteLength), yt
    }

    function Lr() {
      St = null, xt = null, Yt = null
    }
    Kt[98] = tt => {
      let rt = (tt[0] << 24) + (tt[1] << 16) + (tt[2] << 8) + tt[3],
        Bt = gt;
      return gt += rt - tt.length, dt = Nr, (dt = [vt(), vt()]).position0 = 0, dt.position1 = 0, dt.postBundlePosition = gt, gt = Bt, yt()
    }, Kt[255] = tt => 4 == tt.length ? new Date(1e3 * (16777216 * tt[0] + (tt[1] << 16) + (tt[2] << 8) + tt[3])) : 8 == tt.length ? new Date(((tt[0] << 22) + (tt[1] << 14) + (tt[2] << 6) + (tt[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & tt[3]) + 16777216 * tt[4] + (tt[5] << 16) + (tt[6] << 8) + tt[7])) : 12 == tt.length ? new Date(((tt[0] << 24) + (tt[1] << 16) + (tt[2] << 8) + tt[3]) / 1e6 + 1e3 * ((128 & tt[4] ? -281474976710656 : 0) + 1099511627776 * tt[6] + 4294967296 * tt[7] + 16777216 * tt[8] + (tt[9] << 16) + (tt[10] << 8) + tt[11])) : new Date("invalid");
    const Yr = new Array(147);
    for (let NB = 0; NB < 256; NB++) Yr[NB] = +("1e" + Math.floor(45.15 - .30103 * NB));
    const Dr = ct;
    var dr = new ct({
      useRecords: !1
    });
    const xr = dr.unpack,
      nr = dr.unpackMultiple,
      Ur = dr.unpack,
      Mr = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let ir, Wr, fr, Kr = new Float32Array(1),
      Zr = new Uint8Array(Kr.buffer, 0, 4);

    function Xr(tt) {
      Kr[0] = tt;
      let rt = Yr[(127 & Zr[3]) << 1 | Zr[2] >> 7];
      return (rt * tt + (tt > 0 ? .5 : -.5) | 0) / rt
    }
    try {
      ir = new TextEncoder
    } catch (SB) {}
    const Qr = "undefined" !== typeof Buffer,
      wr = Qr ? function(tt) {
        return Buffer.allocUnsafeSlow(tt)
      } : Uint8Array,
      hr = Qr ? Buffer : Uint8Array,
      Or = Qr ? 4294967296 : 2144337920;
    let jr, Pr, cr, br, mr, yr = 0,
      Fr = null;
    const pr = /[\u0080-\uFFFF]/,
      ar = Symbol("record-id");
    class sr extends ct {
      constructor(tt) {
        let rt, Bt, kt, St;
        super(tt), this.offset = 0;
        let Nt = hr.prototype.utf8Write ? function(tt, rt) {
            return jr.utf8Write(tt, rt, jr.byteLength - rt)
          } : !(!ir || !ir.encodeInto) && function(tt, rt) {
            return ir.encodeInto(tt, jr.subarray(rt)).written
          },
          gt = this;
        tt || (tt = {});
        let Lt = tt && tt.sequential,
          Yt = tt.structures || tt.saveStructures,
          Dt = tt.maxSharedStructures;
        if (null == Dt && (Dt = Yt ? 32 : 0), Dt > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        tt.structuredClone && void 0 == tt.moreTypes && (this.moreTypes = !0);
        let dt = tt.maxOwnStructures;
        null == dt && (dt = Yt ? 32 : 64), this.structures || 0 == tt.useRecords || (this.structures = []);
        let xt = Dt > 32 || dt + Dt > 64,
          nt = Dt + 64,
          Ut = Dt + dt + 64;
        if (Ut > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Mt = [],
          it = 0,
          Wt = 0;
        this.pack = this.encode = function(tt, Nt) {
          if (jr || (jr = new wr(8192), cr = jr.dataView || (jr.dataView = new DataView(jr.buffer, 0, 8192)), yr = 0), br = jr.length - 10, br - yr < 2048 ? (jr = new wr(jr.length), cr = jr.dataView || (jr.dataView = new DataView(jr.buffer, 0, jr.length)), br = jr.length - 10, yr = 0) : yr = yr + 7 & 2147483640, rt = yr, Nt & Er && (yr += 255 & Nt), St = gt.structuredClone ? new Map : null, gt.bundleStrings && "string" !== typeof tt ? (Fr = [], Fr.size = 1 / 0) : Fr = null, kt = gt.structures, kt) {
            kt.uninitialized && (kt = gt._mergeStructures(gt.getStructures()));
            let tt = kt.sharedLength || 0;
            if (tt > Dt) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + kt.sharedLength);
            if (!kt.transitions) {
              kt.transitions = Object.create(null);
              for (let rt = 0; rt < tt; rt++) {
                let tt = kt[rt];
                if (!tt) continue;
                let Bt, St = kt.transitions;
                for (let rt = 0, kt = tt.length; rt < kt; rt++) {
                  let kt = tt[rt];
                  Bt = St[kt], Bt || (Bt = St[kt] = Object.create(null)), St = Bt
                }
                St[ar] = rt + 64
              }
              this.lastNamedStructuresLength = tt
            }
            Lt || (kt.nextId = tt + 64)
          }
          let Yt;
          Bt && (Bt = !1);
          try {
            gt.randomAccessStructure && tt && tt.constructor && tt.constructor === Object ? ct(tt) : Zt(tt);
            let Bt = Fr;
            if (Fr && ur(rt, Zt, 0), St && St.idsToInsert) {
              let tt = St.idsToInsert.sort(((tt, rt) => tt.offset > rt.offset ? 1 : -1)),
                kt = tt.length,
                Nt = -1;
              for (; Bt && kt > 0;) {
                let St = tt[--kt].offset + rt;
                St < Bt.stringsPosition + rt && -1 === Nt && (Nt = 0), St > Bt.position + rt ? Nt >= 0 && (Nt += 6) : (Nt >= 0 && (cr.setUint32(Bt.position + rt, cr.getUint32(Bt.position + rt) + Nt), Nt = -1), Bt = Bt.previous, kt++)
              }
              Nt >= 0 && Bt && cr.setUint32(Bt.position + rt, cr.getUint32(Bt.position + rt) + Nt), yr += 6 * tt.length, yr > br && Ot(yr), gt.offset = yr;
              let Lt = function(tt, rt) {
                let Bt, kt = 6 * rt.length,
                  St = tt.length - kt;
                for (; Bt = rt.pop();) {
                  let rt = Bt.offset,
                    Nt = Bt.id;
                  tt.copyWithin(rt + kt, rt, St), kt -= 6;
                  let gt = rt + kt;
                  tt[gt++] = 214, tt[gt++] = 105, tt[gt++] = Nt >> 24, tt[gt++] = Nt >> 16 & 255, tt[gt++] = Nt >> 8 & 255, tt[gt++] = 255 & Nt, St = rt
                }
                return tt
              }(jr.subarray(rt, yr), tt);
              return St = null, Lt
            }
            return gt.offset = yr, Nt & Gr ? (jr.start = rt, jr.end = yr, jr) : jr.subarray(rt, yr)
          } catch (SB) {
            throw Yt = SB, SB
          } finally {
            if (kt && (ft(), Bt && gt.saveStructures)) {
              let Bt = kt.sharedLength || 0,
                St = jr.subarray(rt, yr),
                Lt = Ar(kt, gt);
              if (!Yt) return !1 === gt.saveStructures(Lt, Lt.isCompatible) ? gt.pack(tt, Nt) : (gt.lastNamedStructuresLength = Bt, jr.length > 1073741824 && (jr = null), St)
            }
            jr.length > 1073741824 && (jr = null), Nt & Rr && (yr = rt)
          }
        };
        const ft = () => {
            Wt < 10 && Wt++;
            let tt = kt.sharedLength || 0;
            if (kt.length > tt && !Lt && (kt.length = tt), it > 1e4) kt.transitions = null, Wt = 0, it = 0, Mt.length > 0 && (Mt = []);
            else if (Mt.length > 0 && !Lt) {
              for (let tt = 0, rt = Mt.length; tt < rt; tt++) Mt[tt][ar] = 0;
              Mt = []
            }
          },
          Kt = tt => {
            var rt = tt.length;
            rt < 16 ? jr[yr++] = 144 | rt : rt < 65536 ? (jr[yr++] = 220, jr[yr++] = rt >> 8, jr[yr++] = 255 & rt) : (jr[yr++] = 221, cr.setUint32(yr, rt), yr += 4);
            for (let Bt = 0; Bt < rt; Bt++) Zt(tt[Bt])
          },
          Zt = tt => {
            yr > br && (jr = Ot(yr));
            var Bt, kt = typeof tt;
            if ("string" === kt) {
              let kt, St = tt.length;
              if (Fr && St >= 4 && St < 4096) {
                if ((Fr.size += St) > 21760) {
                  let tt, Bt, kt = (Fr[0] ? 3 * Fr[0].length + Fr[1].length : 0) + 10;
                  yr + kt > br && (jr = Ot(yr + kt)), Fr.position ? (Bt = Fr, jr[yr] = 200, yr += 3, jr[yr++] = 98, tt = yr - rt, yr += 4, ur(rt, Zt, 0), cr.setUint16(tt + rt - 3, yr - rt - tt)) : (jr[yr++] = 214, jr[yr++] = 98, tt = yr - rt, yr += 4), Fr = ["", ""], Fr.previous = Bt, Fr.size = 0, Fr.position = tt
                }
                let Bt = pr.test(tt);
                return Fr[Bt ? 0 : 1] += tt, jr[yr++] = 193, void Zt(Bt ? -St : St)
              }
              kt = St < 32 ? 1 : St < 256 ? 2 : St < 65536 ? 3 : 5;
              let gt = 3 * St;
              if (yr + gt > br && (jr = Ot(yr + gt)), St < 64 || !Nt) {
                let rt, Nt, gt, Lt = yr + kt;
                for (rt = 0; rt < St; rt++) Nt = tt.charCodeAt(rt), Nt < 128 ? jr[Lt++] = Nt : Nt < 2048 ? (jr[Lt++] = Nt >> 6 | 192, jr[Lt++] = 63 & Nt | 128) : 55296 === (64512 & Nt) && 56320 === (64512 & (gt = tt.charCodeAt(rt + 1))) ? (Nt = 65536 + ((1023 & Nt) << 10) + (1023 & gt), rt++, jr[Lt++] = Nt >> 18 | 240, jr[Lt++] = Nt >> 12 & 63 | 128, jr[Lt++] = Nt >> 6 & 63 | 128, jr[Lt++] = 63 & Nt | 128) : (jr[Lt++] = Nt >> 12 | 224, jr[Lt++] = Nt >> 6 & 63 | 128, jr[Lt++] = 63 & Nt | 128);
                Bt = Lt - yr - kt
              } else Bt = Nt(tt, yr + kt);
              Bt < 32 ? jr[yr++] = 160 | Bt : Bt < 256 ? (kt < 2 && jr.copyWithin(yr + 2, yr + 1, yr + 1 + Bt), jr[yr++] = 217, jr[yr++] = Bt) : Bt < 65536 ? (kt < 3 && jr.copyWithin(yr + 3, yr + 2, yr + 2 + Bt), jr[yr++] = 218, jr[yr++] = Bt >> 8, jr[yr++] = 255 & Bt) : (kt < 5 && jr.copyWithin(yr + 5, yr + 3, yr + 3 + Bt), jr[yr++] = 219, cr.setUint32(yr, Bt), yr += 4), yr += Bt
            } else if ("number" === kt)
              if (tt >>> 0 === tt) tt < 32 || tt < 128 && !1 === this.useRecords || tt < 64 && !this.randomAccessStructure ? jr[yr++] = tt : tt < 256 ? (jr[yr++] = 204, jr[yr++] = tt) : tt < 65536 ? (jr[yr++] = 205, jr[yr++] = tt >> 8, jr[yr++] = 255 & tt) : (jr[yr++] = 206, cr.setUint32(yr, tt), yr += 4);
              else if ((tt | 0) === tt) tt >= -32 ? jr[yr++] = 256 + tt : tt >= -128 ? (jr[yr++] = 208, jr[yr++] = tt + 256) : tt >= -32768 ? (jr[yr++] = 209, cr.setInt16(yr, tt), yr += 2) : (jr[yr++] = 210, cr.setInt32(yr, tt), yr += 4);
            else {
              let rt;
              if ((rt = this.useFloat32) > 0 && tt < 4294967296 && tt >= -2147483648) {
                let Bt;
                if (jr[yr++] = 202, cr.setFloat32(yr, tt), rt < 4 || ((Bt = tt * Yr[(127 & jr[yr]) << 1 | jr[yr + 1] >> 7]) | 0) === Bt) return void(yr += 4);
                yr--
              }
              jr[yr++] = 203, cr.setFloat64(yr, tt), yr += 8
            } else if ("object" === kt || "function" === kt)
              if (tt) {
                if (St) {
                  let Bt = St.get(tt);
                  if (Bt) {
                    if (!Bt.id) {
                      let tt = St.idsToInsert || (St.idsToInsert = []);
                      Bt.id = tt.push(Bt)
                    }
                    return jr[yr++] = 214, jr[yr++] = 112, cr.setUint32(yr, Bt.id), void(yr += 4)
                  }
                  St.set(tt, {
                    offset: yr - rt
                  })
                }
                let Nt = tt.constructor;
                if (Nt === Object) ht(tt);
                else if (Nt === Array) Kt(tt);
                else if (Nt === Map)
                  if (this.mapAsEmptyObject) jr[yr++] = 128;
                  else {
                    (Bt = tt.size) < 16 ? jr[yr++] = 128 | Bt : Bt < 65536 ? (jr[yr++] = 222, jr[yr++] = Bt >> 8, jr[yr++] = 255 & Bt) : (jr[yr++] = 223, cr.setUint32(yr, Bt), yr += 4);
                    for (let [rt, Bt] of tt) Zt(rt), Zt(Bt)
                  }
                else {
                  for (let rt = 0, Bt = Wr.length; rt < Bt; rt++) {
                    if (tt instanceof fr[rt]) {
                      let Bt = Wr[rt];
                      if (Bt.write) {
                        Bt.type && (jr[yr++] = 212, jr[yr++] = Bt.type, jr[yr++] = 0);
                        let rt = Bt.write.call(this, tt);
                        return void(rt === tt ? Array.isArray(tt) ? Kt(tt) : ht(tt) : Zt(rt))
                      }
                      let kt, St = jr,
                        Nt = cr,
                        gt = yr;
                      jr = null;
                      try {
                        kt = Bt.pack.call(this, tt, (tt => (jr = St, St = null, yr += tt, yr > br && Ot(yr), {
                          target: jr,
                          targetView: cr,
                          position: yr - tt
                        })), Zt)
                      } finally {
                        St && (jr = St, cr = Nt, yr = gt, br = jr.length - 10)
                      }
                      return void(kt && (kt.length + yr > br && Ot(kt.length + yr), yr = Tr(kt, jr, yr, Bt.type)))
                    }
                  }
                  if (Array.isArray(tt)) Kt(tt);
                  else {
                    if (tt.toJSON) {
                      const rt = tt.toJSON();
                      if (rt !== tt) return Zt(rt)
                    }
                    if ("function" === kt) return Zt(this.writeFunction && this.writeFunction(tt));
                    ht(tt)
                  }
                }
              } else jr[yr++] = 192;
            else if ("boolean" === kt) jr[yr++] = tt ? 195 : 194;
            else if ("bigint" === kt) {
              if (tt < BigInt(1) << BigInt(63) && tt >= -(BigInt(1) << BigInt(63))) jr[yr++] = 211, cr.setBigInt64(yr, tt);
              else if (tt < BigInt(1) << BigInt(64) && tt > 0) jr[yr++] = 207, cr.setBigUint64(yr, tt);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Zt(tt.toString());
                  if (this.useBigIntExtension && tt < BigInt(2) ** BigInt(1023) && tt > -(BigInt(2) ** BigInt(1023))) {
                    jr[yr++] = 199, yr++, jr[yr++] = 66;
                    let rt, Bt = [];
                    do {
                      let kt = tt & BigInt(255);
                      rt = (kt & BigInt(128)) === (tt < BigInt(0) ? BigInt(128) : BigInt(0)), Bt.push(kt), tt >>= BigInt(8)
                    } while (tt !== BigInt(0) && tt !== BigInt(-1) || !rt);
                    jr[yr - 2] = Bt.length;
                    for (let tt = Bt.length; tt > 0;) jr[yr++] = Number(Bt[--tt]);
                    return
                  }
                  throw new RangeError(tt + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                jr[yr++] = 203, cr.setFloat64(yr, Number(tt))
              }
              yr += 8
            } else {
              if ("undefined" !== kt) throw new Error("Unknown type: " + kt);
              this.encodeUndefinedAsNil ? jr[yr++] = 192 : (jr[yr++] = 212, jr[yr++] = 0, jr[yr++] = 0)
            }
          },
          Xt = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? tt => {
            let rt;
            if (this.skipValues) {
              rt = [];
              for (let Bt in tt) "function" === typeof tt.hasOwnProperty && !tt.hasOwnProperty(Bt) || this.skipValues.includes(tt[Bt]) || rt.push(Bt)
            } else rt = Object.keys(tt);
            let Bt, kt = rt.length;
            if (kt < 16 ? jr[yr++] = 128 | kt : kt < 65536 ? (jr[yr++] = 222, jr[yr++] = kt >> 8, jr[yr++] = 255 & kt) : (jr[yr++] = 223, cr.setUint32(yr, kt), yr += 4), this.coercibleKeyAsNumber)
              for (let St = 0; St < kt; St++) {
                Bt = rt[St];
                let kt = Number(Bt);
                Zt(isNaN(kt) ? Bt : kt), Zt(tt[Bt])
              } else
                for (let St = 0; St < kt; St++) Zt(Bt = rt[St]), Zt(tt[Bt])
          } : tt => {
            jr[yr++] = 222;
            let Bt = yr - rt;
            yr += 2;
            let kt = 0;
            for (let rt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(rt)) && (Zt(rt), Zt(tt[rt]), kt++);
            if (kt > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            jr[Bt++ + rt] = kt >> 8, jr[Bt + rt] = 255 & kt
          },
          Qt = !1 === this.useRecords ? Xt : tt.progressiveRecords && !xt ? tt => {
            let Bt, St, Nt = kt.transitions || (kt.transitions = Object.create(null)),
              gt = yr++ - rt;
            for (let Lt in tt)
              if ("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(Lt)) {
                if (Bt = Nt[Lt], Bt) Nt = Bt;
                else {
                  let Yt = Object.keys(tt),
                    Dt = Nt;
                  Nt = kt.transitions;
                  let dt = 0;
                  for (let tt = 0, rt = Yt.length; tt < rt; tt++) {
                    let rt = Yt[tt];
                    Bt = Nt[rt], Bt || (Bt = Nt[rt] = Object.create(null), dt++), Nt = Bt
                  }
                  gt + rt + 1 == yr ? (yr--, jt(Nt, Yt, dt)) : Pt(Nt, Yt, gt, dt), St = !0, Nt = Dt[Lt]
                }
                Zt(tt[Lt])
              } if (!St) {
              let Bt = Nt[ar];
              Bt ? jr[gt + rt] = Bt : Pt(Nt, Object.keys(tt), gt, 0)
            }
          } : tt => {
            let rt, Bt = kt.transitions || (kt.transitions = Object.create(null)),
              St = 0;
            for (let kt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(kt)) && (rt = Bt[kt], rt || (rt = Bt[kt] = Object.create(null), St++), Bt = rt);
            let Nt = Bt[ar];
            Nt ? Nt >= 96 && xt ? (jr[yr++] = 96 + (31 & (Nt -= 96)), jr[yr++] = Nt >> 5) : jr[yr++] = Nt : jt(Bt, Bt.__keys__ || Object.keys(tt), St);
            for (let kt in tt)("function" !== typeof tt.hasOwnProperty || tt.hasOwnProperty(kt)) && Zt(tt[kt])
          },
          wt = "function" == typeof this.useRecords && this.useRecords,
          ht = wt ? tt => {
            wt(tt) ? Qt(tt) : Xt(tt)
          } : Qt,
          Ot = tt => {
            let Bt;
            if (tt > 16777216) {
              if (tt - rt > Or) throw new Error("Packed buffer would be larger than maximum buffer size");
              Bt = Math.min(Or, 4096 * Math.round(Math.max((tt - rt) * (tt > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Bt = 1 + (Math.max(tt - rt << 2, jr.length - 1) >> 12) << 12;
            let kt = new wr(Bt);
            return cr = kt.dataView || (kt.dataView = new DataView(kt.buffer, 0, Bt)), tt = Math.min(tt, jr.length), jr.copy ? jr.copy(kt, 0, rt, tt) : kt.set(jr.slice(rt, tt)), yr -= rt, rt = 0, br = kt.length - 10, jr = kt
          },
          jt = (tt, rt, St) => {
            let Nt = kt.nextId;
            Nt || (Nt = 64), Nt < nt && this.shouldShareStructure && !this.shouldShareStructure(rt) ? (Nt = kt.nextOwnId, Nt < Ut || (Nt = nt), kt.nextOwnId = Nt + 1) : (Nt >= Ut && (Nt = nt), kt.nextId = Nt + 1);
            let gt = rt.highByte = Nt >= 96 && xt ? Nt - 96 >> 5 : -1;
            tt[ar] = Nt, tt.__keys__ = rt, kt[Nt - 64] = rt, Nt < nt ? (rt.isShared = !0, kt.sharedLength = Nt - 63, Bt = !0, gt >= 0 ? (jr[yr++] = 96 + (31 & Nt), jr[yr++] = gt) : jr[yr++] = Nt) : (gt >= 0 ? (jr[yr++] = 213, jr[yr++] = 114, jr[yr++] = 96 + (31 & Nt), jr[yr++] = gt) : (jr[yr++] = 212, jr[yr++] = 114, jr[yr++] = Nt), St && (it += Wt * St), Mt.length >= dt && (Mt.shift()[ar] = 0), Mt.push(tt), Zt(rt))
          },
          Pt = (tt, Bt, kt, St) => {
            let Nt = jr,
              gt = yr,
              Lt = br,
              Yt = rt;
            jr = Pr, yr = 0, rt = 0, jr || (Pr = jr = new wr(8192)), br = jr.length - 10, jt(tt, Bt, St), Pr = jr;
            let Dt = yr;
            if (jr = Nt, yr = gt, br = Lt, rt = Yt, Dt > 1) {
              let tt = yr + Dt - 1;
              tt > br && Ot(tt);
              let Bt = kt + rt;
              jr.copyWithin(Bt + Dt, Bt + 1, yr), jr.set(Pr.slice(0, Dt), Bt), yr = tt
            } else jr[kt + rt] = Pr[0]
          },
          ct = tt => {
            let St = mr(tt, jr, rt, yr, kt, Ot, ((tt, rt, kt) => {
              if (kt) return Bt = !0;
              yr = rt;
              let St = jr;
              return Zt(tt), ft(), St !== jr ? {
                position: yr,
                targetView: cr,
                target: jr
              } : yr
            }), this);
            if (0 === St) return ht(tt);
            yr = St
          }
      }
      useBuffer(tt) {
        jr = tt, cr = jr.dataView || (jr.dataView = new DataView(jr.buffer, jr.byteOffset, jr.byteLength)), yr = 0
      }
      set position(tt) {
        yr = tt
      }
      get position() {
        return yr
      }
      set buffer(tt) {
        jr = tt
      }
      get buffer() {
        return jr
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Cr(tt, rt, Bt, kt) {
      let St = tt.byteLength;
      if (St + 1 < 256) {
        var {
          target: Nt,
          position: gt
        } = Bt(4 + St);
        Nt[gt++] = 199, Nt[gt++] = St + 1
      } else if (St + 1 < 65536) {
        var {
          target: Nt,
          position: gt
        } = Bt(5 + St);
        Nt[gt++] = 200, Nt[gt++] = St + 1 >> 8, Nt[gt++] = St + 1 & 255
      } else {
        var {
          target: Nt,
          position: gt,
          targetView: Lt
        } = Bt(7 + St);
        Nt[gt++] = 201, Lt.setUint32(gt, St + 1), gt += 4
      }
      Nt[gt++] = 116, Nt[gt++] = rt, tt.buffer || (tt = new Uint8Array(tt)), Nt.set(new Uint8Array(tt.buffer, tt.byteOffset, tt.byteLength), gt)
    }

    function Vr(tt, rt) {
      let Bt = tt.byteLength;
      var kt, St;
      if (Bt < 256) {
        var {
          target: kt,
          position: St
        } = rt(Bt + 2);
        kt[St++] = 196, kt[St++] = Bt
      } else if (Bt < 65536) {
        var {
          target: kt,
          position: St
        } = rt(Bt + 3);
        kt[St++] = 197, kt[St++] = Bt >> 8, kt[St++] = 255 & Bt
      } else {
        var {
          target: kt,
          position: St,
          targetView: Nt
        } = rt(Bt + 5);
        kt[St++] = 198, Nt.setUint32(St, Bt), St += 4
      }
      kt.set(tt, St)
    }

    function Tr(tt, rt, Bt, kt) {
      let St = tt.length;
      switch (St) {
        case 1:
          rt[Bt++] = 212;
          break;
        case 2:
          rt[Bt++] = 213;
          break;
        case 4:
          rt[Bt++] = 214;
          break;
        case 8:
          rt[Bt++] = 215;
          break;
        case 16:
          rt[Bt++] = 216;
          break;
        default:
          St < 256 ? (rt[Bt++] = 199, rt[Bt++] = St) : St < 65536 ? (rt[Bt++] = 200, rt[Bt++] = St >> 8, rt[Bt++] = 255 & St) : (rt[Bt++] = 201, rt[Bt++] = St >> 24, rt[Bt++] = St >> 16 & 255, rt[Bt++] = St >> 8 & 255, rt[Bt++] = 255 & St)
      }
      return rt[Bt++] = kt, rt.set(tt, Bt), Bt += St
    }

    function ur(tt, rt, Bt) {
      if (Fr.length > 0) {
        cr.setUint32(Fr.position + tt, yr + Bt - Fr.position - tt), Fr.stringsPosition = yr - tt;
        let kt = Fr;
        Fr = null, rt(kt[0]), rt(kt[1])
      }
    }

    function Jr(tt) {
      if (tt.Class) {
        if (!tt.pack && !tt.write) throw new Error("Extension has no pack or write function");
        if (tt.pack && !tt.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        fr.unshift(tt.Class), Wr.unshift(tt)
      }! function(tt) {
        tt.unpack ? Kt[tt.type] = tt.unpack : Kt[tt.type] = tt
      }(tt)
    }

    function Ar(tt, rt) {
      return tt.isCompatible = tt => {
        let Bt = !tt || (rt.lastNamedStructuresLength || 0) === tt.length;
        return Bt || rt._mergeStructures(tt), Bt
      }, tt
    }
    fr = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Xt], Wr = [{
      pack(tt, rt, Bt) {
        let kt = tt.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === tt.getMilliseconds()) && kt >= 0 && kt < 4294967296) {
          let {
            target: tt,
            targetView: Bt,
            position: St
          } = rt(6);
          tt[St++] = 214, tt[St++] = 255, Bt.setUint32(St, kt)
        } else if (kt > 0 && kt < 4294967296) {
          let {
            target: Bt,
            targetView: St,
            position: Nt
          } = rt(10);
          Bt[Nt++] = 215, Bt[Nt++] = 255, St.setUint32(Nt, 4e6 * tt.getMilliseconds() + (kt / 1e3 / 4294967296 | 0)), St.setUint32(Nt + 4, kt)
        } else if (isNaN(kt)) {
          if (this.onInvalidDate) return rt(0), Bt(this.onInvalidDate());
          let {
            target: tt,
            targetView: kt,
            position: St
          } = rt(3);
          tt[St++] = 212, tt[St++] = 255, tt[St++] = 255
        } else {
          let {
            target: Bt,
            targetView: St,
            position: Nt
          } = rt(15);
          Bt[Nt++] = 199, Bt[Nt++] = 12, Bt[Nt++] = 255, St.setUint32(Nt, 1e6 * tt.getMilliseconds()), St.setBigInt64(Nt + 4, BigInt(Math.floor(kt)))
        }
      }
    }, {
      pack(tt, rt, Bt) {
        if (this.setAsEmptyObject) return rt(0), Bt({});
        let kt = Array.from(tt),
          {
            target: St,
            position: Nt
          } = rt(this.moreTypes ? 3 : 0);
        this.moreTypes && (St[Nt++] = 212, St[Nt++] = 115, St[Nt++] = 0), Bt(kt)
      }
    }, {
      pack(tt, rt, Bt) {
        let {
          target: kt,
          position: St
        } = rt(this.moreTypes ? 3 : 0);
        this.moreTypes && (kt[St++] = 212, kt[St++] = 101, kt[St++] = 0), Bt([tt.name, tt.message, tt.cause])
      }
    }, {
      pack(tt, rt, Bt) {
        let {
          target: kt,
          position: St
        } = rt(this.moreTypes ? 3 : 0);
        this.moreTypes && (kt[St++] = 212, kt[St++] = 120, kt[St++] = 0), Bt([tt.source, tt.flags])
      }
    }, {
      pack(tt, rt) {
        this.moreTypes ? Cr(tt, 16, rt) : Vr(Qr ? Buffer.from(tt) : new Uint8Array(tt), rt)
      }
    }, {
      pack(tt, rt) {
        let Bt = tt.constructor;
        Bt !== hr && this.moreTypes ? Cr(tt, kr.indexOf(Bt.name), rt) : Vr(tt, rt)
      }
    }, {
      pack(tt, rt) {
        let {
          target: Bt,
          position: kt
        } = rt(1);
        Bt[kt] = 193
      }
    }];
    let qr = new sr({
      useRecords: !1
    });
    const zr = qr.pack,
      lr = qr.pack,
      or = sr,
      {
        NEVER: er,
        ALWAYS: Hr,
        DECIMAL_ROUND: vr,
        DECIMAL_FIT: Ir
      } = Mr,
      Gr = 512,
      Rr = 1024,
      Er = 2048;
    const tB = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!tt || "object" !== typeof tt) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Bt = new ct(rt);
        let kt;
        const St = tt => {
          let rt;
          kt && (tt = Buffer.concat([kt, tt]), kt = void 0);
          try {
            rt = Bt.unpackMultiple(tt)
          } catch (St) {
            if (!St.incomplete) throw St;
            kt = tt.slice(St.lastPosition), rt = St.values
          }
          return rt
        };
        return "function" === typeof tt[Symbol.iterator] ? function*() {
          for (const rt of tt) yield* St(rt)
        }() : "function" === typeof tt[Symbol.asyncIterator] ? async function*() {
          for await (const rt of tt) yield* St(rt)
        }(): void 0
      },
      rB = function(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (tt && "object" === typeof tt) {
          if ("function" === typeof tt[Symbol.iterator]) return function*(tt, rt) {
            const Bt = new sr(rt);
            for (const kt of tt) yield Bt.pack(kt)
          }(tt, rt);
          if ("function" === typeof tt.then || "function" === typeof tt[Symbol.asyncIterator]) return async function*(tt, rt) {
            const Bt = new sr(rt);
            for await (const kt of tt) yield Bt.pack(kt)
          }(tt, rt);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      BB = !1,
      kB = !0
  },
  13582: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      $changes: () => it,
      $childType: () => Wt,
      $decoder: () => dt,
      $deleteByIndex: () => Ut,
      $encoder: () => Dt,
      $filter: () => xt,
      $getByIndex: () => nt,
      $numFields: () => Pt,
      $refId: () => Lt,
      $track: () => Yt,
      $values: () => Qt,
      ArraySchema: () => kk,
      Callbacks: () => SS,
      ChangeTree: () => yB,
      CollectionSchema: () => gk,
      Decoder: () => Ik,
      Encoder: () => lk,
      FieldBuilder: () => Dk,
      MapSchema: () => Nk,
      Metadata: () => vr,
      OPERATION: () => St,
      Reflection: () => tS,
      ReflectionField: () => Rk,
      ReflectionType: () => Ek,
      Root: () => Fk,
      Schema: () => mk,
      SetSchema: () => Lk,
      StateCallbackStrategy: () => kS,
      StateView: () => Vk,
      StreamSchema: () => Yk,
      TypeContext: () => Ar,
      createPool: () => gS,
      decode: () => Xr,
      decodeKeyValueOperation: () => GB,
      decodeSchemaOperation: () => IB,
      defineCustomTypes: () => Or,
      defineTypes: () => Pk,
      deprecated: () => Ok,
      dumpChanges: () => bk,
      encode: () => Br,
      encodeArray: () => uB,
      encodeIndexedEntry: () => VB,
      encodeKeyValueOperation: () => TB,
      encodeMapEntry: () => CB,
      encodeSchemaOperation: () => sB,
      Xn: () => Wk,
      fullStateOnly: () => Xk,
      getDecoderStateCallbacks: () => rS,
      getEncodeDescriptor: () => rB,
      getRawChangesCallback: () => BS,
      isBuilder: () => dk,
      patchOnly: () => Zk,
      registerType: () => hr,
      schema: () => ck,
      t: () => Mk,
      type: () => Qk,
      unreliable: () => Kk,
      view: () => fk
    });
    const kt = 255;
    var St;

    function Nt(tt) {
      Object.defineProperty(tt, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(tt) {
      tt[tt.ADD = 128] = "ADD", tt[tt.REPLACE = 0] = "REPLACE", tt[tt.DELETE = 64] = "DELETE", tt[tt.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", tt[tt.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", tt[tt.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", tt[tt.CLEAR = 10] = "CLEAR", tt[tt.REVERSE = 15] = "REVERSE", tt[tt.MOVE = 32] = "MOVE", tt[tt.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", tt[tt.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(St || (St = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const gt = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const tt = "colyseus.symbolRegistry",
        rt = gt[tt] || (gt[tt] = Object.create(null));
      Symbol.for = function(tt) {
        return rt[tt] || (rt[tt] = Symbol(tt))
      }, Symbol.keyFor = function(tt) {
        for (const Bt in rt)
          if (rt[Bt] === tt) return Bt
      }
    }
    const Lt = Symbol.for("$refId"),
      Yt = "~track",
      Dt = "~encoder",
      dt = "~decoder",
      xt = "~filter",
      nt = "~getByIndex",
      Ut = "~deleteByIndex",
      Mt = "~resyncPrune",
      it = Symbol.for("$changes"),
      Wt = Symbol.for("$childType"),
      ft = Symbol.for("$proxyTarget"),
      Kt = "~onEncodeEnd",
      Zt = "~reset",
      Xt = "~onDecodeEnd",
      Qt = Symbol.for("$values"),
      wt = "~builder",
      ht = "~descriptors",
      Ot = "~__encodeDescriptor",
      jt = "~encoders",
      Pt = "~__numFields",
      ct = "~__refTypeFieldIndexes",
      bt = "~__viewFieldIndexes",
      mt = "$__fieldIndexesByViewTag",
      yt = "~__unreliableFieldIndexes",
      Ft = "~__patchOnlyFieldIndexes",
      pt = "~__fullSyncSkipIndexes",
      st = "~__fullStateOnlyFieldIndexes",
      Ct = "~__streamFieldIndexes",
      Vt = "~__streamPriorities";
    let Tt;
    try {
      Tt = new TextEncoder
    } catch (LS) {}
    const ut = new ArrayBuffer(8),
      Jt = new Int32Array(ut),
      At = new Float32Array(ut),
      qt = new Float64Array(ut),
      zt = new BigInt64Array(ut),
      lt = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(tt, rt) {
        for (var Bt = 0, kt = 0, St = 0, Nt = tt.length; St < Nt; St++)(Bt = tt.charCodeAt(St)) < 128 ? kt += 1 : Bt < 2048 ? kt += 2 : Bt < 55296 || Bt >= 57344 ? kt += 3 : (St++, kt += 4);
        return kt
      };

    function ot(tt, rt, Bt) {
      for (var kt = 0, St = 0, Nt = rt.length; St < Nt; St++)(kt = rt.charCodeAt(St)) < 128 ? tt[Bt.offset++] = kt : kt < 2048 ? (tt[Bt.offset] = 192 | kt >> 6, tt[Bt.offset + 1] = 128 | 63 & kt, Bt.offset += 2) : kt < 55296 || kt >= 57344 ? (tt[Bt.offset] = 224 | kt >> 12, tt[Bt.offset + 1] = 128 | kt >> 6 & 63, tt[Bt.offset + 2] = 128 | 63 & kt, Bt.offset += 3) : (St++, kt = 65536 + ((1023 & kt) << 10 | 1023 & rt.charCodeAt(St)), tt[Bt.offset] = 240 | kt >> 18, tt[Bt.offset + 1] = 128 | kt >> 12 & 63, tt[Bt.offset + 2] = 128 | kt >> 6 & 63, tt[Bt.offset + 3] = 128 | 63 & kt, Bt.offset += 4)
    }

    function et(tt, rt, Bt) {
      tt[Bt.offset++] = 255 & rt
    }

    function Ht(tt, rt, Bt) {
      tt[Bt.offset++] = 255 & rt, tt[Bt.offset++] = rt >> 8 & 255
    }

    function vt(tt, rt, Bt) {
      tt[Bt.offset++] = 255 & rt, tt[Bt.offset++] = rt >> 8 & 255
    }

    function It(tt, rt, Bt) {
      tt[Bt.offset++] = 255 & rt, tt[Bt.offset++] = rt >> 8 & 255, tt[Bt.offset++] = rt >> 16 & 255, tt[Bt.offset++] = rt >> 24 & 255
    }

    function Gt(tt, rt, Bt) {
      const kt = rt >> 24,
        St = rt >> 16,
        Nt = rt >> 8,
        gt = rt;
      tt[Bt.offset++] = 255 & gt, tt[Bt.offset++] = 255 & Nt, tt[Bt.offset++] = 255 & St, tt[Bt.offset++] = 255 & kt
    }

    function Rt(tt, rt, Bt) {
      const kt = Math.floor(rt / Math.pow(2, 32));
      Gt(tt, rt >>> 0, Bt), Gt(tt, kt, Bt)
    }

    function Et(tt, rt, Bt) {
      const kt = rt / Math.pow(2, 32) | 0;
      Gt(tt, rt >>> 0, Bt), Gt(tt, kt, Bt)
    }

    function tr(tt, rt, Bt) {
      At[0] = rt, It(tt, Jt[0], Bt)
    }

    function rr(tt, rt, Bt) {
      qt[0] = rt, It(tt, Jt[0], Bt), It(tt, Jt[1], Bt)
    }
    const Br = {
        int8: et,
        uint8: function(tt, rt, Bt) {
          tt[Bt.offset++] = 255 & rt
        },
        int16: Ht,
        uint16: vt,
        int32: It,
        uint32: Gt,
        int64: Rt,
        uint64: Et,
        bigint64: function(tt, rt, Bt) {
          zt[0] = BigInt.asIntN(64, rt), It(tt, Jt[0], Bt), It(tt, Jt[1], Bt)
        },
        biguint64: function(tt, rt, Bt) {
          zt[0] = BigInt.asIntN(64, rt), It(tt, Jt[0], Bt), It(tt, Jt[1], Bt)
        },
        float32: tr,
        float64: rr,
        boolean: function(tt, rt, Bt) {
          tt[Bt.offset++] = rt ? 1 : 0
        },
        string: function(tt, rt, Bt) {
          rt || (rt = "");
          let kt = lt(rt, "utf8"),
            St = 0;
          if (kt < 32) tt[Bt.offset++] = 160 | kt, St = 1;
          else if (kt < 256) tt[Bt.offset++] = 217, tt[Bt.offset++] = kt, St = 2;
          else if (kt < 65536) tt[Bt.offset++] = 218, vt(tt, kt, Bt), St = 3;
          else {
            if (!(kt < 4294967296)) throw new Error("String too long");
            tt[Bt.offset++] = 219, Gt(tt, kt, Bt), St = 5
          }
          return ot(tt, rt, Bt), St + kt
        },
        number: function tt(rt, Bt, kt) {
          return isNaN(Bt) ? tt(rt, 0, kt) : isFinite(Bt) ? Bt !== (0 | Bt) ? Math.abs(Bt) <= 34028235e31 && (At[0] = Bt, Math.abs(Math.abs(At[0]) - Math.abs(Bt)) < 1e-4) ? (rt[kt.offset++] = 202, tr(rt, Bt, kt), 5) : (rt[kt.offset++] = 203, rr(rt, Bt, kt), 9) : Bt >= 0 ? Bt < 128 ? (rt[kt.offset++] = 255 & Bt, 1) : Bt < 256 ? (rt[kt.offset++] = 204, rt[kt.offset++] = 255 & Bt, 2) : Bt < 65536 ? (rt[kt.offset++] = 205, vt(rt, Bt, kt), 3) : Bt < 4294967296 ? (rt[kt.offset++] = 206, Gt(rt, Bt, kt), 5) : (rt[kt.offset++] = 207, Et(rt, Bt, kt), 9) : Bt >= -32 ? (rt[kt.offset++] = 224 | Bt + 32, 1) : Bt >= -128 ? (rt[kt.offset++] = 208, et(rt, Bt, kt), 2) : Bt >= -32768 ? (rt[kt.offset++] = 209, Ht(rt, Bt, kt), 3) : Bt >= -2147483648 ? (rt[kt.offset++] = 210, It(rt, Bt, kt), 5) : (rt[kt.offset++] = 211, Rt(rt, Bt, kt), 9) : tt(rt, Bt > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, kt)
        },
        utf8Write: ot,
        utf8Length: lt
      },
      kr = new ArrayBuffer(8),
      Sr = new Int32Array(kr),
      Nr = new Float32Array(kr),
      gr = new Float64Array(kr),
      Lr = new BigUint64Array(kr),
      Yr = new BigInt64Array(kr);

    function Dr(tt, rt, Bt) {
      Bt > tt.length - rt.offset && (Bt = tt.length - rt.offset);
      for (var kt = "", St = 0, Nt = rt.offset, gt = rt.offset + Bt; Nt < gt; Nt++) {
        var Lt = tt[Nt];
        if (0 !== (128 & Lt))
          if (192 !== (224 & Lt))
            if (224 !== (240 & Lt)) {
              if (240 !== (248 & Lt)) {
                console.error("decode.utf8Read(): Invalid byte " + Lt + " at offset " + Nt + ". Skip to end of string: " + (rt.offset + Bt));
                break
              }(St = (7 & Lt) << 18 | (63 & tt[++Nt]) << 12 | (63 & tt[++Nt]) << 6 | 63 & tt[++Nt]) >= 65536 ? (St -= 65536, kt += String.fromCharCode(55296 + (St >>> 10), 56320 + (1023 & St))) : kt += String.fromCharCode(St)
            } else kt += String.fromCharCode((15 & Lt) << 12 | (63 & tt[++Nt]) << 6 | 63 & tt[++Nt]);
        else kt += String.fromCharCode((31 & Lt) << 6 | 63 & tt[++Nt]);
        else kt += String.fromCharCode(Lt)
      }
      return rt.offset += Bt, kt
    }

    function dr(tt, rt) {
      return xr(tt, rt) << 24 >> 24
    }

    function xr(tt, rt) {
      return tt[rt.offset++]
    }

    function nr(tt, rt) {
      return Ur(tt, rt) << 16 >> 16
    }

    function Ur(tt, rt) {
      return tt[rt.offset++] | tt[rt.offset++] << 8
    }

    function Mr(tt, rt) {
      return tt[rt.offset++] | tt[rt.offset++] << 8 | tt[rt.offset++] << 16 | tt[rt.offset++] << 24
    }

    function ir(tt, rt) {
      return Mr(tt, rt) >>> 0
    }

    function Wr(tt, rt) {
      return Sr[0] = Mr(tt, rt), Nr[0]
    }

    function fr(tt, rt) {
      return Sr[0] = Mr(tt, rt), Sr[1] = Mr(tt, rt), gr[0]
    }

    function Kr(tt, rt) {
      const Bt = ir(tt, rt);
      return Mr(tt, rt) * Math.pow(2, 32) + Bt
    }

    function Zr(tt, rt) {
      const Bt = ir(tt, rt);
      return ir(tt, rt) * Math.pow(2, 32) + Bt
    }
    const Xr = {
        utf8Read: Dr,
        int8: dr,
        uint8: xr,
        int16: nr,
        uint16: Ur,
        int32: Mr,
        uint32: ir,
        float32: Wr,
        float64: fr,
        int64: Kr,
        uint64: Zr,
        bigint64: function(tt, rt) {
          return Sr[0] = Mr(tt, rt), Sr[1] = Mr(tt, rt), Yr[0]
        },
        biguint64: function(tt, rt) {
          return Sr[0] = Mr(tt, rt), Sr[1] = Mr(tt, rt), Lr[0]
        },
        boolean: function(tt, rt) {
          return xr(tt, rt) > 0
        },
        string: function(tt, rt) {
          const Bt = tt[rt.offset++];
          let kt;
          return Bt < 192 ? kt = 31 & Bt : 217 === Bt ? kt = xr(tt, rt) : 218 === Bt ? kt = Ur(tt, rt) : 219 === Bt && (kt = ir(tt, rt)), Dr(tt, rt, kt)
        },
        number: function(tt, rt) {
          const Bt = tt[rt.offset++];
          return Bt < 128 ? Bt : 202 === Bt ? Wr(tt, rt) : 203 === Bt ? fr(tt, rt) : 204 === Bt ? xr(tt, rt) : 205 === Bt ? Ur(tt, rt) : 206 === Bt ? ir(tt, rt) : 207 === Bt ? Zr(tt, rt) : 208 === Bt ? dr(tt, rt) : 209 === Bt ? nr(tt, rt) : 210 === Bt ? Mr(tt, rt) : 211 === Bt ? Kr(tt, rt) : Bt > 223 ? -1 * (255 - Bt + 1) : void 0
        },
        stringCheck: function(tt, rt) {
          const Bt = tt[rt.offset];
          return Bt < 192 && Bt > 160 || 217 === Bt || 218 === Bt || 219 === Bt
        }
      },
      Qr = {},
      wr = new Map;

    function hr(tt, rt) {
      rt.constructor && (Object.prototype.hasOwnProperty.call(rt, "constructor") && null == rt.constructor[Symbol.metadata] && Nt(rt.constructor), wr.set(rt.constructor, tt), Qr[tt] = rt), rt.encode && (Br[tt] = rt.encode), rt.decode && (Xr[tt] = rt.decode)
    }

    function Or(tt) {
      for (const rt in tt) hr(rt, tt[rt]);
      return tt => Qk(tt)
    }
    const jr = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Pr() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function cr(tt) {
      return tt._stream ??= Pr()
    }

    function br(tt, rt, Bt) {
      0 === rt.activeViews.size && cr(tt).broadcastPending.add(Bt)
    }

    function mr(tt, rt, Bt, kt) {
      const Nt = tt._stream;
      if (void 0 === Nt) return !0;
      let gt = !1;
      return Nt.broadcastPending.delete(kt) ? gt = !0 : Nt.sentBroadcast.delete(kt) && Nt.broadcastDeletes.add(kt), rt.forEachActiveView((tt => {
        const rt = Nt.pendingByView.get(tt.id);
        if (rt?.has(kt)) return rt.delete(kt), void(gt = !0);
        const Lt = Nt.sentByView.get(tt.id);
        if (Lt?.has(kt)) {
          Lt.delete(kt);
          let rt = tt.changes.get(Bt);
          void 0 === rt && (rt = new Map, tt.changes.set(Bt, rt)), rt.set(kt, St.DELETE)
        }
      })), gt
    }

    function yr(tt, rt) {
      const Bt = tt._stream?.pendingByView;
      if (void 0 === Bt) return !1;
      for (const [kt, St] of Bt)
        if (St.size > 0 && void 0 !== rt.activeViews.get(kt)?.deref()) return !0;
      return !1
    }

    function Fr(tt) {
      const rt = tt._stream;
      return void 0 !== rt && (rt.broadcastPending.size > 0 || rt.broadcastDeletes.size > 0)
    }

    function pr(tt, rt, Bt) {
      const kt = cr(tt);
      let St = kt.pendingByView.get(rt);
      void 0 === St && (St = new Set, kt.pendingByView.set(rt, St)), St.add(Bt)
    }

    function ar(tt, rt) {
      const Bt = tt._stream;
      void 0 !== Bt && (Bt.pendingByView.delete(rt), Bt.sentByView.delete(rt), Bt.priorityByView?.delete(rt))
    }
    const sr = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Cr(tt) {
      if (null == tt || "object" !== typeof tt) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: rt,
        max: Bt
      } = tt;
      if ("number" !== typeof rt || "number" !== typeof Bt || !(Bt > rt) || !Number.isFinite(rt) || !Number.isFinite(Bt)) throw new Error(`t.quantized(): require finite min < max (got min=${rt}, max=${Bt}).`);
      const kt = tt.bits ?? 16;
      if (8 !== kt && 16 !== kt && 32 !== kt) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${kt}).`);
      const St = tt.mode ?? "clamp";
      if ("clamp" !== St && "wrap" !== St) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(St)}).`);
      const Nt = "wrap" === St,
        gt = Math.pow(2, kt);
      return {
        min: rt,
        max: Bt,
        bits: kt,
        wrap: Nt,
        wire: sr[kt],
        range: Bt - rt,
        span: Nt ? gt : rt === -Bt ? gt - 2 : gt - 1
      }
    }

    function Vr(tt) {
      return null !== tt && "object" === typeof tt && void 0 !== tt.quantized
    }

    function Tr(tt, rt) {
      if (tt.wrap) {
        if (!Number.isFinite(rt)) return 0;
        const Bt = tt.range;
        let kt = (rt - tt.min) % Bt;
        kt < 0 && (kt += Bt);
        const St = tt.span;
        return Math.floor(kt / Bt * St + .5) % St
      }
      if (rt !== rt) return 0;
      const Bt = rt < tt.min ? tt.min : rt > tt.max ? tt.max : rt;
      return Math.floor((Bt - tt.min) / tt.range * tt.span + .5)
    }

    function ur(tt, rt) {
      return tt.min + rt / tt.span * tt.range
    }

    function Jr(tt) {
      const rt = Br[tt.wire];
      return (Bt, kt, St) => rt(Bt, Tr(tt, kt), St)
    }
    class Ar {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(tt) {
        const rt = Object.getPrototypeOf(tt);
        if (rt !== mk) {
          let Bt = Ar.inheritedTypes.get(rt);
          Bt || (Bt = new Set, Ar.inheritedTypes.set(rt, Bt)), Bt.add(tt)
        }
      }
      static cache(tt) {
        let rt = Ar.cachedContexts.get(tt);
        return rt || (rt = new Ar(tt), Ar.cachedContexts.set(tt, rt)), rt
      }
      constructor(tt) {
        tt && this.discoverTypes(tt)
      }
      has(tt) {
        return this.schemas.has(tt)
      }
      get(tt) {
        return this.types[tt]
      }
      add(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(tt) && (this.types[rt] = tt, null == tt[Symbol.metadata] && vr.initialize(tt), this.schemas.set(tt, rt), !0)
      }
      getTypeId(tt) {
        return this.schemas.get(tt)
      }
      discoverTypes(tt) {
        if (!this.add(tt)) return;
        Ar.inheritedTypes.get(tt)?.forEach((tt => {
          this.discoverTypes(tt)
        }));
        let rt = tt;
        for (;
          (rt = Object.getPrototypeOf(rt)) && rt !== mk && rt !== Function.prototype;) this.discoverTypes(rt);
        const Bt = tt[Symbol.metadata];
        (Bt[bt] || Bt[Ct]) && (this.hasFilters = !0);
        for (const kt in Bt) {
          const tt = Bt[kt].type;
          if ("string" !== typeof tt && !Vr(tt))
            if ("function" === typeof tt) this.discoverTypes(tt);
            else {
              const rt = Object.values(tt)[0];
              if ("string" === typeof rt) continue;
              this.discoverTypes(rt)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function qr(tt) {
      const rt = lr(tt);
      return rt ? {
        complexTypeKlass: Qr[rt],
        childType: tt[rt]
      } : {
        complexTypeKlass: !1,
        childType: tt
      }
    }

    function zr(tt, rt) {
      const Bt = or(tt),
        kt = lr(Bt),
        St = kt && lr(Bt[kt]);
      if (St) throw new Error(`${rt?`${rt}: `:""}@colyseus/schema: nested collections are not supported ("${kt}" of "${St}"). Collections can only hold primitive types or Schema classes, wrap the inner ${St} in a Schema class.`);
      return Bt
    }

    function lr(tt) {
      return "object" === typeof tt && null !== tt ? Object.keys(tt).find((tt => void 0 !== Qr[tt])) : void 0
    }

    function or(tt) {
      if ("object" !== typeof tt || null === tt) return tt;
      if (Array.isArray(tt)) return {
        array: or(tt[0])
      };
      const rt = function(tt) {
        const rt = Object.keys(tt),
          Bt = rt.filter((tt => /\d+/.test(tt)));
        if (Bt.length > 0 && Bt.length === rt.length / 2 && tt[tt[Bt[0]]] == Bt[0]) return "number";
        if (rt.length > 0 && rt.every((rt => tt[rt] === rt))) return "string"
      }(tt);
      if (rt) return rt;
      if (Vr(tt)) return "string" === typeof tt.quantized.wire ? tt : {
        quantized: Cr(tt.quantized)
      };
      if (void 0 !== tt.type) return or(tt.type);
      const Bt = lr(tt);
      return Bt && (tt[Bt] = or(tt[Bt])), tt
    }
    const er = [ct, yt, Ft, pt, st, Ct, jt];

    function Hr(tt, rt, Bt) {
      tt[rt] || Object.defineProperty(tt, rt, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), tt[rt].push(Bt)
    }
    const vr = {
        addField(tt, rt, Bt, kt, St) {
          if (rt >= 63) throw new Error(`Can't define field '${Bt}'.\nSchema instances may only have up to 63 fields.`);
          tt[rt] = Object.assign(tt[rt] || {}, {
            type: kt,
            index: rt,
            name: Bt
          }), Object.defineProperty(tt, ht, {
            value: tt[ht] || {},
            enumerable: !1,
            configurable: !0
          }), tt[ht][Bt] = St || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(tt, Pt, {
            value: rt,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(tt, Bt, {
            value: rt,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof tt[rt].type || Vr(tt[rt].type) || (void 0 === tt[ct] && Object.defineProperty(tt, ct, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), tt[ct].push(rt));
          const Nt = tt[rt].type;
          if (Nt && "object" === typeof Nt && void 0 !== Nt.stream) {
            if (void 0 !== Nt.array) throw new Error(jr);
            tt[rt].stream = !0, tt[Ct] || Object.defineProperty(tt, Ct, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), tt[Ct].includes(rt) || tt[Ct].push(rt);
            const St = kt?.priority;
            "function" === typeof St && vr.setStreamPriority(tt, Bt, St)
          }
        },
        setTag(tt, rt, Bt) {
          const kt = tt[rt];
          if (tt[kt].tag = Bt, tt[bt] || (Object.defineProperty(tt, bt, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(tt, mt, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), tt[bt].push(kt), Bt < 0) tt[mt][Bt] || (tt[mt][Bt] = []), tt[mt][Bt].push(kt);
          else
            for (let St = Bt; St > 0; St &= St - 1) {
              const rt = St & -St;
              tt[mt][rt] || (tt[mt][rt] = []), tt[mt][rt].push(kt)
            }
        },
        setUnreliable(tt, rt) {
          const Bt = tt[rt];
          if ("string" !== typeof tt[Bt].type) throw new Error(`@unreliable cannot be applied to ref-type field "${rt}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          tt[Bt].unreliable = !0, tt[yt] || Object.defineProperty(tt, yt, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[yt].push(Bt)
        },
        setPatchOnly(tt, rt) {
          const Bt = tt[rt];
          if (tt[Bt].fullStateOnly) throw new Error(`field "${rt}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          tt[Bt].patchOnly = !0, Hr(tt, Ft, Bt), Hr(tt, pt, Bt)
        },
        setDeprecated(tt, rt) {
          const Bt = tt[rt];
          tt[Bt].deprecated = !0, Hr(tt, pt, Bt), Object.defineProperty(tt, Bt, {
            value: tt[Bt],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(tt, rt) {
          const Bt = tt[rt];
          if (tt[Bt].patchOnly) throw new Error(`field "${rt}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          tt[Bt].fullStateOnly = !0, Hr(tt, st, Bt)
        },
        setStream(tt, rt) {
          const Bt = tt[rt];
          tt[Bt].stream = !0, tt[Ct] || Object.defineProperty(tt, Ct, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[Ct].push(Bt)
        },
        setStreamPriority(tt, rt, Bt) {
          const kt = tt[rt];
          tt[Vt] || Object.defineProperty(tt, Vt, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tt[Vt][kt] = Bt
        },
        getStreamPriority: (tt, rt) => tt?.[Vt]?.[rt],
        defineField(tt, rt, Bt, kt, St) {
          const Nt = zr(St, `${tt.name}.${kt}`),
            {
              complexTypeKlass: gt,
              childType: Lt
            } = qr(Nt);
          vr.addField(rt, Bt, kt, Nt, hk(kt, Bt, Lt, gt)), rt[ht][kt] && Object.defineProperty(tt.prototype, kt, rt[ht][kt]), ("string" === typeof Nt || Vr(Nt)) && (rt[jt] || Object.defineProperty(rt, jt, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rt[jt][Bt] = "string" === typeof Nt ? Br[Nt] : Jr(Nt.quantized))
        },
        setFields(tt, rt) {
          const Bt = tt.prototype.constructor;
          Ar.register(Bt);
          const kt = Object.getPrototypeOf(Bt),
            St = kt && kt[Symbol.metadata],
            Nt = vr.initialize(Bt);
          Bt[Yt] || (Bt[Yt] = mk[Yt]), Bt[Dt] || (Bt[Dt] = mk[Dt]), Bt[dt] || (Bt[dt] = mk[dt]), Bt.prototype.toJSON || (Bt.prototype.toJSON = mk.prototype.toJSON);
          let gt = Nt[Pt] ?? (St && St[Pt]) ?? -1;
          gt++, Nt[jt] || Object.defineProperty(Nt, jt, {
            value: St?.[jt] ? [...St[jt]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Lt in rt) {
            if (void 0 !== Nt[Lt]) throw new Error(`@colyseus/schema: Duplicate '${Lt}' definition on '${Bt.name||"(anonymous)"}'.`);
            vr.defineField(Bt, Nt, gt, Lt, rt[Lt]), gt++
          }
          return tt
        },
        isDeprecated: (tt, rt) => !0 === tt[rt].deprecated,
        initialize(tt) {
          const rt = Object.getPrototypeOf(tt),
            Bt = rt[Symbol.metadata];
          let kt = tt[Symbol.metadata] ?? Object.create(null);
          if (rt !== mk && kt === Bt && (kt = Object.create(null), Bt)) {
            Object.setPrototypeOf(kt, Bt), Object.defineProperty(kt, Pt, {
              value: Bt[Pt],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Bt[bt] && (Object.defineProperty(kt, bt, {
              value: [...Bt[bt]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(kt, mt, {
              value: {
                ...Bt[mt]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const tt of er) {
              const rt = Bt[tt];
              void 0 !== rt && Object.defineProperty(kt, tt, {
                value: [...rt],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(kt, ht, {
              value: {
                ...Bt[ht]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(tt, Symbol.metadata, {
            value: kt,
            writable: !1,
            configurable: !0
          }), kt
        },
        isValidInstance: tt => tt.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(tt.constructor[Symbol.metadata], Pt),
        getFields(tt) {
          const rt = tt[Symbol.metadata],
            Bt = {};
          for (let kt = 0; kt <= rt[Pt]; kt++) Bt[rt[kt].name] = rt[kt].type;
          return Bt
        },
        hasViewTagAtIndex: (tt, rt) => tt?.[bt]?.includes(rt),
        hasUnreliableAtIndex: (tt, rt) => tt?.[yt]?.includes(rt),
        hasPatchOnlyAtIndex: (tt, rt) => tt?.[Ft]?.includes(rt),
        hasFullStateOnlyAtIndex: (tt, rt) => tt?.[st]?.includes(rt),
        hasStreamAtIndex: (tt, rt) => tt?.[Ct]?.includes(rt)
      },
      Ir = (tt, rt, Bt) => tt(rt, Bt);
    class Gr {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(tt) {
        this.ops = new Uint8Array(Math.max(tt + 1, 1))
      }
      record(tt, rt) {
        const Bt = this.ops[tt];
        0 === Bt ? this.ops[tt] = rt : (Bt === St.DELETE || Bt === St.ADD && rt === St.DELETE_AND_ADD) && (this.ops[tt] = St.DELETE_AND_ADD), tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      recordDelete(tt, rt) {
        this.ops[tt] = rt, tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      recordRaw(tt, rt) {
        this.record(tt, rt)
      }
      operationAt(tt) {
        const rt = this.ops[tt];
        return 0 === rt ? void 0 : rt
      }
      setOperationAt(tt, rt) {
        this.ops[tt] = rt
      }
      forEach(tt) {
        this.forEachWithCtx(tt, Ir)
      }
      forEachWithCtx(tt, rt) {
        let Bt = this.dirtyLow,
          kt = this.dirtyHigh;
        const St = this.ops;
        for (; 0 !== Bt;) {
          const kt = Bt & -Bt,
            Nt = 31 - Math.clz32(kt);
          Bt ^= kt, rt(tt, Nt, St[Nt])
        }
        for (; 0 !== kt;) {
          const Bt = kt & -kt,
            Nt = 31 - Math.clz32(Bt) + 32;
          kt ^= Bt, rt(tt, Nt, St[Nt])
        }
      }
      size() {
        return Er(this.dirtyLow) + Er(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Rr {
      gC = new Map;
      pureOps = [];
      record(tt, rt) {
        const Bt = this.gC.get(tt);
        void 0 === Bt ? this.gC.set(tt, rt) : (Bt === St.DELETE || Bt === St.ADD && rt === St.DELETE_AND_ADD) && this.gC.set(tt, St.DELETE_AND_ADD)
      }
      recordDelete(tt, rt) {
        this.gC.set(tt, rt)
      }
      recordRaw(tt, rt) {
        this.gC.set(tt, rt)
      }
      recordPure(tt) {
        this.pureOps.push([this.gC.size, tt])
      }
      operationAt(tt) {
        return this.gC.get(tt)
      }
      setOperationAt(tt, rt) {
        this.gC.has(tt) && this.gC.set(tt, rt)
      }
      forEach(tt) {
        this.forEachWithCtx(tt, Ir)
      }
      forEachWithCtx(tt, rt) {
        const Bt = this.pureOps;
        if (Bt.length > 0) {
          let kt = 0,
            St = 0;
          for (const [Nt, gt] of this.gC) {
            for (; kt < Bt.length && Bt[kt][0] <= St;) {
              const St = Bt[kt++][1];
              rt(tt, -St, St)
            }
            rt(tt, Nt, gt), St++
          }
          for (; kt < Bt.length;) {
            const St = Bt[kt++][1];
            rt(tt, -St, St)
          }
        } else
          for (const [kt, St] of this.gC) rt(tt, kt, St)
      }
      size() {
        return this.gC.size + this.pureOps.length
      }
      has() {
        return this.gC.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.gC.clear(), this.pureOps.length = 0
      }
      shift(tt) {
        const rt = new Map;
        for (const [Bt, kt] of this.gC) rt.set(Bt + tt, kt);
        this.gC = rt
      }
    }

    function Er(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }

    function tB(tt) {
      if (void 0 === tt) return 0;
      let rt = 0;
      for (let Bt = 0, kt = tt.length; Bt < kt; Bt++) {
        const kt = tt[Bt];
        kt < 32 && (rt |= 1 << kt)
      }
      return rt
    }

    function rB(tt) {
      const rt = tt.constructor;
      if (Object.prototype.hasOwnProperty.call(rt, Ot)) return rt[Ot];
      const Bt = rt[Symbol.metadata],
        kt = vr.isValidInstance(tt),
        St = (Bt?.[bt]?.length ?? 0) > 0,
        Nt = function(tt) {
          const rt = [],
            Bt = [],
            kt = [],
            St = [],
            Nt = tt?.[Pt];
          if (void 0 === Nt) return {
            names: rt,
            types: Bt,
            tags: kt,
            encoders: St
          };
          const gt = tt[jt];
          for (let Lt = 0; Lt <= Nt; Lt++) {
            const Nt = tt[Lt];
            void 0 !== Nt ? (rt[Lt] = Nt.name, Bt[Lt] = Nt.type, kt[Lt] = Nt.tag, St[Lt] = gt?.[Lt]) : (rt[Lt] = void 0, Bt[Lt] = void 0, kt[Lt] = void 0, St[Lt] = void 0)
          }
          return {
            names: rt,
            types: Bt,
            tags: kt,
            encoders: St
          }
        }(Bt),
        gt = kt && !St ? void 0 : rt[xt],
        Lt = {
          encoder: rt[Dt],
          filter: gt,
          metadata: Bt,
          isSchema: kt,
          filterBitmask: kt ? tB(Bt?.[bt]) : 0,
          hasAnyFullStateOnly: (Bt?.[st]?.length ?? 0) > 0,
          hasAnyUnreliable: (Bt?.[yt]?.length ?? 0) > 0,
          hasAnyStream: (Bt?.[Ct]?.length ?? 0) > 0,
          hasAnyView: St,
          fullStateOnlyBitmask: tB(Bt?.[st]),
          unreliableBitmask: tB(Bt?.[yt]),
          streamBitmask: tB(Bt?.[Ct]),
          names: Nt.names,
          types: Nt.types,
          tags: Nt.tags,
          encoders: Nt.encoders
        };
      return Object.defineProperty(rt, Ot, {
        value: Lt,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Lt
    }

    function BB(tt, rt) {
      if (void 0 !== tt.parentRef && rt(tt.parentRef, tt._parentIndex)) return !0;
      for (let Bt = tt.extraParents; void 0 !== Bt; Bt = Bt.next)
        if (rt(Bt.ref, Bt.index)) return !0;
      return !1
    }
    const kB = (tt, rt) => {
        tt.isFieldUnreliable(rt) ? tt.ensureUnreliableRecorder().record(rt, St.ADD) : tt.record(rt, St.ADD)
      },
      SB = (tt, rt) => tt(rt);

    function NB(tt, rt, Bt) {
      const kt = tt.refTarget;
      if (void 0 !== kt[Wt]) {
        if (tt.isPatchOnly) return;
        if (Array.isArray(kt.items)) {
          const tt = kt.items;
          for (let kt = 0, St = tt.length; kt < St; kt++) void 0 !== tt[kt] && Bt(rt, kt)
        } else if (void 0 !== kt.journal)
          for (const [tt, St] of kt.journal.keyByIndex) kt.$items.has(St) && Bt(rt, tt);
        else if (void 0 !== kt.$items)
          for (const tt of kt.$items.keys()) Bt(rt, tt)
      } else {
        const St = tt.metadata;
        if (!St) return;
        const Nt = St[Pt] ?? -1,
          gt = St[pt],
          Lt = tt.encDescriptor.names;
        for (let tt = 0; tt <= Nt; tt++) {
          const St = Lt[tt];
          if (void 0 === St) continue;
          if (gt && gt.includes(tt)) continue;
          const Nt = kt[St];
          void 0 !== Nt && null !== Nt && Bt(rt, tt)
        }
      }
    }

    function gB(tt, rt, Bt, kt) {
      ! function(tt, rt, Bt) {
        if (!rt) return;
        const kt = rt[it],
          St = !kt._isSchema;
        let Nt;
        St ? (rt = kt.parent, Bt = kt.parentIndex, Nt = rt?.[it].metadata) : Nt = kt.metadata;
        const gt = (Nt?.[Ft]?.includes(Bt) ? jB : 0) | (Nt?.[st]?.includes(Bt) ? PB : 0),
          Lt = kt.flags & mB | gt,
          Yt = tt.flags;
        tt.flags = Yt | Lt;
        Lt & ~Yt & PB && (tt.reset(), tt.unreliableRecorder?.reset());
        const Dt = tt.root?.types;
        if (!Dt?.hasFilters) return;
        const dt = Nt?.[bt]?.includes(Bt) ?? !1,
          xt = Nt?.[Ct]?.includes(Bt) ?? !1,
          nt = kt.isFiltered || dt || xt;
        if (tt.isFiltered = nt, xt && !St) {
          tt.isStreamCollection = !0;
          const rt = cr(tt.ref);
          if (void 0 === rt.priority) {
            const tt = vr.getStreamPriority(Nt, Bt);
            void 0 !== tt && (rt.priority = tt)
          }
          tt.root?.registerStream(tt.ref)
        }
        if (nt) {
          const rt = YB(tt);
          tt.isVisibilitySharedWithParent = kt.isFiltered && rt && !xt && (!dt || St && Nt[Bt].tag !== ik)
        }
      }(tt, rt, Bt), tt.isFullStateOnly || (tt.has() && tt.root?.enqueueChangeTree(tt), tt.unreliableRecorder?.has() && tt.root?.enqueueUnreliable(tt), tt.has() || tt.unreliableRecorder?.has() || tt.root?.enqueueChangeTree(tt))
    }

    function LB(tt) {
      const rt = tt.pendingFilterRefresh;
      for (let Bt = 0; Bt < rt.length; Bt++) {
        const tt = rt[Bt];
        0 !== (tt.flags & bB) && DB(tt)
      }
      rt.length = 0
    }

    function YB(tt) {
      return tt._isSchema || "string" !== typeof tt.refTarget[Wt]
    }

    function DB(tt) {
      tt.flags &= ~bB;
      const rt = tt.root;
      if (void 0 === rt || void 0 === tt.parentRef) return;
      const Bt = YB(tt);
      let kt = MB(tt, tt.parentRef, tt._parentIndex, Bt);
      for (let Nt = tt.extraParents; void 0 !== Nt && kt !== UB; Nt = Nt.next) kt |= MB(tt, Nt.ref, Nt.index, Bt);
      if (0 === kt) return;
      tt.isVisibilitySharedWithParent = 0 !== (kt & nB);
      const St = 0 === (kt & xB);
      St !== tt.isFiltered && (tt.isFiltered = St, St || tt.isFullStateOnly || (tt.forEachLiveWithCtx(tt, kB), tt.has() && rt.enqueueChangeTree(tt), tt.unreliableRecorder?.has() && rt.enqueueUnreliable(tt)), tt.forEachChildWithCtx(tt, iB))
    }
    const dB = 1,
      xB = 2,
      nB = 4,
      UB = dB | xB | nB;

    function MB(tt, rt, Bt, kt) {
      const St = rt[it];
      if (St.root !== tt.root || ! function(tt, rt, Bt) {
          const kt = rt.refTarget;
          if (rt.isArray) {
            const rt = kt.items,
              St = rt[Bt];
            if (void 0 !== St && St[it] === tt) return !0;
            for (let Bt = 0, kt = rt.length; Bt < kt; Bt++) {
              const kt = rt[Bt];
              if (void 0 !== kt && kt[it] === tt) return !0
            }
            return !1
          }
          const St = rt.getValue(Bt);
          return void 0 !== St && St[it] === tt
        }(tt, St, Bt)) return 0;
      St.flags & bB && DB(St);
      let Nt = dB;
      if (St._isSchema) {
        void 0 !== St.encDescriptor.tags[Bt] || St.isFieldStream(Bt) || (St.isFiltered ? kt && (Nt |= nB) : Nt |= xB)
      } else if (St.isFiltered) {
        if (kt && !St.isStreamCollection) {
          const tt = St.parent?.[it];
          (tt?._isSchema ? tt.encDescriptor.tags[St.parentIndex] : void 0) !== ik && (Nt |= nB)
        }
      } else Nt |= xB;
      return Nt
    }
    const iB = (tt, rt, Bt) => {
      DB(rt)
    };

    function WB(tt, rt, Bt, kt) {
      if (tt.addParent(rt, kt), !Bt) return;
      const St = Bt.add(tt);
      Bt !== tt.root && (tt.root = Bt, gB(tt, rt, kt));
      const Nt = rt?.[it];
      if (void 0 !== Nt && void 0 !== Nt.subscribedViews && void 0 !== rt[Wt] && function(tt, rt, Bt, kt) {
          const St = tt.subscribedViews;
          if (void 0 === St) return;
          const Nt = tt.isStreamCollection,
            gt = Nt ? tt.ref : void 0,
            Lt = Nt ? void 0 : Bt[it];
          for (let Yt = 0, Dt = St.length; Yt < Dt; Yt++) {
            let tt = St[Yt];
            for (; 0 !== tt;) {
              const Bt = tt & -tt;
              tt ^= Bt;
              const Dt = 32 * Yt + (31 - Math.clz32(Bt)),
                dt = kt.activeViews.get(Dt),
                xt = dt?.deref();
              void 0 !== xt ? Nt ? pr(gt, Dt, rt) : void 0 !== Lt && xt.markVisible(Lt) : St[Yt] &= ~Bt
            }
          }
        }(Nt, kt, tt.ref, Bt), St) {
        let rt = XB[QB];
        void 0 === rt && (rt = {
          parentRef: void 0,
          root: void 0
        }, XB[QB] = rt), rt.parentRef = tt.ref, rt.root = Bt, QB++, KB(tt, rt, wB), QB--
      }
    }

    function fB(tt, rt, Bt) {
      tt(rt, Bt)
    }

    function KB(tt, rt, Bt) {
      const kt = tt.refTarget;
      if (kt[Wt]) {
        if ("string" !== typeof kt[Wt]) {
          const tt = kt.items;
          if (void 0 !== tt)
            for (let kt = 0, St = tt.length; kt < St; kt++) {
              const St = tt[kt];
              St && Bt(rt, St[it], kt)
            } else {
              const tt = kt.$items,
                St = kt._collectionIndexes;
              for (const kt of tt.keys()) {
                const Nt = tt.get(kt);
                Nt && Bt(rt, Nt[it], St?.[kt] ?? kt)
              }
            }
        }
      } else {
        const St = tt.metadata,
          Nt = St?.[ct];
        if (!Nt) return;
        const gt = tt.encDescriptor.names;
        for (let tt = 0, Lt = Nt.length; tt < Lt; tt++) {
          const St = Nt[tt],
            Lt = kt[gt[St]];
          Lt && Bt(rt, Lt[it], St)
        }
      }
    }

    function ZB(tt, rt, Bt) {
      rt.root !== tt ? rt.setRoot(tt) : tt.add(rt)
    }
    const XB = [];
    let QB = 0;

    function wB(tt, rt, Bt) {
      if (rt.root === tt.root) return tt.root.add(rt), void tt.root.moveNextToParent(rt);
      rt.setParent(tt.parentRef, tt.root, Bt)
    }

    function hB(tt, rt, Bt) {
      const kt = (3 & Bt) << 3;
      return Bt < 4 ? tt >>> kt & 255 : rt >>> kt & 255
    }
    const OB = (tt, rt, Bt) => tt(rt, Bt);
    const jB = 16,
      PB = 32,
      cB = 128,
      bB = 256,
      mB = jB | PB;
    class yB {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(tt) {
        this.flags = tt ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(tt) {
        this.flags = tt ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(tt) {
        this.flags = tt ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(tt) {
        this.flags = tt ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & jB)
      }
      set isPatchOnly(tt) {
        this.flags = tt ? this.flags | jB : this.flags & ~jB
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & PB)
      }
      set isFullStateOnly(tt) {
        this.flags = tt ? this.flags | PB : this.flags & ~PB
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(tt) {
        this.flags = tt ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & cB)
      }
      set needsRestage(tt) {
        this.flags = tt ? this.flags | cB : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Gr(this.metadata?.[Pt] ?? 0) : new Rr), this.unreliableRecorder
      }
      isFieldUnreliable(tt) {
        const rt = this.encDescriptor;
        return !!rt.hasAnyUnreliable && (tt < 32 ? 0 !== (rt.unreliableBitmask & 1 << tt) : vr.hasUnreliableAtIndex(this.metadata, tt))
      }
      isFieldFullStateOnly(tt) {
        if (this.isFullStateOnly) return !0;
        const rt = this.encDescriptor;
        return !!rt.hasAnyFullStateOnly && (tt < 32 ? 0 !== (rt.fullStateOnlyBitmask & 1 << tt) : vr.hasFullStateOnlyAtIndex(this.metadata, tt))
      }
      isFieldStream(tt) {
        const rt = this.encDescriptor;
        return !!rt.hasAnyStream && (tt < 32 ? 0 !== (rt.streamBitmask & 1 << tt) : vr.hasStreamAtIndex(this.metadata, tt))
      }
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        this.ref = tt, this.refTarget = rt;
        const Bt = rB(tt);
        this.encDescriptor = Bt, this.metadata = Bt.metadata;
        const kt = Bt.isSchema;
        if (this._isSchema = kt, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, kt) {
          const tt = this.metadata?.[Pt] ?? 0;
          tt > 7 && (this.ops = new Uint8Array(tt + 1))
        } else this.collDirty = new Map
      }
      _opAt(tt) {
        const rt = this.ops;
        if (void 0 !== rt) return rt[tt];
        const Bt = (3 & tt) << 3;
        return tt < 4 ? this.opsLow >>> Bt & 255 : this.opsHigh >>> Bt & 255
      }
      _opPut(tt, rt) {
        const Bt = this.ops;
        if (void 0 !== Bt) return void(Bt[tt] = rt);
        const kt = (3 & tt) << 3,
          St = ~(255 << kt);
        tt < 4 ? this.opsLow = this.opsLow & St | rt << kt : this.opsHigh = this.opsHigh & St | rt << kt
      }
      _markDirty(tt) {
        tt < 32 ? this.dirtyLow |= 1 << tt : this.dirtyHigh |= 1 << tt - 32
      }
      record(tt, rt) {
        if (this._isSchema) {
          const Bt = this._opAt(tt);
          0 === Bt ? this._opPut(tt, rt) : (Bt === St.DELETE || Bt === St.ADD && rt === St.DELETE_AND_ADD) && this._opPut(tt, St.DELETE_AND_ADD), this._markDirty(tt)
        } else {
          const Bt = this.collDirty,
            kt = Bt.get(tt);
          let Nt;
          Nt = void 0 === kt ? rt : kt === St.DELETE || kt === St.ADD && rt === St.DELETE_AND_ADD ? St.DELETE_AND_ADD : kt, Bt.set(tt, Nt)
        }
      }
      recordDelete(tt, rt) {
        this._isSchema ? (this._opPut(tt, rt), this._markDirty(tt)) : this.collDirty.set(tt, rt)
      }
      recordRaw(tt, rt) {
        this._isSchema ? (this._opPut(tt, rt), this._markDirty(tt)) : this.collDirty.set(tt, rt)
      }
      recordPure(tt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, tt])
      }
      operationAt(tt) {
        if (this._isSchema) {
          const rt = this._opAt(tt);
          return 0 === rt ? void 0 : rt
        }
        return this.collDirty.get(tt)
      }
      setOperationAt(tt, rt) {
        if (this._isSchema) this._opPut(tt, rt);
        else {
          const Bt = this.collDirty;
          Bt.has(tt) && Bt.set(tt, rt)
        }
      }
      forEach(tt) {
        this.forEachWithCtx(tt, OB)
      }
      forEachWithCtx(tt, rt) {
        if (this._isSchema) {
          let Bt = this.dirtyLow,
            kt = this.dirtyHigh;
          const St = this.ops;
          if (void 0 !== St) {
            for (; 0 !== Bt;) {
              const kt = Bt & -Bt,
                Nt = 31 - Math.clz32(kt);
              Bt ^= kt, rt(tt, Nt, St[Nt])
            }
            for (; 0 !== kt;) {
              const Bt = kt & -kt,
                Nt = 31 - Math.clz32(Bt) + 32;
              kt ^= Bt, rt(tt, Nt, St[Nt])
            }
          } else {
            const kt = this.opsLow,
              St = this.opsHigh;
            for (; 0 !== Bt;) {
              const Nt = Bt & -Bt,
                gt = 31 - Math.clz32(Nt);
              Bt ^= Nt, rt(tt, gt, hB(kt, St, gt))
            }
          }
          return
        }
        const Bt = this.collDirty,
          kt = this.collPureOps;
        if (void 0 !== kt && kt.length > 0) {
          let St = 0,
            Nt = 0;
          for (const [gt, Lt] of Bt) {
            for (; St < kt.length && kt[St][0] <= Nt;) {
              const Bt = kt[St++][1];
              rt(tt, -Bt, Bt)
            }
            rt(tt, gt, Lt), Nt++
          }
          for (; St < kt.length;) {
            const Bt = kt[St++][1];
            rt(tt, -Bt, Bt)
          }
        } else
          for (const [St, Nt] of Bt) rt(tt, St, Nt)
      }
      size() {
        return this._isSchema ? Er(this.dirtyLow) + Er(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(tt, rt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Bt = this.collDirty,
          kt = new Map,
          Nt = !this.paused && !this.isFullStateOnly;
        if (tt > 0)
          for (const [St, gt] of Bt) St < tt && kt.set(St, gt);
        if (Nt)
          for (let gt = 0; gt < rt; gt++) kt.set(tt + gt, St.ADD);
        for (const [St, gt] of Bt) St >= tt && kt.set(St + rt, gt);
        this.collDirty = kt, Nt && this.root?.enqueueChangeTree(this)
      }
      removeAt(tt, rt) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Bt = this.collDirty,
          kt = tt + rt;
        let St = !1;
        for (const gt of Bt.keys())
          if (gt >= kt) {
            St = !0;
            break
          } if (!St) {
          for (let rt = tt; rt < kt; rt++) Bt.delete(rt);
          return
        }
        const Nt = new Map;
        for (const [gt, Lt] of Bt) gt < tt ? Nt.set(gt, Lt) : gt >= kt && Nt.set(gt - rt, Lt);
        this.collDirty = Nt
      }
      unshift(tt) {
        this.insertAt(0, tt)
      }
      setRoot(tt) {
        ! function(tt, rt) {
          tt.root = rt;
          const Bt = rt.add(tt);
          gB(tt, tt.parent, tt.parentIndex), Bt && KB(tt, rt, ZB)
        }(this, tt)
      }
      setParent(tt, rt, Bt) {
        WB(this, tt, rt, Bt)
      }
      forEachChild(tt) {
        KB(this, tt, fB)
      }
      forEachChildWithCtx(tt, rt) {
        KB(this, tt, rt)
      }
      forEachLive(tt) {
        NB(this, tt, SB)
      }
      forEachLiveWithCtx(tt, rt) {
        NB(this, tt, rt)
      }
      operation(tt) {
        this.paused || this.isFullStateOnly || (this.recordPure(tt), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(tt, rt, Bt) {
        if (!this.paused && !this.isFieldFullStateOnly(tt)) {
          if (this.isFieldUnreliable(tt) && !this.isNew) {
            const kt = this.ensureUnreliableRecorder();
            return Bt ? kt.recordRaw(tt, rt) : kt.record(tt, rt), void this.root?.enqueueUnreliable(this)
          }
          Bt ? this.recordRaw(tt, rt) : this.record(tt, rt), this.root?.enqueueChangeTree(this)
        }
      }
      change(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St.ADD;
        this._routeAndRecord(tt, rt, !1)
      }
      indexedOperation(tt, rt) {
        this._routeAndRecord(tt, rt, !0)
      }
      getChange(tt) {
        return this.operationAt(tt)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(tt) {
        const rt = this.paused;
        this.paused = !0;
        try {
          return tt()
        } finally {
          this.paused = rt
        }
      }
      markDirty(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : St.ADD;
        const Bt = this.paused;
        this.paused = !1;
        try {
          this.change(tt, rt)
        } finally {
          this.paused = Bt
        }
      }
      getValue(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[nt](tt, rt)
      }
      delete(tt, rt) {
        if (void 0 === tt) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${tt}'`)
          } catch (LS) {
            console.warn(LS)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(tt)) return this.getValue(tt);
        const Bt = this.isFieldUnreliable(tt) && !this.isNew;
        Bt ? this.ensureUnreliableRecorder().recordDelete(tt, rt ?? St.DELETE) : this.recordDelete(tt, rt ?? St.DELETE);
        const kt = this.getValue(tt);
        return kt && kt[it] && this.root?.remove(kt[it]), Bt ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), kt
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Kt]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Kt]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Kt]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const tt = tt => {
          if (tt < 0) return;
          const rt = this.getValue(tt);
          rt && rt[it] && rt[it].discardAll()
        };
        this.forEach(tt), this.unreliableRecorder?.forEach(tt), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(tt, rt) {
        ! function(tt, rt, Bt) {
          if (tt.parentRef) {
            if (tt.parentRef[it] === rt[it]) return void(tt._parentIndex = Bt);
            if (BB(tt, ((tt, Bt) => tt[it] === rt[it]))) return void(tt._parentIndex = Bt)
          }
          void 0 === tt.parentRef ? (tt.parentRef = rt, tt._parentIndex = Bt) : (tt.extraParents = {
            ref: tt.parentRef,
            index: tt._parentIndex,
            next: tt.extraParents
          }, tt.parentRef = rt, tt._parentIndex = Bt)
        }(this, tt, rt)
      }
      setParentIndex(tt, rt) {
        ! function(tt, rt, Bt) {
          if (void 0 !== tt.extraParents)
            if (tt.parentRef[it] !== rt[it]) {
              for (let kt = tt.extraParents; void 0 !== kt; kt = kt.next)
                if (kt.ref[it] === rt[it]) return void(kt.index = Bt)
            } else tt._parentIndex = Bt;
          else tt._parentIndex = Bt
        }(this, tt, rt)
      }
      removeParent() {
        return function(tt, rt) {
          if (tt.parentRef && tt.parentRef[it] === rt[it]) return tt.extraParents ? (tt.parentRef = tt.extraParents.ref, tt._parentIndex = tt.extraParents.index, tt.extraParents = tt.extraParents.next) : (tt.parentRef = void 0, tt._parentIndex = void 0), !0;
          let Bt = tt.extraParents,
            kt = null;
          for (; Bt;) {
            if (Bt.ref[it] === rt[it]) return kt ? kt.next = Bt.next : tt.extraParents = Bt.next, !0;
            kt = Bt, Bt = Bt.next
          }
          return void 0 === tt.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(tt) {
        return function(tt, rt) {
          if (void 0 !== tt.parentRef && rt(tt.parentRef, tt._parentIndex)) return {
            ref: tt.parentRef,
            index: tt._parentIndex
          };
          for (let Bt = tt.extraParents; void 0 !== Bt; Bt = Bt.next)
            if (rt(Bt.ref, Bt.index)) return {
              ref: Bt.ref,
              index: Bt.index
            }
        }(this, tt)
      }
      hasParent(tt) {
        return BB(this, tt)
      }
      indexInParent(tt) {
        return function(tt, rt) {
          if (tt.parentRef && tt.parentRef[it] === rt[it]) return tt._parentIndex;
          for (let Bt = tt.extraParents; void 0 !== Bt; Bt = Bt.next)
            if (Bt.ref[it] === rt[it]) return Bt.index
        }(this, tt)
      }
      getAllParents() {
        return function(tt) {
          const rt = [];
          tt.parentRef && rt.push({
            ref: tt.parentRef,
            index: tt._parentIndex
          });
          let Bt = tt.extraParents;
          for (; Bt;) rt.push({
            ref: Bt.ref,
            index: Bt.index
          }), Bt = Bt.next;
          return rt
        }(this)
      }
    }
    class FB {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(tt) {
        this.ref = tt
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(tt) {
        return tt()
      }
      markDirty() {}
      forEachChild(tt) {
        const rt = this.ref;
        if (rt[Wt]) {
          if ("string" !== typeof rt[Wt])
            for (const [Bt, kt] of rt.entries()) kt && tt(kt[it], rt._collectionIndexes?.[Bt] ?? Bt);
          return
        }
        const Bt = rt.constructor,
          kt = Bt?.[Symbol.metadata];
        if (!kt) return;
        const St = kt[ct] ?? [];
        for (let Nt = 0; Nt < St.length; Nt++) {
          const Bt = St[Nt],
            gt = rt[kt[Bt].name];
          gt && tt(gt[it], Bt)
        }
      }
      forEachChildWithCtx(tt, rt) {
        this.forEachChild(((Bt, kt) => rt(tt, Bt, kt)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function pB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
      var Bt;
      Object.defineProperty(tt, it, {
        value: (Bt = rt, new FB(Bt)),
        enumerable: !1,
        writable: !0
      })
    }

    function aB(tt, rt, Bt, kt, Nt, gt, Yt) {
      void 0 !== Yt ? Yt(rt, kt, gt) : "string" === typeof Bt ? Br[Bt]?.(rt, kt, gt) : null != Bt[Symbol.metadata] ? (Br.number(rt, kt[Lt], gt), (Nt & St.ADD) === St.ADD && tt.tryEncodeTypeId(rt, Bt, kt.constructor, gt)) : Br.number(rt, kt[Lt], gt)
    }
    const sB = function(tt, rt, Bt, kt, Nt, gt, Lt, Yt) {
        if (rt[gt.offset++] = 255 & (kt | Nt), Nt === St.DELETE) return;
        const Dt = Bt.encDescriptor,
          dt = Bt.ref,
          xt = dt[Qt][kt] ?? dt[Dt.names[kt]];
        aB(tt, rt, Dt.types[kt], xt, Nt, gt, Dt.encoders[kt])
      },
      CB = function(tt, rt, Bt, kt, Nt, gt) {
        if (rt[gt.offset++] = 255 & Nt, Br.number(rt, kt, gt), Nt === St.DELETE) return;
        const Lt = Bt.ref;
        if ((Nt & St.ADD) === St.ADD) {
          const tt = Lt.$indexes.get(kt);
          Br.string(rt, tt, gt)
        }
        aB(tt, rt, Lt[Wt], Lt[nt](kt), Nt, gt)
      },
      VB = function(tt, rt, Bt, kt, Nt, gt) {
        if (rt[gt.offset++] = 255 & Nt, Br.number(rt, kt, gt), Nt === St.DELETE) return;
        const Lt = Bt.ref;
        aB(tt, rt, Lt[Wt], Lt[nt](kt), Nt, gt)
      },
      TB = function(tt, rt, Bt, kt, Nt, gt) {
        const Lt = Bt.ref;
        (Nt & St.ADD) === St.ADD && "function" === typeof Lt.set ? CB(tt, rt, Bt, kt, Nt, gt) : VB(tt, rt, Bt, kt, Nt, gt)
      },
      uB = function(tt, rt, Bt, kt, Nt, gt, Yt, Dt) {
        const dt = Bt.refTarget,
          xt = dt[Wt],
          Ut = "string" !== typeof xt;
        let Mt;
        if (Dt && Bt.isFiltered && Ut) {
          const tt = dt.tmpItems[kt];
          if (!tt) return;
          if (Mt = tt[Lt], Nt === St.DELETE) Nt = St.DELETE_BY_REFID;
          else if ((Nt & St.ADD) === St.ADD) Nt = St.ADD_BY_REFID;
          else if ((Nt & St.MOVE) === St.MOVE) return
        } else if (Nt === St.DELETE && Ut) {
          const tt = dt.tmpItems[kt];
          if (!tt) return;
          Mt = tt[Lt], Nt = St.DELETE_BY_REFID
        } else Mt = kt;
        if (rt[gt.offset++] = 255 & Nt, Br.number(rt, Mt, gt), Nt === St.DELETE || Nt === St.DELETE_BY_REFID) return;
        aB(tt, rt, xt, dt[nt](kt, Yt), Nt, gt)
      };

    function JB(tt, rt, Bt, kt, Nt, gt, Yt) {
      const Dt = tt.resyncVisited;
      let dt = Dt.get(tt.currentRefId);
      if (void 0 === dt && Dt.set(tt.currentRefId, dt = new Set), dt.add(kt), void 0 !== Nt && Bt === St.ADD && Nt !== gt) {
        const Bt = Nt[Lt];
        void 0 !== Bt && (tt.root.removeRef(Bt), Yt?.push({
          ref: rt,
          refId: tt.currentRefId,
          op: St.DELETE,
          dynamicIndex: kt,
          value: void 0,
          previousValue: Nt
        }))
      }
    }

    function AB(tt, rt, Bt, kt) {
      const St = rt[Lt];
      if (void 0 === St || Bt.has(St)) return;
      Bt.add(St);
      const Nt = rt.constructor[Symbol.metadata],
        gt = Nt?.[ct];
      if (void 0 === gt) return;
      const Yt = Nt[Ft];
      for (let Lt = 0; Lt < gt.length; Lt++) {
        const St = gt[Lt];
        if (void 0 !== Yt && Yt.includes(St)) continue;
        const Dt = Nt[St],
          dt = rt[Dt.name];
        dt && (mk.is(Dt.type) ? AB(tt, dt, Bt, kt) : qB(tt, dt, Bt, kt))
      }
    }

    function qB(tt, rt, Bt, kt) {
      const Nt = rt[ft] ?? rt,
        gt = Nt[Lt];
      if (void 0 === gt || Bt.has(gt)) return;
      Bt.add(gt);
      const Yt = tt.resyncVisited.get(gt);
      if (void 0 === Yt) return;
      const Dt = tt.root;
      Nt[Mt](Yt, ((tt, Bt) => {
        kt?.push({
          ref: rt,
          refId: gt,
          op: St.DELETE,
          dynamicIndex: Bt,
          value: void 0,
          previousValue: tt
        });
        const Nt = tt?.[Lt];
        void 0 !== Nt && Dt.removeRef(Nt)
      }), (rt => {
        mk.isSchema(rt) && AB(tt, rt, Bt, kt)
      }))
    }
    const zB = 1,
      lB = 2,
      oB = 3,
      eB = 4,
      HB = 5;

    function vB(tt, rt, Bt, kt, Nt, gt, Yt, Dt, dt) {
      const xt = tt.root;
      let nt;
      if ((rt & St.DELETE) === St.DELETE) {
        const tt = Nt?.[Lt];
        void 0 !== tt && xt.removeRef(tt), rt !== St.DELETE_AND_ADD && Bt[Ut](kt), nt = void 0
      }
      if (rt === St.DELETE);
      else if ("string" === typeof gt) nt = Xr[gt](Yt, Dt);
      else if (Vr(gt)) nt = function(tt, rt, Bt) {
        return ur(tt, (0, Xr[tt.wire])(rt, Bt))
      }(gt.quantized, Yt, Dt);
      else if (mk.is(gt)) {
        const Bt = Xr.number(Yt, Dt);
        if (nt = xt.refs.get(Bt), (rt & St.ADD) === St.ADD) {
          const kt = tt.getInstanceType(Yt, Dt, gt);
          nt || (nt = tt.createInstanceOfType(kt)), xt.addRef(Bt, nt, nt !== Nt || rt === St.DELETE_AND_ADD && nt === Nt)
        }
      } else {
        const Bt = (Mt = Object.keys(gt)[0], Qr[Mt]),
          kt = Xr.number(Yt, Dt);
        null !== tt.resyncVisited && function(tt, rt) {
          const Bt = tt.resyncVisited;
          Bt.has(rt) || Bt.set(rt, new Set)
        }(tt, kt);
        const Ut = xt.refs.has(kt) ? Nt || xt.refs.get(kt) : Bt.constructor.initializeForDecoder();
        if (nt = Ut.clone(!0), nt[Wt] = Object.values(gt)[0], Nt) {
          let tt = Nt[Lt];
          if (void 0 !== tt && kt !== tt) {
            (rt & St.DELETE) !== St.DELETE && xt.removeRef(tt);
            const Bt = Nt.entries();
            let kt;
            for (;
              (kt = Bt.next()) && !kt.done;) {
              const [rt, Bt] = kt.value;
              "object" === typeof Bt && (tt = Bt[Lt]), dt?.push({
                ref: Nt,
                refId: tt,
                op: St.DELETE,
                field: rt,
                value: void 0,
                previousValue: Bt
              })
            }
          }
        }
        xt.addRef(kt, nt, Ut !== Nt || rt === St.DELETE_AND_ADD && Ut === Nt)
      }
      var Mt;
      return nt
    }
    const IB = function(tt, rt, Bt, kt, St) {
        const Nt = rt[Bt.offset++],
          gt = kt.constructor[Symbol.metadata],
          Lt = Nt >> 6 << 6,
          Yt = Nt % (Lt || 255),
          Dt = gt[Yt];
        if (void 0 === Dt) return console.warn("@colyseus/schema: field not defined at", {
          index: Yt,
          ref: kt.constructor.name,
          metadata: gt
        }), -1;
        const dt = !0 === Dt.deprecated,
          xt = dt ? void 0 : kt[nt](Yt),
          Ut = vB(tt, Lt, kt, Yt, xt, Dt.type, rt, Bt, St);
        dt || (null !== Ut && void 0 !== Ut && (kt[Dt.name] = Ut), xt !== Ut && St?.push({
          ref: kt,
          refId: tt.currentRefId,
          op: Lt,
          field: Dt.name,
          value: Ut,
          previousValue: xt
        }))
      },
      GB = function(tt, rt, Bt, kt, Nt) {
        const gt = kt[ft] ?? kt,
          Lt = rt[Bt.offset++];
        if (Lt === St.CLEAR) return tt.removeChildRefs(gt, Nt), void gt.clear();
        const Yt = Xr.number(rt, Bt),
          Dt = gt[Wt],
          dt = gt.constructor.COLLECTION_KIND;
        let xt;
        (Lt & St.ADD) === St.ADD ? dt === zB ? (xt = Xr.string(rt, Bt), gt.setIndex(Yt, xt)) : xt = Yt : xt = gt.getIndex(Yt);
        const Ut = gt[nt](Yt),
          Mt = vB(tt, Lt, kt, Yt, Ut, Dt, rt, Bt, Nt);
        if (null !== tt.resyncVisited && JB(tt, kt, Lt, xt, Ut, Mt, Nt), null !== Mt && void 0 !== Mt) switch (dt) {
          case zB:
            gt.$items.set(xt, Mt);
            break;
          case lB:
            gt.$setAt(Yt, Mt, null !== tt.resyncVisited && Lt === St.ADD ? St.REPLACE : Lt);
            break;
          case oB:
          case eB:
          case HB:
            gt.$items.has(Yt) || (gt.$items.set(Yt, Mt), "number" === typeof gt.$refId && Yt >= gt.$refId && (gt.$refId = Yt + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${gt.constructor?.name} \u2014 item at index ${Yt} was not stored.`)
        }
        Ut !== Mt && Nt?.push({
          ref: kt,
          refId: tt.currentRefId,
          op: Lt,
          dynamicIndex: xt,
          value: Mt,
          previousValue: Ut
        })
      },
      RB = function(tt, rt, Bt, kt, Nt) {
        const gt = kt[ft] ?? kt;
        let Lt, Yt = rt[Bt.offset++];
        if (Yt === St.CLEAR) return tt.removeChildRefs(gt, Nt), void gt.clear();
        if (Yt === St.REVERSE) return void gt.items.reverse();
        if (Yt === St.DELETE_BY_REFID) {
          const Yt = Xr.number(rt, Bt),
            Dt = tt.root.refs.get(Yt);
          if (void 0 === Dt) return;
          if (tt.root.removeRef(Yt), Lt = gt.findIndex((tt => tt === Dt)), -1 === Lt) return;
          return gt[Ut](Lt), void Nt?.push({
            ref: kt,
            refId: tt.currentRefId,
            op: St.DELETE,
            dynamicIndex: Lt,
            value: void 0,
            previousValue: Dt
          })
        }
        if (Yt === St.ADD_BY_REFID) {
          const kt = Xr.number(rt, Bt),
            St = tt.root.refs.get(kt);
          St && (Lt = gt.findIndex((tt => tt === St))), -1 !== Lt && void 0 !== Lt || (Lt = gt.length)
        } else Lt = Xr.number(rt, Bt);
        const Dt = gt[Wt];
        let dt = Lt;
        const xt = gt.items[Lt],
          nt = vB(tt, Yt, kt, Lt, xt, Dt, rt, Bt, Nt);
        null !== tt.resyncVisited && JB(tt, kt, Yt, Lt, xt, nt, Nt), null !== nt && void 0 !== nt && nt !== xt && gt.$setAt(Lt, nt, null !== tt.resyncVisited && Yt === St.ADD ? St.REPLACE : Yt), xt !== nt && Nt?.push({
          ref: kt,
          refId: tt.currentRefId,
          op: Yt,
          dynamicIndex: dt,
          value: nt,
          previousValue: xt
        })
      };
    class EB extends Error {}

    function tk(tt, rt, Bt, kt) {
      if (!(tt instanceof rt)) throw new EB(`a '${rt.name}' was expected, but '${tt&&tt.constructor.name}' was provided in ${Bt.constructor.name}#${kt}`)
    }
    const rk = (tt, rt) => {
        const Bt = tt.toString(),
          kt = rt.toString();
        return Bt < kt ? -1 : Bt > kt ? 1 : 0
      },
      Bk = {
        get: (tt, rt) => "symbol" === typeof rt || isNaN(rt) ? Reflect.get(tt, rt) : tt.items[rt],
        set: (tt, rt, Bt) => {
          if ("symbol" !== typeof rt && !isNaN(rt)) {
            if (void 0 === Bt || null === Bt) tt.$deleteAt(rt);
            else {
              let kt;
              if (Bt[it]) {
                tk(Bt, tt[Wt], tt, rt);
                const Nt = tt.items[rt];
                tt.isMovingItems ? (kt = tt.$wireIndex(Number(rt)), void 0 !== Nt ? Bt[it].isNew ? tt[it].indexedOperation(kt, St.MOVE_AND_ADD) : (tt[it].getChange(kt) & St.DELETE) === St.DELETE ? tt[it].indexedOperation(kt, St.DELETE_AND_MOVE) : tt[it].indexedOperation(kt, St.MOVE) : Bt[it].isNew && tt[it].indexedOperation(kt, St.ADD), Bt[it].setParent(tt, tt[it].root, kt)) : kt = tt.$changeAt(Number(rt), Bt), void 0 !== Nt && Nt[it].root?.remove(Nt[it])
              } else kt = tt.$changeAt(Number(rt), Bt);
              tt.items[rt] = Bt, void 0 !== kt && (tt.tmpItems[kt] = Bt)
            }
            return !0
          }
          return Reflect.set(tt, rt, Bt)
        },
        deleteProperty: (tt, rt) => ("number" === typeof rt ? tt.$deleteAt(rt) : delete tt[rt], !0),
        has: (tt, rt) => "symbol" === typeof rt || isNaN(Number(rt)) ? Reflect.has(tt, rt) : Reflect.has(tt.items, rt)
      };
    class kk {
      [it];
      [Lt];
      [ft];
      [Wt];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Dt] = uB;
      static[dt] = RB;
      static COLLECTION_KIND = lB;
      static[xt](tt, rt, Bt) {
        if (!Bt) return !0;
        const kt = tt[ft] ?? tt;
        return "string" === typeof kt[Wt] || Bt.isChangeTreeVisible(kt.tmpItems[rt]?.[it])
      }
      static is(tt) {
        return Array.isArray(tt) || void 0 !== tt.array
      }
      static from(tt) {
        return new kk(...Array.from(tt))
      }
      constructor() {
        this[Wt] = void 0, this[ft] = this;
        const tt = new Proxy(this, Bk);
        return Object.defineProperty(this, it, {
          value: new yB(tt, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), tt
      }
      static initializeForDecoder() {
        const tt = Object.create(kk.prototype);
        tt.items = [], tt.isMovingItems = !1, tt._needsCompaction = !1, tt[Wt] = void 0, tt[ft] = tt;
        const rt = new Proxy(tt, Bk);
        return pB(tt, rt), rt
      }
      set length(tt) {
        0 === tt ? this.clear() : tt < this.items.length ? this.splice(tt, this.length - tt) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[it].pause()
      }
      resumeTracking() {
        this[it].resume()
      }
      untracked(tt) {
        return this[it].untracked(tt)
      }
      get isTrackingPaused() {
        return this[it].paused
      }
      push() {
        const tt = this[ft],
          rt = tt.items,
          Bt = tt.tmpItems,
          kt = tt[it],
          Nt = tt[Wt];
        let gt = Bt.length;
        for (let Lt = 0, Yt = arguments.length; Lt < Yt; Lt++, gt++) {
          const Yt = Lt < 0 || arguments.length <= Lt ? void 0 : arguments[Lt];
          if (void 0 === Yt || null === Yt) return;
          "object" === typeof Yt && Nt && tk(Yt, Nt, tt, Lt), kt.indexedOperation(gt, St.ADD), rt.push(Yt), Bt.push(Yt), Yt[it]?.setParent(this, kt.root, gt)
        }
        return gt
      }
      pop() {
        const tt = this[ft],
          rt = tt.tmpItems,
          Bt = tt.deletedIndexes;
        let kt = -1;
        for (let Nt = rt.length - 1; Nt >= 0; Nt--)
          if (!0 !== Bt[Nt]) {
            kt = Nt;
            break
          } if (kt < 0) return;
        const St = tt.$isUnsentAdd(kt);
        return tt[it].delete(kt), St ? tt.$cancelAdd(kt) : Bt[kt] = !0, tt.items.pop()
      }
      at(tt) {
        return tt < 0 && (tt += this.length), this.items[tt]
      }
      $wireIndex(tt) {
        const rt = this.deletedIndexes;
        if (0 === rt.length) return tt;
        const Bt = this.tmpItems;
        let kt = 0;
        for (let St = 0; St < Bt.length; St++)
          if (!0 !== rt[St]) {
            if (kt === tt) return St;
            kt++
          } return Bt.length + (tt - kt)
      }
      $isUnsentAdd(tt) {
        const rt = this[it];
        return 0 === (576 & rt.flags) && !rt.paused && "string" !== typeof this[Wt] && rt.operationAt(tt) === St.ADD
      }
      $cancelAdd(tt) {
        let rt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Bt = this[it],
          kt = this.tmpItems[tt];
        this.tmpItems.splice(tt, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(tt, 1), Bt.removeAt(tt, 1);
        const St = kt?.[it];
        void 0 !== St && void 0 === St.root && St.removeParent(this), rt && this.$reindexChildren(tt)
      }
      $reindexChildren(tt, rt) {
        if (!this[it].hasFilteredFields) return;
        if ("string" === typeof this[Wt]) return;
        const Bt = this.tmpItems,
          kt = Bt.length;
        if (void 0 !== rt)
          for (; tt < kt && Bt[tt] === rt[tt];) tt++;
        for (let St = tt; St < kt; St++) Bt[St]?.[it]?.setParentIndex(this, St)
      }
      $changeAt(tt, rt) {
        if (void 0 === rt || null === rt) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[tt] === rt) return;
        const Bt = void 0 !== this.items[tt] ? "object" === typeof rt ? St.DELETE_AND_ADD : St.REPLACE : St.ADD,
          kt = this.$wireIndex(tt),
          Nt = this[it];
        return Nt.change(kt, Bt), rt[it]?.setParent(this, Nt.root, kt), kt
      }
      $deleteAt(tt, rt) {
        this[it].delete(this.$wireIndex(tt), rt)
      }
      $setAt(tt, rt, Bt) {
        Bt === St.ADD && void 0 !== this.items[tt] ? this.items.splice(tt, 0, rt) : Bt === St.DELETE_AND_MOVE ? (this.items.splice(tt, 1), this.items[tt] = rt) : (tt > this.items.length && (this._needsCompaction = !0), this.items[tt] = rt)
      }
      clear() {
        const tt = this[ft];
        if (0 === tt.items.length) return;
        const rt = tt[it];
        rt.forEachChild(((tt, Bt) => {
          rt.root?.remove(tt)
        })), rt.discard(), rt.operation(St.CLEAR), tt.items.length = 0, tt.tmpItems.length = 0
      } [Zt]() {
        const tt = this[ft] ?? this,
          rt = tt[it];
        if (rt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Bt = tt.items;
        for (let kt = 0; kt < Bt.length; kt++) Bt[kt]?.[Zt]?.();
        tt.items.length = 0, tt.tmpItems.length = 0, tt.deletedIndexes.length = 0, rt.recycle(), tt[Lt] = void 0
      }
      concat() {
        return new kk(...this.items.concat(...arguments))
      }
      join(tt) {
        return this.items.join(tt)
      }
      reverse() {
        const tt = this[ft],
          rt = tt[it];
        if (rt.has() || tt.deletedIndexes.length > 0) {
          const rt = tt.items.slice().reverse();
          return this.clear(), this.push(...rt), this
        }
        return rt.operation(St.REVERSE), tt.items.reverse(), tt.tmpItems.reverse(), tt.$reindexChildren(0), this
      }
      shift() {
        const tt = this[ft],
          rt = tt.items;
        if (0 === rt.length) return;
        const Bt = tt[it],
          kt = tt.deletedIndexes;
        let Nt = 0;
        for (; !0 === kt[Nt];) Nt++;
        const gt = tt.$isUnsentAdd(Nt);
        return Bt.delete(Nt, St.DELETE), gt ? tt.$cancelAdd(Nt) : kt[Nt] = !0, rt.shift()
      }
      slice(tt, rt) {
        const Bt = new kk;
        return Bt.push(...this.items.slice(tt, rt)), Bt
      }
      sort() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rk;
        const rt = this[ft];
        rt.isMovingItems = !0;
        const Bt = rt[it];
        return rt.items.sort(tt).forEach(((tt, rt) => Bt.change(rt, St.REPLACE))), rt.tmpItems.sort(tt), rt.$reindexChildren(0), rt.isMovingItems = !1, this
      }
      splice(tt, rt) {
        const Bt = this[ft],
          kt = Bt[it],
          Nt = Bt.items,
          gt = Bt.tmpItems,
          Lt = Bt.deletedIndexes,
          Yt = Nt.length,
          Dt = gt.length;
        for (var dt = arguments.length, xt = new Array(dt > 2 ? dt - 2 : 0), nt = 2; nt < dt; nt++) xt[nt - 2] = arguments[nt];
        const Ut = xt.length,
          Mt = [];
        for (let St = 0; St < Dt; St++) !0 !== Lt[St] && Mt.push(St);
        let Wt;
        if (Yt > tt) {
          void 0 === rt && (rt = Yt - tt);
          for (let Nt = tt; Nt < tt + rt; Nt++) {
            const tt = Mt[Nt],
              rt = Bt.$isUnsentAdd(tt);
            kt.delete(tt, St.DELETE), rt ? (Wt ??= []).push(tt) : Lt[tt] = !0
          }
        } else rt = 0;
        if (Ut > 0) {
          const Nt = Mt[tt] ?? Yt,
            Dt = Math.min(Ut, rt);
          for (let tt = 0; tt < Dt; tt++) {
            const rt = Nt + tt;
            let Bt;
            const Yt = void 0 !== Wt ? Wt.indexOf(rt) : -1; - 1 !== Yt ? (Wt.splice(Yt, 1), Bt = St.ADD) : Bt = Lt[rt] ? St.DELETE_AND_ADD : St.ADD, kt.indexedOperation(rt, Bt), gt[rt] = xt[tt], Lt[rt] = !1, xt[tt][it]?.setParent(this, kt.root, rt)
          }
          const dt = Ut - Dt;
          if (dt > 0) {
            const tt = Nt + Dt;
            kt.insertAt(tt, dt);
            for (let rt = 0; rt < dt; rt++) xt[Dt + rt][it]?.setParent(this, kt.root, tt + rt);
            Lt.length > 0 && Lt.splice(tt, 0, ...new Array(dt).fill(!1)), gt.splice(tt, 0, ...xt.slice(Dt)), Bt.$reindexChildren(tt + dt)
          }
        }
        if (void 0 !== Wt && Wt.length > 0) {
          for (let tt = Wt.length - 1; tt >= 0; tt--) Bt.$cancelAdd(Wt[tt], !1);
          Bt.$reindexChildren(Wt[0])
        }
        return kt.root?.enqueueChangeTree(kt), Nt.splice(tt, rt, ...xt)
      }
      unshift() {
        const tt = this[ft],
          rt = tt[it];
        rt.unshift(arguments.length);
        for (let kt = 0; kt < arguments.length; kt++)(kt < 0 || arguments.length <= kt ? void 0 : arguments[kt])?.[it]?.setParent(this, rt.root, kt);
        const Bt = tt.deletedIndexes;
        return Bt.length > 0 && Bt.unshift(...new Array(arguments.length).fill(!1)), tt.tmpItems.unshift(...arguments), tt.$reindexChildren(arguments.length), tt.items.unshift(...arguments)
      }
      indexOf(tt, rt) {
        return this.items.indexOf(tt, rt)
      }
      lastIndexOf(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(tt, rt)
      }
      every(tt, rt) {
        return this.items.every(tt, rt)
      }
      some(tt, rt) {
        return this.items.some(tt, rt)
      }
      forEach(tt, rt) {
        return this.items.forEach(tt, rt)
      }
      map(tt, rt) {
        return this.items.map(tt, rt)
      }
      filter(tt, rt) {
        return this.items.filter(tt, rt)
      }
      reduce(tt, rt) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(tt, rt) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(tt, rt) {
        return this.items.find(tt, rt)
      }
      findIndex(tt, rt) {
        return this.items.findIndex(tt, rt)
      }
      fill(tt, rt, Bt) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(tt, rt, Bt) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return kk
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(tt, rt) {
        return this.items.includes(tt, rt)
      }
      flatMap(tt, rt) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(tt) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(tt, rt) {
        const Bt = this.items.slice();
        return tt < 0 && (tt += this.length), Bt[tt] = rt, new kk(...Bt)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(tt) {
        return this.items.slice().sort(tt)
      }
      toSpliced(tt, rt) {
        for (var Bt = arguments.length, kt = new Array(Bt > 2 ? Bt - 2 : 0), St = 2; St < Bt; St++) kt[St - 2] = arguments[St];
        const Nt = this.items.slice();
        return Nt.splice.apply(Nt, arguments), Nt
      }
      shuffle() {
        return this.move((tt => {
          let rt = this.items.length;
          for (; 0 != rt;) {
            let tt = Math.floor(Math.random() * rt);
            rt--, [this[rt], this[tt]] = [this[tt], this[rt]]
          }
        }))
      }
      move(tt) {
        return this.isMovingItems = !0, tt(this), this.isMovingItems = !1, this
      } [nt](tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = this[ft] ?? this;
        return rt || Bt.deletedIndexes[tt] ? Bt.items[tt] : Bt.tmpItems[tt] || Bt.items[tt]
      } [Ut](tt) {
        const rt = this[ft] ?? this;
        rt.items[tt] = void 0, rt._needsCompaction = !0
      } [Kt]() {
        const tt = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, tt), this.deletedIndexes.length = 0)
      } [Xt]() {
        const tt = this[ft] ?? this;
        tt._needsCompaction && (tt._needsCompaction = !1, tt.items = tt.items.filter((tt => void 0 !== tt)))
      } [Mt](tt, rt, Bt) {
        const kt = this[ft] ?? this,
          St = kt.items;
        let Nt = !1;
        for (let gt = 0; gt < St.length; gt++) {
          const Lt = St[gt];
          tt.has(gt) ? Bt(Lt) : (Nt = !0, rt(Lt, gt), kt[Ut](gt))
        }
        Nt && kt[Xt]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((tt => "function" === typeof tt.toJSON ? tt.toJSON() : tt))
      }
      clone(tt) {
        let rt;
        return tt ? (rt = new kk, rt.push(...this.items)) : rt = new kk(...this.map((tt => tt[it] ? tt.clone() : tt))), rt
      }
    }
    hr("array", {
      constructor: kk
    });
    class Sk {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(tt) {
        const rt = this.indexByKey[tt];
        return void 0 === rt ? void 0 : rt
      }
      assign(tt) {
        const rt = this.nextIndex++;
        return this.indexByKey[tt] = rt, this.keyByIndex.set(rt, tt), rt
      }
      snapshot(tt, rt) {
        (this.snapshots ??= new Map).set(tt, rt)
      }
      forgetSnapshot(tt) {
        this.snapshots?.delete(tt)
      }
      snapshotAt(tt) {
        return this.snapshots?.get(tt)
      }
      setIndex(tt, rt) {
        this.keyByIndex.set(tt, rt), this.indexByKey[rt] = tt
      }
      keyOf(tt) {
        return this.keyByIndex.get(tt)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [tt] of this.snapshots) {
            const rt = this.keyByIndex.get(tt);
            void 0 !== rt && (delete this.indexByKey[rt], this.keyByIndex.delete(tt))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Nk {
      [it];
      [Lt];
      childType;
      [Wt];
      $items = new Map;
      journal = new Sk;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Pr()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Pr()).priority = tt
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Dt] = CB;
      static[dt] = GB;
      static COLLECTION_KIND = zB;
      static[xt](tt, rt, Bt) {
        if (!Bt || "string" === typeof tt[Wt]) return !0;
        const kt = tt[nt](rt) ?? tt.journal.snapshotAt(rt);
        return Bt.isChangeTreeVisible(kt[it])
      }
      static is(tt) {
        return void 0 !== tt.map
      }
      constructor(tt) {
        if (Object.defineProperty(this, it, {
            value: new yB(this),
            enumerable: !1,
            writable: !0
          }), this[Wt] = void 0, tt)
          if (tt instanceof Map || tt instanceof Nk) tt.forEach(((tt, rt) => this.set(rt, tt)));
          else
            for (const rt in tt) this.set(rt, tt[rt])
      }
      static initializeForDecoder() {
        const tt = Object.create(Nk.prototype);
        return tt.$items = new Map, tt.journal = new Sk, tt[Wt] = void 0, pB(tt), tt
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Nk
      }
      set(tt, rt) {
        if (void 0 === rt || null === rt) throw new Error(`MapSchema#set('${tt}', ${rt}): trying to set ${rt} value on '${tt}'.`);
        "object" === typeof rt && this[Wt] && tk(rt, this[Wt], this, tt), tt = tt.toString();
        const Bt = this[it],
          kt = void 0 !== rt[it],
          Nt = this.journal;
        let gt, Lt = Nt.indexOf(tt);
        if (void 0 !== Lt) {
          gt = St.REPLACE;
          const Bt = this.$items.get(tt);
          if (Bt === rt) return;
          kt && (gt = St.DELETE_AND_ADD, void 0 !== Bt && Bt[it].root?.remove(Bt[it])), void 0 !== Nt.snapshotAt(Lt) && Nt.forgetSnapshot(Lt)
        } else Lt = Nt.assign(tt), gt = St.ADD;
        return this.$items.set(tt, rt), gt === St.ADD && Bt.isStreamCollection ? void 0 !== Bt.root && br(this, Bt.root, Lt) : Bt.change(Lt, gt), kt && rt[it].setParent(this, Bt.root, Lt), this
      }
      get(tt) {
        return this.$items.get(tt)
      }
      getOrInsert(tt, rt) {
        return this.$items.has(tt) ? this.$items.get(tt) : (this.set(tt, rt), rt)
      }
      getOrInsertComputed(tt, rt) {
        if (this.$items.has(tt)) return this.$items.get(tt);
        const Bt = rt(tt);
        return this.set(tt, Bt), Bt
      }
      delete(tt) {
        if (!this.$items.has(tt)) return !1;
        const rt = this.journal.indexOf(tt),
          Bt = this.$items.get(tt),
          kt = this[it];
        if (kt.isStreamCollection) {
          const St = kt.root;
          let Nt = !1;
          return void 0 !== St && (Nt = mr(this, St, this[Lt], rt)), void 0 !== Bt?.[it] && St?.remove(Bt[it]), this.$items.delete(tt), Nt || this.journal.snapshot(rt, Bt), !0
        }
        return this.journal.snapshot(rt, Bt), kt.delete(rt), this.$items.delete(tt)
      }
      clear() {
        const tt = this[it];
        tt.discard(), tt.forEachChild(((rt, Bt) => {
          tt.root?.remove(rt)
        })), this.journal.reset(), this.$items.clear(), tt.operation(St.CLEAR)
      } [Zt]() {
        const tt = this[it];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[Zt]?.())), this.$items.clear(), this.journal.reset(), tt.recycle(), this[Lt] = void 0
      }
      has(tt) {
        return this.$items.has(tt)
      }
      forEach(tt) {
        this.$items.forEach(tt)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[it].pause()
      }
      resumeTracking() {
        this[it].resume()
      }
      untracked(tt) {
        return this[it].untracked(tt)
      }
      get isTrackingPaused() {
        return this[it].paused
      }
      setIndex(tt, rt) {
        this.journal.setIndex(tt, rt)
      }
      getIndex(tt) {
        return this.journal.keyOf(tt)
      } [nt](tt) {
        const rt = this.journal.keyOf(tt);
        return void 0 !== rt ? this.$items.get(rt) : void 0
      } [Ut](tt) {
        const rt = this.journal.keyOf(tt);
        void 0 !== rt && (this.$items.delete(rt), this.journal.keyByIndex.delete(tt))
      } [Mt](tt, rt, Bt) {
        let kt = null;
        if (this.$items.forEach(((St, Nt) => {
            tt.has(Nt) ? Bt(St) : ((kt ??= new Set).add(Nt), rt(St, Nt))
          })), null !== kt) {
          kt.forEach((tt => {
            this.$items.delete(tt), delete this.journal.indexByKey[tt]
          }));
          const tt = [];
          this.journal.keyByIndex.forEach(((rt, Bt) => {
            kt.has(rt) && tt.push(Bt)
          }));
          for (let rt = 0; rt < tt.length; rt++) this.journal.keyByIndex.delete(tt[rt])
        }
      } [Kt]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(tt) {
        ar(this, tt)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (tt => {
          let [rt, Bt] = tt;
          return [rt, "function" === typeof Bt.toJSON ? Bt.toJSON() : Bt]
        })))
      }
      clone(tt) {
        let rt;
        return tt ? rt = Object.assign(new Nk, this) : (rt = new Nk, this.forEach(((tt, Bt) => {
          tt[it] ? rt.set(Bt, tt.clone()) : rt.set(Bt, tt)
        }))), rt
      }
    }
    hr("map", {
      constructor: Nk
    });
    class gk {
      [it];
      [Lt];
      [Wt];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Pr()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Pr()).priority = tt
      }
      static[Dt] = VB;
      static[dt] = GB;
      static COLLECTION_KIND = eB;
      static[xt](tt, rt, Bt) {
        return !Bt || "string" === typeof tt[Wt] || Bt.isChangeTreeVisible((tt[nt](rt) ?? tt.deletedItems[rt])[it])
      }
      static is(tt) {
        return void 0 !== tt.collection
      }
      constructor(tt) {
        Object.defineProperty(this, it, {
          value: new yB(this),
          enumerable: !1,
          writable: !0
        }), this[Wt] = void 0, tt && tt.forEach((tt => this.add(tt)))
      }
      static initializeForDecoder() {
        const tt = Object.create(gk.prototype);
        return tt.$items = new Map, tt.deletedItems = {}, tt.$refId = 0, tt[Wt] = void 0, pB(tt), tt
      }
      add(tt) {
        const rt = this.$refId++,
          Bt = this[it];
        return this.$items.set(rt, tt), Bt.isStreamCollection ? void 0 !== Bt.root && br(this, Bt.root, rt) : Bt.change(rt), void 0 !== tt[it] && tt[it].setParent(this, Bt.root, rt), rt
      }
      at(tt) {
        const rt = Array.from(this.$items.keys())[tt];
        return this.$items.get(rt)
      }
      entries() {
        return this.$items.entries()
      }
      delete(tt) {
        const rt = this.$items.entries();
        let Bt, kt;
        for (;
          (kt = rt.next()) && !kt.done;)
          if (tt === kt.value[1]) {
            Bt = kt.value[0];
            break
          } if (void 0 === Bt) return !1;
        const St = this[it];
        if (St.isStreamCollection) {
          const tt = St.root,
            rt = this.$items.get(Bt);
          return void 0 !== tt && mr(this, tt, this[Lt], Bt), void 0 !== rt?.[it] && tt?.remove(rt[it]), this.deletedItems[Bt] = rt, this.$items.delete(Bt)
        }
        return this.deletedItems[Bt] = St.delete(Bt), this.$items.delete(Bt)
      }
      clear() {
        const tt = this[it];
        tt.discard(), tt.forEachChild(((rt, Bt) => {
          tt.root?.remove(rt)
        })), this.$items.clear(), tt.operation(St.CLEAR)
      } [Zt]() {
        const tt = this[it];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[Zt]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, tt.recycle(), this[Lt] = void 0
      }
      has(tt) {
        return Array.from(this.$items.values()).some((rt => rt === tt))
      }
      forEach(tt) {
        this.$items.forEach(((rt, Bt, kt) => tt(rt, Bt, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[it].pause()
      }
      resumeTracking() {
        this[it].resume()
      }
      untracked(tt) {
        return this[it].untracked(tt)
      }
      get isTrackingPaused() {
        return this[it].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(tt, rt) {}
      getIndex(tt) {
        return tt
      } [nt](tt) {
        return this.$items.get(tt)
      } [Ut](tt) {
        this.$items.delete(tt)
      } [Mt](tt, rt, Bt) {
        let kt = null;
        if (this.$items.forEach(((St, Nt) => {
            tt.has(Nt) ? Bt(St) : ((kt ??= []).push(Nt), rt(St, Nt))
          })), null !== kt)
          for (let St = 0; St < kt.length; St++) this[Ut](kt[St])
      } [Kt]() {
        for (const tt in this.deletedItems) delete this.deletedItems[tt]
      }
      _dropView(tt) {
        ar(this, tt)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach(((rt, Bt) => {
          tt.push("function" === typeof rt.toJSON ? rt.toJSON() : rt)
        })), tt
      }
      clone(tt) {
        let rt;
        return tt ? rt = Object.assign(new gk, this) : (rt = new gk, this.forEach((tt => {
          tt[it] ? rt.add(tt.clone()) : rt.add(tt)
        }))), rt
      }
    }
    hr("collection", {
      constructor: gk
    });
    class Lk {
      [it];
      [Lt];
      [Wt];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Pr()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Pr()).priority = tt
      }
      static[Dt] = VB;
      static[dt] = GB;
      static COLLECTION_KIND = oB;
      static[xt](tt, rt, Bt) {
        return !Bt || "string" === typeof tt[Wt] || Bt.isVisible((tt[nt](rt) ?? tt.deletedItems[rt])[it])
      }
      static is(tt) {
        return void 0 !== tt.set
      }
      constructor(tt) {
        Object.defineProperty(this, it, {
          value: new yB(this),
          enumerable: !1,
          writable: !0
        }), this[Wt] = void 0, tt && tt.forEach((tt => this.add(tt)))
      }
      static initializeForDecoder() {
        const tt = Object.create(Lk.prototype);
        return tt.$items = new Map, tt.deletedItems = {}, tt.$refId = 0, tt[Wt] = void 0, pB(tt), tt
      }
      add(tt) {
        if (this.has(tt)) return !1;
        const rt = this.$refId++,
          Bt = this[it];
        return this.$items.set(rt, tt), Bt.isStreamCollection ? void 0 !== Bt.root && br(this, Bt.root, rt) : Bt.change(rt, St.ADD), void 0 !== tt[it] && tt[it].setParent(this, Bt.root, rt), rt
      }
      entries() {
        return this.$items.entries()
      }
      delete(tt) {
        const rt = this.$items.entries();
        let Bt, kt;
        for (;
          (kt = rt.next()) && !kt.done;)
          if (tt === kt.value[1]) {
            Bt = kt.value[0];
            break
          } if (void 0 === Bt) return !1;
        const St = this[it];
        if (St.isStreamCollection) {
          const tt = St.root,
            rt = this.$items.get(Bt);
          return void 0 !== tt && mr(this, tt, this[Lt], Bt), void 0 !== rt?.[it] && tt?.remove(rt[it]), this.deletedItems[Bt] = rt, this.$items.delete(Bt)
        }
        return this.deletedItems[Bt] = St.delete(Bt), this.$items.delete(Bt)
      }
      clear() {
        const tt = this[it];
        tt.discard(), this.$items.clear(), tt.operation(St.CLEAR)
      } [Zt]() {
        const tt = this[it];
        if (tt.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((tt => tt?.[Zt]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, tt.recycle(), this[Lt] = void 0
      }
      has(tt) {
        const rt = this.$items.values();
        let Bt, kt = !1;
        for (;
          (Bt = rt.next()) && !Bt.done;)
          if (tt === Bt.value) {
            kt = !0;
            break
          } return kt
      }
      forEach(tt) {
        this.$items.forEach(((rt, Bt, kt) => tt(rt, Bt, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[it].pause()
      }
      resumeTracking() {
        this[it].resume()
      }
      untracked(tt) {
        return this[it].untracked(tt)
      }
      get isTrackingPaused() {
        return this[it].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(tt, rt) {}
      getIndex(tt) {
        return tt
      } [nt](tt) {
        return this.$items.get(tt)
      } [Ut](tt) {
        this.$items.delete(tt)
      } [Mt](tt, rt, Bt) {
        let kt = null;
        if (this.$items.forEach(((St, Nt) => {
            tt.has(Nt) ? Bt(St) : ((kt ??= []).push(Nt), rt(St, Nt))
          })), null !== kt)
          for (let St = 0; St < kt.length; St++) this[Ut](kt[St])
      } [Kt]() {
        for (const tt in this.deletedItems) delete this.deletedItems[tt]
      }
      _dropView(tt) {
        ar(this, tt)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach(((rt, Bt) => {
          tt.push("function" === typeof rt.toJSON ? rt.toJSON() : rt)
        })), tt
      }
      clone(tt) {
        let rt;
        return tt ? rt = Object.assign(new Lk, this) : (rt = new Lk, this.forEach((tt => {
          tt[it] ? rt.add(tt.clone()) : rt.add(tt)
        }))), rt
      }
    }
    hr("set", {
      constructor: Lk
    });
    class Yk {
      [it];
      [Lt];
      [Wt];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(tt) {
        (this._stream ??= Pr()).maxPerTick = tt
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(tt) {
        (this._stream ??= Pr()).priority = tt
      }
      static $isStream = !0;
      static[Dt] = VB;
      static[dt] = GB;
      static COLLECTION_KIND = HB;
      static[xt](tt, rt, Bt) {
        if (!Bt) return !0;
        const kt = tt[nt](rt);
        return void 0 !== kt && Bt.isVisible(kt[it])
      }
      static is(tt) {
        return tt && void 0 !== tt.stream
      }
      constructor() {
        Object.defineProperty(this, it, {
          value: new yB(this),
          enumerable: !1,
          writable: !0
        }), this[Wt] = void 0
      }
      static initializeForDecoder() {
        const tt = Object.create(Yk.prototype);
        return tt.$items = new Map, tt.$nextPosition = 0, tt._itemIndex = new Map, tt[Wt] = void 0, pB(tt), tt
      }
      add(tt) {
        if (this._itemIndex.has(tt)) return -1;
        const rt = this.$nextPosition++;
        this.$items.set(rt, tt), this._itemIndex.set(tt, rt);
        const Bt = this[it].root;
        return void 0 !== tt[it] && tt[it].setParent(this, Bt, rt), void 0 !== Bt && br(this, Bt, rt), rt
      }
      remove(tt) {
        const rt = this._itemIndex.get(tt);
        if (void 0 === rt) return !1;
        this._itemIndex.delete(tt), this.$items.delete(rt);
        const Bt = this[it].root;
        return void 0 !== Bt && (mr(this, Bt, this[Lt], rt), void 0 !== tt[it] && Bt.remove(tt[it])), !0
      }
      has(tt) {
        return this._itemIndex.has(tt)
      }
      clear() {
        const tt = this[it].root;
        if (void 0 !== tt) {
          ! function(tt, rt, Bt) {
            const kt = tt._stream;
            if (void 0 !== kt) {
              kt.broadcastPending.clear();
              for (const tt of kt.sentBroadcast) kt.broadcastDeletes.add(tt);
              kt.sentBroadcast.clear(), rt.forEachActiveView((tt => {
                kt.pendingByView.get(tt.id)?.clear();
                const rt = kt.sentByView.get(tt.id);
                if (void 0 !== rt && rt.size > 0) {
                  let kt = tt.changes.get(Bt);
                  void 0 === kt && (kt = new Map, tt.changes.set(Bt, kt));
                  for (const tt of rt) kt.set(tt, St.DELETE);
                  rt.clear()
                }
              }))
            }
          }(this, tt, this[Lt]);
          for (const rt of this.$items.values()) void 0 !== rt[it] && tt.remove(rt[it])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(tt) {
        for (const [rt, Bt] of this.$items) tt(Bt, rt, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(tt, rt) {}
      getIndex(tt) {
        return tt
      } [nt](tt) {
        return this.$items.get(tt)
      } [Ut](tt) {
        const rt = this.$items.get(tt);
        void 0 !== rt && (this._itemIndex.delete(rt), this.$items.delete(tt))
      } [Mt]() {} [Kt]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const tt = [];
        return this.forEach((rt => {
          tt.push("function" === typeof rt?.toJSON ? rt.toJSON() : rt)
        })), tt
      }
      clone(tt) {
        if (tt) {
          return Object.assign(new Yk, this)
        }
        const rt = new Yk;
        return rt.maxPerTick = this.maxPerTick, this.forEach((tt => {
          rt.add("function" === typeof tt?.clone ? tt.clone() : tt)
        })), rt
      }
      _dropView(tt) {
        ar(this, tt)
      }
      _unregister() {}
    }
    hr("stream", {
      constructor: Yk
    });
    class Dk {
      [wt] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(tt) {
        this._type = tt
      }
      default (tt) {
        return this._default = tt, this._hasDefault = !0, this
      }
      view(tt) {
        return this._view = tt ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const tt = this._type;
        if (tt && "object" === typeof tt && void 0 !== tt.array) throw new Error(jr);
        return this._stream = !0, this
      }
      priority(tt) {
        return this._streamPriority = tt, this
      }
      deprecated() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = tt, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function dk(tt) {
      return null != tt && !0 === tt[wt]
    }

    function xk(tt) {
      return () => new Dk(tt)
    }

    function nk(tt) {
      if (dk(tt)) {
        const rt = tt._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof rt?`use the type name instead: t.array("${rt}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return tt
    }

    function Uk(tt) {
      return new Dk({
        quantized: Cr(tt)
      })
    }
    const Mk = Object.freeze({
        string: xk("string"),
        number: xk("number"),
        boolean: xk("boolean"),
        int8: xk("int8"),
        uint8: xk("uint8"),
        int16: xk("int16"),
        uint16: xk("uint16"),
        int32: xk("int32"),
        uint32: xk("uint32"),
        int64: xk("int64"),
        uint64: xk("uint64"),
        float32: xk("float32"),
        float64: xk("float64"),
        bigint64: xk("bigint64"),
        biguint64: xk("biguint64"),
        ref: tt => new Dk(tt),
        array: tt => new Dk({
          array: nk(tt)
        }),
        map: tt => new Dk({
          map: nk(tt)
        }),
        set: tt => new Dk({
          set: nk(tt)
        }),
        collection: tt => new Dk({
          collection: nk(tt)
        }),
        stream: tt => {
          const rt = new Dk({
            stream: nk(tt)
          });
          return rt._stream = !0, rt
        },
        quantized: Uk,
        angle: tt => Uk({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: tt?.bits ?? 16
        })
      }),
      ik = -1;

    function Wk(tt) {
      return Ar.register(tt), tt
    }

    function fk() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ik;
      return function(rt, Bt) {
        const kt = vr.initialize(rt.constructor);
        vr.setTag(kt, Bt, tt)
      }
    }

    function Kk(tt, rt) {
      const Bt = vr.initialize(tt.constructor);
      vr.setUnreliable(Bt, rt)
    }

    function Zk(tt, rt) {
      const Bt = vr.initialize(tt.constructor);
      vr.setPatchOnly(Bt, rt)
    }

    function Xk(tt, rt) {
      const Bt = vr.initialize(tt.constructor);
      vr.setFullStateOnly(Bt, rt)
    }

    function Qk(tt, rt) {
      return function(Bt, kt) {
        const St = Bt.constructor;
        if (!tt) throw new Error(`${St.name}: @type() reference provided for "${kt}" is undefined. Make sure you don't have any circular dependencies.`);
        tt = zr(tt, `${St.name}.${kt}`), Ar.register(St);
        const Nt = Object.getPrototypeOf(St)[Symbol.metadata],
          gt = vr.initialize(St);
        let Lt = gt[kt];
        if (void 0 !== gt[Lt]) {
          if (gt[Lt].deprecated) return;
          if (void 0 !== gt[Lt].type) {
            const tt = new Error(`@colyseus/schema: Duplicate '${kt}' definition on '${St.name}'.\nCheck @type() annotation`);
            throw new Error(`${tt.message} ${tt.stack.split("\n")[4].trim()}`)
          }
        } else Lt = gt[Pt] ?? (Nt && Nt[Pt]) ?? -1, Lt++;
        if (rt && rt.manual) vr.addField(gt, Lt, kt, tt, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: rt,
            childType: Bt
          } = qr(tt);
          vr.addField(gt, Lt, kt, tt, hk(kt, Lt, Bt, rt))
        }
        gt[ht][kt] && Object.defineProperty(Bt, kt, gt[ht][kt]), ("string" === typeof tt || Vr(tt)) && (gt[jt] || Object.defineProperty(gt, jt, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), gt[jt][Lt] = "string" === typeof tt ? Br[tt] : Jr(tt.quantized))
      }
    }
    const wk = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function hk(tt, rt, Bt, kt) {
      let Nt;
      return Nt = kt ? function(tt, rt, Bt, kt) {
        const Nt = kt.constructor === kk,
          gt = kt.constructor === Nk;
        return function(tt) {
          const kt = this[Qt],
            Lt = kt[rt];
          if (tt !== Lt) {
            if (void 0 !== tt && null !== tt) {
              if (!Nt || tt instanceof kk)
                if (!gt || tt instanceof Nk) tt[Wt] = Bt;
                else {
                  const rt = new Nk;
                  if (rt[Wt] = Bt, tt instanceof Map) tt.forEach(((tt, Bt) => rt.set(Bt, tt)));
                  else
                    for (const Bt in tt) rt.set(Bt, tt[Bt]);
                  tt = rt
                }
              else {
                const rt = new kk;
                rt[Wt] = Bt, rt.push(...tt), tt = rt
              }
              const kt = this[it],
                Dt = this.constructor;
              void 0 !== Lt && null !== Lt && Lt[it] ? (kt.root?.remove(Lt[it]), Dt[Yt](kt, rt, St.DELETE_AND_ADD)) : Dt[Yt](kt, rt, St.ADD), tt[it]?.setParent(this, kt.root, rt)
            } else void 0 !== Lt && null !== Lt && this[it].delete(rt);
            kt[rt] = tt
          }
        }
      }(0, rt, Bt, kt) : "string" === typeof Bt ? function(tt, rt, Bt) {
        const kt = wk[Bt],
          Nt = "string" === Bt,
          gt = "boolean" === Bt;
        return function(Bt) {
          const Lt = this[Qt],
            Dt = Lt[rt];
          if (Bt !== Dt) {
            if (void 0 !== Bt && null !== Bt) {
              if (!gt && void 0 !== kt && typeof Bt !== kt && (!Nt || null !== Bt)) {
                const rt = Bt && Bt.constructor ? ` (${Bt.constructor.name})` : "";
                throw new EB(`a '${kt}' was expected, but '${JSON.stringify(Bt)}'${rt} was provided in ${this.constructor.name}#${tt}`)
              }
              this.constructor[Yt](this[it], rt, St.ADD)
            } else void 0 !== Dt && null !== Dt && this[it].delete(rt);
            Lt[rt] = Bt
          }
        }
      }(tt, rt, Bt) : Vr(Bt) ? function(tt, rt, Bt) {
        return function(kt) {
          const Nt = this[Qt],
            gt = Nt[rt];
          if (void 0 !== kt && null !== kt) {
            if ("number" !== typeof kt) throw new EB(`a 'number' was expected, but '${JSON.stringify(kt)}' was provided in ${this.constructor.name}#${tt}`);
            if ((kt = ur(Bt, Tr(Bt, kt))) === gt) return;
            this.constructor[Yt](this[it], rt, St.ADD)
          } else {
            if (kt === gt) return;
            void 0 !== gt && null !== gt && this[it].delete(rt)
          }
          Nt[rt] = kt
        }
      }(tt, rt, Bt.quantized) : function(tt, rt, Bt) {
        return function(kt) {
          const Nt = this[Qt],
            gt = Nt[rt];
          if (kt !== gt) {
            if (void 0 !== kt && null !== kt) {
              tk(kt, Bt, this, tt);
              const Nt = this[it],
                Lt = this.constructor;
              void 0 !== gt && null !== gt && gt[it] ? (Nt.root?.remove(gt[it]), Lt[Yt](Nt, rt, St.DELETE_AND_ADD)) : Lt[Yt](Nt, rt, St.ADD), kt[it]?.setParent(this, Nt.root, rt)
            } else void 0 !== gt && null !== gt && this[it].delete(rt);
            Nt[rt] = kt
          }
        }
      }(tt, rt, Bt), {
        get: function() {
          return this[Qt][rt]
        },
        set: Nt,
        enumerable: !0,
        configurable: !0
      }
    }

    function Ok() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(rt, Bt) {
        const kt = vr.initialize(rt.constructor);
        vr.setDeprecated(kt, Bt), tt && (kt[ht] ??= {}, kt[ht][Bt] = {
          get: function() {
            throw new Error(`${Bt} is deprecated.`)
          },
          set: function(tt) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(rt, Bt, kt[ht][Bt]))
      }
    }
    let jk = !1;

    function Pk(tt, rt, Bt) {
      jk || (jk = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let kt in rt) Qk(rt[kt], Bt)(tt.prototype, kt);
      return tt
    }

    function ck(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
      if (null == tt || "object" !== typeof tt) throw new Error(`schema(): first argument must be a fields object (got ${typeof tt}).`);
      const kt = {},
        St = {},
        Nt = {},
        gt = {},
        Lt = (tt, rt) => {
          if (rt.hasDefault)((tt, rt) => {
            "function" === typeof rt ? gt[tt] = rt : rt && "function" === typeof rt.clone ? gt[tt] = () => rt.clone() : Nt[tt] = rt
          })(tt, rt.default);
          else if (!rt.optional) {
            const Bt = function(tt) {
              if (tt && "object" === typeof tt) {
                if (void 0 !== tt.array) return () => new kk;
                if (void 0 !== tt.map) return () => new Nk;
                if (void 0 !== tt.set) return () => new Lk;
                if (void 0 !== tt.collection) return () => new gk;
                if (void 0 !== tt.stream) return () => new Yk
              } else if ("function" === typeof tt && mk.is(tt) && (!tt.prototype.initialize || 0 === tt.prototype.initialize.length)) return () => new tt
            }(rt.type);
            Bt && (gt[tt] = Bt)
          }
        },
        Yt = {},
        Dt = [],
        dt = [],
        xt = {},
        nt = [],
        Ut = [],
        Mt = {},
        it = [];
      for (const Qt in tt) {
        const Bt = tt[Qt],
          Nt = `schema(${rt?`'${rt}'`:""}): field '${Qt}'`;
        if (dk(Bt)) {
          const tt = Bt.toDefinition();
          if (tt.noSync) {
            if (void 0 !== tt.view || tt.unreliable || tt.patchOnly || tt.fullStateOnly || tt.stream) throw new Error(`${Nt} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Lt(Qt, tt);
            continue
          }
          if (tt.patchOnly && tt.fullStateOnly) throw new Error(`${Nt} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const rt = zr(tt.type, Nt);
          if ("function" === typeof rt && !mk.is(rt)) throw new Error(`${Nt} is a synced ref to non-Schema class '${rt.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          kt[Qt] = rt, void 0 !== tt.view && (Yt[Qt] = tt.view), tt.unreliable && Dt.push(Qt), tt.patchOnly && dt.push(Qt), tt.deprecated && (xt[Qt] = tt.deprecatedThrows), tt.fullStateOnly && nt.push(Qt), tt.stream && Ut.push(Qt), void 0 !== tt.streamPriority && (Mt[Qt] = tt.streamPriority), tt.optional && it.push(Qt), Lt(Qt, tt)
        } else {
          if ("function" !== typeof Bt) throw new Error(`${Nt} must be a t.* builder, Schema subclass, or method (got ${typeof Bt}).`);
          mk.is(Bt) ? (kt[Qt] = Bt, Bt.prototype.initialize && 0 !== Bt.prototype.initialize.length || (gt[Qt] = () => new Bt)) : St[Qt] = Bt
        }
      }
      const Wt = tt => {
          for (const rt in Nt) tt[rt] = Nt[rt];
          for (const rt in gt) tt[rt] = gt[rt]()
        },
        ft = () => {
          const tt = {};
          return Wt(tt), tt
        },
        Kt = "function" === typeof St.initialize,
        Zt = St.initialize ?? Bt._initialize,
        Xt = class extends Bt {
          constructor() {
            for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
            const St = rt[0];
            void 0 === St ? (super(), Wt(this)) : super(Object.assign(ft(), Kt ? (tt => {
              const rt = Object.keys(kt),
                Bt = {};
              for (const kt in tt) rt.includes(kt) || (Bt[kt] = tt[kt]);
              return Bt
            })(St) : St)), Zt && new.target === Xt && Zt.apply(this, rt)
          }
        };
      rt && Object.defineProperty(Xt, "name", {
        value: rt
      }), vr.setFields(Xt, kt), Xt._getDefaultValues = ft, Xt._initialize = Zt, Object.assign(Xt.prototype, St);
      for (const Qt in Yt) fk(Yt[Qt])(Xt.prototype, Qt);
      for (const Qt of Dt) Kk(Xt.prototype, Qt);
      for (const Qt of dt) Zk(Xt.prototype, Qt);
      for (const Qt in xt) Ok(xt[Qt])(Xt.prototype, Qt);
      if (nt.length > 0 || Ut.length > 0) {
        const tt = Xt[Symbol.metadata];
        for (const rt of nt) vr.setFullStateOnly(tt, rt);
        for (const rt of Ut) vr.setStream(tt, rt);
        for (const rt in Mt) vr.setStreamPriority(tt, rt, Mt[rt])
      }
      if (it.length > 0) {
        const tt = Xt[Symbol.metadata];
        for (const rt of it) tt[tt[rt]].optional = !0
      }
      return Xt.extend = (tt, rt) => ck(tt, rt, Xt), Xt
    }

    function bk(tt) {
      const rt = tt[it].root,
        Bt = {
          ops: {},
          refs: []
        };
      let kt = rt.changes.next;
      for (; kt;) {
        const tt = kt.changeTree;
        void 0 !== tt ? (Bt.refs.push(`refId#${tt.ref[Lt]}`), tt.forEach(((tt, rt) => {
          if (tt < 0 || !rt) return;
          const kt = St[rt];
          Bt.ops[kt] || (Bt.ops[kt] = 0), Bt.ops[kt]++
        })), kt = kt.next) : kt = kt.next
      }
      return Bt
    }
    class mk {
      static[Dt] = sB;
      static[dt] = IB;
      [Lt];
      [Qt];
      static initialize(tt) {
        Object.defineProperty(tt, it, {
          value: new yB(tt),
          enumerable: !1,
          writable: !0
        }), tt[Qt] = []
      }
      static initializeForDecoder() {
        const tt = Object.create(this.prototype);
        return pB(tt), tt[Qt] = [], tt
      }
      static reset(tt) {
        const rt = tt?.[it];
        if (void 0 === rt || "function" !== typeof rt.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== rt.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${tt.constructor.name}) with multiple parents.`);
        tt[Zt]()
      } [Zt]() {
        const tt = this.constructor[Symbol.metadata],
          rt = tt?.[ct] ?? [],
          Bt = this[Qt];
        for (let kt = 0; kt < rt.length; kt++) {
          const tt = Bt[rt[kt]];
          tt?.[Zt]?.()
        }
        this[it].recycle(), this[Lt] = void 0
      }
      static is(tt) {
        const rt = tt[Symbol.metadata];
        return "object" === typeof rt && null !== rt
      }
      static isSchema(tt) {
        return "function" === typeof tt?.assign
      }
      static[Yt](tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : St.ADD;
        tt.change(rt, Bt)
      }
      static[xt](tt, rt, Bt) {
        const kt = tt.constructor[Symbol.metadata],
          St = kt[rt]?.tag;
        return void 0 === Bt ? void 0 === St : void 0 === St || (St === ik ? Bt.isChangeTreeVisible(tt[it]) : Bt.hasTagOnTree(tt[it], St))
      }
      constructor(tt) {
        mk.initialize(this), tt && mk.assignProps(this, tt)
      }
      assign(tt) {
        return mk.assignProps(this, tt), this
      }
      static assignProps(tt, rt) {
        const Bt = tt.constructor[Symbol.metadata];
        if (Bt && void 0 !== Bt[Pt])
          for (let St = 0; St <= Bt[Pt]; St++) {
            const kt = Bt[St];
            if (!kt) continue;
            const Nt = rt[kt.name];
            void 0 !== Nt && (tt[kt.name] = Nt)
          }
        const kt = Object.keys(rt);
        for (let St = 0; St < kt.length; St++) {
          const Nt = kt[St];
          Bt && void 0 !== Bt[Nt] || (tt[Nt] = rt[Nt])
        }
      }
      restore(tt) {
        const rt = this.constructor[Symbol.metadata];
        for (const Bt in rt) {
          const kt = rt[Bt],
            St = kt.name,
            Nt = kt.type,
            gt = tt[St];
          if (void 0 !== gt && null !== gt)
            if ("string" === typeof Nt) this[St] = gt;
            else if (mk.is(Nt)) {
            const tt = new Nt;
            tt.restore(gt), this[St] = tt
          } else if ("object" === typeof Nt) {
            const tt = Object.keys(Nt)[0],
              rt = Nt[tt];
            if ("map" === tt) {
              const tt = this[St];
              for (const Bt in gt)
                if (mk.is(rt)) {
                  const kt = new rt;
                  kt.restore(gt[Bt]), tt.set(Bt, kt)
                } else tt.set(Bt, gt[Bt])
            } else if ("array" === tt) {
              const tt = this[St];
              for (let Bt = 0; Bt < gt.length; Bt++)
                if (mk.is(rt)) {
                  const kt = new rt;
                  kt.restore(gt[Bt]), tt.push(kt)
                } else tt.push(gt[Bt])
            }
          }
        }
        return this
      }
      setDirty(tt, rt) {
        const Bt = this.constructor[Symbol.metadata];
        this[it].change(Bt[Bt[tt]].index, rt)
      }
      pauseTracking() {
        this[it].pause()
      }
      resumeTracking() {
        this[it].resume()
      }
      untracked(tt) {
        return this[it].untracked(tt)
      }
      get isTrackingPaused() {
        return this[it].paused
      }
      clone() {
        const tt = Object.create(this.constructor.prototype);
        mk.initialize(tt);
        const rt = this.constructor[Symbol.metadata];
        for (const Bt in rt) {
          const kt = rt[Bt].name;
          "object" === typeof this[kt] && "function" === typeof this[kt]?.clone ? tt[kt] = this[kt].clone() : tt[kt] = this[kt]
        }
        return tt
      }
      toJSON() {
        const tt = {},
          rt = this.constructor[Symbol.metadata];
        for (const Bt in rt) {
          const kt = rt[Bt],
            St = kt.name;
          kt.deprecated || null === this[St] || "undefined" === typeof this[St] || (tt[St] = "function" === typeof this[St].toJSON ? this[St].toJSON() : this[St])
        }
        return tt
      }
      discardAllChanges() {
        this[it].discardAll()
      } [nt](tt) {
        return this[this.constructor[Symbol.metadata][tt].name]
      } [Ut](tt) {
        this[this.constructor[Symbol.metadata][tt].name] = void 0
      }
      static debugRefIds(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kt = arguments.length > 3 ? arguments[3] : void 0,
          St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Nt = rt ? ` - ${JSON.stringify(tt.toJSON())}` : "",
          gt = tt[it],
          Yt = tt[Lt],
          Dt = kt ? kt.root.refCount[Yt] : gt.refCount,
          dt = Dt > 1 ? ` [\xd7${Dt}]` : "";
        let xt = `${function(tt){return new Array(tt).fill(0).map(((rt,Bt)=>Bt===tt-1?"\u2514\u2500 ":"   ")).join("")}(Bt)}${St}${tt.constructor.name} (refId: ${Yt})${dt}${Nt}\n`;
        return gt.forEachChild(((St, Nt) => {
          let gt = Nt;
          "number" === typeof Nt && tt.$indexes && (gt = tt.$indexes.get(Nt) ?? Nt);
          const Lt = void 0 !== tt.forEach && void 0 !== gt ? `["${gt}"]: ` : "";
          xt += this.debugRefIds(St.ref, rt, Bt + 1, kt, Lt)
        })), xt
      }
      static debugRefIdEncodingOrder(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Bt = [],
          kt = tt[it];
        if ("changes" === rt) {
          let tt = kt.root.changes?.next;
          for (; tt;) tt.changeTree && Bt.push(tt.changeTree.ref[Lt]), tt = tt.next;
          return Bt
        }
        const St = "allFilteredChanges" === rt,
          Nt = new Set,
          gt = tt => {
            Nt.has(tt) || (Nt.add(tt), tt.isFiltered === St && Bt.push(tt.ref[Lt]), tt.forEachChild(((tt, rt) => gt(tt))))
          };
        return gt(kt), Bt
      }
      static debugRefIdsFromDecoder(tt) {
        return this.debugRefIds(tt.state, !1, 0, tt)
      }
      static debugChanges(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Bt = tt[it],
          kt = rt ? "allChanges" : "changes";
        let Nt = `${tt.constructor.name} (${tt[Lt]}) -> .${kt}:\n`;
        return rt ? Bt.forEachLive((tt => {
          Nt += `- [${tt}]: ADD (${JSON.stringify(Bt.getValue(Number(tt),!0))})\n`
        })) : Bt.forEach(((tt, rt) => {
          tt < 0 || !rt || (Nt += `- [${tt}]: ${St[rt]} (${JSON.stringify(Bt.getValue(Number(tt),!1))})\n`)
        })), Nt
      }
    }
    Nt(mk);
    const yk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Fk {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const tt = {};
        for (const rt in this.changeTrees) tt[rt] = this.changeTrees[rt].refCount;
        return tt
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(tt) {
        this.types.hasFilters && (tt.flags & bB || (tt.flags |= bB, this.pendingFilterRefresh.push(tt)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(tt) {
        this._freeViewIds.push(tt)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(tt) {
        this.activeViews.set(tt.id, new WeakRef(tt))
      }
      unregisterView(tt) {
        this.activeViews.delete(tt.id);
        const rt = tt.id;
        for (const Bt of this.streamTrees) Bt._dropView(rt)
      }
      forEachActiveView(tt) {
        for (const [rt, Bt] of this.activeViews) {
          const kt = Bt.deref();
          if (void 0 !== kt) tt(kt);
          else {
            this.activeViews.delete(rt);
            for (const tt of this.streamTrees) tt._dropView(rt)
          }
        }
      }
      registerStream(tt) {
        this.streamTrees.add(tt)
      }
      unregisterStream(tt) {
        this.streamTrees.delete(tt)
      }
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = tt, this.nextUniqueId = rt
      }
      add(tt) {
        const rt = tt.ref;
        void 0 === rt[Lt] && (yk.value = this.nextUniqueId++, Object.defineProperty(rt, Lt, yk));
        const Bt = rt[Lt],
          kt = void 0 === this.changeTrees[Bt];
        kt && (this.changeTrees[Bt] = tt), tt.needsRestage && (tt.needsRestage = !1, tt.forEachLiveWithCtx(tt, kB));
        const St = kt ? 0 : tt.refCount;
        return tt.refCount = St + 1, St > 0 && this.enqueueFilterRefresh(tt), kt
      }
      remove(tt) {
        const rt = tt.refCount - 1;
        if (rt <= 0) {
          if (tt.root = void 0, delete this.changeTrees[tt.ref[Lt]], tt.isStreamCollection) {
            const rt = tt.ref;
            rt._unregister?.(), this.unregisterStream(rt)
          }
          this.removeFromQueue(tt), this.removeFromUnreliableQueue(tt), tt.refCount = 0, tt.needsRestage = !0, tt.forEachChild(((rt, Bt) => {
            rt.removeParent(tt.ref) && (void 0 === rt.parentRef || rt.refCount > 0 ? this.remove(rt) : this.moveNextToParent(rt))
          }))
        } else tt.refCount = rt, this.enqueueFilterRefresh(tt), this.recursivelyMoveNextToParent(tt);
        return rt
      }
      recursivelyMoveNextToParent(tt) {
        this.moveNextToParent(tt), tt.forEachChild(((tt, rt) => this.recursivelyMoveNextToParent(tt)))
      }
      moveNextToParent(tt) {
        tt.changesNode && this._moveNextToParentInList(this.changes, tt, tt.changesNode, "changesNode"), tt.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, tt, tt.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(tt, rt, Bt, kt) {
        const St = rt.parent;
        if (!St || !St[it]) return;
        const Nt = St[it][kt];
        Nt && Nt !== Bt && (Bt.position > Nt.position || (Bt.prev ? Bt.prev.next = Bt.next : tt.next = Bt.next, Bt.next ? Bt.next.prev = Bt.prev : tt.tail = Bt.prev, Bt.prev = tt.tail, Bt.next = void 0, tt.tail.next = Bt, tt.tail = Bt, Bt.position = tt.nextPosition++))
      }
      enqueueChangeTree(tt) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.changesNode) || (tt.changesNode = this._appendToList(this.changes, tt))
      }
      enqueueUnreliable(tt) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.unreliableChangesNode) || (tt.unreliableChangesNode = this._appendToList(this.unreliableChanges, tt))
      }
      _appendToList(tt, rt) {
        const Bt = this._nodePool;
        let kt;
        return Bt.length > 0 ? (kt = Bt.pop(), kt.changeTree = rt, kt.next = void 0, kt.prev = void 0) : kt = {
          changeTree: rt,
          next: void 0,
          prev: void 0,
          position: 0
        }, tt.next ? (kt.prev = tt.tail, tt.tail.next = kt, tt.tail = kt) : (tt.nextPosition = 0, tt.next = kt, tt.tail = kt), kt.position = tt.nextPosition++, kt
      }
      releaseNode(tt) {
        tt.changeTree = void 0, tt.prev = void 0, tt.next = void 0, this._nodePool.push(tt)
      }
      removeFromQueue(tt) {
        return this._removeNode(this.changes, tt, tt.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(tt) {
        return this._removeNode(this.unreliableChanges, tt, tt.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(tt, rt, Bt, kt) {
        return !(!Bt || Bt.changeTree !== rt) && (Bt.prev ? Bt.prev.next = Bt.next : tt.next = Bt.next, Bt.next ? Bt.next.prev = Bt.prev : tt.tail = Bt.prev, rt[kt] = void 0, this.releaseNode(Bt), !0)
      }
    }

    function pk(tt, rt) {
      if (-1 === rt || rt >= tt.length) return !1;
      const Bt = tt.length - 1;
      for (let kt = rt; kt < Bt; kt++) tt[kt] = tt[kt + 1];
      return tt.length = Bt, !0
    }

    function ak(tt, rt, Bt) {
      const kt = ~Bt,
        St = tt.changeTrees;
      for (const Nt in St) {
        const tt = St[Nt],
          Bt = tt.visibleViews;
        void 0 !== Bt && rt < Bt.length && (Bt[rt] &= kt);
        const gt = tt.subscribedViews;
        void 0 !== gt && rt < gt.length && (gt[rt] &= kt);
        const Lt = tt.tagViews;
        void 0 !== Lt && Lt.forEach((tt => {
          rt < tt.length && (tt[rt] &= kt)
        }))
      }
    }
    const sk = new FinalizationRegistry((tt => {
      let {
        root: rt,
        id: Bt,
        slot: kt,
        bit: St
      } = tt;
      ak(rt, kt, St), rt.activeViews.delete(Bt);
      for (const Nt of rt.streamTrees) Nt._dropView(Bt);
      rt.releaseViewId(Bt)
    }));

    function Ck(tt) {
      if (void 0 === tt) return "undefined";
      if (null === tt) return "null";
      const rt = typeof tt;
      return "string" === rt ? JSON.stringify(tt.length > 30 ? `${tt.slice(0,30)}\u2026` : tt) : "object" !== rt && "function" !== rt ? `${rt} ${String(tt)}` : Array.isArray(tt) ? `Array(${tt.length})` : tt.constructor?.name ?? "Object"
    }
    class Vk {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = tt, tt && (this.items = [])
      }
      _bindRoot(tt) {
        void 0 === this._root && (this._root = tt, this.id = tt.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), tt.registerView(this), sk.register(this, {
          root: tt,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), ak(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), sk.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(tt) {
        const rt = tt.visibleViews,
          Bt = this._slot;
        return void 0 !== rt && Bt < rt.length && 0 !== (rt[Bt] & this._bit)
      }
      markVisible(tt) {
        const rt = this._slot;
        let Bt = tt.visibleViews;
        for (void 0 === Bt && (Bt = tt.visibleViews = []); Bt.length <= rt;) Bt.push(0);
        Bt[rt] |= this._bit
      }
      unmarkVisible(tt) {
        const rt = tt.visibleViews;
        if (void 0 === rt) return;
        const Bt = this._slot;
        Bt < rt.length && (rt[Bt] &= ~this._bit)
      }
      isSubscribed(tt) {
        const rt = tt.subscribedViews,
          Bt = this._slot;
        return void 0 !== rt && Bt < rt.length && 0 !== (rt[Bt] & this._bit)
      }
      _setSubscribed(tt) {
        const rt = this._slot;
        let Bt = tt.subscribedViews;
        for (void 0 === Bt && (Bt = tt.subscribedViews = []); Bt.length <= rt;) Bt.push(0);
        Bt[rt] |= this._bit
      }
      _clearSubscribed(tt) {
        const rt = tt.subscribedViews;
        if (void 0 === rt) return;
        const Bt = this._slot;
        Bt < rt.length && (rt[Bt] &= ~this._bit)
      }
      hasTagOnTree(tt, rt) {
        const Bt = tt.tagViews;
        if (void 0 === Bt) return !1;
        const kt = this._slot,
          St = this._bit;
        for (let Nt = rt; 0 !== Nt; Nt &= Nt - 1) {
          const tt = Bt.get(Nt & -Nt);
          if (void 0 !== tt && kt < tt.length && 0 !== (tt[kt] & St)) return !0
        }
        return !1
      }
      addTag(tt, rt) {
        if (rt === ik) return;
        let Bt = tt.tagViews;
        void 0 === Bt && (Bt = tt.tagViews = new Map);
        const kt = this._slot,
          St = this._bit;
        for (let Nt = rt; Nt > 0; Nt &= Nt - 1) {
          const tt = Nt & -Nt;
          let rt = Bt.get(tt);
          for (void 0 === rt && (rt = [], Bt.set(tt, rt)); rt.length <= kt;) rt.push(0);
          rt[kt] |= St
        }
      }
      removeTag(tt, rt) {
        if (rt === ik) return;
        const Bt = tt.tagViews;
        if (void 0 === Bt) return;
        const kt = this._slot,
          St = ~this._bit;
        for (let Nt = rt; Nt > 0; Nt &= Nt - 1) {
          const tt = Bt.get(Nt & -Nt);
          void 0 !== tt && kt < tt.length && (tt[kt] &= St)
        }
      }
      removeAllTagsOnTree(tt) {
        const rt = tt.tagViews;
        if (void 0 === rt) return;
        const Bt = this._slot,
          kt = ~this._bit;
        rt.forEach((tt => {
          Bt < tt.length && (tt[Bt] &= kt)
        }))
      }
      add(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik,
          Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(tt, rt, Bt, !1)
      }
      _addImmediate(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik;
        this._add(tt, rt, !0, !0)
      }
      _add(tt, rt, Bt, kt) {
        const Nt = tt?.[it];
        if (!Nt) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Ck(tt)}`), !1;
        const gt = Nt.parent;
        if (!gt && 0 !== tt[Lt]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Nt.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Nt.root && this._bindRoot(Nt.root);
        const Yt = gt?.[it];
        if (!kt && Yt?.isStreamCollection) return pr(gt, this.id, Nt.parentIndex), !0;
        const Dt = tt.constructor[Symbol.metadata],
          dt = this.isVisible(Nt);
        if (!this.iterable || !Bt || dt && -1 !== this.items.indexOf(tt) || this.items.push(tt), this.markVisible(Nt), Bt && gt && this.addParentOf(Nt, rt), !kt && Nt.isStreamCollection) return !0;
        if (rt === ik && Nt.isNew) return this._markSubtreeVisible(Nt, rt), !1;
        let xt = this.changes.get(tt[Lt]);
        void 0 === xt && (xt = new Map, this.changes.set(tt[Lt], xt));
        let nt = !1;
        const Ut = Nt.encDescriptor.tags;
        if (Nt.forEachChild(((tt, Bt) => {
            const kt = Ut[Bt];
            if (void 0 !== kt) {
              if (!(kt === ik || rt !== ik && 0 !== (kt & rt))) return
            }
            this.add(tt.ref, rt, !1) && (nt = !0)
          })), rt !== ik) {
          this.addTag(Nt, rt);
          const tt = Dt?.[mt];
          if (void 0 !== tt)
            for (let Bt = rt; Bt > 0; Bt &= Bt - 1) tt[Bt & -Bt]?.forEach((tt => {
              Nt.getChange(tt) !== St.DELETE && xt.set(tt, St.ADD)
            }))
        }
        if ((rt === ik || !dt) && (!Nt.isNew || nt))
          if (Nt.isArray && "string" !== typeof Nt.refTarget[Wt]) Nt.refTarget.items.length > 0 && (xt.set(-1, St.ADD), nt = !0);
          else {
            const tt = Nt.encDescriptor.tags;
            Nt.forEachLive((Bt => {
              const kt = tt[Bt];
              (void 0 === kt || kt === ik || rt !== ik && 0 !== (kt & rt)) && (xt.set(Bt, St.ADD), nt = !0)
            }))
          } return nt
      }
      _markSubtreeVisible(tt, rt) {
        const Bt = tt.encDescriptor.tags;
        tt.forEachChild(((tt, kt) => {
          const St = Bt[kt];
          if (void 0 !== St) {
            if (!(St === ik || rt !== ik && 0 !== (St & rt))) return
          }
          tt.isNew ? (this.markVisible(tt), this._markSubtreeVisible(tt, rt)) : this._add(tt.ref, rt, !1, !1)
        }))
      }
      addParentOf(tt, rt) {
        const Bt = tt.parent[it],
          kt = tt.parentIndex;
        this.isVisible(Bt) || this.markVisible(Bt);
        const Nt = Bt.parent?.[it];
        if (Nt && this.addParentOf(Bt, rt), Bt.hasFilteredFields && Bt.getChange(kt) !== St.DELETE) {
          let Nt = this.changes.get(Bt.ref[Lt]);
          void 0 === Nt && (Nt = new Map, this.changes.set(Bt.ref[Lt], Nt));
          const gt = Bt.encDescriptor.tags[kt];
          void 0 !== gt && gt !== ik && 0 !== (gt & rt) && this.addTag(Bt, rt), Nt.set(Bt.isArray ? tt : kt, St.ADD)
        }
      }
      _touchAncestorsOf(tt) {
        let rt = tt.parent?.[it];
        if (void 0 === rt) return;
        const Bt = [];
        for (; void 0 !== rt;) {
          if (rt.hasFilteredFields) {
            const tt = rt.ref[Lt];
            if (this.changes.has(tt)) break;
            Bt.push(rt)
          }
          rt = rt.parent?.[it]
        }
        for (let kt = Bt.length - 1; kt >= 0; kt--) this.changes.set(Bt[kt].ref[Lt], new Map)
      }
      remove(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik,
          Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = tt?.[it];
        if (!kt) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Ck(tt)}`), this;
        const Nt = kt.parent?.[it];
        if (Nt?.isStreamCollection) return this.unmarkVisible(kt), this.iterable && !Bt && pk(this.items, this.items.indexOf(tt)),
          function(tt, rt, Bt, kt, Nt) {
            const gt = tt._stream;
            if (void 0 === gt) return !1;
            const Lt = gt.pendingByView.get(rt);
            if (Lt?.has(kt)) return Lt.delete(kt), !1;
            const Yt = gt.sentByView.get(rt);
            if (Yt?.has(kt)) {
              Yt.delete(kt);
              let tt = Nt.get(Bt);
              return void 0 === tt && (tt = new Map, Nt.set(Bt, tt)), tt.set(kt, St.DELETE), !0
            }
          }(kt.parent, this.id, kt.parent[Lt], kt.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(kt), this;
        if (kt.isStreamCollection) {
          this.unmarkVisible(kt), this.iterable && !Bt && pk(this.items, this.items.indexOf(tt));
          const rt = kt.ref,
            Nt = rt._stream;
          if (void 0 !== Nt) {
            Nt.pendingByView.get(this.id)?.clear();
            const tt = Nt.sentByView.get(this.id);
            if (void 0 !== tt && tt.size > 0) {
              const Bt = rt[Lt];
              let kt = this.changes.get(Bt);
              void 0 === kt && (kt = new Map, this.changes.set(Bt, kt));
              for (const rt of tt) kt.set(rt, St.DELETE);
              tt.clear()
            }
          }
          return this
        }
        this.unmarkVisible(kt), this.iterable && !Bt && pk(this.items, this.items.indexOf(tt));
        const gt = kt.ref,
          Yt = gt.constructor[Symbol.metadata],
          Dt = gt[Lt];
        this._touchAncestorsOf(kt);
        let dt = this.changes.get(Dt);
        if (void 0 === dt && (dt = new Map, this.changes.set(Dt, dt)), rt === ik) {
          const tt = kt.parent;
          if (tt && !vr.isValidInstance(tt) && kt.isFiltered) {
            const rt = Nt.isArray ? kt : kt.parentIndex,
              Bt = tt[Lt];
            let gt = this.changes.get(Bt);
            void 0 === gt ? (gt = new Map, this.changes.set(Bt, gt)) : gt.get(rt) === St.ADD && this._dropPendingEntries(kt), gt.set(rt, St.DELETE), this._recursiveDeleteVisibleChangeTree(kt)
          } else Yt?.[bt]?.forEach((tt => this._removeViewField(kt, dt, tt)))
        } else {
          const tt = Yt?.[mt];
          if (void 0 !== tt)
            for (let Bt = rt; Bt > 0; Bt &= Bt - 1) tt[Bt & -Bt]?.forEach((tt => this._removeViewField(kt, dt, tt)))
        }
        return void 0 === rt ? this.removeAllTagsOnTree(kt) : this.removeTag(kt, rt), this
      }
      has(tt) {
        return this.isVisible(tt[it])
      }
      hasTag(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik;
        return this.hasTagOnTree(tt[it], rt)
      }
      subscribe(tt, rt) {
        const Bt = tt?.[it];
        if (!Bt) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Ck(tt)}`), this;
        if (void 0 === this._root && void 0 !== Bt.root && this._bindRoot(Bt.root), void 0 !== rt)
          if (Bt.isStreamCollection) {
            const Bt = cr(tt);
            null === rt ? Bt.priorityByView?.delete(this.id) : (Bt.priorityByView ??= new Map).set(this.id, rt)
          } else {
            const rt = tt?.constructor?.name ?? "collection",
              kt = Bt.parent;
            if (void 0 === kt) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${rt} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const tt = kt?.constructor?.[Symbol.metadata]?.[Bt.parentIndex]?.name,
                St = tt ? `${kt.constructor.name}#${tt}` : rt;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${St} is a ${rt}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Bt)) return this;
        const kt = void 0 !== Bt.parent && !this.isVisible(Bt);
        if (kt ? (this.addParentOf(Bt, ik), this._add(tt, ik, !1, !1)) : this.markVisible(Bt), this._setSubscribed(Bt), Bt.isStreamCollection) {
          const rt = tt;
          Bt.forEachChild(((tt, Bt) => {
            pr(rt, this.id, Bt)
          }))
        } else kt || Bt.forEachChild((tt => {
          this.markVisible(tt)
        }));
        return this
      }
      unsubscribe(tt) {
        const rt = tt?.[it];
        if (!rt) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Ck(tt)}`), this;
        if (!this.isSubscribed(rt)) return this;
        this._clearSubscribed(rt);
        const Bt = rt.ref[Lt];
        if (rt.isStreamCollection) {
          const rt = tt._stream;
          if (void 0 !== rt) {
            rt.pendingByView.get(this.id)?.clear();
            const tt = rt.sentByView.get(this.id);
            if (void 0 !== tt && tt.size > 0) {
              let rt = this.changes.get(Bt);
              void 0 === rt && (rt = new Map, this.changes.set(Bt, rt));
              for (const Bt of tt) rt.set(Bt, St.DELETE);
              tt.clear()
            }
          }
        } else {
          const tt = rt.isArray;
          let kt = this.changes.get(Bt);
          rt.forEachChild(((rt, Nt) => {
            void 0 === kt && (kt = new Map, this.changes.set(Bt, kt)), kt.set(tt ? rt : Nt, St.DELETE), this.unmarkVisible(rt)
          }))
        }
        return this.unmarkVisible(rt), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let tt = 0, rt = this.items.length; tt < rt; tt++) this.remove(this.items[tt], ik, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(tt) {
        let rt = this.isVisible(tt);
        if (!rt && tt.isVisibilitySharedWithParent)
          if (this.isVisible(tt.parent[it])) this.markVisible(tt), rt = !0;
          else
            for (let Bt = tt.extraParents; void 0 !== Bt; Bt = Bt.next) {
              const kt = Bt.ref[it];
              if (kt.isFiltered && this.isVisible(kt)) {
                this.markVisible(tt), rt = !0;
                break
              }
            }
        return rt
      }
      _recursiveDeleteVisibleChangeTree(tt) {
        tt.forEachChild((tt => {
          this.unmarkVisible(tt), this._recursiveDeleteVisibleChangeTree(tt)
        }))
      }
      _dropPendingEntries(tt) {
        this.changes.delete(tt.ref[Lt]), tt.forEachChild((tt => this._dropPendingEntries(tt)))
      }
      _removeViewField(tt, rt, Bt) {
        const kt = rt.get(Bt) === St.ADD;
        rt.set(Bt, St.DELETE);
        const Nt = tt.ref[tt.encDescriptor.names[Bt]],
          gt = Nt?.[it];
        gt && (this.unmarkVisible(gt), this._recursiveDeleteVisibleChangeTree(gt), kt && this._dropPendingEntries(gt))
      }
    }

    function Tk(tt) {
      tt.structSwitchEmitted || (tt.shouldEmitSwitch && (tt.buffer[tt.it.offset++] = 255, Br.number(tt.buffer, tt.ref[Lt], tt.it)), tt.structSwitchEmitted = !0)
    }

    function uk(tt, rt) {
      qk(tt, rt, St.ADD)
    }

    function Jk(tt, rt) {
      if (rt._fullSyncGen === tt.gen) return;
      rt._fullSyncGen = tt.gen;
      if (!tt.hasView || tt.view.isChangeTreeVisible(rt)) {
        const Bt = rt.encDescriptor;
        tt.changeTree = rt, tt.ref = rt.ref, tt.encoder = Bt.encoder, tt.filter = Bt.filter, tt.metadata = Bt.metadata, tt.treeIsFiltered = rt.isFiltered, tt.isSchema = Bt.isSchema, tt.filterBitmask = Bt.filterBitmask, tt.tags = Bt.tags, tt.structSwitchEmitted = !1, tt.shouldEmitSwitch = tt.hasView || tt.it.offset > tt.initialOffset || rt !== tt.rootChangeTree, rt.isArray && rt.collDirty.size > 0 && (rt.flags |= 512), NB(rt, tt, uk)
      }
      KB(rt, tt, Ak)
    }

    function Ak(tt, rt, Bt) {
      Jk(tt, rt)
    }

    function qk(tt, rt, Bt) {
      if (rt < 0) {
        if (tt.treeIsFiltered !== tt.emitFiltered) return;
        return Tk(tt), void(tt.buffer[tt.it.offset++] = 255 & Math.abs(rt))
      }
      if ((tt.isSchema ? tt.treeIsFiltered || (rt < 32 ? 0 !== (tt.filterBitmask & 1 << rt) : void 0 !== tt.tags[rt]) : tt.treeIsFiltered) !== tt.emitFiltered) return;
      const kt = tt.isEncodeAll ? St.ADD : Bt;
      void 0 !== kt && (void 0 === tt.filter || tt.filter(tt.ref, rt, tt.view)) && (Tk(tt), tt.encoder(tt.self, tt.buffer, tt.changeTree, rt, kt, tt.it, tt.isEncodeAll, tt.hasView, tt.metadata))
    }

    function zk(tt, rt) {
      const Bt = new Uint8Array(tt.length + rt.length);
      return Bt.set(tt, 0), Bt.set(rt, tt.length), Bt
    }
    class lk {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(lk.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(tt, rt) {
        this.context = Ar.cache(tt.constructor), this.root = rt ?? new Fk(this.context), this.setState(tt)
      }
      setState(tt) {
        this.state = tt, this.state[it].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          rt = arguments.length > 1 ? arguments[1] : void 0,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.offset;
        return this._encodeChannel(tt, rt, Bt, kt, !1)
      }
      encodeUnreliable() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          rt = arguments.length > 1 ? arguments[1] : void 0,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.offset;
        return this._encodeChannel(tt, rt, Bt, kt, !0)
      }
      _encodeChannel(tt, rt, Bt, kt, St) {
        this.root.pendingFilterRefresh.length > 0 && LB(this.root);
        const Nt = void 0 !== rt,
          gt = this.state[it],
          Lt = this._encodeCtx;
        Lt.self = this, Lt.buffer = Bt, Lt.it = tt, Lt.view = rt, Lt.isEncodeAll = !1, Lt.hasView = Nt, Lt.emitFiltered = Nt;
        let Yt = St ? this.root.unreliableChanges : this.root.changes;
        for (; Yt = Yt.next;) {
          const Bt = Yt.changeTree;
          if (Nt && !rt.isChangeTreeVisible(Bt)) continue;
          const Dt = St ? Bt.unreliableRecorder : Bt;
          if (!Dt || !Dt.has()) continue;
          const dt = Bt.encDescriptor;
          Lt.changeTree = Bt, Lt.ref = Bt.ref, Lt.encoder = dt.encoder, Lt.filter = dt.filter, Lt.metadata = dt.metadata, Lt.treeIsFiltered = Bt.isFiltered, Lt.isSchema = dt.isSchema, Lt.filterBitmask = dt.filterBitmask, Lt.tags = dt.tags, Lt.structSwitchEmitted = !1, Lt.isRootTree = Bt === gt, Lt.shouldEmitSwitch = Nt || tt.offset > kt || !Lt.isRootTree, Dt.forEachWithCtx(Lt, qk)
        }
        return St || Nt || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Bt, tt), tt.offset > Bt.byteLength ? (Bt = this._resizeBuffer(Bt, tt.offset), tt.offset = kt, this._encodeChannel(tt, rt, Bt, kt, St)) : Bt.subarray(0, tt.offset)
      }
      encodeFullSync(tt, rt, Bt, kt) {
        let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tt.offset;
        this.root.pendingFilterRefresh.length > 0 && LB(this.root);
        const Nt = void 0 !== kt,
          gt = this.state[it],
          Lt = this._encodeCtx;
        return Lt.self = this, Lt.buffer = rt, Lt.it = tt, Lt.view = kt, Lt.isEncodeAll = !0, Lt.hasView = Nt, Lt.emitFiltered = Bt, Lt.gen = ++this._fullSyncGen, Lt.initialOffset = St, Lt.rootChangeTree = gt, Jk(Lt, gt), tt.offset > rt.byteLength ? (rt = this._resizeBuffer(rt, tt.offset), tt.offset = St, this.encodeFullSync(tt, rt, Bt, kt, St)) : rt.subarray(0, tt.offset)
      }
      _resizeBuffer(tt, rt) {
        const Bt = Math.ceil(rt / lk.BUFFER_SIZE) * lk.BUFFER_SIZE,
          kt = new Uint8Array(Bt);
        return kt.set(tt), tt === this.sharedBuffer && (this.sharedBuffer = kt), kt
      }
      encodeAll() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(tt, rt, !1)
      }
      encodeAllView(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const St = Bt.offset;
        return kt = this.encodeFullSync(Bt, kt, !0, tt, St), zk(kt.subarray(0, rt), kt.subarray(St, Bt.offset))
      }
      ensureCapacity(tt, rt) {
        if (rt + lk.BUFFER_SIZE <= tt.byteLength) return tt;
        const Bt = Math.ceil((rt + lk.BUFFER_SIZE) / lk.BUFFER_SIZE) * lk.BUFFER_SIZE,
          kt = new Uint8Array(Bt);
        return kt.set(tt.subarray(0, rt)), tt === this.sharedBuffer && (this.sharedBuffer = kt), kt
      }
      encodeView(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Nt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const gt = Bt.offset;
        this._emitStreamPriority(tt);
        for (const Yt of tt.changes.keys()) {
          const rt = tt.changes.get(Yt),
            Nt = this.root.changeTrees[Yt];
          if (void 0 === Nt) {
            tt.changes.delete(Yt);
            continue
          }
          if (0 === rt.size) continue;
          const gt = Nt.encDescriptor,
            Dt = gt.encoder,
            dt = gt.metadata,
            xt = Nt.ref,
            Ut = Nt.refTarget;
          kt = this.ensureCapacity(kt, Bt.offset), kt[Bt.offset++] = 255, Br.number(kt, xt[Lt], Bt);
          for (const [Yt, Mt] of rt) {
            let rt;
            if (-1 === Yt) {
              const tt = Ut.tmpItems,
                rt = Ut.deletedIndexes;
              for (let gt = 0; gt < tt.length; gt++) void 0 !== tt[gt] && !0 !== rt[gt] && Dt(this, kt, Nt, gt, St.ADD, Bt, !1, !0, dt);
              continue
            }
            if ("number" === typeof Yt) rt = Yt;
            else {
              const Bt = Yt.indexInParent(xt);
              if (void 0 === Bt) continue;
              if (rt = Bt, Mt === St.ADD && Nt.getChange(rt) === St.DELETE) {
                tt.changes.delete(Yt.ref[Lt]);
                continue
              }
            }
            Dt(this, kt, Nt, rt, void 0 !== Ut[nt](rt) && Mt || St.DELETE, Bt, !1, !0, dt)
          }
        }
        return tt.changes.clear(), kt = this.encode(Bt, tt, kt), Nt ? zk(kt.subarray(0, rt), kt.subarray(gt, Bt.offset)) : kt.subarray(gt, Bt.offset)
      }
      encodeUnreliableView(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const St = Bt.offset;
        return kt = this.encodeUnreliable(Bt, tt, kt, St), zk(kt.subarray(0, rt), kt.subarray(St, Bt.offset))
      }
      _emitStreamBroadcast(tt, rt) {
        const Bt = this.root.streamTrees;
        for (const kt of Bt) {
          const Bt = kt,
            Nt = Bt[it],
            gt = Bt[Lt];
          if (void 0 === gt) continue;
          const Yt = Bt._stream,
            Dt = Yt.broadcastDeletes,
            dt = Yt.broadcastPending,
            xt = Yt.sentBroadcast,
            Ut = Dt.size > 0,
            Mt = dt.size > 0,
            Wt = Nt.encDescriptor,
            ft = Wt.encoder,
            Kt = Wt.metadata;
          if (Ut || Mt) {
            if (tt[rt.offset++] = 255, Br.number(tt, gt, rt), Ut) {
              for (const Bt of Dt) ft(this, tt, Nt, Bt, St.DELETE, rt, !1, !1, Kt);
              Dt.clear()
            }
            const kt = Yt.maxPerTick,
              Mt = [];
            let Wt = 0;
            const Zt = [];
            for (const gt of dt) {
              if (Wt >= kt) break;
              const Lt = Bt[nt](gt);
              void 0 !== Lt ? (ft(this, tt, Nt, gt, St.ADD, rt, !1, !1, Kt), xt.add(gt), Mt.push(Lt), Zt.push(gt), Wt++) : Zt.push(gt)
            }
            for (const tt of Zt) dt.delete(tt);
            for (const Bt of Mt) {
              const kt = Bt[it];
              if (void 0 === kt) continue;
              const Nt = Bt[Lt];
              if (void 0 === Nt) continue;
              tt[rt.offset++] = 255, Br.number(tt, Nt, rt);
              const gt = kt.encDescriptor,
                Yt = gt.encoder,
                Dt = gt.metadata;
              kt.forEachLive((Bt => {
                vr.hasUnreliableAtIndex(Dt, Bt) || Yt(this, tt, kt, Bt, St.ADD, rt, !1, !1, Dt)
              }))
            }
          }
          for (const kt of xt) {
            const St = Bt[nt](kt);
            if (void 0 === St) continue;
            const Nt = St[it];
            if (void 0 === Nt || !Nt.has()) continue;
            const gt = St[Lt];
            if (void 0 === gt) continue;
            tt[rt.offset++] = 255, Br.number(tt, gt, rt);
            const Yt = Nt.encDescriptor,
              Dt = Yt.encoder,
              dt = Yt.metadata;
            Nt.forEach(((Bt, kt) => {
              Bt < 0 || vr.hasUnreliableAtIndex(dt, Bt) || Dt(this, tt, Nt, Bt, kt, rt, !1, !1, dt)
            }))
          }
        }
      }
      _emitStreamPriority(tt) {
        const rt = this.root.streamTrees;
        if (0 === rt.size) return;
        const Bt = tt.id;
        for (const kt of rt) {
          const rt = kt,
            Nt = rt._stream,
            gt = Nt.pendingByView.get(Bt);
          if (void 0 === gt || 0 === gt.size) continue;
          const Yt = Nt.priorityByView?.get(Bt),
            Dt = void 0 !== Yt,
            dt = Nt.priority,
            xt = Nt.maxPerTick,
            Ut = [],
            Mt = [];
          if (Dt || void 0 !== dt) {
            const Bt = [],
              kt = [];
            let St = 0;
            for (const Nt of gt) {
              const gt = rt[nt](Nt);
              if (void 0 === gt) {
                Mt.push(Nt);
                continue
              }
              const Lt = Dt ? Yt(gt) : dt(tt, gt);
              if (St < xt) {
                let tt = St++;
                for (; tt > 0 && kt[tt - 1] < Lt;) kt[tt] = kt[tt - 1], Bt[tt] = Bt[tt - 1], tt--;
                kt[tt] = Lt, Bt[tt] = Nt
              } else if (Lt > kt[xt - 1]) {
                let tt = xt - 1;
                for (; tt > 0 && kt[tt - 1] < Lt;) kt[tt] = kt[tt - 1], Bt[tt] = Bt[tt - 1], tt--;
                kt[tt] = Lt, Bt[tt] = Nt
              }
            }
            for (let tt = 0; tt < St; tt++) Ut.push(Bt[tt])
          } else
            for (const tt of gt) {
              if (Ut.length >= xt) break;
              Ut.push(tt)
            }
          for (const tt of Mt) gt.delete(tt);
          const Wt = Ut.length;
          let ft = Nt.sentByView.get(Bt);
          void 0 === ft && (ft = new Set, Nt.sentByView.set(Bt, ft));
          for (let Bt = 0; Bt < Wt; Bt++) {
            const kt = Ut[Bt],
              Nt = rt[nt](kt);
            if (void 0 === Nt) {
              gt.delete(kt);
              continue
            }
            tt._addImmediate(Nt);
            const Yt = Nt[it];
            if (void 0 !== Yt) {
              const rt = Nt[Lt];
              let Bt = tt.changes.get(rt);
              void 0 === Bt && (Bt = new Map, tt.changes.set(rt, Bt));
              const kt = Yt.metadata;
              Yt.forEachLive((tt => {
                vr.hasUnreliableAtIndex(kt, tt) || Bt.set(tt, St.ADD)
              }))
            }
            gt.delete(kt), ft.add(kt)
          }
        }
      }
      discardChanges() {
        const tt = this.root.changes;
        let rt = tt.next;
        const Bt = this.root;
        for (; rt;) {
          const tt = rt.next;
          rt.changeTree.endEncode(), Bt.releaseNode(rt), rt = tt
        }
        tt.next = void 0, tt.tail = void 0
      }
      discardUnreliableChanges() {
        const tt = this.root.unreliableChanges;
        let rt = tt.next;
        const Bt = this.root;
        for (; rt;) {
          const tt = rt.next;
          rt.changeTree.endEncodeUnreliable(), Bt.releaseNode(rt), rt = tt
        }
        tt.next = void 0, tt.tail = void 0
      }
      tryEncodeTypeId(tt, rt, Bt, kt) {
        const St = this.context.getTypeId(rt),
          Nt = this.context.getTypeId(Bt);
        void 0 !== Nt ? St !== Nt && (tt[kt.offset++] = 213, Br.number(tt, Nt, kt)) : console.warn(`@colyseus/schema WARNING: Class "${Bt.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const tt = this.root;
        if (0 === tt.streamTrees.size) return !1;
        const rt = 0 === tt.activeViews.size;
        for (const Bt of tt.streamTrees)
          if (rt ? Fr(Bt) : yr(Bt, tt)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class ek extends Error {
      constructor(tt) {
        super(tt), this.name = "DecodingWarning"
      }
    }
    const Hk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class vk {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(tt, rt) {
        let Bt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(tt, rt), void 0 === rt[Lt] ? (Hk.value = tt, Object.defineProperty(rt, Lt, Hk)) : rt[Lt] !== tt && (rt[Lt] = tt), Bt && (this.refCount[tt] = (this.refCount[tt] || 0) + 1), this.deletedRefs.has(tt) && this.deletedRefs.delete(tt)
      }
      removeRef(tt) {
        const rt = this.refCount[tt];
        if (void 0 !== rt)
          if (0 !== rt)(this.refCount[tt] = rt - 1) <= 0 && this.deletedRefs.add(tt);
          else try {
            const rt = this.refs.get(tt);
            throw new ek(`trying to remove refId '${tt}' with 0 refCount (${rt.constructor.name}: ${JSON.stringify(rt)})`)
          } catch (LS) {
            console.warn(LS)
          } else try {
            throw new ek("trying to remove refId that doesn't exist: " + tt)
          } catch (LS) {
            console.warn(LS)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((tt => {
          if (this.refCount[tt] > 0) return;
          const rt = this.refs.get(tt),
            Bt = rt.constructor[Symbol.metadata];
          if (null != Bt)
            for (const kt in Bt) {
              const tt = rt[Bt[kt].name];
              if ("object" === typeof tt && tt) {
                const rt = tt[Lt];
                void 0 === rt || this.deletedRefs.has(rt) || this.removeRef(rt)
              }
            } else "function" === typeof rt[Wt] && Array.from(rt.values()).forEach((tt => {
              const rt = tt[Lt];
              void 0 === rt || this.deletedRefs.has(rt) || this.removeRef(rt)
            }));
          this.refs.delete(tt), delete this.refCount[tt], delete this.callbacks[tt]
        })), this.deletedRefs.clear()
      }
      addCallback(tt, rt, Bt) {
        if (void 0 === tt) {
          const tt = "number" === typeof rt ? St[rt] : rt;
          throw new Error(`Can't addCallback on '${tt}' (refId is undefined)`)
        }
        return this.callbacks[tt] || (this.callbacks[tt] = {}), this.callbacks[tt][rt] || (this.callbacks[tt][rt] = []), this.callbacks[tt][rt].push(Bt), () => this.removeCallback(tt, rt, Bt)
      }
      removeCallback(tt, rt, Bt) {
        const kt = this.callbacks?.[tt]?.[rt]?.indexOf(Bt);
        void 0 !== kt && -1 !== kt && pk(this.callbacks[tt][rt], kt)
      }
    }
    class Ik {
      context;
      state;
      root;
      currentRefId = 0;
      rV;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(tt, rt) {
        this.setState(tt), this.context = rt || new Ar(tt.constructor)
      }
      setState(tt) {
        this.state = tt, this.root = new vk, this.root.addRef(0, tt)
      }
      decode(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const St = void 0 !== this.rV ? [] : null,
          Nt = this.root,
          gt = tt.byteLength;
        let Lt = Bt.constructor[dt];
        for (this.currentRefId = 0; rt.offset < gt;) {
          if (tt[rt.offset] == kt) {
            rt.offset++, Bt[Xt]?.();
            const kt = Xr.number(tt, rt),
              St = Nt.refs.get(kt);
            St ? (Bt = St, Lt = Bt.constructor[dt], this.currentRefId = kt) : (console.error(`"refId" not found: ${kt}`, {
              previousRef: Bt,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(tt, rt, gt));
            continue
          } - 1 !== Lt(this, tt, rt, Bt, St) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(tt, rt, gt))
        }
        return Bt[Xt]?.(), null !== this.resyncVisited && function(tt, rt) {
          tt.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : AB(tt, tt.state, new Set, rt)
        }(this, St), null !== St && this.rV?.(St), Nt.garbageCollectDeletedRefs(), St
      }
      decodeResync(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(tt, rt)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(tt, rt, Bt) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const St = {
          offset: rt.offset
        };
        for (; rt.offset < Bt && (tt[rt.offset] !== kt || (St.offset = rt.offset + 1, !this.root.refs.has(Xr.number(tt, St))));) rt.offset++
      }
      getInstanceType(tt, rt, Bt) {
        let kt;
        if (213 === tt[rt.offset]) {
          rt.offset++;
          const Bt = Xr.number(tt, rt);
          kt = this.context.get(Bt)
        }
        return kt || Bt
      }
      createInstanceOfType(tt) {
        return tt.initializeForDecoder()
      }
      removeChildRefs(tt, rt) {
        const Bt = "string" !== typeof tt[Wt],
          kt = tt[Lt];
        tt.forEach(((Nt, gt) => {
          rt?.push({
            ref: tt,
            refId: kt,
            op: St.DELETE,
            field: gt,
            value: void 0,
            previousValue: Nt
          }), Bt && this.root.removeRef(Nt[Lt])
        }))
      }
    }
    const Gk = ck({
        min: Mk.float64(),
        max: Mk.float64(),
        bits: Mk.uint8(),
        mode: Mk.uint8()
      }, "QuantizedDescriptor"),
      Rk = ck({
        name: Mk.string(),
        type: Mk.string(),
        referencedType: Mk.number(),
        childPrimitive: Mk.string(),
        quantized: Mk.ref(Gk).optional()
      }, "ReflectionField"),
      Ek = ck({
        id: Mk.number(),
        extendsId: Mk.number(),
        fields: Mk.array(Rk)
      }, "ReflectionType"),
      tS = ck({
        types: Mk.array(Ek),
        rootType: Mk.number()
      }, "Reflection");

    function rS(tt) {
      const rt = tt.root,
        Bt = rt.callbacks,
        kt = new WeakMap;
      let Nt;

      function gt(tt, Bt) {
        let Dt = Bt.instance?.constructor[Symbol.metadata] || tt,
          dt = Bt.instance && "function" === typeof Bt.instance.forEach || tt && !mk.is(tt);
        if (Dt && !dt) {
          const tt = function(tt, St, gt, Yt) {
            return Yt && void 0 !== Bt.instance[St] && !kt.has(Nt) && gt(Bt.instance[St], void 0), rt.addCallback(tt[Lt], St, gt)
          };
          return new Proxy({
            listen: function(rt, St) {
              let gt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Bt.instance) return tt(Bt.instance, rt, St, gt);
              {
                let Lt = () => {};
                return Bt.onInstanceAvailable(((Bt, Yt) => {
                  Lt = tt(Bt, rt, St, gt && Yt && !kt.has(Nt))
                })), () => Lt()
              }
            },
            onChange: function(tt) {
              return rt.addCallback(Bt.instance[Lt], St.REPLACE, tt)
            },
            bindTo: function(tt, kt) {
              return kt || (kt = Object.keys(Dt).map((tt => Dt[tt].name))), rt.addCallback(Bt.instance[Lt], St.REPLACE, (() => {
                kt.forEach((rt => tt[rt] = Bt.instance[rt]))
              }))
            }
          }, {
            get(tt, rt) {
              const kt = Dt[Dt[rt]];
              if (kt) {
                const tt = Bt.instance?.[rt],
                  St = kt => {
                    const St = Yt(Bt.instance).listen(rt, ((tt, rt) => {
                      kt(tt, !1), St?.()
                    }), !1);
                    void 0 !== tt?.[Lt] && kt(tt, !0)
                  };
                return gt(kt.type, {
                  instance: void 0 !== tt?.[Lt] && tt,
                  parentInstance: Bt.instance,
                  onInstanceAvailable: St
                })
              }
              return tt[rt]
            },
            has: (tt, rt) => void 0 !== Dt[rt],
            set(tt, rt, Bt) {
              throw new Error("not allowed")
            },
            deleteProperty(tt, rt) {
              throw new Error("not allowed")
            }
          })
        } {
          const tt = function(tt, Bt, gt) {
              return gt && tt.forEach(((tt, rt) => Bt(tt, rt))), rt.addCallback(tt[Lt], St.ADD, ((tt, rt) => {
                kt.set(Bt, !0), Nt = Bt, Bt(tt, rt), kt.delete(Bt), Nt = void 0
              }))
            },
            gt = function(tt, Bt) {
              return rt.addCallback(tt[Lt], St.DELETE, Bt)
            },
            Yt = function(tt, Bt) {
              return rt.addCallback(tt[Lt], St.REPLACE, Bt)
            };
          return new Proxy({
            Xp: function(rt) {
              let St = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Bt.instance) return tt(Bt.instance, rt, St && !kt.has(Nt));
              if (Bt.onInstanceAvailable) {
                let gt = () => {};
                return Bt.onInstanceAvailable(((Bt, Lt) => {
                  gt = tt(Bt, rt, St && Lt && !kt.has(Nt))
                })), () => gt()
              }
            },
            ZC: function(tt) {
              if (Bt.instance) return gt(Bt.instance, tt);
              if (Bt.onInstanceAvailable) {
                let rt = () => {};
                return Bt.onInstanceAvailable((Bt => {
                  rt = gt(Bt, tt)
                })), () => rt()
              }
            },
            onChange: function(tt) {
              if (Bt.instance) return Yt(Bt.instance, tt);
              if (Bt.onInstanceAvailable) {
                let rt = () => {};
                return Bt.onInstanceAvailable((Bt => {
                  rt = Yt(Bt, tt)
                })), () => rt()
              }
            }
          }, {
            get(tt, rt) {
              if (!tt[rt]) throw new Error(`Can't access '${rt}' through callback proxy. access the instance directly.`);
              return tt[rt]
            },
            has: (tt, rt) => void 0 !== tt[rt],
            set(tt, rt, Bt) {
              throw new Error("not allowed")
            },
            deleteProperty(tt, rt) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Yt(tt) {
        return gt(void 0, {
          instance: tt
        })
      }
      return tt.rV = function(tt) {
        const rt = new Set;
        for (let kt = 0, Nt = tt.length; kt < Nt; kt++) {
          const Nt = tt[kt],
            gt = Nt.refId,
            Yt = Nt.ref,
            Dt = Bt[gt];
          if (Dt) {
            if ((Nt.op & St.DELETE) === St.DELETE && mk.isSchema(Nt.previousValue)) {
              const tt = Bt[Nt.previousValue[Lt]]?.[St.DELETE];
              for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt]()
            }
            if (mk.isSchema(Yt)) {
              if (!rt.has(gt)) {
                const tt = Dt?.[St.REPLACE];
                for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt]()
              }
              if (Dt.hasOwnProperty(Nt.field)) {
                const tt = Dt[Nt.field];
                for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt](Nt.value, Nt.previousValue)
              }
            } else {
              if ((Nt.op & St.DELETE) === St.DELETE) {
                if (void 0 !== Nt.previousValue) {
                  const tt = Dt[St.DELETE];
                  for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt](Nt.previousValue, Nt.dynamicIndex ?? Nt.field)
                }
                if ((Nt.op & St.ADD) === St.ADD) {
                  const tt = Dt[St.ADD];
                  for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt](Nt.value, Nt.dynamicIndex ?? Nt.field)
                }
              } else if ((Nt.op & St.ADD) === St.ADD && Nt.previousValue !== Nt.value) {
                const tt = Dt[St.ADD];
                for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt](Nt.value, Nt.dynamicIndex ?? Nt.field)
              }
              if (Nt.value !== Nt.previousValue && (void 0 !== Nt.value || void 0 !== Nt.previousValue)) {
                const tt = Dt[St.REPLACE];
                for (let rt = tt?.length - 1; rt >= 0; rt--) tt[rt](Nt.value, Nt.dynamicIndex ?? Nt.field)
              }
            }
            rt.add(gt)
          }
        }
      }, Yt
    }

    function BS(tt, rt) {
      tt.rV = rt
    }
    tS.encode = function(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Bt = tt.context,
        kt = new tS,
        St = new lk(kt),
        Nt = Bt.schemas.get(tt.state.constructor);
      Nt > 0 && (kt.rootType = Nt);
      const gt = new Set,
        Lt = {},
        Yt = tt => {
          if (void 0 === tt.extendsId || gt.has(tt.extendsId)) {
            gt.add(tt.id), kt.types.push(tt);
            const rt = Lt[tt.id];
            void 0 !== rt && (delete Lt[tt.id], rt.forEach((tt => Yt(tt))))
          } else void 0 === Lt[tt.extendsId] && (Lt[tt.extendsId] = []), Lt[tt.extendsId].push(tt)
        };
      Bt.schemas.forEach(((tt, rt) => {
        const kt = new Ek;
        kt.id = Number(tt);
        const St = Object.getPrototypeOf(rt);
        St !== mk && (kt.extendsId = Bt.schemas.get(St));
        const Nt = rt[Symbol.metadata];
        if (Nt !== St[Symbol.metadata]) {
          const tt = Nt[Pt] ?? -1;
          for (let rt = 0; rt <= tt; rt++) {
            const tt = Nt[rt];
            if (void 0 === tt) continue;
            const St = tt.name;
            if (!Object.prototype.hasOwnProperty.call(Nt, St)) continue;
            const gt = new Rk;
            let Lt;
            if (gt.name = St, "string" === typeof tt.type) Lt = tt.type;
            else if (Vr(tt.type)) {
              const rt = tt.type.quantized;
              Lt = "quantized";
              const Bt = new Gk;
              Bt.min = rt.min, Bt.max = rt.max, Bt.bits = rt.bits, Bt.mode = rt.wrap ? 1 : 0, gt.quantized = Bt
            } else {
              let rt;
              mk.is(tt.type) ? (Lt = "ref", rt = tt.type) : (Lt = Object.keys(tt.type)[0], "string" === typeof tt.type[Lt] ? gt.childPrimitive = tt.type[Lt] : rt = tt.type[Lt]), gt.referencedType = rt ? Bt.getTypeId(rt) : -1
            }
            gt.type = Lt, kt.fields.push(gt)
          }
        }
        Yt(kt)
      }));
      for (const Dt in Lt) Lt[Dt].forEach((tt => kt.types.push(tt)));
      return St.encodeAll(rt).slice(0, rt.offset)
    }, tS.decode = function(tt, rt) {
      const Bt = new tS;
      new Ik(Bt).decode(tt, rt);
      const kt = new Ar;
      Bt.types.forEach((tt => {
        const rt = kt.get(tt.extendsId) ?? mk,
          Bt = class extends rt {};
        Ar.register(Bt), kt.add(Bt, tt.id)
      }), {});
      Bt.types.forEach((tt => {
        const rt = kt.get(tt.id),
          St = vr.initialize(rt),
          Nt = [];
        let gt = tt;
        do {
          Nt.push(gt), gt = Bt.types.find((tt => tt.id === gt.extendsId))
        } while (gt);
        let Lt = 0;
        Nt.reverse().forEach((tt => {
          ((tt, rt, Bt) => {
            rt.fields.forEach(((rt, St) => {
              const Nt = Bt + St;
              if (void 0 !== rt.quantized) {
                const Bt = rt.quantized;
                vr.addField(tt, Nt, rt.name, {
                  quantized: Cr({
                    min: Bt.min,
                    max: Bt.max,
                    bits: Bt.bits,
                    mode: 1 === Bt.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== rt.referencedType) {
                const Bt = rt.type,
                  St = kt.get(rt.referencedType) ?? rt.childPrimitive;
                "ref" === Bt ? vr.addField(tt, Nt, rt.name, St) : vr.addField(tt, Nt, rt.name, {
                  [Bt]: St
                })
              } else vr.addField(tt, Nt, rt.name, rt.type)
            }))
          })(St, tt, Lt), Lt += tt.fields.length
        }))
      }));
      const St = new(kt.get(Bt.rootType || 0));
      return new Ik(St, kt)
    }, tS.makeEncodable = function(tt) {
      const rt = tt[Symbol.metadata];
      if (!rt) return tt;
      const Bt = rt[Pt];
      if (void 0 === Bt) return tt;
      for (let kt = 0; kt <= Bt; kt++) {
        const Bt = rt[kt];
        Bt && vr.defineField(tt, rt, kt, Bt.name, Bt.type)
      }
      return Object.prototype.hasOwnProperty.call(tt, Ot) && delete tt[Ot], tt
    };
    class kS {
      Ax;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(tt) {
        this.Ax = tt, this.Ax.rV = this.rV.bind(this)
      }
      get callbacks() {
        return this.Ax.root.callbacks
      }
      get state() {
        return this.Ax.state
      }
      addCallback(tt, rt, Bt) {
        return this.Ax.root.addCallback(tt, rt, Bt)
      }
      addCallbackOrWaitCollectionAvailable(tt, rt, Bt, kt) {
        let Nt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          gt = () => {};
        const Yt = () => gt(),
          Dt = tt[rt];
        if (Dt && void 0 !== Dt[Lt]) return Nt = Nt && !1 === this.isTriggering, Bt === St.ADD && Nt && Dt.forEach(((tt, rt) => {
          kt(tt, rt)
        })), this.addCallback(Dt[Lt], Bt, kt);
        {
          let St;
          return St = this.addCallback(tt[Lt], rt, ((tt, rt) => {
            null !== tt && void 0 !== tt && (St(), gt = this.addCallback(tt[Lt], Bt, kt))
          })), gt = St, Yt
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(tt, rt, Bt) {
        let kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        kt = kt && !1 === this.isTriggering;
        const St = tt[rt];
        return kt && null !== St && void 0 !== St && Bt(St, void 0), this.addCallback(tt[Lt], rt, Bt)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const tt = arguments.length <= 0 ? void 0 : arguments[0],
            rt = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(tt[Lt], St.REPLACE, rt)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], St.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], St.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      Xp() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], St.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], St.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      ZC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], St.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], St.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(tt, rt, Bt) {
        let kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Nt = tt.constructor[Symbol.metadata];
        Bt || (Bt = Object.keys(Nt).filter((tt => !isNaN(Number(tt)))).map((tt => Nt[tt].name)));
        const gt = () => {
          for (const kt of Bt) {
            const Bt = tt[kt];
            void 0 !== Bt && (rt[kt] = Bt)
          }
        };
        return kt && gt(), this.addCallback(tt[Lt], St.REPLACE, gt)
      }
      rV(tt) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let rt = 0, Bt = tt.length; rt < Bt; rt++) {
          const Bt = tt[rt],
            kt = Bt.refId,
            Nt = Bt.ref,
            gt = this.callbacks[kt];
          if (gt) {
            if ((Bt.op & St.DELETE) === St.DELETE && mk.isSchema(Bt.previousValue)) {
              const tt = Bt.previousValue[Lt],
                rt = this.callbacks[tt]?.[St.DELETE];
              if (rt)
                for (let Bt = rt.length - 1; Bt >= 0; Bt--) try {
                  rt[Bt]()
                } catch (LS) {
                  console.error(LS)
                }
            }
            if (mk.isSchema(Nt)) {
              if (!this.uniqueRefIds.has(kt)) {
                const tt = gt[St.REPLACE];
                if (tt)
                  for (let rt = tt.length - 1; rt >= 0; rt--) try {
                    tt[rt]()
                  } catch (LS) {
                    console.error(LS)
                  }
              }
              const tt = gt[Bt.field];
              if (tt)
                for (let rt = tt.length - 1; rt >= 0; rt--) try {
                  tt[rt](Bt.value, Bt.previousValue)
                } catch (LS) {
                  console.error(LS)
                }
            } else {
              const tt = Bt.dynamicIndex ?? Bt.field;
              if ((Bt.op & St.DELETE) === St.DELETE) {
                if (void 0 !== Bt.previousValue) {
                  const rt = gt[St.DELETE];
                  if (rt)
                    for (let kt = rt.length - 1; kt >= 0; kt--) try {
                      rt[kt](Bt.previousValue, tt)
                    } catch (LS) {
                      console.error(LS)
                    }
                }
                if ((Bt.op & St.ADD) === St.ADD) {
                  const rt = gt[St.ADD];
                  if (rt)
                    for (let kt = rt.length - 1; kt >= 0; kt--) try {
                      rt[kt](Bt.value, tt)
                    } catch (LS) {
                      console.error(LS)
                    }
                }
              } else if ((Bt.op & St.ADD) === St.ADD && Bt.previousValue !== Bt.value) {
                const rt = gt[St.ADD];
                if (rt)
                  for (let kt = rt.length - 1; kt >= 0; kt--) try {
                    rt[kt](Bt.value, tt)
                  } catch (LS) {
                    console.error(LS)
                  }
              }
              if (Bt.value !== Bt.previousValue) {
                const rt = gt[St.REPLACE];
                if (rt)
                  for (let kt = rt.length - 1; kt >= 0; kt--) try {
                    rt[kt](tt, Bt.value)
                  } catch (LS) {
                    console.error(LS)
                  }
              }
            }
            this.uniqueRefIds.add(kt)
          }
        }
        this.isTriggering = !1
      }
    }
    const SS = {
      get(tt) {
        if (tt instanceof Ik) return new kS(tt);
        if ("Ax" in tt.zW) return new kS(tt.zW.Ax);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(tt) {
        if (tt instanceof Ik) return rS(tt);
        if ("Ax" in tt.zW) return rS(tt.zW.Ax);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (tt, rt) => BS(tt, rt)
    };
    class NS {
      _free = [];
      _factory;
      _maxSize;
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = tt, this._maxSize = rt.maxSize ?? 1 / 0;
        const Bt = rt.preallocate ?? 0;
        for (let kt = 0; kt < Bt; kt++) this._free.push(tt())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(tt) {
        mk.reset(tt), this._free.length < this._maxSize && this._free.push(tt)
      }
      get size() {
        return this._free.length
      }
    }

    function gS(tt) {
      return new NS((() => new tt), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    hr("map", {
      constructor: Nk
    }), hr("array", {
      constructor: kk
    }), hr("set", {
      constructor: Lk
    }), hr("collection", {
      constructor: gk
    })
  },
  13565: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      __addDisposableResource: () => Vt,
      __assign: () => Nt,
      __asyncDelegator: () => jt,
      __asyncGenerator: () => Ot,
      __asyncValues: () => Pt,
      __await: () => ht,
      __awaiter: () => Mt,
      __classPrivateFieldGet: () => pt,
      __classPrivateFieldIn: () => Ct,
      __classPrivateFieldSet: () => st,
      __createBinding: () => Wt,
      __decorate: () => Lt,
      __disposeResources: () => ut,
      __esDecorate: () => Dt,
      __exportStar: () => ft,
      __extends: () => St,
      __generator: () => it,
      __importDefault: () => Ft,
      __importStar: () => yt,
      __makeTemplateObject: () => ct,
      __metadata: () => Ut,
      __param: () => Yt,
      __propKey: () => xt,
      __read: () => Zt,
      __rest: () => gt,
      __rewriteRelativeImportExtension: () => Jt,
      __runInitializers: () => dt,
      __setFunctionName: () => nt,
      __spread: () => Xt,
      __spreadArray: () => wt,
      __spreadArrays: () => Qt,
      __values: () => Kt,
      default: () => At
    });
    var kt = function(tt, rt) {
      return kt = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(tt, rt) {
        tt.__proto__ = rt
      } || function(tt, rt) {
        for (var Bt in rt) Object.prototype.hasOwnProperty.call(rt, Bt) && (tt[Bt] = rt[Bt])
      }, kt(tt, rt)
    };

    function St(tt, rt) {
      if ("function" !== typeof rt && null !== rt) throw new TypeError("Class extends value " + String(rt) + " is not a constructor or null");

      function Bt() {
        this.constructor = tt
      }
      kt(tt, rt), tt.prototype = null === rt ? Object.create(rt) : (Bt.prototype = rt.prototype, new Bt)
    }
    var Nt = function() {
      return Nt = Object.assign || function(tt) {
        for (var rt, Bt = 1, kt = arguments.length; Bt < kt; Bt++)
          for (var St in rt = arguments[Bt]) Object.prototype.hasOwnProperty.call(rt, St) && (tt[St] = rt[St]);
        return tt
      }, Nt.apply(this, arguments)
    };

    function gt(tt, rt) {
      var Bt = {};
      for (var kt in tt) Object.prototype.hasOwnProperty.call(tt, kt) && rt.indexOf(kt) < 0 && (Bt[kt] = tt[kt]);
      if (null != tt && "function" === typeof Object.getOwnPropertySymbols) {
        var St = 0;
        for (kt = Object.getOwnPropertySymbols(tt); St < kt.length; St++) rt.indexOf(kt[St]) < 0 && Object.prototype.propertyIsEnumerable.call(tt, kt[St]) && (Bt[kt[St]] = tt[kt[St]])
      }
      return Bt
    }

    function Lt(tt, rt, Bt, kt) {
      var St, Nt = arguments.length,
        gt = Nt < 3 ? rt : null === kt ? kt = Object.getOwnPropertyDescriptor(rt, Bt) : kt;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) gt = Reflect.decorate(tt, rt, Bt, kt);
      else
        for (var Lt = tt.length - 1; Lt >= 0; Lt--)(St = tt[Lt]) && (gt = (Nt < 3 ? St(gt) : Nt > 3 ? St(rt, Bt, gt) : St(rt, Bt)) || gt);
      return Nt > 3 && gt && Object.defineProperty(rt, Bt, gt), gt
    }

    function Yt(tt, rt) {
      return function(Bt, kt) {
        rt(Bt, kt, tt)
      }
    }

    function Dt(tt, rt, Bt, kt, St, Nt) {
      function gt(tt) {
        if (void 0 !== tt && "function" !== typeof tt) throw new TypeError("Function expected");
        return tt
      }
      for (var Lt, Yt = kt.kind, Dt = "getter" === Yt ? "get" : "setter" === Yt ? "set" : "value", dt = !rt && tt ? kt.static ? tt : tt.prototype : null, xt = rt || (dt ? Object.getOwnPropertyDescriptor(dt, kt.name) : {}), nt = !1, Ut = Bt.length - 1; Ut >= 0; Ut--) {
        var Mt = {};
        for (var it in kt) Mt[it] = "access" === it ? {} : kt[it];
        for (var it in kt.access) Mt.access[it] = kt.access[it];
        Mt.addInitializer = function(tt) {
          if (nt) throw new TypeError("Cannot add initializers after decoration has completed");
          Nt.push(gt(tt || null))
        };
        var Wt = (0, Bt[Ut])("accessor" === Yt ? {
          get: xt.get,
          set: xt.set
        } : xt[Dt], Mt);
        if ("accessor" === Yt) {
          if (void 0 === Wt) continue;
          if (null === Wt || "object" !== typeof Wt) throw new TypeError("Object expected");
          (Lt = gt(Wt.get)) && (xt.get = Lt), (Lt = gt(Wt.set)) && (xt.set = Lt), (Lt = gt(Wt.init)) && St.unshift(Lt)
        } else(Lt = gt(Wt)) && ("field" === Yt ? St.unshift(Lt) : xt[Dt] = Lt)
      }
      dt && Object.defineProperty(dt, kt.name, xt), nt = !0
    }

    function dt(tt, rt, Bt) {
      for (var kt = arguments.length > 2, St = 0; St < rt.length; St++) Bt = kt ? rt[St].call(tt, Bt) : rt[St].call(tt);
      return kt ? Bt : void 0
    }

    function xt(tt) {
      return "symbol" === typeof tt ? tt : "".concat(tt)
    }

    function nt(tt, rt, Bt) {
      return "symbol" === typeof rt && (rt = rt.description ? "[".concat(rt.description, "]") : ""), Object.defineProperty(tt, "name", {
        configurable: !0,
        value: Bt ? "".concat(Bt, " ", rt) : rt
      })
    }

    function Ut(tt, rt) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(tt, rt)
    }

    function Mt(tt, rt, Bt, kt) {
      return new(Bt || (Bt = Promise))((function(St, Nt) {
        function gt(tt) {
          try {
            Yt(kt.next(tt))
          } catch (rt) {
            Nt(rt)
          }
        }

        function Lt(tt) {
          try {
            Yt(kt.throw(tt))
          } catch (rt) {
            Nt(rt)
          }
        }

        function Yt(tt) {
          var rt;
          tt.done ? St(tt.value) : (rt = tt.value, rt instanceof Bt ? rt : new Bt((function(tt) {
            tt(rt)
          }))).then(gt, Lt)
        }
        Yt((kt = kt.apply(tt, rt || [])).next())
      }))
    }

    function it(tt, rt) {
      var Bt, kt, St, Nt = {
          label: 0,
          sent: function() {
            if (1 & St[0]) throw St[1];
            return St[1]
          },
          trys: [],
          ops: []
        },
        gt = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return gt.next = Lt(0), gt.throw = Lt(1), gt.return = Lt(2), "function" === typeof Symbol && (gt[Symbol.iterator] = function() {
        return this
      }), gt;

      function Lt(Lt) {
        return function(Yt) {
          return function(Lt) {
            if (Bt) throw new TypeError("Generator is already executing.");
            for (; gt && (gt = 0, Lt[0] && (Nt = 0)), Nt;) try {
              if (Bt = 1, kt && (St = 2 & Lt[0] ? kt.return : Lt[0] ? kt.throw || ((St = kt.return) && St.call(kt), 0) : kt.next) && !(St = St.call(kt, Lt[1])).done) return St;
              switch (kt = 0, St && (Lt = [2 & Lt[0], St.value]), Lt[0]) {
                case 0:
                case 1:
                  St = Lt;
                  break;
                case 4:
                  return Nt.label++, {
                    value: Lt[1],
                    done: !1
                  };
                case 5:
                  Nt.label++, kt = Lt[1], Lt = [0];
                  continue;
                case 7:
                  Lt = Nt.ops.pop(), Nt.trys.pop();
                  continue;
                default:
                  if (!(St = (St = Nt.trys).length > 0 && St[St.length - 1]) && (6 === Lt[0] || 2 === Lt[0])) {
                    Nt = 0;
                    continue
                  }
                  if (3 === Lt[0] && (!St || Lt[1] > St[0] && Lt[1] < St[3])) {
                    Nt.label = Lt[1];
                    break
                  }
                  if (6 === Lt[0] && Nt.label < St[1]) {
                    Nt.label = St[1], St = Lt;
                    break
                  }
                  if (St && Nt.label < St[2]) {
                    Nt.label = St[2], Nt.ops.push(Lt);
                    break
                  }
                  St[2] && Nt.ops.pop(), Nt.trys.pop();
                  continue
              }
              Lt = rt.call(tt, Nt)
            } catch (Yt) {
              Lt = [6, Yt], kt = 0
            } finally {
              Bt = St = 0
            }
            if (5 & Lt[0]) throw Lt[1];
            return {
              value: Lt[0] ? Lt[1] : void 0,
              done: !0
            }
          }([Lt, Yt])
        }
      }
    }
    var Wt = Object.create ? function(tt, rt, Bt, kt) {
      void 0 === kt && (kt = Bt);
      var St = Object.getOwnPropertyDescriptor(rt, Bt);
      St && !("get" in St ? !rt.__esModule : St.writable || St.configurable) || (St = {
        enumerable: !0,
        get: function() {
          return rt[Bt]
        }
      }), Object.defineProperty(tt, kt, St)
    } : function(tt, rt, Bt, kt) {
      void 0 === kt && (kt = Bt), tt[kt] = rt[Bt]
    };

    function ft(tt, rt) {
      for (var Bt in tt) "default" === Bt || Object.prototype.hasOwnProperty.call(rt, Bt) || Wt(rt, tt, Bt)
    }

    function Kt(tt) {
      var rt = "function" === typeof Symbol && Symbol.iterator,
        Bt = rt && tt[rt],
        kt = 0;
      if (Bt) return Bt.call(tt);
      if (tt && "number" === typeof tt.length) return {
        next: function() {
          return tt && kt >= tt.length && (tt = void 0), {
            value: tt && tt[kt++],
            done: !tt
          }
        }
      };
      throw new TypeError(rt ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Zt(tt, rt) {
      var Bt = "function" === typeof Symbol && tt[Symbol.iterator];
      if (!Bt) return tt;
      var kt, St, Nt = Bt.call(tt),
        gt = [];
      try {
        for (;
          (void 0 === rt || rt-- > 0) && !(kt = Nt.next()).done;) gt.push(kt.value)
      } catch (Lt) {
        St = {
          error: Lt
        }
      } finally {
        try {
          kt && !kt.done && (Bt = Nt.return) && Bt.call(Nt)
        } finally {
          if (St) throw St.error
        }
      }
      return gt
    }

    function Xt() {
      for (var tt = [], rt = 0; rt < arguments.length; rt++) tt = tt.concat(Zt(arguments[rt]));
      return tt
    }

    function Qt() {
      for (var tt = 0, rt = 0, Bt = arguments.length; rt < Bt; rt++) tt += arguments[rt].length;
      var kt = Array(tt),
        St = 0;
      for (rt = 0; rt < Bt; rt++)
        for (var Nt = arguments[rt], gt = 0, Lt = Nt.length; gt < Lt; gt++, St++) kt[St] = Nt[gt];
      return kt
    }

    function wt(tt, rt, Bt) {
      if (Bt || 2 === arguments.length)
        for (var kt, St = 0, Nt = rt.length; St < Nt; St++) !kt && St in rt || (kt || (kt = Array.prototype.slice.call(rt, 0, St)), kt[St] = rt[St]);
      return tt.concat(kt || Array.prototype.slice.call(rt))
    }

    function ht(tt) {
      return this instanceof ht ? (this.v = tt, this) : new ht(tt)
    }

    function Ot(tt, rt, Bt) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var kt, St = Bt.apply(tt, rt || []),
        Nt = [];
      return kt = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), gt("next"), gt("throw"), gt("return", (function(tt) {
        return function(rt) {
          return Promise.resolve(rt).then(tt, Dt)
        }
      })), kt[Symbol.asyncIterator] = function() {
        return this
      }, kt;

      function gt(tt, rt) {
        St[tt] && (kt[tt] = function(rt) {
          return new Promise((function(Bt, kt) {
            Nt.push([tt, rt, Bt, kt]) > 1 || Lt(tt, rt)
          }))
        }, rt && (kt[tt] = rt(kt[tt])))
      }

      function Lt(tt, rt) {
        try {
          (Bt = St[tt](rt)).value instanceof ht ? Promise.resolve(Bt.value.v).then(Yt, Dt) : dt(Nt[0][2], Bt)
        } catch (kt) {
          dt(Nt[0][3], kt)
        }
        var Bt
      }

      function Yt(tt) {
        Lt("next", tt)
      }

      function Dt(tt) {
        Lt("throw", tt)
      }

      function dt(tt, rt) {
        tt(rt), Nt.shift(), Nt.length && Lt(Nt[0][0], Nt[0][1])
      }
    }

    function jt(tt) {
      var rt, Bt;
      return rt = {}, kt("next"), kt("throw", (function(tt) {
        throw tt
      })), kt("return"), rt[Symbol.iterator] = function() {
        return this
      }, rt;

      function kt(kt, St) {
        rt[kt] = tt[kt] ? function(rt) {
          return (Bt = !Bt) ? {
            value: ht(tt[kt](rt)),
            done: !1
          } : St ? St(rt) : rt
        } : St
      }
    }

    function Pt(tt) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var rt, Bt = tt[Symbol.asyncIterator];
      return Bt ? Bt.call(tt) : (tt = Kt(tt), rt = {}, kt("next"), kt("throw"), kt("return"), rt[Symbol.asyncIterator] = function() {
        return this
      }, rt);

      function kt(Bt) {
        rt[Bt] = tt[Bt] && function(rt) {
          return new Promise((function(kt, St) {
            (function(tt, rt, Bt, kt) {
              Promise.resolve(kt).then((function(rt) {
                tt({
                  value: rt,
                  done: Bt
                })
              }), rt)
            })(kt, St, (rt = tt[Bt](rt)).done, rt.value)
          }))
        }
      }
    }

    function ct(tt, rt) {
      return Object.defineProperty ? Object.defineProperty(tt, "raw", {
        value: rt
      }) : tt.raw = rt, tt
    }
    var bt = Object.create ? function(tt, rt) {
        Object.defineProperty(tt, "default", {
          enumerable: !0,
          value: rt
        })
      } : function(tt, rt) {
        tt.default = rt
      },
      mt = function(tt) {
        return mt = Object.getOwnPropertyNames || function(tt) {
          var rt = [];
          for (var Bt in tt) Object.prototype.hasOwnProperty.call(tt, Bt) && (rt[rt.length] = Bt);
          return rt
        }, mt(tt)
      };

    function yt(tt) {
      if (tt && tt.__esModule) return tt;
      var rt = {};
      if (null != tt)
        for (var Bt = mt(tt), kt = 0; kt < Bt.length; kt++) "default" !== Bt[kt] && Wt(rt, tt, Bt[kt]);
      return bt(rt, tt), rt
    }

    function Ft(tt) {
      return tt && tt.__esModule ? tt : {
        default: tt
      }
    }

    function pt(tt, rt, Bt, kt) {
      if ("a" === Bt && !kt) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof rt ? tt !== rt || !kt : !rt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Bt ? kt : "a" === Bt ? kt.call(tt) : kt ? kt.value : rt.get(tt)
    }

    function st(tt, rt, Bt, kt, St) {
      if ("m" === kt) throw new TypeError("Private method is not writable");
      if ("a" === kt && !St) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof rt ? tt !== rt || !St : !rt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === kt ? St.call(tt, Bt) : St ? St.value = Bt : rt.set(tt, Bt), Bt
    }

    function Ct(tt, rt) {
      if (null === rt || "object" !== typeof rt && "function" !== typeof rt) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof tt ? rt === tt : tt.has(rt)
    }

    function Vt(tt, rt, Bt) {
      if (null !== rt && void 0 !== rt) {
        if ("object" !== typeof rt && "function" !== typeof rt) throw new TypeError("Object expected.");
        var kt, St;
        if (Bt) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          kt = rt[Symbol.asyncDispose]
        }
        if (void 0 === kt) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          kt = rt[Symbol.dispose], Bt && (St = kt)
        }
        if ("function" !== typeof kt) throw new TypeError("Object not disposable.");
        St && (kt = function() {
          try {
            St.call(this)
          } catch (tt) {
            return Promise.reject(tt)
          }
        }), tt.stack.push({
          value: rt,
          dispose: kt,
          async: Bt
        })
      } else Bt && tt.stack.push({
        async: !0
      });
      return rt
    }
    var Tt = "function" === typeof SuppressedError ? SuppressedError : function(tt, rt, Bt) {
      var kt = new Error(Bt);
      return kt.name = "SuppressedError", kt.error = tt, kt.suppressed = rt, kt
    };

    function ut(tt) {
      function rt(rt) {
        tt.error = tt.hasError ? new Tt(rt, tt.error, "An error was suppressed during disposal.") : rt, tt.hasError = !0
      }
      var Bt, kt = 0;
      return function St() {
        for (; Bt = tt.stack.pop();) try {
          if (!Bt.async && 1 === kt) return kt = 0, tt.stack.push(Bt), Promise.resolve().then(St);
          if (Bt.dispose) {
            var Nt = Bt.dispose.call(Bt.value);
            if (Bt.async) return kt |= 2, Promise.resolve(Nt).then(St, (function(tt) {
              return rt(tt), St()
            }))
          } else kt |= 1
        } catch (gt) {
          rt(gt)
        }
        if (1 === kt) return tt.hasError ? Promise.reject(tt.error) : Promise.resolve();
        if (tt.hasError) throw tt.error
      }()
    }

    function Jt(tt, rt) {
      return "string" === typeof tt && /^\.\.?\//.test(tt) ? tt.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(tt, Bt, kt, St, Nt) {
        return Bt ? rt ? ".jsx" : ".js" : !kt || St && Nt ? kt + St + "." + Nt.toLowerCase() + "js" : tt
      })) : tt
    }
    const At = {
      __extends: St,
      __assign: Nt,
      __rest: gt,
      __decorate: Lt,
      __param: Yt,
      __esDecorate: Dt,
      __runInitializers: dt,
      __propKey: xt,
      __setFunctionName: nt,
      __metadata: Ut,
      __awaiter: Mt,
      __generator: it,
      __createBinding: Wt,
      __exportStar: ft,
      __values: Kt,
      __read: Zt,
      __spread: Xt,
      __spreadArrays: Qt,
      __spreadArray: wt,
      __await: ht,
      __asyncGenerator: Ot,
      __asyncDelegator: jt,
      __asyncValues: Pt,
      __makeTemplateObject: ct,
      __importStar: yt,
      __importDefault: Ft,
      __classPrivateFieldGet: pt,
      __classPrivateFieldSet: st,
      __classPrivateFieldIn: Ct,
      __addDisposableResource: Vt,
      __disposeResources: ut,
      __rewriteRelativeImportExtension: Jt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);